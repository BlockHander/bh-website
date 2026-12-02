// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = M.f, k = M.k, r0 = M.r0;
const L = M.LAKE, D = M.DRY, P = M.TIP, De = M.DEER, Fo = M.FOREST, La = M.LAND, W = M.WORLD, Lo = M.LOOP;
const ser = g => M.loopSeries(g).map(v => `${v < 0 ? '−' : ''}${+Math.abs(v).toFixed(2)}`).join(', ');

export const PAGES = [
  {
    kicker: "Capítulo 10", title: "Sistemas y sustentabilidad", sub: "perspectivas, sistemas y los límites de un solo planeta",
    body: `
      <p class="lede">Las ciencias ambientales estudian cómo actúan entre sí las personas y la naturaleza. Este capítulo expone las tres ideas sobre las que se construye el resto del curso: perspectivas, sistemas y sostenibilidad.</p>
      <p><b>Perspectivas</b> (1.1): las personas juzgan de manera distinta un mismo bosque, río o política, porque tienen distintos sistemas de valores ambientales.</p>
      <p><b>Sistemas</b> (1.2): un lago, una granja o la Tierra entera pueden estudiarse como depósitos unidos por flujos, mantenidos estables o alejados por la retroalimentación, y a veces llevados a un nuevo estado.</p>
      <p><b>Sostenibilidad</b> (1.3): usar el capital natural no más rápido de lo que se renueva, atendiendo las necesidades ambientales, sociales y económicas, y medida con huellas, límites planetarios y la dona de la figura: un anillo entre lo que las personas necesitan y lo que el planeta puede soportar.</p>
      <p>Este capítulo está escrito para IB Environmental Systems and Societies (tema 1, fundamentos).</p>`,
    cam: { target: [ST.doughnut, 4.4, 0], az: 0, el: 6, dist: 34 }, lit: 'overshoot', look: {}, scene: 'doughnut',
    fig: "La dona",
  },
  {
    kicker: "1.1 · IB ESS", title: "Perspectivas", sub: "sistemas de valores ambientales",
    body: `
      <p class="lede">Una <b>perspectiva</b> es cómo ve una persona un asunto. Por debajo hay una <b>cosmovisión</b> y, en las cuestiones ambientales, un <b>sistema de valores ambientales</b> (SVA): el conjunto de creencias y valores que determina cómo trata una persona o una sociedad al medio ambiente.</p>
      <p>Un SVA se comporta como un sistema en sí mismo. Sus <b>entradas</b> son la educación, la cultura, la religión, los medios, la familia, las circunstancias económicas y políticas y la experiencia personal; sus <b>salidas</b> son las decisiones, las acciones y las opiniones. Los SVA pueden cambiar a lo largo de una vida, y sociedades enteras cambian (como muchas lo hicieron tras los derrames de petróleo, el esmog y los sustos por plaguicidas de las décadas de 1960 y 1970).</p>
      <p>El <b>espectro</b> de la figura va del <b>ecocéntrico</b> al <b>tecnocéntrico</b>:</p>
      <ul>
        <li><b>Ecocéntrico:</b> primero la naturaleza; tiene valor propio. ${M.EVS[0].name} sostienen que ${M.EVS[0].view}. ${M.EVS[1].name} prefieren ${M.EVS[1].view}.</li>
        <li><b>Antropocéntrico:</b> las personas en el centro, pero que necesitan a la naturaleza: ${M.EVS[2].name.toLowerCase()} creen que ${M.EVS[2].view}.</li>
        <li><b>Tecnocéntrico:</b> la tecnología y el crecimiento resolverán los problemas. ${M.EVS[3].name} piensan que ${M.EVS[3].view}.</li>
      </ul>
      <p>Pocas personas se sitúan en un solo punto para todos los asuntos. Una misma persona puede ser ecocéntrica respecto a un bosque local y tecnocéntrica respecto a la energía. Los sistemas de valores indígenas, y las ideas religiosas de custodia, a menudo unen en una misma visión los valores espirituales, sociales y ecológicos.</p>`,
    cam: { target: [ST.evs, 1.6, 0], az: 0, el: 10, dist: 52 }, lit: 'pointer', look: {}, scene: 'evs',
    fig: "El espectro de los sistemas de valores ambientales",
  },
  {
    kicker: "1.2 · IB ESS", title: "Sistemas", sub: "abiertos, cerrados y aislados",
    body: `
      <p class="lede">Un <b>sistema</b> es un conjunto de partes que interactúan y forman juntas un todo: depósitos de materia y energía unidos por flujos. El <b>pensamiento sistémico</b> examina cómo funcionan juntas las partes, en lugar de cada parte por separado.</p>
      <p>Todo sistema tiene una <b>frontera</b>, elegida por quien lo estudia. Lo que la cruza decide su tipo:</p>
      <ul>
        <li><b>${M.KINDS[0].name}:</b> cruzan tanto la energía como la materia. Casi todo ecosistema es abierto: ${M.KINDS[0].eg}. Entra la luz del Sol; el agua, los nutrientes y los animales van y vienen.</li>
        <li><b>${M.KINDS[1].name}:</b> cruza la energía pero no la materia, así que la materia debe ciclar adentro. ${M.KINDS[1].eg[0].toUpperCase() + M.KINDS[1].eg.slice(1)}: entra luz solar, sale calor, pero casi no se gana ni se pierde materia (unos pocos meteoritos, un poco de gas que escapa al espacio).</li>
        <li><b>${M.KINDS[2].name}:</b> no cruza ninguna. ${M.KINDS[2].eg[0].toUpperCase() + M.KINDS[2].eg.slice(1)}.</li>
      </ul>
      <p>Los sistemas están dentro de otros sistemas: un estanque dentro de un bosque dentro de un bioma dentro de la biosfera. La <b>escala</b> elegida (una hoja, un campo, el planeta) depende de la pregunta que se haga.</p>
      <p>En la figura, la energía es roja y la materia azul. En la caja cerrada, la materia da vueltas y vueltas; en la aislada, también la energía.</p>`,
    cam: { target: [ST.kinds, 2.2, 0], az: 0, el: 12, dist: 52 }, lit: 'closed', look: {}, scene: 'kinds',
    fig: "Sistemas abiertos, cerrados y aislados",
  },
  {
    kicker: "1.2 · IB ESS", title: "Almacenes y flujos", sub: "transferencias y transformaciones",
    body: `
      <p class="lede">Un diagrama de sistema dibuja los <b>depósitos</b> (reservas) como cajas y los <b>flujos</b> como flechas, rotulados como entradas y salidas, con anchos de flecha proporcionales a su tamaño cuando los datos lo permiten.</p>
      <p>Los flujos son de dos tipos:</p>
      <ul>
        <li>Una <b>transferencia</b> mueve materia o energía a un nuevo lugar sin cambiarla: un río que lleva agua, un herbívoro que come una planta (la materia sube por la cadena).</li>
        <li>Una <b>transformación</b> cambia su estado o su forma: la evaporación (de líquido a gas), la fotosíntesis (de energía luminosa a energía química), la descomposición.</li>
      </ul>
      <p><b>La figura</b> (un lago hipotético, miles de m³ al día). Entradas: el río ${L.river}, la lluvia ${L.rain} en promedio. Salidas: el arroyo de desagüe ${L.outflow}, la evaporación ${L.evap}. Las entradas ${L.inputs} = las salidas ${L.outputs}, así que a lo largo de un año el depósito se mantiene estable en torno a ${k(L.V)}: un <b>equilibrio de estado estacionario</b>. La lluvia sube y baja a lo largo del año, y la reserva oscila ${k(L.swing)} a cada lado de su media y luego regresa.</p>
      <div class="eq">${tex(String.raw`\text{change in storage} = \text{inputs} - \text{outputs}`)}</div>
      <p><b>Un mes seco.</b> Si la lluvia baja a ${D.rain} durante ${D.days} días, el flujo neto es ${L.river} + ${D.rain} − ${L.outputs} = ${f(D.net, 0)} al día, y el lago pierde ${k(-D.change)} mil m³.</p>
      <p>El <b>tiempo de residencia</b> es cuánto tiempo, en promedio, permanece la materia en un depósito: ${k(L.V)} ÷ ${L.outputs} = ${f(L.residence, 0)} días para el agua de este lago.</p>`,
    cam: { target: [ST.flows, 3.4, 0], az: 10, el: 10, dist: 34 }, lit: 'evap', look: {}, scene: 'flows',
    fig: "El balance hídrico de un lago",
  },
  {
    kicker: "1.2 · IB ESS", title: "Retroalimentación", sub: "negativa y positiva",
    body: `
      <p class="lede">La <b>retroalimentación</b> ocurre cuando un cambio en un sistema desencadena efectos que regresan y actúan sobre el propio cambio.</p>
      <p>La <b>retroalimentación negativa</b> contrarresta el cambio y devuelve el sistema hacia donde estaba: lo <b>estabiliza</b>. Una pareja depredador–presa: más liebres alimentan a más linces, que se comen más liebres, así que las liebres vuelven a bajar. La temperatura corporal, mantenida por el sudor y los escalofríos, es otro caso.</p>
      <p>La <b>retroalimentación positiva</b> amplifica el cambio y empuja al sistema más lejos: lo <b>desestabiliza</b>. El calentamiento derrite el hielo marino; el agua oscura abierta absorbe más luz solar que el hielo; eso calienta aún más el agua y derrite más hielo. El deshielo del permafrost que libera metano es otro.</p>
      <p><b>La figura, en números.</b> Un cambio de ${Lo.d0} da vueltas por un ciclo ${Lo.n} veces. Donde cada pasada devuelve ${Lo.neg} veces el cambio (retroalimentación negativa), se reduce: ${ser(Lo.neg)}. Donde cada pasada devuelve ${Lo.pos} veces el cambio (retroalimentación positiva), crece: ${ser(Lo.pos)}.</p>
      <p>La bola en un cuenco rueda de regreso al fondo: estable. La bola en la cima de una colina, una vez empujada, rueda cada vez más rápido: inestable. Los sistemas reales suelen tener ambos tipos de ciclo, y su equilibrio decide lo que ocurre.</p>`,
    cam: { target: [ST.feedback, 2.0, 0], az: 0, el: 10, dist: 38 }, lit: 'hill', look: {}, scene: 'feedback',
    fig: "Retroalimentación negativa y positiva",
  },
  {
    kicker: "1.2 · IB ESS", title: "Equilibrios y puntos de inflexión", sub: "estados estables, y saltos entre ellos",
    body: `
      <p class="lede">Un <b>equilibrio</b> es la tendencia de un sistema a permanecer como está. Los sistemas naturales están en <b>equilibrio de estado estacionario</b>: las entradas y las salidas siguen fluyendo, y el sistema oscila en torno a un promedio. Un <b>equilibrio estático</b>, sin que nada fluya (una roca sobre una mesa), es raro en la naturaleza.</p>
      <p>Un equilibrio es <b>estable</b> si la retroalimentación negativa devuelve el sistema a su estado tras una perturbación, e <b>inestable</b> si no. Algunos sistemas tienen más de un estado estable.</p>
      <p>Un <b>punto de inflexión</b> es un umbral en el que un pequeño cambio adicional lleva al sistema a un nuevo estado, a menudo impulsado por retroalimentación positiva, y a menudo difícil de revertir.</p>
      <p><b>La figura</b> (un modelo, en unidades arbitrarias). Un lago somero puede ser claro, con plantas con raíces que sujetan el lodo, o turbio, espeso de algas. El paisaje <i>V</i>(<i>x</i>) = <i>x</i><sup>4</sup>/4 − <i>x</i><sup>2</sup>/2 − <i>px</i> tiene un valle para cada estado, y la carga de nutrientes <i>p</i> lo inclina. A medida que sube el fósforo, el valle claro se vuelve poco profundo y desaparece con una carga de ${r0(P.up)}: el lago se vuelca a turbio. Reducir la carga a donde estaba no lo devuelve. Solo por debajo de ${r0(P.down)} desaparece el valle turbio y el lago pasa a claro. Ese retraso es la <b>histéresis</b>.</p>
      <p>Los puntos de inflexión del sistema terrestre incluyen la selva amazónica que se vuelve sabana, la muerte de los arrecifes de coral y el derretimiento de la capa de hielo de Groenlandia más allá de toda recuperación.</p>`,
    cam: { target: [ST.tip, 2.2, 0], az: 0, el: 8, dist: 34 }, lit: 'ball', look: {}, scene: 'tip',
    fig: "Un lago con dos estados estables",
  },
  {
    kicker: "1.2 · IB ESS", title: "Modelos", sub: "versiones simplificadas de los sistemas",
    body: `
      <p class="lede">Un <b>modelo</b> es una versión simplificada de un sistema, que sirve para entenderlo y predecir cómo cambiará. Los modelos pueden ser físicos (un tanque de agua), diagramas (cajas y flechas), matemáticos (ecuaciones) o simulaciones por computadora (modelos climáticos).</p>
      <p><b>La figura</b> (hipotética). Unos venados llegan a una isla sin depredadores. Un <b>modelo logístico</b> dice que crecen a ${De.r} al año cuando son pocos, y se frenan al acercarse a una capacidad de carga de ${De.K}:</p>
      <div class="eq">${tex(String.raw`N(t) = \frac{${De.K}}{1 + ${(De.K - De.N0) / De.N0}\,e^{-${De.r}t}}`)}</div>
      <p>Partiendo de ${De.N0}, predice ${r0(De.t6)} venados después de 6 años y alcanza la mitad de la capacidad de carga en el año ${f(De.half, 1)}. Los conteos anuales (azules) se dispersan en torno a la curva: un invierno duro, un conteo que se pasó por alto.</p>
      <p><b>Fortalezas:</b> los modelos hacen más fáciles de comprender los sistemas complejos, permiten probar “qué pasaría si” sin dañar el sistema real y predicen el futuro. <b>Limitaciones:</b> dejan cosas fuera, se apoyan en supuestos y solo son tan buenos como sus datos; modelos distintos pueden dar respuestas distintas, y ninguno es el sistema mismo. Los modelos se juzgan por qué tan bien coinciden con las observaciones, y se mejoran cuando no coinciden.</p>`,
    cam: { target: [ST.models - 1.4, 3.2, 0], az: 0, el: 6, dist: 40 }, lit: 'deermodel', look: {}, scene: 'models',
    fig: "Un modelo y sus datos",
  },
  {
    kicker: "1.3 · IB ESS", title: "Sustentabilidad", sub: "capital natural e ingreso natural",
    body: `
      <p class="lede">La <b>sostenibilidad</b> es el uso de los recursos de una manera que permite renovarlos, de modo que el sistema siga produciéndolos. El <b>desarrollo sostenible</b> satisface las necesidades del presente sin comprometer la capacidad de las generaciones futuras de satisfacer las suyas (Informe Brundtland, 1987).</p>
      <p>El <b>capital natural</b> es la reserva de recursos naturales que pueden producir bienes y servicios: un bosque, una población de peces, un suelo fértil, un acuífero. El <b>ingreso natural</b> es el rendimiento que da: la madera nueva del año, los peces que nacen, el agua que se recarga. Vivir de forma sostenible significa vivir del ingreso, nunca del capital.</p>
      <p><b>La figura</b> (hipotética). Un bosque tiene ${k(Fo.S0)} m³ de madera y crece ${Fo.g * 100}% al año: un ingreso natural de ${k(Fo.income)} m³. Cosechar ${Fo.low} m³ al año toma exactamente el ingreso, y la reserva se mantiene en ${k(Fo.S0)}. Cosechar ${Fo.high} m³ al año se come el capital; el crecimiento cae a medida que la reserva se reduce, y después de ${Fo.years} años quedan ${k(Fo.end)} m³, los tocones rojos.</p>
      <div class="eq">${tex(String.raw`S_{n+1} = 1.03\,S_n - h`)}</div>
      <p>El capital natural también da <b>servicios ecosistémicos</b> que no se cosechan: control de inundaciones, polinización, agua limpia, regulación del clima. Parte del capital se renueva rápido (los cultivos), parte despacio (el suelo) y parte nada en escalas de tiempo humanas (los combustibles fósiles, los minerales).</p>`,
    cam: { target: [ST.capital, 0.8, 0], az: 0, el: 30, dist: 36 }, lit: 'over', look: {}, scene: 'capital',
    fig: "Capital natural e ingreso natural",
  },
  {
    kicker: "1.3 · IB ESS", title: "Tres pilares y los ODS", sub: "ambiental, social y económico",
    body: `
      <p class="lede">La sostenibilidad tiene tres <b>pilares</b>, y los tres deben mantenerse en pie:</p>
      <ul>
        ${M.PILLARS.map(([n, d]) => `<li><b>${n[0].toUpperCase() + n.slice(1)}:</b> ${d}.</li>`).join('')}
      </ul>
      <p>Un proyecto que gana dinero pero destruye un humedal, o que protege un bosque desalojando a las personas que viven en él, no es sostenible. En la figura, a medida que el pilar ambiental se debilita, todo el techo se inclina.</p>
      <p>Los <b>Objetivos de Desarrollo Sostenible</b> (ODS) de la ONU son ${M.SDGS.length} objetivos con 169 metas, acordados por todos los Estados miembros en 2015 para el año 2030. Unen los pilares: acabar con la pobreza y el hambre (objetivos 1 y 2), salud y educación, agua limpia (6), energía limpia (7), ciudades sostenibles (11), consumo responsable (12), acción por el clima (13), vida submarina (14) y de ecosistemas terrestres (15).</p>
      <p>Los objetivos sirven para fijar metas compartidas y medir el progreso. Los críticos señalan que algunos entran en conflicto (el crecimiento, objetivo 8, frente a la acción por el clima, objetivo 13), que no son vinculantes y que el avance en 2025 iba muy atrasado en la mayoría de las metas.</p>`,
    cam: { target: [ST.pillars, 1.6, 0], az: 0, el: 10, dist: 30 }, lit: 'penv', look: {}, scene: 'pillars',
    fig: "Tres pilares y diecisiete objetivos",
  },
  {
    kicker: "1.3 · IB ESS", title: "Huella y biocapacidad", sub: "lo que usamos frente a lo que se renueva",
    body: `
      <p class="lede">La <b>huella ecológica</b> es el área de tierra y agua biológicamente productivas necesaria para suministrar los recursos que usa una población y absorber sus desechos, en <b>hectáreas globales</b> (gha): hectáreas con la productividad promedio mundial. La <b>biocapacidad</b> es el área realmente disponible para suministrarlos.</p>
      <p>Si la huella es mayor que la biocapacidad, la población tiene un <b>déficit ecológico</b>: importa recursos, o agota su capital natural, o vierte dióxido de carbono a la atmósfera.</p>
      <p><b>La figura</b> (un país hipotético de ${La.pop} millones). La huella por persona es ${La.parts.map(([n, v]) => `${n} ${f(v, 1)}`).join(', ')}: ${f(La.per, 1)} gha en total. La biocapacidad es de ${f(La.bio, 1)} gha por persona.</p>
      <div class="eq">${tex(String.raw`\text{deficit} = ${f(La.per, 1)} - ${f(La.bio, 1)} = ${f(La.deficit, 1)}\ \text{gha a person}`)}</div>
      <p>Para todo el país, ${f(La.deficit, 1)} × ${La.pop} millones = ${k(La.total)} millones de gha. La biocapacidad del mundo es de unas ${W.bio} gha por persona, así que si todos vivieran así necesitaríamos ${f(La.per, 1)} ÷ ${W.bio} = ${f(La.earths, 2)} Tierras. La humanidad en conjunto usa unas ${W.per} gha por persona: ${f(W.earths, 1)} Tierras (Global Footprint Network).</p>
      <p>La huella de carbono, el bosque que haría falta para absorber nuestro CO<sub>2</sub>, es la parte más grande para la mayoría de los países ricos. Las huellas son fáciles de entender, pero dejan fuera algunos impactos (contaminación tóxica, uso del agua) y se apoyan en muchas estimaciones.</p>`,
    cam: { target: [ST.footprint, 2.4, 0], az: 0, el: 8, dist: 34 }, lit: 'foot', look: {}, scene: 'footprint',
    fig: "Huella frente a biocapacidad",
  },
  {
    kicker: "1.3 · IB ESS", title: "Límites planetarios", sub: "un espacio operativo seguro para la humanidad",
    body: `
      <p class="lede">El modelo de los <b>límites planetarios</b> (Rockström y otros, 2009, actualizado por Richardson y otros, 2023) nombra nueve procesos del sistema terrestre y, para cada uno, un límite más allá del cual el riesgo de cambios grandes, abruptos o irreversibles aumenta bruscamente.</p>
      <p>Dentro de los límites hay un <b>espacio operativo seguro</b>: la Tierra como fue durante el Holoceno, los 10,000 años estables en los que se desarrollaron la agricultura y las ciudades.</p>
      <p>Los nueve: ${M.BOUNDS.map(([n]) => n.toLowerCase()).join('; ')}.</p>
      <p>La evaluación de 2023 encontró ${M.CROSSED} de los nueve superados (rojo en la figura): el cambio climático, la integridad de la biosfera, el cambio en el uso del suelo, el cambio en el agua dulce, los flujos biogeoquímicos de nitrógeno y fósforo, y las nuevas entidades (sustancias químicas sintéticas y plásticos). La acidificación de los océanos estaba cerca de su límite, y una actualización de 2025 la juzgó también superada. La capa de ozono se está recuperando dentro de su límite gracias al Protocolo de Montreal.</p>
      <p><b>Fortalezas:</b> fija límites globales basados en la ciencia y muestra cómo interactúan los procesos. <b>Limitaciones:</b> algunos límites son difíciles de medir, son promedios globales que ocultan daños regionales y no dicen nada sobre qué tan justamente se reparte el espacio seguro, lo que añade la página siguiente.</p>`,
    cam: { target: [ST.bounds, 4.2, 0], az: 0, el: 4, dist: 40 }, lit: 'bounds', look: {}, scene: 'bounds',
    fig: "Nueve límites planetarios",
  },
  {
    kicker: "1.3 · IB ESS", title: "La economía de la dona", sub: "un espacio seguro y justo",
    body: `
      <p class="lede">La <b>economía de la dona</b> (Kate Raworth, 2017) dibuja el objetivo de una economía como un anillo. El borde interior es un <b>piso social</b>: ${M.SOCIAL.length} necesidades esenciales que nadie debería dejar de tener. El borde exterior es un <b>techo ecológico</b>: los ${M.ECOLOGICAL.length} límites planetarios.</p>
      <p>Entre ambos está el <b>espacio seguro y justo para la humanidad</b>. Caer por debajo del piso es una <b>carencia</b> (azul en la figura): personas sin suficiente comida, agua, energía, educación o voz política. Rebasar el techo es un <b>exceso</b> (rojo): cambio climático, pérdida de biodiversidad, carga de nitrógeno y fósforo.</p>
      <p>Hoy la humanidad está en ambos a la vez: miles de millones con carencias en necesidades básicas, y varios límites ya superados. El modelo pide una economía <b>regenerativa</b> (que trabaje con los ciclos naturales, como lo hace una economía circular) y <b>distributiva</b> (que reparta el valor con justicia), en lugar de una que necesite un crecimiento sin fin.</p>
      <p>Algunas ciudades, entre ellas Ámsterdam en 2020, han usado la dona para fijar políticas locales. Los críticos dicen que describe una meta sin un plan completo para alcanzarla, y que algunas dimensiones son difíciles de medir.</p>`,
    cam: { target: [ST.doughnut, 4.4, 0], az: 0, el: 4, dist: 30 }, lit: 'short', look: {}, scene: 'doughnut',
    fig: "El espacio seguro y justo",
  },
];

