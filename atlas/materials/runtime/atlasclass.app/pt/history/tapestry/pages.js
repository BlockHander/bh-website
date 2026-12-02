// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const ev = M.ev, n = x => x.toLocaleString('en-US');
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const yr = s => { const y = M.yearOf(s.c); return `${Math.round(y)}`; };
const latest = (r, y) => { const e = M.eventIn(r, y); return e ? `${e.c ? 'c. ' : ''}${e.y}: ${e.text}` : '—'; };

export const PAGES = [
  {
    kicker: "Unidade 1", title: "O mosaico global", sub: "c. 1200–1450",
    body: `
      <p class="lede">Em ${M.PERIOD.from}, nenhuma potência liderava o mundo. A China dos Song tinha a economia mais comercial; governantes muçulmanos dominavam uma faixa de terras da Espanha à Índia; reis cristãos governavam uma Europa dividida; na África e nas Américas, Estados cresciam com base no ouro, nos tributos e na agricultura. Nos dois séculos e meio seguintes, os mongóis conquistaram boa parte da Eurásia, o islamismo se espalhou com soldados, comerciantes e místicos, e novos Estados se formaram em todos os continentes habitados.</p>
      <p>A unidade tem três grandes ideias. Primeira, os <b>Estados</b> se formaram, cresceram e caíram, e seus governantes mantinham o poder com um conjunto comum de ferramentas: religião para legitimá-los, burocracias, exércitos, tributos e impostos. Segunda, os <b>sistemas de crenças</b>, budismo, confucionismo, hinduísmo, islamismo, cristianismo e judaísmo, moldaram a ordem das sociedades, e se espalharam e mudaram ao viajar. Terceira, as <b>economias</b> cresceram: uma agricultura mais produtiva alimentou mais gente, e o comércio, as cidades e os ofícios especializados cresceram com ela, embora a maioria das pessoas ainda trabalhasse a terra.</p>
      <p>Os Estados do período são mais bem aprendidos região por região e depois comparados: o que era novo, o que vinha de Estados anteriores e como os mesmos problemas foram resolvidos de maneiras diferentes.</p>
      <p>A figura é a Afro-Eurásia com o passar dos anos, colorida pela fé de seus governantes: ${red('red')} muçulmana, ${blue('blue')} budista, hindu ou confuciana, cinza cristã, cor de papel o resto (incluindo os mongóis antes de se tornarem muçulmanos). Veja o domínio muçulmano chegar ao norte da Índia, à Anatólia e aos Bálcãs, a conquista mongol abrir um buraco nele e fechá-lo de novo quando os khans se convertem, e os reis cristãos retomarem a maior parte da Espanha.</p>
      <table class="data">
        <tr><th>tópico</th><th></th></tr>
        <tr><td>1.1</td><td>Desenvolvimentos no Leste Asiático de c. 1200 a c. 1450</td></tr>
        <tr><td>1.2</td><td>Desenvolvimentos no Dar al-Islam</td></tr>
        <tr><td>1.3</td><td>Desenvolvimentos no Sul e no Sudeste Asiático</td></tr>
        <tr><td>1.4</td><td>A formação de Estados nas Américas</td></tr>
        <tr><td>1.5</td><td>A formação de Estados na África</td></tr>
        <tr><td>1.6</td><td>Desenvolvimentos na Europa</td></tr>
        <tr><td>1.7</td><td>Comparação no período de c. 1200 a c. 1450</td></tr>
      </table>
      <p>A Unidade 1 vale cerca de ${M.EXAM} do exame AP.</p>`,
    cam: { target: [ST.faith, 0, 0.6], az: 0, el: 64, dist: 94 }, lit: 'islam', look: {}, scene: 'faith',
    fig: "A Afro-Eurásia segundo a fé de seus governantes, 1200–1450",
  },
  {
    kicker: '1.1', title: "Desenvolvimentos no Leste Asiático de c. 1200 a c. 1450", sub: "A China dos Song, dos Yuan e dos Ming e seus vizinhos",
    body: `
      <p class="lede">Em 1200, a China estava dividida: os Song do Sul governavam o sul a partir de Hangzhou, e os Jin jurchens, o norte. Os Song justificavam e administravam seu Estado com ideias confucianas e uma burocracia escolhida por exame, e sua economia era a mais comercializada do mundo. Os mongóis conquistaram os dois, mas as tradições chinesas sobreviveram a eles e moldaram a Coreia, o Japão e o Vietnã.</p>
      <p><b>O Estado Song.</b> Os Song (960–1279) governavam por meio de uma <b>burocracia imperial</b> de letrados-funcionários escolhidos pelos <b>exames do serviço público</b>, que testavam o domínio dos clássicos confucianos. Centenas de milhares de homens faziam os exames nos anos 1200; só uma pequena fração passava. Depois que os Jin tomaram a capital, Kaifeng, em 1127, a corte se mudou para o sul, para Hangzhou (Lin’an), uma cidade de talvez um milhão de pessoas ou mais (as estimativas variam).</p>
      <p><b>Confucionismo e neoconfucionismo.</b> O ensinamento confuciano punha ordem nas relações: governante e súdito, pai e filho, marido e mulher, mais velho e mais novo. A <b>piedade filial</b>, o dever para com os pais e os antepassados, era sua raiz. O <b>neoconfucionismo</b>, como o ensinou Zhu Xi (1130–1200), uniu essa ética a ideias budistas e taoístas sobre o universo e o eu; seus comentários tornaram-se a leitura oficial dos clássicos para os exames que os Yuan restabeleceram em ${M.EXAMS.yuan}. Reforçou também o patriarcado: a vida das mulheres da elite ficou mais restrita, e o enfaixamento dos pés se espalhou entre as famílias ricas.</p>
      <p>O <b>budismo</b>, vindo da Índia, mudou ao se espalhar: escolas mahayana no Leste Asiático (Chan, chamada Zen no Japão; Terra Pura), theravada no Sri Lanka e no Sudeste Asiático continental, e o budismo tibetano, que a corte Yuan patrocinou. Na China, misturou-se a ideias confucianas e taoístas.</p>
      <p><b>Uma economia comercial.</b> O <b>arroz de Champa</b>, de maturação rápida e resistente à seca, vindo do Vietnã e distribuído por ordem imperial em ${M.CHAMPA}, permitiu duas colheitas por ano no sul, e a população cresceu. O <b>Grande Canal</b>, construído pela primeira vez por volta de 600, levava o arroz do sul para o norte; os Yuan o prolongaram até sua capital, Dadu (Pequim), em ${M.CANAL.cut[1]}. A produção de ferro chegou a talvez ${n(M.IRON.tons)} toneladas por ano em ${M.IRON.y} (estimativa de Robert Hartwell). As oficinas produziam <b>porcelana, seda e outros tecidos</b> para mercados no país e no exterior; o papel-moeda, a imprensa e a bússola se espalharam. Mesmo assim, a economia ainda se apoiava em camponeses livres e artesãos.</p>
      <p><b>Os mongóis.</b> Temüjin, proclamado <b>Gengis Khan</b> em ${ev("Gengis Khan")}, uniu os mongóis; seus exércitos destruíram a Xia Ocidental (${ev("Xia Ocidental")}) e os Jin (${ev("Queda dos Jin")}). Seu neto <b>Kublai</b> proclamou a <b>dinastia Yuan</b> em ${ev("Yuan")} e acabou com os Song em ${ev("queda dos Song")}: pela primeira vez, toda a China era governada por conquistadores estrangeiros. Os Yuan hierarquizaram seus súditos, com mongóis e centro-asiáticos acima dos chineses do norte e depois dos do sul, e suspenderam os exames até ${M.EXAMS.yuan}. Suas invasões do Japão (${ev("Japão, 1274")}, ${ev("Japão, 1281")}) e de Đại Việt fracassaram. Revoltas, enchentes e epidemias os derrubaram: Zhu Yuanzhang, um rebelde camponês, fundou os <b>Ming</b> em ${ev("Ming")} e restaurou o governo confuciano e os exames; seu filho, o imperador Yongle, transferiu a capital para Pequim (${ev("Pequim")}) e enviou as frotas de Zheng He pelo oceano Índico (1405–1433).</p>
      <table class="data">
        <tr><th>dinastia</th><th>governantes</th><th>datas</th><th>capital</th></tr>
        ${M.DYN.map(d => `<tr><td>${d.name}</td><td>${d.who}</td><td>${d.a}–${d.b}</td><td>${d.cap}</td></tr>`).join('')}
      </table>
      <p><b>Os vizinhos da China</b> tomaram de sua cultura o que quiseram. Coreia, Vietnã e Japão adotaram os caracteres chineses, as ideias confucianas e o budismo; Coreia e Vietnã tinham exames próprios. A Coreia de Goryeo entalhou todo o cânone budista em ${n(M.TRIPITAKA.blocks)} blocos de madeira (${M.TRIPITAKA.from}–${M.TRIPITAKA.to}), a Tripitaka Koreana; a dinastia Joseon (${ev("Joseon")}) fez do neoconfucionismo seu credo, e os estudiosos do rei Sejong criaram um alfabeto coreano, o hangul, em ${ev("Hangul")}. O Japão era governado de fato por <b>xoguns</b> militares e seus samurais, e adotou o Zen. Đại Việt repeliu os mongóis (Bạch Đằng, ${ev("Bạch Đằng")}) e, em 1428, uma ocupação Ming.</p>
      <table class="data">
        <tr><th></th><th>c. 1200</th><th>até 1450</th></tr>
        ${M.NEIGHBORS.map(r => `<tr><td>${r.place}</td><td>${r.a} (${r.da})</td><td>${r.b} (${r.db})</td></tr>`).join('')}
      </table>
      <p>A figura vai de ${M.PERIOD.from} a ${M.PERIOD.to}: ${red('red')} as dinastias chinesas (Song do Sul, depois Ming), ${blue('blue')} os mongóis, cinza os Jin e a Xia Ocidental. A linha preta é o Grande Canal, aberto para o norte até Dadu à medida que os Yuan o escavam.</p>`,
    cam: { target: [ST.china, 0, 0.6], az: 0, el: 60, dist: 76 }, lit: 'chinese', look: {}, scene: 'china',
    fig: "A China e seus vizinhos, 1200–1450",
  },
  {
    kicker: '1.2', title: "Desenvolvimentos no Dar al-Islam", sub: "novos Estados muçulmanos, os mongóis e o saber",
    body: `
      <p class="lede">Dar al-Islam, “a casa do Islã”, eram as terras sob domínio muçulmano. Por volta de 1200, os califas abássidas de Bagdá já haviam perdido o poder real para novos Estados, a maioria liderados por povos turcos; em ${ev("Bagdá")}, os mongóis puseram fim ao próprio califado. Ainda assim, o domínio muçulmano continuou a se expandir, e os estudiosos muçulmanos continuaram seu trabalho.</p>
      <p><b>Estados turcos.</b> Os turcos <b>seljúcidas</b>, nômades da Ásia Central convertidos ao Islã, tomaram Bagdá em 1055 e governaram como sultões em nome do califa, com funcionários persas administrando o governo; um ramo, os seljúcidas de Rum, dominou a Anatólia. No Egito, a dinastia aiúbida de Saladino combateu os cruzados até que, em ${ev("Mamelucos")}, seus <b>mamelucos</b>, soldados escravizados em sua maioria de origem turca, tomaram o poder. Os mamelucos detiveram os mongóis em Ain Jalut (${ev("Ain Jalut")}), tomaram Acre dos últimos cruzados (${ev("Acre")}) e mantiveram uma linhagem de califas abássidas no Cairo para lhes dar legitimidade. Na Índia, generais turcos fundaram o <b>Sultanato de Délhi</b> (${ev("Sultanato de Délhi")}).</p>
      <p><b>Os mongóis, conquistadores convertidos.</b> Os mongóis invadiram a Ásia Central a partir de 1219 e, pouco depois, o Irã. Em ${ev("Bagdá")}, Hulagu, neto de Gengis Khan, saqueou Bagdá e mandou matar o último califa abássida. Mas os conquistadores acabaram eles próprios convertidos: o ilcã Ghazan tornou-se muçulmano em ${ev("Ghazan")}, e Özbeg, cã da Horda Dourada a partir de ${ev("Özbeg")}, fez do Islã a fé dela. Tamerlão, um muçulmano turco-mongol, construiu um império de curta duração a partir de Samarcanda depois de ${ev("Tamerlão")}. Na Anatólia, um pequeno Estado de fronteira fundado por <b>Osman</b> por volta de 1299 cresceu até se tornar o <b>Império Otomano</b>: ele atravessou para a Europa em Galípoli, em ${ev("Galípoli")}, e tomaria Constantinopla em 1453.</p>
      <table class="data">
        <tr><th>Estado</th><th>datas</th><th>onde</th><th></th></tr>
        ${M.STATES_DI.map(s => `<tr><td>${s.name}</td><td>${s.a}–${s.b}</td><td>${s.where}</td><td>${s.note}</td></tr>`).join('')}
      </table>
      <p><b>Como o Islã se espalhou.</b> A <b>expansão militar</b> levou o domínio muçulmano ao norte da Índia e aos Bálcãs. Os <b>mercadores</b> levaram a fé pelas rotas comerciais do oceano Índico e através do Saara, até a costa suaíli, a África Ocidental e o Sudeste Asiático. Os <b>sufis</b>, místicos que buscavam uma proximidade pessoal com Deus, conquistaram convertidos pela pregação, pela poesia e pelo exemplo, e muitas vezes misturaram o Islã às práticas locais. Os governantes muçulmanos em geral toleravam judeus e cristãos como <b>dhimmi</b>, povos protegidos que pagavam um imposto, a jizya. Na Península Ibérica, a fronteira avançava no sentido contrário: reinos cristãos tomaram Córdoba (${ev("Córdoba")}) e Sevilha (${ev("Sevilha")}), restando apenas Granada.</p>
      <p><b>O saber.</b> Os governantes muçulmanos financiaram bibliotecas, escolas (madraças), hospitais e observatórios. Na Casa da Sabedoria de Bagdá, e em Córdoba e Toledo, obras gregas de filosofia, medicina e ciência foram traduzidas para o árabe, preservadas e comentadas; da Espanha, muitas passaram ao latim e às universidades da Europa. Os matemáticos desenvolveram os numerais indianos e a álgebra; <b>Nasir al-Din al-Tusi</b> avançou a trigonometria e a astronomia no observatório que Hulagu construiu para ele em Maragha (1259).</p>
      <table class="data">
        <tr><th>estudioso</th><th>viveu</th><th>conhecido por</th></tr>
        ${M.SCHOLARS.map(s => `<tr><td>${s.name}</td><td>${s.life}</td><td>${s.what}</td></tr>`).join('')}
      </table>
      <p>A figura vai de ${M.PERIOD.from} a ${M.PERIOD.to}: ${red('red')} governantes muçulmanos, ${blue('blue')} os mongóis até se converterem, em cinza os Estados cristãos. O exército de Hulagu marcha sobre Bagdá em 1256–1258.</p>`,
    cam: { target: [ST.islam, 0, 0.4], az: 0, el: 62, dist: 94 }, lit: 'muslim', look: {}, scene: 'islam',
    fig: "Dar al-Islam, 1200–1450",
  },
  {
    kicker: '1.3', title: "Desenvolvimentos no Sul e no Sudeste Asiático", sub: "Hinduísmo, budismo, Islã e novos Estados",
    body: `
      <p class="lede">No Sul e no Sudeste Asiático, três religiões, o hinduísmo, o budismo e o Islã, moldaram a vida das pessoas e a forma de governar dos reis. Sultões muçulmanos conquistaram o norte da Índia; reinos hindus e budistas ascenderam e caíram no sul e na parte continental e nas ilhas do Sudeste Asiático.</p>
      <p><b>Crenças.</b> O hinduísmo, religião da maioria dos sul-asiáticos, organizava a sociedade em castas, cada uma com seu dharma, o dever de sua posição, e era vivido por meio de templos, rituais e devoção. O <b>movimento bhakti</b>, que começou no sul da Índia séculos antes e se espalhou para o norte, ensinava uma intensa devoção pessoal a um único deus, Shiva, Vishnu ou Krishna, aberta a todos, fosse qual fosse a casta ou o sexo. O budismo, nascido na Índia, já estava em declínio ali, mas florescia em outras regiões: o Theravada no Sri Lanka, em Mianmar, no Sião e no Camboja, e o Mahayana na Ásia Oriental. O Islã chegou com conquistadores, mercadores e <b>sufis</b>; santos sufis como Nizamuddin Auliya (1238–1325), em Délhi, atraíam tanto hindus quanto muçulmanos, e o bhakti e o sufismo influenciaram-se mutuamente.</p>
      <p>O <b>Sultanato de Délhi</b> (${ev("Sultanato de Délhi")}–1526) foi fundado por generais muçulmanos turcos e governava uma população majoritariamente hindu. Seus sultões pagavam os oficiais com a renda da terra (iqta), cobravam a jizya dos não muçulmanos e rechaçaram invasões mongóis no fim dos anos 1200 e no início dos anos 1300. Alauddin Khalji (r. 1296–1316) e Muhammad bin Tughluq (r. 1325–1351) estenderam seu poder ao sul, até Madurai, mas não conseguiram manter o sul: revoltas deram origem ao império hindu de <b>Vijayanagara</b> (${ev("Vijayanagara")}), fundado pelos irmãos Harihara e Bukka, e ao Sultanato Bahmani, muçulmano, no Decão (${ev("Bahmani")}). Os reinos <b>rajaputes</b> do Rajastão, clãs guerreiros hindus, resistiram em seus fortes. Em ${ev("Tamerlão em Délhi")}, Tamerlão saqueou Délhi.</p>
      <p><b>Sudeste Asiático.</b> Os Estados enriqueciam com o arroz e com o comércio marítimo entre a Índia e a China. <b>Srivijaya</b>, um reino budista em Sumatra, controlava o estreito de Malaca e taxava os navios que passavam, até declinar nos anos 1200. Em Java, <b>Majapahit</b> (${ev("Majapahit")}), hindu-budista, exigia tributo de grande parte do arquipélago sob seu ministro Gajah Mada. O <b>Império Khmer</b> governava a parte continental a partir de <b>Angkor</b>, cujos arrozais eram irrigados por grandes reservatórios; seus reis, deuses-reis ao modo hindu, construíram <b>Angkor Wat</b> para ${M.ANGKOR.god} (${M.ANGKOR.built}), o maior monumento religioso do mundo (seu terreno com cerca de ${M.ANGKOR.ha} hectares), e Jayavarman VII (r. ${M.ANGKOR.jvii}) fez do budismo Mahayana a religião da corte; o Theravada mais tarde tomou seu lugar. O reino tailandês de Ayutthaya saqueou Angkor em ${M.ANGKOR.sacked}. O Islã chegou pelo comércio: Samudera Pasai, no norte de Sumatra, tinha um governante muçulmano nos anos 1290, e o governante de Malaca tornou-se muçulmano no início dos anos 1400.</p>
      <table class="data">
        <tr><th>Estado</th><th>religião de seus governantes</th><th>datas</th><th>como mantinha o poder</th></tr>
        ${M.STATES_SA.map(s => `<tr><td>${s.name}</td><td>${s.faith}</td><td>${s.dates}</td><td>${s.how}</td></tr>`).join('')}
      </table>
      <p>A figura vai de ${M.PERIOD.from} a ${M.PERIOD.to}: ${red('red')} governantes muçulmanos, ${blue('blue')} reinos hindus e budistas. O domínio de Délhi se expande para o leste e o sul, depois se desfaz no sul; um navio mercante leva o Islã através da baía de Bengala até Sumatra e Malaca. Angkor Wat se destaca no mar, com uma linha até o seu lugar.</p>`,
    cam: { target: [ST.south, 0, 0.4], az: 0, el: 60, dist: 72 }, lit: 'kingdoms', look: {}, scene: 'south',
    fig: "Sul e Sudeste Asiático, 1200–1450",
  },
  {
    kicker: '1.4', title: "A formação de Estados nas Américas", sub: "os maias, os mexicas e os incas",
    body: `
      <p class="lede">Nas Américas, os Estados cresceram e se centralizaram, sobretudo na Mesoamérica e nos Andes, onde os mexicas e os incas construíram os maiores impérios que o hemisfério já tinha visto.</p>
      <p><b>Os maias.</b> No Yucatán, os maias viviam em <b>cidades-Estado</b> rivais, cada uma governada por seu próprio rei e sua nobreza; Mayapán liderou uma liga delas a partir de cerca de 1220, até ser destruída por volta de 1441.</p>
      <p><b>Os mexicas (astecas)</b> chegaram ao Vale do México como forasteiros e fundaram <b>Tenochtitlán</b> numa ilha do lago Texcoco, segundo a tradição em ${M.MEXICA.founded}, alimentando-a com <b>chinampas</b>, campos construídos sobre o leito do lago. Em ${M.MEXICA.alliance}, Tenochtitlán uniu-se a Texcoco e Tlacopan na <b>Tríplice Aliança</b>, que conquistou a maior parte do centro e do sul do México. Ela não governava diretamente suas conquistas: deixava os governantes locais no lugar e cobrava <b>tributo</b> (milho, tecido de algodão, cacau, plumas, ouro e cativos) das ${M.MEXICA.provinces} províncias listadas no Códice Mendoza. Sua religião exigia <b>sacrifícios humanos</b> ao deus do sol e da guerra, Huitzilopochtli, no Templo Mayor, e as guerras, inclusive as “guerras floridas” rituais contra Tlaxcala, forneciam os cativos. Em 1519, Tenochtitlán abrigava talvez ${M.MEXICA.city} pessoas (as estimativas variam).</p>
      <p><b>Os incas</b> de Cusco começaram suas conquistas sob Pachacuti (r. ${M.INCA_FACTS.pachacuti}, datas tradicionais). Sob seu filho Topa Inca e seu neto Huayna Capac, o império, Tawantinsuyu, “as quatro partes juntas”, estendeu-se por mais de 4,000 km, do Equador ao centro do Chile. Diferentemente dos mexicas, os incas governavam diretamente: transferiam comunidades inteiras, difundiam sua língua, o quéchua, e governavam por meio de funcionários que mantinham registros em <b>quipus</b>, cordas com nós. Em vez de tributo em bens, exigiam a <b>mit’a</b>, um imposto em trabalho: as comunidades enviavam trabalhadores por turnos para construir estradas, terraços e fortes, cultivar as terras do Estado e servir no exército. Cerca de ${n(M.INCA_FACTS.roads)} km de <b>estradas</b>, com corredores de revezamento e postos de parada, e depósitos de alimentos mantinham o império coeso. O governante afirmava descender do deus do sol, Inti.</p>
      <table class="data">
        <tr><th></th><th>Mexicas</th><th>Incas</th></tr>
        <tr><td>capital</td><td>Tenochtitlán (${M.MEXICA.founded})</td><td>Cusco</td></tr>
        <tr><td>expansão</td><td>Tríplice Aliança, a partir de ${M.MEXICA.alliance}</td><td>a partir de Pachacuti, ${M.INCA_FACTS.pachacuti.slice(0, 4)}</td></tr>
        <tr><td>governo</td><td>indireto: governantes locais mantidos, tributo pago</td><td>direto: funcionários, reassentamento, quéchua</td></tr>
        <tr><td>o que os súditos deviam</td><td>tributo em bens e cativos</td><td>trabalho (a mit’a)</td></tr>
        <tr><td>o que mantinha o império coeso</td><td>medo do exército; comércio e mercados</td><td>estradas, depósitos, registros em quipu</td></tr>
        <tr><td>religião e poder</td><td>sacrifício a Huitzilopochtli</td><td>o governante, filho do sol (Inti)</td></tr>
      </table>
      <p><b>Ao norte do México</b>, os grandes centros dos séculos anteriores declinaram. <b>Cahokia</b>, a cidade mississipiana de montes de terra perto do Mississippi, foi em grande parte abandonada por volta de 1350; os ancestrais dos povos pueblo deixaram as moradias nas falésias de <b>Mesa Verde</b> por volta de 1300, durante uma longa seca, e formaram novas comunidades ao sul e a leste.</p>
      <p>A figura vai além de ${M.PERIOD.to} até ${M.AM.to} para mostrar quanto os dois impérios cresceram: ${red('red')} os mexicas e a Tríplice Aliança, ${blue('blue')} os incas, em cinza os outros Estados. As estradas incas se estendem com as conquistas; Tenochtitlán e os terraços andinos se destacam no mar.</p>`,
    cam: { target: [ST.am, 0, 0.4], az: 0, el: 60, dist: 56 }, lit: 'inca', look: {}, scene: 'am',
    fig: "As Américas, 1200–1525",
  },
  {
    kicker: '1.5', title: "A formação de Estados na África", sub: "Mali, os hauçás, Grande Zimbábue, Etiópia, a costa suaíli",
    body: `
      <p class="lede">Os Estados africanos tinham muitas formas: impérios e reinos, cidades-Estado muradas e sociedades organizadas por parentesco, sem reis. O comércio, sobretudo o do ouro, enriqueceu vários deles, e o Islã e o cristianismo moldaram a maneira como alguns de seus governantes mantinham o poder.</p>
      <p><b>Mali</b>, no Sael da África Ocidental, foi fundado por volta de ${M.MALI.founded} por Sundiata (Sunjata) Keita, que derrotou o rei de Sosso; sua história ainda é contada pelos griôs, os historiadores orais. O Mali controlava as minas de ouro do alto Níger e do Senegal e o comércio através do Saara, e seus governantes eram muçulmanos. <b>Mansa Musa</b> (r. ${M.MALI.musa}) fez a peregrinação a Meca em ${M.MALI.hajj}–1325 com tanto ouro que, segundo o funcionário cairota al-Umari, o ouro perdeu valor no Cairo por anos. Ele trouxe de volta estudiosos e um arquiteto, e as mesquitas e escolas de <b>Tombuctu</b> fizeram dela um centro do saber islâmico. Ibn Battuta visitou o Mali em ${M.MALI.battuta}–1353.</p>
      <p><b>Os reinos hauçás</b> do que hoje é o norte da Nigéria, Kano, Katsina, Zaria e outros, eram cidades-Estado muradas, cada uma com seu governante, ligadas pelo comércio, mas nunca unidas num só império. Seus governantes adotaram o Islã nos anos 1300, o de Kano sob Yaji (r. 1349–1385 segundo a Crônica de Kano), por meio de mercadores vindos do Mali.</p>
      <p><b>As cidades-Estado suaílis</b> da costa da África Oriental, Quíloa, Mombaça, Melinde, Mogadíscio e outras, trocavam ouro, marfim e escravizados do interior por tecidos, contas e porcelana vindos de todo o oceano Índico. Seu povo falava suaíli, uma língua bantu com muitas palavras árabes, e seus governantes e mercadores eram muçulmanos.</p>
      <p><b>O Grande Zimbábue</b>, no interior, foi a capital de um Estado xona de ${M.ZIMBABWE.from} a ${M.ZIMBABWE.to}. A riqueza de seus governantes vinha do gado e do ouro e do marfim enviados à costa, em Sofala e Quíloa; porcelana chinesa e cerâmica persa foram desenterradas ali. Seu Grande Recinto é uma muralha de blocos de granito encaixados, sem argamassa, com cerca de ${M.ZIMBABWE.wall} m de circunferência e até ${M.ZIMBABWE.height} m de altura, com uma torre cônica de cerca de ${M.ZIMBABWE.tower} m de altura no interior. Talvez ${M.ZIMBABWE.people} pessoas tenham vivido ali em seu auge (as estimativas variam).</p>
      <p><b>Os governantes da Etiópia</b> eram cristãos desde os anos 300, no reino de Axum. O rei Lalibela, da dinastia Zagué (r. ${M.LALIBELA.reign}), mandou escavar ${M.LALIBELA.churches} igrejas na rocha maciça de sua capital. Em ${M.LALIBELA.solomonic}, Yekuno Amlak fundou a <b>dinastia salomônica</b>, que se dizia descendente do rei Salomão e da rainha de Sabá, alegação que legitimou seu governo até 1974; Amda Seyon (r. 1314–1344) expandiu o reino contra os sultanatos muçulmanos vizinhos. A Igreja copta do Egito nomeava o bispo da Etiópia.</p>
      <p>Em outras regiões, o reino do <b>Congo</b> se formou perto da foz do rio Congo no fim dos anos 1300, e nas florestas da África Ocidental a cidade iorubá de Ifé e o reino do Benin eram conhecidos por esculturas fundidas em ligas de cobre.</p>
      <table class="data">
        <tr><th>Estado</th><th>onde</th><th>datas</th><th>religião dos governantes</th><th>riqueza vinda de</th></tr>
        <tr><td>Mali</td><td>Sael da África Ocidental</td><td>c. ${M.MALI.founded}–c. 1600</td><td>Islã</td><td>ouro, comércio saariano</td></tr>
        <tr><td>Reinos hauçás</td><td>norte da Nigéria</td><td>c. anos 1000–1800</td><td>local, depois Islã (anos 1300)</td><td>artesanato, comércio, agricultura</td></tr>
        <tr><td>Cidades-Estado suaílis</td><td>costa da África Oriental</td><td>c. anos 1000–1500</td><td>Islã</td><td>comércio no oceano Índico</td></tr>
        <tr><td>Grande Zimbábue</td><td>sudeste da África</td><td>${M.ZIMBABWE.from}–${M.ZIMBABWE.to}</td><td>local</td><td>gado, ouro e marfim para a costa</td></tr>
        <tr><td>Etiópia</td><td>o Chifre da África</td><td>salomônica, ${M.LALIBELA.solomonic}–1974</td><td>cristianismo</td><td>agricultura, comércio no mar Vermelho</td></tr>
      </table>
      <p>A figura vai de ${M.PERIOD.from} a ${M.PERIOD.to}: ${red('red')} Estados cujos governantes eram muçulmanos, ${blue('blue')} Estados de religiões locais, em cinza a Etiópia cristã e a Núbia. O Mali cresce a partir de Niani; as cidades hauçás se tornam muçulmanas; a caravana de Mansa Musa atravessa rumo a Meca a partir de ${M.MALI.hajj}; o Grande Zimbábue declina por volta de ${M.ZIMBABWE.to.slice(3)}, enquanto Mutapa se ergue ao norte.</p>`,
    cam: { target: [ST.af, 0, 0.4], az: 0, el: 60, dist: 62 }, lit: 'muslimafrica', look: {}, scene: 'af',
    fig: "África, 1200–1450",
  },
  {
    kicker: '1.6', title: "Desenvolvimentos na Europa", sub: "feudalismo, o senhorio e a Igreja",
    body: `
      <p class="lede">A Europa entre 1200 e 1450 era politicamente fragmentada: os reis dividiam o poder com a nobreza, a Igreja e as cidades. A maioria das pessoas era camponesa, muitas delas servos, que trabalhavam a terra de um senhorio, e a Igreja Católica dava sentido a toda a ordem e legitimidade a seus governantes.</p>
      <p>O <b>feudalismo</b> ligava os poderosos entre si: um rei concedia terras, um <b>feudo</b>, a um senhor em troca de lealdade e serviço militar, e os grandes senhores faziam o mesmo com senhores menores e cavaleiros. As monarquias eram <b>descentralizadas</b>: os reis dependiam de seus vassalos. Na Inglaterra, os barões forçaram o rei João a aceitar a <b>Magna Carta</b> (${ev("Magna Carta")}), que colocava o rei sob a lei, e o Parlamento cresceu; os reis da França foram reunindo aos poucos suas terras; o Sacro Império Romano-Germânico continuou uma colcha de retalhos de centenas de príncipes, bispos e cidades sob um imperador eleito. Inglaterra e França travaram a Guerra dos Cem Anos (${ev("Guerra dos Cem Anos")}–1453).</p>
      <table class="data">
        <tr><th>posição</th><th>devia</th><th>recebia</th></tr>
        ${M.FEUDAL.slice().reverse().map(r => `<tr><td>${r.name}</td><td>${r.owes}</td><td>${r.gets}</td></tr>`).join('')}
      </table>
      <p>O <b>senhorio</b> era a base econômica: a propriedade de um senhor, com sua aldeia, campos, moinho e igreja. A Europa era esmagadoramente <b>agrícola</b>, trabalhada por mão de obra livre e coagida. Os <b>servos</b> não eram escravos: não podiam ser vendidos separados da terra e cultivavam faixas próprias; mas estavam presos ao senhorio, deviam trabalho nos campos do próprio senhor (a reserva senhorial), rendas e taxas, e pagavam à Igreja o dízimo, a décima parte de sua produção. O arado pesado e o <b>sistema de três campos</b>, que deixava em pousio um terço das terras aráveis a cada ano em vez de metade, aumentaram as colheitas; a população da Europa cresceu até o início dos anos 1300.</p>
      <table class="data">
        <tr><th>ano</th>${M.FIELDS.map(f => `<th>${f}</th>`).join('')}</tr>
        ${[0, 1, 2].map(k => `<tr><td>${k + 1}</td>${M.FIELDS.map((_, i) => `<td>${M.ROLES[M.roleOf(i, k)].key}</td>`).join('')}</tr>`).join('')}
      </table>
      <p>A <b>Igreja Católica</b>, chefiada pelo papa em Roma, era a maior proprietária de terras da Europa Ocidental. Ela coroava e ungia reis, mantinha escolas e as novas universidades e podia excomungar governantes. Tomás de Aquino (c. 1225–1274) uniu a filosofia de Aristóteles, recuperada em parte por traduções do árabe, à teologia cristã. A Igreja Ortodoxa de Bizâncio e da Rússia havia se separado de Roma em 1054; o saque de Constantinopla pela Quarta Cruzada (${ev("Quarta Cruzada")}) aprofundou a ruptura. Comunidades <b>judaicas</b> viviam em muitas cidades, sujeitas a restrições e muitas vezes perseguidas: a Inglaterra expulsou seus judeus em ${ev("Expulsão")}, a França em 1306 e de novo em 1394. Na Península Ibérica, o al-Andalus muçulmano encolheu até restar Granada.</p>
      <p><b>Crise.</b> A <b>Peste Negra</b> (${M.PLAGUE.from}–${M.PLAGUE.to}) matou talvez ${M.PLAGUE.share} dos habitantes da Europa (as estimativas variam). Com menos trabalhadores, os sobreviventes puderam exigir salários mais altos e condições mais livres; seguiram-se revoltas como a Revolta dos Camponeses da Inglaterra (${ev("Revolta dos Camponeses")}), e a servidão declinou na Europa Ocidental.</p>
      <p>A figura é um senhorio ao longo de três anos: ${red('red')} os servos, ${blue('blue')} o senhor, em cinza a Igreja. Cada campo avança uma etapa por ano, do cereal de inverno às culturas de primavera e ao pousio, enquanto as ovelhas seguem o pousio e a junta de arado trabalha os campos; na frente, a escada feudal.</p>`,
    cam: { target: [ST.manor, 0.2, 0.6], az: 0, el: 40, dist: 31 }, lit: 'fields', look: {}, scene: 'manor',
    fig: "Um senhorio e seus três campos",
  },
  {
    kicker: '1.7', title: "Comparação no período de c. 1200 a c. 1450", sub: "como os Estados se formaram e mantiveram o poder",
    body: `
      <p class="lede">Os Estados, em toda parte, enfrentavam os mesmos problemas, manter a terra, arrecadar receita, conservar a lealdade do povo, e os resolviam com um pequeno conjunto de instrumentos. Comparar significa apontar semelhanças e diferenças e explicar por que surgiram.</p>
      <table class="data">
        <tr><th>instrumento</th><th>exemplos</th></tr>
        <tr><td>a religião legitima o governante</td><td>os imperadores chineses e o Mandato do Céu; os sultões como protetores do Islã (os califas dos mamelucos no Cairo); a ascendência salomônica da Etiópia; o governante inca como filho do sol; os deuses-reis khmers; os reis europeus ungidos pela Igreja; o sacrifício mexica</td></tr>
        <tr><td>burocracia e registros</td><td>funcionários song e ming escolhidos por exame; funcionários incas e quipus; os detentores de iqta do Sultanato de Délhi</td></tr>
        <tr><td>tributos e impostos</td><td>o tributo mexica de ${M.MEXICA.provinces} províncias; a jizya nos Estados muçulmanos; o dízimo na Europa</td></tr>
        <tr><td>trabalho</td><td>a mit’a inca; a servidão nos senhorios europeus; camponeses livres na China Song</td></tr>
        <tr><td>poder militar</td><td>a cavalaria mongol; os soldados escravizados mamelucos; os cavaleiros turcos de Délhi; os cavaleiros europeus e os samurais japoneses</td></tr>
        <tr><td>comércio</td><td>os pedágios de Srivijaya nos estreitos; o ouro do Mali; as cidades suaílis; o Grande Zimbábue</td></tr>
      </table>
      <p><b>Semelhanças.</b> Quase todo Estado ligava seu governante ao sagrado e tirava sua riqueza dos agricultores, por impostos, tributo, trabalho ou renda. A maioria se apoiou no que existia antes: os Ming restauraram os exames ao estilo Song; os incas adaptaram sistemas andinos mais antigos de trabalho e de estradas; os sultões turcos mantiveram administradores persas e o nome do califa.</p>
      <p><b>Diferenças.</b> Alguns Estados eram <b>centralizados</b> (a China Song e Ming, os incas), governando diretamente por meio de funcionários; outros eram <b>descentralizados</b> (a Europa e o Japão feudais, as cidades-Estado hauçás e maias), onde o poder estava com senhores locais ou cidades. Os impérios governavam os povos conquistados de forma <b>indireta</b> (os mexicas cobravam tributo e deixavam os governantes locais) ou <b>direta</b> (os incas transferiam povos e impunham funcionários). Os <b>conquistadores se adaptavam</b> aos conquistados: os Yuan usaram formas chinesas de governo, e os ilcãs e a Horda Dourada tornaram-se muçulmanos.</p>
      <p>A <b>Europa e o Japão feudais</b> formam um par clássico: ambos tinham elites militares (cavaleiros, samurais) ligadas por códigos de honra e pagas com terras, e ambos tinham governantes centrais fracos. Mas o imperador japonês reinava enquanto o xogum governava, e o Japão não tinha uma Igreja ao lado de seus governantes.</p>
      <p>A figura é o período numa só faixa: os Estados de cada região, ${red('red')} onde os governantes eram muçulmanos, ${blue('blue')} budistas, hindus ou confucianos, em cinza os cristãos, em papel os mongóis ou de religiões locais. As barras crescem conforme o ano avança.</p>`,
    cam: { target: [ST.time - 1.8, 0, 1.0], az: 0, el: 58, dist: 51 }, lit: 'timeline', look: {}, scene: 'time',
    fig: "Os Estados do mundo, 1200–1450",
  },
];

