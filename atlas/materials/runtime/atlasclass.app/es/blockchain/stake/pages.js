// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every count, bound and duration comes from model.js (the proposers are drawn there for real).
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const n0 = v => v.toLocaleString('en-US');
const pc = (v, d = 1) => `${(100 * v).toFixed(d)}%`;
const at = (s, k) => M.T(s, k);

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Prueba de participación", sub: "un acuerdo comprado con un depósito",
    body: `
      <p class="lede">La prueba de trabajo hace que los votos cuesten electricidad. La <b>prueba de participación</b> hace que cuesten dinero que queda bloqueado y que se puede quitar: un validador deposita monedas (su <b>participación</b>, stake) y es elegido para proponer bloques en proporción a ella.</p>
      <p>La figura elige un proponente para cada uno de ${M.SLOTS} slots aplicando hash al número del slot con una semilla aleatoria compartida y viendo en el rango de participación de quién cae el resultado. El validador 6 tiene ${M.STAKES[5]} de los ${M.TOTAL} ETH en participación (${pc(M.STAKES[5] / M.TOTAL, 2)}), así que su parte justa es de ${(M.SLOTS * M.STAKES[5] / M.TOTAL).toFixed(0)} slots; fue elegido ${M.COUNTS[5]} veces.</p>
      <p>Todos los nodos pueden repetir el sorteo, así que todos coinciden en quién propone a continuación. Ethereum mezcla aleatoriedad nueva en cada época (RANDAO) para que el orden no se pueda conocer con mucha antelación.</p>
      <p>Elegir a un proponente es la parte fácil. El resto del capítulo trata de cómo un conjunto de validadores, algunos posiblemente deshonestos, acuerda una sola cadena: la tolerancia a fallos (5.1), los quórums (5.2), las rondas de votos (5.3), la finalidad de Ethereum (5.4), el slashing (5.5) y la Fusión (5.6).</p>`,
    cam: { target: [ST.select - 3, 3, 0], az: -4, el: 18, dist: 64 }, lit: 'counts', look: {}, scene: 'select',
    fig: "Proponentes elegidos según su participación",
  },
  {
    kicker: '5.1', title: "Tolerancia a fallos bizantinos", sub: "ponerse de acuerdo cuando algunos nodos mienten",
    body: `
      <p class="lede">Un nodo que falla simplemente se queda en silencio. Un nodo <b>bizantino</b> puede hacer cualquier cosa: mentir, enviar valores distintos a nodos distintos o coludir. El nombre viene del artículo de Lamport, Shostak y Pease de 1982 sobre generales que deben acordar un plan cuando algunos son traidores.</p>
      <p>Su resultado: con <i>f</i> nodos bizantinos, el acuerdo solo es posible si hay al menos</p>
      <div class="eq">${tex(String.raw`n \ge 3f + 1`)}</div>
      <p>nodos en total. En la figura, ${M.BFT_N} nodos toleran ${M.BFT_F} mentiroso. El mentiroso envía A a algunos y B a otros, pero cada nodo honesto oye A de los demás nodos honestos y sigue a la mayoría.</p>
      ${tbl(["nodos n", "mentirosos tolerados f", 'quorum'], M.NTABLE.slice(0, 3).map(([n, f, q]) => [n, f, q]))}
      <p>Un <b>quórum</b>, los votos coincidentes necesarios para actuar, es 2<i>f</i> + 1. Las cadenas de prueba de participación cuentan participación, no nodos: son seguras mientras menos de un tercio de ella sea bizantina.</p>`,
    cam: { target: [ST.bft - 2, 1.6, 0], az: -4, el: 40, dist: 50 }, lit: 'traitor', look: {}, scene: 'bft',
    fig: "Un mentiroso entre cuatro",
  },
  {
    kicker: '5.2', title: "Los quórums se solapan", sub: "por qué dos tercios es el número mágico",
    body: `
      <p class="lede">¿Por qué un quórum de 2<i>f</i> + 1? Porque dos quórums cualesquiera deben compartir un nodo honesto, así que nunca pueden aprobar dos bloques en conflicto.</p>
      <p>Dos quórums de tamaño <i>q</i> entre <i>n</i> comparten al menos 2<i>q</i> − <i>n</i> miembros. Con <i>n</i> = ${M.QN} y <i>q</i> = ${M.QQ}, eso es ${M.minOverlap(M.QN)} = <i>f</i> + 1. Como máximo <i>f</i> = ${M.QF} de ellos son bizantinos, así que al menos un validador honesto firmó ambos, y un validador honesto nunca firma dos bloques en conflicto.</p>
      <div class="eq">${tex(String.raw`2(2f+1) - (3f+1) = f + 1`)}</div>
      <p>Con un quórum menor, el solapamiento podría ser todo bizantino, y dos mitades de la red podrían finalizar cada una un bloque distinto. Esa división es un fallo de <b>seguridad</b> (safety).</p>
      <p>El precio es la <b>vitalidad</b> (liveness): si más de <i>f</i> validadores se desconectan, no se forma ningún quórum y la cadena deja de finalizar hasta que vuelvan. Los sistemas BFT prefieren detenerse antes que bifurcarse.</p>`,
    cam: { target: [ST.overlap - 1.5, 1, 1], az: -4, el: 52, dist: 56 }, lit: 'both', look: {}, scene: 'overlap',
    fig: "Dos quórums, un solapamiento",
  },
  {
    kicker: '5.3', title: "Rondas de votos", sub: "proponer, preparar, confirmar",
    body: `
      <p class="lede">Los protocolos BFT clásicos, como PBFT (Castro y Liskov, 1999) y Tendermint (2014), acuerdan cada bloque en rondas de votos.</p>
      <p>Un <b>líder</b> propone un bloque. En <b>preparar</b>, cada validador avisa a todos los demás que vio ese bloque; con un quórum de mensajes coincidentes sabe que los validadores honestos vieron el mismo. En <b>confirmar</b>, cada uno avisa a todos los demás que está listo; con un quórum de esos mensajes confirma. El bloque queda entonces <b>final</b>: ninguna bifurcación puede deshacerlo.</p>
      <p>La figura cuenta los mensajes para ${M.RN} validadores: ${M.PHASES.map(([p, k]) => `${k} to ${p}`).join(', ')}, ${M.MSGS} en total. Las fases de todos a todos crecen como <i>n</i><sup>2</sup>: 100 validadores necesitarían ${n0(M.msgs(100))} mensajes por bloque.</p>
      <p>Si el líder falla o guarda silencio, un tiempo de espera activa un <b>cambio de vista</b> (view change) al siguiente líder. La prueba de trabajo no tiene rondas ni un momento final, solo un número creciente de confirmaciones; la finalidad BFT es inmediata, pero limita cuántos validadores pueden votar en cada bloque.</p>`,
    cam: { target: [ST.rounds, 0.2, 0.4], az: 0, el: 62, dist: 60 }, lit: 'prepare', look: {}, scene: 'rounds',
    fig: "Mensajes en una ronda",
  },
  {
    kicker: '5.4', title: "La finalidad de Ethereum", sub: "slots, épocas y puntos de control",
    body: `
      <p class="lede">Ethereum tiene demasiados validadores como para que todos voten en cada bloque. Por eso divide el tiempo y reparte los votos.</p>
      <p>El tiempo corre en <b>slots</b> de ${M.SLOT_S} segundos; cada uno tiene un proponente elegido al azar. ${M.EPOCH_SLOTS} slots forman una <b>época</b> de ${M.EPOCH_S} segundos (${M.EPOCH_MIN} minutos), y cada validador activo vota una vez por época.</p>
      <p>El primer slot de cada época es un <b>punto de control</b> (checkpoint). Cuando los validadores que tienen dos tercios de la participación votan por él, queda <b>justificado</b>; cuando el siguiente punto de control también se justifica, el primero queda <b>finalizado</b>. Eso toma unas ${M.FINAL_EPOCHS} épocas, ${M.FINAL_MIN} minutos.</p>
      <p>Entre puntos de control finalizados, una regla de elección de bifurcación (LMD GHOST) elige la cabeza de la cadena a partir de los votos más recientes, así que llegan bloques en cada slot. Esta mezcla, llamada Gasper, tiene los bloques constantes de un protocolo de cadena más larga y la finalidad de BFT.</p>`,
    cam: { target: [ST.epochs + 1, 0.4, 0.4], az: 0, el: 54, dist: 70 }, lit: 'checkpoints', look: {}, scene: 'epochs',
    fig: "Épocas de 32 slots, puntos de control finalizados",
  },
  {
    kicker: '5.5', title: "Slashing", sub: "participación que se puede quitar",
    body: `
      <p class="lede">Un nodo bizantino en la prueba de trabajo desperdicia electricidad. En la prueba de participación, un validador que firma dos mensajes en conflicto sufre <b>slashing</b>: parte de su depósito se destruye y se le expulsa.</p>
      <p>Hay dos infracciones sancionables: proponer dos bloques distintos para un mismo slot, y atestar de una manera que contradice un voto anterior (un voto doble, o un voto que envuelve a otro). Ambas se prueban con las propias firmas del validador, así que cualquiera puede presentar la evidencia.</p>
      <p>En la figura, los puntos de control en conflicto A y B tienen cada uno ${M.SQ} de ${M.SN} votos. Se solapan en ${M.SBOTH.length} validadores, un tercio, y todos ellos firmaron ambos. Esto es <b>seguridad con responsabilidad</b> (accountable safety): dos puntos de control finalizados en conflicto requieren que al menos un tercio de la participación rompa las reglas de forma demostrable.</p>
      <p>Un validador sancionado espera ${n0(M.SLASH_EPOCHS)} épocas (unos ${M.SLASH_DAYS.toFixed(0)} días) para salir, y su penalización crece con cuántos otros fueron sancionados en ese periodo: ${M.MULT} × su fracción de toda la participación. Si se sanciona a un tercio a la vez, pierden casi todo. Activar un validador requiere ${M.MIN_DEPOSIT} ETH; desde 2025 se pueden tener hasta ${n0(M.MAX_EFFECTIVE)}.</p>`,
    cam: { target: [ST.slash, 1, 0], az: -4, el: 40, dist: 58 }, lit: 'slashed', look: {}, scene: 'slash',
    fig: "Un tercio de la participación firmó ambos",
  },
  {
    kicker: '5.6', title: "La Fusión (Merge)", sub: "de prueba de trabajo a prueba de participación",
    body: `
      <p class="lede">Ethereum se lanzó en 2015 con prueba de trabajo. El ${M.MERGE} cambió a prueba de participación sin detenerse: los bloques posteriores al cambio continúan la misma cadena, con las mismas cuentas y el mismo historial.</p>
      <p>Una cadena baliza (beacon chain) de prueba de participación funcionaba en paralelo desde diciembre de 2020. En la Fusión, los bloques de la cadena antigua dejaron de minarse y pasaron a ser propuestos por los validadores de la cadena baliza, uno por cada slot de ${M.SLOT_S} segundos.</p>
      <p>La Fundación Ethereum estima que el cambio redujo el consumo de energía de la red en cerca de un ${M.ENERGY_CUT}%: validar necesita una computadora común, no una bodega de equipos de minería.</p>
      <p>La prueba de participación tiene problemas propios. Las claves antiguas que ya no tienen participación no cuestan nada si se usan mal, así que un nodo que lleva meses desconectado debe partir de un punto de control reciente en el que confíe (<b>subjetividad débil</b>, weak subjectivity). Y la participación tiende a concentrarse en grandes servicios de staking, lo que plantea dudas sobre qué tan descentralizada es realmente la validación.</p>`,
    cam: { target: [ST.merge + 4, 0.8, 0], az: -4, el: 30, dist: 84 }, lit: 'merge', look: {}, scene: 'merge',
    fig: "Bloques minados, luego slots validados",
  },
];

