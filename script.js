// Navigation mobile
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    
    // Animation du bouton hamburger
    const spans = navToggle.querySelectorAll('span');
    spans.forEach((span, index) => {
        if (navMenu.classList.contains('active')) {
            if (index === 0) span.style.transform = 'rotate(45deg) translate(5px, 5px)';
            if (index === 1) span.style.opacity = '0';
            if (index === 2) span.style.transform = 'rotate(-45deg) translate(7px, -6px)';
        } else {
            span.style.transform = '';
            span.style.opacity = '';
        }
    });
});

// Dropdown menu functionality
const dropdownToggle = document.getElementById('dropdownToggle');
const dropdownMenu = document.getElementById('dropdownMenu');
const dropdown = document.querySelector('.dropdown');

if (dropdownToggle && dropdownMenu) {
    // Toggle dropdown on click
    dropdownToggle.addEventListener('click', (e) => {
        e.preventDefault();
        dropdown.classList.toggle('active');
    });
    
    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
        if (!dropdown.contains(e.target)) {
            dropdown.classList.remove('active');
        }
    });
    
    // Close dropdown when clicking on a link
    const dropdownLinks = dropdownMenu.querySelectorAll('.dropdown-link');
    dropdownLinks.forEach(link => {
        link.addEventListener('click', () => {
            dropdown.classList.remove('active');
            // Close mobile menu if open
            navMenu.classList.remove('active');
            const spans = navToggle.querySelectorAll('span');
            spans.forEach(span => {
                span.style.transform = '';
                span.style.opacity = '';
            });
        });
    });
    
    // Handle keyboard navigation
    dropdownToggle.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            dropdown.classList.toggle('active');
        }
        if (e.key === 'Escape') {
            dropdown.classList.remove('active');
        }
    });
}

// Fermer le menu mobile lors du clic sur un lien (exclure dropdown)
const navLinks = document.querySelectorAll('.nav-link:not(.dropdown-toggle)');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const spans = navToggle.querySelectorAll('span');
        spans.forEach(span => {
            span.style.transform = '';
            span.style.opacity = '';
        });
    });
});

// Header scroll effect
const header = document.querySelector('.header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.boxShadow = '0 1px 2px 0 rgba(0, 0, 0, 0.05)';
    }
    
    lastScroll = currentScroll;
});

// Hero Slider
const slides = document.querySelectorAll('.slide');
const prevBtn = document.querySelector('.slider-prev');
const nextBtn = document.querySelector('.slider-next');
const dots = document.querySelectorAll('.dot');

let currentSlide = 0;

function showSlide(index) {
    slides.forEach((slide, i) => {
        slide.style.display = i === index ? 'block' : 'none';
    });
    
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
}

function changeSlide(direction) {
    currentSlide += direction;
    
    if (currentSlide >= slides.length) {
        currentSlide = 0;
    } else if (currentSlide < 0) {
        currentSlide = slides.length - 1;
    }
    
    showSlide(currentSlide);
}

// Auto-advance slider
function autoSlide() {
    changeSlide(1);
}

let slideInterval;

function startAutoSlide() {
    slideInterval = setInterval(autoSlide, 5000);
}

function stopAutoSlide() {
    clearInterval(slideInterval);
}

// Contact form handling
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(contactForm);
    const data = {
        nom: formData.get('nom'),
        email: formData.get('email'),
        sujet: formData.get('sujet'),
        message: formData.get('message')
    };
    
    // Simple validation
    if (!data.nom || !data.email || !data.sujet || !data.message) {
        showNotification('Veuillez remplir tous les champs', 'error');
        return;
    }
    
    if (!isValidEmail(data.email)) {
        showNotification('Veuillez entrer une adresse email valide', 'error');
        return;
    }
    
    // Simulate form submission
    showNotification('Message envoyé avec succès! Nous vous répondrons dans les plus brefs délais.', 'success');
    contactForm.reset();
});

// Newsletter form handling
const newsletterForm = document.getElementById('newsletterForm');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const email = newsletterForm.querySelector('input[type="email"]').value;
        
        if (!email) {
            showNotification('Veuillez entrer votre adresse email', 'error');
            return;
        }
        
        if (!isValidEmail(email)) {
            showNotification('Veuillez entrer une adresse email valide', 'error');
            return;
        }
        
        const submitBtn = newsletterForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        
        submitBtn.innerHTML = '<span class="loading-spinner"></span> Inscription...';
        submitBtn.disabled = true;
        
        // Simulate subscription
        setTimeout(() => {
            showNotification('Inscription réussie! Merci de votre intérêt.', 'success');
            newsletterForm.reset();
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }, 1500);
    });
}

