const usuario = usuarioLogado();

if (usuario == null) {
    window.location.href = "index.html";
} else {
    const tipo = new URLSearchParams(window.location.search).get("tipo");

    if (tipo === "seguidores") {
        document.getElementById("seguindo-secao").hidden = true;
    } else {
        document.getElementById("seguidores-secao").hidden = true;     
    }
    
    carregarSeguidores();
    carregarSeguindo();
}

async function carregarSeguindo() {
    const resposta = await apiFetch(`${API}/usuarios/${usuario.id}/seguindo`);
    const seguindo = await resposta.json();

    const listaSeguindo = document.getElementById("lista-seguindo");
    listaSeguindo.innerHTML = "";

    const totalSeguindo = seguindo.length;
    document.getElementById("total-seguindo").textContent = totalSeguindo;
    if (totalSeguindo === 0) {
        listaSeguindo.textContent = "As pessoas que você segue aparecerão aqui."
        return;
    }

    for (const pessoaSeguida of seguindo) {
        const li = document.createElement("li");
        li.className = "card";

        li.textContent = `${pessoaSeguida.nome} - ${pessoaSeguida.localizacao}`
        const botaoDeixarSeguir = document.createElement("button");
        botaoDeixarSeguir.textContent = "X";
        botaoDeixarSeguir.className = "botao-perigo";

        li.appendChild(botaoDeixarSeguir);
        listaSeguindo.appendChild(li);

        botaoDeixarSeguir.addEventListener("click", async () => {
            const certeza = confirm("Deseja mesmo deixar de seguir esta pessoa?");
            if (!certeza) {
                return;
            }

            const resposta = await apiFetch(`${API}/usuarios/${usuario.id}/seguindo/${pessoaSeguida.id}`, {
                method: "DELETE"
            });

            if (resposta.ok) {
                carregarSeguindo();
            }
        })
    }
}

async function carregarSeguidores() {
    const resposta = await apiFetch(`${API}/usuarios/${usuario.id}/seguidores`);
    const seguidores = await resposta.json();

    const listaSeguidores = document.getElementById("lista-seguidores");
    listaSeguidores.innerHTML = "";

    const totalSeguidores = seguidores.length;
    document.getElementById("total-seguidores").textContent = totalSeguidores;
    if (totalSeguidores === 0) {
        listaSeguidores.textContent = "Seus seguidores aparecerão aqui.";
        return;
    }    

    for (const seguidor of seguidores) {
        const li = document.createElement("li");
        li.className = "card";

        li.textContent = `${seguidor.nome} - ${seguidor.localizacao}`;
        const botaoRemoverSeguidor = document.createElement("button");
        botaoRemoverSeguidor.textContent = "X"
        botaoRemoverSeguidor.className = "botao-perigo";

        li.appendChild(botaoRemoverSeguidor);
        listaSeguidores.appendChild(li);

        botaoRemoverSeguidor.addEventListener("click", async () => {
            const certeza = confirm("Deseja mesmo remover este seguidor?");

            if (!certeza) {
                return;
            }

            const resposta = await apiFetch(`${API}/usuarios/${usuario.id}/seguidores/${seguidor.id}`, {
                method: "DELETE"
            });
            
            if (resposta.ok) {
                carregarSeguidores();
            }
        })
    }
}