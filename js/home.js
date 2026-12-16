// Carrossel
let slideAtual = 0;
const slides = document.querySelectorAll('.slide-item');

function mudarSlide(dir) {
    if (!slides.length) return;
    slides[slideAtual].classList.remove('ativo');
    slideAtual = (slideAtual + dir + slides.length) % slides.length;
    slides[slideAtual].classList.add('ativo');
}
setInterval(() => mudarSlide(1), 4500);

// Adicionais opcionais no modal de detalhes
const ADICIONAIS_PADRAO = [
    { id: "coca-lata", nome: "Coca-Cola Lata 350ml", preco: 6.90 },
    { id: "guarana-lata", nome: "Guaraná Antarctica 350ml", preco: 6.90 },
    { id: "bacon-extra", nome: "Bacon Crocante Extra", preco: 6.00 },
    { id: "cheddar-extra", nome: "Cheddar Cremoso Extra", preco: 5.50 }
];

// Taxas de tele-entrega por bairro em Gravataí
const TAXAS_BAIRROS = {
    "centro": { taxa: 6.00, tempo: "~25-35 min" },
    "morada do vale": { taxa: 7.00, tempo: "~30-45 min" },
    "parque dos anjos": { taxa: 7.50, tempo: "~30-45 min" },
    "itacolomi": { taxa: 8.00, tempo: "~35-50 min" },
    "santa ursula": { taxa: 8.50, tempo: "~35-50 min" },
    "santa úrsula": { taxa: 8.50, tempo: "~35-50 min" },
    "barnabe": { taxa: 7.00, tempo: "~30-40 min" },
    "barnabé": { taxa: 7.00, tempo: "~30-40 min" }
};

