const usuario = usuarioLogado();
const formPartida = document.getElementById("form-partida");

if (usuario == null) {
    window.location.href = "index.html";
} else {
    carregarCatalogoEsportes();
}

formPartida.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const dados = Object.fromEntries(new FormData(formPartida));
    for (const campo in dados) {
        if (dados[campo] === "") {
            dados[campo] = null;
        }
    }

    const resposta = await fetch(`http://localhost:8080/usuarios/${usuario.id}/partidas`, {
        method: "POST",
        headers: {"Content-Type" : "application/json"},
        body: JSON.stringify(dados)
    });

    const corpo = await resposta.json();

    for (const elemento of document.querySelectorAll(".erro")) {
        elemento.textContent = "";
    }
    const sucesso = document.getElementById("sucesso");
    sucesso.textContent = "";

    if (resposta.ok) {
        formPartida.reset();
        sucesso.textContent = "Partida criada com sucesso!"
        return;
    }

    if (corpo.erro) {
        document.getElementById("erro-geral").textContent = corpo.erro;
    } else {
        for (const campo in corpo) {
            document.getElementById("erro-" + campo).textContent = corpo[campo];
        }
    }
})

async function carregarCatalogoEsportes() {
    const resposta = await fetch(`http://localhost:8080/esportes`);
    const catalogoEsportes = await resposta.json();

    const select = document.getElementById("select-esportes");

    for (const esporte of catalogoEsportes) {
        const opcao = document.createElement("option");
        opcao.value = esporte.id;
        opcao.textContent = esporte.nome;
        select.appendChild(opcao);
    }
}