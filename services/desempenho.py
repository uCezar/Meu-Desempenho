from flask_login import current_user

from models.disciplinas import Disciplina
from models.avaliacoes import Avaliacao
from services.calculos import calcular_desempenho


def obter_dados_desempenho():

    disciplinas = Disciplina.query.filter_by(
        id_aluno=current_user.id
    ).all()

    avaliacoes = Avaliacao.query.filter_by(
        id_usuario=current_user.id
    ).all()

    resultados = calcular_desempenho(disciplinas, avaliacoes)

    medias = [
        b["media"]
        for r in resultados
        for b in r["bimestres"]
        if b["media"] is not None
    ]

    media_geral = (
        round(sum(medias) / len(medias), 2)
        if medias else None
    )

    disciplinas_json = []
    bimestres_json = []

    for resultado in resultados:

        disciplina = resultado["disciplina"]

        medias_disciplina = [
            b["media"]
            for b in resultado["bimestres"]
            if b["media"] is not None
        ]

        media_disciplina = (
            round(sum(medias_disciplina) / len(medias_disciplina), 2)
            if medias_disciplina else None
        )

        disciplinas_json.append({
            "nome": disciplina.materia,
            "media": media_disciplina,
            "pontos_anuais": resultado["pontos_anuais"],
            "percentual_meta": resultado["percentual_meta"],
            "meta_atingida": resultado["meta_atingida"],
            "bimestres": resultado["bimestres"]
        })

        bimestres_json.append({
            "nome": disciplina.materia,
            "medias": [
                b["media"] for b in resultado["bimestres"]
            ]
        })

    pontos_acumulados = (
        round(
            sum(r["pontos_anuais"] for r in resultados)
            / len(resultados),
            2
        )
        if resultados else 0
    )

    return {
        "media_geral": media_geral,
        "pontos_acumulados": pontos_acumulados,
        "disciplinas": disciplinas_json,
        "bimestres": bimestres_json
    }
