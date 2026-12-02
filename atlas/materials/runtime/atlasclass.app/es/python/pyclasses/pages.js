// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { pre, outPre, outLines, memPlates } from '../run.js';

const cam = (scene, dx = -0.2, dy = 0.6, dist = 30, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T;
const [aBal, bBal] = outLines(T.account)[0].split(' ');
const [ptStr, ptEq, ptIs] = outLines(T.point)[0].match(/^(\(.*\)) (\w+) (\w+)$/).slice(1);
const [dA, dB, dC] = outLines(T.dogs)[0].split(' ');
const [ty0, ty1, ty2, ln] = outLines(T.objects)[0].split(' ');
const fin = outLines(T.finally), mro = outLines(T.mro)[0].split(' ');

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Clases y excepciones", sub: "crea tus propios tipos",
    body: `
      <p class="lede">Una <b>clase</b> define un nuevo tipo de objeto: qué datos guarda cada uno y qué puede hacer. Cada objeto creado a partir de ella es una <b>instancia</b>, con sus propios <b>atributos</b>.</p>
${pre(T.account.code)}
${outPre(T.account)}
<p><code>Account("Ada")</code> crea un nuevo objeto Account vacío y llama a su método <code>__init__</code>, con <code>self</code> refiriéndose al nuevo objeto y <code>owner</code> a "Ada". <code>self.owner = owner</code> guarda un atributo en ese objeto. La figura dibuja cada objeto como un tablero de sus atributos.</p>
<p><code>a</code> y <code>b</code> son objetos distintos de una misma clase, así que <code>a.deposit(50)</code> cambia solo el saldo de <code>a</code>: el programa imprime ${aBal} y ${bBal}.</p>
<p>Una clase agrupa datos con las funciones que trabajan con ellos (sus <b>métodos</b>), de modo que el código que usa una Account llama a <code>deposit</code> sin necesidad de saber cómo se guarda el saldo. Eso es el <b>encapsulamiento</b>, el comienzo de la <b>programación orientada a objetos</b>.</p>`,
    cam: cam('account'), lit: 'accountH', look: {}, scene: 'account',
    fig: "Dos cuentas, una clase",
  },
  {
    kicker: '6.1', title: "self y los métodos", sub: "el objeto con el que trabaja un método",
    body: `
      <p class="lede">Un <b>método</b> es una función definida en una clase. Al llamarlo sobre un objeto, <code>c.tick()</code>, ese objeto se pasa como primer parámetro, llamado <code>self</code> por convención.</p>
${pre(T.counter.code)}
${outPre(T.counter)}
<p><code>c.tick()</code> y <code>Counter.tick(c)</code> son la misma llamada: Python encuentra <code>tick</code> en la clase de <code>c</code> y pasa <code>c</code> como <code>self</code>. La figura muestra el marco de la llamada con la flecha de <code>self</code> hacia el objeto, de modo que <code>self.n += 1</code> cambia el atributo de <code>c</code>. Dos llamadas lo dejan en ${outLines(T.counter)[0]}.</p>
${pre(T.noself.code)}
${outPre(T.noself)}
<p>Olvidar <code>self</code> en los parámetros de un método es un error común: la llamada igual pasa el objeto y no hay dónde recibirlo. Dentro de un método, accede a los atributos y otros métodos del objeto mediante <code>self</code>: una simple <code>n</code> sería un nombre local.</p>`,
    cam: cam('counter'), lit: 'counterF', look: {}, scene: 'counter',
    fig: "self es el objeto",
  },
  {
    kicker: '6.2', title: "Métodos especiales", sub: "imprimir y comparar tus objetos",
    body: `
      <p class="lede">Los métodos cuyos nombres empiezan y terminan con dos guiones bajos son <b>métodos especiales</b> (métodos “dunder”). Python los llama por ti: <code>__init__</code> cuando se crea un objeto, <code>__str__</code> cuando se imprime, <code>__eq__</code> para <code>==</code>.</p>
${pre(T.point.code)}
${outPre(T.point)}
<p><code>print(p)</code> llama a <code>p.__str__()</code> e imprime ${ptStr}. <code>p == q</code> llama a <code>p.__eq__(q)</code>, que compara las coordenadas: ${ptEq}. Pero <code>p is q</code> es ${ptIs}: la figura muestra dos objetos, iguales en valor pero no el mismo objeto.</p>
${pre(T.repr.code)}
${outPre(T.repr)}
<p>Sin <code>__eq__</code>, <code>==</code> recurre a <code>is</code>, así que dos objetos de apariencia igual se comparan como False; sin <code>__str__</code>, un objeto se imprime como <code>&lt;__main__.Plain object at 0x…&gt;</code>. Otros son <code>__len__</code> para <code>len()</code>, <code>__lt__</code> para <code>&lt;</code> (y por tanto para ordenar) y <code>__add__</code> para <code>+</code>.</p>`,
    cam: cam('point'), lit: 'pointH', look: {}, scene: 'point',
    fig: "Iguales, pero no el mismo",
  },
  {
    kicker: '6.3', title: "Atributos de clase y de instancia", sub: "compartidos, o cada uno el suyo",
    body: `
      <p class="lede">Un nombre asignado en el cuerpo de la clase, fuera de cualquier método, es un <b>atributo de clase</b>, compartido por todas las instancias. Los atributos definidos mediante <code>self</code> son <b>atributos de instancia</b>, un conjunto por objeto.</p>
${pre(T.dogs.code)}
${outPre(T.dogs)}
<p>Al buscar <code>a.kind</code> se revisan primero los atributos propios de <code>a</code>, no se encuentra <code>kind</code> y se pasa a la clase: ${dA}. <code>b.kind = "robot"</code> no cambia la clase; le da a <code>b</code> un atributo de instancia propio, que oculta el de la clase. Así, <code>b.kind</code> es ${dB} y <code>Dog.kind</code> sigue siendo ${dC}. La figura dibuja la clase con su atributo sobre los dos perros.</p>
<p>Usa atributos de clase para constantes compartidas por todas las instancias. Un atributo de clase que sea una lista también se comparte, así que <code>self.items.append(x)</code> sobre él cambiaría el de todas las instancias: dale a cada instancia su propia lista en <code>__init__</code>.</p>`,
    cam: cam('dogs'), lit: 'dogsH', look: {}, scene: 'dogs',
    fig: "La clase y dos perros",
  },
  {
    kicker: '6.4', title: "Herencia", sub: "una clase construida sobre otra",
    body: `
      <p class="lede">Una clase puede <b>heredar</b> de otra: <code>class Square(Shape)</code> obtiene todos los métodos de Shape, y puede añadir los suyos o <b>sobrescribirlos</b> con versiones nuevas.</p>
${pre(T.shapes.code)}
${outPre(T.shapes)}
<p><code>Square.__init__</code> llama a <code>super().__init__("square")</code> para ejecutar la inicialización de Shape sobre el mismo objeto, y luego añade <code>side</code>. La figura capta ese momento: dos marcos de <code>__init__</code> en la pila, ambos con <code>self</code> apuntando al único objeto nuevo.</p>
<p><code>s.describe()</code> no está en Square, así que Python lo encuentra en Shape. Dentro de él, <code>self.area()</code> vuelve a buscar <code>area</code> en el objeto, empezando por su propia clase, Square, y encuentra la versión sobrescrita: ${outLines(T.shapes)[0]}. Que el método de Shape llame a la versión correcta para cada tipo de figura es el <b>polimorfismo</b>.</p>
${pre(T.mro.code)}
${outPre(T.mro)}
<p>Una B es una A: <code>isinstance(B(), A)</code> es ${mro[1]}. Lo contrario es ${mro[3]}. Usa la herencia para relaciones “es un”; para “tiene un” (un auto tiene un motor), guarda el otro objeto como atributo.</p>`,
    cam: cam('shapes', 0, 0.1, 31), lit: 'shapesF', look: {}, scene: 'shapes',
    fig: "super().__init__ sobre el mismo objeto",
  },
  {
    kicker: '6.5', title: "Manejo de excepciones", sub: "try y except",
    body: `
      <p class="lede">Un error en tiempo de ejecución lanza una <b>excepción</b>, que termina el programa a menos que algo la capture. El código que podría fallar va en un bloque <code>try</code>; un bloque <code>except</code> para ese tipo de excepción se ejecuta si ocurre.</p>
${pre(T.catch.code)}
${outPre(T.catch)}
<p><code>int("x")</code> lanza un <code>ValueError</code>. El resto del bloque <code>try</code> se omite, se ejecuta el <code>except</code> correspondiente y el ciclo continúa, así que el total es ${outLines(T.catch).at(-1)}. La línea iluminada de la figura salta de la línea que falla directo a <code>except</code>.</p>
${pre(T.finally.code)}
${outPre(T.finally)}
<p>Un bloque <code>finally</code> siempre se ejecuta, incluso cuando el <code>try</code> hace return: cada llamada imprime “checked” antes de que regrese su valor, así que ambas líneas aparecen antes de ${fin.at(-1)}. (Un bloque <code>else</code>, después de los except, se ejecuta solo si no se lanzó nada.)</p>
${pre(T.uncaught.code)}
${outPre(T.uncaught)}
<p>Captura solo las excepciones que esperas y puedes manejar, por su nombre: aquí el error es un <code>IndexError</code>, que <code>except KeyError</code> no reconoce, así que queda sin capturar. Un <code>except:</code> a secas también ocultaría errores reales.</p>`,
    cam: cam('catch'), lit: 'catchC', look: {}, scene: 'catch',
    fig: "Omitir lo que falla",
  },
  {
    kicker: '6.6', title: "Lanzar excepciones", sub: "rechazar datos incorrectos",
    body: `
      <p class="lede">Tu propio código puede señalar un error con <code>raise</code>, indicando un tipo de excepción y un mensaje. Termina la función de inmediato, como <code>return</code>, pero quien llama recibe una excepción en lugar de un valor.</p>
${pre(T.raise.code)}
${outPre(T.raise)}
<p>La primera llamada devuelve 7. La segunda pide más que el saldo, así que <code>withdraw</code> lanza un <code>ValueError</code>: su marco desaparece, la asignación a <code>left</code> nunca ocurre y el <code>except</code> de quien llama la captura. <code>as e</code> enlaza la excepción, e imprimirla da su mensaje. <code>left</code> sigue siendo ${outLines(T.raise).at(-1)}.</p>
<p>Lanzar una excepción es mejor que devolver un valor especial como −1, que quien llama puede olvidar revisar. Elige el tipo adecuado: <code>ValueError</code> para un valor incorrecto, <code>TypeError</code> para un tipo incorrecto. Un programa puede definir las suyas, como una clase que hereda de <code>Exception</code>.</p>`,
    cam: cam('raise'), lit: 'raiseF', look: {}, scene: 'raise',
    fig: "Una excepción, capturada por quien llama",
  },
  {
    kicker: '6.7', title: "Todo es un objeto", sub: "incluidas las funciones y las clases",
    body: `
      <p class="lede">En Python todo valor es un objeto con un tipo: los enteros y las cadenas, y también las funciones y las clases. Por eso una sola imagen, nombres con flechas hacia objetos, ha descrito todos los programas de este libro.</p>
${pre(T.objects.code)}
${outPre(T.objects)}
<p>El tipo de <code>p</code> es la clase ${ty0}. Se puede añadir un atributo a un objeto después de crearlo, como aquí <code>p.name</code> (es posible, aunque definir todos los atributos en <code>__init__</code> es más claro). <code>f = len</code> crea otro nombre para la función integrada, cuyo tipo es ${ty1}; <code>f(p.name)</code> la llama y da ${ln}. La clase <code>Pet</code> es en sí un objeto, de tipo ${ty2}.</p>
${pre(T.attrs.code)}
${outPre(T.attrs)}
<p>Incluso un entero tiene métodos. <code>dir(x)</code> lista los atributos de un objeto y <code>help(x)</code> los explica: la forma más rápida de saber qué puede hacer un objeto desconocido.</p>`,
    cam: cam('objects'), lit: 'objectsH', look: {}, scene: 'objects',
    fig: "Un objeto, una función, una clase",
  },
];

export const PLATES = M.SCENES.reduce((o, k) => ({ ...o, ...memPlates(k, T[k], M.U) }), {});
