from flask import Blueprint, jsonify, request
from flask_jwt_extended import jwt_required
from ..extensions import db
from ..models import Product

bp = Blueprint("products", __name__, url_prefix="/api/products")

def _to_dict(p: Product):
    return {
        "id": p.id,
        "title": p.title,
        "price": float(p.price),
        "description": p.description or "",
        "usage": p.usage or "",
        "image_key": p.image_key or ""
    }

@bp.get("")
def list_products():
    return jsonify([_to_dict(p) for p in Product.query.order_by(Product.id).all()])

@bp.post("")
@jwt_required()
def create_product():
    data = request.get_json() or {}
    p = Product(
        title=data.get("title","").strip(),
        price=data.get("price", 0),
        description=data.get("description",""),
        usage=data.get("usage",""),
        image_key=data.get("image_key",""),
    )
    db.session.add(p)
    db.session.commit()
    return jsonify(_to_dict(p)), 201

@bp.get("/<int:product_id>")
def get_product(product_id):
    p = Product.query.get_or_404(product_id)
    return jsonify(_to_dict(p))

@bp.put("/<int:product_id>")
@jwt_required()
def update_product(product_id):
    p = Product.query.get_or_404(product_id)
    data = request.get_json() or {}
    p.title = data.get("title", p.title)
    p.price = data.get("price", p.price)
    p.description = data.get("description", p.description)
    p.usage = data.get("usage", p.usage)
    p.image_key = data.get("image_key", p.image_key)
    db.session.commit()
    return jsonify(_to_dict(p))

@bp.delete("/<int:product_id>")
@jwt_required()
def delete_product(product_id):
    p = Product.query.get_or_404(product_id)
    db.session.delete(p)
    db.session.commit()
    return jsonify({"deleted": True})
