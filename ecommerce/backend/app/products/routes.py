from flask import Blueprint, jsonify, request, abort
from flask_jwt_extended import jwt_required
from ..extensions import db
from ..models import Product

bp = Blueprint("products", __name__)

def serialize(p: Product):
    return {
        "id": p.id,
        "title": p.title,
        "price": float(p.price),
        "description": p.description or "",
        "usage": p.usage or "",
    }

@bp.get("")
def list_products():
    products = Product.query.order_by(Product.id.asc()).all()
    return jsonify([serialize(p) for p in products])

@bp.post("")
@jwt_required()
def create_product():
    data = request.get_json(force=True) or {}
    title = data.get("title","").strip()
    price = data.get("price", 0)
    if not title:
        return jsonify({"error":"title requerido"}), 400
    try:
        price = float(price)
    except Exception:
        return jsonify({"error":"price inválido"}), 400

    p = Product(
        title=title,
        price=price,
        description=data.get("description",""),
        usage=data.get("usage",""),
    )
    db.session.add(p)
    db.session.commit()
    return jsonify(serialize(p)), 201

@bp.get("/<int:product_id>")
def get_product(product_id):
    p = Product.query.get_or_404(product_id)
    return jsonify(serialize(p))

@bp.put("/<int:product_id>")
@jwt_required()
def update_product(product_id):
    p = Product.query.get_or_404(product_id)
    data = request.get_json(force=True) or {}
    if "title" in data:
        p.title = (data.get("title") or "").strip()
    if "price" in data:
        try:
            p.price = float(data.get("price", p.price))
        except Exception:
            return jsonify({"error":"price inválido"}), 400
    if "description" in data:
        p.description = data.get("description") or ""
    if "usage" in data:
        p.usage = data.get("usage") or ""
    db.session.commit()
    return jsonify(serialize(p))

@bp.delete("/<int:product_id>")
@jwt_required()
def delete_product(product_id):
    p = Product.query.get_or_404(product_id)
    db.session.delete(p)
    db.session.commit()
    return jsonify({"deleted": product_id})
