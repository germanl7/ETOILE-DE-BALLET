
// MENÚ PARA CELULARES

const menu = document.querySelector('.menu');
const links = document.querySelector('.links');

menu.addEventListener('click', () => {
  links.classList.toggle('show');
});

links.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    links.classList.remove('show');
  });
});


// GALERÍA DE FOTOGRAFÍAS

const cards = [...document.querySelectorAll('.photo')];

const viewer = document.querySelector('.viewer');
const big = viewer.querySelector('img');
const caption = viewer.querySelector('figcaption');

let active = 0;


// MOSTRAR FOTOGRAFÍA

function show(index) {
  active = (index + cards.length) % cards.length;

  const image = cards[active].querySelector('img');

  big.src = image.src;
  big.alt = image.alt;

  caption.textContent = cards[active].innerText.trim();

  viewer.classList.add('open');

  document.body.style.overflow = 'hidden';
}


// CERRAR VISOR

function close() {
  viewer.classList.remove('open');

  document.body.style.overflow = '';
}


// ABRIR FOTOGRAFÍAS

cards.forEach((card, index) => {
  card.addEventListener('click', () => {
    show(index);
  });
});


// BOTÓN CERRAR

viewer.querySelector('.close').addEventListener('click', close);


// FOTOGRAFÍA ANTERIOR

viewer.querySelector('.prev').addEventListener('click', () => {
  show(active - 1);
});


// FOTOGRAFÍA SIGUIENTE

viewer.querySelector('.next').addEventListener('click', () => {
  show(active + 1);
});


// CERRAR AL TOCAR FUERA DE LA FOTO

viewer.addEventListener('click', event => {
  if (event.target === viewer) {
    close();
  }
});


// CONTROLES DEL TECLADO

document.addEventListener('keydown', event => {

  if (!viewer.classList.contains('open')) {
    return;
  }

  if (event.key === 'Escape') {
    close();
  }

  if (event.key === 'ArrowLeft') {
    show(active - 1);
  }

  if (event.key === 'ArrowRight') {
    show(active + 1);
  }

});


// EFECTO DE CORAZONES Y ESTRELLAS

document.addEventListener('pointerdown', event => {

  const symbol = document.createElement('span');

  const decorations = ['♡', '✧', '✿'];

  symbol.textContent =
    decorations[Math.floor(Math.random() * decorations.length)];

  symbol.style.cssText = `
    position: fixed;
    z-index: 4;
    pointer-events: none;
    color: #d99bb6;
    left: ${event.clientX}px;
    top: ${event.clientY}px;
    animation: up 2.8s forwards;
  `;

  document.body.appendChild(symbol);

  setTimeout(() => {
    symbol.remove();
  }, 2800);

});
