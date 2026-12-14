'use strict';

// ===== GSAP АНИМАЦИИ =====
gsap.registerPlugin(ScrollTrigger);

// Анимация заголовка Hero
gsap.from('.hero h1', {
    opacity: 0,
    y: 30,
    duration: 0.8,
    delay: 0.2
});

gsap.from('.hero p', {
    opacity: 0,
    y: 20,
    duration: 0.8,
    delay: 0.4
});

gsap.from('.hero-buttons', {
    opacity: 0,
    y: 20,
    duration: 0.8,
    delay: 0.6
});

// ===== ПЕРЕКЛЮЧЕНИЕ ТЕМЫ (LOCALSTORAGE) =====
const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle.querySelector('.theme-icon');
const body = document.body;

// Загрузка сохранённой темы
const savedTheme = localStorage.getItem('theme') || 'dark';
body.classList.add(savedTheme);
updateThemeIcon(savedTheme);

themeToggle.addEventListener('click', () => {
    const isLight = body.classList.toggle('light');
    const newTheme = isLight ? 'light' : 'dark';
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
});

function updateThemeIcon(theme) {
    themeIcon.textContent = theme === 'light' ? '☀️' : '🌙';
}

// ===== СКРОЛЛ РАБОТ =====
const scrollLeftBtn = document.getElementById('scrollLeftBtn');
const scrollRightBtn = document.getElementById('scrollRightBtn');
const worksSlider = document.getElementById('worksSlider');
const scrollAmount = 410;

scrollLeftBtn.addEventListener('click', () => {
    worksSlider.scrollBy({
        left: -scrollAmount,
        behavior: 'smooth'
    });
});

scrollRightBtn.addEventListener('click', () => {
    worksSlider.scrollBy({
        left: scrollAmount,
        behavior: 'smooth'
    });
});

// ===== МОДАЛЬНОЕ ОКНО =====
const openModalBtn = document.getElementById('openModalBtn');
const closeModalBtn = document.getElementById('closeModalBtn');
const contactModal = document.getElementById('contactModal');
const modalOrderBtn = document.getElementById('modalOrderBtn');

openModalBtn.addEventListener('click', openModal);
closeModalBtn.addEventListener('click', closeModal);
modalOrderBtn.addEventListener('click', closeModal);

function openModal() {
    contactModal.classList.add('active');
    body.style.overflow = 'hidden';
}

function closeModal() {
    contactModal.classList.remove('active');
    body.style.overflow = '';
}

contactModal.addEventListener('click', (e) => {
    if (e.target === contactModal) {
        closeModal();
    }
});

// ===== ЛАЙТБОКС =====
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const closeLightboxBtn = document.getElementById('closeLightboxBtn');
const workCards = document.querySelectorAll('.work-card');

workCards.forEach(card => {
    card.addEventListener('click', () => {
        const img = card.querySelector('img');
        openLightbox(img.src, img.alt);
    });
});

closeLightboxBtn.addEventListener('click', closeLightbox);

function openLightbox(src, alt) {
    lightboxImg.src = src;
    lightboxImg.alt = alt;
    lightbox.classList.add('active');
    body.style.overflow = 'hidden';
}

function closeLightbox() {
    lightbox.classList.remove('active');
    body.style.overflow = '';
}

lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        closeLightbox();
    }
});

// ===== ЗАКРЫТИЕ ПО ESCAPE =====
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeLightbox();
        closeModal();
    }
});