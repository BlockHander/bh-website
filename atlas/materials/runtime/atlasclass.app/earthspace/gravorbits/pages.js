// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const k = x => Math.round(x).toLocaleString('en-US');
const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const sciT = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} \\times 10^{${e}}`; };
// by position, not by name: the translated build renames the planets
const [MERCURY, VENUS, EARTH, MARS] = M.PLANETS;

export const PAGES = [
  {
    kicker: 'Chapter 3', title: 'Orbits and gravity', sub: 'how planets, moons and satellites move, and why',
    body: `
      <p class="lede">Planets don’t move in circles at steady speeds. In the early 1600s Johannes Kepler, working from Tycho Brahe’s careful observations of Mars, found three rules that every planet follows. Decades later Isaac Newton showed that all three come from one cause: gravity.</p>
      <p>The figure shows a planet on a stretched orbit. It races past the Sun and crawls along the far end, yet a line from the Sun to the planet sweeps out the same area every equal stretch of time: the red wedge near the Sun and the blue one far away were each swept in a tenth of the orbit.</p>
      <p>The same laws that run the solar system put the Moon in its orbit and keep satellites overhead, and with them we can weigh the Sun.</p>`,
    cam: { target: [ST.areas + 1, 0, 0], az: 0, el: 6, dist: 36 }, lit: 'near', look: {}, scene: 'areas',
    fig: 'Equal areas in equal times',
  },
  {
    kicker: '3.1', title: 'Kepler’s first law', sub: 'every orbit is an ellipse with the Sun at one focus',
    body: `
      <p class="lede">An <b>ellipse</b> is the shape you draw with a loop of string around two pins: the sum of the distances to the two pins (the <b>foci</b>) stays the same, ${tex.inline(String.raw`r_1 + r_2 = 2a`)}, where <i>a</i> is the <b>semi-major axis</b>, half the longest width.</p>
      <p><b>Kepler’s first law:</b> each planet moves on an ellipse with the Sun at one focus. The other focus is empty. The closest point is <b>perihelion</b>, at a distance ${tex.inline(String.raw`a(1-e)`)}; the farthest is <b>aphelion</b>, at ${tex.inline(String.raw`a(1+e)`)}.</p>
      <p>The <b>eccentricity</b> <i>e</i> measures how stretched the ellipse is, from 0 (a circle) toward 1. The figure’s orbit has <i>e</i> = ${M.ELL.e}. Real planets’ orbits are nearly circles:</p>
      <table class="data">
        <tr><th>orbit</th><th>eccentricity</th></tr>
        ${[VENUS, EARTH, MARS, MERCURY].map(p => `<tr><td>${p[0]}</td><td>${p[3]}</td></tr>`).join('')}
        <tr><td>Halley’s Comet</td><td>${M.HALLEY.e}</td></tr>
      </table>
      <p><b>Example.</b> Earth’s orbit has <i>a</i> = 1 AU (${sci(M.AU, 3)} m) and <i>e</i> = ${EARTH[3]}. At perihelion, in early January, it is ${F(M.EARTH_PERI, 3)} AU, about ${F(M.PERI_KM)} million km from the Sun; at aphelion, in early July, ${F(M.EARTH_APH, 3)} AU, about ${F(M.APH_KM)} million km. That difference of about 3% is not what causes the seasons: Earth is closest to the Sun in the Northern Hemisphere’s winter. The seasons come from the tilt of Earth’s axis.</p>`,
    cam: { target: [ST.ellipse - 0.5, 0, 0], az: 0, el: 4, dist: 36 }, lit: 'string', look: {}, scene: 'ellipse',
    fig: 'An ellipse and its foci',
  },
  {
    kicker: '3.2', title: 'Kepler’s second law', sub: 'equal areas in equal times',
    body: `
      <p class="lede"><b>Kepler’s second law:</b> a line from the Sun to a planet sweeps out equal areas in equal intervals of time.</p>
      <p><b>The figure.</b> Both wedges are what the line sweeps in one tenth of the orbit. Near the Sun the line is short, so the planet must cover a long stretch of orbit to sweep that area; far away the line is long, so a short stretch does it. So a planet moves fastest at perihelion and slowest at aphelion (the arrow shows its speed).</p>
      <p>The ratio of its fastest to slowest speed is</p>
      <div class="eq">${tex(String.raw`\frac{v_{\text{perihelion}}}{v_{\text{aphelion}}} = \frac{r_{\text{aphelion}}}{r_{\text{perihelion}}} = \frac{1 + e}{1 - e}`)}</div>
      <p>For the figure’s orbit (<i>e</i> = ${M.AREA.e}) that is ${F(M.SPEED_RATIO(M.AREA.e))}: four times faster near the Sun. For Earth it is only ${F(M.EARTH_V_RATIO, 3)}, a difference of about ${Math.round(100 * (M.EARTH_V_RATIO - 1))}%. Comets on long ellipses whip around the Sun in weeks and spend decades far out.</p>
      <p><b>Why.</b> The Sun’s pull always points straight at the Sun, so it can speed a planet up or slow it down but can’t twist it around the Sun. As a result the planet’s angular momentum stays the same, and that is equal areas in equal times. A planet falling inward toward perihelion speeds up, just as a ball rolling downhill does.</p>`,
    cam: { target: [ST.areas + 1, 0, 0], az: 0, el: 4, dist: 36 }, lit: 'planet2', look: {}, scene: 'areas',
    fig: 'Equal areas in equal times',
  },
  {
    kicker: '3.3', title: 'Kepler’s third law', sub: 'bigger orbits take longer, by a rule',
    body: `
      <p class="lede"><b>Kepler’s third law:</b> the square of a planet’s orbital period is proportional to the cube of its semi-major axis. With <i>T</i> in years and <i>a</i> in AU, for anything orbiting the Sun,</p>
      <div class="eq">${tex(String.raw`T^2 = a^3`)}</div>
      <table class="data">
        <tr><th>planet</th><th><i>a</i> (AU)</th><th><i>T</i> (years)</th><th><i>T</i>² ÷ <i>a</i>³</th></tr>
        ${M.PLANETS.map(([n, a, T]) => `<tr><td>${n}</td><td>${a}</td><td>${T}</td><td>${F(T * T / a ** 3, 3)}</td></tr>`).join('')}
      </table>
      <p><b>The figure</b> plots these on log-log paper, where the law becomes a straight line of slope 3/2 (since log <i>T</i> = 1.5 log <i>a</i>). Every planet sits on it.</p>
      <p><b>Example.</b> Mars’s orbit is ${MARS[1]} AU across (its semi-major axis), so its year is ${tex.inline(String.raw`${MARS[1]}^{3/2} \approx ${F(M.third(MARS[1]), 2)}`)} Earth years, very close to the measured ${MARS[2]}. An asteroid orbiting at ${M.EX3.a} AU takes ${tex.inline(String.raw`${M.EX3.a}^{3/2} = ${M.third(M.EX3.a)}`)} years.</p>
      <p>The rule holds for anything orbiting the same central body: the moons of Jupiter follow their own <i>T</i>² ∝ <i>a</i>³, with a different constant, because the constant depends on the central body’s mass (page 3.4).</p>`,
    cam: { target: [ST.third, 0.3, 0], az: 0, el: 4, dist: 29 }, lit: 'law', look: {}, scene: 'third',
    fig: 'Kepler’s third law',
  },
  {
    kicker: '3.4', title: 'Newton’s law of gravitation', sub: 'one force behind all three laws',
    body: `
      <p class="lede">Newton proposed that every mass attracts every other mass with a force proportional to both masses and inversely proportional to the square of the distance between their centers:</p>
      <div class="eq">${tex(String.raw`F = \frac{G M m}{r^2}, \qquad G = ${sciT(M.G, 3)}\ \text{N}\,\text{m}^2/\text{kg}^2`)}</div>
      <p><b>The figure.</b> The two masses pull on each other with equal and opposite forces (Newton’s third law). As they move apart the force falls fast: at twice the distance it is a quarter as strong, at three times a ninth, the curve below.</p>
      <p><b>Example.</b> The Sun (${sci(M.M_SUN, 3)} kg) and Earth (${sci(M.M_EARTH, 3)} kg), ${sci(M.AU, 3)} m apart, pull on each other with about ${sci(M.F_SUN_EARTH)} N. A ${M.W_EX.kg} kg student on Earth’s surface, ${k(M.R_E)} km from its center, is pulled with ${k(M.WEIGHT)} N: their weight.</p>
      <p><b>From Newton to Kepler.</b> For a circular orbit, gravity supplies the centripetal force, ${tex.inline(String.raw`GMm/r^2 = m v^2/r`)}, and the speed is the circumference over the period, ${tex.inline(String.raw`v = 2\pi r/T`)}. Together they give</p>
      <div class="eq">${tex(String.raw`T^2 = \frac{4\pi^2}{GM}\, r^3`)}</div>
      <p>which is Kepler’s third law, with the constant set by the central mass <i>M</i>. Turned around, any orbit weighs what it circles. Earth’s orbit (<i>r</i> = 1 AU, <i>T</i> = 1 year = ${sci(M.YEAR, 3)} s) gives the Sun’s mass:</p>
      <div class="eq">${tex(String.raw`M = \frac{4\pi^2 r^3}{G T^2} \approx ${sciT(M.M_SUN_CALC)}\ \text{kg}`)}</div>`,
    cam: { target: [ST.newton, -0.6, 0], az: 0, el: 4, dist: 26 }, lit: 'forces', look: {}, scene: 'newton',
    fig: 'Gravity between two masses',
  },
  {
    kicker: '3.5', title: 'Satellites and moons', sub: 'falling around Earth',
    body: `
      <p class="lede">A satellite is always falling toward Earth, but it moves sideways so fast that Earth’s surface curves away beneath it as quickly as it falls. For a circular orbit of radius <i>r</i> (measured from Earth’s center), gravity gives the speed and period:</p>
      <div class="eq">${tex(String.raw`v = \sqrt{\frac{GM}{r}}, \qquad T = \frac{2\pi r}{v}`)}</div>
      <p>For Earth, <i>GM</i> = ${sci(M.GM_E, 3)} m³/s².</p>
      <p><b>Low orbit.</b> The International Space Station flies about ${M.ISS.alt} km up, so <i>r</i> = ${k(M.R_E)} + ${M.ISS.alt} = ${k(M.ISS_R)} km. It moves at ${F(M.ISS_V / 1000, 2)} km/s and goes around in ${F(M.ISS_T / 60)} minutes, about ${F(M.SIDEREAL_DAY / M.ISS_T)} times a day.</p>
      <p><b>Geostationary orbit.</b> A satellite that circles once per sidereal day (${k(M.SIDEREAL_DAY)} s), above the equator and in the direction Earth turns, stays over one spot. Kepler’s third law fixes its radius:</p>
      <div class="eq">${tex(String.raw`r = \left(\frac{GM\,T^2}{4\pi^2}\right)^{1/3} \approx ${k(M.GEO_R)}\ \text{km}`)}</div>
      <p>about ${k(M.GEO_ALT)} km above the surface. Weather and TV satellites sit there, moving at only ${F(M.GEO_V / 1000, 2)} km/s. <b>The figure</b> is to scale: the station skims just above Earth while the geostationary satellite turns with the blue point on the equator.</p>
      <p>The Moon follows the same law, ${k(M.MOON.a)} km away, once every ${M.MOON.T} days. Higher orbits are always slower and take longer.</p>`,
    cam: { target: [ST.sats, 0, 0], az: 0, el: 8, dist: 46 }, lit: 'geo', look: {}, scene: 'sats',
    fig: 'Two orbits around Earth, to scale',
  },
];

export const PLATES = {
  // 3.1
  orbit: { text: 'An ellipse, drawn far more stretched than a planet’s so its shape shows.', facts: () => [['eccentricity', `${M.ELL.e}`]] },
  sun: { text: 'The Sun sits at one focus of the ellipse. The other focus is just a point in space.', facts: () => [] },
  planet: { text: 'The planet. Its distances to the two foci always add up to the same length, 2a.', facts: s => { const p = M.kepler(M.frac(s.c / M.ELL.run), M.ELL.e), r1 = Math.hypot(p.x, p.y), r2 = Math.hypot(p.x + 2 * M.ELL.e, p.y); return [['r₁', `${F(r1, 2)} a`], ['r₂', `${F(r2, 2)} a`], ['r₁ + r₂', `${F(r1 + r2, 2)} a`]]; } },
  string: { text: 'A loop of string around two pins draws exactly this shape: the string’s length never changes.', facts: () => [] },
  // 3.2
  orbit2: { text: 'An orbit with eccentricity 0.6, about the shape of some comets’ orbits.', facts: () => [] },
  near: { text: 'The area swept in a tenth of the orbit near perihelion: short radius, long arc.', facts: () => [['time', '1/10 of the period']] },
  far: { text: 'The area swept in a tenth of the orbit near aphelion: long radius, short arc. Same area.', facts: () => [['time', '1/10 of the period']] },
  planet2: { text: 'The planet speeds up as it falls toward the Sun and slows as it climbs away.', facts: s => { const r = M.rAt(M.frac(s.c / M.AREA.run), M.AREA.e); return [['distance', `${F(r, 2)} a`], ['speed', `${F(M.speed(r), 2)} × the average`]]; } },
  // 3.3
  law: { text: 'T² = a³ (years, AU). On log-log paper it is a straight line of slope 3/2.', facts: () => [] },
  planets: { text: 'The eight planets, each exactly on the line.', facts: () => M.PLANETS.map(([n, a, T]) => [n, `${a} AU, ${T} yr`]) },
  probe3: { text: 'Any body orbiting the Sun, from a near-Earth asteroid to a distant comet.', facts: s => { const a = M.probeA(s.c); return [['a', `${F(a, 2)} AU`], ['T', `${F(M.third(a), 2)} yr`]]; } },
  // 3.4
  masses: { text: 'Any two masses. Each feels the same size pull, toward the other.', facts: s => [['separation', `${F(M.rNow(s.c), 2)} × start`]] },
  forces: { text: 'The gravitational forces: equal in size, opposite in direction, falling off as 1/r².', facts: s => [['force', `${F(1 / M.rNow(s.c) ** 2, 2)} × start`]] },
  curve: { text: 'F against r: an inverse-square curve.', facts: () => [['at 2r', '1/4'], ['at 3r', '1/9']] },
  // 3.5
  earth: { text: 'Earth, drawn to scale with the two orbits.', facts: () => [['radius', `${k(M.R_E)} km`], ['GM', `${sci(M.GM_E, 3)} m³/s²`]] },
  iss: { text: 'The International Space Station, in low Earth orbit.', facts: () => [['altitude', `about ${M.ISS.alt} km`], ['speed', `${F(M.ISS_V / 1000, 2)} km/s`], ['period', `${F(M.ISS_T / 60)} min`]] },
  geo: { text: 'A geostationary satellite: one orbit per sidereal day, so it hangs over one point on the equator. (The figure shows the station making ' + M.ISS_LAPS + ' laps per day; the real figure is about ' + F(M.SIDEREAL_DAY / M.ISS_T) + '.)', facts: () => [['radius', `${k(M.GEO_R)} km`], ['altitude', `${k(M.GEO_ALT)} km`], ['speed', `${F(M.GEO_V / 1000, 2)} km/s`]] },
};
