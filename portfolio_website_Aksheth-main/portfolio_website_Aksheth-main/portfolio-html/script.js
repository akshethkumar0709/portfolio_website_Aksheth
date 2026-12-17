// ========================================
// Data for Project Architecture & Certificates
// ========================================

const PROJECT_DETAILS = {
    ailos: {
        kicker: 'AICTE, Edunet Foundation & IBM SkillsBuild Capstone',
        title: 'AILOS — AI-Powered Learning & Organisation System',
        repo: 'https://github.com/akshethkumar0709/AICTE-Batch-2-AI-Learning-Organisation-System',
        bullets: [
            'Built a platform that turns uploaded PDFs, audio, and video into AI-generated notes, flashcards, and quizzes, with Neo4j knowledge graphs, ChromaDB semantic search, and a spaced-repetition (SM-2) review system across 15+ REST endpoints.',
            'Implemented asynchronous background processing with Celery and Redis, secured with JSON Web Token (JWT) authentication.',
            'Added WebSocket + Redis pub/sub for live processing updates; containerized 6 services with Docker.'
        ]
    },
    digitalshield: {
        kicker: 'AI Surveillance & Risk Fusion Prototype',
        title: 'Digital Shield — Railway Surveillance Prototype',
        repo: 'https://github.com/akshethkumar0709/DigitalShield',
        bullets: [
            'Combined CCTV anomaly detection and ticket-booking pattern analysis to flag suspicious travel across 300+ trains and 49 stations, using a Dempster-Shafer evidence-fusion approach with 11 weighted rules and an explainability layer.',
            'Added role-based access control and real-time WebSocket alerts.',
            'Passed 151/151 self-defined production-readiness checks with containerized FastAPI, React.js, PostgreSQL, and Redis.'
        ]
    },
    womensafety: {
        kicker: 'Real-Time SOS & Emergency Triage',
        title: 'Women Safety Alert System — SOS Platform',
        repo: 'https://github.com/akshethkumar0709/Women-Safety-Smart-Alert-System',
        bullets: [
            'Built a 5-factor risk-scoring engine to prioritize incoming SOS alerts, with Celery and Redis handling escalation asynchronously across priority queues.',
            'Implemented JWT authentication with SQLAlchemy and PostgreSQL persistence.',
            'Authored 21 integration tests covering authentication and alert flows; deployed with Gunicorn behind Nginx.'
        ]
    }
};

const CERT_DETAILS = {
    aicte: {
        kicker: 'AICTE, Edunet Foundation & IBM SkillsBuild · May–Jun 2026',
        title: 'AI Internship Certificate of Completion',
        img: 'AICTE B1 PD 1-732-136 (2)_page-0001.jpg',
        note: '6-week Artificial Intelligence Internship (11 May 2026 – 21 Jun 2026) · STU ID: STU698ea783da82a1770956675'
    },
    ibm: {
        kicker: 'IBM SkillsBuild · Issued Jun 19, 2026',
        title: 'Artificial Intelligence Fundamentals',
        img: 'IBMDesign20260626-30-bd0b2d_page-0001.jpg',
        url: 'https://www.credly.com/badges/d4ade117-5ece-44e2-95f1-ba12506aa443',
        urlLabel: 'Verify on Credly ↗'
    },
    python: {
        kicker: 'Meta (Coursera) · Oct 2025',
        title: 'Programming in Python',
        img: 'cert-python.jpg',
        url: 'https://coursera.org/share/e0c439f71b487f99c732f3cc601cd9a8',
        urlLabel: 'Verify Credential on Coursera ↗'
    },
    backend: {
        kicker: 'Meta (Coursera) · Aug 2025',
        title: 'Introduction to Back-End Development',
        img: 'cert-backend.jpg',
        url: 'https://coursera.org/share/131ce7c78b3136f2339a32cf00f55402',
        urlLabel: 'Verify Credential on Coursera ↗'
    }
};

// ========================================
// Modal Helpers
// ========================================

const modalBackdrop = document.getElementById('infoModal');
const modalBody = document.getElementById('modalBody');
const modalCloseBtn = document.getElementById('modalCloseBtn');

