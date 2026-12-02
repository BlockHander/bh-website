// Chapter 2, page by page: water waves (linear wave theory). Text and charts on the left page; on the right, the
// camera, the lit thing and the scene. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample } from '../flow.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const W = M.SWELL, SH = M.SHALLOW, GR = M.GROUP, SO = M.SHOAL, TS = M.TSUNAMI;

export const PAGES = [
  {
    kicker: 'Chapter 2', title: 'Water waves', sub: 'energy moves, water stays',
    body: `
      <p class="lede">A swell crosses an ocean, but the water in it does not. Each parcel goes round a small loop and comes back where it started; only the <b>shape</b> and the <b>energy</b> travel on.</p>
      <p>The figure is a ${W.H} m swell with a ${W.T} s period: crests ${f(W.L, 0)} m apart, moving at ${f(W.c, 1)} m/s. Every dot is a parcel of water, circling once per wave. The red one is at the surface.</p>
      <p>This chapter uses <b>linear (Airy) wave theory</b>: small waves, so the surface slope is small, on water that is otherwise still. It explains why long waves outrun short ones, why a tsunami crosses an ocean at jet speed, and why waves steepen and break on a beach.</p>
      <p class="hintline">Motion drawn ${M.DRAW}× larger than it is.</p>`,
    cam: cam('orbits', 23, { az: -12, el: 8 }), lit: 'swell', look: {}, scene: 'orbits',
    fig: 'Parcels circling under a swell',
  },
  {
    kicker: '2.1', title: 'Describing a wave', sub: 'height, length, period, speed',
    body: `
      <p class="lede">A small wave’s surface is a traveling cosine:</p>
      <div class="eq">${tex(String.raw`\eta(x, t) = \frac{H}{2}\cos(kx - \omega t), \qquad k = \frac{2\pi}{\lambda},\quad \omega = \frac{2\pi}{T}`)}</div>
      <p>The <b>height</b> <i>H</i> is crest to trough (${W.H} m), the <b>wavelength</b> λ crest to crest (${f(W.L, 1)} m), the <b>period</b> <i>T</i> the time between crests passing one point (${W.T} s). A crest moves one wavelength each period, so its speed, the <b>phase speed</b> or celerity, is</p>
      <div class="eq">${tex(String.raw`c = \frac{\lambda}{T} = \frac{\omega}{k} = ${f(W.c, 1)}\text{ m/s}`)}</div>
      <p>The <b>steepness</b> <i>H</i>/λ = ${f(W.steep, 3)} is what “small” means here: linear theory holds while it is a few percent.</p>
      <p class="hintline">Heights drawn about 9× taller than lengths.</p>`,
    cam: cam('anatomy', 23, { az: -6, el: 5 }), lit: 'crest', look: {}, scene: 'anatomy',
    fig: 'Height, wavelength and a crest on the move',
  },
  {
    kicker: '2.2', title: 'The dispersion relation', sub: 'long waves travel faster',
    body: `
      <p class="lede">Gravity pulls a raised crest back down; the water’s inertia carries it past level. Solving Laplace’s equation for the flow beneath, with that balance at the surface, ties the frequency to the wavenumber and the depth <i>h</i>:</p>
      <div class="eq">${tex(String.raw`\omega^2 = g k \tanh(kh)`)}</div>
      <p>So the speed <i>c</i> = ω/<i>k</i> depends on the wavelength: water waves are <b>dispersive</b>. Two limits:</p>
      <div class="eq">${tex(String.raw`kh \gg 1:\; c = \sqrt{\frac{g\lambda}{2\pi}} \qquad\quad kh \ll 1:\; c = \sqrt{g h}`)}</div>
      <p>Deep water (<i>h</i> &gt; λ/2) does not feel the bottom: longer waves are faster. Shallow water (<i>h</i> &lt; λ/20) slows every wave to the same √(<i>gh</i>). On the board, <i>h</i> = ${M.DISP_H} m: short waves follow the deep curve, long ones flatten out at ${f(M.cShallow(M.DISP_H))} m/s. The ${W.T} s swell arriving here has slowed to ${f(M.DISP.swell)} m/s and shortened to ${f(M.DISP.swellL, 1)} m; its period does not change.</p>`,
    cam: cam('disp', 25, { az: -6, el: 5, dx: 0.4 }), lit: 'disp', look: {}, scene: 'disp',
    fig: 'Wave speed against wavelength, 10 m deep',
  },
  {
    kicker: '2.3', title: 'Deep water', sub: 'circles that fade with depth',
    body: `
      <p class="lede">Under a deep-water wave each parcel moves in a circle. At the surface its radius is <i>H</i>/2 = ${f(W.a, 1)} m and its speed ${tex.inline(String.raw`a\omega`)} = ${f(W.u)} m/s, far less than the ${f(W.c, 1)} m/s of the crest. Below, the circles shrink exponentially:</p>
      <div class="eq">${tex(String.raw`r(z) = \frac{H}{2}\,e^{kz} \qquad (z \le 0)`)}</div>
      <p>Half a wavelength down (${f(W.L / 2, 0)} m) the orbit is <i>e</i><sup>−π</sup> = ${f(100 * W.half, 1)}% of the surface one: a submarine there hardly feels a storm. That is also why “deep” means <i>h</i> &gt; λ/2: the bottom is out of reach.</p>
      <p>In deep water <i>c</i> = <i>gT</i>/2π and λ = <i>gT</i>²/2π, so a ${W.T} s swell is ${f(W.L, 0)} m long. Measure the period of the waves at a beach and you know how far they have come and how fast.</p>
      <div class="charts">${chart({ x0: 0, x1: 80, y0: 0, y1: 100, xlabel: 'depth below the surface (m)', ylabel: 'orbit size, % of the surface’s', label: 'Orbit size against depth: an exponential fall to 4 percent at half a wavelength', h: 140,
        series: [{ pts: sample(d => 100 * M.decay(-d), 0, 80) }], marks: [[W.L / 2, 100 * W.half, 'λ/2', -10, -10]] })}</div>`,
    cam: cam('orbits', 20, { az: -4, el: 3 }), lit: 'decay', look: {}, scene: 'orbits',
    fig: 'Orbits shrinking with depth',
  },
  {
    kicker: '2.4', title: 'Shallow water and tsunamis', sub: 'every wave at √(gh)',
    body: `
      <p class="lede">When the wave is much longer than the water is deep, the orbits flatten into <b>ellipses</b>. The water sloshes back and forth almost as much at the bed as at the top, and the speed no longer depends on the wavelength. On this ${SH.h} m shelf a ${SH.T} s wave is ${f(SH.L, 0)} m long (<i>h</i>/λ = ${f(SH.ratio, 3)}) and moves at ${f(SH.c, 2)} m/s; √(<i>gh</i>) gives ${f(SH.cs, 2)} m/s.</p>
      <p>A <b>tsunami</b>, set off by an earthquake lifting the sea floor, can be a hundred kilometers long, so even the deep ocean is shallow to it:</p>
      <table class="data"><tr><th></th><th>depth</th><th><i>c</i> = √(<i>gh</i>)</th></tr>
        ${TS.map(t => `<tr><td>${t.where}</td><td>${t.h.toLocaleString('en-US')} m</td><td>${f(t.c, 0)} m/s = ${f(t.kmh, 0)} km/h</td></tr>`).join('')}</table>
      <p>As it reaches shallow water it slows from airliner speed to a run. The back catches up with the front, the wave shortens, and its energy piles up into height.</p>
      <p class="hintline">Sideways motion drawn ${M.XDRAW}× larger than it is.</p>`,
    cam: cam('shallow', 22, { az: -6, el: 4 }), lit: 'ellipses', look: {}, scene: 'shallow',
    fig: 'Flattened orbits on a shallow shelf',
  },
  {
    kicker: '2.5', title: 'Group velocity', sub: 'the energy travels at its own speed',
    body: `
      <p class="lede">Add two waves of slightly different length and they beat: the crests are grouped under an <b>envelope</b>. Each crest travels at the phase speed, but the envelope, and with it the energy, travels at the <b>group velocity</b>:</p>
      <div class="eq">${tex(String.raw`c_g = \frac{d\omega}{dk} = \frac{c}{2}\left(1 + \frac{2kh}{\sinh 2kh}\right)`)}</div>
      <p>In deep water <i>c</i><sub>g</sub> = <i>c</i>/2; in shallow water <i>c</i><sub>g</sub> = <i>c</i>. Here, two deep-water waves ${f(GR.L1, 1)} m and ${f(GR.L2, 1)} m long: the crests move at ${f(GR.c, 2)} m/s, the envelope at ${f(GR.cg, 2)} m/s.</p>
      <p>Follow the red crest: it is born at the back of a group, grows as it passes the middle and dies at the front. A swell from a distant storm arrives as such groups (“sets”), and their energy has crossed the ocean at <i>c</i><sub>g</sub>, not <i>c</i>.</p>
      <p class="hintline">Shown ${GR.speed}× faster than real; heights not to scale.</p>`,
    cam: cam('group', 22, { az: -6, el: 4 }), lit: 'envelope', look: {}, scene: 'group',
    fig: 'Crests running through a slower envelope',
  },
  {
    kicker: '2.6', title: 'Shoaling and breaking', sub: 'slower, shorter, taller, over',
    body: `
      <p class="lede">Coming ashore, a wave keeps its period but slows, so it shortens: this ${SO.T} s wave is ${f(SO.L0, 0)} m long in ${SO.h0} m of water and ${f(SO.Lb, 0)} m long where it breaks. Its energy flux, energy per area times <i>c</i><sub>g</sub>, has nowhere to go, so as <i>c</i><sub>g</sub> falls the height rises:</p>
      <div class="eq">${tex(String.raw`H\sqrt{c_g} = \text{constant} \quad\Rightarrow\quad \frac{H}{H_0} = \sqrt{\frac{c_{g0}}{c_g}}`)}</div>
      <p>A wave breaks when it can no longer support its crest. In shallow water that happens when <i>H</i> ≈ ${SO.gamma}<i>h</i> (McCowan’s limit); in deep water when the steepness passes about 1/7. This ${SO.H0} m wave grows to ${f(SO.Hb)} m and breaks in ${f(SO.hb)} m of water, ${f(SO.len - SO.xb, 0)} m from the shoreline.</p>
      <div class="charts">${chart({ x0: 0, x1: SO.h0, y0: 0, y1: 2, xlabel: 'depth h (m)', ylabel: 'wave height H (m)', label: 'Wave height against depth while shoaling, and the breaking line H = 0.78h', h: 140, xlabels: [0, SO.h0],
        series: [{ pts: sample(h => M.heightAt(h), SO.hb, SO.h0) }, { cls: 'trend', pts: [[0, 0], [2 / SO.gamma, 2]], tag: [1.5, SO.gamma * 1.5, 'H = 0.78h'] }], marks: [[SO.hb, SO.Hb, 'breaks', 8, 4]] })}</div>`,
    cam: cam('shoal', 22, { az: -8, el: 4 }), lit: 'break', look: {}, scene: 'shoal',
    fig: 'A wave shoaling and breaking on a beach',
  },
];

