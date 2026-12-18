function entrarComo(id, nome) {
    localStorage.setItem("usuarioId", id);
    localStorage.setItem("usuarioNome", nome);
}

function usuarioLogado() {
    const id = localStorage.getItem("usuarioId");

    if (id == null) {
        return null;
    }
    else {
        const usuario = {id: Number(id), nome: localStorage.getItem("usuarioNome")};
        return usuario;
    }
}

function guardarToken(token) {
    localStorage.setItem("token", token);
}

function sair() {
    localStorage.removeItem("usuarioId");
    localStorage.removeItem("usuarioNome");
    localStorage.removeItem("token");
}

async function apiFetch(url, opcoes = {}) {
    const token = localStorage.getItem("token");
    opcoes.headers = {
        ...opcoes.headers,
        "Authorization": `Bearer ${token}`
    };

    const resposta = await fetch(url, opcoes);
    if (resposta.status === 401) {
        sair();
        window.location.href = "index.html";
    }
    return resposta;
}