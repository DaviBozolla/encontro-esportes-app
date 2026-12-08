function criarCardPartida(partida) {
    const li = document.createElement("li");

    // o card inteiro é um link para os detalhes da partida
    const card = document.createElement("a");
    card.className = "card card-partida";
    card.href = `partida.html?id=${partida.id}`;
    li.appendChild(card);

    const titulo = document.createElement("h3");
    titulo.textContent = `${partida.esporte} por ${partida.criador}`;
    card.appendChild(titulo);

    const data = document.createElement("p");
    const dataFormatada = new Date(partida.dataHora).toLocaleString("pt-BR", {dateStyle: "full", timeStyle: "short"});
    data.textContent = `Data: ${dataFormatada}`;
    card.appendChild(data);

    const local = document.createElement("p");
    local.textContent = `Local: ${partida.local}`;
    card.appendChild(local);

    const vagas = document.createElement("p");
    vagas.textContent = `Vagas: ${partida.participantes}/${partida.maxParticipantes} confirmados`;
    card.appendChild(vagas);

    if (partida.descricao !== null) {
        const descricao = document.createElement("p");
        descricao.textContent = `Descrição: ${partida.descricao}`;
        descricao.className = "texto-suave";
        card.appendChild(descricao);
    }

    return li;
}
