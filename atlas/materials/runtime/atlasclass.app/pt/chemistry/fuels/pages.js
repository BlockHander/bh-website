// The chapter, page by page (IB Chemistry Reactivity 1.3, energy from fuels): text on the left, and for the figure on
// the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 1) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);
const FU = M.FUELS, CH4 = FU.ch4, OCT = FU.oct, ETH = FU.eth, H2 = FU.h2, MEOH = FU.meoh;
const CO2 = "CO<sub>2</sub>", H2O = "H<sub>2</sub>O", O2 = "O<sub>2</sub>";
const ROW = k => `<tr><td>${FU[k].name}</td><td>${FU[k].f}</td><td>${f(FU[k].dHc, 0)}</td><td>${f(M.specE(k))}</td><td>${FU[k].rho ? f(M.densE(k)) : '–'}</td></tr>`;
const CO2KG = 1000 / CH4.M * M.M_CO2 / 1000;                               // kg CO₂ per kg methane
const OCT_L = 1000 * OCT.rho / OCT.M, OCT_CO2 = OCT_L * 8 * M.M_CO2 / 1000;   // mol per liter; kg CO₂ per liter

export const PAGES = [
  {
    kicker: "Capítulo 11", title: "Energia dos combustíveis", sub: "queimar, armazenar e converter energia química",
    body: `
      <p class="lede">Um combustível é uma substância que libera energia útil quando reage, geralmente com oxigênio. A maior parte da energia do mundo ainda vem da queima de compostos de carbono.</p>
      <p>Na figura, o metano, o principal componente do gás natural, queima. Com oxigênio suficiente, todo átomo de carbono acaba no dióxido de carbono e ${f(-CH4.dHc, 0)} kJ são liberados por mol de metano. Com pouco oxigênio, parte do carbono para no monóxido de carbono, e sai menos energia.</p>
      <p>Este capítulo, para o IB Chemistry, trata da combustão completa e incompleta, dos combustíveis fósseis, de como os combustíveis são comparados pela energia específica e pela densidade de energia, do dióxido de carbono que liberam, dos biocombustíveis feitos por fotossíntese e das células a combustível, que transformam a energia de um combustível em eletricidade sem queimá-lo.</p>`,
    cam: { target: [ST.burn + 0.3, -0.1, 0], az: 0, el: 6, dist: 28 }, lit: 'complete', look: {}, scene: 'burn',
    fig: "O metano queima",
  },
  {
    kicker: "Reactivity 1.3 · IB Chemistry", title: "Combustão completa e incompleta", sub: "onde o carbono vai parar",
    body: `
      <p class="lede">A combustão é a reação exotérmica de um combustível com o oxigênio. Quando um composto de carbono queima com muito oxigênio, a combustão é <b>completa</b>: os produtos são dióxido de carbono e água.</p>
      <div class="eq">${tex(String.raw`\text{CH}_4(g) + 2\,\text{O}_2(g) \rightarrow \text{CO}_2(g) + 2\,\text{H}_2\text{O}(l) \qquad \Delta H = ${t(CH4.dHc, 0)}\ \text{kJ mol}^{-1}`)}</div>
      <p>Com um suprimento limitado de oxigênio, a combustão é <b>incompleta</b>. O hidrogênio ainda vira água, mas parte do carbono fica como monóxido de carbono, CO, ou como o próprio carbono, C, visto como fuligem:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}2\,\text{CH}_4 + 3\,\text{O}_2 &\rightarrow 2\,\text{CO} + 4\,\text{H}_2\text{O} \\ \text{CH}_4 + \text{O}_2 &\rightarrow \text{C} + 2\,\text{H}_2\text{O}\end{aligned}`)}</div>
      <p>A combustão incompleta libera menos energia por mol de combustível, porque o carbono não é totalmente oxidado. <b>Exemplo.</b> O CO queima até CO<sub>2</sub> com ΔH = ${f(M.DHC_CO, 0)} kJ mol<sup>−1</sup>, então parar no CO abre mão dessa quantidade:</p>
      <div class="eq">${tex(String.raw`${f(-CH4.dHc, 0)} - ${f(-M.DHC_CO, 0)} = ${f(M.Q_CO, 0)}\ \text{kJ per mol CH}_4`)}</div>
      <p>Isso é ${f(100 * M.Q_CO / -CH4.dHc, 0)}% da energia. Parar na fuligem (o C queima com ΔH = ${f(M.DHC_C, 0)} kJ mol<sup>−1</sup>) deixa apenas ${f(M.Q_SOOT, 0)} kJ.</p>
      <p>Os produtos também importam. O monóxido de carbono é tóxico: liga-se à hemoglobina com mais força que o oxigênio e reduz o suprimento de oxigênio do sangue. Não tem cor nem cheiro. As partículas de fuligem danificam os pulmões e escurecem as superfícies. Ambos são sinais de que uma chama precisa de mais ar.</p>`,
    cam: { target: [ST.burn + 0.3, -0.1, 0], az: 0, el: 6, dist: 28 }, lit: 'incomplete', look: {}, scene: 'burn',
    fig: "Oxigênio suficiente e insuficiente",
  },
  {
    kicker: "Reactivity 1.3 · IB Chemistry", title: "Quanto oxigênio", sub: "balanceando equações de combustão",
    body: `
      <p class="lede">Para balancear uma equação de combustão, balanceie o carbono, depois o hidrogênio e, por último, o oxigênio, porque o O<sub>2</sub> aparece sozinho. Frações são permitidas para o O<sub>2</sub>, ou a equação inteira pode ser dobrada.</p>
      <p><b>Exemplo.</b> Octano, C<sub>8</sub>H<sub>18</sub>, um modelo para a gasolina. Oito carbonos dão 8CO<sub>2</sub>; dezoito hidrogênios dão 9H<sub>2</sub>O. Os produtos contêm 16 + 9 = 25 átomos de oxigênio, então 12½ O<sub>2</sub>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{C}_8\text{H}_{18} + 12\tfrac12\,\text{O}_2 &\rightarrow 8\,\text{CO}_2 + 9\,\text{H}_2\text{O} \\ \text{C}_8\text{H}_{18} + 8\tfrac12\,\text{O}_2 &\rightarrow 8\,\text{CO} + 9\,\text{H}_2\text{O} \\ \text{C}_8\text{H}_{18} + 4\tfrac12\,\text{O}_2 &\rightarrow 8\,\text{C} + 9\,\text{H}_2\text{O}\end{aligned}`)}</div>
      <p>A figura segue um modelo simples de uma chama com suprimento limitado: o oxigênio vai primeiro para o hidrogênio, depois transforma carbono em CO e só então CO em CO<sub>2</sub>. Abaixo de ${M.OCT_CO} mol de O<sub>2</sub> por mol de octano, parte do carbono fica como fuligem; entre ${M.OCT_CO} e ${M.OXY.hi}, CO e CO<sub>2</sub> dividem o carbono; em ${M.OXY.hi}, a combustão é completa.</p>
      <p>As chamas reais misturam os três produtos, mas a tendência é a mesma: quanto menos oxigênio, mais CO e fuligem. É por isso que motores e aquecedores são regulados para queimar com excesso de ar.</p>`,
    cam: { target: [ST.oxy, 0, 0], az: 0, el: 6, dist: 27 }, lit: 'oxMarker', look: {}, scene: 'oxy',
    fig: "Produtos em função do oxigênio fornecido",
  },
  {
    kicker: "Reactivity 1.3 · IB Chemistry", title: "Combustíveis fósseis", sub: "carvão, petróleo e gás natural",
    body: `
      <p class="lede">O carvão, o petróleo e o gás natural são <b>combustíveis fósseis</b>: restos de organismos soterrados há milhões de anos e transformados pelo calor e pela pressão sem ar. Eles armazenam energia que a fotossíntese captou da luz solar há muito tempo.</p>
      <ul><li>O <b>carvão</b> se formou a partir de plantas terrestres em pântanos. É sobretudo carbono, com um pouco de hidrogênio, oxigênio, enxofre e nitrogênio.</li>
      <li>O <b>petróleo bruto</b> se formou a partir de plâncton marinho. É uma mistura de hidrocarbonetos, separados por destilação fracionada em combustíveis como gasolina, querosene e diesel.</li>
      <li>O <b>gás natural</b> se formou do mesmo modo que o petróleo e é encontrado junto com ele. É sobretudo metano.</li></ul>
      <p>Eles são <b>não renováveis</b>: formam-se muito mais devagar do que os usamos. Suas vantagens são a alta energia específica, a facilidade de transporte (petróleo, gás) e a infraestrutura existente. Suas desvantagens são o CO<sub>2</sub> que liberam, a poluição como o SO<sub>2</sub> do enxofre do carvão e o CO da combustão incompleta, e os danos causados na extração.</p>
      <p>A razão entre átomos de hidrogênio e de carbono aumenta do carvão para o petróleo e para o gás. Mais da energia passa então a vir da formação de água em vez de CO<sub>2</sub>, e é por isso que o gás natural libera menos dióxido de carbono por megajoule (próximas páginas).</p>`,
    cam: { target: [ST.fossil, -0.5, 0], az: 0, el: 6, dist: 27 }, lit: 'gas', look: {}, scene: 'fossil',
    fig: "Três combustíveis fósseis",
  },
  {
    kicker: "Reactivity 1.3 · IB Chemistry", title: "Energia específica e densidade de energia", sub: "por quilograma e por litro",
    body: `
      <p class="lede">Dois números comparam os combustíveis. A <b>energia específica</b> é a energia liberada por unidade de massa; a <b>densidade de energia</b> é a energia liberada por unidade de volume.</p>
      <div class="eq">${tex(String.raw`\text{specific energy} = \frac{\text{energy released}}{\text{mass of fuel}} \qquad \text{energy density} = \frac{\text{energy released}}{\text{volume of fuel}}`)}</div>
      <p><b>Exemplo.</b> Octano: ΔH<sub>c</sub> = ${f(OCT.dHc, 0)} kJ mol<sup>−1</sup>, <i>M</i> = ${f(OCT.M, 2)} g mol<sup>−1</sup>, densidade ${OCT.rho} g cm<sup>−3</sup>.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{specific energy} &= \frac{${f(-OCT.dHc, 0)}\ \text{kJ}}{${f(OCT.M, 2)}\ \text{g}} = ${f(M.specE('oct'), 1)}\ \text{kJ g}^{-1} = ${f(M.specE('oct'), 1)}\ \text{MJ kg}^{-1} \\ \text{energy density} &= ${f(M.specE('oct'), 1)}\ \text{MJ kg}^{-1} \times ${OCT.rho}\ \text{kg L}^{-1} = ${f(M.densE('oct'), 1)}\ \text{MJ L}^{-1}\end{aligned}`)}</div>
      <table class="data"><tr><th>combustível</th><th></th><th>ΔH<sub>c</sub> (kJ mol<sup>−1</sup>)</th><th>MJ kg<sup>−1</sup></th><th>MJ L<sup>−1</sup></th></tr>${M.SCAT.map(ROW).join('')}</table>
      <p>O hidrogênio tem de longe a maior energia específica, ${f(M.specE('h2'), 0)} MJ kg<sup>−1</sup>, mas mesmo liquefeito a −253 °C ele é tão leve (${H2.rho} g cm<sup>−3</sup>) que sua densidade de energia é de apenas ${f(M.densE('h2'), 1)} MJ L<sup>−1</sup>, menos de um terço da do octano. O metano é contado aqui como gás natural liquefeito; como gases, ambos teriam valores várias centenas de vezes menores por litro.</p>
      <p>A energia específica importa onde a massa é cara, como em aviões e foguetes; a densidade de energia importa onde o espaço é limitado, como no tanque de um carro. O etanol e o metanol já contêm oxigênio, então liberam menos por grama do que os hidrocarbonetos.</p>`,
    cam: { target: [ST.energy, -0.7, 0], az: 0, el: 6, dist: 29 }, lit: 'scatMarker', look: {}, scene: 'energy',
    fig: "Por quilograma e por litro",
  },
  {
    kicker: "Reactivity 1.3 · IB Chemistry", title: "Dióxido de carbono e clima", sub: "o carbono de todo combustível vai para algum lugar",
    body: `
      <p class="lede">Todo átomo de carbono de um combustível que queima por completo vira uma molécula de CO<sub>2</sub>. Queimar combustíveis fósseis devolve à atmosfera, em décadas, carbono que ficou soterrado por milhões de anos.</p>
      <p><b>Exemplo.</b> Queimando 1.00 kg de metano:</p>
      <div class="eq">${tex(String.raw`n = \frac{1000}{${f(CH4.M, 2)}} = ${f(1000 / CH4.M, 1)}\ \text{mol} \qquad m_{\text{CO}_2} = ${f(1000 / CH4.M, 1)} \times ${f(M.M_CO2, 2)} = ${f(CO2KG * 1000, 0)}\ \text{g}`)}</div>
      <p>Então cada quilograma de metano produz ${f(CO2KG, 2)} kg de CO<sub>2</sub>: mais que a sua própria massa, porque o oxigênio vem do ar. Um litro de octano (${f(OCT_L, 2)} mol) produz ${f(OCT_CO2, 2)} kg.</p>
      <p>Para comparar os combustíveis de forma justa, divida pela energia liberada. A figura mostra gramas de CO<sub>2</sub> por megajoule: carvão (considerado como carbono) ${f(M.co2PerMJ('c'), 0)}, petróleo (como octano) ${f(M.co2PerMJ('oct'), 0)}, gás natural (metano) ${f(M.co2PerMJ('ch4'), 0)}. Quanto mais hidrogênio por carbono, menos CO<sub>2</sub> por unidade de energia.</p>
      <p>O CO<sub>2</sub> é um gás de efeito estufa: absorve a radiação infravermelha emitida pela superfície da Terra. Sua concentração subiu de cerca de ${M.CO2_PRE} ppm antes da industrialização para ${f(M.CO2_2023, 0)} ppm (2023), principalmente pela queima de combustíveis fósseis, e a absorção extra está aquecendo o clima. O metano, liberado por vazamentos de poços e gasodutos de gás, é um gás de efeito estufa mais potente por molécula que o CO<sub>2</sub>.</p>`,
    cam: { target: [ST.fossil, -0.3, 0], az: 0, el: 6, dist: 26 }, lit: 'co2Bars', look: {}, scene: 'fossil',
    fig: "Dióxido de carbono por megajoule",
  },
  {
    kicker: "Reactivity 1.3 · IB Chemistry", title: "Biocombustíveis", sub: "combustível feito com a luz solar deste ano",
    body: `
      <p class="lede">Um <b>biocombustível</b> é feito de matéria viva, como plantações, madeira ou resíduos. Sua energia veio da luz solar por meio da fotossíntese, recentemente e não há milhões de anos.</p>
      <div class="eq">${tex(String.raw`6\,\text{CO}_2 + 6\,\text{H}_2\text{O} \xrightarrow{\text{light}} \text{C}_6\text{H}_{12}\text{O}_6 + 6\,\text{O}_2`)}</div>
      <p>A clorofila absorve a luz; a energia fica armazenada na glicose. As leveduras então fermentam a glicose em etanol, sem oxigênio:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{C}_6\text{H}_{12}\text{O}_6 &\rightarrow 2\,\text{C}_2\text{H}_5\text{OH} + 2\,\text{CO}_2 \\ \text{C}_2\text{H}_5\text{OH} + 3\,\text{O}_2 &\rightarrow 2\,\text{CO}_2 + 3\,\text{H}_2\text{O}\end{aligned}`)}</div>
      <p>Siga o carbono na figura. Seis moléculas de CO<sub>2</sub> entram em uma glicose; a fermentação devolve duas, e a queima das duas moléculas de etanol devolve quatro. Em princípio, o combustível é <b>neutro em carbono</b>: devolve o que a planta absorveu.</p>
      <p>Na prática, cultivar, colher, fertilizar, fermentar e destilar gastam energia, muitas vezes de combustíveis fósseis, então a economia é menor. As culturas para biocombustíveis também competem com as de alimentos por terra e água. O biodiesel e o biogás (metano de resíduos em decomposição) são outros biocombustíveis. A energia específica do etanol, ${f(M.specE('eth'))} MJ kg<sup>−1</sup>, é menor que a da gasolina, então ele costuma ser misturado a ela.</p>`,
    cam: { target: [ST.bio, -0.4, 0], az: 0, el: 6, dist: 31 }, lit: 'carbons', look: {}, scene: 'bio',
    fig: "Carbono do ar e de volta",
  },
  {
    kicker: "Reactivity 1.3 · IB Chemistry", title: "Células a combustível", sub: "eletricidade a partir de um combustível, sem chama",
    body: `
      <p class="lede">Uma <b>célula a combustível</b> converte a energia química de um combustível diretamente em energia elétrica. O combustível e o oxidante são fornecidos continuamente e reagem em eletrodos separados, então nunca queimam.</p>
      <p>Em uma célula a combustível de hidrogênio com eletrólito ácido (uma membrana de troca de prótons), o hidrogênio é oxidado no <b>ânodo</b> (negativo) e o oxigênio é reduzido no <b>cátodo</b> (positivo):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{anode:}\quad \text{H}_2 &\rightarrow 2\,\text{H}^+ + 2\,e^- \\ \text{cathode:}\quad \text{O}_2 + 4\,\text{H}^+ + 4\,e^- &\rightarrow 2\,\text{H}_2\text{O} \\ \text{overall:}\quad 2\,\text{H}_2 + \text{O}_2 &\rightarrow 2\,\text{H}_2\text{O}\end{aligned}`)}</div>
      <p>Os elétrons percorrem o circuito externo, realizando trabalho na lâmpada; os íons H<sup>+</sup> atravessam a membrana. Com um eletrólito alcalino, são os íons OH<sup>−</sup> que transportam a carga: H<sub>2</sub> + 2OH<sup>−</sup> → 2H<sub>2</sub>O + 2e<sup>−</sup> e O<sub>2</sub> + 2H<sub>2</sub>O + 4e<sup>−</sup> → 4OH<sup>−</sup>.</p>
      <p>O único produto é água: ${f(M.H2O_PER_KG_H2, 2)} kg dela para cada quilograma de hidrogênio. Uma célula a combustível é mais eficiente do que queimar o combustível em um motor, que transforma boa parte da energia em calor perdido. Mas a maior parte do hidrogênio ainda é produzida a partir de gás natural, e ele é difícil de armazenar, como mostra a sua densidade de energia.</p>`,
    cam: { target: [ST.cell, 3.1, 0], az: 0, el: 6, dist: 22 }, lit: 'circuit', look: {}, scene: 'cell',
    fig: "Uma célula a combustível de hidrogênio",
  },
  {
    kicker: "Reactivity 1.3 · IB Chemistry", title: "A célula a combustível de metanol", sub: "um combustível líquido, seis elétrons por molécula",
    body: `
      <p class="lede">Uma célula a combustível de metanol direto usa um combustível líquido, mais fácil de armazenar e transportar que o hidrogênio. O metanol reage com a água no ânodo:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{anode:}\quad \text{CH}_3\text{OH} + \text{H}_2\text{O} &\rightarrow \text{CO}_2 + 6\,\text{H}^+ + 6\,e^- \\ \text{cathode:}\quad \tfrac32\,\text{O}_2 + 6\,\text{H}^+ + 6\,e^- &\rightarrow 3\,\text{H}_2\text{O} \\ \text{overall:}\quad \text{CH}_3\text{OH} + \tfrac32\,\text{O}_2 &\rightarrow \text{CO}_2 + 2\,\text{H}_2\text{O}\end{aligned}`)}</div>
      <p>Para escrever a semirreação do ânodo, balanceie o carbono, acrescente água para balancear o oxigênio, acrescente H<sup>+</sup> para balancear o hidrogênio e depois acrescente elétrons para balancear a carga. O carbono vai do estado de oxidação −2 no metanol a +4 no CO<sub>2</sub>: seis elétrons por molécula, contra dois por H<sub>2</sub>.</p>
      <p><b>Exemplo.</b> 1.00 mol de metanol faz passar ${M.E_PER.meoh} mol de elétrons, uma carga de ${M.E_PER.meoh} × ${M.F} = ${(M.E_PER.meoh * M.F / 1e5).toFixed(2)} × 10<sup>5</sup> C, pelo circuito.</p>
      <p>Ao contrário de uma célula de hidrogênio, uma célula de metanol emite CO<sub>2</sub>. Sua reação global é a mesma que a da queima do metanol, então ela libera no máximo ${f(-MEOH.dHc, 0)} kJ por mol, e em uma célula boa parte disso na forma de energia elétrica em vez de calor.</p>`,
    cam: { target: [ST.cell, -3.7, 0], az: 0, el: 6, dist: 22 }, lit: 'meohCell', look: {}, scene: 'cell',
    fig: "Uma célula a combustível de metanol",
  },
];

