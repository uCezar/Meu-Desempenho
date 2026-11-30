async function buscarDados(url) {
    let resposta = await fetch(url);

    if (!resposta.ok){
        throw new Error("Erro HTTP:" + resposta.status);
        
    }

    let dados = await resposta.json();

    return dados;
}

async function enviarDados (url, dados){
    let resposta = await fetch(url, {
        method: "POST",

        headers: {
            "Content-type": "application/json"
        },

        body: JSON.stringify(dados)
    });

    if (!resposta.ok){
        throw new Error("Erro HTTP:" + resposta.status);
    }

    let resultado = await resposta.json();

    return resultado;
}

