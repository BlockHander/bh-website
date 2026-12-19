const state = {
  boot: null,
  route: { name: "courses", params: {} },
  topicFilter: "all",
  searchQuery: "",
  feedSort: "recent",
  feedPage: 1,
  filesKind: "files",
  filesPage: 1,
  filesLocalOnly: false,
  courseCache: new Map(),
  completedLessons: new Set(JSON.parse(localStorage.getItem("fegyvertar_completed_lessons") || "[]")),
  collapsedGroups: new Set(JSON.parse(localStorage.getItem("fegyvertar_collapsed_groups") || "[]")),
  collapsedSections: new Set(),
  lastLesson: JSON.parse(localStorage.getItem("fegyvertar_last_lesson") || "null"),
  lastRoute: localStorage.getItem("fegyvertar_last_route") || "",
  videoProgress: JSON.parse(localStorage.getItem("fegyvertar_video_progress") || "{}"),
};

const $ = (sel) => document.querySelector(sel);
const esc = (v) =>
  String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function fmtDate(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return String(iso).slice(0, 10);
  return d.toLocaleDateString("hu-HU", { year: "numeric", month: "short", day: "numeric" });
}

function fmtBytes(bytes) {
  const n = Number(bytes || 0);
  if (!n) return "0 B";
  const units = ["B", "KB", "MB", "GB"];
  const i = Math.min(Math.floor(Math.log(n) / Math.log(1024)), units.length - 1);
  return `${(n / 1024 ** i).toFixed(i > 1 ? 1 : 0)} ${units[i]}`;
}

function initials(name) {
  return (
    String(name || "F")
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase() || "")
      .join("") || "F"
  );
}

function renderAvatar(name, url, size = 34) {
  const img = url && !String(url).includes("/rails/active_storage/")
    ? `<img src="${esc(url)}" alt="" width="${size}" height="${size}" loading="lazy" onerror="this.remove()" />`
    : "";
  return `<div class="avatar" style="width:${size}px;height:${size}px;font-size:${Math.round(size * 0.36)}px;"><span>${esc(initials(name))}</span>${img}</div>`;
}

function saveCompleted() {
  localStorage.setItem("fegyvertar_completed_lessons", JSON.stringify([...state.completedLessons]));
}

function toggleLessonComplete(lessonId) {
  const id = String(lessonId);
  if (state.completedLessons.has(id)) state.completedLessons.delete(id);
  else state.completedLessons.add(id);
  saveCompleted();
}

function saveVideoProgress(lessonId, currentTime, duration, watched = false) {
  const id = String(lessonId);
  const prev = state.videoProgress[id] || {};
  state.videoProgress[id] = {
    currentTime: Number(currentTime || prev.currentTime || 0),
    duration: Number(duration || prev.duration || 0),
    watched: Boolean(watched || prev.watched),
    updatedAt: Date.now(),
  };
  try {
    localStorage.setItem("fegyvertar_video_progress", JSON.stringify(state.videoProgress));
  } catch {}
}

function markLessonCompleteInPlace(lessonId, flatLessons) {
  const id = String(lessonId);
  if (state.completedLessons.has(id)) return;
  state.completedLessons.add(id);
  saveCompleted();

  const checkBtn = document.querySelector(`.lesson-check[data-toggle-lesson="${CSS.escape(id)}"]`);
  if (checkBtn) checkBtn.classList.add("completed");

  const doneCount = flatLessons.filter((l) => state.completedLessons.has(l.id)).length;
  const totalCount = flatLessons.length;
  const pct = totalCount ? Math.round((doneCount / totalCount) * 100) : 0;

  const label = $("#course-progress-label");
  if (label) {
    label.textContent = `${doneCount} / ${totalCount} lecke kész`;
    const pctSpan = label.nextElementSibling;
    if (pctSpan) pctSpan.textContent = `${pct}%`;
  }
  const fill = $("#course-progress-fill");
  if (fill) fill.style.width = `${pct}%`;

  const mobBtn = $("#mobile-curriculum-toggle");
  if (mobBtn) mobBtn.textContent = `Tananyag (${doneCount}/${totalCount})`;

  const completeBtn = $("#mark-complete-btn");
  if (completeBtn) {
    completeBtn.classList.remove("btn-primary");
    completeBtn.classList.add("btn-completed");
    completeBtn.textContent = "✓ Teljesítve";
  }
}

let activeIframeLesson = null;

function normalizeVideoUrl(url) {
  const raw = String(url || "").trim();
  if (!raw) return "";
  try {
    const u = new URL(raw);
    if (/^(iframe|player)\.mediadelivery\.net$/i.test(u.hostname) && u.pathname.startsWith("/embed/")) {
      u.hostname = "player.mediadelivery.net";
      u.protocol = "https:";
      if (!u.searchParams.has("autoplay")) u.searchParams.set("autoplay", "false");
      if (!u.searchParams.has("preload")) u.searchParams.set("preload", "true");
      return u.toString();
    }
  } catch {}
  return raw;
}

function subscribeBunnyEvents(iframe) {
  if (!iframe || !iframe.contentWindow) return;
  for (const ev of ["timeupdate", "ended"]) {
    iframe.contentWindow.postMessage(
      JSON.stringify({ context: "player.js", method: "addEventListener", value: ev }),
      "*"
    );
  }
}

window.addEventListener("message", (event) => {
  if (!activeIframeLesson) return;
  if (!String(event.origin || "").includes("mediadelivery.net")) return;
  let msg = event.data;
  if (typeof msg === "string") {
    try { msg = JSON.parse(msg); } catch { return; }
  }
  if (!msg || typeof msg !== "object") return;
  const { lessonId, flatLessons } = activeIframeLesson;
  if (msg.event === "ready") {
    subscribeBunnyEvents($("#video-theater-inner iframe"));
  } else if (msg.event === "timeupdate" && msg.value) {
    const secs = Number(msg.value.seconds || 0);
    const dur = Number(msg.value.duration || 0);
    if (dur > 0) {
      const watched = secs / dur >= 0.9;
      saveVideoProgress(lessonId, secs, dur, watched);
      if (watched) markLessonCompleteInPlace(lessonId, flatLessons);
    }
  } else if (msg.event === "ended") {
    const prev = state.videoProgress[String(lessonId)] || {};
    saveVideoProgress(lessonId, prev.duration || prev.currentTime || 0, prev.duration || 0, true);
    markLessonCompleteInPlace(lessonId, flatLessons);
  }
});

const ARCHIVE_PROXY_BASE = "https://fegyvertar-private-proxy.vercel.app/api/archive";
const ARCHIVE_PREFIX = "downloads/fegyvertar-2026-12-13/";
const signedStreamCache = new Map();
let archiveProxyUnavailableUntil = 0;

async function requestSignedArchiveUrl(relPath) {
  if (!relPath) return null;
  const now = Date.now();
  if (now < archiveProxyUnavailableUntil) return null;
  const cached = signedStreamCache.get(relPath);
  if (cached && cached.expiresAt - now > 5 * 60 * 1000) return cached.url;
  const accessKey = window.FegyvertarCrypto?.getActiveKey?.() || "";
  if (!accessKey) return null;
  try {
    const url = `${ARCHIVE_PROXY_BASE}?action=sign&path=${encodeURIComponent(ARCHIVE_PREFIX + relPath.replace(/^\/+/, ""))}`;
    const res = await fetch(url, { headers: { Authorization: `Bearer ${accessKey}` }, cache: "no-store" });
    if (!res.ok) {
      if (res.status === 401 || res.status === 403 || res.status === 503) {
        archiveProxyUnavailableUntil = now + 5 * 60 * 1000;
      }
      return null;
    }
    const data = await res.json();
    if (!data?.url) return null;
    signedStreamCache.set(relPath, { url: data.url, expiresAt: Number(data.expiresAt || now + 3600_000) });
    return data.url;
  } catch {
    archiveProxyUnavailableUntil = now + 60 * 1000;
    return null;
  }
}

