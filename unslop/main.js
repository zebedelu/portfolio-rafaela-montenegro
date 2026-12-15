/* Rafaela Montenegro · portfólio
   Interações: painel generativo, menu móvel, estudos de caso e horário do Recife. */

(() => {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ----------------------------------------------------------------------
     Painel da maré
     Uma faixa ondulada de azulejos cobalto atravessa o painel de creme.
     O sol e o coral marcam pontos fora da faixa. Cada composição usa uma
     semente própria, então o desenho muda sem nunca ficar aleatório demais.
     ---------------------------------------------------------------------- */

  const MOTIFS = [
    // arcos
    '<path d="M10 90A80 80 0 0 0 90 10"/><path d="M10 64A54 54 0 0 0 64 10"/><circle cx="70" cy="70" r="7" fill="currentColor" stroke="none"/>',
    // ondas
    '<path d="M8 40c9-11 18-11 27 0s18 11 27 0 18-11 27 0"/><path d="M8 66c9-11 18-11 27 0s18 11 27 0 18-11 27 0"/><circle cx="80" cy="20" r="6.5" fill="currentColor" stroke="none"/>',
    // sol
    '<circle cx="50" cy="50" r="18" fill="currentColor" stroke="none"/><path d="M50 10v10M50 80v10M10 50h10M80 50h10M22 22l7 7M71 71l7 7M78 22l-7 7M29 71l-7 7"/>',
    // xadrez
    '<rect x="10" y="10" width="32" height="32" fill="currentColor" stroke="none"/><rect x="58" y="58" width="32" height="32" fill="currentColor" stroke="none"/><rect x="58" y="10" width="32" height="32"/><rect x="10" y="58" width="32" height="32"/>',
    // leque
    '<path d="M8 48a21 21 0 0 1 42 0"/><path d="M50 48a21 21 0 0 1 42 0"/><path d="M8 74a21 21 0 0 1 42 0"/><path d="M50 74a21 21 0 0 1 42 0"/>',
    // diamante
    '<path d="M50 14 86 50 50 86 14 50Z"/><circle cx="50" cy="50" r="8" fill="currentColor" stroke="none"/>',
    // cruz
    '<path d="M50 10v80M10 50h80"/><circle cx="50" cy="50" r="23"/><circle cx="50" cy="50" r="6" fill="currentColor" stroke="none"/>',
    // escada
    '<path d="M10 82h22V60h18V38h18V16h22"/>',
  ];

  const COLS = 6;
  const ROWS = 7;
  const TOTAL_COMPOSITIONS = 100;

  const board = document.querySelector("#tile-board");
  const counter = document.querySelector("#composition-number");
  const status = document.querySelector("#tile-status");
  const recomposeBtn = document.querySelector("#recompose");

  let composition = 0;
  let freshTimer = 0;

  function mulberry32(seed) {
    let a = seed >>> 0;
    return () => {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function renderBoard({ animate = false } = {}) {
    if (!board) return;

    const rng = mulberry32(20261214 + composition * 977);
    const phase = 0.4 + composition * 1.17;
    const sunCol = 1 + Math.floor(rng() * 4);
    const coralCol = (sunCol + 2 + Math.floor(rng() * 3)) % COLS;
    const parts = [];

    for (let row = 0; row < ROWS; row += 1) {
      for (let col = 0; col < COLS; col += 1) {
        const center = 3 + Math.sin(col * 0.98 + phase) * 0.8;
        const distance = Math.abs(row - center);
        let variant = distance <= 1.25 ? "cobalt" : "cream";

        const sunRow = Math.max(0, Math.round(center - 2));
        const coralRow = Math.min(ROWS - 1, Math.round(center + 2));

        if (col === sunCol && row === sunRow) variant = "sun";
        if (col === coralCol && row === coralRow) variant = "coral";

        let motif = (col * 3 + row * 5 + Math.floor(rng() * 2) + composition) % MOTIFS.length;
        let rotation = Math.floor(rng() * 4) * 90;

        if (variant === "sun") {
          motif = 2;
          rotation = 0;
        }
        if (variant === "coral") {
          motif = 1;
          rotation = 0;
        }

        const delay = col * 10 + row * 14;

        parts.push(
          `<span class="tile tile--${variant}" style="--d:${delay}" aria-hidden="true">` +
            `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" style="--rot:${rotation}deg" aria-hidden="true" focusable="false">${MOTIFS[motif]}</svg>` +
            "</span>",
        );
      }
    }

    board.innerHTML = parts.join("");
    board.classList.remove("is-fresh");

    window.clearTimeout(freshTimer);
    if (animate && !reduceMotion.matches) {
      // Força o navegador a ler o novo estado antes de animar a entrada das peças.
      void board.offsetWidth;
      board.classList.add("is-fresh");
      freshTimer = window.setTimeout(() => board.classList.remove("is-fresh"), 960);
    }

    if (counter) {
      counter.textContent = String(composition + 1).padStart(2, "0");
    }
  }

  function recompose() {
    composition = (composition + 1) % TOTAL_COMPOSITIONS;
    renderBoard({ animate: true });
    if (status) {
      status.textContent = `Nova composição ${String(composition + 1).padStart(2, "0")}`;
    }
  }

  if (board) {
    renderBoard();
    board.addEventListener("click", recompose);
  }

  if (recomposeBtn) {
    recomposeBtn.addEventListener("click", recompose);
  }

  /* ----------------------------------------------------------------------
     Header
     ---------------------------------------------------------------------- */

  const header = document.querySelector(".site-header");
  const menuToggle = document.querySelector(".menu-toggle");
  const mobileMenu = document.querySelector("#menu-mobile");
  const pageContent = document.querySelector("#conteudo");
  const skipLink = document.querySelector(".skip-link");

  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  function setMenu(open) {
    if (!header || !menuToggle) return;
    header.classList.toggle("menu-open", open);
    document.body.classList.toggle("nav-open", open);
    if (pageContent) pageContent.inert = open;
    if (skipLink) skipLink.inert = open;
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  }

  if (menuToggle) {
    menuToggle.addEventListener("click", () => {
      setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
    });

    mobileMenu?.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenu(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && header?.classList.contains("menu-open")) {
        setMenu(false);
        menuToggle.focus();
      }
    });

    const desktopQuery = window.matchMedia("(min-width: 921px)");
    desktopQuery.addEventListener("change", (event) => {
      if (event.matches) setMenu(false);
    });
  }

  /* ----------------------------------------------------------------------
     Estudos de caso
     ---------------------------------------------------------------------- */

  const dialogs = Array.from(document.querySelectorAll(".case-dialog"));
  const caseOpeners = document.querySelectorAll("[data-case-open]");

  function syncModalState() {
    const anyOpen = dialogs.some((dialog) => dialog.open);
    document.documentElement.classList.toggle("modal-open", anyOpen);
  }

  caseOpeners.forEach((button) => {
    button.addEventListener("click", () => {
      const dialog = document.getElementById(button.dataset.caseOpen);
      if (!dialog || typeof dialog.showModal !== "function") return;
      dialog.showModal();
      syncModalState();
    });
  });

  dialogs.forEach((dialog) => {
    dialog.addEventListener("close", syncModalState);

    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });

    dialog.querySelectorAll("[data-dialog-close]").forEach((button) => {
      button.addEventListener("click", () => dialog.close());
    });
  });

  /* ----------------------------------------------------------------------
     Horário local do Recife
     ---------------------------------------------------------------------- */

  const timeEl = document.querySelector("#local-time");

  function updateLocalTime() {
    if (!timeEl) return;
    try {
      const time = new Intl.DateTimeFormat("pt-BR", {
        timeZone: "America/Recife",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date());
      timeEl.textContent = `${time} local`;
    } catch {
      timeEl.textContent = "horário local";
    }
  }

  updateLocalTime();
  window.setInterval(updateLocalTime, 30000);
})();
