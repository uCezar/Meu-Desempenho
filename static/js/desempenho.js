// OBTER DADOS DO FLASK

function obterDadosDesempenho() {

    let elementoDados = document.getElementById("dados-desempenho");

    if (!elementoDados) {
        console.error("Elemento de dados não encontrado!");
        return null;
    }

    try {
        let dados = JSON.parse(elementoDados.textContent);

        return dados;

    } catch (erro) {
        console.error("Erro ao converter os dados:", erro);
        return null;
    }
}


// FORMATAR NÚMEROS PARA EXIBIÇÃO

function formatarNumero(valor) {

    if (typeof valor !== "number" || !Number.isFinite(valor)) {
        return "--";
    }

    return valor.toLocaleString("pt-BR", {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1
    });
}


// ATUALIZAR INFORMAÇÕES DO PAINEL

function atualizarResumo(dados) {

    // Selecionar elementos HTML

    let mediaGeral = document.getElementById("mediaGeral");
    let pontosAcumulados = document.getElementById("pontosAcumulados");
    let metaAnual = document.getElementById("metaAnual");
    let barraProgresso = document.getElementById("barraProgresso");
    let textoProgresso = document.getElementById("textoProgresso");


    // Atualizar média geral

    if (mediaGeral) {
        mediaGeral.textContent = formatarNumero(dados.media_geral);
    }


    // Atualizar pontos acumulados

    const meta = 24;

    if (pontosAcumulados) {

        if (
            typeof dados.pontos_acumulados === "number" &&
            Number.isFinite(dados.pontos_acumulados)
        ) {
            pontosAcumulados.textContent =
                formatarNumero(dados.pontos_acumulados) + " / " + meta;

        } else {
            pontosAcumulados.textContent = "-- / " + meta;
        }
    }


    // Atualizar meta anual

    if (metaAnual) {
        metaAnual.textContent = meta + " pontos";
    }


    // Calcular porcentagem de progresso

    let pontos = dados.pontos_acumulados;

    if (typeof pontos !== "number" || !Number.isFinite(pontos)) {
        pontos = 0;
    }

    let percentual = (pontos / meta) * 100;

    // Limitar a barra entre 0% e 100%

    let progressoVisual = Math.min(Math.max(percentual, 0), 100);


    // Atualizar barra de progresso

    if (barraProgresso) {
        barraProgresso.style.width = progressoVisual + "%";
    }


    // Atualizar texto de progresso

    if (textoProgresso) {
        textoProgresso.textContent =
            "Você acumulou " +
            formatarNumero(pontos) +
            " de " +
            meta +
            " pontos (" +
            formatarNumero(progressoVisual) +
            "% da meta).";
    }
}


