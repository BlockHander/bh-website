// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { code, pre, outPre, tbl, outLines, memPlates } from '../run.js';

const cam = (scene, dx = 0, dy = 0.5, dist = 30, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T;
const [linHit, linMiss] = outLines(T.linear)[0].split(' ');
const fmt = n => n.toLocaleString('en-US');
const G = M.GROW, big = G.at(-1);
const [pc, pf] = outLines(T.pairs)[0].split(' ');
const sel = M.SORTS.selection, ins = M.SORTS.insertion, mer = M.SORTS.merge;
const list = xs => `[${xs.join(', ')}]`;
const bs = outLines(T.bisect)[0].split(' ');

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "Busca, ordenação e eficiência", sub: "quanto trabalho um programa faz",
    body: `
      <p class="lede">Um <b>algoritmo</b> é um método passo a passo para resolver um problema. Muitos resolvem o mesmo problema, e alguns fazem bem menos trabalho que outros. A busca mais simples verifica cada item em sequência: a <b>busca linear</b>.</p>
      ${pre(T.linear.code)}
      ${outPre(T.linear)}
      <p>A primeira chamada encontra 9 no índice ${linHit} depois de verificar três itens; a segunda verifica todos os itens, não encontra nenhum 5 e devolve ${linMiss}. Para uma lista de <i>n</i> itens, a busca linear faz até <i>n</i> verificações: dobre a lista e o pior caso dobra.</p>
      ${pre(T.unsorted.code)}
      ${outPre(T.unsorted)}
      <p><code>in</code> e <code>index</code> fazem uma busca linear para você. Este capítulo pergunta como o trabalho cresce com <i>n</i> e como fazer menos dele.</p>`,
    cam: cam('linear', -0.4), lit: 'linearF', look: {}, scene: 'linear',
    fig: "Verificando cada item em sequência",
  },
  {
    kicker: '7.1', title: "Busca binária", sub: "dividindo uma lista ordenada ao meio",
    body: `
      <p class="lede">Se a lista está <b>ordenada</b>, uma busca pode olhar o item do meio e descartar metade da lista de uma vez. Repetir isso é a <b>busca binária</b>.</p>
      ${pre(T.binary.code)}
      ${outPre(T.binary)}
      <p><code>lo</code> e <code>hi</code> marcam a parte ainda em jogo. O item do meio, ${code(`nums[${M.PROBES[0].mid}]`)}, é ${M.PROBES[0].v}, menor que ${M.TARGET}, então ${M.TARGET} só pode estar à sua direita: <code>lo</code> passa para depois dele. A próxima sondagem, ${M.PROBES[1].v}, ainda é pequena demais. A terceira encontra ${M.TARGET} no índice ${M.FOUND}: ${M.PROBES.length} sondagens para ${M.NUMS.length} itens.</p>
      <p>Cada sondagem divide o intervalo ao meio, então <i>n</i> itens precisam de no máximo cerca de log₂ <i>n</i> sondagens: ${G[1].bin} para ${fmt(G[1].n)} itens, ${big.bin} para um milhão, onde a busca linear poderia precisar de um milhão de verificações. O preço é manter a lista ordenada.</p>
      ${pre(T.bisect.code)}
      ${outPre(T.bisect)}
      <p>O módulo <code>bisect</code> do Python faz isso por você: <code>bisect_left</code> informa onde um valor está, ou onde ele entraria (${bs[1]} para 13).</p>`,
    cam: cam('binary', -0.3, 0.4, 31), lit: 'sorted', look: {}, scene: 'binary',
    fig: "Metade descartada a cada sondagem",
  },
  {
    kicker: '7.2', title: "Ordenação por seleção", sub: "encontre o menor, coloque-o em seguida",
    body: `
      <p class="lede">A <b>ordenação por seleção</b> encontra o menor item e o troca para a frente, depois o menor dos restantes para o segundo lugar, e assim por diante.</p>
      ${pre(T.selection.code)}
      ${outPre(T.selection)}
      <p>A figura desenha cada valor como uma barra. Depois da passada 1, o menor, ${sel[1].xs[0]}, está na frente; depois de cada passada, mais uma barra (azul) está em seu lugar definitivo, e as barras que acabaram de se mover são vermelhas. A passada 2 não move nada, pois ${sel[2].xs[1]} já era o segundo.</p>
      <p>A passada 1 compara ${sel[0].xs.length - 1} pares, a passada 2 um a menos, e assim por diante: <i>n</i>(<i>n</i> − 1)/2 comparações no total, qualquer que seja a ordem. Para ${sel[0].xs.length} itens isso dá ${sel[0].xs.length * (sel[0].xs.length - 1) / 2}; para 1,000 itens, ${fmt(G[2].pairs)}. O trabalho cresce com <i>n</i>².</p>`,
    cam: cam('selection', -0.3, 0.4, 31), lit: 'selectionBars', look: {}, scene: 'selection',
    fig: "O menor dos restantes, a cada passada",
  },
  {
    kicker: '7.3', title: "Ordenação por inserção", sub: "deslize cada item para o seu lugar",
    body: `
      <p class="lede">A <b>ordenação por inserção</b> mantém o início da lista ordenado. Cada passada pega o próximo item e o desliza para a esquerda, passando pelos maiores, até o seu lugar entre eles.</p>
      ${pre(T.insertion.code)}
      ${outPre(T.insertion)}
      <p>Depois da passada <i>k</i>, os primeiros <i>k</i> + 1 itens (azuis) estão em ordem entre si, embora itens posteriores ainda possam entrar no meio deles: a passada 3 desliza o 1 até a frente. A passada 2 não move nada, pois 8 já é maior que tudo o que vem antes.</p>
      <p>Em uma lista quase ordenada, cada item desliza só um pouco, então a ordenação por inserção é rápida, perto de <i>n</i> passos. Em uma lista invertida, cada item desliza até o fim: cerca de <i>n</i>²/2 passos, como na ordenação por seleção.</p>`,
    cam: cam('insertion', -0.3, 0.4, 31), lit: 'insertionBars', look: {}, scene: 'insertion',
    fig: "Cada item deslizado para o seu lugar",
  },
  {
    kicker: '7.4', title: "Ordenação por intercalação", sub: "dividir, ordenar, intercalar",
    body: `
      <p class="lede">O <b>merge sort</b> é recursivo (página 3.6): divida a lista ao meio, ordene cada metade e depois <b>mescle</b> as duas metades ordenadas, pegando repetidamente o menor item da frente.</p>
      ${pre(T.merge.code)}
      ${outPre(T.merge)}
      <p>Uma parte com menos de 2 itens já está ordenada: o caso base. A figura mostra cada mesclagem conforme as chamadas retornam: primeiro os pares (<code>xs[0:2]</code>, <code>xs[2:4]</code>), depois a metade esquerda <code>xs[0:4]</code>, depois a metade direita, depois a lista inteira. A parte recém-mesclada é azul.</p>
      <p>Dividir ${mer[0].xs.length} itens ao meio chega a itens isolados em log₂ ${mer[0].xs.length} = 3 níveis, e as mesclagens de cada nível juntas tocam todos os <i>n</i> itens. Assim, o merge sort faz cerca de <i>n</i> log₂ <i>n</i> passos: para um milhão de itens, cerca de 20 milhões, contra meio trilhão da ordenação por seleção.</p>`,
    cam: cam('merge', -0.3, 0.3, 31), lit: 'mergeBars', look: {}, scene: 'merge',
    fig: "Metades ordenadas, mescladas",
  },
  {
    kicker: '7.5', title: "Big-O", sub: "como o trabalho cresce com n",
    body: `
      <p class="lede">A <b>notação Big-O</b> descreve como os passos de um algoritmo crescem conforme a entrada cresce, ignorando fatores constantes: a busca linear é O(<i>n</i>), a busca binária O(log <i>n</i>), a ordenação por seleção O(<i>n</i>²), o merge sort O(<i>n</i> log <i>n</i>).</p>
      ${pre(T.steps.code)}
      ${outPre(T.steps)}
      ${tbl(['n', "busca linear", "busca binária", "n(n − 1)/2"], G.map(g => [fmt(g.n), fmt(g.lin), g.bin, fmt(g.pairs)]))}
      <p>A figura desenha as curvas para <i>n</i> pequeno: <i>n</i>² (vermelha) logo deixa as outras para trás. A tabela mostra por que isso importa: com um milhão de itens, a busca binária precisa de ${big.bin} sondagens e uma ordenação <i>n</i>² de cerca de ${fmt(big.pairs)} comparações. A um bilhão de passos simples por segundo, isso dá cerca de 8 minutos, contra uma fração de segundo para <i>n</i> log <i>n</i>.</p>
      <p>O Big-O geralmente se refere ao <b>pior caso</b>. Um computador mais rápido multiplica a velocidade por uma constante; um algoritmo melhor muda a curva.</p>`,
    cam: cam('grow', 0, 0.2, 30), lit: 'curves', look: {}, scene: 'grow',
    fig: "log n, n, n log n, n²",
  },
  {
    kicker: '7.6', title: "Contando passos", sub: "lendo o Big-O a partir do código",
    body: `
      <p class="lede">O Big-O de um código simples pode ser lido a partir de seus laços. Um laço sobre <i>n</i> itens é O(<i>n</i>). Um laço dentro de outro, cada um sobre os itens, é O(<i>n</i>²).</p>
      ${pre(T.pairs.code)}
      ${outPre(T.pairs)}
      <p>Isso conta os pares de <i>n</i> itens: para cada <code>i</code>, o laço interno percorre os itens depois dele. Com <i>n</i> = 4 isso dá 3 + 2 + 1 = ${pc}, igual a <i>n</i>(<i>n</i> − 1)/2 = ${pf}. Comparar todos os pares, como faz uma verificação simples de duplicatas, é O(<i>n</i>²).</p>
      <p>Cuidado com laços escondidos: <code>x in a_list</code>, <code>a_list.index(x)</code> e <code>a_list.remove(x)</code> percorrem a lista, então colocar um deles dentro de um laço dá O(<i>n</i>²). <code>x in a_set</code> e as consultas a dicionários levam mais ou menos o mesmo tempo em qualquer tamanho (Capítulo 5), então transformar a lista em um conjunto antes costuma resolver.</p>`,
    cam: cam('pairs', -0.4), lit: 'pairsF', look: {}, scene: 'pairs',
    fig: "Um laço dentro de um laço",
  },
  {
    kicker: '7.7', title: "Ordenação na prática", sub: "sorted, sort e key",
    body: `
      <p class="lede">Em programas reais, use a ordenação do próprio Python: <code>sorted(xs)</code> devolve uma nova lista ordenada, e <code>xs.sort()</code> ordena no lugar. É o <b>Timsort</b>, uma mistura de merge sort e ordenação por inserção: O(<i>n</i> log <i>n</i>) no pior caso, e rápido em listas já parcialmente em ordem.</p>
      ${pre(T.practice.code)}
      ${outPre(T.practice)}
      <p><code>key=len</code> ordena pelo comprimento de cada palavra em vez de pela palavra em si. <code>min</code> e <code>max</code> também aceitam uma key.</p>
      ${pre(T.stable.code)}
      ${outPre(T.stable)}
      <p>A ordenação do Python é <b>estável</b>: itens com chaves iguais mantêm a sua ordem. “pear” continua antes de “kiwi” (ambas com 4 letras), e (“b”, 2) antes de (“a”, 2). <code>lambda p: p[1]</code> é uma função de uma linha que devolve o segundo item de cada par. <code>reverse=True</code> ordena do maior para o menor.</p>
      <p>Escrever as ordenações você mesmo é a forma de entendê-las; na prática, a função embutida é mais rápida e já foi testada.</p>`,
    cam: cam('practice', -0.4), lit: 'practiceH', look: {}, scene: 'practice',
    fig: "Ordenado por comprimento, de forma estável",
  },
];

