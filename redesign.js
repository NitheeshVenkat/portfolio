(() => {
  const progress = document.getElementById('scroll-progress');

  function updateProgress() {
    const height = document.documentElement.scrollHeight - window.innerHeight;
    const percent = height > 0 ? (window.scrollY / height) * 100 : 0;
    if (progress) progress.style.width = `${Math.min(100, percent)}%`;
  }

  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress);
  updateProgress();

  const revealTargets = document.querySelectorAll(
    '.section-lead, .cna-card, .about-flex, .japan-os-card, .skill-chips-cloud, .stack-app-window, .cna-table-row, .retro-brick-card, .cna-terminal-window, .contact-table-row'
  );

  revealTargets.forEach((target, index) => {
    target.classList.add('reveal');
    if (index % 3 === 1) target.classList.add('reveal-delay-1');
    if (index % 3 === 2) target.classList.add('reveal-delay-2');
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px' });

    revealTargets.forEach(target => observer.observe(target));
  } else {
    revealTargets.forEach(target => target.classList.add('visible'));
  }

  if (window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('.cna-card, .stat-unit, .retro-brick-card').forEach(card => {
      card.addEventListener('mousemove', event => {
        if (window.innerWidth < 992) return;
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateY(${x * 2.2}deg) rotateX(${y * -2.2}deg) translateY(-3px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  document.querySelectorAll('.cna-btn-solid, .case-study-btn, .filter-pill, .skill-chip-btn').forEach(button => {
    button.addEventListener('click', () => {
      button.animate(
        [
          { transform: 'scale(1)' },
          { transform: 'scale(.96)' },
          { transform: 'scale(1)' }
        ],
        { duration: 180, easing: 'ease-out' }
      );
    });
  });

  const terminal = document.getElementById('term-screen');
  if (terminal) {
    terminal.addEventListener('mouseenter', () => terminal.classList.add('terminal-live'));
  }
})();
