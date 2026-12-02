// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Every chord and numeral comes from model.js (and ../theory.js); every four-part example is one model.js
// progression (checked with T.vlErrors), drawn by ../score.js on a grand staff and played.
import * as M from './model.js';
import { ST, rnHtml } from './world.js';
import { score, listen } from '../score.js';
import { tex } from '../engine/tex.js';

const { T } = M;
const deg = n => tex.inline(`\\hat{${n}}`);                          // scale degree: 1̂
const sh = n => T.show(n, false);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const KEY = k => T.keyName(k);
const spell = (k, rn) => T.roman(k, rn).names.map(n => sh(n + '4')).join('–');
const R = rnHtml;
const prog = p => p.chords.map(c => R(c.rn)).join(' – ');
// a progression on a grand staff (S and A in the treble, T and B in the bass), each chord one value of `durs`,
// barlines where the meter's measures end
function satb(p, { durs = p.chords.map(() => 'w'), time = null, under = p.chords.map(c => c.rn), label, bpm = 72 } = {}) {
  const bar = time ? T.meter(time).bar : 4, len = d => T.DUR[d[0]] * (d.endsWith('.') ? 1.5 : 1);
  const line = v => { let t = 0; return p.chords.map((c, i) => { t += len(durs[i]); const end = i < p.chords.length - 1 && Math.abs(t % bar) < 1e-6; return `${c.n[v]}${durs[i]}${end ? ' |' : ''}`; }).join(' '); };
  return score({ key: p.key, time, staves: [{ clef: 'treble', voices: [{ notes: line(0), stem: 'up' }, { notes: line(1), stem: 'down' }] }, { clef: 'bass', voices: [{ notes: line(2), stem: 'up' }, { notes: line(3), stem: 'down' }] }],
    under, play: true, bpm, label: label ?? `${KEY(p.key)}: ${p.chords.map(c => c.rn).join(', ')}, a cuatro voces` });
}
const fnOf = rn => ({ I: 'tonic', i: 'tonic', vi: "tónica o predominante", VI: "tónica o predominante", iii: "tónica (poco frecuente)", III: "el mayor relativo", IV: 'predominant', iv: 'predominant', ii: 'predominant', iio: 'predominant', V: 'dominant', viio: 'dominant' })[rn];
// the triads that hold a scale degree (major key): for harmonizing a soprano note
const HARM_KEY = 'C', TRIADS = ['I', 'ii', 'iii', 'IV', 'V', 'vi'];
const holders = d => { const n = T.name(T.keyScale(HARM_KEY)[d - 1]); return TRIADS.filter(rn => M.holds(HARM_KEY, rn).includes(n)); };
const Q7 = (k, rn) => T.QUALITY_NAMES[T.roman(k, rn).quality];

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Progresiones de acordes", sub: "función predominante, vi y iii, cadencias y acordes de cuarta y sexta",
    body: `
      <p class="lede">Los acordes de una tonalidad tienen funciones. La tónica es el hogar; la dominante tira de vuelta hacia ella; la <b>predominante</b> conduce a la dominante. Las frases pasan por ellos en ese orden: tónica, predominante, dominante, tónica (T–PD–D–T).</p>
      <p>La figura ordena por función los acordes de ${KEY(M.MAP_KEY)}, en cuatro columnas, y recorre cuatro frases sobre ellas: ${M.PHRASES.map(p => p.path.map(([, rn]) => R(rn)).join(' – ')).join('; ')}. Cada movimiento va hacia la derecha o se queda dentro de su columna: en el estilo del siglo 18 las progresiones rara vez retroceden de la dominante a la predominante.</p>
      ${tbl(['function', "acordes (mayor)", "acordes (menor)"], [["tónica (T)", `${R('I')}; ${R('vi')} como sustituto; ${R('iii')} (poco frecuente)`, `${R('i')}; ${R('VI')}; ${R('III')}`], ["predominante (PD)", `${R('IV')}, ${R('ii')} (y sus séptimas); ${R('vi')} (débil)`, `${R('iv')}, ${R('iio6')}`], ["dominante (D)", `${R('V')}, ${R('V7')}, ${R('viio')}`, `${R('V')}, ${R('V7')}, ${R('viio')}`]])}
      ${listen(M.PHRASES.map(ph => ph.path.map(([, rn]) => `[${M.tileNotes(rn).map(n => T.transpose(n, '-P8')).join(' ')}]q`).join(' ') + ' rq').join(' '), { bpm: 84, text: "Reproduce las cuatro frases" })}
      <p>Este capítulo añade los acordes predominantes a las frases de tónica y dominante del capítulo anterior: IV y ii, sus acordes de séptima, la superdominante y la mediante, las cadencias que usan una predominante y las cuatro maneras en que puede aparecer una tríada en segunda inversión, un <b>acorde de cuarta y sexta</b>.</p>`,
    cam: { target: [ST.map, -0.6, 0], az: -4, el: 10, dist: 66 }, lit: 'map', look: {}, scene: 'map',
    fig: "Tónica, predominante, dominante, tónica",
  },
  {
    kicker: '5.1', title: "Función predominante", sub: "IV y ii conducen a la dominante",
    body: `
      <p class="lede">Una frase puede ir directamente de la tónica a la dominante y volver (T–D–T). Insertar una <b>predominante</b> antes de la dominante (T–PD–D–T) se aleja primero más de la tónica, de modo que el regreso por la dominante establece la tonalidad con más fuerza.</p>
      <p>Los dos acordes predominantes son la <b>subdominante</b>, ${R('IV')} (${spell('C', 'IV')} en C mayor), y la <b>supertónica</b>, ${R('ii')} (${spell('C', 'ii')}). Comparten ${deg(4)} y ${deg(6)}, y ambos suelen poner ${deg(4)} en el bajo, que luego sube por grados conjuntos hasta ${deg(5)} bajo la dominante: ${R('IV')} en estado fundamental, ${R('ii')} en primera inversión como ${R('ii6')}.</p>
      ${satb(M.PREDOM, { label: "C mayor: I, IV, ii6, V, I a cuatro voces" })}
      <p>Aquí la zona predominante contiene dos acordes: ${R('IV')} pasa a ${R('ii6')} sobre el mismo bajo F, y solo cambia la soprano (de C a D). Así trabajan los compositores: el <b>fondo</b> T–PD–D–T se rellena en la <b>superficie</b> (el primer plano) con más acordes, y cada zona se expande en muchas combinaciones que siguen las convenciones de la música tonal.</p>
      <ul>
        <li>${R('IV')}–${R('V')} no tiene ninguna nota común: mueve las voces superiores hacia abajo, contra el bajo ascendente, para evitar quintas y octavas paralelas.</li>
        <li>En ${R('ii6')}, duplica el bajo (${deg(4)}), la tercera del acorde.</li>
        <li>El orden es lo esencial: una dominante normalmente no vuelve a una predominante (${R('V')}–${R('IV')} es una <b>regresión</b>, que se evita en el estilo del siglo 18).</li>
      </ul>`,
    cam: { target: [ST.predom, 6.0, 0], az: -4, el: 6, dist: 44 }, lit: 'pdMajor', look: {}, scene: 'predom',
    fig: "Predominantes en C mayor",
  },
  {
    kicker: '5.1', title: "Predominantes en modo menor y bajo una melodía", sub: "iv y ii° seis; elegir una predominante para una nota de la soprano",
    body: `
      <p class="lede">En modo menor las predominantes son <b>${R('iv')}</b>, una tríada menor, y <b>${R('iio')}</b>, una tríada disminuida. ${R('iio')} se usa casi siempre en primera inversión, ${R('iio6')}, lo que mantiene su quinta disminuida fuera del bajo.</p>
      ${satb(M.IV_MINOR, { label: "A menor: i, iv, V, i a cuatro voces" })}
      ${satb(M.PREDOM_MINOR, { label: "A menor: i, ii°6, V, i a cuatro voces" })}
      <p>En ${KEY('a')}, ${R('iv')} es ${spell('a', 'iv')} y ${R('iio6')} es ${spell('a', 'iio')} sobre D. Ambas mantienen ${deg(6)}, F, que desciende un semitono hasta ${deg(5)}, E, en la dominante (azul en la figura). Nunca lleves ${deg(6)} hasta la sensible elevada, G♯: esa segunda aumentada melódica es un error de conducción de voces.</p>
      <p><b>Armonizar una melodía.</b> Elige una predominante que contenga la nota de la soprano. En una tonalidad mayor:</p>
      ${tbl(['soprano', "predominantes que la contienen", "otras tríadas"], [4, 6, 2, 1].map(d => [deg(d), holders(d).filter(r => ['IV', 'ii'].includes(r)).map(R).join(', ') || '–', holders(d).filter(r => !['IV', 'ii'].includes(r)).map(R).join(', ')]))}
      <p>Una soprano ${deg(4)} o ${deg(6)} antes de la dominante toma ${R('IV')} o ${R('ii')} con naturalidad; ${deg(2)} toma ${R('ii')}; ${deg(1)} toma ${R('IV')}. Luego el bajo, normalmente ${deg(4)}, sube hasta ${deg(5)} para V.</p>`,
    cam: { target: [ST.predom, -5.4, 0], az: -4, el: 6, dist: 44 }, lit: 'pdMinor', look: {}, scene: 'predom',
    fig: "ii°⁶ en A menor",
  },
  {
    kicker: '5.2', title: "La superdominante", sub: "vi: un sustituto de la tónica o una predominante débil",
    body: `
      <p class="lede">La tríada de superdominante, ${R('vi')} (${R('VI')} en modo menor), comparte dos notas con la tónica y dos con la subdominante. Puede ocupar el lugar de la tónica, o conducir a una predominante, siendo ella misma una predominante más débil.</p>
      ${tbl(['chord', `in ${KEY('G')}`, "compartidas con vi"], ['I', 'vi', 'IV'].map(rn => [R(rn), spell('G', rn), rn === 'vi' ? '–' : M.holds('G', rn).filter(n => M.holds('G', 'vi').includes(n)).map(n => sh(n + '4')).join(', ')]))}
      <p>Su lugar habitual está entre la tónica y una predominante, con el bajo descendiendo por terceras, ${deg(1)}–${deg(6)}–${deg(4)}: ${prog(M.VI)}.</p>
      ${satb(M.VI, { label: "G mayor: I, vi, IV, V, I a cuatro voces" })}
      <p>De ${R('I')} a ${R('vi')}, dos voces superiores conservan sus notas comunes y una sube por grados conjuntos; de ${R('vi')} a ${R('IV')}, de nuevo dos se mantienen. En modo menor, ${R('VI')} es una tríada mayor sobre el ${deg(6)} bajado (${spell('a', 'VI')} en A menor) y funciona igual.</p>
      <p>Como ${R('vi')} puede oírse como tónica, una dominante que va a ella en lugar de a ${R('I')} suena como una sorpresa: la página siguiente.</p>`,
    cam: { target: [ST.vi, 1.8, 0], az: -4, el: 6, dist: 40 }, lit: 'viProg', look: {}, scene: 'vi',
    fig: "I – vi – IV – V – I",
  },
  {
    kicker: '5.2', title: "La progresión rota", sub: "V a vi en lugar de V a I",
    body: `
      <p class="lede">Algunas progresiones son lo bastante características como para tener nombre. En la <b>progresión rota</b> la dominante va a un acorde distinto de la tónica, casi siempre la superdominante: ${R('V')}–${R('vi')} en modo mayor, ${R('V')}–${R('VI')} en modo menor.</p>
      ${satb(M.DECEPTIVE, { label: "D mayor: I, IV, V, vi a cuatro voces" })}
      <p>El bajo, que descendería de ${deg(5)} a ${deg(1)}, sube por grados conjuntos hasta ${deg(6)} (rojo en la figura); el acorde fantasma es el ${R('I')} que el oído esperaba. Las voces superiores se comportan como si hubiera llegado la tónica:</p>
      <ul>
        <li>la sensible sube a ${deg(1)} (azul), y ${deg(2)} baja a ${deg(1)};</li>
        <li>la voz restante baja, de modo que se duplica la <b>tercera</b> de ${R('vi')} (la nota de la tónica);</li>
        <li>las voces superiores se mueven en contra del bajo ascendente, lo que evita quintas y octavas paralelas.</li>
      </ul>
      <p>En modo menor la tercera duplicada importa más: llevar la sensible a cualquier sitio que no sea hacia arriba, a la tónica, produciría una segunda aumentada.</p>
      ${satb(M.DECEPTIVE_MINOR, { label: "A menor: i, iv, V, VI a cuatro voces" })}`,
    cam: { target: [ST.deceptive + 0.6, 1.8, 0], az: -4, el: 6, dist: 42 }, lit: 'decProg', look: {}, scene: 'deceptive',
    fig: "V – vi, y el I que no llegó",
  },
  {
    kicker: '5.3', title: "Acordes de séptima predominantes", sub: "ii⁷ y IV⁷: séptimas que se preparan y descienden",
    body: `
      <p class="lede">Una séptima añadida a una tríada predominante no cambia su función. ${R('ii7')} y su primera inversión ${R('ii65')} (con ${deg(4)} en el bajo, como ${R('IV')} y ${R('ii6')}) son los más habituales; ${R('IV7')} también aparece.</p>
      ${tbl(['chord', "en una tonalidad mayor", "en una tonalidad menor"], [['ii7', 'iiø7'], ['IV7', 'iv7']].map(([maj, min]) => [`${R(maj)} / ${R(min.replace('ø7', 'ø7'))}`, `${Q7('F', maj)}: ${spell('F', maj)} en F`, `${Q7('a', min)}: ${spell('a', min)} en A menor`]))}
      <p>Como en casi todos los acordes de séptima, la <b>séptima del acorde resuelve hacia abajo por grados conjuntos</b>. Normalmente también se <b>prepara</b>: la misma altura suena en la misma voz en el acorde anterior. En el ejemplo, el F del tenor se mantiene desde ${R('I')} y baja a E en ${R('V')}.</p>
      ${satb(M.SEVENTH, { label: "F mayor: I, ii65, V, I a cuatro voces; el F del tenor se mantiene y luego baja a E" })}
      <p>La séptima también puede <b>retenerse</b>: mantenerse en la misma voz hasta el acorde siguiente antes de resolver. Esto ocurre cuando ${R('ii7')} o ${R('ii65')} pasa a un acorde de cuarta y sexta cadencial, donde la séptima se convierte en la cuarta sobre el bajo y luego desciende (5.6):</p>
      ${satb(M.RETAINED, { durs: ['h', 'h', 'h', 'h', 'w'], time: '4/4', under: ['I', 'ii65', 'V64', '5/3', 'I'], label: "C mayor: I, ii65, V cuarta y sexta, quinta y tercera, I; el C de la soprano se mantiene y luego baja a B" })}`,
    cam: { target: [ST.seventh, 1.8, 0], az: -4, el: 6, dist: 38 }, lit: 'sevProg', look: {}, scene: 'seventh',
    fig: "ii⁶₅: la séptima sostenida, luego descendente",
  },
  {
    kicker: '5.4', title: "La mediante", sub: "iii, poco frecuente en modo mayor; III, el mayor relativo en modo menor",
    body: `
      <p class="lede">La tríada de mediante rara vez se usa en las progresiones del siglo 18. En modo mayor, ${R('iii')} (${spell('C', 'iii')} en C) comparte dos notas con la tónica y dos con la dominante, así que ni abandona claramente el hogar ni empuja hacia él.</p>
      <p>Cuando ${R('iii')} aparece, suele armonizar ${deg(7)} mientras la soprano desciende de ${deg(1)} hacia ${deg(6)}, y continúa hacia ${R('IV')} o ${R('vi')} (azul en la figura):</p>
      ${satb(M.MEDIANT, { label: "C mayor: I, iii, IV, V, I a cuatro voces" })}
      <p>En modo menor la mediante es más común. ${R('III')} es una tríada mayor sobre el ${deg(3)} bajado, construida con el ${deg(7)} natural (${spell('a', 'III')} en A menor, G natural, no G♯), y es la tríada de tónica del <b>mayor relativo</b>. Una frase en modo menor que pasa a ${R('III')} se inclina hacia esa tonalidad.</p>
      ${satb(M.MEDIANT_MINOR, { label: "A menor: i, III, iv, V, i a cuatro voces" })}`,
    cam: { target: [ST.mediant, -0.6, 0], az: -4, el: 6, dist: 68 }, lit: 'iiiMajor', look: {}, scene: 'mediant',
    fig: "iii en C mayor; III en A menor",
  },
  {
    kicker: '5.5', title: "Cadencias y función predominante", sub: "cadencias plagal, frigia y rota",
    body: `
      <p class="lede">La cadencia auténtica (${R('V')}–${R('I')}) y la semicadencia (que termina en ${R('V')}) cierran las frases con la dominante. Otras tres cadencias involucran a la predominante o sustituyen la tónica.</p>
      <ul>
        <li><b>Cadencia plagal</b>: ${R('IV')}–${R('I')} (${R('iv')}–${R('i')} en modo menor). La predominante va directamente a la tónica; a menudo sigue a una cadencia auténtica como una breve extensión.</li>
        <li><b>Semicadencia frigia</b>: ${R('iv6')}–${R('V')}, <b>solo en tonalidades menores</b>. El bajo desciende un semitono, de ${deg(6)} a ${deg(5)}, mientras la soprano suele subir a ${deg(5)}, y las voces externas se abren de una sexta a una octava. El descenso por semitono en el bajo recuerda al modo frigio, de ahí el nombre.</li>
        <li><b>Cadencia rota</b>: ${R('V')}–${R('vi')} (${R('V')}–${R('VI')}) al final de una frase. Evita el ${R('V')}–${R('I')} de una cadencia auténtica poniendo un acorde que no es la tónica donde debería estar la tónica, así que la frase debe continuar.</li>
      </ul>
      ${M.CADENCES.map(c => satb(c.p, { label: `cadencia ${c.name} en ${KEY(c.p.key)}: ${c.p.chords.map(x => x.rn).join(', ')}` })).join(' ')}
      <p>En el examen, nombra una cadencia por sus dos últimos acordes: escucha el bajo. Una quinta hacia abajo (o una cuarta hacia arriba) hasta la tónica es auténtica; ${deg(4)} a ${deg(1)} es plagal; un semitono hacia abajo hasta ${deg(5)} en modo menor es frigia; un grado hacia arriba de ${deg(5)} a ${deg(6)} es rota.</p>`,
    cam: { target: [ST.cadences, 1.8, 0], az: -4, el: 6, dist: 44 }, lit: 'cadences', look: {}, scene: 'cadences',
    fig: "Plagal, semicadencia frigia, rota",
  },
  {
    kicker: '5.6', title: "El acorde de cuarta y sexta cadencial", sub: "V⁶₄–⁵₃: una doble suspensión sobre la dominante",
    body: `
      <p class="lede">Una tríada en segunda inversión, un <b>acorde de cuarta y sexta</b>, tiene su quinta en el bajo y una cuarta por encima. Como esa cuarta es una disonancia contra el bajo, los acordes de cuarta y sexta aparecen solo en cuatro contextos: <b>cadencial</b>, <b>de pedal</b> (de floreo), <b>de paso</b> y <b>arpegiado</b>.</p>
      <p>El <b>acorde de cuarta y sexta cadencial</b> llega justo antes de la dominante, a menudo en una cadencia. Sus notas son las de la tríada de tónica, pero no actúa como tónica: sobre la propia nota de bajo de la dominante, su sexta y su cuarta descienden por grados conjuntos hasta la quinta y la tercera de ${R('V')}. Es un adorno de la dominante, una doble suspensión.</p>
      ${satb(M.CAD64, { durs: ['h', 'h', 'h', 'h', 'w'], time: '4/4', under: ['I', 'IV', 'V64', '5/3', 'I'], label: "G mayor: I, IV, V cuarta y sexta, quinta y tercera, I; el bajo D se mantiene mientras B baja a A y G a F sostenido" })}
      <p>En ${KEY('G')}, sobre el bajo D sostenido: la sexta, ${sh(M.SUSP[0].from)}, desciende a ${sh(M.SUSP[0].to)}; la cuarta, ${sh(M.SUSP[1].from)}, desciende a ${sh(M.SUSP[1].to)}. De ahí su rótulo, ${R('V')} con las cifras <sup>6</sup><sub>4</sub>–<sup>5</sup><sub>3</sub>: una sola dominante cuyas voces superiores se mueven.</p>
      <p>Cae en un <b>tiempo más fuerte</b> que el ${R('V')} al que resuelve: aquí en el tiempo 1, con ${R('V')} en el tiempo 3.</p>`,
    cam: { target: [ST.cad64, 6.0, 0], az: -4, el: 6, dist: 44 }, lit: 'susp', look: {}, scene: 'cad64',
    fig: "De la sexta a la quinta, de la cuarta a la tercera",
  },
  {
    kicker: '5.6', title: "Escribir el acorde de cuarta y sexta cadencial", sub: "aproximación, duplicación, resolución, bajo cifrado",
    body: `
      <p class="lede">El acorde de cuarta y sexta cadencial sigue a una predominante (${R('IV')}, ${R('ii6')}, ${R('ii65')}) y resuelve en ${R('V')} o ${R('V7')} sobre la misma nota del bajo.</p>
      <ul>
        <li><b>Duplica el bajo</b>, ${deg(5)}, la nota que se mantiene hasta ${R('V')}.</li>
        <li><b>La sexta y la cuarta sobre el bajo siempre resuelven hacia abajo por grados conjuntos</b>, a la quinta y la tercera; la voz que duplica el bajo suele mantenerse.</li>
        <li>Colócalo en un tiempo más fuerte que ${R('V')}.</li>
        <li>En el <b>bajo cifrado</b>, <sup>6</sup><sub>4</sub>–<sup>5</sup><sub>3</sub> bajo una misma nota del bajo dice exactamente esto: el 6 pasa al 5 y el 4 al 3.</li>
      </ul>
      ${satb(M.RETAINED, { durs: ['h', 'h', 'h', 'h', 'w'], time: '4/4', under: ['I', 'ii65', 'V64', '5/3', 'I'], label: "C mayor: I, ii65, V cuarta y sexta, quinta y tercera, I a cuatro voces" })}
      <p>Desde ${R('ii65')} la séptima del acorde, C, puede mantenerse hasta el acorde de cuarta y sexta, donde es la cuarta sobre G, y luego bajar a B con el resto de la resolución (rojo en la figura). La séptima sigue resolviendo hacia abajo por grados conjuntos; solo se retrasa.</p>
      <p>Errores comunes: un acorde de cuarta y sexta en un tiempo débil seguido de ${R('V')} en uno fuerte; la cuarta que sube en lugar de bajar; y tratar el acorde de cuarta y sexta como una tónica, siguiendo hacia ${R('IV')} o ${R('vi')} en lugar de hacia ${R('V')}.</p>`,
    cam: { target: [ST.cad64, -5.4, 0], az: -4, el: 6, dist: 44 }, lit: 'retained', look: {}, scene: 'cad64',
    fig: "ii⁶₅ hacia V⁶₄–⁵₃",
  },
  {
    kicker: '5.7', title: "El acorde de cuarta y sexta de paso", sub: "armonizar una nota de paso en el bajo",
    body: `
      <p class="lede">Un <b>acorde de cuarta y sexta de paso</b> armoniza la nota central de un fragmento de escala de tres notas en el bajo, ascendente o descendente: la nota del bajo es una nota de paso, y el acorde de cuarta y sexta se construye sobre ella.</p>
      ${satb(M.PASSING, { durs: ['h', 'q', 'h.'], time: '3/4', label: "C mayor: I, V cuarta y sexta, I6; el bajo sube C, D, E" })}
      <p>En ${prog(M.PASSING)} el bajo sube ${M.PASSING.chords.map(c => sh(c.n[3])).join('–')} bajo una tónica que cambia de inversión; ${R('V64')} (${spell('C', 'V')}) llena el hueco. A la inversa, ${R('I6')}–${R('V64')}–${R('I')} desciende.</p>
      <ul>
        <li>Cae en un <b>tiempo débil</b>.</li>
        <li><b>Duplica la quinta</b> del acorde: el bajo.</li>
        <li><b>Todas las voces se mueven por grados conjuntos</b> (o mantienen una nota común).</li>
      </ul>
      <p>La misma nota de paso del bajo puede armonizarse con ${R('viio6')} en su lugar: ${R('I')}–${R('viio6')}–${R('I6')}.</p>`,
    cam: { target: [ST.passing, 1.8, 0], az: -4, el: 6, dist: 32 }, lit: 'passing', look: {}, scene: 'passing',
    fig: "Un acorde de cuarta y sexta sobre un bajo de paso",
  },
  {
    kicker: '5.7', title: "El acorde de cuarta y sexta de pedal", sub: "movimiento de floreo sobre un bajo sostenido",
    body: `
      <p class="lede">En un <b>acorde de cuarta y sexta</b> de <b>pedal</b> (o de <b>floreo</b>), el bajo permanece quieto mientras la tercera y la quinta de una tríada en estado fundamental suben por grados conjuntos a sus notas vecinas superiores y vuelven.</p>
      ${satb(M.PEDAL, { durs: ['q', 'q', 'h'], time: '4/4', label: "C mayor: I, IV cuarta y sexta, I sobre un C sostenido" })}
      <p>Sobre la tónica C, E sube a F y G a A, formando ${R('IV64')} (${spell('C', 'IV')} con C en el bajo), y luego ambas vuelven. Sobre un bajo de dominante el mismo movimiento da ${R('V')}–${R('I64')}–${R('V')}.</p>
      <ul>
        <li>El acorde de cuarta y sexta suele caer en un <b>tiempo débil</b>, entre dos enunciados del mismo acorde.</li>
        <li>El bajo se mantiene (nota pedal) y se duplica en el acorde de cuarta y sexta.</li>
        <li>Solo se mueven las dos voces de floreo; la otra voz superior se mantiene.</li>
      </ul>`,
    cam: { target: [ST.pedal, 1.8, 0], az: -4, el: 6, dist: 32 }, lit: 'pedal', look: {}, scene: 'pedal',
    fig: "Floreos sobre un pedal",
  },
  {
    kicker: '5.7', title: "El acorde de cuarta y sexta arpegiado", sub: "el bajo arpegia un acorde",
    body: `
      <p class="lede">Un <b>acorde de cuarta y sexta arpegiado</b> es un subproducto de que el bajo recorra una tríada mientras las voces superiores se mantienen: cuando el bajo llega a la quinta, el acorde está un instante en segunda inversión, pero no ha llegado ninguna armonía nueva.</p>
      ${satb(M.ARPEG, { durs: ['q', 'q', 'q', 'q'], time: '4/4', label: "C mayor: I, I6, I cuarta y sexta, I; el bajo arpegia C, E, G" })}
      <p>El bajo puede arpegiar toda la tríada, como arriba, o alternar fundamental y quinta, como en un acompañamiento de vals o de marcha:</p>
      ${score({ key: 'C', time: '3/4', staves: [{ clef: 'treble', voices: [{ notes: "rq [E4 G4 C5]q [E4 G4 C5]q | rq [E4 G4 C5]q [E4 G4 C5]q | rq [F4 G4 B4]q [F4 G4 B4]q | rq [E4 G4 C5]h" }] }, { clef: 'bass', voices: [{ notes: "C3q rq rq | G2q rq rq | G2q rq rq | C3q rh" }] }], under: ['I', '', '', 'I64', '', '', 'V7', '', '', 'I'], play: true, bpm: 132, label: "Un vals: el bajo alterna C y G bajo un acorde de C mayor, luego V7 a I" })}
      <p>Los cuatro acordes de cuarta y sexta, uno junto a otro:</p>
      ${tbl(['type', 'bass', 'beat', "voces superiores"], [['cadential', "se mantiene hasta V (5̂)", 'strong', "6 y 4 bajan a 5 y 3"], ['passing', "una nota de paso (grado, grado)", 'weak', "por grados conjuntos; quinta duplicada"], ["pedal (de floreo)", 'held', 'weak', "vecinas superiores y vuelta"], ['arpeggiated', "saltos dentro de un solo acorde", 'any', 'hold']].map(r => [`<b>${r[0]}</b>`, r[1].replace('5̂', deg(5)), r[2], r[3]]))}`,
    cam: { target: [ST.arpeggiated, 1.8, 0], az: -4, el: 6, dist: 34 }, lit: 'arpeggiated', look: {}, scene: 'arpeggiated',
    fig: "Un acorde, con su bajo arpegiado",
  },
];

