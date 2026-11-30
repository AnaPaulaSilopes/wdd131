// Array de produtos fornecido pela atividade
const produtos = [
    {
        id: "fc-1888",
        nome: "capacitor de fluxo",
        classificacaomedia: 4.5
    },
    {
        id: "fc-2050",
        nome: "fios elétricos",
        classificacaomedia: 4.7
    },
    {
        id: "fs-1987",
        nome: "circuitos de tempo",
        classificacaomedia: 3.5
    },
    {
        id: "ac-2000",
        nome: "reator de baixa tensão",
        classificacaomedia: 3.9
    },
    {
        id: "jj-1969",
        nome: "equalizador de distorção",
        classificacaomedia: 5.0
    }
];

// Preencher dinamicamente o campo de produtos
const campoProduto = document.querySelector("#produto");

if (campoProduto) {
    produtos.forEach((produto) => {
        const opcao = document.createElement("option");

        opcao.textContent = produto.nome;
        opcao.value = produto.id;

        campoProduto.appendChild(opcao);
    });
}

// Atualizar o ano e a data de modificação no rodapé
const anoAtual = document.querySelector("#currentyear");
const ultimaModificacao = document.querySelector("#lastModified");

if (anoAtual) {
    anoAtual.textContent = new Date().getFullYear();
}

if (ultimaModificacao) {
    ultimaModificacao.textContent = `Última modificação: ${document.lastModified}`;
}

// Contador de avaliações concluídas
const parametros = new URLSearchParams(window.location.search);

const envioValido =
    parametros.has("produto") &&
    parametros.has("classificacao") &&
    parametros.has("data") &&
    parametros.get("produto") !== "" &&
    parametros.get("data") !== "";

if (window.location.pathname.endsWith("avaliacao.html") && envioValido) {
    let totalAvaliacoes = Number(localStorage.getItem("totalAvaliacoes")) || 0;

    totalAvaliacoes++;

    localStorage.setItem("totalAvaliacoes", totalAvaliacoes);

    const contador = document.querySelector("#contador");

    if (contador) {
        contador.textContent = totalAvaliacoes;
    }
}