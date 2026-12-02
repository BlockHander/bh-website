// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, k = M.k, Tn = M.TURN, P = M.PRINT, I = M.INJ, G = M.GLUE, C = M.CNC, Co = M.COST, Tk = M.TAKT, D = M.DFA;
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "Capítulo 8", title: "Fabricação e produção", sub: "como os projetos viram produtos",
    body: `
<p class="lede">Todo produto é feito por alguma combinação de três coisas: retirar material, acrescentá-lo ou conformá-lo, e depois unir as partes.</p>
<p>Este capítulo examina essas <b>técnicas de fabricação</b>: o <b>desbaste</b> (torneamento, fresagem, furação), a <b>adição</b> (impressão 3D), a <b>conformação</b> (fundição, moldagem por injeção, termoformagem a vácuo, extrusão) e a <b>união</b>, e como as máquinas <b>CNC</b> e o <b>CAD/CAM</b> ligam um modelo de computador à máquina.</p>
<p>Depois passa aos <b>sistemas de produção</b>: produção unitária, em lotes, em massa e contínua; como o custo por unidade cai com o volume, com um <b>ponto de equilíbrio</b> calculado; a produção <b>enxuta</b> (lean), o <b>just-in-time</b> e a <b>automação</b>. Termina com o <b>projeto para a fabricação</b>: projetar um produto para que seja fácil e barato de fazer e de montar.</p>`,
    cam: { target: [ST.wasting, 2.6, 0], az: 24, el: 16, dist: 48 }, lit: 'tool', look: {}, scene: 'wasting',
    fig: "Uma barra torneada em um torno",
  },
  {
    kicker: "A4.1 · IB Design Technology HL", title: "Subtrativos", sub: "retirar material",
    body: `
<p class="lede">Os processos de <b>desbaste</b> (subtrativos) dão forma a uma peça retirando material: serrar, furar, <b>tornear</b> em um torno, <b>fresar</b>, usinar com router, cortar a laser.</p>
${tbl(['process', "como corta", 'makes'], [["<b>torneamento</b>", "a peça gira; uma ferramenta avança ao longo dela", "peças redondas: eixos, pinos, botões"], ["<b>fresagem</b>", "uma fresa giratória com vários dentes se move sobre a peça fixa", "faces planas, rasgos, cavidades"], ["<b>furação</b>", "uma broca giratória penetra", 'holes'], ["<b>corte a laser</b>", "um feixe focalizado derrete ou queima uma linha", "perfis planos a partir de chapa"]])}
<p>Uma barra de alumínio de ${Tn.D0} mm torneada até ${Tn.D1} mm ao longo de ${Tn.L} mm perde</p>
<div class="eq">${tex(String.raw`V = \frac{\pi}{4}(${Tn.D0}^2 - ${Tn.D1}^2)\times${Tn.L} = ${k(Tn.Vcut)}\ \text{mm}^3`)}</div>
<p>${r0(Tn.frac * 100)}% desse comprimento de barra, em forma de <b>cavacos</b>. A ${Tn.n} rpm, a sua superfície passa pela ferramenta a π × ${Tn.D0 / 1000} m × ${Tn.n} = ${r0(Tn.v)} m/min, a velocidade de corte.</p>
<p>O desbaste é preciso, dá acabamentos finos e funciona em quase qualquer material sólido, a partir de barras fáceis de comprar. Mas é lento para formas complexas e desperdiça material (os cavacos de metal, ao menos, podem ser reciclados).</p>`,
    cam: { target: [ST.wasting, 2.8, 0], az: 16, el: 12, dist: 40 }, lit: 'swarf', look: {}, scene: 'wasting',
    fig: "Reduzindo uma barra no torno",
  },
  {
    kicker: "A4.1 · IB Design Technology HL", title: "Adição", sub: "construir camada por camada",
    body: `
<p class="lede">A <b>manufatura aditiva</b> (impressão 3D) constrói uma peça uma camada fina de cada vez a partir de um modelo CAD, colocando material só onde a peça precisa.</p>
${tbl(['process', "como funciona", 'materials'], [["<b>FDM</b>", "um bico aquecido extruda um fio de plástico", "PLA, ABS, PETG"], ["<b>SLA</b>", "um laser ou luz cura resina líquida", "resinas fotopoliméricas"], ["<b>SLS</b>", "um laser funde uma camada de pó", "náilon, pós metálicos"]])}
<p>O tempo de impressão é definido principalmente pelo número de camadas. Uma peça de ${P.h} mm de altura com camadas de ${P.layer} mm precisa de ${P.h} ÷ ${P.layer} = ${P.layers} camadas; a cerca de ${P.perLayer} s por camada</p>
<div class="eq">${tex(String.raw`t = ${P.layers}\times${P.perLayer}\ \text{s} = ${k(P.layers * P.perLayer)}\ \text{s} = ${f(P.time, 1)}\ \text{h}`)}</div>
<p>Reduzir à metade a altura da camada dobra o tempo, mas suaviza os degraus nas superfícies curvas.</p>
<p>A adição não precisa de ferramental, então cada peça pode ser diferente: é ideal para protótipos, peças únicas e formas internas complexas que não poderiam ser cortadas nem moldadas. É lenta por peça, as camadas tornam as peças mais fracas no sentido transversal a elas, e os acabamentos são mais ásperos que os da usinagem ou da moldagem.</p>`,
    cam: { target: [ST.additive, 3.2, 0], az: 24, el: 18, dist: 38 }, lit: 'printed', look: {}, scene: 'additive',
    fig: "Uma peça impressa camada por camada",
  },
  {
    kicker: "A4.1 · IB Design Technology HL", title: "Fundição e moldagem", sub: "material líquido que toma forma",
    body: `
<p class="lede">Os processos de <b>conformação</b> dão forma ao material sem retirar nada: derretem-no e o deixam solidificar em um molde, ou o amolecem e o prensam, sopram ou puxam até a forma.</p>
${tbl(['process', 'how', 'examples'], M.PROCESSES.slice(0, 4).map(([n, h, e]) => [`<b>${n}</b>`, h, e]))}
<p>A figura executa um ciclo de <b>moldagem por injeção</b>: o molde se fecha, a rosca injeta o plástico fundido, a peça esfria e solidifica, o molde se abre e pinos ejetam a peça. Um ciclo de ${I.cycle} s com um molde de ${I.cavities} cavidades produz</p>
<div class="eq">${tex(String.raw`\frac{3600\ \text{s}}{${I.cycle}\ \text{s}}\times${I.cavities} = ${k(I.perHour)}\ \text{parts an hour}`)}</div>
<p>O molde de aço é preciso e caro (de milhares a centenas de milhares de dólares), então a moldagem por injeção só compensa em grandes volumes; depois disso, as peças são baratas, precisas, saem prontas do molde e não exigem montagem de detalhes como presilhas e ressaltos.</p>`,
    cam: { target: [ST.molding - 3, 3, 0], az: 14, el: 12, dist: 50 }, lit: 'melt', look: {}, scene: 'molding',
    fig: "Um ciclo de moldagem por injeção",
  },
  {
    kicker: "A4.1 · IB Design Technology HL", title: "Termoformagem a vácuo e extrusão", sub: "chapas e perfis",
    body: `
${tbl(['process', 'how', 'examples'], M.PROCESSES.slice(4).map(([n, h, e]) => [`<b>${n}</b>`, h, e]))}
<p><b>Termoformagem a vácuo</b>: uma chapa de termoplástico (HIPS, PETG, acrílico) é presa, aquecida até amolecer, e a <b>forma</b> sobe contra ela; o ar é aspirado por baixo, puxando a chapa bem justa sobre a forma. As formas precisam de <b>ângulos de saída</b> (laterais inclinadas) e cantos arredondados para que a peça possa ser retirada, e formas profundas afinam a chapa. O ferramental é barato (pode ser até de madeira ou MDF), então serve a pequenos lotes de bandejas, embalagens e tampas.</p>
<p>A <b>extrusão</b> força o material por uma <b>fieira</b> com formato, como pasta de dente saindo do tubo, fazendo uma peça longa com a mesma seção transversal de ponta a ponta. Tubos de plástico, esquadrias de janelas, perfis de alumínio e vedações de borracha são extrudados e depois cortados no comprimento. É contínua: a ${M.EXT.speed} m por minuto, uma linha faz ${M.EXT.perHour} m por hora.</p>
<p>O <b>dobramento</b> e a <b>prensagem</b> também conformam chapas, sem calor (metais) ou com ele (dobra de acrílico em linha).</p>`,
    cam: { target: [ST.vacuum - 0.5, 3, 0], az: 18, el: 14, dist: 52 }, lit: 'sheet', look: {}, scene: 'vacuum',
    fig: "Termoformagem a vácuo e extrusão",
  },
  {
    kicker: "A4.1 · IB Design Technology HL", title: "União", sub: "permanente e temporária",
    body: `
${tbl(['method', 'type', 'notes'], M.JOINS.map(([n, t, d]) => [`<b>${n}</b>`, t, d]))}
<p>As juntas <b>permanentes</b> não podem ser desmontadas sem dano; as <b>temporárias</b> podem, para manutenção, atualização ou reciclagem no fim da vida do produto, e é por isso que os projetistas escolhem cada vez mais parafusos e presilhas em vez de cola.</p>
<p>Uma junta colada é projetada de modo que a cola trabalhe ao <b>cisalhamento</b> em uma grande área. Uma junta sobreposta com ${G.w} × ${G.l} mm de sobreposição e um epóxi que resiste a cerca de ${G.tau} MPa ao cisalhamento suporta</p>
<div class="eq">${tex(String.raw`F = \tau A = ${G.tau}\ \text{N/mm}^2\times(${G.w}\times${G.l})\ \text{mm}^2 = ${k(G.F)}\ \text{N}`)}</div>
<p>Dobrar a sobreposição dobra o valor. A cola é fraca ao <b>descolamento</b> (peel), então as juntas são projetadas para evitá-lo.</p>`,
    cam: { target: [ST.joining, 2.4, 0], az: 16, el: 18, dist: 50 }, lit: 'glue', look: {}, scene: 'joining',
    fig: "Um rebite, um parafuso e uma junta colada",
  },
  {
    kicker: "A4.1 · IB Design Technology HL", title: "CNC e CAD/CAM", sub: "do modelo à máquina",
    body: `
<p class="lede">O <b>CAD</b> (projeto assistido por computador) modela a peça. O software <b>CAM</b> (fabricação assistida por computador) converte o modelo em <b>trajetórias de ferramenta</b> e as escreve como <b>código G</b>, os movimentos numerados que segue uma máquina <b>CNC</b> (comando numérico computadorizado): fresadoras router, fresadoras, tornos, cortadoras a laser e impressoras 3D.</p>
<p>Uma linha como <code>G01 X200 Y0 Z−2 F${C.feed}</code> significa: mova-se em linha reta até X = 200, Y = 0 mm, a uma profundidade de 2 mm, com um avanço de ${C.feed} mm por minuto.</p>
<p>A figura usina um retângulo de ${C.w} × ${C.h} mm com ${C.depth} mm de profundidade, em passes de ${C.step} mm. Cada passe percorre o perímetro de ${C.per} mm:</p>
<div class="eq">${tex(String.raw`t = \frac{${C.depth}}{${C.step}}\times\frac{${C.per}\ \text{mm}}{${C.feed}\ \text{mm/min}} = ${C.passes}\times${f(C.per / C.feed, 1)} = ${f(C.time, 1)}\ \text{min}`)}</div>
<p>O CNC é preciso e <b>repetível</b>: a centésima peça é igual à primeira. Os programas podem ser editados e reutilizados, um operador pode cuidar de várias máquinas e formas complexas não exigem habilidade extra. As máquinas são caras, e a preparação e a programação levam tempo, então séries muito curtas de peças simples ainda podem ser feitas à mão.</p>`,
    cam: { target: [ST.cnc, 1.6, 0], az: 18, el: 40, dist: 40 }, lit: 'groove', look: {}, scene: 'cnc',
    fig: "Uma fresadora CNC cortando em passes",
  },
  {
    kicker: "B4.1 · IB Design Technology HL", title: "Escalas de produção", sub: "peça única, lote, massa, contínua",
    body: `
${tbl(['scale', "o que é", 'examples'], M.SCALES.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
<p>À medida que a escala aumenta, o custo de cada item cai, porque os custos fixos de ferramentas, máquinas e preparação são divididos entre mais itens; mas o sistema fica menos flexível.</p>
<ul>
<li><b>Unitária</b>: mão de obra qualificada, ferramentas de uso geral, custo alto por item, exatamente o que o cliente quer.</li>
<li><b>Em lotes</b>: gabaritos, modelos e moldes tornam cada lote mais rápido; a linha é reajustada entre os lotes, o que custa tempo parado.</li>
<li><b>Em massa</b>: máquinas dedicadas, linhas de produção e trabalho semiqualificado ou automatizado; investimento enorme, custo por item muito baixo.</li>
<li><b>Contínua</b>: as fábricas funcionam sem parar, porque parar e reiniciar um forno ou uma máquina de papel custa muito.</li>
</ul>`,
    cam: { target: [ST.scales - 1, 3.6, 0], az: 0, el: 12, dist: 54 }, lit: 's_mass', look: {}, scene: 'scales',
    fig: "Quatro escalas de produção",
  },
  {
    kicker: "B4.1 · IB Design Technology HL", title: "Custo e volume", sub: "um gráfico de ponto de equilíbrio",
    body: `
<p class="lede">Todo processo tem <b>custos fixos</b> (ferramental, preparação), pagos uma vez, e <b>custos variáveis</b> (material, tempo de máquina, mão de obra), pagos por cada peça. O custo por peça é</p>
<div class="eq">${tex(String.raw`\text{cost per part} = \frac{\text{fixed cost}}{n} + \text{variable cost}`)}</div>
<p>Tome uma carcaça de plástico (valores hipotéticos). <b>Impressão 3D</b>: cerca de $${Co.fdm[0]} para preparar e $${Co.fdm[1]} por peça. <b>Moldagem por injeção</b>: um molde de $${k(Co.inj[0])} e depois $${f(Co.inj[1], 2)} por peça. Com 100 peças, custam $${f(M.perUnit(Co.fdm, 100), 2)} e $${f(M.perUnit(Co.inj, 100), 2)} cada; com 5,000, $${f(M.perUnit(Co.fdm, 5000), 2)} e $${f(M.perUnit(Co.inj, 5000), 2)}. Elas se equilibram onde os totais são iguais:</p>
<div class="eq">${tex(String.raw`${Co.fdm[0]} + ${Co.fdm[1]}n = ${Co.inj[0]} + ${Co.inj[1]}n \;\Rightarrow\; n = \frac{${Co.inj[0]} - ${Co.fdm[0]}}{${Co.fdm[1]} - ${Co.inj[1]}} \approx ${k(Co.n)}`)}</div>
<p>a cerca de $${f(Co.c, 2)} por peça. Abaixo de cerca de ${k(Co.n)} peças, imprimir é mais barato; acima disso, a moldagem vence e fica cada vez mais barata, à medida que o custo do molde se dilui. É por isso que protótipos e pequenos lotes são impressos ou usinados, e as peças de produção em massa são moldadas.</p>`,
    cam: { target: [ST.breakeven, 4.6, 0], az: 0, el: 4, dist: 52 }, lit: 'beven', look: {}, scene: 'breakeven',
    fig: "Custo por peça em função do volume",
  },
  {
    kicker: "B4.1 · IB Design Technology HL", title: "Lean, JIT e automação", sub: "tornando a produção eficiente",
    body: `
<p class="lede">A <b>produção enxuta</b> (lean), do Sistema Toyota de Produção, elimina tudo o que acrescenta custo sem acrescentar valor. Ela nomeia sete desperdícios: ${M.WASTES.join(', ')}.</p>
<p>O <b>just-in-time</b> (JIT) entrega as peças quando são necessárias, e não a um depósito: pouco dinheiro fica preso em estoque e as falhas são vistas na hora, mas uma entrega atrasada para a linha. Os cartões <b>kanban</b> sinalizam quando mais peças são necessárias. O <b>takt time</b> ajusta o ritmo da linha à demanda:</p>
<div class="eq">${tex(String.raw`\text{takt} = \frac{\text{time available}}{\text{units needed}} = \frac{${Tk.shift}\times3600\ \text{s}}{${Tk.demand}} = ${r0(Tk.t)}\ \text{s per unit}`)}</div>
<p>A <b>automação</b> usa máquinas e <b>robôs</b> para trabalhos repetitivos, precisos, pesados ou perigosos: soldar carrocerias, pintar, paletizar. Os robôs trabalham dia e noite com qualidade constante, mas custam muito para comprar e programar e substituem alguns empregos; os <b>cobots</b> trabalham com segurança ao lado das pessoas. Na figura, um robô pega cada peça de uma esteira que traz uma exatamente quando ela é necessária e a coloca em um palete.</p>`,
    cam: { target: [ST.lean + 2.4, 2.4, -1.4], az: 30, el: 20, dist: 44 }, lit: 'robot', look: {}, scene: 'lean',
    fig: "Um robô pegando e posicionando",
  },
  {
    kicker: "C4.1 · IB Design Technology HL", title: "Projeto para manufatura", sub: "menos peças, montagem mais fácil",
    body: `
<p class="lede">O <b>projeto para a fabricação</b> (DfM) dá forma a um produto para que seja fácil e barato de fazer; o <b>projeto para a montagem</b> (DfA), para que seja rápido de montar. A maior parte do custo de um produto é definida pelas decisões tomadas na fase de projeto.</p>
<ul>
<li><b>Reduzir o número de peças</b>: combine peças; molde presilhas em vez de acrescentar parafusos.</li>
<li><b>Projetar para o processo</b>: ângulos de saída e espessura de parede uniforme para a moldagem; tamanhos de furo padronizados para a furação; formas que o processo escolhido consiga fazer.</li>
<li><b>Projetar para os materiais</b>: tamanhos padronizados de barras e chapas; menos materiais diferentes, o que também facilita a reciclagem.</li>
<li><b>Projetar para a montagem</b>: peças simétricas ou claramente chaveadas, que só encaixam de um jeito, detalhes autoposicionáveis, montagem em uma só direção (de cima para baixo).</li>
</ul>
<p>A caixa da figura (os tempos são estimativas típicas) tinha ${D.nBefore} peças e levava ${D.tBefore} s para ser montada. Redesenhada com encaixes por pressão moldados, tem ${D.nAfter} e leva ${D.tAfter} s. Com ${k(D.units)} unidades por ano, isso economiza</p>
<div class="eq">${tex(String.raw`\frac{(${D.tBefore} - ${D.tAfter})\ \text{s}\times${k(D.units)}}{3600} = ${k(D.hours)}\ \text{h} \approx \$${k(D.saving)}\ \text{at}\ \$${D.rate}/\text{h}`)}</div>
<p>O encaixe por pressão custa um molde mais complexo, pago uma vez. O projeto para a desmontagem faz também a pergunta oposta: ele pode ser desmontado para reparo e reciclagem?</p>`,
    cam: { target: [ST.dfm, 1.2, 0], az: 16, el: 18, dist: 50 }, lit: 'after', look: {}, scene: 'dfm',
    fig: "Oito peças redesenhadas como duas",
  },
];

