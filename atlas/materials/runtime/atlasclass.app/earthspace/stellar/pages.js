// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const k = x => Math.round(x).toLocaleString('en-US');
const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
// 4.26 × 10⁹ as HTML, and as TeX
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const sciT = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} \\times 10^{${e}}`; };
const pct = (x, n = 2) => `${(100 * x).toFixed(n)}%`;
const S = M.SUN;

export const PAGES = [
  {
    kicker: 'Chapter 1', title: 'The Sun and the stars', sub: 'how stars shine, how long they last, and what they make',
    body: `
      <p class="lede">Almost all the energy that drives Earth’s weather, oceans and life comes from one star. The Sun shines because, deep in its core, hydrogen nuclei fuse into helium and a little of their mass becomes energy.</p>
      <p>The figure cuts the Sun open. Its <b>core</b> (red) is where fusion happens, at about ${S.core} million kelvin. The energy made there takes a long, slow path out: through the <b>radiative zone</b>, where light is absorbed and re-emitted over and over (the blue photon’s wandering path), then up through the <b>convective zone</b>, where hot gas rises, cools at the surface and sinks again.</p>
      <p>This chapter follows that energy from the core to Earth, then widens out: how long the Sun can keep shining, how other stars compare with it, and how stars build the chemical elements that make up planets and people.</p>`,
    cam: { target: [ST.core + 4.6, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'core', look: {}, scene: 'core',
    fig: 'Inside the Sun',
  },
  {
    kicker: '1.1', title: 'Fusion in the Sun’s core', sub: 'four hydrogen nuclei in, one helium nucleus and energy out',
    body: `
      <p class="lede">In the core, the temperature and pressure are so high that hydrogen nuclei (protons) collide hard enough to fuse. Through a chain of steps called the <b>proton–proton chain</b>, four of them become one helium-4 nucleus, releasing energy, two positrons and two neutrinos.</p>
      <p>The helium nucleus has slightly less mass than the four protons that made it. Using atomic masses,</p>
      <div class="eq">${tex(String.raw`4(${M.MASS.H}) - ${M.MASS.He} = ${M.DM.toFixed(6)}\ \text{u}`)}</div>
      <p>which is ${pct(M.DM_FRAC)} of the starting mass. Einstein’s ${tex.inline(String.raw`E = mc^2`)} says that missing mass became energy: ${M.DM.toFixed(6)} u × ${M.U_MEV} MeV/u = ${F(M.E_MEV)} MeV for every helium nucleus made.</p>
      <p><b>How much mass does the Sun lose?</b> The Sun gives off <i>L</i> = ${sci(S.L)} watts (joules each second). Dividing by ${tex.inline(String.raw`c^2`)}, with <i>c</i> = ${sci(M.C, 3)} m/s,</p>
      <div class="eq">${tex(String.raw`\frac{\Delta m}{\Delta t} = \frac{L}{c^2} \approx ${sciT(M.LOSS)}\ \text{kg/s}`)}</div>
      <p>So the Sun turns about ${k(M.LOSS / 1e9)} billion kilograms of mass into energy every second. Since only ${pct(M.DM_FRAC)} of the hydrogen’s mass is lost, it must fuse about ${sci(M.FUSED, 1)} kg of hydrogen a second. Even so, the Sun is so massive (${sci(S.M)} kg) that this barely dents it.</p>
      <p><b>Getting out.</b> The energy leaves the core as high-energy light. In the radiative zone the gas is so dense that light travels only a tiny distance before it is absorbed and re-emitted in a random direction, so energy takes many thousands of years to cross it. In the outer ${pct(1 - S.radR, 0)} of the radius, convection carries the energy up to the <b>photosphere</b>, the visible surface at about ${k(S.surface)} K.</p>`,
    cam: { target: [ST.core + 8.2, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'fuse', look: {}, scene: 'core',
    fig: 'Hydrogen fusing into helium',
  },
  {
    kicker: '1.2', title: 'Sunlight reaching Earth', sub: 'the same energy spread over ever bigger spheres',
    body: `
      <p class="lede">The Sun sends its energy out equally in every direction. At a distance <i>d</i>, that energy is spread over a sphere of area ${tex.inline(String.raw`4\pi d^2`)}, so the energy reaching each square meter falls off as ${tex.inline(String.raw`1/d^2`)}: the <b>inverse-square law</b>.</p>
      <p><b>The figure.</b> Light passing through one square at distance <i>d</i> covers 4 squares at 2<i>d</i> and 9 squares at 3<i>d</i>. Twice as far, a quarter the energy per square meter; three times as far, a ninth.</p>
      <p>At Earth’s distance, 1 astronomical unit (AU) or ${sci(M.AU, 3)} m, the energy per square meter facing the Sun, with <i>L</i> = ${sci(S.L)} W, is</p>
      <div class="eq">${tex(String.raw`S = \frac{L}{4\pi d^2} \approx ${k(M.SOLAR)}\ \text{W/m}^2`)}</div>
      <p>This is the <b>solar constant</b>, measured above the atmosphere. The same law gives other planets theirs:</p>
      <table class="data">
        <tr><th>planet</th><th>distance (AU)</th><th>sunlight (W/m²)</th></tr>
        ${M.PLANETS.map(([n, d]) => `<tr><td>${n}</td><td>${d}</td><td>${k(M.flux(d))}</td></tr>`).join('')}
      </table>
      <p>Light crosses 1 AU in ${k(M.LIGHT_S)} seconds, about ${F(M.LIGHT_S / 60)} minutes: we see the Sun as it was ${F(M.LIGHT_S / 60)} minutes ago.</p>
      <p><b>Is it constant?</b> Nearly. The Sun’s output rises and falls by only about ${M.CYCLE.swing}% over the roughly ${M.CYCLE.years}-year <b>sunspot cycle</b>, when its surface is more and less active. Solar flares and the particles of the <b>solar wind</b> can still disturb satellites, radio and power grids, and make the auroras.</p>`,
    cam: { target: [ST.flux - 2, 0, 0], az: 30, el: 16, dist: 34 }, lit: 'light', look: {}, scene: 'flux',
    fig: 'The inverse-square law',
  },
  {
    kicker: '1.3', title: 'The Sun’s life span', sub: 'about 10 billion years of hydrogen, then a giant, then a dwarf',
    body: `
      <p class="lede">A star’s life is a contest between gravity pulling it inward and the pressure of hot gas pushing out. Fusion keeps the core hot enough to hold gravity off, for as long as the core has hydrogen to fuse.</p>
      <p><b>The figure</b> runs the Sun’s life along a timeline:</p>
      <table class="data">
        <tr><th>stage</th><th>billions of years</th></tr>
        ${M.STAGES.map(s => `<tr><td>${s.name}</td><td>${s.t0}–${s.t1}</td></tr>`).join('')}
      </table>
      <p>The Sun formed about ${S.age} billion years ago from a collapsing cloud of gas and dust, so it is a little under halfway through its roughly ${S.life}-billion-year life on the <b>main sequence</b>. As helium builds up in the core, the core slowly contracts and heats, and the Sun brightens: the young Sun gave off only about ${Math.round(M.YOUNG * 100)}% of the energy it does today.</p>
      <p>In about ${S.life - S.age > 5 ? 'five' : F(S.life - S.age)} billion years the core’s hydrogen will run out. The core will contract and the outer layers will swell into a <b>red giant</b> about ${M.GIANT_R} times today’s radius, close to Earth’s orbit. The core will then fuse helium into carbon and oxygen for a while. Finally the outer layers drift off as a glowing shell (a planetary nebula), leaving a <b>white dwarf</b>: a core of about ${M.DWARF.mass} solar masses, ${M.DWARF.size}, that slowly cools.</p>
      <p><b>The evidence.</b> We can’t watch one star live for billions of years. Instead astronomers observe thousands of stars caught at different stages, and match them with models built from the physics of gas, gravity and fusion, checked against the Sun’s own mass, size, brightness, and the neutrinos from its core.</p>`,
    cam: { target: [ST.life, -0.4, 0], az: 0, el: 8, dist: 36 }, lit: 'star', look: {}, scene: 'life',
    fig: 'The Sun’s life, schematic',
  },
  {
    kicker: '1.4', title: 'Stars of every mass', sub: 'the Hertzsprung–Russell diagram',
    body: `
      <p class="lede">Plot stars by surface temperature and luminosity (total power, in Suns) and they don’t scatter at random. Most fall on a band, the <b>main sequence</b>: stars fusing hydrogen in their cores. This plot is the <b>Hertzsprung–Russell (H-R) diagram</b>.</p>
      <p>Temperature runs backward, hot on the left, and luminosity is on a scale where each line is ten times the one below. Above the main sequence are giants and <b>supergiants</b>, huge and bright but cool (Betelgeuse); below are <b>white dwarfs</b>, hot but tiny and dim (Sirius B).</p>
      <p><b>Mass decides.</b> Along the main sequence, more massive stars are hotter and far more luminous. A rule of thumb is ${tex.inline(String.raw`L \approx M^{${M.MS.exp}}`)} (in Suns). A star’s lifetime is its fuel (∝ <i>M</i>) divided by how fast it burns it (∝ <i>L</i>):</p>
      <div class="eq">${tex(String.raw`t \approx ${M.MS.lifeSun}\ \text{Gyr} \times \frac{M}{L} = ${M.MS.lifeSun}\ \text{Gyr} \times M^{-2.5}`)}</div>
      <p>(Gyr: a billion years.)</p>
      <table class="data">
        <tr><th>mass (Suns)</th><th>luminosity (Suns)</th><th>lifetime</th></tr>
        ${M.LIFE_EX.map(r => `<tr><td>${r.m}</td><td>${r.L < 10 ? F(r.L, 2) : k(r.L)}</td><td>${r.t >= 1 ? `${F(r.t)} billion yr` : `${k(r.t * 1000)} million yr`}</td></tr>`).join('')}
      </table>
      <p>A star 10 times the Sun’s mass burns about ${k(M.lum(10))} times as bright and lasts only about ${k(M.msLife(10) * 1000)} million years. The smallest red dwarfs will shine for far longer than the universe has existed so far.</p>
      <p><b>How they end</b> also depends on mass. Stars like the Sun become white dwarfs. Stars above about ${M.SN_MIN} solar masses end in a <b>supernova</b>, leaving a neutron star or a black hole.</p>`,
    cam: { target: [ST.hr, 0.2, 0], az: 0, el: 4, dist: 34 }, lit: 'probe', look: {}, scene: 'hr',
    fig: 'The H-R diagram',
  },
  {
    kicker: '1.5', title: 'Where the elements come from', sub: 'made in the Big Bang, in stars, and in their explosions',
    body: `
      <p class="lede">The Big Bang made almost only hydrogen and helium, with a trace of lithium. Nearly every other element, the carbon in you, the oxygen you breathe, the iron in your blood, was made later inside stars: <b>stellar nucleosynthesis</b>.</p>
      <p><b>Helium to carbon.</b> When a star’s core runs out of hydrogen it contracts and heats until helium can fuse. Three helium-4 nuclei (alpha particles) join into carbon-12, the <b>triple-alpha process</b> in the figure:</p>
      <div class="eq">${tex(String.raw`3(${M.MASS.He}) - ${M.C12} = ${M.DM3.toFixed(6)}\ \text{u}`)}</div>
      <p>That mass becomes ${M.E3_MEV.toFixed(2)} MeV of energy. Adding another helium nucleus to carbon makes oxygen.</p>
      <p><b>Shells.</b> A star more than about ${M.SN_MIN} times the Sun’s mass goes further. Each time a fuel runs out, the core contracts, heats and starts fusing the ash of the last stage, while the earlier fuels keep burning in shells around it, like the layers of an onion: hydrogen, helium, carbon, oxygen and neon, silicon, and at the center iron.</p>
      <p><b>Why iron is the end.</b> Iron and nickel nuclei are the most tightly bound of all (about ${M.BIND.Fe56} MeV per nucleon for iron-56). Fusing lighter nuclei toward them releases energy; fusing iron into anything heavier takes energy in. With no energy left to hold it up, an iron core of about ${M.CHANDRA} solar masses collapses in under a second and the star explodes as a <b>supernova</b>.</p>
      <p><b>Heavier than iron.</b> Elements beyond iron form when nuclei capture neutrons: slowly in giant stars (the s-process), and rapidly in supernovae and in collisions of neutron stars (the r-process), the source of much of the gold, platinum and uranium on Earth. Explosions and stellar winds scatter all of it into space, where it is gathered into new stars and planets.</p>
      <p><b>The evidence</b> is in starlight: each element absorbs and emits its own set of wavelengths, so a star’s <b>spectrum</b> shows what it is made of. Old stars have fewer heavy elements than young ones like the Sun, which formed from gas already enriched by earlier generations.</p>`,
    cam: { target: [ST.nucleo + 4.8, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'alpha', look: {}, scene: 'nucleo',
    fig: 'Shells of a massive star',
  },
];

export const PLATES = {
  // 1.1
  core: { text: 'The Sun’s core, out to about a quarter of its radius. Only here is it hot and dense enough for hydrogen to fuse.', facts: () => [['temperature', `${S.core} million K`], ['mass to energy', `${sci(M.LOSS)} kg/s`]] },
  radiate: { text: 'The radiative zone. Energy moves outward as light, absorbed and re-emitted in random directions, so it takes many thousands of years to cross.', facts: () => [['extent', `${S.coreR}–${S.radR} of the radius`]] },
  convect: { text: 'The convective zone. Gas heated from below rises, gives up its heat at the surface and sinks again, in cells that show on the surface as granules.', facts: () => [['surface', `${k(S.surface)} K`]] },
  photon: { text: 'One photon’s path, drawn far shorter than the real one: a random walk out of the core, then a ride up on convection, then 8 minutes to Earth.', facts: () => [['Sun to Earth', `${F(M.LIGHT_S / 60)} minutes`]] },
  fuse: { text: 'The net reaction of the proton–proton chain: four protons become one helium-4 nucleus (two protons, two neutrons), and the lost mass is released as energy.', facts: () => [['mass lost', pct(M.DM_FRAC)], ['energy per He', `${F(M.E_MEV)} MeV`]] },
  // 1.2
  sunball: { text: 'The Sun radiates equally in all directions, so its total power is spread over a sphere around it.', facts: () => [['luminosity', `${sci(S.L)} W`]] },
  squares: { text: 'The same light crosses 1 square at d, 4 at 2d and 9 at 3d: the energy per square falls as 1/d².', facts: () => [['at 2d', '1/4'], ['at 3d', '1/9']] },
  light: { text: 'Light keeps its energy as it travels; it only spreads out over a bigger area.', facts: () => [['at Earth', `${k(M.SOLAR)} W/m²`]] },
  // 1.3
  timeline: { text: 'The Sun’s life in billions of years, from a collapsing cloud to a cooling white dwarf.', facts: () => [['age today', `${S.age} billion yr`]] },
  proto: { text: 'A protostar: a cloud of gas and dust collapsing under gravity, heating as it shrinks, until its core reaches millions of kelvin and fusion begins.', facts: () => [] },
  main: { text: 'The main sequence: hydrogen fusing steadily in the core. This is most of a star’s life.', facts: () => [['length', `about ${S.life} billion yr`]] },
  giant: { text: 'A red giant: with the core’s hydrogen gone, the core contracts and the outer layers swell and cool.', facts: () => [['radius', `about ${M.GIANT_R} × today`]] },
  dwarf: { text: 'A white dwarf: the leftover core, no longer fusing, glowing only from stored heat.', facts: () => [['mass', `about ${M.DWARF.mass} Suns`]] },
  today: { text: 'Where the Sun is now.', facts: () => [['age', `${S.age} billion yr`]] },
  star: { text: 'The Sun’s size through its life, schematic: the red giant is drawn far smaller than it will be.', facts: () => [] },
  // 1.4
  mainseq: { text: 'Stars fusing hydrogen in their cores lie along this band, from cool dim red dwarfs (lower right) to hot bright blue stars (upper left).', facts: () => [['rule of thumb', 'L ≈ M^3.5']] },
  stars: { text: 'Six real stars, with rounded catalogue values.', facts: () => M.STARS.map(s => [s.name, `${k(s.T)} K, ${s.L < 1 ? s.L : k(s.L)} L☉`]) },
  probe: { text: 'A main-sequence star of the mass shown: heavier stars are hotter, much brighter, and much shorter-lived.', facts: s => { const m = M.hrM(s.c); return [['mass', `${F(m, 2)} Suns`], ['luminosity', `${m < 2 ? F(M.lum(m), 2) : k(M.lum(m))} Suns`], ['lifetime', `${F(M.msLife(m), M.msLife(m) < 1 ? 3 : 1)} billion yr`]]; } },
  // 1.5
  ...Object.fromEntries(M.SHELLS.map(s => [s.key, { text: `The ${s.name} shell, ${s.key === 'sFe' ? 'the core' : 'fusing'}: ${s.fuses}.`, facts: () => [['element', s.el]] }])),
  alpha: { text: 'Three helium-4 nuclei make one carbon-12 nucleus; the lost mass is released as energy.', facts: () => [['mass lost', `${M.DM3.toFixed(6)} u`], ['energy', `${M.E3_MEV.toFixed(2)} MeV`]] },
};
