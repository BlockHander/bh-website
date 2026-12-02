// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const g = x => `${+x.toFixed(2)}`;                   // a number as short as it can be: 0.5, 2, 7.17
const usd = v => `$${v.toFixed(2)}`;
const k = v => `$${g(v)} mil`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const T = M.TABLE.slice(3, 10);
const mrTable = tbl(["<i>Q</i> (mil)", ...T.map(r => r.Q)], [["<i>P</i> ($)", ...T.map(r => r.P)], ["TR ($ mil)", ...T.map(r => r.TR)], ['MR', ...T.map(r => r.MR)]]);
const S5 = M.step(5);
const structTable = tbl(['', 'firms', 'product', 'entry', "lucro de longo prazo"], [
  ["concorrência perfeita", 'many', 'identical', 'free', 'zero'], ["concorrência monopolística", 'many', 'differentiated', 'easy', 'zero'],
  ['oligopoly', "poucas", "idênticos ou diferenciados", "barreiras altas", "podem durar"], ['monopoly', 'one', "sem substitutos próximos", 'blocked', "podem durar"]]);
const welTable = tbl(["$ mil", 'competitive', 'monopoly'], [
  ["<i>Q</i>, <i>P</i>", `${M.QC}, ${usd(M.PC)}`, `${M.QM}, ${usd(M.PM)}`], ["excedente do consumidor", g(M.CS_C), g(M.CS_M)], ["excedente do produtor", g(M.PS_C), g(M.PS_M)],
  ["perda de peso morto", 0, g(M.DWL)], ["excedente total", g(M.TS), g(M.CS_M + M.PS_M)]]);
const [NU, NF, NO] = M.NSTOPS;
const natTable = tbl(['', "<i>Q</i>", "<i>P</i>", 'ATC', "lucro ($ mil)"], M.NSTOPS.map(s => [s.name, g(s.Q), usd(s.P), usd(s.ATC), g(s.profit).replace('-', '−')]));
const pdTable = tbl(["$ mil", "um só preço", "discriminação perfeita"], [
  ["<i>Q</i>", M.QM, M.QC], ["excedente do consumidor", g(M.CS_M), 0], ["perda de peso morto", g(M.DWL), 0], ['profit', g(M.PROFIT), g(M.PROFIT_PD)]]);
