const usuario = usuarioLogado();
const parametros = new URLSearchParams(window.location.search);
const partidaId = parametros.get("id");

if (usuario === null) {
    window.location.href = "index.html";
} else {
    carregarTela();
}

async function carregarTela() {
    const partida = await carregarPartida();
    if (partida === null) {
        return;
    }

    const idsInscritos = await carregarInscritos();

    mostrarBotao(partida, idsInscritos);
}

async function carregarPartida() {
    const resposta = await fetch(`http://localhost:8080/partidas/${partidaId}`);
    const partida = await resposta.json();

    if (!resposta.ok) {
        const erro = document.getElementById("erro-geral");
        erro.textContent = partida.erro;
        return null;
    }

    document.getElementById("partida-titulo").textContent = `${partida.esporte} por ${partida.criador}`;
    document.getElementById("partida-data").textContent = `Data: ${new Date(partida.dataHora).toLocaleString("pt-BR", {dateStyle: "full", timeStyle: "short"})}`;
    document.getElementById("partida-local").textContent = `Local: ${partida.local}`;
    document.getElementById("partida-vagas").textContent = `Vagas: ${partida.participantes}/${partida.maxParticipantes} confirmados`;
    if (partida.descricao !== null) {
        document.getElementById("partida-descricao").textContent = `Descrição: ${partida.descricao}`;
    }

    return partida;
}

async function carregarInscritos() {
    const resposta = await fetch(`http://localhost:8080/partidas/${partidaId}/participantes`);
    const participantes = await resposta.json();

    const listaInscritos = document.getElementById("lista-inscritos");
    listaInscritos.innerHTML = ""; 

    const idsInscritos = [];

    for (const participante of participantes) {
        const li = document.createElement("li");
        li.className = "card";
        li.textContent = participante.nome;
        listaInscritos.appendChild(li);
        idsInscritos.push(participante.id);
    }

    return idsInscritos;
}

function mostrarBotao(partida, idsInscritos) {
    const acoes = document.getElementById("acoes");
    acoes.innerHTML = "";
    const botao = document.createElement("button");

    if (partida.criadorId === usuario.id) {
        botao.textContent = "Cancelar partida";
        botao.className = "botao-perigo";
        
        botao.addEventListener("click", async (event) => {
            const certeza = confirm("Deseja mesmo cancelar esta partida?");

            if (!certeza) {
                return;
            }

            const resposta = await fetch(`http://localhost:8080/usuarios/${usuario.id}/partidas/${partidaId}`, {
                method: "DELETE"
            });

            if (resposta.ok) {
                window.location.href = "inicio.html";
            }
        });
    } else if (idsInscritos.includes(usuario.id)) {
        botao.textContent = "Sair da partida";
        botao.className = "botao-perigo";

        botao.addEventListener("click", async (event) => {
            const certeza = confirm("Deseja mesmo sair desta partida?");

            if (!certeza) {
                return;
            }

            const resposta = await fetch(`http://localhost:8080/partidas/${partidaId}/participantes/${usuario.id}`, {
                method: "DELETE"
            });

            if (resposta.ok) {
                carregarTela();
            }
        })
    } else if (partida.maxParticipantes <= partida.participantes) {
        botao.textContent = "Partida lotada";
        botao.disabled = true;
    } else {
        botao.textContent = "Entrar na partida";

        botao.addEventListener("click", async (event) => {
            const resposta = await fetch(`http://localhost:8080/partidas/${partidaId}/participantes/${usuario.id}`, {
                method: "POST",
            });

            if (resposta.ok) {
                carregarTela();
            } else {
                const corpo = await resposta.json();
                alert(corpo.erro);
                carregarTela();
            }
        })
    }

    acoes.appendChild(botao);
}