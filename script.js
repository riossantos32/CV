/**
 * Portafolio Interactivo - Santos Yosmar Ríos Torrez
 * Funcionalidad: Filtros, Smooth Scroll y Animaciones de entrada.
 */

document.addEventListener('DOMContentLoaded', () => {
    initFilters();
    initRevealOnScroll();
    initHeaderScroll();
    initMobileMenu();
});

/**
 * Menú Móvil
 */
function initMobileMenu() {
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-link');

    if (!menuBtn) return;

    menuBtn.addEventListener('click', () => {
        menuBtn.classList.toggle('active');
        navLinks.classList.toggle('active');
        document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });

    // Cerrar menú al hacer clic en un enlace
    links.forEach(link => {
        link.addEventListener('click', () => {
            menuBtn.classList.remove('active');
            navLinks.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

/**
 * Filtro de Proyectos
 */
function initFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remover clase activa de todos los botones
            filterButtons.forEach(b => b.classList.remove('active'));
            // Añadir clase activa al botón clickeado
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'block';
                    // Pequeña animación de entrada al filtrar
                    card.style.opacity = '0';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

/**
 * Animación de Revelación al Scroll
 */
function initRevealOnScroll() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Seleccionar elementos a animar
    const elementsToAnimate = document.querySelectorAll('.section, .project-card, .timeline-item');
    
    elementsToAnimate.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
        observer.observe(el);
    });

    // Inyectar clase de animación vía JS para no ensuciar el CSS si no hay JS
    const style = document.createElement('style');
    style.textContent = `
        .revealed {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);
}

/**
 * Comportamiento dinámico del Header al hacer scroll
 */
function initHeaderScroll() {
    const header = document.querySelector('.header');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll <= 0) {
            header.style.boxShadow = 'none';
            return;
        }

        if (currentScroll > lastScroll) {
            // Scroll hacia abajo - ocultar un poco o simplificar
            header.style.transform = 'translateY(-100%)';
        } else {
            // Scroll hacia arriba - mostrar
            header.style.transform = 'translateY(0)';
            header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.03)';
        }
        
        lastScroll = currentScroll;
    });
}

// Soporte para Smooth Scroll en navegadores antiguos (si fuera necesario)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80, // Compensar la altura del header
                behavior: 'smooth'
            });
        }
    });
});
