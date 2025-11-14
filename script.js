function createHeartRain() {
    const container = document.body;
    const heartCount = 50;
    
    for (let i = 0; i < heartCount; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
            heart.style.position = 'fixed';
            heart.style.left = `${Math.random() * 100}%`;
            heart.style.top = '-50px';
            heart.style.fontSize = `${20 + Math.random() * 30}px`;
            heart.style.zIndex = '9999';
            heart.style.pointerEvents = 'none';
            heart.style.animation = `heartRainFall ${2 + Math.random() * 2}s ease-in forwards`;
            
            container.appendChild(heart);
            
            setTimeout(() => {
                heart.remove();
            }, 4000);
        }, i * 100);
    }
}

// ===== BIG HEART SURPRISE =====
function createBigHeartSurprise() {
    // Create overlay
    const overlay = document.createElement('div');
    overlay.style.position = 'fixed';
    overlay.style.top = '0';
    overlay.style.left = '0';
    overlay.style.width = '100%';
    overlay.style.height = '100%';
    overlay.style.background = 'rgba(255, 107, 157, 0.95)';
    overlay.style.zIndex = '10000';
    overlay.style.display = 'flex';
    overlay.style.alignItems = 'center';
    overlay.style.justifyContent = 'center';
    overlay.style.flexDirection = 'column';
    overlay.style.animation = 'fadeIn 0.5s ease';
    
    // Create big heart
    const bigHeart = document.createElement('div');
    bigHeart.innerHTML = '❤️';
    bigHeart.style.fontSize = '1px';
    bigHeart.style.animation = 'bigHeartGrow 2s ease-out forwards';
    bigHeart.style.filter = 'drop-shadow(0 0 50px rgba(255, 255, 255, 0.8))';
    
    // Create love message
    const loveMessage = document.createElement('div');
    loveMessage.innerHTML = '<h2 style="font-family: Dancing Script, cursive; font-size: 3rem; color: white; margin-top: 2rem; opacity: 0; animation: fadeInUp 1s ease 2s forwards; text-align: center; text-shadow: 0 0 20px rgba(255,255,255,0.5);">Eu te amo infinitamente! 💕</h2>';
    
    // Create sparkles around
    const sparklesContainer = document.createElement('div');
    sparklesContainer.style.position = 'absolute';
    sparklesContainer.style.width = '100%';
    sparklesContainer.style.height = '100%';
    sparklesContainer.style.pointerEvents = 'none';
    
    for (let i = 0; i < 30; i++) {
        const sparkle = document.createElement('div');
        sparkle.textContent = '✨';
        sparkle.style.position = 'absolute';
        sparkle.style.fontSize = `${20 + Math.random() * 30}px`;
        sparkle.style.left = `${Math.random() * 100}%`;
        sparkle.style.top = `${Math.random() * 100}%`;
        sparkle.style.animation = `sparkleAnimation ${2 + Math.random()}s ease-in-out infinite`;
        sparkle.style.animationDelay = `${Math.random() * 2}s`;
        sparklesContainer.appendChild(sparkle);
    }
    
    overlay.appendChild(sparklesContainer);
    overlay.appendChild(bigHeart);
    overlay.appendChild(loveMessage);
    document.body.appendChild(overlay);
    
    // Remove after animation
    setTimeout(() => {
        overlay.style.animation = 'fadeOut 1s ease';
        setTimeout(() => overlay.remove(), 1000);
    }, 6000);
}

// ===== FLOWER RAIN =====
function createFlowerRain() {
    const container = document.body;
    const flowers = ['🌹', '🌺', '🌸', '🌼', '🌻', '💐', '🌷', '🏵️'];
    const flowerCount = 40;
    
    for (let i = 0; i < flowerCount; i++) {
        setTimeout(() => {
            const flower = document.createElement('div');
            flower.textContent = flowers[Math.floor(Math.random() * flowers.length)];
            flower.style.position = 'fixed';
            flower.style.left = `${Math.random() * 100}%`;
            flower.style.top = '-50px';
            flower.style.fontSize = `${25 + Math.random() * 35}px`;
            flower.style.zIndex = '9998';
            flower.style.pointerEvents = 'none';
            flower.style.animation = `flowerFall ${3 + Math.random() * 2}s ease-in forwards`;
            flower.style.opacity = '0.9';
            
            container.appendChild(flower);
            
            setTimeout(() => {
                flower.remove();
            }, 5000);
        }, i * 80);
    }
}

