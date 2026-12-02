// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const W = M.WX, T = M.TEST, R = M.RUIN;
const MG = M.GAMES.length;

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Probabilidade condicional", sub: "atualizando o que você sabe",
    body: `
      <p class="lede">Um carro está atrás de uma de três portas e há bodes atrás das outras duas. Você escolhe uma porta. O apresentador, que sabe onde está o carro, abre outra porta e mostra um bode. Você deve trocar?</p>
      <p>A maioria das pessoas diz que não faz diferença: sobraram duas portas, então deve ser 50–50. Quando Marilyn vos Savant respondeu em uma coluna de revista, em 1990, que trocar ganha 2/3 das vezes, milhares de leitores escreveram dizendo que ela estava errada. Ela estava certa.</p>
      <p>A figura joga o jogo várias e várias vezes. Ficar só ganha quando a primeira escolha estava certa, o que acontece 1/3 das vezes. Nestas ${MG} partidas, ficar ganhou ${M.winsSoFar(MG - 1, 'stayWins')} e trocar ganhou ${M.winsSoFar(MG - 1, 'switchWins')}.</p>
      <p>A escolha do apresentador traz informação, e a <b>probabilidade condicional</b> é a forma como a informação muda as probabilidades. Este capítulo a define e depois constrói suas duas grandes ferramentas, a <b>lei da probabilidade total</b> e a <b>regra de Bayes</b>, e as usa em testes de rastreamento, no significado de independência e na chance de um apostador falir.</p>`,
    cam: { target: [ST.monty - 0.6, 2.6, 0], az: -6, el: 5, dist: 39 }, lit: 'tally', look: {}, scene: 'monty',
    fig: "Ficar ou trocar?",
  },
  {
    kicker: '2.1', title: "A definição", sub: "a probabilidade de A, dado B",
    body: `
      <p class="lede">Se P(B) > 0, a <b>probabilidade condicional</b> de A dado B é</p>
      <div class="eq">${tex(String.raw`P(A \mid B) = \frac{P(A \cap B)}{P(B)}`)}</div>
      <p>Saber que B aconteceu elimina todo resultado fora de B. O que sobra de A é A ∩ B, e dividir por P(B) faz as probabilidades dentro de B voltarem a somar 1. P(· | B) é uma função de probabilidade por si só: ela satisfaz os três axiomas.</p>
      <p><b>Dois filhos.</b> Uma família tem dois filhos, cada um menina ou menino com probabilidade 1/2, de forma independente. Os quatro resultados (mais velho, mais novo) BB, BG, GB, GG são igualmente prováveis.</p>
      <p>Dado que <i>pelo menos um</i> é menina, sobram três resultados (BG, GB, GG), e</p>
      <div class="eq">${tex(String.raw`P(\text{both girls} \mid \text{at least one girl}) = \frac{1/4}{3/4} = \frac{1}{3}`)}</div>
      <p>Dado que o <i>mais velho</i> é menina, sobram apenas GB e GG, e a resposta é 1/2. As duas notícias parecem iguais, mas condicionam em eventos diferentes. A figura sorteia famílias ao acaso e guarda as duas frações; elas se estabilizam perto de 1/3 e 1/2.</p>
      <p><b>A regra da multiplicação.</b> Reorganizada, a definição diz que P(A ∩ B) = P(B) P(A | B). Para mais eventos, P(A<sub>1</sub> ∩ A<sub>2</sub> ∩ A<sub>3</sub>) = P(A<sub>1</sub>) P(A<sub>2</sub> | A<sub>1</sub>) P(A<sub>3</sub> | A<sub>1</sub> ∩ A<sub>2</sub>). Tirar dois ases de um baralho: (4/52)(3/51) = 1/221.</p>`,
    cam: { target: [ST.kids, 3.0, 0], az: 0, el: 3, dist: 31 }, lit: 'gg', look: {}, scene: 'kids',
    fig: "Dado o quê?",
  },
  {
    kicker: '2.2', title: "A lei da probabilidade total", sub: "divida o problema em casos",
    body: `
      <p class="lede">Se B<sub>1</sub>, …, B<sub><i>n</i></sub> formam uma partição de S (são disjuntos e um deles tem de acontecer), qualquer probabilidade pode ser encontrada caso a caso:</p>
      <div class="eq">${tex(String.raw`P(A) = \sum_{i=1}^n P(A \mid B_i)\, P(B_i)`)}</div>
      <p>Cada termo é P(A ∩ B<sub><i>i</i></sub>), a parte de A no <i>i</i>-ésimo caso, e os casos não se sobrepõem.</p>
      <p><b>Exemplo.</b> Nas manhãs de uma pessoa que se desloca ao trabalho, o tempo está limpo, chuvoso ou com neve com probabilidades ${W.p.join(', ')}. Ela se atrasa com probabilidade ${W.late.join(', ')} em cada um.</p>
      ${tbl(['weather', ...W.names], [['P(weather)', ...W.p], ['P(late | weather)', ...W.late], ['P(late ∩ weather)', ...M.JOINT.map(j => f(j, 3))]])}
      <div class="eq">${tex(String.raw`\begin{aligned}P(\text{late}) &= ${W.p.map((p, i) => `(${p})(${W.late[i]})`).join(' + ')} \\ &= ${M.JOINT.map(j => f(j, 3)).join(' + ')} = ${f(M.P_LATE, 3)}\end{aligned}`)}</div>
      <p>Na figura, o quadrado unitário é dividido em faixas tão largas quanto cada P(tempo), e cada bloco vermelho tem a altura de P(atraso | tempo). Sua área é o produto, então a área vermelha total é P(atraso). Os dias caem no quadrado ao acaso; a fração que cai no vermelho se aproxima de ${f(M.P_LATE, 3)}.</p>
      <p>Condicionar é a principal forma de calcular probabilidades difíceis: encontre a coisa certa para condicionar, e cada caso fica fácil.</p>`,
    cam: { target: [ST.mosaic + 0.4, 3.4, 0], az: 0, el: 3, dist: 37 }, lit: 'late', look: {}, scene: 'mosaic',
    fig: "Caso a caso",
  },
  {
    kicker: '2.3', title: "A regra de Bayes", sub: "transformando P(B | A) em P(A | B)",
    body: `
      <p class="lede">P(A | B) e P(B | A) são números diferentes. A <b>regra de Bayes</b> converte um no outro:</p>
      <div class="eq">${tex(String.raw`P(A \mid B) = \frac{P(B \mid A)\,P(A)}{P(B)}`)}</div>
      <p>O denominador costuma vir da lei da probabilidade total. Nas manhãs da pessoa que se atrasa, P(neve | atraso) = ${f(M.JOINT[2], 3)}/${f(M.P_LATE, 3)} = ${f(M.POST[2], 3)}: a neve aparece em apenas ${f(100 * W.p[2], 0)}% das manhãs, mas em ${f(100 * M.POST[2], 0)}% das manhãs com atraso.</p>
      <p><b>Um teste de rastreamento.</b> ${f(100 * T.prev, 0)}% das pessoas têm uma doença. Um teste encontra ${f(100 * T.sens, 0)}% dos casos (sua sensibilidade) e libera corretamente ${f(100 * T.spec, 0)}% das pessoas saudáveis (sua especificidade). Alguém testa positivo. Qual a chance de estar doente?</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(D \mid +) &= \frac{(${T.sens})(${T.prev})}{(${T.sens})(${T.prev}) + (${f(1 - T.spec)})(${f(1 - T.prev)})} \\ &= \frac{${f(T.sens * T.prev, 4)}}{${f(M.P_POS, 4)}} \approx ${f(M.PPV, 3)}\end{aligned}`)}</div>
      <p>Só cerca de 1 em 6. Nas ${T.people.toLocaleString('en-US')} pessoas da figura, ${M.SICK} estão doentes e ${M.TP} delas testam positivo; mas ${M.FP} das ${T.people - M.SICK} pessoas saudáveis também testam. Os positivos que estão doentes: ${M.TP}/${M.TP + M.FP}. Quando uma condição é rara, os falsos positivos superam os verdadeiros. Confundir P(+ | D) = ${T.sens} com P(D | +) é chamado de <b>falácia do promotor</b> quando acontece em um tribunal.</p>
      <p><b>Forma em chances.</b> Chances a posteriori = chances a priori × razão de verossimilhança. As chances a priori são 1 : ${Math.round(1 / M.PRIOR_ODDS)}; um positivo tem razão de verossimilhança ${T.sens}/${f(1 - T.spec)} = ${Math.round(M.LR)}, então as chances passam a ${Math.round(M.LR)} : ${Math.round(1 / M.PRIOR_ODDS)}, que é ${f(M.PPV, 3)}. Um segundo positivo em um teste independente multiplica por ${Math.round(M.LR)} de novo: P(D) sobe para ${f(M.PPV2, 3)}.</p>`,
    cam: { target: [ST.screen + 1.6, 1.3, 0], az: 0, el: 3, dist: 48 }, lit: 'tp', look: {}, scene: 'screen',
    fig: "Duas mil pessoas",
  },
  {
    kicker: '2.4', title: "Independência", sub: "quando saber B não diz nada sobre A",
    body: `
      <p class="lede">Os eventos A e B são <b>independentes</b> se P(A ∩ B) = P(A) P(B). Quando P(B) > 0, isso equivale a P(A | B) = P(A): saber B não muda a chance de A.</p>
      <p>Independência não é o mesmo que ser disjunto. Eventos disjuntos com probabilidades positivas são tão dependentes quanto possível: se um acontece, o outro não pode acontecer.</p>
      <p>Se A e B são independentes, também são A e B<sup>c</sup>, A<sup>c</sup> e B, e A<sup>c</sup> e B<sup>c</sup>.</p>
      <p><b>Três eventos</b> são independentes só se todo par é <i>e</i> P(A ∩ B ∩ C) = P(A) P(B) P(C). Pares não bastam. Lance uma moeda justa duas vezes. Seja A “o primeiro é cara”, B “o segundo é cara” e C “os dois lançamentos coincidem”. Cada um tem probabilidade 1/2, e cada par se encontra apenas em HH, com probabilidade 1/4 = (1/2)(1/2). Logo os eventos são independentes dois a dois. Mas os três acontecem juntos só em HH:</p>
      <div class="eq">${tex(String.raw`P(A \cap B \cap C) = \tfrac14 \neq \tfrac18 = P(A)\,P(B)\,P(C)`)}</div>
      <p>Saber A e B juntos determina C. A figura acende cada evento em sequência.</p>
      <p><b>Independência condicional.</b> A e B podem ser independentes dado C, mas não incondicionalmente, ou o contrário. Dois testes de rastreamento na mesma pessoa costumam ser modelados como independentes <i>dado</i> se a pessoa está doente (esse era o segundo positivo em 2.3). Sem essa condição eles são dependentes: um positivo em um torna mais provável um positivo no outro, porque torna a doença mais provável.</p>`,
    cam: { target: [ST.indep + 1.6, 3.4, 0], az: 0, el: 3, dist: 31 }, lit: 'evC', look: {}, scene: 'indep',
    fig: "Dois a dois não basta",
  },
  {
    kicker: '2.5', title: "O problema de Monty Hall", sub: "o que a escolha do apresentador diz a você",
    body: `
      <p class="lede">Três portas, um carro. Você escolhe a porta 1. O apresentador, que sabe onde está o carro, sempre abre uma porta que você não escolheu com um bode atrás, escolhendo ao acaso se puder abrir qualquer uma das duas. Você deve trocar?</p>
      <p><b>Pela lei da probabilidade total,</b> condicionando em onde está o carro (cada porta 1/3):</p>
      ${tbl(["carro atrás de", "apresentador abre", 'staying', 'switching'], [["porta 1 (sua escolha)", "2 ou 3", 'wins', 'loses'], ["porta 2", '3', 'loses', 'wins'], ["porta 3", '2', 'loses', 'wins']])}
      <div class="eq">${tex(String.raw`P(\text{win by switching}) = 0 \cdot \tfrac13 + 1 \cdot \tfrac13 + 1 \cdot \tfrac13 = \tfrac23`)}</div>
      <p><b>Pela regra de Bayes,</b> digamos que o apresentador abra a porta 3. Se o carro está atrás da porta 1, ele abre a 3 com probabilidade 1/2; se está atrás da porta 2, ele precisa abrir a 3. Então P(apresentador abre 3) = (1/2)(1/3) + (1)(1/3) + 0 = 1/2, e</p>
      <div class="eq">${tex(String.raw`P(\text{car behind 2} \mid \text{opens 3}) = \frac{1 \cdot \frac13}{\frac12} = \frac23`)}</div>
      <p>Sua primeira escolha estava certa com probabilidade 1/3, e nada que o apresentador faça muda isso, porque ele sempre pode abrir uma porta com bode. Os outros 2/3 se concentram na única porta que ele deixou fechada.</p>
      <p>A resposta depende das regras. Se o apresentador abrisse uma porta ao acaso e por acaso mostrasse um bode, trocar ganharia apenas 1/2 das vezes. Nas ${MG} partidas da figura, trocar ganhou ${M.winsSoFar(MG - 1, 'switchWins')} (${f(M.winsSoFar(MG - 1, 'switchWins') / MG, 3)}).</p>`,
    cam: { target: [ST.monty - 0.6, 2.6, 0], az: 0, el: 3, dist: 38 }, lit: 'pick', look: {}, scene: 'monty',
    fig: "Três portas",
  },
  {
    kicker: '2.6', title: "Análise do primeiro passo: a ruína do apostador", sub: "condicione no que acontece primeiro",
    body: `
      <p class="lede">Um apostador com $<i>i</i> aposta $1 por vez, ganhando cada aposta com probabilidade <i>p</i>, e para ao chegar a $<i>N</i> ou a $0. Qual a chance de chegar a $<i>N</i>?</p>
      <p>Chame-a de <i>p</i><sub><i>i</i></sub>. Condicione na primeira aposta: ela é ganha (probabilidade <i>p</i>) ou perdida (<i>q</i> = 1 − <i>p</i>), e depois dela o jogo recomeça de $<i>i</i> + 1 ou de $<i>i</i> − 1:</p>
      <div class="eq">${tex(String.raw`p_i = p\,p_{i+1} + q\,p_{i-1}, \qquad p_0 = 0,\; p_N = 1`)}</div>
      <p>Esta é uma equação de diferenças, e sua solução é</p>
      <div class="eq">${tex(String.raw`p_i = \begin{cases} \dfrac{i}{N} & p = \tfrac12 \\[2ex] \dfrac{1 - (q/p)^i}{1 - (q/p)^N} & p \neq \tfrac12 \end{cases}`)}</div>
      <p><b>Roleta.</b> Uma aposta no vermelho ganha com probabilidade 18/38 em uma roleta americana (18 casas vermelhas de 38). Começando com $${R.i} e mirando $${R.N}, a chance de atingir a meta é ${f(M.P_RED, 3)}, contra ${f(M.P_FAIR, 2)} para uma moeda justa. Uma pequena vantagem por aposta vira uma grande vantagem ao longo de muitas apostas. Na figura, ${M.WALKS.filter(w => w.at(-1) === R.N).length} dos ${R.paths} apostadores chegam a $${R.N}.</p>
      <p>Mesmo um jogo justo demora: o número esperado de apostas é <i>i</i>(<i>N</i> − <i>i</i>) = ${M.DUR_FAIR}. E contra um adversário com dinheiro ilimitado (<i>N</i> → ∞), um apostador em um jogo justo vai à ruína com probabilidade 1.</p>`,
    cam: { target: [ST.ruin - 1.3, 3.4, 0], az: 0, el: 3, dist: 41 }, lit: 'walks', look: {}, scene: 'ruin',
    fig: "Vermelho na roleta",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const kn = s => M.kidsN(M.clk(s, 'kids'));
export const PLATES = {
  // kids
  gg: { text: "Ambas as crianças meninas: uma das quatro famílias igualmente prováveis.", facts: () => [['P(GG)', '1/4'], ['P(GG | at least one G)', '1/3'], ['P(GG | elder G)', '1/2']] },
  given1: { text: "Dado pelo menos uma menina: BB é eliminada, restam três famílias, e GG é uma delas.", facts: s => { const [a, b] = M.share(kn(s), M.atLeastOne); return [["famílias que atendem", `${b}`], ["GG entre elas", `${a}`], ['exact', '1/3']]; } },
  given2: { text: "Dado que a mais velha é menina: restam apenas GB e GG.", facts: s => { const [a, b] = M.share(kn(s), M.elderGirl); return [["famílias que atendem", `${b}`], ["GG entre elas", `${a}`], ['exact', '1/2']]; } },
  family: { text: "Uma família sorteada ao acaso, marcada nos dois painéis.", facts: s => [['family', `${kn(s)}`], ['children', M.famWord(M.FAM[M.FAMS[kn(s) - 1]])]] },
  // mosaic
  strips: { text: "O tempo particiona as manhãs: exatamente um entre limpo, chuva e neve acontece.", facts: () => W.names.map((n, i) => [`P(${n})`, `${W.p[i]}`]) },
  late: { text: "Cada bloco vermelho tem altura P(atraso | tempo) e largura P(tempo); sua área é P(atraso ∩ tempo).", facts: () => [...W.names.map((n, i) => [`atraso ∩ ${n}`, f(M.JOINT[i], 3)]), ['P(late)', f(M.P_LATE, 3)]] },
  days: { text: "As manhãs como pontos aleatórios no quadrado. A fração que cai no vermelho estima P(atraso).", facts: s => { const n = M.daysN(M.clk(s, 'mosaic')); return [['mornings', `${n}`], ['late', `${M.lateSoFar(n)}`], ["atraso e neve", `${M.snowLateSoFar(n)}`]]; } },
  // screen
  tp: { text: "Pessoas doentes que testam positivo: os verdadeiros positivos.", facts: () => [['count', `${M.TP}`], ['P(+ | D)', `${T.sens}`]] },
  fn: { text: "Pessoas doentes que o teste não detecta: falsos negativos.", facts: () => [['count', `${M.FN}`]] },
  fp: { text: "Pessoas saudáveis que testam positivo. Raro por pessoa, mas há muitas pessoas saudáveis.", facts: () => [['count', `${M.FP}`], ['P(+ | healthy)', f(1 - T.spec)]] },
  tn: { text: "Pessoas saudáveis que testam negativo.", facts: () => [['count', `${M.TN}`]] },
  // indep
  outcomesTwo: { text: "Dois lançamentos de uma moeda justa: HH, HT, TH, TT, cada um com 1/4.", facts: () => [['outcomes', '4']] },
  evA: { text: "A: o primeiro lançamento é cara.", facts: () => [['P(A)', '1/2'], ['P(A ∩ B)', '1/4'], ['P(A ∩ C)', '1/4']] },
  evB: { text: "B: o segundo lançamento é cara.", facts: () => [['P(B)', '1/2'], ['P(B ∩ C)', '1/4']] },
  evC: { text: "C: os dois lançamentos coincidem (HH ou TT). Independente de A e de B, mas não dos dois juntos.", facts: () => [['P(C)', '1/2'], ['P(C | A ∩ B)', '1']] },
  // monty
  doors: { text: "Três portas; atrás de uma, um carro; atrás das outras, bodes.", facts: s => { const k = M.gameIdx(M.clk(s, 'monty')), g = M.GAMES[k]; return [['game', `${k + 1}`], ["apresentador abre", `door ${g.open + 1}`]]; } },
  car: { text: "O carro é colocado ao acaso: cada porta 1/3.", facts: s => [["carro atrás de", `door ${M.GAMES[M.gameIdx(M.clk(s, 'monty'))].car + 1}`]] },
  pick: { text: "A primeira escolha está certa com probabilidade 1/3. A porta com bode do apresentador não muda isso.", facts: s => { const g = M.GAMES[M.gameIdx(M.clk(s, 'monty'))]; return [['pick', `door ${g.pick + 1}`], ["trocar para", `door ${g.other + 1}`]]; } },
  tally: { text: "A fração de partidas ganhas ficando e trocando, até agora.", facts: s => { const k = M.gameIdx(M.clk(s, 'monty')); return [['games', `${k + 1}`], ["ficar ganha", `${M.winsSoFar(k, 'stayWins')}`], ["trocar ganha", `${M.winsSoFar(k, 'switchWins')}`]]; } },
  // ruin
  bounds: { text: `O jogo termina em $0 (ruína) ou em $${R.N} (a meta).`, facts: () => [['start', `$${R.i}`], ['goal', `$${R.N}`]] },
  walks: { text: "A fortuna de cada apostador, aposta a aposta: sobe $1 com probabilidade 18/38, desce $1 caso contrário.", facts: () => [["P(meta), vermelho", f(M.P_RED, 4)], ["P(meta), justo", f(M.P_FAIR, 2)], ["chegaram à meta", `${M.WALKS.filter(w => w.at(-1) === R.N).length} of ${R.paths}`]] },
};