// Catálogo Bah Burguer
const PRODUTOS = [
    {
        id: 1,
        nome: "Bah Duplo Bacon",
        categoria: "Burgers Artesanais",
        preco: 34.90,
        precoAntigo: 39.90,
        img: "img/bahduplobacon.jpg",
        destaque: "MAIS PEDIDO",
        promo: false,
        desc: "Dois burgers artesanais de 120g, cheddar derretido e muito bacon crocante.",
        ingredientes: "Pão brioche selado na manteiga, 2x blend bovino 120g, cheddar duplo, bacon fatiado e molho da casa."
    },
    {
        id: 2,
        nome: "Bah Cheddar Cremoso",
        categoria: "Burgers Artesanais",
        preco: 31.90,
        precoAntigo: null,
        img: "img/bahcheder.jpg",
        destaque: "",
        promo: false,
        desc: "Carne na brasa coberta com creme de cheddar especial e bacon crocante.",
        ingredientes: "Pão brioche, blend bovino 150g, creme de cheddar artesanal e farofa de bacon."
    },
    {
        id: 3,
        nome: "Combo Bah Smash Triplo",
        categoria: "Combos",
        preco: 42.90,
        precoAntigo: 51.90,
        img: "img/bahsmashtriplo.jpg",
        destaque: "PROMOÇÃO",
        promo: true,
        desc: "Três smash burgers suculentos acompanhados de porção de batata frita crocante.",
        ingredientes: "3x smash burgers na chapa, queijo prato, picles, maionese especial + batata frita média."
    },
    {
        id: 16,
        nome: "Combo Bah Duplo Bacon",
        categoria: "Combos",
        preco: 46.90,
        precoAntigo: 53.90,
        img: "img/comboburguer2.jpeg",
        destaque: "MAIS PEDIDO",
        promo: true,
        desc: "Bah Duplo Bacon com cheddar e bacon, porção de fritas crocantes e refrigerante gelado.",
        ingredientes: "Pão brioche, 2x burgers artesanais, cheddar duplo, bacon crocante, porção de batata frita e bebida 350ml."
    },
    {
        id: 17,
        nome: "Combo Bah Crispy Chicken",
        categoria: "Combos",
        preco: 41.90,
        precoAntigo: 47.90,
        img: "img/comboburguer3.jpeg",
        destaque: "NOVIDADE",
        promo: false,
        desc: "Bah Crispy Chicken crocante acompanhado de batatas fritas douradas e refrigerante.",
        ingredientes: "Pão brioche, peito de frango empanado crocante, cheddar, salada, molho especial, batata frita e bebida."
    },
    {
        id: 4,
        nome: "Bah Crispy Chicken",
        categoria: "Lanches de Frango",
        preco: 29.90,
        precoAntigo: null,
        img: "img/bahcrispychicken.jpg.jpeg",
        destaque: "FRANGO",
        promo: false,
        desc: "Peito de frango empanado super crocante, cheddar, alface, tomate e molho.",
        ingredientes: "Pão brioche, filé de frango empanado crocante, queijo cheddar, alface americana, tomate e molho especial."
    },
    {
        id: 5,
        nome: "Bah Frango Especial",
        categoria: "Lanches de Frango",
        preco: 32.90,
        precoAntigo: 36.90,
        img: "img/bahcrispychicken.jpg.jpeg",
        destaque: "PROMOÇÃO",
        promo: true,
        desc: "Frango crocante especial da casa no pão brioche com toque defumado.",
        ingredientes: "Pão brioche, frango empanado, cheddar, bacon e molho barbecue suave."
    },
    {
        id: 6,
        nome: "Batata Cheddar & Bacon",
        categoria: "Batatas",
        preco: 24.90,
        precoAntigo: 28.90,
        img: "img/bahsmashtriplo.jpg",
        destaque: "MAIS PEDIDO",
        promo: true,
        desc: "Batatas crocantes cobertas com cheddar cremoso e bacon em cubos.",
        ingredientes: "Porção generosa de batatas fritas crocantes, molho cheddar quente e bacon em cubos."
    },
    {
        id: 13,
        nome: "Batata Frita Tradicional Palito",
        categoria: "Batatas",
        preco: 14.90,
        precoAntigo: null,
        img: "img/batatafritatradicionalpalito.jpeg",
        destaque: "TRADICIONAL",
        promo: false,
        desc: "Porção generosa de batatas fritas palito, douradas, sequinhas e crocantes.",
        ingredientes: "Batatas selecionadas fritas em óleo limpo, finalizadas com flor de sal."
    },
    {
        id: 14,
        nome: "Batata Rústica Artesanal",
        categoria: "Batatas",
        preco: 18.90,
        precoAntigo: 22.90,
        img: "img/batatarustica.jpeg",
        destaque: "PROMOÇÃO",
        promo: true,
        desc: "Batatas rústicas com casca, cortadas em gomos, temperadas com sal grosso e alecrim.",
        ingredientes: "Batatas rústicas com casca, fritas na temperatura ideal, alecrim fresco e sal grosso."
    },
    {
        id: 15,
        nome: "Batata Frita Ondulada (Crinkle)",
        categoria: "Batatas",
        preco: 16.90,
        precoAntigo: null,
        img: "img/batataondulada.jpeg",
        destaque: "CROCANTE",
        promo: false,
        desc: "Batatas fritas com corte ondulado especial, crocantes por fora e macias por dentro.",
        ingredientes: "Batatas corte ondulado (crinkle), fritas até dourar, leve toque de tempero especial da casa."
    },
    {
        id: 7,
        nome: "Brownie com Sorvete",
        categoria: "Sobremesas",
        preco: 19.90,
        precoAntigo: null,
        img: "img/browniesorvete.jpg.jpeg",
        destaque: "",
        promo: false,
        desc: "Brownie quentinho com bola de sorvete e calda de chocolate.",
        ingredientes: "Brownie de chocolate meio amargo, sorvete de creme e calda de chocolate."
    },
    {
        id: 8,
        nome: "Milkshake de Chocolate",
        categoria: "Sobremesas",
        preco: 21.90,
        precoAntigo: null,
        img: "img/milkshakechocolate.jpg.jpeg",
        destaque: "",
        promo: false,
        desc: "Milkshake cremoso de chocolate com chantilly e calda.",
        ingredientes: "Sorvete batido com leite gelado, calda de chocolate e cobertura de chantilly."
    },
    {
        id: 9,
        nome: "Coca-Cola Lata 350ml",
        categoria: "Bebidas",
        preco: 6.90,
        precoAntigo: null,
        img: "img/cocacola.jpg.jpeg",
        destaque: "",
        promo: false,
        desc: "Lata 350ml trincando de gelada.",
        ingredientes: "Refrigerante Coca-Cola original 350ml."
    },
    {
        id: 10,
        nome: "Guaraná Antarctica 350ml",
        categoria: "Bebidas",
        preco: 6.90,
        precoAntigo: null,
        img: "img/guarana.jpg.jpeg",
        destaque: "",
        promo: false,
        desc: "Lata 350ml bem gelada.",
        ingredientes: "Refrigerante Guaraná Antarctica 350ml."
    },
    {
        id: 11,
        nome: "Água Mineral Sem Gás",
        categoria: "Bebidas",
        preco: 4.50,
        precoAntigo: null,
        img: "img/aguasemgas.jpg.jpeg",
        destaque: "",
        promo: false,
        desc: "Garrafa de água mineral natural sem gás.",
        ingredientes: "Água mineral sem gás 500ml."
    },
    {
        id: 12,
        nome: "Água Mineral Com Gás",
        categoria: "Bebidas",
        preco: 5.00,
        precoAntigo: null,
        img: "img/aguacomgasjpg.jpeg",
        destaque: "",
        promo: false,
        desc: "Garrafa de água mineral natural com gás.",
        ingredientes: "Água mineral gaseificada 500ml."
    }
];

