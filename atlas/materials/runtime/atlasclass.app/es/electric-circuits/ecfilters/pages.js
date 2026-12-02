// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const { RC, RLC } = M;
const [W1, W2] = M.w12(RLC.R), [V1, V2] = M.w12(RLC.R2);

export const PAGES = [
  {
    kicker: "Capítulo 9", title: "Respuesta en frecuencia", sub: "filtros, diagramas de Bode y resonancia",
    body: `
      <p class="lede">La impedancia de un inductor crece con la frecuencia y la de un capacitor disminuye, así que un circuito que los contiene trata de forma distinta a cada frecuencia. Eso es un <b>filtro</b>: deja pasar algunas frecuencias y bloquea otras.</p>
      <p>La figura aplica una senoide de 1 V a un resistor y un capacitor y barre su frecuencia a lo largo de dos décadas, desde una décima de ω<sub><i>c</i></sub> = ${g(M.WC / 1000)} krad/s hasta diez veces ese valor. A frecuencias bajas la salida (roja) coincide con la entrada; a frecuencias altas se reduce y se retrasa. La gráfica de la derecha cuenta toda la historia del filtro: su ganancia a cada frecuencia.</p>
      <p>Los filtros están en todas partes: los controles de tono de una bocina, el crossover que manda los graves al woofer, el sintonizador que escoge una estación, el filtro antialiasing que va antes de todo convertidor analógico-digital. El capítulo trata:</p>
      <ul class="rules">
        <li>la <b>función de transferencia</b> y la <b>frecuencia de corte</b>;</li>
        <li>los <b>decibeles</b> y el <b>diagrama de Bode</b>;</li>
        <li>los filtros RC <b>pasa bajas</b> y <b>pasa altas</b>;</li>
        <li>la <b>resonancia</b> en serie, el <b>ancho de banda</b> y el <b>factor de calidad</b>, y los filtros <b>pasa banda</b> y <b>rechaza banda</b>.</li>
      </ul>`,
    cam: cam('open', 25, { az: -6, el: 4, dx: 0.1 }), lit: 'opBode', look: {}, scene: 'open',
    fig: "Un filtro pasa bajas barrido en frecuencia",
  },
  {
    kicker: '9.1', title: "La función de transferencia", sub: "H(jω) = V_sal/V_ent",
    body: `
      <p class="lede">La <b>función de transferencia</b> de un filtro es el cociente del fasor de salida entre el fasor de entrada, en función de la frecuencia. Su magnitud es la ganancia; su ángulo es el desfase.</p>
      <p>Para el circuito RC, con la salida en el capacitor, la regla del divisor de voltaje con impedancias da</p>
      <div class="eq">${tex(String.raw`H(j\omega) = \frac{1/j\omega C}{R + 1/j\omega C} = \frac{1}{1 + j\omega RC} = \frac{1}{1 + j\omega/\omega_c}`)}</div>
      <p>con la <b>frecuencia de corte</b></p>
      <div class="eq">${tex(String.raw`\omega_c = \frac{1}{RC} = \frac{1}{${RC.R}\times${RC.C * 1e9}\times10^{-9}} = ${g(M.WC)}\ \text{rad/s} \quad (f_c = ${g(M.FC, 1)}\ \text{Hz})`)}</div>
      <p>La magnitud, |<i>H</i>| = 1/√(1 + (ω/ω<sub><i>c</i></sub>)²), vale 1 en CD, donde el capacitor es un circuito abierto, y tiende a 0 conforme el capacitor pone la salida en cortocircuito. Las frecuencias bajas pasan: es un <b>filtro pasa bajas</b>.</p>
      <p>En ω = ω<sub><i>c</i></sub>, |<i>H</i>| = 1/√2 = ${g(M.lpMag(1), 3)}. Como la potencia es proporcional al cuadrado del voltaje, pasa la mitad de la potencia: ω<sub><i>c</i></sub> también se llama <b>frecuencia de media potencia</b>, el borde convencional de la banda de paso.</p>
      ${rows(["ω/ω<sub><i>c</i></sub>", '0.1', '0.5', '1', '2', '10'], [["|<i>H</i>|", ...[0.1, 0.5, 1, 2, 10].map(u => g(M.lpMag(u), 3))], ['phase', ...[0.1, 0.5, 1, 2, 10].map(u => `${g(M.lpPh(u), 1)}°`)]])}`,
    cam: cam('transfer', 25, { az: 6, dx: -0.2 }), lit: 'tfHalf', look: {}, scene: 'transfer',
    fig: "Un filtro RC pasa bajas y su ganancia",
  },
  {
    kicker: '9.2', title: "Decibeles y diagramas de Bode", sub: "−20 dB por década",
    body: `
      <p class="lede">Las ganancias abarcan muchas potencias de diez, así que los ingenieros las grafican en escalas logarítmicas. La ganancia en <b>decibeles</b> es</p>
      <div class="eq">${tex(String.raw`|H|_{\text{dB}} = 20\log_{10}|H|`)}</div>
      ${rows(["|<i>H</i>|", '10', '2', '1', '1/√2', '1/2', '1/10', '1/100'], [['dB', ...[10, 2, 1, Math.SQRT1_2, 0.5, 0.1, 0.01].map(m => g(M.dB(m), 1))]])}
      <p>Un <b>diagrama de Bode</b> grafica la ganancia en dB, y la fase, contra la frecuencia en escala logarítmica, y cada paso del eje es una <b>década</b> (un factor de 10). Las ganancias que se multiplican en una cadena de etapas simplemente se suman en dB.</p>
      <p>En un diagrama de Bode, el filtro pasa bajas son casi dos rectas (azul). Muy por debajo de ω<sub><i>c</i></sub>, |<i>H</i>| ≈ 1: 0 dB. Muy por encima, |<i>H</i>| ≈ ω<sub><i>c</i></sub>/ω: cada década de frecuencia divide la ganancia entre 10, una caída de <b>20 dB por década</b>. Las rectas se cortan en ω<sub><i>c</i></sub>, donde la curva real queda ${g(-M.dB(M.lpMag(1)), 2)} dB por debajo de ellas: el <b>punto de −3 dB</b>.</p>
      <p>La fase baja de 0° a −90° y pasa por −45° en ω<sub><i>c</i></sub>. Trazar a partir de las asíntotas es como los ingenieros leen de un vistazo la respuesta de un circuito; un filtro con <i>n</i> capacitores e inductores puede caer hasta 20<i>n</i> dB por década.</p>`,
    cam: cam('bode', 25, { az: -6, dx: 0.1 }), lit: 'bdMag', look: {}, scene: 'bode',
    fig: "El diagrama de Bode del filtro pasa bajas",
  },
  {
    kicker: '9.3', title: "El filtro pasa altas", sub: "intercambia R y C",
    body: `
      <p class="lede">Intercambia el resistor y el capacitor de modo que la salida se tome en el resistor. Ahora el capacitor bloquea las frecuencias bajas y deja pasar las altas:</p>
      <div class="eq">${tex(String.raw`H(j\omega) = \frac{R}{R + 1/j\omega C} = \frac{j\omega/\omega_c}{1 + j\omega/\omega_c}`)}</div>
      <p>La frecuencia de corte es la misma, ω<sub><i>c</i></sub> = 1/<i>RC</i> = ${g(M.WC)} rad/s. Por debajo de ella la ganancia sube a <b>+20 dB por década</b>; por encima, la ganancia es de 0 dB. El diagrama de Bode es la imagen especular del pasa bajas respecto a ω<sub><i>c</i></sub>, y la fase va de +90° a 0°, pasando por +45° en ω<sub><i>c</i></sub>.</p>
      <p>A toda frecuencia, las dos salidas son las dos partes de un mismo divisor de voltaje, así que sus fasores suman la entrada. Sus magnitudes no se suman sin más, pero sus potencias sí: |<i>H</i><sub>LP</sub>|² + |<i>H</i><sub>HP</sub>|² = 1.</p>
      ${rows(["ω/ω<sub><i>c</i></sub>", '0.01', '0.1', '1', '10', '100'], [["pasa bajas (dB)", ...[0.01, 0.1, 1, 10, 100].map(u => g(M.dB(M.lpMag(u)), 1))], ["pasa altas (dB)", ...[0.01, 0.1, 1, 10, 100].map(u => g(M.dB(M.hpMag(u)), 1))]])}
      <p>Un filtro pasa altas de unos pocos hertz es el <b>capacitor de acoplamiento</b> entre etapas de un amplificador: impide que el nivel de CD de una etapa altere a la siguiente y deja pasar la señal.</p>`,
    cam: cam('highpass', 25, { az: 6, dx: -0.2 }), lit: 'hpCurve', look: {}, scene: 'highpass',
    fig: "Un filtro RC pasa altas",
  },
  {
    kicker: '9.4', title: "Resonancia en serie", sub: "ω₀ = 1/√(LC)",
    body: `
      <p class="lede">En un circuito RLC en serie la impedancia es</p>
      <div class="eq">${tex(String.raw`Z = R + j\Big(\omega L - \frac{1}{\omega C}\Big)`)}</div>
      <p>La reactancia del inductor crece con ω y la del capacitor disminuye. A una frecuencia son iguales y se cancelan, y queda <i>Z</i> = <i>R</i>, su valor mínimo. Eso es la <b>resonancia</b>:</p>
      <div class="eq">${tex(String.raw`\omega_0 L = \frac{1}{\omega_0 C} \quad\Rightarrow\quad \omega_0 = \frac{1}{\sqrt{LC}} = \frac{1}{\sqrt{${RLC.L}\times${RLC.C * 1e6}\times10^{-6}}} = ${g(M.W0)}\ \text{rad/s}`)}</div>
      <p>(<i>f</i><sub>0</sub> = ${g(M.F0, 1)} Hz.) La misma ω₀ fijó las oscilaciones amortiguadas del capítulo 7: un circuito responde con más fuerza a la frecuencia a la que oscila de forma natural.</p>
      <p>Excitado con ${RLC.V} V pico, la corriente alcanza su máximo en la resonancia, <i>V</i>/<i>R</i> = ${RLC.V}/${RLC.R} = ${g(M.iPk(RLC.R, 1))} A, y está en fase con la fuente. Fuera de la resonancia reaparece la reactancia y la corriente disminuye: a 0.5ω₀ es de ${g(M.iPk(RLC.R, 0.5), 3)} A.</p>
      <p>En la resonancia el voltaje del capacitor es <i>I</i>/(ω₀<i>C</i>) = ${g(M.VC_RES)} V pico, ${g(M.Q)} veces los ${RLC.V} V de la fuente. El del inductor es igual y opuesto, así que se cancelan en el lazo. Los circuitos resonantes amplifican el voltaje, lo cual es útil en un radio y peligroso en un sistema de potencia.</p>`,
    cam: cam('resonance', 25, { az: -6, dx: -0.2 }), lit: 'rsCurve', look: {}, scene: 'resonance',
    fig: "La corriente alcanza su máximo en la resonancia",
  },
  {
    kicker: '9.5', title: "Ancho de banda y Q", sub: "B = R/L, Q = ω₀/B",
    body: `
      <p class="lede">Toma la salida en el resistor: <i>H</i> = <i>R</i>/<i>Z</i>, que vale 1 en ω₀ y disminuye a ambos lados. Eso es un <b>filtro pasa banda</b>. Qué tan angosta es su banda depende de <i>R</i>.</p>
      <p>Las <b>frecuencias de media potencia</b> ω<sub>1</sub> y ω<sub>2</sub>, donde |<i>H</i>| = 1/√2, marcan los bordes. Su diferencia es el <b>ancho de banda</b>, y el cociente de ω₀ entre él es el <b>factor de calidad</b>:</p>
      <div class="eq">${tex(String.raw`B = \omega_2 - \omega_1 = \frac{R}{L}, \qquad Q = \frac{\omega_0}{B} = \frac{\omega_0 L}{R}`)}</div>
      ${rows(["<i>R</i>", "<i>B</i> (rad/s)", "<i>Q</i>", "ω<sub>1</sub> (rad/s)", "ω<sub>2</sub> (rad/s)"], [[`${RLC.R} Ω`, g(M.bw(RLC.R)), g(M.Q), g(W1, 0), g(W2, 0)], [`${RLC.R2} Ω`, g(M.bw(RLC.R2)), g(M.Q2), g(V1, 0), g(V2, 0)]])}
      <p>Menos resistencia, mayor <i>Q</i>, pico más agudo. Con una <i>Q</i> alta la banda queda casi centrada en ω₀: ω<sub>1,2</sub> ≈ ω₀ ∓ <i>B</i>/2. De forma exacta, ω₀ = √(ω<sub>1</sub>ω<sub>2</sub>), la media geométrica.</p>
      <p><i>Q</i> es el mismo número visto de tres maneras: lo agudo del pico; la amplificación del voltaje en la resonancia (los ${g(M.VC_RES)} V del capacitor son <i>Q</i> = ${g(M.Q)} veces los de la fuente); y, como vimos en el capítulo 7, qué tan lento se apaga la oscilación libre. Un radio AM necesita una <i>Q</i> suficientemente alta para dejar pasar el canal de 10 kHz de una estación y rechazar los de sus vecinas; los cristales de cuarzo alcanzan valores de <i>Q</i> de decenas de miles.</p>`,
    cam: cam('quality', 16, { az: 5 }), lit: 'qHigh', look: {}, scene: 'quality',
    fig: "Dos respuestas pasa banda, Q = 5 y Q = 1",
  },
  {
    kicker: '9.6', title: "Filtros rechaza banda", sub: "una muesca en ω₀",
    body: `
      <p class="lede">Toma en cambio la salida en el inductor y el capacitor juntos. En la resonancia sus impedancias se cancelan, actúan como un cortocircuito y la salida es cero. Lejos de ω₀ su reactancia combinada es grande y la mayor parte de la entrada aparece en ellos. Eso es un filtro <b>rechaza banda</b> o <b>de muesca</b>:</p>
      <div class="eq">${tex(String.raw`H(j\omega) = \frac{j(\omega L - 1/\omega C)}{R + j(\omega L - 1/\omega C)}`)}</div>
      <p>Las salidas pasa banda y rechaza banda son las dos partes de un mismo divisor, así que sus fasores suman la entrada: <i>H</i><sub>BP</sub> + <i>H</i><sub>BS</sub> = 1. La muesca tiene la misma ω₀, el mismo ancho de banda y la misma <i>Q</i> que el pasa banda: aquí ω₀ = ${g(M.W0)} rad/s, <i>B</i> = ${g(M.bw(RLC.R))} rad/s, <i>Q</i> = ${g(M.Q)}.</p>
      <p>Los filtros de muesca eliminan una frecuencia indeseada y dejan el resto: el zumbido de 60 Hz que las líneas eléctricas inducen en equipos de ECG y de audio, o una estación interferente muy fuerte.</p>
      ${rows(['filter', 'passes', "salida en", "en ω₀"], [["pasa bajas (RC)", "por debajo de ω<sub><i>c</i></sub>", "<i>C</i>", '—'], ["pasa altas (RC)", "por encima de ω<sub><i>c</i></sub>", "<i>R</i>", '—'], ["pasa banda (RLC)", "cerca de ω₀", "<i>R</i>", "|<i>H</i>| = 1"], ["rechaza banda (RLC)", "lejos de ω₀", "<i>L</i> y <i>C</i>", "|<i>H</i>| = 0"]])}
      <p>Estos filtros pasivos solo pueden perder señal. Si añades un amplificador operacional (capítulo 5), las mismas ideas dan <b>filtros activos</b> con ganancia y pendientes más pronunciadas, tema de un curso de electrónica o de señales y sistemas.</p>`,
    cam: cam('bandstop', 25, { az: 6, dx: -0.2 }), lit: 'bsCurve', look: {}, scene: 'bandstop',
    fig: "Un filtro de muesca",
  },
];

