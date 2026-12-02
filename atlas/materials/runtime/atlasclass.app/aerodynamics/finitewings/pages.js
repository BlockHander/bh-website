// Chapter 4, page by page: finite wings. Tip vortices, downwash and induced drag, the spanwise lift, aspect ratio and
// the finite-wing lift slope. Every number from model.js (Prandtl's lifting-line theory, solved there).
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { ST } from './world.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const at = (k, dx = 0, dy = 0, dz = 0) => [ST[k] + dx, dy, dz];
const F = M.FLIGHT;

export const PAGES = [
  {
    kicker: 'Chapter 4', title: 'Finite wings', sub: 'what happens at the tips',
    body: `
      <p class="lede">Chapter 2’s airfoil was a slice of a wing with no ends. A real wing stops, and at its tips the higher pressure under the wing spills round onto the lower-pressure top.</p>
      <p>That spill, carried downstream, rolls up into a pair of <b>tip vortices</b>: air swirling up outside each tip and down inside. They trail behind every airplane for kilometers, strong enough that air traffic control spaces airplanes behind heavier ones to let them decay.</p>
      <p>The circulation that gives a wing section its lift can’t simply end at the tip: a vortex line can’t stop in the air (Helmholtz’s theorem). Lifting-line theory pictures the wing as a <b>bound vortex</b> along the span that bends back at each tip into the trailing vortices, a horseshoe.</p>
      <p class="hintline">Blue dots ride the two vortices downstream. Click the wing for its numbers.</p>`,
    cam: { target: at('vortex', 2.4, 1.0, 0), az: -38, el: 22, dist: 23 }, lit: 'vortex', scene: 'vortex', look: {},
    fig: 'A wing trailing its tip vortices',
  },
  {
    kicker: '4.1', title: 'Downwash and induced drag', sub: 'the price of lift on a finite wing',
    body: `
      <p class="lede">The trailing vortices push the air at the wing down: the <b>downwash</b> <i>w</i>. Each section then meets a <b>local relative wind</b> tilted down by the <b>induced angle</b> α<sub><i>i</i></sub> ≈ <i>w</i>/<i>V</i><sub>∞</sub>, and it sees a smaller effective angle of attack:</p>
      <div class="eq">${tex(String.raw`\alpha_\text{eff} = \alpha - \alpha_i`)}</div>
      <p>Its lift is square to that local wind, so it leans back by α<sub><i>i</i></sub>. Measured against the freestream, it has a backward part: the <b>induced drag</b>, drag that exists only because the wing makes lift with a finite span.</p>
      <div class="eq">${tex(String.raw`D_i \approx L\,\alpha_i, \qquad C_{D,i} = \frac{C_L^2}{\pi e\, AR}`)}</div>
      <p>A ${f(F.W / 1000, 0)} kN airplane on a ${M.RECT.b} m by ${M.RECT.c} m wing at ${F.V} m/s (sea level) flies at <i>C<sub>L</sub></i> = ${f(F.CL, 3)}. The induced angle is about ${f(F.ai / M.DEG, 2)}°, a downwash near ${f(F.w, 1)} m/s, and the induced drag ${f(F.Di, 0)} N.</p>
      <p class="hintline">Side view of one section. The angles are drawn five times larger than they are.</p>`,
    cam: { target: at('downwash', -1.0, 1.9), az: 0, el: 4, dist: 14 }, lit: 'downwash', scene: 'downwash', look: {},
    fig: 'Lift tilted back by the downwash',
  },
  {
    kicker: '4.2', title: 'Lift along the span', sub: 'the elliptic ideal',
    body: `
      <p class="lede">Lift falls to zero at each tip and peaks in the middle. How it is shared along the span sets the downwash, and the downwash sets the induced drag.</p>
      <p>Prandtl showed that for a given span and lift, the induced drag is least when the lift is spread <b>elliptically</b>. Then the downwash is the same all along the span, and</p>
      <div class="eq">${tex(String.raw`\alpha_i = \frac{C_L}{\pi AR}, \qquad C_{D,i} = \frac{C_L^2}{\pi AR}\quad (e = 1)`)}</div>
      <p>An untwisted wing with an elliptic planform does this. Any other shape has a <b>span efficiency</b> <i>e</i> &lt; 1. Lifting-line theory, solved for these two wings of the same span and area, gives:</p>
      <table class="data">
        <tr><th>planform</th><th><i>e</i></th><th><i>C<sub>L</sub></i> at α − α<sub>L0</sub> = ${f(M.ALPHA / M.DEG, 0)}°</th></tr>
        <tr><td>elliptic</td><td>${f(M.ell.e, 3)}</td><td>${f(M.ell.CL, 3)}</td></tr>
        <tr><td>rectangular, <i>AR</i> ${f(M.rect.AR, 2)}</td><td>${f(M.rect.e, 3)}</td><td>${f(M.rect.CL, 3)}</td></tr>
      </table>
      <p>The rectangle loses little. Tapering a wing gets nearly all of the ellipse’s benefit and is far easier to build.</p>
      <p class="hintline">Red bars: lift per unit span. Blue arrows: downwash, even under the ellipse, strongest at the rectangle’s tips.</p>`,
    cam: { target: at('distribution', 0, 1.9), az: -10, el: 24, dist: 18 }, lit: 'distribution', scene: 'distribution', look: {},
    fig: 'Elliptic and rectangular wings',
  },
  {
    kicker: '4.3', title: 'Aspect ratio', sub: 'long, slim wings',
    body: `
      <p class="lede">The <b>aspect ratio</b> measures how long and slim a wing is: span squared over area.</p>
      <div class="eq">${tex(String.raw`AR = \frac{b^2}{S}`)}</div>
      <p>Induced drag goes as 1/<i>AR</i>: spreading the same lift over a longer span pushes more air down more gently. Two rectangular wings of the same ${f(M.rect.S, 0)} m² area:</p>
      <table class="data">
        <tr><th></th><th><i>AR</i></th><th><i>e</i></th><th><i>D<sub>i</sub></i> at ${F.V} m/s, ${f(F.W / 1000, 0)} kN</th></tr>
        <tr><td>${M.RECT.b} m × ${M.RECT.c} m</td><td>${f(M.rect.AR, 2)}</td><td>${f(M.rect.e, 3)}</td><td>${f(F.Di, 0)} N</td></tr>
        <tr><td>${M.GLIDER.b} m × ${M.GLIDER.c} m</td><td>${f(M.glider.AR, 0)}</td><td>${f(M.glider.e, 3)}</td><td>${f(F.DiG, 0)} N</td></tr>
      </table>
      <p>That is why high-performance gliders have aspect ratios of 20 and more, and why induced drag matters most at low speed, where <i>C<sub>L</sub></i> is high. Winglets recover some of the same benefit without the extra span.</p>`,
    cam: { target: at('aspect', 0.5, 2.3), az: -4, el: 5, dist: 22 }, lit: 'aspect', scene: 'aspect', look: {},
    fig: 'Same area, different aspect ratio',
  },
  {
    kicker: '4.4', title: 'The finite-wing lift slope', sub: 'a wing lifts less than its airfoil',
    body: `
      <p class="lede">Because the downwash eats part of the angle of attack, a finite wing needs a larger angle than its airfoil for the same lift. Its lift slope <i>a</i> is smaller than the airfoil’s <i>a</i><sub>0</sub>:</p>
      <div class="eq">${tex(String.raw`a = \frac{a_0}{1 + \dfrac{a_0}{\pi e\, AR}}`)}</div>
      <p>For an elliptic wing of <i>AR</i> ${f(M.RECT.b / M.RECT.c, 2)}, that is ${f(M.slopeFormula(6.25), 2)} per radian against 2π = ${f(M.A0, 2)}. Lifting-line theory for rectangular wings gives:</p>
      <table class="data">
        <tr><th><i>AR</i></th><th><i>a</i> (per radian)</th><th>per degree</th></tr>
        ${M.SLOPES.map(s => `<tr><td>${s.AR}</td><td>${f(s.ll, 2)}</td><td>${f(s.ll * M.DEG, 4)}</td></tr>`).join('')}
        <tr><td>∞ (the airfoil)</td><td>${f(M.A0, 2)}</td><td>${f(M.A0 * M.DEG, 4)}</td></tr>
      </table>
      <p>Low aspect ratio wings (fighters, flying wings) need high angles to lift; airliners and gliders sit near their airfoils’ slope.</p>`,
    cam: { target: at('slope', 0.35, 2.3), az: -4, el: 4, dist: 14.5 }, lit: 'slope', scene: 'slope', look: {},
    fig: 'Lift slopes of finite wings',
  },
];

