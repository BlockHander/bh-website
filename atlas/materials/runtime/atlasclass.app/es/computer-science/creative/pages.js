// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program, value and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { esc } from '../cs.js';

const num = v => v === null || v === undefined ? '' : (v < 0 ? '−' : '') + Math.abs(v);
// a listing on the page: the reference sheet's pseudocode, with chosen lines in red or blue
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const list = xs => xs.length < 3 ? xs.join(' and ') : `${xs.slice(0, -1).join(', ')} and ${xs.at(-1)}`;
const T = M.TICKET;
const avgTable = `<table class="data"><tr><th>entradas</th><th>total después del ciclo</th><th>mostrado</th></tr>${M.AVG_SETS.map((s, j) => `<tr><td>${s.map(num).join(', ')}</td><td>${num(M.avgTrace(s).at(-1).total)}</td><td>${num(M.AVG_OUT[j])}</td></tr>`).join('')}</table>`;
const testTable = `<table class="data"><tr><th>age (entrada)</th><th>esperado</th><th>real</th><th></th></tr>${M.TEST_ROWS.map(r => `<tr><td>${r.age}</td><td>$${r.want}</td><td>$${r.got}</td><td>${r.ok ? 'pass' : "<b>falla</b>"}</td></tr>`).join('')}</table>`;
// the hand trace of findMax as written: one row per element
const maxRows = M.MAX_TR[0].filter(s => s.line === M.MAX_DEBUG);
const traceTable = `<table class="data"><tr><th>num</th><th>¿num &gt; max?</th><th>max después</th><th>DISPLAY muestra</th></tr>${maxRows.map((s, j) => `<tr><td>${num(s.num)}</td><td>${M.MAX_IN[j] > (j ? maxRows[j - 1].max : 0) ? 'true' : 'false'}</td><td>${num(s.max)}</td><td>${num(s.out.at(-1))}</td></tr>`).join('')}</table>`;
const [L0, L1, L2] = M.LANE_TR;

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Desarrollo creativo", sub: "colaboración, diseño y depuración",
    body: `
      <p class="lede">Los programas no se escriben de una sola vez. Se investigan, se diseñan, se construyen en borrador, se prueban y se revisan, vuelta tras vuelta, hasta que hacen lo que sus usuarios necesitan.</p>
      <p>La figura ejecuta un proceso de desarrollo común: <b>${list(M.PHASES)}</b>. La esfera roja es el trabajo en curso; en cada estación puede mandar al equipo de regreso a una fase anterior. Cada vuelta deja el programa (azul) más completo: versión ${M.LAPS} después de ${M.LAPS} vueltas.</p>
      <p>Un proceso puede ser ordenado e intencional, siguiendo fases de un plan, o exploratorio, probando ideas y quedándose con lo que funciona. Hay muchos procesos; estas cuatro fases son comunes a la mayoría.</p>
      <p>Este capítulo es la Gran Idea 1 de AP Computer Science Principles, <b>Desarrollo creativo</b>: ${M.EXAM.weight} del examen de opción múltiple. Abarca el trabajo en equipo (1.1), qué hace un programa y con qué entradas y salidas (1.2), cómo se diseñan, construyen y documentan los programas (1.3), y cómo se encuentran y corrigen los errores (1.4). También es el trabajo de la <b>tarea de desempeño Create</b>, la última página del capítulo.</p>`,
    cam: { target: [ST.loop - 2.2, 0.1, 0], az: -6, el: 6, dist: 33 }, lit: 'artifact', look: {}, scene: 'loop',
    fig: "El proceso de desarrollo, vuelta por vuelta",
  },
  {
    kicker: '1.1', title: "Innovaciones computacionales", sub: "y las perspectivas que las mejoran",
    body: `
      <p class="lede">Una <b>innovación computacional</b> incluye un programa como parte integral de su función.</p>
      <p>Puede ser <b>física</b>, como un auto autónomo; <b>software de cómputo no físico</b>, como un programa de edición de imágenes; o un <b>concepto de cómputo no físico</b>, como el comercio electrónico.</p>
      <p>Las innovaciones se mejoran mediante la <b>colaboración</b>. La colaboración eficaz produce una innovación que refleja la diversidad de talentos y perspectivas de las personas que la diseñaron, y las <b>perspectivas diversas ayudan a evitar el sesgo</b>: un equipo cuyos miembros comparten todos una misma experiencia tenderá a construir para esa experiencia.</p>
      <p>La figura es un equipo hipotético que enumera los casos que su aplicación debe manejar. ${M.PEOPLE[0].name} por sí solo piensa en ${M.ALONE} de los ${M.CASES}. Tres desarrolladores juntos piensan en ${M.TEAM}. El resto viene de <b>consultar a los usuarios</b>: ${M.ALL} de ${M.CASES}.</p>
      <p>Por eso importan la consulta y la comunicación con los usuarios. La información reunida de usuarios potenciales ayuda a los desarrolladores a entender el propósito del programa desde perspectivas diversas, y a construir un programa que las incorpore por completo.</p>`,
    cam: { target: [ST.persp - 0.4, -0.3, 0], az: -8, el: 6, dist: 32 }, lit: 'cases', look: {}, scene: 'persp',
    fig: "Perspectivas, sumadas",
  },
  {
    kicker: '1.1', title: "Trabajar en equipo", sub: "programación en parejas, herramientas en línea, habilidades interpersonales",
    body: `
      <p class="lede">Los grupos desarrollan innovaciones con modelos comunes de colaboración. Uno es la <b>programación en parejas</b>.</p>
      <p>Dos programadores comparten una computadora. El <b>conductor</b> (rojo) escribe el código; el <b>navegante</b> (azul) revisa cada línea conforme se escribe, detecta errores y piensa a futuro. A la mitad de la figura intercambian: el papel va con el teclado, no con la persona. El programa que están escribiendo es el de la página siguiente.</p>
      <p>Las <b>herramientas en línea</b> apoyan la colaboración al permitir que los programadores compartan ideas y documentos y se den retroalimentación sobre ellos, trabajen o no en el mismo lugar.</p>
      <p>Los equipos eficaces practican <b>habilidades interpersonales</b>, entre ellas:</p>
      <ul><li><b>comunicación</b>: decir con claridad lo que haces y por qué, y escuchar;</li>
      <li><b>construcción de consenso</b>: llegar a una decisión que todo el equipo pueda respaldar;</li>
      <li><b>resolución de conflictos</b>: resolver los desacuerdos sobre el trabajo sin dañar al equipo;</li>
      <li><b>negociación</b>: intercambiar lo que quieren distintos miembros para llegar a un acuerdo.</li></ul>`,
    cam: { target: [ST.pair, 0.0, 0], az: -10, el: 8, dist: 30 }, lit: 'pair', look: {}, scene: 'pair',
    fig: "Conductor y navegante",
  },
  {
    kicker: '1.2', title: "Programas y segmentos de código", sub: "qué hace un programa, y cómo",
    body: `
      <p class="lede">Un <b>programa</b> es una colección de instrucciones de programa que realiza una tarea específica cuando la ejecuta una computadora. Un programa suele llamarse <b>software</b>.</p>
      ${pre(M.AVG)}
      <p>Un <b>segmento de código</b> es una colección de instrucciones de programa que forma parte de un programa: aquí, el ciclo de las líneas ${M.AVG_SEG[0] + 1}–${M.AVG_SEG[1] + 1} (azul en la figura).</p>
      <p>Un programa puede describirse <b>en términos generales</b>, por lo que hace: “muestra el promedio de tres números que escribe el usuario”. O <b>con más detalle</b>, por lo que hace y cómo lo hacen sus instrucciones: “asigna 0 a <code>total</code>; tres veces, lee un número en <code>n</code> y lo suma a <code>total</code>; luego muestra <code>total / 3</code>”.</p>
      <p>Un programa debe <b>funcionar con una variedad de entradas</b> y situaciones. La figura lo ejecuta dos veces:</p>
      ${avgTable}
      <p>Su <b>comportamiento</b> es cómo funciona durante la ejecución, y suele describirse por cómo interactúa con él un usuario: el usuario escribe tres números, y aparece un número.</p>
      <p>Toda innovación tiene un <b>propósito</b>: resolver un problema, o seguir un interés mediante la expresión creativa. Los desarrolladores que entienden el propósito pueden desarrollar mejor el programa.</p>`,
    cam: { target: [ST.prog - 0.6, 0.1, 0], az: -6, el: 5, dist: 33 }, lit: 'segment', look: {}, scene: 'prog',
    fig: "Un programa, ejecutado con dos conjuntos de entradas",
  },
  {
    kicker: '1.2', title: "Entradas y salidas", sub: "datos que entran, datos que salen, en muchas formas",
    body: `
      <p class="lede">Las <b>entradas de un programa</b> son datos enviados a una computadora para que un programa los procese. Las <b>salidas de un programa</b> son cualesquiera datos que un programa envía a un dispositivo.</p>
      <p>Ambas vienen en una variedad de formas: <b>táctil</b> (un toque, una vibración), <b>audio</b> (una palabra hablada, un sonido), <b>visual</b> (una imagen de cámara, la pantalla) o <b>texto</b>. La figura envía por turnos una entrada de cada forma a un programa, y una salida de cada forma fuera de él.</p>
      <p>La entrada puede venir de un <b>usuario</b> o de <b>otros programas</b>; la salida de texto de la parte inferior derecha va a otro programa, para el cual es una entrada.</p>
      <p>Las entradas normalmente afectan la salida que produce un programa. Y la salida normalmente se basa en la entrada del programa <b>o en su estado previo</b>: los valores que tiene almacenados. Este programa lleva un conteo (azul) de las entradas que ha recibido, así que el mismo toque en la pantalla puede producir una salida distinta la segunda vez.</p>
      <p>En el programa del promedio de la última página, las tres llamadas a <code>INPUT()</code> eran sus entradas, y <code>DISPLAY</code> envió su salida a la pantalla.</p>`,
    cam: { target: [ST.io, 0, 0], az: -6, el: 5, dist: 36 }, lit: 'data', look: {}, scene: 'io',
    fig: "Entradas que entran, salidas que salen",
  },
  {
    kicker: '1.2', title: "Eventos", sub: "instrucciones que se ejecutan al activarse",
    body: `
      <p class="lede">Un <b>evento</b> está asociado con una acción y proporciona datos de entrada a un programa.</p>
      <p>Los eventos se generan cuando se presiona una tecla, se hace clic con el mouse, se inicia un programa, o sucede cualquier otra acción definida que afecte el flujo de ejecución.</p>
      <p>En la <b>programación dirigida por eventos</b>, las instrucciones del programa se ejecutan cuando se activan, en lugar de seguir el flujo secuencial de control. Nada se ejecuta línea tras línea desde arriba: cada evento ejecuta el procedimiento que lo maneja, y el programa espera el siguiente.</p>
      ${pre(M.EV_LINES)}
      <p>La hoja de referencia del examen no tiene sintaxis de eventos, así que aquí cada manejador es un procedimiento y un entorno hipotético lo llama cuando ocurre su evento. En la figura el programa se inicia, se hace clic en el botón tres veces, se presiona una tecla y se hace clic en el botón una vez más. Los valores mostrados son ${M.EV_TRACE.at(-1).out.join(', ')}.</p>
      <p><code>count</code> pertenece a todo el programa, así que la salida de cada clic depende de los eventos anteriores.</p>`,
    cam: { target: [ST.events - 0.2, 0.3, 0], az: -6, el: 5, dist: 34 }, lit: 'event', look: {}, scene: 'events',
    fig: "Eventos y sus manejadores",
  },
  {
    kicker: '1.3', title: "Procesos de desarrollo", sub: "iterativo e incremental",
    body: `
      <p class="lede">Un proceso de desarrollo puede ser ordenado e intencional, o de naturaleza exploratoria. Hay muchos; la mayoría usa fases de <b>investigar y reflexionar</b>, <b>diseñar</b>, <b>crear prototipos</b> y <b>probar</b>.</p>
      <p>Un proceso <b>iterativo</b> requiere refinamiento y revisión a partir de retroalimentación, pruebas o reflexión a lo largo de todo el proceso. Esto puede requerir volver a fases anteriores. En la fila de abajo todo el programa existe desde la primera pasada, en borrador; cada ronda de retroalimentación (rojo) lo manda de regreso, y cada parte sale más completa.</p>
      <p>Un proceso <b>incremental</b> divide el problema en piezas más pequeñas y se asegura de que cada pieza funcione antes de agregarla al todo. En la fila de arriba se construye y se prueba una pieza a la vez, y se une al todo solo cuando pasa su prueba.</p>
      <p>Los dos no son opuestos. La mayoría de los equipos hacen ambos: construyen pieza por pieza, y revisan cada pieza, y el todo, conforme llega la retroalimentación.</p>`,
    cam: { target: [ST.process - 0.2, 0, 0], az: -6, el: 5, dist: 34 }, lit: 'incremental', look: {}, scene: 'process',
    fig: "Incremental e iterativo",
  },
  {
    kicker: '1.3', title: "Investigación y diseño", sub: "requisitos, especificación, storyboard, módulos",
    body: `
      <p class="lede">El diseño de un programa empieza con la <b>investigación</b>, para determinar sus <b>requisitos</b>.</p>
      <p>La investigación identifica las restricciones del programa, y las preocupaciones e intereses de las personas que lo usarán. Puede hacerse mediante ${list(M.INVESTIGATE.map(s => `<b>${s}</b>`))}.</p>
      <p>Los <b>requisitos del programa</b> describen cómo funciona un programa, y pueden incluir una descripción de las interacciones con el usuario que debe ofrecer. La <b>especificación</b> de un programa define sus requisitos. Para una aplicación hipotética que reserva salas de estudio de una biblioteca: ${M.REQS.map((r, j) => `(${j + 1}) ${r.toLowerCase().replace(/\.$/, '')}`).join('; ')}.</p>
      <p>La <b>fase de diseño</b> plantea cómo cumplir la especificación. Puede incluir:</p>
      <ul>${M.DESIGN.map(d => `<li>${d}</li>`).join('')}</ul>
      <p>La figura dibuja dos de ellos: un <b>storyboard</b> de la interfaz, una pantalla por paso, con el toque del usuario llevándolo de una pantalla a otra; y el programa organizado en <b>módulos</b>, uno por requisito.</p>`,
    cam: { target: [ST.design - 1.1, 0.4, 0], az: -6, el: 5, dist: 36 }, lit: 'storyboard', look: {}, scene: 'design',
    fig: "De la investigación al diseño",
  },
  {
    kicker: '1.3', title: "Documentación", sub: "y reconocimiento del código de otros",
    body: `
      <p class="lede">La <b>documentación del programa</b> es una descripción escrita de la función de un segmento de código, evento, procedimiento o programa, y de cómo se desarrolló.</p>
      <p>Los <b>comentarios</b> son una forma de documentación escrita dentro del programa para que la lean las personas; no afectan cómo se ejecuta el programa. No todos los entornos de programación admiten comentarios, y la hoja de referencia del examen no tiene ninguno, así que en la figura la documentación de cada procedimiento está a su lado.</p>
      ${pre(M.DOC_LINES, { b: [M.DOC_ACK[0], M.DOC_ACK[0] + 1, M.DOC_ACK[0] + 2, M.DOC_ACK[0] + 3] })}
      <p><code>average([${M.DOC_EX.join(', ')}])</code> devuelve ${M.average(M.DOC_EX)}. La documentación se escribe <b>durante todo el desarrollo</b>: la tarjeta de <code>average</code> crece con su código. Ayuda a desarrollar y mantener programas correctos, solo o en equipo, porque el siguiente lector (muchas veces el mismo autor, más adelante) puede ver para qué sirve cada parte.</p>
      <p>Es importante <b>reconocer</b> cualquier segmento de código desarrollado en colaboración o por otra fuente. El reconocimiento puede estar en la documentación del programa, y debe incluir el <b>origen o el nombre del autor original</b>. En la figura, <code>isEven</code> (azul) viene de otra fuente, y su tarjeta lo dice.</p>`,
    cam: { target: [ST.docs - 0.6, 0.6, 0], az: -6, el: 5, dist: 34 }, lit: 'docs', look: {}, scene: 'docs',
    fig: "Documentación y un reconocimiento",
  },
  {
    kicker: '1.4', title: "Errores de sintaxis, en tiempo de ejecución y lógicos", sub: "cuándo se manifiesta cada uno",
    body: `
      <p class="lede">Tres programas, cada uno pensado para mostrar todas las calificaciones de <code>[${M.SCORES.join(', ')}]</code>; cada uno tiene un error.</p>
      <p>Un <b>error de sintaxis</b> es un error en el programa donde no se siguen las reglas del lenguaje de programación. En el primer programa, a la línea ${M.LANES[0].bad + 1} le falta el paréntesis de cierre. El programa no se ejecuta en absoluto: no corre ninguna línea y no se muestra nada.</p>
      <p>Un <b>error en tiempo de ejecución</b> es un error que ocurre durante la ejecución de un programa; cada lenguaje de programación define sus propios errores en tiempo de ejecución. El segundo programa suma 1 a <code>i</code> antes de mostrar, así que muestra ${L1.out.join(' and ')} y luego pide <code>scores[${M.SCORES.length + 1}]</code>. En la hoja de referencia, un índice menor que 1 o mayor que la longitud de la lista es un error, y el programa termina.</p>
      <p>Un <b>error lógico</b> es un error en el algoritmo o programa que hace que se comporte de forma incorrecta o inesperada. El tercer programa repite una vez de menos. Nada lo detiene: corrió hasta el final, pero mostró ${L2.out.length} de ${M.SCORES.length} calificaciones. Solo comparar su salida con la salida esperada revela el error.</p>
      ${pre(M.LANES[2].lines, { r: [M.LANES[2].bad] })}
      <p>Corregida, la línea 3 es <code>REPEAT LENGTH(scores) TIMES</code>.</p>`,
    cam: { target: [ST.errors - 0.3, 0.2, 0], az: -4, el: 4, dist: 40 }, lit: 'runtime', look: {}, scene: 'errors',
    fig: "Tres tipos de error",
  },
  {
    kicker: '1.4', title: "Errores de desbordamiento", sub: "un número fuera del rango",
    body: `
      <p class="lede">Un <b>error de desbordamiento</b> ocurre cuando una computadora intenta manejar un número que está fuera del rango de valores definido.</p>
      <p>Muchos lenguajes de programación almacenan los enteros en un número fijo de bits, lo cual limita el rango de valores. Supón un lenguaje hipotético que almacena números enteros en ${M.BITS} bits: el mayor que puede guardar es ${M.bits(M.BIG)}, que es ${M.BIG}.</p>
      <p>La figura cuenta hacia arriba desde ${M.OV_FROM}. Cada paso invierte los bits que cambian. En ${M.BIG}, sumar 1 necesita un quinto bit (${M.BIG + 1} es ${(M.BIG + 1).toString(2)}), y el almacenamiento solo tiene ${M.BITS}: un desbordamiento. Lo que pasa después depende del lenguaje: algunos se detienen con un error, otros conservan los bits que caben y siguen con un valor incorrecto (aquí, 0).</p>
      <p>Los lenguajes reales usan más bits, así que sus límites son mucho mayores, pero de todos modos son límites. El lenguaje de la hoja de referencia del examen es distinto: ahí, el tamaño de un entero solo está limitado por la memoria de la computadora.</p>`,
    cam: { target: [ST.overflow - 1.0, 0.2, 0], az: -10, el: 8, dist: 24 }, lit: 'overflow', look: {}, scene: 'overflow',
    fig: "Un almacenamiento de 4 bits se desborda",
  },
  {
    kicker: '1.4', title: "Pruebas", sub: "entradas definidas, salidas esperadas",
    body: `
      <p class="lede">Las <b>pruebas</b> usan entradas definidas para asegurar que un algoritmo o programa produzca los resultados esperados. Los programadores usan los resultados para corregirlo.</p>
      <p>El <b>requisito</b> de un teatro hipotético: a menores de ${T.child} años, o de ${T.senior} años en adelante, el boleto cuesta $${T.low}; todos los demás pagan $${T.full}. El requisito es lo que le dice a quien prueba qué entradas probar y qué esperar de cada una.</p>
      ${pre(M.PRICE_LINES, { r: [M.PRICE_BAD] })}
      <p>Las buenas entradas de prueba muestran los <b>distintos resultados esperados</b> y se ubican <b>en los extremos o justo más allá de ellos</b> (el mínimo y el máximo) de los datos de entrada, donde se concentran los errores: aquí ${T.child - 1} y ${T.child} a cada lado de un límite, ${T.senior - 1} y ${T.senior} a cada lado del otro, y la edad más pequeña, 0.</p>
      ${testTable}
      <p>La prueba con ${M.FAILS.join(', ')} falla: el código dice <code>age ≥ ${T.senior - 1}</code> donde el requisito quiere decir <code>age ≥ ${T.senior}</code>, un error lógico. Una prueba con una edad típica como 40 nunca lo habría encontrado.</p>`,
    cam: { target: [ST.testing - 0.6, 0.3, 0], az: -5, el: 5, dist: 34 }, lit: 'tests', look: {}, scene: 'testing',
    fig: "Casos de prueba para price(age)",
  },
  {
    kicker: '1.4', title: "Cómo encontrar y corregir errores", sub: "rastreo, visualización, depuración, impresión de resultados",
    body: `
      <p class="lede">Formas eficaces de encontrar y corregir errores: <b>casos de prueba</b>, <b>rastreo a mano</b>, <b>visualizaciones</b>, <b>depuradores</b> y <b>agregar instrucciones de salida adicionales</b>.</p>
      <p><code>findMax</code> debe devolver el número más grande de una lista. Al probarla con <code>[${M.MAX_IN.join(', ')}]</code> devuelve ${num(M.MAX_RET[0])}, no ${num(M.MAX_WANT)}. Para ver por qué, el programador agrega <code>DISPLAY(max)</code> dentro del ciclo (en azul): una instrucción de salida adicional.</p>
      ${pre(M.MAX_LINES, { r: [M.MAX_BAD], b: [M.MAX_DEBUG] })}
      <p>El <b>rastreo a mano</b>, una fila por elemento:</p>
      ${traceTable}
      <p><code>max</code> nunca cambia: ningún elemento es mayor que 0. Un <b>depurador</b> muestra lo mismo al pausar el programa y mostrar sus variables (las celdas de la figura, una <b>visualización</b> de su estado). El error está en la línea ${M.MAX_BAD + 1}: <code>max</code> empieza en 0, que es mayor que todos los elementos de una lista con puros números negativos.</p>
      <p>La corrección es <code>${esc(M.MAX_FIX.trim())}</code>: empezar desde un elemento de la lista. Al ejecutarlo de nuevo, la salida adicional muestra ${M.MAX_TR[1].at(-1).out.map(num).join(', ')} y devuelve ${num(M.MAX_RET[1])}. Después se quita el <code>DISPLAY</code> adicional.</p>`,
    cam: { target: [ST.debug - 1.4, 0.4, 0], az: -5, el: 5, dist: 35 }, lit: 'maxout', look: {}, scene: 'debug',
    fig: "Depuración de findMax",
  },
  {
    kicker: '1.1–1.4', title: "La tarea de desempeño Create", sub: "tu propio programa y preguntas sobre él",
    body: `
      <p class="lede">La <b>tarea de desempeño Create</b> es este capítulo puesto en práctica: un programa de tu elección, desarrollado con el proceso, la documentación y las pruebas de 1.1–1.4.</p>
      <p>Entregas tres cosas en el <b>AP Digital Portfolio</b>: el <b>código de tu programa</b>, un <b>video</b> de su ejecución y una <b>Referencia Personalizada del Proyecto (PPR)</b>. Tienes al menos ${M.EXAM.ptHours} horas de clase para hacerla. Tu programa debe incluir ciertos elementos, como listas y procedimientos.</p>
      <p>El día del examen viene la <b>respuesta escrita</b>: ${M.EXAM.wrMin} minutos, ${M.EXAM.wrQs} preguntas sobre el código de tu propia PPR, que puedes ver mientras respondes.</p>
      <ul>${M.WR.map(w => `<li>${w.replace(/^(WR [^:]+):/, '<b>$1</b>:')}</li>`).join('')}</ul>
      <p>La tarea y la respuesta escrita juntas valen ${M.EXAM.ptShare} de la calificación AP; el examen de opción múltiple (${M.EXAM.mcq} preguntas en ${M.EXAM.mcqMin} minutos) vale el otro ${M.EXAM.mcqShare}.</p>
      <p>Por eso las preguntas de este capítulo regresan sobre tu propio programa: cuál es su propósito y función, cuáles son sus entradas y salidas, qué probaste y con qué entradas, y qué error encontraste y corregiste.</p>`,
    cam: { target: [ST.create - 0.2, 0.2, 0], az: -6, el: 5, dist: 34 }, lit: 'written', look: {}, scene: 'create',
    fig: "Se entrega y luego se responde",
  },
];