function mediaErrorMessage(error) {
  switch (error?.code) {
    case 1: return "A videó betöltése megszakadt.";
    case 2: return "Hálózati hiba történt a videó betöltése közben.";
    case 3: return "A videófájl nem dekódolható ebben a böngészőben.";
    case 4: return "A videófájl nem érhető el vagy a formátuma nem támogatott.";
    default: return "Az archivált videó nem tölthető be.";
  }
}

function renderArchiveVideoMarkup(signedUrl, fallbackUrl = "", { autoplay = false } = {}) {
  const hasFallback = Boolean(fallbackUrl && /^https?:\/\//i.test(fallbackUrl));
  const openUrl = hasFallback ? normalizeVideoUrl(fallbackUrl) : signedUrl;
  return `
    <div class="video-player-wrap" data-video-state="${autoplay ? "loading" : "idle"}">
      <video controls ${autoplay ? "autoplay" : ""} playsinline preload="metadata" src="${esc(signedUrl)}"></video>
      <div class="video-status-overlay video-loading-overlay" aria-live="polite">
        <div class="spinner video-spinner" aria-hidden="true"></div>
        <span>Videó betöltése...</span>
      </div>
      <div class="video-status-overlay video-error-overlay" role="alert">
        <div class="video-error-icon" aria-hidden="true">!</div>
        <h3>Nem sikerült elindítani az archivált videót</h3>
        <p data-video-error-text>Az archivált videó jelenleg nem érhető el.</p>
        <div class="video-placeholder-actions">
          <button type="button" class="btn btn-primary" data-video-retry>Újrapróbálás</button>
          ${hasFallback ? `<button type="button" class="btn" data-video-fallback>Online lejátszó</button>` : ""}
          <a class="btn" href="${esc(openUrl)}" target="_blank" rel="noreferrer">Megnyitás új lapon ↗</a>
        </div>
      </div>
    </div>`;
}

function bindArchiveVideoState(wrap, { fallbackUrl = "", autoplay = false, onIframeReady = null } = {}) {
  if (!wrap) return;
  const video = wrap.querySelector("video");
  if (!video) return;
  const errorText = wrap.querySelector("[data-video-error-text]");
  const retryBtn = wrap.querySelector("[data-video-retry]");
  const fallbackBtn = wrap.querySelector("[data-video-fallback]");
  const originalSrc = video.getAttribute("src") || "";

  let wantsPlay = Boolean(autoplay);
  let stallTimer = 0;

  const setState = (next) => { wrap.dataset.videoState = next; };
  const clearStallTimer = () => { if (stallTimer) { window.clearTimeout(stallTimer); stallTimer = 0; } };
  const showError = (msg) => {
    clearStallTimer();
    if (errorText) errorText.textContent = msg || mediaErrorMessage(video.error);
    setState("error");
  };
  const scheduleLoading = () => {
    clearStallTimer();
    if (wrap.dataset.videoState === "error") return;
    if (video.readyState < 3) setState("loading");
  };

  video.addEventListener("play", () => { wantsPlay = true; if (video.readyState < 3) scheduleLoading(); });
  video.addEventListener("loadstart", () => { if (wantsPlay) scheduleLoading(); });
  video.addEventListener("waiting", () => { if (wantsPlay) scheduleLoading(); });
  video.addEventListener("seeking", () => { if (wantsPlay || video.currentTime > 0) scheduleLoading(); });
  video.addEventListener("stalled", () => {
    if (!wantsPlay) return;
    scheduleLoading();
    stallTimer = window.setTimeout(() => {
      if (video.readyState < 2 && wrap.dataset.videoState === "loading") {
        showError("A videó betöltése túllépte az időkorlátot.");
      }
    }, 15000);
  });
  for (const ev of ["canplay", "playing", "loadeddata", "seeked", "ended"]) {
    video.addEventListener(ev, () => { clearStallTimer(); if (wrap.dataset.videoState !== "error") setState("ready"); });
  }
  video.addEventListener("pause", () => { clearStallTimer(); if (wrap.dataset.videoState === "loading") setState("idle"); });
  video.addEventListener("error", () => showError(mediaErrorMessage(video.error)));
  if (video.error) showError(mediaErrorMessage(video.error));

  retryBtn?.addEventListener("click", () => {
    clearStallTimer();
    wantsPlay = true;
    setState("loading");
    video.setAttribute("src", originalSrc);
    video.load();
    const p = video.play();
    if (p && typeof p.catch === "function") p.catch(() => {});
  });

  fallbackBtn?.addEventListener("click", () => {
    clearStallTimer();
    const host = wrap.parentElement;
    if (!host || !fallbackUrl) return;
    try { video.pause(); video.removeAttribute("src"); video.load(); } catch {}
    host.innerHTML = `<iframe referrerpolicy="no-referrer" style="width:100%;height:100%;border:0;display:block;background:#000;" src="${esc(normalizeVideoUrl(fallbackUrl))}" allowfullscreen allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture; fullscreen"></iframe>`;
    const iframe = host.querySelector("iframe");
    if (iframe && typeof onIframeReady === "function") onIframeReady(iframe);
  });
}

function attachVideoWatchTracker(lessonId, flatLessons, fallbackUrl = "") {
  activeIframeLesson = null;
  const wrap = $("#video-theater-inner .video-player-wrap");
  const video = $(".lesson-theater-inner video");
  if (video) {
    if (wrap) {
      bindArchiveVideoState(wrap, {
        fallbackUrl,
        onIframeReady: (iframe) => {
          activeIframeLesson = { lessonId: String(lessonId), flatLessons };
          iframe.addEventListener("load", () => subscribeBunnyEvents(iframe));
          subscribeBunnyEvents(iframe);
        },
      });
    }
    const saved = state.videoProgress[String(lessonId)];
    video.addEventListener("loadedmetadata", () => {
      if (saved && saved.currentTime > 2 && video.duration && saved.currentTime < video.duration - 5) {
        try { video.currentTime = saved.currentTime; } catch {}
      }
    }, { once: true });
    let lastSave = 0;
    video.addEventListener("timeupdate", () => {
      const now = Date.now();
      const dur = video.duration || 0;
      const cur = video.currentTime || 0;
      const watched = dur > 0 && cur / dur >= 0.9;
      if (watched || now - lastSave > 2000) {
        lastSave = now;
        saveVideoProgress(lessonId, cur, dur, watched);
      }
      if (watched) markLessonCompleteInPlace(lessonId, flatLessons);
    });
    video.addEventListener("ended", () => {
      saveVideoProgress(lessonId, video.duration || video.currentTime || 0, video.duration || 0, true);
      markLessonCompleteInPlace(lessonId, flatLessons);
    });
    return;
  }
  const iframe = $("#video-theater-inner iframe");
  if (iframe) {
    activeIframeLesson = { lessonId: String(lessonId), flatLessons };
    iframe.addEventListener("load", () => subscribeBunnyEvents(iframe));
    subscribeBunnyEvents(iframe);
  }
}

async function apiGet(url) {
  return window.FegyvertarCrypto.apiGet(url);
}

/* Theme */
function initTheme() {
  const saved = localStorage.getItem("fegyvertar_theme") || "light";
  applyTheme(saved);
  $("#theme-toggle").addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    localStorage.setItem("fegyvertar_theme", next);
  });
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  $("#theme-icon-sun").hidden = theme === "dark";
  $("#theme-icon-moon").hidden = theme !== "dark";
}

