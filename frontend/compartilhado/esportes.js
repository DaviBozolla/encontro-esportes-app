async function carregarCatalogoEsportes() {
    const resposta = await apiFetch(`${API}/esportes`);
    const catalogoEsportes = await resposta.json();

    const select = document.getElementById("select-esportes");

    for (const esporte of catalogoEsportes) {
        const opcao = document.createElement("option");
        opcao.value = esporte.id;
        opcao.textContent = esporte.nome;
        select.appendChild(opcao);
    }
}