// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST, mapAt } from './world.js';

const n = x => x.toLocaleString('en-US'), pc = x => `${Math.round(x)}%`, mil = v => `${v.toFixed(1)} million`;
const red = t => `<span style="color:var(--red)">${t}</span>`, blue = t => `<span style="color:var(--blue)">${t}</span>`;
const W = M.WORLD, G = M.GRAV, gAB = M.gravity(G.a.p, G.b.p, G.dAB), gAC = M.gravity(G.a.p, G.c.p, G.dAC);
const det = M.change(M.DETROIT, 1950, 2020), hou = M.change(M.HOUSTON, 1950, 2020);
const model = k => M.modelOf(k);
const zoneList = k => [...new Set(model(k).zones.map(z => z.short))].join(', ');

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Cidades e uso urbano da terra", sub: "modelos de cidade, densidade e sustentabilidade",
    body: `
      <p class="lede">Em 1950, ${val(W, 1950)}% da população mundial vivia em cidades e vilas. Em 2018 eram ${val(W, 2018)}%, e as Nações Unidas projetam ${val(W, 2050)}% para 2050: a população urbana passou de ${n(Math.round(M.URBAN_POP[1950] * 1000))} milhões para ${M.URBAN_POP[2018]} bilhões em menos de setenta anos (ONU, <i>World Urbanization Prospects 2018</i>).</p>
      <p>A unidade faz quatro perguntas. <b>Por que as cidades crescem onde crescem</b>: seu sítio e sua situação, os focos onde surgiram as primeiras cidades e as forças (excedentes agrícolas, indústria, transportes, comércio) que atraem as pessoas. <b>Como as cidades se relacionam entre si</b>: a hierarquia das cidades mundiais, a regra de ordem-tamanho e as cidades primazes, e a teoria dos lugares centrais. <b>Como uma cidade se organiza por dentro</b>: os modelos de zonas concêntricas, setorial, de múltiplos núcleos e galáctico, os modelos das cidades latino-americanas, africanas e do Sudeste Asiático, e a teoria da renda de oferta (bid-rent) que está por trás deles. E <b>o que dá errado e como as cidades respondem</b>: expansão dispersa, segregação, gentrificação, assentamentos informais, poluição e o planejamento que tenta tornar as cidades sustentáveis.</p>
      <p>A figura é uma cidade (hipotética) que cresce junto com o mundo: seus quarteirões são construídos até um raio que acompanha a parcela urbana mundial, de 1950 a 2050, com altura máxima no centro, onde a terra custa mais. ${red("Vermelho")} é o distrito central de negócios; ${blue('blue')}, duas linhas de trem que o cruzam.</p>
      <table class="data">
        <tr><th>tópico</th><th></th></tr>
        <tr><td>6.1</td><td>A origem e as influências da urbanização</td></tr>
        <tr><td>6.2</td><td>Cidades do mundo</td></tr>
        <tr><td>6.3</td><td>Cidades e globalização</td></tr>
        <tr><td>6.4</td><td>O tamanho e a distribuição das cidades</td></tr>
        <tr><td>6.5</td><td>A estrutura interna das cidades</td></tr>
        <tr><td>6.6</td><td>Densidade e uso do solo</td></tr>
        <tr><td>6.7</td><td>Infraestrutura</td></tr>
        <tr><td>6.8</td><td>Sustentabilidade urbana</td></tr>
        <tr><td>6.9</td><td>Dados urbanos</td></tr>
        <tr><td>6.10</td><td>Desafios das mudanças urbanas</td></tr>
        <tr><td>6.11</td><td>Desafios da sustentabilidade urbana</td></tr>
      </table>
      <p>A Unidade 6 representa cerca de 12–17% do exame do AP.</p>`,
    cam: { target: [ST.cover, 0.8, 0.8], az: 0, el: 36, dist: 36 }, lit: 'cbd', look: {}, scene: 'cover',
    fig: "Uma cidade que cresce com o mundo",
  },
  {
    kicker: '6.1', title: "A origem e as influências da urbanização", sub: "sítio, situação e as primeiras cidades",
    body: `
      <p class="lede">Toda cidade tem um <b>sítio</b>, o caráter físico do lugar em que está, e uma <b>situação</b>, sua localização em relação a outros lugares. Os dois explicam por que uma cidade surgiu onde surgiu e por que cresceu ou declinou.</p>
      <p>O <b>sítio</b> é o próprio terreno: relevo, água, solo, clima, facilidade de defesa. Paris nasceu na Île de la Cité, uma ilha do Sena fácil de defender e de atravessar; Nova York tem um dos grandes portos naturais do mundo. A <b>situação</b> é a conexão: entre o que a cidade se encontra. Singapura controla o Estreito de Malaca entre o Oceano Índico e o Mar da China Meridional; a situação de Nova York se transformou em 1825, quando o Canal Erie ligou seu porto aos Grandes Lagos. Um bom sítio pode perder valor quando a situação muda (um porto fluvial contornado pela ferrovia), e uma cidade pode refazer seu sítio (Chicago ergueu suas ruas; Dubai construiu ilhas).</p>
      <p><b>Os primeiros focos urbanos.</b> As cidades surgiram onde a agricultura produzia um <b>excedente</b>: comida suficiente para que parte das pessoas deixasse os campos para governar, rezar, comerciar, fabricar coisas e lutar. O excedente sustentou a <b>estratificação social</b> (sacerdotes, governantes, soldados, artesãos), e as cidades serviram de centros de religião, governo, defesa e troca. O CED cita seis focos:</p>
      <table class="data">
        <tr><th>foco</th><th>uma cidade antiga</th><th>por volta de</th></tr>
        ${M.HEARTHS.map(h => `<tr><td>${h.name}</td><td>${h.city}</td><td>${M.bce(h.y)}</td></tr>`).join('')}
      </table>
      <p>(As datas são aproximadas e discutidas: os arqueólogos datam de modo diferente os primeiros assentamentos semelhantes a cidades.) Quatro dos seis cresceram em grandes rios (água, aluvião, transporte); Caral cresceu em um vale desértico perto do Pacífico, sustentada pelo mar e pela irrigação.</p>
      <p><b>O que impulsiona a urbanização desde então.</b> A Revolução Industrial atraiu a população rural para as cidades industriais, e as máquinas agrícolas a expulsaram do campo. Cada nova tecnologia de <b>transporte</b> remodelou as cidades: as cidades de pedestres eram compactas; os bondes e os trens de subúrbio permitiram que se estendessem ao longo das linhas; o automóvel e as rodovias permitiram que se espalhassem em todas as direções. A <b>comunicação</b> (o telégrafo, o telefone, a internet) permitiu separar escritórios de fábricas e sedes de filiais. As cidades crescem pela <b>migração do campo para a cidade</b> e pelo crescimento natural, e ganham ou perdem gente conforme suas economias prosperam ou decaem; a função de uma cidade muda com o tempo, como quando uma cidade de fábricas vira cidade universitária ou um porto vira cidade turística.</p>
      <p>A figura: ${blue('rivers')} e ${red("primeiros focos urbanos")}, cada um surgindo em sua data.</p>`,
    cam: { target: mapAt('hearth', 13, 10), az: 0, el: 62, dist: 86 }, lit: 'hearths', look: {}, scene: 'hearth',
    fig: "Os primeiros focos urbanos",
  },
  {
    kicker: '6.2', title: "Cidades do mundo", sub: "megacidades, subúrbios e edge cities",
    body: `
      <p class="lede">Urbanização é o aumento da parcela de pessoas que vivem em cidades. É alta e lenta no mundo desenvolvido e menor, porém rápida, no mundo em desenvolvimento, onde hoje acontece a maior parte do crescimento urbano mundial.</p>
      <table class="data">
        <tr><th>região, 2018</th><th>urbana</th></tr>
        ${M.REGIONS.map(r => `<tr><td>${r.name}</td><td>${r.u}%</td></tr>`).join('')}
        <tr><td>mundo (1950 · 2018 · 2050 projetado)</td><td>${val(W, 1950)} · ${val(W, 2018)} · ${val(W, 2050)}%</td></tr>
      </table>
      <p>(ONU, <i>World Urbanization Prospects 2018</i>; a Ásia aparece como “quase 50%”.) Só Índia, China e Nigéria devem somar ${M.GROWTH.share}% do crescimento urbano mundial entre 2018 e 2050: ${M.GROWTH.india} milhões, ${M.GROWTH.china} milhões e ${M.GROWTH.nigeria} milhões de novos moradores de cidades.</p>
      <p><b>Megacidades e metacidades.</b> Uma <b>megacidade</b> tem ${M.MEGACITIES.min} milhões de pessoas ou mais; uma <b>metacidade</b>, termo do UN-Habitat, tem mais de 20 milhões. Havia ${M.MEGACITIES[2018]} megacidades em 2018, e a projeção é de ${M.MEGACITIES[2030]} em 2030, a maioria no mundo em desenvolvimento. Ainda assim, ${M.UNDER500K} de todos os moradores urbanos vivem em assentamentos com menos de 500,000 habitantes.</p>
      <table class="data">
        <tr><th>maiores aglomerações urbanas</th><th>2018</th><th>2030 (projetado)</th></tr>
        ${M.MEGA.map(c => `<tr><td>${c.name}</td><td>${c.p18.toFixed(1)}</td><td>${c.p30.toFixed(1)}</td></tr>`).join('')}
      </table>
      <p>(Milhões; UN WUP 2018.) A população de Tóquio deve diminuir com o envelhecimento do Japão, e Délhi deve se tornar a maior cidade do mundo por volta de 2028. As megacidades crescem mais depressa onde o crescimento natural é alto e chegam migrantes do campo, muitas vezes mais depressa do que a habitação, os empregos e a infraestrutura.</p>
      <p><b>Suburbanização.</b> Nos Estados Unidos, depois da Segunda Guerra Mundial, hipotecas garantidas pelo governo federal, a GI Bill, carros baratos e as rodovias interestaduais (autorizadas em 1956) permitiram que milhões de pessoas se mudassem para os <b>subúrbios</b>, comunidades residenciais de menor densidade fora da cidade central. Os subúrbios evoluíram para novas formas. As <b>edge cities</b> (termo de Joel Garreau, 1991) são concentrações de escritórios e comércio em cruzamentos de rodovias na periferia, com mais empregos que dormitórios (Tysons, Virgínia). As <b>boomburbs</b> (termo de Robert Lang) são subúrbios com mais de 100,000 habitantes que continuaram crescendo depressa por décadas (Mesa, Arizona; Plano, Texas). Os <b>exúrbios</b> ficam além dos subúrbios: lugares de aparência rural de onde as pessoas se deslocam para a área metropolitana.</p>
      <p>A figura: cada região elevada até sua ${red("parcela urbana")}, e ${blue("dez maiores cidades")} como colunas, crescendo de 2018 até suas projeções para 2030.</p>`,
    cam: { target: mapAt('urban', 12, 2), az: 0, el: 62, dist: 96 }, lit: 'megacities', look: {}, scene: 'urban',
    fig: "Parcela urbana por região e as maiores cidades",
  },
  {
    kicker: '6.3', title: "Cidades e globalização", sub: "cidades mundiais e sua hierarquia",
    body: `
      <p class="lede">A globalização fez de algumas cidades <b>cidades mundiais</b> (ou <b>cidades globais</b>): centros de comando e controle da economia mundial, mais ligadas entre si do que aos países que as cercam.</p>
      <p>O livro <i>The Global City</i> (1991), de Saskia Sassen, nomeou as três primeiras: <b>Nova York, Londres e Tóquio</b>. O que as faz assim não é o tamanho, mas a <b>função</b>: sedes de empresas transnacionais, bolsas de valores e bancos, e os <b>serviços avançados às empresas</b> (finanças, direito, contabilidade, publicidade, consultoria) que atendem corporações do mundo todo. Também são centros de transporte (os aeroportos mais movimentados), comunicação, mídia, pesquisa e cultura, e atraem talentos e capital de toda parte.</p>
      <p><b>Uma hierarquia.</b> A rede de pesquisa Globalization and World Cities (GaWC) classifica as cidades pelo número de empresas líderes em serviços avançados que têm escritórios nelas e pelo tamanho desses escritórios. Sua classificação de ${M.GAWC.year} para ${M.GAWC.cities} cidades:</p>
      <table class="data">
        <tr><th>nível</th><th>cidades</th></tr>
        ${M.TIERS.map(t => `<tr><td>${t}</td><td>${M.tierOf(t).join(', ')}</td></tr>`).join('')}
      </table>
      <p>Abaixo das cidades alfa vêm as cidades beta e gama, centros regionais que ligam seus países à rede. A hierarquia não é a mesma da população: Lagos, Daca e Carachi são megacidades, mas ficam mais abaixo na classificação da GaWC, enquanto Bruxelas e Frankfurt, bem menores, são cidades alfa.</p>
      <p><b>Efeitos.</b> As cidades mundiais atraem investimentos, empregos bem pagos e influência e, com eles, moradia cara e forte desigualdade entre os trabalhadores financeiros e os trabalhadores de serviços (faxineiros, cozinheiros, motoristas) de que a economia também precisa. Decisões tomadas em poucas cidades moldam fábricas e fazendas da periferia, o que liga as cidades mundiais às relações de <b>centro–periferia</b> (Unidade 7).</p>
      <p>A figura: ${red("cidades mundiais")} da GaWC ${M.GAWC.year} (em vermelho Alpha++ e Alpha+, em cinza Alpha), mais altas conforme o nível, e ${blue('flows')} entre as do topo.</p>`,
    cam: { target: mapAt('global', 12, 6), az: 0, el: 62, dist: 92 }, lit: 'alpha', look: {}, scene: 'global',
    fig: "Cidades mundiais, GaWC 2020",
  },
  {
    kicker: '6.4', title: "O tamanho e a distribuição das cidades", sub: "ordem-tamanho, primazia, gravidade e lugares centrais",
    body: `
      <p class="lede">As cidades não estão espalhadas ao acaso. Os geógrafos usam alguns modelos para descrever como se comparam em tamanho e como se distribuem no espaço.</p>
      <p><b>A regra de ordem-tamanho.</b> Num país cujas cidades a seguem, a <i>n</i>-ésima maior cidade tem 1/<i>n</i> da população da maior: a segunda tem a metade, a terceira um terço, e assim por diante. Ela descreve países grandes, urbanizados há muito tempo e com economias integradas, como os Estados Unidos:</p>
      <table class="data">
        <tr><th>posição</th><th>área metropolitana, 2020</th><th>milhões</th><th>a regra prevê</th></tr>
        ${M.MSA.map(([c, p], i) => `<tr><td>${i + 1}</td><td>${c}</td><td>${p.toFixed(2)}</td><td>${M.rankSize(i + 1).toFixed(2)}</td></tr>`).join('')}
      </table>
      <p>(US Census Bureau, áreas estatísticas metropolitanas.) O ajuste é aproximado: Los Angeles e Chicago são maiores do que a regra prevê, e as posições 6–9 são quase iguais.</p>
      <p><b>A regra da cidade primaz.</b> Em alguns países, a maior cidade tem mais que o dobro do tamanho da seguinte e domina a economia, a política e a cultura do país: é uma <b>cidade primaz</b> (Mark Jefferson, 1939). Em 2011, a Grande Londres tinha ${PRIM(0)} milhões de pessoas, ${M.primacy.toFixed(1)} vezes os ${PRIM(1)} milhões da Grande Manchester (ONS, áreas urbanizadas). Paris, Bangcoc, Lima e Cidade do México são outros exemplos. A primazia costuma vir de uma capital que também foi o porto colonial, ou de um Estado muito centralizado.</p>
      <p><b>O modelo gravitacional.</b> A interação entre dois lugares (viagens, ligações, comércio, migração) é proporcional ao produto de suas populações e inversamente proporcional ao quadrado da distância entre eles: <i>I</i> ∝ <i>P</i><sub>1</sub><i>P</i><sub>2</sub> / <i>d</i><sup>2</sup>. Tome a cidade hipotética ${G.a.name} (${n(G.a.p)}): a cidade ${G.b.name} (${n(G.b.p)}) fica a ${G.dAB} km e a cidade ${G.c.name} (${n(G.c.p)}) a ${G.dAC} km. ${G.a.name}–${G.c.name} tem o dobro do produto das populações, mas o quádruplo da distância ao quadrado, então ${G.a.name}–${G.b.name} interage ${(gAB / gAC).toFixed(0)} vezes mais. Varejistas e planejadores o usam para localizar lojas e estradas.</p>
      <p>A <b>teoria dos lugares centrais</b> (Walter Christaller, 1933) explica o tamanho e o espaçamento dos assentamentos como mercados. Cada <b>lugar central</b> vende bens e serviços à área ao redor. O <b>limiar</b> de um bem é o número mínimo de clientes necessário para sustentá-lo; seu <b>alcance</b> é a distância máxima que as pessoas aceitam percorrer para comprá-lo. Bens de baixa ordem (combustível, mantimentos) têm limiar e alcance pequenos, então os povoados que os vendem são numerosos e próximos; bens de alta ordem (um hospital, um estádio, uma loja de departamentos) exigem muitos clientes e as pessoas viajam longe para obtê-los, então as cidades que os oferecem são poucas e distantes. Numa planície plana e povoada de modo uniforme, as áreas de mercado se encaixam como <b>hexágonos</b> (círculos deixariam lacunas ou se sobreporiam), aninhados numa hierarquia. As paisagens reais não são uniformes, então o padrão é mais nítido em planícies como o Meio-Oeste dos EUA ou o sul da Alemanha, onde Christaller trabalhou.</p>
      <p>A figura: ${red("dez maiores áreas metropolitanas dos EUA")} ao lado de ${blue("previsão da regra de ordem-tamanho")}, e a rede de Christaller: ${red('city')}, seus ${blue('towns')} nos vértices de sua área de mercado, e povoados nos vértices das áreas deles.</p>`,
    cam: { target: [ST.size - 0.4, 3.2, 0], az: 0, el: 12, dist: 62 }, lit: 'ranksize', look: {}, scene: 'size',
    fig: "Ordem-tamanho e lugares centrais",
  },
  {
    kicker: '6.5', title: "A estrutura interna das cidades", sub: "modelos de uso do solo",
    body: `
      <p class="lede">Os modelos de estrutura urbana simplificam como o solo é usado dentro das cidades: onde se localizam o comércio, a indústria, os ricos e os pobres. Cada um foi traçado a partir de cidades específicas numa época específica, e cada um tem limites.</p>
      <p>A <b>teoria da renda de oferta (bid-rent)</b> está por trás de todos eles: a terra perto do centro é a mais acessível e, portanto, a mais valiosa, e cada usuário oferece por ela conforme o quanto ganha com o acesso. O comércio supera a oferta da moradia perto do centro; a moradia supera a da agricultura mais longe (a próxima página desenha isso). Assim, o valor da terra, a altura dos edifícios e a densidade caem com a distância do CBD.</p>
      <p><b>Modelo de zonas concêntricas</b> (Ernest Burgess, 1925, a partir de Chicago): cinco anéis: ${zoneList('burgess')}. As cidades crescem para fora à medida que cada zona invade a seguinte. Ele se ajusta às cidades americanas da era industrial, mas nenhuma cidade real é um conjunto de anéis perfeitos, e ele ignora as vias de transporte e o relevo.</p>
      <p><b>Modelo setorial</b> (Homer Hoyt, 1939): o uso do solo cresce em cunhas ao longo das vias de transporte. A indústria segue a linha férrea; a moradia de alta renda segue as melhores terras e vias para fora, e a de baixa renda fica ao lado da indústria. Ele acrescenta direção aos anéis de Burgess, mas ainda tem um único centro.</p>
      <p><b>Modelo de múltiplos núcleos</b> (Chauncy Harris e Edward Ullman, 1945): a cidade tem vários centros, cada um com sua atividade (um porto, uma universidade, um distrito comercial periférico, um subúrbio industrial), porque certas atividades se atraem e outras se repelem. Ele se ajusta melhor à cidade da era do automóvel.</p>
      <p><b>Modelo da cidade galáctica ou periférica</b> (Harris, 1997): a metrópole moderna é uma cidade central cercada por um <b>anel viário (beltway)</b>, com <b>edge cities</b> de escritórios, shoppings e hotéis em seus cruzamentos, ligadas por rodovias e não ao antigo CBD.</p>
      <p><b>Modelo da cidade latino-americana</b> (Ernst Griffin e Larry Ford, 1980): um CBD e um mercado animados, com um <b>eixo comercial</b> que parte deles, ladeado pelo <b>setor residencial de elite</b>, onde os ricos vivem perto do centro. Anéis de qualidade decrescente o cercam: a zona de maturidade, a zona de acréscimo <i>in situ</i> (casas ainda em melhoria) e, na borda, a zona de <b>ocupações irregulares periféricas</b>. Um <b>setor de desamenidade</b>, a pior terra (uma ravina, um lixão, uma linha férrea), segue até o centro; um <b>periférico</b> (anel viário) e parques industriais foram acrescentados na revisão de Ford, em 1996. O padrão reflete o planejamento colonial em torno de uma praça central.</p>
      <p><b>Modelo da cidade africana</b> (Harm de Blij): três CBDs, um colonial (arranha-céus, bancos), um tradicional (prédios baixos, comércio mais antigo) e uma zona de mercado ao ar livre, cercados por bairros étnicos e mistos, uma zona de mineração e indústria e cidades-satélite informais na borda. Reflete as cidades coloniais construídas ao lado de cidades africanas mais antigas.</p>
      <p><b>Modelo da cidade do Sudeste Asiático</b> (Terence McGee, 1967): organizado em torno da <b>zona portuária</b> colonial, com uma zona comercial ocidental, uma zona comercial estrangeira (onde viviam e trabalhavam os comerciantes chineses), uma zona governamental, áreas residenciais de alta renda, novos subúrbios e áreas de ocupação irregular, e horticultura na borda, sem um CBD formal próprio.</p>
      <p><b>Limites.</b> Todos os modelos são estáticos e traçados a partir de poucas cidades; subestimam os efeitos do relevo, do planejamento governamental, da cultura e da globalização; e os norte-americanos foram traçados antes que os subúrbios, as edge cities e a gentrificação remodelassem essas cidades.</p>
      <p>A figura: sete modelos, apresentados em sequência num mesmo tabuleiro: ${red('red')} o comércio, ${blue('blue')} as moradias mais ricas, em cinza a indústria, a desamenidade e a terra ocupada irregularmente; as alturas diminuem à medida que se afastam dos centros de atividade.</p>`,
    cam: { target: [ST.models, 0, 0.8], az: 0, el: 52, dist: 34 }, lit: 'burgess', look: {}, scene: 'models',
    fig: "Sete modelos de cidade",
  },
  {
    kicker: '6.6', title: "Densidade e uso do solo", sub: "renda de oferta, densidade e expansão dispersa",
    body: `
      <p class="lede">A densidade residencial, o número de unidades de moradia numa dada área de terra, varia dentro de uma cidade e entre cidades, e molda como as pessoas vivem, se deslocam e usam o solo.</p>
      <p><b>Renda de oferta ao longo de um transecto.</b> Na figura (aluguéis hipotéticos), o comércio pagará ${M.BID[0].a} pela terra no centro, mas sua oferta cai ${M.BID[0].b} por km, porque escritórios e lojas dependem do acesso. A moradia paga menos no centro (${M.BID[1].a}), mas sua oferta cai mais devagar (${M.BID[1].b} por km); a agricultura paga pouco em qualquer lugar (${M.BID[2].a}, caindo ${M.BID[2].b} por km). Cada terreno vai para quem oferece mais: o comércio até ${M.D_CR.toFixed(2)} km, a moradia até ${M.D_RA.toFixed(2)} km, depois as fazendas. A ideia vem do modelo de von Thünen para as terras agrícolas (Unidade 5), aplicado à cidade por William Alonso (1964).</p>
      <table class="data">
        <tr><th>densidade</th><th>moradia típica</th><th>unidades por hectare (aproximadamente)</th></tr>
        ${M.DENS.map(d => `<tr><td>${d.key === 'high' ? 'high' : d.key === 'med' ? 'medium' : 'low'}</td><td>${d.type}</td><td>${d.du}</td></tr>`).join('')}
      </table>
      <p>A <b>alta densidade</b> (prédios de apartamentos) é encontrada perto do CBD, em cidades antigas construídas antes dos carros e em cidades onde a terra é escassa ou cara (Hong Kong, Mumbai); sustenta o transporte público e o deslocamento a pé. A <b>média densidade</b> (casas geminadas, sobrados, duplex) é típica dos subúrbios internos mais antigos. A <b>baixa densidade</b> (casas isoladas, unifamiliares, em lotes próprios) domina os subúrbios norte-americanos, onde carros, rodovias e terra barata a permitiram.</p>
      <p>A <b>expansão urbana dispersa (urban sprawl)</b> é o avanço de baixa densidade e dependente do carro de uma cidade sobre o campo, muitas vezes <b>saltando</b> terrenos não urbanizados. Consome terras agrícolas e habitats, alonga os deslocamentos, eleva o custo de ruas e encanamentos por domicílio e segrega os usos (casas aqui, lojas ali, empregos em outro lugar).</p>
      <p><b>Respostas.</b> As políticas de <b>crescimento inteligente (smart growth)</b> orientam o crescimento para lugares compactos, de uso misto e caminháveis perto do transporte público, e protegem as áreas abertas. O <b>novo urbanismo</b> projeta bairros como as cidades antigas: casas próximas umas das outras junto à rua, varandas, calçadas, um centro a uma caminhada de distância e lojas, escritórios e moradias misturados (Seaside, na Flórida, iniciada em 1981, é o exemplo famoso). Os críticos dizem que os lugares do novo urbanismo podem ser caros e que alguns são subúrbios em estilo antiquado.</p>
      <p>A figura: o transecto a partir do centro, ${red('commercial')} torres, ${blue('residential')} alta, média e baixa densidade e depois fazendas; ao fundo, as linhas de renda de oferta. O marcador encontra quem oferece mais ao se mover.</p>`,
    cam: { target: [ST.density, 2.2, -0.6], az: 0, el: 20, dist: 44 }, lit: 'bidrent', look: {}, scene: 'density',
    fig: "Renda de oferta e densidade",
  },
  {
    kicker: '6.7', title: "Infraestrutura", sub: "os sistemas de que uma cidade depende",
    body: `
      <p class="lede">Infraestrutura é o conjunto de sistemas físicos de que uma cidade depende: transporte (ruas, ferrovias, portos, aeroportos), água e esgoto, eletricidade e gás, e comunicação (redes de telefone e internet). Sua localização e sua qualidade moldam onde as pessoas moram e para onde vão as empresas.</p>
      <p><b>Transporte e desenvolvimento.</b> Uma linha férrea ou uma rodovia torna a terra próxima mais acessível e, portanto, mais valiosa: o desenvolvimento se concentra nas estações e nos cruzamentos (as cunhas do modelo setorial, as edge cities do modelo galáctico). O <b>desenvolvimento orientado ao transporte público</b> constrói moradias e escritórios densos a uma caminhada das estações. Um novo anel viário pode levar escritórios e lojas do CBD para a periferia.</p>
      <p><b>Água, saneamento e energia.</b> Água limpa e esgotos foram as grandes conquistas de saúde pública das cidades do século 19: os esgotos de Londres, construídos depois dos surtos de cólera e do “Grande Fedor” de 1858, ajudaram a pôr fim às suas epidemias de cólera. Hoje muitas cidades de crescimento rápido não conseguem estender as redes tão depressa quanto chegam as pessoas, então os assentamentos informais costumam não ter água encanada, esgoto nem eletricidade confiável; os moradores compram água de vendedores ou dividem torneiras comunitárias.</p>
      <p><b>Infraestrutura e economia.</b> Uma boa infraestrutura atrai investimentos e reduz o custo de fazer negócios; infraestrutura precária ou envelhecida (ruas congestionadas, canos que falham, quedas de energia) os afasta. Quem paga importa: a infraestrutura costuma ser construída por governos, às vezes com parceiros privados, e as decisões sobre onde colocá-la podem favorecer certos bairros em detrimento de outros: as rodovias construídas nos EUA nas décadas de 1950 e 1960 muitas vezes cortaram bairros negros.</p>
      <p><b>Comunicação.</b> A internet de alta velocidade hoje importa tanto quanto as estradas para a localização dos escritórios e para o trabalho em casa; a <b>exclusão digital</b> deixa para trás as áreas mais pobres e rurais.</p>
      <p>A figura: uma cidade com ${red("linha férrea")} e trens acima das ruas, e ${blue("redes de água e esgoto")} sob elas. Os edifícios são mais altos perto das estações.</p>`,
    cam: { target: [ST.infra, -0.2, 0.4], az: 0, el: 36, dist: 30 }, lit: 'rail', look: {}, scene: 'infra',
    fig: "Acima e abaixo das ruas",
  },
  {
    kicker: '6.8', title: "Sustentabilidade urbana", sub: "crescimento inteligente e seus limites",
    body: `
      <p class="lede">O desenho urbano sustentável procura atender às necessidades de uma cidade sem esgotar a terra, a água, a energia e o ar de que seu futuro depende. A maioria de suas ferramentas tenta tornar as cidades mais compactas, mais misturadas e menos dependentes do carro.</p>
      <p><b>As iniciativas de projeto</b> citadas no CED:</p>
      <table class="data">
        <tr><th>iniciativa</th><th>o que faz</th></tr>
        <tr><td>desenvolvimento de uso misto</td><td>casas, lojas e escritórios nos mesmos edifícios ou quarteirões, para que as viagens sejam curtas</td></tr>
        <tr><td>caminhabilidade</td><td>calçadas, quarteirões curtos, destinos por perto</td></tr>
        <tr><td>desenvolvimento orientado ao transporte público</td><td>construção densa em torno das estações</td></tr>
        <tr><td>cinturões verdes</td><td>um anel de terra aberta protegida em torno de uma cidade (o de Londres, a partir de 1938, ampliado depois de 1955)</td></tr>
        <tr><td>limites de crescimento urbano</td><td>uma linha além da qual o desenvolvimento é limitado (Portland, Oregon, desde 1979)</td></tr>
        <tr><td>cidades de crescimento lento</td><td>limites a licenças ou à densidade para proteger o caráter e os serviços</td></tr>
        <tr><td>proteção de terras agrícolas</td><td>servidões de conservação, zoneamento agrícola</td></tr>
      </table>
      <p><b>Terra.</b> Na figura, os mesmos ${M.HH} domicílios (hipotéticos) ocupam ${M.land('sprawl').toFixed(0)} hectares em expansão dispersa em lotes grandes (${M.LOT.sprawl} ha cada, incluindo ruas) e ${M.land('compact').toFixed(2)} hectares em quarteirões compactos de uso misto (${M.LOT.compact} ha cada), ${(M.LOT.sprawl / M.LOT.compact).toFixed(1)} vezes menos, deixando o resto como cinturão verde.</p>
      <p><b>Efeitos, bons e ruins.</b> Cidades compactas e de uso misto usam menos terra e energia por pessoa e fazem o transporte público funcionar; podem reduzir o uso do carro e as emissões. Mas limitar a terra para construir eleva seu preço: cinturões verdes e limites de crescimento podem tornar a moradia menos acessível e empurrar o crescimento para além deles (para os exúrbios além do cinturão verde de Londres). Políticas de crescimento lento podem excluir os recém-chegados e manter um lugar rico. Bairros revitalizados e caminháveis podem atrair investimentos e também deslocar seus moradores (6.10).</p>
      <p>A figura: os mesmos domicílios, ${M.HH} deles, ${red("em quarteirões de uso misto em torno de uma parada de transporte")} à direita, com ${blue('greenbelt')} mantido em volta, e em expansão dispersa em lotes grandes à esquerda.</p>`,
    cam: { target: [ST.sustain, 0.2, 1.0], az: 0, el: 50, dist: 54 }, lit: 'smart', look: {}, scene: 'sustain',
    fig: "Expansão dispersa e crescimento inteligente",
  },
  {
    kicker: '6.9', title: "Dados urbanos", sub: "contar e descrever as cidades",
    body: `
      <p class="lede">Os geógrafos analisam a mudança urbana com dois tipos de dados: os quantitativos, que podem ser contados e mapeados, e os qualitativos, que registram como as pessoas vivem um lugar.</p>
      <p><b>Dados quantitativos.</b> O censo dos EUA, realizado a cada dez anos desde 1790, conta cada residente por idade, raça, domicílio e moradia; é publicado por quarteirões, <b>setores censitários (census tracts)</b> (bairros de alguns milhares de pessoas) e cidades, de modo que a mudança pode ser comparada ao longo do tempo e mapeada. O American Community Survey acrescenta estimativas anuais de renda, deslocamento ao trabalho, escolaridade e aluguel a partir de uma amostra. Outros dados: alvarás de construção, valores de imóveis, criminalidade, passageiros do transporte público, imagens de satélite da terra urbanizada.</p>
      <table class="data">
        <tr><th>censo</th>${M.DETROIT.map(([y]) => `<th>${y}</th>`).join('')}</tr>
        <tr><td>Detroit</td>${M.DETROIT.map(([, p]) => `<td>${(p / 1e6).toFixed(2)}</td>`).join('')}</tr>
        <tr><td>Houston</td>${M.HOUSTON.map(([, p]) => `<td>${(p / 1e6).toFixed(2)}</td>`).join('')}</tr>
      </table>
      <p>(Milhões, município propriamente dito; US Census Bureau.) Entre 1950 e 2020, Detroit perdeu ${pc(-det)} de sua população enquanto Houston cresceu ${pc(hou)}. Os números mostram <i>o que</i> mudou; explicar <i>por quê</i> exige mais: a indústria automobilística de Detroit cortou empregos e mudou fábricas, e seus moradores (primeiro famílias em sua maioria brancas, depois famílias negras de classe média) foram para os subúrbios; Houston cresceu com o petróleo, o porto e a medicina, num estado do Sun Belt, e continuou anexando seus subúrbios, de modo que seus limites municipais cresceram junto. Esse último ponto é um alerta sobre os dados: os limites oficiais de uma cidade podem mudar, então o município e a área metropolitana contam histórias diferentes.</p>
      <p>Os <b>dados qualitativos</b> vêm de entrevistas, observação de campo, fotografias, histórias orais e mapas que os moradores fazem de seus próprios bairros. Podem mostrar como a gentrificação é sentida pelos moradores antigos, ou por que as pessoas escolhem um bairro, o que uma tabela do censo não revela.</p>
      <p><b>Usar bem os dados.</b> A escala importa (a média de uma cidade pode esconder setores muito diferentes); as categorias mudam de um censo para outro; e as amostras têm margens de erro. Os dados podem embasar políticas: onde construir transporte público, quais bairros precisam de investimento.</p>
      <p>A figura: as contagens do censo de ${red("Detroit")} e ${blue("Houston")}, 1950–2020.</p>`,
    cam: { target: [ST.data - 0.2, 3.0, 0], az: 0, el: 4, dist: 38 }, lit: 'detroit', look: {}, scene: 'data',
    fig: "Duas cidades pelo censo",
  },
  {
    kicker: '6.10', title: "Desafios das mudanças urbanas", sub: "segregação, gentrificação e assentamentos informais",
    body: `
      <p class="lede">À medida que as cidades mudam, algumas pessoas ganham e outras são expulsas. Muitos dos padrões de riqueza e de raça das cidades de hoje foram criados por políticas deliberadas.</p>
      <p><b>Redlining.</b> Na década de 1930, a Home Owners’ Loan Corporation, órgão federal, classificou os bairros pelo risco de hipoteca, de A (“o melhor”) a D (“perigoso”), e contornou em vermelho as áreas D, muito frequentemente bairros negros ou de imigrantes. Os bancos e a Federal Housing Administration passaram então a recusar ou desencorajar empréstimos ali. Sem crédito, os proprietários não podiam comprar nem reformar, e os bairros decaíram. A Lei de Habitação Justa (Fair Housing Act) de 1968 proibiu a discriminação na moradia, mas as diferenças na casa própria e na riqueza persistiram.</p>
      <p><b>Blockbusting</b>: corretores de imóveis assustavam proprietários brancos para que vendessem barato, alertando que famílias negras estavam chegando, e depois vendiam as casas a famílias negras por preços altos, o que acelerou a <b>fuga dos brancos (white flight)</b> para os subúrbios. <b>Filtragem</b>: à medida que os proprietários saem, as casas passam a ocupantes de renda mais baixa e são divididas em apartamentos e, sem investimento, se deterioram, às vezes até o abandono.</p>
      <p><b>Gentrificação</b>: pessoas de renda média e alta se mudam para um bairro de baixa renda e reformam ou reconstroem suas moradias. Traz investimento, reparos, lojas e uma base de impostos maior, mas os aluguéis e os impostos sobre imóveis sobem e os moradores antigos, muitas vezes inquilinos, são <b>deslocados</b>. As respostas incluem exigências de moradia acessível (zoneamento inclusivo), estabilização de aluguéis e fundos fundiários comunitários (community land trusts).</p>
      <p><b>Outros desafios.</b> O <b>zoneamento</b> controla o uso do solo; o zoneamento excludente (lotes mínimos grandes, sem apartamentos) mantém de fora as famílias de menor renda. A <b>segregação de jure</b> era a segregação por lei (zoneamento racial e depois cláusulas nas escrituras, que a Suprema Corte tornou inexequíveis em 1948); a segregação de fato persiste sem ela. A <b>renovação urbana</b> demoliu bairros “degradados”, muitas vezes negros, para abrir rodovias e conjuntos habitacionais. As <b>zonas de desamenidade</b> são as áreas mais pobres e com menos serviços (uma ravina, um lixão, terra ao lado de uma rodovia), como o setor de desamenidade do modelo latino-americano. As <b>ocupações irregulares</b> ou <b>assentamentos informais</b> são construídos sem título legal em terra que os moradores não possuem: as favelas do Rio de Janeiro, Dharavi em Mumbai. Abrigam milhões que não podem pagar uma moradia formal, muitas vezes não têm água nem esgoto e podem ser removidos; cada vez mais, os governos preferem melhorá-los com serviços e titulação.</p>
      <p>A figura: um bairro (hipotético), de 1937 até hoje. ${red('redline')} contorna seus quarteirões D; sem crédito, eles decaem e passam por filtragem; depois ${blue('renovation')} se espalha e o índice de aluguel sobe de ${val(M.RENT, 1937)} para ${val(M.RENT, 2024)}.</p>`,
    cam: { target: [ST.change, 0.4, 0.6], az: 0, el: 46, dist: 36 }, lit: 'redline', look: {}, scene: 'change',
    fig: "Um bairro, de 1937 até hoje",
  },
  {
    kicker: '6.11', title: "Desafios da sustentabilidade urbana", sub: "expansão dispersa, poluição e as respostas",
    body: `
      <p class="lede">As cidades concentram pessoas, indústria e tráfego e, com eles, poluição, resíduos e consumo de energia. Seus problemas ambientais são grandes, mas também são grandes os ganhos quando são resolvidos.</p>
      <p><b>Os desafios.</b> A <b>expansão suburbana dispersa</b> consome terras agrícolas e habitats e faz as pessoas dirigirem mais. <b>Saneamento</b>: cidades de crescimento rápido muitas vezes não conseguem coletar o lixo nem tratar o esgoto. <b>Qualidade do ar e da água</b>: veículos, usinas e fábricas poluem o ar; a água que escorre do asfalto leva óleo e produtos químicos para os rios. <b>Mudança climática</b>: as cidades produzem uma grande parcela dos gases de efeito estufa, e muitas ficam em costas expostas à elevação do mar; o asfalto e os edifícios tornam as cidades mais quentes que o campo ao redor (a <b>ilha de calor urbana</b>). <b>Uso de energia</b>: aquecimento, refrigeração e transporte. Os fardos recaem de forma desigual: os locais poluentes se concentram perto de bairros pobres, uma preocupação da <b>justiça ambiental</b>.</p>
      <p><b>As respostas.</b> O <b>planejamento regional</b> coordena o uso do solo, o transporte público e os serviços entre os muitos governos locais de uma área metropolitana (o Metro de Portland, um governo regional eleito, administra seu limite de crescimento). <b>Remediação e reurbanização de brownfields</b>: brownfields são áreas industriais e comerciais abandonadas ou subutilizadas, possivelmente contaminadas; a EPA dos EUA estima que haja mais de ${n(M.EPA.brownfields)}. Limpar o solo e reutilizar a terra traz empregos, moradias e parques aos bairros antigos e poupa terras agrícolas da expansão dispersa. Outras respostas: <b>conservação da água</b> e infraestrutura verde para as águas pluviais, <b>energia renovável</b> e edifícios eficientes, agricultura urbana, ciclovias e transporte público, reciclagem e compostagem, e o plantio de árvores para refrescar as ruas.</p>
      <p>Cada resposta tem custos e críticos: a limpeza é cara e pode levar à gentrificação; os planos regionais exigem uma cooperação que os subúrbios podem recusar.</p>
      <p>A figura: um brownfield (hipotético), ${BR(0)}; depois ${BR(1)}; depois ${BR(2)}: ${red("edifícios de uso misto")} e um ${blue('park')}.</p>`,
    cam: { target: [ST.brown, 0.4, 0.4], az: 0, el: 36, dist: 22 }, lit: 'redevelop', look: {}, scene: 'brown',
    fig: "Um brownfield renasce",
  },
];
function val(S, x) { return M.val(S, x); }
function PRIM(i) { return M.PRIMATE[i][1].toFixed(2); }
function BR(i) { return M.BROWN[i].name; }

