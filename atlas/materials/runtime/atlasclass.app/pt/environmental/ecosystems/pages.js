// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => Math.round(x).toLocaleString('en-US');                 // 10,000
const pct = x => `${Math.round(x * 100)}%`;
const C = M.CBUDGET, WF = M.WFLUX, H = M.HOPPER;

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "O mundo vivo: ecossistemas", sub: "como a energia flui e a matéria circula",
    body: `
      <p class="lede">Um ecossistema é tudo o que vive em uma área junto com o mundo não vivo de que depende. Este capítulo acompanha duas coisas através dele: a energia, que flui em uma só direção, e a matéria, que dá voltas.</p>
      <p>A figura é uma pirâmide de energia. Os produtores captam cerca de ${M.SUN_CAPTURED}% da luz solar que chega a eles, aqui ${k(M.pEnergy(0))} kcal por metro quadrado por ano. Cada nível acima fica com apenas cerca de ${pct(M.RULE)} do nível abaixo; o resto sai como calor (vermelho). É por isso que o topo é tão pequeno.</p>
      <p>O capítulo começa com a forma como as espécies interagem e onde vivem: os biomas em terra e na água, definidos por clima, luz e nutrientes. Depois acompanha átomos de carbono, nitrogênio, fósforo e água em seus ciclos entre seres vivos, ar, água e rocha. Por fim, acompanha a energia: quanto os produtores captam, como ela passa pelos níveis tróficos e como as cadeias alimentares se entrelaçam em teias.</p>`,
    cam: { target: [ST.pyr - 0.2, -0.8, 0], az: 24, el: 20, dist: 32 }, lit: 'heatP', look: {}, scene: 'pyr',
    fig: "Energia através de um ecossistema",
  },
  {
    kicker: '1.1', title: "Introdução aos ecossistemas", sub: "como as espécies interagem e como a competição é reduzida",
    body: `
      <p class="lede">Um <b>ecossistema</b> é o conjunto de todos os organismos de uma área junto com as partes não vivas (abióticas) de que dependem: água, solo, ar, luz solar e temperatura. As partes vivas (bióticas) estão ligadas entre si por quem come quem e quem compete com quem.</p>
      <p>Na <b>predação</b>, um predador come outro organismo, sua presa. A <b>simbiose</b> é uma interação próxima e de longo prazo entre duas espécies; seus três tipos são mutualismo, comensalismo e parasitismo.</p>
      <table class="data">
        <tr><th>interação</th><th>espécie 1</th><th>espécie 2</th><th>exemplo</th></tr>
        ${M.INTERACTIONS.map(([n, a, b, e]) => `<tr><td>${n}</td><td>${a}</td><td>${b}</td><td>${e}</td></tr>`).join('')}
      </table>
      <p>(+ é beneficiada, − é prejudicada, 0 não é afetada.) Um parasita costuma se alimentar do hospedeiro sem matá-lo logo; um predador mata a presa.</p>
      <p>A <b>competição</b> acontece sempre que um recurso é limitado: comida, água, luz, locais de nidificação. Pode ocorrer entre membros de uma mesma espécie ou entre espécies diferentes, e prejudica os dois lados, já que cada um fica com menos do que teria sozinho.</p>
      <p>A <b>partição de recursos</b> reduz a competição: as espécies dividem um recurso usando-o de maneiras, lugares ou momentos diferentes.</p>
      <ul>
        <li><b>Temporal:</b> em horários diferentes, como os gaviões que caçam de dia e as corujas à noite.</li>
        <li><b>Espacial:</b> em lugares diferentes, como as mariquitas da figura.</li>
        <li><b>Morfológica:</b> com características do corpo diferentes, como tentilhões cujos bicos se ajustam a sementes de tamanhos diferentes.</li>
      </ul>
      <p><b>A figura.</b> Várias espécies de mariquitas comem insetos nas mesmas florestas de abetos. Na década de 1950, Robert MacArthur observou onde cada uma se alimentava. A mariquita-de-cape-may (vermelha) se alimentava sobretudo perto do topo e das pontas externas. A mariquita-de-peito-baio (azul) se alimentava no meio, perto do tronco. A mariquita-de-uropígio-amarelo (preta) se alimentava na parte baixa da árvore. Elas dividem as árvores, mas cada uma tem sua própria parte delas.</p>`,
    cam: { target: [ST.part + 1.4, -0.1, 0], az: 18, el: 10, dist: 27 }, lit: 'capemay', look: {}, scene: 'part',
    fig: "Mariquitas dividindo um abeto",
  },
  {
    kicker: '1.2', title: "Biomas terrestres", sub: "temperatura e precipitação decidem o que cresce",
    body: `
      <p class="lede">Um <b>bioma</b> é uma grande região cujas plantas e animais estão adaptados ao seu clima. Em terra, os dois números que mais importam são a temperatura média e a precipitação anual.</p>
      <p><b>A figura</b> é um diagrama climático. Cada disco é um lugar típico de um bioma, posicionado por sua temperatura média anual (na horizontal) e sua precipitação (na vertical). O ponto vermelho visita cada um por vez. As faixas reais são amplas e se sobrepõem: um bioma é um padrão, não uma cerca.</p>
      <table class="data">
        <tr><th>bioma</th><th>°C</th><th>cm/ano</th><th>o que o caracteriza</th></tr>
        ${M.BIOMES.map(b => `<tr><td>${b.name}</td><td>${F(b.temp, 0)}</td><td>${b.precip}</td><td>${b.note}</td></tr>`).join('')}
      </table>
      <p>Leia o diagrama em duas direções. Subindo com a temperatura fixa, mais chuva significa plantas mais numerosas e mais altas: a cerca de 10 °C, a pradaria dá lugar à floresta sazonal e depois à floresta tropical úmida. Indo para o lado, o calor define a duração da estação de crescimento: a tundra e o deserto recebem pouca chuva, mas um é congelado e o outro é quente.</p>
      <p>Os <b>nutrientes do solo</b> acompanham a decomposição. Em uma floresta tropical úmida, o calor e a chuva decompõem a matéria morta depressa e as plantas reabsorvem os nutrientes na hora, então o próprio solo é fino e pobre. Na tundra e na taiga, o frio retarda a decomposição e os nutrientes ficam presos na matéria morta.</p>
      <p>Onde se encontram árvores para madeira, água doce e outros recursos da terra depende do clima, da geografia, da latitude, da altitude, dos nutrientes e do solo. Os biomas não são fixos: seus limites já se moveram no passado e estão se deslocando de novo com o aquecimento do clima. Subir uma montanha é como viajar em direção a um polo: os biomas mudam com a altitude como mudam com a latitude.</p>`,
    cam: { target: [ST.biome + 0.2, 0.2, 0], az: 0, el: 4, dist: 28 }, lit: 'place', look: {}, scene: 'biome',
    fig: "Biomas em um diagrama climático",
  },
  {
    kicker: '1.3', title: "Biomas aquáticos", sub: "salinidade, profundidade, luz e nutrientes",
    body: `
      <p class="lede">Na água, os fatores decisivos são a <b>salinidade</b>, a <b>profundidade</b>, a <b>turbidez</b> (quão turva é a água), os <b>nutrientes</b> e a <b>temperatura</b>. Juntos, eles decidem onde se encontram os peixes e outros recursos aquáticos.</p>
      <p>Os biomas de <b>água doce</b> são riachos, rios, lagoas e lagos; são uma fonte vital de água potável. Os biomas <b>marinhos</b> são os oceanos, os recifes de coral, os manguezais e os estuários.</p>
      <p><b>Um lago</b> tem quatro zonas, mostradas na figura.</p>
      <ul>
        <li><b>Litoral:</b> a margem rasa, onde a luz chega ao fundo e crescem plantas enraizadas.</li>
        <li><b>Limnética:</b> água aberta perto da superfície, bem iluminada para o fitoplâncton fazer fotossíntese.</li>
        <li><b>Profunda:</b> água aberta e funda, abaixo da luz, onde há pouca ou nenhuma fotossíntese.</li>
        <li><b>Bentônica:</b> o sedimento do fundo, onde vivem minhocas, larvas de insetos e decompositores.</li>
      </ul>
      <p><b>A luz diminui com a profundidade.</b> Cada metro de água absorve a mesma fração da luz que chega a ele. Neste lago (hipotético, de água clara), a luz cai pela metade a cada ${F(M.HALF_DEPTH)} m:</p>
      <div class="eq">${tex(String.raw`I = I_0\,e^{-kz}, \quad k = ${M.KLIGHT.toFixed(2)}\ \text{m}^{-1}`)}</div>
      <p>A ${M.LAKE.photic} m resta apenas ${F(M.light(M.LAKE.photic), 0)}% da luz da superfície. Essa profundidade costuma ser tomada como o limite inferior da <b>zona fótica</b>, a camada onde a fotossíntese pode superar a respiração. Uma água turva tem um <i>k</i> maior e uma zona fótica mais rasa.</p>
      <p>As <b>áreas úmidas</b> têm solo saturado de água durante boa parte do ano. Elas filtram poluentes, absorvem águas de enchente e recarregam o lençol freático. Os <b>estuários</b>, onde os rios encontram o mar, misturam água doce e salgada; ali crescem pântanos salgados e manguezais, e os rios trazem os nutrientes que os tornam muito produtivos. Os <b>recifes de coral</b> crescem em águas quentes, rasas e claras, construídos por corais que vivem em mutualismo com algas em seus tecidos. O <b>oceano aberto</b> é pobre em nutrientes por metro quadrado, mas é tão vasto que suas algas realizam cerca de metade da fotossíntese da Terra, fornecendo grande parte do oxigênio do ar e absorvendo dióxido de carbono.</p>`,
    cam: { target: [ST.lake + 0.4, -0.6, 0], az: 10, el: 6, dist: 37 }, lit: 'light', look: {}, scene: 'lake',
    fig: "Zonas de um lago",
  },
  {
    kicker: '1.4', title: "O ciclo do carbono", sub: "fontes, sumidouros e o carbono que fica no ar",
    body: `
      <p class="lede">O ciclo do carbono é o movimento de átomos de carbono entre <b>fontes</b>, que liberam carbono, e <b>sumidouros</b>, que absorvem mais do que liberam.</p>
      <p><b>Trocas rápidas.</b> A fotossíntese retira CO<sub>2</sub> do ar e o incorpora ao açúcar: um sumidouro. A respiração celular de plantas, animais e decompositores o devolve: uma fonte. O CO<sub>2</sub> também se dissolve na água da superfície do oceano e volta a sair. Essas trocas movem o carbono em anos a séculos.</p>
      <p><b>Reservas lentas.</b> Alguns reservatórios guardam carbono por milhões de anos. Organismos marinhos constroem conchas de carbonato de cálcio que se depositam e viram calcário. Plantas e plâncton mortos, soterrados antes de se decompor, viraram carvão, petróleo e gás natural. Queimar esses <b>combustíveis fósseis</b> libera, em décadas, carbono que ficou preso por milhões de anos.</p>
      <table class="data">
        <tr><th>reservatório</th><th>carbono (GtC)</th></tr>
        ${M.RESERVOIRS.map(([n, v]) => `<tr><td>${n}</td><td>${v}</td></tr>`).join('')}
      </table>
      <p><b>O balanço da atmosfera</b>, em média de 2010–2019 (Global Carbon Budget 2020), em gigatoneladas de carbono por ano:</p>
      <table class="data">
        <tr><th>fontes</th><th>GtC/ano</th><th>sumidouros</th><th>GtC/ano</th></tr>
        <tr><td>combustíveis fósseis e cimento</td><td>${C.fossil}</td><td>plantas terrestres e solos</td><td>${C.land}</td></tr>
        <tr><td>mudança no uso da terra</td><td>${C.landUse}</td><td>oceano</td><td>${C.ocean}</td></tr>
        <tr><th>total</th><th>${F(M.C_SOURCES)}</th><th>total</th><th>${F(M.C_SINKS)}</th></tr>
      </table>
      <p>O que os sumidouros não absorvem fica no ar: ${F(M.C_SOURCES)} − ${F(M.C_SINKS)} = ${F(M.C_GROWTH)} GtC por ano, cerca de ${pct(M.C_GROWTH / M.C_SOURCES)} do que foi liberado. Uma parte por milhão de CO<sub>2</sub> na atmosfera equivale a ${M.GTC_PER_PPM} GtC, então:</p>
      <div class="eq">${tex(String.raw`\frac{${F(M.C_GROWTH)}\ \text{GtC/yr}}{${M.GTC_PER_PPM}\ \text{GtC/ppm}} = ${F(M.PPM_PER_YR)}\ \text{ppm per year}`)}</div>
      <p><b>A figura.</b> Cada bola é ${M.C_TOKEN} GtC. Em um ano, ${Math.round(M.C_SOURCES / M.C_TOKEN)} despejam-se no ar (vermelho) e ${Math.round(M.C_SINKS / M.C_TOKEN)} saem dele, para as plantas (preto) e o oceano (azul). A camada vermelha é o que sobra: o aumento do CO<sub>2</sub> atmosférico no ano.</p>`,
    cam: { target: [ST.carbon - 0.4, 0.8, 0], az: 8, el: 8, dist: 37 }, lit: 'added', look: {}, scene: 'carbon',
    fig: "O balanço de carbono da atmosfera",
  },
  {
    kicker: '1.5', title: "O ciclo do nitrogênio", sub: "fixação, assimilação, amonificação, nitrificação, desnitrificação",
    body: `
      <p class="lede">O ciclo do nitrogênio é o movimento de átomos e moléculas que contêm nitrogênio entre fontes e sumidouros. Microrganismos do solo realizam a maior parte de suas etapas.</p>
      <p>O nitrogênio está em toda proteína e em todo ácido nucleico. A <b>atmosfera</b>, com ${M.AIR_N2}% de N<sub>2</sub>, é de longe o maior reservatório, mas a ligação tripla do N<sub>2</sub> é tão forte que plantas e animais não conseguem usá-lo. Os outros reservatórios, no solo, na água e nos seres vivos, guardam compostos de nitrogênio por períodos relativamente curtos.</p>
      <p><b>A figura</b> acompanha um átomo de nitrogênio (vermelho) pelas cinco etapas.</p>
      <ol>
        <li><b>Fixação de nitrogênio.</b> Certas bactérias do solo convertem o N<sub>2</sub> atmosférico em amônia (NH<sub>3</sub>). Algumas vivem livres no solo; outras vivem nos nódulos das raízes de leguminosas, como feijão e trevo, em mutualismo. No solo, a amônia logo vira amônio (NH<sub>4</sub><sup>+</sup>), que fica disponível para os seres vivos.</li>
        <li><b>Assimilação.</b> As plantas absorvem amônio ou nitrato pelas raízes e incorporam o nitrogênio a proteínas e ao DNA. Os animais o assimilam comendo plantas ou outros animais.</li>
        <li><b>Amonificação.</b> Quando organismos morrem ou excretam resíduos, os decompositores quebram os compostos de nitrogênio e liberam amônio no solo.</li>
        <li><b>Nitrificação.</b> Outras bactérias do solo convertem o amônio em nitrito (NO<sub>2</sub><sup>−</sup>) e depois em nitrato (NO<sub>3</sub><sup>−</sup>), que as plantas também absorvem com facilidade.</li>
        <li><b>Desnitrificação.</b> Em solo encharcado e pobre em oxigênio, bactérias convertem o nitrato de volta em N<sub>2</sub> (e um pouco de N<sub>2</sub>O), que retorna à atmosfera.</li>
      </ol>
      <p><b>Por que o nitrogênio limita o crescimento.</b> A quantidade de nitrogênio utilizável que um solo guarda é limitada pela velocidade com que ele é fixado. Em muitos ecossistemas, isso faz do nitrogênio o fator que limita a produção primária: adicione-o e as plantas crescem mais.</p>
      <p><b>Mudanças causadas pelo ser humano.</b> A indústria hoje fixa N<sub>2</sub> em escala enorme para fazer fertilizante (o processo de Haber–Bosch), e a queima de combustíveis libera óxidos de nitrogênio. O fertilizante que escorre dos campos leva nitrato a rios e lagos, alimentando florações de algas (eutrofização); em solo muito fertilizado, a desnitrificação libera mais N<sub>2</sub>O, um gás de efeito estufa.</p>`,
    cam: { target: [ST.nitro, 0.9, 0], az: 6, el: 6, dist: 33 }, lit: 'atomN', look: {}, scene: 'nitro',
    fig: "Um átomo de nitrogênio através do ciclo",
  },
  {
    kicker: '1.6', title: "O ciclo do fósforo", sub: "um ciclo lento através da rocha, sem fase gasosa",
    body: `
      <p class="lede">O ciclo do fósforo é o movimento de átomos e moléculas que contêm fósforo entre fontes e sumidouros. Diferentemente do carbono e do nitrogênio, não tem uma parte atmosférica significativa: o fósforo se move apenas por rocha, solo, água e seres vivos.</p>
      <p>Os seres vivos precisam de fósforo para o DNA e o RNA, para o ATP e para os fosfolipídios de toda membrana celular, e os vertebrados também para ossos e dentes.</p>
      <p><b>A figura</b> acompanha um átomo de fósforo (vermelho):</p>
      <table class="data">
        <tr><th>onde está</th><th>permanência típica</th><th>como sai</th></tr>
        ${M.PSTOPS.map(s => `<tr><td>${s.name}</td><td>${s.time}</td><td>${s.step}</td></tr>`).join('')}
      </table>
      <p>Os principais reservatórios são a <b>rocha</b> e os <b>sedimentos oceânicos</b> que contêm minerais com fósforo. A chuva e as raízes intemperizam a rocha, liberando fosfato (PO<sub>4</sub><sup>3−</sup>) que os produtores absorvem. Os consumidores o obtêm comendo; os resíduos e a decomposição o devolvem ao solo. O escoamento superficial leva fosfato a lagos e ao oceano, onde ele se deposita em sedimento. Ao longo de milhões de anos, o sedimento vira rocha, e o soerguimento tectônico a ergue de novo.</p>
      <p><b>Por que o fósforo limita o crescimento.</b> As rochas se intemperizam devagar, então o fósforo é relativamente escasso nos ecossistemas. Ele costuma ser o nutriente limitante para os produtores, em especial na água doce e em alguns ecossistemas terrestres.</p>
      <p><b>Mudanças causadas pelo ser humano.</b> A rocha fosfática é minerada para fazer fertilizante, e durante muito tempo se adicionaram fosfatos aos detergentes. O escoamento dos campos e o esgoto levam fósforo aos lagos, onde ele era o nutriente limitante: as algas proliferam e depois morrem, e a decomposição delas consome o oxigênio dissolvido (eutrofização).</p>`,
    cam: { target: [ST.phos, 0.4, 0], az: 6, el: 6, dist: 35 }, lit: 'atomP', look: {}, scene: 'phos',
    fig: "Um átomo de fósforo através do ciclo",
  },
  {
    kicker: '1.7', title: "O ciclo hidrológico (da água)", sub: "movido pelo sol",
    body: `
      <p class="lede">O ciclo hidrológico é o movimento da água, como sólido, líquido e gás, entre fontes e sumidouros. A energia do sol o move.</p>
      <p>O sol aquece o oceano e a água <b>evapora</b>. As plantas retiram água do solo e a liberam pelas folhas (<b>transpiração</b>; junto com a evaporação da terra, <b>evapotranspiração</b>). O vapor sobe, esfria e <b>condensa</b> em nuvens, e cai como <b>precipitação</b>. Em terra, ela ou penetra no solo (<b>infiltração</b>), recarregando a água subterrânea nos aquíferos, ou corre pela superfície como <b>escoamento</b> até rios, lagos e o mar.</p>
      <p><b>Onde está a água</b> (Shiklomanov, 1993):</p>
      <table class="data">
        <tr><th>reservatório</th><th>% da água da Terra</th></tr>
        ${M.WSTORE.map(([n, v]) => `<tr><td>${n}</td><td>${v}</td></tr>`).join('')}
      </table>
      <p>Os oceanos são o reservatório principal. Apenas ${M.FRESH}% de toda a água é doce, e ${M.ICE_OF_FRESH}% dela está congelada em calotas polares e geleiras, com a maior parte do resto no subsolo. As calotas polares e a água subterrânea são os próximos maiores reservatórios, muito menores que o oceano.</p>
      <p><b>Os fluxos anuais</b> (Trenberth e outros, 2007), em milhares de km³:</p>
      <table class="data">
        <tr><th></th><th>oceano</th><th>terra</th></tr>
        <tr><td>evaporação, evapotranspiração</td><td>${WF.oceanEvap}</td><td>${WF.et}</td></tr>
        <tr><td>precipitação</td><td>${WF.oceanPrecip}</td><td>${WF.landPrecip}</td></tr>
      </table>
      <p>O oceano perde ${WF.oceanEvap} − ${WF.oceanPrecip} = ${M.W_TRANSPORT} a mais do que chove de volta sobre ele; esse vapor é soprado para a terra. A terra recebe ${WF.landPrecip} − ${WF.et} = ${M.W_RUNOFF} a mais do que devolve ao ar, e os devolve ao mar como escoamento e água subterrânea. O ciclo se equilibra.</p>
      <p><b>A figura.</b> Cada gota é ${M.W_TOKEN} mil km³. A maior parte da água que o sol tira do oceano cai direto de volta nele; uma pequena parte é levada para o interior e chove sobre a terra.</p>`,
    cam: { target: [ST.water + 1.0, 1.2, 0], az: 8, el: 6, dist: 37 }, lit: 'sunW', look: {}, scene: 'water',
    fig: "O ciclo da água",
  },
  {
    kicker: '1.8', title: "Produtividade primária", sub: "bruta, líquida e o que a limita",
    body: `
      <p class="lede">A <b>produtividade primária</b> é a taxa com que os produtores convertem energia solar em compostos orgânicos por fotossíntese. Ela é medida como energia (ou massa) por unidade de área por unidade de tempo, como kcal/m²/ano.</p>
      <p>A <b>produtividade primária bruta</b> (PPB) é a taxa total de fotossíntese em uma área. Os produtores queimam parte do que produzem em sua própria respiração celular (R). O que sobra, armazenado como nova matéria vegetal e disponível para os consumidores, é a <b>produtividade primária líquida</b>:</p>
      <div class="eq">${tex(String.raw`\text{NPP} = \text{GPP} - R`)}</div>
      <p><b>Exemplo</b> (hipotético). Uma floresta fixa ${k(M.FOREST.gpp)} g de matéria vegetal por m² em um ano e respira ${k(M.FOREST.r)} g dela. PPL = ${k(M.FOREST.gpp)} − ${k(M.FOREST.r)} = ${k(M.FOREST_NPP)} g/m²/ano, ${pct(M.FOREST_NPP / M.FOREST.gpp)} da PPB. É a barra empilhada sob o gráfico.</p>
      <p><b>A figura</b> ordena a PPL média por ecossistema (Whittaker, 1975):</p>
      <table class="data">
        <tr><th>ecossistema</th><th>PPL (g/m²/ano)</th></tr>
        ${M.NPP.map(([n, v]) => `<tr><td>${n}</td><td>${k(v)}</td></tr>`).join('')}
      </table>
      <p>A produtividade é mais alta onde luz, água, calor e nutrientes são abundantes: recifes, florestas tropicais úmidas, pântanos e estuários, onde os rios trazem nutrientes. Os desertos são limitados pela água, a tundra pelo frio e o oceano aberto pela escassez de nutrientes. Mesmo assim, o oceano aberto cobre tanto do planeta que sua produção total é enorme.</p>
      <p><b>Luz na água.</b> A água absorve as cores da luz solar de modo desigual. A luz vermelha é absorvida nos primeiros metros, enquanto a luz azul penetra mais fundo, além de 100 m em água oceânica clara, então a maioria dos produtores aquáticos vive perto da superfície.</p>
      <p><b>Eficiência.</b> Os produtores captam apenas cerca de ${M.SUN_CAPTURED}% da luz solar que chega a eles; o resto é refletido, atravessa ou aquece as folhas.</p>`,
    cam: { target: [ST.npp + 0.4, 0.2, 0], az: 0, el: 2, dist: 30 }, lit: 'nppNow', look: {}, scene: 'npp',
    fig: "Produtividade primária líquida por ecossistema",
  },
  {
    kicker: '1.9', title: "Níveis tróficos", sub: "as leis da termodinâmica em uma cadeia alimentar",
    body: `
      <p class="lede">Todos os ecossistemas dependem de um suprimento contínuo de energia, quase sempre vinda do sol. A energia entra como luz, passa de organismo para organismo como alimento e sai como calor.</p>
      <p>Cada etapa de alimentação é um <b>nível trófico</b>:</p>
      <table class="data">
        <tr><th>nível</th><th>o que come</th><th>exemplos</th></tr>
        <tr><td>produtores (autótrofos)</td><td>produzem alimento por fotossíntese</td><td>capim, árvores, algas</td></tr>
        <tr><td>consumidores primários</td><td>produtores</td><td>herbívoros: gafanhotos, veados</td></tr>
        <tr><td>consumidores secundários</td><td>consumidores primários</td><td>carnívoros e onívoros: sapos, camundongos</td></tr>
        <tr><td>consumidores terciários</td><td>consumidores secundários</td><td>carnívoros: cobras, gaviões</td></tr>
      </table>
      <p>Os <b>decompositores</b> (bactérias e fungos) e os <b>detritívoros</b> (minhocas, piolhos-de-cobra, besouros rola-bosta) se alimentam de matéria morta e resíduos de todos os níveis.</p>
      <p><b>A primeira lei da termodinâmica:</b> a energia não é criada nem destruída, apenas muda de forma. O balanço de energia de um animal precisa fechar. <b>A segunda lei:</b> toda transformação de energia converte parte dela em calor, que nenhum organismo consegue usar para realizar trabalho. Assim, a energia flui em uma só direção através de um ecossistema; ela não circula.</p>
      <p><b>A figura</b> acompanha o dia de um gafanhoto (hipotético):</p>
      <table class="data">
        <tr><th>energia</th><th>J</th></tr>
        <tr><td>ingerida</td><td>${H.eaten}</td></tr>
        <tr><td>eliminada como resíduo (para os decompositores)</td><td>${H.waste}</td></tr>
        <tr><td>usada na respiração, perdida como calor</td><td>${H.resp}</td></tr>
        <tr><td>armazenada como crescimento</td><td>${M.HOPPER_GROWTH}</td></tr>
      </table>
      <p>A primeira lei se confirma: ${H.waste} + ${H.resp} + ${M.HOPPER_GROWTH} = ${H.eaten} J. Apenas os ${M.HOPPER_GROWTH} J de crescimento, ${pct(M.HOPPER_GROWTH / H.eaten)} do que foi comido, estão disponíveis para uma ave que coma o gafanhoto. O calor se perdeu de vez, e o resíduo alimenta os decompositores.</p>`,
    cam: { target: [ST.budget - 0.5, 0.6, 0], az: 10, el: 10, dist: 26 }, lit: 'heatB', look: {}, scene: 'budget',
    fig: "O balanço de energia de um gafanhoto",
  },
  {
    kicker: '1.10', title: "Fluxo de energia e a regra dos 10%", sub: "por que há poucos predadores de topo",
    body: `
      <p class="lede">A <b>regra dos 10%</b> aproxima que apenas cerca de 10% da energia de um nível trófico passa ao seguinte. Os outros 90% são usados na respiração e perdidos como calor, ou nunca são comidos, ou saem como excrementos.</p>
      <p><b>A figura.</b> Uma área recebe ${k(M.SUN)} kcal de luz solar por m² por ano (hipotético). Os produtores captam cerca de ${M.SUN_CAPTURED}%, e cada nível acima fica com ${pct(M.RULE)} do que está abaixo. Cada degrau traz alguns de seus organismos: muitas plantas de capim, menos gafanhotos, menos musaranhos, uma coruja. De cada dez pacotes de energia que chegam a um nível, nove saem, em sua maioria como calor (vermelho), e um sobe ao nível acima (azul):</p>
      <table class="data">
        <tr><th>nível</th><th>energia (kcal/m²/yr)</th></tr>
        ${M.PLEVELS.map((L, i) => `<tr><td>${L.name} (${L.eg})</td><td>${k(M.pEnergy(i))}</td></tr>`).join('')}
      </table>
      <div class="eq">${tex(String.raw`E_{\text{tertiary}} = ${k(M.pEnergy(0)).replace(',', '{,}')} \times 0.1^3 = ${k(M.pEnergy(3))}\ \text{kcal/m}^2\text{/yr}`)}</div>
      <p>O nível do topo recebe ${+(M.pEnergy(3) / M.pEnergy(0) * 100).toPrecision(2)}% do que os produtores armazenaram e ${+(M.pEnergy(3) / M.SUN * 100).toPrecision(2)}% da luz solar. É por isso que as cadeias alimentares raramente têm mais de quatro ou cinco níveis, que os predadores de topo são poucos e percorrem grandes áreas, e que são os primeiros a sofrer quando um nível inferior diminui.</p>
      <p><b>Pirâmides.</b> Uma pirâmide de energia sempre se estreita para cima. Uma pirâmide de números ou de biomassa geralmente também, mas nem sempre: em mar aberto a biomassa presente de fitoplâncton pode ser menor que a do zooplâncton que o come, porque o fitoplâncton se reproduz muito rápido.</p>
      <p><b>Comer mais abaixo na cadeia alimentar.</b> O grão dado ao gado perde cerca de 90% de sua energia antes de chegar a uma pessoa como carne bovina. A mesma terra de cultivo alimenta cerca de dez vezes mais pessoas quando elas comem o grão diretamente.</p>
      <p>O valor de 10% é uma regra prática: as transferências reais vão de alguns por cento a cerca de 20%.</p>`,
    cam: { target: [ST.pyr - 0.2, -0.3, 0], az: 18, el: 18, dist: 33 }, lit: 'heatP', look: {}, scene: 'pyr',
    fig: "Uma pirâmide de energia",
  },
  {
    kicker: '1.11', title: "Cadeias alimentares e teias alimentares", sub: "caminhos entrelaçados de energia e matéria",
    body: `
      <p class="lede">Uma <b>cadeia alimentar</b> mostra o fluxo de energia e matéria dos produtores (autótrofos) para os consumidores primários (herbívoros) e daí para os consumidores secundários e terciários (onívoros e carnívoros).</p>
      <p>Uma <b>teia alimentar</b> é um modelo de cadeias alimentares entrelaçadas: mostra o fluxo de energia e matéria através de duas ou mais delas. Cada seta aponta de quem é comido para quem come, como a energia flui.</p>
      <p><b>A figura</b> é uma teia de um bosque. O caminho vermelho é uma cadeia alimentar; a figura percorre ${M.CHAINS.length} delas, uma de cada vez, mas esta pequena teia contém ${M.allChains().length} no total, do capim ou do carvalho até um consumidor que nada aqui come. Muitos organismos ocupam mais de um nível: o camundongo é consumidor primário quando come sementes e bolotas, e consumidor secundário quando come gafanhotos.</p>
      <p>Os <b>decompositores e detritívoros</b> têm um papel essencial. Fungos e bactérias (decompositores) e minhocas, piolhos-de-cobra e outros detritívoros decompõem organismos mortos e resíduos de todos os níveis e devolvem ao solo nutrientes como nitrogênio e fósforo (azul), de onde os produtores os absorvem de novo. A energia passa pela teia uma vez; a matéria dá voltas.</p>
      <p><b>As teias são mais robustas que as cadeias.</b> Um consumidor com várias fontes de alimento pode mudar quando uma diminui. Mas remover uma espécie ainda se propaga: se as cobras desta teia desaparecessem, os camundongos poderiam se multiplicar e comer mais capim e gafanhotos, enquanto os gaviões dependeriam mais fortemente dos camundongos. Um efeito que desce pelos níveis dessa maneira é uma <b>cascata trófica</b>.</p>`,
    cam: { target: [ST.web + 0.4, 0.1, 0], az: 0, el: 4, dist: 33 }, lit: 'chain', look: {}, scene: 'web',
    fig: "Uma teia alimentar de um bosque",
  },
];

