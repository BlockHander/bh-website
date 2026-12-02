// Chapter 8, page by page (AP Physics 1, Unit 8: fluids). Text and charts on the left page; on the
// right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { STATIONS, SC, PY6, PY7 } from './world.js';
import { COLOR } from '../engine/colors.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const kPa = (p, n = 1) => `${f(p / 1000, n)} kPa`;

// ---------- small SVG charts for the left page, with live cursors ----------
const W = 420, P = { l: 44, r: 14, t: 16, b: 30 };
export const CURSORS = {};       // key → (x, y) → [cx, cy]
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], cursors = [], label, h = 170, ylabels, xlabels }) {
  const H = h;
  const sx = x => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy = y => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b);
  for (const c of cursors) CURSORS[c] = (x, y) => [sx(x), sy(y)];
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  const [yt, yb] = ylabels || [y1, y0], [xl, xr] = xlabels || [x0, x1];
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${yt}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${yb}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${xl}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${xr}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursors.map(c => `<circle class="cursor" r="4.5" cx="-20" cy="-20" data-cursor="${c}"/>`).join('')}
  </svg>`;
}
const sample = (fn, a, b, n = 120) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });

// Bernoulli's energy per volume at the three points, as stacked bars
function bernBars() {
  const H = 150, top = 85, sy = v => P.t + (1 - v / top) * (H - P.t - P.b), bw = 60;
  const cols = M.BERN.pts.map((p, k) => {
    const x = P.l + 40 + k * 120; let y0 = 0, out = '';
    for (const [val, fill] of [[p.P, COLOR.grid], [p.K / 1000 * 1000, COLOR.blueLo], [p.U, COLOR.mid]]) {
      const v = val / 1000; if (v > 0.01) out += `<rect x="${x}" y="${sy(y0 + v)}" width="${bw}" height="${sy(y0) - sy(y0 + v)}" fill="${fill}" stroke="${COLOR.mid}" stroke-width=".8"/>`; y0 += v;
    }
    return out + `<text class="lab" x="${x + bw / 2}" y="${H - 9}" text-anchor="middle">punto ${k + 1}</text>`;
  }).join('');
  const tot = sy(M.BERN.E / 1000);
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Energía por volumen en tres puntos: las partes de presión, cinética y potencial siempre suman el mismo total">
    <line class="grid" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/>${cols}
    <line class="trend" x1="${P.l}" x2="${W - P.r}" y1="${tot}" y2="${tot}"/><text class="lab" x="${W - P.r}" y="${tot - 6}" text-anchor="end">total ${f(M.BERN.E / 1000, 0)} kPa</text>
    <text class="ax" x="${P.l - 6}" y="${sy(top) + 4}" text-anchor="end">${top}</text><text class="ax" x="${P.l - 6}" y="${sy(0) + 4}" text-anchor="end">0</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">kPa = kJ/m³: P (claro) + ½ρv² (azul) + ρgy (gris)</text>
  </svg>`;
}

const at = (k, dx = 0, dy = 0.5, dz = 0) => [STATIONS[k] + dx, dy, dz];
const Bp = M.BERN.pts;

