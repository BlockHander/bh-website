import { MODULES } from "./data/modules.js";
import { NAGYZH_TASKS } from "./data/tasks.js";
import { LAB_META, mountHeroSpecimen, mountLab } from "./labs.js";

const STORAGE_KEY = "molvil_study_v1";

let questionsCache = null;
let foundationsCache = null;
const detailCache = new Map();
let detailRenderToken = 0;

async function loadModuleDetail(moduleId) {
  if (!detailCache.has(moduleId)) {
    detailCache.set(moduleId, import(`./data/detail/${moduleId}.js`));
  }
  return detailCache.get(moduleId);
}

async function loadQuestions() {
  if (!questionsCache) {
    const mod = await import("./data/questions.js");
    questionsCache = mod.EXAM_QUESTIONS;
  }
  return questionsCache;
}

async function loadFoundations() {
  if (!foundationsCache) {
    const mod = await import("./data/foundations.js");
    foundationsCache = mod.FOUNDATIONS_QUESTIONS;
  }
  return foundationsCache;
}

function defaultProgress() {
  return {
    studiedLessons: {},
    socraticAnswers: {},
    questionConfidence: {},
    completedTasks: {},
    solvedSpectro: {},
    lastModuleId: MODULES[0].id
  };
}

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultProgress();
    return { ...defaultProgress(), ...JSON.parse(raw) };
  } catch {
    return defaultProgress();
  }
}

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors in restricted environments
  }
}

let progress = loadProgress();

const TOTAL_LESSONS = MODULES.reduce((s, m) => s + m.lessons.length, 0);
const TOTAL_TASKS = NAGYZH_TASKS.length;

function computeMastery() {
  const lessonsDone = Object.values(progress.studiedLessons).filter(Boolean).length;
  const socraticDone = Object.keys(progress.socraticAnswers).length;
  const tasksDone = Object.values(progress.completedTasks).filter(Boolean).length;
  const qKnown = Object.values(progress.questionConfidence).filter((v) => v === "tudom").length;
  const totalUnits = TOTAL_LESSONS + TOTAL_TASKS;
  const pct = totalUnits ? Math.round(((lessonsDone + tasksDone) / totalUnits) * 100) : 0;
  return { lessonsDone, socraticDone, tasksDone, qKnown, pct };
}

function moduleMastery(mod) {
  const done = mod.lessons.filter((l) => progress.studiedLessons[l.id]).length;
  return { done, total: mod.lessons.length };
}

/* ========================================================= Formatting & Safe HTML Helpers */
function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === undefined || v === null) continue;
    if (k === "className") node.className = v;
    else if (k === "textContent") node.textContent = v;
    else if (k.startsWith("on") && typeof v === "function") node.addEventListener(k.slice(2).toLowerCase(), v);
    else node.setAttribute(k, String(v));
  }
  for (const ch of [].concat(children)) {
    if (ch === null || ch === undefined) continue;
    node.append(typeof ch === "string" ? document.createTextNode(ch) : ch);
  }
  return node;
}

// Safely format inline `code`, **bold**, and *italic* spans from corpus text without raw innerHTML
function renderRichText(text) {
  const frag = document.createDocumentFragment();
  const str = String(text ?? "");
  const re = /(`[^`]+`|\*\*[^*]+\*\*|(?<!\w)\*[^*\s][^*\n]*?[^*\s]\*(?!\w))/g;
  let last = 0;
  let m;
  while ((m = re.exec(str)) !== null) {
    if (m.index > last) frag.append(document.createTextNode(str.slice(last, m.index)));
    const tok = m[0];
    if (tok.startsWith("`")) {
      frag.append(el("code", { className: "chem-code", textContent: tok.slice(1, -1) }));
    } else if (tok.startsWith("**")) {
      frag.append(el("strong", { textContent: tok.slice(2, -2) }));
    } else {
      frag.append(el("em", { textContent: tok.slice(1, -1) }));
    }
    last = re.lastIndex;
  }
  if (last < str.length) frag.append(document.createTextNode(str.slice(last)));
  return frag;
}

function renderMultiline(text, className = "qa-text") {
  const wrap = document.createDocumentFragment();
  const lines = String(text ?? "").split("\n").filter((ln) => ln.trim().length > 0);
  for (const ln of lines) {
    wrap.append(el("p", { className }, renderRichText(ln.trim())));
  }
  return wrap;
}

const CALLOUT_LABELS = {
  why: "Miért működik így?",
  trap: "ZH-csapda",
  tip: "Tipp",
  slide: "Diasor",
  formula: "Képlet / Szabály"
};

function renderDetailBlocks(blocks, opts = {}) {
  const { headingTag = "h4", anchorPrefix = "" } = opts;
  const frag = document.createDocumentFragment();
  const headings = [];
  let hIdx = 0;

  for (const b of blocks || []) {
    if (!b || !b.t) continue;
    if (b.t === "h") {
      hIdx++;
      const hid = anchorPrefix ? `${anchorPrefix}-sec-${hIdx}` : undefined;
      if (hid) headings.push({ id: hid, text: b.text, ref: b.ref || "" });
      const hWrap = el("div", { className: "detail-h-wrap", id: hid }, [
        b.ref ? el("span", { className: "detail-ref-tag", textContent: b.ref }) : null,
        el(headingTag, { className: "detail-h" }, renderRichText(b.text))
      ].filter(Boolean));
      frag.append(hWrap);
    } else if (b.t === "p") {
      frag.append(el("p", { className: "detail-p" }, renderRichText(b.text)));
    } else if (b.t === "ul" || b.t === "ol") {
      frag.append(
        el(
          b.t,
          { className: `detail-list detail-${b.t}` },
          (b.items || []).map((item) => el("li", {}, renderRichText(item)))
        )
      );
    } else if (b.t === "table") {
      const tableChildren = [];
      if (b.caption) {
        tableChildren.push(el("caption", { className: "detail-table-caption" }, renderRichText(b.caption)));
      }
      if (Array.isArray(b.head) && b.head.length) {
        tableChildren.push(
          el("thead", {}, el("tr", {}, b.head.map((cell) => el("th", { scope: "col" }, renderRichText(cell)))))
        );
      }
      if (Array.isArray(b.rows) && b.rows.length) {
        tableChildren.push(
          el(
            "tbody",
            {},
            b.rows.map((row) =>
              el("tr", {}, (row || []).map((cell) => el("td", {}, renderRichText(cell))))
            )
          )
        );
      }
      frag.append(el("div", { className: "detail-table-wrap" }, el("table", { className: "detail-table" }, tableChildren)));
    } else if (b.t === "callout") {
      const kind = CALLOUT_LABELS[b.kind] ? b.kind : "why";
      frag.append(
        el("aside", { className: `detail-callout is-${kind}` }, [
          el("span", { className: "detail-callout-label", textContent: CALLOUT_LABELS[kind] }),
          el("p", { className: "detail-callout-body" }, renderRichText(b.text))
        ])
      );
    } else if (b.t === "example") {
      const exNodes = [
        el("p", { className: "detail-example-title" }, renderRichText(b.title)),
        el("ol", { className: "detail-example-steps" }, (b.steps || []).map((st) => el("li", {}, renderRichText(st))))
      ];
      if (b.answer) {
        exNodes.push(
          el("p", { className: "detail-example-answer" }, [
            el("strong", { textContent: "Válasz: " }),
            renderRichText(b.answer)
          ])
        );
      }
      frag.append(el("div", { className: "detail-example" }, exNodes));
    } else if (b.t === "mono") {
      frag.append(
        el("pre", { className: "detail-mono" }, el("code", { textContent: (b.lines || []).join("\n") }))
      );
    }
  }

  return { frag, headings };
}

