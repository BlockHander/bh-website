// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const k = x => Math.round(x).toLocaleString('en-US');
const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const pct = x => `${Math.round(100 * x)}%`;

export const PAGES = [
  {
    kicker: 'Chapter 2', title: 'The Big Bang', sub: 'the evidence that the universe began hot, dense and expanding',
    body: `
      <p class="lede">About ${M.AGE} billion years ago the universe was extremely hot and dense, and it has been expanding and cooling ever since. That is the <b>Big Bang theory</b>, and it rests on three main lines of evidence.</p>
      <p>First, the light from distant galaxies is stretched toward the red, and the farther the galaxy, the more it is stretched: galaxies are moving apart, and space is expanding. Second, the whole sky glows faintly with microwaves, the cooled remains of the early universe’s heat. Third, the oldest stars and gas are almost all hydrogen and helium in just the ratio the hot early universe should have made.</p>
      <p>The figure shows the first: a sheet of galaxies stretching apart. Pick any one of them as home (red), and every other galaxy moves away from it, faster the farther it is.</p>`,
    cam: { target: [ST.expand, 0, 0], az: 0, el: 52, dist: 30 }, lit: 'home', look: {}, scene: 'expand',
    fig: 'An expanding universe',
  },
  {
    kicker: '2.1', title: 'Light from distant galaxies', sub: 'spectra, and how far their lines are shifted',
    body: `
      <p class="lede">Spread starlight into a spectrum and it is crossed by dark lines where atoms absorb particular wavelengths. Each element has its own pattern, like a barcode, so the lines show what a star or galaxy is made of.</p>
      <p><b>The figure.</b> The top strip is hydrogen in a lab, its lines at their rest wavelengths: Hα at ${M.LINES[0][1]} nm, Hβ at ${M.LINES[1][1]} nm and so on. The bottom strip is a galaxy. Its pattern is the same, so it is the same hydrogen, but every line sits at a longer wavelength. The light has been stretched toward the red end: a <b>redshift</b>.</p>
      <p>The shift is measured by</p>
      <div class="eq">${tex(String.raw`z = \frac{\lambda_{\text{seen}} - \lambda_{\text{rest}}}{\lambda_{\text{rest}}}`)}</div>
      <p>and every line of one galaxy has the same <i>z</i>. For galaxies that aren’t too far, the speed at which the galaxy moves away from us is about ${tex.inline(String.raw`v \approx cz`)}.</p>
      <p><b>Example</b> (a hypothetical galaxy). Hα, at ${M.EX.rest} nm in the lab, is seen at ${M.EX.seen} nm:</p>
      <div class="eq">${tex(String.raw`z = \frac{${M.EX.seen} - ${M.EX.rest}}{${M.EX.rest}} = ${M.EX_Z.toFixed(4)}`)}</div>
      <div class="eq">${tex(String.raw`v \approx ${M.EX_Z.toFixed(4)} \times ${k(M.C_KMS)}\ \text{km/s} \approx ${k(M.EX_V)}\ \text{km/s}`)}</div>
      <p>A few nearby galaxies, such as Andromeda, are blueshifted: they are moving toward us. But almost every galaxy beyond our local group is redshifted.</p>`,
    cam: { target: [ST.spectra - 1.6, 0, 0], az: 0, el: 4, dist: 34 }, lit: 'shift', look: {}, scene: 'spectra',
    fig: 'A spectrum shifted to the red',
  },
  {
    kicker: '2.2', title: 'Hubble’s law', sub: 'the farther the galaxy, the faster it recedes',
    body: `
      <p class="lede">In 1929 Edwin Hubble, building on redshifts measured by Vesto Slipher and distances from Henrietta Leavitt’s method for variable stars, plotted galaxies’ speeds against their distances. They fell along a straight line through the origin.</p>
      <div class="eq">${tex(String.raw`v = H_0\, d`)}</div>
      <p>The slope <i>H</i><sub>0</sub> is the <b>Hubble constant</b>. Distances to galaxies are measured in megaparsecs (1 Mpc ≈ ${(M.MPC_LY / 1e6).toFixed(2)} million light-years), and today’s measurements give <i>H</i><sub>0</sub> between about ${M.H0_LO} and ${M.H0_HI} km/s per Mpc; this chapter uses ${M.H0}. (Hubble’s own value was near ${M.H_1929}: his distances were too small.)</p>
      <p><b>Example.</b> The galaxy of page 2.1, receding at about ${k(M.EX_V)} km/s, is about ${k(M.EX_V)} ÷ ${M.H0} ≈ ${k(M.EX_D)} Mpc away, roughly ${k(M.EX_D * M.MPC_LY / 1e6)} million light-years.</p>
      <p><b>Running it backward.</b> If every galaxy has been moving at its speed all along, the time since they were together is distance over speed, <i>d</i>/<i>v</i> = 1/<i>H</i><sub>0</sub>, the same for all of them:</p>
      <div class="eq">${tex(String.raw`\frac{1}{H_0} = \frac{${(M.MPC_KM / 1e19).toFixed(3)} \times 10^{19}\ \text{km}}{${M.H0}\ \text{km/s}} \approx ${F(M.AGE_H)}\ \text{Gyr}`)}</div>
      <p>The expansion has not been steady (gravity slowed it, and dark energy has sped it up for the last several billion years), but the careful answer comes out close: about ${M.AGE} billion years.</p>`,
    cam: { target: [ST.hubble, 0, 0], az: 0, el: 4, dist: 33 }, lit: 'fit', look: {}, scene: 'hubble',
    fig: 'Hubble’s law',
  },
  {
    kicker: '2.3', title: 'An expanding universe', sub: 'no center, no edge: space itself stretches',
    body: `
      <p class="lede">Hubble’s law doesn’t mean we are at the center. It is exactly what you would see from <i>any</i> galaxy if space itself is expanding evenly.</p>
      <p><b>The figure.</b> A grid of galaxies on a sheet that stretches until every distance has doubled. A galaxy that was one step from home ends up two steps away: it moved one step. A galaxy two steps away ends up four away: it moved two steps in the same time, so it went twice as fast. Speed is proportional to distance, which is Hubble’s law. Make any other galaxy home and the arrows look the same.</p>
      <p>Think of raisins in rising bread dough, or dots on a balloon being blown up: no raisin is the center, and each sees all the others move away.</p>
      <p>The redshift comes from this stretching. Light traveling through expanding space is stretched along with it, so the longer it has traveled, the more its wavelength has grown. Galaxies themselves, and the stars and planets in them, are held together by gravity and do not expand.</p>
      <p><b>The Big Bang</b> was not an explosion at one point in space. It was the hot, dense state of all of space, everywhere at once, about ${M.AGE} billion years ago.</p>`,
    cam: { target: [ST.expand, 0, 0], az: 0, el: 52, dist: 30 }, lit: 'gals', look: {}, scene: 'expand',
    fig: 'Every galaxy moving away from every other',
  },
  {
    kicker: '2.4', title: 'The cosmic microwave background', sub: 'the afterglow of the hot early universe',
    body: `
      <p class="lede">In 1965 Arno Penzias and Robert Wilson found a faint microwave hiss coming equally from every direction in the sky. It was the leftover heat of the Big Bang, predicted years before: the <b>cosmic microwave background</b> (CMB).</p>
      <p><b>Where it comes from.</b> For its first ${k(M.REC_YR)} years or so, the universe was a glowing fog of charged particles that scattered light. When it cooled to about ${k(M.T_REC)} K, electrons and nuclei joined into atoms, the fog cleared and the light went free. Since then the universe has expanded about ${k(Math.round(M.STRETCH / 100) * 100)} times, and that light has been stretched with it:</p>
      <div class="eq">${tex(String.raw`T_{\text{today}} = \frac{${k(M.T_REC)}\ \text{K}}{${k(Math.round(M.STRETCH / 100) * 100)}} \approx ${M.T_CMB}\ \text{K}`)}</div>
      <p><b>The figure</b> shows the spectrum of a glowing body at each temperature (a <b>blackbody</b>). As the universe cools, the curve slides to longer wavelengths, by Wien’s law ${tex.inline(String.raw`\lambda_{\text{peak}} = b/T`)}, from near-infrared at ${k(M.T_REC)} K to microwaves today, peaking near ${M.peakMM(M.T_CMB).toFixed(2)} mm. In 1990 the COBE satellite measured the CMB’s spectrum and found it matches a blackbody at ${M.T_CMB} K almost perfectly.</p>
      <p>The CMB is the same in every direction to about 1 part in ${k(M.RIPPLE)}. Those tiny ripples are the seeds of the galaxies and clusters that gravity built later.</p>`,
    cam: { target: [ST.cmb, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'today', look: {}, scene: 'cmb',
    fig: 'The background radiation cooling',
  },
  {
    kicker: '2.5', title: 'The first elements', sub: 'three quarters hydrogen, one quarter helium',
    body: `
      <p class="lede">In the first few minutes the universe was hot enough for protons and neutrons to fuse, but cooling so fast that fusion stopped after about ${M.BBN.end} minutes. Almost nothing heavier than helium had time to form.</p>
      <p>By about ${M.BBN.minutes} minutes, when nuclei could survive, there was about one neutron for every seven protons. Nearly every neutron was then locked into helium-4 (2 protons and 2 neutrons). <b>The figure</b> takes ${M.NP.n} neutrons and ${M.NP.p} protons: the ${M.NP.n} neutrons join ${M.NP.n} protons in one helium nucleus, and ${M.NP.p - M.NP.n} protons are left as hydrogen. By mass,</p>
      <div class="eq">${tex(String.raw`\text{helium} = \frac{4}{${M.NP.n + M.NP.p}} = ${pct(M.HE_MASS).replace('%', '\\%')}, \qquad \text{hydrogen} = ${pct(1 - M.HE_MASS).replace('%', '\\%')}`)}</div>
      <p>Counted by atoms rather than mass it is about 1 helium for every ${Math.round(1 / M.HE_NUM)} hydrogen, since a helium nucleus is four times as heavy.</p>
      <p><b>The evidence.</b> Gas clouds and the oldest stars, which formed before many stars had added their own elements, are about ${pct(1 - M.OBS_HE)} hydrogen and ${pct(M.OBS_HE)} helium by mass, with a trace of lithium, just as the Big Bang theory predicts. Everything heavier was made later, in stars (chapter 1).</p>
      <p>Together, the redshifts of galaxies, the cosmic microwave background and the amounts of the lightest elements all point to the same history: a universe that began hot and dense about ${M.AGE} billion years ago and has been expanding and cooling ever since.</p>`,
    cam: { target: [ST.abund + 0.2, 0, 0], az: 0, el: 6, dist: 36 }, lit: 'helium', look: {}, scene: 'abund',
    fig: 'The first minutes',
  },
];

export const PLATES = {
  // 2.1
  lab: { text: 'Hydrogen’s visible lines measured in a lab, where the gas isn’t moving: its rest wavelengths.', facts: () => M.LINES.map(([n, l]) => [n, `${l} nm`]) },
  galaxy: { text: 'The same lines in a distant galaxy’s light, all shifted toward longer, redder wavelengths.', facts: s => [['Hα seen at', `${F(M.shifted(M.LINES[0][1], M.zAt(s.c)))} nm`]] },
  shift: { text: 'The redshift z: each line’s change in wavelength divided by its rest wavelength. Every line of one galaxy gives the same z.', facts: s => { const z = M.zAt(s.c); return [['z', z.toFixed(3)], ['speed away ≈ cz', `${k(z * M.C_KMS)} km/s`]]; } },
  far: { text: 'A galaxy moving away from us: its light reaches us stretched to longer wavelengths.', facts: () => [] },
  // 2.2
  data: { text: 'Each point is one galaxy: its distance (from the brightness of stars or supernovae of known power) and its speed (from its redshift). Hypothetical data.', facts: () => [['galaxies', `${M.SURVEY.length}`]] },
  fit: { text: 'The best straight line through the origin. Its slope is the Hubble constant.', facts: () => [['H₀', `${M.H0} km/s per Mpc`], ['1/H₀', `${F(M.AGE_H)} billion yr`]] },
  probe: { text: 'One galaxy on the line: its speed is H₀ times its distance.', facts: s => { const d = M.hubD(s.c); return [['distance', `${k(d)} Mpc`], ['speed', `${k(M.H0 * d)} km/s`]]; } },
  // 2.3
  space: { text: 'A two-dimensional slice of space, stretching evenly everywhere.', facts: s => [['distances ×', F(M.scale(s.c), 2)]] },
  gals: { text: 'Galaxies carried apart as space stretches. Each arrow is proportional to the galaxy’s distance from home.', facts: () => [] },
  home: { text: 'Home: any galaxy. From every one, all the others recede, faster the farther they are.', facts: () => [] },
  // 2.4
  spectrum: { text: 'The spectrum of a blackbody at the temperature the universe had then. Hotter means a peak at shorter wavelengths.', facts: s => { const T = M.tempAt(s.c); return [['temperature', `${T >= 10 ? k(T) : T.toFixed(2)} K`], ['peak', `${M.peakMM(T) < 0.01 ? `${F(M.peakMM(T) * 1000, 2)} μm` : `${F(M.peakMM(T), 2)} mm`}`]]; } },
  today: { text: 'The cosmic microwave background as measured today: a near-perfect blackbody.', facts: () => [['temperature', `${M.T_CMB} K`], ['peak', `${M.peakMM(M.T_CMB).toFixed(2)} mm`]] },
  // 2.5
  particles: { text: 'Free protons and neutrons in the first minutes. A free neutron decays in about 15 minutes, so the ones left over were quickly locked into helium.', facts: () => [['neutrons : protons', `${M.NP.n} : ${M.NP.p}`]] },
  helium: { text: 'A helium-4 nucleus: two protons and two neutrons, bound tightly enough to survive.', facts: () => [['share by mass', pct(M.HE_MASS)]] },
  share: { text: 'The resulting mix by mass, matching what is observed in the oldest gas and stars.', facts: () => [['hydrogen', pct(1 - M.HE_MASS)], ['helium', pct(M.HE_MASS)]] },
};
