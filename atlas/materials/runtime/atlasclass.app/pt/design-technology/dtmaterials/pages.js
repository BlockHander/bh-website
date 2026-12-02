// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, D = M.DENS, R = M.ROD, C = M.CONC, S = M.STIFF, P = M.PAN, W = M.WIRE;
const cap = s => s[0].toUpperCase() + s.slice(1);
const [ST_T, AL_T, CF_T] = M.TUBES;
const strain = E => f(M.SIG / E, 2);

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Materiais", sub: "propriedades, classes e seleção",
    body: `
<p class="lede">Todo produto é uma escolha de materiais. Um quadro de bicicleta, uma caneca, a capa de um celular e uma camisa usam, cada um, um material escolhido pelo que precisa fazer, pelo que custa e pelo que acontece com ele depois.</p>
<p>Os projetistas classificam os materiais em um punhado de <b>classes</b>: metais, polímeros, cerâmicas, compósitos, madeiras, têxteis e materiais inteligentes. Dentro de cada classe, os membros compartilham uma estrutura e, portanto, uma família de propriedades.</p>
<p>Este capítulo mede essas propriedades como faz um laboratório de materiais: <b>densidade</b>, <b>resistência</b>, <b>rigidez</b>, <b>tenacidade</b>, <b>dureza</b> e <b>condutividade</b>, cada uma com um exemplo resolvido. Depois as usa para <b>selecionar</b> um material para um produto, com um gráfico de propriedades que põe todas as classes em uma só página, e pesa o resultado contra o custo, a disponibilidade e a sustentabilidade.</p>`,
    cam: { target: [ST.classes, 1.4, 0], az: 0, el: 20, dist: 66 }, lit: 'classmark', look: {}, scene: 'classes',
    fig: "Sete classes de material",
  },
  {
    kicker: "A3.1 · IB Design Technology", title: "Classes de material", sub: "metais, polímeros, cerâmicas, compósitos, madeiras, têxteis",
    body: `
${tbl(['class', 'examples', "propriedades típicas"], [
        ["<b>metais</b>", "ferrosos: aço-carbono, aço inoxidável, ferro fundido; não ferrosos: alumínio, cobre, titânio; ligas como o latão", "resistentes, rígidos, tenazes, dúcteis; conduzem calor e eletricidade"],
        ["<b>polímeros</b>", "termoplásticos: PP, PET, ABS, PLA, acrílico; termofixos: epóxi, melamina, resina de poliéster", "leves, baratos de moldar, isolantes; pouca rigidez"],
        ["<b>cerâmicas</b>", "cerâmica de barro, vidro, alumina, concreto", "duras, rígidas, resistentes ao calor; frágeis; fracas em tração"],
        ["<b>compósitos</b>", "CFRP, GFRP, concreto armado, compensado", "sob medida: fibras resistentes suportam a carga, a matriz as mantém no lugar"],
        ["<b>madeiras</b>", "madeiras duras (carvalho, faia), madeiras macias (pinho), chapas industrializadas (MDF, compensado)", "leves, renováveis; as propriedades dependem da direção das fibras"],
        ["<b>têxteis</b>", "fibras naturais (algodão, lã, seda) e sintéticas (poliéster, náilon)", "flexíveis, leves; tecidos ou tricotados em lâminas"],
      ])}
<p>A figura aquece dois polímeros. Um <b>termoplástico</b> é feito de cadeias longas presas umas às outras só por forças fracas. Aquecido de ${M.TEMP.room} °C em direção a ${M.TEMP.hot} °C, as cadeias deslizam umas sobre as outras, o plástico amolece e pode ser moldado de novo muitas vezes, então pode ser reciclado. Um <b>termofixo</b> endurece quando as suas cadeias se unem por fortes ligações cruzadas; o calor não consegue desfazê-las, então ele continua rígido (até carbonizar) e não pode ser refundido. É por isso que cabos de chaleiras e peças elétricas são termofixos.</p>`,
    cam: { target: [ST.plastics, 3, 0], az: 0, el: 12, dist: 58 }, lit: 'xlinks', look: {}, scene: 'plastics',
    fig: "Um termoplástico e um termofixo, aquecidos",
  },
  {
    kicker: "A3.1 · IB Design Technology", title: "Materiais inteligentes", sub: "propriedades que respondem a um estímulo",
    body: `
<p class="lede">Um <b>material inteligente</b> muda uma de suas propriedades em resposta a uma mudança no ambiente, como a temperatura, a luz, a tensão mecânica ou um campo elétrico, e volta ao que era quando o estímulo cessa.</p>
${tbl(['material', 'stimulus', 'response', "usado em"], [
        ["<b>liga com memória de forma</b> (nitinol)", 'temperature', "volta a uma forma treinada", "armações de óculos, atuadores, stents"],
        ["<b>pigmento termocrômico</b>", 'temperature', "changes color", "chaleiras, colheres de bebê, canecas"],
        ["<b>fotocrômico</b>", "luz ultravioleta", 'darkens', "lentes que escurecem ao sol"],
        ["<b>piezelétrico</b>", 'stress', "gera uma tensão (e se deforma sob uma)", "acendedores de gás, sensores, buzzers"],
        ["<b>fluidos eletro e magnetorreológicos</b>", "campo elétrico ou magnético", "engrossa quase até virar sólido", "amortecedores de suspensão de carros"],
        ["<b>QTC</b> (compósito de tunelamento quântico)", 'pressure', "isolante vira condutor", "interruptores de toque"],
      ])}
<p>Na figura, uma mola de nitinol é amassada a frio e continua amassada quando a carga sai. Aquecida acima da sua temperatura de <b>fim da austenita</b> (austenite finish), aqui cerca de ${M.SMA.af} °C, a sua estrutura cristalina muda de volta e ela retorna ao comprimento treinado, com força de verdade: o bastante para acionar um pequeno atuador sem motor. A placa termocrômica ao lado muda de cor com o mesmo aquecimento.</p>`,
    cam: { target: [ST.sma, 2, 0], az: 18, el: 14, dist: 42 }, lit: 'spring', look: {}, scene: 'sma',
    fig: "Uma mola com memória de forma e uma placa termocrômica",
  },
  {
    kicker: "A3.1 · IB Design Technology", title: "Densidade e resistência", sub: "massa por volume; a tensão que um material consegue suportar",
    body: `
<p class="lede">A <b>densidade</b> é a massa por unidade de volume. Um bloco de alumínio de ${D.a} × ${D.b} × ${D.c} mm com massa de ${D.m} g:</p>
<div class="eq">${tex(String.raw`\rho = \frac{m}{V} = \frac{${D.m}\ \text{g}}{${D.V}\ \text{cm}^3} = ${f(D.rho, 1)}\ \text{g/cm}^3`)}</div>
<p>A <b>tensão</b> é a força sobre cada unidade de uma seção transversal, σ = <i>F</i>/<i>A</i>, em N/mm² (= MPa). Uma barra de alumínio de ${R.d} mm puxada com ${R.F} N:</p>
<div class="eq">${tex(String.raw`\sigma = \frac{F}{A} = \frac{${R.F}\ \text{N}}{\pi (${R.d}\ \text{mm})^2/4} = \frac{${R.F}}{${f(R.A, 1)}} = ${f(R.sigma, 1)}\ \text{MPa}`)}</div>
<p>A <b>resistência</b> de um material é a tensão que ele suporta antes de falhar, e pode depender da direção da carga. A <b>resistência à tração</b> resiste ao puxão; a <b>resistência à compressão</b> resiste ao esmagamento. O concreto é o caso clássico: ele esmaga a cerca de ${C.comp} MPa, mas racha a cerca de ${C.tens} MPa em tração. Na figura, os dois corpos de prova de ${C.d} mm têm a mesma seção de ${r0(C.A)} mm²; a barra em tração racha a ${f(C.Ft, 1)} kN, enquanto o cilindro suporta dez vezes isso, ${f(C.Fc, 1)} kN, antes de esmagar. Por isso as vigas de concreto são reforçadas com barras de aço onde são tracionadas.</p>`,
    cam: { target: [ST.strength - 2, 2.4, 0], az: 12, el: 14, dist: 60 }, lit: 'tensbar', look: {}, scene: 'strength',
    fig: "Concreto em compressão e em tração",
  },
  {
    kicker: "A3.1 · IB Design Technology", title: "Rigidez", sub: "Módulo de Young, E = σ/ε",
    body: `
<p class="lede">A <b>rigidez</b> é a resistência a dobrar ou esticar sob carga. Ela é medida pelo <b>módulo de Young</b> <i>E</i>, a razão entre a tensão e a <b>deformação</b> enquanto o material ainda é elástico (volta ao normal quando descarregado).</p>
<p>A deformação é a variação fracionária do comprimento, ε = Δ<i>L</i>/<i>L</i>, sem unidades. Um tirante de aço de ${S.L} mm de comprimento se alonga ${S.dL} mm sob uma tensão de ${S.sigma} MPa:</p>
<div class="eq">${tex(String.raw`\varepsilon = \frac{\Delta L}{L} = \frac{${S.dL}}{${S.L}} = ${S.eps}, \qquad E = \frac{\sigma}{\varepsilon} = \frac{${S.sigma}\ \text{MPa}}{${S.eps}} = ${r0(S.E * 1000)}\ \text{MPa} = ${S.E}\ \text{GPa}`)}</div>
${tbl(['material', "<i>E</i> (GPa)"], M.MODS.map(([n, e]) => [n, `${e}`]))}
<p>Na figura, três barras suportam a mesma tensão, que sobe até ${M.SIG} MPa. Em um gráfico de σ contra ε, cada material é uma reta cuja inclinação é <i>E</i>: quanto mais inclinada, mais rígido. A ${M.SIG} MPa, o aço se deformou ${strain(200)} × 10⁻³, o CFRP ${strain(110)} × 10⁻³ e o alumínio ${strain(70)} × 10⁻³, quase três vezes mais que o aço. (O alongamento das barras está desenhado ampliado.) A <b>elasticidade</b> é esse retorno ao normal; além do limite elástico, o material se deforma com <b>plasticidade</b>, de forma permanente.</p>`,
    cam: { target: [ST.stiff - 0.8, 2.4, 0], az: 0, el: 8, dist: 58 }, lit: 'e_steel', look: {}, scene: 'stiff',
    fig: "Três materiais sob a mesma tensão",
  },
  {
    kicker: "A3.1 · IB Design Technology", title: "Tenacidade, ductilidade e dureza", sub: "como os materiais falham",
    body: `
<p class="lede">A <b>tenacidade</b> é a energia que um material absorve antes de fraturar: a área sob a sua curva de tensão–deformação. Um material tenaz resiste a trincas e impactos; um material <b>frágil</b> se quebra com pouco aviso.</p>
<p>A figura desenha duas curvas (valores ilustrativos). Um metal <b>dúctil</b> escoa a ${M.DUCT.sy} MPa, encrua até ${M.DUCT.su} MPa e se alonga até ${M.PCT_EL}% antes de romper; a <b>ductilidade</b> é essa capacidade de ser estirado (em fio, por exemplo) sem romper, e é dada como o alongamento percentual. Uma cerâmica rompe a ${M.BRIT.sf} MPa depois de uma deformação de apenas ${f(M.BRIT.ef * 1000, 2)} × 10⁻³. A cerâmica é quase tão resistente, mas as áreas sob as curvas são</p>
<div class="eq">${tex(String.raw`\text{ductile: } \approx ${r0(M.TOUGH_D)}\ \text{MJ/m}^3, \qquad \text{brittle: } \tfrac12 (${M.BRIT.sf})(${f(M.BRIT.ef, 5)}) = ${f(M.TOUGH_B, 2)}\ \text{MJ/m}^3`)}</div>
<p>então o metal é cerca de ${r0(M.TOUGH_D / M.TOUGH_B)} vezes mais tenaz. A <b>maleabilidade</b> é a capacidade correspondente de ser martelado ou laminado em forma, em compressão.</p>
<p>A <b>dureza</b> é a resistência ao risco, ao desgaste e à penetração. Ela é testada pressionando um penetrador duro sob uma carga definida e medindo a marca:</p>
${tbl(['test', "penetrador; o que é medido"], M.HARD.map(([t, d]) => [`<b>${t}</b>`, d]))}`,
    cam: { target: [ST.tough - 2, 2.2, 0], az: 8, el: 10, dist: 58 }, lit: 'toughness', look: {}, scene: 'tough',
    fig: "Tenacidade como área; um ensaio de dureza",
  },
  {
    kicker: "A3.1 · IB Design Technology", title: "Condutividade térmica e elétrica", sub: "com que facilidade passam calor e corrente",
    body: `
<p class="lede">A <b>condutividade térmica</b> <i>k</i> mede com que facilidade o calor flui por um material; a <b>resistividade elétrica</b> ρ mede com que força ele se opõe a uma corrente (o seu inverso é a condutividade elétrica).</p>
${tbl(['material', "<i>k</i> (W/m K)", "resistividade (Ω m)"], M.COND.map(([n, k, , rho]) => [n, `${k}`, rho < 1 ? `${f(rho * 1e8, 1)} × 10⁻⁸` : `cerca de 10¹²`]).concat(M.MORE_K.map(([n, k]) => [n, `${k}`, 'insulator'])))}
<p>Na figura, quatro barras de 200 mm estão sobre um mesmo bloco quente. O calor chega a aproximadamente 2√(α<i>t</i>) ao longo de cada uma, em que α é a difusividade térmica. Depois de ${M.HEAT_T} s, ele avançou ${M.COND.map(([n, , a]) => `${r0(M.front(a, M.HEAT_T) * 1000)} mm ao longo do ${n}`).join(', ')}.</p>
<p>O calor que flui pelo fundo de uma panela com ${P.L * 1000} mm de espessura e ${P.A} m² de área, com ${P.dT} °C entre as faces:</p>
<div class="eq">${tex(String.raw`P = \frac{kA\Delta T}{L} = \frac{${P.k}\times${P.A}\times${P.dT}}{${P.L}} = ${r0(P.P)}\ \text{W}`)}</div>
<p>e a resistência de ${W.L} m de fio de cobre com seção de ${f(W.A * 1e6, 1)} mm², <i>R</i> = ρ<i>L</i>/<i>A</i>:</p>
<div class="eq">${tex(String.raw`R = \frac{(1.7\times10^{-8})(${W.L})}{${f(W.A * 1e6, 1)}\times10^{-6}} = ${f(W.R, 3)}\ \Omega`)}</div>
<p>Por isso as panelas são de metal e os cabos de polímero ou madeira; os fios são de cobre revestido de PVC.</p>`,
    cam: { target: [ST.conduct + 1, 1.8, 0], az: 0, el: 22, dist: 52 }, lit: 'fronts', look: {}, scene: 'conduct',
    fig: "Calor se espalhando por quatro barras",
  },
  {
    kicker: "B3.1 · IB Design Technology", title: "Gráficos de propriedades", sub: "todos os materiais em uma página",
    body: `
<p class="lede">Um <b>gráfico de Ashby</b> mostra uma propriedade contra outra para todos os materiais de uma vez, em escalas logarítmicas, para que caibam espumas e aços. Cada família de materiais preenche uma bolha, porque cada tipo difere.</p>
<p>A figura mostra o módulo de Young contra a densidade. Os metais ficam no alto, à direita (rígidos e pesados), os polímeros no meio, os elastômeros e as espumas embaixo, à esquerda. A madeira tem duas bolhas: ao longo das fibras, é mais de dez vezes mais rígida do que no sentido transversal.</p>
<p>Em escalas logarítmicas, uma reta de inclinação 1 une materiais com a mesma <b>rigidez específica</b> <i>E</i>/ρ. A linha-guia vermelha percorre de <i>E</i>/ρ = ${M.GUIDE.lo} a ${M.GUIDE.hi}; toda bolha que fica azul acima dela é mais rígida para o seu peso do que a reta. A rigidez específica, no meio de cada bolha:</p>
${tbl(['material', "<i>E</i>/ρ (GPa por Mg/m³)"], [0, 1, 2, 4, 6, 9, 11].map(i => [M.ASHBY[i][0], f(M.specific(M.ASHBY[i]), 1)]))}
<p>Aço, alumínio e titânio dão todos perto de ${r0(M.specific(M.ASHBY[0]))}: peso por peso, são quase igualmente rígidos em tração. O CFRP é mais de duas vezes melhor, e é por isso que é usado onde cada grama conta. Os gráficos de resistência, custo, energia incorporada ou condutividade se leem do mesmo modo.</p>`,
    cam: { target: [ST.ashby, 1, 0], az: 0, el: 4, dist: 46 }, lit: 'guide', look: {}, scene: 'ashby',
    fig: "Módulo de Young em função da densidade",
  },
  {
    kicker: "B3.1 · IB Design Technology", title: "Selecionando um material", sub: "o tubo inferior de uma bicicleta",
    body: `
<p class="lede">A seleção de materiais parte do que a peça precisa fazer. Um tubo de bicicleta precisa ser <b>rígido</b> (não flexionar sob o ciclista) e <b>leve</b>, e o seu diâmetro é fixado pelo projeto do quadro.</p>
<p>Em um tubo de parede fina com diâmetro <i>D</i> e parede <i>t</i>, a rigidez à flexão é proporcional a <i>E t</i>. Então, para a mesma rigidez, a parede precisa ser mais grossa à medida que <i>E</i> cai, <i>t</i> ∝ 1/<i>E</i>, e a massa, ρπ<i>DtL</i>, varia como ρ/<i>E</i>: o tubo mais leve é o do material com o maior <i>E</i>/ρ, lido direto no gráfico.</p>
<p>Tomando como referência um tubo de ${M.TUBE.D} mm, ${M.TUBE.L * 1000} mm, com parede de aço de ${M.TUBE.t0} mm:</p>
${tbl(['material', "<i>E</i> (GPa)", "parede (mm)", "massa (g)"], M.TUBES.map(T => [T.n, `${T.E}`, f(T.t, 2), f(T.m * 1000, 0)]))}
<div class="eq">${tex(String.raw`m_\text{steel} = \rho\pi D t L = ${ST_T.rho}\times\pi\times${M.TUBE.D / 1000}\times${f(ST_T.t / 1000, 3)}\times${M.TUBE.L} = ${f(ST_T.m, 3)}\ \text{kg}`)}</div>
<p>Os três tubos se dobram exatamente igual sob a mesma carga. A parede do alumínio tem ${f(AL_T.t, 2)} mm, mas a sua massa, ${f(AL_T.m * 1000, 0)} g, é quase a mesma do aço, como prevê o <i>E</i>/ρ igual dos dois. O tubo de CFRP tem ${f(CF_T.m * 1000, 0)} g, ${r0(100 * (1 - CF_T.m / ST_T.m))}% mais leve. (Na prática, os tubos de alumínio são feitos mais largos, o que os ajuda.)</p>`,
    cam: { target: [ST.tubes - 2.6, 2.4, 0], az: 14, el: 10, dist: 58 }, lit: 'tube_CFRP', look: {}, scene: 'tubes',
    fig: "Três tubos de mesma rigidez",
  },
  {
    kicker: "B3.1 · IB Design Technology", title: "Custo, disponibilidade e sustentabilidade", sub: "o resto da escolha",
    body: `
<p class="lede">As propriedades restringem a escolha; a decisão final pesa também o <b>custo</b>, a <b>disponibilidade</b> e a <b>sustentabilidade</b>.</p>
<p>Por quilograma, o CFRP custa cerca de ${CF_T.cost} vezes o preço do aço e exige ${r0(CF_T.ee / ST_T.ee)} vezes a <b>energia incorporada</b> (a energia usada para extraí-lo e processá-lo). Mas um projeto usa tubos, não quilogramas. Multiplicando pela massa de cada tubo (valores típicos aproximados):</p>
${tbl(['tube', "massa (g)", "energia incorporada (MJ)", "preço ($)"], M.TUBES.map(T => [T.n, f(T.m * 1000, 0), f(T.energy, 1), f(T.price, 2)]))}
<p>O tubo leve de CFRP agora custa menos energia que o de alumínio, embora ainda mais que o de aço, e o seu preço continua muito mais alto. Uma bicicleta urbana poderia escolher aço; uma de corrida, CFRP.</p>
<ul>
<li><b>Custo</b>: a matéria-prima, mais o processamento; um material barato e difícil de conformar pode custar mais no fim.</li>
<li><b>Disponibilidade</b>: formas e tamanhos em estoque, fornecimento por poucos países (alguns metais são matérias-primas críticas), prazos de entrega, pedidos mínimos.</li>
<li><b>Sustentabilidade</b>: energia incorporada e carbono, se é renovável ou reciclável (aço e alumínio se reciclam bem; os termofixos e o CFRP quase nada), toxicidade e a vida do produto.</li>
<li><b>Estética e cultura</b>: como parece, como é ao toque e como é percebido; no que os usuários confiam.</li>
</ul>`,
    cam: { target: [ST.impact, 1.2, 0], az: 0, el: 4, dist: 56 }, lit: 'pertube', look: {}, scene: 'impact',
    fig: "Por quilograma e por tubo",
  },
];

