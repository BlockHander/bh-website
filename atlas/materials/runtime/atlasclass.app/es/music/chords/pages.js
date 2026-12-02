// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Chords, numerals and figures come from model.js (and ../theory.js); every score is drawn by ../score.js and plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';
import { tex } from '../engine/tex.js';

const { T, sh } = M;
const deg = n => tex.inline(`\\hat{${n}}`);                          // scale degree: 1̂
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const ch = (ns, d = 'w') => `[${ns.join(' ')}]${d}`;
const names = ns => ns.map(n => sh(n)).join(' ');
// a Roman numeral for reading: 'V65' → V⁶₅, 'viio7' → vii°⁷
export const rn = num => { const m = /^(.*?)(7|65|43|42|64|6)?$/.exec(num), base = m[1].replace(/o/g, '°'), f = T.figParts(m[2] ?? '');
  return base + (f.length === 2 ? `<sup>${f[0]}</sup><sub>${f[1]}</sub>` : f.length ? `<sup>${f[0]}</sup>` : ''); };
const QN = T.QUALITY_NAMES;
const fig = f => f.join('/');

// the examples the pages play
const G7 = M.STACK, CTRI = T.chord('C4', 'M');
const INV = M.positions(M.INV_TRIAD), INV_NUM = ['i', 'i6', 'i64'];             // E minor as i in E minor
const SEVPOS = M.sevPos;
const DIM43 = { bass: 'F3', q: 'ø7', inv: 2 };                                // spell: a half-diminished 4/3 chord over F
const DIM43_ROOT = T.transpose(DIM43.bass, '-d5'), DIM43_NOTES = T.chord(DIM43_ROOT, DIM43.q);   // F is the fifth: root a d5 below
const DIM43_NUM = T.analyze('C', [DIM43.bass, ...DIM43_NOTES.filter(n => T.name(n) !== T.name(DIM43.bass)).map(n => T.transpose(n, 'P8'))]);

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Tríadas y acordes de séptima", sub: "calidades de acordes, números romanos, inversiones y bajo cifrado",
    body: `
      <p class="lede">Un acorde es un conjunto de tres o más alturas que suenan juntas. En la música que estudia este curso, los acordes se construyen apilando terceras, y cuatro símbolos nombran cualquiera de ellos: su fundamental, su calidad, su grado en la tonalidad y qué nota está en el bajo.</p>
      <p>La figura toca cuatro acordes en C mayor. Cada uno es una pila en el pentagrama (cada nota en una línea o espacio sobre la anterior) y un conjunto de teclas en el teclado, con la fundamental en rojo.</p>
      ${score({ clef: 'treble', time: '4/4', notes: `${ch(M.OPEN[0].notes, 'h')} ${ch(M.OPEN[1].notes, 'h')} | ${ch(M.OPEN[2].notes, 'h')} ${ch(M.OPEN[3].notes, 'h')} | ${ch(M.OPEN[0].notes)}`, under: [...M.OPEN_PROG, 'I'], play: true, bpm: 72, label: "I, vi, IV, V7 e I en C mayor, como redondas y blancas apiladas con números romanos" })}
      <p>Este capítulo nombra los acordes de tres maneras. Una <b>calidad</b> (mayor, menor, disminuida, aumentada; cinco tipos de acorde de séptima) describe los intervalos de la pila. Un <b>número romano</b> da el grado de la fundamental y, con su mayúscula o minúscula y sus símbolos, la calidad. Las <b>cifras arábigas</b>, de la taquigrafía barroca llamada bajo cifrado, muestran qué miembro del acorde está en el bajo.</p>
      <p>El examen pide las tres, en notación y de oído: cerca de la mitad de sus preguntas de opción múltiple son auditivas, y el dictado armónico y las preguntas de bajo cifrado se responden con números romanos y cifras.</p>`,
    cam: { target: [ST.open + 0.2, 1.4, 0], az: -4, el: 18, dist: 56 }, lit: 'progression', look: {}, scene: 'open',
    fig: "Cuatro acordes, apilados en terceras",
  },
  {
    kicker: '3.1', title: "Qué es un acorde", sub: "terceras apiladas; fundamental, tercera, quinta y séptima",
    body: `
      <p class="lede">Un <b>acorde</b> es un conjunto de tres o más alturas que suenan a la vez. El término también abarca alturas oídas una tras otra que el oído agrupa como una sola, casi siempre un <b>arpegio</b> (un acorde tocado nota por nota).</p>
      <p>La música occidental usa dos tipos básicos, ambos construidos con <b>terceras apiladas</b>: notas en líneas contiguas, o en espacios contiguos, del pentagrama.</p>
      <ul>
        <li>Una <b>tríada</b> tiene tres alturas distintas: una tercera y otra tercera.</li>
        <li>Un <b>acorde de séptima</b> tiene cuatro: una tercera más encima.</li>
      </ul>
      <p>Apilado así, cada <b>miembro del acorde</b> tiene un nombre. La nota inferior, sobre la que se construye el acorde, es la <b>fundamental</b>; encima vienen la <b>tercera</b>, la <b>quinta</b> y, en un acorde de séptima, la <b>séptima</b>, nombradas por sus intervalos sobre la fundamental. En la figura, ${names(G7)} se construyen sobre ${sh(G7[0])}: ${M.STACK_IVL.slice(1).map((iv, i) => `la ${M.ROLES[i + 1]} ${sh(G7[i + 1])} es una ${iv.long} sobre ella`).join(', ')}.</p>
      ${score({ clef: 'treble', notes: `${CTRI.map(n => n + 'q').join(' ')} ${ch(CTRI, 'h')} | ${G7.map(n => n + 'q').join(' ')} ${ch(G7)}`, under: ['root', 'third', 'fifth', 'triad', 'root', 'third', 'fifth', 'seventh', "acorde de séptima"], play: true, bpm: 88, label: "Una tríada de C mayor y un acorde de G con séptima, cada uno arpegiado y luego sonando junto" })}
      <p>Los nombres de los miembros se quedan con las notas sin importar cómo se distribuya o reordene el acorde: ${sh(G7[0])} es la fundamental de este acorde en cualquier octava y en cualquier voz. Una nota duplicada (la misma letra dos veces) no añade un miembro.</p>`,
    cam: { target: [ST.stack + 0.6, 1.4, 0], az: -4, el: 18, dist: 46 }, lit: 'members', look: {}, scene: 'stack',
    fig: "Fundamental, tercera, quinta, séptima",
  },
  {
    kicker: '3.1', title: "Calidades de las tríadas", sub: "mayor, menor, disminuida, aumentada",
    body: `
      <p class="lede">Cada una de las dos terceras de una tríada puede ser mayor (cuatro semitonos) o menor (tres). Las cuatro combinaciones son las cuatro <b>calidades</b> de tríada, y cada una tiene su propio sonido.</p>
      ${tbl(['quality', 'symbol', "tercera inferior", "tercera superior", 'fifth', "sobre C"], M.TRIADS.map(t => [t.name, { M: 'M', m: 'm', d: "d o °", A: "A o +" }[t.q], t.thirds[0].name, t.thirds[1].name, t.fifth.name, names(t.notes)]))}
      <p>Las tríadas mayor y menor comparten una quinta justa y se diferencian en la tercera: la mayor tiene la tercera mayor abajo, la menor la tercera menor. La tríada disminuida apila dos terceras menores, así que su quinta es disminuida; la tríada aumentada apila dos terceras mayores, así que su quinta es aumentada. La figura deja la fundamental en C y cambia solo las terceras, que crecen y se encogen como bloques junto al pentagrama.</p>
      ${score({ clef: 'treble', notes: M.TRIADS.map(t => ch(t.notes, 'h')).join(' '), under: M.TRIADS.map(t => t.name), play: true, bpm: 60, label: "Tríadas mayor, menor, disminuida y aumentada sobre C" })}
      <p>De oído: la mayor suena brillante y estable; la menor, más oscura pero igual de estable; la disminuida, tensa, por su quinta disonante; la aumentada, inestable, como si pudiera ir en varias direcciones.</p>
      <p>Las lead sheets nombran una tríada con la letra de su fundamental y una abreviatura de su calidad: ${M.TRIADS.map(t => `<b>${M.leadSym('C', t.q)}</b> (C ${t.name})`).join(', ')}. Una tríada disminuida también se escribe C°, y una aumentada, Caug.</p>
      ${listen(M.TRIADS.map(t => ch(t.notes, 'h')).reverse().join(' '), { bpm: 60, text: "Las mismas cuatro, en orden inverso" })}`,
    cam: { target: [ST.quality - 1.0, 1.2, 0], az: -4, el: 16, dist: 50 }, lit: 'thirds', look: {}, scene: 'quality',
    fig: "Dos terceras, cuatro calidades",
  },
  {
    kicker: '3.2', title: "Tríadas diatónicas en modo mayor", sub: "una tríada en cada grado de la escala; números romanos",
    body: `
      <p class="lede">Una tríada construida sobre cada grado de la escala de una tonalidad, usando solo las notas de esa tonalidad, es una tríada <b>diatónica</b>. Una tonalidad tiene siete, y un <b>número romano</b> nombra cada una según el grado de su fundamental.</p>
      <p>La grafía muestra la calidad: <b>mayúscula</b> para una tríada mayor, <b>minúscula</b> para una menor; un número en minúscula con ° es disminuida, y uno en mayúscula con + es aumentada. En todas las tonalidades mayores el patrón es el mismo:</p>
      ${tbl(['degree', ...M.MAJOR.map(c => deg(c.d))], [['triad', ...M.MAJOR.map(c => rn(c.num))], ['quality', ...M.MAJOR.map(c => c.q)], ["en D mayor", ...M.MAJOR.map(c => names(c.notes))]])}
      ${score({ clef: 'treble', key: M.MAJ_KEY, notes: M.MAJOR.map(c => ch(c.notes, 'h')).join(' '), under: M.MAJOR.map(c => c.num), play: true, bpm: 80, label: "Las siete tríadas diatónicas de D mayor con sus números romanos" })}
      <p>Tres mayores (I, IV, V), tres menores (ii, iii, vi), una disminuida (vii°). Las calidades dependen de dónde caen los semitonos de la escala, no de la tonalidad: C mayor da el mismo patrón solo con teclas blancas.</p>
      <p>Los acordes también se nombran según el grado de la escala de su fundamental: la tríada de <b>tónica</b> (I), de <b>supertónica</b> (ii), de <b>mediante</b> (iii), de <b>subdominante</b> (IV), de <b>dominante</b> (V), de <b>superdominante</b> (vi) y de <b>sensible</b> (vii°).</p>`,
    cam: { target: [ST.major - 0.2, 1.6, 0], az: -3, el: 16, dist: 62 }, lit: 'majorTriads', look: {}, scene: 'major',
    fig: "Las tríadas de D mayor",
  },
  {
    kicker: '3.2', title: "Tríadas diatónicas en modo menor", sub: "la sensible elevada hace que V sea mayor y vii° disminuida",
    body: `
      <p class="lede">Las tonalidades menores usan más de una forma de la escala. Los acordes sobre ${deg(5)} y ${deg(7)} normalmente toman la <b>sensible elevada</b> del menor armónico; los demás salen del menor natural.</p>
      ${tbl(['degree', ...M.MINOR.map(c => deg(c.d))], [['triad', ...M.MINOR.map(c => rn(c.num))], ['quality', ...M.MINOR.map(c => c.q)], ["en D menor", ...M.MINOR.map(c => names(c.notes))]])}
      ${score({ clef: 'treble', key: M.MIN_KEY, notes: M.MINOR.map(c => ch(c.notes, 'h')).join(' '), under: M.MINOR.map(c => c.num), play: true, bpm: 80, label: "Las siete tríadas diatónicas de D menor, con C sostenido en V y vii disminuida" })}
      <p>En D menor la sensible es ${sh(M.LT_MINOR)}, escrita como alteración accidental porque no está en la armadura. Hace que la dominante sea <b>mayor</b> (${names(T.roman(M.MIN_KEY, 'V').notes)}), así que tira hacia la tónica como V en modo mayor, y que la tríada sobre ${deg(7)} sea <b>disminuida</b> (${names(T.roman(M.MIN_KEY, 'viio').notes)}), la tríada de sensible.</p>
      <p>Sin la nota elevada, el menor natural da una <b>v</b> menor (${names(M.NATURAL_V.notes)}) y una <b>VII</b> mayor sobre la subtónica ${sh(M.SUBTONIC)} (${names(M.NATURAL_VII.notes)}). Ambas se dan, pero con menos frecuencia: una v menor no tiene sensible, y VII suele llevar a III.</p>
      ${listen(`${ch(M.NATURAL_V.notes, 'h')} ${ch(T.roman(M.MIN_KEY, 'i').notes, 'h')} ${ch(T.roman(M.MIN_KEY, 'V').notes, 'h')} ${ch(T.roman(M.MIN_KEY, 'i').notes, 'h')}`, { bpm: 72, text: "v–i, luego V–i" })}
      <p>La mediante sigue siendo mayor (III) porque normalmente usa el ${deg(7)} natural; con el elevado sería aumentada (${names(M.III_AUG)}), lo cual es raro. Así, en menor: i, ii°, III, iv, V, VI, vii°.</p>`,
    cam: { target: [ST.minor - 0.2, 1.8, 0], az: -3, el: 16, dist: 62 }, lit: 'minorTriads', look: {}, scene: 'minor',
    fig: "Las tríadas de D menor",
  },
  {
    kicker: '3.3', title: "Inversiones", sub: "estado fundamental, primera inversión, segunda inversión",
    body: `
      <p class="lede">Las notas de un acorde pueden disponerse en cualquier orden y separación. Lo que importa es el <b>bajo</b>, la nota más grave: decide la <b>posición</b> del acorde.</p>
      <ul>
        <li><b>Estado fundamental</b>: la fundamental está en el bajo.</li>
        <li><b>Primera inversión</b>: la tercera está en el bajo.</li>
        <li><b>Segunda inversión</b>: la quinta está en el bajo.</li>
      </ul>
      <p>La figura invierte una tríada de E menor subiendo su nota más grave una octava: ${INV.map((p, i) => `${p.slice().sort((a, b) => T.midi(a) - T.midi(b)).map(sh).join('–')} (${M.INV_NAMES[i]})`).join(', then ')}. El acorde es el mismo, E menor, cada vez; solo cambia el bajo.</p>
      ${score({ clef: 'treble', notes: INV.map(p => ch(p, 'h')).join(' '), under: INV_NUM, play: true, bpm: 72, label: "Una tríada de E menor en estado fundamental, primera inversión y segunda inversión" })}
      <p>Solo cuenta el bajo. Las notas superiores pueden estar en cualquier orden u octava, y el acorde conserva su posición:</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: `${ch(['B4', 'E5'], 'h')} ${ch(['E4', 'B4', 'G5'], 'h')}` }] }, { clef: 'bass', voices: [{ notes: "G2h G3h" }] }], under: ['i6', 'i6'], play: true, bpm: 72, label: "E menor con G en el bajo, dispuesto de dos maneras: ambas en primera inversión" })}
      <p>Las inversiones suenan más ligeras que el estado fundamental, y la segunda inversión es la menos estable de todas. Para hallar la posición, escribe el acorde en terceras para encontrar su fundamental y luego pregunta qué miembro es el más grave.</p>`,
    cam: { target: [ST.inversion + 0.4, 1.6, 0], az: -4, el: 18, dist: 46 }, lit: 'inv', look: {}, scene: 'inversion',
    fig: "Una tríada, tres bajos",
  },
  {
    kicker: '3.3', title: "Bajo cifrado", sub: "Números arábigos: intervalos sobre el bajo",
    body: `
      <p class="lede">Los compositores barrocos escribían solo una línea de bajo con números debajo, y el tecladista rellenaba los acordes. Esos números, las <b>cifras</b>, son intervalos sobre el bajo, y aún los usamos para rotular inversiones.</p>
      <p>Cada cifra cuenta el intervalo desde el bajo hasta un miembro del acorde, por letras. Las octavas no importan: una décima cuenta como 3, una duodécima como 5 (sirve cualquier equivalente por octava). En la figura, tres notas, ${names(M.FIG_UP)}, se mantienen mientras el bajo se mueve, y sus intervalos sobre él se convierten en las cifras:</p>
      ${tbl(['bass', ...M.FIG_UP.map(n => `hasta ${sh(n)}`), 'figure', 'position'], M.FIGS.map((f, i) => [sh(f.bass), ...f.each.map(e => `${e.iv.name} → ${e.fig}`), fig(f.figs), M.INV_NAMES[i]]))}
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.FIG_BASS.map(() => ch(M.FIG_UP, 'h')).join(' ') }] }, { clef: 'bass', voices: [{ notes: M.FIG_BASS.map(b => b + 'h').join(' ') }] }], under: M.FIGS.map(f => fig(f.figs)), play: true, bpm: 66, label: "D, G y B sobre un bajo de G, luego B, luego D: cifras 5/3, 6/3 y 6/4" })}
      <p>Las cifras completas se abrevian a lo esencial, escritas después del número romano:</p>
      ${tbl(['position', "cifra completa", 'written', "G mayor en G"], [["estado fundamental", '5/3', 'none', rn('I')], ["primera inversión", '6/3', '6', rn('I6')], ["segunda inversión", '6/4', '6/4', rn('I64')]])}
      <p>Así, un número lo contiene todo: V<sup>6</sup> en C es la tríada de G mayor (V) con su tercera, B, en el bajo. Los números y las cifras juntos nombran el grado de la fundamental, la calidad y la nota del bajo.</p>`,
    cam: { target: [ST.figures - 1.0, 0.8, 0], az: -3, el: 8, dist: 40 }, lit: 'figs', look: {}, scene: 'figures',
    fig: "Intervalos sobre el bajo",
  },
  {
    kicker: '3.3', title: "Realizar un bajo cifrado", sub: "alteraciones en las cifras; cifrado de lead sheet",
    body: `
      <p class="lede"><b>Realizar</b> un bajo cifrado es construir cada acorde que implica: lee las cifras como intervalos sobre cada nota del bajo, escritos en la tonalidad, y ponle al acorde un número romano.</p>
      <p>Dos signos cambian una nota respecto de la armadura:</p>
      <ul>
        <li>Una cifra con una <b>barra</b> o un <b>más</b> (6+) sube esa nota un semitono.</li>
        <li>Una <b>alteración sola</b>, sin número, se aplica a la <b>tercera</b> sobre el bajo: un ♯ bajo A significa C♯.</li>
      </ul>
      <p>La figura realiza esta línea de bajo en D menor (un bemol), acorde por acorde:</p>
      ${score({ clef: 'bass', key: M.REAL_KEY, notes: M.REAL.map(c => c.bass + 'h').join(' '), under: M.REAL.map(c => c.fig === '' ? '' : c.fig), play: true, bpm: 80, label: "Un bajo cifrado en D menor: D, E con un 6 elevado, F con 6, G, A con un sostenido, D" })}
      ${tbl(['bass', 'figure', 'means', 'chord', 'numeral'], M.REAL.map(c => [sh(c.bass), c.fig || "ninguna (5/3)", c.fig === '6+' ? "una 3.ª y una 6.ª elevada" : c.fig === '♯' ? "una 3.ª elevada y una 5.ª" : c.fig === '6' ? "una 3.ª y una 6.ª" : "una 3.ª y una 5.ª", names(c.pcs.map(n => n + '4')), rn(c.num)]))}
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.REAL.map(c => ch(c.up, 'h')).join(' ') }] }, { clef: 'bass', voices: [{ notes: M.REAL.map(c => c.bass + 'h').join(' ') }] }], key: M.REAL_KEY, under: M.REAL.map(c => c.num), over: M.REAL.map(c => c.sym), play: true, bpm: 80, label: "La realización en D menor: i, vii disminuido 6, i6, iv, V, i, con cifrado de lead sheet encima" })}
      <p>Las notas elevadas son la sensible, ${sh(M.LT_MINOR)}: las cifras aportan lo que el menor armónico necesita y la armadura no tiene.</p>
      <p>Los <b>símbolos de lead sheet</b>, impresos sobre la melodía en la música popular y el jazz, nombran un acorde por la letra de su fundamental y su calidad, sin referirse a la tonalidad: Dm es D menor, A es A mayor. Una barra añade el bajo cuando no es la fundamental: Dm/F es una tríada de D menor sobre F, el mismo acorde que i<sup>6</sup> en D menor.</p>`,
    cam: { target: [ST.realize + 0.2, 0.8, 0], az: -2, el: 6, dist: 60 }, lit: 'realization', look: {}, scene: 'realize',
    fig: "Un bajo cifrado, realizado",
  },
  {
    kicker: '3.4', title: "Calidades de los acordes de séptima", sub: "séptimas mayor, de dominante, menor, semidisminuida y disminuida",
    body: `
      <p class="lede">Un acorde de séptima es una tríada con una tercera más encima, una séptima sobre la fundamental. Su calidad depende de ambas cosas: la calidad de la tríada y el tamaño de la séptima.</p>
      ${tbl(['name', 'symbol', 'triad', 'seventh', "sobre E"], M.SEVENTHS.map(c => [c.name, `${M.SEV_ABBR[c.q]}`, QN[c.triad], c.seventh.name, names(c.notes)]))}
      <p>Los nombres de dos palabras se leen igual: la primera es la tríada, la segunda la séptima. <b>Mayor-mayor</b> (MM7, o M7): una tríada mayor y una séptima mayor. <b>Mayor-menor</b> (Mm7): una tríada mayor y una séptima menor, llamada <b>séptima de dominante</b> cuando se construye sobre ${deg(5)} y actúa como dominante. <b>Menor-menor</b> (mm7, o m7). <b>Semidisminuida</b> (ø7, disminuida-menor): una tríada disminuida con una séptima menor. <b>Disminuida</b> (°7, disminuida-disminuida): una tríada disminuida con una séptima disminuida, tres terceras menores apiladas.</p>
      ${score({ clef: 'treble', notes: M.SEVENTHS.map(c => ch(c.notes, 'h')).join(' '), under: M.SEVENTHS.map(c => M.SEV_ABBR[c.q]), play: true, bpm: 60, label: "Las cinco calidades de acorde de séptima sobre E" })}
      <p>De oído, escucha primero la séptima: una séptima mayor es una disonancia aguda y cercana, un semitono por debajo de la octava; una séptima menor es más suave. Después oye la tríada de debajo. La séptima disminuida, formada por terceras menores iguales, es la más tensa y simétrica de todas.</p>`,
    cam: { target: [ST.sevenths - 1.0, 1.0, 0], az: -4, el: 16, dist: 52 }, lit: 'thirds7', look: {}, scene: 'sevenths',
    fig: "Tres terceras, cinco calidades",
  },
  {
    kicker: '3.4', title: "Acordes de séptima diatónicos", sub: "la séptima de dominante; la séptima como disonancia",
    body: `
      <p class="lede">Un acorde de séptima en cada grado de la escala da los acordes de séptima diatónicos de la tonalidad. Se nombran como las tríadas, con un 7 después del número.</p>
      ${tbl(['', ...[1, 2, 3, 4, 5, 6, 7].map(deg)], [['major', ...M.SEV_MAJOR.map(c => rn(c.num))], ['quality', ...M.SEV_MAJOR.map(c => M.SEV_ABBR[c.q])], ['minor', ...M.SEV_MINOR.map(c => rn(c.num))], ['quality', ...M.SEV_MINOR.map(c => M.SEV_ABBR[c.q])]])}
      ${score({ clef: 'treble', notes: M.SEV_MAJOR.map(c => ch(c.notes, 'h')).join(' '), under: M.SEV_MAJOR.map(c => c.num), play: true, bpm: 72, label: "Los acordes de séptima diatónicos de C mayor" })}
      <p>Tanto en mayor como en menor (con la sensible elevada), el acorde sobre ${deg(5)} es de séptima mayor-menor: la <b>séptima de dominante</b>, V<sup>7</sup>. La séptima de sensible es semidisminuida en mayor (vii<sup>ø7</sup>) y disminuida en menor (vii<sup>°7</sup>). La séptima de supertónica es menor en mayor (ii<sup>7</sup>) y semidisminuida en menor (ii<sup>ø7</sup>).</p>
      <p>Una séptima sobre la fundamental es una disonancia, así que la séptima del acorde es una <b>disonancia del acorde</b>: un miembro con una tendencia natural a <b>resolver</b>, normalmente bajando por grado conjunto. En V<sup>7</sup>–I en C (la figura), la séptima ${sh(M.RES_SEVENTH)} baja a ${sh(T.transpose(M.RES_SEVENTH, '-m2'))} mientras la sensible ${sh(M.RES_LT)} sube a C.</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: `${ch(M.RES_FROM.up, 'h')} ${ch(M.RES_TO.up, 'h')}` }] }, { clef: 'bass', voices: [{ notes: `${M.RES_FROM.bass}h ${M.RES_TO.bass}h` }] }], under: ['V7', 'I'], play: true, bpm: 60, label: "V7 a I en C mayor: F baja a E, B sube a C" })}`,
    cam: { target: [ST.resolve - 1.0, 0.6, 0], az: -3, el: 8, dist: 38 }, lit: 'chordal7', look: {}, scene: 'resolve',
    fig: "La séptima baja",
  },
  {
    kicker: '3.5', title: "Inversiones y cifras de los acordes de séptima", sub: '7, 6/5, 4/3, 4/2',
    body: `
      <p class="lede">Con cuatro miembros, un acorde de séptima tiene una posición más que una tríada: una <b>tercera inversión</b>, con la séptima en el bajo.</p>
      ${tbl(['bass', 'position', "cifra completa", 'written', "G7 en C"], SEVPOS.map((p, i) => [M.ROLES[i], M.INV_NAMES[i], ['7/5/3', '6/5/3', '6/4/3', '6/4/2'][i], T.figParts(T.SEVENTH_FIGS[i]).join('/'), rn(M.SEV_INV_NUMS[i])]))}
      <p>Las cifras escritas conservan los intervalos que ubican la fundamental y la séptima. En primera inversión la séptima está a una <b>5</b> sobre el bajo y la fundamental a una <b>6</b>; en segunda, la séptima está a una <b>3</b> y la fundamental a una <b>4</b>; en tercera, la fundamental está a una <b>2</b> sobre el bajo (la propia séptima) y la tercera a una <b>4</b>.</p>
      ${score({ clef: 'bass', notes: SEVPOS.map(p => ch(p, 'h')).join(' '), under: M.SEV_INV_NUMS, play: true, bpm: 66, label: "G7 en estado fundamental, primera, segunda y tercera inversión en el pentagrama del bajo" })}
      <p>La figura hace girar G7 por sus cuatro posiciones, con el bajo en rojo. Fíjate en la segunda (F contra G) que aparece en todas las inversiones: una séptima, puesta al revés, es una segunda.</p>
      <p>Como su séptima debe bajar, V<sup>4</sup><sub>2</sub> (séptima en el bajo) resuelve a I<sup>6</sup>, con el bajo bajando hasta la tercera de la tríada de tónica:</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: `${ch(['B3', 'D4', 'G4'], 'h')} ${ch(['C4', 'E4', 'G4'], 'h')}` }] }, { clef: 'bass', voices: [{ notes: "F2h E2h" }] }], under: ['V42', 'I6'], play: true, bpm: 60, label: "V4/2 resolviendo a I6 en C: F en el bajo baja a E" })}`,
    cam: { target: [ST.seventhinv + 0.6, 1.4, 0], az: -4, el: 18, dist: 46 }, lit: 'sevInv', look: {}, scene: 'seventhinv',
    fig: "G7, cuatro bajos",
  },
  {
    kicker: '3.5', title: "Nombrar cualquier acorde", sub: "fundamental, calidad, grado y bajo, en el papel y de oído",
    body: `
      <p class="lede">Cada rótulo de este capítulo responde las mismas preguntas: ¿cuál es la fundamental, cuál es la calidad, en qué grado de la tonalidad está la fundamental y qué miembro está en el bajo?</p>
      <p>De las notas al rótulo:</p>
      <ol>
        <li>Reordena las notas en terceras apiladas (letras separadas por una línea o un espacio). La base de la pila es la <b>fundamental</b>.</li>
        <li>Mide las terceras (y la séptima) para hallar la <b>calidad</b>.</li>
        <li>Busca el grado de la fundamental en la tonalidad para el <b>número romano</b>, en mayúscula o minúscula según la calidad.</li>
        <li>Mira qué miembro es el más grave para la <b>cifra</b>.</li>
      </ol>
      <p>Del rótulo a las notas, trabaja a la inversa. Una séptima semidisminuida en posición 4/3 sobre ${sh(DIM43.bass)}: en 4/3 el bajo es la quinta, así que la fundamental está una quinta disminuida más abajo, ${sh(DIM43_ROOT)}. Apila ${names(DIM43_NOTES)} y pon ${sh(DIM43.bass)} en la base: en C mayor es ${rn(DIM43_NUM)}.</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: `${ch(['B3', 'D4', 'A4'], 'h')} ${ch(['C4', 'E4', 'G4'], 'h')}` }] }, { clef: 'bass', voices: [{ notes: "F3h E3h" }] }], under: [DIM43_NUM, 'I6'], play: true, bpm: 60, label: "vii semidisminuido 4/3 en C, sobre F, que pasa a I6" })}
      <p>De oído, el bajo es la línea que hay que seguir: canta la nota más grave de cada acorde y decide si es la fundamental. Luego la calidad: mayor o menor, con o sin séptima. En una progresión, el contexto reduce las opciones: en una tonalidad mayor, una tríada mayor es I, IV o V.</p>
      ${listen(`${ch(['C3', 'E4', 'G4', 'C5'], 'h')} ${ch(['F3', 'A4', 'C5', 'D5'], 'h')} ${ch(['G3', 'B3', 'D4', 'F4'], 'h')} ${ch(['C3', 'C4', 'E4', 'G4'], 'h')}`, { bpm: 60, text: "Reproducir: I, ii⁶₅, V⁷, I en C" })}`,
    cam: { target: [ST.seventhinv + 0.4, 0.2, 0.6], az: 8, el: 26, dist: 42 }, lit: 'keysSI', look: {}, scene: 'seventhinv',
    fig: "Fundamental, calidad, bajo",
  },
];

