from flask import Blueprint, render_template
from flask_login import current_user, login_required

from models.disciplinas import Disciplina
from models.avaliacoes import Avaliacao
from services.calculos import calcular_desempenho

dashboard_bp = Blueprint("dashboard", __name__)


@dashboard_bp.route("/dashboard")
@login_required
def inicio():

    # Buscar disciplinas do aluno
    disciplinas = Disciplina.query.filter_by(
        id_aluno=current_user.id
    ).all()

    # Buscar avaliações do aluno
    avaliacoes = Avaliacao.query.filter_by(
        id_usuario=current_user.id
    ).all()

    # Calcular desempenho individual por disciplina
    resultados = calcular_desempenho(
        disciplinas,
        avaliacoes
    )

    # Média geral das médias bimestrais disponíveis
    medias = [
        bimestre["media"]
        for resultado in resultados
        for bimestre in resultado["bimestres"]
        if bimestre["media"] is not None
    ]

    media_geral = (
        round(sum(medias) / len(medias), 2)
        if medias else None
    )

    # Média anual de pontos por disciplina
    pontos_anuais = (
        round(
            sum(r["pontos_anuais"] for r in resultados)
            / len(resultados),
            2
        )
        if resultados else 0
    )

    percentual_meta = min(
        round((pontos_anuais / 24) * 100, 2),
        100
    )

    # Preparar médias para os cards das disciplinas
    for resultado in resultados:

        medias_disciplina = [
            b["media"]
            for b in resultado["bimestres"]
            if b["media"] is not None
        ]

        resultado["disciplina"].media_calculada = (
            round(
                sum(medias_disciplina) / len(medias_disciplina),
                2
            )
            if medias_disciplina else None
        )

    # Média de cada bimestre considerando as disciplinas
    bimestres = []

    for numero in range(1, 5):

        medias_bimestre = [
            resultado["bimestres"][numero - 1]["media"]
            for resultado in resultados
            if resultado["bimestres"][numero - 1]["media"] is not None
        ]

        media = (
            round(
                sum(medias_bimestre) / len(medias_bimestre),
                2
            )
            if medias_bimestre else None
        )

        bimestres.append({
            "nome": f"{numero}º Bimestre",
            "media": media if media is not None else "—"
        })

    return render_template(
        "dashboard.html",
        disciplinas=disciplinas,
        resultados=resultados,
        media_geral=media_geral,
        total_disciplinas=len(disciplinas),
        pontos_anuais=pontos_anuais,
        percentual_meta=percentual_meta,
        bimestres=bimestres
    )
