function criarCardPartida(partida) {
    const li = document.createElement("li");
    li.className = "card card-partida";

    const titulo = document.createElement("h3");
    titulo.textContent = `${partida.esporte} por ${partida.criador}`;
    li.appendChild(titulo);

    const data = document.createElement("p")
    const dataFormatada = new Date(partida.dataHora).toLocaleString("pt-BR", {dateStyle: "full", timeStyle: "short"});
    data.textContent = `Data: ${dataFormatada}`; 
    li.appendChild(data);

    const local = document.createElement("p");
    local.textContent = `Local: ${partida.local}`;
    li.appendChild(local);

    const vagas = document.createElement("p");
    vagas.textContent = `Vagas: ${partida.participantes}/${partida.maxParticipantes} confirmados`;
    li.appendChild(vagas);

    if (partida.descricao !== null) {
        const descricao = document.createElement("p");
        descricao.textContent = `Descrição: ${partida.descricao}`;
        descricao.className = "texto-suave";
        li.appendChild(descricao);
    }

    const a = document.createElement("a")
    a.href = `partida.html?id=${partida.id}`;
    a.textContent = "Ver detalhes";
    li.appendChild(a);
     
    return li;
}