/* Mobile Sidebar */
function initMobileNav() {
  const btn = $("#mobile-nav-btn");
  const sidebar = $("#community-sidebar");
  const backdrop = $("#sidebar-backdrop");
  const close = () => {
    sidebar.classList.remove("open");
    backdrop.hidden = true;
    btn.setAttribute("aria-expanded", "false");
  };
  btn.addEventListener("click", () => {
    const open = !sidebar.classList.contains("open");
    sidebar.classList.toggle("open", open);
    backdrop.hidden = !open;
    btn.setAttribute("aria-expanded", String(open));
  });
  backdrop.addEventListener("click", close);
  sidebar.addEventListener("click", (e) => {
    if (e.target.closest("a")) close();
  });
}

/* Sidebar Rendering */
function renderSidebar() {
  const { space_groups: groups, spaces, courses } = state.boot;
  const courseBySlug = new Map(courses.map((c) => [c.slug, c]));
  const byGroup = new Map();
  for (const s of spaces) {
    const gid = s.space_group_id || "other";
    if (!byGroup.has(gid)) byGroup.set(gid, []);
    byGroup.get(gid).push(s);
  }

  const container = $("#sidebar-groups");
  container.innerHTML = groups
    .filter((g) => byGroup.has(g.id))
    .map((g) => {
      const items = byGroup.get(g.id);
      const collapsed = state.collapsedGroups.has(g.id);
      return `
        <div class="space-group ${collapsed ? "collapsed" : ""}" data-group-id="${esc(g.id)}">
          <button type="button" class="space-group-toggle" aria-expanded="${!collapsed}">
            <span>${esc(g.name)}</span>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
          </button>
          <div class="space-group-list">
            <div class="space-group-list-inner">
              ${items
                .map((s) => {
                  const isCourse = s.post_type === "course" && courseBySlug.has(s.slug);
                  const href = isCourse ? `#/course/${encodeURIComponent(s.slug)}` : `#/space/${encodeURIComponent(s.id)}`;
                  const icon = s.custom_emoji_url
                    ? `<img src="${esc(s.custom_emoji_url)}" alt="" width="16" height="16" loading="lazy" onerror="this.remove()" />`
                    : esc(s.emoji || (s.post_type === "course" ? "🎓" : s.post_type === "event" ? "📅" : "#"));
                  const badge = s.posts_count ? `<span class="space-item-badge">${s.posts_count}</span>` : "";
                  return `
                    <a class="space-item" href="${href}" data-space-id="${esc(s.id)}" data-course-slug="${isCourse ? esc(s.slug) : ""}">
                      <span class="space-item-icon">${icon}</span>
                      <span class="space-item-name">${esc(s.name)}</span>
                      ${badge}
                    </a>`;
                })
                .join("")}
            </div>
          </div>
        </div>`;
    })
    .join("");

  container.querySelectorAll(".space-group-toggle").forEach((btn) => {
    btn.addEventListener("click", () => {
      const group = btn.closest(".space-group");
      const gid = group.dataset.groupId;
      const nextCollapsed = !group.classList.contains("collapsed");
      group.classList.toggle("collapsed", nextCollapsed);
      btn.setAttribute("aria-expanded", String(!nextCollapsed));
      if (nextCollapsed) state.collapsedGroups.add(gid);
      else state.collapsedGroups.delete(gid);
      localStorage.setItem("fegyvertar_collapsed_groups", JSON.stringify([...state.collapsedGroups]));
    });
  });
}

function updateActiveNav() {
  const { name, params } = state.route;
  document.querySelectorAll(".top-tab").forEach((el) => {
    el.classList.toggle("active", el.dataset.route === name || (name === "course" && el.dataset.route === "courses"));
  });
  document.querySelectorAll(".sidebar-link").forEach((el) => {
    el.classList.toggle("active", el.dataset.nav === name);
  });
  document.querySelectorAll(".space-item").forEach((el) => {
    const active =
      (name === "space" && el.dataset.spaceId === params.spaceId) ||
      (name === "course" && el.dataset.courseSlug && el.dataset.courseSlug === params.courseId);
    el.classList.toggle("active", Boolean(active));
  });
  $("#app-shell").classList.toggle("course-player-mode", name === "course");
}

/* Router with FEEL View Transitions */
function routeDirection(fromRoute, toRoute) {
  if (!fromRoute) return "fade";
  if (fromRoute.name === "courses" && toRoute.name === "course") return "forward";
  if (fromRoute.name === "course" && toRoute.name === "courses") return "back";
  if (fromRoute.name === "course" && toRoute.name === "course" && fromRoute.params.courseId === toRoute.params.courseId) return "fade";
  if (toRoute.name === "course") return "forward";
  if (fromRoute.name === "course") return "back";
  return "fade";
}

function parseHash() {
  const raw = (location.hash || "#/courses").replace(/^#/, "");
  const parts = raw.split("/").filter(Boolean).map(decodeURIComponent);
  if (parts[0] === "feed") return { name: "feed", params: {} };
  if (parts[0] === "space" && parts[1]) return { name: "space", params: { spaceId: parts[1] } };
  if (parts[0] === "course" && parts[1]) {
    return { name: "course", params: { courseId: parts[1], lessonId: parts[3] || "" } };
  }
  if (parts[0] === "files") return { name: "files", params: {} };
  return { name: "courses", params: {} };
}

async function renderCurrentRoute() {
  updateActiveNav();
  const stage = $("#main-stage");
  try {
    if (state.route.name === "courses") await renderCoursesDirectory();
    else if (state.route.name === "course") await renderCoursePlayer(state.route.params.courseId, state.route.params.lessonId);
    else if (state.route.name === "feed") await renderFeed("");
    else if (state.route.name === "space") await renderFeed(state.route.params.spaceId);
    else if (state.route.name === "files") await renderFilesArchive();
  } catch (err) {
    stage.innerHTML = `<div class="page-container"><div class="empty-box"><h2>Hiba történt</h2><p>${esc(err.message)}</p></div></div>`;
  }
}

async function navigate(skipTransition = false) {
  const prevRoute = state.boot ? state.route : null;
  const nextRoute = parseHash();
  const dir = routeDirection(prevRoute, nextRoute);
  state.route = nextRoute;
  if (location.hash) {
    state.lastRoute = location.hash;
    localStorage.setItem("fegyvertar_last_route", location.hash);
  }

  const isSame = prevRoute && prevRoute.name === nextRoute.name && prevRoute.params.courseId === nextRoute.params.courseId && prevRoute.params.lessonId === nextRoute.params.lessonId && prevRoute.params.spaceId === nextRoute.params.spaceId;
  if (!skipTransition && !isSame) {
    const stage = $("#main-stage");
    document.documentElement.dataset.feelNav = dir;
    stage.removeAttribute("data-feel");
    stage.classList.remove("feel-stage-forward", "feel-stage-back", "feel-stage-fade");
    void stage.offsetWidth;
    stage.classList.add(`feel-stage-${dir}`);
    stage.setAttribute("data-feel", "page");
  }
  await renderCurrentRoute();
}

/* Courses Directory */
async function renderCoursesDirectory() {
  const { courses, course_topics: topics, manifest } = state.boot;
  const q = state.searchQuery.trim().toLowerCase();
  const totals = manifest.totals || {};

  const filtered = courses.filter((c) => {
    if (state.topicFilter !== "all") {
      const groupMatch = c.space_group_name === state.topicFilter || (c.topics || []).some((t) => String(t.name || t) === state.topicFilter);
      if (!groupMatch) return false;
    }
    if (q) {
      const hay = `${c.name} ${c.space_group_name} ${c.description}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const resume = state.lastLesson || (courses[0] ? {
    courseSlug: courses[0].slug || courses[0].id,
    courseName: courses[0].name,
    lessonId: "",
    lessonName: `${courses[0].section_count} szekció · ${courses[0].lesson_count} lecke`,
    kicker: courses[0].space_group_name || "KEZDÉS",
  } : null);

  const resumeHref = resume
    ? resume.lessonId
      ? `#/course/${encodeURIComponent(resume.courseSlug)}/lesson/${encodeURIComponent(resume.lessonId)}`
      : `#/course/${encodeURIComponent(resume.courseSlug)}`
    : "#/courses";

  const topicButtons = [
    `<button type="button" data-feel="press" class="topic-pill ${state.topicFilter === "all" ? "active" : ""}" data-topic="all">Összes (${courses.length})</button>`,
    ...topics.map(
      (t) =>
        `<button type="button" data-feel="press" class="topic-pill ${state.topicFilter === t.name ? "active" : ""}" data-topic="${esc(t.name)}">${esc(t.name)}</button>`
    ),
  ].join("");

  const cardsHtml = filtered.length
    ? filtered
        .map((c) => {
          const imgUrl = c.cover_image_url || c.thumbnail_image_url;
          const total = c.lesson_count || 0;
          const cached = state.courseCache.get(c.slug) || state.courseCache.get(c.id);
          let pct = 0;
          let progressLabel = "Kurzus megnyitása";
          if (cached?.sections) {
            const allLessons = cached.sections.flatMap((s) => s.lessons || []);
            const done = allLessons.filter((l) => state.completedLessons.has(l.id)).length;
            pct = allLessons.length ? Math.round((done / allLessons.length) * 100) : 0;
            if (done > 0) progressLabel = `${done} / ${allLessons.length} kész (${pct}%)`;
          }
          return `
            <article class="course-card" tabindex="0" data-feel="press" data-feel-size="large" data-course-slug="${esc(c.slug || c.id)}">
              <div class="course-cover">
                <div class="course-cover-fallback"><span>${esc(c.name)}</span></div>
                ${
                  imgUrl
                    ? `<img src="${esc(imgUrl)}" alt="${esc(c.name)}" width="480" height="270" loading="lazy" onerror="this.remove()" />`
                    : ""
                }
              </div>
              <div class="course-card-body">
                ${c.space_group_name ? `<div class="course-card-kicker">${esc(c.space_group_name)}</div>` : ""}
                <h2 class="course-card-title">${esc(c.name)}</h2>
                <div class="course-card-meta">${c.section_count} szekció · ${total} lecke</div>
                ${c.description ? `<p class="course-card-desc">${esc(c.description)}</p>` : ""}
                <div class="course-progress-wrap">
                  <div class="course-progress-row">
                    <span>${esc(progressLabel)}</span>
                    <span>→</span>
                  </div>
                  <div class="progress-track"><div class="progress-fill" style="width: ${pct}%"></div></div>
                </div>
              </div>
            </article>`;
        })
        .join("")
    : `<div class="empty-box"><h3>Nincs találat</h3><p>Próbálj más keresési kifejezést vagy kategóriát.</p></div>`;

  $("#main-stage").innerHTML = `
    <section class="studio-hero hero-courses">
      <div class="studio-hero-inner">
        <h1 class="studio-hero-title">Fegyvertár<br />Kurzusok</h1>
        <p class="studio-hero-sub">${courses.length} gyakorlati képzés és ${totals.lesson_bodies || 1958} lecke. Folytasd ott, ahol abbahagytad.</p>
      </div>
    </section>

    ${
      resume
        ? `<div class="seam-float-wrap">
            <div class="seam-float-card">
              <div>
                <div class="seam-kicker">${state.lastLesson ? "FOLYTATÁS" : "AJÁNLOTT KEZDÉS"} · ${esc(resume.kicker)}</div>
                <div class="seam-title">${esc(resume.courseName)}: ${esc(resume.lessonName)}</div>
              </div>
              <a class="btn btn-primary" href="${resumeHref}">Lecke megnyitása →</a>
            </div>
          </div>`
        : ""
    }

    <div class="page-container">
      <div class="topic-pills">${topicButtons}</div>
      <div class="courses-grid">${cardsHtml}</div>
    </div>`;

  $("#main-stage").querySelectorAll(".topic-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.topicFilter = btn.dataset.topic;
      renderCoursesDirectory();
    });
  });

  $("#main-stage").querySelectorAll(".course-card").forEach((card) => {
    const go = () => {
      location.hash = `#/course/${encodeURIComponent(card.dataset.courseSlug)}`;
    };
    card.addEventListener("click", go);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        go();
      }
    });
  });
}