export const PAGES = [
  {
    kicker: "Capítulo 8", title: "Fluidos", sub: 'density',
    body: `
      <p class="lede">Un <b>fluido</b> es todo lo que fluye: un líquido o un gas. Sus moléculas no están fijas en su lugar, así que toma la forma de su recipiente. Lo describimos con su <b>densidad</b>, la masa por unidad de volumen:</p>
      <div class="eq">${tex(String.raw`\rho = \frac{m}{V}`)}</div>
      <p>Estos cinco cubos miden 10 cm por lado, 1.0 L cada uno: el mismo volumen, pero masas muy distintas, desde ${f(M.MATERIALS[0].mass)} kg de corcho hasta ${f(M.MATERIALS[4].mass)} kg de hierro. En una gráfica de masa contra volumen, cada material es una recta cuya pendiente es su densidad.</p>
      <p>La densidad es del material, no del objeto: si cortas un cubo por la mitad, <i>m</i> y <i>V</i> se reducen a la mitad. Un <b>fluido ideal</b> es incompresible (su densidad nunca cambia) y fluye sin fricción. El agua se le parece mucho.</p>
      <div class="charts">${chart({ x0: 0, x1: 1, y0: 0, y1: 3, xlabel: "volumen (L)", ylabel: "masa (kg): pendiente = ρ", label: "Masa contra volumen para cinco materiales: rectas cuya pendiente es la densidad", h: 150,
        series: M.MATERIALS.map(m => ({ pts: [[0, 0], [Math.min(1, 3 / m.mass), Math.min(m.mass, 3)]], tag: { cork: [0.78, 0.24, 'cork'], ice: [0.62, 0.95, "hielo, agua"], water: null, al: [0.66, 1.8, 'aluminium'], iron: [0.4, 2.3, 'iron'] }[m.key] })) })}</div>
      <p class="hintline">Haz clic en los cubos para cortar cada uno en ocho.</p>`,
    cam: { target: at('density', 0, 0.06), az: -14, el: 16, dist: 3.4 }, lit: 'blocks', scene: 'density', look: {},
    fig: "Cinco cubos de 1 litro",
  },
  {
    kicker: '8.1', title: "Presión", sub: "fuerza distribuida sobre un área",
    body: `
      <p class="lede">La <b>presión</b> es la fuerza que empuja perpendicularmente sobre una superficie, por unidad de área:</p>
      <div class="eq">${tex(String.raw`P = \frac{F_\perp}{A}`)}</div>
      <p>Es un escalar y se mide en pascales: 1 Pa = 1 N/m². La misma persona de ${M.PERSON.m} kg (${f(M.PERSON.W, 0)} N) se para dos veces sobre la nieve:</p>
      <table class="data">
        <tr><th></th><th>área</th><th>presión</th></tr>
        <tr><td>zapatos</td><td>${f(M.SHOE.A, 3)} m²</td><td>${kPa(M.P_SHOE)}</td></tr>
        <tr><td>raquetas de nieve</td><td>${f(M.SNOWSHOE.A, 2)} m²</td><td>${kPa(M.P_SNOW, 2)}</td></tr>
      </table>
      <p>Ocho veces el área, un octavo de la presión, así que la nieve aguanta. Un clavo funciona al revés: si empujas su cabeza de 1 cm² con ${M.NAIL.F} N, su punta de 0.5 mm² presiona la madera con ${f(M.NAIL.F / M.NAIL.tip / 1e6, 0)} MPa.</p>
      <div class="charts">${chart({ x0: 0, x1: 0.5, y0: 0, y1: 30, xlabel: "área de contacto (m²)", ylabel: "P = W/A (kPa)", label: "Presión contra área de contacto para el mismo peso: P disminuye como 1/A", h: 118,
        series: [{ pts: sample(A => Math.min(M.PERSON.W / A / 1000, 30), 0.0229, 0.5) }], marks: [[M.SHOE.A, M.P_SHOE / 1000, 'shoes'], [M.SNOWSHOE.A, M.P_SNOW / 1000, 'snowshoes', -40, -10]] })}</div>
      <p class="hintline">Flechas: el empuje sobre la nieve, una por cada 125 cm², ${f(SC.shoeP * 1e5, 1)} cm por kPa. Haz clic para levantar a las personas.</p>`,
    cam: { target: at('pressure', 0, 0.9), az: -18, el: 12, dist: 10.5 }, lit: 'feet', scene: 'pressure', look: {},
    fig: "El mismo peso, más área",
  },
  {
    kicker: '8.2', title: "Presión y profundidad", sub: "el peso del agua que hay encima",
    body: `
      <p class="lede">Bajo el agua, la presión viene del peso del agua que está encima. Una columna de altura <i>h</i> y área <i>A</i> pesa ρ<i>Ah g</i>, así que suma ρ<i>gh</i> a la presión en la parte superior:</p>
      <div class="eq">${tex(String.raw`P = P_0 + \rho g h`)}</div>
      <p><i>P</i><sub>0</sub> = ${kPa(M.P0)} es la atmósfera que presiona la superficie. <i>P</i> es la presión <b>absoluta</b>; ρ<i>gh</i> sola es la presión <b>manométrica</b>, la parte por encima de la atmosférica. Cada ${f(M.P0 / (M.RHO * M.G), 1)} m de agua suman aproximadamente una atmósfera más: a 10 m el buzo siente ${kPa(M.pAt(10), 0)}.</p>
      <p>A una misma profundidad, la presión es igual en todas direcciones, sin importar la forma del agua alrededor.</p>
      <div class="charts">${chart({ x0: 0, x1: 12, y0: 0, y1: 240, xlabel: "profundidad h (m)", ylabel: "presión (kPa)", cursors: ['depth', 'gauge'], label: "Presión absoluta y manométrica contra profundidad: rectas paralelas", h: 150,
        series: [{ pts: [[0, M.P0 / 1000], [12, M.pAt(12) / 1000]], tag: [7.4, M.pAt(7.4) / 1000 + 4, 'absolute'] }, { cls: 'trend', pts: [[0, 0], [12, M.gauge(12) / 1000]], tag: [8.6, M.gauge(8.6) / 1000 - 32, "manométrica ρgh"] }] })}</div>
      <p class="hintline">Flechas ${f(SC.lakeP * 1e5, 1)} cm por kPa. Haz clic en el buzo para ver la columna de agua que tiene encima.</p>`,
    cam: { target: at('depth', 0.2, 6.4), az: -12, el: 6, dist: 44 }, lit: 'diver', scene: 'depth', look: {},
    fig: "Un buzo, de 1 m a 10 m de profundidad",
  },
  {
    kicker: '8.3', title: "Principio de Pascal", sub: "un empujón que se siente en todas partes",
    body: `
      <p class="lede">Si empujas un líquido encerrado en un recipiente, la presión adicional llega a todas sus partes y a todas las paredes, sin disminuir. Es el <b>principio de Pascal</b>.</p>
      <p>Un empuje de ${M.PASCAL.F1} N sobre el pistón pequeño agrega ${tex.inline(String.raw`\Delta P = \frac{F_1}{A_1}`)} = ${kPa(M.PASCAL.dP, 2)} en todas partes. Bajo el pistón grande, con ${f(M.PASCAL.A2 / M.PASCAL.A1, 0)} veces el área, el mismo Δ<i>P</i> da ${f(M.PASCAL.F2, 0)} N, suficiente para sostener ${f(M.PASCAL.load, 1)} kg:</p>
      <div class="eq">${tex(String.raw`\frac{F_1}{A_1} = \frac{F_2}{A_2}`)}</div>
      <p>Nada es gratis. El agua no se puede comprimir, así que el volumen que baja a la izquierda sube a la derecha: <i>A</i><sub>1</sub><i>d</i><sub>1</sub> = <i>A</i><sub>2</sub><i>d</i><sub>2</sub>. El pistón grande se mueve ${f(M.PASCAL.A2 / M.PASCAL.A1, 0)} veces menos, así que el trabajo de entrada es igual al de salida, <i>F</i><sub>1</sub><i>d</i><sub>1</sub> = <i>F</i><sub>2</sub><i>d</i><sub>2</sub>.</p>
      <table class="data">
        <tr><th></th><th>área</th><th>fuerza</th><th>se mueve</th></tr>
        <tr><td>pistón pequeño</td><td>${f(M.PASCAL.A1 * 1e4, 0)} cm²</td><td>${M.PASCAL.F1} N</td><td>${f(M.PASCAL.stroke * 100, 0)} cm</td></tr>
        <tr><td>pistón grande</td><td>${f(M.PASCAL.A2 * 1e4, 0)} cm²</td><td>${f(M.PASCAL.F2, 0)} N</td><td>${f(M.PASCAL.stroke * 100 * M.PASCAL.A1 / M.PASCAL.A2, 0)} cm</td></tr>
      </table>
      <p class="hintline">Cada flecha pequeña es Δ<i>P</i> sobre una zona de ${f(M.PASCAL.A1 * 1e4, 0)} cm²: una bajo el pistón pequeño, dieciséis bajo el grande. Haz clic para ver Δ<i>P</i> en todas las paredes.</p>`,
    cam: { target: at('pascal', -0.15, 0.8), az: -18, el: 14, dist: 7.2 }, lit: 'pascal', scene: 'pascal', look: {},
    fig: "La misma ΔP, dieciséis veces el área",
  },
  {
    kicker: '8.4', title: "Flotación", sub: "Principio de Arquímedes",
    body: `
      <p class="lede">El agua empuja sobre cada cara de un objeto sumergido, y empuja más fuerte cuanto más abajo. Los empujes laterales se cancelan; el empuje hacia arriba en la base supera al empuje hacia abajo en la cara superior. La diferencia es la <b>fuerza de flotación</b>.</p>
      <p>Para un cubo de lado <i>s</i>: (<i>P</i><sub>base</sub> − <i>P</i><sub>superior</sub>)<i>s</i>² = ρ<i>gs</i>·<i>s</i>² = ρ<i>Vg</i>, el peso del agua que desaloja:</p>
      <div class="eq">${tex(String.raw`F_b = \rho_\text{fluid} V_\text{displaced}\, g`)}</div>
      <p>Crece conforme el cubo entra, y luego se queda en ${f(M.BUOY.Fb, 0)} N sin importar la profundidad. La cuerda sostiene el resto, el <b>peso aparente</b> <i>T</i> = <i>W</i> − <i>F</i><sub>b</sub> = ${f(M.BUOY.W - M.BUOY.Fb, 0)} N en lugar de ${f(M.BUOY.W, 0)} N.</p>
      <div class="charts">${chart({ x0: -0.35, x1: 0.75, y0: 0, y1: 900, xlabel: "profundidad de la cara inferior (m)", ylabel: "fuerza (N)", cursors: ['fb', 'T'], label: "Fuerza de flotación y tensión de la cuerda contra la profundidad del cubo", h: 140, xlabels: ['−0.35', '0.75'],
        series: [{ pts: sample(d => M.buoy(M.BUOY.L0 - d).Fb, -0.35, 0.75), tag: [0.45, M.BUOY.Fb + 10, 'F_b'] }, { pts: sample(d => M.buoy(M.BUOY.L0 - d).T, -0.35, 0.75), tag: [0.45, M.BUOY.W - M.BUOY.Fb + 10, "T = W − F_b"] }, { cls: 'trend', pts: [[-0.35, M.BUOY.W], [0.75, M.BUOY.W]], tag: [0.6, M.BUOY.W + 10, 'W'] }] })}</div>
      <p class="hintline">Presión manométrica, ${f(SC.buoyP * 1e5, 1)} cm por kPa; fuerzas ${f(SC.buoyF * 1000, 1)} mm por N. Haz clic para ver el empuje total de cada cara.</p>`,
    cam: { target: at('buoy', 0, 0.95), az: -20, el: 8, dist: 6.8 }, lit: 'cube', scene: 'buoy', look: {},
    fig: `Un cubo de aluminio de ${f(M.BUOY.s * 100, 0)} cm en una cuerda`,
  },
  {
    kicker: '8.5', title: "Flota o se hunde", sub: "compara las densidades",
    body: `
      <p class="lede">Si un objeto es menos denso que el agua, se hunde solo hasta que el agua que desplaza pesa lo mismo que él: ρ<sub>fluido</sub><i>V</i><sub>sumergido</sub><i>g</i> = ρ<sub>obj</sub><i>Vg</i>, así que</p>
      <div class="eq">${tex(String.raw`\frac{V_\text{under}}{V} = \frac{\rho_\text{obj}}{\rho_\text{fluid}}`)}</div>
      <table class="data">
        <tr><th></th><th>ρ (kg/m³)</th><th>resultado</th></tr>
        <tr><td>bloque de madera</td><td>${M.WOOD.rho}</td><td>flota, ${f(100 * M.WOOD.draft / M.WOOD.s, 0)}% sumergido</td></tr>
        <tr><td>hielo</td><td>${M.ICE.rho}</td><td>flota, ${f(100 * M.ICE.draft / M.ICE.s, 1)}% sumergido</td></tr>
        <tr><td>esfera de acero</td><td>${M.BALL.rho}</td><td>se hunde</td></tr>
        <tr><td>barco de acero, promedio</td><td>${f(M.SHIP.avg, 0)}</td><td>flota, ${f(M.SHIP.draft * 100, 1)} cm de profundidad</td></tr>
      </table>
      <p>Un iceberg en agua de mar está ${f(100 * M.fractionUnder(917, M.RHO_SEA), 0)}% sumergido. La <i>F</i><sub>b</sub> = ${f(M.BALL.Fb, 0)} N de la esfera no alcanza a igualar sus ${f(M.BALL.W, 0)} N; el piso empuja hacia arriba el resto. El barco es acero con forma para contener aire.</p>
      <div class="charts">${chart({ x0: 0, x1: 1.5, y0: 0, y1: 1.15, xlabel: "ρ_objeto / ρ_agua", ylabel: "fracción sumergida", label: "Fracción sumergida contra razón de densidades: igual a ella, hasta 1, donde las cosas se hunden", h: 104, ylabels: ['', '0'],
        series: [{ pts: [[0, 0], [1, 1], [1.5, 1]], tag: [1.02, 1.0, "se hunde →"] }], marks: [[M.SHIP.avg / 1000, M.SHIP.avg / 1000, 'ship'], [0.6, 0.6, 'wood'], [0.917, 0.917, 'ice', -26, -8]] })}</div>
      <p class="hintline">Fuerzas ${f(SC.floatF * 1000, 1)} mm por N. Haz clic para sacar el agua desplazada.</p>`,
    cam: { target: at('float', 0.15, 0.55), az: -10, el: 9, dist: 12.5 }, lit: 'float', scene: 'float', look: {},
    fig: "Madera, hielo, una bola de acero, un barco de acero",
  },
  {
    kicker: '8.6', title: "Continuidad", sub: "lo que entra es lo que sale",
    body: `
      <p class="lede">El agua no se puede comprimir y el tubo no tiene fugas, así que cada segundo pasa el mismo volumen por cada sección transversal. Eso es el <b>gasto volumétrico</b>, <i>Q</i> = <i>Av</i>:</p>
      <div class="eq">${tex(String.raw`A_1 v_1 = A_2 v_2`)}</div>
      <p>El tubo se estrecha a la mitad del radio, un cuarto del área, así que el agua se acelera cuatro veces: de ${f(M.FLOW.v1, 1)} m/s a ${f(M.FLOW.v2, 1)} m/s. <i>Q</i> = ${f(M.FLOW.Q * 1000, 0)} L/s en todas partes.</p>
      <p>Sigue la rebanada oscura de agua: en la parte ancha es corta y gruesa; en la parte angosta el mismo volumen es largo y delgado. Un dedo sobre una manguera hace lo mismo.</p>
      <div class="charts">${chart({ x0: 0, x1: 0.3, y0: 0, y1: 3, xlabel: "área de la sección transversal A (m²)", ylabel: "rapidez v = Q/A (m/s)", cursors: ['flow'], label: "Rapidez contra área de la sección transversal: v disminuye como 1/A", h: 150,
        series: [{ pts: sample(A => Math.min(M.FLOW.Q / A, 3), M.FLOW.Q / 3, 0.3) }], marks: [[M.FLOW.A1, M.FLOW.v1, 'A₁', -6, -10], [M.FLOW.A2, M.FLOW.v2, 'A₂']] })}</div>
      <p class="hintline">Velocidad ${f(SC.flowV * 100, 0)} cm por m/s. Haz clic en el tubo para sacar sus dos secciones transversales.</p>`,
    cam: { target: at('continuity', 0, PY6 + 0.1), az: -12, el: 14, dist: 14 }, lit: 'pipe', scene: 'continuity', look: {},
    fig: "La cuarta parte del área, cuatro veces la rapidez",
  },
  {
    kicker: '8.7', title: "Bernoulli", sub: "conservación de la energía en un fluido",
    body: `
      <p class="lede">Sigue un poco de agua a lo largo del tubo. Donde se acelera, algo tiene que empujarla hacia adelante: la presión detrás debe ser mayor que la de adelante. Así que <b>flujo rápido significa presión baja</b>.</p>
      <p>La energía por volumen se conserva a lo largo del flujo (fluido ideal, flujo estacionario):</p>
      <div class="eq">${tex(String.raw`P + \tfrac12\rho v^2 + \rho g y = \text{constant}`)}</div>
      <table class="data">
        <tr><th></th><th><i>v</i></th><th><i>y</i></th><th><i>P</i> (manométrica)</th></tr>
        ${Bp.map((p, k) => `<tr><td>${k + 1} ${["ancho, abajo", "angosto, abajo", "ancho, alto"][k]}</td><td>${f(p.v, 1)} m/s</td><td>${f(p.y, 1)} m</td><td>${kPa(p.P)}</td></tr>`).join('')}
      </table>
      <div class="charts">${bernBars()}</div>
      <p class="hintline">Mitad de velocidad. Presión ${f(SC.bernP * 1e5, 1)} cm por kPa. Haz clic para poner las barras junto al tubo.</p>`,
    cam: { target: at('bernoulli', 0.8, PY7 + 0.6), az: -12, el: 10, dist: 24.5 }, lit: 'bernoulli', scene: 'bernoulli', look: {},
    fig: "Rápido donde es angosto, lento donde es alto",
  },
  {
    kicker: '8.8', title: "Ley de Torricelli", sub: "un chorro desde un orificio",
    body: `
      <p class="lede">El agua sale por un orificio a una profundidad <i>h</i> bajo la superficie. Aplica Bernoulli desde la superficie abierta (atmosférica, casi en reposo) hasta el chorro (atmosférico otra vez): los términos de presión se cancelan y queda ρ<i>gh</i> = ½ρ<i>v</i>², así que</p>
      <div class="eq">${tex(String.raw`v = \sqrt{2gh}`)}</div>
      <p>La misma rapidez que una gota en caída libre a través de <i>h</i>. Aquí <i>h</i> empieza en ${f(M.TANK.h0, 1)} m, así que <i>v</i> = ${f(M.torricelli(M.TANK.h0))} m/s. Conforme el tanque se vacía, <i>h</i> y <i>v</i> disminuyen juntas.</p>
      <p>Una vez fuera, cada gota es un proyectil: <i>v</i> horizontal, cayendo ${f(M.TANK.yh, 2)} m en ${f(M.jetFlight, 3)} s. Su alcance es ${tex.inline(String.raw`vt = 2\sqrt{h\,y_\text{hole}}`)}, ${f(M.jetRange(M.TANK.h0))} m cuando está lleno.</p>
      <div class="charts">${chart({ x0: 0, x1: 1.2, y0: 0, y1: 5, xlabel: "altura del agua sobre el orificio h (m)", ylabel: "rapidez del chorro v (m/s)", cursors: ['tank'], label: "Rapidez del chorro contra altura del agua: la raíz cuadrada de 2gh", h: 150,
        series: [{ pts: sample(h => M.torricelli(h), 0, 1.2) }] })}</div>
      <p class="hintline">Velocidad ${f(SC.jetV * 100, 0)} cm por m/s. Haz clic en el tanque para descomponer la velocidad de una gota.</p>`,
    cam: { target: at('torricelli', -0.05, 1.15), az: -14, el: 10, dist: 10 }, lit: 'tank', scene: 'torricelli', look: {},
    fig: "Un tanque que se vacía por un orificio",
  },
];

