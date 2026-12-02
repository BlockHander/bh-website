// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => Math.round(x).toLocaleString('en-US');
const pct = x => `${Math.round(x * 100)}%`;
const GJ = x => Math.round(M.GJ(x));
const P = M.PERCAP, D = M.DAM, B = M.BULB, H = M.HEAT;
const mixRow = M.MIX.map(m => `<tr><td>${m.name}</td><td>${m.ej}</td><td>${F(100 * m.ej / M.MIX_TOTAL)}%</td></tr>`).join('');
const resTable = ['oil', 'gas', 'coal'].map(f => `<tr><td>${f === 'gas' ? "gás natural" : f}</td>${M.RESERVES[f].slice(0, 3).map(([n, s]) => `<td>${n} ${F(s)}%</td>`).join('')}</tr>`).join('');
const rankRows = M.RANKS.slice(1).map(r => `<tr><td>${r.name}</td><td>${r.c ? `${r.c[0]}–${r.c[1]}%` : "menor que o carvão"}</td><td>${r.note}</td></tr>`).join('');
const incKwh = M.kwhYear(B.inc), ledKwh = M.kwhYear(B.led);

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Recursos energéticos e consumo", sub: "de onde vem nossa energia e quanto ela custa",
    body: `
      <p class="lede">Quase tudo o que as pessoas fazem funciona com energia: calor para as casas, combustível para os veículos, eletricidade para a luz e as máquinas. Esta unidade pergunta de onde vem essa energia e o que usá-la faz ao meio ambiente.</p>
      <p>A coluna da figura é a energia primária do mundo em 2023, ${M.MIX_TOTAL} EJ, em escala. Petróleo, carvão e gás natural, os blocos escuros, forneceram cerca de ${pct(M.FOSSIL_SHARE)} dela. As barras mostram como ela é repartida de modo desigual: uma pessoa nos Estados Unidos usa cerca de ${Math.round(P[0].y1 / P[3].y1)} vezes mais que uma pessoa na Índia.</p>
      <p>O capítulo começa com a diferença entre recursos não renováveis e renováveis e como o mundo os usa. Depois acompanha cada fonte por vez: combustíveis fósseis e como são extraídos e queimados, fissão nuclear, biomassa, energia solar, hidrelétrica, geotérmica, células de combustível de hidrogênio e energia eólica, cada uma com suas vantagens e desvantagens. Termina com a fonte mais barata de todas: a energia que não se usa.</p>`,
    cam: { target: [ST.use - 0.3, 0.2, 0], az: 0, el: 4, dist: 40 }, lit: 'mix', look: {}, scene: 'use',
    fig: "A energia do mundo",
  },
  {
    kicker: '6.1', title: "Recursos renováveis e não renováveis", sub: "um estoque fixo, ou um fluxo que se repõe",
    body: `
      <p class="lede">Um recurso energético é <b>não renovável</b> se existe em quantidade fixa e não pode ser reposto na escala de tempo humana. É <b>renovável</b> se processos naturais o repõem na taxa em que o usamos, ou perto dela.</p>
      <p><b>Não renováveis.</b> Carvão, petróleo e gás natural se formaram de organismos soterrados por milhões de anos; o urânio foi produzido em estrelas antes de a Terra se formar. Depois de queimada ou dividida, a energia que continham se foi, transformada em calor e resíduos. Na figura, ${M.STOCK.mined} dos ${M.STOCK.blocks} blocos de carvão da camada são minerados em um ciclo: a camada só diminui.</p>
      <p><b>Renováveis.</b> Alguns recursos renováveis são <b>inesgotáveis</b>: luz solar, vento, água em movimento, marés e o calor interno da Terra existem quer os usemos ou não. Outros são <b>esgotáveis</b>: a madeira e outras biomassas voltam a crescer, mas só se as colhermos mais devagar do que crescem. O bosque da figura perde uma árvore por vez e a vê crescer de novo antes que a próxima seja cortada, então se mantém estável. Cortado mais rápido do que cresce, se esgotaria como o carvão.</p>
      <table class="data">
        <tr><th>tipo</th><th>exemplos</th><th>o que o limita</th></tr>
        <tr><td>não renovável</td><td>carvão, petróleo, gás natural, urânio</td><td>a quantidade fixa no subsolo</td></tr>
        <tr><td>renovável, esgotável</td><td>madeira, lavouras para etanol, outras biomassas</td><td>a taxa de rebrota</td></tr>
        <tr><td>renovável, inesgotável</td><td>solar, eólica, hidrelétrica, das marés, geotérmica</td><td>onde e quando está disponível</td></tr>
      </table>
      <p>A energia nuclear conta como não renovável porque seu combustível, o urânio, é extraído de um estoque fixo.</p>`,
    cam: { target: [ST.stock, 0.4, 0], az: 10, el: 12, dist: 42 }, lit: 'mined', look: {}, scene: 'stock',
    fig: "Estoque e fluxo",
  },
  {
    kicker: '6.2', title: "Consumo global de energia", sub: "quem usa quanto, e de quê",
    body: `
      <p class="lede">O uso de energia não é repartido por igual. As pessoas de países desenvolvidos usam, cada uma, muitas vezes mais energia do que as de países em desenvolvimento, e a maior parte da energia do mundo ainda vem de combustíveis fósseis.</p>
      <table class="data">
        <tr><th>energia primária por pessoa</th><th>${M.YEARS[0]}</th><th>${M.YEARS[1]}</th></tr>
        ${P.map(p => `<tr><td>${p.name}</td><td>${GJ(p.y0)} GJ</td><td>${GJ(p.y1)} GJ</td></tr>`).join('')}
      </table>
      <p>(Our World in Data, a partir do Energy Institute Statistical Review.) Em ${M.YEARS[1]}, um americano usou cerca de ${Math.round(P[0].y1 / P[3].y1)} vezes mais energia que uma pessoa na Índia. O uso por pessoa caiu nos Estados Unidos e na Alemanha à medida que suas economias passaram para os serviços e ficaram mais eficientes. Na China, aumentou cerca de ${F(P[2].y1 / P[2].y0, 1)} vezes, quase até o nível da Alemanha.</p>
      <p><b>O desenvolvimento aumenta a demanda.</b> À medida que os países em desenvolvimento se industrializam, constroem fábricas, redes elétricas e estradas e compram carros e eletrodomésticos, e seu uso de energia, em grande parte de combustíveis fósseis, sobe. Conforme o mundo se industrializa, a demanda total aumenta: a energia primária mundial chegou a um recorde de ${M.MIX_TOTAL} EJ (exajoules, 10<sup>18</sup> J) em 2023, cerca de ${M.WORLD_GJ} GJ por pessoa.</p>
      <table class="data">
        <tr><th>mundo, 2023</th><th>EJ</th><th>parcela</th></tr>${mixRow}
      </table>
      <p>Petróleo, carvão e gás natural juntos forneceram cerca de ${pct(M.FOSSIL_SHARE)} (Energy Institute, 2024).</p>
      <p><b>O que as pessoas escolhem.</b> Quais fontes um país usa, e como, depende da <b>disponibilidade</b> (carvão na China e na Índia, energia hidrelétrica na Noruega e no Brasil), do <b>preço</b> e da <b>regulamentação do governo</b>: subsídios, impostos, padrões de eficiência e limites à poluição.</p>`,
    cam: { target: [ST.use - 0.3, 0.2, 0], az: 0, el: 4, dist: 40 }, lit: 'developing', look: {}, scene: 'use',
    fig: "Uso de energia por pessoa",
  },
  {
    kicker: '6.3', title: "Tipos de combustível e usos", sub: "lenha, turfa, carvão, petróleo e gás",
    body: `
      <p class="lede">Um combustível armazena energia química que é liberada como calor quando ele queima. Qual combustível as pessoas usam depende do que está disponível, do que custa e do uso que terá.</p>
      <p>A <b>lenha</b> é queimada como lenha ou como <b>carvão vegetal</b> (madeira aquecida com pouco ar, de modo que a maior parte do que resta é carbono). É muito usada em países em desenvolvimento porque é fácil de obter, muitas vezes de graça para quem a recolhe.</p>
      <p>A <b>turfa</b> é matéria vegetal parcialmente decomposta de pântanos encharcados, onde pouco oxigênio impede que ela apodreça por completo. Seca, queima.</p>
      <p><b>Carvão mineral.</b> Soterrada mais fundo sob mais sedimento, a turfa é comprimida e aquecida. A água e outros compostos são expulsos e o carbono se concentra: linhito, depois carvão sub-betuminoso e betuminoso, depois antracito. Calor, pressão e profundidade do soterramento definem o tipo. O carvão de categoria mais alta tem mais carbono e libera mais calor por quilograma.</p>
      <table class="data">
        <tr><th>estágio</th><th>carbono (EIA)</th><th></th></tr>${rankRows}
      </table>
      <p>O <b>gás natural</b> é composto sobretudo de metano (CH<sub>4</sub>). É o combustível fóssil de queima mais limpa: libera menos CO<sub>2</sub> por unidade de energia que o carvão ou o petróleo, e quase nenhum enxofre ou material particulado.</p>
      <p>O <b>petróleo bruto</b> é refinado em combustíveis para usos específicos: gasolina e diesel para veículos, querosene de aviação, óleo de aquecimento e asfalto. Também pode ser recuperado de <b>areias betuminosas</b>, uma mistura de argila, areia, água e <b>betume</b> (um óleo pesado, semelhante a piche), como em Alberta, no Canadá; extraí-lo exige muita energia e água e devasta a terra.</p>
      <p>A <b>cogeração</b> usa um combustível para produzir eletricidade e calor útil: o calor residual de uma usina aquece prédios próximos ou uma fábrica em vez de ser descartado.</p>`,
    cam: { target: [ST.coal + 0.2, 0.4, 0], az: -6, el: 8, dist: 36 }, lit: 'burial', look: {}, scene: 'coal',
    fig: "Carvão a partir de matéria vegetal",
  },
  {
    kicker: '6.4', title: "Distribuição dos recursos energéticos naturais", sub: "por que o petróleo, o gás e o carvão estão onde estão",
    body: `
      <p class="lede">Carvão, petróleo bruto, gás natural e minérios metálicos não estão espalhados por igual pela Terra. Onde ocorrem depende da <b>história geológica</b> de cada região.</p>
      <p>O <b>petróleo e o gás</b> se formam de plâncton soterrado na lama do fundo do mar. Ao longo de milhões de anos, o calor em profundidade “cozinha” a matéria orgânica dessa <b>rocha geradora</b> até virar petróleo e gás. Mais leves que a água, eles <b>migram</b> para cima através de rocha porosa até que algo os detenha. Na figura, o petróleo (vermelho) sobe do xisto, entra em arenito poroso e sobe pela dobra até a crista, retido ali por uma <b>rocha selante</b> impermeável: uma <b>armadilha</b>. O gás se acumula no alto, depois o petróleo, depois a água.</p>
      <p>Assim, o petróleo só é encontrado onde quatro coisas se juntaram: um mar antigo rico em vida, soterramento fundo o bastante para cozinhá-lo, rocha porosa para guardá-lo e um selo acima. O carvão precisa de pântanos antigos soterrados fundo. Os minérios se formam onde o magma ou a água quente em circulação concentraram metais.</p>
      <table class="data">
        <tr><th>reservas comprovadas, fim de 2020</th><th colspan="3">maiores parcelas do mundo</th></tr>${resTable}
      </table>
      <p>(BP Statistical Review of World Energy, 2021.) Só o Oriente Médio detinha ${F(M.MIDEAST_OIL)}% do petróleo comprovado do mundo. A distribuição desigual molda o comércio e a política: países sem reservas precisam importar, e os preços oscilam com os acontecimentos nos países exportadores.</p>`,
    cam: { target: [ST.trap + 1.6, -0.8, 0], az: 10, el: 8, dist: 40 }, lit: 'migrate', look: {}, scene: 'trap',
    fig: "Uma armadilha de petróleo e gás",
  },
  {
    kicker: '6.5', title: "Combustíveis fósseis", sub: "extração, combustão e eletricidade",
    body: `
      <p class="lede">Queimar um combustível fóssil é uma reação química com oxigênio que libera energia e produz dióxido de carbono e água. Para o metano:</p>
      <div class="eq">${tex(String.raw`\mathrm{CH_4 + 2\,O_2 \rightarrow CO_2 + 2\,H_2O}`)}</div>
      <p>Cada mol de metano queimado libera ${M.CH4_KJ} kJ.</p>
      <p><b>Eletricidade a partir do calor.</b> Em uma usina, o combustível queima sob uma caldeira. O calor transforma água em vapor a alta pressão, o vapor gira uma <b>turbina</b> e a turbina move um <b>gerador</b> que produz eletricidade. Depois o vapor é resfriado de volta a água em um condensador e bombeado de novo. A maior parte da energia do combustível sai como calor residual: uma usina com taxa de calor de ${k(M.HEAT_RATE)} Btu por kWh converte ${k(M.BTU_KWH)} ÷ ${k(M.HEAT_RATE)} = ${pct(M.PLANT_EFF)} dela.</p>
      <p><b>Extração.</b> O carvão é escavado em minas subterrâneas ou por mineração a céu aberto, que remove a terra acima da camada. O petróleo e o gás são bombeados de poços.</p>
      <p>O <b>fraturamento hidráulico (fracking)</b> libera gás natural, e petróleo, do xisto, cujos poros são apertados demais para o gás fluir. Um poço é perfurado para baixo e depois na horizontal ao longo do xisto. Um fluido, com cerca de ${M.FLUID.water}% de água, ${M.FLUID.sand}% de areia e ${M.FLUID.chem}% de produtos químicos (DOE dos EUA), é bombeado para baixo a alta pressão para rachar a rocha; a areia mantém as rachaduras abertas, e o gás sobe pelo poço. Um poço usa uma mediana de cerca de ${F(M.FLUID.gallons / 1e6)} milhões de galões de água (EPA, 2016).</p>
      <p><b>Seus riscos.</b> O fraturamento hidráulico pode causar <b>contaminação da água subterrânea</b>: um revestimento defeituoso do poço ou um vazamento na superfície deixa metano, fluido de fraturamento ou águas residuais salgadas e carregadas de metais chegar aos aquíferos. Também libera <b>compostos orgânicos voláteis</b> (COVs) no ar, vindos dos poços, dos equipamentos e da água de retorno armazenada na superfície, o que agrava o smog. Suas águas residuais, injetadas fundo no subsolo, também já provocaram pequenos terremotos.</p>`,
    cam: { target: [ST.frack - 0.6, 0.6, 0], az: 10, el: 8, dist: 40 }, lit: 'risks', look: {}, scene: 'frack',
    fig: "Fracking e uma usina termelétrica",
  },
  {
    kicker: '6.6', title: "Energia nuclear", sub: "fissão, radioatividade e meia-vida",
    body: `
      <p class="lede">Uma usina nuclear produz vapor com o calor da <b>fissão</b>: átomos de urânio-235 se dividindo.</p>
      <p>O combustível são pastilhas de óxido de urânio empilhadas em <b>varetas de combustível</b>. Quando um nêutron atinge um núcleo de U-235, o núcleo se divide em dois núcleos menores (fragmentos de fissão), libera cerca de ${M.FISSION.mev} MeV de energia como calor e lança dois ou três nêutrons que podem dividir mais núcleos: uma <b>reação em cadeia</b>. As <b>barras de controle</b> absorvem nêutrons; baixá-las desacelera a reação. A água leva o calor embora para produzir vapor, que gira uma turbina e um gerador como em uma usina de combustível fóssil.</p>
      <p><b>Radioatividade.</b> Um núcleo instável (radioativo) perde energia emitindo radiação. Os fragmentos são intensamente radioativos, e o próprio U-235 decai devagar (meia-vida de ${k(M.HALF.u235 / 1e6)} milhões de anos), então o combustível usado permanece perigoso por milhares de anos e precisa ser armazenado e isolado; nenhum país tem ainda um depósito permanente em uso para ele.</p>
      <p>A <b>meia-vida</b> é o tempo para que metade de uma amostra radioativa decaia. Após <i>n</i> meias-vidas, a fração restante é (½)<sup><i>n</i></sup>. O césio-137, um produto de fissão, tem meia-vida de ${M.HALF.cs137} anos:</p>
      <div class="eq">${tex(String.raw`\frac{${F(3 * M.HALF.cs137, 2)}\ \text{yr}}{${M.HALF.cs137}\ \text{yr}} = 3 \text{ half-lives}`)}</div>
      <div class="eq">${tex(String.raw`\left(\tfrac12\right)^3 = \tfrac18 = ${F(100 * M.remaining(3 * M.HALF.cs137))}\%\ \text{left}`)}</div>
      <p><b>Vantagens e desvantagens.</b> A energia nuclear é não renovável (o urânio é minerado), mas não emite poluentes do ar nem CO<sub>2</sub> enquanto funciona. Ela libera <b>poluição térmica</b>, água aquecida devolvida aos rios, e gera resíduos sólidos perigosos. Produziu ${M.US_ELEC.nuclear}% da eletricidade dos EUA em 2023 (EIA).</p>
      <table class="data">
        <tr><th>acidente</th><th>onde</th><th>ano</th></tr>
        ${M.ACCIDENTS.map(([n, w, y]) => `<tr><td>${n}</td><td>${w}</td><td>${y}</td></tr>`).join('')}
      </table>
      <p>Em Three Mile Island, uma fusão parcial liberou um pouco de gás radioativo. Em Chernobyl, um reator explodiu e queimou, espalhando precipitação radioativa pela Europa; uma zona em torno dele continua fechada. Em Fukushima, um terremoto e um tsunami derrubaram o resfriamento, três núcleos derreteram e material radioativo chegou ao ar e ao Pacífico.</p>`,
    cam: { target: [ST.nuke - 0.4, 0, 0], az: 6, el: 8, dist: 40 }, lit: 'fission', look: {}, scene: 'nuke',
    fig: "Um reator e uma reação em cadeia",
  },
  {
    kicker: '6.7', title: "Energia da biomassa", sub: "lenha, carvão vegetal, esterco e etanol",
    body: `
      <p class="lede">A <b>biomassa</b> é combustível de seres vivos ou que viveram há pouco: lenha, carvão vegetal, restos de lavoura, esterco seco e combustíveis líquidos feitos de plantações.</p>
      <p><b>Queimar biomassa</b> dá calor a baixo custo e, em muitos países em desenvolvimento, é o principal combustível para cozinhar e aquecer. Mas libera <b>dióxido de carbono, monóxido de carbono, óxidos de nitrogênio, material particulado e compostos orgânicos voláteis</b>. Queimada em ambientes fechados em fogo aberto, é uma das principais causas de poluição do ar em interiores. Cortar árvores para combustível mais rápido do que elas crescem causa <b>desmatamento</b>.</p>
      <p>O <b>etanol</b> é feito pela fermentação dos açúcares do milho ou da cana-de-açúcar, seguida de destilação. Pode substituir a gasolina ou ser misturado a ela. O carbono do etanol foi retirado do ar pela lavoura apenas meses antes, então queimá-lo não acrescenta carbono novo à atmosfera: o carbono da figura (preto) percorre um ciclo fechado do ar ao milho, ao carro e de volta.</p>
      <p>O problema é o <b>retorno energético sobre o investimento energético</b>. Plantar, adubar, colher e destilar milho exige energia fóssil (vermelho), e essa energia acrescenta carbono. Um estudo constatou que o etanol de milho continha ${M.EROI} unidades de energia para cada unidade de energia fóssil usada para produzi-lo (USDA, 2002), um ganho líquido de apenas ${Math.round(100 * (M.EROI - 1))}%. O etanol de cana-de-açúcar se sai muito melhor, já que a cana é mais rica em açúcar e seus resíduos alimentam a destilaria. Cultivar plantas para combustível também tira terra, água e fertilizante da produção de alimentos.</p>
      <div class="eq">${tex(String.raw`\text{net energy} = \text{energy out} - \text{energy in};\qquad \text{EROI} = \frac{\text{energy out}}{\text{energy in}}`)}</div>`,
    cam: { target: [ST.bio + 0.6, 1.4, 0], az: 4, el: 8, dist: 42 }, lit: 'fossil7', look: {}, scene: 'bio',
    fig: "Etanol de milho",
  },
  {
    kicker: '6.8', title: "Energia solar", sub: "células fotovoltaicas, solar ativa e passiva",
    body: `
      <p class="lede">A luz solar pode ser transformada diretamente em eletricidade ou captada como calor.</p>
      <p>As <b>células fotovoltaicas (PV)</b> transformam a luz diretamente em eletricidade. Uma célula são duas camadas de silício tratadas com impurezas diferentes (tipo n e tipo p). A luz que a atinge solta elétrons na junção entre elas, e a junção os empurra em um só sentido: pelo circuito externo, através do que ele alimentar, e de volta. Um bom módulo converte cerca de ${pct(M.PV.eff)} da luz: sob sol pleno, ${k(M.PV.sun)} W por m², isso dá cerca de ${Math.round(M.PV.eff * M.PV.sun)} W por metro quadrado. A PV só funciona enquanto o sol brilha, então sua produção depende da latitude, da estação, do tempo e da hora do dia.</p>
      <p>Os sistemas de <b>energia solar ativa</b> usam equipamentos mecânicos ou elétricos, como bombas e ventiladores, para coletar e mover o calor do sol: coletores no telhado que aquecem água ou usinas de <b>energia solar concentrada</b>, cujos espelhos focalizam a luz solar para produzir vapor.</p>
      <p>O projeto de <b>energia solar passiva</b> capta calor sem nenhum equipamento. A casa da figura, a ${M.LAT}° N, tem janelas grandes voltadas para o sul, um piso denso que absorve calor de dia e o libera à noite (massa térmica) e um beiral. O sol do meio-dia fica a ${F(M.NOON.winter)}° acima do horizonte no solstício de inverno e a ${F(M.NOON.summer)}° no solstício de verão (${M.LAT}° ∓ ${M.TILT}° a partir do zênite):</p>
      <div class="eq">${tex(String.raw`90^\circ - ${M.LAT}^\circ - ${M.TILT}^\circ = ${F(M.NOON.winter, 2)}^\circ \qquad 90^\circ - ${M.LAT}^\circ + ${M.TILT}^\circ = ${F(M.NOON.summer, 2)}^\circ`)}</div>
      <p>Esse beiral sombreia a janela de qualquer sol acima de ${Math.round(M.SHADE_ELEV)}°: o sol baixo do inverno chega ao piso; o sol alto do verão, não.</p>
      <p><b>Vantagens e desvantagens.</b> A energia solar não produz poluição do ar nem CO<sub>2</sub> enquanto funciona e tem baixo impacto ambiental, mas os painéis custam dinheiro, a mineração de seus metais tem impactos e grandes fazendas solares podem perturbar ecossistemas desérticos.</p>`,
    cam: { target: [ST.solar - 0.2, 1.2, 0], az: 8, el: 8, dist: 36 }, lit: 'sun8', look: {}, scene: 'solar',
    fig: "Uma célula solar e uma casa passiva",
  },
  {
    kicker: '6.9', title: "Energia hidrelétrica", sub: "barragens, fio d’água e marés",
    body: `
      <p class="lede">A energia hidrelétrica transforma a energia da água em movimento em eletricidade: a água gira uma turbina, e a turbina move um gerador.</p>
      <p><b>Barragens.</b> Uma barragem atravessada em um rio forma um reservatório. A água cai do reservatório por um tubo, a <b>tubulação forçada</b>, até as turbinas na base da barragem: sua energia potencial vira energia cinética e depois eletricidade. A altura da queda é a <b>altura de queda</b>. Cada metro cúbico de água (${k(D.rho)} kg) que cai ${D.h} m libera</p>
      <div class="eq">${tex(String.raw`mgh = ${k(D.rho)} \times ${D.g} \times ${D.h}`)}</div>
      <div class="eq">${tex(String.raw`= ${k(M.J_PER_M3)}\ \text{J} \approx ${F(M.J_PER_M3 / M.KWH_MJ / 1e6, 2)}\ \text{kWh}`)}</div>
      <p>A barragem modelo da figura passa ${D.Q} m³ de água por segundo por turbinas com ${pct(D.eff)} de eficiência: ${pct(D.eff)} × ${k(M.J_PER_M3)} J × ${D.Q} por segundo ≈ ${Math.round(M.DAM_MW)} MW. A Barragem das Três Gargantas, na China, a maior, tem ${k(M.THREE_GORGES_MW)} MW em turbinas.</p>
      <p>As usinas <b>a fio d’água</b> colocam turbinas no próprio fluxo do rio, com pouco ou nenhum reservatório. A energia <b>das marés</b> usa o fluxo das marés, entrando e saindo de uma baía ou estuário, para girar turbinas.</p>
      <p><b>Vantagens e desvantagens.</b> As usinas hidrelétricas não produzem poluição do ar nem resíduos enquanto funcionam e podem acompanhar a demanda variando a vazão. Mas as barragens são caras de construir. Um reservatório inunda terras, vales e cidades; habitats são perdidos ou alterados; a barragem bloqueia peixes migratórios, como o salmão; e o sedimento que antes alimentava o rio a jusante se deposita atrás dela.</p>`,
    cam: { target: [ST.hydro + 0.2, 0.2, 0], az: 24, el: 12, dist: 34 }, lit: 'penstock', look: {}, scene: 'hydro',
    fig: "Uma barragem hidrelétrica",
  },
  {
    kicker: '6.10', title: "Energia geotérmica", sub: "calor do interior da Terra",
    body: `
      <p class="lede">O interior da Terra é quente, aquecido pelo decaimento de elementos radioativos e pelo calor remanescente da formação do planeta. A energia geotérmica aproveita esse calor.</p>
      <p><b>Uma usina geotérmica</b> puxa água aquecida pela rocha quente por um poço de produção. Na superfície, ela vira vapor, que gira uma turbina e um gerador. A água resfriada é bombeada de volta por um poço de injeção para ser aquecida de novo, de modo que o circuito da figura é fechado. Onde a rocha quente é rasa, seu calor também pode aquecer edifícios diretamente.</p>
      <p><b>Onde funciona.</b> A rocha quente fica perto da superfície principalmente em limites de placas e pontos quentes: Islândia, Nova Zelândia, oeste dos Estados Unidos, Quênia, Indonésia. A Islândia, sobre a Dorsal Mesoatlântica, obtém cerca de ${M.ICELAND.elec}% de sua eletricidade e cerca de ${M.ICELAND.heat}% de seu aquecimento residencial da energia geotérmica (Autoridade Nacional de Energia da Islândia, 2020).</p>
      <p><b>Vantagens e desvantagens.</b> A energia geotérmica é renovável desde que a água seja reinjetada e a rocha não seja resfriada mais rápido do que se reaquece. Uma usina emite muito menos CO<sub>2</sub> do que uma usina a combustível fóssil e funciona dia e noite. Mas perfurar a grande profundidade é caro, e na maior parte do mundo o calor está fundo demais para ser alcançado a baixo custo. A água quente pode liberar <b>sulfeto de hidrogênio</b> (H<sub>2</sub>S), um gás tóxico com cheiro de ovo podre.</p>`,
    cam: { target: [ST.geo, 0.4, 0], az: 10, el: 8, dist: 36 }, lit: 'geowells', look: {}, scene: 'geo',
    fig: "Uma usina geotérmica",
  },
  {
    kicker: '6.11', title: "Célula a combustível de hidrogênio", sub: "hidrogênio e oxigênio em água e eletricidade",
    body: `
      <p class="lede">Uma célula a combustível combina hidrogênio com o oxigênio do ar para formar água e libera a energia como eletricidade, e não como chama.</p>
      <div class="eq">${tex(String.raw`\mathrm{2\,H_2 + O_2 \rightarrow 2\,H_2O}`)}</div>
      <p><b>Como funciona.</b> No <b>ânodo</b>, um catalisador divide cada H<sub>2</sub> em dois prótons (H<sup>+</sup>) e dois elétrons. A <b>membrana</b> entre os eletrodos deixa passar apenas prótons, então os elétrons precisam percorrer o circuito externo, através de um motor ou lâmpada: essa é a corrente elétrica. No <b>cátodo</b>, os elétrons, os prótons e o oxigênio se combinam em água. Uma célula fornece cerca de ${M.CELL.volts} V; uma pilha delas em série alimenta um carro ou um edifício.</p>
      <p><b>Vantagens e desvantagens.</b> A única emissão é água: nenhum CO<sub>2</sub> nem poluentes do ar no ponto de uso. Mas o hidrogênio não é uma fonte de energia; é um carregador, e produzi-lo consome energia. Cerca de ${M.H2_FROM_GAS}% do hidrogênio dos EUA é feito a partir de gás natural, o que libera CO<sub>2</sub> (DOE dos EUA). O hidrogênio obtido dividindo a água com eletricidade eólica ou solar é limpo, mas custa mais. As células a combustível e seus catalisadores são caros, e o hidrogênio é difícil de armazenar e transportar.</p>`,
    cam: { target: [ST.cell, 0.8, 0], az: 8, el: 8, dist: 26 }, lit: 'protons', look: {}, scene: 'cell',
    fig: "Uma célula a combustível de hidrogênio",
  },
  {
    kicker: '6.12', title: "Energia eólica", sub: "o ar em movimento gira uma turbina",
    body: `
      <p class="lede">Uma turbina eólica transforma a energia cinética do ar em movimento em eletricidade. O vento gira as pás; o rotor gira um eixo, geralmente por meio de uma caixa de engrenagens, e um gerador na <b>nacele</b> converte essa energia mecânica em energia elétrica.</p>
      <p><b>A curva de potência.</b> Abaixo de sua velocidade de <b>partida</b> (${M.TURB.cutIn} m/s para a turbina modelo de ${M.TURB.P} MW da figura), uma turbina não produz nada. Sua produção então sobe de forma acentuada, porque a potência do vento cresce com o cubo de sua velocidade: o dobro da velocidade do vento carrega 2<sup>3</sup> = 8 vezes a potência. Na velocidade <b>nominal</b> (${M.TURB.rated} m/s), ela atinge a potência máxima e a mantém. Acima da velocidade de <b>corte</b> (${M.TURB.cutOut} m/s), ela para para se proteger.</p>
      <p>As turbinas vão para onde os ventos são fortes e constantes: planícies abertas, cristas e o mar. O vento gerou ${M.US_WIND}% da eletricidade dos EUA em 2023 (EIA).</p>
      <p><b>Vantagens e desvantagens.</b> O vento é renovável e limpo: sem combustível, sem poluição do ar, sem CO<sub>2</sub> enquanto funciona, e a terra agrícola sob as turbinas ainda pode ser cultivada. Mas ele é intermitente, exige terra e linhas de transmissão, e aves e morcegos morrem quando voam contra as pás giratórias. Algumas pessoas se opõem ao ruído e à paisagem.</p>`,
    cam: { target: [ST.wind - 0.6, 0.4, 0], az: 16, el: 6, dist: 38 }, lit: 'rotor', look: {}, scene: 'wind',
    fig: "Uma turbina eólica e sua curva de potência",
  },
  {
    kicker: '6.13', title: "Conservação de energia", sub: "a energia mais barata é a que não se usa",
    body: `
      <p class="lede">Usar menos energia para o mesmo resultado economiza dinheiro e reduz a poluição de todas as fontes ao mesmo tempo.</p>
      <p><b>Em casa.</b> Uma casa perde calor pelas paredes, pelo telhado e pelas janelas a uma taxa proporcional à diferença entre as temperaturas interna e externa. Baixar o termostato, sobretudo à noite ou fora de casa, reduz essa diferença (as setas vermelhas na figura). Na casa modelo, com ${H.out} °C lá fora, reduzir o termostato de ${H.day} °C para ${H.night} °C por ${H.hours} horas economiza</p>
      <div class="eq">${tex(String.raw`\frac{${H.hours}\ \text{h} \times (${H.day} - ${H.night})\,{}^\circ\text{C}}{24\ \text{h} \times (${H.day} - ${H.out})\,{}^\circ\text{C}} \approx ${F(100 * M.SAVE_FRAC)}\%`)}</div>
      <p>da energia usada no aquecimento.</p>
      <p>Outras medidas: isolamento e janelas vedadas, usar menos água quente, eletrodomésticos eficientes e paisagismo de conservação (árvores de sombra no lado ensolarado, um quebra-vento no lado ventoso).</p>
      <p><b>Iluminação.</b> Uma lâmpada incandescente transforma cerca de ${pct(M.INC_HEAT)} de sua energia em calor. Uma LED dá a mesma luz com ${B.led} W em vez de ${B.inc} W. Usada ${B.hours} horas por dia durante um ano:</p>
      <div class="eq">${tex(String.raw`${B.inc}\ \text{W} \times ${B.hours}\ \text{h} \times ${B.days} = ${k(B.inc * B.hours * B.days)}\ \text{Wh} = ${F(incKwh)}\ \text{kWh}`)}</div>
      <div class="eq">${tex(String.raw`${B.led}\ \text{W} \times ${B.hours}\ \text{h} \times ${B.days} = ${F(ledKwh)}\ \text{kWh}`)}</div>
      <p>A $${F(B.price, 2)} por kWh (a média dos EUA, 2023, EIA), isso dá $${F(incKwh * B.price, 2)} contra $${F(ledKwh * B.price, 2)} por ano para uma lâmpada.</p>
      <p><b>Em grande escala.</b> Aumentar o rendimento dos combustíveis dos veículos; passar para veículos elétricos a bateria e híbridos; ampliar o transporte público; e construir edifícios verdes, com bom isolamento, projeto solar passivo, aquecimento e resfriamento eficientes e telhados verdes.</p>`,
    cam: { target: [ST.save + 0.4, 0, 0], az: 10, el: 10, dist: 34 }, lit: 'heatloss', look: {}, scene: 'save',
    fig: "Economizando calor e luz",
  },
];

