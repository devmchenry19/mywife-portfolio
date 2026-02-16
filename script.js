/* ══════════════════════════════════════════════
   Angela Ogechi Nwamuo — Portfolio Scripts
   ══════════════════════════════════════════════ */

// Initialize Lucide icons
lucide.createIcons();

// ── Navbar scroll effect ──────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
        navbar.classList.add('bg-stone-50/95', 'backdrop-blur-lg', 'shadow-sm');
    } else {
        navbar.classList.remove('bg-stone-50/95', 'backdrop-blur-lg', 'shadow-sm');
    }
});

// ── Mobile menu toggle ────────────────────
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
menuToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});
document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
});

// ── Reveal on scroll ─────────────────────
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ── Gallery filter ────────────────────────
const filterBtns = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Update active state
        filterBtns.forEach(b => {
            b.classList.remove('bg-slate-800', 'text-white', 'shadow-md');
            b.classList.add('bg-white', 'text-slate-500', 'border', 'border-slate-200');
        });
        btn.classList.add('bg-slate-800', 'text-white', 'shadow-md');
        btn.classList.remove('bg-white', 'text-slate-500', 'border', 'border-slate-200');

        const filter = btn.dataset.filter;
        galleryItems.forEach(item => {
            if (filter === 'all' || item.dataset.category === filter) {
                item.style.display = '';
                item.style.opacity = '0';
                item.style.transform = 'scale(0.92)';
                requestAnimationFrame(() => {
                    item.style.transition = 'opacity .4s, transform .4s';
                    item.style.opacity = '1';
                    item.style.transform = 'scale(1)';
                });
            } else {
                item.style.opacity = '0';
                item.style.transform = 'scale(0.92)';
                setTimeout(() => { item.style.display = 'none'; }, 350);
            }
        });
    });
});

// ── Lightbox ──────────────────────────────
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
let currentLbItems = [];
let currentLbIndex = 0;

function getVisibleItems() {
    return [...document.querySelectorAll('.gallery-item')].filter(
        item => item.style.display !== 'none'
    );
}

function openLightbox(el) {
    currentLbItems = getVisibleItems();
    currentLbIndex = currentLbItems.indexOf(el);
    lightboxImg.src = el.querySelector('img').src;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
}

function navigateLightbox(dir) {
    currentLbIndex = (currentLbIndex + dir + currentLbItems.length) % currentLbItems.length;
    lightboxImg.src = currentLbItems[currentLbIndex].querySelector('img').src;
}

// Keyboard navigation
document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') navigateLightbox(-1);
    if (e.key === 'ArrowRight') navigateLightbox(1);
});


