// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. The whole chapter is HL material.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');
const age = s => M.ageAt(s.c);

export const PAGES = [
  {
    kicker: "Capítulo 9 · IB Biology HL", title: "Origen de las células y los virus", sub: "cómo pudo comenzar la vida, y las partículas que no están del todo vivas",
    body: `
      <p class="lede">Toda célula actual proviene de otra célula. Por eso, las primeras células tuvieron que surgir de otra manera: de química no viva, en una Tierra muy distinta, hace unos cuatro mil millones de años.</p>
      <p>Nadie vio que ocurriera, y ningún experimento ha logrado todavía producir una célula viva desde cero. Lo que los biólogos pueden hacer es probar cada paso: ¿pueden formarse las moléculas de la vida sin vida? ¿Puede una molécula copiarse a sí misma? ¿Pueden formarse membranas por sí solas y mantener juntas esas moléculas? La figura muestra lo que tienen en mente: una <b>protocélula</b>, una burbuja de membrana que contiene ARN (en rojo), que crece y se divide.</p>
      <p>La segunda mitad del capítulo trata de los <b>virus</b>: diminutos, simples, no son células, no pueden hacer nada fuera de un huésped y, sin embargo, se cuentan entre los seres más numerosos y de evolución más rápida de la Tierra.</p>`,
    cam: { target: [ST.open - 0.5, 0, 0], az: 8, el: 10, dist: 28 }, lit: 'protocell', look: {}, scene: 'open',
    fig: "Una protocélula que crece y se divide",
  },
  {
    kicker: "A2.1 · IB Biology HL", title: "La Tierra primitiva", sub: "cuatro mil quinientos millones de años en un solo día",
    body: `
      <p class="lede">La Tierra se formó hace ${M.EARTH} mil millones de años. Si lo comprimimos en un solo día, la evidencia indica que la vida apareció pronto, mucho antes del desayuno.</p>
      <table class="data">
        <tr><th>suceso</th><th>hace miles de millones de años</th><th>en el reloj</th></tr>
        ${M.EVENTS.map(([n, t]) => `<tr><td>${n}</td><td>${t < 0.01 ? '0.0003' : t}</td><td>${M.hhmm(M.clockOf(t))}</td></tr>`).join('')}
      </table>
      <div class="eq">${tex(String.raw`\text{time on the clock} = \frac{${M.EARTH} - t}{${M.EARTH}} \times 24\ \text{h}`)}</div>
      <p>Nuestra propia especie ocupa solo los últimos ${f(M.LAST_SECONDS, 0)} segundos antes de la medianoche.</p>
      <p>La Tierra joven era hostil para los estándares actuales: frecuentes erupciones volcánicas e impactos de meteoritos, relámpagos y una atmósfera de dióxido de carbono, nitrógeno y vapor de agua, probablemente con algo de metano, amoniaco e hidrógeno, pero con <b>casi nada de oxígeno libre</b>. Sin oxígeno no había capa de ozono, así que llegaba a la superficie una luz ultravioleta intensa. Esas fuentes de energía podían impulsar reacciones químicas que hoy no ocurrirían y, sin oxígeno que las descompusiera, las moléculas orgánicas producidas podían acumularse.</p>
      <p>Para que apareciera una primera célula tenían que reunirse cuatro cosas: moléculas que <b>catalizaran</b> reacciones, moléculas que <b>se copiaran a sí mismas</b>, estructuras que <b>se ensamblaran solas</b> y un <b>compartimento</b> que las mantuviera juntas. Las páginas siguientes las ven una por una.</p>`,
    cam: { target: [ST.earth, 0.1, 0], az: 0, el: 4, dist: 30 }, lit: 'life', look: {}, scene: 'earth',
    fig: "La historia de la Tierra como un reloj de 24 horas",
  },
  {
    kicker: "A2.1 · IB Biology HL", title: "El experimento de Miller y Urey", sub: "las moléculas de la vida sin vida",
    body: `
      <p class="lede">En 1952, Stanley Miller y Harold Urey se preguntaron si los bloques de construcción de la vida podían formarse a partir de gases simples con una fuente de energía. Podían.</p>
      <ul>
        <li>Se hirvió agua en un matraz: el "océano".</li>
        <li>El vapor se mezcló con ${M.MU.gases.join(', ')}, una suposición de cómo era la atmósfera primitiva, sin oxígeno.</li>
        <li>Unos electrodos hicieron saltar chispas de forma continua a través de los gases, en lugar de los relámpagos.</li>
        <li>Un condensador enfrió la mezcla y el líquido que se recogía volvía al matraz, de modo que el sistema circuló durante una semana.</li>
      </ul>
      <p>El agua se volvió café y en ella había <b>aminoácidos</b>, entre ellos glicina y alanina, además de otros compuestos orgánicos. Un nuevo análisis de 2008 de muestras que Miller había guardado encontró al menos ${M.MU_AMINO} aminoácidos distintos.</p>
      <p><b>Lo que demuestra</b>: que pueden formarse moléculas orgánicas sencillas a partir de moléculas inorgánicas con una fuente de energía. <b>Lo que no demuestra</b>: los geólogos piensan ahora que la atmósfera primitiva era sobre todo dióxido de carbono y nitrógeno, lo que da rendimientos menores; y tampoco explica cómo esas moléculas pequeñas se unieron en polímeros, ni cómo algo empezó a copiarse a sí mismo. Las moléculas orgánicas también llegan a la Tierra en meteoritos y pueden haberse formado en las fuentes hidrotermales del fondo marino.</p>`,
    cam: { target: [ST.mu - 0.2, 0, 0], az: 0, el: 6, dist: 30 }, lit: 'trap', look: {}, scene: 'mu',
    fig: "El aparato de Miller–Urey",
  },
  {
    kicker: "A2.1 · IB Biology HL", title: "El mundo del ARN", sub: "una molécula que es gen y enzima a la vez",
    body: `
      <p class="lede">En las células actuales, el ADN guarda la información y las proteínas catalizan, y cada uno es necesario para fabricar al otro. ¿Cuál fue primero? Quizá ninguno: el <b>ARN</b> puede hacer ambos trabajos.</p>
      <ul>
        <li>El ARN guarda información en su secuencia de bases, y esa secuencia puede copiarse por apareamiento de bases complementarias, A con U y G con C, como en la figura.</li>
        <li>Algunos ARN son catalizadores: las <b>ribozimas</b>. El núcleo de todo ribosoma, donde se forman los enlaces peptídicos, es ARN, no proteína.</li>
      </ul>
      <p>La hipótesis del <b>mundo de ARN</b> propone que la vida primitiva usó ARN para ambas funciones: moléculas de ARN que catalizaban su propia copia. La selección natural podía actuar entonces sobre ellas, ya que los ARN que mejor se copiaban se volverían los más comunes. El ADN, más estable, y las proteínas, mejores catalizadores, habrían tomado el relevo más tarde.</p>
      <p><b>El problema de la exactitud.</b> Sin corrección de errores, el copiado comete fallos. Si un replicador primitivo cometiera un error por cada ${1 / M.FID.err} bases, la probabilidad de copiar sin error un ARN de ${M.FID.length} bases sería:</p>
      <div class="eq">${tex(String.raw`(1 - ${M.FID.err})^{${M.FID.length}} = ${f(M.P_PERFECT, 3)}`)}</div>
      <p>solo de alrededor de ${Math.round(M.P_PERFECT * 100)} %. Los errores limitan cuánto puede medir una molécula que se copia a sí misma y, por tanto, cuánta información puede llevar.</p>`,
    cam: { target: [ST.rna, 0.3, 0], az: 0, el: 6, dist: 27 }, lit: 'newstrand', look: {}, scene: 'rna',
    fig: "Una plantilla de ARN que se copia",
  },
  {
    kicker: "A2.1 · IB Biology HL", title: "Protocélulas", sub: "membranas que se forman solas",
    body: `
      <p class="lede">Una célula necesita un límite. Los ácidos grasos forman uno por sí solos.</p>
      <p>Un ácido graso es <b>anfipático</b>: tiene una cabeza hidrofílica y una cola hidrofóbica. En agua, las colas se agrupan lejos del agua. Los grupos pequeños forman <b>micelas</b>, esferas con las cabezas hacia afuera; a concentraciones mayores forman <b>vesículas</b>, esferas huecas con una pared de <b>bicapa</b>, con las colas enfrentadas. Nada tiene que construirlas: se ensamblan porque esa disposición tiene la energía más baja.</p>
      <p>Los experimentos con vesículas de ácidos grasos muestran que pueden:</p>
      <ul>
        <li>dejar entrar moléculas pequeñas, como los nucleótidos, y retener en su interior polímeros de ARN;</li>
        <li>crecer al incorporar más ácidos grasos y dividirse cuando se estiran o se agitan;</li>
        <li>formarse más rápido sobre partículas de arcilla, que además ayudan a que los nucleótidos de ARN se unan en cadenas.</li>
      </ul>
      <p>Un compartimento mantiene un ARN junto con lo que produce, de modo que un replicador mejor beneficia a sus propias copias: la selección puede actuar sobre todo el conjunto. Eso es una <b>protocélula</b>.</p>
      <p><b>Membrana para dividirse.</b> Cuando una vesícula esférica se divide en dos hijas con el mismo volumen total, cada una tiene la mitad del volumen, así que cada radio disminuye en un factor de 2<sup>1/3</sup>. El área total de membrana necesaria aumenta:</p>
      <div class="eq">${tex(String.raw`\frac{2 \times 4\pi r_d^2}{4\pi r^2} = 2 \times 2^{-2/3} = 2^{1/3} = ${f(M.AREA_GAIN, 2)}`)}</div>
      <p>por lo que debe producir alrededor de ${Math.round((M.AREA_GAIN - 1) * 100)} % más de membrana antes de poder dividirse.</p>`,
    cam: { target: [ST.proto - 0.6, 0, 0], az: 0, el: 4, dist: 29 }, lit: 'bilayer', look: {}, scene: 'proto',
    fig: "Una micela y una vesícula, en corte",
  },
  {
    kicker: "A2.1 · IB Biology HL", title: "LUCA", sub: "el último ancestro común universal",
    body: `
      <p class="lede">Toda la vida actual comparte rasgos demasiado detallados para haber surgido por separado, así que toda desciende de una sola población de células: <b>LUCA</b>, el último ancestro común universal.</p>
      <p>Lo comparte toda célula viva:</p>
      <ul>
        <li>el ADN como material genético, con genes que se copian por apareamiento de bases complementarias;</li>
        <li>el mismo código genético (con muy pocas variantes pequeñas);</li>
        <li>ribosomas que traducen el ARNm en proteínas a partir de los mismos 20 aminoácidos;</li>
        <li>el ATP como moneda de energía, producido por la ATP sintasa;</li>
        <li>una membrana de lípidos alrededor de la célula.</li>
      </ul>
      <p>LUCA no fue la primera vida. Hubo formas anteriores, y probablemente otros linajes vivos al mismo tiempo, pero solo sobreviven los descendientes de LUCA. Al comparar genes presentes tanto en bacterias como en arqueas, un estudio de 2016 rastreó ${M.LUCA.families} familias de proteínas hasta LUCA. Sugieren que vivía sin oxígeno, usaba hidrógeno gaseoso y dióxido de carbono y toleraba el calor: muy parecido a los microbios que hoy se encuentran en las <b>fuentes hidrotermales</b> del fondo marino profundo. Las estimaciones de cuándo vivió van de hace unos ${M.LUCA.age[0]} a ${M.LUCA.age[1]} mil millones de años.</p>
      <p>A partir de LUCA, el árbol se divide en <b>bacterias</b> y <b>arqueas</b>; los <b>eucariontes</b> surgieron más tarde, de la fusión de una célula de arquea con una bacteria que se convirtió en la mitocondria.</p>`,
    cam: { target: [ST.luca + 0.2, 0.2, 0], az: 0, el: 4, dist: 29 }, lit: 'luca', look: {}, scene: 'luca',
    fig: "El árbol de la vida a partir de LUCA",
  },
  {
    kicker: "A2.1 · IB Biology HL", title: "Evidencia de la vida temprana", sub: "estromatolitos y huellas químicas",
    body: `
      <p class="lede">La vida más antigua no dejó huesos ni conchas. La evidencia está en la roca: en estructuras que construyeron los microbios y en la química del carbono que dejaron.</p>
      <p>Los <b>estromatolitos</b> son montículos formados por capas que producen tapetes de microbios, sobre todo cianobacterias. El tapete pegajoso atrapa sedimento; los microbios crecen hacia arriba a través de él para alcanzar la luz y la capa de abajo se convierte en piedra, así que el montículo crece capa por capa, como en la figura. Los estromatolitos fósiles más antiguos que se aceptan de forma general, en Australia Occidental, tienen unos ${M.EVENTS[3][1]} mil millones de años. Todavía crecen estromatolitos vivos, en unas pocas bahías muy saladas.</p>
      <p>Los estromatolitos modernos crecen unos ${M.STROM.mm} mm al año, así que un montículo de un metro de altura representa:</p>
      <div class="eq">${tex(String.raw`\frac{1000\ \text{mm}}{${M.STROM.mm}\ \text{mm/year}} = ${big(M.YEARS_PER_M).replace(/,/g, '{,}')}\ \text{years}`)}</div>
      <p><b>Huellas químicas.</b> Las enzimas que fijan carbono toman el isótopo más ligero, el carbono-12, un poco más rápido que el carbono-13, así que el carbono que pasó por seres vivos está enriquecido en carbono-12. Se encuentra grafito con esta firma en rocas de unos ${M.EVENTS[2][1]} mil millones de años. Algunos investigadores afirman haber hallado diminutos fósiles en forma de tubo en rocas de fuentes hidrotermales que podrían ser aún más antiguos, pero estos hallazgos son discutidos.</p>
      <p>La evidencia tan antigua siempre es discutible: las rocas se calientan, se comprimen y se alteran, y procesos no vivos pueden imitar algunas de estas señales.</p>`,
    cam: { target: [ST.strom, -0.3, 0], az: 0, el: 10, dist: 28 }, lit: 'mat', look: {}, scene: 'strom',
    fig: "Un estromatolito que crece",
  },
  {
    kicker: "A2.3 · IB Biology HL", title: "Estructura de los virus", sub: "genes dentro de una cubierta de proteína",
    body: `
      <p class="lede">Un virus no es una célula. Fuera de un huésped es una partícula inerte; dentro de uno, se apodera de la maquinaria de la célula para hacer copias de sí mismo.</p>
      <p>Rasgos que comparten todos los virus:</p>
      <ul>
        <li><b>pequeños</b>: la mayoría mide de 20 a 300 nm, mucho menos que una bacteria;</li>
        <li><b>material genético</b>: ADN o ARN, nunca ambos, con pocos genes;</li>
        <li>una <b>cápside</b>, una cubierta formada por muchas copias de una o unas pocas proteínas (capsómeros);</li>
        <li>sin citoplasma, sin ribosomas y sin metabolismo: pocas enzimas propias, o ninguna;</li>
        <li>solo se reproducen dentro de una célula huésped: son parásitos intracelulares <b>obligados</b>.</li>
      </ul>
      <p>Algunos virus tienen además una <b>envoltura</b>, una capa de membrana tomada de la célula huésped al salir de ella, cubierta de glicoproteínas virales que se unen a la siguiente célula huésped. La figura muestra un virus sin envoltura (izquierda) y uno con ella (derecha), abiertos para mostrar el genoma del interior.</p>
      <table class="data">
        <tr><th>partícula</th><th>tamaño (nm)</th><th>cuántas caben a lo largo de una E. coli (${big(M.ECOLI)} nm)</th></tr>
        ${M.SIZES.map(([n, d]) => `<tr><td>${n}</td><td>${d}</td><td>${f(M.ECOLI / d, 1)}</td></tr>`).join('')}
      </table>`,
    cam: { target: [ST.vstruct, 0, 0], az: 0, el: 6, dist: 28 }, lit: 'capsid', look: {}, scene: 'vstruct',
    fig: "Dos virus, en corte",
  },
  {
    kicker: "A2.3 · IB Biology HL", title: "Diversidad de los virus", sub: "muchas formas, muchos genomas",
    body: `
      <p class="lede">Más allá de los rasgos comunes, los virus difieren en casi todo: su material genético, la forma de la cápside, si tienen o no envoltura y qué infectan.</p>
      <table class="data">
        <tr><th>virus</th><th>genoma</th><th>cápside</th><th>envoltura</th><th>huéspedes</th></tr>
        ${M.DIVERSITY.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}
      </table>
      <ul>
        <li><b>Genoma</b>: ADN o ARN, monocatenario o bicatenario, en una sola pieza o en varias. El virus de la influenza lleva sus genes en 8 fragmentos de ARN separados.</li>
        <li><b>Cápside</b>: helicoidal (una varilla o espiral de proteína alrededor del ácido nucleico), icosaédrica (20 caras triangulares) o compleja, como la de los fagos de cabeza y cola.</li>
        <li><b>Huéspedes</b>: todo tipo de organismo tiene virus. Los que infectan bacterias son <b>bacteriófagos</b>.</li>
        <li>Algunos llevan una enzima: el VIH trae <b>transcriptasa inversa</b>, que fabrica ADN a partir de su ARN.</li>
      </ul>
      <p>Esta diversidad es una de las razones por las que la mayoría de los biólogos piensa que los virus no surgieron todos una sola vez, de un único ancestro, sino varias veces.</p>`,
    cam: { target: [ST.vdiv, 0.2, 0], az: 0, el: 8, dist: 28 }, lit: 't4', look: {}, scene: 'vdiv',
    fig: "Un virus helicoidal, uno icosaédrico y uno complejo",
  },
  {
    kicker: "A2.3 · IB Biology HL", title: "El ciclo lítico", sub: "infectar, copiar, estallar",
    body: `
      <p class="lede">En el ciclo <b>lítico</b>, un virus entra en una célula, la usa para fabricar nuevos virus y la mata.</p>
      <table class="data">
        <tr><th>paso</th><th></th></tr>
        ${M.LYTIC_STEPS.map(([, s], k) => `<tr><td>${k + 1}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p>Un bacteriófago como el lambda o el T4 se une a receptores de la pared celular bacteriana e inyecta su ADN; la cubierta de proteína se queda afuera. Los genes del fago toman el control: las enzimas, los ribosomas, el ATP y los nucleótidos del huésped fabrican ahora ADN y proteínas del fago. Se ensamblan nuevos fagos y una enzima del fago descompone la pared celular desde dentro. La célula estalla (se lisa).</p>
      <p>Para el T4 a la temperatura corporal, el ciclo dura unos ${M.LYTIC.minutes} minutos y cada célula libera unos ${M.LYTIC.burst} fagos nuevos (la figura muestra ${M.LYTIC.shown}). Cada uno puede infectar a otra célula, así que después de tres rondas un fago podría dar:</p>
      <div class="eq">${tex(String.raw`${M.LYTIC.burst}^3 = ${big(M.LYTIC.burst ** 3).replace(/,/g, '{,}')}\ \text{phages}`)}</div>
      <p>en unos ${3 * M.LYTIC.minutes} minutos, por lo que un fago puede eliminar un cultivo bacteriano en una tarde.</p>`,
    cam: { target: [ST.lytic, -0.2, 0], az: 0, el: 6, dist: 27 }, lit: 'newphages', look: {}, scene: 'lytic',
    fig: "El ciclo lítico de un fago",
  },
  {
    kicker: "A2.3 · IB Biology HL", title: "El ciclo lisogénico", sub: "escondido en el cromosoma del huésped",
    body: `
      <p class="lede">Algunos fagos, como el lambda, tienen una segunda opción: en lugar de matar la célula de inmediato, pasan a formar parte de ella.</p>
      <table class="data">
        <tr><th>paso</th><th></th></tr>
        ${M.LYSO_STEPS.map(([, s], k) => `<tr><td>${k + 1}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p>Tras la inyección, el ADN del fago se corta y se une al cromosoma del huésped en un sitio concreto. Allí es un <b>profago</b>: la mayoría de sus genes están desactivados por una proteína represora que él mismo produce. Cada vez que la bacteria copia su cromosoma y se divide, el profago también se copia, de modo que tras n divisiones hay 2<sup>n</sup> células que lo llevan, sin que se haya producido un solo fago nuevo.</p>
      <p>Cuando la célula sufre daño, por ejemplo por luz ultravioleta, el profago se corta de nuevo y entra en el ciclo lítico: un fago que abandona un huésped que quizá muera de todos modos.</p>
      <p>Los profagos pueden cambiar a sus huéspedes. La toxina que hace que <i>Vibrio cholerae</i> cause el cólera está codificada por genes de un profago: las cepas que no lo tienen son inofensivas.</p>`,
    cam: { target: [ST.lyso, 0, 0], az: 0, el: 6, dist: 26 }, lit: 'prophage', look: {}, scene: 'lyso',
    fig: "El ciclo lisogénico de un fago",
  },
  {
    kicker: "A2.3 · IB Biology HL", title: "Origen de los virus", sub: "tres hipótesis",
    body: `
      <p class="lede">Los virus no dejan fósiles, así que su origen se discute a partir de sus genes y su estructura. Hay tres ideas principales.</p>
      <ul>
        <li><b>Escape</b> (progresivo): fragmentos de ADN o ARN de una célula, como los plásmidos o los transposones, adquirieron la capacidad de moverse entre células y ganaron una cubierta de proteína.</li>
        <li><b>Reducción</b> (regresivo): los virus descienden de células pequeñas que vivían como parásitos dentro de otras células y perdieron los genes que ya no necesitaban. Los <b>virus gigantes</b> apoyan esta idea para algunos grupos: el mimivirus mide unos ${M.MIMI.nm} nm con sus fibras, más que algunas bacterias, y tiene unos ${big(M.MIMI.genes)} genes, entre ellos algunos de partes de la maquinaria para fabricar proteínas.</li>
        <li><b>Virus primero</b>: los virus descienden de moléculas del mundo de ARN que se copiaban a sí mismas, más antiguas que las células.</li>
      </ul>
      <p>Dos hechos enmarcan el debate. Los virus usan el mismo código genético que sus huéspedes y dependen de los ribosomas del huésped, lo que sugiere que, tal como los conocemos, evolucionaron junto con las células o después de ellas. Y los virus son tan diversos, con casi ningún gen compartido por todos, que probablemente surgieron más de una vez: distintos grupos pueden tener orígenes distintos.</p>
      <p>Lo que comparten es <b>convergente</b>: el mismo modo de vida, como pequeños parásitos obligados, alcanzado desde puntos de partida distintos.</p>`,
    cam: { target: [ST.vorig + 0.1, 0.1, 0], az: 0, el: 6, dist: 28 }, lit: 'escape', look: {}, scene: 'vorig',
    fig: "Escape, reducción y virus primero",
  },
  {
    kicker: "A2.3 · IB Biology HL", title: "Evolución rápida de los virus", sub: "la influenza y el VIH",
    body: `
      <p class="lede">Los virus evolucionan más rápido que cualquier otra cosa que conocemos, por tres razones: poblaciones enormes, generaciones muy cortas y altas tasas de mutación, ya que los virus de ARN copian sus genes sin corrección de errores.</p>
      <p><b>VIH.</b> Su transcriptasa inversa comete unos ${f(M.HIVR.rate * 1e5, 0)} errores por cada 100,000 nucleótidos copiados. Con un genoma de unos ${big(M.HIVR.genome)} nucleótidos:</p>
      <div class="eq">${tex(String.raw`${big(M.HIVR.genome).replace(/,/g, '{,}')} \times ${f(M.HIVR.rate * 1e5, 0)} \times 10^{-5} \approx ${f(M.HIV_MUT, 2)}\ \text{new mutations per copy}`)}</div>
      <p>Una infección sin tratar produce unos 10<sup>10</sup> virus nuevos al día, así que unos ${big(M.PER_SITE)} de ellos llevan un cambio en una posición cualquiera. Los mutantes que resisten un fármaco, o que escapan de los anticuerpos de la persona, aparecen en cuestión de días. Por eso el VIH se trata con una combinación de fármacos a la vez: un virus necesitaría varias mutaciones raras al mismo tiempo para resistirlos todos.</p>
      <p><b>Influenza.</b> Pequeñas mutaciones en los genes de las proteínas de superficie hemaglutinina y neuraminidasa cambian los antígenos poco a poco (<b>deriva antigénica</b>), de modo que las células de memoria de infecciones o vacunas anteriores reconocen peor las cepas nuevas. La figura muestra una nueva variante que se propaga por una población al escapar de la inmunidad. La vacuna se actualiza cada año. De vez en cuando dos cepas infectan la misma célula, por ejemplo en un cerdo, e intercambian fragmentos enteros de ARN (<b>cambio antigénico</b>), lo que da un virus con una superficie contra la que casi nadie es inmune: la causa de pandemias de influenza como las de 1957, 1968 y 2009.</p>`,
    cam: { target: [ST.drift - 0.4, 0.1, 0], az: 0, el: 4, dist: 30 }, lit: 'newvar', look: {}, scene: 'drift',
    fig: "Una nueva variante de antígeno que se propaga",
  },
];

export const PLATES = {
  protocell: { text: "Una protocélula: una membrana autoensamblada alrededor de moléculas que pueden copiarse a sí mismas. Crece al incorporar ácidos grasos y se divide.", facts: () => [["se necesita membrana para dividirse", `×${f(M.AREA_GAIN, 2)}`]] },
  rna: { text: "ARN: guarda información en su secuencia de bases y algunos ARN catalizan reacciones, entre ellas la copia de ARN.", facts: () => [] },
  dial: { text: `Toda la historia de la Tierra, ${M.EARTH} mil millones de años, dibujada como un día de 24 horas.`, facts: s => [["mil millones de años atrás", f(age(s), 2)], ["hora del reloj", M.hhmm(M.clockOf(age(s)))]] },
  events: { text: "Sucesos de la historia de la Tierra, colocados en su momento del reloj.", facts: () => M.EVENTS.filter((_, k) => k !== 2 && k !== 3).map(([n, t]) => [n, M.hhmm(M.clockOf(t))]) },
  life: { text: "La evidencia más antigua de vida: huellas químicas y luego estromatolitos. Ambos caen en el primer cuarto del día.", facts: () => [[M.EVENTS[2][0], M.hhmm(M.clockOf(M.EVENTS[2][1]))], [M.EVENTS[3][0], M.hhmm(M.clockOf(M.EVENTS[3][1]))]] },
  hand: { text: "La manecilla del reloj: recorre ahora desde la formación de la Tierra hasta hoy.", facts: s => [["mil millones de años atrás", f(age(s), 2)], ["hora del reloj", M.hhmm(M.clockOf(age(s)))]] },
  boil: { text: "Agua en ebullición, el \"océano\": aporta vapor de agua y los productos regresan a ella.", facts: () => [] },
  sparkflask: { text: "Los gases, la \"atmósfera\": metano, amoniaco, hidrógeno y vapor de agua, sin oxígeno.", facts: () => [] },
  spark: { text: "Chispas eléctricas, en lugar de los relámpagos: la energía que rompe enlaces para que se formen otros nuevos.", facts: () => [] },
  tubes: { text: "Tubos de vidrio: el aparato está sellado, así que todo lo que se encontró vino de los materiales iniciales.", facts: () => [] },
  condenser: { text: "El condensador: el agua fría enfría el vapor para que se condense, como la lluvia.", facts: () => [] },
  trap: { text: "Los productos: aminoácidos y otras moléculas orgánicas, que se acumulan a lo largo de los días del experimento.", facts: s => [['day', `${f(M.muDay(s.c), 1)} of ${M.MU.days}`], ["aminoácidos (reanálisis de 2008)", `al menos ${M.MU_AMINO}`]] },
  flow: { text: "Circulación: en azul, los gases y el vapor; en rojo, tras las chispas, las nuevas moléculas orgánicas.", facts: () => [] },
  template: { text: "La cadena molde: una secuencia de bases. Cada base se aparea con una sola pareja: A con U, G con C.", facts: () => [['template', M.RNA.seq], ['copy', M.COPY]] },
  newstrand: { text: "La copia, construida un nucleótido a la vez por apareamiento de bases complementarias. Es el complemento del molde, no un duplicado.", facts: s => [["nucleótidos añadidos", `${M.copied(s.c)} of ${M.RNA.seq.length}`]] },
  ribozyme: { text: "Una ribozima: un ARN plegado que actúa como enzima. Aquí une los nucleótidos nuevos.", facts: () => [] },
  micelle: { text: "Una micela: una sola capa de ácidos grasos enrollada en una bola, con las cabezas hacia afuera y las colas ocultas dentro.", facts: () => [] },
  bilayer: { text: "Una vesícula: una bicapa de ácidos grasos que encierra agua. Se forma sola en el agua.", facts: () => [] },
  freefa: { text: "Ácidos grasos libres: entran y salen de la membrana; una vesícula crece cuando se unen más de los que salen.", facts: () => [] },
  inside: { text: "Dentro de la vesícula: el ARN es demasiado grande para escapar, pero los nucleótidos pueden cruzar la membrana permeable de ácidos grasos.", facts: () => [] },
  luca: { text: "LUCA: el último ancestro común universal de toda la vida actual. No es la primera vida, sino el último ancestro que comparten todos los seres vivos.", facts: () => [["familias de proteínas que se remontan a él", `${M.LUCA.families}`], ['lived', `hace ${M.LUCA.age[0]}–${M.LUCA.age[1]} mil millones de años (estimaciones)`]] },
  bacteria: { text: "Bacterias: procariontes; una de las dos ramas que parten de LUCA.", facts: () => [] },
  archaea: { text: "Arqueas: procariontes, la otra rama. Los eucariontes surgieron de entre ellas.", facts: () => [] },
  eukarya: { text: "Eucariontes: de una célula de arquea que incorporó una bacteria, que se convirtió en la mitocondria.", facts: () => [] },
  mat: { text: "El tapete microbiano: las cianobacterias crecen hacia la luz y atrapan sedimento.", facts: () => [['growth', `unos ${M.STROM.mm} mm al año`]] },
  layers: { text: "Capas: cada una fue en su momento la superficie, luego quedó enterrada y se convirtió en piedra.", facts: () => [["1 m tarda", `${big(M.YEARS_PER_M)} years`]] },
  sediment: { text: "Granos de sedimento que se depositan sobre el tapete pegajoso.", facts: () => [] },
  rock: { text: "Roca más antigua debajo.", facts: () => [] },
  capsid: { text: "La cápside: una cubierta de muchas subunidades de proteína idénticas (capsómeros), a menudo con disposición icosaédrica.", facts: () => [] },
  genome: { text: "El genoma: ADN o ARN, nunca ambos, con de unos pocos a unos cientos de genes.", facts: () => [] },
  envelope: { text: "La envoltura: membrana tomada del huésped cuando el virus salió, con proteínas virales.", facts: () => [] },
  spikes: { text: "Proteínas de espiga: glicoproteínas que se unen a receptores de las células huésped. Son los antígenos a los que se dirigen los anticuerpos.", facts: () => [] },
  scalebar: { text: "La escala: la mayoría de los virus mide de 20 a 300 nm, muy por debajo de la resolución de un microscopio óptico.", facts: () => M.SIZES.slice(0, 3).map(([n, d]) => [n, `${d} nm`]) },
  tmv: { text: "Virus del mosaico del tabaco: una varilla de capsómeros en hélice alrededor de ARN monocatenario. Infecta plantas.", facts: () => [['length', "300 nm"]] },
  adeno: { text: "Adenovirus: una cápside icosaédrica con fibras en sus vértices; ADN bicatenario. Causa resfriados.", facts: () => [['size', "90 nm"]] },
  t4: { text: "Fago T4: una cabeza con ADN sobre una cola que lo inyecta en E. coli. Sin envoltura.", facts: () => [['size', "200 nm con cola"]] },
  host: { text: "La bacteria huésped: su cromosoma se descompone y su maquinaria fabrica las partes de los fagos.", facts: s => [['now', M.lyticStep(s.c)]] },
  phage: { text: "El fago infectante: se une a la pared e inyecta su ADN; su cubierta se queda afuera.", facts: s => [['now', M.lyticStep(s.c)]] },
  phagedna: { text: "ADN del fago, copiado muchas veces por las enzimas del huésped.", facts: s => [['now', M.lyticStep(s.c)]] },
  newphages: { text: "Nuevos fagos, ensamblados dentro de la célula y liberados cuando estalla.", facts: s => [['now', M.lyticStep(s.c)], ["por celda", `about ${M.LYTIC.burst}`], ['cycle', `unos ${M.LYTIC.minutes} min`]] },
  lcell: { text: "La bacteria huésped: crece y se divide con normalidad, llevando el profago.", facts: s => [['now', M.lysoStep(s.c)]] },
  prophage: { text: "El profago: ADN del fago integrado en el cromosoma del huésped, que se copia cada vez que la célula se divide.", facts: s => [['now', M.lysoStep(s.c)]] },
  lphage: { text: "El fago: inyecta su ADN, que se une al cromosoma en lugar de apoderarse de la célula.", facts: () => [] },
  escape: { text: "Escape: un fragmento del material genético de una célula la deja y adquiere una cubierta de proteína.", facts: () => [] },
  giant: { text: "Un virus gigante: tan grande como una bacteria pequeña, con genes de parte de la maquinaria para fabricar proteínas. Evidencia a favor de la reducción.", facts: () => [['size', `unos ${M.MIMI.nm} nm`], ['genes', `about ${big(M.MIMI.genes)}`]] },
  smallbact: { text: "Mycoplasma, una de las bacterias más pequeñas, a escala junto al virus gigante.", facts: () => [['size', "unos 300 nm"]] },
  rnafirst: { text: "Virus primero: ARN que se copiaban a sí mismos desde antes de las células y que luego se volvieron parásitos de ellas.", facts: () => [] },
  oldvar: { text: "Partículas virales con el antiguo antígeno de superficie: las células de memoria de las personas las reconocen, así que se propagan menos.", facts: s => [['share', f(1 - M.share(M.driftGen(s.c)))]] },
  newvar: { text: "Partículas virales con un antígeno nuevo, por unas pocas mutaciones: escapan de la inmunidad existente y se propagan.", facts: s => [['generation', f(M.driftGen(s.c), 1)], ['share', f(M.share(M.driftGen(s.c)))]] },
  sharecurve: { text: "La proporción de la población con la nueva variante, por generación (ilustrativo).", facts: s => [['generation', f(M.driftGen(s.c), 1)], ['share', f(M.share(M.driftGen(s.c)))]] },
};
export const PRACTICE = {};   // the paid questions are in problems/cellorigins.mjs
