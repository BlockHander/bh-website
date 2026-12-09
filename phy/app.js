import { MODULES } from "./data/modules.js";
import { FORMULA_GROUPS } from "./data/formulas.js";
import { EXAM_QUESTIONS } from "./data/questions.js";
import { PHY_TASKS } from "./data/tasks.js";
import { LAB_META } from "./data/labs-data.js";
import { mountHeroSpecimen, mountLab } from "./labs.js";

const STORAGE_KEY = "phy_zh2_progress_v1";
const VALID_VIEWS = new Set(["tananyag", "kepletek", "kerdesek", "feladatok", "laborok"]);

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        studiedLessons: parsed.studiedLessons || {},
        socraticAnswers: parsed.socraticAnswers || {},
        questionConfidence: parsed.questionConfidence || {},
        completedTasks: parsed.completedTasks || {}
      };
    }
  } catch {}
  return { studiedLessons: {}, socraticAnswers: {}, questionConfidence: {}, completedTasks: {} };
}

let progress = loadProgress();
function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {}
}

function el(tag, props = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v === undefined || v === null) continue;
    if (k === "className") node.className = v;
    else if (k === "textContent") node.textContent = v;
    else if (k.startsWith("on") && typeof v === "function") node.addEventListener(k.slice(2).toLowerCase(), v);
    else if (k === "open" && v === "") node.setAttribute("open", "");
    else node.setAttribute(k, String(v));
  }
  const arr = Array.isArray(children) ? children : [children];
  for (const c of arr) {
    if (c === null || c === undefined) continue;
    node.append(typeof c === "string" ? document.createTextNode(c) : c);
  }
  return node;
}

function renderMathIn(elTarget) {
  if (typeof window.renderMathInElement === "function" && elTarget) {
    try {
      window.renderMathInElement(elTarget, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false }
        ],
        throwOnError: false
      });
    } catch {}
  }
}

function renderRichText(text) {
  const frag = document.createDocumentFragment();
  if (!text) return frag;
  const parts = String(text).split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  for (const part of parts) {
    if (!part) continue;
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      frag.append(el("strong", { textContent: part.slice(2, -2) }));
    } else if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      frag.append(el("code", { className: "chem-inline", textContent: part.slice(1, -1) }));
    } else {
      frag.append(document.createTextNode(part));
    }
  }
  return frag;
}

function readUrlState() {
  const sp = new URLSearchParams(window.location.search);
  const rawView = sp.get("view") || "tananyag";
  const view = VALID_VIEWS.has(rawView) ? rawView : "tananyag";
  const mod = MODULES.find((m) => m.id === sp.get("module")) || MODULES[0];
  const lessonId = mod.lessons.some((l) => l.id === sp.get("lesson")) ? sp.get("lesson") : mod.lessons[0].id;
  const labId = LAB_META.some((l) => l.id === sp.get("lab")) ? sp.get("lab") : LAB_META[0].id;
  return {
    view,
    moduleId: mod.id,
    lessonId,
    labId,
    q: sp.get("q") || "",
    emptyFlag: sp.get("state") === "empty",
    qModule: sp.get("qmod") || "all",
    tModule: sp.get("tmod") || "all",
    readerMode: sp.get("reader") === "1"
  };
}

let appState = readUrlState();
let expandedAnswers = new Set();

function syncUrl() {
  const sp = new URLSearchParams();
  if (appState.view !== "tananyag") sp.set("view", appState.view);
  if (appState.view === "tananyag") {
    if (appState.moduleId !== MODULES[0].id) sp.set("module", appState.moduleId);
    const mod = MODULES.find((m) => m.id === appState.moduleId);
    if (mod && appState.lessonId !== mod.lessons[0].id) sp.set("lesson", appState.lessonId);
  } else if (appState.view === "laborok") {
    sp.set("lab", appState.labId);
  } else if (appState.view === "kerdesek" && appState.qModule !== "all") {
    sp.set("qmod", appState.qModule);
  } else if (appState.view === "feladatok" && appState.tModule !== "all") {
    sp.set("tmod", appState.tModule);
  }
  if (appState.q.trim()) sp.set("q", appState.q.trim());
  if (appState.emptyFlag) sp.set("state", "empty");
  if (appState.readerMode) sp.set("reader", "1");
  const qs = sp.toString();
  history.replaceState(null, "", qs ? `?${qs}` : window.location.pathname);
}

