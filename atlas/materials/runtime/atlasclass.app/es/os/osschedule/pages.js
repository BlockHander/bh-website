// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js (simulate() computes every schedule).
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const f1 = x => (Math.round(x * 10) / 10).toString();
const jobs = js => tbl(['job', 'arrives', 'needs'], js.map(j => [j.name, `${j.arrive} ms`, `${j.len} ms`]));
const per = (js, r) => tbl(['job', "primera ejecución", 'finishes', 'response', 'turnaround'], js.map(j => [j.name, r.first[j.name], r.done[j.name], r.first[j.name] - j.arrive, r.done[j.name] - j.arrive]));
const pct = x => `${(x * 100).toFixed(1)}%`;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Planificación de la CPU", sub: "quién se ejecuta después, y cómo juzgar la elección",
    body: `
      <p class="lede">Hay muchos procesos listos; un núcleo está libre. El <b>planificador</b> elige cuál se ejecuta. Toda elección favorece a alguien, así que primero decide qué significa “bueno”.</p>
      <p>Dos medidas, para un trabajo (la ráfaga de trabajo de un proceso) que llega, espera, se ejecuta y termina:</p>
      <ul>
        <li><b>Tiempo de retorno</b> = el momento en que termina − el momento en que llegó. Es bueno para trabajo por lotes: ¿cuánto falta para el resultado?</li>
        <li><b>Tiempo de respuesta</b> = el momento en que se ejecuta por primera vez − el momento en que llegó. Es bueno para trabajo interactivo: ¿cuánto falta para que pase algo?</li>
      </ul>
      <p>Empieza con la política más sencilla, <b>primero en llegar, primero en salir</b> (FIFO, también llamada primero en llegar, primero en ser atendido). En la figura tres trabajos llegan en el tiempo 0, en el orden A, B, C (tiempos en ms, hipotéticos):</p>
      ${jobs(M.CONVOY)}
      ${per(M.CONVOY, M.FIFO)}
      <p>Retorno promedio: (${M.CONVOY.map(j => M.FIFO.done[j.name]).join(' + ')}) ÷ 3 = ${f1(M.FIFO_T)} ms. B y C necesitan solo ${M.CONVOY[1].len} ms cada uno pero esperan ${M.CONVOY[0].len} ms detrás de A. Ese es el <b>efecto convoy</b>: trabajos cortos atorados detrás de uno largo, como autos detrás de un camión en un camino de un solo carril.</p>`,
    cam: { target: [ST.metrics, 2.6, 0], az: -3, el: 8, dist: 44 }, lit: 'p_fifo0', look: {}, scene: 'sc_metrics',
    fig: "FIFO y el convoy",
  },
  {
    kicker: "3.1 · SJF", title: "El trabajo más corto primero", sub: "los mismos trabajos, un mejor orden",
    body: `
      <p class="lede">Si el planificador supiera cuánto tiempo necesita cada trabajo, podría ejecutar primero los cortos.</p>
      <p>El <b>trabajo más corto primero</b> (SJF) ejecuta, de entre los trabajos que han llegado, el que necesita menos tiempo. Con los mismos tres trabajos ejecuta B, C y luego A:</p>
      ${per(M.CONVOY, M.SJF)}
      <p>Retorno promedio: (${M.CONVOY.map(j => M.SJF.done[j.name]).join(' + ')}) ÷ 3 = ${f1(M.SJF_T)} ms, contra los ${f1(M.FIFO_T)} ms de FIFO. A termina al mismo tiempo en ambos casos; B y C ya no lo esperan.</p>
      <p>Cuando todos los trabajos llegan juntos, SJF da el menor retorno promedio posible: poner un trabajo corto antes de uno largo siempre ayuda más al corto de lo que perjudica al largo.</p>
      <p>Dos problemas. Un planificador real no sabe cuánto tiempo se ejecutará un trabajo (solo puede adivinarlo por el pasado). Y los trabajos no llegan todos a la vez, como muestra la página siguiente.</p>`,
    cam: { target: [ST.sjf, 3.2, 0], az: -3, el: 8, dist: 46 }, lit: 'p_sjf1', look: {}, scene: 'sc_sjf',
    fig: "FIFO contra SJF",
  },
  {
    kicker: "3.2 · STCF", title: "Expropiación", sub: "menor tiempo restante primero",
    body: `
      <p class="lede">Ahora A llega en 0, y B y C llegan a los ${M.LATE[1].arrive} ms, justo después de que A empezó.</p>
      ${jobs(M.LATE)}
      <p>SJF no <b>expropia</b>: una vez que A se está ejecutando llega hasta el final, así que B y C esperan de todos modos.</p>
      ${per(M.LATE, M.SJF_LATE)}
      <p>Retorno promedio de ${f1(M.SJF_LATE_T)} ms: el convoy regresó.</p>
      <p>El <b>trabajo con menor tiempo restante primero</b> (STCF, también llamado tiempo restante más corto primero) vuelve a decidir cada vez que llega un trabajo. A los ${M.LATE[1].arrive} ms A aún necesita ${M.LATE[0].len - M.LATE[1].arrive} ms; B y C necesitan ${M.LATE[1].len}. Así que detiene a A, ejecuta B y C, y luego termina A:</p>
      ${per(M.LATE, M.STCF)}
      <p>Retorno promedio de ${f1(M.STCF_T)} ms. La expropiación es lo que hace posible la interrupción del temporizador del capítulo 1: el planificador puede recuperar la CPU a la mitad de un trabajo.</p>`,
    cam: { target: [ST.stcf, 3.2, 0], az: -3, el: 8, dist: 46 }, lit: 'p_stcf', look: {}, scene: 'sc_stcf',
    fig: "SJF contra STCF",
  },
  {
    kicker: "3.3 · Round robin", title: "Round robin", sub: "el tiempo de respuesta y su precio",
    body: `
      <p class="lede">STCF es excelente para el retorno y malo para la respuesta: un trabajo que llega detrás de otros cortos espera hasta que todos terminan. Frente a un teclado, eso se siente descompuesto.</p>
      <p><b>Round robin</b> (RR) ejecuta cada trabajo listo durante una <b>rebanada de tiempo</b> (también llamada quantum), luego pasa al siguiente, recorriéndolos en ciclo. En la figura tres trabajos iguales de ${M.EQUAL[0].len} ms llegan en 0:</p>
      ${tbl(['', "respuesta promedio", "retorno promedio"], [['SJF', `${f1(M.SJF_EQ_R)} ms`, `${f1(M.SJF_EQ_T)} ms`], [`RR, rebanadas de ${M.RR_Q} ms`, `${f1(M.RR_R)} ms`, `${f1(M.RR_T)} ms`]])}
      <p>Round robin hace que todos los trabajos empiecen casi de inmediato (respuesta de ${f1(M.RR_R)} ms contra ${f1(M.SJF_EQ_R)}). Pero al repartir la CPU por igual alarga cada trabajo casi hasta el final, así que el retorno es peor (${f1(M.RR_T)} ms contra ${f1(M.SJF_EQ_T)}).</p>
      <p>Esa disyuntiva es general: una política que es justa en periodos cortos es mala para el retorno, y una que es buena para el retorno es injusta.</p>
      <p>La duración de la rebanada también importa. Rebanadas más cortas significan mejor respuesta pero más cambios de contexto, cada uno puro gasto (capítulo 2). Las rebanadas reales van de unos pocos milisegundos a decenas de milisegundos, lo bastante largas para que el cambio cueste una fracción pequeña del tiempo.</p>`,
    cam: { target: [ST.rr, 3.2, 0], az: -3, el: 8, dist: 46 }, lit: 'p_rr', look: {}, scene: 'sc_rr',
    fig: "SJF contra round robin",
  },
  {
    kicker: "3.4 · MLFQ", title: "Aprender del pasado", sub: "la cola de retroalimentación multinivel",
    body: `
      <p class="lede">El planificador quiere el retorno de SJF y la respuesta de round robin, sin saber cuánto tiempo se ejecuta cada cosa. Puede observar cómo se comportan los trabajos y ajustarse.</p>
      <p>La <b>cola de retroalimentación multinivel</b> (MLFQ), descrita por primera vez por Corbató y colegas en 1962 para el sistema de tiempo compartido CTSS, mantiene varias colas, cada una un nivel de prioridad. Sus reglas:</p>
      <ol>${M.RULES.map(r => `<li>${r}</li>`).join('')}</ol>
      <p>En la figura (rebanadas hipotéticas: ${M.LEVELS.map(l => l.q + ' ms').join(', ')} del nivel más alto hacia abajo) un trabajo largo, limitado por la CPU, usa toda su asignación en cada nivel y se hunde hasta el fondo, donde las rebanadas son más largas. Un trabajo interactivo se ejecuta un momento y luego espera una entrada, así que nunca agota su asignación y se queda arriba: se ejecuta pronto cada vez que está listo.</p>
      <p>La regla 4 cuenta el tiempo total usado en un nivel, no si un trabajo cedió la CPU antes de tiempo. Si no, un programa podría engañar al planificador cediendo justo antes de que terminara su rebanada. La regla 5, el <b>aumento</b> (aquí cada ${M.BOOST} ms), evita que los trabajos largos sufran <b>inanición</b> ante un flujo de trabajos interactivos, y deja que un trabajo cuyo comportamiento cambió vuelva a subir.</p>
      <p>Windows y macOS planifican con diseños de colas de prioridad de esta familia.</p>`,
    cam: { target: [ST.mlfq, 2.4, 0], az: -6, el: 16, dist: 38 }, lit: 'p_longjob', look: {}, scene: 'sc_mlfq',
    fig: "Una cola de retroalimentación multinivel",
  },
  {
    kicker: "3.5 · Reparto justo", title: "Reparto proporcional", sub: "boletos de lotería y los pesos de Linux",
    body: `
      <p class="lede">Una meta distinta: no un retorno o una respuesta rápidos, sino dar a cada trabajo una <b>parte</b> fija de la CPU.</p>
      <p>La <b>planificación por lotería</b> (Waldspurger y Weihl, 1994) da boletos a cada trabajo. En cada rebanada de tiempo el planificador saca un boleto al azar, y su dueño se ejecuta. En la figura A tiene ${M.TICKETS.A} boletos y B ${M.TICKETS.B}, así que A debería recibir ${M.TICKETS.A} ÷ ${M.TOTAL} = ${M.TICKETS.A}% de las rebanadas.</p>
      <p>En los ${M.DRAWS} sorteos de la figura A gana ${M.winsA(M.DRAWS)} (${Math.round(M.winsA(M.DRAWS) / M.DRAWS * 100)}%), no exactamente ${M.TICKETS.A}%: el azar solo es justo a la larga. Aun así es simple: no hay historia que guardar, y un trabajo nuevo simplemente recibe boletos.</p>
      <p>Linux elimina el azar. Su planificador para procesos ordinarios (el Completely Fair Scheduler de 2007, reemplazado por EEVDF en Linux 6.6 en 2023) lleva la cuenta de cuánto tiempo de CPU ha tenido cada proceso, escalado por un <b>peso</b>, y ejecuta el que va más atrasado. El peso viene del valor <b>nice</b> del proceso, de −20 (más CPU) a 19 (menos):</p>
      ${tbl(['nice', '−10', '−5', '0', '1', '5', '10'], [['weight', ...['-10', '-5', 0, 1, 5, 10].map(k => M.WEIGHT[k].toLocaleString('en-US'))]])}
      <p>Cada paso de nice cambia el peso en cerca de 1.25×. Una parte es el peso de un proceso entre el total: dos procesos ocupados con nice 0 y nice 5 reciben ${M.WEIGHT[0]} ÷ (${M.WEIGHT[0]} + ${M.WEIGHT[5]}) = ${pct(M.cpuShare(0, 5))} y ${pct(1 - M.cpuShare(0, 5))} de un núcleo, cerca del 75 a 25 de la lotería, sin ninguna suerte de por medio.</p>`,
    cam: { target: [ST.share + 0.4, 2.0, 0], az: -3, el: 10, dist: 46 }, lit: 'p_tickets', look: {}, scene: 'sc_share',
    fig: "Una lotería",
  },
];

