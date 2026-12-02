// Chapter 2 of Statics, page by page: equilibrium of a particle (the free-body diagram, springs, cables and pulleys,
// coplanar force systems, a design load, and three-dimensional systems). Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const R = M.RING, S = M.SPR, P = M.PUL, D = M.D3;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -8, el: o.el ?? 8, dist: o.dist ?? 12 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Equilíbrio de uma partícula", sub: "ΣF = 0",
    body: `
      <p class="lede">Um corpo está em <b>equilíbrio</b> quando está em repouso ou em movimento com velocidade constante. Pela primeira lei de Newton, isso acontece exatamente quando as forças sobre ele somam zero: <b>ΣF</b> = <b>0</b>.</p>
      <p>Quando todas as forças se encontram em um ponto, o corpo pode ser tratado como uma <b>partícula</b>. Aqui, uma caixa de ${R.m} kg está pendurada em um anel preso por dois cabos. Três forças atuam no anel: as duas trações dos cabos e o peso da caixa, <i>W</i> = <i>mg</i> = ${R.m} × ${M.G} = ${f(R.W, 0)} N.</p>
      <p>O primeiro passo em todo problema de Estática é o <b>diagrama de corpo livre</b>: desenhe o corpo sozinho, solto de tudo o que o toca, e desenhe todas as forças que essas coisas exercem sobre ele. Nada além disso. Na figura, as três forças do anel saem dele.</p>
      <p>Um cabo só pode puxar, ao longo do seu próprio comprimento. Então a direção de cada tração é conhecida antes de qualquer conta; só o seu valor é incógnita. Duas incógnitas e, em um plano, duas equações: ΣF<sub>x</sub> = 0 e ΣF<sub>y</sub> = 0.</p>`,
    cam: cam('ring', 1.5, { dx: -0.2 }), lit: 'ring', scene: 'ring', look: {},
    fig: "Um anel e o seu diagrama de corpo livre",
  },
  {
    kicker: '2.1', title: "Molas", sub: "F = ks",
    body: `
      <p class="lede">Uma mola elástica linear puxa de volta com uma força proporcional ao quanto foi esticada (ou empurra, se comprimida): <i>F</i> = <i>ks</i>.</p>
      <p><i>k</i> é a <b>constante elástica</b> em N/m, e <i>s</i> = <i>l</i> − <i>l</i><sub>0</sub> é a <b>deformação</b>: o comprimento atual da mola menos o seu comprimento sem esticar.</p>
      <p>Uma carga de ${S.m} kg é pendurada em uma mola com <i>k</i> = ${S.k} N/m e <i>l</i><sub>0</sub> = ${S.l0} m. Em repouso, a mola sustenta todo o peso:</p>
      <div class="eq">${tex(String.raw`s = \frac{W}{k} = \frac{8(9.81)}{400} = 0.196\ \text{m}`)}</div>
      <p>então ela fica com ${f(S.l, 3)} m de comprimento. Na figura, a carga é baixada com a mão: enquanto a mão ainda sustenta parte dela (azul), a mola se estica menos. O alongamento de uma mola mede a sua força, e é assim que funciona um dinamômetro de mola.</p>`,
    cam: cam('spring', 1.7), lit: 'spring', scene: 'spring', look: {},
    fig: "Uma mola assumindo uma carga",
  },
  {
    kicker: '2.2', title: "Cabos e polias", sub: "uma polia desvia uma força, não a altera",
    body: `
      <p class="lede">A Estática trata os cabos como sem peso e inextensíveis, e as polias como sem atrito. Então um cabo carrega a <b>mesma tração</b> em toda a sua extensão, mesmo ao se curvar sobre uma polia.</p>
      <p>Um bloco de ${P.m} kg pende de um cabo sobre uma polia, então a tração é <i>T</i> = ${f(P.W)} N nos dois lados, qualquer que seja o ângulo em que a ponta livre sai.</p>
      <p>O eixo da polia, porém, sente as duas trações. Com a ponta livre a um ângulo θ da vertical, as duas somam</p>
      <div class="eq">${tex(String.raw`F_\text{axle} = 2T\cos\tfrac{\theta}{2}`)}</div>
      ${tbl(['θ', "carga no eixo"], [[`0°`, `${f(M.axleOf(0))} N (2<i>T</i>)`], [`${P.th}°`, `${f(P.axle)} N`], [`90°`, `${f(M.axleOf(90))} N (√2 <i>T</i>)`]])}
      <p>Uma polia que desvia uma corda de volta para si mesma suporta o dobro da carga. É para isso que o seu suporte deve ser projetado.</p>`,
    cam: cam('pulley', 1.9), lit: 'pulley', scene: 'pulley', look: {},
    fig: "Um cabo sobre uma polia sem atrito",
  },
  {
    kicker: '2.3', title: "Sistemas de forças coplanares", sub: "duas equações, duas incógnitas",
    body: `
      <p class="lede">De volta ao anel. Com <i>x</i> para a direita e <i>y</i> para cima, escreva as componentes de cada força e iguale as duas somas a zero.</p>
      <div class="eq">${tex(String.raw`\Sigma F_x = 0:\ \ T_2\cos 45^\circ - T_1\cos 30^\circ = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma F_y = 0:\ \ T_1\sin 30^\circ + T_2\sin 45^\circ - 1962 = 0`)}</div>
      <p>A primeira dá <i>T</i><sub>2</sub> = 1.225 <i>T</i><sub>1</sub>; substitua na segunda:</p>
      ${tbl(['', 'tension'], [["<i>T</i><sub>1</sub> (cabo de 30°)", `${f(R.T1)} N`], ["<i>T</i><sub>2</sub> (cabo de 45°)", `${f(R.T2)} N`]])}
      <p>As duas trações saem positivas, então os dois cabos realmente puxam: os sentidos supostos estavam certos. Uma resposta negativa significaria que um cabo precisa empurrar, o que ele não pode.</p>
      <p>Desenhadas ponta com origem, três forças em equilíbrio fecham um triângulo (à direita do conjunto). Cada tração aqui é menor que o peso, mas, se você achatar os cabos, elas passam dele.</p>`,
    cam: cam('solve', 1.5, { dx: 0.4, dist: 13 }), lit: 'solve', scene: 'solve', look: {},
    fig: "O triângulo de forças do anel",
  },
  {
    kicker: '2.4', title: "A maior carga segura", sub: "qual cabo falha primeiro",
    body: `
      <p class="lede">O projeto inverte a pergunta: dado o que cada cabo aguenta, qual o peso máximo da caixa pendurada?</p>
      <p>As equações de 2.3 são lineares, então cada tração é uma fração fixa do peso: <i>T</i><sub>1</sub> = ${f(M.K1, 3)} <i>W</i> e <i>T</i><sub>2</sub> = ${f(M.K2, 3)} <i>W</i>. Se qualquer um dos cabos rompe a ${M.CAP} N, o cabo de 45° chega a esse valor primeiro:</p>
      <div class="eq">${tex(String.raw`W_\text{max} = \frac{2000}{0.897} = 2231\ \text{N}, \quad m_\text{max} = \frac{2231}{9.81} = 227\ \text{kg}`)}</div>
      <p>Com essa carga, o cabo 1 sustenta apenas ${f(M.K1 * M.WMAX, 0)} N. Na figura, a caixa cresce de 100 kg a 260 kg; acima de ${f(M.MMAX, 0)} kg o cabo de 45° fica vermelho.</p>
      <p>Sempre verifique cada elemento contra o seu próprio limite: o que governa nem sempre é o que parece mais inclinado.</p>`,
    cam: cam('maxload', 1.5), lit: 'maxload', scene: 'maxload', look: {},
    fig: "O conjunto carregado até um cabo ceder",
  },
  {
    kicker: '2.5', title: "Sistemas tridimensionais", sub: "três equações, três incógnitas",
    body: `
      <p class="lede">No espaço, ΣF = 0 dá três equações, ΣF<sub>x</sub> = ΣF<sub>y</sub> = ΣF<sub>z</sub> = 0, o suficiente para três trações desconhecidas.</p>
      <p>Uma caixa de ${D.m} kg (<i>W</i> = ${f(D.W, 0)} N) pende do anel O por cabos até A (${D.A.join(', ')}) m, B (${D.B.join(', ')}) m e C (${D.C.join(', ')}) m. Escreva cada tração como <i>T</i> vezes o seu vetor unitário (capítulo 1.5): OA e OB têm 3 m de comprimento, OC, 5 m.</p>
      <div class="eq">${tex(String.raw`x:\ -\tfrac23 T_A + \tfrac23 T_B = 0`)}</div>
      <div class="eq">${tex(String.raw`y:\ -\tfrac13 T_A - \tfrac13 T_B + \tfrac35 T_C = 0`)}</div>
      <div class="eq">${tex(String.raw`z:\ \tfrac23 T_A + \tfrac23 T_B + \tfrac45 T_C - 981 = 0`)}</div>
      <p>Logo, <i>T</i><sub>A</sub> = <i>T</i><sub>B</sub>, depois <i>T</i><sub>C</sub> = (10/9)<i>T</i><sub>A</sub>, e (20/9)<i>T</i><sub>A</sub> = 981 N:</p>
      ${tbl(['cable', 'tension'], [['OA', `${f(D.TA, 2)} N`], ['OB', `${f(D.TB, 2)} N`], ['OC', `${f(D.TC, 2)} N`]])}`,
    cam: cam('threed', 1.8, { az: -30, el: 14, dist: 13 }), lit: 'threed', scene: 'threed', look: {},
    fig: "Uma caixa pendurada por três cabos",
  },
];

