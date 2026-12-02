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
    kicker: "Capítulo 6", title: "Escalas, intervalos e acordes", sub: "os blocos de construção da melodia e da harmonia",
    body: `
      <p class="lede">Uma <b>escala</b> é um conjunto de notas que sobem em ordem, uma oitava, de uma nota inicial até a mesma letra acima. A maioria das melodias é construída a partir de uma.</p>
      <p>Os passos entre as notas têm dois tamanhos. Um <b>semitom</b> (H, de “half step”) vai de uma tecla à seguinte; um <b>tom</b> (W, de “whole step”) pula uma tecla. A <b>escala maior</b> usa sempre o mesmo padrão:</p>
      <p class="lede">${M.MAJOR.join(' ')}</p>
      ${sc(M.C_MAJ, "A escala de C maior")}
      <p>Começando em C, esse padrão usa só teclas brancas. Os semitons caem onde não há tecla preta entre as notas: ${sh(M.C_MAJ[2])}–${sh(M.C_MAJ[3])} e ${sh(M.C_MAJ[6])}–${sh(M.C_MAJ[7])}.</p>`,
    cam: cam('scale', 52, { dy: 2.6 }), lit: 'scale', look: {}, scene: 'scale',
    fig: "A escala de C maior, passo a passo",
  },
  {
    kicker: '6.1', title: "Escalas maiores em outras tonalidades", sub: "o mesmo padrão, uma nota inicial nova",
    body: `
      <p class="lede">Comece o padrão maior em qualquer nota e ele ainda soa “maior”, só mais agudo ou mais grave. Mas pode precisar de teclas pretas.</p>
      <p>A partir de G, o padrão ${M.MAJOR.join(' ')} dá ${L(M.G_MAJ)}. A 7ª nota tem de ser <b>${sh(M.black(M.G_MAJ)[0])}</b>, e não F, para manter um tom antes dela e um semitom depois.</p>
      ${sc(M.G_MAJ, "A escala de G maior")}
      <p>É por isso que a tonalidade de G maior tem um sustenido na armadura de clave. D maior precisa de dois: ${M.black(M.D_MAJ).map(sh).join(' and ')}.</p>
      <p>Seja qual for a tonalidade, a primeira nota, a <b>tônica</b>, soa como a casa: uma melodia que termina nela parece acabada.</p>`,
    cam: cam('gmaj', 52, { dy: 2.6 }), lit: 'gmaj', look: {}, scene: 'gmaj',
    fig: "G maior precisa de F♯",
  },
  {
    kicker: '6.2', title: "Escalas menores", sub: "um padrão diferente, um som mais escuro",
    body: `
      <p class="lede">A <b>escala menor natural</b> usa um padrão de passos diferente:</p>
      <p class="lede">${M.MINOR.join(' ')}</p>
      ${sc(M.A_MIN, "A escala de A menor natural")}
      <p>Sua terceira nota fica um semitom abaixo da do modo maior, e é isso que dá ao modo menor o seu som. Muitos ouvintes escutam o maior como brilhante e o menor como mais escuro ou mais triste, embora a música de qualquer um dos dois possa ser alegre ou triste.</p>
      <p>A menor usa as mesmas notas de C maior, só que começando em ${sh(M.A_MIN[0])}. Tonalidades que compartilham uma armadura de clave assim se chamam <b>relativas</b>: A menor é a relativa menor de C maior.</p>`,
    cam: cam('minor', 52, { dy: 2.6 }), lit: 'minor', look: {}, scene: 'minor',
    fig: "A menor natural",
  },
  {
    kicker: '6.3', title: "Intervalos", sub: "a distância entre duas notas",
    body: `
      <p class="lede">Um <b>intervalo</b> é a distância entre duas notas. Para nomeá-lo, conte os nomes das letras da nota de baixo até a de cima, contando as duas.</p>
      ${tbl(["de C até", "letras contadas", 'interval', "semitons"], M.IVL_TO.map(n => { const i = M.ivlOf(M.IVL_FROM, n); return [sh(n), `${i.size}`, M.NUMBER[i.size], `${i.semis}`]; }))}
      <p>De C até E passam C, D, E: três letras, então é uma 3ª. Duas notas tocadas juntas formam um intervalo <b>harmônico</b>; uma depois da outra, um intervalo <b>melódico</b>.</p>
      <p>Os semitons distinguem intervalos de mesmo número: uma <b>3ª maior</b> tem ${M.M3} semitons, uma <b>3ª menor</b> tem ${M.m3}.</p>
      ${listen(M.IVL_TO.map(n => `[${M.IVL_FROM} ${n}]h`).join(' '), { bpm: 70, text: "Todos os intervalos subindo a partir de C" })}`,
    cam: cam('ivl', 44, { dy: 2.6 }), lit: 'top', look: {}, scene: 'ivl',
    fig: "Intervalos subindo a partir de C",
  },
  {
    kicker: '6.4', title: "Tríades", sub: "três notas empilhadas em terças",
    body: `
      <p class="lede">Um <b>acorde</b> é formado por três ou mais notas soando juntas. O acorde básico é a <b>tríade</b>: uma <b>fundamental</b>, a nota uma 3ª acima dela e a nota uma 5ª acima dela.</p>
      <p>Na pauta, uma tríade na posição fundamental parece um boneco de neve: três notas em três linhas seguidas, ou em três espaços.</p>
      ${tbl(['triad', 'notes', "terças, em semitons"], M.TRIADS.map(t => [M.triadName(t), L(t.notes), M.thirds(t).join(' + ')]))}
      <p>Uma tríade <b>maior</b> empilha uma 3ª maior sob uma 3ª menor (${M.M3} + ${M.m3}). Uma tríade <b>menor</b> é o contrário (${M.m3} + ${M.M3}).</p>
      ${listen(M.TRIADS.map(t => `[${t.notes.join(' ')}]h`).join(' '), { bpm: 80, text: "Tríades maiores e menores" })}`,
    cam: cam('triad', 44, { dy: 2.6 }), lit: 'triads', look: {}, scene: 'triad',
    fig: "Tríades maiores e menores",
  },
  {
    kicker: '6.5', title: "Os acordes principais", sub: "I, IV e V",
    body: `
      <p class="lede">Construa uma tríade sobre cada nota de uma escala e você obtém os acordes da tonalidade, nomeados com algarismos romanos pelo seu lugar na escala.</p>
      <p>Três deles fazem a maior parte do trabalho. Em C maior, são:</p>
      ${tbl(['chord', "construído sobre", 'notes'], M.PRIMARY.map(c => [c.num, `a nota ${M.NUMBER[c.d] ?? '1st'}, ${sh(c.notes[0])}`, L(c.notes)]))}
      <p>Juntos, os três contêm todas as notas da escala (${M.covered.map(n => T.show(n + '4', false)).join(' ')}), então podem harmonizar quase qualquer melodia simples da tonalidade. Incontáveis canções folk, de rock e de música country usam só I, IV e V.</p>
      ${listen(M.PROG.map(i => `[${M.PRIMARY[i].notes.join(' ')}]h`).join(' '), { bpm: 80, text: "I – IV – V – I" })}`,
    cam: cam('prim', 40, { dy: 3.6, el: 10 }), lit: 'primary', look: {}, scene: 'prim',
    fig: "I, IV e V em C maior",
  },
];