/* Split Course Player */
async function getCourseData(courseId) {
  if (state.courseCache.has(courseId)) return state.courseCache.get(courseId);
  const data = await apiGet(`/api/course?id=${encodeURIComponent(courseId)}`);
  if (data.found) state.courseCache.set(courseId, data);
  return data;
}

async function renderCoursePlayer(courseId, requestedLessonId) {
  const data = await getCourseData(courseId);
  if (!data.found) {
    $("#main-stage").innerHTML = `<div class="page-container"><div class="empty-box"><h2>A kurzus nem található</h2><a class="btn" href="#/courses">Vissza a kurzusokhoz</a></div></div>`;
    return;
  }

  const { course, sections } = data;
  const flatLessons = [];
  sections.forEach((sec) => {
    sec.lessons.forEach((les) => flatLessons.push({ ...les, sectionName: sec.name, sectionId: sec.id }));
  });

  const activeLesson =
    flatLessons.find((l) => l.id === requestedLessonId) ||
    flatLessons.find((l) => l.has_body) ||
    flatLessons[0] ||
    null;

  if (activeLesson) {
    state.lastLesson = {
      courseSlug: course.slug || course.id,
      courseName: course.name,
      lessonId: activeLesson.id,
      lessonName: activeLesson.name,
      kicker: course.space_group_name || "KURZUS",
    };
    localStorage.setItem("fegyvertar_last_lesson", JSON.stringify(state.lastLesson));
  }

  const totalCount = flatLessons.length;
  const doneCount = flatLessons.filter((l) => state.completedLessons.has(l.id)).length;
  const pct = totalCount ? Math.round((doneCount / totalCount) * 100) : 0;

  const sectionsHtml = sections
    .map((sec) => {
      const collapsed = state.collapsedSections.has(sec.id);
      return `
        <div class="curriculum-section ${collapsed ? "collapsed" : ""}" data-section-id="${esc(sec.id)}">
          <button type="button" class="section-header-btn" aria-expanded="${!collapsed}">
            <span>${esc(sec.name)}</span>
            <span class="sec-count">${sec.lessons.length}</span>
          </button>
          <div class="section-lessons">
            <div class="section-lessons-inner">
              ${sec.lessons
                .map((les) => {
                  const isDone = state.completedLessons.has(les.id);
                  const isActive = activeLesson && les.id === activeLesson.id;
                  const badges = [];
                  if (les.has_video) badges.push("Videó");
                  if (les.content_kind === "quiz") badges.push("Kvíz");
                  if (!les.has_body) badges.push("Nem archivált");
                  return `
                    <div class="lesson-nav-item ${isActive ? "active" : ""}" data-lesson-id="${esc(les.id)}">
                      <button type="button" class="lesson-check ${isDone ? "completed" : ""}" data-toggle-lesson="${esc(les.id)}" title="Teljesítve jelölés">
                        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l4 4L19 7"/></svg>
                      </button>
                      <div class="lesson-nav-text">
                        <div>${esc(les.name)}</div>
                        ${badges.length ? `<div class="lesson-nav-badges">${badges.join(" · ")}</div>` : ""}
                      </div>
                    </div>`;
                })
                .join("")}
            </div>
          </div>
        </div>`;
    })
    .join("");

  $("#main-stage").innerHTML = `
    <div class="mobile-curriculum-bar">
      <a class="back-to-courses" href="#/courses" style="margin:0;">← Kurzusok</a>
      <button type="button" class="btn" id="mobile-curriculum-toggle" aria-expanded="false">Tananyag (${doneCount}/${totalCount})</button>
    </div>
    <div class="course-player">
      <aside class="curriculum-sidebar" id="curriculum-sidebar" aria-label="Kurzus tananyag">
        <div class="curriculum-header">
          <a class="back-to-courses" href="#/courses">← Összes kurzus</a>
          <h2 class="curriculum-course-title">${esc(course.name)}</h2>
          <div class="course-progress-row">
            <span id="course-progress-label">${doneCount} / ${totalCount} lecke kész</span>
            <span>${pct}%</span>
          </div>
          <div class="progress-track"><div class="progress-fill" id="course-progress-fill" style="width: ${pct}%"></div></div>
        </div>
        <div class="curriculum-sections">${sectionsHtml}</div>
      </aside>
      <section class="lesson-stage" id="lesson-stage">
        <div class="loading-stage"><div class="spinner"></div><p>Lecke betöltése...</p></div>
      </section>
    </div>`;

  const stage = $("#main-stage");
  $("#mobile-curriculum-toggle")?.addEventListener("click", (e) => {
    const sidebar = $("#curriculum-sidebar");
    const open = sidebar.classList.toggle("open");
    e.currentTarget.setAttribute("aria-expanded", String(open));
  });

  stage.querySelectorAll(".section-header-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const sec = btn.closest(".curriculum-section");
      const sid = sec.dataset.sectionId;
      const nextCollapsed = !sec.classList.contains("collapsed");
      sec.classList.toggle("collapsed", nextCollapsed);
      btn.setAttribute("aria-expanded", String(!nextCollapsed));
      if (nextCollapsed) state.collapsedSections.add(sid);
      else state.collapsedSections.delete(sid);
    });
  });

  stage.querySelectorAll(".lesson-check").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const lid = btn.dataset.toggleLesson;
      toggleLessonComplete(lid);
      renderCoursePlayer(courseId, activeLesson ? activeLesson.id : lid);
    });
  });

  stage.querySelectorAll(".lesson-nav-item").forEach((item) => {
    item.addEventListener("click", (e) => {
      if (e.target.closest(".lesson-check")) return;
      const lid = item.dataset.lessonId;
      location.hash = `#/course/${encodeURIComponent(course.slug || course.id)}/lesson/${encodeURIComponent(lid)}`;
    });
  });

  if (activeLesson) {
    await renderLessonStage(course, flatLessons, activeLesson.id);
  } else {
    $("#lesson-stage").innerHTML = `<div class="lesson-content-wrap"><div class="empty-box"><h3>Ez a kurzus még nem tartalmaz leckéket.</h3></div></div>`;
  }
}

