/* ============================================================
   Parede de azulejo — motor de painéis
   1. letras de azulejo   2. campos   3. mesa de prova
   4. entrada em cena     5. relógio e cópia
   ============================================================ */

(() => {
  "use strict";

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  /* ── 1. letras de azulejo ──────────────────────────────── */

  const G = {
    A: ["01110", "10001", "10001", "11111", "10001", "10001", "10001"],
    B: ["11110", "10001", "10001", "11110", "10001", "10001", "11110"],
    C: ["01110", "10001", "10000", "10000", "10000", "10001", "01110"],
    D: ["11110", "10001", "10001", "10001", "10001", "10001", "11110"],
    E: ["11111", "10000", "10000", "11110", "10000", "10000", "11111"],
    F: ["11111", "10000", "10000", "11110", "10000", "10000", "10000"],
    G: ["01110", "10001", "10000", "10111", "10001", "10001", "01111"],
    H: ["10001", "10001", "10001", "11111", "10001", "10001", "10001"],
    I: ["11111", "00100", "00100", "00100", "00100", "00100", "11111"],
    J: ["00111", "00010", "00010", "00010", "00010", "10010", "01100"],
    K: ["10001", "10010", "10100", "11000", "10100", "10010", "10001"],
    L: ["10000", "10000", "10000", "10000", "10000", "10000", "11111"],
    M: ["10001", "11011", "10101", "10101", "10001", "10001", "10001"],
    N: ["10001", "11001", "10101", "10011", "10001", "10001", "10001"],
    O: ["01110", "10001", "10001", "10001", "10001", "10001", "01110"],
    P: ["11110", "10001", "10001", "11110", "10000", "10000", "10000"],
    Q: ["01110", "10001", "10001", "10001", "10101", "10010", "01101"],
    R: ["11110", "10001", "10001", "11110", "10100", "10010", "10001"],
    S: ["01111", "10000", "10000", "01110", "00001", "00001", "11110"],
    T: ["11111", "00100", "00100", "00100", "00100", "00100", "00100"],
    U: ["10001", "10001", "10001", "10001", "10001", "10001", "01110"],
    V: ["10001", "10001", "10001", "10001", "10001", "01010", "00100"],
    W: ["10001", "10001", "10001", "10101", "10101", "11011", "10001"],
    X: ["10001", "10001", "01010", "00100", "01010", "10001", "10001"],
    Y: ["10001", "10001", "01010", "00100", "00100", "00100", "00100"],
    Z: ["11111", "00001", "00010", "00100", "01000", "10000", "11111"],
    ".": ["00000", "00000", "00000", "00000", "00000", "00110", "00110"],
  };

  // acento na linha de cima (circunflexo)
  const ACCENT = { "Ê": ["01010"], "Â": ["01010"], "Ô": ["01010"] };
  const BASE = { "Ê": "E", "Â": "A", "Ô": "O", "Á": "A", "É": "E", "Í": "I", "Ó": "O", "Ú": "U", "Ç": "C" };

  function hash(x, y) {
    let h = (x * 374761393 + y * 668265263) | 0;
    h = (h ^ (h >>> 13)) * 1274126177;
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
  }

  function glaze(base, x, y, amount = 3.4) {
    const v = (hash(x, y) - 0.5) * amount;
    return shade(base, v);
  }

  function shade(hex, percent) {
    const n = parseInt(hex.slice(1), 16);
    let r = (n >> 16) & 255;
    let g = (n >> 8) & 255;
    let b = n & 255;
    const t = percent < 0 ? 0 : 255;
    const p = Math.abs(percent) / 100;
    r = Math.round((t - r) * p + r);
    g = Math.round((t - g) * p + g);
    b = Math.round((t - b) * p + b);
    return `rgb(${r} ${g} ${b})`;
  }

  function glyphFor(letter) {
    const base = BASE[letter] || letter;
    const rows = G[base];
    if (!rows) return null;
    const accent = ACCENT[letter];
    return { rows, accent };
  }

  const TILE_INKS = {
    chalk: { base: "#ecedE5", accent: "#d9a02b" },
    ink: { base: "#101c2e", accent: "#b8452a" },
    plum: { base: "#4a2530", accent: "#d9a02b" },
  };

  function buildWord(el) {
    const text = el.dataset.tiles;
    if (!text) return;

    const palette = TILE_INKS[el.dataset.tileInk] || TILE_INKS.chalk;

    const isSmall = window.matchMedia("(max-width: 860px)").matches;
    const mobileText = el.dataset.tilesMobile;
    const label = isSmall && mobileText ? mobileText : text;

    const maxCols = Number(el.dataset.lineCols || 60);
    const words = label.toUpperCase().split(/\s+/).filter(Boolean);

    // layout: quebra em linhas que caibam em maxCols
    const lines = [];
    let line = [];
    let width = 0;
    for (const word of words) {
      const w = word.length * 5 + (word.length - 1);
      if (line.length && width + 3 + w > maxCols) {
        lines.push({ words: line, cols: width });
        line = [];
        width = 0;
      }
      width += (line.length ? 3 : 0) + w;
      line.push(word);
    }
    if (line.length) lines.push({ words: line, cols: width });

    const cols = Math.max(...lines.map((l) => l.cols));
    const gapRows = 2;

    let grid = el.querySelector(".tgrid");
    if (!grid) {
      grid = document.createElement("div");
      grid.className = "tgrid";
      el.appendChild(grid);
    }
    grid.textContent = "";
    grid.style.setProperty("--cols", cols);

    let rowCursor = 0;
    const frag = document.createDocumentFragment();

    lines.forEach((ln) => {
      let x = 0;
      ln.words.forEach((word, wi) => {
        if (wi > 0) x += 3;
        for (const letter of word) {
          const g = glyphFor(letter);
          if (!g) { x += 6; continue; }
          for (let r = 0; r < 7; r++) {
            const bits = g.rows[r];
            for (let c = 0; c < 5; c++) {
              if (bits[c] !== "1") continue;
              const cell = document.createElement("i");
              const h = hash(x + c + 7, rowCursor + r + 3);
              cell.style.setProperty("--c", h > 0.988 ? palette.accent : glaze(palette.base, x + c, rowCursor + r, 6));
              cell.style.gridArea = `${rowCursor + r + 2} / ${x + c + 1}`;
              cell.style.setProperty("--d", reduce.matches ? "0ms" : `${Math.min(900, (x + c) * 13)}ms`);
              frag.appendChild(cell);
            }
          }
          if (g.accent) {
            g.accent[0].split("").forEach((bit, i) => {
              if (bit !== "1") return;
              const cell = document.createElement("i");
              cell.style.setProperty("--c", glaze(palette.base, x + i, rowCursor, 5));
              cell.style.gridArea = `${rowCursor + 1} / ${x + i + 1}`;
              cell.style.setProperty("--d", `${Math.min(900, (x + i) * 13)}ms`);
              frag.appendChild(cell);
            });
          }
          x += 6;
        }
      });
      rowCursor += 8 + gapRows;
    });

    grid.appendChild(frag);

    // tamanho do azulejo a partir da largura disponível (e da altura, na parede inicial)
    const gapRatio = 0.085;
    const maxTile = Number(el.dataset.maxTile || 30);
    const totalRows = rowCursor - gapRows;
    const hero = el.closest(".hero");

    const apply = (tile) => {
      const gap = Math.max(0.5, tile * gapRatio);
      grid.style.setProperty("--tile-x", `${Math.max(3, tile)}px`);
      grid.style.setProperty("--grout-w", `${gap}px`);

      // a parede de fundo segue a mesma junta dos azulejos
      if (hero) {
        const gr = grid.getBoundingClientRect();
        const hr = hero.getBoundingClientRect();
        hero.style.setProperty("--period", `${tile + gap}px`);
        hero.style.setProperty("--ox", `${gr.left - hr.left + tile}px`);
        hero.style.setProperty("--oy", `${gr.top - hr.top + tile}px`);
      }
    };

    const fit = () => {
      const w = el.clientWidth;
      if (!w) return;
      const widthTile = Math.min(maxTile, w / (cols + (cols - 1) * gapRatio));
      let tile = widthTile;

      if (hero && !isSmall) {
        apply(widthTile);
        const overflow = hero.scrollHeight - window.innerHeight;
        if (overflow > 2) {
          const chrome = hero.scrollHeight - el.offsetHeight;
          const room = Math.max(160, window.innerHeight - chrome - 6);
          const heightTile = room / (totalRows * (1 + gapRatio));
          tile = Math.max(widthTile * 0.7, Math.min(widthTile, heightTile));
        }
      }
      apply(tile);
    };
    fit();

    if (el._fit !== fit) {
      el._fit = fit;
      if (!el._obs) {
        el._obs = new ResizeObserver(() => fit());
        el._obs.observe(el);
      }
    }
  }

  /* ── 2. campos de azulejo ──────────────────────────────── */

  const INKS = {
    cobalt: "#22459b",
    ochre: "#d9a02b",
    rust: "#b8452a",
    clay: "#c08a6e",
    plum: "#4a2530",
    cal: "#f2f0e7",
  };

  const MOTIFS = {
    beam(c, r, cols, rows) {
      const d = (((c - Math.floor(r * 0.95)) % 9) + 9) % 9;
      return d < 3 ? 1 : 0;
    },
    awning(c, r, cols) {
      const m = c % 11;
      return m < 3 || m === 7 ? 1 : 0;
    },
    rings(c, r, cols, rows) {
      const d = Math.hypot((c - (cols - 1) / 2) * 0.94, (r - (rows - 1) / 2) * 1.16);
      return Math.floor(d / 2.3) % 3 === 0 ? 1 : 0;
    },
    check(c, r) {
      return (Math.floor(c / 2) + Math.floor(r / 2)) % 2 ? 1 : 0;
    },
  };

  // cada painel é uma encomenda: chão, tinta principal, tinta secundária
  const FIELDS = {
    farol: { motif: "beam", ground: "#14274e", a: "#d9a02b", b: "#ecedE5", tile: 21, stars: 260 },
    mercado: { motif: "awning", ground: "#ecedE5", a: "#b8452a", b: "#16306b", tile: 21, base: true },
    atelie: { motif: "rings", ground: "#c08a6e", a: "#f2f0e7", b: "#4a2530", tile: 21, edge: true },
    "farol-frieze": { motif: "beam", ground: "#14274e", a: "#d9a02b", b: "#ecedE5", tile: 14 },
    "mercado-frieze": { motif: "awning", ground: "#ecedE5", a: "#b8452a", b: "#16306b", tile: 14 },
    "atelie-frieze": { motif: "rings", ground: "#c08a6e", a: "#f2f0e7", b: "#4a2530", tile: 14 },
  };

  function paintField(host, conf, cols, rows) {
    const frag = document.createDocumentFragment();
    const paint = MOTIFS[conf.motif];
    const baseRow = Math.floor(rows * 0.9);

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const v = paint(c, r, cols, rows);
        let colour;

        if (conf.base && r >= baseRow) {
          colour = conf.b;
        } else if (conf.edge && c < Math.max(2, cols * 0.07)) {
          colour = conf.b;
        } else {
          colour = v === 1 ? conf.a : conf.ground;
        }

        if (conf.stars && hash(c, r) > 1 - 1 / conf.stars) colour = conf.b;

        const cell = document.createElement("i");
        cell.style.setProperty("--c", glaze(colour, c, r, 4.5));
        cell.style.setProperty(
          "--d",
          reduce.matches ? "0ms" : `${Math.min(1000, c * 11 + r * 7)}ms`
        );
        frag.appendChild(cell);
      }
    }
    host.replaceChildren(frag);
  }

  function buildField(host, key, forced) {
    const conf = Object.assign({}, FIELDS[key] || {}, forced || {});
    if (!conf.motif) return;

    let field = host.querySelector(".field");
    if (!field) {
      field = document.createElement("div");
      field.className = "field";
      host.appendChild(field);
    }

    const rect = host.getBoundingClientRect();
    const w = rect.width || 400;
    const h = rect.height || 300;
    const tile = conf.tile || 26;
    const cols = Math.max(6, Math.round(w / tile));
    const rows = Math.max(4, Math.round(h / tile));

    field.style.setProperty("--cols", cols);
    field.style.setProperty("--row", `${h / rows}px`);
    field.style.setProperty("--grout-w", `${tile * 0.08}px`);

    paintField(field, conf, cols, rows);
    field._key = `${key}:${Math.round(w)}x${Math.round(h)}`;
    field.dataset.fieldKey = key;
  }

  /* ── 3. mesa de prova ──────────────────────────────────── */

  const bench = { motif: "check", ink: "cobalt" };

  function updateBench(announce) {
    const host = $("#bench-field");
    if (!host) return;
    const motifLabel = { beam: "Feixe", awning: "Toldo", rings: "Anéis", check: "Xadrez" }[bench.motif];
    const inkLabel = { cobalt: "Cobalto", ochre: "Ocre", rust: "Ferrugem", clay: "Barro", plum: "Ameixa", cal: "Cal" }[bench.ink];

    buildField(host, "bench", {
      motif: bench.motif,
      ground: "#f2f0e7",
      a: INKS[bench.ink],
      b: INKS[bench.ink],
      tile: 30,
      band: false,
      edge: false,
      stars: 0,
    });

    const field = host.querySelector(".field");
    if (field) field.classList.add("is-laid");

    if (announce) {
      const status = $("#bench-status");
      if (status) status.textContent = `${motifLabel}, ${inkLabel.toLowerCase()} e cal.`;
    }
  }

  function wireChoice(group, onPick) {
    const row = $(`[data-mixer="${group}"]`);
    if (!row) return;
    const buttons = $$("button", row);

    const pick = (btn) => {
      buttons.forEach((b) => {
        const on = b === btn;
        b.classList.toggle("is-on", on);
        b.setAttribute("aria-checked", String(on));
        b.tabIndex = on ? 0 : -1;
      });
      onPick(btn.dataset.value);
    };

    buttons.forEach((btn, i) => {
      btn.tabIndex = btn.classList.contains("is-on") ? 0 : -1;
      btn.addEventListener("click", () => pick(btn));
      btn.addEventListener("keydown", (e) => {
        const dir = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1
          : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
        if (!dir) return;
        e.preventDefault();
        const next = buttons[(i + dir + buttons.length) % buttons.length];
        next.focus();
        pick(next);
      });
    });
  }

  /* ── 4. entrada em cena ────────────────────────────────── */

  function watchIn() {
    const targets = $$(".field, .tgrid");
    if (reduce.matches) {
      targets.forEach((t) => t.classList.add("is-laid"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-laid");
          io.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -5% 0px", threshold: 0.04 }
    );
    targets.forEach((t) => {
      const r = t.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.96 && r.bottom > 0) {
        t.classList.add("is-laid");
      } else {
        io.observe(t);
      }
    });
  }

  /* ── 5. relógio e cópia ────────────────────────────────── */

  function startClock() {
    const el = $("#clock");
    if (!el) return;
    const fmt = new Intl.DateTimeFormat("pt-BR", {
      timeZone: "America/Recife",
      hour: "2-digit",
      minute: "2-digit",
    });
    const tick = () => {
      el.textContent = `${fmt.format(new Date())} · Recife`;
    };
    tick();
    setInterval(tick, 30000);
  }

  function wireCopy() {
    const btn = $("#copy-mail");
    if (!btn) return;
    const label = $("#copy-label");
    let timer;
    btn.addEventListener("click", async () => {
      const addr = btn.dataset.addr;
      try {
        await navigator.clipboard.writeText(addr);
      } catch {
        const box = document.createElement("textarea");
        box.value = addr;
        box.setAttribute("readonly", "");
        box.style.position = "fixed";
        box.style.opacity = "0";
        document.body.appendChild(box);
        box.select();
        document.execCommand("copy");
        box.remove();
      }
      label.textContent = "Copiado";
      clearTimeout(timer);
      timer = setTimeout(() => { label.textContent = "Copiar e-mail"; }, 2200);
    });
  }

  /* ── arranque ──────────────────────────────────────────── */

  function buildAllFields() {
    $$("[data-field]").forEach((host) => buildField(host, host.dataset.field));
  }

  function init() {
    $$(".tileword[data-tiles]").forEach(buildWord);
    buildAllFields();
    updateBench(false);
    watchIn();
    startClock();
    wireCopy();

    wireChoice("motif", (v) => { bench.motif = v; updateBench(true); });
    wireChoice("ink", (v) => { bench.ink = v; updateBench(true); });

    const shuffle = $("#shuffle");
    if (shuffle) {
      shuffle.addEventListener("click", () => {
        const motifs = Object.keys(MOTIFS);
        const inks = Object.keys(INKS);
        bench.motif = motifs[Math.floor(Math.random() * motifs.length)];
        bench.ink = inks[Math.floor(Math.random() * inks.length)];
        $$('[data-mixer="motif"] button').forEach((b) => {
          const on = b.dataset.value === bench.motif;
          b.classList.toggle("is-on", on);
          b.setAttribute("aria-checked", String(on));
          b.tabIndex = on ? 0 : -1;
        });
        $$('[data-mixer="ink"] button').forEach((b) => {
          const on = b.dataset.value === bench.ink;
          b.classList.toggle("is-on", on);
          b.setAttribute("aria-checked", String(on));
          b.tabIndex = on ? 0 : -1;
        });
        updateBench(true);
      });
    }

    let lastW = window.innerWidth;
    let lastMobile = window.matchMedia("(max-width: 860px)").matches;
    let raf;
    const relayout = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const mobile = window.matchMedia("(max-width: 860px)").matches;
        if (mobile !== lastMobile) {
          lastMobile = mobile;
          $$(".tileword[data-tiles]").forEach((el) => { el._obs = null; buildWord(el); });
          $$(".tgrid").forEach((g) => g.classList.add("is-laid"));
        }
        lastW = window.innerWidth;
        buildAllFields();
        updateBench(false);
        $$(".field").forEach((f) => f.classList.add("is-laid"));
      });
    };

    let t;
    window.addEventListener("resize", () => {
      clearTimeout(t);
      t = setTimeout(relayout, 180);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
