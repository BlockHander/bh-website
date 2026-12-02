// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const code = lines => `<pre class="code">${lines.map(l => l.replace(/&/g, '&amp;').replace(/</g, '&lt;')).join('\n')}</pre>`;
const per = 1000 / M.HZ_CHOICES[0], perMax = 1000 / M.HZ_CHOICES.at(-1);

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Qué hace un sistema operativo", sub: "una máquina, muchos programas, cada uno seguro de estar solo",
    body: `
      <p class="lede">Tu laptop tiene un puñado de núcleos de procesador, una memoria y un disco. Ahora mismo ejecuta cientos de programas. Cada uno está escrito como si tuviera toda la máquina para él solo.</p>
      <p>El <b>sistema operativo</b> lo hace verdad lo suficiente. En la figura (hipotética) tres programas se turnan en una CPU, una rebanada a la vez, tan rápido que cada uno parece ejecutarse todo el tiempo. La memoria se divide en marcos: el kernel guarda ${M.MEM.kernel}, cada programa recibe ${M.MEM.each} propios, y ${M.FREE_FRAMES} están libres. El programa que se ejecuta ahora está iluminado en rojo, y su memoria también.</p>
      <p>Ese es el primero de los tres trabajos del sistema operativo, y las tres partes de este libro:</p>
      <ul>
        <li><b>Virtualización.</b> Convertir una CPU en muchas (procesos y planificación, capítulos 2 y 3) y una memoria en muchas privadas (memoria virtual, capítulo 4).</li>
        <li><b>Concurrencia.</b> Dejar que muchas cosas ocurran a la vez sin corromper los datos compartidos: hilos, candados, interbloqueo (capítulo 5).</li>
        <li><b>Persistencia.</b> Guardar los datos con seguridad en dispositivos que sobreviven a la corriente: discos, archivos, recuperación ante fallas (capítulo 6).</li>
      </ul>
      <p>El programa que hace todo esto es el <b>kernel</b>: la parte del sistema operativo que se ejecuta con control total del hardware. Este capítulo trata de cómo conserva ese control mientras se quita del camino.</p>`,
    cam: { target: [ST.share, 1.4, 0], az: -6, el: 30, dist: 38 }, lit: 'p_progs', look: {}, scene: 'sc_share',
    fig: "Tres programas, una máquina",
  },
  {
    kicker: "1.1 · Protección", title: "Modo usuario y modo kernel", sub: "un bit de la CPU decide qué puede hacer el código",
    body: `
      <p class="lede">Si cualquier programa pudiera hacer cualquier cosa, un programa con errores podría borrar el disco, leer la memoria de otro programa o simplemente no devolver nunca la CPU. Por eso el propio hardware impone una frontera.</p>
      <p>La CPU se ejecuta en uno de dos <b>modos</b>. En <b>modo kernel</b> se permite cualquier instrucción. En <b>modo usuario</b> no se permiten las <b>instrucciones privilegiadas</b>: ellas podrían</p>
      <ul>${M.PRIV.map(p => `<li>${p};</li>`).join('')}</ul>
      <p>Los procesadores x86 tienen ${M.RINGS} niveles de privilegio, los anillos 0 a ${M.RINGS - 1}; Linux, Windows y macOS usan solo dos, el anillo ${M.KRING} para el kernel y el anillo ${M.URING} para los programas.</p>
      <p>Un programa en modo usuario que intenta una instrucción privilegiada no logra ejecutarla. En cambio, la CPU <b>cae en una trampa</b> (trap) hacia el kernel, y el kernel normalmente termina el programa (en Linux, con una señal como <code>SIGSEGV</code> o <code>SIGILL</code>). Esa es la primera mitad de la figura.</p>
      <p>La segunda mitad es el camino legal hacia abajo: el programa le <b>pide</b> al kernel con una <b>llamada al sistema</b>. Entra al kernel solo por un punto de entrada que el kernel eligió de antemano, el kernel revisa la petición y hace el trabajo en modo kernel, y luego regresa a modo usuario. Un programa puede pedir cualquier cosa; por sí solo no puede hacer nada.</p>`,
    cam: { target: [ST.modes, 2.2, 0], az: -10, el: 18, dist: 43 }, lit: 'p_wall', look: {}, scene: 'sc_modes',
    fig: "Dos modos, una puerta",
  },
  {
    kicker: "1.2 · Llamadas al sistema", title: "Pedirle al kernel", sub: "read(), paso a paso",
    body: `
      <p class="lede">Cada vez que un programa abre un archivo, envía un paquete, inicia otro programa o pregunta la hora, hace una llamada al sistema. Aquí hay una, <code>read</code>, en Linux sobre una CPU x86-64.</p>
      ${code(M.CODE.filter(Boolean))}
      <ol>${M.STEPS.map(s => `<li>${s[0].toUpperCase() + s.slice(1)}.</li>`).join('')}</ol>
      <p>El programa nunca nombra una dirección dentro del kernel. Nombra un <b>número</b>, y la <b>tabla de trampas</b> del kernel (configurada al arrancar, en la memoria del kernel) dice a dónde va el número de llamada ${M.READ_NO}. Algunos de los números de Linux en x86-64:</p>
      ${tbl(["número de llamada", 'call'] , M.SYSCALLS.map(([n, c]) => [n, `<code>${c}</code>`]))}
      <p>La trampa guarda los registros del programa para que el regreso pueda restaurarlos exactamente. El manejador <b>revisa cada argumento</b> (¿es <code>fd</code> un archivo abierto de este proceso? ¿es <code>buf</code> memoria que el proceso posee?), porque quien llama puede tener errores o ser hostil. El resultado regresa en un registro: aquí <code>n</code>, el número de bytes leídos, ${M.WANT} si se cumplió toda la petición.</p>
      <p>Las funciones de biblioteca como <code>printf</code> o <code>fopen</code> no son llamadas al sistema; son código ordinario que hace llamadas al sistema (<code>write</code>, <code>open</code>) cuando necesita al kernel.</p>`,
    cam: { target: [ST.syscall - 1.4, 2.4, 0], az: -6, el: 16, dist: 46 }, lit: 'p_table', look: {}, scene: 'sc_syscall',
    fig: "Una llamada al sistema",
  },
  {
    kicker: "1.3 · Interrupciones", title: "Recuperar la CPU", sub: "el temporizador y los dispositivos",
    body: `
      <p class="lede">Una llamada al sistema es el programa que elige entrar al kernel. Pero un programa atrapado en un ciclo infinito nunca lo elige. ¿Cómo recupera el kernel la CPU?</p>
      <p>Con una <b>interrupción del temporizador</b>. Al arrancar, el kernel inicia un temporizador de hardware que interrumpe la CPU a un ritmo fijo. Cada interrupción guarda lo que se estaba ejecutando y salta al manejador del kernel, sin importar lo que hacía el programa. Linux se compila con uno de ${M.HZ_CHOICES.join(', ').replace(/, (\d+)$/, ' or $1')} ticks por segundo, es decir, un tick cada ${per} ms hasta cada ${perMax} ms.</p>
      <p>En la figura el temporizador corre a ${M.HZ} por segundo, un tick cada ${M.TICK_MS} ms. El programa A tiene una rebanada de tiempo de ${M.QUANTUM_TICKS} ticks, ${M.QUANTUM_MS} ms. En cada tick el kernel se ejecuta un momento, ve que A aún tiene tiempo y le devuelve el control. En el tick que termina la rebanada el kernel <b>cambia</b> al programa B. Eso es la <b>expropiación</b>: un programa pierde la CPU sin cederla.</p>
      <p>Los dispositivos también interrumpen. Un disco que termina una lectura, una tarjeta de red que recibe un paquete, una tecla presionada: cada uno genera una interrupción, y el manejador del kernel despierta al programa que esperaba.</p>
      ${tbl(["vía de entrada", "causado por", 'example'], [["llamada al sistema", "el programa, a propósito", "<code>read</code>, <code>fork</code>"], ["excepción (falla)", "el programa, por accidente", "división entre cero, una dirección inválida"], ['interrupt', "hardware, en cualquier momento", "el temporizador, un disco, un teclado"]])}
      <p>Estas tres son las únicas vías de entrada al kernel. Entre ellas, el kernel siempre recupera el control.</p>`,
    cam: { target: [ST.timer, 1.8, 0], az: -2, el: 10, dist: 54 }, lit: 'p_ticks', look: {}, scene: 'sc_timer',
    fig: "Ticks del temporizador",
  },
  {
    kicker: "1.4 · Arranque", title: "Del encendido a un shell", sub: "cada etapa carga la siguiente",
    body: `
      <p class="lede">Cuando se enciende la corriente, la memoria está vacía y no hay kernel. Algo tiene que cargarlo.</p>
      ${tbl(['stage', "qué hace"], M.BOOT)}
      <p>El <b>firmware</b> vive en un chip de la tarjeta madre, así que ya está ahí al encender. En las PC modernas es <b>UEFI</b> (las PC más viejas usaban BIOS). Revisa el hardware y encuentra un <b>cargador de arranque</b> en el disco (GRUB en muchos sistemas Linux), que carga el <b>kernel</b> en memoria y salta a él.</p>
      <p>El kernel arranca en modo kernel y prepara todo en lo que se apoyan las páginas siguientes:</p>
      <ul>${M.KERNEL_DOES.map(k => `<li>${k};</li>`).join('')}</ul>
      <p>El primer proceso, <b>init</b>, recibe el ID de proceso 1 (en la mayoría de los sistemas Linux de hoy es <code>systemd</code>). Es el primer código que se ejecuta en modo usuario, y todos los demás procesos descienden de él.</p>
      <p>El orden importa. La tabla de trampas y el temporizador se instalan <b>antes</b> de que corra cualquier programa, de modo que cuando existe código de usuario el kernel ya es dueño de todas las vías de regreso.</p>`,
    cam: { target: [ST.boot, 1.6, 0], az: -4, el: 20, dist: 62 }, lit: 'p_stages', look: {}, scene: 'sc_boot',
    fig: "La secuencia de arranque",
  },
  {
    kicker: "1.5 · Diseño del kernel", title: "Kernels monolíticos y microkernels", sub: "cuánto pertenece al modo kernel",
    body: `
      <p class="lede">Todo lo que se ejecuta en modo kernel puede hacer fallar o comprometer toda la máquina. Entonces, ¿cuánto debe haber ahí?</p>
      <p>Un <b>kernel monolítico</b> pone todos los servicios en el espacio del kernel: ${M.MONO.join(', ')}. Una petición entra al kernel una vez y sale una vez; adentro, los servicios se llaman entre sí como funciones ordinarias. Es rápido, y es lo que hace Linux (puede cargar controladores como <b>módulos</b> mientras se ejecuta, pero aun así corren en modo kernel).</p>
      <p>Un <b>microkernel</b> conserva solo lo mínimo en modo kernel (${M.MICRO_K.join(', ')}) y ejecuta el resto, como el ${M.MICRO_U.join(', ')}, como procesos de usuario ordinarios que se comunican con mensajes. Un controlador que falla es solo un proceso que se puede reiniciar. MINIX 3 y seL4 son microkernels; el kernel de seL4 tiene una prueba verificada por máquina de que su código coincide con su especificación.</p>
      <p>El costo son los cruces de frontera. En la figura (un camino simplificado) una lectura de archivo en el kernel monolítico cruza la línea usuario–kernel ${M.CROSS_MONO} veces. En el microkernel son ${M.MESSAGES} mensajes (aplicación al servidor de archivos, servidor de archivos al controlador y de regreso, servidor de archivos a la aplicación), cada uno hacia dentro y fuera del kernel: ${M.CROSS_MICRO} cruces.</p>
      <p>Los sistemas reales mezclan los dos. El kernel de macOS, XNU, combina el microkernel Mach con código BSD en un solo espacio de direcciones del kernel; Windows también ejecuta la mayoría de los servicios en modo kernel. Sea cual sea el diseño, el resto de este libro son los mismos tres trabajos: virtualizar, coordinar, persistir.</p>`,
    cam: { target: [ST.designs, 1.8, 0], az: -4, el: 16, dist: 64 }, lit: 'p_micro', look: {}, scene: 'sc_designs',
    fig: "Dos diseños de kernel",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  p_cpu: { text: "Un núcleo de CPU ejecuta un solo flujo de instrucciones a la vez. El kernel lo cambia entre programas con la rapidez suficiente para que parezca que todos corren a la vez.", facts: s => [['running', M.PROGS[M.shareAt(at(s, 'k_share')).run]]] },
  p_progs: { text: "Tres programas, cada uno escrito como si fuera dueño de la CPU y de toda la memoria. El sistema operativo virtualiza ambas.", facts: s => [["se ejecuta ahora", M.PROGS[M.shareAt(at(s, 'k_share')).run]], ['waiting', M.PROGS.length - 1]] },
  p_memory: { text: "La memoria dividida en marcos: los del kernel y luego la región privada de cada programa. Un programa no puede tocar los marcos de otro.", facts: () => [['frames', M.MEM.frames], ['kernel', M.MEM.kernel], ["cada programa", M.MEM.each], ['free', M.FREE_FRAMES]] },
  p_disk: { text: "Almacenamiento persistente: conserva los datos sin corriente. Los programas llegan a él solo a través del sistema de archivos del kernel.", facts: () => [['job', 'persistence']] },
  p_userspace: { text: "Modo usuario: solo instrucciones ordinarias. Aquí se ejecutan los programas.", facts: () => [["anillo x86", M.URING]] },
  p_kernelspace: { text: "Modo kernel: toda instrucción permitida, todo dispositivo y toda la memoria al alcance.", facts: () => [["anillo x86", M.KRING]] },
  p_gate: { text: "Una llamada al sistema entra al kernel solo por los puntos de entrada que el kernel eligió al arrancar.", facts: () => [["instrucción (x86-64)", 'syscall']] },
  p_wall: { text: "Una instrucción privilegiada en modo usuario no se ejecuta: la CPU cae en una trampa hacia el kernel, que normalmente termina el programa.", facts: () => M.PRIV.map((p, i) => [`${i + 1}`, p]) },
  p_prog: { text: "Un programa de usuario. Puede pedir cualquier cosa; por sí mismo no puede hacer nada privilegiado.", facts: s => [['mode', M.modesAt(at(s, 'k_modes')).half ? "pidiendo mediante una llamada al sistema" : "intentándolo directamente"]] },
  p_code: { text: "Una llamada read(). La biblioteca de C pone el número de llamada en rax y los argumentos en rdi, rsi, rdx, y luego ejecuta syscall.", facts: () => [["número de llamada", M.READ_NO], ["bytes pedidos", M.WANT]] },
  p_table: { text: "La tabla de trampas, llenada al arrancar: cada número de llamada apunta a un manejador en el kernel.", facts: () => M.SYSCALLS.slice(0, 5).map(([n, c]) => [n, c]) },
  p_handler: { text: "El manejador revisa cada argumento, hace el trabajo en modo kernel y deja el resultado en rax para el regreso.", facts: s => [['step', M.STEPS[M.syscallAt(at(s, 'k_syscall')).step]]] },
  p_rdisk: { text: "El dispositivo. Solo el código del kernel habla directamente con él.", facts: () => [["se llega por", "el manejador de read"]] },
  p_timeline: { text: "El tiempo de la CPU: el programa A, luego el programa B, con el kernel ejecutándose brevemente en cada tick.", facts: s => [['now', `${M.timerAt(at(s, 'k_timer')).ms.toFixed(1)} ms`]] },
  p_ticks: { text: `Interrupciones del temporizador, ${M.HZ} por segundo en la figura: una cada ${M.TICK_MS} ms, sin importar lo que haga el programa.`, facts: () => [['rate', `${M.HZ} Hz`], ['period', `${M.TICK_MS} ms`], ["Opciones de Linux", M.HZ_CHOICES.join(', ')]] },
  p_runA: { text: `El programa A conserva la CPU durante ${M.QUANTUM_TICKS} ticks, y luego el kernel lo expropia para dar paso a B.`, facts: () => [["rebanada de tiempo", `${M.QUANTUM_MS} ms`]] },
  p_kblips: { text: "El manejador de ticks del kernel: contabiliza el tiempo usado y cambia de programa si la rebanada se acabó.", facts: s => [['decision', M.timerAt(at(s, 'k_timer')).ms < M.QUANTUM_MS ? "seguir ejecutando A" : "cambió a B"]] },
  p_stages: { text: "Firmware, cargador de arranque, kernel, init: cada etapa la carga la anterior.", facts: s => [['stage', M.BOOT[M.bootAt(at(s, 'k_boot')).k][0]]] },
  p_kinit: { text: "El kernel instala sus vías de regreso (tabla de trampas, temporizador) antes de que corra cualquier código de usuario.", facts: s => [['finished', `${M.bootAt(at(s, 'k_boot')).kern} of ${M.KERNEL_DOES.length}`]] },
  p_mono: { text: "Monolítico: todos los servicios en el espacio del kernel, llamándose directamente. Rápido; un error en cualquier parte puede tumbar el sistema.", facts: () => [["cruces por una lectura", M.CROSS_MONO], ['example', "Linux"]] },
  p_micro: { text: "Microkernel: los servicios corren como procesos de usuario y se comunican mediante mensajes del kernel. Aislado; más cruces.", facts: () => [['messages', M.MESSAGES], ["cruces por una lectura", M.CROSS_MICRO], ['examples', "MINIX 3, seL4"]] },
  p_apps: { text: "La aplicación pide leer un archivo, la misma petición en ambos diseños.", facts: () => [['request', "leer un archivo"]] },
};
