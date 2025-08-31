from flask import Blueprint, jsonify, request
from flask_jwt_extended import jwt_required
from ..extensions import db
from ..models import Product

bp = Blueprint("products", __name__)

@bp.get("")
def list_products():
    return jsonify([
        {"id": p.id, "title": p.title, "price": float(p.price)}
        for p in Product.query.order_by(Product.id.desc()).all()
    ])

@bp.get("/<int:product_id>")
def get_product(product_id):
    p = Product.query.get_or_404(product_id)
    return jsonify({"id": p.id, "title": p.title, "price": float(p.price)})

@bp.post("")
@jwt_required()
def create_product():
    data = request.get_json() or {}
    title = (data.get("title") or "").strip()
    price = data.get("price")
    if not title:
        return jsonify({"error": "title requerido"}), 400
    try:
        price = float(price)
        if price <= 0:
            raise ValueError()
    except Exception:
        return jsonify({"error": "price debe ser numérico > 0"}), 400

    p = Product(title=title, price=price)
    db.session.add(p)
    db.session.commit()
    return jsonify({"id": p.id, "title": p.title, "price": float(p.price)}), 201

@bp.put("/<int:product_id>")
@jwt_required()
def update_product(product_id):
    p = Product.query.get_or_404(product_id)
    data = request.get_json() or {}

    if "title" in data:
        title = (data["title"] or "").strip()
        if not title:
            return jsonify({"error": "title no puede ser vacío"}), 400
        p.title = title

    if "price" in data:
        try:
            price = float(data["price"])
            if price <= 0:
                raise ValueError()
            p.price = price
        except Exception:
            return jsonify({"error": "price debe ser numérico > 0"}), 400

    db.session.commit()
    return jsonify({"id": p.id, "title": p.title, "price": float(p.price)})

@bp.delete("/<int:product_id>")
@jwt_required()
def delete_product(product_id):
    p = Product.query.get_or_404(product_id)
    db.session.delete(p)
    db.session.commit()
    return jsonify({"ok": True})