const cls = M.CLASSES.reduce((a, [n, sub, ex]) => ({ ...a, [n === 'smart materials' ? 'smart' : n]: { text: `${cap(n)}: ${sub}.`, facts: () => [['sample', ex]] } }), {});
export const PLATES = {
  ...cls,
  classmark: { text: "Um anel passa de uma classe para a seguinte.", facts: s => [['class', M.CLASSES[M.cycle(s, 'classes', 7).k][0]]] },
  tplastic: { text: "Um termoplástico: cadeias longas presas por forças fracas. Aquecidas, elas deslizam umas sobre as outras e a amostra amolece e cede.", facts: s => [['temperature', `${r0(M.tempAt(M.U(s, 'plastics')))} °C`]] },
  tset: { text: "Um termofixo: as mesmas cadeias, com ligações cruzadas. Aquecidas, quase não se movem.", facts: () => [['remoldable', 'no']] },
  xlinks: { text: "Ligações cruzadas: ligações covalentes fortes formadas quando a resina cura. São a razão de um termofixo não poder ser refundido.", facts: () => [] },
  hotplate: { text: "Chapas quentes sob as duas amostras.", facts: s => [['temperature', `${r0(M.tempAt(M.U(s, 'plastics')))} °C`], ['range', `${M.TEMP.room}–${M.TEMP.hot} °C`]] },
  spring: { text: "Uma mola de nitinol: deformada a frio, ela recupera o formato treinado quando aquecida além da sua transição.", facts: s => [['heat', `${r0(100 * M.smaAt(M.U(s, 'sma')).heat)}%`], ['A_f', `${M.SMA.af} °C`]] },
  press: { text: "Uma carga comprime a mola fria.", facts: () => [] },
  heater: { text: "Um aquecedor sob a mola.", facts: () => [] },
  thermo: { text: "Uma placa termocrômica: o seu pigmento muda de cor quando esquenta.", facts: () => [] },
  compcyl: { text: `Um cilindro de concreto, de ${C.d} mm de diâmetro, em compressão.`, facts: s => [['load', `${r0(C.Fc * M.loadAt(M.U(s, 'strength')))} kN`], ["esmaga em", `${f(C.Fc, 1)} kN`]] },
  platens: { text: "Os pratos de aço da máquina de ensaio.", facts: () => [] },
  tensbar: { text: `Uma barra de concreto da mesma seção em tração. Ela racha com um décimo da carga.`, facts: () => [["racha em", `${f(C.Ft, 1)} kN`], ["resistência à tração", `${C.tens} MPa`]] },
  loads: { text: "As cargas: empurrando o cilindro, puxando a barra.", facts: () => [['area', `${r0(C.A)} mm²`]] },
  block: { text: "Um bloco de alumínio em uma balança.", facts: () => [['volume', `${D.V} cm³`], ['mass', `${D.m} g`], ['density', `${f(D.rho, 1)} g/cm³`]] },
  ...Object.fromEntries(M.ELINES.map(([n, E]) => [`e_${n}`, { text: `${cap(n)}: a sua reta de tensão–deformação tem inclinação E = ${E} GPa.`, facts: s => { const sg = M.sweep(M.U(s, 'stiff'), 0, M.SIG); return [['σ', `${r0(sg)} MPa`], ['ε', `${f(sg / E, 2)} × 10⁻³`]]; } }])),
  wall: { text: "Um suporte rígido prendendo as extremidades esquerdas das barras.", facts: () => [] },
  ductile: { text: "Um metal dúctil (ilustrativo): escoamento, encruamento, estricção, fratura.", facts: () => [['yield', `${M.DUCT.sy} MPa`], ["resistência à tração", `${M.DUCT.su} MPa`], ['elongation', `${M.PCT_EL}%`]] },
  toughness: { text: "A área sob a curva: a energia absorvida por unidade de volume.", facts: () => [['ductile', `${r0(M.TOUGH_D)} MJ/m³`], ['brittle', `${f(M.TOUGH_B, 2)} MJ/m³`]] },
  brittle: { text: "Uma cerâmica frágil: uma reta até a fratura.", facts: () => [["rompe em", `${M.BRIT.sf} MPa`], ['strain', `${f(M.BRIT.ef * 1000, 2)} × 10⁻³`]] },
  indenter: { text: "Um ensaio Vickers: uma pirâmide de diamante é pressionada; as diagonais da marca dão a dureza.", facts: () => [] },
  hot: { text: "Um bloco quente aquecendo uma das pontas de cada barra.", facts: () => [] },
  fronts: { text: "Até onde o calor chegou ao longo de cada barra, aproximadamente 2√(αt).", facts: s => { const t = M.HEAT_T * M.smooth(0.02, 0.85, M.U(s, 'conduct')); return M.COND.map(([n, , a]) => [n, `${r0(Math.min(M.front(a, t) * 1000, 200))} mm`]); } },
  ...Object.fromEntries(M.COND.map(([n, k, a, rho], i) => [`bar_${i}`, { text: `Uma barra de ${n}, com 200 mm de comprimento.`, facts: () => [['k', `${k} W/m K`], ['α', `${f(a * 1e6, 2)} mm²/s`]] }])),
  bubbles: { text: "Cada família de materiais como uma bolha das suas faixas de densidade e módulo.", facts: () => [] },
  beats: { text: "Bolhas acima da linha-guia: mais rígidas para o seu peso.", facts: s => { const c = M.guideAt(M.U(s, 'ashby')); return [["supera E/ρ = " + f(c, 0), M.ASHBY.filter(r => M.specific(r) > c).map(r => r[0]).join(', ')]]; } },
  guide: { text: "A linha-guia E/ρ = c, de inclinação 1 em escalas logarítmicas.", facts: s => [['c', f(M.guideAt(M.U(s, 'ashby')), 0)]] },
  supports: { text: "Apoios sob as extremidades de cada tubo.", facts: () => [['span', `${M.TUBE.L * 1000} mm`]] },
  tload: { text: "A mesma carga no meio de cada tubo; cada um se dobra o mesmo tanto (desenhado ampliado).", facts: () => [] },
  ...Object.fromEntries(M.TUBES.map(T => [`tube_${T.n}`, { text: `Um tubo de ${T.n}, com ${M.TUBE.D} mm de diâmetro.`, facts: () => [['E', `${T.E} GPa`], ['wall', `${f(T.t, 2)} mm`], ['mass', `${f(T.m * 1000, 0)} g`]] }])),
  massbars: { text: "A massa de cada tubo.", facts: () => M.TUBES.map(T => [T.n, `${f(T.m * 1000, 0)} g`]) },
  perkg: { text: "Energia incorporada e preço por quilograma (valores típicos aproximados).", facts: () => M.TUBES.map(T => [T.n, `${T.ee} MJ/kg, $${f(T.cost, 1)}/kg`]) },
  pertube: { text: "Por tubo: por quilograma vezes a massa do tubo.", facts: () => M.TUBES.map(T => [T.n, `${f(T.energy, 1)} MJ, $${f(T.price, 2)}`]) },
};