async function hydrateLessonDetail(mount, moduleId, lessonId) {
  const token = ++detailRenderToken;
  mount.replaceChildren(el("p", { className: "detail-loading", textContent: "Részletes előadásjegyzet betöltése..." }));
  try {
    const mod = await loadModuleDetail(moduleId);
    if (token !== detailRenderToken || !mount.isConnected) return;
    const entry = mod.LESSON_DETAIL?.[lessonId];
    if (!entry || !Array.isArray(entry.blocks) || !entry.blocks.length) {
      mount.replaceChildren();
      return;
    }
    const { frag, headings } = renderDetailBlocks(entry.blocks, {
      headingTag: "h4",
      anchorPrefix: `ld-${lessonId}`
    });
    mount.replaceChildren();
    if (headings.length > 1) {
      const jumpNav = el(
        "nav",
        { className: "detail-jump-strip", "aria-label": "Ugrás a lecke alfejezeteihez" },
        [
          el("span", { className: "detail-jump-label", textContent: "Alfejezetek:" }),
          el(
            "div",
            { className: "detail-jump-links" },
            headings.map((h, i) =>
              el("a", {
                className: "detail-jump-link",
                href: `#${h.id}`,
                textContent: `${i + 1}. ${h.text}`,
                onClick: (e) => {
                  e.preventDefault();
                  document.getElementById(h.id)?.scrollIntoView({ behavior: "smooth", block: "start" });
                }
              })
            )
          )
        ]
      );
      mount.append(jumpNav);
    }
    mount.append(el("div", { className: "detail-flow" }, frag));
  } catch {
    if (token !== detailRenderToken || !mount.isConnected) return;
    mount.replaceChildren(el("p", { className: "detail-loading", textContent: "A részletes jegyzet betöltése nem sikerült." }));
  }
}

async function hydrateQuestionDetail(mount, q) {
  mount.replaceChildren(el("p", { className: "detail-loading", textContent: "Részletes vizsgaválasz betöltése..." }));
  try {
    const mod = await loadModuleDetail(q.moduleId);
    if (!mount.isConnected) return;
    const entry = mod.QUESTION_DETAIL?.[q.id];
    if (!entry || !Array.isArray(entry.blocks) || !entry.blocks.length) {
      mount.replaceChildren();
      return;
    }
    const { frag } = renderDetailBlocks(entry.blocks, { headingTag: "h4" });
    mount.replaceChildren(
      el("div", { className: "detail-subblock" }, [
        el("p", { className: "detail-subblock-title", textContent: "Részletes vizsgaválasz a diasor alapján" }),
        frag
      ])
    );
  } catch {
    if (!mount.isConnected) return;
    mount.replaceChildren();
  }
}

async function hydrateTaskDetail(mount, task) {
  if (mount.dataset.loaded === "1") return;
  mount.dataset.loaded = "loading";
  mount.replaceChildren(el("p", { className: "detail-loading", textContent: "Részletes megoldási protokoll betöltése..." }));
  try {
    const mod = await loadModuleDetail(task.moduleId);
    if (!mount.isConnected) return;
    const entry = mod.TASK_DETAIL?.[task.id];
    if (!entry || !Array.isArray(entry.blocks) || !entry.blocks.length) {
      mount.dataset.loaded = "1";
      mount.replaceChildren();
      return;
    }
    const { frag } = renderDetailBlocks(entry.blocks, { headingTag: "h4" });
    mount.dataset.loaded = "1";
    mount.replaceChildren(el("div", { className: "detail-flow" }, frag));
  } catch {
    mount.dataset.loaded = "0";
    if (!mount.isConnected) return;
    mount.replaceChildren(el("p", { className: "detail-loading", textContent: "A részletes protokoll betöltése nem sikerült." }));
  }
}

/* ========================================================= URL & App State */
const VALID_VIEWS = new Set(["tananyag", "kerdesek", "feladatok", "laborok", "alapok"]);

function readUrlState() {
  const sp = new URLSearchParams(window.location.search);
  const rawView = sp.get("view") || "tananyag";
  const view = VALID_VIEWS.has(rawView) ? rawView : "tananyag";
  const modId = MODULES.some((m) => m.id === sp.get("module")) ? sp.get("module") : (progress.lastModuleId || MODULES[0].id);
  const activeMod = MODULES.find((m) => m.id === modId) || MODULES[0];
  const rawLesson = sp.get("lesson");
  const lessonId = activeMod.lessons.some((l) => l.id === rawLesson) ? rawLesson : activeMod.lessons[0].id;
  const rawLab = sp.get("lab");
  const labId = LAB_META.some((l) => l.id === rawLab) ? rawLab : "smiles";
  return {
    view,
    moduleId: activeMod.id,
    lessonId,
    labId,
    q: sp.get("q") || "",
    emptyFlag: sp.get("state") === "empty",
    qModule: sp.get("qmod") || "all",
    qSubtopic: sp.get("subtopic") || "all",
    qConf: sp.get("conf") || "all",
    tModule: sp.get("tmod") || "all",
    fTopic: sp.get("ftopic") || "all",
    fOverlapOnly: sp.get("overlap") === "1",
    readerMode: sp.get("reader") === "1"
  };
}

let appState = readUrlState();
let qLimit = 25;
let expandedModuleQuestions = false;
let searchIncludeFoundations = false;
let activeRecallHidden = false;
let expandedAnswers = new Set();
let toastTimer = null;

function syncUrl() {
  const sp = new URLSearchParams();
  if (appState.view !== "tananyag") sp.set("view", appState.view);
  if (appState.view === "tananyag") {
    if (appState.moduleId !== MODULES[0].id) sp.set("module", appState.moduleId);
    const mod = MODULES.find((m) => m.id === appState.moduleId);
    if (mod && appState.lessonId !== mod.lessons[0].id) sp.set("lesson", appState.lessonId);
  } else if (appState.view === "laborok") {
    sp.set("lab", appState.labId);
  } else if (appState.view === "kerdesek") {
    if (appState.qModule !== "all") sp.set("qmod", appState.qModule);
    if (appState.qSubtopic !== "all") sp.set("subtopic", appState.qSubtopic);
    if (appState.qConf !== "all") sp.set("conf", appState.qConf);
  } else if (appState.view === "feladatok") {
    if (appState.tModule !== "all") sp.set("tmod", appState.tModule);
  } else if (appState.view === "alapok") {
    if (appState.fTopic !== "all") sp.set("ftopic", appState.fTopic);
    if (appState.fOverlapOnly) sp.set("overlap", "1");
  }
  if (appState.q.trim()) sp.set("q", appState.q.trim());
  if (appState.emptyFlag) sp.set("state", "empty");
  if (appState.readerMode) sp.set("reader", "1");
  const qs = sp.toString();
  const nextUrl = qs ? `?${qs}` : window.location.pathname;
  history.replaceState(null, "", nextUrl);
}

function showToast(msg, undoLabel, onUndo) {
  const reg = document.getElementById("toast-region");
  if (!reg) return;
  reg.innerHTML = "";
  const toast = el("div", { className: "toast" }, [el("span", { textContent: msg })]);
  if (undoLabel && onUndo) {
    toast.append(
      el("button", {
        type: "button",
        textContent: undoLabel,
        onClick: () => {
          onUndo();
          reg.innerHTML = "";
        }
      })
    );
  }
  reg.append(toast);
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    reg.innerHTML = "";
  }, 6000);
}

/* ========================================================= Topbar, Header Mastery & Modals */
function updateChrome() {
  document.body.classList.toggle("is-reader-mode", Boolean(appState.readerMode));
  const readerBar = document.getElementById("reader-bar");
  if (readerBar) readerBar.hidden = !appState.readerMode;
  const readerBtn = document.getElementById("reader-mode-btn");
  if (readerBtn) {
    readerBtn.setAttribute("aria-pressed", appState.readerMode ? "true" : "false");
    readerBtn.textContent = appState.readerMode ? "Teljes nézet" : "Olvasó mód";
  }
  const sheetReaderBtn = document.getElementById("sheet-reader-btn");
  if (sheetReaderBtn) {
    sheetReaderBtn.textContent = appState.readerMode ? "Kilépés az olvasó módból" : "Olvasó mód (csak a tananyag)";
  }
  const readerCrumb = document.getElementById("reader-crumb");
  if (readerCrumb) {
    const rm = MODULES.find((m) => m.id === appState.moduleId);
    const rl = rm?.lessons.find((l) => l.id === appState.lessonId);
    readerCrumb.textContent = appState.view === "tananyag" && rm && rl ? `${rm.code}. ${rm.title} · ${rl.title}` : "Csak a tananyag tartalma";
  }

  const hero = document.getElementById("initial-hero");
  if (hero) hero.hidden = appState.readerMode || appState.view !== "tananyag" || appState.emptyFlag || Boolean(appState.q.trim());

  document.querySelectorAll("[data-nav-view]").forEach((btn) => {
    const active = btn.dataset.navView === appState.view && !appState.emptyFlag && !appState.q.trim();
    btn.classList.toggle("is-active", active);
    if (btn.tagName === "BUTTON") {
      btn.setAttribute("aria-current", active ? "page" : "false");
    }
  });

  const m = computeMastery();
  const sumEl = document.getElementById("mastery-summary");
  if (sumEl) sumEl.textContent = `${m.pct}% kész`;
  const sheetProgBtn = document.getElementById("sheet-progress-btn");
  if (sheetProgBtn) sheetProgBtn.textContent = `Haladásom (${m.pct}% kész)`;

  const statEl = document.getElementById("hero-stat-line");
  if (statEl) {
    statEl.textContent = `${m.lessonsDone}/${TOTAL_LESSONS} lecke kész · ${m.tasksDone}/${TOTAL_TASKS} nagyZH · 15 előadásvideó`;
  }

  const deskSearch = document.getElementById("global-search");
  const mobSearch = document.getElementById("mobile-search-input");
  if (deskSearch && deskSearch.value !== appState.q) deskSearch.value = appState.q;
  if (mobSearch && mobSearch.value !== appState.q) mobSearch.value = appState.q;
}

