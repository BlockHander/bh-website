// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const t = tex.inline;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (k, { dx = 0, dy = 0, az = -3, el = 6, dist = 46 } = {}) => ({ target: [ST[k] + dx, 5 + dy, 0], az, el, dist });
const n0 = x => x.toLocaleString('en-US');
const O = M.OUTFIT.map(([, xs]) => xs.length);

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Contagem", sub: "quantos são, sem listar todos",
    body: `
      <p class="lede">Um cadeado de quatro dígitos tem ${M.DIGITS} escolhas em cada uma de suas ${M.WHEELS} rodas. Quantos códigos existem? Não é 10 + 10 + 10 + 10. Cada escolha multiplica as possibilidades: ${M.DIGITS} × ${M.DIGITS} × ${M.DIGITS} × ${M.DIGITS} = ${n0(M.CODES)}.</p>
      <p>Contar sem listar é a <b>combinatória</b>. Ela decide quão forte é uma senha, quantos testes um programa precisa, qual é a chance de uma mão de pôquer e quanto tempo leva um algoritmo, já que o tempo de execução costuma ser uma contagem de passos.</p>
      <p>Este capítulo monta a caixa de ferramentas: as regras da soma e do produto (4.1), as permutações (4.2) e as combinações (4.3), o triângulo de Pascal e o teorema binomial (4.4), o princípio da casa dos pombos (4.5), a inclusão–exclusão (4.6) e as relações de recorrência (4.7).</p>`,
    cam: cam('open'), lit: 'lock', look: {}, scene: 'open',
    fig: "Dez mil códigos",
  },
  {
    kicker: '4.1', title: "As regras da soma e do produto", sub: "o “ou” soma, e o “e” multiplica",
    body: `
      <p class="lede">Duas regras sustentam toda a contagem.</p>
      <p><b>Regra do produto.</b> Se uma tarefa é uma sequência de etapas, com <i>m</i> maneiras de fazer a primeira e <i>n</i> maneiras de fazer a segunda (seja qual for a primeira), há ${t("m \\cdot n")} maneiras de fazer as duas.</p>
      <p>Na figura, uma combinação de roupas é uma camisa (${O[0]} escolhas), depois uma calça (${O[1]}), depois um sapato (${O[2]}). O <b>diagrama de árvore</b> se ramifica a cada etapa, e cada caminho da raiz até uma folha é uma combinação de roupas: ${O.join(' × ')} = ${M.OUTFITS}.</p>
      <p><b>Regra da soma.</b> Se uma tarefa pode ser feita de uma entre duas maneiras <i>separadas</i>, com <i>m</i> opções para a primeira e <i>n</i> para a segunda, sem sobreposição, há ${t("m + n")} maneiras. Escolher um item entre ${M.SUMRULE[0]} sopas <i>ou</i> ${M.SUMRULE[1]} saladas dá ${M.SUMRULE[0]} + ${M.SUMRULE[1]} = ${M.SUMRULE[0] + M.SUMRULE[1]} escolhas; uma sopa <i>e</i> uma salada dá ${M.SUMRULE[0]} × ${M.SUMRULE[1]} = ${M.SUMRULE[0] * M.SUMRULE[1]}.</p>
      <p>Juntas, elas contam coisas como senhas. Com 26 letras minúsculas e 10 dígitos, uma senha de 6 caracteres tem ${t('36^6')} = ${n0(36 ** 6)} possibilidades; o número das que têm <i>pelo menos um dígito</i> é o total menos as que não têm nenhum, ${t('36^6 - 26^6')} = ${n0(36 ** 6 - 26 ** 6)}. Contar o complementar costuma ser o caminho mais fácil.</p>`,
    cam: cam('tree'), lit: 'outfitTree', look: {}, scene: 'tree',
    fig: "Uma árvore de combinações de roupas",
  },
  {
    kicker: '4.2', title: "Permutações", sub: "arranjos em que a ordem importa",
    body: `
      <p class="lede">Uma <b>permutação</b> é um arranjo ordenado. De quantas maneiras o ouro, a prata e o bronze podem ser dados a ${M.RUNNERS} corredores?</p>
      <p>Pela regra do produto: ${M.RUNNERS} escolhas para o ouro, depois ${M.RUNNERS - 1} restantes para a prata, depois ${M.RUNNERS - 2} para o bronze: ${M.RUNNERS} × ${M.RUNNERS - 1} × ${M.RUNNERS - 2} = ${M.PODIUMS}.</p>
      <p>O número de arranjos ordenados de <i>k</i> objetos escolhidos entre <i>n</i> é</p>
      <div class="eq">${tex("P(n, k) = n(n-1)\\cdots(n-k+1) = \\frac{n!}{(n-k)!}")}</div>
      <p>em que ${t("n! = n(n-1)\\cdots 2 \\cdot 1")} (“<i>n</i> fatorial”) e 0! = 1. Arrumar todos os <i>n</i> dá ${t('n!')}: os ${M.RUNNERS} corredores podem terminar em ${n0(M.fact(M.RUNNERS))} ordens.</p>
      <p>Os fatoriais crescem rápido. Um baralho de 52 cartas pode ser embaralhado em ${t('52!')} ≈ ${(M.fact(52)).toExponential(1).replace('e+', ' × 10<sup>')}</sup> ordens, então um baralho bem embaralhado quase certamente está em uma ordem em que nenhum baralho jamais esteve.</p>
      <p><b>Com repetição</b>, a contagem é diferente: uma sequência de comprimento <i>k</i> formada com <i>n</i> símbolos, com repetições permitidas, tem ${t('n^k')} possibilidades (o ${M.DIGITS}<sup>${M.WHEELS}</sup> do cadeado).</p>`,
    cam: cam('perm'), lit: 'podium', look: {}, scene: 'perm',
    fig: "Ouro, prata, bronze",
  },
  {
    kicker: '4.3', title: "Associações", sub: "seleções em que a ordem não importa",
    body: `
      <p class="lede">Uma <b>combinação</b> é uma seleção sem considerar a ordem. Quando ${M.PEOPLE} pessoas se cumprimentam, cada aperto de mão é um <i>par</i>, e o par {Ana, Beto} é o mesmo que {Beto, Ana}.</p>
      <p>Conte primeiro os pares ordenados: ${M.PEOPLE} × ${M.PEOPLE - 1} = ${M.P(M.PEOPLE, 2)}. Cada aperto de mão foi contado duas vezes, uma em cada ordem, então há ${M.P(M.PEOPLE, 2)} / 2 = ${M.SHAKES}. Na figura, são as ${M.SHAKES} arestas que unem ${M.PEOPLE} pontos.</p>
      <p>Em geral, cada conjunto de <i>k</i> objetos aparece em ${t('k!')} ordens, então o número de subconjuntos de <i>k</i> elementos de um conjunto de <i>n</i> elementos é</p>
      <div class="eq">${tex("\\binom{n}{k} = C(n, k) = \\frac{P(n,k)}{k!} = \\frac{n!}{k!\\,(n-k)!}")}</div>
      <p>lido “<i>n</i> escolhe <i>k</i>”. Uma mão de 5 cartas de um baralho de 52: ${t('\\binom{52}{5}')} = ${n0(M.C(52, 5))}. Escolher quais <i>k</i> levar é o mesmo que escolher quais ${t("n - k")} deixar, então ${t("\\binom{n}{k} = \\binom{n}{n-k}")}.</p>
      ${tbl(['', "a ordem importa", "a ordem não importa"], [["sem repetição", `<i>P</i>(<i>n</i>, <i>k</i>) = <i>n</i>!/(<i>n</i> − <i>k</i>)!`, `<i>C</i>(<i>n</i>, <i>k</i>) = <i>n</i>!/(<i>k</i>!(<i>n</i> − <i>k</i>)!)`], ["repetição permitida", `<i>n</i><sup><i>k</i></sup>`, `<i>C</i>(<i>n</i> + <i>k</i> − 1, <i>k</i>)`]])}
      <p>A última entrada, “estrelas e barras”, conta seleções com repetição: 3 bolas de sorvete entre 5 sabores, com repetição permitida, é ${t('\\binom{7}{3}')} = ${M.C(7, 3)}.</p>`,
    cam: cam('comb'), lit: 'shakes', look: {}, scene: 'comb',
    fig: "Quinze apertos de mão",
  },
  {
    kicker: '4.4', title: "O triângulo de Pascal e o teorema binomial", sub: "cada entrada é a soma das duas acima dela",
    body: `
      <p class="lede">Escreva os números ${t('\\binom{n}{k}')} em linhas, <i>n</i> = 0, 1, 2, … Cada entrada é a soma das duas acima dela: a <b>identidade de Pascal</b>,</p>
      <div class="eq">${tex("\\binom{n}{k} = \\binom{n-1}{k-1} + \\binom{n-1}{k}.")}</div>
      <p>Por quê: fixe um elemento dos <i>n</i>. Um subconjunto de <i>k</i> elementos ou o contém (escolha os outros ${t("k - 1")} entre ${t("n - 1")}) ou não o contém (escolha todos os <i>k</i> entre ${t("n - 1")}).</p>
      <p>As linhas são os coeficientes das potências de uma soma. O <b>teorema binomial</b>:</p>
      <div class="eq">${tex("(x+y)^n = \\sum_{k=0}^{n} \\binom{n}{k} x^{n-k} y^{k}")}</div>
      <p>pois cada termo toma <i>y</i> de <i>k</i> dos <i>n</i> fatores. Por exemplo, ${t('(x+y)^4')} = ${M.binom(4)}.</p>
      <p>Tomando <i>x</i> = <i>y</i> = 1 obtém-se ${t("\\sum_k \\binom{n}{k} = 2^n")}: a linha 6 soma ${M.rowSum(6)} = 2<sup>6</sup>, o número de subconjuntos de um conjunto de 6 elementos, como em 3.1.</p>
      <p>O triângulo leva o nome do tratado de Blaise Pascal de 1654, mas aparece séculos antes na China (Yang Hui, 1261), na Pérsia e na Índia.</p>`,
    cam: cam('pascal'), lit: 'triangle', look: {}, scene: 'pascal',
    fig: "O triângulo de Pascal",
  },
  {
    kicker: '4.5', title: "O princípio da casa dos pombos", sub: "mais pombos do que casas",
    body: `
      <p class="lede">Se mais de <i>k</i> objetos são colocados em <i>k</i> caixas, alguma caixa recebe pelo menos dois. É óbvio, e surpreendentemente poderoso.</p>
      <p>Entre quaisquer ${M.PIGEONS} pessoas, duas fazem aniversário no mesmo mês: ${M.HOLES} meses são as caixas, e ${M.PIGEONS} &gt; ${M.HOLES}. A figura as coloca uma a uma; a ${M.PIGEONS}ª não tem mais nenhum lugar novo. O princípio não diz <i>qual</i> mês, apenas que um deles tem de se repetir.</p>
      <p><b>Generalizado:</b> se <i>N</i> objetos são colocados em <i>k</i> caixas, alguma caixa contém pelo menos ${t("\\lceil N/k \\rceil")}. Entre 100 pessoas, pelo menos ${t("\\lceil 100/12 \\rceil")} = ${M.ceilDiv(100, 12)} fazem aniversário no mesmo mês.</p>
      <p>Mais três exemplos:</p>
      <ul>
        <li>Escolha 6 inteiros quaisquer de 1 a 10: dois deles somam 11. (As caixas são os 5 pares {1, 10}, {2, 9}, {3, 8}, {4, 7}, {5, 6}.)</li>
        <li>Em qualquer grupo de pessoas, duas têm o mesmo número de amigos no grupo. (Com <i>n</i> pessoas, as quantidades vão de 0 a <i>n</i> − 1, mas 0 e <i>n</i> − 1 não podem ocorrer juntos.)</li>
        <li>Uma função de um conjunto finito maior para um menor não pode ser injetora (Capítulo 3).</li>
      </ul>`,
    cam: cam('pigeon'), lit: 'people13', look: {}, scene: 'pigeon',
    fig: "Treze aniversários, doze meses",
  },
  {
    kicker: '4.6', title: "Inclusão–exclusão", sub: "some, subtraia as interseções, some de volta",
    body: `
      <p class="lede">Quantos dos números de 1 a ${M.N100} são divisíveis por 2 ou por 3?</p>
      <p>${M.BY2} são divisíveis por 2 e ${M.BY3} por 3. Mas ${M.BY2} + ${M.BY3} conta duas vezes os múltiplos de 6, e há ${M.BY6} deles (${t("\\lfloor 100/6 \\rfloor")}). Subtraia-os uma vez:</p>
      <div class="eq">${tex(`|A \\cup B| = |A| + |B| - |A \\cap B| = ${M.BY2} + ${M.BY3} - ${M.BY6} = ${M.BY2OR3}.`)}</div>
      <p>Na figura, as placas azuis são múltiplos de 2, as vermelhas são múltiplos de 3 e as escuras são ambos. ${M.N100 - M.BY2OR3} números não são nem um nem outro.</p>
      <p>Com três conjuntos, some os individuais, subtraia os pares e some de volta a tripla, que foi somada três vezes e subtraída três vezes:</p>
      <div class="eq">${tex("|A \\cup B \\cup C| = |A| + |B| + |C| - |A \\cap B| - |A \\cap C| - |B \\cap C| + |A \\cap B \\cap C|")}</div>
      <p>Divisíveis por 2, 3 ou 5: ${M.by(2)} + ${M.by(3)} + ${M.by(5)} − ${M.by(6)} − ${M.by(10)} − ${M.by(15)} + ${M.by(30)} = ${M.BY235}. O padrão continua para qualquer quantidade de conjuntos, com sinais alternados.</p>`,
    cam: cam('incl', { dx: 1 }), lit: 'hundred', look: {}, scene: 'incl',
    fig: "Divisíveis por 2 ou 3",
  },
  {
    kicker: '4.7', title: "Relações de recorrência", sub: "contar a partir de casos menores",
    body: `
      <p class="lede">Às vezes a contagem para <i>n</i> é mais fácil de descrever por meio das contagens para <i>n</i> menores. Essa descrição é uma <b>relação de recorrência</b>.</p>
      <p><b>A Torre de Hanói.</b> Mova uma pilha de discos do pino A para o pino C, um disco por vez, sem nunca pôr um disco maior sobre um menor. Para mover <i>n</i> discos: mova os ${t("n - 1")} de cima para B, mova o maior para C e depois mova os ${t("n - 1")} para cima dele. Assim, o número de movimentos satisfaz</p>
      <div class="eq">${tex("T(n) = 2\\,T(n-1) + 1, \\qquad T(1) = 1.")}</div>
      <p>Isso dá 1, 3, 7, 15, …, e a indução (Capítulo 2) prova ${t("T(n) = 2^n - 1")}. A figura resolve ${M.DISCS} discos em ${M.hanoiMoves(M.DISCS)} movimentos. Os ${M.LEGEND} discos da lenda levariam ${t('2^{64} - 1')} ≈ ${M.LEGEND_MOVES.toExponential(1).replace('e+', ' × 10<sup>')}</sup> movimentos: a um por segundo, cerca de ${Math.round(M.LEGEND_YEARS / 1e9)} bilhões de anos.</p>
      <p>Os <b>números de Fibonacci</b> são definidos por ${t("F_n = F_{n-1} + F_{n-2}")} com ${t("F_1 = F_2 = 1")}: ${M.FIB.join(', ')}, … Eles contam, por exemplo, as maneiras de subir <i>n</i> − 1 degraus dando passos de 1 ou 2 degraus: o último passo é de 1 ou de 2, o que divide a contagem nos dois casos menores.</p>
      <p>As recorrências descrevem o tempo de execução de algoritmos recursivos: a ${t("T(n) = 2T(n/2) + n")} do merge sort tem solução de cerca de ${t("n \\log_2 n")}.</p>`,
    cam: cam('hanoi'), lit: 'discs', look: {}, scene: 'hanoi',
    fig: "A Torre de Hanói",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  lock: { text: `Um cadeado de quatro rodas: ${M.DIGITS} escolhas em cada roda, feitas de forma independente.`, facts: s => [['code', M.openAt(at(s, 'open')).code], ['codes', n0(M.CODES)]] },
  outfitTree: { text: "A árvore de escolhas. Cada nível é uma etapa; cada caminho da raiz até uma folha é uma combinação de roupas.", facts: () => [['outfits', `${O.join(' × ')} = ${M.OUTFITS}`]] },
  runners: { text: `${M.RUNNERS} corredores, e qualquer um pode vencer.`, facts: () => [["todas as ordens de chegada", n0(M.fact(M.RUNNERS))]] },
  podium: { text: "Ouro, prata, bronze: a ordem importa, e nenhum corredor ocupa duas posições.", facts: () => [['ways', `${M.RUNNERS}·${M.RUNNERS - 1}·${M.RUNNERS - 2} = ${M.PODIUMS}`]] },
  shakes: { text: "Um aperto de mão para cada par de pessoas. Um par não tem ordem.", facts: s => [['drawn', M.combAt(at(s, 'comb')).k], ['total', `C(${M.PEOPLE}, 2) = ${M.SHAKES}`]] },
  people: { text: `${M.PEOPLE} pessoas, cada uma cumprimentando as outras ${M.PEOPLE - 1}.`, facts: () => [["pares ordenados", M.P(M.PEOPLE, 2)], ['handshakes', M.SHAKES]] },
  triangle: { text: "O triângulo de Pascal: a linha n contém C(n, 0) … C(n, n), cada entrada sendo a soma das duas acima dela.", facts: s => { const n = M.pascalAt(at(s, 'pascal')).n; return [['row', n], ['sum', `${M.rowSum(n)} = 2^${n}`]]; } },
  months: { text: "Os doze meses: as caixas.", facts: () => [['boxes', M.HOLES]] },
  people13: { text: `${M.PIGEONS} pessoas distribuídas em seus meses de nascimento. A ${M.PIGEONS}ª tem de repetir um mês.`, facts: s => [['placed', Math.min(M.pigeonAt(at(s, 'pigeon')).k, M.PIGEONS)]] },
  hundred: { text: "Os números de 1 a 100 em linhas de dez. Azul: divisíveis por 2. Vermelho: por 3. Escuro: por ambos, isto é, por 6.", facts: () => [["por 2", M.BY2], ["por 3", M.BY3], ["por 6", M.BY6], ["por 2 ou 3", M.BY2OR3]] },
  pegs: { text: "Três pinos. Só o disco do topo de um pino pode ser movido, e nunca sobre um menor.", facts: () => [['pegs', 3]] },
  discs: { text: `${M.DISCS} discos, movidos em ${M.hanoiMoves(M.DISCS)} movimentos: T(n) = 2T(n − 1) + 1 = 2ⁿ − 1.`, facts: s => [['move', `${M.hanoiAt(at(s, 'hanoi')).k} of ${M.MOVES.length}`]] },
};
