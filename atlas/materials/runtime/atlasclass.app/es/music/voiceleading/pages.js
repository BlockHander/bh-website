// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Every voicing, numeral, interval and error comes from model.js (computed with ../theory.js); every score is
// drawn by ../score.js and plays. The voice-leading rules are the CED's (PIT-4, PIT-2, PIT-3, FOR-1) and the AP scoring
// guidelines' Definitions of Common Voice-Leading Errors (DCVLE).
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';
import { tex } from '../engine/tex.js';

const { T } = M;
const deg = n => tex.inline(`\\hat{${n}}`);                          // scale degree: 1̂
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sh = n => T.show(n);
const rn = M.rnHTML;
const prog = e => e.nums.map(rn).join('–');
// a four-voice (or soprano–bass) example on a grand staff: soprano and alto on the treble staff, tenor and bass on the
// bass staff; mark(v, i) → '!' (red) or '~' (blue) for voice v's note in chord i
function satb(e, { d = 'h', mark = () => '', under = e.nums, label, bpm = 60, time, over } = {}) {
  const n = e.chords[0].length, dur = i => e.durs?.[i] ?? d, bar = i => e.bars?.includes(i) ? ' |' : '';
  const line = v => e.chords.map((c, i) => c[v] + dur(i) + mark(v, i) + bar(i)).join(' ');
  const staves = n === 4 ? [{ clef: 'treble', voices: [{ notes: line(0), stem: 'up' }, { notes: line(1), stem: 'down' }] }, { clef: 'bass', voices: [{ notes: line(2), stem: 'up' }, { notes: line(3), stem: 'down' }] }]
    : [{ clef: 'treble', voices: [{ notes: line(0) }] }, { clef: 'bass', voices: [{ notes: line(1) }] }];
  return score({ staves, key: e.key, time, under, over, play: true, bpm, label: label ?? `${prog(e).replace(/<[^>]+>/g, '')} en ${e.keyName}, ${n === 4 ? "cuatro voces" : "soprano y bajo"}` });
}
const pairMark = (e, err) => { const vs = err.voices.split('').map(v => 'SATB'.indexOf(v)); return (v, i) => vs.includes(v) ? '!' : ''; };
const tendMark = e => (v, i) => { const t = e.tend.find(x => x.v === v && (x.at === i || x.at + 1 === i)); return t ? (t.kind === 'seventh' ? '!' : '~') : ''; };
const P = M.PHRASE, CP = M.CP, [EA0, , , , EA4] = M.ERRORS_A, [, EB1, EB2] = M.ERRORS_B;
const [PAC, IAC, IAC6, PIC] = M.CAD_A, [HC, PHC, PC, DC] = M.CAD_B, [S0, S1, S2] = M.SEVENTH, [I65, I43, I42] = M.INV_A, [LT7, LT43, LTH] = M.INV_B;
const cpE = { key: M.CP_KEY, keyName: T.keyName(M.CP_KEY), chords: CP.chords, nums: CP.nums };
const motE = { key: 'C', keyName: "C mayor", chords: M.MOTIONS.flatMap(m => m.chords), nums: M.MOTIONS.flatMap(m => [m.name, '']), bars: [1, 3, 5] };
const ivText = e => e.ivs ? e.ivs.map(i => `${i.gen}`) : null;

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Función armónica, cadencia y frase", sub: "contrapunto y conducción de voces a cuatro partes",
    body: `
      <p class="lede">Un acorde en un coral son cuatro melodías sonando a la vez: soprano, alto, tenor y bajo. La <b>conducción de voces</b> es cómo cada una de esas melodías se mueve hacia su siguiente nota cuando cambia la armonía.</p>
      <p>La figura toca una frase en ${P.keyName}: ${prog(P)}. Cada voz se desliza hasta su siguiente altura y deja atrás su nota; las varillas unen las notas de cada voz en una línea, y la línea de la soprano, la melodía, es azul.</p>
      ${satb(P, { label: `Una frase a cuatro voces en ${P.keyName}: ${P.nums.join(', ')}` })}
      <p>Los acordes tienen funciones. ${rn('I')} es la <b>tónica</b>, el hogar; ${rn('IV')} es una <b>predominante</b>, que aleja; ${rn('V')} es la <b>dominante</b>, que tira de vuelta hacia la tónica. La frase termina con V–I en estado fundamental y ${deg(1)} en la soprano: una <b>cadencia auténtica perfecta</b>, la manera más fuerte de terminar.</p>
      <p>Este capítulo sigue las convenciones de la escritura a voces del siglo 18 (el estilo de los corales de Bach): primero dos voces, soprano contra bajo; luego cuatro, con las reglas de espaciado, duplicación y movimiento; después la función armónica y las cadencias que cierran las frases; y por último los acordes de séptima, cuyas notas de tendencia deben resolver.</p>
      <p>En el examen estas destrezas se evalúan directamente: escribes cuatro voces a partir de un bajo cifrado y de números romanos, añades una línea de bajo a una melodía, anotas la soprano y el bajo de una progresión que oyes y detectas errores de conducción de voces. Cada error tiene un coste publicado, y este capítulo señala cada uno en rojo.</p>`,
    cam: { target: [ST.phrase, 2.6, 0], az: -4, el: 8, dist: 58 }, lit: 'chorale', look: {}, scene: 'phrase',
    fig: "Cuatro voces, una frase",
  },
  {
    kicker: '4.1', title: "Conducción de voces y movimiento", sub: "paralelo, directo, oblicuo, contrario",
    body: `
      <p class="lede">La conducción de voces describe cómo se mueve cada voz de un acorde al siguiente. Debe escribir, espaciar y duplicar correctamente cada acorde, mantener suave cada línea, conservar la independencia de las voces y resolver las notas de tendencia como espera el estilo (la séptima del acorde baja por grados conjuntos).</p>
      <p>Entre dos voces cualesquiera, el paso de un acorde al siguiente es de uno de cuatro tipos de movimiento:</p>
      <ul>
        <li><b>Paralelo</b>: ambas voces se mueven en la misma dirección con el mismo intervalo melódico.</li>
        <li><b>Directo</b>: ambas se mueven en la misma dirección, con intervalos distintos.</li>
        <li><b>Oblicuo</b>: una voz mantiene su nota mientras la otra se mueve.</li>
        <li><b>Contrario</b>: las voces se mueven en direcciones opuestas.</li>
      </ul>
      ${satb(motE, { label: "Soprano y bajo desde C mayor: movimiento paralelo, directo, oblicuo y contrario" })}
      <p>La figura parte en cada caso del mismo sonido de C mayor (${sh(M.MOTIONS[0].s[0])} sobre ${sh(M.MOTIONS[0].b[0])}, una décima) y mueve ambas voces; las flechas muestran hacia dónde fue cada una.</p>
      <p>El movimiento contrario y el oblicuo hacen que las voces suenen más independientes. El movimiento paralelo está bien en terceras, sextas y décimas, pero el movimiento entre las voces externas debe variar: nunca más de tres terceras paralelas ni tres sextas paralelas seguidas. Los intervalos <i>perfectos</i> paralelos, quintas y octavas, son errores (4.2): las dos voces se funden en una.</p>`,
    cam: { target: [ST.motion + 0.4, 2.8, 0], az: -4, el: 8, dist: 40 }, lit: 'motion', look: {}, scene: 'motion',
    fig: "Cuatro tipos de movimiento",
  },
  {
    kicker: '4.1', title: "Contrapunto soprano–bajo", sub: "primero, dos buenas voces externas",
    body: `
      <p class="lede">La soprano y el bajo son las voces que mejor oye quien escucha: la melodía arriba, el fundamento de la armonía abajo. La escritura a voces empieza con un par sólido de voces externas.</p>
      ${satb(cpE, { d: 'q', over: CP.ivs.map(i => `${i.gen}`), label: `Una soprano y un bajo en ${T.keyName(M.CP_KEY)}, con el intervalo sobre el bajo en cada pulso`, bpm: 72 })}
      <p>Sobre el pentagrama está el intervalo entre las dos voces en cada pulso, un intervalo compuesto reducido a uno simple (una décima cuenta como 3). Las convenciones:</p>
      <ul>
        <li><b>Melodía.</b> Las voces superiores se mueven sobre todo por grados conjuntos. Sus intervalos melódicos son segundas y terceras mayores y menores, cuartas justas y quintas justas: ningún intervalo aumentado o disminuido, nada mayor que una quinta.</li>
        <li><b>Armonía.</b> Nota contra nota, las voces externas forman consonancias: terceras, sextas y décimas, con quintas justas y octavas para variar. Una cuarta contra el bajo solo funciona en un patrón de cuarta y sexta (cadencial, de floreo o de paso).</li>
        <li><b>Independencia.</b> Varía el movimiento, con abundante movimiento contrario. Una quinta justa o una octava no debe pasar a otra del mismo tipo entre las mismas voces, ni en movimiento paralelo ni contrario.</li>
        <li><b>La sensible</b> en la soprano o en el bajo nunca se duplica y resuelve hacia arriba por grados conjuntos a la tónica.</li>
        <li><b>Las notas cromáticas</b> están bien en su contexto, pero evita la <b>falsa relación</b>: la nota sin alterar (F) en una voz justo antes de su forma alterada (F♯) en otra.</li>
      </ul>
      <p>Este par tiene los intervalos ${CP.ivs.map(i => i.gen).join(', ')}, y sus movimientos son ${[...new Set(CP.motions)].join(', ')}. Termina con ${deg(2)}–${deg(1)} sobre ${deg(5)}–${deg(1)}: una cadencia ${CP.cad.name}.</p>`,
    cam: { target: [ST.cp + 1.5, 2.6, 0], az: -3, el: 6, dist: 84 }, lit: 'cpsop', look: {}, scene: 'cp',
    fig: "Dos voces, intervalo a intervalo",
  },
  {
    kicker: '4.1', title: "Líneas de bajo, armonía implícita y frase", sub: "lo que dice una línea de bajo sobre los acordes; dónde terminan las frases",
    body: `
      <p class="lede">Una línea de bajo, sobre todo bajo una melodía, implica acordes completos. Los números romanos los nombran, con cifras arábigas para la inversión; un análisis es correcto solo si cada nota puede explicarse con los acordes que nombra.</p>
      ${satb(cpE, { d: 'q', label: `La misma soprano y el mismo bajo, con la armonía que implican`, bpm: 72 })}
      <p>Bajo el par de arriba, ${CP.b.map((n, i) => `${T.show(n, false)} (${rn(CP.nums[i])})`).join(', ')}: la nota de la soprano en cada pulso pertenece al acorde que implica el bajo. Para mantener fuerte la progresión implícita:</p>
      <ul>
        <li>Las tríadas de tónica, supertónica, subdominante y dominante (${rn('I')}, ${rn('ii')}, ${rn('IV')}, ${rn('V')}) bastan para una progresión aceptable.</li>
        <li>Repite un acorde en la misma posición solo de un pulso fuerte a uno débil (una frase puede comenzar con una repetición en pulso débil).</li>
        <li>El bajo salta más que las voces superiores. Saltos permitidos: terceras, cuartas y quintas justas, sextas y octavas, y una quinta disminuida descendente si resuelve. Tras un salto de octava, cambia de dirección; dos saltos en el mismo sentido deben delinear una tríada. Equilibra grados y saltos, subidas y bajadas.</li>
        <li>Las notas repetidas del bajo empiezan en un pulso fuerte (salvo al comienzo de la frase, o en una suspensión).</li>
        <li>Ritmo: en un coral el bajo se mueve sobre todo en negras, con algunas blancas y corcheas. Un bajo en 4/4 solo de blancas es atípico.</li>
      </ul>
      <p>La música está hecha de <b>frases</b>, ideas musicales completas que terminan con una <b>cadencia</b>, un punto de reposo que puntúa la música. Las frases de cuatro y de ocho compases son la norma. Una línea de bajo implica una cadencia al final de cada frase, y la última debe ser una cadencia auténtica perfecta (4.3).</p>
      <p>Cuando tomes un dictado armónico, escribe la soprano en su octava exacta; un bajo escrito una octava distinta se acepta. Cada nota que escribas debe justificarse en tus números romanos.</p>
      ${listen(CP.b.map(n => n + 'q').join(' '), { bpm: 72, text: "Reproduce solo la línea de bajo" })}`,
    cam: { target: [ST.cp + 1.5, 1.6, 0], az: 3, el: 10, dist: 80 }, lit: 'cpbass', look: {}, scene: 'cp',
    fig: "El bajo implica los acordes",
  },
  {
    kicker: '4.2', title: "Cuatro voces: SATB", sub: "registros, espaciado, posición cerrada y abierta",
    body: `
      <p class="lede">Las líneas se nombran según dónde se sitúan: <b>soprano, alto, tenor y bajo</b> (SATB), de aguda a grave. Las armonizaciones de corales y los ejercicios de bajo cifrado se escriben en esta textura de cuatro voces.</p>
      <p>En un sistema de piano, soprano y alto comparten el pentagrama de clave de sol (plicas de la soprano hacia arriba, las del alto hacia abajo) y tenor y bajo comparten el de clave de fa (tenor hacia arriba, bajo hacia abajo). Cada voz se mantiene en su registro:</p>
      ${tbl(['voice', 'range'], 'SATB'.split('').map(v => [M.VOICE_NAMES[v], M.RANGES[v].map(sh).join('–')]))}
      <p>Dentro de esos registros el compositor es libre de repartir las notas del acorde, lo que da al mismo acorde muchas <b>disposiciones</b>. Dos reglas las gobiernan:</p>
      <ul>
        <li><b>Espaciado.</b> Las voces superiores adyacentes (soprano–alto, alto–tenor) están a lo sumo a una octava. Tenor y bajo pueden estar más separados.</li>
        <li><b>Orden.</b> Mantén la soprano por encima del alto, el alto por encima del tenor y el tenor por encima del bajo: sin <b>voces cruzadas</b>.</li>
      </ul>
      <p>En <b>posición cerrada</b>, las tres voces superiores están tan juntas como permiten las notas del acorde: ninguna nota del acorde cabría entre vecinas. Cualquier otro espaciado es <b>posición abierta</b>. La figura muestra ${rn('I')} en C de las dos maneras, con el hueco entre voces superiores vecinas en azul.</p>
      ${satb({ key: 'C', keyName: "C mayor", chords: M.SPACING.map(e => e.chords[0]), nums: ['I', 'I'] }, { under: M.SPACING.map(e => e.name), label: "C mayor en posición cerrada, luego en posición abierta" })}`,
    cam: { target: [ST.ranges + 0.6, 2.8, 0], az: -4, el: 8, dist: 56 }, lit: 'ranges', look: {}, scene: 'ranges',
    fig: "Cuatro registros, dos espaciados",
  },
  {
    kicker: '4.2', title: "Escritura y duplicación", sub: "cuatro voces, tres notas del acorde",
    body: `
      <p class="lede">Una tríada tiene tres notas y un coral tiene cuatro voces, así que un miembro del acorde se <b>duplica</b>. Cuál es cuestión de convención, y la sensible y la séptima del acorde nunca lo son.</p>
      <p>Escribe primero cada acorde correctamente, con las alteraciones que necesite: en modo menor, ${rn('V')} y ${rn('viio')} necesitan la sensible elevada, que la armadura no da. Luego duplica:</p>
      <ul>
        <li>En una tríada, duplica la <b>fundamental</b> siempre que la conducción de voces lo permita. La tercera o la quinta pueden duplicarse cuando conduzca mejor.</li>
        <li>Duplica siempre una <b>nota que no sea de tendencia</b>: nunca la sensible, nunca la séptima del acorde.</li>
        <li>En un acorde de <b>cuarta y sexta</b>, duplica el bajo.</li>
        <li>Si se omite la quinta de un acorde de séptima en estado fundamental, duplica la fundamental.</li>
        <li>Después de un V7 completo en estado fundamental, la tónica puede tener tres fundamentales y una tercera, y ninguna quinta.</li>
      </ul>
      <p>La quinta (nunca la tercera) puede omitirse en una tríada en estado fundamental. Todo acorde invertido se escribe completo.</p>
      ${satb({ key: 'C', keyName: "C mayor", chords: M.DOUBLING.map(e => e.chords[0]), nums: M.DOUBLING.map(e => e.nums[0]) }, { d: 'w', mark: (v, i) => M.tendency(M.DOUBLING[i], M.DOUBLING[i].chords[0][v]) ? '~' : M.DOUBLING[i].count[M.DOUBLING[i].members[v]] > 1 ? '!' : '', bpm: 50, label: "Seis acordes en C mayor, notas duplicadas en rojo, notas de tendencia en azul" })}
      <p>En la figura cada voz cae en la casilla del miembro del acorde que canta. Una casilla con dos voces (roja) es el miembro duplicado; las fichas azules son notas de tendencia, siempre solas en su casilla.</p>
      ${tbl(['chord', "disposición (S A T B)", 'members'], M.DOUBLING.map(e => [rn(e.nums[0]), e.chords[0].map(sh).join(' '), M.MEMBERS.map((m, i) => e.count[i] ? `${m}${e.count[i] > 1 ? ` ×${e.count[i]}` : ''}` : '').filter(Boolean).join(', ')]))}`,
    cam: { target: [ST.doubling + 0.6, 3.0, 0], az: -4, el: 10, dist: 52 }, lit: 'members', look: {}, scene: 'doubling',
    fig: "Voces en miembros del acorde",
  },
  {
    kicker: '4.2', title: "Quintas y octavas paralelas", sub: "los intervalos perfectos no deben repetirse entre las mismas voces",
    body: `
      <p class="lede">Si dos voces forman una quinta justa, deben pasar a algún intervalo distinto de otra quinta justa; lo mismo para una octava o un unísono. Dos consonancias perfectas seguidas hacen que las voces suenen como una sola, y la línea se pierde.</p>
      <p>La regla abarca tres casos, cada uno una conexión de 0 puntos en el examen:</p>
      <ul>
        <li><b>Quintas y octavas paralelas</b>: el mismo intervalo perfecto, acorde tras acorde, con las voces moviéndose en el mismo sentido.</li>
        <li><b>Quintas y octavas por movimiento contrario</b>: el mismo intervalo alcanzado moviéndose en direcciones opuestas (una quinta a una duodécima, una octava a una decimoquinta).</li>
        <li>Quintas y octavas <b>de pulso a pulso</b>: en pulsos sucesivos, incluso con un acorde entre ellos.</li>
      </ul>
      ${satb(EA0, { mark: pairMark(EA0, EA0.errors[0]), label: `${EA0.nums.join(' to ')} con quintas paralelas entre tenor y bajo` })}
      <p>Arriba, ${prog(EA0)} tiene el tenor y el bajo en quintas dos veces, ${EA0.chords.map(c => `${T.show(c[2])} over ${T.show(c[3])}`).join(', then ')}. La corrección (la última de la figura) mantiene la nota común ${T.show(EA4.chords[0][0], false)} en la soprano y mueve el alto y el tenor por grados conjuntos a las notas más cercanas del nuevo acorde, de modo que el tenor llega a una tercera sobre el bajo en lugar de una quinta:</p>
      ${satb(EA4, { label: `${EA4.nums.join(' to ')} sin paralelismos` })}
      <p>Tres hábitos evitan la mayoría de los paralelismos: conservar las notas comunes en la misma voz; mover las voces superiores por grados conjuntos hasta la nota del acorde más cercana; y moverlas contra (en movimiento contrario al) bajo. Una quinta justa puede pasar a una quinta disminuida, y una quinta mantenida sin que se mueva ninguna voz no es un paralelismo.</p>
      <p>La figura comprueba cada ejemplo como lo hace el código de teoría con cada disposición de este libro: compara cada par de voces en ambos acordes. ${M.ERRORS_A.filter(e => e.errors.length).map(e => `${e.name}: ${e.errors.map(M.errText).join(', ')}`).join('; ')}.</p>`,
    cam: { target: [ST.errorsA, 3.2, 0], az: -4, el: 8, dist: 46 }, lit: 'errA', look: {}, scene: 'errorsA',
    fig: "Paralelismos, señalados",
  },
  {
    kicker: '4.2', title: "Quintas ocultas, superposición, cruce y espaciado", sub: "las demás comprobaciones en cada conexión",
    body: `
      <p class="lede">Beyond parallels, a handful of other errors cost points on the exam (each 1 of 2 points for the connection, unless otherwise noted).</p>
      <ul>
        <li><b>Hidden (direct) fifths and octaves.</b> The outer voices move in similar motion into a perfect fifth or octave. Acceptable when the soprano moves by step; an error when the soprano leaps.</li>
        <li><b>Unequal fifths.</b> A diminished fifth moving to a perfect fifth. Rising, it is allowed only between upper voices passing from I to I<sup>6</sup> (I–V<sup>4</sup><sub style="margin-left:-.55em">3</sub>–I<sup>6</sup>, I–vii°<sup>6</sup>–I<sup>6</sup>); falling, it is allowed between upper voices; with the bass, never. A perfect fifth may always move to a diminished one. The diminished fifth's natural resolution is inward, to a third.</li>
        <li><b>Overlapping voices.</b> A voice moves past where its neighbour just was: the lower voice above the upper voice's previous note, or the upper below the lower's.</li>
        <li><b>Crossed voices</b>, within one chord: a lower voice above a higher one.</li>
        <li><b>Spacing</b>: more than an octave between adjacent upper voices.</li>
        <li><b>Melodic leaps</b> that are augmented (an augmented second), a tritone, or larger than a fifth in an upper voice: 0 points.</li>
      </ul>
      ${satb(EB1, { mark: pairMark(EB1, EB1.errors[0]), label: `${EB1.nums.join(' to ')}: octavas ocultas, la soprano salta hacia arriba hasta una octava con el bajo` })}
      <p>Above, soprano and bass rise together into an octave, ${EB1.chords.map(c => `${T.show(c[0], false)}/${T.show(c[3], false)}`).join(' to ')}, the soprano by leap: hidden octaves. Below, the alto leaps up to ${T.show(EB2.chords[1][1])}, above the note the soprano just sang (${T.show(EB2.chords[0][0])}): overlapping voices.</p>
      ${satb(EB2, { mark: pairMark(EB2, EB2.errors[0]), label: `${EB2.nums.join(' to ')}: el alto se superpone a la soprano` })}
      <p>The figure runs five examples, each with exactly one error: ${M.ERRORS_B.map(e => e.name).join(', ')}.</p>`,
    cam: { target: [ST.errorsB, 3.2, 0], az: -4, el: 8, dist: 46 }, lit: 'errB', look: {}, scene: 'errorsB',
    fig: "Quintas ocultas, superposiciones, cruces",
  },
  {
    kicker: '4.3', title: "Progresión armónica y función", sub: "tónica, predominante, dominante; ritmo armónico",
    body: `
      <p class="lede">La música es <b>tonal</b> cuando sus alturas se organizan en torno a una altura central, la tónica, y todas las demás se relacionan con ella en una jerarquía establecida. Este es el sistema de la música occidental desde aproximadamente 1650 hasta 1900, la <b>práctica común</b>, y de gran parte de la música popular, folclórica y de jazz desde entonces.</p>
      <p>Una <b>progresión armónica</b> es la sucesión de acordes bajo un pasaje, escrita con números romanos (y cifras arábigas para las inversiones). En la música tonal cada acorde tiene una <b>función</b>, su papel en la progresión:</p>
      ${tbl(['function', "acordes (mayor)", 'role'], [["tónica (T)", M.FN_TILES.T.map(rn).join(', '), "estabilidad, hogar"], ["predominante (PD)", M.FN_TILES.PD.map(rn).join(', '), "conduce a la dominante"], ["dominante (D)", M.FN_TILES.D.map(rn).join(', '), "tensión que resuelve en la tónica"]])}
      <p>La progresión más básica, la que establece una tonalidad, es <b>tónica–dominante–tónica</b>. Si se añade una predominante se obtiene el modelo de frase T–PD–D–T. La ficha de la figura salta por ${M.FN_PATH.map(rn).join('–')}.</p>
      <p>Las progresiones de la práctica común siguen estas normas. Ir contra ellas, como hace V a IV (frecuente en parte de la música popular), se llama <b>regresión</b>, y se evita.</p>
      <p>El <b>ritmo armónico</b> es la velocidad a la que cambian los acordes. Abajo, los acordes cambian una vez por compás, luego dos veces en el tercer compás: el ritmo armónico se acelera hacia la cadencia, como suele ocurrir.</p>
      ${satb(M.HR, { time: '4/4', label: `${M.HR.nums.join(', ')} en C mayor: un acorde por compás, luego dos` })}`,
    cam: { target: [ST.function, 0.4, 0], az: -3, el: 8, dist: 56 }, lit: 'fnpath', look: {}, scene: 'function',
    fig: "Tónica, predominante, dominante",
  },
  {
    kicker: '4.3', title: "Cadencias auténticas", sub: "V a I: perfecta e imperfecta",
    body: `
      <p class="lede">Una <b>cadencia</b> es el punto de reposo que termina una frase, hecho con unas pocas fórmulas de acordes estándar. Una cadencia es <b>conclusiva</b> (auténtica perfecta, plagal) o <b>suspensiva</b> (semicadencia, auténtica imperfecta, rota).</p>
      <ul>
        <li><b>Cadencia auténtica perfecta</b> (PAC): V (o V7) a I, ambos en estado fundamental, con ${deg(1)} en la soprano al final. El cierre más fuerte; la cadencia final de una pieza debe ser una.</li>
        <li><b>Cadencia auténtica imperfecta</b> (IAC): también V a I, pero un acorde está invertido o la soprano termina en ${deg(3)} o ${deg(5)}.</li>
      </ul>
      ${satb(PAC, { mark: (v, i) => i === 1 && v === 0 ? '~' : '', label: `Una cadencia auténtica perfecta en ${PAC.keyName}` })}
      ${satb(IAC, { mark: (v, i) => i === 1 && v === 0 ? '~' : '', label: `Una cadencia auténtica imperfecta en ${IAC.keyName}, con la soprano terminando en el grado ${IAC.sopDeg} de la escala` })}
      <p>La segunda termina con ${deg(IAC.sopDeg)} arriba, y la tercera de la figura, ${prog(IAC6)}, pone la dominante en primera inversión: ambas imperfectas. Escucha cuánto menos conclusivas suenan.</p>
      <p>Una pieza en modo menor puede terminar con una tónica mayor: una <b>tercera de Picardía</b>, la tercera elevada (${T.show(PIC.chords[1][1], false)} en ${PIC.keyName}) que levanta el último acorde.</p>
      ${satb(PIC, { mark: (v, i) => i === 1 && v === 1 ? '!' : '', label: `Una tercera de Picardía en ${PIC.keyName}: V a un I mayor` })}`,
    cam: { target: [ST.cadA, 3.2, 0], az: -4, el: 8, dist: 46 }, lit: 'cadA', look: {}, scene: 'cadA',
    fig: "V a I",
  },
  {
    kicker: '4.3', title: "Semicadencia, cadencia plagal y cadencia rota", sub: "termina en V; IV a I; V a vi",
    body: `
      <p class="lede">Las demás cadencias o se quedan cortas de la tónica o llegan a ella de otra manera.</p>
      <ul>
        <li><b>Semicadencia</b> (HC): la frase termina en V, alcanzada desde cualquier acorde (${rn('I')}, ${rn('IV')}, ${rn('ii6')}…). Suena como una pregunta.</li>
        <li><b>Semicadencia frigia</b>: en modo menor, ${rn('iv6')}–${rn('V')}. El bajo desciende un semitono, de ${deg(6)} a ${deg(5)}, mientras la soprano sube.</li>
        <li><b>Cadencia plagal</b> (PC): ${rn('IV')}–${rn('I')} (${rn('iv')}–${rn('i')} en modo menor), a menudo añadida tras una cadencia auténtica perfecta: el final de «amén» de un himno. Es conclusiva.</li>
        <li><b>Cadencia rota</b> (DC): ${rn('V')} va a ${rn('vi')} (${rn('VI')} en modo menor) en lugar de ${rn('I')}. La sensible sigue subiendo a la tónica, que aquí es la tercera de ${rn('vi')}, así que esa tercera se duplica; las demás voces superiores bajan.</li>
      </ul>
      ${satb(HC, { mark: (v, i) => i === 1 ? '!' : '', label: `Una semicadencia en ${HC.keyName}` })}
      ${satb(PHC, { mark: (v, i) => v === 3 ? '~' : '', label: `Una semicadencia frigia en ${PHC.keyName}` })}
      ${satb(PC, { label: `Una cadencia plagal en ${PC.keyName}` })}
      ${satb(DC, { mark: (v, i) => i === 1 && v === 1 ? '~' : '', label: `Una cadencia rota en ${DC.keyName}` })}
      <p>De las seis, solo las cadencias auténtica perfecta y plagal son conclusivas. Las cadencias marcan los finales de las frases, y la manera en que terminan las frases da forma a una pieza.</p>`,
    cam: { target: [ST.cadB, 3.2, 0], az: -4, el: 8, dist: 46 }, lit: 'cadB', look: {}, scene: 'cadB',
    fig: "Semicadencia, plagal, rota",
  },
  {
    kicker: '4.4', title: "Acordes de séptima a cuatro voces", sub: "V7: escritura, duplicación, la quinta omitida",
    body: `
      <p class="lede">Un acorde de séptima tiene cuatro notas para cuatro voces, así que no hace falta duplicar nada, salvo cuando se omite la quinta.</p>
      <ul>
        <li>La <b>quinta</b> de una séptima de dominante en estado fundamental puede omitirse si ayuda a la conducción de voces; entonces se duplica la fundamental. Nunca omitas la tercera ni la séptima.</li>
        <li>Los acordes de séptima invertidos son siempre completos (4.5).</li>
        <li>Nunca dupliques una nota de tendencia: la sensible o la séptima del acorde.</li>
      </ul>
      <p>V7 a I en estado fundamental tiene una compensación incorporada. Cuando la séptima baja a ${deg(3)} y la sensible sube a ${deg(1)}, un V7 <b>completo</b> conduce a un I <b>incompleto</b> (tres fundamentales y una tercera), y un V7 <b>incompleto</b> (fundamental duplicada, sin quinta) conduce a un I completo.</p>
      ${satb(S0, { mark: tendMark(S0), label: `${S0.nums.join(', ')} en ${S0.keyName}: V7 incompleto a I completo` })}
      ${satb(S1, { mark: tendMark(S1), label: `${S1.nums.join(', ')} en ${S1.keyName}: V7 completo a I incompleto` })}
      <p>En estas partituras y en la figura, la séptima y su resolución son rojas y la sensible y su resolución azules. ${S0.tend.map(t => `El ${t.kind} ${T.show(t.from, false)} va a ${T.show(t.to, false)}`).join('; ')}.</p>`,
    cam: { target: [ST.seventh, 3.0, 0], az: -4, el: 8, dist: 50 }, lit: 'v7', look: {}, scene: 'seventh',
    fig: "V7 a I",
  },
  {
    kicker: '4.4', title: "Aproximar y resolver la séptima", sub: "entra por nota común o por grado; sale bajando un grado",
    body: `
      <p class="lede">La séptima del acorde es una disonancia, y el estilo la trata con cuidado por ambos lados: cómo llega la voz a ella y adónde va después.</p>
      <ul>
        <li><b>Aproxímala</b> por nota común (la nota se mantiene del acorde anterior, una séptima preparada) o por grado conjunto. Si ninguna de las dos funciona, es posible un salto ascendente o, raramente, un salto descendente de tercera. Un salto descendente de cuarta o más hacia una séptima cuesta un punto.</li>
        <li><b>Resuélvela</b> hacia abajo por grados conjuntos. Una séptima sin resolver, o resuelta de cualquier otra manera, es una conexión de 0 puntos.</li>
        <li>Dos excepciones: en ${rn('I')}–${rn('V43')}–${rn('I6')} la séptima puede subir por grados conjuntos, en décimas paralelas con el bajo; y la séptima puede mantenerse hasta el acorde siguiente antes de bajar (como de ${rn('ii7')} a un acorde de cuarta y sexta cadencial).</li>
      </ul>
      ${satb(S2, { mark: tendMark(S2), label: `${S2.nums.join(', ')} en ${S2.keyName}: la séptima preparada como nota común` })}
      <p>Arriba, la séptima de ${rn('V7')}, ${T.show(S2.sevenths[0].from, false)}, ya está sonando en ${rn('IV')} (en el ${M.VOICE_NAMES['SATB'[S2.sevenths[0].v]]}), y baja a ${T.show(S2.sevenths[0].to, false)}.</p>
      <p>La sensible en una voz externa debe subir a la tónica. En una voz interna puede en cambio bajar a ${deg(5)} para que el acorde de tónica quede completo.</p>
      ${satb(M.V43_UP, { mark: tendMark(M.V43_UP), label: `${M.V43_UP.nums.join(', ')} en ${M.V43_UP.keyName}: la séptima sube en la soprano` })}
      <p>La excepción: ${M.V43_UP.chords.map(c => T.show(c[0], false)).join('–')} en la soprano sobre ${M.V43_UP.chords.map(c => T.show(c[3], false)).join('–')} en el bajo, con la séptima subiendo entre dos acordes de tónica.</p>`,
    cam: { target: [ST.seventh + 0.4, 3.4, 0], az: 4, el: 10, dist: 44 }, lit: 'v7', look: {}, scene: 'seventh',
    fig: "La séptima baja",
  },
  {
    kicker: '4.5', title: "Séptimas de dominante invertidas", sub: "V65, V43, V42: un bajo que se mueve por grados conjuntos",
    body: `
      <p class="lede">Los acordes de séptima invertidos permiten que el bajo se mueva por grados conjuntos entre acordes, por lo que aparecen en progresiones más largas. La conducción de voces hacia ellos y desde ellos es suave, con pocos saltos o ninguno.</p>
      ${tbl(['figure', 'bass', "resolución habitual"], [[rn('V65'), `la tercera, ${deg(7)} (la sensible)`, `sube a ${deg(1)}: ${rn('I')}`], [rn('V43'), `la quinta, ${deg(2)}`, `a ${deg(1)} o ${deg(3)}: ${rn('I')} o ${rn('I6')}`], [rn('V42'), `la séptima, ${deg(4)}`, `baja a ${deg(3)}: ${rn('I6')}`]])}
      <p>Los acordes de séptima invertidos se escriben completos, con las cuatro notas. Sus notas de tendencia aparecen una sola vez, nunca duplicadas, y resuelven como tienden: la séptima baja un grado, la sensible sube.</p>
      ${satb(I65, { mark: tendMark(I65), label: `${I65.nums.join(', ')} en ${I65.keyName}` })}
      ${satb(I43, { mark: tendMark(I43), label: `${I43.nums.join(', ')} en ${I43.keyName}` })}
      ${satb(I42, { mark: tendMark(I42), label: `${I42.nums.join(', ')} en ${I42.keyName}` })}
      <p>En ${rn('V42')} la séptima está en el bajo, así que el bajo debe bajar: ${T.show(I42.chords[1][3], false)} a ${T.show(I42.chords[2][3], false)}, por lo que ${rn('V42')} va a ${rn('I6')}. En ${rn('V65')} la sensible está en el bajo, una voz externa, así que el bajo debe subir a la tónica.</p>`,
    cam: { target: [ST.invA, 3.0, 0], az: -4, el: 8, dist: 50 }, lit: 'inv', look: {}, scene: 'invA',
    fig: "Tres inversiones de V7",
  },
  {
    kicker: '4.5', title: "Séptimas de sensible", sub: "vii°7 y viiø7",
    body: `
      <p class="lede">El acorde de séptima construido sobre la sensible tiene dos formas: <b>totalmente disminuido</b> (${rn('viio7')}) y <b>semidisminuido</b> (${rn('viiø7')}). En modo menor, con la sensible elevada, es totalmente disminuido; en modo mayor es semidisminuido (uno totalmente disminuido en modo mayor toma prestado ${tex.inline('\\flat\\hat{6}')} del modo menor).</p>
      ${tbl(['key', 'chord', 'notes', 'quality'], [[LT7.keyName, rn('viio7'), T.roman(LT7.key, 'viio7').names.map(n => T.show(n + '4', false)).join(' '), T.QUALITY_NAMES[T.roman(LT7.key, 'viio7').quality]], [LTH.keyName, rn('viiø7'), T.roman(LTH.key, 'viiø7').names.map(n => T.show(n + '4', false)).join(' '), T.QUALITY_NAMES[T.roman(LTH.key, 'viiø7').quality]]])}
      <p>Tiene dos funciones:</p>
      <ul>
        <li><b>Dominante</b>: sustituye a V o V7. Es V7 sin su fundamental: en ${LT7.keyName}, ${T.roman(LT7.key, 'viio7').names.map(n => T.show(n + '4', false)).join(' ')} comparte tres notas con V7 (${T.roman(LT7.key, 'V7').names.map(n => T.show(n + '4', false)).join(' ')}).</li>
        <li><b>Prolongación de la tónica</b>: entre dos acordes de tónica, con conducción de voces por grados conjuntos, como ${rn('i')}–${rn('viio43')}–${rn('i6')}.</li>
      </ul>
      ${satb(LT7, { mark: tendMark(LT7), label: `${LT7.nums.join(', ')} en ${LT7.keyName}` })}
      ${satb(LT43, { mark: tendMark(LT43), label: `${LT43.nums.join(', ')} en ${LT43.keyName}` })}
      <p>Resuélvelo como una dominante: la fundamental (la sensible) sube a la tónica, la séptima baja por grados conjuntos y sus quintas disminuidas se cierran hacia terceras. Todas las inversiones se escriben completas, sin duplicar las notas de tendencia.</p>
      <p>En ${rn('viiø7')}–${rn('I')}, vigila ${deg(2)} y ${deg(6)}: si ${deg(6)} está una quinta por encima de ${deg(2)} y ambas bajan, a ${deg(5)} y ${deg(1)}, forman quintas paralelas. Mueve ${deg(2)} hacia arriba a ${deg(3)} en su lugar.</p>
      ${satb(LTH, { mark: tendMark(LTH), label: `${LTH.nums.join(', ')} en ${LTH.keyName}` })}`,
    cam: { target: [ST.invB, 3.0, 0], az: -4, el: 8, dist: 50 }, lit: 'ltsev', look: {}, scene: 'invB',
    fig: "La séptima de sensible",
  },
];