function openModal(htmlContent) {
    if (!modalBackdrop || !modalBody) return;
    modalBody.innerHTML = htmlContent;
    modalBackdrop.hidden = false;
    modalBackdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    if (!modalBackdrop) return;
    modalBackdrop.hidden = true;
    modalBackdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
}

function renderProjectModal(key) {
    const data = PROJECT_DETAILS[key];
    if (!data) return;

    const bulletsHtml = data.bullets.map((item) => `<li>${item}</li>`).join('');
    openModal(`
        <p class="modal-kicker">${data.kicker}</p>
        <h3 class="modal-title" id="modalTitle">${data.title}</h3>
        <ul class="modal-bullets">${bulletsHtml}</ul>
        <div class="modal-actions">
            <a href="${data.repo}" target="_blank" rel="noopener noreferrer" class="btn-cobalt">
                View Repository on GitHub ↗
            </a>
        </div>
    `);
}

function renderCertModal(key) {
    const cert = CERT_DETAILS[key];
    if (!cert) return;

    const noteHtml = cert.note
        ? `<p style="color: var(--ink-muted); font-size: 0.88rem; margin-bottom: 14px;">${cert.note}</p>`
        : '';
    const primaryAction = cert.url
        ? `<a href="${cert.url}" target="_blank" rel="noopener noreferrer" class="btn-cobalt">${cert.urlLabel || 'Verify Credential ↗'}</a>`
        : '';
    const pdfAction = cert.pdf
        ? `<a href="${cert.pdf}" target="_blank" rel="noopener noreferrer" class="btn-outline-sm">Open Official PDF ↗</a>`
        : '';
    const actionsHtml = primaryAction || pdfAction
        ? `<div class="modal-actions">${primaryAction}${pdfAction}</div>`
        : '';

    openModal(`
        <p class="modal-kicker">${cert.kicker}</p>
        <h3 class="modal-title" id="modalTitle">${cert.title}</h3>
        ${noteHtml}
        <img src="${encodeURI(cert.img)}" alt="${cert.title} Certificate" class="modal-cert-img">
        ${actionsHtml}
    `);
}

function renderContactModal() {
    openModal(`
        <p class="modal-kicker">Let's Connect · Secunderabad, India (JNTUH → BTH Sweden)</p>
        <h3 class="modal-title" id="modalTitle">Get in Touch with Aksheth</h3>
        <p style="color: var(--ink-muted); font-size: 0.94rem; line-height: 1.6;">
            Seeking Backend or AI/ML Software Engineering internship opportunities to contribute to production
            systems alongside experienced engineers.
        </p>
        <div class="contact-grid-modal">
            <a href="mailto:akshethkumar0709@gmail.com" class="contact-tile">
                <span>Email</span>
                <strong>akshethkumar0709@gmail.com</strong>
            </a>
            <a href="https://github.com/akshethkumar0709" target="_blank" rel="noopener noreferrer" class="contact-tile">
                <span>GitHub</span>
                <strong>github.com/akshethkumar0709</strong>
            </a>
            <a href="https://in.linkedin.com/in/cheela-aksheth-kumar-9a808730b" target="_blank" rel="noopener noreferrer" class="contact-tile">
                <span>LinkedIn</span>
                <strong>Cheela Aksheth Kumar</strong>
            </a>
            <a href="Resume.pdf" download="Cheela_Aksheth_Kumar_Resume.pdf" class="contact-tile">
                <span>Resume</span>
                <strong>Download PDF ↗</strong>
            </a>
        </div>
    `);
}

// ========================================
// Navigation, Scroll Spy & Animations
// ========================================