const yr = y => (y < 0 ? M.bce(y) : `${Math.floor(y)}`);
const zoneFacts = k => () => model(k).zones.filter((z, i, a) => a.findIndex(q => q.name === z.name) === i).map(z => [z.short, z.name.split(': ')[1] || (z.pal === 'red' ? 'commerce' : z.pal === 'blue' ? "moradias mais ricas" : z.pal === 'dark' ? "indústria ou terra mais pobre" : 'housing')]);

export const PLATES = {
  city: { text: "Uma cidade (hipotética) construída até um raio que acompanha a parcela urbana mundial, 1950–2050 (UN WUP 2018). Os quarteirões são mais altos no centro, onde a terra é mais cara, e mais baixos para fora: o gradiente de densidade.", facts: s => { const y = M.coverYear(s.c); return [['year', yr(y)], ["urbana mundial", pc(M.at(W, y))]]; } },
  cbd: { text: "O distrito central de negócios: a terra mais acessível e, portanto, a mais valiosa; escritórios e lojas superam todos na oferta por ela e constroem para cima.", facts: () => [["quarteirão mais alto", `${M.blockH(0).toFixed(1)} units`], ['why', "maiores valores da terra: renda de oferta"]] },
  transit: { text: "Duas linhas férreas que se cruzam no CBD: o transporte fez as cidades crescerem, e o centro é onde todas as linhas se encontram.", facts: () => [['trains', `${M.TRAINS * 2}`]] },
  rivers: { text: "Os grandes rios dos primeiros focos: água para irrigação, aluvião para os campos, um caminho para os barcos.", facts: () => M.RIVERS.map(r => [r.name, "um foco em suas margens"]) },
  hearths: { text: "Os primeiros focos urbanos, cada um com uma cidade antiga, surgindo por volta de sua data (aproximada).", facts: () => M.HEARTHS.map(h => [h.name, `${h.city}, c. ${M.bce(h.y)}`]) },
  urbanshare: { text: "Cada região elevada até sua parcela urbana em 2018 (UN WUP 2018). A Ásia aparece como “quase 50%”.", facts: () => M.REGIONS.map(r => [r.name, `${r.u}%`]) },
  megacities: { text: "As dez maiores aglomerações urbanas, 2018, crescendo até suas populações projetadas para 2030 (UN WUP 2018).", facts: s => { const y = M.urbanYear(s.c); return M.MEGA.slice(0, 5).map(c => [c.name, mil(M.megaAt(c, y))]).concat([['year', yr(y)]]); } },
  alpha: { text: `Cidades mundiais segundo a classificação da GaWC (${M.GAWC.year}): pelos escritórios das principais empresas de finanças, direito, contabilidade, publicidade e consultoria.`, facts: () => M.TIERS.map(t => [t, M.tierOf(t).length > 4 ? `${M.tierOf(t).slice(0, 4).join(', ')} e mais ${M.tierOf(t).length - 4}` : M.tierOf(t).join(', ')]) },
  links: { text: "Fluxos entre cidades mundiais: capital, pessoas, informação. As cidades mundiais são mais ligadas entre si do que às suas regiões de entorno.", facts: () => M.FLOWS.slice(0, 5).map(([a, b]) => [`${a} – ${b}`, "uma rota movimentada"]) },
  ranksize: { text: "As dez maiores áreas estatísticas metropolitanas dos EUA, Censo de 2020.", facts: () => M.MSA.slice(0, 5).map(([c, p]) => [c, mil(p)]) },
  predicted: { text: "A regra de ordem-tamanho: a n-ésima cidade tem 1/n da população da maior.", facts: () => M.MSA.slice(1, 5).map(([c, p], i) => [`rank ${i + 2}`, `${M.rankSize(i + 2).toFixed(2)} previsto, ${p.toFixed(2)} real`]) },
  christaller: { text: "Teoria dos lugares centrais: numa planície uniforme, as áreas de mercado se encaixam como hexágonos, aninhados numa hierarquia. As cidades menores ficam nos vértices da área de mercado da cidade, os povoados nos vértices das áreas das cidades menores.", facts: () => [['city', "bens de alta ordem: poucos, distantes entre si"], ['towns', "6, em torno da cidade"], ['villages', "bens de baixa ordem: muitos, próximos entre si"]] },
  range: { text: "O alcance: a maior distância que as pessoas percorrem por um bem. O limiar: o menor número de clientes de que ele precisa para se manter.", facts: () => [['high-order', "grande alcance e limiar"], ['low-order', "pequeno alcance e limiar"]] },
  board: { text: "Um tabuleiro, sete modelos de cidade, cada um apresentado em sequência.", facts: s => [['now', M.MODELS[M.modelAt(s.c).k].name]] },
  ...Object.fromEntries(M.MODELS.map(md => [md.key, { text: `${md.name}: ${md.who}.`, facts: zoneFacts(md.key) }])),
  bidrent: { text: "Linhas de renda de oferta (hipotéticas): quanto cada uso pagará pela terra em cada distância. Cada terreno vai para quem oferece mais.", facts: () => [...M.BID.map(r => [r.name, `${r.a} no centro, −${r.b} por km`]), ["comércio até", `${M.D_CR.toFixed(2)} km`], ["moradia até", `${M.D_RA.toFixed(2)} km`]] },
  commercial: { text: "O comércio supera todos na oferta perto do centro, onde o acesso é maior, por isso constrói alto.", facts: () => [['wins', `0 a ${M.D_CR.toFixed(2)} km`]] },
  residential: { text: "Moradia: torres de apartamentos (alta densidade), casas geminadas (média), casas isoladas em lotes (baixa).", facts: () => M.DENS.map(d => [d.level, `cerca de ${d.du} unidades por ha`]) },
  farm: { text: "Agricultura: a menor oferta, então só vence além da borda da cidade.", facts: () => [['wins', `além de ${M.D_RA.toFixed(2)} km`]] },
  probe: { text: "Um terreno que se afasta do centro: vai para o uso com a maior oferta ali.", facts: s => { const d = M.probeD(s.c); return [['distance', `${d.toFixed(1)} km`], ["maior oferta", M.topBid(d).toFixed(0)], ['use', M.BID.find(r => r.key === M.useAt(d)).name]]; } },
  streets: { text: "A malha viária e um anel viário: as vias que todos os outros sistemas seguem.", facts: () => [] },
  rail: { text: "Uma linha férrea com estações a cada poucos quarteirões: a terra perto das estações é a mais acessível, então é a mais construída.", facts: () => [['stations', `${M.INFRA.stations}`], ['trains', `${M.INFRA.trains}`]] },
  buildings: { text: "Os edifícios são mais altos perto das estações: desenvolvimento orientado ao transporte público.", facts: () => [] },
  utilities: { text: "Redes de água e esgoto sob as ruas: a infraestrutura que ninguém vê até que falhe.", facts: () => [] },
  sprawl: { text: `Expansão dispersa (hipotética): ${M.HH} domicílios em lotes grandes, ${M.LOT.sprawl} ha cada com as ruas.`, facts: s => { const k = M.HH * M.builtU(s.c); return [['households', `${Math.round(k)}`], ['land', `${(k * M.LOT.sprawl).toFixed(1)} ha`]]; } },
  smart: { text: `Crescimento inteligente (hipotético): os mesmos ${M.HH} domicílios em quatro quarteirões de uso misto em torno de uma parada de transporte, lojas embaixo e apartamentos em cima.`, facts: s => { const k = M.HH * M.builtU(s.c); return [['households', `${Math.round(k)}`], ['land', `${(k * M.LOT.compact).toFixed(2)} ha`]]; } },
  greenbelt: { text: "O cinturão verde: a terra aberta mantida em volta da cidade compacta (fazendas, bosques, parques).", facts: () => [["terra preservada", `${(M.land('sprawl') - M.land('compact')).toFixed(1)} ha`]] },
  detroit: { text: "Detroit, município propriamente dito, em cada censo (US Census Bureau).", facts: () => [['1950', n(M.val(M.DETROIT, 1950))], ['2020', n(M.val(M.DETROIT, 2020))], ['change', `${det.toFixed(1)}%`]] },
  houston: { text: "Houston, município propriamente dito, em cada censo (US Census Bureau). Cresceu em parte anexando seus subúrbios.", facts: () => [['1950', n(M.val(M.HOUSTON, 1950))], ['2020', n(M.val(M.HOUSTON, 2020))], ['change', `+${hou.toFixed(1)}%`]] },
  grades: { text: "O bairro (hipotético), classificado como a HOLC classificava as cidades na década de 1930: A melhor, B ainda desejável, C em declínio, D perigosa.", facts: () => M.GRADES.map(g => [g, g === 'D' ? "contornado em vermelho" : "crédito permitido"])},
  redline: { text: "O redlining: os quarteirões D, onde os credores recusavam hipotecas.", facts: () => [['drawn', '1930s'], ['outlawed', "Lei de Habitação Justa (Fair Housing Act), 1968"]] },
  decay: { text: "Desinvestimento e filtragem: sem crédito para comprar ou reformar, as casas se deterioram e passam a ocupantes mais pobres.", facts: () => [] },
  gentrify: { text: "Gentrificação: reformas e novas construções se espalham e os aluguéis sobem; inquilinos de longa data são deslocados.", facts: s => [['phase', M.phaseAt(s.c).name]] },
  rent: { text: "O índice de aluguel do bairro (hipotético; 1937 = 100).", facts: s => { const y = M.changeYear(s.c); return [['year', yr(y)], ["índice de aluguel", `${Math.round(M.at(M.RENT, y))}`]]; } },
  site: { text: "O terreno: uma área à beira de um rio, antes industrial.", facts: () => [] },
  brownfield: { text: `Um brownfield: uma fábrica fechada sobre solo contaminado. A EPA dos EUA estima mais de ${n(M.EPA.brownfields)} nos Estados Unidos.`, facts: s => [['now', M.brownAt(s.c).name]] },
  redevelop: { text: "Reurbanização: edifícios de uso misto, casas sobre lojas, no terreno limpo.", facts: s => [['now', M.brownAt(s.c).name]] },
  park: { text: "Um parque em parte do terreno: espaço aberto, árvores para refrescar as ruas, solo para absorver a chuva.", facts: () => [] },
};
