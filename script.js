(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  const header = document.querySelector('.site-header');
  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.main-nav');
  const year = document.querySelector('[data-current-year]');

  if (year) year.textContent = String(new Date().getFullYear());

  const setMenuOpen = (open) => {
    if (!menuButton || !navigation) return;
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    navigation.classList.toggle('is-open', open);
    header?.classList.toggle('is-menu-open', open);
    document.body.classList.toggle('menu-open', open);
  };

  menuButton?.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    setMenuOpen(!isOpen);
  });

  navigation?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuButton?.getAttribute('aria-expanded') === 'true') {
      setMenuOpen(false);
      menuButton.focus();
    }
  });

  document.addEventListener('click', (event) => {
    if (menuButton?.getAttribute('aria-expanded') !== 'true') return;
    if (!header?.contains(event.target)) setMenuOpen(false);
  });

  const reveals = document.querySelectorAll('[data-reveal], .reveal-image');
  if (reduceMotion.matches || !('IntersectionObserver' in window)) {
    reveals.forEach((element) => element.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -7% 0px' });
    reveals.forEach((element) => revealObserver.observe(element));
  }

  const parallaxItems = Array.from(document.querySelectorAll('[data-parallax]'));
  const heroImage = document.querySelector('.hero__image-wrap');
  let frameQueued = false;
  let scrollY = window.scrollY;

  const canParallax = () => !reduceMotion.matches && window.innerWidth > 680;
  const paintScrollEffects = () => {
    frameQueued = false;
    if (header) header.classList.toggle('is-scrolled', scrollY > 24);
    if (!canParallax()) {
      heroImage?.style.removeProperty('--hero-shift');
      parallaxItems.forEach((item) => item.style.removeProperty('--parallax-shift'));
      return;
    }

    if (heroImage) {
      const shift = Math.min(scrollY * 0.16, 125);
      heroImage.style.setProperty('--hero-shift', `${shift}px`);
    }

    parallaxItems.forEach((item) => {
      const speed = Number(item.dataset.parallax) || 0.06;
      const bounds = item.getBoundingClientRect();
      const midpoint = bounds.top + bounds.height / 2;
      const distance = (window.innerHeight / 2 - midpoint) * speed;
      item.style.setProperty('--parallax-shift', `${Math.max(-34, Math.min(34, distance))}px`);
      item.style.transform = `translate3d(0, var(--parallax-shift), 0)`;
    });
  };

  const onScroll = () => {
    scrollY = window.scrollY;
    if (frameQueued) return;
    frameQueued = true;
    window.requestAnimationFrame(paintScrollEffects);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  reduceMotion.addEventListener?.('change', onScroll);
  paintScrollEffects();

  const stage = document.querySelector('[data-watch-stage]');
  const watchCard = document.querySelector('[data-watch-card]');
  const resetWatchTilt = () => {
    watchCard?.style.setProperty('--watch-rx', '0deg');
    watchCard?.style.setProperty('--watch-ry', '0deg');
  };

  if (stage && watchCard && finePointer.matches && !reduceMotion.matches) {
    stage.addEventListener('pointermove', (event) => {
      const bounds = stage.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      const rotateY = Math.max(-5, Math.min(5, x * 10));
      const rotateX = Math.max(-4, Math.min(4, y * -8));
      watchCard.style.setProperty('--watch-rx', `${rotateX.toFixed(2)}deg`);
      watchCard.style.setProperty('--watch-ry', `${rotateY.toFixed(2)}deg`);
    });
    stage.addEventListener('pointerleave', resetWatchTilt);
  }
})();
