// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Clasificación de proteínas", sub: "secuencias señal, poros nucleares y el RE",
    body: `
      <p class="lede">Una célula humana fabrica unos diez mil tipos de proteína, casi todas en ribosomas del citosol. Cada una debe llegar al compartimento correcto, y cada una lleva su propia dirección.</p>
      <p>La dirección es una <b>secuencia señal</b>: un tramo corto de aminoácidos que un receptor reconoce. Günter Blobel lo descubrió para las proteínas que entran al RE y por ello ganó el Premio Nobel de 1999.</p>
      <p>Este capítulo traza el mapa de los compartimentos, lee las señales y sigue tres tipos de entrada: por el poro nuclear, hacia el RE mientras la proteína se sintetiza y hacia las mitocondrias después de sintetizarse.</p>`,
    cam: { target: [ST.comp, 0, 0], az: -10, el: 8, dist: 29 }, lit: 'cellComp', look: {}, scene: 'comp',
    fig: "Los compartimentos de una célula",
  },
  {
    kicker: '3.1', title: "Compartimentos", sub: "una célula de habitaciones",
    body: `
      <p class="lede">Una célula eucariota está dividida por membranas en compartimentos, cada uno con su propio conjunto de proteínas y su propia química: el lisosoma es ácido, el RE oxidante y el citosol reductor.</p>
      <p>En una célula del hígado (hepatocito) de unos ${big(M.CELL_VOL)} µm³:</p>
      <table class="data">
        <tr><th>compartimento</th><th>% del volumen</th></tr>
        ${M.VOLUME.map(([n, p]) => `<tr><td>${n}</td><td>${p}</td></tr>`).join('')}
      </table>
      <p>Contiene unas ${M.COUNTS.map(([n, k]) => `${big(k)} ${n}`).join(', ')}. Con ${M.VOLUME[1][1]}% del volumen repartido entre ${big(M.COUNTS[0][1])} mitocondrias, cada una mide unos ${f(M.MITO_VOL, 2)} µm³.</p>
      <p>Las proteínas pasan de un compartimento a otro de tres maneras:</p>
      <table class="data">
        <tr><th>vía</th><th>entre</th><th>cómo</th></tr>
        ${M.ROUTES.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}
      </table>
      <p>El RE, el Golgi, los endosomas y los lisosomas forman un solo <b>sistema de endomembranas</b> conectado por vesículas (capítulo 4). Las mitocondrias, los plastos y los peroxisomas quedan aparte: sus proteínas llegan directamente del citosol.</p>`,
    cam: { target: [ST.comp, 0, 0], az: 0, el: 4, dist: 28 }, lit: 'volumes', look: {}, scene: 'comp',
    fig: "Volumen por compartimento",
  },
  {
    kicker: '3.2', title: "Secuencias señal", sub: "direcciones escritas en aminoácidos",
    body: `
      <p class="lede">Una señal se lee por su carácter, no por sus letras exactas: funcionan muchas señales distintas del RE, siempre que tengan una serie de residuos hidrofóbicos. Si se pasa una señal a otra proteína, esa proteína va adonde la señal indica.</p>
      <table class="data">
        <tr><th>hacia</th><th>dónde en la cadena</th><th>ejemplo</th><th>qué es</th></tr>
        ${M.SIGNALS.map(s => `<tr><td>${s.to}</td><td>${s.where}</td><td><code>${s.seq}</code></td><td>${s.what}</td></tr>`).join('')}
      </table>
      <p>Los ejemplos, en código de una letra: una secuencia señal del RE; KDEL (Lys-Asp-Glu-Leu); la presecuencia de la subunidad IV de la citocromo <i>c</i> oxidasa de la levadura, con ${M.POS(M.SIGNALS[2].seq)} residuos positivos y ${M.NEG(M.SIGNALS[2].seq)} negativos; la señal de localización nuclear (NLS) del antígeno T grande del virus SV40; y la SKL de los peroxisomas.</p>
      <p>Algunas señales se cortan una vez usadas (la señal del RE, la presecuencia mitocondrial); otras permanecen, porque deben seguir funcionando (la NLS: el núcleo se vuelve a formar después de cada mitosis y sus proteínas deben importarse de nuevo). Una proteína sin señal se queda en el citosol.</p>
      <p>Los errores tienen consecuencias. En la hiperoxaluria primaria de tipo 1, una mutación da a la enzima hepática AGT una señal mitocondrial además de la peroxisomal; la enzima va a las mitocondrias, donde no puede funcionar.</p>`,
    cam: { target: [ST.signals, 0, 0], az: 0, el: 4, dist: 28 }, lit: 'chains', look: {}, scene: 'signals',
    fig: "Cinco señales, cinco destinos",
  },
  {
    kicker: '3.3', title: "El poro nuclear", sub: "transporte regulado y el ciclo de Ran",
    body: `
      <p class="lede">La envoltura nuclear consta de dos membranas, perforadas por ${M.NPC.pores} <b>complejos del poro nuclear</b> en una célula típica de mamífero. Cada poro (${M.NPC.mass} en los vertebrados) está formado por unos ${M.NPC.nups} tipos de nucleoporina en anillos con simetría de orden ${M.NPC.fold}.</p>
      <p>Las moléculas pequeñas se difunden libremente. Por encima de unos ${M.NPC.free} kDa, la difusión a través de la malla de nucleoporinas desordenadas con repeticiones FG del poro se vuelve muy lenta, y las proteínas necesitan una escolta: un <b>receptor de importación nuclear</b> (importina) que se une a la NLS de la carga y se desliza por la malla.</p>
      <p>Lo que hace que la importación vaya en un solo sentido es una GTPasa pequeña, <b>Ran</b>. Su factor de intercambio está en la cromatina, así que en el núcleo Ran es sobre todo Ran-GTP; su proteína activadora de la GTPasa está en el citosol, así que allí Ran es Ran-GDP. En la figura:</p>
      <table class="data">
        <tr><th>paso</th><th></th></tr>
        <tr><td>1</td><td>la importina se une a la carga en el citosol</td></tr>
        <tr><td>2</td><td>el par cruza el poro</td></tr>
        <tr><td>3</td><td>Ran-GTP se une a la importina en el núcleo y la carga se libera</td></tr>
        <tr><td>4</td><td>la importina–Ran-GTP regresa al citosol</td></tr>
        <tr><td>5</td><td>el GTP se hidroliza; Ran-GDP suelta la importina, lista para la siguiente carga</td></tr>
      </table>
      <p>La exportación sigue el mismo ciclo en sentido contrario: las exportinas se unen a su carga solo junto con Ran-GTP, en el núcleo, y la sueltan cuando el GTP se hidroliza en el citosol. En ambos casos la energía proviene del GTP, y la dirección depende de dónde está el Ran-GTP.</p>
      <p>El tráfico es intenso. Una célula humana que copia sus ${f(M.HIST.genome / 1e9)} × 10<sup>9</sup> pares de bases necesita unas ${f(M.HISTONES / 1e8)} × 10<sup>8</sup> histonas nuevas (${M.HIST.perNuc} por cada ${M.HIST.bp} pb), todas importadas durante una fase S de ${M.HIST.sHours} horas: con 3,500 poros, son unas ${big(M.histPerPoreMin(3500))} histonas por poro cada minuto.</p>`,
    cam: { target: [ST.pore, 0, 0], az: -14, el: 10, dist: 26 }, lit: 'importin', look: {}, scene: 'pore',
    fig: "Importación a través de un poro nuclear",
  },
  {
    kicker: '3.4', title: "Hacia el RE", sub: "importación cotraduccional",
    body: `
      <p class="lede">Las proteínas destinadas al RE, al Golgi, a los lisosomas, a la membrana plasmática o al exterior de la célula empiezan todas de la misma manera: se introducen en el RE mientras todavía se están sintetizando.</p>
      <p>Cuando la secuencia señal del extremo N sale del ribosoma, la <b>partícula de reconocimiento de la señal</b> (SRP) se une a ella y detiene la traducción. La SRP lleva el ribosoma al <b>receptor de la SRP</b> en la membrana del RE, que lo entrega al <b>translocón Sec61</b>, un poro de ${M.SEC61.helices} hélices. La SRP se va, la traducción se reanuda y la cadena crece directamente a través del poro hacia el lumen del RE. La <b>peptidasa señal</b> corta la señal.</p>
      <p>Los ribosomas que hacen esto son los que vuelven "rugoso" al RE rugoso. Un ribosoma no está comprometido de antemano: el mismo ribosoma sintetiza proteínas citosólicas y del RE, según si la proteína que está fabricando tiene o no una señal.</p>
      <p>Las proteínas de membrana se fabrican en la misma maquinaria. Un segundo tramo hidrofóbico, una secuencia de <b>detención de la transferencia</b>, detiene el paso de la cadena; el translocón se abre de lado y deja entrar ese tramo en la bicapa, donde permanece como una hélice transmembranal. Las secuencias internas de <b>anclaje de señal</b> inician el paso en cualquiera de las dos orientaciones. Las señales alternas de inicio y de detención entretejen una proteína de varios pasos transmembranales de un lado a otro, de modo que su topología está escrita en su secuencia.</p>
      <p>En el lumen, las proteínas nuevas son plegadas por chaperonas (BiP), reciben enlaces disulfuro de la proteína disulfuro isomerasa y la mayoría recibe un oligosacárido N-ligado de 14 azúcares en asparaginas dentro de la secuencia Asn-X-Ser/Thr. Las mal plegadas se devuelven al citosol y se destruyen en los proteasomas; si se acumulan, la <b>respuesta a proteínas mal plegadas</b> frena la traducción y produce más chaperonas.</p>`,
    cam: { target: [ST.srp, 0, 0], az: -10, el: 8, dist: 26 }, lit: 'chainER', look: {}, scene: 'srp',
    fig: "Una proteína que entra al RE",
  },
  {
    kicker: '3.5', title: "Mitocondrias y peroxisomas", sub: "importación después de la traducción",
    body: `
      <p class="lede">Las mitocondrias conservan un genoma pequeño propio, de ${big(M.MITO.mtDNA)} pares de bases en los humanos y con ${M.MITO.genes} genes, pero solo codifica ${M.MITO.mtProteins} proteínas. Otras ${big(M.MITO.proteome)} aproximadamente se fabrican en el citosol y se importan: ${f(M.IMPORTED * 100, 0)}% del proteoma mitocondrial.</p>
      <p>Se importan después de la traducción, desplegadas. Las chaperonas citosólicas impiden que el precursor se pliegue; su <b>presecuencia</b> del extremo N, una hélice anfipática con cargas positivas en una cara, es reconocida por el complejo <b>TOM</b> de la membrana externa. La cadena pasa por TOM y luego por <b>TIM23</b> en la membrana interna, donde dos fuentes de energía la jalan hacia adentro:</p>
      <table class="data">
        <tr><th>fuente</th><th>qué hace</th></tr>
        <tr><td>el potencial de membrana (≈ ${M.DPSI} mV, matriz negativa)</td><td>jala la presecuencia positiva a través de la membrana interna</td></tr>
        <tr><td>el ATP, usado por la Hsp70 de la matriz</td><td>hace avanzar el resto de la cadena como un trinquete</td></tr>
      </table>
      <p>En la matriz, una peptidasa de procesamiento corta la presecuencia y la proteína se pliega. Otras rutas, a través del mismo complejo TOM, llevan proteínas a la membrana externa (la maquinaria de inserción de barriles β), al espacio intermembranal o a la membrana interna.</p>
      <p>Los <b>peroxisomas</b> importan sus proteínas ya plegadas, incluso como oligómeros, a través de un poro formado por su propio receptor PEX5. Sus señales son la SKL del extremo C (PTS1) o una PTS2 del extremo N. En el síndrome de Zellweger falta una peroxina, los peroxisomas son cascarones vacíos y se acumulan ácidos grasos de cadena muy larga.</p>`,
    cam: { target: [ST.mito, 0, 0], az: -12, el: 8, dist: 26 }, lit: 'precursor', look: {}, scene: 'mito',
    fig: "A través de dos membranas hasta la matriz",
  },
];

