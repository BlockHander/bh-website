// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Notes and counts come from model.js (and ../theory.js); every score is drawn by
// ../score.js and plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';

const { T } = M;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const q = ns => ns.map(n => n + 'q').join(' ');
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const L = ns => ns.map(M.letter).join(' ');
const beatsW = b => `${b} beat${b === 1 ? '' : ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '')}`;

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Leitura musical", sub: "altura e ritmo no papel",
    body: `
      <p class="lede">A música escrita é um gráfico: <b>para cima</b> na página é mais agudo, e <b>da esquerda para a direita</b> é o tempo.</p>
      <p>A figura toca a escala de C maior. Cada nota fica um degrau acima na pauta, e sua tecla é a próxima tecla branca à direita no teclado.</p>
      ${score({ clef: 'treble', time: '4/4', notes: `${q(M.C_SCALE.slice(0, 4))} | ${q(M.C_SCALE.slice(4))}`, under: M.C_SCALE.map(M.letter), play: true, bpm: 100, label: "A escala de C maior, de C4 a C5, em semínimas" })}
      <p>A música usa apenas sete nomes de letras, ${T.LETTERS.split('').join(' ')}, e depois recomeça. A oitava nota da escala é de novo C, uma <b>oitava</b> acima.</p>
      <p>Este capítulo trata da pauta e das claves, de quanto duram as notas, do compasso, dos sustenidos e bemóis e das palavras para velocidade e intensidade. Aperte <b>Tocar</b> para ouvir qualquer exemplo, ou abra uma parte da figura.</p>`,
    cam: cam('open', 52, { dx: 0.4, dy: 2.4, az: -6, el: 16 }), lit: 'cscale', look: {}, scene: 'open',
    fig: "Subindo a pauta, subindo o teclado",
  },
  {
    kicker: '5.1', title: "A pauta e as claves", sub: "linhas, espaços, clave de sol e clave de fá",
    body: `
      <p class="lede">A <b>pauta</b> tem cinco linhas e quatro espaços. Cada linha ou espaço é uma letra. Uma <b>clave</b> no início diz qual.</p>
      ${tbl(['clef', "linhas (de baixo para cima)", "espaços (de baixo para cima)"], [['treble', `${L(M.LINES.treble)}: “${M.SAYINGS.treble[0]}”`, `${L(M.SPACES.treble)}: “${M.SAYINGS.treble[1]}”`], ['bass', `${L(M.LINES.bass)}: “${M.SAYINGS.bass[0]}”`, `${L(M.SPACES.bass)}: “${M.SAYINGS.bass[1]}”`]])}
      <p>A <b>clave de sol</b> é para os sons mais agudos: flauta, violino, a melodia de um cantor, a mão direita de um pianista. A <b>clave de fá</b> é para os mais graves: tuba, violoncelo, a mão esquerda de um pianista. Juntas formam a <b>pauta dupla</b>.</p>
      <p>O <b>C central</b> fica numa pequena linha extra, uma <b>linha suplementar</b>, logo abaixo da pauta de clave de sol e logo acima da pauta de clave de fá.</p>`,
    cam: cam('staff', 42, { dy: 3.4, el: 6 }), lit: 'walker', look: {}, scene: 'staff',
    fig: "Linhas e espaços das duas claves",
  },
  {
    kicker: '5.2', title: "Valores das notas", sub: "quanto dura cada nota",
    body: `
      <p class="lede">A forma de uma nota diz quanto ela dura, contado em <b>tempos</b>. Quando a semínima vale um tempo:</p>
      ${tbl(['note', 'beats', "quantas preenchem uma semibreve"], M.VALUES.map(v => [v.name, `${v.beats}`, `${M.count(v)}`]))}
      <p>Cada valor é a metade do anterior. Um <b>ponto</b> depois de uma nota soma metade do seu valor de novo: uma mínima pontuada dura ${M.dotted(2)} tempos.</p>
      <p>Cada valor de nota tem uma <b>pausa</b> correspondente, um silêncio do mesmo tamanho.</p>
      ${listen('C5w', { bpm: 90, text: "Uma semibreve" })} ${listen('C5q C5q C5q C5q', { bpm: 90, text: "Quatro semínimas" })} ${listen('C5e C5e C5e C5e C5e C5e C5e C5e', { bpm: 90, text: "Oito colcheias" })}`,
    cam: cam('values', 48, { dx: -1.5, dy: 3.6, el: 6 }), lit: 'v_q', look: {}, scene: 'values',
    fig: "Uma semibreve, dividida",
  },
  {
    kicker: '5.3', title: "Métrica e fórmulas de compasso", sub: "tempos agrupados em compassos",
    body: `
      <p class="lede">Os tempos vêm em grupos chamados <b>compassos</b>, separados por barras de compasso. A <b>fórmula de compasso</b> no início diz como eles são agrupados.</p>
      <ul class="rules"><li><b>Número de cima:</b> quantos tempos há em cada compasso.</li><li><b>Número de baixo:</b> qual nota vale um tempo (4 quer dizer a semínima).</li></ul>
      ${tbl(["fórmula de compasso", "tempos em um compasso", "dá a sensação de"], [['2/4', '2', "uma marcha: FORTE fraco"], ['3/4', '3', "uma valsa: FORTE fraco fraco"], ['4/4', '4', "a maioria das canções pop: FORTE fraco médio fraco"]])}
      <p>O primeiro tempo de cada compasso, o <b>tempo forte</b>, é o mais forte. Na figura, ${M.BEATS_RUN} tempos formam ${M.MEASURES.join(', ')} compassos de 2/4, 3/4 e 4/4.</p>
      ${score({ clef: 'treble', time: '3/4', notes: "C5q> G4q G4q | C5q> G4q G4q", play: true, bpm: 120, label: "Dois compassos de 3/4, com o tempo forte acentuado" })}`,
    cam: cam('meter', 46, { dx: -2.5, dy: 3.2, el: 6 }), lit: 'm_3', look: {}, scene: 'meter',
    fig: "Compassos de 2, 3 e 4 tempos",
  },
  {
    kicker: '5.4', title: "Sustenidos, bemóis e armaduras de clave", sub: "movendo uma nota por um semitom",
    body: `
      <p class="lede">Um <b>semitom</b> é a distância de uma tecla à tecla vizinha do teclado, preta ou branca.</p>
      <ul class="rules"><li><b>Sustenido (♯):</b> sobe uma nota um semitom. F♯ é a tecla preta logo à direita de F.</li><li><b>Bemol (♭):</b> abaixa uma nota um semitom. B♭ é a tecla preta logo à esquerda de B.</li><li><b>Bequadro (♮):</b> cancela um sustenido ou um bemol.</li></ul>
      <p>Um sustenido ou bemol escrito ao lado de uma nota é um <b>acidente</b>; ele vale até o fim do compasso.</p>
      <p>Uma <b>armadura de clave</b> põe os sustenidos ou bemóis no início de cada linha, para valerem na peça toda:</p>
      ${tbl(['key', "armadura de clave"], M.SIGS.map(k => [T.keyName(k), M.sigText(k)]))}`,
    cam: cam('acc', 50, { dy: 3, el: 8 }), lit: 'changed', look: {}, scene: 'acc',
    fig: "Acidentes e armaduras de clave",
  },
  {
    kicker: '5.5', title: "Andamento e dinâmica", sub: "quão rápido e quão forte",
    body: `
      <p class="lede">O <b>andamento</b> é a velocidade do pulso. Os compositores o escrevem com palavras em italiano ou em batidas por minuto.</p>
      ${tbl(['word', 'means', "por exemplo"], M.TEMPOS.map(([w, d, b]) => [w, d, `${b} batidas por minuto`]))}
      <p>A <b>dinâmica</b> diz quão forte ou suave tocar:</p>
      ${tbl(['sign', "Italiano", 'means'], M.DYN)}
      <p>Um <b>crescendo</b> quer dizer ir ficando aos poucos mais forte; um <b>decrescendo</b> (ou diminuendo) quer dizer ir ficando aos poucos mais suave.</p>
      ${listen('{p} C5q {mp} D5q {mf} E5q {f} F5q {f} G5q {mf} F5q {mp} E5q {p} D5q', { bpm: 90, text: "Um crescendo e depois um decrescendo" })}`,
    cam: cam('expr', 50, { dy: 3, el: 6 }), lit: 'dynamics', look: {}, scene: 'expr',
    fig: "Andamento e dinâmica",
  },
];

