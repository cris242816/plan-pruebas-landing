// js/app.js - VERSIÓN CORREGIDA Y FUNCIONAL

console.log("✅ JavaScript inicializado");

// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    console.log("✅ DOM completamente cargado");

    initializeStartReading();
    initializeSmoothScroll();
    initializeNavbar();
    initializeBackToTop();
});

// 1. Función principal para el botón "Comenzar Lectura" - CORREGIDA
function initializeStartReading() {
    console.log("🔄 Inicializando botón comenzar lectura...");

    // Ocultar todas las secciones excepto la portada
    const allSections = document.querySelectorAll('section');
    allSections.forEach(section => {
        if (section.id !== 'portada') {
            section.style.display = 'none';
            console.log(`📂 Ocultada sección: ${section.id}`);
        }
    });

    // Configurar el botón "Comenzar Lectura"
    const startButton = document.querySelector('a[href="#introduccion"]');
    if (startButton) {
        console.log("🎯 Botón 'Comenzar Lectura' encontrado");

        startButton.addEventListener('click', function(e) {
            e.preventDefault();
            console.log("🖱️ Click en botón 'Comenzar Lectura'");

            // Mostrar todas las secciones
            allSections.forEach(section => {
                section.style.display = 'block';
                console.log(`📂 Mostrada sección: ${section.id}`);
            });

            // Ocultar la portada después de un breve delay
            setTimeout(() => {
                const portadaSection = document.getElementById('portada');
                if (portadaSection) {
                    portadaSection.style.display = 'none';
                    console.log("📂 Ocultada portada");
                }
            }, 500);

            // Hacer scroll suave a la introducción
            setTimeout(() => {
                const targetSection = document.getElementById('introduccion');
                if (targetSection) {
                    console.log("🎯 Haciendo scroll a introducción...");
                    targetSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                } else {
                    console.log("❌ No se encontró la sección introduccion");
                }
            }, 600);
        });
    } else {
        console.log("❌ No se encontró el botón 'Comenzar Lectura'");
    }
}

// 2. Smooth Scroll - CORREGIDA
function initializeSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');

    if (links.length === 0) {
        console.log("⚠️ No se encontraron enlaces para smooth scroll");
        return;
    }

    links.forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            // No prevenir comportamiento por defecto para el botón "Comenzar Lectura"
            if (this.getAttribute('href') === '#introduccion') {
                return;
            }

            e.preventDefault();
            const href = this.getAttribute('href');
            const target = document.querySelector(href);

            if (target) {
                console.log(`🎯 Haciendo scroll a: ${href}`);
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            } else {
                console.log(`❌ No se encontró el objetivo: ${href}`);
            }
        });
    });
}

// 3. Navbar - CORREGIDA
function initializeNavbar() {
    const navbar = document.querySelector('.navbar');

    if (!navbar) {
        console.log("⚠️ No se encontró la navbar");
        return;
    }

    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(67, 97, 238, 0.95)';
            navbar.style.backdropFilter = 'blur(10px)';
        } else {
            navbar.style.background = 'linear-gradient(135deg, #4361ee, #3a0ca3)';
            navbar.style.backdropFilter = 'none';
        }
    });
}

// 4. Back to Top - CORREGIDA
function initializeBackToTop() {
    // Crear botón solo si no existe
    if (document.querySelector('.back-to-top')) {
        return;
    }

    const backToTop = document.createElement('button');
    backToTop.innerHTML = '<i class="fas fa-chevron-up"></i>';
    backToTop.className = 'btn btn-primary back-to-top';
    backToTop.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        z-index: 1000;
        border-radius: 50%;
        width: 50px;
        height: 50px;
        display: none;
        align-items: center;
        justify-content: center;
        border: none;
        cursor: pointer;
        background: linear-gradient(135deg, #4361ee, #4cc9f0) !important;
    `;

    document.body.appendChild(backToTop);

    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTop.style.display = 'flex';
        } else {
            backToTop.style.display = 'none';
        }
    });
}

// Manejo de errores global
window.addEventListener('error', function(e) {
    console.error('❌ Error global:', e.error);
});