// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => x.toLocaleString('en-US');                       // 10,200
const pct = x => `${Math.round(x * 100)}%`;
const BU = M.BUDGET, G = M.GASES, Fr = M.FRAG;
const sgn = x => (x < 0 ? '−' : '+') + Math.abs(x).toFixed(2);

export const PAGES = [
  {
    kicker: "Capítulo 9", title: "Mudança global", sub: "ozônio, efeito estufa e perda de biodiversidade",
    body: `
      <p class="lede">As pessoas agora mudam o planeta inteiro: os gases do ar, a temperatura dos oceanos, que espécies vivem onde e quais sobrevivem.</p>
      <p>A figura mostra a mudança no centro desta unidade. A luz solar (azul) atravessa o ar e aquece o solo. O solo quente irradia infravermelho (vermelho). O nitrogênio e o oxigênio o deixam passar, mas alguns gases, dióxido de carbono, vapor de água, metano, óxido nitroso, o absorvem e devolvem parte dele para baixo. Acrescentar mais desses gases mantém mais calor perto da superfície.</p>
      <p>A unidade tem três partes. Primeiro a camada de ozônio: como o cloro dos CFCs a afinou e como um tratado está permitindo que ela se recupere. Depois o efeito estufa e a mudança climática que decorre de mais gases de efeito estufa, com o que ela faz aos oceanos: aquecimento e acidificação. Por fim, a perda de biodiversidade: espécies invasoras, espécies ameaçadas e as pressões humanas por trás de ambas.</p>
      <p>A mudança global é a unidade de maior peso no exame AP, com 15–20% do peso das questões de múltipla escolha, e muitas vezes fornece os dados de uma questão dissertativa.</p>`,
    cam: { target: [ST.green, 1.4, 0], az: 14, el: 10, dist: 40 }, lit: 'back', look: {}, scene: 'green',
    fig: "O efeito estufa",
  },
  {
    kicker: '9.1', title: "Destruição do ozônio estratosférico", sub: "como um átomo de cloro destrói milhares de moléculas de ozônio",
    body: `
      <p class="lede">O ozônio (O<sub>3</sub>) na estratosfera, a cerca de ${M.OZONE.layer[0]}–${M.OZONE.layer[1]} km de altura, absorve a maior parte da radiação ultravioleta do Sol antes que ela chegue ao solo.</p>
      <p><b>Por que importa.</b> O UV-B danifica o DNA. Mais dele na superfície significa mais câncer de pele e catarata nas pessoas, e danos às lavouras e ao fitoplâncton, a base das teias alimentares oceânicas. (O ozônio junto ao solo é diferente: ali é um poluente do smog fotoquímico.)</p>
      <p><b>A causa.</b> Os clorofluorcarbonetos (CFCs) eram usados como refrigerantes, propelentes de aerossol e na fabricação de espuma. São tão estáveis que duram décadas no ar baixo e sobem à estratosfera. Lá, o UV forte rompe uma ligação C–Cl e libera um átomo de cloro.</p>
      <p><b>A figura.</b> O cloro liberado (vermelho) arranca um átomo de oxigênio de uma molécula de ozônio, deixando O<sub>2</sub>. O monóxido de cloro então encontra um átomo livre de oxigênio; os dois oxigênios saem juntos como O<sub>2</sub>, e o cloro fica livre de novo:</p>
      <div class="eq">${tex(String.raw`\text{Cl} + \text{O}_3 \rightarrow \text{ClO} + \text{O}_2`)}</div>
      <div class="eq">${tex(String.raw`\text{ClO} + \text{O} \rightarrow \text{Cl} + \text{O}_2`)}</div>
      <p>Some as duas etapas e o cloro se cancela: no total, O<sub>3</sub> + O → 2O<sub>2</sub>. O cloro é um <b>catalisador</b>, usado e devolvido, então um átomo pode destruir mais de ${k(M.OZONE.perCl)} moléculas de ozônio antes de ser aprisionado. O bromo (de halons e brometo de metila) faz o mesmo.</p>
      <p><b>O buraco de ozônio.</b> O afinamento é pior sobre a Antártida a cada primavera (setembro–outubro). No inverno polar, formam-se nuvens estratosféricas polares, e as reações em seus cristais de gelo liberam cloro; quando a luz solar volta na primavera, o ciclo corre rápido.</p>`,
    cam: { target: [ST.ozone - 1.2, 0.8, 0], az: 0, el: 8, dist: 34 }, lit: 'cl', look: {}, scene: 'ozone',
    fig: "O ciclo catalítico do cloro",
  },
  {
    kicker: '9.2', title: "Redução da destruição do ozônio", sub: "o Protocolo de Montreal e os substitutos dos CFCs",
    body: `
      <p class="lede">A destruição do ozônio está sendo revertida substituindo as substâncias que a causam por outras sem cloro nem bromo.</p>
      <p>O <b>Protocolo de Montreal</b> (${M.MONTREAL}) eliminou gradualmente a produção de CFCs, halons, tetracloreto de carbono e outras substâncias que destroem o ozônio. Todos os países da ONU o ratificaram. Como os CFCs duram décadas no ar, a camada de ozônio se recupera devagar: a avaliação de 2022 da OMM/PNUMA projeta um retorno aos níveis de 1980 por volta de ${M.RECOVER.rest} na maior parte do mundo, ${M.RECOVER.arctic} sobre o Ártico e ${M.RECOVER.antarctic} sobre a Antártida.</p>
      <p><b>A figura.</b> O mesmo UV atinge dois refrigerantes. O CFC-12 (CCl<sub>2</sub>F<sub>2</sub>) cede um átomo de cloro, que pode iniciar o ciclo de 9.1. Seu substituto, o HFC-134a (CH<sub>2</sub>FCF<sub>3</sub>), não tem cloro algum, então não pode destruir o ozônio.</p>
      <p><b>O problema.</b> Os hidrofluorcarbonetos (HFCs) são gases de efeito estufa potentes. Em 100 anos, um quilograma de HFC-134a retém ${k(M.gwp('hfc'))} vezes mais calor que um quilograma de CO<sub>2</sub> (CFC-12: ${k(M.gwp('cfc12'))} vezes). A Emenda de Kigali (${M.KIGALI}) ao Protocolo de Montreal reduz gradualmente os HFCs por sua vez, em direção a refrigerantes de baixo potencial de aquecimento.</p>
      <p>Outras soluções: recuperar o refrigerante de geladeiras e aparelhos de ar-condicionado velhos em vez de liberá-lo no ar, e usar propelentes e espumas que não precisem de halocarbonetos.</p>`,
    cam: { target: [ST.swap, 0.8, 0], az: 0, el: 8, dist: 30 }, lit: 'freecl', look: {}, scene: 'swap',
    fig: "Um CFC e seu substituto",
  },
  {
    kicker: '9.3', title: "O efeito estufa", sub: "por que a Terra é quente o bastante para a vida",
    body: `
      <p class="lede">Os gases de efeito estufa absorvem a radiação infravermelha que a superfície da Terra emite e a reemitem em todas as direções, parte para baixo, de modo que a superfície fica mais quente do que ficaria sem eles.</p>
      <p><b>Os fluxos de energia.</b> A luz solar é em sua maior parte luz visível, que atravessa o ar. Em média, ${BU.incoming} W/m² chegam ao topo da atmosfera; ${BU.reflected} são refletidos por nuvens, gelo e solo, ${BU.absAtm} são absorvidos pelo ar e ${BU.absSurface} pela superfície. A superfície quente irradia ${BU.surfaceIR} W/m² de infravermelho. A maior parte é absorvida por gases de efeito estufa e nuvens, que enviam ${BU.backIR} W/m² de volta para baixo (Trenberth, Fasullo e Kiehl, 2009).</p>
      <p><b>Sem esse efeito</b>, um planeta que absorvesse ${pct(1 - M.ALBEDO)} da luz solar se equilibraria onde irradia tanto quanto absorve:</p>
      <div class="eq">${tex(String.raw`T = \left(\frac{S_0 (1 - \alpha)}{4\sigma}\right)^{1/4}`)}</div>
      <div class="eq">${tex(String.raw`T = \left(\frac{${M.S0} \times ${F(1 - M.ALBEDO, 1)}}{4 \times 5.67 \times 10^{-8}}\right)^{1/4} \approx ${Math.round(M.T_BARE)}\ \text{K}`)}</div>
      <p>isto é, ${F(M.T_BARE_C, 0)} °C, com <i>S</i><sub>0</sub> = ${M.S0} W/m² a luz solar que chega à distância da Terra, <i>α</i> = ${F(M.ALBEDO, 1)} a parcela refletida e <i>σ</i> a constante de Stefan–Boltzmann.</p>
      <p>A temperatura média real da superfície da Terra é de cerca de ${M.T_MEAN_C} °C. O efeito estufa natural a deixa cerca de ${Math.round(M.T_MEAN_C - M.T_BARE_C)} °C mais quente: quente o bastante para a água líquida e a vida.</p>
      <p><b>Os gases.</b> Os principais gases de efeito estufa são o dióxido de carbono, o metano, o vapor de água, o óxido nitroso e os CFCs. O vapor de água é o mais abundante, mas permanece no ar apenas cerca de nove dias e sua quantidade acompanha a temperatura, então ele amplifica o aquecimento em vez de iniciá-lo.</p>
      <p>O <b>potencial de aquecimento global</b> (PAG) compara quanto calor um quilograma de um gás retém em 100 anos com um quilograma de CO<sub>2</sub>. Depende de quão fortemente o gás absorve infravermelho e de quanto tempo ele dura.</p>
      <table class="data">
        <tr><th>gás</th><th>PAG (100 anos)</th><th>tempo de vida</th></tr>
        ${M.GWP.map(g => `<tr><td>${g.name}, ${g.f}</td><td>${k(g.gwp)}</td><td>${g.life}</td></tr>`).join('')}
      </table>
      <p>(IPCC, 2013. Fontes mais antigas dão 25 ao metano e 298 ao óxido nitroso.) O CO<sub>2</sub> tem o menor PAG, mas as pessoas liberam tanto dele que ele causa a maior parte do aquecimento adicional.</p>`,
    cam: { target: [ST.green, 1.2, 0], az: 6, el: 6, dist: 34 }, lit: 'ghg', look: {}, scene: 'green',
    fig: "Gases de efeito estufa e infravermelho",
  },
  {
    kicker: '9.4', title: "Aumento dos gases de efeito estufa", sub: "a curva de Keeling e de onde vêm os gases",
    body: `
      <p class="lede">Desde a Revolução Industrial, a queima de combustíveis fósseis, o desmatamento e a agricultura aumentaram a concentração de todos os principais gases de efeito estufa.</p>
      <p><b>A curva de Keeling.</b> Charles David Keeling começou a medir o CO<sub>2</sub> em Mauna Loa, no Havaí, em 1958. A média anual subiu de ${M.co2Year(M.CO2_Y0)} ppm em ${M.CO2_Y0} para ${M.co2Year(M.CO2_Y1)} ppm em ${M.CO2_Y1} (NOAA), uma variação percentual de</p>
      <div class="eq">${tex(String.raw`\frac{${M.co2Year(M.CO2_Y1)} - ${M.co2Year(M.CO2_Y0)}}{${M.co2Year(M.CO2_Y0)}} \times 100 = ${F(M.RISE_PCT, 1)}\%`)}</div>
      <p>A alta está se acelerando: ${F(M.RATE_FIRST)} ppm por ano na década de 1960, ${F(M.RATE_LAST)} ppm por ano de ${M.CO2_Y1 - 10} a ${M.CO2_Y1}.</p>
      <p><b>O zigue-zague anual.</b> A cada ano, a curva atinge o pico em maio e o ponto mais baixo em setembro, uma oscilação de cerca de ${F(M.SEASON_SWING, 0)} ppm (média de 2015–2024). A maior parte da terra e de suas florestas está no Hemisfério Norte: no verão de lá, a fotossíntese retira CO<sub>2</sub> do ar mais rápido do que a respiração e a decomposição o devolvem; no inverno, o balanço se inverte.</p>
      <table class="data">
        <tr><th>gás</th><th>1750</th><th>${M.CO2_Y1}</th><th>principais fontes humanas</th></tr>
        ${G.map(g => `<tr><td>${g.f}</td><td>${g.pre} ${g.unit}</td><td>${g.now} ${g.unit}</td><td>${g.from}</td></tr>`).join('')}
      </table>
      <p>(1750: IPCC, 2021. ${M.CO2_Y1}: NOAA, médias globais, exceto o CO<sub>2</sub>, que é de Mauna Loa.) Desde 1750, o CO<sub>2</sub> subiu ${pct(G[0].now / G[0].pre - 1)}, o metano ${pct(G[1].now / G[1].pre - 1)} e o óxido nitroso ${pct(G[2].now / G[2].pre - 1)}.</p>
      <p>Também existem <b>fontes naturais</b>: vulcões e respiração (CO<sub>2</sub>), áreas úmidas e cupins (metano) e bactérias do solo (N<sub>2</sub>O). Testemunhos de gelo mostram que, por 800,000 anos antes da indústria, o CO<sub>2</sub> ficou entre cerca de 180 e 300 ppm.</p>`,
    cam: { target: [ST.keel - 0.8, 0.3, 0], az: -4, el: 4, dist: 33 }, lit: 'keel', look: {}, scene: 'keel',
    fig: "A curva de Keeling",
  },
  {
    kicker: '9.5', title: "Mudança climática global", sub: "um planeta que esquenta e o que decorre disso",
    body: `
      <p class="lede">O clima da Terra mudou ao longo de toda a sua história, mas o aquecimento desde o final dos anos 1800 está ocorrendo muito mais rápido que as mudanças naturais do passado e acompanha o aumento dos gases de efeito estufa.</p>
      <p><b>O registro.</b> As barras são a temperatura média global da NASA, cada ano comparado com a média de 1951–1980. O ano mais quente já registrado é ${M.WARMEST}, com ${sgn(M.tempYear(M.WARMEST))} °C; em comparação com 1880–1900, é cerca de ${F(M.WARM_VS_EARLY, 1)} °C mais quente. Anos isolados oscilam (anos de El Niño são quentes), mas toda década desde 1970 foi mais quente que a anterior.</p>
      <p><b>Efeitos.</b></p>
      <p>• <b>O nível do mar sobe</b> porque a água do mar se expande ao aquecer e porque geleiras e mantos de gelo derretem, inundando áreas úmidas costeiras e deslocando populações litorâneas.</p>
      <p>• <b>O tempo fica mais extremo:</b> mais ondas de calor, secas mais intensas e chuvas mais fortes; tempestades mais fortes.</p>
      <p>• <b>As espécies se deslocam</b> em direção aos polos e montanha acima, e o momento das estações (floração, migração) muda. Vetores de doenças, como os mosquitos, se espalham para novos lugares.</p>
      <p>• <b>Os polos esquentam mais rápido.</b> O derretimento do gelo marinho expõe o oceano escuro, que absorve mais luz solar e esquenta ainda mais: uma <b>alça de retroalimentação positiva</b>. O degelo do permafrost libera CO<sub>2</sub> e metano, outra delas.</p>
      <p>• <b>A circulação oceânica</b> pode desacelerar à medida que a água doce do degelo dilui a água fria e salgada que afunda e move a circulação termohalina.</p>
      <p>As <b>evidências de climas passados</b> vêm de testemunhos de gelo (bolhas de ar guardam a atmosfera antiga; isótopos de oxigênio registram a temperatura), anéis de árvores e sedimentos.</p>`,
    cam: { target: [ST.temp - 0.6, -0.5, 0], az: -4, el: 4, dist: 33 }, lit: 'warm', look: {}, scene: 'temp',
    fig: "O registro da temperatura global",
  },
  {
    kicker: '9.6', title: "Aquecimento do oceano", sub: "para onde vai a maior parte do calor extra",
    body: `
      <p class="lede">O oceano absorveu cerca de ${pct(M.OCEAN_HEAT)} do calor extra retido pelos gases de efeito estufa desde 1971 (IPCC, 2021).</p>
      <p><b>Branqueamento de corais.</b> Os corais construtores de recifes são animais que vivem em parceria com algas, as <b>zooxantelas</b>, em seus tecidos. As algas fazem fotossíntese e dão açúcar ao coral; o coral lhes dá abrigo e nutrientes (um mutualismo). Quando a água fica cerca de 1 °C acima do mês mais quente habitual, o coral estressado expulsa suas algas e fica branco. Se o calor passa rápido, as algas podem voltar em semanas a meses; se dura, o coral morre de fome, e as muitas espécies do recife perdem seu habitat.</p>
      <p><b>A figura.</b> Um pólipo em um recife hipotético cujo mês mais quente tem média de ${M.REEF.mmm} °C. Quando a água passa de ${M.BLEACH_AT} °C, as algas (azuis) saem e o pólipo empalidece; quando esfria, elas voltam.</p>
      <p><b>Outros efeitos da água mais quente.</b></p>
      <p>• A água quente guarda menos oxigênio dissolvido, então peixes e outros animais têm menos para respirar.</p>
      <p>• As espécies se deslocam em direção aos polos ou para águas mais profundas; as que não conseguem se mover, ou cujas presas se movem, declinam.</p>
      <p>• A água se expande ao esquentar, elevando o nível do mar.</p>
      <p>• O gelo marinho encolhe, tirando o habitat de espécies que caçam ou se reproduzem nele, como os ursos-polares e as focas.</p>`,
    cam: { target: [ST.reef - 0.6, -0.5, 0], az: 10, el: 12, dist: 28 }, lit: 'algae', look: {}, scene: 'reef',
    fig: "Um branqueamento de coral",
  },
  {
    kicker: '9.7', title: "Acidificação do oceano", sub: "CO₂ se dissolvendo na água do mar",
    body: `
      <p class="lede">O oceano absorve cerca de um quarto do CO<sub>2</sub> que as pessoas liberam. Isso desacelera o aquecimento, mas torna a água do mar mais ácida.</p>
      <p><b>A química.</b> O CO<sub>2</sub> se dissolve e reage com a água formando ácido carbônico, que libera um íon hidrogênio:</p>
      <div class="eq">${tex(String.raw`\text{CO}_2 + \text{H}_2\text{O} \rightarrow \text{H}_2\text{CO}_3`)}</div>
      <div class="eq">${tex(String.raw`\text{H}_2\text{CO}_3 \rightarrow \text{H}^+ + \text{HCO}_3^-`)}</div>
      <p>Mais H<sup>+</sup> significa pH mais baixo. O pH da superfície do oceano caiu de cerca de ${M.PH.pre} antes da indústria para cerca de ${M.PH.now} hoje (IPCC, 2021). A escala de pH é logarítmica, então</p>
      <div class="eq">${tex(String.raw`\frac{[\text{H}^+]_{\text{now}}}{[\text{H}^+]_{\text{before}}} = 10^{${M.PH.pre} - ${M.PH.now}} \approx ${F(M.H_FACTOR)}`)}</div>
      <p>cerca de ${pct(M.H_FACTOR - 1)} a mais de íons hidrogênio (muitas vezes arredondado para 30%).</p>
      <p><b>Por que as conchas sofrem.</b> Na figura, o íon hidrogênio (vermelho) se combina com um íon carbonato, transformando-o em bicarbonato:</p>
      <div class="eq">${tex(String.raw`\text{H}^+ + \text{CO}_3^{2-} \rightarrow \text{HCO}_3^-`)}</div>
      <p>Corais, mariscos, ostras, ouriços-do-mar e parte do plâncton constroem suas conchas e esqueletos de carbonato de cálcio, CaCO<sub>3</sub>, a partir de Ca<sup>2+</sup> e CO<sub>3</sub><sup>2−</sup>. Com menos carbonato na água, construir conchas custa mais energia, e em água ácida o bastante as conchas existentes se dissolvem. Como esses animais sustentam muitas teias alimentares marinhas, e os recifes de coral abrigam cerca de um quarto das espécies marinhas, a perda se espalha.</p>
      <p>A acidificação é causada pelo aumento do CO<sub>2</sub> no ar, principalmente pela queima de combustíveis fósseis; a única solução duradoura é emitir menos.</p>`,
    cam: { target: [ST.acid, 0.3, 0], az: 0, el: 6, dist: 30 }, lit: 'hion', look: {}, scene: 'acid',
    fig: "Ácido carbônico e carbonato",
  },
  {
    kicker: '9.8', title: "Espécies invasoras", sub: "espécies introduzidas que se espalham e dominam",
    body: `
      <p class="lede">Uma espécie invasora é aquela que as pessoas levaram, de propósito ou por acidente, a um lugar onde ela se espalha depressa e prejudica espécies nativas, ecossistemas ou a economia.</p>
      <p><b>Por que têm sucesso.</b> As invasoras costumam ser <b>generalistas</b> e <b>estrategistas r</b>: comem muitas coisas, toleram muitas condições e se reproduzem cedo e com frequência. No novo lugar, deixaram para trás os predadores, parasitas e competidores que as continham em sua terra. Elas superam as nativas na competição ou as comem, e podem mudar o próprio habitat.</p>
      <p><b>A figura</b> (hipotética): uma invasora chega a um porto e se espalha para fora, mancha por mancha. Sua propagação segue uma curva em S: um período de espera enquanto poucos indivíduos se estabelecem, depois uma propagação rápida, depois a estabilização quando preenche o habitat disponível. É por isso que a <b>detecção precoce e a resposta rápida</b> importam mais: o controle é mais barato enquanto a população é pequena.</p>
      <table class="data">
        <tr><th>invasora</th><th>como chegou</th><th>dano</th></tr>
        <tr><td>mexilhão-zebra</td><td>água de lastro de navios, Grandes Lagos, década de 1980</td><td>filtra o plâncton, entope tubulações de captação de água, sufoca mexilhões nativos</td></tr>
        <tr><td>kudzu</td><td>plantada no Sul dos EUA para controlar a erosão</td><td>cresce por cima das árvores nativas e as deixa na sombra</td></tr>
        <tr><td>carpa asiática</td><td>trazida para limpar tanques de aquicultura</td><td>supera os peixes nativos na competição por plâncton</td></tr>
        <tr><td>broca-do-freixo-esmeralda</td><td>em material de embalagem de madeira</td><td>matou centenas de milhões de freixos</td></tr>
        <tr><td>sapo-cururu</td><td>solto na Austrália para controlar besouros</td><td>envenena predadores nativos que o comem</td></tr>
      </table>
      <p><b>Controle.</b> Inspecionar e limpar a água de lastro, os barcos e a carga; remover as invasoras à mão, por armadilhas ou com herbicida; e, com cuidado, introduzir um predador natural (controle biológico), que pode se tornar invasor também, como aconteceu com o sapo-cururu.</p>`,
    cam: { target: [ST.inv - 1.0, -1.0, 0], az: -4, el: 18, dist: 40 }, lit: 'invader', look: {}, scene: 'inv',
    fig: "Uma invasora se espalhando",
  },
  {
    kicker: '9.9', title: "Espécies ameaçadas de extinção", sub: "quais espécies correm risco e como são protegidas",
    body: `
      <p class="lede">Uma espécie está em perigo de extinção quando corre risco de se extinguir em toda ou em grande parte da sua área de ocorrência; é vulnerável quando provavelmente passará a estar em perigo.</p>
      <p><b>Quem corre risco.</b> As espécies com dieta ou habitat especializados, área pequena, baixa taxa de reprodução (estrategistas K, como grandes mamíferos e aves) ou grandes territórios são as mais atingidas. O mesmo vale para espécies que as pessoas valorizam como alimento, troféu ou remédio.</p>
      <p><b>As causas</b> são principalmente a perda de habitat, seguida por espécies invasoras, sobre-exploração (incluindo a caça ilegal), poluição e mudança climática.</p>
      <p><b>Proteção.</b></p>
      <p>• A <b>Lei das Espécies Ameaçadas (Endangered Species Act)</b> (EUA, 1973) lista espécies ameaçadas, proíbe prejudicá-las e protege seu habitat crítico.</p>
      <p>• A <b>CITES</b> (1973, internacional) controla o comércio de espécies ameaçadas e de suas partes, como o marfim.</p>
      <p>• Áreas protegidas, reprodução em cativeiro e reintrodução, e restauração de habitat.</p>
      <p><b>A figura: a águia-de-cabeça-branca.</b> O DDT pulverizado nas lavouras sofreu biomagnificação ao longo das cadeias alimentares, e águias com níveis altos punham ovos de casca fina que quebravam. Em ${M.EAGLE[0][0]}, apenas ${k(M.EAGLE[0][1])} casais nidificantes eram conhecidos nos 48 estados contíguos. Depois que os EUA proibiram o DDT em 1972 e a águia foi protegida pela Endangered Species Act, os números se recuperaram: ${k(M.EAGLE[1][1])} casais em ${M.EAGLE[1][0]}, ${Math.round(M.EAGLE_X)} vezes mais, quando foi retirada da lista (US Fish and Wildlife Service). Um levantamento aéreo de ${M.EAGLE[2][0]} estimou ${k(M.EAGLE[2][1])} casais. As barras estão em escala logarítmica: cada linha de grade vale dez vezes a de baixo.</p>`,
    cam: { target: [ST.eagle - 0.8, 0, 0], az: -4, el: 4, dist: 32 }, lit: 'pairs', look: {}, scene: 'eagle',
    fig: "A recuperação da águia-de-cabeça-branca",
  },
  {
    kicker: '9.10', title: "Impactos humanos sobre a biodiversidade", sub: "perda e fragmentação de habitat e como reduzi-las",
    body: `
      <p class="lede">As principais ameaças à biodiversidade são resumidas na sigla inglesa <b>HIPPCO</b>: Habitat destruction (destruição de habitat), Invasive species (espécies invasoras), Population growth (crescimento populacional), Pollution (poluição), Climate change (mudança climática) e Overexploitation (superexploração).</p>
      <p><b>Fragmentação de habitat.</b> Estradas, fazendas, extração de madeira e cidades quebram grandes habitats em fragmentos pequenos e isolados. Cada corte aumenta a borda. Perto da borda há mais luz, vento e ressecamento, e mais predadores, parasitas e espécies invasoras; as espécies que precisam do interior profundo da floresta não conseguem viver ali.</p>
      <p><b>A figura</b> (hipotética): uma floresta de ${Fr.L} km × ${Fr.L} km, ${M.AREA} km², em que os efeitos de borda penetram ${Fr.d} km. Inteira, seu interior é (${Fr.L} − 2 × ${Fr.d})² = ${M.INT_WHOLE} km². Duas estradas a cortam em quatro quadrados de ${Fr.L / 2} km, cada um com interior (${Fr.L / 2} − 2 × ${Fr.d})² = ${(Fr.L / 2 - 2 * Fr.d) ** 2} km²:</p>
      <div class="eq">${tex(String.raw`4 \times ${(Fr.L / 2 - 2 * Fr.d) ** 2} = ${M.INT_CUT}\ \text{km}^2`)}</div>
      <div class="eq">${tex(String.raw`\frac{${M.INT_WHOLE} - ${M.INT_CUT}}{${M.INT_WHOLE}} \times 100 = ${F((M.INT_WHOLE - M.INT_CUT) / M.INT_WHOLE * 100, 0)}\%\ \text{lost}`)}</div>
      <p>As estradas ocupam quase nenhuma área, e mesmo assim ${F((M.INT_WHOLE - M.INT_CUT) / M.INT_WHOLE * 100, 0)}% do habitat interior desaparece. Fragmentos pequenos e isolados também abrigam populações pequenas, que perdem diversidade genética e são facilmente eliminadas (biogeografia de ilhas, 2.3).</p>
      <p><b>Outras pressões.</b> A superexploração (pesca excessiva, caça ilegal, comércio de animais de estimação); a poluição; a mudança climática que desloca os habitats mais rápido do que as espécies conseguem acompanhar; e a domesticação e a monocultura, que estreitam a diversidade genética de lavouras e rebanhos.</p>
      <p><b>Formas de reduzir a perda.</b> Proteger grandes reservas; <b>corredores de habitat</b> que ligam os fragmentos para que os animais possam se mover e as populações se misturar; passagens de fauna por cima e por baixo das estradas; restaurar o habitat perdido; e o uso sustentável da terra, como a extração seletiva de madeira em vez do corte raso.</p>`,
    cam: { target: [ST.frag, -2.2, 0], az: 18, el: 40, dist: 31 }, lit: 'interior', look: {}, scene: 'frag',
    fig: "Habitat de borda e de interior",
  },
];

