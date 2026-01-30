// Esperar a que el DOM cargue
document.addEventListener("DOMContentLoaded", () => {
    
    gsap.registerPlugin(ScrollTrigger);

    // --- CONFIGURACIÓN DE SCROLL ---
    // Detectamos si es móvil (< 992px) o escritorio.
    const isMobile = window.innerWidth <= 992;
    
    // Configuramos GSAP para el contenedor correcto
    ScrollTrigger.defaults({
        scroller: isMobile ? window : ".scroll-container"
    });

    // --- ANIMACIONES HERO ---
    const heroTimeline = gsap.timeline();
    
    // Eliminado 'opacity: 0'. Ahora solo se deslizan hacia arriba.
    heroTimeline.from(".hero-content .text-reveal", {
        y: 50, 
        duration: 1,
        stagger: 0.2,
        ease: "power3.out"
    });

    // --- ANIMACIONES SECCIÓN SOBRE NOSOTROS ---
    gsap.from(".about-left", {
        scrollTrigger: {
            trigger: "#about",
            start: "top 75%",
            toggleActions: "play none none reverse" 
        },
        x: -50,
        // opacity: 0, (ELIMINADO)
        duration: 1,
        ease: "power2.out"
    });

    gsap.from(".feature-item", {
        scrollTrigger: {
            trigger: "#about",
            start: "top 75%"
        },
        x: 50,
        // opacity: 0, (ELIMINADO)
        duration: 0.8,
        stagger: 0.15,
        ease: "back.out(1.7)"
    });

    // --- ANIMACIONES SERVICIOS ---
gsap.from(".service-card", {
        scrollTrigger: {
            trigger: "#services",
            start: "top 70%"
        },
        y: 30,  /* CAMBIO: De 100 a 30. Esto reduce el espacio fantasma drasticamente */
        duration: 0.8, /* Un poco más rápido para que se acomode antes */
        stagger: 0.2,
        ease: "power3.out"
    });

    // --- ANIMACIONES TRABAJOS ---
    gsap.from(".work-item", {
        scrollTrigger: {
            trigger: "#works",
            start: "top 80%"
        },
        y: 30,
        // opacity: 0, (ELIMINADO)
        duration: 0.8,
        stagger: 0.2,
        ease: "power2.out"
    });

    gsap.from(".logo-box", {
        scrollTrigger: {
            trigger: ".clients-slider",
            start: "top 90%"
        },
        scale: 0.5,
        // opacity: 0, (ELIMINADO)
        duration: 0.5,
        stagger: 0.1
    });

    // --- REFRESCAR SCROLLTRIGGER ---
    ScrollTrigger.addEventListener("refresh", () => isMobile || locoScroll.update());
    ScrollTrigger.refresh();
});

// --- MANEJO DEL MENÚ RESPONSIVE ---
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('nav ul');
const navLinks = document.querySelectorAll('nav ul li a');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        nav.classList.toggle('active');
    });
}

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('active');
    });
});

// --- EFECTO HOVER SERVICIOS ---
const cards = document.querySelectorAll('.service-card');
cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        gsap.to(card, { scale: 1.02, duration: 0.3 });
    });
    card.addEventListener('mouseleave', () => {
        gsap.to(card, { scale: 1, duration: 0.3 });
    });
});