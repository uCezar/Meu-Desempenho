from flask import Blueprint, render_template, request, redirect, url_for, flash
from flask_login import login_required, current_user

disciplinas_bp = Blueprint(
    "disciplinas",
    __name__,
    url_prefix="/disciplinas"
)


@disciplinas_bp.route("/")
@login_required
def listar():

    disciplinas = [
        {
            "id": 1,
            "nome": "Matemática",
            "media": 8.5
        },
        {
            "id": 2,
            "nome": "Português",
            "media": 7.0
        },
        {
            "id": 3,
            "nome": "História",
            "media": 9.0
        }
    ]

    return render_template(
        "disciplinas.html",
        disciplinas=disciplinas
    )


@disciplinas_bp.route("/<int:disciplina_id>")
@login_required
def detalhes(disciplina_id):

    disciplinas = {
        1: {
            "nome": "Matemática",
            "media": 8.5
        },
        2: {
            "nome": "Português",
            "media": 7.0
        },
        3: {
            "nome": "História",
            "media": 9.0
        }
    }

    disciplina = disciplinas.get(disciplina_id)

    if disciplina is None:
        from flask import abort
        abort(404)

    return render_template(
        "disciplina.html",
        disciplina=disciplina
    )
