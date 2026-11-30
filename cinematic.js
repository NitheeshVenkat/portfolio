(() => {
  const name = document.querySelector('.hero-name');
  const status = document.querySelector('.status-text');
  const photo = document.querySelector('.companion-desk-photo');
  const viewport = document.querySelector('.screen-canvas-box');

  if (name && window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
    name.animate([
      { opacity: 0, transform: 'translateY(18px)', filter: 'blur(8px)' },
      { opacity: 1, transform: 'translateY(0)', filter: 'blur(0)' }
    ], {
      duration: 850,
      delay: 120,
      easing: 'cubic-bezier(.16,1,.3,1)',
      fill: 'both'
    });
  }

  if (status) {
    const text = status.textContent;
    status.textContent = '';
    let index = 0;
    const timer = window.setInterval(() => {
      status.textContent = text.slice(0, index);
      index += 1;
      if (index > text.length) window.clearInterval(timer);
    }, 18);
  }

  if (photo && viewport && window.matchMedia('(pointer: fine)').matches) {
    viewport.addEventListener('mousemove', event => {
      const rect = viewport.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      photo.style.transform = `scale(1.035) translate(${x * 7}px, ${y * 5}px)`;
    });
    viewport.addEventListener('mouseleave', () => {
      photo.style.transform = '';
    });
  }

  document.querySelectorAll('.project-card, .cna-card').forEach(card => {
    card.addEventListener('mousemove', event => {
      if (window.innerWidth < 992) return;
      const rect = card.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width;
      card.style.setProperty('--pointer-x', `${px * 100}%`);
    });
  });

  document.querySelectorAll('.cna-table-row').forEach(row => {
    row.addEventListener('pointermove', event => {
      const rect = row.getBoundingClientRect();
      row.style.setProperty('--pointer-x', `${((event.clientX - rect.left) / rect.width) * 100}%`);
      row.style.setProperty('--pointer-y', `${((event.clientY - rect.top) / rect.height) * 100}%`);
    });
    row.addEventListener('pointerleave', () => {
      row.style.removeProperty('--pointer-x');
      row.style.removeProperty('--pointer-y');
    });
  });
})();