export const PLATES = {
  ring: { text: "O anel, solto: duas trações de cabo ao longo dos cabos e o peso pendurado abaixo. A soma delas é zero.",
    facts: () => [["<i>W</i> = <i>mg</i>", `${f(R.W, 0)} N`], ["<i>T</i><sub>1</sub>", `${f(R.T1)} N`], ["<i>T</i><sub>2</sub>", `${f(R.T2)} N`]] },
  spring: { text: "A força da mola é k vezes o alongamento. Enquanto uma mão ajuda a sustentar a carga, a mola se estica menos.",
    facts: s => { const p = M.springAt(M.T(s, 'spring')); return [["alongamento <i>s</i>", `${f(p.s, 3)} m`], ["força da mola <i>ks</i>", `${f(p.F)} N`], ['hand', `${f(p.hand)} N`]]; } },
  pulley: { text: "A tração é a mesma nos dois lados. O eixo suporta a soma vetorial delas.",
    facts: s => { const th = M.pulleyAt(M.T(s, 'pulley')); return [["<i>T</i>", `${f(P.W)} N`], ['θ', `${f(th, 0)}°`], ["carga no eixo", `${f(M.axleOf(th))} N`]]; } },
  solve: { text: "Três forças em equilíbrio, deslizadas ponta com origem, formam um triângulo fechado.",
    facts: () => [["<i>W</i>", `${f(R.W, 0)} N`], ["<i>T</i><sub>1</sub>", `${f(R.T1)} N`], ["<i>T</i><sub>2</sub>", `${f(R.T2)} N`]] },
  maxload: { text: `Cada tração cresce junto com a carga. O cabo de 45° chega a ${M.CAP} N primeiro.`,
    facts: s => { const m = M.loadAt(M.T(s, 'maxload')), W = m * M.G; return [['mass', `${f(m, 0)} kg`], ["<i>T</i><sub>1</sub>", `${f(M.K1 * W, 0)} N`], ["<i>T</i><sub>2</sub>", `${f(M.K2 * W, 0)} N`]]; } },
  threed: { text: "Três cabos no espaço seguram o anel. Cada tração atua ao longo do seu cabo.",
    facts: () => [["<i>T</i><sub>A</sub>", `${f(D.TA, 2)} N`], ["<i>T</i><sub>B</sub>", `${f(D.TB, 2)} N`], ["<i>T</i><sub>C</sub>", `${f(D.TC, 2)} N`]] },
};