// Add heart rain animation and other animations
const style = document.createElement('style');
style.textContent = `
    @keyframes heartRainFall {
        to {
            transform: translateY(100vh) rotate(${Math.random() * 360}deg);
            opacity: 0;
        }
    }
    
    @keyframes flowerFall {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 0.9;
        }
        50% {
            opacity: 1;
        }
        100% {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
        }
    }
    
    @keyframes bigHeartGrow {
        0% {
            font-size: 1px;
            transform: scale(0) rotate(0deg);
            opacity: 0;
        }
        50% {
            font-size: 300px;
            transform: scale(1.2) rotate(10deg);
            opacity: 1;
        }
        100% {
            font-size: 250px;
            transform: scale(1) rotate(0deg);
            opacity: 1;
        }
    }
    
    @keyframes sparkleAnimation {
        0%, 100% {
            transform: scale(0.8) rotate(0deg);
            opacity: 0.5;
        }
        50% {
            transform: scale(1.2) rotate(180deg);
            opacity: 1;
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
    
    @keyframes fadeOut {
        from {
            opacity: 1;
        }
        to {
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);// ===== THEME TOGGLE =====
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.querySelector('.theme-icon');
const html = document.documentElement;

// Load saved theme
const savedTheme = localStorage.getItem('theme') || 'light';
html.setAttribute('data-theme', savedTheme);
updateThemeIcon(savedTheme);

themeToggle.addEventListener('click', () => {
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
});

function updateThemeIcon(theme) {
    themeIcon.textContent = theme === 'light' ? '🌙' : '☀️';
}

// ===== MOBILE MENU TOGGLE =====
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
const navLinks = document.querySelectorAll('.nav-link');

menuToggle.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    menuToggle.classList.toggle('active');
    mainNav.classList.toggle('active');
    
    const isExpanded = menuToggle.classList.contains('active');
    menuToggle.setAttribute('aria-expanded', isExpanded);
    
    // Prevent body scroll when menu is open
    if (isExpanded) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = '';
    }
});

// Close menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        mainNav.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (mainNav.classList.contains('active') && 
        !mainNav.contains(e.target) && 
        !menuToggle.contains(e.target)) {
        menuToggle.classList.remove('active');
        mainNav.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    }
});

// ===== SMOOTH SCROLL =====
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const headerHeight = document.querySelector('.header').offsetHeight;
            const targetPosition = targetSection.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===== FLOATING HEARTS BACKGROUND =====
const floatingHeartsContainer = document.getElementById('floatingHearts');
const heartEmojis = ['💕', '💖', '💗', '💓', '💞', '❤️', '💝'];

function createFloatingHeart() {
    const heart = document.createElement('div');
    heart.classList.add('floating-heart');
    heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.animationDuration = `${10 + Math.random() * 10}s`;
    heart.style.animationDelay = `${Math.random() * 5}s`;
    heart.style.fontSize = `${15 + Math.random() * 15}px`;
    
    floatingHeartsContainer.appendChild(heart);
    
    // Remove after animation
    setTimeout(() => {
        heart.remove();
    }, 20000);
}

// Create floating hearts periodically
setInterval(createFloatingHeart, 800);

// Create initial hearts
for (let i = 0; i < 10; i++) {
    setTimeout(createFloatingHeart, i * 300);
}

// ===== INTERSECTION OBSERVER FOR ANIMATIONS =====
const animateElements = document.querySelectorAll('.animate-on-scroll');

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const delay = entry.target.getAttribute('data-delay') || 0;
            setTimeout(() => {
                entry.target.classList.add('visible');
            }, delay);
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

animateElements.forEach(element => {
    observer.observe(element);
});

// ===== CTA BUTTON SCROLL =====
const ctaButton = document.getElementById('ctaButton');

ctaButton.addEventListener('click', () => {
    const historiaSection = document.getElementById('historia');
    const headerHeight = document.querySelector('.header').offsetHeight;
    const targetPosition = historiaSection.offsetTop - headerHeight;
    
    window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
    });
    
    // Add heart burst effect
    createHeartBurst(ctaButton);
});

// ===== GALLERY LIGHTBOX =====
const galleryItems = document.querySelectorAll('.gallery-item');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxClose = document.getElementById('lightboxClose');

galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        const img = item.querySelector('img');
        lightboxImage.src = img.src;
        lightboxImage.alt = img.alt;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
});

lightboxClose.addEventListener('click', closeLightbox);

lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        closeLightbox();
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) {
        closeLightbox();
    }
});

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}

// ===== HEART RAIN BUTTON =====
const heartRainButton = document.getElementById('heartRainButton');
let isRaining = false;

heartRainButton.addEventListener('click', () => {
    if (isRaining) return;
    
    isRaining = true;
    heartRainButton.textContent = 'Surpresa Ativada! 💕';
    heartRainButton.style.pointerEvents = 'none';
    
    createBigHeartSurprise();
    createHeartRain();
    createFlowerRain();
    
    setTimeout(() => {
        heartRainButton.textContent = 'Clique Aqui Para Uma Surpresa 💕';
        heartRainButton.style.pointerEvents = '';
        isRaining = false;
    }, 8000);
});

function createHeartRain() {
    const container = document.body;
    const heartCount = 50;
    
    for (let i = 0; i < heartCount; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
            heart.style.position = 'fixed';
            heart.style.left = `${Math.random() * 100}%`;
            heart.style.top = '-50px';
            heart.style.fontSize = `${20 + Math.random() * 30}px`;
            heart.style.zIndex = '9999';
            heart.style.pointerEvents = 'none';
            heart.style.animation = `heartRainFall ${2 + Math.random() * 2}s ease-in forwards`;
            
            container.appendChild(heart);
            
            setTimeout(() => {
                heart.remove();
            }, 4000);
        }, i * 100);
    }
}

// ===== HEART BURST EFFECT =====
function createHeartBurst(element) {
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    for (let i = 0; i < 12; i++) {
        const heart = document.createElement('div');
        heart.textContent = '💖';
        heart.style.position = 'fixed';
        heart.style.left = `${centerX}px`;
        heart.style.top = `${centerY}px`;
        heart.style.fontSize = '24px';
        heart.style.zIndex = '9999';
        heart.style.pointerEvents = 'none';
        
        const angle = (i * 30) * Math.PI / 180;
        const distance = 100;
        const endX = centerX + Math.cos(angle) * distance;
        const endY = centerY + Math.sin(angle) * distance;
        
        document.body.appendChild(heart);
        
        heart.animate([
            { transform: 'translate(0, 0) scale(1)', opacity: 1 },
            { transform: `translate(${endX - centerX}px, ${endY - centerY}px) scale(0)`, opacity: 0 }
        ], {
            duration: 1000,
            easing: 'ease-out'
        }).onfinish = () => heart.remove();
    }
}

// ===== RAZÃO CARDS HOVER EFFECT =====
const razaoCards = document.querySelectorAll('.razao-card');

razaoCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        const icon = card.querySelector('.razao-icon');
        createHeartParticles(icon);
    });
});

function createHeartParticles(element) {
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            const particle = document.createElement('div');
            particle.textContent = '💗';
            particle.style.position = 'fixed';
            particle.style.left = `${centerX}px`;
            particle.style.top = `${centerY}px`;
            particle.style.fontSize = '12px';
            particle.style.zIndex = '9999';
            particle.style.pointerEvents = 'none';
            
            document.body.appendChild(particle);
            
            const angle = Math.random() * Math.PI * 2;
            const distance = 30 + Math.random() * 30;
            const endX = centerX + Math.cos(angle) * distance;
            const endY = centerY + Math.sin(angle) * distance;
            
            particle.animate([
                { transform: 'translate(0, 0) scale(1)', opacity: 1 },
                { transform: `translate(${endX - centerX}px, ${endY - centerY}px) scale(0)`, opacity: 0 }
            ], {
                duration: 800,
                easing: 'ease-out'
            }).onfinish = () => particle.remove();
        }, i * 100);
    }
}

// ===== TYPING EFFECT FOR HERO LETTER =====
const heroLetter = document.getElementById('heroLetter');
const originalText = heroLetter.innerHTML;
let typingEnabled = false;

// Optional: Enable typing effect on first load
if (!sessionStorage.getItem('hasVisited')) {
    sessionStorage.setItem('hasVisited', 'true');
    // Uncomment to enable typing effect
    // typingEnabled = true;
}

if (typingEnabled) {
    heroLetter.innerHTML = '';
    let charIndex = 0;
    const speed = 30;
    
    function typeText() {
        if (charIndex < originalText.length) {
            heroLetter.innerHTML += originalText.charAt(charIndex);
            charIndex++;
            setTimeout(typeText, speed);
        }
    }
    
    setTimeout(typeText, 1000);
} else {
    heroLetter.innerHTML = originalText;
}

// ===== MUSIC TOGGLE =====
const musicToggle = document.getElementById('musicToggle');
let isPlaying = false;

// Note: You'll need to add an audio file to assets/ folder
const audio = new Audio('assets/romantic-music.mp3');
audio.loop = true;
audio.volume = 0.3;

musicToggle.addEventListener('click', () => {
    if (isPlaying) {
        audio.pause();
        musicToggle.classList.remove('playing');
        musicToggle.textContent = '🎵';
        isPlaying = false;
    } else {
        audio.play().catch(err => {
            console.log('Audio playback failed:', err);
        });
        musicToggle.classList.add('playing');
        musicToggle.textContent = '🎶';
        isPlaying = true;
    }
});

// ===== PARALLAX EFFECT FOR HERO =====
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    
    if (hero) {
        const heroContent = hero.querySelector('.hero-content');
        if (heroContent) {
            heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
            heroContent.style.opacity = 1 - (scrolled / 500);
        }
    }
});

// ===== MOUSE FOLLOW HEARTS =====
let mouseHearts = [];
const maxMouseHearts = 20;

document.addEventListener('mousemove', (e) => {
    // Throttle heart creation
    if (Math.random() > 0.95) {
        createMouseHeart(e.clientX, e.clientY);
    }
});

function createMouseHeart(x, y) {
    if (mouseHearts.length >= maxMouseHearts) {
        const oldHeart = mouseHearts.shift();
        oldHeart.remove();
    }
    
    const heart = document.createElement('div');
    heart.textContent = '💗';
    heart.style.position = 'fixed';
    heart.style.left = `${x}px`;
    heart.style.top = `${y}px`;
    heart.style.fontSize = '12px';
    heart.style.pointerEvents = 'none';
    heart.style.zIndex = '1';
    heart.style.transition = 'all 0.5s ease-out';
    heart.style.opacity = '0.6';
    
    document.body.appendChild(heart);
    mouseHearts.push(heart);
    
    setTimeout(() => {
        heart.style.transform = 'translateY(-30px) scale(0)';
        heart.style.opacity = '0';
    }, 10);
    
    setTimeout(() => {
        heart.remove();
        mouseHearts = mouseHearts.filter(h => h !== heart);
    }, 500);
}

// ===== HEADER SCROLL EFFECT =====
let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.style.padding = '0.5rem 0';
        header.style.boxShadow = '0 4px 30px var(--shadow)';
    } else {
        header.style.padding = '1rem 0';
        header.style.boxShadow = '0 4px 20px var(--shadow)';
    }
    
    lastScroll = currentScroll;
});

// ===== PREFERS REDUCED MOTION =====
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (prefersReducedMotion) {
    // Disable mouse follow hearts
    document.removeEventListener('mousemove', createMouseHeart);
    
    // Disable floating hearts
    floatingHeartsContainer.innerHTML = '';
}

// ===== CONSOLE MESSAGE =====
console.log('%c💖 Feito com amor para Ana 💖', 'font-size: 20px; color: #ff6b9d; font-weight: bold;');
console.log('%cEsta página foi criada especialmente para você, meu amor!', 'font-size: 14px; color: #c44569;');

// ===== PREVENT CONTEXT MENU ON IMAGES (OPTIONAL) =====
document.querySelectorAll('img').forEach(img => {
    img.addEventListener('contextmenu', (e) => {
        e.preventDefault();
    });
});

// ===== LAZY LOADING IMAGES =====
if ('loading' in HTMLImageElement.prototype) {
    // Browser supports lazy loading
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
        img.src = img.src;
    });
} else {
    // Fallback for browsers that don't support lazy loading
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
    document.body.appendChild(script);
}

// ===== INITIALIZE =====
document.addEventListener('DOMContentLoaded', () => {
    // Trigger initial animations
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        heroContent.classList.add('visible');
    }
    
    // Show loading message
    console.log('✨ Landing page carregada com sucesso! ✨');
});