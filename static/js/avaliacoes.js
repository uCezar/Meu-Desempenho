document.addEventListener("DOMContentLoaded", function () {

    const formulario = document.querySelector("form");

    if (!formulario) return;

    const descricao = formulario.querySelector('[name="descricao"]');
    const tipo = formulario.querySelector('[name="prova_atividade"]');
    const nota = formulario.querySelector('[name="nota"]');
    const bimestre = formulario.querySelector('[name="bimestre"]');

    // Aceitar somente notas entre 0 e 10
    if (nota) {
        nota.addEventListener("input", function () {
            this.value = this.value.replace(",", ".");
        });
    }

    formulario.addEventListener("submit", function (evento) {

        // Verificar descrição
        if (!descricao || descricao.value.trim() === "") {
            evento.preventDefault();
            alert("Informe a descrição da avaliação.");
            descricao?.focus();
            return;
        }

        // Verificar tipo
        if (!tipo || tipo.value === "") {
            evento.preventDefault();
            alert("Selecione o tipo de avaliação.");
            tipo?.focus();
            return;
        }

        // Verificar nota
        const valorNota = Number(nota?.value);

        if (
            !nota ||
            nota.value.trim() === "" ||
            !Number.isFinite(valorNota) ||
            valorNota < 0 ||
            valorNota > 10
        ) {
            evento.preventDefault();
            alert("Informe uma nota válida entre 0 e 10.");
            nota?.focus();
            return;
        }

        // Verificar bimestre
        if (
            !bimestre ||
            !["1", "2", "3", "4"].includes(bimestre.value)
        ) {
            evento.preventDefault();
            alert("Selecione um bimestre válido.");
            bimestre?.focus();
            return;
        }

    });

});
