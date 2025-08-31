from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from ..extensions import db
from ..models import User

bp = Blueprint("users", __name__)

@bp.get("/me")
@jwt_required()
def get_me():
    uid = get_jwt_identity()
    u = User.query.get_or_404(uid)
    return jsonify({"id": u.id, "email": u.email, "name": u.name})

@bp.put("/me")
@jwt_required()
def update_me():
    uid = get_jwt_identity()
    u = User.query.get_or_404(uid)
    data = request.get_json() or {}

    # actualizar nombre (opcional)
    if "name" in data:
        name = (data["name"] or "").strip()
        if not name:
            return jsonify({"error": "name no puede estar vacío"}), 400
        u.name = name

    # cambiar email (opcional, único)
    if "email" in data:
        email = (data["email"] or "").strip().lower()
        if "@" not in email:
            return jsonify({"error": "email inválido"}), 400
        exists = User.query.filter(User.email == email, User.id != uid).first()
        if exists:
            return jsonify({"error": "email ya en uso"}), 409
        u.email = email

    # cambiar password (opcional, requiere password_old)
    if "password_new" in data:
        from ..models import User as U  # para helpers
        old = data.get("password_old") or ""
        new = data.get("password_new") or ""
        if len(new) < 8:
            return jsonify({"error": "password_new debe tener al menos 8 caracteres"}), 400
        if not u.check_password(old):
            return jsonify({"error": "password_old incorrecto"}), 401
        u.set_password(new)

    db.session.commit()
    return jsonify({"id": u.id, "email": u.email, "name": u.name})

@bp.delete("/me")
@jwt_required()
def delete_me():
    uid = get_jwt_identity()
    u = User.query.get_or_404(uid)
    db.session.delete(u)
    db.session.commit()
    return jsonify({"ok": True})
