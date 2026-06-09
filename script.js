// ============================================
// NAVBAR SCROLL EFFECT
// ============================================
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ============================================
// MOBILE MENU
// ============================================
const mobileToggle = document.getElementById('mobileToggle');
const mobileMenu = document.getElementById('mobileMenu');
const mobileOverlay = document.getElementById('mobileOverlay');
const mobileClose = document.getElementById('mobileClose');
const mobileLinks = mobileMenu.querySelectorAll('.nav-link, .nav-cta');

function openMobileMenu() {
    mobileMenu.classList.add('active');
    mobileOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeMobileMenu() {
    mobileMenu.classList.remove('active');
    mobileOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

mobileToggle.addEventListener('click', openMobileMenu);
mobileClose.addEventListener('click', closeMobileMenu);
mobileOverlay.addEventListener('click', closeMobileMenu);

mobileLinks.forEach(link => {
    link.addEventListener('click', closeMobileMenu);
});

// ============================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            const navbarHeight = navbar.offsetHeight;
            const targetPosition = targetElement.offsetTop - navbarHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// SELECT PLAN FUNCTION
// ============================================
function selectPlan(planName) {
    // Scroll to contact form
    const contactSection = document.getElementById('contacto');
    const navbarHeight = navbar.offsetHeight;
    const targetPosition = contactSection.offsetTop - navbarHeight;
    
    window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
    });

    // Set the plan in the select dropdown after scroll
    setTimeout(() => {
        const planSelect = document.getElementById('plan');
        planSelect.value = planName;
        
        // Add visual feedback
        planSelect.style.borderColor = 'var(--neon-green)';
        planSelect.style.boxShadow = '0 0 0 3px rgba(0, 255, 157, 0.2)';
        
        setTimeout(() => {
            planSelect.style.borderColor = '';
            planSelect.style.boxShadow = '';
        }, 2000);
    }, 800);
}

// ============================================
// CONTACT FORM - REDIRECT TO WHATSAPP
// ============================================
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const nombre = document.getElementById('nombre').value.trim();
    const telefono = document.getElementById('telefono').value.trim();
    const direccion = document.getElementById('direccion').value.trim();
    const plan = document.getElementById('plan').value;
    const mensaje = document.getElementById('mensaje').value.trim();
    
    // Validate required fields
    if (!nombre || !telefono || !direccion || !plan) {
        alert('Por favor completa todos los campos obligatorios.');
        return;
    }
    
    // Build WhatsApp message
    let whatsappMessage = `\u00a1Hola! Quiero contratar un plan de internet.\n\n`;
    whatsappMessage += `*Nombre:* ${nombre}\n`;
    whatsappMessage += `*Tel\u00e9fono:* ${telefono}\n`;
    whatsappMessage += `*Direcci\u00f3n:* ${direccion}\n`;
    whatsappMessage += `*Plan seleccionado:* ${plan}`;
    
    if (mensaje) {
        whatsappMessage += `\n*Mensaje adicional:* ${mensaje}`;
    }
    
    // Encode message for URL
    const encodedMessage = encodeURIComponent(whatsappMessage);
    
    // WhatsApp URL
    const whatsappUrl = `https://wa.me/573244359071?text=${encodedMessage}`;
    
    // Open WhatsApp in new tab
    window.open(whatsappUrl, '_blank');
});

// ============================================
// ANIMATE ON SCROLL (Simple implementation)
// ============================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe cards and sections
document.querySelectorAll('.benefit-card, .plan-card, .coverage-card, .about-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});
