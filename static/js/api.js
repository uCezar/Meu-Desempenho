// FUNÇÃO CENTRAL DE REQUISIÇÕES

async function requisicaoAPI(url, configuracoes = {}) {

    const opcoes = {
        method: configuracoes.method || "GET",

        headers: {
            "Accept": "application/json",
            ...configuracoes.headers
        },

        // Mantém a sessão do usuário nas requisições ao Flask
        credentials: "same-origin"
    };

    // Se houver dados, transforma o objeto em JSON

    if (configuracoes.dados !== undefined) {
        opcoes.headers["Content-Type"] = "application/json";
        opcoes.body = JSON.stringify(configuracoes.dados);
    }

    let resposta;

    // REALIZAR A REQUISIÇÃO

    try {
        resposta = await fetch(url, opcoes);

    } catch (erro) {
        throw new Error(
            "Não foi possível conectar ao servidor. Verifique sua conexão."
        );
    }

    // PROCESSAR A RESPOSTA

    let resultado = null;

    const tipoConteudo = resposta.headers.get("content-type") || "";

    if (resposta.status !== 204 && resposta.status !== 205) {

        if (tipoConteudo.includes("application/json")) {

            try {
                resultado = await resposta.json();

            } catch (erro) {
                throw new Error("O servidor retornou um JSON inválido.");
            }

        } else {

            const texto = await resposta.text();

            if (!resposta.ok) {
                throw new Error(
                    texto.trim() || "Erro HTTP: " + resposta.status
                );
            }

            throw new Error(
                "O servidor não retornou JSON. Verifique a configuração da rota Flask."
            );
        }
    }

    // VERIFICAR ERROS HTTP

    if (!resposta.ok) {

        let mensagemErro = null;

        if (resultado && typeof resultado === "object") {
            mensagemErro =
                resultado.erro ||
                resultado.mensagem ||
                resultado.message;
        }

        throw new Error(
            mensagemErro || "Erro HTTP: " + resposta.status
        );
    }

    return resultado;
}

// BUSCAR DADOS (GET)

async function buscarDados(url) {
    return await requisicaoAPI(url);
}

// ENVIAR DADOS (POST)

async function enviarDados(url, dados) {
    return await requisicaoAPI(url, {
        method: "POST",
        dados: dados
    });
}

// ATUALIZAR DADOS (PUT)

async function atualizarDados(url, dados) {
    return await requisicaoAPI(url, {
        method: "PUT",
        dados: dados
    });
}

// ATUALIZAR PARCIALMENTE (PATCH)

async function atualizarParcialmente(url, dados) {
    return await requisicaoAPI(url, {
        method: "PATCH",
        dados: dados
    });
}

// EXCLUIR DADOS (DELETE)

async function excluirDados(url) {
    return await requisicaoAPI(url, {
        method: "DELETE"
    });
}
