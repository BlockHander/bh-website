// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e}</sup>`; };
const st = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} \\times 10^{${e}}`; };
const deg = x => `${x.toFixed(1)}°`;
const n = M.N_GLASS, ex = M.prismPath(M.NRED, M.PR_EX), exB = M.prismPath(M.NBLUE, M.PR_EX);

export const PAGES = [
  {
    kicker: 'Chapter 1', title: 'Light and rays', sub: 'speed, index, and the path light takes',
    body: `
      <p class="lede">Light from A reaches B by many conceivable paths, but it takes only one. Across a boundary between air and glass, that path bends.</p>
      <p>In the figure a trial path runs from A in air to B in glass, crossing the surface at a point that slides back and forth. The graph below it adds up the length of each leg, weighted by how slowly light moves there. The path light actually takes sits at the bottom of that curve.</p>
      <p>This chapter builds geometric optics from that one idea. Light moves at <i>c</i>/<i>n</i> in a material; it follows the path of least time (Fermat’s principle); and from that come the law of reflection, Snell’s law, total internal reflection in optical fiber, and the spreading of white light into colors by a prism.</p>
      <p>Rays are lines drawn along the direction light travels. They describe light well whenever the objects and openings it meets are much larger than its wavelength, a few hundred nanometers. Chapters 5 to 7 take up the wave picture, for when they are not.</p>`,
    cam: { target: [ST.snell, -2.4, 0], az: 0, el: 6, dist: 48 }, lit: 'sPath', look: {}, scene: 'snell',
    fig: 'The path of least time',
  },
  {
    kicker: '1.1', title: 'The speed of light and the index of refraction', sub: 'slower in glass, the same frequency',
    body: `
      <p class="lede">In a vacuum all light travels at <i>c</i> = 299 792 458 m/s, exactly (the meter has been defined from it since 1983). In a material it is slower, by a factor called the <b>index of refraction</b>:</p>
      <div class="eq">${tex(String.raw`n = \frac{c}{v}`)}</div>
      <p>Air has <i>n</i> = 1.0003, close enough to 1 for most work; water ${M.N_WATER}; ordinary glass about ${n.toFixed(2)}; diamond ${M.N_DIAMOND}. In glass of index ${n.toFixed(2)}, light moves at</p>
      <div class="eq">${tex(String.raw`v = \frac{c}{n} = ${st(M.vIn(n))}\ \text{m/s}`)}</div>
      <p>As a wave crosses into glass its <b>frequency does not change</b>: each crest arriving at the surface makes one crest inside, so the crests leave the surface as often as they reach it. Slower crests at the same rate are closer together, so the wavelength shrinks by the same factor:</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{\lambda_0}{n} = \frac{${M.LAM0}\ \text{nm}}{${n.toFixed(2)}} = ${M.lamIn(n).toFixed(0)}\ \text{nm}, \qquad f = \frac{c}{\lambda_0} = ${st(M.FREQ)}\ \text{Hz}`)}</div>
      <p>The figure draws this to scale: the red wave in air and the blue wave in glass rise and fall together at the surface, and the glass holds 1.5 of its wavelengths in the space of one in air. Color belongs to the frequency, which is why a red light looks red under water.</p>
      <p>Light crossing a thickness <i>d</i> of glass takes as long as it would take to cross <i>nd</i> of vacuum. That product, the <b>optical path length</b> <i>nd</i>, is what the next two pages minimize.</p>`,
    cam: { target: [ST.index, 0, 0], az: 0, el: 6, dist: 32 }, lit: 'idxIn', look: {}, scene: 'index',
    fig: 'A wave entering glass',
  },
  {
    kicker: '1.2', title: 'Fermat’s principle and reflection', sub: 'the shortest path by way of a mirror',
    body: `
      <p class="lede"><b>Fermat’s principle</b> (1662): light travels between two points along the path that takes the least time; more precisely, a path whose time does not change, to first order, when the path is nudged.</p>
      <p>Take a source <i>A</i> and an eye <i>B</i> above a mirror. In one material the least time is the shortest length. In the figure a trial path touches the mirror at <i>P</i>, and the graph below plots its length as <i>P</i> slides. The shortest is ${M.FMIN.toFixed(2)} units, at <i>x</i> = ${f(M.FX, 0)}.</p>
      <p>The trick that finds it: reflect <i>A</i> in the mirror. Every path from <i>A</i> to <i>P</i> is as long as the dashed one from <i>A</i>’s image to <i>P</i>, so the shortest path to <i>B</i> is the straight line from the image, which crosses the mirror at</p>
      <div class="eq">${tex(String.raw`x_P = \frac{x_A y_B + x_B y_A}{y_A + y_B} = ${f(M.FX, 0).replace('−', '-')}`)}</div>
      <p>with <i>A</i> = (${f(M.FA.x, 0)}, ${M.FA.y}) and <i>B</i> = (${M.FB.x}, ${M.FB.y}); and the path is as long as that straight line, √(${M.FB.x - M.FA.x}² + ${M.FA.y + M.FB.y}²) = ${M.FMIN.toFixed(2)}.</p>
      <p>A straight line makes equal angles with the mirror on both sides, and so the <b>law of reflection</b>: the angle of incidence equals the angle of reflection, both measured from the normal, with the incident ray, the normal and the reflected ray in one plane.</p>
      <div class="eq">${tex(String.raw`\theta_i = \theta_r`)}</div>
      <p>Heron of Alexandria proved this shortest-path property of mirrors in the first century. The same image trick is how a plane mirror forms an image (Chapter 2).</p>`,
    cam: { target: [ST.fermat, -1.4, 0], az: 0, el: 6, dist: 46 }, lit: 'fPath', look: {}, scene: 'fermat',
    fig: 'The shortest path by way of a mirror',
  },
  {
    kicker: '1.3', title: 'Snell’s law', sub: 'the path of least time across a boundary',
    body: `
      <p class="lede">From <i>A</i> in air to <i>B</i> in glass the straight line is not the fastest path. It pays to go a little farther in air, where light is quicker, and cut the distance in glass, as a lifeguard runs along the beach before swimming.</p>
      <p>The time along a path is its optical length divided by <i>c</i>, so light minimizes <i>n</i><sub>1</sub>·<i>AP</i> + <i>n</i><sub>2</sub>·<i>PB</i>. Setting its derivative with respect to <i>x</i> to zero gives (<i>x</i> − <i>x</i><sub>A</sub>)/<i>AP</i> = sin θ<sub>1</sub> and (<i>x</i><sub>B</sub> − <i>x</i>)/<i>PB</i> = sin θ<sub>2</sub>, so</p>
      <div class="eq">${tex(String.raw`n_1 \sin\theta_1 = n_2 \sin\theta_2`)}</div>
      <p>This is <b>Snell’s law</b>, found by Ibn Sahl in Baghdad in 984 and again by Willebrord Snell in 1621. In the figure the least optical path is ${M.SMIN.toFixed(2)} units, against ${M.SSTRAIGHT.toFixed(2)} for the straight line, and it crosses at <i>x</i> = ${M.SX.toFixed(2)}, where</p>
      <div class="eq">${tex(String.raw`${M.N1.toFixed(2)} \sin ${M.anglesAt(M.SX)[0].toFixed(1)}^\circ = ${M.N2.toFixed(2)} \sin ${M.anglesAt(M.SX)[1].toFixed(1)}^\circ`)}</div>
      <p>Light entering a slower material (higher <i>n</i>) bends <b>toward</b> the normal; leaving it, away. A ray striking glass at ${M.SNELL_EX.th1}° from the normal continues at</p>
      <div class="eq">${tex(String.raw`\theta_2 = \sin^{-1}\!\left(\frac{${M.N_AIR.toFixed(2)} \sin ${M.SNELL_EX.th1}^\circ}{${n.toFixed(2)}}\right) = ${M.SNELL_EX2.toFixed(1)}^\circ`)}</div>
      <p>Some light also reflects at every boundary, at θ<sub>r</sub> = θ<sub>1</sub>; about 4% at normal incidence on glass (Chapter 7 gives the amounts).</p>`,
    cam: { target: [ST.snell, -1.8, 0], az: 0, el: 6, dist: 46 }, lit: 'sNormal', look: {}, scene: 'snell',
    fig: 'Snell’s law from least time',
  },
  {
    kicker: '1.4', title: 'Total internal reflection and optical fiber', sub: 'light trapped in glass',
    body: `
      <p class="lede">Going from a higher index to a lower one, light bends away from the normal. At the <b>critical angle</b> θ<sub>c</sub> the refracted ray would skim along the surface (θ<sub>2</sub> = 90°); beyond it no light gets out at all, and the surface reflects all of it.</p>
      <div class="eq">${tex(String.raw`\sin\theta_c = \frac{n_2}{n_1} \qquad (n_1 > n_2)`)}</div>
      <p>From glass (${n.toFixed(2)}) into air θ<sub>c</sub> = ${deg(M.CRIT_GLASS)}; from water ${deg(M.CRIT_WATER)}; from diamond only ${deg(M.CRIT_DIAMOND)}, which is why a cut diamond traps light and sends it back out through its top. Total internal reflection is more complete than any metal mirror, which absorbs a few percent.</p>
      <p>An <b>optical fiber</b> is a glass core inside a cladding of slightly lower index; here ${M.CORE} and ${M.CLAD}. Light striking the core’s wall beyond θ<sub>c</sub> = ${deg(M.CRIT_FIBER)} stays in the core, bounce after bounce. Snell’s law at the entrance face turns that into a cone of light the fiber accepts, its <b>numerical aperture</b>:</p>
      <div class="eq">${tex(String.raw`\text{NA} = \sin\theta_{\max} = \sqrt{n_1^2 - n_2^2} = ${M.NA.toFixed(3)}`)}</div>
      <p>so the fiber takes in light up to θ<sub>max</sub> = ${M.ACCEPT.toFixed(1)}° from its axis.</p>
      <p>In the figure the entry angle sweeps from ${M.FIB.lo}° to ${M.FIB.hi}°. Inside the cone the ray is guided along the fiber; past ${M.ACCEPT.toFixed(1)}° it meets the wall under the critical angle and leaks into the cladding. Long-distance fibers carry infrared at 1550 nm, where silica absorbs least, losing about 0.2 dB per kilometer: half the light survives some 15 km.</p>`,
    cam: { target: [ST.fiber - 3.2, 0, 0], az: 0, el: 6, dist: 50 }, lit: 'fGuided', look: {}, scene: 'fiber',
    fig: 'Light guided by an optical fiber',
  },
  {
    kicker: '1.5', title: 'Dispersion and prisms', sub: 'the index depends on color',
    body: `
      <p class="lede">The index of glass is not one number: it rises toward the blue. Snell’s law then bends each color by a different amount, and white light fans out into a spectrum. This is <b>dispersion</b>, which Newton studied with prisms in 1666.</p>
      <p>Glass makers quote the index at three standard lines: the blue hydrogen F line (${M.LINES.F} nm), the yellow helium d line (${M.LINES.d} nm) and the red hydrogen C line (${M.LINES.C} nm). For the dense flint N-SF11 in the figure, <i>n</i><sub>F</sub> = ${M.NBLUE.toFixed(4)}, <i>n</i><sub>d</sub> = ${M.ND.toFixed(4)}, <i>n</i><sub>C</sub> = ${M.NRED.toFixed(4)}. The <b>Abbe number</b> measures how little a glass disperses:</p>
      <div class="eq">${tex(String.raw`V_d = \frac{n_d - 1}{n_F - n_C} = \frac{${(M.ND - 1).toFixed(4)}}{${(M.NBLUE - M.NRED).toFixed(4)}} = ${M.abbe(M.SF11).toFixed(1)}`)}</div>
      <p>Crown glass N-BK7 has <i>V</i><sub>d</sub> ≈ ${M.abbe(M.BK7).toFixed(0)}, so it spreads colors about ${(M.abbe(M.BK7) / M.abbe(M.SF11)).toFixed(1)} times less.</p>
      <p>A prism of apex angle <i>A</i> turns a ray through a <b>deviation</b> δ. It is least when the ray crosses the prism symmetrically, and that minimum gives the index directly:</p>
      <div class="eq">${tex(String.raw`n = \frac{\sin\frac{A + \delta_{\min}}{2}}{\sin\frac{A}{2}}`)}</div>
      <p>Turned around, this prism’s minimum deviation in yellow light is δ<sub>min</sub> = 2 sin⁻¹(${M.ND.toFixed(4)} × sin 30°) − 60° = ${M.minDev(M.ND).toFixed(2)}°.</p>
      <p>At ${M.PR_EX}° incidence on this prism, red leaves deviated ${deg(ex.dev)} and blue ${deg(exB.dev)}: a fan ${deg(exB.dev - ex.dev)} wide. Raindrops do the same with water, which is how a rainbow sorts sunlight.</p>`,
    cam: { target: [ST.prism + 2.2, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'pBlue', look: {}, scene: 'prism',
    fig: 'A prism spreads white light',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const fx = (s, k, fn) => fn(M.T(s, k));
export const PLATES = {
  idxGlass: { text: `Glass of index ${n.toFixed(2)}. Light crosses it at c/n, so it carries ${n.toFixed(2)} wavelengths in the length that holds one in vacuum.`, facts: () => [['n', n.toFixed(2)], ['v', `${sci(M.vIn(n))} m/s`]] },
  idxAir: { text: `The wave in air (n ≈ 1), drawn at ${M.LAM0} nm. Its crests move right at c.`, facts: () => [['λ₀', `${M.LAM0} nm`], ['f', `${sci(M.FREQ)} Hz`]] },
  idxIn: { text: 'The same wave in glass: the same frequency, so the same color, but slower, so its crests are closer together.', facts: () => [['λ', `${M.lamIn(n).toFixed(0)} nm`], ['f', `${sci(M.FREQ)} Hz`], ['v', `${sci(M.vIn(n))} m/s`]] },
  fMirror: { text: 'A plane mirror along the bottom of the board. Light from A reaches B by way of one point on it.', facts: () => [['A', `(${M.FA.x}, ${M.FA.y})`], ['B', `(${M.FB.x}, ${M.FB.y})`]] },
  fPath: { text: 'A trial path from A to P on the mirror to B. Light takes the one that is shortest, where the angles from the normal are equal.', facts: s => fx(s, 'fermat', c => { const x = M.fermatX(c), [a, b] = M.angleRefl(x); return [['x of P', f(x, 2)], ['length', M.pathRefl(x).toFixed(2)], ['θi', deg(a)], ['θr', deg(b)]]; }) },
  fImage: { text: 'The image of A, as far below the mirror as A is above. The path from A to P is as long as the dashed path from the image to P, so the shortest path to B lies along the straight line from the image.', facts: () => [['least length', M.FMIN.toFixed(2)], ['at x', f(M.FX, 0)]] },
  fPlot: { text: 'The length of the path from A to P to B, against where P is. The dot is the current path; the blue dot is the least, the one light takes.', facts: s => fx(s, 'fermat', c => [['length', M.pathRefl(M.fermatX(c)).toFixed(2)], ['least', M.FMIN.toFixed(2)]]) },
  sGlass: { text: `Glass of index ${M.N2.toFixed(2)}, below the surface. Light is slower here, so each unit of path counts ${M.N2.toFixed(2)} times.`, facts: () => [['n', M.N2.toFixed(2)]] },
  sPath: { text: 'A trial path from A in air to P on the surface to B in glass. Light takes the one of least time: the least optical path n₁·AP + n₂·PB.', facts: s => fx(s, 'snell', c => { const x = M.snellX(c); return [['x of P', f(x, 2)], ['optical path', M.opl(x).toFixed(3)], ['least', M.SMIN.toFixed(3)]]; }) },
  sNormal: { text: 'The normal at P, with the angles measured from it. On the least path n₁ sin θ₁ equals n₂ sin θ₂.', facts: s => fx(s, 'snell', c => { const [a, b] = M.anglesAt(M.snellX(c)); return [['θ₁', deg(a)], ['θ₂', deg(b)], ['n₁ sin θ₁', (M.N1 * M.sind(a)).toFixed(3)], ['n₂ sin θ₂', (M.N2 * M.sind(b)).toFixed(3)]]; }) },
  sPlot: { text: 'The optical path length against where the path crosses the surface. The least, in blue, is the path light takes.', facts: () => [['least at x', M.SX.toFixed(2)], ['optical path', M.SMIN.toFixed(3)], ['straight line', M.SSTRAIGHT.toFixed(3)]] },
  fCore: { text: `The core, index ${M.CORE}. Light travels along it by total internal reflection at its wall.`, facts: () => [['n₁', `${M.CORE}`], ['critical angle', deg(M.CRIT_FIBER)]] },
  fClad: { text: `The cladding, index ${M.CLAD}, a little lower than the core so that the core’s wall reflects totally beyond the critical angle.`, facts: () => [['n₂', `${M.CLAD}`]] },
  fCone: { text: 'The acceptance cone: light entering the end face within this angle of the axis is guided; beyond it, it leaks out.', facts: () => [['NA', M.NA.toFixed(3)], ['half-angle', deg(M.ACCEPT)]] },
  fIn: { text: 'The ray in air, striking the center of the end face at θ to the axis.', facts: s => fx(s, 'fiber', c => [['θ', deg(M.fiberIn(c))], ['limit', deg(M.ACCEPT)]]) },
  fGuided: { text: 'The ray inside the core. It meets the wall at 90° minus its angle to the axis; past the critical angle it is totally reflected.', facts: s => fx(s, 'fiber', c => { const a = M.fiberIn(c); return [['angle to axis', deg(M.insideOf(a))], ['at the wall', deg(M.wallOf(a))], ['guided', a <= M.ACCEPT ? 'yes' : 'no: leaks']]; }) },
  prism: { text: `An equilateral prism of dense flint glass (Schott N-SF11), apex ${M.APEX}°.`, facts: () => [['n_C (red)', M.NRED.toFixed(4)], ['<i>n</i><sub>d</sub>', M.ND.toFixed(4)], ['n_F (blue)', M.NBLUE.toFixed(4)]] },
  pWhite: { text: 'White light: all visible wavelengths together, striking the left face.', facts: s => fx(s, 'prism', c => [['θ', deg(M.prismIn(c))]]) },
  pRed: { text: 'Red light (656 nm). The glass’s index is lowest for it, so it is bent least.', facts: s => fx(s, 'prism', c => [['n', M.NRED.toFixed(4)], ['deviation', deg(M.prismPath(M.NRED, M.prismIn(c)).dev)]]) },
  pBlue: { text: 'Blue light (486 nm). The index is higher, so it is bent more.', facts: s => fx(s, 'prism', c => [['n', M.NBLUE.toFixed(4)], ['deviation', deg(M.prismPath(M.NBLUE, M.prismIn(c)).dev)]]) },
  pNormal: { text: 'The normal to the face where the light enters, and the angle of incidence measured from it.', facts: s => fx(s, 'prism', c => [['θ', deg(M.prismIn(c))]]) },
};
