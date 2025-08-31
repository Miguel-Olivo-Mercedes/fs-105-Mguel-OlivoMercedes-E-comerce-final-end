from flask import Blueprint, jsonify
from ..models import Product

bp = Blueprint("products", __name__)

@bp.get("")
def list_products():
    return jsonify([
        {"id": p.id, "title": p.title, "price": float(p.price)}
        for p in Product.query.all()
    ])
