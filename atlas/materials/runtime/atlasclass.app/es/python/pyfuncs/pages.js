// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { pre, outPre, outLines, memPlates, valueOf } from '../run.js';

const cam = (scene, dx = -0.5, dy = 0.4, dist = 28, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T;
const val = (t, n) => valueOf(t.steps.at(-1), n);
const maxDepth = t => Math.max(...t.steps.map(s => s.frames.length));
const [aA, aB] = outLines(T.area)[0].split(' ');
const [scCount, scResult] = outLines(T.scope)[0].split(' ');
const limit = outLines(T.deep)[0];
// what each call of a function returned, in order, read off the trace
const returns = (t, fn) => t.steps.filter(s => s.frames.at(-1)?.fn === fn && s.frames.at(-1).ret).map(s => s.frames.at(-1).ret.v);
const [sq3, sq4] = returns(T.stack, 'square');

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Funciones", sub: "llamadas, marcos y recursión",
    body: `
      <p class="lede">Una <b>función</b> es un bloque de código con nombre que se ejecuta cuando se le <b>llama</b>. Recibe valores mediante sus <b>parámetros</b> y devuelve uno con <code>return</code>.</p>
${pre(T.area.code)}
${outPre(T.area)}
<p><code>def</code> no ejecuta el cuerpo. Crea un objeto función y enlaza el nombre <code>area</code> a él, como lo haría <code>=</code>: el primer paso de la figura dibuja esa flecha.</p>
<p>Una <b>llamada</b>, <code>area(3, 4)</code>, crea un nuevo <b>marco</b> para la llamada, enlaza los parámetros <code>w</code> y <code>h</code> a los argumentos 3 y 4, y ejecuta el cuerpo en él. <code>return w * h</code> termina la llamada; su valor, 12, ocupa el lugar de la llamada, así que <code>a</code> se vuelve ${aA}. Entonces el marco desaparece. La segunda llamada recibe un marco nuevo propio, con <code>w</code> enlazada al valor de <code>a</code>, y da ${aB}.</p>
<p>Las funciones permiten escribir, probar y leer un programa en piezas pequeñas, y reutilizar una pieza sin copiarla: es la <b>descomposición</b>. Una buena función hace una sola cosa, y su nombre dice cuál.</p>`,
    cam: cam('area'), lit: 'areaF', look: {}, scene: 'area',
    fig: "Cada llamada recibe un marco",
  },
  {
    kicker: '3.1', title: "Parámetros y argumentos", sub: "por posición, por palabra clave y valores predeterminados",
    body: `
      <p class="lede">Los <b>parámetros</b> son los nombres en la definición de una función; los <b>argumentos</b> son los valores que pasa una llamada. Cada llamada enlaza los parámetros a sus argumentos, en un marco propio.</p>
${pre(T.greet.code)}
${outPre(T.greet)}
<p>Los argumentos coinciden con los parámetros <b>por posición</b>, el primero con el primero. Un parámetro con <b>valor predeterminado</b> (<code>greeting="Hello"</code>) puede omitirse: la primera llamada pasa un argumento, y <code>greeting</code> es <code>"Hello"</code>. Un <b>argumento con nombre</b> indica su parámetro, así que el orden ya no importa: la tercera llamada pasa <code>greeting</code> primero.</p>
<p>Los parámetros con valor predeterminado van después de los que no lo tienen. Una llamada debe dar todo parámetro que no tenga valor predeterminado:</p>
${pre(T.missing.code)}
${outPre(T.missing)}
<p>Un valor predeterminado se calcula una sola vez, cuando se ejecuta <code>def</code>, no en cada llamada. Con un número o una cadena eso nunca importa; pero una lista predeterminada sería una sola lista compartida por todas las llamadas, así que escribe <code>items=None</code> y crea la lista dentro.</p>`,
    cam: cam('greet'), lit: 'greetF', look: {}, scene: 'greet',
    fig: "Tres llamadas, tres marcos",
  },
  {
    kicker: '3.2', title: "return y print", sub: "devolver un valor no es mostrarlo",
    body: `
      <p class="lede"><code>print</code> muestra un valor en la consola. <code>return</code> entrega un valor al código que llamó a la función. Es fácil confundirlos, porque en el intérprete ambos hacen que aparezca un valor.</p>
${pre(T.ret.code)}
${outPre(T.ret)}
<p><code>show(5)</code> imprime 10, pero no devuelve nada, y una función que termina sin <code>return</code> devuelve <code>None</code>. Así, <code>a</code> es ${val(T.ret, 'a')}, que imprime la última línea. <code>double(5)</code> no imprime nada y devuelve 10, así que <code>b</code> es ${val(T.ret, 'b')}, un valor que el programa puede seguir usando.</p>
<p>Prefiere funciones que devuelvan sus resultados: un valor devuelto se puede imprimir, guardar, comparar o pasar a otra función; uno impreso solo se puede leer. <code>return</code> también termina la llamada de inmediato, incluso desde dentro de un ciclo, así que una función puede devolver el resultado en cuanto lo conoce.</p>`,
    cam: cam('ret'), lit: 'retF', look: {}, scene: 'ret',
    fig: "print, o return",
  },
  {
    kicker: '3.3', title: "Nombres locales y globales", sub: "cada llamada tiene los suyos",
    body: `
      <p class="lede">Un nombre asignado dentro de una función es <b>local</b>: vive en el marco de esa llamada y desaparece cuando la llamada regresa. Los nombres asignados fuera de toda función son <b>globales</b>.</p>
${pre(T.scope.code)}
${outPre(T.scope)}
<p>La figura muestra dos <code>count</code>. Asignar <code>count = 99</code> dentro de <code>bump</code> crea un nuevo nombre local en el marco de <code>bump</code>; el <code>count</code> global queda intacto, así que el programa imprime ${scCount} y ${scResult}.</p>
<p>Para encontrar un nombre, Python busca en el marco local, luego en el de cualquier función que lo contenga, después en los nombres globales y por último en los integrados, como <code>print</code> y <code>len</code> (la regla “LEGB”). Así, una función puede <i>leer</i> un nombre global que nunca asigna. Pero si una función asigna un nombre en cualquier parte de su cuerpo, ese nombre es local en todo él:</p>
${pre(T.noglobal.code)}
${outPre(T.noglobal)}
${pre(T.glob.code)}
${outPre(T.glob)}
<p><code>global total</code> declara que <code>total</code> significa el nombre global. Funciona, pero una función que cambia globales es más difícil de probar y reutilizar que una que recibe argumentos y devuelve un resultado; úsala con moderación.</p>`,
    cam: cam('scope'), lit: 'scopeF', look: {}, scene: 'scope',
    fig: "Dos nombres llamados count",
  },
  {
    kicker: '3.4', title: "Pasar objetos", sub: "un parámetro se refiere al objeto de quien llama",
    body: `
      <p class="lede">Llamar a una función enlaza cada parámetro al <i>mismo objeto</i> al que se refiere el argumento. No se copia nada. Por eso una función puede cambiar un objeto que recibe, si el objeto puede cambiar.</p>
${pre(T.mutate.code)}
${outPre(T.mutate)}
<p>Una <b>lista</b> (capítulo 4) es un objeto que puede cambiar. En <code>add_item</code>, <code>items</code> y <code>nums</code> se refieren a una misma lista, y <code>items.append(4)</code> la cambia: quien llama ve el 4.</p>
<p><code>replace</code> es distinta: <code>items = [0]</code> crea una lista nueva y vuelve a enlazar el nombre local <code>items</code> a ella. La lista de quien llama queda intacta, y la nueva desaparece cuando la llamada regresa. La figura muestra ambas flechas desde el marco de la llamada.</p>
<p>Así es como Python pasa todos los argumentos (“por referencia de objeto”). Con enteros, flotantes, cadenas y tuplas, que no pueden cambiar, parece que se pasa una copia. Con listas, diccionarios y objetos de tus propias clases, los cambios de una función se ven fuera de ella, lo cual es útil, y fuente de errores cuando no es intencional.</p>`,
    cam: cam('mutate'), lit: 'mutateR', look: {}, scene: 'mutate',
    fig: "Cámbialo, o vuelve a enlazar el nombre",
  },
  {
    kicker: '3.5', title: "La pila de llamadas", sub: "funciones que llaman a funciones",
    body: `
      <p class="lede">Una función puede llamar a otra. Quien llama espera, con su marco conservado, hasta que regresa la llamada que hizo. Los marcos que esperan así forman la <b>pila de llamadas</b>.</p>
${pre(T.stack.code)}
${outPre(T.stack)}
<p>La figura muestra la pila creciendo y reduciéndose. <code>print(sum_sq(3, 4))</code> llama a <code>sum_sq</code>, cuyo marco contiene <code>a</code> y <code>b</code>. Esta llama a <code>square(3)</code>: un tercer marco, encima, que devuelve ${sq3} y desaparece. Luego <code>square(4)</code> recibe un marco nuevo y devuelve ${sq4}. <code>sum_sq</code> los suma y devuelve ${outLines(T.stack)[0]}.</p>
<p>En su punto más profundo, hay ${maxDepth(T.stack)} marcos en la pila: el marco global, <code>sum_sq</code> y <code>square</code>. Solo se ejecuta el marco de arriba. Un traceback (página 1.1) es esta pila impresa, desde el marco global hasta la llamada donde ocurrió el error.</p>`,
    cam: cam('stack'), lit: 'stackF', look: {}, scene: 'stack',
    fig: "Marcos en la pila",
  },
  {
    kicker: '3.6', title: "Recursión", sub: "una función que se llama a sí misma",
    body: `
      <p class="lede">Una función <b>recursiva</b> se llama a sí misma con una versión más pequeña de su problema. Necesita un <b>caso base</b>, tan pequeño que se pueda responder directamente, para que las llamadas se detengan.</p>
${pre(T.fact.code)}
${outPre(T.fact)}
<p><i>n</i>! (el factorial de <i>n</i>) es 1 × 2 × … × <i>n</i>, y <i>n</i>! = <i>n</i> × (<i>n</i> − 1)!. La figura ejecuta <code>fact(3)</code>. Todavía no puede responder: necesita <code>fact(2)</code>, que necesita <code>fact(1)</code>, el caso base, que devuelve 1. Cada llamada en espera tiene su propio marco con su propia <code>n</code>: hay ${maxDepth(T.fact) - 1} marcos de <code>fact</code> en la pila a la vez.</p>
<p>Luego los retornos se desenrollan: <code>fact(1)</code> da ${returns(T.fact, 'fact')[0]}, <code>fact(2)</code> da 2 × 1 = ${returns(T.fact, 'fact')[1]}, y <code>fact(3)</code> da 3 × 2 = ${outLines(T.fact)[0]}.</p>
${pre(T.deep.code)}
${outPre(T.deep)}
<p>Sin un caso base, las llamadas nunca se detienen. Python permite ${limit} marcos en la pila de forma predeterminada (<code>sys.getrecursionlimit()</code>), y luego lanza un <code>${T.deep.err.type}</code>. Toda función recursiva también puede escribirse con un ciclo; la recursión es más clara cuando el problema está hecho de copias más pequeñas de sí mismo (ordenar las mitades de una lista, capítulo 7).</p>`,
    cam: cam('fact', -0.5, 0.2), lit: 'factF', look: {}, scene: 'fact',
    fig: "fact(3), tres marcos de profundidad",
  },
  {
    kicker: '3.7', title: "Funciones como valores", sub: "y cómo probarlas",
    body: `
      <p class="lede">Una función es un objeto como cualquier otro: un nombre se refiere a ella, y se puede pasar a otra función, guardar o devolver. Sin paréntesis, <code>inc</code> es la función; con ellos, <code>inc(5)</code> la llama.</p>
${pre(T.higher.code)}
${outPre(T.higher)}
<p><code>apply_twice</code> recibe una función <code>f</code> y la llama dos veces: con <code>inc</code> suma 2, y da ${outLines(T.higher)[0]}; con la función integrada <code>abs</code>, da ${outLines(T.higher)[1]}. La figura muestra que <code>f</code> se refiere al mismo objeto función que <code>inc</code>.</p>
<p>La cadena justo debajo de la línea <code>def</code> es una <b>docstring</b>: documenta lo que hace la función, y <code>help(apply_twice)</code> la muestra.</p>
<p><code>assert</code> comprueba una condición y lanza un <code>AssertionError</code> si es falsa. Unos cuantos assert con entradas cuyas respuestas se conocen son las <b>pruebas</b> más simples; la última línea pasa en silencio. Una función incorrecta falla de forma ruidosa:</p>
${pre(T.failing.code)}
${outPre(T.failing)}
<p>Prueba los casos comunes y los extremos: cero, vacío, un solo elemento, números negativos.</p>`,
    cam: cam('higher'), lit: 'higherR', look: {}, scene: 'higher',
    fig: "Una función pasada como argumento",
  },
];

export const PLATES = M.SCENES.reduce((o, k) => ({ ...o, ...memPlates(k, T[k], M.U) }), {});
