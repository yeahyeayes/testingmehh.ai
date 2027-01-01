// hex.js - the village gets a pulse

const hex = document.querySelector('.hex');

if (hex) {
  document.addEventListener('pointermove', (event) => {
    const x = (event.clientX / window.innerWidth - 0.5) * 2;
    const y = (event.clientY / window.innerHeight - 0.5) * 2;

    hex.style.transform = `rotate(${x * 8}deg) skewX(${x * 4}deg) translate(${x * 10}px, ${y * 10}px)`;
    hex.style.filter = `drop-shadow(${-x * 18}px ${-y * 18}px 24px rgba(255,255,255,.28))`;
  });

  document.addEventListener('click', (event) => {
    const dot = document.createElement('div');
    dot.className = 'hex';
    dot.style.position = 'fixed';
    dot.style.width = '18px';
    dot.style.height = '20px';
    dot.style.left = `${event.clientX - 9}px`;
    dot.style.top = `${event.clientY - 10}px`;
    dot.style.pointerEvents = 'none';
    dot.style.animation = 'none';
    dot.style.opacity = '.8';
    document.body.appendChild(dot);
    dot.animate(
      [
        { transform: 'scale(1)', opacity: 0.8 },
        { transform: 'scale(0.2) translateY(40px)', opacity: 0 },
      ],
      { duration: 700, easing: 'ease-out' }
    ).onfinish = () => dot.remove();
  });
}