function renderProgressDialog() {
  const body = document.getElementById("progress-body");
  if (!body) return;
  const m = computeMastery();
  const confCounts = { tanulom: 0, gyakorlando: 0, tudom: 0 };
  for (const v of Object.values(progress.questionConfidence)) {
    if (confCounts[v] !== undefined) confCounts[v]++;
  }

  body.innerHTML = "";
  body.append(
    el("p", { className: "lab-note", textContent: `Összesített előrehaladás: ${m.pct}% (${m.lessonsDone}/${TOTAL_LESSONS} lecke, ${m.tasksDone}/${TOTAL_TASKS} nagyZH feladattípus, ${m.socraticDone} szókratészi ellenőrző).` }),
    el("p", { className: "lab-note", textContent: `161 típuskérdés állapota: Tudom (${confCounts.tudom}) · Gyakorlandó (${confCounts.gyakorlando}) · Még tanulom (${confCounts.tanulom}).` }),
    el("div", { style: "margin:14px 0" },
      MODULES.map((mod) => {
        const mm = moduleMastery(mod);
        return el("div", { className: "progress-row" }, [
          el("span", { textContent: `${mod.code}. ${mod.title}` }),
          el("span", { className: "mono-tag", textContent: `${mm.done}/${mm.total} lecke` })
        ]);
      })
    ),
    el("div", { className: "hero-actions" }, [
      el("button", {
        type: "button",
        className: "btn-secondary btn-sm",
        textContent: "Haladás alaphelyzetbe állítása",
        onClick: () => {
          const snapshot = JSON.stringify(progress);
          progress = defaultProgress();
          saveProgress();
          renderProgressDialog();
          renderApp();
          document.getElementById("progress-dialog")?.close();
          showToast("Tanulási haladás törölve.", "Visszavonás", () => {
            progress = JSON.parse(snapshot);
            saveProgress();
            renderApp();
          });
        }
      })
    ])
  );
}

/* ========================================================= Empty & Search Views */
function renderEmptyView(root, reason) {
  const isParam = reason === "param";
  const box = el("section", { className: "empty-state", "aria-label": "Üres nézet" }, [
    el("h2", { textContent: isParam ? "Üres munkafelület" : `Nincs találat erre: "${appState.q}"` }),
    el("p", {
      textContent: isParam
        ? "Jelenleg nincs kijelölt tananyagrész ebben a nézetben. Lépj vissza az 1. modulhoz, vagy indítsd el valamelyik interaktív laboratóriumot."
        : "Próbálj meg rövidebb keresőszót (pl. SMILES, CIP, NMR, SN2, ciklohexán), vagy töröld a szűrőt."
    }),
    el("div", { className: "hero-actions" }, [
      el("button", {
        type: "button",
        className: "btn-primary",
        textContent: isParam ? "Vissza a tananyaghoz" : "Keresés törlése",
        onClick: () => {
          appState.emptyFlag = false;
          appState.q = "";
          appState.view = "tananyag";
          syncUrl();
          renderApp();
        }
      }),
      el("button", {
        type: "button",
        className: "btn-secondary",
        textContent: "7 labor megnyitása",
        onClick: () => {
          appState.emptyFlag = false;
          appState.q = "";
          appState.view = "laborok";
          syncUrl();
          renderApp();
        }
      })
    ])
  ]);
  root.append(box);
}

async function renderUnifiedSearch(root) {
  const raw = appState.q.trim();
  const term = raw.toLowerCase();
  const questions = await loadQuestions();
  let foundations = [];
  if (searchIncludeFoundations) {
    foundations = await loadFoundations();
  }

  const lessonHits = [];
  for (const mod of MODULES) {
    for (const l of mod.lessons) {
      const hay = `${mod.title} ${l.title} ${l.intuition} ${l.mechanism} ${l.keyTerms.join(" ")}`.toLowerCase();
      if (hay.includes(term)) lessonHits.push({ mod, lesson: l });
    }
  }

  const taskHits = NAGYZH_TASKS.filter((t) => {
    const hay = `${t.category} ${t.prompt} ${t.blueprintSteps.join(" ")} ${t.workedDrills.map((d) => d.prompt + " " + d.finalAnswer).join(" ")}`.toLowerCase();
    return hay.includes(term);
  });

  const qHits = questions.filter((q) => {
    const hay = `${q.subtopic} ${q.question} ${q.coreIdea} ${q.explanation} ${q.example}`.toLowerCase();
    return hay.includes(term);
  });

  const fHits = foundations.filter((f) => `${f.topic} ${f.question} ${f.answer}`.toLowerCase().includes(term));

  const totalHits = lessonHits.length + taskHits.length + qHits.length + fHits.length;
  if (totalHits === 0 && searchIncludeFoundations) {
    renderEmptyView(root, "search");
    return;
  }

  const header = el("div", { className: "section-header" }, [
    el("div", {}, [
      el("h2", { textContent: `Keresési találatok: "${raw}"` }),
      el("p", { className: "section-sub", textContent: `${lessonHits.length} lecke · ${taskHits.length} nagyZH feladat · ${qHits.length} típuskérdés${searchIncludeFoundations ? ` · ${fHits.length} alapozó` : ""}` })
    ]),
    el("div", { className: "hero-actions" }, [
      !searchIncludeFoundations
        ? el("button", {
            type: "button",
            className: "btn-secondary btn-sm",
            textContent: "Keresés az 52 Alapok kérdésben is",
            onClick: () => {
              searchIncludeFoundations = true;
              renderApp();
            }
          })
        : null,
      el("button", {
        type: "button",
        className: "btn-ghost btn-sm",
        textContent: "Keresés törlése",
        onClick: () => {
          appState.q = "";
          syncUrl();
          renderApp();
        }
      })
    ].filter(Boolean))
  ]);
  root.append(header);

  if (totalHits === 0) {
    renderEmptyView(root, "search");
    return;
  }

  if (lessonHits.length) {
    root.append(
      el("section", { className: "search-results-group" }, [
        el("h3", { textContent: `Leckék (${lessonHits.length})` }),
        ...lessonHits.slice(0, 12).map(({ mod, lesson }) =>
          el("button", {
            type: "button",
            className: "search-hit",
            onClick: () => {
              appState.q = "";
              appState.view = "tananyag";
              appState.moduleId = mod.id;
              appState.lessonId = lesson.id;
              syncUrl();
              renderApp();
            }
          }, [
            el("span", { className: "search-hit-title", textContent: `${mod.code}. ${mod.title} · ${lesson.title}` }),
            el("span", { className: "search-hit-sub", textContent: lesson.intuition.slice(0, 140) + "..." })
          ])
        )
      ])
    );
  }

  if (taskHits.length) {
    root.append(
      el("section", { className: "search-results-group" }, [
        el("h3", { textContent: `NagyZH feladattípusok (${taskHits.length})` }),
        ...taskHits.slice(0, 10).map((t) =>
          el("button", {
            type: "button",
            className: "search-hit",
            onClick: () => {
              appState.q = "";
              appState.view = "feladatok";
              appState.tModule = t.moduleId;
              syncUrl();
              renderApp();
            }
          }, [
            el("span", { className: "search-hit-title", textContent: `#${t.order} · ${t.category}` }),
            el("span", { className: "search-hit-sub", textContent: t.prompt })
          ])
        )
      ])
    );
  }

  if (qHits.length) {
    root.append(
      el("section", { className: "search-results-group" }, [
        el("h3", { textContent: `Hivatalos ZH-típuskérdések (${qHits.length})` }),
        ...qHits.slice(0, 20).map((q) =>
          el("button", {
            type: "button",
            className: "search-hit",
            onClick: () => {
              appState.view = "kerdesek";
              appState.qModule = q.moduleId;
              expandedAnswers.add(q.id);
              syncUrl();
              renderApp();
            }
          }, [
            el("span", { className: "search-hit-title", textContent: `${q.index}. ${q.question}` }),
            el("span", { className: "search-hit-sub", textContent: `${q.subtopic} · ${q.coreIdea}` })
          ])
        )
      ])
    );
  }

  if (fHits.length) {
    root.append(
      el("section", { className: "search-results-group" }, [
        el("h3", { textContent: `Alapok 1. ZH (${fHits.length})` }),
        ...fHits.slice(0, 15).map((f) =>
          el("button", {
            type: "button",
            className: "search-hit",
            onClick: () => {
              appState.view = "alapok";
              appState.fTopic = f.topic;
              syncUrl();
              renderApp();
            }
          }, [
            el("span", { className: "search-hit-title", textContent: `${f.num}. ${f.question}` }),
            el("span", { className: "search-hit-sub", textContent: f.topic })
          ])
        )
      ])
    );
  }
}