export const PLATES = {
  swell: { text: `Each parcel goes once round its loop per wave period. Its speed is far smaller than the crest’s: the shape moves on, the water does not.`,
    facts: () => [['T', `${W.T} s`], ['λ = gT²/2π', `${f(W.L, 1)} m`], ['c = λ/T', `${f(W.c, 2)} m/s`], ['orbit speed aω', `${f(W.u, 2)} m/s`]] },
  decay: { text: `The orbits shrink by a factor e for every λ/2π of depth (${f(1 / W.k, 1)} m here).`,
    facts: () => [['k', `${f(W.k, 4)} 1/m`], ['at 8 m', `${f(100 * M.decay(-8), 1)}%`], ['at 28 m', `${f(100 * M.decay(-28), 1)}%`], ['at λ/2', `${f(100 * W.half, 1)}%`]] },
  anatomy: { text: `The surface of a small wave: a cosine moving to the right.`,
    facts: () => [['H', `${W.H} m`], ['λ', `${f(W.L, 1)} m`], ['T', `${W.T} s`], ['H/λ', f(W.steep, 4)]] },
  crest: { text: `A crest moves one wavelength in one period.`,
    facts: () => [['k = 2π/λ', `${f(W.k, 4)} 1/m`], ['ω = 2π/T', `${f(W.w, 4)} 1/s`], ['c = ω/k', `${f(W.c, 2)} m/s`]] },
  disp: { text: `Every wavelength has its own speed. On 10 m of water, short waves feel no bottom and follow the deep curve; long ones are held to √(gh).`,
    facts: () => [['h', `${M.DISP_H} m`], ['λ = 20 m', `${f(M.cOfLambda(20, M.DISP_H), 2)} m/s`], ['λ = 100 m', `${f(M.cOfLambda(100, M.DISP_H), 2)} m/s`], ['λ = 300 m', `${f(M.cOfLambda(300, M.DISP_H), 2)} m/s`], ['√(gh)', `${f(M.cShallow(M.DISP_H), 2)} m/s`]] },
  limits: { text: `The deep-water line rises without end as √λ; the shallow-water line is flat. The true curve leaves the first and joins the second.`,
    facts: () => [['deep, λ = 20 m', `${f(M.cDeep(20), 2)} m/s`], ['shallow, h = 10 m', `${f(M.cShallow(M.DISP_H), 2)} m/s`]] },
  shallow: { text: `A long wave on a shelf: the speed is set by the depth alone.`,
    facts: () => [['h', `${SH.h} m`], ['T', `${SH.T} s`], ['λ', `${f(SH.L, 1)} m`], ['c', `${f(SH.c, 2)} m/s`], ['√(gh)', `${f(SH.cs, 2)} m/s`]] },
  ellipses: { text: `Near the bed the vertical motion vanishes (the water can’t go through the floor), but the sideways sweep is almost as large as at the top.`,
    facts: () => [0.4, 3.4].flatMap(z => { const [A, Bv] = M.ellipse(z); return [[`${f(z, 1)} m above the bed: across`, `${f(A, 2)} m`], [`${f(z, 1)} m above the bed: up and down`, `${f(Bv, 3)} m`]]; }) },
  group: { text: `Two waves of nearly equal length, added: where their crests line up the sum is high, half a beat later they cancel.`,
    facts: () => [['λ₁, λ₂', `${f(GR.L1, 1)} m, ${f(GR.L2, 1)} m`], ['one group', `${f(GR.packet, 0)} m long`], ['crests c', `${f(GR.c, 2)} m/s`]] },
  envelope: { text: `The envelope is the slow beat between the two waves. It moves at Δω/Δk, the group velocity.`,
    facts: () => [['Δω/Δk', `${f(GR.cg, 2)} m/s`], ['c_g / c', f(GR.cg / GR.c, 3)]] },
  beach: { text: `The wave slows and shortens as the water shallows, and its height grows to carry the same energy flux.`,
    facts: () => [['offshore: h, H, λ', `${SO.h0} m, ${SO.H0} m, ${f(SO.L0, 1)} m`], ['at breaking: h, H, λ', `${f(SO.hb, 2)} m, ${f(SO.Hb, 2)} m, ${f(SO.Lb, 1)} m`]] },
  break: { text: `Past this line the crest outruns the water beneath it and spills or plunges; the broken wave runs ashore as a bore, its height held near 0.78h.`,
    facts: () => [['H / h at breaking', f(SO.Hb / SO.hb, 3)], ['distance from shore', `${f(SO.len - SO.xb, 1)} m`]] },
};
