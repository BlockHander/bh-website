// Client-side AES-256-GCM + PBKDF2-SHA256 encrypted JSON store for static /courses/
(function () {
  const STORAGE_KEY = "fegyvertar_courses_key";
  let meta = null;
  let cryptoKey = null;
  let bootstrapData = null;
  const lessonToCourse = new Map();
  const cache = new Map();

  function b64ToBytes(b64) {
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i += 1) bytes[i] = bin.charCodeAt(i);
    return bytes;
  }

  async function loadMeta() {
    if (meta) return meta;
    const res = await fetch("./data/meta.json", { cache: "no-store" });
    if (!res.ok) throw new Error("Nem sikerült betölteni a meta.json fájlt.");
    meta = await res.json();
    return meta;
  }

  let activePassphrase = "";

  async function deriveKey(passphrase, saltB64, iterations) {
    const m = await loadMeta();
    const enc = new TextEncoder();
    const baseKey = await crypto.subtle.importKey("raw", enc.encode(passphrase), "PBKDF2", false, ["deriveKey"]);
    return crypto.subtle.deriveKey(
      {
        name: "PBKDF2",
        salt: b64ToBytes(saltB64 || m.salt),
        iterations: Number(iterations || m.iterations || 120000),
        hash: "SHA-256",
      },
      baseKey,
      { name: "AES-GCM", length: 256 },
      false,
      ["decrypt"]
    );
  }

  async function decryptBytes(key, buf) {
    const bytes = new Uint8Array(buf);
    const iv = bytes.slice(0, 12);
    const ciphertext = bytes.slice(12);
    const plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv }, key, ciphertext);
    return new TextDecoder().decode(plain);
  }

  async function unlockWithKey(passphrase) {
    const trimmed = String(passphrase || "").trim();
    if (!trimmed) return { ok: false, upgraded: false, newKey: null };
    const m = await loadMeta();

    // 1. Try current key directly
    try {
      const candidate = await deriveKey(trimmed, m.salt, m.iterations);
      const checkText = await decryptBytes(candidate, b64ToBytes(m.check).buffer);
      if (checkText === "FEGYVERTAR_OK") {
        cryptoKey = candidate;
        activePassphrase = trimmed;
        localStorage.setItem(STORAGE_KEY, trimmed);
        return { ok: true, upgraded: false, newKey: trimmed };
      }
    } catch {}

    // 2. Try legacyRedirects (each wraps the current key with AES-256-GCM under an old key)
    const redirects = Array.isArray(m.legacyRedirects) ? m.legacyRedirects : [];
    for (const entry of redirects) {
      if (!entry || !entry.salt || !entry.encryptedNewKey) continue;
      try {
        const legacyKey = await deriveKey(trimmed, entry.salt, entry.iterations || 120000);
        const unwrapped = (await decryptBytes(legacyKey, b64ToBytes(entry.encryptedNewKey).buffer)).trim();
        if (!unwrapped) continue;
        const nextCandidate = await deriveKey(unwrapped, m.salt, m.iterations);
        const checkText = await decryptBytes(nextCandidate, b64ToBytes(m.check).buffer);
        if (checkText === "FEGYVERTAR_OK") {
          cryptoKey = nextCandidate;
          activePassphrase = unwrapped;
          localStorage.setItem(STORAGE_KEY, unwrapped);
          return { ok: true, upgraded: true, newKey: unwrapped };
        }
      } catch {}
    }

    return { ok: false, upgraded: false, newKey: null };
  }

  async function verifyAndSetKey(passphrase) {
    const res = await unlockWithKey(passphrase);
    return res.ok;
  }

  function getActiveKey() {
    return activePassphrase || localStorage.getItem(STORAGE_KEY) || "";
  }

  function getMagicLink(routeHash) {
    const k = getActiveKey();
    if (!k) return location.origin + location.pathname;
    const base = `${location.origin}${location.pathname}#key=${encodeURIComponent(k)}`;
    if (routeHash && /^#\//.test(routeHash)) {
      return `${base}&route=${encodeURIComponent(routeHash)}`;
    }
    return base;
  }

  async function getJson(relPath) {
    if (!cryptoKey) throw new Error("Az archívum zárolva van.");
    if (cache.has(relPath)) return cache.get(relPath);
    const res = await fetch(`./data/${relPath}.enc`);
    if (!res.ok) return null;
    const text = await decryptBytes(cryptoKey, await res.arrayBuffer());
    const data = JSON.parse(text);
    cache.set(relPath, data);
    return data;
  }

  function clearKey() {
    cryptoKey = null;
    activePassphrase = "";
    bootstrapData = null;
    cache.clear();
    lessonToCourse.clear();
    localStorage.removeItem(STORAGE_KEY);
  }

  async function apiGet(urlStr) {
    const u = new URL(urlStr, location.href);
    const path = u.pathname;
    const p = u.searchParams;

    if (path === "/api/bootstrap") {
      if (!bootstrapData) bootstrapData = await getJson("bootstrap.json");
      return bootstrapData;
    }

    if (path === "/api/course") {
      const idOrSlug = p.get("id") || p.get("slug") || "";
      const boot = bootstrapData || (await getJson("bootstrap.json"));
      const cid = (boot.slug_to_id && boot.slug_to_id[idOrSlug]) || idOrSlug;
      const data = await getJson(`courses/${cid}.json`);
      if (!data) return { found: false };
      for (const sec of data.sections || []) {
        for (const les of sec.lessons || []) {
          lessonToCourse.set(String(les.id), String(cid));
        }
      }
      return data;
    }

    if (path === "/api/lesson") {
      const lid = String(p.get("id") || "");
      const cid = lessonToCourse.get(lid);
      if (cid) {
        const bundle = await getJson(`lessons/${cid}.json`);
        if (bundle && bundle[lid]) return bundle[lid];
      }
      return { found: false };
    }

    if (path === "/api/feed") {
      const spaceId = (p.get("space_id") || "").trim();
      const q = (p.get("q") || "").trim().toLowerCase();
      const sort = p.get("sort") || "recent";
      const page = Math.max(1, Number(p.get("page") || 1));
      const limit = Math.min(50, Math.max(1, Number(p.get("limit") || 20)));
      const rows = (await getJson(spaceId ? `spaces/${spaceId}.json` : "feed/home.json")) || [];
      let filtered = rows;
      if (q) {
        filtered = rows.filter((r) => `${r.title} ${r.excerpt} ${r.author} ${r.space_name}`.toLowerCase().includes(q));
      }
      const sorted = [...filtered];
      if (sort === "oldest") sorted.sort((a, b) => String(a.published_at).localeCompare(String(b.published_at)));
      else if (sort === "title") sorted.sort((a, b) => String(a.title).localeCompare(String(b.title), "hu"));
      else sorted.sort((a, b) => String(b.published_at).localeCompare(String(a.published_at)));
      const start = (page - 1) * limit;
      const boot = bootstrapData || (await getJson("bootstrap.json"));
      const spaceObj = spaceId ? (boot.spaces || []).find((s) => String(s.id) === spaceId) || null : null;
      return { total: sorted.length, page, page_size: limit, space: spaceObj, results: sorted.slice(start, start + limit) };
    }

    if (path === "/api/post") {
      const pid = String(p.get("id") || "");
      const shard = /^\d+$/.test(pid) ? Number(BigInt(pid) % 32n) : 0;
      const bundle = (await getJson(`posts/${shard}.json`)) || {};
      return bundle[pid] || { found: false };
    }

    if (path === "/api/catalog") {
      const kind = p.get("kind") === "videos" ? "videos" : "files";
      const q = (p.get("q") || "").trim().toLowerCase();
      const local = p.get("local") || "";
      const page = Math.max(1, Number(p.get("page") || 1));
      const limit = Math.min(100, Math.max(1, Number(p.get("limit") || 36)));
      const rows = (await getJson(`catalog/${kind}.json`)) || [];
      const filtered = rows.filter((r) => {
        if (local === "yes" && !r.downloaded) return false;
        if (q && !`${r.title} ${r.subtitle} ${r.excerpt}`.toLowerCase().includes(q)) return false;
        return true;
      });
      const start = (page - 1) * limit;
      return { total: filtered.length, page, page_size: limit, results: filtered.slice(start, start + limit) };
    }

    throw new Error(`Ismeretlen kérés: ${path}`);
  }

  window.FegyvertarCrypto = {
    STORAGE_KEY,
    unlockWithKey,
    verifyAndSetKey,
    getActiveKey,
    getMagicLink,
    clearKey,
    apiGet,
    tryStoredKey: () => unlockWithKey(localStorage.getItem(STORAGE_KEY) || ""),
  };
})();
