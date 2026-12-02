// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const n0 = x => x.toLocaleString('en-US');
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const H = M.HALF, P = M.PERM, S = M.STARS;

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Espaços amostrais e contagem", sub: "probabilidade como contagem",
    body: `
      <p class="lede">Quantas pessoas precisam estar em uma sala para que seja mais provável do que não que duas delas façam aniversário no mesmo dia? Com 365 dias para distribuir, a resposta é apenas ${H}.</p>
      <p>A curva da figura é essa probabilidade, calculada exatamente para cada tamanho de sala de 1 a ${M.BDAY.max}. Ela passa de 1/2 em <i>n</i> = ${H} (${f(M.pMatch(H), 4)}) e de 0.99 em <i>n</i> = ${M.N99}. O anel é um ano, e as bolas são uma sala de ${H} pessoas nos seus aniversários.</p>
      <p>A intuição falha porque a pergunta não é sobre uma pessoa em particular. ${H} pessoas formam ${M.PAIRS(H)} pares, e cada par é uma chance de coincidência.</p>
      <p>Este capítulo constrói a probabilidade desde o início. Começa com o <b>espaço amostral</b> e três axiomas. Quando os resultados são igualmente prováveis, probabilidade vira contagem, então o resto do capítulo trata de contar bem: o princípio multiplicativo, permutações e combinações, inclusão–exclusão e estrelas e barras.</p>
      <p>Esta matéria é o núcleo de um primeiro curso universitário de probabilidade, do tipo que estudantes de matemática, estatística, engenharia, ciência da computação e economia fazem depois de um ano de cálculo.</p>`,
    cam: { target: [ST.birthday - 1.6, 3.3, 0], az: -6, el: 5, dist: 46 }, lit: 'room', look: {}, scene: 'birthday',
    fig: "Duas pessoas, um aniversário",
  },
  {
    kicker: '1.1', title: "Espaços amostrais e os axiomas", sub: "o que é probabilidade, em três regras",
    body: `
      <p class="lede">O <b>espaço amostral</b> S de um experimento é o conjunto de todos os seus resultados possíveis. Um <b>evento</b> é um subconjunto de S. Uma função de probabilidade P atribui um número a cada evento.</p>
      <p>Lance uma moeda três vezes. S tem 2 × 2 × 2 = 8 resultados, de HHH a TTT. O evento A, “pelo menos duas caras”, é o subconjunto {HHH, HHT, HTH, THH}. O evento B, “o primeiro lançamento é cara”, é {HHH, HHT, HTH, HTT}.</p>
      <p>Como eventos são conjuntos, a linguagem dos conjuntos é a linguagem dos eventos. A ∪ B (“A ou B”) acontece se pelo menos um acontece; A ∩ B (“A e B”) se ambos acontecem; A<sup>c</sup> se A não acontece.</p>
      <p><b>Os axiomas.</b> Em 1933, Andrey Kolmogorov mostrou que toda a probabilidade decorre de três regras:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&1.\ \ P(A) \ge 0 \text{ for every event } A \\ &2.\ \ P(S) = 1 \\ &3.\ \ P(A_1 \cup A_2 \cup \cdots) = P(A_1) + P(A_2) + \cdots \\ &\qquad \text{if } A_1, A_2, \ldots \text{ are disjoint}\end{aligned}`)}</div>
      <p>Todo o resto é consequência. A e A<sup>c</sup> são disjuntos e preenchem S, então P(A<sup>c</sup>) = 1 − P(A). Se A ⊆ B, então P(A) ≤ P(B). Dividir A ∪ B em partes disjuntas dá a <b>regra da adição</b>:</p>
      <div class="eq">${tex(String.raw`P(A \cup B) = P(A) + P(B) - P(A \cap B) = \tfrac{${M.NA}}{8} + \tfrac{${M.NB}}{8} - \tfrac{${M.NAB}}{8} = \tfrac{${M.NAorB}}{8}`)}</div>
      <p>A interseção HHH, HHT, HTH é contada uma vez em P(A) e outra em P(B), então é subtraída uma vez. Na figura, os oito resultados ficam em suas regiões: ${M.NAorB} deles estão em A ou em B.</p>`,
    cam: { target: [ST.coins + 0.2, 3.3, 0], az: 0, el: 3, dist: 37 }, lit: 'eventA', look: {}, scene: 'coins',
    fig: "Oito resultados",
  },
  {
    kicker: '1.2', title: "A definição ingênua e o princípio multiplicativo", sub: "quando todo resultado é igualmente provável",
    body: `
      <p class="lede">Se S é finito e todo resultado é igualmente provável, a probabilidade de um evento é a fração dos resultados que estão nele:</p>
      <div class="eq">${tex(String.raw`P(A) = \frac{|A|}{|S|} = \frac{\text{outcomes in } A}{\text{outcomes in } S}`)}</div>
      <p>Esta é a <b>definição ingênua</b>. Foi assim que a probabilidade começou: em 1654, Blaise Pascal e Pierre de Fermat resolveram questões de jogadores contando resultados igualmente prováveis. Ela exige simetria, então falha para uma moeda viciada ou para “vai chover amanhã”, em que os resultados não são igualmente prováveis.</p>
      <p><b>O princípio multiplicativo.</b> Se um experimento tem etapas, e a etapa 1 tem <i>n</i><sub>1</sub> resultados, então para cada um deles a etapa 2 tem <i>n</i><sub>2</sub>, e assim por diante, o experimento inteiro tem <i>n</i><sub>1</sub><i>n</i><sub>2</sub>⋯ resultados.</p>
      <p>Escolher uma roupa entre ${M.OUTFIT.stages[0]} camisas, ${M.OUTFIT.stages[1]} calças e ${M.OUTFIT.stages[2]} pares de sapatos é uma árvore com ${M.OUTFIT.stages.join(' × ')} = ${M.LEAVES} folhas, uma por roupa. Cada caminho a partir da raiz é uma roupa; o vermelho percorre todos eles.</p>
      <p>As etapas não precisam ser independentes; só o <i>número</i> de escolhas em cada etapa não pode depender das escolhas anteriores. Os três lançamentos em 1.1 formam uma árvore com 2 × 2 × 2 = 8 folhas.</p>
      <p><b>Amostragem com reposição.</b> Escolher <i>k</i> vezes entre <i>n</i> objetos, com reposição e em ordem, dá <i>n</i><sup><i>k</i></sup> resultados. Uma senha de 4 dígitos tem 10<sup>4</sup> = ${n0(1e4)} possibilidades, então um palpite acerta com probabilidade 1/${n0(1e4)}.</p>`,
    cam: { target: [ST.tree - 0.4, 3.4, 0], az: 0, el: 3, dist: 37 }, lit: 'path', look: {}, scene: 'tree',
    fig: "Vinte e quatro combinações de roupa",
  },
  {
    kicker: '1.3', title: "Permutações e combinações", sub: "a ordem importa, ou não",
    body: `
      <p class="lede">Escolhendo <i>k</i> entre <i>n</i> objetos distintos <b>sem reposição</b>, há <i>n</i>(<i>n</i> − 1)⋯(<i>n</i> − <i>k</i> + 1) listas ordenadas e C(<i>n</i>, <i>k</i>) conjuntos não ordenados:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\binom{n}{k} &= \frac{n(n-1)\cdots(n-k+1)}{k!} \\ &= \frac{n!}{k!\,(n-k)!}\end{aligned}`)}</div>
      <p>Cada conjunto de <i>k</i> pode ser posto em ordem de <i>k</i>! maneiras, então dividir a contagem ordenada por <i>k</i>! conta cada conjunto uma vez. Entre ${P.n} pessoas, um presidente, um vice-presidente e um tesoureiro podem ser escolhidos de ${P.n} × ${P.n - 1} × ${P.n - 2} = ${M.P_NK} maneiras; uma comissão de ${P.k}, em que a ordem não importa, de ${M.P_NK}/${P.k}! = ${M.C_NK} maneiras.</p>
      ${tbl(['', "a ordem importa", "a ordem não importa"], [["com reposição", "<i>n</i><sup><i>k</i></sup>", 'C(<i>n</i> + <i>k</i> − 1, <i>k</i>) (1.6)'], ["sem reposição", "<i>n</i>!/(<i>n</i> − <i>k</i>)!", 'C(<i>n</i>, <i>k</i>)']])}
      <p><b>O triângulo de Pascal.</b> A linha <i>n</i> lista de C(<i>n</i>, 0) a C(<i>n</i>, <i>n</i>), e cada número é a soma dos dois acima dele. Uma <b>prova por história</b> diz por quê: para escolher <i>k</i> de 8 pessoas, ou a pessoa 8 é escolhida (escolha mais <i>k</i> − 1 entre as outras 7) ou não é (escolha todas as <i>k</i> entre as 7). Então C(8, <i>k</i>) = C(7, <i>k</i> − 1) + C(7, <i>k</i>). A linha 8 soma 2<sup>8</sup> = ${2 ** 8}, o número de subconjuntos de 8 pessoas.</p>
      <p><b>Exemplo: um full house.</b> Uma mão de pôquer tem 5 de 52 cartas, e todas as C(52, 5) = ${n0(M.HANDS)} mãos são igualmente prováveis. Um full house é uma trinca de um valor e um par de outro: escolha o valor da trinca (13), quais três de seus 4 naipes (C(4, 3) = 4), o valor do par (restam 12) e seus dois naipes (C(4, 2) = 6):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(\text{full house}) &= \frac{13 \cdot 4 \cdot 12 \cdot 6}{${n0(M.HANDS).replace(/,/g, '{,}')}} \\ &= \frac{${n0(M.FULL).replace(/,/g, '{,}')}}{${n0(M.HANDS).replace(/,/g, '{,}')}} \approx ${f(M.P_FULL, 5)}\end{aligned}`)}</div>`,
    cam: { target: [ST.pascal + 0.4, 3.9, 0], az: 0, el: 3, dist: 33 }, lit: 'pascalRule', look: {}, scene: 'pascal',
    fig: "O triângulo de Pascal",
  },
  {
    kicker: '1.4', title: "O problema do aniversário", sub: "o complementar e um produto",
    body: `
      <p class="lede">Em uma sala com <i>n</i> pessoas, qual a probabilidade de que pelo menos duas façam aniversário no mesmo dia? Considere 365 aniversários igualmente prováveis e ignore 29 de fevereiro.</p>
      <p>“Pelo menos uma coincidência” tem muitos casos. Seu complementar, “todos diferentes”, tem um só, então conte esse. A primeira pessoa pode ter qualquer um dos 365 dias, a segunda qualquer um dos outros 364, e assim por diante (o princípio multiplicativo):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&P(\text{no match}) \\ &\quad = \frac{365 \cdot 364 \cdots (365 - n + 1)}{365^n}\end{aligned}`)}</div>
      <p>Então P(pelo menos uma coincidência) = 1 − P(nenhuma coincidência). Para <i>n</i> = ${H} é ${f(M.pMatch(H), 4)}, logo acima de 1/2. Para <i>n</i> = 30 é ${f(M.pMatch(30), 3)}, e para <i>n</i> = 50, ${f(M.pMatch(50), 3)}. Com 366 pessoas, a coincidência é certa, pelo princípio da casa dos pombos.</p>
      ${tbl(["<i>n</i>", 10, 20, H, 30, 40, 50, M.N99], [['P(match)', ...[10, 20, H, 30, 40, 50, M.N99].map(n => f(M.pMatch(n), 3))]])}
      <p><b>Por que tão poucas?</b> O que conta são os pares, e C(<i>n</i>, 2) cresce como <i>n</i><sup>2</sup>. ${H} pessoas formam C(${H}, 2) = ${M.PAIRS(H)} pares, cada um coincidindo com probabilidade 1/365.</p>
      <p><b>Conferindo por simulação.</b> Em ${n0(M.SIMB.rooms)} salas aleatórias de ${H}, ${M.SIM_HITS} tinham um aniversário em comum: ${f(M.SIM_HITS / M.SIMB.rooms, 3)}, perto do valor exato ${f(M.pMatch(H), 3)}.</p>
      <p>Os aniversários reais não são exatamente uniformes (em algumas épocas do ano nasce mais gente do que em outras). Isso só torna a coincidência mais provável: a distribuição uniforme dá a menor chance de coincidência.</p>`,
    cam: { target: [ST.birthday - 1.6, 3.3, 0], az: 0, el: 3, dist: 45 }, lit: 'half', look: {}, scene: 'birthday',
    fig: "Melhor que meio a meio com 23",
  },
  {
    kicker: '1.5', title: "Inclusão–exclusão e o problema dos encontros", sub: "some, subtraia as interseções, some de volta",
    body: `
      <p class="lede">Para dois eventos, P(A ∪ B) = P(A) + P(B) − P(A ∩ B). Para <i>n</i> eventos, a <b>inclusão–exclusão</b> alterna: some os individuais, subtraia os pares, some as trincas, e assim por diante.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P\Big(\bigcup_{i=1}^n A_i\Big) &= \sum_i P(A_i) - \sum_{i<j} P(A_i \cap A_j) \\ &\quad + \sum_{i<j<k} P(A_i \cap A_j \cap A_k) - \cdots\end{aligned}`)}</div>
      <p><b>O problema dos encontros</b> (Pierre de Montmort, 1708). <i>n</i> cartas são postas ao acaso em <i>n</i> envelopes endereçados. Qual a probabilidade de que pelo menos uma carta esteja em seu próprio envelope?</p>
      <p>Seja A<sub><i>i</i></sub> “a carta <i>i</i> está no envelope <i>i</i>”. P(A<sub><i>i</i></sub>) = 1/<i>n</i>. Quaisquer <i>k</i> cartas determinadas coincidem todas com probabilidade (<i>n</i> − <i>k</i>)!/<i>n</i>!, e há C(<i>n</i>, <i>k</i>) maneiras de escolhê-las, então a <i>k</i>-ésima soma é C(<i>n</i>, <i>k</i>)(<i>n</i> − <i>k</i>)!/<i>n</i>! = 1/<i>k</i>!:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&P(\text{at least one match}) \\ &\quad = 1 - \frac{1}{2!} + \frac{1}{3!} - \cdots + \frac{(-1)^{n+1}}{n!} \\ &\quad \longrightarrow 1 - \frac{1}{e} \approx ${f(M.LIMIT, 4)}\end{aligned}`)}</div>
      <p>A série é a série de Taylor de 1 − <i>e</i><sup>−1</sup>. Ela se estabiliza rápido: com <i>n</i> = 7 já concorda com o limite até 4 casas, então a chance é de cerca de ${f(100 * M.LIMIT, 0)}% para 7 cartas ou para 7 milhões.</p>
      <p>Para ${M.MATCH.n} cartas é ${f(M.pAnyMatch(M.MATCH.n), 4)}: ${n0(M.DERANGE(M.MATCH.n))} das ${M.MATCH.n}! = 720 ordens não têm nenhuma coincidência. Na figura, ${M.anySoFar(M.MATCH.perms - 1)} de ${M.MATCH.perms} embaralhamentos tiveram pelo menos uma.</p>`,
    cam: { target: [ST.match - 0.5, 3.0, 0], az: 0, el: 3, dist: 42 }, lit: 'limit', look: {}, scene: 'match',
    fig: "Cartas em envelopes",
  },
  {
    kicker: '1.6', title: "Estrelas e barras", sub: "amostragem com reposição, sem importar a ordem",
    body: `
      <p class="lede">De quantas maneiras podemos pôr <i>k</i> bolas idênticas em <i>n</i> caixas distinguíveis? A resposta é a quarta entrada da tabela de amostragem: C(<i>n</i> + <i>k</i> − 1, <i>k</i>).</p>
      <p><b>O código.</b> Escreva cada maneira como uma fileira de ${S.k} estrelas (as bolas) e ${S.n - 1} barras (as paredes entre as ${S.n} caixas). ★★|★★★||★★ significa 2, 3, 0 e 2. Toda fileira de ${S.k} estrelas e ${S.n - 1} barras é exatamente uma maneira, então conte as fileiras: escolha quais ${S.n - 1} dos ${S.n + S.k - 1} lugares têm barras.</p>
      <div class="eq">${tex(String.raw`\binom{n + k - 1}{n - 1} = \binom{${S.n + S.k - 1}}{${S.n - 1}} = ${M.WAYS}`)}</div>
      <p>Se toda caixa precisa receber pelo menos uma bola, ponha uma em cada primeiro e depois distribua as outras ${S.k - S.n} livremente: C(${S.k - S.n} + ${S.n - 1}, ${S.n - 1}) = C(${S.k - 1}, ${S.n - 1}) = ${M.WAYS_POS} maneiras.</p>
      <p><b>Um aviso sobre probabilidade.</b> Estas ${M.WAYS} maneiras <i>não</i> são igualmente prováveis se as bolas forem jogadas ao acaso. Todas as ${S.k} na caixa 1 podem acontecer de uma só maneira, mas 2, 2, 2, 1 podem acontecer de 7!/(2! 2! 2! 1!) = ${M.fact(7) / 8} maneiras quando as bolas são distinguidas. A definição ingênua exige resultados igualmente prováveis, então conte com as bolas rotuladas. Os físicos chamam de bósons as partículas idênticas que realmente seguem essa contagem (estatística de Bose–Einstein).</p>
      <p>Estrelas e barras também contam soluções inteiras: <i>x</i><sub>1</sub> + ⋯ + <i>x</i><sub>${S.n}</sub> = ${S.k} com todo <i>x</i><sub><i>i</i></sub> ≥ 0 tem ${M.WAYS} soluções.</p>`,
    cam: { target: [ST.stars, 0.9, 0], az: 0, el: 3, dist: 35 }, lit: 'code', look: {}, scene: 'stars',
    fig: "Sete bolas, quatro caixas",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  // coins
  outcomes: { text: "Três lançamentos de uma moeda justa: 8 resultados, cada um com probabilidade 1/8. Preto é cara, branco é coroa.", facts: () => [['outcomes', '8'], ['each', f(1 / 8, 3)]] },
  eventA: { text: "A, pelo menos duas caras: as linhas sombreadas e o disco vermelho. P(A) = 4/8.", facts: () => [['|A|', `${M.NA}`], ['P(A)', f(M.NA / 8, 3)], ['P(A ∪ B)', f(M.NAorB / 8, 3)]] },
  eventB: { text: "B, o primeiro lançamento é cara: o disco azul. Ele se sobrepõe a A em HHH, HHT e HTH.", facts: () => [['|B|', `${M.NB}`], ["|A ∩ B|", `${M.NAB}`], ['P(A ∩ B)', f(M.NAB / 8, 3)]] },
  toss: { text: "Um lançamento de três moedas cai em um dos 8 resultados ao acaso. Em muitos lançamentos, metade cai em A.", facts: s => { const k = M.tossIdx(M.clk(s, 'coins')); return [['toss', `${k + 1}`], ['outcome', M.word(M.OUT[M.TOSSES[k]])], ["em A até agora", `${M.hitsA(k)} of ${k + 1}`]]; } },
  // tree
  branches: { text: "Cada etapa multiplica o número de caminhos: 3, depois 12, depois 24.", facts: () => [['shirts', '3'], ["× calças", '4'], ["× sapatos", '2'], ['outfits', `${M.LEAVES}`]] },
  path: { text: "Uma roupa é um caminho da raiz até uma folha.", facts: s => { const j = M.leafIdx(M.clk(s, 'tree')), [a, b, c] = M.pathOf(j); return [['outfit', `${j + 1} of ${M.LEAVES}`], ['shirt', `${a + 1}`], ['pants', `${b + 1}`], ['shoes', `${c + 1}`]]; } },
  // pascal
  triangle: { text: "A linha n do triângulo de Pascal lista C(n, k), o número de maneiras de escolher k coisas entre n.", facts: () => [["linhas mostradas", "0 a 8"], ['C(7, 3)', `${M.choose(7, 3)}`]] },
  row8: { text: "Linha 8: as maneiras de escolher 0, 1, …, 8 pessoas entre 8. Juntas, contam todos os subconjuntos.", facts: () => [...[0, 1, 2, 3, 4].map(k => [`C(8, ${k})`, `${M.choose(8, k)}`]), ['sum', `${2 ** 8}`]] },
  pascalRule: { text: "Cada entrada é a soma das duas acima dela: a pessoa 8 está ou não no grupo escolhido.", facts: s => { const k = M.pascalK(M.clk(s, 'pascal')); return [[`C(8, ${k})`, `${M.choose(8, k)}`], [`C(7, ${k - 1})`, `${M.choose(7, k - 1)}`], [`C(7, ${k})`, `${M.choose(7, k)}`]]; } },
  // birthday
  curve: { text: "P(pelo menos duas de n pessoas fazem aniversário no mesmo dia), para n de 1 a 60.", facts: s => { const n = M.bdayN(M.clk(s, 'birthday')); return [['n', `${n}`], ['P(match)', f(M.pMatch(n), 4)], ['pairs', `${M.PAIRS(n)}`]]; } },
  half: { text: `Em n = ${H} a probabilidade passa de 1/2 pela primeira vez.`, facts: () => [[`P(coincidência), n = ${H - 1}`, f(M.pMatch(H - 1), 4)], [`P(coincidência), n = ${H}`, f(M.pMatch(H), 4)]] },
  year: { text: "O ano como um anel de 365 dias, com uma marca no início de cada mês.", facts: () => [['days', '365'], ['P(a given day)', f(1 / 365, 5)]] },
  room: { text: `Uma sala de ${H} pessoas sorteadas ao acaso, cada uma no seu aniversário.`, facts: s => { const k = M.roomN(M.clk(s, 'birthday')); return [["pessoas até agora", `${k}`], ['pairs', `${M.PAIRS(k)}`]]; } },
  shared: { text: "Duas pessoas nascidas no mesmo dia. Nesta sala isso aconteceu em dois dias diferentes.", facts: () => [["dias em comum", `${new Set(M.SHARED).size}`]] },
  // match
  pn: { text: "A probabilidade de pelo menos uma coincidência com n cartas, por inclusão–exclusão.", facts: () => [1, 2, 3, 4, 5, 6].map(n => [`n = ${n}`, f(M.pAnyMatch(n), 4)]) },
  limit: { text: "Conforme n cresce, a probabilidade se estabiliza em 1 − 1/e.", facts: () => [["1 − 1/e", f(M.LIMIT, 6)], ["n = 7", f(M.pAnyMatch(7), 6)]] },
  envelopes: { text: "Seis envelopes, endereçados de 1 a 6.", facts: () => [['orders', '720'], ["sem coincidência", `${M.DERANGE(6)}`]] },
  letters: { text: "Seis cartas embaralhadas nos envelopes; uma carta em seu próprio envelope fica vermelha.", facts: s => { const k = M.permIdx(M.clk(s, 'match')); return [['shuffle', `${k + 1}`], ['matches', `${M.matchesOf(M.PERMS[k])}`], ["pelo menos uma, até agora", `${M.anySoFar(k)} of ${k + 1}`]]; } },
  // stars
  boxes: { text: "Quatro caixas que podem ser distinguidas.", facts: () => [['boxes', `${S.n}`]] },
  balls: { text: "Sete bolas que não podem: só importa a contagem em cada caixa.", facts: s => { const w = M.PLAYED[M.starIdx(M.clk(s, 'stars'))]; return w.map((c, i) => [`box ${i + 1}`, `${c}`]); } },
  code: { text: "Cada maneira é uma fileira de 7 estrelas e 3 barras. Escolher os 3 lugares das barras entre 10 define a maneira.", facts: () => [['places', `${S.n + S.k - 1}`], ['C(10, 3)', `${M.WAYS}`], ["nenhuma caixa vazia", `${M.WAYS_POS}`]] },
};
