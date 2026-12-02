// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => x.toLocaleString('en-US');
const pct = (x, n = 1) => `${+(x * 100).toFixed(n)}%`;

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Ligação gênica e mapeamento", sub: "onde os genes ficam nos cromossomos",
    body: `
      <p class="lede">A segunda lei de Mendel vale para genes em cromossomos diferentes. Genes no mesmo cromossomo viajam juntos, a menos que uma permuta os separe, e a frequência com que isso ocorre mede o quão distantes eles estão.</p>
      <p>Essa ideia transformou o cromossomo em um mapa. Em ${M.MORGAN.year}, Thomas Hunt Morgan associou um gene a um cromossomo pela primeira vez, e três anos depois seu aluno Alfred Sturtevant desenhou o primeiro mapa genético, de genes no cromossomo X da mosca-da-fruta.</p>
      <p>Este capítulo segue esse caminho: genes nos cromossomos sexuais, ligação gênica e recombinação, o cruzamento de três pontos que ordena os genes, por que uma distância no mapa não é uma frequência de recombinação e como os genes humanos são mapeados a partir de famílias.</p>`,
    cam: { target: [ST.xlink, 0.2, 0], az: -10, el: 8, dist: 25 }, lit: 'xlKids', look: {}, scene: 'xlink',
    fig: "Uma mãe de olhos brancos, um pai de olhos vermelhos",
  },
  {
    kicker: '2.1', title: "Cromossomos sexuais e ligação ao X", sub: "A mosca de olhos brancos de Morgan",
    body: `
      <p class="lede">Em muitos animais, o sexo está associado a um par de cromossomos diferentes. Em humanos e moscas-da-fruta, as fêmeas são XX e os machos XY.</p>
      <p>A forma de determinar o sexo varia. Em mamíferos, o gene <i>SRY</i> do Y inicia o desenvolvimento masculino, então pessoas XXY são do sexo masculino e pessoas X (síndrome de Turner) do feminino. Em moscas-da-fruta, o Y não decide: é a razão entre cromossomos X e conjuntos de autossomos, então moscas XXY são fêmeas e moscas X são machos. As aves usam Z e W, com fêmeas ZW.</p>
      <p>Em ${M.MORGAN.year}, Morgan encontrou um macho de olhos brancos entre suas moscas de olhos vermelhos. Cruzado com fêmeas de olhos vermelhos, gerou toda a prole de olhos vermelhos, e sua F<sub>2</sub> foi 3 vermelhas : 1 branca, mas toda mosca de olhos brancos era macho. Ele propôs que o gene da cor dos olhos está no X, com o qual o Y não tem correspondência.</p>
      <p>O cruzamento recíproco esclarece. Uma fêmea de olhos brancos (X<sup>w</sup>X<sup>w</sup>) × um macho de olhos vermelhos (X<sup>+</sup>Y), na figura:</p>
      <table class="data">
        <tr><th></th><th>espermatozoide X<sup>+</sup></th><th>espermatozoide Y</th></tr>
        <tr><th>óvulo X<sup>w</sup></th><td>X<sup>+</sup>X<sup>w</sup> filha de olhos vermelhos</td><td>X<sup>w</sup>Y filho de olhos brancos</td></tr>
      </table>
      <p>As filhas recebem o X do pai, os filhos o da mãe, então a característica vai “em cruzado” da mãe para o filho. Um macho tem uma cópia de cada gene do X (é <b>hemizigoto</b>), então um alelo recessivo do X sempre se manifesta nele. É por isso que condições recessivas ligadas ao X, como a hemofilia A e o daltonismo vermelho-verde, são muito mais comuns em machos.</p>
      <p>Um cruzamento recíproco que dá resultados diferentes é a marca da herança ligada ao sexo. Em 1916, Calvin Bridges fechou a questão: raras moscas excepcionais com cores de olhos inesperadas tinham exatamente os cromossomos sexuais anormais que a teoria previa.</p>`,
    cam: { target: [ST.xlink, 0.2, 0], az: 0, el: 3, dist: 22 }, lit: 'xlGametes', look: {}, scene: 'xlink',
    fig: "Xʷ Xʷ × X⁺ Y",
  },
  {
    kicker: '2.2', title: "Ligação gênica e recombinação", sub: "genes que são herdados juntos",
    body: `
      <p class="lede">Dois genes em um mesmo cromossomo estão <b>ligados</b>. Um gameta os recebe na combinação em que o genitor os recebeu, a menos que uma permuta entre eles na meiose I os troque para o outro homólogo.</p>
      <p>Tome uma mosca que recebeu <i>A B</i> de um genitor e <i>a b</i> do outro: <b>acoplamento</b> (cis), escrito <i>A B</i>/<i>a b</i>. (<i>A b</i>/<i>a B</i> seria <b>repulsão</b>, trans.) Um cruzamento-teste com <i>a b</i>/<i>a b</i> mostra diretamente cada um de seus gametas. Em um cruzamento hipotético:</p>
      <table class="data">
        <tr><th>gameta</th><th>prole</th><th></th></tr>
        ${M.TC.map(([g, n, k]) => `<tr><td>${g}</td><td>${big(n)}</td><td>${k}</td></tr>`).join('')}
      </table>
      <p>Genes não ligados dariam as quatro classes em números iguais. Aqui as classes parentais predominam, a marca da ligação. A <b>frequência de recombinação</b> é</p>
      <div class="eq">${tex(String.raw`RF = \frac{\text{recombinants}}{\text{total}} = \frac{${M.TC_REC}}{${big(M.TC_N).replace(',', '{,}')}} = ${f(M.RF, 3)}`)}</div>
      <p>A percepção de Sturtevant foi que uma permuta é igualmente provável em qualquer lugar, então genes mais afastados recombinam com mais frequência. Uma <b>unidade de mapa</b>, ou <b>centimorgan</b> (cM), é 1% de recombinação: <i>A</i> e <i>B</i> estão a cerca de ${Math.round(M.RF * 100)} cM de distância.</p>
      <p>A figura mostra ${M.LINK.events} meioses, cada uma com uma permuta em um lugar diferente. Só as que caem entre <i>A</i> e <i>B</i> geram cromátides recombinantes.</p>`,
    cam: { target: [ST.link, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'crossPoint', look: {}, scene: 'link',
    fig: "Só contam as permutas entre A e B",
  },
  {
    kicker: '2.3', title: "O cruzamento-teste de três pontos", sub: "ordem e distância ao mesmo tempo",
    body: `
      <p class="lede">Cruzar um triplo heterozigoto com um triplo recessivo dá oito classes de prole, que revelam tanto a ordem dos genes quanto as distâncias.</p>
      <table class="data">
        <tr><th>gameta (genes listados a, b, c)</th><th>prole</th><th>tipo</th></tr>
        ${M.TP.map(r => `<tr><td><i>${r.g}</i></td><td>${r.n}</td><td>${r.k.replace(/, .*/, '')}</td></tr>`).join('')}
      </table>
      <p><b>1. Parentais:</b> as duas maiores classes, <i>A B C</i> e <i>a b c</i>. <b>2. Permutas duplas:</b> as duas menores, <i>A B c</i> e <i>a b C</i>. Uma permuta dupla troca apenas o gene do <b>meio</b>, e, comparando essas classes com as parentais, é <i>C</i> que mudou de lugar: a ordem é <i>A</i>–<i>C</i>–<i>B</i>.</p>
      <p><b>3. Distâncias:</b> os recombinantes de cada intervalo são suas permutas simples mais as duplas, que recombinam os dois intervalos:</p>
      <div class="eq">${tex(String.raw`d_{AC} = \frac{${M.SCO1} + ${M.DCO}}{${M.TP_N}} = ${M.D_AC}\ \text{cM}, \qquad d_{CB} = \frac{${M.SCO2} + ${M.DCO}}{${M.TP_N}} = ${M.D_CB}\ \text{cM}`)}</div>
      <p>Portanto <i>A</i> e <i>B</i> estão a ${M.D_AB} cM de distância. Contar apenas os recombinantes <i>A</i>–<i>B</i> diretamente dá ${M.RF_AB}%: as permutas duplas devolvem <i>A</i> e <i>B</i> à combinação parental e ficam escondidas.</p>
      <p><b>4. Interferência:</b> se as permutas nos dois intervalos fossem independentes, as permutas duplas seriam ${M.D_AC / 100} × ${M.D_CB / 100} × ${M.TP_N} = ${f(M.EXP_DCO, 0)}. Houve ${M.DCO}.</p>
      <div class="eq">${tex(String.raw`\text{coefficient of coincidence} = \frac{${M.DCO}}{${f(M.EXP_DCO, 0)}} = ${f(M.COC, 3)}, \qquad I = 1 - ${f(M.COC, 3)} = ${f(M.INTERF, 3)}`)}</div>
      <p>Uma permuta torna outra próxima menos provável. A interferência positiva como essa é a regra.</p>`,
    cam: { target: [ST.three, -0.4, 0], az: 0, el: 3, dist: 26 }, lit: 'threeBars', look: {}, scene: 'three',
    fig: "O gene do meio muda de lado em uma permuta dupla",
  },
  {
    kicker: '2.4', title: "Distância no mapa e o teto de 50%", sub: "funções de mapeamento",
    body: `
      <p class="lede">A frequência de recombinação nunca passa de 50%, por mais distantes que estejam dois genes. Uma permuta envolve apenas duas das quatro cromátides de uma tétrade, e com muitas permutas os dois genes acabam embaralhados ao acaso: metade dos gametas parentais, metade recombinantes.</p>
      <p>A distância no mapa é o número médio de permutas entre dois genes por cromátide, × 100. Para genes próximos, os dois valores coincidem. Para genes distantes, números pares de permutas restauram a combinação parental, e a recombinação fica aquém da distância.</p>
      <p>Se as permutas ocorrem de forma independente (sem interferência), a função de mapeamento de Haldane as relaciona, com <i>d</i> em Morgans (1 M = 100 cM):</p>
      <div class="eq">${tex(String.raw`r = \tfrac12\left(1 - e^{-2d}\right), \qquad d = -\tfrac12 \ln(1 - 2r)`)}</div>
      <p>Uma recombinação medida de ${pct(M.HAL_R, 0)} se torna</p>
      <div class="eq">${tex(String.raw`d = -\tfrac12 \ln(1 - 0.6) = ${f(M.HAL_D, 3)}\ \text{M} = ${f(M.HAL_D * 100, 1)}\ \text{cM}`)}</div>
      <p>É por isso que os mapas são construídos somando intervalos curtos, nunca a partir de um só longo. Genes em um mesmo cromossomo podem estar a mais de 50 cM de distância no mapa e ainda assim segregar como se não estivessem ligados: continuam <b>sintênicos</b>, no mesmo cromossomo, o que só o mapa mostra.</p>`,
    cam: { target: [ST.hal, 0, 0], az: 0, el: 3, dist: 23 }, lit: 'halCurve', look: {}, scene: 'hal',
    fig: "A recombinação se estabiliza em 50%",
  },
  {
    kicker: '2.5', title: "Mapeando genes humanos", sub: "LOD scores",
    body: `
      <p class="lede">As famílias humanas são pequenas, então a ligação entre um gene de doença e um marcador é avaliada como evidência: quantas vezes é mais provável a prole da família se os dois estiverem ligados com fração de recombinação θ do que se não estiverem ligados (θ = 0.5)?</p>
      <div class="eq">${tex(String.raw`\text{LOD}(\theta) = \log_{10} \frac{\theta^{k}(1-\theta)^{n-k}}{(1/2)^{n}}`)}</div>
      <p>para <i>n</i> meioses informativas, das quais <i>k</i> são recombinantes. Na família da figura, ${M.LOD.k} de ${M.LOD.n} filhos é recombinante. A melhor estimativa é θ = ${M.LOD.k}/${M.LOD.n} = ${M.LOD.theta}, em que</p>
      <div class="eq">${tex(String.raw`\text{LOD}(0.1) = \log_{10}\frac{0.1 \times 0.9^{9}}{0.5^{10}} = ${f(M.LOD_MAX)}`)}</div>
      <p>Os dados são 10<sup>${f(M.LOD_MAX)}</sup> ≈ ${Math.round(10 ** M.LOD_MAX)} vezes mais prováveis com ligação. Como famílias independentes multiplicam suas verossimilhanças, seus LOD scores <b>se somam</b>. Por convenção, um total de 3 ou mais (chances de 1,000 para 1) é tomado como evidência de ligação, e −2 ou menos como evidência contra. Duas famílias como esta dão ${f(2 * M.LOD_MAX)}, acima do limiar.</p>
      <p>O mapeamento de ligação em famílias encontrou os genes da doença de Huntington e da fibrose cística nos anos 1980. Os estudos de associação genômica ampla (capítulo 8) hoje fazem grande parte desse trabalho em grandes populações.</p>`,
    cam: { target: [ST.lod, 0, 0], az: 0, el: 3, dist: 23 }, lit: 'lodTwo', look: {}, scene: 'lod',
    fig: "Evidência de ligação, somada entre as famílias",
  },
];

export const PLATES = {
  xlGametes: { text: "Os óvulos da mãe carregam todos Xʷ (branco); os espermatozoides do pai carregam X⁺ (vermelho) ou Y (tinta, curto).", facts: () => [['eggs', 'Xʷ'], ['sperm', "X⁺ ou Y"]] },
  xlKids: { text: "Cada filha recebe o X⁺ do pai e tem olhos vermelhos; cada filho recebe o Xʷ da mãe e tem olhos brancos.", facts: s => [['filled', `${M.filled(M.phase(s.c, M.XL.run), M.XL, 4)} de 4`], ['daughters', "todos vermelhos"], ['sons', "todos brancos"]] },
  linkChroms: { text: "Uma cromátide de cada homólogo da mosca A B / a b. Uma permuta troca tudo que está à sua direita.", facts: () => [["A em", `${M.LINK.A}`], ["B em", `${M.LINK.B}`], ['chromosome', `${M.LINK.x0} to ${M.LINK.x1}`]] },
  crossPoint: { text: "Onde cai a permuta desta meiose. Entre A e B, as cromátides se tornam recombinantes (A b, a B); fora, A e B continuam juntos.", facts: s => { const [ev] = M.linkEvent(s.c), x = M.XO[ev]; return [['meiosis', `${ev + 1} of ${M.LINK.events}`], ["permutação em", f(x, 1)], ['result', M.between(x) ? 'recombinant' : 'parental']]; } },
  linkTally: { text: "A contagem acumulada. A longo prazo, a proporção de recombinantes é a fração do cromossomo entre os genes.", facts: s => { const [p, r] = M.tally(s.c); return [['parental', `${p}`], ['recombinant', `${r}`], ["proporção esperada", pct((M.LINK.B - M.LINK.A) / (M.LINK.x1 - M.LINK.x0))]]; } },
  threeChroms: { text: "Os dois homólogos do triplo heterozigoto, com A, C e B na ordem verdadeira. A figura mostra nenhuma permuta, uma em cada intervalo e ambas.", facts: s => [['now', M.KINDS[M.kindAt(s.c)]], ['order', "A – C – B"]] },
  threeBars: { text: "As oito classes do cruzamento-teste. Azul: parentais. Branco: permutas simples. Vermelho: permutas duplas, as mais raras.", facts: () => [['A–C', `${M.D_AC} cM`], ['C–B', `${M.D_CB} cM`], ['coincidence', f(M.COC, 3)], ['interference', f(M.INTERF, 3)]] },
  halCurve: { text: "A função de mapeamento de Haldane: recombinação contra distância no mapa quando as permutas são independentes. Ela se achata em direção a 50%.", facts: s => { const d = M.halD(s.c); return [['d', `${(100 * d).toFixed(0)} cM`], ['r', pct(M.rOfD(d))]]; } },
  halLine: { text: "r = d: o que a recombinação seria se toda permuta fosse visível. Genes próximos a seguem; os distantes ficam muito abaixo.", facts: () => [["30% de recombinação", `${f(M.HAL_D * 100, 1)} cM`]] },
  lodOne: { text: "O LOD score de uma família com 1 recombinante em 10 meioses, para cada valor de θ.", facts: () => [["θ no pico", `${M.LOD.theta}`], ["LOD no pico", f(M.LOD_MAX)]] },
  lodTwo: { text: "Duas famílias independentes do mesmo tipo: seus LOD scores se somam, e o pico passa de 3.", facts: () => [["LOD no pico", f(2 * M.LOD_MAX)], ['threshold', `${M.LOD.sig}`]] },
};
