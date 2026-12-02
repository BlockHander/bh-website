// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every set, map and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const t = tex.inline;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (k, { dx = 0, dy = 0, az = -3, el = 6, dist = 46 } = {}) => ({ target: [ST[k] + dx, 5 + dy, 0], az, el, dist });
const set = xs => `{${xs.join(', ')}}`;
const yes = b => (b ? 'yes' : 'no');

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Conjuntos, funções e relações", sub: "os substantivos da matemática",
    body: `
      <p class="lede">Um <b>conjunto</b> é uma coleção de objetos distintos, seus <b>elementos</b>. Quase todo objeto da matemática, de um sistema numérico a um grafo ou a uma tabela de banco de dados, é construído a partir de conjuntos.</p>
      <p>Na figura, o <b>universo</b> é <i>U</i> = ${set([1, 2, '…', 12])}. O conjunto <i>A</i> contém os múltiplos de 2 e o conjunto <i>B</i>, os múltiplos de 3:</p>
      <div class="eq">${tex(`A = \\{${M.A.join(', ')}\\}, \\quad B = \\{${M.B.join(', ')}\\}`)}</div>
      <p>Cada número cai em sua região. ${M.INTER.join(' and ')} estão nos dois, porque são múltiplos de 6. Quatro números, ${set(M.members(M.OPS[3][2]))}, não estão em nenhum. Um desenho assim é um <b>diagrama de Venn</b>.</p>
      <p>Notação: ${t("x \\in A")} significa que <i>x</i> é um elemento de <i>A</i>; ${t("A \\subseteq B")} significa que todo elemento de <i>A</i> está em <i>B</i>; ${t('|A|')} é o número de elementos (aqui ${t(`|A| = ${M.A.length}`)}); ∅ é o <b>conjunto vazio</b>. A ordem e a repetição não importam: {1, 2} = {2, 1, 1}.</p>
      <p>Este capítulo trata das operações com conjuntos (3.1), das funções (3.2), dos tamanhos de conjuntos infinitos (3.3) e das relações, com as relações de equivalência (3.4) e as ordens parciais (3.5).</p>`,
    cam: cam('open'), lit: 'elements', look: {}, scene: 'open',
    fig: "Múltiplos de 2 e de 3",
  },
  {
    kicker: '3.1', title: "Operações com conjuntos", sub: "união, interseção, diferença, complementar",
    body: `
      <p class="lede">Os conjuntos se combinam de modo parecido com as proposições (Capítulo 1), com <i>ou</i>, <i>e</i> e <i>não</i> se tornando união, interseção e complementar.</p>
      ${tbl(['operation', 'members', 'here'], [
        ["união <i>A</i> ∪ <i>B</i>", "em <i>A</i> ou <i>B</i> (ou em ambos)", set(M.UNION)],
        ["interseção <i>A</i> ∩ <i>B</i>", "em ambos", set(M.INTER)],
        ["diferença <i>A</i> − <i>B</i>", "em <i>A</i> mas não em <i>B</i>", set(M.members(M.OPS[2][2]))],
        ["complementar <i>A</i>ᶜ", "em <i>U</i> mas não em <i>A</i>", set(M.U.filter(x => !M.inA(x)))],
      ])}
      <p><b>Contando uma união.</b> Somar |<i>A</i>| e |<i>B</i>| conta a interseção duas vezes, então subtraia-a uma vez:</p>
      <div class="eq">${tex("|A \\cup B| = |A| + |B| - |A \\cap B|")}</div>
      <p>Aqui ${M.A.length} + ${M.B.length} − ${M.INTER.length} = ${M.UNION.length}. Este é o caso mais simples da <b>inclusão–exclusão</b> (Capítulo 4).</p>
      <p>As leis de De Morgan valem também para conjuntos: ${t("(A \\cup B)^c = A^c \\cap B^c")}. Na figura, o complementar da união é ${set(M.members(M.OPS[3][2]))}: os números que não são pares nem múltiplos de 3.</p>
      <p>Mais duas construções. O <b>conjunto das partes</b> 𝒫(<i>S</i>) é o conjunto de todos os subconjuntos de <i>S</i>; um conjunto de <i>n</i> elementos tem ${t('2^n')} subconjuntos, porque cada elemento está dentro ou fora (para {<i>a</i>, <i>b</i>, <i>c</i>}: ${M.POW}). O <b>produto cartesiano</b> ${t("A \\times B")} é o conjunto dos pares ordenados (<i>a</i>, <i>b</i>), e ${t("|A \\times B| = |A| \\cdot |B|")}: aqui ${M.A.length} · ${M.B.length} = ${M.A.length * M.B.length} pares.</p>`,
    cam: cam('ops'), lit: 'result', look: {}, scene: 'ops',
    fig: "Quatro operações",
  },
  {
    kicker: '3.2', title: "Funções", sub: "injetora, sobrejetora e ambas",
    body: `
      <p class="lede">Uma <b>função</b> ${t("f: X \\to Y")} associa a cada elemento do <b>domínio</b> <i>X</i> exatamente um elemento do <b>contradomínio</b> <i>Y</i>. Cada elemento de <i>X</i> tem uma seta saindo; um elemento de <i>Y</i> pode receber qualquer número de setas.</p>
      <ul>
        <li><b>Injetora</b>: dois elementos de <i>X</i> nunca vão para o mesmo lugar. ${t("f(a) = f(b) \\Rightarrow a = b")}.</li>
        <li><b>Sobrejetora</b>: todo elemento de <i>Y</i> é atingido. O conjunto dos valores atingidos é a <b>imagem</b>.</li>
        <li>Uma <b>bijeção</b> é as duas coisas: um emparelhamento perfeito. Só uma bijeção tem uma <b>função inversa</b> ${t('f^{-1}')}, que percorre as setas de trás para a frente.</li>
      </ul>
      ${tbl(['function', 'one-to-one', 'onto'], M.FUNCS.map(f => [f[0], yes(M.injective(f)), yes(M.surjective(f))]))}
      <p>A figura percorre quatro delas. O vermelho marca um elemento do contradomínio atingido duas vezes (não é injetora) ou nenhuma (não é sobrejetora).</p>
      <p>Em conjuntos finitos, a contagem decide muito: uma função injetora exige ${t("|X| \\le |Y|")}, uma sobrejetora exige ${t("|X| \\ge |Y|")}, e uma bijeção exige ${t("|X| = |Y|")}. O primeiro fato, virado do avesso, é o princípio da casa dos pombos (Capítulo 4).</p>
      <p>A <b>composição</b> ${t("g \\circ f")} aplica <i>f</i> primeiro, depois <i>g</i>: ${t("(g \\circ f)(x) = g(f(x))")}.</p>`,
    cam: cam('funcs'), lit: 'arrows', look: {}, scene: 'funcs',
    fig: "Quatro funções",
  },
  {
    kicker: '3.3', title: "Cardinalidade e infinito", sub: "alguns conjuntos infinitos são maiores que outros",
    body: `
      <p class="lede">Dois conjuntos têm a mesma <b>cardinalidade</b> quando existe uma bijeção entre eles. Para conjuntos finitos, isso significa apenas o mesmo número de elementos. Para conjuntos infinitos, leva a algo surpreendente.</p>
      <p>Um conjunto é <b>enumerável</b> se é finito ou tem a cardinalidade dos números naturais ℕ = {0, 1, 2, …}: seus elementos podem ser listados como um primeiro, um segundo, um terceiro, …</p>
      <p>Os inteiros ℤ são enumeráveis, embora pareçam o dobro: liste-os como ${[0, 1, 2, 3, 4, 5, 6].map(M.toZ).map(x => (x < 0 ? `−${-x}` : x)).join(', ')}, … Todo inteiro aparece exatamente uma vez, então isso é uma bijeção ℕ → ℤ. Os racionais positivos também são enumeráveis (liste as frações pela soma do numerador e do denominador).</p>
      <p>O <b>argumento da diagonal de Cantor</b> (1891) mostra que as sequências binárias infinitas <b>não</b> são enumeráveis. Suponha que uma lista contivesse todas elas. Construa uma nova sequência invertendo a diagonal: seu dígito <i>i</i> é o oposto do dígito <i>i</i> da sequência <i>i</i>. Na figura, a diagonal lê ${M.DIAG.join('')}…, então a nova sequência começa com ${M.FLIP}…</p>
      <p>A nova sequência difere da sequência 1 no dígito 1, da sequência 2 no dígito 2, e assim por diante: ela não está em nenhuma linha da lista. Portanto, nenhuma lista contém todas elas.</p>
      <p>As sequências binárias se comportam como os números reais entre 0 e 1 (suas expansões binárias), então os <b>números reais não são enumeráveis</b>: um infinito estritamente maior que ℕ.</p>`,
    cam: cam('diag'), lit: 'flipped', look: {}, scene: 'diag',
    fig: "A diagonal, invertida",
  },
  {
    kicker: '3.4', title: "Relações e equivalência", sub: "reflexiva, simétrica, transitiva",
    body: `
      <p class="lede">Uma <b>relação</b> <i>R</i> em um conjunto <i>A</i> é um conjunto de pares ordenados de ${t("A \\times A")}; escreve-se ${t("a \\mathrel{R} b")} quando (<i>a</i>, <i>b</i>) pertence a ela. “É menor que”, “divide” e “faz aniversário no mesmo dia que” são relações.</p>
      ${tbl(['property', 'meaning'], [
        ['reflexive', "<i>a R a</i> para todo <i>a</i>"],
        ['symmetric', "se <i>a R b</i>, então <i>b R a</i>"],
        ['antisymmetric', "se <i>a R b</i> e <i>b R a</i>, então <i>a</i> = <i>b</i>"],
        ['transitive', "se <i>a R b</i> e <i>b R c</i>, então <i>a R c</i>"],
      ])}
      <p>Uma <b>relação de equivalência</b> é reflexiva, simétrica e transitiva: ela se comporta como “é o mesmo que, em algum aspecto”. Suas <b>classes de equivalência</b> dividem o conjunto em partes que não se sobrepõem, uma <b>partição</b>.</p>
      <p>Na figura, <i>a</i> ~ <i>b</i> quando <i>a</i> − <i>b</i> é múltiplo de ${M.MOD} (os números têm o mesmo resto na divisão por ${M.MOD}). Conferindo em {0, …, 11}: reflexiva ${yes(M.REFLEXIVE)}, simétrica ${yes(M.SYMMETRIC)}, transitiva ${yes(M.TRANSITIVE)}. As ${M.MOD} classes são</p>
      ${tbl(['class', 'members'], M.CLASSES.map((c, r) => [`[${r}]`, `${set(c)}, …`]))}
      <p>Todo número cai em exatamente uma classe. Essa relação, a congruência módulo <i>n</i>, é o alicerce do Capítulo 5.</p>`,
    cam: cam('equiv'), lit: 'classes', look: {}, scene: 'equiv',
    fig: "Classes módulo 3",
  },
  {
    kicker: '3.5', title: "Ordens parciais", sub: "divisibilidade e o diagrama de Hasse",
    body: `
      <p class="lede">Uma <b>ordem parcial</b> é uma relação reflexiva, <b>antissimétrica</b> e transitiva. Ela ordena as coisas, mas não necessariamente todas elas.</p>
      <p>“Divide”, nos inteiros positivos, é uma: <i>a</i> | <i>a</i>; se <i>a</i> | <i>b</i> e <i>b</i> | <i>a</i>, então <i>a</i> = <i>b</i>; e se <i>a</i> | <i>b</i> e <i>b</i> | <i>c</i>, então <i>a</i> | <i>c</i>.</p>
      <p>Um <b>diagrama de Hasse</b> desenha uma ordem parcial de modo compacto: cada elemento é um ponto, e uma aresta sobe de <i>a</i> para <i>b</i> quando <i>a</i> está abaixo de <i>b</i> sem nada entre eles. Os laços (reflexividade) e os atalhos (transitividade) ficam de fora, pois podem ser deduzidos. A figura mostra os divisores de ${M.TOP}, ${set(M.DIVS)}, com ${M.COVERS.length} arestas: ${M.COVERS.map(([a, b]) => `${a}–${b}`).join(', ')}.</p>
      <p>Dois elementos são <b>comparáveis</b> se um está abaixo do outro. Aqui ${M.INCOMPARABLE.map(([a, b]) => `${a} and ${b}`).join(', ')} não são: nenhum divide o outro. É isso que torna a ordem <i>parcial</i>. Uma <b>cadeia</b> é um conjunto de elementos dois a dois comparáveis, como ${M.CHAINS[0].join(' | ')} e ${M.CHAINS[1].join(' | ')}, percorrida na figura.</p>
      <p>Uma <b>ordem total</b> torna todo par comparável, como ≤ nos inteiros. As ordens parciais modelam pré-requisitos: uma tarefa pode começar quando tudo que está abaixo dela está feito, e uma <b>ordenação topológica</b> lista os elementos em uma ordem que respeita todos eles.</p>`,
    cam: cam('poset'), lit: 'chain', look: {}, scene: 'poset',
    fig: "Divisores de 12",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  openA: { text: `Conjunto A: os múltiplos de 2 em U.`, facts: () => [['A', set(M.A)], ['|A|', M.A.length]] },
  openB: { text: `Conjunto B: os múltiplos de 3 em U.`, facts: () => [['B', set(M.B)], ['|B|', M.B.length]] },
  elements: { text: "Os doze elementos de U, cada um colocado em sua região: só A, ambos, só B ou nenhum.", facts: () => [["em ambos", set(M.INTER)], ["em nenhum", set(M.members(M.OPS[3][2]))]] },
  opsA: { text: "Conjunto A: os múltiplos de 2.", facts: () => [['|A|', M.A.length]] },
  opsB: { text: "Conjunto B: os múltiplos de 3.", facts: () => [['|B|', M.B.length]] },
  result: { text: "Os membros da operação mostrada, elevados e acesos.", facts: s => { const o = M.OPS[M.opsAt(at(s, 'ops')).k]; return [[o[1], `${o[0]} = ${set(M.members(o[2]))}`], ['size', M.members(o[2]).length]]; } },
  domain: { text: "O domínio: cada elemento tem exatamente uma seta saindo.", facts: s => [['size', M.FUNCS[M.funcsAt(at(s, 'funcs')).k][1].length]] },
  codomain: { text: "O contradomínio. Vermelho: atingido mais de uma vez, ou nenhuma.", facts: s => [['size', M.FUNCS[M.funcsAt(at(s, 'funcs')).k][2].length]] },
  arrows: { text: "As setas da função.", facts: s => { const f = M.FUNCS[M.funcsAt(at(s, 'funcs')).k]; return [['kind', f[0]], ['one-to-one', yes(M.injective(f))], ['onto', yes(M.surjective(f))]]; } },
  list: { text: "Uma suposta lista de todas as sequências binárias infinitas (os seis primeiros dígitos das seis primeiras). A diagonal está acesa em vermelho.", facts: () => [['diagonal', M.DIAG.join('') + '…']] },
  flipped: { text: "A diagonal com todos os dígitos invertidos: ela difere da sequência i no dígito i, então não está na lista.", facts: () => [["nova sequência", M.FLIP + '…']] },
  classes: { text: `As classes de equivalência da congruência módulo ${M.MOD}: os números com resto 0, 1 e 2.`, facts: () => M.CLASSES.map((c, r) => [`[${r}]`, `${set(c)}, …`]) },
  numbers: { text: "Os números de 0 a 11, cada um colocado em sua única classe.", facts: s => { const k = Math.min(M.equivAt(at(s, 'equiv')).k, M.EQ_SET.length - 1); return [['now', `${k} → [${k % M.MOD}]`]]; } },
  hasse: { text: `O diagrama de Hasse dos divisores de ${M.TOP} pela divisibilidade: subir por uma aresta significa “divide”.`, facts: () => [['elements', M.DIVS.length], ['edges', M.COVERS.length]] },
  chain: { text: "Uma cadeia: um conjunto de elementos em que quaisquer dois são comparáveis.", facts: s => [['chain', M.CHAINS[M.posetAt(at(s, 'poset')).c].join(' | ')]] },
};
