// --- SCRIPT PARA NAVEGACIÓN FUNCIONAL ---

// 1. Funcionalidad del menú móvil
const mobileMenu = document.querySelector('#mobile-menu');
const navLinks = document.querySelector('.nav-links');
const navLinksLi = document.querySelectorAll('.nav-links li');

const navSlide = () => {
    // Activa/Desactiva el panel de enlaces
    navLinks.classList.toggle('nav-active');

    // Anima los enlaces (aparecen secuencialmente)
    navLinksLi.forEach((link, index) => {
        if (link.style.animation) {
            link.style.animation = '';
        } else {
            // Se calcula el delay dinámicamente
            link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
        }
    });

    // Anima el icono del menú (tres barras se convierten en X)
    mobileMenu.classList.toggle('toggle');
}

mobileMenu.addEventListener('click', navSlide);

// 2. Desplazamiento suave para todos los enlaces internos
// (Coincide con los IDs de las secciones definidos en el HTML)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        // Cierra el menú móvil si está abierto tras hacer clic en un enlace
        if(navLinks.classList.contains('nav-active')){
            navSlide();
        }

        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            window.scrollTo({
                // Desplazamiento suave nativo con offset por la cabecera fija
                top: targetElement.offsetTop - 100,
                behavior: 'smooth'
            });
        }
    });
});
