// Accessible controls, reading progress, and gentle reveal effects.
(() => {
  const menu = document.querySelector('#menu');
  const nav = document.querySelector('#nav');
  const theme = document.querySelector('#theme');

  const closeMenu = () => {
    if (!menu || !nav) return;
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
  };

  if (menu && nav) {
    menu.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menu.setAttribute('aria-expanded', String(open));
    });
    nav.addEventListener('click', event => {
      if (event.target.closest('a')) closeMenu();
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') closeMenu();
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 1080) closeMenu();
    });
  }

  const applyTheme = isDark => {
    document.body.classList.toggle('dark', isDark);
    if (!theme) return;
    theme.setAttribute('aria-pressed', String(isDark));
    theme.setAttribute('aria-label', isDark ? 'Увімкнути світлу тему' : 'Увімкнути темну тему');
    theme.textContent = isDark ? '☼' : '◐';
  };

  let isDark = false;
  try { isDark = JSON.parse(localStorage.getItem('mmr_dark')) === true; } catch {}
  applyTheme(isDark);
  theme?.addEventListener('click', () => {
    isDark = !document.body.classList.contains('dark');
    try { localStorage.setItem('mmr_dark', JSON.stringify(isDark)); } catch {}
    applyTheme(isDark);
  });

  const progress = document.createElement('div');
  progress.className = 'readingProgress';
  progress.setAttribute('aria-hidden', 'true');
  progress.innerHTML = '<span></span>';
  document.body.prepend(progress);
  const progressBar = progress.firstElementChild;
  let progressQueued = false;
  const updateProgress = () => {
    const distance = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.transform = 'scaleX(' + (distance > 0 ? window.scrollY / distance : 0) + ')';
    progressQueued = false;
  };
  window.addEventListener('scroll', () => {
    if (progressQueued) return;
    progressQueued = true;
    window.requestAnimationFrame(updateProgress);
  }, { passive: true });
  window.addEventListener('resize', updateProgress, { passive: true });
  updateProgress();

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const revealTargets = document.querySelectorAll('main > section, main > blockquote, .editorialGrid article, .people .writer, .shelf .book, .mosaic .painting, .sourceGroup, .videoEmbed, details');
    revealTargets.forEach((element, index) => {
      element.classList.add('scrollReveal');
      element.style.setProperty('--reveal-delay', (index % 4) * 45 + 'ms');
    });
    document.body.classList.add('motionReady');
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });
    revealTargets.forEach(element => revealObserver.observe(element));
  }

  const main = document.querySelector('main');
  if (main) {
    const direct = selector => {
      const element = main.querySelector(selector);
      return element?.parentElement === main ? element : null;
    };
    const bookIntro = direct('#book-art');
    const bookNotes = bookIntro?.nextElementSibling;
    const pageGroups = {
      home: [direct('.hero'), direct('.split'), direct('blockquote'), direct('#featured')],
      dialog: [direct('#dialog')],
      paintings: [direct('#paintings'), direct('#gallery')],
      writers: [direct('#writers')],
      books: [direct('#book-gallery')],
      'book-art': [bookIntro, bookNotes],
      eras: [direct('#timeline')],
      gallery: [direct('#gallery')],
      quiz: [direct('#quiz')],
      about: [direct('#about')],
      sources: [direct('#sources')]
    };
    const requestedPage = window.location.pathname.replace(/^\/+|\/+$/g, '') || 'home';
    const currentPage = pageGroups[requestedPage] ? requestedPage : 'home';
    const visibleBlocks = new Set(pageGroups[currentPage].filter(Boolean));
    [...main.children].forEach(block => { block.hidden = !visibleBlocks.has(block); });
    document.body.dataset.page = currentPage;
    const pageTitles = {
      home: 'Головна', dialog: 'Діалог мистецтв', paintings: 'Картини в літературі',
      writers: 'Письменники', books: 'Що читати', 'book-art': 'Книжкова культура', eras: 'Літературні стилі',
      gallery: 'Галерея', quiz: 'Вікторина', about: 'Про проєкт', sources: 'Джерела'
    };
    document.title = pageTitles[currentPage] + ' — Мистецтво між рядками';
    document.querySelectorAll('#nav a').forEach(link => {
      const page = new URL(link.href).pathname.replace(/^\/+|\/+$/g, '') || 'home';
      if (page === currentPage) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    const anchorId = decodeURIComponent(window.location.hash.slice(1));
    const anchor = anchorId ? document.getElementById(anchorId) : null;
    if (anchor) {
      requestAnimationFrame(() => {
        anchor.scrollIntoView({ block: 'start' });
      });
    } else {
      window.scrollTo(0, 0);
    }
  }

  const backToTop = document.createElement('button');
  backToTop.className = 'backToTop';
  backToTop.type = 'button';
  backToTop.setAttribute('aria-label', 'Повернутися нагору');
  backToTop.title = 'На початок сторінки';
  backToTop.innerHTML = '<span aria-hidden="true">↑</span>';
  document.body.append(backToTop);
  const updateBackToTop = () => backToTop.classList.toggle('is-visible', window.scrollY > 280);
  window.addEventListener('scroll', updateBackToTop, { passive: true });
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  updateBackToTop();
})();


