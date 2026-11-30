// ============================================================
// ASD TENNISTAVOLO CORBETTA - script del sito
// ============================================================

// ---------- MENU MOBILE ----------
const mobileBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });

    document.querySelectorAll('.mobile-link').forEach(link => {
        link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
    });
}

// ---------- TAB QUOTE (semestre / anno intero) ----------
function switchTab(tab) {
    const isSemestre = (tab === 'semestre');
    const btnSemestre = document.getElementById('tab-semestre-btn');
    const btnAnnuale = document.getElementById('tab-annuale-btn');

    btnSemestre.classList.toggle('tab-btn-active', isSemestre);
    btnSemestre.classList.toggle('tab-btn-inactive', !isSemestre);

    btnAnnuale.classList.toggle('tab-btn-active', !isSemestre);
    btnAnnuale.classList.toggle('tab-btn-inactive', isSemestre);

    document.getElementById('content-semestre').classList.toggle('hidden', !isSemestre);
    document.getElementById('content-annuale').classList.toggle('hidden', isSemestre);
}

// ---------- COPIA IBAN ----------
function copyIBAN() {
    const ibanElem = document.getElementById('iban-text');
    if (!ibanElem) return;
    
    const iban = ibanElem.textContent.trim();
    navigator.clipboard.writeText(iban)
        .then(() => {
            const label = document.getElementById('copy-text');
            if (label) label.textContent = 'Copiato!';
            setTimeout(() => { if (label) label.textContent = 'Copia IBAN'; }, 2500);
            showToast('IBAN copiato negli appunti!');
        })
        .catch(() => {
            showToast("Copia non riuscita: seleziona l'IBAN manualmente.");
        });
}

// ---------- NOTIFICA (TOAST) ----------
function showToast(msg) {
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toast-message');
    if (!toast || !toastMsg) return;

    toastMsg.textContent = msg;
    toast.classList.remove('translate-y-20', 'opacity-0');

    setTimeout(() => {
        toast.classList.add('translate-y-20', 'opacity-0');
    }, 3000);
}

// ---------- CAROSELLO GALLERIA ----------
const slidesContainer = document.getElementById('carousel-slides');
const dots = document.querySelectorAll('.carousel-dot');
const totalSlides = dots.length;
let currentSlide = 0;

function updateCarousel() {
    if (!slidesContainer) return;
    slidesContainer.style.transform = `translateX(-${currentSlide * 100}%)`;

    dots.forEach((dot, i) => {
        const isActive = (i === currentSlide);
        dot.classList.toggle('carousel-dot-active', isActive);
        dot.classList.toggle('carousel-dot-inactive', !isActive);
    });
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateCarousel();
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    updateCarousel();
}

function goToSlide(index) {
    currentSlide = index;
    updateCarousel();
}

if (slidesContainer && totalSlides > 0) {
    updateCarousel();
    setInterval(nextSlide, 7000);
}