// ---------- click a scene: what it breaks into ----------
const b4 = s => s.st4;
export const PLATES = {
  blocks: { text: `Cada cubo se separa en ocho cubos más pequeños. Cada pieza tiene un octavo de la masa y un octavo del volumen, así que la misma densidad. La densidad es una propiedad del material, no de cuánto tengas.`,
    facts: () => M.MATERIALS.map(m => [`${m.name}: ${f(m.mass / 8, 3)} kg / 0.125 L`, `${m.rho} kg/m³`]) },
  feet: { text: `Las personas se levantan y dejan sus zonas de contacto sobre la nieve. La fuerza total es la misma, ${f(M.PERSON.W, 0)} N, para ambas; las raquetas de nieve la reparten en ocho veces el área, así que cada zona recibe un empuje ocho veces menor.`,
    facts: () => [["peso W", `${f(M.PERSON.W, 0)} N`], ["zapatos: W / A", `${f(M.PERSON.W, 0)} / ${f(M.SHOE.A, 3)} = ${kPa(M.P_SHOE)}`], ["raquetas de nieve: W / A", `${f(M.PERSON.W, 0)} / ${f(M.SNOWSHOE.A, 2)} = ${kPa(M.P_SNOW, 2)}`], ['ratio', `${f(M.P_SHOE / M.P_SNOW, 0)}×`]] },
  diver: { text: `La columna más oscura es el agua justo arriba del buzo, de 1 m² de sección. Su peso, repartido en ese 1 m², es la presión manométrica ρgh. Suma la atmósfera encima y tienes la presión absoluta. Las flechas desde abajo son un poco más largas que desde arriba: los pies del buzo están más profundos que la cabeza.`,
    facts: s => { const d = M.diveDepth(s.clock); return [["profundidad h", `${f(d, 2)} m`], ["peso de la columna ρ(1 m²)h g", `${f(M.gauge(d) / 1000, 1)} kN`], ["manométrica ρgh", kPa(M.gauge(d))], ["absoluta P₀ + ρgh", kPa(M.pAt(d))], ["en atmósferas", `${f(M.pAt(d) / M.P0, 2)} atm`]]; } },
  pascal: { text: `La presión adicional del empuje es la misma en todas las paredes y en ambos pistones. Lo que cambia es el área sobre la que actúa: dieciséis veces el área bajo el pistón grande, así que dieciséis veces la fuerza.`,
    facts: s => { const p = M.pascal(s.clock); return [["ΔP en todas partes", kPa(M.PASCAL.dP, 2)], ["F₁ = ΔP·A₁", `${M.PASCAL.F1} N`], ["F₂ = ΔP·A₂", `${f(M.PASCAL.F2, 0)} N`], ["el pistón pequeño baja d₁", `${f(p.d1 * 100, 1)} cm`], ["el pistón grande sube d₂", `${f(p.d2 * 100, 2)} cm`], ["trabajo F₁d₁ = F₂d₂", `${f(M.PASCAL.F1 * p.d1, 2)} J`]]; } },
  cube: { text: `Las flechas de cada cara se reemplazan por el empuje total de esa cara, <i>P</i>·<i>A</i> en el centro de la cara. Los cuatro lados se cancelan por pares. La base menos la cara superior es la fuerza de flotación, igual al peso del agua que el cubo desplaza.`,
    facts: s => { const b = b4(s), A = M.BUOY.s ** 2, top = M.gaugeAtY(b.yb + M.BUOY.s, b.L) * A, bot = M.gaugeAtY(b.yb, b.L) * A;
      return [["hacia arriba en la base", `${f(bot, 1)} N`], ["hacia abajo en la parte superior", `${f(top, 1)} N`], ["F_b = inferior − superior", `${f(bot - top, 1)} N`], ["ρ V_sumergido g", `${f(b.Fb, 1)} N`], ["tensión T = W − F_b", `${f(b.T, 1)} N`], ["aumento del nivel del agua", `${f((b.L - M.BUOY.L0) * 1000, 1)} mm`]]; } },
  float: { text: `Cada bloque azul es el agua que ese objeto desplaza, sacada del recipiente. Para los que flotan pesa exactamente lo que pesa el objeto. La esfera de acero desplaza todo su volumen y aun así no basta.`,
    facts: () => [["madera: W = F_b", `${f(M.WOOD.W, 0)} N`], ["hielo: W = F_b", `${f(M.ICE.W, 0)} N`], ["esfera de acero: W, F_b", `${f(M.BALL.W, 0)} N, ${f(M.BALL.Fb, 0)} N`], ["barco: W = F_b", `${f(M.SHIP.W, 0)} N (${f(M.SHIP.m, 1)} kg de acero)`]] },
  pipe: { text: `Las dos secciones transversales se deslizan hacia afuera. Cada segundo pasan ${f(M.FLOW.Q * 1000, 0)} L por ambas: por ${f(M.FLOW.A1, 3)} m² a ${f(M.FLOW.v1, 1)} m/s, y por ${f(M.FLOW.A2, 3)} m² a ${f(M.FLOW.v2, 1)} m/s.`,
    facts: s => { const A = M.PIPE1.area(s.slab6); return [['A₁v₁', `${f(M.FLOW.A1, 4)} × ${f(M.FLOW.v1, 1)} = ${f(M.FLOW.Q, 4)} m³/s`], ['A₂v₂', `${f(M.FLOW.A2, 4)} × ${f(M.FLOW.v2, 1)} = ${f(M.FLOW.Q, 4)} m³/s`], ["la rebanada oscura: A", `${f(A, 4)} m²`], ["su rapidez Q/A", `${f(M.FLOW.Q / A, 2)} m/s`]]; } },
  bernoulli: { text: `Detrás de cada punto está su energía por volumen: presión (clara), cinética ½ρv² (azul) y potencial ρgy (gris). Las partes se intercambian entre sí, pero las pilas siempre tienen la misma altura. El mismo intercambio sostiene un ala: el aire sobre su parte superior curva se mueve más rápido, así que presiona menos desde arriba que desde abajo.`,
    facts: () => Bp.map((p, k) => [`punto ${k + 1}: P + ½ρv² + ρgy`, `${f(p.P / 1000, 1)} + ${f(p.K / 1000, 1)} + ${f(p.U / 1000, 1)} = ${f((p.P + p.K + p.U) / 1000, 1)} kPa`]) },
  tank: { text: `La línea punteada es la trayectoria para la rapidez actual. La gota mostrada 0.25 s después de salir tiene la misma rapidez horizontal v con la que salió (gris, horizontal) y ha ganado g·t hacia abajo (gris, vertical).`,
    facts: s => { const h = s.h8, v = M.torricelli(h); return [['h', `${f(h)} m`], ["v = √(2gh)", `${f(v)} m/s`], ["½v² = gh", `${f(0.5 * v * v, 2)} = ${f(M.G * h, 2)} J/kg`], ["tiempo de caída", `${f(M.jetFlight, 3)} s`], ['range', `${f(M.jetRange(h))} m`]]; } },
};