/* ========================================================= VIEW 1: TANANYAG (8 Modules & 4-Beat Reader) */
function renderTananyagView(root) {
  const activeMod = MODULES.find((m) => m.id === appState.moduleId) || MODULES[0];
  const activeLesson = activeMod.lessons.find((l) => l.id === appState.lessonId) || activeMod.lessons[0];
  const lessonIdx = activeMod.lessons.findIndex((l) => l.id === activeLesson.id);
  const modIdx = MODULES.findIndex((m) => m.id === activeMod.id);

  // 1. 8-Module Syllabus Index
  const syllabusSec = el("section", { className: "syllabus-section reader-hide", "aria-label": "Nyolc szerves kémiai modul" }, [
    el("div", { className: "section-header" }, [
      el("div", {}, [
        el("h2", { textContent: "A nyolc modul felépítése" }),
        el("p", { className: "section-sub", textContent: "Válassz modult: minden fejezet közvetlenül az előző ok-okozati következményére épül." })
      ])
    ]),
    el("p", { className: "rail-hint", textContent: "Húzd oldalra a kártyákat mind a 8 modulhoz" }),
    el(
      "div",
      { className: "module-rail", id: "module-syllabus" },
      MODULES.map((m) => {
        const mm = moduleMastery(m);
        const active = m.id === activeMod.id;
        return el(
          "button",
          {
            type: "button",
            className: `module-row${active ? " is-active" : ""}`,
            "aria-pressed": active ? "true" : "false",
            onClick: () => {
              appState.moduleId = m.id;
              appState.lessonId = m.lessons[0].id;
              progress.lastModuleId = m.id;
              expandedModuleQuestions = false;
              saveProgress();
              syncUrl();
              renderApp();
              document.getElementById("lesson-reader")?.scrollIntoView({ behavior: "smooth", block: "start" });
            }
          },
          [
            el("span", { className: "module-code", textContent: m.code }),
            el("span", { className: "module-row-body" }, [
              el("span", { className: "module-row-title", textContent: m.title }),
              el("span", { className: "module-row-sub", textContent: m.subtitle }),
              el("span", { className: "module-row-meta" }, [
                el("span", { className: mm.done === mm.total ? "module-done-pill" : "", textContent: `${mm.done}/${mm.total} lecke` }),
                el("span", { textContent: `${m.videos.length} videó` })
              ])
            ])
          ]
        );
      })
    )
  ]);

  // 2. Active Module Header & Guided 4-Beat Lesson Reader
  const isStudied = Boolean(progress.studiedLessons[activeLesson.id]);
  const modTasks = NAGYZH_TASKS.filter((t) => t.moduleId === activeMod.id);

  const reader = el("section", { className: "module-reader", id: "lesson-reader", "aria-label": `${activeMod.title} leckék` });

  // Module Banner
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
    el("p", { className: "causal-note", textContent: activeMod.causalLink }),
    el(
      "div",
      { className: "video-strip" },
      activeMod.videos.map((v) =>
        el("a", {
          className: "video-link",
          href: v.url,
          target: "_blank",
          rel: "noopener noreferrer",
          textContent: `${v.kind}: ${v.title}`
        })
      )
    )
  ]);

  // Lesson Switcher
  const lessonTabs = el(
    "div",
    { className: "lesson-tabs", role: "tablist", "aria-label": "Modul leckéi" },
    activeMod.lessons.map((l, i) => {
      const done = Boolean(progress.studiedLessons[l.id]);
      const on = l.id === activeLesson.id;
      return el("button", {
        type: "button",
        role: "tab",
        "aria-selected": on ? "true" : "false",
        className: `lesson-tab${on ? " is-active" : ""}${done ? " is-done" : ""}`,
        textContent: `${i + 1}. ${l.title}`,
        onClick: () => {
          appState.lessonId = l.id;
          syncUrl();
          renderApp();
        }
      });
    })
  );

  // Beat 1: Intuicio
  const beat1 = el("div", { className: "beat" }, [
    el("div", { className: "beat-label" }, [
      el("span", { className: "beat-num", textContent: "1" }),
      el("span", { textContent: "Intuíció · A jelenség hétköznapi oka" })
    ]),
    el("div", { className: "beat-intuition" }, el("p", {}, renderRichText(activeLesson.intuition)))
  ]);

  // Beat 2: Fizikai ok es mechanizmus
  const beat2 = el("div", { className: "beat" }, [
    el("div", { className: "beat-label" }, [
      el("span", { className: "beat-num", textContent: "2" }),
      el("span", { textContent: "Fizikai ok és elektronikus mechanizmus" })
    ]),
    el("div", { className: "beat-mechanism" }, [
      el("p", {}, renderRichText(activeLesson.mechanism)),
      el(
        "div",
        { className: "term-row" },
        activeLesson.keyTerms.map((term) =>
          el("button", {
            type: "button",
            className: "term-chip",
            title: `Keresés erre a fogalomra: ${term}`,
            textContent: term,
            onClick: () => {
              appState.q = term;
              syncUrl();
              renderApp();
            }
          })
        )
      )
    ])
  ]);

  // Beat 2b: Slide-faithful deep reading section (expanded by default)
  const lessonDetailMount = el("div", { className: "lesson-detail-mount", id: "lesson-detail-mount" });
  const detailBeat = el("section", { className: "beat detail-beat", "aria-label": "Részletes előadásjegyzet" }, [
    el("div", { className: "beat-label" }, [
      el("span", { className: "beat-num", textContent: "2+" }),
      el("span", { textContent: "Részletes előadásjegyzet — diasor szerinti feldolgozás" })
    ]),
    lessonDetailMount
  ]);

  // Beat 3: Interaktiv labor es kidolgozott peldak
  const labContainer = el("div", { id: "lesson-lab-mount" });
  const matchedLabMeta = LAB_META.find((l) => l.id === activeMod.labId) || LAB_META[0];
  const beat3 = el("div", { className: "beat" }, [
    el("div", { className: "beat-label" }, [
      el("span", { className: "beat-num", textContent: "3" }),
      el("span", { textContent: "Interaktív labor és kidolgozott példák" })
    ]),
    el("div", { className: "beat-lab-grid" }, [
      el("div", { className: "lab-stage reader-hide" }, [
        el("div", { className: "lab-stage-head" }, [
          el("h4", { className: "lab-stage-title", textContent: matchedLabMeta.title }),
          el("button", {
            type: "button",
            className: "btn-secondary btn-sm",
            textContent: "Teljes képernyős labor",
            onClick: () => {
              appState.view = "laborok";
              appState.labId = activeMod.labId;
              syncUrl();
              renderApp();
            }
          })
        ]),
        labContainer
      ]),
      el(
        "div",
        { className: "examples-column" },
        activeLesson.workedExamples.map((ex) =>
          el("div", { className: "worked-example" }, [
            el("h4", { textContent: ex.title }),
            el("ol", {}, ex.steps.map((s) => el("li", {}, renderRichText(s))))
          ])
        )
      )
    ])
  ]);

  // Beat 4: ZH-csapdak, szokratészi ellenőrző és kapcsolódó kérdések
  const savedChoice = progress.socraticAnswers[activeLesson.id];
  const sc = activeLesson.socraticCheck;

  const quizBox = el("div", { className: "socratic-box reader-hide" }, [
    el("h4", { textContent: "Szókratészi ellenőrző" }),
    el("p", { className: "socratic-prompt" }, renderRichText(sc.prompt)),
    el(
      "div",
      { className: "quiz-options" },
      sc.options.map((opt, idx) => {
        let cls = "quiz-opt";
        if (savedChoice !== undefined) {
          if (idx === sc.correctIndex) cls += " is-correct";
          else if (idx === savedChoice) cls += " is-wrong";
        }
        return el("button", {
          type: "button",
          className: cls,
          onClick: () => {
            progress.socraticAnswers[activeLesson.id] = idx;
            if (idx === sc.correctIndex) progress.studiedLessons[activeLesson.id] = true;
            saveProgress();
            renderApp();
          }
        }, renderRichText(opt));
      })
    )
  ]);

  if (savedChoice !== undefined) {
    const ok = savedChoice === sc.correctIndex;
    quizBox.append(
      el("p", { className: `quiz-why ${ok ? "is-correct" : "is-wrong"}` }, [
        el("strong", { textContent: ok ? "Pontos gondolatmenet. " : "Érdemes újragondolni. " }),
        renderRichText(sc.why)
      ])
    );
  }

  const trapsBox = el("div", { className: "trap-box" }, [
    el("h4", { textContent: "Tipikus ZH-csapdák ebben a témában" }),
    el("ul", {}, activeLesson.examTraps.map((tr) => el("li", {}, renderRichText(tr))))
  ]);

  const linkedModuleQsMount = el("div", { className: "module-qs-panel", hidden: !expandedModuleQuestions });

  const linkedBand = el("div", { className: "linked-band" }, [
    el("div", { className: "linked-pills" }, [
      el("strong", { textContent: "Kapcsolódó vizsgafeladatok:" }),
      ...modTasks.map((t) =>
        el("button", {
          type: "button",
          className: "lab-pill",
          textContent: `#${t.order} ${t.category}`,
          onClick: () => {
            appState.view = "feladatok";
            appState.tModule = activeMod.id;
            syncUrl();
            renderApp();
          }
        })
      )
    ]),
    el("div", { className: "linked-pills" }, [
      el("button", {
        type: "button",
        className: "btn-secondary btn-sm",
        textContent: expandedModuleQuestions ? "Kérdések elrejtése" : "Modul típuskérdései",
        onClick: async () => {
          expandedModuleQuestions = !expandedModuleQuestions;
          if (expandedModuleQuestions) {
            await populateModuleQuestions(linkedModuleQsMount, activeMod.id);
          } else {
            linkedModuleQsMount.hidden = true;
          }
        }
      }),
      el("button", {
        type: "button",
        className: "btn-ghost btn-sm",
        textContent: "Összes a modulból",
        onClick: () => {
          appState.view = "kerdesek";
          appState.qModule = activeMod.id;
          syncUrl();
          renderApp();
        }
      })
    ])
  ]);

  const beat4 = el("div", { className: "beat" }, [
    el("div", { className: "beat-label" }, [
      el("span", { className: "beat-num", textContent: "4" }),
      el("span", { textContent: "ZH-csapdák, szókratészi ellenőrző és gyakorlás" })
    ]),
    el("div", { className: "beat-check-grid" }, [trapsBox, quizBox]),
    linkedBand,
    linkedModuleQsMount
  ]);

  // Prev / Next navigation footer
  const prevBtn = lessonIdx > 0
    ? el("button", {
        type: "button",
        className: "btn-secondary",
        textContent: `Előző lecke: ${activeMod.lessons[lessonIdx - 1].title}`,
        onClick: () => {
          appState.lessonId = activeMod.lessons[lessonIdx - 1].id;
          syncUrl();
          renderApp();
          document.getElementById("lesson-reader")?.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      })
    : el("span");

  const nextLesson = activeMod.lessons[lessonIdx + 1];
  const nextMod = MODULES[modIdx + 1];
  const nextBtn = nextLesson
    ? el("button", {
        type: "button",
        className: "btn-primary",
        textContent: `Következő: ${nextLesson.title}`,
        onClick: () => {
          progress.studiedLessons[activeLesson.id] = true;
          saveProgress();
          appState.lessonId = nextLesson.id;
          syncUrl();
          renderApp();
          document.getElementById("lesson-reader")?.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      })
    : nextMod
      ? el("button", {
          type: "button",
          className: "btn-primary",
          textContent: `Tovább a ${nextMod.code}. modulra`,
          onClick: () => {
            progress.studiedLessons[activeLesson.id] = true;
            saveProgress();
            appState.moduleId = nextMod.id;
            appState.lessonId = nextMod.lessons[0].id;
            expandedModuleQuestions = false;
            syncUrl();
            renderApp();
            document.getElementById("lesson-reader")?.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        })
      : el("button", {
          type: "button",
          className: "btn-primary",
          textContent: "161 típuskérdés gyakorlása",
          onClick: () => {
            progress.studiedLessons[activeLesson.id] = true;
            saveProgress();
            appState.view = "kerdesek";
            syncUrl();
            renderApp();
          }
        });

  const article = el("article", { className: "lesson-article" }, [
    el("div", { className: "lesson-head" }, [
      el("h3", { textContent: activeLesson.title }),
      el("span", { className: "slide-ref", textContent: activeLesson.slideRef })
    ]),
    beat1,
    beat2,
    detailBeat,
    beat3,
    beat4,
    el("div", { className: "lesson-nav-footer reader-hide" }, [prevBtn, nextBtn])
  ]);

  reader.append(banner, el("div", { className: "lesson-bar reader-hide" }, [lessonTabs]), article);

  // 3. Complete 15 Lecture Videos Directory
  const videoSec = el("section", { className: "reader-hide", "aria-label": "Mind a 15 előadásvideó" }, [
    el("hr", { className: "section-rule" }),
    el("div", { className: "section-header" }, [
      el("div", {}, [
        el("h2", { textContent: "Előadásvideók és gyakorlatok (15 link)" }),
        el("p", { className: "section-sub", textContent: "A tantárgy hivatalos felvételei modulonként csoportosítva." })
      ])
    ]),
    el(
      "div",
      { className: "video-directory" },
      MODULES.map((m) =>
        el("div", { className: "video-mod-group" }, [
          el("h4", { textContent: `${m.code}. ${m.title}` }),
          el(
            "ul",
            {},
            m.videos.map((v) =>
              el("li", {}, el("a", { href: v.url, target: "_blank", rel: "noopener noreferrer", textContent: `${v.kind}: ${v.title}` }))
            )
          )
        ])
      )
    )
  ]);

  root.append(syllabusSec, reader, videoSec);

  mountLab(labContainer, activeMod.labId, {
    state: progress,
    onStateChange: (ev) => {
      if (ev.type === "solveSpectro") {
        progress.solvedSpectro[ev.puzzleId] = ev.choice;
        saveProgress();
      }
    }
  });

  hydrateLessonDetail(lessonDetailMount, activeMod.id, activeLesson.id);

  if (expandedModuleQuestions) {
    populateModuleQuestions(linkedModuleQsMount, activeMod.id);
  }
}

async function populateModuleQuestions(mount, moduleId) {
  mount.hidden = false;
  mount.innerHTML = `<p class="lab-note">Típuskérdések betöltése...</p>`;
  const questions = await loadQuestions();
  const list = questions.filter((q) => q.moduleId === moduleId);
  mount.innerHTML = "";
  mount.append(
    el("h4", { style: "margin:0 0 10px", textContent: `Ehhez a modulhoz tartozó hivatalos típuskérdések (${list.length} db)` }),
    ...list.slice(0, 8).map((q) => renderQuestionRow(q)),
    list.length > 8
      ? el("div", { style: "margin-top:12px" }, [
          el("button", {
            type: "button",
            className: "btn-secondary btn-sm",
            textContent: `Mind a ${list.length} kérdés megnyitása`,
            onClick: () => {
              appState.view = "kerdesek";
              appState.qModule = moduleId;
              syncUrl();
              renderApp();
            }
          })
        ])
      : null
  );
}

/* ========================================================= VIEW 2: 161 TÍPUSKÉRDÉS */
function renderQuestionRow(q) {
  const conf = progress.questionConfidence[q.id] || "none";
  const isOpen = expandedAnswers.has(q.id) || !activeRecallHidden;
  const mod = MODULES.find((m) => m.id === q.moduleId);

  const item = el("article", { className: "qa-item" }, [
    el("div", { className: "qa-top" }, [
      el("div", { className: "qa-meta" }, [
        el("span", { textContent: `#${q.index}` }),
        el("span", { textContent: mod ? `${mod.code}. ${mod.title}` : q.moduleId }),
        el("span", { textContent: q.subtopic })
      ]),
      el("div", { className: "conf-group" }, [
        ...[
          ["tanulom", "Még tanulom"],
          ["gyakorlando", "Gyakorlandó"],
          ["tudom", "Tudom"]
        ].map(([val, lbl]) =>
          el("button", {
            type: "button",
            className: `conf-btn${conf === val ? " is-active" : ""}`,
            "data-conf": val,
            textContent: lbl,
            onClick: () => {
              progress.questionConfidence[q.id] = conf === val ? "none" : val;
              saveProgress();
              renderApp();
            }
          })
        ),
        activeRecallHidden
          ? el("button", {
              type: "button",
              className: "btn-secondary btn-sm",
              textContent: isOpen ? "Elrejtés" : "Magyarázat",
              onClick: () => {
                if (expandedAnswers.has(q.id)) expandedAnswers.delete(q.id);
                else expandedAnswers.add(q.id);
                renderApp();
              }
            })
          : null
      ].filter(Boolean))
    ]),
    el("h3", { className: "qa-question", textContent: q.question })
  ]);

  if (isOpen) {
    const qDetailMount = el("div", { className: "detail-q-mount" });
    const ans = el("div", { className: "qa-answer" }, [
      el("p", { className: "qa-core" }, renderRichText(q.coreIdea)),
      el("p", { className: "qa-text" }, renderRichText(q.explanation)),
      el("p", { className: "qa-example" }, [el("strong", { textContent: "Példa: " }), renderRichText(q.example)]),
      el("p", { className: "qa-tip" }, [el("strong", { textContent: "ZH-tipp: " }), renderRichText(q.examTip)]),
      qDetailMount
    ]);
    if (q.relatedTaskIds?.length) {
      ans.append(
        el("div", { className: "linked-pills", style: "margin-top:8px" },
          q.relatedTaskIds.map((tid) => {
            const task = NAGYZH_TASKS.find((t) => t.id === tid);
            if (!task) return null;
            return el("button", {
              type: "button",
              className: "lab-pill",
              textContent: `NagyZH #${task.order}: ${task.category}`,
              onClick: () => {
                appState.view = "feladatok";
                appState.tModule = task.moduleId;
                syncUrl();
                renderApp();
              }
            });
          }).filter(Boolean)
        )
      );
    }
    item.append(ans);
    hydrateQuestionDetail(qDetailMount, q);
  }
  return item;
}

async function renderQuestionsView(root) {
  root.append(el("p", { className: "lab-note", textContent: "A 161 hivatalos szerves kémia típuskérdés betöltése..." }));
  const questions = await loadQuestions();
  root.innerHTML = "";

  const subtopics = [...new Set(questions.filter((q) => appState.qModule === "all" || q.moduleId === appState.qModule).map((q) => q.subtopic))];
  if (appState.qSubtopic !== "all" && !subtopics.includes(appState.qSubtopic)) {
    appState.qSubtopic = "all";
  }

  const filtered = questions.filter((q) => {
    if (appState.qModule !== "all" && q.moduleId !== appState.qModule) return false;
    if (appState.qSubtopic !== "all" && q.subtopic !== appState.qSubtopic) return false;
    if (appState.qConf !== "all") {
      const c = progress.questionConfidence[q.id] || "none";
      if (appState.qConf === "unmarked") {
        if (c !== "none") return false;
      } else if (c !== appState.qConf) return false;
    }
    return true;
  });

  const knownCnt = questions.filter((q) => progress.questionConfidence[q.id] === "tudom").length;

  root.append(
    el("div", { className: "section-header" }, [
      el("div", {}, [
        el("h2", { textContent: "161 hivatalos típuskérdés" }),
        el("p", { className: "section-sub", textContent: `Kidolgozott első elvű válaszok, példák és ZH-tippek (${knownCnt}/161 jelölve "Tudom"-ként).` })
      ]),
      el("button", {
        type: "button",
        className: activeRecallHidden ? "btn-primary btn-sm" : "btn-secondary btn-sm",
        textContent: activeRecallHidden ? "Aktív felidézés: válaszok rejtve" : "Összes válasz látható",
        onClick: () => {
          activeRecallHidden = !activeRecallHidden;
          renderApp();
        }
      })
    ]),
    el("div", { className: "filter-bar" }, [
      el("div", { className: "filter-field" }, [
        el("label", { for: "q-mod-select", textContent: "Modul szűrése" }),
        el(
          "select",
          {
            id: "q-mod-select",
            className: "filter-select",
            onChange: (e) => {
              appState.qModule = e.target.value;
              appState.qSubtopic = "all";
              qLimit = 25;
              syncUrl();
              renderApp();
            }
          },
          [
            el("option", { value: "all", selected: appState.qModule === "all" ? "selected" : null, textContent: "Mind a 8 modul (161)" }),
            ...MODULES.map((m) =>
              el("option", { value: m.id, selected: appState.qModule === m.id ? "selected" : null, textContent: `${m.code}. ${m.title}` })
            )
          ]
        )
      ]),
      el("div", { className: "filter-field" }, [
        el("label", { for: "q-sub-select", textContent: "Altéma" }),
        el(
          "select",
          {
            id: "q-sub-select",
            className: "filter-select",
            onChange: (e) => {
              appState.qSubtopic = e.target.value;
              qLimit = 25;
              syncUrl();
              renderApp();
            }
          },
          [
            el("option", { value: "all", selected: appState.qSubtopic === "all" ? "selected" : null, textContent: "Minden altéma" }),
            ...subtopics.map((s) =>
              el("option", { value: s, selected: appState.qSubtopic === s ? "selected" : null, textContent: s })
            )
          ]
        )
      ]),
      el("div", { className: "filter-field" }, [
        el("label", { for: "q-conf-select", textContent: "Magabiztosság" }),
        el(
          "select",
          {
            id: "q-conf-select",
            className: "filter-select",
            onChange: (e) => {
              appState.qConf = e.target.value;
              qLimit = 25;
              syncUrl();
              renderApp();
            }
          },
          [
            ["all", "Minden állapot"],
            ["tanulom", "Még tanulom"],
            ["gyakorlando", "Gyakorlandó"],
            ["tudom", "Tudom"],
            ["unmarked", "Még nincs jelölve"]
          ].map(([v, lbl]) => el("option", { value: v, selected: appState.qConf === v ? "selected" : null, textContent: lbl }))
        )
      ])
    ])
  );

  if (!filtered.length) {
    root.append(
      el("div", { className: "empty-state" }, [
        el("h2", { textContent: "Nincs a szűrésnek megfelelő kérdés" }),
        el("p", { textContent: "Válassz másik modult vagy állítsd vissza az alap szűrőt." }),
        el("button", {
          type: "button",
          className: "btn-primary",
          textContent: "Szűrők törlése",
          onClick: () => {
            appState.qModule = "all";
            appState.qSubtopic = "all";
            appState.qConf = "all";
            syncUrl();
            renderApp();
          }
        })
      ])
    );
    return;
  }

  const shown = filtered.slice(0, qLimit);
  root.append(el("div", { className: "qa-list" }, shown.map((q) => renderQuestionRow(q))));

  if (shown.length < filtered.length) {
    root.append(
      el("div", { className: "hero-actions", style: "margin-top:22px" }, [
        el("button", {
          type: "button",
          className: "btn-secondary",
          textContent: `További 25 betöltése (${shown.length}/${filtered.length})`,
          onClick: () => { qLimit += 25; renderApp(); }
        }),
        el("button", {
          type: "button",
          className: "btn-ghost",
          textContent: `Mind a ${filtered.length} mutatása`,
          onClick: () => { qLimit = filtered.length; renderApp(); }
        })
      ])
    );
  }
}

/* ========================================================= VIEW 3: 22 NAGYZH FELADAT */
function renderTasksView(root) {
  const filtered = NAGYZH_TASKS.filter((t) => appState.tModule === "all" || t.moduleId === appState.tModule);
  const doneCnt = Object.values(progress.completedTasks).filter(Boolean).length;

  root.append(
    el("div", { className: "section-header" }, [
      el("div", {}, [
        el("h2", { textContent: "22 hivatalos nagyZH feladattípus" }),
        el("p", { className: "section-sub", textContent: `Lépésről lépésre felépített megoldási tervek és kidolgozott mintadrillek (${doneCnt}/${TOTAL_TASKS} begyakorolva).` })
      ])
    ]),
    el("div", { className: "filter-bar" }, [
      el("div", { className: "filter-field" }, [
        el("label", { for: "t-mod-select", textContent: "Modul szerinti szűrés" }),
        el(
          "select",
          {
            id: "t-mod-select",
            className: "filter-select",
            onChange: (e) => {
              appState.tModule = e.target.value;
              syncUrl();
              renderApp();
            }
          },
          [
            el("option", { value: "all", selected: appState.tModule === "all" ? "selected" : null, textContent: "Mind a 22 feladattípus" }),
            ...MODULES.filter((m) => NAGYZH_TASKS.some((t) => t.moduleId === m.id)).map((m) =>
              el("option", { value: m.id, selected: appState.tModule === m.id ? "selected" : null, textContent: `${m.code}. ${m.title}` })
            )
          ]
        )
      ])
    ]),
    el(
      "div",
      { className: "qa-list" },
      filtered.map((task, idx) => {
        const mod = MODULES.find((m) => m.id === task.moduleId);
        const done = Boolean(progress.completedTasks[task.id]);
        const taskDetailMount = el("div", { className: "detail-task-mount" });
        const autoOpen = appState.tModule !== "all" || idx === 0;
        const detailDisclosure = el(
          "details",
          {
            className: "detail-task-disclosure",
            open: autoOpen ? "" : undefined,
            onToggle: (e) => {
              if (e.currentTarget.open) {
                hydrateTaskDetail(taskDetailMount, task);
              }
            }
          },
          [
            el("summary", { className: "detail-task-summary", textContent: "Részletes megoldási protokoll és extra mintafeladatok" }),
            taskDetailMount
          ]
        );
        if (autoOpen) {
          hydrateTaskDetail(taskDetailMount, task);
        }
        return el("article", { className: "qa-item" }, [
          el("div", { className: "qa-top" }, [
            el("div", { className: "qa-meta" }, [
              el("span", { textContent: `#${task.order} · ${task.category}` }),
              el("span", { textContent: mod ? `${mod.code}. ${mod.title}` : task.moduleId })
            ]),
            el("div", { className: "conf-group" }, [
              el("button", {
                type: "button",
                className: done ? "btn-primary btn-sm" : "btn-secondary btn-sm",
                textContent: done ? "Begyakoroltam" : "Jelölés késznek",
                onClick: () => {
                  progress.completedTasks[task.id] = !done;
                  saveProgress();
                  renderApp();
                }
              }),
              mod
                ? el("button", {
                    type: "button",
                    className: "btn-ghost btn-sm",
                    textContent: "Kapcsolódó labor",
                    onClick: () => {
                      appState.view = "laborok";
                      appState.labId = mod.labId;
                      syncUrl();
                      renderApp();
                    }
                  })
                : null
            ].filter(Boolean))
          ]),
          el("h3", { className: "qa-question", textContent: task.prompt }),
          el("div", { className: "qa-answer" }, [
            el("p", { className: "qa-core", textContent: "Megoldási terv (algoritmus):" }),
            el("ol", { className: "lab-info-list" }, task.blueprintSteps.map((s) => el("li", {}, renderRichText(s)))),
            ...task.workedDrills.map((d) =>
              el("div", { className: "worked-example", style: "margin-top:14px" }, [
                el("h4", { textContent: d.prompt }),
                el("p", { className: "mono-tag", textContent: `Adott: ${d.given}` }),
                el("ol", {}, d.solutionSteps.map((st) => el("li", {}, renderRichText(st)))),
                el("p", { className: "qa-core", textContent: `Végeredmény: ${d.finalAnswer}` }),
                el("p", { className: "qa-tip", textContent: d.trapNote })
              ])
            ),
            detailDisclosure
          ])
        ]);
      })
    )
  );
}

/* ========================================================= VIEW 4: 7 LABOR */
function renderLabsView(root) {
  const activeMeta = LAB_META.find((l) => l.id === appState.labId) || LAB_META[0];
  const mount = el("div");

  root.append(
    el("div", { className: "section-header" }, [
      el("div", {}, [
        el("h2", { textContent: "7 interaktív kémiai laboratórium" }),
        el("p", { className: "section-sub", textContent: "Kísérletezz élő szerkezetekkel, energiadiagramokkal, pH-görbékkel és spektrumokkal." })
      ])
    ]),
    el(
      "div",
      { className: "lab-tabs", role: "tablist", "aria-label": "Laboratórium választó" },
      LAB_META.map((l) =>
        el("button", {
          type: "button",
          role: "tab",
          "aria-selected": l.id === activeMeta.id ? "true" : "false",
          className: `lab-pill${l.id === activeMeta.id ? " is-active" : ""}`,
          textContent: l.shortTitle,
          onClick: () => {
            appState.labId = l.id;
            syncUrl();
            renderApp();
          }
        })
      )
    ),
    el("div", { className: "lab-stage" }, [
      el("div", { className: "lab-stage-head" }, [
        el("h3", { className: "lab-stage-title", textContent: activeMeta.title }),
        el("button", {
          type: "button",
          className: "btn-secondary btn-sm",
          textContent: `Ugrás a modulhoz (${activeMeta.moduleLabel})`,
          onClick: () => {
            appState.view = "tananyag";
            appState.moduleId = activeMeta.moduleId;
            const mod = MODULES.find((m) => m.id === activeMeta.moduleId);
            if (mod) appState.lessonId = mod.lessons[0].id;
            syncUrl();
            renderApp();
          }
        })
      ]),
      mount
    ])
  );

  mountLab(mount, activeMeta.id, {
    state: progress,
    onStateChange: (ev) => {
      if (ev.type === "solveSpectro") {
        progress.solvedSpectro[ev.puzzleId] = ev.choice;
        saveProgress();
      }
    }
  });
}

/* ========================================================= VIEW 5: ALAPOK (Lazy-loaded 52 Foundations Qs) */
async function renderAlapokView(root) {
  root.append(el("p", { className: "lab-note", textContent: "Az 52 darab 1. ZH alapozó kérdés betöltése..." }));
  const items = await loadFoundations();
  root.innerHTML = "";

  const topics = [...new Set(items.map((x) => x.topic))];
  const filtered = items.filter((item) => {
    if (appState.fTopic !== "all" && item.topic !== appState.fTopic) return false;
    if (appState.fOverlapOnly && !item.overlapsOrganic) return false;
    return true;
  });

  root.append(
    el("div", { className: "section-header" }, [
      el("div", {}, [
        el("h2", { textContent: "Alapok (52 db 1. ZH kérdés)" }),
        el("p", { className: "section-sub", textContent: "Általános és fizikai kémiai alapok: a szerves kémiához közvetlenül kapcsolódó 8 kérdés külön is szűrhető." })
      ])
    ]),
    el("div", { className: "filter-bar" }, [
      el("div", { className: "filter-field" }, [
        el("label", { for: "f-topic-select", textContent: "Témakör" }),
        el(
          "select",
          {
            id: "f-topic-select",
            className: "filter-select",
            onChange: (e) => {
              appState.fTopic = e.target.value;
              syncUrl();
              renderApp();
            }
          },
          [
            el("option", { value: "all", selected: appState.fTopic === "all" ? "selected" : null, textContent: "Mind a 7 témakör (52)" }),
            ...topics.map((tp) => el("option", { value: tp, selected: appState.fTopic === tp ? "selected" : null, textContent: tp }))
          ]
        )
      ]),
      el("button", {
        type: "button",
        className: appState.fOverlapOnly ? "btn-primary btn-sm" : "btn-secondary btn-sm",
        textContent: appState.fOverlapOnly ? "Csak szerves átfedések (8): be" : "Csak szerves átfedések (8)",
        onClick: () => {
          appState.fOverlapOnly = !appState.fOverlapOnly;
          syncUrl();
          renderApp();
        }
      })
    ]),
    el(
      "div",
      { className: "qa-list" },
      filtered.map((item) => {
        const mod = item.organicModuleId ? MODULES.find((m) => m.id === item.organicModuleId) : null;
        return el("article", { className: "qa-item" }, [
          el("div", { className: "qa-top" }, [
            el("div", { className: "qa-meta" }, [
              el("span", { textContent: `#${item.num}` }),
              el("span", { textContent: item.topic })
            ]),
            item.overlapsOrganic
              ? el("span", { className: "status-badge is-cobalt", textContent: "Szerves átfedés" })
              : null
          ].filter(Boolean)),
          el("h3", { className: "qa-question", textContent: item.question }),
          el("div", { className: "qa-answer" }, [
            renderMultiline(item.answer),
            item.overlapsOrganic && item.organicNote
              ? el("div", { className: "linked-pills", style: "margin-top:10px" }, [
                  el("span", { className: "qa-core", textContent: `Szerves híd: ${item.organicNote}` }),
                  mod
                    ? el("button", {
                        type: "button",
                        className: "lab-pill",
                        textContent: `${mod.code}. ${mod.title}`,
                        onClick: () => {
                          appState.view = "tananyag";
                          appState.moduleId = mod.id;
                          appState.lessonId = mod.lessons[0].id;
                          syncUrl();
                          renderApp();
                        }
                      })
                    : null
                ].filter(Boolean))
              : null
          ])
        ]);
      })
    )
  );
}

/* ========================================================= Main Render Controller */
let renderSeq = 0;

async function renderApp() {
  const seq = ++renderSeq;
  updateChrome();

  const root = document.getElementById("view-root");
  if (!root) return;
  root.innerHTML = "";

  if (appState.emptyFlag) {
    renderEmptyView(root, "param");
    return;
  }

  if (appState.q.trim()) {
    await renderUnifiedSearch(root);
    return;
  }

  if (appState.view === "tananyag") {
    renderTananyagView(root);
  } else if (appState.view === "kerdesek") {
    await renderQuestionsView(root);
  } else if (appState.view === "feladatok") {
    renderTasksView(root);
  } else if (appState.view === "laborok") {
    renderLabsView(root);
  } else if (appState.view === "alapok") {
    await renderAlapokView(root);
  }

  if (seq !== renderSeq) return;
}

/* ========================================================= Event Wiring & Init */
function initEvents() {
  // OS-aware keyboard hint
  const kbd = document.getElementById("search-kbd");
  if (kbd) {
    const isMac = /Mac|iPhone|iPad/i.test(navigator.platform || navigator.userAgent || "");
    kbd.textContent = isMac ? "⌘K" : "Ctrl+K";
  }

  // View navigation buttons
  document.querySelectorAll("[data-nav-view]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      appState.view = btn.dataset.navView;
      appState.emptyFlag = false;
      appState.q = "";
      syncUrl();
      renderApp();
      document.getElementById("mobile-menu")?.close();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  // Hero buttons
  document.getElementById("hero-start-btn")?.addEventListener("click", () => {
    appState.view = "tananyag";
    appState.moduleId = MODULES[0].id;
    appState.lessonId = MODULES[0].lessons[0].id;
    syncUrl();
    renderApp();
    document.getElementById("lesson-reader")?.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  document.getElementById("hero-labs-btn")?.addEventListener("click", () => {
    appState.view = "laborok";
    syncUrl();
    renderApp();
  });

  // Search inputs (debounced lightly)
  let searchTimer = null;
  function handleSearchInput(val) {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      appState.q = val;
      appState.emptyFlag = false;
      syncUrl();
      renderApp();
    }, 120);
  }

  document.getElementById("global-search")?.addEventListener("input", (e) => handleSearchInput(e.target.value));
  document.getElementById("mobile-search-input")?.addEventListener("input", (e) => handleSearchInput(e.target.value));

  // Mobile search drawer toggle
  const mobSearchDrawer = document.getElementById("mobile-search-drawer");
  const mobSearchBtn = document.getElementById("mobile-search-btn");
  mobSearchBtn?.addEventListener("click", () => {
    if (!mobSearchDrawer) return;
    const open = !mobSearchDrawer.hidden;
    mobSearchDrawer.hidden = open;
    mobSearchBtn.setAttribute("aria-expanded", String(!open));
    if (!open) document.getElementById("mobile-search-input")?.focus();
  });
  document.getElementById("mobile-search-close")?.addEventListener("click", () => {
    if (mobSearchDrawer) mobSearchDrawer.hidden = true;
    mobSearchBtn?.setAttribute("aria-expanded", "false");
  });

  // Mobile bottom-sheet dialog
  const mobMenu = document.getElementById("mobile-menu");
  const sheetMods = document.getElementById("sheet-modules");
  if (sheetMods) {
    sheetMods.append(
      ...MODULES.map((m) =>
        el("button", {
          type: "button",
          className: "lab-pill",
          textContent: `${m.code}. ${m.title.split(" ")[0]}`,
          onClick: () => {
            appState.view = "tananyag";
            appState.moduleId = m.id;
            appState.lessonId = m.lessons[0].id;
            appState.emptyFlag = false;
            appState.q = "";
            syncUrl();
            renderApp();
            mobMenu?.close();
            document.getElementById("lesson-reader")?.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        })
      )
    );
  }
  document.getElementById("mobile-menu-btn")?.addEventListener("click", () => mobMenu?.showModal());
  document.getElementById("mobile-menu-close")?.addEventListener("click", () => mobMenu?.close());

  // Progress dialog
  const progDlg = document.getElementById("progress-dialog");
  document.getElementById("mastery-btn")?.addEventListener("click", () => {
    renderProgressDialog();
    progDlg?.showModal();
  });
  document.getElementById("sheet-progress-btn")?.addEventListener("click", () => {
    mobMenu?.close();
    renderProgressDialog();
    progDlg?.showModal();
  });
  document.getElementById("progress-close")?.addEventListener("click", () => progDlg?.close());

  // Reader mode controls
  function setReaderMode(on) {
    appState.readerMode = Boolean(on);
    syncUrl();
    renderApp();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  document.getElementById("reader-mode-btn")?.addEventListener("click", () => setReaderMode(!appState.readerMode));
  document.getElementById("reader-exit-btn")?.addEventListener("click", () => setReaderMode(false));
  document.getElementById("sheet-reader-btn")?.addEventListener("click", () => {
    mobMenu?.close();
    setReaderMode(!appState.readerMode);
  });
  function stepLessonInReader(delta) {
    const mod = MODULES.find((m) => m.id === appState.moduleId) || MODULES[0];
    const idx = mod.lessons.findIndex((l) => l.id === appState.lessonId);
    const modIdx = MODULES.findIndex((m) => m.id === mod.id);
    if (delta < 0) {
      if (idx > 0) appState.lessonId = mod.lessons[idx - 1].id;
      else if (modIdx > 0) {
        const pm = MODULES[modIdx - 1];
        appState.moduleId = pm.id;
        appState.lessonId = pm.lessons[pm.lessons.length - 1].id;
      }
    } else {
      if (idx < mod.lessons.length - 1) appState.lessonId = mod.lessons[idx + 1].id;
      else if (modIdx < MODULES.length - 1) {
        const nm = MODULES[modIdx + 1];
        appState.moduleId = nm.id;
        appState.lessonId = nm.lessons[0].id;
      }
    }
    appState.view = "tananyag";
    syncUrl();
    renderApp();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  document.getElementById("reader-prev-btn")?.addEventListener("click", () => stepLessonInReader(-1));
  document.getElementById("reader-next-btn")?.addEventListener("click", () => stepLessonInReader(1));

  // Keyboard shortcuts (Ctrl+K / Cmd+K or / outside inputs, Esc exits reader mode)
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && appState.readerMode && !document.querySelector("dialog[open]")) {
      setReaderMode(false);
    } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      const desk = document.getElementById("global-search");
      if (desk && desk.offsetParent !== null) {
        desk.focus();
      } else {
        if (mobSearchDrawer) mobSearchDrawer.hidden = false;
        document.getElementById("mobile-search-input")?.focus();
      }
    } else if (e.key === "/" && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || "")) {
      const desk = document.getElementById("global-search");
      if (desk && desk.offsetParent !== null) {
        e.preventDefault();
        desk.focus();
      }
    }
  });

  window.addEventListener("popstate", () => {
    appState = readUrlState();
    renderApp();
  });

  // Floating hero specimen
  mountHeroSpecimen(document.getElementById("hero-specimen"), (labId) => {
    appState.view = "laborok";
    appState.labId = labId;
    appState.emptyFlag = false;
    syncUrl();
    renderApp();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

initEvents();
renderApp();
