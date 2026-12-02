// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every count, bound and duration comes from model.js (the proposers are drawn there for real).
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const n0 = v => v.toLocaleString('en-US');
const pc = (v, d = 1) => `${(100 * v).toFixed(d)}%`;
const at = (s, k) => M.T(s, k);

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Prova de participação", sub: "acordo comprado com um depósito",
    body: `
      <p class="lede">A prova de trabalho faz os votos custarem eletricidade. A <b>prova de participação</b> (proof of stake) faz os votos custarem dinheiro que fica bloqueado e pode ser tomado: um validador deposita moedas (sua <b>participação</b>, ou stake) e é escolhido para propor blocos em proporção a ela.</p>
      <p>A figura sorteia um proponente para cada um dos ${M.SLOTS} slots calculando o hash do número do slot com uma semente aleatória compartilhada e vendo em qual faixa de participação o resultado cai. O validador 6 detém ${M.STAKES[5]} dos ${M.TOTAL} ETH em stake (${pc(M.STAKES[5] / M.TOTAL, 2)}), então sua parte justa é ${(M.SLOTS * M.STAKES[5] / M.TOTAL).toFixed(0)} slots; ele foi sorteado ${M.COUNTS[5]} vezes.</p>
      <p>Todo nó pode repetir o sorteio, então todos concordam sobre quem propõe em seguida. O Ethereum mistura aleatoriedade nova a cada época (RANDAO) para que a ordem não possa ser conhecida com muita antecedência.</p>
      <p>Escolher um proponente é a parte fácil. O restante do capítulo trata de como um conjunto de validadores, alguns possivelmente desonestos, concorda sobre uma cadeia: tolerância a falhas (5.1), quóruns (5.2), rodadas de votos (5.3), a finalidade do Ethereum (5.4), o slashing (5.5) e a Merge (5.6).</p>`,
    cam: { target: [ST.select - 3, 3, 0], az: -4, el: 18, dist: 64 }, lit: 'counts', look: {}, scene: 'select',
    fig: "Proponentes sorteados por participação",
  },
  {
    kicker: '5.1', title: "Tolerância a falhas bizantinas", sub: "concordar quando alguns nós mentem",
    body: `
      <p class="lede">Um nó que falha simplesmente fica em silêncio. Um nó <b>bizantino</b> pode fazer qualquer coisa: mentir, enviar valores diferentes para nós diferentes ou conspirar. O nome vem do artigo de 1982 de Lamport, Shostak e Pease sobre generais que precisam concordar com um plano quando alguns são traidores.</p>
      <p>O resultado deles: com <i>f</i> nós bizantinos, só é possível chegar a um acordo se houver pelo menos</p>
      <div class="eq">${tex(String.raw`n \ge 3f + 1`)}</div>
      <p>nós no total. Na figura, ${M.BFT_N} nós toleram ${M.BFT_F} mentiroso. O mentiroso envia A para alguns e B para outros, mas cada nó honesto ouve A dos demais nós honestos e segue a maioria.</p>
      ${tbl(["nós n", "mentirosos tolerados f", 'quorum'], M.NTABLE.slice(0, 3).map(([n, f, q]) => [n, f, q]))}
      <p>Um <b>quórum</b>, o número de votos iguais necessários para agir, é 2<i>f</i> + 1. As cadeias de prova de participação contam participação (stake), não nós: são seguras enquanto menos de um terço dela for bizantina.</p>`,
    cam: { target: [ST.bft - 2, 1.6, 0], az: -4, el: 40, dist: 50 }, lit: 'traitor', look: {}, scene: 'bft',
    fig: "Um mentiroso entre quatro",
  },
  {
    kicker: '5.2', title: "Os quóruns se sobrepõem", sub: "por que dois terços é o número mágico",
    body: `
      <p class="lede">Por que um quórum de 2<i>f</i> + 1? Porque dois quóruns quaisquer precisam compartilhar um nó honesto, de modo que nunca possam aprovar dois blocos conflitantes.</p>
      <p>Dois quóruns de tamanho <i>q</i> entre <i>n</i> compartilham pelo menos 2<i>q</i> − <i>n</i> membros. Com <i>n</i> = ${M.QN} e <i>q</i> = ${M.QQ}, isso dá ${M.minOverlap(M.QN)} = <i>f</i> + 1. No máximo <i>f</i> = ${M.QF} deles são bizantinos, então pelo menos um validador honesto assinou os dois, e um validador honesto nunca assina dois blocos conflitantes.</p>
      <div class="eq">${tex(String.raw`2(2f+1) - (3f+1) = f + 1`)}</div>
      <p>Com um quórum menor, a interseção poderia ser toda bizantina, e as duas metades da rede poderiam finalizar, cada uma, um bloco diferente. Essa divisão é uma falha de <b>segurança</b> (safety).</p>
      <p>O preço é a <b>vivacidade</b> (liveness): se mais de <i>f</i> validadores ficam offline, nenhum quórum se forma e a cadeia para de finalizar até que eles voltem. Os sistemas BFT preferem parar a bifurcar.</p>`,
    cam: { target: [ST.overlap - 1.5, 1, 1], az: -4, el: 52, dist: 56 }, lit: 'both', look: {}, scene: 'overlap',
    fig: "Dois quóruns, uma interseção",
  },
  {
    kicker: '5.3', title: "Rodadas de votos", sub: "propor, preparar, confirmar",
    body: `
      <p class="lede">Protocolos BFT clássicos, como o PBFT (Castro e Liskov, 1999) e o Tendermint (2014), chegam a um acordo sobre cada bloco em rodadas de votos.</p>
      <p>Um <b>líder</b> propõe um bloco. Na <b>preparação</b> (prepare), cada validador diz a todos os outros que viu aquele bloco; com um quórum de mensagens iguais, ele sabe que os validadores honestos viram o mesmo. Na <b>confirmação</b> (commit), cada um diz a todos os outros que está pronto; com um quórum dessas mensagens, ele confirma. O bloco passa então a ser <b>final</b>: nenhuma bifurcação pode desfazê-lo.</p>
      <p>A figura conta as mensagens para ${M.RN} validadores: ${M.PHASES.map(([p, k]) => `${k} to ${p}`).join(', ')}, ${M.MSGS} no total. Fases de todos para todos crescem como <i>n</i><sup>2</sup>: 100 validadores precisariam de ${n0(M.msgs(100))} mensagens por bloco.</p>
      <p>Se o líder está com defeito ou em silêncio, um tempo limite aciona uma <b>troca de visão</b> (view change) para o líder seguinte. A prova de trabalho não tem rodadas nem um momento final, apenas um número crescente de confirmações; a finalidade do BFT é imediata, mas limita quantos validadores podem votar em cada bloco.</p>`,
    cam: { target: [ST.rounds, 0.2, 0.4], az: 0, el: 62, dist: 60 }, lit: 'prepare', look: {}, scene: 'rounds',
    fig: "Mensagens em uma rodada",
  },
  {
    kicker: '5.4', title: "A finalidade do Ethereum", sub: "slots, épocas e checkpoints",
    body: `
      <p class="lede">O Ethereum tem validadores demais para que todos votem em cada bloco. Por isso ele divide o tempo e espalha os votos.</p>
      <p>O tempo corre em <b>slots</b> de ${M.SLOT_S} segundos; cada um tem um proponente escolhido ao acaso. ${M.EPOCH_SLOTS} slots formam uma <b>época</b> de ${M.EPOCH_S} segundos (${M.EPOCH_MIN} minutos), e todo validador ativo vota uma vez por época.</p>
      <p>O primeiro slot de cada época é um <b>checkpoint</b>. Quando validadores que detêm dois terços do stake votam nele, ele é <b>justificado</b>; quando o checkpoint seguinte também é justificado, o primeiro é <b>finalizado</b>. Isso leva cerca de ${M.FINAL_EPOCHS} épocas, ${M.FINAL_MIN} minutos.</p>
      <p>Entre checkpoints finalizados, uma regra de escolha de bifurcação (LMD GHOST) escolhe a ponta da cadeia a partir dos votos mais recentes, de modo que os blocos continuam chegando a cada slot. Essa combinação, chamada Gasper, tem os blocos constantes de um protocolo de cadeia mais longa e a finalidade do BFT.</p>`,
    cam: { target: [ST.epochs + 1, 0.4, 0.4], az: 0, el: 54, dist: 70 }, lit: 'checkpoints', look: {}, scene: 'epochs',
    fig: "Épocas de 32 slots, checkpoints finalizados",
  },
  {
    kicker: '5.5', title: "Slashing", sub: "stake que pode ser tomado",
    body: `
      <p class="lede">Um nó bizantino na prova de trabalho desperdiça eletricidade. Na prova de participação, um validador que assina duas mensagens conflitantes sofre <b>slashing</b>: parte de seu depósito é destruída e ele é forçado a sair.</p>
      <p>Duas infrações levam a slashing: propor dois blocos diferentes para um mesmo slot e atestar de um modo que contradiz um voto anterior (um voto duplo, ou um voto que envolve outro). Ambas são provadas pelas próprias assinaturas do validador, então qualquer pessoa pode apresentar a prova.</p>
      <p>Na figura, os checkpoints conflitantes A e B têm, cada um, ${M.SQ} de ${M.SN} votos. Eles se sobrepõem em ${M.SBOTH.length} validadores, um terço, e todos eles assinaram os dois. Essa é a <b>segurança responsabilizável</b> (accountable safety): dois checkpoints finalizados conflitantes exigem que pelo menos um terço do stake quebre as regras de modo comprovável.</p>
      <p>Um validador penalizado espera ${n0(M.SLASH_EPOCHS)} épocas (cerca de ${M.SLASH_DAYS.toFixed(0)} dias) para sair, e sua penalidade cresce com quantos outros sofreram slashing nesse período: ${M.MULT} × a parte deles em todo o stake. Se um terço sofre slashing junto, perde quase tudo. Ativar um validador exige ${M.MIN_DEPOSIT} ETH; desde 2025, é possível manter até ${n0(M.MAX_EFFECTIVE)}.</p>`,
    cam: { target: [ST.slash, 1, 0], az: -4, el: 40, dist: 58 }, lit: 'slashed', look: {}, scene: 'slash',
    fig: "Um terço do stake assinou os dois",
  },
  {
    kicker: '5.6', title: "A Merge", sub: "da prova de trabalho para a prova de participação",
    body: `
      <p class="lede">O Ethereum foi lançado em 2015 com prova de trabalho. Em ${M.MERGE}, passou para a prova de participação sem parar: os blocos depois da troca continuam a mesma cadeia, com as mesmas contas e o mesmo histórico.</p>
      <p>Uma beacon chain de prova de participação funcionava em paralelo desde dezembro de 2020. Na Merge, os blocos da cadeia antiga deixaram de ser minerados e passaram a ser propostos pelos validadores da beacon chain, um por slot de ${M.SLOT_S} segundos.</p>
      <p>A Ethereum Foundation estima que a troca reduziu o consumo de energia da rede em cerca de ${M.ENERGY_CUT}%: validar exige um computador comum, não um galpão de equipamentos de mineração.</p>
      <p>A prova de participação tem problemas próprios. Chaves antigas que já não estão em stake não custam nada para serem usadas indevidamente, então um nó que ficou meses offline deve partir de um checkpoint recente em que confie (<b>subjetividade fraca</b>, weak subjectivity). E o stake tende a se concentrar em grandes serviços de staking, o que levanta dúvidas sobre o quanto a validação é de fato descentralizada.</p>`,
    cam: { target: [ST.merge + 4, 0.8, 0], az: -4, el: 30, dist: 84 }, lit: 'merge', look: {}, scene: 'merge',
    fig: "Blocos minerados, depois slots validados",
  },
];

