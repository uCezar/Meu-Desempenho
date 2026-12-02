// SELECIONAR ELEMENTOS HTML

let formulario = document.getElementById("formEditarAvaliacao");

let campoId = document.getElementById("avaliacao_id");
let campoDescricao = document.getElementById("descricao");
let campoTipo = document.getElementById("tipo");
let campoNota = document.getElementById("nota");
let campoBimestre = document.getElementById("bimestre");


// VALIDAR DESCRIÇÃO

function validarDescricao() {
    let descricao = campoDescricao.value.trim();

    if (descricao === "") {
        campoDescricao.setCustomValidity(
            "Informe a descrição da avaliação!"
        );
        return false;
    }

    campoDescricao.setCustomValidity("");
    return true;
}


// VALIDAR TIPO DE AVALIAÇÃO

function validarTipo() {
    if (campoTipo.value.trim() === "") {
        campoTipo.setCustomValidity(
            "Selecione o tipo de avaliação!"
        );
        return false;
    }

    campoTipo.setCustomValidity("");
    return true;
}


// VALIDAR NOTA

function validarNota() {
    let valor = campoNota.value.trim().replace(",", ".");

    if (valor === "") {
        campoNota.setCustomValidity("Informe a nota!");
        return false;
    }

    let nota = Number(valor);
    let casasDecimais = valor.split(".")[1];

    if (
        !Number.isFinite(nota) ||
        nota < 0 ||
        nota > 10 ||
        (casasDecimais && casasDecimais.length > 1)
    ) {
        campoNota.setCustomValidity(
            "A nota deve estar entre 0 e 10, com no máximo uma casa decimal."
        );
        return false;
    }

    campoNota.setCustomValidity("");
    return true;
}


// VALIDAR BIMESTRE

function validarBimestre() {
    let bimestre = Number(campoBimestre.value);

    if (
        campoBimestre.value === "" ||
        !Number.isInteger(bimestre) ||
        bimestre < 1 ||
        bimestre > 4
    ) {
        campoBimestre.setCustomValidity(
            "Selecione um bimestre válido, de 1 a 4."
        );
        return false;
    }

    campoBimestre.setCustomValidity("");
    return true;
}


// VALIDAR E PREPARAR A AVALIAÇÃO

function prepararAvaliacao(event) {

    event.preventDefault();

    let descricaoValida = validarDescricao();
    let tipoValido = validarTipo();
    let notaValida = validarNota();
    let bimestreValido = validarBimestre();

    if (
        !descricaoValida ||
        !tipoValido ||
        !notaValida ||
        !bimestreValido
    ) {
        formulario.reportValidity();
        return;
    }

    // CRIAR OBJETO COM OS DADOS

    let dadosAvaliacao = {
        avaliacao_id: campoId ? campoId.value : null,
        descricao: campoDescricao.value.trim(),
        tipo: campoTipo.value,
        nota: Number(campoNota.value.replace(",", ".")),
        bimestre: Number(campoBimestre.value)
    };

    console.log("Avaliação preparada:", dadosAvaliacao);

    console.log(
        "JSON:",
        JSON.stringify(dadosAvaliacao)
    );
}


// LIMPAR ERROS AO MODIFICAR OS CAMPOS

if (campoDescricao) {
    campoDescricao.addEventListener("input", validarDescricao);
}

if (campoTipo) {
    campoTipo.addEventListener("change", validarTipo);
}

if (campoNota) {
    campoNota.addEventListener("input", validarNota);
}

if (campoBimestre) {
    campoBimestre.addEventListener("change", validarBimestre);
}


// EVENTO DE ENVIO DO FORMULÁRIO

if (formulario) {
    formulario.addEventListener("submit", prepararAvaliacao);
}
