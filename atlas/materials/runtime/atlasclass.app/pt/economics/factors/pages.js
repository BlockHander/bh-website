// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const g = x => +x.toFixed(2);                         // a number as short as it can be: 0.35, 4, 4.77
const usd = v => `$${g(v)}`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const W = M.WAGE, P = M.PRICE, H = M.HIRE, E0 = M.E0, SE = M.SHIFT_END, MO = M.MONO, CO = M.COMP, B = M.BEST;
const Ls = M.TP.map((_, L) => L);
// the hiring table: every page reads it
const hireTable = tbl(['workers', "produto total", 'MP', "receita total", 'MRP'], Ls.map(L => [L, M.TP[L], L ? M.MP[L - 1] : '–', `$${M.TR[L]}`, L ? `$${M.MRP[L - 1]}` : '–']));
const mrTable = tbl(['workers', 'MP', "MR dessas caixas", "MRP = MP × MR", "MP × P"], M.MP.map((m, i) => [i + 1, m, usd(M.MR[i]), `$${M.MRP_MR[i]}`, `$${M.MRP[i]}`]));
const costTable = tbl(['workers', "MP<sub>L</sub>", "MP<sub>L</sub>/<i>W</i>", '', 'machines', "MP<sub>K</sub>", "MP<sub>K</sub>/<i>r</i>"],
  M.MP.map((m, i) => [i + 1, m, g(M.perL[i]), '', i < M.MPK.length ? i + 1 : '', i < M.MPK.length ? M.MPK[i] : '', i < M.MPK.length ? g(M.perK[i]) : '']));
const profitTable = tbl(['workers', "MRP<sub>L</sub>", "MRP<sub>L</sub>/<i>W</i>", '', 'machines', "MRP<sub>K</sub>", "MRP<sub>K</sub>/<i>r</i>"],
  M.MP.map((m, i) => [i + 1, `$${M.MRP[i]}`, g(M.revL[i]), '', i < M.MPK.length ? i + 1 : '', i < M.MPK.length ? `$${M.MRPK[i]}` : '', i < M.MPK.length ? g(M.revK[i]) : '']));
