from flask import Flask
from .config import Config
from .extensions import db, migrate, jwt, cors

def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)

    db.init_app(app)
    migrate.init_app(app, db)
    jwt.init_app(app)
    cors.init_app(app, resources={
        r"/api/*": {
            "origins": app.config.get("FRONTEND_URL"),
            "allow_headers": ["Content-Type", "Authorization"],
            "methods": ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
        }
    })

    from . import models  # importante para Alembic

    from .auth.routes import bp as auth_bp
    from .products.routes import bp as products_bp
    from .users.routes import bp as users_bp
    from .checkout.routes import bp as checkout_bp
    from .cart.routes import bp as cart_bp

    app.register_blueprint(auth_bp, url_prefix="/api/auth")
    app.register_blueprint(products_bp, url_prefix="/api/products")
    app.register_blueprint(users_bp, url_prefix="/api/users")
    app.register_blueprint(checkout_bp, url_prefix="/api/checkout")
    app.register_blueprint(cart_bp, url_prefix="/api/cart")

    @app.get("/")
    def home():
        return {"service": "ecommerce-api", "ok": True,
                "try": ["/api", "/api/auth/health", "/api/products", "/api/users/me", "/api/cart"]}

    @app.get("/api")
    def root():
        return {"ok": True}

    return app
