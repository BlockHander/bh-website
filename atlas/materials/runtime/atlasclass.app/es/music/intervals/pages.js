// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Notes, intervals, keys and rhythms come from model.js (and ../theory.js); every score is drawn by ../score.js
// and plays. Melodies are our own unless named.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';
import { tex } from '../engine/tex.js';

const { T } = M;
const deg = n => tex.inline(`\\hat{${n}}`);                          // scale degree: 1̂
const degs = ns => ns.map(deg).join(', ');
const q = (ns, d = 'q') => ns.map(n => n + d).join(' ');
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sh = n => T.show(n, false);
const kn = k => T.keyName(k);
const ws = ns => M.steps(ns).map(x => x === 1 ? 'H' : x === 2 ? 'W' : 'W+H');
const nat = T.scale(M.MINOR_TONIC, 'natural'), harm = T.scale(M.MINOR_TONIC, 'harmonic'), mel = T.scale(M.MINOR_TONIC, 'melodic');
const dMaj = T.scale('D4', 'major');
const lowered = dMaj.map((n, i) => n !== nat[i] ? i + 1 : 0).filter(Boolean);       // 3, 6, 7
const IV = M.IVL_SHOW;
const ivRow = v => [`${sh(M.IVL_LOW)}–${sh(v.hi)}`, `<b>${v.iv}</b>`, M.longIv(v.iv), `${M.letters(M.IVL_LOW, v.hi)}`, `${M.halfSteps(M.IVL_LOW, v.hi)}`];
const cl = M.TRANSPOSERS[0];

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Fundamentos de la música II", sub: "tonalidades menores, intervalos, melodía, timbre, textura y recursos rítmicos",
    body: `
      <p class="lede">El capítulo 1 construyó escalas mayores con tonos y semitonos. Este capítulo añade el modo menor, mide con exactitud la distancia entre dos alturas cualesquiera y luego escucha cómo se hace la música: sus melodías, sus instrumentos, sus capas y los ritmos que tiran contra el compás.</p>
      <p>La figura toca una melodía breve en D menor. Cada paso de una nota a la siguiente es un <b>intervalo</b>, nombrado por su tamaño y su calidad: ${M.OPEN_IV.slice(0, 3).map(iv => `${iv} (${M.longIv(iv)})`).join(', ')} y así sucesivamente.</p>
      ${score({ clef: 'treble', key: M.MINOR_KEY, time: '4/4', notes: `${q(M.OPEN_MEL.slice(0, 4))} | ${q(M.OPEN_MEL.slice(4, 8))} | ${M.OPEN_MEL[8]}h ${M.OPEN_MEL[9]}h`, over: ['', ...M.OPEN_IV], play: true, bpm: 96, label: "Una melodía en D menor con el intervalo entre cada par de notas escrito encima" })}
      <p>El capítulo cubre las escalas y tonalidades menores, cómo se relacionan las tonalidades, otras escalas, los intervalos y sus inversiones, los instrumentos transpositores, el timbre, la melodía, la textura y recursos rítmicos como la síncopa y la hemiola. El examen te pide oír todo esto además de leerlo, así que todos los ejemplos suenan.</p>`,
    cam: { target: [ST.open + 0.4, 2.2, 0], az: -6, el: 16, dist: 56 }, lit: 'omel', look: {}, scene: 'open',
    fig: "Una melodía, intervalo por intervalo",
  },
  {
    kicker: '2.1', title: "La escala menor natural", sub: "T S T T S T T; la armadura de la tonalidad menor",
    body: `
      <p class="lede">Una escala menor son ocho notas desde una tónica hasta su octava, con cada letra usada una vez, como una escala mayor, pero con un patrón distinto de grados. Su forma básica es la escala <b>menor natural</b>.</p>
      ${tex(ws(nat).join('\\;'))}
      <p>Sus semitonos caen entre ${deg(2)} y ${deg(3)}, y entre ${deg(5)} y ${deg(6)}. En comparación con la escala mayor sobre la misma tónica, el menor natural baja ${degs(lowered)} un semitono: D mayor tiene ${dMaj.map(sh).join(' ')}; D menor tiene ${nat.map(sh).join(' ')}.</p>
      ${score({ clef: 'treble', key: M.MINOR_KEY, notes: q(nat), under: nat.map((_, i) => `${i % 7 + 1}`), play: true, bpm: 120, label: "La escala de D menor natural, un bemol en la armadura" })}
      <p>Los grados de la escala conservan sus nombres (tónica, supertónica, mediante …), con un cambio: en el menor natural ${deg(7)} está un tono entero por debajo de la tónica, así que es la <b>subtónica</b>, no una sensible.</p>
      <p>Cada tonalidad menor usa la armadura que necesita su escala menor natural: D menor tiene ${M.sigText('d')} (B♭), C menor ${M.sigText('c')}, E menor ${M.sigText('e')}. Escucha la diferencia que hace la ${deg(3)} bajada:</p>
      ${listen(`${q(dMaj.slice(0, 5))} D4h`, { bpm: 110, text: "D mayor: 1 2 3 4 5 1" })} ${listen(`${q(nat.slice(0, 5))} D4h`, { bpm: 110, text: "D menor: 1 2 3 4 5 1" })}`,
    cam: { target: [ST.minor, 1.8, 0], az: -4, el: 16, dist: 66 }, lit: 'mscale', look: {}, scene: 'minor',
    fig: "D menor, tres formas",
  },
  {
    kicker: '2.1', title: "Menor armónico y melódico", sub: "elevar 7̂, y 6̂ y 7̂, para tener una sensible",
    body: `
      <p class="lede">La música en tonalidades menores a menudo toma prestada la sensible de la escala mayor. Las dos formas alteradas del menor natural lo hacen, y las melodías usan las tres formas.</p>
      <ul>
        <li>El <b>menor armónico</b> eleva ${deg(7)} un semitono (en D menor, de C a C♯). La ${deg(7)} elevada es una sensible, ${M.longIv(M.LT('harmonic'))} por debajo de la tónica. Entre ${deg(6)} y ${deg(7)} deja una <b>segunda aumentada</b> (B♭–C♯, ${M.halfSteps('Bb4', 'C#5')} semitonos), el sonido característico de la escala.</li>
        <li>El <b>menor melódico</b> eleva tanto ${deg(6)} como ${deg(7)} al subir (B♮ y C♯), suavizando la segunda aumentada; al bajar vuelve al menor natural (C♮, B♭), ya que una línea descendente no necesita sensible.</li>
      </ul>
      ${score({ clef: 'treble', key: M.MINOR_KEY, notes: q(harm), under: ws(harm).concat('').map((w, i) => i ? ws(harm)[i - 1] : ''), play: true, bpm: 120, label: "D menor armónico con sus grados; una segunda aumentada entre B bemol y C sostenido" })}
      ${score({ clef: 'treble', key: M.MINOR_KEY, notes: q(M.formNotes('melodic')), play: true, bpm: 132, label: "D menor melódico ascendente con B becuadro y C sostenido, y descendente con C becuadro y B bemol" })}
      <p>Las notas elevadas se escriben como alteraciones accidentales en la música; la armadura sigue siendo la del menor natural. La figura toca D menor en cada forma, subiendo y bajando, con las notas elevadas en azul.</p>
      ${tbl(['form', 'up', 'down'], [['natural', T.scale(M.MINOR_TONIC, 'natural').map(sh).join(' '), "igual"], ['harmonic', harm.map(sh).join(' '), "igual"], ['melodic', mel.map(sh).join(' '), nat.slice().reverse().map(sh).join(' ')]])}`,
    cam: { target: [ST.minor + 0.6, 1.2, 0.6], az: 6, el: 24, dist: 58 }, lit: 'mkb', look: {}, scene: 'minor',
    fig: "Natural, armónico, melódico",
  },
  {
    kicker: '2.2', title: "Tonalidades relativas", sub: "una armadura, una tonalidad mayor y una menor",
    body: `
      <p class="lede">Cada armadura sirve a dos tonalidades: una mayor y su <b>relativa menor</b>. Comparten las siete notas pero tienen tónicas distintas. D mayor y B menor tienen ambas dos sostenidos; sus tónicas son D y B.</p>
      <p>La tónica de la relativa menor es ${deg(6)} de la escala mayor, una tercera menor por debajo de la tónica mayor. La figura toca G mayor y luego E menor: las mismas siete teclas, un sostenido, pero una nota de reposo distinta.</p>
      ${score({ clef: 'treble', key: M.REL_MAJOR, time: '4/4', notes: "G4q B4q D5q B4q | C5q A4q F#4q A4q | G4h. rq", play: true, bpm: 100, label: "Una frase en G mayor: un sostenido, que termina en G" })}
      ${score({ clef: 'treble', key: M.REL_MINOR, time: '4/4', notes: "E4q G4q B4q G4q | A4q F#4q D#4q F#4q | E4h. rq", play: true, bpm: 100, label: "Una frase en E menor: el mismo sostenido, con un D sostenido elevado, que termina en E" })}
      <p>Así que una armadura por sí sola no nombra la tonalidad. Fíjate en dónde reposa la música, sobre todo en sus primeras y últimas notas y acordes, y en la ${deg(7)} elevada de la tonalidad menor: un D♯ en una pieza con un sostenido apunta a E menor.</p>
      ${tbl(['signature', ...[0, 1, 2, 3, 4].map(n => n ? `${n}♯` : 'none'), ...[1, 2, 3, 4].map(n => `${n}♭`)], [['major', ...[0, 1, 2, 3, 4, -1, -2, -3, -4].map(n => sh(T.fromCount(n) + '4'))], ["relativa menor", ...[0, 1, 2, 3, 4, -1, -2, -3, -4].map(n => sh(T.key(T.fromCount(n, 'minor')).tonic + '4').toLowerCase())]])}
      <p>La armadura de la tonalidad menor se escribe exactamente igual que la de su relativa mayor: C menor con tres bemoles, F♯ menor con tres sostenidos.</p>
      ${score({ clef: 'bass', key: 'c', notes: q(T.keyScale('c', 'natural', 2).slice(0, 5)) + ' C3h', play: true, bpm: 110, label: "C menor en clave de fa: tres bemoles" })}
      <p>Mayor y menor son los dos <b>modos</b> de una tonalidad. Pasar de G mayor a G menor es un <b>cambio de modo</b>; pasar a la relativa menor es un cambio de tonalidad. En la parte de audición del examen puede preguntarse si la música pasa de mayor a su relativa menor, pero nunca se te pide nombrar la tonalidad.</p>`,
    cam: { target: [ST.relative - 0.4, 1.4, 0], az: -4, el: 12, dist: 56 }, lit: 'rmin', look: {}, scene: 'relative',
    fig: "Dos tonalidades, una armadura",
  },
  {
    kicker: '2.3', title: "Relaciones entre tonalidades", sub: "paralelas, vecinas, lejanas",
    body: `
      <p class="lede">Cuando la música pasa a una tonalidad nueva, la relación de esta con la anterior determina cuánto parece haber viajado. Las armaduras te lo dicen.</p>
      <ul>
        <li>Las <b>tonalidades paralelas</b> comparten tónica pero no armadura: D mayor (${M.sigText('D')}) y D menor (${M.sigText('d')}).</li>
        <li>Las <b>tonalidades vecinas</b> (estrechamente relacionadas) tienen armaduras que difieren en una alteración como máximo de la original. Para D mayor: ${M.closeOf('D').map(kn).join(', ')}. Son las tonalidades a las que la música pasa con más frecuencia. La relativa siempre es una de ellas.</li>
        <li>Las <b>tonalidades lejanas</b> difieren en más de una alteración. Las tonalidades paralelas siempre son lejanas: de D mayor a D menor hay tres alteraciones.</li>
      </ul>
      <p>Una segunda forma de hallar las tonalidades vecinas: son aquellas cuyas tríadas de tónica son las tríadas mayores y menores de la tonalidad original. En D mayor, son las de ${M.CLOSE_DEG.map(c => `${deg(c.d)} (${kn(c.key)})`).join(', ')}.</p>
      ${tbl(["de D mayor a", 'signature', 'difference', 'relationship'], M.TARGETS.map(t => { const r = M.relation(M.HOME, t); return [kn(t), M.sigText(t), `${r.d}`, `${r.kind ? r.kind + ', ' : ''}${r.close ? 'closely' : 'distantly'} related`]; }))}
      <p>En la figura, los mayores van en la parte superior por orden de armadura, las relativas menores debajo; D mayor está en azul, y la banda sombreada contiene todas las tonalidades a una alteración como máximo de ella. Una tonalidad menor funciona igual: las tonalidades vecinas de A menor son ${M.closeOf('a').map(kn).join(', ')}.</p>
      ${listen(`D4q F#4q A4q D5q A4q F#4q D4h ${q(['D4', 'F4', 'A4', 'D5', 'A4', 'F4'])} D4h`, { bpm: 120, text: "D mayor y luego D menor: un cambio de modo" })}`,
    cam: { target: [ST.related - 0.6, 0.0, 0], az: -2, el: 6, dist: 54 }, lit: 'rtiles', look: {}, scene: 'related',
    fig: "Tonalidades alrededor de D mayor",
  },
  {
    kicker: '2.4', title: "Otras escalas", sub: "cromática, de tonos enteros, pentatónica",
    body: `
      <p class="lede">Además de la mayor y la menor, otras tres escalas aportan melodías con frecuencia.</p>
      <ul>
        <li>La <b>escala cromática</b> tiene las doce alturas, cada una a un semitono de la siguiente. Suele escribirse con sostenidos al subir y con bemoles al bajar.</li>
        <li>La <b>escala de tonos enteros</b> tiene seis notas, cada una a un tono de la siguiente. Sin semitonos, ninguna nota suena como tónica, así que la música parece flotar.</li>
        <li>Una <b>escala pentatónica</b> tiene cinco alturas tomadas de una escala mayor o menor. La <b>pentatónica mayor</b> es ${degs([1, 2, 3, 5, 6])} de la escala mayor; la <b>pentatónica menor</b> es ${degs([1, 3, 4, 5, 7])} del menor natural. Sin semitonos, es la escala de muchas melodías populares. Las teclas negras del piano forman una: ${T.scale('Gb4', 'pentatonic').slice(0, 5).map(sh).join(' ')}.</li>
      </ul>
      ${M.OTHER.map(o => score({ clef: 'treble', notes: q(o.notes, 'e'), beam: false, play: true, bpm: 132, label: `La escala ${o.title.toLowerCase()} sobre C` }) + `<p style="margin-top:-6px"><b>${o.title}</b> on C: ${o.notes.slice(0, -1).map(sh).join(' ')} (${ws(o.notes).join(' ')})</p>`).join('')}`,
    cam: { target: [ST.scales - 0.2, 1.8, 0], az: -4, el: 16, dist: 50 }, lit: 'oscale', look: {}, scene: 'scales',
    fig: "Cuatro escalas más sobre C",
  },
  {
    kicker: '2.5', title: "Tamaño y calidad de un intervalo", sub: "cuenta las letras; cuenta los semitonos",
    body: `
      <p class="lede">Un <b>intervalo</b> es la distancia entre dos alturas, nombrado por su <b>tamaño</b> (segunda, tercera, quinta …) y su <b>calidad</b> (justo, mayor, menor, aumentado o disminuido): una segunda mayor, una séptima disminuida.</p>
      <p><b>Tamaño</b>: cuenta los nombres de las letras desde la nota inferior hasta la superior, ambas incluidas. De C a E es C, D, E: una tercera, sean cuales sean las alteraciones. En la figura, los puntos azules cuentan las líneas y los espacios.</p>
      <p><b>Calidad</b>: cuenta los semitonos. Los unísonos, las cuartas, quintas y octavas son <b>justos</b>; las segundas, terceras, sextas y séptimas son <b>mayores</b> o <b>menores</b> (un semitono más pequeñas). Un semitono más grande que justo o mayor es <b>aumentado</b>; uno más pequeño que justo o menor es <b>disminuido</b>.</p>
      ${tbl(['notes', 'interval', 'name', 'letters', "semitonos"], IV.map(ivRow))}
      <p>Un atajo: cada nota de la escala mayor por encima de la nota inferior es un intervalo mayor o justo sobre ella (de C a ${T.scale('C4').slice(1).map(sh).join(', ')}: ${M.MAJOR_ABOVE.slice(1).join(', ')}). Compara la nota superior con la escala y ajusta.</p>
      ${score({ clef: 'treble', notes: IV.map(v => `[${M.IVL_LOW} ${v.hi}]h`).join(' '), over: IV.map(v => v.iv), play: true, bpm: 100, label: "Trece intervalos sobre el C central, de segunda menor a octava" })}
      <p>Algunos intervalos tienen nombres propios: el <b>unísono</b> (o prima), dos notas con la misma altura, y el <b>tritono</b>, seis semitonos, la cuarta aumentada o quinta disminuida. Esos dos son <b>equivalentes enarmónicos</b>: suenan igual pero se escriben distinto. De D a G♯ es una ${M.longIv(M.ivName('D4', 'G#4'))}; de D a A♭, una ${M.longIv(M.ivName('D4', 'Ab4'))}.</p>`,
    cam: { target: [ST.ivl - 0.4, 1.2, 0], az: -4, el: 14, dist: 46 }, lit: 'istaff', look: {}, scene: 'ivl',
    fig: "Tamaño y calidad sobre C",
  },
  {
    kicker: '2.5', title: "Intervalos armónicos y melódicos; consonancia", sub: "juntos o en sucesión; grados y saltos; estables e inestables",
    body: `
      <p class="lede">Un <b>intervalo armónico</b> hace sonar sus dos notas a la vez; un <b>intervalo melódico</b> las hace sonar una después de la otra.</p>
      ${score({ clef: 'treble', notes: "C4h E4h [C4 E4]w", under: ['melodic', '', 'harmonic'], play: true, bpm: 80, label: "Una tercera mayor, melódica y luego armónica" })}
      <p>Los intervalos melódicos son de dos tipos: un <b>grado</b> pasa a la letra siguiente (de C a D) y un <b>salto</b> es cualquier cosa mayor (de C a E).</p>
      <p>Los intervalos <b>consonantes</b> son estables: no tienen una tendencia natural a moverse. Los intervalos <b>disonantes</b> son inestables y tienden a moverse, o a <b>resolver</b>, hacia un sonido más estable.</p>
      ${tbl(['', 'intervals'], [["consonancias perfectas", "unísono, quinta justa, octava"], ["consonancias imperfectas", "terceras y sextas mayores y menores"], ['dissonances', "segundas, séptimas, intervalos aumentados y disminuidos (el tritono)"], ['depends', "la cuarta justa: disonante sobre el bajo, consonante entre voces superiores"]])}
      <p>El tritono muestra la atracción de una disonancia. En la figura, una quinta disminuida (${M.RESOLVE[0].from.map(sh).join('–')}) resuelve <b>hacia dentro</b>, cada nota por semitono, en una tercera (${M.RESOLVE[0].to.map(sh).join('–')}); su inversión, la cuarta aumentada (${M.RESOLVE[1].from.map(sh).join('–')}), resuelve <b>hacia fuera</b> en una sexta (${M.RESOLVE[1].to.map(sh).join('–')}).</p>
      ${score({ clef: 'treble', notes: M.RESOLVE.flatMap(r => [`[${r.from.join(' ')}]h!`, `[${r.to.join(' ')}]h~`]).join(' '), under: M.RESOLVE.flatMap(r => [M.ivName(...r.from), M.ivName(...r.to)]), play: true, bpm: 60, label: "Una quinta disminuida que resuelve hacia dentro en una tercera mayor; una cuarta aumentada que resuelve hacia fuera en una sexta menor" })}`,
    cam: { target: [ST.conso, 1.0, 0], az: -4, el: 14, dist: 52 }, lit: 'cdis', look: {}, scene: 'conso',
    fig: "El tritono resuelve",
  },
  {
    kicker: '2.6', title: "Inversión e intervalos compuestos", sub: "tamaños que suman nueve; intervalos que superan la octava",
    body: `
      <p class="lede">Para <b>invertir</b> un intervalo, sube su nota inferior una octava (o baja su nota superior una). El intervalo y su inversión forman juntos una octava justa.</p>
      <ul>
        <li>Los tamaños siempre suman <b>nueve</b>: una segunda se invierte en una séptima, una tercera en una sexta, una cuarta en una quinta.</li>
        <li>Las calidades se intercambian: ${M.INV_RULES.map(([a, b]) => a === b ? `<b>${a}</b> sigue siendo ${b}` : `<b>${a}</b> pasa a ser ${b}`).join(', ')}.</li>
      </ul>
      ${tbl(['interval', 'inversion', 'sizes'], M.INV_STAGES.filter(g => g.kind === 'invert').map(g => [`${sh(g.lo)}–${sh(g.hi)}: ${M.longIv(g.iv)}`, `${sh(g.hi)}–${sh(g.lo)}: ${M.longIv(g.inv)}`, `${T.ivl(g.iv).size} + ${T.ivl(g.inv).size} = 9`]))}
      ${score({ clef: 'treble', notes: M.INV_STAGES.filter(g => g.kind === 'invert').map(g => `[${g.lo} ${g.hi}]h [${g.hi} ${T.transpose(g.lo, 'P8')}]h`).join(' | '), over: M.INV_STAGES.filter(g => g.kind === 'invert').flatMap(g => [g.iv, g.inv]), play: true, bpm: 80, label: "Cuatro intervalos sobre el C central y sus inversiones" })}
      <p>La inversión es una manera rápida de nombrar un intervalo grande: de C a A es difícil de contar, pero su inversión, de A a C, es una tercera menor, así que C–A es una sexta mayor.</p>
      <p>Los intervalos de hasta una octava son <b>simples</b>. Al añadir una octava, el intervalo se vuelve <b>compuesto</b>: su tamaño aumenta en siete y su calidad se mantiene. Una tercera mayor más una octava es una <b>${M.longIv(M.INV_STAGES[4].inv)}</b>; una quinta justa más una octava, una ${M.longIv(T.interval('C4', 'G5').name)}; una segunda mayor más una octava, una ${M.longIv(T.interval('C4', 'D5').name)}. Un intervalo compuesto contiene las mismas clases de altura que su forma simple, en octavas distintas, así que los dos suenan parecido.</p>
      ${score({ clef: 'treble', notes: `[${M.COMPOUND.lo} ${M.COMPOUND.hi}]h [${M.COMPOUND.lo} ${T.transpose(M.COMPOUND.hi, 'P8')}]h`, over: [M.INV_STAGES[4].iv, M.INV_STAGES[4].inv], play: true, bpm: 70, label: "Una tercera mayor y una décima mayor sobre el C central" })}`,
    cam: { target: [ST.invert, 3.6, 0], az: -3, el: 8, dist: 50 }, lit: 'inv', look: {}, scene: 'invert',
    fig: "Una octava hacia arriba",
  },
  {
    kicker: '2.7', title: "Instrumentos transpositores", sub: "altura escrita y altura real (de concierto)",
    body: `
      <p class="lede">Un <b>instrumento transpositor</b> suena a una altura distinta de la que está escrita en su parte. Las partituras de banda y de orquesta suelen contener varios, así que sus notas deben convertirse a la <b>altura de concierto</b> antes de analizar la armonía.</p>
      <p>Un ${cl.name.replace('Clarinet', 'clarinet')} suena una ${M.longIv(cl.iv)} por debajo de la nota escrita: la escrita ${T.show(M.WRITTEN)} suena ${T.show(cl.sounds)}. Para hallar la altura de concierto, baja cada nota escrita según la transposición; para escribir una parte a partir de la altura de concierto, sube cada nota. La armadura también se mueve.</p>
      ${tbl(['instrument', 'sounds', "la C escrita en la octava 5 suena"], [...M.TRANSPOSERS.map(t => [`${t.name} (también ${t.also})`, `una ${M.longIv(t.iv)} más grave`, T.show(t.sounds)])])}
      <p>El nombre del instrumento es la altura de concierto de su C escrita. Algunos instrumentos transponen solo por octavas: el ${M.OCTAVE_T.slice(0, 3).map(([i, d]) => `${i} sounds ${d}`).join(', ')} que lo escrito.</p>
      <p>Un clarinete en B♭ que toca esta melodía de C mayor en altura de concierto la lee una segunda mayor más aguda, en ${kn(T.name(M.toWrite('C4', cl.iv)))}:</p>
      ${score({ clef: 'treble', key: 'C', time: '4/4', notes: M.MT_TUNE, play: true, bpm: 110, timbre: 'clarinet', label: "Una melodía en altura de concierto en C mayor" })}
      ${score({ clef: 'treble', key: T.name(M.toWrite('C4', cl.iv)), time: '4/4', notes: M.transTokens(M.MT_TUNE, cl.iv), label: "La misma melodía escrita para clarinete en B bemol, una segunda mayor más aguda, en D mayor" })}
      ${listen(M.MT_TUNE, { bpm: 110, timbre: 'clarinet', text: "La parte del clarinete, tal como suena" })}
      <p>La parte escrita y la melodía en altura de concierto suenan igual. En el examen la transposición siempre se indica (por ejemplo, “Clarinete en B♭, que suena una segunda mayor por debajo de la altura anotada”); no necesitas memorizarla, solo aplicarla, aunque los instrumentos que transponen por una octava (como el contrabajo) pueden no estar marcados.</p>`,
    cam: { target: [ST.transpose, 1.6, 0], az: -3, el: 12, dist: 58 }, lit: 'tsound', look: {}, scene: 'transpose',
    fig: "C escrita, tres sonidos",
  },
  {
    kicker: '2.8', title: "Timbre", sub: "el color de un sonido; familias de instrumentos y conjuntos",
    body: `
      <p class="lede">El <b>timbre</b> es la cualidad que hace que una flauta y una trompeta suenen distinto con la misma altura. Procede de cómo se produce el sonido: una cuerda frotada con arco, una lengüeta que vibra, labios que zumban, una cuerda percutida.</p>
      <p>Todo sonido con altura es una mezcla de una fundamental y <b>parciales</b> más agudos; la mezcla, y cómo empieza y decae el sonido, forman el timbre. La figura muestra las recetas que usa el sintetizador de este libro para sus seis timbres. Son <b>aproximaciones sintetizadas</b>, no grabaciones: lo bastante cercanas para oír que los timbres difieren, no cómo suena una orquesta real.</p>
      <p>${M.TIMBRES.map(tb => listen(M.TIMBRE_TUNE, { bpm: 96, timbre: tb.key, text: tb.name })).join(' ')}</p>
      ${tbl(['family', 'members'], M.FAMILIES.map(([f, m]) => [f, m]))}
      <p>Los <b>vientos</b> son la madera y el metal juntos. Una <b>sección rítmica</b> (el núcleo de un conjunto de jazz) es un instrumento de armonía como el piano o la guitarra, un instrumento de bajo (normalmente el contrabajo) y normalmente una batería. En el <b>bajo continuo</b> barroco, un instrumento de armonía (a menudo el clavecín) y un instrumento de bajo (como el violonchelo) aportan el núcleo del sonido. Las voces también tienen timbres: soprano, contralto, tenor y bajo, de agudo a grave.</p>
      <p>Algunos <b>medios de interpretación</b> estándar: orquesta de cuerda, cuarteto de cuerda (dos violines, viola, violonchelo), coro SATB, quinteto de metales, trío de jazz, piano solo.</p>
      <p>El timbre también cambia con el <b>registro</b>, la parte del ámbito de un instrumento que se usa. Su registro más cómodo es su <b>tesitura</b>; los compositores a veces van a los extremos por efecto.</p>
      ${listen(M.transTokens(M.TIMBRE_TUNE, '-P8'), { bpm: 96, timbre: 'clarinet', text: "Clarinete, registro grave" })} ${listen(M.TIMBRE_TUNE, { bpm: 96, timbre: 'clarinet', text: "Clarinete, registro medio" })}`,
    cam: { target: [ST.timbre, 0.4, 0], az: -2, el: 4, dist: 58 }, lit: 'tclarinet', look: {}, scene: 'timbre',
    fig: "Seis timbres, parcial por parcial",
  },
  {
    kicker: '2.9', title: "Rasgos melódicos", sub: "contorno, movimiento conjunto y disjunto, registro y ámbito, motivo, puesta en música del texto",
    body: `
      <p class="lede">Una <b>melodía</b> es altura y ritmo juntos: una sucesión de alturas en el tiempo que forma un enunciado musical. Las melodías proceden de escalas y modos y suelen construirse con motivos y frases.</p>
      ${score({ clef: 'treble', key: M.MEL_KEY, time: '4/4', notes: M.MELODY.split(' | ').slice(0, 4).join(' | '), label: "Una melodía propia en G mayor, compases 1 a 4" })}
      ${score({ clef: 'treble', key: M.MEL_KEY, notes: M.MELODY.split(' | ').slice(4).join(' | '), play: true, bpm: 110, label: "Compases 5 a 7; Reproducir hace sonar toda la melodía" }).replace(/data-play="[^"]*"/, `data-play="${M.MELODY}"`)}
      <ul>
        <li>El <b>contorno</b> es su forma: la subida y bajada de las alturas. Este sube hasta su punto más alto, ${T.show(M.MEL_HI)}, en el compás 3 y luego vuelve a bajar.</li>
        <li>El movimiento <b>conjunto</b> avanza por grados; el <b>disjunto</b>, por saltos. Esta melodía es sobre todo conjunta: ${M.STEPS_N} grados y ${M.LEAPS_N} saltos (azul y rojo en la figura).</li>
        <li>El <b>registro</b> es lo agudo o grave que se sitúa una melodía, o parte de ella; el <b>ámbito</b> es su extensión de la nota más grave a la más aguda: aquí de ${T.show(M.MEL_LO)} a ${T.show(M.MEL_HI)}, una ${M.longIv(M.MEL_RANGE)}.</li>
        <li>Un <b>motivo</b> es una idea breve que reaparece y se desarrolla. El compás 1 (${M.MOTIVE.map(sh).join(' ')}) vuelve una cuarta más agudo en el compás 3 (${M.MOTIVE_UP.map(sh).join(' ')}) y otra vez en el compás 5. Un motivo puede desarrollarse solo en sus alturas, solo en su ritmo, o en ambos.</li>
      </ul>
      <p>En la música vocal el texto se pone sobre la melodía. Una nota por sílaba es <b>silábico</b>; varias notas sobre una sílaba es <b>melismático</b>, y cada pasaje así es un <b>melisma</b>.</p>
      ${score({ clef: 'treble', key: M.MEL_KEY, time: '4/4', notes: "G4q A4q B4q G4q | D5h B4h", under: ["Cantar", 'we', 'a', 'new', 'song', 'now'], play: true, bpm: 100, label: "Silábico: una nota por sílaba" })}
      ${score({ clef: 'treble', key: M.MEL_KEY, time: '4/4', notes: "G4e A4e B4e C5e D5e C5e B4e A4e | B4h G4h", under: ['Glo—', '', '', '', '', '', '', '', 'ri-', 'a'], play: true, bpm: 100, label: "Melismático: ocho notas sobre la sílaba Glo" })}`,
    cam: { target: [ST.melody + 1.0, 0.6, 0], az: -3, el: 4, dist: 62 }, lit: 'mel', look: {}, scene: 'melody',
    fig: "Contorno, grados y saltos",
  },
  {
    kicker: '2.10', title: "Transposición melódica", sub: "la misma melodía a otro nivel de altura",
    body: `
      <p class="lede"><b>Transportar</b> una melodía es llevarla a un nivel de altura nuevo conservando sus intervalos y su ritmo. Es la misma melodía, más aguda o más grave, y normalmente en una tonalidad nueva.</p>
      <p>Una melodía de C mayor transportada un tono entero hacia arriba (una segunda mayor) está en D mayor:</p>
      ${score({ clef: 'treble', key: M.MT_KEY, time: '4/4', notes: M.MT_TUNE, play: true, bpm: 110, label: "Una melodía en C mayor" })}
      ${score({ clef: 'treble', key: M.MT_KEY2, time: '4/4', notes: M.MT_UP, play: true, bpm: 110, label: "La misma melodía transportada una segunda mayor hacia arriba, a D mayor" })}
      <p>Cada intervalo entre notas vecinas permanece igual (${M.MT_IVS.join(', ')}), así que la melodía es reconocible como la misma.</p>
      <p>Un método seguro:</p>
      <ol>
        <li>Escribe la armadura nueva (una segunda mayor por encima de C: ${kn(M.MT_KEY2)}, ${M.sigText(M.MT_KEY2)}).</li>
        <li>Mueve cada nota el mismo número de letras (una segunda: una letra hacia arriba), conservando el ritmo.</li>
        <li>Comprueba cada alteración: una nota elevada en el original está elevada en la copia. ${sh('F#4')} en C pasa a ${sh(T.transpose('F#4', M.MT_IV))} en D.</li>
      </ol>
      <p>La misma melodía una tercera menor más grave está en ${kn(T.name(T.transpose('C4', '-m3')))}:</p>
      ${score({ clef: 'treble', key: T.name(T.transpose('C4', '-m3')), time: '4/4', notes: M.transTokens(M.MT_TUNE, '-m3'), play: true, bpm: 110, label: "La melodía transportada una tercera menor hacia abajo, a A mayor" })}`,
    cam: { target: [ST.mtrans + 0.6, 3.2, 0], az: -3, el: 8, dist: 54 }, lit: 'td', look: {}, scene: 'mtrans',
    fig: "Un tono entero hacia arriba",
  },
  {
    kicker: '2.11', title: "Tipos de textura", sub: "monofonía, homofonía, polifonía, heterofonía",
    body: `
      <p class="lede">La <b>textura</b> es cómo se combinan las capas de la música en un solo sonido. Depende de cuántas líneas hay, de qué tipo son y de cómo encajan entre sí; el timbre, la densidad y separación de las notas y el ámbito que cubren también la moldean.</p>
      <ul>
        <li><b>Monofonía</b>: una sola línea melódica, sola o duplicada al unísono o a la octava.</li>
        <li><b>Homofonía</b>: una melodía sostenida por acordes. En la <b>homofonía acordal</b> todas las voces se mueven con el mismo ritmo, como en un himno; en la <b>melodía con acompañamiento</b> los acordes se mueven con sus propios patrones bajo la melodía.</li>
        <li><b>Polifonía</b>: dos o más líneas melódicas independientes a la vez. Es <b>imitativa</b> cuando las líneas retoman la misma idea por turnos y <b>no imitativa</b> cuando no lo hacen. Componer música polifónica, y la textura que resulta, es <b>contrapunto</b> (contrapuntístico).</li>
        <li><b>Heterofonía</b>: dos o más intérpretes tocan versiones de la misma melodía al mismo tiempo, una quizá ornamentada.</li>
      </ul>
      <p>Los términos son sustantivos y adjetivos: homofonía, un pasaje homofónico. Un <b>canon</b> es una imitación estricta de principio a fin; la <b>llamada y respuesta</b> alterna la frase de un solista con la respuesta de un grupo.</p>
      ${M.TEXTURES.map(x => score({ staves: x.voices.length === 3 ? [{ clef: 'treble', voices: [{ notes: x.voices[0], stem: 'up' }, { notes: x.voices[1], stem: 'down' }] }, { clef: 'bass', voices: [{ notes: x.voices[2] }] }] : [{ clef: 'treble', voices: x.voices.map((v, i) => ({ notes: v, stem: x.voices.length > 1 ? (i ? 'down' : 'up') : 'auto' })) }], time: '4/4', play: true, bpm: 100, label: `${x.name}: ${x.sub}` }) + `<p style="margin-top:-6px"><b>${x.name}</b>: ${x.sub}</p>`).join('')}`,
    cam: { target: [ST.texture - 0.6, 0.4, 0], az: -2, el: 4, dist: 58 }, lit: 'xhomo', look: {}, scene: 'texture',
    fig: "Una melodía, cuatro texturas",
  },
  {
    kicker: '2.12', title: "Recursos de textura", sub: "bajo de Alberti, bajo caminante, ostinato, imitación y más",
    body: `
      <p class="lede">Más allá de su tipo, una textura se describe por los recursos que la construyen.</p>
      <ul>
        <li><b>Bajo de Alberti</b>: un acompañamiento que rompe cada acorde en el patrón grave, agudo, medio, agudo, común en la música clásica para teclado.</li>
        <li><b>Bajo caminante</b>: una línea de bajo de notas regulares e iguales (normalmente negras), casi siempre por grados, típica del jazz y de gran parte de la música barroca.</li>
        <li><b>Ostinato</b>: un patrón breve repetido una y otra vez, a menudo en el bajo.</li>
        <li><b>Imitación</b>: una voz repite una idea que acaba de enunciar otra; un <b>canon</b> la mantiene de principio a fin. Una <b>contramelodía</b> es una segunda melodía opuesta a la principal.</li>
        <li><b>Duplicación</b>: dos partes tocan la misma línea, al unísono o a la octava. <b>Solo</b> es un intérprete; <b>soli</b>, una sección que toca junta como grupo destacado; <b>tutti</b>, todos. El <b>acompañamiento</b> es el material que sostiene la melodía.</li>
      </ul>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.DEVICES[0].voices[0] }] }, { clef: 'treble', voices: [{ notes: M.DEVICES[0].voices[1] }] }], time: '4/4', play: true, bpm: 100, label: "Bajo de Alberti: C G E G bajo una melodía" })}
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.DEVICES[1].voices[0] }] }, { clef: 'bass', voices: [{ notes: M.DEVICES[1].voices[1] }] }], time: '4/4', play: true, bpm: 100, label: "Un bajo caminante en negras bajo acordes sostenidos" })}
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.DEVICES[2].voices[0] }] }, { clef: 'bass', voices: [{ notes: M.DEVICES[2].voices[1] }] }], time: '4/4', play: true, bpm: 100, label: "Un ostinato: la misma figura de bajo de un compás, dos veces" })}
      <p><i>Frère Jacques</i>, una ronda popular francesa, es un canon: la segunda voz entra un compás después con la misma melodía.</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.DEVICES[3].voices[0] }] }, { clef: 'treble', voices: [{ notes: M.DEVICES[3].voices[1] }] }], time: '4/4', play: true, bpm: 100, label: "Frère Jacques como canon: la segunda voz entra un compás después, una octava más grave" })}`,
    cam: { target: [ST.devices - 0.6, 0.4, 0], az: -2, el: 4, dist: 58 }, lit: 'dalb', look: {}, scene: 'devices',
    fig: "Cuatro recursos de textura",
  },
  {
    kicker: '2.13', title: "Síncopa, hemiola y polirritmia", sub: "ritmos que tiran contra el compás",
    body: `
      <p class="lede">Algunos recursos rítmicos animan la música desafiando la regularidad de su compás.</p>
      <p>La <b>síncopa</b> pone el acento en un tiempo débil o en una parte débil de un tiempo.</p>
      ${score({ clef: 'treble', time: '4/4', notes: "C5e G4q> G4q> G4q> C5e | C5q G4e> G4q> G4e> C5q", play: true, bpm: 96, label: "Síncopa: notas acentuadas que empiezan a contratiempo" })}
      <p>La <b>hemiola</b> es cualquier disposición de ritmo y compás en una proporción de 3 a 2: tres notas iguales en el tiempo de dos, o dos en el tiempo de tres. Aparece comúnmente como</p>
      <ul>
        <li>dos compases de compás ternario acentuados fuerte-débil, fuerte-débil, fuerte-débil en lugar de fuerte-débil-débil, fuerte-débil-débil (tres blancas a lo largo de dos compases de 3/4: la segunda fila de la figura), a menudo justo antes de una cadencia; o</li>
        <li>compases de binario compuesto (6/8) junto a compases que suenan como ternario simple (3/4), manteniéndose igual la pulsación de corchea.</li>
      </ul>
      ${score({ clef: 'treble', time: '3/4', notes: "C5q> G4q G4q | C5q> G4q G4q | C5h> A4q_ | A4q F4h> | G4h.", play: true, bpm: 100, label: "Dos compases de 3/4 y luego una hemiola: tres blancas a lo largo de dos compases" })}
      ${score({ clef: 'treble', time: '6/8', notes: "C5e> G4e G4e C5e> G4e G4e | C5e> G4e C5e> G4e C5e> G4e", play: true, bpm: 180, label: "Seis corcheas agrupadas de tres en tres y luego de dos en dos" })}
      <p>Oídas a la vez en lugar de una tras otra, las dos agrupaciones forman una <b>polirritmia</b> (o <b>ritmo cruzado</b>): dos o más ritmos simultáneos que no derivan uno del otro y no tienen su raíz en el mismo compás. Tres contra dos es el más común.</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: "C5q3 C5q3 C5q3 | C5q3 C5q3 C5q3" }] }, { clef: 'bass', voices: [{ notes: "C3q C3q | C3q C3q" }] }], time: '2/4', play: true, bpm: 72, label: "Tres contra dos: tresillos de negra sobre negras" })}`,
    cam: { target: [ST.hemiola - 0.6, -0.4, 0], az: -2, el: 4, dist: 56 }, lit: 'hhem', look: {}, scene: 'hemiola',
    fig: "Acentos contra el compás",
  },
  {
    kicker: '2.13', title: "Acentos, anacrusas, calderones; ritmo irregular", sub: "acento agógico, anacrusa, calderón, divisiones prestadas, compás asimétrico y cambiante",
    body: `
      <p class="lede">Tres recursos más moldean cómo se siente un ritmo.</p>
      <ul>
        <li>Un <b>acento agógico</b> es el énfasis que recibe una nota simplemente por ser más larga que las que la rodean.</li>
        <li>Una <b>anacrusa</b> es una nota o notas antes del primer tiempo fuerte de una frase.</li>
        <li>Un <b>calderón</b> (𝄐) sobre una nota o un silencio significa mantenerlo más tiempo que su valor.</li>
      </ul>
      ${score({ clef: 'treble', key: M.MEL_KEY, time: '3/4', notes: "D4q | G4q G4e A4e B4q | A4h. | B4e C5e D5h | G4h.^", play: true, bpm: 100, label: "Una melodía que empieza con una anacrusa de un pulso, con notas largas como acentos agógicos, que termina en un calderón" })}
      <p>El propio pulso puede dividirse o agruparse de forma irregular:</p>
      <ul>
        <li><b>Divisiones prestadas</b>: una división compuesta en compás simple, tres en el tiempo de dos (un <b>tresillo</b>), o una división simple en compás compuesto, dos en el tiempo de tres (un <b>dosillo</b>). También pueden prestarse pulsos enteros: tres tresillos de negra en el tiempo de dos negras. Los pulsos divididos en cinco, siete, etc., son <b>divisiones irregulares</b>.</li>
        <li>En un <b>compás simétrico</b>, los acentos se repiten con regularidad en todos los niveles de pulsación. Un compás <b>asimétrico</b> (irregular) tiene pulsos de duración desigual: 5/8 agrupa sus corcheas en 3 + 2 o 2 + 3.</li>
        <li>Las indicaciones de compás que cambian con frecuencia, como un compás de 3/4 y luego uno de 4/4, forman un compás <b>cambiante</b> (mixto).</li>
      </ul>
      ${score({ clef: 'treble', time: '2/4', notes: "C5e G4e C5e3 G4e3 G4e3 | C5e3 G4e3 G4e3 C5q", play: true, bpm: 72, label: "Tresillos prestados al compás de 2/4" })}
      ${score({ clef: 'treble', time: '6/8', notes: "C5e G4e G4e C5e. G4e. | C5q. C5q.", play: true, bpm: 150, label: "Un dosillo prestado a 6/8: dos corcheas con puntillo en el tiempo de tres corcheas" })}
      ${score({ clef: 'treble', time: '5/8', notes: "C5e> G4e G4e C5e> G4e | C5e> G4e G4e C5e> G4e", beam: false, play: true, bpm: 200, label: "Cinco por ocho, agrupado tres más dos" })}`,
    cam: { target: [ST.irregular - 0.6, -0.4, 0], az: -2, el: 4, dist: 56 }, lit: 'q58', look: {}, scene: 'irregular',
    fig: "Pulsos irregulares",
  },
];