export const PLATES = {
  validators: { text: "Validadores: cada uno ha bloqueado un depósito. Cada moneda aquí son 32 ETH.", facts: () => M.STAKES.map((s, i) => [`validator ${i + 1}`, `${s} ETH`]) },
  counts: { text: "Cuántos slots fue elegido cada validador para proponer.", facts: s => { const c = M.countTo(M.selectAt(at(s, 'select')).n); return c.map((k, i) => [`validator ${i + 1}`, k]); } },
  fair: { text: "La parte justa: slots × participación ÷ participación total.", facts: s => { const n = M.selectAt(at(s, 'select')).n; return M.STAKES.map((sk, i) => [`validator ${i + 1}`, (n * sk / M.TOTAL).toFixed(1)]); } },
  proposer: { text: "El proponente de este slot: SHA-256 de la semilla y el número de slot, módulo la participación total.", facts: s => { const n = M.selectAt(at(s, 'select')).n; return [['slot', n], ['validator', M.PICKS[n - 1] + 1]]; } },
  honest: { text: "Los nodos honestos envían el mismo valor a todos y siguen la mayoría de lo que oyen.", facts: () => [['nodes', M.BFT_N], ["mentirosos tolerados", M.BFT_F]] },
  traitor: { text: "Un nodo bizantino: aquí le dice A a algunos nodos y B a otros.", facts: () => [['bound', "n ≥ 3f + 1"]] },
  messages: { text: "Cada nodo envía su valor a los otros tres.", facts: () => [['messages', M.BFT_N * (M.BFT_N - 1)]] },
  ring: { text: `${M.QN} validadores, como máximo ${M.QF} de ellos bizantinos.`, facts: () => [['n', M.QN], ['f', M.QF], ['quorum', M.QQ]] },
  quorumA: { text: "Un quórum que firma el bloque A.", facts: () => [['size', M.QQ]] },
  quorumB: { text: "Un quórum que firma un bloque B en conflicto.", facts: () => [['size', M.QQ]] },
  both: { text: "Los validadores en ambos quórums: al menos f + 1, así que al menos uno es honesto.", facts: () => [['overlap', M.QBOTH.length], ["Bizantinos como máximo", M.QF]] },
  lines: { text: "Un validador por línea; el tiempo corre de izquierda a derecha. El validador 1 lidera esta ronda.", facts: () => [['validators', M.RN]] },
  propose: { text: "El líder envía su bloque a todos.", facts: () => [['messages', M.PHASES[0][1]]] },
  prepare: { text: "Todos le dicen a todos qué bloque vieron.", facts: () => [['messages', M.PHASES[1][1]]] },
  commit: { text: "Todos le dicen a todos que están listos para confirmar. Un quórum de estos mensajes hace final el bloque.", facts: () => [['messages', M.PHASES[2][1]], ["total de la ronda", M.MSGS]] },
  slots: { text: `Slots de ${M.SLOT_S} segundos, ${M.EPOCH_SLOTS} por época.`, facts: s => { const k = Math.floor(M.epochsAt(at(s, 'epochs')).slot); return [['slot', k], ['epoch', Math.floor(k / M.EPOCH_SLOTS) + 1]]; } },
  checkpoints: { text: "Puntos de control: justificados con dos tercios de la participación, finalizados cuando se justifica el siguiente.", facts: s => { const k = M.epochsAt(at(s, 'epochs')).slot; return Array.from({ length: M.NEP }, (_, e) => [`epoch ${e + 1}`, M.status(e, k)]); } },
  stakers: { text: "Validadores con igual participación.", facts: () => [['validators', M.SN], ['two-thirds', M.SQ]] },
  checkA: { text: "Punto de control A, con dos tercios de los votos.", facts: () => [['votes', M.SQ]] },
  checkB: { text: "Punto de control B, en conflicto con A, también con dos tercios.", facts: () => [['votes', M.SQ]] },
  slashed: { text: "Validadores que firmaron ambos: deshonestos de forma demostrable, sancionados.", facts: () => [['slashed', `${M.SBOTH.length} of ${M.SN}`], ["penalización por correlación", pc(M.corr(M.SBOTH.length / M.SN), 0)]] },
  powchain: { text: "Bloques minados por prueba de trabajo, como funcionó Ethereum desde 2015.", facts: () => [['until', M.MERGE]] },
  poschain: { text: "Bloques propuestos por validadores, uno por slot.", facts: () => [['slot', `${M.SLOT_S} s`]] },
  merge: { text: `La Fusión, ${M.MERGE}: la misma cadena, ahora acordada por participación.`, facts: () => [["energía ahorrada", `cerca de ${M.ENERGY_CUT}%`]] },
};
