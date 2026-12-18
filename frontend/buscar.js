const usuario = usuarioLogado();
const formBusca = document.getElementById("form-busca");
const botaoFiltros = document.getElementById("botao-filtros");

if (usuario == null) {
    window.location.href = "index.html"
} else {
    carregarCatalogoEsportes();

    const parametrosUrl = new URLSearchParams(window.location.search);

    const nomePesquisado = parametrosUrl.get("nome");
    if (nomePesquisado !== null) {
        formBusca.elements.nome.value = nomePesquisado;
    } 

    if (parametrosUrl.get("filtros") === "abrir") {
        formBusca.hidden = false;
        botaoFiltros.textContent = "Esconder filtros";
    }
    buscar();
}

formBusca.addEventListener("submit", (evento) => {
    evento.preventDefault();
    buscar();
})

botaoFiltros.addEventListener("click", () => {
    formBusca.hidden = !formBusca.hidden;

    if (formBusca.hidden) {
        botaoFiltros.textContent = "Filtros";
    } else {
        botaoFiltros.textContent = "Esconder filtros";
    }
});

async function buscar() {
    const dados = Object.fromEntries(new FormData(formBusca));

    const parametros = new URLSearchParams();
    for (const campo in dados) {
        if (dados[campo] !== "") {
            parametros.append(campo, dados[campo])
        }
    }   
    parametros.append("usuarioId", usuario.id);

    const resposta = await apiFetch(`${API}/usuarios?${parametros}`);
    const corpo = await resposta.json();

    document.getElementById("erro-busca").textContent = "";
    const lista = document.getElementById("lista-resultados");
    lista.innerHTML = "";

    if (!resposta.ok) {
        document.getElementById("erro-busca").textContent = corpo.erro;
        return;   
    }

    const respostaSeguindo = await apiFetch(`${API}/usuarios/${usuario.id}/seguindo`);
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

        const resposta = await apiFetch(`${API}/usuarios/${usuario.id}/seguindo/${pessoa.id}`, {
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

