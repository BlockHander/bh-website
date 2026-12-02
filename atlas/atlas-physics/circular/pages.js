// Chapter 3, page by page (after the AP Physics 1 organizer, Units 4 and 6, and AP Physics C
// gravitation and orbits). Text and a chart on the
// left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS, V_SCALE, A_SCALE, F_SCALE, ROAD, COASTER, SPACE, ORBIT, WELLS } from './world.js';

const f = (x, n = 2) => ((x < 0 ? '−' : '') + Math.abs(x).toFixed(n)).replace('.', ',');
const cm = x => (x * 100).toFixed(x * 100 < 1 ? 1 : 0).replace('.', ',');
const deg = r => r * 180 / Math.PI;

// ---------- small SVG charts for the left page ----------
const W = 420, H = 150, P = { l: 44, r: 14, t: 16, b: 30 };
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], cursor, label }) {
  const sx = x => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy = y => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  const zero = y0 < 0 && y1 > 0 ? `<line class="zero" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/>` : '';
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${zero}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${String(y1).replace('.', ',')}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${String(y0).replace('.', ',')}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${String(x0).replace('.', ',')}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${String(x1).replace('.', ',')}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursor ? `<circle class="cursor" r="4.5" data-cursor="${cursor}"/>` : ''}
  </svg>`;
}
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b) };
const curve = (x0, x1, fn, n = 60) => Array.from({ length: n + 1 }, (_, i) => { const x = x0 + (x1 - x0) * i / n; return [x, fn(x)]; });

const lapW = M.period(M.V1, M.BALL.r);
const vb = M.loopV(0), Nb = M.loopN(0), Nt = M.loopN(Math.PI);
const r1 = M.SAT.r1, r2 = M.SAT.r2, RE = M.EARTH.R;
const Kp = 0.5 * M.SAT_M * M.ELL.vp ** 2, Ka = 0.5 * M.SAT_M * M.ELL.va ** 2;
const dE = M.circE(M.SAT.r2) - M.circE(M.SAT.r1), dU = M.Ugrav(M.SAT.r2) - M.Ugrav(M.SAT.r1);
const F1 = M.gravF(M.SPHERES.m1, M.SPHERES.m2, M.SPHERES.rMin), F3 = M.gravF(M.SPHERES.m1, M.SPHERES.m2, M.SPHERES.rMax);

export const PAGES = [
  {
    kicker: '3. fejezet', title: 'Körmozgás', sub: 'állandó sebesség, mégis gyorsulás',
    body: `
      <p class="lede">A fonálra kötött, körbe forgatott labda sebességének nagysága állandó, mégis folyamatosan gyorsul. A sebességvektor iránya a kör minden pontján változik.</p>
      <p>A sebesség vektormennyiség: akkor változik, ha a nagysága <i>vagy</i> az iránya megváltozik. Ez a labda ${f(M.V1, 1)} m/s sebességgel kering egy sima asztalon, ${f(M.BALL.r)} m hosszú fonálon; a halvány képek a kör egy-egy nyolcad fordulatánál jelennek meg, egyenletes távolságban.</p>
      <table class="data">
        <tr><td><i>v</i> (kék)</td><td>érintő irányú</td></tr>
        <tr><td><i>a</i><sub>c</sub> = <i>v</i>²/<i>r</i> (piros)</td><td>${f(M.ac(M.V1, M.BALL.r))} m/s², a középpont felé, ⟂ <i>v</i></td></tr>
        <tr><td><i>T</i> = 2π<i>r</i>/<i>v</i></td><td>${f(lapW)} s fordulatonként</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: 5, y0: -3, y1: 3, xlabel: 'idő (s)', ylabel: 'sebesség (m/s)', cursor: 'whirl', label: 'A sebesség egyik komponense változik, miközben a sebesség nagysága állandó marad',
        series: [{ pts: curve(0, 5, t => M.uniform(M.BALL.r, M.V1, t).vx, 120), tag: [0.15, -2.2, 'v<tspan dy="3" font-size="8">x</tspan>'] }, { cls: 'trend', pts: [[0, M.V1], [5, M.V1]], tag: [3.6, M.V1 + 0.1, 'sebesség'] }] })}</div>
      <p class="hintline">Kattints a labdára a Δv meghatározásához. ${cm(V_SCALE)} cm/(m/s), ${cm(A_SCALE)} cm/(m/s²).</p>`,
    cam: { target: [STATIONS.whirl, 0.1, 0.05], az: -18, el: 40, dist: 5.2 }, lit: 'whirl', scene: 'whirl', look: {},
    fig: 'Felülnézet egy fonálra kötött labdáról',
  },
  {
    kicker: '3.1', title: 'Centripetális erő', sub: 'szerep, nem új erőfajta',
    body: `
      <p class="lede">A középpont felé mutató gyorsuláshoz a középpont felé mutató eredő erő szükséges: Σ<i>F</i> = <i>ma</i><sub>c</sub> = <i>mv</i>²/<i>r</i>. Ez nem új erőfajta, csak az éppen befelé mutató valódi erő:</p>
      <table class="data">
        <tr><td>fonálra kötött labda</td><td>fonálerő <i>T</i></td></tr>
        <tr><td>körbe lendített vödörben lévő víz</td><td>a vödör nyomóereje</td></tr>
        <tr><td>autó sík kanyarban</td><td>tapadási súrlódás <i>f</i><sub>s</sub></td></tr>
        <tr><td>autó döntött kanyarban</td><td>a nyomóerő egyik komponense</td></tr>
        <tr><td>Hold a Föld körül</td><td>gravitációs erő <i>F</i><sub>g</sub></td></tr>
      </table>
      <p>Itt <i>F</i><sub>N</sub> = <i>mg</i>, és <i>T</i> = <i>mv</i>²/<i>r</i>: ${f(M.tension(M.V1))} N ${f(M.V1, 1)} m/s-nál, illetve <b>${f(M.tension(M.V2))} N</b> ${f(M.V2, 1)} m/s-nál. Kétszeres sebességnél négyszeres a fonálerő; feleakkora sugárnál kétszeres.</p>
      <div class="charts">${chart({ x0: 0, x1: 5, y0: 0, y1: 6, xlabel: 'sebesség v (m/s)', ylabel: 'fonálerő T (N)', label: 'A fonálerő a sebesség négyzetével arányosan nő',
        series: [{ pts: curve(0, 5, v => Math.min(M.tension(v), 6)) }], marks: [[M.V1, M.tension(M.V1), `${f(M.tension(M.V1), 1)} N`], [M.V2, M.tension(M.V2), `${f(M.tension(M.V2), 1)} N`, -44, 4]] })}</div>
      <p class="hintline">Kattints egy labdára a szabadtest-ábrához. ${cm(F_SCALE)} cm/N.</p>`,
    cam: { target: [STATIONS.double, 0.1, 0.1], az: -10, el: 38, dist: 11.5 }, lit: 'double', scene: 'double', look: {},
    fig: '2,0 m/s és 4,0 m/s ugyanazon a fonálon',
  },
  {
    kicker: '3.2', title: 'Autó a kanyarban', sub: 'a súrlódás kanyarítja el',
    body: `
      <p class="lede">Sík kanyarban az autóra ható egyetlen oldalirányú erő az út középpont felé mutató <b>tapadási súrlódása</b>. Tapadási, mert a gumiabroncsok nem csúsznak oldalra; az erő legfeljebb μ<sub>s</sub><i>F</i><sub>N</sub> nagyságú lehet.</p>
      <table class="data eqs">
        <tr><td>Σ<i>F</i><sub>y</sub> = 0</td><td><i>F</i><sub>N</sub> = <i>mg</i> = ${f(M.CAR.W / 1000)} kN</td></tr>
        <tr><td>Σ<i>F</i><sub>x</sub> = <i>ma</i><sub>c</sub></td><td><i>f</i><sub>s</sub> = <i>mv</i>²/<i>r</i> = ${f(M.CAR.f / 1000)} of ${f(M.CAR.fmax / 1000)} kN</td></tr>
      </table>
      <p>μ<sub>s</sub><i>mg</i> = <i>mv</i>²/<i>r</i>; a tömeg kiesik:</p>
      <div class="eq"><i>v</i><sub>max</sub> = √(μ<sub>s</sub><i>gr</i>) = ${f(M.CAR.vmax)} m/s</div>
      <p>Ennél nagyobb sebességnél az autó az érintő irányában megcsúszik: egyenesen halad tovább, nem repül kifelé.</p>
      <div class="charts">${chart({ x0: 0, x1: 12, y0: 0, y1: 16, xlabel: 'sebesség v (m/s)', ylabel: 'szükséges súrlódás (kN)', cursor: 'flatcar', label: 'A szükséges súrlódási erő a sebesség függvényében, valamint az út által kifejthető legnagyobb érték',
        series: [{ pts: curve(0, 12, v => Math.min(M.CAR.m * v * v / M.CAR.r / 1000, 16)) }, { cls: 'trend', pts: [[0, M.CAR.fmax / 1000], [12, M.CAR.fmax / 1000]], tag: [0.3, M.CAR.fmax / 1000 + 0.3, 'μs·mg'] }],
        marks: [[M.CAR.vmax, M.CAR.fmax / 1000, `v<tspan dy="3" font-size="8">max</tspan><tspan dy="-3"> ${f(M.CAR.vmax, 1)}</tspan>`, 8, 18]] })}</div>
      <p class="hintline">Kattints az autóra a szabadtest-ábrához. Az ábra 1:4 méretarányú; ${cm(ROAD.kN)} cm/kN, ${cm(ROAD.v)} cm/(m/s).</p>`,
    cam: { target: [STATIONS.flatcar, 0.2, 0.3], az: -14, el: 48, dist: 21 }, lit: 'flatcar', scene: 'flatcar', look: {},
    fig: `${M.CAR.r} m-es kanyar ${f(M.CAR.v, 1)} m/s sebességnél`,
  },
  {
    kicker: '3.3', title: 'Kúppalást alakú körpálya', sub: 'a fonál ferdén áll',
    body: `
      <p class="lede">Ha fonálra kötött labdát körbe forgatunk, a fonál nem maradhat vízszintes: valaminek meg kell tartania a labdát a gravitációval szemben. A fonál addig dől, amíg a húzóerejének két komponense mindkét feladatot el nem látja.</p>
      <p>A θ szöget a függőlegestől mérjük. A vízszintes komponenshez sin θ, a függőlegeshez cos θ tartozik:</p>
      <table class="data eqs">
        <tr><td>Σ<i>F</i><sub>y</sub> = 0</td><td><i>T</i> cos θ = <i>mg</i>, so <i>T</i> = <i>mg</i>/cos θ = ${f(M.CONE.T)} N</td></tr>
        <tr><td>Σ<i>F</i><sub>x</sub> = <i>ma</i><sub>c</sub></td><td><i>T</i> sin θ = <i>mv</i>²/<i>r</i> = ${f(M.CONE.Tx)} N</td></tr>
      </table>
      <p>Osszuk el egymással a két egyenletet; ekkor a fonálerő kiesik:</p>
      <div class="eq"><i>g</i> tan θ = <i>v</i>²/<i>r</i> = <i>a</i><sub>c</sub></div>
      <p>Egy ${f(M.CONE.L, 1)} m-es, θ = ${M.CONE.thetaDeg}°-os szögben álló fonál <i>r</i> = ${f(M.CONE.r)} m sugarú kört ír le, ezért a labdának ${f(M.CONE.v)} m/s sebességgel kell haladnia; egy fordulat ${f(M.period(M.CONE.v, M.CONE.r))} s. A teljesen vízszintes fonál lehetetlen: semmi sem egyensúlyozná ki az <i>mg</i> súlyerőt.</p>
      <p class="hintline">Kattints a labdára a fonálerő komponenseinek megjelenítéséhez. Az erőábrán ${cm(F_SCALE)} cm/N.</p>`,
    cam: { target: [STATIONS.cone, 1.25, 0], az: -14, el: 24, dist: 5.6 }, lit: 'cone', scene: 'cone', look: {},
    fig: `${f(M.CONE.L, 1)} m-es fonál ${M.CONE.thetaDeg}°-ra a függőlegestől`,
  },
  {
    kicker: '3.4', title: 'Függőleges körpálya', sub: 'a hurok teteje és alja',
    body: `
      <p class="lede">Függőleges hurok esetén a gravitáció is szerepet kap. A hurok alján és tetején a középpont pontosan függőlegesen van, ezért az eredő erő is függőleges: <i>mv</i>²/<i>r</i>.</p>
      <table class="data eqs">
        <tr><td>bottom: <i>F</i><sub>N</sub> − <i>mg</i> = <i>mv</i>²/<i>r</i></td><td><i>F</i><sub>N</sub> = <i>m</i>(<i>v</i>²/<i>r</i> + <i>g</i>) = ${f(Nb / 1000, 1)} kN</td></tr>
        <tr><td>top: <i>F</i><sub>N</sub> + <i>mg</i> = <i>mv</i>²/<i>r</i></td><td><i>F</i><sub>N</sub> = <i>m</i>(<i>v</i>²/<i>r</i> − <i>g</i>) = ${f(Nt / 1000, 1)} kN</td></tr>
      </table>
      <div class="eq"><i>F</i><sub>N top</sub> = 0: <i>v</i><sub>min</sub> = √(<i>gr</i>) = ${f(M.LOOP.vmin)} m/s</div>
      <p>Ugyanez igaz a fejünk fölött körbe lendített, vízzel teli vödörre is. Ez a ${M.LOOP.m} kg-os kocsi ${f(M.LOOP.vTop, 1)} m/s sebességgel halad át a hurok tetején, és ${f(vb, 1)} m/s-mal az alján; közben az eredő erő egy része gyorsítja, más része lassítja.</p>
      <div class="charts">${chart({ x0: 0, x1: 360, y0: 0, y1: 35, xlabel: 'szög a hurok aljától mérve (°)', ylabel: 'nyomóerő (kN)', cursor: 'loop', label: 'A nyomóerő változása a hurok mentén',
        series: [{ pts: curve(0, 360, d => M.loopN(d * Math.PI / 180) / 1000, 90) }, { cls: 'trend', pts: [[0, M.LOOP.W / 1000], [360, M.LOOP.W / 1000]], tag: [8, M.LOOP.W / 1000 + 0.5, 'mg'] }],
        marks: [[180, Nt / 1000, `top ${f(Nt / 1000, 1)}`, 10, -10]] })}</div>
      <p class="hintline">Kattints a kocsira a szabadtest-ábrákhoz. Az ábra 1:5 méretarányú; az erők skálája ${cm(COASTER.kN)} cm/kN.</p>`,
    cam: { target: [STATIONS.loop + 0.75, 1.3, 0], az: -8, el: 6, dist: 12 }, lit: 'loop', scene: 'loop', look: {},
    fig: `${f(M.LOOP.r, 0)} m sugarú hurok; sebesség a tetején: ${f(M.LOOP.vTop, 0)} m/s`,
  },
  {
    kicker: '3.5', title: 'Döntött kanyarok', sub: 'az út megdöntése',
    body: `
      <p class="lede">Ha megdöntjük az utat, a nyomóerő is megdől a kanyar θ dőlésszögével. Vízszintes komponense súrlódás nélkül is kanyarodásra készteti az autót.</p>
      <table class="data eqs">
        <tr><td>Σ<i>F</i><sub>y</sub> = 0</td><td><i>F</i><sub>N</sub> cos θ = <i>mg</i>, <i>F</i><sub>N</sub> = ${f(M.BANK.N / 1000)} kN</td></tr>
        <tr><td>Σ<i>F</i><sub>x</sub> = <i>ma</i><sub>c</sub></td><td><i>F</i><sub>N</sub> sin θ = <i>mv</i>²/<i>r</i> = ${f(M.BANK.Nx / 1000)} kN</td></tr>
      </table>
      <div class="eq">tan θ = <i>v</i>²/(<i>rg</i>)</div>
      <p>Minden dőlésszöghöz egy meghatározott, súrlódás nélkül is megfelelő sebesség tartozik: √(<i>rg</i> tan θ); itt ez ${f(M.BANK.v)} m/s. Nagyobb sebességnél az autó felfelé sodródik a döntött úton, kisebbnél lefelé csúszik.</p>
      <div class="charts">${chart({ x0: 0, x1: 45, y0: 0, y1: 10, xlabel: 'kanyar dőlésszöge θ (°)', ylabel: 'megfelelő sebesség (m/s)', label: 'A megfelelő sebesség a dőlésszög függvényében, 10 m sugarú kanyarban',
        series: [{ pts: curve(0, 45, d => M.bankSpeed(d)) }], marks: [[M.BANK.thetaDeg, M.BANK.v, `${M.BANK.thetaDeg}°: ${f(M.BANK.v)} m/s`]] })}</div>
      <p class="hintline">Kattints az autóra a nyomóerő komponenseinek megjelenítéséhez. Az ábra 1:4 méretarányú; az erők skálája ${cm(ROAD.kN)} cm/kN.</p>`,
    cam: { target: [STATIONS.bank, 0.3, 0.3], az: -14, el: 30, dist: 21 }, lit: 'bank', scene: 'bank', look: {},
    fig: `${M.BANK.thetaDeg}°-os döntés, súrlódás nélkül`,
  },
  {
    kicker: '3.6', title: 'Szögsebesség', sub: 'v = rω',
    body: `
      <p class="lede">Egy forgó korong minden pontja ugyanakkora szöget jár be ugyanannyi idő alatt: a szögsebességük <b>ω</b>. A középponttól távolabbi pontok nagyobb utat tesznek meg, ezért gyorsabban mozognak.</p>
      <table class="data eqs">
        <tr><td>ω = Δθ/<i>t</i></td><td>rad/s (vagy ford/perc)</td></tr>
        <tr><td><i>s</i> = <i>r</i>Δθ</td><td>ívméret; 1 rad, ha <i>s</i> = <i>r</i></td></tr>
        <tr><td><i>v</i> = <i>r</i>ω</td><td>érintő irányú sebesség; <i>T</i> = 2π/ω</td></tr>
      </table>
      <p>ω = ${f(M.DISC.w)} rad/s (${f(M.radToRpm(M.DISC.w), 1)} ford/perc; ford/perc × 2π/60 = rad/s) esetén a ${f(M.DISC.r1)} m-re lévő test ${f(M.DISC.v1)} m/s sebességgel mozog, a kétszer ilyen távol lévő pedig ${f(M.DISC.v2)} m/s-mal. Mindkettő ${f(M.DISC.T)} s alatt tesz meg egy fordulatot; a tömeg nem számít.</p>
      <div class="charts">${chart({ x0: 0, x1: 1, y0: 0, y1: 3, xlabel: 'távolság a középponttól, r (m)', ylabel: 'sebesség, v (m/s)', label: 'A sebesség arányosan nő a sugárral',
        series: [{ pts: [[0, 0], [1, M.DISC.w]], tag: [0.06, 1.0, 'meredekség = ω'] }], marks: [[M.DISC.r1, M.DISC.v1, 'v₁'], [M.DISC.r2, M.DISC.v2, 'v₂']] })}</div>
      <p class="hintline">Kattints a korongra az egy radiánhoz tartozó körív megjelenítéséhez.</p>`,
    cam: { target: [STATIONS.disc, 0.05, 0.05], az: -16, el: 40, dist: 5.6 }, lit: 'disc', scene: 'disc', look: {},
    fig: `ω = ${f(M.DISC.w, 1)} rad/s`,
  },
  {
    kicker: '3.7', title: 'Gravitáció', sub: 'minden tömeg vonzza a többit',
    body: `
      <p class="lede">Minden tömeg vonzza az összes többit. A gravitációs erő arányos a két tömeg szorzatával, és fordítottan arányos a tömegközéppontjaik távolságának négyzetével.</p>
      <div class="eq"><i>F</i><sub>g</sub> = <i>G m</i><sub>1</sub><i>m</i><sub>2</sub> / <i>r</i>²</div>
      <p><i>G</i> = 6,67 × 10⁻¹¹ N·m²/kg². Ezek a gömbök ${f(M.SPHERES.rMin, 1)} m távolságban ${f(F1 * 1e6, 0)} μN erővel vonzzák egymást (ez körülbelül fél rizsszem súlya); háromszoros távolságban az erő kilencedakkora: ${f(F3 * 1e6, 1)} μN. A Földön <i>g</i> = <i>GM</i><sub>E</sub>/<i>R</i><sub>E</sub>² = ${f(M.EARTH.g)} m/s²: egy ${M.PERSON} kg-os emberre ${f(M.gravF(M.EARTH.M, M.PERSON, M.EARTH.R), 0)} N erő hat, vagyis éppen <i>mg</i>.</p>
      <table class="data">
        <tr><td>2<i>m</i><sub>1</sub>, 2<i>m</i><sub>2</sub>, 3<i>r</i></td><td>2 × 2 / 3²</td><td>4/9 <i>F</i></td></tr>
        <tr><td>4<i>m</i><sub>1</sub>, <i>m</i><sub>2</sub>, ½<i>r</i></td><td>4 × 1 / 0,5²</td><td>${f(M.ratio(4, 1, 0.5), 0)} <i>F</i></td></tr>
      </table>
      <div class="charts">${chart({ x0: 0.8, x1: 3.2, y0: 0, y1: 220, xlabel: 'tömegközéppontok távolsága, r (m)', ylabel: 'erő (μN)', cursor: 'gravity', label: 'A gravitációs erő a távolság négyzetével fordítottan arányos',
        series: [{ pts: curve(0.8, 3.2, r => M.gravF(M.SPHERES.m1, M.SPHERES.m2, r) * 1e6, 80) }] })}</div>
      <p class="hintline">Kattints a gyorsulások összehasonlításához. ${f(SPACE.uN * 1000, 0)} mm/μN.</p>`,
    cam: { target: [STATIONS.gravity + 0.15, 0.85, 0], az: -10, el: 12, dist: 14 }, lit: 'gravity', scene: 'gravity', look: {},
    fig: `${M.SPHERES.m1} kg-os és ${M.SPHERES.m2} kg-os vasgömb`,
  },
  {
    kicker: '3.8', title: 'Keringési pályák', sub: 'a gravitáció a fonálerő szerepében',
    body: `
      <p class="lede">A körpályán keringő műhold olyan, mint a fonálra kötött labda: itt a gravitáció tölti be a fonálerő szerepét. Bármilyen űrbeli feladatot oldunk meg, induljunk ki ebből: <i>F</i><sub>g</sub> = <i>F</i><sub>c</sub>:</p>
      <div class="eq"><i>GMm</i>/<i>r</i>² = <i>mv</i>²/<i>r</i> &nbsp;→&nbsp; <i>v</i> = √(<i>GM</i>/<i>r</i>)</div>
      <p>A műhold tömege kiesik. Ha <i>v</i> helyére 2π<i>r</i>/<i>T</i>-t írunk, megkapjuk Kepler harmadik törvényét: <i>T</i>² ∝ <i>r</i>³:</p>
      <div class="eq"><i>T</i>² = (4π²/<i>GM</i>) <i>r</i>³</div>
      <table class="data">
        <tr><th>pályasugár</th><th><i>v</i></th><th><i>T</i></th><th><i>a</i></th></tr>
        <tr><td>2 <i>R</i><sub>E</sub> = ${f(r1 / 1e6 * 1000, 0)} km</td><td>${f(M.orbitV(r1) / 1000)} km/s</td><td>${f(M.orbitT(r1) / 3600)} h</td><td>${f(M.orbitA(r1))} m/s²</td></tr>
        <tr><td>4 <i>R</i><sub>E</sub> = ${f(r2 / 1e6 * 1000, 0)} km</td><td>${f(M.orbitV(r2) / 1000)} km/s</td><td>${f(M.orbitT(r2) / 3600)} h</td><td>${f(M.orbitA(r2))} m/s²</td></tr>
      </table>
      <p>Magasabb pályán hosszabb a keringési idő, a sebesség pedig <b>kisebb</b>. Ez ellentétes a koronggal, ahol minden pont szögsebessége azonos, a külső pontok pedig gyorsabban mozognak. A valódi pályák ellipszisek, amelyek egyik fókuszában a bolygó található (Kepler első törvénye); a pályasugár egyenlő idők alatt egyenlő területeket súrol (a második törvény). A következő oldal egy ilyen pályát mutat be.</p>
      <p class="hintline">A mozgás 3600-szoros gyorsítással látható: itt egy másodperc egy órának felel meg. 1 m minden ${f(1 / ORBIT.draw / 1e6 * 1000, 0)} km-enként; ${cm(ORBIT.v)} cm/(km/s), ${cm(ORBIT.a)} cm/(m/s²).</p>`,
    cam: { target: [STATIONS.orbit, 1.6, 0.2], az: -14, el: 36, dist: 34 }, lit: 'orbit', scene: 'orbit', look: {},
    fig: 'Pályák a Föld sugarának 2- és 4-szeresénél',
  },
  {
    kicker: '3.9', title: 'Elliptikus pályák', sub: 'egyenlő idők alatt egyenlő területek',
    body: `
      <p class="lede">A legtöbb pálya ellipszis, amelynek egyik fókuszában a Föld található (Kepler első törvénye). A gravitáció forgatónyomatéka a Föld középpontjára vonatkoztatva nulla, ezért a perdület, <i>mvr</i><sub>⊥</sub>, megmarad. A földközel- és földtávolpontban <i>v</i> ⟂ <i>r</i>:</p>
      <div class="eq"><i>r</i><sub>p</sub><i>v</i><sub>p</sub> = <i>r</i><sub>a</sub><i>v</i><sub>a</sub></div>
      <table class="data">
        <tr><td>földközelpont, 2 <i>R</i><sub>E</sub></td><td><i>v</i><sub>p</sub> = ${f(M.ELL.vp / 1000)} km/s</td></tr>
        <tr><td>földtávolpont, 6 <i>R</i><sub>E</sub></td><td><i>v</i><sub>a</sub> = ${f(M.ELL.va / 1000)} km/s</td></tr>
      </table>
      <p>Háromszoros távolságnál harmadakkora a sebesség. A sugárvektor egyenlő idők alatt egyenlő területeket súrol (Kepler második törvénye); a harmadik törvényben <i>r</i> helyett a fél nagytengely, <i>a</i> szerepel.</p>
      <div class="charts">${chart({ x0: 0, x1: 360, y0: 0, y1: 8, xlabel: 'szög a földközelponttól (°)', ylabel: 'sebesség (km/s)', cursor: 'kepler', label: 'Sebesség az ellipszispályán: legnagyobb a földközelpontban, legkisebb a földtávolpontban',
        series: [{ pts: curve(0, 360, d => M.ellV(d * Math.PI / 180) / 1000, 120) }],
        marks: [[180, M.ELL.va / 1000, `apogee ${f(M.ELL.va / 1000)}`, -36, -12]] })}</div>
      <p class="hintline">Kattints a földközel- és földtávolpont megjelenítéséhez. A körcikkek egy-egy órát mutatnak (az utolsó kék). 3600-szoros gyorsítás; ${cm(ORBIT.v)} cm/(km/s).</p>`,
    cam: { target: [STATIONS.kepler + 0.6, 1.8, 0.3], az: -6, el: 62, dist: 41 }, lit: 'kepler', scene: 'kepler', look: {},
    fig: 'Földközelpont: 2, földtávolpont: 6 földsugár',
  },
  {
    kicker: '3.10', title: 'Energia a pályán', sub: 'a mozgási és helyzeti energia átalakul',
    body: `
      <p class="lede">Csak a gravitáció hat, amely konzervatív erő, ezért a műhold–Föld rendszer mechanikai energiája megmarad:</p>
      <div class="eq">½<i>mv</i>² − <i>GMm</i>/<i>r</i> = <i>E</i>, constant</div>
      <p>A földközelpont felé haladva a gravitációs erőnek van a sebességgel párhuzamos komponense. Ez pozitív munkát végez: <i>U</i> = −<i>GMm</i>/<i>r</i> csökken, <i>K</i> pedig ugyanennyivel nő. Távolodáskor ugyanez a komponens lassítja a műholdat.</p>
      <table class="data">
        <tr><th>${M.SAT_M} kg</th><th><i>K</i></th><th><i>U</i></th><th><i>E</i></th></tr>
        <tr><td>földközelpont</td><td>${f(Kp / 1e9, 1)} GJ</td><td>${f(M.Ugrav(M.ELL.rp) / 1e9, 1)} GJ</td><td>${f(M.ELL.E / 1e9, 1)} GJ</td></tr>
        <tr><td>földtávolpont</td><td>${f(Ka / 1e9, 1)} GJ</td><td>${f(M.Ugrav(M.ELL.ra) / 1e9, 1)} GJ</td><td>${f(M.ELL.E / 1e9, 1)} GJ</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: 360, y0: -35, y1: 25, xlabel: 'szög a földközelponttól (°)', ylabel: 'energia (GJ)', label: 'Mozgási, helyzeti és teljes energia az ellipszispályán',
        series: [{ pts: curve(0, 360, d => 0.5 * M.SAT_M * M.ellV(d * Math.PI / 180) ** 2 / 1e9, 120), tag: [172, 5, 'K'] },
                 { pts: curve(0, 360, d => M.Ugrav(M.ellR(d * Math.PI / 180)) / 1e9, 120), tag: [172, -20, 'U'] },
                 { cls: 'curve total', pts: [[0, M.ELL.E / 1e9], [360, M.ELL.E / 1e9]], tag: [262, M.ELL.E / 1e9 + 0.5, 'E = K + U'] }] }).replace('</svg>', '<circle class="cursor" r="4.5" data-cursor="orbitK"/><circle class="cursor" r="4.5" data-cursor="orbitU"/></svg>')}</div>
      <p class="hintline">Kattints a műholdra a gravitációs erő sebesség irányú és arra merőleges komponensének megjelenítéséhez. ${f(ORBIT.kN * 100, 0)} cm/kN; az oszlopok skálája ${f(ORBIT.GJ * 100, 0)} cm/GJ.</p>`,
    cam: { target: [STATIONS.orbitE + 0.1, 1.9, 0.3], az: -6, el: 36, dist: 36 }, lit: 'orbitE', scene: 'orbitE', look: {},
    fig: `A ${M.SAT_M} kg satellite, K + U = E`,
  },
  {
    kicker: '3.11 · AP Physics C', title: 'Gravitációs helyzeti energia', sub: 'U = −GMm/r, a végtelenben nulla',
    body: `
      <p class="lede">A felszíntől távol <i>g</i> változik, így az <i>mgh</i> közelítés már nem megfelelő. Legyen <i>U</i> = 0 a végtelenben; integráljuk az <i>F</i><sub>r</sub> = −<i>GMm</i>/<i>r</i>² erőt:</p>
      <div class="eq"><i>U</i> = −∫<sub>∞</sub><sup><i>r</i></sup> <i>F</i><sub>r</sub> d<i>r</i>′ = <i>GMm</i>[−1/<i>r</i>′]<sub>∞</sub><sup><i>r</i></sup> = −<i>GMm</i>/<i>r</i></div>
      <p>Az energia negatív, mert a gravitáció pozitív munkát végez, amikor a tömeget a végtelenből magához vonzza. Csak az energiakülönbségek számítanak, és −d<i>U</i>/d<i>r</i> visszaadja az <i>F</i><sub>r</sub> erőt. A felszín közelében <i>r</i> = <i>R</i> + <i>h</i>, ahol <i>h</i> ≪ <i>R</i>:</p>
      <div class="eq">Δ<i>U</i> ≈ (<i>GMm</i>/<i>R</i>²) <i>h</i> = <i>mgh</i></div>
      <div class="charts">${chart({ x0: 0, x1: 2, y0: 0, y1: 130, xlabel: 'magasság, h (Földsugár)', ylabel: 'ΔU a felszínhez képest (GJ)', label: 'Az mgh közelítés összevetése a helyzeti energia pontos változásával, 1000 kg esetén',
        series: [{ pts: curve(0, 2, h => (M.Ugrav(RE * (1 + h)) - M.Ugrav(RE)) / 1e9), tag: [1.5, 34, 'pontos'] }, { cls: 'trend', pts: curve(0, 2, h => M.SAT_M * M.EARTH.g * h * RE / 1e9, 2), tag: [1.25, 96, 'mgh'] }] })}</div>
      <p class="hintline">Az <i>mgh</i> közelítés 100 km magasságban ${f(100e3 / M.EARTH.R * 100, 1)}%-kal túlbecsül; kattints a görbére. Vízszintesen 1 m minden ${f(1 / ORBIT.draw / 1e6 * 1000, 0)} km-enként, függőlegesen ${cm(WELLS.GJ)} cm/GJ, ${cm(WELLS.kN)} cm/kN.</p>`,
    cam: { target: [STATIONS.well + 3.8, 1.3, 0], az: -8, el: 10, dist: 30 }, lit: 'well', scene: 'well', look: {},
    fig: `U(r) egy ${M.SAT_M} kg-os műhold esetén`,
  },
  {
    kicker: '3.12 · AP Physics C', title: 'Szökési sebesség', sub: 'negatív energiánál kötött pálya',
    body: `
      <p class="lede">Körpályán <i>mv</i>² = <i>GMm</i>/<i>r</i>, ezért <i>K</i> = −<i>U</i>/2, és</p>
      <div class="eq"><i>E</i> = <i>K</i> + <i>U</i> = −<i>GMm</i>/2<i>r</i></div>
      <p>Egy ${M.SAT_M} kg-os műhold 2 <i>R</i><sub>E</sub>-ről 4 <i>R</i><sub>E</sub>-re emeléséhez ${f(dE / 1e9, 1)} GJ energia szükséges, a műhold mégis lassabb lesz: <i>U</i> ${f(dU / 1e9, 1)} GJ-lal nő, <i>K</i> pedig ${f(dE / 1e9, 1)} GJ-lal csökken. Ahhoz, hogy eljusson <i>r</i> → ∞-ig, <i>E</i> ≥ 0 szükséges:</p>
      <div class="eq">½<i>mv</i>² = <i>GMm</i>/<i>R</i> → <i>v</i><sub>esc</sub> = √(2<i>GM</i>/<i>R</i>)</div>
      <p>A Föld felszínéről a szökési sebesség ${f(M.vEsc(M.EARTH.R) / 1000, 1)} km/s, bármilyen irányban; 2 <i>R</i><sub>E</sub>-ről ${f(M.LAUNCH.vesc / 1000)} km/s = √2 <i>v</i><sub>c</sub>. Ennél kisebb kezdősebességnél ellipszis, pontosan ekkor parabola, nagyobb sebességnél hiperbola a pálya.</p>
      <div class="charts">${chart({ x0: 1.6, x1: 8, y0: -40, y1: 10, xlabel: 'körpálya sugara (Földsugár)', ylabel: 'energia (GJ)', label: 'U(r), valamint a teljes és mozgási energia 2 és 4 földsugarú körpályán',
        series: [{ pts: curve(1.6, 8, x => M.Ugrav(x * RE) / 1e9, 90), tag: [5.6, -17, 'U(r)'] },
          ...[2, 4].flatMap(x => [{ cls: 'curve total', pts: [[x - 0.35, M.circE(x * RE) / 1e9], [x + 0.35, M.circE(x * RE) / 1e9]], tag: [x + 0.35, M.circE(x * RE) / 1e9 - 1, 'E'] },
            { cls: 'trend', pts: [[x, M.Ugrav(x * RE) / 1e9], [x, M.circE(x * RE) / 1e9]], tag: [x - 0.02, (M.Ugrav(x * RE) + M.circE(x * RE)) / 2e9 - 2, 'K'] }]),
          { cls: 'trend', pts: [[6.3, 0], [8, 0]], tag: [5.2, 1, 'szökési pálya: E ≥ 0'] }],
        marks: [[2, M.Ugrav(2 * RE) / 1e9, '2 R<tspan dy="3" font-size="8">E</tspan>', 6, 12], [4, M.Ugrav(4 * RE) / 1e9, '4 R<tspan dy="3" font-size="8">E</tspan>', 6, 12]] })}</div>
      <p class="hintline">Kattints az indításra a sebességek összehasonlításához. A mozgás ${M.ESC_TIME}-szeres gyorsítással látható; ${cm(ORBIT.v)} cm/(km/s).</p>`,
    cam: { target: [STATIONS.escape - 0.8, 1.4, -2.4], az: -8, el: 52, dist: 42 }, lit: 'escape', scene: 'escape', look: {},
    fig: 'Vízszintes indítás 2 földsugárnyi távolságból',
  },
];

// ---------- click a scene: what it breaks into ----------
export const PLATES = {
  whirl: { text: `Vegyük fel a sebességvektorokat a kör két olyan pontjában, amelyek között ${f(deg(M.DPHI), 0)}° a szögkülönbség, és rajzoljuk fel őket közös kezdőpontból. A változás, Δ<i>v</i> = <i>v</i><sub>f</sub> − <i>v</i><sub>0</sub> (piros), a kör középpontja felé mutat. Ha csökkentjük a két pillanat közötti időt, Δ<i>v</i>/Δ<i>t</i> a határértékben pontosan <i>v</i>²/<i>r</i>, és mindig a középpont felé irányul.`,
    facts: () => { const dt = M.DPHI * M.BALL.r / M.V1; return [['Δv = 2v sin(Δθ/2)', `${f(M.deltaV(M.V1, M.DPHI))} m/s`], ['Δt', `${f(dt, 3)} s`], ['Δv / Δt', `${f(M.avgAccel(M.V1, M.BALL.r, M.DPHI))} m/s²`], ['v²/r (Δt → 0)', `${f(M.ac(M.V1, M.BALL.r))} m/s²`]]; } },
  double: { text: `A labdák pontszerűvé válnak, és megjelenik a szabadtest-ábrájuk. Függőlegesen az asztal nyomóereje kiegyenlíti a súlyerőt. Oldalirányban csak a fonálerő hat, tehát ez az eredő erő (piros), a rögzítési pont felé mutat.`,
    facts: () => [['F<sub>N</sub> = mg', `${f(M.BALL.m * M.G)} N, mindkét esetben`], [`T, ${f(M.V1, 1)} m/s-nál`, `${f(M.tension(M.V1))} N`], [`T, ${f(M.V2, 1)} m/s-nál`, `${f(M.tension(M.V2))} N`], ['arány', `(${f(M.V2 / M.V1, 0)})² = ${f(M.tension(M.V2) / M.tension(M.V1), 0)}`]] },
  flatcar: { text: `Az autó pontszerűvé válik: a súlyerő és a nyomóerő kiegyenlíti egymást; a középpont felé mutató tapadási súrlódás az eredő erő. A szaggatott vonal azt mutatja, merre haladna az autó, ha megszűnne a súrlódás, például jégen: az érintő irányában egyenesen tovább.`,
    facts: () => [['f<sub>s</sub> = mv²/r', `${f(M.CAR.f)} N`], ['μ<sub>s</sub> F<sub>N</sub> (határérték)', `${f(M.CAR.fmax)} N`], ['a<sub>c</sub> = v²/r', `${f(M.CAR.v ** 2 / M.CAR.r)} m/s²`], ['v<sub>max</sub> = √(μ<sub>s</sub> g r)', `${f(M.CAR.vmax)} m/s`]] },
  cone: { text: `A fonálerő függőleges komponense a labdát a súlyerővel szemben tartja, vízszintes komponense pedig a kör középpontja felé mutat. A vízszintes komponens az egész eredő erő (piros).`,
    facts: () => [['T', `${f(M.CONE.T)} N`], ['T cos θ = mg', `${f(M.CONE.Ty)} N`], ['T sin θ = mv²/r', `${f(M.CONE.Tx)} N`], ['tan θ = v²/(rg)', `${f(Math.tan(M.CONE.th), 3)}`]] },
  loop: { text: `Szabadtest-ábrák a hurok tetején és alján. Alul a pálya felfelé nyom, és a súlyerővel is szembe kell hatnia: az erő ${f(Nb / M.LOOP.W, 1)}-szerese a súlyerőnek. Felül a pálya nyomóereje és a gravitáció is lefelé, a középpont felé mutat; együtt adják az <i>mv</i>²/<i>r</i> centripetális eredőt.`,
    facts: () => [['alul: F<sub>N</sub>', `${f(Nb / 1000)} kN, ${f(vb)} m/s-nál`], ['felül: F<sub>N</sub>', `${f(Nt / 1000)} kN, ${f(M.LOOP.vTop)} m/s-nál`], ['súlyerő, mg', `${f(M.LOOP.W / 1000)} kN`], ['v<sub>min</sub> = √(gr)', `${f(M.LOOP.vmin)} m/s`]] },
  bank: { text: `A nyomóerő függőleges komponense pontosan kiegyenlíti a súlyerőt, vízszintes komponense pedig a középpont felé mutat. Ez a vízszintes komponens az eredő erő (piros). A megfelelő sebesség mellett nincs szükség súrlódásra.`,
    facts: () => [['F<sub>N</sub> = mg / cos θ', `${f(M.BANK.N)} N`], ['F<sub>N</sub> cos θ = mg', `${f(M.BANK.Ny)} N`], ['F<sub>N</sub> sin θ = mv²/r', `${f(M.BANK.Nx)} N`], ['megfelelő sebesség', `${f(M.BANK.v)} m/s`]] },
  disc: { text: `Ugyanannyi idő alatt mindkét test egy radiánt fordul el. A külső körív kétszer olyan hosszú, mert <i>s</i> = <i>r</i>θ. Azonos idő alatt kétszeres út: kétszeres sebesség.`,
    facts: () => [['Δθ', '1 rad = 57,3°'], ['s₁ = r₁ × 1 rad', `${f(M.DISC.r1)} m`], ['s₂ = r₂ × 1 rad', `${f(M.DISC.r2)} m`], ['1 radián megtételéhez szükséges idő', `${f(1 / M.DISC.w)} s`]] },
  gravity: { text: `A két vonzóerő Newton harmadik törvénye szerinti erőpárt alkot: nagyságuk egyenlő, irányuk ellentétes, noha az egyik gömb tömege kétszeres. Gyorsulásuk (piros nyilak, <i>a</i> = <i>F</i>/<i>m</i>) nem egyenlő: a könnyebb gömb gyorsulása kétszer akkora.`,
    facts: s => { const r = M.sep(s.clock), F = M.gravF(M.SPHERES.m1, M.SPHERES.m2, r); return [['r', `${f(r)} m`], ['F<sub>12</sub> = F<sub>21</sub>', `${f(F * 1e6, 1)} μN`], ['a₁ (1000 kg)', `${f(F / M.SPHERES.m1 * 1e9, 1)} × 10⁻⁹ m/s²`], ['a₂ (2000 kg)', `${f(F / M.SPHERES.m2 * 1e9, 1)} × 10⁻⁹ m/s²`]]; } },
  orbit: { text: `Az ívek azt mutatják, mekkora utat tesz meg a két műhold ugyanannyi, egyórás idő alatt. A belső műhold ${f(deg(3600 * M.orbitV(r1) / r1), 0)}°-ot tesz meg, a külső mindössze ${f(deg(3600 * M.orbitV(r2) / r2), 0)}°-ot. A korong pontjaival ellentétben a műholdak szögsebessége nem azonos: a távolabbi minden szempontból lassabban mozog.`,
    facts: () => [['T₁², T₂² ÷ r³', `${(M.orbitT(r1) ** 2 / r1 ** 3).toExponential(3).replace('.', ',')} s²/m³, mindkét pályán`], ['4π² / GM', `${(4 * Math.PI ** 2 / M.GM).toExponential(3).replace('.', ',')} s²/m³`], ['T₂ / T₁', `${f(M.orbitT(r2) / M.orbitT(r1))} = 2√2`], ['v₂ / v₁', `${f(M.orbitV(r2) / M.orbitV(r1), 3)} = 1/√2`]] },
  kepler: { text: `A műhold a földközel- és a földtávolpontban. Mindkét helyen <i>v</i> ⟂ <i>r</i>, tehát <i>L</i> = <i>mvr</i>. Háromszoros távolságban harmadakkora a sebesség. Az egyórás körcikkek területe egyenlő: a Föld közelében rövid és széles, távolabb hosszú és keskeny körcikk látható.`,
    facts: () => [['r<sub>p</sub> v<sub>p</sub>', `${f(M.ELL.rp * M.ELL.vp / 1e10, 3)} × 10¹⁰ m²/s`], ['r<sub>a</sub> v<sub>a</sub>', `${f(M.ELL.ra * M.ELL.va / 1e10, 3)} × 10¹⁰ m²/s`], ['egy óra alatt súrolt terület (RK4)', `${f(M.swept(0, M.SWEEP) / 1e12, 1)} × 10¹² m²`], ['T = 2π√(a³/GM)', `${f(M.ELL.T / 3600)} h`]] },
  orbitE: { text: `A gravitációs erő (piros) a sebességgel párhuzamos és arra merőleges komponensre bontható. Csak a <i>v</i>-vel párhuzamos komponens végez munkát: a műhold a Föld felé közeledve gyorsul, távolodva lassul. A földközel- és földtávolpontban ez a komponens nulla, a sebesség pedig szélsőértéket vesz fel.`,
    facts: s => { const p = M.ELL.track.at(s.clock * M.ORBIT_TIME), K = 0.5 * M.SAT_M * p.v ** 2, U = M.Ugrav(p.r); return [['r', `${f(p.r / RE)} R<sub>E</sub>`], ['K = ½mv²', `${f(K / 1e9)} GJ`], ['U = −GMm/r', `${f(U / 1e9)} GJ`], ['E = K + U', `${f((K + U) / 1e9)} GJ`]]; } },
  well: { text: `A piros egyenes az <i>U</i>(<i>R</i>) + <i>mgh</i> függvényt mutatja: a talajszinti görbe érintője, amelynek meredeksége <i>mg</i>. Kis <i>h</i> esetén megfelelő közelítés; nagyobb magasságban a pontos görbe ellaposodik, ahogy <i>g</i> csökken, és nem éri el a nullát, míg az egyenes egy földsugárnyi magasságban keresztezi a nullát.`,
    facts: s => { const r = M.wellR(s.clock); return [['r', `${f(r / RE)} R<sub>E</sub>`], ['U = −GMm/r', `${f(M.Ugrav(r) / 1e9)} GJ`], ['F = GMm/r²', `${f(M.GM * M.SAT_M / r ** 2 / 1000)} kN`], ['U(R) + mgh', `${f((M.Ugrav(RE) + M.SAT_M * M.EARTH.g * (r - RE)) / 1e9)} GJ`]]; } },
  escape: { text: `A négy indítási sebesség összehasonlítása ugyanarról a pontról, vízszintes irányban. A teljes energia <i>E</i> előjele dönt: nulla alatti energiánál a test kötött pályán marad és visszatér; nulla energiánál éppen megszökik, távol a sebessége nullához tart; nulla fölött marad annyi sebessége, hogy elhagyja a Földet.`,
    facts: () => M.LAUNCH.list.map(o => [`${o.name}: ${f(o.v0 / 1000)} km/s`, `E ${Math.abs(o.E) < 1 ? '0' : f(o.E * M.SAT_M / 1e9, 1)} GJ`]) },
};
