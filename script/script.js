// Menu mobile + destaque simples de página atual
document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.querySelector(".nav-toggle");
    const navLinks = document.querySelector(".nav-links");
    const currentPath = window.location.pathname.split("/").pop() || "index.html";

    if (toggle && navLinks) {
        toggle.addEventListener("click", () => {
            navLinks.classList.toggle("nav-open");
            toggle.classList.toggle("nav-toggle-open");
        });

        // Fecha o menu ao clicar em um link (no mobile)
        navLinks.addEventListener("click", (event) => {
            const target = event.target;
            if (target.tagName === "A" && navLinks.classList.contains("nav-open")) {
                navLinks.classList.remove("nav-open");
                toggle.classList.remove("nav-toggle-open");
            }
        });
    }

    // Marca o link da página atual
    document.querySelectorAll(".nav-links a").forEach((link) => {
        const href = link.getAttribute("href");
        if (href === currentPath || (href === "index.html" && currentPath === "")) {
            link.classList.add("active");
        }
    });

    // Exemplo simples: intercepta envio do formulário de contato
    const contactForm = document.querySelector("#contact-form");
    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            alert("Mensagem enviada! Que a Força esteja com você. ✨");
            contactForm.reset();
        });
    }
});
