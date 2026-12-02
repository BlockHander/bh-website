// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every color name and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const list = xs => xs.slice(0, -1).join(', ') + ' and ' + xs.at(-1);

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Cor", sub: "primárias, secundárias, quentes e frias",
    body: `
      <p class="lede">A <b>roda de cores</b> coloca as cores em um círculo, na ordem do arco-íris.</p>
      <p>Esta roda tem ${M.WHEEL.length} cores: ${list(M.WHEEL)}. Depois, volta ao vermelho.</p>
      <p>A roda ajuda os artistas a misturar tintas e a escolher cores que combinam. Aqui, cada fatia avança um passo, uma de cada vez.</p>`,
    cam: cam('open', 26, { el: 8 }), lit: 'w_red', look: {}, scene: 'open',
    fig: "O círculo cromático",
  },
  {
    kicker: "2.1 · Educação Infantil ao 2º ano", title: "Cores primárias", sub: "vermelho, amarelo e azul",
    body: `
      <p class="lede">As <b>cores primárias</b> da tinta são ${list(M.PRIMARY)}.</p>
      <p>Você não consegue fazê-las misturando outras tintas. Você começa com elas.</p>
      <p>Com essas ${M.PRIMARY.length}, você pode misturar muitas outras cores. É por isso que os pintores as chamam de primárias: elas vêm primeiro.</p>`,
    cam: cam('primary', 26, { dy: 0.2, el: 16 }), lit: 'drop', look: {}, scene: 'primary',
    fig: "Três potes de tinta",
  },
  {
    kicker: "2.2 · Educação Infantil ao 2º ano", title: "Misturando cores secundárias", sub: "duas primárias formam uma cor nova",
    body: `
      <p class="lede">Misture duas cores primárias e você obtém uma <b>cor secundária</b>.</p>
      <ul class="rules">
        ${M.MIXES.map(([a, b, s]) => `<li>${a} + ${b} = <b>${s}</b></li>`).join('\n        ')}
      </ul>
      <p>Na roda, cada secundária fica entre as duas primárias que a formam.</p>
      <p>Experimente com tinta: um pouco mais de uma cor muda a mistura. Mais amarelo faz um laranja-amarelado.</p>`,
    cam: cam('mix', 32), lit: 'mix_green', look: {}, scene: 'mix',
    fig: "Duas primárias formam uma secundária",
  },
  {
    kicker: "2.3 · 1º ao 3º ano", title: "Cores quentes e cores frias", sub: "duas metades da roda",
    body: `
      <p class="lede">A roda se divide em duas metades.</p>
      <p>As <b>cores quentes</b> são ${list(M.WARM)}. Elas lembram o fogo e o Sol.</p>
      <p>As <b>cores frias</b> são ${list(M.COOL)}. Elas lembram a água, o céu e as folhas.</p>
      <p>As cores quentes podem fazer um desenho parecer quente ou animado. As cores frias podem fazê-lo parecer calmo ou frio. As cores quentes também parecem vir para a frente, e as cores frias parecem ir para trás.</p>`,
    cam: cam('temp', 28), lit: 'warm', look: {}, scene: 'temp',
    fig: "Quente e frio",
  },
  {
    kicker: "2.4 · 3º ao 5º ano", title: "Tons claros e tons escuros", sub: "mais claro e mais escuro",
    body: `
      <p class="lede">Você pode deixar uma cor mais clara ou mais escura.</p>
      <p>Junte <b>branco</b> a uma cor e você obtém um <b>tom claro</b>. O rosa é um tom claro do vermelho.</p>
      <p>Junte <b>preto</b> a uma cor e você obtém um <b>tom escuro</b>. O vermelho-escuro é um tom escuro do vermelho.</p>
      <p>O quanto uma cor é clara ou escura é o seu <b>valor</b>. Aqui estão ${M.STEPS} tons claros e ${M.STEPS} tons escuros do vermelho. Cada passo junta um pouco mais de branco ou de preto.</p>`,
    cam: cam('value', 34), lit: 'pure', look: {}, scene: 'value',
    fig: "Tons claros e tons escuros do vermelho",
  },
  {
    kicker: "2.5 · 3º ao 5º ano", title: "Cores complementares", sub: "opostas na roda",
    body: `
      <p class="lede">As <b>cores complementares</b> ficam bem de frente uma para a outra na roda.</p>
      <ul class="rules">
        ${M.PAIRS.map(([a, b]) => `<li>${a} e ${b}</li>`).join('\n        ')}
      </ul>
      <p>Lado a lado, as complementares fazem uma à outra parecer mais brilhante. Os artistas as usam para destacar algo, como um pássaro vermelho entre folhas verdes.</p>
      <p>Cada par é formado por uma primária e pela secundária feita com as outras duas primárias.</p>`,
    cam: cam('comp', 26), lit: 'pair', look: {}, scene: 'comp',
    fig: "Bem de frente na roda",
  },
];

// breakdowns, one per assembly in world.js
const hue = h => M.PRIMARY.includes(h)
  ? { text: `${h[0].toUpperCase() + h.slice(1)}: uma cor primária.`, facts: () => [['kind', 'primary'], ['complement', M.complement(h)], ['family', M.WARM.includes(h) ? 'warm' : 'cool']] }
  : { text: `${h[0].toUpperCase() + h.slice(1)}: uma cor secundária.`, facts: () => [["misturada a partir de", M.MIXES.find(m => m[2] === h).slice(0, 2).join(' + ')], ['complement', M.complement(h)], ['family', M.WARM.includes(h) ? 'warm' : 'cool']] };
export const PLATES = {
  ...Object.fromEntries(M.WHEEL.flatMap(h => [[`w_${h}`, hue(h)], [`c_${h}`, hue(h)]])),
  jars: { text: "As três cores primárias da tinta.", facts: () => [['primaries', M.PRIMARY.join(', ')]] },
  drop: { text: "Uma primária não pode ser feita misturando outras tintas.", facts: () => [["quantos", `${M.PRIMARY.length}`]] },
  mixpage: { text: "Cada linha mistura duas primárias.", facts: () => [['mixes', `${M.MIXES.length}`]] },
  ...Object.fromEntries(M.MIXES.map(([a, b, s]) => [`mix_${s}`, { text: `${a} + ${b} = ${s}.`, facts: () => [['mix', `${a} + ${b}`], ['makes', s]] }])),
  warm: { text: "A metade quente da roda.", facts: () => [['warm', M.WARM.join(', ')]] },
  cool: { text: "A metade fria da roda.", facts: () => [['cool', M.COOL.join(', ')]] },
  tints: { text: "Vermelho com branco adicionado.", facts: () => [['tints', `${M.STEPS}`], ["resulta em", 'lighter']] },
  shades: { text: "Vermelho com preto adicionado.", facts: () => [['shades', `${M.STEPS}`], ["resulta em", 'darker']] },
  pure: { text: "Vermelho, sem nada adicionado.", facts: () => [['hue', 'red']] },
  ring: { text: "Um passo de cada vez.", facts: s => { const v = M.valueAt(s.c); return [['step', v > 0 ? `tint ${v}` : v < 0 ? `shade ${-v}` : 'red']]; } },
  pair: { text: "As complementares ficam bem de frente na roda.", facts: s => [['pair', M.PAIRS[M.compAt(s.c).k].join(' and ')]] },
};