const at = (s, k) => M.T(s, k);
const now = (s, k, end) => M.sweep(at(s, k), M.RUN[k], end).now.toFixed(0);
export const PLATES = {
  p_fifo0: { text: "FIFO ejecuta los trabajos en el orden en que llegan. Un trabajo largo al principio hace esperar a los cortos.", facts: s => [['time', `${now(s, 'k_metrics', 120)} ms`], ["retorno promedio", `${f1(M.FIFO_T)} ms`]] },
  p_metric0: { text: "Retorno: fin − llegada. Respuesta: primera ejecución − llegada.", facts: () => M.CONVOY.map(j => [j.name, `${M.FIFO.done[j.name] - j.arrive} ms`]) },
  p_fifo1: { text: "FIFO con el convoy: B y C esperan detrás de A.", facts: () => [["retorno promedio", `${f1(M.FIFO_T)} ms`]] },
  p_sjf1: { text: "SJF ejecuta primero el trabajo más corto que ya llegó: B, C y luego A.", facts: () => [["retorno promedio", `${f1(M.SJF_T)} ms`]] },
  p_sjf2: { text: "SJF nunca expropia: A, que ya se estaba ejecutando, termina primero aunque B y C sean más cortos.", facts: () => [["retorno promedio", `${f1(M.SJF_LATE_T)} ms`]] },
  p_stcf: { text: "STCF vuelve a decidir en cada llegada y expropia a A para dar paso a los trabajos más cortos.", facts: () => [["retorno promedio", `${f1(M.STCF_T)} ms`], ["A expropiado en", `${M.LATE[1].arrive} ms`]] },
  p_arrive: { text: "B y C llegan mientras A se ejecuta.", facts: () => [['arrival', `${M.LATE[1].arrive} ms`]] },
  p_sjf3: { text: "SJF con trabajos iguales: cada uno se ejecuta hasta terminar, por turno.", facts: () => [["respuesta promedio", `${f1(M.SJF_EQ_R)} ms`], ["retorno promedio", `${f1(M.SJF_EQ_T)} ms`]] },
  p_rr: { text: `Round robin con rebanadas de ${M.RR_Q} ms: todos los trabajos empiezan de inmediato, todos terminan tarde.`, facts: () => [["respuesta promedio", `${f1(M.RR_R)} ms`], ["retorno promedio", `${f1(M.RR_T)} ms`]] },
  p_queues: { text: "Niveles de prioridad: los niveles altos se ejecutan primero; los niveles bajos reciben rebanadas más largas.", facts: () => M.LEVELS.map((l, i) => [`Q${M.LEVELS.length - 1 - i}`, `${l.q} ms`]) },
  p_longjob: { text: "Un trabajo limitado por la CPU usa toda su asignación en cada nivel y baja.", facts: s => [['level', `Q${M.LEVELS.length - 1 - M.mlfqAt(at(s, 'k_mlfq')).long}`]] },
  p_interactive: { text: "Un trabajo interactivo cede la CPU para esperar una entrada antes de agotar su asignación, así que se queda arriba.", facts: () => [['level', `Q${M.LEVELS.length - 1}`]] },
  p_boost: { text: "El aumento de prioridad: todos los trabajos regresan arriba, así que ninguno sufre inanición.", facts: () => [['period', `${M.BOOST} ms`]] },
  p_tickets: { text: "Boletos: cada rebanada va al dueño de un boleto sacado al azar.", facts: () => [['A', M.TICKETS.A], ['B', M.TICKETS.B]] },
  p_tally: { text: "Los sorteos hasta ahora. La parte se acerca al 75% solo a la larga.", facts: s => { const p = M.shareAt(at(s, 'k_share')); return [['draws', p.n], ["victorias de A", p.a]]; } },
};