const staffP = { text: "Uma pauta de clave de sol.", facts: () => [['lines', '5']] };
const kbP = { text: "Um teclado: cada tecla fica a um semitom da próxima.", facts: () => [["semitons em uma oitava", '12']] };
export const PLATES = {
  ...Object.fromEntries(['scale', 'gmaj', 'minor', 'ivl', 'triad'].flatMap(k => [[`staff_${k}`, staffP], [`kb_${k}`, kbP]])), kb_prim: kbP,
  scale: { text: "A escala de C maior.", facts: () => [['notes', L(M.C_MAJ)], ['steps', M.MAJOR.join(' ')]] },
  gmaj: { text: "A escala de G maior.", facts: () => [['notes', L(M.G_MAJ)], ["teclas pretas", M.black(M.G_MAJ).map(sh).join(', ')]] },
  minor: { text: "A escala de A menor natural.", facts: () => [['notes', L(M.A_MIN)], ['steps', M.MINOR.join(' ')]] },
  bottom: { text: "A nota de baixo de todos os intervalos aqui: C.", facts: () => [['note', T.show(M.IVL_FROM)]] },
  top: { text: "A nota de cima, um passo mais alta a cada vez.", facts: s => { const n = M.IVL_TO[M.ivlAt(s).k], i = M.ivlOf(M.IVL_FROM, n); return [["nota de cima", sh(n)], ['interval', M.NUMBER[i.size]], ["semitons", `${i.semis}`]]; } },
  triads: { text: "Uma tríade: fundamental, terça e quinta.", facts: s => { const t = M.TRIADS[M.triadAt(s).k]; return [['chord', M.triadName(t)], ['notes', L(t.notes)], ['thirds', M.thirds(t).join(' + ')]]; } },
  primary: { text: "Os três acordes principais de C maior.", facts: () => M.PRIMARY.map(c => [c.num, L(c.notes)]) },
};
