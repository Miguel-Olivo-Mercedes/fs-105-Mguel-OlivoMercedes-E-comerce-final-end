from flask import Blueprint, request, jsonify, current_app
from flask_jwt_extended import jwt_required, get_jwt_identity
from ..extensions import db
from ..models import Cart, CartItem, Product
import stripe

bp = Blueprint("checkout", __name__)

def _get_or_create_cart(user_id: int):
    cart = Cart.query.filter_by(user_id=user_id, status='open').first()
    if not cart:
        cart = Cart(user_id=user_id, status='open')
        db.session.add(cart)
        db.session.commit()
    return cart

@bp.post("/create-session")
@jwt_required()
def create_session():
    uid = int(get_jwt_identity())
    cart = _get_or_create_cart(uid)
    if not cart.items:
        return jsonify({"error": "Carrito vacío"}), 400

    stripe.api_key = current_app.config.get("STRIPE_SECRET_KEY")
    currency = (current_app.config.get("CURRENCY") or "usd").lower()
    frontend = current_app.config.get("FRONTEND_URL") or "http://localhost:5173"

    line_items = []
    for it in cart.items:
        price_cents = int(round(float(it.product.price) * 100))
        line_items.append({
            "price_data": {
                "currency": currency,
                "product_data": {"name": it.product.title},
                "unit_amount": price_cents,
            },
            "quantity": it.qty,
        })

    session = stripe.checkout.Session.create(
        mode="payment",
        payment_method_types=["card"],
        line_items=line_items,
        success_url=f"{frontend}/success?session_id={{CHECKOUT_SESSION_ID}}",
        cancel_url=f"{frontend}/cart",
        metadata={"user_id": str(uid), "cart_id": str(cart.id)},
    )
    return jsonify({"id": session.id})

@bp.post("/webhook")
def webhook():
    payload = request.data
    sig_header = request.headers.get("Stripe-Signature", "")
    wh_secret = current_app.config.get("STRIPE_WEBHOOK_SECRET")
    if not wh_secret:
        return jsonify({"ok": True})  # no-op en local si no configuraste webhook
    try:
        event = stripe.Webhook.construct_event(payload, sig_header, wh_secret)
    except Exception as e:
        return jsonify({"error": str(e)}), 400

    if event["type"] == "checkout.session.completed":
        data = event["data"]["object"]
        cart_id = data.get("metadata", {}).get("cart_id")
        if cart_id:
            cart = Cart.query.get(int(cart_id))
            if cart and cart.status != "checked_out":
                cart.status = "checked_out"
                # (opcional) limpiar items:
                for it in list(cart.items):
                    db.session.delete(it)
                db.session.commit()
    return jsonify({"received": True})