const amY = s => M.yearOf(s.c, M.AM.from, M.AM.to);
const pinFacts = (list, y) => { const up = list.filter(p => !p.y || p.y <= y); return [['places', up.map(p => p.name).join(', ')]]; };

export const PLATES = {
  // the cover
  islam: { text: "Terras sob governantes muçulmanos: as antigas terras dos califas, da Espanha à Ásia Central, e as novas: o norte da Índia a partir de 1206, a Anatólia e os Bálcãs, o Sael, Sumatra e Malaca. Os mongóis abriram um buraco nelas até que os cãs se converteram.", facts: s => [['year', yr(s)], ['latest', latest(['di', 'sa'], M.yearOf(s.c))]] },
  dharma: { text: "Terras sob governantes budistas, hindus ou confucianos: China, Coreia e Japão; os reinos hindus e budistas do Sul e do Sudeste Asiático.", facts: s => [['year', yr(s)], ['China', M.dynNow(M.yearOf(s.c))]] },
  christ: { text: "Terras sob governantes cristãos: a Europa latina, Bizâncio e a Rússia ortodoxas, a Geórgia, a Núbia e a Etiópia. A Ibéria cristã avança para o sul; Bizâncio encolhe até sua capital.", facts: s => [['year', yr(s)], ['latest', latest(['eu'], M.yearOf(s.c))]] },
  cities: { text: "Cidades do período: capitais, portos e centros de saber. Malaca surge por volta de 1400; o Grande Zimbábue é abandonado por volta de 1450.", facts: s => pinFacts(M.CITIES, M.yearOf(s.c)) },
  // 1.1
  chinese: { text: "Dinastias chinesas: os Song do Sul (1127–1279), que governavam de Hangzhou por meio de funcionários escolhidos por exame, e depois os Ming (1368–1644), fundados pelo rebelde Zhu Yuanzhang.", facts: s => [['year', yr(s)], ['China', M.dynNow(M.yearOf(s.c))]] },
  mongols: { text: "Os mongóis: unidos sob Gengis Khan (1206), tomaram os Xia Ocidentais, os Jin e, sob Kublai, os Song. Os Yuan (1271–1368) governaram toda a China até que os Ming os fizeram recuar para a Mongólia.", facts: s => [['year', yr(s)], ['latest', latest(['ea'], M.yearOf(s.c))]] },
  jin: { text: "Os Jin dos jurchens, que tomaram o norte da China dos Song em 1127, e os Xia Ocidentais dos tanguts, no noroeste: ambos destruídos pelos mongóis.", facts: () => M.DYN.filter(d => d.key === 'jin' || d.key === 'xia').map(d => [d.name, `${d.a}–${d.b}`]) },
  canal: { text: `O Grande Canal: arroz do sul levado para o norte em barcaças. Os Yuan abriram um novo trecho setentrional até Dadu (Pequim), ${M.CANAL.cut[0]}–${M.CANAL.cut[1]}.`, facts: s => [["trecho setentrional escavado", `${Math.round(100 * M.smooth(M.CANAL.cut[0], M.CANAL.cut[1], M.yearOf(s.c)))}%`]] },
  capitals: { text: "Capitais: Hangzhou (Song do Sul), Kaifeng (Jin, a partir de 1214), Zhongdu, Dadu e Pequim no mesmo lugar, Caracórum (os mongóis), Nanquim (a primeira capital Ming) e as sedes dos vizinhos.", facts: s => [["Pequim", M.capital(M.yearOf(s.c))]] },
  // 1.2
  muslim: { text: "Governantes muçulmanos: sultões turcos (seljúcidas, mamelucos, Délhi, otomanos), os últimos abássidas, dinastias berberes e árabes no Norte da África e em Granada e, a partir dos anos 1290, os cãs mongóis convertidos.", facts: s => [['year', yr(s)], ['latest', latest(['di'], M.yearOf(s.c))]] },
  ilkhans: { text: "Os mongóis na Ásia Ocidental: Ásia Central a partir de 1219, Irã, Bagdá em 1258, a estepe ao norte do mar Negro e do Cáspio. Os ilcãs tornaram-se muçulmanos em 1295; Özbeg fez do Islã a fé da Horda Dourada a partir de 1313.", facts: () => [["Bagdá saqueada", `${ev("Bagdá")}`], ["Ghazan se converte", `${ev("Ghazan")}`], ["Özbeg, cã", `${ev("Özbeg")}`]] },
  christian: { text: "Estados cristãos: Bizâncio (encolhendo até Constantinopla), a costa dos cruzados (até 1291), a Cilícia armênia, os reinos cristãos da Ibéria, a Núbia e a Etiópia.", facts: () => [["Acre cai", `${ev("Acre")}`], ["Sevilha tomada", `${ev("Sevilha")}`]] },
  hulegu: { text: "A marcha de Hulagu de Samarcanda a Bagdá, 1256–1258. Pelo caminho, ele destruiu as fortalezas ismaelitas do Irã, depois saqueou Bagdá e mandou matar o califa al-Musta‘sim.", facts: () => [["atravessou o Oxus", `${M.HULEGU.from}`], ["Bagdá", `${ev("Bagdá")}`]] },
  centers: { text: "Capitais e centros de saber: Bagdá, Cairo, Konya (a cidade de Rumi), Maragha (o observatório de al-Tusi), Bursa, Granada, Délhi, Samarcanda e Meca, meta do hajj.", facts: () => M.DI_PLACES.map(p => [p.name, p.sub]) },
  // 1.3
  sultanates: { text: "Sultanatos muçulmanos: Délhi (a partir de 1206), Bengala, os bahmânidas (a partir de 1347); no Sudeste Asiático, Samudera Pasai (anos 1290) e Malaca (início dos anos 1400).", facts: s => [['year', yr(s)], ['latest', latest(['sa'], M.yearOf(s.c))]] },
  kingdoms: { text: "Reinos hindus e budistas: Vijayanagara e os rajaputes na Índia, Sri Lanka, Pagan e Ayutthaya, os khmers, Đại Việt, Srivijaya e Majapahit.", facts: () => M.STATES_SA.filter(s => s.faith !== 'Muslim').slice(0, 5).map(s => [s.name, s.faith]) },
  angkor: { text: `Angkor Wat, construído ${M.ANGKOR.built} sob ${M.ANGKOR.king} para ${M.ANGKOR.god}: um fosso, patamares com galerias e cinco torres para os cinco picos do monte Meru, o centro do universo hindu.`, facts: () => [['built', M.ANGKOR.built], ['site', `cerca de ${M.ANGKOR.ha} hectares`], ["Angkor saqueada", `${M.ANGKOR.sacked} (traditional)`]] },
  trader: { text: "Um navio mercante de Guzerate a Malaca nos ventos das monções. Mercadores e sufis muçulmanos levaram o Islã pela rota; os governantes dos portos foram os primeiros a se converter.", facts: () => [['route', "Guzerate – Malabar – Sri Lanka – Pasai – Malaca"]] },
  sacities: { text: "Capitais e portos: Délhi; Vijayanagara (Hampi); Pagan; Palembang (Srivijaya); Trowulan (Majapahit); Pasai e Malaca.", facts: s => pinFacts(M.SA_PLACES, M.yearOf(s.c)) },
  // 1.4
  aztec: { text: `Os mexicas e a Tríplice Aliança: Tenochtitlán a partir de ${M.MEXICA.founded}, conquistas a partir de ${M.MEXICA.alliance}. Tributo de ${M.MEXICA.provinces} províncias; Tlaxcala e os tarascos nunca foram conquistados.`, facts: s => [['year', `${Math.round(amY(s))}`], ['latest', latest(['am'], amY(s))]] },
  inca: { text: "Os incas: o reino de Cusco e, a partir de Pachacuti (1438), um império do Equador ao centro do Chile, governado diretamente por meio de funcionários, da mit’a e das estradas.", facts: () => [["Pachacuti", M.INCA_FACTS.pachacuti], ["Topa Inca", M.INCA_FACTS.topa], ["Huayna Capac", M.INCA_FACTS.huayna]] },
  others: { text: "Outros Estados: as cidades-Estado maias do Yucatán (Mayapán, c. 1220–c. 1441), os tarascos de Michoacán, Tlaxcala e os chimus do litoral peruano (conquistados pelos incas c. 1470).", facts: () => [["Mayapán", "c. 1220–c. 1441"], ["Chimú", "até c. 1470"]] },
  tenochtitlan: { text: "Tenochtitlán: o Templo Mayor, com seus santuários gêmeos de Huitzilopochtli e Tlaloc, numa ilha do lago Texcoco cercada de chinampas.", facts: () => [['founded', `${M.MEXICA.founded} (traditional)`], ["pessoas, 1519", `${M.MEXICA.city} (as estimativas variam)`]] },
  terraces: { text: "Os terraços andinos transformaram encostas em campos; os depósitos (qollqa) guardavam alimentos e tecidos para o exército e para os anos difíceis.", facts: () => [['labor', "a mit’a"], ['records', 'quipu']] },
  roads: { text: `As estradas incas: cerca de ${n(M.INCA_FACTS.roads)} km, com corredores de revezamento (chasquis) e postos de parada, a estrada das terras altas de Quito, passando por Cusco, até o Chile.`, facts: s => [['year', `${Math.round(amY(s))}`]] },
  amplaces: { text: "Outras capitais: Mayapán (maias), Tzintzuntzan (tarascos), Chan Chan (chimus), Quito (o norte inca).", facts: s => pinFacts(M.AM_PLACES, amY(s)) },
  // 1.5
  muslimafrica: { text: "Estados com governantes muçulmanos: Mali (a partir de c. 1235), Kanem, as cidades hauçás (a partir dos anos 1300), a costa suaíli, Adal, e o Egito e o Norte da África.", facts: s => [['year', yr(s)], ['latest', latest(['af'], M.yearOf(s.c))]] },
  localstates: { text: "Estados cujos governantes mantinham religiões locais: o Grande Zimbábue (c. 1200–c. 1450), depois Mutapa; o Congo (fim dos anos 1300); Benin e Ifé; as cidades hauçás antes do Islã.", facts: () => [["Grande Zimbábue", `${M.ZIMBABWE.from}–${M.ZIMBABWE.to}`], ["Congo", "fim dos anos 1300"]] },
  ethiopia: { text: "A Etiópia cristã (os Zagué e, a partir de 1270, a dinastia salomônica) e os reinos núbios do Nilo, o do norte sob reis muçulmanos a partir de cerca de 1320.", facts: () => [["dinastia salomônica", `${M.LALIBELA.solomonic}`], ["Lalibela", M.LALIBELA.reign]] },
  mosque: { text: `A mesquita Djinguereber em Tombuctu, construída de tijolos de barro a partir de ${M.MALI.mosque} para Mansa Musa, com suas torres eriçadas de vigas de madeira.`, facts: () => [["construída a partir de", `${M.MALI.mosque}`], ['for', "Mansa Musa"]] },
  zimbabwe: { text: `O Grande Recinto do Grande Zimbábue: uma muralha de granito sem argamassa com cerca de ${M.ZIMBABWE.wall} m de circunferência e até ${M.ZIMBABWE.height} m de altura, uma passagem estreita e uma torre cônica maciça.`, facts: () => [['wall', `cerca de ${M.ZIMBABWE.wall} m de circunferência`], ['tower', `cerca de ${M.ZIMBABWE.tower} m de altura`], ['people', `${M.ZIMBABWE.people} (as estimativas variam)`]] },
  lalibela: { text: `Bete Giyorgis, a igreja de São Jorge em Lalibela: escavada na rocha em forma de cruz, uma das ${M.LALIBELA.churches} igrejas talhadas na rocha.`, facts: () => [['king', `Lalibela, r. ${M.LALIBELA.reign}`]] },
  hajj: { text: `A peregrinação de Mansa Musa, ${M.MALI.hajj}–1325: através do Saara até o Cairo e depois a Meca, com milhares de seguidores e uma fortuna em ouro. A rota é esquemática.`, facts: () => [["chegou ao Cairo", `${M.MALI.hajj}`], ['reign', M.MALI.musa]] },
  afplaces: { text: "Capitais e portos: Niani (Mali), Kano, Quíloa, Mombaça, Mogadíscio, Mbanza Kongo, Benin, Cairo e Meca.", facts: s => pinFacts(M.AF_PLACES, M.yearOf(s.c)) },
  // 1.6
  fields: { text: "Os três campos: a cada ano, um cultiva cereal de inverno, outro culturas de primavera e outro fica em pousio; no ano seguinte, cada um avança uma etapa. Dois terços da terra produzem a cada ano, contra metade no sistema de dois campos.", facts: s => { const m = M.manorNow(s.c); return [['year', `${m.k + 1} de 3`], ...M.FIELDS.map((f, i) => [f, M.ROLES[m.roles[i]].name])]; } },
  manorhouse: { text: "A casa senhorial. O senhor reservava parte da terra, a reserva senhorial, para si; os servos a trabalhavam como parte do que deviam.", facts: () => [['holds', "o senhorio, como feudo"]] },
  church: { text: "A igreja paroquial: o padre, os batizados, casamentos e funerais, e o dízimo, a décima parte de cada colheita.", facts: () => [['tithe', "um décimo"]] },
  cottages: { text: "As choupanas dos servos. Os servos estavam presos ao senhorio: não podiam sair sem licença do senhor e lhe deviam trabalho e taxas.", facts: () => [["presos à", "terra"]] },
  village: { text: "As terras do senhorio: campos abertos em faixas, a aldeia, pastos comuns e bosques.", facts: () => [] },
  mill: { text: "O moinho do senhor: os servos eram obrigados a moer ali seus grãos e a pagar por isso.", facts: () => [] },
  sheep: { text: "Ovelhas no campo em pousio: pastam nele e o adubam, para que possa produzir grãos de novo no ano seguinte.", facts: s => { const m = M.manorNow(s.c); return [['grazing', M.FIELDS[m.roles.indexOf(2)]]]; } },
  serfs: { text: "Servos trabalhando: capinando as culturas de primavera, ceifando o grão na colheita, arando com os bois.", facts: s => { const m = M.manorNow(s.c); return [['year', `${m.k + 1} de 3`], ['season', m.w < 0.25 ? "semeadura de outono" : m.w < 0.5 ? "semeadura de inverno e de primavera" : m.w < 0.75 ? 'summer' : 'harvest']]; } },
  feudal: { text: "A escada feudal: terras concedidas de cima para baixo em troca de lealdade e serviço; trabalho e taxas pagos de baixo para cima pelos camponeses que alimentavam todos.", facts: () => M.FEUDAL.slice().reverse().map(r => [r.name, `owes ${r.owes}`]) },
  // 1.7
  timeline: { text: "O período numa só faixa: os principais Estados de cada região, coloridos pela religião de seus governantes. As barras começam em 1200 para os Estados já existentes.", facts: s => { const y = M.yearOf(s.c, M.TIME.from, M.TIME.to); return [['year', `${Math.round(y)}`], ["Estados existentes", `${M.BARS.filter(b => b.a <= y && b.b > y).length} of ${M.BARS.length}`]]; } },
};
