
document.addEventListener("DOMContentLoaded", async () => {

    const host = document.querySelector("#home-products");

    const { data, error } = await BahAPI.getProducts();

    if (error) {
        host.innerHTML = `
            <div class="col-12 loading-box">
                ${escapeHTML(error.message)}
            </div>
        `;
        return;
    }

    const products = (data || [])
        .filter(p => p.featured)
        .slice(0, 6);

    if (!products.length) {

        host.innerHTML = `
            <div class="col-12 loading-box">
                Nenhum destaque cadastrado.
                Cadastre produtos e marque-os como destaque no Supabase.
            </div>
        `;

        return;
    }

    host.innerHTML = products.map(p => `
        <div class="col-sm-6 col-lg-4">

            <article class="product-card">

                <img
                    src="${escapeHTML(p.image_url || 'img/bahduplobacon.jpg')}"
                    alt="${escapeHTML(p.name)}"
                    onerror="this.src='img/bahduplobacon.jpg'"
                >

                <div class="product-card-body">

                    <h3>${escapeHTML(p.name)}</h3>

                    <p class="product-description">
                        ${escapeHTML(p.description || '')}
                    </p>

                    <div class="d-flex justify-content-between align-items-center gap-2">

                        <span class="price">
                            ${money(p.price)}
                        </span>

                        <button class="btn btn-warning btn-sm fw-bold"
                            data-add="${p.id}">
                            Adicionar
                        </button>

                    </div>

                </div>

            </article>

        </div>
    `).join("");

    host.addEventListener("click", e => {

        const btn = e.target.closest("[data-add]");

        if (!btn) return;

        const p = products.find(
            x => String(x.id) === btn.dataset.add
        );

        if (p) {

            BahCart.add(p);

            btn.textContent = "Adicionado ✓";

            setTimeout(() => {
                btn.textContent = "Adicionar";
            }, 1100);

        }

    });

});