export const PLATES = {
  progression: { text: "Cuatro acordes de C mayor, cada uno escrito como una pila de terceras. Estado fundamental: la fundamental es la nota más grave, así que el nombre de cada acorde está en la base de su pila.", facts: s => { const c = M.OPEN[M.openAt(s).k]; return [['chord', rn(c.num)], ['notes', names(c.notes)], ['quality', QN[c.quality]]]; } },
  keys0: { text: "El acorde que suena, pulsado: su fundamental en rojo. Las terceras apiladas se saltan una letra cada vez: C, E, G omite D y F.", facts: s => { const c = M.OPEN[M.openAt(s).k]; return [['keys', names(c.notes)]]; } },
  members: { text: "Los miembros de un acorde, apilados en terceras desde la fundamental. Cada uno se nombra por su intervalo sobre la fundamental, sea cual sea su octava o su voz.", facts: () => M.STACK.map((n, i) => [M.ROLES[i], `${sh(n)}${i ? ` (${M.STACK_IVL[i].name})` : ''}`]) },
  keysStack: { text: "En el teclado, una pila de terceras usa una letra sí y otra no: G, B, D, F omiten A, C y E.", facts: () => [['letters', M.STACK.map(n => T.name(n)).join(' ')]] },
  triad: { text: "Una fundamental, C; solo se mueven la tercera y la quinta. Cada calidad es un par distinto de terceras.", facts: s => { const c = M.TRIADS[M.qualityAt(s).k]; return [['quality', c.name], ['notes', names(c.notes)], ["lead sheet", M.leadSym('C', c.q)]]; } },
  thirds: { text: "Las dos terceras de la tríada como bloques, con alturas iguales a los semitonos de cada una: una tercera mayor es 4, una tercera menor 3. Juntas forman la quinta: 7 semitonos para una quinta justa, 6 disminuida, 8 aumentada.", facts: s => { const c = M.TRIADS[M.qualityAt(s).k]; return [["tercera inferior", `${c.thirds[0].name} (${c.thirds[0].semis})`], ["tercera superior", `${c.thirds[1].name} (${c.thirds[1].semis})`], ['fifth', `${c.fifth.name} (${c.fifth.semis})`]]; } },
  keysQ: { text: "Una tríada mayor y una menor se diferencian en una tecla: la tercera, a un semitono de distancia.", facts: s => [['keys', names(M.TRIADS[M.qualityAt(s).k].notes)]] },
  majorTriads: { text: "Las siete tríadas de D mayor, en los grados 1 a 7, con todas las notas de la tonalidad. Los números en mayúscula son mayores, los de minúscula menores, ° disminuidos.", facts: s => { const c = M.MAJOR[M.diatAt(s, 'major').k]; return [['chord', `${rn(c.num)} (${c.degree})`], ['notes', names(c.notes)], ['quality', QN[c.q]], ['pattern', M.MAJOR.map(x => rn(x.num)).join(' ')]]; } },
  keysMaj: { text: "Las tríadas de D mayor en el teclado: F♯ y C♯ vienen de la armadura.", facts: s => [['keys', names(M.MAJOR[M.diatAt(s, 'major').k].notes)]] },
  minorTriads: { text: "Las siete tríadas de D menor. V y vii° toman la sensible elevada, C♯ (azul), del menor armónico; las demás usan el menor natural.", facts: s => { const c = M.MINOR[M.diatAt(s, 'minor').k]; return [['chord', `${rn(c.num)} (${c.degree})`], ['notes', names(c.notes)], ['quality', QN[c.q]], ['pattern', M.MINOR.map(x => rn(x.num)).join(' ')]]; } },
  keysMin: { text: "D menor: B♭ de la armadura, C♯ añadido como alteración accidental en V y vii°.", facts: s => [['keys', names(M.MINOR[M.diatAt(s, 'minor').k].notes)]] },
  inv: { text: "La misma tríada de E menor en tres posiciones. El miembro que está en el bajo, en rojo, da nombre a la posición.", facts: s => { const a = M.inversionAt(s, 'inversion', M.INV_TRIAD); return [['position', M.INV_NAMES[a.k]], ['bass', `${sh(a.bass)} (la ${M.ROLES[a.k]})`], ['figure', ['5/3', '6', '6/4'][a.k]]]; } },
  keysInv: { text: "El bajo, la tecla más grave pulsada, en rojo; el resto del acorde en azul.", facts: s => [['keys', names(M.inversionAt(s, 'inversion', M.INV_TRIAD).now)]] },
  upper: { text: "Tres notas de una tríada de G mayor que se quedan donde están mientras cambia el bajo bajo ellas.", facts: () => [['notes', names(M.FIG_UP)]] },
  fbass: { text: "El bajo toma por turno cada miembro de la tríada de G mayor: fundamental, tercera, quinta.", facts: s => { const k = M.figAt(s).k; return [['bass', sh(M.FIG_BASS[k])], ['member', M.ROLES[k]]]; } },
  figs: { text: "Cada nota superior medida desde el bajo, por letras; se descartan las octavas, así que una décima es una 3 y una duodécima una 5. La figura enumera lo que queda.", facts: s => { const f = M.FIGS[M.figAt(s).k]; return [...f.each.map(e => [`${sh(f.bass)} hasta ${sh(e.n)}`, `${e.iv.long} → ${e.fig}`]), ['figure', fig(f.figs)]]; } },
  fbline: { text: "Lo dado: una línea de bajo en D menor con cifras debajo. Sin cifra significa un acorde 5/3; 6+ eleva la sexta; ♯ sola eleva la tercera.", facts: () => M.REAL.map(c => [sh(c.bass), c.fig || '(5/3)']) },
  realization: { text: "Cada acorde construido a partir de su bajo y su cifra, en tres voces superiores. Las notas elevadas (azul) son la sensible, C♯.", facts: s => { const c = M.REAL[M.realAt(s).k]; return [["bajo, cifra", `${sh(c.bass)}, ${c.fig || '5/3'}`], ['chord', names(c.pcs.map(n => n + '4'))], ['numeral', rn(c.num)], ["lead sheet", c.sym]]; } },
  seventh: { text: "Un acorde de séptima sobre E: una tríada y una séptima sobre la fundamental. Cinco calidades, una fundamental.", facts: s => { const c = M.SEVENTHS[M.seventhAt(s).k]; return [['quality', `${c.name} (${M.SEV_ABBR[c.q]})`], ['notes', names(c.notes)], ['triad', QN[c.triad]], ['seventh', c.seventh.long]]; } },
  thirds7: { text: "Las tres terceras del acorde como bloques: mayor en rojo (4 semitonos), menor en azul (3). La barra a su lado es la séptima, de 11, 10 o 9 semitonos.", facts: s => { const c = M.SEVENTHS[M.seventhAt(s).k]; return [['thirds', c.thirds.map(t => t.name).join(' + ')], ['seventh', `${c.seventh.name} (${c.seventh.semis} semitonos)`]]; } },
  keysS: { text: "Las cinco calidades en las teclas: las notas superiores bajan un semitono cada vez.", facts: s => [['keys', names(M.SEVENTHS[M.seventhAt(s).k].notes)]] },
  v7: { text: "V7 a I en C mayor. La séptima (rojo) baja un grado, la sensible (azul) sube a la tónica, el bajo salta de G a C.", facts: () => [['V7', names([M.RES_FROM.bass, ...M.RES_FROM.up])], ['I', names([M.RES_TO.bass, ...M.RES_TO.up])]] },
  chordal7: { text: "Una séptima del acorde es una disonancia que pertenece al acorde. Se espera que resuelva, casi siempre bajando por grado conjunto.", facts: () => [["séptima de V7", sh(M.RES_SEVENTH)], ["resuelve a", sh(T.transpose(M.RES_SEVENTH, '-m2'))], ["intervalo sobre G", T.interval(M.RES_FROM.bass, M.RES_SEVENTH).long]] },
  sevInv: { text: "G7 en sus cuatro posiciones. Cada inversión sube la nota más grave una octava; el bajo (rojo) da nombre a la posición y a la cifra.", facts: s => { const a = M.inversionAt(s, 'seventhinv', M.SEV_INV); return [['position', M.INV_NAMES[a.k]], ['bass', `${sh(a.bass)} (la ${M.ROLES[a.k]})`], ['numeral', rn(M.SEV_INV_NUMS[a.k])]]; } },
  keysSI: { text: "La tecla del bajo en rojo: G, B, D y luego F, la séptima del acorde, para V⁴₂.", facts: s => [['keys', names(M.inversionAt(s, 'seventhinv', M.SEV_INV).now)]] },
};
