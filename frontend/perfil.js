const usuario = usuarioLogado();
const formEditar = document.getElementById("form-editar");
const botaoExcluir = document.getElementById("botao-excluir");
const formEsporte = document.getElementById("form-esporte");
const botaoAtualizar = document.getElementById("botao-atualizar");
const secaoEditar = document.getElementById("secao-editar");

if (usuario == null) {
    window.location.href = "index.html";
} else {
    carregarPerfil();
    carregarEsportes();
    carregarCatalogoEsportes();
    carregarTotais();
}

botaoAtualizar.addEventListener("click", () => {
    secaoEditar.hidden = !secaoEditar.hidden;

    if (secaoEditar.hidden) {
        botaoAtualizar.textContent = "Atualizar";
    } else {
        botaoAtualizar.textContent = "Cancelar";
    }
});

formEditar.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const dados = Object.fromEntries(new FormData(formEditar));
    if (dados.genero == "") {
        dados.genero = null;
    }

    const resposta = await apiFetch(`${API}/usuarios/${usuario.id}`, {
        method: "PUT",
        headers: {"Content-Type" : "application/json"},
        body: JSON.stringify(dados)
    });

    const corpo = await resposta.json();

    for (const elemento of document.querySelectorAll(".erro")) {
        elemento.textContent = "";
    }
    document.getElementById("sucesso").textContent = "";

    if (resposta.ok) {
        document.getElementById("sucesso").textContent = "Perfil atualizado com sucesso!";
        entrarComo(usuario.id, corpo.nome);
        carregarPerfil();
        return; 
    }

    if (corpo.erro) {
        document.getElementById("erro-geral").textContent = corpo.erro
    } else {
        for (const campo in corpo) {
            document.getElementById("erro-" + campo).textContent = corpo[campo];
        }
    }
})

botaoExcluir.addEventListener("click", async () => {
    const certeza = confirm("Tem certeza que deseja excluir sua conta? Ela não poderá ser recuperada.");
    if (!certeza) {
        return;
    }

    const resposta = await apiFetch(`${API}/usuarios/${usuario.id}`, {
        method: "DELETE"
    });

    if (resposta.ok) {
        sair();
        window.location.href = "index.html";
    }
})

formEsporte.addEventListener("submit", async (evento) => {
    evento.preventDefault();
    
    const dados = Object.fromEntries(new FormData(formEsporte));
    for (const campo in dados) {
        if (dados[campo] === "") {
            dados[campo] = null;
        }
    }

    const resposta = await apiFetch(`${API}/usuarios/${usuario.id}/esportes`, {
        method: "POST",
        headers: {"Content-Type" : "application/json"},
        body: JSON.stringify(dados)
    });
    
    const corpo = await resposta.json();

    for (const elemento of document.querySelectorAll(".erro")) {
        elemento.textContent = "";
    }

    if (resposta.ok) {
        formEsporte.reset();
        carregarEsportes();
        return;
    }

    if (corpo.erro) {
        document.getElementById("erro-esporte-geral").textContent = corpo.erro
    } else {
        for (const campo in corpo) {
            document.getElementById("erro-" + campo).textContent = corpo[campo];
        }
    }

})

async function carregarPerfil() {
    const resposta = await apiFetch(`${API}/usuarios/${usuario.id}`);
    const perfil = await resposta.json();

    document.getElementById("perfil-nome").textContent = perfil.nome;
    document.getElementById("perfil-email").textContent = perfil.email;
    document.getElementById("perfil-nascimento").textContent = perfil.dataNascimento;
    document.getElementById("perfil-localizacao").textContent = perfil.localizacao;

    if (perfil.genero == null) {
        document.getElementById("perfil-genero").textContent = "Não informado";
    } else {
        document.getElementById("perfil-genero").textContent = perfil.genero;
    }

    formEditar.elements.nome.value = perfil.nome;
    formEditar.elements.dataNascimento.value = perfil.dataNascimento;
    formEditar.elements.localizacao.value = perfil.localizacao;

    if (perfil.genero == null) {
        formEditar.elements.genero.value = "";
    } else {
        formEditar.elements.genero.value = perfil.genero;
    }
}

async function carregarEsportes() {
    const resposta = await apiFetch(`${API}/usuarios/${usuario.id}/esportes`);
    const esportes = await resposta.json();

    const listaEsportes = document.getElementById("lista-esportes");
    listaEsportes.innerHTML = "";

    for (const esporte of esportes) {
        const li = document.createElement("li");
        li.className = "card";

        if (esporte.praticaDesde == null) {
            li.textContent = `${esporte.esporte} - ${esporte.nivel}`;
        } else {
            li.textContent = `${esporte.esporte} - ${esporte.nivel} - desde ${esporte.praticaDesde}`;
        }

        const botao = document.createElement("button");
        botao.textContent = "Remover";
        botao.className = "botao-perigo";
        botao.addEventListener("click", async () => {
            const certeza = confirm("Tem certeza que deseja excluir este esporte?");
            if (!certeza) {
                return;
            }

            const resposta = await apiFetch(`${API}/usuarios/${usuario.id}/esportes/${esporte.esporteId}`, {
                method: "DELETE"
            });

            if (resposta.ok) {
                carregarEsportes();
            }
        });

        li.appendChild(botao);
        listaEsportes.appendChild(li);
    }
}

async function carregarTotais() {
    const respostaSeguidores = await apiFetch(`${API}/usuarios/${usuario.id}/seguidores`);
    const seguidores = await respostaSeguidores.json();

    const respostaSeguindo = await apiFetch(`${API}/usuarios/${usuario.id}/seguindo`);
    const seguindo = await respostaSeguindo.json();

    document.getElementById("total-seguidores").textContent = seguidores.length;
    document.getElementById("total-seguindo").textContent = seguindo.length;
}