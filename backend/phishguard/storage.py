"""MongoDB access helpers. Connection is created only when an API uses it."""
import os

from pymongo import MongoClient

_client = None


def get_collection():
    global _client
    uri = os.getenv("MONGODB_URI")
    if not uri:
        raise RuntimeError("MONGODB_URI is not configured")
    if _client is None:
        _client = MongoClient(uri, serverSelectionTimeoutMS=2500)
    database = os.getenv("MONGODB_DATABASE", "phishguard")
    return _client[database]["analyses"]