// Email validation helper
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Style the notification
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 8px;
        color: white;
        font-weight: 500;
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
        word-wrap: break-word;
    `;
    
    // Set background color based on type
    switch(type) {
        case 'success':
            notification.style.background = '#10b981';
            break;
        case 'error':
            notification.style.background = '#ef4444';
            break;
        default:
            notification.style.background = '#3b82f6';
    }
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Translation functionality
const translations = {
    fr: {
        nav: {
            accueil: 'Accueil',
            presentation: 'Notre Établissement',
            infrastructures: 'Infrastructures',
            equipe: 'Équipe Pédagogique',
            formations: 'Programmes Bilingues',
            vieScolaire: 'Vie Scolaire',
            dropdown: 'Vie Scolaire',
            actualites: 'Actualités',
            evenements: 'Événements',
            contact: 'Contact'
        },
        hero: {
            title: 'Lycée Bilingue de Manjo',
            subtitle: 'Excellence bilingue pour une éducation internationale',
            btn1: 'Découvrir nos programmes',
            btn2: 'Nous contacter'
        },
        formations: {
            title: 'Enseignement Secondaire Bilingue',
            subtitle: 'Un parcours bilingue d\'excellence pour la réussite internationale',
            premierCycle: 'Premier Cycle (6ème - 3ème)',
            premierDesc: 'Fondements bilingues avec immersion linguistique',
            secondCycle: 'Second Cycle (2nde - Terminale)',
            secondDesc: 'Spécialisation bilingue et préparation internationale',
            programme: 'Programme Bilingue',
            activites: 'Activités Internationales',
            scientifiques: 'Filières Scientifiques Bilingues',
            litteraires: 'Filières Littéraires Bilingues',
            economiques: 'Filières Économiques Bilingues',
            excellence: 'Notre Excellence Bilingue',
            tauxReussite: 'Taux de réussite Baccalauréat Bilingue',
            mentions: 'Mentions Internationales',
            orientation: 'Orientation Internationale Réussie'
        }
    },
    en: {
        nav: {
            accueil: 'Home',
            presentation: 'Our School',
            infrastructures: 'Facilities',
            equipe: 'Faculty',
            formations: 'Bilingual Programs',
            vieScolaire: 'School Life',
            dropdown: 'School Life',
            actualites: 'News',
            evenements: 'Events',
            contact: 'Contact'
        },
        hero: {
            title: 'Manjo Bilingual High School',
            subtitle: 'Bilingual excellence for international education',
            btn1: 'Discover our programs',
            btn2: 'Contact us'
        },
        formations: {
            title: 'Bilingual Secondary Education',
            subtitle: 'A complete bilingual path for your children\'s international success',
            premierCycle: 'First Cycle (Grades 6-9)',
            premierDesc: 'Bilingual foundations with language immersion',
            secondCycle: 'Second Cycle (Grades 10-12)',
            secondDesc: 'Bilingual specialization and international preparation',
            programme: 'Bilingual Program',
            activites: 'International Activities',
            scientifiques: 'Bilingual Scientific Streams',
            litteraires: 'Bilingual Literary Streams',
            economiques: 'Bilingual Economic Streams',
            excellence: 'Our Bilingual Excellence',
            tauxReussite: 'Bilingual Baccalaureate Success Rate',
            mentions: 'International Honors',
            orientation: 'Successful International Orientation'
        }
    }
};

let currentLang = 'fr';

function translatePage(lang) {
    currentLang = lang;
    const trans = translations[lang];
    
    // Update navigation
    const navLinks = document.querySelectorAll('.nav-link:not(.dropdown-toggle)');
    const navKeys = ['accueil', 'presentation', 'infrastructures', 'equipe', 'formations'];
    navLinks.forEach((link, index) => {
        if (navKeys[index] && trans.nav[navKeys[index]]) {
            link.textContent = trans.nav[navKeys[index]];
        }
    });
    
    // Update dropdown toggle
    const dropdownToggle = document.getElementById('dropdownToggle');
    if (dropdownToggle && trans.nav.dropdown) {
        dropdownToggle.textContent = trans.nav.dropdown;
        // Add back the arrow
        const arrow = document.createElement('svg');
        arrow.setAttribute('width', '12');
        arrow.setAttribute('height', '12');
        arrow.setAttribute('viewBox', '0 0 24 24');
        arrow.setAttribute('fill', 'none');
        arrow.setAttribute('stroke', 'currentColor');
        arrow.setAttribute('stroke-width', '2');
        arrow.classList.add('dropdown-arrow');
        arrow.innerHTML = '<path d="M6 9l6 6 6-6"/>';
        dropdownToggle.appendChild(arrow);
    }
    
    // Update dropdown links
    const dropdownLinks = document.querySelectorAll('.dropdown-link');
    const dropdownKeys = ['actualites', 'evenements', 'vieScolaire', 'contact'];
    dropdownLinks.forEach((link, index) => {
        if (dropdownKeys[index] && trans.nav[dropdownKeys[index]]) {
            link.textContent = trans.nav[dropdownKeys[index]];
        }
    });
    
    // Update hero section
    const heroTitle = document.querySelector('.hero-title');
    const heroSubtitle = document.querySelector('.hero-subtitle');
    const heroBtns = document.querySelectorAll('.hero-buttons .btn');
    
    if (heroTitle) heroTitle.textContent = trans.hero.title;
    if (heroSubtitle) heroSubtitle.textContent = trans.hero.subtitle;
    if (heroBtns[0]) heroBtns[0].textContent = trans.hero.btn1;
    if (heroBtns[1]) heroBtns[1].textContent = trans.hero.btn2;
    
    // Update formations section
    const formationsTitle = document.querySelector('#formations .section-title');
    const formationsSubtitle = document.querySelector('#formations .section-subtitle');
    const levelHeaders = document.querySelectorAll('.level-header h3');
    const levelDescs = document.querySelectorAll('.level-header p');
    const featureTitles = document.querySelectorAll('.feature-item h4');
    const excellenceTitle = document.querySelector('.success-metrics h3');
    const metricLabels = document.querySelectorAll('.metric-label');
    
    if (formationsTitle) formationsTitle.textContent = trans.formations.title;
    if (formationsSubtitle) formationsSubtitle.textContent = trans.formations.subtitle;
    
    if (levelHeaders[0]) levelHeaders[0].textContent = trans.formations.premierCycle;
    if (levelDescs[0]) levelDescs[0].textContent = trans.formations.premierDesc;
    if (levelHeaders[1]) levelHeaders[1].textContent = trans.formations.secondCycle;
    if (levelDescs[1]) levelDescs[1].textContent = trans.formations.secondDesc;
    
    if (featureTitles[0]) featureTitles[0].textContent = trans.formations.programme;
    if (featureTitles[1]) featureTitles[1].textContent = trans.formations.activites;
    if (featureTitles[2]) featureTitles[2].textContent = trans.formations.scientifiques;
    if (featureTitles[3]) featureTitles[3].textContent = trans.formations.litteraires;
    if (featureTitles[4]) featureTitles[4].textContent = trans.formations.economiques;
    
    if (excellenceTitle) excellenceTitle.textContent = trans.formations.excellence;
    if (metricLabels[0]) metricLabels[0].textContent = trans.formations.tauxReussite;
    if (metricLabels[1]) metricLabels[1].textContent = trans.formations.mentions;
    if (metricLabels[2]) metricLabels[2].textContent = trans.formations.orientation;
    
    // Update translate button
    const translateBtn = document.getElementById('translateBtn');
    const translateText = translateBtn.querySelector('.translate-text');
    translateText.textContent = lang === 'fr' ? 'EN' : 'FR';
    
    // Add transition effect
    document.body.style.opacity = '0.95';
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 200);
}

// Initialize translate button
const translateBtn = document.getElementById('translateBtn');
if (translateBtn) {
    translateBtn.addEventListener('click', () => {
        const newLang = currentLang === 'fr' ? 'en' : 'fr';
        translatePage(newLang);
        
        // Add button animation
        translateBtn.style.transform = 'rotate(360deg) scale(0.9)';
        setTimeout(() => {
            translateBtn.style.transform = 'rotate(0deg) scale(1)';
        }, 300);
    });
}

// Mode sombre functionality
const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle.querySelector('.theme-icon');

// Check for saved theme preference or default to light mode
const currentTheme = localStorage.getItem('theme') || 'light';
if (currentTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    themeIcon.textContent = '☀️';
}

themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    // Update theme
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    
    // Update icon with animation
    themeIcon.style.transform = 'rotate(360deg) scale(0)';
    setTimeout(() => {
        themeIcon.textContent = newTheme === 'dark' ? '☀️' : '🌙';
        themeIcon.style.transform = 'rotate(0deg) scale(1)';
    }, 150);
    
    // Add ripple effect
    const ripple = document.createElement('div');
    ripple.style.cssText = `
        position: absolute;
        top: 50%;
        left: 50%;
        width: 100px;
        height: 100px;
        background: radial-gradient(circle, rgba(59, 130, 246, 0.3) 0%, transparent 70%);
        border-radius: 50%;
        transform: translate(-50%, -50%) scale(0);
        animation: rippleEffect 0.6s ease-out;
        pointer-events: none;
    `;
    themeToggle.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
});

// Add ripple animation
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes rippleEffect {
        to {
            transform: translate(-50%, -50%) scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// Enhanced form validation with translation support
function validateForm(form) {
    const inputs = form.querySelectorAll('input, textarea');
    let isValid = true;
    
    inputs.forEach(input => {
        if (input.hasAttribute('required') && !input.value.trim()) {
            const errorMsg = currentLang === 'fr' ? 'Ce champ est obligatoire' : 'This field is required';
            showError(input, errorMsg);
            isValid = false;
        } else if (input.type === 'email' && input.value) {
            if (!isValidEmail(input.value)) {
                const errorMsg = currentLang === 'fr' ? 'Veuillez entrer une adresse email valide' : 'Please enter a valid email address';
                showError(input, errorMsg);
                isValid = false;
            } else {
                clearError(input);
            }
        } else {
            clearError(input);
        }
    });
    
    return isValid;
}

function showError(input, message) {
    clearError(input);
    
    input.style.borderColor = '#ef4444';
    input.style.animation = 'shake 0.5s';
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    errorDiv.style.cssText = `
        color: #ef4444;
        font-size: 0.875rem;
        margin-top: 0.25rem;
        animation: slideDown 0.3s ease-out;
    `;
    
    input.parentNode.appendChild(errorDiv);
    
    setTimeout(() => {
        input.style.animation = '';
    }, 500);
}

function clearError(input) {
    input.style.borderColor = '';
    input.style.animation = '';
    const errorMessage = input.parentNode.querySelector('.error-message');
    if (errorMessage) {
        errorMessage.style.animation = 'slideUp 0.3s ease-out';
        setTimeout(() => {
            errorMessage.remove();
        }, 300);
    }
}

// Parallax effect
function initParallax() {
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallax = heroSection.querySelector('.hero-content');
            if (parallax) {
                parallax.style.transform = `translateY(${scrolled * 0.5}px)`;
            }
        });
    }
}

// Counter animation for statistics
function initCounters() {
    const counters = document.querySelectorAll('.counter');
    const speed = 200;
    
    const animateCounter = (counter) => {
        const target = +counter.getAttribute('data-target');
        const increment = target / speed;
        
        const updateCount = () => {
            const count = +counter.innerText;
            
            if (count < target) {
                counter.innerText = Math.ceil(count + increment);
                setTimeout(updateCount, 1);
            } else {
                counter.innerText = target;
            }
        };
        
        updateCount();
    };
    
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
}

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.offsetTop;
            const offsetPosition = elementPosition - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Active navigation link on scroll
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
        
        if (navLink) {
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLink.classList.add('active');
            } else {
                navLink.classList.remove('active');
            }
        }
    });
});

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', () => {
    if (slides.length > 0) {
        showSlide(0);
        startAutoSlide();
        
        // Pause on hover
        const slider = document.querySelector('.hero-slider');
        if (slider) {
            slider.addEventListener('mouseenter', stopAutoSlide);
            slider.addEventListener('mouseleave', startAutoSlide);
        }
    }
    
    // Add loading animation
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
    
    // Initialize parallax effect
    initParallax();
    
    // Initialize counter animations
    initCounters();
    
    // Initialize translation
    translatePage('fr');
    
    // Initialize theme
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    
    // Add entrance animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe all sections
    document.querySelectorAll('.section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
});

// Add loading spinner and animation styles
const style = document.createElement('style');
style.textContent = `
    .loading-spinner {
        display: inline-block;
        width: 16px;
        height: 16px;
        border: 2px solid #ffffff;
        border-radius: 50%;
        border-top-color: transparent;
        animation: spin 0.8s linear infinite;
    }
    
    @keyframes spin {
        to { transform: rotate(360deg); }
    }
    
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
    }
    
    @keyframes slideDown {
        from { 
            opacity: 0;
            transform: translateY(-10px);
        }
        to { 
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes slideUp {
        from { 
            opacity: 1;
            transform: translateY(0);
        }
        to { 
            opacity: 0;
            transform: translateY(-10px);
        }
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .error-message {
        animation: shake 0.5s;
    }
    
    .nav-link.active {
        color: var(--primary-color) !important;
        font-weight: 600;
    }
    
    .nav-link.active::after {
        width: 100% !important;
    }
    
    /* Accessibility improvements */
    *:focus {
        outline: 2px solid var(--primary-color);
        outline-offset: 2px;
    }
    
    button:focus,
    a:focus {
        outline-offset: 4px;
    }
    
    /* Reduced motion support */
    @media (prefers-reduced-motion: reduce) {
        *,
        *::before,
        *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
            scroll-behavior: auto !important;
        }
    }
`;
document.head.appendChild(style);
