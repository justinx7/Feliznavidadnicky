(() => {
  // Meses de JavaScript empiezan en cero: 5 = junio, 8 = septiembre.
  const start = new Date(2022, 5, 3, 0, 0, 0);
  const end = new Date(2026, 8, 19, 0, 0, 0);

  const values = {
    days: document.querySelector('[data-unit="days"]'),
    hours: document.querySelector('[data-unit="hours"]'),
    minutes: document.querySelector('[data-unit="minutes"]'),
    seconds: document.querySelector('[data-unit="seconds"]')
  };

  const reduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  // Si una foto todavía no existe, muestra el detalle decorativo del marco.
  document.querySelectorAll('.photo-frame img').forEach(image => {
    const showPlaceholder = () => {
      image.style.display = 'none';
      const placeholder = image.nextElementSibling;

      if (placeholder) {
        placeholder.style.display = 'grid';
      }
    };

    image.addEventListener('error', showPlaceholder);

    if (image.complete && image.naturalWidth === 0) {
      showPlaceholder();
    }
  });

  function updateCounter() {
    // El contador representa el tiempo entre las fechas y se detiene al llegar a la fecha final.
    const elapsed = Math.max(
      0,
      Math.min(Date.now(), end.getTime()) - start.getTime()
    );

    const totalSeconds = Math.floor(elapsed / 1000);

    const next = {
      days: Math.floor(totalSeconds / 86400),
      hours: Math.floor((totalSeconds % 86400) / 3600),
      minutes: Math.floor((totalSeconds % 3600) / 60),
      seconds: totalSeconds % 60
    };

    Object.entries(next).forEach(([unit, number]) => {
      const formatted =
        unit === 'days'
          ? String(number)
          : String(number).padStart(2, '0');

      if (values[unit].textContent !== formatted) {
        values[unit].textContent = formatted;

        if (!reduceMotion) {
          values[unit].classList.remove('changed');

          requestAnimationFrame(() => {
            values[unit].classList.add('changed');
          });

          window.setTimeout(() => {
            values[unit].classList.remove('changed');
          }, 240);
        }
      }
    });
  }

  updateCounter();
  window.setInterval(updateCounter, 1000);

  const revealItems = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window && !reduceMotion) {
    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            currentObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -25px 0px'
      }
    );

    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('is-visible'));
  }

  if (!reduceMotion) {
    const ambient = document.querySelector('.ambient');

    for (let i = 0; i < 22; i++) {
      const flake = document.createElement('span');
      flake.className = 'snow';
      flake.setAttribute('aria-hidden', 'true');
      flake.style.setProperty('--x', `${Math.random() * 100}%`);
      flake.style.setProperty('--size', `${2 + Math.random() * 3}px`);
      flake.style.setProperty('--duration', `${13 + Math.random() * 15}s`);
      flake.style.setProperty('--delay', `${-Math.random() * 24}s`);
      flake.style.setProperty('--opacity', `${0.25 + Math.random() * 0.5}`);
      ambient.appendChild(flake);
    }
  }
})();