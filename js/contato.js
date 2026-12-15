
document.addEventListener("DOMContentLoaded", () => {

    const form = document.querySelector("#contact-form");

    form.addEventListener("submit", async e => {

        e.preventDefault();

        if (!form.reportValidity()) return;

        const btn = form.querySelector('button[type="submit"]');

        btn.disabled = true;
        btn.textContent = "Enviando...";

        try {

            await BahAPI.sendContact({

                name: form.name.value.trim(),

                email: form.email.value.trim(),

                phone: form.phone.value.trim() || null,

                subject: form.subject.value,

                message: form.message.value.trim()

            });

            form.reset();

            showAlert(
                "Mensagem enviada com sucesso! Obrigado por entrar em contato.",
                "success"
            );

        } catch (err) {

            showAlert(
                "Não foi possível enviar a mensagem: " + err.message,
                "danger"
            );

        } finally {

            btn.disabled = false;
            btn.textContent = "Enviar mensagem";

        }

    });

});
