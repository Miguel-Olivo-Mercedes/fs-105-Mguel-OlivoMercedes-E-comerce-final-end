from flask import Blueprint, request, jsonify
from werkzeug.security import generate_password_hash, check_password_hash
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity
from ..extensions import db
from ..models import User

bp = Blueprint("auth", __name__, url_prefix="/api/auth")

@bp.get("/health")
def health():
    return jsonify(status="ok")

@bp.post("/register")
def register():
    data = request.get_json() or {}
    email = (data.get("email") or "").strip().lower()
    password = data.get("password") or ""
    name = (data.get("name") or "").strip() or (email.split("@")[0] if email else "")

    if not email or not password:
        return jsonify(error="email y password son obligatorios"), 400

    if User.query.filter_by(email=email).first():
        return jsonify(error="email ya registrado"), 400

    u = User(email=email, name=name, password_hash=generate_password_hash(password))
    db.session.add(u)
    db.session.commit()

    return jsonify(id=u.id, email=u.email, name=u.name), 201

@bp.post("/login")
def login():
    data = request.get_json() or {}
    email = (data.get("email") or "").strip().lower()
    password = data.get("password") or ""

    if not email or not password:
        return jsonify(error="email y password son obligatorios"), 400

    u = User.query.filter_by(email=email).first()
    if not u or not check_password_hash(u.password_hash, password):
        # 400 para que el front no trate como 401 (que es "no autenticado")
        return jsonify(error="credenciales inválidas"), 400

    # identity SIEMPRE string para evitar errores de PyJWT ("Subject must be a string")
    token = create_access_token(identity=str(u.id))
    return jsonify(access_token=token, user={"id": u.id, "email": u.email, "name": u.name})

@bp.get("/me")
@jwt_required()
def me():
    uid = get_jwt_identity()
    u = User.query.get(int(uid)) if uid is not None else None
    if not u:
        return jsonify(error="usuario no encontrado"), 404
    return jsonify(id=u.id, email=u.email, name=u.name)