function computeMastery() {
  const totalLessons = MODULES.reduce((n, m) => n + m.lessons.length, 0);
  const doneLessons = Object.values(progress.studiedLessons).filter(Boolean).length;
  const doneTasks = Object.values(progress.completedTasks).filter(Boolean).length;
  const pct = Math.round(((doneLessons + doneTasks) / (totalLessons + PHY_TASKS.length)) * 100);
  return { doneLessons, totalLessons, doneTasks, totalTasks: PHY_TASKS.length, pct };
}

function updateChrome() {
  document.body.classList.toggle("is-reader-mode", Boolean(appState.readerMode));
  const readerBar = document.getElementById("reader-bar");
  if (readerBar) readerBar.hidden = !appState.readerMode;
  const readerBtn = document.getElementById("reader-mode-btn");
  if (readerBtn) {
    readerBtn.setAttribute("aria-pressed", appState.readerMode ? "true" : "false");
    readerBtn.textContent = appState.readerMode ? "Teljes nézet" : "Olvasó mód";
  }
  const readerCrumb = document.getElementById("reader-crumb");
  const rm = MODULES.find((m) => m.id === appState.moduleId);
  const rl = rm?.lessons.find((l) => l.id === appState.lessonId);
  if (readerCrumb) {
    readerCrumb.textContent = appState.view === "tananyag" && rm && rl ? `${rm.code}. ${rm.title} · ${rl.title}` : "Csak a tartalom";
  }
  if (appState.readerMode) {
    if (appState.view === "tananyag" && rm && rl) {
      document.title = `${rl.title} — ${rm.title} · Fizika II. ZH`;
    } else if (appState.view === "kepletek") {
      document.title = "Hivatalos képletlap (képletek2) · Fizika II. ZH";
    } else if (appState.view === "kerdesek") {
      document.title = "Igaz / Hamis és elméleti kérdések · Fizika II. ZH";
    } else if (appState.view === "feladatok") {
      document.title = "Kidolgozott II. ZH számítási feladatok · Fizika II. ZH";
    }
  } else {
    document.title = "Fizikai alapismeretek II. ZH · Elektrotechnika, Optika, Félvezetők";
  }
  const hero = document.getElementById("initial-hero");
  if (hero) hero.hidden = appState.readerMode || appState.view !== "tananyag" || appState.emptyFlag || Boolean(appState.q.trim());

  document.querySelectorAll("[data-nav-view]").forEach((btn) => {
    const on = btn.dataset.navView === appState.view && !appState.emptyFlag && !appState.q.trim();
    btn.classList.toggle("is-active", on);
    if (btn.tagName === "BUTTON") btn.setAttribute("aria-current", on ? "page" : "false");
  });

  const m = computeMastery();
  const sumEl = document.getElementById("mastery-summary");
  if (sumEl) sumEl.textContent = `${m.pct}% kész`;
  const statEl = document.getElementById("hero-stat-line");
  if (statEl) statEl.textContent = `${m.doneLessons}/${m.totalLessons} lecke kész · ${m.doneTasks}/${m.totalTasks} feladat · 5 élő labor`;
}

