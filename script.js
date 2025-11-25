const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

// ===== GESTION DU MENU MOBILE AVEC ANIMATION =====
menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    menuToggle.classList.toggle('active');
});

// Fermer le menu quand on clique sur un lien
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        menuToggle.classList.remove('active');
    });
});

// ===== INTERSECTION OBSERVER POUR ANIMATIONS AU SCROLL =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Ajouter la classe visible pour déclencher l'animation
            entry.target.classList.add('visible');
            // Observer une seule fois
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observer toutes les sections
document.querySelectorAll('.section').forEach(section => {
    observer.observe(section);
});

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== GESTION DU FORMULAIRE CONTACT =====
document.querySelector('.contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Message envoyé avec succès! Merci de nous avoir contactés.');
    e.target.reset();
});

// ===== OPTIMISATION PERFORMANCE =====
let scrollTimeout;
let isScrolling = false;

window.addEventListener('scroll', () => {
    if (!isScrolling) {
        document.body.style.scrollBehavior = 'auto';
        isScrolling = true;
    }
    
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
        document.body.style.scrollBehavior = 'smooth';
        isScrolling = false;
    }, 150);
});

// ===== ANIMATION CTA BUTTON =====
document.addEventListener('DOMContentLoaded', () => {
    const firstCTAButton = document.querySelector('.cta-button');
    if (firstCTAButton) {
        firstCTAButton.addEventListener('mouseenter', function() {
            this.style.animation = 'pulse 0.4s ease-out';
        });
    }
});

const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0% { box-shadow: 0 0 0 0 rgba(231, 76, 60, 0.7); }
        70% { box-shadow: 0 0 0 10px rgba(231, 76, 60, 0); }
        100% { box-shadow: 0 0 0 0 rgba(231, 76, 60, 0); }
    }
`;
document.head.appendChild(style);