const SR = M.SR, LR = M.LR, L = M.SRL;
const P = M.PAY, OS = M.OSTOPS;
const pay = (a, b) => `${P[a][b][0]}, ${P[a][b][1]}`;
const gameTable = tbl(['', "B se conluia", "B trapaceia"], [["<b>A se conluia</b>", pay(0, 0), pay(0, 1)], ["<b>A trapaceia</b>", pay(1, 0), pay(1, 1)]]);
const [N0, N1] = M.NEED;

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Concorrência imperfeita", sub: "monopólio, oligopólio e jogos",
    body: `
      <p class="lede">A maioria das firmas não é tomadora de preço. Uma firma que pode definir seu preço vende menos, cobra mais e deixa uma diferença entre o que os compradores pagariam e o que a última unidade custa.</p>
      <p>A figura é um remédio hipotético sob patente. Um mercado competitivo venderia onde o preço é igual ao custo marginal: ${M.QC} mil doses a ${usd(M.PC)}. A única firma autorizada a vendê-lo escolhe ${M.QM} mil doses a ${usd(M.PM)}. Os compradores perdem excedente, a firma ganha parte dele, e o triângulo vermelho, que vale ${k(M.DWL)} por mês, não vai para ninguém: doses que os compradores valorizam acima do custo, nunca produzidas.</p>
      <p>Esse triângulo é o tema do capítulo. Toda estrutura de mercado aqui, <b>monopólio</b>, <b>concorrência monopolística</b> e <b>oligopólio</b>, maximiza o lucro onde a receita marginal é igual ao custo marginal, como faz uma firma competitiva. Mas, como cada uma enfrenta uma curva de demanda de inclinação negativa, seu preço fica acima do custo marginal, e o mercado é <b>ineficiente</b>.</p>
      <p>Esta é a Unidade 4 de AP Microeconomics, 15–22% da seção de múltipla escolha, e um clássico da seção de respostas livres: espere desenhar um monopólio ou um concorrente monopolístico, sombrear lucro e perda de peso morto e ler uma matriz de payoffs.</p>`,
    cam: { target: [ST.welfare + 0.2, 0.2, 0], az: -14, el: 8, dist: 31 }, lit: 'dwl', look: {}, scene: 'welfare',
    fig: "O excedente que um monopólio destrói",
  },
  {
    kicker: '4.1', title: "Mercados de concorrência imperfeita", sub: "poucos vendedores e barreiras à entrada",
    body: `
      <p class="lede">Um mercado é de <b>concorrência imperfeita</b> quando as firmas têm algum poder sobre o preço. Nos mercados de produtos há três estruturas assim: <b>monopólio</b>, <b>oligopólio</b> e <b>concorrência monopolística</b>. Nos mercados de fatores há o <b>monopsônio</b>, um único comprador de trabalho (Capítulo 5).</p>
      ${structTable}
      <p>O que sustenta o poder de mercado são as <b>barreiras à entrada</b>, que mantêm novas firmas de fora mesmo quando os lucros são altos:</p>
      <ul>
        <li><b>Custos fixos ou de instalação altos</b>: uma siderúrgica, uma rede elétrica ou um novo jato comercial custam bilhões antes da primeira venda.</li>
        <li><b>Barreiras legais</b>: patentes, direitos autorais, licenças e concessões governamentais. Uma patente americana dura 20 anos a partir do pedido.</li>
        <li><b>Propriedade exclusiva de um recurso essencial</b>: uma firma que é dona da única mina de um mineral.</li>
      </ul>
      <p>Na figura, uma nova firma (vermelho) tenta cada mercado em sequência. Ela entra nos dois primeiros; as barreiras a barram nos dois últimos. Onde entra, a entrada elimina o lucro no longo prazo; onde é barrada, o lucro pode durar.</p>
      <p>Duas consequências atravessam o resto do capítulo. Cada uma dessas firmas precisa <b>baixar o preço para vender mais</b> (4.1, a seguir). E acaba cobrando um <b>preço acima do custo marginal</b>: compradores que valorizam uma unidade acima do que custa produzi-la ficam sem ela, então o mercado é ineficiente na alocação.</p>`,
    cam: { target: [ST.spectrum, -0.3, 0], az: -4, el: 6, dist: 43 }, lit: 'barriers', look: {}, scene: 'spectrum',
    fig: "Quatro estruturas de mercado",
  },
  {
    kicker: '4.1', title: "Receita marginal", sub: "por que fica abaixo da demanda",
    body: `
      <p class="lede">Uma firma diante de uma curva de demanda de inclinação negativa precisa baixar o preço para vender mais uma unidade e (cobrando de todos um só preço) o baixa em todas as unidades. Assim, a receita extra de mais uma unidade, a <b>receita marginal</b>, é menor que o preço dela.</p>
      <p>A demanda do remédio é <i>P</i> = ${M.D.a} − <i>Q</i> (milhares de doses, dólares por dose):</p>
      ${mrTable}
      <p>De 5 para 6 mil doses, o preço cai de ${usd(M.pd(5))} para ${usd(M.pd(6))}. A firma ganha ${k(S5.gain)} com o novo milhar de doses, mas perde $1 em cada uma das 5 mil doses que já vendia, ${k(S5.loss)}: MR = ${S5.gain} − ${S5.loss} = ${S5.mr} mil dólares pelo milhar de doses, ${usd(S5.mr)} por dose, contra um preço de ${usd(M.pd(6))}. A figura soma as unidades uma a uma: azul a receita da nova unidade, vermelho a redução de preço em todas as demais.</p>
      <p>Para uma curva de demanda em linha reta <i>P</i> = <i>a</i> − <i>bQ</i>, a curva de MR parte do mesmo preço e cai <b>com o dobro da inclinação</b>: MR = <i>a</i> − 2<i>bQ</i>, aqui ${M.D.a} − 2<i>Q</i>. Ela encontra o eixo da quantidade na metade do caminho até o intercepto da demanda. (Na tabela, cada MR fica entre duas quantidades: o MR da 6ª unidade, ${S5.mr}, é o valor da reta em 5.5.)</p>
      <p>Uma firma perfeitamente competitiva é a exceção: pode vender tudo o que quiser ao preço de mercado, então sua curva de demanda é horizontal e MR = <i>P</i>.</p>`,
    cam: { target: [ST.mr + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'loss', look: {}, scene: 'mr',
    fig: "Uma redução de preço em todas as unidades",
  },
  {
    kicker: '4.2', title: "Monopólio", sub: "produção onde MR = MC, preço pela demanda",
    body: `
      <p class="lede">Um <b>monopólio</b> é o único vendedor de um bem sem substitutos próximos, protegido por barreiras à entrada. Ele é o mercado, então enfrenta toda a curva de demanda do mercado.</p>
      <p>Como toda firma, ele maximiza o lucro na quantidade em que <b>MR = MC</b>. Abaixo dessa quantidade, mais uma unidade acrescenta mais à receita do que ao custo (MR &gt; MC): produza-a. Acima dela, a última unidade custou mais do que trouxe (MR &lt; MC): não a produza. A figura testa quantidades dos dois lados e se fixa onde a diferença vermelha se fecha.</p>
      <p>Para o remédio, MC = ${M.COST.c} + <i>Q</i>. Igualando ${M.D.a} − 2<i>Q</i> = ${M.COST.c} + <i>Q</i> obtém-se <i>Q</i> = ${M.QM} mil doses. Então, o passo que os alunos esquecem: o <b>preço vem da curva de demanda</b>, subindo em linha reta a partir dessa quantidade, não do ponto MR = MC. Os compradores pagarão <i>P</i> = ${M.D.a} − ${M.QM} = ${usd(M.PM)} por ${M.QM} mil doses.</p>
      <p>Assim, para um monopólio <b><i>P</i> &gt; MR = MC</b>: aqui ${usd(M.PM)} contra ${usd(M.MCM)}. Um monopólio não tem curva de oferta: ele não aceita um preço e escolhe uma quantidade, ele escolhe o ponto da demanda de que mais gosta.</p>
      <p>Em um gráfico de prova: rotule D, MR, MC e ATC; marque <i>Q</i><sub>m</sub> onde MR cruza MC; suba até D e vá até o eixo de preços para achar <i>P</i><sub>m</sub>.</p>`,
    cam: { target: [ST.mono + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'tryq', look: {}, scene: 'mono',
    fig: "MR = MC, depois subir até a demanda",
  },
  {
    kicker: '4.2', title: "Lucro do monopólio", sub: "o retângulo (P − ATC) × Q",
    body: `
      <p class="lede">O lucro é o preço menos o custo total médio, vezes a quantidade: no gráfico, um <b>retângulo</b> do ATC até <i>P</i>, tão largo quanto <i>Q</i>.</p>
      <p>Com ${M.QM} mil doses, ATC = ${M.COST.F}/${M.QM} + ${M.COST.c} + ${M.QM}/2 = ${usd(M.ATCM)} por dose. O lucro é (${usd(M.PM)} − ${usd(M.ATCM)}) × ${M.QM} mil = ${k(M.PROFIT)} por mês. Ou, pelo caminho longo: receita total ${usd(M.PM)} × ${M.QM} = ${k(M.TRM)}, custo total ${usd(M.ATCM)} × ${M.QM} = ${k(M.TCM)}.</p>
      <p>Como as barreiras mantêm os rivais fora, esse <b>lucro econômico pode durar no longo prazo</b>, ao contrário da concorrência perfeita ou monopolística.</p>
      <p>Um monopólio não tem lucro garantido. Se a demanda é fraca a ponto de o ATC ficar acima dela em toda quantidade, o melhor que ele pode fazer ainda dá prejuízo; o prejuízo é o mesmo retângulo, com o ATC acima de <i>P</i>. No curto prazo, ele continua produzindo enquanto o preço cobrir o custo variável médio, exatamente como uma firma competitiva, e encerra a produção se não cobrir.</p>
      <p>Cuidado com duas armadilhas. O lucro por unidade é <i>P</i> − ATC, lido na quantidade escolhida, não no ponto mais baixo da curva de ATC. E um monopólio não cobra o preço mais alto que poderia: poderia vender 1 mil doses a ${usd(M.pd(1))}, mas seu lucro é máximo a ${usd(M.PM)}.</p>`,
    cam: { target: [ST.mono + 0.2, 0.2, 0], az: 6, el: 5, dist: 28 }, lit: 'profit', look: { prof: 1 }, scene: 'mono',
    fig: "Lucro: (P − ATC) × Q",
  },
  {
    kicker: '4.2', title: "Monopólio e eficiência", sub: "excedente do consumidor, excedente do produtor e perda de peso morto",
    body: `
      <p class="lede">Em comparação com um mercado competitivo com os mesmos custos, um monopólio produz menos, cobra mais e cria uma <b>perda de peso morto</b>.</p>
      <p>Se o remédio fosse produzido por muitas firmas competitivas, a curva de MC seria a oferta de mercado e o mercado se fixaria onde <i>P</i> = MC: ${M.QC} mil doses a ${usd(M.PC)}. A figura vai dali para as ${M.QM} do monopólio a ${usd(M.PM)}:</p>
      ${welTable}
      <ul>
        <li>O <b>excedente do consumidor</b> (azul), o triângulo sob a demanda e acima do preço, encolhe de ${g(M.CS_C)} para ½ × ${M.QM} × (${M.D.a} − ${M.PM}) = ${g(M.CS_M)}.</li>
        <li>O <b>excedente do produtor</b> (cinza), acima do MC e abaixo do preço, cresce de ${g(M.PS_C)} para ${g(M.PS_M)}: parte dele tirada dos compradores pelo preço mais alto.</li>
        <li>A <b>perda de peso morto</b> (vermelho) é o triângulo entre a demanda e o MC de ${M.QM} a ${M.QC}: ½ × (${M.QC} − ${M.QM}) × (${M.PM} − ${M.MCM}) = ${g(M.DWL)}. Essas doses valem mais para os compradores do que custam para produzir, mas o monopólio não as produz.</li>
      </ul>
      <p>O monopólio é <b>ineficiente na alocação</b> (<i>P</i> &gt; MC) e em geral também <b>ineficiente na produção</b>: não precisa produzir no mínimo do ATC. É por isso que os governos limitam o monopólio com a lei antitruste (nos EUA, a partir do Sherman Act de 1890), e por isso as patentes, que criam monopólios de propósito para recompensar a invenção, expiram.</p>`,
    cam: { target: [ST.welfare + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'cs', look: {}, scene: 'welfare',
    fig: "Excedente, antes e depois",
  },
  {
    kicker: '4.2', title: "A faixa elástica", sub: "onde na demanda um monopólio vende",
    body: `
      <p class="lede">Um monopólio que maximiza o lucro sempre produz onde a demanda é <b>elástica</b>, porque só ali a receita marginal é positiva.</p>
      <p>Percorra a curva de demanda do remédio descendo e observe a receita total abaixo dela. Na parte de cima, uma redução de preço eleva a quantidade em porcentagem maior: a demanda é elástica, a receita total sobe, MR &gt; 0. No ponto médio, <i>Q</i> = ${M.QU}, <i>P</i> = ${usd(M.PU)}, a demanda tem elasticidade unitária, MR = 0, e a receita total chega ao topo, ${k(M.TRMAX)}. Abaixo do ponto médio a demanda é inelástica: uma redução de preço diminui a receita total e MR &lt; 0.</p>
      <p>É o teste da receita total de novo: ao longo de uma curva de demanda em linha reta, a elasticidade cai à medida que se desce por ela, embora a inclinação permaneça a mesma.</p>
      <p>O custo marginal nunca é negativo, então MR = MC só pode ocorrer onde MR &gt; 0: na faixa elástica. O monopólio do remédio vende ${M.QM} mil doses, bem aquém de ${M.QU}, onde |<i>E</i><sub>d</sub>| = ${g(M.elast(M.QM))}. Vender na faixa inelástica seria um erro: elevar o preço ali traria mais receita e pouparia custos, já que menos unidades seriam produzidas.</p>
      <p>Uma firma que quisesse a maior <i>receita</i>, não o maior lucro, venderia onde MR = 0. Só uma firma com custo marginal zero escolheria o mesmo ponto.</p>`,
    cam: { target: [ST.elastic + 0.2, 0.1, 0], az: -3, el: 3, dist: 33 }, lit: 'edemand', look: {}, scene: 'elastic',
    fig: "Receita ao longo da demanda",
  },
  {
    kicker: '4.2', title: "Monopólio natural", sub: "uma firma é a mais barata, e como regulá-la",
    body: `
      <p class="lede">Em um <b>monopólio natural</b>, as economias de escala de longo prazo de uma única firma duram por toda a faixa da demanda do mercado: o custo total médio ainda está caindo onde a demanda encontra o eixo da quantidade, então uma firma pode abastecer o mercado a um custo menor que duas ou mais.</p>
      <p>Água, distribuição de eletricidade e gasodutos são os casos clássicos: a rede é um enorme custo fixo, e cada cliente extra custa pouco. Para a empresa de água hipotética, MC = ${usd(M.NAT.c)} e ATC = ${M.NAT.F}/<i>Q</i> + ${M.NAT.c}. Uma firma produzindo ${g(NF.Q)} tem ATC ${usd(NF.ATC)}; duas firmas produzindo ${g(NF.Q / 2)} cada teriam ATC ${usd(M.NTWO)}.</p>
      ${natTable}
      <p>A figura visita três preços:</p>
      <ul>
        <li><b>Sem regulação</b>: MR = MC em ${g(NU.Q)}, com o preço na demanda, ${usd(NU.P)}: um lucro de ${k(NU.profit)} por dia e uma perda de peso morto.</li>
        <li><b>Preço de retorno justo</b>, <i>P</i> = ATC: ${usd(NF.P)} por ${g(NF.Q)}. Lucro econômico zero (um retorno normal), mais produção, um preço menor, mas ainda <i>P</i> &gt; MC.</li>
        <li><b>Preço socialmente ótimo</b>, <i>P</i> = MC: ${usd(NO.P)} por ${g(NO.Q)}. Eficiente na alocação, mas o ATC ali é ${usd(NO.ATC)}, acima do preço: um prejuízo de ${k(-NO.profit)}. A firma sairia, a menos que o governo pague um <b>subsídio</b> para cobri-lo.</li>
      </ul>
      <p>Como o MC fica abaixo do ATC sempre que o ATC está caindo, precificar ao MC sempre significa prejuízo para um monopólio natural. Os reguladores costumam escolher o retorno justo.</p>`,
    cam: { target: [ST.natural + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'nreg', look: {}, scene: 'natural',
    fig: "Três preços regulados",
  },
  {
    kicker: '4.3', title: "Discriminação de preços", sub: "preços diferentes para o mesmo bem",
    body: `
      <p class="lede">A <b>discriminação de preços</b> é cobrar de compradores diferentes preços diferentes pelo mesmo bem, por razões não relacionadas ao custo. Uma firma com poder de mercado a usa para elevar seu lucro capturando o excedente do consumidor.</p>
      <p>Ela só funciona sob três condições:</p>
      <ul>
        <li>A firma tem <b>poder de mercado</b>: uma curva de demanda de inclinação negativa. Uma tomadora de preço não consegue cobrar de ninguém mais que o preço de mercado.</li>
        <li>Ela consegue <b>identificar e separar compradores</b> com disposição a pagar diferente (elasticidades diferentes): por idade, por quando reservam, por quanto compram.</li>
        <li>Ela consegue <b>impedir a revenda</b>. Se compradores que pagam barato pudessem revender aos que pagam caro, todos comprariam ao preço baixo.</li>
      </ul>
      <p>Exemplos: ingressos de estudante e de idoso, tarifas aéreas que sobem perto do voo, cupons e descontos por quantidade. Os serviços, que não podem ser revendidos, são os mais fáceis de precificar assim. O grupo de compradores com demanda mais elástica recebe o preço menor.</p>
      <p>Na figura, o monopólio de preço único cobra ${usd(M.PM)} de todos. Os degraus vermelhos o substituem por um preço para cada bloco de compradores, cada um o máximo que aquele bloco pagará. Cada degrau acrescenta receita que um só preço deixava com os compradores como excedente do consumidor, e os degraus além de ${M.QM} mil doses vendem a compradores que o preço único deixava de fora.</p>`,
    cam: { target: [ST.pd + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'stairs', look: {}, scene: 'pd',
    fig: "Um preço para cada comprador",
  },
  {
    kicker: '4.3', title: "Discriminação perfeita de preços", sub: "cada unidade ao preço máximo de seu comprador",
    body: `
      <p class="lede">Um monopólio que pratica <b>discriminação perfeita de preços</b> cobra de cada comprador exatamente o máximo que ele pagará. Produz onde o preço é igual ao custo marginal, como faria um mercado competitivo, mas fica com todo o excedente.</p>
      <p>Vender mais uma unidade não significa mais baixar o preço das outras, então o preço de cada nova unidade é a sua receita marginal: <b>a curva de MR é a curva de demanda</b>. A firma define MR = MC onde a demanda encontra o MC: ${M.QC} mil doses, a quantidade competitiva, com a última dose vendida a ${usd(M.PC)}.</p>
      ${pdTable}
      <ul>
        <li><b>O excedente do consumidor é zero</b>: cada comprador paga toda a sua disposição a pagar.</li>
        <li><b>A perda de peso morto é zero</b>: toda dose que vale mais do que custa é produzida. O resultado é eficiente na alocação.</li>
        <li>Todo o excedente, ${k(M.TS)} acima do custo marginal, vai para a firma: seu lucro sobe de ${k(M.PROFIT)} para ${k(M.PROFIT_PD)}.</li>
      </ul>
      <p>Eficiente não é o mesmo que justo: o mercado produz a quantidade eficiente, mas os compradores não ficam com nenhum ganho. As firmas reais apenas se aproximam da discriminação perfeita, separando os compradores em alguns grupos.</p>`,
    cam: { target: [ST.pd + 0.2, 0.2, 0], az: 6, el: 5, dist: 28 }, lit: 'pdend', look: {}, scene: 'pd',
    fig: "A MR é a curva de demanda",
  },
  {
    kicker: '4.4', title: "Concorrência monopolística", sub: "muitas firmas, produtos diferenciados",
    body: `
      <p class="lede">Na <b>concorrência monopolística</b>, muitas firmas vendem <b>produtos diferenciados</b>, e a entrada e a saída são fáceis. Restaurantes, salões de beleza, marcas de roupa e cafeterias são exemplos.</p>
      <p>O produto de cada firma é um pouco diferente, em qualidade, localização, estilo ou imagem de marca, então cada uma tem um pequeno monopólio sobre a própria versão e uma curva de demanda de inclinação negativa. Substitutos próximos tornam essa demanda bastante elástica. As firmas competem em mais do que preço: a <b>publicidade</b> e a construção de marca tentam fazer o produto parecer mais diferente, elevando a demanda e tornando-a menos elástica.</p>
      <p>No curto prazo, uma firma pode ter lucro, prejuízo ou zero. Ela define MR = MC e cobra o preço da sua curva de demanda, exatamente como um monopólio. A cafeteria hipotética, com demanda <i>P</i> = ${SR.A} − <i>Q</i>, vende ${g(SR.Q)} centenas de xícaras por dia a ${usd(SR.P)}; o ATC ali é ${usd(SR.ATC)}, então seu lucro é (${usd(SR.P)} − ${usd(SR.ATC)}) × ${g(SR.Q)} = $${g(SR.profit)} centenas por dia.</p>
      <p>Depois, a entrada. O lucro atrai novas lojas para a cidade; cada uma tira alguns clientes desta, e sua demanda se desloca para a esquerda até o lucro acabar. Se, em vez disso, a demanda caísse para <i>P</i> = ${L.A} − <i>Q</i>, ela perderia $${g(-L.profit)} centenas por dia; algumas lojas fechariam, e a demanda das sobreviventes se deslocaria para a direita. A figura mostra os dois casos.</p>`,
    cam: { target: [ST.mcomp + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'cdemand', look: {}, scene: 'mcomp',
    fig: "Entrada e saída movem a demanda",
  },
  {
    kicker: '4.4', title: "O longo prazo", sub: "lucro zero e capacidade ociosa",
    body: `
      <p class="lede">A livre entrada e saída levam o lucro econômico de uma firma em concorrência monopolística a <b>zero no longo prazo</b>, onde sua curva de demanda é <b>tangente</b> à sua curva de ATC.</p>
      <p>A cafeteria termina com demanda <i>P</i> = ${LR.A} − <i>Q</i>. MR = MC em ${LR.Q} centenas de xícaras (ambos ${usd(LR.MC)}), o preço é ${usd(LR.P)} e o ATC ali também é ${usd(LR.ATC)}: a curva de demanda apenas toca o ATC, e em toda outra quantidade o ATC fica acima da demanda. <i>P</i> = ATC: lucro econômico zero, um retorno normal.</p>
      <p>Mas a tangência está na parte <b>decrescente</b> do ATC, então restam duas ineficiências:</p>
      <ul>
        <li><b>Capacidade ociosa</b>: a loja produz ${LR.Q} centenas de xícaras, enquanto o ATC é mais baixo, ${usd(M.ATCMIN)}, em ${g(M.QMIN)} centenas. Ela poderia reduzir o custo médio produzindo mais, então <b>não é eficiente na produção</b>. A diferença, ${g(M.QMIN - LR.Q)} centenas de xícaras, é a capacidade ociosa (vermelho).</li>
        <li><b>Preço acima do custo marginal</b>: ${usd(LR.P)} contra ${usd(LR.MC)}, então <b>não é eficiente na alocação</b>.</li>
      </ul>
      <p>Compare o longo prazo na concorrência perfeita: <i>P</i> = MC = ATC mínimo, ambos eficientes. A capacidade ociosa é o custo da variedade: muitas cafeterias ligeiramente diferentes, cada uma um pouco pequena demais.</p>`,
    cam: { target: [ST.mcomp + 0.2, 0.2, 0], az: 6, el: 5, dist: 28 }, lit: 'excess', look: { lr: 1 }, scene: 'mcomp',
    fig: "Tangência e capacidade ociosa",
  },
  {
    kicker: '4.5', title: "Oligopólio", sub: "poucas firmas interdependentes e cartéis",
    body: `
      <p class="lede">Um <b>oligopólio</b> é um mercado de poucas firmas atrás de altas barreiras à entrada, cujas escolhas são <b>interdependentes</b>: o melhor preço ou a melhor produção de cada firma depende do que suas rivais fazem. Um mercado de duas é um <b>duopólio</b>.</p>
      <p>Fabricantes de jatos comerciais, operadoras de celular e refrigerantes são oligopólios. Seus produtos podem ser idênticos (aço, petróleo) ou diferenciados (carros).</p>
      <p>As firmas têm um incentivo para se <b>conluiar</b>: combinar restringir a produção e elevar o preço, agindo juntas como um só monopólio. Um acordo formal é um <b>cartel</b>; a OPEP, que fixa cotas de produção de petróleo para seus membros, é o mais conhecido. Nos EUA, o conluio em preço ou produção é ilegal pela lei antitruste.</p>
      <p>No duopólio hipotético, duas firmas vendem petróleo com MC = ATC = ${usd(M.OL.c)}. Como cartel, agem como um monopólio: MR = MC em ${M.CARTEL.Q} mil barris, ${M.OL.collude} cada, a ${usd(M.CARTEL.P)}. Mas cada firma ganha produzindo mais em silêncio. Se A produz ${M.OL.cheat}, o preço cai para ${usd(OS[1].P)}; se ambas o fazem, para ${usd(OS[2].P)}.</p>
      <p>Assim, os cartéis tendem a se desfazer, e os resultados do oligopólio ficam entre o monopólio e a concorrência (azul): <b>preços mais altos e produção menor que na concorrência perfeita</b> (${usd(M.COMP.P)} e ${M.COMP.Q} aqui), mas muitas vezes preços menores que os de um monopólio. As próximas páginas explicam esse colapso com a teoria dos jogos.</p>`,
    cam: { target: [ST.olig + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'opoint', look: {}, scene: 'olig',
    fig: "Entre o monopólio e a concorrência",
  },
  {
    kicker: '4.5', title: "Jogos", sub: "matrizes de payoffs, estratégias dominantes e equilíbrio de Nash",
    body: `
      <p class="lede">Um <b>jogo</b> é uma situação em que o payoff de cada jogador depende tanto da própria escolha quanto das escolhas dos outros. Os oligopolistas são jogadores em um jogo.</p>
      <p>Uma <b>estratégia</b> é um plano de ação completo. A <b>forma normal</b> de um jogo é uma <b>matriz de payoffs</b>: uma linha por estratégia de um jogador, uma coluna por estratégia do outro e, em cada célula, os payoffs dos dois, o do jogador da linha primeiro. A do duopólio, em milhares de dólares de lucro por dia, a partir dos preços da última página:</p>
      ${gameTable}
      <p>Para resolvê-la, tome um jogador de cada vez e mantenha fixa a escolha do outro. Se B se conluia, A ganha ${P[0][0][0]} conluiando ou ${P[1][0][0]} trapaceando: trapaceie. Se B trapaceia, A ganha ${P[0][1][0]} ou ${P[1][1][0]}: trapaceie de novo. Trapacear é melhor para A <i>faça B o que fizer</i>: uma <b>estratégia dominante</b>. O jogo é simétrico, então trapacear também é a estratégia dominante de B. A figura marca cada melhor resposta com uma ficha: vermelha para A, azul para B.</p>
      <p>Um <b>equilíbrio de Nash</b> é um conjunto de escolhas em que nenhum jogador consegue aumentar seu payoff mudando sozinho a própria escolha, dadas as dos outros. Encontre-o marcando todas as melhores respostas: uma célula em que os payoffs dos dois jogadores estão marcados é um equilíbrio de Nash. Aqui é (trapacear, trapacear), ${pay(1, 1)}. Quando os dois jogadores têm uma estratégia dominante, jogá-las é o equilíbrio de Nash; mas um jogo pode ter um equilíbrio de Nash mesmo quando um jogador não tem estratégia dominante.</p>
      <p>A prova AP usa apenas jogos de dois jogadores com duas estratégias cada, escolhidas ao mesmo tempo.</p>`,
    cam: { target: [ST.game + 0.3, 0.1, 0], az: -3, el: 4, dist: 30 }, lit: 'gbest', look: {}, scene: 'game',
    fig: "Uma matriz de payoffs",
  },
  {
    kicker: '4.5', title: "O dilema do prisioneiro", sub: "por que os cartéis se desfazem",
    body: `
      <p class="lede">Em um <b>dilema do prisioneiro</b>, a estratégia dominante de cada jogador leva a um resultado pior para os dois do que se tivessem cooperado.</p>
      <p>O nome vem de dois suspeitos interrogados separadamente. A cada um é oferecida uma pena mais leve por confessar; o que quer que o outro faça, confessar é melhor; então os dois confessam, e os dois cumprem penas maiores do que se ambos tivessem ficado calados.</p>
      <p>O duopólio é o mesmo jogo. Se os dois se conluiam, cada um ganha ${P[0][0][0]}. Mas trapacear é dominante, então os dois trapaceiam e cada um ganha ${P[1][1][0]}. Cada jogador faz o melhor que pode dado o outro, e os dois acabam pior: o equilíbrio de Nash (erguido na figura) não é o resultado cooperativo.</p>
      <p>Por que não podem simplesmente combinar? Porque em (conluiar, conluiar) cada um tem um incentivo para quebrar o acordo: trapacear sozinho rende ${P[1][0][0]}, mais que ${P[0][0][0]}. Uma promessa de conluio não é crível quando quebrá-la compensa, e um acordo de cartel não pode ser exigido na justiça. É por isso que os oligopolistas têm dificuldade em alcançar o resultado de monopólio, e por que os preços no oligopólio costumam ficar abaixo do preço de monopólio, embora acima do competitivo.</p>
      <p>A mesma lógica aparece fora dos mercados: uma guerra de publicidade em que as duas firmas fazem propaganda e nenhuma ganha clientes, uma corrida armamentista ou a pesca excessiva em um lago compartilhado.</p>`,
    cam: { target: [ST.game + 0.3, 0.1, 0], az: 6, el: 6, dist: 29 }, lit: 'gnash', look: { nash: 1 }, scene: 'game',
    fig: "Os dois trapaceiam, os dois perdem",
  },
  {
    kicker: '4.5', title: "Mudando os incentivos", sub: "que tamanho de payoff é preciso para mudar uma estratégia dominante",
    body: `
      <p class="lede">Uma estratégia dominante muda quando os payoffs mudam o bastante. O incentivo necessário é o tamanho da diferença que ele precisa fechar, em <i>toda</i> coluna.</p>
      <p>Suponha que as firmas do duopólio pudessem multar qualquer membro pego trapaceando (ou que o trapaceiro espere ser punido depois). Uma multa <i>x</i> reduz em <i>x</i> os payoffs de cada firma por trapacear e deixa o conluio intocado. Para A:</p>
      <ul>
        <li>Se B se conluia, trapacear supera conluiar em ${P[1][0][0]} − ${P[0][0][0]} = ${N0}. Conluiar é a melhor resposta de A quando <i>x</i> &gt; ${N0}.</li>
        <li>Se B trapaceia, trapacear supera conluiar em ${P[1][1][0]} − ${P[0][1][0]} = ${N1}. Conluiar é melhor quando <i>x</i> &gt; ${N1}.</li>
      </ul>
      <p>Para que conluiar seja a estratégia <b>dominante</b> de A, ela precisa vencer nas duas colunas: a multa deve exceder a maior diferença, $${g(M.FINE.need)} mil. A figura eleva a multa a $${M.FINE.max} mil e a traz de volta. Entre ${N1} e ${N0}, nenhuma das firmas tem estratégia dominante (cada uma se dá melhor fazendo o oposto da outra), e há dois equilíbrios de Nash. Acima de ${N0}, conluiar é dominante para as duas, e (conluiar, conluiar) passa a ser o único equilíbrio de Nash.</p>
      <p>Na prova, ‘qual é a multa (ou bônus) mínima que mudaria a estratégia dominante’ é este cálculo: ache a diferença que o incentivo precisa fechar para cada escolha do outro jogador e tome a maior. Um bônus por conluiar funciona do mesmo jeito, somado aos payoffs de conluiar.</p>`,
    cam: { target: [ST.change + 0.4, 0, 0], az: -3, el: 4, dist: 32 }, lit: 'fine', look: {}, scene: 'change',
    fig: "Uma multa para a trapaça",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const wel = s => M.welAt(M.clk(s, 'welfare'));
const mono = s => M.monoAt(M.clk(s, 'mono')).q;
const nat = s => M.natAt(M.clk(s, 'natural'));
const comp = s => M.mcAt(M.clk(s, 'mcomp'));
const fine = s => M.fineAt(M.clk(s, 'change'));
const gfacts = () => [[`A se conluia, B se conluia`, pay(0, 0)], ["A se conluia, B trapaceia", pay(0, 1)], ["A trapaceia, B se conluia", pay(1, 0)], ["A trapaceia, B trapaceia", pay(1, 1)]];
export const PLATES = {
  wcurves: { text: `O mercado do remédio. Demanda P = ${M.D.a} − Q; a receita marginal cai duas vezes mais rápido; custo marginal MC = ${M.COST.c} + Q.`, facts: () => [['competitive', `${M.QC} at ${usd(M.PC)}`], ['monopoly', `${M.QM} at ${usd(M.PM)}`]] },
  cs: { text: "Excedente do consumidor: o que os compradores pagariam por cada dose, menos o preço que pagam. Encolhe à medida que o preço sobe.", facts: s => { const w = wel(s); return [['price', usd(w.P)], ["excedente do consumidor", k(w.Q * (M.D.a - w.P) / 2)]]; } },
  ps: { text: "Excedente do produtor: o preço, menos o custo marginal de cada dose. Um monopólio toma aqui parte do excedente do consumidor.", facts: s => { const w = wel(s); return [["excedente do produtor", k((w.P - M.COST.c) * w.Q - M.COST.k * w.Q * w.Q / 2)]]; } },
  dwl: { text: "Perda de peso morto: doses que os compradores valorizam acima do custo marginal e que o monopólio não produz. Excedente que ninguém recebe.", facts: () => [["na produção do monopólio", k(M.DWL)], ["unidades não produzidas", `${M.QC - M.QM} thousand`]] },
  wpoint: { text: "O resultado de mercado: competitivo onde P = MC (cinza), o do monopólio onde MR = MC com o preço na demanda (vermelho).", facts: s => { const w = wel(s); return [['Q', g(w.Q)], ['P', usd(w.P)], ['MC', usd(M.mc(w.Q))]]; } },
  markets: { text: "As quatro estruturas de mercado, de muitas firmas tomadoras de preço a uma só.", facts: () => M.KINDS.map(K => [K.name, K.firms]) },
  firms: { text: "As firmas em cada mercado: muitas pequenas idênticas, muitas com suas próprias variedades, algumas grandes, uma.", facts: () => M.KINDS.map(K => [K.name, K.firms]) },
  barriers: { text: "Barreiras à entrada: custos fixos ou de instalação altos, barreiras legais (patentes, licenças), controle exclusivo de um recurso essencial. Elas deixam o lucro durar.", facts: () => M.KINDS.map(K => [K.name, K.barrier]) },
  entrant: { text: "Um possível entrante, atraído pelo lucro. Onde entra, a entrada reduz o lucro a zero no longo prazo.", facts: s => { const K = M.KINDS[M.specAt(M.clk(s, 'spectrum')).k]; return [['trying', K.name], ["entra", K.enters ? 'yes' : 'no']]; } },
  mrcurves: { text: `Demanda P = ${M.D.a} − Q e receita marginal MR = ${M.D.a} − 2Q: o mesmo intercepto, o dobro da inclinação.`, facts: () => [["MR = 0 em", `Q = ${M.QU}`], ["a demanda encontra o eixo Q em", `${M.D.a / M.D.b}`]] },
  revenue: { text: "Receita total das unidades já vendidas: preço × quantidade.", facts: s => { const q = Math.floor(M.mrAt(M.clk(s, 'mr')).Q + 1e-6); return [['Q', q], ['TR', k(M.tr(q))]]; } },
  gain: { text: "Ganho ao vender mais uma unidade: seu preço.", facts: s => { const q = Math.floor(M.mrAt(M.clk(s, 'mr')).Q + 1e-6); return [["a nova unidade é vendida por", usd(M.step(q).gain)]]; } },
  loss: { text: "Perda ao vender mais uma unidade: a redução de preço, em toda unidade já vendida.", facts: s => { const q = Math.floor(M.mrAt(M.clk(s, 'mr')).Q + 1e-6); return [["unidades já vendidas", q], ['lost', usd(M.step(q).loss)]]; } },
  mrdot: { text: "Receita marginal: ganho menos perda. Traçada na metade da unidade, ela fica sobre a linha de MR.", facts: s => { const q = Math.floor(M.mrAt(M.clk(s, 'mr')).Q + 1e-6), st = M.step(q); return [['MR', `${st.gain} − ${st.loss} = ${st.mr}`]]; } },
  dmr: { text: "A demanda do monopólio, a do mercado inteiro, e sua receita marginal, abaixo dela.", facts: () => [['demand', `P = ${M.D.a} − Q`], ['MR', `${M.D.a} − 2Q`]] },
  costs: { text: `O custo marginal MC = ${M.COST.c} + Q cruza o custo total médio em seu mínimo. Custo fixo de $${M.COST.F} mil por mês.`, facts: () => [[`ATC em Q = ${M.QM}`, usd(M.ATCM)], [`MC em Q = ${M.QM}`, usd(M.MCM)]] },
  tryq: { text: "Testando uma produção. MR acima de MC: mais uma unidade acrescenta lucro. Abaixo: uma a menos acrescenta. A diferença vermelha se fecha em MR = MC.", facts: s => { const q = mono(s); return [['Q', g(q)], ['MR', usd(M.mr(q))], ['MC', usd(M.mc(q))]]; } },
  mpoint: { text: "A escolha do monopólio: a quantidade em que MR = MC e o preço na curva de demanda logo acima dela.", facts: () => [['Q', `${M.QM} thousand`], ['P', usd(M.PM)], ['MC', usd(M.MCM)]] },
  profit: { text: "Lucro: (P − ATC) × Q. As barreiras à entrada o deixam durar no longo prazo.", facts: () => [["P − ATC", usd(M.PM - M.ATCM)], ["× Q", M.QM], ['profit', k(M.PROFIT)]] },
  edemand: { text: "A demanda é elástica acima do ponto médio (vermelho), de elasticidade unitária nele e inelástica abaixo. A MR só é positiva na faixa elástica.", facts: s => { const Q = M.elAt(M.clk(s, 'elastic')); return [['Q', g(Q)], ['|Ed|', M.elast(Q).toFixed(2)], ['MR', usd(M.mr(Q))]]; } },
  trcurve: { text: "Receita total P × Q. Sobe enquanto a demanda é elástica e cai quando ela é inelástica.", facts: () => [['highest', `${k(M.TRMAX)} em Q = ${M.QU}`]] },
  ewalk: { text: "Um ponto descendo pela demanda e a receita total a esse preço.", facts: s => { const Q = M.elAt(M.clk(s, 'elastic')); return [['P', usd(M.pd(Q))], ['TR', k(M.tr(Q))]]; } },
  emono: { text: "Onde o monopólio vende: na faixa elástica, pois ali MR = MC > 0.", facts: () => [['Q', M.QM], ['|Ed|', g(M.elast(M.QM))]] },
  ncurves: { text: `O mercado de água: demanda P = ${M.NAT.a} − Q e sua receita marginal.`, facts: () => [["MR = MC em", `Q = ${g(NU.Q)}`]] },
  ncosts: { text: `ATC = ${M.NAT.F}/Q + ${M.NAT.c} cai ao longo de toda a demanda: economias de escala para uma firma em todo o mercado. O MC é constante em ${usd(M.NAT.c)}.`, facts: () => [["uma firma, Q = " + g(NF.Q), usd(NF.ATC)], ["duas firmas, " + g(NF.Q / 2) + ' each', usd(M.NTWO)]] },
  nreg: { text: "O preço cobrado: sem regulação (MR = MC), o retorno justo (P = ATC), o preço socialmente ótimo (P = MC).", facts: s => { const n = nat(s); return [['now', M.NSTOPS[n.k].name], ['Q', g(n.Q)], ['P', usd(n.P)]]; } },
  npl: { text: "Lucro ou prejuízo, (P − ATC) × Q. Em P = MC a empresa perde dinheiro e precisa de subsídio para continuar.", facts: () => M.NSTOPS.map(s => [s.name, k(s.profit).replace('$-', '−$')]) },
  pcurves: { text: "O mercado do remédio: demanda, custo marginal e (cinza) a MR que um monopólio de preço único enfrenta.", facts: () => [["preço único", `${M.QM} at ${usd(M.PM)}`]] },
  oneprice: { text: `Um preço para todos: os compradores ficam com o excedente do consumidor (azul); as doses além de ${M.QM} mil são uma perda de peso morto (cinza).`, facts: () => [["excedente do consumidor", k(M.CS_M)], ["perda de peso morto", k(M.DWL)]] },
  stairs: { text: "Um preço para cada bloco de compradores, o máximo que pagarão. Cada degrau é receita que a firma toma.", facts: s => { const n = M.pdAt(M.clk(s, 'pd')).n; return [["unidades precificadas", `${g(n)} thousand`]]; } },
  pdend: { text: "A discriminação perfeita de preços termina onde a demanda encontra o MC: a quantidade competitiva, sem excedente do consumidor, sem perda de peso morto.", facts: () => [['Q', `${M.QC} thousand`], ["último preço", usd(M.PC)], ['profit', k(M.PROFIT_PD)]] },
  ccosts: { text: `Os custos da cafeteria: MC = ${M.MC4.c} + ${g(2 * M.MC4.k)}Q e ATC, mais baixo em Q = ${g(M.QMIN)}.`, facts: () => [["ATC mínimo", usd(M.ATCMIN)], ["em Q", g(M.QMIN)]] },
  cdemand: { text: "A demanda própria da cafeteria. A entrada a desloca para a esquerda; a saída, para a direita; ela se acomoda tocando o ATC.", facts: s => [['demand', `P = ${g(comp(s).A)} − Q`]] },
  cpoint: { text: "A produção da cafeteria (MR = MC) e seu preço (na sua demanda).", facts: s => { const f = comp(s); return [['Q', g(f.Q)], ['P', usd(f.P)], ['ATC', usd(f.ATC)]]; } },
  cprofit: { text: "Lucro (azul) ou prejuízo (vermelho): (P − ATC) × Q. Qualquer um dos dois põe a entrada ou a saída em movimento.", facts: s => { const f = comp(s); return [['profit', `$${g(f.profit)} centenas por dia`]]; } },
  excess: { text: "Capacidade ociosa: a produção de longo prazo, aquém da produção onde o ATC é mais baixo.", facts: () => [["Q de longo prazo", g(M.LR.Q)], ["Q de ATC mínimo", g(M.QMIN)], ["capacidade ociosa", g(M.QMIN - M.LR.Q)]] },
  ocurves: { text: `Demanda de mercado pelo petróleo do duopólio, P = ${M.OL.a} − Q, com MC = ATC = ${usd(M.OL.c)}. MR cinza: a do cartel, agindo como um só monopólio.`, facts: () => [['cartel', `${M.CARTEL.Q} at ${usd(M.CARTEL.P)}`], ['competitive', `${M.COMP.Q} at ${usd(M.COMP.P)}`]] },
  orange: { text: "Onde caem os resultados do oligopólio: preço acima do nível competitivo, muitas vezes abaixo do nível de monopólio.", facts: () => [["preço de monopólio (cartel)", usd(M.CARTEL.P)], ["preço competitivo", usd(M.COMP.P)]] },
  opoint: { text: "O preço, definido pela produção combinada das duas firmas.", facts: s => OS.map(o => [o.name, `${o.Q} at ${usd(o.P)}`]) },
  oshares: { text: `A produção de cada firma: ${M.OL.collude} se cumpre o acordo, ${M.OL.cheat} se trapaceia (vermelho).`, facts: s => { const o = OS[M.olAt(M.clk(s, 'olig')).k]; return [['A', o.a ? 'cheats' : 'colludes'], ['B', o.b ? 'cheats' : 'colludes']]; } },
  gcells: { text: "A matriz de payoffs: lucro em $ mil por dia para cada par de escolhas, o da Firma A primeiro.", facts: gfacts },
  gnash: { text: "O equilíbrio de Nash: as duas trapaceiam. Nenhuma ganha mudando sozinha, mas as duas ficariam melhor se se conluiassem.", facts: () => [["cada uma ganha", k(P[1][1][0])], ["conluiar renderia", k(P[0][0][0])]] },
  gbest: { text: "Melhores respostas: vermelho, a melhor escolha de A para cada uma de B; azul, a de B para cada uma de A. Trapacear vence sempre: uma estratégia dominante.", facts: () => [["estratégia dominante de A", M.ACTS[M.bestA(0)]], ["estratégia dominante de B", M.ACTS[M.bestB(0)]]] },
  gfocus: { text: "A escolha da outra firma, mantida fixa enquanto uma firma compara seus dois payoffs.", facts: () => [] },
  ccells: { text: "A mesma matriz, menos uma multa sobre os payoffs de cada firma por trapacear.", facts: s => { const x = fine(s); return [0, 1].flatMap(a => [0, 1].map(b => [`A ${M.ACTS[a]}, B ${M.ACTS[b]}`, M.payoff(a, b, x).map(v => g(v)).join(', ')])); } },
  cnash: { text: "A célula erguida é um equilíbrio de Nash para a multa mostrada.", facts: s => [['equilibria', M.nash(fine(s)).map(([a, b]) => `(${M.ACTS[a]}, ${M.ACTS[b]})`).join(', ')]] },
  cbest: { text: "A melhor resposta de cada firma a cada escolha da outra, com a multa.", facts: s => { const x = fine(s); return [["A se B se conluia", M.ACTS[M.bestA(0, x)]], ["A se B trapaceia", M.ACTS[M.bestA(1, x)]]]; } },
  fine: { text: `A multa sobre quem trapaceia. Acima de $${N1} mil, conluiar é a melhor resposta quando a outra trapaceia; acima de $${N0} mil, é melhor de qualquer modo: dominante.`, facts: s => [['fine', k(fine(s))], ['needed', `mais de ${k(M.FINE.need)}`]] },
};
