from django.db.models import Count, Avg
from django.db.models.functions import TruncDate
from rest_framework.response import Response
from rest_framework.views import APIView
from .llm_helper import getSmartTicketSuggestion


from django.shortcuts import render

# Create your views here.
from rest_framework import generics
from .models import SupportTicket
from .serializers import SupportTicketSerializer


class TicketListCreateView(generics.ListCreateAPIView):

    serializer_class = SupportTicketSerializer

    def get_queryset(self):
        freshTicketList = SupportTicket.objects.all().order_by("-created_at")

        categoryFilter = self.request.query_params.get("category")
        priorityFilter = self.request.query_params.get("priority")
        statusFilter = self.request.query_params.get("status")
        searchText = self.request.query_params.get("search")

        if categoryFilter:
            freshTicketList = freshTicketList.filter(category=categoryFilter)

        if priorityFilter:
            freshTicketList = freshTicketList.filter(priority=priorityFilter)

        if statusFilter:
            freshTicketList = freshTicketList.filter(status=statusFilter)

        if searchText:
            freshTicketList = freshTicketList.filter(
                title__icontains=searchText
            ) | freshTicketList.filter(
                description__icontains=searchText
            )

        return freshTicketList

class TicketUpdateView(generics.RetrieveUpdateDestroyAPIView):

    queryset = SupportTicket.objects.all()
    serializer_class = SupportTicketSerializer


class TicketStatsView(APIView):

    def get(self, request):

        allTickets = SupportTicket.objects.all()

        totalTicketsCount = allTickets.count()
        openTicketsCount = allTickets.filter(status="open").count()

        # average tickets per day (DB level aggregation)
        dailyGroups = (
            allTickets
            .annotate(dayCreated=TruncDate("created_at"))
            .values("dayCreated")
            .annotate(dayCount=Count("id"))
        )

        avgTicketsPerDay = (
            dailyGroups.aggregate(avgValue=Avg("dayCount"))["avgValue"] or 0
        )

        priorityCounts = (
            allTickets.values("priority")
            .annotate(total=Count("id"))
        )

        categoryCounts = (
            allTickets.values("category")
            .annotate(total=Count("id"))
        )

        priorityBreakdown = {
            item["priority"]: item["total"]
            for item in priorityCounts
        }

        categoryBreakdown = {
            item["category"]: item["total"]
            for item in categoryCounts
        }

        return Response({
            "total_tickets": totalTicketsCount,
            "open_tickets": openTicketsCount,
            "avg_tickets_per_day": round(avgTicketsPerDay, 2),
            "priority_breakdown": priorityBreakdown,
            "category_breakdown": categoryBreakdown,
        })
class TicketClassifyView(APIView):

    def post(self, request):

        incomingDescription = request.data.get("description")

        if not incomingDescription:
            return Response(
                {"error": "description required"},
                status=400
            )

        suggestionResult = getSmartTicketSuggestion(incomingDescription)

        if suggestionResult is None:
            return Response({
                "suggested_category": "general",
                "suggested_priority": "medium",
            })

        return Response(suggestionResult)
