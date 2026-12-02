// The nav's Profile pill, once there's a sign-in (tools/build.mjs and engine/book.js load this): the student's portrait
// inside a ring that fills toward the next level, the level on a brass badge, then the word. Hovering it (or keyboard
// focus) opens a dropdown: portrait, rank and XP, today's goal, the streak, Subscription, Feedback (js/feedback.js) and Log out. A click still goes to the
// profile. The drawer tells it about each answer (an 'rw:progress' event): the ring fills and +N XP drops in under it.
import { sb, status } from './app.js';
import { load, compute, need, rankOf, FLAME, GOAL, pfp } from './rewards.js';

const a = document.getElementById('nav-auth');
const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
let P = null, k = null;
const ringOf = P => P.into / P.span;
function draw() {
  const word = a.querySelector('.word')?.textContent || a.textContent;   // 'Profile', in the page's language
  a.classList.add('lvl'); a.style.setProperty('--p', ringOf(P));
  a.innerHTML = `<span class="ring">${pfp(k, 'sm')}<i class="lv">${P.level}</i></span><span class="word">${word}</span>`;
  a.setAttribute('aria-label', `Profil: tahap ${P.level}, ${P.rank}, ${P.xp.toLocaleString()} XP`);
  menu();
  try { localStorage.lvl = JSON.stringify({ p: ringOf(P), html: a.innerHTML, label: a.getAttribute('aria-label') }); } catch {}
}
// the dropdown: beside the pill (not inside it: a link can't hold the links and the button)
function menu() {
  let w = a.closest('.pfw');
  if (!w) { w = Object.assign(document.createElement('span'), { className: 'pfw' }); a.before(w); w.append(a); }
  const d = w.querySelector('.pfd') ?? w.appendChild(Object.assign(document.createElement('div'), { className: 'pfd' }));
  const next = P.level + 1;
  d.innerHTML = `<span class="hd">${pfp(k)}<span><span class="rw-k">Aras ${P.level}</span><b>${P.rank}</b></span></span>
    <span class="rw-bar"><i style="--w:${100 * ringOf(P)}%"></i></span>
    <span class="xp">${P.xp.toLocaleString()} / ${need(next).toLocaleString()} ke Aras ${next}${rankOf(next) !== P.rank ? `, ${rankOf(next)}` : ''}</span><hr>
    <span class="ln"><span>Hari ini</span><span class="v">${Math.min(P.today, GOAL)} daripada ${GOAL}</span></span>
    <span class="goal">${Array.from({ length: GOAL }, (_, i) => `<i class="${i < P.today ? 'on' : ''}"></i>`).join('')}</span>
    <span class="ln"><span>Rentetan</span><span class="v">${P.streak ? FLAME : ''}${P.streak} ${P.streak === 1 ? 'day' : 'days'}</span></span><hr>
    <span class="lk"><a href="/atlas/atlas/ms/notes/">Nota saya</a><a href="/atlas/atlas/ms/account/subscription/">Langganan</a><button type="button" data-feedback="menu">Maklum balas</button><button type="button" data-out>Log keluar</button></span>`;
  d.querySelector('[data-out]').onclick = async () => { await sb.auth.signOut(); (await import('./notes-store.js')).forget(); try { localStorage.removeItem('lvl'); localStorage.removeItem('premium'); } catch {} location.assign('/'); };
}
// after an answer: +N XP under the pill; across a level the ring fills, glows and flares, then turns over
function progress({ P: np, gains = [] }) {
  if (!P || !a.classList.contains('lvl')) { P = np; return; }
  const ring = a.querySelector('.ring'), up = np.level > P.level, xp = gains.reduce((t, g) => t + g.xp, 0);
  const restart = (el, c) => { el.classList.remove(c); void el.offsetWidth; el.classList.add(c); };
  if (xp && ring.offsetParent) {
    a.closest('.pfw').querySelector('.rw-plus')?.remove();
    const t = Object.assign(document.createElement('span'), { className: 'rw-plus', textContent: `+${xp} XP` }); t.setAttribute('aria-hidden', 'true');
    a.closest('.pfw').append(t); setTimeout(() => t.remove(), 1100);
    restart(ring, 'pulse');
  }
  if (!up || still()) { P = np; draw(); return; }
  a.style.setProperty('--p', 1);
  setTimeout(() => {
    ring.classList.add('full'); restart(ring, 'flare'); a.querySelector('.lv').textContent = np.level;
    setTimeout(() => { ring.style.transition = 'none'; P = np; draw(); const r = a.querySelector('.ring'); r.classList.add('full'); setTimeout(() => r.classList.remove('full'), 900); }, 500);
  }, 650);
}

if (a) {
  // the pill as it was last drawn, at once (the site nav's head script does this before the first paint; a chapter's bar here)
  if (!a.classList.contains('lvl')) { let c = null; try { c = JSON.parse(localStorage.lvl || 'null'); } catch {}
    if (c) { const w = a.textContent; a.classList.add('lvl'); a.innerHTML = c.html; a.style.setProperty('--p', c.p); const s = a.querySelector('.word'); if (s) s.textContent = w; } }
  if (!(await status())) {   // the stored sign-in was dropped (status() signs it out): back to plain text
    a.classList.remove('lvl'); a.textContent = a.querySelector('.word')?.textContent ?? a.textContent;
    try { localStorage.removeItem('lvl'); } catch {}
  } else {
    const [{ sets, atts, exams }, r] = await Promise.all([load(), sb.rpc('my_portrait')]);
    P = compute(sets, atts, exams); k = r.data ?? 'sailor';   // ponytail: 'sailor' until the classes migration (my_portrait) is live
    draw();
    document.addEventListener('rw:progress', e => progress(e.detail));
    document.addEventListener('rw:portrait', e => { k = e.detail; draw(); });
  }
}
