// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Notes and counts come from model.js (and ../theory.js); every example plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';

const { T, sh } = M;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const bar = tune => { let b = 0; return tune.map(([n, d], i) => { const t = (b > 0 && b % 4 === 0 ? '| ' : '') + n + { 0.5: 'e', 1: 'q', 1.5: 'q.', 2: 'h' }[d]; b += d; return t; }).join(' '); };

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "Melodia, harmonia e textura", sub: "a melodia, o que vai embaixo dela e como as camadas se empilham",
    body: `
      <p class="lede">Uma <b>melodia</b> é uma linha de notas isoladas ouvidas uma depois da outra como uma melodia cantarolável: a parte que você assobia.</p>
      <p>Este é o tema da “Ode à Alegria”, da Nona Sinfonia de Beethoven (1824). Trace uma linha pelas notas e você vê o <b>contorno</b>, a forma dela: sobe, desce, sobe de novo e pousa.</p>
      ${score({ clef: 'treble', time: '4/4', notes: bar(M.ODE), play: true, bpm: 110, label: "Ode à Alegria, em C maior" })}
      <p>Uma melodia se agrupa em <b>frases</b>, sentenças musicais. Esta é uma única frase de ${M.beats(M.ODE) / 4} compassos; termina descansando em ${sh(M.ODE.at(-1)[0])}, como se tomasse fôlego.</p>
      <p>Este capítulo trata da melodia e do que a acompanha: a <b>harmonia</b> (os acordes embaixo), a <b>textura</b> (quantas camadas soam ao mesmo tempo) e o <b>timbre</b> (a cor de cada som).</p>`,
    cam: cam('melody', 72, { dx: 0, dy: 3 }), lit: 'contour', look: {}, scene: 'melody',
    fig: "O contorno da “Ode à Alegria”",
  },
  {
    kicker: '7.1', title: "Passos e saltos", sub: "como uma melodia se move",
    body: `
      <p class="lede">De uma nota à seguinte, uma melodia pode <b>repetir</b>, mover-se por <b>passo</b> (para o nome de letra seguinte) ou dar um <b>salto</b> (pular uma ou mais).</p>
      ${tbl(['tune', 'repeats', 'steps', 'leaps'], [["“Ode à Alegria”", M.countOf(M.ODE, 'repeat'), M.countOf(M.ODE, 'step'), M.countOf(M.ODE, 'leap')], ["“Twinkle, Twinkle”", M.countOf(M.TWINKLE, 'repeat'), M.countOf(M.TWINKLE, 'step'), M.countOf(M.TWINKLE, 'leap')]])}
      <p>Uma melodia que se move principalmente por passos é chamada de <b>conjunta</b>: suave e fácil de cantar. Uma com muitos saltos é <b>disjunta</b>: cheia de pulos e dramática.</p>
      <p>“Twinkle, Twinkle” começa com um salto de ${M.biggestLeap(M.TWINKLE)}ª, de ${sh(M.TWINKLE[1][0])} até ${sh(M.TWINKLE[2][0])}, e depois desce por passos. Um salto costuma ser seguido de um passo no sentido contrário, o que equilibra a linha.</p>
      ${listen(M.tokens(M.TWINKLE), { bpm: 110, text: "“Twinkle, Twinkle”" })}`,
    cam: cam('steps', 52, { dy: 3.2 }), lit: 'twinkle', look: {}, scene: 'steps',
    fig: "Passos e saltos",
  },
  {
    kicker: '7.2', title: "Harmonia", sub: "acordes sob uma melodia",
    body: `
      <p class="lede">A <b>harmonia</b> é formada por duas ou mais notas soando ao mesmo tempo e pelo modo como os acordes se movem sob uma melodia.</p>
      <p>“Twinkle, Twinkle” pode ser harmonizada só com os três acordes principais do Capítulo 6, I, IV e V. Cada nota da melodia pertence ao acorde que está embaixo dela:</p>
      ${tbl(['chord', 'notes'], Object.entries(M.CHORDS).map(([k, ns]) => [k, ns.map(sh).join(' ')]))}
      <p>Notas que se misturam suavemente são <b>consonantes</b>. Notas que chocam e querem seguir adiante são <b>dissonantes</b>. A dissonância não é ruim: cria tensão, e sua <b>resolução</b> numa consonância parece uma chegada.</p>
      ${listen(`${M.tokens(M.TWINKLE)} ||| ${M.harmonyTokens()}`, { bpm: 100, text: "Melodia e acordes juntos" })}`,
    cam: cam('harmony', 50, { dx: 0.5, dy: 3 }), lit: 'chords', look: {}, scene: 'harmony',
    fig: "Acordes sob “Twinkle”",
  },
  {
    kicker: '7.3', title: "Textura", sub: "quantas camadas e como se relacionam",
    body: `
      <p class="lede">Na música, a <b>textura</b> é o modo como as camadas de som se encaixam. Há três tipos principais:</p>
      ${tbl(['texture', "o que você ouve", 'example'], M.TEXTURES.map(([n, d], i) => [n, d, ["uma pessoa cantando sozinha", "uma cantora com um violão tocando acordes", "um cânone, cada voz com sua própria linha"][i]]))}
      <p>No cânone “Row, Row, Row Your Boat”, ${M.ROUND_VOICES} grupos cantam a mesma melodia, cada um começando ${M.ROUND_WAIT} compassos depois do anterior. Cada voz é uma melodia completa, então a textura é polifônica.</p>
      ${listen(M.ROW, { bpm: 150, text: "Uma voz" })} ${listen(M.round(), { bpm: 150, text: `Um cânone a ${M.ROUND_VOICES} vozes` })}
      <p>Texturas finas soam claras e simples; as espessas soam ricas e agitadas. Os compositores costumam mudar a textura para marcar uma seção nova.</p>`,
    cam: cam('texture', 58, { dx: 3, dy: 4 }), lit: 'tex_polyphonic', look: {}, scene: 'texture',
    fig: "Uma, duas e três camadas",
  },
  {
    kicker: '7.4', title: "Timbre", sub: "a cor de um som",
    body: `
      <p class="lede">O <b>timbre</b> é o que faz uma flauta e um trompete soarem diferentes mesmo quando tocam a mesma nota, com a mesma intensidade.</p>
      <p>Os instrumentos da orquestra se dividem em quatro famílias, conforme o modo como produzem som:</p>
      ${tbl(['family', "produz som por", 'instruments'], M.FAMILIES.map(([n, eg], i) => [n, ["um arco ou um dedo fazendo as cordas vibrarem", "ar soprado sobre um orifício ou através de uma palheta", "os lábios do músico vibrando num bocal em forma de taça", "ser batido, sacudido ou raspado"][i], eg]))}
      <p>A figura desenha uma onda simplificada para cada uma. Uma onda lisa soa pura e suave; uma onda com muitas ondulações agudas soa brilhante e zumbida.</p>
      ${listen('C5q E5q G5q C6h', { bpm: 100, timbre: 'flute', text: "Flauta" })} ${listen('C5q E5q G5q C6h', { bpm: 100, timbre: 'trumpet', text: "Trompete" })} ${listen('C5q E5q G5q C6h', { bpm: 100, timbre: 'strings', text: "Fios" })}`,
    cam: cam('timbre', 50, { dy: 3.4 }), lit: 'wave', look: {}, scene: 'timbre',
    fig: "Quatro famílias, quatro ondas",
  },
];

