"""Normalize extracted URLs and return cautious, structured domain findings.

No external reputation provider is configured by default. In that case the
result is explicitly ``unknown``; absence of a warning is never called safe.
"""
from urllib.parse import urlsplit


def normalize_domain(value):
    """Return a lowercase hostname from a URL or domain-like string."""
    if not isinstance(value, str) or not value.strip():
        return None
    candidate = value.strip()
    if "://" not in candidate:
        candidate = "//" + candidate
    try:
        hostname = urlsplit(candidate).hostname
    except ValueError:
        return None
    if not hostname:
        return None
    hostname = hostname.rstrip(".").lower()
    try:
        return hostname.encode("idna").decode("ascii")
    except UnicodeError:
        return None


def analyze_domains(urls):
    """Return an unknown result per unique normalized domain.

    Reputation lookups are intentionally not fabricated. A provider can be
    added behind this function once the project has configured one.
    """
    results = []
    seen = set()
    for item in urls or []:
        domain = normalize_domain(item)
        if not domain or domain in seen:
            continue
        seen.add(domain)
        results.append({
            "url": item,
            "domain": domain,
            "status": "unknown",
            "source": None,
            "message": "No domain reputation provider is configured; treat this domain with caution.",
        })
    return results
