// Chapter 6, page by page (after the AP Physics 1 organizer, Unit 7). Text and charts on the
// left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS, P_SCALE, PAPER, TQ_ARC } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const deg = r => (r / M.DEG).toFixed(0);

// ---------- small SVG charts for the left page, with live cursors ----------
const W = 420, P = { l: 44, r: 14, t: 16, b: 30 };
export const CURSORS = {};       // key → (x, y) → [cx, cy]
export const LIVE = {};          // key → (t) → path d, for a series that is redrawn every frame
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], cursors = [], label, h = 170, ylabels, xlabels }) {
  const H = h;
  const sx = x => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy = y => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b);
  for (const c of cursors) CURSORS[c] = (x, y) => [sx(x), sy(y)];
  const toD = pts => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('');
  for (const s of series) if (s.live) { LIVE[s.live] = t => toD(s.fn(t)); s.pts = s.fn(0); }
  const paths = series.map(s => `<path class="${s.cls || 'curve'}"${s.live ? ` data-live="${s.live}"` : ''} d="${toD(s.pts)}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  const zero = y0 < 0 && y1 > 0 ? `<line class="zero" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/>` : '';
  const [yt, yb] = ylabels || [y1, y0], [xl, xr] = xlabels || [x0, x1];
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${zero}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${yt}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${yb}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${xl}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${xr}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursors.map(c => `<circle class="cursor" r="4.5" cx="-20" cy="-20" data-cursor="${c}"/>`).join('')}
  </svg>`;
}
const sample = (fn, a, b, n = 120) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });
const T2 = 2 * M.T0;

