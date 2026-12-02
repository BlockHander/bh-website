// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, UNIT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 1) => (x < -5e-4 ? '-' : '') + Math.abs(x).toFixed(n);
const g = x => +x.toFixed(2) + '';
const CL = M.CONV, DL = M.DIV, S = M.SURF, P = M.PAIR, PX = M.PAIR_EX;
const si = (O, so) => M.imageAt(O.f, so);
const mid = (X, [x0, x1]) => X + (x0 + x1) / 2 * UNIT;
const cases = O => `<table class="data">
        <tr><th><i>s</i><sub>o</sub> (cm)</th><th><i>s</i><sub>i</sub> (cm)</th><th><i>M</i></th><th>imagen</th></tr>
        ${O.stops.map(so => `<tr><td>${g(so)}</td><td>${f(si(O, so), 2)}</td><td>${f(M.magOf(O.f, so), 2)}</td><td>${M.kindOf(O.f, so)}</td></tr>`).join('')}
      </table>`;
const worked = (O, so) => String.raw`\begin{aligned}\frac{1}{s_i} &= \frac{1}{f} - \frac{1}{s_o} = \frac{1}{${t(O.f, 0)}} - \frac{1}{${g(so)}} \\ s_i &= ${t(si(O, so), 2)}\ \text{cm} \\ M &= -\frac{s_i}{s_o} = ${t(M.magOf(O.f, so), 2)}\end{aligned}`;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Refracción y lentes", sub: "superficies curvas, lentes delgadas y pares de lentes",
    body: `
      <p class="lede">Una lente son dos superficies curvas de vidrio. Cada una desvía la luz según la ley de Snell, y su curvatura se elige para que todos los rayos de un punto del objeto se desvíen hacia un punto de la imagen.</p>
      <p>En la figura una flecha roja se desliza por el eje de una lente convergente. Tres rayos desde su punta cruzan la lente y se juntan en la imagen azul, real e invertida mientras la flecha está fuera del foco, virtual y derecha cuando pasa al interior.</p>
      <p>Este capítulo construye la lente a partir de una superficie curva, halla su distancia focal a partir de su forma (la ecuación del fabricante de lentes), trabaja con la ecuación de las lentes delgadas para lentes convergentes y divergentes, y luego junta dos lentes, el comienzo de todo instrumento óptico.</p>
    `,
    cam: { target: [mid(ST.conv, CL.x), 0, 0], az: 4, el: 7, dist: 56 }, lit: 'clImage', look: {}, scene: 'conv',
    fig: "Una lente forma una imagen",
  },
  {
    kicker: '3.1', title: "Refracción en una superficie curva", sub: "una sola superficie ya forma una imagen",
    body: `
      <p class="lede">La luz de un punto en el aire llega al extremo redondeado de una varilla de vidrio. Cada rayo encuentra la superficie con su propio ángulo respecto a la normal, que apunta hacia el centro de curvatura, y se desvía según la ley de Snell. Cerca del eje, todos se desvían hacia un punto dentro del vidrio.</p>
      <p>Para rayos paraxiales, sen θ ≈ θ, y la geometría da una ecuación para una sola superficie esférica entre los índices <i>n</i><sub>1</sub> y <i>n</i><sub>2</sub>:</p>
      <div class="eq">${tex(String.raw`\frac{n_1}{s_o} + \frac{n_2}{s_i} = \frac{n_2 - n_1}{R}`)}</div>
      <p>Aquí <i>R</i> es positivo porque el centro de curvatura está en el vidrio, detrás de la superficie. Con <i>R</i> = +${S.R} cm, <i>n</i><sub>2</sub> = ${S.n2.toFixed(2)} y una fuente a ${S.ex} cm:</p>
      <div class="eq">${tex(String.raw`\frac{${S.n2.toFixed(2)}}{s_i} = \frac{${(S.n2 - S.n1).toFixed(2)}}{${S.R}} - \frac{${S.n1.toFixed(2)}}{${S.ex}} \quad\Rightarrow\quad s_i = ${M.SURF_EX.toFixed(0)}\ \text{cm}`)}</div>
      <p>La luz de muy lejos (<i>s</i><sub>o</sub> → ∞) enfoca en <i>n</i><sub>2</sub><i>R</i>/(<i>n</i><sub>2</sub> − <i>n</i><sub>1</sub>) = ${M.SURF_F2.toFixed(0)} cm dentro. La córnea del ojo funciona así: la mayor parte del enfoque del ojo la hace esta única superficie curva.</p>
      <p>Una superficie plana es el caso <i>R</i> → ∞, y da <i>s</i><sub>i</sub> = −(<i>n</i><sub>2</sub>/<i>n</i><sub>1</sub>)<i>s</i><sub>o</sub>: la <b>profundidad aparente</b>. Al mirar hacia el agua, un pez a ${M.FISH.depth} cm de profundidad parece estar a solo ${M.FISH_SEEN.toFixed(0)} cm (${M.FISH.depth} × ${M.N_AIR.toFixed(2)}/${M.N_WATER}), y por eso las albercas se ven menos profundas de lo que son.</p>
    `,
    cam: { target: [ST.surface + 1.3, 0, 0], az: 0, el: 6, dist: 44 }, lit: 'surfRays', look: {}, scene: 'surface',
    fig: "Una superficie curva de vidrio",
  },
  {
    kicker: '3.2', title: "La ecuación del fabricante de lentes", sub: "distancia focal a partir de la forma",
    body: `
      <p class="lede">Una lente delgada son dos superficies muy cercanas. La primera forma una imagen dentro del vidrio; esa imagen es el objeto de la segunda. Si se aplica dos veces la ecuación de una superficie, despreciando el espesor, se obtiene la <b>ecuación del fabricante de lentes</b>:</p>
      <div class="eq">${tex(String.raw`\frac{1}{f} = (n - 1)\left(\frac{1}{R_1} - \frac{1}{R_2}\right)`)}</div>
      <p>Cada <i>R</i> es positivo cuando su centro de curvatura queda más allá de la lente (del lado hacia donde sale la luz). Una lente biconvexa simétrica tiene <i>R</i><sub>1</sub> = +<i>R</i>, <i>R</i><sub>2</sub> = −<i>R</i>. Con <i>n</i> = ${M.LM.n.toFixed(2)} y <i>R</i> = ${M.LM.ex} cm:</p>
      <div class="eq">${tex(String.raw`\frac{1}{f} = ${(M.LM.n - 1).toFixed(2)}\left(\frac{1}{${M.LM.ex}} + \frac{1}{${M.LM.ex}}\right) \quad\Rightarrow\quad f = ${M.LM_EX.toFixed(0)}\ \text{cm}`)}</div>
      <p>Si aplanas un lado (<i>R</i><sub>2</sub> → ∞), <i>f</i> se duplica a ${M.PCX.toFixed(0)} cm. En la figura <i>R</i> baja de ${M.LM.hi} cm a ${M.LM.lo} cm y vuelve a subir; cuanto más curva es la lente, más cerca está su foco.</p>
      <p>El factor <i>n</i> − 1 es en realidad <i>n</i><sub>lente</sub>/<i>n</i><sub>entorno</sub> − 1. Si pones la misma lente bajo el agua, ese factor baja de ${(M.LM.n - 1).toFixed(2)} a ${(M.LM.n / M.N_WATER - 1).toFixed(3)}: su distancia focal crece a ${M.LM_WATER.toFixed(0)} cm. Por eso tus ojos, que dependen del salto de índice entre el aire y el tejido de la córnea, ven borroso bajo el agua sin gafas de natación.</p>
      <p>Los ópticos dan la <b>potencia</b> en lugar de la distancia focal: <i>P</i> = 1/<i>f</i> en dioptrías (D) cuando <i>f</i> está en metros. La lente de ${M.LM_EX.toFixed(0)} cm es de +${M.power(M.LM_EX).toFixed(0)} D.</p>
    `,
    cam: { target: [ST.lensmaker + 3, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'lmFocus', look: {}, scene: 'lensmaker',
    fig: "La distancia focal de una lente a partir de su curvatura",
  },
  {
    kicker: '3.3', title: "Lentes convergentes", sub: "la ecuación de las lentes delgadas",
    body: `
      <p class="lede">Una lente delgada obedece la misma ecuación que un espejo, con la imagen ahora del otro lado cuando es real:</p>
      <div class="eq">${tex(String.raw`\frac{1}{s_o} + \frac{1}{s_i} = \frac{1}{f}, \qquad M = -\frac{s_i}{s_o}`)}</div>
      <p>Tres rayos principales ubican la imagen: paralelo al eje, que sale por el foco lejano; por el foco cercano, que sale paralelo; por el centro, que sigue recto (allí las caras son paralelas y la lente es delgada). Para <i>f</i> = +${CL.f} cm y un objeto a ${g(CL.ex)} cm:</p>
      <div class="eq">${tex(worked(CL, CL.ex))}</div>
      ${cases(CL)}
      <p>Fuera de 2<i>f</i>: real, invertida, reducida, como en una cámara o en el ojo. Entre <i>f</i> y 2<i>f</i>: real, invertida, ampliada, como en un proyector. Dentro de <i>f</i>: virtual, derecha, ampliada, una lupa.</p>
    `,
    cam: { target: [mid(ST.conv, CL.x), 0, 0], az: 4, el: 7, dist: 56 }, lit: 'clRay1', look: {}, scene: 'conv',
    fig: "Una lente convergente",
  },
  {
    kicker: '3.4', title: "Lentes divergentes", sub: "más delgada en el centro, siempre virtual",
    body: `
      <p class="lede">Una lente <b>divergente</b> es más delgada en el centro. Según la ecuación del fabricante de lentes, su distancia focal es negativa: los rayos paralelos se abren como si vinieran del foco del lado cercano. Aquí <i>f</i> = ${f(DL.f, 0)} cm.</p>
      <p>Los rayos principales: paralelo de entrada, sale como si viniera del <i>F</i> cercano; dirigido al <i>F</i> lejano, sale paralelo; por el centro, sigue recto. Los rayos que salen nunca se juntan; al prolongarlos hacia atrás (línea punteada) se juntan del lado del objeto. Para un objeto a ${g(DL.ex)} cm:</p>
      <div class="eq">${tex(worked(DL, DL.ex))}</div>
      ${cases(DL)}
      <p>Para cualquier objeto real, la imagen es <b>virtual, derecha y reducida</b>, entre la lente y <i>F</i>. Los lentes para la miopía son divergentes: esta lente es de ${f(M.power(DL.f), 0)} D (capítulo 4).</p>
    `,
    cam: { target: [mid(ST.div, DL.x), 0, 0], az: 4, el: 7, dist: 54 }, lit: 'dlImage', look: {}, scene: 'div',
    fig: "Una lente divergente",
  },
  {
    kicker: '3.5', title: "Sistemas de dos lentes", sub: "la imagen de una lente es el objeto de la siguiente",
    body: `
      <p class="lede">Con dos lentes, halla la imagen de la primera y trátala como el objeto de la segunda. Los aumentos se multiplican.</p>
      <p>En la figura la lente 1 (<i>f</i><sub>1</sub> = +${P.f1} cm) tiene un objeto a ${P.so1} cm frente a ella, así que su imagen está a ${f(PX.si1, 0)} cm, invertida, <i>M</i><sub>1</sub> = ${f(PX.m1, 0)}. La lente 2 (<i>f</i><sub>2</sub> = +${P.f2} cm) está ${P.ex} cm detrás de la lente 1, así que esa imagen queda a ${f(PX.so2, 0)} cm frente a ella:</p>
      <div class="eq">${tex(String.raw`\frac{1}{s_{i2}} = \frac{1}{${P.f2}} - \frac{1}{${f(PX.so2, 0)}} \;\Rightarrow\; s_{i2} = ${f(PX.si2, 0)}\ \text{cm}, \qquad M = M_1 M_2 = (${t(PX.m1, 0)})(${t(PX.m2, 0)}) = ${t(PX.m, 0)}`)}</div>
      <p>La imagen final es real, derecha y del doble de altura que el objeto, a ${f(PX.x2, 0)} cm de la lente 1. Cuando la lente 2 se mueve entre ${P.lo} y ${P.hi} cm, la primera imagen se queda en su lugar y la final se desliza y cambia de tamaño.</p>
      <p>Las lentes delgadas en contacto simplemente suman sus potencias, <i>P</i> = <i>P</i><sub>1</sub> + <i>P</i><sub>2</sub>: una lente de +${M.power(M.TOUCH.f1).toFixed(0)} D junto a una de ${f(M.power(M.TOUCH.f2), 0)} D actúa como una de +${M.power(M.TOUCH_F).toFixed(0)} D, <i>f</i> = ${M.TOUCH_F.toFixed(1)} cm. Separadas por <i>d</i>, la distancia focal del par es</p>
      <div class="eq">${tex(String.raw`\frac{1}{f} = \frac{1}{f_1} + \frac{1}{f_2} - \frac{d}{f_1 f_2}`)}</div>
    `,
    cam: { target: [ST.pair + 5, 0, 0], az: 0, el: 6, dist: 50 }, lit: 'image2', look: {}, scene: 'pair',
    fig: "Dos lentes en fila",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cm = x => `${f(x)} cm`;
const fx = (s, k, fn) => fn(M.T(s, k));
const imgFacts = (scene, O) => s => fx(s, scene, c => { const so = M.soOf(scene, c), i = si(O, so); return Number.isFinite(i) && Math.abs(i) < 1e4 ? [["<i>s</i><sub>o</sub>", cm(so)], ["<i>s</i><sub>i</sub>", cm(i)], ['M', M.magOf(O.f, so).toFixed(2)], ['image', M.kindOf(O.f, so)]] : [["<i>s</i><sub>o</sub>", cm(so)], ['image', M.kindOf(O.f, so)]]; });
function imagePlates(p, scene, O, optic, rays) {
  return {
    [`${p}Optic`]: { text: optic, facts: () => [['f', cm(O.f)], ['P', `${f(M.power(O.f), 0)} D`]] },
    [`${p}Object`]: { text: `El objeto: una flecha roja de ${O.h} cm de alto sobre el eje. Se desliza hacia dentro y hacia fuera, y se detiene en ${O.stops.map(g).join(', ')} cm.`, facts: s => fx(s, scene, c => [["<i>s</i><sub>o</sub>", cm(M.soOf(scene, c))], ["<i>h</i><sub>o</sub>", cm(O.h)]]) },
    [`${p}Image`]: { text: "La imagen de la punta de la flecha está donde se encuentran los rayos que salen de la punta (real, línea continua) o de donde parecen venir al trazarlos hacia atrás (virtual, tenue).", facts: imgFacts(scene, O) },
    [`${p}Ray1`]: { text: rays[0], facts: imgFacts(scene, O) },
    [`${p}Ray2`]: { text: rays[1], facts: imgFacts(scene, O) },
    [`${p}Ray3`]: { text: rays[2], facts: imgFacts(scene, O) },
  };
}
export const PLATES = {
  rod: { text: `Una varilla de vidrio, de índice ${S.n2.toFixed(2)}, con un extremo redondeado de radio ${S.R} cm cuyo centro queda dentro del vidrio.`, facts: () => [['n₂', S.n2.toFixed(2)], ['R', cm(S.R)], ['F′', cm(M.SURF_F2)]] },
  surfObject: { text: "Una fuente puntual sobre el eje, en el aire. Sus rayos se abren hacia el vidrio.", facts: s => fx(s, 'surface', c => [["<i>s</i><sub>o</sub>", cm(M.surfSo(c))]]) },
  surfImage: { text: "La imagen: el punto del vidrio donde se juntan los rayos refractados.", facts: s => fx(s, 'surface', c => [["<i>s</i><sub>i</sub>", cm(M.surfImage(M.surfSo(c)))]]) },
  surfRays: { text: "Rayos de la fuente. Cada uno se desvía según la ley de Snell respecto a su propia normal, que apunta al centro de curvatura; cerca del eje, todos se juntan en la imagen.", facts: s => fx(s, 'surface', c => { const so = M.surfSo(c); return [["<i>s</i><sub>o</sub>", cm(so)], ["<i>s</i><sub>i</sub>", cm(M.surfImage(so))]]; }) },
  lmLens: { text: `Una lente biconvexa simétrica, de índice ${M.LM.n.toFixed(2)}. Sus caras se curvan más y se engrosa al disminuir R.`, facts: s => fx(s, 'lensmaker', c => [["R₁ = −R₂", cm(M.lmR(c))]]) },
  lmFocus: { text: "El foco: donde se cruzan, después de la lente, los rayos paralelos al eje.", facts: s => fx(s, 'lensmaker', c => { const R = M.lmR(c), fl = M.lensmaker(M.LM.n, R, -R); return [['f', cm(fl)], ['P', `${M.power(fl).toFixed(1)} D`]]; }) },
  lmRays: { text: "Rayos paralelos al eje, cada uno desviado en la lente hacia el foco.", facts: s => fx(s, 'lensmaker', c => { const R = M.lmR(c); return [['f', cm(M.lensmaker(M.LM.n, R, -R))]]; }) },
  ...imagePlates('cl', 'conv', CL, `Una lente convergente delgada, f = +${g(CL.f)} cm: un foco a ${g(CL.f)} cm de cada lado.`,
    ["Llega paralelo al eje y sale por el foco lejano (o como si viniera del cercano, para un objeto dentro de F).", "Pasa por el foco cercano (o viene en su dirección) y sale paralelo al eje.", "Pasa por el centro de la lente, donde sus caras son paralelas, y sigue recto."]),
  ...imagePlates('dl', 'div', DL, `Una lente divergente delgada, f = ${f(DL.f, 0)} cm.`,
    ["Llega paralelo al eje y sale como si viniera del foco cercano.", "Se dirige hacia el foco lejano y sale paralelo al eje.", "Pasa por el centro de la lente y sigue recto."]),
  lens1: { text: `Lente 1, convergente, f₁ = +${P.f1} cm.`, facts: () => [['f₁', cm(P.f1)], ["<i>s</i><sub>o1</sub>", cm(P.so1)], ["<i>s</i><sub>i1</sub>", cm(PX.si1)]] },
  lens2: { text: `Lente 2, convergente, f₂ = +${P.f2} cm. Se desliza entre ${P.lo} y ${P.hi} cm de la lente 1.`, facts: s => fx(s, 'pair', c => { const d = M.pairD(c), r = M.pairImage(d); return [['d', cm(d)], ["<i>s</i><sub>o2</sub>", cm(r.so2)], ["<i>s</i><sub>i2</sub>", cm(r.si2)]]; }) },
  pairObject: { text: `El objeto, de ${P.h} cm de alto, a ${P.so1} cm frente a la lente 1.`, facts: () => [['h', cm(P.h)]] },
  image1: { text: "La imagen que forma la lente 1: real, invertida, del mismo tamaño. La lente 2 la ve como su objeto.", facts: () => [['at', cm(PX.si1)], ['M₁', f(PX.m1, 2)]] },
  image2: { text: "La imagen final, formada por la lente 2 a partir de la primera imagen. Invertida dos veces, queda derecha.", facts: s => fx(s, 'pair', c => { const r = M.pairImage(M.pairD(c)); return [["desde la lente 1", cm(r.x2)], ['M', f(r.m, 2)]]; }) },
  pairRays: { text: "Tres rayos desde la punta del objeto, trazados a través de ambas lentes. Se cruzan en la primera imagen y de nuevo en la final.", facts: () => [] },
};
