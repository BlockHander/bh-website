// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const g = x => +x.toFixed(2);                         // a number as short as it can be: 0.5, 2, 0.43
const usd = (v, n = 0) => (v < -1e-9 ? '−' : '') + `$${Math.abs(v).toFixed(n)}`;
const pc = (v, n = 0) => `${(100 * v).toFixed(n)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const N = M.NEG, P = M.POS, NM = M.NEG_M, NO = M.NEG_O, PM = M.POS_M, PO = M.POS_O;
const [q1, q2] = M.EFF_AT;
const PE = M.PIG_END, SE = M.SUB_END, PT = M.PT, P0 = M.PT_0, PTE = M.PT_END, PTS = M.PT_START;
const MO = M.MONO, M0 = M.MONO_0, MU = M.MONO_UNIT, ML = M.MONO_LUMP;
const R = M.REG, RM = M.REG_M, RF = M.REG_FAIR, RE = M.REG_EFF;
const goodsTable = tbl(['', 'rival', 'non-rival'], [["<b>exclusíveis</b>", "bens privados", "bens de clube"], ["<b>não exclusíveis</b>", "recursos comuns", "bens públicos"]]);
const effTable = tbl(['quantity', "MSB da última unidade", "MSC da última unidade", "perda de peso morto"], [q1, NM.Q, q2].map(q => [q, usd(N.D(q)), usd(N.S(q)), `${usd(M.effDWL(q))}k`]));
const ptTable = tbl(['', "sem imposto", `tax ${usd(PT.t, 2)}`], [["quantidade (mil)", P0.Q, PTE.Q], ["os compradores pagam", usd(PTS.Pb, 2), usd(PTE.Pb, 2)], ["os vendedores ficam com", usd(PTS.Ps, 2), usd(PTE.Ps, 2)],
  ["excedente do consumidor", `${usd(PTS.cs, 1)}k`, `${usd(PTE.cs, 1)}k`], ["excedente do produtor", `${usd(PTS.ps, 1)}k`, `${usd(PTE.ps, 1)}k`], ["arrecadação do imposto", '–', `${usd(PTE.rev, 1)}k`], ["perda de peso morto", '–', `${usd(PTE.dwl, 1)}k`]]);
const monoTable = tbl(['', "sem imposto", `imposto por unidade ${usd(MO.t)}`, `imposto de valor fixo ${usd(MO.T)}k`], [['MC', 'unchanged', "aumentado pelo imposto", 'unchanged'], ['quantity', M0.Q, MU.Q, ML.Q], ['price', usd(M0.P), usd(MU.P), usd(ML.P)], ["ATC nessa quantidade", usd(M0.atc, 2), usd(MU.atc, 2), usd(ML.atc, 2)], ['profit', `${usd(M0.profit)}k`, `${usd(MU.profit, 1)}k`, `${usd(ML.profit)}k`]]);
const regTable = tbl(['price', 'rule', "moradias (mil)", 'profit', "perda de peso morto"], [
  [usd(RM.P), "sem regulação: MR = MC", RM.Q, `${usd(M.regProfit(RM.P))}k`, `${usd(M.regDWL(RM.P))}k`],
  [usd(RF.P), "retorno justo: P = ATC", RF.Q, `${usd(M.regProfit(RF.P))}k`, `${usd(M.regDWL(RF.P))}k`],
  [usd(RE.P), "socialmente ótimo: P = MC", RE.Q, `${usd(M.regProfit(RE.P))}k`, '$0']]);
const Q0 = M.quintiles(M.LOR.k0), Q1 = M.quintiles(M.LOR.k1);
const lorTable = tbl(["parcela da renda que vai para", "os 20% mais pobres", '2nd', '3rd', '4th', "os 20% mais ricos"], [["renda de mercado", ...Q0.map(v => `${v.toFixed(1)}%`)], ["depois de impostos e transferências", ...Q1.map(v => `${v.toFixed(1)}%`)]]);
const T = M.TAX;
const taxTable = tbl(['income', ...T.kinds.map(k => k.name)], T.inc.map((y, i) => [`${usd(y)}k`, ...T.kinds.map(k => `${usd(k.paid[i], 1)}k (${pc(k.rates[i])})`)]));
const C = M.COM, F = M.FREE, W = M.WAGE;

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Falhas de mercado e o papel do governo", sub: "externalidades, bens públicos e desigualdade",
    body: `
      <p class="lede">Um mercado competitivo produz a quantidade em que o benefício dos compradores com a última unidade é igual ao custo dos vendedores com ela. Essa só é a melhor quantidade para a sociedade quando os compradores e vendedores arcam com todo benefício e todo custo.</p>
      <p>A figura mostra um produto químico hipotético. Seus fabricantes pagam por seus trabalhadores e materiais, então a oferta é o seu <b>custo privado marginal</b>. A fumaça da fábrica custa ${usd(N.mec)} por barril à cidade sob o vento, um custo que nenhum comprador ou vendedor paga. Some-o e a curva vermelha, o <b>custo social marginal</b>, fica acima da oferta. O mercado produz ${NM.Q} mil barris por semana; a sociedade estaria melhor com ${NO.Q}. O triângulo vermelho é o que os barris a mais desperdiçam.</p>
      <p>Isso é uma <b>falha de mercado</b>: o resultado do próprio mercado não é o eficiente. Este capítulo encontra onde os mercados falham (externalidades, bens públicos, recursos comuns, poder de mercado), o que os governos podem fazer sobre cada uma (impostos, subsídios, regulação, controle de preços, antitruste) e como os mercados distribuem a renda, e quão desigualmente.</p>
      <p>Esta é a Unidade 6 de AP Microeconomics, 8–13% da seção de múltipla escolha. Ela se apoia em tudo o que veio antes: excedente e impostos da Unidade 2, custos da Unidade 3, monopólio da Unidade 4 e pagamentos aos fatores da Unidade 5.</p>`,
    cam: { target: [ST.neg + 0.2, 0.1, 0], az: -16, el: 9, dist: 33 }, lit: 'dwl', look: {}, scene: 'neg',
    fig: "O custo que o mercado deixa de fora",
  },
  {
    kicker: '6.1', title: "Resultados socialmente eficientes", sub: "onde o benefício social marginal é igual ao custo social marginal",
    body: `
      <p class="lede">A quantidade <b>socialmente ótima</b> (eficiente na alocação) é onde o <b>benefício social marginal</b> da última unidade é igual ao seu <b>custo social marginal</b>: MSB = MSC. Ali, o excedente econômico total é o maior possível.</p>
      <p>Suponha que o produto químico não causasse dano. Então a curva de demanda é o benefício marginal de cada barril para a sociedade e a curva de oferta é o seu custo marginal para a sociedade. Elas se cruzam em ${NM.Q} mil barris e ${usd(NM.P)}, e o excedente total (excedente do consumidor mais do produtor, azul) é ${usd(M.TS)}k.</p>
      <p>A figura varre a quantidade para os dois lados:</p>
      ${effTable}
      <ul>
        <li>Em ${q1}, o próximo barril vale ${usd(N.D(q1))} para alguém e custa apenas ${usd(N.S(q1))} para ser produzido. Cada barril até ${NM.Q} acrescenta excedente, e deixar de produzi-los o perde.</li>
        <li>Em ${q2}, os últimos barris custam mais para produzir do que qualquer um os valoriza: ${usd(N.S(q2))} contra ${usd(N.D(q2))}. Cada um destrói excedente.</li>
      </ul>
      <p>O excedente perdido em qualquer quantidade diferente da eficiente é a <b>perda de peso morto</b> (vermelho). Em um mercado perfeitamente competitivo sem externalidades, os compradores pagam o preço em que seu benefício marginal é igual ao custo marginal dos vendedores, então o mercado chega sozinho a MSB = MSC: o equilíbrio de mercado é a quantidade socialmente ótima. Por isso os economistas chamam esses mercados de <b>socialmente eficientes</b>.</p>`,
    cam: { target: [ST.eff, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'effdwl', look: {}, scene: 'eff',
    fig: "O excedente é máximo em MSB = MSC",
  },
  {
    kicker: '6.1', title: "Por que os mercados falham", sub: "incentivos privados e perda de peso morto",
    body: `
      <p class="lede">Compradores e vendedores racionais igualam o benefício marginal <i>privado</i> ao custo marginal <i>privado</i>. Quando estes diferem dos sociais, ou quando alguém tem poder de mercado, a escolha do mercado não é a eficiente.</p>
      <p>O equilíbrio de mercado é igual à quantidade socialmente ótima apenas quando todos os benefícios e custos sociais são arcados (<b>internalizados</b>) pelas pessoas no mercado. Ele se afasta dela quando há:</p>
      <ul>
        <li><b>poder de mercado</b>: um monopólio, um oligopólio ou uma firma em concorrência monopolística restringe a produção para elevar o preço, então P &gt; MC na quantidade que produz (Unidade 4);</li>
        <li><b>externalidades</b>, negativas ou positivas, na produção ou no consumo (6.2);</li>
        <li><b>informação assimétrica</b>: um lado sabe mais que o outro (o vendedor de um carro usado, o comprador de um seguro), então algumas trocas que valeriam a pena nunca acontecem;</li>
        <li><b>bens públicos</b>, que os mercados produzem em quantidade insuficiente, ou não produzem (6.3).</li>
      </ul>
      <p>Produzir qualquer quantidade diferente da eficiente causa perda de peso morto. No gráfico, é um triângulo entre MSB e MSC, da quantidade produzida até a quantidade eficiente, então sua área é ½ × base × altura. Com ${q2} mil barris acima: ½ × (${q2} − ${NM.Q}) × (${usd(N.S(q2))} − ${usd(N.D(q2))}) = ${usd(M.effDWL(q2))}k por semana.</p>
      <p>Os formuladores de políticas avaliam correções com a <b>análise custo-benefício</b>: uma política vale a pena quando o que ela ganha supera o que custa. Uma política bem desenhada elimina a ineficiência fazendo a escolha do mercado cair onde MSB = MSC.</p>`,
    cam: { target: [ST.eff + 0.4, 0.2, 0], az: 6, el: 6, dist: 27 }, lit: 'qline', look: {}, scene: 'eff',
    fig: "Qualquer outra quantidade desperdiça excedente",
  },
  {
    kicker: '6.2', title: "Externalidades negativas", sub: "custo social marginal acima do custo privado marginal",
    body: `
      <p class="lede">Uma <b>externalidade</b> é um custo ou benefício de uma transação de mercado que recai sobre alguém de fora dela. Uma <b>externalidade negativa</b> é um custo externo: poluição, ruído, congestionamento.</p>
      <p>Os fabricantes do produto químico respondem aos próprios custos, não aos da cidade. A oferta é o <b>custo privado marginal</b> (MPC). O <b>custo externo marginal</b> (MEC, seta azul) é ${usd(N.mec)} por barril, então</p>
      <p style="text-align:center">MSC = MPC + MEC</p>
      <p>e a curva vermelha de MSC fica ${usd(N.mec)} acima da oferta. Nada prejudica os compradores além da própria compra, então a demanda é tanto o <b>benefício privado marginal</b> quanto o benefício social marginal.</p>
      <ul>
        <li>O mercado: MPB = MPC em ${NM.Q} mil barris e ${usd(NM.P)}.</li>
        <li>O ótimo social: MSB = MSC em ${NO.Q} mil barris e ${usd(NO.P)}.</li>
      </ul>
      <p>Uma externalidade negativa leva à <b>superprodução</b>, a um preço baixo demais. Cada barril de ${NO.Q} a ${NM.Q} custa mais à sociedade do que vale. A perda de peso morto é o triângulo entre MSC e a demanda ao longo desses barris, apontando de volta para o ótimo: ½ × ${NM.Q - NO.Q} × ${usd(N.mec)} = ${usd(M.NEG_DWL)}k por semana.</p>
      <p>Desenhe como a prova faz: rotule MPC (= S), MSC acima dela, D = MPB = MSB, a quantidade de mercado <i>Q</i><sub>m</sub> onde D encontra MPC e a quantidade socialmente ótima <i>Q</i>* onde D encontra MSC, e sombreie o triângulo entre elas.</p>`,
    cam: { target: [ST.neg, 0.1, 0], az: -3, el: 3, dist: 29 }, lit: 'msc', look: {}, scene: 'neg',
    fig: "Produz-se demais",
  },
  {
    kicker: '6.2', title: "Externalidades positivas", sub: "benefício social marginal acima do benefício privado marginal",
    body: `
      <p class="lede">Uma <b>externalidade positiva</b> é um benefício externo: uma vacina contra a gripe também protege as pessoas que você teria infectado; educação, pesquisa e um jardim bem cuidado também ajudam os outros.</p>
      <p>Em uma cidade hipotética, os compradores de vacinas contra a gripe consideram apenas a própria proteção, então a demanda é o <b>benefício privado marginal</b> (MPB). Cada vacina também dá aos outros um <b>benefício externo marginal</b> (MEB) de ${usd(P.meb)}:</p>
      <p style="text-align:center">MSB = MPB + MEB</p>
      <ul>
        <li>O mercado: MPB = MPC em ${PM.Q} mil vacinas e ${usd(PM.P)}.</li>
        <li>O ótimo social: MSB = MSC em ${PO.Q} mil vacinas, onde o MSC é ${usd(PO.P)}.</li>
      </ul>
      <p>Uma externalidade positiva leva à <b>subprodução</b>: as vacinas de ${PM.Q} a ${PO.Q} mil valem mais para a sociedade do que custam, mas ninguém as compra. A perda de peso morto é o triângulo entre MSB e a oferta ao longo dessas vacinas, apontando para fora em direção ao ótimo: ½ × ${PO.Q - PM.Q} × ${usd(P.meb)} = ${usd(M.POS_DWL)}k.</p>
      <p>As externalidades surgem porque os <b>direitos de propriedade</b> não são bem definidos (ninguém é dono do ar para onde vai a fumaça), ou porque os <b>custos de transação</b> são altos demais para os afetados negociarem com os causadores (uma cidade inteira não consegue pagar a cada pessoa para se vacinar). Agentes racionais respondem a custos e benefícios privados, não aos externos.</p>
      <p>A mesma ideia atravessa o bem público: quando um bem não é exclusível, as pessoas têm o incentivo de pegar <b>carona</b>, aproveitando-o sem pagar (6.3).</p>`,
    cam: { target: [ST.pos, 0.1, 0], az: -3, el: 3, dist: 29 }, lit: 'msb', look: {}, scene: 'pos',
    fig: "Compra-se de menos",
  },
  {
    kicker: '6.2', title: "Corrigindo uma externalidade negativa", sub: "um imposto pigouviano, regulação, direitos de propriedade",
    body: `
      <p class="lede">Um imposto por unidade igual ao custo externo marginal, um <b>imposto pigouviano</b>, faz os produtores pagarem o custo social total de cada unidade, e então o mercado escolhe a quantidade socialmente ótima.</p>
      <p>Tribute cada barril em ${usd(N.mec)}. A oferta sobe o valor do imposto, até o MSC. O novo equilíbrio:</p>
      <ul>
        <li>a quantidade cai de ${NM.Q} para ${PE.Q} mil barris, a quantidade socialmente ótima;</li>
        <li>os compradores pagam ${usd(PE.Pb)}; os vendedores ficam com ${usd(PE.Ps)} depois do imposto;</li>
        <li>o governo arrecada ${usd(N.mec)} × ${PE.Q} = ${usd(PE.rev)}k por semana (azul);</li>
        <li>a perda de peso morto de ${usd(M.NEG_DWL)}k desaparece. A externalidade foi <b>internalizada</b>.</li>
      </ul>
      <p>Aqui um imposto <i>elimina</i> perda de peso morto, onde em um mercado sem externalidade ele a cria (6.4). A diferença é o que o imposto corrige.</p>
      <p>Outras políticas para externalidades negativas:</p>
      <ul>
        <li><b>Regulação ambiental</b>: um limite de emissões ou uma tecnologia obrigatória.</li>
        <li><b>Atribuição de direitos de propriedade</b>: se a cidade é dona do ar limpo, a fábrica precisa pagar a ela para poluir.</li>
        <li><b>Reatribuição de direitos por transações privadas</b>: licenças de poluição negociáveis, compradas e vendidas, deixam que as firmas capazes de reduzir a poluição ao menor custo façam a redução. Quando os custos de transação são baixos, as partes podem negociar sozinhas até o resultado eficiente (o teorema de Coase).</li>
      </ul>`,
    cam: { target: [ST.pigou, 0.1, 0], az: -3, el: 3, dist: 29 }, lit: 'taxS', look: {}, scene: 'pigou',
    fig: "Um imposto igual ao custo externo",
  },
  {
    kicker: '6.2', title: "Corrigindo uma externalidade positiva", sub: "um subsídio pigouviano, provisão pública",
    body: `
      <p class="lede">Um subsídio por unidade igual ao benefício externo marginal, um <b>subsídio pigouviano</b>, faz os compradores contarem o benefício para os outros, e o mercado escolhe a quantidade socialmente ótima.</p>
      <p>Pague a cada comprador de vacina contra a gripe ${usd(P.meb)}. O que os compradores estão dispostos a pagar sobe o valor do subsídio: a demanda se move para cima até o MSB. O novo equilíbrio:</p>
      <ul>
        <li>a quantidade sobe de ${PM.Q} para ${SE.Q} mil vacinas, a quantidade socialmente ótima;</li>
        <li>os vendedores recebem ${usd(SE.Ps)} por vacina; os compradores pagam ${usd(SE.Ps)} − ${usd(P.meb)} = ${usd(SE.Pb)} depois do subsídio;</li>
        <li>o subsídio custa ao governo ${usd(P.meb)} × ${SE.Q} = ${usd(SE.cost)}k (azul);</li>
        <li>a perda de peso morto de ${usd(M.POS_DWL)}k desaparece.</li>
      </ul>
      <p>O subsídio poderia ir aos vendedores: a oferta cairia ${usd(P.meb)} e o mercado chegaria às mesmas ${SE.Q} mil vacinas aos mesmos preços. Quem recebe um imposto ou subsídio por unidade não muda quem acaba arcando com ele ou ganhando.</p>
      <p>Outras políticas para externalidades positivas: a <b>provisão pública</b> (vacinas grátis em postos públicos, escolas públicas) e regras que exigem o bem (exigências de vacinação escolar).</p>`,
    cam: { target: [ST.subsidy, 0.1, 0], az: -3, el: 3, dist: 29 }, lit: 'subD', look: {}, scene: 'subsidy',
    fig: "Um subsídio igual ao benefício externo",
  },
  {
    kicker: '6.3', title: "Bens privados e públicos", sub: "rivais ou não, exclusíveis ou não",
    body: `
      <p class="lede">Duas perguntas classificam todo bem. Ele é <b>rival</b>: o uso de uma pessoa deixa menos para as outras? Ele é <b>exclusível</b>: quem não paga pode ser impedido de usá-lo?</p>
      ${goodsTable}
      <ul>
        <li>Os <b>bens privados</b> são rivais e exclusíveis: ${M.GOODS[0].eg}. Os mercados os fornecem bem.</li>
        <li>Os <b>bens públicos</b> são não rivais e não exclusíveis: ${M.GOODS[3].eg}. Mais uma pessoa protegida não custa nada a mais, e ninguém pode ser deixado de fora.</li>
        <li>Os <b>recursos comuns</b> (recursos de acesso aberto) são rivais, mas não exclusíveis: ${M.GOODS[2].eg}.</li>
        <li>Os <b>bens de clube</b> são não rivais (até haver congestionamento), mas exclusíveis: ${M.GOODS[1].eg}.</li>
      </ul>
      <p>O tipo de bem muda o comportamento das pessoas. Uma firma pode vender um bem privado porque pode recusá-lo a quem não pagar. Não pode fazer isso com um bem público, então raramente consegue vendê-lo.</p>
      <p>Os governos também às vezes produzem bens <i>privados</i> e dão acesso gratuito a eles, como a educação pública: uma carteira em sala de aula é rival e exclusível, mas o governo escolhe oferecê-la a todos.</p>`,
    cam: { target: [ST.goods - 0.8, 0.4, 0], az: -3, el: 4, dist: 33 }, lit: 'public', look: {}, scene: 'goods',
    fig: "Rival e exclusível, ou não",
  },
  {
    kicker: '6.3', title: "O problema do carona", sub: "por que os mercados fornecem bens públicos de menos",
    body: `
      <p class="lede">Um <b>carona</b> aproveita um bem sem pagar por ele. Quando um bem não é exclusível, todos têm esse incentivo, então os indivíduos privados em geral não têm incentivo para produzir bens públicos.</p>
      <p>Uma rua hipotética com três casas poderia instalar um poste de luz por ${usd(F.cost)}. Ele valeria ${F.vals.map((v, i) => `${usd(v)} to ${F.who[i]}`).join(', ')}.</p>
      <ul>
        <li>A luz é não rival: as três aproveitam toda ela. Então seu valor para a rua é a <i>soma</i>: ${F.vals.map(v => usd(v)).join(' + ')} = ${usd(M.FREE_SUM)}, mais que o custo. Ela deveria ser construída.</li>
        <li>Ninguém a construirá sozinho: o máximo que alguém ganha é ${usd(Math.max(...F.vals))}, menos que ${usd(F.cost)}.</li>
        <li>Nem repartirão o custo com facilidade: a luz é não exclusível, então cada um espera que os outros paguem e aproveita de graça. Cada um subestima o quanto ela vale para si.</li>
      </ul>
      <p>Assim, um mercado fornece pouco de um bem público, ou nada: uma falha de mercado. Isso deixa o <b>governo</b> como o produtor habitual, pagando com impostos que todos precisam pagar, o que acaba com a carona. A defesa nacional, as obras contra enchentes e a pesquisa básica são fornecidas assim.</p>`,
    cam: { target: [ST.free + 0.2, 0, 0], az: -3, el: 3, dist: 27 }, lit: 'together', look: {}, scene: 'free',
    fig: "Vale a pena em conjunto, para ninguém sozinho",
  },
  {
    kicker: '6.3', title: "Recursos comuns", sub: "a tragédia dos comuns",
    body: `
      <p class="lede">Um <b>recurso comum</b> é rival, mas não exclusível. Cada usuário pega o que quer e ignora o que isso deixa para os outros, então os indivíduos privados o usam em excesso: a <b>tragédia dos comuns</b>.</p>
      <p>Em um lago hipotético, cada barco pesca ${C.a} − <i>n</i> toneladas por semana quando <i>n</i> barcos pescam nele: quanto mais barcos, menos peixe para cada um. Operar um barco por uma semana custa o valor de ${C.cost} toneladas.</p>
      <ul>
        <li>Um novo barco compara a <i>sua própria</i> pesca com o seu custo. Ele entra enquanto a pesca por barco for maior que ${C.cost} toneladas, então os barcos continuam chegando até haver ${M.N_OPEN}, cada um pescando ${M.avgCatch(M.N_OPEN)} toneladas, exatamente o seu custo. O lago não rende nada além do que os barcos custam.</li>
        <li>Mas cada novo barco também reduz a pesca de todos os outros barcos: um custo externo. O que mais um barco acrescenta ao total do lago (azul) é a sua própria pesca menos o que ele tira dos outros. Isso é igual ao custo com ${M.N_EFF} barcos, o melhor número: ${M.N_EFF} barcos pescam ${M.total(M.N_EFF)} toneladas por um custo de ${C.cost * M.N_EFF}, um ganho de ${M.rent(M.N_EFF)} toneladas por semana.</li>
      </ul>
      <p>O acesso aberto traz o dobro de barcos, um ganho líquido menor (nenhum) e um estoque de peixes esgotado. A mesma lógica faz o pasto comum ser superpastoreado, a água subterrânea ser bombeada em excesso e o ar se encher de carbono.</p>
      <p>As soluções fazem o recurso se comportar como se tivesse dono: licenças de pesca ou cotas de captura, uma taxa por barco ou direitos de propriedade (uma cota negociável da pesca).</p>`,
    cam: { target: [ST.commons + 1, 0, 0], az: -3, el: 3, dist: 35 }, lit: 'boats', look: {}, scene: 'commons',
    fig: "Os barcos se amontoam até não sobrar nada",
  },
  {
    kicker: '6.4', title: "Impostos e subsídios por unidade", sub: "quem paga, quem perde, o que se perde",
    body: `
      <p class="lede">Um imposto por unidade abre uma cunha entre o que os compradores pagam e o que os vendedores recebem. Em um mercado competitivo sem externalidade, ele reduz a quantidade e cria perda de peso morto.</p>
      <p>Um mercado competitivo hipotético, antes e depois de um imposto de ${usd(PT.t, 2)} por unidade sobre os vendedores (a oferta sobe o valor do imposto):</p>
      ${ptTable}
      <p>O excedente do consumidor cai ${usd(PTS.cs - PTE.cs, 1)}k e o do produtor ${usd(PTS.ps - PTE.ps, 1)}k: ${usd(PTS.cs - PTE.cs + PTS.ps - PTE.ps, 1)}k no total. O governo fica com ${usd(PTE.rev, 1)}k disso. O resto, ${usd(PTE.dwl, 1)}k, não vai para ninguém: é a perda de peso morto, as trocas entre ${PTE.Q} e ${P0.Q} mil unidades que o imposto impede.</p>
      <p>Quem arca com o imposto depende da <b>elasticidade-preço</b>, não de quem envia o dinheiro. Aqui os compradores pagam ${usd(PTE.Pb - P0.P, 2)} a mais e os vendedores ficam com ${usd(P0.P - PTE.Ps, 2)} a menos: os compradores arcam com ${pc(M.PT_BUY)}, porque a demanda é o lado mais inelástico (mais inclinado). Troque as inclinações e os compradores arcariam com ${pc(PT.ss / (PT.ss - PT.ds))}. O lado mais inelástico arca com mais do imposto; e quanto mais elásticas a demanda ou a oferta, mais a quantidade cai e maior é a perda de peso morto.</p>
      <p>Um <b>subsídio</b> por unidade funciona ao contrário: a oferta desce o valor do subsídio, a quantidade sobe além da eficiente, os compradores pagam menos e os vendedores recebem mais, e o custo do governo excede o ganho de compradores e vendedores por uma perda de peso morto.</p>`,
    cam: { target: [ST.pertax, 0.1, 0], az: -3, el: 3, dist: 29 }, lit: 'ptdwl', look: {}, scene: 'pertax',
    fig: "A cunha de um imposto",
  },
  {
    kicker: '6.4', title: "Tributando um monopólio", sub: "valor fixo ou por unidade",
    body: `
      <p class="lede">Um <b>imposto de valor fixo</b> (uma quantia fixa, não importa quanto se venda) muda apenas o custo fixo. Deixa o custo marginal em paz, então o preço e a quantidade da firma não mudam. Um <b>imposto por unidade</b> eleva o custo marginal, então a firma produz menos e cobra mais.</p>
      <p>Um fabricante hipotético de remédios com uma patente é um monopólio. Ele produz a quantidade em que MR = MC e cobra o preço da curva de demanda acima dela:</p>
      ${monoTable}
      <ul>
        <li><b>Imposto por unidade</b> de ${usd(MO.t)} por dose: MC e ATC sobem ${usd(MO.t)}. MR = MC em uma quantidade menor, ${MU.Q} mil, e o preço sobe para ${usd(MU.P)}. Os consumidores pagam ${usd(MU.P - M0.P)} dos ${usd(MO.t)} do imposto; a perda de peso morto do monopólio aumenta.</li>
        <li><b>Imposto de valor fixo</b> de ${usd(MO.T)}k: só o ATC sobe. O MC não muda, então MR = MC nas mesmas ${ML.Q} mil doses e ${usd(ML.P)}. O lucro cai exatamente o valor do imposto, de ${usd(M0.profit)}k para ${usd(ML.profit)}k; nada mais muda. O mesmo vale para um subsídio de valor fixo ou uma taxa de licença.</li>
      </ul>
      <p>Assim, um imposto de valor fixo tira parte do lucro de um monopólio sem piorar sua ineficiência; um imposto por unidade a piora. A regra é a mesma para toda estrutura de mercado: só uma mudança no custo marginal ou no benefício marginal muda a quantidade.</p>`,
    cam: { target: [ST.mono, 0.1, 0], az: -3, el: 3, dist: 29 }, lit: 'monotax', look: {}, scene: 'mono',
    fig: "O MC se move, ou só o ATC",
  },
  {
    kicker: '6.4', title: "Regulando um monopólio", sub: "tetos de preço, o subsídio a um monopólio natural e o antitruste",
    body: `
      <p class="lede">Um teto de preço sobre um monopólio pode <i>aumentar</i> sua produção. Abaixo do preço de monopólio, o teto passa a ser a receita marginal da firma, então ela vende toda unidade que os compradores querem a esse preço.</p>
      <p>Uma empresa hipotética de água é um <b>monopólio natural</b>: seus canos custam ${usd(R.F)}k por mês não importa quantas casas atenda, e cada casa extra custa ${usd(R.mc)}, então o ATC cai ao longo de todo o mercado. A figura baixa um teto a partir do preço de monopólio:</p>
      ${regTable}
      <ul>
        <li><b>Sem regulação</b>, ela cobra ${usd(RM.P)}, atende ${RM.Q} mil casas e ganha ${usd(M.regProfit(RM.P))}k.</li>
        <li><b>Preço de retorno justo</b>, P = ATC = ${usd(RF.P)}: ela atende ${RF.Q} mil casas e ganha lucro normal. Mais eficiente, mas resta alguma perda de peso morto.</li>
        <li><b>Preço socialmente ótimo</b>, P = MC = ${usd(RE.P)}: ela atende ${RE.Q} mil casas, a quantidade eficiente na alocação, sem perda de peso morto. Mas o ATC ali é ${usd(M.rATC(RE.Q))}, então ela perde ${usd(-M.regProfit(RE.P))}k por mês, todo o seu custo fixo. Para continuar aberto na quantidade eficiente, um monopólio natural precisa de um <b>subsídio de valor fixo</b> desse tamanho.</li>
      </ul>
      <p>Os controles de preço agem de modo diferente conforme a estrutura de mercado. Na concorrência perfeita, um teto vinculante reduz a quantidade e causa escassez; em um monopólio, um teto entre o MC e o preço de monopólio aumenta a quantidade. Um teto abaixo de onde o MC encontra a demanda causa escassez em qualquer dos dois. Do mesmo modo, um salário mínimo fixado em um mercado de trabalho monopsônico pode aumentar o emprego (Unidade 5), onde em um competitivo ele o reduz.</p>
      <p>A <b>política antitruste</b> tenta tornar os mercados mais competitivos: bloqueando fusões que criariam poder de mercado, desmembrando monopólios e proibindo a fixação de preços por firmas em conluio (nos EUA, o Sherman Act de 1890 e o Clayton Act de 1914).</p>`,
    cam: { target: [ST.reg, 0.1, 0], az: -3, el: 3, dist: 29 }, lit: 'ceiling', look: {}, scene: 'reg',
    fig: "Um teto até P = MC",
  },
  {
    kicker: '6.5', title: "Medindo a desigualdade", sub: "a curva de Lorenz e o coeficiente de Gini",
    body: `
      <p class="lede">Uma <b>curva de Lorenz</b> mostra que parcela de toda a renda vai para os 20%, 40%, 60% … mais pobres dos domicílios. Quanto mais ela se afasta, abaixo, da linha de igualdade, mais desigual é a distribuição.</p>
      <p>Se todo domicílio tivesse a mesma renda, os 40% mais pobres ficariam com 40% dela: a <b>linha de igualdade</b> de 45°. As curvas de Lorenz reais se arqueiam abaixo dela. A de um país hipotético, por quintos de domicílios:</p>
      ${lorTable}
      <p>O <b>coeficiente de Gini</b> resume a curva em um número: a área entre a linha de igualdade e a curva de Lorenz (<i>A</i>) como parcela de todo o triângulo sob a linha (<i>A</i> + <i>B</i>). Vai de 0 (igualdade perfeita) a 1 (um domicílio fica com tudo). Aqui ele cai de ${g(M.gini(M.LOR.k0))} para a renda de mercado para ${g(M.gini(M.LOR.k1))} depois de impostos e transferências. Um Gini maior significa mais desigualdade.</p>
      <p>As curvas de Lorenz e os coeficientes de Gini comparam distribuições entre países, entre políticas (antes e depois dos impostos, como aqui) e ao longo do tempo. Os níveis de renda e as taxas de pobreza também variam muito dentro de um país, entre grupos por idade, gênero e raça. A prova AP pede que você leia e compare essas medidas, não que desenhe uma curva de Lorenz nem calcule um Gini.</p>
      <p>A renda é um fluxo (ganhos em um ano); a <b>riqueza</b> é um estoque (o que um domicílio possui, menos o que deve). A riqueza costuma ser distribuída de forma muito mais desigual que a renda.</p>`,
    cam: { target: [ST.lorenz, 0.2, 0], az: -3, el: 3, dist: 27 }, lit: 'lorenz', look: {}, scene: 'lorenz',
    fig: "Arqueada abaixo da linha de igualdade",
  },
  {
    kicker: '6.5', title: "Fontes de desigualdade", sub: "produtos marginais e o que os molda",
    body: `
      <p class="lede">Nos mercados de fatores, cada fator de produção é pago pelo valor de seu produto marginal. Pessoas diferentes trazem quantidades e tipos diferentes de fatores, então os mercados produzem rendas diferentes.</p>
      <p>Três trabalhadores hipotéticos da mesma firma, cuja produção é vendida a ${usd(W.P)} a unidade. Mais uma hora de cada um gera ${W.mp.join(', ')} unidades, então a firma pagará a cada um o valor dessa hora: ${W.mp.map((m, i) => `${m} × ${usd(W.P)} = ${usd(M.WAGES[i])}`).join('; ')}. Suas rendas diferem ${M.WAGES.at(-1) / M.WAGES[0]} vezes porque seus produtos marginais diferem.</p>
      <p>As fontes de desigualdade de renda e de riqueza incluem:</p>
      <ul>
        <li><b>Capital humano</b>: educação, treinamento e habilidade elevam o produto marginal.</li>
        <li><b>Capital social</b>: redes e contatos que abrem empregos e oportunidades.</li>
        <li><b>Herança</b>: a riqueza transmitida rende renda (aluguel, juros, lucro) sem trabalho.</li>
        <li><b>Discriminação</b>, que paga a alguns grupos menos que seu produto marginal ou os mantém fora de alguns empregos.</li>
        <li><b>Acesso aos mercados financeiros</b>: quem pode tomar empréstimos pode investir em educação ou em um negócio.</li>
        <li><b>Mobilidade</b>: se as pessoas podem se mudar para onde seu trabalho vale mais.</li>
        <li><b>Poder de barganha</b> dentro das firmas, dos sindicatos e das famílias.</li>
        <li><b>Estruturas tributárias</b>: impostos progressivos e regressivos (próxima página).</li>
      </ul>`,
    cam: { target: [ST.wages, 0, 0], az: -3, el: 3, dist: 26 }, lit: 'wage', look: {}, scene: 'wages',
    fig: "Pago o valor do produto marginal",
  },
  {
    kicker: '6.5', title: "Impostos e transferências", sub: "progressivo, proporcional e regressivo",
    body: `
      <p class="lede">Um imposto é julgado por sua <b>alíquota média</b>, o imposto pago como parcela da renda, ao longo das rendas. <b>Progressivo</b>: a alíquota sobe com a renda. <b>Proporcional</b> (imposto único): permanece a mesma. <b>Regressivo</b>: cai.</p>
      <p>Três impostos hipotéticos em quatro rendas (milhares de dólares por ano), imposto pago e alíquota média:</p>
      ${taxTable}
      <p>No imposto regressivo, o domicílio de ${usd(T.inc[3])}k ainda paga mais dólares (${usd(T.kinds[2].paid[3], 1)}k contra ${usd(T.kinds[2].paid[0], 1)}k), mas uma <i>parcela</i> menor da renda: ${pc(T.kinds[2].rates[3])} contra ${pc(T.kinds[2].rates[0])}. Julgue pela alíquota, não pelo valor.</p>
      <ul>
        <li>O imposto de renda federal dos EUA é progressivo: as faixas de renda mais altas são tributadas a alíquotas marginais mais altas.</li>
        <li>Os impostos sobre vendas costumam ser regressivos: os domicílios mais pobres gastam uma parcela maior da renda, então pagam uma parcela maior dela em imposto sobre vendas.</li>
        <li>Um imposto sobre a folha de pagamento com teto de ganhos, como o imposto da Seguridade Social dos EUA (Social Security), é regressivo acima do teto.</li>
      </ul>
      <p>As <b>transferências</b> são pagamentos do governo em que nenhum bem ou serviço é dado em troca: seguro-desemprego, auxílio alimentação, Seguridade Social (Social Security). Impostos progressivos e transferências movem a curva de Lorenz em direção à linha de igualdade e reduzem o coeficiente de Gini, como na página anterior. Impostos regressivos ampliam a desigualdade.</p>`,
    cam: { target: [ST.taxes, 0, 0], az: -3, el: 3, dist: 27 }, lit: 'rates', look: {}, scene: 'taxes',
    fig: "A alíquota sobe, se mantém ou cai",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const ne = s => { const e = M.negE(M.clk(s, 'neg')); return { e, o: N.eq(0, e) }; };
const po = s => { const e = M.posE(M.clk(s, 'pos')); return { e, o: P.eq(e, 0) }; };
const eq = s => M.effQ(M.clk(s, 'eff'));
const pg = s => M.pigAt(M.pigT(M.clk(s, 'pigou')));
const sb = s => M.subAt(M.subS(M.clk(s, 'subsidy')));
const pt = s => M.ptAt(M.ptT(M.clk(s, 'pertax')));
const mo = s => { const x = M.monoTax(M.clk(s, 'mono')); return { x, e: M.monoAt(x.t, x.T) }; };
const rp = s => M.regP(M.clk(s, 'reg'));
const goodPlate = G => ({ text: `${G.name}: ${G.rival ? 'rival' : 'non-rival'} e ${G.excl ? 'excludable' : 'non-excludable'}. ${G.key === 'public' ? "Os mercados os fornecem de menos por causa dos caronas; os governos em geral os fornecem." : G.key === 'common' ? "Abertos a todos, mas esgotados pelo uso, então usados em excesso." : G.key === 'club' ? "Vendidos a associados; mais um usuário não custa nada até haver congestionamento." : "Os mercados os fornecem com eficiência."}`, facts: () => [['examples', G.eg]] });
export const PLATES = {
  market: { text: "O mercado do produto químico: a demanda é o benefício marginal dos compradores, privado e social; a oferta é o custo privado marginal das firmas.", facts: () => [['demand', `P = ${N.d0} − Q`], ["oferta (MPC)", `P = ${N.s0} + Q`]] },
  meq: { text: "Onde a demanda encontra a oferta: o que o mercado produz quando compradores e vendedores consideram apenas os próprios custos e benefícios.", facts: () => [["Qm", `${NM.Q} mil barris`], ['price', usd(NM.P)]] },
  msc: { text: "Custo social marginal: o custo de um barril para as firmas mais o custo externo de sua fumaça para a cidade. A seta azul é o custo externo por barril.", facts: s => [['MEC', usd(ne(s).e)], ['MSC', "MPC + MEC"]] },
  opt: { text: "O ótimo social, onde o benefício social marginal é igual ao custo social marginal.", facts: s => [['Q*', `${ne(s).o.Q.toFixed(1)} mil barris`], ['price', usd(ne(s).o.P, 1)]] },
  dwl: { text: "Perda de peso morto: os barris de Q* a Qm, cada um custando à sociedade mais do que vale. Superprodução.", facts: s => { const { e, o } = ne(s); return [["unidades a mais", (NM.Q - o.Q).toFixed(1)], ['area', `${usd((NM.Q - o.Q) * e / 2)}k por semana`], ["com o MEC inteiro", `½ × ${NM.Q - NO.Q} × ${usd(N.mec)} = ${usd(M.NEG_DWL)}k`]]; } },
  effmkt: { text: "Um mercado sem externalidade: a demanda é o benefício social marginal e a oferta o custo social marginal, então o equilíbrio é a quantidade eficiente.", facts: () => [['Q*', `${NM.Q}`], ['P*', usd(NM.P)], ["maior excedente total", `${usd(M.TS)}k`]] },
  surplus: { text: "Excedente total das unidades produzidas: o que valem para os compradores menos o que custam aos vendedores.", facts: s => [['quantity', eq(s).toFixed(1)], ["excedente total", `${usd(M.surplusAt(eq(s)))}k`]] },
  effdwl: { text: "Perda de peso morto: o excedente perdido em uma quantidade diferente da eficiente, por produzir de menos ou demais.", facts: s => [['quantity', eq(s).toFixed(1)], ["perda de peso morto", `${usd(M.effDWL(eq(s)))}k`]] },
  qline: { text: "A quantidade produzida e o benefício marginal e o custo marginal da última unidade: MSB na demanda, MSC na oferta.", facts: s => { const q = eq(s); return [['MSB', usd(N.D(q), 1)], ['MSC', usd(N.S(q), 1)], ['', N.D(q) > N.S(q) + 0.5 ? "MSB > MSC: produza mais" : N.S(q) > N.D(q) + 0.5 ? "MSC > MSB: produza menos" : "MSB = MSC"]]; } },
  posmkt: { text: "O mercado de vacinas contra a gripe: a demanda é o benefício privado marginal dos compradores; a oferta é o custo marginal, privado e social.", facts: () => [["demanda (MPB)", `P = ${P.d0} − Q`], ['supply', `P = ${P.s0} + Q`], ['market', `${PM.Q} mil a ${usd(PM.P)}`]] },
  msb: { text: "Benefício social marginal: o benefício do próprio comprador mais a proteção que a vacina dá aos outros. A seta azul é o benefício externo por vacina.", facts: s => [['MEB', usd(po(s).e)], ['MSB', "MPB + MEB"]] },
  posopt: { text: "O ótimo social, onde o benefício social marginal é igual ao custo social marginal.", facts: s => [['Q*', `${po(s).o.Q.toFixed(1)} mil vacinas`]] },
  posdwl: { text: "Perda de peso morto: vacinas de Qm a Q* que valem mais para a sociedade do que custam, não compradas. Subprodução.", facts: s => { const { e, o } = po(s); return [["unidades a menos", (o.Q - PM.Q).toFixed(1)], ['area', `${usd((o.Q - PM.Q) * e / 2)}k`]]; } },
  pigmkt: { text: "O mercado químico: demanda, oferta antes do imposto (MPC) e custo social marginal.", facts: () => [['MEC', usd(N.mec)], ['Q*', `${NO.Q}`]] },
  taxS: { text: "Oferta com um imposto por unidade sobre os vendedores: seu custo marginal mais o imposto. Com um imposto igual ao custo externo, ela fica sobre o MSC.", facts: s => [['tax', usd(pg(s).t)], ["imposto pigouviano integral", usd(N.mec)]] },
  pigeq: { text: "O equilíbrio com o imposto. Os compradores pagam Pb; os vendedores ficam com Ps = Pb − imposto.", facts: s => { const a = pg(s); return [['Q', a.Q.toFixed(1)], ["Pb", usd(a.Pb, 1)], ["Ps", usd(a.Ps, 1)]]; } },
  pigrev: { text: "Arrecadação do imposto: o imposto por barril vezes os barris vendidos.", facts: s => [['revenue', `${usd(pg(s).rev)}k`]] },
  pigdwl: { text: "A perda de peso morto que resta: barris ainda produzidos além de Q*. Ela desaparece quando o imposto é igual ao custo externo.", facts: s => [["perda de peso morto", `${usd(pg(s).dwl, 1)}k`]] },
  submkt: { text: "O mercado de vacinas contra a gripe: demanda antes do subsídio (MPB), benefício social marginal e oferta.", facts: () => [['MEB', usd(P.meb)], ['Q*', `${PO.Q}`]] },
  subD: { text: "Demanda com um subsídio por unidade aos compradores: seu próprio benefício mais o subsídio. Com um subsídio igual ao benefício externo, ela fica sobre o MSB.", facts: s => [['subsidy', usd(sb(s).s)], ["subsídio pigouviano integral", usd(P.meb)]] },
  subeq: { text: "O equilíbrio com o subsídio. Os vendedores recebem Ps; os compradores pagam Pb = Ps − subsídio.", facts: s => { const a = sb(s); return [['Q', a.Q.toFixed(1)], ["Ps", usd(a.Ps, 1)], ["Pb", usd(a.Pb, 1)]]; } },
  subcost: { text: "O custo do subsídio para o governo: o subsídio por vacina vezes as vacinas compradas.", facts: s => [['cost', `${usd(sb(s).cost)}k`]] },
  subdwl: { text: "A perda de peso morto que resta: vacinas entre a quantidade comprada e Q*.", facts: s => [["perda de peso morto", `${usd(sb(s).dwl, 1)}k`]] },
  ...Object.fromEntries(M.GOODS.map(G => [G.key, goodPlate(G)])),
  values: { text: "Quanto o poste de luz vale para cada vizinho por conta própria. Cada valor é menor que o custo.", facts: () => F.vals.map((v, i) => [F.who[i], usd(v)]) },
  together: { text: "A luz é não rival, então seu valor para a rua é a soma dos três benefícios.", facts: () => [['sum', `${usd(M.FREE_SUM)}`], ['cost', usd(F.cost)]] },
  cost: { text: "O custo do poste de luz. Acima de qualquer benefício individual, abaixo da soma: vale construí-lo, mas ninguém o compra sozinho.", facts: () => [['cost', usd(F.cost)]] },
  catch: { text: "Pesca por barco: a pesca semanal de cada barco, caindo à medida que mais barcos dividem o lago.", facts: () => [["com n barcos", `${C.a} − n toneladas`]] },
  marg: { text: "O que mais um barco acrescenta à pesca total do lago: sua própria pesca menos o que ele tira de todos os outros.", facts: () => [["com n barcos", `${C.a} − 2n toneladas`], ["é igual ao custo com", `${M.N_EFF} boats`]] },
  boatcost: { text: "O que custa operar um barco por uma semana, em toneladas de peixe.", facts: () => [['cost', `${C.cost} tonnes`]] },
  boats: { text: "Os barcos que pescam no lago. Cada um entra enquanto sua própria pesca supera seu custo, então chegam até que a pesca por barco seja igual ao custo.", facts: s => { const n = M.comN(M.clk(s, 'commons')); return [['boats', `${Math.round(n)}`], ["pesca por barco", `${M.avgCatch(n).toFixed(1)} t`], ["ganho líquido", `${M.rent(n).toFixed(1)} t`], ["acesso aberto / melhor", `${M.N_OPEN} / ${M.N_EFF}`]]; } },
  ptmkt: { text: "Um mercado competitivo sem externalidade, antes do imposto.", facts: () => [['Q', `${P0.Q} thousand`], ['P', usd(P0.P, 2)]] },
  ptS: { text: "Oferta com um imposto por unidade sobre os vendedores: elevada pelo imposto em todas as quantidades.", facts: s => [['tax', usd(pt(s).t, 2)]] },
  pteq: { text: "O mercado com o imposto: os compradores pagam Pb, os vendedores ficam com Ps e a quantidade cai.", facts: s => { const a = pt(s); return [['Q', a.Q.toFixed(1)], ["Pb", usd(a.Pb, 2)], ["Ps", usd(a.Ps, 2)]]; } },
  ptrev: { text: "Arrecadação do imposto: o imposto vezes a quantidade vendida, tirada dos excedentes do consumidor e do produtor.", facts: s => [['revenue', `${usd(pt(s).rev, 1)}k`]] },
  ptdwl: { text: "Perda de peso morto: trocas que valem mais para os compradores do que custam aos vendedores, que o imposto impede.", facts: s => [["perda de peso morto", `${usd(pt(s).dwl, 1)}k`], ["os compradores arcam com", pc(M.PT_BUY)]] },
  monomkt: { text: "A demanda e a receita marginal do monopólio. A MR cai duas vezes mais rápido que a demanda.", facts: () => [['demand', `P = ${MO.a} − Q`], ['MR', `${MO.a} − 2Q`]] },
  monocost: { text: "Custo marginal e custo total médio antes de qualquer imposto.", facts: () => [['MC', `${MO.c} + Q`], ["custo fixo", `${usd(MO.F)}k`]] },
  monotax: { text: "Custos com o imposto. Um imposto por unidade eleva o MC e o ATC; um imposto de valor fixo eleva só o ATC, então MR = MC onde estava.", facts: s => { const { x } = mo(s); return [['now', x.half ? `valor fixo ${usd(x.T)}k` : `per-unit ${usd(x.t)}`]]; } },
  monoprofit: { text: "O lucro do monopólio: (P − ATC) × Q.", facts: s => [['profit', `${usd(mo(s).e.profit)}k`]] },
  monopt: { text: "A quantidade em que MR = MC e o preço lido subindo até a curva de demanda.", facts: s => { const { e } = mo(s); return [['Q', e.Q.toFixed(1)], ['P', usd(e.P, 1)], ['ATC', usd(e.atc, 1)]]; } },
  regmkt: { text: "A empresa de água: um monopólio natural. Os custos fixos são tão grandes que o ATC cai ao longo de todo o mercado.", facts: () => [["custo fixo", `${usd(R.F)}k`], ['MC', usd(R.mc)]] },
  regpts: { text: "Três preços: sem regulação (MR = MC), retorno justo (P = ATC) e socialmente ótimo (P = MC).", facts: () => [['unregulated', `${usd(RM.P)}, ${RM.Q}`], ["retorno justo", `${usd(RF.P)}, ${RF.Q}`], ["P = MC", `${usd(RE.P)}, ${RE.Q}`]] },
  ceiling: { text: "Um teto de preço. Abaixo do preço de monopólio, ele é a receita marginal da firma até a curva de demanda, então a firma atende toda casa que pagar esse preço.", facts: s => [['ceiling', usd(rp(s), 1)], ['homes', `${M.rQ(rp(s)).toFixed(1)} thousand`]] },
  regprofit: { text: "Lucro (acima do ATC) ou prejuízo (abaixo dele): (P − ATC) × Q. Em P = MC, o prejuízo é todo o custo fixo.", facts: s => [['profit', `${usd(M.regProfit(rp(s)))}k`]] },
  regdwl: { text: "Perda de peso morto: casas que valorizam a água acima do seu custo marginal, não atendidas.", facts: s => [["perda de peso morto", `${usd(M.regDWL(rp(s)))}k`]] },
  equality: { text: "A linha de igualdade: cada parcela de domicílios recebe a mesma parcela da renda.", facts: () => [["Gini", '0']] },
  lorenz0: { text: "A curva de Lorenz da renda de mercado, antes de impostos e transferências.", facts: () => [["Gini", g(M.gini(M.LOR.k0)).toString()]] },
  lorenz: { text: "A curva de Lorenz agora: a parcela da renda recebida pela parcela mais pobre dos domicílios. Impostos e transferências a movem em direção à linha de igualdade.", facts: s => [["Gini", M.gini(M.lorK(M.clk(s, 'lorenz'))).toFixed(2)]] },
  giniA: { text: "Área A, entre a linha de igualdade e a curva de Lorenz. O coeficiente de Gini é A ÷ (A + B).", facts: s => [["Gini", M.gini(M.lorK(M.clk(s, 'lorenz'))).toFixed(2)]] },
  giniB: { text: "Área B, sob a curva de Lorenz. A + B é todo o triângulo sob a linha de igualdade.", facts: () => [["A + B", "metade do quadrado"]] },
  output: { text: "O que mais uma hora de cada trabalhadora produz: seu produto marginal.", facts: () => W.mp.map((m, i) => [W.who[i], `${m} units`]) },
  wage: { text: "Cada salário: o valor do produto marginal, o preço do produto vezes o produto marginal.", facts: () => W.mp.map((m, i) => [W.who[i], `${usd(M.WAGES[i])} por hora`]) },
  rates: { text: "A alíquota média de imposto em cada renda: imposto pago ÷ renda. Crescente: progressivo; constante: proporcional; decrescente: regressivo.", facts: s => { const x = M.taxAt(M.clk(s, 'taxes')); return [['now', T.kinds[x.k].name], ...T.inc.map((y, i) => [`${usd(y)}k`, `${(100 * x.rates[i]).toFixed(0)}%`])]; } },
};
