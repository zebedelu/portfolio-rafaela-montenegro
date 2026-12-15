/* Rafaela Montenegro — interações do portfólio */

(() => {
  "use strict";

  const doc = document.documentElement;

  /* Cabeçalho: linha aparece depois do primeiro rolar ---------------------- */
  const head = document.getElementById("site-head");
  if (head) {
    const onScroll = () => head.classList.toggle("is-scrolled", window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* Revelação de blocos ao rolar ------------------------------------------- */
  const revealEls = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.06 }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-in"));
  }

  /* Link ativo no menu ------------------------------------------------------ */
  const navLinks = [...document.querySelectorAll(".site-nav a")];
  const navSections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && navSections.length) {
    const navIo = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((link) => {
            const target = "#" + entry.target.id;
            if (link.getAttribute("href") === target) {
              link.setAttribute("aria-current", "true");
            } else {
              link.removeAttribute("aria-current");
            }
          });
        });
      },
      { rootMargin: "-42% 0px -52% 0px" }
    );
    navSections.forEach((section) => navIo.observe(section));

    const clearNav = () => {
      if (window.scrollY > window.innerHeight * 0.4) return;
      navLinks.forEach((link) => link.removeAttribute("aria-current"));
    };
    window.addEventListener("scroll", clearNav, { passive: true });
  }

  /* Banho de cor: cada projeto tinge a seção ao passar o mouse ------------ */
  const work = document.querySelector(".work");
  if (work) {
    document.querySelectorAll(".proj").forEach((proj) => {
      const accent = proj.style.getPropertyValue("--accent").trim();
      if (!accent) return;
      const tint = () => work.style.setProperty("--live", accent);
      const clear = () => work.style.removeProperty("--live");

      proj.addEventListener("pointerenter", (event) => {
        if (event.pointerType === "mouse") tint();
      });
      proj.addEventListener("pointerleave", (event) => {
        if (event.pointerType === "mouse") clear();
      });
      proj.addEventListener("focusin", tint);
      proj.addEventListener("focusout", (event) => {
        if (!proj.contains(event.relatedTarget)) clear();
      });
    });
  }

  /* Relógio do Recife ------------------------------------------------------- */
  const clock = document.getElementById("relogio");
  if (clock) {
    const formatter = new Intl.DateTimeFormat("pt-BR", {
      timeZone: "America/Recife",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    });
    const tick = () => {
      clock.textContent = formatter.format(new Date());
    };
    tick();
    window.setInterval(tick, 15000);
  }

  /* Fichas dos projetos ----------------------------------------------------- */
  const PROJECTS = {
    farol: {
      num: "01",
      title: "Farol",
      kind: "Identidade digital + site",
      client: "Centro cultural · Recife",
      year: "2025",
      accent: "#EC5A2C",
      accentInk: "#A8330E",
      bandInk: "#121B17",
      img: "assets/img/farol.jpg",
      alt: "Ilustração do farol iluminando o mar à noite, em laranja e verde-escuro.",
      lead: "Um centro cultural à beira-mar que guarda 40 anos de audiovisual pernambucano. O site novo abre pelo acervo, e o feixe do farol virou o sistema gráfico da identidade.",
      meta: [
        ["Ano", "2025"],
        ["Papel", "Direção de arte, design de interface e front-end"],
        ["Site", "farol.org.br"],
      ],
      pedido:
        "O Farol tinha acervo, programação e residências espalhados em três sistemas diferentes, dois deles fora do ar. A equipe precisava de um lugar só, que funcionasse no celular e aguentasse o volume de vídeo do acervo.",
      fiz:
        "Comecei pelo acervo: 40 anos de material, muito dele sem ficha técnica. Desenhei uma navegação por tempo, lugar e pessoa, e um leitor de vídeo que abre rápido em conexão ruim. O feixe de luz recorta fotos, marca a programação e indica onde a pessoa está no site. Identidade, telas e front-end saíram juntos, sem repasse.",
      mudou:
        "A equipe publica programação e acervo sozinha desde o lançamento. As inscrições para residência, que eram em papel, passaram para o site já na primeira chamada.",
      pull: "“O feixe funciona como bússola: mostra onde a pessoa está dentro de 40 anos de acervo.”",
    },
    "mercado-sul": {
      num: "02",
      title: "Mercado Sul",
      kind: "Produto digital",
      client: "Mercado de produtores · Recife",
      year: "2024",
      accent: "#23513F",
      accentInk: "#23513F",
      bandInk: "#EFE8DA",
      img: "assets/img/mercado-sul.jpg",
      alt: "Ilustração de barracas de feira com toldos listrados, frutas e uma balança pendurada.",
      lead: "As bancas do Mercado Sul vendiam por WhatsApp e caderno. A plataforma levou catálogo, reserva e estoque para o celular de quem vende — e para o de quem compra, no meio da feira.",
      meta: [
        ["Ano", "2024"],
        ["Papel", "Pesquisa, design de produto e front-end"],
        ["Site", "mercadosul.com.br"],
      ],
      pedido:
        "O mercado queria aparecer na internet sem depender de um perfil em rede social. O site precisava resolver o dia a dia: cada banca atualiza preço e quantidade entre uma venda e outra, com uma mão só.",
      fiz:
        "Passei duas semanas atrás do balcão antes de desenhar qualquer tela. O catálogo nasceu em cartões grandes, com foto, preço e um botão de reserva. No painel da banca, atualizar estoque leva dois toques e funciona no 3G do centro da cidade.",
      mudou:
        "Hoje 38 bancas usam a plataforma. A reserva virou o jeito mais comum de comprar, e a fila do sábado de manhã ficou menor.",
      pull: "“Antes de desenhar a primeira tela, passei duas semanas atrás do balcão.”",
    },
    "atelie-aurora": {
      num: "03",
      title: "Ateliê Aurora",
      kind: "Identidade + loja online",
      client: "Ateliê de gravura · Recife",
      year: "2024",
      accent: "#2B4A9E",
      accentInk: "#2B4A9E",
      bandInk: "#EFE8DA",
      img: "assets/img/atelie-aurora.jpg",
      alt: "Ilustração de uma mão puxando o rodo sobre a tela de serigrafia, com o sol na janela.",
      lead: "Gravura tem tiragem, número de cópia e data. A loja do Ateliê Aurora mostra essas informações como parte da obra, em vez de escondê-las num rodapé.",
      meta: [
        ["Ano", "2024"],
        ["Papel", "Identidade visual, design de interface e front-end"],
        ["Site", "atelieaurora.com.br"],
      ],
      pedido:
        "O ateliê vendia por mensagem direta e perdia o rastro de cada tiragem. Faltava uma loja que aguentasse gravura original, papelaria e encomenda corporativa no mesmo lugar.",
      fiz:
        "A identidade saiu das marcas de registro da prensa: cruzinhas de corte, numeração e carimbo. Na loja, cada obra tem ficha com tiragem, número da cópia, tinta e papel. O checkout tem três passos, e a papelaria virou uma linha separada, com pedido por quantidade.",
      mudou:
        "As vendas para fora do Recife passaram de um terço para mais da metade do faturamento. O ateliê abriu uma linha de papelaria corporativa com o material da loja.",
      pull: "“Na ficha da gravura, o número da cópia vem antes do botão de comprar.”",
    },
  };

  const ORDER = ["farol", "mercado-sul", "atelie-aurora"];

  const dialog = document.getElementById("ficha");
  const scrollBox = document.getElementById("ficha-scroll");
  const numLabel = document.getElementById("ficha-num");
  const closeBtn = document.getElementById("ficha-close");
  if (!dialog || !scrollBox) return;

  let lastTrigger = null;
  let currentId = null;

  const escapeHtml = (value) =>
    String(value).replace(/[&<>"']/g, (char) => {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char];
    });

  const fichaTemplate = (project) => {
    const metaItems = project.meta
      .map(
        ([label, value]) =>
          `<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd></div>`
      )
      .join("");

    const blocks = [
      ["O pedido", project.pedido],
      ["O que fiz", project.fiz],
      ["O que mudou", project.mudou],
    ]
      .map(
        ([label, text]) =>
          `<section class="case-block"><h3>${escapeHtml(label)}</h3><p>${escapeHtml(
            text
          )}</p></section>`
      )
      .join("");

    return `
      <article class="case">
        <header class="case-head">
          <p class="case-kind">${escapeHtml(project.kind)}</p>
          <h2 class="case-title" id="ficha-title">${escapeHtml(project.title)}</h2>
          <p class="case-client">${escapeHtml(project.client)} · ${escapeHtml(project.year)}</p>
        </header>
        <p class="case-lead">${escapeHtml(project.lead)}</p>
        <dl class="case-meta">${metaItems}</dl>
        <figure class="case-media">
          <img src="${escapeHtml(project.img)}" alt="${escapeHtml(project.alt)}" loading="eager">
        </figure>
        <div class="case-blocks">${blocks}</div>
        <p class="case-pull">${escapeHtml(project.pull)}</p>
        <footer class="case-foot">
          <button class="case-next" type="button" id="ficha-next">
            <span class="case-next-label">Próxima ficha</span>
            <span class="case-next-title">${escapeHtml(nextOf(currentId).title)} →</span>
          </button>
        </footer>
      </article>
    `;
  };

  const nextOf = (id) => {
    const index = ORDER.indexOf(id);
    return PROJECTS[ORDER[(index + 1) % ORDER.length]];
  };

  const renderFicha = (id) => {
    const project = PROJECTS[id];
    if (!project) return;
    currentId = id;

    scrollBox.style.setProperty("--accent", project.accent);
    scrollBox.style.setProperty("--accent-ink", project.accentInk);
    scrollBox.style.setProperty("--band-ink", project.bandInk);

    numLabel.textContent = `Ficha ${project.num}`;
    scrollBox.innerHTML = fichaTemplate(project);
    scrollBox.scrollTop = 0;

    const nextButton = document.getElementById("ficha-next");
    if (nextButton) {
      nextButton.addEventListener("click", () => {
        const nextIndex = (ORDER.indexOf(id) + 1) % ORDER.length;
        renderFicha(ORDER[nextIndex]);
        closeBtn.focus({ preventScroll: true });
      });
    }
  };

  const openFicha = (id, trigger) => {
    if (!PROJECTS[id]) return;
    lastTrigger = trigger || document.activeElement;
    renderFicha(id);

    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
    doc.classList.add("ficha-aberta");
    closeBtn.focus({ preventScroll: true });
  };

  const closeFicha = () => {
    if (dialog.open) {
      dialog.close();
    } else {
      dialog.removeAttribute("open");
      doc.classList.remove("ficha-aberta");
    }
  };

  document.querySelectorAll("[data-open]").forEach((button) => {
    button.addEventListener("click", () => openFicha(button.dataset.open, button));
  });

  if (closeBtn) closeBtn.addEventListener("click", closeFicha);

  dialog.addEventListener("close", () => {
    doc.classList.remove("ficha-aberta");
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus({ preventScroll: true });
    }
  });

  dialog.addEventListener("click", (event) => {
    const rect = dialog.getBoundingClientRect();
    const inside =
      event.clientX >= rect.left &&
      event.clientX <= rect.right &&
      event.clientY >= rect.top &&
      event.clientY <= rect.bottom;
    if (!inside) closeFicha();
  });

  /* Se o JS carregar depois da primeira pintura, nada fica escondido ------ */
  window.addEventListener("load", () => {
    revealEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.9) el.classList.add("is-in");
    });
  });
})();
