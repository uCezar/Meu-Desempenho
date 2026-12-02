// SELECIONAR ELEMENTOS HTML

let modal = document.getElementById("modalDisciplina");

let botaoAbrir = document.getElementById("abrirModal");

let botaoAbrirVazio = document.getElementById("abrirModalVazio");

let botaoFechar = document.getElementById("fecharModal");

let formularioDisciplina = document.querySelector("#modalDisciplina form");

let campoNomeDisciplina = document.getElementById("materia");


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

    // Validar o nome da disciplina

    if (!validarNomeDisciplina()) {

        event.preventDefault();

        campoNomeDisciplina.reportValidity();

        campoNomeDisciplina.focus();

        return;
    }

    // Remover espaços desnecessários

    campoNomeDisciplina.value =
        campoNomeDisciplina.value.trim();

    // Preparar os dados da disciplina

    let dadosDisciplina = {
        materia: campoNomeDisciplina.value
    };

    console.log("Disciplina preparada:", dadosDisciplina);

    console.log(
        "Dados do formulário:",
        JSON.stringify(dadosDisciplina)
    );

    // O formulário será enviado normalmente ao Flask.
}


// EVENTO DE ENVIO DO FORMULÁRIO

if (formularioDisciplina && campoNomeDisciplina) {

    formularioDisciplina.addEventListener(
        "submit",
        prepararCadastroDisciplina
    );
}
