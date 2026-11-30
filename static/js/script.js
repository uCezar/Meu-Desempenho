let senha = document.getElementById("senha");
let confirmar_senha = document.getElementById("confirmar-senha");
let mensagem = document.getElementById("mensagem-senha");
let formulario = document.getElementById("form-cadastro");

// VALIDAÇÃO DE SENHAS

function validar_senha() {
    if (confirmar_senha.value === "") {
        mensagem.textContent = "";
    } else if (confirmar_senha.value !== senha.value) {
        mensagem.textContent = "As senhas não coincidem!";
    } else {
        mensagem.textContent = "";
    }
}

// IMPEDIR CADASTRO INVÁLIDO

function impedirCadastroinvalido(event) {
    if (confirmar_senha.value !== senha.value) {
        event.preventDefault();
        mensagem.textContent = "As senhas não coincidem!";
    }
}

// VALIDAR NOTAS CADASTRADAS

function validarNotas(notas) {
    if (!Array.isArray(notas)) {
        return false;
    }

    for (let i = 0; i < notas.length; i++) {
        if (
            typeof notas[i] !== "number" ||
            !Number.isFinite(notas[i]) ||
            notas[i] < 0 ||
            notas[i] > 10
        ) {
            return false;
        }

        let casasDecimais = String(notas[i]).split(".")[1];

        if (casasDecimais && casasDecimais.length > 1) {
            return false;
        }
    }

    return true;
}

// VALIDAR MÉDIAS CALCULADAS

function validarMedias(medias) {
    if (!Array.isArray(medias)) {
        return false;
    }

    for (let i = 0; i < medias.length; i++) {
        if (
            typeof medias[i] !== "number" ||
            !Number.isFinite(medias[i]) ||
            medias[i] < 0 ||
            medias[i] > 10
        ) {
            return false;
        }
    }

    return true;
}

// FORMATAR MÉDIAS PARA EXIBIÇÃO

function formatarMedia(media) {
    if (typeof media !== "number" || !Number.isFinite(media)) {
        return media;
    }

    return media.toFixed(1);
}

// CALCULAR MÉDIA BIMESTRAL

function calcularMediaBimestral(notas) {
    if (!validarNotas(notas)) {
        return null;
    }

    if (notas.length === 0) {
        return 0;
    }

    let soma = 0;

    for (let i = 0; i < notas.length; i++) {
        soma = soma + notas[i];
    }

    return soma / notas.length;
}

// CALCULAR MÉDIA ANUAL

function calcularMediaAnual(medias) {
    if (!validarMedias(medias) || medias.length > 4) {
        return null;
    }

    let soma = 0;

    for (let i = 0; i < medias.length; i++) {
        soma = soma + medias[i];
    }

    return soma / 4;
}

// CALCULAR PONTOS QUE FALTAM PARA ATINGIR 24 NO ANO

function calcularNotaRestanteMediaFinal(medias) {
    if (!validarMedias(medias) || medias.length > 4) {
        return null;
    }

    let soma = 0;

    for (let i = 0; i < medias.length; i++) {
        soma = soma + medias[i];
    }

    let nota_restante = 24 - soma;

    if (nota_restante <= 0) {
        return "Você já atingiu a nota mínima!";
    }

    return nota_restante;
}

// CALCULAR NOTA NECESSÁRIA NAS AVALIAÇÕES RESTANTES

function calcularNotaRestante(medias, notas, totalAvaliacoes) {

    // 1. Validar os dados recebidos

    if (
        !validarMedias(medias) ||
        !validarNotas(notas) ||
        medias.length > 3 ||
        !Number.isInteger(totalAvaliacoes) ||
        totalAvaliacoes <= 0 ||
        notas.length > totalAvaliacoes
    ) {
        return "Dados ou quantidade de avaliações inválidos!";
    }

    // 2. Somar as médias dos outros bimestres

    let somaMedias = 0;

    for (let i = 0; i < medias.length; i++) {
        somaMedias = somaMedias + medias[i];
    }

    // 3. Descobrir a média necessária no bimestre atual

    let mediaNecessaria = 24 - somaMedias;

    // 4. Somar as notas que o aluno já recebeu

    let somaNotas = 0;

    for (let i = 0; i < notas.length; i++) {
        somaNotas = somaNotas + notas[i];
    }

    // 5. Descobrir quantas avaliações ainda faltam

    let avaliacoesRestantes = totalAvaliacoes - notas.length;

    // 6. Calcular quantos pontos ainda são necessários

    let pontosNecessarios = (mediaNecessaria * totalAvaliacoes) - somaNotas;

    // 7. Verificar se todas as avaliações já foram realizadas

    if (avaliacoesRestantes === 0) {
        if (pontosNecessarios <= 0) {
            return "Você já atingiu a média anual desejada!";
        } else {
            return "Todas as avaliações já foram realizadas, mas a meta não foi atingida.";
        }
    }

    // 8. Calcular a média necessária nas avaliações restantes

    let notaNecessaria = pontosNecessarios / avaliacoesRestantes;

    // 9. Verificar se a meta já foi atingida

    if (notaNecessaria <= 0) {
        return "Você já atingiu a média anual desejada!";
    }

    // 10. Verificar se ainda é possível alcançar a média

    if (notaNecessaria > 10) {
        return "Não é mais possível atingir a média 6 com as avaliações restantes.";
    }

    return notaNecessaria;
}

// EVENTOS DO FORMULÁRIO

if (senha && confirmar_senha && mensagem) {
    senha.addEventListener("input", validar_senha);
    confirmar_senha.addEventListener("input", validar_senha);
}

if (formulario && senha && confirmar_senha && mensagem) {
    formulario.addEventListener("submit", impedirCadastroinvalido);
}