function initNavigation() {
    const mobileToggle = document.getElementById('mobileToggle');
    const mobileDrawer = document.getElementById('mobileDrawer');

    if (mobileToggle && mobileDrawer) {
        mobileToggle.addEventListener('click', () => {
            const isOpen = mobileDrawer.classList.toggle('open');
            mobileToggle.setAttribute('aria-expanded', String(isOpen));
        });

        mobileDrawer.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => {
                mobileDrawer.classList.remove('open');
                mobileToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    const navLinks = document.querySelectorAll('.nav-link[data-section]');
    const sections = Array.from(navLinks)
        .map((link) => document.getElementById(link.dataset.section))
        .filter(Boolean);

    const updateActiveNav = () => {
        if (window.scrollY < 140) {
            navLinks.forEach((link) => {
                link.classList.toggle('active', link.dataset.section === 'hero');
            });
            return;
        }

        const scrollMid = window.scrollY + 220;
        let currentId = sections[0]?.id || 'hero';
        sections.forEach((section) => {
            if (section.offsetTop <= scrollMid) {
                currentId = section.id;
            }
        });
        navLinks.forEach((link) => {
            link.classList.toggle('active', link.dataset.section === currentId);
        });
    };

    if (sections.length > 0) {
        updateActiveNav();
        window.addEventListener('scroll', updateActiveNav, { passive: true });
    }
}

function initScrollReveal() {
    const revealEls = Array.from(document.querySelectorAll('.reveal'));
    const checkInView = () => {
        const thresholdY = window.innerHeight * 1.05;
        revealEls.forEach((el) => {
            if (!el.classList.contains('is-visible')) {
                const rect = el.getBoundingClientRect();
                if (rect.top <= thresholdY) {
                    el.classList.add('is-visible');
                }
            }
        });
    };

    document.documentElement.classList.add('js-reveal');
    checkInView();

    if (!('IntersectionObserver' in window)) {
        revealEls.forEach((el) => el.classList.add('is-visible'));
        return;
    }

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.05, rootMargin: '0px 0px -24px 0px' }
    );

    revealEls.forEach((el) => {
        if (!el.classList.contains('is-visible')) {
            observer.observe(el);
        }
    });

    window.addEventListener('scroll', checkInView, { passive: true });
}

// ========================================
// Tech Matrix, Copy Email & Modal Bindings
// ========================================

function initInteractions() {
    // Expandable full tech stack matrix
    const toggleBtn = document.getElementById('toggleTechMatrixBtn');
    const techMatrix = document.getElementById('techMatrix');

    if (toggleBtn && techMatrix) {
        toggleBtn.addEventListener('click', () => {
            const isHidden = techMatrix.hidden;
            techMatrix.hidden = !isHidden;
            toggleBtn.setAttribute('aria-expanded', String(isHidden));
            const label = toggleBtn.querySelector('span');
            if (label) {
                label.textContent = isHidden ? 'Show Less' : 'Explore All';
            }
        });
    }

    // Project architecture modal triggers
    document.querySelectorAll('[data-project]').forEach((btn) => {
        btn.addEventListener('click', () => renderProjectModal(btn.dataset.project));
    });

    // Certificate preview modal triggers
    document.querySelectorAll('[data-cert]').forEach((btn) => {
        btn.addEventListener('click', () => renderCertModal(btn.dataset.cert));
    });

    // Contact modal trigger
    const openContactBtn = document.getElementById('openContactModalBtn');
    if (openContactBtn) {
        openContactBtn.addEventListener('click', renderContactModal);
    }

    // Modal close events
    if (modalCloseBtn) {
        modalCloseBtn.addEventListener('click', closeModal);
    }
    if (modalBackdrop) {
        modalBackdrop.addEventListener('click', (event) => {
            if (event.target === modalBackdrop) closeModal();
        });
    }
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && modalBackdrop && !modalBackdrop.hidden) {
            closeModal();
        }
    });

    // Footer copy email button
    const copyBtn = document.getElementById('copyEmailBtn');
    const emailInput = document.getElementById('quickEmailInput');
    const copyToast = document.getElementById('copyToast');

    if (copyBtn && emailInput && copyToast) {
        copyBtn.addEventListener('click', async () => {
            try {
                await navigator.clipboard.writeText(emailInput.value);
                copyToast.textContent = 'Email copied to clipboard!';
            } catch {
                emailInput.select();
                document.execCommand('copy');
                copyToast.textContent = 'Email copied!';
            }
            setTimeout(() => {
                copyToast.textContent = '';
            }, 2600);
        });
    }

    // Dynamic year
    const yearEl = document.getElementById('currentYear');
    if (yearEl) {
        yearEl.textContent = String(new Date().getFullYear());
    }
}

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initScrollReveal();
    initInteractions();
});
