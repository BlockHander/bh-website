// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => x.toLocaleString('en-US');
const pct = (x, n = 1) => `${+(x * 100).toFixed(n)}%`;

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Ligamiento y mapeo", sub: "dónde están los genes en los cromosomas",
    body: `
      <p class="lede">La segunda ley de Mendel vale para genes en cromosomas distintos. Los genes del mismo cromosoma viajan juntos, a menos que un entrecruzamiento los separe, y la frecuencia con que ocurre mide qué tan lejos están.</p>
      <p>Esa idea convirtió el cromosoma en un mapa. En ${M.MORGAN.year}, Thomas Hunt Morgan vinculó por primera vez un gen con un cromosoma, y tres años después su estudiante Alfred Sturtevant dibujó el primer mapa genético, de los genes del cromosoma X de la mosca de la fruta.</p>
      <p>Este capítulo sigue ese camino: los genes en los cromosomas sexuales, el ligamiento y la recombinación, el cruce de tres puntos que ordena los genes, por qué una distancia de mapa no es una frecuencia de recombinación y cómo se mapean los genes humanos a partir de familias.</p>`,
    cam: { target: [ST.xlink, 0.2, 0], az: -10, el: 8, dist: 25 }, lit: 'xlKids', look: {}, scene: 'xlink',
    fig: "Una madre de ojos blancos, un padre de ojos rojos",
  },
  {
    kicker: '2.1', title: "Cromosomas sexuales y ligamiento al X", sub: "La mosca de ojos blancos de Morgan",
    body: `
      <p class="lede">En muchos animales, el sexo va con un par de cromosomas que difieren. En humanos y moscas de la fruta, las hembras son XX y los machos XY.</p>
      <p>La forma en que se determina el sexo difiere. En los mamíferos, el gen <i>SRY</i> del Y inicia el desarrollo masculino, así que las personas XXY son varones y las X (síndrome de Turner) son mujeres. En la mosca de la fruta, el Y no decide: lo hace la proporción de cromosomas X respecto a los juegos de autosomas, así que las moscas XXY son hembras y las X son machos. Las aves usan Z y W, con hembras ZW.</p>
      <p>En ${M.MORGAN.year}, Morgan encontró un macho de ojos blancos entre sus moscas de ojos rojos. Cruzado con hembras de ojos rojos, dio descendientes todos de ojos rojos, y su F<sub>2</sub> fue de 3 rojos : 1 blanco, pero todas las moscas de ojos blancos eran machos. Propuso que el gen del color de ojos está en el X, con el que el Y no tiene correspondencia.</p>
      <p>El cruce recíproco lo confirma. Una hembra de ojos blancos (X<sup>w</sup>X<sup>w</sup>) × un macho de ojos rojos (X<sup>+</sup>Y), en la figura:</p>
      <table class="data">
        <tr><th></th><th>espermatozoide X<sup>+</sup></th><th>espermatozoide Y</th></tr>
        <tr><th>óvulo X<sup>w</sup></th><td>X<sup>+</sup>X<sup>w</sup> hija de ojos rojos</td><td>X<sup>w</sup>Y hijo de ojos blancos</td></tr>
      </table>
      <p>Las hijas reciben el X de su padre y los hijos el de su madre, así que el rasgo pasa “en cruz” de la madre al hijo. Un macho tiene una sola copia de cada gen del X (es <b>hemicigoto</b>), así que un alelo recesivo del X siempre se manifiesta en él. Por eso las enfermedades recesivas ligadas al X, como la hemofilia A y el daltonismo rojo-verde, son mucho más comunes en varones.</p>
      <p>Un cruce recíproco que da resultados distintos es la marca del ligamiento al sexo. En 1916, Calvin Bridges cerró el caso: moscas excepcionales y raras, con colores de ojos inesperados, tenían justo los cromosomas sexuales anormales que predecía la teoría.</p>`,
    cam: { target: [ST.xlink, 0.2, 0], az: 0, el: 3, dist: 22 }, lit: 'xlGametes', look: {}, scene: 'xlink',
    fig: "Xʷ Xʷ × X⁺ Y",
  },
  {
    kicker: '2.2', title: "Ligamiento y recombinación", sub: "genes que se heredan juntos",
    body: `
      <p class="lede">Dos genes en un mismo cromosoma están <b>ligados</b>. Un gameto los recibe en la combinación que tenía su progenitor, a menos que un entrecruzamiento entre ellos en la meiosis I los cambie al otro homólogo.</p>
      <p>Tomemos una mosca que recibió <i>A B</i> de un progenitor y <i>a b</i> del otro: <b>acoplamiento</b> (cis), que se escribe <i>A B</i>/<i>a b</i>. (<i>A b</i>/<i>a B</i> sería <b>repulsión</b>, trans.) Un cruce de prueba con <i>a b</i>/<i>a b</i> muestra directamente cada uno de sus gametos. En un cruce hipotético:</p>
      <table class="data">
        <tr><th>gameto</th><th>descendientes</th><th></th></tr>
        ${M.TC.map(([g, n, k]) => `<tr><td>${g}</td><td>${big(n)}</td><td>${k}</td></tr>`).join('')}
      </table>
      <p>Los genes no ligados darían las cuatro clases en números iguales. Aquí dominan las clases parentales, la marca del ligamiento. La <b>frecuencia de recombinación</b> es</p>
      <div class="eq">${tex(String.raw`RF = \frac{\text{recombinants}}{\text{total}} = \frac{${M.TC_REC}}{${big(M.TC_N).replace(',', '{,}')}} = ${f(M.RF, 3)}`)}</div>
      <p>La idea de Sturtevant fue que un entrecruzamiento es casi igual de probable en cualquier lugar, así que los genes más separados recombinan con más frecuencia. Una <b>unidad de mapa</b>, o <b>centimorgan</b> (cM), es 1% de recombinación: <i>A</i> y <i>B</i> están separados por unos ${Math.round(M.RF * 100)} cM.</p>
      <p>La figura recorre ${M.LINK.events} meiosis, cada una con un entrecruzamiento en un lugar distinto. Solo los que caen entre <i>A</i> y <i>B</i> dan cromátidas recombinantes.</p>`,
    cam: { target: [ST.link, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'crossPoint', look: {}, scene: 'link',
    fig: "Solo cuentan los entrecruzamientos entre A y B",
  },
  {
    kicker: '2.3', title: "El cruce de prueba de tres puntos", sub: "orden y distancia a la vez",
    body: `
      <p class="lede">Cruzar un triple heterocigoto con un triple recesivo da ocho clases de descendientes, y estas revelan el orden de los genes además de las distancias.</p>
      <table class="data">
        <tr><th>gameto (genes listados a, b, c)</th><th>descendientes</th><th>tipo</th></tr>
        ${M.TP.map(r => `<tr><td><i>${r.g}</i></td><td>${r.n}</td><td>${r.k.replace(/, .*/, '')}</td></tr>`).join('')}
      </table>
      <p><b>1. Parentales:</b> las dos clases más grandes, <i>A B C</i> y <i>a b c</i>. <b>2. Dobles entrecruzamientos:</b> las dos más pequeñas, <i>A B c</i> y <i>a b C</i>. Un doble entrecruzamiento cambia solo el gen <b>de en medio</b>, y al compararlas con las parentales, es <i>C</i> el que se movió: el orden es <i>A</i>–<i>C</i>–<i>B</i>.</p>
      <p><b>3. Distancias:</b> los recombinantes de cada intervalo son sus entrecruzamientos sencillos más los dobles entrecruzamientos, que recombinan ambos intervalos:</p>
      <div class="eq">${tex(String.raw`d_{AC} = \frac{${M.SCO1} + ${M.DCO}}{${M.TP_N}} = ${M.D_AC}\ \text{cM}, \qquad d_{CB} = \frac{${M.SCO2} + ${M.DCO}}{${M.TP_N}} = ${M.D_CB}\ \text{cM}`)}</div>
      <p>Así, <i>A</i> y <i>B</i> están separados por ${M.D_AB} cM. Contar solo los recombinantes <i>A</i>–<i>B</i> directamente da ${M.RF_AB}%: los dobles entrecruzamientos devuelven <i>A</i> y <i>B</i> a su combinación parental y se esconden.</p>
      <p><b>4. Interferencia:</b> si los entrecruzamientos en los dos intervalos fueran independientes, los dobles entrecruzamientos serían ${M.D_AC / 100} × ${M.D_CB / 100} × ${M.TP_N} = ${f(M.EXP_DCO, 0)}. Hubo ${M.DCO}.</p>
      <div class="eq">${tex(String.raw`\text{coefficient of coincidence} = \frac{${M.DCO}}{${f(M.EXP_DCO, 0)}} = ${f(M.COC, 3)}, \qquad I = 1 - ${f(M.COC, 3)} = ${f(M.INTERF, 3)}`)}</div>
      <p>Un entrecruzamiento hace menos probable otro cercano. La interferencia positiva como esta es la regla.</p>`,
    cam: { target: [ST.three, -0.4, 0], az: 0, el: 3, dist: 26 }, lit: 'threeBars', look: {}, scene: 'three',
    fig: "El gen de en medio cambia en un doble entrecruzamiento",
  },
  {
    kicker: '2.4', title: "Distancia de mapa y el techo de 50%", sub: "funciones de mapeo",
    body: `
      <p class="lede">La frecuencia de recombinación nunca pasa de 50%, por muy lejos que estén dos genes. Un entrecruzamiento involucra solo dos de las cuatro cromátidas de una tétrada, y con muchos entrecruzamientos los dos genes terminan mezclados al azar: la mitad de los gametos parentales, la mitad recombinantes.</p>
      <p>La distancia de mapa es el número promedio de entrecruzamientos entre dos genes por cromátida, × 100. Para genes cercanos, ambas coinciden. Para genes distantes, un número par de entrecruzamientos restaura la combinación parental, y la recombinación se queda atrás de la distancia.</p>
      <p>Si los entrecruzamientos ocurren de forma independiente (sin interferencia), la función de mapeo de Haldane los relaciona, con <i>d</i> en Morgans (1 M = 100 cM):</p>
      <div class="eq">${tex(String.raw`r = \tfrac12\left(1 - e^{-2d}\right), \qquad d = -\tfrac12 \ln(1 - 2r)`)}</div>
      <p>Una recombinación medida de ${pct(M.HAL_R, 0)} se convierte en</p>
      <div class="eq">${tex(String.raw`d = -\tfrac12 \ln(1 - 0.6) = ${f(M.HAL_D, 3)}\ \text{M} = ${f(M.HAL_D * 100, 1)}\ \text{cM}`)}</div>
      <p>Por eso los mapas se construyen sumando intervalos cortos, nunca a partir de uno largo. Dos genes de un mismo cromosoma pueden estar a más de 50 cM en el mapa y aun así segregar como si no estuvieran ligados: siguen siendo <b>sinténicos</b>, en un mismo cromosoma, algo que solo el mapa muestra.</p>`,
    cam: { target: [ST.hal, 0, 0], az: 0, el: 3, dist: 23 }, lit: 'halCurve', look: {}, scene: 'hal',
    fig: "La recombinación se estabiliza en 50%",
  },
  {
    kicker: '2.5', title: "Mapeo de genes humanos", sub: "Puntajes LOD",
    body: `
      <p class="lede">Las familias humanas son pequeñas, así que el ligamiento entre un gen de una enfermedad y un marcador se pondera como evidencia: ¿cuánto más probables son los hijos de la familia si los dos están ligados con fracción de recombinación θ que si no lo están (θ = 0.5)?</p>
      <div class="eq">${tex(String.raw`\text{LOD}(\theta) = \log_{10} \frac{\theta^{k}(1-\theta)^{n-k}}{(1/2)^{n}}`)}</div>
      <p>para <i>n</i> meiosis informativas de las cuales <i>k</i> son recombinantes. En la familia de la figura, ${M.LOD.k} de ${M.LOD.n} hijos son recombinantes. La mejor estimación es θ = ${M.LOD.k}/${M.LOD.n} = ${M.LOD.theta}, donde</p>
      <div class="eq">${tex(String.raw`\text{LOD}(0.1) = \log_{10}\frac{0.1 \times 0.9^{9}}{0.5^{10}} = ${f(M.LOD_MAX)}`)}</div>
      <p>Los datos son 10<sup>${f(M.LOD_MAX)}</sup> ≈ ${Math.round(10 ** M.LOD_MAX)} veces más probables con ligamiento. Como las familias independientes multiplican sus verosimilitudes, sus puntajes LOD se <b>suman</b>. Por convención, un total de 3 o más (probabilidades de 1,000 a 1) se toma como evidencia de ligamiento, y −2 o menos como evidencia en contra. Dos familias como esta dan ${f(2 * M.LOD_MAX)}, por encima del umbral.</p>
      <p>El mapeo de ligamiento en familias encontró los genes de la enfermedad de Huntington y de la fibrosis quística en la década de 1980. Hoy, los estudios de asociación del genoma completo (capítulo 8) hacen gran parte de este trabajo en poblaciones grandes.</p>`,
    cam: { target: [ST.lod, 0, 0], az: 0, el: 3, dist: 23 }, lit: 'lodTwo', look: {}, scene: 'lod',
    fig: "Evidencia de ligamiento, sumada entre familias",
  },
];

export const PLATES = {
  xlGametes: { text: "Todos los óvulos de la madre llevan Xʷ (blanco); los espermatozoides del padre llevan X⁺ (rojo) o Y (tinta, corto).", facts: () => [['eggs', 'Xʷ'], ['sperm', "X⁺ o Y"]] },
  xlKids: { text: "Cada hija recibe el X⁺ de su padre y tiene ojos rojos; cada hijo recibe el Xʷ de su madre y tiene ojos blancos.", facts: s => [['filled', `${M.filled(M.phase(s.c, M.XL.run), M.XL, 4)} de 4`], ['daughters', "todos rojos"], ['sons', "todos blancos"]] },
  linkChroms: { text: "Una cromátida de cada homólogo de la mosca A B / a b. Un entrecruzamiento intercambia todo lo que está a su derecha.", facts: () => [["A en", `${M.LINK.A}`], ["B en", `${M.LINK.B}`], ['chromosome', `${M.LINK.x0} to ${M.LINK.x1}`]] },
  crossPoint: { text: "Dónde cae el entrecruzamiento de esta meiosis. Entre A y B las cromátidas se vuelven recombinantes (A b, a B); fuera, A y B siguen juntos.", facts: s => { const [ev] = M.linkEvent(s.c), x = M.XO[ev]; return [['meiosis', `${ev + 1} of ${M.LINK.events}`], ["entrecruzamiento en", f(x, 1)], ['result', M.between(x) ? 'recombinant' : 'parental']]; } },
  linkTally: { text: "El conteo acumulado. A la larga, la proporción de recombinantes es la fracción del cromosoma que hay entre los genes.", facts: s => { const [p, r] = M.tally(s.c); return [['parental', `${p}`], ['recombinant', `${r}`], ["proporción esperada", pct((M.LINK.B - M.LINK.A) / (M.LINK.x1 - M.LINK.x0))]]; } },
  threeChroms: { text: "Los dos homólogos del triple heterocigoto, con A, C y B en su orden real. La figura recorre ningún entrecruzamiento, uno en cada intervalo y ambos.", facts: s => [['now', M.KINDS[M.kindAt(s.c)]], ['order', "A – C – B"]] },
  threeBars: { text: "Las ocho clases del cruce de prueba. Azul: parentales. Blanco: entrecruzamientos sencillos. Rojo: dobles entrecruzamientos, los más raros.", facts: () => [['A–C', `${M.D_AC} cM`], ['C–B', `${M.D_CB} cM`], ['coincidence', f(M.COC, 3)], ['interference', f(M.INTERF, 3)]] },
  halCurve: { text: "La función de mapeo de Haldane: recombinación frente a distancia de mapa cuando los entrecruzamientos son independientes. Se aplana hacia 50%.", facts: s => { const d = M.halD(s.c); return [['d', `${(100 * d).toFixed(0)} cM`], ['r', pct(M.rOfD(d))]]; } },
  halLine: { text: "r = d: lo que sería la recombinación si todos los entrecruzamientos se vieran. Los genes cercanos la siguen; los distantes quedan muy por debajo.", facts: () => [["30% de recombinación", `${f(M.HAL_D * 100, 1)} cM`]] },
  lodOne: { text: "El puntaje LOD de una familia con 1 recombinante en 10 meiosis, para cada valor de θ.", facts: () => [["θ en el máximo", `${M.LOD.theta}`], ["LOD máximo", f(M.LOD_MAX)]] },
  lodTwo: { text: "Dos familias independientes del mismo tipo: sus puntajes LOD se suman, y el máximo pasa de 3.", facts: () => [["LOD máximo", f(2 * M.LOD_MAX)], ['threshold', `${M.LOD.sig}`]] },
};