export const PLATES = {
  keyboard: { text: "Sete teclas brancas por oitava, nomeadas de A a G, com cinco teclas pretas entre elas.", facts: () => [["teclas brancas por oitava", '7'], ["teclas pretas por oitava", '5']] },
  staff0: { text: "A pauta de clave de sol.", facts: () => [['lines', '5'], ['spaces', '4']] },
  cscale: { text: "A escala de C maior, de C a C.", facts: s => { const a = M.openAt(s); return [['notes', `${M.C_SCALE.length}`], ['now', a.k >= 0 ? T.show(M.C_SCALE[a.k]) : '—']]; } },
  treble: { text: "A clave de sol, para as notas mais agudas.", facts: () => [['lines', L(M.LINES.treble)], ['spaces', L(M.SPACES.treble)]] },
  bass: { text: "A clave de fá, para as notas mais graves.", facts: () => [['lines', L(M.LINES.bass)], ['spaces', L(M.SPACES.bass)]] },
  walker: { text: "Uma nota na pauta: sua linha ou espaço dá a letra.", facts: s => { const [c, n, kind] = M.WALK[M.walkAt(s).k]; return [['clef', c], ["on a", kind], ['letter', M.letter(n)]]; } },
  ...Object.fromEntries(M.VALUES.map(v => [`v_${v.d}`, { text: `${v.name[0].toUpperCase() + v.name.slice(1)}: ${M.count(v)} preenchem uma semibreve.`, facts: () => [["tempos cada uma", `${v.beats}`], ["para uma semibreve", `${M.count(v)}`]] }])),
  ...Object.fromEntries(M.METERS.map((m, i) => [`m_${m.beats}`, { text: `${m.ts}: ${m.beats} tempos em cada compasso, o primeiro forte.`, facts: s => [['now', `tempo ${M.beatAt(s).b % m.beats + 1} de ${m.beats}`], ["compassos na figura", `${M.MEASURES[i]}`]] }])),
  staff4: { text: "Uma pauta de clave de sol.", facts: () => [['clef', 'treble']] },
  kb4: { text: "Uma oitava de teclas, de C a C. Cada tecla fica a um semitom da próxima.", facts: () => [["semitons em uma oitava", '12']] },
  changed: { text: "A nota, alterada por um acidente.", facts: s => { const [n, d] = M.ACC[M.accAt(s).k]; return [['note', T.show(n)], ['why', d]]; } },
  ...Object.fromEntries(M.SIGS.map(k => [`sig_${k}`, { text: `A armadura de clave de ${T.keyName(k)}.`, facts: () => [['signature', M.sigText(k)]] }])),
  tempo: { text: "Três pulsos em três andamentos.", facts: () => M.TEMPOS.map(([w, , b]) => [w, `${b} por minuto`]) },
  dynamics: { text: "Oito notas, ficando mais fortes e depois mais suaves.", facts: () => [['from', 'p'], ['to', 'f'], ["voltando a", 'p']] },
};
