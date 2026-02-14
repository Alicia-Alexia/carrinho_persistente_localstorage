const produtos = [
    { id: 1, nome: "Teclado Mecânico RGB", preco: 250.00, img: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=400" },
    { id: 2, nome: "Mouse Gamer 16k DPI", preco: 180.00, img: "https://images.unsplash.com/photo-1527814050087-3793815479db?q=80&w=1028&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?w=400" },
    { id: 3, nome: "Monitor 144Hz IPS", preco: 1200.00, img: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400" },
    { id: 4, nome: "Headset Noise Cancelling", preco: 450.00, img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400" },
];

let carrinho = [];

function renderizarProdutos() {
    const container = document.getElementById('lista-produtos');
    container.innerHTML = produtos.map(prod => `
        <div class="bg-white p-4 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
            <img src="${prod.img}" class="w-full h-40 object-cover rounded-lg mb-4">
            <h3 class="font-bold text-slate-700">${prod.nome}</h3>
            <p class="text-indigo-600 font-bold mt-2">R$ ${prod.preco.toFixed(2)}</p>
            <button onclick="adicionarAoCarrinho(${prod.id})" 
                class="mt-4 w-full bg-slate-100 hover:bg-indigo-600 hover:text-white text-slate-600 font-medium py-2 rounded-lg transition-colors">
                Adicionar ao Carrinho
            </button>
        </div>
    `).join('');
}

renderizarProdutos();