function criarGraficoBimestres(dados) {

    // Selecionar o canvas do gráfico

    let canvas = document.getElementById("graficoBimestres");

    if (!canvas) {
        console.error("Canvas dos bimestres não encontrado!");
        return;
    }

    // Verificar se Chart.js está disponível

    if (typeof Chart === "undefined") {
        console.error("Chart.js não foi carregado!");
        return;
    }

    // Verificar os dados recebidos

    if (!Array.isArray(dados.bimestres)) {
        console.error("Dados dos bimestres inválidos!");
        return;
    }

    // Separar os nomes e as médias

    let nomes = dados.bimestres.map(bimestre => bimestre.nome);

    let medias = dados.bimestres.map(bimestre => {

        // Bimestre sem nota será considerado zero

        if (bimestre.media === null) {
            return 0;
        }

        return bimestre.media;
    });

    // Criar o gráfico

    new Chart(canvas, {

        type: "bar",

        data: {
            labels: nomes,

            datasets: [{
                label: "Média",

                data: medias,

                backgroundColor: "rgba(69, 104, 220, 0.75)",

                borderColor: "#4568dc",

                borderWidth: 1,

                borderRadius: 8
            }]
        },

        options: {

            responsive: true,

            maintainAspectRatio: false,

            plugins: {
                legend: {
                    display: false
                },

                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return "Média: " +
                                context.parsed.y.toLocaleString("pt-BR", {
                                    minimumFractionDigits: 1,
                                    maximumFractionDigits: 1
                                });
                        }
                    }
                }
            },

            scales: {

                y: {
                    beginAtZero: true,
                    min: 0,
                    max: 10,

                    ticks: {
                        stepSize: 2
                    }
                },

                x: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

function criarGraficoDisciplinas(dados) {

    // Selecionar o canvas

    let canvas = document.getElementById("graficoDisciplinas");

    if (!canvas) {
        console.error("Canvas das disciplinas não encontrado!");
        return;
    }

    // Verificar se Chart.js está disponível

    if (typeof Chart === "undefined") {
        console.error("Chart.js não foi carregado!");
        return;
    }

    // Verificar os dados recebidos

    if (!Array.isArray(dados.disciplinas)) {
        console.error("Dados das disciplinas inválidos!");
        return;
    }

    // Separar nomes e médias

    let nomes = dados.disciplinas.map(
        disciplina => disciplina.nome
    );

    let medias = dados.disciplinas.map(disciplina => {

        if (disciplina.media === null) {
            return 0;
        }

        return disciplina.media;
    });

    // Criar gráfico

    new Chart(canvas, {

        type: "bar",

        data: {
            labels: nomes,

            datasets: [{
                label: "Média",

                data: medias,

                backgroundColor: "rgba(69, 156, 220, 0.75)",

                borderColor: "#459cdc",

                borderWidth: 1,

                borderRadius: 8
            }]
        },

        options: {

            indexAxis: "y",

            responsive: true,

            maintainAspectRatio: false,

            plugins: {
                legend: {
                    display: false
                }
            },

            scales: {

                x: {
                    beginAtZero: true,
                    min: 0,
                    max: 10,

                    ticks: {
                        stepSize: 2
                    }
                },

                y: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

 // MENSAGENS AUTOMÁTICAS DE DESEMPENHO

function atualizarMensagemDesempenho(dados) {

    // Selecionar o elemento HTML

    let elementoMensagem = document.getElementById("mensagemDesempenho");

    if (!elementoMensagem) {
        console.error("Elemento de mensagem não encontrado!");
        return;
    }

    // Verificar os pontos recebidos

    let pontos = dados.pontos_acumulados;

    if (
        typeof pontos !== "number" ||
        !Number.isFinite(pontos) ||
        pontos < 0
    ) {
        elementoMensagem.textContent =
            "Não foi possível calcular seu desempenho no momento.";
        return;
    }

    // Definir a meta anual

    const meta = 24;

    // Calcular o percentual alcançado

    let percentual = (pontos / meta) * 100;

    // Calcular quantos pontos faltam

    let pontosRestantes = Math.max(meta - pontos, 0);

    // Formatar os valores para exibição

    let pontosFormatados = pontos.toLocaleString("pt-BR", {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1
    });

    let restantesFormatados = pontosRestantes.toLocaleString("pt-BR", {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1
    });

    // Criar mensagem de acordo com o desempenho

    let mensagem = "";

    if (pontos >= meta) {

        mensagem =
            "Parabéns! Você já atingiu a meta anual de 24 pontos. Continue mantendo seu bom desempenho!";

    } else if (percentual >= 75) {

        mensagem =
            "Você está próximo de atingir sua meta anual! " +
            "Já acumulou " + pontosFormatados +
            " pontos e faltam apenas " + restantesFormatados +
            " pontos para alcançar os 24 pontos.";

    } else if (pontos > 0) {

        mensagem =
            "Você já acumulou " + pontosFormatados +
            " de 24 pontos. Ainda faltam " + restantesFormatados +
            " pontos para atingir sua meta. Continue acompanhando suas notas!";

    } else {

        mensagem =
            "Você ainda não possui pontos acumulados. " +
            "Registre suas avaliações para acompanhar seu desempenho!";
    }

    // Identificar bimestres sem média registrada

    let bimestresPendentes = [];

    if (Array.isArray(dados.bimestres)) {

        bimestresPendentes = dados.bimestres.filter(
            bimestre => bimestre.media === null
        );
    }

    // Acrescentar informação sobre bimestres pendentes

    if (bimestresPendentes.length > 0) {

        let nomesBimestres = bimestresPendentes.map(
            bimestre => bimestre.nome
        );

        mensagem +=
            " Ainda não há média registrada em: " +
            nomesBimestres.join(", ") + ".";
    }

    // Exibir mensagem no HTML

    elementoMensagem.textContent = mensagem;
}



// EXECUTAR ATUALIZAÇÃO DO PAINEL

let dadosDesempenho = obterDadosDesempenho();

if (dadosDesempenho) {

    console.log("Dados recebidos:", dadosDesempenho);

    atualizarResumo(dadosDesempenho);

    criarGraficoBimestres(dadosDesempenho);

    criarGraficoDisciplinas(dadosDesempenho);

    atualizarMensagemDesempenho(dadosDesempenho);
}