function renderTananyagView(root) {
  const activeMod = MODULES.find((m) => m.id === appState.moduleId) || MODULES[0];
  const activeLesson = activeMod.lessons.find((l) => l.id === appState.lessonId) || activeMod.lessons[0];
  const lessonIdx = activeMod.lessons.findIndex((l) => l.id === activeLesson.id);
  const modIdx = MODULES.findIndex((m) => m.id === activeMod.id);

  const syllabus = el("section", { className: "syllabus-section reader-hide" }, [
    el("div", { className: "section-header" }, [
      el("h2", { textContent: "A II. ZH öt témaköre" }),
      el("p", { className: "section-sub", textContent: "6. héttől a 11. hétig — minden lecke a képletlap (képletek2) és az előadásdiák alapján." })
    ]),
    el("div", { className: "module-rail" }, MODULES.map((m) => {
      const done = m.lessons.filter((l) => progress.studiedLessons[l.id]).length;
      const active = m.id === activeMod.id;
      return el("button", {
        type: "button",
        className: `module-row${active ? " is-active" : ""}`,
        onClick: () => {
          appState.moduleId = m.id;
          appState.lessonId = m.lessons[0].id;
          syncUrl();
          renderApp();
          document.getElementById("lesson-reader")?.scrollIntoView({ behavior: "smooth" });
        }
      }, [
        el("span", { className: "module-code", textContent: m.code }),
        el("span", { className: "module-row-body" }, [
          el("span", { className: "module-row-title", textContent: m.title }),
          el("span", { className: "module-row-sub", textContent: m.subtitle }),
          el("span", { className: "module-row-meta" }, el("span", { textContent: `${done}/${m.lessons.length} lecke` }))
        ])
      ]);
    }))
  ]);

  const isStudied = Boolean(progress.studiedLessons[activeLesson.id]);
  const reader = el("section", { className: "module-reader", id: "lesson-reader" });
  const banner = el("div", { className: "module-banner reader-hide" }, [
    el("div", { className: "module-banner-top" }, [
      el("span", { className: "module-kicker", textContent: `${activeMod.code}. modul · ${activeMod.sourceSlides}` }),
      el("button", {
        type: "button",
        className: isStudied ? "btn-primary btn-sm" : "btn-secondary btn-sm",
        textContent: isStudied ? "Megértettem (kész)" : "Jelölés késznek",
        onClick: () => {
          progress.studiedLessons[activeLesson.id] = !isStudied;
          saveProgress();
          renderApp();
        }
      })
    ]),
    el("h2", { textContent: activeMod.title }),
    el("p", { className: "big-question", textContent: activeMod.bigQuestion }),
    el("p", { className: "causal-note", textContent: activeMod.causalLink })
  ]);

  const lessonTabs = el("div", { className: "lesson-tabs" }, activeMod.lessons.map((l, i) => {
    const on = l.id === activeLesson.id;
    return el("button", {
      type: "button",
      className: `lesson-tab${on ? " is-active" : ""}`,
      textContent: `${i + 1}. ${l.title}`,
      onClick: () => { appState.lessonId = l.id; syncUrl(); renderApp(); }
    });
  }));

  const sc = activeLesson.socraticCheck;
  const savedChoice = progress.socraticAnswers[activeLesson.id];
  const quizBox = el("div", { className: "socratic-box reader-hide" }, [
    el("h4", { textContent: "Szókratészi ellenőrző" }),
    el("p", { className: "socratic-prompt" }, renderRichText(sc.prompt)),
    el("div", { className: "quiz-options" }, sc.options.map((opt, idx) => {
      let cls = "quiz-opt";
      if (savedChoice !== undefined) {
        if (idx === sc.correctIndex) cls += " is-correct";
        else if (idx === savedChoice) cls += " is-wrong";
      }
      return el("button", {
        type: "button",
        className: cls,
        textContent: opt,
        onClick: () => {
          progress.socraticAnswers[activeLesson.id] = idx;
          if (idx === sc.correctIndex) progress.studiedLessons[activeLesson.id] = true;
          saveProgress();
          renderApp();
        }
      });
    })),
    savedChoice !== undefined ? el("p", { className: "socratic-why" }, renderRichText(sc.why)) : null
  ]);

  const labMount = el("div");
  const labBox = el("div", { className: "lab-stage reader-hide" }, [
    el("div", { className: "lab-stage-head" }, [
      el("h4", { className: "lab-stage-title", textContent: (LAB_META.find((l) => l.id === activeMod.labId) || LAB_META[0]).title }),
      el("button", { type: "button", className: "btn-secondary btn-sm", textContent: "Külön labornézet", onClick: () => { appState.view = "laborok"; appState.labId = activeMod.labId; syncUrl(); renderApp(); } })
    ]),
    labMount
  ]);

  const isReader = Boolean(appState.readerMode);
  const article = el("article", { className: "lesson-article" }, [
    el("div", { className: "lesson-head" }, [
      el(isReader ? "h1" : "h3", { textContent: activeLesson.title }),
      el("span", { className: "slide-ref", textContent: isReader ? `${activeMod.code}. ${activeMod.title} · ${activeLesson.slideRef}` : activeLesson.slideRef })
    ]),
    el("div", { className: "beat" }, [
      el("h2", { className: "beat-label" }, [el("span", { className: "beat-num", textContent: "1" }), el("span", { textContent: "Intuíció" })]),
      el("div", { className: "beat-intuition" }, el("p", {}, renderRichText(activeLesson.intuition)))
    ]),
    el("div", { className: "beat" }, [
      el("h2", { className: "beat-label" }, [el("span", { className: "beat-num", textContent: "2" }), el("span", { textContent: "Fizikai mechanizmus és képletlap-összefüggések" })]),
      el("div", { className: "beat-mechanism" }, el("p", {}, renderRichText(activeLesson.mechanism)))
    ]),
    el("div", { className: "beat" }, [
      el("h2", { className: "beat-label" }, [el("span", { className: "beat-num", textContent: "3" }), el("span", { textContent: isReader ? "Kidolgozott példák" : "Kidolgozott példák és szimulátor" })]),
      el("div", { className: "beat-lab-grid" }, [
        isReader ? null : labBox,
        el("div", { className: "examples-column" }, activeLesson.workedExamples.map((ex) =>
          el("div", { className: "worked-example" }, [
            el(isReader ? "h3" : "h4", { textContent: ex.title }),
            el("ol", {}, ex.steps.map((s) => el("li", {}, renderRichText(s))))
          ])
        ))
      ])
    ]),
    el("div", { className: "beat" }, [
      el("h2", { className: "beat-label" }, [el("span", { className: "beat-num", textContent: "4" }), el("span", { textContent: isReader ? "ZH-csapdák" : "ZH-csapdák és ellenőrző" })]),
      el("div", { className: "traps-box" }, activeLesson.examTraps.map((t) => el("p", { className: "trap-item" }, renderRichText(t)))),
      isReader ? null : quizBox
    ])
  ]);

  if (isReader) {
    reader.append(article);
    root.append(reader);
  } else {
    reader.append(banner, el("div", { className: "lesson-bar reader-hide" }, [lessonTabs]), article);
    root.append(syllabus, reader);
    mountLab(labMount, activeMod.labId);
  }
}

