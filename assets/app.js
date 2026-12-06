/* love_kb SPA — клиентский рендер вики + поиск. Данные: ./data/pages.json */
(() => {
  "use strict";

  const state = { pages: [], bySlug: new Map(), categories: [], mini: null };
  const el = (id) => document.getElementById(id);
  const main = el("main");
  const sidebar = el("sidebar");
  const searchInput = el("search");
  const resultsBox = el("results");

  // ── тема ───────────────────────────────────────────────────────────────────
  const applyTheme = (t) => {
    if (t) document.documentElement.setAttribute("data-theme", t);
    else document.documentElement.removeAttribute("data-theme");
  };
  applyTheme(localStorage.getItem("theme"));
  el("theme-toggle").addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme");
    const isDark = cur ? cur === "dark"
      : window.matchMedia("(prefers-color-scheme: dark)").matches;
    const next = isDark ? "light" : "dark";
    localStorage.setItem("theme", next);
    applyTheme(next);
  });

  // мобильное меню
  const menuBtn = document.createElement("button");
  menuBtn.className = "icon-btn menu-btn";
  menuBtn.textContent = "☰";
  menuBtn.title = "Меню";
  document.querySelector(".topbar").insertBefore(menuBtn, document.querySelector(".brand"));
  menuBtn.addEventListener("click", () => sidebar.classList.toggle("open"));

  // ── утилиты ──────────────────────────────────────────────────────────────
  const escapeHtml = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  const plain = (md) => (md || "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[#>*`_|]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  const catLabel = (key) => {
    const c = state.categories.find((x) => x.key === key);
    return c ? c.label : key;
  };

  // ── загрузка данных ─────────────────────────────────────────────────────
  async function boot() {
    let data;
    try {
      const r = await fetch("./data/pages.json", { cache: "no-cache" });
      data = await r.json();
    } catch (e) {
      main.innerHTML = `<div class="inner"><p class="muted">Не удалось загрузить данные вики.</p></div>`;
      return;
    }
    state.categories = data.categories;
    state.pages = data.pages;
    state.pages.forEach((p) => state.bySlug.set(p.slug, p));

    state.mini = new MiniSearch({
      fields: ["title", "tags", "text"],
      storeFields: ["title", "category", "slug", "type"],
      searchOptions: { boost: { title: 3, tags: 2 }, prefix: true, fuzzy: 0.2 },
    });
    state.mini.addAll(state.pages.map((p) => ({
      id: p.slug, slug: p.slug, title: p.title, tags: (p.tags || []).join(" "),
      text: plain(p.md), category: p.category, type: p.type,
    })));

    if (window.marked) marked.setOptions({ gfm: true, breaks: false });
    buildSidebar();
    window.addEventListener("hashchange", route);
    route();
  }

  // ── сайдбар ────────────────────────────────────────────────────────────
  function buildSidebar() {
    const frag = document.createDocumentFragment();
    for (const cat of state.categories) {
      const pages = state.pages
        .filter((p) => p.category === cat.key)
        .sort((a, b) => a.title.localeCompare(b.title, "ru"));
      const group = document.createElement("div");
      group.className = "nav-group";
      const head = document.createElement("button");
      head.className = "nav-head";
      head.innerHTML = `<span>${cat.label}</span><span class="count">${pages.length}</span>`;
      const list = document.createElement("ul");
      list.className = "nav-list";
      for (const p of pages) {
        const li = document.createElement("li");
        li.innerHTML = `<a href="#/p/${encodeURIComponent(p.slug)}" data-slug="${escapeHtml(p.slug)}">${escapeHtml(p.title)}</a>`;
        list.appendChild(li);
      }
      head.addEventListener("click", () => list.classList.toggle("collapsed-hidden"));
      group.append(head, list);
      frag.appendChild(group);
    }
    sidebar.replaceChildren(frag);
  }

  function setActiveNav(slug) {
    sidebar.querySelectorAll("a.active").forEach((a) => a.classList.remove("active"));
    if (!slug) return;
    const a = sidebar.querySelector(`a[data-slug="${CSS.escape(slug)}"]`);
    if (a) { a.classList.add("active"); a.scrollIntoView({ block: "nearest" }); }
  }

  // ── роутер ─────────────────────────────────────────────────────────────
  function route() {
    sidebar.classList.remove("open");
    hideResults();
    const hash = decodeURIComponent(location.hash || "");
    const m = hash.match(/^#\/p\/(.+)$/);
    if (m) renderPage(m[1]);
    else if (hash === "#/all") renderAll();
    else renderHome();
    window.scrollTo(0, 0);
  }

  function renderHome() {
    setActiveNav(null);
    const cards = state.categories.map((cat) => {
      const pages = state.pages
        .filter((p) => p.category === cat.key)
        .sort((a, b) => a.title.localeCompare(b.title, "ru"));
      const show = cat.key === "topics" ? pages : pages.slice(0, 12);
      const items = show.map((p) =>
        `<li><a href="#/p/${encodeURIComponent(p.slug)}">${escapeHtml(p.title)}</a></li>`).join("");
      const more = pages.length > show.length
        ? `<div class="more"><a href="#/all">…ещё ${pages.length - show.length} →</a></div>` : "";
      return `<div class="home-card">
        <h3>${cat.label}</h3>
        <div class="c-count">${pages.length} стр.</div>
        <ul>${items}</ul>${more}</div>`;
    }).join("");

    const total = state.pages.length;
    main.innerHTML = `<div class="inner">
      <div class="hero">
        <h1>❤ Что наука знает о любви</h1>
        <p>Персональная вики по паттерну incremental-вики: природа привязанности (Харлоу),
        теория привязанности (Боулби, Эйнсворт), привязанность у взрослых, нейробиология
        и психология любви. Популярные пересказы сверены с первичной литературой.
        Связи между страницами — через <span class="muted">[[вики-ссылки]]</span>.
        Начни с поиска вверху, открой <a href="#/all">полный каталог (${total} стр.)</a> или выбери раздел.</p>
      </div>
      <div class="home-grid">${cards}</div>
    </div>`;
  }

  function renderAll() {
    setActiveNav(null);
    const blocks = state.categories.map((cat) => {
      const pages = state.pages
        .filter((p) => p.category === cat.key)
        .sort((a, b) => a.title.localeCompare(b.title, "ru"));
      const items = pages.map((p) =>
        `<li><a href="#/p/${encodeURIComponent(p.slug)}">${escapeHtml(p.title)}</a>` +
        `${p.type ? ` <span class="muted">· ${escapeHtml(p.type)}</span>` : ""}</li>`).join("");
      return `<section class="all-cat">
        <h2>${cat.label} <span class="c-count">(${pages.length})</span></h2>
        <ul class="all-list">${items}</ul></section>`;
    }).join("");

    main.innerHTML = `<div class="inner">
      <div class="crumb"><a href="#/">Главная</a> / Полный каталог</div>
      <h1>Полный каталог (${state.pages.length} стр.)</h1>
      <p class="muted">Все страницы вики по категориям. Для поиска используй строку вверху или <kbd>/</kbd>.</p>
      ${blocks}
    </div>`;
  }

  function renderPage(slug) {
    const p = state.bySlug.get(slug);
    if (!p) {
      main.innerHTML = `<div class="inner"><p class="muted">Страница «${escapeHtml(slug)}» не найдена.</p>
        <p><a href="#/">← на главную</a></p></div>`;
      setActiveNav(null);
      return;
    }
    setActiveNav(slug);
    const tags = (p.tags || []).map((t) => `<span class="pill">${escapeHtml(t)}</span>`).join("");
    const typePill = p.type ? `<span class="pill type">${escapeHtml(p.type)}</span>` : "";
    const body = window.marked ? marked.parse(p.md) : `<pre>${escapeHtml(p.md)}</pre>`;
    const bl = (p.backlinks || []).length
      ? `<div class="backlinks"><h4>Ссылаются сюда (${p.backlinks.length})</h4><ul>${
          p.backlinks.map((b) => `<li><a href="#/p/${encodeURIComponent(b.slug)}">${escapeHtml(b.title)}</a></li>`).join("")
        }</ul></div>`
      : "";

    main.innerHTML = `<div class="inner">
      <div class="crumb"><a href="#/">Главная</a> / ${catLabel(p.category)}</div>
      <div class="page-meta">${typePill}${tags}</div>
      <article class="content">${body}</article>
      ${bl}
    </div>`;

    if (p.quiz) initQuiz(main.querySelector(".content"), p.quiz);
  }

  // ── интерактивный опросник ────────────────────────────────────────────────
  // Пункты не дублируются в конфиге: берём их из отрендеренного markdown —
  // нумерованных списков под заголовками, перечисленными в quiz.sections.
  // Шкала пункта: из пометки `*(Б)*` / `*(И, R)*` в конце, иначе — из раздела;
  // обратный пункт — по букве R в пометке или по «(R)» в конце текста.
  const MARK_RE = /^\(?\s*([А-ЯA-Z])\s*(?:,\s*(R))?\s*\)?$/i;

  function initQuiz(root, spec) {
    if (!root) return;
    const store = `love_kb.quiz.${spec.id}`;
    const saved = readJSON(store) || {};
    const sections = [];

    (spec.sections || []).forEach((sec, si) => {
      const head = [...root.querySelectorAll("h2, h3, h4")]
        .find((h) => h.textContent.trim() === sec.heading);
      const list = head && nextTag(head, "OL");
      if (!list) return;
      list.classList.add("quiz-list");
      const items = [];
      [...list.children].forEach((li, ii) => {
        const em = li.querySelector(":scope > em:last-child");
        let axis = sec.axis || null, reverse = false;
        if (em && MARK_RE.test(em.textContent.trim())) {
          const m = em.textContent.trim().match(MARK_RE);
          axis = (spec.marks || {})[m[1].toUpperCase()] || axis;
          reverse = Boolean(m[2]);
          em.classList.add("q-mark");
        } else if (/\(R\)\s*$/.test(li.textContent.trim())) {
          reverse = true;
        }
        if (!axis) return;
        items.push({ axis, reverse, li });
        li.appendChild(scaleRow(spec, si, ii, saved, axis, reverse));
      });
      if (items.length) sections.push({ sec, si, items, list });
    });
    if (!sections.length) return;

    const panel = document.createElement("section");
    panel.className = "quiz-panel";
    root.appendChild(panel);

    root.addEventListener("change", (e) => {
      const inp = e.target.closest("input[type=radio][data-qs]");
      if (!inp) return;
      const key = inp.dataset.qs;
      (saved[key] = saved[key] || {})[inp.dataset.qi] = Number(inp.value);
      writeJSON(store, saved);
      render();
    });

    function render() {
      const max = (spec.scale || []).length || 7;
      const results = sections.map(({ sec, si, items }) => {
        const answers = saved[si] || {};
        const done = items.filter((_, ii) => answers[ii]).length;
        const per = {};
        items.forEach((it, ii) => {
          const v = answers[ii];
          if (!v) return;
          (per[it.axis] = per[it.axis] || []).push(it.reverse ? max + 1 - v : v);
        });
        const scores = {};
        if (done === items.length) {
          for (const axis in per) {
            const arr = per[axis];
            const sum = arr.reduce((a, b) => a + b, 0);
            scores[axis] = spec.aggregate === "mean" ? sum / arr.length : sum;
          }
        }
        return { sec, si, total: items.length, done, scores };
      });

      const complete = results.filter((r) => Object.keys(r.scores).length);
      let html = `<h2>Результат</h2>`;
      const totalDone = results.reduce((a, r) => a + r.done, 0);
      const totalAll = results.reduce((a, r) => a + r.total, 0);

      if (!complete.length) {
        html += `<p class="q-progress">Отвечено ${totalDone} из ${totalAll}. Результат появится здесь,
          когда ${results.length > 1 ? "будет заполнена хотя бы одна часть" : "будут отмечены все пункты"}.</p>`;
      } else {
        complete.forEach((r) => {
          if (results.length > 1) html += `<h3>${escapeHtml(r.sec.heading)}</h3>`;
          html += axesHtml(spec, r.scores, r.sec.bands || null);
        });
        if (spec.integral && complete.length > 1) {
          const integral = {};
          Object.keys(spec.axes).forEach((axis) => {
            const vals = complete.map((r) => r.scores[axis]).filter((v) => v != null);
            if (vals.length) integral[axis] = vals.reduce((a, b) => a + b, 0) / vals.length;
          });
          html += `<h3>Интегральный показатель <span class="q-dim">(среднее по заполненным частям: ${complete.length})</span></h3>`;
          html += axesHtml(spec, integral, spec.integral_bands || null);
        }
        if (totalDone < totalAll) {
          html += `<p class="q-progress">Отвечено ${totalDone} из ${totalAll} — незаполненные части в расчёт не вошли.</p>`;
        }
      }
      html += `<p class="q-note">Считается прямо в браузере, ответы никуда не отправляются и хранятся
        только в этом браузере. ${spec.norms ? escapeHtml(spec.norms) + " " : ""}Это не диагноз:
        привязанность — непрерывная характеристика и она меняется. Разбор трактовки — в разделе
        «Как трактовать» выше.</p>
        <p><button class="q-reset" type="button">Очистить ответы</button></p>`;
      panel.innerHTML = html;
      panel.querySelector(".q-reset").addEventListener("click", () => {
        localStorage.removeItem(store);
        for (const k in saved) delete saved[k];
        root.querySelectorAll("input[type=radio][data-qs]").forEach((i) => { i.checked = false; });
        render();
      });
    }
    render();
  }

  function axesHtml(spec, scores, bandsOverride) {
    const order = Object.keys(spec.axes);
    let html = "";
    const level = {};
    order.forEach((axis) => {
      const cfg = spec.axes[axis];
      const v = scores[axis];
      if (v == null) return;
      const bands = (bandsOverride && bandsOverride[axis]) || cfg.bands || null;
      const lvl = bands ? (v <= bands[0] ? "low" : v >= bands[1] ? "high" : "mid") : null;
      level[axis] = lvl;
      const [lo, hi] = cfg.range || [1, 7];
      const pct = Math.max(0, Math.min(100, ((v - lo) / (hi - lo)) * 100));
      const word = { low: "низкое", mid: "среднее", high: "высокое" }[lvl];
      html += `<div class="q-axis">
        <div class="q-axis-head"><b>${escapeHtml(cfg.label)}</b>
          <span class="q-score">${fmt(v)}</span>
          ${word ? `<span class="q-band q-${lvl}">${word}</span>` : `<span class="q-dim">из ${hi}</span>`}</div>
        <div class="q-bar"><span style="width:${pct.toFixed(1)}%"></span></div>
        <div class="q-scale-ends"><span>${lo}</span>${bands ? `<span class="q-dim">нормы: ${bands[0] > lo ? `низкое ≤ ${fmt(bands[0])} · ` : ""}высокое ≥ ${fmt(bands[1])}</span>` : ""}<span>${hi}</span></div>
      </div>`;
    });
    html += compositeHtml(spec, scores);
    const verdict = styleVerdict(level.anxiety, level.avoidance);
    if (verdict) html += `<p class="q-verdict">${verdict}</p>`;
    return html;
  }

  // Составной показатель вида «сумма одних шкал минус другие» (напр. общий балл IPPA).
  // Границ норм у него нет — показываем только значение и из чего оно сложено.
  function compositeHtml(spec, scores) {
    const c = spec.composite;
    if (!c) return "";
    const need = [...(c.plus || []), ...(c.minus || [])];
    if (need.some((a) => scores[a] == null)) return "";
    const sum = (list, sign) => (list || []).reduce((a, x) => a + sign * scores[x], 0);
    const v = sum(c.plus, 1) + sum(c.minus, -1);
    const bound = (list, edge) => (list || []).reduce((a, x) => a + (spec.axes[x].range || [1, 7])[edge], 0);
    const lo = bound(c.plus, 0) - bound(c.minus, 1);
    const hi = bound(c.plus, 1) - bound(c.minus, 0);
    const pct = Math.max(0, Math.min(100, ((v - lo) / (hi - lo)) * 100));
    const formula = (c.plus || []).map((a) => spec.axes[a].label).join(" + ") +
      (c.minus || []).map((a) => " − " + spec.axes[a].label).join("");
    return `<div class="q-axis">
      <div class="q-axis-head"><b>${escapeHtml(c.label)}</b>
        <span class="q-score">${fmt(v)}</span>
        <span class="q-dim">${escapeHtml(formula)}; шкала ${fmt(lo)}…${fmt(hi)}, границ норм нет</span></div>
      <div class="q-bar"><span style="width:${pct.toFixed(1)}%"></span></div>
    </div>`;
  }

  function styleVerdict(anx, avo) {
    if (!anx || !avo) return "";
    const S = {
      "low|low": ["Надёжный", "Комфортно и в близости, и в автономии: можно опереться на другого и дать опереться на себя."],
      "high|low": ["Тревожно-озабоченный (зависимый)", "Близость важна, но много страха её потерять — отсюда потребность в подтверждениях."],
      "low|high": ["Отстранённый (избегающе-отвергающий)", "Спокойно без тесных связей; поддержку просить не принято, опора — на себя."],
      "high|high": ["Тревожно-избегающий (избегающе-опасающийся)", "Близости хочется и она же пугает — отсюда «то ближе, то дальше»."],
    }[`${anx}|${avo}`];
    if (!S) return `<b>Смешанный профиль.</b> Хотя бы один показатель в среднем диапазоне — выраженного «стиля» нет, что для большинства людей норма.`;
    return `<b>${S[0]}.</b> ${S[1]}`;
  }

  function scaleRow(spec, si, ii, saved, axis, reverse) {
    const wrap = document.createElement("div");
    wrap.className = "q-scale";
    wrap.setAttribute("role", "radiogroup");
    wrap.dataset.axis = axis;
    if (reverse) wrap.dataset.rev = "1";
    const labels = spec.scale || [];
    const cur = (saved[si] || {})[ii];
    for (let v = 1; v <= (labels.length || 7); v++) {
      const lab = document.createElement("label");
      lab.className = "q-opt";
      lab.title = `${v} — ${labels[v - 1] || ""}`;
      lab.innerHTML = `<input type="radio" name="q-${si}-${ii}" value="${v}"
        data-qs="${si}" data-qi="${ii}"${cur === v ? " checked" : ""}><span>${v}</span>`;
      wrap.appendChild(lab);
    }
    return wrap;
  }

  const nextTag = (node, tag) => {
    let n = node.nextElementSibling;
    while (n && n.tagName !== tag) {
      if (/^H[1-4]$/.test(n.tagName)) return null;
      n = n.nextElementSibling;
    }
    return n;
  };
  const fmt = (v) => (Number.isInteger(v) ? String(v) : v.toFixed(2));
  const readJSON = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
  const writeJSON = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* приватный режим */ } };

  // ── поиск ──────────────────────────────────────────────────────────────
  let activeRes = -1;
  function runSearch(q) {
    q = q.trim();
    if (!q) { hideResults(); return; }
    const hits = state.mini.search(q, { prefix: true, fuzzy: 0.2 }).slice(0, 25);
    if (!hits.length) {
      resultsBox.innerHTML = `<div class="empty">Ничего не найдено по «${escapeHtml(q)}»</div>`;
      resultsBox.hidden = false; activeRes = -1; return;
    }
    resultsBox.innerHTML = hits.map((h, i) =>
      `<div class="res${i === 0 ? " active" : ""}" data-slug="${escapeHtml(h.slug)}">
        <span class="r-title">${escapeHtml(h.title)}</span>
        <span class="r-meta">${catLabel(h.category)}${h.type ? " · " + escapeHtml(h.type) : ""}</span>
      </div>`).join("");
    resultsBox.hidden = false;
    activeRes = 0;
    resultsBox.querySelectorAll(".res").forEach((node) => {
      node.addEventListener("mousedown", (e) => {
        e.preventDefault();
        go(node.dataset.slug);
      });
    });
  }
  const hideResults = () => { resultsBox.hidden = true; activeRes = -1; };
  function go(slug) {
    searchInput.value = "";
    hideResults();
    location.hash = `#/p/${encodeURIComponent(slug)}`;
  }

  searchInput.addEventListener("input", (e) => runSearch(e.target.value));
  searchInput.addEventListener("focus", (e) => { if (e.target.value) runSearch(e.target.value); });
  searchInput.addEventListener("keydown", (e) => {
    const items = [...resultsBox.querySelectorAll(".res")];
    if (e.key === "ArrowDown" && items.length) {
      e.preventDefault(); activeRes = Math.min(activeRes + 1, items.length - 1); paintActive(items);
    } else if (e.key === "ArrowUp" && items.length) {
      e.preventDefault(); activeRes = Math.max(activeRes - 1, 0); paintActive(items);
    } else if (e.key === "Enter" && items[activeRes]) {
      e.preventDefault(); go(items[activeRes].dataset.slug);
    } else if (e.key === "Escape") { hideResults(); searchInput.blur(); }
  });
  function paintActive(items) {
    items.forEach((n, i) => n.classList.toggle("active", i === activeRes));
    if (items[activeRes]) items[activeRes].scrollIntoView({ block: "nearest" });
  }
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".search-wrap")) hideResults();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "/" && document.activeElement !== searchInput) {
      e.preventDefault(); searchInput.focus();
    }
  });

  boot();
})();
