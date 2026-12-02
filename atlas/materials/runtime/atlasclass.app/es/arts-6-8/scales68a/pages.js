// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Notes, steps and counts come from model.js (and ../theory.js); every score plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';

const { T, sh } = M;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 14 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const q = ns => ns.map(n => n + 'q').join(' ');
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const L = ns => ns.map(sh).join(' ');
const sc = (ns, label) => score({ clef: 'treble', notes: `${q(ns.slice(0, 4))} | ${q(ns.slice(4))}`, under: ns.map(sh), play: true, bpm: 110, label });

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Escalas, intervalos y acordes", sub: "los bloques con que se construyen la melodía y la armonía",
    body: `
      <p class="lede">Una <b>escala</b> es un conjunto de notas que suben en orden, una octava desde una nota inicial hasta la misma letra más arriba. La mayoría de las melodías se construyen con una.</p>
      <p>Los pasos entre las notas son de dos tamaños. Un <b>semitono</b> (H) va de una tecla a la siguiente; un <b>tono</b> (W) salta una tecla. La <b>escala mayor</b> siempre usa el mismo patrón:</p>
      <p class="lede">${M.MAJOR.join(' ')}</p>
      ${sc(M.C_MAJ, "La escala de C mayor")}
      <p>Si empieza en C, ese patrón usa solo teclas blancas. Los semitonos caen donde no hay tecla negra de por medio: ${sh(M.C_MAJ[2])}–${sh(M.C_MAJ[3])} y ${sh(M.C_MAJ[6])}–${sh(M.C_MAJ[7])}.</p>`,
    cam: cam('scale', 52, { dy: 2.6 }), lit: 'scale', look: {}, scene: 'scale',
    fig: "La escala de C mayor, paso a paso",
  },
  {
    kicker: '6.1', title: "Escalas mayores en otras tonalidades", sub: "el mismo patrón, una nota inicial nueva",
    body: `
      <p class="lede">Empieza el patrón mayor en cualquier nota y sigue sonando “mayor”, solo que más agudo o más grave. Pero quizá necesite teclas negras.</p>
      <p>Desde G, el patrón ${M.MAJOR.join(' ')} da ${L(M.G_MAJ)}. La 7.ª nota tiene que ser <b>${sh(M.black(M.G_MAJ)[0])}</b>, no F, para mantener un tono antes de ella y un semitono después.</p>
      ${sc(M.G_MAJ, "La escala de G mayor")}
      <p>Por eso la tonalidad de G mayor tiene un sostenido en su armadura. D mayor necesita dos: ${M.black(M.D_MAJ).map(sh).join(' and ')}.</p>
      <p>Sea cual sea la tonalidad, la primera nota, la <b>tónica</b>, se siente como el hogar: una melodía que termina en ella suena terminada.</p>`,
    cam: cam('gmaj', 52, { dy: 2.6 }), lit: 'gmaj', look: {}, scene: 'gmaj',
    fig: "G mayor necesita F♯",
  },
  {
    kicker: '6.2', title: "Escalas menores", sub: "un patrón distinto, un sonido más oscuro",
    body: `
      <p class="lede">La <b>escala menor natural</b> usa un patrón de pasos distinto:</p>
      <p class="lede">${M.MINOR.join(' ')}</p>
      ${sc(M.A_MIN, "La escala de A menor natural")}
      <p>Su tercera nota está un semitono más abajo que en la mayor, y eso le da su sonido a la menor. Muchos oyentes sienten lo mayor como brillante y lo menor como más oscuro o triste, aunque la música en cualquiera de las dos puede ser alegre o triste.</p>
      <p>A menor usa las mismas notas que C mayor, solo que empieza desde ${sh(M.A_MIN[0])}. Las tonalidades que comparten una armadura así se llaman tonalidades <b>relativas</b>: A menor es la relativa menor de C mayor.</p>`,
    cam: cam('minor', 52, { dy: 2.6 }), lit: 'minor', look: {}, scene: 'minor',
    fig: "A menor natural",
  },
  {
    kicker: '6.3', title: "Intervalos", sub: "la distancia entre dos notas",
    body: `
      <p class="lede">Un <b>intervalo</b> es la distancia entre dos notas. Para nombrarlo, cuenta los nombres de las letras desde la nota de abajo hasta la de arriba, incluyendo ambas.</p>
      ${tbl(["de C hacia arriba hasta", "letras contadas", 'interval', "semitonos"], M.IVL_TO.map(n => { const i = M.ivlOf(M.IVL_FROM, n); return [sh(n), `${i.size}`, M.NUMBER[i.size], `${i.semis}`]; }))}
      <p>De C hacia arriba hasta E se cubren C, D, E: tres letras, así que es una 3.ª. Dos notas tocadas juntas forman un intervalo <b>armónico</b>; una después de la otra, un intervalo <b>melódico</b>.</p>
      <p>Los semitonos distinguen intervalos del mismo número: una <b>3.ª mayor</b> abarca ${M.M3} semitonos, una <b>3.ª menor</b> ${M.m3}.</p>
      ${listen(M.IVL_TO.map(n => `[${M.IVL_FROM} ${n}]h`).join(' '), { bpm: 70, text: "Todos los intervalos hacia arriba desde C" })}`,
    cam: cam('ivl', 44, { dy: 2.6 }), lit: 'top', look: {}, scene: 'ivl',
    fig: "Intervalos hacia arriba desde C",
  },
  {
    kicker: '6.4', title: "Tríadas", sub: "tres notas apiladas en terceras",
    body: `
      <p class="lede">Un <b>acorde</b> son tres o más notas que suenan juntas. El acorde básico es la <b>tríada</b>: una <b>fundamental</b>, la nota una 3.ª arriba y la nota una 5.ª arriba.</p>
      <p>En el pentagrama, una tríada en su posición básica parece un muñeco de nieve: tres notas en tres líneas seguidas, o en tres espacios.</p>
      ${tbl(['triad', 'notes', "terceras, en semitonos"], M.TRIADS.map(t => [M.triadName(t), L(t.notes), M.thirds(t).join(' + ')]))}
      <p>Una tríada <b>mayor</b> apila una 3.ª mayor debajo de una 3.ª menor (${M.M3} + ${M.m3}). Una tríada <b>menor</b> es al revés (${M.m3} + ${M.M3}).</p>
      ${listen(M.TRIADS.map(t => `[${t.notes.join(' ')}]h`).join(' '), { bpm: 80, text: "Tríadas mayores y menores" })}`,
    cam: cam('triad', 44, { dy: 2.6 }), lit: 'triads', look: {}, scene: 'triad',
    fig: "Tríadas mayores y menores",
  },
  {
    kicker: '6.5', title: "Los acordes principales", sub: "I, IV y V",
    body: `
      <p class="lede">Construye una tríada sobre cada nota de una escala y obtienes los acordes de la tonalidad, nombrados con números romanos según su lugar en la escala.</p>
      <p>Tres de ellos hacen casi todo el trabajo. En C mayor son:</p>
      ${tbl(['chord', "construido sobre", 'notes'], M.PRIMARY.map(c => [c.num, `la ${M.NUMBER[c.d] ?? '1st'} nota, ${sh(c.notes[0])}`, L(c.notes)]))}
      <p>Juntos, los tres contienen todas las notas de la escala (${M.covered.map(n => T.show(n + '4', false)).join(' ')}), así que pueden armonizar casi cualquier melodía sencilla de la tonalidad. Incontables canciones folclóricas, de rock y de country usan solo I, IV y V.</p>
      ${listen(M.PROG.map(i => `[${M.PRIMARY[i].notes.join(' ')}]h`).join(' '), { bpm: 80, text: "I – IV – V – I" })}`,
    cam: cam('prim', 40, { dy: 3.6, el: 10 }), lit: 'primary', look: {}, scene: 'prim',
    fig: "I, IV y V en C mayor",
  },
];

