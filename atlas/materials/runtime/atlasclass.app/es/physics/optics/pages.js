// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, UNIT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);           // true minus sign
const t = (x, n = 1) => (x < -5e-4 ? '-' : '') + Math.abs(x).toFixed(n);           // the same, for inside tex
const g = x => +x.toFixed(2) + '';                                                  // 22.5, 10, 6.67
const CV = M.CONCAVE, CX = M.CONVEX, CL = M.CONV, DL = M.DIV, S = M.SNELL;
const si = (O, so) => M.imageAt(O.f, so), mg = (O, so) => Math.abs(si(O, so) / so);
// where a board's middle sits, for the camera
const mid = (X, [x0, x1]) => X + (x0 + x1) / 2 * UNIT;
// the cases as the object slides: s_o, s_i, |M| and what kind of image
const cases = O => `<table class="data">
        <tr><th><i>s</i><sub>o</sub> (cm)</th><th><i>s</i><sub>i</sub> (cm)</th><th>|<i>M</i>|</th><th>imagen</th></tr>
        ${O.stops.map(so => `<tr><td>${g(so)}</td><td>${f(si(O, so))}</td><td>${mg(O, so).toFixed(2)}</td><td>${M.kindOf(O.f, so)}</td></tr>`).join('')}
      </table>`;
// the worked mirror / lens equation for object distance so
const worked = (O, so) => String.raw`\begin{aligned}\frac{1}{s_i} &= \frac{1}{f} - \frac{1}{s_o} = \frac{1}{${t(O.f, 0)}} - \frac{1}{${g(so)}} \\ s_i &= ${t(si(O, so))}\ \text{cm} \\ |M| &= \left|\frac{s_i}{s_o}\right| = \frac{${f(Math.abs(si(O, so)))}}{${g(so)}} = ${mg(O, so).toFixed(2)}\end{aligned}`;

