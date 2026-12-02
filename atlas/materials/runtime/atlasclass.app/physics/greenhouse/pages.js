// The chapter, page by page (IB Physics B.2, the greenhouse effect): text on the left, and for the figure on the
// right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);           // true minus sign
const exp10 = x => Math.floor(Math.log10(Math.abs(x)));
// 3.83 × 10²⁶ as HTML, and as tex
const sci = (x, n = 2) => { const e = exp10(x); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const tsci = (x, n = 2) => { const e = exp10(x); return String.raw`${(x / 10 ** e).toFixed(n)} \times 10^{${e}}`; };
const W2 = x => `${x.toFixed(0)} W/m²`;
const S = M.SUN, Ea = M.EARTH, al = Ea.albedo;

export const PAGES = [
  {
    kicker: 'Chapter 20', title: 'Greenhouse effect', sub: 'radiation in, radiation out',
    body: `
      <p class="lede">Sunlight pours through the air and warms the ground. The warm ground glows in turn, in infrared, and much of that glow never reaches space: a few gases in the air absorb it and send part of it back down.</p>
      <p>In the figure, red beads are sunlight coming in; blue beads are infrared, rising from the surface, caught in the layer of air and re-emitted up and down. The surface ends up warmer than it would be with no air at all, by about ${f(Ea.Tobs - M.T_BARE, 0)} K.</p>
      <p>This chapter, for IB Physics, builds that picture from its parts: how every warm body radiates, the laws of black-body radiation, emissivity and albedo, the sunlight reaching the Earth, the planet’s energy balance, how greenhouse gases absorb infrared, and what adding more of them does.</p>`,
    cam: { target: [ST.atmos, 0.7, 0], az: 12, el: 10, dist: 38 }, lit: 'irPaths', look: {}, scene: 'atmos',
    fig: 'Sunlight in, infrared caught',
  },
  {
    kicker: 'B.2 · IB Physics', title: 'Thermal radiation and black bodies', sub: 'everything warm glows',
    body: `
      <p class="lede">Every object above absolute zero emits electromagnetic radiation. Its charged particles jiggle with thermal motion, and accelerating charges radiate. This is <b>thermal radiation</b>.</p>
      <p>Hotter objects emit more, and at shorter wavelengths. A stove ring at a few hundred kelvin glows only in the infrared, which you feel but cannot see; heated further it glows dull red, then orange. People, the ground and the oceans, near 300 K, emit almost entirely in the infrared.</p>
      <p>Objects also absorb radiation that falls on them. A <b>black body</b> is an ideal object that absorbs <i>all</i> the radiation falling on it, at every wavelength, reflecting none. It is also the best possible emitter: at a given temperature no surface radiates more. The radiation it emits depends only on its temperature, not on what it is made of.</p>
      <p>A small hole in the wall of a closed cavity is very nearly a black body. Light that enters bounces around inside and is absorbed a little at each bounce before it can find the hole again.</p>
      <p><b>Example.</b> If the inner wall absorbs half the light at each bounce, then after ${M.CAV.bounces} bounces the fraction left is (½)<sup>${M.CAV.bounces}</sup> = 1/${1 / M.CAV_LEFT}, about ${f(100 * M.CAV_LEFT)}%. Almost nothing comes back out: the hole looks black. Heat the cavity and the hole glows with radiation set by the wall temperature alone.</p>
      <p>The Sun is close to a black body at about ${S.T} K. The Earth’s surface, at about ${Ea.Tobs} K, behaves like one in the infrared.</p>`,
    cam: { target: [ST.body + 0.2, 0.2, 0], az: 14, el: 10, dist: 26 }, lit: 'ray', look: {}, scene: 'body',
    fig: 'A cavity traps a ray of light',
  },
  {
    kicker: 'B.2 · IB Physics', title: 'The Stefan–Boltzmann law', sub: 'power goes as the fourth power of temperature',
    body: `
      <p class="lede">The total power a black body radiates, over all wavelengths, is proportional to its surface area and to the fourth power of its absolute temperature:</p>
      <div class="eq">${tex(String.raw`L = \sigma A T^4`)}</div>
      <p><i>L</i> is the power emitted (for a star, its <b>luminosity</b>), <i>A</i> its surface area, <i>T</i> in kelvin, and σ = ${sci(M.SIGMA)} W m<sup>−2</sup> K<sup>−4</sup> is the <b>Stefan–Boltzmann constant</b>. The fourth power is steep: double the temperature and the power rises by 2<sup>4</sup> = 16.</p>
      <p><b>Example.</b> A black sphere of radius ${f(M.BALL.r * 100)} cm is held at ${M.BALL.hi} K. Its area is 4π<i>r</i><sup>2</sup> = ${f(M.BALL_A, 4)} m², so</p>
      <div class="eq">${tex(String.raw`\begin{aligned}L &= (${tsci(M.SIGMA)})(${f(M.BALL_A, 4)})(${M.BALL.hi})^4 \\ &= ${f(M.BALL_P, 0)}\ \text{W}\end{aligned}`)}</div>
      <p>At ${M.BALL.lo} K, half the temperature, it radiates ${f(M.BALL_P_LO)} W, one sixteenth as much.</p>
      <p><b>Example.</b> The Sun has radius ${sci(S.R)} m and surface temperature ${S.T} K:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}L &= \sigma (4\pi R^2) T^4 \\ &= (${tsci(M.SIGMA)})\,4\pi(${tsci(S.R)})^2(${S.T})^4 \\ &= ${tsci(M.SUN_L)}\ \text{W}\end{aligned}`)}</div>
      <p>An object also absorbs radiation from its surroundings. A black body at <i>T</i> in surroundings at <i>T</i><sub>s</sub> loses power at a net rate σ<i>A</i>(<i>T</i><sup>4</sup> − <i>T</i><sub>s</sub><sup>4</sup>), which is zero when the two temperatures are equal.</p>`,
    cam: { target: [ST.sb - 1.2, 0.1, 0], az: 6, el: 6, dist: 32 }, lit: 'rays', look: {}, scene: 'sb',
    fig: 'Twice as hot, sixteen times the power',
  },
  {
    kicker: 'B.2 · IB Physics', title: 'Wien’s displacement law', sub: 'hotter bodies peak at shorter wavelengths',
    body: `
      <p class="lede">A black body does not radiate equally at all wavelengths. Its spectrum rises from almost nothing at short wavelengths to a peak, then falls away in a long tail.</p>
      <p>As the temperature rises, the curve grows at every wavelength (its area, the total power per square metre, is σ<i>T</i><sup>4</sup>), and its peak moves to shorter wavelengths. <b>Wien’s displacement law</b> gives the peak:</p>
      <div class="eq">${tex(String.raw`\lambda_\text{max}\,T = b = 2.9 \times 10^{-3}\ \text{m K}`)}</div>
      <p><b>Example.</b> The Sun, at ${S.T} K:</p>
      <div class="eq">${tex(String.raw`\lambda_\text{max} = \frac{2.9 \times 10^{-3}}{${S.T}} = ${tsci(M.LMAX_SUN)}\ \text{m} = ${f(M.LMAX_SUN * 1e9, 0)}\ \text{nm}`)}</div>
      <p>That is in the middle of the visible band, and most of the Sun’s power lies between the near ultraviolet and the near infrared: <b>short-wave</b> radiation.</p>
      <p>The Earth’s surface, at ${Ea.Tobs} K, peaks at 2.9 × 10<sup>−3</sup>/${Ea.Tobs} = ${f(M.LMAX_EARTH * 1e6)} µm, deep in the infrared: <b>long-wave</b> radiation. The two spectra barely overlap, and that difference is what the greenhouse effect turns on.</p>
      <p>Read the other way, the peak gives the temperature. A star whose spectrum peaks at ${f(M.STAR_LMAX * 1e9, 0)} nm has <i>T</i> = 2.9 × 10<sup>−3</sup>/(${sci(M.STAR_LMAX, 1)}) = ${f(M.STAR_T, 0)} K: blue-white.</p>`,
    cam: { target: [ST.planck - 0.5, -0.2, 0], az: 0, el: 4, dist: 28 }, lit: 'peak', look: {}, scene: 'planck',
    fig: 'Black-body spectra',
  },
  {
    kicker: 'B.2 · IB Physics', title: 'Emissivity and albedo', sub: 'real surfaces emit less and reflect some',
    body: `
      <p class="lede">Real surfaces are not perfect black bodies. Two numbers say how far they fall short: emissivity for what they emit, albedo for what they reflect.</p>
      <p><b>Emissivity</b> <i>e</i> is the power a surface radiates divided by the power a black body of the same area would radiate at the same temperature. It runs from 0 to 1 (1 for a black body), and the Stefan–Boltzmann law becomes</p>
      <div class="eq">${tex(String.raw`L = e\sigma A T^4`)}</div>
      <p><b>Example.</b> At ${M.EM.T} K a black body radiates σ<i>T</i><sup>4</sup> = ${W2(M.EM_BLACK)}; a grey body with <i>e</i> = ${f(M.EM.e, 2)} radiates ${f(M.EM.e, 2)} × ${M.EM_BLACK.toFixed(0)} = ${W2(M.EM_GREY)}. A good absorber is a good emitter: a surface that absorbs a wavelength well also emits it well.</p>
      <p><b>Albedo</b> α is the fraction of the radiation falling on a surface that is scattered (reflected) back, not absorbed:</p>
      <div class="eq">${tex(String.raw`\alpha = \frac{\text{total scattered power}}{\text{total incident power}}`)}</div>
      <table class="data">
        <tr><th>surface</th>${M.SURF.map(s => `<td>${s.name}</td>`).join('')}</tr>
        <tr><th>albedo (typical)</th>${M.SURF.map(s => `<td>${s.a.toFixed(2)}</td>`).join('')}</tr>
      </table>
      <p><b>Example.</b> ${M.ALB.I} W/m² of sunlight falls on fresh snow: it scatters ${f(M.SURF[0].a * M.ALB.I, 0)} W/m² and absorbs only ${f((1 - M.SURF[0].a) * M.ALB.I, 0)} W/m². On the ocean it absorbs ${f((1 - M.SURF[3].a) * M.ALB.I, 0)} W/m².</p>
      <p>The Earth’s albedo, averaged over the whole planet and the year, is about ${f(al, 2)}. Clouds, ice and snow raise it; oceans and forests lower it. It changes with the seasons, the cloud cover and the latitude.</p>`,
    cam: { target: [ST.albedo - 1.1, -0.3, 0], az: 6, el: 10, dist: 40 }, lit: 'light', look: {}, scene: 'albedo',
    fig: 'Four surfaces, four albedos',
  },
  {
    kicker: 'B.2 · IB Physics', title: 'The solar constant', sub: 'the Sun’s power, spread over a sphere',
    body: `
      <p class="lede">The Sun sends its power out equally in all directions. At distance <i>d</i> it is spread over a sphere of area 4π<i>d</i><sup>2</sup>, so the <b>intensity</b> (power per unit area, also called apparent brightness) is</p>
      <div class="eq">${tex(String.raw`I = \frac{L}{4\pi d^2}`)}</div>
      <p>This is an inverse-square law. Twice as far, the same power crosses four times the area: a quarter of the intensity.</p>
      <p>The <b>solar constant</b> <i>S</i> is the intensity of sunlight at the Earth’s mean distance from the Sun, ${sci(S.d, 3)} m, on a surface facing the Sun, above the atmosphere:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}S &= \frac{${tsci(S.L)}}{4\pi(${tsci(S.d, 3)})^2} \\ &= ${f(M.S0, 0)}\ \text{W m}^{-2}\end{aligned}`)}</div>
      <p>It is not quite constant: the Sun’s output varies by about 0.1% over its 11-year cycle, and the Earth’s distance by about 3% over the year.</p>
      <p><b>Example.</b> Mars orbits at ${sci(M.MARS_D, 2)} m. The intensity of sunlight there is ${f(M.S_MARS, 0)} W/m², ${f(M.S_MARS / M.S0, 2)} of the Earth’s: (${f(S.d / 1e11, 3)}/${f(M.MARS_D / 1e11, 2)})<sup>2</sup>.</p>`,
    cam: { target: [ST.solar - 5.2, 0.3, 0], az: 22, el: 12, dist: 30 }, lit: 'square', look: {}, scene: 'solar',
    fig: 'The inverse-square law',
  },
  {
    kicker: 'B.2 · IB Physics', title: 'Sunlight on a spinning sphere', sub: 'a disc catches it, a sphere shares it',
    body: `
      <p class="lede">The Earth intercepts sunlight over its cross-section, a disc of area π<i>R</i><sup>2</sup>: the shadow it casts. But it spins, and that energy is shared over its whole surface, a sphere of area 4π<i>R</i><sup>2</sup>, four times as large.</p>
      <p>So the mean intensity of sunlight, averaged over the whole surface and over day and night, is a quarter of the solar constant:</p>
      <div class="eq">${tex(String.raw`\frac{S\,\pi R^2}{4\pi R^2} = \frac{S}{4} = \frac{${f(M.S0, 0)}}{4} = ${f(M.S_MEAN, 0)}\ \text{W m}^{-2}`)}</div>
      <p>The night side gets nothing, the poles get sunlight at a slant, and the point under the Sun gets the full ${f(M.S0, 0)} W/m²; ${f(M.S_MEAN, 0)} W/m² is the average.</p>
      <p>Of that, a fraction α is scattered straight back to space by clouds, ice and the surface. What the Earth absorbs, per square metre of its surface, is</p>
      <div class="eq">${tex(String.raw`(1-\alpha)\frac{S}{4} = (1 - ${f(al, 2)})(${f(M.S_MEAN, 0)}) = ${f(M.S_ABS, 0)}\ \text{W m}^{-2}`)}</div>
      <p><b>Example.</b> The whole Earth (<i>R</i> = ${sci(Ea.R, 2)} m) intercepts <i>S</i>π<i>R</i><sup>2</sup> = ${sci(M.P_EARTH, 2)} W of sunlight.</p>`,
    cam: { target: [ST.solar + 6.4, 0, 0], az: 30, el: 12, dist: 19 }, lit: 'disc', look: {}, scene: 'solar',
    fig: 'The disc and the sphere',
  },
  {
    kicker: 'B.2 · IB Physics', title: 'Earth’s energy balance', sub: 'in equals out',
    body: `
      <p class="lede">A planet’s temperature settles where the power it absorbs from the Sun equals the power it radiates to space. Too cold, and it radiates less than it absorbs, so it warms; too hot, it radiates more, and cools.</p>
      <p>Per square metre of surface, absorbed sunlight (1 − α)<i>S</i>/4 must equal emitted infrared <i>e</i>σ<i>T</i><sup>4</sup>:</p>
      <div class="eq">${tex(String.raw`(1-\alpha)\frac{S}{4} = e\sigma T^4`)}</div>
      <p><b>Example.</b> Treat the Earth as a black body (<i>e</i> = 1) with no atmosphere, but the same albedo:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T &= \left(\frac{${f(M.S_ABS, 1)}}{${tsci(M.SIGMA)}}\right)^{1/4} \\ &= ${f(M.T_BARE, 0)}\ \text{K}\end{aligned}`)}</div>
      <p>That is ${f(M.T_BARE - 273, 0)} °C: the whole planet frozen. The measured mean surface temperature is about ${Ea.Tobs} K (${Ea.Tobs - 273} °C), ${f(Ea.Tobs - M.T_BARE, 0)} K warmer. The difference is the greenhouse effect of the atmosphere.</p>
      <p>A ${Ea.Tobs} K surface radiates σ<i>T</i><sup>4</sup> = ${W2(M.OUT_OBS)}, far more than the ${W2(M.S_ABS)} absorbed. The model balances if the Earth’s <b>effective emissivity</b>, as seen from space, is ${f(M.S_ABS, 0)}/${f(M.OUT_OBS, 0)} = ${f(M.E_EFF, 2)}: only that fraction of the surface’s infrared escapes.</p>
      <p>Albedo matters too: an Earth that reflected nothing would sit at ${f(M.T_NOALB, 0)} K in this model.</p>`,
    cam: { target: [ST.balance - 0.7, 0.1, 0], az: 4, el: 6, dist: 40 }, lit: 'trial', look: {}, scene: 'balance',
    fig: 'Absorbed against emitted',
  },
  {
    kicker: 'B.2 · IB Physics', title: 'How greenhouse gases absorb infrared', sub: 'molecules that ring at the right frequency',
    body: `
      <p class="lede">Nitrogen and oxygen, 99% of dry air, let infrared straight through. A few gases present in small amounts absorb it strongly: water vapour, carbon dioxide, methane, nitrous oxide and ozone. These are the <b>greenhouse gases</b>.</p>
      <p>The atoms in a molecule are joined by bonds that behave like springs, so the molecule has natural frequencies of vibration: stretching, bending. Infrared radiation is an oscillating electric field. If its frequency matches a natural frequency of the molecule, and the vibration moves charge (changes the molecule’s electric dipole), the field drives the vibration at <b>resonance</b> and the photon is absorbed.</p>
      <p>The excited molecule then either re-emits a photon of the same frequency, in a random direction, or passes the energy to neighbouring molecules in collisions, warming the air. Either way, infrared heading for space is diverted.</p>
      <p>N<sub>2</sub> and O<sub>2</sub> are two identical atoms: stretching them moves no charge, so they cannot absorb this way.</p>
      <p><b>Example.</b> Carbon dioxide’s bending vibration matches infrared of wavelength ${f(M.CO2_LAM * 1e6)} µm:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}f &= \frac{c}{\lambda} = \frac{${tsci(M.C)}}{${tsci(M.CO2_LAM, 1)}} = ${tsci(M.CO2_F, 1)}\ \text{Hz} \\ E &= hf = ${tsci(M.PHOTON_E)}\ \text{J}\end{aligned}`)}</div>
      <p>${f(M.CO2_LAM * 1e6, 0)} µm is near the peak of the Earth’s emission (${f(M.LMAX_EARTH * 1e6)} µm), and sunlight, peaking at ${f(M.LMAX_SUN * 1e9, 0)} nm, has almost nothing there. The gases absorb in bands spread across the infrared; between ${f(M.WINDOW[0], 0)} and ${f(M.WINDOW[1])} µm lies the <b>atmospheric window</b>, where most of the surface’s radiation escapes.</p>`,
    cam: { target: [ST.absorb - 0.8, 0.0, 0], az: 4, el: 6, dist: 38 }, lit: 'co2', look: {}, scene: 'absorb',
    fig: 'Resonance in a CO₂ molecule',
  },
  {
    kicker: 'B.2 · IB Physics', title: 'The greenhouse effect', sub: 'the air sends some of the heat back down',
    body: `
      <p class="lede">The atmosphere is nearly transparent to the Sun’s short-wave radiation but absorbs much of the long-wave infrared from the ground. That difference keeps the surface warm.</p>
      <ul><li>Sunlight passes through the air and is absorbed by the surface, which warms.</li>
      <li>The surface emits infrared. Greenhouse gases absorb most of it.</li>
      <li>They re-emit infrared in all directions: some up toward space, some back down to the surface.</li>
      <li>The surface now receives sunlight <i>and</i> infrared from the air, so it warms until it radiates enough to balance both.</li></ul>
      <p><b>Example.</b> At ${Ea.Tobs} K the surface emits ${W2(M.OUT_OBS)}. In balance, only the ${W2(M.S_ABS)} absorbed from the Sun can leave the top of the atmosphere. In this simple model (no convection, evaporation or sunlight absorbed in the air) the surface must receive ${f(M.OUT_OBS, 0)} − ${f(M.S_ABS, 0)} = ${f(M.BACK, 0)} W/m² back from the atmosphere.</p>
      <p><b>A one-layer model.</b> Suppose the air absorbed <i>all</i> the surface’s infrared and radiated σ<i>T</i><sub>a</sub><sup>4</sup> both up and down. At the top, σ<i>T</i><sub>a</sub><sup>4</sup> = ${f(M.S_ABS, 0)} W/m², so <i>T</i><sub>a</sub> = ${f(M.T_BARE, 0)} K. At the surface, σ<i>T</i><sub>s</sub><sup>4</sup> = ${f(M.S_ABS, 0)} + σ<i>T</i><sub>a</sub><sup>4</sup>, twice as much, so</p>
      <div class="eq">${tex(String.raw`T_s = 2^{1/4}\,T_a = ${f(M.T_ONE, 0)}\ \text{K}`)}</div>
      <p>The real air lets some infrared through the window, so the real surface, at ${Ea.Tobs} K, lies between ${f(M.T_BARE, 0)} K and ${f(M.T_ONE, 0)} K. Without the natural greenhouse effect the Earth would be frozen.</p>`,
    cam: { target: [ST.atmos + 0.3, 0.7, 0], az: 8, el: 8, dist: 36 }, lit: 'layer', look: {}, scene: 'atmos',
    fig: 'Sunlight in, infrared up and back',
  },
  {
    kicker: 'B.2 · IB Physics', title: 'The enhanced greenhouse effect', sub: 'more gas, a warmer surface',
    body: `
      <p class="lede">Human activity is adding greenhouse gases to the air faster than natural processes remove them. That strengthens the natural effect: the <b>enhanced greenhouse effect</b>.</p>
      <ul><li><b>Carbon dioxide</b>: burning coal, oil and gas; cement making; clearing forests.</li>
      <li><b>Methane</b>: livestock, rice paddies, landfill, leaks from gas wells and pipes.</li>
      <li><b>Nitrous oxide</b>: nitrogen fertilizers.</li></ul>
      <p>Before industry, air held about ${M.CO2_PRE} parts per million of CO<sub>2</sub> (measured in air bubbles trapped in ice cores). At Mauna Loa it averaged ${f(M.KEELING[0][1], 0)} ppm in ${M.KEELING[0][0]} and ${f(M.CO2_NOW, 0)} ppm in ${M.KEELING[M.KEELING.length - 1][0]}: ${f(100 * M.CO2_RISE, 0)}% above the pre-industrial level.</p>
      <p>More absorbing gas means the infrared that reaches space comes from higher, colder air, so less escapes: for a while the Earth absorbs more than it emits. It warms until the outgoing infrared again matches the absorbed sunlight.</p>
      <p><b>Example.</b> In the balance model, suppose the effective emissivity falls by ${f(M.E_DROP, 2)}, from ${f(M.E_EFF, 3)} to ${f(M.E_EFF - M.E_DROP, 3)}, with the same ${f(M.S_ABS, 0)} W/m² absorbed:</p>
      <div class="eq">${tex(String.raw`T = \left(\frac{${f(M.S_ABS, 1)}}{(${f(M.E_EFF - M.E_DROP, 3)})(${tsci(M.SIGMA)})}\right)^{1/4} = ${f(M.T_DROP, 1)}\ \text{K}`)}</div>
      <p>about ${f(M.T_DROP - Ea.Tobs, 1)} K warmer. Feedbacks change it further: warmer air holds more water vapour, itself a greenhouse gas; melting ice and snow lower the albedo, so more sunlight is absorbed. Both amplify the warming.</p>`,
    cam: { target: [ST.enhanced - 1.3, 0.1, 0], az: 6, el: 6, dist: 38 }, lit: 'keeling', look: {}, scene: 'enhanced',
    fig: 'Rising carbon dioxide',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const K = x => `${x.toFixed(0)} K`;
export const PLATES = {
  cavity: { text: 'A closed box with a small hole. Light that enters is absorbed a little at each bounce before it can find its way out, so the hole absorbs nearly everything: a black body.', facts: () => [['reflected back out', 'almost none'], ['what it emits depends on', 'only its temperature']] },
  ray: { text: `A ray entering the hole. The dull inner wall absorbs half of what strikes it at each bounce.`, facts: () => [['bounces drawn', `${M.CAV.bounces}`], ['left after them', `1/${1 / M.CAV_LEFT} = ${f(100 * M.CAV_LEFT)}%`]] },
  glow: { text: 'Heated, the walls radiate, and what leaves the hole is black-body radiation: its spectrum is set by the temperature alone.', facts: () => [['the Sun', `close to a black body at ${S.T} K`]] },
  sphere: { text: `A black sphere of radius ${f(M.BALL.r * 100)} cm, its temperature swept between ${M.BALL.lo} K and ${M.BALL.hi} K.`, facts: s => [['T', K(M.ballT(s.c))], ['area 4πr²', `${f(M.BALL_A, 4)} m²`]] },
  rays: { text: 'The power it radiates, σAT⁴. The arrows grow with the fourth power of the temperature.', facts: s => [['L now', `${f(M.power(M.ballT(s.c), M.BALL_A), 1)} W`], [`at ${M.BALL.lo} K`, `${f(M.BALL_P_LO)} W`], [`at ${M.BALL.hi} K`, `${f(M.BALL_P, 0)} W`]] },
  t4: { text: 'Power per square metre against temperature: σT⁴. Each doubling of T multiplies it by 16.', facts: s => [['T', K(M.ballT(s.c))], ['σT⁴', `${f(M.power(M.ballT(s.c)), 0)} W/m²`]] },
  visible: { text: 'The band of wavelengths the eye can see, 0.38 µm (violet) to 0.75 µm (red).', facts: () => [['the Sun’s peak', `${f(M.LMAX_SUN * 1e9, 0)} nm, inside it`]] },
  fixed: { text: 'Black-body spectra at 4000, 5000 and 6000 K, drawn to one scale. The hotter curve is higher at every wavelength.', facts: () => M.PL.fixed.map(T => [`peak at ${T} K`, `${f(M.lmax(T) * 1e9, 0)} nm`]) },
  live: { text: 'A black body whose temperature rises and falls. Hotter: the whole curve rises and its peak moves left.', facts: s => [['T', K(M.plT(s.c))], ['λmax', `${f(M.lmax(M.plT(s.c)) * 1e9, 0)} nm`]] },
  peak: { text: 'The wavelength of peak intensity, from Wien’s law: λmax = 2.9 × 10⁻³ m K / T.', facts: s => [['λmax', `${f(M.lmax(M.plT(s.c)) * 1e9, 0)} nm`], ['λmax T', '2.9 × 10⁻³ m K']] },
  light: { text: `The same sunlight on four surfaces. The beads that bounce back are the scattered share, the albedo; the rest are absorbed.`, facts: () => [['incident on each', `${M.ALB.I} W/m²`]] },
  ...Object.fromEntries(M.SURF.map(s => [s.key, { text: `${s.name[0].toUpperCase()}${s.name.slice(1)}: albedo ${s.a.toFixed(2)}. The bar beneath it is the share absorbed.`, facts: () => [['scattered', `${f(s.a * M.ALB.I, 0)} W/m²`], ['absorbed', `${f((1 - s.a) * M.ALB.I, 0)} W/m²`]] }])),
  black: { text: `A black body at ${M.EM.T} K: emissivity 1, the most any surface can radiate at that temperature.`, facts: () => [['σT⁴', W2(M.EM_BLACK)]] },
  grey: { text: `A grey body at the same ${M.EM.T} K with emissivity ${f(M.EM.e, 2)}: it radiates that fraction of a black body’s power.`, facts: () => [['eσT⁴', W2(M.EM_GREY)]] },
  sun: { text: 'The Sun, radiating its power equally in all directions.', facts: () => [['luminosity', `${sci(S.L)} W`], ['surface temperature', `${S.T} K`]] },
  fronts: { text: 'The Sun’s power crossing spheres of growing radius. The same power over a larger area: a lower intensity.', facts: () => [['I', 'L/4πd²']] },
  square: { text: 'The rays that cross one square at distance d cross four squares of the same size at 2d: a quarter of the intensity.', facts: () => [['at d', 'I'], ['at 2d', 'I/4'], ['at 3d', 'I/9']] },
  earth: { text: 'The Earth spinning in sunlight. Day and night share out what the sunlit half receives.', facts: () => [['solar constant S', W2(M.S0)], ['mean over the sphere, S/4', W2(M.S_MEAN)]] },
  disc: { text: 'The Earth’s shadow: the area πR² that blocks sunlight, a quarter of the sphere’s surface 4πR².', facts: () => [['power intercepted', `${sci(M.P_EARTH, 2)} W`]] },
  planet: { text: 'The Earth with its albedo but no atmosphere, set at a trial temperature to see which way it would go.', facts: s => [['T', K(M.balT(s.c))]] },
  inflow: { text: `Sunlight averaged over the sphere, S/4. ${f(100 * al, 0)}% is scattered (the albedo); the rest is absorbed.`, facts: () => [['S/4', W2(M.S_MEAN)], ['absorbed, (1 − α)S/4', W2(M.S_ABS)]] },
  outflow: { text: 'Infrared emitted by the surface, σT⁴ for a black body. It grows steeply with the temperature.', facts: s => [['σT⁴', W2(M.power(M.balT(s.c)))]] },
  absLine: { text: 'Power absorbed per square metre. It does not depend on the planet’s temperature.', facts: () => [['(1 − α)S/4', W2(M.S_ABS)]] },
  emitCurve: { text: 'Power emitted per square metre by a black body at temperature T.', facts: () => [['at 255 K', W2(M.power(255))], [`at ${Ea.Tobs} K`, W2(M.OUT_OBS)]] },
  eq: { text: 'Where the curves cross: absorbed equals emitted. Without an atmosphere the Earth would settle here.', facts: () => [['T', `${f(M.T_BARE, 1)} K`], ['observed', `${Ea.Tobs} K`]] },
  trial: { text: 'The gap between absorbed and emitted at the trial temperature: the net power. Below equilibrium it is inward and the planet warms; above, outward and it cools.', facts: s => [['T', K(M.balT(s.c))], ['net in', `${f(M.net(M.balT(s.c)), 0)} W/m²`]] },
  co2: { text: 'O=C=O. In its bending vibration the carbon moves one way and the oxygens the other, so the molecule’s electric dipole oscillates: it can absorb infrared at that frequency.', facts: () => [['bending resonance', `${f(M.CO2_LAM * 1e6)} µm`], ['frequency', `${sci(M.CO2_F, 1)} Hz`]] },
  n2: { text: 'N≡N. Two identical atoms: stretching the bond moves no charge, so infrared passes straight by.', facts: () => [['absorbs infrared?', 'no']] },
  photons: { text: 'Infrared photons from the ground. One matching the vibration is absorbed, the molecule vibrates harder, and a photon is re-emitted in a random direction.', facts: () => [['photon energy hf', `${sci(M.PHOTON_E)} J`]] },
  spectrum: { text: `The infrared a ${Ea.Tobs} K surface emits, against wavelength, peaking near ${f(M.LMAX_EARTH * 1e6, 0)} µm.`, facts: () => [['λmax', `${f(M.LMAX_EARTH * 1e6)} µm`]] },
  bands: { text: 'The main absorption bands of the greenhouse gases (approximate). Between them, the atmospheric window lets radiation escape.', facts: () => M.BANDS.filter((b, i) => i !== 5).map(b => [b.gas, `${f(b.a)}–${f(b.b)} µm`]) },
  ground: { text: 'The surface absorbs sunlight and infrared from the air, and radiates as a black body near 288 K.', facts: () => [['σT⁴', W2(M.OUT_OBS)]] },
  layer: { text: 'The atmosphere: almost transparent to sunlight, but its greenhouse gases absorb most of the infrared and re-emit it, up and down.', facts: () => [['back to the surface', W2(M.BACK)], ['one opaque layer would give', `${f(M.T_ONE, 0)} K`]] },
  sunIn: { text: 'Short-wave sunlight passes through the air to the surface.', facts: () => [['absorbed, per m²', W2(M.S_ABS)]] },
  irPaths: { text: 'Long-wave infrared: up from the surface, absorbed in the air, re-emitted both ways. A little escapes directly through the window.', facts: () => [['surface emits', W2(M.OUT_OBS)], ['reaches space', W2(M.S_ABS)]] },
  space: { text: 'The top of the atmosphere. In balance, what leaves here equals the sunlight absorbed.', facts: () => [['out', W2(M.S_ABS)]] },
  keeling: { text: 'Annual mean CO₂ at Mauna Loa Observatory, Hawaii, measured continuously since 1958 (NOAA).', facts: s => [['year', `${M.enhYear(s.c).toFixed(0)}`], ['CO₂', `${M.co2At(M.enhYear(s.c)).toFixed(0)} ppm`]] },
  pre: { text: 'The level before industry, from bubbles of old air trapped in Antarctic ice.', facts: () => [['CO₂', `${M.CO2_PRE} ppm`], [`rise by ${M.KEELING[M.KEELING.length - 1][0]}`, `${f(100 * M.CO2_RISE, 0)}%`]] },
  column: { text: 'A column of air. As CO₂ builds up, more of the surface’s infrared is absorbed and some re-emitted downward.', facts: s => [['CO₂', `${M.co2At(M.enhYear(s.c)).toFixed(0)} ppm`]] },
  thermo: { text: 'The surface warms until the outgoing infrared again balances the sunlight absorbed.', facts: () => [['e falls by 0.01', `T rises by ${f(M.T_DROP - Ea.Tobs, 1)} K`]] },
};
