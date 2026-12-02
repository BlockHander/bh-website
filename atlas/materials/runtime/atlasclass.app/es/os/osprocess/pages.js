// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const code = lines => `<pre class="code">${lines.map(l => l.replace(/&/g, '&amp;').replace(/</g, '&lt;')).join('\n')}</pre>`;
const s0 = M.spaceAt(0);

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Procesos", sub: "un programa en ejecución",
    body: `
      <p class="lede">Un programa es un archivo de instrucciones que está en el disco. Un <b>proceso</b> es ese programa en ejecución: cargado en memoria, con el estado de una CPU y con el kernel llevando su registro.</p>
      <p>Ejecuta el mismo programa dos veces y tendrás dos procesos de un solo programa, cada uno con su propia memoria y su propio lugar en el código.</p>
      <p>Un proceso se compone de:</p>
      <ul>
        <li>su <b>espacio de direcciones</b>, la memoria que puede ver. En la figura (un espacio de juguete de ${M.SPACE_KB} KB) el <b>código</b> está abajo, luego los <b>datos</b> (variables globales), luego el <b>heap</b>, que crece hacia arriba cuando el programa llama a <code>malloc</code>. La <b>pila</b> empieza arriba y crece hacia abajo, un marco por cada llamada a función. El espacio entre ellos está libre;</li>
        <li>sus <b>registros</b>, sobre todo el <b>contador de programa</b> (PC: la siguiente instrucción) y el <b>apuntador de pila</b> (SP: la cima de la pila);</li>
        <li>sus <b>archivos abiertos</b>, numerados con enteros pequeños. Todo proceso empieza con 0 (entrada estándar), 1 (salida estándar) y 2 (error estándar).</li>
      </ul>
      <p>El heap y la pila crecen uno hacia el otro. En la figura cada uno crece ${M.HEAP_GROW} KB y regresa; en reposo el hueco libre es de ${M.FREE_KB(s0).toFixed(0)} KB. Un espacio de direcciones real de 64 bits es tan grande que prácticamente nunca se encuentran; antes se acaba la memoria física.</p>`,
    cam: { target: [ST.space + 0.6, 2.6, 0], az: -14, el: 12, dist: 34 }, lit: 'p_heap', look: {}, scene: 'sc_space',
    fig: "Un espacio de direcciones",
  },
  {
    kicker: "2.1 · Estados", title: "En ejecución, listo, bloqueado", sub: "dónde puede estar un proceso",
    body: `
      <p class="lede">En un núcleo de CPU solo se ejecuta un proceso a la vez. Los demás esperan, y importa a qué esperan.</p>
      <ul>
        <li><b>En ejecución:</b> en la CPU, ejecutando instrucciones.</li>
        <li><b>Listo:</b> podría ejecutarse ahora mismo, pero otro proceso tiene la CPU.</li>
        <li><b>Bloqueado</b> (o en espera): no puede ejecutarse hasta que ocurra algo, normalmente que termine una petición de E/S.</li>
      </ul>
      <p>La figura sigue a un proceso en sus movimientos:</p>
      ${tbl(['from', 'to', 'because'], M.TOUR.filter(([a, b]) => a !== b))}
      <p>Solo el planificador pasa un proceso de listo a en ejecución. Estar bloqueado no es tiempo perdido para la máquina: mientras este proceso espera al disco, lo que toma milisegundos, el planificador ejecuta uno listo. Un proceso nunca pasa directo de bloqueado a en ejecución; cuando termina su E/S se reúne con los procesos listos y espera su turno.</p>
      <p>Otros dos estados enmarcan la vida de un proceso: estar siendo creado y haber terminado sin que lo hayan limpiado todavía (un <b>zombi</b>, página 2.4).</p>`,
    cam: { target: [ST.states, 0.8, 0], az: -4, el: 42, dist: 34 }, lit: 'p_proc', look: {}, scene: 'sc_states',
    fig: "Los estados de un proceso",
  },
  {
    kicker: "2.2 · Cambio de contexto", title: "El PCB y el cambio de contexto", sub: "cómo se pausa y se reanuda un proceso",
    body: `
      <p class="lede">Para que un proceso pueda detenerse en medio de cualquier cosa y después continuar como si nada hubiera pasado, el kernel debe guardar exactamente dónde estaba.</p>
      <p>El kernel mantiene un <b>bloque de control de proceso</b> (PCB) por cada proceso. En Linux se llama <code>task_struct</code>. Contiene:</p>
      <ul>${M.PCB_FIELDS.map(f => `<li>${f};</li>`).join('')}</ul>
      <p>Un <b>cambio de contexto</b> del proceso A al proceso B ocurre dentro del kernel, tras una interrupción del temporizador o una llamada al sistema que se bloquea:</p>
      <ol>
        <li>guardar los registros de A (entre ellos el PC y el SP) en el PCB de A;</li>
        <li>marcar A como listo (o bloqueado);</li>
        <li>cargar los registros guardados de B desde el PCB de B a la CPU, y cambiar a la tabla de páginas de B;</li>
        <li>regresar del kernel: la CPU continúa en el PC guardado de B.</li>
      </ol>
      <p>En la figura (valores de registros hipotéticos), los ${M.REGS.join(', ')} de A pasan a su PCB, y los de B salen del suyo. B continúa en <code>pc = ${M.PCB_B.regs[0]}</code>, la instrucción donde se detuvo.</p>
      <p>Un cambio toma microsegundos, pero es puro gasto: ningún programa avanza durante él, y después B encuentra las cachés de la CPU llenas de datos de A. Esa es una razón por la que las rebanadas de tiempo duran milisegundos y no microsegundos.</p>`,
    cam: { target: [ST.ctx, 2.6, 0], az: -4, el: 12, dist: 40 }, lit: 'p_cpuregs', look: {}, scene: 'sc_ctx',
    fig: "Un cambio de contexto",
  },
  {
    kicker: "2.3 · fork()", title: "Crear un proceso", sub: "fork() se llama una vez y regresa dos veces",
    body: `
      <p class="lede">En los sistemas tipo Unix (Linux, macOS) cada proceso nuevo se crea copiando uno existente.</p>
      ${code(M.FORK_CODE)}
      <p><code>fork()</code> crea un <b>hijo</b> que es una copia del <b>padre</b>: el mismo código, una copia de su memoria (las variables, el heap, la pila), los mismos archivos abiertos y el mismo lugar en el programa. Luego ambos continúan desde el regreso de <code>fork()</code>. La única diferencia es lo que devuelve:</p>
      <ul>
        <li>en el padre, el ID de proceso del hijo (aquí ${M.CHILD});</li>
        <li>en el hijo, 0;</li>
        <li>si no se pudo crear ningún hijo, −1 en el padre.</li>
      </ul>
      <p>Así que el <code>if</code> manda a cada proceso por su camino. El hijo suma 1 a <b>su copia</b> de <code>x</code> e imprime ${M.X0 + 1}; la <code>x</code> del padre sigue valiendo ${M.X0}. Después del fork no comparten memoria.</p>
      <p>Qué línea se imprime primero depende del planificador: cualquier orden es una salida correcta.</p>
      <p>Cada fork duplica los procesos que ejecutan el código posterior. Tres llamadas a <code>fork()</code> seguidas, cada una hecha por todos los procesos que existen en ese momento, dejan ${M.forks(3)} procesos. (La copia es más barata de lo que parece: el kernel comparte la memoria y copia una página solo cuando uno de los lados escribe en ella, lo que se llama <b>copia al escribir</b>.)</p>`,
    cam: { target: [ST.fork - 1.4, 2.4, 0], az: -4, el: 12, dist: 46 }, lit: 'p_child', look: {}, scene: 'sc_fork',
    fig: 'fork()',
  },
  {
    kicker: "2.4 · exec() y wait()", title: "Ejecutar un programa nuevo", sub: "cómo un shell ejecuta un comando",
    body: `
      <p class="lede"><code>fork()</code> hace una copia del mismo programa. Para ejecutar un programa <b>distinto</b>, la copia se reemplaza a sí misma.</p>
      <p><code>exec()</code> (en Linux la llamada al sistema <code>execve</code>, detrás de funciones de biblioteca como <code>execvp</code>) carga un programa nuevo en el proceso que llama: código nuevo, datos nuevos, un heap y una pila nuevos. El ID de proceso sigue igual y los archivos abiertos siguen abiertos. Si tiene éxito, <b>nunca regresa</b>: el código que lo llamó ya no existe.</p>
      <p><code>wait()</code> (o <code>waitpid</code>) bloquea al padre hasta que un hijo termina, y recoge su <b>estado de salida</b>. Un shell ejecuta cada comando así:</p>
      ${code(M.SHELL)}
      <ol>${M.EXEC_STEPS.map(s => `<li>${s[0].toUpperCase() + s.slice(1)}.</li>`).join('')}</ol>
      <p>Un hijo que ya terminó pero al que todavía no se le ha hecho wait es un <b>zombi</b>: su memoria se libera, pero su PCB se conserva para que el padre pueda leer su estado de salida. Si el padre termina primero, el hijo huérfano es adoptado (por init, PID 1, o por un “subreaper” designado), que le hace wait.</p>
      <p>Separar fork y exec es lo que permite al shell preparar al hijo entre ambos, por ejemplo dirigiendo su salida estándar a un archivo (<code>ls &gt; out.txt</code>) o a una tubería.</p>`,
    cam: { target: [ST.exec - 1.4, 2.2, 0], az: -4, el: 12, dist: 46 }, lit: 'p_lschild', look: {}, scene: 'sc_exec',
    fig: "fork, exec, wait",
  },
  {
    kicker: "2.5 · Tuberías", title: "Procesos que se comunican", sub: "ls | wc -l",
    body: `
      <p class="lede">Los procesos no comparten memoria, así que para trabajar juntos le piden al kernel que lleve datos entre ellos. La forma más simple es una <b>tubería</b> (pipe).</p>
      <p>Una tubería es un búfer dentro del kernel con un extremo de escritura y uno de lectura. El shell ejecuta <code>ls | wc -l</code> creando una tubería, haciendo fork dos veces, dirigiendo la salida estándar de <code>ls</code> al extremo de escritura y la entrada estándar de <code>wc</code> al extremo de lectura, y luego ejecutando cada programa con exec. Ninguno de los dos programas lo sabe; cada uno simplemente escribe o lee como siempre.</p>
      <ul>
        <li>Si la tubería está <b>llena</b>, el escritor se bloquea hasta que el lector saque algo.</li>
        <li>Si la tubería está <b>vacía</b>, el lector se bloquea hasta que el escritor meta algo.</li>
        <li>Cuando todos los extremos de escritura están cerrados, una lectura de una tubería vacía devuelve 0: fin de archivo. Así sabe <code>wc</code> que debe imprimir su cuenta.</li>
      </ul>
      <p>En Linux una tubería guarda ${M.PIPE_BYTES.toLocaleString('en-US')} bytes por omisión (${M.PIPE_PAGES} páginas de ${M.PAGE.toLocaleString('en-US')} bytes). En la figura (${M.SLOTS} ranuras) <code>ls</code> escribe más rápido de lo que <code>wc</code> lee, así que la tubería se llena y <code>ls</code> se bloquea; luego se vacía, y <code>wc</code> espera en la tubería vacía.</p>
      <p>El bloqueo hace la coordinación gratis: el proceso más rápido se pausa, no gira en vacío, y el planificador ejecuta otra cosa. El capítulo 5 construye el mismo tipo de búfer acotado con candados y variables de condición.</p>`,
    cam: { target: [ST.pipe, 1.2, 0], az: -4, el: 22, dist: 44 }, lit: 'p_pipebuf', look: {}, scene: 'sc_pipe',
    fig: "Una tubería",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  p_space: { text: "El espacio de direcciones del proceso: todas las direcciones que puede usar. El código y los datos tienen tamaños fijos; el heap y la pila cambian.", facts: s => { const p = M.spaceAt(at(s, 'k_space')); return [['size', `${M.SPACE_KB} KB (de juguete)`], ["hueco libre", `${(p.stack - p.heap).toFixed(1)} KB`]]; } },
  p_heap: { text: "El heap: la memoria que el programa pide en tiempo de ejecución (malloc, new). Crece hacia las direcciones altas.", facts: s => [["tope del heap", `${M.spaceAt(at(s, 'k_space')).heap.toFixed(1)} KB`]] },
  p_stack: { text: "La pila: un marco por cada llamada a función (locales, la dirección de retorno). Crece hacia las direcciones bajas.", facts: s => [["tope de la pila", `${M.spaceAt(at(s, 'k_space')).stack.toFixed(1)} KB`]] },
  p_regs: { text: "Los registros de la CPU pertenecen al proceso que se ejecuta. El PC apunta a la siguiente instrucción, el SP a la cima de la pila.", facts: () => [['PC', "hacia el código"], ['SP', "hacia la pila"]] },
  p_files: { text: "Archivos abiertos, numerados desde 0. Todo proceso empieza con entrada, salida y error estándar.", facts: () => [['0', 'stdin'], ['1', 'stdout'], ['2', 'stderr']] },
  p_nodes: { text: "Los tres estados. Un proceso por núcleo se ejecuta; los listos esperan la CPU; los bloqueados esperan un evento.", facts: s => [['now', M.statesAt(at(s, 'k_states')).at]] },
  p_edges: { text: "Planificado y expropiado son movimientos del planificador; bloqueado y E/S terminada siguen las peticiones del programa y las interrupciones del dispositivo.", facts: () => [["bloqueado → en ejecución", "nunca directamente"]] },
  p_proc: { text: "Un proceso en su recorrido por los estados.", facts: s => { const p = M.statesAt(at(s, 'k_states')); return [["su estado", p.at], ['why', M.TOUR[p.k][2]]]; } },
  p_cpuregs: { text: "Los registros de la CPU: durante un cambio se guardan en un PCB y se cargan desde otro.", facts: s => { const c = M.ctxAt(at(s, 'k_ctx')); return [['phase', c.load > 0.5 ? 'loaded' : c.save > 0.5 ? "guardados, cargando" : 'saving']]; } },
  p_pcbA: { text: "Un bloque de control de proceso: todo lo que el kernel necesita para pausar este proceso y reanudarlo después.", facts: () => M.PCB_FIELDS.slice(0, 4).map((f, i) => [i + 1, f]) },
  p_pcbB: { text: "El PCB del proceso B contiene los registros guardados cuando B se detuvo por última vez.", facts: () => [['pid', M.PCB_B.pid], ["pc guardado", M.PCB_B.regs[0]]] },
  p_forkcode: { text: "Una llamada a fork(), dos regresos: el if manda al padre y al hijo por caminos distintos.", facts: () => [["en el padre", `fork() = ${M.CHILD}`], ["en el hijo", "fork() = 0"]] },
  p_parent: { text: "El padre continúa después de fork() con el PID del hijo.", facts: () => [['PID', M.PARENT], ['x', M.X0]] },
  p_child: { text: "El hijo: una copia de la memoria, los archivos y la posición del padre, con su propio PID. Sus cambios no llegan al padre.", facts: s => [['PID', M.CHILD], ['x', M.forkAt(at(s, 'k_fork')).child > 0.5 ? M.X0 + 1 : M.X0]] },
  p_shell: { text: "Un shell: lee un comando, hace fork, lo ejecuta con exec en el hijo, espera a que termine y repite.", facts: s => [['step', M.EXEC_STEPS[M.execAt(at(s, 'k_exec')).k]]] },
  p_lschild: { text: "El hijo: el mismo PID antes y después de exec, pero un programa distinto.", facts: s => [['program', M.execAt(at(s, 'k_exec')).k >= 1 ? 'ls' : "shell (copia)"]] },
  p_zombie: { text: "Un zombi conserva solo su estado de salida hasta que su padre le hace wait.", facts: () => [["recogido por", "wait / waitpid"], ["huérfanos adoptados por", "init (PID 1) o un subreaper"]] },
  p_writer: { text: "ls escribe su lista de archivos en la salida estándar, que el shell conectó a la tubería.", facts: s => [["su estado", M.pipeAt(at(s, 'k_pipe')).full ? "bloqueado: tubería llena" : 'writing']] },
  p_reader: { text: "wc -l lee la entrada estándar, conectada a la tubería, y cuenta líneas hasta el fin de archivo.", facts: s => [["su estado", M.pipeAt(at(s, 'k_pipe')).empty ? "bloqueado: tubería vacía" : 'reading']] },
  p_pipebuf: { text: "Una tubería: un búfer acotado en el kernel. Llena, bloquea al escritor; vacía, bloquea al lector.", facts: s => [["valor por omisión de Linux", `${M.PIPE_BYTES.toLocaleString('en-US')} bytes`], ['figure', `${Math.round(M.pipeAt(at(s, 'k_pipe')).fill)} de ${M.SLOTS} ranuras`]] },
};
