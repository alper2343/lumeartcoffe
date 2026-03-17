// ========== Mobile Menu ==========
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

const menuOverlay = document.createElement('div');
menuOverlay.className = 'menu-overlay';
document.body.appendChild(menuOverlay);

function openMobileMenu() {
    hamburger.classList.add('active');
    navLinks.classList.add('open');
    menuOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeMobileMenu() {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
    menuOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

hamburger.addEventListener('click', () => {
    navLinks.classList.contains('open') ? closeMobileMenu() : openMobileMenu();
});

menuOverlay.addEventListener('click', closeMobileMenu);

navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMobileMenu);
});

// ========== Menu Filter ==========
const filterBtns = document.querySelectorAll('.filter-btn');
const menuCategories = document.querySelectorAll('.menu-category');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Scroll active button into view on mobile
        btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });

        const filter = btn.getAttribute('data-filter');

        menuCategories.forEach(cat => {
            const catType = cat.getAttribute('data-cat');
            if (filter === 'all' || catType === filter) {
                cat.classList.remove('hidden');
                cat.style.animation = 'none';
                cat.offsetHeight;
                cat.style.animation = 'fadeInUp 0.5s ease forwards';
            } else {
                cat.classList.add('hidden');
            }
        });
    });
});

// ========== Scroll Animations ==========
const fadeElements = document.querySelectorAll('.fade-up');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

fadeElements.forEach(el => observer.observe(el));

// ========== Newsletter ==========
const newsletterForm = document.getElementById('newsletterForm');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Bültenimize başarıyla abone oldunuz!');
        newsletterForm.reset();
    });
}
