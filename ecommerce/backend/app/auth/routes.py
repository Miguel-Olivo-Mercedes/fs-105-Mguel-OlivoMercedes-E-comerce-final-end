from flask import Blueprint, request, jsonify
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity
from ..extensions import db
from ..models import User

bp = Blueprint("auth", __name__)

@bp.get("/health")
def health():
    return jsonify({"status": "ok"}), 200

@bp.post("/register")
def register():
    data = request.get_json() or {}
    email = (data.get("email") or "").strip().lower()
    password = data.get("password") or ""
    name = (data.get("name") or "").strip()

    if "@" not in email:
        return jsonify({"error": "Email inválido"}), 400
    if len(password) < 8:
        return jsonify({"error": "La contraseña debe tener al menos 8 caracteres"}), 400
    if User.query.filter_by(email=email).first():
        return jsonify({"error": "El email ya está registrado"}), 409

    u = User(email=email, name=name)
    u.set_password(password)
    db.session.add(u)
    db.session.commit()

    return jsonify({"id": u.id, "email": u.email, "name": u.name}), 201

@bp.post("/login")
def login():
    data = request.get_json() or {}
    email = (data.get("email") or "").strip().lower()
    password = data.get("password") or ""

    u = User.query.filter_by(email=email).first()
    if not u or not u.check_password(password):
        return jsonify({"error": "Credenciales inválidas"}), 401

    # ⚠️ identidad como string para que PyJWT ponga "sub" como string
    token = create_access_token(identity=str(u.id))
    return jsonify({
        "access_token": token,
        "user": {"id": u.id, "email": u.email, "name": u.name}
    })

@bp.get("/me")
@jwt_required()
def me():
    uid = int(get_jwt_identity())
    u = User.query.get_or_404(uid)
    return jsonify({"id": u.id, "email": u.email, "name": u.name})