async function renderLessonStage(course, flatLessons, lessonId) {
  const idx = flatLessons.findIndex((l) => l.id === lessonId);
  const prevLesson = idx > 0 ? flatLessons[idx - 1] : null;
  const nextLesson = idx >= 0 && idx < flatLessons.length - 1 ? flatLessons[idx + 1] : null;
  const data = await apiGet(`/api/lesson?id=${encodeURIComponent(lessonId)}`);
  const les = data.lesson || flatLessons[idx];
  const isDone = state.completedLessons.has(lessonId);

  let theaterHtml = "";
  const normalizedUrl = data.video_url ? normalizeVideoUrl(data.video_url) : "";
  if (data.video_url || data.video_path) {
    const lessonLink = les.url && /^https?:\/\//i.test(les.url)
      ? `<a class="btn btn-sm" href="${esc(les.url)}" target="_blank" rel="noreferrer">Eredeti lecke ↗</a>`
      : "";
    const directVideoLink = normalizedUrl
      ? `<a class="btn btn-sm btn-primary" href="${esc(normalizedUrl)}" target="_blank" rel="noreferrer">Videó megnyitása új lapon ↗</a>`
      : "";
    theaterHtml = `
      <div class="lesson-theater">
        <div class="lesson-theater-inner" id="video-theater-inner">
          ${normalizedUrl
            ? `<iframe referrerpolicy="no-referrer" src="${esc(normalizedUrl)}" allowfullscreen allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture; fullscreen"></iframe>`
            : `<div class="video-placeholder"><h3>Archivált videó</h3><p>Betöltés a privát archívumból...</p></div>`}
        </div>
        <div class="video-theater-bar">
          <span class="video-theater-hint" id="video-source-hint">Ha mobilon nem indul el beágyazva, nyisd meg új lapon.</span>
          <div class="video-theater-actions">
            ${directVideoLink}
            ${lessonLink}
          </div>
        </div>
      </div>`;
  }

  const attachmentsHtml = (data.attachments || []).length
    ? `
      <div class="attachments-box">
        <h3>Mellékletek és letöltések (${data.attachments.length})</h3>
        <div class="attachment-list">
          ${data.attachments
            .map((a) => {
              const href = a.local_path ? `/api/file?path=${encodeURIComponent(a.local_path)}` : "#";
              return `
                <a class="attachment-card" href="${href}" ${a.local_path ? `download="${esc(a.title)}"` : ""}>
                  <div class="attachment-info">
                    <div class="attachment-name">${esc(a.title)}</div>
                    <div class="attachment-meta">${fmtBytes(a.byte_size)} · ${a.downloaded ? "Helyben mentve" : esc(a.status)}</div>
                  </div>
                  <span>↓</span>
                </a>`;
            })
            .join("")}
        </div>
      </div>`
    : "";

  const bodyHtml = data.body_html
    ? `<div class="rich-body">${data.body_html}</div>`
    : `<p class="post-card-excerpt">Ennek a leckének a szöveges tartalma nem érhető el az archívumban (vagy kizárólag videót tartalmaz).</p>`;

  $("#lesson-stage").innerHTML = `
    ${theaterHtml}
    <div class="lesson-content-wrap">
      <div class="lesson-breadcrumb">
        <a href="#/courses">Kurzusok</a>
        <span>/</span>
        <span>${esc(course.name)}</span>
        ${les.section_name ? `<span>/</span><span>${esc(les.section_name)}</span>` : ""}
      </div>

      <div class="lesson-header-row">
        <div>
          <h1 class="lesson-title">${esc(les.name)}</h1>
          ${les.updated_at ? `<div class="post-date">Frissítve: ${fmtDate(les.updated_at)}</div>` : ""}
        </div>
        <div class="lesson-actions">
          <button type="button" data-feel="press" class="btn ${isDone ? "btn-completed" : "btn-primary"}" id="mark-complete-btn">
            ${isDone ? "✓ Teljesítve" : "Teljesítve jelölés"}
          </button>
          <button type="button" data-feel="press" class="btn" id="prev-lesson-btn" ${prevLesson ? "" : "disabled"}>← Előző</button>
          <button type="button" data-feel="press" class="btn" id="next-lesson-btn" ${nextLesson ? "" : "disabled"}>Következő →</button>
        </div>
      </div>

      <div class="lesson-card">
        ${bodyHtml}
        ${attachmentsHtml}
      </div>
    </div>`;

  attachVideoWatchTracker(lessonId, flatLessons, data.video_url || "");

  if (data.video_path) {
    const activeLessonId = String(lessonId);
    requestSignedArchiveUrl(data.video_path).then((signedUrl) => {
      if (!signedUrl || String(state.route.params.lessonId || activeLessonId) !== activeLessonId) return;
      const host = $("#video-theater-inner");
      if (!host) return;
      host.innerHTML = renderArchiveVideoMarkup(signedUrl, data.video_url || "");
      const hint = $("#video-source-hint");
      if (hint) hint.textContent = "Archivált MP4 lejátszása a privát tárból.";
      attachVideoWatchTracker(lessonId, flatLessons, data.video_url || "");
    });
  }

  $("#mark-complete-btn").addEventListener("click", () => {
    toggleLessonComplete(lessonId);
    renderCoursePlayer(course.slug || course.id, lessonId);
  });

  if (prevLesson) {
    $("#prev-lesson-btn").addEventListener("click", () => {
      location.hash = `#/course/${encodeURIComponent(course.slug || course.id)}/lesson/${encodeURIComponent(prevLesson.id)}`;
    });
  }
  if (nextLesson) {
    $("#next-lesson-btn").addEventListener("click", () => {
      location.hash = `#/course/${encodeURIComponent(course.slug || course.id)}/lesson/${encodeURIComponent(nextLesson.id)}`;
    });
  }
}