const staffP = { text: "Un pentagrama de clave de sol.", facts: () => [['lines', '5']] };
const kbP = { text: "Un teclado: cada tecla está a un semitono de la siguiente.", facts: () => [["semitonos en una octava", '12']] };
export const PLATES = {
  ...Object.fromEntries(['scale', 'gmaj', 'minor', 'ivl', 'triad'].flatMap(k => [[`staff_${k}`, staffP], [`kb_${k}`, kbP]])), kb_prim: kbP,
  scale: { text: "La escala de C mayor.", facts: () => [['notes', L(M.C_MAJ)], ['steps', M.MAJOR.join(' ')]] },
  gmaj: { text: "La escala de G mayor.", facts: () => [['notes', L(M.G_MAJ)], ["teclas negras", M.black(M.G_MAJ).map(sh).join(', ')]] },
  minor: { text: "La escala de A menor natural.", facts: () => [['notes', L(M.A_MIN)], ['steps', M.MINOR.join(' ')]] },
  bottom: { text: "La nota de abajo de todos los intervalos de aquí: C.", facts: () => [['note', T.show(M.IVL_FROM)]] },
  top: { text: "La nota de arriba, un paso más alta cada vez.", facts: s => { const n = M.IVL_TO[M.ivlAt(s).k], i = M.ivlOf(M.IVL_FROM, n); return [["nota de arriba", sh(n)], ['interval', M.NUMBER[i.size]], ["semitonos", `${i.semis}`]]; } },
  triads: { text: "Una tríada: fundamental, tercera y quinta.", facts: s => { const t = M.TRIADS[M.triadAt(s).k]; return [['chord', M.triadName(t)], ['notes', L(t.notes)], ['thirds', M.thirds(t).join(' + ')]]; } },
  primary: { text: "Los tres acordes principales de C mayor.", facts: () => M.PRIMARY.map(c => [c.num, L(c.notes)]) },
};
