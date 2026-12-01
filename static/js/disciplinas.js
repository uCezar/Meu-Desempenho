// SELECIONAR ELEMENTOS HTML

let modal = document.getElementById("modalDisciplina");

let botaoAbrir = document.getElementById("abrirModal");

let botaoAbrirVazio = document.getElementById("abrirModalVazio");

let botaoFechar = document.getElementById("fecharModal");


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


// EVENTO PARA ABRIR O MODAL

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
