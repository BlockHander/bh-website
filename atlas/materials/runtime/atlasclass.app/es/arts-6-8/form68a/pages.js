// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Sections, chords and dates come from model.js; every example plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Capítulo 8", title: "Estilos musicales y forma", sub: "cómo se construye una pieza y de dónde viene su estilo",
    body: `
      <p class="lede">La <b>forma</b> es el plan de una pieza de música: sus secciones y el orden en que van.</p>
      <p>Los músicos nombran las secciones con letras. La misma música lleva la misma letra; la música nueva lleva la siguiente letra. “Twinkle, Twinkle” tiene tres secciones:</p>
      ${tbl(['section', 'words'], M.TW_FORM.map(l => [l, M.TW_WORDS[l]]))}
      <p>Así que su forma es <b>${M.TW_FORM.join(' ')}</b>. El regreso de A al final hace que se sienta completa.</p>
      ${listen(M.tokens(M.TW_FORM), { bpm: 140, text: "A B A" })}
      <p>Escuchar la forma es escuchar la <b>repetición</b> (algo vuelve) y el <b>contraste</b> (algo nuevo). Este capítulo va de las formas cortas a canciones completas, y luego a los estilos de música a lo largo de la historia.</p>`,
    cam: cam('open', 52, { dy: 2.4 }), lit: 'twinkleForm', look: {}, scene: 'open',
    fig: "“Twinkle” como A B A",
  },
  {
    kicker: '8.1', title: "Forma binaria y ternaria", sub: "A B, y A B A",
    body: `
      <p class="lede">Las dos formas más sencillas tienen dos o tres secciones.</p>
      ${tbl(['form', 'letters', "qué ocurre"], M.FORMS.map(([n, ls, d]) => [n, ls.join(' '), d]))}
      <p>La forma <b>binaria</b> se siente como una pregunta y una respuesta. A menudo cada sección se repite: A A B B.</p>
      <p>La forma <b>ternaria</b> es como un sándwich: la B que contrasta queda entre dos rebanadas de A. Muchas canciones de cuna, minuetos y baladas pop son ternarias.</p>
      <p>Para distinguirlas, escucha el final: ¿vuelve la música del principio?</p>`,
    cam: cam('binary', 40, { dy: 3.2 }), lit: 'f_ternary', look: {}, scene: 'binary',
    fig: "Binaria y ternaria",
  },
  {
    kicker: '8.2', title: "Rondó, y tema y variaciones", sub: "un tema que vuelve, un tema que cambia",
    body: `
      <p class="lede">Dos formas más largas se construyen alrededor de un tema principal.</p>
      ${tbl(['form', 'letters', "qué ocurre"], M.LONG.map(([n, ls, d]) => [n, ls.join(' '), d]))}
      <p>En un <b>rondó</b>, A es el tema parecido a un coro al que siempre regresas; B y C son paseos por otros lados.</p>
      <p>En el <b>tema y variaciones</b>, se presenta el tema y luego se repite con cambios: ritmos nuevos, adornos, una tonalidad menor, un instrumento nuevo. Aun así puedes reconocer la melodía que está debajo. Mozart escribió doce variaciones sobre la melodía de “Twinkle, Twinkle” (K. 265, hacia 1781–82).</p>
      ${score({ clef: 'treble', time: '4/4', notes: `${M.TW.A.split(' | ').slice(0, 2).join(' | ')}`, play: true, bpm: 120, label: "El tema, primer verso" })}
      ${score({ clef: 'treble', time: '4/4', notes: `${M.VARIATION.split(' | ').slice(0, 2).join(' | ')}`, play: true, bpm: 120, label: "Una variación en corcheas (escrita para este libro)" })}`,
    cam: cam('rondo', 56, { dy: 3.2 }), lit: 'variations', look: {}, scene: 'rondo',
    fig: "Un rondó y un conjunto de variaciones",
  },
  {
    kicker: '8.3', title: "Estrofa y coro", sub: "la forma de la mayoría de las canciones populares",
    body: `
      <p class="lede">La mayoría de las canciones de pop, rock, country y hip-hop usan la <b>forma estrofa–coro</b>.</p>
      ${tbl(['section', "qué es"], Object.entries(M.KINDS).map(([, d]) => d.split(': ')))}
      <p>Un orden típico: ${M.SONG.map(s => s[0]).join(', ')}. El coro aparece ${M.choruses} veces, así que es la parte que todos recuerdan y cantan.</p>
      <p>Las estrofas comparten su música pero cuentan la historia con letra nueva. El puente da contraste, así que el último coro se siente fresco. En letras, esta canción es ${M.SONG.map(s => s[1] === 'V' ? 'A' : s[1] === 'C' ? 'B' : s[1] === 'B' ? 'C' : '').filter(Boolean).join(' ')}, sin contar la introducción ni el final.</p>`,
    cam: cam('song', 66, { dy: 2.6 }), lit: 'songForm', look: {}, scene: 'song',
    fig: "Una canción de estrofa y coro",
  },
  {
    kicker: '8.4', title: "El blues de 12 compases", sub: "un patrón de acordes detrás de miles de canciones",
    body: `
      <p class="lede">El <b>blues</b> nació de los cantos de trabajo y los espirituales afroestadounidenses en el sur de los Estados Unidos a finales de los años 1800 y principios de los 1900. Su forma más famosa es el <b>blues de 12 compases</b>: doce compases con solo tres acordes.</p>
      ${tbl(['line', 'bars', 'chords'], [0, 1, 2].map(r => [`${r + 1}`, `${r * 4 + 1}–${r * 4 + 4}`, M.BLUES.slice(r * 4, r * 4 + 4).join(' ')]))}
      <p>De ${M.BLUES.length} compases, el I ocupa ${M.bars('I')}, el IV ocupa ${M.bars('IV')} y el V ocupa ${M.bars('V')}. La letra también suele seguir las líneas: se canta una línea, se repite y luego se responde.</p>
      <p>El jazz, el rock and roll y el rhythm and blues nacieron de él; las primeras canciones de rock and roll usaban el patrón de 12 compases una y otra vez.</p>
      ${listen(M.bluesTokens(), { bpm: 160, text: "El blues de 12 compases en C" })}`,
    cam: cam('blues', 54, { dy: 4.6 }), lit: 'blues', look: {}, scene: 'blues',
    fig: "Doce compases, tres acordes",
  },
  {
    kicker: '8.5', title: "Estilos a través del tiempo", sub: "épocas y géneros",
    body: `
      <p class="lede">Un <b>estilo</b> o <b>género</b> es una familia de música que comparte rasgos: sus instrumentos, ritmos, formas y las personas para las que se hizo.</p>
      ${tbl(["época de la música clásica occidental", 'about', 'composers'], M.ERAS.map(([n, a, b, w]) => [n, `${a}–${b === 2000 ? 'today' : b}`, w]))}
      ${tbl(["estilo popular", "surgió", 'where'], M.GENRES.map(([n, y, p]) => [n, n === 'the blues' ? "finales de los 1800–principios de los 1900" : n === 'jazz' ? "principios de los 1900" : `${Math.floor(y / 10) * 10}s`, p]))}
      <p>Cada cultura también tiene sus propias tradiciones: las orquestas de gamelán con gongs en Indonesia, el mariachi en México, los tambores parlantes de África Occidental. Cuando te topes con música desconocida, pregunta: ¿quién la hizo, para qué ocasión, y qué instrumentos, ritmos y formas usa?</p>`,
    cam: cam('eras', 76, { dy: 2.2 }), lit: 'genres', look: {}, scene: 'eras',
    fig: "Épocas y géneros",
  },
];

