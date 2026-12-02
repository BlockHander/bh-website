// Spoken audio for the world-language courses: listening passages in chapters, practice and exams.
// listen(lines, opts) returns a Play button's HTML; the script rides in data-speech (never shown), and data-id names its
// recording, AUDIO/<id>.mp3 (Cloudflare R2), made from the script by tools/voice.mjs (Kokoro/Piper, see tools/tts.py). The player plays the mp3, or speaks
// the script with the browser's own voice for its language until the recording exists.
// Isomorphic: problems/ and exams/ (Node) and chapter pages (browser) build the same markup.
//   lines: [[who, text], …]; who is a speaker key ('A', 'B', …; one voice per key), text is in the target language.
//   opts: { lang: BCP-47 tag ('es-ES', 'fr-FR', 'de-DE', 'it-IT', 'zh-CN', 'ja-JP'), label: the button's text, kind: what
//   it is ('conversation', 'report', 'interview', 'announcement', 'lecture', 'voicemail', 'rejoinder', 'prompt'), plays:
//   how many times the exam plays it (1 or 2) }
const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
// FNV-1a, 32-bit: the recording's name, stable for the same script, language and voices
export const speechId = (lines, lang) => {
  let h = 0x811c9dc5;
  for (const c of lang + JSON.stringify(lines)) { h ^= c.charCodeAt(0); h = Math.imul(h, 0x01000193) >>> 0; }
  return h.toString(36);
};
export function listen(lines, { lang, label = "Dengar", kind = 'conversation', plays = 1 } = {}) {
  if (!lang || !Array.isArray(lines) || !lines.every(l => Array.isArray(l) && l.length === 2)) throw new Error("listen(lines, { lang }): lines are [who, text] pairs");
  return `<button type="button" class="listen" data-speech="${esc(JSON.stringify(lines))}" data-lang="${lang}" data-kind="${kind}" data-plays="${plays}" data-id="${speechId(lines, lang)}">${esc(label)}</button>`;
}

// ---------- the player (browser only) ----------
// A click on a button.listen[data-speech] plays its recording, or speaks its script line by line, one voice per speaker
// key; a second click stops it. The exam limits replays: it sets <body data-plays="<attempt>">, and a button that has
// played data-plays times turns off (counted per attempt in sessionStorage, so a reload doesn't reset it). Practice and
// chapters (no data-plays on body) replay freely.
// ponytail: the browser's own voices until tools/voice.mjs renders the mp3s; how they sound depends on the device.
const TTS = typeof speechSynthesis !== 'undefined' ? speechSynthesis : null;
const PITCH = [1, 1.25, 0.8, 1.1, 0.9];   // per speaker, when the device has fewer voices for the language than speakers
const norm = l => l.replace('_', '-').toLowerCase();
const voices = () => new Promise(ok => {   // Chrome lists its voices only after a moment
  const v = TTS?.getVoices() ?? [];
  if (v.length || !TTS) return ok(v);
  const t = setTimeout(() => ok(TTS.getVoices()), 1500);
  TTS.addEventListener('voiceschanged', () => { clearTimeout(t); ok(TTS.getVoices()); }, { once: true });
});
const AUDIO = 'https://audio.atlasclass.app';   // R2 bucket atlas-audio; tools/voice.mjs --upload fills it
const have = {};   // id → whether its recording exists, once tried
let now = null;    // what is playing: { b, stop }
export function stop() { const n = now; now = null; n?.stop(); }
// play one button's audio; resolves when it ends or is stopped. Counts against the exam's limit.
export async function play(b) {
  stop();
  if (b.disabled) return;
  const lines = JSON.parse(b.dataset.speech), lang = b.dataset.lang, id = b.dataset.id;
  count(b); b.classList.add('on');
  let cancel = false, el = null;
  await new Promise(ok => {
    now = { b, stop: () => { cancel = true; el?.pause(); TTS?.cancel(); ok(); } };
    (async () => {
      if (have[id] !== false) {   // the recording, if there is one
        el = new Audio(`${AUDIO}/${id}.mp3`);
        const played = await new Promise(r => { el.onended = () => r(true); el.onerror = () => r(false); el.play().catch(() => r(false)); });
        if (played || cancel) { have[id] = true; return ok(); }
        have[id] = false; el = null;
      }
      // else the browser's voices for the language: one per speaker where it has several, else a pitch per speaker
      const all = (await voices()).filter(v => norm(v.lang).split('-')[0] === norm(lang).split('-')[0]);
      const exact = all.filter(v => norm(v.lang) === norm(lang)), pool = exact.length > 1 ? exact : all;
      const who = [...new Set(lines.map(l => l[0]))];
      if (!TTS || cancel) return ok();
      TTS.cancel();
      lines.forEach(([w, text], i) => {
        const u = new SpeechSynthesisUtterance(text), k = who.indexOf(w);
        u.lang = lang; u.rate = 0.95;
        if (pool.length) u.voice = pool[k % pool.length];
        u.pitch = pool.length > k ? 1 : PITCH[k % PITCH.length];
        if (i === lines.length - 1) u.onend = u.onerror = () => ok();
        TTS.speak(u);
      });
    })();
  });
  b.classList.remove('on');
  if (now?.b === b) now = null;
  limits();
}

