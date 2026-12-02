// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every count, chance and amount comes from model.js (the toy blocks are mined there for real).
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const n0 = v => v.toLocaleString('en-US');
const pc = (v, d = 1) => `${(100 * v).toFixed(d)}%`;
const at = (s, k) => M.T(s, k);
const W = M.WINDOWS;

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Prova de trabalho", sub: "acordo comprado com computação",
    body: `
      <p class="lede">Quem pode adicionar o próximo bloco? Se fosse “quem pedir”, um atacante poderia criar um milhão de nós falsos e superar todos em votos (um <b>ataque Sybil</b>). O Bitcoin, em vez disso, pede algo que não pode ser falsificado: <b>computação</b>.</p>
      <p>Para criar um bloco, um <b>minerador</b> precisa achar um cabeçalho cujo hash esteja abaixo de um <b>alvo</b>. Como os hashes parecem aleatórios (e o SHA-256 é adequado a quebra-cabeças, 1.6), a única maneira é tentar: mudar o <b>nonce</b>, calcular o hash, comparar, repetir.</p>
      <p>Na figura, cada tentativa cai em algum ponto da faixa de todos os hashes possíveis. O alvo admite apenas hashes que começam com ${M.ZEROS} dígitos hexadecimais zero, uma chance de 1 em 16<sup>${M.ZEROS}</sup> = ${n0(M.EXPECT)} por tentativa. Este bloco de brinquedo foi encontrado na tentativa ${n0(M.MINED[0].tries)}:</p>
      ${pre([`${M.MINED[0].data}${M.MINED[0].nonce}`, `→ ${M.MINED[0].hash}`], { r: [1] })}
      <p>Achar o nonce exigiu ${n0(M.MINED[0].tries)} hashes; conferi-lo exige um. Essa assimetria é o ponto central: um bloco é caro de criar e barato de verificar. O capítulo trata da dificuldade (4.1), do tempo (4.2), do reajuste (4.3), das bifurcações (4.4), dos ataques (4.5) e da recompensa que paga tudo isso (4.6).</p>`,
    cam: { target: [ST.pow - 4, 1.6, 0], az: -4, el: 22, dist: 90 }, lit: 'target', look: {}, scene: 'pow',
    fig: "Tentativas caindo na faixa de todos os hashes",
  },
  {
    kicker: '4.1', title: "Alvo e dificuldade", sub: "quantas tentativas um bloco exige",
    body: `
      <p class="lede">Se um hash é um número aleatório de 0 a 2<sup>256</sup> − 1, a chance de uma tentativa cair abaixo do alvo <i>T</i> é cerca de <i>T</i>/2<sup>256</sup>. Então um bloco leva, em média,</p>
      <div class="eq">${tex(String.raw`\text{expected tries} = \frac{2^{256}}{T}`)}</div>
      <p>Cada dígito hexadecimal zero extra exigido divide <i>T</i> por 16 e multiplica o trabalho por 16. A figura minerou ${M.NBLK} blocos de brinquedo com ${M.ZEROS} zeros: as tentativas foram ${M.MINED.map(m => n0(m.tries)).join(', ')}, com média ${n0(Math.round(M.MEAN_TRIES))} contra o esperado ${n0(M.EXPECT)}. Cada tentativa é um novo lance de moeda, então alguns blocos saem rápido e outros levam muitas vezes a média.</p>
      <p>O Bitcoin expressa o alvo no campo <b>bits</b> de 4 bytes do cabeçalho. A <b>dificuldade</b> <i>D</i> o compara com o alvo mais fácil permitido (dificuldade 1, bits 0x1d00ffff), que leva cerca de 2<sup>32</sup> ≈ ${n0(Math.round(M.D1_TRIES / 1e6) * 1e6)} tentativas. Com dificuldade <i>D</i>, um bloco leva cerca de <i>D</i> × 2<sup>32</sup> hashes.</p>
      <p>A mineração hoje é feita por chips especiais (ASICs) que só calculam o SHA-256 duplo, organizados em <b>pools</b> que dividem a recompensa pelo trabalho que cada membro demonstra.</p>`,
    cam: { target: [ST.tries, 3.8, -1], az: -2, el: 6, dist: 52 }, lit: 'triebars', look: {}, scene: 'tries',
    fig: "Seis blocos de brinquedo, minerados: tentativas por bloco",
  },
  {
    kicker: '4.2', title: "Os tempos entre blocos são aleatórios", sub: "uma espera exponencial",
    body: `
      <p class="lede">Milhões de tentativas independentes por segundo, cada uma com uma chance minúscula, formam um <b>processo de Poisson</b>: os blocos chegam ao acaso a uma taxa média. A espera pelo próximo bloco é <b>exponencial</b>.</p>
      <div class="eq">${tex(String.raw`P(\text{wait} > t) = e^{-t/${M.MEAN}}`)}</div>
      <p>Com média de ${M.MEAN} minutos, a chance de esperar mais de 30 minutos é e<sup>−3</sup> ≈ ${pc(M.P30)}, então isso acontece várias vezes por dia. Um bloco em menos de um minuto depois do anterior tem chance de 1 − e<sup>−0.1</sup> ≈ ${pc(M.P1)}. Metade de todas as esperas é menor que ${M.MEDIAN.toFixed(1)} minutos (${M.MEAN} ln 2), a mediana.</p>
      <p>O processo não tem memória: se nenhum bloco chegou nos últimos 20 minutos, a espera esperada a partir de agora continua sendo ${M.MEAN} minutos. Os mineradores não estão “perto” de um bloco; cada tentativa começa do zero.</p>
      <p>Essa aleatoriedade é o que torna a loteria justa: um minerador com 5% do poder de hash encontra cerca de 5% dos blocos, sem que ninguém coordene de quem é a vez.</p>`,
    cam: { target: [ST.expo, 3.4, -1], az: -2, el: 6, dist: 50 }, lit: 'tail', look: {}, scene: 'expo',
    fig: "Minutos até o próximo bloco",
  },
  {
    kicker: '4.3', title: "Reajuste", sub: "mantendo os blocos a dez minutos de distância",
    body: `
      <p class="lede">Mais mineradores significam mais hashes por segundo, então os blocos chegam mais rápido. A cada ${n0(M.WINDOW)} blocos, cada nó recalcula o alvo para que os próximos ${n0(M.WINDOW)} blocos levem duas semanas (${n0(M.WINDOW)} × ${M.MEAN} minutos = ${n0(M.WINDOW_MIN)} minutos).</p>
      <div class="eq">${tex(String.raw`D_\text{new} = D_\text{old} \times \frac{${M.WINDOW_MIN.toLocaleString('en-US').replace(',', '{,}')}\ \text{min}}{\text{actual minutes}}`)}</div>
      <p>Os minutos reais são os que os últimos ${n0(M.WINDOW)} blocos levaram. A mudança é limitada a um fator de ${M.CLAMP} para cima ou para baixo. Na figura, o poder de hash sobe um quarto na janela 3: os blocos chegam a cada ${W[2].interval.toFixed(0)} minutos. O reajuste eleva a dificuldade a ${W[3].d.toFixed(2)} e o intervalo volta a ${W[3].interval.toFixed(0)}. Quando o poder de hash cai para ${M.POWER[5]} do inicial na janela 6, os blocos ficam mais lentos, com ${W[5].interval.toFixed(1)} minutos, até o próximo reajuste.</p>
      ${tbl(['window', "poder de hash", 'difficulty', "minutos por bloco"], W.map((w, i) => [i + 1, `×${w.h}`, w.d.toFixed(2), w.interval.toFixed(1)]))}
      <p>Todo nó calcula o mesmo novo alvo a partir dos carimbos de tempo da cadeia, então ninguém precisa anunciá-lo.</p>`,
    cam: { target: [ST.retarget, 3.4, -1], az: -2, el: 6, dist: 52 }, lit: 'interval', look: {}, scene: 'retarget',
    fig: "A dificuldade alcançando o poder de hash",
  },
  {
    kicker: '4.4', title: "Bifurcações e a cadeia mais pesada", sub: "dois blocos ao mesmo tempo",
    body: `
      <p class="lede">Às vezes dois mineradores encontram um bloco na mesma altura com segundos de diferença. Cada bloco se espalha por parte da rede, e os nós discordam sobre qual é o bloco mais recente: uma <b>bifurcação</b> (fork).</p>
      <p>A regra que resolve isso: siga a cadeia com o <b>maior trabalho acumulado</b> (informalmente, a cadeia mais longa). Os mineradores continuam minerando sobre o bloco que viram primeiro. Quando o próximo bloco é encontrado sobre A, o ramo de A tem mais trabalho, e todos os nós passam para ele.</p>
      <p>O bloco B fica <b>obsoleto</b> (muitas vezes chamado de órfão). Seu minerador perde a recompensa, e suas transações voltam para a mempool; a maioria também estava em A e já está confirmada.</p>
      <p>Portanto, o bloco mais recente ainda não é definitivo. Cada bloco construído sobre ele torna uma troca menos provável; a profundidade de um bloco é o seu número de <b>confirmações</b>.</p>
      <p>Uma mudança de regra que os nós antigos ainda aceitam é um <b>soft fork</b> (SegWit, 2017); uma que eles rejeitam é um <b>hard fork</b>, que pode dividir uma cadeia.</p>`,
    cam: { target: [ST.fork + 3, 0.6, 0], az: -4, el: 44, dist: 76 }, lit: 'blockB', look: {}, scene: 'fork',
    fig: "Uma bifurcação resolvida pelo bloco seguinte",
  },
  {
    kicker: '4.5', title: "Confirmações e o ataque de 51%", sub: "qual profundidade é segura?",
    body: `
      <p class="lede">Para reverter um pagamento, um atacante precisa construir em segredo uma cadeia mais longa que o deixe de fora, partindo de antes dele, e ultrapassar a cadeia honesta. Com uma fatia <i>q</i> do poder de hash contra a honesta <i>p</i> = 1 − <i>q</i>, a corrida é um passeio aleatório.</p>
      <p>Se <i>q</i> &lt; <i>p</i>, a chance de algum dia alcançar a cadeia partindo de <i>z</i> blocos atrás é (<i>q</i>/<i>p</i>)<sup><i>z</i></sup>; o white paper do Bitcoin acrescenta o progresso do atacante enquanto o comerciante espera e obtém esta tabela para <i>q</i> = 0.1:</p>
      ${tbl(['z', 'P(attacker catches up)'], M.QTABLE.map(([z, p]) => [z, p.toFixed(7)]))}
      <p>As chances caem exponencialmente a cada confirmação. Para ficar abaixo de 0.1%, um comerciante precisa de <i>z</i> = ${M.Z01[0][1]} contra 10% do poder de hash e de <i>z</i> = ${M.Z01[1][1]} contra 30%. A regra prática mais comum é 6 confirmações, cerca de uma hora.</p>
      <p>Se <i>q</i> ≥ ½, o atacante sempre acaba alcançando: um <b>ataque de 51%</b>. Mesmo assim, ele só pode reverter ou censurar as próprias transações e as recentes de outras pessoas; não pode forjar assinaturas para gastar as moedas de terceiros.</p>`,
    cam: { target: [ST.race, 3.8, -1], az: -2, el: 6, dist: 50 }, lit: 'odds', look: {}, scene: 'race',
    fig: "As chances do atacante por profundidade",
  },
  {
    kicker: '4.6', title: "Recompensas e a oferta", sub: "por que alguém minera",
    body: `
      <p class="lede">A primeira transação de cada bloco, a <b>coinbase</b>, não tem entradas: ela paga ao minerador o <b>subsídio do bloco</b> (moedas novas) mais todas as taxas do bloco.</p>
      <p>O subsídio começou em 50 moedas e cai pela metade a cada ${n0(M.HALVING)} blocos, cerca de a cada ${M.YEARS_PER_ERA.toFixed(0)} anos: para ${M.HALVINGS.map(([y, s]) => `${s} in ${y}`).join(', ')}. Somando todas as eras em satoshis inteiros (cada redução arredonda para baixo), obtém-se o total que existirá algum dia:</p>
      ${pre([`${M.supplyStr} coins`], { b: [0] })}
      <p>logo abaixo de 21 milhões. O subsídio chega a zero depois de ${M.ERAS.length - 1} reduções, por volta do ano 2140; depois disso, os mineradores são pagos apenas pelas taxas.</p>
      <p>A recompensa é o que faz da mineração honesta a melhor estratégia: um minerador com a maior parte do poder de hash ganha mais estendendo a cadeia do que a atacando, já que um ataque minaria o valor das próprias recompensas. As moedas novas só podem ser gastas depois de mais 100 blocos, então a recompensa de um bloco que acaba obsoleto nunca é gasta.</p>`,
    cam: { target: [ST.supply - 0.5, 3.6, -1], az: -2, el: 6, dist: 70 }, lit: 'subsidy', look: {}, scene: 'supply',
    fig: "O subsídio caindo pela metade, a oferta se estabilizando",
  },
];

