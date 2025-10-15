document.addEventListener("DOMContentLoaded", function() {

    // Lógica para o menu hamburger em telas pequenas
    const hamburger = document.querySelector(".hamburger");
    const navMenu = document.querySelector(".nav-menu");

    hamburger.addEventListener("click", () => {
        hamburger.classList.toggle("active");
        navMenu.classList.toggle("active");
    });

    // Fecha o menu ao clicar em um link
    document.querySelectorAll(".nav-link").forEach(n => n.addEventListener("click", () => {
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");
    }));

    // Lógica para o formulário de contato (exemplo)
    const form = document.querySelector(".contato-form");

    form.addEventListener("submit", (e) => {
        e.preventDefault(); // Impede o envio real do formulário
        
        // Simulação de envio
        const name = form.querySelector('input[name="name"]').value;
        alert(`Obrigado, ${name}! Sua mensagem foi recebida. Entraremos em contato em breve.`);
        
        form.reset(); // Limpa o formulário
    });

});