const produtos = [
    { id: 1, nome: "Teclado Mecânico RGB", preco: 250.00, img: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=400" },
    { id: 2, nome: "Mouse Gamer 16k DPI", preco: 180.00, img: "https://images.unsplash.com/photo-1527814050087-3793815479db?q=80&w=1028&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?w=400" },
    { id: 3, nome: "Monitor 144Hz IPS", preco: 1200.00, img: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400" },
    { id: 4, nome: "Headset Noise Cancelling", preco: 450.00, img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400" },
];

let carrinho = JSON.parse(localStorage.getItem('capivara_cart')) || [];

function renderizarProdutos() {
    const container = document.getElementById('lista-produtos');
    if (!container) return;

    container.innerHTML = produtos.map(prod => `
        <div class="bg-white p-4 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
            <img src="${prod.img}" class="w-full h-40 object-cover rounded-lg mb-4" alt="${prod.nome}">
            <h3 class="font-bold text-slate-700">${prod.nome}</h3>
            <p class="text-indigo-600 font-bold mt-2 text-lg">R$ ${prod.preco.toFixed(2)}</p>
            <button onclick="adicionarAoCarrinho(${prod.id})" 
                class="mt-4 w-full bg-slate-100 hover:bg-indigo-600 hover:text-white text-slate-600 font-semibold py-2 rounded-lg transition-all active:scale-95">
                Adicionar ao Carrinho
            </button>
        </div>
    `).join('');
}

function renderizarCarrinho() {
    const container = document.getElementById('itens-carrinho');
    const totalElemento = document.getElementById('total-carrinho');
    const contador = document.getElementById('contagem-itens');

    if (carrinho.length === 0) {
        container.innerHTML = `<div class="text-center py-10"><p class="text-slate-400 italic">O carrinho está vazio.</p></div>`;
        totalElemento.innerText = "R$ 0,00";
        contador.innerText = "0";
        return;
    }

    let totalGeral = 0;
    let totalItens = 0;

    container.innerHTML = carrinho.map(item => {
        const subtotal = item.preco * item.quantidade;
        totalGeral += subtotal;
        totalItens += item.quantidade;

        return `
            <div class="flex items-center justify-between border-b border-slate-50 pb-3 group animate-in fade-in slide-in-from-right-2 duration-300">
                <div class="flex-1">
                    <h4 class="text-sm font-semibold text-slate-700">${item.nome}</h4>
                    <p class="text-xs text-slate-400">${item.quantidade}x R$ ${item.preco.toFixed(2)}</p>
                </div>
                <div class="flex items-center gap-3">
                    <span class="text-sm font-bold text-slate-700">R$ ${subtotal.toFixed(2)}</span>
                    <button onclick="removerDoCarrinho(${item.id})" class="text-slate-300 hover:text-red-500 transition-colors p-1">
                        <i class="fas fa-trash-can"></i>
                    </button>
                </div>
            </div>
        `;
    }).join('');

    totalElemento.innerText = `R$ ${totalGeral.toFixed(2)}`;
    contador.innerText = totalItens;
}


function adicionarAoCarrinho(id) {
    const produto = produtos.find(p => p.id === id);
    const itemExistente = carrinho.find(item => item.id === id);

    if (itemExistente) {
        itemExistente.quantidade++;
    } else {
        carrinho.push({ ...produto, quantidade: 1 });
    }

    salvarESincronizar();
}

function removerDoCarrinho(id) {
    carrinho = carrinho.filter(item => item.id !== id);
    salvarESincronizar();
}

function salvarESincronizar() {
    localStorage.setItem('capivara_cart', JSON.stringify(carrinho));
    renderizarCarrinho();
}

function finalizarCompra() {
    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }

    confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#6366f1', '#10b981', '#f59e0b']
    });

    carrinho = [];
    salvarESincronizar();

    const container = document.getElementById('itens-carrinho');
    container.innerHTML = `
        <div id="mensagem-sucesso" class="text-center py-10 animate-bounce">
            <i class="fas fa-check-circle text-green-500 text-5xl mb-4"></i>
            <h3 class="text-lg font-bold text-slate-700">Pedido Realizado!</h3>
            <p class="text-sm text-slate-500">Obrigado por comprar na Capivara Store.</p>
        </div>
    `;

    setTimeout(() => {
        renderizarCarrinho();
    }, 5000);
}

document.addEventListener('DOMContentLoaded', () => {
    renderizarProdutos();
    renderizarCarrinho();
});
