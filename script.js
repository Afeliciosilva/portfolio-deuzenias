/* ==========================================================================
   Deuzenias Silva — Portfólio
   JavaScript puro, sem dependências
   ========================================================================== */
(function () {
  'use strict';

  const root = document.documentElement;
  const $ = (selector, context = document) => context.querySelector(selector);
  const $$ = (selector, context = document) => Array.from(context.querySelectorAll(selector));

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  const desktopQuery = window.matchMedia('(min-width: 1025px)');

  /* ------------------------------------------------------------------------
     1. Ano do rodapé
  ------------------------------------------------------------------------ */
  const yearEl = $('#year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     2. Tema claro / escuro
  ------------------------------------------------------------------------ */
  const THEME_KEY = 'deuzenias-theme';
  const themeToggle = $('#theme-toggle');
  const themeMetas = $$('meta[name="theme-color"]');

  function updateThemeUI(theme) {
    if (!themeToggle) return;

    const isDark = theme === 'dark';
    const actionLabel = isDark ? 'Ativar tema claro' : 'Ativar tema escuro';

    themeToggle.setAttribute('aria-label', actionLabel);
    themeToggle.setAttribute('title', actionLabel);

    const color = isDark ? '#05080e' : '#f5f8fc';
    themeMetas.forEach((meta) => {
      meta.removeAttribute('media');
      meta.setAttribute('content', color);
    });
  }

  function applyTheme(theme, persist) {
    const safeTheme = theme === 'light' ? 'light' : 'dark';
    root.setAttribute('data-theme', safeTheme);
    updateThemeUI(safeTheme);

    if (persist) {
      try {
        localStorage.setItem(THEME_KEY, safeTheme);
      } catch (error) {
        /* O tema continua funcionando mesmo sem armazenamento local. */
      }
    }
  }

  updateThemeUI(root.getAttribute('data-theme') || 'dark');

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      applyTheme(current === 'dark' ? 'light' : 'dark', true);
    });
  }

  window.addEventListener('storage', (event) => {
    if (event.key === THEME_KEY && (event.newValue === 'light' || event.newValue === 'dark')) {
      applyTheme(event.newValue, false);
    }
  });

  /* ------------------------------------------------------------------------
     3. Cabeçalho, progresso de leitura, scrollspy e botão de topo
  ------------------------------------------------------------------------ */
  const header = $('.site-header');
  const progressBar = $('#scroll-progress-bar');
  const toTopButton = $('#to-top');
  const sections = $$('main section[id]');
  const navLinks = $$('.nav-link, .mobile-nav a');
  const contactCta = $('.header-cta');

  function setActiveNav(id) {
    navLinks.forEach((link) => {
      const isActive = link.dataset.nav === id;
      link.classList.toggle('is-active', isActive);

      if (isActive) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });

    if (contactCta) {
      contactCta.classList.toggle('is-active', id === 'contato');
    }
  }

  function updateScrollUI() {
    const scrollY = window.scrollY || window.pageYOffset;
    const viewport = window.innerHeight;
    const total = document.documentElement.scrollHeight - viewport;

    if (header) {
      header.classList.toggle('is-scrolled', scrollY > 12);
    }

    if (progressBar) {
      const progress = total > 0 ? Math.min(100, Math.max(0, (scrollY / total) * 100)) : 0;
      progressBar.style.width = progress.toFixed(2) + '%';
    }

    if (toTopButton) {
      const visible = scrollY > 560;
      toTopButton.classList.toggle('is-visible', visible);
      toTopButton.tabIndex = visible ? 0 : -1;
    }

    if (sections.length) {
      const headerOffset = (header ? header.offsetHeight : 0) + 90;
      let currentId = sections[0].id;

      sections.forEach((section) => {
        const top = section.getBoundingClientRect().top + scrollY;
        if (scrollY + headerOffset >= top) {
          currentId = section.id;
        }
      });

      if (scrollY + viewport >= document.documentElement.scrollHeight - 6) {
        currentId = 'contato';
      }

      setActiveNav(currentId);
    }
  }

  let scrollQueued = false;

  function requestScrollUpdate() {
    if (scrollQueued) return;
    scrollQueued = true;
    window.requestAnimationFrame(() => {
      updateScrollUI();
      scrollQueued = false;
    });
  }

  window.addEventListener('scroll', requestScrollUpdate, { passive: true });
  window.addEventListener('resize', requestScrollUpdate);
  window.addEventListener('load', requestScrollUpdate);
  updateScrollUI();

  if (toTopButton) {
    toTopButton.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: reduceMotion.matches ? 'auto' : 'smooth'
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. Menu mobile acessível
  ------------------------------------------------------------------------ */
  const menuToggle = $('#menu-toggle');
  const mobileMenu = $('#mobile-menu');
  const menuBackdrop = $('#menu-backdrop');

  function getMenuFocusable() {
    if (!mobileMenu) return [];
    return [
      themeToggle,
      menuToggle,
      ...$$('a[href], button:not([disabled])', mobileMenu)
    ].filter((element) => element && element.offsetParent !== null);
  }

  function openMenu() {
    if (!menuToggle || !mobileMenu || !menuBackdrop) return;

    mobileMenu.hidden = false;
    menuBackdrop.hidden = false;
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', 'Fechar menu de navegação');
    document.body.classList.add('menu-open');

    const firstLink = $('a[href]', mobileMenu);
    if (firstLink) {
      window.requestAnimationFrame(() => firstLink.focus({ preventScroll: true }));
    }
  }

  function closeMenu(restoreFocus) {
    if (!menuToggle || !mobileMenu || !menuBackdrop || mobileMenu.hidden) return;

    mobileMenu.hidden = true;
    menuBackdrop.hidden = true;
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Abrir menu de navegação');
    document.body.classList.remove('menu-open');

    if (restoreFocus) {
      menuToggle.focus({ preventScroll: true });
    }
  }

  if (menuToggle && mobileMenu && menuBackdrop) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      if (isOpen) {
        closeMenu(true);
      } else {
        openMenu();
      }
    });

    menuBackdrop.addEventListener('click', () => closeMenu(true));

    $$('a[href]', mobileMenu).forEach((link) => {
      link.addEventListener('click', () => {
        const href = link.getAttribute('href');
        const target = href && href.startsWith('#') ? $(href) : null;

        closeMenu(false);

        if (target) {
          if (!target.hasAttribute('tabindex')) {
            target.setAttribute('tabindex', '-1');
          }
          window.requestAnimationFrame(() => target.focus({ preventScroll: true }));
        }
      });
    });

    document.addEventListener('keydown', (event) => {
      if (mobileMenu.hidden) return;

      if (event.key === 'Escape') {
        event.preventDefault();
        closeMenu(true);
        return;
      }

      if (event.key !== 'Tab') return;

      const focusable = getMenuFocusable();
      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    const handleDesktopChange = (event) => {
      if (event.matches && !mobileMenu.hidden) {
        closeMenu(false);
      }
    };

    if (typeof desktopQuery.addEventListener === 'function') {
      desktopQuery.addEventListener('change', handleDesktopChange);
    } else if (typeof desktopQuery.addListener === 'function') {
      desktopQuery.addListener(handleDesktopChange);
    }
  }

  /* ------------------------------------------------------------------------
     5. Revelação suave de elementos
  ------------------------------------------------------------------------ */
  const revealElements = $$('.reveal');
  let revealObserver = null;

  function showAllReveals() {
    revealElements.forEach((element) => {
      element.classList.add('is-visible');
      element.style.transitionDelay = '0ms';
    });
  }

  if (revealElements.length && 'IntersectionObserver' in window && !reduceMotion.matches) {
    revealElements.forEach((element) => {
      const parent = element.parentElement;
      if (!parent) return;

      const siblings = Array.from(parent.children).filter((child) => child.classList.contains('reveal'));
      const index = siblings.indexOf(element);

      if (siblings.length > 1) {
        element.style.transitionDelay = Math.min(index * 70, 280) + 'ms';
      }
    });

    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const element = entry.target;
        const delay = parseFloat(element.style.transitionDelay) || 0;

        element.classList.add('is-visible');

        window.setTimeout(() => {
          element.style.transitionDelay = '0ms';
        }, 800 + delay);

        revealObserver.unobserve(element);
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -55px 0px'
    });

    revealElements.forEach((element) => revealObserver.observe(element));
  } else {
    showAllReveals();
  }

  const handleMotionPreference = (event) => {
    if (event.matches) {
      showAllReveals();
      if (revealObserver) {
        revealObserver.disconnect();
      }
    }
  };

  if (typeof reduceMotion.addEventListener === 'function') {
    reduceMotion.addEventListener('change', handleMotionPreference);
  } else if (typeof reduceMotion.addListener === 'function') {
    reduceMotion.addListener(handleMotionPreference);
  }

  /* ------------------------------------------------------------------------
     6. Copiar e-mail
  ------------------------------------------------------------------------ */
  const copyEmailButton = $('#copy-email');
  const copyStatus = $('#copy-status');
  let copyResetTimer = null;

  function fallbackCopy(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '0';
    textarea.style.left = '-9999px';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    textarea.setSelectionRange(0, text.length);

    let copied = false;
    try {
      copied = document.execCommand('copy');
    } catch (error) {
      copied = false;
    }

    document.body.removeChild(textarea);
    return copied;
  }

  function restoreCopyButton() {
    if (!copyEmailButton) return;
    copyEmailButton.classList.remove('is-copied');
    copyEmailButton.setAttribute('aria-label', 'Copiar e-mail dacostadeuzenias@gmail.com');

    if (copyStatus) {
      copyStatus.textContent = '';
      copyStatus.classList.remove('is-error');
    }
  }

  if (copyEmailButton) {
    copyEmailButton.addEventListener('click', async () => {
      const email = copyEmailButton.dataset.email || 'dacostadeuzenias@gmail.com';
      let copied = false;

      if (navigator.clipboard && navigator.clipboard.writeText) {
        try {
          await navigator.clipboard.writeText(email);
          copied = true;
        } catch (error) {
          copied = fallbackCopy(email);
        }
      } else {
        copied = fallbackCopy(email);
      }

      if (copied) {
        copyEmailButton.classList.add('is-copied');
        copyEmailButton.setAttribute('aria-label', 'E-mail copiado: ' + email);

        if (copyStatus) {
          copyStatus.textContent = 'E-mail copiado para a área de transferência.';
          copyStatus.classList.remove('is-error');
        }

        window.clearTimeout(copyResetTimer);
        copyResetTimer = window.setTimeout(restoreCopyButton, 3200);
      } else if (copyStatus) {
        copyStatus.textContent = 'Não foi possível copiar automaticamente. E-mail: ' + email;
        copyStatus.classList.add('is-error');
      }
    });
  }

  /* ------------------------------------------------------------------------
     7. Filtro de competências
  ------------------------------------------------------------------------ */
  const filterButtons = $$('.filter-btn');
  const skillCards = $$('.skill-card');
  const skillsStatus = $('#skills-status');
  const filterNames = {
    all: 'todas as categorias',
    languages: 'linguagens',
    backend: 'back-end',
    frontend: 'front-end',
    data: 'dados e ferramentas',
    ai: 'IA aplicada'
  };

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter || 'all';
      let visibleCount = 0;

      filterButtons.forEach((item) => {
        const active = item === button;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', active ? 'true' : 'false');
      });

      skillCards.forEach((card) => {
        const visible = filter === 'all' || card.dataset.category === filter;
        card.hidden = !visible;
        if (visible) visibleCount += 1;
      });

      if (skillsStatus) {
        if (filter === 'all') {
          skillsStatus.textContent = 'Mostrando todas as ' + visibleCount + ' categorias de competências.';
        } else {
          skillsStatus.textContent = 'Mostrando ' + visibleCount + ' categoria' +
            (visibleCount === 1 ? '' : 's') + ': ' + (filterNames[filter] || filter) + '.';
        }
      }
    });
  });

  /* ------------------------------------------------------------------------
     8. Formulário de contato via mailto
  ------------------------------------------------------------------------ */
  const contactForm = $('#contact-form');
  const formStatus = $('#form-status');
  const messageInput = $('#message');
  const messageCount = $('#message-count');
  const destination = 'dacostadeuzenias@gmail.com';

  const fields = {
    name: {
      input: $('#name'),
      validate(value) {
        return value.trim().length >= 2 ? true : 'Informe seu nome (pelo menos 2 caracteres).';
      }
    },
    email: {
      input: $('#email'),
      validate(value) {
        const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
        return valid ? true : 'Informe um endereço de e-mail válido.';
      }
    },
    subject: {
      input: $('#subject'),
      validate(value) {
        return value.trim().length >= 3 ? true : 'Informe um assunto com pelo menos 3 caracteres.';
      }
    },
    message: {
      input: $('#message'),
      validate(value) {
        if (value.trim().length < 10) {
          return 'Escreva uma mensagem com pelo menos 10 caracteres.';
        }
        return true;
      }
    }
  };

  function setFieldError(key, message) {
    const field = fields[key];
    if (!field || !field.input) return;

    const errorElement = $('#' + key + '-error');

    if (message) {
      field.input.setAttribute('aria-invalid', 'true');
      if (errorElement) errorElement.textContent = message;
    } else {
      field.input.removeAttribute('aria-invalid');
      if (errorElement) errorElement.textContent = '';
    }
  }

  function validateField(key) {
    const field = fields[key];
    if (!field || !field.input) return true;

    const result = field.validate(field.input.value);

    if (result === true) {
      setFieldError(key, '');
      return true;
    }

    setFieldError(key, result);
    return false;
  }

  Object.keys(fields).forEach((key) => {
    const field = fields[key];
    if (!field.input) return;

    field.input.addEventListener('blur', () => {
      if (field.input.value.trim() !== '') {
        validateField(key);
      }
    });

    field.input.addEventListener('input', () => {
      if (field.input.getAttribute('aria-invalid') === 'true') {
        validateField(key);
      }
    });
  });

  if (messageInput && messageCount) {
    const updateCount = () => {
      messageCount.textContent = messageInput.value.length + ' / 2000';
    };
    updateCount();
    messageInput.addEventListener('input', updateCount);
  }

  if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();

      let firstInvalid = null;

      Object.keys(fields).forEach((key) => {
        const valid = validateField(key);
        if (!valid && !firstInvalid) {
          firstInvalid = fields[key].input;
        }
      });

      if (firstInvalid) {
        if (formStatus) {
          formStatus.textContent = 'Revise os campos destacados antes de continuar.';
          formStatus.classList.add('is-error');
        }
        firstInvalid.focus();
        return;
      }

      const name = fields.name.input.value.trim();
      const email = fields.email.input.value.trim();
      const subject = fields.subject.input.value.trim();
      const message = fields.message.input.value.trim();

      const body = [
        'Nome: ' + name,
        'E-mail: ' + email,
        '',
        message,
        '',
        '---',
        'Mensagem preparada pelo portfólio de Deuzenias Silva.'
      ].join('\r\n');

      const mailto = 'mailto:' + destination +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(body);

      if (formStatus) {
        formStatus.classList.remove('is-error');
        formStatus.textContent = 'Abrindo seu aplicativo de e-mail...';
      }

      window.location.href = mailto;

      window.setTimeout(() => {
        if (formStatus) {
          formStatus.textContent = 'Se o aplicativo de e-mail não abrir, escreva diretamente para ' + destination + '.';
        }
      }, 1600);
    });
  }

  /* ------------------------------------------------------------------------
     9. Brilho que acompanha o ponteiro (apenas mouse)
  ------------------------------------------------------------------------ */
  if (finePointer.matches && !reduceMotion.matches) {
    $$('.skill-card, .project-card').forEach((card) => {
      card.addEventListener('pointermove', (event) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', (event.clientX - rect.left) + 'px');
        card.style.setProperty('--my', (event.clientY - rect.top) + 'px');
      });

      card.addEventListener('pointerleave', () => {
        card.style.removeProperty('--mx');
        card.style.removeProperty('--my');
      });
    });
  }
}());
