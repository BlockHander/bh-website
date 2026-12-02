// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const g = x => +x.toFixed(2);                         // a number as short as it can be: 0.5, 2, 1.33
const usd = v => `$${v.toFixed(2)}`, $ = v => `$${g(v)}`;
const pc = v => `${g(Math.abs(v) * 100).toFixed(1)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const E0 = M.E0, MK = M.MK, G = M.GRP;
const cam1 = (key, az = -3, el = 3) => ({ target: [ST[key] + 0.2, 0.2, 0], az, el, dist: 29 });
const cam2 = (key, az = -3, el = 3) => ({ target: [ST[key], 0.2, 0], az, el, dist: 37 });

const sumP = [2, 4, 6, 8];
const sumTable = tbl(['price', ...sumP.map(usd)], [[G[0].name, ...sumP.map(p => M.qg(0, p))], [G[1].name, ...sumP.map(p => M.qg(1, p))], ['market', ...sumP.map(p => M.qd(p))]]);
const supP = [2, 3, 4, 5, 6];
const supTable = tbl(['price', ...supP.map(usd)], [["quantidade ofertada", ...supP.map(p => M.qs(p))]]);
const trP = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const trTable = tbl(["<i>P</i>", ...trP.map(p => `$${p}`)], [["<i>Q</i><sub>d</sub>", ...trP.map(p => M.qd(p))], ['TR', ...trP.map(p => M.TR(p))]]);
const [[a1, a2], [m1, m2], [b1, b2]] = M.PED.cases;
const UP = M.UP, CE = M.CEIL, FL = M.FLOOR, TX = M.TX, SB = M.SB, QT = M.QT, FR = M.FREE, TF = M.TARIFF, EX = M.EXPORT;
const tariffP = M.TRD.pw + M.TRD.tariff;
const dwlMake = (tariffP - M.TRD.pw) * (M.qs(tariffP) - M.qs(M.TRD.pw)) / 2, dwlBuy = (tariffP - M.TRD.pw) * (M.qd(M.TRD.pw) - M.qd(tariffP)) / 2;
const incTable = tbl(['good', `quantidade demandada quando a renda sobe ${M.INC.dI}%`, "elasticidade-renda", ''], M.INC.goods.map(([n, q], i) => [n, `${q > 0 ? '+' : '−'}${Math.abs(q)}%`, g(M.INC_E[i]).toString().replace('-', '−'), M.INC_E[i] < 0 ? 'inferior' : M.INC_E[i] > 1 ? "normal, de luxo" : "normal, de primeira necessidade"]));
const crossTable = tbl(['good', `quantidade demandada quando ${M.CROSS.of} sobe ${M.CROSS.dP}%`, "elasticidade-preço cruzada", ''], M.CROSS.goods.map(([n, q], i) => [n, q ? `${q > 0 ? '+' : '−'}${Math.abs(q)}%` : '0%', g(M.CROSS_E[i]).toString().replace('-', '−'), M.CROSS_E[i] > 0 ? 'substitute' : M.CROSS_E[i] < 0 ? 'complement' : 'unrelated']));
const surpTable = (rows) => tbl(['', "excedente do consumidor", "excedente do produtor", 'government', "perda de peso morto"], rows.map(r => r.map((c, i) => i ? (typeof c === 'number' ? `$${g(c)}` : c) : c)));

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Oferta e demanda", sub: "preços, elasticidade e excedente",
    body: `
      <p class="lede">Ninguém define o preço de mercado, e ainda assim ele responde a quem fica com o bem e a quem o produz.</p>
      <p>A figura é um mercado hipotético de fatias de pizza em uma cidade universitária: o preço em dólares por fatia, a quantidade em milhares de fatias por semana. A demanda dos compradores tem inclinação negativa, a oferta dos vendedores tem inclinação positiva, e elas se cruzam em ${usd(E0.P)} e ${E0.Q} mil fatias.</p>
      <p>Percorra as fatias da primeira até a milésima de número ${E0.Q}. Cada uma valia mais para algum comprador do que os ${usd(E0.P)} pagos (vermelho: <b>excedente do consumidor</b>) e custou a algum vendedor menos para produzir do que os ${usd(E0.P)} recebidos (azul: <b>excedente do produtor</b>). As duas áreas são o que o mercado vale para as pessoas que participam dele.</p>
      <p>Este capítulo constrói esse quadro e depois o usa: até que ponto compradores e vendedores respondem a um preço (<b>elasticidade</b>), o que move o equilíbrio e o que impostos, controles de preço, subsídios, cotas e tarifas fazem com as duas áreas. A maioria das respostas se resume a uma só forma: um triângulo de <b>perda de peso morto</b>.</p>
      <p>Esta é a Unidade 2 de AP Microeconomics, 20–25% da seção de múltipla escolha, e o gráfico em que se desenha a maioria das questões de resposta livre.</p>`,
    cam: cam1('surplus', -14, 8), lit: 'cs', look: {}, scene: 'surplus',
    fig: "O que o mercado vale",
  },
  {
    kicker: '2.1', title: "Reivindicação", sub: "a lei da demanda e a demanda de mercado",
    body: `
      <p class="lede">A <b>demanda</b> é a quantidade que os compradores querem e podem comprar a cada preço, ceteris paribus. A <b>lei da demanda</b>: uma mudança no preço do próprio bem muda a quantidade demandada no sentido oposto.</p>
      <p>Os compradores respondem a <b>incentivos</b>, como os preços, dentro de <b>restrições</b>: sua renda, seu tempo, e a lei e os regulamentos. E os mercados precisam de <b>direitos de propriedade</b>: ninguém paga por uma fatia que o vendedor não tem o direito de vender, nem que o comprador não tem o direito de manter.</p>
      <p>Por que a curva de demanda tem inclinação negativa:</p>
      <ul>
        <li><b>Efeito substituição</b>: uma fatia mais cara torna hambúrgueres e sanduíches relativamente mais baratos, então os compradores trocam.</li>
        <li><b>Efeito renda</b>: uma fatia mais cara faz a mesma renda comprar menos.</li>
        <li><b>Utilidade marginal decrescente</b>: cada fatia extra acrescenta menos satisfação que a anterior, então o comprador paga menos por mais. É por isso que a curva de demanda também é uma curva de <b>benefício marginal</b>.</li>
      </ul>
      <p>Uma mudança no preço move os compradores <b>ao longo</b> da curva: uma variação da quantidade demandada, nunca um deslocamento.</p>
      <p>A <b>demanda de mercado</b> é a soma da demanda de cada comprador: a cada preço, some as quantidades. A figura soma dois grupos (vermelho e azul) a cada preço:</p>
      ${sumTable}`,
    cam: cam1('demand'), lit: 'sum', look: {}, scene: 'demand',
    fig: "Demanda de mercado, somada",
  },
  {
    kicker: '2.1', title: "Deslocamentos da demanda", sub: "os determinantes da demanda",
    body: `
      <p class="lede">Uma mudança em qualquer coisa que não seja o preço do próprio bem desloca toda a curva de demanda: um <b>aumento da demanda</b> (para a direita) ou uma <b>redução</b> (para a esquerda).</p>
      <p>Os <b>determinantes da demanda</b>:</p>
      <ul>
        <li><b>Gostos</b> e preferências.</li>
        <li><b>Renda</b>: mais renda aumenta a demanda por um <b>bem normal</b> e a reduz por um <b>bem inferior</b> (marcas econômicas, passagens de ônibus).</li>
        <li><b>Preços de bens relacionados</b>: um <b>substituto</b> mais caro aumenta a demanda; um <b>complemento</b> mais caro a reduz.</li>
        <li><b>Expectativas</b> sobre preços ou renda futuros.</li>
        <li><b>Número de compradores</b>.</li>
      </ul>
      <p>Na figura, o preço fica em ${usd(E0.P)} enquanto a curva se move ${M.DSH.by} mil fatias para um lado ou para o outro: a quantidade demandada a ${usd(E0.P)} vai de ${E0.Q} para ${M.qd(E0.P, M.DSH.by)} ou para ${M.qd(E0.P, -M.DSH.by)}. A figura nomeia a causa a cada vez.</p>
      <p>‘Demanda’ é a curva inteira; ‘quantidade demandada’ é um ponto nela. Mantenha-as separadas em toda resposta: um determinante muda a demanda; o preço muda a quantidade demandada.</p>`,
    cam: cam1('dshift'), lit: 'd1', look: {}, scene: 'dshift',
    fig: "A própria curva se move",
  },
  {
    kicker: '2.2', title: "Oferta", sub: "a lei da oferta e o que a desloca",
    body: `
      <p class="lede">A <b>oferta</b> é a quantidade que os vendedores querem e podem vender a cada preço. A <b>lei da oferta</b>: uma mudança no próprio preço muda a quantidade ofertada no mesmo sentido, um movimento ao longo da curva de oferta.</p>
      ${supTable}
      <p>Um preço mais alto faz valer a pena produzir mais, mesmo que cada fatia extra custe mais para fazer. A <b>oferta de mercado</b> é a soma da oferta de cada vendedor a cada preço, somada como a demanda, e tem inclinação positiva.</p>
      <p>Os vendedores respondem a incentivos e à tecnologia. Os <b>determinantes da oferta</b> deslocam a curva:</p>
      <ul>
        <li><b>Preços dos insumos</b>: queijo mais caro ou salários mais altos deslocam a oferta para a esquerda.</li>
        <li><b>Tecnologia</b> e produtividade: um forno mais rápido a desloca para a direita.</li>
        <li><b>Número de vendedores</b>.</li>
        <li><b>Impostos e subsídios</b> sobre cada unidade, e a regulação (2.8).</li>
        <li><b>Preços de outros bens</b> que o vendedor poderia produzir com os mesmos recursos.</li>
        <li><b>Expectativas</b> sobre preços futuros.</li>
      </ul>
      <p>Na figura, o preço se move primeiro (ao longo de S), depois a curva se desloca ${M.SUP.shift} mil fatias para cada lado em ${usd(E0.P)}. Um aumento da oferta é um deslocamento para a direita, que no gráfico também parece um deslocamento para baixo: cada quantidade é ofertada a um preço menor.</p>`,
    cam: cam1('supply'), lit: 's1', look: {}, scene: 'supply',
    fig: "Ao longo, depois deslocada",
  },
  {
    kicker: '2.3', title: "Elasticidade-preço da demanda", sub: "a fórmula do ponto médio",
    body: `
      <p class="lede">A <b>elasticidade-preço da demanda</b> mede quão fortemente a quantidade demandada responde ao preço: a variação percentual da quantidade demandada dividida pela variação percentual do preço.</p>
      <p>Para obter a mesma resposta qualquer que seja o sentido da variação do preço, a AP usa a <b>fórmula do ponto médio</b>: cada variação é tomada como porcentagem da média dos dois valores.</p>
      <div class="eq"><i>E</i><sub>d</sub> = %Δ<i>Q</i><sub>d</sub> ÷ %Δ<i>P</i></div>
      <p>De $${b1} a $${b2}, a quantidade demandada cai de ${M.qd(b1)} para ${M.qd(b2)}: −${M.qd(b1) - M.qd(b2)} ÷ ${(M.qd(b1) + M.qd(b2)) / 2} = −${pc(M.pct(M.qd(b1), M.qd(b2)))}, contra um aumento de preço de 1 ÷ ${(b1 + b2) / 2} = ${pc(M.pct(b1, b2))}. |<i>E</i><sub>d</sub>| = ${g(M.PED_E[2])}. O mesmo aumento de $1, de $${a1} para $${a2}, dá ${g(M.PED_E[0])}.</p>
      <p>A elasticidade é negativa para a demanda; lê-se pelo seu tamanho. Maior que 1: <b>elástica</b>; menor que 1: <b>inelástica</b>; exatamente 1: <b>de elasticidade unitária</b>, com preço e quantidade variando na mesma proporção. 0 é <b>perfeitamente inelástica</b> (uma curva vertical); infinita, <b>perfeitamente elástica</b> (horizontal).</p>
      <p><b>Inclinação não é elasticidade.</b> A reta cai $1 a cada ${MK.b} mil fatias em toda a sua extensão, e ainda assim a metade de cima é elástica e a de baixo inelástica: no alto da reta, uma variação de $1 é uma pequena porcentagem do preço, e uma variação de ${MK.b} mil é uma grande porcentagem de uma quantidade pequena. No seu ponto médio, ${usd(M.PUNIT)}, ela tem elasticidade unitária.</p>
      <p>A demanda é mais elástica quando há mais <b>substitutos próximos</b>, quando o bem ocupa uma parcela maior do orçamento, quando é um luxo e não uma necessidade, e quanto mais tempo houver para se ajustar.</p>`,
    cam: cam1('ped'), lit: 'step', look: {}, scene: 'ped',
    fig: "Elástica em cima, inelástica embaixo",
  },
  {
    kicker: '2.3', title: "O teste da receita total", sub: "o que uma mudança de preço faz com o gasto",
    body: `
      <p class="lede">A <b>receita total</b> é preço × quantidade: o que os vendedores recebem e o que os compradores gastam (<b>gasto total</b>). O sentido em que ela se move quando o preço muda depende da elasticidade da demanda.</p>
      ${trTable}
      <ul>
        <li>Demanda <b>inelástica</b>: preço e receita total se movem no <b>mesmo</b> sentido. De $${a1} a $${a2}, a quantidade cai proporcionalmente menos do que o preço sobe, e a TR vai de $${M.TRT[0][0]} a $${M.TRT[0][1]} mil.</li>
        <li>Demanda <b>elástica</b>: movem-se em sentidos <b>opostos</b>. De $${b1} a $${b2}, a TR vai de $${M.TRT[2][0]} a $${M.TRT[2][1]} mil.</li>
        <li><b>Elasticidade unitária</b>: uma pequena mudança de preço deixa a TR inalterada, em seu máximo: $${M.TRMAX} mil em ${usd(M.PUNIT)}.</li>
      </ul>
      <p>O retângulo vermelho da figura é a TR: sua altura é o preço, sua largura é a quantidade. Aumentar o preço acrescenta altura e tira largura; quem vence é a elasticidade. À direita, a TR sobe enquanto as fatias vendidas aumentam pelo trecho elástico, atinge o pico onde a demanda tem elasticidade unitária e cai pelo trecho inelástico.</p>
      <p>Assim, um vendedor diante de demanda inelástica ganha mais elevando o preço; um diante de demanda elástica, reduzindo-o. É também por isso que uma safra recorde pode deixar os agricultores pior: a demanda por alimentos é inelástica.</p>`,
    cam: cam2('tr'), lit: 'trrect', look: {}, scene: 'tr',
    fig: "Preço × quantidade",
  },
  {
    kicker: '2.4', title: "Elasticidade-preço da oferta", sub: "até que ponto os vendedores respondem",
    body: `
      <p class="lede">A <b>elasticidade-preço da oferta</b> é a variação percentual da quantidade ofertada dividida pela variação percentual do preço. É positiva, já que a oferta tem inclinação positiva.</p>
      <p>O mesmo critério de 1: acima dele a oferta é <b>elástica</b>, abaixo <b>inelástica</b>, nele de <b>elasticidade unitária</b>. No mercado de pizza, uma alta de ${usd(M.PES_STEP[0])} para ${usd(M.PES_STEP[1])} eleva a quantidade ofertada de ${M.qs(M.PES_STEP[0])} para ${M.qs(M.PES_STEP[1])}: pela fórmula do ponto médio, ${pc(M.pct(M.qs(M.PES_STEP[0]), M.qs(M.PES_STEP[1])))} ÷ ${pc(M.pct(...M.PES_STEP))} = ${g(M.PES_MID)}, elástica.</p>
      <p>A figura gira uma reta de oferta em torno de (${E0.Q}, ${usd(E0.P)}). Vertical, a quantidade não pode mudar nada: <b>perfeitamente inelástica</b> (os assentos de um estádio esta noite). Horizontal, os vendedores ofertam qualquer quantidade àquele preço e nenhuma abaixo dele: <b>perfeitamente elástica</b>. No meio, uma reta de oferta tem elasticidade unitária se passa pela origem, é elástica se encontra o eixo dos preços e inelástica se encontra o eixo das quantidades.</p>
      <p>A oferta é mais elástica quando os vendedores conseguem trocar insumos e produção com facilidade:</p>
      <ul>
        <li>quando os <b>insumos</b> de que precisa estão disponíveis e podem ser tirados de outros usos sem elevar o preço deles;</li>
        <li>em um <b>prazo mais longo</b>: em uma semana uma pizzaria pode acrescentar turnos; em um ano, fornos e pizzarias inteiramente novas;</li>
        <li>quando há capacidade sobrando, ou o bem pode ser estocado.</li>
      </ul>`,
    cam: cam1('pes'), lit: 'pivot', look: {}, scene: 'pes',
    fig: "De vertical a horizontal",
  },
  {
    kicker: '2.5', title: "Outras elasticidades", sub: "renda e preço cruzado",
    body: `
      <p class="lede">A elasticidade pode ser medida para qualquer determinante da demanda ou da oferta, não só para o preço do próprio bem. Duas importam mais.</p>
      <p><b>Elasticidade-renda da demanda</b> = variação % da quantidade demandada ÷ variação % da renda. Seu sinal distingue bens normais de inferiores: positiva, um <b>bem normal</b>; negativa, um <b>bem inferior</b>. Acima de 1, a demanda cresce mais rápido que a renda: um bem de luxo. Uma pesquisa hipotética, depois de a renda subir ${M.INC.dI}%:</p>
      ${incTable}
      <p><b>Elasticidade-preço cruzada da demanda</b> = variação % da quantidade demandada de um bem ÷ variação % do preço de outro. Positiva: <b>substitutos</b> (o bem mais caro leva os compradores a este). Negativa: <b>complementos</b> (usados juntos, então um mais caro reduz a demanda por ambos). Zero: <b>não relacionados</b>. Quando ${M.CROSS.of} sobe ${M.CROSS.dP}%:</p>
      ${crossTable}
      <p>Com estas, como com a elasticidade-preço, divida a variação percentual da <i>quantidade</i> pela variação percentual da <i>causa</i>. Aqui só se guarda o sinal: ele é a resposta.</p>`,
    cam: { target: [ST.other, 0.1, 0], az: -2, el: 2, dist: 32 }, lit: 'income', look: {}, scene: 'other',
    fig: "Os sinais classificam os bens",
  },
  {
    kicker: '2.6', title: "Excedente do consumidor e do produtor", sub: "equilíbrio, e quanto vale a troca",
    body: `
      <p class="lede">No preço de <b>equilíbrio</b>, a quantidade demandada é igual à ofertada: os compradores querem comprar exatamente o que os vendedores querem vender, e o mercado se equilibra.</p>
      <p>Aqui <i>P</i>* = ${usd(E0.P)} e <i>Q</i>* = ${E0.Q} mil: ${MK.a} − ${MK.b}(${E0.P}) = ${E0.Q} = ${MK.c < 0 ? '−' : ''}${Math.abs(MK.c)} + ${MK.d}(${E0.P}). O preço carrega informação: um preço em alta diz aos vendedores que produzam mais e aos compradores que economizem, dirigindo os recursos para onde são mais valorizados.</p>
      <p>O <b>excedente do consumidor</b> é o que os compradores estariam dispostos a pagar menos o que pagam: a área sob a demanda e acima do preço. A figura percorre as fatias: cada linha vermelha é o excedente de um comprador, a altura da demanda (o máximo que pagaria) acima de ${usd(E0.P)}.</p>
      <div class="eq">CS = ½ × ${E0.Q} × (${g(M.CHOKE)} − ${E0.P}) = $${M.CS0} mil</div>
      <p>O <b>excedente do produtor</b> é o que os vendedores recebem menos o mínimo que aceitariam: a área acima da oferta e abaixo do preço.</p>
      <div class="eq">PS = ½ × ${E0.Q} × (${E0.P} − ${g(M.FLOOR0)}) = $${M.PS0} mil</div>
      <p>A quantidade está em milhares de fatias por semana, então as áreas estão em milhares de dólares por semana. Leia a altura de cada triângulo no eixo dos preços: do preço até onde a curva encontra esse eixo.</p>`,
    cam: cam1('surplus'), lit: 'ps', look: {}, scene: 'surplus',
    fig: "Excedente, fatia por fatia",
  },
  {
    kicker: '2.6', title: "O equilíbrio é eficiente", sub: "excedente total e perda de peso morto",
    body: `
      <p class="lede">O <b>excedente total</b>, do consumidor mais do produtor, é máximo no equilíbrio competitivo. Na ausência de falhas de mercado, um mercado perfeitamente competitivo é <b>eficiente</b>.</p>
      <p>Leia a demanda como o <b>benefício marginal</b> de cada fatia e a oferta como seu <b>custo marginal</b>. Toda fatia até <i>Q</i>* vale mais para um comprador do que custa para produzir, e cada uma acrescenta ao excedente total a diferença entre as curvas. Além de <i>Q</i>*, cada fatia custa mais do que vale.</p>
      <ul>
        <li>Em <i>Q</i>* = ${E0.Q}: excedente total de $${M.TS0} mil, o máximo possível.</li>
        <li>Em ${M.EFF_LO}, poucas demais: $${g(M.tsAt(M.EFF_LO))} mil. As fatias de ${M.EFF_LO} a ${E0.Q} que valeria a pena produzir não são produzidas.</li>
        <li>Em ${M.EFF_HI}, demais: também $${g(M.tsAt(M.EFF_HI))} mil. As fatias extras destroem valor.</li>
      </ul>
      <p>O excedente perdido nos dois casos, $${g(M.TS0 - M.tsAt(M.EFF_LO))} mil aqui, é a <b>perda de peso morto</b>: o triângulo vermelho entre as curvas. Ele não vai para ninguém. Esse único triângulo é como o resto deste capítulo mede o que uma política custa.</p>
      <p>Eficiência aqui significa <b>eficiência alocativa</b>: a quantidade em que o benefício marginal é igual ao custo marginal. Ela nada diz sobre se a divisão entre compradores e vendedores é justa.</p>`,
    cam: cam1('eff'), lit: 'dwl', look: {}, scene: 'eff',
    fig: "Poucas demais ou demais",
  },
  {
    kicker: '2.7', title: "Desequilíbrio e mudanças no equilíbrio", sub: "escassez, excedentes e elasticidade",
    body: `
      <p class="lede">Longe do equilíbrio, o mercado está em <b>desequilíbrio</b>, e as forças de mercado empurram o preço de volta. Uma mudança em um determinante move o próprio equilíbrio.</p>
      <ul>
        <li>Uma <b>escassez</b>: a um preço abaixo do equilíbrio, a quantidade demandada excede a ofertada. Os compradores elevam o preço.</li>
        <li>Um <b>excedente</b>: a um preço acima dele, a quantidade ofertada excede a demandada. Os vendedores baixam o preço.</li>
      </ul>
      <p>Na figura, a demanda sobe ${M.CHG.by} mil fatias a cada preço em dois mercados. Ao antigo ${usd(E0.P)}, cada um tem agora uma escassez de ${M.CHG.by}, e o preço sobe até ela acabar. Quanto ele sobe depende da oferta:</p>
      <ul>
        <li>Oferta <b>elástica</b> (esquerda): os vendedores ampliam a produção com facilidade. O preço sobe só até ${usd(M.CHG_EQ[0].P)}; a quantidade cresce até ${g(M.CHG_EQ[0].Q)}.</li>
        <li>Oferta <b>inelástica</b> (direita): o preço sobe até ${usd(M.CHG_EQ[1].P)}; a quantidade só até ${g(M.CHG_EQ[1].Q)}.</li>
      </ul>
      <p>Um deslocamento também muda os excedentes do consumidor e do produtor. Se a demanda por pizza em si sobe ${M.CHG.by}, o equilíbrio se move para ${usd(UP.P)} e ${UP.Q} mil: o excedente do consumidor vai de $${M.CS0} a $${g(M.CS_UP)} mil (medido sob a nova curva de demanda) e o excedente do produtor de $${M.PS0} a $${g(M.PS_UP)} mil.</p>
      <p>Em todo gráfico: desloque a curva, rotule o preço e a quantidade antigos e novos e leia a mudança nos eixos. O tamanho da mudança depende das elasticidades da demanda e da oferta.</p>`,
    cam: cam2('change'), lit: 'shortage', look: {}, scene: 'change',
    fig: "O mesmo deslocamento, duas ofertas",
  },
  {
    kicker: '2.8', title: "Tetos de preço e pisos de preço", sub: "um preço legal e quanto ele custa",
    body: `
      <p class="lede">Um <b>teto de preço</b> é um preço máximo legal; um <b>piso de preço</b>, um preço mínimo legal. Cada um só importa se for <b>vinculante</b>: um teto abaixo do preço de equilíbrio, um piso acima dele.</p>
      <p>Um teto de ${usd(M.CTL.ceil)} (o controle de aluguéis é um exemplo): quantidade demandada ${CE.Qd}, quantidade ofertada ${CE.Qs}, uma <b>escassez</b> de ${CE.Qd - CE.Qs}. Só ${CE.Q} mil fatias são vendidas, pois os vendedores não podem ser obrigados a vender mais.</p>
      <p>Um piso de ${usd(M.CTL.floor)} (o salário mínimo é um exemplo, no mercado de trabalho): quantidade ofertada ${FL.Qs}, quantidade demandada ${FL.Qd}, um <b>excedente</b> de ${FL.Qs - FL.Qd}. Só ${FL.Q} mil são compradas.</p>
      ${surpTable([["sem controle", M.CS0, M.PS0, '–', 0], [`ceiling ${usd(M.CTL.ceil)}`, CE.cs, CE.ps, '–', CE.dwl], [`floor ${usd(M.CTL.floor)}`, FL.cs, FL.ps, '–', FL.dwl]])}
      <p>O teto ajuda os compradores que ainda conseguem uma fatia (o excedente do consumidor sobe de $${M.CS0} a $${g(CE.cs)} mil) à custa dos vendedores, e as fatias entre ${CE.Q} e ${E0.Q} mil se perdem: uma perda de peso morto de $${g(CE.dwl)} mil. O piso move o excedente no sentido contrário e perde $${g(FL.dwl)} mil. (A tabela supõe que as fatias vão para os compradores que mais as valorizam; filas e sorte fazem um teto custar mais.)</p>
      <p>Aplicados a um mercado que já produz a quantidade eficiente, um controle de preço, um controle de quantidade, um imposto ou um subsídio só podem <b>reduzir</b> a eficiência alocativa. A perda de peso morto é essa perda, arcada por compradores e vendedores juntos.</p>`,
    cam: cam1('control'), lit: 'ctlgap', look: {}, scene: 'control',
    fig: "Um teto, depois um piso",
  },
  {
    kicker: '2.8', title: "Impostos", sub: "um imposto por unidade e sua perda de peso morto",
    body: `
      <p class="lede">Um <b>imposto</b> (específico) <b>por unidade</b> abre uma cunha entre o preço que os compradores pagam e o preço que os vendedores recebem. Os impostos mudam os incentivos: aqui eles deslocam a oferta.</p>
      <p>Imponha um imposto de ${usd(M.TAX.t)} por fatia aos vendedores. Para ofertar qualquer quantidade, eles agora precisam de ${usd(M.TAX.t)} a mais, então a oferta se desloca <b>para cima</b> pelo valor do imposto. O novo equilíbrio está onde a curva deslocada encontra a demanda:</p>
      <ul>
        <li>a quantidade cai de ${E0.Q} para ${g(TX.Q)} mil;</li>
        <li>os compradores pagam <i>P</i><sub>b</sub> = ${usd(TX.Pb)}, lido na demanda;</li>
        <li>os vendedores ficam com <i>P</i><sub>s</sub> = ${usd(TX.Pb)} − ${usd(M.TAX.t)} = ${usd(TX.Ps)}, lido na oferta original.</li>
      </ul>
      <p>A <b>arrecadação do imposto</b> = imposto × quantidade = ${usd(M.TAX.t)} × ${g(TX.Q)} mil = $${g(TX.gov)} mil, o retângulo entre os dois preços. O triângulo vermelho é a perda de peso morto: ½ × ${M.TAX.t} × (${E0.Q} − ${g(TX.Q)}) = $${g(TX.dwl)} mil.</p>
      ${surpTable([["sem imposto", M.CS0, M.PS0, '–', 0], [`tax ${usd(M.TAX.t)}`, TX.cs, TX.ps, `+$${g(TX.gov)}`, TX.dwl]])}
      <p>Confira: ${g(TX.cs)} + ${g(TX.ps)} + ${g(TX.gov)} + ${g(TX.dwl)} = ${g(TX.cs + TX.ps + TX.gov + TX.dwl)}, o antigo excedente total. Compradores e vendedores perdem mais do que o governo arrecada.</p>
      <p>Um imposto sobre os compradores, em vez disso, desloca a demanda para baixo em ${usd(M.TAX.t)} e dá a mesma quantidade, os mesmos dois preços e as mesmas áreas. Quem preenche o cheque não decide quem paga.</p>`,
    cam: cam1('tax'), lit: 'taxs', look: {}, scene: 'tax',
    fig: "A cunha",
  },
  {
    kicker: '2.8', title: "Incidência do imposto", sub: "o lado menos elástico paga mais",
    body: `
      <p class="lede">A <b>incidência</b> de um imposto, quem arca com ele, depende das elasticidades da demanda e da oferta. O lado que responde menos ao preço, o menos elástico, arca com mais do imposto.</p>
      <p>No mercado de pizza, do imposto de ${usd(M.TAX.t)}, os compradores pagam ${usd(TX.Pb - E0.P)} a mais (${usd(E0.P)} → ${usd(TX.Pb)}) e os vendedores ficam com ${usd(E0.P - TX.Ps)} a menos (${usd(E0.P)} → ${usd(TX.Ps)}). Aqui a oferta é a curva mais plana, mais elástica, então os compradores arcam com a parcela maior.</p>
      <p>A figura aplica o mesmo imposto de ${usd(M.INCID.t)} a dois mercados que partem do mesmo ponto:</p>
      <ul>
        <li><b>Demanda inelástica</b> (esquerda): os compradores têm poucos substitutos e continuam comprando. Pagam ${usd(M.INC_EQ[0].Pb - E0.P)} dele; os vendedores ${usd(E0.P - M.INC_EQ[0].Ps)}.</li>
        <li><b>Demanda elástica</b> (direita): os compradores trocam com facilidade, e os vendedores, que não podem, absorvem ${usd(E0.P - M.INC_EQ[1].Ps)}; os compradores pagam ${usd(M.INC_EQ[1].Pb - E0.P)}.</li>
      </ul>
      <p>Nos extremos, uma demanda perfeitamente inelástica põe todo o imposto sobre os compradores, e uma oferta perfeitamente inelástica todo o imposto sobre os vendedores; nos dois casos a quantidade não cai e <b>não há perda de peso morto</b>. É por isso que os governos tributam bens como gasolina e cigarros: a demanda inelástica gera arrecadação com pouca perda de trocas.</p>
      <p>Os subsídios se dividem do mesmo modo: o lado menos elástico recebe mais do benefício.</p>`,
    cam: { target: [ST.incid - 0.7, 0.2, 0], az: -3, el: 3, dist: 37 }, lit: 'shares', look: {}, scene: 'incid',
    fig: "O mesmo imposto, dividido de duas formas",
  },
  {
    kicker: '2.8', title: "Subsídios e cotas", sub: "demais e de menos",
    body: `
      <p class="lede">Um <b>subsídio por unidade</b> paga aos vendedores por cada unidade, deslocando a oferta para baixo (para a direita) pelo valor do subsídio. Uma <b>cota</b> limita a quantidade que pode ser vendida.</p>
      <p>Um subsídio de ${usd(M.SUBQ.s)} por fatia: a quantidade sobe para ${g(SB.Q)} mil, os compradores pagam ${usd(SB.Pb)} e os vendedores recebem ${usd(SB.Ps)}. Custa ao governo ${usd(M.SUBQ.s)} × ${g(SB.Q)} = $${g(-SB.gov)} mil, um custo da política assim como a arrecadação do imposto era um ganho.</p>
      <p>O excedente do consumidor sobe para $${g(SB.cs)} e o do produtor para $${g(SB.ps)} mil: juntos $${g(SB.cs + SB.ps - M.TS0)} mil a mais, menos que os $${g(-SB.gov)} mil gastos. A diferença, $${g(SB.dwl)} mil, é a perda de peso morto: as fatias além de ${E0.Q} custam mais para produzir do que os compradores as valorizam.</p>
      <p>Uma cota de ${M.SUBQ.quota} mil fatias: os compradores elevam o preço até ${usd(QT.Pb)}, o preço em que querem apenas ${QT.Q}; os vendedores ofertariam essa quantidade por ${usd(QT.Ps)}. A diferença vezes a quantidade, $${g(QT.rent)} mil, vai para quem detém o direito de vender, como <b>renda da cota</b>. A perda de peso morto é $${g(QT.dwl)} mil, a mesma do imposto de ${usd(M.TAX.t)}, já que corta as mesmas fatias.</p>
      ${surpTable([['subsidy', SB.cs, SB.ps, `−$${g(-SB.gov)}`, SB.dwl], ['quota', QT.cs, QT.ps, '–', QT.dwl]])}
      <p>A AP pergunta o que uma cota faz com a quantidade, o preço e o excedente; não pede que você desenhe uma.</p>`,
    cam: cam1('subq'), lit: 'sub', look: {}, scene: 'subq',
    fig: "Um subsídio, depois uma cota",
  },
  {
    kicker: '2.9', title: "Comércio internacional", sub: "o preço mundial, importações e exportações",
    body: `
      <p class="lede">Aberto ao comércio, um país pequeno toma o <b>preço mundial</b> como dado: pode comprar ou vender qualquer quantidade a esse preço. A diferença entre a quantidade demandada e a ofertada internamente é preenchida pelo comércio.</p>
      <p>Fechado ao comércio, o mercado de pizza se fixa em ${usd(E0.P)}. Agora um preço mundial de ${usd(M.TRD.pw)}, abaixo dele: o preço interno cai para ${usd(M.TRD.pw)}. Os compradores querem ${FR.Qd} mil, os vendedores internos produzem só ${FR.Qs}, e as <b>importações</b> são ${FR.imp} mil.</p>
      <p>Com um preço mundial de ${usd(M.TRD.hi)}, acima de ${usd(E0.P)}, o preço sobe até ele: os vendedores internos produzem ${EX.Qs}, os compradores levam ${EX.Qd}, e o país <b>exporta</b> ${-EX.imp}.</p>
      ${surpTable([['closed', M.CS0, M.PS0, '–', '–'], [`importações a ${usd(M.TRD.pw)}`, FR.cs, FR.ps, '–', '–'], [`exportações a ${usd(M.TRD.hi)}`, EX.cs, EX.ps, '–', '–']])}
      <p>Importando, os compradores ganham mais do que os vendedores internos perdem: o excedente total sobe de $${M.TS0} a $${g(FR.ts)} mil. Exportando, os vendedores ganham mais do que os compradores perdem: $${g(EX.ts)} mil. De qualquer modo o país como um todo ganha, embora um lado do mercado perca. É por isso que a política comercial é disputada.</p>`,
    cam: cam1('trade'), lit: 'imports', look: {}, scene: 'trade',
    fig: "Importações, uma tarifa, exportações",
  },
  {
    kicker: '2.9', title: "Tarifas e cotas", sub: "protegendo os vendedores internos, a um custo",
    body: `
      <p class="lede">Uma <b>tarifa</b> é um imposto sobre as importações; uma <b>cota</b> de importação é um limite à sua quantidade. Ambas elevam o preço interno, ajudam os vendedores internos e custam aos compradores mais do que ajudam.</p>
      <p>Uma tarifa de ${usd(M.TRD.tariff)} sobre o preço mundial de ${usd(M.TRD.pw)} eleva o preço interno para ${usd(tariffP)}. A produção interna sobe de ${FR.Qs} para ${TF.Qs}; o consumo cai de ${FR.Qd} para ${TF.Qd}; as importações caem de ${FR.imp} para ${TF.imp}.</p>
      ${surpTable([["livre comércio", FR.cs, FR.ps, '–', '–'], [`tariff ${usd(M.TRD.tariff)}`, TF.cs, TF.ps, `+$${g(TF.gov)}`, M.TARIFF_DWL]])}
      <ul>
        <li>O excedente do consumidor cai $${g(FR.cs - TF.cs)} mil.</li>
        <li>O excedente do produtor sobe $${g(TF.ps - FR.ps)} mil.</li>
        <li>O governo arrecada ${usd(M.TRD.tariff)} × ${TF.imp} de importações = $${g(TF.gov)} mil.</li>
        <li>Os dois triângulos vermelhos são perdidos: $${g(dwlMake)} mil por produzir internamente fatias que custam mais que o preço mundial, e $${g(dwlBuy)} mil por fatias que os compradores deixam de comprar. Perda de peso morto de $${g(M.TARIFF_DWL)} mil.</li>
      </ul>
      <p>Uma cota de importação de ${TF.imp} mil elevaria o preço para os mesmos ${usd(tariffP)}, com a mesma mudança nas quantidades e nos excedentes do consumidor e total. A diferença: o retângulo de $${g(TF.gov)} mil não vai para o governo, mas para quem detém as licenças de importação.</p>`,
    cam: cam1('trade', 4, 5), lit: 'tariff', look: {}, scene: 'trade',
    fig: "O que uma tarifa custa",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const demP = s => M.demP(M.clk(s, 'demand'));
const sup = s => M.supAt(M.clk(s, 'supply'));
const ped = s => M.pedAt(M.clk(s, 'ped'));
const trp = s => M.trP(M.clk(s, 'tr'));
const sq = s => M.surpQ(M.clk(s, 'surplus'));
const eq = s => M.effQ(M.clk(s, 'eff'));
const ctl = s => M.control(M.ctlAt(M.clk(s, 'control')).P);
const tw = s => M.wedge(M.TAX.t * M.taxG(M.clk(s, 'tax')));
const trd = s => { const t = M.trdAt(M.clk(s, 'trade')); return M.open(t.P, t.pw); };
const chgFacts = i => s => { const e = M.chgAt(M.clk(s, 'change'), i); return [["elasticidade da oferta em P*", g(M.CHG_PES[i])], ["preço agora", usd(e.P)], ["termina em", `${usd(M.CHG_EQ[i].P)}, ${g(M.CHG_EQ[i].Q)} mil`]]; };
export const PLATES = {
  groups: { text: `Dois grupos de compradores, cada um com sua demanda: ${G[0].name} (Qd = ${G[0].a} − ${G[0].b}P) e ${G[1].name} (Qd = ${G[1].a} − ${G[1].b}P).`, facts: s => G.map((x, i) => [x.name, `${M.qg(i, demP(s)).toFixed(0)} thousand`]) },
  mdemand: { text: `Demanda de mercado: a cada preço, a soma das quantidades dos grupos. Qd = ${MK.a} − ${MK.b}P.`, facts: s => [['price', usd(demP(s))], ["quantidade demandada", `${M.qd(demP(s)).toFixed(0)} thousand`]] },
  sum: { text: "Soma horizontal: mantenha o preço, some as quantidades. O vermelho é a quantidade dos estudantes, o azul a dos trabalhadores de escritório.", facts: s => [['price', usd(demP(s))], ['sum', `${M.qg(0, demP(s)).toFixed(0)} + ${M.qg(1, demP(s)).toFixed(0)} = ${M.qd(demP(s)).toFixed(0)}`]] },
  d0: { text: "A demanda original por fatias de pizza.", facts: () => [[`at ${usd(E0.P)}`, `${E0.Q} thousand`]] },
  d1: { text: "A demanda depois de mudar um determinante: gostos, renda, preços de bens relacionados, expectativas ou número de compradores.", facts: s => { const e = M.dshAt(M.clk(s, 'dshift')); return [['cause', M.DSH.cases[e.k][1]], ["deslocada em", `${e.sh.toFixed(0)} thousand`]]; } },
  atp: { text: `A quantidade demandada a ${usd(E0.P)}: o preço não mudou; a demanda mudou.`, facts: s => [[`at ${usd(E0.P)}`, `${M.qd(E0.P, M.dshAt(M.clk(s, 'dshift')).sh).toFixed(0)} thousand`]] },
  s0: { text: `A oferta original: Qs = ${MK.d}P − ${-MK.c}.`, facts: () => supP.map(p => [usd(p), `${M.qs(p)} thousand`]) },
  s1: { text: "A oferta depois de mudar um determinante: preços dos insumos, tecnologia, número de vendedores, impostos e subsídios, preços de outros bens ou expectativas.", facts: s => [["deslocada em", `${sup(s).shift.toFixed(0)} thousand`]] },
  spt: { text: "Preço e quantidade ofertada: um ponto da curva de oferta.", facts: s => [['price', usd(sup(s).P)], ["quantidade ofertada", `${M.qs(sup(s).P, sup(s).shift).toFixed(0)} thousand`]] },
  elastic: { text: `A metade superior de uma reta de demanda: acima de ${usd(M.PUNIT)} a demanda é elástica.`, facts: () => [[`$${b1} → $${b2}`, `|E| = ${g(M.PED_E[2])}`]] },
  inelastic: { text: `A metade inferior: abaixo de ${usd(M.PUNIT)} a demanda é inelástica, embora a inclinação seja a mesma.`, facts: () => [[`$${a1} → $${a2}`, `|E| = ${g(M.PED_E[0])}`]] },
  unit: { text: "O ponto médio de uma reta de demanda, onde a demanda tem elasticidade unitária e a receita total é máxima.", facts: () => [['price', usd(M.PUNIT)], ['quantity', `${M.qd(M.PUNIT)} thousand`], ["receita total", `$${M.TRMAX} mil`]] },
  step: { text: "Um aumento de preço de $1, medido pela fórmula do ponto médio: a variação da quantidade sobre a quantidade média, dividida pela variação do preço sobre o preço médio.", facts: s => { const e = ped(s); return [['price', `$${e.P1} → $${e.P2}`], ['quantity', `${M.qd(e.P1)} → ${M.qd(e.P2)}`], ['|E|', `${g(M.PED_E[e.k])}: ${M.ELAS(M.PED_E[e.k])}`]]; } },
  trd: { text: `A demanda por fatias de pizza: Qd = ${MK.a} − ${MK.b}P.`, facts: s => [['price', usd(trp(s))], ['quantity', `${M.qd(trp(s)).toFixed(0)} thousand`]] },
  trrect: { text: "Receita total, o retângulo sob o preço até a quantidade vendida: preço × quantidade.", facts: s => [["P × Q", `${usd(trp(s))} × ${M.qd(trp(s)).toFixed(0)}`], ['TR', `$${M.TR(trp(s)).toFixed(0)} mil`]] },
  trcurve: { text: "Receita total em cada quantidade: sobe pelo trecho elástico, atinge o pico onde a demanda tem elasticidade unitária e cai pelo trecho inelástico.", facts: s => [["TR agora", `$${M.TR(trp(s)).toFixed(0)} mil`], ['maximum', `$${M.TRMAX} mil em ${usd(M.PUNIT)}`]] },
  unitray: { text: "Uma reta pela origem: ao longo dela, a quantidade ofertada varia na proporção do preço. Elasticidade unitária em toda parte.", facts: () => [['elasticity', '1']] },
  pivot: { text: "Uma reta de oferta por um ponto, girando. Mais inclinada é menos elástica nesse ponto; vertical é perfeitamente inelástica, horizontal perfeitamente elástica.", facts: s => { const e = M.pesAt(M.clk(s, 'pes')).e; return [["Es no ponto", e === Infinity ? '∞' : g(e)]]; } },
  pespt: { text: "O ponto em que se mede a elasticidade de cada reta de oferta.", facts: () => [['Q', `${E0.Q} thousand`], ['P', usd(E0.P)], ["a própria oferta do mercado de pizza aqui", g(M.PES_MKT)]] },
  income: { text: `Elasticidades-renda de uma pesquisa hipotética depois de um aumento de ${M.INC.dI}% na renda. Positiva: normal. Negativa: inferior. Acima de 1: de luxo.`, facts: () => M.INC.goods.map(([n], i) => [n, g(M.INC_E[i])]) },
  cross: { text: `Elasticidades-preço cruzadas com ${M.CROSS.of}, depois de seu preço subir ${M.CROSS.dP}%. Positiva: substitutos. Negativa: complementos. Zero: não relacionados.`, facts: () => M.CROSS.goods.map(([n], i) => [n, g(M.CROSS_E[i])]) },
  mkt: { text: `Demanda (Qd = ${MK.a} − ${MK.b}P) e oferta (Qs = ${MK.d}P − ${-MK.c}) de fatias de pizza.`, facts: () => [['P*', usd(E0.P)], ['Q*', `${E0.Q} thousand`]] },
  cs: { text: "Excedente do consumidor: para cada fatia, o máximo que um comprador pagaria (a altura da demanda) menos o preço. A linha vermelha é a de uma fatia.", facts: s => [['slice', `${sq(s).toFixed(0)} thousand`], ["vale para o comprador", usd(M.pd(sq(s)))], ["CS até agora", `$${M.csAt(sq(s), E0.P).toFixed(0)} mil`], ["no total", `$${M.CS0} mil`]] },
  ps: { text: "Excedente do produtor: para cada fatia, o preço menos o mínimo que um vendedor aceitaria (a altura da oferta). A linha azul é a de uma fatia.", facts: s => [['slice', `${sq(s).toFixed(0)} thousand`], ["custa ao vendedor", usd(M.ps(sq(s)))], ["PS até agora", `$${M.psAt(sq(s), E0.P).toFixed(0)} mil`], ["no total", `$${M.PS0} mil`]] },
  eqpt: { text: "Equilíbrio: a quantidade demandada é igual à ofertada, e o mercado se equilibra.", facts: () => [['P*', usd(E0.P)], ['Q*', `${E0.Q} thousand`]] },
  effmkt: { text: "A demanda lida como benefício marginal, a oferta como custo marginal.", facts: () => [["MB = MC em", `${E0.Q} thousand`]] },
  ts: { text: "Excedente total: excedente do consumidor mais do produtor, a diferença entre as curvas ao longo de toda fatia negociada.", facts: s => [['quantity', `${eq(s).toFixed(0)} thousand`], ["excedente total", `$${M.tsAt(eq(s)).toFixed(0)} mil`], ["máximo possível", `$${M.TS0} mil`]] },
  dwl: { text: "Perda de peso morto: excedente que ninguém recebe, por negociar menos fatias que Q* (à esquerda dele) ou mais (à direita).", facts: s => [['quantity', `${eq(s).toFixed(0)} thousand`], ["perda de peso morto", `$${(M.TS0 - M.tsAt(eq(s))).toFixed(0)} mil`]] },
  qline: { text: "A quantidade negociada, afastada do equilíbrio e trazida de volta.", facts: s => [['Q', `${eq(s).toFixed(0)} thousand`]] },
  shortage: { text: `Depois de a demanda subir ${M.CHG.by} mil, a escassez ao preço anterior se fecha: os compradores elevam o preço.`, facts: s => [0, 1].map(i => { const e = M.chgAt(M.clk(s, 'change'), i); return [i ? "oferta inelástica" : "oferta elástica", `escassez ${Math.max(0, e.Qd - e.Qs).toFixed(0)} a ${usd(e.P)}`]; }) },
  chg0: { text: "Um mercado com oferta elástica: os vendedores ampliam a produção com facilidade, então um aumento da demanda eleva muito a quantidade e pouco o preço.", facts: chgFacts(0) },
  chg1: { text: "Um mercado com oferta inelástica: é difícil ampliar a produção, então um aumento da demanda eleva muito o preço e pouco a quantidade.", facts: chgFacts(1) },
  ctlmkt: { text: "Demanda e oferta de fatias de pizza.", facts: () => [['P*', usd(E0.P)], ['Q*', `${E0.Q} thousand`]] },
  ctlsurp: { text: "Excedente do consumidor (azul) e do produtor (cinza) nas fatias ainda negociadas ao preço legal.", facts: s => [['CS', `$${g(ctl(s).cs)} mil`], ['PS', `$${g(ctl(s).ps)} mil`]] },
  ctldwl: { text: "Perda de peso morto: fatias que os compradores valorizam acima do custo e que o preço legal impede de serem negociadas.", facts: s => [['DWL', `$${g(ctl(s).dwl)} mil`]] },
  ctl: { text: "O preço legal: um teto abaixo de P* (vinculante), depois um piso acima dele (vinculante).", facts: s => [['price', usd(ctl(s).P)], ["quantidade demandada", g(ctl(s).Qd)], ["quantidade ofertada", g(ctl(s).Qs)]] },
  ctlgap: { text: "A diferença que o preço legal mantém aberta: uma escassez sob um teto, um excedente sobre um piso. O preço não pode se mover para fechá-la.", facts: s => { const c = ctl(s), d = c.Qd - c.Qs; return [[d > 0 ? 'shortage' : d < 0 ? 'surplus' : 'gap', `${g(Math.abs(d))} thousand`]]; } },
  taxmkt: { text: "Demanda e oferta antes do imposto.", facts: () => [['P*', usd(E0.P)], ['Q*', `${E0.Q} thousand`]] },
  taxs: { text: `Oferta mais o imposto: o preço de que os vendedores precisam para ofertar cada quantidade, mais ${usd(M.TAX.t)}.`, facts: s => { const w = tw(s); return [["imposto agora", usd(w.t)], ["os compradores pagam", usd(w.Pb)], ["os vendedores ficam com", usd(w.Ps)], ['quantity', `${g(w.Q)} thousand`]]; } },
  taxsurp: { text: "O que compradores (azul) e vendedores (cinza) mantêm depois do imposto.", facts: s => [['CS', `$${g(tw(s).cs)} mil`], ['PS', `$${g(tw(s).ps)} mil`]] },
  taxrev: { text: "Arrecadação do imposto: o imposto vezes a quantidade ainda vendida, entre o preço que os compradores pagam e o que os vendedores recebem.", facts: s => [['revenue', `$${g(tw(s).gov)} mil`]] },
  taxdwl: { text: "Perda de peso morto: as trocas que o imposto impede, que valem mais para os compradores do que custam aos vendedores.", facts: s => [['DWL', `$${g(tw(s).dwl)} mil`]] },
  shares: { text: "O imposto se divide entre o aumento do que os compradores pagam (vermelho) e a queda do que os vendedores recebem (azul). O lado menos elástico arca com mais.", facts: () => M.INCID.cases.map((c, i) => [c.name, `compradores ${usd(M.INC_EQ[i].Pb - E0.P)}, vendedores ${usd(E0.P - M.INC_EQ[i].Ps)}`]) },
  inc0: { text: "Demanda inclinada: os compradores mal reduzem a compra quando o preço sobe.", facts: () => [["os compradores pagam", usd(M.INC_EQ[0].Pb)], ["os vendedores ficam com", usd(M.INC_EQ[0].Ps)]] },
  inc1: { text: "Demanda plana: os compradores reduzem a compra bruscamente, então o preço que pagam mal sobe.", facts: () => [["os compradores pagam", usd(M.INC_EQ[1].Pb)], ["os vendedores ficam com", usd(M.INC_EQ[1].Ps)]] },
  sqmkt: { text: "Demanda e oferta de fatias de pizza.", facts: () => [['P*', usd(E0.P)], ['Q*', `${E0.Q} thousand`]] },
  sub: { text: `Um subsídio de ${usd(M.SUBQ.s)} por fatia: a oferta desce esse valor. O retângulo escuro é o que o governo paga.`, facts: () => [['quantity', `${g(SB.Q)} thousand`], ["os compradores pagam", usd(SB.Pb)], ["os vendedores recebem", usd(SB.Ps)], ['cost', `$${g(-SB.gov)} mil`]] },
  quota: { text: `Uma cota de ${M.SUBQ.quota} mil fatias. O retângulo escuro é a renda da cota, de quem puder vender.`, facts: () => [["os compradores pagam", usd(QT.Pb)], ["os vendedores aceitariam", usd(QT.Ps)], ["renda da cota", `$${g(QT.rent)} mil`]] },
  sqdwl: { text: "Perda de peso morto: com o subsídio, fatias que custam mais do que os compradores as valorizam; com a cota, fatias que valeria a pena produzir e não são produzidas.", facts: () => [['subsidy', `$${g(SB.dwl)} mil`], ['quota', `$${g(QT.dwl)} mil`]] },
  trdmkt: { text: "Demanda e oferta internas, como antes do comércio.", facts: () => [["P* fechado", usd(E0.P)], ["Q* fechado", `${E0.Q} thousand`]] },
  world: { text: "O preço mundial: um país pequeno o toma como dado. Com uma tarifa, o preço interno é o preço mundial mais a tarifa.", facts: s => { const t = M.trdAt(M.clk(s, 'trade')); return [["preço mundial", usd(t.pw)], ["preço interno", usd(t.P)]]; } },
  tsurp: { text: "Excedente do consumidor (azul) e do produtor (cinza) internos ao preço atual.", facts: s => [['CS', `$${g(trd(s).cs)} mil`], ['PS', `$${g(trd(s).ps)} mil`]] },
  imports: { text: "Ao preço mundial, a diferença entre a quantidade demandada e a ofertada internamente: importações abaixo do preço do mercado fechado, exportações acima dele.", facts: s => { const o = trd(s); return [["quantidade demandada", g(o.Qd)], ["quantidade ofertada", g(o.Qs)], [o.imp >= 0 ? 'imports' : 'exports', g(Math.abs(o.imp))]]; } },
  tariff: { text: "O retângulo de arrecadação da tarifa e seus dois triângulos de perda de peso morto.", facts: () => [['revenue', `$${g(TF.gov)} mil`], ["DWL, produção", `$${g(dwlMake)} mil`], ["DWL, consumo", `$${g(dwlBuy)} mil`]] },
};
