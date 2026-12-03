const usuario = usuarioLogado();
const formBusca = document.getElementById("form-busca");

if (usuario == null) {
    window.location.href = "index.html"
} else {
    carregarCatalogoEsportes();
    buscar();
}

formBusca.addEventListener("submit", (evento) => {
    evento.preventDefault();
    buscar();
})

async function carregarCatalogoEsportes() {
    const resposta = await fetch("http://localhost:8080/esportes");
    const catalogoEsportes = await resposta.json();

    const select = document.getElementById("select-esportes");

    for (const esporte of catalogoEsportes) {
        const opcao = document.createElement("option");
        opcao.value = esporte.id;
        opcao.textContent = esporte.nome;
        select.appendChild(opcao);
    }
}

async function buscar() {
    const dados = Object.fromEntries(new FormData(formBusca));

    const parametros = new URLSearchParams();
    for (const campo in dados) {
        if (dados[campo] !== "") {
            parametros.append(campo, dados[campo])
        }
    }   
    parametros.append("usuarioId", usuario.id);

    const resposta = await fetch(`http://localhost:8080/usuarios?${parametros}`);
    const corpo = await resposta.json();

    document.getElementById("erro-busca").textContent = "";
    const lista = document.getElementById("lista-resultados");
    lista.innerHTML = "";

    if (!resposta.ok) {
        document.getElementById("erro-busca").textContent = corpo.erro;
        return;   
    }

    const respostaSeguindo = await fetch(`http://localhost:8080/usuarios/${usuario.id}/seguindo`);
    const seguindo = await respostaSeguindo.json();

    const idsSeguindo = [];
    for (const pessoaSeguida of seguindo) {
        idsSeguindo.push(pessoaSeguida.id);
    }

    for (const pessoa of corpo) {
        const li = document.createElement("li");
        li.className = "card";

        li.textContent = `${pessoa.nome} - ${pessoa.localizacao}`;
        const botaoSeguir = document.createElement("button");

        if (idsSeguindo.includes(pessoa.id)) {
            botaoSeguir.textContent = "Seguindo";
            botaoSeguir.disabled = true;
        } else {
            botaoSeguir.textContent = "Seguir";
        }
        
        li.appendChild(botaoSeguir);

        lista.appendChild(li);

        botaoSeguir.addEventListener("click", async (evento) => {

        const resposta = await fetch(`http://localhost:8080/usuarios/${usuario.id}/seguindo/${pessoa.id}`, {
            method: "POST",
        });

        if (resposta.ok) {
            botaoSeguir.textContent = "Seguindo";
            botaoSeguir.disabled = true;
        } else {
            const corpo = await resposta.json();
            alert(corpo.erro);
        }
    })
    }
}