export const PAGES = [
  {
    kicker: "Capítulo 17", title: "Óptica geométrica", sub: "espejos, refracción y lentes",
    body: `
      <p class="lede">La luz de cada punto de un objeto se esparce en líneas rectas. Un espejo o una lente dobla esas líneas para que la luz de cada punto vuelva a juntarse, o lo parezca: ese lugar de encuentro es una imagen.</p>
      <p>En la figura, una flecha roja se desliza por el eje de una lente convergente. Tres rayos desde su punta atraviesan la lente y se encuentran del otro lado, donde la imagen azul queda de cabeza. Acerca el objeto más allá del foco y los rayos ya no se encuentran; si se trazan hacia atrás, parecen venir de una imagen derecha del mismo lado que el objeto.</p>
      <p>Este capítulo trata la luz como rayos: cómo se refleja, cómo se dobla al pasar de un material a otro y cómo los espejos y las lentes usan ambas cosas para formar imágenes, que se hallan con diagramas de rayos y con una sola ecuación.</p>`,
    cam: { target: [mid(ST.conv, CL.x), 0, 0], az: 4, el: 7, dist: 48 }, lit: 'clImage', look: {}, scene: 'conv',
    fig: "Una lente forma una imagen",
  },
  {
    kicker: '17.1', title: "Reflexión", sub: "el ángulo de entrada es igual al de salida",
    body: `
      <p class="lede">La luz viaja hacia fuera desde una fuente como una onda. Un <b>rayo</b> es una línea dibujada en la dirección en que viaja la onda, perpendicular a sus frentes de onda. Un rayo láser es casi un solo rayo.</p>
      <p>Los rayos describen bien la luz siempre que las aberturas y los objetos que encuentra sean mucho mayores que su longitud de onda. Fallan donde la luz se dobla alrededor de los bordes o se superpone consigo misma (difracción e interferencia); para eso se necesita el modelo ondulatorio.</p>
      <p>Cuando la luz se refleja en una superficie, los ángulos se miden desde la <b>normal</b>, la línea perpendicular a la superficie en el punto donde incide el rayo. La <b>ley de la reflexión</b>:</p>
      <div class="eq">${tex(String.raw`\theta_i = \theta_r`)}</div>
      <p>El rayo incidente, la normal y el rayo reflejado están en un mismo plano. Un rayo que incide a ${f(M.REFL_EX, 0)}° de la normal sale a ${f(M.REFL_EX, 0)}° de ella del otro lado, así que el rayo gira ${f(180 - 2 * M.REFL_EX, 0)}° entre que entra y que sale.</p>
      <p>Una superficie lisa, como un espejo o el agua en calma, tiene la misma normal en todas partes, así que un haz paralelo sale todavía paralelo: <b>reflexión especular</b>, que forma imágenes. Una superficie rugosa, como el papel, tiene una normal distinta bajo cada rayo. Cada rayo sigue cumpliendo θ<sub>i</sub> = θ<sub>r</sub>, pero salen en todas direcciones: <b>reflexión difusa</b>, que permite ver la superficie desde cualquier lugar pero no forma imagen.</p>`,
    cam: { target: [ST.refl + 0.6, 1.8, 0], az: 0, el: 8, dist: 50 }, lit: 'reflNormal', look: {}, scene: 'refl',
    fig: "Reflexión especular y difusa",
  },
  {
    kicker: '17.2', title: "Imágenes en un espejo plano", sub: "tan atrás como adelante",
    body: `
      <p class="lede">Los rayos salen de la punta del objeto en todas direcciones. Cada uno que incide en un espejo plano se refleja con θ<sub>i</sub> = θ<sub>r</sub>, y los rayos reflejados se separan.</p>
      <p>Un ojo que los capta los traza hacia atrás en líneas rectas, y todos parecen venir de un punto detrás del espejo. Ese punto es la punta de la <b>imagen</b>. A él no llega luz alguna, así que es una imagen <b>virtual</b>: no podría captarse en una pantalla colocada ahí.</p>
      <p>La geometría de los ángulos iguales coloca la imagen exactamente tan atrás del espejo como el objeto está adelante, y la hace del mismo tamaño y derecha:</p>
      <div class="eq">${tex(String.raw`s_i = -s_o, \qquad |M| = \left|\frac{h_i}{h_o}\right| = 1`)}</div>
      <p>El signo menos es la convención de signos para una imagen detrás de un espejo: una imagen <b>virtual</b> tiene distancia imagen negativa. Un objeto a ${f(M.PLANE.ex, 0)} cm frente a un espejo plano tiene su imagen en <i>s</i><sub>i</sub> = ${f(-M.PLANE.ex, 0)} cm, a ${f(M.PLANE.ex, 0)} cm detrás del vidrio. Un espejo plano es un espejo esférico de radio infinito, así que su distancia focal también es infinita y 1/<i>f</i> = 0.</p>`,
    cam: { target: [mid(ST.plane, M.PLANE.x), 0, 0], az: 4, el: 7, dist: 44 }, lit: 'plImage', look: {}, scene: 'plane',
    fig: "Un espejo plano",
  },
  {
    kicker: '17.3', title: "Espejos cóncavos", sub: "un espejo convergente y dónde queda su imagen",
    body: `
      <p class="lede">Un espejo <b>cóncavo</b> está curvado como el interior de una cuchara: es parte de una esfera de radio <i>R</i> con su centro <i>C</i> frente al espejo. Los rayos que llegan paralelos al eje se reflejan pasando por un punto, el <b>foco</b> <i>F</i>, a la mitad del camino hacia <i>C</i>:</p>
      <div class="eq">${tex(String.raw`f \approx \frac{R}{2} = \frac{${g(M.R_MIRROR)}\ \text{cm}}{2} = ${g(CV.f)}\ \text{cm}`)}</div>
      <p>Tres <b>rayos principales</b> desde la punta del objeto ubican la imagen: uno paralelo al eje se refleja pasando por <i>F</i>; uno que pasa por <i>F</i> se refleja paralelo; uno dirigido al centro del espejo se refleja con el mismo ángulo al otro lado del eje. Donde se cruzan está la imagen. Con dos basta; el tercero sirve de comprobación.</p>
      <p>La <b>ecuación del espejo</b> da la misma respuesta con aritmética:</p>
      <div class="eq">${tex(String.raw`\begin{gathered}\frac{1}{s_i} + \frac{1}{s_o} = \frac{1}{f} \\ |M| = \left|\frac{h_i}{h_o}\right| = \left|\frac{s_i}{s_o}\right|\end{gathered}`)}</div>
      <p>Un espejo cóncavo tiene <i>f</i> > 0. Una <i>s</i><sub>i</sub> positiva es una imagen <b>real</b> frente al espejo, donde la luz realmente se encuentra, y está invertida; una <i>s</i><sub>i</sub> negativa es una imagen virtual detrás de él, derecha. <b>Ejemplo:</b> un objeto a ${g(CV.ex)} cm:</p>
      <div class="eq">${tex(worked(CV, CV.ex))}</div>
      ${cases(CV)}
      <p>Lejos, la imagen es pequeña y está cerca de <i>F</i>. En <i>C</i> es del mismo tamaño. Entre <i>C</i> y <i>F</i> está ampliada y lejana; en <i>F</i> los rayos salen paralelos y no hay imagen. Dentro de <i>F</i> la imagen es virtual, derecha y ampliada: un espejo de afeitar.</p>`,
    cam: { target: [mid(ST.concave, CV.x), 0, 0], az: 4, el: 7, dist: 44 }, lit: 'cvImage', look: {}, scene: 'concave',
    fig: "Un espejo cóncavo",
  },
  {
    kicker: '17.4', title: "Espejos convexos", sub: "un espejo divergente: siempre pequeña y derecha",
    body: `
      <p class="lede">Un espejo <b>convexo</b> se abomba hacia el objeto, como el dorso de una cuchara. Su centro y su foco están detrás de él, así que su distancia focal es negativa: aquí <i>f</i> = ${f(CX.f, 0)} cm.</p>
      <p>Los rayos paralelos se reflejan separándose, como si vinieran de <i>F</i> detrás del espejo. Los rayos principales funcionan igual con ese cambio: un rayo paralelo al eje sale como si viniera de <i>F</i>; un rayo dirigido hacia <i>F</i> sale paralelo; un rayo dirigido al centro sale con el mismo ángulo. Los rayos reflejados nunca se encuentran. Trazados hacia atrás (líneas punteadas), se encuentran detrás del espejo.</p>
      <p><b>Ejemplo:</b> un objeto a ${g(CX.ex)} cm frente al espejo:</p>
      <div class="eq">${tex(worked(CX, CX.ex))}</div>
      ${cases(CX)}
      <p>Donde sea que esté el objeto, la imagen es <b>virtual, derecha y reducida</b>, entre el espejo y <i>F</i>. Por eso los espejos convexos se usan en los coches y en las tiendas: muestran un campo de visión amplio en una imagen pequeña.</p>
      <p>Un espejo plano queda entre los dos tipos: al crecer <i>R</i> sin límite, <i>f</i> también, y la ecuación del espejo da <i>s</i><sub>i</sub> = −<i>s</i><sub>o</sub>.</p>`,
    cam: { target: [mid(ST.convex, CX.x), 0, 0], az: -4, el: 7, dist: 46 }, lit: 'cxImage', look: {}, scene: 'convex',
    fig: "Un espejo convexo",
  },
  {
    kicker: '17.5', title: "Refracción", sub: "n = c/v y la ley de Snell",
    body: `
      <p class="lede">La luz es más lenta en un material que en el vacío. El <b>índice de refracción</b> compara las dos rapideces:</p>
      <div class="eq">${tex(String.raw`n = \frac{c}{v}`)}</div>
      <p>con <i>c</i> = ${(M.C_LIGHT / 1e8).toFixed(2)} × 10<sup>8</sup> m/s. El aire tiene <i>n</i> ≈ ${M.N_AIR.toFixed(2)}, el agua ${M.N_WATER.toFixed(2)}, el vidrio cerca de ${M.N_GLASS.toFixed(2)}. En este vidrio la luz viaja a ${(M.C_LIGHT / 1e8).toFixed(2)} × 10<sup>8</sup> / ${M.N_GLASS.toFixed(2)} = ${(M.V_GLASS / 1e8).toFixed(2)} × 10<sup>8</sup> m/s. En la figura, las cuentas de luz llegan a un ritmo constante pero se amontonan en el vidrio, donde son más lentas.</p>
      <p>Un rayo que pasa a un material nuevo con cierto ángulo cambia de dirección: <b>refracción</b>. Los ángulos, medidos desde la normal, cumplen la <b>ley de Snell</b>:</p>
      <div class="eq">${tex(String.raw`n_1 \sin\theta_1 = n_2 \sin\theta_2`)}</div>
      <p>Al entrar en un material de <i>n</i> mayor (más lento), el rayo se dobla <b>hacia</b> la normal; al entrar en uno de <i>n</i> menor, <b>se aleja</b> de ella. Un rayo a lo largo de la normal pasa derecho. En cada frontera también se refleja algo de luz.</p>
      <p><b>Ejemplo:</b> la luz en el aire incide en el vidrio a ${f(S.ex, 0)}°:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\sin\theta_2 &= \frac{n_1\sin\theta_1}{n_2} = \frac{(${S.n1.toFixed(2)})\sin ${f(S.ex, 0)}^\circ}{${S.n2.toFixed(2)}} = ${(M.sind(S.ex) / S.n2).toFixed(3)} \\ \theta_2 &= ${M.SNELL_EX2.toFixed(1)}^\circ\end{aligned}`)}</div>`,
    cam: { target: [ST.snell, -0.2, 0], az: 4, el: 8, dist: 38 }, lit: 'snOut', look: {}, scene: 'snell',
    fig: "Del aire al vidrio",
  },
  {
    kicker: '17.6', title: "Reflexión interna total", sub: "pasado el ángulo crítico, no sale luz",
    body: `
      <p class="lede">Ahora manda la luz en sentido contrario, del vidrio (<i>n</i><sub>1</sub> = ${M.N_GLASS.toFixed(2)}) hacia el aire (<i>n</i><sub>2</sub> = ${M.N_AIR.toFixed(2)}). Se dobla alejándose de la normal, así que el rayo refractado siempre queda más lejos de la normal que el rayo de adentro.</p>
      <p>Al crecer θ<sub>1</sub>, θ<sub>2</sub> llega a 90°: el rayo refractado roza la superficie. Ese θ<sub>1</sub> es el <b>ángulo crítico</b>. Al hacer θ<sub>2</sub> = 90° en la ley de Snell:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n_1 \sin\theta_c &= n_2 \sin 90^\circ \\ \sin\theta_c &= \frac{n_2}{n_1} = \frac{${M.N_AIR.toFixed(2)}}{${M.N_GLASS.toFixed(2)}} \\ \theta_c &= ${M.CRIT.toFixed(1)}^\circ\end{aligned}`)}</div>
      <p>Pasado el ángulo crítico, la ley de Snell no tiene solución (sin θ<sub>2</sub> excedería 1). No sale luz: toda ella se refleja de vuelta en el vidrio. Eso es la <b>reflexión interna total</b>. En la figura, el rayo reflejado es tenue por debajo de ${M.CRIT.toFixed(1)}° y se lleva toda la luz más allá de ese ángulo.</p>
      <p>Solo puede ocurrir cuando la luz se dirige hacia un material de índice <b>menor</b>: del aire al vidrio, sin θ<sub>2</sub> es siempre menor que 1. Del agua al aire, θ<sub>c</sub> = ${M.CRIT_WATER.toFixed(1)}°. Las fibras ópticas atrapan la luz por reflexión interna total y la hacen rebotar a lo largo del vidrio durante kilómetros.</p>`,
    cam: { target: [ST.tir, 0, 0], az: -4, el: 8, dist: 36 }, lit: 'tirBack', look: {}, scene: 'tir',
    fig: "Del vidrio al aire, pasado el ángulo crítico",
  },
  {
    kicker: '17.7', title: "Lentes convergentes", sub: "lentes delgadas: imágenes reales y lupas",
    body: `
      <p class="lede">Una lente refracta la luz dos veces, al entrar y al salir. Una lente <b>convergente</b> es más gruesa en el centro: los rayos que llegan paralelos al eje se doblan y se encuentran en el foco <i>F</i> del otro lado. Una lente tiene un foco a cada lado, a la misma distancia <i>f</i> de su centro. En una lente <b>delgada</b>, ambas desviaciones se dibujan en la línea central de la lente.</p>
      <p>Los tres rayos principales: paralelo al eje, sale por el <i>F</i> lejano; por el <i>F</i> cercano, sale paralelo; por el centro, sigue derecho. La <b>ecuación de las lentes delgadas</b> es otra vez la del espejo:</p>
      <div class="eq">${tex(String.raw`\frac{1}{s_i} + \frac{1}{s_o} = \frac{1}{f}, \qquad |M| = \left|\frac{s_i}{s_o}\right|`)}</div>
      <p>Una lente convergente tiene <i>f</i> > 0. Una <i>s</i><sub>i</sub> positiva es una imagen real e invertida del otro lado; una negativa es virtual y derecha, del lado del objeto. <b>Ejemplo:</b> <i>f</i> = ${g(CL.f)} cm, objeto a ${g(CL.ex)} cm:</p>
      <div class="eq">${tex(worked(CL, CL.ex))}</div>
      ${cases(CL)}
      <p>Los proyectores y las cámaras usan la imagen real. Con el objeto dentro de <i>F</i> (${g(CL.ex2)} cm), <i>s</i><sub>i</sub> = ${f(si(CL, CL.ex2))} cm: la lente es una lupa y muestra una imagen derecha ${mg(CL, CL.ex2).toFixed(0)} veces más alta.</p>`,
    cam: { target: [mid(ST.conv, CL.x), 0, 0], az: -4, el: 7, dist: 51 }, lit: 'clRay2', look: {}, scene: 'conv',
    fig: "Una lente convergente",
  },
  {
    kicker: '17.8', title: "Lentes divergentes", sub: "más delgadas en el centro: siempre virtual",
    body: `
      <p class="lede">Una lente <b>divergente</b> es más delgada en el centro. Los rayos que llegan paralelos al eje se separan como si vinieran del foco del lado cercano, así que su distancia focal es negativa: aquí <i>f</i> = ${f(DL.f, 0)} cm.</p>
      <p>Los rayos principales: paralelo al eje, sale como si viniera del <i>F</i> cercano; dirigido al <i>F</i> lejano, sale paralelo; por el centro, sigue derecho. Los rayos que salen nunca se encuentran, pero trazados hacia atrás (líneas punteadas) se encuentran del lado del objeto.</p>
      <p><b>Ejemplo:</b> un objeto a ${g(DL.ex)} cm de la lente:</p>
      <div class="eq">${tex(worked(DL, DL.ex))}</div>
      ${cases(DL)}
      <p>Como un espejo convexo, una lente divergente sola siempre forma una imagen <b>virtual, derecha y reducida</b>, entre la lente y <i>F</i>. Las lentes para la miopía son divergentes.</p>
      <p>La misma ecuación y las mismas reglas de signos sirven para los cuatro casos: un espejo cóncavo y una lente convergente tienen <i>f</i> > 0; un espejo convexo y una lente divergente tienen <i>f</i> < 0; y una imagen virtual siempre tiene <i>s</i><sub>i</sub> < 0.</p>`,
    cam: { target: [mid(ST.div, DL.x), 0, 0], az: 4, el: 7, dist: 44 }, lit: 'dlImage', look: {}, scene: 'div',
    fig: "Una lente divergente",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cm = x => `${f(x)} cm`;
const imgFacts = (scene, O) => s => { const so = M.soOf(scene, s.c), i = si(O, so); return Number.isFinite(i) && Math.abs(i) < 1e4 ? [['s_o', cm(so)], ['s_i', cm(i)], ['|M|', mg(O, so).toFixed(2)], ['image', M.kindOf(O.f, so)]] : [['s_o', cm(so)], ['image', M.kindOf(O.f, so)]]; };
const objFacts = (scene, O) => s => [['s_o', cm(M.soOf(scene, s.c))], ['h_o', cm(O.h)]];
function imagePlates(p, scene, O, optic, rays) {
  return {
    [`${p}Optic`]: { text: optic, facts: () => [['f', cm(O.f)], ...(scene === 'concave' || scene === 'convex' ? [['R', cm(M.R_MIRROR)]] : [])] },
    [`${p}Object`]: { text: `El objeto: una flecha roja de ${O.h} cm de alto sobre el eje. Se desliza hacia dentro y hacia fuera, y se detiene en ${O.stops.map(g).join(', ')} cm.`, facts: objFacts(scene, O) },
    [`${p}Image`]: { text: "La imagen de la punta de la flecha está donde se encuentran los rayos que salen de la punta (real, línea continua) o de donde parecen venir al trazarlos hacia atrás (virtual, tenue).", facts: imgFacts(scene, O) },
    [`${p}Ray1`]: { text: rays[0], facts: imgFacts(scene, O) },
    [`${p}Ray2`]: { text: rays[1], facts: imgFacts(scene, O) },
    [`${p}Ray3`]: { text: rays[2], facts: imgFacts(scene, O) },
  };
}
const deg = x => `${x.toFixed(1)}°`;
export const PLATES = {
  smooth: { text: "Una superficie lisa y pulida: su normal apunta en la misma dirección en todas partes, así que un haz paralelo se refleja como haz paralelo. Esto es la reflexión especular, y forma imágenes.", facts: s => [['θ_i', deg(M.reflTheta(s.c))], ['θ_r', deg(M.reflTheta(s.c))]] },
  rough: { text: "Una superficie rugosa, dibujada como facetas inclinadas. Cada rayo cumple θ_i = θ_r con la normal de su propia faceta, así que un haz paralelo se dispersa. Esto es la reflexión difusa.", facts: () => [] },
  specRays: { text: "Cuatro rayos paralelos sobre el espejo. Todos inciden en la superficie con el mismo ángulo y salen con el mismo ángulo, todavía paralelos.", facts: s => [["θ_i = θ_r", deg(M.reflTheta(s.c))]] },
  diffRays: { text: "Los mismos cuatro rayos paralelos sobre la superficie rugosa. La ley de la reflexión se cumple para cada rayo; solo cambian las normales.", facts: () => [] },
  reflNormal: { text: "La normal: perpendicular a la superficie en el punto donde incide el rayo. El ángulo de incidencia (rojo) y el ángulo de reflexión (azul) se miden desde ella, no desde la superficie.", facts: s => [['θ_i', deg(M.reflTheta(s.c))], ['θ_r', deg(M.reflTheta(s.c))]] },
  plMirror: { text: "Un espejo plano. Su distancia focal es infinita (1/f = 0), así que la ecuación del espejo da s_i = −s_o.", facts: () => [['f', '∞']] },
  plObject: { text: `El objeto: una flecha roja de ${M.PLANE.h} cm de alto, que se desliza entre ${M.PLANE.lo} y ${M.PLANE.hi} cm del espejo.`, facts: s => [['s_o', cm(M.planeSo(s.c))]] },
  plImage: { text: "La imagen: virtual (no llega luz a ella), derecha, del mismo tamaño, tan atrás del espejo como el objeto está adelante.", facts: s => [['s_i', cm(-M.planeSo(s.c))], ['|M|', '1.00']] },
  plRays: { text: "Tres rayos desde la punta de la flecha. Cada uno se refleja con θ_r = θ_i, y se separan. Trazados hacia atrás (líneas punteadas), los tres se encuentran en la punta de la imagen.", facts: s => [['s_o', cm(M.planeSo(s.c))]] },
  ...imagePlates('cv', 'concave', CV, `Un espejo cóncavo, parte de una esfera de radio ${g(M.R_MIRROR)} cm. Los rayos paralelos al eje se reflejan pasando por F, a ${g(CV.f)} cm al frente.`,
    ["Llega paralelo al eje y se refleja pasando por F (o, con el objeto dentro de F, se aleja como si viniera de un punto detrás).", "Pasa por F (o, con el objeto dentro de F, viene en la dirección de F) y se refleja paralelo al eje.", "Incide en el vértice, el centro del espejo, donde la normal es el eje, así que se refleja con el mismo ángulo al otro lado."]),
  ...imagePlates('cx', 'convex', CX, `Un espejo convexo, de radio ${g(M.R_MIRROR)} cm, con su foco a ${g(-CX.f)} cm detrás de él: f = ${f(CX.f, 0)} cm.`,
    ["Llega paralelo al eje y se refleja como si viniera de F detrás del espejo.", "Se dirige hacia F detrás del espejo y se refleja paralelo al eje.", "Incide en el vértice y se refleja con el mismo ángulo al otro lado del eje."]),
  ...imagePlates('cl', 'conv', CL, `Una lente convergente delgada, f = +${g(CL.f)} cm: un foco a ${g(CL.f)} cm de cada lado.`,
    ["Llega paralelo al eje y sale por el foco lejano (o como si viniera de él, para un objeto dentro de F).", "Pasa por el foco cercano (o viene en su dirección) y sale paralelo al eje.", "Pasa por el centro de la lente, donde sus caras son paralelas, y sigue derecho."]),
  ...imagePlates('dl', 'div', DL, `Una lente divergente delgada, f = ${f(DL.f, 0)} cm.`,
    ["Llega paralelo al eje y sale como si viniera del foco cercano.", "Se dirige hacia el foco lejano y sale paralelo al eje.", "Pasa por el centro de la lente y sigue derecho."]),
  glass: { text: `Vidrio, n = ${M.N_GLASS.toFixed(2)}: la luz lo atraviesa a c/n = ${(M.V_GLASS / 1e8).toFixed(2)} × 10⁸ m/s. Las cuentas de luz siguen llegando al mismo ritmo, así que se amontonan más donde son más lentas.`, facts: () => [['n', M.N_GLASS.toFixed(2)], ['v', `${(M.V_GLASS / 1e8).toFixed(2)} × 10⁸ m/s`]] },
  snNormal: { text: "La normal en el punto donde cruza el rayo. Ambos ángulos se miden desde ella.", facts: s => { const a = M.snellTheta(s.c); return [['θ₁', deg(a)], ['θ₂', deg(M.snellOut(S.n1, S.n2, a))]]; } },
  snIn: { text: "El rayo en el aire, que incide en el vidrio a θ₁ de la normal.", facts: s => { const a = M.snellTheta(s.c); return [['θ₁', deg(a)], ["n₁ sin θ₁", (S.n1 * M.sind(a)).toFixed(3)]]; } },
  snOut: { text: "El rayo refractado, dentro del vidrio. Se dobla hacia la normal, porque el vidrio tiene el índice mayor, y n₂ sin θ₂ es igual a n₁ sin θ₁.", facts: s => { const a = M.snellTheta(s.c), b = M.snellOut(S.n1, S.n2, a); return [['θ₂', deg(b)], ["n₂ sin θ₂", (S.n2 * M.sind(b)).toFixed(3)]]; } },
  snBack: { text: "Parte de la luz se refleja en la superficie, con el mismo ángulo con que llegó.", facts: s => [['θ_r', deg(M.snellTheta(s.c))]] },
  block: { text: "Un semicilindro de vidrio. La luz dirigida al centro de la cara plana entra por el lado curvo siguiendo un radio, es decir, la normal ahí, así que no se desvía al entrar.", facts: () => [['n', M.N_GLASS.toFixed(2)]] },
  tirNormal: { text: "La normal a la cara plana, en el punto al que llega el rayo.", facts: s => [['θ₁', deg(M.tirTheta(s.c))]] },
  critical: { text: "El ángulo crítico: el ángulo de incidencia con el que el rayo refractado saldría a 90°, a lo largo de la superficie.", facts: () => [["sin θc = n₂/n₁", (M.N_AIR / M.N_GLASS).toFixed(3)], ['θc', deg(M.CRIT)]] },
  tirIn: { text: "El rayo dentro del vidrio, rumbo a la cara plana.", facts: s => [['θ₁', deg(M.tirTheta(s.c))], ['θc', deg(M.CRIT)]] },
  tirOut: { text: "El rayo que escapa al aire, doblado alejándose de la normal. Se vuelve más tenue cuando θ₁ se acerca al ángulo crítico y desaparece más allá de él.", facts: s => { const b = M.snellOut(M.N_GLASS, M.N_AIR, M.tirTheta(s.c)); return [['θ₂', Number.isFinite(b) ? deg(b) : 'none']]; } },
  tirBack: { text: "El rayo reflejado. Por debajo del ángulo crítico lleva solo una parte de la luz; más allá, toda: reflexión interna total.", facts: s => [['θ₁', deg(M.tirTheta(s.c))], ['now', M.tirTheta(s.c) >= M.CRIT ? "totalmente reflejado" : "reflejado en parte"]] },
};
