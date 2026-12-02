// The chapter, page by page: text on the left, and for the figure on the right the camera,
// the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, RAIN_V, RIV, PULLS } from './world.js';
import { tex } from '../engine/tex.js';
import { COLOR } from '../engine/colors.js';

const f = (x, n = 2) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);
const tau = M.STROBE;
const deg = r => (r * 180 / Math.PI).toFixed(1);

// ---------- small SVG charts for pages 1.7–1.10 (live parts are updated in main.js) ----------
const CW = 420, CH = 86, CP = { l: 40, r: 12, t: 9, b: 19 };
export const KR = {
  rain: { x0: 0, x1: 30, y0: 0, y1: 90 },
  map: { x0: -2, x1: 16, y0: 0, y1: 24 },
  pa: { x0: 0, x1: 5, y0: 0, y1: 6 }, pv: { x0: 0, x1: 5, y0: 0, y1: 12 }, px: { x0: 0, x1: 5, y0: 0, y1: 45 },
  cx: { x0: 0, x1: 2, y0: -3, y1: 3 }, cv: { x0: 0, x1: 2, y0: -3, y1: 9 }, ca: { x0: 0, x1: 2, y0: 0, y1: 12 },
};
export const KC = {
  sx: (x, R) => CP.l + (x - R.x0) / (R.x1 - R.x0) * (CW - CP.l - CP.r),
  sy: (y, R) => CP.t + (1 - (y - R.y0) / (R.y1 - R.y0)) * (CH - CP.t - CP.b),
};
const samples = (n, a, b, fn) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });
function kchart(R, { series, xlabel, ylabel, label, live = '', marks = [] }) {
  const sx = x => KC.sx(x, R), sy = y => KC.sy(y, R);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  const zero = R.y0 < 0 ? `<line class="zero" x1="${CP.l}" x2="${CW - CP.r}" y1="${sy(0)}" y2="${sy(0)}"/>` : '';
  const fmt = v => (v < 0 ? '−' : '') + Math.abs(v);
  return `<svg class="chart" viewBox="0 0 ${CW} ${CH}" role="img" aria-label="${label}">
    <rect class="frame" x="${CP.l}" y="${CP.t}" width="${CW - CP.l - CP.r}" height="${CH - CP.t - CP.b}"/>${zero}${live}${paths}${mk}
    <text class="ax" x="${CP.l - 6}" y="${sy(R.y1) + 4}" text-anchor="end">${fmt(R.y1)}</text><text class="ax" x="${CP.l - 6}" y="${sy(R.y0) + 4}" text-anchor="end">${fmt(R.y0)}</text>
    <text class="ax" x="${CP.l}" y="${CH - 7}">${R.x0}</text><text class="ax" x="${CW - CP.r}" y="${CH - 7}" text-anchor="end">${R.x1}</text>
    <text class="lab" x="${CP.l + 6}" y="${CP.t + 13}">${ylabel}</text><text class="ax" x="${(CP.l + CW - CP.r) / 2}" y="${CH - 7}" text-anchor="middle">${xlabel}</text>
  </svg>`;
}
// live pieces: a shaded area (filled by main.js), a red tangent, a cursor
const AREA = k => `<path data-area="${k}" style="fill:rgba(229,72,77,.18);stroke:none"/>`;
const TAN = k => `<line data-tan="${k}" style="stroke:${COLOR.red};stroke-width:1.4"/>`;
const CUR = k => `<circle class="cursor" r="4.5" data-cursor="${k}"/>`;

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Cinemática", sub: "la descripción del movimiento",
    body: `
      <p class="lede">La cinemática describe el movimiento con tres cantidades: dónde está algo, qué tan rápido se mueve y cómo cambia eso. No pregunta por qué.</p>
      <p>Todo en este capítulo sale de una pelota lanzada verticalmente hacia arriba a ${f(M.VY0)} m/s. Una vez que sale de la mano, lo único que actúa sobre ella es la gravedad, así que está en <b>caída libre</b>. Eso es cierto tanto al subir como al bajar.</p>
      <p>Sube durante ${f(M.T / 2)} s, se detiene a ${f(M.H)} m de altura y cae al suelo ${f(M.T)} s después del lanzamiento. La figura corre a la mitad de la velocidad.</p>`,
    cam: { target: [-1.0, 2.7, 0], az: 22, el: 7, dist: 21 }, lit: 'ball', look: { strobe: 1, level: 1 },
    fig: "Una pelota lanzada verticalmente hacia arriba",
  },
  {
    kicker: '1.1', title: "Posición", sub: "desplazamiento y distancia",
    body: `
      <p class="lede">La <b>posición</b> <i>y</i> es donde está la pelota, medida desde un origen. Aquí el origen es el punto de lanzamiento y hacia arriba es positivo.</p>
      <p>El <b>desplazamiento</b> Δ<i>y</i> = <i>y</i><sub>f</sub> − <i>y</i><sub>0</sub> es el cambio neto de posición. Es un vector: tiene magnitud y dirección (la flecha negra junto al eje).</p>
      <p>La <b>distancia</b> es la longitud total de la trayectoria. Es un escalar y nunca es negativa.</p>
      <table class="data">
        <tr><th></th><th>desplazamiento</th><th>distancia</th></tr>
        <tr><td>lanzamiento → punto más alto</td><td>+${f(M.H)} m</td><td>${f(M.H)} m</td></tr>
        <tr><td>lanzamiento → aterrizaje</td><td>0.00 m</td><td>${f(2 * M.H)} m</td></tr>
      </table>`,
    cam: { target: [-0.3, 2.9, 0], az: -16, el: 6, dist: 15 }, lit: 'staff', look: { disp: 1 },
    fig: "El eje de posición",
  },
  {
    kicker: '1.2', title: "Velocidad", sub: "y la rapidez, que no es lo mismo",
    body: `
      <p class="lede">La <b>velocidad</b> ${tex.inline(String.raw`v = \frac{\Delta y}{\Delta t}`)} es qué tan rápido cambia la posición, con dirección. La <b>rapidez</b> es su magnitud, sin dirección.</p>
      <p>La flecha es la velocidad. Empieza en +${f(M.VY0)} m/s, se reduce a cero en el punto más alto y luego crece apuntando hacia abajo hasta −${f(M.VY0)} m/s al aterrizar. Las rapideces al lanzar y al aterrizar son iguales; las velocidades no.</p>
      <p>La misma distinción se aplica a los promedios de todo el vuelo:</p>
      <table class="data">
        <tr><td>velocidad promedio</td><td>${tex.inline(String.raw`\Delta y/\Delta t = 0 / ${f(M.T)} = 0\ \text{m/s}`)}</td></tr>
        <tr><td>rapidez promedio</td><td>${tex.inline(String.raw`\text{distance}/\Delta t = ${f(2 * M.H)} / ${f(M.T)} = ${f(2 * M.H / M.T)}\ \text{m/s}`)}</td></tr>
      </table>`,
    cam: { target: [0.1, 3.0, 0.2], az: 24, el: 8, dist: 18 }, lit: 'vArrow', look: {},
    fig: "Velocidad",
  },
  {
    kicker: '1.3', title: "Aceleración", sub: "la razón de cambio de la velocidad",
    body: `
      <p class="lede">La <b>aceleración</b> ${tex.inline(String.raw`a = \frac{\Delta v}{\Delta t}`)}. Para esta pelota es −${f(M.G)} m/s² todo el tiempo: al subir, en el punto más alto y al bajar. La flecha roja nunca cambia.</p>
      <p>Las pelotas tenues son una fotografía estroboscópica, una cada ${f(tau, 1)} s. Al subir, los espacios se reducen en <i>g</i>τ² = ${f(M.G * tau * tau)} m cada vez. Al bajar, las imágenes caen exactamente en las mismas alturas.</p>
      <p><b>¿Acelera o frena?</b> Compara los signos. Cuando <i>v</i> y <i>a</i> tienen signos opuestos, la pelota frena (al subir). Cuando tienen el mismo signo, acelera (al bajar). Ambos son aceleración. No existe una “desaceleración” aparte.</p>
      <p class="live" id="live-sign"></p>`,
    cam: { target: [0.1, 2.75, 0], az: -6, el: 5, dist: 15.5 }, lit: 'aArrow', look: { strobe: 1 },
    fig: "Estroboscópica, cada " + tau.toFixed(1) + ' s',
  },
  {
    kicker: '1.4', title: "Gráficas de movimiento", sub: "pendientes y áreas",
    body: `
      <p class="lede">Las tres gráficas representan el mismo vuelo. La gráfica de posición está dibujada a escala: sus alturas son las alturas reales de la pelota.</p>
      <ul class="rules">
        <li>pendiente de <i>x</i>–<i>t</i> = velocidad</li>
        <li>pendiente de <i>v</i>–<i>t</i> = aceleración</li>
        <li>área bajo <i>v</i>–<i>t</i> = desplazamiento</li>
        <li>área bajo <i>a</i>–<i>t</i> = cambio de velocidad</li>
      </ul>
      <p>Una aceleración constante da una línea plana en <i>a</i>–<i>t</i>, una línea recta en <i>v</i>–<i>t</i> y una parábola en <i>x</i>–<i>t</i>. Cada gráfica tiene una “potencia” menos que la de arriba.</p>
      <p class="hintline">Haz clic en una gráfica para ver su pendiente y su área.</p>`,
    cam: { target: [-7.6, 3.0, -1.0], az: 0, el: 3, dist: 40 }, lit: 'boardX', look: { level: 1 },
    fig: "Posición, velocidad y aceleración contra el tiempo",
  },
  {
    kicker: '1.5', title: "Las ecuaciones cinemáticas", sub: "solo para aceleración constante",
    body: `
      <p class="lede">Cinco cantidades describen este movimiento: Δ<i>y</i>, <i>v</i><sub>0</sub>, <i>v</i>, <i>a</i>, <i>t</i>. Cada ecuación omite una, así que elige la que no incluya la cantidad que no conoces y que no necesitas.</p>
      <table class="data eqs">
        <tr><th>ecuación</th><th>omite</th></tr>
        <tr><td>${tex.inline(String.raw`v = v_0 + at`)}</td><td>Δ<i>y</i></td></tr>
        <tr><td>${tex.inline(String.raw`\Delta y = v_0 t + \tfrac12 at^2`)}</td><td><i>v</i></td></tr>
        <tr><td>${tex.inline(String.raw`v^2 = v_0^2 + 2a\Delta y`)}</td><td><i>t</i></td></tr>
        <tr><td>${tex.inline(String.raw`\Delta y = \tfrac12(v_0 + v)t`)}</td><td><i>a</i></td></tr>
        <tr><td>${tex.inline(String.raw`\Delta y = vt - \tfrac12 at^2`)}</td><td><i>v</i><sub>0</sub></td></tr>
      </table>
      <p>¿Qué altura alcanza? En el punto más alto <i>v</i> = 0 y no se necesita <i>t</i>: 0 = ${f(M.VY0)}² + 2(−${f(M.G)})Δ<i>y</i>, así que Δ<i>y</i> = ${f(M.H)} m.</p>`,
    cam: { target: [-3.2, 3.1, -0.4], az: 20, el: 15, dist: 34 }, lit: 'ball', look: { level: 1 },
    fig: "Un vuelo, cinco cantidades",
  },
  {
    kicker: '1.6', title: "Tiro parabólico", sub: "dos movimientos a la vez",
    body: `
      <p class="lede">Una segunda pelota se lanza al mismo tiempo con la misma rapidez vertical hacia arriba de ${f(M.VY0)} m/s, más ${f(M.VX)} m/s en sentido horizontal.</p>
      <p>Se mantiene a la misma altura que la primera pelota todo el trayecto y cae en el mismo instante. El movimiento vertical es caída libre, y la rapidez horizontal no lo cambia. Su sombra en el piso avanza en pasos iguales de ${f(M.VX * tau)} m: el movimiento horizontal es uniforme.</p>
      <table class="data cols">
        <tr><th>horizontal · uniforme</th><th>vertical · caída libre</th></tr>
        <tr><td><i>v</i><sub>x</sub> = ${f(M.VX)} m/s</td><td><i>v</i><sub>0</sub> = ${f(M.VY0)} m/s, <i>v</i> = −${f(M.VY0)} m/s</td></tr>
        <tr><td>${tex.inline(String.raw`\Delta x = v_x t = ${f(M.RANGE, 1)}\ \text{m}`)}</td><td><i>a</i> = −${f(M.G)} m/s², Δ<i>y</i> = 0</td></tr>
        <tr><td><i>t</i> = ${f(M.T)} s</td><td><i>t</i> = ${f(M.T)} s</td></tr>
      </table>
      <p>En el punto más alto solo la parte vertical <i>v</i><sub>y</sub> es cero. La pelota sigue moviéndose horizontalmente a ${f(M.VX)} m/s.</p>`,
    cam: { target: [4.6, 2.7, 0.6], az: -16, el: 13, dist: 33 }, lit: 'projV', look: { proj: 1, comp: 1 },
    fig: "La misma altura, en cada instante",
  },
  {
    kicker: '1.7', title: "Marcos de referencia", sub: "la velocidad depende de quién observa",
    body: `
      <p class="lede">Toda velocidad se mide respecto a algo. La lluvia cae a ${f(M.RAIN.vr, 1)} m/s en línea recta hacia abajo respecto al camino; desde un auto que va a ${f(M.RAIN.vc, 1)} m/s se ve inclinada, a ${f(M.vlen(M.V_RC))} m/s.</p>
      <p>Escribe <i>v</i><sub>AB</sub> para “A respecto a B” (R lluvia, C auto, G suelo). Las velocidades se encadenan, con las letras interiores iguales:</p>
      <div class="eq">${tex(String.raw`v_\text{AC} = v_\text{AB} + v_\text{BC}`)}</div>
      <p>Así, <i>v</i><sub>RC</sub> = <i>v</i><sub>RG</sub> + <i>v</i><sub>GC</sub>, sumadas punta a cola. Al intercambiar las letras la flecha se invierte: desde el auto, el camino se mueve hacia atrás, <i>v</i><sub>GC</sub> = −<i>v</i><sub>CG</sub>. Las dos partes forman un ángulo recto, así que ${tex.inline(String.raw`|v_\text{RC}| = \sqrt{${f(M.RAIN.vc, 1)}^2 + ${f(M.RAIN.vr, 1)}^2} = ${f(M.vlen(M.V_RC))}\ \text{m/s}`)}, a ${tex.inline(String.raw`\tan\theta = \frac{${f(M.RAIN.vc, 1)}}{${f(M.RAIN.vr, 1)}}`)}, θ = ${f(M.RAIN_ANGLE, 1)}° respecto a la vertical. Cuanto más rápido el auto, más inclinación:</p>
      <div class="charts">${kchart(KR.rain, { xlabel: "rapidez del auto (m/s)", ylabel: "inclinación θ respecto a la vertical (°)", label: "La inclinación de la lluvia, vista desde el auto, contra la rapidez del auto",
        series: [{ pts: samples(60, 0, 30, M.rainAngleAt) }], marks: [[M.RAIN.vc, M.RAIN_ANGLE, `${f(M.RAIN_ANGLE, 1)}°`, 8, 16]] })}</div>
      <p class="hintline">Dibujado 1:1. Flechas ${(RAIN_V * 100).toFixed(0)} cm por m/s. ¼ de la rapidez. Haz clic en el triángulo para ver el ángulo.</p>`,
    cam: { target: [ST.rain + 11, 2.3, 0], az: -8, el: 10, dist: 60 }, lit: 'rainSum', look: {}, scene: 'rain',
    fig: "La misma lluvia, dos marcos",
  },
  {
    kicker: '1.8', title: "Cruzar un río", sub: "dos velocidades, sumadas de punta a cola",
    body: `
      <p class="lede">La velocidad de un bote respecto a la orilla es su velocidad a través del agua más la velocidad del agua respecto a la orilla:</p>
      <div class="eq">${tex(String.raw`v_\text{BS} = v_\text{BW} + v_\text{WS}`)}</div>
      <p>Ambos botes avanzan a ${f(M.RIVER.vb, 1)} m/s a través de agua que fluye a ${f(M.RIVER.vw, 1)} m/s, con un ancho de ${M.RIVER.w} m.</p>
      <table class="data">
        <tr><th>m/s, s, m</th><th>apuntando directo al otro lado</th><th>apuntando ${deg(M.AIM_UP)}° río arriba</th></tr>
        <tr><td>rapidez</td><td>${tex.inline(String.raw`\sqrt{${f(M.RIVER.vb, 1)}^2 + ${f(M.RIVER.vw, 1)}^2} = ${f(M.vlen(M.vBS(0)))}`)}</td><td>${tex.inline(String.raw`\sqrt{${f(M.RIVER.vb, 1)}^2 - ${f(M.RIVER.vw, 1)}^2} = ${f(M.vlen(M.vBS(M.AIM_UP)))}`)}</td></tr>
        <tr><td>tiempo</td><td>${tex.inline(String.raw`${M.RIVER.w}/${f(M.RIVER.vb, 1)} = ${f(M.crossTime(0), 1)}\ \text{s}`)}</td><td>${tex.inline(String.raw`${M.RIVER.w}/${f(M.vBS(M.AIM_UP)[1], 1)} = ${f(M.crossTime(M.AIM_UP), 1)}\ \text{s}`)}</td></tr>
        <tr><td>desviación</td><td>${tex.inline(String.raw`${f(M.RIVER.vw, 1)} \times ${f(M.crossTime(0), 1)} = ${f(M.drift(0), 1)}\ \text{m}`)}</td><td>0 m</td></tr>
      </table>
      <p>Solo la parte transversal lleva al bote al otro lado, así que apuntar directo es lo más rápido; la corriente solo lo arrastra río abajo. Para llegar justo enfrente, gira río arriba hasta que ${tex.inline(String.raw`\sin\theta = \frac{${f(M.RIVER.vw, 1)}}{${f(M.RIVER.vb, 1)}}`)}.</p>
      <div class="charts">${kchart(KR.map, { xlabel: "río abajo (m)", ylabel: "a través (m)", label: "Trayectorias de ambos botes vistas desde arriba",
        live: CUR('boatA') + CUR('boatB'), series: [{ pts: [[0, 0], [M.drift(0), M.RIVER.w]], tag: [8.6, 12.5, "directo al otro lado"] }, { pts: [[0, 0], [0, M.RIVER.w]], tag: [0.3, 3, 'upstream'] }] })}</div>
      <p class="hintline">Dibujado 1 m = ${(RIV.s * 100).toFixed(0)} cm. Flechas ${(RIV.v * 100).toFixed(0)} cm por m/s. Mostrado a ${M.RIVER.rate}× la rapidez.</p>`,
    cam: { target: [ST.river - 1.7, 0, 0.3], az: -4, el: 44, dist: 40 }, lit: 'boatA', look: {}, scene: 'river',
    fig: "Apuntado hacia un lado, arrastrado hacia otro",
  },
  {
    kicker: "1.9 · AP Physics C", title: "Cinemática con cálculo", sub: "cuando la aceleración cambia",
    body: `
      <p class="lede">Las ecuaciones de 1.5 necesitan <i>a</i> constante. La <i>a</i> = ${f(M.PULL.a0, 1)} − ${f(M.PULL.k, 1)}<i>t</i> m/s² de este auto se desvanece hasta cero en <i>t</i><sub>1</sub> = ${f(M.T1)} s, así que integramos. Parte del reposo en la línea: <i>v</i><sub>0</sub> = 0, <i>x</i><sub>0</sub> = 0.</p>
      <div class="eq">${tex(String.raw`v = v_0 + \int a\,dt = ${f(M.PULL.a0, 1)}t - ${f(M.PULL.k / 2)}t^2 \quad\rightarrow\quad ${f(M.V1, 1)}\ \text{m/s}`)}</div>
      <div class="eq">${tex(String.raw`x = x_0 + \int v\,dt = ${f(M.PULL.a0 / 2, 1)}t^2 - ${f(M.PULL.k / 6)}t^3 \quad\rightarrow\quad ${f(M.X1, 1)}\ \text{m}`)}</div>
      <div class="charts">
        ${kchart(KR.pa, { xlabel: "t (s)", ylabel: "a (m/s²) · área = Δv", label: "Aceleración contra tiempo, área sombreada", live: AREA('pa') + CUR('pa'), series: [{ pts: samples(100, 0, 5, M.pa) }] })}
        ${kchart(KR.pv, { xlabel: "t (s)", ylabel: "v (m/s) · área = Δx, pendiente = a", label: "Velocidad contra tiempo, área sombreada", live: AREA('pv') + TAN('pv') + CUR('pv'), series: [{ pts: samples(100, 0, 5, M.pv) }] })}
        ${kchart(KR.px, { xlabel: "t (s)", ylabel: "x (m) · pendiente = v", label: "Posición contra tiempo con su tangente", live: TAN('px') + CUR('px'), series: [{ pts: samples(100, 0, 5, M.px) }] })}
      </div>
      <p class="hintline">Sombreado = integrales, rojo = derivadas. 1 m dibujado como ${(PULLS.s * 100).toFixed(0)} cm.</p>`,
    cam: { target: [ST.pull + 4.4, 0.3, 0], az: -8, el: 24, dist: 22 }, lit: 'pull', look: {}, scene: 'pull',
    fig: "a = " + M.PULL.a0.toFixed(1) + ' − ' + M.PULL.k.toFixed(1) + 't',
  },
  {
    kicker: "1.10 · AP Physics C", title: "Movimiento a partir de x(t)", sub: "se deriva hacia abajo, se integra hacia arriba",
    body: `
      <p class="lede">Dada <i>x</i>(<i>t</i>), deriva. Para <i>x</i> = <i>t</i>³ − 3<i>t</i>:</p>
      <div class="eq">${tex(String.raw`v = 3t^2 - 3 \qquad a = 6t`)}</div>
      <p>Parte hacia la izquierda a ${f(-M.cv(0))} m/s y da la vuelta en <i>t</i> = ${f(M.T_TURN)} s, <i>x</i> = ${f(M.cx(M.T_TURN))} m. En 2 s: desplazamiento ${f(M.cx(2))} m, distancia recorrida ${f(M.cdist(2))} m.</p>
      <p><b>Regresar al punto de partida</b> necesita condiciones iniciales: a partir de <i>a</i> = 6<i>t</i>, <i>v</i> = 3<i>t</i>² + <i>C</i><sub>1</sub> y <i>x</i> = <i>t</i>³ + <i>C</i><sub>1</sub><i>t</i> + <i>C</i><sub>2</sub>; <i>v</i>(0) = −3 y <i>x</i>(0) = 0 dan <i>C</i><sub>1</sub> = −3, <i>C</i><sub>2</sub> = 0.</p>
      <div class="charts">
        ${kchart(KR.cx, { xlabel: "t (s)", ylabel: "x (m) · pendiente = v", label: "Posición contra tiempo", live: TAN('cx') + CUR('cx'), series: [{ pts: samples(100, 0, 2, M.cx) }] })}
        ${kchart(KR.cv, { xlabel: "t (s)", ylabel: "v (m/s) · área = Δx", label: "Velocidad contra tiempo, con el área con signo sombreada", live: AREA('cv') + CUR('cv'), series: [{ pts: samples(100, 0, 2, M.cv) }] })}
        ${kchart(KR.ca, { xlabel: "t (s)", ylabel: "a (m/s²) · área = Δv", label: "Aceleración contra tiempo, área sombreada", live: AREA('ca') + CUR('ca'), series: [{ pts: samples(100, 0, 2, M.ca) }] })}
      </div>
      <p class="hintline">Cada 0.2 s; el regreso se dibuja al frente.</p>`,
    cam: { target: [ST.cube + 0.25, 0.25, 0], az: -6, el: 28, dist: 19.5 }, lit: 'bead', look: {}, scene: 'cube',
    fig: "x = t³ − 3t",
  },
];

