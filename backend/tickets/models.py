from django.db import models


class SupportTicket(models.Model):

    class CategoryOptions(models.TextChoices):
        BILLING = "billing", "Billing"
        TECHNICAL = "technical", "Technical"
        ACCOUNT = "account", "Account"
        GENERAL = "general", "General"

    class PriorityOptions(models.TextChoices):
        LOW = "low", "Low"
        MEDIUM = "medium", "Medium"
        HIGH = "high", "High"
        CRITICAL = "critical", "Critical"

    class StatusOptions(models.TextChoices):
        OPEN = "open", "Open"
        IN_PROGRESS = "in_progress", "In Progress"
        RESOLVED = "resolved", "Resolved"
        CLOSED = "closed", "Closed"

    title = models.CharField(
        max_length=200
    )

    description = models.TextField()

    category = models.CharField(
        max_length=20,
        choices=CategoryOptions.choices,
        default=CategoryOptions.GENERAL,
    )

    priority = models.CharField(
        max_length=20,
        choices=PriorityOptions.choices,
        default=PriorityOptions.MEDIUM,
    )

    status = models.CharField(
        max_length=20,
        choices=StatusOptions.choices,
        default=StatusOptions.OPEN,
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    def __str__(self):
        return f"{self.title} ({self.status})"
    class Meta:
        ordering = ["-created_at"]