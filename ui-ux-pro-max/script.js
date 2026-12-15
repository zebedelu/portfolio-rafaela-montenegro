(() => {
  "use strict";

  const doc = document.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

  /* Header: ganha borda e fundo sólido depois do topo */
  const header = document.querySelector("[data-header]");
  if (header) {
    const setHeader = () => header.classList.toggle("is-scrolled", window.scrollY > 16);
    setHeader();
    window.addEventListener("scroll", setHeader, { passive: true });
  }

  /* Diálogos: menu móvel e estudos de caso */
  const dialogs = [...document.querySelectorAll("dialog")];
  const caseDialogs = new Map(
    [...document.querySelectorAll("dialog.case")].map((dialog) => [dialog.id.replace("case-", ""), dialog])
  );

  const syncLock = () => {
    doc.classList.toggle("is-locked", dialogs.some((dialog) => dialog.open));
  };

  const openDialog = (dialog, opener) => {
    const current = dialogs.find((item) => item.open && item !== dialog);
    if (current) {
      current._restoreFocus = false;
      current.close();
    }
    if (!dialog) return;
    dialog._opener = opener || document.activeElement;
    dialog._restoreFocus = true;
    if (typeof dialog.showModal === "function") {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
    syncLock();
  };

  const caseTrigger = (id) =>
    document.querySelector(`.project__open[data-project-open="${id}"]`);

  const openCase = (id) => {
    const dialog = caseDialogs.get(id);
    if (!dialog) return;
    openDialog(dialog, caseTrigger(id));
    const scroller = dialog.querySelector(".case__scroll");
    if (scroller) scroller.scrollTop = 0;
    const closeButton = dialog.querySelector("[data-case-close]");
    if (closeButton) closeButton.focus({ preventScroll: true });
  };

  dialogs.forEach((dialog) => {
    dialog.addEventListener("close", () => {
      syncLock();
      const opener = dialog._opener;
      if (dialog._restoreFocus !== false && opener && opener.isConnected) {
        opener.focus({ preventScroll: true });
      }
      dialog._restoreFocus = true;
    });

    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
  });

  document.querySelectorAll(".project").forEach((card) => {
    const id = card.dataset.project;
    const button = card.querySelector(".project__open");
    card.addEventListener("click", (event) => {
      if (event.target.closest(".project__open")) return;
      openCase(id);
    });
    if (button) button.addEventListener("click", () => openCase(id));
  });

  document.querySelectorAll("dialog.case").forEach((dialog) => {
    dialog.querySelectorAll("[data-case-close]").forEach((button) => {
      button.addEventListener("click", () => dialog.close());
    });
    dialog.querySelectorAll("[data-project-next]").forEach((button) => {
      button.addEventListener("click", () => openCase(button.dataset.projectNext));
    });
  });

  /* Menu móvel */
  const menu = document.getElementById("menu-dialog");
  const menuOpen = document.querySelector("[data-menu-open]");

  if (menu && menuOpen) {
    menuOpen.addEventListener("click", () => openDialog(menu, menuOpen));

    menu.querySelectorAll("[data-menu-close]").forEach((button) => {
      button.addEventListener("click", () => menu.close());
    });

    menu.querySelectorAll("[data-menu-link]").forEach((link) => {
      link.addEventListener("click", () => {
        menu._restoreFocus = false;
        menu.close();
        const target = document.querySelector(link.getAttribute("href"));
        if (target) {
          target.setAttribute("tabindex", "-1");
          requestAnimationFrame(() => target.focus({ preventScroll: true }));
        }
      });
    });

    const desktop = window.matchMedia("(min-width: 961px)");
    const closeOnDesktop = (event) => {
      if (event.matches && menu.open) menu.close();
    };
    if (typeof desktop.addEventListener === "function") {
      desktop.addEventListener("change", closeOnDesktop);
    } else if (typeof desktop.addListener === "function") {
      desktop.addListener(closeOnDesktop);
    }
  }

  /* Revelação suave ao rolar */
  const revealItems = [...document.querySelectorAll("[data-reveal]")];
  if (!("IntersectionObserver" in window) || reduceMotion.matches) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver(
      (entries, instance) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          instance.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -7% 0px" }
    );
    revealItems.forEach((item) => observer.observe(item));
  }

  /* Faixa de atuação: pausar e retomar */
  const ticker = document.querySelector(".ticker");
  const tickerToggle = document.querySelector("[data-ticker-toggle]");
  if (ticker && tickerToggle) {
    tickerToggle.addEventListener("click", () => {
      const paused = ticker.classList.toggle("is-paused");
      tickerToggle.setAttribute(
        "aria-label",
        paused ? "Retomar faixa de áreas de atuação" : "Pausar faixa de áreas de atuação"
      );
    });
  }

  /* Sol do herói: parallax de ponteiro, só em telas com mouse */
  const hero = document.querySelector(".hero");
  const sun = document.querySelector("[data-sun]");
  if (hero && sun && finePointer.matches && !reduceMotion.matches) {
    let frame = 0;
    hero.addEventListener("pointermove", (event) => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const rect = hero.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
        const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
        sun.style.setProperty("--sun-x", x.toFixed(3));
        sun.style.setProperty("--sun-y", y.toFixed(3));
      });
    });
    hero.addEventListener("pointerleave", () => {
      sun.style.setProperty("--sun-x", "0");
      sun.style.setProperty("--sun-y", "0");
    });
  }

  /* Copiar e-mail com retorno visível */
  const copyButton = document.querySelector("[data-copy-email]");
  const copyStatus = document.querySelector("[data-copy-status]");
  if (copyButton && copyStatus) {
    const label = copyButton.querySelector("span");
    let timer;

    const fallbackCopy = (text) => {
      const field = document.createElement("textarea");
      field.value = text;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.top = "-1000px";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      let ok = false;
      try {
        ok = document.execCommand("copy");
      } catch (error) {
        ok = false;
      }
      field.remove();
      return ok;
    };

    copyButton.addEventListener("click", async () => {
      const email = copyButton.dataset.copyEmail;
      let ok = false;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(email);
          ok = true;
        }
      } catch (error) {
        ok = false;
      }
      if (!ok) ok = fallbackCopy(email);

      copyStatus.textContent = ok
        ? "E-mail copiado para a área de transferência."
        : "Não consegui copiar. O endereço está logo acima.";
      if (label) label.textContent = ok ? "Copiado!" : "Copiar e-mail";

      clearTimeout(timer);
      timer = setTimeout(() => {
        copyStatus.textContent = "";
        if (label) label.textContent = "Copiar e-mail";
      }, 3500);
    });
  }

  /* Horário do Recife e ano no rodapé */
  const clocks = document.querySelectorAll("[data-clock]");
  let formatter;
  try {
    formatter = new Intl.DateTimeFormat("pt-BR", {
      timeZone: "America/Recife",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    formatter.format(new Date());
  } catch (error) {
    formatter = new Intl.DateTimeFormat("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
  }

  const tickClock = () => {
    const time = formatter.format(new Date());
    clocks.forEach((clock) => {
      clock.textContent = time;
    });
  };
  tickClock();
  window.setInterval(tickClock, 30000);

  document.querySelectorAll("[data-year]").forEach((year) => {
    year.textContent = String(new Date().getFullYear());
  });
})();