const EV = Object.fromEntries(M.EVS.map(e => [e.key, { text: `${e.name}: ${e.view}.`, facts: () => [["en el espectro", M.bandAt(e.pos)]] }]));
const KD = Object.fromEntries(M.KINDS.map(x => [x.key, { text: `${x.name}: ${x.energy ? 'energy' : "sin energía"} y ${x.matter ? 'matter' : "sin materia"} cruzan el límite.`, facts: () => [['examples', x.eg]] }]));
export const PLATES = {
  // 1.1
  spectrum: { text: "Los sistemas de valores ambientales se sitúan a lo largo de un espectro, del ecocéntrico al tecnocéntrico.", facts: () => M.BANDS.map(([n, a, b]) => [n, `${r0(a * 100)}–${r0(b * 100)}% del recorrido`]) },
  ...EV,
  pointer: { text: "El SVA de una persona, moldeado por la cultura, la religión, la educación, los medios y la experiencia. Puede moverse a lo largo de una vida.", facts: s => { const p = M.evsAt(M.U(s, 'evs')); return [['position', `${r0(p * 100)}% hacia lo tecnocéntrico`], ['closest', M.nearestEvs(p).name]]; } },
  // 1.2
  ...KD,
  lake: { text: "El lago: un almacén de agua.", facts: s => [["almacenadas ahora", `${k(M.storeAt(M.U(s, 'flows')))} mil m³`], ["tiempo de residencia", `${f(L.residence, 0)} days`]] },
  river: { text: "El río: una transferencia. El agua entra al lago sin cambiar de estado.", facts: () => [['flow', `${L.river} mil m³ al día`]] },
  outflow: { text: "El arroyo de salida: una transferencia hacia afuera.", facts: () => [['flow', `${L.outflow} mil m³ al día`]] },
  rain: { text: "Lluvia: una entrada que sube y baja con las estaciones.", facts: s => [['now', `${f(M.rainAt(M.U(s, 'flows')), 1)} mil m³ al día`], ['mean', `${L.rain}`]] },
  evap: { text: "Evaporación: una transformación. El agua líquida se vuelve vapor y se lleva energía.", facts: () => [['flow', `${L.evap} mil m³ al día`]] },
  bowl: { text: "Retroalimentación negativa: cada pasada por el ciclo invierte y reduce el cambio.", facts: s => [["ganancia del bucle", `${Lo.neg}`], ["cambio ahora", `${+(Lo.d0 * Lo.neg ** M.loopAt(M.U(s, 'feedback'))).toFixed(2)}`]] },
  hill: { text: "Retroalimentación positiva: cada pasada por el ciclo suma al cambio.", facts: s => [["ganancia del bucle", `${Lo.pos}`], ["cambio ahora", `${+(Lo.d0 * Lo.pos ** M.loopAt(M.U(s, 'feedback'))).toFixed(2)}`]] },
  landscape: { text: "El paisaje de estabilidad. Cada valle es un estado estable; la carga de nutrientes inclina el terreno.", facts: s => [['load', r0(M.loadOf(M.pAt(M.U(s, 'tip'))))]] },
  ball: { text: "El estado del lago: descansa en el fondo del valle en que esté.", facts: s => [['state', M.ballAt(M.U(s, 'tip')).turbid ? 'turbid' : 'clear']] },
  pond: { text: "El lago: claro con plantas con raíces, o turbio con algas.", facts: s => [['state', M.ballAt(M.U(s, 'tip')).turbid ? 'turbid' : 'clear']] },
  load: { text: "La carga de nutrientes, con los dos puntos de inflexión.", facts: () => [["pasa a turbio", `above ${r0(P.up)}`], ["vuelve a claro", `below ${r0(P.down)}`]] },
  deermodel: { text: "El modelo logístico: crecimiento rápido cuando son pocos, que se frena hacia la capacidad de carga.", facts: s => { const t = M.yearAt(M.U(s, 'models')); return [['year', f(t, 1)], ['model', `${r0(M.logistic(t))} deer`]]; } },
  counts: { text: "Los conteos anuales. Se dispersan en torno al modelo, como lo hacen los datos reales.", facts: () => [['counts', `${M.COUNTS.length}`]] },
  boxmodel: { text: "El mismo sistema como diagrama: un depósito, una entrada, una salida.", facts: () => [['storage', 'deer'], ['input', 'births'], ['output', 'deaths']] },
  // 1.3
  kept: { text: "Una cosecha igual al ingreso natural: el capital queda intacto.", facts: () => [['harvest', `${Fo.low} m³ al año`], ['income', `${k(Fo.income)} m³ al año`]] },
  over: { text: "Una cosecha por encima del ingreso: se gasta el propio capital.", facts: s => [['harvest', `${Fo.high} m³ al año`], ['stock', `${k(M.stockAt(Fo.high, M.forestYear(M.U(s, 'capital'))))} m³`]] },
  penv: { text: `El pilar ambiental: ${M.PILLARS[0][1]}.`, facts: s => [['strength', `${r0(100 * M.pillarAt(M.U(s, 'pillars')))}%`]] },
  psoc: { text: `El pilar social: ${M.PILLARS[1][1]}.`, facts: () => [] },
  pecon: { text: `El pilar económico: ${M.PILLARS[2][1]}.`, facts: () => [] },
  roof: { text: "La sostenibilidad descansa sobre los tres pilares.", facts: () => [] },
  sdgs: { text: "Los 17 Objetivos de Desarrollo Sostenible, acordados en 2015 para 2030.", facts: s => { const i = M.sdgAt(M.U(s, 'pillars')); return [['goal', `${i + 1}: ${M.SDGS[i]}`]]; } },
  foot: { text: "La huella ecológica por persona, por componente.", facts: () => [...La.parts.map(([n, v]) => [n, `${f(v, 1)} gha`]), ['total', `${f(La.per, 1)} gha`]] },
  biocap: { text: "Biocapacidad por persona: lo que la tierra y el agua del país pueden renovar.", facts: () => [['biocapacity', `${f(La.bio, 1)} gha`], ['deficit', `${f(La.deficit, 1)} gha`]] },
  earths: { text: "Cuántas Tierras necesitaría todo el mundo con esta huella.", facts: () => [["este país", f(La.earths, 2)], ["el mundo hoy", f(W.earths, 1)]] },
  bounds: { text: "Nueve límites planetarios, dibujados de forma esquemática; los rojos están superados.", facts: s => { const [n, v] = M.BOUNDS[M.boundAt(M.U(s, 'bounds'))]; return [['now', n], ['status', v > 1 ? 'crossed' : 'within']]; } },
  safe: { text: "El espacio operativo seguro: dentro de todos los límites.", facts: () => [['crossed', `${M.CROSSED} of ${M.BOUNDS.length}`]] },
  space: { text: "El espacio seguro y justo: entre el piso social y el techo ecológico.", facts: () => [] },
  foundation: { text: "El piso social: lo esencial que todos necesitan.", facts: () => [['dimensions', `${M.SOCIAL.length}`]] },
  ceiling: { text: "El techo ecológico: los límites planetarios.", facts: () => [['dimensions', `${M.ECOLOGICAL.length}`]] },
  short: { text: "Déficit: necesidades no cubiertas para todos.", facts: () => [['examples', "alimento, agua, energía, voz política"]] },
  overshoot: { text: "Sobrepaso: límites que ya se rebasaron.", facts: () => [['examples', "cambio climático, pérdida de biodiversidad, nitrógeno y fósforo"]] },
};
