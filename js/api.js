
/* CONEXÃO COM O SUPABASE */

if (!window.supabase) {
    throw new Error("Biblioteca do Supabase não carregada.");
}

if (!window.SUPABASE_URL || !window.SUPABASE_ANON_KEY) {
    throw new Error("URL ou chave pública do Supabase não configurada.");
}

const supabaseClient = window.supabase.createClient(
    window.SUPABASE_URL,
    window.SUPABASE_ANON_KEY
);

/* API DE PRODUTOS */

const BahAPI = {
    async getProducts() {
        return await supabaseClient
            .from("products")
            .select("*")
            .order("name", { ascending: true });
    }
};

/* FORMATAÇÃO DE PREÇOS */

function money(value) {
    return Number(value || 0).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

/* PROTEÇÃO DE TEXTOS */

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

/* CARRINHO */

const BahCart = {
    add(product) {
        const cart = JSON.parse(
            localStorage.getItem("bah_cart") || "[]"
        );

        const existing = cart.find(
            item => String(item.id) === String(product.id)
        );

        if (existing) {
            existing.quantity += 1;
        } else {
            cart.push({
                ...product,
                quantity: 1
            });
        }

        localStorage.setItem("bah_cart", JSON.stringify(cart));
    }
};

console.log("Bah Burguer: API inicializada!");
