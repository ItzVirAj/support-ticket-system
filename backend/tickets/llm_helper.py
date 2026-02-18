import os
import json
from google import genai


def getSmartTicketSuggestion(ticketDescription):

    try:
        apiKey = os.getenv("GOOGLE_API_KEY")

        if not apiKey:
            return None

        client = genai.Client(api_key=apiKey)

        promptText = f"""
You are a support ticket classifier.

Allowed categories:
billing, technical, account, general

Allowed priorities:
low, medium, high, critical

Return ONLY valid JSON:
{{"category":"billing","priority":"high"}}

User description:
{ticketDescription}
"""

        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=promptText,
        )

        rawText = response.text.strip()
        rawText = rawText.replace("```json", "").replace("```", "").strip()

        parsedResult = json.loads(rawText)

        return {
            "suggested_category": parsedResult.get("category", "general"),
            "suggested_priority": parsedResult.get("priority", "medium"),
        }

    except Exception as errorMessage:
        print("LLM ERROR:", errorMessage)
        return None
