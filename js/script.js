// script.js
document.addEventListener('DOMContentLoaded', function() {
    
    // ===== MENÚ RESPONSIVE =====
    const menuToggle = document.querySelector('.menu-toggle');
    const navList = document.querySelector('.nav-list');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navList.classList.toggle('active');
            const icon = this.querySelector('i');
            if (icon.classList.contains('fa-bars')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }
    
    // Cerrar menú al hacer clic en un enlace
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navList.classList.remove('active');
            menuToggle.querySelector('i').classList.remove('fa-times');
            menuToggle.querySelector('i').classList.add('fa-bars');
            
            // Actualizar enlace activo
            navLinks.forEach(item => item.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // ===== ANIMACIÓN DE CONTADORES =====
    const statNumbers = document.querySelectorAll('.stat-number');
    
    function animateCounter(element, target) {
        let current = 0;
        const increment = target / 100;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current);
            }
        }, 20);
    }
    
    // Observer para animar contadores cuando son visibles
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.3
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute('data-target'));
                animateCounter(entry.target, target);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    statNumbers.forEach(stat => {
        observer.observe(stat);
    });
    
    // ===== FORMULARIO DE CONTACTO =====
    const contactForm = document.getElementById('formulario-contacto');
    const confirmation = document.getElementById('confirmacion');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Validar campos
            const nombre = document.getElementById('nombre');
            const correo = document.getElementById('correo');
            const mensaje = document.getElementById('mensaje');
            const privacidad = document.getElementById('privacidad');
            
            let isValid = true;
            
            // Limpiar errores anteriores
            document.querySelectorAll('.form-error').forEach(error => {
                error.style.display = 'none';
                error.textContent = '';
            });
            
            // Validar nombre
            if (!nombre.value.trim()) {
                showError('nombre-error', 'Por favor, introduce tu nombre completo.');
                isValid = false;
            }
            
            // Validar correo
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!correo.value.trim() || !emailRegex.test(correo.value)) {
                showError('correo-error', 'Por favor, introduce un correo electrónico válido.');
                isValid = false;
            }
            
            // Validar mensaje
            if (!mensaje.value.trim() || mensaje.value.trim().length < 10) {
                showError('mensaje-error', 'El mensaje debe tener al menos 10 caracteres.');
                isValid = false;
            }
            
            // Validar política de privacidad
            if (!privacidad.checked) {
                showError('privacidad-error', 'Debes aceptar la política de privacidad.');
                isValid = false;
            }
            
            if (isValid) {
                // Simular envío
                confirmation.textContent = '¡Gracias! Tu mensaje ha sido enviado. Te responderemos en breve.';
                confirmation.style.display = 'block';
                confirmation.style.backgroundColor = 'rgba(40, 167, 69, 0.1)';
                confirmation.style.color = '#28a745';
                
                // Resetear formulario después de 3 segundos
                setTimeout(() => {
                    contactForm.reset();
                    confirmation.style.display = 'none';
                }, 5000);
            }
        });
    }
    
    function showError(elementId, message) {
        const errorElement = document.getElementById(elementId);
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
    
    // ===== EFECTO DE SCROLL SUAVE =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            if (this.getAttribute('href') === '#') return;
            
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ===== EFECTO HOVER EN TARJETAS =====
    const cards = document.querySelectorAll('.info-card, .resource-card, .testimonial-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // ===== CAMBIO DE COLOR DEL HEADER AL SCROLL =====
    window.addEventListener('scroll', function() {
        const header = document.querySelector('.header');
        if (window.scrollY > 100) {
            header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        }
    });
    
    // ===== BOTONES DE RECURSOS =====
    const resourceButtons = document.querySelectorAll('.btn-secondary');
    resourceButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Simular descarga o acción
            const originalText = this.innerHTML;
            this.innerHTML = '<i class="fas fa-check"></i> ¡Listo!';
            this.style.backgroundColor = '#28a745';
            
            setTimeout(() => {
                this.innerHTML = originalText;
                this.style.backgroundColor = '';
            }, 2000);
        });
    });
});

// ===== EFECTOS PARA EL LOGO =====

// Añadir efecto glow al logo después de cargar la página
window.addEventListener('load', function() {
    const logoImg = document.querySelector('.logo-img');
    if (logoImg) {
        // Añadir clase de glow después de 1 segundo
        setTimeout(() => {
            logoImg.classList.add('glow');
            
            // Remover glow después de 5 segundos para no distraer
            setTimeout(() => {
                logoImg.classList.remove('glow');
            }, 5000);
        }, 1000);
    }
});

// Efecto de hover mejorado para el logo
const logoLink = document.querySelector('.logo-link');
if (logoLink) {
    logoLink.addEventListener('mouseenter', function() {
        const logoImg = this.querySelector('.logo-img');
        if (logoImg) {
            logoImg.style.transition = 'all 0.3s ease';
            logoImg.style.filter = 'drop-shadow(0 4px 12px rgba(93, 138, 168, 0.4)) brightness(1.15)';
        }
    });
    
    logoLink.addEventListener('mouseleave', function() {
        const logoImg = this.querySelector('.logo-img');
        if (logoImg) {
            logoImg.style.filter = 'drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1))';
        }
    });
}

// Efecto de clic en el logo
logoLink.addEventListener('click', function(e) {
    // Si ya estamos en la página de inicio, añadir efecto especial
    if (window.location.pathname.includes('index.html') || 
        window.location.pathname === '' || 
        window.location.pathname.endsWith('/')) {
        e.preventDefault();
        
        const logoImg = this.querySelector('.logo-img');
        if (logoImg) {
            // Efecto de clic
            logoImg.style.transform = 'scale(0.95)';
            setTimeout(() => {
                logoImg.style.transform = 'scale(1.05)';
                setTimeout(() => {
                    logoImg.style.transform = 'scale(1)';
                }, 150);
            }, 100);
            
            // Scroll suave al inicio
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }
    }
});