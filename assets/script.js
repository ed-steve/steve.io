// ==========================================================
// EFFET TERMINAL — frappe du texte de présentation
// ==========================================================
const terminalLines = [
    { prompt: '$ whoami', output: '> Steve Eding — Développeur Full Stack' },
    { prompt: '$ cat mission.txt', output: '> Je conçois des applications web et mobile robustes et pensées pour vos utilisateurs.' },
    { prompt: '$ ./deploy.sh --client=vous', output: '> Prêt à démarrer ✓' }
];

function typeTerminal() {
    const body = document.getElementById('terminalBody');
    if (!body) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion) {
        body.innerHTML = terminalLines.map(l =>
            `<div class="line"><span class="prompt">${l.prompt}</span></div><div class="line output">${l.output}</div>`
        ).join('');
        return;
    }

    let lineIndex = 0;

    function typeLine() {
        if (lineIndex >= terminalLines.length) {
            const cursor = document.createElement('span');
            cursor.className = 'cursor';
            body.appendChild(cursor);
            return;
        }

        const { prompt, output } = terminalLines[lineIndex];
        const promptDiv = document.createElement('div');
        promptDiv.className = 'line';
        const promptSpan = document.createElement('span');
        promptSpan.className = 'prompt';
        promptDiv.appendChild(promptSpan);
        body.appendChild(promptDiv);

        let i = 0;
        const typeChar = setInterval(() => {
            promptSpan.textContent = prompt.slice(0, i + 1);
            i++;
            if (i >= prompt.length) {
                clearInterval(typeChar);
                const outDiv = document.createElement('div');
                outDiv.className = 'line output';
                outDiv.textContent = output;
                body.appendChild(outDiv);
                lineIndex++;
                setTimeout(typeLine, 350);
            }
        }, 22);
    }

    typeLine();
}

// ==========================================================
// MENU MOBILE
// ==========================================================
function initMobileMenu() {
    const toggle = document.getElementById('menuToggle');
    const mobileNav = document.getElementById('mobileNav');
    if (!toggle || !mobileNav) return;

    toggle.addEventListener('click', () => {
        const isOpen = mobileNav.classList.toggle('open');
        toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    mobileNav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileNav.classList.remove('open');
            toggle.setAttribute('aria-expanded', 'false');
        });
    });
}

// ==========================================================
// ONGLET ACTIF SELON LA SECTION VISIBLE
// ==========================================================
function initActiveTabs() {
    const sections = document.querySelectorAll('main section[id]');
    const tabs = document.querySelectorAll('.tab');

    if (!sections.length || !tabs.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                tabs.forEach(tab => tab.classList.remove('active'));
                const activeTab = document.querySelector(`.tab[href="#${entry.target.id}"]`);
                if (activeTab) activeTab.classList.add('active');
            }
        });
    }, { rootMargin: '-40% 0px -50% 0px' });

    sections.forEach(section => observer.observe(section));
}

// ==========================================================
// BARRE DE PROGRESSION DU SCROLL
// ==========================================================
function initScrollProgress() {
    const bar = document.getElementById('scrollProgress');
    if (!bar) return;

    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        bar.style.width = progress + '%';
    }, { passive: true });
}

// ==========================================================
// PHOTO DE PROFIL — repli sur les initiales si absente
// ==========================================================
function initPhotoFallback() {
    const img = document.getElementById('profilePhoto');
    const fallback = document.getElementById('photoFallback');
    if (!img || !fallback) return;

    if (!img.getAttribute('src')) {
        img.style.display = 'none';
        return;
    }

    img.addEventListener('error', () => {
        img.style.display = 'none';
        fallback.style.display = 'flex';
    });
    fallback.style.display = 'none';
}

// ==========================================================
// FORMULAIRE DE CONTACT
// ==========================================================
function initContactForm() {
    const form = document.getElementById('contactForm');
    const status = document.getElementById('formStatus');
    if (!form || !status) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        if (!form.checkValidity()) {
            status.textContent = 'Merci de remplir tous les champs correctement.';
            status.style.color = 'var(--amber)';
            return;
        }

        // Pas de backend connecté : confirmation visuelle uniquement.
        // Remplacer par un envoi réel (API, service d'e-mails) en production.
        status.textContent = 'Message prêt à être envoyé — connectez ce formulaire à votre service d\'e-mail.';
        status.style.color = 'var(--green)';
        form.reset();
    });
}

// ==========================================================
// INIT
// ==========================================================
document.addEventListener('DOMContentLoaded', () => {
    typeTerminal();
    initMobileMenu();
    initActiveTabs();
    initScrollProgress();
    initPhotoFallback();
    initContactForm();
});
