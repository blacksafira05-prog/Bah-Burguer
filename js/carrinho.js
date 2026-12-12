
document.addEventListener("DOMContentLoaded", () => {

    const host = document.querySelector("#cart-items");

    const total = document.querySelector("#cart-total");

    const form = document.querySelector("#checkout-form");

    const addressFields = document.querySelector("#address-fields");

    const delivery = document.querySelector("#delivery-type");

    function render() {

        const items = BahCart.get();

        host.innerHTML = items.length

            ? items.map(i => `

                <div class="cart-row">

                    <img
                        src="${escapeHTML(i.image_url || 'img/bahduplobacon.jpg')}"
                        alt="${escapeHTML(i.name)}"
                        onerror="this.src='img/bahduplobacon.jpg'"
                    >

                    <div>

                        <h3>${escapeHTML(i.name)}</h3>

                        <span class="text-secondary">
                            ${money(i.price)} cada
                        </span>

                        <div class="qty-control">

                            <label class="small" for="qty-${i.id}">
                                Qtd.
                            </label>

                            <input
                                class="form-control form-control-sm"
                                type="number"
                                min="1"
                                max="99"
                                value="${i.quantity}"
                                id="qty-${i.id}"
                                data-qty="${i.id}"
                            >

                            <button
                                class="btn btn-sm btn-link text-danger"
                                data-remove="${i.id}">
                                Remover
                            </button>

                        </div>

                    </div>

                    <strong class="cart-price">
                        ${money(i.price * i.quantity)}
                    </strong>

                </div>

            `).join("")

            : `
                <div class="loading-box">
                    Sua sacola está vazia.
                    <a href="cardapio.html">Voltar ao cardápio</a>.
                </div>
            `;

        total.textContent = money(BahCart.total());

        document.querySelector("#submit-order").disabled =
            !items.length;

    }

    // Alterar quantidade
    host.addEventListener("change", e => {

        const el = e.target.closest("[data-qty]");

        if (el) {

            BahCart.change(
                el.dataset.qty,
                Math.min(99, Math.max(1, Number(el.value) || 1))
            );

            render();

        }

    });

    // Remover produto
    host.addEventListener("click", e => {

        const button = e.target.closest("[data-remove]");

        if (button) {

            BahCart.remove(button.dataset.remove);

            render();

        }

    });

    // Limpar sacola
    document.querySelector("#clear-cart").addEventListener("click", () => {

        BahCart.clear();

        render();

    });

    // Mostrar ou esconder endereço
    delivery.addEventListener("change", () => {

        const isDelivery = delivery.value === "entrega";

        addressFields.classList.toggle("d-none", !isDelivery);

        document.querySelector("#address").required = isDelivery;

        document.querySelector("#neighborhood").required = isDelivery;

    });

    // Consultar CEP utilizando a API ViaCEP
    document.querySelector("#lookup-cep").addEventListener("click", async () => {

        const cep = document.querySelector("#cep")
            .value.replace(/\D/g, "");

        if (cep.length !== 8) {

            showAlert("Informe um CEP com 8 números.", "warning");

            return;

        }

        try {

            const response = await fetch(
                `https://viacep.com.br/ws/${cep}/json/`
            );

            if (!response.ok) {
                throw new Error("Falha ao consultar CEP.");
            }

            const data = await response.json();

            if (data.erro) {
                throw new Error("CEP não encontrado.");
            }

            const street = [
                data.logradouro,
                data.complemento
            ].filter(Boolean).join(", ");

            document.querySelector("#address").value = street;

            document.querySelector("#neighborhood").value =
                data.bairro || "";

            showAlert(
                "CEP localizado. Complete o número e confira o endereço.",
                "success"
            );

        } catch (err) {

            showAlert(err.message, "danger");

        }

    });

    // Finalizar pedido
    form.addEventListener("submit", async e => {

        e.preventDefault();

        if (!form.reportValidity()) return;

        const items = BahCart.get();

        if (!items.length) {

            showAlert(
                "Adicione produtos antes de finalizar.",
                "warning"
            );

            return;

        }

        const isDelivery = delivery.value === "entrega";

        const customer = {

            name: document.querySelector("#customer-name").value.trim(),

            phone: document.querySelector("#customer-phone").value.trim(),

            email: document.querySelector("#customer-email").value.trim(),

            deliveryType: delivery.value,

            address: isDelivery
                ? document.querySelector("#address").value.trim()
                : null,

            neighborhood: isDelivery
                ? document.querySelector("#neighborhood").value.trim()
                : null,

            cep: document.querySelector("#cep").value.trim(),

            payment: document.querySelector("#payment").value

        };

        const button = document.querySelector("#submit-order");

        button.disabled = true;

        button.textContent = "Registrando pedido...";

        try {

            const result = await BahAPI.createOrder(
                customer,
                items,
                document.querySelector("#notes").value.trim()
            );

            BahCart.clear();

            render();

            form.reset();

            addressFields.classList.add("d-none");

            const orderId = typeof result === "string"
                ? result
                : (result?.order_id || result?.id || "registrado");

            showAlert(
                "Pedido registrado com sucesso! Número do pedido: " +
                orderId +
                ". A equipe do Bah Burguer deverá confirmar os detalhes com você.",
                "success"
            );

        } catch (err) {

            showAlert(
                "Não foi possível registrar o pedido: " + err.message,
                "danger"
            );

        } finally {

            button.disabled = false;

            button.textContent = "Enviar pedido";

        }

    });

    render();

});
