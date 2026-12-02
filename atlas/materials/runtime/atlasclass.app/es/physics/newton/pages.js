// Chapter 2, page by page (after the AP Physics 1 organizer, Unit 3). Text and a chart on the
// left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS, KN_SCALE, F_SCALE, TUG_SCALE, DRAG_SCALE, HONEY_SCALE } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);
const at = (k, dy = 0.5) => [STATIONS[k], dy, 0];
const TG = M.TUG, BD = M.BOARD, DR = M.DRAG, HN = M.HONEY;

// ---------- small SVG charts for the left page ----------
const W = 420, H = 170, P = { l: 44, r: 14, t: 16, b: 30 };
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], cursor, label }) {
  const sx = x => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy = y => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + 6}" y="${sy(y) + 14}">${t}</text>`).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${String(y0).replace('-', '−')}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursor ? `<circle class="cursor" r="4.5" data-cursor="${cursor}"/>` : ''}
  </svg>`;
}
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b) };

const frictionChart = chart({
  x0: 0, x1: 12, y0: 0, y1: 12, xlabel: "fuerza aplicada (N)", ylabel: "fricción (N)", cursor: 'friction', label: "Fricción contra fuerza aplicada",
  series: [{ pts: [[0, 0], [M.F_SMAX, M.F_SMAX]], tag: [2.2, 2.2, "estática: f = F"] }, { pts: [[M.F_SMAX, M.F_K], [12, M.F_K]], tag: [5.6, M.F_K - 1.6, "cinética: μk·FN →"] }, { cls: 'trend', pts: [[M.F_SMAX, M.F_SMAX], [M.F_SMAX, M.F_K]] }],
  marks: [[M.F_SMAX, M.F_SMAX, `${f(M.F_SMAX)} N`]],
});

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Leyes de Newton", sub: "lo que cambia el movimiento",
    body: `
      <p class="lede">La cinemática describió el movimiento. La dinámica lo explica: una <b>fuerza</b> es un empujón o un jalón, y las fuerzas son lo que cambia el movimiento.</p>
      <p>Una fuerza es un vector, dibujado como una flecha desde el centro del objeto. 1 newton es la fuerza que le da a 1 kg una aceleración de 1 m/s². Este bloque de ${f(M.M1, 1)} kg siente dos:</p>
      <table class="data">
        <tr><th>fuerza</th><th>símbolo</th><th>aquí</th></tr>
        <tr><td>peso (gravedad)</td><td>${tex.inline(String.raw`F_\text{g} = mg`)}</td><td>${f(M.W1, 1)} N hacia abajo</td></tr>
        <tr><td>normal (la superficie)</td><td><i>F</i><sub>N</sub></td><td>${f(M.FN, 1)} N hacia arriba</td></tr>
        <tr><td>tensión (una cuerda)</td><td><i>T</i></td><td>—</td></tr>
        <tr><td>fricción</td><td><i>f</i></td><td>—</td></tr>
        <tr><td>resistencia (aire)</td><td><i>F</i><sub>d</sub></td><td>—</td></tr>
      </table>
      <p>Empieza siempre dibujando un <b>diagrama de cuerpo libre</b>: el objeto como un punto y cada fuerza sobre él como una flecha. Haz clic en el bloque para verlo.</p>`,
    cam: { target: at('rest', 0.45), az: -30, el: 12, dist: 9 }, lit: 'rest', scene: 'rest', look: {},
    fig: "Un bloque en reposo",
  },
  {
    kicker: '2.1', title: "Tensión", sub: "una cuerda solo puede jalar",
    body: `
      <p class="lede">La <b>tensión</b> <i>T</i> es el jalón de una cuerda o soga, a lo largo de la cuerda. Una cuerda puede jalar, nunca empujar.</p>
      <p>A la izquierda el bloque de ${f(M.M1, 1)} kg cuelga de una sola cuerda. Está en equilibrio, así que <i>T</i> = <i>mg</i> = ${f(M.W1, 1)} N.</p>
      <p>A la derecha dos cuerdas se reparten la carga. Solo sus partes verticales sostienen el bloque, así que 2<i>T</i> sen θ = <i>mg</i> y</p>
      <div class="eq">${tex(String.raw`T = \frac{mg}{2\sin\theta}`)}</div>
      <p>Conforme las cuerdas se aplanan, θ disminuye y la tensión aumenta: ${f(M.tension2(70), 1)} N a 70°, ${f(M.tension2(30), 1)} N a 30°, ${f(M.tension2(20), 1)} N a 20°. Por eso un tendedero nunca puede quedar perfectamente recto. Las partes horizontales se cancelan entre sí.</p>
      <div class="charts">${chart({ x0: 10, x1: 90, y0: 0, y1: 60, xlabel: "ángulo de la cuerda θ (°)", ylabel: "tensión en cada cuerda (N)", cursor: 'tension', label: "Tensión contra ángulo de la cuerda",
        series: [{ pts: Array.from({ length: 41 }, (_, i) => { const d = 12 + i * 1.95; return [d, Math.min(M.tension2(d), 60)]; }) }] })}</div>
      <p class="hintline">Haz clic en las cuerdas para separar cada tensión en sus componentes.</p>`,
    cam: { target: [STATIONS.tension, 1.5, 0], az: -10, el: 5, dist: 11 }, lit: 'tension', scene: 'tension', look: {},
    fig: "Una cuerda, luego dos",
  },
  {
    kicker: '2.2', title: "La primera ley", sub: "inercia",
    body: `
      <p class="lede">Un objeto en reposo permanece en reposo, y un objeto que se mueve en línea recta sigue moviéndose con la misma velocidad, a menos que actúe sobre él una <b>fuerza neta</b> distinta de cero.</p>
      <p>Este bloque se desliza sobre una superficie sin fricción a ${f(M.V_GLIDE, 1)} m/s. Su peso y la fuerza normal se cancelan, así que Σ<i>F</i> = 0 y nada cambia su movimiento. Las imágenes estroboscópicas están igualmente espaciadas.</p>
      <p><b>Equilibrio</b> significa Σ<i>F</i> = 0. Eso incluye moverse con velocidad constante, no solo estar en reposo. No se necesita nada para <i>mantenerlo</i> en movimiento.</p>
      <div class="charts">${chart({ x0: 0, x1: 2.4, y0: 0, y1: 3.6, xlabel: "tiempo (s)", ylabel: "posición (m)", label: "Posición contra tiempo: una línea recta", series: [{ pts: [[0, 0], [2.4, 3.6]] }] })}</div>`,
    cam: { target: at('glide', 0.45), az: -18, el: 14, dist: 12 }, lit: 'glide', scene: 'glide', look: {},
    fig: "Velocidad constante, fuerza neta cero",
  },
  {
    kicker: '2.3', title: "Vuelo nivelado", sub: "en movimiento, pero en equilibrio",
    body: `
      <p class="lede">Un avión de ${M.PLANE.m} kg vuela a una rapidez constante de ${M.PLANE.v} m/s, nivelado y en línea recta. Su velocidad no cambia, así que por la primera ley la fuerza neta es cero.</p>
      <table class="data">
        <tr><td>sustentación (hacia arriba, de las alas)</td><td>${(M.PLANE.L / 1000).toFixed(2)} kN</td></tr>
        <tr><td>peso (hacia abajo)</td><td>${(M.PLANE.W / 1000).toFixed(2)} kN</td></tr>
        <tr><td>empuje (hacia adelante, de la hélice)</td><td>${(M.PLANE.T / 1000).toFixed(2)} kN</td></tr>
        <tr><td><b>resistencia</b> (hacia atrás, del aire)</td><td>${(M.PLANE.D / 1000).toFixed(2)} kN</td></tr>
      </table>
      <p>La <b>resistencia</b> es la fuerza que un fluido ejerce contra el movimiento a través de él. Crece con la rapidez, aproximadamente como ${tex.inline(String.raw`F_\text{d} = \tfrac12 D\rho Av^2`)} (<i>D</i> el coeficiente de resistencia, <i>A</i> el área frente al flujo). El motor no necesita mantener el avión en movimiento; necesita cancelar la resistencia.</p>
      <p class="hintline">Aquí las flechas se dibujan a ${(KN_SCALE * 100).toFixed(0)} cm por kilonewton.</p>`,
    cam: { target: [STATIONS.plane, 3.0, 0], az: -26, el: 9, dist: 34 }, lit: 'plane', scene: 'plane', look: {},
    fig: "Sustentación = peso, empuje = resistencia",
  },
  {
    kicker: '2.4', title: "La segunda ley", sub: "ΣF = ma",
    body: `
      <p class="lede">Una fuerza neta causa una aceleración en su dirección, de magnitud ${tex.inline(String.raw`\frac{\Sigma F}{m}`)}.</p>
      <p>Ambos bloques reciben el mismo empujón de ${f(M.PUSH, 1)} N sobre una superficie sin fricción. El bloque de ${f(M.M1, 1)} kg acelera a ${f(M.A1, 1)} m/s². El bloque de ${f(M.M2, 1)} kg, con el doble de masa, recibe la mitad: ${f(M.A2, 1)} m/s².</p>
      <p>Más fuerza, más aceleración. Más masa, menos aceleración.</p>
      <div class="charts">${chart({ x0: 0, x1: 12, y0: 0, y1: 6, xlabel: "fuerza neta (N)", ylabel: "aceleración (m/s²)", label: "Aceleración contra fuerza neta para 2 kg y 4 kg", series: [{ pts: [[0, 0], [12, 6]], tag: [9, 4.5, "2 kg"] }, { pts: [[0, 0], [12, 3]], tag: [9.6, 2.4, "4 kg"] }], marks: [[M.PUSH, M.A1, '3.0'], [M.PUSH, M.A2, '1.5']] })}</div>`,
    cam: { target: [STATIONS.second + 1.2, 0.4, 0], az: -22, el: 20, dist: 12 }, lit: 'second', scene: 'second', look: {},
    fig: "Los mismos 6.0 N sobre 2 kg y sobre 4 kg",
  },
  {
    kicker: '2.5', title: "¿Qué empuja a un auto?", sub: "el camino",
    body: `
      <p class="lede">El motor hace girar las ruedas, pero el motor es parte del coche y nada puede empujarse a sí mismo. La fuerza hacia adelante sobre el coche viene del <b>camino</b>: la fricción estática sobre las llantas.</p>
      <p>Las llantas empujan el camino hacia atrás. Por la tercera ley, el camino empuja las llantas hacia adelante, aquí con ${f(M.CAR.F / 1000, 1)} kN. La llanta no patina, así que es fricción <i>estática</i>, aunque el coche se mueva.</p>
      <p>La resistencia del aire empuja hacia atrás y crece con <i>v</i>²: solo ${f(M.car(M.CAR.run).D, 0)} N a ${f(M.car(M.CAR.run).v, 1)} m/s, pero ${f(M.CAR.k * 30 * 30, 0)} N a velocidad de carretera (30 m/s). La fuerza neta, y con ella la aceleración, disminuye conforme el coche acelera.</p>
      <div class="charts">${chart({ x0: 0, x1: 3.2, y0: 0, y1: 10, xlabel: "tiempo (s)", ylabel: "rapidez (m/s)", cursor: 'car', label: "Rapidez del auto contra tiempo",
        series: [{ pts: Array.from({ length: 33 }, (_, i) => [i * 0.1, M.car(i * 0.1).v]) }] })}</div>
      <p class="hintline">Flechas: ${(KN_SCALE * 100).toFixed(0)} cm por kilonewton.</p>`,
    cam: { target: [STATIONS.car + 0.5, 1.2, 0], az: -20, el: 14, dist: 36 }, lit: 'car', scene: 'car', look: {},
    fig: "Fricción hacia adelante, resistencia hacia atrás",
  },
  {
    kicker: '2.6', title: "Fricción", sub: "estática, luego cinética",
    body: `
      <p class="lede">Sobre un piso rugoso el empujón crece de forma constante, ${f(M.RAMP, 1)} N cada segundo. Al principio el bloque no se mueve: la <b>fricción estática</b> iguala exactamente al empujón.</p>
      <p>La fricción estática tiene un límite, μ<sub>s</sub><i>F</i><sub>N</sub> = ${f(M.MU_S)} × ${f(M.FN, 1)} = ${f(M.F_SMAX)} N. Si empujas más fuerte, el bloque se libera. Entonces la <b>fricción cinética</b> toma el control con un valor menor y constante, μ<sub>k</sub><i>F</i><sub>N</sub> = ${f(M.F_K)} N, sin importar el empujón. La flecha roja, la fuerza neta, aparece solo cuando el empujón gana.</p>
      <div class="charts">${frictionChart}</div>`,
    cam: { target: [STATIONS.friction + 0.4, 0.45, 0], az: -26, el: 13, dist: 9 }, lit: 'friction', scene: 'friction', look: {},
    fig: "Un empuje creciente sobre un piso rugoso",
  },
  {
    kicker: '2.7', title: "La tercera ley", sub: "las fuerzas vienen en pares",
    body: `
      <p class="lede">Si A empuja a B, B empuja a A con una fuerza del mismo tamaño en dirección opuesta, en el mismo instante.</p>
      <p>Un empujón de ${f(M.PUSH, 1)} N mueve ambos bloques juntos a ${f(M.A_PAIR, 1)} m/s². Para darle a B (${f(M.M2, 1)} kg) esa aceleración, A debe empujarlo con ${f(M.CONTACT, 1)} N. B empuja a A de regreso con ${f(M.CONTACT, 1)} N, así que la fuerza neta sobre A es ${f(M.PUSH - M.CONTACT, 1)} N, que es exactamente ${f(M.M1, 1)} kg × ${f(M.A_PAIR, 1)} m/s².</p>
      <p>Las dos fuerzas de un par actúan sobre <b>objetos distintos</b>, así que nunca se cancelan entre sí. El peso y la fuerza normal <i>no</i> son un par: ambas actúan sobre el mismo bloque. La pareja del peso del bloque es el bloque jalando a la Tierra hacia arriba.</p>`,
    cam: { target: [STATIONS.third + 0.9, 0.45, 0], az: -24, el: 12, dist: 9 }, lit: 'third', scene: 'third', look: {},
    fig: "A empuja a B, B empuja a A",
  },

  {
    kicker: '2.8', title: "Elegir un sistema", sub: "las fuerzas internas se cancelan",
    body: `
      <p class="lede">Dibuja una frontera alrededor de los objetos que quieras y llámalos el <b>sistema</b>. Las fuerzas entre cosas dentro de él son <b>internas</b>. Las fuerzas de cualquier cosa fuera son <b>externas</b>.</p>
      <p>La patinadora A (${TG.mA} kg) y el patinador B (${TG.mB} kg) están de pie sobre hielo sin fricción y jalan una cuerda ligera. La cuerda jala a cada uno con ${TG.T} N, así que A acelera a ${f(TG.aA, 1)} m/s² y B a ${f(TG.aB, 1)} m/s², uno hacia el otro.</p>
      <p>Toma a los patinadores y la cuerda como el sistema. Las tensiones son internas y vienen en pares iguales y opuestos, así que suman cero. El peso y la fuerza normal son externos, pero se cancelan. El sistema completo no puede acelerar. Su <b>centro de masa</b> se queda fijo:</p>
      <div class="eq">${tex(String.raw`x_\text{cm} = \frac{\Sigma m x}{\Sigma m}`)}</div>
      <div class="eq">${tex(String.raw`= \frac{m_\text{A} x_\text{A} + m_\text{B} x_\text{B}}{m_\text{A} + m_\text{B}}`)}</div>
      <table class="data">
        <tr><th></th><th><i>x</i><sub>A</sub></th><th><i>x</i><sub>B</sub></th><th><i>x</i><sub>cm</sub></th></tr>
        <tr><td>al inicio</td><td>${f(M.tug(0).xA)} m</td><td>${f(M.tug(0).xB)} m</td><td>0.00 m</td></tr>
        <tr><td>después de ${f(TG.run, 2)} s</td><td>${f(M.tug(TG.run).xA)} m</td><td>${f(M.tug(TG.run).xB)} m</td><td>0.00 m</td></tr>
      </table>
      <p>El patinador más ligero recorre más hielo, ${f(M.tug(TG.run).xA - TG.xA0, 1)} m contra ${f(TG.xB0 - M.tug(TG.run).xB, 1)} m, justo en la proporción que mantiene fijo a <i>x</i><sub>cm</sub>. Si hubieran estado deslizándose juntos, <i>x</i><sub>cm</sub> seguiría deslizándose con la misma velocidad.</p>
      <div class="charts">${chart({ x0: 0, x1: 1.7, y0: -3, y1: 2, xlabel: "tiempo (s)", ylabel: "posición (m)", cursor: 'tug', label: "Posiciones de ambos patinadores y del centro de masa contra el tiempo",
        series: [{ pts: Array.from({ length: 21 }, (_, i) => [i * TG.run / 20, M.tug(i * TG.run / 20).xA]), tag: [0.15, TG.xA0 + 0.25, 'A'] }, { pts: Array.from({ length: 21 }, (_, i) => [i * TG.run / 20, M.tug(i * TG.run / 20).xB]), tag: [0.75, M.tug(0.75).xB - 0.75, 'B'] }, { cls: 'curve total', pts: [[0, 0], [TG.run, 0]], tag: [1.2, 0.1, "x<tspan dy=\"3\" font-size=\"8\">cm</tspan>"] }] })}</div>
      <p class="hintline">Flechas aquí: ${(TUG_SCALE * 100).toFixed(1)} cm por newton. Haz clic en los patinadores para ver la frontera del sistema.</p>`,
    cam: { target: [STATIONS.tug - 0.45, 0.95, 0], az: -8, el: 9, dist: 18 }, lit: 'tug', scene: 'tug', look: {},
    fig: "Jalar una cuerda sobre hielo",
  },
  {
    kicker: '2.9', title: "El centro de masa acelera", sub: "ΣF_ext = M a_cm",
    body: `
      <p class="lede">Escribe <i>F</i> = <i>ma</i> para cada parte de un sistema y súmalas. Las fuerzas internas se cancelan por pares, y lo que queda es la segunda ley para todo el sistema:</p>
      <div class="eq">${tex(String.raw`\Sigma F_\text{ext} = M a_\text{cm}, \quad M = \Sigma m`)}</div>
      <p>Un bloque de ${f(BD.m, 1)} kg descansa sobre una tabla de ${f(BD.Mb, 1)} kg en hielo, y una cuerda jala la tabla con ${BD.F} N. Eso es más de lo que la fricción estática puede repartir (μ<sub>s</sub><i>Mg</i> = ${f(BD.Fslip)} N), así que el bloque resbala. La fricción cinética, ${f(BD.f)} N, arrastra el bloque hacia adelante y la tabla hacia atrás.</p>
      <table class="data">
        <tr><td>bloque: ${tex.inline(String.raw`f/m`)}</td><td>${f(BD.aBlock)} m/s²</td></tr>
        <tr><td>tabla: ${tex.inline(String.raw`(F - f)/M_\text{board}`)}</td><td>${f(BD.aBoard)} m/s²</td></tr>
        <tr><td><b>sistema</b>: ${tex.inline(String.raw`F/(m + M_\text{board})`)}</td><td>${f(BD.aCm)} m/s²</td></tr>
      </table>
      <p>Comprueba: ${tex.inline(String.raw`\frac{${f(BD.m, 1)} \times ${f(BD.aBlock)} + ${f(BD.Mb, 1)} \times ${f(BD.aBoard)}}{${f(BD.M, 1)}} = ${f(BD.aCm)}\ \text{m/s}^2`)}. La fricción nunca influyó en <i>a</i><sub>cm</sub>. Si jalas un mantel de debajo de los platos, pasa lo mismo: la fricción es lo único que arrastra los platos, y solo puede darles μ<i>g</i>.</p>
      <div class="charts">${chart({ x0: 0, x1: 1.1, y0: 0, y1: 4.5, xlabel: "tiempo (s)", ylabel: "velocidad (m/s)", cursor: 'board', label: "Velocidad del bloque, la tabla y el centro de masa contra el tiempo",
        series: [{ pts: [[0, 0], [1.1, BD.aBoard * 1.1]], tag: [0.86, BD.aBoard * 0.86 + 0.2, 'board'] }, { cls: 'curve total', pts: [[0, 0], [1.1, BD.aCm * 1.1]], tag: [0.92, BD.aCm * 0.92 - 0.95, 'cm'] }, { pts: [[0, 0], [1.1, BD.aBlock * 1.1]], tag: [0.8, BD.aBlock * 0.8 - 0.75, 'block'] }] })}</div>
      <p class="hintline">Flechas: ${(F_SCALE * 100).toFixed(0)} cm por newton. Haz clic para levantar el bloque y ver el par de fricción.</p>`,
    cam: { target: [STATIONS.board + 0.4, 0.5, 0], az: -16, el: 15, dist: 13.5 }, lit: 'board', scene: 'board', look: {},
    fig: "Una tabla que se jala por debajo de un bloque",
  },
  {
    kicker: '2.10', title: "El plano inclinado", sub: "inclinar los ejes",
    body: `
      <p class="lede">En una pendiente, mide a lo largo de ella y perpendicular a ella. Entonces el peso se divide en dos componentes.</p>
      <table class="data">
        <tr><td>a lo largo de la pendiente</td><td>${tex.inline(String.raw`mg\sin\theta = ${f(M.W_PAR)}\ \text{N}`)}</td></tr>
        <tr><td>hacia la pendiente</td><td>${tex.inline(String.raw`mg\cos\theta = ${f(M.W_PERP)}\ \text{N}`)}</td></tr>
      </table>
      <p>Nada acelera hacia la pendiente, así que la fuerza normal cancela la segunda componente: <i>F</i><sub>N</sub> = <i>mg</i> cos θ = ${f(M.FN_INC)} N. Solo queda la componente a lo largo de la pendiente: <i>a</i> = <i>g</i> sen θ = ${f(M.A_INC)} m/s².</p>
      <p>Si agregas fricción, el bloque se desliza con rapidez constante cuando tan θ = μ<sub>k</sub>. Para μ<sub>k</sub> = ${f(M.MU_K)} eso es ${f(M.critical(M.MU_K), 1)}°.</p>
      <p class="hintline">Haz clic en el bloque para dividir su peso.</p>`,
    cam: { target: [STATIONS.incline - 0.2, 1.0, 0], az: -8, el: 12, dist: 12 }, lit: 'incline', scene: 'incline', look: {},
    fig: `Una rampa de ${M.THETA_DEG}°`,
  },
  {
    kicker: "2.11 · AP Physics C", title: "Resistencia proporcional a v", sub: "velocidad terminal",
    body: `
      <p class="lede">La fuerza de arrastre se opone a la velocidad y crece con la rapidez. Para objetos pequeños y lentos en fluidos espesos es simplemente proporcional a la rapidez: <i>F</i><sub>d</sub> = −<i>bv</i>.</p>
      <p>Una pelota de ${f(DR.m, 2)} kg con <i>b</i> = ${f(DR.b)} kg/s se suelta desde el reposo. Toma hacia abajo como positivo:</p>
      <div class="eq">${tex(String.raw`m\frac{dv}{dt} = mg - bv`)}</div>
      <p>Al principio <i>v</i> = 0 y <i>a</i> = <i>g</i>. El arrastre crece conforme acelera, así que la fuerza neta disminuye. Cuando <i>bv</i> = <i>mg</i> es cero: la <b>velocidad terminal</b> ${tex.inline(String.raw`v_\text{t} = \frac{mg}{b} = ${f(DR.vt)}\ \text{m/s}`)}. Separa las variables, con ${tex.inline(String.raw`\tau = \frac{m}{b}`)}:</p>
      <div class="eq">${tex(String.raw`\frac{dv}{v_\text{t} - v} = \frac{dt}{\tau}`)}</div>
      <div class="eq">${tex(String.raw`\int_0^v \frac{dv'}{v_\text{t} - v'} = \int_0^t \frac{dt'}{\tau}`)}</div>
      <div class="eq">${tex(String.raw`-\ln\left(1 - \frac{v}{v_\text{t}}\right) = \frac{t}{\tau}`)}</div>
      <div class="eq">${tex(String.raw`v(t) = v_\text{t}\left(1 - e^{-t/\tau}\right)`)}</div>
      <p>Aquí τ = ${f(DR.tau)} s. Después de un τ la pelota tiene ${tex.inline(String.raw`1 - \frac{1}{e}`)} = 63.2% de <i>v</i><sub>t</sub>; después de 3τ, 95%; después de 5τ, 99.3%. Nunca llega del todo.</p>
      <div class="charts">${chart({ x0: 0, x1: 2, y0: 0, y1: 4.5, xlabel: "tiempo (s)", ylabel: "rapidez (m/s)", cursor: 'drag', label: "Rapidez contra tiempo acercándose a la velocidad terminal",
        series: [{ cls: 'trend', pts: [[0, DR.vt], [2, DR.vt]], tag: [1.62, DR.vt, "v<tspan dy=\"3\" font-size=\"8\">t</tspan>"] }, { pts: Array.from({ length: 41 }, (_, i) => [i * 0.05, M.linDrag(i * 0.05).v]) }, { cls: 'trend', pts: [[DR.tau, 0], [DR.tau, M.linDrag(DR.tau).v]] }],
        marks: [[DR.tau, M.linDrag(DR.tau).v, `63.2% en τ = ${f(DR.tau, 1)} s`]] })}
        ${chart({ x0: 0, x1: 2, y0: 0, y1: 6, xlabel: "tiempo (s)", ylabel: "fuerza (N)", cursor: 'dragF', label: "Resistencia y peso contra tiempo",
        series: [{ cls: 'trend', pts: [[0, DR.W], [2, DR.W]], tag: [1.2, DR.W, "peso <tspan font-style=\"italic\">mg</tspan>"] }, { pts: Array.from({ length: 41 }, (_, i) => [i * 0.05, M.linDrag(i * 0.05).D]), tag: [0.5, M.linDrag(0.5).D - 2.2, "arrastre <tspan font-style=\"italic\">bv</tspan>"] }] })}</div>
      <p class="hintline">Flechas aquí: ${(DRAG_SCALE * 100).toFixed(0)} cm por newton. Haz clic en la pelota para ver su diagrama de cuerpo libre en vivo.</p>`,
    cam: { target: [STATIONS.drag, 2.8, 0], az: -10, el: 5, dist: 23 }, lit: 'drag', scene: 'drag', look: {},
    fig: "Una pelota que cae con resistencia −bv",
  },
  {
    kicker: "2.12 · AP Physics C", title: "Fluidos reales", sub: "posición y qué ley de resistencia",
    body: `
      <p class="lede">Integra una vez más para obtener la posición recorrida en la caída:</p>
      <div class="eq">${tex(String.raw`x(t) = \int_0^t v\,dt' = v_\text{t}\left[t - \tau\left(1 - e^{-t/\tau}\right)\right]`)}</div>
      <p>Después de unos cuantos τ esto es <i>v</i><sub>t</sub>(<i>t</i> − τ): la pelota cae como si hubiera estado a <i>v</i><sub>t</sub> desde el principio pero hubiera empezado τ más tarde (línea punteada abajo).</p>
      <p>El arrastre lineal vale para objetos pequeños y lentos en fluidos espesos. Los grandes o rápidos empujan el fluido a un lado, y el arrastre crece como <i>kv</i>², como el del auto en la página 2.5. Entonces ${tex.inline(String.raw`v_\text{t} = \sqrt{mg/k}`)}.</p>
      <table class="data">
        <tr><th>cayendo</th><th><i>v</i><sub>t</sub></th><th>τ</th><th>arrastre</th></tr>
        <tr><td>gota de niebla, 20 µm</td><td>${f(M.drop(1e-5).vLin * 100, 1)} cm/s</td><td>${f(M.drop(1e-5).tau * 1000, 1)} ms</td><td>${tex.inline(String.raw`bv`)}</td></tr>
        <tr><td>esfera de acero en miel, 10 mm</td><td>${f(HN.vt * 100, 1)} cm/s</td><td>${f(HN.tau * 1000, 1)} ms</td><td>${tex.inline(String.raw`bv`)}</td></tr>
        <tr><td>gota de lluvia, 2 mm</td><td>${f(M.drop(1e-3).vQuad, 1)} m/s</td><td>—</td><td>${tex.inline(String.raw`kv^2`)}</td></tr>
      </table>
      <p>Para la gota de lluvia, <i>bv</i> predeciría ${f(M.drop(1e-3).vLin, 0)} m/s. En realidad cae a unos 6.5 m/s, como dice <i>kv</i>².</p>
      <p>La esfera de acero en miel (dibujada 10× su tamaño real) también siente flotación <i>B</i>, así que <i>mg</i> se vuelve <i>mg</i> − <i>B</i> y ${tex.inline(String.raw`v_\text{t} = \frac{mg - B}{b}`)}. Con τ de solo ${f(HN.tau * 1000, 1)} ms alcanza la rapidez terminal en una fracción de milímetro, así que parece hundirse a ritmo constante desde el inicio.</p>
      <div class="charts">${chart({ x0: 0, x1: 2, y0: 0, y1: 7, xlabel: "tiempo (s)", ylabel: "distancia caída (m)", label: "Distancia recorrida en la caída contra tiempo, con su asíntota",
        series: [{ cls: 'trend', pts: [[DR.tau, 0], [2, DR.vt * (2 - DR.tau)]], tag: [1.25, DR.vt * 0.85 - 0.4, "v<tspan dy=\"3\" font-size=\"8\">t</tspan><tspan dy=\"-3\">(t − τ)</tspan>"] }, { pts: Array.from({ length: 41 }, (_, i) => [i * 0.05, M.linDrag(i * 0.05).x]) }] })}
        ${chart({ x0: 0, x1: 2, y0: 0, y1: 4.5, xlabel: "tiempo (s)", ylabel: "rapidez (m/s), misma v_t", label: "Arrastre lineal y cuadrático, con la misma rapidez terminal",
        series: [{ cls: 'trend', pts: [[0, DR.vt], [2, DR.vt]] }, { pts: Array.from({ length: 41 }, (_, i) => [i * 0.05, M.quadV(i * 0.05)]), tag: [0.18, M.quadV(0.3), 'kv²'] }, { pts: Array.from({ length: 41 }, (_, i) => [i * 0.05, M.linDrag(i * 0.05).v]), tag: [0.5, M.linDrag(0.4).v - 1.3, 'bv'] }] })}</div>
      <p><i>kv</i>² es más débil que <i>bv</i> por debajo de <i>v</i><sub>t</sub>, así que con la misma <i>v</i><sub>t</sub> se acerca antes: ${(100 * M.quadV(DR.tau) / DR.vt).toFixed(0)}% en <i>t</i> = τ, no 63%.</p>
      <p class="hintline">Flechas aquí: ${HONEY_SCALE} m por newton. Haz clic en la pelota para ver sus fuerzas.</p>`,
    cam: { target: [STATIONS.honey, 0.68, 0], az: -12, el: 8, dist: 5.6 }, lit: 'honey', scene: 'honey', look: {},
    fig: "Una bola de acero hundiéndose en miel",
  },
];

// ---------- click a scene: what it breaks into ----------
export const PLATES = {
  tug: { text: `El recuadro pálido es el sistema: los dos patinadores y la cuerda. La tensión sobre A y la tensión sobre B son internas; son iguales y opuestas, así que suman cero. El peso de cada patinador se cancela con la fuerza normal del hielo. Sin fuerza externa neta, el centro de masa (el disco dividido en cuartos) no puede moverse.`,
    facts: s => { const r = M.tug(s.tug.t), xc = M.xcm([TG.mA, TG.mB], [r.xA, r.xB]); return [["x<sub>A</sub>, v<sub>A</sub>", `${f(r.xA)} m, ${f(r.vA)} m/s`], ["x<sub>B</sub>, v<sub>B</sub>", `${f(r.xB)} m, ${f(r.vB)} m/s`], ["x<sub>cm</sub> = Σmx/Σm", `${f(Math.abs(xc) < 5e-3 ? 0 : xc)} m`], ["interna: T sobre A + T sobre B", `${TG.T} − ${TG.T} = 0 N`], ["externa: ΣF<sub>ext</sub>", "0 N"]]; } },
  board: { text: `Separado, el par de fricción se ve bien: la tabla jala el bloque hacia adelante, el bloque jala la tabla hacia atrás, ${f(BD.f)} N cada uno. Dentro del sistema bloque + tabla se cancelan. Solo el jalón F es externo, así que el centro de masa acelera a F/M, entre las aceleraciones del bloque y de la tabla.`,
    facts: s => { const t = s.board.t, r = M.board(t); return [["ΣF<sub>ext</sub> = F", `${BD.F} N`], ["M = m + M<sub>tabla</sub>", `${f(BD.M, 1)} kg`], ["a<sub>cm</sub> = ΣF<sub>ext</sub>/M", `${f(BD.aCm)} m/s²`], ["v<sub>bloque</sub>, v<sub>tabla</sub>", `${f(r.vBlock)}, ${f(r.vBoard)} m/s`], ["v<sub>cm</sub>", `${f(M.xcm([BD.m, BD.Mb], [r.vBlock, r.vBoard]))} m/s`]]; } },
  drag: { text: `La pelota se reduce a su diagrama de cuerpo libre: peso hacia abajo, arrastre hacia arriba. El arrastre es bv, así que crece con la rapidez hasta igualar el peso, y la fuerza neta (roja) se extingue. La aceleración es g e<sup>−t/τ</sup>: máxima al inicio, cero a la rapidez terminal.`,
    facts: s => { const r = M.linDrag(s.drag.t); return [['time', `${f(s.drag.t)} s = ${f(s.drag.t / DR.tau, 1)} τ`], ["rapidez v", `${f(r.v)} m/s = ${(100 * r.v / DR.vt).toFixed(1)}% de v<sub>t</sub>`], ["resistencia bv", `${f(r.D)} N`], ["peso mg", `${f(DR.W)} N`], ["fuerza neta, a", `${f(DR.W - r.D)} N, ${f(r.a)} m/s²`]]; } },
  honey: { text: `Tres fuerzas, ya equilibradas: el peso hacia abajo; el arrastre y la flotación hacia arriba. La esfera está a rapidez terminal, así que las imágenes estroboscópicas están igualmente espaciadas. Aquí el arrastre es lineal porque el número de Reynolds ρvd/η, que compara empujar el fluido a un lado con su viscosidad, es mucho menor que 1.`,
    facts: () => [["peso mg", `${f(HN.W * 1000, 1)} mN`], ["empuje B", `${f(HN.B * 1000, 1)} mN`], ["arrastre bv<sub>t</sub> (b = 6πηr)", `${f(HN.b * HN.vt * 1000, 1)} mN`], ["fuerza neta", "0 N"], ["v<sub>t</sub>, τ", `${f(HN.vt * 100, 2)} cm/s, ${f(HN.tau * 1000, 1)} ms`], ["número de Reynolds", f(HN.Re, 3)]] },
  tension: { text: `Cada tensión se divide en una parte horizontal y una vertical (gris). Las partes horizontales son iguales y opuestas, así que se cancelan. Las dos partes verticales suman el peso. Mientras más planas estén las cuerdas, menor es cada parte vertical, así que la tensión tiene que ser mayor.`,
    facts: s => { const th = M.hangAngle(s.clock * M.SLOW), T = M.tension2(th), r = th * Math.PI / 180; return [["ángulo θ", `${th.toFixed(1)}°`], ["cada tensión T", `${f(T)} N`], ["componente vertical T sen θ", `${f(T * Math.sin(r))} N × 2 = ${f(2 * T * Math.sin(r))} N`], ["componente horizontal T cos θ", `${f(T * Math.cos(r))} N, se cancelan`]]; } },
  plane: { text: `Cuatro fuerzas, dos pares equilibrados. Fíjate que no son pares de la tercera ley: las cuatro actúan sobre el avión. La sustentación y el peso se equilibran porque el avión no sube ni baja; el empuje y el arrastre se equilibran porque su rapidez no cambia.`,
    facts: () => [["sustentación − peso", "0 N"], ["empuje − resistencia", "0 N"], ['acceleration', "0 m/s²"], ['speed', `${M.PLANE.v} m/s, constante`]] },
  car: { text: `El peso y la fuerza normal se cancelan. Horizontalmente hay dos fuerzas: la fricción estática del camino, hacia adelante, y el arrastre del aire, hacia atrás. Su diferencia es la fuerza neta (roja).`,
    facts: s => { const c = M.car(s.car.t); return [["fricción del camino (hacia adelante)", `${f(M.CAR.F)} N`], ["resistencia del aire (hacia atrás)", `${f(c.D)} N`], ["fuerza neta", `${f(M.CAR.F - c.D)} N`], ['acceleration', `${f(c.a)} m/s²`], ['speed', `${f(c.v)} m/s`]]; } },
  rest: { text: `El bloque se reduce a un punto, y quedan solo las fuerzas sobre él: su diagrama de cuerpo libre. Son dos fuerzas iguales y opuestas, así que la fuerza neta es cero y permanece en reposo.`,
    facts: () => [["peso F<sub>g</sub>", `${f(M.W1)} N hacia abajo`], ["normal F<sub>N</sub>", `${f(M.FN)} N hacia arriba`], ["fuerza neta", "0 N"]] },
  glide: { text: `El diagrama de cuerpo libre es igual al del bloque en reposo. Σ<i>F</i> = 0 no significa “no se mueve”. Significa “la velocidad no cambia”.`,
    facts: s => [['velocity', `${f(M.V_GLIDE)} m/s, constante`], ["fuerza neta", "0 N"], ['acceleration', "0 m/s²"]] },
  second: { text: `Las flechas rojas son la fuerza neta sobre cada bloque: los mismos 6.0 N. Divide entre cada masa para obtener su aceleración.`,
    facts: s => [["2.0 kg: a = 6.0/2.0", `${f(M.A1)} m/s²`], ["4.0 kg: a = 6.0/4.0", `${f(M.A2)} m/s²`], ['time', `${f(s.second.t)} s`]] },
  friction: { text: `Las cuatro fuerzas sobre el bloque, en vivo. Las verticales se cancelan. Horizontalmente, la fricción iguala al empuje hasta que el empuje pasa de ${f(M.F_SMAX)} N. Después, la fricción baja a ${f(M.F_K)} N y la diferencia acelera el bloque.`,
    facts: s => { const r = M.friction(s.friction.t); return [["empuje F<sub>apl</sub>", `${f(r.F)} N`], [`fricción (${r.kind})`, `${f(r.f)} N`], ["fuerza neta", `${f(r.F - r.f)} N`], ['acceleration', `${f(r.a)} m/s²`]]; } },
  third: { text: `Separado por un momento, el par se ve fácil: A empuja a B hacia adelante con ${f(M.CONTACT, 1)} N y B empuja a A hacia atrás con ${f(M.CONTACT, 1)} N. Mismo tamaño, dirección opuesta, sobre bloques distintos.`,
    facts: () => [["F sobre A (empuje externo)", `${f(M.PUSH, 1)} N →`], ["F<sub>B sobre A</sub>", `${f(M.CONTACT, 1)} N ←`], ["F<sub>A sobre B</sub>", `${f(M.CONTACT, 1)} N →`], ["ambos aceleran a", `${f(M.A_PAIR, 1)} m/s²`]] },
  incline: { text: `El peso (hacia abajo) se reemplaza por sus dos componentes a lo largo de los ejes inclinados. La fuerza normal cancela la componente hacia la pendiente. La componente a lo largo de la pendiente es la fuerza neta, así que el bloque acelera rampa abajo.`,
    facts: () => [["mg sen θ", `${f(M.W_PAR)} N`], ["mg cos θ = F<sub>N</sub>", `${f(M.W_PERP)} N`], ["a = g sen θ", `${f(M.A_INC)} m/s²`]] },
};