const at = (k, dx = 0, dy = 0.35) => [STATIONS[k] + dx, dy, 0];

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Oscilaciones", sub: "de ida y vuelta, y otra vez",
    body: `
      <p class="lede">Una <b>oscilación</b> es un movimiento de vaivén alrededor de una posición de <b>equilibrio</b>. Es <b>movimiento armónico simple</b> (MAS) cuando una <b>fuerza restauradora</b> lo jala de regreso hacia el equilibrio en proporción a su desplazamiento. Entonces el periodo nunca cambia.</p>
      <table class="data">
        <tr><td>amplitud <i>A</i>: la mayor distancia al equilibrio</td><td>${f(M.A)} m</td></tr>
        <tr><td>periodo <i>T</i>: tiempo de un ciclo completo</td><td>${f(M.T0, 3)} s</td></tr>
        <tr><td>frecuencia ${tex.inline(String.raw`f = \frac{1}{T}`)}: ciclos por segundo</td><td>${f(M.F0, 3)} Hz</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: 1, xlabels: ['0', '2T'], y0: -M.A, y1: M.A, ylabels: ['+A', '−A'], xlabel: 'time', ylabel: "posición x", cursors: ['x0'], label: "Posición contra tiempo: una cosenoidal", h: 140,
        series: [{ pts: sample(u => M.spring(u * T2).x, 0, 1) }], marks: [[0.5, M.A, 'T', -3, 16]] })}</div>
      <p class="hintline">Los contornos son imágenes estroboscópicas a intervalos iguales: se amontonan en los extremos, donde el bloque es lento. Haz clic en el bloque para ver v y a.</p>`,
    cam: { target: at('spring', -0.25, 0.3), az: -20, el: 20, dist: 7.6 }, lit: 'spring', scene: 'spring', look: {},
    fig: "Un bloque en un resorte, piso sin fricción",
  },
  {
    kicker: '6.1', title: "Ley de Hooke", sub: "la fuerza restauradora",
    body: `
      <p class="lede">Estira o comprime un resorte y este empuja de regreso, en proporción a qué tanto se movió su extremo:</p>
      <div class="eq">${tex(String.raw`F_s = -k\Delta x`)}</div>
      <p><i>k</i> = ${M.K} N/m es la <b>constante del resorte</b>, su rigidez. El signo menos: la fuerza siempre apunta <b>en sentido opuesto</b> al desplazamiento. El peso y la fuerza normal se cancelan, así que <i>F</i><sub>s</sub> es la fuerza neta y ${tex.inline(String.raw`a = -\frac{k}{m}x`)} (roja).</p>
      <table class="data">
        <tr><th>dónde</th><th>fuerza, acel.</th><th>rapidez</th></tr>
        <tr><td>${tex.inline(String.raw`x = \pm A`)}</td><td>${f(M.FMAX, 1)} N, ${f(M.AMAX, 1)} m/s²: máx.</td><td>0</td></tr>
        <tr><td>${tex.inline(String.raw`x = 0`)}</td><td>0</td><td>${f(M.VMAX, 1)} m/s: máx.</td></tr>
      </table>
      <div class="charts">${chart({ x0: -M.A, x1: M.A, y0: -M.FMAX, y1: M.FMAX, xlabel: "desplazamiento x (m)", ylabel: "F (N)", cursors: ["Fx"], label: "Fuerza del resorte contra desplazamiento: una recta de pendiente −k", h: 130,
        series: [{ pts: [[-M.A, M.FMAX], [M.A, -M.FMAX]], tag: [0.12, -2.4, "pendiente −k"] }] })}</div>
      <p class="hintline">Haz clic en el bloque para ver su diagrama de cuerpo libre.</p>`,
    cam: { target: at('hooke', -0.2, 0.3), az: -16, el: 14, dist: 7.8 }, lit: 'hooke', scene: 'hooke', look: {},
    fig: "La fuerza siempre apunta hacia x = 0",
  },
  {
    kicker: '6.2', title: "x, v y a", sub: "un coseno y sus pendientes",
    body: `
      <p class="lede">Una tira de papel se desliza bajo el bloque, así que el bloque dibuja su propia posición contra el tiempo: un coseno.</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`x = A\cos 2\pi ft`)}</td><td>±<i>A</i> en los extremos</td></tr>
        <tr><td>${tex.inline(String.raw`v = -2\pi fA\sin 2\pi ft`)}</td><td>máx. ${f(M.VMAX)} m/s en <i>x</i> = 0</td></tr>
        <tr><td>${tex.inline(String.raw`a = -4\pi^2 f^2 A\cos 2\pi ft`)}</td><td>máx. ${f(M.AMAX)} m/s² en ±<i>A</i></td></tr>
      </table>
      <p>Cada gráfica es la pendiente de la de arriba: cos → −sen → −cos. Y <i>a</i> es <i>x</i> invertida y escalada.</p>
      <div class="charts">
        ${chart({ x0: 0, x1: 1, xlabels: ['', ''], y0: -1, y1: 1, ylabels: ['+A', '−A'], xlabel: '', ylabel: 'x', cursors: ['tx'], label: "Posición: coseno", h: 78, series: [{ pts: sample(u => Math.cos(2 * Math.PI * 2 * u), 0, 1) }] })}
        ${chart({ x0: 0, x1: 1, xlabels: ['', ''], y0: -1, y1: 1, ylabels: ['+max', '−max'], xlabel: '', ylabel: 'v', cursors: ['tv'], label: "Velocidad: seno negativo", h: 78, series: [{ pts: sample(u => -Math.sin(2 * Math.PI * 2 * u), 0, 1) }] })}
        ${chart({ x0: 0, x1: 1, xlabels: ['0', '2T'], y0: -1, y1: 1, ylabels: ['+max', '−max'], xlabel: 'time', ylabel: 'a', cursors: ['ta'], label: "Aceleración: coseno negativo", h: 88, series: [{ pts: sample(u => -Math.cos(2 * Math.PI * 2 * u), 0, 1) }] })}
      </div>
      <p class="hintline">Haz clic en la traza para ver su pendiente en la pluma: la velocidad.</p>`,
    cam: { target: [STATIONS.trace - 0.1, 0, 1.45], az: -10, el: 52, dist: 11 }, lit: 'trace', scene: 'trace', look: {},
    fig: "El bloque traza x contra t",
  },
  {
    kicker: '6.3', title: "Energía", sub: "se intercambia, nunca se pierde",
    body: `
      <p class="lede">Sin fricción, el total se mantiene. Solo pasa del movimiento del bloque al resorte y viceversa:</p>
      <div class="eq">${tex(String.raw`\tfrac12 kA^2 = \tfrac12 mv^2 + \tfrac12 kx^2`)}</div>
      <p>En ±<i>A</i> toda está en el resorte, ${tex.inline(String.raw`\tfrac12 kA^2 = ${f(M.E)}\ \text{J}`)}. En <i>x</i> = 0 toda es cinética, así que ${tex.inline(String.raw`\tfrac12 mv_\text{max}^2 = \tfrac12 kA^2`)} y ${tex.inline(String.raw`v_\text{max} = \sqrt{\frac{k}{m}}\cdot A = ${f(M.VMAX)}\ \text{m/s}`)}. Las partes son iguales en ${tex.inline(String.raw`x = \frac{A\sqrt2}{2} = ${f(M.X_HALF, 3)}\ \text{m}`)}, no a la mitad.</p>
      <div class="charts">${chart({ x0: -M.A, x1: M.A, y0: 0, y1: M.E, xlabel: "posición x (m)", ylabel: "energía (J)", cursors: ['U', 'K'], label: "Energía cinética y del resorte contra la posición", h: 140,
        series: [{ pts: sample(x => 0.5 * M.K * x * x, -M.A, M.A), tag: [0.27, 0.32, 'U'] }, { pts: sample(x => M.E - 0.5 * M.K * x * x, -M.A, M.A), tag: [-0.06, 1.72, 'K'] }],
        marks: [[M.X_HALF, M.E / 2, "K = U", 8, 4]] })}</div>
      <p>La energía del resorte es el trabajo hecho al estirarlo: el triángulo bajo <i>F</i> = <i>kx</i>, ${tex.inline(String.raw`\tfrac12(kx)x`)}.</p>
      <p class="hintline">Haz clic para separar la parte cinética de la pila.</p>`,
    cam: { target: at('energy', 0.95, 0.6), az: -10, el: 14, dist: 12 }, lit: 'energy', scene: 'energy', look: {},
    fig: "Energía cinética y energía del resorte",
  },
  {
    kicker: '6.4', title: "Un resorte colgante", sub: "la gravedad mueve el centro, no el ritmo",
    body: `
      <p class="lede">Cuelga el mismo bloque del mismo resorte. Se estira hasta que el resorte sostiene su peso, <i>kd</i> = <i>mg</i>:</p>
      <div class="eq">${tex(String.raw`d = \frac{mg}{k} = ${f(M.D, 3)}\ \text{m}`)}</div>
      <p>Ese es el nuevo equilibrio. Mide <i>y</i> desde ahí y la gravedad desaparece: <i>k</i>(<i>d</i> − <i>y</i>) − <i>mg</i> = −<i>ky</i>. Otra vez la ley de Hooke, así que oscila con el mismo periodo que sobre el piso, ${f(M.T0, 3)} s.</p>
      <table class="data">
        <tr><th>dónde</th><th>resorte</th><th>peso</th><th>neta (roja)</th></tr>
        <tr><td>arriba</td><td>${f(M.K * (M.D - M.HANG.A))} N</td><td>${f(M.WEIGHT)} N</td><td>${f(M.K * M.HANG.A)} N ↓</td></tr>
        <tr><td>equilibrio</td><td>${f(M.WEIGHT)} N</td><td>${f(M.WEIGHT)} N</td><td>0</td></tr>
        <tr><td>abajo</td><td>${f(M.K * (M.D + M.HANG.A))} N</td><td>${f(M.WEIGHT)} N</td><td>${f(M.K * M.HANG.A)} N ↑</td></tr>
      </table>
      <p class="hintline">Haz clic en el bloque para ver su diagrama de cuerpo libre.</p>`,
    cam: { target: at('hang', 0.1, 1.9), az: -14, el: 6, dist: 9 }, lit: 'hang', scene: 'hang', look: {},
    fig: "El bloque en un resorte vertical",
  },
  {
    kicker: '6.5', title: "El péndulo", sub: "MAS, si la oscilación es pequeña",
    body: `
      <p class="lede">La cuerda tira a lo largo de sí misma, así que solo la gravedad regresa la masa por su arco:</p>
      <div class="eq">${tex(String.raw`F = -mg\sin\theta`)}</div>
      <p>No es exactamente proporcional a θ. Pero por debajo de unos 10°, sen θ ≈ θ (en radianes), así que <i>F</i> ≈ −<i>mg</i>θ y es MAS con</p>
      <div class="eq">${tex(String.raw`T = 2\pi\sqrt{\frac{L}{g}} = ${f(M.P_T, 3)}\ \text{s}`)}</div>
      <p>En ±${deg(M.PEND.th0)}° el periodo real es solo ${f(100 * (M.periodExact(M.PEND.L, M.PEND.th0) / M.P_T - 1), 2)}% más largo. Abajo no hay fuerza restauradora y la masa va más rápido: ${tex.inline(String.raw`\tfrac12 mv^2 = mg\Delta y`)} da ${f(M.vmaxPendulum(M.PEND.L, M.PEND.th0), 3)} m/s.</p>
      <div class="charts">${chart({ x0: 0, x1: 60, y0: 0, y1: 1.05, ylabels: ['mg', '0'], xlabel: "ángulo θ (°)", ylabel: "fuerza restauradora", cursors: ['th'], label: "mg sen theta contra mg theta", h: 120,
        series: [{ pts: sample(d => Math.sin(d * M.DEG), 0, 60), tag: [46, Math.sin(46 * M.DEG) - 0.24, "mg sen θ"] }, { cls: 'trend', pts: sample(d => d * M.DEG, 0, 60), tag: [40, 40 * M.DEG + 0.04, 'mgθ'] }, { cls: 'grid', pts: [[10, 0], [10, 1.05]] }],
        marks: [[10, Math.sin(10 * M.DEG), '10°', 6, 16]] })}</div>
      <p class="hintline">Flechas: ${(P_SCALE * 100).toFixed(0)} cm por newton. Haz clic en la masa para descomponer su peso.</p>`,
    cam: { target: at('pendulum', 0, 2.05), az: -12, el: 5, dist: 9.5 }, lit: 'pendulum', scene: 'pendulum', look: {},
    fig: `Un péndulo de ${M.PEND.L.toFixed(1)} m, ±${deg(M.PEND.th0)}°`,
  },
  {
    kicker: '6.6', title: "El doble del periodo", sub: "cuidado con la raíz cuadrada",
    body: `
      <p class="lede">El periodo es proporcional a la <i>raíz cuadrada</i> de <i>m</i>, ${tex.inline(String.raw`\frac{1}{k}`)} o <i>L</i>. Para duplicarlo, cuadruplica esas cantidades.</p>
      <table class="data cols">
        <tr><th>masa en un resorte</th><th>péndulo</th></tr>
        <tr><td>${tex.inline(String.raw`T = 2\pi\sqrt{\frac{m}{k}}`)}</td><td>${tex.inline(String.raw`T = 2\pi\sqrt{\frac{L}{g}}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`2T`)}: ${tex.inline(String.raw`4m`)} o ${tex.inline(String.raw`\tfrac14 k`)}</td><td>${tex.inline(String.raw`2T`)}: ${tex.inline(String.raw`4L`)}</td></tr>
        <tr><td>${f(M.periodSpring(M.DOUBLE.m, M.K))} s → ${f(M.periodSpring(M.DOUBLE.m4, M.K))} s</td><td>${f(M.periodPendulum(M.DOUBLE.L))} s → ${f(M.periodPendulum(M.DOUBLE.L4))} s</td></tr>
      </table>
      <p><b>Con números.</b> 8 kg en 2 N/m: ${tex.inline(String.raw`T = 2\pi\sqrt{\frac{8}{2}} = 4\pi\ \text{s}`)}. Para 8π s, ${tex.inline(String.raw`8\pi = 2\pi\sqrt{\frac{m}{2}}`)} da <i>m</i> = 32 kg: cuatro veces.</p>
      <p><b>Con proporciones.</b> ${tex.inline(String.raw`T \propto \sqrt{m}`)}, así que ${tex.inline(String.raw`2T \propto \sqrt{\underline{\;?\;}\,m}`)}: ¿la raíz cuadrada de qué es 2? Cuatro. Con <i>k</i> en el denominador, ${tex.inline(String.raw`2 = \sqrt{\frac{1}{x}}`)} da ¼. Escala solo lo que cambias; 2π y ½ se quedan igual.</p>
      <div class="charts">${chart({ x0: 0, x1: 4, y0: 0, y1: 3.5, xlabel: "masa en el resorte de 16 N/m (kg)", ylabel: "periodo (s)", label: "Periodo contra masa: una raíz cuadrada", h: 120,
        series: [{ pts: sample(m => M.periodSpring(m, M.K), 0, 4) }], marks: [[1, M.periodSpring(1, M.K), "m: 1.57 s", 6, 14], [4, M.periodSpring(4, M.K), "4m: 3.14 s", -64, 16]] })}</div>
      <p class="hintline">Haz clic en cualquier par para contar sus ciclos.</p>`,
    cam: { target: at('double', -0.45, 1.6), az: -12, el: 10, dist: 16.5 }, lit: 'springs4', scene: 'double', look: {},
    fig: "4× la masa, 4× la longitud: 2× el periodo",
  },
  {
    kicker: '6.7', title: "Lo que no influye", sub: "la amplitud y la masa de un péndulo",
    body: `
      <p class="lede">La amplitud <b>no</b> cambia el periodo. No aparece en ninguna de las fórmulas.</p>
      <p>El bloque lejano empieza el doble de lejos. El doble de fuerza, el doble de aceleración, el doble de distancia en el mismo tiempo: los dos siguen en fase.</p>
      <p>Tampoco la <b>masa</b> de un péndulo: <i>ma</i> = −<i>mg</i> sen θ, y la <i>m</i> se cancela, como en la caída libre. La masa de ${f(M.IGNORE.m2, 0)} kg lleva el mismo ritmo que la de ${f(M.IGNORE.m1, 0)} kg.</p>
      <table class="data">
        <tr><th>cambio</th><th>periodo</th></tr>
        <tr><td>masa en un resorte <i>m</i></td><td>${tex.inline(String.raw`T \propto \sqrt{m}`)}</td></tr>
        <tr><td>constante del resorte <i>k</i></td><td>${tex.inline(String.raw`T \propto \frac{1}{\sqrt{k}}`)}</td></tr>
        <tr><td>longitud del péndulo <i>L</i></td><td>${tex.inline(String.raw`T \propto \sqrt{L}`)}</td></tr>
        <tr><td>masa del péndulo</td><td>no cambia</td></tr>
        <tr><td>amplitud (pequeña, en un péndulo)</td><td>no cambia</td></tr>
      </table>`,
    cam: { target: at('ignore', -0.6, 1.2), az: -12, el: 11, dist: 13.5 }, lit: 'amp', scene: 'ignore', look: {},
    fig: "Dos amplitudes, dos masas, un periodo para cada una",
  },

  {
    kicker: "6.8 · AP Physics C", title: "La ecuación del MAS", sub: "por qué la respuesta es un coseno",
    body: `
      <p class="lede">Pon la ley de Hooke en ${tex.inline(String.raw`\sum F = ma`)} y obtienes una ecuación para <i>x</i>(<i>t</i>):</p>
      <div class="eq">${tex(String.raw`\frac{d^2x}{dt^2} = -\frac{k}{m}\,x`)}</div>
      <p>Prueba <i>x</i> = <i>A</i> cos(ω<i>t</i> + φ): derivada dos veces, es −<i>A</i>ω² cos(ω<i>t</i> + φ) = −ω²<i>x</i>. Funciona para cualquier <i>A</i> y φ si ${tex.inline(String.raw`\omega = \sqrt{\frac{k}{m}} = ${f(M.W, 1)}\ \text{rad/s}`)}. <i>A</i> y φ salen del inicio, <i>x</i><sub>0</sub> = <i>A</i> cos φ y <i>v</i><sub>0</sub> = −<i>A</i>ω sen φ:</p>
      <div class="eq">${tex(String.raw`A = \sqrt{x_0^2 + \left(\frac{v_0}{\omega}\right)^2} \quad \tan\varphi = -\frac{v_0}{\omega x_0}`)}</div>
      <table class="data">
        <tr><th>inicio</th><th><i>x</i><sub>0</sub>, <i>v</i><sub>0</sub></th><th><i>A</i></th><th>φ</th></tr>
        ${M.STARTS.map((st, i) => `<tr><td>${i ? 'pushed' : "suéltalo"}</td><td>${f(st.x0)} m, ${f(st.v0, 1)} m/s</td><td>${f(st.A)} m</td><td>${f(st.phi / M.DEG, 1)}°</td></tr>`).join('')}
      </table>
      <div class="charts">${chart({ x0: 0, x1: 1, xlabels: ['0', '2T'], y0: -0.55, y1: 0.55, ylabels: ["0.5 m", '−0.5'], xlabel: 'time', ylabel: 'x', cursors: ['st0', 'st1'], label: "Posición contra tiempo para los dos inicios: mismo periodo, distinta amplitud y fase", h: 112,
        series: [{ cls: 'trend', pts: sample(u => M.start(0, u * T2).x, 0, 1, 160) }, { pts: sample(u => M.start(1, u * T2).x, 0, 1, 160) }] })}</div>
      <p class="hintline">Línea punteada: se suelta. Línea continua: se empuja. Haz clic en cualquier bloque.</p>`,
    cam: { target: at('ode', 0.05, 0.45), az: -8, el: 16, dist: 16.5 }, lit: 'starts', scene: 'ode', look: {},
    fig: "Una ecuación, dos inicios",
  },
  {
    kicker: "6.9 · AP Physics C", title: "Péndulos físicos", sub: "un cuerpo rígido en un pivote",
    body: `
      <p class="lede">El peso de un cuerpo rígido actúa en su centro de masa, a una distancia <i>d</i> debajo del pivote, y lo hace girar de regreso:</p>
      <div class="eq">${tex(String.raw`\tau = -mgd\sin\theta \approx -mgd\,\theta`)}</div>
      <p><i>I</i>α = τ da ${tex.inline(String.raw`\frac{d^2\theta}{dt^2} = -\frac{mgd}{I}\,\theta`)}: MAS, con ${tex.inline(String.raw`\omega = \sqrt{\frac{mgd}{I}}`)} y</p>
      <div class="eq">${tex(String.raw`T = 2\pi\sqrt{\frac{I}{mgd}}`)}</div>
      <p><i>I</i> es respecto al pivote: <i>I</i> = <i>I</i><sub>cm</sub> + <i>md</i>² (ejes paralelos).</p>
      <table class="data">
        <tr><th></th><th><i>I</i></th><th><i>d</i></th><th><i>T</i></th></tr>
        <tr><td>masa, cuerda <i>L</i></td><td>${tex.inline(String.raw`mL^2`)}</td><td><i>L</i></td><td>${tex.inline(String.raw`2\pi\sqrt{\frac{L}{g}} = ${f(M.periodPendulum(M.ROD.L))}\ \text{s}`)}</td></tr>
        <tr><td>varilla <i>L</i>, por su extremo</td><td>${tex.inline(String.raw`\tfrac13 mL^2`)}</td><td>${tex.inline(String.raw`\frac{L}{2}`)}</td><td>${tex.inline(String.raw`2\pi\sqrt{\frac{2L}{3g}} = ${f(M.ROD.T)}\ \text{s}`)}</td></tr>
        <tr><td>aro en un clavo</td><td>${tex.inline(String.raw`2mR^2`)}</td><td><i>R</i></td><td>${tex.inline(String.raw`2\pi\sqrt{\frac{2R}{g}} = ${f(M.HOOP.T)}\ \text{s}`)}</td></tr>
      </table>
      <div class="charts">${chart({ x0: -5, x1: 0, xlabels: ["hace 5 s", 'now'], y0: -9, y1: 9, ylabels: ['+8°', '−8°'], xlabel: 'time', ylabel: 'θ', cursors: ['rodNow', 'strNow'], label: "Ángulo contra tiempo para la varilla y un péndulo simple de la misma longitud: la varilla tiene el periodo más corto", h: 104,
        series: [{ cls: 'trend', live: 'strTh', fn: t => sample(u => M.pendulum(t + u, M.ROD.L, M.ROD.th0).th / M.DEG, -5, 0, 160) }, { live: 'rodTh', fn: t => sample(u => M.physical(M.ROD, t + u).th / M.DEG, -5, 0, 160) }] })}</div>
      <p class="hintline">Línea continua: la varilla. Línea punteada: la cuerda. Haz clic en la varilla.</p>`,
    cam: { target: at('physical', 0.1, 2.1), az: -8, el: 6, dist: 11.5 }, lit: 'rod', scene: 'physical', look: {},
    fig: "Una cuerda, una varilla y un aro, cada uno en un pivote",
  },
  {
    kicker: "6.10 · AP Physics C", title: "El péndulo de torsión", sub: "una torsión y otra de regreso",
    body: `
      <p class="lede">Cuelga un disco de un alambre y hazlo girar. El alambre se tuerce de regreso en proporción al ángulo, la ley de Hooke para el giro:</p>
      <div class="eq">${tex(String.raw`\tau = -\kappa\theta \quad\Rightarrow\quad T = 2\pi\sqrt{\frac{I}{\kappa}}`)}</div>
      <p>ya que <i>I</i>α = −κθ es la ecuación del resorte con <i>m</i> → <i>I</i> y <i>k</i> → κ, la <b>constante de torsión</b> del alambre, ${M.TORS.kappa} N·m/rad. El disco de ${f(M.TORS.M, 1)} kg y radio ${f(M.TORS.R)} m tiene ${tex.inline(String.raw`I = \tfrac12 MR^2 = ${f(M.TORS.I, 3)}\ \text{kg}\cdot\text{m}^2`)}, así que <i>T</i> = ${f(M.TORS.T, 2)} s.</p>
      <p>Esta vez no hay aproximación de ángulo pequeño: el torque es proporcional a θ sin importar cuánto se tuerza el alambre (dentro de su límite). A ${(M.TORS.th0 / M.DEG).toFixed(0)}° o a 5°, el periodo es el mismo.</p>
      <div class="charts">${chart({ x0: -60, x1: 60, y0: -0.3, y1: 0.3, ylabels: ["0.3 N·m", '−0.3'], xlabels: ['−60°', '60°'], xlabel: "torsión θ", ylabel: 'τ', cursors: ['tq'], label: "Torque contra ángulo de torsión: una recta de pendiente menos kappa", h: 120,
        series: [{ pts: [[-60, M.TORS.kappa * 60 * M.DEG], [60, -M.TORS.kappa * 60 * M.DEG]], tag: [12, -0.08, "pendiente −κ"] }] })}</div>
      <p class="hintline">Haz clic en el disco para ver el torque del alambre sobre él.</p>`,
    cam: { target: at('torsion', 0.1, 1.9), az: -14, el: 22, dist: 5.9 }, lit: 'disc', scene: 'torsion', look: {},
    fig: "Un disco que gira torciendo un alambre",
  },
  {
    kicker: '6.11', title: "Osciladores de todos los días", sub: "un auto, un columpio",
    body: `
      <p class="lede">Todo lo que tenga una fuerza restauradora que crece con el desplazamiento oscila.</p>
      <p><b>Un auto sobre sus resortes.</b> ${M.CAR.m} kg sobre cuatro resortes, ${(M.CAR.k / 1000).toFixed(0)} kN/m en conjunto. Se hunde ${f(100 * M.CAR.d, 1)} cm bajo su peso; si lo empujas hacia abajo, rebota con ${tex.inline(String.raw`T = 2\pi\sqrt{\frac{m}{k}} = ${f(M.CAR.T)}\ \text{s}`)}. (Los amortiguadores reales lo frenan en un ciclo o dos; aquí están apagados.)</p>
      <p><b>Un columpio.</b> Un niño en un columpio de ${f(M.SWING.L, 1)} m es un péndulo: ${tex.inline(String.raw`T = 2\pi\sqrt{\frac{L}{g}} = ${f(M.SWING.T)}\ \text{s}`)}, con empujes pequeños o grandes, niño ligero o pesado. Por eso empujas al ritmo.</p>
      <table class="data cols">
        <tr><th>masa en un resorte</th><th>péndulo</th></tr>
        <tr><td>restauradora ${tex.inline(String.raw`-kx`)}</td><td>restauradora ${tex.inline(String.raw`-mg\sin\theta`)}</td></tr>
        <tr><td>siempre MAS</td><td>MAS para θ pequeño</td></tr>
        <tr><td>${tex.inline(String.raw`\tfrac12 kA^2 = \tfrac12 mv_\text{max}^2`)}</td><td>${tex.inline(String.raw`mg\Delta y = \tfrac12 mv_\text{max}^2`)}</td></tr>
      </table>`,
    cam: { target: at('life', -1.4, 1.4), az: -12, el: 8, dist: 19.5 }, lit: 'car', scene: 'life', look: {},
    fig: "Un auto que rebota, un niño en un columpio",
  },
];

// ---------- click a scene: what it breaks into ----------
const phase = t => { const s = M.spring(t); return Math.abs(s.x) > 0.97 * M.A ? "en un extremo: detenido, fuerza y aceleración máximas" : Math.abs(s.x) < 0.03 * M.A ? "en el equilibrio: máxima rapidez, sin fuerza" : s.x * s.v < 0 ? "yendo hacia el centro: acelera" : "alejándose del centro: frena"; };
export const PLATES = {
  spring: { text: `Velocidad (negro) y aceleración (rojo) sobre la fuerza restauradora. La aceleración siempre apunta hacia el centro, igual que la fuerza. La velocidad apunta hacia donde va el bloque. Cuando va hacia adentro, coinciden y el bloque acelera; cuando va hacia afuera, no coinciden y se frena.`,
    facts: s => { const r = M.spring(s.t); return [["posición x", `${f(r.x)} m`], ["velocidad v", `${f(r.v)} m/s`], ["aceleración a", `${f(r.a)} m/s²`], ['now', phase(s.t)]]; } },
  hooke: { text: `El bloque se reduce a un punto: su diagrama de cuerpo libre. El peso y la fuerza normal se cancelan. La fuerza del resorte es la única que queda, así que es la fuerza neta, y siempre apunta de regreso hacia x = 0.`,
    facts: s => { const r = M.spring(s.t); return [["desplazamiento x", `${f(r.x)} m`], ["F<sub>s</sub> = −kx", `${f(r.F)} N`], ["a = F<sub>s</sub>/m", `${f(r.a)} m/s²`], ["peso, normal", `${f(M.WEIGHT)} N cada una, se cancelan`]]; } },
  trace: { text: `La línea roja es la tangente a la traza en la pluma. El papel avanza ${PAPER} m cada segundo, así que lo que se mueve la pluma de lado por segundo, la pendiente, es la velocidad del bloque. Es más inclinada cuando la pluma cruza el centro y plana en los extremos.`,
    facts: s => { const r = M.spring(s.t); return [['x', `${f(r.x)} m`], ["pendiente = v", `${f(r.v)} m/s`], ['a', `${f(r.a)} m/s²`], ['t', `${f(s.t % M.T0)} s de ${f(M.T0, 3)} s`]]; } },
  energy: { text: `La pila se separa en sus dos partes. Sus alturas cambian en cada instante, pero juntas siempre llegan a la línea punteada: ½kA².`,
    facts: s => { const r = M.spring(s.t); return [["cinética ½mv²", `${f(r.KE)} J`], ["resorte ½kx²", `${f(r.U)} J`], ['total', `${f(r.KE + r.U)} J`], ['x', `${f(r.x)} m`]]; } },
  hang: { text: `El diagrama de cuerpo libre. El resorte siempre jala hacia arriba (aquí siempre está estirado); el peso jala hacia abajo. Su diferencia, la fuerza neta en rojo, es −ky: cero en el equilibrio y máxima arriba y abajo.`,
    facts: s => { const r = M.hang(s.t); return [["y desde el equilibrio", `${f(r.y)} m`], ["resorte k(d − y)", `${f(r.Fs)} N hacia arriba`], ["peso mg", `${f(M.WEIGHT)} N hacia abajo`], ["neta = −ky", `${f(r.net)} N`]]; } },
  pendulum: { text: `El peso se sustituye por sus dos componentes (gris): a lo largo de la cuerda y a lo largo del arco. A lo largo de la cuerda, la tensión supera a mg cos θ, y además curva la trayectoria en un círculo. A lo largo del arco, mg sin θ es la fuerza restauradora: apunta de regreso hacia el punto más bajo.`,
    facts: s => { const p = M.pendulum(s.t); return [["ángulo θ", `${f(p.th / M.DEG, 1)}°`], ["mg sen θ (restauradora)", `${f(Math.abs(p.restoring), 3)} N`], ["mg cos θ", `${f(p.along, 3)} N`], ["tensión T", `${f(p.tension, 3)} N`], ['speed', `${f(Math.abs(p.v), 3)} m/s`]]; } },
  springs4: { text: `El bloque de 4.0 kg tiene cuatro veces la masa en el mismo resorte de 16 N/m. Cada vez que completa un ciclo, el bloque de 1.0 kg completa dos.`,
    facts: s => [["1.0 kg: T", `${f(M.periodSpring(1, M.K), 3)} s`], ["4.0 kg: T", `${f(M.periodSpring(4, M.K), 3)} s`], ["ciclos hasta ahora", `${f(s.t / M.periodSpring(1, M.K), 1)} and ${f(s.t / M.periodSpring(4, M.K), 1)}`]] },
  pend4: { text: `El péndulo largo tiene cuatro veces la longitud del corto. Oscila una vez por cada dos oscilaciones del corto.`,
    facts: s => [[`${f(M.DOUBLE.L)} m: T`, `${f(M.periodPendulum(M.DOUBLE.L), 3)} s`], [`${f(M.DOUBLE.L4, 1)} m: T`, `${f(M.periodPendulum(M.DOUBLE.L4), 3)} s`], ["oscilaciones hasta ahora", `${f(s.t / M.periodPendulum(M.DOUBLE.L), 1)} and ${f(s.t / M.periodPendulum(M.DOUBLE.L4), 1)}`]] },
  amp: { text: `Mismo bloque, mismo resorte, uno estirado el doble de lejos. En cada instante el más alejado tiene el doble de desplazamiento, el doble de fuerza y el doble de rapidez, así que llegan juntos a los extremos y al centro.`,
    facts: s => [["pequeña: x", `${f(M.spring(s.t, M.IGNORE.A1).x)} m`], ["grande: x", `${f(M.spring(s.t, M.IGNORE.A2).x)} m`], ['ratio', "2, siempre"], ["ambos: T", `${f(M.T0, 3)} s`]] },
  bobs: { text: `Cuatro veces la masa significa cuatro veces la fuerza restauradora y cuatro veces la inercia que hay que mover. Se cancelan, y las lentejas oscilan juntas.`,
    facts: s => [["1 kg: mg sen θ", `${f(Math.abs(M.pendulum(s.t, M.IGNORE.L, M.IGNORE.th0, 1).restoring), 3)} N`], ["4 kg: mg sen θ", `${f(Math.abs(M.pendulum(s.t, M.IGNORE.L, M.IGNORE.th0, 4).restoring), 3)} N`], ["ambos: T", `${f(M.periodPendulum(M.IGNORE.L), 3)} s`]] },

  starts: { text: `Cada bloque es la sombra de un punto rojo que gira en un círculo de radio A con ω = √(k/m). Ambos puntos giran al mismo ritmo; empiezan en ángulos φ distintos en círculos de distinto tamaño. El punto del bloque empujado empieza 53° adelantado, así que su bloque ya va hacia adentro.`,
    facts: s => [0, 1].map(i => { const r = M.start(i, s.t), st = M.STARTS[i]; return [i ? 'pushed' : "suéltalo", `x ${f(r.x)} m, A ${f(st.A)} m, φ ${f(st.phi / M.DEG, 0)}°`]; }).concat([["ω, ambos", `${f(M.W, 1)} rad/s`], ["T, ambos", `${f(M.T0, 3)} s`]]) },
  string: { text: `Un péndulo simple es un péndulo físico con toda su masa en un punto: I = mL² y d = L, así que 2π√(I/mgd) = 2π√(L/g).`,
    facts: s => { const p = M.pendulum(s.t, M.ROD.L, M.ROD.th0); return [['angle', `${f(p.th / M.DEG, 1)}°`], ["I = mL²", `${f(M.ROD.m * M.ROD.L ** 2, 2)} kg·m²`], ['d', `${f(M.ROD.L, 2)} m`], ['T', `${f(M.periodPendulum(M.ROD.L), 3)} s`]]; } },
  rod: { text: `El peso actúa en el centro de masa, a d = L/2 por debajo del pivote. Su componente perpendicular a la varilla (rojo) tiene brazo de palanca d, así que τ = −mgd sin θ. La marca roja en 2L/3 es el centro de oscilación: una lenteja en una cuerda de esa longitud oscila al compás de la varilla.`,
    facts: s => { const r = M.physical(M.ROD, s.t); return [['angle', `${f(r.th / M.DEG, 1)}°`], ["τ = −mgd sen θ", `${f(r.torque, 3)} N·m`], ["I = ⅓mL²", `${f(M.ROD.I, 3)} kg·m²`], ["α = τ/I", `${f(r.torque / M.ROD.I, 3)} rad/s²`], ['T', `${f(M.ROD.T, 3)} s`]]; } },
  hoop: { text: `Toda la masa de un aro está a R de su centro, así que I_cm = mR². El clavo también está a R del centro, así que el teorema de los ejes paralelos suma otro mR²: I = 2mR². Con d = R, T = 2π√(2R/g), un péndulo simple tan largo como el aro es de ancho.`,
    facts: s => { const h = M.physical(M.HOOP, s.t); return [['angle', `${f(h.th / M.DEG, 1)}°`], ["I = 2mR²", `${f(M.HOOP.I, 3)} kg·m²`], ["d = R", `${f(M.HOOP.d)} m`], ['τ', `${f(h.torque, 3)} N·m`], ['T', `${f(M.HOOP.T, 3)} s`]]; } },
  disc: { text: `La flecha roja es el momento de torsión del alambre sobre el disco: siempre de regreso hacia θ = 0, y mayor cuanto más se tuerce (${TQ_ARC} rad de arco por N·m). En θ = 0 no hay ninguno, y el disco gira más rápido.`,
    facts: s => { const r = M.torsion(s.t); return [["torsión θ", `${f(r.th / M.DEG, 1)}°`], ["τ = −κθ", `${f(r.torque, 3)} N·m`], ["α = τ/I", `${f(r.alpha, 2)} rad/s²`], ["rapidez angular", `${f(Math.abs(r.om), 2)} rad/s`], ['T', `${f(M.TORS.T, 3)} s`]]; } },
  car: { text: `El cuerpo sube y baja sobre los cuatro resortes como una masa en un solo resorte con su rigidez combinada. Su aceleración (rojo) apunta de regreso hacia la altura de reposo, y es máxima arriba y abajo de cada rebote.`,
    facts: s => { const r = M.shm(M.CAR.A, Math.sqrt(M.CAR.k / M.CAR.m), s.t); return [["altura desde el reposo", `${f(100 * r.x, 1)} cm`], ['acceleration', `${f(r.a)} m/s²`], ['period', `${f(M.CAR.T, 3)} s`], ['frequency', `${f(1 / M.CAR.T, 2)} Hz`]]; } },
  swing: { text: `Un columpio es un péndulo cuya longitud va desde la rama hasta el centro de masa del niño. Su periodo depende solo de esa longitud y de g.`,
    facts: s => { const p = M.pendulum(s.t, M.SWING.L, M.SWING.th0, M.SWING.m); return [['angle', `${f(p.th / M.DEG, 1)}°`], ['speed', `${f(Math.abs(p.v))} m/s`], ['period', `${f(M.SWING.T, 2)} s`], ["fuerza restauradora", `${f(Math.abs(p.restoring), 1)} N`]]; } },
};
