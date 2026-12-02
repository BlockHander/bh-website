// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, UNIT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 1) => (x < -5e-4 ? '-' : '') + Math.abs(x).toFixed(n);
const g = x => +x.toFixed(2) + '';
const CV = M.CONCAVE, CX = M.CONVEX;
const si = (O, so) => M.imageAt(O.f, so);
const mid = (X, [x0, x1]) => X + (x0 + x1) / 2 * UNIT;
const cases = O => `<table class="data">
        <tr><th><i>s</i><sub>o</sub> (cm)</th><th><i>s</i><sub>i</sub> (cm)</th><th><i>M</i></th><th>imagen</th></tr>
        ${O.stops.map(so => `<tr><td>${g(so)}</td><td>${f(si(O, so), 2)}</td><td>${f(M.magOf(O.f, so), 2)}</td><td>${M.kindOf(O.f, so)}</td></tr>`).join('')}
      </table>`;
const worked = (O, so) => String.raw`\begin{aligned}\frac{1}{s_i} &= \frac{1}{f} - \frac{1}{s_o} = \frac{1}{${t(O.f, 0)}} - \frac{1}{${g(so)}} \\ s_i &= ${t(si(O, so), 2)}\ \text{cm} \\ M &= -\frac{s_i}{s_o} = ${t(M.magOf(O.f, so), 2)}\end{aligned}`;

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Espejos y reflexión", sub: "espejos planos, esféricos y de esquina",
    body: `
      <p class="lede">Un espejo devuelve cada rayo según la ley de la reflexión, θ<sub>i</sub> = θ<sub>r</sub>. Si curvas el espejo, los rayos de un punto de un objeto pueden volver a juntarse en un punto: una imagen.</p>
      <p>En la figura una flecha roja se desliza por el eje de un espejo cóncavo. Tres rayos desde su punta se reflejan y se cruzan en la punta de la imagen azul, que crece, se reduce, se endereza y pasa detrás del espejo cuando el objeto cruza el foco.</p>
      <p>Este capítulo empieza con el espejo plano, luego halla dónde enfocan los espejos curvos y dónde falla esa regla, deduce la ecuación de los espejos para todos los casos, y termina con espejos que devuelven la luz justo por donde vino.</p>
    `,
    cam: { target: [mid(ST.concave, CV.x), 0, 0], az: 4, el: 7, dist: 44 }, lit: 'cvImage', look: {}, scene: 'concave',
    fig: "Un espejo cóncavo forma una imagen",
  },
  {
    kicker: '2.1', title: "Espejos planos", sub: "qué tan alto debe ser un espejo",
    body: `
      <p class="lede">Los rayos de cada punto de un objeto se reflejan en un espejo plano y se abren. Al prolongarlos hacia atrás, se juntan en un punto detrás del espejo, tan atrás como el objeto está adelante: una <b>imagen virtual</b>, derecha y del mismo tamaño.</p>
      <div class="eq">${tex(String.raw`s_i = -s_o, \qquad M = 1`)}</div>
      <p>La imagen está invertida de adelante hacia atrás, no de izquierda a derecha: una mano que apunta al espejo tiene una imagen que apunta hacia afuera de él. Por eso la escritura se lee al revés en un espejo.</p>
      <p><b>¿Qué altura necesita un espejo para que te veas completo?</b> En la figura una persona de ${M.PERSON.h} cm de estatura, con los ojos a ${M.PERSON.eye} cm, está frente a un espejo de pared. El rayo de la parte superior de la cabeza llega al ojo reflejándose a la mitad entre las dos alturas, a ${M.TOP_HIT} cm; el rayo de los pies se refleja a la mitad entre el piso y el ojo, a ${M.FOOT_HIT} cm. El espejo solo necesita la franja entre ambos:</p>
      <div class="eq">${tex(String.raw`${M.TOP_HIT} - ${M.FOOT_HIT} = ${M.MIRROR_NEED}\ \text{cm} = \tfrac{1}{2}\,(${M.PERSON.h}\ \text{cm})`)}</div>
      <p>La mitad de tu estatura, y la distancia no importa: cuando la persona camina de ${M.PL.lo} a ${M.PL.hi} cm de distancia, ambos puntos de reflexión se quedan donde están.</p>
      <p>De θ<sub>i</sub> = θ<sub>r</sub> se siguen dos hechos más. Girar un espejo un ángulo φ gira el rayo reflejado 2φ, y así los escáneres láser y los galvanómetros antiguos amplifican una rotación pequeña. Y dos espejos con un ángulo α forman 360°/α − 1 imágenes cuando eso es un número entero: ${M.imagesOf(90)} a 90°, ${M.imagesOf(60)} a 60°.</p>
    `,
    cam: { target: [ST.plane, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'need', look: {}, scene: 'plane',
    fig: "Un espejo de la mitad de tu estatura",
  },
  {
    kicker: '2.2', title: "Espejos esféricos y la aproximación paraxial", sub: "donde se juntan, casi, los rayos paralelos",
    body: `
      <p class="lede">Un espejo esférico cóncavo de radio <i>R</i> tiene su centro de curvatura <i>C</i> a una distancia <i>R</i> frente a él. Toda normal al espejo pasa por <i>C</i>, así que la ley de la reflexión se puede aplicar en cualquier punto de él.</p>
      <p>Un rayo paralelo al eje a una altura <i>h</i> encuentra el espejo donde su normal forma un ángulo θ con el eje, sen θ = <i>h</i>/<i>R</i>. Se refleja con θ al otro lado de la normal y cruza el eje a una distancia <i>R</i>/(2 cos θ) de <i>C</i>, así que, medida desde el espejo,</p>
      <div class="eq">${tex(String.raw`x = R - \frac{R}{2\cos\theta}`)}</div>
      <p>Para rayos cercanos al eje (los rayos <b>paraxiales</b>), cos θ ≈ 1 y todos cruzan en el <b>foco</b> <i>F</i>:</p>
      <div class="eq">${tex(String.raw`f = \frac{R}{2} = \frac{${M.R}\ \text{cm}}{2} = ${M.F}\ \text{cm}`)}</div>
      <p>Más lejos del eje cruzan antes de <i>F</i>. Un rayo a <i>h</i> = ${M.CA.ex} cm en este espejo de ${M.R} cm cruza en ${M.crossAt(M.CA.ex).toFixed(2)} cm, ${M.LSA(M.CA.ex).toFixed(2)} cm más cerca del espejo. Esta mancha es la <b>aberración esférica</b>; la envolvente brillante que trazan los rayos al cruzarse es una <b>cáustica</b>, la curva de luz en el fondo de una taza de café. En la figura la abertura se ensancha de ${M.CA.lo} a ${M.CA.hi} cm y los rayos del borde (rojos) se alejan de <i>F</i>.</p>
      <p>Un espejo <b>parabólico</b>, de profundidad <i>h</i>²/(4<i>f</i>) a la altura <i>h</i>, envía todo rayo paralelo a su eje por un solo punto. Cerca del eje, una parábola y una esfera de radio 2<i>f</i> coinciden, y por eso las reglas paraxiales de abajo valen para ambas. Los espejos de los telescopios grandes son parabólicos (o de formas más complejas); los faros de los autos usan la misma forma a la inversa, con el foco en <i>F</i>.</p>
    `,
    cam: { target: [ST.caustic - 4.4, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'edge', look: {}, scene: 'caustic',
    fig: "Aberración esférica",
  },
  {
    kicker: '2.3', title: "Espejos cóncavos y la ecuación de los espejos", sub: "una ecuación para todos los casos",
    body: `
      <p class="lede">Tres <b>rayos principales</b> desde la punta de un objeto ubican su imagen: uno paralelo al eje se refleja por <i>F</i>; uno por <i>F</i> se refleja paralelo; uno al vértice se refleja de forma simétrica respecto al eje.</p>
      <p>Los triángulos semejantes de ese diagrama dan, para rayos paraxiales, la <b>ecuación de los espejos</b> y el <b>aumento</b>:</p>
      <div class="eq">${tex(String.raw`\frac{1}{s_o} + \frac{1}{s_i} = \frac{1}{f} = \frac{2}{R}, \qquad M = \frac{h_i}{h_o} = -\frac{s_i}{s_o}`)}</div>
      <p>Signos: <i>s</i><sub>i</sub> > 0 es una imagen real frente al espejo, <i>s</i><sub>i</sub> < 0 una virtual detrás de él; <i>M</i> < 0 significa invertida. Con <i>f</i> = +${M.F} cm y el objeto a ${g(CV.ex)} cm:</p>
      <div class="eq">${tex(worked(CV, CV.ex))}</div>
      ${cases(CV)}
      <p>Más allá de <i>C</i> la imagen es real, invertida y reducida; en <i>C</i> es del mismo tamaño; entre <i>C</i> y <i>F</i> es ampliada; en <i>F</i> los rayos salen paralelos y no hay imagen; dentro de <i>F</i> la imagen es virtual, derecha y ampliada. Ese último caso es un espejo de afeitar o de maquillaje.</p>
    `,
    cam: { target: [mid(ST.concave, CV.x), 0, 0], az: 4, el: 7, dist: 44 }, lit: 'cvRay1', look: {}, scene: 'concave',
    fig: "Un espejo cóncavo",
  },
  {
    kicker: '2.4', title: "Espejos convexos", sub: "un campo de visión más amplio, una imagen más pequeña",
    body: `
      <p class="lede">Un espejo <b>convexo</b> se abomba hacia el objeto. Los rayos paralelos se reflejan como si vinieran de un foco detrás de él, así que su distancia focal es negativa: aquí <i>f</i> = −<i>R</i>/2 = ${f(CX.f, 0)} cm.</p>
      <p>Vale la misma ecuación de los espejos. Para un objeto a ${g(CX.ex)} cm:</p>
      <div class="eq">${tex(worked(CX, CX.ex))}</div>
      ${cases(CX)}
      <p>Para cualquier objeto real, 1/<i>s</i><sub>i</sub> = 1/<i>f</i> − 1/<i>s</i><sub>o</sub> es negativo, así que un espejo convexo siempre forma una imagen <b>virtual, derecha y reducida</b> entre el espejo y <i>F</i>. A cambio, muestra un campo de visión amplio: los espejos de seguridad de las tiendas y los espejos laterales del copiloto en los autos.</p>
      <p>Un espejo típico del lado del pasajero tiene <i>R</i> ≈ ${g(M.CAR.R / 100)} m, así que <i>f</i> = ${f(M.CAR_F / 100, 1)} m. Un auto a ${g(M.CAR.so / 100)} m detrás aparece en <i>s</i><sub>i</sub> = ${f(M.CAR_SI / 100, 2)} m con <i>M</i> = ${M.CAR_M.toFixed(4)}: una imagen de 1/${(1 / M.CAR_M).toFixed(0)} del tamaño del auto, más pequeña que la que mostraría un espejo plano. El cerebro juzga la distancia por el tamaño, así que coloca al auto más atrás de lo que está; de ahí la advertencia grabada en el vidrio: los objetos en el espejo están más cerca de lo que parecen.</p>
    `,
    cam: { target: [mid(ST.convex, CX.x), 0, 0], az: 4, el: 7, dist: 44 }, lit: 'cxImage', look: {}, scene: 'convex',
    fig: "Un espejo convexo",
  },
  {
    kicker: '2.5', title: "Espejos de esquina y retrorreflectores", sub: "devolver la luz justo por donde vino",
    body: `
      <p class="lede">Cada reflexión invierte la componente de un rayo a lo largo de la normal del espejo. Dos reflexiones seguidas, en espejos que se encuentran con un ángulo α, desvían el rayo un ángulo fijo sin importar de qué dirección venga:</p>
      <div class="eq">${tex(String.raw`\delta = 360^\circ - 2\alpha`)}</div>
      <p>En la figura el ángulo entre los espejos recorre de ${M.CO.lo}° a ${M.CO.hi}°, y el rayo azul de salida oscila el doble. Con α = 90° la desviación es de ${M.deviationOf(90)}°: el rayo sale exactamente antiparalelo a como llegó, sea cual sea su ángulo, siempre que choque con ambos espejos.</p>
      <p>Tres espejos que se encuentran en ángulos rectos, un <b>cubo esquinero</b>, hacen lo mismo en tres dimensiones: cada reflexión invierte una componente de la dirección, de modo que (<i>x</i>, <i>y</i>, <i>z</i>) se convierte en (−<i>x</i>, −<i>y</i>, −<i>z</i>). Los reflectores de las bicicletas y las señales de carretera usan arreglos de cubos esquineros pequeños, y los arreglos de cubos esquineros que dejaron en la Luna el Apolo 11, 14 y 15 aún devuelven pulsos láser disparados desde la Tierra. Medir el tiempo de ida y vuelta da la distancia Tierra–Luna con precisión de milímetros, y muestra que la Luna se aleja unos 3.8 cm al año.</p>
    `,
    cam: { target: [ST.corner + 2.2, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'cornerRay', look: {}, scene: 'corner',
    fig: "Dos espejos con un ángulo",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cm = x => `${f(x)} cm`, deg = x => `${x.toFixed(1)}°`;
const fx = (s, k, fn) => fn(M.T(s, k));
const imgFacts = (scene, O) => s => fx(s, scene, c => { const so = M.soOf(scene, c), i = si(O, so); return Number.isFinite(i) && Math.abs(i) < 1e4 ? [["<i>s</i><sub>o</sub>", cm(so)], ["<i>s</i><sub>i</sub>", cm(i)], ['M', M.magOf(O.f, so).toFixed(2)], ['image', M.kindOf(O.f, so)]] : [["<i>s</i><sub>o</sub>", cm(so)], ['image', M.kindOf(O.f, so)]]; });
function imagePlates(p, scene, O, optic, rays) {
  return {
    [`${p}Optic`]: { text: optic, facts: () => [['f', cm(O.f)], ['R', cm(M.R)]] },
    [`${p}Object`]: { text: `El objeto: una flecha roja de ${O.h} cm de alto sobre el eje. Se desliza hacia dentro y hacia fuera, y se detiene en ${O.stops.map(g).join(', ')} cm.`, facts: s => fx(s, scene, c => [["<i>s</i><sub>o</sub>", cm(M.soOf(scene, c))], ["<i>h</i><sub>o</sub>", cm(O.h)]]) },
    [`${p}Image`]: { text: "La imagen de la punta de la flecha está donde se encuentran los rayos que salen de la punta (real, línea continua) o de donde parecen venir al trazarlos hacia atrás (virtual, tenue).", facts: imgFacts(scene, O) },
    [`${p}Ray1`]: { text: rays[0], facts: imgFacts(scene, O) },
    [`${p}Ray2`]: { text: rays[1], facts: imgFacts(scene, O) },
    [`${p}Ray3`]: { text: rays[2], facts: imgFacts(scene, O) },
  };
}
export const PLATES = {
  wall: { text: "La pared donde cuelga el espejo. Solo la parte entre los dos puntos de reflexión necesita ser espejo.", facts: () => [] },
  need: { text: `El espejo que necesitas: de ${M.FOOT_HIT} cm (a la mitad de la altura de tus ojos) a ${M.TOP_HIT} cm (a la mitad entre tus ojos y la parte superior de tu cabeza). Mide la mitad de tu estatura y no depende de qué tan lejos te pares.`, facts: () => [["borde inferior", `${M.FOOT_HIT} cm`], ["borde superior", `${M.TOP_HIT} cm`], ['length', `${M.MIRROR_NEED} cm`]] },
  person: { text: `Una persona de ${M.PERSON.h} cm de estatura, con los ojos a ${M.PERSON.eye} cm, que camina hacia el espejo y se aleja de él.`, facts: s => fx(s, 'plane', c => [['distance', cm(M.planeD(c))]]) },
  mirrorImage: { text: "La imagen: virtual, derecha, del mismo tamaño, tan atrás del espejo como la persona está adelante.", facts: s => fx(s, 'plane', c => [["<i>s</i><sub>i</sub>", cm(-M.planeD(c))], ['M', '1']]) },
  sightRays: { text: "Los rayos de la parte superior de la cabeza y de los pies que llegan al ojo. Cada uno se refleja donde la línea del ojo a ese punto de la imagen cruza el espejo.", facts: () => [["el rayo superior se refleja en", `${M.TOP_HIT} cm`], ["el rayo de los pies se refleja en", `${M.FOOT_HIT} cm`]] },
  sphere: { text: `Un espejo esférico cóncavo, de radio ${M.R} cm. Todas sus normales pasan por su centro de curvatura C.`, facts: () => [['R', cm(M.R)], ["f = R/2", cm(M.F)]] },
  focus: { text: "El foco paraxial F, a la mitad entre el espejo y C, y el propio C. Los rayos cercanos al eje cruzan el eje en F.", facts: () => [['F', `a ${M.F} cm del espejo`], ['C', `${M.R} cm`]] },
  parallel: { text: "Rayos que llegan paralelos al eje a alturas repartidas por la abertura del espejo. Cada uno cumple θ_i = θ_r respecto a su propia normal.", facts: s => fx(s, 'caustic', c => [['half-opening', cm(M.capOf(c))]]) },
  edge: { text: "Los rayos del borde, los más lejanos al eje. Lo cruzan antes de F: aberración esférica.", facts: s => fx(s, 'caustic', c => { const h = M.capOf(c); return [['height', cm(h)], ["cruza en", `${M.crossAt(h).toFixed(2)} cm`], ["antes de F por", `${M.LSA(h).toFixed(2)} cm`]]; }) },
  ...imagePlates('cv', 'concave', CV, `Un espejo cóncavo, de radio ${M.R} cm. Los rayos paraxiales paralelos al eje se reflejan por F, a ${M.F} cm al frente.`,
    ["Llega paralelo al eje y se refleja pasando por F (o, con el objeto dentro de F, se aleja como si viniera de un punto detrás).", "Pasa por F (o, con el objeto dentro de F, viene en la dirección de F) y se refleja paralelo al eje.", "Llega al vértice, donde la normal es el eje, y se refleja con el mismo ángulo al otro lado."]),
  ...imagePlates('cx', 'convex', CX, `Un espejo convexo, de radio ${M.R} cm, con su foco a ${M.F} cm detrás de él: f = ${f(CX.f, 0)} cm.`,
    ["Llega paralelo al eje y se refleja como si viniera de F detrás del espejo.", "Se dirige hacia F detrás del espejo y se refleja paralelo al eje.", "Incide en el vértice y se refleja con el mismo ángulo al otro lado del eje."]),
  mirrorA: { text: "Espejo A, a lo largo del fondo del tablero. El rayo lo encuentra primero.", facts: () => [] },
  mirrorB: { text: "Espejo B, articulado con A en el vértice. El ángulo entre ellos oscila.", facts: s => fx(s, 'corner', c => [['α', deg(M.cornerAngle(c))]]) },
  cornerRay: { text: "El rayo: de entrada (rojo), en A, en B y de salida (azul). Dos reflexiones lo desvían 360° − 2α, sea cual sea su dirección inicial.", facts: s => fx(s, 'corner', c => { const a = M.cornerAngle(c); return [['α', deg(a)], ['reflections', `${M.cornerPath(a).hits}`], ["desviado", deg(M.turned(a))]]; }) },
  cornerAngle: { text: "El ángulo α entre los espejos. A 90° el rayo regresa en línea recta.", facts: s => fx(s, 'corner', c => [['α', deg(M.cornerAngle(c))], ["360° − 2α", deg(M.deviationOf(M.cornerAngle(c)))]]) },
};
