// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every tune and note comes from model.js; every example plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';

const { T } = M;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const sh = n => T.show(n, false);
// a tune as score tokens, with a bar line every 4 beats
const bars = tn => tn.map(o => o.n + o.d + ((o.t + o.len) % 4 === 0 && o.t + o.len < 16 ? ' |' : '')).join(' ');
const q = ns => ns.map(n => n + 'q').join(' ');

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Altura e melodia", sub: "agudo e grave, subir e descer, passo e salto",
    body: `
      <p class="lede">Todo som musical tem uma <b>altura</b>: o quanto ele é agudo ou grave.</p>
      <p>Uma <b>melodia</b> é uma linha de alturas, uma depois da outra: a parte de uma canção que você canta ou cantarola.</p>
      <p>A figura desenha “Twinkle, Twinkle, Little Star” como pontos. Pontos mais altos são notas mais agudas. A linha vermelha os liga.</p>
      ${score({ clef: 'treble', time: '4/4', notes: bars(M.TWINKLE), under: M.TWINKLE_WORDS, play: true, bpm: 100, label: "Twinkle, Twinkle, Little Star: C C G G A A G, F F E E D D C" })}`,
    cam: cam('open', 32, { dy: -0.2, el: 8 }), lit: 'tuneLine', look: {}, scene: 'open',
    fig: "Uma melodia, em pontos",
  },
  {
    kicker: "6.1 · Educação Infantil ao 1º ano", title: "Agudo e grave", sub: 'pitch',
    body: `
      <p class="lede">A <b>altura</b> é o quanto um som é agudo ou grave.</p>
      <p>O piado de um passarinho é agudo. O estrondo de um tambor grande é grave.</p>
      <p>Em um xilofone, as lâminas <b>curtas</b> soam <b>agudas</b> e as lâminas <b>longas</b> soam <b>graves</b>. Aqui estão ${M.BARS.length} lâminas, de ${sh(M.BARS[0])} até o próximo ${sh(M.BARS.at(-1))}.</p>
      ${listen(q(M.STRIKES), { bpm: 120, text: "Subindo pelas lâminas e descendo de volta" })}
      <p>Os instrumentos grandes costumam soar mais grave que os pequenos: uma tuba mais grave que um trompete, um violoncelo mais grave que um violino.</p>`,
    cam: cam('high', 30, { dy: 0.2, el: 10 }), lit: 'xylo', look: {}, scene: 'high',
    fig: "Lâminas mais curtas, sons mais agudos",
  },
  {
    kicker: "6.2 · 1º ao 2º ano", title: "A melodia se move", sub: "para cima, para baixo ou igual",
    body: `
      <p class="lede">De uma nota para a seguinte, a melodia <b>sobe</b>, <b>desce</b> ou fica <b>igual</b>.</p>
      <p>Cante “Mary Had a Little Lamb.” Ela começa descendo: ${M.MARY.slice(0, 3).map(o => sh(o.n)).join(', ')}. Depois sobe de novo. Depois repete uma nota: ${M.MARY.slice(4, 7).map(o => sh(o.n)).join(', ')}.</p>
      ${score({ clef: 'treble', time: '4/4', notes: bars(M.MARY), under: M.MARY_WORDS, play: true, bpm: 100, label: "Mary Had a Little Lamb: E D C D E E E, D D D, E G G" })}
      <p>O desenho que as notas fazem, subindo e descendo, é o <b>contorno</b> da melodia. A linha vermelha o desenha.</p>
      <p>Você pode mostrar o contorno com a mão: lá em cima para as notas agudas, lá embaixo para as graves.</p>`,
    cam: cam('contour', 34, { dy: 0.2 }), lit: 'contour', look: {}, scene: 'contour',
    fig: "O contorno de uma melodia",
  },
  {
    kicker: "6.3 · 2º ao 3º ano", title: "A pauta", sub: "cinco linhas, quatro espaços",
    body: `
      <p class="lede">A música é escrita em uma <b>pauta</b>: ${M.LINES.length} linhas e ${M.SPACES.length} espaços.</p>
      <p>Uma nota pode ficar <b>sobre uma linha</b> (a linha passa por ela) ou <b>em um espaço</b> (entre duas linhas). Quanto mais alta na pauta, mais aguda a altura.</p>
      <p>A <b>clave de sol</b> no começo nos diz os nomes. De baixo para cima:</p>
      <ul class="rules">
        <li>Linhas: <b>${M.LINES.map(sh).join(' ')}</b>, “Every Good Boy Does Fine.”</li>
        <li>Espaços: <b>${M.SPACES.map(sh).join(' ')}</b>, que formam a palavra FACE.</li>
      </ul>
      ${score({ clef: 'treble', notes: q(M.LINES) + ' | ' + q(M.SPACES), under: M.WALK.map(sh), play: true, bpm: 90, label: "As notas das linhas E G B D F, depois as notas dos espaços F A C E" })}
      <p>A música usa sete letras, de A a G, e depois recomeça.</p>`,
    cam: cam('staff', 30, { dy: 0.2 }), lit: 'walker', look: {}, scene: 'staff',
    fig: "Linhas e espaços",
  },
  {
    kicker: "6.4 · 2º ao 4º ano", title: "Passos, pulos e saltos", sub: "o quanto uma melodia se move",
    body: `
      <p class="lede">Uma melodia pode se mover pouco ou muito.</p>
      <ul class="rules">
        <li>Um <b>passo</b> vai para a nota seguinte: de uma linha para um espaço, ou de um espaço para uma linha. ${sh(M.MOVES[0][1])} para ${sh(M.MOVES[0][2])} é um passo.</li>
        <li>Um <b>pulo</b> passa por cima de uma nota: de linha para linha, ou de espaço para espaço. ${sh(M.MOVES[1][1])} para ${sh(M.MOVES[1][2])} é um pulo.</li>
        <li>Um <b>salto</b> vai mais longe. ${sh(M.MOVES[2][1])} subindo até ${sh(M.MOVES[2][2])} é um salto.</li>
      </ul>
      ${score({ clef: 'treble', notes: M.MOVES.map(([, a, b]) => `${a}h ${b}h`).join(' | '), under: M.MOVES.flatMap(([k]) => [k, '']), play: true, bpm: 90, label: "Um passo de E a F, um pulo de E a G, um salto de E a C" })}
      <p>Muitas melodias se movem quase só por passos, com alguns pulos e saltos para surpreender.</p>`,
    cam: cam('steps', 32, { dy: 0.2 }), lit: 'skip', look: {}, scene: 'steps',
    fig: "Um passo, um pulo, um salto",
  },
  {
    kicker: "6.5 · 3º ao 5º ano", title: "A escala", sub: "dó, ré, mi",
    body: `
      <p class="lede">Uma <b>escala</b> é um conjunto de notas em ordem, como uma escada.</p>
      <p>Aqui está a escala de C maior: ${M.SCALE.map(sh).join(' ')}. Os cantores dão aos seus degraus os nomes <b>${M.SOLFA.join(' ')}</b>.</p>
      ${score({ clef: 'treble', notes: q(M.SCALE), under: M.SOLFA, play: true, bpm: 100, label: "A escala de C maior com dó ré mi fá sol lá si dó" })}
      <p>A primeira nota, o <b>dó</b>, parece a nossa casa. Muitas melodias terminam nela. Cantadas até o fim, “Twinkle” e “Mary Had a Little Lamb” terminam em ${sh(M.SCALE[0])}, que é o dó.</p>
      <p>A última nota da escala é o dó de novo, ${M.SOLFA.length - 1} degraus acima: a mesma letra, uma <b>oitava</b> acima.</p>`,
    cam: cam('scale', 26, { dy: -0.4, el: 14 }), lit: 'climber', look: {}, scene: 'scale',
    fig: "De dó a dó",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  melody: { text: "Uma melodia: uma nota depois da outra.", facts: () => [['notes', `${M.TWINKLE.length}`], ['lowest', sh('C4')], ['highest', sh('A4')]] },
  tuneLine: { text: "A linha liga as notas: sobe, desce, sobe.", facts: s => { const k = M.at(M.TWINKLE, s.c); return [['now', sh(M.TWINKLE[Math.max(k, 0)].n)]]; } },
  xylo: { text: "Lâminas curtas soam agudas; lâminas longas soam graves.", facts: () => [['bars', `${M.BARS.length}`], ['from', sh(M.BARS[0])], ['to', sh(M.BARS.at(-1))]] },
  mallet: { text: "Uma batida em cada pulso.", facts: s => [['struck', sh(M.STRIKES[M.strikeAt(s.c)])]] },
  staff62: { text: "Mais alto na pauta é mais agudo.", facts: () => [['lines', '5'], ['spaces', '4']] },
  mary: { text: "“Mary Had a Little Lamb”: desce, sobe, depois igual.", facts: () => [['notes', `${M.MARY.length}`], ['beats', '16']] },
  contour: { text: "O contorno: o desenho que a melodia faz.", facts: s => { const k = M.at(M.MARY, s.c); return [['now', sh(M.MARY[Math.max(k, 0)].n)], ['move', k > 0 ? M.way(M.move(M.MARY[k - 1].n, M.MARY[k].n)) : 'start']]; } },
  staff63: { text: "Cinco linhas e quatro espaços.", facts: () => [['lines', M.LINES.map(sh).join(' ')], ['spaces', M.SPACES.map(sh).join(' ')]] },
  walker: { text: "Uma nota, subindo pelas linhas e depois pelos espaços.", facts: s => { const n = M.WALK[M.walkAt(s.c)]; return [['note', sh(n)], ['on', M.LINES.includes(n) ? "uma linha" : "um espaço"]]; } },
  staff64: { text: "Todo movimento começa em E, a linha de baixo.", facts: () => [['start', sh('E4')]] },
  ...Object.fromEntries(M.MOVES.map(([k, a, b]) => [k, { text: `${k}: de ${sh(a)} a ${sh(b)}.`, facts: () => [["letras percorridas", `${M.move(a, b)}`]] }])),
  keys: { text: "As teclas brancas de C a C.", facts: () => [['keys', `${M.SCALE.length}`]] },
  stairs: { text: "A escala: uma escada de notas.", facts: () => [["degraus para cima", `${M.SCALE.length - 1}`]] },
  climber: { text: "De dó a dó, e de volta para casa.", facts: s => { const k = M.climbAt(s.c); return [['now', `${M.SOLFA[k]} (${sh(M.SCALE[k])})`]]; } },
};
