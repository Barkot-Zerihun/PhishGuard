"""Generate actionable advice from detected analysis indicators."""

RULES = (
    (("urgent", "urgency", "limited time", "act now"), {
        "id": "urgency", "title": "Pause before acting",
        "message": "Urgent language can pressure you into mistakes. Verify the request through a separate, trusted channel.",
    }),
    (("credential", "password", "login", "account access", "sign in"), {
        "id": "credentials", "title": "Protect your sign-in details",
        "message": "Do not enter passwords from a link in this message. Open the service using a known address or saved app.",
    }),
    (("url", "link", "domain", "redirect", "shortened"), {
        "id": "links", "title": "Check links without opening them",
        "message": "Avoid following unexpected links. Contact the organization using contact details you already trust.",
    }),
    (("attachment", "macro", "file"), {
        "id": "attachments", "title": "Treat unexpected files carefully",
        "message": "Do not open an unexpected attachment or enable macros until you confirm it with the sender.",
    }),
    (("sender", "spoof", "display name", "lookalike"), {
        "id": "sender", "title": "Verify who sent the message",
        "message": "Check the full sender address and confirm unusual requests through a separate, known contact method.",
    }),
    (("payment", "money", "wire", "invoice", "gift card"), {
        "id": "payment", "title": "Verify payment requests independently",
        "message": "Confirm changes to payment details or urgent transfers with your organization using a trusted phone number.",
    }),
)

DEFAULT = {
    "id": "general", "title": "Stay alert",
    "message": "If anything seems unusual, verify it with the organization through a trusted channel before responding.",
}


def generate_recommendations(indicators):
    """Match indicator text to advice, returning stable structured records."""
    texts = []
    for indicator in indicators or []:
        if isinstance(indicator, dict):
            texts.append(" ".join(str(indicator.get(key, "")) for key in ("type", "name", "title", "description", "message")))
        else:
            texts.append(str(indicator))
    all_text = " ".join(texts).lower()
    matches = [dict(recommendation) for keywords, recommendation in RULES if any(word in all_text for word in keywords)]
    return matches or [dict(DEFAULT)]
