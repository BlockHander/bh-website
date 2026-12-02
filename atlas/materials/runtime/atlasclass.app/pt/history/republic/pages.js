// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, mapP } from './world.js';

const n = x => x.toLocaleString('en-US');
const mil = x => (x / 1e6).toFixed(1);
const row = cells => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
const [jackson24, adams24, crawford24, clay24] = M.E1824;
const census = y => M.CENSUS.find(r => r[0] === y);
const turnout = y => M.TURNOUT.find(r => r[0] === y)[1];
const rail = y => n(M.RAIL.find(r => r[0] === y)[1]);
const imm = k => n(M.IMMIG[k][1]);
const alc = y => M.ALCOHOL.find(r => r[0] === y)[1];
const cot = y => n(M.COTTON.find(r => r[0] === y)[1] * 1000);
const tr = (y, c) => M.TRAVEL.find(r => r[0] === y)[1][c];

export const PAGES = [
  {
    kicker: "Período 4", title: "A república inicial", sub: '1800–1848',
    body: `
      <p class="lede">Entre a eleição de Jefferson, em 1800, e o fim da guerra com o México, em 1848, os Estados Unidos passaram de ${M.statesIn(1800)} estados para ${M.statesIn(1848)}, de ${mil(M.POP[1800])} milhões de habitantes para ${mil(M.POP[1850])} milhões (pelo censo de 1850) e de uma república governada por cavalheiros para uma democracia de massas para homens brancos.</p>
      <p>A figura avança o relógio de 1800 a 1848. O <b>vermelho</b> são os Estados Unidos: estados em relevo, territórios mais baixos. O <b>azul</b> é a Espanha e, depois de 1821, o México. O cinza é a terra que não pertence a nenhuma das duas nações isoladamente: o Território do Oregon, ocupado em conjunto com a Grã-Bretanha desde 1818, e a República do Texas, 1836–45.</p>
      <p>Três grandes mudanças atravessam o período, e o College Board o organiza em torno delas:</p>
      <table class="data">
        <tr><th>conceito-chave</th><th>o que mudou</th></tr>
        ${row(["4.1 democracia e cultura", "o voto de todos os homens brancos adultos substituiu as exigências de propriedade; partidos de massa; uma cultura nacional; reavivamento religioso e movimentos de reforma"])}
        ${row(["4.2 a revolução do mercado", "estradas, canais, barcos a vapor, ferrovias e fábricas ligaram as fazendas a mercados distantes e transformaram o trabalho, a família e a região"])}
        ${row(["4.3 expansão e escravidão", "a nação se espalhou pelo continente, e cada novo território reabria a questão da escravidão"])}
      </table>
      <p>O período nasceu do anterior. A Constituição de 1787 deixara em aberto quão forte o governo federal deveria ser, e os partidos da década de 1790, os federalistas de Hamilton e os republicanos de Jefferson, se dividiram em torno de um banco nacional, das tarifas e da Grã-Bretanha contra a França. A Ordenança do Noroeste abrira a região de Ohio, e as nações indígenas ali e no Sul continuaram a resistir ao povoamento. A Revolução Haitiana (1791–1804) assustou os escravistas e, ao custar um exército à França, ajudou a convencer Napoleão a vender a Louisiana.</p>
      <table class="data">
        <tr><th>ano</th><th>terra adquirida</th><th>de quem</th></tr>
        ${M.ACQ.slice(1).map(a => row([a.year, a.name, a.from])).join('')}
      </table>
      <p>A expansão não foi o preenchimento de terra vazia. Ela tomou as terras natais de nações indígenas, por tratado, guerra e remoção, e levou a escravidão para o oeste junto com o algodão. Em 1848, as questões que o período resolveu, quem podia votar, como a economia cresceria, até onde a nação chegaria, tinham tornado inevitável a que ele não conseguiu resolver, a escravidão nos territórios.</p>`,
    cam: { target: mapP('na', -93, 37), az: 0, el: 62, dist: 68 }, lit: 'us', look: {}, scene: 'cover',
    fig: "Os Estados Unidos, 1800–1848",
  },
  {
    kicker: '4.2', title: "A ascensão dos partidos políticos e a era de Jefferson", sub: '1800–1815',
    body: `
      <p class="lede">A eleição de 1800 passou o poder de um partido a outro sem violência: os federalistas deixaram o cargo e os democratas-republicanos de Jefferson o assumiram. Jefferson chamou isso de revolução.</p>
      <p>Jefferson e seu candidato a vice, Aaron Burr, empataram com 73 votos eleitorais cada, e a Câmara escolheu Jefferson na 36ª votação, em fevereiro de 1801. A <b>Décima Segunda Emenda</b> (1804) passou então a dar aos delegados votos separados para presidente e vice-presidente.</p>
      <table class="data">
        <tr><th></th><th>Federalistas</th><th>Democratas-republicanos</th></tr>
        ${row(['leaders', "Hamilton, John Adams, John Marshall", "Jefferson, Madison, Monroe"])}
        ${row(["Constituição", "interpretação ampla: poderes implícitos", "interpretação estrita: direitos dos estados"])}
        ${row(['economy', "um banco nacional, tarifas, comércio e manufatura", "uma república agrária de agricultores independentes"])}
        ${row(['abroad', "mais próximos da Grã-Bretanha", "mais próximos da França"])}
        ${row(['strength', "Nova Inglaterra, comerciantes", "o Sul e o Oeste, agricultores"])}
      </table>
      <p>No cargo, Jefferson reduziu o exército, a marinha e a dívida nacional e acabou com o imposto sobre o uísque, mas manteve o banco nacional. Os federalistas ficaram com os tribunais. O presidente da Suprema Corte, <b>John Marshall</b> (1801–35), fez da Corte a juíza final do que a Constituição significa e colocou a lei federal acima da lei estadual:</p>
      <table class="data">
        <tr><th>caso</th><th>decisão</th></tr>
        ${row(["<i>Marbury v. Madison</i> (1803)", "a Corte pode anular uma lei do Congresso: controle judicial de constitucionalidade"])}
        ${row(["<i>Fletcher v. Peck</i> (1810)", "um estado não pode cancelar um contrato: primeira lei estadual anulada"])}
        ${row(["<i>McCulloch v. Maryland</i> (1819)", "o Congresso pode criar um banco (poderes implícitos); um estado não pode tributá-lo"])}
        ${row(["<i>Dartmouth College v. Woodward</i> (1819)", "o estatuto de uma corporação é um contrato que os estados devem respeitar"])}
        ${row(["<i>Gibbons v. Ogden</i> (1824)", "o Congresso, e não Nova York, regula o comércio interestadual"])}
      </table>
      <p>A <b>Compra da Louisiana</b> (1803) adquiriu da França cerca de ${n(M.LP.area)} milhas quadradas por cerca de ${M.ACQ[1].price}, menos de três centavos por acre. Jefferson queria Nova Orleans, a saída para a produção dos agricultores do oeste; Napoleão, com seu exército derrotado no Haiti e a guerra com a Grã-Bretanha a caminho, vendeu tudo. Jefferson duvidava de que a Constituição o permitisse, mas aceitou. O Corpo de Descoberta de <b>Lewis e Clark</b> (1804–06), guiado em parte pela mulher shoshone <b>Sacagawea</b>, mapeou o Missouri e o Columbia e encontrou dezenas de nações indígenas: exploração a serviço do controle. Zebulon Pike explorou o Sudoeste (1806–07).</p>
      <p>Os partidos também discutiam a guerra na Europa. Jefferson combateu os estados da Barbária (1801–05) para proteger o comércio americano. Quando a Grã-Bretanha e a França apreendiam navios americanos e a Grã-Bretanha recrutava marinheiros à força (o caso <i>Chesapeake</i>–<i>Leopard</i>, 1807), sua <b>Lei do Embargo</b> (dezembro de 1807) suspendeu todas as exportações. Ela prejudicou a Nova Inglaterra muito mais que a Grã-Bretanha, reviveu os federalistas e foi substituída em 1809 pela Lei de Não Intercurso e, em 1810, pelo Projeto de Lei n.º 2 de Macon.</p>`,
    cam: { target: mapP('na', -103, 42), az: 0, el: 56, dist: 56 }, lit: 'purchase', look: { lc: 1 }, scene: 'lc',
    fig: "A Compra e o Corpo de Descoberta",
  },
  {
    kicker: '4.3', title: "Política e interesses regionais", sub: "o Sistema Americano e o Compromisso do Missouri",
    body: `
      <p class="lede">Depois da Guerra de 1812, os republicanos adotaram boa parte do programa dos federalistas. Mas um plano econômico nacional ajudava algumas regiões mais que outras, e a escravidão no Oeste as dividia mais que tudo.</p>
      <p>O <b>Sistema Americano</b> de Henry Clay tinha três partes: uma <b>tarifa</b> protecionista (a Tarifa de 1816) para proteger a manufatura do Norte; um <b>Segundo Banco dos Estados Unidos</b> (fundado em ${M.BANK2.chartered} por ${M.BANK2.years} anos) para uma moeda estável; e <b>melhorias internas</b> financiadas pelo governo federal, estradas e canais, para levar os alimentos do oeste para o leste e as mercadorias do leste para o oeste. Madison vetou o Projeto de Bônus para melhorias internas em 1817 por motivos constitucionais, embora o dinheiro federal já tivesse construído a Estrada Nacional.</p>
      <table class="data">
        <tr><th>região</th><th>economia</th><th>queria</th></tr>
        ${row(["Nordeste", "comércio, depois manufatura", "tarifas altas; um banco nacional"])}
        ${row(["Sul", "algodão e outros produtos básicos para exportação", "tarifas baixas (elevavam o preço dos produtos e convidavam a retaliação contra o algodão); escravidão protegida"])}
        ${row(["Oeste (vale do Ohio e além)", "grãos e gado para o mercado", "melhorias internas; terra pública barata; crédito fácil"])}
      </table>
      <p>O interesse regional podia pesar mais que a lealdade nacional. Os federalistas da Nova Inglaterra, irritados com a guerra, reuniram-se na <b>Convenção de Hartford</b> (1814–15) e propuseram emendas constitucionais para proteger sua região, como exigir dois terços do Congresso para declarar guerra ou admitir estados. A guerra terminou como eles relatavam, e o partido nunca se recuperou. Com um só partido restante, a presidência de Monroe (1817–25) foi chamada de <b>Era dos Bons Sentimentos</b>: em 1820 ele ganhou ${M.E1820.monroe} de ${M.E1820.total} votos eleitorais. O Pânico de 1819, quando o Segundo Banco cobrou empréstimos após um boom de terras, mostrou até onde iam esses sentimentos.</p>
      <p>Em 1819, o Missouri pediu para entrar como estado escravista. O deputado James Tallmadge, de Nova York, propôs proibir a importação de mais pessoas escravizadas para o Missouri e libertar aos 25 anos os que nascessem ali. A proposta passou na Câmara, onde o Norte, mais populoso, tinha mais cadeiras, e fracassou no Senado, onde cada estado tinha dois votos; no fim de 1819 havia ${M.FREE_1819.length} estados livres e ${M.SLAVE_1819.length} escravistas. O <b>Compromisso do Missouri</b> (1820) admitiu o <b>Maine</b> como estado livre e o <b>Missouri</b> como estado escravista e proibiu a escravidão no restante da Compra da Louisiana ao norte de <b>36°30′</b>.</p>
      <p>O compromisso manteve o equilíbrio, mas apenas adiou a briga. Jefferson escreveu que a questão, “como um sino de incêndio na noite, me despertou e me encheu de terror”, e que com a escravidão “temos o lobo pela orelha, e não podemos nem segurá-lo, nem soltá-lo com segurança”.</p>`,
    cam: { target: mapP('na', -88, 38.5), az: 0, el: 56, dist: 56 }, lit: 'line', look: { mo: 1 }, scene: 'mo',
    fig: "O Compromisso do Missouri, 1820–21",
  },
  {
    kicker: '4.4', title: "Os Estados Unidos no cenário mundial", sub: "a Guerra de 1812 e a Doutrina Monroe",
    body: `
      <p class="lede">A jovem república tentou comerciar com um mundo em guerra, reivindicar o continente e manter a Europa fora do hemisfério. Lutou contra a Grã-Bretanha até o empate, tomou a Flórida da Espanha e mandou a Europa ficar de fora.</p>
      <p><b>Causas da Guerra de 1812.</b> A Grã-Bretanha apreendia navios americanos que comerciavam com a França e recrutava à força milhares de marinheiros americanos. No Noroeste, os irmãos shawnee <b>Tecumseh</b> e <b>Tenskwatawa</b> (o Profeta) formaram uma confederação para impedir a venda de terras indígenas; os americanos culparam as armas britânicas por isso, e William Henry Harrison atacou a aldeia deles em <b>Tippecanoe</b> (1811). Os <b>War Hawks</b> (falcões da guerra) do oeste e do sul no Congresso, liderados por Henry Clay e John C. Calhoun, também cobiçavam o Canadá. O Congresso declarou guerra em ${M.WAR.declared}; os federalistas da Nova Inglaterra votaram contra.</p>
      <p><b>A guerra.</b> As invasões do Canadá fracassaram. Oliver Hazard Perry venceu no <b>Lago Erie</b> (1813), e Harrison venceu no <b>Thames</b>, onde Tecumseh foi morto. No Sul, Andrew Jackson derrotou os creeks Red Stick em <b>Horseshoe Bend</b> (1814) e tomou da nação Creek cerca de 23 milhões de acres no Tratado de Fort Jackson. Em agosto de 1814, os britânicos incendiaram Washington, mas foram detidos em Baltimore (<b>Fort McHenry</b>, onde Francis Scott Key escreveu “The Star-Spangled Banner”) e em <b>Plattsburgh</b>. O <b>Tratado de Gante</b> (${M.WAR.ghent}) restaurou as fronteiras anteriores à guerra. As notícias viajavam devagar: Jackson venceu a <b>Batalha de Nova Orleans</b> duas semanas depois.</p>
      <p><b>Resultados:</b> uma onda de nacionalismo; um herói, Jackson; o fim dos federalistas; o início da manufatura enquanto o comércio estava cortado; e o fim do apoio britânico à resistência indígena a leste do Mississippi.</p>
      <table class="data">
        <tr><th>ano</th><th>diplomacia</th></tr>
        ${row(['1817', "Acordo Rush–Bagot: sem navios de guerra nos Grandes Lagos"])}
        ${row(['1818', "Convenção de 1818: fronteira no paralelo 49° até as Montanhas Rochosas; Oregon sob domínio conjunto com a Grã-Bretanha"])}
        ${row(['1819', "Tratado Adams–Onís: a Espanha cede a Flórida (Jackson a invadira na Primeira Guerra Seminole, 1817–18) e uma fronteira é traçada até o Pacífico"])}
        ${row(['1823', "Doutrina Monroe"])}
      </table>
      <p>Quando as colônias da Espanha conquistaram a independência (o México em 1821), o secretário de Estado <b>John Quincy Adams</b> redigiu a <b>Doutrina Monroe</b> (dezembro de 1823): as Américas estavam fechadas a nova colonização europeia, e os Estados Unidos ficariam fora dos assuntos da Europa. Na época, só a marinha britânica poderia fazê-la valer, mas ela se tornou a base das reivindicações dos EUA de influência no hemisfério. Os mesmos objetivos impulsionaram a ação militar contra as nações indígenas, das Guerras Seminoles na Flórida (1817–18, 1835–42) à remoção, e a busca por comércio, do Mediterrâneo à China.</p>`,
    cam: { target: mapP('na', -80.5, 37.5), az: 0, el: 52, dist: 48 }, lit: 'battles', look: { war: 1 }, scene: 'war',
    fig: "A Guerra de 1812",
  },
  {
    kicker: '4.5', title: "Revolução do mercado: industrialização", sub: "estradas, canais, ferrovias e fábricas",
    body: `
      <p class="lede">Em 1800, a maioria dos americanos produzia a maior parte do que comia e vestia. Por volta de 1850, estradas, canais, barcos a vapor e ferrovias levavam suas colheitas a mercados distantes e traziam de volta produtos de fábrica: uma <b>revolução do mercado</b>.</p>
      <p>Os <b>empresários</b> organizaram a produção. Samuel Slater construiu a primeira fábrica de fiação movida a água bem-sucedida, em Rhode Island (1790), a partir de projetos britânicos que memorizara. Francis Cabot Lowell e os Boston Associates reuniram fiação e tecelagem sob o mesmo teto em Waltham (${M.MILL.waltham}) e depois construíram a cidade fabril de Lowell (${M.MILL.lowell}).</p>
      <table class="data">
        <tr><th>inovação</th><th>quem, quando</th></tr>
        ${row(["maquinário têxtil", "Slater (1790); o tear mecânico em Waltham (1814)"])}
        ${row(["máquinas a vapor", "o barco a vapor <i>Clermont</i>, de Fulton (1807); barcos a vapor no Mississippi desde 1811"])}
        ${row(["peças intercambiáveis", "promovidas por Eli Whitney para mosquetes; alcançadas nos arsenais federais de Springfield e Harpers Ferry"])}
        ${row(["invenções agrícolas", "ceifadeira mecânica de McCormick (1831); arado de aço de Deere (1837)"])}
        ${row(["o telégrafo", "linha de Morse, de Washington a Baltimore (1844)"])}
      </table>
      <p><b>Transportes.</b> A <b>Estrada Nacional</b>, financiada pelo governo federal, chegou a Wheeling vinda de Cumberland, Maryland, em 1818. O estado de Nova York construiu o <b>Canal Erie</b> (inaugurado em ${M.ERIE.opened}): ${M.ERIE.miles} milhas de Albany a Buffalo, ${M.ERIE.locks} eclusas, cerca de ${M.ERIE.cost}. Ele reduziu o custo de transportar uma tonelada de carga entre Buffalo e Nova York de cerca de $${M.ERIE.before} para cerca de $${M.ERIE.after} e fez da cidade de Nova York o porto da nação. Outros estados correram para copiá-lo. As ferrovias vieram em seguida: a Baltimore e Ohio foi fundada em 1827, e os trilhos passaram de ${rail(1830)} milhas em 1830 para ${rail(1840)} em 1840 e ${rail(1850)} em 1850.</p>
      <table class="data">
        <tr><th>dias de Nova York até</th><th>1800</th><th>1830</th><th>1857</th></tr>
        ${["Charleston", "Nova Orleans", "Chicago"].map(c => row([c, tr(1800, c), tr(1830, c), tr(1857, c)])).join('')}
      </table>
      <p><b>A lei e o governo</b> ajudaram. Os estados concederam estatutos a corporações e construíram ou financiaram canais e ferrovias; <i>Gibbons v. Ogden</i> (1824) anulou o monopólio de barcos a vapor de Nova York; e <i>Charles River Bridge v. Warren Bridge</i> (1837), do presidente da Suprema Corte Taney, decidiu que um estatuto não concede monopólio implícito, favorecendo os novos concorrentes.</p>
      <p>As novas rotas corriam sobretudo de leste a oeste, de modo que ligavam o Norte e o Meio-Oeste mais estreitamente entre si do que qualquer um deles ao Sul, cujos rios levavam o algodão até a costa. Mesmo assim, o algodão do Sul alimentava as fábricas do Norte, e bancos, seguradoras e navios do Norte financiavam e transportavam a colheita: a revolução do mercado uniu as regiões comercialmente ao mesmo tempo que as separava.</p>`,
    cam: { target: [ST.east + 4.6, 0, 0.8], az: 0, el: 46, dist: 70 }, lit: 'canals', look: {}, scene: 'east',
    fig: "A revolução dos transportes",
  },
  {
    kicker: '4.6', title: "Revolução do mercado: sociedade e cultura", sub: "trabalho assalariado, a classe média e o lar",
    body: `
      <p class="lede">A revolução do mercado mudou quem trabalhava, onde e para quem. Mais americanos ganhavam salário produzindo bens para mercados distantes, em vez de viver principalmente de suas próprias fazendas.</p>
      <p>Os primeiros operários de fábrica em grande número foram jovens solteiras de fazendas da Nova Inglaterra: as <b>operárias de Lowell</b>. As empresas as alojavam em pensões com toque de recolher e exigiam presença na igreja, e pagavam salários em dinheiro que muitas enviavam para casa ou poupavam. A semana de trabalho era de cerca de ${M.MILL.hours} horas. Quando as empresas cortaram salários e aumentaram o preço da pensão, as mulheres entraram em greve em ${M.MILL.strikes[0]} e ${M.MILL.strikes[1]}; em ${M.MILL.lflra}, Sarah Bagley e outras fundaram a <b>Lowell Female Labor Reform Association</b> para pedir por petição a jornada de dez horas. Na década de 1840, imigrantes irlandeses as substituíam com salários menores.</p>
      <p>O crescimento da manufatura elevou o padrão de vida de alguns e ampliou as diferenças entre as classes:</p>
      <table class="data">
        <tr><th>classe</th><th>quem</th></tr>
        ${row(["uma pequena elite empresarial rica", "comerciantes, donos de fábricas, banqueiros"])}
        ${row(["uma classe média crescente", "balconistas, lojistas, profissionais liberais, mestres artesãos, agricultores prósperos"])}
        ${row(["uma grande massa de trabalhadores pobres", "operários, diaristas, oficiais que já não podiam se tornar mestres, muitos imigrantes"])}
      </table>
      <p>Os trabalhadores se organizaram: os Partidos dos Trabalhadores na Filadélfia e em Nova York (1828–29) exigiram escolas públicas gratuitas e jornadas menores, e em <i>Commonwealth v. Hunt</i> (1842) o tribunal superior de Massachusetts decidiu que os sindicatos não eram conspirações ilegais.</p>
      <p><b>Migração.</b> Os imigrantes que chegavam por década subiram de ${imm(0)} na década de 1820 para ${imm(1)} na de 1830 e ${imm(2)} na de 1840, a maioria irlandeses e alemães, muitos fugindo da fome irlandesa depois de 1845. A maioria se instalou em cidades do Norte; os católicos entre eles enfrentaram o <b>nativismo</b>, como quando uma multidão incendiou um convento de ursulinas perto de Boston em 1834. Enquanto isso, os americanos se mudavam para o oeste dos Apalaches, construindo cidades ao longo do Ohio e do Mississippi: Cincinnati, Louisville, St. Louis.</p>
      <p><b>Gênero e família.</b> À medida que o trabalho remunerado saía de casa, um ideal de classe média de <b>esferas separadas</b> sustentava que os homens pertenciam ao mundo público do trabalho e da política e as mulheres ao lar privado, onde deviam criar filhos morais e republicanos (o <b>culto da domesticidade</b>). Autoras como Catharine Beecher e Lydia Maria Child (<i>The American Frugal Housewife</i>, 1829) o ensinavam. As famílias de classe média tinham menos filhos. O ideal servia a poucas mulheres da classe trabalhadora, escravizadas ou de fazenda, e algumas mulheres usaram sua pretensão de autoridade moral para entrar na vida pública por meio da reforma.</p>`,
    cam: { target: [ST.mill + 1.5, 1.3, 0.3], az: 14, el: 24, dist: 50 }, lit: 'workers', look: {}, scene: 'mill',
    fig: "Uma fábrica de Lowell, em corte",
  },
  {
    kicker: '4.7', title: "A ampliação da democracia", sub: "da propriedade ao sufrágio masculino branco",
    body: `
      <p class="lede">Em 1800, a maioria dos estados deixava votar apenas os homens que tinham propriedade ou pagavam impostos. Na década de 1840, quase todo homem branco adulto podia votar, e o comparecimento havia triplicado. Nos mesmos anos, as mulheres e a maioria dos homens negros livres continuaram excluídos.</p>
      <p>Os novos estados do oeste entraram na União sem exigências de propriedade, e os estados mais antigos reescreveram suas constituições para abandoná-las: Nova York o fez para os homens brancos em ${M.SUFF.nyWhite}, ao mesmo tempo que elevava para $${M.SUFF.nyBlack} em propriedades a exigência para os homens negros. Em Rhode Island, onde uma carta colonial ainda limitava o voto aos proprietários de terras, o governo rival de Thomas Dorr (a <b>Rebelião de Dorr</b>, 1841–42) fracassou, mas forçou uma nova constituição que ampliou o voto. A Virgínia manteve uma exigência de propriedade até 1851.</p>
      <table class="data">
        <tr><th>excluídos</th><th>como</th></tr>
        ${row(['women', "Nova Jersey, o único estado que havia deixado votar as mulheres proprietárias, acabou com isso em " + M.SUFF.njWomen])}
        ${row(["homens negros livres", "excluídos ou sobrecarregados na maioria dos estados: Nova York (propriedade, 1821), Carolina do Norte (1835), Pensilvânia (" + M.SUFF.paBlack + ')'])}
        ${row(["indígenas, escravizados", "não eram cidadãos"])}
      </table>
      <p>Os eleitores também passaram a ter mais em que votar. Em 1832, todos os estados, exceto a Carolina do Sul, escolhiam os delegados presidenciais por voto popular. O comparecimento dos eleitores aptos subiu de ${turnout(1824)}% em 1824 para ${turnout(1828)}% em 1828 e ${turnout(1840)}% em 1840.</p>
      <p><b>1824 e 1828.</b> Em 1824, quatro democratas-republicanos concorreram. Andrew Jackson liderou com ${jackson24[1]} votos eleitorais e cerca de ${M.E1824_POP[0][1]}% do voto popular, John Quincy Adams teve ${adams24[1]}, William Crawford ${crawford24[1]} e Henry Clay ${clay24[1]}; ninguém teve os ${M.E1824_MAJ} necessários. A Câmara escolheu entre os três primeiros, com um voto por estado, e Clay, presidente da Câmara, apoiou Adams, que venceu com ${adams24[2]} estados. Quando Adams nomeou Clay secretário de Estado, os jacksonianos gritaram “<b>barganha corrupta</b>”. Em 1828, Jackson derrotou Adams por ${M.E1828[0][1]} a ${M.E1828[1][1]}.</p>
      <p><b>Partidos.</b> Martin Van Buren transformou os democratas no primeiro partido de massa moderno: jornais, comitês locais, comícios e lealdade recompensada com cargos (o <b>sistema de espólios</b>, que Jackson defendia como rotatividade nos cargos). As convenções nacionais de nomeação, realizadas pela primeira vez pelo Partido Antimaçônico em 1831, substituíram a escolha de candidatos por caucus do Congresso. Os opositores de Jackson formaram os <b>whigs</b> em meados da década de 1830, e nasceu o <b>Segundo Sistema Partidário</b>, democratas contra whigs. Em 1840, os whigs venceram os democratas em seu próprio jogo com a campanha da “cabana de toras e sidra forte” para William Henry Harrison, que ganhou ${M.E1840[0][1]} votos eleitorais contra ${M.E1840[1][1]}.</p>`,
    cam: { target: [ST.vote - 1.4, 1.1, 0], az: 0, el: 6, dist: 46 }, lit: 'turnout', look: {}, scene: 'vote',
    fig: "O comparecimento eleitoral e as eleições de 1824 e 1828",
  },
  {
    kicker: '4.8', title: "Jackson e o poder federal", sub: "a Guerra do Banco, a anulação, a remoção dos indígenas",
    body: `
      <p class="lede">Andrew Jackson usou a presidência com mais força que qualquer presidente antes dele: para destruir o banco nacional, para enfrentar a Carolina do Sul e para remover as nações do sudeste para o oeste do Mississippi.</p>
      <table class="data">
        <tr><th></th><th>Democratas (Jackson, Van Buren)</th><th>Whigs (Clay, Webster)</th></tr>
        ${row(["banco nacional", "contra: um monstro de privilégios", "a favor: moeda e crédito sólidos"])}
        ${row(['tariffs', 'lower', 'protective'])}
        ${row(["melhorias internas", "pelos estados", "financiadas pelo governo federal (o Sistema Americano)"])}
        ${row(["a presidência", "forte, o tribuno do povo", "mais fraca; chamavam Jackson de “Rei Andrew”"])}
        ${row(['strength', "pequenos agricultores, trabalhadores, o Sul e o Oeste, imigrantes", "negócios, o Norte comercial, reformadores evangélicos"])}
      </table>
      <p><b>A Guerra do Banco.</b> Jackson vetou uma estrada federal dentro do Kentucky (a <b>Maysville Road</b>, 1830) e, em ${M.BANKWAR.veto}, a renovação antecipada do estatuto do Segundo Banco de Nicholas Biddle, chamando-o de monopólio privilegiado. Derrotou Clay em 1832, por ${M.E1832[0][1]} votos eleitorais contra ${M.E1832[1][1]}, e em ${M.BANKWAR.removal} transferiu os depósitos federais para “bancos de estimação” estaduais. O crédito frouxo alimentou um boom de terras; a <b>Circular da Moeda Metálica</b> de Jackson (${M.BANKWAR.specie}) exigiu ouro ou prata para terras públicas, e o <b>Pânico de ${M.BANKWAR.panic}</b> caiu sobre seu sucessor, Van Buren.</p>
      <p><b>Anulação.</b> A <b>Tarifa de 1828</b> (“das Abominações”) irritou a Carolina do Sul. O vice-presidente John C. Calhoun escreveu anonimamente a <i>South Carolina Exposition and Protest</i>, argumentando, como as Resoluções de Kentucky e da Virgínia de Jefferson e Madison, que um estado podia anular uma lei inconstitucional. Em ${M.NULL.ordinance}, a Carolina do Sul anulou as tarifas de 1828 e 1832. Jackson declarou a anulação traição contra a União, e o Congresso aprovou uma <b>Lei da Força</b> e a <b>Tarifa de Compromisso</b> de Clay (${M.NULL.force}), que reduzia as taxas ao longo de dez anos. Os dois lados reivindicaram a vitória.</p>
      <p><b>Remoção dos indígenas.</b> Os colonos da fronteira queriam as terras indígenas, e os cherokees, que tinham língua escrita, jornal e constituição, recusaram-se a deixar a Geórgia. A <b>Lei de Remoção dos Indígenas</b> (${M.REMOVAL_ACT.signed}) passou no Senado por ${M.REMOVAL_ACT.senate.join('–')} e na Câmara por ${M.REMOVAL_ACT.house.join('–')}. Em <i>Cherokee Nation v. Georgia</i> (1831), a Corte chamou os cherokees de “nação dependente doméstica”; em <i>Worcester v. Georgia</i> (1832), decidiu que as leis da Geórgia não tinham força em território cherokee. Jackson não a fez cumprir. Uma minoria assinou o Tratado de New Echota (1835) apesar do protesto do chefe <b>John Ross</b>, e em 1838–39 o exército forçou ${M.CHEROKEE.removed} cherokees a ir para o oeste na <b>Trilha das Lágrimas</b>; ${M.CHEROKEE.died} morreram, segundo uma estimativa da época. Os choctaws, creeks, chickasaws e seminoles também foram removidos. Alguns resistiram pelas armas: os sauks sob Black Hawk (1832) e os seminoles na Segunda Guerra Seminole (1835–42).</p>`,
    cam: { target: mapP('jack', -86.0, 32.6), az: 0, el: 54, dist: 70 }, lit: 'routes', look: {}, scene: 'removal',
    fig: "A remoção dos indígenas e a Guerra do Banco",
  },
  {
    kicker: '4.9', title: "O desenvolvimento de uma cultura americana", sub: "romantismo, transcendentalismo, uma literatura nacional",
    body: `
      <p class="lede">Os americanos se propuseram a criar uma cultura própria e a fizeram com temas americanos, formas europeias e a sensibilidade de suas regiões.</p>
      <p>O <b>romantismo</b>, vindo da Europa, valorizava o sentimento, a natureza, o indivíduo e a crença de que as pessoas e a sociedade podiam ser aperfeiçoadas. Na América, encontrou uma nova nação em busca de sua própria voz.</p>
      <table class="data">
        <tr><th>ano</th><th>quem</th><th>obra</th></tr>
        ${M.WORKS.map(([y, who, w, note]) => row([y, who, `<i>${w}</i>: ${note}`])).join('')}
      </table>
      <p><b>Literatura.</b> Washington Irving e James Fenimore Cooper escreveram lendas americanas e a fronteira; o dicionário de Noah Webster fixou a ortografia americana. Edgar Allan Poe explorou o lado sombrio, um gótico americano. Nathaniel Hawthorne e Herman Melville duvidavam de que as pessoas pudessem ser aperfeiçoadas.</p>
      <p><b>Transcendentalismo.</b> Ralph Waldo Emerson (<i>Nature</i>, 1836) ensinou que a verdade vem da intuição e da natureza, e não da tradição, e instou os americanos à independência intelectual e à autoconfiança. Henry David Thoreau viveu em Walden Pond e foi preso em vez de pagar um imposto que sustentava a escravidão e a Guerra do México (“Civil Disobedience”, 1849). Margaret Fuller editou o periódico do grupo, <i>The Dial</i>, e defendeu a igualdade das mulheres. Seus ideais alimentaram a reforma e comunidades utópicas como Brook Farm.</p>
      <p><b>Arte e arquitetura.</b> Thomas Cole e a <b>Escola do Rio Hudson</b> pintaram a paisagem americana como sublime e nacional; o pintor afro-americano Robert Duncanson trabalhou na mesma tradição. Os edifícios do <b>Renascimento Grego</b>, do Segundo Banco na Filadélfia aos capitólios estaduais e às casas de fazenda, ligavam a república à democracia antiga.</p>
      <p><b>Outras vozes.</b> O francês Alexis de Tocqueville achou os americanos igualitários, dados a formar associações e individualistas (<i>A Democracia na América</i>, 1835). Narrativas de escravizados, como a de Frederick Douglass, estavam entre os livros mais lidos da época. A cultura popular incluía a imprensa de um centavo e o show de menestréis, em que artistas brancos pintados de preto zombavam dos afro-americanos: entretenimento nacional construído sobre o racismo.</p>`,
    cam: { target: [ST.cult + 0.3, 1.1, 0], az: 0, el: 18, dist: 50 }, lit: 'books', look: {}, scene: 'culture',
    fig: "Livros, edifícios e paisagens americanos",
  },
  {
    kicker: '4.10', title: "O Segundo Grande Despertar", sub: "reavivamento e a democratização da religião",
    body: `
      <p class="lede">De cerca de 1800 até a década de 1840, uma onda de reavivamentos protestantes varreu o país: o Segundo Grande Despertar. Ele ensinava que qualquer pessoa podia escolher a salvação e enviava os salvos a aperfeiçoar o mundo.</p>
      <p><b>Causas</b>, nos termos do College Board:</p>
      <table class="data">
        <tr><th>causa</th><th>como alimentou o reavivamento</th></tr>
        ${row(["crenças democráticas e individualistas", "se homens comuns podiam governar, pessoas comuns podiam escolher ser salvas, sem a permissão de um clero erudito"])}
        ${row(["uma resposta ao racionalismo", "contra a razão fria do Iluminismo e o deísmo: religião do coração"])}
        ${row(["a revolução do mercado", "novas cidades, trabalho assalariado e ansiedade com a bebida e a desordem; a nova classe média queria ordem moral"])}
        ${row(["mobilidade social e geográfica", "colonos na fronteira sem igrejas; pregadores itinerantes e reuniões de acampamento chegavam até eles"])}
      </table>
      <p>Na fronteira, as <b>reuniões de acampamento</b> reuniam distritos inteiros por dias de pregação; as estimativas do público em <b>Cane Ridge</b>, Kentucky, em ${M.REVIVAL.caneRidge} variam de ${M.REVIVAL.crowd}. Pregadores itinerantes metodistas como Peter Cartwright e agricultores-pregadores batistas não precisavam de diploma universitário. Os metodistas passaram de ${M.REVIVAL.meth0}% dos frequentadores de igrejas da América em 1776 para ${M.REVIVAL.meth1}% em 1850.</p>
      <p>Nas cidades do oeste de Nova York, varridas por tantos reavivamentos que a região foi chamada de <b>distrito incendiado</b>, <b>Charles Grandison Finney</b> usou “novas medidas”: o banco dos ansiosos, reuniões noite após noite, mulheres rezando em público. Seu sermão intitulado “Sinners Bound to Change Their Own Hearts” (1834) rompeu com o ensino calvinista de que Deus já escolhera os salvos. Seu reavivamento em Rochester (${M.REVIVAL.rochester}) conquistou donos de fábricas, que depois impuseram sobriedade a seus operários.</p>
      <p>As mulheres eram a maioria dos convertidos e dirigiam a maioria das sociedades das igrejas. Os afro-americanos construíram suas próprias igrejas: a <b>Igreja Metodista Episcopal Africana</b> de Richard Allen tornou-se uma denominação em ${M.REVIVAL.ame}, e pregadores como Jarena Lee e Harry Hosier atraíam ouvintes negros e brancos.</p>
      <p>O Despertar também gerou novas religiões. Joseph Smith publicou o Livro de Mórmon em ${M.REVIVAL.bookMormon} e fundou a Igreja de Jesus Cristo dos Santos dos Últimos Dias; expulsos de Nova York, Ohio, Missouri e Illinois (onde Smith foi morto em 1844), os mórmons seguiram Brigham Young até Utah em 1846–47. Os seguidores de William Miller esperavam o retorno de Cristo em 1843–44. Os shakers viviam em comunidades celibatárias. E a convicção de que uma pessoa salva deve combater o pecado deu origem aos movimentos de reforma da página seguinte.</p>`,
    cam: { target: [ST.rev + 1.4, 0.6, -0.8], az: 0, el: 34, dist: 48 }, lit: 'converts', look: {}, scene: 'revival',
    fig: "Uma reunião de acampamento",
  },
  {
    kicker: '4.11', title: "Uma era de reformas", sub: "temperança, abolição, escolas, asilos, direitos das mulheres",
    body: `
      <p class="lede">Inspirados pelo reavivamento e pela fé romântica na perfectibilidade humana, os americanos formaram sociedades voluntárias para mudar o comportamento individual e refazer as instituições, em geral fora do governo.</p>
      <p>A <b>temperança</b> foi a maior. Os americanos com 15 anos ou mais bebiam cerca de ${alc(1830)} galões de álcool puro cada um em 1830; a Sociedade Americana da Temperança (1826) e, depois, os Washingtonians (1840), muitos deles ex-bebedores, pressionavam por promessas de abstinência, e em 1845 o número era ${alc(1845)}.</p>
      <p><b>Antiescravismo.</b> Os estados do Norte haviam abolido a escravidão ou aprovado leis de emancipação gradual (os últimos escravizados de Nova York foram libertados em 1827), de modo que a população negra livre cresceu, mesmo quando os estados restringiam o voto, a escolarização e o assentamento de pessoas negras. A <b>Sociedade Americana de Colonização</b> (1816) propôs enviar negros livres para a África (Libéria); a maioria dos líderes negros livres a rejeitou. O <i>Liberator</i> (1831), de <b>William Lloyd Garrison</b>, exigiu a emancipação imediata, e a <b>Sociedade Antiescravista Americana</b> (1833) inundou o país de petições e panfletos como <i>American Slavery As It Is</i> (1839), de Theodore Weld e das irmãs Grimké. A <b>regra da mordaça</b> da Câmara (1836–44) engavetava sem ler as petições antiescravistas, e multidões atacavam os abolicionistas, matando o editor Elijah Lovejoy (1837). O movimento se dividiu em 1840; o Partido da Liberdade levou a causa para a política. Muito mais nortistas eram antiescravistas do que abolicionistas: opunham-se à expansão da escravidão, não à escravidão onde ela já existia.</p>
      <table class="data">
        <tr><th>reforma</th><th>líderes e marcos</th></tr>
        ${row(["escolas públicas", "Horace Mann, primeiro secretário do Conselho de Educação de Massachusetts (1837): escolas comuns mantidas por impostos"])}
        ${row(["asilos e prisões", "as petições de Dorothea Dix às legislaturas estaduais (a partir de 1843) por hospitais para doentes mentais; penitenciárias"])}
        ${row(["escolas para surdos", "Thomas Gallaudet e Laurent Clerc, Hartford (1817)"])}
        ${row(["ensino superior", "Oberlin (1833): mulheres desde a fundação, estudantes negros desde 1835"])}
        ${row(['utopias', "Brook Farm e Fruitlands (transcendentalistas), os shakers, New Harmony, Oneida (1848)"])}
      </table>
      <p>Os <b>direitos das mulheres</b> nasceram da abolição, onde as mulheres aprenderam a se organizar e a falar e foram mandadas ficar quietas. Barradas do plenário da Convenção Mundial Antiescravista em Londres (1840), Lucretia Mott e Elizabeth Cady Stanton se conheceram ali; com Mary M’Clintock e outras, convocaram a <b>Convenção de Seneca Falls</b> (${M.SENECA.dates}). Sua <b>Declaração de Sentimentos</b>, inspirada na Declaração de Independência, sustentava “que todos os homens e mulheres são criados iguais” e listava as queixas das mulheres: sem voto, sem propriedade no casamento, sem acesso à maioria das universidades e profissões. ${M.SENECA.women} mulheres e ${M.SENECA.men} homens assinaram; a exigência do voto passou por pouco, com o apoio de Frederick Douglass. Com o tempo, surgiram debates sobre restringir os objetivos do movimento às mulheres brancas.</p>`,
    cam: { target: [ST.ref - 0.4, 0.5, 0], az: 0, el: 6, dist: 46 }, lit: 'reforms', look: {}, scene: 'reform',
    fig: "A temperança e as sociedades de reforma",
  },
  {
    kicker: '4.12', title: "Afro-americanos na república inicial", sub: "comunidades, resistência e a luta pela liberdade",
    body: `
      <p class="lede">Os afro-americanos, escravizados e livres, construíram comunidades e estratégias para proteger suas famílias e sua dignidade, resistiram à escravidão e participaram dos esforços políticos para acabar com ela.</p>
      <table class="data">
        <tr><th>censo</th><th>escravizados</th><th>livres</th></tr>
        ${M.CENSUS.map(([y, f, s]) => row([y, n(s), n(f)])).join('')}
      </table>
      <p>O Congresso proibiu a importação de africanos escravizados a partir de ${M.BLACK.importBan}, mas a população escravizada continuou a crescer, por aumento natural, de ${n(census(1800)[2])} em 1800 para ${n(census(1850)[2])} em 1850. A população negra livre também cresceu, sobretudo no Norte e no Alto Sul, à medida que os estados do Norte acabavam com a escravidão e alguns senhores libertavam pessoas.</p>
      <p><b>Comunidades de escravizados.</b> A lei não reconhecia os casamentos dos escravizados, e uma venda podia romper qualquer família, de modo que eles construíram amplas redes de parentesco e davam aos filhos nomes de parentes. Criaram seu próprio cristianismo, reunindo-se em segredo longe dos pregadores dos senhores, cantando spirituals de libertação; alguns, como o estudioso da África Ocidental Omar ibn Said, mantiveram o islamismo. Em Nova Orleans, escravizados e pessoas de cor livres se reuniam aos domingos na Congo Square para negociar, tocar tambores e dançar. A resistência cotidiana, trabalhar devagar, quebrar ferramentas, fugir, era muito mais comum que a revolta.</p>
      <p><b>Rebelião.</b> No Sul, o antiescravismo organizado limitava-se em grande parte a rebeliões de escravizados, todas esmagadas:</p>
      <table class="data">
        <tr><th>ano</th><th>revolta ou conspiração</th></tr>
        ${M.REVOLTS.map(([y, r]) => row([y, r])).join('')}
      </table>
      <p>Os rebeldes de Nat Turner mataram cerca de ${M.BLACK.turnerKilled} brancos antes que a milícia os esmagasse; Turner foi enforcado, dezenas de negros foram mortos em represália, e os estados do Sul endureceram os códigos de escravos, proibiram ensinar escravizados a ler e restringiram os negros livres. Na Nação Cherokee, escravizados se revoltaram em 1842.</p>
      <p><b>Comunidades livres.</b> Os negros livres do Norte fundaram igrejas (a Igreja AME; a African Meeting House de Boston, 1806), escolas, sociedades de ajuda mútua e literárias. Falaram por si mesmos na imprensa: as cartas do comerciante James Forten contra um projeto de lei da Pensilvânia para barrar migrantes negros (1813); o <i>Freedom’s Journal</i> (${M.BLACK.freedomsJournal}), o primeiro jornal de propriedade de negros; o <i>Appeal</i> de David Walker (${M.BLACK.walker}), que incitava os escravizados a resistir; os discursos de Maria Stewart; as convenções nacionais de negros a partir de 1830. A maioria rejeitava a colonização: este era o seu país. Frederick Douglass, que fugiu da escravidão em 1838, tornou-se a voz mais poderosa da abolição.</p>`,
    cam: { target: [ST.blk, 0.4, 0], az: 0, el: 6, dist: 46 }, lit: 'enslaved', look: {}, scene: 'black',
    fig: "Afro-americanos escravizados e livres, 1800–1850",
  },
  {
    kicker: '4.13', title: "A sociedade do Sul na república inicial", sub: "algodão, a expansão da escravidão para o oeste e uma identidade regional",
    body: `
      <p class="lede">O algodão enriqueceu o Sul, levou a escravidão para o oeste e distinguiu a região. Em 1850, ela produzia a maior parte do algodão do mundo com o trabalho de mais de três milhões de escravizados.</p>
      <p>O <b>descaroçador de algodão</b> de Eli Whitney (${M.SOUTH.gin}; patenteado em ${M.SOUTH.patent}) arrancava a fibra das sementes grudentas do algodão de fibra curta, que crescia quase em todo o Sul, muitas vezes mais rápido que à mão. As fábricas britânicas e depois as da Nova Inglaterra compravam tudo o que o Sul conseguia produzir. A produção subiu de cerca de ${cot(1800)} fardos em 1800 para ${cot(1830)} em 1830 e ${cot(1850)} em 1850 (as séries diferem nos totais), e o algodão se tornou a principal exportação do país.</p>
      <p><b>Para o oeste, em busca de terra nova.</b> O tabaco e o algodão esgotaram o solo do Sudeste, de modo que os escravistas transferiram suas plantações para o oeste dos Apalaches, para o fértil <b>Black Belt</b> do Alabama e do Mississippi, o vale do Mississippi, a Louisiana, o Arkansas e o Texas, em terras tomadas das nações removidas. Levaram escravizados consigo e compraram mais do Alto Sul: o <b>tráfico interno de escravos</b> forçou cerca de um milhão de pessoas da Virgínia, de Maryland e das Carolinas a ir para o Sul Profundo entre 1790 e 1860 (as estimativas variam), separando famílias às centenas de milhares. A escravidão cresceu, em vez de se extinguir, como alguns dos fundadores esperavam.</p>
      <table class="data">
        <tr><th>sulistas brancos</th><th></th></tr>
        ${row(['planters', "uma pequena elite (por uma definição comum, donos de 20 ou mais escravizados) que possuía a maioria dos escravizados e a maior parte do poder político"])}
        ${row(["pequenos escravistas", "agricultores que possuíam alguns"])}
        ${row(["pequenos agricultores independentes", "a maioria: não possuía escravizados; plantava alimentos e um pouco de algodão; aspirava a ter terra e escravos"])}
        ${row(["brancos pobres", "arrendatários e trabalhadores em terra pobre"])}
      </table>
      <p>Embora a maioria dos sulistas brancos não possuísse escravizados, a maioria dos líderes do Sul argumentava que a escravidão fazia parte do modo de vida sulista. Passaram de chamá-la de “mal necessário” a defendê-la, com John C. Calhoun (${M.SOUTH.positiveGood}), como um “bem positivo” que civilizava e cuidava dos escravizados: o <b>paternalismo</b>. A raça em comum unia os brancos mais pobres aos fazendeiros.</p>
      <p>Uma <b>identidade regional distinta</b> nasceu da dependência da exportação de produtos básicos (algodão, tabaco, arroz, açúcar): menos cidades, fábricas, ferrovias, escolas e imigrantes que o Norte; uma cultura de honra; igrejas evangélicas que se separariam de suas irmãs do Norte por causa da escravidão em 1844–45. Ainda assim, o algodão do Sul ligava a região às fábricas têxteis, aos bancos e à navegação do Norte, e à Grã-Bretanha.</p>`,
    cam: { target: [ST.south - 0.4, 0.7, 0], az: 0, el: 12, dist: 48 }, lit: 'gin', look: {}, scene: 'south',
    fig: "O descaroçador de algodão; algodão e escravidão, 1800–1850",
  },
  {
    kicker: '4.14', title: "Causalidade no Período 4", sub: "o que causou o quê, 1800–1848",
    body: `
      <p class="lede">A causalidade pergunta por que algo aconteceu e a que isso levou. No Período 4, três motores, a democracia, o mercado e a expansão, não paravam de se estimular uns aos outros, e cada um alimentava o conflito sobre a escravidão.</p>
      <p>A figura estende o período em uma única faixa. Acima dos presidentes, cada arco vai de uma causa a um efeito:</p>
      <table class="data">
        <tr><th>causa</th><th>efeito</th><th>como</th></tr>
        ${row(["descaroçador de algodão (1793)", "Compromisso do Missouri (1820)", "o algodão lucrativo levou a escravidão para o oeste; cada novo estado forçava a questão do equilíbrio"])}
        ${row(["Embargo (1807), Guerra de 1812", "fábricas da Nova Inglaterra (Waltham, 1814)", "sem acesso aos produtos britânicos, os comerciantes investiram capital na manufatura"])}
        ${row(["Segundo Banco autorizado (1816)", "veto ao Banco (1832)", "os jacksonianos viam um monopólio privilegiado; seguiu-se a Guerra do Banco"])}
        ${row(["Specie Circular (1836)", "Pânico de 1837", "exigir ouro e prata na compra de terras apertou o crédito depois de um boom especulativo"])}
        ${row(["Cane Ridge e os reavivamentos (1801–)", "Sociedade Antiescravagista (1833)", "o Segundo Grande Despertar fez da escravidão um pecado a ser combatido agora"])}
        ${row(["Tarifa das Abominações (1828)", "nulificação (1832)", "os fazendeiros da Carolina do Sul viam a tarifa como um imposto pago por eles em favor do Norte"])}
        ${row(["Lei de Remoção dos Índios (1830)", "Trilha das Lágrimas (1838)", "a demanda dos colonos por terra e algodão, e a recusa de Jackson em fazer cumprir <i>Worcester</i>"])}
        ${row(["mulheres barradas em Londres (1840)", "Seneca Falls (1848)", "o abolicionismo ensinou as mulheres a se organizar e mostrou a elas a própria exclusão"])}
      </table>
      <p><b>Causas de longo prazo.</b> A revolução do mercado uniu o Norte e o Meio-Oeste e formou uma classe média nortista cujos valores, sobriedade, escolaridade, trabalho livre, impulsionaram a reforma. O algodão prendeu o Sul à escravidão e ao mercado mundial. O sufrágio masculino branco mais amplo fez dos partidos o caminho para o poder, e os partidos tentaram manter a escravidão fora da pauta; a gag rule mostra como isso se tornou difícil.</p>
      <p><b>Mudança e continuidade.</b> O que mudou: o tamanho da nação, o voto, a economia, a religião. O que continuou: a exclusão das mulheres, dos negros e dos indígenas da democracia; a escravidão, agora maior e mais lucrativa; e a discussão iniciada na década de 1790 sobre o poder federal, do Banco à nulificação.</p>
      <p><b>Rumo ao Período 5.</b> O Texas foi anexado em 1845; a guerra com o México (1846–48) acrescentou a Cessão Mexicana. Se a escravidão poderia seguir a bandeira para aquelas terras, questão que o Compromisso do Missouri apenas adiara, rompeu o Segundo Sistema Partidário e levou à Guerra Civil.</p>`,
    cam: { target: [ST.cause - 1.8, 0.3, -2.6], az: 0, el: 64, dist: 80 }, lit: 'events', look: {}, scene: 'cause',
    fig: "Período 4: causas e efeitos",
  },
];