export const PLATES = {
  validators: { text: "Validadores: cada um bloqueou um depósito. Cada moeda aqui vale 32 ETH.", facts: () => M.STAKES.map((s, i) => [`validator ${i + 1}`, `${s} ETH`]) },
  counts: { text: "Quantos slots cada validador foi sorteado para propor.", facts: s => { const c = M.countTo(M.selectAt(at(s, 'select')).n); return c.map((k, i) => [`validator ${i + 1}`, k]); } },
  fair: { text: "A parte justa: slots × stake ÷ stake total.", facts: s => { const n = M.selectAt(at(s, 'select')).n; return M.STAKES.map((sk, i) => [`validator ${i + 1}`, (n * sk / M.TOTAL).toFixed(1)]); } },
  proposer: { text: "O proponente deste slot: SHA-256 da semente e do número do slot, módulo o stake total.", facts: s => { const n = M.selectAt(at(s, 'select')).n; return [['slot', n], ['validator', M.PICKS[n - 1] + 1]]; } },
  honest: { text: "Os nós honestos enviam o mesmo valor a todos e seguem a maioria do que ouvem.", facts: () => [['nodes', M.BFT_N], ["mentirosos tolerados", M.BFT_F]] },
  traitor: { text: "Um nó bizantino: aqui ele diz A a alguns nós e B a outros.", facts: () => [['bound', "n ≥ 3f + 1"]] },
  messages: { text: "Cada nó envia seu valor aos outros três.", facts: () => [['messages', M.BFT_N * (M.BFT_N - 1)]] },
  ring: { text: `${M.QN} validadores, no máximo ${M.QF} deles bizantinos.`, facts: () => [['n', M.QN], ['f', M.QF], ['quorum', M.QQ]] },
  quorumA: { text: "Um quórum assinando o bloco A.", facts: () => [['size', M.QQ]] },
  quorumB: { text: "Um quórum assinando um bloco B conflitante.", facts: () => [['size', M.QQ]] },
  both: { text: "Os validadores nos dois quóruns: pelo menos f + 1, então pelo menos um honesto.", facts: () => [['overlap', M.QBOTH.length], ["Bizantinos no máximo", M.QF]] },
  lines: { text: "Um validador por linha; o tempo corre da esquerda para a direita. O validador 1 lidera esta rodada.", facts: () => [['validators', M.RN]] },
  propose: { text: "O líder envia seu bloco a todos.", facts: () => [['messages', M.PHASES[0][1]]] },
  prepare: { text: "Cada um diz a todos qual bloco viu.", facts: () => [['messages', M.PHASES[1][1]]] },
  commit: { text: "Cada um diz a todos que está pronto para confirmar. Um quórum dessas mensagens torna o bloco final.", facts: () => [['messages', M.PHASES[2][1]], ["total da rodada", M.MSGS]] },
  slots: { text: `Slots de ${M.SLOT_S} segundos, ${M.EPOCH_SLOTS} por época.`, facts: s => { const k = Math.floor(M.epochsAt(at(s, 'epochs')).slot); return [['slot', k], ['epoch', Math.floor(k / M.EPOCH_SLOTS) + 1]]; } },
  checkpoints: { text: "Checkpoints: justificados com dois terços do stake, finalizados quando o seguinte é justificado.", facts: s => { const k = M.epochsAt(at(s, 'epochs')).slot; return Array.from({ length: M.NEP }, (_, e) => [`epoch ${e + 1}`, M.status(e, k)]); } },
  stakers: { text: "Validadores com o mesmo stake.", facts: () => [['validators', M.SN], ['two-thirds', M.SQ]] },
  checkA: { text: "Checkpoint A, com dois terços dos votos.", facts: () => [['votes', M.SQ]] },
  checkB: { text: "Checkpoint B, conflitante com A, também com dois terços.", facts: () => [['votes', M.SQ]] },
  slashed: { text: "Validadores que assinaram os dois: comprovadamente desonestos, penalizados.", facts: () => [['slashed', `${M.SBOTH.length} of ${M.SN}`], ["penalidade de correlação", pc(M.corr(M.SBOTH.length / M.SN), 0)]] },
  powchain: { text: "Blocos minerados por prova de trabalho, como o Ethereum funcionou desde 2015.", facts: () => [['until', M.MERGE]] },
  poschain: { text: "Blocos propostos por validadores, um por slot.", facts: () => [['slot', `${M.SLOT_S} s`]] },
  merge: { text: `A Merge, ${M.MERGE}: a mesma cadeia, agora acordada por stake.`, facts: () => [["energia economizada", `cerca de ${M.ENERGY_CUT}%`]] },
};
