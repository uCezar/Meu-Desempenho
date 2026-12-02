from flask import Blueprint, render_template, request, redirect, url_for, flash
from flask_login import login_required, current_user

from db import db
from models.disciplinas import Disciplina


disciplinas_bp = Blueprint(
    "disciplinas",
    __name__,
    url_prefix="/disciplinas"
)


# LISTAR DISCIPLINAS
@disciplinas_bp.route("/")
@login_required
def listar():

    disciplinas = Disciplina.query.filter_by(
        id_aluno=current_user.id
    ).all()

    return render_template(
        "disciplinas.html",
        disciplinas=disciplinas
    )


# CADASTRAR DISCIPLINA
@disciplinas_bp.route("/cadastrar", methods=["POST"])
@login_required
def cadastrar():

    materia = request.form.get("materia", "").strip()

    if not materia:
        flash("Digite o nome da disciplina.", "error")
        return redirect(url_for("disciplinas.listar"))

    existente = Disciplina.query.filter_by(
        materia=materia,
        id_aluno=current_user.id
    ).first()

    if existente:
        flash("Essa disciplina já está cadastrada.", "error")
        return redirect(url_for("disciplinas.listar"))

    nova_disciplina = Disciplina(
        materia=materia,
        id_aluno=current_user.id
    )

    db.session.add(nova_disciplina)
    db.session.commit()

    flash("Disciplina cadastrada com sucesso!", "success")

    return redirect(url_for("disciplinas.listar"))


# DETALHES DA DISCIPLINA
@disciplinas_bp.route("/<int:disciplina_id>")
@login_required
def detalhes(disciplina_id):

    disciplina = Disciplina.query.filter_by(
        id_materia=disciplina_id,
        id_aluno=current_user.id
    ).first_or_404()

    return render_template(
        "disciplina.html",
        disciplina=disciplina
    )


# EXCLUIR DISCIPLINA
@disciplinas_bp.route("/excluir/<int:disciplina_id>", methods=["POST"])
@login_required
def excluir(disciplina_id):

    disciplina = Disciplina.query.filter_by(
        id_materia=disciplina_id,
        id_aluno=current_user.id
    ).first_or_404()

    db.session.delete(disciplina)
    db.session.commit()

    flash("Disciplina excluída com sucesso!", "success")

    return redirect(url_for("disciplinas.listar"))