let categoriaAtiva = "Todas";
let carrinho = JSON.parse(localStorage.getItem("bah_carrinho") || "[]");
let pedidos = JSON.parse(localStorage.getItem("bah_pedidos") || "[]");
let pontos = Number(localStorage.getItem("bah_pontos") || "50");
let cliente = JSON.parse(localStorage.getItem("bah_cliente") || "null");

let produtoEmDetalhe = null;
let qtdModal = 1;
let indiceEdicaoCarrinho = null;
let pedidoPendentePix = null;

const formatBRL = v => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

function escapeHTML(str) {
    return String(str || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function normalizarTexto(txt) {
    return String(txt || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim();
}

function filtrarCategoria(cat) {
    categoriaAtiva = cat || "Todas";
    const sel = document.getElementById("select-categoria");
    if (sel) sel.value = cat || "";
    renderizarProdutos();
}

function renderizarProdutos() {
    const grid = document.getElementById("grid-produtos");
    if (!grid) return;
    const inputBusca = document.getElementById("input-busca");
    const termo = inputBusca ? inputBusca.value.toLowerCase().trim() : "";

    const filtrados = PRODUTOS.filter(p => {
        const matchCat = categoriaAtiva === "Todas" || (categoriaAtiva === "Promoções" ? p.promo : p.categoria === categoriaAtiva);
        const matchBusca = !termo || p.nome.toLowerCase().includes(termo) || p.categoria.toLowerCase().includes(termo) || p.desc.toLowerCase().includes(termo);
        return matchCat && matchBusca;
    });

    const titulo = document.getElementById("titulo-produtos");
    if (titulo) titulo.textContent = categoriaAtiva === "Todas" ? "Destaques" : categoriaAtiva;

    grid.innerHTML = filtrados.map(p => `
        <article class="card-burger" onclick="abrirDetalhesProduto(${p.id})">
            <img src="${escapeHTML(p.img)}" alt="${escapeHTML(p.nome)}" onerror="this.src='img/logobahburguer.jpg'">
            <div class="card-burger-body">
                ${p.destaque ? `<span class="tag-pedido">${escapeHTML(p.destaque)}</span>` : `<span class="tag-pedido" style="background:#f3f4f6;color:#4b5563;">${escapeHTML(p.categoria)}</span>`}
                <h4>${escapeHTML(p.nome)}</h4>
                <p class="desc-item">${escapeHTML(p.desc)}</p>
                <div class="card-rodape">
                    <div class="preco-bloco">
                        ${p.precoAntigo ? `<span class="preco-antigo-card">${formatBRL(p.precoAntigo)}</span>` : ""}
                        <span class="preco">${formatBRL(p.preco)}</span>
                    </div>
                    <button type="button" class="btn-add-rapido" onclick="event.stopPropagation(); abrirDetalhesProduto(${p.id})">
                        Ver / Adicionar
                    </button>
                </div>
            </div>
        </article>
    `).join("") || `<p>Nenhum item encontrado.</p>`;
}

function abrirDetalhesProduto(id, indexExistente = null) {
    const prod = PRODUTOS.find(x => x.id === id);
    if (!prod) return;

    produtoEmDetalhe = prod;
    indiceEdicaoCarrinho = indexExistente;

    const itemExistente = indexExistente !== null ? carrinho[indexExistente] : null;
    qtdModal = itemExistente ? itemExistente.qtd : 1;

    document.getElementById("detalhe-img").src = prod.img;
    document.getElementById("detalhe-img").alt = prod.nome;
    document.getElementById("detalhe-nome").textContent = prod.nome;
    document.getElementById("detalhe-desc").textContent = prod.desc;
    document.getElementById("detalhe-ingredientes").textContent = `Ingredientes: ${prod.ingredientes || prod.desc}`;
    document.getElementById("detalhe-preco-base").textContent = formatBRL(prod.preco);

    const precoAntigoEl = document.getElementById("detalhe-preco-antigo");
    if (prod.precoAntigo) {
        precoAntigoEl.textContent = formatBRL(prod.precoAntigo);
        precoAntigoEl.style.display = "inline";
    } else {
        precoAntigoEl.style.display = "none";
    }

    const tagEl = document.getElementById("detalhe-tag");
    if (prod.destaque) {
        tagEl.textContent = prod.destaque;
        tagEl.style.display = "inline-block";
    } else {
        tagEl.style.display = "none";
    }

    const adicionaisSelecionados = itemExistente?.adicionais?.map(a => a.id) || [];
    const listaAdd = document.getElementById("lista-adicionais");
    listaAdd.innerHTML = ADICIONAIS_PADRAO.map(add => {
        const checked = adicionaisSelecionados.includes(add.id) ? "checked" : "";
        return `
            <label class="adicional-item">
                <span class="adicional-esq">
                    <input type="checkbox" class="chk-adicional" value="${add.id}" ${checked} onchange="atualizarTotalModal()">
                    <span>${escapeHTML(add.nome)}</span>
                </span>
                <span class="adicional-preco">+ ${formatBRL(add.preco)}</span>
            </label>
        `;
    }).join("");

    document.getElementById("detalhe-obs").value = itemExistente?.obs || "";
    document.getElementById("detalhe-qtd").textContent = qtdModal;
    document.getElementById("btn-confirmar-detalhe").querySelector("span").textContent =
        indexExistente !== null ? "Salvar alterações" : "Adicionar";

    atualizarTotalModal();
    abrirModal("modal-produto");
}

function alterarQtdModal(delta) {
    qtdModal = Math.max(1, qtdModal + delta);
    document.getElementById("detalhe-qtd").textContent = qtdModal;
    atualizarTotalModal();
}

function obterAdicionaisMarcados() {
    const marcadas = Array.from(document.querySelectorAll(".chk-adicional:checked")).map(el => el.value);
    return ADICIONAIS_PADRAO.filter(a => marcadas.includes(a.id));
}

function atualizarTotalModal() {
    if (!produtoEmDetalhe) return;
    const adicionais = obterAdicionaisMarcados();
    const extraUnitario = adicionais.reduce((acc, a) => acc + a.preco, 0);
    const totalUnitario = produtoEmDetalhe.preco + extraUnitario;
    document.getElementById("detalhe-total-btn").textContent = formatBRL(totalUnitario * qtdModal);
}

function confirmarItemModal() {
    if (!produtoEmDetalhe) return;
    const adicionais = obterAdicionaisMarcados();
    const obs = document.getElementById("detalhe-obs").value.trim();
    const extraUnitario = adicionais.reduce((acc, a) => acc + a.preco, 0);
    const precoUnitarioFinal = produtoEmDetalhe.preco + extraUnitario;

    const novoItem = {
        id: produtoEmDetalhe.id,
        nome: produtoEmDetalhe.nome,
        img: produtoEmDetalhe.img,
        precoUnitario: precoUnitarioFinal,
        qtd: qtdModal,
        adicionais,
        obs
    };

    if (indiceEdicaoCarrinho !== null && carrinho[indiceEdicaoCarrinho]) {
        carrinho[indiceEdicaoCarrinho] = novoItem;
    } else {
        const chaveNova = JSON.stringify({ id: novoItem.id, adds: novoItem.adicionais.map(x => x.id), obs: novoItem.obs });
        const existenteIdx = carrinho.findIndex(item =>
            JSON.stringify({ id: item.id, adds: (item.adicionais || []).map(x => x.id), obs: item.obs || "" }) === chaveNova
        );
        if (existenteIdx >= 0) {
            carrinho[existenteIdx].qtd += novoItem.qtd;
        } else {
            carrinho.push(novoItem);
        }
    }

    salvarEstado();
    fecharModal("modal-produto");
    renderizarSacola();
    destacarSacolaLateral();
}

function destacarSacolaLateral() {
    const sacola = document.getElementById("sacola-lateral");
    if (!sacola) return;
    sacola.classList.remove("destaque-abrir");
    void sacola.offsetWidth;
    sacola.classList.add("destaque-abrir");
    if (window.innerWidth <= 960) {
        sacola.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
    setTimeout(() => sacola.classList.remove("destaque-abrir"), 1200);
}

function alterarQtdSacola(index, delta) {
    const item = carrinho[index];
    if (!item) return;
    item.qtd += delta;
    if (item.qtd <= 0) carrinho.splice(index, 1);
    salvarEstado();
    renderizarSacola();
}

function removerItemSacola(index) {
    carrinho.splice(index, 1);
    salvarEstado();
    renderizarSacola();
}

function limparSacola() {
    carrinho = [];
    salvarEstado();
    renderizarSacola();
}

function obterTaxaPorBairro(nomeBairro) {
    const chave = normalizarTexto(nomeBairro);
    if (!chave) {
        return { taxaBase: 7.00, tempo: "~30-45 min", bairroFormatado: "" };
    }
    if (TAXAS_BAIRROS[chave]) {
        return {
            taxaBase: TAXAS_BAIRROS[chave].taxa,
            tempo: TAXAS_BAIRROS[chave].tempo,
            bairroFormatado: nomeBairro.trim()
        };
    }
    return {
        taxaBase: 8.00,
        tempo: "~35-50 min",
        bairroFormatado: nomeBairro.trim()
    };
}

function selecionarBairroLista(valor) {
    const input = document.getElementById("bairro-entrega");
    if (input) input.value = valor || "";
    atualizarFreteBairro();
    renderizarSacola();
}

function calcularTotais() {
    const subtotal = carrinho.reduce((acc, item) => acc + item.precoUnitario * item.qtd, 0);
    const qtdTotal = carrinho.reduce((acc, item) => acc + item.qtd, 0);
    const inputBairro = document.getElementById("bairro-entrega");
    const { taxaBase, tempo, bairroFormatado } = obterTaxaPorBairro(inputBairro ? inputBairro.value : "");

    const frete = subtotal === 0 ? 0 : (subtotal >= 100 ? 0 : taxaBase);
    return { subtotal, qtdTotal, frete, taxaBase, tempo, bairroFormatado, total: subtotal + frete };
}

function atualizarFreteBairro() {
    const info = document.getElementById("info-frete");
    if (!info) return;

    const { subtotal, taxaBase, tempo, bairroFormatado } = calcularTotais();
    const gratisPorValor = subtotal >= 100;

    if (!bairroFormatado) {
        info.textContent = gratisPorValor
            ? `Entrega GRÁTIS liberada (pedidos a partir de R$ 100,00) • ${tempo}`
            : `Taxa padrão ${formatBRL(taxaBase)} • Grátis a partir de R$ 100,00 (${tempo})`;
        return;
    }

    if (gratisPorValor) {
        info.textContent = `${bairroFormatado}: Entrega GRÁTIS (pedido acima de R$ 100,00) • ${tempo}`;
    } else {
        info.textContent = `${bairroFormatado}: Tele ${formatBRL(taxaBase)} • ${tempo} (Grátis a partir de R$ 100,00)`;
    }
}

function renderizarPeçaTambem() {
    const box = document.getElementById("lista-peça-tambem");
    if (!box) return;
    const sugestoes = PRODUTOS.filter(p => [6, 7, 9].includes(p.id));
    box.innerHTML = sugestoes.map(p => `
        <button type="button" class="upsell-card" onclick="abrirDetalhesProduto(${p.id})">
            <img src="${escapeHTML(p.img)}" alt="${escapeHTML(p.nome)}" onerror="this.src='img/logobahburguer.jpg'">
            <div class="upsell-nome">${escapeHTML(p.nome)}</div>
            <div class="upsell-preco">${formatBRL(p.preco)}</div>
        </button>
    `).join("");
}

function renderizarSacola() {
    const { subtotal, qtdTotal, frete, taxaBase, bairroFormatado, total } = calcularTotais();
    document.getElementById("qtd-total-sacola").textContent = qtdTotal;
    document.getElementById("valor-subtotal-sacola").textContent = formatBRL(subtotal);

    const textoFreteSacola = subtotal === 0
        ? (bairroFormatado ? `${formatBRL(taxaBase)} (${bairroFormatado})` : formatBRL(taxaBase))
        : (subtotal >= 100 ? "GRÁTIS" : (bairroFormatado ? `${formatBRL(frete)} (${bairroFormatado})` : formatBRL(frete)));

    document.getElementById("valor-frete").textContent = textoFreteSacola;
    document.getElementById("valor-total-sacola").textContent = formatBRL(total);
    document.getElementById("btn-finalizar-compra").disabled = carrinho.length === 0;
    atualizarFreteBairro();

    const box = document.getElementById("itens-sacola");
    if (!carrinho.length) {
        box.innerHTML = `<div class="sacola-vazia">Sua sacola está vazia.<br>Clique em um lanche para montar seu pedido.</div>`;
        return;
    }

    box.innerHTML = carrinho.map((item, idx) => {
        const linhasExtra = [];
        if (item.adicionais && item.adicionais.length) {
            linhasExtra.push("+++ " + item.adicionais.map(a => a.nome).join(", "));
        }
        if (item.obs) {
            linhasExtra.push("Obs: " + item.obs);
        }

        return `
            <div class="sacola-item">
                <img src="${escapeHTML(item.img)}" alt="${escapeHTML(item.nome)}" class="sacola-item-img" onerror="this.src='img/logobahburguer.jpg'">
                <div class="sacola-item-info">
                    <div class="sacola-item-titulo">${item.qtd}x ${escapeHTML(item.nome)}</div>
                    ${linhasExtra.length ? `<div class="sacola-item-extra">${escapeHTML(linhasExtra.join("\n"))}</div>` : ""}
                    <div class="sacola-item-acoes">
                        <button type="button" class="btn-link-acao btn-editar-item" onclick="abrirDetalhesProduto(${item.id}, ${idx})">Editar</button>
                        <button type="button" class="btn-link-acao btn-remover-item" onclick="removerItemSacola(${idx})">Remover</button>
                    </div>
                </div>
                <div class="sacola-item-dir">
                    <span class="sacola-item-preco">${formatBRL(item.precoUnitario * item.qtd)}</span>
                    <div class="qtd-controles">
                        <button type="button" onclick="alterarQtdSacola(${idx}, -1)">-</button>
                        <span>${item.qtd}</span>
                        <button type="button" onclick="alterarQtdSacola(${idx}, 1)">+</button>
                    </div>
                </div>
            </div>
        `;
    }).join("");
}

function abrirCheckout() {
    if (!carrinho.length) return;
    pedidoPendentePix = null;
    document.getElementById("checkout-total").textContent = formatBRL(calcularTotais().total);
    if (cliente) document.getElementById("pedido-nome").value = cliente.nome;
    voltarParaDadosCheckout();
    abrirModal("modal-checkout");
}

function voltarParaDadosCheckout() {
    pedidoPendentePix = null;
    const form = document.getElementById("form-checkout");
    const pixBox = document.getElementById("etapa-pix-box");
    const badge = document.querySelector("#etapa-pix-box .pix-badge");
    const msgConf = document.getElementById("pix-confirmado-msg");
    const btnConf = document.getElementById("btn-confirmar-pix");

    if (form) form.style.display = "block";
    if (pixBox) pixBox.style.display = "none";
    if (badge) {
        badge.textContent = "AGUARDANDO PAGAMENTO PIX";
        badge.classList.remove("pago");
    }
    if (msgConf) msgConf.style.display = "none";
    if (btnConf) {
        btnConf.disabled = false;
        btnConf.textContent = "Confirmar pagamento PIX";
    }
}

function desenharQrCodePix(canvas, textoPayload) {
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const size = canvas.width;
    const modules = 21;
    const cell = Math.floor(size / modules);
    const offset = Math.floor((size - modules * cell) / 2);

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, size, size);

    let hash = 2166136261;
    for (let i = 0; i < textoPayload.length; i++) {
        hash ^= textoPayload.charCodeAt(i);
        hash = Math.imul(hash, 16777619);
    }

    function ehFinder(r, c) {
        const topLeft = r < 7 && c < 7;
        const topRight = r < 7 && c >= modules - 7;
        const bottomLeft = r >= modules - 7 && c < 7;
        return topLeft || topRight || bottomLeft;
    }

    function desenharFinder(startR, startC) {
        for (let r = 0; r < 7; r++) {
            for (let c = 0; c < 7; c++) {
                const borda = r === 0 || r === 6 || c === 0 || c === 6;
                const miolo = r >= 2 && r <= 4 && c >= 2 && c <= 4;
                ctx.fillStyle = (borda || miolo) ? "#141414" : "#ffffff";
                ctx.fillRect(offset + (startC + c) * cell, offset + (startR + r) * cell, cell, cell);
            }
        }
    }

    desenharFinder(0, 0);
    desenharFinder(0, modules - 7);
    desenharFinder(modules - 7, 0);

    for (let r = 0; r < modules; r++) {
        for (let c = 0; c < modules; c++) {
            if (ehFinder(r, c)) continue;
            const semente = (hash ^ (r * 374761393 + c * 668265263)) >>> 0;
            const escuro = (semente % 3) !== 0;
            ctx.fillStyle = escuro ? "#141414" : "#ffffff";
            ctx.fillRect(offset + c * cell, offset + r * cell, cell, cell);
        }
    }
}

function confirmarPedido(e) {
    e.preventDefault();
    const { total } = calcularTotais();
    const nome = document.getElementById("pedido-nome").value.trim();
    const endereco = document.getElementById("pedido-endereco").value.trim();
    const pagamento = document.getElementById("pedido-pagamento").value;
    const idPedido = "#" + Math.floor(1000 + Math.random() * 9000);

    const dadosBase = {
        id: idPedido,
        cliente: nome,
        endereco,
        pagamento,
        itens: carrinho.map(i => `${i.qtd}x ${i.nome}`),
        total,
        etapa: 0
    };

    if (pagamento === "PIX") {
        pedidoPendentePix = { ...dadosBase, pago: false };
        const codigoPix = `00020126580014BR.GOV.BCB.PIX0136bahburguer.gravatai@pix.com.br520400005303986540${total.toFixed(2).replace(".", "")}5802BR5911BAH BURGUER6008GRAVATAI62070503***6304${idPedido.replace("#", "")}`;

        document.getElementById("form-checkout").style.display = "none";
        document.getElementById("etapa-pix-box").style.display = "block";
        document.getElementById("pix-valor-texto").textContent = formatBRL(total);
        document.getElementById("pix-codigo-input").value = codigoPix;
        desenharQrCodePix(document.getElementById("pix-qrcode-canvas"), codigoPix);
        return;
    }

    finalizarPedidoRegistrado({ ...dadosBase, pago: true });
}

function copiarCodigoPix() {
    const input = document.getElementById("pix-codigo-input");
    const btn = document.getElementById("btn-copiar-pix");
    if (!input) return;
    input.select();
    navigator.clipboard?.writeText(input.value).catch(() => {});
    if (btn) {
        const txtAntigo = btn.textContent;
        btn.textContent = "Copiado ✓";
        setTimeout(() => { btn.textContent = txtAntigo; }, 1400);
    }
}

function concluirPagamentoPix() {
    if (!pedidoPendentePix) return;
    const badge = document.querySelector("#etapa-pix-box .pix-badge");
    const msgConf = document.getElementById("pix-confirmado-msg");
    const btnConf = document.getElementById("btn-confirmar-pix");

    if (badge) {
        badge.textContent = "PAGAMENTO CONFIRMADO ✓";
        badge.classList.add("pago");
    }
    if (msgConf) msgConf.style.display = "block";
    if (btnConf) btnConf.disabled = true;

    const pedidoConfirmado = { ...pedidoPendentePix, pago: true };
    pedidoPendentePix = null;

    setTimeout(() => {
        finalizarPedidoRegistrado(pedidoConfirmado);
    }, 900);
}

function finalizarPedidoRegistrado(novoPedido) {
    pedidos.unshift(novoPedido);
    pontos += Math.round(novoPedido.total);
    carrinho = [];
    salvarEstado();
    fecharModal("modal-checkout");
    voltarParaDadosCheckout();
    renderizarSacola();
    atualizarUI();
    avancarMotoboy(novoPedido.id);
}

function avancarMotoboy(id) {
    let etapa = 0;
    renderizarMotoboy(pedidos[0]);
    const timer = setInterval(() => {
        etapa++;
        const p = pedidos.find(x => x.id === id);
        if (!p || etapa > 2) { clearInterval(timer); return; }
        p.etapa = etapa;
        salvarEstado();
        renderizarMotoboy(p);
        renderizarPedidosModal();
    }, 4000);
}

function renderizarMotoboy(pedido) {
    const painel = document.getElementById("painel-motoboy");
    if (!painel) return;
    if (!pedido) { painel.style.display = "none"; return; }
    painel.style.display = "block";

    const msgs = [
        `Pedido ${pedido.id} em preparo na cozinha...`,
        `Motoboy indo buscar o pedido ${pedido.id} no Bah Burguer!`,
        `Motoboy saiu para entrega em: ${pedido.endereco}`
    ];
    document.getElementById("motoboy-info").textContent = msgs[pedido.etapa] || msgs[0];

    const passos = [
        "1. Pedido recebido e na chapa",
        "2. Motoboy a caminho da loja",
        "3. Saiu para entrega com o motoboy"
    ];
    document.getElementById("steps-motoboy").innerHTML = passos.map((txt, i) => {
        const cls = i < pedido.etapa ? "concluido" : (i === pedido.etapa ? "atual" : "");
        return `<div class="step-item ${cls}">${escapeHTML(txt)}</div>`;
    }).join("");
}

function renderizarPedidosModal() {
    const box = document.getElementById("lista-pedidos-modal");
    if (!box) return;
    if (!pedidos.length) {
        box.innerHTML = `<p>Você ainda não fez nenhum pedido.</p>`;
        return;
    }
    box.innerHTML = pedidos.map(p => `
        <div class="pedido-card-modal">
            <strong>Pedido ${escapeHTML(p.id)}</strong> — ${formatBRL(p.total)} (${escapeHTML(p.pagamento)})
            ${p.pago ? `<span style="color:#15803d;font-weight:700;"> • Pago ✓</span>` : ""}<br>
            <small>Itens: ${escapeHTML((p.itens || []).join(", "))}</small><br>
            <small>Entrega: ${escapeHTML(p.endereco)}</small><br>
            <span class="pedido-status-texto">
                Status: ${["Na chapa", "Motoboy indo buscar", "Saiu para entrega"][p.etapa] || "Em andamento"}
            </span>
        </div>
    `).join("");
}

function salvarCliente(e) {
    e.preventDefault();
    cliente = {
        nome: document.getElementById("cliente-nome").value.trim(),
        contato: document.getElementById("cliente-contato").value.trim()
    };
    salvarEstado();
    fecharModal("modal-conta");
    atualizarUI();
}

function abrirModal(id) {
    if (id === "modal-pedidos") renderizarPedidosModal();
    const modal = document.getElementById(id);
    if (modal) modal.classList.add("aberto");
}

function fecharModal(id) {
    const modal = document.getElementById(id);
    if (modal) modal.classList.remove("aberto");
}

function fecharPorBackdrop(event, id) {
    if (event.target.id === id) fecharModal(id);
}

function salvarEstado() {
    localStorage.setItem("bah_carrinho", JSON.stringify(carrinho));
    localStorage.setItem("bah_pedidos", JSON.stringify(pedidos));
    localStorage.setItem("bah_pontos", String(pontos));
    localStorage.setItem("bah_cliente", JSON.stringify(cliente));
}

function atualizarUI() {
    document.getElementById("pontos-cliente").textContent = `${pontos} pontos`;
    document.getElementById("badge-pedidos").textContent = pedidos.length ? `(${pedidos.length})` : "";
    document.getElementById("btn-conta-nav").textContent = cliente ? `👤 ${cliente.nome.split(" ")[0]}` : "👤 Entrar/Cadastrar";
    if (pedidos.length) renderizarMotoboy(pedidos[0]);
}

document.addEventListener("DOMContentLoaded", () => {
    renderizarProdutos();
    renderizarPeçaTambem();
    renderizarSacola();
    atualizarUI();
});