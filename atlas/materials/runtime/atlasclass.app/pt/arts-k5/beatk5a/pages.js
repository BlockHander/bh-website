// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every beat, value and tempo comes from model.js; every example plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const beats = n => `${n} beat${n === 1 ? '' : ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '')}`;
const BUNS_SCORE = "E4q D4q C4h | E4q D4q C4h | C4e C4e C4e C4e D4e D4e D4e D4e | E4q D4q C4h";
const BUNS_WORDS = ["Quente", 'cross', 'buns,', 'hot', 'cross', 'buns,', "Uma", 'a', 'pen-', 'ny,', 'two', 'a', 'pen-', 'ny,', 'hot', 'cross', 'buns'];

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Pulsação e ritmo", sub: "o pulso constante e os sons longos e curtos sobre ele",
    body: `
      <p class="lede">A música se move no tempo. Sob quase toda canção há um <b>pulso</b> constante.</p>
      <p>Escute. O tambor bate uma vez a cada pulso: ${M.BPM} batidas por minuto. Bata nos joelhos junto com ele.</p>
      ${listen(Array(8).fill('C5q').join(' '), { bpm: M.BPM, text: "Toque o pulso" })}
      <p>Neste capítulo: o pulso, o ritmo, como ler notas e pausas, pulsos em grupos, e rápido e lento.</p>`,
    cam: cam('open', 34, { dx: 0.6, dy: 0.2, el: 8 }), lit: 'beats', look: {}, scene: 'open',
    fig: "Um pulso constante",
  },
  {
    kicker: "5.1 · Educação Infantil ao 2º ano", title: "A batida", sub: "constante, como o coração",
    body: `
      <p class="lede">O <b>pulso</b> é a batida constante que você sente na música.</p>
      <p>Ele segue sem parar, sempre com a mesma distância entre uma batida e outra, como o seu coração ou o tique-taque de um relógio. Você pode bater palmas, bater com os dedos ou marchar no pulso.</p>
      <p>Um <b>metrônomo</b> mantém um pulso constante. Ele balança uma vez a cada pulso. Aqui ele está ajustado em ${M.BPM} pulsos por minuto.</p>
      <p>Muitas vezes contamos os pulsos de quatro em quatro: 1, 2, 3, 4, 1, 2, 3, 4.</p>`,
    cam: cam('beat', 32, { dx: -0.4, dy: 0.2 }), lit: 'steady', look: {}, scene: 'beat',
    fig: "Um metrônomo e o pulso",
  },
  {
    kicker: "5.2 · Educação Infantil ao 2º ano", title: "Ritmo", sub: "sons longos e curtos sobre o pulso",
    body: `
      <p class="lede">O <b>ritmo</b> é o padrão de sons longos e curtos na música.</p>
      <p>Diga “Hot cross buns” no tempo do pulso. “Hot” e “cross” ocupam um pulso cada. “Buns” é mais longo: dura ${beats(M.VAL.h)}.</p>
      <p>O pulso fica constante (azul). O ritmo muda (vermelho). Juntas, as palavras ocupam ${M.total(M.BUNS)} pulsos.</p>
      ${score({ clef: 'treble', time: '4/4', notes: BUNS_SCORE, under: BUNS_WORDS, play: true, bpm: 100, label: "Hot Cross Buns: E D C, E D C, depois oito notas rápidas, depois E D C" })}
      <p>As palavras de uma canção geralmente seguem o ritmo dela. Bata palmas nas palavras e você estará batendo palmas no ritmo.</p>`,
    cam: cam('rhythm', 30, { dy: 0.2 }), lit: 'words', look: {}, scene: 'rhythm',
    fig: "Hot cross buns, sobre o pulso",
  },
  {
    kicker: "5.3 · 1º ao 3º ano", title: "Notas e pausas", sub: "quanto dura cada som",
    body: `
      <p class="lede">A forma de uma nota mostra quanto ela dura.</p>
      <ul class="rules">
        <li>Uma <b>semínima</b> dura ${beats(M.VAL.q)}. Diga “ta.”</li>
        <li>Duas <b>colcheias</b> dividem um pulso: cada uma dura meio pulso. Diga “ti-ti.”</li>
        <li>Uma <b>mínima</b> dura ${beats(M.VAL.h)}.</li>
        <li>Uma <b>semibreve</b> dura ${beats(M.VAL.w)}.</li>
        <li>Uma <b>pausa de semínima</b> é ${beats(1)} de silêncio.</li>
      </ul>
      ${score({ clef: 'treble', time: '4/4', notes: "C5q C5e C5e C5h | C5q rq C5h | C5w", play: true, bpm: M.BPM, label: "Semínima, duas colcheias, mínima; semínima, pausa de semínima, mínima; semibreve" })}
      <p>A pausa também faz parte do ritmo: o pulso continua mesmo quando ninguém toca.</p>`,
    cam: cam('notes', 30, { dy: 0.4 }), lit: 'eighths', look: {}, scene: 'notes',
    fig: "Cinco valores, cada um sobre os seus pulsos",
  },
  {
    kicker: "5.4 · 2º ao 4º ano", title: "Pulsos em grupos", sub: "compassos, barras de compasso e métrica",
    body: `
      <p class="lede">Os pulsos vêm em grupos. O primeiro pulso de cada grupo é o <b>forte</b>.</p>
      <p>Na partitura, as <b>barras de compasso</b> dividem a música em <b>compassos</b>. Cada compasso tem um grupo.</p>
      <p>Em <b>4/4</b> há ${M.METERS[0][0]} pulsos em cada compasso: FORTE, fraco, fraco, fraco. As marchas costumam ser em 4.</p>
      <p>Em <b>3/4</b> há ${M.METERS[1][0]}: FORTE, fraco, fraco. A valsa é em 3.</p>
      ${listen(Array.from({ length: 8 }, (_, i) => i % 4 ? 'C5q' : "C5q>").join(' '), { bpm: 120, text: "Tocar 4/4" })}
      ${listen(Array.from({ length: 9 }, (_, i) => i % 3 ? 'C5q' : "C5q>").join(' '), { bpm: 120, text: "Tocar 3/4" })}
      <p>O número de cima da fórmula de compasso diz quantos pulsos há em cada compasso.</p>`,
    cam: cam('meter', 32, { dy: -0.4 }), lit: 'three', look: {}, scene: 'meter',
    fig: "Grupos de 4 e grupos de 3",
  },
  {
    kicker: "5.5 · Educação Infantil ao 3º ano", title: "Rápido e lento", sub: 'tempo',
    body: `
      <p class="lede">O <b>andamento</b> é a rapidez ou a lentidão do pulso.</p>
      <p>Os músicos medem o andamento em pulsos por minuto. Quanto maior o número, mais rápido o pulso.</p>
      <ul class="rules">${M.TEMPI.map(([t, m, b]) => `<li><b><i>${t[0].toUpperCase() + t.slice(1)}</i></b>: ${m}, cerca de ${b} pulsos por minuto</li>`).join('')}</ul>
      <p>Em ${M.RUN} segundos, o metrônomo lento balança ${M.beatsIn(M.TEMPI[0][2], M.RUN)} vezes e o rápido, ${M.beatsIn(M.TEMPI[2][2], M.RUN)} vezes.</p>
      ${listen(BUNS_SCORE.replace(/\|/g, ''), { bpm: 60, text: "Hot cross buns, lento" })}
      ${listen(BUNS_SCORE.replace(/\|/g, ''), { bpm: 160, text: "Hot cross buns, rápido" })}
      <p>A mesma canção pode ser rápida ou lenta. Um andamento rápido pode soar alegre ou agitado; um lento, calmo ou triste.</p>`,
    cam: cam('tempo', 30, { dy: -0.6 }), lit: 'allegro', look: {}, scene: 'tempo',
    fig: "Largo, andante, allegro",
  },
];

