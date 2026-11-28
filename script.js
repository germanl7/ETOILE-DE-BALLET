// MENÚ PARA CELULARES
const menu = document.querySelector('.menu');
const links = document.querySelector('.links');
if (menu && links) {
    menu.addEventListener('click', () => {
        const abierto = links.classList.toggle('show');
        menu.setAttribute('aria-expanded', String(abierto));
    });
    links.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            links.classList.remove('show');
            menu.setAttribute('aria-expanded', 'false');
        });
    });
}

// CARRUSEL DE LAS 12 FOTOGRAFÍAS
const slide = document.querySelector('.carousel-container .slide');
const next = document.querySelector('.carousel-controls .next');
const prev = document.querySelector('.carousel-controls .prev');
if (slide && next && prev) {
    next.addEventListener('click', () => {
        const items = slide.querySelectorAll('.item');
        if (items.length > 1) slide.appendChild(items[0]);
    });
    prev.addEventListener('click', () => {
        const items = slide.querySelectorAll('.item');
        if (items.length > 1) slide.prepend(items[items.length - 1]);
    });
}

// DETALLES DECORATIVOS AL TOCAR LA PÁGINA
document.addEventListener('pointerdown', event => {
    if (event.target.closest('button, a')) return;
    const symbol = document.createElement('span');
    const decorations = ['♡', '✧', '✿'];
    symbol.textContent = decorations[Math.floor(Math.random() * decorations.length)];
    symbol.style.position = 'fixed';
    symbol.style.zIndex = '4';
    symbol.style.pointerEvents = 'none';
    symbol.style.color = '#d99bb6';
    symbol.style.left = event.clientX + 'px';
    symbol.style.top = event.clientY + 'px';
    symbol.style.animation = 'up 2.8s forwards';
    document.body.appendChild(symbol);
    setTimeout(() => symbol.remove(), 2800);
});


// ================================================
// AMBIENTE DE CUENTO DE HADAS: PETALOS Y MARIPOSAS
// ================================================
(() => {
    const layer = document.querySelector('.fairy-effects');
    if (!layer || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const symbols = [
        { icon: '✿', tone: '#f4a9c8', kind: 'petal' },
        { icon: '❀', tone: '#fff0f7', kind: 'petal' },
        { icon: '✧', tone: '#fff7d6', kind: 'sparkle' },
        { icon: '🦋', tone: '#d9b5ed', kind: 'butterfly' },
        { icon: '♡', tone: '#efb4d0', kind: 'sparkle' }
    ];

    let activeParticles = 0;
    const maxParticles = window.innerWidth < 700 ? 7 : 11;

    function createFairyParticle() {
        if (activeParticles >= maxParticles || document.hidden) return;

        const chosen = symbols[Math.floor(Math.random() * symbols.length)];
        const particle = document.createElement('span');
        const duration = 11 + Math.random() * 9;

        particle.className = 'fairy-particle' + (chosen.kind === 'butterfly' ? ' butterfly' : '');
        particle.textContent = chosen.icon;
        particle.setAttribute('aria-hidden', 'true');
        particle.style.setProperty('--x', (4 + Math.random() * 92) + 'vw');
        particle.style.setProperty('--tone', chosen.tone);
        particle.style.setProperty('--size', (14 + Math.random() * 15) + 'px');
        particle.style.setProperty('--duration', duration + 's');
        particle.style.setProperty('--drift', (-65 + Math.random() * 130) + 'px');
        particle.style.setProperty('--spin', (-100 + Math.random() * 200) + 'deg');

        layer.appendChild(particle);
        activeParticles++;

        particle.addEventListener('animationend', () => {
            particle.remove();
            activeParticles = Math.max(0, activeParticles - 1);
        }, { once: true });
    }

    for (let i = 0; i < 4; i++) {
        window.setTimeout(createFairyParticle, i * 1100);
    }
    window.setInterval(createFairyParticle, 2100);
})();