export const PLATES = {
  vortex: { text: `Below the wing the pressure is higher than above. At each tip the air spills round from below to above; behind the wing that spill rolls up into two counter-rotating vortices that sink slowly as they trail away.`,
    facts: () => [['rotation, seen from behind', 'up outside each tip, down inside'], ['what they carry', 'the wing’s circulation, into the wake'], ['what they cost', 'induced drag']] },
  downwash: { text: `The freestream plus the downwash is the wind each section actually meets. Lift is square to it, so it leans back; its backward part is the induced drag.`,
    facts: () => [['C_L', f(F.CL, 3)], ['α_i ≈ C_L/(π AR)', `${f(F.ai / M.DEG, 2)}°`], ['downwash w', `${f(F.w, 2)} m/s`], ['C_D,i', f(F.CDi, 5)], ['D_i', `${f(F.Di, 0)} N`]] },
  distribution: { text: `Lifting-line theory replaces the wing by a vortex whose strength Γ varies along the span; every change in Γ sheds a trailing vortex, and together they make the downwash. An elliptic Γ gives the same downwash everywhere.`,
    facts: () => [['elliptic: e', f(M.ell.e, 4)], ['rectangular: e', f(M.rect.e, 4)], ['rectangular: downwash at the tip / centre', f(M.rect.w(M.RECT.b / 2 * 0.98) / M.rect.w(0), 2)], ['same span, same area', `${M.RECT.b} m, ${f(M.rect.S, 0)} m²`]] },
  aspect: { text: `Both curves are parabolas, C_L²/(π e AR); the long wing’s is about a quarter as steep. The light airplane flies at C_L ≈ ${f(F.CL, 2)}; slow down or turn and C_L, and with it the induced drag, climbs fast.`,
    facts: s => { const CL = M.arCL(s.c); return [['C_L', f(CL, 3)], [`C_D,i, AR ${f(M.rect.AR, 2)}`, f(M.cdi(CL, M.rect.e, M.rect.AR), 5)], [`C_D,i, AR ${f(M.glider.AR, 0)}`, f(M.cdi(CL, M.glider.e, M.glider.AR), 5)]]; } },
  slope: { text: `Each line is a rectangular wing’s C_L against its angle, from lifting-line theory. The red dot rides the AR 6.25 line; the gray line is the airfoil itself.`,
    facts: s => { const a = M.slopeA(s.c), ll = M.SLOPES.find(x => x.AR === 6.25).ll; return [['α − α_L0', `${f(a / M.DEG, 1)}°`], ['wing C_L (AR 6.25)', f(ll * a, 3)], ['airfoil c_l', f(M.A0 * a, 3)]]; } },
};
