// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const g2 = x => +x.toFixed(2);
const n = M.CHUNKS.length, B = M.BW, U = M.TU, R = M.RED, S = M.SP, D = M.DIST;
const list = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;
const arrived = M.ORDER.map(i => i + 1);
// the packet that overtakes another on the TCP/UDP page, and the one it overtakes
const passer = M.TU_ORDER.find((i, k) => M.TU_ORDER.slice(k + 1).some(j => j < i)), passed = Math.min(...M.TU_ORDER.slice(M.TU_ORDER.indexOf(passer) + 1));
const linkName = k => k.split('-').sort((a, b) => a === 'A' ? -1 : b === 'A' ? 1 : a === 'B' ? 1 : b === 'B' ? -1 : a < b ? -1 : 1).join('–');
const [fa, fb] = M.FAIL.link.split('-');
const parTable = tbl(['processors', "tiempo paralelo", 'speedup'], S.ns.map(k => [k, `${M.spTime(k)} s`, g2(M.SP_ONE / M.spTime(k))]));
const pathsTable = tbl(['path', 'hops'], M.PATHS1.map(p => [M.pathText(p), p.length - 1]));

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Sistemas de cómputo y redes", sub: "Internet, tolerancia a fallos y paralelismo",
    body: `
      <p class="lede">Un mensaje enviado por Internet no se envía completo. Se corta en paquetes, y cada paquete encuentra su propio camino.</p>
      <p>En la figura, una computadora envía “${M.MSG}” a un servidor en ${n} paquetes de ${M.CHUNK} caracteres, cada uno numerado. Los enrutadores intermedios pasan cada paquete por la ruta que esté libre, así que los paquetes se reparten por rutas distintas. Las rutas más largas tardan más: llegan en el orden ${arrived.join(', ')}.</p>
      <p>Al receptor no le hace falta que lleguen en orden. Cada paquete lleva su número, así que el receptor reordena los fragmentos y vuelve a tener el mensaje.</p>
      <p>Este capítulo es la Gran Idea 4 de AP Computer Science Principles, Sistemas de cómputo y redes: 11–15% del examen de opción múltiple. Abarca cómo los dispositivos forman redes y cómo Internet transporta datos (4.1), cómo una red sigue funcionando cuando fallan partes de ella (4.2) y cómo muchos procesadores, o muchas computadoras, resuelven un problema más rápido que una sola (4.3).</p>`,
    cam: { target: [ST.packets + 0.4, 0, 0.6], az: -6, el: 34, dist: 40 }, lit: 'pk0', look: {}, scene: 'packets',
    fig: "Un mensaje en paquetes",
  },
  {
    kicker: '4.1', title: "Dispositivos, sistemas y redes", sub: "lo que trabaja en conjunto",
    body: `
      <p class="lede">Un <b>dispositivo de cómputo</b> es un artefacto físico que puede ejecutar un programa: una computadora, una tableta, un servidor, un enrutador, un sensor inteligente.</p>
      <p>Un <b>sistema de cómputo</b> es un grupo de dispositivos de cómputo y programas que trabajan juntos con un propósito común.</p>
      <p>Una <b>red de computadoras</b> es un grupo de dispositivos de cómputo interconectados capaces de enviar o recibir datos. Una red es un <b>tipo de sistema de cómputo</b>: sus dispositivos y programas trabajan juntos para mover datos.</p>
      <p>La figura construye uno. Primero ${M.DEVICES.length} dispositivos separados, cada uno capaz de ejecutar un programa; luego enlaces entre ellos y datos que se mueven por los enlaces: una red; después el conjunto como un solo sistema con un propósito.</p>
      <p>Un enrutador también cuenta como dispositivo de cómputo. Su programa decide a dónde va después cada dato que recibe.</p>`,
    cam: { target: [ST.devices - 0.4, 0.6, -0.3], az: -6, el: 30, dist: 34 }, lit: 'devlinks', look: {}, scene: 'devices',
    fig: "Dispositivos, una red, un sistema",
  },
  {
    kicker: '4.1', title: "Rutas y enrutamiento", sub: "del emisor al receptor",
    body: `
      <p class="lede">Una <b>ruta</b> entre dos dispositivos de una red es una secuencia de dispositivos conectados directamente que empieza en el emisor y termina en el receptor.</p>
      <p>Cada par de vecinos de la secuencia debe compartir un enlace. En la figura, A → C → E → B es una ruta; A → E → B no lo es, porque A y E no están conectados directamente.</p>
      <p>Esta red pequeña tiene ${M.PATHS1.length} rutas de A a B que no pasan dos veces por ningún dispositivo. La figura envía un paquete por cada una, por turnos:</p>
      ${pathsTable}
      <p>El <b>enrutamiento</b> es el proceso de encontrar una ruta del emisor al receptor. Aquí los enrutadores podrían usar cualquiera de las ${M.PATHS1.length}; más rutas le dan más opciones a la red, lo cual importa cuando algo falla (4.2).</p>`,
    cam: { target: [ST.routing, 0.4, 0.3], az: -6, el: 36, dist: 30 }, lit: 'path1', look: {}, scene: 'routing',
    fig: "Todas las rutas de A a B",
  },
  {
    kicker: '4.1', title: "Ancho de banda", sub: "cuántos datos por segundo",
    body: `
      <p class="lede">El <b>ancho de banda</b> de una red de computadoras es la cantidad máxima de datos que se pueden enviar en un tiempo fijo. Suele medirse en <b>bits por segundo</b>.</p>
      <p>Las cantidades grandes usan prefijos: un megabit son un millón de bits, así que un enlace de ${B.wide} megabits por segundo (${B.wide} Mbps) puede transportar como máximo ${B.wide} millones de bits cada segundo.</p>
      <p>La figura envía el mismo archivo de ${B.file} megabits (hipotético) por dos enlaces, y cada mosaico es un megabit. El enlace de ${B.wide} Mbps lo envía en ${B.file} ÷ ${B.wide} = ${M.BW_WIDE} s; el de ${B.narrow} Mbps necesita ${B.file} ÷ ${B.narrow} = ${M.BW_NARROW} s.</p>
      <p>El ancho de banda es como el ancho de una tubería, no la velocidad de lo que fluye por ella. En la figura, cada mosaico tarda lo mismo, ${B.travel} s, en cruzar cualquiera de los dos enlaces; el enlace más ancho simplemente transporta ${B.wide / B.narrow} veces más a la vez.</p>`,
    cam: { target: [ST.bw + 0.3, 0.2, 0.2], az: -4, el: 36, dist: 40 }, lit: 'pipes', look: {}, scene: 'bw',
    fig: "Ancho de banda: dos enlaces, un archivo",
  },
  {
    kicker: '4.1', title: "Internet", sub: "una red de redes",
    body: `
      <p class="lede"><b>Internet</b> es una red de computadoras formada por redes interconectadas que usan protocolos de comunicación estandarizados y abiertos (no propietarios).</p>
      <p>Un <b>protocolo</b> es un conjunto de reglas acordadas que especifican el comportamiento de un sistema. Dos dispositivos que siguen los mismos protocolos pueden intercambiar datos, sin importar quién los fabricó.</p>
      <p>En la figura, una red doméstica, una red escolar y una red empresarial (hipotéticas) están unidas, mediante enrutadores, con las demás. Ninguna de ellas es Internet; juntas, enlazadas y hablando los mismos protocolos, forman parte de ella.</p>
      <p>Como los protocolos de Internet son <b>abiertos</b>, cualquiera puede construir un dispositivo que los siga, lo que permite a los usuarios conectar fácilmente más dispositivos a Internet.</p>
      <p>El <b>acceso</b> a Internet depende de poder conectar un dispositivo de cómputo a un dispositivo que ya esté conectado a Internet. El teléfono de la figura se conecta al enrutador doméstico, que ya está conectado; después puede llegar al servidor de la escuela.</p>`,
    cam: { target: [ST.internet + 0.4, 0.2, 0.6], az: -4, el: 38, dist: 40 }, lit: 'inet', look: { grow: 0 }, scene: 'internet',
    fig: "Redes unidas en Internet",
  },
  {
    kicker: '4.1', title: "Enrutamiento dinámico y escala", sub: "ninguna ruta fijada de antemano",
    body: `
      <p class="lede">El enrutamiento en Internet suele ser <b>dinámico</b>: no se especifica de antemano.</p>
      <p>Nadie planea la ruta completa de un paquete antes de que salga. Cada enrutador al que llega lo pasa hacia su destino por un enlace que funcione en ese momento; el siguiente paquete puede ir por otro camino. En la figura, la ruta se ilumina detrás del paquete mientras avanza, salto por salto: ${M.routeText2(M.ROUTE2N)}.</p>
      <p>La <b>escalabilidad</b> de un sistema es su capacidad de cambiar de tamaño y escala para atender nuevas demandas. Internet se diseñó para ser escalable.</p>
      <p>Aquí se une una red completa: un enrutador nuevo, enlazado con dos enrutadores que ya estaban, la conecta, y cada dispositivo de ella puede comunicarse con todos los demás, sin cambiar nada del resto. La red pasó de ${M.DEVICES2(M.NET2_OLD)} dispositivos a ${M.DEVICES2(M.NET2)}, y el enrutamiento simplemente encuentra rutas por la parte nueva.</p>
      <p>Los protocolos abiertos (cualquiera puede conectarse), el enrutamiento dinámico (sin un plan central de rutas) y las muchas rutas redundantes (4.2) son lo que permite que Internet siga creciendo.</p>`,
    cam: { target: [ST.internet + 1.6, 0.2, 0.6], az: -4, el: 38, dist: 46 }, lit: 'inetpk', look: { grow: 1 }, scene: 'internet',
    fig: "Se une una red nueva",
  },
  {
    kicker: '4.1', title: "Paquetes", sub: "fragmentos de datos, con metadatos",
    body: `
      <p class="lede">La información viaja por Internet como un <b>flujo de datos</b>. Los flujos de datos contienen fragmentos de datos, que se encapsulan en <b>paquetes</b>.</p>
      <p>Un paquete contiene un fragmento de datos y <b>metadatos</b>: datos sobre los datos, que sirven para enrutar el paquete entre su origen y su destino en Internet, y para reensamblar los datos al final.</p>
      <p>En la figura, “${M.MSG}” se corta en ${n} fragmentos. Cada fragmento (rojo) se envuelve con un encabezado de metadatos (azul): a dónde va el paquete, de dónde vino y su número, “paquete 3 de ${n}” para el tercero. Los enrutadores leen el destino; el receptor lee los números.</p>
      <p>Como cada paquete viaja por su cuenta, los paquetes pueden llegar al destino <b>en orden</b>, <b>desordenados</b> o <b>no llegar</b>. Los números permiten al receptor corregir el orden y darse cuenta de lo que falta.</p>`,
    cam: { target: [ST.packet + 0.2, 0.6, 0.5], az: -4, el: 22, dist: 28 }, lit: 'header', look: {}, scene: 'packet',
    fig: "Fragmentos en paquetes",
  },
  {
    kicker: '4.1', title: "IP, TCP y UDP", sub: "tres protocolos comunes",
    body: `
      <p class="lede">IP, TCP y UDP son protocolos comunes que se usan en Internet.</p>
      <p><b>IP</b> (el Protocolo de Internet) establece cómo se direccionan los dispositivos en Internet y cómo llegan los paquetes de una dirección a otra, enrutador por enrutador. No promete que lleguen, ni que lleguen en orden.</p>
      <p><b>TCP</b> (el Protocolo de Control de Transmisión) funciona sobre IP para que la entrega sea <b>confiable</b>. Numera los paquetes, el receptor confirma lo que recibe y todo paquete que se pierde se envía de nuevo; los datos se entregan completos y en orden.</p>
      <p><b>UDP</b> (el Protocolo de Datagramas de Usuario) también funciona sobre IP, pero no añade esas verificaciones: los paquetes se envían y se entregan conforme llegan. Es <b>más rápido</b>, sin garantía: el video en vivo y las llamadas suelen usarlo, porque un paquete tardío no sirve más que uno perdido.</p>
      <p>En la figura, ambos carriles pierden el paquete ${U.lost + 1}, y el paquete ${passer + 1} adelanta al paquete ${passed + 1}. UDP entrega ${U.n - 1} de ${U.n} paquetes, en el orden ${M.TU_ORDER.map(i => i + 1).join(', ')}, y termina a los ${g2(M.UDP_DONE)} s. TCP espera, el receptor informa lo que tiene, el paquete ${U.lost + 1} se reenvía y los ${U.n} se entregan en orden a los ${g2(M.TCP_DONE)} s.</p>`,
    cam: { target: [ST.tcp + 0.6, 0.2, 0.6], az: -4, el: 34, dist: 42 }, lit: 'tcp', look: {}, scene: 'tcp',
    fig: "TCP y UDP, con un paquete perdido",
  },
  {
    kicker: '4.1', title: "La Web e Internet", sub: "no son lo mismo",
    body: `
      <p class="lede">La <b>World Wide Web</b> es un sistema de páginas, programas y archivos enlazados. <b>Internet</b> es la red de redes sobre la que funciona.</p>
      <p><b>HTTP</b> (el Protocolo de Transferencia de Hipertexto) es un protocolo que usa la World Wide Web. Al hacer clic en un enlace se envía una <b>solicitud HTTP</b> de la página enlazada al servidor que la almacena; el servidor devuelve la página en una <b>respuesta HTTP</b>.</p>
      <p>La World Wide Web <b>usa</b> Internet: la solicitud y la respuesta viajan como paquetes, por enrutadores, igual que cualquier otro dato. En la figura, las páginas y el enlace entre ellas flotan sobre la red; la solicitud y la respuesta bajan a ella y la atraviesan.</p>
      <p>Así que la Web es algo que funciona sobre Internet, no es Internet misma. El correo electrónico, las videollamadas y los juegos en línea también usan Internet sin ser parte de la Web.</p>`,
    cam: { target: [ST.web + 0.2, 1.2, 0.2], az: -6, el: 22, dist: 34 }, lit: 'www', look: {}, scene: 'web',
    fig: "La Web sobre Internet",
  },
  {
    kicker: '4.2', title: "Tolerancia a fallos", sub: "seguir funcionando pese a las fallas",
    body: `
      <p class="lede">Cuando un sistema puede soportar fallas y aun así seguir funcionando, se dice que es <b>tolerante a fallos</b>. Internet se diseñó para ser tolerante a fallos, con abstracciones para el enrutamiento y la transmisión de datos.</p>
      <p>La tolerancia a fallos importa porque los elementos de los sistemas complejos fallan en momentos inesperados, a menudo en grupo: se corta un cable, un enrutador se queda sin energía, una tormenta deja sin servicio a toda una región. La tolerancia a fallos permite a los usuarios seguir usando la red.</p>
      <p>Si un dispositivo o una conexión de Internet falla, <b>los datos siguientes se enviarán por una ruta distinta</b>, si es posible. En la figura, los paquetes van ${M.pathText(M.ROUTE4)}. Luego falla el enlace ${fa}–${fb}. El paquete que iba por él se pierde; los paquetes que aún no habían llegado a él se reenvían por otra ruta desde el enrutador donde están, y todos los siguientes van ${M.pathText(M.ROUTE4F)} (azul). Cuando se repara el enlace, se vuelve a usar la primera ruta.</p>
      <p>Solo es posible porque había otra ruta. Una red con un único camino entre dos dispositivos no tiene tolerancia a fallos para ese par.</p>`,
    cam: { target: [ST.fault + 0.5, 0.2, 0.3], az: -6, el: 36, dist: 36 }, lit: 'reroute', look: {}, scene: 'fault',
    fig: "Falla un enlace; los datos cambian de ruta",
  },
  {
    kicker: '4.2', title: "Redundancia", sub: "rutas de repuesto, con un costo",
    body: `
      <p class="lede">La <b>redundancia</b> es la inclusión de componentes adicionales que se pueden usar para mitigar la falla de un sistema si otros componentes fallan.</p>
      <p>Una forma de lograr redundancia en una red es tener <b>más de una ruta</b> entre cualesquiera dos dispositivos conectados. La figura muestra dos veces los mismos seis dispositivos y hace fallar cada enlace por turnos.</p>
      <p>A la izquierda, con ${R[0].links} enlaces, hay ${R[0].paths} ruta de A a B. Cada uno de sus ${R[0].critical.length} enlaces (${list(R[0].critical.map(linkName))}, en rojo) es un <b>punto único de falla</b>: si cualquiera falla, A y B quedan aislados. Una falla de ${list(M.NETL.links.map(l => M.ekey(...l)).filter(k => !R[0].critical.includes(k)).map(linkName))} no afecta a A y B.</p>
      <p>A la derecha, con ${R[1].links} enlaces, hay ${R[1].paths} rutas, y ninguna falla individual aísla a A de B: tendrían que fallar al menos ${R[1].cut} enlaces. Para encontrar los puntos débiles de una red, quita un enlace (o dispositivo) a la vez y pregunta si los dos dispositivos aún pueden comunicarse.</p>
      <p>La redundancia suele requerir <b>recursos adicionales</b> (aquí ${R[1].links - R[0].links} enlaces más que construir y mantener), pero da el beneficio de la tolerancia a fallos. La redundancia de opciones de enrutamiento entre dos puntos aumenta la confiabilidad de Internet y le ayuda a escalar a más dispositivos y más personas.</p>`,
    cam: { target: [ST.redund, 0.4, 0.2], az: -4, el: 38, dist: 42 }, lit: 'morelinks', look: {}, scene: 'redund',
    fig: "Menos enlaces, más enlaces",
  },
  {
    kicker: '4.3', title: "Cómputo secuencial y paralelo", sub: "uno a la vez, o todos a la vez",
    body: `
      <p class="lede">El <b>cómputo secuencial</b> es un modelo computacional en el que las operaciones se realizan en orden, una a la vez. El <b>cómputo paralelo</b> divide un programa en varias operaciones secuenciales más pequeñas, algunas de las cuales se realizan simultáneamente.</p>
      <p>La eficiencia se puede comparar por el tiempo que tardan dos soluciones en realizar la misma tarea. Un trabajo hipotético: tres tareas independientes, A (${M.TASKS[0][1]} s), B (${M.TASKS[1][1]} s) y C (${M.TASKS[2][1]} s), y luego un paso que combina sus resultados (${M.COMBINE} s), que debe esperar a las tres.</p>
      <p>Una <b>solución secuencial tarda tanto como la suma de todos sus pasos</b>: ${M.TASKS.map(t => t[1]).join(' + ')} + ${M.COMBINE} = ${M.SEQ_TIME} s.</p>
      <p>Una <b>solución paralela tarda tanto como sus tareas secuenciales más la más larga de sus tareas paralelas</b>. Con tres procesadores, A, B y C se ejecutan a la vez, y luego la combinación: ${Math.max(...M.TASKS.map(t => t[1]))} + ${M.COMBINE} = ${M.PAR3} s.</p>
      <p>Así, el cómputo paralelo consta de una <b>parte paralela</b> (A, B, C) y una <b>parte secuencial</b> (la combinación). Con solo dos procesadores, el mejor plan pone A en uno y B y luego C en el otro: max(${M.TASKS[0][1]}, ${M.TASKS[1][1]} + ${M.TASKS[2][1]}) + ${M.COMBINE} = ${M.PAR2} s.</p>`,
    cam: { target: [ST.par + 0.2, 1.4, 0], az: -4, el: 6, dist: 26 }, lit: 'parrows', look: {}, scene: 'par',
    fig: "El mismo trabajo, secuencial y paralelo",
  },
  {
    kicker: '4.3', title: "Aceleración", sub: "y por qué se estabiliza",
    body: `
      <p class="lede">La <b>aceleración</b> (speedup) de una solución paralela es el tiempo que tardó en completarse la tarea de forma secuencial dividido entre el tiempo que tardó en paralelo.</p>
      <p>Para el trabajo de la página anterior: ${M.SEQ_TIME} ÷ ${M.PAR3} = ${g2(M.speedup(M.SEQ_TIME, M.PAR3))} con tres procesadores, y ${M.SEQ_TIME} ÷ ${M.PAR2} = ${g2(M.speedup(M.SEQ_TIME, M.PAR2))} con dos.</p>
      <p>Las soluciones que usan cómputo paralelo pueden escalar con más eficacia que las secuenciales: más procesadores, menos tiempo. Pero la figura muestra el límite. Un trabajo hipotético tiene ${S.tasks} tareas iguales de ${S.each} s entre ${S.before} s de preparación y ${S.after} s de combinación que no se pueden dividir:</p>
      ${parTable}
      <p>Al aumentar el uso del cómputo paralelo en una solución, la eficiencia de la solución sigue <b>limitada por la parte secuencial</b>. Incluso con procesadores sin fin, este trabajo tarda al menos ${S.seq} s, así que su aceleración se mantiene por debajo de ${M.SP_ONE} ÷ ${S.seq} = ${M.SP_CAP}. Llega un punto en que añadir partes paralelas ya no aumenta de forma significativa la eficiencia.</p>`,
    cam: { target: [ST.speed - 0.3, 0.4, 0], az: -4, el: 6, dist: 40 }, lit: 'spcurve', look: {}, scene: 'speed',
    fig: "La aceleración se estabiliza",
  },
  {
    kicker: '4.3', title: "Cómputo distribuido", sub: "muchas computadoras, un problema",
    body: `
      <p class="lede">El <b>cómputo distribuido</b> es un modelo computacional en el que se usan varios dispositivos para ejecutar un programa.</p>
      <p>Mientras que el cómputo paralelo reparte el trabajo entre procesadores, el cómputo distribuido lo reparte entre computadoras completas conectadas por una red, cada una con sus propios procesadores y almacenamiento.</p>
      <p>Eso permite resolver problemas que <b>no podrían resolverse en una sola computadora</b>, ya sea por el tiempo de procesamiento o por las necesidades de almacenamiento: los datos demasiado grandes para una máquina se pueden dividir entre muchas.</p>
      <p>También permite resolver problemas mucho más grandes <b>más rápido</b> de lo que podría una sola computadora. En la figura (hipotética), un trabajo que tarda ${D.hours} horas en una computadora se divide en ${D.parts} partes. Cada computadora trabaja en su parte durante ${D.each} horas, todas al mismo tiempo; combinar los resultados toma ${D.combine} hora más: ${D.total} horas, una aceleración de ${g2(D.one / D.total)}.</p>
      <p>Se aplica la misma regla que en el cómputo paralelo: el tiempo es el paso secuencial (aquí, combinar los resultados) más la más larga de las partes que se hacen a la vez.</p>`,
    cam: { target: [ST.dist - 0.2, 0.8, 0.8], az: -4, el: 32, dist: 36 }, lit: 'workers', look: {}, scene: 'dist',
    fig: "Un trabajo repartido entre ocho computadoras",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  net0: { text: "Una red: un emisor, un receptor y enrutadores, unidos por enlaces. Hay muchas rutas entre el emisor y el receptor.", facts: () => [['devices', Object.keys(M.NET0.at).length], ['links', M.NET0.links.length]] },
  pk0: { text: `El mensaje “${M.MSG}”, en ${n} paquetes numerados. Cada uno toma su propia ruta; las rutas más largas llegan más tarde.`, facts: s => { const t = at(s, 'packets'); return [['sent', `${M.SENT.filter(x => x <= t).length} of ${n}`], ['arrived', `${M.ARRIVE.filter(x => x <= t).length} of ${n}`], ["orden de llegada", arrived.join(', ')]]; } },
  tray: { text: "El receptor guarda los paquetes en el orden en que llegan y luego usa sus números para poner los fragmentos en orden.", facts: s => [['message', at(s, 'packets') > M.T_SORT + 1.2 ? `“${M.MSG}”` : "aún sin orden"]] },
  devs: { text: "Dispositivos de cómputo: artefactos físicos que pueden ejecutar un programa. Los ejemplos del CED: computadoras, tabletas, servidores, enrutadores y sensores inteligentes.", facts: () => M.DEVICES.map(([, nm], i) => [`${i + 1}`, nm]) },
  devlinks: { text: "Una red de computadoras: dispositivos de cómputo interconectados capaces de enviar o recibir datos.", facts: () => [['devices', M.DEVICES.length], ['links', M.DEV_LINKS.length]] },
  devsys: { text: "Un sistema de cómputo: dispositivos y programas que trabajan juntos con un propósito común. Una red es un tipo de sistema de cómputo.", facts: () => [["una red es", "un sistema de cómputo"]] },
  net1: { text: "Seis dispositivos y siete enlaces. Una ruta solo puede pasar entre dispositivos que comparten un enlace.", facts: () => [["rutas de A a B", M.PATHS1.length], ["menos saltos", M.PATHS1[0].length - 1]] },
  path1: { text: "Una ruta: una secuencia de dispositivos conectados directamente, del emisor al receptor. Enrutar es encontrar una.", facts: s => { const r = M.routingAt(at(s, 'routing')); return [['path', `${r.k + 1} of ${M.PATHS1.length}`], ['devices', M.pathText(r.p)], ['hops', r.p.length - 1]]; } },
  pipes: { text: "Dos enlaces de distinto ancho de banda: la mayor cantidad de datos que cada uno puede transportar en un segundo.", facts: () => [["enlace ancho", `${B.wide} Mbps`], ["enlace angosto", `${B.narrow} Mbps`]] },
  bits: { text: `El mismo archivo de ${B.file} megabits en cada enlace, un mosaico por megabit (hipotético).`, facts: s => { const t = at(s, 'bw'); return [[`a ${B.wide} Mbps`, `${M.received(B.wide, t)} de ${B.file} Mb`], [`a ${B.narrow} Mbps`, `${M.received(B.narrow, t)} de ${B.file} Mb`]]; } },
  inet: { text: "Redes locales unidas por enrutadores en una sola red de redes, todas con los mismos protocolos abiertos.", facts: () => [["redes unidas", M.LOCAL.length - 1], ["el teléfono", "se conecta por el enrutador doméstico"]] },
  inetpk: { text: "Un paquete que cruza de una red a otra. Nadie fijó su ruta de antemano: cada enrutador lo pasa al siguiente.", facts: () => [["a la escuela", M.routeText2(M.ROUTE2)], ["a la red nueva", M.routeText2(M.ROUTE2N)]] },
  stream: { text: `El flujo de datos: “${M.MSG}”, cortado en fragmentos de ${M.CHUNK} caracteres.`, facts: () => [['chunks', n]] },
  header: { text: "Los metadatos que envuelven cada fragmento: el destino y el origen, para el enrutamiento, y el número del paquete, para reensamblar.", facts: s => { const p = M.packetAt(at(s, 'packet')); return [["paquetes creados", `${Math.min(p.k, n)} of ${n}`], ["el encabezado contiene", "para, de, número"]]; } },
  lanes: { text: `Cada carril es un emisor, enrutadores y un receptor. En el camino se pierde el paquete ${U.lost + 1} y el paquete ${passer + 1} adelanta al paquete ${passed + 1}.`, facts: () => [['packets', U.n], ['lost', `packet ${U.lost + 1}`]] },
  tcp: { text: "TCP: el receptor informa lo que llegó, el paquete faltante se reenvía y los datos se entregan completos y en orden.", facts: () => [['delivered', `los ${U.n}, en orden`], ["terminado a los", `${g2(M.TCP_DONE)} s`]] },
  udp: { text: "UDP: los paquetes se entregan conforme llegan. No se reenvía nada, así que es más rápido pero puede perder datos.", facts: () => [['delivered', `${U.n - 1} de ${U.n}: ${M.TU_ORDER.map(i => i + 1).join(', ')}`], ["terminado a los", `${g2(M.UDP_DONE)} s`]] },
  webnet: { text: "Internet: dispositivos y enrutadores, unidos. Todo lo que envía la Web viaja por ella en paquetes.", facts: () => [["ruta de la solicitud", M.pathText(M.REQ)]] },
  www: { text: "La World Wide Web: un sistema de páginas, programas y archivos enlazados, almacenados en servidores y a los que se llega por Internet.", facts: () => [['pages', 2], ['links', 1]] },
  http: { text: "HTTP, un protocolo de la Web: la solicitud de una página del navegador y la respuesta del servidor con ella.", facts: s => { const w = M.webAt(at(s, 'web')); return [['now', w.page2 > 0.5 ? "página 2 mostrada" : w.res > 0 ? "respuesta en camino" : w.req > 0 ? "solicitud en camino" : "página 1 mostrada"]]; } },
  net4: { text: "Siete dispositivos con más de una ruta de A a B: redundancia.", facts: () => [["rutas de A a B", M.paths(M.NET4, 'A', 'B').length], ['links', M.NET4.links.length]] },
  broken: { text: `Enlace ${fa}–${fb}: falla durante el ciclo y luego se repara.`, facts: s => [['state', M.failed(at(s, 'fault')) ? 'failed' : 'working']] },
  reroute: { text: "Rojo: la ruta en uso. Azul: la ruta que toman los datos una vez que falló el enlace. Un paquete que iba por el enlace cuando falló se pierde.", facts: s => [["ruta actual", M.pathText(M.failed(at(s, 'fault')) ? M.ROUTE4F : M.ROUTE4)]] },
  fewlinks: { text: "Menos enlaces: más barato, pero una sola ruta y varios enlaces cuya falla, por sí sola, aísla a A de B (rojo).", facts: () => [['links', R[0].links], ["rutas de A a B", R[0].paths], ["puntos únicos de falla", list(R[0].critical.map(linkName))]] },
  morelinks: { text: "Más enlaces: más costo, más rutas, y ninguna falla individual desconecta a A y B.", facts: () => [['links', R[1].links], ["rutas de A a B", R[1].paths], ["menor número de fallas para aislar a A de B", R[1].cut]] },
  cutmark: { text: "El enlace que falla ahora. ¿Sigue habiendo una ruta de A a B?", facts: s => { const r = M.redundAt(at(s, 'redund')); return [['network', r.side ? "más enlaces" : "menos enlaces"], ["enlace fallido", linkName(r.link)], ["A a B", M.connected(r.side ? M.NETR : M.NETL, 'A', 'B', [r.link]) ? "sigue conectado" : "aislado"]]; } },
  seqrow: { text: "Secuencial: todos los pasos en orden en un procesador. Su tiempo es la suma de los pasos.", facts: () => [['time', `${M.SEQ_TIME} s`]] },
  parrows: { text: "Paralelo: A, B y C a la vez en tres procesadores, y luego el paso secuencial de combinación. Su tiempo es el de la tarea paralela más larga más la parte secuencial.", facts: () => [['time', `${M.PAR3} s`], ['speedup', g2(M.speedup(M.SEQ_TIME, M.PAR3))]] },
  gantt: { text: `${S.tasks} tareas de ${S.each} s repartidas entre los procesadores, entre los pasos secuenciales.`, facts: s => { const k = M.spAt(at(s, 'speed')).n; return [['processors', k], ['time', `${M.spTime(k)} s`]]; } },
  spcurve: { text: `Aceleración para cada número de procesadores. Sube y luego se estabiliza por debajo de ${M.SP_CAP}: la parte secuencial de ${S.seq} s nunca se reduce.`, facts: s => { const k = M.spAt(at(s, 'speed')).n; return [['processors', k], ['speedup', g2(M.SP_ONE / M.spTime(k))], ['limit', M.SP_CAP]]; } },
  workers: { text: "Ocho computadoras en una red, cada una ejecutando parte del programa sobre parte de los datos al mismo tiempo.", facts: () => [['computers', D.parts], ["horas cada una", D.each]] },
  coord: { text: "El coordinador divide el trabajo, envía las partes y combina los resultados: la parte secuencial.", facts: () => [['combining', `${D.combine} h`]] },
  job: { text: `Un trabajo demasiado lento para una computadora: ${D.hours} horas (hipotético). Dividido en partes entre ocho, toma ${D.total} horas.`, facts: () => [["una computadora", `${D.one} h`], ['distributed', `${D.total} h`], ['speedup', g2(D.one / D.total)]] },
};
