from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from ..extensions import db
from ..models import Cart, CartItem, Product

bp = Blueprint("cart", __name__, url_prefix="/api/cart")

def safe_float(x, default=0.0):
    try:
        return float(x)
    except Exception:
        return float(default)

def cart_to_dict(cart: Cart):
    items = []
    for it in CartItem.query.filter_by(cart_id=cart.id).all():
        p = Product.query.get(it.product_id)
        base_price = it.price
        # fallback si el item tiene precio nulo o <= 0
        if base_price is None or safe_float(base_price) <= 0:
            base_price = p.price if p else 0
        price = safe_float(base_price, 0)
        qty = it.qty or 0
        subtotal = price * qty
        items.append({
            "id": it.id,
            "product_id": it.product_id,
            "title": (p.title if p else "(producto eliminado)"),
            "price": price,
            "qty": qty,
            "subtotal": subtotal,
        })
    total = sum(i["subtotal"] for i in items)
    return {"id": cart.id, "status": cart.status, "items": items, "total": total}

def get_or_create_open_cart(user_id: int):
    cart = Cart.query.filter_by(user_id=user_id, status="open").first()
    if not cart:
        cart = Cart(user_id=user_id, status="open", total=0)
        db.session.add(cart)
        db.session.flush()
    return cart

@bp.get("")
@jwt_required()
def get_cart():
    uid = int(get_jwt_identity())
    cart = Cart.query.filter_by(user_id=uid, status="open").first()
    if not cart:
        cart = get_or_create_open_cart(uid)
        db.session.commit()
    return jsonify(cart_to_dict(cart))

@bp.post("/items")
@jwt_required()
def add_item():
    data = request.get_json() or {}
    try:
        product_id = int(data.get("product_id"))
        qty = int(data.get("qty", 1))
    except (TypeError, ValueError):
        return jsonify(error="product_id y qty deben ser enteros"), 400
    if qty < 1:
        return jsonify(error="qty debe ser >= 1"), 400

    p = Product.query.get(product_id)
    if not p:
        return jsonify(error="producto no encontrado"), 404

    uid = int(get_jwt_identity())
    cart = get_or_create_open_cart(uid)

    item = CartItem.query.filter_by(cart_id=cart.id, product_id=product_id).first()
    if item:
        item.qty = (item.qty or 0) + qty
        if item.price is None or safe_float(item.price) <= 0:
            item.price = p.price
    else:
        item = CartItem(cart_id=cart.id, product_id=product_id, qty=qty, price=p.price)
        db.session.add(item)

    db.session.flush()
    total = 0.0
    for it in CartItem.query.filter_by(cart_id=cart.id).all():
        base_price = it.price if it.price is not None else 0
        price = safe_float(base_price, 0)
        total += price * (it.qty or 0)
    cart.total = total
    db.session.commit()

    return jsonify(cart_to_dict(cart)), 201

@bp.put("/items/<int:item_id>")
@jwt_required()
def update_item(item_id):
    data = request.get_json() or {}
    try:
        qty = int(data.get("qty"))
    except (TypeError, ValueError):
        return jsonify(error="qty debe ser entero"), 400
    if qty < 1:
        return jsonify(error="qty debe ser >= 1"), 400

    uid = int(get_jwt_identity())
    cart = get_or_create_open_cart(uid)
    item = CartItem.query.filter_by(id=item_id, cart_id=cart.id).first()
    if not item:
        return jsonify(error="item no encontrado"), 404

    item.qty = qty
    db.session.flush()
    total = 0.0
    for it in CartItem.query.filter_by(cart_id=cart.id).all():
        base_price = it.price if it.price is not None else 0
        total += safe_float(base_price, 0) * (it.qty or 0)
    cart.total = total
    db.session.commit()
    return jsonify(cart_to_dict(cart))

@bp.delete("/items/<int:item_id>")
@jwt_required()
def delete_item(item_id):
    uid = int(get_jwt_identity())
    cart = get_or_create_open_cart(uid)
    item = CartItem.query.filter_by(id=item_id, cart_id=cart.id).first()
    if not item:
        return jsonify(error="item no encontrado"), 404
    db.session.delete(item)
    db.session.flush()
    total = 0.0
    for it in CartItem.query.filter_by(cart_id=cart.id).all():
        base_price = it.price if it.price is not None else 0
        total += safe_float(base_price, 0) * (it.qty or 0)
    cart.total = total
    db.session.commit()
    return jsonify(cart_to_dict(cart))

@bp.delete("")
@jwt_required()
def clear_cart():
    uid = int(get_jwt_identity())
    cart = Cart.query.filter_by(user_id=uid, status="open").first()
    if not cart:
        return jsonify({"cleared": True, "id": None})
    CartItem.query.filter_by(cart_id=cart.id).delete()
    cart.total = 0
    db.session.commit()
    return jsonify(cart_to_dict(cart))
