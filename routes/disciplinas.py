from flask import Blueprint, render_template, request, redirect, url_for, flash
from flask_login import login_required, current_user

from db import db
from services.calculos import calcular_desempenho
from models.disciplinas import Disciplina
from decimal import Decimal, InvalidOperation
from models.avaliacoes import Avaliacao



disciplinas_bp = Blueprint(
    "disciplinas",
    __name__,
    url_prefix="/disciplinas"
)


# LISTAR DISCIPLINAS
@disciplinas_bp.route("/")
@login_required
def listar():

    # Buscar disciplinas do aluno
    disciplinas = Disciplina.query.filter_by(
        id_aluno=current_user.id
    ).all()

    # Buscar avaliações do aluno
    avaliacoes = Avaliacao.query.filter_by(
        id_usuario=current_user.id
    ).all()

    # Calcular desempenho individual
    resultados = calcular_desempenho(
        disciplinas,
        avaliacoes
    )

    # Calcular média atual de cada disciplina
    medias_gerais = []

    for resultado in resultados:

        medias = [
            bimestre["media"]
            for bimestre in resultado["bimestres"]
            if bimestre["media"] is not None
        ]

        media_disciplina = (
            round(sum(medias) / len(medias), 2)
            if medias else None
        )

        resultado["disciplina"].media_calculada = media_disciplina

        if media_disciplina is not None:
            medias_gerais.append(media_disciplina)

    # Calcular média geral do aluno
    media_geral = (
        round(sum(medias_gerais) / len(medias_gerais), 2)
        if medias_gerais else None
    )

    return render_template(
        "disciplinas.html",
        disciplinas=disciplinas,
        resultados=resultados,
        media_geral=media_geral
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

    avaliacoes = Avaliacao.query.filter_by(
        id_disciplina=disciplina.id_materia,
        id_usuario=current_user.id
    ).all()

    return render_template(
        "disciplina.html",
        disciplina=disciplina,
        avaliacoes=avaliacoes
    )
  

# EXCLUIR DISCIPLINA
@disciplinas_bp.route("/excluir/<int:disciplina_id>", methods=["POST"])
@login_required
def excluir(disciplina_id):

    disciplina = Disciplina.query.filter_by(
        id_materia=disciplina_id,
        id_aluno=current_user.id
    ).first_or_404()

    # Buscar todas as avaliações da disciplina
    avaliacoes = Avaliacao.query.filter_by(
        id_disciplina=disciplina.id_materia,
        id_usuario=current_user.id
    ).all()

    # Excluir primeiro as avaliações
    for avaliacao in avaliacoes:
        db.session.delete(avaliacao)

    # Depois excluir a disciplina
    db.session.delete(disciplina)

    db.session.commit()

    flash("Disciplina excluída com sucesso!", "success")

    return redirect(url_for("disciplinas.listar"))

  

# CADASTRAR AVALIAÇÃO
@disciplinas_bp.route(
    "/<int:disciplina_id>/avaliacoes/cadastrar",
    methods=["GET", "POST"]
)
@login_required
def cadastrar_avaliacao(disciplina_id):

    disciplina = Disciplina.query.filter_by(
        id_materia=disciplina_id,
        id_aluno=current_user.id
    ).first_or_404()

    if request.method == "POST":

        descricao = request.form.get("descricao", "").strip()
        prova_atividade = request.form.get("prova_atividade", "").strip()
        bimestre = request.form.get("bimestre", "").strip()

        try:
            nota = Decimal(
                request.form.get("nota", "").replace(",", ".")
            )
        except (InvalidOperation, TypeError):
            flash("Digite uma nota válida.", "error")
            return redirect(
                url_for("disciplinas.cadastrar_avaliacao",
                        disciplina_id=disciplina_id)
            )

        if not descricao or not prova_atividade or bimestre not in ["1", "2", "3", "4"]:
            flash("Preencha todos os campos corretamente.", "error")
            return redirect(
                url_for("disciplinas.cadastrar_avaliacao",
                        disciplina_id=disciplina_id)
            )

        if nota < Decimal("0") or nota > Decimal("10"):
            flash("A nota deve estar entre 0 e 10.", "error")
            return redirect(
                url_for("disciplinas.cadastrar_avaliacao",
                        disciplina_id=disciplina_id)
            )

        nova_avaliacao = Avaliacao(
            id_disciplina=disciplina.id_materia,
            id_usuario=current_user.id,
            descricao=descricao,
            prova_atividade=prova_atividade,
            bimestre=bimestre,
            nota=nota
        )

        db.session.add(nova_avaliacao)
        db.session.commit()

        flash("Avaliação cadastrada com sucesso!", "success")

        return redirect(
            url_for("disciplinas.detalhes",
                    disciplina_id=disciplina_id)
        )

    return render_template(
    "formulario_avaliacao.html",
    avaliacao=None,
    disciplina=disciplina
    )


# EDITAR AVALIAÇÃO
@disciplinas_bp.route(
    "/avaliacoes/editar/<int:avaliacao_id>",
    methods=["GET", "POST"]
)
@login_required
def editar_avaliacao(avaliacao_id):

    avaliacao = Avaliacao.query.filter_by(
        id_avaliacao=avaliacao_id,
        id_usuario=current_user.id
    ).first_or_404()

    disciplina = Disciplina.query.filter_by(
    id_materia=avaliacao.id_disciplina,
    id_aluno=current_user.id
).first_or_404()

    if request.method == "POST":

        descricao = request.form.get("descricao", "").strip()
        prova_atividade = request.form.get("prova_atividade", "").strip()
        bimestre = request.form.get("bimestre", "").strip()

        try:
            nota = Decimal(
                request.form.get("nota", "").replace(",", ".")
            )
        except InvalidOperation:
            flash("Digite uma nota válida.", "error")
            return redirect(
                url_for("disciplinas.editar_avaliacao",
                        avaliacao_id=avaliacao_id)
            )

        if not descricao or not prova_atividade or not bimestre:
            flash("Preencha todos os campos.", "error")
            return redirect(
                url_for("disciplinas.editar_avaliacao",
                        avaliacao_id=avaliacao_id)
            )

        if nota < Decimal("0") or nota > Decimal("10"):
            flash("A nota deve estar entre 0 e 10.", "error")
            return redirect(
                url_for("disciplinas.editar_avaliacao",
                        avaliacao_id=avaliacao_id)
            )

        avaliacao.descricao = descricao
        avaliacao.prova_atividade = prova_atividade
        avaliacao.bimestre = bimestre
        avaliacao.nota = nota

        db.session.commit()

        flash("Avaliação atualizada com sucesso!", "success")

        return redirect(
            url_for(
                "disciplinas.detalhes",
                disciplina_id=avaliacao.id_disciplina
            )
        )

    return render_template(
    "formulario_avaliacao.html",
    avaliacao=avaliacao,
    disciplina=disciplina
    )

  
@disciplinas_bp.route(
    "/avaliacoes/excluir/<int:avaliacao_id>",
    methods=["POST"]
)
@login_required
def excluir_avaliacao(avaliacao_id):

    avaliacao = Avaliacao.query.filter_by(
        id_avaliacao=avaliacao_id,
        id_usuario=current_user.id
    ).first_or_404()

    disciplina = Disciplina.query.filter_by(
        id_materia=avaliacao.id_disciplina,
        id_aluno=current_user.id
    ).first_or_404()

    db.session.delete(avaliacao)
    db.session.commit()

    flash("Avaliação excluída com sucesso!", "success")

    return redirect(
        url_for(
            "disciplinas.detalhes",
            disciplina_id=disciplina.id_materia
        )
    )