// the chord sounding in a scene's progression, for the plates
const nowIn = (s, key, p, from = 0, span = 0.75) => { const k = M.colAt(s, key, p.chords.length, from, span).k; return k >= 0 ? p.chords[k] : null; };
const nowFacts = (s, key, p, from, span) => { const c = nowIn(s, key, p, from, span); return c ? [['now', R(c.rn)], ["notas (S A T B)", c.n.map(sh).join(' ')], ['function', /64$/.test(c.rn) ? "un acorde de cuarta y sexta: de adorno" : fnOf(c.rn.replace(/\d+$/, '')) ?? '–']] : [['now', 'rest']]; };
const progFacts = p => [['key', KEY(p.key)], ['progression', prog(p)], ["errores de conducción de voces", `${M.errors(p).length}`]];
export const PLATES = {
  map: { text: "Los acordes de C mayor por función. Los acordes de tónica son el hogar; los de predominante alejan y conducen hacia la dominante; los de dominante vuelven a la tónica. vi está en la columna de la tónica pero puede continuar como predominante débil; iii se usa rara vez. Una frase avanza de izquierda a derecha y termina en I, o en vi en una progresión rota.", facts: s => { const a = M.phraseAt(s); return [['phrase', a.p.name], ['now', a.j >= 0 ? R(a.p.path[a.j][1]) : 'rest'], ['notes', a.j >= 0 ? T.roman(M.MAP_KEY, a.p.path[a.j][1]).names.map(n => sh(n + '4')).join(' ') : '–']]; } },
  flow: { text: "El orden habitual de las funciones: tónica, predominante, dominante, tónica. Moverse dentro de una columna es correcto; volver de la dominante a la predominante (una regresión) se evita en el estilo del siglo 18.", facts: () => [['order', "T → PD → D → T"], ['avoided', "D → PD"]] },
  pdMajor: { text: "Dos predominantes seguidas: IV, luego ii⁶ sobre el mismo bajo F (solo se mueve la soprano, de C a D), luego V e I. En ii⁶ se duplica el bajo, la tercera del acorde.", facts: s => [...nowFacts(s, 'predom', M.PREDOM, 0, 0.375), ...progFacts(M.PREDOM)] },
  pdMinor: { text: "ii°⁶ en A menor: B D F sobre D, con su tercera duplicada. El F del alto, 6̂, baja un semitono a E en V.", facts: s => [...nowFacts(s, 'predom', M.PREDOM_MINOR, 0.5, 0.375), ...progFacts(M.PREDOM_MINOR)] },
  viProg: { text: "I – vi – IV – V – I en G mayor. El bajo desciende por terceras de G a E y a C; en cada paso dos voces superiores conservan sus notas comunes.", facts: s => [...nowFacts(s, 'vi', M.VI), ...progFacts(M.VI)] },
  decProg: { text: "La progresión rota. V va a vi: el bajo sube un grado en lugar de bajar una quinta; la sensible sigue subiendo a la tónica, y la tercera de vi, D, se duplica. El fantasma es el I esperado.", facts: s => [...nowFacts(s, 'deceptive', M.DECEPTIVE), ["duplicada en vi", sh(M.DECEPTIVE.chords[3].n[0]) + " (la tercera)"]] },
  sevProg: { text: "ii⁶₅ en F mayor: G B♭ D F sobre B♭. La séptima, F, se prepara en el tenor (mantenida desde I) y resuelve hacia abajo por grados conjuntos a E en V.", facts: s => [...nowFacts(s, 'seventh', M.SEVENTH), ['seventh', `${sh(M.SEVENTH.chords[1].n[M.SEV_VOICE])} → ${sh(M.SEVENTH.chords[2].n[M.SEV_VOICE])}`], ['quality', Q7('F', 'ii7')]] },
  iiiMajor: { text: "iii armoniza la sensible mientras la soprano desciende C, B, A; continúa hacia IV. Poco frecuente en el estilo del siglo 18.", facts: s => [...nowFacts(s, 'mediant', M.MEDIANT, 0, 0.375), ['iii', spell('C', 'iii')]] },
  iiiMinor: { text: "III en A menor es C mayor: la tónica del mayor relativo, construida con el 7̂ natural (G, no G♯).", facts: s => [...nowFacts(s, 'mediant', M.MEDIANT_MINOR, 0.5, 0.375), ['III', spell('a', 'III')], ["mayor relativo", KEY(T.relative('a'))]] },
  cadences: { text: "Tres cadencias: plagal IV–I en C mayor; semicadencia frigia iv⁶–V en A menor (el bajo de F a E, un semitono, en rojo); cadencia rota V–vi en C mayor (el bajo de G sube a A, en azul).", facts: s => { const all = M.CADENCES.flatMap(c => c.p.chords.map(x => ({ ...x, name: c.name }))), k = M.colAt(s, 'cadences', all.length).k; return [['now', k >= 0 ? `${R(all[k].rn)} (${all[k].name})` : 'rest'], ...M.CADENCES.map(c => [c.name, prog(c.p)])]; } },
  cad64: { text: "I – IV – V⁶₄–⁵₃ – I en G mayor. Las notas del acorde de cuarta y sexta son G, B y D, la tríada de tónica, pero sobre D actúa como una dominante adornada.", facts: s => [...nowFacts(s, 'cad64', M.CAD64, 0, 0.375), ...progFacts(M.CAD64)] },
  susp: { text: "La doble suspensión: sobre el bajo D sostenido, la sexta (B) baja a la quinta (A) y la cuarta (G) a la tercera (F♯). Ambas resuelven hacia abajo por grados conjuntos.", facts: () => [...M.SUSP.map(x => [`${x.fig} → ${x.res}`, `${sh(x.from)} → ${sh(x.to)}`]), ['bass', `${sh(M.CAD64.chords[M.CAD].n[3])}, sostenido y duplicado`]] },
  retained: { text: "ii⁶₅ hacia el acorde de cuarta y sexta cadencial en C mayor: el C de la soprano, la séptima de ii⁶₅, se mantiene como la cuarta sobre G y luego baja a B.", facts: s => [...nowFacts(s, 'cad64', M.RETAINED, 0.5, 0.375), ...progFacts(M.RETAINED)] },
  passing: { text: "El acorde de cuarta y sexta de paso: I – V⁶₄ – I⁶. El bajo pasa por C–D–E; el acorde de cuarta y sexta está sobre la nota de paso, con su quinta (D) duplicada, y cada voz por grados conjuntos o mantenida.", facts: s => [...nowFacts(s, 'passing', M.PASSING), ['bass', M.PASSING.chords.map(c => sh(c.n[3])).join(' – ')]] },
  pedal: { text: "El acorde de cuarta y sexta de pedal: I – IV⁶₄ – I sobre un C sostenido. E y G suben por grados conjuntos a F y A y vuelven.", facts: s => [...nowFacts(s, 'pedal', M.PEDAL), ['bass', `${sh(M.PEDAL.chords[0].n[3])}, sostenido`]] },
  arpeggiated: { text: "El acorde de cuarta y sexta arpegiado: un solo acorde de tónica, con su bajo saltando C–E–G mientras las voces superiores se mantienen. El acorde de cuarta y sexta es solo el momento en que el bajo llega a G.", facts: s => [...nowFacts(s, 'arpeggiated', M.ARPEG), ['bass', M.ARPEG.chords.map(c => sh(c.n[3])).join(' – ')]] },
};
