// Modern physics kit: the shapes every chapter of this book draws with, so they read as one book. Photons are short
// wave trains (a tube that wiggles at its own drawn wavelength); particles are paper beads; nuclei are packed balls of
// nucleons (protons grey, neutrons white); a light clock is two mirrors with a photon between; rulers and graph paper
// come from calculus's kit. Flat lines take their colours from COLOR. Nothing here keeps time: each chapter's model.js
// does, and its world.js poses these from the one clock.
import * as THREE from 'three';
import { part, box, lines, liveTube, V } from './engine/parts.js';
import { COLOR } from './engine/colors.js';

export { V };
const TAU = Math.PI * 2;
export const ball = new THREE.SphereGeometry(1, 18, 12);
// 'ctick': a tick-styled label centered on its point (the book's .tick class hangs to the left of it)
const centered = html => `<span style="display:inline-block;transform:translateX(50%)">${html}</span>`;
export const mark = (html, at, cls = 'mark') => cls === 'ctick' ? { cls: 'tick', html: centered(html), at } : { cls, html, at };
export const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
const ease = u => (u = clamp01(u), u * u * (3 - 2 * u));
// a fade at both ends of a stretch u ∈ [0, 1], so a loop closes on nothing
export const ends = (u, e = 0.08) => ease(u / e) * (1 - ease((u - 1 + e) / e));
export const fx = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
export const sci = (x, n = 2) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return `${m.toFixed(n).replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };

// a small sphere placed by hand each frame (never by the explode springs)
export const bead = (parent, r, pal, name, tone = 'mid') => { const m = part(parent, ball, { pal, tone, name }); m.scale.setScalar(r); m.userData.home = null; return m; };
// dashed line between two world points
export function dashes(parent, a, b, n = 24, color = COLOR.mid) {
  const out = [];
  for (let k = 0; k < n; k++) out.push(...a.clone().lerp(b, k / n).toArray(), ...a.clone().lerp(b, (k + 0.55) / n).toArray());
  return lines(parent, out, color);
}
// a photon: a short wave train along dir, ending at head. set(head, dir, len, lam, ph, amp): lam is its drawn wavelength
export function packet(parent, pal, name, { n = 90, r = 0.03, amp = 0.2 } = {}) {
  const geo = liveTube(n, r, 8), m = part(parent, geo, { pal, tone: 'hi', name });
  m.userData.home = null;
  const pts = Array.from({ length: n + 1 }, () => V()), side = V();
  m.set = (head, dir, len, lam, ph = 0, a = amp) => {
    side.set(-dir.y, dir.x, 0);
    for (let i = 0; i <= n; i++) {
      const s = i / n, env = Math.sin(Math.PI * s) ** 2, back = (1 - s) * len;
      pts[i].copy(head).addScaledVector(dir, -back).addScaledVector(side, a * env * Math.sin(TAU * back / lam + ph));
    }
    geo.update(pts);
  };
  return m;
}
// a path traced as it is travelled: set(points) with up to n + 1 of them (the rest pile on the last)
export function trail(parent, pal, name, { n = 120, r = 0.02, tone = 'mid' } = {}) {
  const geo = liveTube(n, r, 6), m = part(parent, geo, { pal, tone, name });
  m.userData.home = null;
  const pts = Array.from({ length: n + 1 }, () => V());
  m.set = list => { if (list.length < 2) { m.visible = false; return; } m.visible = true; for (let i = 0; i <= n; i++) pts[i].copy(list[Math.min(i, list.length - 1)]); geo.update(pts); };
  return m;
}
// a light clock: two mirrors h apart, facing, around (0, 0) of its own group; returns { g, photon } (move g to move it)
export function lightClock(parent, h, { w = 0.9, name = "Relógio de luz", pal = 'base' } = {}) {
  const g = new THREE.Group(); parent.add(g);
  for (const y of [-h / 2 - 0.06, h / 2 + 0.06]) part(g, box(w, 0.1, 0.5, 0.02), { pal, tone: 'mid', name: `${name}: espelho`, pos: [0, y, 0] });
  part(g, box(0.05, h + 0.2, 0.05, 0.01), { pal: 'dark', tone: 'faint', name: `${name}: moldura`, pos: [-w / 2 - 0.05, 0, -0.22] });
  part(g, box(0.05, h + 0.2, 0.05, 0.01), { pal: 'dark', tone: 'faint', name: `${name}: moldura`, pos: [w / 2 + 0.05, 0, -0.22] });
  const photon = bead(g, 0.1, 'red', `${name}: pulso de luz`, 'hi');
  return { g, photon };
}
// a nucleus of A nucleons (Z of them protons, grey), packed in a ball of radius R; returns the beads, positioned around
// (0, 0, 0) of the parent (move the parent, or each bead from userData.o)
export function nucleus(parent, A, Z, R, name, r = 0.17) {
  const out = [];
  for (let i = 0; i < A; i++) {
    const y = 1 - 2 * (i + 0.5) / A, rr = Math.sqrt(1 - y * y), a = i * 2.39996, o = V(R * rr * Math.cos(a), R * y, R * rr * Math.sin(a));
    const p = i * Z / A % 1 < Z / A + 1e-9 && Math.floor((i + 1) * Z / A) > Math.floor(i * Z / A);   // spread the protons through the ball
    const m = part(parent, ball, { pal: p ? 'dark' : 'paper', tone: 'mid', name: `${name}: ${p ? 'proton' : 'neutron'}`, pos: o.toArray() });
    m.scale.setScalar(r); m.userData.o = o; out.push(m);
  }
  return out;
}
// expanding ring of light around c (a crest spreading at the speed of light in the figure): set(c, radius). Its line
// keeps its thickness at any radius (a scaled torus would thicken)
export function ring(parent, pal, name, r = 0.03, n = 96) {
  const geo = liveTube(n, r, 6), m = part(parent, geo, { pal, tone: 'hi', name });
  m.userData.home = null;
  const pts = Array.from({ length: n + 1 }, () => V());
  m.set = (c, R) => { m.visible = R > 0.02; for (let i = 0; i <= n; i++) pts[i].set(c.x + R * Math.cos(TAU * i / n), c.y + R * Math.sin(TAU * i / n), c.z); geo.update(pts); };
  return m;
}
