from flask import Blueprint, flash, redirect, render_template, request, url_for
from flask_login import current_user, login_required, login_user, logout_user
from werkzeug.security import check_password_hash, generate_password_hash
from db import db
from models.usuario import Usuario

auth_bp = Blueprint("auth", __name__)

@auth_bp.route("/cadastro", methods=["GET", "POST"])
def cadastro():
    if current_user.is_authenticated:
        return redirect(url_for("dashboard.inicio"))

    if request.method == "POST":
        nome = request.form.get("nome", "").strip()
        email = request.form.get("email", "").strip().lower()
        telefone = request.form.get("telefone", "").strip()
        senha = request.form.get("senha", "")
        confirmar = request.form.get("confirmar_senha", "")

        if not all([nome, email, telefone, senha, confirmar]):
            flash("Preencha todos os campos.", "error")

        elif len(senha) < 6:
            flash("A senha deve ter pelo menos 6 caracteres.", "error")

        elif senha != confirmar:
            flash("As senhas não coincidem.", "error")
          
        elif Usuario.query.filter_by(email=email).first():
            flash("Este e-mail já está cadastrado.", "error")

        else:
            usuario = Usuario(
                nome=nome,
                email=email,
                telefone=telefone,
                senha=generate_password_hash(senha)
            )

            db.session.add(usuario)
            db.session.commit()

            flash(
                "Cadastro realizado com sucesso! Agora você já pode fazer login.",
                "success"
            )

            return redirect(url_for("auth.login"))

    return render_template("cadastro.html")

  

@auth_bp.route("/login", methods=["GET", "POST"])
def login():
    if current_user.is_authenticated:
        return redirect(url_for("dashboard.inicio"))

    if request.method == "POST":
        email = request.form.get("email", "").strip().lower()
        senha = request.form.get("senha", "")

        usuario = Usuario.query.filter_by(email=email).first()

        if usuario and check_password_hash(usuario.senha, senha):
            login_user(usuario)

            flash("Login realizado com sucesso!!", "success")
           
            return redirect(url_for("dashboard.inicio"))

        flash("E-mail ou senha inválidos.", "error")

    return render_template("login.html")


@auth_bp.route("/sair", methods=["GET","POST"])
@login_required
def sair():
    logout_user()
    flash("Você saiu da sua conta.", "info")
    return redirect(url_for("auth.login"))