export const PLATES = {
  okb: { text: "Doce teclas por octava: cada tecla está a un semitono de su vecina, así que los semitonos de un intervalo pueden contarse tecla por tecla.", facts: () => [["ámbito mostrado", "C4 a E5"], ["semitonos por octava", '12']] },
  omel: { text: "Una melodía propia en D menor, con la sensible elevada (C♯) del menor armónico.", facts: s => { const a = M.openAt(s); return [['now', a.k >= 0 ? T.show(M.OPEN_MEL[a.k]) : 'rest'], ['key', kn(M.MINOR_KEY)], ['signature', M.sigText(M.MINOR_KEY)]]; } },
  oiv: { text: "Un intervalo nombra la distancia de una nota a la siguiente: su tamaño por los nombres de las letras, su calidad por los semitonos.", facts: s => { const a = M.openAt(s); return a.k > 0 ? [['from', T.show(M.OPEN_MEL[a.k - 1])], ['to', T.show(M.OPEN_MEL[a.k])], ['interval', M.longIv(M.OPEN_IV[a.k - 1])], ["semitonos", `${Math.abs(M.halfSteps(M.OPEN_MEL[a.k - 1], M.OPEN_MEL[a.k]))}`]] : [['intervals', M.OPEN_IV.join(' ')]]; } },
  mscale: { text: "D menor en sus tres formas. El menor natural conserva las notas de la armadura; el armónico eleva 7̂ (C♯); el melódico eleva 6̂ y 7̂ (B♮, C♯) al subir y es natural al bajar.", facts: s => { const a = M.minorAt(s), f = M.MINOR_SHOW[a.f]; return [['form', M.FORMS[a.f]], ['note', a.k >= 0 ? T.show(f.notes[a.k]) : 'rest'], ["6̂ y 7̂ al subir", M.sixSeven(M.FORMS[a.f]).map(sh).join(', ')], ["7̂ a 1̂", M.longIv(M.LT(M.FORMS[a.f]))]]; } },
  mkb: { text: "Las notas elevadas del menor armónico y melódico están en azul: B♮ y C♯. Un 7̂ elevado es una sensible, un semitono por debajo de la tónica.", facts: () => [["6̂, 7̂ naturales", M.sixSeven('natural').map(sh).join(', ')], ["6̂, 7̂ elevados", M.sixSeven('melodic').map(sh).join(', ')], ["de B♭ a C♯", M.longIv(M.ivName('Bb4', 'C#5'))]] },
  rmaj: { text: "G mayor: un sostenido, F♯; su tónica es G.", facts: () => [['scale', M.REL_SCALES[0].map(sh).join(' ')], ['signature', M.sigText(M.REL_MAJOR)]] },
  rmin: { text: "E menor, la relativa menor de G mayor: el mismo sostenido, con tónica E, una tercera menor por debajo de G.", facts: () => [['scale', M.REL_SCALES[1].map(sh).join(' ')], ['signature', M.sigText(M.REL_MINOR)], ["de G bajando a E", M.longIv(M.ivName('E4', 'G4'))]] },
  rkb: { text: "Ambas escalas usan las mismas siete teclas; solo difiere la tónica, donde la música llega a reposar.", facts: s => { const a = M.relAt(s); return [['playing', kn(a.h ? M.REL_MINOR : M.REL_MAJOR)], ['note', a.k >= 0 ? T.show(M.REL_SCALES[a.h][a.k]) : 'rest']]; } },
  rband: { text: "Todas las tonalidades cuya armadura difiere en una alteración como máximo de la de D mayor (uno, dos o tres sostenidos), las tonalidades a las que más a menudo pasa un pasaje en D mayor.", facts: () => [["vecinas", M.CLOSE.map(kn).join(', ')]] },
  rtiles: { text: "Tonalidades por orden de armadura: mayores arriba, relativas menores debajo. La distancia a lo largo de la fila es la distancia en alteraciones.", facts: s => { const t = M.TARGETS[M.relatedAt(s).k], r = M.relation(M.HOME, t); return [['key', kn(t)], ['signature', M.sigText(t)], ["de distancia respecto a D mayor", `${r.d} accidental${r.d === 1 ? '' : 's'}`], ['so', `${r.close ? 'closely' : 'distantly'} related${r.kind ? ` (${r.kind})` : ''}`]]; } },
  rhome: { text: "D mayor, la tonalidad principal: dos sostenidos. Su paralela menor, D menor, tiene un bemol; su relativa menor, B menor, dos sostenidos.", facts: () => [['signature', M.sigText(M.HOME)], ['relative', kn(T.relative(M.HOME))], ['parallel', kn(T.parallel(M.HOME))]] },
  oscale: { text: "Cromática: cada semitono. De tonos enteros: cada tono entero. Pentatónica: cinco notas de una escala mayor o menor, sin semitonos.", facts: s => { const o = M.OTHER[M.scalesAt(s).k]; return [['scale', o.title], ['notes', `${o.notes.length - 1}`], ['steps', ws(o.notes).join(' ')]]; } },
  skb: { text: "Una octava, de C a C: doce semitonos.", facts: () => [["semitonos", '12'], ["tonos enteros", '6']] },
  istaff: { text: "El tamaño de un intervalo es su cuenta de nombres de letras, ambas notas incluidas: los puntos azules. Las alteraciones no cambian el tamaño.", facts: s => { const v = IV[M.ivlAt(s).k]; return [['notes', `${T.show(M.IVL_LOW)}–${T.show(v.hi)}`], ['letters', `${M.letters(M.IVL_LOW, v.hi)}`], ['interval', M.longIv(v.iv)]]; } },
  ikb: { text: "La calidad depende de los semitonos: cuenta las teclas desde la nota inferior hasta la superior.", facts: s => { const v = IV[M.ivlAt(s).k]; return [["semitonos", `${M.halfSteps(M.IVL_LOW, v.hi)}`], ['interval', v.iv]]; } },
  cdis: { text: "El tritono (cuarta aumentada o quinta disminuida) es disonante: inestable, con tendencia a resolver. Cada nota se mueve un semitono.", facts: () => M.RESOLVE.map(r => [`${r.from.map(sh).join('–')} (${M.ivName(...r.from)})`, `→ ${r.to.map(sh).join('–')} (${M.ivName(...r.to)})`]) },
  ccon: { text: "Las terceras y las sextas son consonancias imperfectas: sonidos estables que no necesitan moverse.", facts: () => [['consonant', M.CONSO.join(', ')]] },
  ckb: { text: "Cada voz resuelve por semitono: hacia dentro desde una quinta disminuida, hacia fuera desde una cuarta aumentada.", facts: s => { const k = M.consoAt(s).k, d = M.RESOLVE.flatMap(r => [r.from, r.to])[k]; return [['now', d.map(sh).join('–')], ['interval', M.longIv(M.ivName(...d))]]; } },
  inv: { text: "Invertir: la nota inferior sube una octava. Lo justo sigue siendo justo, mayor y menor se intercambian, aumentado y disminuido se intercambian, y los tamaños suman nueve. Compuesto: añade una octava, suma siete al tamaño.", facts: s => { const g = M.INV_STAGES[M.invAt(s).k]; return [['interval', M.longIv(g.iv)], [g.kind === 'invert' ? 'inversion' : "más una octava", M.longIv(g.inv)], ["semitonos", `${T.interval(g.lo, g.hi).semis} → ${g.kind === 'invert' ? 12 - T.interval(g.lo, g.hi).semis : T.interval(g.lo, g.hi).semis + 12}`]]; } },
  twrit: { text: "La parte muestra la altura escrita: lo que el intérprete lee y digita.", facts: () => [['written', T.show(M.WRITTEN)]] },
  tsound: { text: "La altura de concierto es lo que suena: la nota escrita desplazada hacia abajo según la transposición del instrumento.", facts: s => { const t = M.TRANSPOSERS[M.transposeAt(s).k]; return [['instrument', t.name], ['written', T.show(M.WRITTEN)], ['sounds', T.show(t.sounds)], ['transposition', `${M.longIv(t.iv)} lower`]]; } },
  tkb: { text: "La tonalidad escrita es roja; la tonalidad real es azul, por debajo de ella según la transposición.", facts: s => { const t = M.TRANSPOSERS[M.transposeAt(s).k]; return [["semitonos hacia abajo", `${M.halfSteps(t.sounds, M.WRITTEN)}`]]; } },
  ...Object.fromEntries(M.TIMBRES.map(tb => ['t' + tb.key, { text: `El ${tb.name.toLowerCase()} sintetizado de este libro: ${tb.p.length} parciales con estas intensidades relativas, ${tb.decay ? "un ataque rápido y una caída, como una cuerda percutida" : "mantenido a plena intensidad mientras dura la nota"}. Una aproximación, no una grabación.`,
    facts: () => [['family', tb.family], ['partials', `${tb.p.length}`], ['strongest', `partial ${tb.p.indexOf(Math.max(...tb.p)) + 1}`], ['attack', `${(tb.a * 1000).toFixed(0)} ms`]] }])),
  mel: { text: "La melodía dibujada como altura contra tiempo: su contorno. Los enlaces azules son grados (conjuntos), los rojos saltos (disjuntos).", facts: s => { const q = M.melodyAt(s), e = M.MEL.find(x => q >= x.t && q < x.t + x.d); return [['now', e ? T.show(e.n) : 'rest'], ['steps', `${M.STEPS_N}`], ['leaps', `${M.LEAPS_N}`], ['range', `${T.show(M.MEL_LO)}–${T.show(M.MEL_HI)}`]]; } },
  mrange: { text: "Ámbito: la extensión de la nota más grave a la más aguda.", facts: () => [['lowest', T.show(M.MEL_LO)], ['highest', T.show(M.MEL_HI)], ['span', M.longIv(M.MEL_RANGE)]] },
  mmotive: { text: "El motivo (un salto de cuarta hacia arriba y luego grados hacia arriba) se enuncia, se repite una cuarta más agudo y se enuncia otra vez.", facts: () => [["compás 1", M.MOTIVE.map(sh).join(' ')], ["compás 3", M.MOTIVE_UP.map(sh).join(' ')], ["desplazado", M.longIv(M.ivName(M.MOTIVE[0], M.MOTIVE_UP[0]))]] },
  tc: { text: "La melodía en C mayor.", facts: () => [['notes', M.MT_NOTES.map(sh).join(' ')]] },
  td: { text: "Transportada una segunda mayor hacia arriba: cada nota una letra más aguda, la tonalidad ahora D mayor, con cada intervalo y ritmo sin cambios.", facts: s => { const a = M.mtransAt(s); return [['notes', M.MT_NOTES2.map(sh).join(' ')], ['intervals', M.MT_IVS.join(' ')], ['now', a.k >= 0 ? T.show((a.h ? M.MT_NOTES2 : M.MT_NOTES)[a.k]) : 'rest']]; } },
  ...Object.fromEntries([...M.TEXTURES, ...M.DEVICES].map(x => [x.key, { text: `${x.name}: ${x.sub}. En rojo, la melodía que suena ahora; en azul, las otras voces.`, facts: () => [['voices', `${x.voices.length}`], ['notes', `${x.roll.notes.length}`]] }])),
  ...Object.fromEntries(M.HEMIOLA.map(h => [h.key, { text: `${h.name}: ${h.sub}. Los bloques más altos están acentuados.`, facts: () => [['notes', `${h.cells.length}${h.cells2 ? ` against ${h.cells2.length}` : ''}`], ['span', "dos compases de 3/4"]] }])),
  ...Object.fromEntries(M.IRREG.map(g => [g.key, { text: `${g.name}: ${g.sub}. Arriba: los pulsos; abajo: sus divisiones.`, facts: () => [['beats', g.beats.map(b => +b.toFixed(2)).join(' + ') + ' eighths'], ['divisions', `${g.divs.length}`]] }])),
};
