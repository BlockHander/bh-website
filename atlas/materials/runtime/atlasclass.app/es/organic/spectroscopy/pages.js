// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const [sA, sB, sC] = M.SIGNALS;
const ir = n => M.IR.find(x => x.name.startsWith(n));

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "Espectroscopia", sub: "cómo ven los químicos una estructura",
    body: `
      <p class="lede">Nadie ha mirado el acetato de etilo y visto sus átomos. Su estructura se conoce porque responde a la luz, a los imanes y a los haces de electrones de maneras que solo esa estructura puede producir.</p>
      <p>La figura es su espectro de RMN de protón: tres señales, una por cada tipo de hidrógeno, con alturas en la proporción 3 : 2 : 3 y formas que informan sobre los vecinos de cada conjunto.</p>
      <p>Este capítulo trata de las cuatro herramientas estándar: la <b>espectrometría de masas</b> (la masa de la molécula y sus fragmentos), el <b>infrarrojo</b> (qué enlaces tiene) y la <b>RMN de ¹H</b> y de <b>¹³C</b> (cómo están conectados sus hidrógenos y sus carbonos).</p>`,
    cam: { target: [ST.nmr, -1, 0], az: 0, el: 6, dist: 32 }, lit: 'spectrum', look: {}, scene: 'nmr',
    fig: "El espectro de RMN de ¹H del acetato de etilo",
  },
  {
    kicker: '7.1', title: "Espectrometría de masas", sub: "la masa y los isótopos",
    body: `
      <p class="lede">Un espectrómetro de masas arranca un electrón a cada molécula y produce un catión radical, el <b>ion molecular</b> M<sup>+</sup>. Los iones se separan por su relación masa-carga, <i>m/z</i>; con carga 1, eso es la masa.</p>
      <p>Muchos iones moleculares se fragmentan, y los fragmentos también se registran. El pico más alto es el <b>pico base</b>, al que se le asigna 100. El 2,2-dimetilpropano no muestra ningún M<sup>+</sup>: se rompe de inmediato en el catión terc-butilo, <i>m/z</i> 57.</p>
      <p><b>Los isótopos dejan huellas.</b> El cloro es ${M.ISO.Cl[0][1]}% ³⁵Cl y ${M.ISO.Cl[1][1]}% ³⁷Cl, así que un compuesto con un Cl muestra M y M+2 en una proporción cercana a 3 : 1 (CH<sub>3</sub>Cl: 50 y 52). El bromo es cerca de la mitad ⁷⁹Br y la mitad ⁸¹Br: M y M+2 casi 1 : 1 (CH<sub>3</sub>Br: 94 y 96). El carbono es 1.1% ¹³C, lo que agrega un pequeño M+1.</p>
      <p>Los instrumentos de <b>alta resolución</b> miden masas con cuatro decimales, lo bastante para distinguir fórmulas que comparten la misma masa entera.</p>`,
    cam: { target: [ST.ms, -0.6, 0], az: 0, el: 6, dist: 30 }, lit: 'clpeaks', look: {}, scene: 'ms',
    fig: "Iones moleculares de CH₃Cl y CH₃Br",
  },
  {
    kicker: '7.2', title: "Espectroscopia infrarroja", sub: "qué enlaces hay",
    body: `
      <p class="lede">Los enlaces vibran, y cada uno se estira con una frecuencia que depende de su fortaleza y de las masas que une, como un resorte entre dos pesas. La luz infrarroja de esa frecuencia se absorbe.</p>
      <p>Los espectros de IR se grafican contra el <b>número de onda</b>, 1/λ en cm<sup>−1</sup>, que es proporcional a la frecuencia. Los enlaces más fuertes y los átomos más ligeros vibran más rápido: mayor número de onda.</p>
      <ul>
        <li><b>${ir('O–H').name}</b>: ${ir('O–H').lo}–${ir('O–H').hi} cm<sup>−1</sup>, ancha por los puentes de hidrógeno.</li>
        <li><b>${ir('C–H').name}</b>: ${ir('C–H').lo}–${ir('C–H').hi}, en casi todos los compuestos orgánicos.</li>
        <li><b>C=O</b>: una banda fuerte y aguda de 1670 a 1780; una cetona cerca de ${ir('C=O').at}, un éster cerca de 1735, un aldehído saturado cerca de 1730.</li>
        <li><b>C≡C</b>: 2100–2260; <b>N–H</b>: 3300–3500, más aguda que la del O–H.</li>
      </ul>
      <p>Así, una sola mirada responde: ¿hay un C=O? ¿un O–H? Por debajo de 1500 cm<sup>−1</sup> hay una <b>región de huella dactilar</b> muy poblada, única para cada compuesto pero difícil de leer banda por banda.</p>`,
    cam: { target: [ST.ir, -0.4, 0], az: 0, el: 6, dist: 32 }, lit: 'band', look: {}, scene: 'ir',
    fig: "Enlaces en vibración y sus bandas",
  },
  {
    kicker: '7.3', title: "RMN de ¹H: desplazamiento químico", sub: "dónde aparece cada tipo de H",
    body: `
      <p class="lede">En un campo magnético fuerte, cada núcleo de ¹H puede alinearse a favor o en contra del campo, y las ondas de radio de la frecuencia correcta lo invierten. Los electrones que rodean a cada H lo protegen un poco, así que los H en entornos distintos absorben a frecuencias ligeramente distintas.</p>
      <p>El <b>desplazamiento químico</b> δ, en ppm respecto de la referencia tetrametilsilano (δ 0), dice dónde. Los átomos electronegativos y los enlaces π cercanos retiran densidad electrónica: el H queda <b>desprotegido</b> y aparece más a la izquierda (δ mayor).</p>
      <p>El acetato de etilo tiene tres tipos de H:</p>
      <ul>
        <li>${sC.name}: δ ${sC.d}, ${sC.why} (CH<sub>3</sub> de alquilo, 0.7–1.3).</li>
        <li>${sA.name}: δ ${sA.d}, ${sA.why} (2.0–2.4).</li>
        <li>${sB.name}: δ ${sB.d}, ${sB.why} (3.3–4.5).</li>
      </ul>
      <p>Los <b>H equivalentes</b> dan una sola señal. El <b>área</b> bajo cada señal es proporcional a cuántos H tiene: aquí 3 : 2 : 3. Más lejos: H vinílico 4.5–6.5, aromático 6.5–8.0, aldehído 9.7–10.0, ácido carboxílico 11–12.</p>`,
    cam: { target: [ST.nmr, -1, 0], az: 0, el: 6, dist: 32 }, lit: 'signal', look: {}, scene: 'nmr',
    fig: "Tres tipos de H, tres señales",
  },
  {
    kicker: '7.4', title: "RMN de ¹H: desdoblamiento", sub: "contar los vecinos",
    body: `
      <p class="lede">Cada H también siente los diminutos imanes de los H del carbono vecino, que pueden apuntar a favor o en contra del campo. Su señal se desdobla en líneas.</p>
      <p><b>La regla de n + 1.</b> Un conjunto de H con <i>n</i> vecinos equivalentes en carbonos adyacentes da <i>n</i> + 1 líneas, con intensidades del triángulo de Pascal:</p>
      <table class="data"><tr><th>vecinos <i>n</i></th><th>0</th><th>1</th><th>2</th><th>3</th></tr><tr><td>líneas</td><td>1</td><td>1 : 1</td><td>1 : 2 : 1</td><td>1 : 3 : 3 : 1</td></tr><tr><td>nombre</td><td>singulete</td><td>doblete</td><td>triplete</td><td>cuarteto</td></tr></table>
      <p>El O–CH<sub>2</sub> del acetato de etilo tiene tres vecinos (el CH<sub>3</sub>): un <b>cuarteto</b>. Ese CH<sub>3</sub> tiene dos vecinos (el CH<sub>2</sub>): un <b>triplete</b>. El CH<sub>3</sub> del acetilo no tiene H en el carbono siguiente: un <b>singulete</b>. Un cuarteto más un triplete con áreas 2 : 3 es la firma de un grupo etilo.</p>
      <p>La separación entre líneas es la <b>constante de acoplamiento</b> <i>J</i>, aquí ${M.J} Hz, y los dos conjuntos que se desdoblan entre sí comparten la misma <i>J</i>. Es la misma con cualquier intensidad de campo, así que en ppm las líneas se juntan en un imán más fuerte: ${M.J} Hz son ${(M.J / M.MHZ).toFixed(2)} ppm a ${M.MHZ} MHz.</p>
      <p>Los H en O o N suelen intercambiarse rápido y ni se desdoblan ni son desdoblados.</p>`,
    cam: { target: [ST.split, -0.6, 0], az: 0, el: 6, dist: 32 }, lit: 'quartet', look: {}, scene: 'split',
    fig: "Un cuarteto y un triplete",
  },
  {
    kicker: '7.5', title: "RMN de ¹³C", sub: "una línea por cada tipo de carbono",
    body: `
      <p class="lede">Solo 1.1% del carbono es ¹³C, que tiene un espín nuclear como el ¹H. Los espectros suelen obtenerse de modo que cada tipo de carbono da una sola línea, sin desdoblamiento.</p>
      <p>El intervalo es más amplio, de 0 a 220 ppm. Los carbonos sp³ caen de 0 a 90; los sp² de 110 a 220; los carbonos carbonílicos, en el extremo izquierdo, de 160 a 220. Acetato de etilo: ${M.C13.map(l => `${l.name} ${l.d}`).join(', ')}.</p>
      <p><b>Contar las líneas cuenta los tipos de carbono.</b> La simetría hace equivalentes a los carbonos: el benceno da una línea, y la cadena de seis carbonos del hexano solo tres.</p>
      <p>Las alturas de las líneas no son proporcionales al número de carbonos, como lo son las áreas de ¹H; los carbonos sin H, como el C=O, suelen ser débiles.</p>`,
    cam: { target: [ST.c13, -1, 0], az: 0, el: 6, dist: 32 }, lit: 'cline', look: {}, scene: 'c13',
    fig: "El espectro de ¹³C del acetato de etilo",
  },
];

