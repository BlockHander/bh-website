// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const n = x => x.toLocaleString('en-US');
const share = y => M.LANDSHARE.find(r => r[0] === y)[1];
const ev = (list, y) => list.find(e => e.y === y).text;
const R = k => M.RESIST.find(r => r.key === k);
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;

export const PAGES = [
  {
    kicker: "Unidade 6", title: "Consequências da industrialização", sub: `c. ${M.UNIT.from}–${M.UNIT.to}`,
    body: `
      <p class="lede">Entre ${M.UNIT.from} e ${M.UNIT.to}, as potências industriais voltaram para fora suas novas máquinas, seu dinheiro e sua confiança. Em 1914, os europeus e seus descendentes possuíam cerca de ${share(1914)}% das terras do mundo, e todas as partes da África, exceto a Etiópia e a Libéria, eram governadas a partir da Europa.</p>
      <p>A unidade tem três grandes ideias. Primeiro, <b>os Estados industrializados se expandiram</b>: ampliaram os impérios que tinham e construíram novos na África, na Ásia e no Pacífico, pela guerra, pela diplomacia e pela pressão econômica, e o justificaram com ideologias como o <b>darwinismo social</b> e a <b>“missão civilizadora”.</b> Segundo, os povos conquistados <b>resistiram</b>: em guerra aberta, construindo Estados próprios, em movimentos religiosos e no primeiro nacionalismo anticolonial. Terceiro, a indústria <b>refez a economia mundial</b>: regiões distantes das fábricas tornaram-se <b>economias exportadoras</b> que vendiam uma ou duas matérias-primas, as potências praticaram o <b>imperialismo econômico</b> na China e na América Latina, e dezenas de milhões de pessoas <b>migraram</b>, algumas livremente, muitas sob contrato ou acorrentadas.</p>
      <p>Os impérios não eram novos. A Espanha e Portugal tinham colônias na América desde os anos 1500, e as Companhias das Índias Orientais holandesa e britânica comerciavam e guerreavam na Ásia desde os anos 1600. O que mudou depois de 1750 foi o motivo (as fábricas precisavam de matérias-primas e de mercados), os meios (navios a vapor, quinino, armas de tiro rápido) e o ritmo. Em 1870, os europeus governavam cerca de ${M.AFR.share1870}% da África, sobretudo no litoral; em 1914, governavam cerca de ${M.AFR.share1914}%.</p>
      <p>A figura é essa corrida, peça por peça, ${M.AFR.from}–${M.AFR.to}: ${red('red')} onde a Grã-Bretanha governava, ${blue('blue')} a França, em cinza as outras potências (o rei Leopoldo II da Bélgica, a Alemanha, Portugal, a Itália e a Espanha). Os dois Estados ainda independentes em 1914 aparecem erguidos em papel. As datas são aproximadas, por país atual: um esquema do controle, não um levantamento.</p>
      <table class="data">
        <tr><th>tópico</th><th></th></tr>
        <tr><td>6.1</td><td>Justificativas do imperialismo</td></tr>
        <tr><td>6.2</td><td>Expansão dos Estados</td></tr>
        <tr><td>6.3</td><td>Respostas indígenas à expansão dos Estados</td></tr>
        <tr><td>6.4</td><td>Desenvolvimento econômico global</td></tr>
        <tr><td>6.5</td><td>Imperialismo econômico</td></tr>
        <tr><td>6.6</td><td>Causas da migração em um mundo interconectado</td></tr>
        <tr><td>6.7</td><td>Efeitos da migração</td></tr>
        <tr><td>6.8</td><td>Causalidade na era imperial</td></tr>
      </table>
      <p>A Unidade 6 representa cerca de ${M.UNIT.share} da prova de AP.</p>`,
    cam: { target: [ST.afr, 0, 0.6], az: 0, el: 64, dist: 72 }, lit: 'britain', look: { res: 0, eff: 0 }, scene: 'afr',
    fig: "A partilha da África, 1870–1914",
  },
  {
    kicker: '6.1', title: "Justificativas do imperialismo de 1750 a 1900", sub: "lucro, prestígio e senso de missão",
    body: `
      <p class="lede">Os Estados industriais construíram impérios por razões materiais, matérias-primas, mercados e rivalidade, e os explicaram com ideias: que alguns povos eram “aptos” a governar outros, e que governá-los era um dever.</p>
      <table class="data">
        <tr><th>motivo</th><th>o que significava</th><th>por exemplo</th></tr>
        <tr><td>econômico</td><td>matérias-primas para as fábricas; mercados para os produtos manufaturados; lugares para investir</td><td>algodão para as fábricas de Lancashire; óleo de palma para sabão e graxa de máquinas; borracha para pneus</td></tr>
        <tr><td>nacionalismo</td><td>colônias como prova da grandeza de uma nação; rivalidade; portos e estações de carvão para as marinhas a vapor</td><td>a França depois da derrota para a Prússia (1871); a Alemanha e a Itália, recém-unificadas, querendo “um lugar ao sol”</td></tr>
        <tr><td>religião e “civilização”</td><td>o dever de difundir o cristianismo, a educação e as leis ocidentais</td><td>missionários como David Livingstone; a <i>mission civilisatrice</i> da França</td></tr>
        <tr><td>ideias raciais</td><td>darwinismo social: nações e raças competem, e os “mais aptos” devem governar</td><td>“O Fardo do Homem Branco”, de Kipling (${M.IDEAS.kipling.y})</td></tr>
      </table>
      <p><b>Darwinismo social.</b> Charles Darwin descreveu a seleção natural entre os seres vivos (1859). <b>Herbert Spencer</b> e outros aplicaram a ideia às sociedades humanas; Spencer cunhou a expressão “sobrevivência do mais apto” (${M.IDEAS.spencer.y}). Os darwinistas sociais hierarquizavam povos e raças e argumentavam que o domínio dos “mais fracos” pelos “mais fortes” era natural, até progressista. A ciência racial dizia medir essa hierarquia. As ideias serviram para justificar a conquista e para ignorar as mortes que ela causou.</p>
      <p><b>A missão civilizadora.</b> Muitos europeus e americanos acreditavam ter o dever de “civilizar” os outros: acabar com o tráfico de escravizados na África, converter, levar escolas, hospitais, ferrovias e leis. As sociedades missionárias estavam entre os primeiros europeus em grande parte da África e do Pacífico. O poema de Rudyard Kipling, dirigido aos Estados Unidos quando tomaram as Filipinas, começava assim:</p>
      <blockquote>“Assumam o fardo do Homem Branco— / Enviem o melhor que criaram—”<br>— Rudyard Kipling, “O Fardo do Homem Branco”, ${M.IDEAS.kipling.y}</blockquote>
      <p>O político francês <b>${M.IDEAS.ferry.who}</b>, ao defender a política colonial em ${M.IDEAS.ferry.y}, juntou os dois motivos: as colônias dariam mercados à indústria francesa, e as “raças superiores” tinham, dizia ele, o dever de civilizar as “inferiores”. Críticos da época, na Europa e nas colônias, respondiam que a missão era uma fachada para a conquista e o lucro.</p>
      <p><b>Os meios.</b> O motivo precisava de meios. Canhoneiras a vapor levavam a força rio acima; o <b>quinino</b> (isolado em ${M.IDEAS.quinine}) protegia os europeus da malária, de modo que podiam viver na África tropical; os fuzis de carregamento pela culatra e a <b>metralhadora Maxim</b> (${M.IDEAS.maxim}), a primeira metralhadora totalmente automática, davam a pequenas forças um poder de fogo esmagador. O telégrafo e os cabos ligavam as colônias às capitais. Os versos de Hilaire Belloc dizem sem rodeios: “Aconteça o que acontecer, nós temos / a metralhadora Maxim, e eles não.”</p>
      <p>A figura mostra os motivos em quatro pedestais, ${red('red')} econômico, ${blue('blue')} ideológico, em cinza o nacionalismo, e os meios em papel; atrás deles, a parcela das terras do mundo na mão da Europa: cerca de ${share(1800)}% em 1800, ${share(1878)}% em 1878 e ${share(1914)}% em 1914 (números de D. K. Fieldhouse, citados por Daniel Headrick; incluem as Américas, colonizadas por descendentes de europeus).</p>`,
    cam: { target: [ST.why, 1.4, 0], az: 0, el: 20, dist: 35 }, lit: 'econ', look: {}, scene: 'why',
    fig: "Por que o império?",
  },
  {
    kicker: '6.2', title: "Expansão dos Estados de 1750 a 1900", sub: "antigas colônias mais controladas, novos impérios construídos",
    body: `
      <p class="lede">Os Estados com colônias apertaram seu controle sobre elas; novas potências imperiais, Alemanha, Itália, o rei da Bélgica, os Estados Unidos e o Japão, juntaram-se às antigas; e a África foi dividida em uma geração.</p>
      <p><b>Controle mais firme: os britânicos na Índia.</b> A Companhia Britânica das Índias Orientais, uma companhia comercial com exército próprio, venceu em <b>Plassey</b> em ${M.INDIA.plassey} e, em 1765, obteve o direito de cobrar os impostos de Bengala. Nos noventa anos seguintes, conquistou ou anexou a maior parte do subcontinente e governou o resto por meio de príncipes aliados. Depois da grande revolta de ${M.INDIA.revolt[0]}–${M.INDIA.revolt[1]}, o Parlamento dissolveu o governo da Companhia e a Coroa passou a governar a Índia diretamente a partir de ${M.INDIA.raj} (o <b>Raj britânico</b>); a rainha Vitória tornou-se Imperatriz da Índia em ${M.INDIA.empress}.</p>
      <p><b>Os holandeses na Indonésia.</b> Depois que a Companhia Holandesa das Índias Orientais faliu (1799), os Países Baixos passaram a governar diretamente seus domínios. Esmagaram a rebelião do príncipe Diponegoro na <b>Guerra de Java</b> (1825–1830) e impuseram o <b>Sistema de Cultivo</b> (1830), que obrigava as aldeias javanesas a produzir para o governo culturas de exportação como café, açúcar e anil; estenderam seu domínio às ilhas exteriores, até a conquista de Achém (1904) e de Bali (1908).</p>
      <p><b>Novos impérios na Ásia e no Pacífico.</b> A França tomou a Cochinchina (1862) e construiu a <b>Indochina Francesa</b> (1887, com o Laos acrescentado em 1893). A Grã-Bretanha acrescentou a Birmânia e a Malásia. O <b>Japão</b>, industrializando-se depois da Restauração Meiji, tomou Taiwan depois de derrotar a China (1895) e anexou a Coreia (1910). Os <b>Estados Unidos</b> anexaram o Havaí e tomaram da Espanha as Filipinas, Guam e Porto Rico em 1898. Enquanto isso, a influência espanhola e portuguesa declinava: a maior parte da América espanhola era independente em 1826, e a Espanha perdeu quase todas as colônias restantes em 1898.</p>
      <p><b>África: guerra e diplomacia.</b> Na <b>Conferência de Berlim</b> (${M.BERLIN.from}–${M.BERLIN.to}), ${M.BERLIN.powers} Estados, sem nenhum africano presente, estabeleceram regras para reivindicar terras africanas: a reivindicação tinha de se basear em “ocupação efetiva”. Seguiram-se tratados, muitas vezes assinados por governantes africanos que não compartilhavam a ideia europeia do que estavam entregando, e guerras de conquista. A Grã-Bretanha avançou sobre a África Ocidental (Axântis, Nigéria) e, a partir do Egito, para o sul; o <b>rei Leopoldo II da Bélgica</b> governou o Estado Livre do Congo como propriedade sua, até que a Bélgica o assumiu em 1908, após um clamor internacional contra o trabalho forçado no comércio da borracha.</p>
      <p><b>Colônias de povoamento.</b> Em alguns lugares os europeus vieram para ficar e tomar a terra: os britânicos no sul da África, na Austrália (a partir de 1788) e na Nova Zelândia (1840), os franceses na Argélia (a partir de 1830). Os <b>impérios terrestres</b> também cresceram: a Rússia conquistou a Ásia Central (Tasquente 1865, Samarcanda 1868), e os Estados Unidos avançaram para o oeste através da América do Norte.</p>
      <p>A figura é a Ásia, ${M.ASIA.from}–${M.ASIA.to}: ${red('red')} o domínio britânico, ${blue('blue')} o francês, em cinza o holandês, o russo, o japonês e o americano; as peças claras são as antigas colônias espanholas e portuguesas. China, Japão e Sião (Tailândia) permaneceram independentes, embora não intocados (6.5).</p>`,
    cam: { target: [ST.asia, 0, 0.6], az: 0, el: 64, dist: 78 }, lit: 'britishasia', look: {}, scene: 'asia',
    fig: "Impérios na Ásia, 1750–1914",
  },
  {
    kicker: '6.3', title: "Respostas indígenas à expansão dos Estados de 1750 a 1900", sub: "guerra, novos Estados, profecia e nacionalismo",
    body: `
      <p class="lede">Os povos conquistados e ameaçados não simplesmente se submeteram. Lutaram, construíram Estados fortes o bastante para negociar ou vencer, voltaram-se para a profecia religiosa e, no fim do século, organizaram-se como nações.</p>
      <p><b>Resistência direta dentro dos impérios.</b> No Peru, <b>Túpac Amaru II</b> liderou uma grande rebelião indígena contra o domínio espanhol (1780–1781). Na Índia, em ${M.INDIA.revolt[0]}, os soldados indianos da Companhia, os <b>sipaios</b>, se amotinaram por causa de cartuchos de fuzil supostamente untados com gordura de vaca e de porco, uma ofensa tanto a hindus quanto a muçulmanos, e por causa de anexações e reformas; a revolta se espalhou pelo norte da Índia antes de ser esmagada. Na África Ocidental, <b>Samori Touré</b> lutou contra os franceses por dezesseis anos, até ser capturado em 1898; em 1900, a rainha-mãe axânti <b>Yaa Asantewaa</b> liderou a Guerra do Banco de Ouro contra os britânicos.</p>
      <p><b>Novos Estados nas bordas dos impérios.</b> Alguns povos construíram Estados capazes de lidar com os recém-chegados em seus próprios termos. A <b>Nação Cherokee</b> adotou uma constituição escrita (1827), um silabário e um jornal; os Estados Unidos a removeram mesmo assim, na Trilha das Lágrimas (1838–1839). O <b>reino zulu</b>, construído por Shaka nas décadas de 1810 e 1820, destruiu uma coluna britânica em Isandlwana (1879) antes de ser derrotado. A <b>Etiópia</b>, sob Menelik II, comprou fuzis e artilharia modernos e venceu a Itália em <b>Adwa</b> em 1896: permaneceu independente.</p>
      <p><b>Movimentos religiosos e milenaristas</b> prometiam que a fé restauraria o mundo como ele era. Em 1856–1857, a jovem profetisa xhosa Nongqawuse disse que, se o povo matasse seu gado, os mortos ressuscitariam e os britânicos seriam varridos; dezenas de milhares morreram de fome. No Sudão, <b>Muhammad Ahmad, o Mahdi</b>, construiu um Estado islâmico que expulsou egípcios e britânicos (Cartum, 1885), até cair em Omdurman (1898). Nas Planícies americanas, a <b>Dança dos Espíritos</b> (1889–1890), difundida pelo profeta paiute Wovoka, prometia o retorno dos mortos e dos bisões; o medo que o exército teve dela levou ao massacre de Wounded Knee (dezembro de 1890).</p>
      <p><b>Nacionalismo anticolonial.</b> Elites com educação ocidental passaram a argumentar nos próprios termos dos colonizadores, de liberdade e nação: o <b>Congresso Nacional Indiano</b> (fundado em ${M.INDIA.congress}) pressionou por maior voz dos indianos no governo; nas Filipinas, os escritos de José Rizal inspiraram uma revolução contra a Espanha (1896) e depois a resistência aos Estados Unidos.</p>
      <table class="data">
        <tr><th>na figura</th><th>ano</th><th>forma</th></tr>
        ${M.RESIST.map(r => `<tr><td>${r.name}</td><td>${r.y}${r.end ? `–${r.end}` : ''}</td><td>${r.kind}</td></tr>`).join('')}
      </table>
      <p>A figura é a África de novo, ${M.AFR.resFrom}–${M.AFR.to}: ${blue('blue')} cada peça colonizada, quem quer que a governasse; ${red('red')} a resistência e os dois Estados que mantiveram a independência.</p>`,
    cam: { target: [ST.afr + 0.6, 0, 0.6], az: 0, el: 62, dist: 70 }, lit: 'resistance', look: { res: 1, eff: 0 }, scene: 'res',
    fig: "Resistência na África",
  },
  {
    kicker: '6.4', title: "Desenvolvimento econômico global de 1750 a 1900", sub: "economias exportadoras e o núcleo industrial",
    body: `
      <p class="lede">As fábricas precisavam de matérias-primas e as cidades em crescimento precisavam de alimentos. Em todo o mundo, regiões tornaram-se <b>economias exportadoras</b> que se especializaram em produzir em massa um ou dois recursos naturais e usaram os lucros para comprar produtos acabados dos países industriais.</p>
      <table class="data">
        <tr><th>matéria-prima</th><th>onde</th><th>usada para</th></tr>
        <tr><td>algodão</td><td>o Sul dos EUA, Egito, Índia</td><td>fábricas têxteis na Grã-Bretanha e na Nova Inglaterra</td></tr>
        <tr><td>borracha</td><td>o Congo, a Amazônia (depois a Malásia)</td><td>pneus de bicicleta e de carro, mangueiras, isolamento</td></tr>
        <tr><td>óleo de palma</td><td>África Ocidental</td><td>sabão, velas, lubrificante de máquinas</td></tr>
        <tr><td>açúcar</td><td>Cuba, Havaí, Java</td><td>as calorias baratas dos operários industriais</td></tr>
        <tr><td>trigo e carne bovina</td><td>Argentina, Austrália (também Canadá, EUA)</td><td>pão e carne para as cidades europeias (navios frigoríficos a partir do fim da década de 1870)</td></tr>
        <tr><td>guano e nitratos</td><td>Peru, Chile</td><td>fertilizante; nitratos também para explosivos</td></tr>
        <tr><td>ouro, diamantes, cobre</td><td>África do Sul, Chile</td><td>dinheiro, joias, fios elétricos</td></tr>
      </table>
      <p><b>Minas e plantações.</b> Encontraram-se diamantes em Kimberley, na África do Sul (${M.KIMBERLEY}), e ouro em Witwatersrand (${M.RAND}); a companhia De Beers, de Cecil Rhodes (${M.DEBEERS}), passou a controlar a maior parte dos diamantes do mundo, e os mineiros africanos trabalhavam sob contratos, passes e alojamentos fechados. O Estado peruano viveu por uma geração do <b>guano</b>, excremento de aves marinhas extraído de ilhas ao longo de sua costa. No Estado Livre do Congo, as pessoas eram forçadas a extrair borracha silvestre sob ameaça de mutilação e morte.</p>
      <p><b>As ferramentas de um mercado mundial.</b> As ferrovias chegaram aos interiores, os navios a vapor e o <b>Canal de Suez</b> (${M.SUEZ.opened}) encurtaram as viagens, e os cabos telegráficos levaram os preços através dos oceanos em minutos. Bancos como o Hongkong and Shanghai Banking Corporation (1865) financiavam o comércio, e investidores em Londres, Paris e Nova York aplicavam dinheiro em ferrovias, minas e títulos de governos estrangeiros. Cresceram as <b>empresas transnacionais</b>, como a United Fruit Company (${M.LATAM.bananas}) na América Central.</p>
      <p><b>Uma grande divergência.</b> O tecido barato feito à máquina vendia por menos do que os fiandeiros e tecelões manuais, e as parcelas da manufatura mundial se deslocaram:</p>
      <table class="data">
        <tr><th>% da manufatura mundial</th>${M.MFG_YEARS.map(y => `<th>${y}</th>`).join('')}</tr>
        <tr><td>China</td>${M.MFG.china.map(v => `<td>${v}</td>`).join('')}</tr>
        <tr><td>Índia</td>${M.MFG.india.map(v => `<td>${v}</td>`).join('')}</tr>
        <tr><td>Reino Unido</td>${M.MFG.uk.map(v => `<td>${v}</td>`).join('')}</tr>
        <tr><td>Estados Unidos</td>${M.MFG.us.map(v => `<td>${v}</td>`).join('')}</tr>
      </table>
      <p>(Estimativas de Paul Bairoch, 1982. Outros historiadores consideram altas demais as parcelas asiáticas do início, mas não a direção da mudança.)</p>
      <p>A figura: as economias exportadoras em ${red('red')}, cada uma se acendendo com sua matéria-prima ao ser embarcada para Londres; o núcleo industrial em ${blue('blue')}; depois os produtos acabados voltam no sentido contrário.</p>`,
    cam: { target: [ST.econ, 0, 0.4], az: 0, el: 76, dist: 72 }, lit: 'exports', look: {}, scene: 'econ',
    fig: "Economias exportadoras",
  },
  {
    kicker: '6.5', title: "Imperialismo econômico de 1750 a 1900", sub: "ópio, portos de tratado e capital estrangeiro",
    body: `
      <p class="lede">Os Estados industriais e suas empresas não precisavam conquistar um país para lucrar com ele. Na China e na América Latina, usaram o comércio, os empréstimos, os investimentos e, quando lhes convinha, as canhoneiras: o <b>imperialismo econômico</b>.</p>
      <p><b>Ópio.</b> A Grã-Bretanha comprava chá, seda e porcelana da China, mas a China queria pouco do que a Grã-Bretanha produzia, de modo que a prata fluía para a China. A resposta da Companhia das Índias Orientais foi o ópio, cultivado sob seu monopólio em Bengala e vendido a comerciantes particulares que o contrabandeavam para a China, embora os Qing o tivessem proibido. As importações subiram de cerca de ${n(M.OPIUM[0][1])} caixas por ano em ${M.OPIUM[0][0]} para cerca de ${n(M.OPIUM[2][1])} por volta de ${M.OPIUM[2][0]} (as estimativas variam), o vício se espalhou, e a prata passou a sair da China.</p>
      <p><b>As Guerras do Ópio.</b> Em ${M.LIN.y}, o comissário do imperador, <b>Lin Zexu</b>, apreendeu e destruiu ${n(M.LIN.chests)} caixas em ${M.LIN.place} e escreveu à rainha Vitória perguntando como a Grã-Bretanha podia vender no exterior uma droga que proibia em casa. A Grã-Bretanha foi à guerra (${M.OPIUM_WARS[0].from}–${M.OPIUM_WARS[0].to}); suas canhoneiras a vapor eram irresistíveis. O <b>Tratado de Nanquim</b> (${M.NANJING.y}) cedeu ${M.NANJING.cede}, abriu ${M.NANJING.ports} <b>portos de tratado</b> ao comércio britânico, fixou tarifas baixas e impôs à China uma indenização de ${M.NANJING.indemnity} milhões de dólares de prata; um tratado complementar deu aos súditos britânicos a <b>extraterritorialidade</b>, ou seja, o julgamento por seus próprios cônsules. Na <b>Segunda Guerra do Ópio</b> (${M.OPIUM_WARS[1].from}–${M.OPIUM_WARS[1].to}), a Grã-Bretanha e a França forçaram a abertura de mais portos e do interior, legalizaram o comércio de ópio e queimaram o Palácio de Verão do imperador. Os chineses os chamaram de <b>tratados desiguais</b>.</p>
      <p>Enfraquecida pelas guerras e pela Rebelião Taiping (1850–1864), a China perdeu Taiwan para o Japão (1895); em 1898, as potências repartiram <b>esferas de influência</b>, regiões onde cada uma reivindicava direitos especiais sobre ferrovias, minas e comércio. Os Estados Unidos, que não tinham esfera, pediram uma “Porta Aberta” para todos (1899).</p>
      <p><b>América Latina.</b> Os Estados latino-americanos independentes receberam bem o capital estrangeiro. Investidores britânicos construíram e possuíam grande parte das ferrovias, dos portos e dos serviços públicos da Argentina, e emprestaram a seus governos; saíam carne, trigo e nitratos, entravam manufaturas e carvão. A Grã-Bretanha não tinha colônia ali, mas seus bancos e comerciantes tinham grande influência, um “império informal”. Por volta de 1900, empresas americanas, como a United Fruit, passavam à frente na América Central e no Caribe.</p>
      <p><b>A dívida como alavanca.</b> O Egito tomou grandes empréstimos para se modernizar e construir o Canal de Suez; em ${M.SUEZ.shares}, seu governante vendeu à Grã-Bretanha suas ações do canal e, a partir de ${M.SUEZ.egyptDebt}, funcionários britânicos e franceses administraram suas finanças. Uma revolta nacionalista levou à ocupação britânica em 1882.</p>
      <p>A figura é a China, ${M.CHINA.from}–${M.CHINA.to}: a rota do ópio de Calcutá e suas caixas (${red('red')}, uma para cada mil) se acumulando em Cantão até ${M.LIN.y}, a prata voltando, os portos de tratado se erguendo e as esferas de cerca de 1898 (${red('red')} Grã-Bretanha, ${blue('blue')} França, em cinza Alemanha, Rússia e Japão).</p>`,
    cam: { target: [ST.china - 0.6, 0, -0.6], az: 0, el: 64, dist: 68 }, lit: 'opium', look: {}, scene: 'china',
    fig: "A China e as potências, 1800–1900",
  },
  {
    kicker: '6.6', title: "Causas da migração em um mundo interconectado", sub: "trabalho, terra, fome e contratos",
    body: `
      <p class="lede">Mais pessoas se deslocaram para mais longe entre 1846 e 1940 do que nunca. A maioria foi em busca de trabalho ou de terra; muitas foram empurradas pela fome, pela pobreza ou pela perseguição; e muitas foram sob contratos que as prendiam por anos.</p>
      <p><b>Mais gente.</b> A população mundial passou de cerca de ${M.WORLDPOP[0][1]} bilhão em ${M.WORLDPOP[0][0]} para cerca de ${M.WORLDPOP[1][1]} bilhões em ${M.WORLDPOP[1][0]}, à medida que a agricultura melhorou, novas culturas se espalharam e, mais tarde, a medicina e o saneamento reduziram a mortalidade. As cidades em industrialização atraíram gente do campo, e os países com mais pessoas do que terra as enviaram para o exterior.</p>
      <p><b>Migração livre.</b> Os navios a vapor e as ferrovias tornaram a viagem mais barata, mais rápida e mais segura. Europeus da Irlanda, da Alemanha, da Itália, da Escandinávia, da Polônia e do Império Russo cruzaram para os Estados Unidos, o Canadá, a Argentina e o Brasil; chineses foram para o Sudeste Asiático e, depois da corrida do ouro de 1849, para a Califórnia; japoneses para o Havaí e as Américas. A fome da batata na Irlanda (1845–1852) matou cerca de ${M.IRELAND.died} milhões de pessoas e levou cerca de ${M.IRELAND.left} milhões ou mais para o exterior: o censo contou ${n(M.IRELAND.c1841)} pessoas em 1841 e ${n(M.IRELAND.c1851)} em 1851.</p>
      <p><b>Trabalho forçado e semiforçado.</b> A nova economia global ainda dependia de trabalho não livre. A Grã-Bretanha aboliu a escravidão em seu império em 1833, mas ela durou em Cuba até 1886 e no Brasil até 1888. As plantações substituíram os escravizados por <b>trabalhadores contratados</b>, presos por contrato a trabalhar por anos, muitas vezes cinco, em troca da passagem e de um salário: cerca de ${M.INDIAN_INDENTURED} milhões de indianos foram para Maurício, o Caribe, Natal e Fiji (${M.BOUND[0].y0}–${M.BOUND[0].y1}); cerca de ${n(M.CUBA_CHINESE)} trabalhadores chineses contratados foram para Cuba e cerca de ${n(M.PERU_CHINESE)} para o Peru, onde muitos extraíam guano. A Grã-Bretanha transportou cerca de ${n(M.CONVICTS)} condenados para a Austrália (${M.BOUND[2].y0}–${M.BOUND[2].y1}).</p>
      <table class="data">
        <tr><th>circuitos de McKeown, ${M.MCKEOWN.from}–${M.MCKEOWN.to}</th><th>milhões</th></tr>
        ${M.CIRCUITS.map(c => `<tr><td>${c.name}</td><td>${c.lo}–${c.hi}</td></tr>`).join('')}
      </table>
      <p>(Estimativas de Adam McKeown, 2004. O fluxo atlântico é o mais famoso, mas os dois fluxos asiáticos foram quase tão grandes.)</p>
      <p>A figura desenha os circuitos um após o outro, ${red('red')} os europeus para as Américas, ${blue('blue')} os indianos e chineses do sul para o Sudeste Asiático e o oceano Índico, em cinza os asiáticos do nordeste e os russos para a Manchúria, a Sibéria e a Ásia Central, e depois as rotas do trabalho forçado em preto.</p>`,
    cam: { target: [ST.mig, 0, 0.4], az: 0, el: 76, dist: 72 }, lit: 'atl', look: { res: 0, eff: 0 }, scene: 'mig',
    fig: "As grandes migrações",
  },
  {
    kicker: '6.7', title: "Efeitos da migração", sub: "enclaves, novos papéis e nativismo",
    body: `
      <p class="lede">A migração mudou os lugares que as pessoas deixaram, os lugares para onde foram e os próprios migrantes.</p>
      <p><b>Quem foi, quem ficou.</b> A maioria dos migrantes de longa distância era de homens jovens. Onde saíam em grande número, as mulheres que ficavam assumiam novos papéis, dirigindo sítios e casas, e as famílias passavam a depender das <b>remessas</b>, o dinheiro enviado para casa. Muitos migrantes pretendiam voltar, e muitos voltaram; chineses e italianos, sobretudo, iam e vinham.</p>
      <p><b>Enclaves étnicos.</b> Os migrantes costumavam se estabelecer juntos, mantendo suas línguas, comida, religião e associações e ajudando os recém-chegados a encontrar trabalho: comunidades chinesas no Sudeste Asiático, no Caribe, na América do Sul e na América do Norte (o Chinatown de São Francisco); indianos na África Oriental e austral, no Caribe e no Sudeste Asiático; irlandeses em Boston e Nova York; italianos em Buenos Aires. Os enclaves levavam cultura: templos hindus em Trinidad, associações chinesas em Singapura, palavras italianas no espanhol de Buenos Aires.</p>
      <p><b>As sociedades receptoras nem sempre os acolhiam.</b> Os migrantes eram culpados pelos salários baixos e pelas doenças, e as ideias raciais endureciam a hostilidade. Os Estados Unidos aprovaram a <b>Lei de Exclusão de Chineses</b> (${M.LIMITS[0].y}), a primeira lei americana a barrar imigrantes por nacionalidade; o Canadá cobrou dos imigrantes chineses uma taxa por pessoa (1885); o novo governo federal da Austrália aprovou a Lei de Restrição à Imigração (${M.LIMITS[1].y}), o início da política da <b>Austrália Branca</b>. O Japão e os Estados Unidos limitaram a migração japonesa pelo “Acordo de Cavalheiros” (1907).</p>
      <table class="data">
        <tr><th>enclave</th><th>desde cerca de</th></tr>
        ${M.ENCLAVES.map(p => `<tr><td>${p.name}</td><td>${p.y}</td></tr>`).join('')}
      </table>
      <p>A figura: as rotas se apagam; ${red('red')} marcadores se erguem nos enclaves à medida que cresceram, ${blue('blue')} aqueles onde as sociedades receptoras fecharam as portas aos migrantes, ${M.EFF.from}–${M.EFF.to}.</p>`,
    cam: { target: [ST.mig, 0, 0.4], az: 0, el: 74, dist: 70 }, lit: 'enclaves', look: { res: 0, eff: 1 }, scene: 'eff',
    fig: "Enclaves e restrições",
  },
  {
    kicker: '6.8', title: "Causalidade na era imperial", sub: "indústria, império e migração",
    body: `
      <p class="lede">Causalidade significa explicar por que algo aconteceu, distinguir a causa principal das secundárias e seguir um efeito até os efeitos que ele próprio produziu. A Unidade 6 é uma longa cadeia, com ramificações.</p>
      <table class="data">
        <tr><th>causa</th><th>efeito</th></tr>
        <tr><td>industrialização: fábricas, vapor, nova demanda</td><td>busca de matérias-primas, mercados e investimentos no exterior</td></tr>
        <tr><td>essa busca, o nacionalismo e a rivalidade, justificados pelo darwinismo social e pela missão civilizadora</td><td>novos impérios na África, na Ásia e no Pacífico; domínio mais firme sobre as antigas colônias</td></tr>
        <tr><td>navios a vapor, quinino, a metralhadora Maxim, o telégrafo</td><td>conquista rápida e barata para os conquistadores</td></tr>
        <tr><td>conquista, anexação, novos impostos e exigências de trabalho</td><td>resistência: revoltas, novos Estados, movimentos milenaristas, nacionalismo</td></tr>
        <tr><td>demanda industrial e capital estrangeiro</td><td>economias exportadoras; imperialismo econômico na China e na América Latina</td></tr>
        <tr><td>crescimento populacional, fome, fim da escravidão, necessidade de mão de obra das plantações</td><td>migração em massa, livre e contratada</td></tr>
        <tr><td>migração em massa</td><td>enclaves étnicos, remessas e leis de exclusão</td></tr>
      </table>
      <p><b>Continuidade e mudança.</b> O império, o trabalho forçado e o comércio de longa distância não eram novos (Unidades 4 e 5). O que era novo era a sua escala e o que os movia: a demanda industrial, as armas industriais e as ideias de raça. Alguns dos efeitos duraram muito além dos impérios: fronteiras traçadas em Berlim, economias construídas em torno de um só produto de exportação e diásporas de Trinidad a Singapura.</p>
      <p><b>Comparação.</b> A maior parte da África foi conquistada de vez em trinta anos; a China manteve seu governo, mas perdeu o controle do comércio, das tarifas e dos portos; o Japão evitou os dois destinos industrializando-se e tornou-se ele próprio um império. A diferença esteve em parte no momento e em parte na força de cada Estado quando as potências industriais chegaram.</p>
      <p>A figura é a era numa só linha: cada acontecimento se ergue no seu ano, na sua fileira, ${red('red')} indústria e comércio, ${blue('blue')} império e resistência, em cinza as pessoas em movimento, e arcos ligam as causas aos seus efeitos.</p>`,
    cam: { target: [ST.cause - 1.2, 0.6, -3.4], az: 0, el: 58, dist: 92 }, lit: 'causes', look: {}, scene: 'cause',
    fig: "A era imperial numa só linha",
  },
];

