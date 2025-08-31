from flask import Blueprint, jsonify
bp = Blueprint("auth", __name__)

@bp.get("/health")
def health():
    return jsonify({"status":"ok"}), 200