/* Home Feed & Space Feed */
async function renderFeed(spaceId) {
  const qs = new URLSearchParams({
    space_id: spaceId || "",
    q: state.searchQuery.trim(),
    sort: state.feedSort,
    page: String(state.feedPage),
    limit: "20",
  });
  const data = await apiGet(`/api/feed?${qs.toString()}`);
  const space = data.space;
  const totalPages = Math.max(1, Math.ceil(data.total / data.page_size));
  const { manifest, courses } = state.boot;
  const totals = manifest.totals || {};

  const heroTitle = space ? `${space.emoji ? `${space.emoji} ` : ""}${space.name}` : "Közösségi Hírfolyam";
  const heroSub = space
    ? `${space.space_group_name || "Közösségi tér"} · ${data.total} archivált bejegyzés`
    : `${data.total} közösségi bejegyzés, bejelentés és szakmai beszélgetés.`;

  const postsHtml = data.results.length
    ? data.results
        .map(
          (p) => `
          <article class="post-card" tabindex="0" data-feel="press" data-feel-size="large" data-post-id="${esc(p.id)}">
            <div class="post-card-top">
              <div class="author-row">
                ${renderAvatar(p.author, p.author_avatar, 34)}
                <div>
                  <div class="author-name">${esc(p.author)}</div>
                  <div class="post-date">${fmtDate(p.published_at)}</div>
                </div>
              </div>
              ${p.space_name ? `<span class="space-chip">${esc(p.space_name)}</span>` : ""}
            </div>
            <h2 class="post-card-title">${p.pinned ? "📌 " : ""}${esc(p.title)}</h2>
            <p class="post-card-excerpt">${esc(p.excerpt)}</p>
            <div class="post-card-footer">
              <span class="post-stat"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-4.35-9.5-8.5C.5 9.1 2.4 5 6.3 5c2.2 0 3.7 1.2 4.7 2.5C12 6.2 13.5 5 15.7 5c3.9 0 5.8 4.1 3.8 7.5C19 16.65 12 21 12 21z"/></svg>${p.likes_count}</span>
              <span class="post-stat"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>${p.comments_count} hozzászólás</span>
            </div>
          </article>`
        )
        .join("")
    : `<div class="empty-box"><h3>Nincs megjeleníthető bejegyzés</h3><p>Próbálj más keresést vagy válassz másik teret a bal oldalsávból.</p></div>`;

  $("#main-stage").innerHTML = `
    <section class="studio-hero hero-feed">
      <div class="studio-hero-inner">
        <h1 class="studio-hero-title">${esc(heroTitle)}</h1>
        <p class="studio-hero-sub">${esc(heroSub)}</p>
      </div>
    </section>

    <div class="seam-float-wrap">
      <div class="seam-float-card">
        <div class="seam-stats">
          <span><strong>${courses.length}</strong> kurzus</span>
          <span><strong>${totals.lesson_bodies || 0}</strong> lecke</span>
          <span><strong>${totals.posts || 0}</strong> bejegyzés</span>
          <span><strong>${totals.comments || 0}</strong> hozzászólás</span>
        </div>
        ${space ? `<a class="btn" href="#/feed">Összes bejegyzés</a>` : `<a class="btn btn-primary" href="#/courses">Kurzusok →</a>`}
      </div>
    </div>

    <div class="feed-layout">
      <div>
        <div class="feed-controls">
          <div class="sort-pills">
            <button type="button" class="sort-pill ${state.feedSort === "recent" ? "active" : ""}" data-sort="recent">Legújabb</button>
            <button type="button" class="sort-pill ${state.feedSort === "oldest" ? "active" : ""}" data-sort="oldest">Legrégebbi</button>
            <button type="button" class="sort-pill ${state.feedSort === "title" ? "active" : ""}" data-sort="title">ABC szerint</button>
          </div>
          <span class="post-date">${data.page} / ${totalPages} oldal</span>
        </div>
        <div class="feed-list">${postsHtml}</div>
        ${
          totalPages > 1
            ? `<div class="pagination-bar">
                <button type="button" class="btn" id="feed-prev" ${data.page <= 1 ? "disabled" : ""}>← Előző</button>
                <span>${data.page} / ${totalPages}</span>
                <button type="button" class="btn" id="feed-next" ${data.page >= totalPages ? "disabled" : ""}>Következő →</button>
              </div>`
            : ""
        }
      </div>

      <aside class="feed-right-panel">
        <div class="info-widget">
          <h3>Archívum áttekintés</h3>
          <div class="stat-grid">
            <div class="stat-box"><strong>${courses.length}</strong><span>Kurzus</span></div>
            <div class="stat-box"><strong>${totals.lesson_bodies || 0}</strong><span>Lecke</span></div>
            <div class="stat-box"><strong>${totals.posts || 0}</strong><span>Bejegyzés</span></div>
            <div class="stat-box"><strong>${totals.comments || 0}</strong><span>Komment</span></div>
          </div>
        </div>
        <div class="info-widget">
          <h3>Gyors elérés</h3>
          <div style="display:grid; gap:8px;">
            <a class="btn" href="#/courses">Kurzusok böngészése</a>
            <a class="btn" href="#/files">Mellékletek és videók</a>
          </div>
        </div>
      </aside>
    </div>`;

  $("#main-stage").querySelectorAll(".sort-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.feedSort = btn.dataset.sort;
      state.feedPage = 1;
      renderFeed(spaceId);
    });
  });

  $("#main-stage").querySelectorAll(".post-card").forEach((card) => {
    const open = () => openPostModal(card.dataset.postId);
    card.addEventListener("click", open);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  });

  $("#feed-prev")?.addEventListener("click", () => {
    state.feedPage = Math.max(1, state.feedPage - 1);
    renderFeed(spaceId);
  });
  $("#feed-next")?.addEventListener("click", () => {
    state.feedPage += 1;
    renderFeed(spaceId);
  });
}

/* Post Modal */
function renderCommentsTree(comments) {
  if (!comments.length) return `<p class="post-date">Még nincs hozzászólás.</p>`;
  return comments
    .map(
      (c) => `
      <div class="comment-item">
        <div class="author-row" style="margin-bottom:6px;">
          ${renderAvatar(c.author, c.author_avatar, 28)}
          <div>
            <span class="author-name">${esc(c.author)}</span>
            <span class="post-date" style="margin-left:6px;">${fmtDate(c.created_at)}</span>
          </div>
        </div>
        <div class="rich-body" style="font-size:14px;">${c.body_html || ""}</div>
        ${c.replies?.length ? `<div class="comment-replies">${renderCommentsTree(c.replies)}</div>` : ""}
      </div>`
    )
    .join("");
}

let modalLastTrigger = null;
let modalCloseSeq = 0;

