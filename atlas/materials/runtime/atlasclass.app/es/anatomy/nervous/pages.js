// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const mv = v => `${v < 0 ? '−' : '+'}${Math.abs(v)} mV`;
const pt = k => M.PARTS.find(p => p.key === k);
const rg = k => M.REGIONS.find(r => r.key === k);
const region = s => M.REGIONS[M.cycle(s, 'brain', M.REGIONS.length).k];

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "El sistema nervioso y los sentidos", sub: "neuronas, señales, el encéfalo y la médula espinal, reflejos, el sistema autónomo y el ojo",
    body: `
      <p class="lede">El sistema nervioso es el sistema de control rápido del cuerpo. Detecta cambios, decide qué significan y ordena una respuesta, muchas veces en una fracción de segundo.</p>
      <p>Tiene dos partes, que la figura colorea:</p>
      <ul>
        <li>El <b>sistema nervioso central (SNC)</b> (rojo): el encéfalo y la médula espinal. Integra: recibe información, la compara con lo que ya sabe y decide qué hacer.</li>
        <li>El <b>sistema nervioso periférico (SNP)</b> (azul): todos los nervios fuera del SNC, ${M.NERVES.cranial} pares de nervios craneales del encéfalo y ${M.NERVES.spinal} pares de nervios raquídeos de la médula.</li>
      </ul>
      <p>Las señales en el SNP van en dos sentidos. Las señales <b>aferentes</b> (sensitivas) viajan <i>hacia</i> el SNC desde los receptores; las señales <b>eferentes</b> (motoras) viajan <i>desde</i> el SNC hacia los efectores: músculos y glándulas. La vía eferente se divide a su vez: el sistema nervioso <b>somático</b> controla el músculo esquelético (voluntario), y el sistema nervioso <b>autónomo</b> controla el músculo cardiaco, el músculo liso y las glándulas (involuntario).</p>
      <p>El encéfalo tiene unos ${M.NEURONS} mil millones de neuronas. Este capítulo sigue una señal desde una de ellas hasta todo el sistema: cómo las neuronas se activan y se comunican, cómo se organizan el encéfalo y la médula, cómo funciona un reflejo, el sistema autónomo, y el ojo como ejemplo de los sentidos especiales.</p>
`,
    cam: { target: [ST.divisions, 4.6, 0], az: -14, el: 8, dist: 30 }, lit: 'cns', look: {}, scene: 'divisions',
    fig: "Central y periférico",
  },
  {
    kicker: '4.1', title: "Neuronas y glía", sub: "las partes de una neurona; las células de sostén",
    body: `
      <p class="lede">El tejido nervioso tiene dos tipos de células: las <b>neuronas</b>, que transmiten señales, y las <b>células gliales</b> (neuroglia), que las sostienen, las protegen y las aíslan.</p>
      ${tbl(['part', 'does'], M.PARTS.map(p => [p.name, p.does]))}
      <p>Una señal siempre va en un solo sentido: entra por las dendritas y el cuerpo celular, y sale por el axón hacia los botones terminales. Donde la mielina cubre el axón, la señal salta de un hueco de la mielina (un <b>nodo de Ranvier</b>) al siguiente. Esta <b>conducción saltatoria</b>, que muestra la figura, es mucho más rápida que la conducción por un axón sin mielina.</p>
      ${tbl(["célula glial", 'where', 'does'], M.GLIA)}
      <p>Las neuronas se clasifican por su función: las <b>neuronas sensitivas</b> llevan señales desde los receptores, las <b>neuronas motoras</b> las llevan hacia los efectores, y las <b>interneuronas</b>, que están por completo dentro del SNC, conectan a las dos. Las neuronas maduras viven mucho tiempo pero casi nunca se dividen, por eso el daño al encéfalo y a la médula espinal se repara tan mal; en la <b>esclerosis múltiple</b> el sistema inmunitario destruye la mielina del SNC, lo que hace más lentas o bloquea las señales.</p>
`,
    cam: { target: [ST.neuron - 0.6, 3.4, 0], az: -8, el: 10, dist: 50 }, lit: 'myelin', look: {}, scene: 'neuron',
    fig: "Las partes de una neurona",
  },
  {
    kicker: '4.2', title: "El potencial de acción", sub: "potencial de reposo, umbral, despolarización y repolarización",
    body: `
      <p class="lede">La señal de una neurona es eléctrica: una inversión breve del voltaje a través de su membrana, transportada por iones que fluyen por canales.</p>
      <ul>
        <li><b>Potencial de membrana en reposo</b>: en reposo, el interior está a unos ${mv(M.AP.rest)} respecto al exterior. La <b>bomba de sodio y potasio</b> lo mantiene así, y usa ATP para sacar ${M.PUMP.na} Na⁺ por cada ${M.PUMP.k} K⁺ que entran; por eso el sodio se concentra afuera y el potasio adentro, y el potasio sale por canales abiertos.</li>
        <li><b>Umbral</b>: un estímulo despolariza la membrana. Si llega a unos ${mv(M.AP.thresh)} (azul), se abren los canales de sodio dependientes de voltaje.</li>
        <li><b>Despolarización</b>: el Na⁺ entra de golpe (rojo) y el interior llega a unos ${mv(M.AP.peak)}.</li>
        <li><b>Repolarización</b>: los canales de sodio se cierran y se abren los canales de potasio dependientes de voltaje; el K⁺ sale (azul) y el voltaje baja, pasándose del reposo en una breve <b>hiperpolarización</b> antes de que la membrana vuelva al reposo.</li>
      </ul>
      <p>El potencial de acción es de <b>todo o nada</b>: por debajo del umbral no pasa nada; por encima, el pico siempre tiene el mismo tamaño. Los estímulos más fuertes producen picos más frecuentes, no más grandes. Durante el <b>periodo refractario</b> la membrana no puede dispararse de nuevo de inmediato, lo que mantiene la señal avanzando por el axón. El eje del tiempo de la figura es ilustrativo; un pico real dura unos pocos milisegundos.</p>
`,
    cam: { target: [ST.ap, 4.6, 0], az: -6, el: 6, dist: 40 }, lit: 'trace', look: {}, scene: 'ap',
    fig: "Un potencial de acción",
  },
  {
    kicker: '4.2', title: "La sinapsis", sub: "calcio, liberación de neurotransmisor, receptores",
    body: `
      <p class="lede">En la mayoría de las sinapsis, la señal eléctrica no puede saltar el espacio entre las células. Se convierte en una señal química y luego vuelve a ser eléctrica.</p>
      <ol>
        <li>El potencial de acción llega al <b>botón terminal del axón</b>.</li>
        <li>Se abren los <b>canales de calcio</b> dependientes de voltaje y entra Ca²⁺.</li>
        <li>El calcio hace que las <b>vesículas sinápticas</b> se fusionen con la membrana y liberen <b>neurotransmisor</b> en la <b>hendidura sináptica</b>.</li>
        <li>El neurotransmisor se difunde y se une a los <b>receptores</b> de la célula postsináptica, lo que abre canales iónicos. Según los iones, la siguiente célula se excita (se acerca al umbral) o se inhibe (se aleja de él).</li>
        <li>La señal termina cuando una enzima degrada el neurotransmisor (la acetilcolinesterasa degrada la acetilcolina) o cuando regresa al botón terminal (recaptación).</li>
      </ol>
      <p>Una neurona puede recibir miles de sinapsis. Que se dispare o no depende de la suma de todas las entradas excitadoras e inhibidoras que llegan a su cono axónico.</p>
      <p>Neurotransmisores comunes: la <b>acetilcolina</b> (en el músculo esquelético y en todo el sistema parasimpático), la <b>norepinefrina</b> (en la mayoría de los blancos simpáticos), el <b>glutamato</b> (el principal excitador del encéfalo), el <b>GABA</b> (el principal inhibidor), la <b>dopamina</b> y la <b>serotonina</b>. Muchos fármacos actúan aquí: imitan, bloquean o prolongan un neurotransmisor.</p>
`,
    cam: { target: [ST.synapse - 2, 3.8, 0], az: -10, el: 8, dist: 40 }, lit: 'nt', look: {}, scene: 'synapse',
    fig: "A través de la sinapsis",
  },
  {
    kicker: '4.3', title: "El encéfalo y la médula espinal", sub: "cerebro, diencéfalo, tronco encefálico, cerebelo; la médula",
    body: `
      <p class="lede">El encéfalo se divide en regiones, y cada una dirige ciertas funciones, aunque casi todo usa varias a la vez. La figura las ilumina una por una, con el frente del encéfalo a la izquierda.</p>
      ${tbl(['region', 'leads'], M.REGIONS.map(r => [r.name, r.does]))}
      <ul>
        <li>El <b>cerebro</b>, la parte más grande, son dos hemisferios unidos por el cuerpo calloso. Su superficie, la <b>corteza cerebral</b>, es sustancia gris (cuerpos celulares) plegada en crestas (giros) y surcos; debajo está la sustancia blanca (axones mielinizados). Cada hemisferio siente y controla sobre todo el lado opuesto del cuerpo.</li>
        <li>El <b>diencéfalo</b>, en el centro, es el tálamo y el hipotálamo.</li>
        <li>El <b>tronco encefálico</b> (mesencéfalo, puente y bulbo raquídeo) dirige las funciones vitales; un daño aquí suele ser mortal.</li>
        <li>El <b>cerebelo</b> compara el movimiento que se quiere hacer con el que se hizo y lo corrige.</li>
      </ul>
      <p>El encéfalo y la médula están protegidos por el hueso, por tres membranas (las <b>meninges</b>: duramadre, aracnoides y piamadre), por el <b>líquido cefalorraquídeo</b>, que los amortigua, y por la <b>barrera hematoencefálica</b>. La <b>médula espinal</b> lleva señales sensitivas hacia arriba y señales motoras hacia abajo, y ejecuta reflejos por sí sola. En la médula, la sustancia gris está adentro, con forma de mariposa, y la sustancia blanca la rodea.</p>
`,
    cam: { target: [ST.brain + 0.8, 4.6, 0], az: -8, el: 6, dist: 44 }, lit: 'frontal', look: {}, scene: 'brain',
    fig: "Regiones del encéfalo",
  },
  {
    kicker: '4.4', title: "El arco reflejo", sub: "receptor, neurona sensitiva, centro integrador, neurona motora, efector",
    body: `
      <p class="lede">Un <b>reflejo</b> es una respuesta rápida, automática y no aprendida a un estímulo. Muchos los resuelve solo la médula espinal, antes de que el encéfalo se entere.</p>
      <p>Todo reflejo sigue el mismo camino de cinco partes, el <b>arco reflejo</b>, y la figura recorre el reflejo rotuliano (patelar):</p>
      ${tbl(['', 'part', "en el reflejo rotuliano"], M.ARC.map((a, i) => [`${i + 1}`, a, M.ARC_SAY[i]]))}
      <p>El reflejo rotuliano es un reflejo <b>monosináptico</b>: la neurona sensitiva hace sinapsis directamente con la neurona motora en la médula, así que es una de las respuestas más rápidas del cuerpo. La mayoría de los reflejos son <b>polisinápticos</b>, con interneuronas de por medio: al retirar la mano de una estufa caliente, las interneuronas contraen los flexores y, al mismo tiempo, relajan los extensores opuestos.</p>
      <p>Los médicos exploran los reflejos porque cada uno revisa un circuito completo: el receptor, los nervios, un nivel particular de la médula espinal y el músculo. Un reflejo ausente o exagerado ayuda a localizar el daño.</p>
`,
    cam: { target: [ST.reflex - 1, 5.6, 0], az: -6, el: 6, dist: 42 }, lit: 'sensory', look: {}, scene: 'reflex',
    fig: "El reflejo rotuliano",
  },
  {
    kicker: '4.5', title: "El sistema nervioso autónomo", sub: "simpático y parasimpático",
    body: `
      <p class="lede">El sistema nervioso autónomo dirige los órganos sin control consciente. Sus dos divisiones llegan casi a los mismos órganos y los empujan en direcciones opuestas.</p>
      ${tbl(M.ANS[0], M.ANS.slice(1))}
      <p>La división <b>simpática</b> (roja) prepara al cuerpo para la acción, “lucha o huida”: el corazón late más rápido y con más fuerza, las vías respiratorias se ensanchan, la sangre se desvía hacia los músculos esqueléticos, la digestión se hace más lenta y la médula suprarrenal libera epinefrina. La división <b>parasimpática</b> (azul) restaura y conserva, “reposo y digestión”: hace más lento el corazón por el <b>nervio vago</b> y acelera la digestión.</p>
      <p>A diferencia del sistema somático, que llega al músculo esquelético con una sola neurona, las vías autónomas usan <b>dos</b>: una neurona preganglionar del SNC a un ganglio, y una neurona posganglionar del ganglio al órgano. La figura alterna las dos divisiones en el corazón, con ritmos ilustrativos.</p>
`,
    cam: { target: [ST.ans, 5.0, 0], az: -6, el: 6, dist: 34 }, lit: 'symp', look: {}, scene: 'ans',
    fig: "Dos divisiones, un corazón",
  },
  {
    kicker: '4.6', title: "Los sentidos especiales: el ojo", sub: "el enfoque, la retina y los demás sentidos especiales",
    body: `
      <p class="lede">En los sentidos especiales, los receptores están reunidos en órganos especiales de la cabeza. El ojo es el mejor ejemplo de cómo un órgano sensorial convierte energía en señales nerviosas.</p>
      ${tbl(['part', 'does'], M.EYE_PARTS)}
      <p>La luz se desvía (se refracta) en la córnea y luego en el cristalino para enfocarse en la retina. La imagen queda invertida y al revés; el encéfalo le da sentido. Para enfocar un objeto <b>cercano</b>, el músculo ciliar se contrae, el cristalino se redondea y desvía más la luz: es la <b>acomodación</b>. Para un objeto <b>lejano</b>, el cristalino se aplana. La figura acerca y aleja un objeto.</p>
      <p>Problemas comunes de enfoque: en la <b>miopía</b> el ojo es demasiado largo y los objetos lejanos se enfocan delante de la retina; en la <b>hipermetropía</b> es demasiado corto; con la edad el cristalino se endurece y falla el enfoque de cerca (<b>presbicia</b>).</p>
      ${tbl(['sense', 'receptor', 'stimulus'], M.SENSES)}
`,
    cam: { target: [ST.eye - 2, 3.4, 0], az: -10, el: 18, dist: 34 }, lit: 'lens', look: {}, scene: 'eye',
    fig: "El ojo enfocando",
  },
];