function renderFormulasView(root) {
  const isReader = Boolean(appState.readerMode);
  const host = isReader ? el("article", { className: "lesson-article reader-article" }) : root;
  host.append(el("div", { className: "section-header" }, [
    el(isReader ? "h1" : "h2", { textContent: "Hivatalos képletlap (képletek2) részletes magyarázattal" }),
    el("p", { className: "section-sub", textContent: "Minden egyes egyenlet fizikai jelentése, mértékegysége és tipikus ZH-használata." })
  ]));
  for (const grp of FORMULA_GROUPS) {
    const sec = el("section", { style: "margin-top:26px" }, [
      el(isReader ? "h2" : "h3", { style: "margin-bottom:12px", textContent: grp.title }),
      el("div", { className: "qa-list" }, grp.items.map((it) =>
        el(isReader ? "div" : "article", { className: "qa-item" }, [
          el(isReader ? "h3" : "h4", { style: "margin:0 0 6px;font-size:1.05rem", textContent: it.name }),
          el("div", { className: "tex-formula-block", textContent: `$$${it.formula}$$` }),
          el("p", { className: "qa-text" }, [el("strong", { textContent: "Fizikai jelentés: " }), renderRichText(it.meaning)]),
          el("p", { className: "qa-example" }, [el("strong", { textContent: "Hogyan használd a ZH-n: " }), renderRichText(it.formulaSheetUse)]),
          el("p", { className: "qa-tip" }, [el("strong", { textContent: "Mértékegységek: " }), renderRichText(it.unitCheck)])
        ])
      ))
    ]);
    host.append(sec);
  }
  if (isReader) root.append(host);
}

