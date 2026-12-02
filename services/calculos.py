def calcular_desempenho(disciplinas, avaliacoes):
    resultados = []

    for disciplina in disciplinas:

        # Separar as avaliações desta disciplina
        avaliacoes_disciplina = [
            avaliacao
            for avaliacao in avaliacoes
            if avaliacao.id_disciplina == disciplina.id_materia
        ]

        bimestres = []
        pontos_anuais = 0

        # Calcular cada bimestre individualmente
        for numero in range(1, 5):

            notas = [
                float(a.nota)
                for a in avaliacoes_disciplina
                if a.bimestre == str(numero)
            ]

            media = (
                round(sum(notas) / len(notas), 2)
                if notas else None
            )

            if media is not None:
                pontos_anuais += media

            bimestres.append({
                "numero": numero,
                "nome": f"{numero}º Bimestre",
                "media": media,
                "atingiu_meta": (
                    media >= 6 if media is not None else False
                )
            })

        # Verificar a meta anual
        meta_atingida = (
            pontos_anuais >= 24
            and all(
                bimestre["media"] is not None
                and bimestre["media"] >= 6
                for bimestre in bimestres
            )
        )

        resultados.append({
            "disciplina": disciplina,
            "bimestres": bimestres,
            "pontos_anuais": round(pontos_anuais, 2),
            "meta_anual": 24,
            "percentual_meta": min(
                round((pontos_anuais / 24) * 100, 2),
                100
            ),
            "meta_atingida": meta_atingida
        })

    return resultados
