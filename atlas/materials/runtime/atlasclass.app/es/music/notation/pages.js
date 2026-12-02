// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Notes, intervals and counts come from model.js (and ../theory.js); every score is drawn by ../score.js and plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';
import { tex } from '../engine/tex.js';

const { T } = M;
const deg = n => tex.inline(`\\hat{${n}}`);                          // scale degree: 1̂
const q = s => s.split(' ').map(n => n + 'q').join(' ');
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sh = n => T.show(n, false);
const SIG = k => { const n = T.count(k); return n ? `${Math.abs(n)} ${n > 0 ? 'sharp' : 'flat'}${Math.abs(n) > 1 ? 's' : ''}` : 'none'; };

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Fundamentos de la música I", sub: "altura, escalas mayores y tonalidades, ritmo, compás y expresión",
    body: `
      <p class="lede">La música es sonido organizado en dos dimensiones: la altura (qué tan agudo o grave) y el tiempo (cuándo y durante cuánto). La notación escribe ambas a la vez.</p>
      <p>La figura toca la escala de C mayor. Cada nota sube un grado en el pentagrama mientras su tecla baja en el teclado: más arriba en la página es más agudo, y más a la derecha es más tarde en el tiempo.</p>
      ${score({ clef: 'treble', time: '4/4', notes: `${q(M.C_SCALE.slice(0, 4).join(' '))} | ${q(M.C_SCALE.slice(4).join(' '))}`, under: M.C_SCALE.map(n => sh(n)), play: true, bpm: 100, label: "La escala de C mayor, de C4 a C5, en negras" })}
      <p>Este capítulo cubre los fundamentos sobre los que se apoya el resto del curso: leer la altura en el pentagrama, semitonos y tonos, escalas mayores y armaduras, figuras rítmicas, compás e indicaciones de compás, patrones rítmicos y los signos de expresión del tempo, la dinámica y la articulación.</p>
      <p>El examen AP es en buena parte auditivo: oyes música y identificas o escribes lo que oyes. Todos los ejemplos de este libro suenan. Pulsa <b>Reproducir</b> y abre un desglose en la figura para oírlo.</p>`,
    cam: { target: [ST.keys + 0.4, 2.4, 0], az: -6, el: 16, dist: 54 }, lit: 'cscale', look: {}, scene: 'keys',
    fig: "Sube por el pentagrama, sube por el teclado",
  },
  {
    kicker: '1.1', title: "La altura y el pentagrama", sub: "nombres de las notas, claves, el sistema de piano",
    body: `
      <p class="lede">Una altura es un sonido con una frecuencia concreta. En un pentagrama, su posición en las líneas y los espacios la indica, y la clave dice qué letra representa cada línea.</p>
      <p>Las alturas usan siete nombres de nota, <b>A B C D E F G</b>, y luego se repiten. La distancia de una altura a la siguiente con la misma letra es una <b>octava</b>; la más aguda tiene el doble de frecuencia (A4 es ${M.A4_HZ} Hz, A5 ${2 * M.A4_HZ} Hz).</p>
      <ul>
        <li><b>Clave de sol</b> (clave de G): su rizo rodea la segunda línea, G4. Líneas desde abajo: ${M.LINES.treble.map(sh).join(' ')}; espacios: ${M.SPACES.treble.map(sh).join(' ')}.</li>
        <li><b>Clave de fa</b> (clave de F): sus dos puntos rodean la cuarta línea, F3. Líneas: ${M.LINES.bass.map(sh).join(' ')}; espacios: ${M.SPACES.bass.map(sh).join(' ')}.</li>
      </ul>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: q(M.LINES.treble.join(' ')) }] }], under: M.LINES.treble.map(sh), play: true, label: "Las cinco líneas del pentagrama de clave de sol: E G B D F" })}
      ${score({ staves: [{ clef: 'bass', voices: [{ notes: q(M.LINES.bass.join(' ')) }] }], under: M.LINES.bass.map(sh), play: true, label: "Las cinco líneas del pentagrama de clave de fa: G B D F A" })}
      <p>Las notas fuera del pentagrama se apoyan en pequeñas <b>líneas adicionales</b>. El C central, C4, lleva una línea adicional debajo del pentagrama de clave de sol o una encima del de clave de fa: es la misma altura, la misma tecla. Los dos pentagramas unidos por una llave forman el <b>sistema de piano</b> (pentagrama doble).</p>
      <p>La figura recorre una nota hacia arriba por el pentagrama de clave de sol y hacia abajo por el de clave de fa. Su rótulo da su nombre en notación científica de alturas: la letra, la alteración si la hay y el número de octava, que sube en cada C (B3 queda justo debajo de C4).</p>`,
    cam: { target: [ST.clefs + 2.6, 0.6, 0], az: -4, el: 10, dist: 60 }, lit: 'walker', look: {}, scene: 'clefs',
    fig: "Una altura, dos claves",
  },
  {
    kicker: '1.1', title: "Alteraciones y las claves de do", sub: "sostenidos, bemoles, becuadros, enarmonías; claves de do en tercera y en cuarta",
    body: `
      <p class="lede">Una alteración sube o baja la altura de una nota: un <b>sostenido</b> (♯) la sube un semitono, un <b>bemol</b> (♭) la baja un semitono y un <b>becuadro</b> (♮) cancela cualquiera de los dos.</p>
      <p>La alteración se escribe a la <b>izquierda</b> de la cabeza de la nota, en la misma línea o espacio, aunque al nombrarla la decimos después de la letra (F♯, B♭). Vale para esa línea o espacio hasta la barra de compás.</p>
      ${score({ clef: 'treble', time: '4/4', notes: "F4q F#4q F#4q Fn4q | Bb4q B4q Bb4h", play: true, label: "F, F sostenido, F sostenido, F becuadro; B bemol, B becuadro, B bemol" })}
      <p>Los <b>equivalentes enarmónicos</b> son una misma altura escrita de dos maneras: C♯ y D♭, F♯ y G♭, E♯ y F. La grafía correcta depende del contexto (la tonalidad, la escala, el acorde).</p>
      <p>Las <b>claves de do</b> se centran en el C central. La <b>clave de do en tercera</b> (clave de alto) pone C4 en la línea central (música de viola); la <b>clave de do en cuarta</b> (clave de tenor) lo pone en la cuarta línea (partes agudas de violonchelo, fagot y trombón). En la figura, la redonda azul del pentagrama de clave de do en tercera es el C central, la misma altura que el C con línea adicional entre los pentagramas de clave de sol y de fa.</p>
      ${score({ clef: 'alto', notes: q(M.LINES.alto.join(' ')), under: M.LINES.alto.map(sh), play: true, timbre: 'strings', label: "Las cinco líneas del pentagrama de clave de do en tercera: F A C E G" })}
      <p>En el examen, las notas se nombran por su letra (y su alteración) y se colocan en la octava correcta: escribir una melodía una octava más aguda es otra altura.</p>`,
    cam: { target: [ST.clefs + 10.5, 3.2, 0], az: 4, el: 8, dist: 24 }, lit: 'alto', look: {}, scene: 'clefs',
    fig: "El C central, en tres claves",
  },
  {
    kicker: '1.2', title: "Figuras rítmicas", sub: "figuras y silencios, puntillos y ligaduras",
    body: `
      <p class="lede">La forma de una nota indica su duración. Cada figura vale la mitad de la anterior: una redonda dura lo mismo que dos blancas, cuatro negras, ocho corcheas o dieciséis semicorcheas.</p>
      ${tbl(['note', "relativo a una redonda", "pulsos en 4/4"], M.VALUES.map(v => [v.name, v.n === 1 ? '1' : `1/${v.n}`, `${v.beats}`]))}
      <p>Una redonda tiene la cabeza vacía; una blanca añade una plica; una negra rellena la cabeza; una corchea añade un corchete, y una semicorchea, dos. Los corchetes de notas vecinas se unen en <b>barras</b>. Cada figura tiene su <b>silencio</b> correspondiente, una pausa de la misma duración.</p>
      ${score({ clef: 'treble', time: '4/4', notes: "C5w | C5h C5h | C5q C5q C5q C5q | C5e C5e C5e C5e C5e C5e C5e C5e", play: true, bpm: 72, label: "Un compás de redondas, de blancas, de negras y de corcheas" })}
      <p>Dos maneras de alargar una nota:</p>
      <ul>
        <li>Un <b>puntillo</b> suma la mitad del valor de la nota: una blanca con puntillo vale 2 + 1 = ${M.dotted('h')} pulsos; una negra con puntillo vale ${M.dotted('q')}. Un <b>doble puntillo</b> suma la mitad y luego un cuarto: una blanca con doble puntillo vale ${M.doubleDotted('h')} pulsos.</li>
        <li>Una <b>ligadura de prolongación</b> une dos notas de la misma altura en un solo sonido tan largo como ambas, y puede cruzar una barra de compás, cosa que un puntillo no puede.</li>
      </ul>
      ${score({ clef: 'treble', time: '3/4', notes: "G4h. | G4q. A4e B4q | C5h_ C5e B4e | A4h. ", play: true, bpm: 88, label: "Una blanca con puntillo, una negra con puntillo y una corchea, y una ligadura" })}`,
    cam: { target: [ST.values - 1.0, 2.6, 0], az: -2, el: 6, dist: 50 }, lit: 'quarter', look: {}, scene: 'values',
    fig: "Una redonda, dividida",
  },
  {
    kicker: '1.3', title: "Semitonos y tonos", sub: "las distancias más pequeñas de la música occidental",
    body: `
      <p class="lede">Un <b>semitono</b> es la distancia más pequeña entre dos alturas: de cualquier tecla del teclado a la siguiente, negra o blanca. Un <b>tono</b> son dos semitonos.</p>
      <p>La mayoría de las teclas blancas vecinas tienen una negra en medio, así que están a un tono: C–D, F–G. Dos parejas no: <b>E–F</b> y <b>B–C</b> son semitonos, sin tecla negra en medio. Cada tecla negra está a un semitono de las blancas que tiene a ambos lados.</p>
      ${score({ clef: 'treble', notes: "E4h F4h | B4h C5h | C4h D4h | F#4h G#4h", play: true, under: ['half', '', 'half', '', 'whole', '', 'whole', ''], label: "Semitonos E–F y B–C; tonos C–D y F sostenido–G sostenido" })}
      <p>La figura muestra cada intervalo por turno: un arco rojo para el semitono, azul para el tono. Fíjate en que de E a F♯ hay un tono aunque use una tecla negra, porque dentro hay dos semitonos (E–F, F–F♯).</p>
      <p>Un semitono puede escribirse con dos letras (E–F, llamado <b>diatónico</b>) o con una letra y una alteración (F–F♯, <b>cromático</b>). Ambos suenan igual.</p>`,
    cam: { target: [ST.steps + 0.5, 1.8, 0], az: -4, el: 26, dist: 30 }, lit: 'step', look: {}, scene: 'steps',
    fig: "Semitono, tono",
  },
  {
    kicker: '1.4', title: "Escalas mayores", sub: "tono, tono, semitono, tono, tono, tono, semitono",
    body: `
      <p class="lede">Una escala mayor son ocho notas, desde una tónica hasta su octava, con cada letra usada una vez y con tonos en todas partes salvo entre la 3.ª y la 4.ª nota y entre la 7.ª y la 8.ª.</p>
      ${tex(M.PATTERN.join('\\;'))}
      <p>En C, el patrón cae solo en las teclas blancas. Empezando en cualquier otra nota, hacen falta sostenidos o bemoles para mantener los semitonos en su sitio. La figura construye D mayor: D–E es un tono, E–F♯ un tono (así que F debe subirse), F♯–G un semitono, luego G–A, A–B y B–C♯ son tonos (así que C debe subirse), y C♯–D es un semitono.</p>
      ${score({ clef: 'treble', notes: q(M.SCALE.join(' ')), under: M.PATTERN.map(w => w === 'H' ? 'half' : 'whole').concat(['']).map((w, i) => i ? M.PATTERN[i - 1] === 'H' ? 'H' : 'W' : ''), play: true, bpm: 120, label: "La escala de D mayor con sus tonos y semitonos" })}
      <p>Para escribir una escala mayor sobre cualquier tónica: escribe las siete letras en orden y añade sostenidos o bemoles hasta que cada intervalo encaje en el patrón. Cada letra aparece una vez, así que nunca mezclas un G♭ y un G en una misma escala.</p>`,
    cam: { target: [ST.scale + 2.2, 2.0, -0.6], az: -4, el: 22, dist: 46 }, lit: 'pattern', look: {}, scene: 'scale',
    fig: "D mayor, paso a paso",
  },
  {
    kicker: '1.4', title: "Grados de la escala", sub: "tónica, supertónica, mediante, subdominante, dominante, superdominante, sensible",
    body: `
      <p class="lede">Cada nota de una escala tiene un número y un nombre según su lugar por encima de la <b>tónica</b>, la altura central a la que vuelve la música.</p>
      ${tbl(['degree', 'name', "en D mayor"], T.DEGREES.map((d, i) => [deg(i + 1), d, sh(M.SCALE[i])]))}
      <p>Los nombres describen dónde está cada grado. La <b>dominante</b> (${deg(5)}) está una quinta por encima de la tónica, la <b>subdominante</b> (${deg(4)}) una quinta por debajo; la <b>mediante</b> (${deg(3)}) está a mitad de camino entre la tónica y la dominante, y la <b>superdominante</b> (${deg(6)}) a mitad de camino entre la tónica (hacia abajo) y la subdominante. La <b>sensible</b> (${deg(7)}) está un semitono por debajo de la tónica y tiende a subir hacia ella.</p>
      ${score({ clef: 'treble', notes: `${q(M.SCALE.slice(0, 7).join(' '))} D5h`, under: ['1', '2', '3', '4', '5', '6', '7', '1'], play: true, bpm: 100, label: "D mayor con los números de los grados" })}
      <p>Cuando ${deg(7)} está un tono por debajo de la tónica, como en el menor natural (próximo capítulo), se llama <b>subtónica</b>.</p>
      <p>Oye la tensión: toca la escala y detente en ${deg(7)}. La sensible suena inconclusa hasta que llega la tónica.</p>
      ${listen(`${q(M.SCALE.slice(0, 7).join(' '))} rh`, { bpm: 100, text: "Reproducir, deteniéndose en la sensible" })}`,
    cam: { target: [ST.scale + 2.2, 1.4, 0.2], az: 2, el: 26, dist: 40 }, lit: 'dscale', look: {}, scene: 'scale',
    fig: "Siete grados, una tónica",
  },
  {
    kicker: '1.5', title: "Tonalidades mayores y armaduras", sub: "el orden de los sostenidos y bemoles; el círculo de quintas",
    body: `
      <p class="lede">La música construida sobre una escala mayor está <b>en esa tonalidad</b>. En lugar de escribir cada sostenido o bemol cada vez, la partitura los indica una sola vez, al principio de cada pentagrama, como una <b>armadura</b>.</p>
      <p>Los sostenidos se añaden siempre en el orden <b>${T.SHARPS.join(' ')}</b>, y los bemoles en el inverso, <b>${T.FLATS.join(' ')}</b>. Una tonalidad con tres sostenidos tiene los tres primeros: F♯, C♯, G♯.</p>
      ${score({ clef: 'treble', key: 'E', notes: q(T.scale('E4').join(' ')), play: true, bpm: 120, label: "E mayor: cuatro sostenidos en la armadura, y su escala" })}
      <p>Cómo leer una armadura:</p>
      <ul>
        <li><b>Sostenidos</b>: la tonalidad mayor está un semitono por encima del último sostenido. Último sostenido G♯ → A mayor (${SIG('A')}).</li>
        <li><b>Bemoles</b>: la tonalidad mayor es el penúltimo bemol. Bemoles B♭ E♭ A♭ → E♭ mayor. Un bemol es F mayor.</li>
      </ul>
      <p>Las notas de la tonalidad son <b>diatónicas</b>; las notas ajenas a ella, que necesitan una alteración en la música, son <b>cromáticas</b>.</p>
      <p>El <b>círculo de quintas</b> ordena las tonalidades de modo que cada una en sentido horario está una quinta más arriba y tiene un sostenido más (o un bemol menos). Las tonalidades vecinas comparten todas las notas menos una; así de emparentadas están. En la parte inferior, F♯ y G♭ (seis sostenidos, seis bemoles) son enarmónicas: las mismas teclas del piano.</p>
      ${tbl(['sharps', ...[1, 2, 3, 4, 5, 6, 7].map(String)], [["tonalidad mayor", ...[1, 2, 3, 4, 5, 6, 7].map(n => sh(T.fromCount(n)))]])}
      ${tbl(['flats', ...[1, 2, 3, 4, 5, 6, 7].map(String)], [["tonalidad mayor", ...[1, 2, 3, 4, 5, 6, 7].map(n => sh(T.fromCount(-n)))]])}`,
    cam: { target: [ST.circle, 0.3, 0], az: 0, el: 4, dist: 48 }, lit: 'circle', look: {}, scene: 'circle',
    fig: "El círculo de quintas",
  },
  {
    kicker: '1.6', title: "División simple y compuesta del pulso", sub: "un pulso en dos, un pulso en tres",
    body: `
      <p class="lede">El <b>pulso</b> es la pulsación con la que marcas el ritmo con el pie. Las pulsaciones más rápidas lo dividen; las más lentas lo agrupan. Juntas forman el <b>compás</b>: tres velocidades de pulsación a la vez, la división, el pulso y el compás.</p>
      <ul>
        <li>Compás <b>simple</b>: cada pulso se divide en <b>dos</b>. En 2/4 el pulso es una negra, dividida en dos corcheas.</li>
        <li>Compás <b>compuesto</b>: cada pulso se divide en <b>tres</b>. En 6/8 el pulso es una negra con puntillo, dividida en tres corcheas.</li>
      </ul>
      <p>Las dos filas de la figura tienen el mismo pulso (rojo); solo cambian las divisiones (azul). Cuéntalas en voz alta: «uno-y, dos-y» frente a «uno-y-a, dos-y-a».</p>
      ${score({ clef: 'treble', time: '2/4', notes: "C5e C5e G4e G4e | C5q G4q", play: true, bpm: 72, label: "Binario simple: pulsos divididos en dos" })}
      ${score({ clef: 'treble', time: '6/8', notes: "C5e C5e C5e G4e G4e G4e | C5q. G4q.", play: true, bpm: 72, label: "Binario compuesto: pulsos divididos en tres" })}
      <p>En el examen oyes un fragmento y dices si su pulso se divide en dos o en tres. Escucha más allá del ritmo de la melodía, la división constante que hay debajo.</p>`,
    cam: { target: [ST.division, 0.6, 0], az: -2, el: 6, dist: 40 }, lit: 'compound', look: {}, scene: 'division',
    fig: "Dos por pulso, tres por pulso",
  },
  {
    kicker: '1.7', title: "Compás e indicaciones de compás", sub: "binario, ternario, cuaternario; qué significan los dos números",
    body: `
      <p class="lede">Los pulsos se agrupan en compases, y el primero de cada uno, el <b>tiempo fuerte</b>, es el más acentuado. Dos pulsos por compás es <b>binario</b>, tres es <b>ternario</b> y cuatro es <b>cuaternario</b>.</p>
      <p>Un compás tiene dos nombres: simple o compuesto (cómo se divide el pulso) y binario, ternario o cuaternario (cómo se agrupan los pulsos). 3/4 es simple ternario; 6/8 es compuesto binario.</p>
      <p>La <b>indicación de compás</b> codifica ambos:</p>
      <ul>
        <li>Número superior <b>2, 3 o 4</b>: compás simple, y cuenta los pulsos. El número inferior es la figura que recibe el pulso (4 una negra, 8 una corchea, 2 una blanca).</li>
        <li>Número superior <b>6, 9 o 12</b>: compás compuesto. Divide entre tres para obtener los pulsos (2, 3, 4). El número inferior es la <i>división</i>; el pulso son tres de ellas, una figura con puntillo.</li>
      </ul>
      ${tbl(["indicación de compás", 'meter', "pulsos por compás", "el pulso"], M.METERS.map(m => [m.ts, `${m.kind} ${m.type}`, `${m.beats}`, m.kind === 'compound' ? (m.d === 8 ? "negra con puntillo" : m.d === 4 ? "blanca con puntillo" : "corchea con puntillo") : (m.d === 4 ? 'quarter' : m.d === 8 ? 'eighth' : 'half')]))}
      <p><b>C</b> (compás de cuatro por cuatro) significa 4/4; el <b>compasillo partido</b> (alla breve), una C con una línea que la atraviesa, significa 2/2.</p>
      <p>En la figura, la altura del bloque indica la fuerza de cada pulso: el tiempo fuerte es el más fuerte y, en 4/4, el pulso 3 es algo más fuerte que el 2 y el 4.</p>
      ${score({ clef: 'treble', time: '3/4', notes: "C5q> G4q G4q | C5q> G4q G4q", play: true, bpm: 100, label: "Tres por cuatro: fuerte, débil, débil" })}`,
    cam: { target: [ST.meter - 0.6, 0.8, 0], az: -2, el: 8, dist: 38 }, lit: 'meter', look: {}, scene: 'meter',
    fig: "Pulsos fuertes y débiles",
  },
  {
    kicker: '1.8', title: "Patrones rítmicos", sub: "llenar un pulso; las barras que muestran el pulso; swing",
    body: `
      <p class="lede">Un pulso solo puede llenarse de unas pocas maneras. Apréndelas a la vista y al oído, y leer y escribir ritmo se vuelve reconocer patrones.</p>
      <p>En compás simple, con pulso de negra: una negra; dos corcheas; cuatro semicorcheas; una corchea y dos semicorcheas (o dos semicorcheas y una corchea); y el <b>ritmo con puntillo</b>, una corchea con puntillo y una semicorchea (larga, corta).</p>
      ${score({ clef: 'treble', time: '4/4', notes: "C5q C5e C5e C5s C5s C5s C5s C5e. C5s | C5e C5s C5s C5s C5s C5e C5s C5e. C5q", play: true, bpm: 72, label: "Patrones de pulso en compás simple" })}
      <p>En compás compuesto, con pulso de negra con puntillo: una negra con puntillo; negra y corchea; corchea y negra; tres corcheas; y una corchea con puntillo, una semicorchea y una corchea.</p>
      ${score({ clef: 'treble', time: '6/8', notes: "C5q. C5q C5e | C5e C5q C5e C5e C5e | C5e. C5s C5e C5q.", play: true, bpm: 66, label: "Patrones de pulso en compás compuesto" })}
      <p>Cuando escribas ritmo, une con barras y agrupa de modo que se vea cada pulso: une dentro de un pulso, no a través de él, y nunca por la mitad de un compás de 4/4 (pulsos 2 y 3).</p>
      <p>El <b>swing</b> es un estilo de interpretación que se aparta de la notación: dos corcheas escritas iguales se tocan larga-corta, con la segunda retrasada. En las filas inferiores de la figura, la pareja escrita es pareja y la pareja con swing se acerca a dos tercios y un tercio del pulso.</p>
      ${listen('C5e C5e C5e C5e C5e C5e C5e C5e', { bpm: 120, text: "Corcheas iguales" })} ${listen('C5q3 C5e3 C5q3 C5e3 C5q3 C5e3 C5q3 C5e3', { bpm: 120, text: "Corcheas con swing" })}`,
    cam: { target: [ST.patterns, 0.6, 0], az: -2, el: 6, dist: 40 }, lit: 'beats8', look: {}, scene: 'patterns',
    fig: "Maneras de llenar un pulso",
  },
  {
    kicker: '1.9', title: "Tempo", sub: "términos italianos, indicaciones de metrónomo, cambios de velocidad",
    body: `
      <p class="lede">El tempo es la velocidad del pulso. Se indica con una palabra, un número de metrónomo o ambos, normalmente al comienzo de una pieza o de una sección.</p>
      ${tbl(['speed', 'terms'], M.TEMPOS.map(t => [t.group, t.terms.map(x => `<i>${x}</i>`).join(', ')]))}
      <p>Una <b>indicación de metrónomo</b> nombra la figura del pulso y cuántos pulsos por minuto: «negra = 88» son 88 pulsos por minuto. La figura marca tres indicaciones durante los mismos ${M.RUN.tempo} segundos: ${M.TEMPO_SHOW.map(t => `${M.tempoBeats(t.bpm)} pulsos a ${t.bpm}`).join(', ')}.</p>
      <p>Cambios de tempo:</p>
      <ul>${M.CHANGES.map(([it, en]) => `<li><i>${it}</i>: ${en}</li>`).join('')}</ul>
      ${score({ clef: 'treble', time: '4/4', notes: "C5q D5q E5q F5q | G5h G5h", play: true, bpm: 52, label: "Una melodía a tempo lento" })}
      ${listen('C5q D5q E5q F5q G5h G5h', { bpm: 152, text: "Lo mismo en allegro" })}`,
    cam: { target: [ST.tempo - 1.2, 0.4, 0], az: -2, el: 6, dist: 40 }, lit: 'andante', look: {}, scene: 'tempo',
    fig: "Tres tempos, doce segundos",
  },
  {
    kicker: '1.10', title: "Dinámica y articulación", sub: "qué tan fuerte; cómo empieza y termina cada nota",
    body: `
      <p class="lede">La <b>dinámica</b> indica qué tan fuerte o suave suena la música, siempre en relación con lo que la rodea.</p>
      ${tbl(['mark', "Italiano", 'meaning'], M.DYNAMICS.map(([m, it, en]) => [`<b><i>${m}</i></b>`, `<i>${it}</i>`, en]))}
      <ul>
        <li>Cambio gradual: <i>crescendo</i> (más fuerte) y <i>decrescendo</i> o <i>diminuendo</i> (más suave), escritos con palabras, abreviaturas (<i>cresc.</i>, <i>dim.</i>) o reguladores (&lt; &gt;).</li>
        <li>Cambio repentino: <i>subito</i> («de repente»), como en <i>subito p</i>. La <b>dinámica escalonada</b> salta entre pasajes fuertes y suaves sin cambio gradual, como en gran parte de la música barroca.</li>
        <li>Un <b>acento dinámico</b> en una nota: <i>sf</i> o <i>sfz</i> (<i>sforzando</i>).</li>
      </ul>
      ${score({ clef: 'treble', time: '4/4', notes: "{pp} C5q D5q E5q F5q | {f} G5q A5q G5q F5q | {p} E5w", play: true, bpm: 96, label: "Una frase marcada pianissimo, luego forte, luego piano" })}
      <p>La <b>articulación</b> es cómo empieza una nota (su ataque) y cómo termina, y qué tan unidas están las notas vecinas: una <b>ligadura de expresión</b> o el <b>legato</b> las une con suavidad; un punto de <b>staccato</b> las hace cortas y separadas; una línea de <b>tenuto</b> mantiene cada una todo su valor; un <b>acento</b> (&gt;) y el más fuerte <b>marcato</b> (^) las atacan con más dureza. Un <b>trémolo</b> es una repetición rápida de una misma altura.</p>
      ${score({ clef: 'treble', time: '4/4', notes: "C5q' D5q' E5q' F5q' | G5q> F5q> E5q- D5q- | C5w", play: true, bpm: 100, label: "Negras en staccato, acentuadas y en tenuto" })}
      <p>En la figura, el ancho de cada bloque es cuánto suena la nota y su altura, con qué fuerza empieza.</p>`,
    cam: { target: [ST.dynamics, 1.0, 0], az: -2, el: 6, dist: 46 }, lit: 'dyn', look: {}, scene: 'dynamics',
    fig: "Fuerte, suave y cómo empiezan las notas",
  },
];

