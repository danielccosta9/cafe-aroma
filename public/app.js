// NÚMERO DO WHATSAPP DA LOJA 
const WHATSAPP_NUMERO = "558387064828";

// LISTA DE PRODUTOS (imagem = caminho da foto em public/img; se for só um emoji, mostra o emoji)
const produtos = [
    { id: 1, nome: "Clássico Brasa", descricao: "Pão brioche, blend 150g, queijo prato, alface e tomate.", preco: 22.0, imagem: "img/classico.jpg" },
    { id: 2, nome: "Cheese Bacon", descricao: "Blend 150g, cheddar cremoso e bacon crocante.", preco: 28.0, imagem: "img/cheese-bacon.jpg" },
    { id: 3, nome: "Duplo Smash", descricao: "Dois smashes de 80g, queijo derretido e molho da casa.", preco: 32.0, imagem: "img/duplo-smash.jpg" },
    { id: 4, nome: "Frango Crocante", descricao: "Filé de frango empanado, maionese e salada.", preco: 26.0, imagem: "img/frango-crocante.jpg" },
    { id: 5, nome: "Batata Frita", descricao: "Porção individual, sequinha e bem temperada.", preco: 14.0, imagem: "img/batata-frita.jpg" },
    { id: 6, nome: "Onion Rings", descricao: "Anéis de cebola empanados com molho barbecue.", preco: 16.0, imagem: "img/onion-rings.jpg" },
    { id: 7, nome: "Refrigerante Lata", descricao: "Lata 350ml bem gelada.", preco: 7.0, imagem: "img/refrigerante.jpg" },
    { id: 8, nome: "Milkshake", descricao: "400ml de sorvete batido com calda de chocolate.", preco: 18.0, imagem: "img/milkshake.jpg" },
    { id: 9, nome: "Cachorro Quente", descricao: "Pão artesanal,salsicha no molho encorpado,creme de milho,queijo derretido.", preco: 20.0, imagem: "img/cachorro-quente.jpg" },
];

// VARIÁVEIS DO SISTEMA
let carrinho = [];
let produtoSelecionado = null;
let quantidade = 1;

// ELEMENTOS DO HTML
const listaProdutos = document.getElementById("lista-produtos");
const itensCarrinho = document.querySelector("#carrinho .offcanvas-body ul");
const contador = document.getElementById("contador");
const total = document.getElementById("total");
const avisoStorage = document.getElementById("aviso-storage");
const campoObservacao = document.getElementById("observacao");

const modalImagem = document.getElementById("modal-image");
const modalNome = document.getElementById("modal-nome");
const modalDescricao = document.getElementById("modal-descricao");
const modalPreco = document.getElementById("modal-preco");
const modalQtd = document.getElementById("modal-qtd");

const btnAdicionar = document.getElementById("btn-adicionar");
const btnRemover =
    document.getElementById("btn-remover") ||
    document.querySelector("#modalProduto .modal-footer .btn-outline-danger");

const modal = new bootstrap.Modal(
    document.getElementById("modalProduto")
);

// MOSTRAR FOTO (se for caminho de arquivo) OU EMOJI
function htmlImagem(imagem, nome, classe) {
    if (imagem.includes("/")) {
        return `<img class="${classe}" src="${imagem}" alt="${nome}">`;
    }
    return `<div class="emoji-img ${classe}" role="img" aria-label="${nome}">${imagem}</div>`;
}