function renderQuestionsView(root) {
  const isReader = Boolean(appState.readerMode);
  const filtered = EXAM_QUESTIONS.filter((q) => appState.qModule === "all" || q.moduleId === appState.qModule);
  const host = isReader ? el("article", { className: "lesson-article reader-article" }) : root;
  host.append(
    el("div", { className: "section-header" }, [
      el(isReader ? "h1" : "h2", { textContent: "Igaz / Hamis és elméleti kérdések (25 tétel)" }),
      el("p", { className: "section-sub", textContent: "A 2. ZH gyakorlás és a 2024.12.05-ös ZH kérdései a képletlap alapján levezetve." })
    ]),
    isReader ? null : el("div", { className: "filter-bar reader-hide" }, [
      el("button", { type: "button", className: `lab-pill${appState.qModule === "all" ? " is-active" : ""}`, textContent: "Mind (25)", onClick: () => { appState.qModule = "all"; syncUrl(); renderApp(); } }),
      ...MODULES.map((m) => el("button", { type: "button", className: `lab-pill${appState.qModule === m.id ? " is-active" : ""}`, textContent: `${m.code}. ${m.title.split(" ")[0]}`, onClick: () => { appState.qModule = m.id; syncUrl(); renderApp(); } }))
    ]),
    el("div", { className: "qa-list" }, filtered.map((q) => {
      const open = expandedAnswers.has(q.id);
      return el(isReader ? "section" : "article", { className: "qa-item" }, [
        el("div", { className: "qa-top" }, [
          el("div", { className: "qa-meta" }, [el("span", { textContent: `#${q.index} · ${q.subtopic}` })]),
          isReader ? null : el("button", {
            type: "button",
            className: "btn-secondary btn-sm reader-hide",
            textContent: open ? "Elrejtés" : "Magyarázat",
            onClick: () => {
              if (open) expandedAnswers.delete(q.id);
              else expandedAnswers.add(q.id);
              renderApp();
            }
          })
        ]),
        el(isReader ? "h2" : "h3", { className: "qa-question", textContent: q.question }),
        (open || isReader) ? el("div", { className: "qa-answer" }, [
          el("p", { className: "qa-core" }, renderRichText(q.coreIdea)),
          el("p", { className: "qa-text" }, renderRichText(q.explanation)),
          el("p", { className: "qa-example" }, [el("strong", { textContent: "Példa: " }), renderRichText(q.example)]),
          el("p", { className: "qa-tip" }, [el("strong", { textContent: "ZH-tipp: " }), renderRichText(q.examTip)])
        ]) : null
      ]);
    }))
  );
  if (isReader) root.append(host);
}

function renderTasksView(root) {
  const isReader = Boolean(appState.readerMode);
  const filtered = PHY_TASKS.filter((t) => appState.tModule === "all" || t.moduleId === appState.tModule);
  const host = isReader ? el("article", { className: "lesson-article reader-article" }) : root;
  host.append(
    el("div", { className: "section-header" }, [
      el(isReader ? "h1" : "h2", { textContent: "Kidolgozott II. ZH számítási feladatok (12 típussorozat)" }),
      el("p", { className: "section-sub", textContent: "Minden feladat lépésről lépésre a képletek2 képletlappal." })
    ]),
    isReader ? null : el("div", { className: "filter-bar reader-hide" }, [
      el("button", { type: "button", className: `lab-pill${appState.tModule === "all" ? " is-active" : ""}`, textContent: "Összes", onClick: () => { appState.tModule = "all"; syncUrl(); renderApp(); } }),
      ...MODULES.map((m) => el("button", { type: "button", className: `lab-pill${appState.tModule === m.id ? " is-active" : ""}`, textContent: `${m.code}. ${m.title.split(" ")[0]}`, onClick: () => { appState.tModule = m.id; syncUrl(); renderApp(); } }))
    ]),
    el("div", { className: "qa-list" }, filtered.map((task) => {
      const done = Boolean(progress.completedTasks[task.id]);
      return el(isReader ? "section" : "article", { className: "qa-item" }, [
        el("div", { className: "qa-top" }, [
          el("div", { className: "qa-meta" }, [el("span", { textContent: `#${task.order} · ${task.source}` }), el("span", { textContent: task.category })]),
          isReader ? null : el("button", {
            type: "button",
            className: `${done ? "btn-primary" : "btn-secondary"} btn-sm reader-hide`,
            textContent: done ? "Begyakoroltam" : "Jelölés késznek",
            onClick: () => { progress.completedTasks[task.id] = !done; saveProgress(); renderApp(); }
          })
        ]),
        el(isReader ? "h2" : "h3", { className: "qa-question", textContent: task.prompt }),
        el("p", { className: "mono-tag", style: "margin:8px 0" }, `Képletlap: ${task.formulaUsed}`),
        el("ol", { style: "margin:8px 0 12px;padding-left:20px" }, task.blueprintSteps.map((s) => el("li", {}, renderRichText(s)))),
        ...task.workedDrills.map((d) => el("div", { className: "worked-example" }, [
          el(isReader ? "h3" : "h4", { textContent: d.prompt }),
          el("ol", {}, d.solutionSteps.map((s) => el("li", {}, renderRichText(s)))),
          el("p", { className: "detail-example-answer" }, [el("strong", { textContent: "Végeredmény: " }), d.finalAnswer]),
          d.trapNote ? el("p", { className: "qa-tip" }, renderRichText(d.trapNote)) : null
        ]))
      ]);
    }))
  );
  if (isReader) root.append(host);
}