const f1 = x => x.toFixed(1);
export const PLATES = {
  keyboard: { text: "Cada tecla es una altura. Las teclas blancas son los siete nombres de nota; cada tecla negra está entre dos blancas separadas por un tono y se nombra con ambas (C♯ o D♭). El patrón de dos teclas negras y tres se repite cada octava.", facts: () => [["teclas por octava", "12 (7 blancas, 5 negras)"], ['shown', "de C3 a C6"]] },
  staff: { text: "Cinco líneas y cuatro espacios. Cada línea y cada espacio es un grado de la escala; la clave fija qué letra va en cada sitio.", facts: () => [['lines', '5'], ['spaces', '4'], ['clef', "clave de sol (clave de G)"]] },
  cscale: { text: "C mayor usa solo las teclas blancas. Sus semitonos caen donde las teclas blancas no tienen una negra en medio: E–F y B–C.", facts: s => { const a = M.openAt(s); return [['now', a.k >= 0 ? T.show(M.C_SCALE[a.k]) : 'rest'], ['frequency', a.k >= 0 ? `${f1(T.freq(M.C_SCALE[a.k]))} Hz` : '–']]; } },
  treble: { text: "La clave de sol o clave de G es una G estilizada cuyo rizo rodea la línea que nombra: G4, la G por encima del C central. Se usa para voces e instrumentos agudos (soprano, violín, flauta, la mano derecha del piano).", facts: () => [['names', "G4 (segunda línea)"], ['lines', M.LINES.treble.map(sh).join(' ')]] },
  bass: { text: "La clave de fa o clave de F es una F estilizada cuyos dos puntos rodean F3, la F por debajo del C central. Se usa para voces e instrumentos graves (bajo, violonchelo, tuba, la mano izquierda del piano).", facts: () => [['names', "F3 (cuarta línea)"], ['lines', M.LINES.bass.map(sh).join(' ')]] },
  alto: { text: "Una clave de do marca el C central donde se encuentran sus dos curvas. Como clave de do en tercera está en la línea central, la clave de la viola; movida a la cuarta línea es la clave de do en cuarta (clave de tenor).", facts: () => [["clave de do en tercera: línea central", 'C4'], ["clave de do en cuarta: cuarta línea", 'C4'], ["líneas de la clave de do en tercera", M.LINES.alto.map(sh).join(' ')]] },
  walker: { text: "Una altura, leída de tres maneras: su lugar en el pentagrama, su nombre en notación científica de alturas (letra, alteración, octava) y su frecuencia. El número de octava sube en cada C.", facts: s => { const a = M.walkAt(s); return [['note', T.show(a.n)], ['frequency', `${f1(M.hz(a.n))} Hz`], ['staff', T.parse(a.n).dia >= T.parse('C4').dia && a.k < 5 ? 'treble' : 'bass']]; } },
  kb11: { text: "La misma altura como tecla. El C central está cerca del medio del teclado de un piano; es C4.", facts: () => [["C central", `C4, ${f1(T.freq('C4'))} Hz`], ['A4', `${M.A4_HZ} Hz`]] },
  ...Object.fromEntries(M.VALUES.map(v => [v.d === 'w' ? 'whole' : v.d === 'h' ? 'half' : v.d === 'q' ? 'quarter' : v.d === 'e' ? 'eighth' : 'sixteenth',
    { text: `Una ${v.name} dura ${v.n === 1 ? "cuatro pulsos de negra" : `1/${v.n} de una redonda`}. Su silencio es una pausa de la misma duración.`, facts: () => [["en una redonda", `${v.n}`], ["pulsos (pulso de negra)", `${v.beats}`], ['dotted', `${v.beats * 1.5} beats`]] }])),
  kb13: { text: "Doce semitonos forman una octava. Entre E y F, y entre B y C, no hay tecla negra: esas teclas blancas están a un semitono.", facts: () => [["semitonos por octava", '12'], ["semitonos entre teclas blancas", "E–F, B–C"]] },
  step: { text: "Un semitono: de una tecla a la siguiente. Un tono: dos semitonos, saltando una tecla.", facts: s => { const p = M.STEPS[M.stepAt(s).k]; return [['from', T.show(p.a)], ['to', T.show(p.b)], ["semitonos", `${M.semis(p.a, p.b)}`], ['so', `un paso de ${p.kind}`]]; } },
  kb14: { text: "D mayor necesita dos teclas negras, F♯ y C♯, para mantener sus semitonos entre los grados 3–4 y 7–8.", facts: () => [['sharps', "F♯, C♯"]] },
  dscale: { text: "D mayor: cada letra una vez, de D a D, con el patrón mayor de intervalos. Sus dos sostenidos son su armadura.", facts: s => { const a = M.scaleAt(s); return [['note', T.show(M.SCALE[a.k])], ['degree', `${a.k % 7 + 1} (${T.DEGREES[a.k % 7]})`]]; } },
  pattern: { text: "Los intervalos de la escala mayor: T T S T T T S. Semitonos entre el 3 y el 4, y entre el 7 y el 8.", facts: () => [['pattern', M.PATTERN.join(' ')], ["semitonos", `${M.PATTERN.filter(x => x === 'H').length}`], ["tonos enteros", `${M.PATTERN.filter(x => x === 'W').length}`]] },
  circle: { text: "En sentido horario, cada tonalidad está una quinta justa por encima de la anterior y gana un sostenido; en sentido antihorario, una quinta por debajo, y gana un bemol. Las vecinas difieren en una alteración.", facts: s => { const k = M.CIRCLE[M.circleAt(s).k]; return [['key', T.keyName(k)], ['signature', SIG(k)], ["una quinta hacia arriba", T.keyName(M.CIRCLE[(M.CIRCLE.indexOf(k) + 1) % 12])]]; } },
  sig: { text: "Una armadura enumera sus sostenidos en el orden F C G D A E B, o sus bemoles en el orden B E A D G C F, en las líneas y los espacios que les corresponden en la clave.", facts: s => { const k = M.CIRCLE[M.circleAt(s).k]; return [['key', T.keyName(k)], ['accidentals', T.signature(k).map(a => sh(a + '4')).join(' ') || 'none']]; } },
  simple: { text: "Compás simple: el pulso se divide en dos partes iguales. 2/4, 3/4, 4/4.", facts: () => [['example', '2/4'], ['beat', 'quarter'], ['division', "dos corcheas"]] },
  compound: { text: "Compás compuesto: el pulso se divide en tres. El pulso es una figura con puntillo. 6/8, 9/8, 12/8.", facts: () => [['example', '6/8'], ['beat', "negra con puntillo"], ['division', "tres corcheas"]] },
  meter: { text: "Compás: división, pulso y compás latiendo juntos. El tiempo fuerte es el más acentuado.", facts: s => { const m = M.meterAt(s).m; return [["indicación de compás", m.ts], ['meter', `${m.kind} ${m.type}`], ['beats', `${m.beats}`]]; } },
  beats8: { text: "Cuatro maneras habituales de llenar un pulso de negra. Cada una suma un pulso.", facts: () => M.PATTERNS.simple.slice(0, 4).map(p => [p.map(v => (v.endsWith('.') ? 'dotted ' : '') + M.VALUES.find(x => x.d === v[0]).name).join(' + '), `${M.patternLen(p)} beat`]) },
  swing: { text: "Swing: corcheas escritas iguales, tocadas larga-corta. La proporción exacta depende del estilo y del tempo.", facts: () => [['written', "½ + ½ del pulso"], ["con swing (aprox.)", "⅔ + ⅓ del pulso"]] },
  ...Object.fromEntries(M.TEMPO_SHOW.map(t => [t.it, { text: `${t.it[0].toUpperCase() + t.it.slice(1)} con negra = ${t.bpm}: ${t.bpm} pulsos por minuto, uno cada ${(60 / t.bpm).toFixed(2)} segundos.`, facts: () => [["latidos por minuto", `${t.bpm}`], [`pulsos en ${M.RUN.tempo} s`, `${M.tempoBeats(t.bpm)}`]] }])),
  dyn: { text: "El volumen a lo largo del tiempo: pianissimo, un crescendo hasta fortissimo, un piano repentino (subito) y un diminuendo de vuelta a pianissimo. Las alturas son relativas, no decibelios.", facts: s => [['now', M.dynWord(M.U(s, 'dynamics'))]] },
  artic: { text: "La articulación da forma a cada nota: el legato las conecta, el tenuto mantiene su duración completa, el staccato las acorta, el acento y el marcato las atacan con más fuerza.", facts: () => M.ARTIC.map(a => [a.name, a.len >= 0.95 ? "duración completa" : a.len < 0.5 ? 'short' : "ligeramente separadas"]) },
};
