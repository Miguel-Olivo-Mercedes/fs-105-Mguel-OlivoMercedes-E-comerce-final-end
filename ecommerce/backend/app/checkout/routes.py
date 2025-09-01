from flask import Blueprint, request, jsonify, current_app
from flask_jwt_extended import jwt_required, get_jwt_identity
from ..extensions import db
from ..models import Cart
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
        return jsonify({"error":"Carrito vacío"}), 400

    stripe.api_key = current_app.config.get("STRIPE_SECRET_KEY")
    if not stripe.api_key:
        return jsonify({"error":"STRIPE_SECRET_KEY no configurado"}), 500

    currency = (current_app.config.get("CURRENCY") or "usd").lower()
    frontend = current_app.config.get("FRONTEND_URL") or "http://localhost:5174"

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

    try:
        session = stripe.checkout.Session.create(
            mode="payment",
            line_items=line_items,
            success_url=f"{frontend}/success?session_id={{CHECKOUT_SESSION_ID}}",
            cancel_url=f"{frontend}/cart",
            metadata={"user_id": str(uid), "cart_id": str(cart.id)},
        )
        return jsonify({"id": session.id})
    except stripe.error.StripeError as e:
        current_app.logger.exception("Stripe error")
        return jsonify({
            "error": "stripe_error",
            "message": getattr(e, "user_message", str(e)),
        }), 400
    except Exception as e:
        current_app.logger.exception("Checkout error")
        return jsonify({"error": "internal_error", "message": str(e)}), 500
