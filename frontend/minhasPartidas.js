const usuario = usuarioLogado();

if (usuario === null) {
    window.location.href = "index.html";
} else {
    carregarPartidas();
}

async function carregarPartidas() {
    const resposta = await fetch(`http://localhost:8080/usuarios/${usuario.id}/partidas`);
    const partidas = await resposta.json();

    const listaCriadas = document.getElementById("lista-criadas");
    listaCriadas.innerHTML = "";

    const listaEntradas = document.getElementById("lista-entradas");
    listaEntradas.innerHTML = "";

    for (const partida of partidas) {
        const li = criarCardPartida(partida);
        if (usuario.id === partida.criadorId) {
            listaCriadas.appendChild(li);
        } else {
            listaEntradas.appendChild(li);
        }
    }

    if (listaCriadas.children.length === 0) {
        listaCriadas.textContent = "Você ainda não criou nenhuma partida";
    }

    if (listaEntradas.children.length === 0) {
        listaEntradas.textContent = "Você ainda não entrou em nenhuma partida";
    }
}