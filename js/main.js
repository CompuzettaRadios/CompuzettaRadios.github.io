// Desactivar Service Worker antiguo si existe
if ('serviceWorker' in navigator) {
navigator.serviceWorker.getRegistrations().then(function(registrations) {
for (let registration of registrations) {
registration.unregister();
}
});
}
// Radio Player - CONFIGURACIÓN PLAN PRO
const radioURL = 'https://radiostreaming.pro/8404/stream';
let audio = null;
let isPlaying = false;
const playBtn = document.getElementById('playBtn');
const playIcon = document.querySelector('.play-icon');
const pauseIcon = document.querySelector('.pause-icon');
const liveDot = document.getElementById('liveDot');
const liveText = document.getElementById('liveText');
const volumeSlider = document.getElementById('volumeSlider');
const header = document.getElementById('header');
// Mobile Menu
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
const navLinks = document.querySelectorAll('.nav-link');
if (menuToggle) {
menuToggle.addEventListener('click', () => {
mainNav.classList.toggle('active');
});
}
navLinks.forEach(link => {
link.addEventListener('click', () => {
mainNav.classList.remove('active');
navLinks.forEach(l => l.classList.remove('active'));
link.classList.add('active');
});
});
// Hero Slider con efecto zoom
const slides = document.querySelectorAll('.hero-slide');
let currentSlide = 0;
function nextSlide() {
if (slides.length === 0) return;
slides[currentSlide].classList.remove('active');
currentSlide = (currentSlide + 1) % slides.length;
slides[currentSlide].classList.add('active');
const activeImg = slides[currentSlide].querySelector('img');
if (activeImg) {
activeImg.style.animation = 'none';
void activeImg.offsetWidth;
activeImg.style.animation = 'zoomIn 15s linear forwards';
}}
setInterval(nextSlide, 15000);
// Header Scroll Effect
window.addEventListener('scroll', () => {
if (window.scrollY > 50) {
header.classList.add('scrolled');
} else {
header.classList.remove('scrolled');
}
});
// Inicializar reproductor
function initAudio() {
if (!audio) {
audio = new Audio(radioURL);
audio.volume = volumeSlider ? volumeSlider.value / 100 : 0.9;
}
}
// Play/Pause
if (playBtn) {
playBtn.addEventListener('click', () => {
initAudio();
if (!isPlaying) {
    if (liveText) liveText.textContent = 'CONECTANDO...';
    audio.play().then(() => {
        isPlaying = true;
        playIcon.classList.add('hidden');
        pauseIcon.classList.remove('hidden');
        if (liveDot) liveDot.classList.add('playing');
        if (liveText) liveText.textContent = 'EN VIVO';
    }).catch(error => {
        console.error('Error al reproducir:', error);
        if (liveText) liveText.textContent = 'ESCUCHAR';
        alert('No se pudo conectar con la radio en este momento. Intenta nuevamente.');
    });
} else {
    audio.pause();
    isPlaying = false;
    playIcon.classList.remove('hidden');
    pauseIcon.classList.add('hidden');
    if (liveDot) liveDot.classList.remove('playing');
    if (liveText) liveText.textContent = 'PAUSADO';
}
});
}
// Control de volumen
if (volumeSlider) {
volumeSlider.addEventListener('input', (e) => {
if (audio) {
audio.volume = e.target.value / 100;
}
});
}
// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
anchor.addEventListener('click', function (e) {
const href = this.getAttribute('href');
if (href === '#') return;
const target = document.querySelector(href);
if (target) {
e.preventDefault();
const headerOffset = 80;
const elementPosition = target.getBoundingClientRect().top;
const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
    window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
    });
}
});
});
// Carousel Programas
const carouselTrack = document.getElementById('carouselTrack');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const carouselSlides = document.querySelectorAll('.carousel-slide');
let currentCarouselIndex = 0;
function updateCarousel() {
if (carouselSlides.length > 0 && carouselTrack) {
const slideWidth = carouselSlides.offsetWidth;
carouselTrack.style.transform = translateX(-\${currentCarouselIndex * slideWidth}px);
}
}
if (prevBtn && nextBtn) {
prevBtn.addEventListener('click', () => {
currentCarouselIndex = (currentCarouselIndex > 0) ? currentCarouselIndex - 1 : carouselSlides.length - 1;
updateCarousel();
});
nextBtn.addEventListener('click', () => {
currentCarouselIndex = (currentCarouselIndex < carouselSlides.length - 1) ? currentCarouselIndex + 1 : 0;
updateCarousel();
});}
window.addEventListener('resize', updateCarousel);
setInterval(() => {
if (carouselSlides.length > 0) {
currentCarouselIndex = (currentCarouselIndex + 1) % carouselSlides.length;
updateCarousel();
}
}, 6000);
// Galería Lightbox
document.querySelectorAll('.gallery-item img').forEach(item => {
item.addEventListener('click', () => {
const lightbox = document.createElement('div');
lightbox.style.cssText = position: fixed; inset: 0; background: rgba(5, 17, 41, 0.94); z-index: 10000; display: flex; align-items: center; justify-content: center; padding: 20px;;
lightbox.innerHTML = `
`;
document.body.appendChild(lightbox);
document.body.style.overflow = 'hidden';

const closeLightbox = () => {
    lightbox.remove();
    document.body.style.overflow = 'auto';
};

lightbox.querySelector('.close-lightbox').addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
});
});
// Blog Modal Data (Con nuevo mensaje 2027 basado en Jeremías 33:3)
const blogData = {
blog5: {
title: "2027: Clama a Mí y Yo te Responderé",
date: "diciembre 31, 2026",
image: "images/bendecido-2027.jpg",
content: `
«Clama a mí, y yo te responderé, y te enseñaré cosas grandes y ocultas que tú no conoces.» — Jeremías 33:3
Querida familia de Stereo Revelación Radio, al cerrar este año y abrir las puertas al 2027, el Señor nos entrega una promesa viva y poderosa.
Muchas veces entramos a un nuevo año cargando preguntas, preocupaciones por nuestra familia, nuestra salud o nuestro futuro. Pero Dios no nos pide que tengamos todas las respuestas; nos pide que clamemos a Él con un corazón sincero y confiado.
Cuando Jeremías recibió esta palabra, se encontraba atravesando tiempos difíciles y de encierro. Sin embargo, la voz de Dios rompió toda limitación con una invitación directa: "Clama a mí". Es una puerta abierta de par en par para todo aquel que decide buscar Su rostro antes que cualquier otra solución humana.
Este 2027 no será un año más en el calendario si decides ponerlo en las manos del Todopoderoso. Él promete responderte, abrir caminos donde antes veías muros y revelarte propósitos grandes que aún no has visto con tus ojos naturales.
Desde Perú hacia cada rincón del mundo donde llega nuestra señal, seguimos firmes como tu compañía espiritual las 24 horas del día, orando juntos y proclamando que lo mejor de Dios está por venir sobre tu hogar.
¡Feliz y Bendecido Año 2027 te desea Stereo Revelación Radio!
`},
blog3: {
title: "Este 2026 - Acepta tu Llamado",
date: "diciembre 22, 2025",
image: "images/pedro.png",
content: `
El apóstol Pedro, pescador de profesión, escuchó un día a Jesús decirle: "Sígueme". Sin dudarlo, dejó las redes y lo siguió. Día tras día fue testigo de maravillas: vio a Jesús sanar enfermos, resucitar muertos, caminar sobre el mar, alimentar multitudes y hablar con Elías y Moisés.
¿Cuántas veces nos hemos sentido como Pedro? Con el deseo sincero de hacer lo mejor para Dios, pero escuchando en el fondo del alma un susurro que nos invita a depender de Su Espíritu y no de nuestras propias fuerzas.
Por eso Jesús se acercó a la orilla, restauró su llamado y le dijo: "Apacienta mis ovejas". Hoy Él te recuerda quién eres y para qué fuiste llamado.
Bendecido 2026
`},
blog1: {
title: "Feliz 2do Aniversario",
date: "febrero 14, 2023",
image: "images/blog1.jpg",
content: `
FELIZ II ANIVERSARIO