const names = e => e.chords.map(c => c.map(n => T.show(n, false)).join(' ')).join(' → ');
export const PLATES = {
  chorale: { text: `Cuatro voces a través de ${prog(P)} en ${P.keyName}. Cada voz se mueve a la nota más cercana del acorde siguiente; la soprano sube ${P.chords.map(c => T.show(c[0], false)).join('–')} hasta la tónica.`, facts: () => [['progression', P.nums.join(' – ')], ['functions', P.fns.join(' – ')], ['cadence', P.cad.name], ['errors', `${P.errors.length}`]] },
  motion: { text: "Dos voces que pasan de un acorde al siguiente: paralelo (misma dirección, mismo intervalo), directo (misma dirección), oblicuo (una se mantiene), contrario (direcciones opuestas).", facts: s => { const m = M.pick(s, 'motion', M.MOTIONS).ex; return [['motion', m.name], ['soprano', m.s.map(n => T.show(n)).join(' → ')], ['bass', m.b.map(n => T.show(n)).join(' → ')], ['intervals', m.ivs.map(i => i.long).join(' → ')]]; } },
  cpsop: { text: "La soprano: sobre todo grados conjuntos, unos pocos saltos de tercera o cuarta, terminando 2̂–1̂.", facts: () => [['notes', CP.s.map(n => T.show(n)).join(' ')], ["intervalos sobre el bajo", CP.ivs.map(i => i.gen).join(' ')]] },
  cpbass: { text: "La línea de bajo: más saltos que la soprano (aquí cuartas), y cada nota es la fundamental o el bajo de un acorde implícito.", facts: () => [['notes', CP.b.map(n => T.show(n)).join(' ')], ['implies', CP.nums.join(' ')], ['cadence', CP.cad.name]] },
  voicing: { text: "El mismo acorde de tónica en posición cerrada (voces superiores lo más juntas posible) y en posición abierta.", facts: () => M.SPACING.map(e => [e.name, e.chords[0].map(n => T.show(n)).join(' ')]) },
  ranges: { text: "Cada voz se mantiene en su propio registro; las voces superiores permanecen a una octava de sus vecinas.", facts: () => 'SATB'.split('').map(v => [M.VOICE_NAMES[v], M.RANGES[v].map(n => T.show(n)).join('–')]) },
  dchord: { text: "El acorde en el pentagrama, con su miembro duplicado en rojo y cualquier nota de tendencia en azul.", facts: s => { const e = M.pick(s, 'doubling', M.DOUBLING).ex; return [['chord', `${e.nums[0]} en C`], ["S A T B", e.chords[0].map(n => T.show(n)).join(' ')]]; } },
  members: { text: "Cada voz cae en la casilla del miembro que canta. Dos en una casilla es una duplicación; las notas de tendencia (azul) nunca se duplican.", facts: s => { const e = M.pick(s, 'doubling', M.DOUBLING).ex; return [['rule', e.name], ...M.MEMBERS.map((m, i) => [m, `${e.count[i]}`]).filter(r => r[1] !== '0')]; } },
  errA: { text: "Se compara cada par de voces en ambos acordes. La misma quinta justa u octava dos veces, habiéndose movido las voces, en el mismo sentido o en sentidos opuestos, es un error.", facts: s => { const e = M.pick(s, 'errorsA', M.ERRORS_A).ex; return [['example', e.name], ['chords', names(e)], ['found', e.errors.map(M.errText).join('; ') || 'none']]; } },
  errB: { text: "Las demás comprobaciones: quintas y octavas ocultas en las voces externas, superposición, cruce, espaciado.", facts: s => { const e = M.pick(s, 'errorsB', M.ERRORS_B).ex; return [['example', e.name], ['chords', names(e)], ['found', e.errors.map(M.errText).join('; ')]]; } },
  fnT: { text: "Función de tónica: I, y los acordes que comparten sus notas (vi, iii). Estabilidad.", facts: () => [['chords', M.FN_TILES.T.join(', ')]] },
  fnPD: { text: "Función predominante: IV y ii, que conducen a la dominante.", facts: () => [['chords', M.FN_TILES.PD.join(', ')]] },
  fnD: { text: "Función de dominante: V, V7 y vii°, todos con la sensible, que tira hacia la tónica.", facts: () => [['chords', M.FN_TILES.D.join(', ')]] },
  fnpath: { text: "Una frase a través de las funciones: tónica, predominante, dominante, tónica. Volver de D a PD (V a IV) es una regresión.", facts: s => { const f = M.fnAt(s), n = M.FN_PATH[f.k]; return [['chord', n], ['function', M.FN_NAMES[M.fnOf(n)]], ['path', M.FN_PATH.map(M.fnOf).join(' ')]]; } },
  cadA: { text: "Cadencias auténticas: V a I. Perfecta cuando ambos están en estado fundamental y la soprano termina en 1̂; si no, imperfecta.", facts: s => { const e = M.pick(s, 'cadA', M.CAD_A).ex; return [['key', e.keyName], ['chords', e.nums.join(' – ')], ['cadence', e.name], ["la soprano termina en", `${e.sopDeg}̂`]]; } },
  cadB: { text: "Semicadencia (termina en V), semicadencia frigia (iv6–V en modo menor), plagal (IV–I) y rota (V–vi).", facts: s => { const e = M.pick(s, 'cadB', M.CAD_B).ex; return [['key', e.keyName], ['chords', e.nums.join(' – ')], ['cadence', e.name], ['conclusive', e.cad.conclusive ? 'yes' : 'no']]; } },
  v7: { text: "La séptima de dominante resolviendo: su séptima baja un grado, su sensible sube a la tónica.", facts: s => { const e = M.pick(s, 'seventh', M.SEVENTH).ex; return [['key', e.keyName], ['chords', e.nums.join(' – ')], ...e.tend.map(t => [t.kind, `${T.show(t.from)} → ${T.show(t.to)}`])]; } },
  inv: { text: "V65, V43 y V42: completos, cada uno con el bajo moviéndose por grados conjuntos.", facts: s => { const e = M.pick(s, 'invA', M.INV_A).ex; return [['key', e.keyName], ['chords', e.nums.join(' – ')], ['bass', e.chords.map(c => T.show(c[3])).join(' → ')], ...e.tend.map(t => [t.kind, `${T.show(t.from)} → ${T.show(t.to)}`])]; } },
  ltsev: { text: "Séptimas de sensible: sustitutos de la dominante (o prolongaciones de la tónica). Fundamental arriba, séptima abajo.", facts: s => { const e = M.pick(s, 'invB', M.INV_B).ex; return [['key', e.keyName], ['chords', e.nums.join(' – ')], ...e.tend.map(t => [t.kind, `${T.show(t.from)} → ${T.show(t.to)}`])]; } },
};