export const PLATES = {
  cellComp: { text: "Una célula en corte: el núcleo, el RE rugoso que lo rodea, la pila del Golgi, mitocondrias, y pequeños peroxisomas, lisosomas y endosomas.", facts: () => M.COUNTS.map(([n, k]) => [n, big(k)]) },
  volumes: { text: "La parte del volumen de un hepatocito que ocupa cada compartimento, contada a medida que corre la figura.", facts: () => M.VOLUME.slice(0, 5).map(([n, p]) => [n, `${p}%`]) },
  destinations: { text: "Adónde va cada cadena: el RE, de vuelta al RE, una mitocondria, el núcleo, un peroxisoma.", facts: () => M.SIGNALS.map(s => [s.to, s.where]) },
  chains: { text: "Cinco proteínas con sus señales en rojo: en el extremo N, en el extremo C o dentro de la cadena.", facts: s => { const g = M.SIGNALS[M.sigAt(s.c)]; return [['signal', g.seq], ['to', g.to], ['what', g.what]]; } },
  envelope: { text: "Dos membranas, la externa continua con el RE, unidas alrededor de cada poro.", facts: () => [["poros por núcleo", M.NPC.pores]] },
  npc: { text: "Anillos y rayos de nucleoporinas alrededor de un canal central revestido de repeticiones FG desordenadas.", facts: () => [['mass', M.NPC.mass], ["tipos de nucleoporina", `≈ ${M.NPC.nups}`], ['symmetry', `${M.NPC.fold}-fold`]] },
  importin: { text: "La importina (azul) lleva una carga con una NLS (roja) a través del poro y la suelta en el núcleo.", facts: s => [['step', M.poreStep(s.c)]] },
  ran: { text: "Ran-GTP en el núcleo separa la importina de su carga; la hidrólisis del GTP en el citosol libera de nuevo la importina.", facts: () => [["GEF (produce Ran-GTP)", "en la cromatina, en el núcleo"], ["GAP (produce Ran-GDP)", "en el citosol"]] },
  erMembrane: { text: "La membrana del RE, continua con la membrana nuclear externa.", facts: () => [['lumen', "oxidante, rico en chaperonas"]] },
  translocon: { text: "Sec61: un canal a través de la membrana, tapado cuando está inactivo, con una compuerta lateral que deja pasar hélices a la bicapa.", facts: () => [['helices', `${M.SEC61.helices}`]] },
  ribosome: { text: "Un ribosoma 80S que traduce el ARNm; se acopla al translocón para que la cadena salga directamente al poro.", facts: () => [['subunits', "60S + 40S"]] },
  srp: { text: "La SRP se une a la señal cuando emerge, detiene la traducción y lleva el ribosoma a su receptor.", facts: s => [['step', M.erStep(s.c)]] },
  chainER: { text: "La cadena en crecimiento pasa por el translocón; la peptidasa señal elimina la señal (roja) en el lumen.", facts: s => [['step', M.erStep(s.c)]] },
  mitoMembranes: { text: "La membrana externa, el espacio intermembranal y la membrana interna, positiva por fuera y negativa en la matriz.", facts: () => [['voltage', `≈ ${M.DPSI} mV`]] },
  tomtim: { text: "TOM (membrana externa) y TIM23 (membrana interna), alineados en un sitio de contacto.", facts: () => [['TOM', "Translocasa de la membrana externa"], ['TIM', "Translocasa de la membrana interna"]] },
  precursor: { text: "Un precursor desplegado guiado por su presecuencia (roja); en la matriz se corta la presecuencia y la proteína se pliega.", facts: s => [['step', M.mitoStep(s.c)]] },
};
