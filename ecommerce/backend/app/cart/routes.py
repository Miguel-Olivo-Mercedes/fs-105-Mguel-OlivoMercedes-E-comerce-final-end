from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from ..extensions import db
from ..models import Cart, CartItem, Product

bp = Blueprint("cart", __name__)

def _get_or_create_cart(user_id: int):
    cart = Cart.query.filter_by(user_id=user_id, status='open').first()
    if not cart:
        cart = Cart(user_id=user_id, status='open')
        db.session.add(cart)
        db.session.commit()
    return cart

def _serialize_cart(cart: Cart):
    items = []
    total = 0.0
    for it in cart.items:
        price = float(it.product.price)
        subtotal = price * it.qty
        total += subtotal
        items.append({
            "id": it.id,
            "product_id": it.product_id,
            "title": it.product.title,
            "price": price,
            "qty": it.qty,
            "subtotal": subtotal
        })
    return {"id": cart.id, "status": cart.status, "items": items, "total": round(total, 2)}

@bp.get("")
@jwt_required()
def get_cart():
    uid = int(get_jwt_identity())
    cart = _get_or_create_cart(uid)
    return jsonify(_serialize_cart(cart))

@bp.post("/items")
@jwt_required()
def add_item():
    uid = int(get_jwt_identity())
    data = request.get_json() or {}
    product_id = data.get("product_id")
    qty = int(data.get("qty") or 1)
    if not product_id or qty < 1:
        return jsonify({"error": "product_id y qty>=1 requeridos"}), 400

    product = Product.query.get(product_id)
    if not product:
        return jsonify({"error": "Producto no encontrado"}), 404

    cart = _get_or_create_cart(uid)
    # Si ya existe el item, sumamos
    existing = next((i for i in cart.items if i.product_id == product_id), None)
    if existing:
        existing.qty += qty
    else:
        db.session.add(CartItem(cart_id=cart.id, product_id=product_id, qty=qty))
    db.session.commit()
    return jsonify(_serialize_cart(cart)), 201

@bp.put("/items/<int:item_id>")
@jwt_required()
def update_item(item_id):
    uid = int(get_jwt_identity())
    cart = _get_or_create_cart(uid)
    item = CartItem.query.filter_by(id=item_id, cart_id=cart.id).first_or_404()
    data = request.get_json() or {}
    qty = int(data.get("qty") or 0)
    if qty < 0:
        return jsonify({"error": "qty >= 0"}), 400
    if qty == 0:
        db.session.delete(item)
    else:
        item.qty = qty
    db.session.commit()
    return jsonify(_serialize_cart(cart))

@bp.delete("/items/<int:item_id>")
@jwt_required()
def delete_item(item_id):
    uid = int(get_jwt_identity())
    cart = _get_or_create_cart(uid)
    item = CartItem.query.filter_by(id=item_id, cart_id=cart.id).first_or_404()
    db.session.delete(item)
    db.session.commit()
    return jsonify(_serialize_cart(cart))

@bp.delete("")
@jwt_required()
def clear_cart():
    uid = int(get_jwt_identity())
    cart = _get_or_create_cart(uid)
    for it in list(cart.items):
        db.session.delete(it)
    db.session.commit()
    return jsonify(_serialize_cart(cart))
