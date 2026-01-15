// ========================================
// Navigation & Mobile Menu
// ========================================

function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    const menuIcon = document.getElementById('menuIcon');

    if (mobileMenu.classList.contains('active')) {
        mobileMenu.classList.remove('active');
        menuIcon.textContent = '☰';
    } else {
        mobileMenu.classList.add('active');
        menuIcon.textContent = '✕';
    }
}

// ========================================
// Smooth Scroll Functions
// ========================================

function scrollToSection(sectionId) {
    // Close mobile menu if open
    const mobileMenu = document.getElementById('mobileMenu');
    const menuIcon = document.getElementById('menuIcon');
    if (mobileMenu && mobileMenu.classList.contains('active')) {
        mobileMenu.classList.remove('active');
        menuIcon.textContent = '☰';
    }

    // Scroll to section
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

function scrollToTop(event) {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ========================================
// Theme Toggle Functionality
// ========================================

function toggleTheme() {
    const body = document.body;
    const themeToggle = document.querySelectorAll('.theme-toggle');

    if (body.getAttribute('data-theme') === 'dark') {
        body.removeAttribute('data-theme');
        themeToggle.forEach(btn => btn.textContent = '🌙');
        localStorage.setItem('theme', 'light');
    } else {
        body.setAttribute('data-theme', 'dark');
        themeToggle.forEach(btn => btn.textContent = '☀️');
        localStorage.setItem('theme', 'dark');
    }
}

// Load saved theme
function loadTheme() {
    const savedTheme = localStorage.getItem('theme');
    const themeToggle = document.querySelectorAll('.theme-toggle');

    if (savedTheme === 'dark') {
        document.body.setAttribute('data-theme', 'dark');
        themeToggle.forEach(btn => btn.textContent = '☀️');
    } else {
        themeToggle.forEach(btn => btn.textContent = '🌙');
    }
}

// ========================================
// Intersection Observer for Animations
// ========================================

function setupAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Determine if this is a grid item that needs staggered delay
                if (entry.target.classList.contains('stagger-item')) {
                    // Find index among siblings to calculate delay
                    const siblings = Array.from(entry.target.parentNode.children);
                    const index = siblings.indexOf(entry.target);
                    // Add delay dynamically
                    entry.target.style.transitionDelay = `${index * 100}ms`;
                }
                entry.target.classList.add('visible');
                // Stop observing once animated
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe layout sections
    document.querySelectorAll('section').forEach(section => {
        section.classList.add('stagger-item'); // Reuse base fade class
        observer.observe(section);
    });

    // Observe Project Cards
    document.querySelectorAll('.swiss-card').forEach(card => {
        card.classList.add('stagger-item');
        observer.observe(card);
    });

    // Observe Skill Pills
    document.querySelectorAll('.swiss-pill').forEach(pill => {
        pill.classList.add('stagger-item');
        observer.observe(pill);
    });

    // Initial hero animation trigger (if needed for non-scroll visibility)
    setTimeout(() => {
        const hero = document.querySelector('.hero-section');
        if (hero) hero.classList.add('visible');
    }, 100);
}

// ========================================
// Certificate Dropdown Toggle
// ========================================

function toggleCertificate(headerElement) {
    const certCard = headerElement.closest('.cert-card');
    const details = certCard.querySelector('.cert-details');
    const toggle = certCard.querySelector('.cert-toggle');

    // Toggle active state
    certCard.classList.toggle('active');

    // Rotate arrow
    if (certCard.classList.contains('active')) {
        toggle.textContent = '▲';
    } else {
        toggle.textContent = '▼';
    }
}

function toggleSubCertificate(headerElement) {
    const subCertCard = headerElement.closest('.sub-cert-card');
    const details = subCertCard.querySelector('.sub-cert-details');
    const toggle = subCertCard.querySelector('.sub-cert-toggle');

    // Toggle active state
    subCertCard.classList.toggle('active');

    // Rotate arrow
    if (subCertCard.classList.contains('active')) {
        toggle.textContent = '▲';
    } else {
        toggle.textContent = '▼';
    }
}

// ========================================
// Set Current Year in Footer
// ========================================

function setCurrentYear() {
    const yearElement = document.getElementById('currentYear');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

// ========================================
// Initialize on Page Load
// ========================================

document.addEventListener('DOMContentLoaded', function () {
    // Load theme preference
    loadTheme();

    // Set current year in footer
    setCurrentYear();

    // Setup scroll animations
    setupAnimations();

    // Close mobile menu when clicking outside
    document.addEventListener('click', function (event) {
        const mobileMenu = document.getElementById('mobileMenu');
        const menuBtn = document.querySelector('.mobile-menu-btn');

        if (mobileMenu && menuBtn) {
            if (!mobileMenu.contains(event.target) &&
                !menuBtn.contains(event.target) &&
                mobileMenu.classList.contains('active')) {
                mobileMenu.classList.remove('active');
                document.getElementById('menuIcon').textContent = '☰';
            }
        }
    });
});
