document.addEventListener("DOMContentLoaded", () => {
    const area = document.getElementById("notificacoes");
    const mensagens = document.getElementById("flash-messages");

    if (!area || !mensagens) {
        console.error("Área ou mensagens não encontradas.");
        return;
    }

    let notificacoes = [];

    try {
        notificacoes = JSON.parse(mensagens.textContent);
    } catch (erro) {
        console.error("Erro ao ler notificações:", erro);
        return;
    }

    notificacoes.forEach(([categoria, mensagem]) => {
        criarNotificacao(categoria, mensagem);
    });

    function criarNotificacao(categoria, mensagem) {
        const notificacao = document.createElement("div");

        notificacao.classList.add("notificacao", categoria);

        const texto = document.createElement("span");
        texto.textContent = mensagem;

        const fechar = document.createElement("button");
        fechar.type = "button";
        fechar.textContent = "×";
        fechar.setAttribute("aria-label", "Fechar notificação");

        fechar.addEventListener("click", () => {
            removerNotificacao(notificacao);
        });

        notificacao.appendChild(texto);
        notificacao.appendChild(fechar);

        area.appendChild(notificacao);

        setTimeout(() => {
            removerNotificacao(notificacao);
        }, 4000);
    }

    function removerNotificacao(notificacao) {
        if (!notificacao.isConnected) return;

        notificacao.classList.add("saindo");

        setTimeout(() => {
            notificacao.remove();
        }, 300);
    }
});