// ---------- click a concept: what it breaks into ----------
const sign = v => v > 1e-9 ? '+' : v < -1e-9 ? '−' : '';
export const PLATES = {
  ball: { text: `Una pelota en caída libre. Nada la empuja hacia arriba después del lanzamiento; sube porque todavía se mueve hacia arriba, y la gravedad cambia esa velocidad en ${M.G.toFixed(2)} m/s cada segundo.`,
    facts: t => [['time', `${t.toFixed(2)} s`], ["posición y", `${M.y(t).toFixed(2)} m`], ["velocidad v", `${sign(M.vy(t))}${Math.abs(M.vy(t)).toFixed(2)} m/s`], ["aceleración a", `−${M.G.toFixed(2)} m/s²`]] },
  staff: { text: `La línea vertical es el eje de posición. Su cero es el punto de lanzamiento. La marca corta va a la altura de la pelota; la flecha negra es el desplazamiento desde el cero, y vuelve a ser nulo cuando la pelota cae, aunque la pelota haya recorrido ${(2 * M.H).toFixed(2)} m.`,
    facts: t => [["posición y", `${M.y(t).toFixed(2)} m`], ['displacement', `${sign(M.y(t))}${Math.abs(M.y(t)).toFixed(2)} m`], ["distancia recorrida hasta ahora", `${M.distance(t).toFixed(2)} m`]] },
  vArrow: { text: `La longitud de la flecha es la rapidez y su dirección es el signo de la velocidad. Está dibujada a escala fija, así que el doble de rápido es el doble de largo.`,
    facts: t => [['velocity', `${sign(M.vy(t))}${Math.abs(M.vy(t)).toFixed(2)} m/s`], ['speed', `${Math.abs(M.vy(t)).toFixed(2)} m/s`], ['direction', M.vy(t) > 1e-9 ? 'up' : M.vy(t) < -1e-9 ? 'down' : "ninguna, por un instante"]] },
  aArrow: { text: `La aceleración es la misma en cada instante, así que esta flecha nunca cambia. Que la pelota acelere o frene depende de cómo se compara el signo de la velocidad con el de la aceleración.`,
    facts: t => [['acceleration', `−${M.G.toFixed(2)} m/s²`], ['velocity', `${sign(M.vy(t))}${Math.abs(M.vy(t)).toFixed(2)} m/s`], ["así que la pelota va", M.vy(t) > 1e-9 ? "frenando" : M.vy(t) < -1e-9 ? "acelerando" : "en el punto más alto"]] },
  boardX: { text: `La línea roja es la tangente en este instante. Su pendiente (cambio vertical entre cambio horizontal) es la velocidad: pronunciada al lanzar, plana en el punto más alto, pronunciada en sentido contrario al caer.`,
    facts: t => [["pendiente = v", `${sign(M.vy(t))}${Math.abs(M.vy(t)).toFixed(2)} m/s`]] },
  boardV: { text: `Una línea recta, así que la pendiente (la aceleración) es constante. El área sombreada entre la línea y el cero es el desplazamiento hasta ahora. El área bajo el cero cuenta como negativa, así que al caer las dos mitades se cancelan.`,
    facts: t => [["pendiente = a", `−${M.G.toFixed(2)} m/s²`], ["área = Δy", `${sign(M.areaUnderV(t))}${Math.abs(M.areaUnderV(t)).toFixed(2)} m`]] },
  boardA: { text: `Una línea plana: aceleración constante. El área sombreada es el cambio de velocidad hasta ahora, a·t.`,
    facts: t => [["área = Δv", `${t > 0 ? '−' : ''}${(M.G * t).toFixed(2)} m/s`], ["v = v₀ + Δv", `${sign(M.vy(t))}${Math.abs(M.vy(t)).toFixed(2)} m/s`]] },
  proj: { text: `Dos movimientos independientes a la vez: uniforme en horizontal, caída libre en vertical. Cada uno es un problema unidimensional con sus propias ecuaciones. Solo comparten el tiempo.`,
    facts: t => [['x', `${M.x(t).toFixed(2)} m`], ['y', `${M.y(t).toFixed(2)} m`], ['time', `${t.toFixed(2)} s`]] },
  projV: { text: `La flecha de velocidad se descompone en una parte horizontal que nunca cambia y una parte vertical que se comporta igual que la velocidad de la primera pelota. Súmalas punta a cola y obtienes de nuevo la flecha.`,
    facts: t => [['vₓ', `${M.VX.toFixed(2)} m/s`], ['v_y', `${sign(M.vy(t))}${Math.abs(M.vy(t)).toFixed(2)} m/s`], ["rapidez √(vₓ² + v_y²)", `${Math.hypot(M.VX, M.vy(t)).toFixed(2)} m/s`]] },
  shadow: { text: `La luz desde justo arriba aplana el movimiento sobre el piso. Lo que queda es el movimiento horizontal: pasos iguales en tiempos iguales, porque nada actúa en sentido horizontal.`,
    facts: t => [["Δx hasta ahora", `${M.x(t).toFixed(2)} m`], ["paso cada " + M.STROBE.toFixed(1) + ' s', `${(M.VX * M.STROBE).toFixed(2)} m`]] },
  rainRoad: { text: `Desde el camino, cada gota cae en línea recta hacia abajo a ${M.RAIN.vr.toFixed(1)} m/s y el auto pasa debajo a ${M.RAIN.vc.toFixed(1)} m/s. Nada aquí está inclinado.`,
    facts: () => [["auto, v_CG", `${M.RAIN.vc.toFixed(2)} m/s hacia adelante`], ["lluvia, v_RG", `${M.RAIN.vr.toFixed(2)} m/s hacia abajo`], ["trayectoria de una gota", 'vertical']] },
  rainCar: { text: `Desde el auto, el auto está en reposo. El camino corre hacia atrás a ${M.RAIN.vc.toFixed(1)} m/s, y cada gota conserva su movimiento hacia abajo y además se mueve hacia atrás con el camino, así que su trazo se inclina.`,
    facts: () => [["lluvia, v_RC", `${M.vlen(M.V_RC).toFixed(2)} m/s`], ["inclinación respecto a la vertical", `${M.RAIN_ANGLE.toFixed(1)}°`], ["camino, v_GC", `${M.RAIN.vc.toFixed(2)} m/s hacia atrás`], ['car', "0 m/s"]] },
  rainSum: { text: `Punta a cola: empieza con la velocidad de la lluvia respecto al suelo y luego suma la velocidad del suelo respecto al auto. La flecha de la primera cola a la última punta es la lluvia vista desde el auto.`,
    facts: () => [["parte horizontal", `${M.V_RC[0].toFixed(2).replace('-', '−')} m/s`], ["parte vertical", `${M.V_RC[1].toFixed(2).replace('-', '−')} m/s`], ['|v_RC|', `${M.vlen(M.V_RC).toFixed(2)} m/s`], ["tan θ = 10.0 / 7.0", `θ = ${M.RAIN_ANGLE.toFixed(1)}°`]] },
  river: { text: `El agua se mueve a ${M.RIVER.vw.toFixed(1)} m/s respecto a la orilla. Todo lo que flota, como estas hojas o un bote, es arrastrado a esa rapidez además de su propio movimiento por el agua.`,
    facts: (t, s) => [["corriente, v_WS", `${M.RIVER.vw.toFixed(2)} m/s río abajo`], ['width', `${M.RIVER.w} m`], ['time', `${s.river.t.toFixed(1)} s`]] },
  boatA: { text: `Apuntando directo al otro lado, llega en w/v_b = ${M.crossTime(0).toFixed(1)} s, lo más rápido posible, pero la corriente lo arrastra ${M.drift(0).toFixed(1)} m río abajo. El bote apunta en una dirección y se mueve en otra.`,
    facts: (t, s) => boatFacts(0, s.river.t) },
  boatB: { text: `Girado ${deg(M.AIM_UP)}° río arriba, su componente río arriba (${M.RIVER.vb.toFixed(1)} sen θ = ${M.RIVER.vw.toFixed(1)} m/s) cancela la corriente. Llega justo enfrente, pero solo le quedan ${M.vBS(M.AIM_UP)[1].toFixed(1)} m/s para cruzar, así que tarda ${M.crossTime(M.AIM_UP).toFixed(1)} s.`,
    facts: (t, s) => boatFacts(M.AIM_UP, s.river.t) },
  pull: { text: `Su aceleración no es constante, así que las ecuaciones cinemáticas de 1.5 no se aplican. Su velocidad es el área bajo a–t hasta ahora, y su posición el área bajo v–t. Los espacios entre los contornos siguen creciendo, pero cada vez menos, hasta ser iguales cuando a = 0.`,
    facts: (t, s) => { const u = s.pull.t; return [['time', `${u.toFixed(2)} s`], ["x = ∫v dt", `${M.px(u).toFixed(2)} m`], ["v = ∫a dt", `${M.pv(u).toFixed(2)} m/s`], ['a', `${M.pa(u).toFixed(2)} m/s²`]]; } },
  pullA: { text: `a = ${M.PULL.a0.toFixed(1)} − ${M.PULL.k.toFixed(1)}t: la pendiente de la gráfica v–t, que baja de forma constante hasta cero en t₁ = ${M.T1.toFixed(2)} s. Su razón de cambio, da/dt = −${M.PULL.k.toFixed(1)} m/s³, se llama sacudida (jerk).`,
    facts: (t, s) => { const u = s.pull.t; return [["a = dv/dt", `${M.pa(u).toFixed(2)} m/s²`], ['da/dt', u < M.T1 ? `−${M.PULL.k.toFixed(2)} m/s³` : '0'], ["área acumulada = v", `${M.pv(u).toFixed(2)} m/s`]]; } },
  bead: { text: `x = t³ − 3t. Deriva una vez para la velocidad, dos veces para la aceleración. En el punto de giro, v = 0 pero a = ${M.ca(M.T_TURN).toFixed(1)} m/s²: velocidad cero no significa aceleración cero.`,
    facts: (t, s) => { const u = s.cube.t, v = M.cv(u), a = M.ca(u); return [['time', `${u.toFixed(2)} s`], ['x', `${f(M.cx(u))} m`], ["v = 3t² − 3", `${f(v)} m/s`], ["a = 6t", `${f(a)} m/s²`], ["así que", Math.abs(v) < 0.02 ? "está dando la vuelta" : v * a > 0 ? "acelerando" : a === 0 ? "a = 0, por un instante" : "frenando"]]; } },
  cubeLine: { text: `La flecha negra es el desplazamiento desde el inicio. La partícula va 2 m a la izquierda y luego 4 m a la derecha: el desplazamiento a los 2 s es +2 m, pero la distancia recorrida es 6 m.`,
    facts: (t, s) => { const u = s.cube.t; return [["posición x", `${f(M.cx(u))} m`], ['displacement', `${f(M.cx(u))} m`], ["distancia recorrida hasta ahora", `${M.cdist(u).toFixed(2)} m`]]; } },
};
function boatFacts(phi, t) {
  const tt = Math.min(t, M.crossTime(phi)), [dx, dy] = M.boatPos(phi, t);
  return [['time', `${tt.toFixed(1)} s`], ['across', `${dy.toFixed(1)} de ${M.RIVER.w} m`], ['downstream', `${Math.abs(dx) < 0.05 ? '0.0' : dx.toFixed(1)} m`], ["rapidez |v_BS|", `${M.vlen(M.vBS(phi)).toFixed(2)} m/s`], ['lands', `${M.crossTime(phi).toFixed(1)} s, ${Math.abs(M.drift(phi)) < 0.05 ? '0.0' : M.drift(phi).toFixed(1)} m hacia abajo`]];
}

