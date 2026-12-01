from pathlib import Path
from flask import Flask, redirect, url_for
from flask_login import LoginManager, current_user
from config import Config
from db import db

login_manager = LoginManager()
login_manager.login_view = "auth.login"


def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)

    Path(app.instance_path).mkdir(parents=True, exist_ok=True)

    db.init_app(app)
    login_manager.init_app(app)

    from models.usuario import Usuario

    @login_manager.user_loader
    def load_user(user_id):
        return db.session.get(Usuario, int(user_id))

    from routes.auth import auth_bp
    from routes.dashboard import dashboard_bp
    from routes.disciplinas import disciplinas_bp
    from routes.desempenho import desempenho_bp

    app.register_blueprint(auth_bp)
    app.register_blueprint(dashboard_bp)
    app.register_blueprint(disciplinas_bp)
    app.register_blueprint(desempenho_bp)
  

    @app.route("/")
    def index():
        if current_user.is_authenticated:
            return redirect(url_for("dashboard.inicio"))

        return redirect(url_for("auth.login"))

    with app.app_context():
        db.create_all()

    return app


app = create_app()

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
