from datetime import datetime
from .extensions import db

# --- User ---
class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    email = db.Column(db.String(255), unique=True, nullable=False)
    password_hash = db.Column(db.String(255), nullable=False)
    name = db.Column(db.String(120), default="")
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

# --- Product ---
class Product(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(255), nullable=False)
    price = db.Column(db.Numeric(10,2), nullable=False, default=0)
    # NUEVOS CAMPOS
    description = db.Column(db.Text, default="")
    usage = db.Column(db.Text, default="")
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

# --- Cart & CartItem ---
class Cart(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, nullable=False, index=True)
    status = db.Column(db.String(20), default="open")  # open, paid, canceled
    total = db.Column(db.Numeric(10,2), default=0)

class CartItem(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    cart_id = db.Column(db.Integer, db.ForeignKey('cart.id'), nullable=False, index=True)
    product_id = db.Column(db.Integer, db.ForeignKey('product.id'), nullable=False, index=True)
    qty = db.Column(db.Integer, default=1)
    price = db.Column(db.Numeric(10,2))  # snapshot del precio al momento de añadir