const c = (s, key) => M.clk(s, key);
const rk = M.RANKS;
export const PLATES = {
  ground1: { text: "Rocha sobre uma camada de carvão, alcançada por um poço de mina.", facts: () => [] },
  seam: { text: "Carvão: um estoque fixo que levou milhões de anos para se formar. Cada bloco extraído deixa menos.", facts: s => [["blocos restantes", `${M.blocksLeft(c(s, 'stock'))} of ${M.STOCK.blocks}`]] },
  mined: { text: "Carvão subindo pelo poço, para ser queimado em décadas. Não será reposto em nenhuma escala de tempo humana: não renovável.", facts: s => [["extraído neste ciclo", `${M.STOCK.blocks - M.blocksLeft(c(s, 'stock'))}`]] },
  forest: { text: "Um bosque de lenha é renovável, mas esgotável: dura apenas se as árvores forem cortadas não mais rápido do que voltam a crescer. Aqui, uma é derrubada cada vez que outra termina de crescer.", facts: s => [["árvores totalmente crescidas", `${M.treesStanding(c(s, 'stock'))} of ${M.STOCK.trees}`]] },
  sun1: { text: "A luz solar é inesgotável: um painel solar que a usa não deixa menos para ninguém, nem para amanhã.", facts: () => [] },
  developed: { text: "Os Estados Unidos e a Alemanha usam muito mais energia por pessoa do que os países em desenvolvimento, embora seu uso tenha caído desde 2000.", facts: s => { const w = M.yearW(c(s, 'use')); return P.filter(p => p.dev).map(p => [p.name, `${GJ(M.perCap(p, w))} GJ`]); } },
  developing: { text: "China e Índia: à medida que se industrializam, seu uso de energia por pessoa sobe, principalmente por causa do carvão.", facts: s => { const w = M.yearW(c(s, 'use')); return P.filter(p => !p.dev).map(p => [p.name, `${GJ(M.perCap(p, w))} GJ`]); } },
  worldavg: { text: "A média mundial em 2023: a energia primária total dividida por todos os vivos.", facts: () => [["por pessoa", `${M.WORLD_GJ} GJ`]] },
  mix: { text: "A energia primária do mundo em 2023, por fonte, em escala. Petróleo, carvão e gás (os blocos escuros) dominam.", facts: () => [['total', `${M.MIX_TOTAL} EJ`], ["combustíveis fósseis", pct(M.FOSSIL_SHARE)]] },
  ...Object.fromEntries(rk.map(r => [r.key, { text: { plant: "Plantas mortas se acumulando em um pântano, onde a lama encharcada impede a entrada de oxigênio.", peat: "Turfa: matéria vegetal parcialmente decomposta. Pode ser cortada, seca e queimada.", lignite: "Linhito: carvão marrom macio, ainda úmido; o de menor grau e com menos calor por quilograma.", sub: "Carvão sub-betuminoso: mais carbono e menos água do que o linhito.", bit: "Carvão betuminoso: enterrado mais fundo e mais quente; grande parte da eletricidade do mundo vem dele.", anth: "Antracito: o carvão mais duro, com mais carbono, mais calor por quilograma e o mais raro." }[r.key], facts: () => r.c ? [['carbon', `${r.c[0]}–${r.c[1]}%`]] : [['carbon', "ainda não é carvão"]] }])),
  burial: { text: "Mais profundidade significa mais calor (vermelho) e mais peso de rocha acima (cinza). Juntos, eles expulsam a água e concentram o carbono.", facts: s => [["esta camada", rk[Math.min(Math.floor(M.U(c(s, 'coal'), 'coal') * rk.length), rk.length - 1)].name]] },
  carbon: { text: "Teor de carbono de cada carvão como extraído, em % de massa (EIA). As faixas quase não se sobrepõem: o grau acompanha o carbono.", facts: () => rk.filter(r => r.c).map(r => [r.name, `${r.c[0]}–${r.c[1]}%`]) },
  basement: { text: "Rocha cristalina antiga sob os sedimentos: nela não se forma petróleo.", facts: () => [] },
  source: { text: "Folhelho rico em plâncton enterrado. Cozida em profundidade por milhões de anos, sua matéria orgânica vira petróleo e gás.", facts: () => [] },
  reservoir: { text: "Arenito com poros conectados, como uma esponja: petróleo e gás podem se mover por ele e se acumular nele.", facts: () => [] },
  cap: { text: "Uma camada impermeável (folhelho ou sal) que sela o reservatório. Sem ela, o petróleo subiria à superfície e se perderia.", facts: () => [] },
  over: { text: "Rocha mais jovem depositada por cima, depois dobrada com as camadas abaixo em um arco: um anticlinal.", facts: () => [] },
  pool: { text: "A armadilha: petróleo e gás retidos sob a rocha de cobertura no topo da dobra, flutuando sobre a água, com o gás acima do petróleo.", facts: () => [['oil', `maiores reservas provadas do mundo: ${M.RESERVES.oil[0][0]} ${F(M.RESERVES.oil[0][1])}%`]] },
  well1: { text: "Um poço perfurado no topo da armadilha alcança o gás e o petróleo.", facts: () => [] },
  migrate: { text: "O petróleo e o gás são mais leves do que a água nos poros da rocha, então sobem pelo arenito e ao longo da dobra até seu ponto mais alto.", facts: () => [] },
  soil5: { text: "Solo e rocha solta na superfície.", facts: () => [] },
  aquifer: { text: "Um aquífero: rocha que contém água subterrânea, muitas vezes a água potável de uma cidade. O revestimento de um poço passa por ele.", facts: () => [] },
  rock5: { text: "Em um campo de gás real, o folhelho fica a milhares de metros de profundidade, muito abaixo do aquífero.", facts: () => [] },
  shale: { text: "O folhelho guarda o gás em poros minúsculos que não se conectam, então o gás não consegue fluir para um poço comum.", facts: () => [] },
  frackwell: { text: "O poço passa de vertical a horizontal para percorrer quilômetros ao longo da fina camada de folhelho. Um fluido é bombeado por ele sob alta pressão.", facts: s => [['pumping', pct(M.frackPhase(c(s, 'frack')).pump)]] },
  fractures: { text: "A pressão fratura o folhelho; a areia no fluido mantém as fraturas abertas para o gás sair.", facts: () => [['fluid', `${M.FLUID.water}% de água, ${M.FLUID.sand}% de areia, ${M.FLUID.chem}% de produtos químicos`]] },
  gasflow: { text: "Gás natural (metano) subindo pelo poço e seguindo pelo gasoduto para ser queimado.", facts: s => [['flowing', pct(M.frackPhase(c(s, 'frack')).gas)]] },
  risks: { text: "Contaminação de águas subterrâneas onde um revestimento vaza para o aquífero; compostos orgânicos voláteis escapando dos poços e da água de refluxo armazenada na superfície.", facts: () => [] },
  plant5: { text: "O gás queima sob a caldeira; o vapor gira a turbina e o gerador; o vapor é condensado e bombeado de volta. Cerca de dois terços da energia do combustível saem como calor residual.", facts: () => [['efficiency', pct(M.PLANT_EFF)]] },
  vessel: { text: "O vaso do reator, de aço. A água que flui pelo núcleo leva o calor para produzir vapor e desacelera os nêutrons para que dividam o U-235 com mais facilidade.", facts: () => [] },
  fuel: { text: "Barras de combustível: pilhas de pastilhas de óxido de urânio, enriquecido com poucos por cento de U-235.", facts: () => [["meia-vida do U-235", `${k(M.HALF.u235 / 1e6)} milhões de anos`]] },
  control: { text: "As barras de controle absorvem nêutrons. Abaixadas no núcleo, desaceleram a reação em cadeia; levantadas, deixam que ela acelere.", facts: () => [] },
  fission: { text: "Um nêutron atinge o U-235; o núcleo se divide em dois fragmentos e libera energia e nêutrons.", facts: () => [["energia por fissão", `cerca de ${M.FISSION.mev} MeV`], ["nêutrons liberados", "2 ou 3"]] },
  neutrons: { text: "Cada fissão libera dois ou três nêutrons. Um vai dividir outro núcleo; os outros são absorvidos, aqui por uma barra de controle, ou escapam.", facts: () => [] },
  decay: { text: `Césio-137 do combustível usado: metade dele decai a cada ${M.HALF.cs137} anos.`, facts: s => { const t = M.decayT(c(s, 'nuke')); return [['years', F(t, 0)], ['left', `${F(100 * M.remaining(t))}%`]]; } },
  farm: { text: "O milho absorve CO₂ pela fotossíntese enquanto cresce.", facts: () => [] },
  ethanol: { text: "A levedura fermenta o açúcar do milho em etanol; a destilação, que consome muito calor, o separa da água.", facts: () => [] },
  car: { text: "Um motor que queima etanol devolve CO₂ ao ar, o mesmo carbono que o milho absorveu.", facts: () => [] },
  air7: { text: "A atmosfera: o carbono sai dela para o milho e volta do carro.", facts: () => [] },
  cloop: { text: "O carbono do etanol percorre um ciclo fechado, então queimá-lo não acrescenta carbono novo ao ar.", facts: () => [] },
  fossil7: { text: "A energia fóssil usada para cultivar e destilar: diesel, fertilizante feito de gás natural, calor para os alambiques. Esse carbono é novo para o ar.", facts: () => [["energia obtida por unidade investida", `${M.EROI}`]] },
  eroi: { text: "Retorno energético sobre o investimento energético do etanol de milho (USDA, 2002): baixo, então o ganho líquido é pequeno.", facts: () => [['in', '1.00'], ['out', `${M.EROI}`]] },
  pvcell: { text: "Duas camadas de silício, tipo n sobre tipo p. A luz libera elétrons na junção entre elas, e a junção os empurra para o circuito.", facts: () => [['efficiency', pct(M.PV.eff)], ["sol pleno", `${k(M.PV.sun)} W/m²`]] },
  photons: { text: "Luz solar chegando como fótons. Cada um absorvido pode liberar um elétron.", facts: () => [] },
  current: { text: "Elétrons impelidos pelo circuito, através da lâmpada, e de volta à célula: corrente contínua.", facts: () => [] },
  house8: { text: "Uma casa solar passiva: vidros voltados para o sul, um piso denso que armazena calor e nenhuma bomba ou ventilador.", facts: s => [["luz solar no piso", M.sunElev(c(s, 'solar')) > M.SHADE_ELEV ? "não, na sombra" : 'yes']] },
  overhang: { text: "Dimensionado para que o sol alto do verão não alcance a janela, enquanto o sol baixo do inverno entra por baixo dele.", facts: () => [["sombreia o sol acima de", `${Math.round(M.SHADE_ELEV)}°`]] },
  sun8: { text: `O sol do meio-dia a ${M.LAT}° N varia entre ${F(M.NOON.winter)}° acima do horizonte no solstício de inverno e ${F(M.NOON.summer)}° no solstício de verão.`, facts: s => [["elevação ao meio-dia", `${F(M.sunElev(c(s, 'solar')))}°`]] },
  dam: { text: "Uma barragem de concreto contém o rio e eleva o nível da água, de modo que a água tem mais a cair.", facts: () => [['head', `${D.h} m`]] },
  lake9: { text: "O reservatório inunda o vale atrás da barragem: habitat perdido, migração de peixes bloqueada, sedimento retido.", facts: () => [] },
  hturb: { text: "A água em queda gira a turbina; seu eixo move o gerador acima.", facts: () => [['flow', `${D.Q} m³/s`], ['power', `${Math.round(M.DAM_MW)} MW`]] },
  penstock: { text: "A tubulação forçada leva a água do reservatório para baixo, através da barragem. Sua energia potencial vira energia cinética.", facts: () => [["energia por m³", `${k(M.J_PER_M3)} J`]] },
  crust10: { text: "A crosta sobre a zona quente.", facts: () => [] },
  hot: { text: "Rocha quente aquecida por baixo pelo magma, perto de um limite de placas ou ponto quente.", facts: () => [] },
  geowells: { text: "A água fria (azul) desce pelo poço de injeção, é aquecida na rocha quente e sobe pelo poço de produção como vapor e água quente (vermelho).", facts: () => [] },
  geoplant: { text: "O vapor gira uma turbina e um gerador; depois é resfriado e bombeado de volta para baixo.", facts: () => [["Eletricidade geotérmica da Islândia", `cerca de ${M.ICELAND.elec}%`]] },
  h2s: { text: "Sulfeto de hidrogênio da água profunda: tóxico, com cheiro de ovo podre.", facts: () => [] },
  anode: { text: "No ânodo, um catalisador divide H₂ em prótons e elétrons.", facts: () => [] },
  cathode: { text: "No cátodo, oxigênio, prótons e elétrons se combinam em água.", facts: () => [] },
  membrane: { text: "A membrana de troca de prótons deixa passar prótons, mas não elétrons, forçando os elétrons a percorrer o circuito externo.", facts: () => [] },
  circuit: { text: "O circuito externo: os elétrons que fluem do ânodo ao cátodo através da carga são a eletricidade.", facts: () => [["por célula", `cerca de ${M.CELL.volts} V`]] },
  h2: { text: "Gás hidrogênio, o combustível. A maior parte dele hoje é feita a partir de gás natural.", facts: () => [["hidrogênio dos EUA a partir de gás natural", `cerca de ${M.H2_FROM_GAS}%`]] },
  o2: { text: "Oxigênio do ar.", facts: () => [] },
  protons: { text: "Prótons (H⁺) atravessando a membrana do ânodo ao cátodo.", facts: () => [['product', "só água"]] },
  tower: { text: "Uma torre alta eleva o rotor a um vento mais rápido e constante.", facts: () => [] },
  nacelle: { text: "A nacele abriga a caixa de engrenagens, que acelera o rotor lento, e o gerador, que transforma a rotação em eletricidade.", facts: () => [] },
  rotor: { text: "As pás captam a energia cinética do vento e giram o rotor.", facts: s => { const v = M.windV(c(s, 'wind')); return [['wind', `${F(v)} m/s`], ['power', `${F(M.power(v), 2)} MW`]]; } },
  wind12: { text: "Ar em movimento. A potência que ele transporta cresce com o cubo de sua velocidade.", facts: s => [['wind', `${F(M.windV(c(s, 'wind')))} m/s`]] },
  pcurve: { text: "Potência em função da velocidade do vento para uma turbina modelo de 3 MW: nada abaixo da velocidade de partida, uma subida cúbica acentuada, constante na potência nominal, desligada acima da velocidade de corte.", facts: () => [['cut-in', `${M.TURB.cutIn} m/s`], ['rated', `${M.TURB.rated} m/s`], ['cut-out', `${M.TURB.cutOut} m/s`]] },
  house13: { text: "Uma casa no inverno. Cada watt de calor que escapa precisa ser reposto pelo aquecedor.", facts: () => [['outside', `${H.out} °C`]] },
  furnace: { text: "A caldeira queima combustível (ou uma bomba de calor usa eletricidade) para repor o calor perdido.", facts: () => [] },
  thermostat: { text: `Regulado em ${H.day} °C de dia e ${H.night} °C por ${H.hours} horas à noite.`, facts: s => [["regulado em", `${F(M.thermo(c(s, 'save')))} °C`]] },
  heatloss: { text: "O calor sai pelas paredes, pelo telhado e pelas janelas em proporção à diferença entre dentro e fora. Um ajuste mais baixo significa setas mais curtas.", facts: s => [["perda em relação ao dia", pct((M.thermo(c(s, 'save')) - H.out) / (H.day - H.out))]] },
  bulbs: { text: "Duas lâmpadas que dão a mesma luz. O LED usa uma fração da potência.", facts: () => [["incandescente, um ano", `${F(incKwh)} kWh`], ["LED, um ano", `${F(ledKwh)} kWh`]] },
  bulbheat: { text: "A maior parte da energia de uma lâmpada incandescente sai como calor, não como luz.", facts: () => [["como calor", `about ${pct(M.INC_HEAT)}`]] },
};
