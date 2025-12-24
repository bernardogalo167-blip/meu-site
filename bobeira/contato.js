function submitContactForm(event) {
    try {
        event.preventDefault();

        // `form` é o próprio form que chamou a função (evita dependência de id)
        const form = event.target;
        const name = (form.querySelector('#name') || {}).value?.trim() || '';
        const email = (form.querySelector('#email') || {}).value?.trim() || '';
        const message = (form.querySelector('#message') || {}).value?.trim() || '';
        const submitBtn = form.querySelector('button[type="submit"]');

        // Função helper: mostra alerta usando Swal se disponível, senão alert()
        function showAlert(options) {
            if (window.Swal && typeof Swal.fire === 'function') {
                Swal.fire(options);
            } else {
                // fallback simples: title + text
                const title = options.title || '';
                const text = options.text ? '\n' + options.text : '';
                alert(title + text);
            }
        }

        // Validações básicas
        if (!name || !email || !message) {
            showAlert({
                icon: "warning",
                title: "Campos incompletos",
                text: "Por favor, preencha todos os campos antes de enviar.",
                confirmButtonColor: "#000"
            });
            return;
        }

        // Verificação simples do e-mail
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showAlert({
                icon: "error",
                title: "E-mail inválido",
                text: "Digite um endereço de e-mail válido.",
                confirmButtonColor: "#000"
            });
            return;
        }

        // Feedback de envio (desabilita botão e mostra loading)
        const originalBtnText = submitBtn ? submitBtn.textContent : null;
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.style.opacity = "0.8";
            submitBtn.textContent = "Enviando...";
        }

        // Simula envio assíncrono (substitua por fetch/ajax real se quiser)
        setTimeout(() => {
            showAlert({
                icon: "success",
                title: "Mensagem enviada!",
                text: "Obrigado por entrar em contato. Responderemos em breve.",
                confirmButtonColor: "#000",
                timer: 2200,
                timerProgressBar: true
            });

            // Limpa o formulário corretamente usando o próprio form
            try { form.reset(); } catch (errReset) { /* se falhar, ignora */ }

            // Restaura botão
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.style.opacity = "";
                if (originalBtnText) submitBtn.textContent = originalBtnText;
            }

        }, 900); // 900ms para parecer responsivo; altere se quiser

    } catch (err) {
        // Erro inesperado: mostra fallback e loga no console
        if (window.Swal && typeof Swal.fire === 'function') {
            Swal.fire({
                icon: "error",
                title: "Erro",
                text: "Ocorreu um erro ao enviar a mensagem. Tente novamente.",
                confirmButtonColor: "#000"
            });
        } else {
            alert("Ocorreu um erro ao enviar a mensagem. Tente novamente.");
        }
        console.error("submitContactForm error:", err);
    }
}