const ba = s => M.binAt(M.U(s, 'binary'));
const sa = (s, k) => { const st = M.SORTS[k], a = M.seqAt(M.U(s, k), st.length); return { a, S: st[a.k] }; };
const sortPlate = (k, text) => ({ text, facts: s => { const { a, S } = sa(s, k); return [['step', a.k === 0 ? 'before' : a.k], ['list', list(S.xs)], ...(S.done ? [['blue', `índices ${S.done[0]} a ${S.done[1] - 1}`]] : [])]; } });
const ga = s => M.growAt(M.U(s, 'grow'));
export const PLATES = {
  ...M.MEM.reduce((o, k) => ({ ...o, ...memPlates(k, T[k], M.U) }), {}),
  sorted: { text: `A lista ordenada em que se procura ${M.TARGET}. Os itens fora de lo a hi estão descartados (abaixados); mid, o item sondado, é vermelho.`, facts: s => [['lo', ba(s).P.lo], ['mid', `${ba(s).P.mid} (contém ${ba(s).P.v})`], ['hi', ba(s).P.hi], ['probe', `${ba(s).i + 1} of ${M.PROBES.length}`]] },
  selectionBars: sortPlate('selection', "A lista como barras. Cada passada troca o menor item restante para o próximo lugar (azul: definitivo)."),
  insertionBars: sortPlate('insertion', "A lista como barras. Cada passada desliza o próximo item para a esquerda até o seu lugar na frente ordenada (azul)."),
  mergeBars: sortPlate('merge', "A lista como barras. Cada mesclagem combina duas partes vizinhas ordenadas em uma única parte ordenada (azul)."),
  curves: { text: "Passos em função de n para log₂ n, n, n log₂ n e n². Para n pequeno as curvas ficam próximas; conforme n cresce, n² se afasta.", facts: s => M.CURVES.map(C => [C.name, `${C.f(ga(s).n).toFixed(1)} com n = ${ga(s).n.toFixed(1)}`]) },
  n: { text: "Um tamanho de entrada n, e os passos que cada algoritmo daria com ele.", facts: s => M.CURVES.map(C => [C.what, C.f(ga(s).n).toFixed(1)]) },
};
