async function fazerLogin(email, senha) {
    const resposta = await fetch(`${API}/auth/login`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({email: email, senha: senha})
    });

    if (!resposta.ok) {
        document.getElementById("erro-login").textContent = "E-mail ou senha inválidos";
        return;
    }

    const corpo = await resposta.json();
    guardarToken(corpo.token);
    entrarComo(corpo.id, corpo.nome);
    window.location.href = "inicio.html";
}

const formLogin = document.getElementById("form-login");
formLogin.addEventListener("submit", async(evento) => {
    evento.preventDefault();

    const dados = Object.fromEntries(new FormData(formLogin));
    await fazerLogin(dados.email, dados.senha);
})

const formCadastro = document.getElementById("form-cadastro");
formCadastro.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const dados = Object.fromEntries(new FormData(formCadastro));
    if (dados.genero === "") {
        dados.genero = null;
    }

    const resposta = await fetch(`${API}/usuarios`, {
        method: "POST",
        headers: { "Content-Type": "application/json"},
        body: JSON.stringify(dados)
    });

    const corpo = await resposta.json();
    
    for(const elemento of document.querySelectorAll(".erro")) {
        elemento.textContent = "";
    }

    if (resposta.ok) {
        await fazerLogin(dados.email, dados.senha);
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