const sig = s => M.SIGNALS[M.nmrAt(M.tOf(s, 'nmr')).i];
export const PLATES = {
  chloromethane: { text: "Clorometano. Su Cl (rojo) es ³⁵Cl o ³⁷Cl.", facts: () => M.cluster('Cl').map(([m, h]) => [`m/z ${m}`, `${h.toFixed(0)}`]) },
  bromomethane: { text: "Bromometano. Su Br (rojo) es ⁷⁹Br o ⁸¹Br, casi en partes iguales.", facts: () => M.cluster("Br").map(([m, h]) => [`m/z ${m}`, `${h.toFixed(0)}`]) },
  clpeaks: { text: "Iones moleculares del CH₃Cl: 50 con ³⁵Cl, 52 con ³⁷Cl, cerca de 3 : 1.", facts: () => [["M+2 / M", `${(M.ISO.Cl[1][1] / M.ISO.Cl[0][1]).toFixed(2)}`]] },
  brpeaks: { text: "Iones moleculares del CH₃Br: 94 y 96, casi iguales.", facts: () => [["M+2 / M", `${(M.ISO.Br[1][1] / M.ISO.Br[0][1]).toFixed(2)}`]] },
  ethanol: { text: "Etanol: su O–H vibra y absorbe cerca de 3400 cm⁻¹.", facts: () => [['O–H', "3400–3650 cm⁻¹"]] },
  acetone: { text: "Acetona: su vibración C=O absorbe con fuerza a 1715 cm⁻¹; sus C–H, cerca de 2900.", facts: () => [['C=O', "1715 cm⁻¹"], ['C–H', "2850–2960 cm⁻¹"]] },
  chart: { text: "Dónde absorben los enlaces comunes, con el número de onda decreciendo hacia la derecha como en un espectro.", facts: () => M.RANGES.slice(0, 5).map(([n, lo, hi]) => [n, `${lo}–${hi}`]) },
  band: { text: "La banda del enlace que está vibrando ahora.", facts: s => { const b = M.IR[M.irAt(M.tOf(s, 'ir')).i]; return [['bond', b.name], ['range', `${b.lo}–${b.hi} cm⁻¹`]]; } },
  ester: { text: "Acetato de etilo. Los H de la señal iluminada están en rojo.", facts: s => [['set', sig(s).name], ['H’s', `${sig(s).n}`]] },
  spectrum: { text: "El espectro completo de ¹H: un triplete en 1.26, un singulete en 2.04, un cuarteto en 4.12.", facts: () => M.SIGNALS.map(x => [x.name, `δ ${x.d}, ${x.n}H`]) },
  signal: { text: "La señal iluminada y los H que la producen.", facts: s => [['δ', `${sig(s).d}`], ['shape', M.MULT[sig(s).nb]], ['area', `${sig(s).n}H`]] },
  ethyl: { text: "El grupo etilo: los H iluminados (rojo) se desdoblan por sus vecinos (azul).", facts: () => [['CH₂', "3 vecinos: cuarteto"], ['CH₃', "2 vecinos: triplete"]] },
  quartet: { text: "La señal del O–CH₂ de cerca: cuatro líneas, 1 : 3 : 3 : 1, separadas 7.2 Hz.", facts: () => [['neighbors', '3'], ['lines', '4']] },
  triplet: { text: "La señal del CH₃ de cerca: tres líneas, 1 : 2 : 1.", facts: () => [['neighbors', '2'], ['lines', '3']] },
  carbons: { text: "Los cuatro carbonos distintos del acetato de etilo; el iluminado, en rojo.", facts: s => { const l = M.C13[M.c13At(M.tOf(s, 'c13')).i]; return [['carbon', l.name], ['δ', `${l.d}`]]; } },
  lines: { text: "El espectro de ¹³C: una línea por cada tipo de carbono.", facts: () => M.C13.map(l => [l.name, `${l.d}`]) },
  cline: { text: "La línea del carbono iluminado en la molécula.", facts: s => { const l = M.C13[M.c13At(M.tOf(s, 'c13')).i]; return [['δ', `${l.d}`]]; } },
};