function openModalShell() {
  const backdrop = $("#post-modal-backdrop");
  const modal = backdrop.querySelector(".post-modal");
  modalCloseSeq += 1;
  modalLastTrigger = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  backdrop.hidden = false;
  backdrop.offsetHeight;
  backdrop.dataset.feelState = "open";
  modal.dataset.feelState = "open";
  const closeBtn = $("#post-modal-close");
  if (closeBtn) closeBtn.focus();
  else modal.focus();
}

function closeModalShell() {
  const backdrop = $("#post-modal-backdrop");
  const modal = backdrop.querySelector(".post-modal");
  if (backdrop.hidden || backdrop.dataset.feelState === "closed") return;
  const seq = ++modalCloseSeq;
  backdrop.dataset.feelState = "closed";
  modal.dataset.feelState = "closed";
  const finish = () => {
    if (seq !== modalCloseSeq) return;
    const body = $("#post-modal-body");
    body.querySelectorAll("video").forEach((v) => {
      try { v.pause(); v.removeAttribute("src"); v.load(); } catch {}
    });
    backdrop.hidden = true;
    body.innerHTML = "";
    if (modalLastTrigger && modalLastTrigger.isConnected) modalLastTrigger.focus();
  };
  if (window.Feel?.settled) {
    window.Feel.settled(modal).then(finish);
  } else {
    setTimeout(finish, 220);
  }
}

async function openPostModal(postId) {
  const body = $("#post-modal-body");
  $("#post-modal-space").textContent = "Bejegyzés betöltése...";
  body.innerHTML = `<div class="loading-stage"><div class="spinner"></div></div>`;
  openModalShell();

  const data = await apiGet(`/api/post?id=${encodeURIComponent(postId)}`);
  if (!data.found) {
    body.innerHTML = `<p>A bejegyzés nem található.</p>`;
    return;
  }
  const p = data.post;
  $("#post-modal-space").textContent = p.space_name || "Közösség";
  body.innerHTML = `
    <div class="author-row" style="margin-bottom:14px;">
      ${renderAvatar(p.author, p.author_avatar, 36)}
      <div>
        <div class="author-name">${esc(p.author)}</div>
        <div class="post-date">${fmtDate(p.published_at)}</div>
      </div>
    </div>
    <h1 id="post-modal-title" style="margin:0 0 16px;font-family:var(--display);font-size:30px;line-height:1.05;">${esc(p.title)}</h1>
    ${p.cover_image_url ? `<img src="${esc(p.cover_image_url)}" alt="" style="border-radius:10px;margin-bottom:18px;" onerror="this.remove()" />` : ""}
    <div class="rich-body">${data.body_html || "<p>Nincs szöveges tartalom.</p>"}</div>
    ${
      (data.attachments || []).length
        ? `<div class="attachments-box"><h3>Csatolmányok</h3><div class="attachment-list">${data.attachments
            .map((a) => `<a class="attachment-card" href="${a.local_path ? `/api/file?path=${encodeURIComponent(a.local_path)}` : "#"}" download="${esc(a.title)}"><div class="attachment-info"><div class="attachment-name">${esc(a.title)}</div><div class="attachment-meta">${fmtBytes(a.byte_size)}</div></div><span>↓</span></a>`)
            .join("")}</div></div>`
        : ""
    }
    <div class="comments-section">
      <h3>Hozzászólások (${p.comments_count})</h3>
      ${renderCommentsTree(data.comments || [])}
    </div>`;
}

function initModal() {
  const backdrop = $("#post-modal-backdrop");
  $("#post-modal-close").addEventListener("click", closeModalShell);
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closeModalShell();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !backdrop.hidden) closeModalShell();
  });
}

/* Files & Videos Archive */
async function renderFilesArchive() {
  const qs = new URLSearchParams({
    kind: state.filesKind,
    q: state.searchQuery.trim(),
    local: state.filesLocalOnly ? "yes" : "",
    page: String(state.filesPage),
    limit: "36",
  });
  const data = await apiGet(`/api/catalog?${qs.toString()}`);
  const totalPages = Math.max(1, Math.ceil(data.total / data.page_size));

  $("#main-stage").innerHTML = `
    <div class="page-container">
      <div style="display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:16px;margin-bottom:20px;">
        <div>
          <h1 style="margin:0;font-family:var(--display);font-size:40px;line-height:0.95;">Mellékletek és videók</h1>
          <p style="margin:6px 0 0;color:var(--text-secondary);">${data.total} elem az archívumban.</p>
        </div>
        <label style="display:inline-flex;align-items:center;gap:8px;min-height:36px;font-size:13px;cursor:pointer;">
          <input type="checkbox" id="local-only-chk" style="width:18px;height:18px;" ${state.filesLocalOnly ? "checked" : ""} />
          Csak helyben mentett fájlok
        </label>
      </div>
      <div class="topic-pills">
        <button type="button" class="topic-pill ${state.filesKind === "files" ? "active" : ""}" data-fkind="files">Csatolmányok</button>
        <button type="button" class="topic-pill ${state.filesKind === "videos" ? "active" : ""}" data-fkind="videos">Videók</button>
      </div>
      <div class="attachment-list" style="grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));">
        ${data.results
          .map((item, idx) => {
            const href = item.local_path ? `/api/file?path=${encodeURIComponent(item.local_path)}` : item.url || "#";
            const isVideo = state.filesKind === "videos";
            return `
              <a class="attachment-card" href="${esc(href)}" ${isVideo ? `data-video-idx="${idx}"` : item.local_path ? `download="${esc(item.title)}"` : 'target="_blank" rel="noreferrer"'}>
                <div class="attachment-info">
                  <div class="attachment-name">${esc(item.title)}</div>
                  <div class="attachment-meta">${esc(item.subtitle)} · ${item.byte_size ? fmtBytes(item.byte_size) : esc(item.status)}</div>
                </div>
                <span>${isVideo ? "▶" : item.local_path ? "↓" : "↗"}</span>
              </a>`;
          })
          .join("")}
      </div>
      ${
        totalPages > 1
          ? `<div class="pagination-bar">
              <button type="button" class="btn" id="files-prev" ${data.page <= 1 ? "disabled" : ""}>← Előző</button>
              <span>${data.page} / ${totalPages}</span>
              <button type="button" class="btn" id="files-next" ${data.page >= totalPages ? "disabled" : ""}>Következő →</button>
            </div>`
          : ""
      }
    </div>`;

  $("#main-stage").querySelectorAll("[data-video-idx]").forEach((card) => {
    card.addEventListener("click", (e) => {
      e.preventDefault();
      const item = data.results[Number(card.dataset.videoIdx)];
      if (!item) return;
      const backdrop = $("#post-modal-backdrop");
      const body = $("#post-modal-body");
      $("#post-modal-space").textContent = item.subtitle || "Videó";
      const directUrl = item.url ? normalizeVideoUrl(item.url) : "";
      const player = directUrl
        ? `<div class="video-modal-frame" id="modal-video-host"><iframe referrerpolicy="no-referrer" style="width:100%;height:100%;border:0;display:block;background:#000;" src="${esc(directUrl)}" allowfullscreen allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture; fullscreen"></iframe></div>`
        : `<div class="video-modal-frame" id="modal-video-host"><div class="video-placeholder"><h3>Archivált videó</h3><p>Betöltés...</p></div></div>`;
      const modalActions = directUrl
        ? `<div class="video-modal-actions"><a class="btn btn-sm btn-primary" href="${esc(directUrl)}" target="_blank" rel="noreferrer">Videó megnyitása új lapon ↗</a></div>`
        : "";
      body.innerHTML = `<h1 id="post-modal-title" style="margin:0 0 14px;font-family:var(--display);font-size:28px;line-height:1.05;">${esc(item.title)}</h1>${player}${modalActions}`;
      openModalShell();
      if (item.local_path) {
        const seqAtOpen = modalCloseSeq;
        requestSignedArchiveUrl(item.local_path).then((signedUrl) => {
          if (!signedUrl || seqAtOpen !== modalCloseSeq) return;
          const host = $("#modal-video-host");
          if (!host) return;
          host.innerHTML = renderArchiveVideoMarkup(signedUrl, item.url || "", { autoplay: true });
          bindArchiveVideoState(host.querySelector(".video-player-wrap"), { fallbackUrl: item.url || "", autoplay: true });
        });
      }
    });
  });

  $("#main-stage").querySelectorAll("[data-fkind]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.filesKind = btn.dataset.fkind;
      state.filesPage = 1;
      renderFilesArchive();
    });
  });
  $("#local-only-chk").addEventListener("change", (e) => {
    state.filesLocalOnly = e.target.checked;
    state.filesPage = 1;
    renderFilesArchive();
  });
  $("#files-prev")?.addEventListener("click", () => {
    state.filesPage = Math.max(1, state.filesPage - 1);
    renderFilesArchive();
  });
  $("#files-next")?.addEventListener("click", () => {
    state.filesPage += 1;
    renderFilesArchive();
  });
}