const T = s => M.water(s.c);
export const PLATES = {
  ground: { text: "A superfície absorve a luz solar e, sendo quente, irradia infravermelho. Quanto mais quente, mais irradia.", facts: () => [["luz solar absorvida", `${BU.absSurface} W/m²`], ["infravermelho emitido", `${BU.surfaceIR} W/m²`]] },
  atmos: { text: "O nitrogênio e o oxigênio, 99% do ar seco, quase não absorvem infravermelho. O efeito estufa vem dos poucos gases que absorvem.", facts: () => [["luz solar que absorve", `${BU.absAtm} W/m²`]] },
  ghg: { text: "As moléculas de três ou mais átomos (CO₂, H₂O, CH₄, N₂O) vibram ao absorver infravermelho e depois o reemitem em uma direção aleatória: para o espaço ou de volta para baixo.", facts: () => [["PAG do metano", `${M.gwp('ch4')}`], ["PAG do óxido nitroso", `${M.gwp('n2o')}`]] },
  sun: { text: "A luz solar é em sua maior parte luz visível, que o ar deixa passar. Cerca de 30% são refletidos; o resto aquece o ar e o solo.", facts: () => [["chegando, média", `${BU.incoming} W/m²`], ['reflected', `${BU.reflected} W/m²`]] },
  ir: { text: "A superfície irradia infravermelho. Parte escapa para o espaço por brechas onde nenhum gás absorve; a maior parte fica retida na atmosfera. (As faixas da figura são esquemáticas.)", facts: () => [["da superfície", `${BU.surfaceIR} W/m²`], ["saindo para o espaço", `${BU.outIR} W/m²`]] },
  back: { text: "Infravermelho reemitido para baixo por gases de efeito estufa e nuvens: o efeito estufa. Mais gás de efeito estufa, mais dele.", facts: () => [["de volta à superfície", `${BU.backIR} W/m²`], ["superfície, sem ele", `${F(M.T_BARE_C, 0)} °C`], ["superfície, com isso", `cerca de ${M.T_MEAN_C} °C`]] },
  cfc: { text: "CFC-11 (CFCl₃), antes usado em aerossóis e espumas. Ele é pouco reativo no ar inferior, então sobrevive o suficiente para chegar à estratosfera.", facts: () => [["átomos de cloro", '3']] },
  uv: { text: "O ultravioleta forte (UV-C), presente só no alto da estratosfera, tem energia suficiente para romper uma ligação carbono–cloro.", facts: () => [] },
  cl: { text: "Cloro livre. Ele toma um oxigênio do O₃ e depois o entrega a um átomo de O livre, formando O₂, e fica pronto para começar de novo: um catalisador.", facts: s => [['step', M.ozStep(s.c)], ["O₃ destruído por Cl", `over ${k(M.OZONE.perCl)}`]] },
  o3: { text: "O ozônio absorve UV-B e UV-C, protegendo a vida no solo de danos ao DNA.", facts: () => [['layer', `${M.OZONE.layer[0]}–${M.OZONE.layer[1]} km de altitude`]] },
  oatom: { text: "Átomos de oxigênio livres se formam na estratosfera quando o UV divide O₂ e O₃. O ClO encontra um deles e entrega seu oxigênio a ele.", facts: () => [] },
  cfc12: { text: "CFC-12 (CCl₂F₂), antes o refrigerante usual em geladeiras e ar-condicionado de carros.", facts: () => [["GWP (100 anos)", k(M.gwp('cfc12'))], ["banido pelo", `Protocolo de Montreal, ${M.MONTREAL}`]] },
  hfc: { text: "O HFC-134a tem só carbono, hidrogênio e flúor. Sem cloro, não há perda de ozônio; mas ele retém muito calor.", facts: () => [["GWP (100 anos)", k(M.gwp('hfc'))], ["reduzido gradualmente pela", `Emenda de Kigali, ${M.KIGALI}`]] },
  freecl: { text: "Cada cloro liberado de um CFC pode destruir muitos milhares de moléculas de ozônio.", facts: () => [] },
  uv2: { text: "A mesma luz ultravioleta chega às duas moléculas; só a que tem cloro libera um destruidor de ozônio.", facts: () => [] },
  keel: { text: "CO₂ mensal em Mauna Loa: as médias anuais (NOAA, 1959–2025) com o ciclo sazonal médio de 2015–2024 sobreposto.", facts: s => { const t = M.keelT(s.c); return [['year', F(t, 1)], ['CO₂', `${F(M.co2(t), 1)} ppm`]]; } },
  trend: { text: "A média anual. Ela sobe mais rápido a cada década.", facts: () => [['1960s', `${F(M.RATE_FIRST)} ppm/yr`], [`${M.CO2_Y1 - 10}–${M.CO2_Y1}`, `${F(M.RATE_LAST)} ppm/yr`]] },
  warm: { text: "Anos mais quentes que a média de 1951–1980 (NASA GISTEMP v4). Desde 1980, quase todos os anos são.", facts: s => { const y = Math.min(Math.floor(M.tempT(s.c)), M.T_Y1); return [['year', `${y}`], ['anomaly', `${sgn(M.tempYear(y))} °C`]]; } },
  cool: { text: "Anos mais frios que a média de 1951–1980. Quase todos são anteriores a 1980.", facts: () => [] },
  zero: { text: "A temperatura média global de 1951–1980, a linha de base a partir da qual a NASA mede cada ano.", facts: () => [] },
  skeleton: { text: "Os pólipos de coral constroem seus esqueletos de carbonato de cálcio. Camada sobre camada, ao longo de séculos, eles formam o recife.", facts: () => [] },
  polyp: { text: "Um pólipo de coral, um animal aparentado das águas-vivas. Sua cor vem sobretudo das algas em seu tecido; sem elas, ele é branco.", facts: s => [["algas restantes", pct(1 - M.expelled(T(s)))]] },
  algae: { text: "Zooxantelas: algas fotossintetizantes que fornecem ao coral a maior parte do seu alimento. Sob estresse térmico, o coral as expulsa.", facts: s => [['water', `${F(T(s), 1)} °C`], ['expelled', pct(M.expelled(T(s)))]] },
  thermo: { text: `Um recife hipotético cujo mês mais quente tem média de ${M.REEF.mmm} °C. O branqueamento começa cerca de 1 °C acima disso.`, facts: s => [['water', `${F(T(s), 1)} °C`], ['threshold', `${M.BLEACH_AT} °C`]] },
  sea: { text: "A água do mar absorve CO₂ do ar. Quanto mais CO₂ no ar, mais se dissolve.", facts: () => [["pH antes da industrialização", `about ${M.PH.pre}`], ["pH agora", `about ${M.PH.now}`]] },
  shell: { text: "Conchas e esqueletos de carbonato de cálcio são construídos com Ca²⁺ e CO₃²⁻. Menos íons carbonato tornam a construção mais difícil.", facts: () => [] },
  co2in: { text: "Uma molécula de CO₂ do ar. Com a água, ela forma o ácido carbônico, H₂CO₃.", facts: s => [['step', M.acStep(s.c)]] },
  water: { text: "A água se une ao CO₂ para formar o ácido carbônico; seu oxigênio se torna o terceiro oxigênio do ácido.", facts: () => [] },
  hion: { text: "O íon hidrogênio liberado pelo ácido carbônico. Ele reduz o pH e captura íons carbonato.", facts: s => [['step', M.acStep(s.c)], ["H⁺ desde a industrialização", `aumento de cerca de ${pct(M.H_FACTOR - 1)}`]] },
  carb: { text: "Um íon carbonato a caminho de uma concha, até que um íon hidrogênio o transforma em bicarbonato, que as conchas não conseguem usar.", facts: () => [] },
  land: { text: "Uma paisagem de habitat nativo (hipotética), dividida em manchas para acompanhar a disseminação.", facts: s => [["manchas invadidas", `${M.invCells(M.invT(s.c))} of ${M.INV_N}`]] },
  port: { text: "A maioria das invasões começa onde chegam mercadorias e pessoas: portos, estradas, jardins e lojas de animais.", facts: () => [] },
  natives: { text: "As espécies nativas diminuem onde o invasor toma seu espaço, luz, alimento ou água.", facts: () => [] },
  invader: { text: "O invasor: de reprodução rápida e livre de seus inimigos naturais, ele se espalha para fora do ponto onde chegou.", facts: s => { const t = M.invT(s.c); return [["anos desde a chegada", F(t, 1)], ["parcela invadida", pct(M.invaded(t))]]; } },
  spread: { text: "A parcela da paisagem invadida: uma fase de latência, disseminação rápida e depois um patamar quando resta pouco a tomar.", facts: s => { const t = M.invT(s.c); return [['years', F(t, 1)], ['share', pct(M.invaded(t))]]; } },
  pairs: { text: `Casais de águias-de-cabeça-branca nidificando nos 48 estados contíguos dos EUA (USFWS). O valor de ${M.EAGLE[2][0]} é uma estimativa de levantamento aéreo, um método diferente das contagens de ninhos anteriores.`, facts: () => M.EAGLE.map(([y, n]) => [`${y}`, k(n)]) },
  laws: { text: "O DDT foi proibido nos EUA em 1972; a Lei das Espécies Ameaçadas de 1973 protegeu a águia e seus ninhos. Ela saiu da lista de espécies ameaçadas em 2007.", facts: () => [] },
  forest: { text: `Uma floresta quadrada hipotética, com ${Fr.L} km de lado.`, facts: () => [['area', `${M.AREA} km²`]] },
  edge: { text: `Habitat de borda: a menos de ${Fr.d} km de uma borda, onde luz, vento, predadores e invasores penetram.`, facts: s => [["área de borda", `${F(M.AREA - M.interiorNow(M.cut(s.c)), 0)} km²`]] },
  interior: { text: "Habitat interior, longe de qualquer borda: o que as espécies de floresta profunda precisam. Ele diminui muito mais rápido que a área da floresta.", facts: s => [['interior', `${F(M.interiorNow(M.cut(s.c)), 0)} km²`], ["floresta inteira", `${M.INT_WHOLE} km²`], ["cortada em quatro", `${M.INT_CUT} km²`]] },
  roads: { text: "Duas estradas cortando a floresta. Ocupam pouca área, mas acrescentam borda dos dois lados de cada uma.", facts: () => [] },
};