const r = (x, n = 2) => f(x, n);
const lpFacts = s => { const u = M.ux(s.c); return [['ω/ω_c', r(u)], ['|H|', r(M.lpMag(u), 3)], ['dB', r(M.dB(M.lpMag(u)), 1)], ['phase', `${r(M.lpPh(u), 1)}°`]]; };
const rsFacts = (fn, R = RLC.R) => s => { const u = M.ur(s.c); return [['ω/ω₀', r(u)], ['|H|', r(fn(R, u), 3)]]; };
export const PLATES = {
  opScope: { text: "Entrada (azul) y salida (roja) del filtro pasa bajas a la frecuencia actual.", facts: lpFacts },
  opBode: { text: "La ganancia del filtro a cada frecuencia, en decibeles.", facts: lpFacts },
  tfCircuit: { text: "Un filtro RC pasa bajas: R en serie, C en la salida.", facts: () => [['ω_c', `${r(M.WC, 0)} rad/s`], ['f_c', `${r(M.FC, 1)} Hz`]] },
  tfHalf: { text: "La frecuencia de corte: la ganancia es 1/√2, la mitad de la potencia.", facts: () => [['|H(ω_c)|', r(M.lpMag(1), 3)]] },
  tfCurve: { text: "La ganancia contra la frecuencia, en ejes comunes.", facts: lpFacts },
  bdAsymptotes: { text: "La aproximación por rectas: plana y luego −20 dB por década.", facts: () => [['slope', "−20 dB/década"]] },
  bdMag: { text: "La magnitud en decibeles en un eje de frecuencia logarítmico.", facts: lpFacts },
  bdPhase: { text: "La fase: de 0° a −90°.", facts: lpFacts },
  hpCircuit: { text: "Un filtro RC pasa altas: C en serie, R en la salida.", facts: () => [['ω_c', `${r(M.WC, 0)} rad/s`]] },
  hpLow: { text: "La respuesta pasa bajas de los mismos componentes.", facts: () => [] },
  hpCurve: { text: "La respuesta pasa altas.", facts: s => { const u = M.ux(s.c); return [['ω/ω_c', r(u)], ['dB', r(M.dB(M.hpMag(u)), 1)], ['phase', `${r(M.hpPh(u), 1)}°`]]; } },
  rsCircuit: { text: "Un circuito RLC en serie, con la salida en R.", facts: () => [['ω₀', `${r(M.W0, 0)} rad/s`], ['f₀', `${r(M.F0, 1)} Hz`]] },
  rsCurve: { text: "La corriente contra la frecuencia: un pico en la resonancia.", facts: s => { const u = M.ur(s.c); return [['ω/ω₀', r(u)], ['I', `${r(M.iPk(RLC.R, u), 3)} A`], ['|Z|', `${r(M.zMag(RLC.R, u), 1)} Ω`]]; } },
  qLow: { text: "R = 100 Ω: Q = 1, una respuesta ancha.", facts: rsFacts(M.bpMag, RLC.R2) },
  qHalf: { text: "El nivel de media potencia, 1/√2.", facts: () => [['|H|', r(Math.SQRT1_2, 3)]] },
  qHigh: { text: "R = 20 Ω: Q = 5, una respuesta aguda. Se marcan sus frecuencias de corte.", facts: () => [['B', `${r(M.bw(RLC.R), 0)} rad/s`], ['Q', r(M.Q, 0)], ["ω₁, ω₂", `${r(W1, 0)}, ${r(W2, 0)} rad/s`]] },
  bsCircuit: { text: "Un filtro de muesca: la salida en L y C.", facts: () => [['ω₀', `${r(M.W0, 0)} rad/s`]] },
  bsPass: { text: "La respuesta pasa banda del mismo circuito.", facts: () => [] },
  bsCurve: { text: "La muesca: la salida se anula en ω₀.", facts: rsFacts(M.bsMag) },
};
