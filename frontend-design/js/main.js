(() => {
  'use strict';

  const root = document.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

  /* ------------------------------------------------------------------------
     Entrada do hero: espera as fontes (com limite) para o nome não "pular"
     ------------------------------------------------------------------------ */
  let revealed = false;
  const reveal = () => {
    if (revealed) return;
    revealed = true;
    root.classList.add('is-loaded');
  };
  const startReveal = () => requestAnimationFrame(() => requestAnimationFrame(reveal));

  if (document.fonts && document.fonts.ready) {
    const timeout = new Promise((resolve) => window.setTimeout(resolve, 450));
    Promise.race([document.fonts.ready, timeout]).then(startReveal);
  } else {
    startReveal();
  }
  window.addEventListener('load', () => window.setTimeout(reveal, 700), { once: true });

  /* ------------------------------------------------------------------------
     Ano no rodapé
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById('ano');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ------------------------------------------------------------------------
     Estudos de caso (dialogs nativos)
     ------------------------------------------------------------------------ */
  const dialogs = new Map(
    Array.from(document.querySelectorAll('dialog.case')).map((dialog) => [
      dialog.id.replace(/^caso-/, ''),
      dialog,
    ])
  );
  const scrollbarWidth = () => Math.max(0, window.innerWidth - root.clientWidth);

  const lockScroll = () => {
    root.style.setProperty('--sbw', `${scrollbarWidth()}px`);
    root.classList.add('is-locked');
  };
  const unlockScroll = () => {
    root.classList.remove('is-locked');
    root.style.removeProperty('--sbw');
  };

  const hideHint = () => {
    const hint = document.getElementById('poster-hint');
    if (hint) hint.classList.remove('is-visible');
  };

  const openCase = (key) => {
    const dialog = dialogs.get(key);
    if (!dialog || typeof dialog.showModal !== 'function') return;

    document.querySelectorAll('dialog.case[open]').forEach((open) => open.close());
    hideHint();

    if (!root.classList.contains('is-locked')) lockScroll();
    dialog.showModal();

    const scroller = dialog.querySelector('.case__scroll');
    if (scroller) scroller.scrollTop = 0;
  };

  dialogs.forEach((dialog) => {
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener('close', () => {
      if (!document.querySelector('dialog.case[open]')) unlockScroll();
    });
    dialog.querySelectorAll('[data-close]').forEach((button) => {
      button.addEventListener('click', () => dialog.close());
    });
  });

  document.querySelectorAll('[data-open]').forEach((trigger) => {
    trigger.setAttribute('aria-haspopup', 'dialog');
    trigger.addEventListener('click', () => openCase(trigger.dataset.open));
  });

  /* ------------------------------------------------------------------------
     Pílula que acompanha o cursor sobre os pôsteres
     ------------------------------------------------------------------------ */
  const hint = document.getElementById('poster-hint');
  if (hint && finePointer.matches && !reduceMotion.matches) {
    let x = 0;
    let y = 0;
    let targetX = 0;
    let targetY = 0;
    let frame = 0;

    const renderHint = () => {
      x += (targetX - x) * 0.28;
      y += (targetY - y) * 0.28;
      hint.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;

      if (Math.abs(targetX - x) > 0.3 || Math.abs(targetY - y) > 0.3) {
        frame = requestAnimationFrame(renderHint);
      } else {
        frame = 0;
      }
    };

    const placeHint = (event) => {
      targetX = event.clientX;
      targetY = event.clientY;
      if (!frame) frame = requestAnimationFrame(renderHint);
    };

    document.querySelectorAll('.poster').forEach((poster) => {
      poster.addEventListener('pointerenter', (event) => {
        if (event.pointerType !== 'mouse') return;
        x = targetX = event.clientX;
        y = targetY = event.clientY;
        hint.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        hint.classList.add('is-visible');
        if (!frame) frame = requestAnimationFrame(renderHint);
      });
      poster.addEventListener('pointermove', (event) => {
        if (event.pointerType === 'mouse') placeHint(event);
      });
      poster.addEventListener('pointerleave', () => hint.classList.remove('is-visible'));
      poster.addEventListener('pointerdown', () => hint.classList.remove('is-visible'));
    });

    window.addEventListener('scroll', () => hint.classList.remove('is-visible'), { passive: true });
  }

  /* ------------------------------------------------------------------------
     Paralaxe discreta do sol no hero
     ------------------------------------------------------------------------ */
  const hero = document.querySelector('.hero');
  if (hero && finePointer.matches) {
    let nx = 0;
    let ny = 0;
    let frame = 0;

    const applyParallax = () => {
      frame = 0;
      hero.style.setProperty('--px', nx.toFixed(3));
      hero.style.setProperty('--py', ny.toFixed(3));
    };

    hero.addEventListener('pointermove', (event) => {
      if (event.pointerType !== 'mouse' || reduceMotion.matches) return;
      const rect = hero.getBoundingClientRect();
      nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      if (!frame) frame = requestAnimationFrame(applyParallax);
    });

    hero.addEventListener('pointerleave', () => {
      nx = 0;
      ny = 0;
      if (!frame) frame = requestAnimationFrame(applyParallax);
    });
  }

  /* ------------------------------------------------------------------------
     Copiar o e-mail de contato
     ------------------------------------------------------------------------ */
  const copyButton = document.getElementById('copy-email');
  const copyStatus = document.getElementById('copy-status');
  let statusTimer = 0;

  const announceCopy = (message) => {
    if (!copyStatus) return;
    copyStatus.textContent = message;
    window.clearTimeout(statusTimer);
    statusTimer = window.setTimeout(() => {
      copyStatus.textContent = '';
    }, 3500);
  };

  const fallbackCopy = (text) => {
    const field = document.createElement('textarea');
    field.value = text;
    field.setAttribute('readonly', '');
    field.style.position = 'fixed';
    field.style.opacity = '0';
    document.body.appendChild(field);
    field.select();
    const copied = document.execCommand('copy');
    field.remove();
    if (!copied) throw new Error('copy-failed');
  };

  if (copyButton) {
    copyButton.addEventListener('click', async () => {
      const email = copyButton.dataset.email || '';
      if (!email) return;

      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(email);
        } else {
          fallbackCopy(email);
        }
        announceCopy('E-mail copiado.');
      } catch (error) {
        announceCopy('Não consegui copiar. O endereço está no botão ao lado.');
      }
    });
  }
})();
