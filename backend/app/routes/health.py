from flask import Blueprint, jsonify
from sqlalchemy import text
from app.extensions import db

health_bp = Blueprint("health", __name__)


@health_bp.get("/api/health")
def health():
    components = {
        "api": {"status": "ok"},
        "database": {"status": "ok"},
    }

    try:
        db.session.execute(text("SELECT 1"))
    except Exception as e:
        components["database"] = {"status": "error", "detail": str(e)}

    overall = "ok" if all(c["status"] == "ok" for c in components.values()) else "degraded"
    status_code = 200 if overall == "ok" else 503

    return jsonify({"status": overall, "components": components}), status_code
