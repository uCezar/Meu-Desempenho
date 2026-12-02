// SELECIONAR ELEMENTOS HTML

let modal = document.getElementById("modalDisciplina");

let botaoAbrir = document.getElementById("abrirModal");

let botaoAbrirVazio = document.getElementById("abrirModalVazio");

let botaoFechar = document.getElementById("fecharModal");

let formularioDisciplina = document.querySelector("#modalDisciplina form");

let campoNomeDisciplina = document.getElementById("nome");


// FUNÇÃO PARA ABRIR O MODAL

function abrirModalDisciplina() {
    if (modal) {
        modal.showModal();
    }
}


// FUNÇÃO PARA FECHAR O MODAL

function fecharModalDisciplina() {
    if (modal && modal.open) {
        modal.close();
    }
}


// EVENTOS PARA ABRIR O MODAL

if (botaoAbrir) {
    botaoAbrir.addEventListener("click", abrirModalDisciplina);
}

if (botaoAbrirVazio) {
    botaoAbrirVazio.addEventListener("click", abrirModalDisciplina);
}


// EVENTO PARA FECHAR O MODAL

if (botaoFechar) {
    botaoFechar.addEventListener("click", fecharModalDisciplina);
}


// VALIDAR NOME DA DISCIPLINA

function validarNomeDisciplina() {

    let nome = campoNomeDisciplina.value.trim();

    if (nome === "") {

        campoNomeDisciplina.setCustomValidity(
            "Informe o nome da disciplina!"
        );

        return false;
    }

    campoNomeDisciplina.setCustomValidity("");

    return true;
}


// LIMPAR MENSAGEM DE ERRO AO DIGITAR

if (campoNomeDisciplina) {

    campoNomeDisciplina.addEventListener("input", function() {
        campoNomeDisciplina.setCustomValidity("");
    });

}


// PREPARAR CADASTRO DA DISCIPLINA

function prepararCadastroDisciplina(event) {

    event.preventDefault();

    if (!validarNomeDisciplina()) {

        campoNomeDisciplina.reportValidity();

        campoNomeDisciplina.focus();

        return;
    }

    let nome = campoNomeDisciplina.value.trim();

    let dadosDisciplina = {
        nome: nome
    };

    console.log("Dados preparados:", dadosDisciplina);

    console.log("JSON:", JSON.stringify(dadosDisciplina));
}


// EVENTO DE ENVIO DO FORMULÁRIO

if (formularioDisciplina && campoNomeDisciplina) {

    formularioDisciplina.addEventListener(
        "submit",
        prepararCadastroDisciplina
    );
}