export const PLATES = {
  miner: { text: "Um minerador: monta um cabeçalho e depois calcula o seu hash com nonce após nonce.", facts: s => [['nonce', M.TRIES[M.powAt(at(s, 'pow')).k].nonce]] },
  hashes: { text: "Todos os hashes possíveis, do menor ao maior. Cada tentativa cai em algum lugar ao acaso.", facts: s => [["esta tentativa", `${M.TRIES[M.powAt(at(s, 'pow')).k].hash.slice(0, 12)}…`]] },
  target: { text: `O alvo: só contam os hashes abaixo dele. Aqui, 1 em ${n0(M.EXPECT)} tentativas.`, facts: () => [["zeros necessários", M.ZEROS], ["chance por tentativa", `1 em ${n0(M.EXPECT)}`]] },
  triebars: { text: "Quantos nonces cada bloco de brinquedo exigiu. Cada tentativa é independente, então as contagens variam muito.", facts: () => M.MINED.map((m, i) => [`block ${i + 1}`, n0(m.tries)]) },
  expect: { text: "O número esperado de tentativas: 16 para cada dígito hexadecimal zero exigido.", facts: () => [['expected', n0(M.EXPECT)], ["média aqui", n0(Math.round(M.MEAN_TRIES))]] },
  density: { text: `A densidade exponencial da espera pelo próximo bloco, com média de ${M.MEAN} minutos.`, facts: () => [['median', `${M.MEDIAN.toFixed(1)} min`]] },
  tail: { text: "A área sombreada: a chance de esperar mais que t.", facts: s => { const x = M.expoAt(at(s, 'expo')).x; return [['t', `${x.toFixed(0)} min`], ['chance', pc(M.pLonger(x))]]; } },
  interval: { text: "Minutos por bloco em cada janela de 2016 blocos.", facts: () => W.map((w, i) => [`window ${i + 1}`, `${w.interval.toFixed(1)} min`]) },
  power: { text: "Poder de hash total, relativo à primeira janela.", facts: () => M.POWER.map((h, i) => [`window ${i + 1}`, `×${h}`]) },
  mainchain: { text: "A cadeia acordada até a bifurcação.", facts: () => [['height', M.FORK_H]] },
  blockA: { text: "Bloco A: o ramo que recebe o próximo bloco e, por isso, vence.", facts: () => [['status', "na cadeia"]] },
  blockB: { text: "Bloco B: válido, mas no ramo com menos trabalho. Suas transações voltam para a mempool.", facts: () => [['status', 'stale']] },
  next: { text: "O próximo bloco, construído sobre A: o ramo de A agora tem mais trabalho acumulado.", facts: () => [['height', M.FORK_H + 2]] },
  odds: { text: "A fórmula de Nakamoto: a chance de um atacante com fatia q algum dia ultrapassar partindo de z blocos atrás.", facts: s => { const z = Math.round(M.raceAt(at(s, 'race')).z); return M.QS.map(q => [`q = ${q}, z = ${z}`, M.catchUp(q, z).toFixed(6)]); } },
  zdot: { text: "A profundidade escolhida pelo comerciante: quantos blocos sobre o pagamento.", facts: s => [['z', Math.round(M.raceAt(at(s, 'race')).z)]] },
  subsidy: { text: "Moedas novas por bloco: 50, caindo pela metade a cada 210,000 blocos.", facts: () => M.ERAS.slice(0, 6).map((e, i) => [`era ${i + 1}`, e.sub / M.SAT]) },
  total: { text: "Todas as moedas já emitidas, somadas em satoshis inteiros.", facts: () => [['limit', M.supplyStr]] },
};
