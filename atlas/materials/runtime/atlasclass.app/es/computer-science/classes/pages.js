// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and every value comes from model.js (each one compiled and run by javac/java).
import * as M from './model.js';
import { ST } from './world.js';

const pre = lines => `<pre class="code">${lines.map(M.esc).join('\n')}</pre>`;
const c = s => `<code>${M.esc(s)}</code>`;
const ind = (lines, n = 2) => lines.map(l => l ? ' '.repeat(n) + l : l);
const P = M.P, last = a => a[a.length - 1];
const lvSteps = M.LV_TRACE.filter(t => t.line === 5);
const testTable = `<table class="data"><tr><th>llamada</th><th>esperado</th><th>devuelto</th><th></th></tr>${M.TEST_RES.map(t => `<tr><td>${c(`percent(${t.a}, ${t.b})`)}</td><td>${t.e}</td><td>${t.got}</td><td>${t.pass ? 'pass' : 'fail'}</td></tr>`).join('')}</table>`;
const defTable = `<table class="data"><tr><th>campo</th><th>tipo</th><th>valor predeterminado</th></tr>${M.LAMP.map(f => `<tr><td>${c(f.n)}</td><td>${c(f.t)}</td><td>${c(f.d)}</td></tr>`).join('')}</table>`;
const bonusSteps = M.SC_TRACE.filter(t => t.line === 5).map(t => t.bonus);

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Creación de clases", sub: "planos y los objetos que producen",
    body: `
      <p class="lede">Una <b>clase</b> es un plano: los datos que guarda cada objeto y lo que puede hacer. Cada objeto creado a partir de ella es una <b>instancia</b> de la clase, con valores propios.</p>
      <p>Aquí hay una clase pequeña para un jugador de un juego (el ejemplo que seguimos en el capítulo). Guarda dos datos, un puntaje y un número de vidas, y tiene un constructor y dos métodos:</p>
      ${pre(M.BLUEPRINT)}
      <p>La figura ejecuta tres llamadas al constructor, una tras otra:</p>
      ${pre(M.STAMP_CALLS)}
      <p>Cada ${c('new')} crea un objeto distinto, con su propio ${c('score')} y su propio ${c('lives')}. ${c(M.STAMP[0].v)}, ${c(M.STAMP[1].v)} y ${c(M.STAMP[2].v)} no contienen los objetos mismos: cada una guarda una <b>referencia</b> a uno (la flecha). Una clase, tres objetos, tres estados distintos.</p>
      <p>En las unidades 1 y 2 usaste clases que escribió otra persona (${c("Cuerda")}, ${c("Math")}). Este capítulo es la Unidad 3 de AP Computer Science A, <b>Creación de clases</b>, que vale del 10 al 18 % de la calificación de opción múltiple: diseñar una clase con abstracción (3.1) y pensar en los efectos de un programa (3.2); luego escribirla: su anatomía (3.3), los constructores (3.4), los métodos (3.5–3.6), las variables y los métodos de clase (3.7), el alcance (3.8) y ${c('this')} (3.9). La pregunta de respuesta libre 2, Diseño de clases, te pide escribir una clase completa como esta.</p>
      <p>Las clases de Java también pueden heredar unas de otras; diseñar y escribir herencia queda fuera del curso AP, y este capítulo no la usa.</p>`,
    cam: { target: [ST.stamp - 0.1, 0.2, 0], az: -8, el: 5, dist: 28 }, lit: 'objects', look: {}, scene: 'stamp',
    fig: "Una clase, tres objetos",
  },
  {
    kicker: '3.1', title: "Abstracción", sub: "qué hace, no cómo",
    body: `
      <p class="lede">La <b>abstracción</b> reduce la complejidad al centrarse en la idea principal: oculta los detalles que no importan para la pregunta en cuestión y reúne los que sí.</p>
      <p>La <b>abstracción de datos</b> separa lo que significa un dato de cómo se representa. ${c('score')} da nombre a un número; el código que usa un ${c("Player")} trabaja con “el puntaje” y nunca con la forma en que se almacena. Un dato puede ser una sola variable o una colección de datos, como los campos de una clase.</p>
      <p>La <b>abstracción procedimental</b> le da nombre a un proceso, de modo que un método se puede usar sabiendo solo <i>qué</i> hace, no <i>cómo</i>. Quien llama a este método solo necesita su firma y lo que devuelve:</p>
      ${pre([M.SUM_SIG, '{', ...ind(M.SUM_LOOP), '}'])}
      <p>${c(M.SUM_CALL)} asigna a ${c('t')} el valor ${M.SUM_T}. Más tarde el programador reemplaza el ciclo, que suma ${M.SUM_ADDS(M.SUM.n)} números uno por uno, por una fórmula que usa las mismas tres operaciones (una suma, una multiplicación y una división) sin importar cuánto valga ${c('n')}:</p>
      ${pre([M.SUM_SIG, '{', ...ind(M.SUM_FORMULA), '}'])}
      <p>${c(`sumTo(${M.SUM.n})`)} sigue devolviendo ${M.sumFormula(M.SUM.n)}. Como se conservan la firma y lo que hace el método, el interior puede cambiar (más rápido, más eficiente, con menos almacenamiento) <b>sin avisar a quienes usan el método</b>: ninguna llamada tiene que cambiar. La figura ejecuta ambas versiones, cambiando el cuerpo mientras la tapa está cerrada.</p>`,
    cam: { target: [ST.abstr - 0.4, 0.1, 0], az: -8, el: 6, dist: 28 }, lit: 'blackbox', look: {}, scene: 'abstr',
    fig: "Una firma, dos cuerpos",
  },
  {
    kicker: '3.1', title: "Diseño de una clase", sub: "atributos y comportamientos, antes del código",
    body: `
      <p class="lede">Antes de escribir una clase, diséñala: sus <b>atributos</b> (los datos) y sus <b>comportamientos</b> (los métodos). Un diseño puede escribirse en lenguaje natural o dibujarse como un diagrama.</p>
      <p>En lenguaje natural: <i>un jugador tiene un puntaje, un número de vidas y una posición en el tablero; todos los jugadores comparten un conteo de cuántos se han creado. Un jugador puede informar su puntaje, ganar puntos y jugar una ronda: tirar un dado, avanzar y revisar si ganó.</i> El diagrama de la figura dice lo mismo, con una lista de todos los atributos y comportamientos.</p>
      <p>Un <b>atributo</b> es una abstracción de datos definida en la clase, fuera de cualquier método o constructor. Una <b>variable de instancia</b> es un atributo cuyo valor es único para cada instancia (el ${c('score')} propio de cada jugador). Una <b>variable de clase</b> es un atributo compartido por todas las instancias (el único ${c('count')}, 3.7).</p>
      <p>La <b>descomposición en métodos</b> divide un comportamiento mayor en otros más pequeños, un método para cada uno:</p>
      ${pre([...M.PLAYROUND, '', ...M.HELPERS])}
      <p>Cada parte es corta, tiene nombre y se puede reutilizar: cualquier otra cosa que mueva al jugador llama a ${c('move')} en lugar de repetir su código. Una abstracción procedimental también puede extraer lo que varios comportamientos tienen en común, para generalizar en lugar de duplicar código. Reutilizar ayuda a controlar la complejidad.</p>
      <p>Los <b>parámetros generalizan</b> un método. ${c('addPoints(int pts)')} suma cualquier cantidad de puntos; sin un parámetro necesitarías ${c('addTen()')}, ${c('addFifty()')} y así sucesivamente. Un solo método sirve para todo un rango de argumentos.</p>`,
    cam: { target: [ST.design + 0.1, 0.3, 0], az: -8, el: 5, dist: 28 }, lit: 'decomp', look: {}, scene: 'design',
    fig: "Un diseño y un comportamiento descompuesto",
  },
  {
    kicker: '3.2', title: "Impacto del diseño de programas", sub: "confiabilidad, efectos y la ley",
    body: `
      <p class="lede">La <b>confiabilidad de un sistema</b> es que un programa realice sus tareas como se espera, bajo las condiciones indicadas, sin fallar. Los programadores lo hacen lo más confiable posible probándolo bajo una variedad de condiciones.</p>
      <p>Este método debe dar una parte como porcentaje de un todo (condición indicada: ${c('whole')} es mayor que 0):</p>
      ${pre([M.PCT_SIG, '{', '  ' + M.PCT_BUG, '}'])}
      ${testTable}
      <p>Las primeras ${M.TEST_RES.findIndex(t => !t.pass)} pruebas pasan, y quien probara solo hasta ahí lo daría por terminado. Las demás fallan: ${c("part / whole")} es una división entera, que da 0 siempre que la parte es menor que el todo. Fallan ${M.TESTS_FAILED} de ${M.TESTS.length}. Si se multiplica primero, ${c(M.PCT_FIX)}, pasan las ${M.TESTS.length}.</p>
      <p>Los programas tienen impactos en la <b>sociedad, la economía y la cultura</b>, tanto benéficos como dañinos. Un programa escrito para cubrir una necesidad o resolver un problema puede tener <b>efectos dañinos no previstos</b> más allá de su uso original: una app hipotética para encontrar rutas, creada para ahorrar tiempo a los conductores, manda mucho tráfico por calles residenciales tranquilas.</p>
      <p><b>Cuestiones legales y propiedad intelectual</b>: los programadores suelen reutilizar código que otras personas publicaron como <b>código abierto</b>, de uso libre (bajo los términos de su licencia). El código que no se publica como código abierto pertenece a su dueño: usarlo requiere su <b>permiso</b>, y muchas veces comprarlo, antes de incluirlo en tu programa.</p>`,
    cam: { target: [ST.impact, -0.2, 0], az: -6, el: 6, dist: 28 }, lit: 'tests', look: {}, scene: 'impact',
    fig: "Probado bajo una variedad de condiciones",
  },
  {
    kicker: '3.3', title: "Anatomía de una clase", sub: "public, private y encapsulamiento",
    body: `
      <p class="lede">El <b>encapsulamiento de datos</b> mantiene ocultos los detalles de implementación de una clase para las demás clases. Las palabras clave ${c('public')} y ${c('private')} establecen quién puede acceder a una clase, sus datos, sus constructores y sus métodos.</p>
      <p>${c('private')} restringe el acceso a la clase que lo declara; ${c('public')} permite el acceso desde clases externas. En este curso, <b>las clases siempre son ${c('public')}</b> y se declaran con la palabra clave ${c('class')}, y <b>los constructores siempre son ${c('public')}</b>.</p>
      <p>Las <b>variables de instancia</b> pertenecen al objeto: cada objeto tiene su propia copia. Para encapsularlas, mantén el acceso dentro de la clase: decláralas ${c('private')} a menos que la especificación de la clase diga otra cosa.</p>
      <p>Los métodos pueden ser de cualquiera de los dos tipos. Un método ${c('public')} se puede llamar desde dentro o fuera de la clase; un método ${c('private')} (como ${c('rollDie')} en la página anterior) solo desde dentro de ella.</p>
      <p>En la figura, el código de otra clase intenta entrar de las dos formas:</p>
      ${pre(M.ANAT_CALLS)}
      <p>La segunda línea no compila: <i>${M.ANAT_ERR}</i>. La tercera pasa por un método público, una puerta en el muro, y ${c('score')} se convierte en ${P.s + M.ANAT.add}. Solo los métodos propios de ${c("Player")} tocan sus campos, así que puede validar o cambiar la forma en que se guardan sin romper ninguna otra clase.</p>`,
    cam: { target: [ST.anatomy - 0.1, 0.4, 0], az: -10, el: 8, dist: 28 }, lit: 'doors', look: {}, scene: 'anatomy',
    fig: "Campos private, puertas public",
  },
  {
    kicker: '3.4', title: "Constructores", sub: "cómo darle su primer estado a un objeto",
    body: `
      <p class="lede">El <b>estado</b> de un objeto son sus atributos y sus valores en un momento dado, definidos por sus variables de instancia. Un jugador <i>tiene un</i> puntaje y <i>tiene</i> vidas: una relación <b>tiene-un</b> (has-a).</p>
      <p>Un <b>constructor</b> establece el estado inicial de un objeto, que debe incluir un valor inicial para cada variable de instancia. Tiene el nombre de la clase y no tiene tipo de retorno:</p>
      ${pre(M.CTOR)}
      <p>Cuando se ejecuta ${c(M.CTOR_CALL)}, la figura muestra cada paso:</p>
      <ol><li>${c('new')} reserva memoria para un nuevo objeto ${c("Player")} (sus campos empiezan en 0).</li>
      <li>Los parámetros del constructor reciben los argumentos: ${c('s')} es ${P.s}, ${c('l')} es ${P.l}.</li>
      <li>El cuerpo los copia en los campos: ${c('score')} se convierte en ${P.s}, ${c('lives')} ${P.l}.</li>
      <li>Los parámetros desaparecen, y la referencia al nuevo objeto se devuelve y se guarda en ${c('p')}.</li></ol>
      <p>Los parámetros del constructor, cuando los hay, proporcionan los datos para inicializar las variables de instancia.</p>`,
    cam: { target: [ST.ctor - 0.2, 0.6, 0], az: -8, el: 5, dist: 28 }, lit: 'cobj', look: {}, scene: 'ctor',
    fig: "new Player(40, 3), paso a paso",
  },
  {
    kicker: '3.4', title: "El constructor predeterminado", sub: "cuando no se escribe ningún constructor",
    body: `
      <p class="lede">Si una clase no tiene ningún constructor, Java le proporciona uno sin parámetros, el <b>constructor predeterminado</b>, y cada variable de instancia recibe el <b>valor predeterminado</b> de su tipo.</p>
      ${pre([...M.LAMP_CLASS, '', M.LAMP_CALL])}
      ${defTable}
      <p>Los números empiezan en cero, los booleanos en ${c('false')}, y todo tipo de referencia (${c("Cuerda")}, o cualquier clase) en ${c('null')}: ${c('m.room')} aún no hace referencia a ningún objeto.</p>
      <p>Java proporciona el constructor predeterminado solo cuando la clase no tiene ninguno. ${c("Player")} tiene su propio constructor, así que ${c(M.NO_DEFAULT.code)} no compila (<i>${M.NO_DEFAULT.err}</i>).</p>`,
    cam: { target: [ST.defaults - 0.2, 0.3, 0], az: -8, el: 5, dist: 28 }, lit: 'lamp', look: {}, scene: 'defaults',
    fig: "Valores predeterminados",
  },
  {
    kicker: '3.5', title: "Métodos que devuelven un valor", sub: "void y no void",
    body: `
      <p class="lede">Un método <b>void</b> no devuelve un valor: su encabezado tiene ${c('void')} antes del nombre del método. Un método <b>no void</b> devuelve un solo valor: su encabezado tiene el tipo de retorno en lugar de ${c('void')}.</p>
      <p>En un método no void, se evalúa una expresión ${c('return')} compatible con el tipo de retorno y ese valor se devuelve: <b>retorno por valor</b>.</p>
      ${pre(M.LEVEL)}
      <p>La palabra clave ${c('return')} regresa el flujo de control al punto donde se llamó al método (o al constructor). Un ${c('return')} dentro de una instrucción de selección o de iteración detiene esa instrucción y sale del método de inmediato. Rastrea ${c(M.LEVEL_CALL)}:</p>
      <ul>${lvSteps.map(t => `<li>${c('level')} es ${t.level}: ${M.LV.points} &lt; ${t.level * M.LV.step} es ${t.test}${t.test ? `, así que ${c("return level;")} devuelve ${t.level}` : ''}.</li>`).join('')}</ul>
      <p>${c('lv')} es ${M.LV_RET}. El ciclo nunca vuelve a revisar su condición, y ${c(`return ${M.LV.top};`)} no se ejecuta en esta llamada.</p>
      <p>El código que se coloca después de un ${c('return')} nunca se ejecutaría. Java se niega a compilar una instrucción justo después de un ${c('return')} en el mismo bloque (<i>${M.UNREACH.err}</i>):</p>
      ${pre(M.UNREACH.code)}`,
    cam: { target: [ST.ret - 0.2, 0.6, 0], az: -8, el: 5, dist: 28 }, lit: 'lret', look: {}, scene: 'ret',
    fig: "return, para salir de un ciclo",
  },
  {
    kicker: '3.5', title: "Métodos de acceso y modificadores", sub: "leer un campo, cambiar un campo",
    body: `
      <p class="lede">Un método de <b>acceso</b> (accessor) permite que objetos de otras clases obtengan una copia del valor de una variable de instancia o de clase. No es void.</p>
      <p>Un método <b>modificador</b> (mutator) cambia los valores de variables de instancia o de clase. Con frecuencia es void.</p>
      ${pre(["public int getScore()", '{', "  return score;", '}', '', "public void addPoints(int pts)", '{', "  score += pts;", '}', '', "public void loseLife()", '{', '  lives--;', '}'])}
      <p>La figura ejecuta:</p>
      ${pre(M.AM_CALLS)}
      <p>${c(`addPoints(${M.AM.add})`)} es un modificador: ${c('score')} pasa de ${M.AM_TRACE[0].score} a ${M.AM_TRACE[1].score}. ${c('getScore()')} es un método de acceso: ${c('s')} recibe una copia, ${M.AM_TRACE[2].s}, y cambiar ${c('s')} después no afectaría al objeto. ${c('loseLife()')} es un modificador: ${c('lives')} pasa de ${M.AM_TRACE[2].lives} a ${M.AM_TRACE[3].lives}.</p>
      <p>Campos private más métodos de acceso y modificadores es el encapsulamiento en acción: las demás clases solo pueden leer y cambiar a un jugador de las formas que la clase permite (${c('lives')} solo puede bajar, de una en una, mediante ${c('loseLife()')}).</p>`,
    cam: { target: [ST.accmut - 0.2, 0.2, 0], az: -8, el: 5, dist: 28 }, lit: 'amobj', look: {}, scene: 'accmut',
    fig: "Un modificador, un método de acceso, un modificador",
  },
  {
    kicker: '3.5', title: "Parámetros primitivos", sub: "el parámetro recibe una copia",
    body: `
      <p class="lede">Un método con parámetros recibe valores a través de ellos y los usa para hacer su tarea. Cuando un argumento es un valor primitivo, el parámetro se inicializa con una <b>copia</b> de ese valor.</p>
      <p>Supón que ${c('addPoints')} se escribiera así, reiniciando su parámetro al final:</p>
      ${pre(M.PR_METHOD)}
      ${pre(M.PR_CALLS)}
      <p>La llamada copia ${M.PR.bonus} de ${c('bonus')} en ${c('pts')}. ${c("score += pts;")} hace que el puntaje sea ${M.PR_SCORE}. ${c("pts = 0;")} cambia solo la copia: <b>los cambios al parámetro no afectan al argumento</b>. Cuando el método regresa, ${c('pts')} desaparece, y la última línea imprime ${M.PR_PRINT}.</p>`,
    cam: { target: [ST.prim - 0.2, 0.3, 0], az: -8, el: 5, dist: 28 }, lit: 'pframe', look: {}, scene: 'prim',
    fig: "Una copia del valor",
  },
  {
    kicker: '3.6', title: "Paso de una referencia", sub: "una segunda flecha al mismo objeto",
    body: `
      <p class="lede">Cuando un argumento es una referencia a un objeto, el parámetro se inicializa con una <b>copia de esa referencia</b>. No se crea una copia nueva e independiente del objeto: el parámetro y el argumento hacen referencia al mismo objeto.</p>
      <p>Si ese objeto es mutable, el método puede usar la referencia para cambiar su estado. En una clase ${c("Coach")}:</p>
      ${pre(M.REF_METHOD)}
      ${pre(["Coach coach = new Coach();", ...M.REF_CALLS])}
      <ul><li>La llamada copia la referencia de ${c('p')} en ${c('q')}: dos flechas, un objeto.</li>
      <li>${c(`q.addPoints(${M.REF.add});`)} cambia ese objeto. ${c('p')} lo ve: su score ahora es ${M.REF_PRINT}.</li>
      <li>${c(`q = new Player(${M.REF.s2}, ${M.REF.l2});`)} mueve solo la flecha de ${c('q')}, hacia un objeto nuevo. ${c('p')} no se toca.</li>
      <li>${c(`q.addPoints(${M.REF.add2});`)} cambia el objeto nuevo (score ${M.REF_B}), no el de ${c('p')}.</li>
      <li>${c('train')} regresa, ${c('q')} desaparece, y nada hace referencia al segundo jugador. El programa imprime ${M.REF_PRINT}.</li></ul>
      <p>Cambiar el objeto mediante el parámetro es visible para quien llama; reasignar el parámetro no. Es buena práctica no modificar un objeto mutable que se pasa como parámetro, a menos que la especificación lo exija.</p>`,
    cam: { target: [ST.ref - 0.2, 0.3, 0], az: -8, el: 5, dist: 28 }, lit: 'rframe', look: {}, scene: 'ref',
    fig: "Dos flechas, un objeto",
  },
  {
    kicker: '3.6', title: "Devolución de una referencia", sub: "y copia de lo que entra",
    body: `
      <p class="lede">Cuando la expresión de retorno de un método se evalúa como una referencia a un objeto, se devuelve la <b>referencia</b>, no una referencia a una copia nueva del objeto.</p>
      ${pre(M.TEAM)}
      ${pre(M.RR_CALLS)}
      <p>${c('t.getCaptain()')} devuelve la referencia que guarda ${c('captain')}, así que ${c('c')} hace referencia al capitán del propio equipo. ${c(`c.addPoints(${M.RR.add});`)} cambia a ese jugador, y la última línea imprime ${M.RR_PRINT}.</p>
      <p>El mismo cuidado se aplica a lo que entra (3.4). Cuando un <b>objeto mutable es parámetro de un constructor</b>, la variable de instancia debe inicializarse con una <b>copia</b> de él, para que no guarde una referencia al objeto de quien llama y los métodos de la clase no puedan cambiar el original. Dado un método de acceso ${c('getLives')} en ${c("Player")}:</p>
      ${pre(M.TEAM_COPY)}
      <p>Un método puede usar los campos y métodos private del objeto de un parámetro solo cuando el parámetro es del mismo tipo que la clase del método. Dentro de ${c("Player")} esto compila:</p>
      ${pre(M.BEATS)}
      <p>Dentro de ${c("Team")}, ${c("return captain.score;")} no compila (<i>${M.PEEK.err}</i>): ${c("Team")} debe llamar a ${c('captain.getScore()')}.</p>`,
    cam: { target: [ST.retref - 0.2, 0.4, 0], az: -8, el: 5, dist: 28 }, lit: 'captain', look: {}, scene: 'retref',
    fig: "Una referencia devuelta",
  },
  {
    kicker: '3.7', title: "Variables de clase", sub: "static: una copia, compartida",
    body: `
      <p class="lede">Una <b>variable de clase</b> pertenece a la clase: todos los objetos de la clase comparten una <b>sola copia</b>. Se declara con la palabra clave ${c('static')} antes de su tipo.</p>
      ${pre(M.COUNT_CLASS)}
      <p>Cada objeto recibe su propio ${c('score')} y su propio ${c('lives')}, pero hay un solo ${c('count')}, que se guarda con la clase. Cada llamada al constructor le suma 1, así que después de las tres llamadas de la figura vale ${M.countAfter(M.STAMP.length)}.</p>
      ${pre(M.STAMP_CALLS)}
      <p>Una variable de clase ${c('public')} se alcanza desde fuera de la clase con el <b>nombre de la clase</b> y el operador punto, porque pertenece a la clase y no a ningún objeto. Una variable declarada ${c('final')} no se puede modificar:</p>
      ${pre([`public static final int ${M.COUNT_FINAL.name} = ${M.COUNT_FINAL.v};`])}
      <p>Cualquier clase puede leer ${c(`Player.${M.COUNT_FINAL.name}`)} (es ${M.COUNT_FINAL.v}); ningún código puede cambiarla. ${c('count')} es private, así que las demás clases la leen mediante un método de clase (en la página siguiente).</p>`,
    cam: { target: [ST.statv - 0.1, 0.2, 0], az: -8, el: 5, dist: 28 }, lit: 'countcell', look: {}, scene: 'statv',
    fig: "Un solo conteo para todos los Player",
  },
  {
    kicker: '3.7', title: "Métodos de clase", sub: "métodos static y a qué pueden acceder",
    body: `
      <p class="lede">Un <b>método de clase</b> (declarado ${c('static')}) también pertenece a la clase, y se llama con el nombre de la clase: ${c('Player.getCount()')} devuelve ${M.countAfter(M.STAMP.length)}.</p>
      ${pre(M.STATM)}
      <p>Los métodos de clase <b>pueden</b> acceder a las variables de clase y cambiarlas, y llamar a otros métodos de clase: ${c('getCount')} devuelve ${c('count')}.</p>
      <p>Los métodos de clase <b>no pueden</b> acceder a las variables de instancia ni cambiarlas, ni llamar a métodos de instancia, a menos que reciban una instancia de la clase mediante un parámetro. ${c('reset')} no compila (<i>${M.STATM_ERR}</i>): hay tres ${c('score')}, y un método de clase no tiene un objeto propio que indique de cuál se trata.</p>
      <p>A ${c('doubled')} se le da uno: mediante ${c('q')} llama a ${c('getScore()')} de ese jugador. ${c(`Player.doubled(${M.STAMP[1].v})`)} devuelve 2 × ${M.STAMP[1].s} = ${M.STATM_DOUBLED}.</p>`,
    cam: { target: [ST.statm - 0.1, 0.2, 0], az: -8, el: 5, dist: 28 }, lit: 'smreach', look: {}, scene: 'statm',
    fig: "A qué puede acceder un método de clase",
  },
  {
    kicker: '3.8', title: "Alcance", sub: "dónde se puede usar una variable",
    body: `
      <p class="lede">Las <b>variables locales</b> se declaran en el encabezado o en el cuerpo de un bloque de código, y solo se pueden usar en el bloque donde se declaran.</p>
      <p>Los constructores y los métodos son bloques, así que sus <b>parámetros también son variables locales</b>: solo se pueden usar dentro de ese constructor o método. Las variables locales no se pueden declarar ${c('public')} ni ${c('private')}.</p>
      ${pre(M.BONUS)}
      <p>La figura ejecuta ${c(M.SC_CALL)} con un jugador con score ${P.s}:</p>
      <ul><li>${c('level')} (un parámetro) aparece cuando empieza la llamada, con el valor ${M.SC.level}.</li>
      <li>${c('bonus')} aparece en su declaración, y vive hasta que termina el método.</li>
      <li>${c('k')}, declarada en el encabezado de ${c('for')}, existe solo en el ciclo. ${c('bonus')} se convierte en ${bonusSteps.join(', then ')}; luego ${c(`k <= level`)} es falso y ${c('k')} desaparece. Un ${c(M.K_AFTER.line)} después del ciclo no compilaría (<i>${M.K_AFTER.err}</i>).</li>
      <li>${c("score += bonus;")} hace que el score sea ${M.SC_SCORE}. Cuando termina el método, ${c('level')} y ${c('bonus')} se desvanecen; el campo ${c('score')}, que forma parte del objeto, permanece.</li></ul>`,
    cam: { target: [ST.scope - 0.1, 0.4, 0], az: -8, el: 5, dist: 28 }, lit: 'sframe', look: {}, scene: 'scope',
    fig: "Las variables locales existen mientras corre su bloque",
  },
  {
    kicker: '3.8', title: "Ocultamiento de variables (shadowing)", sub: "un parámetro con el nombre de un campo",
    body: `
      <p class="lede">Cuando una variable local o un parámetro tiene el mismo nombre que una variable de instancia, dentro de ese método o constructor el nombre se refiere a la <b>variable local</b>, no a la variable de instancia.</p>
      <p>Ponerles a los parámetros de un constructor los nombres de los campos se lee bien, pero:</p>
      ${pre(M.SHADOW)}
      ${pre(M.SH_CALLS)}
      <p>Dentro del constructor, ${c('score')} significa el parámetro. ${c("score = score;")} asigna el parámetro a sí mismo; el campo nunca se asigna y conserva su valor predeterminado. El programa imprime ${M.SH_PRINT[0]}.</p>
      <p>Compila sin quejas: el error solo se nota cuando el programa se ejecuta. La página siguiente lo corrige.</p>`,
    cam: { target: [ST.shadow + 0.3, 0.4, 0], az: -8, el: 5, dist: 28 }, lit: 'shframe', look: { fix: 0 }, scene: 'shadow',
    fig: "score = score;",
  },
  {
    kicker: '3.9', title: "La palabra clave this", sub: "una referencia al objeto actual",
    body: `
      <p class="lede">Dentro de un método de instancia o de un constructor, la palabra clave <b>${c('this')}</b> es una variable especial que guarda una referencia al <b>objeto actual</b>: el objeto cuyo método o constructor se está llamando.</p>
      ${pre(M.THIS)}
      <p>${c('this.score')} es el campo del objeto que se está construyendo; ${c('score')} a secas sigue siendo el parámetro. Ahora los campos reciben ${P.s} y ${P.l}, y el programa imprime ${M.SH_PRINT[1]}. En la figura, ${c('this')} es una flecha desde dentro de la llamada hasta el propio objeto.</p>
      <p>${c('this')} también puede pasar el objeto actual como argumento. Un ${c("Player")} puede entregarse a sí mismo a un entrenador (página 3.6):</p>
      ${pre(M.ASK)}
      <p>${c("p.askCoach(new Coach())")} entrena a ${c('p')} mismo: su score se convierte en ${M.REF_PRINT}.</p>
      <p><b>Los métodos de clase no tienen ${c('this')}</b>: no se llaman sobre un objeto. Usarlo en uno no compila (<i>${M.STATIC_THIS.err}</i>).</p>`,
    cam: { target: [ST.shadow + 0.3, 0.4, 0], az: -8, el: 5, dist: 28 }, lit: 'shobj', look: { fix: 1 }, scene: 'shadow',
    fig: "this.score = score;",
  },
];

