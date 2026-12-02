// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');
const day = s => M.cycDay(s.c);

export const PAGES = [
  {
    kicker: "Capítulo 12", title: "Reproducción", sub: "cómo se producen nuevos organismos, de forma sexual y asexual",
    body: `
      <p class="lede">Todo organismo vivo desciende de una línea ininterrumpida de antepasados que lograron reproducirse. Este capítulo trata de cómo.</p>
      <p>En la figura, los espermatozoides (azul) nadan hacia un óvulo (rojo). Solo uno lo fecundará, y la célula resultante lleva un juego de cromosomas de cada progenitor.</p>
      <p>El capítulo empieza con por qué la reproducción sexual necesita la <b>meiosis</b>, y sigue con los aparatos reproductores humanos, el óvulo y el espermatozoide, y las hormonas que rigen el <b>ciclo menstrual</b>. Luego vienen la fecundación y la FIV, y la misma historia en las plantas con flores: polinización, fecundación, semillas y germinación. Dos páginas de HL cierran el capítulo: las hormonas del embarazo y la retroalimentación positiva que impulsa el parto.</p>`,
    cam: { target: [ST.open + 0.3, 0.2, 0], az: 8, el: 10, dist: 30 }, lit: 'sperm', look: {}, scene: 'open',
    fig: "Espermatozoides nadando hacia un óvulo",
  },
  {
    kicker: "D3.1 · IB Biology", title: "Reproducción sexual y asexual", sub: "uno o dos progenitores",
    body: `
      <p class="lede">En la reproducción <b>asexual</b>, un progenitor produce descendencia por mitosis, así que esta es genéticamente idéntica a él y entre sí: son <b>clones</b>. En la reproducción <b>sexual</b>, dos gametos se fusionan, y la descendencia es distinta de ambos progenitores y de sí misma.</p>
      <table class="data">
        <tr><th></th><th>asexual</th><th>sexual</th></tr>
        <tr><td>progenitores</td><td>uno</td><td>por lo general dos</td></tr>
        <tr><td>división celular</td><td>mitosis</td><td>meiosis para formar gametos</td></tr>
        <tr><td>descendencia</td><td>idéntica</td><td>genéticamente variada</td></tr>
        <tr><td>rapidez</td><td>rápida: todos los individuos pueden reproducirse</td><td>más lenta: requiere pareja, y solo la mitad tiene descendencia directamente</td></tr>
      </table>
      <p>La reproducción asexual es rápida y no necesita pareja, y un organismo bien adaptado a un lugar estable transmite esa adaptación sin cambios. Ejemplos: bacterias que se dividen, levaduras en gemación, estolones de fresa, pulgones en verano.</p>
      <p>La reproducción sexual es más lenta y más costosa, pero la <b>variación</b> que produce hace que algunos descendientes puedan sobrevivir a un cambio en el ambiente, como una enfermedad nueva, que acabaría con una población de clones. Esa es la explicación habitual de por qué es tan común.</p>`,
    cam: { target: [ST.modes + 0.25, 0.4, 0], az: 0, el: 8, dist: 35 }, lit: 'sexual', look: {}, scene: 'modes',
    fig: "Clones y una mezcla nueva",
  },
  {
    kicker: "D3.1 · IB Biology", title: "La meiosis en la reproducción sexual", sub: "reducir a la mitad el número de cromosomas",
    body: `
      <p class="lede">Si dos células diploides simplemente se fusionaran, el número de cromosomas se duplicaría en cada generación. La <b>meiosis</b> lo evita: reduce el número a la mitad, así que los gametos son <b>haploides</b> y la fecundación restablece el número diploide.</p>
      <div class="eq">${tex(String.raw`\underbrace{n}_{\text{egg}} + \underbrace{n}_{\text{sperm}} = \underbrace{2n}_{\text{zygote}}\qquad n = ${M.HUMAN.n}\ \text{in humans}`)}</div>
      <p>En la figura una célula con ${M.MEI.pairs} pares de <b>cromosomas homólogos</b> (rojos de la madre, azules del padre) se divide dos veces:</p>
      <ul>
        <li><b>Meiosis I</b>: los homólogos se aparean e intercambian segmentos (<b>entrecruzamiento</b>), y luego los pares se separan. Cada par se alinea independientemente de los demás, así que qué homólogo va a qué célula es aleatorio: <b>distribución independiente</b>.</li>
        <li><b>Meiosis II</b>: las cromátidas hermanas de cada cromosoma se separan, y resultan cuatro células haploides.</li>
      </ul>
      <p>La distribución independiente por sí sola da 2<sup>n</sup> tipos de gametos. Para los humanos:</p>
      <div class="eq">${tex(String.raw`2^{${M.HUMAN.n}} = ${big(M.COMBOS).replace(/,/g, '{,}')}`)}</div>
      <p>y dos progenitores pueden producir unos ${f(M.ZYGOTES / 1e13, 1)} × 10<sup>13</sup> cigotos distintos, antes de que el entrecruzamiento añada más. La fecundación al azar, es decir, qué espermatozoide se encuentra con qué óvulo, multiplica otra vez la variedad.</p>`,
    cam: { target: [ST.meiosis, 0.2, 0], az: 0, el: 6, dist: 30 }, lit: 'homologs', look: {}, scene: 'meiosis',
    fig: "Meiosis: dos pares de homólogos",
  },
  {
    kicker: "D3.1 · IB Biology", title: "El aparato reproductor masculino", sub: "producir espermatozoides y llevarlos al exterior",
    body: `
      <p class="lede">El aparato reproductor masculino produce espermatozoides en grandes cantidades, los conserva, les añade líquido y los entrega en el aparato reproductor femenino.</p>
      <table class="data">
        <tr><th>parte</th><th>función</th></tr>
        <tr><td>testículo</td><td>produce espermatozoides por meiosis en sus túbulos y secreta testosterona</td></tr>
        <tr><td>escroto</td><td>mantiene los testículos fuera del cuerpo, unos ${f(M.SCROTUM.body - M.SCROTUM.testes, 1)} °C más fríos, algo que necesita la producción de espermatozoides</td></tr>
        <tr><td>epidídimo</td><td>un tubo enrollado donde los espermatozoides maduran y se almacenan</td></tr>
        <tr><td>conducto deferente</td><td>lleva los espermatozoides a la uretra durante la eyaculación</td></tr>
        <tr><td>vesícula seminal y próstata</td><td>añaden líquido: fructosa para obtener energía, moco y sustancias alcalinas que neutralizan el ácido vaginal; los espermatozoides con el líquido forman el <b>semen</b></td></tr>
        <tr><td>uretra y pene</td><td>sacan el semen (y, en otros momentos, la orina) del cuerpo</td></tr>
      </table>
      <p>En la figura los espermatozoides salen de un testículo, pasan por el epidídimo y el conducto deferente, reciben líquido donde el conducto se une con la uretra y salen por el pene.</p>
      <p>La <b>testosterona</b>, producida por los testículos, inicia el desarrollo del aparato masculino antes del nacimiento, causa los cambios de la pubertad y mantiene la producción de espermatozoides.</p>`,
    cam: { target: [ST.male + 0.1, -0.2, 0], az: 0, el: 6, dist: 30 }, lit: 'testis', look: {}, scene: 'male',
    fig: "El aparato reproductor masculino",
  },
  {
    kicker: "D3.1 · IB Biology", title: "El aparato reproductor femenino", sub: "óvulos, y un lugar donde crezca el embrión",
    body: `
      <p class="lede">El aparato reproductor femenino libera óvulos, recibe espermatozoides y, si un óvulo es fecundado, protege y alimenta al embrión durante nueve meses.</p>
      <table class="data">
        <tr><th>parte</th><th>función</th></tr>
        <tr><td>ovario</td><td>ahí maduran los folículos; uno libera un óvulo en cada ciclo; secreta estradiol y progesterona</td></tr>
        <tr><td>oviducto</td><td>recoge el óvulo y lo lleva al útero con cilios y músculo; aquí ocurre la fecundación</td></tr>
        <tr><td>útero</td><td>una pared muscular gruesa que rodea un revestimiento, el <b>endometrio</b>, donde se implanta un embrión</td></tr>
        <tr><td>cuello uterino</td><td>el cuello del útero; sostiene al feto hasta el nacimiento</td></tr>
        <tr><td>vagina</td><td>recibe el pene y los espermatozoides; es el canal de parto</td></tr>
      </table>
      <p>En la figura un folículo del ovario derecho se hincha y se rompe (<b>ovulación</b>), el óvulo es arrastrado hacia el oviducto y lo que queda del folículo se convierte en el <b>cuerpo lúteo</b>.</p>
      <p>Una niña nace con todos los óvulos que tendrá en la vida, alrededor de un millón, como células a medio camino de la meiosis. La ovulación, desde los ${M.OVULATIONS.from} hasta los ${M.OVULATIONS.to} años aproximadamente, una vez cada ${M.CYCLE_DAYS} días más o menos, libera como máximo:</p>
      <div class="eq">${tex(String.raw`\frac{(${M.OVULATIONS.to} - ${M.OVULATIONS.from}) \times 365.25}{${M.CYCLE_DAYS}} \approx ${M.LIFETIME_EGGS}\ \text{eggs}`)}</div>`,
    cam: { target: [ST.female, -0.4, 0], az: 0, el: 6, dist: 33 }, lit: 'ovary', look: {}, scene: 'female',
    fig: "El aparato reproductor femenino",
  },
  {
    kicker: "D3.1 · IB Biology", title: "Óvulo y espermatozoide", sub: "dos gametos muy distintos",
    body: `
      <p class="lede">Ambos gametos son haploides, pero están hechos para funciones opuestas: el óvulo lleva alimento y se queda quieto; el espermatozoide casi no lleva nada y nada.</p>
      <table class="data">
        <tr><th></th><th>óvulo</th><th>espermatozoide</th></tr>
        <tr><td>tamaño</td><td>unos ${M.EGG.d} µm de diámetro</td><td>unos ${M.SPERM.length} µm de largo, cabeza de ${M.SPERM.head[0]} µm</td></tr>
        <tr><td>número</td><td>por lo general uno por ciclo</td><td>decenas de millones en cada eyaculación</td></tr>
        <tr><td>movimiento</td><td>lo mueve el oviducto</td><td>nada con su flagelo</td></tr>
        <tr><td>rasgos especiales</td><td>citoplasma con reservas de alimento, gránulos corticales, zona pelúcida, células foliculares</td><td>acrosoma con enzimas, pieza media con mitocondrias, poco citoplasma</td></tr>
      </table>
      <p>Considera el óvulo como una esfera y la cabeza del espermatozoide como un elipsoide de ${M.SPERM.head[0]} × ${M.SPERM.head[1]} × ${M.SPERM.head[1]} µm:</p>
      <div class="eq">${tex(String.raw`\frac{V_{\text{egg}}}{V_{\text{head}}} = \frac{\tfrac43\pi(${M.EGG.d / 2})^3}{\tfrac43\pi(${M.SPERM.head[0] / 2})(${M.SPERM.head[1] / 2})^2} \approx ${big(M.VOL_RATIO).replace(/,/g, '{,}')}`)}</div>
      <p>Por eso casi todo el citoplasma y los organelos del cigoto, incluidas sus mitocondrias, provienen del óvulo. El espermatozoide aporta su núcleo y el centriolo que organiza la primera división.</p>`,
    cam: { target: [ST.gametes, 0.2, 0], az: 0, el: 6, dist: 35 }, lit: 'acrosome', look: {}, scene: 'gametes',
    fig: "Un óvulo y un espermatozoide a escala y ampliados",
  },
  {
    kicker: "D3.1 · IB Biology", title: "El ciclo menstrual", sub: "cuatro hormonas, un ciclo",
    body: `
      <p class="lede">Aproximadamente cada ${M.CYCLE_DAYS} días el ovario madura y libera un óvulo, y el útero prepara su revestimiento para recibir un embrión. Cuatro hormonas coordinan ambos procesos.</p>
      <table class="data">
        <tr><th>hormona</th><th>origen</th><th>efecto</th></tr>
        ${M.HORMONES.map(([h, from, eff]) => `<tr><td>${h}</td><td>${from}</td><td>${eff}</td></tr>`).join('')}
      </table>
      <ul>
        <li><b>Menstruación</b> (días 0–5): el endometrio se desprende. La FSH va en aumento.</li>
        <li><b>Fase folicular</b>: la FSH hace crecer un folículo; el folículo secreta estradiol, que reconstruye el endometrio.</li>
        <li><b>Ovulación</b> (alrededor del día ${M.OVULATION_DAY}): el estradiol alto desencadena un pico de LH (y de FSH), y el folículo libera su óvulo.</li>
        <li><b>Fase lútea</b>: el cuerpo lúteo secreta progesterona, que mantiene grueso el endometrio. Si no se implanta ningún embrión, el cuerpo lúteo se degrada, la progesterona baja y vuelve a comenzar la menstruación.</li>
      </ul>
      <p>Las curvas de la figura son niveles relativos, dibujados a modo de ilustración; los niveles reales varían de una persona a otra y de un ciclo a otro.</p>`,
    cam: { target: [ST.cycle, -0.4, 0], az: 0, el: 3, dist: 35 }, lit: 'lhc', look: {}, scene: 'cycle',
    fig: "Hormonas y endometrio a lo largo de un ciclo",
  },
  {
    kicker: "D3.1 · IB Biology", title: "Retroalimentación en el ciclo menstrual", sub: "negativa, luego positiva, luego negativa",
    body: `
      <p class="lede">El ciclo se regula solo porque las hormonas del ovario retroalimentan a la hipófisis que controla el ovario.</p>
      <p>El hipotálamo secreta GnRH, que hace que la hipófisis anterior libere FSH y LH. Estas llegan al ovario por la sangre.</p>
      <table class="data">
        <tr><th>días</th><th>hormona</th><th>retroalimentación</th><th>resultado</th></tr>
        <tr><td>0–11</td><td>estradiol (bajo)</td><td>negativa</td><td>la FSH se mantiene baja, así que por lo general madura un solo folículo</td></tr>
        <tr><td>11–14</td><td>estradiol (alto)</td><td>positiva</td><td>el pico de LH y luego la ovulación</td></tr>
        <tr><td>14–28</td><td>progesterona</td><td>negativa</td><td>la FSH y la LH se mantienen bajas: no hay folículo nuevo mientras el revestimiento espera un embrión</td></tr>
      </table>
      <p>La <b>retroalimentación negativa</b> mantiene estable un nivel: un aumento provoca una respuesta que lo hace bajar. La <b>retroalimentación positiva</b> amplifica un cambio, por lo que produce eventos repentinos, como el pico de LH, y tiene que terminar por otra causa; aquí, la propia ovulación.</p>
      <p>Cuando el cuerpo lúteo muere, la progesterona baja, se elimina la inhibición, la FSH aumenta y comienza el siguiente ciclo.</p>`,
    cam: { target: [ST.feedback + 0.4, 0.0, 0], az: 0, el: 6, dist: 31 }, lit: 'feedbackarrow', look: {}, scene: 'feedback',
    fig: "Retroalimentación hormonal a lo largo del ciclo",
  },
  {
    kicker: "D3.1 · IB Biology", title: "Fecundación", sub: "un espermatozoide, un óvulo",
    body: `
      <p class="lede">La fecundación es la fusión de un espermatozoide y un óvulo. En los humanos ocurre en un oviducto, por lo general en el transcurso de un día después de la ovulación.</p>
      <table class="data">
        <tr><th>paso</th><th></th></tr>
        ${M.FERT_STEPS.map(([, s], k) => `<tr><td>${k + 1}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p>Los espermatozoides se agrupan alrededor del óvulo. Cuando uno se une a la zona pelúcida, su <b>acrosoma</b> libera enzimas que digieren un camino a través de ella. Luego la membrana del espermatozoide se fusiona con la del óvulo y su núcleo entra.</p>
      <p>La <b>polispermia</b>, la entrada de un segundo espermatozoide, daría un cigoto con tres juegos de cromosomas, que no puede desarrollarse con normalidad. La <b>reacción cortical</b> lo impide: los gránulos corticales liberan su contenido por exocitosis, y sus enzimas modifican la zona pelúcida de modo que ningún otro espermatozoide pueda unirse ni pasar.</p>
      <p>Después el óvulo completa la meiosis II. En los humanos los dos núcleos no se fusionan directamente: sus membranas se desintegran y ambos juegos de cromosomas se unen en el huso de la primera mitosis, y forman un cigoto diploide.</p>`,
    cam: { target: [ST.fert + 0.2, 0.2, 0], az: 0, el: 6, dist: 32 }, lit: 'fzona', look: {}, scene: 'fert',
    fig: "Fecundación y reacción cortical",
  },
  {
    kicker: "D3.1 · IB Biology", title: "Fecundación in vitro", sub: "fecundación fuera del cuerpo",
    body: `
      <p class="lede">La <b>FIV</b> trata la infertilidad uniendo óvulo y espermatozoide en una caja ("in vitro", en vidrio) y colocando un embrión en el útero.</p>
      <ol>
        <li><b>Regulación a la baja</b>: un fármaco detiene el ciclo propio de la mujer, para poder controlar los tiempos.</li>
        <li><b>Superovulación</b>: inyecciones de FSH hacen madurar muchos folículos a la vez; una inyección de hCG (que actúa como la LH) termina su maduración.</li>
        <li>Se extraen los óvulos de los folículos con una aguja fina.</li>
        <li>Los óvulos se mezclan con espermatozoides, o se inyecta un espermatozoide en cada óvulo (ICSI).</li>
        <li>Los embriones crecen en cultivo durante unos días; uno, a veces dos, se coloca en el útero, con progesterona para sostener el revestimiento.</li>
      </ol>
      <p>No todos los óvulos llegan hasta el final. En un ciclo ilustrativo:</p>
      <table class="data">
        <tr><th>etapa</th><th>número</th></tr>
        ${M.IVF_STAGES.map(([s, n]) => `<tr><td>${s}</td><td>${n}</td></tr>`).join('')}
      </table>
      <p>Así, ${M.IVF.fertilized} de los ${M.IVF.mature} óvulos maduros, ${Math.round(M.IVF.fertilized / M.IVF.mature * 100)}%, fueron fecundados, y la mitad de ellos llegó al día 5. Los embriones sobrantes pueden congelarse para intentos posteriores.</p>`,
    cam: { target: [ST.ivf - 0.2, -0.5, 0], az: 0, el: 16, dist: 33 }, lit: 'ivfbars', look: {}, scene: 'ivf',
    fig: "De los óvulos al embrión en un ciclo de FIV",
  },
  {
    kicker: "D3.1 · IB Biology", title: "Flores y polinización", sub: "reproducción sexual en las plantas con flor",
    body: `
      <p class="lede">Una flor es el órgano reproductor de una planta. La mayoría tiene ambas partes: los <b>estambres</b> (masculinos), cada uno con una antera sobre un filamento, y un <b>carpelo</b> (femenino): estigma, estilo y ovario con sus óvulos.</p>
      <p>La <b>polinización</b> es el paso del polen de una antera a un estigma, por lo general por insectos o por el viento. Las flores polinizadas por insectos tienen pétalos vistosos, aroma y néctar; las polinizadas por el viento son pequeñas y poco llamativas, con estigmas plumosos y polen ligero producido en enormes cantidades.</p>
      <p>En la figura un grano de polen (azul) de otra planta cae sobre el estigma (rojo) y forma un <b>tubo polínico</b> que desciende por el estilo. El tubo lleva el núcleo del gameto masculino hasta un óvulo, donde fecunda al gameto femenino. Entonces el óvulo se convierte en semilla y el ovario en fruto.</p>
      <p>La <b>autopolinización</b> (polen sobre un estigma de la misma planta) es confiable, pero da descendencia endogámica con poca variación. La <b>polinización cruzada</b> (polen de otra planta) mezcla los genes. Muchas plantas evitan la autopolinización: las anteras y el estigma maduran en momentos distintos, las flores masculinas y femeninas están en plantas separadas, o genes de <b>autoincompatibilidad</b> impiden que los tubos polínicos crezcan en un estigma de la misma planta.</p>`,
    cam: { target: [ST.flower - 0.3, 0.2, 0], az: 0, el: 6, dist: 31 }, lit: 'stigma', look: {}, scene: 'flower',
    fig: "Polinización y tubo polínico",
  },
  {
    kicker: "D3.1 · IB Biology", title: "Semillas: dispersión y germinación", sub: "del óvulo a la plántula",
    body: `
      <p class="lede">Una semilla es una planta embrionaria con una reserva de alimento, dentro de una cubierta resistente, la <b>testa</b>. Puede esperar, latente, hasta que las condiciones sean adecuadas para crecer.</p>
      <p>La <b>dispersión</b> esparce las semillas lejos de la planta madre, para que las plántulas no compitan con ella ni entre sí, y la especie pueda llegar a lugares nuevos. Los frutos están adaptados para ello: alas o paracaídas para el viento (como en la figura), ganchos que se enganchan en el pelaje, frutos carnosos que los animales comen y cuyas semillas salen en sus heces, vainas que revientan.</p>
      <p>La <b>germinación</b> necesita agua, oxígeno y una temperatura adecuada (algunas semillas también necesitan luz, o un periodo de frío antes). Primero se absorbe agua; esta activa el embrión, que produce la hormona giberelina, la cual desencadena la producción de amilasa. La amilasa digiere el almidón de los cotiledones hasta maltosa, que alimenta la respiración aerobia y el crecimiento. La <b>radícula</b> crece primero, hacia abajo; luego la <b>plúmula</b> crece hacia arriba, hacia la luz, y se abren las primeras hojas.</p>
      <p>Ejemplo resuelto: en un ensayo de clase germinaron ${M.GERM.germinated} de ${M.GERM.sown} semillas.</p>
      <div class="eq">${tex(String.raw`\frac{${M.GERM.germinated}}{${M.GERM.sown}} \times 100 = ${f(M.GERM_PCT, 1)}\%`)}</div>`,
    cam: { target: [ST.seed + 0.3, 0.3, 0], az: 0, el: 6, dist: 33 }, lit: 'radicle', look: {}, scene: 'seed',
    fig: "Una semilla que germina; un fruto alado",
  },
  {
    kicker: "D3.1 · IB Biology HL", title: "Hormonas en el embarazo", sub: "hCG y luego la placenta",
    body: `
      <p class="lede">Si un embrión se implanta, el cuerpo lúteo no debe morir, pues la progesterona bajaría y el endometrio, con el embrión, se desprendería.</p>
      <p>El embrión lo evita: sus células externas secretan <b>hCG</b> (gonadotropina coriónica humana) desde aproximadamente una semana después de la fecundación. La hCG actúa como la LH y mantiene al cuerpo lúteo secretando progesterona y estrógeno. La hCG pasa a la orina, que es lo que detecta una prueba de embarazo.</p>
      <p>La hCG alcanza su máximo alrededor de la semana ${M.PREG.hcgPeak} (contada desde la última menstruación) y luego baja. Entre las semanas ${M.PREG.shift[0]} y ${M.PREG.shift[1]} la <b>placenta</b> ya se encarga de producir progesterona y estrógeno, y el cuerpo lúteo deja de ser necesario.</p>
      <ul>
        <li>La <b>progesterona</b> mantiene el endometrio en su lugar, evita que se contraiga el músculo del útero y, junto con el estrógeno, inhibe la FSH y la LH, de modo que no se liberan más óvulos.</li>
        <li>El <b>estrógeno</b> estimula el crecimiento del músculo del útero y de las glándulas mamarias, y hacia el final hace al útero más sensible a la oxitocina.</li>
      </ul>
      <p>Los niveles de la figura son relativos e ilustrativos.</p>`,
    cam: { target: [ST.preg, -0.2, 0], az: 0, el: 3, dist: 32 }, lit: 'hcgc', look: {}, scene: 'preg',
    fig: "Niveles hormonales a lo largo de 40 semanas",
  },
  {
    kicker: "D3.1 · IB Biology HL", title: "El parto y la retroalimentación positiva", sub: "oxitocina",
    body: `
      <p class="lede">El parto está impulsado por <b>retroalimentación positiva</b>: cada contracción del útero provoca otra más fuerte, hasta que nace el bebé.</p>
      <ol>
        <li>Cerca del término, la restricción que la progesterona ejerce sobre el útero se debilita y el estrógeno lo ha vuelto sensible a la oxitocina.</li>
        <li>La cabeza del feto presiona el cuello uterino y lo estira. Los receptores de estiramiento de ahí envían impulsos nerviosos al hipotálamo.</li>
        <li>La <b>hipófisis posterior</b> libera <b>oxitocina</b> a la sangre.</li>
        <li>La oxitocina hace que el músculo liso de la pared del útero se contraiga y empuje la cabeza con más fuerza contra el cuello uterino.</li>
        <li>Más estiramiento produce más oxitocina, y contracciones más fuertes y más frecuentes.</li>
      </ol>
      <p>En la figura cada ronda hace la contracción ${M.BIRTH.gain} veces más fuerte (un número ilustrativo), así que después de k rondas es ${M.BIRTH.gain}<sup>k</sup> veces la primera:</p>
      <div class="eq">${tex(String.raw`${M.BIRTH.gain}^{${M.BIRTH.rounds - 1}} = ${f(M.strength(M.BIRTH.rounds - 1), 2)}`)}</div>
      <p>La retroalimentación positiva no puede mantener nada estable; sigue hasta que algo la detiene. Aquí es el propio nacimiento: una vez que el bebé ha salido, el cuello uterino ya no se estira, los impulsos cesan y la oxitocina baja.</p>`,
    cam: { target: [ST.birth + 0.6, 0.2, 0], az: 0, el: 6, dist: 35 }, lit: 'oxyt', look: {}, scene: 'birth',
    fig: "El bucle de retroalimentación de la oxitocina",
  },
];

const cyc = s => [['day', f(day(s), 0)], ['phase', M.phaseOf(day(s))]];
export const PLATES = {
  egg: { text: "El óvulo: una célula haploide grande con reservas de alimento, dentro de la zona pelúcida.", facts: () => [['diameter', `unos ${M.EGG.d} µm`]] },
  sperm: { text: "Espermatozoides: células haploides pequeñas que nadan con un flagelo que ondula. Muchos llegan al óvulo; uno lo fecunda.", facts: () => [['length', `unos ${M.SPERM.length} µm`]] },
  asexual: { text: "Reproducción asexual: un progenitor se divide por mitosis. La descendencia lleva exactamente sus cromosomas: clones.", facts: s => [['now', M.modeStep(s.c)]] },
  sexual: { text: "Reproducción sexual: dos progenitores, cada uno aporta un juego de cromosomas mediante un gameto.", facts: s => [['now', M.modeStep(s.c)]] },
  gametes: { text: "Gametos: células haploides producidas por meiosis, con un juego de cromosomas cada una.", facts: () => [] },
  offspring: { text: "La descendencia: un juego de cada progenitor, así que no se parece del todo a ninguno.", facts: () => [] },
  meicell: { text: "La célula en división: una célula diploide, luego dos células tras la meiosis I y después cuatro células haploides tras la meiosis II.", facts: s => [['now', M.meiStep(s.c)]] },
  homologs: { text: "Cromosomas: dos pares homólogos, uno largo y uno corto, con un cromosoma de cada par de cada progenitor. Cada uno consta de dos cromátidas hermanas.", facts: s => [['now', M.meiStep(s.c)], ["tipos de gametos (n = 2)", `${M.combos(M.MEI.pairs)}`]] },
  bladder: { text: "La vejiga almacena la orina. La uretra que sale de ella es compartida con el aparato reproductor.", facts: () => [] },
  scrotum: { text: "El escroto mantiene los testículos fuera de la cavidad corporal, un poco más fríos que el cuerpo.", facts: () => [['testes', `cerca de ${M.SCROTUM.testes} °C`], ['body', `${M.SCROTUM.body} °C`]] },
  testis: { text: "Un testículo: los espermatozoides se forman por meiosis en sus túbulos; las células entre los túbulos secretan testosterona.", facts: () => [] },
  epididymis: { text: "El epidídimo: un tubo largo y enrollado donde los espermatozoides maduran, adquieren la capacidad de nadar y se almacenan.", facts: () => [] },
  spermduct: { text: "El conducto deferente: un tubo muscular que lleva los espermatozoides a la uretra durante la eyaculación.", facts: () => [] },
  vesicle: { text: "Una vesícula seminal: secreta un líquido rico en fructosa, que los espermatozoides utilizan en la respiración.", facts: () => [] },
  prostate: { text: "La próstata: añade un líquido alcalino que ayuda a neutralizar la acidez de la vagina.", facts: () => [] },
  urethra: { text: "La uretra recorre el pene y saca el semen del cuerpo.", facts: () => [] },
  msperm: { text: "Los espermatozoides en su recorrido: testículo, epidídimo, conducto deferente, uretra.", facts: () => [] },
  uterus: { text: "El útero: una pared gruesa de músculo liso alrededor de un revestimiento, el endometrio.", facts: () => [] },
  endometrium: { text: "El endometrio: un revestimiento rico en vasos sanguíneos. Se engrosa en cada ciclo y se desprende en la menstruación si no se implanta ningún embrión.", facts: () => [['thickness', `unos ${M.ENDO.low}–${M.ENDO.high} mm (ilustrativo)`]] },
  cervix: { text: "El cuello uterino: un anillo de músculo en el cuello del útero.", facts: () => [] },
  vagina: { text: "La vagina: un tubo muscular que va del cuello uterino al exterior.", facts: () => [] },
  oviduct: { text: "Un oviducto: sus fimbrias capturan el óvulo; los cilios y el músculo lo mueven hacia el útero. Aquí ocurre la fecundación.", facts: () => [] },
  ovary: { text: "Un ovario: un folículo madura y libera su óvulo; luego el folículo se convierte en el cuerpo lúteo.", facts: () => [["óvulos liberados a lo largo de la vida", `como máximo unos ${M.LIFETIME_EGGS}`]] },
  fegg: { text: "El óvulo, liberado en la ovulación, desciende por el oviducto.", facts: () => [] },
  egg2: { text: "El óvulo: su citoplasma contiene reservas de alimento y la mayoría de los organelos con los que empieza el embrión.", facts: () => [['diameter', `unos ${M.EGG.d} µm`], ["volumen frente a la cabeza del espermatozoide", `aprox. ${big(M.VOL_RATIO)}×`]] },
  eggnuc: { text: "El núcleo haploide del óvulo: 23 cromosomas, uno de ellos X.", facts: () => [] },
  cortical: { text: "Gránulos corticales: vesículas bajo la membrana. En la fecundación liberan enzimas que endurecen la zona pelúcida.", facts: () => [] },
  zona: { text: "La zona pelúcida: una capa de glucoproteínas a la que el espermatozoide debe unirse y que debe digerir para pasar.", facts: () => [] },
  corona: { text: "La corona radiada: células foliculares que permanecen alrededor del óvulo tras la ovulación.", facts: () => [] },
  scalesperm: { text: "Un espermatozoide dibujado a la misma escala que el óvulo.", facts: () => [['length', `unos ${M.SPERM.length} µm`]] },
  spermhead: { text: "La cabeza del espermatozoide: un núcleo haploide con muy poco citoplasma. 23 cromosomas, con una X o una Y.", facts: () => [['head', `unos ${M.SPERM.head[0]} × ${M.SPERM.head[1]} µm`]] },
  acrosome: { text: "El acrosoma: una vesícula grande de enzimas hidrolíticas sobre el núcleo, que se libera para digerir la zona pelúcida.", facts: () => [] },
  midpiece: { text: "La pieza media: una espiral de mitocondrias que producen ATP para el flagelo por respiración aerobia.", facts: () => [] },
  flagellum: { text: "La cola (flagelo): microtúbulos que se deslizan unos sobre otros, lo que la hace ondular y el espermatozoide nada.", facts: () => [] },
  fshc: { text: "FSH: hace crecer los folículos. El estradiol bajo la mantiene baja; vuelve a subir cuando la progesterona baja al final del ciclo.", facts: s => [...cyc(s), ['FSH', f(M.fsh(day(s)))]] },
  lhc: { text: "LH: baja la mayor parte del ciclo; un pico, causado por el estradiol alto, desencadena la ovulación y la formación del cuerpo lúteo.", facts: s => [...cyc(s), ['LH', f(M.lh(day(s)))]] },
  e2c: { text: "Estradiol: secretado por el folículo en crecimiento. Reconstruye el endometrio y, en su máximo, provoca el pico de LH.", facts: s => [...cyc(s), ['estradiol', f(M.estradiol(day(s)))]] },
  progc: { text: "Progesterona: secretada por el cuerpo lúteo. Mantiene grueso el endometrio y mantiene bajas la FSH y la LH.", facts: s => [...cyc(s), ['progesterone', f(M.progesterone(day(s)))]] },
  endo: { text: "El endometrio: se desprende en la menstruación, se reconstruye bajo el estradiol y se mantiene grueso por la progesterona.", facts: s => [...cyc(s), ['thickness', `${f(M.endometrium(day(s)), 1)} mm`]] },
  today: { text: "El día del ciclo que se muestra, contado desde el primer día de la menstruación.", facts: cyc },
  hypothalamus: { text: "El hipotálamo: secreta GnRH, que estimula a la hipófisis para que libere FSH y LH.", facts: () => [] },
  pituitary: { text: "La hipófisis anterior: secreta FSH y LH. Sus cantidades las fija la retroalimentación del ovario.", facts: s => [...cyc(s), ['FSH', f(M.fsh(day(s)))], ['LH', f(M.lh(day(s)))]] },
  ovary2: { text: "El ovario: un folículo en la primera mitad del ciclo, el cuerpo lúteo en la segunda.", facts: cyc },
  uterus2: { text: "El útero: su revestimiento sigue al estradiol y a la progesterona.", facts: s => [['endometrium', `${f(M.endometrium(day(s)), 1)} mm`]] },
  fsharrows: { text: "GnRH del hipotálamo; FSH y LH de la hipófisis al ovario. La intensidad de la flecha sigue el nivel.", facts: s => [['FSH', f(M.fsh(day(s)))], ['LH', f(M.lh(day(s)))]] },
  feedbackarrow: { text: "Retroalimentación: las hormonas del ovario actúan sobre la hipófisis, negativa la mayor parte del ciclo y positiva justo antes de la ovulación.", facts: s => { const [h, k] = M.feedbackOf(day(s)); return [...cyc(s), ['hormone', h], ['feedback', k]]; } },
  fegg2: { text: "El óvulo: un ovocito secundario, detenido en la meiosis II hasta que entra un espermatozoide.", facts: s => [['now', M.fertStep(s.c)]] },
  fzona: { text: "La zona pelúcida: digerida por las enzimas del acrosoma para dejar pasar a un espermatozoide y endurecida después por la reacción cortical.", facts: s => [['now', M.fertStep(s.c)]] },
  fsperm: { text: "Espermatozoides en el óvulo. El primero que se fusiona entra; los demás quedan fuera.", facts: s => [['now', M.fertStep(s.c)]] },
  acro: { text: "La reacción acrosómica: el acrosoma libera sus enzimas sobre la zona pelúcida.", facts: () => [] },
  cgran: { text: "La reacción cortical: los gránulos corticales liberan por exocitosis enzimas que modifican la zona pelúcida e impiden la polispermia.", facts: () => [] },
  pronuclei: { text: "Los dos juegos haploides de cromosomas, uno de cada gameto, se juntan: el cigoto es diploide.", facts: () => [['chromosomes', `${M.HUMAN.n} + ${M.HUMAN.n} = ${2 * M.HUMAN.n}`]] },
  dish2: { text: "Una caja de cultivo: óvulos y espermatozoides se unen fuera del cuerpo.", facts: () => [] },
  ivfeggs: { text: "Óvulos y luego embriones. En cada etapa algunos se pierden.", facts: s => { const [n, k] = M.IVF_STAGES[M.ivfStage(s.c)]; return [['stage', n], ['number', `${k}`]]; } },
  ivfbars: { text: "Cuántos llegan a cada etapa en un ciclo de FIV ilustrativo.", facts: s => M.IVF_STAGES.map(([n, k]) => [n, `${k}`]) },
  petals: { text: "Pétalos: en las flores polinizadas por insectos, grandes y de colores para atraer insectos.", facts: () => [] },
  sepals: { text: "Sépalos: protegían la flor cuando era un botón.", facts: () => [] },
  fovary: { text: "El ovario: contiene los óvulos. Tras la fecundación se desarrolla como fruto.", facts: () => [] },
  ovules: { text: "Óvulos: cada uno contiene un gameto femenino. Un óvulo fecundado se convierte en semilla.", facts: s => [['now', M.flowerStep(s.c)]] },
  style: { text: "El estilo: sostiene el estigma en alto; el tubo polínico crece hacia abajo por él.", facts: () => [] },
  stigma: { text: "El estigma: una superficie pegajosa donde el polen cae y germina.", facts: s => [['now', M.flowerStep(s.c)]] },
  stamen: { text: "Estambres: cada uno con una antera, que produce polen, sobre un filamento.", facts: () => [] },
  other: { text: "Un estambre de otra planta: su polen produce polinización cruzada.", facts: () => [] },
  pollen: { text: "Un grano de polen: contiene el núcleo del gameto masculino.", facts: s => [['now', M.flowerStep(s.c)]] },
  ptube: { text: "El tubo polínico: crece desde el grano por el estilo hasta un óvulo, y lleva el gameto masculino.", facts: s => [['now', M.flowerStep(s.c)]] },
  soil: { text: "Suelo: aporta agua y aire (oxígeno) para la germinación.", facts: () => [] },
  testa: { text: "La testa: la cubierta de la semilla. Protege al embrión y se abre cuando la semilla absorbe agua.", facts: s => [['now', M.seedStep(s.c)]] },
  cotyledons: { text: "Los cotiledones: hojas de la semilla que almacenan almidón, digerido por la amilasa para alimentar a la plántula hasta que pueda hacer fotosíntesis.", facts: s => [['now', M.seedStep(s.c)]] },
  radicle: { text: "La radícula: la raíz del embrión. Es la primera en salir y crece hacia abajo, ancla la plántula y absorbe agua.", facts: s => [['now', M.seedStep(s.c)]] },
  plumule: { text: "La plúmula: el brote del embrión. Crece hacia arriba, hacia la luz, donde se abren las primeras hojas.", facts: s => [['now', M.seedStep(s.c)]] },
  water: { text: "Primero se absorbe agua: rehidrata las células y activa las enzimas del embrión.", facts: () => [] },
  winged: { text: "Un fruto alado, que el viento hace girar lejos de la planta madre: dispersión por el viento.", facts: () => [] },
  shift: { text: "La placenta toma el relevo del cuerpo lúteo como fuente de progesterona y estrógeno.", facts: () => [['weeks', `${M.PREG.shift[0]}–${M.PREG.shift[1]}`]] },
  hcgc: { text: "hCG: secretada por el embrión y luego por la placenta. Mantiene vivo el cuerpo lúteo al inicio del embarazo. Las pruebas de embarazo la detectan.", facts: s => { const w = M.pregWeek(s.c); return [['week', f(w, 0)], ["hCG (relativa)", f(M.hcg(w))]]; } },
  progpc: { text: "Progesterona: alta durante todo el embarazo. Mantiene el endometrio y evita que el útero se contraiga.", facts: s => { const w = M.pregWeek(s.c); return [['week', f(w, 0)], ["progesterona (relativa)", f(M.progP(w))]]; } },
  estpc: { text: "Estrógeno: aumenta durante el embarazo. Hace crecer el músculo del útero y las mamas, y prepara al útero para la oxitocina.", facts: s => { const w = M.pregWeek(s.c); return [['week', f(w, 0)], ["estrógeno (relativo)", f(M.estrogenP(w))]]; } },
  brain: { text: "El hipotálamo: recibe impulsos nerviosos del cuello uterino y envía señales a la hipófisis posterior.", facts: () => [] },
  pituitary2: { text: "La hipófisis posterior: libera a la sangre oxitocina, producida en el hipotálamo.", facts: () => [] },
  uterus3: { text: "La pared del útero: músculo liso que se contrae en respuesta a la oxitocina.", facts: s => [['round', `${M.birthRound(s.c) + 1}`], ['strength', f(M.strength(M.birthRound(s.c)))]] },
  fetus: { text: "El feto, con la cabeza hacia abajo. Cada contracción empuja su cabeza contra el cuello uterino.", facts: () => [] },
  cervix2: { text: "El cuello uterino: los receptores de estiramiento de aquí detectan la presión de la cabeza.", facts: () => [] },
  nerve: { text: "Impulsos nerviosos de los receptores de estiramiento al hipotálamo: más estiramiento, más impulsos.", facts: () => [] },
  oxyt: { text: "Oxitocina: llevada por la sangre al útero, donde hace que el músculo se contraiga. Las contracciones más fuertes provocan más liberación: retroalimentación positiva.", facts: s => [['round', `${M.birthRound(s.c) + 1}`], ["fuerza de la contracción", f(M.strength(M.birthRound(s.c)))]] },
  strength: { text: `Fuerza de contracción por ronda, ×${M.BIRTH.gain} cada vez (ilustrativo).`, facts: () => Array.from({ length: M.BIRTH.rounds }, (_, k) => [`round ${k + 1}`, f(M.strength(k))]) },
};
export const PRACTICE = {};   // the paid questions are in problems/reproduction.mjs
