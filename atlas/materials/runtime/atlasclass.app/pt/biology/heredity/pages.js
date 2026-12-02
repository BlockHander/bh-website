// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => x.toLocaleString('en-US');
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(x)); return `${(x / 10 ** e).toFixed(n - 1)} × 10<sup>${e}</sup>`; };
const pct = x => `${+(x * 100).toFixed(1)}%`;
const CLS = M.CLASSES, H2 = M.MEIOSIS.human2n, HN = M.MEIOSIS.humanN;
const stageRow = (name, k) => `<tr><td>${name}</td><td>${M.COUNTS[k][0]}</td><td>${M.COUNTS[k][1]}</td><td>${M.COUNTS[k][2]}</td><td>${M.DNA[k]}</td></tr>`;

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Hereditariedade", sub: "meiose e Mendel",
    body: `
      <p class="lede">Um genitor transmite metade de seus cromossomos. Qual metade é uma questão de acaso, e foi esse acaso que Mendel contou.</p>
      <p>Na figura, uma célula com quatro cromossomos origina quatro células com dois. Os cromossomos vermelhos vieram da mãe da célula, os azuis, do pai. Cada nova célula recebe um de cada par, mas qual deles é aleatório.</p>
      <p>Este capítulo acompanha os cromossomos ao longo da <b>meiose</b>, mostra como a meiose os embaralha e usa a probabilidade para prever os descendentes de um cruzamento. Depois, trata dos padrões que as proporções de Mendel não descrevem, do papel do ambiente no fenótipo e do que acontece quando os cromossomos são separados de forma errada.</p>`,
    cam: { target: [ST.meiosis, 0, 0], az: -10, el: 8, dist: 33 }, lit: 'homologs', look: {}, scene: 'meiosis',
    fig: "Meiose em uma célula com 2n = 4",
  },
  {
    kicker: '5.1', title: "Meiose", sub: "uma célula diploide, quatro células haploides",
    body: `
      <p class="lede">A meiose produz gametas (óvulos e espermatozoides) com metade do número de cromossomos do genitor.</p>
      <p>Uma célula <b>diploide</b> (2<i>n</i>) tem dois conjuntos de cromossomos, um de cada genitor. Os dois cromossomos de um par são <b>cromossomos homólogos</b>: o mesmo comprimento, os mesmos genes na mesma ordem, possivelmente com versões diferentes (<b>alelos</b>) desses genes. As células do corpo humano têm 2<i>n</i> = ${H2}; os gametas humanos são <b>haploides</b>, <i>n</i> = ${HN}.</p>
      <p>Antes da meiose, o DNA é copiado, de modo que cada cromossomo fica com duas <b>cromátides-irmãs</b> idênticas unidas por um centrômero. Depois ocorrem duas divisões:</p>
      <p>A <b>meiose I</b> separa os homólogos. Os pares se alinham juntos no meio da célula e um de cada par vai para cada polo. Cada uma das duas células agora é haploide, embora seus cromossomos ainda tenham duas cromátides.</p>
      <p>A <b>meiose II</b> separa as cromátides-irmãs, de modo parecido com a mitose. Resultado: quatro células haploides.</p>
      <table class="data">
        <tr><th>na figura</th><th>células</th><th>cromossomos por célula</th><th>cromátides cada</th><th>DNA por célula</th></tr>
        ${stageRow("antes da meiose I", 0)}${stageRow("depois da meiose I", 3)}${stageRow("depois da meiose II", 5)}
      </table>
      <p>O DNA por célula está em unidades do DNA de um gameta. A mitose mantém o número de cromossomos e produz células idênticas; a meiose o reduz à metade e produz células diferentes entre si. A fecundação une dois gametas haploides e restaura 2<i>n</i>.</p>`,
    cam: { target: [ST.meiosis, 0, 0], az: 0, el: 3, dist: 31 }, lit: 'cell', look: {}, scene: 'meiosis',
    fig: "Duas divisões reduzem o número à metade",
  },
  {
    kicker: '5.2', title: "Permutação (crossing-over)", sub: "os homólogos trocam segmentos",
    body: `
      <p class="lede">Enquanto os homólogos estão pareados no início da meiose I, cromátides não irmãs trocam segmentos correspondentes. Isso é o <b>crossing over</b>.</p>
      <p>Os homólogos pareados, quatro cromátides juntas, formam uma <b>tétrade</b>. Uma cromátide do homólogo vermelho e uma do azul se quebram no mesmo lugar e se unem uma à outra. O ponto onde se cruzam é um <b>quiasma</b>.</p>
      <p>Na figura, o gene <i>A</i> fica acima do crossing over e o gene <i>B</i> abaixo dele. O homólogo vermelho carregava <i>A</i> e <i>B</i>, o azul, <i>a</i> e <i>b</i>. Depois da meiose, as quatro cromátides carregam:</p>
      <table class="data">
        <tr>${M.CROSS_OUT.map(([g]) => `<td><i>${g}</i></td>`).join('')}</tr>
        <tr>${M.CROSS_OUT.map(([, k]) => `<td>${k}</td>`).join('')}</tr>
      </table>
      <p>As cromátides <b>recombinantes</b> carregam combinações de alelos que nenhum dos cromossomos dos genitores tinha. O crossing over é a razão pela qual cada cromossomo que um gameta recebe é um mosaico dos dois homólogos, e não uma cópia de nenhum deles.</p>
      <p>Dois genes distantes em um cromossomo têm mais chance de sofrer um crossing over entre eles do que dois genes próximos (5.4).</p>`,
    cam: { target: [ST.cross, -0.1, 0], az: -6, el: 4, dist: 21 }, lit: 'chiasma', look: {}, scene: 'cross',
    fig: "Uma permutação entre A e B",
  },
  {
    kicker: '5.2', title: "Segregação independente e fecundação aleatória", sub: "mais combinações do que pessoas",
    body: `
      <p class="lede">Na metáfase I, cada par de homólogos se alinha com o cromossomo materno de um lado ou do outro, independentemente de todos os outros pares. Isso é a <b>segregação independente</b>.</p>
      <p>Na figura, o par longo carrega o gene <i>A</i> e o par curto, o gene <i>B</i>. Um alinhamento envia <i>A B</i> para um polo e <i>a b</i> para o outro. Sua imagem espelhada envia <i>A b</i> e <i>a B</i>. Ao longo de muitas meioses, os quatro tipos de gameta são igualmente comuns.</p>
      <p>Com <i>n</i> pares, há 2<sup><i>n</i></sup> combinações. Para um ser humano, <i>n</i> = ${HN}:</p>
      <div class="eq">${tex(String.raw`2^{${HN}} = ${big(M.HUMAN_GAMETES).replace(/,/g, '{,}')}`)}</div>
      <p><b>Fecundação aleatória.</b> Qualquer um desses óvulos pode encontrar qualquer um desses espermatozoides, então um casal poderia gerar ${tex.inline(String.raw`2^{${HN}} \times 2^{${HN}}`)} ≈ ${sci(M.HUMAN_ZYGOTES)} zigotos diferentes, antes de o crossing over acrescentar ainda mais.</p>
      <p>Juntos, o crossing over, a segregação independente e a fecundação aleatória tornam cada descendente da reprodução sexuada geneticamente único (exceto gêmeos idênticos) e dão à seleção natural variação sobre a qual atuar.</p>`,
    cam: { target: [ST.assort, -0.85, 0], az: 0, el: 4, dist: 26.5 }, lit: 'gameteTypes', look: {}, scene: 'assort',
    fig: "Dois pares, duas formas de alinhar",
  },
  {
    kicker: '5.3', title: "Lei da segregação de Mendel", sub: "um alelo de cada genitor",
    body: `
      <p class="lede">Mendel cruzou ervilheiras e contou os descendentes. Quando cruzou os híbridos de plantas de sementes lisas e de sementes rugosas, a geração seguinte (F<sub>2</sub>) foi de cerca de 3 lisas : 1 rugosa.</p>
      <table class="data">
        <tr><th>característica</th><th>dominante</th><th>recessivo</th><th>proporção</th></tr>
        ${M.MENDEL.map(m => `<tr><td>${m.trait}</td><td>${big(m.D)} ${m.dom}</td><td>${big(m.R)} ${m.rec}</td><td>${f(M.ratio(m))} : 1</td></tr>`).join('')}
      </table>
      <p>Um gene existe em alelos: <i>R</i> (liso) e <i>r</i> (rugoso). O par de alelos de um organismo é o seu <b>genótipo</b>; a característica que ele mostra é o seu <b>fenótipo</b>. <i>RR</i> e <i>rr</i> são <b>homozigotos</b>, <i>Rr</i> é <b>heterozigoto</b>. <i>R</i> é <b>dominante</b>: as sementes <i>Rr</i> são lisas. <i>r</i> é <b>recessivo</b>: só aparece em <i>rr</i>.</p>
      <p><b>A lei da segregação.</b> Os dois alelos de um gene se separam em gametas diferentes, e metade dos gametas leva cada um. Isso acontece na meiose I: os homólogos que os carregam vão para polos opostos.</p>
      <p>O <b>quadro de Punnett</b> cruza cada tipo de óvulo com cada tipo de espermatozoide: <i>Rr</i> × <i>Rr</i> dá 1 <i>RR</i> : 2 <i>Rr</i> : 1 <i>rr</i>, ou seja, 3 lisas : 1 rugosa.</p>
      <p>Uma semente lisa pode ser <i>RR</i> ou <i>Rr</i>. Um <b>cruzamento-teste</b> com uma planta <i>rr</i> mostra qual é: <i>RR</i> dá só descendentes lisos, <i>Rr</i> dá metade rugosos.</p>
    `,
    cam: { target: [ST.mono + 0.2, 0.1, 0], az: 0, el: 4, dist: 21 }, lit: 'monoSeeds', look: {}, scene: 'mono',
    fig: "Rr × Rr",
  },
  {
    kicker: '5.3', title: "Dois genes e as regras da probabilidade", sub: '9 : 3 : 3 : 1',
    body: `
      <p class="lede">Genes em cromossomos diferentes são herdados independentemente um do outro: a <b>lei da segregação independente</b> de Mendel, resultado do alinhamento independente dos pares (5.2).</p>
      <p>Assim, dois genes podem ser tratados um de cada vez e combinados com duas regras:</p>
      <p><b>Regra do produto.</b> Para eventos independentes, P(<i>A</i> e <i>B</i>) = P(<i>A</i>) × P(<i>B</i>).<br><b>Regra da soma.</b> Para eventos mutuamente exclusivos, P(<i>A</i> ou <i>B</i>) = P(<i>A</i>) + P(<i>B</i>).</p>
      <p><b>Exemplo.</b> <i>RrYy</i> × <i>RrYy</i>, com amarelo (<i>Y</i>) dominante sobre verde (<i>y</i>). Cada gene sozinho dá 3/4 dominante e 1/4 recessivo:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(\text{round, yellow}) &= \tfrac34\times\tfrac34 = \tfrac{9}{16}\\ P(\text{wrinkled, green}) &= \tfrac14\times\tfrac14 = \tfrac{1}{16}\end{aligned}`)}</div>
      <table class="data">
        <tr><th>fenótipo</th>${CLS.map(c => `<td>${c}</td>`).join('')}</tr>
        <tr><th>de 16</th>${M.DI_COUNTS.map(k => `<td>${k}</td>`).join('')}</tr>
      </table>
      <p>A regra da soma encontra um heterozigoto: em <i>Rr</i> × <i>Rr</i>, <i>Rr</i> surge como óvulo <i>R</i> com espermatozoide <i>r</i> ou óvulo <i>r</i> com espermatozoide <i>R</i>, ¼ + ¼ = ½.</p>
      <p>As regras funcionam onde um quadro de Punnett não serviria: de <i>AaBbCc</i> × <i>AaBbCc</i>, P(<i>aabbcc</i>) = (¼)³ = 1/64.</p>
      <p>Na figura, o formato de cada semente é o seu formato; branco representa amarelo e cinza representa verde.</p>
    `,
    cam: { target: [ST.di + 0.1, 0.1, 0], az: 0, el: 4, dist: 33 }, lit: 'diSeeds', look: {}, scene: 'di',
    fig: "RrYy × RrYy",
  },
  {
    kicker: '5.3', title: "Testando uma proporção: qui-quadrado", sub: "a diferença é só acaso?",
    body: `
      <p class="lede">Contagens reais nunca coincidem exatamente com uma proporção prevista. O <b>teste do qui-quadrado</b> pergunta se a diferença é pequena o bastante para ser acaso.</p>
      <div class="eq">${tex(String.raw`\chi^2 = \sum \frac{(o-e)^2}{e}`)}</div>
      <p>em que <i>o</i> é cada contagem observada e <i>e</i> a contagem esperada. A <b>hipótese nula</b> aqui: os dois genes se segregam independentemente, então a F<sub>2</sub> é 9 : 3 : 3 : 1. Mendel contou ${M.NTOT} sementes:</p>
      <table class="data">
        <tr><th></th><th><i>o</i></th><th><i>e</i></th><th>(<i>o</i> − <i>e</i>)²/<i>e</i></th></tr>
        ${CLS.map((c, k) => `<tr><td>${c}</td><td>${M.OBS[k]}</td><td>${M.EXP[k]}</td><td>${f((M.OBS[k] - M.EXP[k]) ** 2 / M.EXP[k], 3)}</td></tr>`).join('')}
        <tr><th>total</th><td>${M.NTOT}</td><td>${M.NTOT}</td><td>χ² = ${f(M.CHI2, 2)}</td></tr>
      </table>
      <p>Graus de liberdade = classes − 1 = ${M.CHI.df}. Na folha de fórmulas, o valor crítico para <i>p</i> = 0.05 é ${M.CRIT[3]}. Como ${f(M.CHI2)} < ${M.CRIT[3]}, <b>não rejeitamos</b> a hipótese nula: desvios desse tamanho são o que o acaso produz.</p>
      <p>Um χ² acima do valor crítico a rejeitaria: os genes podem estar ligados (5.4), ou algum genótipo pode sobreviver pior. Use contagens, nunca porcentagens; e não rejeitar apoia uma hipótese, mas não a prova.</p>
    `,
    cam: { target: [ST.chi + 0.8, 0.2, 0], az: 0, el: 4, dist: 32 }, lit: 'chiBar', look: {}, scene: 'chi',
    fig: "Observado e esperado",
  },
  {
    kicker: '5.4', title: "Genes ligados e unidades de mapa", sub: "genes que são herdados juntos",
    body: `
      <p class="lede">Genes próximos no mesmo cromossomo estão <b>ligados</b>: tendem a ser herdados juntos e não se segregam independentemente.</p>
      <p>Só uma permuta entre eles os separa. Na figura, uma permuta entre <i>A</i> e <i>B</i> produz cromátides recombinantes; uma fora desse trecho mantém as combinações como estavam.</p>
      <p><b>Cruzamento-teste.</b> Uma mosca que recebeu <i>A B</i> de um dos pais e <i>a b</i> do outro é cruzada com <i>aabb</i>. Se os genes se segregassem independentemente, as quatro classes seriam 1 : 1 : 1 : 1. Não são:</p>
      <table class="data">
        <tr><th>descendentes</th><th>número</th><th></th></tr>
        ${M.TESTCROSS.map(([g, n, k]) => `<tr><td><i>${g}</i></td><td>${n}</td><td>${k}</td></tr>`).join('')}
      </table>
      <div class="eq">${tex(String.raw`\text{RF} = \frac{${M.TESTCROSS[2][1]} + ${M.TESTCROSS[3][1]}}{${M.TC_N}} = ${M.RF.toFixed(2)}`)}</div>
      <p>FR é a <b>frequência de recombinação</b>. Uma <b>unidade de mapa</b> (centimorgan) corresponde a 1% de recombinação, então <i>A</i> e <i>B</i> estão a ${+(M.RF * 100).toFixed(1)} unidades de mapa. Quanto mais distantes, mais permutas caem entre eles: maior frequência. Ela nunca passa de 50%, que é o valor de genes não ligados.</p>
      <p><b>Mapeamento.</b> Se <i>A</i>–<i>B</i> é ${M.MAP3.AB}, <i>B</i>–<i>C</i> é ${M.MAP3.BC} e <i>A</i>–<i>C</i> é ${M.MAP3.AC}, então ${M.MAP3.AB} + ${M.MAP3.BC} = ${M.MAP3.AC}: a ordem é <i>A</i>–<i>B</i>–<i>C</i>.</p>
    `,
    cam: { target: [ST.link, -1.1, 0], az: 0, el: 4, dist: 29 }, lit: 'crossPoint', look: {}, scene: 'link',
    fig: "Onde ocorre a permutação",
  },
  {
    kicker: '5.4', title: "Genes ligados ao sexo", sub: "os filhos recebem o X da mãe",
    body: `
      <p class="lede">Em humanos e em moscas-das-frutas, as fêmeas são XX e os machos XY. Genes no cromossomo X são <b>ligados ao X</b>; o pequeno Y carrega poucos genes.</p>
      <p>Um macho tem um só X, então qualquer alelo que ele carregue se manifesta, dominante ou recessivo. Uma fêmea mostra uma característica recessiva ligada ao X só se os dois X’s a carregarem; com uma cópia, ela é <b>portadora</b>.</p>
      <p><b>As moscas de Morgan.</b> Olhos brancos (<i>r</i>) é um alelo recessivo ligado ao X. Uma fêmea portadora X<sup><i>R</i></sup>X<sup><i>r</i></sup> × um macho de olhos vermelhos X<sup><i>R</i></sup>Y:</p>
      <table class="data">
        <tr><th></th><th>filhas</th><th>filhos</th></tr>
        <tr><td>olhos vermelhos</td><td>todas (metade portadoras)</td><td>metade</td></tr>
        <tr><td>olhos brancos</td><td>nenhuma</td><td>metade</td></tr>
      </table>
      <p>Um pai dá seu X a todas as filhas e seu Y a todos os filhos. Assim, uma característica recessiva ligada ao X é bem mais comum em machos, em geral chega a eles por mães portadoras e nunca passa de pai para filho.</p>
      <p>Exemplos humanos: daltonismo para vermelho e verde e hemofilia.</p>
    `,
    cam: { target: [ST.sex + 0.1, 0.1, 0], az: 0, el: 4, dist: 24 }, lit: 'eyes', look: {}, scene: 'sex',
    fig: "Xᴿ Xʳ × Xᴿ Y",
  },
  {
    kicker: '5.4', title: "Além da dominância simples", sub: "muitos padrões de herança",
    body: `
      <p class="lede">As proporções de Mendel supõem um gene, dois alelos, um dominante e uma característica. Muitas características quebram uma dessas condições.</p>
      <table class="data">
        <tr><th>padrão</th><th>o que acontece</th><th>exemplo</th></tr>
        <tr><td><b>dominância incompleta</b></td><td>o heterozigoto é intermediário</td><td>boca-de-leão vermelha × branca dá rosa; F<sub>2</sub> 1 vermelha : 2 rosas : 1 branca</td></tr>
        <tr><td><b>codominância</b></td><td>os dois alelos se manifestam por inteiro</td><td><i>I<sup>A</sup>I<sup>B</sup></i>: sangue tipo AB</td></tr>
        <tr><td><b>alelos múltiplos</b></td><td>mais de dois alelos na população</td><td>ABO: <i>I<sup>A</sup></i>, <i>I<sup>B</sup></i>, <i>i</i></td></tr>
        <tr><td><b>poligenia</b></td><td>vários genes se somam</td><td>altura humana, cor da pele</td></tr>
        <tr><td><b>pleiotropia</b></td><td>um gene afeta várias características</td><td>o alelo da anemia falciforme</td></tr>
      </table>
      <p><b>Poligenia.</b> Na figura, três genes somam cada um uma unidade da característica por alelo maiúsculo. <i>AaBbCc</i> × <i>AaBbCc</i> dá 64 combinações igualmente prováveis, e o número de alelos maiúsculos se distribui em forma de sino, ${M.POLY_COUNTS.join(' : ')}. Com mais genes e a influência do ambiente, os degraus se misturam em variação contínua.</p>
      <p><b>Pleiotropia.</b> O alelo da anemia falciforme muda um aminoácido da hemoglobina. Seus efeitos incluem hemácias em forma de foice, anemia, dor, danos a vários órgãos e, em heterozigotos, resistência à malária.</p>
      <p>Essas características não dão as proporções de Mendel; um teste do qui-quadrado contra 3 : 1 ou 9 : 3 : 3 : 1 as rejeitará.</p>
    `,
    cam: { target: [ST.poly, -0.1, 0], az: 0, el: 4, dist: 25 }, lit: 'polyDots', look: {}, scene: 'poly',
    fig: "Três genes se somam",
  },
  {
    kicker: '5.4', title: "Genes fora do núcleo", sub: "as mitocôndrias vêm com o óvulo",
    body: `
      <p class="lede">As mitocôndrias e os cloroplastos têm DNA próprio. Seus genes não seguem as leis de Mendel.</p>
      <p>Essas organelas não são divididas pela meiose. Elas são repartidas ao acaso entre as células-filhas e os gametas, junto com o citoplasma.</p>
      <p>Em humanos e outros animais, as mitocôndrias do zigoto vêm do óvulo. O espermatozoide traz o núcleo; suas poucas mitocôndrias, na peça intermediária, são destruídas no óvulo. Assim, uma característica codificada no DNA mitocondrial tem <b>herança materna</b>:</p>
      <table class="data">
        <tr><th>pai ou mãe com a característica</th><th>filhos que podem herdá-la</th></tr>
        <tr><td>mãe</td><td>filhos e filhas</td></tr>
        <tr><td>pai</td><td>nenhum</td></tr>
      </table>
      <p>Exemplo: a neuropatia óptica hereditária de Leber, uma perda de visão causada por mutações em genes mitocondriais.</p>
      <p>Nas plantas, cloroplastos distribuídos ao acaso entre as células podem dar às folhas manchas verdes e brancas (variegação).</p>
    `,
    cam: { target: [ST.mito + 1.4, 0, 0], az: 0, el: 4, dist: 32 }, lit: 'eggMito', look: {}, scene: 'mito',
    fig: "A fecundação e de quem são as mitocôndrias",
  },
  {
    kicker: '5.5', title: "Efeitos do ambiente no fenótipo", sub: "um genótipo, mais de um fenótipo",
    body: `      <p class="lede">Um fenótipo é produzido por genes e ambiente em conjunto. Um mesmo genótipo que produz fenótipos diferentes em ambientes diferentes é a <b>plasticidade fenotípica</b>.</p>
      <p><b>Temperatura e sexo.</b> Muitas tartarugas não têm cromossomos sexuais; a temperatura do ovo durante o desenvolvimento define o sexo. Na espécie modelo da figura, ovos abaixo da temperatura pivotal, ${M.TSD.pivot} °C, eclodem principalmente machos e, acima dela, principalmente fêmeas: a 27 °C, ${pct(M.female(27))} de fêmeas; a 31 °C, ${pct(M.female(31))}.</p>
      <table class="data">
        <tr><th>ambiente</th><th>efeito</th></tr>
        <tr><td>pH do solo</td><td>as hortênsias florescem azuis em solo ácido e rosa em solo alcalino</td></tr>
        <tr><td>temperatura</td><td>coelhos himalaios têm pelo escuro onde a pele é fria (orelhas, focinho, patas)</td></tr>
        <tr><td>estação do ano</td><td>raposas-do-ártico têm pelagem branca no inverno e marrom no verão</td></tr>
        <tr><td>dieta</td><td>uma dieta pobre em fenilalanina evita a deficiência intelectual da PKU</td></tr>
        <tr><td>nutrição</td><td>altura humana</td></tr>
      </table>
      <p>A enzima do pigmento do coelho é sensível à temperatura: só funciona onde o corpo é frio. O genótipo da PKU não muda com a dieta; o fenótipo muda.</p>`,
    cam: { target: [ST.env, 0.4, 0], az: 0, el: 4, dist: 28 }, lit: 'eggs', look: {}, scene: 'env',
    fig: "A temperatura de incubação define o sexo",
  },
  {
    kicker: '5.6', title: "Cromossomos e não disjunção", sub: "quando a meiose separa errado",
    body: `      <p class="lede">Os genes ficam nos cromossomos, e o movimento dos cromossomos na meiose explica as leis de Mendel: esta é a <b>teoria cromossômica da herança</b>. Quando esses movimentos dão errado, os gametas ficam com o número errado de cromossomos.</p>
      <p>A <b>não disjunção</b> é uma falha na separação: dos homólogos na meiose I ou das cromátides-irmãs na meiose II.</p>
      <table class="data">
        <tr><th>falha na</th><th>gametas</th></tr>
        <tr><td>meiose I</td><td>dois <i>n</i> + 1, dois <i>n</i> − 1</td></tr>
        <tr><td>meiose II (uma célula)</td><td>dois <i>n</i>, um <i>n</i> + 1, um <i>n</i> − 1</td></tr>
      </table>
      <p>Um gameta <i>n</i> + 1 fecundado por um normal origina uma <b>trissomia</b> (2<i>n</i> + 1); um gameta <i>n</i> − 1 origina uma <b>monossomia</b> (2<i>n</i> − 1).</p>
      <table class="data">
        <tr><th>condição</th><th>cromossomos</th></tr>
        <tr><td>síndrome de Down, trissomia do 21</td><td>${M.ND.human.trisomy21}</td></tr>
        <tr><td>síndrome de Turner, um X</td><td>${M.ND.human.turner}, X</td></tr>
        <tr><td>síndrome de Klinefelter</td><td>${M.ND.human.klinefelter}, XXY</td></tr>
      </table>
      <p>A maioria das outras alterações no número de cromossomos é letal antes do nascimento. O risco de trissomia do 21 aumenta com a idade da mãe.</p>`,
    cam: { target: [ST.nd, 0, 0], az: 0, el: 3, dist: 31 }, lit: 'ndChroms', look: {}, scene: 'nd',
    fig: "Não disjunção na meiose I",
  },
  {
    kicker: '5.6', title: "Heredogramas e doenças humanas", sub: "lendo a herança em uma família",
    body: `      <p class="lede">Um <b>heredograma</b> mostra uma característica ao longo de uma família: quadrados são homens, círculos são mulheres, símbolos preenchidos são afetados; uma linha horizontal une os pais e uma vertical leva aos filhos.</p>
      <p><b>Resolvendo.</b> II-2 é afetado, mas os pais dele não. Logo, a característica é recessiva e ele é <i>aa</i>. Cada pai deu a ele um <i>a</i>, mas manifesta <i>A</i>: os dois são <i>Aa</i>. Os filhos dele não são afetados, mas receberam dele um <i>a</i>: <i>Aa</i>.</p>
      <p>A irmã dele, II-1, que não é afetada, é <i>AA</i> ou <i>Aa</i>. Entre os filhos de <i>Aa</i> × <i>Aa</i> que não são afetados, 2 em 3 são <i>Aa</i>:</p>
      <div class="eq">${tex(String.raw`P(Aa \mid \text{unaffected}) = \frac{2/4}{3/4} = \frac{2}{3}`)}</div>
      <table class="data">
        <tr><th>padrão</th><th>sinais</th><th>exemplo</th></tr>
        <tr><td>autossômico recessivo</td><td>pula gerações; filhos afetados de pais não afetados</td><td>fibrose cística, anemia falciforme</td></tr>
        <tr><td>autossômico dominante</td><td>toda pessoa afetada tem um dos pais afetado</td><td>doença de Huntington</td></tr>
        <tr><td>recessivo ligado ao X</td><td>principalmente homens, por mães portadoras</td><td>hemofilia</td></tr>
        <tr><td>mitocondrial</td><td>das mães para todos os filhos</td><td>LHON</td></tr>
      </table>
      <p>Testes e aconselhamento genético levantam questões éticas, sociais e médicas: quem deve saber um resultado e o que fazer com ele.</p>`,
    cam: { target: [ST.ped - 0.6, 0, 0], az: 0, el: 4, dist: 28 }, lit: 'pedAffected', look: {}, scene: 'ped',
    fig: "Um heredograma autossômico recessivo",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const stage = s => M.stageOf(M.phase(s.c, M.MEIOSIS.run));
const filledOf = (s, tm, run, n) => { const u = M.phase(s.c, run), pu = M.resetting(u) ? 0 : u; return Math.max(0, Math.min(n, Math.floor((pu - tm.start - tm.dur * 0.75) / tm.step) + 1)); };
export const PLATES = {
  cell: { text: "A célula e, após cada divisão, suas células-filhas. Uma célula diploide origina duas células após a meiose I e quatro após a meiose II.", facts: s => { const k = stage(s); return [['stage', M.STAGES[k][2]], ['cells', `${M.COUNTS[k][0]}`], ["cromossomos por célula", `${M.COUNTS[k][1]}`]]; } },
  homologs: { text: "Dois pares de homólogos, um longo e um curto. Cada cromossomo é formado por duas cromátides-irmãs até a meiose II separá-las.", facts: s => { const k = stage(s); return [["cromátides por cromossomo", `${M.COUNTS[k][2]}`], ["DNA por célula", `${M.DNA[k]} × os de um gameta`], ["em humanos", `2n = ${H2}, n = ${HN}`]]; } },
  tetrad: { text: "Um par de homólogos na prófase I: quatro cromátides, duas irmãs vermelhas e duas azuis. Os genes A e B estão no homólogo vermelho; a e b, no azul.", facts: () => [['chromatids', '4'], ['homologues', '2']] },
  chiasma: { text: "O crossing-over: uma cromátide vermelha e uma azul se quebram no mesmo ponto e se religam uma à outra, trocando tudo o que está abaixo dele.", facts: () => M.CROSS_OUT.map(([g, k]) => [g, k]) },
  assortPairs: { text: "Dois pares de homólogos na metáfase I. O lado para o qual o cromossomo vermelho de um par se volta é aleatório e não depende do outro par.", facts: s => [['now', M.orient(M.phase(s.c, M.ASSORT.run)) < 0.5 ? "A com B, a com b" : "A com b, a com B"], ['pairs', '2'], ['arrangements', '2']] },
  gameteTypes: { text: "Os quatro tipos de gameta. Cada alinhamento gera dois deles; ao longo de muitas meioses, os quatro são igualmente comuns.", facts: () => [['kinds', `2² = ${M.gameteKinds(2)}`], ["humano, n = 23", big(M.HUMAN_GAMETES)]] },
  monoGametes: { text: "Os gametas de uma planta Rr: metade leva R e metade r, porque os homólogos que os carregam se separam na meiose I. Vermelho: R; branco: r.", facts: () => [['P(R)', '1/2'], ['P(r)', '1/2']] },
  monoCells: { text: "Cada quadrado é uma fecundação, todas igualmente prováveis: um alelo do óvulo e um do espermatozoide.", facts: s => [['filled', `${filledOf(s, M.MONO, M.MONO.run, 4)} de 4`], ['genotypes', "1 RR : 2 Rr : 1 rr"]] },
  monoSeeds: { text: "As sementes da prole. RR e Rr são lisas, rr rugosa.", facts: () => [['round', '3/4'], ['wrinkled', '1/4'], ["Mendel", `${big(M.MENDEL[0].D)} : ${big(M.MENDEL[0].R)}`]] },
  diGametes: { text: "Os quatro tipos de gameta de uma planta RrYy, um quarto de cada, porque os dois genes estão em cromossomos diferentes. Bolas vermelhas são os alelos dominantes R e Y.", facts: () => M.DI_GAMETES.map(g => [g, '1/4']) },
  diCells: { text: "Dezesseis fecundações igualmente prováveis, cada uma com 1/4 × 1/4 = 1/16.", facts: s => [['filled', `${filledOf(s, M.DI, M.DI.run, 16)} de 16`]] },
  diSeeds: { text: "A prole. Forma: lisa ou rugosa. Cor: branco para amarela, cinza para verde.", facts: () => CLS.map((c, k) => [c, `${M.DI_COUNTS[k]}/16`]) },
  diBars: { text: "Os quatro fenótipos contados a partir do quadro: 9 : 3 : 3 : 1.", facts: () => CLS.map((c, k) => [c, `${M.DI_COUNTS[k]}`]) },
  observed: { text: "As contagens de Mendel na F₂ de um cruzamento di-híbrido, somadas conforme a figura avança.", facts: () => CLS.map((c, k) => [c, `${M.OBS[k]}`]) },
  expected: { text: "O que 9 : 3 : 3 : 1 prevê para o mesmo número de sementes: o total vezes 9/16, 3/16, 3/16 e 1/16.", facts: () => CLS.map((c, k) => [c, `${M.EXP[k]}`]) },
  chiBar: { text: "χ² = Σ (o − e)²/e, comparado ao valor crítico para 3 graus de liberdade em p = 0.05. Abaixo da linha: não se rejeita a hipótese nula.", facts: () => [['χ²', f(M.CHI2)], ["valor crítico", `${M.CRIT[3]}`], ['conclusion', "não rejeitar"]] },
  linkChroms: { text: "Uma cromátide de cada homólogo: A e B no vermelho, a e b no azul. Um crossing-over troca tudo o que está à sua direita.", facts: s => { const [ev] = M.linkEvent(s.c), x = M.XO[ev]; return [["permutação em", f(x, 1)], ["A em", `${M.LINK.A}`], ["B em", `${M.LINK.B}`], ['result', M.xoBetween(x) ? 'recombinant' : 'parental']]; } },
  crossPoint: { text: "Onde cai o crossing-over desta meiose. Só um crossing-over entre os dois genes os recombina; por isso, genes mais distantes recombinam com mais frequência.", facts: s => { const [ev] = M.linkEvent(s.c), x = M.XO[ev]; return [["entre A e B", M.xoBetween(x) ? 'yes' : 'no']]; } },
  testcross: { text: "Um cruzamento-teste da mosca AaBb com aabb. As classes parentais superam muito as recombinantes: os genes estão ligados.", facts: () => [['recombinants', `${M.TC_REC} of ${M.TC_N}`], ['frequency', pct(M.RF)], ['distance', `${+(M.RF * 100).toFixed(1)} unidades de mapa`]] },
  sexGametes: { text: "Os óvulos da mãe levam Xᴿ ou Xʳ; os espermatozoides do pai levam o Xᴿ dele ou o Y.", facts: () => [['eggs', "Xᴿ, Xʳ"], ['sperm', "Xᴿ, Y"]] },
  sexCells: { text: "Cada fecundação. Um óvulo com o X do pai origina uma filha; com o Y dele, um filho.", facts: s => [['filled', `${filledOf(s, M.SEX, M.SEX.run, 4)} de 4`]] },
  eyes: { text: "Os olhos da prole: vermelhos ou brancos. Toda filha tem olhos vermelhos; metade dos filhos tem olhos brancos.", facts: () => [['daughters', "todos vermelhos"], ['sons', "1/2 vermelhos, 1/2 brancos"]] },
  polyDots: { text: "Cada ponto é um dos 64 descendentes igualmente prováveis, na coluna do seu número de alelos maiúsculos.", facts: s => { const u = M.phase(s.c, M.POLY.run); return [['fallen', `${M.polyFallen(M.resetting(u) ? 0 : u)} of ${M.POLY_N}`]]; } },
  polyExpected: { text: "As contagens esperadas: o número de maneiras de obter k alelos maiúsculos em 6 sorteios.", facts: () => M.POLY_COUNTS.map((n, k) => [`${k} capitals`, `${n}/64`]) },
  egg: { text: "O óvulo: seu núcleo e todo o citoplasma com que o zigoto começa.", facts: () => [['gives', "núcleo, citoplasma, mitocôndrias"]] },
  eggMito: { text: "As mitocôndrias do óvulo, cada uma com seu próprio DNA. São as únicas que a prole mantém.", facts: () => [["na figura", `${M.MITO.egg}`]] },
  sperm: { text: "O espermatozoide. A cabeça leva o núcleo do pai para dentro do óvulo; a cauda fica para trás.", facts: () => [['gives', "um núcleo haploide"]] },
  spermMito: { text: "As mitocôndrias do espermatozoide, na peça intermediária, que fornece energia à cauda. No óvulo, elas são destruídas.", facts: s => [['left', `${Math.round(100 * M.spermMitoLeft(M.phase(s.c, M.MITO.run)))}%`]] },
  tsdCurve: { text: "A fração de ovos que eclodem fêmeas, em função da temperatura de incubação, para uma tartaruga modelo com temperatura pivotal de 29 °C.", facts: s => { const T = M.tsdT(s.c); return [['temperature', `${f(T, 1)} °C`], ['female', pct(M.female(T))]]; } },
  eggs: { text: "Uma ninhada incubada na temperatura marcada: vermelho eclode fêmea, azul macho. Os mesmos genes; a temperatura decide.", facts: s => { const T = M.tsdT(s.c), n = Math.round(M.TSD.clutch * M.female(T)); return [['female', `${n}`], ['male', `${M.TSD.clutch - n}`]]; } },
  ndCell: { text: "A célula em divisão e suas filhas. Após a não disjunção na meiose I, uma filha tem os dois homólogos e a outra nenhum.", facts: () => [['gametes', "n + 1, n + 1, n − 1, n − 1"]] },
  ndChroms: { text: "Um par de homólogos que não se separa na meiose I: os dois vão para o mesmo polo. A meiose II então separa as irmãs normalmente.", facts: () => [["em humanos", "trissomia do 21: 47 cromossomos"]] },
  pedUnaffected: { text: "Pessoas não afetadas: genótipo AA ou Aa. Algumas podem ser identificadas como portadoras pelos parentes.", facts: () => M.PEOPLE.filter(p => !p.aff).map(p => [p.id, p.g]) },
  pedAffected: { text: "II-2, afetado: aa, embora os pais dele não sejam afetados. Essa é a marca de uma característica recessiva.", facts: () => [['genotype', 'aa']] },
  pedWork: { text: "A ordem em que os genótipos são deduzidos: primeiro o filho afetado, depois os pais, depois os filhos dele.", facts: () => M.PEOPLE.map(p => [p.id, p.g]) },
};