const yr = y => `${Math.floor(y)}`;
export const PLATES = {
  naland: { text: "A América do Norte fora dos Estados Unidos: a América do Norte britânica ao norte (azul durante a guerra), a Espanha e depois o México ao sul e a oeste.", facts: () => [] },
  us: { text: "Os Estados Unidos: estados elevados, territórios mais baixos. Cresce por compra, tratado, anexação e conquista.", facts: s => { const y = M.coverYear(s.still ? M.STILL.cover : s.c); return [['year', yr(y)], ['states', `${M.statesIn(y)}`], ["última adição", M.lastAcq(y).name]]; } },
  purchase: { text: "A Compra da Louisiana, 1803: a metade oeste da bacia do Mississippi, comprada da França. Quase dobrou o tamanho da nação.", facts: () => [['area', `${n(M.LP.area)} milhas quadradas`], ['price', M.ACQ[1].price], ["por acre", `${M.LP_ACRE.toFixed(1)}¢`]] },
  spain: { text: "O império da Espanha na América do Norte, independente como México desde 1821. Os Estados Unidos tomaram a Flórida da Espanha (1819), e o Texas (1845) e a Cessão Mexicana (1848) do México.", facts: () => [["México independente", '1821']] },
  third: { text: "Terras que nenhuma das nações possuía sozinha: o Território do Oregon, ocupado em conjunto pelos Estados Unidos e pela Grã-Bretanha pela Convenção de 1818 até o Tratado do Oregon de 1846; e a República do Texas, 1836–45.", facts: () => [["Oregon dividido em", '49°, 1846'], ["Anexação do Texas", '1845']] },
  lewis: { text: "O Corpo de Descoberta, liderado por Meriwether Lewis e William Clark: subindo o Missouri, atravessando as Montanhas Rochosas, descendo o Columbia até o Pacífico e voltando.", facts: s => [['now', M.lcStep(s.still ? M.STILL.lc : s.c)], ['out', "maio de 1804"], ['back', "setembro de 1806"]] },
  free: { text: "Estados livres, e a parte da Compra fechada à escravidão ao norte de 36°30′ (exceto o Missouri).", facts: s => [["estados livres", `${M.moCount(s.still ? M.STILL.mo : s.c).free}`]] },
  slave: { text: "Estados escravistas, entre eles o Missouri a partir de 1821, e a Compra ao sul de 36°30′ (Território do Arkansas).", facts: s => [["estados escravistas", `${M.moCount(s.still ? M.STILL.mo : s.c).slave}`]] },
  line: { text: "A linha do Compromisso do Missouri: escravidão proibida na Compra da Louisiana ao norte de 36°30′, exceto no Missouri. Vigorou até a Lei Kansas-Nebraska de 1854.", facts: s => { const c = M.moCount(s.still ? M.STILL.mo : s.c); return [['now', M.moStep(s.still ? M.STILL.mo : s.c)], ["livre · escravista", `${c.free} · ${c.slave}`]]; } },
  senate: { text: "O equilíbrio do Senado: em 1819 a União tinha tantos estados escravistas quanto livres, de modo que o Sul podia barrar no Senado o que o Norte, mais populoso, aprovava na Câmara. A admissão do Maine como estado livre permitiu que o Missouri entrasse como estado escravista, mantendo o equilíbrio.", facts: s => { const c = M.moCount(s.still ? M.STILL.mo : s.c); return [["estados livres", `${c.free}`], ["estados escravistas", `${c.slave}`], ['senators', `${c.free * M.SENATORS} · ${c.slave * M.SENATORS}`]]; } },
  canada: { text: "América do Norte britânica (Alto e Baixo Canadá): as invasões americanas de 1812–13 fracassaram.", facts: () => [] },
  battles: { text: "Batalhas da Guerra de 1812, acendendo-se conforme a guerra as alcança: em vermelho onde os americanos venceram, em azul onde venceram os britânicos.", facts: s => { const y = M.warYear(s.still ? M.STILL.war : s.c), b = M.BATTLES.filter(r => r[0] <= y).pop(); return [['date', M.fmtMonth(y)], ['latest', b ? b[1] : "Tippecanoe, nov. 1811"]]; } },
  fleet: { text: "A frota britânica em 1814: subindo a baía de Chesapeake para incendiar Washington e atacar Baltimore, depois até o Golfo, onde Jackson deteve o exército desembarcado abaixo de Nova Orleans.", facts: () => [["Washington incendiada", "24 de agosto de 1814"], ["Nova Orleans", "8 de janeiro de 1815"]] },
  eastland: { text: "O leste dos Estados Unidos, do Atlântico ao Mississippi.", facts: () => [] },
  roads: { text: "A Estrada Nacional, iniciada em Cumberland, Maryland, em 1811: financiada pelo governo federal, chegou a Wheeling, no Ohio, em 1818 e seguiu pelo estado de Ohio.", facts: s => [['year', yr(M.eastYear(s.still ? M.STILL.east : s.c))]] },
  canals: { text: "Canais: o Erie (1825) ligou os Grandes Lagos ao Hudson e a Nova York; Ohio e Pensilvânia construíram os seus para competir.", facts: () => [["Canal Erie", `${M.ERIE.miles} mi, ${M.ERIE.locks} eclusas`], ["frete por tonelada", `US$${M.ERIE.before} → cerca de US$${M.ERIE.after}`]] },
  rails: { text: "Ferrovias: a Baltimore and Ohio (autorizada em 1827) e a Charleston and Hamburg (136 milhas, 1833) estão entre as primeiras.", facts: () => M.RAIL.map(([y, mi]) => [`${y}`, `${n(mi)} mi`]) },
  wire: { text: "A linha telegráfica de Morse de Washington a Baltimore, 1844: as notícias agora viajavam mais rápido que as pessoas.", facts: () => [["primeira mensagem", "24 de maio de 1844"]] },
  steam: { text: "Barcos a vapor: o Clermont, de Robert Fulton, foi de Nova York até Albany pelo Hudson em 1807, e a partir de 1811 barcos a vapor subiam e desciam o Ohio e o Mississippi, levando as safras do oeste rio abaixo e trazendo mercadorias de volta contra a corrente.", facts: () => M.RIVERS.map(([r, y]) => [r, `from ${y}`]) },
  cities: { text: "Cidades nas rotas. Nova York, na foz do comércio do Canal Erie, tornou-se o maior porto da nação; Chicago, Cincinnati e Buffalo cresceram com o tráfego do oeste.", facts: () => [["Nova York → Chicago, 1800", `${tr(1800, "Chicago")} days`], ['1830', `${tr(1830, "Chicago")} days`], ['1857', `${tr(1857, "Chicago")} days`]] },
  railboard: { text: "Milhas de ferrovia em operação.", facts: () => M.RAIL.map(([y, mi]) => [`${y}`, `${n(mi)} mi`]) },
  river: { text: "As quedas do rio Merrimack, conduzidas por canais até as fábricas: Lowell funcionava com energia hidráulica.", facts: () => [] },
  mill: { text: "Uma fábrica de Lowell: de tijolos, com quatro ou mais andares, todas as etapas do algodão bruto ao tecido sob o mesmo teto, o sistema Waltham–Lowell.", facts: () => [["Waltham", `${M.MILL.waltham}`], ["Primeiras fábricas de Lowell", `${M.MILL.lowell}`]] },
  wheel: { text: "A roda-d'água gira um eixo vertical e um eixo de transmissão em cada andar; correias de couro levam a força até cada máquina.", facts: () => [] },
  looms: { text: "As cardas penteiam o algodão, as fiandeiras o torcem em fio e os teares mecânicos o tecem em pano.", facts: () => [] },
  goods: { text: "Algodão entra, tecido sai: fardos de algodão sulista produzido por escravizados chegavam ao térreo, e rolos de tecido pronto saíam pelo alto. As fábricas ligavam os trabalhadores assalariados da Nova Inglaterra aos escravizados do Sul.", facts: s => [['now', M.millStep(s.still ? M.STILL.mill : s.c)]] },
  boarding: { text: "Pensões das empresas: as mulheres viviam sob as regras de uma governanta, com toque de recolher e missa aos domingos.", facts: () => [] },
  workers: { text: "As operárias das fábricas: jovens, solteiras, vindas de fazendas da Nova Inglaterra, trabalhando por salário durante alguns anos.", facts: s => [['now', M.millStep(s.still ? M.STILL.mill : s.c)], ["semana de trabalho", `cerca de ${M.MILL.hours} horas`], ["paralisações (greves)", M.MILL.strikes.join(', ')]] },
  immig: { text: "Imigrantes por década: a maioria foi para cidades do Norte, sobretudo irlandeses e alemães.", facts: () => M.IMMIG.map(([d, v]) => [d, n(v)]) },
  turnout: { text: "Comparecimento dos eleitores aptos nas eleições presidenciais: o fim das exigências de propriedade, a escolha popular dos eleitores e a competição entre partidos o fizeram subir.", facts: () => M.TURNOUT.map(([y, p]) => [`${y}`, `${p}%`]) },
  ev: { text: "Votos eleitorais. Em 1824 ninguém teve maioria; em 1828 Jackson venceu com facilidade.", facts: () => [...M.E1824.map(([who, v]) => [`1824 ${who}`, `${v}`]), ...M.E1828.map(([who, v]) => [`1828 ${who}`, `${v}`])] },
  house: { text: "A eleição na Câmara de fevereiro de 1825: cada delegação estadual deu um voto entre os três primeiros.", facts: () => M.E1824.slice(0, 3).map(([who, , st]) => [who, `${st} states`]) },
  southland: { text: "O Sudeste e as terras a oeste do Mississippi, por volta de 1830.", facts: () => [] },
  nations: { text: "As terras das cinco nações do sudeste por volta de 1830 (aproximado). Cada uma afunda quando seu tratado é assinado e seu povo é removido.", facts: () => M.NATIONS.map(x => [x.name, `${x.treaty[1]}, ${x.treaty[0]}`]) },
  territory: { text: "Território Indígena: terra a oeste do Arkansas reservada às nações removidas, a maior parte do atual Oklahoma.", facts: () => [] },
  routes: { text: "As rotas para o oeste, por terra e por rio. O exército escoltou a maioria dos grupos; milhares morreram de exposição, doença e fome.", facts: s => { const y = M.remYear(s.still ? M.STILL.removal : s.c); const on = M.NATIONS.filter(x => y >= x.go[0] && y <= x.go[1] + 0.6).map(x => x.name); return [['year', yr(y)], ["em marcha", on.join(', ') || '—'], ["Cherokees removidos", M.CHEROKEE.removed], ["Mortes de cherokees", M.CHEROKEE.died]]; } },
  nullify: { text: "A convenção da Carolina do Sul declarou nulas no estado as tarifas de 1828 e 1832. Jackson respondeu com uma proclamação e a Lei da Força; a Tarifa de Compromisso de Clay, de 1833, reduziu as taxas, e o estado retirou sua ordenança.", facts: () => [['ordinance', M.NULL.ordinance], ["Proclamação de Jackson", M.NULL.proclamation], ["Lei da Força", M.NULL.force], ["Tarifa de Compromisso", `${M.NULL.compromise}`]] },
  bank: { text: "O Segundo Banco dos Estados Unidos, em seu templo grego na Filadélfia. Jackson vetou a renovação de sua licença e transferiu os depósitos do governo para os “bancos de estimação” estaduais.", facts: () => [['veto', M.BANKWAR.veto], ["depósitos retirados", `${M.BANKWAR.removal}`], ["licença expirou", `${M.BANK2.expired}`]] },
  books: { text: "Livros americanos, cada um subindo em seu ano: uma literatura americana sobre temas americanos.", facts: s => { const y = M.cultYear(s.still ? M.STILL.culture : s.c), w = M.WORKS.filter(r => r[0] <= y).pop(); return [['year', yr(y)], ['latest', w ? `${w[1]}, ${w[2]}` : '—']]; } },
  portico: { text: "Renascimento Grego: colunas e frontões para bancos, capitólios, igrejas e casas, a república vestida de Atenas.", facts: () => [] },
  easel: { text: "Uma paisagem da Escola do Rio Hudson: montanhas, um rio sinuoso, luz, a natureza selvagem americana como tesouro nacional. O rio faz curvas como em The Oxbow (1836), de Thomas Cole.", facts: () => [["pintor principal", "Thomas Cole"]] },
  stand: { text: "O púlpito dos pregadores e, abaixo dele, o banco dos penitentes ou da ansiedade, onde os pecadores vinham à frente rezar por salvação diante de todos.", facts: () => [] },
  tents: { text: "As famílias acampavam por vários dias: o camp meeting era também o maior evento social do ano na fronteira.", facts: () => [] },
  crowd: { text: "A multidão em um camp meeting: homens e mulheres, negros e brancos, embora geralmente sentados separados.", facts: () => [["Cane Ridge, 1801", M.REVIVAL.crowd]] },
  converts: { text: "Convertidos vindo à frente: na nova teologia, cada pessoa podia escolher a salvação.", facts: () => [] },
  meth: { text: "A parcela dos metodistas entre os fiéis dos Estados Unidos: a denominação dos pregadores itinerantes e dos camp meetings.", facts: () => [['1776', `${M.REVIVAL.meth0}%`], ['1850', `${M.REVIVAL.meth1}%`]] },
  alcohol: { text: "Galões de álcool puro por ano por americano com 15 anos ou mais (estimativas de Rorabaugh): alto até 1830, depois caindo rápido com o avanço da temperança.", facts: s => { const y = M.refYear(s.still ? M.STILL.reform : s.c); return [['year', yr(y)], ['gallons', M.alcohol(y).toFixed(1)]]; } },
  reforms: { text: "Sociedades e causas de reforma, cada bandeira em sua fundação.", facts: () => M.REFORMS.map(([y, r]) => [r, `${y}`]) },
  enslaved: { text: "Pessoas escravizadas contadas pelo censo: seu número mais que triplicou de 1800 a 1850.", facts: () => M.CENSUS.map(([y, , s]) => [`${y}`, n(s)]) },
  freeb: { text: "Afro-americanos livres contados pelo censo.", facts: () => M.CENSUS.map(([y, f]) => [`${y}`, n(f)]) },
  revolts: { text: "Revoltas e conspirações de pessoas escravizadas. Todas foram esmagadas, e cada uma foi seguida de códigos escravistas mais duros. A linha marca 1808, quando entrou em vigor a proibição do Congresso à importação de africanos escravizados: depois disso a população escravizada cresceu por aumento natural.", facts: () => [...M.REVOLTS.map(([y, r]) => [`${y}`, r]), ["proibição da importação", `${M.BLACK.importBan}`]] },
  gin: { text: "O descaroçador de algodão: um cilindro de dentes de arame gira por fendas de uma grade, puxando as fibras; as sementes são grandes demais para passar. Um cilindro de escovas tira o fiapo dos dentes.", facts: () => [['invented', `${M.SOUTH.gin}`], ['patented', `${M.SOUTH.patent}`]] },
  cotton: { text: "Algodão produzido nos Estados Unidos, em fardos.", facts: () => M.COTTON.map(([y, b]) => [`${y}`, n(b * 1000)]) },
  slavecurve: { text: "Pessoas escravizadas nos Estados Unidos, por censo.", facts: () => M.CENSUS.map(([y, , s]) => [`${y}`, n(s)]) },
  pres: { text: "Presidentes, 1801–1849: em vermelho os republicanos jeffersonianos e os democratas de Jackson; em azul John Quincy Adams e os whigs (Tyler foi expulso do partido em 1841).", facts: () => M.PRES.map(([a, b, who]) => [who, `${a}–${b}`]) },
  events: { text: "Cada arco vai de uma causa (azul) a um efeito (vermelho), desenhado conforme o ano passa pelo efeito.", facts: s => { const y = M.causeYear(s.still ? M.STILL.cause : s.c); return [['year', yr(y)], ...M.CHAINS.filter(r => r[2] <= y).map(r => [r[1], r[3]])]; } },
};
