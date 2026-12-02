// Colonial America, page by page: text on the left; for the figure on the right the camera, the one lit thing and what
// is shown. Every number the figure draws comes from model.js.
import * as M from './model.js';
import { ST, mapPt } from './world.js';

const fmt = n => Math.round(n).toLocaleString('en-US');
const pct = (x, n = 0) => `${(x * 100).toFixed(n)}%`;
const at = (which, lon, lat, y = 0) => { const [x, z] = mapPt(which, lon, lat); return [x, y, z]; };
const row = cells => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
const head = cells => `<tr>${cells.map(c => `<th>${c}</th>`).join('')}</tr>`;
const pop = y => fmt(M.POP.find(p => p[0] === y)[1]);
const col = st => M.COLONIES.find(c => c[0] === st);
const ev = name => M.EVENTS.find(e => e[0] === name);
const R = Object.fromEntries(M.REGIONS.map(r => [r.key, r]));

export const PAGES = [
  {
    kicker: "Período 2", title: "A América colonial", sub: '1607–1754',
    body: `
      <p class="lede">Em ${col('VA')[2]}, cerca de uma centena de homens e meninos ingleses construíram um forte no rio James, na Virgínia. Por volta de 1750, cerca de ${pop(1750)} pessoas viviam nas colônias britânicas continentais, e quatro impérios europeus disputavam a América do Norte com suas nações nativas.</p>
      <p><b>O contexto.</b> A Espanha havia conquistado os impérios asteca e inca nos anos 1500 e enriquecido com a prata americana; o Intercâmbio Colombiano levara plantas, animais e doenças epidêmicas através do Atlântico (Período 1). A Inglaterra chegou tarde. A rivalidade com a Espanha católica após a Reforma Protestante, uma população crescente com pouca terra e as novas <b>companhias por ações</b>, que reuniam o dinheiro de investidores, a empurraram a tentar de novo depois do fracasso de Roanoke, na década de 1580. A França e os Países Baixos seguiram o mesmo caminho nos mesmos anos.</p>
      <p>A figura percorre o período no mapa. A Espanha (escuro) dominava o México e o Caribe e levou missões para o norte, até a Flórida e o Novo México; a França (azul) construiu uma fina cadeia de postos de comércio de peles pelo rio São Lourenço, em volta dos Grandes Lagos e descendo o Mississippi; os holandeses (tinta) mantiveram o Hudson até ${M.NN.lost}; e o povoamento inglês (vermelho) avançou da costa para o interior, fazenda por fazenda. Observe o Novo México se esvaziar em ${M.PUEBLO.revolt} e a colônia holandesa se tornar inglesa.</p>
      <p>As duas grandes ideias do período, nas palavras do College Board, são que <b>os europeus desenvolveram uma variedade de padrões de colonização e migração</b>, moldados por objetivos imperiais, culturas e o ambiente norte-americano, e competiram entre si e com os indígenas americanos por recursos; e que <b>as colônias britânicas estavam ligadas à Grã-Bretanha</b> por trocas de bens, crenças e ideias políticas que geraram lealdade e resistência.</p>
      <table class="data">
        ${head(['topic', "a pergunta"])}
        ${row(['2.2', "Como espanhóis, franceses, holandeses e ingleses colonizaram de maneiras diferentes?"])}
        ${row(['2.3', "Por que as colônias britânicas se tornaram regiões distintas?"])}
        ${row(['2.4', "Como o comércio atlântico e o mercantilismo uniram o império?"])}
        ${row(['2.5', "Como as relações com os indígenas americanos oscilaram entre a aliança e a guerra?"])}
        ${row(['2.6', "Por que e como a escravidão se enraizou, e como os escravizados resistiram?"])}
        ${row(['2.7', "Como as ideias, a religião e a imprensa moldaram uma cultura colonial?"])}
      </table>
      <p>O período termina em ${M.PERIOD.to}, quando os combates no vale do Ohio deram início à Guerra Franco-Indígena (Período 3).</p>`,
    cam: { target: at('cover', -84.5, 35.5), az: 0, el: 58, dist: 62 }, lit: 'brit', look: {}, scene: 'cover',
    fig: "América do Norte, 1600–1754",
  },
  {
    kicker: '2.2', title: "A colonização europeia", sub: "quatro impérios, quatro padrões",
    body: `
      <p class="lede">Espanha, França, Países Baixos e Inglaterra queriam coisas diferentes da América do Norte, e seus objetivos de terra e trabalho moldaram suas colônias e suas relações com os povos nativos.</p>
      <p><b>A Espanha</b> buscava riqueza e conversões. Construiu instituições baseadas na sujeição dos nativos: a <b>encomienda</b> (concessões de tributo e trabalho nativo) e, depois, o <b>repartimiento</b> (recrutamento de trabalho forçado), as <b>missões</b>, onde frades franciscanos convertiam e punham os nativos para trabalhar, e os <b>presídios</b> (fortes) para guardá-las. Em sua fronteira norte fundou St. Augustine (1565), Santa Fé (1610) e, depois de 1690, missões no Texas. Nativos e africanos escravizados e livres foram incorporados a uma sociedade hierarquizada de <b>castas</b>, de espanhóis, mestiços, mulatos e outros; no Novo México, os <b>genízaros</b> eram nativos, muitas vezes cativos, absorvidos pela sociedade espanhola.</p>
      <p><b>A França</b> enviou poucos colonos: cerca de ${fmt(M.RIVALS.newFrance)} viviam na Nova França e na Louisiana em ${M.RIVALS.newFranceYear}. Samuel de Champlain fundou Quebec em 1608. Sua riqueza era a <b>pele</b>, que só os caçadores nativos podiam fornecer; por isso os comerciantes (<b>coureurs de bois</b>) viviam entre os povos nativos, casavam-se em suas famílias e entravam em suas alianças, e os missionários jesuítas aprendiam suas línguas. La Salle reivindicou a bacia do Mississippi como Louisiana em 1682.</p>
      <p><b>Os holandeses</b> também vieram para comerciar. Henry Hudson navegou rio acima em 1609; a <b>Companhia Holandesa das Índias Ocidentais</b>, fundada em ${M.NN.company}, administrou a Nova Holanda a partir de Nova Amsterdã e comprava peles dos mohawk e dos mahican em Fort Orange. Para atrair agricultores, concedeu aos <b>patroons</b> grandes propriedades para povoar com arrendatários. Com cerca de ${fmt(M.RIVALS.newNetherland)} pessoas, caiu nas mãos dos ingleses em ${M.RIVALS.newNetherlandYear} e se tornou Nova York.</p>
      <p><b>A Inglaterra</b> enviou gente. Números comparativamente grandes de homens e mulheres, e de outros europeus, vieram em busca de terra, mobilidade social, liberdade religiosa e vida melhor. Cultivaram a terra, em terras tomadas dos povos nativos, e viveram separados deles. Em 1750, a América britânica continental tinha ${pop(1750)} habitantes.</p>
      <table class="data">
        ${head(['', 'goal', "Europeus", "relações com os povos nativos"])}
        ${row(["Espanha", "prata, terra, conversões", "poucos; soldados, frades", "conquista, trabalho forçado, conversão"])}
        ${row(["França", "peles, conversões", "pouquíssimos", "comércio, aliança, casamento misto"])}
        ${row(['Netherlands', "peles, comércio", 'few', "comércio; guerras perto de Nova Amsterdã"])}
        ${row(["Inglaterra", "terra, fazendas, refúgio", "muitos, em famílias", "deslocamento; separação; guerras"])}
      </table>`,
    cam: { target: [ST.settle, 0.4, 0.4], az: 0, el: 42, dist: 33 }, lit: 'engtown', look: {}, scene: 'settle',
    fig: "Como cada império se estabeleceu",
  },
  {
    kicker: '2.3', title: "As regiões das colônias britânicas", sub: "ambiente, economia, pessoas",
    body: `
      <p class="lede">As colônias inglesas ao longo do Atlântico se tornaram regiões distintas, moldadas pelo clima e pelo solo, pelo que podiam vender e por quem veio.</p>
      <p><b>O Chesapeake</b> (Virgínia, Maryland) e a Carolina do Norte. Jamestown, da Companhia de Virgínia, quase morreu no “tempo da fome” de 1609–1610; o tabaco de John Rolfe, enviado pela primeira vez em 1614, a salvou. O tabaco exige muito trabalho, então os fazendeiros importaram trabalhadores: no início, <b>servos contratados</b> brancos, em sua maioria homens, que trabalhavam de quatro a sete anos para pagar a passagem; o <b>headright</b> dava ${M.HEADRIGHT} acres por cada pessoa trazida. Mais tarde, africanos escravizados fizeram o trabalho. A <b>Casa dos Burgueses</b> da Virgínia (${M.BURGESSES}) foi a primeira assembleia eleita da América inglesa; a Virgínia se tornou colônia real em 1624. Maryland (${col('MD')[2]}) foi o refúgio de Lorde Baltimore para os católicos; seu Ato de Tolerância (${M.TOLERATION}) protegia todos os cristãos trinitários.</p>
      <p><b>A Nova Inglaterra.</b> Os <b>Peregrinos</b> separatistas assinaram o <b>Pacto do Mayflower</b> (${M.MAYFLOWER}) e se fixaram em Plymouth; os <b>puritanos</b>, sob John Winthrop, fundaram a Baía de Massachusetts em 1630, uma “cidade sobre a colina” unida por pacto. Cerca de 20,000 vieram na Grande Migração da década de 1630, em famílias. Construíram cidades compactas em torno de um templo, governadas por <b>assembleias municipais</b>, e uma economia mista de fazendas familiares, pesca, madeira, construção naval e comércio. Dissidentes fundaram novas colônias: Roger Williams, banido por defender a separação entre Igreja e Estado, fundou Rhode Island (${col('RI')[2]}); Anne Hutchinson o seguiu; Connecticut redigiu suas Ordens Fundamentais (${M.FUNDAMENTAL}).</p>
      <p><b>As colônias do Centro</b> (Nova York, Nova Jersey, Pensilvânia, Delaware) cultivavam trigo e outros grãos para exportar por Nova York e Filadélfia. Atraíram a mais ampla variedade de migrantes (holandeses, ingleses, alemães, escoceses-irlandeses, suecos, huguenotes, judeus) e foram as mais tolerantes. William Penn, um quacre, fundou a Pensilvânia (${col('PA')[2]}) como um “experimento sagrado” com liberdade de consciência.</p>
      <p><b>A costa atlântica do Sul e as Índias Ocidentais Britânicas</b> usaram as longas estações de cultivo para as lavouras de plantation: açúcar em Barbados e na Jamaica; arroz (cultivado com a habilidade da África Ocidental) e depois anil nas terras baixas da Carolina, povoadas a partir de Barbados. Os africanos escravizados eram muitas vezes a maioria (na Carolina do Sul por volta de ${M.SC_BLACK_MAJORITY}) e construíram suas próprias culturas. A Geórgia (${col('GA')[2]}) era uma zona-tampão contra a Flórida espanhola.</p>
      <p><b>Autogoverno.</b> A distância e a atenção frouxa da Grã-Bretanha permitiram às colônias criar instituições incomumente democráticas: na Nova Inglaterra, as assembleias municipais elegiam os legislativos; no Sul, os grandes fazendeiros comandavam os condados e dominavam as assembleias.</p>
      <table class="data">
        ${head(['region', 'economy', 'labor'])}
        ${M.REGIONS.map(r => row([r.name, r.crops, r.labor])).join('')}
      </table>`,
    cam: { target: at('regions', -75.5, 37.6), az: 0, el: 60, dist: 62 }, lit: 'colonies', look: {}, scene: 'regions',
    fig: "As colônias e suas regiões",
  },
  {
    kicker: '2.4', title: "Comércio transatlântico", sub: "mercantilismo e a economia atlântica",
    body: `
      <p class="lede">Uma economia atlântica ligou a Europa, a África e as Américas: produtos coloniais para o leste, manufaturas para o oeste, e africanos escravizados e indígenas americanos negociados como mercadoria.</p>
      <p>O <b>mercantilismo</b> sustentava que uma nação enriquece exportando mais do que importa. As colônias existiam para fornecer as matérias-primas que faltavam à metrópole e comprar suas manufaturas, e seu comércio devia ficar dentro do império. A Inglaterra pôs isso na lei nos <b>Atos de Navegação</b>, dirigidos primeiro contra os holandeses, cujos navios levavam grande parte do comércio das colônias.</p>
      <table class="data">
        ${head(['year', 'law', "o que fez"])}
        ${M.ACTS.map(([y, n, t]) => row([y, n, t])).join('')}
      </table>
      <p>As etapas do comércio costumam ser desenhadas como um <b>triângulo</b>: manufaturas da Grã-Bretanha para a África Ocidental, africanos escravizados através da <b>Passagem do Meio</b> até as Índias Ocidentais, açúcar e melaço de volta à Grã-Bretanha ou à Nova Inglaterra, onde o melaço virava rum para a África. As viagens reais eram mais variadas, mas o padrão se mantinha: as colônias de plantation enviavam tabaco, arroz, anil e açúcar à Grã-Bretanha, e os comerciantes da Nova Inglaterra construíam navios e levavam alimentos e madeira às ilhas do açúcar. Os colonos também faziam <b>contrabando</b>, sobretudo de melaço francês.</p>
      <p>Os <b>indígenas americanos</b> foram atraídos para o mesmo comércio. Peles e couros de veado compravam armas, ferramentas de metal, tecidos e álcool, mudando como as comunidades nativas caçavam, guerreavam e viviam; os cavalos se espalharam pelas Planícies, sobretudo depois da Revolta Pueblo; e as epidemias seguiram os comerciantes, causando perdas radicais de população. Comerciantes da Carolina compravam cativos nativos de nações rivais e enviavam muitos às Índias Ocidentais como escravos; as estimativas para 1670–1715 vão de cerca de 24,000 a mais de 50,000.</p>
      <p><b>Controle mais rígido, aplicado de forma desigual.</b> A Inglaterra tentou unir as colônias em um império hierárquico. Jaime II fundiu as colônias do norte no <b>Domínio da Nova Inglaterra</b> (${M.DOMINION.from}–${M.DOMINION.to}) sob ${M.DOMINION.governor}, abolindo suas assembleias. Quando a <b>Revolução Gloriosa</b> (${M.GLORIOUS}) derrubou Jaime, os bostonianos prenderam Andros; Nova York (a Rebelião de Leisler) e Maryland também se levantaram. Depois, o Parlamento criou o Conselho de Comércio (1696), mas nas décadas de <b>negligência salutar</b> sob o primeiro-ministro Robert Walpole (a partir de 1721) aplicou as leis comerciais com frouxidão, e as assembleias coloniais se acostumaram a cuidar de seus próprios assuntos.</p>`,
    cam: { target: at('trade', -38, 25), az: 0, el: 62, dist: 72 }, lit: 'mp', look: {}, scene: 'trade',
    fig: "O comércio atlântico",
  },
  {
    kicker: '2.5', title: "Interações entre indígenas americanos e europeus", sub: "acomodação e conflito",
    body: `
      <p class="lede">As nações nativas não eram espectadoras. Aliaram-se aos europeus, comerciaram com eles, lutaram contra eles e os jogaram uns contra os outros, e os europeus armaram seus aliados nativos contra nações rivais.</p>
      <p><b>Alianças.</b> Os franceses se aliaram aos huron (wendat) e às nações algonquinas do norte; os holandeses, e depois os ingleses, comerciaram com os <b>haudenosaunee</b> (Confederação Iroquesa), cujas <b>Guerras do Castor</b> contra rivais pelo comércio de peles abalaram os Grandes Lagos até 1701. Nova York e os haudenosaunee se uniram na <b>Corrente da Aliança</b> (1677); em 1701, os haudenosaunee fizeram a <b>Grande Paz de Montreal</b> com a Nova França e dezenas de nações, e mantiveram uma neutralidade que lhes permitia jogar os impérios uns contra os outros.</p>
      <p><b>Os ingleses e a terra.</b> As fazendas inglesas precisavam de terra, não de parceiros, então o conflito veio cedo. A confederação de Powhatan primeiro trocou comida com Jamestown; John Smith foi capturado por Opechancanough em 1607; a paz veio com o casamento de Pocahontas com John Rolfe em 1614. Em 1622, os guerreiros de Opechancanough mataram cerca de ${M.POWHATAN_1622} colonos; a Coroa assumiu a Virgínia, e uma guerra final em 1644–1646 quebrou a confederação. Na Nova Inglaterra, a <b>Guerra Pequot</b> (1636–1638) terminou com o massacre de Mystic. Missionários puritanos como John Eliot reuniram convertidos em “cidades de oração”. A <b>Guerra de Metacom</b> (Guerra do Rei Filipe, 1675–1676), liderada pelo sachem wampanoag Metacom contra a expansão inglesa, destruiu cerca de uma dúzia de cidades e foi, proporcionalmente à população, uma das guerras mais mortais da história americana; as nações nativas do sul da Nova Inglaterra perderam a independência, e muitos cativos foram vendidos como escravos.</p>
      <p>A <b>Rebelião de Bacon</b> (1676), na Virgínia, começou como uma guerra de colonos da fronteira contra os povos nativos, contra a política do governador William Berkeley; os homens de Nathaniel Bacon queimaram Jamestown. Guerras posteriores, a dos <b>tuscarora</b> (1711–1715) e a dos <b>yamasee</b> (1715–1717), atingiram as Carolinas. Na Pensilvânia, a <b>Walking Purchase</b> (${M.WALK.walk}) usou uma escritura antiga e um revezamento de corredores para tomar cerca de ${fmt(M.WALK.acres)} acres dos lenape.</p>
      <p><b>O Sudoeste espanhol.</b> Em ${M.PUEBLO.revolt}, os povos pueblo, liderados por ${M.PUEBLO.leader}, se levantaram contra o trabalho forçado e a repressão de sua religião, mataram cerca de ${M.PUEBLO.killed} espanhóis (${M.PUEBLO.friars} deles frades) e expulsaram os demais do Novo México. ${M.PUEBLO.reconquest} o retomou em ${M.PUEBLO.back}, mas a Espanha agora <b>se acomodou</b> à cultura pueblo: tolerou mais de sua religião, concedeu terras a cada pueblo e nomeou um defensor para suas causas.</p>
      <table class="data">
        ${head(['event', 'years', ''])}
        ${M.EVENTS.map(e => row([e[0], e[1], e[7]])).join('')}
      </table>`,
    cam: { target: at('meet', -87.6, 37.0), az: 0, el: 54, dist: 68 }, lit: 'wars', look: {}, scene: 'meet',
    fig: "Guerras e alianças, 1607–1754",
  },
  {
    kicker: '2.6', title: "A escravidão nas colônias britânicas", sub: "lei, trabalho e resistência",
    body: `
      <p class="lede">Todas as colônias britânicas participaram do tráfico atlântico de escravos, mas a escravidão tomou a forma da economia, dos números e da terra de cada região.</p>
      <p><b>Por que a escravidão cresceu.</b> A terra era abundante e a mão de obra escassa, e a Europa queria mais tabaco, arroz e açúcar. No Chesapeake, os servos fizeram a maior parte do trabalho até a década de 1670; depois vieram menos, com a melhora da economia inglesa, enquanto os ex-servos pressionavam por terra, como na Rebelião de Bacon. Os escravizados, presos para a vida toda e seus filhos também, foram a resposta dos fazendeiros; a Companhia Real Africana (fundada em ${M.ROYAL_AFRICAN.chartered}) e, depois de ${M.ROYAL_AFRICAN.monopolyEnds}, comerciantes independentes os forneceram.</p>
      <p><b>Para onde foram.</b> De cerca de ${fmt(M.TRADE_TOTAL.embarked)} africanos levados através do Atlântico de 1501 a 1866, cerca de ${fmt(M.TRADE_TOTAL.landed)} sobreviveram à <b>Passagem do Meio</b>, amontoados no porão por semanas; menos de ${Math.ceil(M.NA_SHARE * 100)} em 100 (cerca de ${fmt(M.TRADE_TOTAL.northAmerica)}) desembarcaram na América do Norte continental. No império britânico, a grande maioria foi para as Índias Ocidentais. As pequenas fazendas da Nova Inglaterra usavam poucos escravizados; todas as cidades portuárias tinham minorias significativas; o Chesapeake e a costa sul tinham muitos. Em 1750, as colônias continentais tinham cerca de ${fmt(M.BLACK_1750)} negros, aproximadamente um quinto de todos, a maioria escravizada; ao contrário das ilhas do açúcar, seu número crescia por aumento natural.</p>
      <p><b>A lei tornou a escravidão racial e hereditária.</b> À medida que a <b>escravidão de bens móveis</b> (pessoas possuídas como propriedade) se tornou o principal sistema de trabalho do Sul, as leis traçaram uma linha racial rígida, proibiram o casamento inter-racial e fizeram dos filhos de mães escravizadas escravos para a vida toda.</p>
      <table class="data">
        ${head(['year', 'where', ''])}
        ${M.LAWS.filter(l => l[3] !== 'revolt').map(l => row([l[0], l[1], l[2]])).join('')}
      </table>
      <p><b>Resistência.</b> Os escravizados resistiam abertamente e às escondidas: diminuíam o ritmo do trabalho, quebravam ferramentas, fugiam (a Flórida espanhola prometia liberdade e, em ${M.LAWS.find(l => l[1] === 'Florida')[0]}, fundou Fort Mose para os que chegavam) e se rebelavam. Na <b>Rebelião de Stono</b> (${M.STONO.date}), cerca de ${M.STONO.start} homens escravizados, liderados por ${M.STONO.leader}, marcharam para o sul a partir do ${M.STONO.river}, chegaram a cerca de ${M.STONO.peak} e mataram ${M.STONO.whites} colonos antes que a milícia os alcançasse; ${M.STONO.rebels} rebeldes morreram. A Carolina do Sul respondeu com a Lei dos Negros de 1740. Eles também mantiveram suas famílias, línguas, música, nomes e fé, como na cultura <b>gullah</b> das terras baixas e no <b>sistema de tarefas</b> das plantações de arroz, que lhes deixava algum tempo próprio.</p>
      <p>O gráfico mostra a parcela negra da população de cada região, segundo as estimativas do Censo; os quadrados, a cada 100 cativos desembarcados vivos nas Américas.</p>`,
    cam: { target: [ST.slave + 1.0, 0.2, 0], az: 0, el: 6, dist: 44 }, lit: 'chart', look: {}, scene: 'slave',
    fig: "A parcela negra da população das colônias",
  },
  {
    kicker: '2.7', title: "Sociedade e cultura coloniais", sub: "despertar, iluminismo, anglicização",
    body: `
      <p class="lede">Pessoas e ideias que cruzavam o Atlântico tornaram a sociedade colonial mais variada, mais inglesa e mais independente, tudo ao mesmo tempo.</p>
      <p><b>Pluralismo.</b> Alemães (muitos como <b>redencionistas</b>, que pagavam a passagem com serviço depois de chegar), presbiterianos escoceses-irlandeses de Ulster, huguenotes franceses, holandeses, suecos e judeus juntaram-se aos ingleses e aos africanos. A tolerância religiosa cresceu: o Ato de Tolerância de Maryland (${M.TOLERATION}), a liberdade de consciência de Rhode Island e a <b>Carta de Privilégios</b> da Pensilvânia (${M.CHARTER_PRIV}).</p>
      <p><b>O Primeiro Grande Despertar</b> (décadas de 1730–1740) foi uma onda de reavivamentos protestantes que enfatizava uma experiência pessoal e emocional de conversão. Jonathan Edwards liderou um reavivamento em Northampton, Massachusetts, em 1734–1735 e pregou “Pecadores nas Mãos de um Deus Irado” em 1741. George Whitefield, um pregador inglês, percorreu as colônias em 1739–1740 e pregou ao ar livre para multidões enormes: Benjamin Franklin calculou que mais de ${fmt(M.AWAKE.heard)} podiam ouvi-lo de uma vez na Filadélfia. As igrejas se dividiram entre os <b>New Lights</b> reavivalistas e os <b>Old Lights</b> tradicionais; surgiram novas denominações e faculdades (Princeton, 1746); gente comum, mulheres e africanos escravizados ganharam voz na religião, e a autoridade dos ministros estabelecidos se enfraqueceu.</p>
      <p><b>O Iluminismo</b> ensinava que a razão e a observação podiam explicar a natureza e melhorar a sociedade. Os <i>Principia</i> (1687), de Isaac Newton, descreviam um universo de leis naturais; os <i>Dois Tratados sobre o Governo</i> (1689), de John Locke, defendiam que as pessoas têm <b>direitos naturais</b> à vida, à liberdade e à propriedade e que o governo se apoia em seu consentimento. Franklin, impressor e cientista, o encarnava; alguns colonos instruídos se tornaram <b>deístas</b>, crendo em um criador que não intervém.</p>
      <p><b>Anglicização.</b> As colônias foram ficando mais parecidas com a Inglaterra: assembleias inspiradas no Parlamento, igrejas anglicanas, bens ingleses numa <b>revolução do consumo</b> e uma <b>cultura impressa transatlântica</b> de jornais (o Boston News-Letter, 1704), almanaques e panfletos. O comércio entre as colônias e os pregadores itinerantes do Despertar ligaram as colônias umas às outras.</p>
      <p><b>Desconfiança crescente.</b> Os líderes britânicos e os objetivos dos colonos divergiram quanto ao comércio, à defesa da fronteira, à terra e ao autogoverno. As assembleias disputaram com os governadores reais o poder sobre o orçamento. No <b>julgamento de Zenger</b> (${M.ZENGER.year}), um júri de Nova York absolveu um impressor de difamação depois que seu advogado, ${M.ZENGER.lawyer}, argumentou que imprimir a verdade não era crime; em ${M.KNOWLES}, Boston se amotinou contra o <b>recrutamento forçado</b> de marinheiros pela marinha. Os colonos se apoiaram em seu próprio autogoverno, nas ideias do Iluminismo, na independência religiosa e numa ideologia de oposição britânica que via os ministros do império como corruptos.</p>`,
    cam: { target: [ST.culture, 0.6, 0.4], az: 0, el: 28, dist: 36 }, lit: 'pulpit', look: {}, scene: 'culture',
    fig: "Reavivamento, imprensa e o Atlântico",
  },
  {
    kicker: '2.8', title: "Comparação no Período 2", sub: "o período em uma página",
    body: `
      <p class="lede">A prova do AP pede que você compare: como as sociedades coloniais se desenvolveram em diferentes regiões e impérios, e por quê. As evidências são as deste período, em uma só faixa.</p>
      <table class="data">
        ${head(['', "Nova Inglaterra", "Centro", "Chesapeake", "Baixo Sul e Índias Ocidentais"])}
        ${row(['economy', "mista: fazendas, pesca, navios, comércio", "trigo, farinha, comércio", 'tobacco', "arroz, anil; açúcar"])}
        ${row(['labor', 'families', "famílias, arrendatários, servos", "servos, depois escravizados", "maiorias escravizadas"])}
        ${row(['religion', "Puritana (Congregacional)", "muitas: quacre, reformada holandesa, luterana …", "Anglicana", "Anglicana"])}
        ${row(['government', "assembleias municipais", "proprietários e assembleias", "fazendeiros na assembleia", "fazendeiros na assembleia"])}
      </table>
      <p><b>Compare os impérios.</b> A Espanha subjugou e converteu; a França e os Países Baixos comerciaram e se aliaram, com poucos colonos; a Inglaterra povoou muito e deslocou. Todos competiram por comércio, terra e aliados nativos, e todos dependeram, em algum grau, de trabalho não livre.</p>
      <p><b>Mudança e continuidade.</b> A América britânica continental cresceu de ${fmt(M.POP[0][1])} pessoas em ${M.POP[0][0]} para ${pop(1750)} em 1750, por migração e por taxas de natalidade entre as mais altas do mundo ocidental. O trabalho passou da servidão para a escravidão; o governo colonial continuou autogovernado na prática, sob leis que prendiam o comércio à Grã-Bretanha. As guerras entre os impérios (a do Rei Guilherme, a da Rainha Ana e a do Rei George) chegaram à América, e o Tratado de Utrecht (${M.ACADIA_TO_BRITAIN}) deu à Grã-Bretanha a Nova Escócia.</p>
      <table class="data">
        ${head(["guerra imperial", 'years', "na Europa, e o resultado"])}
        ${M.WARS.map(([n, a, b, t]) => row([n, `${a}–${b}`, t])).join('')}
      </table>
      <p><b>Rumo ao Período 3.</b> Em ${M.ALBANY}, delegados coloniais se reuniram em Albany; o Plano de União de Albany, de Franklin, para a defesa comum e os assuntos indígenas, foi rejeitado por todas as assembleias coloniais. Naquela primavera, tropas francesas e virginianos sob George Washington se chocaram no vale do Ohio, e começou a Guerra Franco-Indígena.</p>`,
    cam: { target: [ST.line - 1.6, 0.6, 0], az: 0, el: 6, dist: 64 }, lit: 'timeline', look: {}, scene: 'line',
    fig: "O período em uma faixa",
  },
];