// breakdowns, one per assembly in world.js
const val = (v, more) => ({ text: more, facts: () => [['lasts', v === 'e' ? "meio pulso cada" : v === 'r' ? "1 pulso de silêncio" : beats(M.VAL[v])]] });
export const PLATES = {
  drum: { text: "Uma batida para cada pulso.", facts: () => [["pulsos por minuto", `${M.BPM}`]] },
  beats: { text: "Cada bloco é um pulso. O vermelho é o de agora.", facts: s => [['beat', `${M.beatAt(s.c).b % 8 + 1} de 8`]] },
  metronome: { text: "Ele balança uma vez a cada pulso.", facts: () => [["pulsos por minuto", `${M.BPM}`], ["um pulso", `${M.BEAT} s`]] },
  steady: { text: "Constante: todos os pulsos à mesma distância.", facts: s => [['count', `${M.beatAt(s.c).b % 4 + 1}`]] },
  beatRow: { text: "O pulso segue, constante, sob as palavras.", facts: () => [['beats', `${M.total(M.BUNS)}`]] },
  words: { text: "Sons longos e curtos: o ritmo das palavras.", facts: () => [["curto (1 pulso)", `${M.BUNS.filter(b => b[1] === 'q').length}`], ["longo (2 pulsos)", `${M.BUNS.filter(b => b[1] === 'h').length}`]] },
  playhead: { text: "Onde a canção está agora.", facts: s => [['beat', `${M.beatAt(s.c).b % M.total(M.BUNS) + 1}`]] },
  quarter: val('q', "Uma semínima: “ta.”"),
  eighths: val('e', "Duas colcheias em um pulso: “ti-ti.”"),
  half: val('h', "Uma mínima: dura dois pulsos."),
  rest: val('r', "Uma pausa de semínima: um pulso de silêncio."),
  whole: val('w', "Uma semibreve: dura quatro pulsos."),
  playhead2: { text: "Contando junto, um pulso de cada vez.", facts: () => [["pulsos no total", `${M.READ_BEATS}`]] },
  four: { text: "4/4: quatro pulsos em um compasso.", facts: () => [['strong', "pulso 1"], ['weak', "pulsos 2, 3, 4"]] },
  three: { text: "3/4: três pulsos em um compasso.", facts: () => [['strong', "pulso 1"], ['weak', "pulsos 2, 3"]] },
  ...Object.fromEntries(M.TEMPI.map(([t, m, b]) => [t, { text: `${t[0].toUpperCase() + t.slice(1)}: ${m}.`, facts: () => [["pulsos por minuto", `${b}`], [`tempos em ${M.RUN} s`, `${M.beatsIn(b, M.RUN)}`]] }])),
};
