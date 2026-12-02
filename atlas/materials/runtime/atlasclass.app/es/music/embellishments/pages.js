// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Notes, chords and figures come from model.js (and ../theory.js); every score is drawn by ../score.js and plays.
import * as M from './model.js';
import { ST, cellAt } from './world.js';
import { score, listen } from '../score.js';
import { tex } from '../engine/tex.js';

const { T } = M;
const deg = n => tex.inline(`\\hat{${n}}`);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sh = n => T.show(n, false);
const rnHtml = r => r.replace(/o/, '°').replace(/(\d)(\d)$/, '<sup>$1</sup><sub>$2</sub>').replace(/(\d)$/, '<sup>$1</sup>');
// a grand-staff score from an upper voice, a bass and [onset, numeral] pairs (numerals under the columns they start on)
function grand({ up, lo, rn = [] }, label, o = {}) {
  const on = new Set([...M.voice(up), ...M.voice(lo)].map(e => e.t)), cols = [...on].sort((a, b) => a - b);
  const under = cols.map(t => rn.find(([t0]) => Math.abs(t0 - t) < 1e-6)?.[1] ?? '');
  return score({ staves: [{ clef: 'treble', voices: [{ notes: up }] }, { clef: 'bass', voices: [{ notes: lo }] }], time: o.time ?? '4/4', key: o.key, under: o.under ?? under, play: true, bpm: o.bpm ?? 66, label });
}
const ex = k => grand(M.G[k], `${M.G[k].title} en C mayor: ${M.G[k].ncts.map(n => `${T.show(n.n)} ${n.name}`).join(', ') || "una C sostenida bajo I, IV, V, I"}`);
const n0 = k => M.G[k].ncts[0];
// one voice of the harmonic sequence, a bar to each pair
const hv = v => M.HSEQ.map((c, i) => c[v] + 'h' + (i % 2 && i < M.HSEQ.length - 1 ? ' |' : '')).join(' ');
const how = n => `entrada ${M.moveWord(n.in)}, salida ${M.moveWord(n.out)}`;
const cam = (k, dist = 20) => { const [x, y] = cellAt(M.G[k].at); return { target: [x, y + 0.2, 0], az: -3, el: 8, dist }; };
const pair = (a, b, dist = 30) => { const [x1, y1] = cellAt(M.G[a].at), [x2, y2] = cellAt(M.G[b].at); return { target: [(x1 + x2) / 2, (y1 + y2) / 2 + 1.4, 0], az: -3, el: 8, dist }; };
const SUS2 = k => { const S = M.SUS_TYPES.find(x => x.fig === k), [u, l] = [S.up, S.lo];
  const tokU = S.held === 'up' ? `${u[0]}h_ ${u[1]}q! ${u[2]}q` : `${u[0]}h ${u[1]}h`, tokL = S.held === 'up' ? `${l[0]}h ${l[1]}h` : `${l[0]}h_ ${l[1]}q! ${l[2]}q`;
  return grand({ up: tokU, lo: tokL, rn: [[0, S.rn[0]], [2, S.rn[1]]] }, `Un retardo ${S.fig}: cifras ${S.figs.join(', ')}`, { under: S.held === 'up' ? [S.rn[0], `${S.rn[1]}  ${S.figs[1]}`, `${S.figs[2]}`] : [S.rn[0], `${S.figs[1]}`, `${S.rn[2]}  ${S.figs[2]}`] }); };

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Adornos y motivos", sub: "notas extrañas al acorde, retardos, motivos y secuencias",
    body: `
      <p class="lede">Una melodía que cantara solo notas del acorde sonaría como una melodía de himno con las esquinas limadas. Los compositores adornan las notas del acorde con notas que no pertenecen a él: los <b>sonidos de adorno</b>.</p>
      <p>Aquí hay una melodía sencilla, una nota del acorde por pulso sobre I–IV–V–I:</p>
      ${grand({ up: M.OPEN_PLAIN, lo: M.OPEN.lo, rn: M.OPEN.rn }, "Una melodía sencilla de notas del acorde sobre I, IV, V, I en C mayor")}
      <p>Y la misma melodía adornada, tal como la toca la figura. Las notas rojas no están en el acorde con el que suenan:</p>
      ${grand(M.OPEN, `La melodía adornada: ${M.OPEN.ncts.map(n => `${T.show(n.n)} ${n.name}`).join(', ')}`, { bpm: 60 })}
      <p>La ${sh(M.OPEN.ncts[0].n)} llega pronto, antes de su acorde (una <b>anticipación</b>); la ${sh(M.OPEN.ncts[1].n)} llena el hueco entre dos notas del acorde (una <b>nota de paso</b>); la ${sh(M.OPEN.ncts[2].n)} se mantiene hasta la tónica final y choca con ella antes de asentarse (un <b>retardo ${M.OPEN.ncts[2].fig}</b>).</p>
      <p>Este capítulo nombra cada sonido de adorno común según cómo se llega a él y cómo se deja, y luego pasa a los patrones con que se construyen las melodías: los <b>motivos</b> y sus transformaciones, y las <b>secuencias melódicas</b> y <b>armónicas</b>.</p>`,
    cam: { target: [ST.open + 0.4, 1.9, 0], az: -4, el: 8, dist: 44 }, lit: 'open', look: { rhythm: 0 }, scene: 'open',
    fig: "Una melodía, tres adornos",
  },
  {
    kicker: '6.1', title: "Notas de paso", sub: "notas extrañas al acorde; un grado entre dos notas del acorde",
    body: `
      <p class="lede">Una <b>nota extraña al acorde</b> (o nota no armónica) es una nota ajena al acorde con el que suena. La mayoría se clasifican según cómo se <b>alcanzan</b> (desde la nota anterior) y cómo se <b>resuelven</b> (hacia la nota siguiente), y según el lugar que ocupan en el pulso.</p>
      <p>Una <b>nota de paso</b> (P) llena el espacio entre dos notas distintas del acorde separadas por una tercera: se alcanza por grado conjunto y se deja por grado conjunto <b>en la misma dirección</b>. Puede pasar hacia arriba o hacia abajo.</p>
      ${ex('pt')}
      <p>La ${sh(n0('pt').n)} de arriba cae en la segunda mitad del pulso, entre los pulsos: es <b>no acentuada</b>, el tipo más común. Si la pasas al pulso, donde empieza el acorde de ${n0('apt').chord}, se convierte en una <b>nota de paso acentuada</b>: la disonancia suena con el acorde nuevo y resuelve en él medio pulso después.</p>
      ${ex('apt')}
      <p>Algunos términos relacionados: un <b>adorno</b> o <b>floritura</b> decora una nota (un <b>trino</b> alterna rápidamente una nota con la de arriba); la <b>preparación</b> es la nota anterior a una nota extraña al acorde y la <b>resolución</b> es la nota del acorde a la que se mueve.</p>
      <p>Para hallar notas extrañas al acorde en una partitura, nombra primero el acorde y luego compara con él cada nota de la melodía. Una nota fuera del acorde es una nota extraña; nómbrala según las notas que tiene a cada lado.</p>`,
    cam: pair('pt', 'apt', 50), lit: 'pt', look: {}, scene: 'nct',
    fig: "Notas de paso, no acentuada y acentuada",
  },
  {
    kicker: '6.1', title: "Bordaduras", sub: "un grado hacia fuera y un grado de vuelta",
    body: `
      <p class="lede">Una <b>bordadura</b> (B) sale de una nota del acorde por grado conjunto y vuelve directamente a ella: se alcanza por grado conjunto y se deja por grado conjunto <b>en la dirección opuesta</b>, así que empieza y termina en la misma altura.</p>
      <ul>
        <li><b>Bordadura superior</b> (BS): un grado por encima de la nota del acorde. Aquí ${sh(n0('nt').n)} adorna ${sh(M.voice(M.G.nt.up)[0].notes[0])}.</li>
        <li><b>Bordadura inferior</b> (BI): un grado por debajo. Aquí ${sh(M.G.nt.ncts[1].n)}.</li>
      </ul>
      ${ex('nt')}
      <p>Ambas son no acentuadas arriba (en la segunda mitad del pulso), lo habitual. Una <b>bordadura acentuada</b> suena en el pulso y resuelve después de él.</p>
      <p>En modo menor, una bordadura inferior a la tónica suele ser la sensible elevada (en A menor, G♯ en lugar de G), un semitono por debajo.</p>
      ${score({ clef: 'treble', key: 'G', time: '3/4', notes: "G4q A4e! G4e F#4e! G4e | B4q C5e! B4e A4q | G4h.", play: true, bpm: 80, label: "G mayor: bordaduras superior e inferior alrededor de G4, una bordadura superior alrededor de B4" })}
      <p>Las notas de paso y las bordaduras son las dos que más vas a encontrar, y las únicas dos que el examen te pide escribir en una línea de bajo propia.</p>`,
    cam: cam('nt', 30), lit: 'nt', look: {}, scene: 'nct',
    fig: "Bordaduras superior e inferior",
  },
  {
    kicker: '6.2', title: "Escribir notas de paso y bordaduras", sub: "dar vida a un bajo de coral con corcheas",
    body: `
      <p class="lede">Cuando compones una línea de bajo en estilo de coral del siglo 18, el armazón son negras, un acorde por pulso. Unas pocas corcheas, usadas como <b>notas de paso o bordaduras no acentuadas</b>, la mantienen en movimiento.</p>
      <p>Suenan mejor en tres lugares:</p>
      <ul>
        <li>Contra una <b>soprano sostenida</b>: dos corcheas en el bajo bajo una negra de la soprano, de modo que una voz se mueve mientras la otra se mantiene.</li>
        <li>En <b>terceras o sextas paralelas</b> (décimas) con la soprano, con las dos voces pasando juntas.</li>
        <li>En un <b>intercambio de voces</b>: la soprano y el bajo intercambian dos notas del acorde (I<sup>6</sup> a I), y cada una llena la tercera con una nota de paso.</li>
      </ul>
      ${grand(M.BASSLINE, "Una línea de bajo con notas de paso: bajo una E sostenida y luego en intercambio de voces con la soprano", { bpm: 72 })}
      <p>En la figura, el bajo del compás 1 sube ${M.voice(M.BASSLINE.lo).slice(0, 5).map(e => sh(e.notes[0])).join('–')} bajo una soprano sostenida ${sh(M.voice(M.BASSLINE.up)[0].notes[0])}; en el compás 2 el bajo baja ${M.voice(M.BASSLINE.lo).slice(5, 8).map(e => sh(e.notes[0])).join('–')} mientras la soprano sube ${M.voice(M.BASSLINE.up).slice(2, 5).map(e => sh(e.notes[0])).join('–')}: un intercambio de voces.</p>
      <p>Décimas paralelas: las notas de paso se mueven juntas, a una décima de distancia.</p>
      ${grand({ up: "C5e B4e! A4q G4q G4q", lo: "A2e G2e! F2q E2q G2q", rn: [[0, 'vi'], [1, 'IV'], [2, 'I6'], [3, 'V']] }, "Notas de paso en décimas paralelas entre soprano y bajo", { bpm: 72 })}
      <p>Mantenlas no acentuadas (a contratiempo) y revisa las corcheas por si forman quintas y octavas paralelas con la soprano, contando la nota en el pulso y la nota de paso.</p>`,
    cam: { target: [ST.bass, 0.8, 0], az: -3, el: 8, dist: 42 }, lit: 'bassline', look: {}, scene: 'bass',
    fig: "Un bajo que pasa",
  },
  {
    kicker: '6.3', title: "Apoyaturas y escapadas", sub: "un salto y un grado, en órdenes opuestos",
    body: `
      <p class="lede">Dos notas extrañas al acorde combinan un salto y un grado. Lo que viene primero las distingue.</p>
      <p>Una <b>apoyatura</b> (APP) se alcanza por <b>salto</b> y se resuelve por <b>grado conjunto</b>, normalmente en dirección opuesta. Suele ser acentuada: cae en el pulso, contra el acorde, y se apoya en su resolución.</p>
      ${ex('app')}
      <p>Aquí ${sh(n0('app').n)} entra de un salto sobre el acorde de ${n0('app').chord} y baja por grado conjunto a ${sh(M.voice(M.G.app.up)[2].notes[0])}.</p>
      <p>Una <b>escapada</b> (ET, o échappée) es lo contrario: se alcanza por <b>grado conjunto</b> y se deja por <b>salto</b>, normalmente en dirección opuesta. Suele ser no acentuada, un pequeño giro que se aparta de la línea.</p>
      ${ex('et')}
      <p>Aquí ${sh(n0('et').n)} sube por grado conjunto desde ${sh(M.voice(M.G.et.up)[0].notes[0])} y salta hacia abajo a ${sh(M.voice(M.G.et.up)[2].notes[0])}, una manera común de adornar ${deg(2)}–${deg(1)} en una cadencia.</p>
      <p>Escucha el salto: hacia la disonancia (apoyatura) o desde ella (escapada).</p>`,
    cam: pair('app', 'et', 50), lit: 'app', look: {}, scene: 'nct',
    fig: "Salto de entrada o de salida",
  },
  {
    kicker: '6.3', title: "Anticipaciones y puntos pedal", sub: "llegar pronto; quedarse quieto",
    body: `
      <p class="lede">Una <b>anticipación</b> (ANT) hace sonar una nota del acorde siguiente antes de tiempo, justo antes de que llegue ese acorde. Se alcanza (normalmente) por grado conjunto y se deja <b>repitiendo la misma altura</b> cuando el acorde la alcanza.</p>
      ${ex('ant')}
      <p>La ${sh(n0('ant').n)} suena sobre ${n0('ant').chord} (donde es disonante) y luego se repite al llegar el acorde de tónica. Las anticipaciones son no acentuadas y muy comunes en las cadencias, a menudo sobre la tónica.</p>
      <p>Un <b>punto pedal</b> (PED) es una nota sostenida (o repetida) mientras cambian las armonías encima de ella, y algunas no la contienen. Es consonante donde empieza y donde termina, y disonante entre medias. Los pedales suelen estar en el bajo, sobre la tónica o la dominante.</p>
      ${ex('ped')}
      <p>La ${sh(M.PEDAL.n)} sostenida pertenece a I y a IV (F A C sobre C), pero choca con ${M.PEDAL.against.join(' and ')}. Un pedal en una voz superior es un <b>pedal invertido</b>.</p>`,
    cam: pair('ant', 'ped', 50), lit: 'ant', look: {}, scene: 'nct',
    fig: "Anticipada y sostenida",
  },
  {
    kicker: '6.3', title: "Clasificar las notas extrañas al acorde", sub: "aproximación, resolución, acento",
    body: `
      <p class="lede">Cada nota extraña al acorde de este capítulo puede nombrarse con tres preguntas: ¿cómo se alcanza?, ¿cómo se deja? y ¿cae en el pulso?</p>
      ${tbl(["nota extraña al acorde", "se alcanza por", "se deja por", 'usually'], [
        ["nota de paso (P)", 'step', "grado conjunto, misma dirección", "no acentuada (puede ser acentuada)"],
        ["bordadura (BS, BI)", 'step', "grado conjunto, de vuelta a la misma nota", 'unaccented'],
        ["apoyatura (APP)", 'leap', "grado conjunto, normalmente opuesto", 'accented'],
        ["escapada (ET)", 'step', "salto, normalmente opuesto", 'unaccented'],
        ["anticipación (ANT)", "grado conjunto (o salto)", "misma nota", 'unaccented'],
        ["retardo (SUS)", "misma nota (sostenida)", "grado descendente", 'accented'],
        ["retardo ascendente (RET)", "misma nota (sostenida)", "grado ascendente", 'accented'],
        ["punto pedal (PED)", "misma nota (sostenida)", "misma nota", "sostenido a lo largo de varios acordes"],
      ])}
      <p>La figura las presenta una al lado de otra; en cada una, los arcos azules son la aproximación y la resolución. En C mayor sobre estos acordes:</p>
      ${tbl(['example', 'note', 'against', 'in', 'out', 'beat'], M.GALLERY.filter(g => !g.pedal).flatMap(g => M.G[g.key].ncts.map(n => [n.name, sh(n.n), n.chord, M.moveWord(n.in), M.moveWord(n.out), n.accented ? 'on' : 'off'])))}
      <p>En el examen, revisa primero el acorde: una nota que está en el acorde no es una nota extraña, se mueva como se mueva. Luego lee el movimiento a ambos lados y después el pulso.</p>`,
    cam: { target: [ST.nct, 0.6, 0], az: -2, el: 6, dist: 88 }, lit: 'et', look: {}, scene: 'nct',
    fig: "Nueve adornos",
  },
  {
    kicker: '6.4', title: "Retardos", sub: "preparación, retardo, resolución; 4–3, 7–6, 9–8, 2–3",
    body: `
      <p class="lede">Un <b>retardo</b> mantiene una nota de un acorde al siguiente, donde es disonante, y luego la resuelve hacia abajo por grado conjunto. La disonancia surge porque la otra voz se mueve mientras esta se queda.</p>
      <ol>
        <li><b>Preparación</b>: la nota suena como consonancia (una nota del acorde) en el primer acorde.</li>
        <li><b>Retardo</b>: se liga o se mantiene al cambiar el acorde; ahora es una disonancia, en un pulso fuerte.</li>
        <li><b>Resolución</b>: baja un grado hasta una nota del acorde nuevo.</li>
      </ol>
      <p>Los retardos se nombran con dos números de intervalo sobre el bajo: la disonancia y luego su resolución. Los cuatro más comunes:</p>
      ${tbl(['suspension', "cifras (prep., ret., res.)", "voz retardada"], M.SUS_TYPES.map(S => [S.fig, S.figs.join(', '), S.held === 'up' ? "una voz superior" : "el bajo"]))}
      ${SUS2('4–3')} ${SUS2('7–6')}
      ${SUS2('9–8')} ${SUS2('2–3')}
      <p>En el <b>2–3</b>, el bajo es la voz retardada: se mantiene mientras la voz superior se mueve para formar una segunda, y luego el bajo baja un grado para formar una tercera. El 9–8 cuenta como una novena (no una segunda) y resuelve en una octava sobre el bajo; la figura recorre los cuatro por turno.</p>`,
    cam: { target: [ST.sus, 2.4, 0], az: -3, el: 8, dist: 38 }, lit: 'suspension', look: {}, scene: 'sus',
    fig: "Sostenida, chocando, resolviendo",
  },
  {
    kicker: '6.4', title: "Escribir retardos", sub: "bajo cifrado, cuatro voces, rearticulación y cadenas",
    body: `
      <p class="lede">En un bajo cifrado o en una progresión de números romanos, los números arábigos pueden pedir un retardo: <b>4–3</b> bajo una nota del bajo significa una cuarta sobre ella que se mueve a una tercera, un retardo 4–3.</p>
      ${score({ clef: 'bass', time: '4/4', notes: "C3h G2q G2q | C3w", under: ['', '4', '3', ''], play: true, bpm: 66, label: "Un bajo cifrado: bajo G, 4 y luego 3" })}
      <p>Realizado a cuatro voces, la soprano prepara C sobre I, la mantiene mientras el bajo pasa a G y resuelve en B sobre V:</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.SUS_SATB.S, stem: 'up' }, { notes: M.SUS_SATB.A, stem: 'down' }] }, { clef: 'bass', voices: [{ notes: M.SUS_SATB.T, stem: 'up' }, { notes: M.SUS_SATB.B, stem: 'down' }] }],
        time: '4/4', under: ['I', "V  4", '3', 'I'], play: true, bpm: 66, label: "Cuatro voces: I, V con un retardo 4–3 en la soprano, I" })}
      <p>Cuando escribas uno:</p>
      <ul>
        <li>Prepáralo como consonancia, al menos tan larga como el retardo, en un tiempo más débil.</li>
        <li>Pon el retardo en el tiempo más fuerte; resuélvelo <b>hacia abajo por grado conjunto</b>.</li>
        <li>No dupliques la nota de resolución en otra voz (salvo el bajo en un 9–8), para que no se oiga antes de que el retardo resuelva.</li>
      </ul>
      <p>Un <b>retardo rearticulado</b> vuelve a atacar la nota sostenida en lugar de ligarla. Sigue siendo un retardo: misma preparación, misma altura, misma resolución.</p>
      ${grand({ up: M.CHAIN_REART, lo: M.CHAIN.lo, rn: M.CHAIN.rn }, "Una cadena de retardos 7–6 rearticulados", { bpm: 72 })}
      <p>En una <b>cadena de retardos</b>, cada resolución se convierte en la preparación del siguiente. La figura toca tres retardos 7–6 seguidos sobre un bajo que desciende por grados: ${M.CHAIN.ncts.map(n => `${sh(n.n)} (${n.fig})`).join(', ')}.</p>`,
    cam: { target: [ST.chain, 0.8, 0], az: -3, el: 8, dist: 42 }, lit: 'chain', look: {}, scene: 'chain',
    fig: "Una cadena de retardos 7–6",
  },
  {
    kicker: '6.4', title: "Retardos ascendentes", sub: "retardos de resolución ascendente",
    body: `
      <p class="lede">Un <b>retardo ascendente</b> (RET), también llamado <b>retardo de resolución ascendente</b>, se prepara y se mantiene como un retardo, pero resuelve <b>hacia arriba</b> por grado conjunto.</p>
      ${ex('ret')}
      <p>Aquí la sensible ${sh(n0('ret').n)} se mantiene de V a I, una ${n0('ret').fig.split('–')[0]}.ª sobre el nuevo bajo, y solo entonces sube a ${sh(M.voice(M.G.ret.up)[2].notes[0])}: un retardo ascendente ${n0('ret').fig}. En la figura está bajo el retardo 4–3: los mismos tres pasos, el último en sentido contrario.</p>
      <p>El retardo ascendente más común es exactamente este, la sensible retrasada en su camino hacia la tónica (7–8), o la tercera de un acorde retrasada desde abajo (2–3 en una voz superior).</p>
      ${listen(M.playOf(M.G.sus.up, M.G.sus.lo), { bpm: 66, text: "Retardo (resuelve hacia abajo)" })} ${listen(M.playOf(M.G.ret.up, M.G.ret.lo), { bpm: 66, text: "Retardo ascendente (resuelve hacia arriba)" })}
      <p>En el examen AP escribes retardos, pero solo identificas retardos ascendentes.</p>`,
    cam: pair('sus', 'ret', 48), lit: 'ret', look: {}, scene: 'nct',
    fig: "Resolviendo hacia abajo, resolviendo hacia arriba",
  },
  {
    kicker: '6.5', title: "Motivos", sub: "repetición, transposición, inversión, retrogradación",
    body: `
      <p class="lede">Un <b>motivo</b> es una idea melódica o rítmica breve que reaparece y se desarrolla a lo largo de una obra. Las frases se construyen con motivos; los compositores los varían mediante procedimientos llamados <b>transformación</b> <b>motívica</b> (o temática).</p>
      <p>El motivo de la figura, dos grados hacia arriba y un salto hacia abajo:</p>
      ${score({ clef: 'treble', time: '2/4', notes: M.MOTIVE, play: true, bpm: 80, label: "El motivo: C D E, bajando a G" })}
      <p>Algunos procedimientos cambian solo las alturas; otros cambian altura y ritmo:</p>
      ${tbl(['procedure', "qué cambia", "el motivo se convierte en"], M.PITCH_SET.map(k => [M.X[k].name, M.X[k].what, M.X[k].ns.map(x => sh(x.n)).join(' ')]))}
      ${score({ clef: 'treble', time: '2/4', notes: M.PITCH_SET.map(k => M.X[k].tokens).join(' | '), under: M.PITCH_SET.flatMap(k => M.X[k].ns.map((_, i) => i ? '' : M.X[k].name.toLowerCase())), play: true, bpm: 80, label: "Repetición, transposición, inversión y retrogradación del motivo" })}
      <p>La <b>repetición</b> es literal. La <b>transposición</b> mueve cada nota el mismo intervalo (aquí dentro de la tonalidad; si se repite de inmediato, forma una secuencia, 6.6). La <b>inversión melódica</b> vuelve cada intervalo del revés: un grado hacia arriba pasa a ser un grado hacia abajo. La <b>retrogradación</b> toca el motivo al revés, tanto en altura como en ritmo.</p>`,
    cam: { target: [ST.motive - 1, 0.3, 0], az: -3, el: 6, dist: 36 }, lit: 'transformed', look: { rhythm: 0 }, scene: 'motive',
    fig: "Un motivo transformado",
  },
  {
    kicker: '6.5', title: "Transformación rítmica", sub: "aumentación, disminución, fragmentación, extensión",
    body: `
      <p class="lede">Dos procedimientos cambian solo el ritmo. La <b>aumentación</b> alarga todas las duraciones, normalmente duplicándolas; la <b>disminución</b> acorta todas las duraciones, normalmente a la mitad. Las alturas se mantienen.</p>
      ${score({ clef: 'treble', time: '2/4', notes: `${M.X.augmentation.tokens} | ${M.X.diminution.tokens} rq`, play: true, bpm: 80, label: "El motivo en aumentación y luego en disminución" })}
      <p>Otros dos cambian su longitud. La <b>fragmentación</b> toma una parte del motivo (un fragmento) y desarrolla solo eso, a menudo repitiéndolo; la <b>extensión</b> alarga el motivo añadiendo notas, a menudo al final.</p>
      ${tbl(['procedure', "qué cambia", "el motivo se convierte en"], M.RHYTHM_SET.map(k => [M.X[k].name, M.X[k].what, M.voice(M.X[k].tokens).map(e => `${sh(e.notes[0])}<sub>${e.d}</sub>`).join(' ')]))}
      ${score({ clef: 'treble', time: '2/4', notes: `${M.X.fragmentation.tokens} | ${M.X.extension.tokens}`, play: true, bpm: 80, label: "Fragmentación y luego extensión del motivo" })}
      <p>Duraciones de arriba: <sub>s</sub> semicorchea, <sub>e</sub> corchea, <sub>q</sub> negra, <sub>h</sub> blanca. En el examen oyes o ves un motivo y un pasaje posterior y nombras el procedimiento. Comprueba primero las alturas (iguales, movidas, del revés, al revés en el tiempo), luego el ritmo (más largo, más corto) y después la longitud (recortada, alargada).</p>`,
    cam: { target: [ST.motive - 1, 0.3, 0], az: -3, el: 6, dist: 36 }, lit: 'transformed', look: { rhythm: 1 }, scene: 'motive',
    fig: "Más largo, más corto, recortado, extendido",
  },
  {
    kicker: '6.6', title: "Secuencia melódica", sub: "un segmento repetido a otro nivel de altura",
    body: `
      <p class="lede">Una <b>secuencia melódica</b> es un segmento melódico seguido de inmediato por una o más transposiciones suyas. El intervalo de transposición suele mantenerse: una secuencia que baja un grado sigue bajando un grado.</p>
      ${score({ clef: 'treble', time: '3/4', notes: M.SEQ_ALL, under: [...M.SEQ.flatMap((_, k) => M.voice(M.SEQ_SEG).map((e, i) => i ? '' : `${k + 1}`)), '', '', ''], play: true, bpm: 96, label: "Un segmento G F E C, luego lo mismo un grado más grave dos veces, y después una cadencia" })}
      <p>Aquí el segmento ${M.voice(M.SEQ[0]).map(e => sh(e.notes[0])).join(' ')} va seguido de ${M.SEQ.slice(1).map(s => M.voice(s).map(e => sh(e.notes[0])).join(' ')).join(', then ')}: cada enunciado un grado más grave.</p>
      <ul>
        <li>Normalmente una secuencia tiene dos o tres enunciados, rara vez más: después empieza a sonar mecánica.</li>
        <li>Dentro de una tonalidad, los intervalos se ajustan a la escala (una secuencia <b>diatónica</b> o tonal: una tercera mayor puede volverse menor). Si se conserva exactamente cada intervalo, con todas sus alteraciones, es una secuencia <b>real</b>.</li>
        <li>Una secuencia no es una repetición: el segmento debe pasar a un nuevo nivel de altura.</li>
      </ul>
      <p>Una secuencia melódica suele apoyarse en una secuencia armónica, la página siguiente.</p>`,
    cam: { target: [ST.mseq, 1.6, 0], az: -3, el: 6, dist: 54 }, lit: 'mseq', look: {}, scene: 'mseq',
    fig: "Un grado más grave, dos veces",
  },
  {
    kicker: '6.7', title: "Secuencia armónica", sub: "un patrón de acordes repetido a otro nivel de altura; quintas descendentes",
    body: `
      <p class="lede">Una <b>secuencia armónica</b> es un segmento de acordes seguido de inmediato por una o más transposiciones suyas, de nuevo normalmente a un intervalo constante.</p>
      <p>La más común es la <b>secuencia de quintas descendentes</b> (la progresión circular): cada fundamental baja una quinta (o sube una cuarta) hasta la siguiente. En C mayor el par I–IV se desplaza hacia abajo un grado, tres veces:</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: hv(0), stem: 'up' }, { notes: hv(1), stem: 'down' }] }, { clef: 'bass', voices: [{ notes: hv(2), stem: 'up' }, { notes: hv(3), stem: 'down' }] }],
        time: '2/2', under: M.HSEQ_RN, play: true, bpm: 88, label: `La secuencia de quintas descendentes: ${M.HSEQ_RN.join(' ')}` })}
      <p>Fundamentales: ${M.HSEQ.map(c => sh(M.rootOf(c))).join(' → ')}. El patrón de los dos primeros acordes, con sus voces y todo, se repite un grado más grave cada vez.</p>
      <p>Dentro de una secuencia, el patrón prevalece sobre algunos hábitos usuales: aquí vii° está en estado fundamental, y la conducción estricta duplica su fundamental, la sensible. Ambas cosas se aceptan porque la lógica de la secuencia guía al oído.</p>
      <p>Otras secuencias armónicas desplazan el patrón hacia arriba un grado (p. ej., alternando estado fundamental y primera inversión, el 5–6 ascendente) o hacia abajo una tercera. Escucha un patrón breve de acordes que se reinicia una y otra vez un grado más agudo o más grave; la soprano a menudo forma a la vez una secuencia melódica.</p>`,
    cam: { target: [ST.hseq + 0.6, 1.2, 0], az: -3, el: 6, dist: 56 }, lit: 'hseq', look: {}, scene: 'hseq',
    fig: "Quintas descendentes",
  },
];