const T0 = s => M.tOf(s, 'oxy'), x0 = s => M.oxyX(T0(s));
export const PLATES = {
  complete: { text: "Uma molécula de metano e duas de oxigênio: suas ligações se rompem e os átomos se reagrupam como dióxido de carbono e duas moléculas de água.", facts: () => [['ΔH', `${f(CH4.dHc, 0)} kJ por mol de CH₄`], ["o carbono termina em", 'CO₂']] },
  incomplete: { text: "Duas moléculas de metano e apenas três de oxigênio: o carbono para no monóxido de carbono.", facts: () => [['released', `${f(M.Q_CO, 0)} kJ por mol de CH₄`], ["o carbono termina em", 'CO']] },
  heatOut: { text: "A energia liberada, desenhada por mol de metano queimado: menor na combustão incompleta.", facts: () => [['complete', `${f(-CH4.dHc, 0)} kJ`], ["em CO", `${f(M.Q_CO, 0)} kJ`], ["em fuligem", `${f(M.Q_SOOT, 0)} kJ`]] },
  sootC: { text: "Mols de carbono que sobram como fuligem por mol de octano: todos os 8 com 4½ mol de O₂, nenhum a partir de 8½.", facts: s => [['now', f(M.soot(x0(s)), 2)]] },
  coC: { text: "Mols de monóxido de carbono: com pico de 8 quando se fornecem 8½ mol de O₂.", facts: s => [['now', f(M.co(x0(s)), 2)]] },
  co2C: { text: "Mols de dióxido de carbono: subindo de 8½ mol de O₂ até 8 com 12½, combustão completa.", facts: s => [['now', f(M.co2(x0(s)), 2)]] },
  oxMarker: { text: "O oxigênio fornecido por mol de octano, variando de 4½ a 12½ e voltando.", facts: s => [['O₂', `${f(x0(s), 2)} mol`], ["C, CO, CO₂", `${f(M.soot(x0(s)), 1)}, ${f(M.co(x0(s)), 1)}, ${f(M.co2(x0(s)), 1)} mol`]] },
  coal: { text: "Carvão: formado de plantas soterradas em pântanos; sobretudo carbono.", facts: () => [["considerado como", "carbono, ΔHc −394 kJ/mol"], ["energia específica", `${f(M.specE('c'))} MJ/kg`]] },
  oil: { text: "Petróleo bruto: uma mistura de hidrocarbonetos de plâncton marinho, separados por destilação fracionada.", facts: () => [["considerado como", "octano, C₈H₁₈"], ["energia específica", `${f(M.specE('oct'))} MJ/kg`]] },
  gas: { text: "Gás natural: sobretudo metano, muitas vezes encontrado com o petróleo.", facts: () => [["considerado como", "metano, CH₄"], ["energia específica", `${f(M.specE('ch4'))} MJ/kg`]] },
  co2Bars: { text: "Gramas de CO₂ liberados por megajoule de calor: o carbono em um mol de combustível × 44.01 g, dividido pela energia que ele libera.", facts: () => M.FOSSIL.map(F => [F.name, `${f(M.co2PerMJ(F.key), 1)} g/MJ`]) },
  fuelDots: { text: "Cinco combustíveis, situados pela energia específica (na horizontal) e pela densidade de energia (na vertical), como líquidos.", facts: () => M.SCAT.map(k => [FU[k].name, `${f(M.specE(k))} MJ/kg, ${f(M.densE(k))} MJ/L`]) },
  densLine: { text: "Uma reta pela origem e pelo combustível: sua inclinação é a densidade do combustível, já que MJ/L = MJ/kg × kg/L.", facts: s => { const k = M.scatNow(M.tOf(s, 'energy')); return [['density', `${FU[k].rho} kg/L`]]; } },
  scatMarker: { text: "O combustível em que o marcador está agora.", facts: s => { const k = M.scatNow(M.tOf(s, 'energy')); return [['fuel', `${FU[k].name}, ${FU[k].f.replace(/<\/?sub>/g, '')}`], ['ΔHc', `${f(FU[k].dHc, 0)} kJ/mol`], ["energia específica", `${f(M.specE(k))} MJ/kg`], ["densidade de energia", `${f(M.densE(k))} MJ/L (${FU[k].as})`]]; } },
  plant: { text: "Fotossíntese: energia da luz armazenada na glicose, produzida a partir de CO₂ e água.", facts: () => [['equation', "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂"]] },
  fermenter: { text: "Fermentação por leveduras, sem oxigênio: glicose em etanol, liberando dois dos seis carbonos como CO₂.", facts: () => [['equation', "C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂"]] },
  burner: { text: "A queima do etanol devolve os outros quatro carbonos como CO₂.", facts: () => [['equation', "C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O"], ['ΔHc', `${f(ETH.dHc, 0)} kJ/mol`]] },
  carbons: { text: "Seis átomos de carbono, acompanhados ao longo do ciclo. Os oxigênios vermelhos mostram quando um carbono está no CO₂.", facts: s => [['stage', M.BIO_STAGES[M.bioStage(M.tOf(s, 'bio'))]], ["absorvido, devolvido", '6, 2 + 4']] },
  h2Cell: { text: "Uma célula a combustível de hidrogênio: dois eletrodos de cada lado de uma membrana.", facts: () => [["ânodo (−)", "H₂ → 2H⁺ + 2e⁻"], ["cátodo (+)", "O₂ + 4H⁺ + 4e⁻ → 2H₂O"]] },
  meohCell: { text: "Uma célula a combustível de metanol direto: metanol e água entram no ânodo, CO₂ sai.", facts: () => [["ânodo (−)", "CH₃OH + H₂O → CO₂ + 6H⁺ + 6e⁻"], ["cátodo (+)", "1½O₂ + 6H⁺ + 6e⁻ → 3H₂O"]] },
  circuit: { text: "Os elétrons liberados no ânodo fluem pelo circuito externo, acendendo a lâmpada, até o cátodo.", facts: () => [["por H₂", `${M.E_PER.h2} e⁻`], ["por CH₃OH", `${M.E_PER.meoh} e⁻`]] },
  membrane: { text: "O eletrólito: leva os íons H⁺ do ânodo ao cátodo e bloqueia os elétrons, que precisam dar a volta pelo circuito.", facts: () => [['carries', "H⁺ (ácido), ou OH⁻ no sentido contrário (alcalino)"]] },
  fuelIn: { text: "O combustível chega ao ânodo e o oxigênio ao cátodo, continuamente, enquanto a célula funciona.", facts: () => [] },
  products: { text: "A água sai pelo cátodo; uma célula de metanol também emite CO₂ no ânodo.", facts: () => [["água por kg de H₂", `${f(M.H2O_PER_KG_H2, 2)} kg`]] },
};