const latest = (pow, s, res = 0) => { const y = M.afrYear(s.c, res), r = M.afrLatest(pow, y); return [['year', `${Math.round(y)}`], ['latest', r ? `${r.name} (${r.d0})` : '—']]; };
const exp = k => M.EXPORTS.find(e => e.key === k);

export const PLATES = {
  britain: { text: "O império africano da Grã-Bretanha: o Egito (ocupado em 1882) e o Sudão, a África Oriental, o Cabo e as repúblicas bôeres (tomadas na guerra de 1899–1902), as Rodésias e, no oeste, a Nigéria, a Costa do Ouro, Serra Leoa e a Gâmbia.", facts: s => latest('br', s) },
  france: { text: "O da França: a Argélia (a partir de 1830), a Tunísia e o Marrocos; a África Ocidental Francesa e a África Equatorial, governadas de Dacar e Brazzaville; Madagascar (1896).", facts: s => latest('fr', s) },
  others: { text: "As outras potências: o Estado Livre do Congo de Leopoldo II (belga a partir de 1908); o Togo, o Camarões, o Sudoeste Africano e a África Oriental da Alemanha; Angola, Moçambique e a Guiné de Portugal; a Eritreia, a Somalilândia e a Líbia da Itália; o Saara e a Guiné da Espanha.", facts: s => latest('ot', s) },
  independent: { text: "Etiópia e Libéria, os dois Estados africanos ainda independentes em 1914. A Libéria foi fundada por afro-americanos libertos (independente em 1847); a Etiópia derrotou a Itália em Adwa em 1896.", facts: () => [['Adwa', "1º de março de 1896"], ["Libéria", "independente em 1847"]] },
  colonized: { text: "Toda peça sob domínio europeu, qualquer que fosse a potência que a controlava.", facts: s => [['year', `${Math.round(M.afrYear(s.c, 1))}`]] },
  kept: { text: "Os Estados que mantiveram a independência. A Etiópia a conquistou em batalha; a Libéria a manteve, embora tenha perdido terras de fronteira para a Grã-Bretanha e a França.", facts: () => [["Etiópia", "Menelik II"], ["Libéria", "Monróvia"]] },
  afrplaces: { text: "O Canal de Suez (1869), que tornou o Egito vital para a Grã-Bretanha; os diamantes de Kimberley (1871); Adwa (1896); Fachoda (1898), onde expedições britânica e francesa se encontraram no Nilo e a França recuou.", facts: s => { const e = M.afrEvent(M.afrYear(s.c)); return [['latest', e ? `${e.y}: ${e.text}` : '—']]; } },
  resistance: { text: "Resistência na África: guerra direta, Estados fortes o bastante para vencer e movimentos de profecia religiosa.", facts: s => { const r = M.resistNow(M.afrYear(s.c, 1)); return r ? [[`${r.y}`, r.name], ['', r.text]] : [['from', `${M.AFR.resFrom}`]]; } },
  econ: { text: "O motivo econômico: a indústria precisava de matérias-primas (algodão, borracha, óleo de palma, minerais), de mercados para seus produtos e de lugares para investir.", facts: () => [['in', "algodão, borracha, óleo de palma, minérios"], ['out', "tecido, trilhos, máquinas"]] },
  ideas: { text: "O motivo ideológico: missões e escolas, a “missão civilizadora” e a afirmação do darwinismo social de que os fortes devem governar os fracos.", facts: () => [["Spencer", `“sobrevivência do mais apto”, ${M.IDEAS.spencer.y}`], ["Kipling", `${M.IDEAS.kipling.what}, ${M.IDEAS.kipling.y}`]] },
  nation: { text: "Nacionalismo e rivalidade: as colônias como prestígio e as estações de carvão e bases navais para as marinhas a vapor.", facts: () => [['rivals', "Grã-Bretanha, França, Alemanha, Itália, Rússia, EUA, Japão"]] },
  tools: { text: "Os meios, não um motivo: navios a vapor, quinino contra a malária, fuzis de carregamento pela culatra e a metralhadora Maxim tornaram a conquista rápida e barata para os conquistadores.", facts: () => [["quinino isolado", `${M.IDEAS.quinine}`], ["metralhadora Maxim", `${M.IDEAS.maxim}`]] },
  share: { text: "Terra ocupada ou controlada por europeus e seus descendentes, em porcentagem da superfície terrestre do mundo (números de Fieldhouse, citados por Headrick). As Américas contam, por serem terras colonizadas por europeus.", facts: () => M.LANDSHARE.map(([y, p]) => [`${y}`, `${p}%`]) },
  britishasia: { text: "A Índia Britânica, anexada pedaço por pedaço pela Companhia das Índias Orientais a partir de 1757 e governada pela Coroa a partir de 1858; Ceilão, Birmânia, Malásia, Singapura e o norte de Bornéu.", facts: s => { const e = M.asiaEvent(M.asiaYear(s.c)); return [['year', `${Math.round(M.asiaYear(s.c))}`], ['latest', e ? `${e.y}: ${e.text}` : '—']]; } },
  indochina: { text: "A Indochina Francesa: Cochinchina (1862), Camboja (1863), Anam e Tonquim (1883–1885), reunidos em união em 1887; Laos acrescentado em 1893.", facts: () => [["Saigon", '1859'], ['union', '1887'], ["Laos", '1893']] },
  otherasia: { text: "As Índias Orientais Holandesas (Java a partir de 1830, as ilhas exteriores até 1908); a Ásia Central russa (décadas de 1850–1880) e o Amur (1858–1860); Taiwan (1895) e a Coreia (1910) do Japão; as Filipinas americanas (1898).", facts: () => [["Guerra de Java", '1825–1830'], ["Tasquente", '1865'], ['Taiwan', '1895'], ["Coreia", '1910']] },
  iberian: { text: "Os antigos impérios: as Filipinas da Espanha (a partir de 1571), perdidas para os Estados Unidos em 1898, e o Timor de Portugal.", facts: () => [["Manila", '1571–1898']] },
  asiaplaces: { text: "Plassey (1757), Singapura (1819), Hong Kong (1842), Meerut, onde a revolta de 1857 começou, Saigon (1859), Tasquente (1865), Seul (1910).", facts: s => [['year', `${Math.round(M.asiaYear(s.c))}`]] },
  exports: { text: "Economias exportadoras: regiões que se especializaram em produzir em massa uma ou duas matérias-primas para os países industriais e compravam produtos acabados com os lucros.", facts: s => { const e = M.exportNow(s.c); return e ? [[e.name, e.where]] : [['now', "produtos acabados voltando"]]; } },
  core: { text: "O núcleo industrial: a Grã-Bretanha, a Europa ocidental e o norte dos Estados Unidos, onde estavam as fábricas.", facts: () => [["Reino Unido, 1880", `${M.mfgAt('uk', 1880)}% da manufatura mundial`], ["EUA, 1900", `${M.mfgAt('us', 1900)}%`]] },
  goods: { text: "Produtos acabados voltando: tecido feito à máquina, trilhos e locomotivas, máquinas e armas.", facts: () => [["Índia, 1750", `${M.mfgAt('india', 1750)}% da manufatura mundial`], ["Índia, 1900", `${M.mfgAt('india', 1900)}%`]] },
  ...Object.fromEntries(['cotton', 'rubber', 'palm', 'sugar', 'wheat', 'guano', 'minerals'].map(k => [k, { text: `${exp(k).name[0].toUpperCase() + exp(k).name.slice(1)}: desde ${exp(k).where}.`, facts: () => [['from', exp(k).where]] }])),
  yangtze: { text: "A esfera de influência da Grã-Bretanha, por volta de 1898: o vale do Yangtzé, a região mais rica da China, com Hong Kong e seus Novos Territórios e Weihaiwei.", facts: () => [['from', '1898']] },
  frsphere: { text: "A esfera da França: as províncias do sul vizinhas da Indochina e o porto arrendado de Guangzhouwan.", facts: () => [['from', '1897–1898']] },
  otsphere: { text: "Shandong da Alemanha (Qingdao arrendada em 1898), a Manchúria da Rússia (Port Arthur arrendado em 1898), Fujian do Japão; e Taiwan, colônia japonesa desde 1895.", facts: () => [['Taiwan', '1895'], ['spheres', '1898']] },
  opium: { text: "A rota do ópio: cultivado sob o monopólio da Companhia das Índias Orientais em Bengala, leiloado em Calcutá, contrabandeado para a China por comerciantes particulares.", facts: s => { const y = M.chinaYear(s.c), o = M.opiumAt(y); return [['year', `${Math.round(y)}`], ["caixas por ano", o ? `about ${n(Math.round(o / 500) * 500)}` : "comércio legal a partir de 1858–1860"]]; } },
  silver: { text: "A prata: antes fluía para a China para pagar o chá; na década de 1830, o ópio a fez fluir para fora, e seu preço em moedas de cobre subiu, prejudicando os camponeses que pagavam impostos em prata.", facts: () => [['1830s', "prata saindo da China"]] },
  chests: { text: `Caixas de ópio importadas por ano, uma caixa desenhada para cada mil: cerca de ${n(M.OPIUM[0][1])} em ${M.OPIUM[0][0]}, ${n(M.OPIUM[1][1])} na década de 1820, ${n(M.OPIUM[2][1])} por volta de ${M.OPIUM[2][0]}. Em ${M.LIN.y}, Lin Zexu destruiu ${n(M.LIN.chests)}.`, facts: s => { const o = M.opiumAt(M.chinaYear(s.c)); return [['now', o ? `cerca de ${n(Math.round(o / 500) * 500)} por ano` : "destruição e guerra, 1839–1842"]]; } },
  ports: { text: "Portos de tratado: Guangzhou, Xiamen, Fuzhou, Ningbo e Xangai (1842); Tianjin, Hankou e outros pelos tratados de 1858–1860. Os estrangeiros viviam ali sob suas próprias leis.", facts: s => [['open', `${M.PORTS.filter(p => p.y <= M.chinaYear(s.c)).length} de ${M.PORTS.length} mostrados`]] },
  taiping: { text: "A Rebelião Taiping (1850–1864), liderada por Hong Xiuquan, que se julgava irmão mais novo de Jesus: talvez 20 milhões ou mais morreram. Ela manteve Nanquim a partir de 1853.", facts: () => [['years', '1850–1864'], ['capital', "Nanquim"]] },
  atl: { text: "Europeus para as Américas: para os Estados Unidos acima de tudo, e para o Canadá, a Argentina e o Brasil.", facts: () => [['millions', `${M.CIRCUITS[0].lo}–${M.CIRCUITS[0].hi}`]] },
  south: { text: "Indianos e chineses do sul para o Sudeste Asiático, a orla do oceano Índico e o Pacífico Sul: para minas, plantações e portos.", facts: () => [['millions', `${M.CIRCUITS[1].lo}–${M.CIRCUITS[1].hi}`]] },
  north: { text: "Asiáticos do nordeste e russos para a Manchúria, a Sibéria e a Ásia Central, muitas vezes pelas novas ferrovias.", facts: () => [['millions', `${M.CIRCUITS[2].lo}–${M.CIRCUITS[2].hi}`]] },
  bound: { text: "Trabalho forçado: indianos contratados, trabalhadores chineses contratados, condenados britânicos.", facts: () => M.BOUND.map(b => [b.name, `para ${b.to}, ${b.y0}–${b.y1}`]) },
  enclaves: { text: "Enclaves étnicos: bairros e comunidades onde os migrantes mantinham sua língua, comida, fé e associações.", facts: () => M.ENCLAVES.map(p => [p.name, `desde cerca de ${p.y}`]) },
  limits: { text: "Restrições das sociedades receptoras: a Lei de Exclusão de Chineses dos EUA (1882) e a política da Austrália Branca (1901).", facts: () => M.LIMITS.map(p => [p.name, `${p.y}`]) },
  line: { text: `A era imperial numa só linha, ${M.CAUSE.from}–${M.CAUSE.to}.`, facts: s => [['year', `${Math.floor(M.causeYear(s.c))}`]] },
  row0: { text: "Indústria e comércio: a máquina a vapor, os canais, os navios frigoríficos, os portos de tratado.", facts: () => M.EVENTS.filter(e => e.row === 0).map(e => [`${e.y}`, e.name]) },
  row1: { text: "Império e resistência: conquistas, conferências e as respostas a elas.", facts: () => M.EVENTS.filter(e => e.row === 1).map(e => [`${e.y}`, e.name]) },
  row2: { text: "Pessoas em movimento: condenados, trabalhadores contratados, emigrantes da fome e as leis que os barraram.", facts: () => M.EVENTS.filter(e => e.row === 2).map(e => [`${e.y}`, e.name]) },
  causes: { text: "Cada arco liga uma causa ao seu efeito: Plassey à Guerra do Ópio e à revolta de 1857, a revolta ao Raj, a Guerra do Ópio aos portos de tratado e às esferas de influência, a máquina a vapor a Suez e aos navios frigoríficos, Suez à Conferência de Berlim e a Adwa.", facts: () => M.EVENTS.filter(e => e.cause >= 0).map(e => [M.EVENTS[e.cause].name, e.name]) },
};
