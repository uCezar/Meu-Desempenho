function obterDadosDesempenho() {
    const elemento = document.getElementById("dados-desempenho");

    if (!elemento) return null;

    try {
        return JSON.parse(elemento.textContent);
    } catch (erro) {
        console.error("Erro ao converter os dados:", erro);
        return null;
    }
}

function formatarNumero(valor) {
    if (typeof valor !== "number" || !Number.isFinite(valor)) {
        return "--";
    }

    return valor.toLocaleString("pt-BR", {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1
    });
}

function atualizarResumo(dados) {
    document.getElementById("mediaGeral").textContent =
        formatarNumero(dados.media_geral);

    document.getElementById("pontosAcumulados").textContent =
        formatarNumero(dados.pontos_acumulados) + " / 24";

    document.getElementById("metaAnual").textContent =
        "24 pontos por disciplina";

    const barra = document.getElementById("barraProgresso");
    const texto = document.getElementById("textoProgresso");

    const percentual = dados.pontos_acumulados / 24 * 100;

    barra.style.width = Math.min(percentual, 100) + "%";

    texto.textContent =
        "Média de pontos acumulados por disciplina: " +
        formatarNumero(dados.pontos_acumulados) +
        " de 24 (" + formatarNumero(Math.min(percentual, 100)) + "%).";
}

function criarGraficoBimestres(dados) {
    const canvas = document.getElementById("graficoBimestres");

    if (!canvas || typeof Chart === "undefined") return;

    const disciplinas = dados.disciplinas || [];

    new Chart(canvas, {
        type: "bar",
        data: {
            labels: ["1º Bimestre", "2º Bimestre", "3º Bimestre", "4º Bimestre"],
            datasets: disciplinas.map(d => ({
                label: d.nome,
                data: d.bimestres.map(b => b.media),
                borderWidth: 1,
                borderRadius: 5
            }))
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            spanGaps: false,
            scales: {
                y: {
                    beginAtZero: true,
                    min: 0,
                    max: 10
                }
            }
        }
    });
}

function criarGraficoDisciplinas(dados) {
    const canvas = document.getElementById("graficoDisciplinas");

    if (!canvas || typeof Chart === "undefined") return;

    const disciplinas = dados.disciplinas || [];

    new Chart(canvas, {
        type: "bar",
        data: {
            labels: disciplinas.map(d => d.nome),
            datasets: [{
                label: "Média",
                data: disciplinas.map(d => d.media),
                borderWidth: 1,
                borderRadius: 8
            }]
        },
        options: {
            indexAxis: "y",
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                x: {
                    beginAtZero: true,
                    min: 0,
                    max: 10
                }
            }
        }
    });
}


function atualizarProgressoDisciplinas(dados) {
    const container = document.getElementById("progressoDisciplinas");

    if (!container) return;

    container.innerHTML = "";

    dados.disciplinas.forEach(disciplina => {
        const percentual = Math.min(
            disciplina.percentual_meta || 0,
            100
        );

        const card = document.createElement("div");
        card.className = "progresso-disciplina";

        const titulo = document.createElement("h3");
        titulo.textContent = disciplina.nome;

        const pontos = document.createElement("p");
        pontos.textContent =
            formatarNumero(disciplina.pontos_anuais) + " / 24 pontos";

        const fundo = document.createElement("div");
        fundo.className = "barra-fundo";

        const barra = document.createElement("div");
        barra.className = "barra-progresso";
        barra.style.width = percentual + "%";

        fundo.appendChild(barra);

        const status = document.createElement("p");
        status.textContent = disciplina.meta_atingida
            ? "Meta anual atingida"
            : "Meta ainda não atingida";

        card.append(titulo, pontos, fundo, status);

        container.appendChild(card);
    });
}


function atualizarMensagemDesempenho(dados) {
    const elemento = document.getElementById("mensagemDesempenho");

    const disciplinas = dados.disciplinas || [];

    if (!disciplinas.length) {
        elemento.textContent =
            "Cadastre disciplinas e avaliações para acompanhar seu desempenho.";
        return;
    }

    const atingidas = disciplinas.filter(d => d.meta_atingida).length;

    const pendentes = disciplinas.length - atingidas;

    elemento.textContent =
        "Você atingiu a meta anual em " + atingidas +
        " de " + disciplinas.length + " disciplinas. " +
        pendentes + " ainda não atingiram a meta de 24 pontos " +
        "com pelo menos 6 pontos em cada bimestre.";
}

const dadosDesempenho = obterDadosDesempenho();

if (dadosDesempenho) {
    atualizarResumo(dadosDesempenho);
    criarGraficoBimestres(dadosDesempenho);
    criarGraficoDisciplinas(dadosDesempenho);
    atualizarMensagemDesempenho(dadosDesempenho);
    atualizarProgressoDisciplinas(dadosDesempenho);
}
