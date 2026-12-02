// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const code = lines => `<pre class="code">${lines.map(l => l.replace(/&/g, '&amp;').replace(/</g, '&lt;')).join('\n')}</pre>`;
const n = x => x.toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Concurrencia", sub: "hilos: varios flujos de control en un proceso",
    body: `
      <p class="lede">Un servidor web atiende miles de peticiones a la vez; un juego simula la física mientras dibuja. Una forma de hacer varias cosas a la vez es con varios procesos. A menudo es mejor tener varios <b>hilos</b> dentro de uno solo.</p>
      <p>Un hilo es un flujo de control: tiene su propio contador de programa, sus registros y su pila. Los hilos de un proceso comparten todo lo demás:</p>
      ${tbl(["compartido por todos los hilos", "propio de cada hilo"], [[M.SHARED.join(', '), M.OWN.join(', ')]])}
      <p>Esa compartición es el punto. Los hilos intercambian datos con solo leer y escribir las mismas variables, sin el kernel de por medio, y en una máquina con varios núcleos realmente se ejecutan al mismo tiempo (en la figura, uno por núcleo).</p>
      <p>También es el peligro. Cuando dos hilos usan los mismos datos al mismo tiempo, el resultado puede depender de exactamente cómo se intercalen sus instrucciones, algo que ni el programador ni el programa controlan: el planificador puede cambiar de hilo después de cualquier instrucción.</p>
      <p>En Linux y macOS, los programas crean hilos con los hilos POSIX (<code>pthread_create</code>); un hilo termina y se recoge con <code>pthread_join</code>, de forma muy parecida a como se hace con un proceso hijo mediante <code>wait</code>.</p>`,
    cam: { target: [ST.threads + 0.8, 2.4, 0], az: -18, el: 14, dist: 32 }, lit: 'p_stacks', look: {}, scene: 'sc_threads',
    fig: "Dos hilos, un espacio de direcciones",
  },
  {
    kicker: "5.1 · Carreras", title: "Una condición de carrera", sub: "counter = counter + 1 son tres instrucciones",
    body: `
      <p class="lede">Dos hilos suman cada uno 1 a un contador compartido. Empieza en ${M.START}. Debería terminar en ${M.WANT}.</p>
      <p>En x86 el compilador convierte <code>counter = counter + 1</code> en tres instrucciones: cargar el contador en un registro, sumar 1 y guardarlo de nuevo.</p>
      ${code(M.ASM)}
      <p>La figura ejecuta un intercalado. El hilo 1 es sacado de la CPU (una interrupción del temporizador) después de su suma, antes de su almacenamiento:</p>
      ${tbl(['step', 'thread', 'instruction', "eax (1)", "eax (2)", 'counter'], M.STEPS.map((st, i) => [i + 1, st.th, `<code>${M.ASM[st.ins]}</code>`, st.eax1 ?? '—', st.eax2 ?? '—', st.mem]))}
      <p>Ambos hilos leyeron ${M.START}, ambos calcularon ${M.START + 1}, ambos guardaron ${M.START + 1}. El contador termina en ${M.FINAL}: se pierde una actualización.</p>
      <p>Esta es una <b>condición de carrera</b>: el resultado depende del momento en que ocurren las cosas. El código que toca el contador compartido es una <b>sección crítica</b>, y necesita <b>exclusión mutua</b>: como máximo un hilo dentro a la vez.</p>
      <p>Si ejecutas dos hilos que suman 1 cada uno un millón de veces, el total suele quedar muy por debajo de ${n(2 * M.LOOP)}, y es distinto en cada ejecución. Un error que aparece solo a veces, y desaparece bajo un depurador, es la firma de una carrera.</p>`,
    cam: { target: [ST.race - 2.0, 2.2, 0], az: -4, el: 10, dist: 42 }, lit: 'p_counter', look: {}, scene: 'sc_race',
    fig: "Una actualización perdida",
  },
  {
    kicker: "5.2 · Candados", title: "Candados", sub: "un hilo en la sección crítica",
    body: `
      <p class="lede">Un <b>candado</b> (o mutex) es una variable que está libre o tomada. Un hilo llama a <code>lock()</code> antes de su sección crítica y a <code>unlock()</code> después; mientras un hilo lo tiene, cualquier otro que llame a <code>lock()</code> espera.</p>
      ${code(['pthread_mutex_lock(&m);', "counter = counter + 1;    // the critical section", 'pthread_mutex_unlock(&m);'])}
      <p>Un candado no se puede construir solo con cargas y almacenamientos ordinarios: “revisar la bandera y luego activarla” es en sí una carrera, porque dos hilos pueden verla libre. El hardware ofrece una instrucción <b>atómica</b> que lee y escribe en un solo paso indivisible. <b>Test-and-set</b> (un intercambio atómico, <code>xchg</code> en x86) guarda un valor nuevo y devuelve el anterior:</p>
      ${code(M.TAS)}
      <p>Si <code>TestAndSet</code> devuelve 0, el candado estaba libre y este hilo ya lo tiene. Si devuelve 1, otro lo tiene, y el hilo lo intenta otra vez. En la figura el hilo A tiene el candado; B llega y <b>gira</b> (espera activa); cuando A lo libera, el siguiente test-and-set de B entra.</p>
      <p>Un candado de espera activa es correcto, pero puede desperdiciar toda una rebanada de tiempo girando, sobre todo en un solo núcleo, donde quien lo tiene ni siquiera puede ejecutarse para liberarlo. Los mutex reales giran brevemente y luego piden al kernel que duerma al hilo hasta que el candado esté libre (en Linux con la llamada al sistema <code>futex</code>).</p>
      <p>Un buen candado ofrece exclusión mutua, <b>equidad</b> (ningún hilo espera para siempre) y poco gasto adicional.</p>`,
    cam: { target: [ST.lock - 1.8, 3.0, 0], az: -6, el: 8, dist: 42 }, lit: 'p_lockflag', look: {}, scene: 'sc_lock',
    fig: "Un candado de espera activa",
  },
  {
    kicker: "5.3 · Variables de condición", title: "Esperar una condición", sub: "el búfer acotado",
    body: `
      <p class="lede">Los candados impiden que los hilos se ejecuten al mismo tiempo. A menudo un hilo también necesita esperar hasta que algo sea verdad: el búfer tiene espacio, los datos llegaron.</p>
      <p>El caso clásico es el <b>búfer acotado</b>, el problema del productor y el consumidor: un hilo mete elementos en un búfer de tamaño fijo (${M.SLOTS} ranuras en la figura), otro los saca. Una tubería (capítulo 2) es uno.</p>
      <p>Una <b>variable de condición</b> es una cola de hilos dormidos. <code>wait(&amp;cv, &amp;m)</code> libera el candado <code>m</code> y duerme, de forma atómica, y vuelve a tomar el candado antes de regresar; <code>signal(&amp;cv)</code> despierta a un hilo dormido. Con dos de ellas, <code>notFull</code> y <code>notEmpty</code>:</p>
      ${code(M.PC_CODE)}
      <p><code>get()</code> es la imagen en espejo: espera en <code>notEmpty</code> mientras <code>count == 0</code>, toma un elemento y hace signal en <code>notFull</code>.</p>
      <p>Dos reglas que sigue toda versión correcta:</p>
      <ul>
        <li><b>Mantén el candado</b> mientras revisas y cambias <code>count</code>; la condición también son datos compartidos.</li>
        <li><b>Revisa en un <code>while</code>, no en un <code>if</code>.</b> Un signal solo dice que la condición era verdadera en algún momento. Cuando el hilo despertado vuelve a tener el candado, otro hilo pudo haber tomado la ranura, así que debe revisar de nuevo.</li>
      </ul>
      <p>En la figura el productor llena el búfer y duerme en <code>notFull</code>; el consumidor lo vacía, haciendo signal a medida que avanza, y duerme en <code>notEmpty</code> cuando está vacío. Un hilo dormido no usa CPU, a diferencia de uno que gira.</p>`,
    cam: { target: [ST.cv, 2.2, 0], az: -4, el: 12, dist: 36 }, lit: 'p_buffer', look: {}, scene: 'sc_cv',
    fig: "Un búfer acotado",
  },
  {
    kicker: "5.4 · Semáforos", title: "Semáforos", sub: "un contador que puede hacer esperar a los hilos",
    body: `
      <p class="lede">El <b>semáforo</b> de Dijkstra (década de 1960) reúne un candado y una condición en un solo entero con dos operaciones.</p>
      <ul>
        <li><code>sem_wait(&amp;s)</code> (la P de Dijkstra): decrementa <code>s</code>; si ahora es negativo, duerme.</li>
        <li><code>sem_post(&amp;s)</code> (la V): incrementa <code>s</code>; si algún hilo duerme, despierta a uno.</li>
      </ul>
      <p>Su valor inicial dice para qué sirve:</p>
      ${tbl(["empieza en", 'use', "significa"], [['1', "un candado", "un hilo a la vez"], ['0', 'ordering', "esperar hasta que otro hilo haga post: “B después de A”"], ['N', "N recursos", "como máximo N hilos los usan a la vez"]])}
      <p>En la figura un semáforo empieza en ${M.SEM0}, que representa ${M.SEM0} conexiones a una base de datos, y llegan ${M.WORKERS} hilos, uno por paso de tiempo, cada uno con una conexión durante ${M.HOLD} pasos. Los primeros ${M.SEM0} entran de inmediato. El 4.º y el 5.º se bloquean en <code>sem_wait</code> hasta que un <code>sem_post</code> libera una conexión:</p>
      ${tbl(['thread', ...Array.from({ length: M.WORKERS }, (_, i) => i + 1)], [['arrives', ...M.SEMT.start.map((_, i) => i)], ["obtiene una conexión", ...M.SEMT.start], ['waits', ...M.SEMT.start.map((b, i) => b - i)]])}
      <p>El búfer acotado puede escribirse con tres semáforos: <code>empty</code> (empieza en ${M.SLOTS}, ranuras libres), <code>full</code> (empieza en 0, ranuras llenas) y un candado (empieza en 1).</p>`,
    cam: { target: [ST.sem - 1.6, 2.8, 0], az: -3, el: 8, dist: 44 }, lit: 'p_semval', look: {}, scene: 'sc_sem',
    fig: "Un semáforo de tres",
  },
  {
    kicker: "5.5 · Interbloqueo", title: "Interbloqueo", sub: "todos esperando a todos",
    body: `
      <p class="lede">El hilo 1 tiene el candado L1 y quiere L2. El hilo 2 tiene L2 y quiere L1. Ninguno puede avanzar, jamás.</p>
      ${code(M.DEAD_CODE.flat())}
      <p>Esto solo ocurre con un intercalado desafortunado: si el hilo 1 toma ambos candados antes de que el hilo 2 empiece, todo va bien. Eso hace que los interbloqueos sean raros en las pruebas y reales en producción.</p>
      <p>Coffman, Elphick y Shoshani (1971) mostraron que el interbloqueo necesita las cuatro condiciones siguientes a la vez:</p>
      ${tbl(['condition', 'meaning'], M.COFFMAN)}
      <p>Así que quitar cualquiera de ellas lo evita. El objetivo más práctico es la cuarta: poner los candados en un <b>orden total</b> y hacer que todos los hilos los tomen en ese orden. En la segunda mitad de la figura ambos hilos toman primero L1; el hilo 2 simplemente espera a L1, el hilo 1 obtiene ambos, termina y los libera, y no puede formarse ningún ciclo. (Los programas grandes ordenan los candados por regla, por ejemplo por su dirección de memoria.)</p>
      <p>Otros remedios: tomar todos los candados a la vez bajo un candado más (rompe retener y esperar), o usar <code>trylock</code> y retroceder, soltando lo que tienes si el siguiente candado está ocupado (rompe la no expropiación, con el riesgo de un <b>livelock</b>: hilos que retroceden una y otra vez al mismo ritmo). Algunos sistemas en cambio detectan un ciclo y se recuperan, por ejemplo una base de datos que aborta una transacción.</p>`,
    cam: { target: [ST.dead - 1.0, 1.6, 0], az: -4, el: 34, dist: 34 }, lit: 'p_cycle', look: {}, scene: 'sc_dead',
    fig: "Un interbloqueo y su solución",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  p_shared: { text: "El código, las variables globales, el heap y los archivos abiertos son compartidos por todos los hilos del proceso.", facts: () => M.SHARED.map((x, i) => [i + 1, x]) },
  p_stacks: { text: "Cada hilo tiene su propia pila para sus propias llamadas y variables locales.", facts: () => [['threads', 2], ['stacks', 2]] },
  p_twopcs: { text: "Dos hilos, aquí en dos núcleos, cada uno con su propio contador de programa y sus propios registros.", facts: () => M.OWN.map((x, i) => [i + 1, x]) },
  p_t1: { text: "El incremento del hilo 1: cargar, sumar, guardar.", facts: s => { const k = M.raceAt(at(s, 'k_race')).k; const st = M.STEPS[k - 1]; return [['eax', st?.eax1 ?? '—']]; } },
  p_t2: { text: "El incremento del hilo 2: las mismas tres instrucciones.", facts: s => { const k = M.raceAt(at(s, 'k_race')).k; const st = M.STEPS[k - 1]; return [['eax', st?.eax2 ?? '—']]; } },
  p_counter: { text: "El contador compartido. Cada hilo lo cargó antes de que el otro guardara, así que se pierde un incremento.", facts: s => { const k = M.raceAt(at(s, 'k_race')).k; return [['value', k ? M.STEPS[k - 1].mem : M.START], ["debería ser", M.WANT]]; } },
  p_csec: { text: "La sección crítica: solo quien tiene el candado puede estar dentro.", facts: s => [['inside', M.holder(M.lockAt(at(s, 'k_lock'))) ?? 'nobody']] },
  p_lockflag: { text: "La bandera del candado. Test-and-set la lee y la pone en 1 en un solo paso atómico.", facts: s => [['flag', M.holder(M.lockAt(at(s, 'k_lock'))) ? 1 : 0]] },
  p_tascode: { text: "Un candado de espera activa: repite test-and-set hasta que devuelva 0.", facts: () => [["instrucción x86", 'xchg']] },
  p_buffer: { text: "El búfer acotado: count dice cuántas ranuras están llenas.", facts: s => [['count', Math.round(M.cvAt(at(s, 'k_cv')).n)], ['slots', M.SLOTS]] },
  p_producer: { text: "El productor duerme en notFull mientras el búfer está lleno.", facts: s => [["su estado", M.cvAt(at(s, 'k_cv')).full ? 'asleep' : 'producing']] },
  p_consumer: { text: "El consumidor duerme en notEmpty mientras el búfer está vacío.", facts: s => [["su estado", M.cvAt(at(s, 'k_cv')).empty ? 'asleep' : 'consuming']] },
  p_putcode: { text: "put(): la espera está en un ciclo while, bajo el candado.", facts: () => [['wakes', 'notEmpty']] },
  p_semval: { text: "El valor del semáforo: conexiones libres. sem_wait toma una o se bloquea; sem_post devuelve una.", facts: s => [['value', M.semValue(M.semAt(at(s, 'k_sem')).beat)]] },
  p_workers: { text: "Cinco hilos comparten tres conexiones: dos deben esperar.", facts: () => M.SEMT.start.map((b, i) => [`thread ${i + 1}`, `waits ${b - i}`]) },
  p_locks: { text: "Dos candados, cada uno en poder de un solo hilo como máximo.", facts: () => [['locks', 2]] },
  p_dthreads: { text: "Dos hilos, cada uno necesita ambos candados.", facts: s => [['order', M.deadAt(at(s, 'k_dead')).half ? "ambos primero L1" : 'opposite']] },
  p_cycle: { text: "Retiene y espera. Un ciclo entre ellos es un interbloqueo.", facts: s => [['cycle', M.deadAt(at(s, 'k_dead')).half ? 'none' : 'yes']] },
};