function renderLabsView(root) {
  const labMeta = LAB_META.find((l) => l.id === appState.labId) || LAB_META[0];
  const mount = el("div");
  root.append(
    el("div", { className: "section-header" }, [
      el("h2", { textContent: "5 interaktív fizikai laboratórium" }),
      el("p", { className: "section-sub", textContent: "Állítsd a csúszkákat és ellenőrizd a ZH-számolásokat élőben." })
    ]),
    el("div", { className: "filter-bar" }, LAB_META.map((l) =>
      el("button", { type: "button", className: `lab-pill${l.id === labMeta.id ? " is-active" : ""}`, textContent: l.title, onClick: () => { appState.labId = l.id; syncUrl(); renderApp(); } })
    )),
    el("div", { className: "lab-stage", style: "margin-top:14px" }, [
      el("h3", { style: "margin:0 0 12px", textContent: labMeta.title }),
      mount
    ])
  );
  mountLab(mount, labMeta.id);
}

function renderSearchView(root) {
  const q = appState.q.trim().toLowerCase();
  const lHits = [];
  for (const m of MODULES) for (const l of m.lessons) if (JSON.stringify(l).toLowerCase().includes(q)) lHits.push({ m, l });
  const fHits = FORMULA_GROUPS.flatMap((g) => g.items.filter((i) => JSON.stringify(i).toLowerCase().includes(q)).map((i) => ({ g, i })));
  const qHits = EXAM_QUESTIONS.filter((x) => JSON.stringify(x).toLowerCase().includes(q));
  const tHits = PHY_TASKS.filter((x) => JSON.stringify(x).toLowerCase().includes(q));
  const total = lHits.length + fHits.length + qHits.length + tHits.length;

  root.append(el("div", { className: "section-header" }, [
    el("h2", { textContent: `Keresési találatok: "${appState.q}" (${total})` }),
    el("button", { type: "button", className: "btn-secondary btn-sm", textContent: "Keresés törlése", onClick: () => { appState.q = ""; syncUrl(); renderApp(); } })
  ]));
  if (!total) {
    root.append(el("p", { className: "lab-note", textContent: "Nincs találat. Próbáld: RLC, Snellius, LED, Kirchhoff, Lorentz." }));
    return;
  }
  if (lHits.length) root.append(el("div", { className: "qa-list", style: "margin-bottom:18px" }, lHits.map(({ m, l }) => el("button", {
    type: "button", className: "search-hit", onClick: () => { appState.q = ""; appState.view = "tananyag"; appState.moduleId = m.id; appState.lessonId = l.id; syncUrl(); renderApp(); }
  }, [el("span", { className: "search-hit-title", textContent: `Lecke: ${l.title}` }), el("span", { className: "search-hit-sub", textContent: m.title })]))));
  if (fHits.length) root.append(el("div", { className: "qa-list", style: "margin-bottom:18px" }, fHits.map(({ g, i }) => el("button", {
    type: "button", className: "search-hit", onClick: () => { appState.q = ""; appState.view = "kepletek"; syncUrl(); renderApp(); }
  }, [el("span", { className: "search-hit-title", textContent: `Képlet: ${i.name}` }), el("span", { className: "search-hit-sub", textContent: i.formula })]))));
  if (tHits.length) root.append(el("div", { className: "qa-list", style: "margin-bottom:18px" }, tHits.map((t) => el("button", {
    type: "button", className: "search-hit", onClick: () => { appState.q = ""; appState.view = "feladatok"; appState.tModule = t.moduleId; syncUrl(); renderApp(); }
  }, [el("span", { className: "search-hit-title", textContent: `Feladat #${t.order}: ${t.category}` }), el("span", { className: "search-hit-sub", textContent: t.prompt })]))));
  if (qHits.length) root.append(el("div", { className: "qa-list" }, qHits.map((x) => el("button", {
    type: "button", className: "search-hit", onClick: () => { appState.q = ""; appState.view = "kerdesek"; expandedAnswers.add(x.id); syncUrl(); renderApp(); }
  }, [el("span", { className: "search-hit-title", textContent: `Kérdés #${x.index}: ${x.question}` }), el("span", { className: "search-hit-sub", textContent: x.coreIdea })]))));
}