const prt = k => ({ text: `${pt(k).name}: ${pt(k).does}.`, facts: s => [["iluminado ahora", M.PARTS[M.cycle(s, 'neuron', M.PARTS.length).k].name]] });
const reg = k => ({ text: `${rg(k).name}: ${rg(k).does}.`, facts: s => [["iluminado ahora", region(s).name]] });
export const PLATES = {
  bodyN: { text: "El cuerpo, transparente, para mostrar el sistema nervioso.", facts: () => [["nervios craneales", `${M.NERVES.cranial} pairs`], ["nervios raquídeos", `${M.NERVES.spinal} pairs`]] },
  cns: { text: "El sistema nervioso central: el encéfalo y la médula espinal.", facts: () => [["neuronas en el encéfalo", `unos ${M.NEURONS} mil millones`]] },
  pns: { text: "El sistema nervioso periférico: los nervios y ganglios fuera del SNC.", facts: () => [['divisions', "somático y autónomo"]] },
  signalsN: { text: "Señales en el SNP: las aferentes (azul) van de los sentidos al SNC, las eferentes (rojo) van a los músculos y las glándulas.", facts: () => [['afferent', 'sensory'], ['efferent', 'motor']] },
  dendrites: prt('dendrites'), soma: prt('soma'), hillock: prt('hillock'), axon: prt('axon'), myelin: prt('myelin'), terminals: prt('terminals'),
  impulse: { text: "El potencial de acción saltando de nodo en nodo por un axón mielinizado: conducción saltatoria.", facts: () => [["más rápida que", "la conducción por un axón sin mielina"]] },
  trace: { text: "El potencial de membrana en un punto del axón mientras pasa un potencial de acción (tiempos ilustrativos).", facts: s => { const t = M.tAt(M.U(s, 'ap')); return [['now', `${Math.round(M.vAt(Math.min(Math.max(t, 0), M.T.span)))} mV`], ['phase', M.phaseAt(t)]]; } },
  threshold: { text: "Umbral: el voltaje al que se abren los canales de sodio dependientes de voltaje y el pico es seguro.", facts: () => [['about', mv(M.AP.thresh)]] },
  membrane: { text: "Un parche de membrana con un canal de Na⁺ dependiente de voltaje y un canal de K⁺.", facts: () => [['pump', `${M.PUMP.na} Na⁺ salen, ${M.PUMP.k} K⁺ entran, por cada ATP`]] },
  ionsAP: { text: "El Na⁺ entra durante la despolarización; el K⁺ sale durante la repolarización.", facts: s => [['now', M.phaseAt(M.tAt(M.U(s, 'ap')))]] },
  pre: { text: "El botón terminal presináptico del axón.", facts: s => [['now', M.synStep(M.U(s, 'synapse'))]] },
  post: { text: "La célula postsináptica: otra neurona, una fibra muscular o una célula glandular.", facts: () => [['response', "excitada o inhibida"]] },
  receptors: { text: "Receptores: canales iónicos activados por ligando que se abren cuando se une el neurotransmisor.", facts: () => [['specific', "cada uno se une a un neurotransmisor"]] },
  nt: { text: "Moléculas de neurotransmisor cruzando la hendidura.", facts: s => [['now', M.synStep(M.U(s, 'synapse'))]] },
  caS: { text: "Iones de calcio entrando al botón terminal: el desencadenante de la liberación.", facts: () => [['through', "canales de Ca²⁺ dependientes de voltaje"]] },
  frontal: reg('frontal'), parietal: reg('parietal'), temporal: reg('temporal'), occipital: reg('occipital'), cerebellum: reg('cerebellum'),
  thalamus: reg('thalamus'), hypothalamus: reg('hypothalamus'), midbrain: reg('midbrain'), pons: reg('pons'), medulla: reg('medulla'),
  cordB: { text: "La médula espinal sale del cráneo por el agujero magno.", facts: () => [["nervios raquídeos", `${M.NERVES.spinal} pairs`]] },
  legR: { text: "La pierna, golpeada debajo de la rótula.", facts: () => [['reflex', "rotuliano (patelar)"]] },
  quad: { text: "El cuádriceps: el golpe lo estira y él se contrae en respuesta.", facts: () => [['role', 'effector']] },
  cordR: { text: "La médula espinal en corte transversal: sustancia gris adentro, sustancia blanca afuera.", facts: () => [["reflejo rotuliano", "una sinapsis (monosináptico)"]] },
  sensory: { text: "La neurona sensitiva: su cuerpo celular está en el ganglio de la raíz dorsal, junto a la médula.", facts: () => [["entra a la médula", "por la raíz dorsal"]] },
  motor: { text: "La neurona motora: su cuerpo celular está en la sustancia gris de la médula.", facts: () => [["sale de la médula", "por la raíz ventral"]] },
  tap: { text: "El golpe estira el tendón rotuliano y el cuádriceps.", facts: () => [['stimulus', 'stretch']] },
  cnsA: { text: "Dónde empiezan las vías autónomas: el tronco encefálico y la médula sacra (parasimpático), la médula torácica y lumbar (simpático).", facts: () => [['parasympathetic', 'craniosacral'], ['sympathetic', 'thoracolumbar']] },
  heartA: { text: "El corazón, acelerado por las señales simpáticas y desacelerado por las parasimpáticas (ritmos ilustrativos).", facts: s => [['now', M.cycle(s, 'ans', 2).k ? "parasimpático: más lento" : "simpático: más rápido"]] },
  symp: { text: "Una vía simpática: fibra preganglionar corta hasta un ganglio de la cadena junto a la médula, fibra posganglionar larga hasta el corazón.", facts: () => [["la posganglionar libera", 'norepinephrine']] },
  para: { text: "Una vía parasimpática: fibra preganglionar larga en el nervio vago hasta un ganglio en el corazón, fibra posganglionar corta.", facts: () => [["ambas fibras liberan", 'acetylcholine']] },
  eyeball: { text: "El ojo en corte horizontal.", facts: () => M.EYE_PARTS.slice(0, 3) },
  retina: { text: "La retina, con el nervio óptico saliendo de ella.", facts: () => [['rods', "luz tenue, sin color"], ['cones', "color y detalle"]] },
  lens: { text: "El cristalino cambia de forma para enfocar: más redondo de cerca, más plano de lejos.", facts: s => [['now', M.focusAt(M.U(s, 'eye')) > 0.5 ? "cerca: redondeado" : "lejos: aplanado"]] },
  objectE: { text: "Un objeto que se acerca y se aleja.", facts: () => [["imagen en la retina", "invertida"]] },
  rays: { text: "Rayos de luz de la parte superior del objeto, desviados por el cristalino para juntarse en la retina, debajo del centro.", facts: () => [['image', 'inverted']] },
};