const monoTable = tbl(['workers', "salário (oferta)", "custo total", 'MRC', 'MRP'], M.MRC.map((c, i) => [i + 1, `$${M.sW(i + 1)}`, `$${M.TC[i + 1]}`, `$${c}`, `$${M.MRP[i]}`]));
const F1 = M.FLOOR_END[1], F2 = M.FLOOR_END[2];

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Mercados de fatores", sub: "salários e a demanda por trabalho",
    body: `
      <p class="lede">As firmas vendem bens, mas também compram: trabalhadores, máquinas, terra. Essas compras acontecem nos <b>mercados de fatores</b>, e seus preços são salários, juros e aluguel.</p>
      <p>A figura é um mercado hipotético de colhedores de morango e uma das ${M.FIRMS} fazendas que contratam nele. À esquerda, a demanda e a oferta de trabalho definem o salário, ${usd(E0.W)} por dia. À direita, a fazenda toma esse salário como dado: para ela, o trabalho é ofertado a ${usd(E0.W)}, quantos trabalhadores ela quiser. Ela contrata até que o próximo trabalhador traga menos que o salário: ${H} trabalhadores. Quando mais pessoas querem trabalho agrícola, a oferta de mercado se desloca para a direita, o salário cai e a fazenda contrata mais.</p>
      <p>Esse par de gráficos é o capítulo. Um trabalhador vale seu <b>produto da receita marginal</b>: a produção extra que ele gera, multiplicada pelo preço de venda. Uma firma contrata até que isso seja igual ao que o trabalhador custa, o <b>custo marginal do recurso</b>. Em um mercado de trabalho competitivo, esse custo é o salário; quando uma só firma é a única empregadora, um <b>monopsônio</b>, ele é maior que o salário, e a firma contrata menos trabalhadores e paga menos a eles.</p>
      <p>Esta é a Unidade 5 de AP Microeconomics, 10–13% da seção de múltipla escolha. Ela se apoia nas curvas de custo e no raciocínio marginal da Unidade 3, com uma mudança: agora a firma é a compradora.</p>`,
    cam: { target: [ST.side, 0.2, 0], az: -8, el: 6, dist: 42 }, lit: 'firmwage', look: {}, scene: 'side',
    fig: "O mercado define o salário; a fazenda o aceita",
  },
  {
    kicker: '5.1', title: "Mercados de fatores", sub: "demanda derivada, e quem paga a quem",
    body: `
      <p class="lede">Em um mercado de fatores, os papéis do mercado de produtos se invertem: as <b>famílias vendem</b> os fatores de produção e as <b>firmas compram</b>.</p>
      <p>Cada fator ganha seu próprio preço: o <b>trabalho</b> recebe <b>salários</b>, o <b>capital</b> recebe <b>juros</b> e a <b>terra</b> recebe <b>aluguel</b>. Esses preços são sinais. Um salário alto para enfermeiros diz aos estudantes que se formem em enfermagem; um aluguel alto diz aos proprietários que destinem a terra a esse uso.</p>
      <p>Uma firma quer um trabalhador não por ele mesmo, mas pelo que ele produz. Sua demanda por trabalho é uma <b>demanda derivada</b>: derivada da demanda por seu produto. Ninguém quer colhedores de morango a menos que queira morangos. A decisão de contratar de uma firma depende de três coisas: quão produtivo é o trabalhador, o preço do que ele produz e quanto ele custa.</p>
      <p>Como em qualquer mercado, ceteris paribus:</p>
      <ul>
        <li>a quantidade de trabalho <b>demandada</b> cai quando o salário sobe: cada trabalhador agora precisa render mais à firma para valer a contratação;</li>
        <li>a quantidade de trabalho <b>ofertada</b> sobe com o salário: um salário maior atrai pessoas de outros empregos e do lazer.</li>
      </ul>
      <p>A figura mantém o salário fora de seu equilíbrio, ${usd(E0.W)}. Acima dele, mais pessoas querem trabalho do que as fazendas querem contratar: um excedente de trabalho, que é desemprego. Abaixo dele, faltam trabalhadores às fazendas. Nos dois casos, a diferença empurra o salário de volta.</p>`,
    cam: { target: [ST.labor + 0.4, 0.2, 0], az: -3, el: 3, dist: 28 }, lit: 'lgap', look: {}, scene: 'labor',
    fig: "Trabalho demandado e ofertado",
  },
  {
    kicker: '5.1', title: "Produto total e marginal", sub: "o que cada trabalhador acrescenta",
    body: `
      <p class="lede">O <b>produto marginal do trabalho</b> (MP) é a variação do produto total ao contratar mais um trabalhador, com todos os outros insumos fixos.</p>
      <p>A fazenda tem um campo fixo e equipamento fixo. Sua tabela de contratação:</p>
      ${hireTable}
      <p>O primeiro trabalhador colhe ${M.MP[0]} caixas por dia. O segundo acrescenta ${M.MP[1]}: o produto total vai de ${M.TP[1]} a ${M.TP[2]}. Cada trabalhador seguinte acrescenta menos, ${M.MP.join(', ')}. São os <b>retornos marginais decrescentes</b> (Unidade 3): com o campo fixo, cada novo colhedor tem menos espaço e menos plantas para trabalhar.</p>
      <p>A figura percorre o produto total um trabalhador por vez. Azul: mais um trabalhador. Vermelho: as caixas que esse trabalhador acrescenta, cada degrau mais curto que o anterior. À direita, esses degraus aparecem como barras: o produto marginal cai, e essa queda é o que fará a demanda por trabalho ter inclinação negativa.</p>
      <p>As duas últimas colunas põem preços nisso, assunto da próxima página.</p>`,
    cam: { target: [ST.tp, 0.3, 0], az: -4, el: 3, dist: 42 }, lit: 'tpsteps', look: {}, scene: 'tp',
    fig: "Cada trabalhador acrescenta menos",
  },
  {
    kicker: '5.1', title: "Produto da receita marginal", sub: "MRP = MP × P",
    body: `
      <p class="lede">O <b>produto da receita marginal</b> (MRP) de um trabalhador é a variação da receita total ao contratá-lo: MRP = ΔTR ÷ ΔL. Ele é igual ao seu produto marginal vezes a receita marginal, MRP = MP × MR.</p>
      <p>A fazenda vende em um mercado perfeitamente competitivo, a ${usd(P)} a caixa, não importa quantas venda, então sua receita marginal é o preço, e MRP = MP × P. (Isso também é chamado de <b>valor do produto marginal</b>, VMP<sub>L</sub> = MP<sub>L</sub> × P.)</p>
      <p>O segundo trabalhador acrescenta ${M.MP[1]} caixas: ${M.MP[1]} × ${usd(P)} = ${usd(M.MRP[1])}. Pela tabela, a receita total sobe de ${usd(M.TR[1])} a ${usd(M.TR[2])}: os mesmos ${usd(M.MRP[1])}. O MRP de cada trabalhador: ${M.MRP.map(v => usd(v)).join(', ')}.</p>
      <p>A figura transforma as barras azuis de produto marginal (caixas) em barras vermelhas de MRP (dólares) multiplicando pelo preço. Mesmo formato, novas unidades: o MRP cai porque o MP cai.</p>
      <p>A curva de MRP é a <b>curva de demanda por trabalho</b> da firma: diz quanto cada trabalhador vale para a firma, e portanto quantos ela contratará a cada salário. Um preço maior para os morangos, ou trabalhadores mais produtivos, eleva todas as barras.</p>`,
    cam: { target: [ST.mrp, 0.3, 0], az: -4, el: 3, dist: 42 }, lit: 'mrpb', look: { mr: 0 }, scene: 'mrp',
    fig: "MP vezes o preço",
  },
  {
    kicker: '5.1', title: "Custo marginal do recurso", sub: "quanto custa mais um trabalhador",
    body: `
      <p class="lede">O <b>custo marginal do recurso</b> (MRC, também chamado de custo marginal do fator, MFC) é a variação do custo total ao contratar mais uma unidade de um fator: MRC = ΔTC ÷ ΔL.</p>
      <p>A fazenda é uma das ${M.FIRMS} que contratam colhedores. É pequena demais para mover o salário: pode contratar um trabalhador ou sete a ${usd(W)} por dia. Então cada trabalhador acrescenta exatamente ${usd(W)} aos seus custos: MRC = <i>W</i>.</p>
      <p>Compare-os, um trabalhador por vez. A figura aponta para cada trabalhador em sequência:</p>
      <ul>
        <li>trabalhador 1: MRP ${usd(M.MRP[0])}, MRC ${usd(W)}. Ele acrescenta ${usd(M.MRP[0] - W)} ao lucro: contrate;</li>
        <li>trabalhador ${H}: MRP ${usd(M.MRP[H - 1])} = MRC. Contratá-lo não muda o lucro; por convenção a firma o contrata, o último trabalhador em que MRP ≥ MRC;</li>
        <li>trabalhador ${H + 1}: MRP ${usd(M.MRP[H])} &lt; ${usd(W)}. Ele faria a fazenda perder ${usd(W - M.MRP[H])}: pare.</li>
      </ul>
      <p>Cada barra contratada se divide em duas. Azul, até o salário: o que o trabalhador recebe. Vermelho, acima dele: o que ele acrescenta ao lucro além do seu salário, ${M.MRP.slice(0, H).map(v => usd(v - W)).join(' + ')} = ${usd(M.GAIN)} por dia no total.</p>`,
    cam: { target: [ST.hire + 0.6, 0.6, 0], az: -3, el: 3, dist: 29 }, lit: 'hcheck', look: { sweep: 0 }, scene: 'hire',
    fig: "MRP contra MRC, trabalhador por trabalhador",
  },
  {
    kicker: '5.2', title: "Deslocamentos da demanda por trabalho", sub: "preços do produto e produtividade",
    body: `
      <p class="lede">Uma mudança no salário move uma firma <b>ao longo</b> de sua curva de demanda por trabalho. Uma mudança em qualquer coisa que altere o MRP a cada salário a <b>desloca</b>.</p>
      <p>MRP = MP × P, então a demanda por trabalho se desloca quando qualquer das duas partes muda:</p>
      <ul>
        <li><b>O preço do produto.</b> A demanda por trabalho é derivada da demanda pelo produto. Se os morangos são vendidos por mais, o MRP de cada colhedor sobe: a demanda por colhedores se desloca para a direita. Se são vendidos por menos, desloca-se para a esquerda.</li>
        <li><b>Produtividade.</b> Ferramentas melhores, mais capital para trabalhar, mais treinamento: cada trabalhador produz mais, então MP e MRP sobem e a demanda se desloca para a direita.</li>
        <li><b>Os preços de outros insumos.</b> Se uma máquina que substitui colhedores fica mais barata, as fazendas usam mais máquinas e menos colhedores (um substituto). Se uma máquina com a qual os colhedores trabalham fica mais barata, as fazendas usam mais dos dois (um complemento).</li>
        <li><b>O número de firmas</b> que contratam no mercado.</li>
      </ul>
      <p>Na figura, a demanda desloca ${M.SH * 100} trabalhadores a cada salário. Para a direita: o salário sobe para ${usd(SE.dUp.W)} e o emprego para ${SE.dUp.L * 100}. Para a esquerda: o salário cai para ${usd(SE.dDown.W)} e o emprego para ${SE.dDown.L * 100}. Quando a demanda se desloca, o salário e o emprego se movem no <b>mesmo</b> sentido.</p>`,
    cam: { target: [ST.ld + 0.4, 0.2, 0], az: -3, el: 3, dist: 28 }, lit: 'ld1', look: {}, scene: 'ld',
    fig: "A demanda por trabalho se desloca",
  },
  {
    kicker: '5.2', title: "Deslocamentos da oferta de trabalho", sub: "quem quer este trabalho",
    body: `
      <p class="lede">A oferta de trabalho <b>se desloca</b> quando muda o número de pessoas dispostas a fazer um trabalho a cada salário. Seus determinantes:</p>
      <ul>
        <li><b>Imigração</b> e o tamanho da população em idade ativa; sua <b>distribuição etária</b> (uma onda de aposentadorias desloca a oferta para a esquerda).</li>
        <li><b>Educação e treinamento</b>: mais enfermeiros formados desloca a oferta de enfermeiros para a direita.</li>
        <li><b>Condições de trabalho</b>: um emprego mais seguro ou mais agradável atrai mais pessoas ao mesmo salário.</li>
        <li><b>Opções alternativas</b>: se sobem os salários em outros empregos que os trabalhadores poderiam fazer, a oferta para este se desloca para a esquerda.</li>
        <li><b>Preferências por lazer</b> e <b>expectativas culturais</b> sobre quem trabalha e em quê.</li>
      </ul>
      <p>Na figura, a oferta desloca ${M.SH * 100} trabalhadores a cada salário. Para a direita, como quando mais pessoas querem trabalho agrícola: o salário cai para ${usd(SE.sUp.W)} e o emprego sobe para ${SE.sUp.L * 100}. Para a esquerda: o salário sobe para ${usd(SE.sDown.W)} e o emprego cai para ${SE.sDown.L * 100}. Quando a oferta se desloca, o salário e o emprego se movem em sentidos <b>opostos</b>.</p>
      <p>Uma mudança no próprio salário não faz nenhuma das duas coisas: é um movimento ao longo da oferta, uma mudança na quantidade de trabalho ofertada.</p>`,
    cam: { target: [ST.ls + 0.4, 0.2, 0], az: -3, el: 3, dist: 28 }, lit: 'ls1', look: {}, scene: 'ls',
    fig: "A oferta de trabalho se desloca",
  },
  {
    kicker: '5.3', title: "Um mercado de trabalho perfeitamente competitivo", sub: "o mercado define o salário; a firma o aceita",
    body: `
      <p class="lede">Em um <b>mercado de trabalho perfeitamente competitivo</b>, muitas firmas contratam o mesmo tipo de trabalhador e muitos trabalhadores o oferecem. Nenhuma firma sozinha consegue mover o salário: cada uma é <b>tomadora de salário</b>.</p>
      <p>A prova AP o desenha como dois gráficos lado a lado. À esquerda, o mercado: demanda <i>D</i><sub>L</sub> decrescente, oferta <i>S</i><sub>L</sub> crescente, se cruzando no salário <i>W</i>* = ${usd(E0.W)} e ${E0.L * 100} trabalhadores. À direita, uma firma: a esse salário ela pode contratar quantos quiser, então a oferta de trabalho para a firma é <b>horizontal</b> em <i>W</i>*, e também é o MRC da firma. O rótulo é <i>S</i> = MRC = <i>W</i>.</p>
      <p>A firma contrata onde sua demanda, o MRP, encontra essa linha: <b>MRP = MRC = <i>W</i></b>. São ${H} trabalhadores; as ${M.FIRMS} fazendas juntas contratam ${M.FIRMS * H}, a quantidade do mercado.</p>
      <p>Na figura, a oferta de mercado se desloca para a direita: o salário cai para ${usd(SE.sUp.W)}, a linha vermelha da fazenda cai com ele, e a fazenda contrata ${M.lOf(SE.sUp.W)}. Deslocada para a esquerda, o salário sobe para ${usd(SE.sDown.W)} e ela contrata ${M.lOf(SE.sDown.W)}. O mercado muda o salário; a firma muda quantos contrata.</p>
      <p>Uma firma pode tomar o salário em seu mercado de trabalho mesmo quando define seu preço no mercado do produto: um monopólio local ainda pode contratar caixas ao salário vigente.</p>`,
    cam: { target: [ST.side, 0.2, 0], az: -3, el: 3, dist: 42 }, lit: 'market', look: {}, scene: 'side',
    fig: "Mercado e firma lado a lado",
  },
  {
    kicker: '5.3', title: "Quantos contratar", sub: "O MRP é a demanda por trabalho da firma",
    body: `
      <p class="lede">Uma firma em um mercado de trabalho perfeitamente competitivo contrata trabalhadores enquanto o produto da receita marginal do trabalho for pelo menos igual ao salário de mercado, e para onde MRP = <i>W</i>.</p>
      <p>A figura varia o salário e deixa a fazenda escolher:</p>
      ${tbl(['wage', ...M.HIRE_STOPS.map(w => usd(w))], [["trabalhadores contratados", ...M.HIRE_STOPS.map(w => M.hires(w))]])}
      <p>A cada salário, a fazenda contrata descendo pelas barras de MRP até a última igual ou acima do salário. Assim, o número contratado a cada salário se lê na curva de MRP: <b>o MRP é a curva de demanda por trabalho da firma</b>, e tem inclinação negativa porque o produto marginal cai.</p>
      <p>Contratar um trabalhador a menos que isso dispensa um trabalhador cujo MRP excede o salário: lucro perdido. Contratar um a mais acrescenta um trabalhador cujo MRP está abaixo dele: lucro perdido de novo. A regra de maximização do lucro em um mercado de fatores é a mesma regra marginal de MR = MC em um mercado de produtos (Unidade 3), vista do lado do insumo.</p>
      <p>Numa prova: ache o último trabalhador cujo MRP é pelo menos o salário. Para um salário de ${usd(W)}, é o trabalhador ${H}, cujo MRP é ${usd(M.MRP[H - 1])}; o do trabalhador ${H + 1} é ${usd(M.MRP[H])}.</p>`,
    cam: { target: [ST.hire + 0.6, 0.6, 0], az: -4, el: 4, dist: 29 }, lit: 'hgain', look: { sweep: 1 }, scene: 'hire',
    fig: "O salário cai; a fazenda contrata mais",
  },
  {
    kicker: '5.3', title: "Quando a firma define seu preço", sub: "MRP = MP × MR",
    body: `
      <p class="lede">Se uma firma precisa baixar o preço para vender mais, sua receita marginal fica abaixo do preço, e seu MRP é MP × MR: menor, e caindo mais rápido, que MP × P.</p>
      <p>Suponha (hipoteticamente) que a fazenda fosse a única vendedora do seu tipo de fruta e precisasse baixar o preço para vender mais caixas. Seus trabalhadores colheriam o mesmo tanto, mas cada caixa a mais traria menos receita:</p>
      ${mrTable}
      <p>As barras vermelhas são MP × MR; os fantasmas cinza, MP × P de antes. Ao salário de mercado de ${usd(W)}, a fazenda agora contrata só ${M.HIRE_MR} trabalhadores (MRP ${usd(M.MRP_MR[M.HIRE_MR - 1])}) em vez de ${H}. O preço que ela recebe por tudo o que vende cai à medida que contrata mais, de ${usd(M.TR_MR[1] / M.TP[1])} a ${usd(M.TR_MR[M.HIRE_MR] / M.TP[M.HIRE_MR])} por caixa com ${M.HIRE_MR} trabalhadores.</p>
      <p>A regra não muda: contrate onde MRP = MRC. Só o MRP é calculado com MR. Essa firma continua tomadora de salário: é imperfeitamente competitiva no mercado do <b>produto</b> e perfeitamente competitiva no mercado de <b>trabalho</b>, e as duas são questões separadas.</p>`,
    cam: { target: [ST.mrp + 4.2, 0.3, 0], az: -3, el: 3, dist: 29 }, lit: 'mrb', look: { mr: 1 }, scene: 'mrp',
    fig: "MP vezes MR",
  },
  {
    kicker: '5.3', title: "A combinação de menor custo", sub: "MP<sub>L</sub>/<i>W</i> = MP<sub>K</sub>/<i>r</i>",
    body: `
      <p class="lede">Para produzir ao menor custo, uma firma usa os insumos de modo que o último dólar gasto em cada um traga o mesmo produto marginal: MP<sub>L</sub>/<i>W</i> = MP<sub>K</sub>/<i>r</i>.</p>
      <p>Agora a fazenda também pode alugar máquinas de colheita, a <i>r</i> = ${usd(M.RENT)} por dia. O produto marginal de cada insumo e seu produto marginal por dólar (como as tabelas AP os listam, cada um separadamente):</p>
      ${costTable}
      <p>Por que iguais? Suponha que MP<sub>L</sub>/<i>W</i> fosse ${g(M.perL[0])} e MP<sub>K</sub>/<i>r</i> ${g(M.perK[2])}. Um dólar movido das máquinas para os trabalhadores ganharia mais caixas do que perderia: mesma produção, custo menor. Só quando o último dólar de cada um compra a mesma produção não há mais nada a ganhar trocando.</p>
      <p>A figura baixa um nível pelos dois insumos e usa cada um até ele. A ${g(M.COST_STOPS[0])} caixas por dólar: ${M.useAt(M.perL, M.COST_STOPS[0])} trabalhadores e ${M.useAt(M.perK, M.COST_STOPS[0])} máquinas. A ${g(M.COST_STOPS[1])}: ${M.useAt(M.perL, M.COST_STOPS[1])} e ${M.useAt(M.perK, M.COST_STOPS[1])}. A ${g(M.COST_STOPS[2])}: ${M.useAt(M.perL, M.COST_STOPS[2])} e ${M.useAt(M.perK, M.COST_STOPS[2])}. Cada uma é a forma de menor custo de produzir aquela quantidade. Qual é a melhor depende do preço das caixas: a próxima página.</p>`,
    cam: { target: [ST.cost - 1, 0.5, 0], az: -4, el: 3, dist: 38 }, lit: 'costline', look: {}, scene: 'cost',
    fig: "O último dólar em cada insumo",
  },
  {
    kicker: '5.3', title: "A combinação que maximiza o lucro", sub: "MRP<sub>L</sub>/<i>W</i> = MRP<sub>K</sub>/<i>r</i> = 1",
    body: `
      <p class="lede">Para maximizar o lucro, uma firma usa cada insumo até que seu MRP seja igual ao seu preço: MRP<sub>L</sub> = <i>W</i> e MRP<sub>K</sub> = <i>r</i>. Dividindo, MRP<sub>L</sub>/<i>W</i> = MRP<sub>K</sub>/<i>r</i> = 1.</p>
      <p>Multiplique cada produto marginal pelo preço de uma caixa, ${usd(P)}:</p>
      ${profitTable}
      <p>Uma razão acima de 1 significa que o último dólar gasto naquele insumo trouxe de volta mais de um dólar: use mais. Abaixo de 1, menos. A fazenda para em 1 nos dois: <b>${B.L} trabalhadores</b> (MRP ${usd(M.MRP[B.L - 1])} = o salário) e <b>${B.K} máquinas</b> (MRP ${usd(M.MRPK[B.K - 1])} = o aluguel).</p>
      <p>Toda combinação que maximiza o lucro é de menor custo: com ${B.L} trabalhadores e ${B.K} máquinas, MP<sub>L</sub>/<i>W</i> = ${M.MP[B.L - 1]}/${W} = ${g(M.perL[B.L - 1])} e MP<sub>K</sub>/<i>r</i> = ${M.MPK[B.K - 1]}/${M.RENT} = ${g(M.perK[B.K - 1])}. Mas nem toda combinação de menor custo maximiza o lucro. Com ${M.useAt(M.perL, M.COST_STOPS[0])} trabalhadores e ${M.useAt(M.perK, M.COST_STOPS[0])} máquinas as razões são iguais, a ${g(M.PROFIT_STOPS[0])}: cada insumo ainda rende mais do que custa, então a fazenda deveria crescer.</p>`,
    cam: { target: [ST.profit - 1, 0.5, 0], az: -4, el: 3, dist: 38 }, lit: 'profitline', look: {}, scene: 'profit',
    fig: "Cada insumo a uma razão de 1",
  },
  {
    kicker: '5.4', title: "Monopsônio", sub: "um só comprador de trabalho",
    body: `
      <p class="lede">Um <b>monopsônio</b> é um mercado com um único comprador: aqui, o único empregador de uma cidade. Ele enfrenta toda a oferta de trabalho de inclinação positiva, então, para contratar mais um trabalhador, precisa elevar o salário, de todos.</p>
      <p>A oferta de trabalho da cidade, hipotética: para atrair <i>L</i> trabalhadores, o empregador precisa pagar ${usd(M.SUP.a)} + ${usd(M.SUP.b)} × <i>L</i> por dia, a todos eles.</p>
      ${monoTable}
      <p>O quarto trabalhador exige ${usd(M.sW(4))}, e os três que já estão lá também precisam subir de ${usd(M.sW(3))} para ${usd(M.sW(4))}. O custo total vai de ${usd(M.TC[3])} a ${usd(M.TC[4])}: o MRC do quarto trabalhador é ${usd(M.MRC[3])}, o salário dele mais 3 × ${usd(M.SUP.b)} em aumentos.</p>
      <p>A figura monta cada barra assim: azul, o salário do novo trabalhador tirado da curva de oferta; vermelho por cima, os aumentos de todos os outros. Os topos traçam a <b>curva de MRC</b>, que fica <b>acima</b> da curva de oferta e sobe duas vezes mais rápido. Para um monopsônio, o custo marginal do recurso de um trabalhador é maior que o salário dele.</p>
      <p>(Para o primeiro trabalhador eles são iguais: não há mais ninguém a quem dar aumento.)</p>`,
    cam: { target: [ST.mono + 0.4, 0.4, 0], az: -3, el: 3, dist: 28 }, lit: 'mraise', look: {}, scene: 'mono',
    fig: "O salário, mais o aumento de todos",
  },
  {
    kicker: '5.4', title: "Menos trabalhadores, salário menor", sub: "o resultado do monopsônio",
    body: `
      <p class="lede">Um monopsonista contrata onde <b>MRP = MRC</b> e depois paga o menor salário que atrai essa quantidade de trabalhadores, lido descendo até a <b>curva de oferta</b>.</p>
      <p>Da tabela da última página (o MRP é o da fazenda de antes):</p>
      <ul>
        <li>contrate enquanto MRP ≥ MRC: o trabalhador ${MO.L} tem MRP ${usd(M.MRP[MO.L - 1])} e MRC ${usd(MO.mrc)}; o trabalhador ${MO.L + 1}, MRP ${usd(M.MRP[MO.L])} mas MRC ${usd(M.MRC[MO.L])}. Então <i>Q</i><sub>m</sub> = ${MO.L};</li>
        <li>o salário: ${MO.L} trabalhadores vêm por ${usd(MO.W)}, então <i>W</i><sub>m</sub> = ${usd(MO.W)}, não ${usd(MO.mrc)}.</li>
      </ul>
      <p>Um mercado de trabalho competitivo diante da mesma oferta se fixaria onde o MRP encontra a oferta: ${CO.L} trabalhadores a ${usd(CO.W)}. O monopsônio contrata <b>menos trabalhadores</b> (${MO.L} contra ${CO.L}) a um <b>salário menor</b> (${usd(MO.W)} contra ${usd(CO.W)}). O ${MO.L}º trabalhador traz ${usd(M.MRP[MO.L - 1])} e recebe ${usd(MO.W)}.</p>
      <p>Desenhando: o MRP desce; a oferta sobe; o MRC começa com a oferta e sobe acima dela. Marque <i>Q</i><sub>m</sub> sob MRP = MRC e depois desça em linha reta até a oferta para achar <i>W</i><sub>m</sub>. O erro mais comum é ler o salário no MRC ou no MRP.</p>`,
    cam: { target: [ST.monoeq + 0.4, 0.4, 0], az: -3, el: 3, dist: 28 }, lit: 'qmono', look: {}, scene: 'monoeq',
    fig: "MRP = MRC, salário tirado da oferta",
  },
  {
    kicker: '5.4', title: "Um salário mínimo", sub: "em um monopsônio e em um mercado competitivo",
    body: `
      <p class="lede">Um salário mínimo acima do salário do monopsônio altera o MRC do monopsonista: até o número de pessoas dispostas a trabalhar pelo mínimo, cada trabalhador custa apenas o mínimo. Bem fixado, ele eleva o salário <b>e</b> o emprego.</p>
      <p>Com um mínimo de ${usd(M.FLOORS[1])}, o empregador pode contratar até ${F1.willing} trabalhadores sem aumentar o pagamento de ninguém: o MRC é plano em ${usd(M.FLOORS[1])} até lá. Ele contrata onde o MRP o encontra: <b>${F1.L} trabalhadores a ${usd(F1.W)}</b>, mais que os ${MO.L} a ${usd(MO.W)} sem o mínimo. Esse é o resultado competitivo.</p>
      <p>Fixado alto demais, o piso corta empregos. A ${usd(M.FLOORS[2])}, ${F2.willing} pessoas querem trabalhar, mas o MRP cai abaixo de ${usd(M.FLOORS[2])} depois do trabalhador ${F2.L}: ${F2.L} são contratadas e ${F2.willing - F2.L} ficam sem emprego. Não se contrata mais do que sem nenhum piso, embora recebam mais; um mínimo ainda mais alto significaria menos empregos do que o monopsônio dava. O emprego é máximo com o mínimo no salário em que o MRP encontra a oferta, ${usd(CO.W)}.</p>
      <p>Em um mercado de trabalho <b>perfeitamente competitivo</b> não existe essa faixa. Um salário mínimo vinculante, acima do equilíbrio (5.1), aumenta a quantidade de trabalho ofertada e reduz a quantidade demandada: menos empregos e um excedente de trabalho, o desemprego.</p>`,
    cam: { target: [ST.minw + 0.4, 0.4, 0], az: -3, el: 3, dist: 28 }, lit: 'ffloor', look: {}, scene: 'minw',
    fig: "Um piso para o salário",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const side = s => M.sideAt(M.U(s, 'side'));
const shiftFacts = (key, isD) => s => { const sh = M.shiftAt(M.U(s, key)), a = M.SH * sh.g * sh.sgn, e = isD ? M.mkt(a, 0) : M.mkt(0, a); return [['wage', usd(e.W)], ['employed', `${g(e.L * 100)}`], ["deslocada em", `${g(a * 100)} workers`]]; };
const hireW = (s, sweep) => sweep ? M.stepThrough(M.U(s, 'hire'), M.HIRE_STOPS).x : W;
const lv = (s, key, stops) => M.stepThrough(M.U(s, key), stops).x;
export const PLATES = {
  market: { text: "O mercado de colhedores de morango: a demanda é a soma das curvas de MRP das fazendas; a oferta são as pessoas dispostas a colher a cada salário. Onde se cruzam define o salário que toda fazenda paga.", facts: s => { const e = side(s); return [['wage', usd(e.W)], ['employed', `${g(e.L * 100)}`], ["oferta deslocada em", `${g(e.b * 100)} workers`]]; } },
  firmwage: { text: "O salário que a fazenda toma como dado: horizontal, porque a fazenda pode contratar quantos quiser ao salário de mercado. É a oferta de trabalho para a fazenda e seu custo marginal do recurso.", facts: s => [["S = MRC = W", usd(side(s).W)]] },
  firmmrp: { text: "A demanda da fazenda por trabalho: o produto da receita marginal de cada trabalhador, MP × P. Tem inclinação negativa porque o produto marginal cai.", facts: () => M.MRP.map((v, i) => [`worker ${i + 1}`, usd(v)]) },
  firmhire: { text: "A fazenda contrata onde MRP = MRC = W.", facts: s => [['wage', usd(side(s).W)], ["trabalhadores contratados", g(side(s).l)]] },
  lmkt: { text: "A demanda por trabalho tem inclinação negativa: um salário maior precisa ser recuperado pelo MRP de cada trabalhador. A oferta tem inclinação positiva: um salário maior atrai mais pessoas para o trabalho.", facts: () => [["salário de equilíbrio", usd(E0.W)], ['employed', `${E0.L * 100}`]] },
  lgap: { text: "Com o salário mantido acima do equilíbrio, mais pessoas querem trabalhar do que são contratadas: um excedente de trabalho (desemprego). Abaixo dele, faltam trabalhadores às firmas. A seta é a pressão sobre o salário.", facts: s => { const w = M.heldW(M.U(s, 'labor')); return [['wage', usd(w)], ["trabalho demandado", `${g(M.qD(w) * 100)}`], ["trabalho ofertado", `${g(M.qS(w) * 100)}`]]; } },
  lwage: { text: "O salário, mantido fora do equilíbrio, e onde ele encontra cada curva.", facts: s => [['wage', usd(M.heldW(M.U(s, 'labor')))]] },
  tpcurve: { text: "Produto total: caixas colhidas por dia para cada número de trabalhadores em um campo fixo. Sobe, cada vez mais devagar.", facts: () => M.TP.map((q, L) => [`${L} workers`, `${q} crates`]) },
  tpsteps: { text: "Entre cada par de pontos: mais um trabalhador (azul) e as caixas que esse trabalhador acrescenta (vermelho), seu produto marginal. Os degraus vermelhos encurtam: retornos marginais decrescentes.", facts: () => M.MP.map((m, i) => [`worker ${i + 1}`, `+${m} caixas`]) },
  tpwalker: { text: "A força de trabalho e a produção da fazenda, um trabalhador por vez.", facts: s => { const x = M.tpX(M.U(s, 'tp')); return [['workers', g(x)], ["caixas por dia", g(M.tpOf(x))]]; } },
  mpbars: { text: "O produto marginal de cada trabalhador, em caixas por dia: em queda.", facts: () => M.MP.map((m, i) => [`worker ${i + 1}`, `${m} crates`]) },
  mpb: { text: "Produto marginal: as caixas que cada trabalhador acrescenta.", facts: () => M.MP.map((m, i) => [`worker ${i + 1}`, `${m} crates`]) },
  mrpb: { text: `Produto da receita marginal: o produto marginal de cada trabalhador vezes o preço de uma caixa, $${P}. A variação da receita total ao contratá-lo.`, facts: () => M.MRP.map((v, i) => [`worker ${i + 1}`, `${M.MP[i]} × $${P} = ${usd(v)}`]) },
  mrpghost: { text: "MP × P, como quando a fazenda vendia a um preço que nunca cai.", facts: () => M.MRP.map((v, i) => [`worker ${i + 1}`, usd(v)]) },
  mrb: { text: "MRP quando a fazenda precisa baixar o preço para vender mais: MP × MR, abaixo de MP × P.", facts: () => M.MRP_MR.map((v, i) => [`worker ${i + 1}`, `${M.MP[i]} × ${usd(M.MR[i])} = ${usd(v)}`]) },
  mrwage: { text: "O salário de mercado: contrate enquanto o MRP for pelo menos este.", facts: () => [['wage', usd(W)], ["contratados, MP × P", `${H}`], ["contratados, MP × MR", `${M.HIRE_MR}`]] },
  hmrp: { text: "A curva de MRP: o máximo que a fazenda pagaria a cada trabalhador, portanto sua curva de demanda por trabalho.", facts: () => M.MRP.map((v, i) => [`worker ${i + 1}`, usd(v)]) },
  hgain: { text: "Para cada trabalhador contratado, a parte do seu MRP acima do salário: o que ele acrescenta ao lucro da fazenda.", facts: s => { const w = hireW(s, true), n = M.hires(w); return [['wage', usd(w)], ['hired', `${n}`], ["acrescentado além dos salários", usd(M.MRP.slice(0, n).reduce((a, v) => a + v - w, 0))]]; } },
  hpaid: { text: "Para cada trabalhador contratado, a parte do seu MRP paga a ele como salário.", facts: () => [["MRC = W", "o salário de mercado, para todo trabalhador"]] },
  hghost: { text: "Trabalhadores não contratados: seu MRP está abaixo do salário.", facts: () => M.MRP.map((v, i) => [`worker ${i + 1}`, usd(v)]) },
  hwage: { text: "O salário: em um mercado de trabalho competitivo, o custo marginal do recurso de cada trabalhador.", facts: () => [['MRC', "= W"]] },
  hcheck: { text: "O trabalhador em análise: contrate-o se seu MRP for pelo menos seu MRC.", facts: () => M.MRP.map((v, i) => [`worker ${i + 1}`, `${usd(v)} ${v >= W ? '≥' : '<'} ${usd(W)}`]) },
  ld0: { text: "Demanda, oferta e equilíbrio antes do deslocamento.", facts: () => [['wage', usd(E0.W)], ['employed', `${E0.L * 100}`]] },
  ld1: { text: "Demanda por trabalho: desloca-se com o preço do produto, a produtividade, os preços de outros insumos e o número de firmas.", facts: shiftFacts('ld', true) },
  ldeq: { text: "O novo equilíbrio: depois de um deslocamento da demanda, o salário e o emprego se movem no mesmo sentido.", facts: shiftFacts('ld', true) },
  ls0: { text: "Demanda, oferta e equilíbrio antes do deslocamento.", facts: () => [['wage', usd(E0.W)], ['employed', `${E0.L * 100}`]] },
  ls1: { text: "Oferta de trabalho: desloca-se com a imigração, a educação, as condições de trabalho, a distribuição etária, outras opções, as preferências por lazer e as expectativas culturais.", facts: shiftFacts('ls', false) },
  lseq: { text: "O novo equilíbrio: depois de um deslocamento da oferta, o salário e o emprego se movem em sentidos opostos.", facts: shiftFacts('ls', false) },
  costL: { text: `O produto marginal por dólar de salário de cada trabalhador ($${W}). Vermelho: trabalhadores usados neste nível.`, facts: () => M.perL.map((v, i) => [`worker ${i + 1}`, `${M.MP[i]}/${W} = ${g(v)}`]) },
  costK: { text: `O produto marginal de cada máquina por dólar de aluguel ($${M.RENT}). Azul: máquinas usadas neste nível.`, facts: () => M.perK.map((v, i) => [`machine ${i + 1}`, `${M.MPK[i]}/${M.RENT} = ${g(v)}`]) },
  costline: { text: "O produto marginal do último dólar, igual para os dois insumos: a regra do menor custo.", facts: s => { const l = lv(s, 'cost', M.COST_STOPS); return [['level', g(l)], ['workers', `${M.useAt(M.perL, l)}`], ['machines', `${M.useAt(M.perK, l)}`]]; } },
  profitL: { text: `O MRP de cada trabalhador por dólar de salário ($${W}). Acima de 1, ele devolve mais do que custa.`, facts: () => M.revL.map((v, i) => [`worker ${i + 1}`, `${M.MRP[i]}/${W} = ${g(v)}`]) },
  profitK: { text: `O MRP de cada máquina por dólar de aluguel ($${M.RENT}).`, facts: () => M.revK.map((v, i) => [`machine ${i + 1}`, `${M.MRPK[i]}/${M.RENT} = ${g(v)}`]) },
  profitline: { text: "A receita do último dólar gasto em cada insumo. O lucro é máximo onde ela é 1 para os dois.", facts: s => { const l = lv(s, 'profit', M.PROFIT_STOPS); return [['level', g(l)], ['workers', `${M.useAt(M.revL, l)}`], ['machines', `${M.useAt(M.revK, l)}`]]; } },
  msup: { text: `A oferta de trabalho para o único empregador da cidade: para atrair L trabalhadores, ele precisa pagar $${M.SUP.a} + $${M.SUP.b}L por dia, a todos eles.`, facts: () => M.MRC.map((_, i) => [`${i + 1} workers`, usd(M.sW(i + 1))]) },
  mmrc: { text: "Custo marginal do recurso: a variação da folha de pagamento com mais um trabalhador. Acima da oferta, porque cada contratação eleva o salário de todos.", facts: () => M.MRC.map((c, i) => [`worker ${i + 1}`, usd(c)]) },
  mwage: { text: "O salário do novo trabalhador, lido na curva de oferta.", facts: s => { const n = M.monoN(M.U(s, 'mono')); return [['worker', `${n}`], ["seu salário", usd(M.sW(n))]]; } },
  mraise: { text: "Os aumentos pagos a todos que já trabalham quando mais um é contratado. O salário mais esses aumentos é o MRC.", facts: s => { const n = M.monoN(M.U(s, 'mono')); return [['worker', `${n}`], ['raises', `${n - 1} × $${M.SUP.b} = ${usd((n - 1) * M.SUP.b)}`], ['MRC', usd(M.MRC[n - 1])]]; } },
  qcurves: { text: "O MRP da fazenda (sua demanda por trabalho) e a oferta de trabalho da cidade.", facts: () => [["MRP encontra a oferta", `${CO.L} workers, ${usd(CO.W)}`]] },
  qmrc: { text: "MRC: acima da oferta. O monopsonista contrata onde ele encontra o MRP.", facts: () => [["MRP = MRC", `${MO.L} workers, ${usd(MO.mrc)}`]] },
  qmono: { text: "O monopsônio contrata onde MRP = MRC e paga o salário tirado da oferta.", facts: () => [['workers', `${MO.L}`], ['wage', usd(MO.W)], ["MRP do último", usd(M.MRP[MO.L - 1])]] },
  qcomp: { text: "O resultado competitivo com a mesma oferta: onde o MRP encontra a oferta.", facts: () => [['workers', `${CO.L}`], ['wage', usd(CO.W)]] },
  qmove: { text: "Do resultado competitivo ao monopsônio: menos trabalhadores com um salário menor.", facts: () => [['workers', `${CO.L} → ${MO.L}`], ['wage', `${usd(CO.W)} → ${usd(MO.W)}`]] },
  fcurves: { text: "O MRP do monopsônio, a oferta de trabalho e, sem piso, o MRC.", facts: () => [["sem piso", `${MO.L} trabalhadores a ${usd(MO.W)}`]] },
  ffloor: { text: "O salário mínimo. Até onde encontra a oferta, cada trabalhador custa apenas o mínimo: o novo MRC.", facts: () => M.FLOORS.slice(1).map((w, i) => [`minimum ${usd(w)}`, `${g(M.FLOOR_END[i + 1].L)} hired`]) },
  fgap: { text: "Pessoas dispostas a trabalhar pelo salário mínimo que o empregador não contratará: para elas, o MRP está abaixo do mínimo.", facts: () => [[`at ${usd(M.FLOORS[2])}`, `${g(F2.willing - F2.L)} sem emprego`]] },
  fpt: { text: "O emprego e o salário pago, onde o MRP encontra o novo MRC.", facts: s => { const o = M.floorOut(M.stepThrough(M.U(s, 'minw'), M.FLOORS).x); return [['hired', g(o.L)], ['wage', usd(o.W)]]; } },
};