const nfacts = k => () => { const n = n0(k); return [['note', T.show(n.n)], ['against', `${n.chord} (${M.chordTones(n.chord).map(sh).join(' ')})`], ['approached', M.moveWord(n.in)], ['left', M.moveWord(n.out)], ['beat', n.accented ? "en el pulso (acentuada)" : "entre pulsos (no acentuada)"], ...n.fig ? [['figures', n.fig]] : []]; };
export const PLATES = {
  open: { text: "Una melodía de notas del acorde, adornada: cada nota roja suena contra un acorde al que no pertenece, y se nombra según cómo llega y cómo se va.", facts: () => M.OPEN.ncts.map(n => [T.show(n.n), `${n.name}${n.fig ? ` ${n.fig}` : ''}, ${how(n)}`]) },
  pt: { text: "Una nota de paso llena una tercera entre dos notas del acorde: entra por grado y sigue por grado en la misma dirección. Entre pulsos es no acentuada.", facts: nfacts('pt') },
  apt: { text: "Una nota de paso acentuada cae en el pulso y suena con el acorde nuevo antes de pasar a él por grado.", facts: nfacts('apt') },
  nt: { text: "Las bordaduras se alejan de una nota del acorde por grado y vuelven directamente a ella: por encima (superior) o por debajo (inferior).", facts: () => M.G.nt.ncts.map(n => [n.name, `${T.show(n.n)}, ${how(n)}`]) },
  app: { text: "Una apoyatura salta hacia una disonancia en el pulso y resuelve por grado, normalmente en sentido contrario.", facts: nfacts('app') },
  et: { text: "Una escapada se aleja de una nota del acorde por grado, a contratiempo, y luego salta en sentido contrario hacia el acorde siguiente.", facts: nfacts('et') },
  sus: { text: "Un retardo: preparado como nota del acorde, mantenido mientras cambia el bajo (ahora disonante) y resuelto hacia abajo por grado.", facts: nfacts('sus') },
  ant: { text: "Una anticipación hace sonar antes de tiempo una nota del acorde siguiente; cuando llega el acorde, la nota se repite.", facts: nfacts('ant') },
  ped: { text: "Un punto pedal: una nota sostenida bajo una armonía cambiante. Pertenece a algunos de los acordes que tiene encima y choca con otros.", facts: () => [['held', T.show(M.PEDAL.n)], ["acordes encima", M.G.ped.rn.map(([, r]) => r).join(' – ')], ["disonante contra", M.PEDAL.against.join(', ')]] },
  ret: { text: "Un retardo ascendente es un retardo que resuelve hacia arriba: aquí la sensible mantenida hasta el acorde de tónica.", facts: nfacts('ret') },
  bassline: { text: "Negras animadas con notas de paso en corcheas: bajo una soprano sostenida en el compás 1, en intercambio de voces en el compás 2.", facts: () => [["notas de paso del bajo", M.BASSLINE.loN.map(n => T.show(n.n)).join(', ')], ["nota de paso de la soprano", M.BASSLINE.upN.map(n => T.show(n.n)).join(', ')], ['all', "no acentuada, grado–grado"]] },
  susstaff: { text: "El retardo se mide contra el bajo: sus números son los intervalos sobre el bajo, con los intervalos compuestos reducidos (salvo el 9 de un 9–8).", facts: () => [["pentagrama superior", 'treble'], ["pentagrama inferior", 'bass']] },
  suspension: { text: "Preparación (una consonancia), retardo (la nota mantenida, ahora disonante contra un bajo nuevo), resolución (un grado hacia abajo). En la figura giran cuatro tipos.", facts: s => { const a = M.susAt(s); return [['type', a.T.fig], ['now', M.PHASE[a.ph]], ['figures', a.T.figs.join(', ')], ["voz mantenida", a.T.held === 'up' ? 'upper' : 'bass']]; } },
  chain: { text: "Una cadena de retardos: cada resolución se mantiene para convertirse en la preparación siguiente, sobre un bajo que desciende por grados.", facts: () => M.CHAIN.ncts.map(n => [T.show(n.n), `${n.fig} over ${n.chord}`]) },
  motive: { text: "El motivo: una idea breve que reaparece y se desarrolla. Dos grados hacia arriba y luego un salto de sexta hacia abajo.", facts: () => [['notes', M.voice(M.MOTIVE).map(e => T.show(e.notes[0])).join(' ')], ['rhythm', "corchea, corchea, negra, negra"]] },
  transformed: { text: "El motivo transformado. Cada nota se desliza desde donde estaba en el motivo hasta donde la sitúa el procedimiento.", facts: s => { const a = M.motiveAt(s, false); return [['procedure', a.x.name], ["qué cambia", a.x.what], ['notes', a.x.ns.map(x => T.show(x.n)).join(' ')]]; } },
  mseq: { text: "Una secuencia melódica: el segmento, luego lo mismo un grado más grave, y otra vez.", facts: s => { const a = M.seqAt(s); return [['statement', a.k < M.SEQ.length ? `${a.k + 1} of ${M.SEQ.length}` : 'cadence'], ['interval', "baja un grado cada vez"]]; } },
  statements: { text: "Tres enunciados de un segmento, cada uno un grado diatónico más grave.", facts: () => M.SEQ.map((s, k) => [`statement ${k + 1}`, M.voice(s).map(e => sh(e.notes[0])).join(' ')]) },
  hseq: { text: "La secuencia de quintas descendentes: el par I–IV y sus transposiciones un grado hacia abajo.", facts: s => { const a = M.hseqAt(s), k = Math.min(a.k, M.HSEQ.length - 1); return [['chord', M.HSEQ_RN[k]], ['root', sh(M.rootOf(M.HSEQ[k]))], ['pair', `${Math.floor(k / 2) + 1} de 4`]]; } },
  roots: { text: "Las fundamentales bajan una quinta y suben una cuarta alternadamente, así que la fundamental de cada acorde está una quinta por encima de la del siguiente.", facts: () => [['roots', M.HSEQ.map(c => sh(M.rootOf(c))).join(' ')]] },
};