const Bi = s => M.BIOMES[M.biomeTour(s.c).at];
const nowN = s => M.NSTOPS[M.nAt(s.c).i], nowP = s => M.PSTOPS[M.pAt(s.c).i];
const chain = s => M.CHAINS[M.chainAt(s.c)];
const nm = key => M.FOOD.find(n => n.key === key).name.toLowerCase();
export const PLATES = {
  // 1.1
  spruce: { text: "Um abeto-branco: os insetos vivem por toda a árvore, das pontas dos galhos mais altos aos ramos internos sombreados, lá embaixo. Uma árvore oferece vários lugares diferentes para se alimentar.", facts: () => [["altura (modelo)", `${M.SPRUCE.h} m`]] },
  ...Object.fromEntries(M.WARBLERS.map(sp => [sp.key, { text: `${sp.name}. It searches for insects mostly ${{ capemay: "no topo da árvore, nas pontas externas", baybreast: "no meio da árvore, perto do tronco", yellowrump: "baixo na árvore e no chão" }[sp.key]}. Feeding in its own zone, it competes less with the other warblers.`, facts: () => [["zona de alimentação", `${Math.round(sp.zone[0] * 100)}–${Math.round(sp.zone[1] * 100)}% da altura`]] }])),
  // 1.2
  ...Object.fromEntries(M.BIOMES.map(b => [b.key, { text: `${b.name}: ${b.note}.`, facts: () => [["temperatura média", `${F(b.temp, 0)} °C`], ['precipitation', `${b.precip} cm/yr`]] }])),
  place: { text: "Um lugar no diagrama climático. Sua temperatura média anual e sua precipitação indicam qual bioma cresce ali.", facts: s => { const p = M.biomeTour(s.c); return [['temperature', `${F(p.temp, 0)} °C`], ['precipitation', `${Math.round(p.precip)} cm/yr`], ['biome', Bi(s).name]]; } },
  // 1.3
  littoral: { text: "A zona litoral: água rasa perto da margem, onde a luz chega ao fundo. Plantas enraizadas, como as taboas, crescem aqui e abrigam insetos, sapos e peixes jovens.", facts: () => [] },
  limnetic: { text: "A zona limnética: água aberta bem iluminada para a fotossíntese. O fitoplâncton aqui é a base da teia alimentar do lago.", facts: () => [['depth', `0–${M.LAKE.photic} m`]] },
  profundal: { text: "A zona profunda: água funda e aberta, escura demais para a fotossíntese. Seu oxigênio vem de cima, e a decomposição pode esgotá-lo.", facts: () => [['depth', `${M.LAKE.photic}–${M.LAKE.depth} m`]] },
  benthic: { text: "A zona bentônica: o fundo do lago. A matéria morta cai sobre ela como chuva e alimenta minhocas, larvas de insetos e decompositores.", facts: () => [] },
  light: { text: `Luz solar entrando no lago. Cada metro absorve a mesma fração, então a luz cai de forma exponencial: metade se perde a cada ${F(M.HALF_DEPTH)} m, e 1% resta a ${M.LAKE.photic} m.`, facts: s => { const d = M.probeZ(s.c); return [["profundidade em metros", `${F(d)} m`], ["luz restante", `${F(M.light(d), d > 6 ? 1 : 0)}%`]]; } },
  // 1.4
  air: { text: "A atmosfera guarda carbono como CO₂. É um dos menores reservatórios, então o carbono adicionado a ela a cada ano aumenta sua concentração de forma mensurável.", facts: () => [['about', `${M.RESERVOIRS.find(r => r[0] === 'atmosphere')[1]} GtC`]] },
  added: { text: "O carbono que os sumidouros não absorveram: fica no ar e aumenta a concentração de CO₂.", facts: s => { const u = M.cYear(s.c); return [["este ano até agora", `${F(M.C_GROWTH * u)} GtC`], ["por ano", `${F(M.C_GROWTH)} GtC = ${F(M.PPM_PER_YR)} ppm`]]; } },
  fossil: { text: "Carvão, petróleo e gás natural: restos de organismos soterrados há milhões de anos. Queimá-los (e fabricar cimento) é a maior fonte de carbono novo para o ar.", facts: () => [['source', `${C.fossil} GtC/yr`]] },
  landuse: { text: "Desmatar para fazer fazendas e cidades libera o carbono armazenado nas árvores e no solo, por queima ou decomposição.", facts: () => [['source', `${C.landUse} GtC/yr`]] },
  plants: { text: "As plantas terrestres absorvem mais CO₂ por fotossíntese do que plantas, animais e decompositores devolvem pela respiração: no conjunto, um sumidouro.", facts: () => [['sink', `${C.land} GtC/yr`]] },
  ocean: { text: "O CO₂ se dissolve na água do mar, e mais se dissolve à medida que o CO₂ do ar aumenta. O oceano é o maior reservatório ativo de carbono; o CO₂ extra também o torna mais ácido.", facts: () => [['sink', `${C.ocean} GtC/yr`]] },
  sediment: { text: "Conchas de carbonato de cálcio se depositam no fundo do mar e, ao longo de milhões de anos, viram calcário, o maior reservatório de carbono de todos e o mais lento nas trocas.", facts: () => [] },
  // 1.5
  atmN: { text: `A atmosfera tem ${M.AIR_N2}% de N₂, o maior reservatório de nitrogênio. Sua ligação tripla o torna inutilizável pela maior parte da vida até ser fixado.`, facts: () => [] },
  soilN: { text: "Solo: aqui os microrganismos realizam a fixação, a amonificação, a nitrificação e a desnitrificação. Os compostos ficam nele apenas por pouco tempo.", facts: () => [] },
  legume: { text: "Uma leguminosa. Bactérias fixadoras de nitrogênio vivem em seus nódulos radiculares: a planta lhes dá açúcar, e elas lhe fornecem amônio. Um mutualismo.", facts: () => [] },
  compounds: { text: "As formas que o nitrogênio assume: gás N₂, amônia NH₃, amônio NH₄⁺, os grupos amino das proteínas, nitrito NO₂⁻ e nitrato NO₃⁻. As plantas só podem usar amônio e nitrato.", facts: s => [["o átomo está em", nowN(s).name]] },
  fixation: { text: "Fixação do nitrogênio: certas bactérias do solo convertem N₂ em amônia, NH₃, que logo se torna amônio, NH₄⁺, no solo. Sua taxa limita quanto nitrogênio utilizável o solo contém.", facts: () => [] },
  assimilation: { text: "Assimilação: as plantas absorvem amônio ou nitrato e incorporam o nitrogênio em proteínas e ácidos nucleicos; os animais o assimilam ao comer.", facts: () => [] },
  ammonification: { text: "Amonificação: os decompositores degradam organismos mortos e dejetos e liberam seu nitrogênio como amônio.", facts: () => [] },
  nitrification: { text: "Nitrificação: bactérias convertem amônio em nitrito, NO₂⁻, e depois em nitrato, NO₃⁻.", facts: () => [] },
  denitrification: { text: "Desnitrificação: em solo encharcado e pobre em oxigênio, bactérias convertem nitrato de volta em N₂ (e um pouco de N₂O), devolvendo o nitrogênio ao ar.", facts: () => [] },
  atomN: { text: "Um átomo de nitrogênio, acompanhado por todo o ciclo e de volta ao ar.", facts: s => [['now', nowN(s).name], ["próxima etapa", nowN(s).step]] },
  // 1.6
  atmP: { text: "A atmosfera não tem papel significativo no ciclo do fósforo: o fósforo não forma nenhum gás comum.", facts: () => [] },
  rock: { text: "Rocha fosfática: minerais como a apatita. Com os sedimentos oceânicos, é o principal reservatório. Ela sofre intemperismo lentamente, então o fosfato é liberado devagar.", facts: () => [] },
  soilP: { text: "O solo contém o fosfato liberado pelo intemperismo e pela decomposição, em grande parte preso com firmeza às partículas do solo.", facts: () => [] },
  plantP: { text: "Os produtores absorvem fosfato pelas raízes e o usam no DNA, no ATP e nos fosfolipídios.", facts: () => [] },
  animalP: { text: "Os consumidores obtêm fósforo ao comer produtores ou outros consumidores e o devolvem nos dejetos e, quando morrem, pelos decompositores.", facts: () => [] },
  waterP: { text: "O escoamento superficial leva fosfato para lagos e para o oceano. Na água doce ele costuma ser o nutriente limitante, então um pouco a mais causa florações de algas.", facts: () => [] },
  sedP: { text: "O fosfato se deposita no fundo como sedimento, que ao longo de milhões de anos se torna rocha sedimentar.", facts: () => [] },
  phosphate: { text: "Íon fosfato, PO₄³⁻: um átomo de fósforo ligado a quatro oxigênios, a forma em que o fósforo se dissolve e é absorvido.", facts: () => [] },
  ...Object.fromEntries(['weathering', 'uptake', 'feeding', 'decay', 'washoff', 'sedimentation', 'burial', 'uplift'].map((key, i) => [key, { text: { weathering: "Intemperismo: chuva, congelamento e raízes degradam lentamente a rocha fosfática e liberam fosfato no solo.", uptake: "Absorção: os produtores absorvem o fosfato dissolvido pelas raízes.", feeding: "Alimentação: os consumidores ingerem fósforo com o alimento.", decay: "Dejetos e decomposição: os decompositores liberam fosfato dos dejetos e da matéria morta de volta ao solo.", washoff: "Escoamento superficial: a chuva lava o fosfato do solo para riachos, lagos e o mar.", sedimentation: "Sedimentação: o fosfato se deposita da água no fundo.", burial: "Soterramento: camadas de sedimento são comprimidas em rocha sedimentar ao longo do tempo geológico.", uplift: "Soerguimento: forças tectônicas elevam a rocha sedimentar de volta à superfície, onde ela pode sofrer intemperismo outra vez." }[key], facts: () => [['from', M.PSTOPS[i].name], ["escala de tempo ali", M.PSTOPS[i].time]] }])),
  atomP: { text: "Um átomo de fósforo, acompanhado da rocha ao solo, à vida e à água e de volta à rocha. Ele nunca entra no ar.", facts: s => [['now', nowP(s).name], ["permanência típica", nowP(s).time], ["próxima etapa", nowP(s).step]] },
  // 1.7
  oceanW: { text: `O oceano contém ${M.WSTORE[0][1]}% da água da Terra: o principal reservatório e a principal fonte de evaporação.`, facts: () => [['evaporation', `${WF.oceanEvap} mil km³/ano`]] },
  landW: { text: "A chuva sobre a terra se infiltra no solo (infiltração) ou escorre sobre ele (escoamento superficial). Pavimento e solo compactado significam menos infiltração e mais escoamento.", facts: () => [["precipitação sobre a terra", `${WF.landPrecip} mil km³/ano`]] },
  ice: { text: `Calotas de gelo, geleiras e neve permanente: ${M.WSTORE[1][1]}% de toda a água, mas ${M.ICE_OF_FRESH}% da água doce.`, facts: () => [] },
  aquifer: { text: "A água subterrânea preenche os poros de rochas e sedimentos em aquíferos. A infiltração a recarrega; ela escoa devagar para os rios e o mar.", facts: () => [["parcela de toda a água", `${M.WSTORE[2][1]}%`]] },
  treesW: { text: "As plantas puxam a água do solo e a liberam como vapor pelas folhas: a transpiração.", facts: () => [] },
  clouds: { text: "O vapor de água esfria ao subir e se condensa em nuvens, depois cai como chuva ou neve.", facts: () => [] },
  sunW: { text: "A luz solar aquece a superfície do oceano e evapora a água: a energia que move todo o ciclo.", facts: () => [] },
  evap: { text: "Evaporação do oceano, movida pelo Sol.", facts: () => [["por ano", `${WF.oceanEvap} mil km³`]] },
  precip: { text: "Precipitação: a maior parte da água evaporada do oceano cai de volta no próprio oceano.", facts: () => [["sobre o oceano", `${WF.oceanPrecip} mil km³/ano`], ["em terra", `${WF.landPrecip} mil km³/ano`]] },
  transport: { text: "O vapor que o oceano perde além do que chove de volta sobre ele é levado pelo vento para a terra.", facts: () => [["por ano", `${M.W_TRANSPORT} mil km³`]] },
  et: { text: "Evapotranspiração: evaporação do solo e dos lagos mais a transpiração das plantas.", facts: () => [["por ano", `${WF.et} mil km³`]] },
  runoffW: { text: "O escoamento superficial e o fluxo subterrâneo devolvem ao mar o que a terra recebeu além do que devolveu à atmosfera.", facts: () => [["por ano", `${M.W_RUNOFF} mil km³`]] },
  // 1.8
  bars: { text: "Produtividade primária líquida média de cada ecossistema: a matéria vegetal acrescentada por metro quadrado a cada ano, depois da respiração dos próprios produtores.", facts: () => [] },
  nppNow: { text: "O ecossistema em destaque agora.", facts: s => { const [n, v] = M.NPP[M.nppAt(s.c)]; return [['ecosystem', n], ['NPP', `${k(v)} g/m²/yr`]]; } },
  gppSplit: { text: "O ano de uma floresta hipotética: de tudo que a fotossíntese fixou (PPB), o que resta depois da respiração é a PPL.", facts: () => [['GPP', `${k(M.FOREST.gpp)} g/m²/yr`], ['NPP', `${k(M.FOREST_NPP)} g/m²/yr`]] },
  respiration: { text: "A respiração celular dos próprios produtores: energia gasta para se manter vivo, nunca disponível para os consumidores.", facts: () => [['R', `${k(M.FOREST.r)} g/m²/yr`]] },
  // 1.9
  grassB: { text: "Capim, um produtor: ele captou a energia da luz solar.", facts: () => [] },
  hopperB: { text: "Um gafanhoto, um consumidor primário. Seu balanço de energia fecha: o que ele come é igual ao que perde como dejetos e calor mais o que armazena.", facts: () => [['eaten', `${H.eaten} J`], ['absorbed', `${M.ASSIMILATED} J`]] },
  eaten: { text: "Energia no capim que o gafanhoto come.", facts: () => [["por dia", `${H.eaten} J`]] },
  heatB: { text: "Energia usada na respiração celular para se mover, digerir e manter o corpo funcionando, terminando como calor. Pela segunda lei, ela não pode ser usada de novo.", facts: () => [["por dia", `${H.resp} J`], ["parcela do alimento", pct(H.resp / H.eaten)]] },
  waste: { text: "Energia ingerida mas não absorvida, eliminada nas fezes. Ela alimenta decompositores e detritívoros, não o nível seguinte.", facts: () => [["por dia", `${H.waste} J`]] },
  growth: { text: "Energia armazenada como novo tecido corporal: a única parte que um predador do gafanhoto pode obter.", facts: () => [["por dia", `${M.HOPPER_GROWTH} J`], ["parcela do alimento", pct(M.HOPPER_GROWTH / H.eaten)]] },
  // 1.10
  ...Object.fromEntries(M.PLEVELS.map((L, i) => [L.key, { text: `${L.name} (${L.eg}). ${i ? `Eles recebem cerca de ${pct(M.RULE)} da energia do nível inferior.` : `Eles fixam cerca de ${M.SUN_CAPTURED}% da luz solar que os atinge.`}`, facts: () => [['energy', `${k(M.pEnergy(i))} kcal/m²/yr`]] }])),
  heatP: { text: "Cerca de 90% da energia de cada nível não chega ao seguinte: é gasta na respiração e perdida como calor, ou nunca é consumida, ou passa como dejeto para os decompositores.", facts: () => [["perdida a cada etapa", pct(1 - M.RULE)]] },
  passedP: { text: "Cerca de 10% da energia de cada nível se torna biomassa no nível acima.", facts: () => [["transferida a cada etapa", pct(M.RULE)]] },
  sunP: { text: "Luz solar que chega à área. Os produtores captam apenas uma pequena parte dela.", facts: () => [['sunlight', `${k(M.SUN)} kcal/m²/yr`], ['fixed', `${k(M.pEnergy(0))} kcal/m²/yr`]] },
  // 1.11
  ...Object.fromEntries(M.FOOD.map(n => [n.key, { text: {
    grass: "Capim: um produtor, comido por gafanhotos, camundongos e cervos.", oak: "Carvalho: um produtor; suas bolotas e folhas alimentam camundongos e cervos.",
    hopper: "Gafanhoto: um consumidor primário (herbívoro).", mouse: "Camundongo: um onívoro. Ao comer sementes é consumidor primário; ao comer gafanhotos, consumidor secundário.",
    deer: "Cervo: um consumidor primário. Nada nesta teia o come, então as cadeias que passam por ele terminam ali.", snake: "Cobra: come camundongos e gafanhotos; um consumidor secundário ou terciário.",
    fox: "Raposa: um onívoro que come camundongos e insetos.", hawk: "Gavião: um carnívoro de topo, no fim das cadeias mais longas.",
    decomp: "Fungos, bactérias (decompositores), minhocas e piolhos-de-cobra (detritívoros): eles degradam organismos mortos e dejetos de todos os níveis.",
    soil: "Nutrientes no solo, como nitrogênio e fósforo, devolvidos pelos decompositores e absorvidos de novo pelos produtores.",
  }[n.key], facts: () => n.kind === 'consumer' ? [['eats', M.EATS.filter(([, b]) => b === n.key).map(([a]) => nm(a)).join(', ')]] : [] }])),
  links: { text: "Cada seta aponta de quem é comido para quem come: a direção em que fluem a energia e a matéria.", facts: () => [["relações alimentares", `${M.EATS.length}`]] },
  chain: { text: "Uma cadeia alimentar: um único caminho pela teia, de um produtor a um consumidor de topo.", facts: s => [['chain', chain(s).map(nm).join(' → ')], ["níveis tróficos", `${chain(s).length}`]] },
  nutrients: { text: "Decompositores e detritívoros devolvem ao solo os nutrientes da matéria morta e dos dejetos, e os produtores os absorvem de novo: a matéria circula.", facts: () => [] },
};