// FORMATAR PREÇOS
function formatarPreco(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// MOSTRAR PRODUTOS NA TELA
function renderizarProdutos() {
    listaProdutos.innerHTML = "";

    produtos.forEach((produto) => {
        listaProdutos.innerHTML += `
            <div class="col-6 col-md-4 col-lg-3">
                <div class="card card-cafe h-100" onclick="abrirModal(${produto.id})">
                

                    ${htmlImagem(produto.imagem, produto.nome, "card-img-top")}

                    <div class="card-body">
                        <h5 class="card-title">${produto.nome}</h5>

                        <p class="card-text text-muted small">
                            ${produto.descricao}
                        </p>

                        <div class="d-flex justify-content-between align-items-center">
                            <span class="preco">
                                ${formatarPreco(produto.preco)}
                            </span>

                            <button class="btn-add" type="button">+</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });
}

// ABRIR MODAL DO PRODUTO
function abrirModal(id) {
    produtoSelecionado = produtos.find((produto) => produto.id === id);

    if (!produtoSelecionado) return;

    quantidade = 1;

    modalImagem.innerHTML = htmlImagem(produtoSelecionado.imagem, produtoSelecionado.nome, "modal-foto");
    modalNome.textContent = produtoSelecionado.nome;
    modalDescricao.textContent = produtoSelecionado.descricao;
    modalPreco.textContent = formatarPreco(produtoSelecionado.preco);

    atualizarModal();

    modal.show();
}

// ATUALIZAR INFORMAÇÕES DO MODAL
function atualizarModal() {
    modalQtd.textContent = quantidade;

    const subtotal = produtoSelecionado.preco * quantidade;

    btnAdicionar.textContent = `Adicionar ${formatarPreco(subtotal)}`;
}

// AUMENTAR QUANTIDADE NO MODAL
document.getElementById("btn-mais").addEventListener("click", () => {
    quantidade++;
    atualizarModal();
});

// DIMINUIR QUANTIDADE NO MODAL
document.getElementById("btn-menos").addEventListener("click", () => {
    if (quantidade > 1) {
        quantidade--;
        atualizarModal();
    }
});

// ADICIONAR PRODUTO AO CARRINHO
btnAdicionar.addEventListener("click", () => {
    if (!produtoSelecionado) return;

    adicionarAoCarrinho(produtoSelecionado, quantidade);

    modal.hide();
});

// REMOVER PRODUTO DO CARRINHO PELO MODAL
btnRemover.addEventListener("click", () => {
    if (!produtoSelecionado) return;

    removerDoCarrinho(produtoSelecionado.id);

    modal.hide();
});

// FUNÇÃO PARA ADICIONAR PRODUTO
function adicionarAoCarrinho(produto, qtd) {
    const item = carrinho.find((item) => item.id === produto.id);

    if (item) {
        item.quantidade += qtd;
    } else {
        carrinho.push({
            id: produto.id,
            nome: produto.nome,
            preco: produto.preco,
            imagem: produto.imagem,
            quantidade: qtd
        });
    }

    atualizarCarrinho();
}

// ALTERAR QUANTIDADE DO PRODUTO NO CARRINHO
function alterarQuantidade(id, valor) {
    const item = carrinho.find((item) => item.id === id);

    if (!item) return;

    item.quantidade += valor;

    if (item.quantidade <= 0) {
        removerDoCarrinho(id);
    } else {
        atualizarCarrinho();
    }
}

// REMOVER PRODUTO DO CARRINHO
function removerDoCarrinho(id) {
    carrinho = carrinho.filter((item) => item.id !== id);

    atualizarCarrinho();
}

// MOSTRAR ITENS DO CARRINHO
function renderizarCarrinho() {
    itensCarrinho.innerHTML = "";

    if (carrinho.length === 0) {
        itensCarrinho.innerHTML = `
            <li class="text-center text-muted mt-5">
                Seu carrinho está vazio.
            </li>
        `;
    }

    carrinho.forEach((item) => {
        itensCarrinho.innerHTML += `
            <li class="item-carrinho">

                ${htmlImagem(item.imagem, item.nome, "emoji-mini")}

                <div class="flex-grow-1">
                    <strong>${item.nome}</strong>

                    <div class="text-muted small">
                        ${formatarPreco(item.preco)}
                    </div>

                    <div class="fw-bold small">
                        ${formatarPreco(item.preco * item.quantidade)}
                    </div>    
                </div>

                <div class="quantidade">
                    <button
                        class="btn-qtd"
                        onclick="alterarQuantidade(${item.id}, -1)"
                    >-</button>

                    <span>${item.quantidade}</span>

                    <button
                        class="btn-qtd"
                        onclick="alterarQuantidade(${item.id}, 1)"
                    >+</button>
                </div>

                <button
                    class="btn btn-sm text-danger"
                    onclick="removerDoCarrinho(${item.id})"
                >
                    <i class="bi bi-trash"></i>
                </button>

            </li>
        `;
    });

    // CALCULAR VALOR TOTAL
    const valorTotal = carrinho.reduce(
        (soma, item) => soma + item.preco * item.quantidade,
        0
    );

    // CALCULAR QUANTIDADE DE ITENS
    const totalItens = carrinho.reduce(
        (soma, item) => soma + item.quantidade,
        0
    );

    total.textContent = formatarPreco(valorTotal);
    contador.textContent = totalItens;
}

// ATUALIZAR CARRINHO
function atualizarCarrinho() {
    renderizarCarrinho();
    salvarCarrinho();
}

// LIMPAR CARRINHO
document.getElementById("btn-limpar").addEventListener("click", () => {
    carrinho = [];
    atualizarCarrinho();
});

// FINALIZAR PEDIDO: monta a mensagem e abre o WhatsApp
document.getElementById("btn-finalizar").addEventListener("click", () => {
    if (carrinho.length === 0) {
        alert("Adicione algum produto antes de finalizar!");
        return;
    }

    let mensagem = "Olá! Quero fazer um pedido:\n\n";
    let valorTotal = 0;

    carrinho.forEach((item) => {
        const subtotal = item.preco * item.quantidade;
        valorTotal += subtotal;
        mensagem += `${item.quantidade}x ${item.nome} - ${formatarPreco(subtotal)}\n`;
    });

    mensagem += `\n*Total: ${formatarPreco(valorTotal)}*`;

    const observacao = campoObservacao.value.trim();
    if (observacao) {
        mensagem += `\nObservação: ${observacao}`;
    }

    const link = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensagem)}`;
    window.open(link, "_blank");

    campoObservacao.value = "";
    carrinho = [];
    atualizarCarrinho();
});

// ONDE O CARRINHO É SALVO
// Com o servidor (node server.js): no SQLite. Sem servidor (GitHub Pages): no navegador (localStorage).
let usaServidor = true;

// SALVAR CARRINHO
async function salvarCarrinho() {
    if (usaServidor) {
        try {
            const resposta = await fetch("api/carrinho", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(carrinho)
            });
            if (resposta.ok) return;
        } catch (erro) {
            // sem servidor: cai para o localStorage abaixo
        }
        usaServidor = false;
        avisoStorage.textContent = "Salvando no navegador (localStorage)";
    }

    try {
        localStorage.setItem("carrinho", JSON.stringify(carrinho));
    } catch (erro) {
        console.error("Não foi possível salvar o carrinho", erro);
    }
}

// CARREGAR CARRINHO SALVO
async function carregarCarrinho() {
    try {
        const resposta = await fetch("api/carrinho");
        if (!resposta.ok) throw new Error("sem servidor");
        carrinho = await resposta.json();
        avisoStorage.textContent = "Salvando no SQLite (hamburgueria.db)";
    } catch (erro) {
        usaServidor = false;
        avisoStorage.textContent = "Salvando no navegador (localStorage)";
        try {
            carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
        } catch (erro2) {
            carrinho = [];
        }
    }
}

carregarCarrinho().then(renderizarCarrinho)
renderizarProdutos();