function renderApp() {
  updateChrome();
  const root = document.getElementById("view-root");
  if (!root) return;
  root.innerHTML = "";
  if (appState.emptyFlag) {
    root.append(el("div", { className: "empty-state" }, [
      el("h2", { textContent: "Üres munkafelület" }),
      el("button", { type: "button", className: "btn-primary", textContent: "Vissza az 1. modulhoz", onClick: () => { appState.emptyFlag = false; appState.view = "tananyag"; syncUrl(); renderApp(); } })
    ]));
    return;
  }
  if (appState.q.trim().length >= 2) { renderSearchView(root); renderMathIn(root); return; }
  if (appState.view === "tananyag") renderTananyagView(root);
  else if (appState.view === "kepletek") renderFormulasView(root);
  else if (appState.view === "kerdesek") renderQuestionsView(root);
  else if (appState.view === "feladatok") renderTasksView(root);
  else renderLabsView(root);
  renderMathIn(root);
}

function stepLessonInReader(delta) {
  const mod = MODULES.find((m) => m.id === appState.moduleId) || MODULES[0];
  const idx = mod.lessons.findIndex((l) => l.id === appState.lessonId);
  const modIdx = MODULES.findIndex((m) => m.id === mod.id);
  if (delta < 0) {
    if (idx > 0) appState.lessonId = mod.lessons[idx - 1].id;
    else if (modIdx > 0) { const pm = MODULES[modIdx - 1]; appState.moduleId = pm.id; appState.lessonId = pm.lessons[pm.lessons.length - 1].id; }
  } else {
    if (idx < mod.lessons.length - 1) appState.lessonId = mod.lessons[idx + 1].id;
    else if (modIdx < MODULES.length - 1) { const nm = MODULES[modIdx + 1]; appState.moduleId = nm.id; appState.lessonId = nm.lessons[0].id; }
  }
  appState.view = "tananyag";
  syncUrl();
  renderApp();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function initEvents() {
  const mobMenu = document.getElementById("mobile-menu");
  document.querySelectorAll("[data-nav-view]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      if (btn.tagName === "A") e.preventDefault();
      appState.view = btn.dataset.navView;
      appState.q = "";
      appState.emptyFlag = false;
      syncUrl();
      renderApp();
      mobMenu?.close();
    });
  });

  document.getElementById("hero-start-btn")?.addEventListener("click", () => {
    document.getElementById("lesson-reader")?.scrollIntoView({ behavior: "smooth" });
  });
  document.getElementById("hero-formula-btn")?.addEventListener("click", () => {
    appState.view = "kepletek";
    syncUrl();
    renderApp();
  });

  const handleQ = (v) => { appState.q = v; syncUrl(); renderApp(); };
  document.getElementById("global-search")?.addEventListener("input", (e) => handleQ(e.target.value));
  document.getElementById("mobile-search-input")?.addEventListener("input", (e) => handleQ(e.target.value));

  const mobDrawer = document.getElementById("mobile-search-drawer");
  document.getElementById("mobile-search-btn")?.addEventListener("click", () => { if (mobDrawer) mobDrawer.hidden = !mobDrawer.hidden; });
  document.getElementById("mobile-search-close")?.addEventListener("click", () => { if (mobDrawer) mobDrawer.hidden = true; });
  document.getElementById("mobile-menu-btn")?.addEventListener("click", () => mobMenu?.showModal());
  document.getElementById("mobile-menu-close")?.addEventListener("click", () => mobMenu?.close());

  function getReaderSubsiteUrl() {
    if (appState.view === "kepletek") return "./reader/kepletek.html";
    if (appState.view === "kerdesek") return "./reader/kerdesek.html";
    if (appState.view === "feladatok") return "./reader/feladatok.html";
    if (appState.view === "tananyag" && appState.lessonId) return `./reader/${encodeURIComponent(appState.lessonId)}.html`;
    return "./reader/index.html";
  }

  const setReader = (on) => {
    if (on) {
      window.location.href = getReaderSubsiteUrl();
      return;
    }
    appState.readerMode = false;
    syncUrl();
    renderApp();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  document.getElementById("reader-mode-btn")?.addEventListener("click", () => setReader(!appState.readerMode));
  document.getElementById("reader-exit-btn")?.addEventListener("click", () => setReader(false));
  document.getElementById("sheet-reader-btn")?.addEventListener("click", () => { mobMenu?.close(); setReader(!appState.readerMode); });
  document.getElementById("reader-prev-btn")?.addEventListener("click", () => stepLessonInReader(-1));
  document.getElementById("reader-next-btn")?.addEventListener("click", () => stepLessonInReader(1));

  const progDlg = document.getElementById("progress-dialog");
  document.getElementById("mastery-btn")?.addEventListener("click", () => {
    const m = computeMastery();
    document.getElementById("progress-body").innerHTML = `<p>Befejezett leckék: <strong>${m.doneLessons}/${m.totalLessons}</strong> · Begyakorolt feladatok: <strong>${m.doneTasks}/${m.totalTasks}</strong> (${m.pct}%).</p>`;
    progDlg?.showModal();
  });
  document.getElementById("sheet-progress-btn")?.addEventListener("click", () => {
    mobMenu?.close();
    const m = computeMastery();
    document.getElementById("progress-body").innerHTML = `<p>Befejezett leckék: <strong>${m.doneLessons}/${m.totalLessons}</strong> · Begyakorolt feladatok: <strong>${m.doneTasks}/${m.totalTasks}</strong> (${m.pct}%).</p>`;
    progDlg?.showModal();
  });
  document.getElementById("progress-close")?.addEventListener("click", () => progDlg?.close());

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && appState.readerMode && !document.querySelector("dialog[open]")) setReader(false);
    else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      document.getElementById("global-search")?.focus();
    }
  });

  mountHeroSpecimen(document.getElementById("hero-specimen"), (labId) => {
    appState.view = "laborok";
    appState.labId = labId;
    syncUrl();
    renderApp();
  });
}

if (appState.readerMode) {
  const target = appState.view === "kepletek"
    ? "./reader/kepletek.html"
    : appState.view === "kerdesek"
      ? "./reader/kerdesek.html"
      : appState.view === "feladatok"
        ? "./reader/feladatok.html"
        : (appState.view === "tananyag" && appState.lessonId)
          ? `./reader/${encodeURIComponent(appState.lessonId)}.html`
          : "./reader/index.html";
  window.location.replace(target);
} else {
  initEvents();
  renderApp();
  document.getElementById("katex-auto-render")?.addEventListener("load", () => {
    renderMathIn(document.getElementById("view-root"));
  });
}
