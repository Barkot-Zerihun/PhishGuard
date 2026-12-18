"""Local Flask application entry point for Person 2 endpoints."""
from flask import Flask, jsonify
from flask_cors import CORS
from dotenv import load_dotenv

from phishguard.api import api


def create_app():
    load_dotenv()
    app = Flask(__name__)
    CORS(app)
    app.register_blueprint(api)

    @app.get("/api/health")
    def health():
        return jsonify({"status": "ok"})

    return app


if __name__ == "__main__":
    import os
    create_app().run(debug=os.getenv("FLASK_DEBUG", "false").lower() == "true", port=5000)
