const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');
const currentYear = document.querySelector('#current-year');
const aboutSection = document.querySelector('.about');
const aboutEyebrow = aboutSection?.querySelector('.about-follow-origin');
const aboutCursorLabel = aboutSection?.querySelector('.about-cursor-label');
const projectCards = document.querySelectorAll('.project-card');

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

if ('IntersectionObserver' in window && projectCards.length > 0) {
  document.documentElement.classList.add('has-project-reveal');

  const projectObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.16 });

  projectCards.forEach((card) => projectObserver.observe(card));
}

if (menuToggle && siteNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    siteNav.classList.toggle('is-open', !isOpen);
  });

  siteNav.addEventListener('click', (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      menuToggle.setAttribute('aria-expanded', 'false');
      siteNav.classList.remove('is-open');
    }
  });
}

if (
  aboutSection &&
  aboutEyebrow &&
  aboutCursorLabel &&
  window.matchMedia('(hover: hover) and (pointer: fine)').matches
) {
  const setLabelPosition = (clientX, clientY) => {
    const sectionRect = aboutSection.getBoundingClientRect();
    const padding = 12;
    const maxX = Math.max(padding, sectionRect.width - aboutCursorLabel.offsetWidth - padding);
    const maxY = Math.max(padding, sectionRect.height - aboutCursorLabel.offsetHeight - padding);
    const x = Math.min(Math.max(clientX - sectionRect.left + 18, padding), maxX);
    const y = Math.min(
      clientY - sectionRect.top - aboutCursorLabel.offsetHeight - 14,
      maxY
    );

    aboutCursorLabel.style.setProperty('--pointer-x', `${x}px`);
    aboutCursorLabel.style.setProperty('--pointer-y', `${y}px`);
  };

  const returnLabelToOrigin = () => {
    const sectionRect = aboutSection.getBoundingClientRect();
    const eyebrowRect = aboutEyebrow.getBoundingClientRect();

    aboutCursorLabel.style.setProperty('--pointer-x', `${eyebrowRect.left - sectionRect.left}px`);
    aboutCursorLabel.style.setProperty('--pointer-y', `${eyebrowRect.top - sectionRect.top}px`);
  };

  returnLabelToOrigin();

  aboutSection.addEventListener('pointerenter', (event) => {
    if (event.pointerType !== 'mouse') {
      return;
    }

    returnLabelToOrigin();
    aboutSection.classList.add('is-following');
    requestAnimationFrame(() => setLabelPosition(event.clientX, event.clientY));
  });

  aboutSection.addEventListener('pointermove', (event) => {
    if (aboutSection.classList.contains('is-following')) {
      setLabelPosition(event.clientX, event.clientY);
    }
  });

  aboutSection.addEventListener('pointerleave', () => {
    returnLabelToOrigin();
    aboutSection.classList.remove('is-following');
  });
}
