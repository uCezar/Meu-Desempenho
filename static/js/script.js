let senha = document.getElementById("senha");
let confirmar_senha = document.getElementById("confirmar-senha");
let mensagem = document.getElementById("mensagem-senha");
let formulario = document.getElementById("form-cadastro");

// VALIDAÇÃO DE SENHAS

function validar_senha() {
    if (confirmar_senha.value === "") {
        mensagem.textContent = "";
    } else if (confirmar_senha.value != senha.value) {
        mensagem.textContent = "As senhas não coincidem!";
    } else {
        mensagem.textContent = "";
    }
}

// IMPEDIR CADASTRO INVÁLIDO

function impedirCadastroinvalido(event) {
    if (confirmar_senha.value != senha.value) {
        event.preventDefault();
        mensagem.textContent = "As senhas não coincidem!";
    }
}

// CALCULAR MÉDIA BIMESTRAL

function calcularMediaBimestral(notas) {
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
    if (medias.length === 0) {
        return 0;
    }

    let soma = 0;

    for (let i = 0; i < medias.length; i++) {
        soma = soma + medias[i];
    }

    return soma / medias.length;
}

// CALCULAR PONTOS QUE FALTAM PARA ATINGIR 24 NO ANO

function calcularNotaRestanteMediaFinal(medias) {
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

    // 1. Somar as médias dos outros bimestres

    let somaMedias = 0;

    for (let i = 0; i < medias.length; i++) {
        somaMedias = somaMedias + medias[i];
    }

    // 2. Descobrir a média necessária no bimestre atual

    let mediaNecessaria = 24 - somaMedias;

    // 3. Somar as notas que o aluno já recebeu

    let somaNotas = 0;

    for (let i = 0; i < notas.length; i++) {
        somaNotas = somaNotas + notas[i];
    }

    // 4. Descobrir quantas avaliações ainda faltam

    let avaliacoesRestantes = totalAvaliacoes - notas.length;

    if (avaliacoesRestantes < 0 || totalAvaliacoes <= 0) {
        return "Quantidade de avaliações inválida!";
    }

    // 5. Calcular quantos pontos ainda são necessários

    let pontosNecessarios = (mediaNecessaria * totalAvaliacoes) - somaNotas;

    // 6. Verificar se todas as avaliações já foram realizadas

    if (avaliacoesRestantes === 0) {
        if (pontosNecessarios <= 0) {
            return "Você já atingiu a média anual desejada!";
        } else {
            return "Todas as avaliações já foram realizadas, mas a meta não foi atingida.";
        }
    }

    // 7. Calcular a média necessária nas avaliações restantes

    let notaNecessaria = pontosNecessarios / avaliacoesRestantes;

    // 8. Verificar se a meta já foi atingida

    if (notaNecessaria <= 0) {
        return "Você já atingiu a média anual desejada!";
    }

    // 9. Verificar se ainda é possível alcançar a média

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

if (formulario) {
    formulario.addEventListener("submit", impedirCadastroinvalido);
}