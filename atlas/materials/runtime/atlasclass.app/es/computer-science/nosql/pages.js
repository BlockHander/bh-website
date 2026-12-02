// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { esc } from '../cs.js';

const code = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const n0 = M.N0, pc = v => `${Math.round(v * 100)}%`, f2 = v => v.toFixed(2);
const S = M.SCALE, D = M.DOCS, K = M.KV, G = M.G, C = M.COL, P = M.SP, W = M.WH, T = M.ETL, Cu = M.CUBE, Mi = M.MINE, Sh = M.SHARD, Cp = M.CAP;

export const PAGES = [
  {
    kicker: "Capítulo 12 · IB Computer Science HL", title: "Más allá de las bases de datos relacionales", sub: "NoSQL, almacenes de datos y datos distribuidos",
    body: `
      <p class="lede">Las tablas relacionales sirven para la mayoría de los datos. Pero un servicio web con cien millones de usuarios, una red social o diez años de ventas por analizar pueden necesitar datos guardados en otras formas, en muchas máquinas a la vez.</p>
      <p>La figura muestra un cliente guardado de cuatro maneras: como un valor bajo una clave, como un documento anidado, en columnas agrupadas en familias y como un nodo de un grafo. Cada forma hace rápidas algunas preguntas y lentas otras.</p>
      <p>Este capítulo corresponde a IB Computer Science A3.4 (HL): bases de datos alternativas, almacenes de datos y el análisis que permiten (OLAP, ETL, minería de datos), y bases de datos distribuidas y sus compromisos. Todos los conjuntos de datos son hipotéticos.</p>`,
    cam: { target: [ST.title, -0.3, 0], az: -8, el: 6, dist: 35 }, lit: 't1', look: {}, scene: 'title',
    fig: "Un cliente, cuatro formas",
  },
  {
    kicker: "A3.4 · IB Computer Science HL", title: "Los límites de las bases de datos relacionales", sub: "escalar hacia arriba y escalar hacia afuera",
    body: `
      <p class="lede">Un SGBD relacional se diseñó para funcionar en un solo servidor y mantener todas las transacciones ACID. A escala muy grande, ese diseño choca con tres límites.</p>
      <p><b>Escalabilidad.</b> En la figura, la demanda se duplica de ${n0(S.demand[0])} a ${n0(S.demand.at(-1))} solicitudes por segundo. <b>Escalar hacia arriba</b> (escalamiento vertical) compra un servidor más grande, pero hasta el mayor tiene un techo, aquí ${n0(S.big)}: con ${n0(S.demand.at(-1))} rechaza ${n0(S.dropped.at(-1))} por segundo. <b>Escalar hacia afuera</b> (escalamiento horizontal) agrega servidores comunes de ${n0(S.node)} cada uno, ${S.out.join(', ')} de ellos conforme crece la demanda, sin techo pero con más máquinas que coordinar.</p>
      <p><b>Uniones entre máquinas.</b> Cuando las tablas se reparten entre muchos servidores, una unión debe reunir filas por la red, y mantener transacciones ACID entre servidores es lento.</p>
      <p><b>Un esquema fijo.</b> Cada fila de una tabla tiene los mismos campos; cambiar la estructura de una tabla enorme es una operación mayor. Los datos que varían de un registro a otro, o que llegan en formas nuevas, encajan mal.</p>
      <p>Las bases de datos <b>NoSQL</b> (“no solo SQL”) relajan algunos de estos límites: esquema flexible o sin esquema, datos guardados juntos para no necesitar uniones y diseños hechos para escalar hacia afuera. La mayoría renuncia a algo de consistencia o de capacidad de consulta para lograrlo.</p>`,
    cam: { target: [ST.scale, 0.3, 0], az: -8, el: 6, dist: 29 }, lit: 'scaleout', look: {}, scene: 'scale',
    fig: "Un servidor grande, o muchos",
  },
  {
    kicker: "A3.4 · IB Computer Science HL", title: "Bases de datos de documentos", sub: "registros anidados que se describen a sí mismos",
    body: `
      <p class="lede">Una <b>base de datos de documentos</b> (como MongoDB) guarda cada registro como un <b>documento</b>, normalmente JSON: campos y valores, que pueden anidar listas y otros documentos. Los documentos se agrupan en colecciones, y dos documentos de una misma colección no tienen por qué tener los mismos campos.</p>
      ${code(D.json)}
      <p>Los pedidos de Ana están <b>incrustados</b> en su documento, así que leer a un cliente con todos sus pedidos es una sola búsqueda, no una unión. En la figura, Ben tiene un teléfono y ningún correo ni pedidos; Cai tiene un campo <code>vip</code> que nadie más tiene (${D.fields.join(', ')} campos de primer nivel). La consulta <code>find({ "orders.items": "ink" })</code> llega al interior de las listas anidadas y encuentra ${D.filter(d => d.orders.some(o => o.items.includes('ink'))).length} clientes.</p>
      <p>En Python un documento es un diccionario, <code>doc["orders"][0]["total"]</code> es ${D[0].orders[0].total}; en Java, un <code>Map&lt;String, Object&gt;</code> o una clase por cada tipo de documento.</p>
      <p>Sirve para: catálogos de productos, contenido, perfiles de usuario, datos cuya forma varía. Costos: datos duplicados entre documentos (el nombre de un producto copiado en cada pedido), y las consultas que relacionan muchos documentos son más difíciles que las uniones de SQL.</p>`,
    cam: { target: [ST.doc - 0.4, 0.0, 0], az: -8, el: 6, dist: 30 }, lit: 'nested', look: {}, scene: 'doc',
    fig: "Documentos con pedidos anidados",
  },
  {
    kicker: "A3.4 · IB Computer Science HL", title: "Almacenes clave–valor", sub: "una clave, un valor, que se encuentra al instante",
    body: `
      <p class="lede">Un <b>almacén clave–valor</b> (como Redis o DynamoDB) es el modelo NoSQL más simple: un diccionario enorme. Cada valor se guarda bajo una clave única, y las únicas operaciones son <code>PUT(key, value)</code>, <code>GET(key)</code> y <code>DELETE(key)</code>. El almacén no mira dentro de los valores.</p>
      <p>La búsqueda es rápida porque una <b>función hash</b> convierte la clave directamente en una ubicación. En la figura el hash es la suma de los códigos de los caracteres de la clave, y la cubeta es esa suma mod ${K.buckets}:</p>
      <table class="data"><tr><th>clave</th><th>hash</th><th>cubeta</th></tr>${K.keys.map((k, i) => `<tr><td>${k}</td><td>${K.h[i]}</td><td>${K.b[i]}</td></tr>`).join('')}</table>
      <p>Así, <code>GET ${K.keys[3]}</code> va directo a la cubeta ${K.b[3]}, sin buscar en las demás: en promedio un número constante de pasos, sin importar cuántas claves haya. Dos claves pueden caer en la misma cubeta (una <b>colisión</b>, aquí ${K.keys.filter((_, i) => K.b[i] === 2).join(' and ')}), y entonces la cubeta guarda ambas.</p>
      <p>En Python esto es un <code>dict</code> (<code>store["cart:17"] = ["pen", "ink"]</code>); en Java, un <code>HashMap&lt;String, String&gt;</code>. Sirve para: sesiones, cachés, carritos de compras, configuraciones. No puede: buscar por nada que no sea la clave (“todos los carritos que contienen tinta”).</p>`,
    cam: { target: [ST.kv - 0.6, 0.3, 0], az: -8, el: 6, dist: 30 }, lit: 'hashfn', look: {}, scene: 'kv',
    fig: "Claves convertidas en hash y repartidas en cubetas",
  },
  {
    kicker: "A3.4 · IB Computer Science HL", title: "Bases de datos de grafos", sub: "las relaciones como datos de primera clase",
    body: `
      <p class="lede">Una <b>base de datos de grafos</b> (como Neo4j) guarda <b>nodos</b> (cosas, con propiedades) y <b>aristas</b> (relaciones, que también pueden tener propiedades). Cada nodo guarda referencias directas a sus vecinos, así que seguir una relación es un paso, no una búsqueda.</p>
      <p>La figura encuentra a los amigos de los amigos de Ana: ${G.h1.length} personas a un salto (${G.h1.join(', ')}) y luego ${G.h2.length} a dos saltos (${G.h2.join(', ')}), recorriendo las aristas hacia afuera: una búsqueda en anchura.</p>
      ${code(["def friends_of_friends(graph, start):", "    hop1 = set(graph[start])", "    hop2 = set()", "    for f in hop1:", "        hop2 |= set(graph[f])", "    return hop2 - hop1 - {start}"])}
      <p>En una base de datos relacional la misma pregunta une una tabla Friendships consigo misma, una vez por salto; para “a seis saltos o menos” entre millones de personas eso es lento, mientras que un recorrido del grafo solo toca los nodos a los que llega.</p>
      <p>Sirve para: redes sociales, recomendaciones (“las personas que compraron esto…”), redes de fraude, planeación de rutas, grafos de conocimiento. Costos: es menos adecuada para totales sobre todos los registros y es más difícil de repartir entre servidores, porque las aristas cruzan de uno a otro.</p>`,
    cam: { target: [ST.graph + 0.2, 0.4, 0], az: -8, el: 6, dist: 27 }, lit: 'gedges', look: {}, scene: 'graph',
    fig: "Amigos de amigos",
  },
  {
    kicker: "A3.4 · IB Computer Science HL", title: "Almacenes de familias de columnas", sub: "guardar los datos por columna",
    body: `
      <p class="lede">Una base de datos de <b>familias de columnas</b> (columnas anchas) (como Cassandra o HBase) agrupa las columnas en familias que se guardan juntas, y deja que cada fila tenga su propio conjunto de columnas, millones si hace falta. Una idea relacionada, el <b>almacenamiento columnar</b>, guarda juntos en disco los valores de cada columna en lugar de los de cada fila.</p>
      <p>La tabla de la figura tiene ${n0(C.rows)} filas de ${C.cols} columnas, ${C.bytes} bytes cada una: ${C.mb(C.table)} MB. Para calcular <code>AVG(price)</code>, un <b>almacén por filas</b> debe leer cada fila completa para llegar al precio que contiene, los ${C.mb(C.table)} MB. Un <b>almacén por columnas</b> lee solo la columna del precio, ${C.mb(C.one)} MB, ${C.ratio} veces menos, y los valores de un mismo tipo, uno al lado del otro, también se comprimen bien.</p>
      <p>El costo va en sentido contrario: escribir o leer un registro completo toca el archivo de cada columna. Por eso los almacenes por filas sirven para las transacciones (insertar un pedido, leer un cliente) y los almacenes por columnas sirven para el análisis (sumar un campo en millones de filas).</p>
      <p>Los almacenes de columnas anchas están hechos para escalar hacia afuera entre muchos servidores y soportar tasas de escritura muy altas: lecturas de sensores, registros de eventos, mensajería.</p>`,
    cam: { target: [ST.column, 0.4, 0], az: -8, el: 6, dist: 25 }, lit: 'cread', look: {}, scene: 'column',
    fig: "Se leen filas, o una columna",
  },
  {
    kicker: "A3.4 · IB Computer Science HL", title: "Bases de datos espaciales, en memoria y en la nube", sub: "dónde y cómo viven los datos",
    body: `
      <p class="lede">Algunas bases de datos se definen menos por su modelo de datos que por aquello para lo que fueron hechas.</p>
      <p>Una <b>base de datos espacial</b> (como PostGIS) guarda puntos, líneas y áreas, y responde preguntas sobre lugares: “¿qué hay a menos de ${P.r} km de mí?”, “¿qué zona de reparto contiene esta dirección?”. Un <b>índice espacial</b> evita medir la distancia a todo. En la figura un índice de cuadrícula divide el mapa en ${P.grid * P.grid} celdas; solo las ${P.cells.length} celdas que cubre el círculo de búsqueda pueden contener una respuesta, así que se revisan ${P.checked} de los ${P.n} lugares y se encuentran ${P.hits}. (Los sistemas reales usan estructuras más finas, como los árboles R.)</p>
      <p>Una <b>base de datos en memoria</b> (como Redis) guarda sus datos en la RAM y no en disco. Leer la memoria principal es aproximadamente mil veces más rápido que leer incluso una unidad de estado sólido, así que sirve para cachés, tablas de posiciones y subastas en tiempo real. La RAM es volátil y costosa, por lo que estos sistemas también escriben registros o instantáneas en disco para sobrevivir a un corte de luz.</p>
      <p>Una <b>base de datos en la nube</b> la opera un proveedor y se renta como servicio: sin hardware que comprar, con capacidad que crece según la demanda, y con copias de seguridad y replicación a cargo del proveedor. A cambio: costos continuos, dependencia del proveedor y de la red, y datos guardados bajo el control de otra organización, posiblemente en la jurisdicción de otro país.</p>`,
    cam: { target: [ST.spatial + 0.6, 0.2, 0], az: -8, el: 6, dist: 27 }, lit: 'spindex', look: {}, scene: 'spatial',
    fig: "Una búsqueda por radio en un índice de cuadrícula",
  },
  {
    kicker: "A3.4 · IB Computer Science HL", title: "Almacenes de datos (data warehouses)", sub: "el historial, reunido para el análisis",
    body: `
      <p class="lede">Las bases de datos que hacen funcionar un negocio día a día son bases de datos <b>operativas</b>, hechas para el <b>procesamiento de transacciones en línea</b> (OLTP): muchas lecturas y escrituras pequeñas de datos actuales. Un <b>almacén de datos</b> es un depósito aparte hecho para el análisis: pocos usuarios, consultas enormes de solo lectura sobre años de historia.</p>
      <table class="data"><tr><th></th><th>base de datos operativa</th><th>almacén de datos</th></tr>
        <tr><td>propósito</td><td>operar el negocio ahora</td><td>analizarlo a lo largo del tiempo</td></tr>
        <tr><td>datos</td><td>actuales, actualizados en su lugar</td><td>históricos, se agregan al final</td></tr>
        <tr><td>consultas</td><td>muchas, pequeñas, de lectura y escritura</td><td>pocas, grandes, de solo lectura</td></tr>
        <tr><td>diseño</td><td>normalizado</td><td>a menudo desnormalizado para leer rápido</td></tr></table>
      <p>Los datos de un almacén están <b>orientados a temas</b> (organizados en torno a ventas, clientes, productos), son <b>integrados</b> (de muchas fuentes a un solo formato coherente), <b>variantes en el tiempo</b> (cada registro ligado a una fecha, para poder seguir las tendencias) y <b>no volátiles</b> (se cargan y luego no se modifican).</p>
      <p>En la figura tres sistemas cargan cada noche: ${W.src.map(([n, r]) => `${n.toLowerCase()} ${n0(r)}`).join(', ')} filas, ${n0(W.night)} por noche. Después de ${W.nights} noches el almacén tiene ${n0(W.total)} filas, y las consultas de un analista nunca ralentizaron los sistemas operativos.</p>`,
    cam: { target: [ST.warehouse - 0.8, -0.2, 0], az: -8, el: 6, dist: 32 }, lit: 'whstore', look: {}, scene: 'warehouse',
    fig: "Cargas nocturnas a un almacén de datos",
  },
  {
    kicker: "A3.4 · IB Computer Science HL", title: "Extraer, transformar, cargar", sub: "llevar los datos al almacén",
    body: `
      <p class="lede">El <b>ETL</b> es la manera en que los datos llegan a un almacén. <b>Extraer</b> copia los registros de los sistemas de origen; <b>transformar</b> los limpia y los convierte al formato único del almacén; <b>cargar</b> los escribe en él.</p>
      <p>Los ${T.src.length} registros de la figura vienen de tres sistemas que no coinciden:</p>
      <table class="data"><tr><th>origen</th><th>fecha</th><th>monto</th><th>cliente</th></tr>${T.src.map(r => `<tr><td>${r.from}</td><td>${r.date}</td><td>${r.amount || '(blank)'}</td><td>${r.email}</td></tr>`).join('')}</table>
      <p>Las reglas de transformación: la tienda de la UE escribe día/mes, la de EE. UU. mes/día, así que ambas pasan a fechas ISO (<code>${T.out[0].date}</code>); los euros se convierten en dólares a $${T.rate} hipotéticos por euro (€20.00 → $${f2(T.out[0].usd)}); los correos se pasan a minúsculas para que “ANA@…” y “ana@…” sean un solo cliente; un registro sin monto se rechaza para revisarlo, no se adivina.</p>
      <p>Se cargan ${T.loaded.length} registros, $${f2(T.total)} en total, de ${T.customers} clientes; ${T.rejected} se rechaza. Sin la transformación, el almacén contaría ${new Set(T.src.map(r => r.email)).size} clientes y leería 11/03 y 03/11 como días distintos.</p>
      <p>Algunos sistemas cargan primero y transforman dentro del almacén (ELT). De cualquier modo, el paso de transformación es donde se gana o se pierde la calidad de los datos.</p>`,
    cam: { target: [ST.etl + 1.0, 0.3, 0], az: -8, el: 6, dist: 35 }, lit: 'etlrows', look: {}, scene: 'etl',
    fig: "Registros limpiados al entrar",
  },
  {
    kicker: "A3.4 · IB Computer Science HL", title: "OLAP", sub: "cortar y consolidar un cubo de datos",
    body: `
      <p class="lede">El <b>procesamiento analítico en línea</b> (OLAP) permite a los analistas explorar los datos del almacén a lo largo de varias <b>dimensiones</b> a la vez. Los datos se imaginan como un <b>cubo</b>: aquí, las ventas por producto (${Cu.prod.join(', ')}), región (${Cu.reg.join(', ')}) y trimestre: ${Cu.cells} celdas, ${Cu.total} unidades en total.</p>
      <ul><li><b>Rebanar (slice)</b>: fijar una dimensión. El T2 solo es una tabla de ${Cu.prod.length} × ${Cu.reg.length}, ${Cu.sliceTotal} unidades:</li></ul>
      <table class="data"><tr><th>T2</th>${Cu.reg.map(r => `<th>${r}</th>`).join('')}</tr>${Cu.prod.map((p, i) => `<tr><td>${p}</td>${Cu.sliceT[i].map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}</table>
      <ul><li><b>Dados (dice)</b>: elegir un subcubo, como plumas y blocs en el Norte en T1–T2.</li>
        <li><b>Resumir (roll up)</b>: eliminar una dimensión sumándola. Sumar regiones y trimestres da el año de cada producto: ${Cu.prod.map((p, i) => `${p} ${Cu.byProdYear[i]}`).join(', ')}. Sumar hasta los trimestres: ${Cu.qtr.map((q, i) => `${q} ${Cu.byQtr[i]}`).join(', ')}.</li>
        <li><b>Detallar (drill down)</b>: lo contrario, del año a los trimestres, o de un trimestre a los meses.</li>
        <li><b>Pivotar (pivot)</b>: intercambiar qué dimensiones son filas y cuáles columnas.</li></ul>
      <p>El OLAP responde preguntas que la gente ya sabe hacer. La minería de datos, a continuación, busca patrones que nadie preguntó.</p>`,
    cam: { target: [ST.olap + 1.0, 0.4, 0], az: -26, el: 16, dist: 26 }, lit: 'cubeop', look: {}, scene: 'olap',
    fig: "Un cubo de ventas, cortado y consolidado",
  },
  {
    kicker: "A3.4 · IB Computer Science HL", title: "Minería de datos", sub: "encontrar patrones que nadie buscaba",
    body: `
      <p class="lede">La <b>minería de datos</b> busca automáticamente patrones útiles en grandes conjuntos de datos. Sus tareas principales:</p>
      <ul><li><b>Clasificación</b>: asignar registros a categorías conocidas (fraudulento o no), aprendidas de ejemplos pasados.</li>
        <li><b>Agrupamiento</b>: agrupar registros parecidos sin categorías dadas (segmentos de clientes).</li>
        <li><b>Reglas de asociación</b>: elementos o eventos que ocurren juntos.</li>
        <li><b>Detección de anomalías</b>: registros distintos de los demás (una transacción de tarjeta inusual).</li>
        <li><b>Regresión y pronóstico</b>: predecir un número, como las ventas del próximo mes.</li></ul>
      <p>La figura explora ${Mi.n} canastas en busca de la regla <b>${Mi.a} → ${Mi.b}</b>. Dos medidas la juzgan:</p>
      <p><b>Soporte</b> = canastas con ambos ÷ todas las canastas = ${Mi.both} ÷ ${Mi.n} = ${Mi.support}: qué tan común es el patrón.<br><b>Confianza</b> = canastas con ambos ÷ canastas con ${Mi.a} = ${Mi.both} ÷ ${Mi.nA} = ${Mi.conf}: con qué frecuencia se cumple la regla cuando aplica.</p>
      <p>La mantequilla está en ${Mi.nB} de ${Mi.n} canastas de todos modos, ${Mi.nB / Mi.n}, así que la regla aumenta su probabilidad de ${Mi.nB / Mi.n} a ${Mi.conf} (un <b>lift</b> de ${Mi.lift}). Una tienda podría colocarlos juntos en el anaquel u ofrecer uno con el otro. Los patrones encontrados son correlaciones, no causas, y explorar datos personales plantea las cuestiones de privacidad de A4.4.</p>`,
    cam: { target: [ST.mining + 0.4, 0.0, 0], az: -8, el: 6, dist: 28 }, lit: 'rule', look: {}, scene: 'mining',
    fig: "Una regla de asociación en las canastas",
  },
  {
    kicker: "A3.4 · IB Computer Science HL", title: "Bases de datos distribuidas", sub: "una base de datos en muchas máquinas",
    body: `
      <p class="lede">Una <b>base de datos distribuida</b> guarda una base de datos lógica en varios servidores, a menudo en varios lugares, y se la presenta a los usuarios como una sola.</p>
      <p>La <b>partición</b> (sharding) divide los datos: aquí la clave de la fila mod ${Sh.nodes} elige un servidor, así que cada uno de los ${Sh.nodes} servidores guarda ${Sh.per} de las ${Sh.rows} filas y atiende un tercio del trabajo. La <b>replicación</b> guarda copias: cada fragmento se copia también en el servidor siguiente, así que cada fila está en ${Sh.rf} servidores y cada servidor guarda ${Sh.held} filas. Cuando falla el servidor 2, cada fila sigue estando en un servidor que funciona.</p>
      <p>Beneficios: la capacidad y la velocidad crecen al agregar servidores; no hay un único punto de falla; los datos pueden estar cerca de sus usuarios (menor latencia) o en un país exigido. Costos: más complejas de diseñar y operar; las consultas y transacciones que abarcan varios servidores son más lentas; y mantener las réplicas sincronizadas es el difícil problema de la página siguiente.</p>
      <p>Las mismas ideas permiten operar una base de datos relacional en varios servidores; la mayoría de los sistemas NoSQL se diseñan en torno a ellas desde el principio.</p>`,
    cam: { target: [ST.shard, 0.2, 0], az: -8, el: 6, dist: 33 }, lit: 'replicas', look: {}, scene: 'shard',
    fig: "Filas fragmentadas y replicadas",
  },
  {
    kicker: "A3.4 · IB Computer Science HL", title: "¿Consistencia o disponibilidad?", sub: "el compromiso del teorema CAP",
    body: `
      <p class="lede">Las réplicas se copian cada escritura entre sí por la red. Si la red se <b>particiona</b>, de modo que las réplicas no pueden comunicarse, una escritura que llega a una no puede llegar a las demás, y el sistema debe elegir.</p>
      <p>Las dos réplicas de la figura guardan x = ${Cp.x0}. El enlace falla y un cliente escribe x = ${Cp.x1} en A.</p>
      <ul><li><b>Primero la consistencia (CP)</b>: A rechaza la escritura (o B rechaza las lecturas) hasta que vuelva el enlace. Cada respuesta dada está actualizada, pero algunas solicitudes no reciben respuesta.</li>
        <li><b>Primero la disponibilidad (AP)</b>: A acepta la escritura, y B sigue respondiendo las lecturas con x = ${Cp.x0}, ahora desactualizado. Cuando vuelve el enlace, B se pone al día: <b>consistencia eventual</b>.</li></ul>
      <p>El <b>teorema CAP</b> lo establece con precisión: cuando ocurre una partición de red, un sistema distribuido no puede garantizar a la vez la consistencia (cada lectura ve la última escritura) y la disponibilidad (cada solicitud recibe una respuesta). Las particiones no se pueden descartar en una red real, así que la elección es a qué renunciar <i>durante</i> una; cuando la red está sana, un sistema puede ofrecer ambas.</p>
      <p>El saldo de un banco debe ser CP: es mejor rechazar que dejar que el dinero se gaste dos veces. El conteo de “me gusta” de una red social puede ser AP: estar desactualizado un momento es inofensivo. Muchos sistemas NoSQL eligen la disponibilidad y ofrecen <b>BASE</b> (básicamente disponible, estado flexible, consistencia eventual) en lugar de ACID.</p>`,
    cam: { target: [ST.cap, 0.6, 0], az: -8, el: 6, dist: 28 }, lit: 'link', look: {}, scene: 'cap',
    fig: "Una partición, dos opciones",
  },
];

export const PLATES = {
  t0: { text: "Un almacén clave–valor: un valor que se encuentra por su clave, nada más.", facts: () => [['lookup', "solo por clave"]] },
  t1: { text: "Un almacén de documentos: un registro autodescriptivo que puede anidar listas y subdocumentos.", facts: () => [['schema', 'flexible']] },
  t2: { text: "Un almacén de familias de columnas: columnas agrupadas y guardadas juntas; las filas pueden diferir en sus columnas.", facts: () => [['strength', "tablas enormes y dispersas"]] },
  t3: { text: "Un almacén de grafos: nodos y las aristas que los unen.", facts: () => [['strength', "seguir relaciones"]] },
  scaleup: { text: "Escalamiento vertical: un servidor más potente. Simple, pero tiene un techo.", facts: s => { const k = M.scaleAt(M.U(s, 'scale')).k; return [['demand', n0(S.demand[k])], ['served', n0(S.up[k])], ["vuelta hacia otro lado", n0(S.dropped[k])]]; } },
  scaleout: { text: "Escalamiento horizontal: más servidores comunes que se reparten la carga.", facts: s => { const k = M.scaleAt(M.U(s, 'scale')).k; return [['demand', n0(S.demand[k])], ['servers', S.out[k]], ['capacity', n0(S.out[k] * S.node)]]; } },
  docs: { text: "Una colección de documentos. Cada uno lleva sus propios nombres de campo, así que los documentos pueden diferir.", facts: () => D.map((d, i) => [d._id, `${D.fields[i]} fields`]) },
  nested: { text: "Los pedidos de Ana viven dentro de su documento: una lectura devuelve al cliente y todos sus pedidos.", facts: () => D[0].orders.map(o => [o.id, `$${o.total.toFixed(2)}`]) },
  buckets: { text: "Espacios de almacenamiento. El hash de una clave decide su cubeta, así que la búsqueda va directo allí.", facts: () => Array.from({ length: K.buckets }, (_, b) => [`bucket ${b}`, K.keys.filter((_, i) => K.b[i] === b).join(', ') || 'empty']) },
  hashfn: { text: "El hash convierte una clave en un número; módulo el número de cubetas, una ubicación.", facts: s => { const i = Math.min(K.keys.length - 1, Math.floor(M.kvAt(M.U(s, 'kv')).k)); return [['key', K.keys[i]], ['hash', K.h[i]], ['bucket', K.b[i]]]; } },
  kvpairs: { text: "Cada clave guardada con su valor. El valor es opaco: el almacén no puede buscar dentro de él.", facts: () => K.keys.slice(0, 3).map((k, i) => [k, K.vals[i]]) },
  gnodes: { text: "Personas como nodos. Rojo: a un salto de Ana; azul: a dos saltos.", facts: () => [["1 salto", G.h1.join(', ')], ["2 saltos", G.h2.join(', ')]] },
  gedges: { text: "Cada arista se guarda como un enlace directo, así que seguirla no necesita búsqueda ni unión.", facts: () => [['edges', G.edges.length]] },
  cgrid: { text: "Parte de la tabla. Cada bloque es un valor.", facts: () => [['rows', n0(C.rows)], ['columns', C.cols], ['size', `${C.mb(C.table)} MB`]] },
  cread: { text: "Lo que la consulta lee del disco para calcular AVG(price).", facts: s => { const h = M.colAt(M.U(s, 'column')).h; return [['layout', h ? "por columna" : "por fila"], ['read', `${h ? C.mb(C.one) : C.mb(C.table)} MB`]]; } },
  sppoints: { text: "Lugares guardados con sus coordenadas.", facts: () => [['places', P.n]] },
  spindex: { text: "El índice de cuadrícula: el mapa en celdas. Solo se buscan las celdas que toca el círculo.", facts: () => [['cells', P.grid * P.grid], ['searched', P.cells.length], ["lugares revisados", `${P.checked} of ${P.n}`]] },
  spring: { text: "La consulta: cada lugar dentro del radio del usuario.", facts: () => [['radius', `${P.r} km`], ['found', P.hits]] },
  whsrc: { text: "Sistemas operativos: hacen funcionar el negocio y solo guardan datos actuales.", facts: () => W.src.map(([n, r]) => [n, `${n0(r)} rows/day`]) },
  whstore: { text: "El almacén: los datos de cada noche se agregan como una capa con fecha, sin editarse nunca.", facts: s => { const a = M.whAt(M.U(s, 'warehouse')), n = Math.min(5, a.night + (a.w > 0.6 ? 1 : 0)); return [["noches cargadas", n], ['rows', n0(n * W.night)]]; } },
  etlstage: { text: "Extraer copia de los orígenes; transformar limpia y convierte; cargar escribe en el almacén.", facts: () => [['sources', 3]] },
  etlrows: { text: "Los registros, antes y después de la transformación.", facts: () => [['loaded', T.loaded.length], ['rejected', T.rejected], ['total', `$${f2(T.total)}`]] },
  cube: { text: "Ventas como un cubo: cada bloque pequeño es un producto, una región y un trimestre.", facts: () => [['cells', Cu.cells], ["unidades totales", Cu.total]] },
  cubeop: { text: "Una rebanada fija una dimensión; un resumen elimina una dimensión sumándola.", facts: s => { const k = M.olapAt(M.U(s, 'olap')).k; return k === 1 ? [['slice', 'Q2'], ['total', Cu.sliceTotal]] : Cu.prod.map((p, i) => [p, Cu.byProdYear[i]]); } },
  baskets: { text: "Canastas de compras: las transacciones que se exploran.", facts: () => [['baskets', Mi.n]] },
  rule: { text: `Si una canasta tiene ${Mi.a}, tiende a tener ${Mi.b}.`, facts: () => [['support', Mi.support], ['confidence', Mi.conf], ['lift', Mi.lift]] },
  nodes: { text: "Servidores que juntos guardan una base de datos.", facts: () => [['servers', Sh.nodes], ["filas cada una", Sh.held]] },
  rows: { text: `Copias primarias: la clave de la fila mod ${Sh.nodes} elige el servidor.`, facts: () => [0, 1, 2].map(n => [`server ${n + 1}`, Sh.home.map((h, i) => h === n ? i + 1 : 0).filter(Boolean).join(', ')]) },
  replicas: { text: "Copias en el servidor siguiente, para que una falla no pierda nada.", facts: () => [["copias por fila", Sh.rf]] },
  replicaA: { text: "La réplica que recibe la escritura.", facts: s => [['x', M.capAt(M.U(s, 'cap')).a]] },
  replicaB: { text: "La réplica que atiende una lectura.", facts: s => [['x', M.capAt(M.U(s, 'cap')).b]] },
  link: { text: "Las réplicas se copian cada escritura por este enlace. Una partición lo corta.", facts: s => [['link', M.capAt(M.U(s, 'cap')).cut > 0.5 ? 'cut' : 'up'], ['choice', M.capAt(M.U(s, 'cap')).h ? 'availability' : 'consistency']] },
  write: { text: `Un cliente fija x = ${Cp.x1} en la réplica A; otro lee x en B.`, facts: () => [['write', `x = ${Cp.x1}`]] },
};