const yr = y => `${Math.round(y)}`;
export const PLATES = {
  na: { text: "A América do Norte em relevo de papel. Cada peça tem cerca de meio grau de largura; a peça se ergue e toma a cor de um império quando esse império se estabelece ou a controla.", facts: s => [['year', yr(M.coverYear(s.c))]] },
  brit: { text: "O povoamento inglês, avançando para o interior a partir dos primeiros núcleos na costa em direção aos Apalaches. Desde 1707, quando a Inglaterra e a Escócia se uniram, eram colônias britânicas.", facts: s => { const y = M.coverYear(s.c); return [['year', yr(y)], ["pessoas (estimativa do Censo)", fmt(M.popAt(y))], ["colônias fundadas", `${M.foundedBy(y)} of ${M.COLONIES.length}`]]; } },
  france: { text: "Nova França e Louisiana: fortes, postos de comércio e missões ao longo dos rios, poucas fazendas além do vale do São Lourenço. A Acádia tornou-se a Nova Escócia britânica em 1713; o oeste de Hispaniola tornou-se a Saint-Domingue francesa em 1697.", facts: s => [['year', yr(M.coverYear(s.c))], ["Europeus, c. " + M.RIVALS.newFranceYear, `about ${fmt(M.RIVALS.newFrance)}`], ["postos mostrados", `${M.FRANCE.filter(p => p[1] <= M.coverYear(s.c)).length}`]] },
  spain: { text: "A Nova Espanha controlava o México, a América Central e as grandes ilhas do Caribe, e levou missões e presídios para o norte, até a Flórida, o Novo México e o Texas. O Novo México foi perdido na Revolta Pueblo e retomado em 1692; a Jamaica foi perdida para a Inglaterra em 1655.", facts: s => [['year', yr(M.coverYear(s.c))], ["Revolta Pueblo", `${M.PUEBLO.revolt}–${M.PUEBLO.back}`]] },
  dutch: { text: "Nova Holanda: Fort Orange e Nova Amsterdã no Hudson e, a partir de 1655, a antiga Nova Suécia no Delaware. Os ingleses a tomaram em 1664 e a chamaram de Nova York.", facts: () => [["primeiro posto", `${M.NN.first}`], ["Companhia das Índias Ocidentais", `${M.NN.company}`], ["tomada pela Inglaterra", `${M.NN.lost}`], ["pessoas, 1664", `about ${fmt(M.RIVALS.newNetherland)}`]] },
  mission: { text: "Uma missão espanhola: uma igreja e seus frades, nativos convertidos postos para plantar e construir, e os soldados de um presídio para guardá-la. As missões espalhavam o cristianismo e o domínio espanhol juntos.", facts: () => [['labor', "encomienda, depois recrutamentos de repartimiento"], ['examples', "St. Augustine 1565, Santa Fé 1610, San Antonio 1718"]] },
  furpost: { text: "Um posto francês de comércio de peles. Caçadores nativos traziam peles de castor de canoa e levavam embora panelas, tecidos e armas. Comerciantes franceses casavam-se com famílias nativas; os jesuítas viviam entre os huron e outros.", facts: s => [["a canoa", M.frac(s.c / M.SETTLE.run) < 0.5 ? "trazendo peles" : "partindo com mercadorias de troca"], ["Europeus na Nova França, c. 1754", `about ${fmt(M.RIVALS.newFrance)}`]] },
  dutchpost: { text: "Fort Orange (Albany) e o comércio da Companhia das Índias Ocidentais. Os patroons receberam propriedades para povoar com arrendatários; poucos vieram.", facts: () => [["companhia fundada", `${M.NN.company}`], ['surrendered', `${M.NN.lost}`]] },
  engtown: { text: "Uma cidade agrícola inglesa: famílias, um templo, campos cercados. Os colonos ingleses vieram em grande número para cultivar a terra, por isso queriam terra nativa, não trabalho nem parceria nativos.", facts: () => [["América britânica continental, 1750", fmt(M.POP_1750)]] },
  native: { text: "Uma aldeia nativa fora das cercas inglesas. Os colonos ingleses viviam em sua maioria separados dos povos nativos, ao contrário dos franceses.", facts: () => [] },
  regionmap: { text: "O litoral atlântico, do Maine à Flórida. As peças elevadas são terras povoadas por volta de 1754, a leste da fronteira dos Apalaches.", facts: s => [['year', yr(M.regionYear(s.c))]] },
  colonies: { text: "As treze colônias, cada uma se erguendo no ano em que foi fundada. A maioria era proprietária ou corporativa no início e colônia real em 1754.", facts: s => { const y = M.regionYear(s.c), last = M.COLONIES.filter(c => c[2] <= y).pop(); return [['year', yr(y)], ['founded', `${M.foundedBy(y)} of ${M.COLONIES.length}`], ['latest', last ? `${last[1]} (${last[2]}): ${last[3]}` : '—']]; } },
  nf: { text: "A Nova França, ao longo do São Lourenço: Quebec e Montreal. A Nova Escócia (Acádia) se torna britânica em 1713.", facts: () => [["Quebec", '1608']] },
  sf: { text: "A Flórida espanhola. A Geórgia foi fundada em 1732, em parte como zona-tampão entre a Carolina do Sul e os espanhóis; a Espanha oferecia liberdade a quem escapava da escravidão ali.", facts: () => [["St. Augustine", '1565']] },
  ne: { text: R.ne.name + ': ' + R.ne.crops + '. Cod was salted and dried for export; New England ships carried the empire’s trade.', facts: () => [['labor', R.ne.labor], ['also', R.ne.ex]] },
  mid: { text: R.mid.name + ': ' + R.mid.crops + '. Gristmills ground the grain; flour went to the West Indies and Europe.', facts: () => [['labor', R.mid.labor], ['people', R.mid.ex]] },
  ches: { text: R.ches.name + ': ' + R.ches.crops + ", embalado em barris para a Inglaterra. O tabaco esgotava o solo, então os fazendeiros continuavam tomando terras novas.", facts: () => [['labor', R.ches.labor], ['assembly', R.ches.ex]] },
  south: { text: R.south.name + ': ' + R.south.crops + '. Rice grew in flooded fields, with skills enslaved West Africans brought; indigo was steeped and beaten in vats for dye.', facts: () => [['labor', R.south.labor], ['culture', R.south.ex]] },
  bwi: { text: R.bwi.name + ': ' + R.bwi.crops + ", esmagada entre rolos e fervida. As colônias mais ricas e mais mortais; para lá foi a maioria dos africanos escravizados do império britânico.", facts: () => [['labor', R.bwi.labor], ['colonies', R.bwi.ex]] },
  atl: { text: "O mundo atlântico: Europa, África Ocidental e Américas, unidas pelo mar.", facts: () => [] },
  empire: { text: "O império britânico no Atlântico: a Grã-Bretanha, as colônias continentais e as ilhas do açúcar. Sob o mercantilismo, seu comércio devia ficar dentro dele.", facts: () => [] },
  africa: { text: "A costa da África Ocidental e Centro-Ocidental, da Senegâmbia a Angola, onde comerciantes europeus compravam cativos de Estados e mercadores africanos.", facts: () => [["embarcados, 1501–1866", `about ${fmt(M.TRADE_TOTAL.embarked)}`]] },
  rival: { text: "A República Holandesa, a grande transportadora do comércio do século XVII. Os Atos de Navegação excluíram seus navios do comércio colonial da Inglaterra, e seguiram-se três guerras anglo-holandesas.", facts: () => [] },
  routes: { text: "As etapas do comércio, cada uma com sua carga. O “triângulo” é uma simplificação: muitos navios faziam rotas de ida e volta.", facts: s => M.LEGS.filter(L => L.key !== 'mp').map(L => [`${L.from} → ${L.to}`, L.cargo]) },
  mp: { text: "A Passagem do Meio: cativos acorrentados no porão por semanas ou meses. Muitos morreram de doença, maus-tratos e desespero.", facts: s => [["este navio", `${Math.round(M.tradeU(s.c, 1) * 100)}% do caminho`], ["transportados, 1501–1866", `about ${fmt(M.TRADE_TOTAL.embarked)}`], ["desembarcados vivos", `about ${fmt(M.TRADE_TOTAL.landed)}`]] },
  acts: { text: "Os Atos de Navegação fecharam o comércio direto das colônias com os holandeses e outros: as mercadorias enumeradas iam só para a Inglaterra, em navios ingleses ou coloniais.", facts: () => M.ACTS.slice(0, 5).map(([y, n]) => [y, n]) },
  meetmap: { text: "A América do Norte oriental e o Sudoeste, com algumas das nações nativas do período.", facts: s => [['year', yr(M.meetYear(s.c))]] },
  settled: { text: "Terra povoada por ingleses, holandeses e franceses (elevada), crescendo ao longo do período.", facts: s => [['year', yr(M.meetYear(s.c))]] },
  pueblo: { text: "O Novo México espanhol, esvaziado pela Revolta Pueblo de 1680 e reconquistado a partir de 1692.", facts: () => [['leader', M.PUEBLO.leader], ["Espanhóis mortos", `about ${M.PUEBLO.killed}`], ["sobreviventes fugiram", `about ${fmt(M.PUEBLO.fled)}`]] },
  moves: { text: "Dois movimentos que as guerras desencadearam. Depois da Revolta Pueblo, os sobreviventes espanhóis recuaram pelo Rio Grande até El Paso, e Diego de Vargas liderou o retorno ao norte em 1692–1693. Depois da Guerra Tuscarora, muitos tuscarora caminharam para o norte até os haudenosaunee, que os adotaram como a sexta nação.", facts: () => [["retirada para El Paso", `${M.RETREAT.go[0]}`], ['reconquest', `${M.RETREAT.back[0]}–${M.RETREAT.back[1]}`], ["os tuscaroras para o norte", `${M.TUSCARORA.go[0]}–${M.TUSCARORA.go[1]}`]] },
  wars: { text: "Guerras entre colonos e nações indígenas, iluminadas uma a uma: por terra, comércio, cativos e soberania.", facts: s => { const a = M.activeEvent(M.meetYear(s.c)); return [['year', yr(M.meetYear(s.c))], ['now', a ? `${a[0]} (${a[1]})` : '—'], ['', a ? a[7] : '']]; } },
  pacts: { text: "Alianças e tratados: a Covenant Chain, a Grande Paz de Montreal e a Walking Purchase, um tratado usado para expropriar.", facts: () => M.EVENTS.filter(e => e[6] === 'pact').map(e => [e[0], e[1]]) },
  chart: { text: "A parcela de negros na população, em porcentagem, em cada região do continente britânico, segundo as Estatísticas Históricas do Censo (Série Z). A parcela do Sul cresceu mais rápido depois de 1680.", facts: s => { const y = M.slaveYear(s.c); return [['year', yr(y)], ["Sul", `${M.share('south', y).toFixed(1)}%`], ["Centro", `${M.share('mid', y).toFixed(1)}%`], ["Nova Inglaterra", `${M.share('ne', y).toFixed(1)}%`]]; } },
  laws: { text: "Leis (tinta) e atos de resistência (vermelho), colocados por ano abaixo do gráfico.", facts: s => M.LAWS.filter(l => l[0] <= M.slaveYear(s.c) + 0.5).slice(-4).map(l => [`${l[0]} ${l[1]}`, l[2]]) },
  hundred: { text: "Cada quadrado representa um em cada cem africanos desembarcados vivos nas Américas, 1501–1866. Os vermelhos desembarcaram na América do Norte continental; quase todos os demais, no Caribe e no Brasil.", facts: () => [["América do Norte continental", `${(M.NA_SHARE * 100).toFixed(1)}%`], ["desembarcaram lá", `about ${fmt(M.TRADE_TOTAL.northAmerica)}`]] },
  pulpit: { text: "George Whitefield pregava ao ar livre, de um púlpito portátil, para multidões que nenhuma igreja comportaria, ou quando as igrejas o rejeitavam.", facts: s => [["ouvintes agora", fmt(M.crowdAt(s.c) / M.AWAKE.crowd * M.AWAKE.heard)], ["cada figura", `cerca de ${fmt(M.AWAKE.heard / M.AWAKE.crowd)} pessoas`]] },
  listeners: { text: "As multidões dos avivamentos misturavam agricultores, artesãos, servos, escravizados, mulheres e homens, e o Despertar os convidava a julgar seus pastores.", facts: s => [['figures', `${M.crowdAt(s.c)} of ${M.AWAKE.crowd}`]] },
  church: { text: "Uma igreja paroquial. Os pastores da Old Light desconfiavam da emoção dos avivamentos e dos pregadores itinerantes; os New Lights os chamavam de não convertidos.", facts: () => [] },
  press: { text: "Uma prensa manual: a barra gira o parafuso, a platina pressiona o papel sobre os tipos entintados. Os impressores coloniais produziam jornais, almanaques, sermões e leis.", facts: () => [["primeiro jornal duradouro", "Boston News-Letter, 1704"], ["Julgamento de Zenger", `${M.ZENGER.year}`]] },
  ideas: { text: "Os navios traziam livros, jornais e modas de Londres: Locke e Newton, o Spectator, sermões e as novidades. As colônias se tornaram mais inglesas à medida que enriqueciam.", facts: () => [] },
  timeline: { text: "O período em uma só faixa, em cinco linhas: povoamento, guerras com nações indígenas, guerras entre impérios, império e comércio, e cultura. A linha vermelha é o ano.", facts: s => { const y = M.lineYear(s.c); return [['year', yr(y)], ...M.SPANS.filter(([a, b]) => y >= a && y <= b + 3).map(([a, b, n]) => [n, a === b ? `${a}` : `${a}–${b}`])]; } },
  popchart: { text: "A população das colônias britânicas do continente, segundo as estimativas do Censo para cada década. Dobrou aproximadamente a cada 20 a 25 anos.", facts: s => { const y = M.lineYear(s.c); return [['year', yr(y)], ['people', y >= 1610 ? fmt(M.popAt(y)) : '—']]; } },
};
