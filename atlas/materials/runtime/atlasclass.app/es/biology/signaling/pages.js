// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => x.toLocaleString('en-US');
const G = M.GLU, P = M.PHASES, g1 = P[0], sp = P[1], g2 = P[2], mp = P[3];

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Comunicación celular y ciclo celular", sub: "señales y la división que desencadenan",
    body: `
      <p class="lede">Las células se comunican entre sí mediante moléculas. Llega una señal, un receptor la capta y una cadena de proteínas dentro de la célula la transmite hasta que algo cambia: se activa un gen, una enzima empieza a trabajar, la célula se divide.</p>
      <p>A la derecha, una molécula de epinefrina se une a un receptor de una célula del hígado. Dentro, cada proteína activa varias de la siguiente, así que una señal en la superficie termina en miles de enzimas activas que degradan glucógeno.</p>
      <p>Este capítulo sigue esas señales: hasta dónde llegan, cómo un receptor las convierte en una respuesta, qué pasa cuando una vía se rompe y cómo la retroalimentación mantiene estable el cuerpo. Después pasa a la respuesta más importante para el crecimiento y la reparación, el ciclo celular, y a las señales y puntos de control que lo regulan. Cuando esos controles fallan, el resultado es el cáncer.</p>`,
    cam: { target: [ST.path - 0.6, 0.6, 0], az: 18, el: 12, dist: 38 }, lit: 'targets', look: {}, scene: 'path',
    fig: "Una señal, muchas respuestas",
  },
  {
    kicker: '4.1', title: "Comunicación celular", sub: "por contacto, localmente y a distancia",
    body: `
      <p class="lede">Una señal es una molécula (un <b>ligando</b>) que una célula libera y otra detecta. La distancia que debe recorrer clasifica la señalización en tres tipos.</p>
      <p><b>Contacto directo.</b> Las células animales unidas por <b>uniones comunicantes</b> y las células vegetales unidas por <b>plasmodesmos</b> comparten su citoplasma: los iones y las moléculas pequeñas pasan directamente. Las células también pueden comunicarse por contacto, cuando una proteína en la superficie de una célula se une a un receptor de otra. Una célula inmunitaria que presenta un antígeno activa así a un linfocito T cooperador.</p>
      <p><b>Señalización local.</b> Una célula secreta un regulador local que se difunde a las células cercanas (señalización paracrina). Los factores de crecimiento funcionan así, y los morfógenos de un embrión indican a las células dónde están. En una sinapsis, una neurona libera un neurotransmisor a través de un espacio estrecho hacia un solo blanco. Las bacterias también liberan señales: cuando hay suficientes células, la señal alcanza un umbral y la población responde en conjunto (<b>percepción de quórum</b>).</p>
      <p><b>Señalización a larga distancia.</b> Las células endocrinas liberan <b>hormonas</b> en la sangre, que las lleva por todo el cuerpo: insulina, hormona del crecimiento humana, hormonas tiroideas, testosterona y estrógeno. Las plantas envían hormonas por su tejido vascular o, como el etileno, por el aire.</p>
      <p>Una señal llega a muchas células, pero solo responden las que tienen el <b>receptor</b> correspondiente. En la figura, la hormona pasa junto a la célula sin receptor y actúa sobre la que sí lo tiene.</p>`,
    cam: { target: [ST.comm, -0.4, 0], az: 0, el: 5, dist: 46 }, lit: 'local', look: {}, scene: 'comm',
    fig: "Tres distancias",
  },
  {
    kicker: '4.2', title: "Introducción a la transducción de señales", sub: "recepción, transducción, respuesta",
    body: `
      <p class="lede">Toda vía de señalización tiene tres etapas. <b>Recepción</b>: el ligando se une a su receptor. <b>Transducción</b>: el receptor cambia de forma y pasa la señal por una serie de moléculas. <b>Respuesta</b>: la célula hace algo.</p>
      <p>Un receptor es una proteína cuyo sitio de unión encaja con la forma y las cargas de su ligando, igual que el sitio activo de una enzima encaja con su sustrato. Por eso una señal actúa solo en las células que tienen su receptor, y por eso una molécula de forma parecida puede bloquearla o imitarla.</p>
      <p>El lugar donde está el receptor depende del ligando:</p>
      <table class="data">
        <tr><th>ligando</th><th>ejemplos</th><th>receptor</th></tr>
        <tr><td>polar o grande</td><td>epinefrina, insulina, la mayoría de los péptidos</td><td>en la membrana plasmática, con el sitio de unión por fuera</td></tr>
        <tr><td>pequeño, no polar</td><td>hormonas esteroideas (testosterona, estrógeno), hormona tiroidea</td><td>en el citoplasma o en el núcleo</td></tr>
      </table>
      <p>A la izquierda, un ligando soluble en agua no puede cruzar la bicapa; se une a un receptor de membrana cuyo cambio de forma llega a una proteína de relevo en el interior. A la derecha, un esteroide se difunde a través de la bicapa, se une a un receptor en el citoplasma y el par entra al núcleo como <b>factor de transcripción</b> que activa un gen.</p>
      <p>Las respuestas incluyen cambios en la expresión de los genes, en la actividad de enzimas, en el citoesqueleto, la división celular y la muerte celular. Muchas vías llegan ahí mediante la <b>modificación de proteínas</b>, casi siempre añadiendo grupos fosfato, una proteína tras otra.</p>`,
    cam: { target: [ST.recv, 0.5, 0], az: 12, el: 10, dist: 33 }, lit: 'receptor', look: {}, scene: 'recv',
    fig: "Dos lugares para un receptor",
  },
  {
    kicker: '4.3', title: "Vías de transducción de señales", sub: "segundos mensajeros, cinasas y amplificación",
    body: `
      <p class="lede">La epinefrina (adrenalina) indica a una célula del hígado que libere glucosa. Nunca entra en la célula; una cadena de proteínas lleva su mensaje al interior.</p>
      <p>La epinefrina se une a un <b>receptor acoplado a proteína G</b> (GPCR), que cruza la membrana siete veces. El receptor cambia de forma y activa una <b>proteína G</b>, que cambia GDP por GTP y activa la enzima <b>adenilil ciclasa</b>. Esa enzima convierte ATP en AMP cíclico (<b>AMPc</b>), un <b>segundo mensajero</b>: pequeño, rápido de producir y que se difunde por el citoplasma. (Ca<sup>2+</sup> e IP<sub>3</sub> son segundos mensajeros en otras vías.)</p>
      <p>El AMPc activa la <b>proteína cinasa A</b>. Una <b>cinasa</b> transfiere un grupo fosfato del ATP a otra proteína, cambiando su forma y su actividad. Una cinasa fosforila a otra cinasa, una <b>cascada de fosforilación</b>, hasta que la última activa la glucógeno fosforilasa, que corta glucosa del glucógeno. Las <b>fosfatasas</b> quitan los fosfatos, de modo que la vía se apaga cuando cesa la señal.</p>
      <p><b>Amplificación.</b> Cada paso activa muchas copias del siguiente. Con estos números en cada paso:</p>
      <table class="data">
        <tr><th>una molécula de epinefrina produce</th><th>moléculas</th></tr>
        ${M.AMP_STEPS.map(([w, n]) => `<tr><td>${w}</td><td>${big(n)}</td></tr>`).join('')}
      </table>
      <p>Las ganancias se multiplican: ${tex.inline(String.raw`${M.AMP.gPerR}\times${M.AMP.campPerAC}\times${M.AMP.pkaPerCamp}\times${M.AMP.phkPerPKA}\times${M.AMP.phPerPhk}\times${M.AMP.g1pPerPh} = ${M.AMP_TOTAL / 10 ** Math.floor(Math.log10(M.AMP_TOTAL))}\times10^{${Math.floor(Math.log10(M.AMP_TOTAL))}}`)}. Una cascada de varios pasos también ofrece más puntos para regular la señal y permite que una señal se ramifique en varias respuestas.</p>
      <p>Otros receptores funcionan de otra manera. Un <b>receptor tirosina cinasa</b> se une en pares cuando se une su ligando y se fosforila a sí mismo, e inicia varias vías a la vez. Un <b>canal iónico activado por ligando</b> se abre para dejar pasar iones.</p>`,
    cam: { target: [ST.path - 0.6, 0.8, 0], az: -8, el: 6, dist: 36 }, lit: 'camp', look: {}, scene: 'path',
    fig: "La cascada de la epinefrina",
  },
  {
    kicker: '4.3', title: "Cambios en las vías de transducción de señales", sub: "mutaciones, fármacos y toxinas",
    body: `
      <p class="lede">Una respuesta es tan buena como cada eslabón de su vía. Si cambia cualquier componente, por una mutación o una sustancia química, cambia la respuesta.</p>
      <p>A la derecha, tres copias de una misma vía reciben el mismo pulso de ligando (trazo gris):</p>
      <table class="data">
        <tr><th>vía</th><th>qué cambió</th><th>respuesta</th></tr>
        <tr><td>normal</td><td>nada</td><td>activa mientras el ligando está unido, apagada después</td></tr>
        <tr><td>receptor bloqueado</td><td>un antagonista ocupa el sitio de unión</td><td>ninguna, sin importar cuánto ligando haya</td></tr>
        <tr><td>relevo siempre activo</td><td>una mutación mantiene activo el relevo</td><td>siempre activa, con o sin ligando</td></tr>
      </table>
      <p><b>Mutaciones.</b> Un cambio en el dominio de unión del receptor puede impedir que se una a su ligando; un cambio en otra parte puede dejarlo emitiendo señales sin ningún ligando. Una proteína de relevo que ya no puede apagarse sigue ordenando a la célula que se divida; las proteínas Ras mutadas de este tipo se encuentran en muchos cánceres.</p>
      <p><b>Sustancias químicas.</b> Un <b>antagonista</b> se une a un receptor sin activarlo: los betabloqueadores ocupan los receptores de epinefrina del corazón y bajan la presión arterial, y los antihistamínicos bloquean los receptores de histamina. Un <b>agonista</b> imita al ligando. La toxina del cólera altera una proteína G en las células intestinales para que permanezca activa; el AMPc se mantiene alto, las células expulsan Cl<sup>−</sup> y el agua lo sigue, lo que causa diarrea grave.</p>
      <p>Las enfermedades siguen la misma lógica: en la diabetes tipo 2, las células blanco responden poco a la insulina, así que la señal se envía pero la respuesta es insuficiente.</p>`,
    cam: { target: [ST.change, 0.6, 0], az: 0, el: 5, dist: 43 }, lit: 'stuck', look: {}, scene: 'change',
    fig: "Una vía, tres formas",
  },
  {
    kicker: '4.4', title: "Retroalimentación negativa", sub: "un cambio desencadena su propia corrección",
    body: `
      <p class="lede">En la <b>retroalimentación negativa</b> la respuesta se opone al cambio que la causó y devuelve el sistema a su <b>punto de ajuste</b>. Así el cuerpo mantiene casi constantes la glucosa en sangre, la temperatura y el equilibrio de agua: la <b>homeostasis</b>.</p>
      <p>Después de comer, la glucosa en sangre sube. Las células β del páncreas lo detectan y liberan <b>insulina</b>. La insulina indica a las células del hígado, del músculo y del tejido adiposo que absorban glucosa, y al hígado que la almacene como glucógeno, de modo que la glucosa baja de nuevo. Cuando la glucosa cae por debajo del punto de ajuste, las células α liberan <b>glucagón</b>, el hígado descompone el glucógeno y la glucosa vuelve a subir.</p>
      <table class="data">
        <tr><th>minutos después de la comida</th>${M.GLU_ROWS.map(r => `<td>${r[0]}</td>`).join('')}</tr>
        <tr><th>glucosa (mg/dL)</th>${M.GLU_ROWS.map(r => `<td>${r[1]}</td>`).join('')}</tr>
        <tr><th>insulina (µU/mL)</th>${M.GLU_ROWS.map(r => `<td>${r[2]}</td>`).join('')}</tr>
      </table>
      <p>La glucosa alcanza su máximo unos ${Math.round(M.GLU_PEAK_T)} minutos después de la comida y vuelve a estar cerca de ${G.set} mg/dL a los ${G.ts[4]} minutos. La insulina sube con la glucosa y baja cuando la glucosa regresa: la corrección se apaga sola.</p>
      <p><b>Cuando el circuito falla.</b> En la diabetes tipo 1 las células β son destruidas y no se produce insulina (curva gris): la glucosa empieza alta y se mantiene alta. En la enfermedad de Graves, los anticuerpos estimulan la tiroides como lo haría su propia hormona reguladora; la tiroides produce cada vez más hormona, que ya no apaga su propio estímulo.</p>
`,
    cam: { target: [ST.neg + 0.4, 0, 0], az: 0, el: 3, dist: 33 }, lit: 'glucose', look: {}, scene: 'neg',
    fig: "Glucosa en sangre después de comer",
  },
  {
    kicker: '4.4', title: "Retroalimentación positiva", sub: "un cambio que se impulsa a sí mismo",
    body: `
      <p class="lede">En la <b>retroalimentación positiva</b> la respuesta amplifica el cambio que la causó y aleja el sistema de su punto de partida. Se usa en eventos que deben completarse rápido, y algo fuera del circuito tiene que terminarlo.</p>
      <p><b>Parto.</b> La cabeza del bebé estira el cuello uterino. Los nervios envían la señal al cerebro y la hipófisis posterior libera <b>oxitocina</b>. La oxitocina hace que el útero se contraiga con más fuerza, lo que estira más el cuello uterino, lo que libera más oxitocina. En la figura cada contracción es ${M.POS.gain} veces la anterior. El nacimiento elimina el estiramiento y el circuito se detiene.</p>
      <p><b>Lactancia.</b> Cuando el bebé succiona se activan hormonas que liberan leche, así que succiona más; el destete la termina. <b>Maduración de los frutos.</b> La fruta que madura produce el gas etileno, que acelera la maduración en ella misma y en las frutas vecinas. <b>Coagulación de la sangre.</b> Las plaquetas en una herida liberan sustancias que atraen más plaquetas, hasta que la herida queda sellada.</p>
      <table class="data">
        <tr><th></th><th>retroalimentación negativa</th><th>retroalimentación positiva</th></tr>
        <tr><td>la respuesta</td><td>se opone al cambio</td><td>refuerza el cambio</td></tr>
        <tr><td>el resultado</td><td>estabilidad alrededor de un punto de ajuste</td><td>un cambio rápido y completo</td></tr>
        <tr><td>ejemplos</td><td>glucosa en sangre, temperatura corporal</td><td>parto, lactancia, maduración</td></tr>
      </table>
`,
    cam: { target: [ST.pos + 2.0, 2.3, 0], az: 0, el: 3, dist: 37 }, lit: 'loop', look: {}, scene: 'pos',
    fig: "Estiramiento, oxitocina, contracción",
  },
  {
    kicker: '4.5', title: "El ciclo celular", sub: "interfase y luego división",
    body: `
      <p class="lede">El <b>ciclo celular</b> es la vida de una célula desde una división hasta la siguiente. Casi todo es <b>interfase</b>, cuando la célula crece y copia su ADN; una <b>fase M</b> breve la divide.</p>
      <table class="data">
        <tr><th>fase</th><th>qué ocurre</th><th>horas</th></tr>
        ${P.map(p => `<tr><td>${p.name}</td><td>${p.what}</td><td>${p.h}</td></tr>`).join('')}
      </table>
      <p>En una célula humana en cultivo, el ciclo completo dura unas ${M.CYCLE_H} horas, ${g1.h + sp.h + g2.h} de ellas de interfase. En la gráfica, el ADN por célula se duplica de 2C a 4C durante S, se mantiene en 4C durante G<sub>2</sub> y la mitosis, y se reduce a la mitad cuando una célula se convierte en dos.</p>
      <p>Después de S, cada uno de los ${M.HUMAN.n2} cromosomas de una célula humana está formado por dos <b>cromátidas hermanas</b> idénticas unidas por el centrómero: ${M.HUMAN.n2} cromosomas, ${2 * M.HUMAN.n2} cromátidas. La mitosis da una de cada par a cada célula hija, así que ambas reciben ${M.HUMAN.n2} y son genéticamente idénticas a la célula madre. La mitosis permite el crecimiento del cuerpo, repara tejidos y es la forma en que muchos organismos se reproducen asexualmente.</p>
      <p><b>G<sub>0</sub>.</b> Una célula que se especializa suele salir del ciclo y dejar de dividirse. La mayoría de las neuronas y las células musculares maduras permanecen en G<sub>0</sub>; las células del hígado pueden volver al ciclo cuando el hígado se lesiona.</p>
      <p><b>Calcular tiempos a partir de una muestra.</b> En una muestra de células en división, la fracción de células en cada fase es la fracción del ciclo que se pasa en ella. Si ${M.MI.inM} de ${M.MI.cells} células están en mitosis, M dura ${M.MI.inM}/${M.MI.cells} × ${M.CYCLE_H} h = ${f(M.MI.inM / M.MI.cells * M.CYCLE_H)} h.</p>
`,
    cam: { target: [ST.cycle, 0.8, 0], az: 0, el: 3, dist: 37 }, lit: 's', look: {}, scene: 'cycle',
    fig: "El ciclo y el ADN por célula",
  },
  {
    kicker: '4.5', title: "Mitosis", sub: "replicar, alinear, separar",
    body: `
      <p class="lede">La mitosis reparte una copia completa del genoma a cada célula hija. Sigue un orden: los cromosomas ya <b>replicados</b> en S se condensan, se <b>alinean</b> en el centro de la célula y se <b>separan</b> hacia extremos opuestos.</p>
      <p>La célula de la derecha tiene 2<i>n</i> = ${M.MIT.n2}: dos pares de homólogos, en rojo los de un progenitor y en azul los del otro. Es un proceso continuo; los nombres habituales marcan sus etapas.</p>
      <p><b>Profase.</b> La cromatina se condensa en cromosomas compactos, cada uno con dos cromátidas hermanas. La envoltura nuclear se desintegra y los dos centrosomas se separan, formando entre ellos el <b>huso</b> de microtúbulos.</p>
      <p><b>Metafase.</b> Los microtúbulos de polos opuestos se unen al centrómero de cada cromosoma, uno a cada hermana, y los cromosomas se alinean en la <b>placa metafásica</b>.</p>
      <p><b>Anafase.</b> Las hermanas se separan y son jaladas hacia polos opuestos. Cada cromátida es ahora un cromosoma por derecho propio: por un momento la célula tiene ${2 * M.MIT.n2}.</p>
      <p><b>Telofase y citocinesis.</b> Se forma una envoltura nuclear alrededor de cada juego y los cromosomas se descondensan. La <b>citocinesis</b> divide el citoplasma: una célula animal se estrangula en dos en un surco de división; una célula vegetal construye una placa celular a través del centro.</p>
      <table class="data">
        <tr><th></th><th>cromosomas</th><th>cromátidas (moléculas de ADN)</th></tr>
        <tr><td>G<sub>1</sub></td><td>${M.MIT.n2}</td><td>${M.MIT.n2}</td></tr>
        <tr><td>G<sub>2</sub> hasta metafase</td><td>${M.MIT.n2}</td><td>${2 * M.MIT.n2}</td></tr>
        <tr><td>anafase</td><td>${2 * M.MIT.n2}</td><td>${2 * M.MIT.n2}</td></tr>
        <tr><td>cada célula hija</td><td>${M.MIT.n2}</td><td>${M.MIT.n2}</td></tr>
      </table>
      <p>El examen AP pregunta por el orden de estos eventos (replicación, alineación, separación) y qué logra cada uno, no por los nombres de las fases.</p>
`,
    cam: { target: [ST.mitosis, 0.4, 0], az: 0, el: 3, dist: 28 }, lit: 'chromosomes', look: {}, scene: 'mitosis',
    fig: "Mitosis, 2n = 4",
  },
  {
    kicker: '4.6', title: "Regulación del ciclo celular", sub: "puntos de control, ciclinas y CDK",
    body: `
      <p class="lede">Una célula se divide solo cuando debe. En los <b>puntos de control</b> el ciclo se detiene hasta que las condiciones son adecuadas.</p>
      <table class="data">
        <tr><th>punto de control</th><th>qué pregunta</th></tr>
        ${M.CHECKS.map(k => `<tr><td>${k.name}</td><td>${k.asks}</td></tr>`).join('')}
      </table>
      <p>Una célula que no pasa el punto de control de G<sub>1</sub> no entra en S; puede entrar en G<sub>0</sub>. Una célula que no pasa el punto de control de M se detiene en metafase, de modo que no se pierde ningún cromosoma.</p>
      <p><b>Ciclinas y CDK.</b> Una <b>cinasa dependiente de ciclina</b> (CDK) está presente durante todo el ciclo, pero solo es activa cuando se une a una <b>ciclina</b>. La ciclina se produce de forma constante durante la interfase (curva roja) y se destruye en la mitosis. Cuando se ha acumulado suficiente ciclina, los complejos ciclina–CDK fosforilan las proteínas que llevan a la célula a la siguiente etapa. El complejo que desencadena la mitosis es el <b>MPF</b> (azul). Cuando la ciclina se destruye en la anafase, el MPF se desactiva y la célula puede terminar de dividirse.</p>
      <p>Aquí intervienen señales externas. Un <b>factor de crecimiento</b>, como el factor de crecimiento derivado de plaquetas en una herida, se une a un receptor e inicia una vía que aumenta los niveles de ciclina y empuja a la célula más allá del punto de control de G<sub>1</sub>.</p>
`,
    cam: { target: [ST.reg, 0.6, 0], az: 0, el: 3, dist: 37 }, lit: 'cyclin', look: {}, scene: 'reg',
    fig: "Ciclina, CDK y MPF a lo largo de dos ciclos",
  },
  {
    kicker: '4.6', title: "Cáncer y apoptosis", sub: "cuando fallan los controles",
    body: `
      <p class="lede">Alterar el ciclo celular puede terminar de dos maneras: una célula que se divide cuando no debe, o una célula a la que se hace morir.</p>
      <p>El <b>cáncer</b> es la división celular descontrolada, causada por mutaciones en los genes que regulan el ciclo. Las células normales en una caja de cultivo dejan de dividirse cuando se tocan (<b>inhibición por densidad</b>) y se dividen solo cuando están adheridas a una superficie (<b>dependencia de anclaje</b>). Las células cancerosas ignoran ambas cosas y se apilan formando un tumor.</p>
      <p>Intervienen dos tipos de genes. Los <b>protooncogenes</b> codifican proteínas que promueven la división, como los receptores de factores de crecimiento y las proteínas de relevo; una mutación que hace a uno hiperactivo, un <b>oncogén</b>, funciona como un acelerador presionado a fondo. Los <b>genes supresores de tumores</b> codifican los frenos. El más conocido, <b>p53</b>, detiene el ciclo cuando el ADN está dañado y, si el daño no se puede reparar, inicia la apoptosis. El cáncer normalmente requiere varias mutaciones de este tipo en una misma línea celular.</p>
      <p>La <b>apoptosis</b> es la muerte celular programada. La célula se encoge, su ADN se corta en pedazos y se divide en fragmentos rodeados de membrana que otras células engullen, sin derramar su contenido en el tejido. Elimina células dañadas y da forma al cuerpo: en un embrión humano elimina el tejido entre los dedos.</p>
      <p><b>Duplicación.</b> Un cultivo de células cancerosas que se duplica cada ${M.GROW.td} horas, a partir de ${big(M.GROW.n0)} células:</p>
      <table class="data">
        <tr><th>horas</th>${M.GROW.hours.map(h => `<td>${h}</td>`).join('')}</tr>
        <tr><th>células</th>${M.GROW.hours.map(h => `<td>${big(M.cancerCount(h))}</td>`).join('')}</tr>
      </table>
      <p>${tex.inline(String.raw`N = N_0 \cdot 2^{t/T_d}`)}: después de ${M.GROW.hours[4]} h, ${M.GROW.hours[4] / M.GROW.td} duplicaciones, ${big(M.cancerCount(M.GROW.hours[4]) / M.GROW.n0)} veces el número de células.</p>
`,
    cam: { target: [ST.cancer, 0.4, 0], az: 16, el: 34, dist: 24 }, lit: 'clone', look: {}, scene: 'cancer',
    fig: "Un tumor y una célula que muere",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const on = x => x > 0.5 ? 'on' : 'off';
export const PLATES = {
  contact: { text: "Las uniones comunicantes son canales de proteína que unen el citoplasma de dos células animales; los plasmodesmos hacen lo mismo entre células vegetales. Los iones y las moléculas pequeñas pasan directamente.", facts: () => [['distance', "células adyacentes"], ['example', "células del músculo cardiaco contrayéndose juntas"]] },
  touch: { text: "Señalización por contacto, sin canal: una molécula en la superficie de una célula se une a un receptor de la otra. Una célula presentadora de antígeno activa así a un linfocito T cooperador.", facts: () => [['distance', "células en contacto"], ['example', "células inmunitarias"]] },
  local: { text: "Una célula secreta un regulador local que se difunde hacia las células cercanas que tienen receptores para él. Pronto es absorbido o degradado, así que actúa solo cerca.", facts: () => [['distance', 'micrometres'], ['examples', "factores de crecimiento, neurotransmisores, morfógenos"]] },
  endocrine: { text: "Una célula endocrina libera una hormona en la sangre, que la lleva a todas partes; solo responden las células que tienen su receptor.", facts: () => [['distance', "todo el cuerpo"], ['examples', "insulina, hormona del crecimiento, hormonas tiroideas, testosterona, estrógeno"]] },
  membrane: { text: "La bicapa de fosfolípidos: cabezas polares por fuera, colas no polares por dentro. Las moléculas señal polares y grandes no pueden atravesarla, por eso sus receptores están en ella.", facts: () => [] },
  receptor: { text: "Un receptor de membrana se une a su ligando fuera de la célula y cambia de forma. El cambio llega al interior, donde activa la primera proteína de la cadena de relevo.", facts: s => [["ligando unido", on(M.recvBound(M.local(s, M.RECV)))], ['relay', on(M.recvBound(M.local(s, M.RECV)))]] },
  ligand: { text: "La molécula señal. Su forma y sus cargas encajan en el sitio de unión del receptor, como un sustrato en una enzima. Se une de forma reversible y luego se separa.", facts: s => [['bound', on(M.recvBound(M.local(s, M.RECV)))]] },
  steroid: { text: "Una hormona esteroide es pequeña y no polar, así que se difunde a través de la bicapa. La testosterona y el estrógeno actúan así.", facts: () => [['receptor', "dentro de la célula"]] },
  intracellular: { text: "Un receptor intracelular se une a su hormona en el citoplasma o en el núcleo. Juntos actúan como factor de transcripción y activan o desactivan genes.", facts: () => [['response', "un cambio en la expresión génica"]] },
  dna: { text: "El complejo hormona–receptor se une al ADN cerca de un gen y aumenta su transcripción: más ARNm (rojo) y luego más de la proteína.", facts: () => [] },
  pmem: { text: "La membrana plasmática de una célula del hígado, con el receptor, la proteína G y la adenilil ciclasa en ella o en su cara interna.", facts: () => [] },
  gpcr: { text: "Un receptor acoplado a proteína G: una sola proteína que cruza la membrana siete veces. Al unirse la epinefrina cambia de forma y activa una proteína G en el interior.", facts: s => [["ligando unido", on(M.smooth(M.local(s, M.PATH), ...M.PATH.bind) * M.pathOn(M.local(s, M.PATH)))]] },
  epi: { text: "La epinefrina, el primer mensajero. Es polar, así que se queda fuera de la célula y actúa por medio de su receptor.", facts: () => [["producida por", "las glándulas suprarrenales"], ["efecto en el hígado", "liberan glucosa"]] },
  gprotein: { text: "Una proteína G: se activa cuando libera GDP y se une a GTP, y se desactiva cuando hidroliza el GTP. Su subunidad α se desliza por la membrana hasta la adenilil ciclasa.", facts: s => { const t = M.local(s, M.PATH); return [['state', M.smooth(t, ...M.PATH.gprot) * M.pathOn(t) > 0.5 ? "activa (GTP)" : "inactiva (GDP)"]]; } },
  ac: { text: "La adenilil ciclasa, una enzima de la membrana. Activada por la proteína G, convierte ATP en muchas moléculas de AMPc.", facts: () => [['makes', "AMPc a partir de ATP"], [`AMPc por enzima (modelo)`, `${M.AMP.campPerAC}`]] },
  camp: { text: "El AMP cíclico, un segundo mensajero: pequeño, se produce rápido y en gran cantidad, se difunde por el citoplasma y activa la proteína cinasa A. Una enzima, la fosfodiesterasa, lo degrada cuando termina la señal.", facts: s => [['level', `${Math.round(100 * M.campOn(M.local(s, M.PATH)))}% del máximo`]] },
  k1: { text: "La proteína cinasa A, liberada por el AMPc. Una cinasa transfiere un grupo fosfato del ATP a otra proteína y la activa.", facts: s => [['active', `${Math.round(M.tierOn(M.local(s, M.PATH), 0) * 1)} de 1`]] },
  k2: { text: "Las siguientes cinasas, cada una fosforilada (cuenta negra) por la de arriba. En la figura cada cinasa activa a tres.", facts: s => [['active', `${Math.round(M.tierOn(M.local(s, M.PATH), 1) * 3)} de 3`]] },
  k3: { text: "Tercer nivel: nueve cinasas a partir de una en la cima. Las fosfatasas quitan los fosfatos, así que la cascada se reinicia cuando termina la señal.", facts: s => [['active', `${Math.round(M.tierOn(M.local(s, M.PATH), 2) * 9)} de 9`]] },
  targets: { text: "Los blancos: la glucógeno fosforilasa, que corta unidades de glucosa del glucógeno. Una señal en la superficie, muchas enzimas trabajando: amplificación.", facts: s => [['active', `${Math.round(M.tierOn(M.local(s, M.PATH), 3) * 27)} de 27`], ["amplificación en la figura", '3 × 3 × 3 = 27']] },
  normal: { text: "La vía en funcionamiento: el relevo está activo solo mientras el ligando está unido, y la respuesta sigue a la señal cuando sube y baja.", facts: s => [['ligand', on(M.ligandIn(M.local(s, M.CHANGE)))], ['relay', on(M.ligandIn(M.local(s, M.CHANGE)))]] },
  blocked: { text: "Un antagonista ocupa el sitio de unión. El ligando no puede unirse, así que no hay respuesta, como cuando un betabloqueador ocupa el receptor de la epinefrina.", facts: s => [['ligand', on(M.ligandIn(M.local(s, M.CHANGE)))], ['relay', 'off']] },
  stuck: { text: "Un relevo mutante que no puede desactivarse solo. La respuesta está activa todo el tiempo, haya señal o no. Las proteínas Ras mutantes hacen esto en muchos cánceres.", facts: s => [['ligand', on(M.ligandIn(M.local(s, M.CHANGE)))], ['relay', 'on']] },
  range: { text: `El intervalo normal de glucosa en sangre en ayunas, de unos ${G.lo} a ${G.hi} mg/dL, con el valor de referencia en ${G.set} mg/dL.`, facts: () => [["punto de referencia", `${G.set} mg/dL`]] },
  glucose: { text: "Glucosa en sangre después de una comida: sube a medida que se absorbe el azúcar y luego la insulina la devuelve al valor de referencia. Retroalimentación negativa.", facts: s => { const t = M.gluT(s); return [['time', `${Math.round(t)} min`], ['glucose', `${Math.round(M.glucose(t))} mg/dL`]]; } },
  insulin: { text: "Insulina, de las células β del páncreas. Sube cuando sube la glucosa e indica a las células del hígado, del músculo y del tejido adiposo que absorban glucosa; baja cuando la glucosa vuelve a su nivel.", facts: s => { const t = M.gluT(s); return [['time', `${Math.round(t)} min`], ['insulin', `${Math.round(M.insulin(t))} µU/mL`]]; } },
  diabetes: { text: "Sin insulina (diabetes tipo 1), nada indica a las células que absorban glucosa: empieza alta, sube después de la comida y se mantiene alta.", facts: s => { const t = M.gluT(s); return [['glucose', `${Math.round(M.diabetic(t))} mg/dL`]]; } },
  loop: { text: "Un ciclo de retroalimentación positiva: cada paso impulsa más fuerte al siguiente, así que la señal crece en cada vuelta hasta que el parto rompe el ciclo.", facts: s => { const t = M.posT(s); return t < M.POS.n * M.POS.per ? [['contraction', `${M.pulseNo(t)} of ${M.POS.n}`], ['strength', `${f(M.POS.gain ** (M.pulseNo(t) - 1), 2)} × la primera`]] : [['loop', "se detiene: nacimiento"]]; } },
  contractions: { text: `Contracciones del útero, cada una ${M.POS.gain} veces más fuerte que la anterior en la figura.`, facts: s => [['now', `${f(M.contraction(M.posT(s)), 2)}`]] },
  oxytocin: { text: "Oxitocina, liberada por la hipófisis posterior cuando se estira el cuello uterino. Refuerza las contracciones, que estiran aún más el cuello uterino.", facts: s => [['level', f(M.oxy(M.posT(s)), 2)]] },
  g1: { text: `G1: la célula crece, fabrica proteínas y organelos, y realiza su función. Unas ${g1.h} h aquí. El punto de control de G1, al final, decide si la célula se divide.`, facts: () => [['DNA', '2C']] },
  s: { text: `S: se replica cada cromosoma, así que el ADN por célula se duplica de 2C a 4C. Unas ${sp.h} h aquí.`, facts: s => { const h = M.cycleH(s); return [["ADN ahora", `${f(M.dnaC(h), 2)}C`]]; } },
  g2: { text: `G2: más crecimiento y las proteínas necesarias para dividirse. Unas ${g2.h} h. El ADN se mantiene en 4C.`, facts: () => [['DNA', '4C']] },
  m: { text: `M: la mitosis divide el núcleo y la citocinesis, el citoplasma. Unas ${mp.h} h, la fase más corta.`, facts: () => [['DNA', "4C y luego 2C en cada célula hija"]] },
  g0: { text: "G0: un estado sin división, fuera del ciclo. La mayoría de las células nerviosas y musculares maduras están aquí; algunas células, como las del hígado, vuelven a G1 cuando reciben una señal.", facts: () => [] },
  hand: { text: "Una célula recorriendo su ciclo.", facts: s => { const h = M.cycleH(s); return [['hour', f(h % M.CYCLE_H)], ['phase', P[M.phaseAt(h)].plain]]; } },
  dnaC: { text: "ADN por célula: 2C en G1, aumenta durante S a medida que se copia el ADN, 4C en G2 y en la mitosis, y 2C en cada célula hija.", facts: s => { const h = M.cycleH(s); return [['hour', f(h)], ['DNA', `${f(M.dnaC(h), 2)}C`]]; } },
  cellm: { text: "La membrana plasmática. En una célula animal, un anillo de filamentos de actina la estrecha en el surco de división hasta que se separa en dos células.", facts: s => [['cells', `${M.counts(M.mitT(s)).cells}`]] },
  chromosomes: { text: "Dos pares homólogos: un cromosoma largo y uno corto de cada progenitor (rojo, azul). Cada uno consta de dos cromátidas hermanas hasta la anafase.", facts: s => { const c = M.counts(M.mitT(s)); return [["cromosomas en la célula", `${c.chromosomes}`], ['chromatids', `${c.chromatids}`]]; } },
  spindle: { text: "Los microtúbulos crecen desde los dos centrosomas. Se unen al centrómero de cada cromosoma por ambos lados, alinean los cromosomas y luego se acortan para separar las hermanas.", facts: () => [] },
  envelope: { text: "La envoltura nuclear se fragmenta al inicio de la mitosis para que el huso llegue a los cromosomas, y se vuelve a formar alrededor de cada juego al final.", facts: () => [] },
  plate: { text: "La placa metafásica: el plano a medio camino entre los polos donde se alinean los cromosomas, con una hermana frente a cada polo.", facts: () => [] },
  cyclin: { text: "La ciclina se produce de forma constante durante la interfase y se destruye durante la mitosis, así que su nivel sube y baja una vez por ciclo.", facts: s => { const h = M.regH(s); return [['hour', f(h % M.CYCLE_H)], ['cyclin', f(M.cyclin(h), 2)]]; } },
  cdk: { text: "Una cinasa dependiente de ciclina: su nivel se mantiene constante, pero solo está activa cuando se une a la ciclina.", facts: () => [['level', `${M.REG.cdk} (constant)`]] },
  mpf: { text: "MPF, el complejo ciclina–CDK que desencadena la mitosis. Solo está activo cuando la ciclina es alta; fosforila proteínas que condensan los cromosomas y deshacen la envoltura nuclear.", facts: s => { const h = M.regH(s); return [['activity', f(M.mpf(h), 2)]]; } },
  checkpoints: { text: "Puntos de control al final de G1, al final de G2 y en la metafase. El ciclo continúa solo cuando se cumple cada uno.", facts: () => M.CHECKS.map(k => [k.name.replace(/<\/?sub>/g, ''), k.asks]) },
  tissue: { text: "Las células normales forman una sola capa y dejan de dividirse cuando tocan a sus vecinas (inhibición dependiente de la densidad).", facts: () => [] },
  clone: { text: "Una célula con mutaciones en los controles de su ciclo se divide una y otra vez, ignorando a sus vecinas, y sus descendientes se acumulan formando un tumor.", facts: s => [["células en el clon", `${M.cloneSize(M.cloneT(s))}`]] },
  apoptosis: { text: "Apoptosis: una célula dañada se encoge y se rompe en fragmentos rodeados de membrana que las células vecinas engullen. Su contenido nunca se derrama.", facts: () => [] },
};
