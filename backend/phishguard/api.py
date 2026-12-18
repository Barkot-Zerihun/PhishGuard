"""History and dashboard endpoints over the shared analyses collection."""
from datetime import datetime, timezone

from bson import ObjectId
from bson.errors import InvalidId
from flask import Blueprint, jsonify, request

from .storage import get_collection
from .domains import analyze_domains
from .recommendations import generate_recommendations

api = Blueprint("person2_api", __name__, url_prefix="/api")


def _public(record):
    record["analysis_id"] = str(record.pop("_id", record.get("analysis_id", "")))
    return record


def _database_error(error):
    return jsonify({"error": "Analysis storage is unavailable", "detail": str(error)}), 503


@api.get("/history")
def history():
    try:
        limit = min(max(int(request.args.get("limit", 50)), 1), 100)
        records = get_collection().find({}, {"email_body": 0}).sort("analyzed_at", -1).limit(limit)
        return jsonify({"items": [_public(record) for record in records], "limit": limit})
    except (RuntimeError, ValueError) as error:
        return _database_error(error)
    except Exception as error:
        return _database_error(error)


@api.get("/history/<analysis_id>")
def history_item(analysis_id):
    try:
        object_id = ObjectId(analysis_id)
        query = {"$or": [{"_id": object_id}, {"analysis_id": analysis_id}]}
    except (InvalidId, TypeError):
        query = {"analysis_id": analysis_id}
    try:
        record = get_collection().find_one(query, {"email_body": 0})
        if record is None:
            return jsonify({"error": "Analysis not found"}), 404
        return jsonify(_public(record))
    except Exception as error:
        return _database_error(error)


@api.get("/dashboard/stats")
def dashboard_stats():
    try:
        collection = get_collection()
        counts = {"Low": 0, "Medium": 0, "High": 0}
        total = 0
        cursor = collection.find({}, {"classification": 1})
        for record in cursor:
            total += 1
            classification = str(record.get("classification", "")).title()
            if classification in counts:
                counts[classification] += 1
        recent = collection.find({}, {"email_body": 0}).sort("analyzed_at", -1).limit(5)
        return jsonify({
            "total_analyzed": total,
            "risk_counts": counts,
            "risk_distribution": [
                {"classification": name, "count": count}
                for name, count in counts.items()
            ],
            "recent_activity": [_public(record) for record in recent],
            "generated_at": datetime.now(timezone.utc).isoformat(),
        })
    except Exception as error:
        return _database_error(error)


@api.post("/domain-analysis")
def domain_analysis():
    payload = request.get_json(silent=True) or {}
    urls = payload.get("urls", [])
    if not isinstance(urls, list):
        return jsonify({"error": "urls must be a list"}), 400
    return jsonify({"domain_analysis": analyze_domains(urls)})


@api.post("/recommendations")
def recommendations():
    payload = request.get_json(silent=True) or {}
    indicators = payload.get("indicators", [])
    if not isinstance(indicators, list):
        return jsonify({"error": "indicators must be a list"}), 400
    return jsonify({"recommendations": generate_recommendations(indicators)})