export const PLATES = {
  staff7: { text: "Uma pauta de clave de sol.", facts: () => [['lines', '5']] },
  ode: { text: "O tema de “Ode to Joy”, em C maior.", facts: () => [['notes', `${M.ODE.length}`], ['beats', `${M.beats(M.ODE)}`], ['leaps', `${M.countOf(M.ODE, 'leap')}`]] },
  contour: { text: "O contorno: uma linha que passa pelas notas e mostra a forma da melodia.", facts: () => { const [lo, hi] = M.range(M.ODE); return [['lowest', T.show(M.ODE.find(([n]) => T.midi(n) === lo)[0])], ['highest', T.show(M.ODE.find(([n]) => T.midi(n) === hi)[0])]]; } },
  odeSteps: { text: "“Ode to Joy” como altura em função do tempo.", facts: () => [['steps', `${M.countOf(M.ODE, 'step')}`], ['leaps', `${M.countOf(M.ODE, 'leap')}`], ['repeats', `${M.countOf(M.ODE, 'repeat')}`]] },
  twinkle: { text: "“Twinkle, Twinkle” como altura em função do tempo.", facts: () => [['steps', `${M.countOf(M.TWINKLE, 'step')}`], ['leaps', `${M.countOf(M.TWINKLE, 'leap')}`], ["maior salto", `uma ${M.biggestLeap(M.TWINKLE)}ª`]] },
  tune: { text: "A melodia, um bloco por nota; quanto mais alto o bloco, mais aguda a nota.", facts: () => [['notes', `${M.TWINKLE.length}`]] },
  chords: { text: "Os acordes sob a melodia: I, IV e V.", facts: () => Object.entries(M.CHORDS).map(([k, ns]) => [k, ns.map(sh).join(' ')]) },
  ...Object.fromEntries(M.TEXTURES.map(([n, d, l]) => [`tex_${n}`, { text: `${n[0].toUpperCase() + n.slice(1)}: ${d}.`, facts: () => [["camadas na figura", `${l}`]] }])),
  ...Object.fromEntries(M.FAMILIES.map(([n, eg]) => [`fam_${n}`, { text: `${n}.`, facts: () => [['includes', eg]] }])),
  wave: { text: "Uma onda simplificada da família soando: suave para a flauta, mais pontiaguda para os metais.", facts: s => [['family', M.FAMILIES[M.famAt(s).k][0]]] },
};