export const PLATES = {
  twinkleForm: { text: "“Twinkle, Twinkle” en secciones.", facts: () => [['form', M.TW_FORM.join(' ')], ['sections', `${M.TW_FORM.length}`]] },
  ...Object.fromEntries(M.FORMS.map(([n, ls, d]) => [`f_${n}`, { text: `Forma ${n[0].toUpperCase() + n.slice(1)}: ${d}.`, facts: () => [['letters', ls.join(' ')]] }])),
  rondoForm: { text: "Forma rondó: el tema A vuelve entre secciones nuevas.", facts: () => [['letters', M.RONDO.join(' ')], ["veces que se escucha A", `${M.RONDO.filter(l => l === 'A').length}`]] },
  variations: { text: "Tema y variaciones: el tema, y luego versiones cambiadas de él.", facts: () => [['letters', M.VARS.join(' ')], ['variations', `${M.VARS.length - 1}`]] },
  songForm: { text: "Una canción de estrofa y coro, con sus secciones dibujadas tan largas como duran.", facts: s => { const [n, k] = M.SONG[M.songAt(s).k]; return [['now', n], ['is', M.KINDS[k].split(': ')[1]]]; } },
  blues: { text: "El blues de 12 compases: tres líneas de cuatro compases.", facts: s => { const k = M.barAt(s).k; return [['bar', `${k + 1} of ${M.BLUES.length}`], ['chord', M.BLUES[k]]]; } },
  eras: { text: "Las épocas de la música clásica occidental, con fechas redondeadas.", facts: () => M.ERAS.map(([n, a, b]) => [n, `${a}–${b === 2000 ? 'today' : b}`]) },
  genres: { text: "Cuatro estilos populares, hacia cuando surgió cada uno.", facts: () => M.GENRES.map(([n, , p]) => [n, p]) },
};
