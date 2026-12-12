
document.addEventListener("DOMContentLoaded", async () => {

    const host = document.querySelector("#menu-products");

    const search = document.querySelector("#product-search");

    const filter = document.querySelector("#category-filter");

    const { data, error } = await BahAPI.getProducts();

    if (error) {

        host.innerHTML = `
            <div class="col-12 loading-box">
                ${escapeHTML(error.message)}
            </div>
        `;

        return;
    }

    const products = data || [];

    // Carregar categorias automaticamente
    [...new Set(products.map(p => p.category).filter(Boolean))]
        .sort()
        .forEach(category => {

            filter.add(new Option(category, category));

        });

    function render() {

        const term = search.value.trim().toLocaleLowerCase("pt-BR");

        const category = filter.value;

        const list = products.filter(p => {

            const matchesCategory =
                !category || p.category === category;

            const text = (
                p.name + " " + (p.description || "")
            ).toLocaleLowerCase("pt-BR");

            const matchesSearch =
                !term || text.includes(term);

            return matchesCategory && matchesSearch;

        });

        host.innerHTML = list.length
            ? list.map(p => `

                <div class="col-sm-6 col-lg-4">

                    <article class="product-card">

                        <img
                            src="${escapeHTML(p.image_url || 'img/bahduplobacon.jpg')}"
                            alt="${escapeHTML(p.name)}"
                            onerror="this.src='img/bahduplobacon.jpg'"
                        >

                        <div class="product-card-body">

                            <small class="text-secondary">
                                ${escapeHTML(p.category || "Bah Burguer")}
                            </small>

                            <h3>${escapeHTML(p.name)}</h3>

                            <p class="product-description">
                                ${escapeHTML(p.description || "")}
                            </p>

                            <div class="d-flex justify-content-between align-items-center mb-3">

                                <span class="price">
                                    ${money(p.price)}
                                </span>

                            </div>

                            <button class="btn btn-warning fw-bold"
                                data-add="${p.id}">
                                Adicionar à sacola
                            </button>

                        </div>

                    </article>

                </div>

            `).join("")

            : `
                <div class="col-12 loading-box">
                    Nenhum produto encontrado.
                </div>
            `;

    }

    search.addEventListener("input", render);

    filter.addEventListener("change", render);

    host.addEventListener("click", e => {

        const button = e.target.closest("[data-add]");

        if (!button) return;

        const product = products.find(
            p => String(p.id) === button.dataset.add
        );

        if (product) {

            BahCart.add(product);

            button.textContent = "Adicionado ✓";

            setTimeout(() => {
                button.textContent = "Adicionar à sacola";
            }, 1000);

        }

    });

    render();

});
