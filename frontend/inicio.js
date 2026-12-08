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
        const li = document.createElement("li");
        li.className = "card card-partida";

        const tituloPartida = document.createElement("h3");
        tituloPartida.textContent = `${partida.esporte} por ${partida.criador}`;
        li.appendChild(tituloPartida);

        const data = document.createElement("p");
        const dataFormatada = new Date(partida.dataHora).toLocaleString("pt-BR", {dateStyle: "full", timeStyle: "short"});
        data.textContent = dataFormatada; 
        li.appendChild(data);

        const local = document.createElement("p");
        local.textContent = `Local: ${partida.local}`;
        li.appendChild(local);

        const vagas = document.createElement("p");
        vagas.textContent = `Vagas: ${partida.participantes}/${partida.maxParticipantes} confirmados`;
        li.appendChild(vagas);

        if (partida.descricao !== null) {
            const descricao = document.createElement("p");
            descricao.textContent = partida.descricao;
            descricao.className = "texto-suave";
            li.appendChild(descricao);
        }

        const a = document.createElement("a");
        a.href = `partida.html?id=${partida.id}`;
        a.textContent = "Ver detalhes";
        li.appendChild(a);

        listaPartidas.appendChild(li);
    }
}
