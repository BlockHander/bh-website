// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const t = tex.inline;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (k, { dx = 0, dy = 0, az = -3, el = 6, dist = 46 } = {}) => ({ target: [ST[k] + dx, 5 + dy, 0], az, el, dist });
const [m7, m5] = M.ODD;

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Demonstrações e indução", sub: "por que conferir exemplos não basta",
    body: `
      <p class="lede">Em 1772, Leonhard Euler notou que ${t("n^2 + n + 41")} dá um número primo para <i>n</i> = 0, 1, 2, 3, … A figura traça cada valor como uma barra, azul enquanto é primo.</p>
      <p>Ele continua primo por 40 valores seguidos, de <i>n</i> = 0 a ${M.FIRST_FAIL - 1}. Então, em <i>n</i> = ${M.FIRST_FAIL}, dá ${M.FAIL_VAL} = ${M.FAIL_ROOT} × ${M.FAIL_ROOT}. (Ele tinha de falhar até aí: em <i>n</i> = 40, a fórmula é 40 · 41 + 41 = 41 · 41.)</p>
      <p>Quarenta exemplos confirmando não tornaram verdadeira a afirmação “é sempre primo”. Uma <b>demonstração</b> é um argumento de que uma proposição vale em todos os casos, construído a partir de definições, axiomas e proposições já demonstradas, com cada passo seguindo uma regra de inferência (Capítulo 1).</p>
      <p>Este capítulo é uma caixa de ferramentas de métodos de demonstração: a demonstração direta (2.1), por contrapositiva e por absurdo (2.2), a indução matemática (2.3) e a indução forte (2.4), e como uma indução pode dar errado (2.5).</p>`,
    cam: cam('open'), lit: 'bars', look: {}, scene: 'open',
    fig: "Primo, primo, primo … não primo",
  },
  {
    kicker: '2.1', title: "Demonstração direta", sub: "da hipótese, passo a passo, até a conclusão",
    body: `
      <p class="lede">Para demonstrar <i>p</i> → <i>q</i> diretamente, suponha <i>p</i> e use definições e fatos conhecidos para chegar a <i>q</i>.</p>
      <p>As definições sustentam a demonstração. Um inteiro <i>n</i> é <b>par</b> se ${t("n = 2k")} para algum inteiro <i>k</i>, e <b>ímpar</b> se ${t("n = 2k + 1")}.</p>
      <p><b>Afirmação.</b> A soma de dois inteiros ímpares é par.</p>
      <p><b>Demonstração.</b> Sejam os inteiros ímpares ${t("2a + 1")} e ${t("2b + 1")}, com <i>a</i> e <i>b</i> inteiros. Então</p>
      <div class="eq">${tex(String.raw`(2a + 1) + (2b + 1) = 2a + 2b + 2 = 2(a + b + 1).`)}</div>
      <p>Como ${t("a + b + 1")} é um inteiro, a soma é par. ∎</p>
      <p>A figura a desenha para ${m7} e ${m5}: cada número ímpar é feito de pares de unidades com uma sobrando (em vermelho). Juntas, as duas sobras formam mais um par: ${m7} + ${m5} = ${M.SUM} = 2 · ${M.SUM / 2}. A imagem é um caso; a álgebra cobre todos os <i>a</i> e <i>b</i> de uma vez.</p>
      <p>Repare nos nomes: duas letras <i>diferentes</i>, <i>a</i> e <i>b</i>. Escrever os dois ímpares como ${t("2k + 1")} suporia silenciosamente que são iguais, e provaria apenas que ${t("n + n")} é par.</p>`,
    cam: cam('direct'), lit: 'odds', look: {}, scene: 'direct',
    fig: "Ímpar mais ímpar",
  },
  {
    kicker: '2.2', title: "Contrapositiva e absurdo", sub: "provar uma proposição pelo seu outro lado",
    body: `
      <p class="lede">Quando uma demonstração direta trava, dois métodos indiretos ajudam.</p>
      <p><b>Demonstração por contrapositiva.</b> Como <i>p</i> → <i>q</i> ≡ ¬<i>q</i> → ¬<i>p</i> (1.2), demonstre a segunda no lugar da primeira. <b>Afirmação:</b> se ${t('n^2')} é par, então <i>n</i> é par. <b>Demonstração:</b> suponha que <i>n</i> é ímpar, ${t("n = 2k + 1")}. Então ${t("n^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1")} é ímpar. Logo, um <i>n</i> ímpar dá um ${t('n^2')} ímpar, que é a contrapositiva. ∎</p>
      <p><b>Demonstração por absurdo.</b> Suponha que a proposição é falsa e deduza algo impossível. <b>Afirmação:</b> ${t(String.raw`\sqrt{2}`)} é irracional. <b>Demonstração:</b> suponha ${t(String.raw`\sqrt{2} = a/b`)} em fração irredutível. Então ${t("a^2 = 2b^2")}, logo ${t('a^2')} é par, logo <i>a</i> é par (a afirmação recém-demonstrada): ${t("a = 2c")}. Então ${t("4c^2 = 2b^2")}, logo ${t("b^2 = 2c^2")} e <i>b</i> também é par. Os dois serem pares contradiz a fração irredutível. ∎</p>
      <p><b>A demonstração de Euclides de que há infinitos primos</b> (Os Elementos, Livro IX, Proposição 20) é o outro clássico. Suponha que os primos fossem apenas ${t("p_1, \\dots, p_k")}. Seja ${t("N = p_1 p_2 \\cdots p_k + 1")}. Dividir <i>N</i> por qualquer ${t('p_i')} deixa resto 1, então nenhum deles divide <i>N</i>. Mas <i>N</i> &gt; 1 tem algum fator primo, que não está na lista: uma contradição.</p>
      ${tbl(["primos usados", "<i>N</i>", "fatores de <i>N</i>"], M.EUCLID.map(([k, N, f]) => [M.PRIMES.slice(0, k).join(', '), N, f.join(' × ')]))}
      <p>Cuidado: o próprio <i>N</i> não precisa ser primo. Com os ${M.NOT_PRIME_K} primeiros primos, ${M.EUCLID[M.NOT_PRIME_K - 1][1]} = ${M.EUCLID[M.NOT_PRIME_K - 1][2].join(' × ')}. A demonstração só precisa que os fatores primos de <i>N</i> sejam novos.</p>`,
    cam: cam('contra'), lit: 'newPrime', look: {}, scene: 'contra',
    fig: "Os primos de Euclides",
  },
  {
    kicker: '2.3', title: "Indução matemática", sub: "um primeiro dominó, e cada dominó derrubando o seguinte",
    body: `
      <p class="lede">Para demonstrar uma proposição <i>P</i>(<i>n</i>) para todo inteiro <i>n</i> ≥ 1, a <b>indução</b> demonstra duas coisas:</p>
      <ul>
        <li><b>base da indução:</b> <i>P</i>(1) é verdadeira;</li>
        <li><b>passo indutivo:</b> para todo <i>k</i> ≥ 1, se <i>P</i>(<i>k</i>) é verdadeira (a <b>hipótese de indução</b>), então <i>P</i>(<i>k</i> + 1) é verdadeira.</li>
      </ul>
      <p>Então <i>P</i>(1) dá <i>P</i>(2), que dá <i>P</i>(3), e assim por diante, como uma fileira de dominós.</p>
      <p><b>Afirmação.</b> ${t(String.raw`1 + 2 + \cdots + n = \dfrac{n(n+1)}{2}`)} para todo <i>n</i> ≥ 1.</p>
      <p><b>Base.</b> ${t(String.raw`1 = \tfrac{1 \cdot 2}{2}`)}.</p>
      <p><b>Passo indutivo.</b> Suponha ${t(String.raw`1 + \cdots + k = \tfrac{k(k+1)}{2}`)}. Some ${t("k + 1")} aos dois lados:</p>
      <div class="eq">${tex(String.raw`1 + \cdots + k + (k+1) = \frac{k(k+1)}{2} + (k+1) = \frac{(k+1)(k+2)}{2},`)}</div>
      <p>que é a fórmula para ${t("k + 1")}. ∎</p>
      <p>A figura mostra por que a fórmula é verdadeira. A soma é uma escada de <i>n</i> colunas. Uma segunda escada, de cabeça para baixo, encaixa por cima, formando um retângulo de <i>n</i> por <i>n</i> + 1, então o dobro da soma é ${t('n(n+1)')}. Para <i>n</i> = ${M.NMAX}: 1 + 2 + … + ${M.NMAX} = ${M.NMAX} · ${M.NMAX + 1} / 2 = ${M.tri(M.NMAX)}. Conta-se que o jovem Gauss achou 1 + … + 100 = ${M.tri(100)} dessa maneira.</p>`,
    cam: cam('induct'), lit: 'copy', look: {}, scene: 'induct',
    fig: "A escada, duplicada",
  },
  {
    kicker: '2.4', title: "Indução forte", sub: "apoiando-se em todos os casos anteriores, não só no último",
    body: `
      <p class="lede">Na <b>indução forte</b>, o passo indutivo pode supor <i>P</i>(<i>j</i>) para <i>todo</i> <i>j</i> até <i>k</i>, e não só <i>P</i>(<i>k</i>). Ela demonstra as mesmas proposições que a indução comum, mas algumas demonstrações precisam olhar mais para trás.</p>
      <p><b>Afirmação.</b> Todo valor de postagem de ${M.FROM} centavos ou mais pode ser formado com selos de ${M.STAMPS[0]} e de ${M.STAMPS[1]} centavos.</p>
      <p><b>Base.</b> Quatro casos, ${M.BASES.join(', ')}:</p>
      ${tbl(['cents', 'stamps'], M.BASES.map(n => [n, M.make(n).join(' + ')]))}
      <p><b>Passo indutivo.</b> Seja <i>k</i> ≥ ${M.BASES.at(-1)}, e suponha que todo valor de ${M.FROM} até <i>k</i> pode ser formado. Então ${t("k + 1 - 4 = k - 3")} é pelo menos ${M.FROM} e no máximo <i>k</i>, então pode ser formado; acrescente um selo de 4 centavos para obter ${t("k + 1")}. ∎</p>
      <p>O passo olha quatro casos para trás, e é por isso que precisa de quatro bases. Na figura, cada linha a partir de ${M.FROM + 4} é a linha quatro acima dela mais um selo vermelho de 4 centavos.</p>
      <p>O limite é justo: ${M.LAST_GAP} centavos não podem ser formados (nem ${M.NO_WAY.slice(0, -1).join(', ')}). A indução forte é também como se demonstra que todo inteiro ≥ 2 é um produto de primos: <i>k</i> + 1 é primo ou é um produto de dois números menores, cada um coberto pela hipótese.</p>`,
    cam: cam('strong'), lit: 'stampRows', look: {}, scene: 'strong',
    fig: "Postagem com selos de 4 e de 5",
  },
  {
    kicker: '2.5', title: "Quando a indução dá errado", sub: "todos os cavalos têm a mesma cor?",
    body: `
      <p class="lede">Uma demonstração por indução vale tanto quanto seu passo mais fraco. A famosa falsa demonstração de George Pólya mostra como um passo pode falhar silenciosamente para um valor de <i>k</i>.</p>
      <p><b>“Afirmação.”</b> Em qualquer grupo de <i>n</i> cavalos, todos têm a mesma cor.</p>
      <p><b>“Base.”</b> Um cavalo tem a mesma cor que ele mesmo. Verdade.</p>
      <p><b>“Passo.”</b> Tome <i>k</i> + 1 cavalos. Os primeiros <i>k</i> têm uma só cor pela hipótese, e os últimos <i>k</i> também. Os dois grupos se sobrepõem, então todos os <i>k</i> + 1 têm uma só cor.</p>
      <p>A falha: os dois grupos compartilham ${t("k - 1")} cavalos. Para <i>k</i> + 1 = ${M.HMAX} eles compartilham ${M.overlap(M.HMAX)}, mas para <i>k</i> + 1 = 2 eles não compartilham <b>nenhum</b>: o primeiro cavalo e o segundo cavalo são grupos separados, e nada liga suas cores. O passo de 1 para 2 falha, então todos os dominós seguintes nunca são derrubados.</p>
      <p>A lição: o passo indutivo precisa valer para <b>todo</b> <i>k</i> a partir da base. Confira à mão o menor caso do passo.</p>
      <p>Um <b>contraexemplo</b> é a outra maneira de mostrar que uma afirmação é falsa: um caso em que ela falha, como <i>n</i> = ${M.FIRST_FAIL} para o polinômio de Euler.</p>`,
    cam: cam('horses'), lit: 'overlap', look: {}, scene: 'horses',
    fig: "O passo de 1 para 2",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  bars: { text: "n² + n + 41 para n = 0 a 40. Azul: primo. A barra vermelha é o primeiro valor que não é.", facts: s => { const k = M.openAt(at(s, 'open')).k; return [['n', k], ['value', M.euler(k)], ['prime', M.isPrime(M.euler(k)) ? 'yes' : 'no']]; } },
  odds: { text: `Dois números ímpares, ${m7} = 2·${M.halves(m7)} + 1 e ${m5} = 2·${M.halves(m5)} + 1, como pares com uma unidade sobrando. As duas sobras formam um par.`, facts: () => [['sum', M.SUM], ['pairs', M.SUM / 2]] },
  primes: { text: "Uma lista de primos, supostamente todos eles.", facts: s => [["primos usados", M.contraAt(at(s, 'contra')).k]] },
  euclidN: { text: "N = o produto dos primos da lista, mais 1. Cada primo da lista deixa resto 1, então nenhum divide N.", facts: s => [['N', M.EUCLID[M.contraAt(at(s, 'contra')).k - 1][1]]] },
  newPrime: { text: "Um fator primo de N. Ele não pode estar na lista, então a lista não tinha todos os primos.", facts: s => [['factors', M.EUCLID[M.contraAt(at(s, 'contra')).k - 1][2].join(' × ')]] },
  stairs: { text: "A soma 1 + 2 + … + n como uma escada de n colunas.", facts: s => { const n = M.inductAt(at(s, 'induct')).n; return [['n', n], ['sum', M.triSum(n)]]; } },
  copy: { text: "A mesma escada virada. Com a primeira, preenche um retângulo de n por (n + 1), então o dobro da soma é n(n + 1).", facts: s => { const n = M.inductAt(at(s, 'induct')).n; return [['rectangle', `${n} × ${n + 1} = ${n * (n + 1)}`]]; } },
  stampRows: { text: `Postagem de ${M.FROM} a ${M.SROWS.at(-1)} centavos. As quatro primeiras linhas são as bases; cada linha seguinte acrescenta um selo de 4 centavos à linha quatro acima dela.`, facts: () => [['bases', M.BASES.join(', ')], ["maior valor impossível", `${M.LAST_GAP}¢`]] },
  horses: { text: "Uma fileira de n + 1 cavalos, dividida nos primeiros n e nos últimos n.", facts: s => [['horses', M.horsesAt(at(s, 'horses')).n1]] },
  overlap: { text: "Os dois grupos de n. O argumento precisa de um cavalo nos dois; com 2 cavalos não há nenhum.", facts: s => { const n1 = M.horsesAt(at(s, 'horses')).n1; return [['shared', M.overlap(n1)]]; } },
};