const lp = s => M.loopAt(M.U(s, 'loop'));
const pg = s => M.progAt(M.U(s, 'prog'));
const ev = s => M.eventsAt(M.U(s, 'events'));
const ov = s => M.overflowAt(M.U(s, 'overflow'));
const dbg = s => M.debugAt(M.U(s, 'debug'));
export const PLATES = {
  phases: { text: `Un proceso de desarrollo común: ${list(M.PHASES)}. Cualquier fase puede regresar el trabajo a una anterior.`, facts: s => [["fase actual", lp(s).fade > 0.5 ? '—' : M.PHASES[lp(s).phase]], ['lap', `${lp(s).lap + 1} of ${M.LAPS}`]] },
  work: { text: "El trabajo en curso, pasando de fase en fase. La retroalimentación de las pruebas y la reflexión lo hace dar otra vuelta.", facts: s => [['phase', M.PHASES[lp(s).phase]]] },
  artifact: { text: "El programa, más completo después de cada vuelta: primero un prototipo burdo, refinado con lo que encuentran las pruebas y la reflexión.", facts: s => [["versiones creadas", `${Math.floor(lp(s).built + 0.001)} of ${M.LAPS}`]] },
  cases: { text: `${M.CASES} necesidades y situaciones que debe manejar una app hipotética (en azul cuando alguien ya las pensó).`, facts: () => [["un desarrollador", `${M.ALONE} of ${M.CASES}`], ["tres desarrolladores", `${M.TEAM} of ${M.CASES}`], ["con usuarios consultados", `${M.ALL} of ${M.CASES}`]] },
  team: { text: "Tres desarrolladores con experiencia distinta, y los usuarios a quienes consultaron. Cada uno agrega casos que los demás pasaron por alto: las perspectivas diversas ayudan a evitar el sesgo.", facts: () => M.PEOPLE.map(p => [p.name, `${p.sees.length} cases`]) },
  desk: { text: "Una computadora, un teclado, compartidos por la pareja.", facts: s => [["líneas escritas", `${M.pairAt(M.U(s, 'pair')).lines} of ${M.PAIR_LINES.length}`]] },
  pair: { text: "Programación en parejas: el conductor escribe, el navegante revisa cada línea y piensa en lo que sigue. Intercambian roles con regularidad.", facts: s => [["conduce ahora", M.pairAt(M.U(s, 'pair')).swap < 0.5 ? 'A' : 'B']] },
  program: { text: "Un programa: instrucciones que realizan una tarea específica al ejecutarse. Este muestra el promedio de tres números que escribe el usuario.", facts: () => [['statements', `${M.AVG.length} lines`]] },
  segment: { text: "Un segmento de código: instrucciones que forman parte de un programa. Este es el ciclo que lee tres entradas y lleva un total acumulado.", facts: () => [['lines', `${M.AVG_SEG[0] + 1}–${M.AVG_SEG[1] + 1}`]] },
  vars: { text: "Las variables mientras corre el programa: total, la suma acumulada, y n, la entrada recién leída.", facts: s => { const g = pg(s), t = g.k >= 0 ? g.tr[g.k] : null; return [['total', t ? num(t.total) : '—'], ['n', t && t.n !== null ? num(t.n) : '—']]; } },
  avgio: { text: "Sus entradas, escritas por el usuario y leídas con INPUT(); su salida, mostrada en la pantalla.", facts: s => { const g = pg(s); return [['inputs', M.AVG_SETS[g.run].map(num).join(', ')], ['output', num(M.AVG_OUT[g.run])]]; } },
  ioprog: { text: "Un programa que recibe entradas y envía salidas. Lleva la cuenta de las entradas recibidas: su salida depende de ese estado almacenado, no solo de la entrada.", facts: s => [['count', `${M.ioAt(M.U(s, 'io')).count}`]] },
  inputs: { text: "Las entradas, en sus formas: táctil, de audio, visual y de texto. La entrada puede venir de un usuario o de otro programa.", facts: () => M.INS.map(([f, d]) => [f, d]) },
  outputs: { text: "Las salidas: datos que el programa envía a un dispositivo, en las mismas formas.", facts: () => M.OUTS.map(([f, d]) => [f, d]) },
  data: { text: "Datos en movimiento: entrada al programa para procesarse, salida del programa hacia un dispositivo.", facts: s => { const k = M.ioAt(M.U(s, 'io')).k; return [['input', `${M.INS[k][0]}: ${M.INS[k][1]}`], ['output', `${M.OUTS[k][0]}: ${M.OUTS[k][1]}`]]; } },
  handlers: { text: "Tres procedimientos, cada uno se ejecuta cuando ocurre su evento y no en orden desde el principio: programación dirigida por eventos.", facts: () => Object.entries(M.HANDLERS).map(([e, h]) => [M.EV_NAME[e], M.EV_LINES[h.at].replace('PROCEDURE ', '')]) },
  sources: { text: "Acciones que generan eventos: el inicio del programa, un clic del mouse, una tecla presionada.", facts: () => [["eventos en el ciclo", `${M.EVENTS.length}`]] },
  event: { text: "Un evento: asociado a una acción, aporta una entrada al programa y activa su manejador.", facts: s => { const e = ev(s); return [['event', e.k >= 0 ? `${e.k + 1}: ${M.EV_NAME[e.e]}` : '—']]; } },
  evstate: { text: "count, que todos los manejadores comparten, y los valores mostrados hasta ahora.", facts: s => { const e = ev(s), c = e.cnt >= 0 ? M.EV_TRACE[e.cnt] : null, t = e.set >= 0 ? M.EV_TRACE[e.set] : null; return [['count', c ? num(c.count) : '—'], ['displayed', t ? t.out.map(num).join(' ') : '—']]; } },
  incremental: { text: "Incremental: el problema se divide en partes; cada una se hace funcionar y se prueba antes de unirse al todo.", facts: s => { const p = M.processAt(M.U(s, 'process')); return [['piece', p.k >= 0 ? M.MODULES[p.k] : '—']]; } },
  iterative: { text: "Iterativo: el programa completo, refinado y revisado en cada pasada después de la retroalimentación, las pruebas o la reflexión.", facts: s => { const p = M.processAt(M.U(s, 'process')); return [['pass', p.k >= 0 ? `${p.k + 1} de 4` : '—']]; } },
  feedback: { text: "Retroalimentación: lo que encuentran las pruebas, los usuarios y la reflexión, que devuelve el trabajo a una fase anterior.", facts: () => [] },
  investigate: { text: "Investigación: encontrar los requisitos, las restricciones y las preocupaciones e intereses de las personas que usarán el programa.", facts: () => M.INVESTIGATE.map((m, j) => [`${j + 1}`, m]) },
  spec: { text: "La especificación: define los requisitos, que describen cómo debe funcionar el programa y las interacciones que debe ofrecer.", facts: () => M.REQS.map((r, j) => [`R${j + 1}`, r]) },
  storyboard: { text: "Un guion gráfico (storyboard): la interfaz de usuario dibujada pantalla por pantalla, en el orden en que la encuentra el usuario.", facts: () => M.SCREENS.map((n, j) => [`screen ${j + 1}`, n]) },
  modules: { text: "El programa organizado en módulos: componentes funcionales, uno por cada requisito.", facts: () => M.MODS.map((n, j) => [`R${j + 1}`, n]) },
  doccode: { text: "Dos procedimientos. El primero lo escribió el equipo; el segundo (en azul) está adaptado de otra fuente.", facts: () => [['lines', `${M.DOC_LINES.length}`]] },
  docs: { text: "Documentación: qué hace cada procedimiento y cómo se desarrolló, escrita mientras se escribe el código.", facts: () => M.DOCS.map((d, j) => [j ? 'isEven' : 'average', d.split(': ')[1]]) },
  source: { text: "Código de otra fuente. Usarlo está bien; reconocerlo, con su origen o su autor original, es obligatorio.", facts: () => [["reconocido en", "la documentación"]] },
  syntax: { text: "Un error de sintaxis: se rompen las reglas del lenguaje (falta un paréntesis). El programa no se ejecuta en absoluto.", facts: () => [['displays', 'nothing']] },
  runtime: { text: "Un error en tiempo de ejecución: ocurre mientras corre el programa. Aquí un índice de lista más allá del final de la lista detiene el programa.", facts: () => [["mostrado antes de detenerse", L1.out.join(' ')]] },
  expect: { text: "Lo que los tres programas debían mostrar: todas las calificaciones, en orden.", facts: () => [['scores', M.SCORES.join(', ')]] },
  logic: { text: "Un error lógico: el programa se ejecuta hasta el final pero se comporta de forma incorrecta. Solo compararlo con la salida esperada lo revela.", facts: () => [['displays', L2.out.join(' ')], ['expected', M.SCORES.join(' ')]] },
  register: { text: `Un almacén de ${M.BITS} bits guarda los números enteros de 0 a ${M.BIG}. Los cuadros azules son 1.`, facts: s => { const o = ov(s); return [['value', o.over ? `${M.BIG + 1} (no cabe)` : `${o.v}`], ['bits', o.over ? (M.BIG + 1).toString(2) : M.bits(o.v)]]; } },
  overflow: { text: `${M.BIG} + 1 = ${M.BIG + 1}, que necesita ${M.BITS + 1} bits: fuera del rango que puede guardar el almacén.`, facts: () => [['largest', `${M.BIG} = ${M.bits(M.BIG)}`], ['next', `${M.BIG + 1} = ${(M.BIG + 1).toString(2)}`]] },
  pricecode: { text: "El procedimiento bajo prueba. La línea 3 tiene un error lógico en el límite de adultos mayores.", facts: () => [['written', M.PRICE_LINES[M.PRICE_BAD].trim()], ["debería ser", M.PRICE_FIX.trim()]] },
  tests: { text: "Casos de prueba: entradas definidas, cada una con la salida que espera el requisito. En azul pasa; en rojo falla.", facts: () => [['tests', `${M.TESTS.length}`], ['failing', M.FAILS.join(', ')]] },
  maxcode: { text: "findMax, con un DISPLAY adicional (en azul) agregado para ver cambiar max. En la segunda ejecución, la línea 3 está corregida.", facts: s => [["línea 3", (dbg(s).run ? M.MAX_FIX : M.MAX_LINES[M.MAX_BAD]).trim()]] },
  numlist: { text: "La entrada de prueba. El elemento que se está revisando está en rojo.", facts: () => [['numList', `[${M.MAX_IN.map(num).join(', ')}]`], ['largest', num(M.MAX_WANT)]] },
  maxvars: { text: "num y max mientras corre el procedimiento: lo que muestra un depurador al pausar un programa.", facts: s => { const d = dbg(s), t = d.k >= 0 ? d.tr[d.k] : null; return [['num', t && t.num !== null ? num(t.num) : '—'], ['max', t ? num(t.max) : '—']]; } },
  maxout: { text: "Lo que muestra el DISPLAY(max) adicional después de cada elemento: el error hecho visible.", facts: () => [["tal como está escrito", M.MAX_TR[0].at(-1).out.map(num).join(' ')], ['fixed', M.MAX_TR[1].at(-1).out.map(num).join(' ')]] },
  submit: { text: "La tarea de desempeño Create: el código de tu programa, un video de su ejecución y tu Referencia Personalizada del Proyecto.", facts: () => [["tiempo de clase", `al menos ${M.EXAM.ptHours} horas`]] },
  portfolio: { text: "El AP Digital Portfolio, donde se entrega la tarea.", facts: () => [["tarea + respuesta escrita", `${M.EXAM.ptShare} de la calificación`]] },
  written: { text: "La respuesta escrita de fin de curso: preguntas sobre el código de tu propia PPR, que ves mientras respondes.", facts: () => [['time', `${M.EXAM.wrMin} minutes`], ['questions', `${M.EXAM.wrQs}`]] },
};
