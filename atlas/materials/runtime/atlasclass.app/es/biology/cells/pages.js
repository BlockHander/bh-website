// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 2) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);          // the same, for inside tex
const num = x => +x.toFixed(4);
const pct = x => `${Math.round(x * 100)}%`;
const { R, TK } = M;

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Estructura y función de la célula", sub: "compartimentos y membranas",
    body: `
      <p class="lede">Todo ser vivo está hecho de células, y cada célula es una bolsa de agua y sustancias químicas separada del mundo por una membrana.</p>
      <p>La figura es una célula animal, abierta. Dentro de su <b>membrana plasmática</b> está el <b>citoplasma</b> y, en una célula eucariota como esta, los <b>organelos</b>: compartimentos con membranas propias, cada uno con una función.</p>
      <p>Las vesículas azules llevan proteínas recién hechas del retículo endoplasmático al aparato de Golgi y de ahí a la membrana, donde salen de la célula.</p>
      <p>Este capítulo nombra los organelos y sus funciones, explica por qué las células se mantienen pequeñas y luego sigue a la membrana: de qué está hecha, qué la cruza y cómo, cómo se mueve el agua y de dónde vienen los propios organelos.</p>`,
    cam: { target: [ST.cell + 0.2, 0, 0], az: 20, el: 14, dist: 36 }, lit: 'vesicles', look: {}, scene: 'cell',
    fig: "Una célula animal, en corte",
  },
  {
    kicker: '2.1', title: "Las partes de una célula", sub: "ribosomas y sistema de endomembranas",
    body: `
      <p class="lede">Los organelos se reparten el trabajo de una célula eucariota. Los procariotas, las bacterias y las arqueas, no tienen núcleo ni organelos rodeados de membrana, pero toda célula tiene membrana plasmática, citoplasma, ADN y ribosomas.</p>
      <p>Los <b>ribosomas</b> fabrican proteínas. Cada uno es ARNr y proteína, sin membrana. Se encuentran en todas las formas de vida, señal de un ancestro común. Los <b>ribosomas libres</b> fabrican proteínas para el citosol; los ribosomas unidos al RE fabrican proteínas para las membranas, para los organelos y para exportar.</p>
      <p>El <b>sistema de endomembranas</b> es un conjunto de membranas unidas por vesículas: la envoltura nuclear, el RE, el Golgi, los lisosomas, las vacuolas y la membrana plasmática.</p>
      <table class="data">
        <tr><th>organelo</th><th>función</th></tr>
        <tr><td>núcleo</td><td>contiene el ADN; tiene doble membrana, la envoltura nuclear</td></tr>
        <tr><td>RE rugoso</td><td>membranas con ribosomas unidos: síntesis, plegamiento y transporte de proteínas</td></tr>
        <tr><td>RE liso</td><td>sin ribosomas: síntesis de lípidos, desintoxicación</td></tr>
        <tr><td>aparato de Golgi</td><td>modifica químicamente las proteínas (por ejemplo, añade carbohidratos), las clasifica y las empaqueta</td></tr>
      </table>
      <p>Así, una proteína para exportar recorre ${M.ROUTE.join(' → ')}, transportada entre ellos en vesículas.</p>
      <table class="data">
        <tr><th></th><th>tamaño típico</th><th></th></tr>
        ${M.SIZES.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}
      </table>`,
    cam: { target: [ST.cell + 0.5, 0.2, 0], az: 24, el: 12, dist: 27 }, lit: 'golgi', look: {}, scene: 'cell',
    fig: "La ruta de las endomembranas",
  },
  {
    kicker: '2.1', title: "Mitocondrias, cloroplastos, lisosomas y vacuolas", sub: "energía, almacenamiento y reciclaje",
    body: `
      <p class="lede">Una célula vegetal tiene todos los organelos de una célula animal, salvo los lisosomas (casi siempre), y añade cloroplastos, una gran vacuola central y una pared celular.</p>
      <p>Las <b>mitocondrias</b> tienen doble membrana: una externa lisa y una interna plegada, cuyos pliegues son las <b>crestas</b>. Producen la mayor parte del ATP de la célula mediante la respiración celular (capítulo 3).</p>
      <p>Los <b>cloroplastos</b>, en plantas y algas, también tienen doble membrana. Dentro hay pilas de sacos membranosos, los <b>tilacoides</b>, en un fluido llamado <b>estroma</b>. Captan la energía de la luz en la fotosíntesis.</p>
      <p>Los <b>lisosomas</b> son sacos membranosos con enzimas hidrolíticas. Digieren lo que la célula incorpora, reciclan las partes desgastadas y participan en la <b>apoptosis</b>, la muerte celular programada.</p>
      <p>Las <b>vacuolas</b> almacenan y liberan agua, iones, macromoléculas y desechos.</p>
      <table class="data">
        <tr><th></th><th>célula vegetal</th><th>célula animal</th></tr>
        <tr><td>número</td><td>por lo general una, central</td><td>varias, pequeñas</td></tr>
        <tr><td>tamaño</td><td>grande: a menudo ocupa la mayor parte de la célula</td><td>pequeña</td></tr>
        <tr><td>función principal</td><td>retiene agua: su presión mantiene firme la célula (turgencia)</td><td>almacenamiento, transporte, digestión</td></tr>
      </table>
      <p>En la figura la vacuola ocupa ${pct(M.VAC_SHARE)} de la célula, y los cloroplastos y las mitocondrias circulan alrededor de ella con el citoplasma en movimiento: la <b>corriente citoplasmática</b>.</p>`,
    cam: { target: [ST.plant, 0, 0], az: 14, el: 12, dist: 31 }, lit: 'vacuole', look: {}, scene: 'plant',
    fig: "Una célula vegetal",
  },
  {
    kicker: '2.2', title: "Por qué las células son pequeñas", sub: "área superficial respecto al volumen",
    body: `
      <p class="lede">Una célula intercambia alimento, oxígeno, desechos y calor a través de su superficie, pero su necesidad de ellos crece con su volumen. Al crecer la célula, el volumen supera a la superficie.</p>
      <p>Para un cubo de lado <i>s</i>:</p>
      <div class="eq">${tex(String.raw`\frac{SA}{V} = \frac{6s^2}{s^3} = \frac{6}{s}`)}</div>
      <table class="data">
        <tr><th>lado (µm)</th>${M.SIZE.sides.map(s => `<td>${s}</td>`).join('')}</tr>
        <tr><th>superficie (µm²)</th>${M.SIZE.sides.map(s => `<td>${M.sa(s)}</td>`).join('')}</tr>
        <tr><th>volumen (µm³)</th>${M.SIZE.sides.map(s => `<td>${M.vol(s)}</td>`).join('')}</tr>
        <tr><th>AS:V (µm⁻¹)</th>${M.SIZE.sides.map(s => `<td>${num(M.ratio(s))}</td>`).join('')}</tr>
      </table>
      <p>Al duplicar el lado, la superficie se multiplica por 4 y el volumen por 8, así que la razón se reduce a la mitad.</p>
      <p><b>Una esfera.</b> ${tex.inline(String.raw`SA/V = 4\pi r^2 / \tfrac43\pi r^3 = 3/r`)}. Una célula de radio ${M.SPH.r1} µm tiene AS:V = ${num(M.sphRatio(M.SPH.r1))} µm⁻¹; con ${M.SPH.r2} µm, ${num(M.sphRatio(M.SPH.r2))} µm⁻¹, la mitad de superficie por cada unidad de volumen.</p>
      <p>Corta un cubo de lado ${M.SPLIT.big} en ${M.SPLIT_N} cubos de lado ${M.SPLIT.small}: el mismo volumen, ${M.SPLIT_GAIN} veces la superficie. Las células se dividen, se aplanan o pliegan sus membranas (microvellosidades, pelos radiculares) para mantener alta la razón; los organismos grandes construyen superficies de intercambio como los alvéolos y las vellosidades.</p>
      <p>La razón también determina la pérdida de calor. Un animal pequeño tiene más superficie por gramo, pierde calor más rápido y por eso tiene una tasa metabólica por gramo mayor que uno grande.</p>`,
    cam: { target: [ST.size - 0.8, 0.4, 0], az: -6, el: 8, dist: 31 }, lit: 'ratio', look: {}, scene: 'size',
    fig: "Superficie frente a volumen",
  },
  {
    kicker: '2.3', title: "El mosaico fluido", sub: "una lámina de lípidos con proteínas flotando",
    body: `
      <p class="lede">La membrana plasmática es una <b>bicapa de fosfolípidos</b> con proteínas incrustadas y carbohidratos unidos a su cara externa.</p>
      <p>Un fosfolípido es <b>anfipático</b>: tiene una cabeza de fosfato hidrofílica y dos colas de ácidos grasos hidrofóbicas. En agua forman dos capas, con las cabezas hacia el agua a cada lado y las colas ocultas en el centro.</p>
      <p>Las proteínas de membrana se colocan según la misma regla. Las <b>proteínas integrales</b> atraviesan la bicapa: sus aminoácidos no polares (hidrofóbicos) quedan junto a las colas de los lípidos y los polares y con carga (hidrofílicos) quedan hacia el agua. Las <b>proteínas periféricas</b> se unen débilmente a una superficie.</p>
      <p>La membrana es <b>fluida</b>: los lípidos y la mayoría de las proteínas se desplazan lateralmente, como muestra la figura. Que un lípido pase de una capa a la otra es raro. Las proteínas repartidas entre los lípidos forman el <b>mosaico</b>.</p>
      <p>El <b>colesterol</b>, presente entre los lípidos de las células animales de los vertebrados, regula la fluidez: estabiliza la membrana cuando hace calor y evita que se solidifique por empaquetamiento cuando hace frío.</p>
      <p>Las <b>glucoproteínas</b> y los <b>glucolípidos</b> llevan cadenas cortas de carbohidratos en la cara externa, que sirven para el reconocimiento celular.</p>
    `,
    cam: { target: [ST.fluid, 0, 0], az: 18, el: 30, dist: 30 }, lit: 'proteins', look: {}, scene: 'fluid',
    fig: "El mosaico fluido",
  },
  {
    kicker: '2.4', title: "Permeabilidad selectiva", sub: "el núcleo hidrofóbico decide",
    body: `
      <p class="lede">Una membrana deja pasar unas sustancias y otras no. La barrera es el centro hidrofóbico de la bicapa.</p>
      <table class="data">
        <tr><th>molécula</th><th>tipo</th><th>cruza la bicapa</th></tr>
        ${M.PERM.map(p => `<tr><td>${p.name}</td><td>${p.kind}</td><td>${p.crosses}</td></tr>`).join('')}
      </table>
      <p>Las moléculas pequeñas no polares (O<sub>2</sub>, CO<sub>2</sub>, N<sub>2</sub>) se disuelven en las colas y pasan directamente. El agua es lo bastante pequeña para filtrarse, pero la mayor parte pasa por canales proteicos. Las moléculas polares grandes y los iones, rodeados por capas de agua, no pueden entrar en el núcleo no polar: necesitan <b>proteínas de transporte</b>.</p>
      <p>Así, la célula controla lo que cruza según las proteínas que coloca en su membrana, y puede mantener su interior distinto del exterior.</p>
      <p><b>Paredes celulares.</b> Las plantas, los hongos y la mayoría de los procariontes tienen una pared fuera de la membrana plasmática: de celulosa en las plantas, de quitina en los hongos y de peptidoglucano en las bacterias. Da forma y soporte, es una barrera adicional para algunas sustancias y resiste la presión del agua que entra, de modo que la célula no estalla (lisis osmótica).</p>
    `,
    cam: { target: [ST.perm, 0.3, 0], az: 0, el: 6, dist: 31 }, lit: 'nonpolar', look: {}, scene: 'perm',
    fig: "Qué atraviesa una bicapa sin proteínas",
  },
  {
    kicker: '2.5', title: "Cómo cruzar la membrana", sub: "pasivo, activo y en masa",
    body: `
      <p class="lede">Una sustancia cruza una membrana a favor de su gradiente de concentración, sin costo, o en contra, con un costo de energía.</p>
      <p>El <b>transporte pasivo</b> es el movimiento neto de moléculas de una concentración alta a una baja, sin aporte de energía metabólica. Las moléculas cruzan en ambos sentidos (rojo, izquierda), pero cruzan más desde el lado más concentrado, así que el flujo neto va a favor del gradiente hasta que las concentraciones se igualan. La difusión a través de la bicapa y la difusión facilitada a través de proteínas (2.6) son pasivas.</p>
      <p>El <b>transporte activo</b> mueve moléculas de una concentración baja a una alta. Necesita energía aportada directamente, por lo general del ATP, y una proteína de transporte: la bomba (azul, centro). La bomba de sodio y potasio (2.8) es el ejemplo que debes conocer.</p>
      <p>La permeabilidad selectiva junto con el transporte activo es como la célula construye y mantiene <b>gradientes de concentración</b> a través de sus membranas.</p>
      <p>Las moléculas y partículas grandes se mueven en bloque, dentro de vesículas, y eso también requiere energía. En la <b>exocitosis</b> una vesícula se fusiona con la membrana plasmática y libera su contenido al exterior: así secretan las células proteínas como las hormonas. En la <b>endocitosis</b> la membrana se pliega hacia dentro alrededor del material y se separa como una vesícula: <b>fagocitosis</b> (partículas, células enteras), <b>pinocitosis</b> (líquido), <b>endocitosis mediada por receptores</b> (moléculas específicas unidas a receptores).</p>
    `,
    cam: { target: [ST.trans + 0.3, 0, 0], az: 0, el: 6, dist: 41 }, lit: 'diffuse', look: {}, scene: 'trans',
    fig: "A favor, en contra y en masa",
  },
  {
    kicker: '2.6', title: "Difusión facilitada", sub: "cuesta abajo, a través de proteínas",
    body: `
      <p class="lede">Los iones y las moléculas polares grandes necesitan una proteína de membrana para cruzar. Cuando se mueven a favor de su gradiente a través de una, se llama <b>difusión facilitada</b>: es pasiva, sin ATP.</p>
      <p>Las <b>proteínas de canal</b> forman poros. Los iones con carga, como Na<sup>+</sup> y K<sup>+</sup>, necesitan canales para cruzar. Muchos canales dejan pasar un solo tipo de ion: en la figura, el canal de K<sup>+</sup> deja salir K<sup>+</sup> (azul), a favor de su gradiente, pero no Na<sup>+</sup> (rojo). Muchos canales son de <b>compuerta</b>: se abren solo en respuesta a una señal.</p>
      <p>Las <b>acuaporinas</b> son canales para el agua. Por ellas cruzan la membrana grandes cantidades de agua, en fila de a una, por ósmosis.</p>
      <p>Las <b>proteínas transportadoras</b> se unen a una molécula, como la glucosa, en un lado, cambian de forma y la liberan en el otro. Moverse a favor del gradiente de esta manera sigue siendo pasivo.</p>
      <p>Como los iones tienen carga, su movimiento a través de los canales puede dejar un lado de la membrana más positivo que el otro: la membrana se vuelve <b>polarizada</b>.</p>
    `,
    cam: { target: [ST.facil, 0.1, 0], az: 0, el: 7, dist: 30 }, lit: 'channel', look: {}, scene: 'facil',
    fig: "Un canal de K⁺ y una acuaporina",
  },
  {
    kicker: '2.7', title: "Tonicidad y potencial hídrico", sub: "hacia dónde se mueve el agua",
    body: `
      <p class="lede">La <b>ósmosis</b> es la difusión del agua a través de una membrana selectivamente permeable. El agua se mueve hacia el lado con más soluto disuelto.</p>
      <p>En comparación con una célula, una solución es <b>hipotónica</b> (menos soluto: el agua entra), <b>isotónica</b> (igual: sin movimiento neto) o <b>hipertónica</b> (más soluto: el agua sale). En la figura, el baño varía de ${M.TON.lo} M a ${M.TON.hi} M alrededor de los ${M.TON.C0} M de las células.</p>
      <p>El <b>potencial hídrico</b>, Ψ, lo expresa con números. El agua se mueve de un Ψ mayor a un Ψ menor.</p>
      <div class="eq">${tex(String.raw`\Psi = \Psi_s + \Psi_p, \qquad \Psi_s = -iCRT`)}</div>
      <p><i>i</i> es la constante de ionización (1 para la sacarosa, 2 para el NaCl), <i>C</i> la concentración molar, <i>R</i> = ${R} L·bar/(mol·K), <i>T</i> en kelvin. El agua pura en un vaso abierto tiene Ψ = 0; el soluto hace negativo a Ψ<sub>s</sub>; la presión Ψ<sub>p</sub> aumenta Ψ.</p>
      <p><b>Ejemplo.</b> Una solución de sacarosa ${M.BATH.C} M, abierta al aire, a ${TK - 273} °C:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Psi_s &= -(${M.BATH.i})(${M.BATH.C})(${R})(${TK}) \\ &= ${t(M.BATH_PSI)}\ \text{bar} = \Psi\end{aligned}`)}</div>
      <p>Una célula vegetal con Ψ<sub>s</sub> = ${f(M.PCELL.psiS, 1)} bar y Ψ<sub>p</sub> = +${f(M.PCELL.psiP, 1)} bar tiene Ψ = ${f(M.PCELL_PSI, 1)} bar. Al ponerla en esta solución, pierde agua: ${f(M.PCELL_PSI, 1)} es mayor que ${f(M.BATH_PSI)}.</p>
      <p>Una célula animal no tiene pared: en una solución hipotónica se hincha y puede estallar; en una hipertónica se encoge. Una célula vegetal en una solución hipotónica presiona su membrana contra la pared y se vuelve <b>turgente</b>, su estado sano; en una hipertónica el citoplasma se separa de la pared: <b>plasmólisis</b>.</p>
      <p>La <b>osmorregulación</b> mantiene en equilibrio el agua y los solutos: los protistas de agua dulce expulsan agua con vacuolas contráctiles; los animales regulan los solutos de su sangre.</p>
    `,
    cam: { target: [ST.tonic, 0.2, 0], az: 8, el: 12, dist: 33 }, lit: 'acell', look: {}, scene: 'tonic',
    fig: "Células en una solución cambiante",
  },
  {
    kicker: '2.8', title: "La bomba de sodio y potasio", sub: "transporte activo, un ATP a la vez",
    body: `
      <p class="lede">La ATPasa de Na<sup>+</sup>/K<sup>+</sup> saca ${M.PUMP.na} Na<sup>+</sup> de la célula y mete ${M.PUMP.k} K<sup>+</sup> por cada ATP que usa, ambos en contra de sus gradientes.</p>
      <table class="data">
        <tr><th>paso</th><th></th></tr>
        ${M.PUMP_STEPS.map(([, s], k) => `<tr><td>${k + 1}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p>La energía se almacena en la forma de la bomba: el ATP transfiere su último fosfato a la bomba, que cambia de forma y se abre hacia el exterior; cuando el fosfato se va, vuelve a su forma anterior.</p>
      <table class="data">
        <tr><th>valores típicos</th><th>afuera</th><th>adentro</th></tr>
        <tr><td>Na<sup>+</sup> (mM)</td><td>${M.PUMP.naOut}</td><td>${M.PUMP.naIn}</td></tr>
        <tr><td>K<sup>+</sup> (mM)</td><td>${M.PUMP.kOut}</td><td>${M.PUMP.kIn}</td></tr>
      </table>
      <p>Cada ciclo saca ${M.NET_CHARGE} carga positiva más de la que mete. Como el K<sup>+</sup> sale por los canales, esto mantiene negativo el interior de la célula: un <b>potencial de membrana</b>, de unos ${M.PUMP.rest} mV en una neurona en reposo.</p>
      <p>Sin ATP la bomba se detiene y los gradientes se disipan por difusión.</p>
    `,
    cam: { target: [ST.pump, 0, 0], az: 0, el: 6, dist: 26 }, lit: 'pump', look: {}, scene: 'pump',
    fig: "La bomba Na⁺/K⁺",
  },
  {
    kicker: '2.9', title: "Compartimentos", sub: "las membranas mantienen separadas las reacciones",
    body: `
      <p class="lede">Las membranas internas dividen una célula eucariota en compartimentos, cada uno con sus propias condiciones y enzimas.</p>
      <p><b>Menos reacciones en competencia.</b> Un lisosoma mantiene sus enzimas hidrolíticas, que digerirían la célula, tras una membrana, a pH ${M.LYSO.pH} frente al ${M.LYSO.cyto} del citosol. Eso es ${tex.inline(String.raw`10^{${M.LYSO.cyto} - ${M.LYSO.pH}} \approx ${Math.round(M.H_RATIO)}`)} veces la concentración de H<sup>+</sup>. Las enzimas funcionan mejor a pH ácido, así que las que se filtran al citosol hacen poco daño.</p>
      <p><b>Más superficie.</b> Muchas reacciones ocurren en membranas, así que el área de la membrana las limita. La membrana interna de la mitocondria se pliega en crestas; en la figura los pliegues le dan ${f(M.FOLD_GAIN, 1)} veces el área de la membrana externa lisa. Los cloroplastos apilan tilacoides de la misma manera.</p>
      <p>Dos membranas también forman dos espacios: la mitocondria tiene un <b>espacio intermembranal</b> y una <b>matriz</b> interna, y el capítulo 3 usa la diferencia entre ellos.</p>
    `,
    cam: { target: [ST.comp, 0.1, 0], az: 10, el: 10, dist: 26 }, lit: 'cristae', look: {}, scene: 'comp',
    fig: "Pliegues y compartimentos",
  },
  {
    kicker: '2.10', title: "De dónde vienen los orgánulos", sub: "endosimbiosis",
    body: `      <p class="lede">Las mitocondrias y los cloroplastos fueron alguna vez procariontes de vida libre, incorporados por una célula huésped ancestral y conservados: la <b>endosimbiosis</b>.</p>
      <p>En la figura, una célula huésped engloba una bacteria aerobia. No la digiere; la bacteria vive dentro de una membrana del huésped y se divide. Sus descendientes son las mitocondrias. Más tarde, en el linaje que llevó a las plantas y las algas, una célula que ya tenía mitocondrias incorporó una bacteria fotosintética (una cianobacteria): el ancestro de los cloroplastos.</p>
      <table class="data">
        <tr><th>evidencia</th><th>mitocondrias y cloroplastos</th></tr>
        <tr><td>membranas</td><td>dos: la interna proviene de la bacteria, la externa del huésped</td></tr>
        <tr><td>ADN</td><td>propio, circular, como el de una bacteria</td></tr>
        <tr><td>ribosomas</td><td>propios, similares a los ribosomas bacterianos</td></tr>
        <tr><td>reproducción</td><td>se dividen por fisión, como las bacterias, independientemente de la división de la célula</td></tr>
        <tr><td>tamaño</td><td>similar al de una bacteria</td></tr>
      </table>
      <p>Los procariontes no tienen organelos internos rodeados de membrana, pero tienen regiones internas con estructuras y funciones especiales, como el nucleoide, donde está su ADN. Las células eucariontes guardan su ADN en un núcleo y realizan sus reacciones en organelos rodeados de membrana.</p>`,
    cam: { target: [ST.endo + 0.6, 0.1, 0], az: 30, el: 16, dist: 30 }, lit: 'bact', look: {}, scene: 'endo',
    fig: "Endosimbiosis",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const stageName = u => M.ROUTE[M.vesStage(u)];
export const PLATES = {
  membrane: { text: "La membrana plasmática: una bicapa de fosfolípidos con proteínas que rodea el citoplasma. Decide qué entra y qué sale.", facts: () => [["formado por", "fosfolípidos, proteínas, colesterol, carbohidratos"], ['in', "todas las células"]] },
  nucleus: { text: "El núcleo contiene el ADN de la célula. Su envoltura es una membrana doble con poros; el nucléolo, oscuro, es donde se ensamblan los ribosomas.", facts: () => [['membranes', '2'], ["en procariontes", "ninguno: el ADN está en un nucleoide"]] },
  rer: { text: "Retículo endoplásmico rugoso: láminas de membrana continuas con la envoltura nuclear, cubiertas de ribosomas. Las proteínas que se hacen aquí entran al retículo, donde se pliegan y se envían en vesículas.", facts: () => [['ribosomes', 'bound'], ['makes', "proteínas secretadas y de membrana"]] },
  ser: { text: "Retículo endoplásmico liso: túbulos sin ribosomas. Produce lípidos y desintoxica fármacos y venenos.", facts: () => [['ribosomes', 'none']] },
  golgi: { text: "El complejo de Golgi: una pila de sacos aplanados. Las vesículas del retículo llegan a la cara cis; las proteínas se modifican al pasar y salen por la cara trans en vesículas nuevas.", facts: s => [["vesícula 1", stageName(M.vesU(s.c, 0))], ["vesícula 2", stageName(M.vesU(s.c, 1))], ["vesícula 3", stageName(M.vesU(s.c, 2))]] },
  vesicles: { text: "Las vesículas de transporte se desprenden de una membrana y se fusionan con la siguiente, llevando proteínas por el sistema de endomembranas. En la membrana plasmática las vacían al exterior: exocitosis.", facts: s => [0, 1, 2].map(k => [`vesicle ${k + 1}`, stageName(M.vesU(s.c, k))]) },
  mito: { text: "Mitocondrias: una membrana externa lisa y una interna plegada. Producen la mayor parte del ATP de la célula.", facts: () => [['membranes', '2'], ["ADN propio", "sí, circular"]] },
  lyso: { text: "Lisosomas: sacos de membrana con enzimas hidrolíticas que digieren alimento, reciclan organelos viejos y participan en la apoptosis.", facts: () => [['inside', `pH ${M.LYSO.pH}`]] },
  ribo: { text: "Ribosomas libres, en el citosol: ARNr y proteína, sin membrana. Fabrican proteínas que se quedan en el citosol.", facts: () => [['size', "25 nm"], ['in', "todas las células"]] },
  wall: { text: "La pared celular, fuera de la membrana plasmática: de celulosa en las plantas. Da forma a la célula y resiste la presión del agua en su interior.", facts: () => [['plants', 'cellulose'], ['fungi', 'chitin'], ['bacteria', 'peptidoglycan']] },
  vacuole: { text: "La vacuola central, limitada por una membrana llamada tonoplasto. Almacena agua, iones y desechos; el agua que presiona hacia afuera da turgencia a la célula.", facts: () => [["proporción de la célula (figura)", pct(M.VAC_SHARE)], ["en células animales", "pequeños, varios"]] },
  pnucleus: { text: "El núcleo de una célula vegetal, empujado hacia el borde por la vacuola.", facts: () => [] },
  chloro: { text: "Cloroplastos: doble membrana, con tilacoides apilados en el interior. Aquí ocurre la fotosíntesis. Viajan con el citoplasma en movimiento alrededor de la vacuola.", facts: s => [["una vuelta", `${M.PLANT.stream} s`], ['membranes', "2 (más los tilacoides)"]] },
  pmito: { text: "Las células vegetales tienen mitocondrias además de cloroplastos: también respiran.", facts: () => [] },
  cube: { text: "Una célula cúbica de lado s. Su superficie crece como s², su volumen como s³.", facts: s => { const x = M.sizeS(s.c); return [['side', `${f(x)} µm`], ["superficie 6s²", `${f(M.sa(x), 1)} µm²`], ["volumen s³", `${f(M.vol(x), 1)} µm³`]]; } },
  ratio: { text: "SA:V = 6/s para un cubo: cada vez que el lado se duplica, la razón se reduce a la mitad.", facts: s => { const x = M.sizeS(s.c); return [['side', `${f(x)} µm`], ['SA:V', `${f(M.ratio(x))} µm⁻¹`]]; } },
  lipids: { text: "Fosfolípidos: las cabezas hidrofílicas dan al agua en ambos lados; las colas hidrofóbicas se encuentran en el centro. Se desplazan lateralmente en su propia capa.", facts: () => [['heads', "hidrofílica (fosfato)"], ['tails', "hidrofóbicas (ácidos grasos)"]] },
  proteins: { text: "Las proteínas integrales atraviesan la bicapa: aminoácidos hidrofóbicos donde tocan las colas e hidrofílicos donde tocan el agua. Se desplazan entre los lípidos.", facts: () => [['jobs', "transporte, receptores, enzimas, adhesión"]] },
  glyco: { text: "Glucoproteínas: proteínas con cadenas de carbohidratos, siempre en la cara externa. Las células se reconocen entre sí gracias a ellas.", facts: () => [] },
  peripheral: { text: "Las proteínas periféricas se sitúan en una superficie de la membrana, unidas a cabezas de lípidos o a proteínas integrales, no en el núcleo hidrofóbico.", facts: () => [] },
  pbilayer: { text: "El núcleo no polar de la bicapa es la barrera: deja pasar moléculas pequeñas no polares y detiene a los iones y a las moléculas polares grandes.", facts: () => M.PERM.map(p => [p.name.replace(/<[^>]+>/g, ''), p.crosses]) },
  nonpolar: { text: "O₂ y CO₂: pequeñas y no polares, se disuelven en las colas de lípidos y se difunden directamente a través.", facts: () => [['crosses', 'freely']] },
  water: { text: "El agua es pequeña pero polar. Un poco cruza la propia bicapa (una de las tres aquí); la mayoría pasa por acuaporinas.", facts: () => [['crosses', 'slowly']] },
  polar: { text: "La glucosa es grande y polar: el núcleo hidrofóbico la detiene. Cruza mediante proteínas transportadoras.", facts: () => [['crosses', "solo con una proteína"]] },
  ions: { text: "Los iones tienen carga y una capa de agua; no pueden entrar al núcleo no polar. Cruzan por canales y bombas.", facts: () => [['crosses', "solo con una proteína"]] },
  diffuse: { text: "Difusión: las moléculas se mueven al azar y cruzan en ambos sentidos, pero cruzan más desde el lado más concentrado, así que el movimiento neto va a favor del gradiente.", facts: () => [["exterior (mostrado)", `${M.TRANS.top}`], ["interior (mostrado)", `${M.TRANS.bottom}`], ['energy', 'none']] },
  active: { text: "Una bomba lleva moléculas de baja a alta concentración, en contra del gradiente. Necesita ATP.", facts: () => [['outside', `${M.TRANS.pumpedTop}`], ['inside', `${M.TRANS.pumpedBottom}`], ['energy', 'ATP']] },
  exocyt: { text: "Exocitosis: una vesícula se fusiona con la membrana plasmática y libera su contenido al exterior. Así secretan proteínas las células.", facts: () => [["requiere energía", 'yes']] },
  endocyt: { text: "Endocitosis: la membrana se pliega alrededor del material y se estrangula como una vesícula. La fagocitosis, la pinocitosis y la endocitosis mediada por receptores son tipos de endocitosis.", facts: () => [["requiere energía", 'yes']] },
  channel: { text: "Un canal de K⁺: un poro revestido de proteína. El K⁺, abundante dentro, sale por él en fila india. Es selectivo: el Na⁺ no pasa.", facts: s => [["K⁺ que ha pasado (desde el inicio)", `${M.kThrough(s.c)}`], ['energy', "ninguno: pasivo"]] },
  aqua: { text: "Una acuaporina: un canal para el agua. Aquí la célula está en una solución hipotónica, así que el agua entra.", facts: () => [["por ciclo (mostrado)", `${M.FACIL.wPer} H₂O`]] },
  kions: { text: "Iones K⁺: muchos dentro, pocos fuera. Por un canal abierto salen, a favor de su gradiente.", facts: () => [] },
  naions: { text: "Iones Na⁺: muchos fuera, pocos dentro. Este canal no los deja pasar.", facts: () => [] },
  wfile: { text: "Moléculas de agua pasando por la acuaporina en fila india, de mayor potencial hídrico (fuera) a menor (dentro).", facts: () => [] },
  bath: { text: "El baño: su concentración de solutos oscila por encima y por debajo de la propia de las células.", facts: s => { const C = M.cOut(s.c); return [['concentration', `${f(C)} M`], ["Ψ = −CRT", `${f(M.psiOut(s.c))} bar`], ["a la célula animal ahora", M.tonicity(C, M.cIn(s.c))]]; } },
  acell: { text: "Una célula animal no tiene pared. El agua entra cuando el baño es hipotónico (se hincha) y sale cuando es hipertónico (se encoge). Sus solutos no cambian, así que su concentración sigue a su volumen.", facts: s => [["concentración de la célula", `${f(M.cIn(s.c))} M`], ["Ψ de la célula", `${f(M.psiCell(s.c))} bar`], ["Ψ del baño", `${f(M.psiOut(s.c))} bar`], ['volume', `${f(M.volFactor(s.c))} × normal`]] },
  pcell: { text: "Una célula vegetal. En un baño hipotónico llena su pared y aumenta la presión (turgente); en uno hipertónico el protoplasto se separa de la pared (plasmólisis).", facts: s => [["Ψp (presión)", `${f(M.plantPsiP(s.c))} bar`], ["volumen del protoplasto", `${f(M.plantVol(s.c))} × lleno`]] },
  pump: { text: "La bomba Na⁺/K⁺: una proteína que se abre alternadamente al citoplasma y al exterior, impulsada por la fosforilación con ATP.", facts: s => [['now', M.pumpStep(s.c)], ['cycles', `${M.pumpCycles(s.c)}`]] },
  na: { text: "Na⁺: 3 salen por ciclo, contra el gradiente (más afuera).", facts: s => [["expulsados", `${M.PUMP.na * M.pumpCycles(s.c)}`], ["exterior / interior", `${M.PUMP.naOut} / ${M.PUMP.naIn} mM`]] },
  k: { text: "K⁺: 2 entran por ciclo, contra el gradiente (más adentro).", facts: s => [["introducidos", `${M.PUMP.k * M.pumpCycles(s.c)}`], ["interior / exterior", `${M.PUMP.kIn} / ${M.PUMP.kOut} mM`]] },
  atp: { text: "El ATP cede su último fosfato a la bomba; el ADP sale. Un ATP por ciclo.", facts: s => [["ATP usado", `${M.pumpCycles(s.c)}`]] },
  mitoc: { text: "Una mitocondria, cortada: la membrana externa, la membrana interna plegada y su propio ADN circular en la matriz.", facts: () => [["área externa (figura)", `${f(M.OUTER_AREA, 1)}`], ["área interna (figura)", `${f(M.INNER_AREA, 1)}`]] },
  cristae: { text: "Las crestas: pliegues de la membrana interna. Las enzimas que producen ATP están en ellas, así que más pliegues significan más enzimas.", facts: () => [["pliegues (figura)", `${M.MITO.n}`], ["área interna ÷ externa", `${f(M.FOLD_GAIN, 2)}`]] },
  lysoc: { text: "Un lisosoma: enzimas hidrolíticas (rojo) en un compartimento ácido, aislado del resto de la célula.", facts: () => [["pH interior", `${M.LYSO.pH}`], ["pH del citosol", `${M.LYSO.cyto}`], ["razón de H⁺", `≈ ${Math.round(M.H_RATIO)}×`]] },
  cargo: { text: "Una vacuola alimenticia se fusiona con el lisosoma; su polímero se hidroliza en monómeros que la célula puede usar.", facts: () => [] },
  host: { text: "El huésped: una célula ancestral, más grande que la bacteria, que la incorporó al englobarla.", facts: () => [] },
  bact: { text: "La bacteria aerobia: conservada, no digerida. Queda dentro de dos membranas, la suya y una del huésped, y conserva su propio ADN y su forma de dividirse.", facts: s => [['now', M.endoStep(s.c)]] },
  mitos: { text: "Mitocondrias: descendientes de bacterias englobadas. Dos membranas, su propio ADN circular y ribosomas; se dividen por fisión.", facts: () => [] },
};
