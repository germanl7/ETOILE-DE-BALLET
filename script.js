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