/* Global Search */
function initSearch() {
  const input = $("#global-search-input");
  let timer = null;
  input.addEventListener("input", () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      state.searchQuery = input.value;
      state.feedPage = 1;
      state.filesPage = 1;
      if (state.route.name === "course") {
        location.hash = "#/courses";
      } else {
        navigate();
      }
    }, 180);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "/" && !/INPUT|TEXTAREA/.test(document.activeElement?.tagName || "")) {
      e.preventDefault();
      input.focus();
    }
  });
}

/* Boot */
let appStarted = false;

function parseMagicHash() {
  const raw = location.hash || "";
  if (!raw.startsWith("#key=")) return null;
  const params = new URLSearchParams(raw.slice(1));
  const key = (params.get("key") || "").trim();
  const route = (params.get("route") || "").trim();
  return key ? { key, route: /^#\//.test(route) ? route : "" } : null;
}

function showKeyUpgradeBanner() {
  const banner = $("#key-upgrade-banner");
  if (!banner) return;
  banner.hidden = false;

  const copyKeyBtn = $("#copy-new-key-btn");
  const copyLinkBtn = $("#copy-new-link-btn");
  const dismissBtn = $("#dismiss-upgrade-banner-btn");

  const flashLabel = (btn, text) => {
    const orig = btn.dataset.origLabel || btn.textContent;
    btn.dataset.origLabel = orig;
    btn.textContent = text;
    setTimeout(() => { btn.textContent = orig; }, 1800);
  };

  if (copyKeyBtn && !copyKeyBtn.dataset.bound) {
    copyKeyBtn.dataset.bound = "1";
    copyKeyBtn.addEventListener("click", async () => {
      const k = window.FegyvertarCrypto.getActiveKey();
      if (!k) return;
      try {
        await navigator.clipboard.writeText(k);
        flashLabel(copyKeyBtn, "✓ Másolva");
      } catch {
        prompt("Másold ki az új kulcsot:", k);
      }
    });
  }

  if (copyLinkBtn && !copyLinkBtn.dataset.bound) {
    copyLinkBtn.dataset.bound = "1";
    copyLinkBtn.addEventListener("click", async () => {
      const url = window.FegyvertarCrypto.getMagicLink(state.lastRoute || "#/courses");
      try {
        await navigator.clipboard.writeText(url);
        flashLabel(copyLinkBtn, "✓ Link másolva");
      } catch {
        prompt("Másold ki az új linket:", url);
      }
    });
  }

  if (dismissBtn && !dismissBtn.dataset.bound) {
    dismissBtn.dataset.bound = "1";
    dismissBtn.addEventListener("click", () => { banner.hidden = true; });
  }
}

async function startUnlockedApp(options = {}) {
  const { upgraded = false, targetRoute = "" } = options;
  $("#lock-screen").hidden = true;
  if (upgraded) showKeyUpgradeBanner();
  state.boot = await apiGet("/api/bootstrap");
  const { community } = state.boot;
  $("#brand-title").textContent = community.name || "Fegyvertár";
  if (community.icon_url && !String(community.icon_url).includes("/rails/active_storage/")) {
    $("#brand-avatar").innerHTML = `<img src="${esc(community.icon_url)}" alt="" width="28" height="28" onerror="this.remove()" />`;
  }
  renderSidebar();
  if (!appStarted) {
    appStarted = true;
    window.addEventListener("hashchange", () => navigate(false));
  }
  const desired = targetRoute || (!location.hash || location.hash.startsWith("#key=") ? state.lastRoute || "#/courses" : location.hash);
  if (location.hash.startsWith("#key=")) {
    history.replaceState(null, "", desired);
    await navigate(true);
  } else if (!location.hash) {
    location.hash = desired;
  } else {
    await navigate(true);
  }
}

function initLockScreen() {
  const form = $("#lock-form");
  const input = $("#lock-key-input");
  const err = $("#lock-error");
  const submit = $("#lock-submit-btn");
  $("#lock-toggle-vis").addEventListener("click", (e) => {
    const show = input.type === "password";
    input.type = show ? "text" : "password";
    e.currentTarget.textContent = show ? "Elrejt" : "Mutat";
  });
  $("#lock-now-btn")?.addEventListener("click", () => {
    window.FegyvertarCrypto.clearKey();
    state.boot = null;
    state.courseCache.clear();
    input.value = "";
    err.hidden = true;
    const banner = $("#key-upgrade-banner");
    if (banner) banner.hidden = true;
    $("#lock-screen").hidden = false;
    input.focus();
  });
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    err.hidden = true;
    submit.disabled = true;
    submit.textContent = "Ellenőrzés...";
    const res = await window.FegyvertarCrypto.unlockWithKey(input.value);
    submit.disabled = false;
    submit.textContent = "Feloldás →";
    if (!res.ok) {
      err.textContent = "Hibás titkosítási kulcs. Ellenőrizd és próbáld újra.";
      err.hidden = false;
      input.focus();
      return;
    }
    await startUnlockedApp({ upgraded: res.upgraded });
  });
}

async function boot() {
  document.addEventListener("touchstart", () => {}, { passive: true });
  initTheme();
  initMobileNav();
  initModal();
  initSearch();
  initLockScreen();

  // 1. Check magic #key=... link first
  const magic = parseMagicHash();
  if (magic) {
    const res = await window.FegyvertarCrypto.unlockWithKey(magic.key);
    if (res.ok) {
      await startUnlockedApp({ upgraded: res.upgraded, targetRoute: magic.route });
      return;
    }
    // Strip invalid key from URL bar and show error on lock screen
    history.replaceState(null, "", magic.route || "#/courses");
    $("#lock-screen").hidden = false;
    const err = $("#lock-error");
    err.textContent = "A linkben lévő titkosítási kulcs érvénytelen.";
    err.hidden = false;
    $("#lock-key-input").focus();
    return;
  }

  // 2. Otherwise try stored key in localStorage
  const res = await window.FegyvertarCrypto.tryStoredKey();
  if (res.ok) {
    await startUnlockedApp({ upgraded: res.upgraded });
  } else {
    $("#lock-screen").hidden = false;
    $("#lock-key-input").focus();
  }
}

boot().catch((err) => {
  $("#main-stage").innerHTML = `<div class="page-container"><div class="empty-box"><h2>Nem sikerült betölteni az archívumot</h2><p>${esc(err.message)}</p></div></div>`;
});
