const usuario = usuarioLogado();

if (usuario == null) {
    window.location.href = "index.html"
} else {
    const paragrafo = document.getElementById("boas-vindas");
    paragrafo.textContent = "Olá, " + usuario.nome + "!";

    const botao = document.getElementById("botao-sair");
    botao.addEventListener("click", () => {
        sair();
        window.location.href = "index.html"
    });
    carregarFeed();
}

async function carregarFeed() {
    const resposta = await fetch(`http://localhost:8080/usuarios/${usuario.id}/feed`);
    const partidas = await resposta.json();

    const listaPartidas = document.getElementById("lista-feed")
    listaPartidas.innerHTML = "";

    if (partidas.length === 0) {
        listaPartidas.textContent = "Quando quem você segue criar partidas, elas aparecerão aqui.";
        return;
    }

    for (const partida of partidas) {
        const li = criarCardPartida(partida);
        listaPartidas.appendChild(li);
    }
}
