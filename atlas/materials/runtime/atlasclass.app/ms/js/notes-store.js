// A student's notes, one per chapter, shared by the chapter's Notes panel (js/notes.js) and /notes/.
// Signed in, a note lives in Supabase (public.my_note / my_notes / save_note → private.chapter_notes). Every note is also
// kept in this browser (localStorage.notes: { 'calculus/derivatives': { title, body, u, o, dirty } }): o is the account
// it belongs to (none: written signed out), dirty a change the server hasn't taken yet. Signed out, that copy is the
// only one; the next sign-in brings it into the account (merged under the account's own note for that chapter, if any).
// If the server can't be reached (or the notes migration isn't live yet), everything still works on this device.
const KEY = 'notes';
const read = () => { try { return JSON.parse(localStorage[KEY] || '{}'); } catch { return {}; } };
const write = s => { try { localStorage[KEY] = JSON.stringify(s); } catch {} };
let app = null;
const api = () => (app ??= import('./app.js'));

// 'calculus/derivatives' for /calculus/derivatives/ and /ja/calculus/derivatives/
export const chapterKey = (path = location.pathname) => {
  const base = document.documentElement.dataset.base ?? '';
  const parts = path.slice(base && path.startsWith(base + '/') ? base.length : 0).split('/').filter(Boolean);
  return parts.length >= 2 ? parts.slice(-2).join('/') : null;
};

// the signed-in account's id, or null (signed out, or the client didn't load)
export async function who() {
  try { const { session } = await api(); return (await session())?.user?.id ?? null; } catch { return null; }
}

// this browser's notes for an account (or for no account): [{ chapter, title, body, updated_at }]
const mine = (uid, s = read()) => Object.entries(s).filter(([, n]) => (n.o ?? null) === uid || (uid && !n.o))
  .map(([chapter, n]) => ({ chapter, title: n.title, body: n.body, updated_at: new Date(n.u).toISOString() }));

// the notes written signed out, and changes the server missed, into the account
let adopting = null;
export function adopt(uid) {
  return adopting ??= (async () => {
    const s = read(), { sb } = await api();
    for (const [ch, n] of Object.entries(s)) {
      if (n.o && !(n.o === uid && n.dirty)) continue;
      let body = n.body;
      if (!n.o) {   // written signed out: kept under whatever the account already has for this chapter
        const { data, error } = await sb.rpc('my_note', { p_chapter: ch });
        if (error) return;
        if (data?.body && data.body.trim() !== body.trim() && !data.body.includes(body.trim())) body = `${data.body}\n\n${body}`;
      }
      const { error } = await sb.rpc('save_note', { p_chapter: ch, p_title: n.title ?? '', p_body: body });
      if (error) return;
      const now = read(); now[ch] = { ...n, body, o: uid, dirty: false }; write(now);
    }
  })().catch(() => {}).finally(() => { adopting = null; });
}

// one chapter's note: { body, where: 'account' | 'device' }
export async function load(ch) {
  const uid = await who(), s = read(), here = s[ch] && ((s[ch].o ?? null) === uid || (uid && !s[ch].o)) ? s[ch] : null;
  if (!uid) return { body: here?.body ?? '', where: 'device' };
  await adopt(uid);
  try {
    const { sb } = await api(), { data, error } = await sb.rpc('my_note', { p_chapter: ch });
    if (error) throw error;
    const now = read();
    if (data?.body) now[ch] = { title: data.title, body: data.body, u: Date.parse(data.updated_at), o: uid, dirty: false };
    else if (now[ch]?.o === uid) delete now[ch];
    write(now);
    return { body: data?.body ?? '', where: 'account' };
  } catch { return { body: read()[ch]?.body ?? here?.body ?? '', where: 'device' }; }
}

// save a chapter's note (an empty one is deleted); resolves to where it was kept: 'account' or 'device'
export async function save(ch, title, body) {
  const uid = await who(), s = read();
  if (body.trim()) s[ch] = { title, body, u: Date.now(), ...(uid ? { o: uid, dirty: true } : {}) }; else delete s[ch];
  write(s);
  if (!uid) return 'device';
  try {
    const { sb } = await api(), { error } = await sb.rpc('save_note', { p_chapter: ch, p_title: title, p_body: body.trim() ? body : '' });
    if (error) throw error;
    const now = read(); if (now[ch]?.o === uid) { now[ch].dirty = false; write(now); }
    return 'account';
  } catch { return 'device'; }
}

// every note, newest first: { notes, where, signedIn }
export async function list() {
  const uid = await who();
  if (uid) {
    await adopt(uid);
    try {
      const { sb } = await api(), { data, error } = await sb.rpc('my_notes');
      if (error) throw error;
      return { notes: data ?? [], where: 'account', signedIn: true };
    } catch {}
  }
  return { notes: mine(uid).sort((a, b) => b.updated_at.localeCompare(a.updated_at)), where: 'device', signedIn: !!uid };
}

// on sign-out: an account's notes leave this browser (the next person here shouldn't see them); signed-out ones stay
export function forget() { const s = read(); for (const k in s) if (s[k].o && !s[k].dirty) delete s[k]; write(s); }