// breakdowns: one per assembly; facts are live where the figure moves
const stamp = s => M.stampAt(M.U(s, 'stamp'));
export const PLATES = {
  blueprint: { text: "La clase: un plano que nombra los datos que guarda cada Player (score, lives), el constructor que los establece y los métodos que los usan. No guarda ningún score propio.", facts: () => [['fields', "score, lives"], ['constructor', 'Player(int s, int l)'], ['methods', "getScore, addPoints"]] },
  objects: { text: "Cada new crea un objeto distinto: con su propio score y lives, establecidos por el constructor a partir de los argumentos.", facts: s => { const k = stamp(s).k; return M.STAMP.map((o, i) => [o.v, i <= k ? `score ${o.s}, lives ${o.l}` : '—']); } },
  refs: { text: "Una variable de un tipo de clase guarda una referencia a un objeto (la flecha), no el objeto.", facts: () => M.STAMP.map(o => [o.v, `→ el Player creado por new Player(${o.s}, ${o.l})`]) },
  blackbox: { text: "El método, visto desde fuera: su firma y lo que hace. Su cuerpo puede cambiar sin que cambie ninguna llamada.", facts: s => { const a = M.abstrAt(M.U(s, 'abstr')); return [['signature', M.SUM_SIG], ["cuerpo actual", a.body ? 'formula' : 'loop'], [`sumTo(${M.SUM.n})`, String(M.SUM_T)]]; } },
  callsite: { text: "La llamada: entra un argumento y regresa un valor. Quien llama nunca ve cómo.", facts: () => [['call', M.SUM_CALL], ['t', String(M.SUM_T)]] },
  diagram: { text: "El diseño: cada atributo y cada comportamiento de la clase, antes de cualquier código.", facts: () => [['attributes', String(M.DIAGRAM.attrs.length)], ['behaviors', String(M.DIAGRAM.behaviors.length)]] },
  decomp: { text: "Descomposición en métodos: playRound se construye con tres métodos más pequeños, cada uno con una sola tarea.", facts: s => { const k = M.designAt(M.U(s, 'design')).k; return [["playRound llama a", M.PARTS.join(', ')], ['now', k >= 0 ? M.PARTS[k] : '—']]; } },
  pct: { text: "El método bajo prueba. part / whole es una división entera: 0 siempre que part es menor que whole.", facts: () => [['bug', M.PCT_BUG], ['fix', M.PCT_FIX]] },
  tests: { text: "Pruebas bajo una variedad de condiciones. Las típicas pasan; las que tienen la parte menor que el todo encuentran el error.", facts: s => { const t = M.impactAt(M.U(s, 'impact')); const r = M.TEST_RES[Math.max(t.k, 0)]; return [['test', `percent(${r.a}, ${r.b})`], ['expected', String(r.e)], ['returned', String(r.got)], ["fallaron en total", `${M.TESTS_FAILED} of ${M.TESTS.length}`]]; } },
  shell: { text: "Los campos del objeto son private: solo el código dentro de la clase Player puede usarlos.", facts: s => [['score', String(M.anatAt(M.U(s, 'anatomy')).done > 0.5 ? P.s + M.ANAT.add : P.s)], ['lives', String(P.l)]] },
  doors: { text: "Los métodos public son las puertas: otra clase solo llega a los campos mediante ellos.", facts: () => [['public', 'getScore(), addPoints(int pts)'], ['private', "score, lives"]] },
  caller: { text: "Código en otra clase. p.score se rechaza al compilar; p.addPoints está permitido.", facts: () => [["p.score += 10", "no compila"], [`p.addPoints(${M.ANAT.add})`, `score ${P.s + M.ANAT.add}`]] },
  cobj: { text: "La memoria que new reserva para el objeto. Sus campos empiezan en sus valores predeterminados; el cuerpo del constructor los establece.", facts: s => { const c = M.ctorAt(M.U(s, 'ctor')); return [['score', String(c.s > 0.98 ? P.s : 0)], ['lives', String(c.l > 0.98 ? P.l : 0)]]; } },
  cframe: { text: "Los parámetros del constructor: variables locales que guardan los argumentos, y que existen solo mientras se ejecuta.", facts: () => [['s', String(P.s)], ['l', String(P.l)]] },
  cvar: { text: "p recibe la referencia que devuelve la llamada al constructor.", facts: s => [['p', M.ctorAt(M.U(s, 'ctor')).ref > 0.5 ? "→ el nuevo Player" : "aún sin asignar"]] },
  lamp: { text: "No se escribió ningún constructor, así que el constructor predeterminado de Java creó este objeto: cada campo con el valor predeterminado de su tipo.", facts: () => M.LAMP.map(f => [`${f.t} ${f.n}`, f.d]) },
  lvar: { text: "m hace referencia al nuevo Lamp.", facts: () => [['m', "→ el Lamp"]] },
  lframe: { text: "El parámetro y la variable local de la llamada, avanzando con el rastreo.", facts: s => { const r = M.retAt(M.U(s, 'ret')), t = r.k >= 0 ? M.LV_TRACE[r.k] : null; return [['points', String(M.LV.points)], ['level', t ? String(t.level) : '—'], ['line', t ? M.LEVEL[t.line].trim() : '—']]; } },
  lret: { text: "return devuelve el valor a la llamada y sale del método, con todo y ciclo.", facts: () => [['returned', String(M.LV_RET)], ["revisiones del ciclo", String(M.LV_TRACE.filter(t => t.line === 3).length)]] },
  amobj: { text: "El objeto: sus campos solo cambian mediante sus métodos modificadores.", facts: s => { const a = M.accmutAt(M.U(s, 'accmut')), t = M.amNow(a); return [['score', String(t.score)], ['lives', String(t.lives)]]; } },
  amvars: { text: "p guarda una referencia; s guarda una copia del score, un int propio.", facts: () => [['s', String(M.AM_TRACE[2].s)]] },
  pobj: { text: "El score del objeto recibe los puntos.", facts: () => [["score después", String(M.PR_SCORE)]] },
  pcaller: { text: "El bonus de quien llama: el método recibió una copia de su valor, así que no cambia.", facts: () => [['bonus', String(M.PR.bonus)], ['printed', String(M.PR_PRINT)]] },
  pframe: { text: "pts: una copia del valor de bonus. Asignarle 0 no cambia nada fuera del método.", facts: s => { const r = M.primAt(M.U(s, 'prim')); return [['pts', r.k >= 4 ? '0' : r.k >= 2 ? String(M.PR.bonus) : '—']]; } },
  rA: { text: "El Player de p. Cambiado mediante q, así que p ve el cambio.", facts: () => [['score', `${P.s} → ${M.REF_PRINT}`]] },
  rB: { text: "El Player creado dentro de train. Solo q hace referencia a él; cuando train regresa, nadie lo hace.", facts: () => [['score', `${M.REF.s2} → ${M.REF_B}`]] },
  rp: { text: "p: su flecha nunca se mueve.", facts: () => [['printed', String(M.REF_PRINT)]] },
  rframe: { text: "q: una copia de la referencia de p. Reasignar q mueve solo la flecha de q.", facts: s => { const r = M.refAt(M.U(s, 'ref')); return [["q hace referencia a", r.k >= 3 ? "el nuevo Player" : r.k >= 1 ? "el Player de p" : '—']]; } },
  team: { text: "El Team: su campo captain guarda una referencia a un Player.", facts: () => [['captain', "→ un Player"]] },
  captain: { text: "Un Player, al que se llega de dos maneras: mediante el captain de t y mediante c. Un cambio por cualquiera de las dos es un cambio en él.", facts: s => { const r = M.retrefAt(M.U(s, 'retref')); return [['score', String(r.k >= 2 ? M.RR_PRINT : M.RR.s)]]; } },
  rvars: { text: "t hace referencia al equipo; c recibe la referencia que devuelve getCaptain.", facts: () => [['printed', String(M.RR_PRINT)]] },
  classplate: { text: "La clase, con su única variable de clase count.", facts: () => [['declaration', "private static int count = 0;"]] },
  countcell: { text: "count: una copia, que pertenece a la clase. Cada llamada al constructor le suma 1.", facts: s => { const st = M.statvAt(M.U(s, 'statv')); return [["objetos creados", String(st.k < 0 ? 0 : st.k + (st.p > 0.5 ? 1 : 0))]]; } },
  sobjs: { text: "Cada objeto tiene sus propias variables de instancia, y ninguno tiene su propio count.", facts: () => M.STAMP.map(o => [o.v, `score ${o.s}, lives ${o.l}`]) },
  smclass: { text: "La clase: su variable de clase count y sus métodos de clase.", facts: () => [['count', String(M.countAfter(M.STAMP.length))]] },
  smobjs: { text: "Tres objetos, tres scores. Un método de clase no puede decir de cuál sin un parámetro.", facts: () => M.STAMP.map(o => [o.v, `score ${o.s}`]) },
  smreach: { text: "A qué puede acceder un método de clase: directamente a variables y métodos de clase; a variables y métodos de instancia solo mediante un parámetro.", facts: s => { const k = M.statmAt(M.U(s, 'statm')).k; return [['now', ["getCount: count", "reset: rechazado", `doubled(${M.STAMP[1].v}): ${M.STATM_DOUBLED}`][Math.max(k, 0)]]]; } },
  sobj: { text: "El objeto: score es un campo, así que dura más que la llamada.", facts: () => [['score', `${P.s} → ${M.SC_SCORE}`]] },
  sframe: { text: "Las variables locales de la llamada. level y bonus viven durante todo el método; k solo dentro del ciclo for.", facts: s => { const r = M.scopeAt(M.U(s, 'scope')), t = r.k >= 0 ? M.SC_TRACE[r.k] : null; return [['level', t && t.level !== undefined ? String(t.level) : '—'], ['bonus', t && t.bonus !== undefined ? String(t.bonus) : '—'], ['k', t && t.k !== undefined ? String(t.k) : '—']]; } },
  shobj: { text: "El objeto que se está construyendo: sus campos solo se establecen si el constructor los nombra.", facts: (s, look) => [['printed', `${M.SH_PRINT[0]} con score = score; ${M.SH_PRINT[1]} con this.score = score;`]] },
  shframe: { text: "Los parámetros score y lives ocultan a los campos; this es una referencia al objeto que se está construyendo.", facts: () => [['score', String(P.s)], ['lives', String(P.l)]] },
  shvar: { text: "p recibe la referencia al nuevo Player.", facts: () => [['p', "→ el nuevo Player"]] },
};
