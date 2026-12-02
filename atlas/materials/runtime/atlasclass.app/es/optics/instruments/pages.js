// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const g = x => +x.toFixed(2) + '';
const O = M.MIC, T = M.TEL;

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Instrumentos ópticos", sub: "el ojo, lupas, microscopios y telescopios",
    body: `
      <p class="lede">Un instrumento óptico es un conjunto de unas pocas lentes dispuestas para que la última imagen caiga donde un ojo pueda aprovecharla: más grande, más brillante, o ambas cosas.</p>
      <p>En la figura, un telescopio toma la luz paralela de una estrella con una lente objetivo de distancia focal larga, la lleva a un punto y la manda por un ocular de distancia focal corta, otra vez paralela pero inclinada ${Math.abs(M.TEL_M)} veces más. Mientras la estrella se mueve por el cielo, su imagen se desplaza ocho veces más.</p>
      <p>Este capítulo empieza con el instrumento al que sirve todo lo demás, el ojo; luego arma la lupa, el microscopio compuesto y el telescopio con las lentes del capítulo 3, y termina con lo que limita a todos: cuánta luz entra y qué tan nítidamente puede enfocarla una lente real.</p>
    `,
    cam: { target: [ST.telescope + 6.8, 0, 0], az: 0, el: 6, dist: 54 }, lit: 'telOut', look: {}, scene: 'telescope',
    fig: "Un telescopio refractor",
  },
  {
    kicker: '4.1', title: "El ojo", sub: "una lente que cambia su potencia",
    body: `
      <p class="lede">El ojo enfoca con dos elementos: la córnea curva, que hace cerca de dos tercios de la desviación, y el cristalino detrás de ella. Si se trata como una sola lente delgada con la retina ${M.RETINA} cm atrás (el <b>ojo reducido</b>), un ojo relajado enfocado en el infinito tiene una potencia de</p>
      <div class="eq">${tex(String.raw`P = \frac{1}{${(M.RETINA / 100).toFixed(4)}\ \text{m}} = ${M.P_RELAXED.toFixed(1)}\ \text{D}`)}</div>
      <p>La distancia de la imagen es fija, así que para enfocar objetos más cercanos el ojo debe hacer más potente su lente. Los músculos permiten que el cristalino se abombe: es la <b>acomodación</b>. Para enfocar en el <b>punto próximo</b> estándar de ${M.NEAR} cm, la potencia debe subir 1/${(M.NEAR / 100).toFixed(2)} m = ${M.ACCOMMODATION.toFixed(1)} D, hasta ${M.P_NEAR.toFixed(1)} D. En la figura el objeto llega desde muy lejos hasta ${M.NEAR} cm y el cristalino se engruesa para mantener la imagen en la retina.</p>
      <p>El intervalo se reduce con la edad, hasta cerca de 1 D a los 60, y por eso los lentes para leer llegan en la madurez (<b>presbicia</b>).</p>
      <p>Un ojo <b>miope</b> es demasiado potente para su longitud: no puede enfocar más allá de su <b>punto remoto</b>. Con el punto remoto a ${M.MYOPE.far} cm, una lente divergente debe hacer que los objetos lejanos parezcan estar a ${M.MYOPE.far} cm, así que <i>f</i> = ${f(M.MYOPE_F, 0)} cm y <i>P</i> = ${f(M.MYOPE_P, 1)} D. Un ojo <b>hipermétrope</b> con su punto próximo a ${M.HYPER.near} cm necesita una lente convergente que ponga la imagen de una página a ${M.NEAR} cm en ${M.HYPER.near} cm:</p>
      <div class="eq">${tex(String.raw`\frac{1}{f} = \frac{1}{${M.NEAR}} - \frac{1}{${M.HYPER.near}} \;\Rightarrow\; f = ${M.HYPER_F.toFixed(1)}\ \text{cm},\ P = +${M.HYPER_P.toFixed(1)}\ \text{D}`)}</div>
    `,
    cam: { target: [ST.eye - 1.7, 0, 0], az: 0, el: 6, dist: 42 }, lit: 'eyeLens', look: {}, scene: 'eye',
    fig: "El ojo se acomoda",
  },
  {
    kicker: '4.2', title: "La lupa", sub: "más ángulo, no más tamaño",
    body: `
      <p class="lede">Lo que determina qué tan grande se ve algo es el ángulo que ocupa en el ojo. Acercarlo agranda el ángulo, pero el ojo no puede enfocar más cerca de ${M.NEAR} cm. Una lente convergente permite acercarse de todos modos.</p>
      <p>Si pones el objeto en el foco de la lente, los rayos salen paralelos: un ojo relajado ve una imagen virtual en el infinito que ocupa el ángulo <i>h</i>/<i>f</i> en lugar de <i>h</i>/${M.NEAR} cm. El <b>aumento angular</b> es</p>
      <div class="eq">${tex(String.raw`m_\theta = \frac{${M.NEAR}\ \text{cm}}{f} = \frac{${M.NEAR}}{${M.MAG.f}} = ${M.MAG_INF}`)}</div>
      <p>Si mueves el objeto un poco dentro de <i>F</i>, a ${M.MAG_SO_NEAR.toFixed(2)} cm, la imagen virtual se acerca a ${M.NEAR} cm, lo más cerca que el ojo puede enfocar; el aumento sube a 1 + ${M.NEAR}/<i>f</i> = ${M.MAG_NEAR}. En la figura el objeto se desliza entre ${M.MAG_SO_NEAR.toFixed(2)} y ${M.MAG.far} cm, y los rayos punteados se prolongan hasta una imagen grande y derecha entre ${M.NEAR} y ${f(-M.imageAt(M.MAG.f, M.MAG.far), 0)} cm de la lente, del lado del objeto. Si llevas el objeto hasta <i>F</i>, esa imagen se aleja al infinito.</p>
      <p>Una distancia focal más corta aumenta más, pero las lentes simples muy potentes distorsionan mucho; las lupas prácticas llegan a cerca de 10×. Más allá, dos lentes funcionan mejor.</p>
    `,
    cam: { target: [ST.magnifier - 6.3, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'magImage', look: {}, scene: 'magnifier',
    fig: "Una lupa",
  },
  {
    kicker: '4.3', title: "El microscopio compuesto", sub: "dos etapas de aumento",
    body: `
      <p class="lede">El <b>objetivo</b> de un microscopio, una lente de distancia focal corta, forma una imagen real, invertida y ampliada de una muestra colocada justo fuera de su foco. El <b>ocular</b>, una lupa, amplía esa imagen otra vez.</p>
      <p>En la figura el objetivo tiene <i>f</i> = ${O.fo} cm y la muestra está a ${O.so} cm, así que la primera imagen se forma en</p>
      <div class="eq">${tex(String.raw`s_i = \frac{1}{1/${O.fo} - 1/${O.so}} = ${M.MIC_SI.toFixed(0)}\ \text{cm}, \qquad m_o = -\frac{${M.MIC_SI.toFixed(0)}}{${O.so}} = ${f(M.MIC_MO, 0)}`)}</div>
      <p>El ocular (<i>f</i> = ${O.fe} cm) se coloca con esa imagen en su foco, a ${M.MIC_X.toFixed(1)} cm del objetivo, de modo que la luz sale paralela y el ocular añade ${M.NEAR}/${O.fe} = ${M.MIC_ME}×. El total es el producto, ${f(M.MIC_M, 0)}.</p>
      <p>En un instrumento real, la primera imagen queda a una <b>longitud de tubo</b> estándar <i>L</i> más allá del foco del objetivo, y da</p>
      <div class="eq">${tex(String.raw`M = -\frac{L}{f_o}\cdot\frac{${M.NEAR}\ \text{cm}}{f_e} = -\frac{${M.LAB.L}}{${M.LAB.fo}}\cdot\frac{${M.NEAR}}{${M.LAB.fe}} = ${f(M.LAB_M, 0).replace('−', '-')}`)}</div>
      <p>para un tubo de ${M.LAB.L * 10} mm, un objetivo de ${M.LAB.fo * 10} mm (marcado 40×) y un ocular de ${M.LAB.fe * 10} mm (10×). Un aumento mayor que unos 1000× no revela más detalle: la difracción (capítulo 6) desenfoca todo lo más fino que cerca de la mitad de la longitud de onda de la luz.</p>
    `,
    cam: { target: [ST.microscope + 7.2, 0, 0], az: 0, el: 6, dist: 44 }, lit: 'micRays', look: {}, scene: 'microscope',
    fig: "Un microscopio compuesto",
  },
  {
    kicker: '4.4', title: "El telescopio", sub: "ángulos que se amplían",
    body: `
      <p class="lede">Una estrella está prácticamente en el infinito: su luz llega en rayos paralelos, inclinados por el ángulo θ de la estrella. El objetivo de un telescopio los lleva a un punto de su plano focal, a una distancia <i>f</i><sub>o</sub> tan θ del eje.</p>
      <p>El ocular comparte ese plano focal (el tubo mide <i>f</i><sub>o</sub> + <i>f</i><sub>e</sub> de largo), así que la luz sale de él otra vez paralela con un nuevo ángulo θ′ tal que tan θ′ = (<i>f</i><sub>o</sub>/<i>f</i><sub>e</sub>) tan θ. El aumento angular es</p>
      <div class="eq">${tex(String.raw`M = -\frac{f_o}{f_e} = -\frac{${T.fo}}{${T.fe}} = ${f(M.TEL_M, 0).replace('−', '-')}`)}</div>
      <p>El signo menos: un telescopio <b>kepleriano</b>, de dos lentes convergentes, muestra el cielo de cabeza. En la figura la estrella se mueve entre ${f(T.lo)}° y ${f(T.hi)}°, y la luz que sale oscila entre ${f(M.telOut(T.hi))}° y ${f(M.telOut(T.lo))}°. Un telescopio <b>galileano</b> usa un ocular divergente colocado antes del foco y da una vista derecha, como los binoculares de teatro.</p>
      <p>Un refractor pequeño con un objetivo de ${M.SCOPE.fo} mm y un ocular de ${M.SCOPE.fe} mm aumenta ${M.SCOPE_M}×: la Luna llena, de unos ${M.MOON}° de ancho, llena ${(M.MOON * M.SCOPE_M).toFixed(0)}° del campo de visión. Pero el aumento no es lo principal. La tarea mayor de un telescopio es recoger luz, que crece con el área de su objetivo, y resolver detalles, que crece con su diámetro (capítulo 6).</p>
    `,
    cam: { target: [ST.telescope + 6.8, 0, 0], az: 0, el: 6, dist: 54 }, lit: 'telImage', look: {}, scene: 'telescope',
    fig: "Un telescopio refractor",
  },
  {
    kicker: '4.5', title: "Aperturas y aberraciones", sub: "números f, y por qué una lente no basta",
    body: `
      <p class="lede">Un <b>diafragma de apertura</b>, el iris de una lente de cámara o la pupila del ojo, limita el haz de rayos que acepta una lente. Su diámetro <i>D</i> fija el <b>número f</b>:</p>
      <div class="eq">${tex(String.raw`N = \frac{f}{D}`)}</div>
      <p>La luz que llega a cada punto de la imagen es proporcional al área del diafragma sobre el área de la imagen, es decir, a <i>D</i>²/<i>f</i>², o sea, a 1/<i>N</i>². Los pasos de diafragma de una cámara van de √2 en √2: ${M.STOPS.map(n => `<i>f</i>/${n}`).join(', ')}. Cada paso reduce la luz a la mitad; de <i>f</i>/2.8 a <i>f</i>/4 la reduce en un factor de (4/2.8)² = ${M.lightRatio(2.8, 4).toFixed(2)}. Una apertura más pequeña también da mayor profundidad de campo, porque los conos de luz son más angostos.</p>
      <p>Una lente real tiene <b>aberraciones</b>. Sus rayos del borde enfocan antes que los del centro (aberración esférica, como con el espejo del capítulo 2), y además dispersa la luz. Una sola lente del vidrio flint del capítulo 1, con <i>f</i> = ${M.AP.f} cm en luz amarilla, enfoca la luz azul en</p>
      <div class="eq">${tex(String.raw`f_F = f_d\,\frac{n_d - 1}{n_F - 1} = ${M.F_BLUE.toFixed(2)}\ \text{cm}`)}</div>
      <p>y la roja en ${M.F_RED.toFixed(2)} cm, ${(M.LCA * 10).toFixed(1)} mm de diferencia: es la <b>aberración cromática</b>, franjas de colores alrededor de cada borde. En la figura el diafragma se abre y se cierra; los focos de colores se quedan en su lugar, pero la mancha entre ellos crece con <i>D</i>. El remedio es el <b>doblete acromático</b>, una lente convergente de vidrio crown pegada a una lente divergente de flint más débil, cuyas dispersiones se anulan en dos longitudes de onda. Chester Moor Hall hizo el primero en la década de 1730; John Dollond lo patentó en 1758.</p>
    `,
    cam: { target: [ST.aperture + 6, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'stop', look: {}, scene: 'aperture',
    fig: "Un diafragma de apertura y la aberración cromática",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cm = x => `${f(x)} cm`, deg = x => `${f(x, 2)}°`;
const fx = (s, k, fn) => fn(M.T(s, k));
export const PLATES = {
  globe: { text: `El ojo, dibujado como ojo reducido: una lente con la retina ${M.RETINA} cm detrás.`, facts: () => [["de la lente a la retina", cm(M.RETINA)]] },
  retina: { text: "La retina, la capa sensible a la luz en el fondo del ojo. La imagen debe caer en ella para verse nítida.", facts: () => [["distancia de la imagen", cm(M.RETINA)]] },
  eyeLens: { text: "La potencia de enfoque del ojo, córnea y cristalino juntos. Sus músculos abomban el cristalino para añadir potencia a los objetos cercanos.", facts: s => fx(s, 'eye', c => { const V = M.eyeV(c); return [['object', Number.isFinite(M.eyeS(V)) ? cm(M.eyeS(V)) : "muy lejos"], ['power', `${(M.P_RELAXED + V).toFixed(1)} D`]]; }) },
  eyeRays: { text: "Rayos de un punto justo enfrente. Cuanto más cerca está el punto, más se abren al llegar y más debe desviarlos la lente.", facts: s => fx(s, 'eye', c => [["divergencia (vergencia)", `${M.eyeV(c).toFixed(2)} D`]]) },
  magLens: { text: `Una lupa, f = +${M.MAG.f} cm.`, facts: () => [['f', cm(M.MAG.f)], ["imagen en ∞", `${M.MAG_INF}×`], ["imagen a 25 cm", `${M.MAG_NEAR}×`]] },
  magObject: { text: `El objeto, de ${M.MAG.h} cm de alto, deslizándose entre F y ${M.MAG_SO_NEAR.toFixed(2)} cm.`, facts: s => fx(s, 'magnifier', c => [["<i>s</i><sub>o</sub>", cm(M.magSo(c))]]) },
  magImage: { text: "La imagen virtual: derecha, ampliada y lo bastante lejos para que el ojo enfoque.", facts: s => fx(s, 'magnifier', c => { const so = M.magSo(c), si = M.imageAt(M.MAG.f, so); return [["<i>s</i><sub>i</sub>", Math.abs(si) > 1e4 ? '∞' : cm(si)], ["aumento angular", `${(M.NEAR / M.MAG.f + (Math.abs(si) > 1e4 ? 0 : M.NEAR / Math.abs(si))).toFixed(2)}×`]]; }) },
  magRays: { text: "Dos rayos desde la punta: uno paralelo al eje, que sale por el foco lejano F; otro por el centro, que sigue recto. Al prolongarlos hacia atrás, se cruzan en la imagen virtual.", facts: () => [] },
  objective: { text: `El objetivo, f = ${O.fo} cm. Forma una imagen real, invertida y ampliada de la muestra.`, facts: () => [["<i>f</i><sub>o</sub>", cm(O.fo)], ["<i>m</i><sub>o</sub>", f(M.MIC_MO, 0)]] },
  eyepiece: { text: `El ocular, f = ${O.fe} cm, a ${M.MIC_X.toFixed(1)} cm del objetivo: una lupa para la primera imagen.`, facts: () => [["<i>f</i><sub>e</sub>", cm(O.fe)], ["<i>m</i><sub>e</sub>", `${M.MIC_ME}×`]] },
  specimen: { text: `La muestra, a ${O.so} cm frente al objetivo, justo fuera de su foco.`, facts: () => [["<i>s</i><sub>o</sub>", cm(O.so)]] },
  micImage: { text: "La primera imagen, real, en el foco del ocular.", facts: () => [['at', cm(M.MIC_SI)], ['size', `${Math.abs(M.MIC_MO)}× la muestra, invertida`]] },
  micRays: { text: "Tres rayos desde la parte superior de la muestra. Se cruzan en la primera imagen y salen del ocular paralelos, para un ojo relajado.", facts: () => [['total', `${f(M.MIC_M, 0)}×`]] },
  telObjective: { text: `El objetivo, f = ${T.fo} cm.`, facts: () => [["<i>f</i><sub>o</sub>", cm(T.fo)]] },
  telEyepiece: { text: `El ocular, f = ${T.fe} cm, a ${T.fo + T.fe} cm detrás del objetivo.`, facts: () => [["<i>f</i><sub>e</sub>", cm(T.fe)], ['M', f(M.TEL_M, 0)]] },
  telImage: { text: "La imagen de la estrella, un punto en el plano focal que comparten las dos lentes.", facts: s => fx(s, 'telescope', c => [['height', cm(T.fo * Math.tan(M.telA(c) * Math.PI / 180))]]) },
  telIn: { text: "Luz paralela de una estrella lejana, que llega con un ángulo pequeño.", facts: s => fx(s, 'telescope', c => [['θ', deg(M.telA(c))]]) },
  telOut: { text: "La luz que sale del ocular, otra vez paralela con un ángulo mayor al otro lado del eje: la vista está invertida.", facts: s => fx(s, 'telescope', c => [['θ′', deg(-M.telOut(M.telA(c)))], ["tan θ′ / tan θ", f(M.TEL_M, 0)]]) },
  apLens: { text: `Una sola lente de vidrio flint denso, f = ${M.AP.f} cm en luz amarilla.`, facts: () => [["f (azul)", cm(M.F_BLUE)], ["f (rojo)", cm(M.F_RED)]] },
  stop: { text: "El diafragma de apertura. Al abrirlo a un diámetro D entra luz en proporción a D², es decir, a 1/N².", facts: s => fx(s, 'aperture', c => { const D = M.apD(c); return [['D', cm(D)], ['N', `f/${M.fNumber(D).toFixed(1)}`]]; }) },
  apRed: { text: "Luz roja. El vidrio la desvía menos, así que enfoca más lejos.", facts: () => [['focus', cm(M.F_RED)]] },
  apBlue: { text: "Luz azul. El vidrio la desvía más, así que enfoca más cerca.", facts: () => [['focus', cm(M.F_BLUE)], ["rojo − azul", cm(M.LCA)]] },
};