export const PLATES = {
  lathe: { text: "Um torno: a placa prende e gira a peça.", facts: () => [['speed', `${Tn.n} rpm`], ["velocidade de corte", `${r0(Tn.v)} m/min`]] },
  bar: { text: `Uma barra de alumínio de ${Tn.D0} mm.`, facts: s => [['turned', `${r0(100 * M.cutAt(M.U(s, 'wasting')))}% de ${Tn.L} mm`]] },
  tool: { text: "A ferramenta de corte, avançando ao longo da barra giratória.", facts: () => [["profundidade de corte", `${(Tn.D0 - Tn.D1) / 2} mm`]] },
  swarf: { text: "Cavacos: o material cortado, em lascas. O desperdício do desbaste.", facts: () => [['removed', `${k(Tn.Vcut)} mm³`], ['share', `${r0(Tn.frac * 100)}%`]] },
  printer: { text: "Uma impressora 3D FDM.", facts: () => [['layer', `${P.layer} mm`]] },
  nozzle: { text: "O cabeçote de impressão percorre cada camada.", facts: s => [['layer', `${r0(P.layers * M.printAt(M.U(s, 'additive')))} of ${P.layers}`]] },
  printed: { text: "A peça, construída camada por camada.", facts: s => [['height', `${f(P.h * M.printAt(M.U(s, 'additive')), 1)} mm`], ["tempo de impressão", `${f(P.time, 1)} h`]] },
  barrel: { text: "O cilindro aquecido e a rosca: fundem e injetam.", facts: () => [] },
  mold: { text: "O molde de aço: duas metades.", facts: s => [['stage', M.stageAt(M.U(s, 'molding'))]] },
  melt: { text: "A peça moldada: plástico fundido solidificado na cavidade.", facts: () => [['cycle', `${I.cycle} s`], ["peças por hora", k(I.perHour)]] },
  ejector: { text: "Pinos extratores empurram a peça para fora.", facts: () => [] },
  former: { text: "A fôrma, com laterais com ângulo de saída.", facts: () => [] },
  sheet: { text: "A chapa de termoplástico: aquecida e depois puxada sobre a forma pelo vácuo.", facts: () => [] },
  heater: { text: "O aquecedor.", facts: () => [] },
  extrusion: { text: "Um perfil em U extrudado: um único perfil de ponta a ponta.", facts: () => [['speed', `${M.EXT.speed} m/min`], ["uma hora", `${M.EXT.perHour} m`]] },
  rivet: { text: "Um rebite: uma junta permanente.", facts: () => [] },
  bolt: { text: "Uma porca e um parafuso: uma junta temporária.", facts: () => [] },
  glue: { text: "Uma junta colada sobreposta, sob cisalhamento.", facts: () => [['area', `${f(G.A, 1)} mm²`], ['strength', `${k(G.F)} N`]] },
  stock: { text: "O material bruto, preso à mesa.", facts: () => [] },
  groove: { text: "O corte, aprofundado passe a passe.", facts: s => [['pass', `${Math.min(Math.floor(M.U(s, 'cnc') / 0.9 * C.passes), C.passes - 1) + 1} of ${C.passes}`], ['time', `${f(C.time, 1)} min`]] },
  spindle: { text: "O eixo-árvore e a fresa, movidos pelo código G.", facts: () => [['feed', `${C.feed} mm/min`]] },
  ...Object.fromEntries(M.SCALES.map(([n, d, e]) => [`s_${n}`, { text: `Produção ${cap(n)}: ${d}.`, facts: () => [['examples', e]] }])),
  c_fdm: { text: "Impressão 3D: custo fixo baixo, custo por peça alto.", facts: s => { const n = M.nAt(M.U(s, 'breakeven')); return [['parts', k(n)], ['each', `$${f(M.perUnit(Co.fdm, n), 2)}`]]; } },
  c_inj: { text: "Moldagem por injeção: custo fixo alto, custo por peça baixo.", facts: s => { const n = M.nAt(M.U(s, 'breakeven')); return [['parts', k(n)], ['each', `$${f(M.perUnit(Co.inj, n), 2)}`]]; } },
  beven: { text: "Ponto de equilíbrio: os dois custam o mesmo por peça.", facts: () => [['parts', k(Co.n)], ['each', `$${f(Co.c, 2)}`]] },
  volume: { text: "O volume considerado.", facts: s => [['parts', k(M.nAt(M.U(s, 'breakeven')))]] },
  robot: { text: "Um braço robótico industrial.", facts: () => [['takt', `${r0(Tk.t)} s`]] },
  conveyor: { text: "Uma esteira entregando peças just in time.", facts: () => [] },
  pallet: { text: "O palete que o robô carrega.", facts: () => [] },
  before: { text: "A carcaça original.", facts: () => D.before.map(([n, c, s]) => [`${c} × ${n}`, `${c * s} s`]) },
  after: { text: "Redesenhado para a montagem: encaixes por pressão moldados na base.", facts: () => [...D.after.map(([n, c, s]) => [`${c} × ${n}`, `${c * s} s`]), ["economizando um ano", `${k(D.hours)} h`]] },
};