// ---------- the exam's replay limit ----------
const KEY = () => typeof document !== 'undefined' && document.body.dataset.plays ? `plays-${document.body.dataset.plays}` : null;
const counts = () => { try { return JSON.parse(sessionStorage[KEY()] ?? '{}'); } catch { return {}; } };
function count(b) {
  if (!KEY()) return;
  const c = counts(); c[b.dataset.id] = (c[b.dataset.id] ?? 0) + 1;
  try { sessionStorage[KEY()] = JSON.stringify(c); } catch {}
}
// plays left for a button (Infinity outside the exam)
export const left = b => KEY() ? Math.max(0, (+b.dataset.plays || 1) - (counts()[b.dataset.id] ?? 0)) : Infinity;
function limits() {
  if (!KEY()) return;
  for (const b of document.querySelectorAll('button.listen[data-speech]:not(:disabled)'))
    if (!b.classList.contains('on') && !left(b)) { b.disabled = true; b.title = "Dimainkan seberapa kali yang dibenarkan oleh peperiksaan"; }
}

// ---------- dictation: speech to text in the target language (Chrome, Edge, Safari; Firefox has none) ----------
const SR = typeof window !== 'undefined' ? window.SpeechRecognition || window.webkitSpeechRecognition : null;
export const canDictate = !!SR;
// transcribe until stop(): onText(everything heard so far), onEnd(the final text)
export function dictate(lang, { onText, onEnd } = {}) {
  const r = new SR(); let said = '', live = true;
  Object.assign(r, { lang, continuous: true, interimResults: true });
  r.onresult = e => {
    let guess = '';
    for (let i = e.resultIndex; i < e.results.length; i++) if (e.results[i].isFinal) said += e.results[i][0].transcript + ' '; else guess += e.results[i][0].transcript;
    onText?.((said + guess).replace(/\s+/g, ' ').trim());
  };
  r.onerror = e => { if (/not-allowed|audio-capture/.test(e.error)) live = false; };
  r.onend = () => { if (live) try { return r.start(); } catch {} onEnd?.(said.replace(/\s+/g, ' ').trim()); };   // Chrome stops after a pause: carry on
  r.start();
  return { stop: () => { live = false; r.stop(); } };
}

if (typeof document !== 'undefined' && !window.__speechButtons) {
  window.__speechButtons = true;
  const st = document.createElement('style');   // js/music.js's Play button, for pages without music
  st.textContent = `button.listen { font: 500 13px var(--sans); color: var(--strong); background: var(--card, #fbfbfa); border: 1px solid var(--faint); border-radius: 999px; padding: 6px 14px 6px 30px; cursor: pointer; position: relative; margin: 6px 0; }
    button.listen::before { content: ''; position: absolute; left: 13px; top: 50%; translate: 0 -50%; border-left: 9px solid currentColor; border-block: 5.5px solid transparent; }
    button.listen.on::before { border: 0; width: 9px; height: 10px; background: currentColor; }
    button.listen:hover { border-color: var(--mid); } button.listen:focus-visible { outline: 2px solid var(--strong); outline-offset: 2px; }
    button.listen:disabled { opacity: .5; cursor: default; border-color: var(--faint); }`;
  document.head.append(st);
  document.addEventListener('click', e => {
    const b = e.target.closest('button.listen[data-speech]');
    if (!b) return;
    e.preventDefault(); e.stopPropagation();
    if (b.classList.contains('on')) stop(); else play(b);
  }, true);
  new MutationObserver(limits).observe(document.body, { childList: true, subtree: true });
  limits();
}
