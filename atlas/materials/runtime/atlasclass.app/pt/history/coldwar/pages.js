// The chapter, page by page (one per topic of Period 8 in the College Board's Course and Exam Description, fall 2026):
// text on the left; for the figure, the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const k = x => Math.round(x).toLocaleString('en-US');
const pct = (a, b) => Math.round(100 * (a / b - 1));
const yr = t => Math.floor(t);
const reg = st => M.REG[st];
const W = M.WARHEADS;

export const PAGES = [
  {
    kicker: "Período 8", title: "Guerra Fria e direitos civis", sub: '1945–1980',
    body: `
      <p class="lede">Os Estados Unidos saíram da Segunda Guerra Mundial como a nação mais rica e mais forte da Terra e passaram os trinta e cinco anos seguintes tentando liderar um mundo dividido, enquanto discutiam em casa quem estava plenamente incluído na democracia americana.</p>
      <p>A figura é o mundo de ${M.SCN.world.y0} a ${M.SCN.world.y1}. A aliança da época da guerra com a União Soviética se desfez em dois anos. O vermelho é os Estados Unidos e os aliados que ele ligou a si por tratado; o azul é a União Soviética, os Estados de seu bloco e os outros governos comunistas; o escuro é o mundo <b>não alinhado</b>. Os alfinetes são as crises, uma após a outra, em que os dois lados chegaram mais perto da guerra ou lutaram por meio de terceiros.</p>
      <p>O College Board organiza o período em torno de três conceitos-chave:</p>
      <table class="data">
        <tr><th>conceito-chave</th><th>em resumo</th></tr>
        <tr><td>8.1 A Guerra Fria</td><td>Diante de um mundo pós-guerra incerto, os EUA afirmaram a liderança global: <b>contenção</b> do comunismo, uma economia mundial de livre mercado, um sistema internacional de segurança, com consequências de grande alcance dentro e fora do país. As políticas da Guerra Fria suscitaram debates sobre poder federal e liberdades civis.</td></tr>
        <tr><td>8.2 Direitos e liberalismo</td><td>Novos movimentos por direitos civis e esforços liberais para ampliar o papel do governo provocaram reações políticas e culturais na esquerda e na direita.</td></tr>
        <tr><td>8.3 Prosperidade e mudança</td><td>O crescimento econômico do pós-guerra e as mudanças populacionais (o baby boom, os subúrbios, o Sun Belt) transformaram a sociedade, a política e a cultura, e alimentaram intensos debates morais e políticos.</td></tr>
      </table>
      <p><b>Contexto.</b> O período se abre com os acordos de 1945: Yalta e Potsdam deixaram exércitos soviéticos na Europa Oriental e a Alemanha dividida em zonas; as Nações Unidas foram fundadas; a bomba atômica havia sido usada. O New Deal havia feito os americanos esperarem um governo federal ativo, e a guerra havia levado afro-americanos, mexicano-americanos e mulheres às forças armadas e às indústrias de guerra, aumentando as exigências que a campanha do “Duplo V” havia nomeado: vitória no exterior e em casa.</p>
      <p>O período termina em 1980 com outro clima: depois do Vietnã, de Watergate e dos choques do petróleo, a confiança no governo havia caído, o consenso liberal havia rachado e um movimento conservador estava pronto para conquistar o poder.</p>`,
    cam: { target: [ST.world, 0, 1.2], az: 0, el: 58, dist: 98 }, lit: 'hot', look: {}, scene: 'world',
    fig: "O mundo se divide em blocos, 1945–1980",
  },
  {
    kicker: '8.2', title: "A Guerra Fria de 1945 a 1980", sub: "contenção, na Europa e na Coreia",
    body: `
      <p class="lede">A Guerra Fria foi uma rivalidade entre os Estados Unidos e a União Soviética por poder e influência que nunca se tornou uma guerra direta entre eles, mas oscilou entre confronto, guerra por meio de terceiros e períodos de coexistência.</p>
      <p><b>Contenção.</b> No “Longo Telegrama” de Moscou (fevereiro de 1946, cerca de 5,300 palavras) e num artigo assinado “X” (1947), o diplomata <b>George Kennan</b> defendeu que a expansão soviética fosse enfrentada com contrapressão firme onde quer que avançasse. Churchill já havia falado de uma “cortina de ferro” sobre a Europa (março de 1946).</p>
      <table class="data">
        <tr><th>ano</th><th>medida</th><th>o que fez</th></tr>
        <tr><td>1947</td><td><b>Doutrina Truman</b></td><td>US$ ${M.TRUMAN.aid} milhões para a Grécia, que combatia uma insurgência liderada por comunistas, e a Turquia, pressionada pela URSS: os EUA apoiariam os “povos livres” que resistissem à subjugação</td></tr>
        <tr><td>1947</td><td>Lei de Segurança Nacional</td><td>criou o Departamento de Defesa, o Conselho de Segurança Nacional e a CIA</td></tr>
        <tr><td>1948–52</td><td><b>Plano Marshall</b></td><td>cerca de US$ ${(M.MARSHALL_TOTAL / 1000).toFixed(1)} bilhões para reconstruir a Europa Ocidental e enfraquecer os partidos comunistas ali; os soviéticos o recusaram para seu bloco</td></tr>
        <tr><td>1948–49</td><td><b>Ponte Aérea de Berlim</b></td><td>quando Stalin bloqueou Berlim Ocidental, os EUA e a Grã-Bretanha a abasteceram por via aérea: cerca de ${M.BERLIN.tons} milhões de toneladas em cerca de ${k(M.BERLIN.flights)} voos</td></tr>
        <tr><td>1949</td><td><b>OTAN</b></td><td>a primeira aliança militar dos EUA em tempo de paz: um ataque a um membro é um ataque a todos</td></tr>
        <tr><td>1950</td><td><b>NSC-68</b></td><td>um plano secreto para triplicar os gastos com defesa e ampliar as forças convencionais e nucleares</td></tr>
      </table>
      <p>Em 1949 a União Soviética testou uma bomba atômica e os comunistas venceram a guerra civil chinesa. Em junho de 1950 a Coreia do Norte invadiu o Sul. A <b>Guerra da Coreia</b> foi travada sob a bandeira das Nações Unidas: depois que o Norte chegou ao <b>perímetro de Pusan</b>, MacArthur desembarcou em <b>Inchon</b> (15 de setembro) e avançou até o Yalu, até que a China entrou e fez as forças da ONU recuarem. Truman demitiu MacArthur por exigir publicamente uma guerra mais ampla, e a guerra se estabilizou num impasse perto do paralelo 38 até o armistício de ${M.monthOf(M.KOREA.armistice).replace(/^\w+/, 'July')}. Cerca de ${k(M.KOREA.usDead)} americanos morreram no teatro de operações. Foi uma <b>guerra limitada</b> com um objetivo limitado, e militarizou a contenção na Ásia.</p>
      <p><b>Oscilação.</b> O “New Look” de Eisenhower se apoiou em armas nucleares (“retaliação maciça”); os soviéticos responderam à OTAN com o <b>Pacto de Varsóvia</b> (1955). Depois da morte de Stalin, Khrushchev falou de “coexistência pacífica”, mas vieram crises: Hungria (1956), Sputnik (1957), o U-2 (1960), o <b>Muro de Berlim</b> (1961), a crise dos mísseis de Cuba (1962). Kennedy respondeu com a “resposta flexível”. Com Nixon e Kissinger veio a <b>détente</b>: Nixon na China e o tratado de armas SALT I (1972), os Acordos de Helsinque (1975). Ela terminou com a invasão soviética do Afeganistão em dezembro de 1979.</p>`,
    cam: { target: [ST.europe + 2.2, 0.3, 0.6], az: 0, el: 54, dist: 66 }, lit: 'un', look: {}, scene: 'europe',
    fig: "Contenção: Europa e Coreia, 1947–1955",
  },
  {
    kicker: '8.3', title: "O Pavor Vermelho", sub: "a caça aos comunistas em casa, 1947–1954",
    body: `
      <p class="lede">O medo do comunismo no exterior virou uma caça aos comunistas em casa. Os dois partidos apoiavam a contenção do comunismo; os americanos discutiam até onde o governo podia ir ao expor suspeitos de comunismo sem destruir as liberdades que defendia.</p>
      <p><b>As causas.</b> A espionagem soviética era real: espiões haviam repassado segredos atômicos, e a bomba soviética (1949), a “perda” da China (1949) e a Guerra da Coreia (1950) fizeram o perigo parecer próximo. Os políticos descobriram que acusar os adversários de serem “moles com o comunismo” rendia votos.</p>
      <table class="data">
        <tr><th>ano</th><th>evento</th></tr>
        <tr><td>1947</td><td>A <b>Ordem Executiva 9835</b> de Truman cria revisões de lealdade de funcionários federais</td></tr>
        <tr><td>1947</td><td>O <b>Comitê de Atividades Antiamericanas da Câmara</b> (HUAC, comitê permanente desde 1945, criado em 1938) investiga Hollywood; os <b>Dez de Hollywood</b> se recusam a responder, vão para a prisão e entram na lista negra</td></tr>
        <tr><td>1948–50</td><td>Whittaker Chambers acusa <b>Alger Hiss</b>, ex-funcionário do Departamento de Estado; Hiss é condenado por perjúrio (1950)</td></tr>
        <tr><td>1950</td><td>Em Wheeling, na Virgínia Ocidental, o senador <b>Joseph McCarthy</b> afirma ter uma lista de comunistas no Departamento de Estado</td></tr>
        <tr><td>1950</td><td>A <b>Lei de Segurança Interna McCarran</b> obriga os grupos comunistas a se registrar, aprovada apesar do veto de Truman</td></tr>
        <tr><td>1951</td><td><i>Dennis v. United States</i> confirma a condenação de líderes do Partido Comunista pela Lei Smith</td></tr>
        <tr><td>1953</td><td>Julius e Ethel <b>Rosenberg</b> são executados por espionagem atômica; a Ordem Executiva 10450 de Eisenhower proíbe a “perversão sexual” em cargos federais: o <b>Pavor Lavanda</b> afastou milhares de homens gays e lésbicas do serviço público</td></tr>
        <tr><td>1954</td><td>As <b>audiências Exército–McCarthy</b>, televisionadas (${M.HEARINGS.days} dias); o Senado censura McCarthy, ${M.CENSURE.yes}–${M.CENSURE.no}</td></tr>
      </table>
      <p><b>Os efeitos.</b> Milhares perderam o emprego com provas frágeis ou secretas; professores e funcionários assinaram juramentos de lealdade; sindicatos expulsaram seções lideradas por comunistas; artistas entraram na lista negra. Qualquer dissidência, inclusive o ativismo pelos direitos civis (Paul Robeson perdeu o passaporte), podia ser rotulada de subversiva.</p>
      <p><b>O debate.</b> A “Declaração de Consciência” (1950) da senadora republicana <b>Margaret Chase Smith</b> defendeu “o direito de criticar, o direito de ter crenças impopulares, o direito de protestar”. Eisenhower não gostava de McCarthy, mas evitou confrontá-lo em público. Na televisão, o advogado do Exército, Joseph Welch, perguntou a McCarthy: “O senhor não tem nenhum senso de decência?”, e o apoio a McCarthy desmoronou.</p>
      <p>A figura é uma sala de audiência. Cada cadeira da plateia fica vermelha quando sua pessoa é citada, mais rápido depois de 1950; a câmera de televisão chega em 1954 e, com a censura, o senador cai.</p>`,
    cam: { target: [ST.red, 0.9, 0.4], az: 0, el: 30, dist: 31 }, lit: 'named', look: {}, scene: 'red',
    fig: "Uma audiência do Pavor Vermelho",
  },
  {
    kicker: '8.4', title: "A economia depois de 1945", sub: "crescimento, os subúrbios e o Sun Belt",
    body: `
      <p class="lede">Por uma geração depois de 1945, a economia americana cresceu mais rápido e distribuiu seus ganhos mais amplamente do que nunca: um setor privado em expansão, gastos federais, o baby boom e a nova tecnologia se alimentaram mutuamente.</p>
      <table class="data">
        <tr><th>causa</th><th>exemplos</th></tr>
        <tr><td>setor privado</td><td>automóveis, aeroespacial, química, eletrônica; crédito ao consumidor (o cartão Diners Club, 1950); contratos sindicais que ligavam salários à produtividade</td></tr>
        <tr><td>gastos federais</td><td>a <b>GI Bill</b> (1944): cerca de ${M.GIBILL.users} milhões de veteranos usaram seus benefícios de educação ou treinamento até 1956, e ela garantia financiamentos habitacionais; gastos de defesa da Guerra Fria; a <b>Lei Federal de Auxílio às Rodovias</b> (1956): cerca de ${k(M.HIGHWAY.miles)} milhas de rodovias interestaduais, US$ ${M.HIGHWAY.bn} bilhões autorizados, ${M.HIGHWAY.share}% federais; a Lei de Educação para a Defesa Nacional (1958), depois do Sputnik</td></tr>
        <tr><td>o <b>baby boom</b></td><td>os nascimentos subiram de ${M.births(1945).toFixed(2)} milhões (1945) a um pico de ${M.births(M.BOOM.peak).toFixed(2)} milhões (${M.BOOM.peak}); cerca de 76 milhões de americanos nasceram de ${M.BOOM.from} a ${M.BOOM.to}, um mercado para casas, escolas e bens</td></tr>
        <tr><td>tecnologia</td><td>televisão, computadores, aviões a jato, ar-condicionado, a vacina contra a poliomielite</td></tr>
      </table>
      <p><b>Os subúrbios.</b> Os financiamentos da Administração Federal de Habitação (FHA) e da VA tornaram uma casa mais barata que o aluguel para milhões de famílias brancas. William Levitt produziu em massa <b>Levittown</b>, Nova York: ${k(M.LEVITTOWN.houses)} casas, ${M.LEVITTOWN.from}–${M.LEVITTOWN.to}. Os mesmos programas <b>demarcaram com redlining</b> os bairros negros, e os contratos de Levittown proibiam compradores negros; <i>Shelley v. Kraemer</i> (1948) tornou as cláusulas raciais inexequíveis nos tribunais, mas a discriminação continuou até a Lei de Moradia Justa de 1968. As cidades perderam pessoas, empregos e impostos.</p>
      <p><b>O Sun Belt.</b> Fábricas e bases de defesa, ar-condicionado, terra barata e impostos baixos atraíram pessoas e indústrias para o Sul e o Oeste. A mobilidade social e o ensino superior cresceram juntos: as matrículas universitárias dispararam com a GI Bill e as universidades estaduais.</p>
      <table class="data">
        <tr><th>estado</th><th>1950</th><th>1980</th><th>crescimento</th></tr>
        ${[...M.SUNBELT, ...M.RUSTBELT].map(st => `<tr><td>${st}</td><td>${M.POP[st][0].toFixed(2)} M</td><td>${M.POP[st][1].toFixed(2)} M</td><td>+${pct(M.POP[st][1], M.POP[st][0])}%</td></tr>`).join('')}
      </table>
      <p>Em 1980, o Sun Belt era uma força política: seus subúrbios eram uma base do novo conservadorismo.</p>
      <p>A figura eleva cada estado conforme seu crescimento nas três décadas (vermelho, Sun Belt; azul, os estados industriais mais antigos), traça as principais rodovias interestaduais e, ao fundo, os nascimentos por ano.</p>`,
    cam: { target: [ST.na - 1, 2.2, -2.6], az: 0, el: 40, dist: 64 }, lit: 'sunbelt', look: { sun: 1 }, scene: 'sun',
    fig: "O Sun Belt, as rodovias interestaduais, o baby boom",
  },
  {
    kicker: '8.5', title: "A cultura depois de 1945", sub: "a cultura de massa e seus críticos",
    body: `
      <p class="lede">A cultura de massa ficou mais uniforme nos anos do pós-guerra: os mesmos programas de televisão, os mesmos produtos anunciados, as mesmas casas suburbanas. Essa uniformidade inspirou questionamentos de artistas, intelectuais e jovens rebeldes.</p>
      <p>A <b>televisão</b> foi o motor. Em ${M.TV[3][0]}, ${M.TV[3][1]}% dos lares americanos tinham um aparelho; em ${M.TV[14 - 1][0]}, ${M.TV[14 - 1][1]}%. Programas de rede como <i>I Love Lucy</i> e <i>Leave It to Beaver</i> apresentavam uma família branca, de classe média e suburbana, com pai trabalhador e mãe dona de casa, e a publicidade vendia os produtos que a acompanhavam. A filiação religiosa cresceu (as cruzadas de Billy Graham; “sob Deus” acrescentado ao Juramento à Bandeira, 1954), em parte como resposta ao “comunismo ateu”.</p>
      <p>O ideal do lar não correspondia a todas as vidas: milhões de mulheres casadas trabalhavam por salário, e os subúrbios que a televisão mostrava excluíam a maioria das famílias negras e latinas.</p>
      <table class="data">
        <tr><th>questionamento</th><th>exemplos</th></tr>
        <tr><td>a <b>geração Beat</b></td><td>Allen Ginsberg, “Howl” (1956); Jack Kerouac, <i>On the Road</i> (1957); Lawrence Ferlinghetti: espontaneidade, a estrada, desprezo pelo conformismo e pelo consumismo</td></tr>
        <tr><td>o <b>rock ’n’ roll</b></td><td>com raízes no rhythm and blues negro: Chuck Berry, Little Richard, Elvis Presley (no <i>The Ed Sullivan Show</i>, 1956); um mercado adolescente que alarmava os pais ao cruzar as linhas raciais</td></tr>
        <tr><td>críticos</td><td>John Kenneth Galbraith, <i>The Affluent Society</i> (1958): riqueza privada em meio ao abandono público; David Riesman, <i>The Lonely Crowd</i> (1950); William Whyte, <i>The Organization Man</i> (1956)</td></tr>
        <tr><td>filmes e romances</td><td><i>The Catcher in the Rye</i> (1951), <i>Rebel Without a Cause</i> (1955)</td></tr>
        <tr><td>americanos gays</td><td>a <b>Mattachine Society</b> (1950; sua declaração de propósitos, 1951) e as Daughters of Bilitis (1955): as primeiras organizações “homófilas” duradouras</td></tr>
        <tr><td>normas sexuais</td><td>os relatórios de Alfred Kinsey (1948, 1953) mostraram o quanto o comportamento se afastava da moral oficial</td></tr>
      </table>
      <p>Esses questionamentos eram pequenos nos anos 1950, mas prepararam a cultura jovem, a contracultura e o movimento pelos direitos dos gays da década de 1960.</p>
      <p>Na figura, uma rua de Levittown: cada telhado ganha uma antena quando a parcela do país a que seu lar pertence passa a ter televisão, e ao fundo a parcela se desenha sozinha.</p>`,
    cam: { target: [ST.levit, 1.8, 1.2], az: 0, el: 30, dist: 37 }, lit: 'antennas', look: {}, scene: 'levit',
    fig: "Uma rua de Levittown e a televisão",
  },
  {
    kicker: '8.6', title: "Primeiros passos do movimento pelos direitos civis", sub: "as décadas de 1940 e 1950",
    body: `
      <p class="lede">Buscando cumprir as promessas da Reconstrução, os ativistas dos direitos civis obtiveram vitórias jurídicas e políticas contra a segregação nas décadas de 1940 e 1950, mas o avanço rumo à igualdade foi lento e encontrou resistência feroz.</p>
      <p><b>Os três poderes</b> agiram, impulsionados por ativistas.</p>
      <table class="data">
        <tr><th>poder</th><th>ação</th></tr>
        <tr><td>presidente</td><td>o comitê de Truman, <i>To Secure These Rights</i> (1947); a <b>Ordem Executiva 9981</b> (1948) dessegregou as forças armadas (concluída na prática durante a Guerra da Coreia); Eisenhower enviou a 101ª Divisão Aerotransportada a Little Rock (1957)</td></tr>
        <tr><td>tribunais</td><td>os advogados da NAACP, Charles Hamilton Houston e <b>Thurgood Marshall</b>: <i>Smith v. Allwright</i> (1944, primárias só para brancos); <i>Sweatt v. Painter</i> e <i>McLaurin</i> (1950, pós-graduação); <b><i>Brown v. Board of Education</i></b> (17 de maio de 1954): “instalações educacionais separadas são intrinsecamente desiguais”, derrubando <i>Plessy</i> nas escolas públicas, por 9–0; <i>Brown II</i> (1955): dessegregar “com toda a deliberada velocidade”</td></tr>
        <tr><td>Congresso</td><td>a <b>Lei dos Direitos Civis de 1957</b>, a primeira desde a Reconstrução: uma Comissão de Direitos Civis e uma divisão de direitos civis no Departamento de Justiça</td></tr>
      </table>
      <p>Os mexicano-americanos lutaram da mesma forma: <i>Mendez v. Westminster</i> (1947) acabou com a segregação de crianças mexicano-americanas nas escolas da Califórnia, e <i>Hernandez v. Texas</i> (1954) decidiu que a Décima Quarta Emenda protegia os mexicano-americanos da exclusão dos júris. Jackie Robinson rompeu a barreira racial do beisebol em 1947.</p>
      <p><b>Resistência.</b> Líderes brancos do Sul responderam com a “resistência maciça”: ${M.MANIFESTO.signers} congressistas assinaram o <b>Manifesto Sulista</b> (1956) contra <i>Brown</i>. O assassinato de <b>Emmett Till</b>, de quatorze anos, no Mississippi (1955), e a decisão de sua mãe de manter o caixão aberto chocaram o país.</p>
      <p><b>Montgomery.</b> Em 1º de dezembro de 1955, <b>Rosa Parks</b>, secretária da NAACP local, recusou-se a ceder seu assento (Claudette Colvin, de quinze anos, havia feito o mesmo em março). Os moradores negros, organizados pelo Conselho Político das Mulheres de Jo Ann Robinson e liderados pelo jovem reverendo <b>Martin Luther King Jr.</b>, boicotaram os ônibus por ${M.BOYCOTT.days} dias, indo a pé e dividindo caronas, até que <i>Browder v. Gayle</i> derrubou a segregação nos ônibus. King e outros fundaram a <b>Southern Christian Leadership Conference</b> (1957) para espalhar o protesto não violento.</p>
      <p><b>Little Rock.</b> Em setembro de 1957, o governador Orval Faubus usou a Guarda Nacional para barrar nove estudantes negros na Central High School. Eisenhower, que não era um cruzado dos direitos civis, federalizou a Guarda e enviou paraquedistas para escoltar os <b>Nove de Little Rock</b>.</p>`,
    cam: { target: [ST.rights - 0.2, 0.7, 1.3], az: 0, el: 34, dist: 39 }, lit: 'boycott', look: {}, scene: 'rights',
    fig: "Montgomery e Little Rock",
  },
  {
    kicker: '8.7', title: "A América como potência mundial", sub: "o terceiro mundo, o arsenal, a beira do abismo",
    body: `
      <p class="lede">A Guerra Fria se espalhou por todos os continentes. Os dois lados disputaram as novas nações nascidas da descolonização, muitas das quais se recusaram a escolher; na América Latina, os Estados Unidos apoiaram governos não comunistas, independentemente do compromisso deles com a democracia; e os americanos discutiram o custo de um imenso arsenal nuclear.</p>
      <table class="data">
        <tr><th>região</th><th>ações dos EUA</th></tr>
        <tr><td>América Latina</td><td>golpe apoiado pela CIA contra o presidente eleito da Guatemala, Jacobo Árbenz (1954); a fracassada invasão da <b>Baía dos Porcos</b> por cerca de ${k(M.BAY_OF_PIGS.exiles)} exilados cubanos treinados pela CIA (1961); a Aliança para o Progresso (1961); tropas enviadas à República Dominicana (1965); apoio ao golpe contra Salvador Allende, do Chile (1973)</td></tr>
        <tr><td>Oriente Médio</td><td>golpe apoiado pela CIA contra Mohammad Mosaddegh, do Irã (1953), que restaurou o xá; na <b>crise de Suez</b> (1956), Eisenhower obrigou Grã-Bretanha, França e Israel a se retirarem do Egito; a <b>Doutrina Eisenhower</b> (1957) prometeu ajuda contra o comunismo, e fuzileiros navais desembarcaram no Líbano (1958); Carter mediou os Acordos de Camp David entre Egito e Israel (1978)</td></tr>
        <tr><td>África e Ásia</td><td>as novas nações (Gana, 1957; dezessete na África em 1960) foram cortejadas com ajuda e com o Corpo da Paz (1961); muitas aderiram ao <b>movimento dos não alinhados</b> (Belgrado, 1961); a rivalidade da Guerra Fria alimentou guerras no Congo e em Angola</td></tr>
      </table>
      <p><b>A crise dos mísseis de Cuba.</b> Em outubro de 1962, aviões-espiões americanos descobriram mísseis soviéticos em Cuba. Em 22 de outubro, Kennedy anunciou à nação mísseis de médio alcance “capazes de transportar uma ogiva nuclear a uma distância de mais de 1,000 milhas náuticas” e locais para mísseis “capazes de viajar mais que o dobro dessa distância”. Ele impôs uma <b>quarentena</b> naval. Depois de ${M.CRISIS.days} dias, Khrushchev aceitou retirar os mísseis em troca da promessa dos EUA de não invadir Cuba e, em segredo, da retirada dos mísseis americanos da Turquia. Seguiram-se uma linha direta e o Tratado de Proibição Parcial de Testes Nucleares (1963).</p>
      <p><b>O arsenal em debate.</b> Os EUA construíram um arsenal de mais de ${k(Math.floor(W.us[6][1] / 1000) * 1000)} ogivas em meados da década de 1960; os soviéticos o ultrapassaram por volta de 1978. Estrategistas falavam em <b>destruição mútua assegurada</b>; críticos como a SANE (1957) fizeram campanha contra os testes. Ao deixar o cargo, Eisenhower alertou contra “a aquisição de influência injustificada, desejada ou não, pelo <b>complexo militar-industrial</b>”.</p>
      <table class="data">
        <tr><th>ogivas</th>${[1950, 1960, 1970, 1980].map(y => `<th>${y}</th>`).join('')}</tr>
        <tr><td>Estados Unidos</td>${[1950, 1960, 1970, 1980].map(y => `<td>${k(M.interp(W.us, y))}</td>`).join('')}</tr>
        <tr><td>União Soviética</td>${[1950, 1960, 1970, 1980].map(y => `<td>${k(M.interp(W.su, y))}</td>`).join('')}</tr>
      </table>
      <p class="note">Ogivas: Norris e Kristensen, <i>Bulletin of the Atomic Scientists</i> (2010).</p>`,
    cam: { target: [ST.na + 3, 2.2, -1.6], az: 0, el: 42, dist: 58 }, lit: 'ranges', look: { cuba: 1 }, scene: 'cuba',
    fig: "Mísseis em Cuba e os arsenais",
  },
  {
    kicker: '8.8', title: "A Guerra do Vietnã", sub: "a mais longa guerra da contenção",
    body: `
      <p class="lede">Os Estados Unidos lutaram no Vietnã para conter o comunismo na Ásia; os comunistas vietnamitas lutaram para unificar o país e acabar com o domínio estrangeiro. A guerra dividiu os americanos e abriu um debate duradouro sobre o poder do presidente de declarar guerra.</p>
      <p><b>Origens.</b> O Viet Minh de <b>Ho Chi Minh</b>, formado por comunistas e nacionalistas, lutou pela independência contra a França; os EUA pagaram grande parte do custo da guerra francesa. Após a derrota francesa em Dien Bien Phu, os <b>Acordos de Genebra</b> (1954) dividiram o Vietnã no paralelo 17 até as eleições previstas para 1956. Eisenhower, que explicava o que estava em jogo pela <b>teoria do dominó</b>, apoiou o Vietnã do Sul de <b>Ngo Dinh Diem</b>, que recusou as eleições. A <b>Frente Nacional de Libertação</b> (o Viet Cong) se levantou contra o governo repressivo de Diem (1960), abastecida pela Trilha Ho Chi Minh.</p>
      <table class="data">
        <tr><th>ano</th><th>escalada e retirada</th></tr>
        <tr><td>1961–63</td><td>Kennedy aumenta o número de assessores de cerca de ${k(M.troopsAt(1961) * 1000)} para cerca de ${k(M.troopsAt(1964) * 1000)}; Diem é morto em um golpe (novembro de 1963)</td></tr>
        <tr><td>1964</td><td><b>Resolução do Golfo de Tonkin</b> (Câmara ${M.VIET.tonkinHouse.join('–')}, Senado ${M.VIET.tonkinSenate.join('–')}): o Congresso autoriza Johnson a usar a força como julgar conveniente</td></tr>
        <tr><td>1965–68</td><td>bombardeio do Norte (Rolling Thunder) e tropas terrestres: ${k(M.troopsAt(1966) * 1000)} no fim de 1965, ${k(M.troopsAt(1969) * 1000)} no fim de 1968 (pico de cerca de ${k(M.PEAK.troops * 1000)}, abril de 1969)</td></tr>
        <tr><td>1968</td><td>a <b>Ofensiva do Tet</b>: uma derrota militar para os comunistas, mas um choque político; Johnson não vai se candidatar de novo; o massacre de My Lai</td></tr>
        <tr><td>1969–73</td><td>a <b>vietnamização</b> de Nixon retira os americanos enquanto bombardeia com mais força, e invade o Camboja (1970); os <b>Documentos do Pentágono</b> (1971) mostram que as autoridades enganaram o público; os <b>Acordos de Paz de Paris</b> (janeiro de 1973)</td></tr>
        <tr><td>1975</td><td>o Vietnã do Norte conquista o Sul: Saigon cai em 30 de abril</td></tr>
      </table>
      <p>Cerca de ${k(M.VIET.usDead)} americanos morreram; as mortes de vietnamitas chegaram aos milhões, com centenas de milhares a mais no Laos e no Camboja.</p>
      <p><b>Poder executivo.</b> Dois presidentes conduziram uma guerra não declarada, e o abismo entre o otimismo oficial e as notícias, a “lacuna de credibilidade”, custou confiança ao governo. O Congresso revogou a Resolução de Tonkin (1971) e aprovou a <b>Resolução dos Poderes de Guerra</b> (1973) sobre o veto de Nixon: o presidente deve informar o Congresso em até 48 horas e retirar as forças em até 60 dias (90 no máximo) sem a aprovação dele.</p>
      <p>A figura: Norte (azul) e Sul (vermelho) a partir de 1954, a trilha, as cidades atacadas no Tet, um bloco vermelho para cada 50,000 americanos, a queda do Sul em 1975 e os números de tropas ao fundo.</p>`,
    cam: { target: [ST.viet, 2.0, -1.4], az: 0, el: 46, dist: 54 }, lit: 'usforces', look: {}, scene: 'viet',
    fig: "Vietnã, 1954–1975",
  },
  {
    kicker: '8.9', title: "A Grande Sociedade", sub: "o liberalismo no auge",
    body: `
      <p class="lede">Em meados da década de 1960, o liberalismo, construído sobre o anticomunismo no exterior e a firme crença de que o governo podia resolver problemas sociais no país, chegou ao auge. A <b>Grande Sociedade</b> de Lyndon Johnson usou leis e dinheiro federais para acabar com a discriminação racial, eliminar a pobreza e enfrentar outros problemas sociais.</p>
      <p><b>Pobreza em meio à fartura.</b> <i>The Other America</i> (1962), de Michael Harrington, mostrou dezenas de milhões de pessoas vivendo na pobreza nos Apalaches, no Sul rural e nos centros das cidades. Em ${M.POVERTY[0][0]}, ${M.POVERTY[0][1]}% dos americanos eram pobres; entre os de 65 anos ou mais, ${M.POVERTY_OLD[0][1]}%. A “Nova Fronteira” de Kennedy propôs programas que o Congresso em grande parte barrou; após o assassinato dele, Johnson declarou uma “guerra incondicional à pobreza” (janeiro de 1964) e venceu Barry Goldwater de lavada (${M.ELECTION64.lbj}–${M.ELECTION64.goldwater} votos no colégio eleitoral, ${M.ELECTION64.pct}% dos votos), com grandes maiorias democratas no Congresso.</p>
      <table class="data">
        <tr><th>área</th><th>leis e programas</th></tr>
        <tr><td>pobreza</td><td><b>Lei de Oportunidade Econômica</b> (1964): Job Corps, VISTA, Ação Comunitária (“máxima participação possível” dos pobres) e Head Start (1965); vale-alimentação</td></tr>
        <tr><td>saúde</td><td><b>Medicare</b> (seguro de saúde para maiores de 65 anos, pela Previdência Social) e <b>Medicaid</b> (para os pobres, administrado pelos estados), 1965</td></tr>
        <tr><td>educação</td><td>Lei do Ensino Fundamental e Médio (ajuda federal a distritos pobres) e Lei do Ensino Superior (bolsas, empréstimos), 1965</td></tr>
        <tr><td>direitos</td><td>Lei dos Direitos Civis (1964), Lei do Direito ao Voto (1965), Lei da Moradia Justa (1968)</td></tr>
        <tr><td>cidades, artes, terra</td><td>o Departamento de Habitação e Desenvolvimento Urbano; as Fundações Nacionais para as Artes e para as Humanidades; a radiodifusão pública; a Lei da Vida Selvagem; leis sobre o ar e a água</td></tr>
      </table>
      <p><b>Imigração.</b> A <b>Lei de Imigração e Nacionalidade de 1965</b> (Hart–Celler) acabou com as cotas de origem nacional de 1924, que favoreciam o norte e o oeste da Europa, e deu preferência à reunião familiar e às qualificações profissionais. Inesperadamente, abriu caminho para uma grande imigração da Ásia e da América Latina; seguiram-se refugiados cubanos (Lei de Ajuste Cubano, 1966) e, depois de 1975, refugiados vietnamitas, laosianos e cambojanos.</p>
      <p><b>Resultados e críticos.</b> A taxa de pobreza caiu para ${M.point(M.POVERTY, 1973)[1]}% em 1973 e para ${M.povertyOldAt(1980).toFixed(1)}% entre os idosos em 1980, ajudada pelo crescimento e pela Previdência Social, além dos novos programas. Os conservadores atacaram o custo e o alcance do poder federal; os radicais disseram que ele fez pouco; e a Guerra do Vietnã drenou dinheiro e atenção: “armas e manteiga” alimentaram a inflação.</p>`,
    cam: { target: [ST.great + 0.2, 1.7, 0.2], az: 0, el: 20, dist: 39 }, lit: 'laws', look: {}, scene: 'great',
    fig: "A Grande Sociedade e a pobreza",
  },
  {
    kicker: '8.10', title: "O movimento afro-americano pelos direitos civis", sub: "a década de 1960",
    body: `
      <p class="lede">Na década de 1960, ativistas, liderados de forma mais visível por Martin Luther King Jr., combinaram ações judiciais, ação direta e protesto não violento para forçar o governo federal a acabar com a segregação legal e a proteger o voto. A resistência contínua e o ritmo lento das mudanças aprofundaram os debates sobre a não violência depois de 1965.</p>
      <table class="data">
        <tr><th>ano</th><th>campanha</th></tr>
        <tr><td>1960</td><td>quatro estudantes fazem um protesto sentado em uma lanchonete de <b>Greensboro</b>; os protestos se espalham; Ella Baker ajuda a fundar o <b>Comitê Estudantil de Coordenação Não Violenta</b> (SNCC)</td></tr>
        <tr><td>1961</td><td>os <b>Freedom Rides</b> integrados da CORE testam a proibição da segregação no transporte interestadual; os passageiros são espancados em Anniston, Birmingham e Montgomery</td></tr>
        <tr><td>1963</td><td><b>Birmingham</b>: cães policiais e jatos de mangueira contra crianças em marcha; a “Carta da Prisão de Birmingham”, de King; Medgar Evers é assassinado; a <b>Marcha sobre Washington</b> (cerca de ${k(M.MARCH63.crowd)} pessoas), “Eu Tenho um Sonho”; quatro meninas morrem em um atentado a bomba a uma igreja</td></tr>
        <tr><td>1964</td><td>o <b>Freedom Summer</b> registra eleitores no Mississippi; três voluntários são assassinados; Fannie Lou Hamer e o Partido Democrata da Liberdade do Mississippi desafiam a convenção do partido</td></tr>
        <tr><td>1965</td><td><b>Selma</b>: policiais estaduais espancam manifestantes na ponte Edmund Pettus (“Domingo Sangrento”); a marcha até Montgomery</td></tr>
      </table>
      <p><b>A resposta federal.</b> A <b>Lei dos Direitos Civis de 1964</b> (aprovada apesar de uma obstrução parlamentar dos sulistas, encerramento do debate por ${M.CRA64.cloture.join('–')}) proibiu a segregação em locais públicos e a discriminação no emprego por raça, cor, religião, sexo ou origem nacional (Título VII, aplicado pela EEOC). A <b>Vigésima Quarta Emenda</b> (1964) acabou com as taxas de votação em eleições federais. A <b>Lei do Direito ao Voto de 1965</b> suspendeu os testes de alfabetização e enviou examinadores federais aos locais onde menos da metade dos adultos havia se registrado ou votado, e exigiu que esses locais submetessem a Washington qualquer mudança nas regras de votação.</p>
      <table class="data">
        <tr><th>registro de eleitores não brancos</th>${Object.keys(M.REG).map(st => `<th>${st}</th>`).join('')}</tr>
        <tr><td>antes (1962–64)</td>${Object.keys(M.REG).map(st => `<td>${reg(st)[0]}%</td>`).join('')}</tr>
        <tr><td>depois (1966–67)</td>${Object.keys(M.REG).map(st => `<td>${reg(st)[1]}%</td>`).join('')}</tr>
      </table>
      <p class="note">Comissão de Direitos Civis dos EUA, <i>Political Participation</i> (1968).</p>
      <p><b>Os tribunais.</b> A Corte Warren ampliou direitos e liberdades: <i>Bailey v. Patterson</i> (1962, transporte segregado), <i>Gideon v. Wainwright</i> (1963, advogado para os pobres), <i>Heart of Atlanta Motel</i> (1964, que confirmou a Lei dos Direitos Civis), <i>Miranda v. Arizona</i> (1966), <i>Loving v. Virginia</i> (1967, casamento inter-racial), <i>Jones v. Mayer</i> (1968, moradia). Thurgood Marshall entrou na Corte em 1967.</p>
      <p><b>Debates.</b> <b>Malcolm X</b> rejeitou a integração e a não violência em favor da autodefesa e do orgulho negros (morto em 1965); o “<b>Poder Negro</b>” de Stokely Carmichael (1966) e o <b>Partido dos Panteras Negras</b> (1966) voltaram-se para a autossuficiência e o controle comunitário. Seguiram-se revoltas em Watts (1965), Detroit (1967) e uma centena de outras cidades; a <b>Comissão Kerner</b> (1968) advertiu que a nação estava “caminhando para duas sociedades, uma negra, uma branca”. King, voltando-se para a pobreza com a Campanha dos Pobres, foi assassinado em 4 de abril de 1968.</p>`,
    cam: { target: [ST.na + 3, 2.0, -2.6], az: 0, el: 38, dist: 40 }, lit: 'registration', look: { vote: 1 }, scene: 'vote',
    fig: "O voto no Sul, 1960–1968",
  },
  {
    kicker: '8.11', title: "O movimento pelos direitos civis se amplia", sub: "mulheres, latinos, indígenas americanos, asiático-americanos, gays americanos",
    body: `
      <p class="lede">O movimento afro-americano tornou-se um modelo. Feministas, latinos, indígenas americanos, asiático-americanos e ativistas gays e lésbicas tomaram emprestadas suas estratégias para exigir igualdade legal, econômica e social e reparação por injustiças passadas.</p>
      <table class="data">
        <tr><th>movimento</th><th>pessoas, grupos e conquistas</th></tr>
        <tr><td><b>mulheres</b></td><td>Betty Friedan, <i>The Feminine Mystique</i> (1963), sobre “o problema que não tem nome”; a Lei de Igualdade Salarial (1963); “sexo” no Título VII (1964); a <b>Organização Nacional para as Mulheres</b> (1966, Friedan, Pauli Murray); a libertação das mulheres (protesto no Miss América, 1968); Gloria Steinem e Dorothy Pitman Hughes; Shirley Chisholm, a primeira mulher negra no Congresso (1968) e candidata à presidência (1972); o <b>Título IX</b> (1972); a Emenda dos Direitos Iguais (ERA) enviada aos estados (1972); <i>Roe v. Wade</i> (1973)</td></tr>
        <tr><td><b>Latinos</b></td><td>César Chávez, Dolores Huerta e Larry Itliong: os <b>Trabalhadores Rurais Unidos</b> e a greve e o boicote das uvas em Delano (1965–70); o movimento chicano: os Brown Berets, as saídas em massa das escolas do leste de Los Angeles (1968), a Moratória Chicana contra a guerra (1970), o partido La Raza Unida; a MALDEF (1968); os Young Lords (porto-riquenhos); a Lei de Educação Bilíngue (1968)</td></tr>
        <tr><td><b>Indígenas americanos</b></td><td>contra a “extinção” das tribos: o Conselho Nacional da Juventude Indígena (1961, Clyde Warrior); o <b>Movimento Indígena Americano</b> (1968); <b>Alcatraz</b> ocupada em 1969–71; a Trilha dos Tratados Quebrados (1972); <b>Wounded Knee</b> (1973); a Lei de Autodeterminação e Assistência à Educação Indígena (1975)</td></tr>
        <tr><td><b>Asiático-americanos</b></td><td>o termo “asiático-americano” (Yuji Ichioka e Emma Gee, 1968); a greve da Universidade Estadual de São Francisco (1968–69) conquistou a primeira faculdade de estudos étnicos; Yuri Kochiyama; a campanha por reparação pelo encarceramento em tempo de guerra (Ordem Executiva 9066 formalmente revogada, 1976)</td></tr>
        <tr><td><b>gays e lésbicas</b></td><td>Frank Kameny, demitido do governo, faz piquetes por tratamento igual (1965); a revolta de <b>Stonewall</b> em Nova York (junho de 1969), com Marsha P. Johnson e Sylvia Rivera; a Frente de Libertação Gay; os psiquiatras deixam de classificar a homossexualidade como doença (1973); Harvey Milk é eleito em San Francisco (1977)</td></tr>
      </table>
      <p><b>Normas sexuais.</b> Feministas da contracultura rejeitaram os valores de seus pais e impulsionaram mudanças nas normas sexuais, ajudadas pela pílula anticoncepcional (1960) e por <i>Griswold v. Connecticut</i> (1965).</p>
      <p><b>Continuidade e limites.</b> Cada movimento conquistou leis e decisões judiciais mais depressa do que mudou rendas, escolas ou bairros, e cada um se dividiu entre moderados e radicais, como o movimento afro-americano havia feito.</p>
      <p>A figura coloca os movimentos lado a lado como faixas em uma única linha do tempo, com a luta afro-americana pela liberdade (escura) em primeiro lugar.</p>`,
    cam: { target: [ST.expand - 3.2, 0.2, -0.4], az: 0, el: 52, dist: 64 }, lit: 'women', look: {}, scene: 'expand',
    fig: "Os movimentos, 1960–1980",
  },
  {
    kicker: '8.12', title: "A cultura jovem da década de 1960", sub: "a Nova Esquerda, o movimento antiguerra e a contracultura",
    body: `
      <p class="lede">O baby boom chegou à maioridade na década de 1960. Muitos jovens rejeitaram os valores políticos, sociais e econômicos dos pais; a Guerra do Vietnã transformou a dissidência deles no maior movimento antiguerra da história americana.</p>
      <p><b>A Nova Esquerda.</b> A <b>Declaração de Port Huron</b> dos Estudantes por uma Sociedade Democrática (1962, principalmente de Tom Hayden) defendeu a “democracia participativa”. O <b>Movimento pela Liberdade de Expressão</b> em Berkeley (1964, Mario Savio) protestou contra as restrições à atividade política no campus. Grupos de esquerda também rejeitaram o próprio liberalismo, argumentando que os líderes liberais faziam pouco para mudar a desigualdade racial e econômica no país e adotavam políticas imorais no exterior.</p>
      <p><b>O movimento antiguerra.</b> A política externa anticomunista havia encontrado pouca oposição antes do Vietnã. À medida que a guerra se intensificava, o protesto crescia: debates nas universidades (1965), queima de cartões de alistamento, a recusa do boxeador Muhammad Ali em ser convocado (1967), a Marcha sobre o Pentágono (outubro de 1967), os confrontos na convenção democrata em Chicago (1968), a Moratória nacional (outubro de 1969). O protesto às vezes terminou em violência: guardas nacionais de Ohio mataram ${M.KENT.killed} estudantes em <b>Kent State</b> (4 de maio de 1970) e a polícia matou ${M.JACKSON.killed} em Jackson State. A <b>Vigésima Sexta Emenda</b> (1971) baixou a idade de voto para 18 anos: velho o bastante para ser convocado, velho o bastante para votar.</p>
      <table class="data">
        <tr><th>Gallup</th>${M.MISTAKE.filter((_, i) => i % 2 === 0 || i === M.MISTAKE.length - 1).map(([t]) => `<th>${M.monthOf(t)}</th>`).join('')}</tr>
        <tr><td>“um erro”</td>${M.MISTAKE.filter((_, i) => i % 2 === 0 || i === M.MISTAKE.length - 1).map(([, v]) => `<td>${v}%</td>`).join('')}</tr>
      </table>
      <p class="note">“Em vista dos acontecimentos desde que entramos na luta no Vietnã, você acha que os EUA cometeram um erro ao enviar tropas para lutar no Vietnã?”</p>
      <p><b>A contracultura.</b> Os hippies, a música de Bob Dylan, Joan Baez e dos Beatles, o “Verão do Amor” (1967) e <b>Woodstock</b> (1969) rejeitaram o consumismo, o conformismo e a repressão sexual; drogas, comunidades e religiões orientais se espalharam. A contracultura tornou a vida americana mais informal (no vestir, na fala e nos modos) e mudou as normas sexuais de forma mais duradoura do que sua política mudou as políticas públicas.</p>
      <p><b>Nem todos os jovens.</b> Os Jovens Americanos pela Liberdade (a Declaração de Sharon, 1960) organizaram estudantes conservadores, e milhões de jovens americanos da classe trabalhadora serviram no Vietnã. Nixon apelou à “maioria silenciosa” (1969) contra os manifestantes.</p>
      <p>A figura consulta cem americanos diante do Pentágono: cada figura vermelha diz que a guerra foi um erro.</p>`,
    cam: { target: [ST.youth + 0.3, 1.3, 1.0], az: 0, el: 30, dist: 37 }, lit: 'poll', look: {}, scene: 'youth',
    fig: "O Vietnã foi um erro? 1965–1971",
  },
  {
    kicker: '8.13', title: "O meio ambiente e os recursos naturais", sub: '1968–1980',
    body: `
      <p class="lede">Desastres de poluição e um movimento ambientalista crescente levaram o Congresso e o presidente a criar o arcabouço moderno da legislação ambiental em poucos anos, por volta de 1970, enquanto as crises do petróleo no Oriente Médio mostraram o quanto os Estados Unidos dependiam de energia importada.</p>
      <p><b>O movimento.</b> <i>Silent Spring</i> (1962), de Rachel Carson, mostrou como o DDT envenenava aves e cadeias alimentares. Um vazamento de petróleo em Santa Bárbara (janeiro de 1969) e o incêndio do rio Cuyahoga, coberto de óleo, em Cleveland (junho de 1969) tornaram a poluição vívida. No primeiro <b>Dia da Terra</b>, 22 de abril de 1970, cerca de ${M.EARTHDAY.people} milhões de americanos participaram.</p>
      <table class="data">
        <tr><th>ano</th><th>lei ou agência</th></tr>
        <tr><td>1970</td><td><b>Lei Nacional de Política Ambiental</b> (sancionada em 1º de janeiro): estudos de impacto ambiental para projetos federais</td></tr>
        <tr><td>1970</td><td>a <b>Agência de Proteção Ambiental</b>, criada pelo plano de reorganização de Nixon (aberta em 2 de dezembro); a <b>Lei do Ar Limpo</b> de 1970</td></tr>
        <tr><td>1972</td><td>a Lei da Água Limpa; a EPA proíbe a maioria dos usos do DDT</td></tr>
        <tr><td>1973</td><td>a <b>Lei das Espécies Ameaçadas</b></td></tr>
        <tr><td>1980</td><td>o Superfund, após os resíduos tóxicos de <b>Love Canal</b>, Nova York (1978)</td></tr>
      </table>
      <p>O acidente nuclear de <b>Three Mile Island</b> (março de 1979) voltou muitos americanos contra a energia nuclear.</p>
      <p><b>O petróleo e o Oriente Médio.</b> A ideologia (conter a influência soviética), os compromissos militares (apoio a Israel, ao xá do Irã) e a economia (petróleo) moldaram a política dos EUA na região. Quando os EUA reabasteceram Israel na guerra de outubro de 1973, os produtores árabes de petróleo impuseram um embargo aos Estados Unidos (outubro de 1973 – março de 1974): o preço de referência do petróleo árabe passou de US$${M.OIL[3][1].toFixed(2)} o barril em 1973 para US$${M.OIL[4][1].toFixed(2)} em 1974 (médias anuais). A Revolução Iraniana (1979) trouxe um segundo choque: US$${M.OIL[10][1].toFixed(2)} em 1980. Os americanos faziam fila nos postos; inflação e desemprego subiram juntos.</p>
      <p><b>Política energética.</b> Washington tentou construir uma política energética nacional: um limite de velocidade de 55 milhas por hora (1974), a Reserva Estratégica de Petróleo e padrões de consumo de combustível para carros (1975), o <b>Departamento de Energia</b> (1977) e os apelos de Carter por conservação e novas fontes.</p>
      <p class="note">Petróleo: preço de referência do Arabian Light, médias anuais (Energy Institute Statistical Review).</p>`,
    cam: { target: [ST.env + 0.4, 1.6, 0.6], az: 0, el: 26, dist: 35 }, lit: 'smoke', look: {}, scene: 'env',
    fig: "Poluição, protesto e petróleo, 1960–1980",
  },
  {
    kicker: '8.14', title: "Uma sociedade em transição", sub: "conservadorismo, desconfiança e guerras culturais",
    body: `
      <p class="lede">Na década de 1970, o consenso liberal estava sob ataque da direita, a confiança dos americanos de que o governo podia resolver problemas havia desmoronado, e conservadores e liberais se enfrentaram em torno de raça, sexo, religião e do poder de Washington.</p>
      <p><b>O conservadorismo cresce.</b> Na década de 1960, os conservadores questionaram as leis e decisões judiciais liberais, um suposto declínio moral e uma política externa que consideravam branda demais. A <i>National Review</i> (1955), de William F. Buckley, e os Jovens Americanos pela Liberdade (1960) deram ao movimento ideias e organizadores. Barry Goldwater perdeu em 1964, mas venceu no Sul profundo; Ronald Reagan ganhou o governo da Califórnia (1966); George Wallace (1968) e a “maioria silenciosa” e a “lei e ordem” de Nixon afastaram sulistas brancos e trabalhadores do Norte dos democratas.</p>
      <p><b>Desconfiança.</b> Problemas econômicos, escândalos políticos e crises externas corroeram a confiança. A confiança em Washington “sempre” ou “na maior parte do tempo” caiu de ${M.TRUST[1][1]}% (${M.TRUST[1][0]}) para ${M.TRUST[9][1]}% (${M.TRUST[9][0]}).</p>
      <table class="data">
        <tr><th>problema</th><th>acontecimentos</th></tr>
        <tr><td>escândalo</td><td><b>Watergate</b>: a invasão do Comitê Nacional Democrata (junho de 1972), o acobertamento, as fitas, <i>United States v. Nixon</i> (1974); Nixon renunciou em 9 de agosto de 1974; Ford o perdoou</td></tr>
        <tr><td>economia</td><td><b>estagflação</b>: inflação de ${M.STAG.infl[1974]}% (1974) e ${M.STAG.infl[1980]}% (1980) com desemprego de ${M.STAG.unemp[1975]}% (1975); Nixon rompeu a ligação do dólar com o ouro (1971); fábricas fecharam em todo o “Cinturão da Ferrugem”</td></tr>
        <tr><td>crises externas</td><td>a queda de Saigon (1975); a Revolução Iraniana; ${M.HOSTAGE.held} americanos mantidos reféns por ${M.HOSTAGE.days} dias (1979–81); a invasão soviética do Afeganistão</td></tr>
      </table>
      <p>Carter, eleito como um outsider em 1976, falou em 1979 de uma “crise de confiança”. O Congresso passou a limitar a presidência e os serviços de inteligência (a Resolução dos Poderes de Guerra, o Comitê Church).</p>
      <p><b>As guerras culturais.</b> A <b>Emenda dos Direitos Iguais</b> passou no Congresso em 1972 e obteve ${M.eraCount(1980)} dos ${M.ERA.need} estados de que precisava; a campanha STOP ERA, de Phyllis Schlafly, argumentou que ela ameaçava as donas de casa e a família, e cinco estados votaram para revogá-la. O transporte escolar para dessegregar as escolas, <i>Roe v. Wade</i>, a ação afirmativa (<i>Regents v. Bakke</i>, 1978: cotas proibidas, raça permitida como um fator), a campanha de Anita Bryant contra uma lei de direitos dos gays em Miami (1977) e a revolta fiscal da Califórnia (Proposição 13, 1978) dividiram os americanos.</p>
      <p><b>Religião.</b> As igrejas evangélicas cresceram rapidamente, e seus membros se voltaram para a política: televangelistas como Pat Robertson, o Focus on the Family de James Dobson (1977) e a <b>Maioria Moral</b> de Jerry Falwell (1979) se juntaram à “Nova Direita” que ajudaria a eleger Ronald Reagan em 1980.</p>
      <p>A figura: os estados que ratificaram a ERA (vermelho) e tentaram revogá-la (azul); ao fundo, a confiança no governo.</p>`,
    cam: { target: [ST.na - 1, 2.2, -2.6], az: 0, el: 40, dist: 64 }, lit: 'ratified', look: { era: 1 }, scene: 'era',
    fig: "A ERA e a confiança no governo, 1972–1980",
  },
  {
    kicker: '8.15', title: "Continuidade e mudança no Período 8", sub: "1945–1980 em uma faixa",
    body: `
      <p class="lede">A habilidade que este tópico exige é continuidade e mudança: avaliar o quanto os Estados Unidos de 1980 diferiam dos de 1945 e o que permaneceu igual.</p>
      <table class="data">
        <tr><th>tema</th><th>mudança</th><th>continuidade</th></tr>
        <tr><td>a América no mundo</td><td>de potência relutante a líder de um sistema global de alianças, com bases, ajuda e armas nucleares por toda parte; o Vietnã, depois a détente, depois a rivalidade renovada</td><td>a contenção da União Soviética, de Truman a Carter; o apoio a governos anticomunistas, qualquer que fosse seu histórico em matéria de democracia</td></tr>
        <tr><td>política e poder</td><td>o liberalismo atinge o auge na Grande Sociedade e depois se fragmenta; a confiança no governo desmorona; forma-se uma coalizão conservadora</td><td>o núcleo do New Deal (Previdência Social, uma economia regulada) sobreviveu sob os dois partidos; os debates sobre o poder federal e as liberdades civis atravessaram o período</td></tr>
        <tr><td>direitos</td><td>a segregação legal termina; o direito ao voto é aplicado; mulheres, latinos, indígenas americanos, asiático-americanos e gays americanos se organizam</td><td>as diferenças econômicas, os bairros e escolas segregados e a resistência à mudança persistiram</td></tr>
        <tr><td>economia e migração</td><td>longo boom do pós-guerra, depois estagflação; os subúrbios e o Sun Belt crescem; nova imigração da Ásia e da América Latina depois de 1965</td><td>os EUA continuaram sendo a maior economia; as cidades e o Rust Belt declinaram, enquanto a desigualdade entre eles e os subúrbios persistiu</td></tr>
        <tr><td>cultura</td><td>a televisão cria uma cultura de massa; a cultura jovem, a contracultura e a revolução sexual a desafiam</td><td>a religião continuou central, e o crescimento evangélico a voltou para a política</td></tr>
      </table>
      <p><b>Argumentando.</b> Uma boa redação defende uma tese sobre o <i>grau</i> da mudança, a sustenta com evidências específicas (leis, casos, dados) e a qualifica: por exemplo, que a revolução dos direitos civis mudou a lei mais do que a vida econômica, ou que a política externa da Guerra Fria mudou mais no método (da retaliação maciça à resposta flexível e à détente) do que no objetivo. Ela também faz conexões entre períodos: compare o Terror Vermelho com o de 1919–20, a Grande Sociedade com o New Deal, os movimentos da década de 1960 com a Reconstrução e com o Progressismo, o conservadorismo de 1980 com o da década de 1920.</p>
      <p>A figura expõe o período: os presidentes, as duas guerras quentes e os pontos de virada a que as questões do período sempre retornam.</p>`,
    cam: { target: [ST.synth - 1.6, 0.8, 0.8], az: 0, el: 34, dist: 52 }, lit: 'changes', look: {}, scene: 'synth',
    fig: "O Período 8 em uma faixa",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const Y = (scene, s) => M.yearOf(scene, s);
const none = () => [];
export const PLATES = {
  worldmap: { text: "O mundo entre 1945 e 1980. O número de Estados independentes quase dobrou com o fim dos impérios europeus na Ásia e na África, e as duas superpotências cortejaram as novas nações.", facts: s => [['year', `${yr(Y('world', s))}`]] },
  nato: { text: "A Organização do Tratado do Atlântico Norte (1949) e os outros aliados dos Estados Unidos por tratado: ANZUS, Filipinas, Japão, Coreia do Sul, SEATO, Taiwan. A segurança coletiva era o núcleo da contenção.", facts: () => [["fundação da OTAN", "4 de abril de 1949, 12 membros"], ['joined', "Grécia e Turquia 1952, Alemanha Ocidental 1955"]] },
  bloc: { text: "A União Soviética e os Estados comunistas. Os exércitos soviéticos instalaram governos comunistas em toda a Europa Oriental até 1948; a China tornou-se comunista em 1949; o Pacto de Varsóvia (1955) respondeu à OTAN.", facts: () => [["Pacto de Varsóvia", "14 de maio de 1955"], ['China', "República Popular, 1º de out. de 1949"], ['Cuba', "aliada da URSS a partir de 1961"]] },
  nonaligned: { text: "Nações que se recusaram a aderir a qualquer um dos blocos. A Iugoslávia, expulsa do bloco soviético em 1948, juntou-se à Índia, ao Egito, à Indonésia e a Gana na liderança do movimento dos não alinhados (Belgrado, 1961).", facts: none },
  detente: { text: "Détente: um relaxamento da tensão sob Nixon, Ford e Carter. Nixon foi a Pequim (fevereiro de 1972) e a Moscou (maio de 1972), onde assinou o tratado de armas SALT I; trinta e cinco nações assinaram os Acordos de Helsinque (1975). Terminou com a invasão soviética do Afeganistão em dezembro de 1979.", facts: () => [["SALT I", "26 de maio de 1972"], ['ended', "dezembro de 1979"]] },
  hot: { text: "Pontos de atrito: onde a Guerra Fria esquentou, ou quase, em geral por meio de guerras, golpes e crises de outras nações.", facts: s => [['now', M.latest(M.HOT.map(h => [h[0], h[1]]), Y('world', s), '—')]] },
  eumap: { text: "A Europa depois da guerra: a Alemanha dividida em zonas de ocupação e, a partir de 1949, em dois Estados; o poder soviético do Báltico aos Bálcãs.", facts: s => [['date', M.monthOf(Y('europe', s))], ['now', M.latest(M.EUROPE_STEPS, Y('europe', s))]] },
  nato2: { text: "A OTAN na Europa: Grã-Bretanha, França, os países do Benelux, Itália, Noruega, Dinamarca, Portugal (com Islândia, EUA e Canadá); Grécia e Turquia em 1952; Alemanha Ocidental, rearmada, em 1955.", facts: () => [['founded', "4 de abril de 1949"], ["Artigo 5", "um ataque armado contra um é um ataque contra todos"]] },
  east: { text: "O bloco soviético: a URSS e os satélites onde os partidos comunistas, apoiados pelo Exército Vermelho, tomaram o poder até 1948. O Pacto de Varsóvia (1955) os uniu em uma aliança militar.", facts: () => [["Tchecoslováquia", "golpe comunista, fev. de 1948"], ['East Germany', "fundada em 7 de out. de 1949"], ["Pacto de Varsóvia", "14 de maio de 1955"]] },
  yugo: { text: "Iugoslávia: comunista sob Tito, mas independente de Moscou; expulsa do bloco soviético em junho de 1948, aceitou ajuda dos EUA e liderou o movimento dos não alinhados.", facts: none },
  curtain: { text: "A Cortina de Ferro: a linha fortificada entre o bloco soviético e o Ocidente. Churchill lhe deu esse nome em Fulton, Missouri, em 5 de março de 1946.", facts: none },
  marshall: { text: "O Plano Marshall (Programa de Recuperação Europeia), abril de 1948 – junho de 1952: doações e empréstimos para reconstruir as economias da Europa Ocidental, abrir mercados para produtos dos EUA e enfraquecer os partidos comunistas. Cada caixote vale US$100 milhões.", facts: s => [["gasto até agora", `US$${(M.MARSHALL_TOTAL / 1000 * M.marshallSpent(Y('europe', s))).toFixed(1)} bilhões`], ['largest', `Reino Unido US$${k(M.MARSHALL.aid['United Kingdom'])} mi, França US$${k(M.MARSHALL.aid.France)} mi`], ['total', `US$${k(M.MARSHALL_TOTAL)} milhões`]] },
  truman: { text: "A Doutrina Truman (12 de março de 1947): “deve ser política dos Estados Unidos apoiar os povos livres que resistem a tentativas de subjugação por minorias armadas ou por pressões externas”. O Congresso votou US$400 milhões para a Grécia e a Turquia.", facts: () => [["Grécia", `US$${M.TRUMAN.greece} milhões`], ["Turquia", `US$${M.TRUMAN.turkey} milhões`]] },
  airlift: { text: "A Ponte Aérea de Berlim: quando os soviéticos cortaram as rotas rodoviárias, ferroviárias e fluviais para Berlim Ocidental, aviões americanos e britânicos levaram alimentos e carvão por três corredores aéreos durante mais de um ano. Stálin suspendeu o bloqueio em maio de 1949.", facts: s => [["toneladas entregues", `${M.airTons(Y('europe', s)).toFixed(2)} million`], ['total', `${M.BERLIN.tons} milhões de toneladas, cerca de ${k(M.BERLIN.flights)} voos`]] },
  un: { text: "A Coreia do Sul e o comando da ONU. O Conselho de Segurança (que os soviéticos boicotavam) pediu aos membros que repelissem a invasão; os EUA forneceram a maior parte das tropas, sob MacArthur e depois Ridgway.", facts: s => [['date', M.monthOf(Y('europe', s))], ['now', M.latest(M.KOREA_STEPS, Y('europe', s))]] },
  kpa: { text: "A Coreia do Norte (Kim Il Sung), com a aprovação de Stálin, invadiu em 25 de junho de 1950. A China enviou centenas de milhares de “voluntários” através do Yalu em outubro de 1950, quando as forças da ONU se aproximaram de sua fronteira.", facts: () => [['invasion', "25 de junho de 1950"], ["a China entra", "outubro de 1950"]] },
  parallel: { text: "O paralelo 38 dividiu as zonas de ocupação soviética e americana da Coreia em 1945. A linha do armistício de 27 de julho de 1953 corre perto dele, com uma zona desmilitarizada.", facts: () => [['armistice', "27 de julho de 1953, Panmunjom"]] },
  kplaces: { text: "A Guerra da Coreia: três anos de guerra por uma fronteira no lugar onde ela começou. Cerca de 36,574 americanos morreram no teatro de operações; as mortes de coreanos e chineses chegaram aos milhões.", facts: () => [["mortes de americanos (teatro de operações)", k(M.KOREA.usDead)], ["deles em combate", k(M.KOREA.usBattle)]] },
  inchon: { text: "O desembarque em Inchon (15 de setembro de 1950): o ataque anfíbio de MacArthur atrás das linhas norte-coreanas, que as isolou e levou à retomada de Seul.", facts: none },
  dais: { text: "Comissões do Congresso conduziram a caçada em público: a HUAC na Câmara (criada em 1938) e, no Senado, o Subcomitê Permanente de Investigações de McCarthy. As testemunhas eram pressionadas a “dar nomes”.", facts: s => [['date', M.monthOf(Y('red', s))], ['now', M.latest(M.RED, Y('red', s))]] },
  mccarthy: { text: "Joseph McCarthy, senador republicano por Wisconsin, fez acusações levianas e sem provas de 1950 a 1954. As audiências Exército–McCarthy, transmitidas pela televisão, expuseram seus métodos, e o Senado o censurou em 2 de dezembro de 1954.", facts: () => [["votação da censura", `${M.CENSURE.yes}–${M.CENSURE.no}`], ['died', '1957']] },
  witness: { text: "Uma testemunha. Alguns cooperaram e deram nomes de outros; alguns invocaram a Quinta Emenda e perderam o emprego; os Dez de Hollywood invocaram a Primeira Emenda e foram presos por desacato ao Congresso.", facts: none },
  tv: { text: "A televisão levou as audiências Exército–McCarthy (22 de abril – 17 de junho de 1954) a milhões de lares e, com elas, a truculência de McCarthy.", facts: () => [["dias de audiências", `${M.HEARINGS.days}`]] },
  named: { text: "Os acusados: funcionários federais examinados pelo programa de lealdade, professores, escritores, atores e sindicalistas, e gays e lésbicas afastados na Lavender Scare. A simples acusação podia acabar com uma carreira.", facts: s => [['date', M.monthOf(Y('red', s))]] },
  namap: { text: "Os Estados Unidos e seus vizinhos, estado por estado.", facts: none },
  sunbelt: { text: "Os estados do Sun Belt cresceram mais depressa: indústrias de defesa, bases militares, ar-condicionado, aposentados e terra barata. A altura mostra o crescimento de cada estado desde 1950.", facts: () => M.SUNBELT.map(st => [st, `${M.POP[st][0].toFixed(2)} → ${M.POP[st][1].toFixed(2)} mi (+${pct(M.POP[st][1], M.POP[st][0])}%)`]) },
  rustbelt: { text: "Os estados industriais mais antigos do Nordeste e do Meio-Oeste cresceram devagar e, a partir da década de 1970, perderam fábricas: o Rust Belt.", facts: () => M.RUSTBELT.map(st => [st, `${M.POP[st][0].toFixed(2)} → ${M.POP[st][1].toFixed(2)} mi (+${pct(M.POP[st][1], M.POP[st][0])}%)`]) },
  interstates: { text: "O Sistema Rodoviário Interestadual (Lei de Auxílio Federal às Rodovias, 29 de junho de 1956), justificado também pela defesa: evacuar cidades e deslocar tropas. Acelerou a suburbanização, o transporte rodoviário de cargas e o crescimento do Sun Belt. As rotas aqui são aproximadas, traçadas como foram construídas a partir de 1956.", facts: () => [['planned', `${k(M.HIGHWAY.miles)} miles`], ['authorized', `US$${M.HIGHWAY.bn} bilhões, ano fiscal 1957–69`], ["parcela federal", `${M.HIGHWAY.share}%`]] },
  migration: { text: "Os americanos se mudaram para o Sul e o Oeste depois de 1945, para fábricas e bases de defesa, novos subúrbios e aposentadoria ao sol; o ar-condicionado tornou os verões suportáveis. Cada figura nos arcos representa o fluxo, não um número.", facts: () => [["Califórnia", `${M.POP.CA[0].toFixed(2)} → ${M.POP.CA[1].toFixed(2)} mi`], ["Flórida", `${M.POP.FL[0].toFixed(2)} → ${M.POP.FL[1].toFixed(2)} mi`]] },
  births: { text: "Nascimentos por ano. O baby boom (1946–1964) veio depois da guerra e dos casamentos adiados da Depressão, e teve seu pico em 1957.", facts: s => [['year', `${yr(Y('sun', s))}`], ['births', `${M.births(Y('sun', s)).toFixed(2)} million`], ['peak', `${M.births(M.BOOM.peak).toFixed(2)} milhões (${M.BOOM.peak})`]] },
  ranges: { text: "Do oeste de Cuba, mísseis de médio alcance (anel interno) podiam atingir Washington e o Sudeste; os mísseis de alcance intermediário planejados (externo, mais claro) podiam atingir a maior parte dos Estados Unidos continentais.", facts: () => [["médio alcance (SS-4)", `${k(M.MISSILES.mrbmNmi)} milhas náuticas, ${k(M.MISSILES.mrbm)} km`], ["alcance intermediário (SS-5)", `${k(M.MISSILES.irbmNmi)} milhas náuticas, ${k(M.MISSILES.irbm)} km`]] },
  cuba: { text: "Cuba: Fidel Castro tomou o poder em 1959, nacionalizou propriedades americanas e se aliou à União Soviética. Depois da Baía dos Porcos, Khrushchev enviou mísseis para dissuadir outra invasão e para compensar os mísseis dos EUA perto da URSS.", facts: () => [["Baía dos Porcos", "17 de abril de 1961"], ["mísseis descobertos", "16 de outubro de 1962"]] },
  u2: { text: "Em 14 de outubro de 1962, um avião-espião U-2 pilotado pelo major Richard Heyser fotografou locais de mísseis perto de San Cristóbal, no oeste de Cuba. Os analistas os identificaram no dia seguinte, e Kennedy viu as fotografias em 16 de outubro: começaram os treze dias.", facts: () => [['flight', "14 de outubro de 1962"], ["Kennedy informou", "16 de outubro de 1962"]] },
  quarantine: { text: "A quarentena: um bloqueio naval de armas ofensivas com destino a Cuba, chamado de quarentena porque um bloqueio é um ato de guerra. Entrou em vigor em 24 de outubro.", facts: () => [['announced', "22 de outubro de 1962"], ["em vigor", "24 de outubro de 1962"]] },
  sovships: { text: "Navios soviéticos que levavam mísseis e equipamentos. Em 24 de outubro, eles pararam antes da linha ou deram meia-volta. Em 28 de outubro, Khrushchev aceitou retirar os mísseis.", facts: () => [['deal', "28 de outubro de 1962"]] },
  warheads: { text: "A corrida armamentista nuclear em números. O estoque dos EUA atingiu o pico em 1967; o soviético continuou a crescer e o ultrapassou no fim da década de 1970. Cada lado podia destruir o outro muitas vezes.", facts: () => [["pico dos EUA", `${k(W.us[5][1])} (1967)`], ["URSS, 1980", k(W.su[7][1])], ["EUA, 1980", k(W.us[8][1])]] },
  registration: { text: "Registro de eleitores negros (não brancos) nos sete estados do Sul com números comparáveis. A altura mostra a parcela dos residentes em idade de votar que estava registrada, antes da Lei do Direito ao Voto e depois dela.", facts: () => Object.keys(M.REG).map(st => [st, `${reg(st)[0]}% → ${reg(st)[1]}%`]) },
  regbars: { text: "Registro antes da Lei (cinza; números de 1962–64) e depois (vermelho; 1966–67). No Mississippi, quase se multiplicou por nove.", facts: () => [["Mississippi", `${reg('MS')[0]}% → ${reg('MS')[1]}%`], ['source', "Comissão de Direitos Civis dos EUA, 1968"]] },
  rides: { text: "Os Freedom Rides (a partir de 4 de maio de 1961): passageiros negros e brancos viajando juntos pelo Sul para testar a decisão da Suprema Corte que proibia a segregação em terminais de ônibus (Boynton v. Virginia, 1960). Um ônibus foi incendiado em Anniston; os passageiros foram espancados em Birmingham e Montgomery. A ICC proibiu a segregação no transporte interestadual naquele outono.", facts: none },
  selma: { text: "De Selma a Montgomery (21 a 25 de março de 1965), depois de os policiais espancarem os manifestantes na ponte Edmund Pettus em 7 de março. Johnson enviou ao Congresso o projeto de lei do direito ao voto naquele mês.", facts: () => [['distance', "54 milhas"]] },
  rplaces: { text: "Lugares do movimento: Greensboro (protestos sentados, 1960), Birmingham (1963), Selma (1965), Jackson, Washington (a Marcha, 1963), Memphis (King assassinado, 1968).", facts: s => [['now', M.latest(M.STRUGGLE, Y('vote', s))]] },
  ratified: { text: "Estados que ratificaram a Emenda dos Direitos Iguais: “A igualdade de direitos perante a lei não será negada nem restringida pelos Estados Unidos ou por qualquer estado em razão do sexo.” Trinta e cinco o fizeram até 1977; nenhum a mais antes do prazo prorrogado de 1982.", facts: s => [['ratified', `${M.eraCount(Y('era', s))} of ${M.ERA.need}`], ["aprovada no Congresso", "22 de março de 1972"]] },
  needed: { text: "Uma emenda precisa ser ratificada por três quartos dos estados: 38 de 50. Uma cadeira é preenchida para cada estado que ratificou a ERA; três nunca ratificaram.", facts: s => [['ratified', `${M.eraCount(Y('era', s))}`], ['needed', `${M.ERA.need}`]] },
  rescinded: { text: "Nebraska, Tennessee, Idaho, Kentucky e Dakota do Sul votaram para revogar ou limitar suas ratificações. Se um estado pode revogar nunca foi decidido.", facts: () => Object.entries(M.ERA.rescind).map(([st, t]) => [st, `${yr(t)}`]) },
  trust: { text: "Americanos que confiam que o governo em Washington faz o que é certo “quase sempre” ou “na maior parte do tempo” (American National Election Studies).", facts: s => [['year', `${yr(Y('era', s))}`], ['trust', `${Math.round(M.trustAt(Y('era', s)))}%`], ['1964', `${M.TRUST[1][1]}%`]] },
  levittown: { text: "Levittown, Nova York: casas idênticas em ruas curvas, construídas em uma linha de montagem às avessas (equipes passando de lote em lote). Os empréstimos da FHA e da VA as colocaram ao alcance dos veteranos; famílias negras foram excluídas.", facts: () => [['houses', k(M.LEVITTOWN.houses)], ['built', `${M.LEVITTOWN.from}–${M.LEVITTOWN.to}`]] },
  streets: { text: "Os subúrbios foram construídos para os carros: ruas curvas, garagens, o trajeto até o centro e, a partir de 1956, as rodovias interestaduais.", facts: none },
  antennas: { text: "Uma antena para cada casa; a parcela dos domicílios americanos que têm um aparelho: a televisão chegou à maioria dos lares em cerca de cinco anos.", facts: s => [['year', `${yr(Y('levit', s))}`], ["lares com TV", `${M.tvShare(Y('levit', s)).toFixed(1)}%`]] },
  tvchart: { text: "A parcela dos domicílios americanos com televisão (Television Bureau of Advertising).", facts: () => M.TV.filter(([y]) => y % 2 === 0 && y >= 1950).map(([y, v]) => [`${y}`, `${v}%`]) },
  bus: { text: "Um ônibus urbano de Montgomery. Por lei e por costume, os passageiros negros não podiam sentar nas fileiras da frente, reservadas aos brancos, e tinham de ceder o lugar por ordem do motorista. Cerca de três quartos dos passageiros da cidade eram negros (as estimativas variam).", facts: none },
  whiteriders: { text: "Passageiros brancos, nos bancos da frente reservados a eles.", facts: none },
  boycott: { text: "O boicote aos ônibus de Montgomery (5 de dezembro de 1955 – 20 de dezembro de 1956): moradores negros foram a pé, dividiram carros e usaram caronas organizadas pelas igrejas por 381 dias, até que a Suprema Corte confirmou Browder v. Gayle.", facts: s => [['date', M.monthOf(Y('rights', s))], ['days', `${M.BOYCOTT.days}`]] },
  school: { text: "Escola Central de Little Rock, Arkansas, setembro de 1957: o primeiro grande teste da aplicação de Brown.", facts: none },
  nine: { text: "Os Nove de Little Rock: Minnijean Brown, Elizabeth Eckford, Ernest Green, Thelma Mothershed, Melba Pattillo, Gloria Ray, Terrence Roberts, Jefferson Thomas e Carlotta Walls.", facts: () => [["escoltados para dentro", "25 de setembro de 1957"]] },
  mob: { text: "O governador Orval Faubus enviou a Guarda Nacional do Arkansas para impedir a entrada dos Nove (4 de setembro); depois de uma ordem judicial, ele a retirou, e uma multidão forçou os estudantes a sair (23 de setembro).", facts: none },
  airborne: { text: "A Ordem Executiva 10730 de Eisenhower (24 de setembro de 1957) federalizou a Guarda do Arkansas e enviou cerca de 1,000 paraquedistas da 101ª Divisão Aerotransportada para proteger os Nove.", facts: none },
  rtimeline: { text: "Os anos de 1946 a 1958: o presidente, os tribunais e o Congresso agiram contra a segregação, impulsionados por ativistas, enquanto a resistência no Sul se endurecia.", facts: s => [['now', M.latest(M.RIGHTS, Y('rights', s))]] },
  vmap: { text: "Indochina: Vietnã, Laos e Camboja, colônias francesas até 1954.", facts: s => [['date', M.monthOf(Y('viet', s))], ['now', M.latest(M.VIET_STEPS, Y('viet', s))]] },
  south: { text: "O Vietnã do Sul (República do Vietnã): o governo de Ngo Dinh Diem a partir de 1955, depois uma série de generais. Caiu em 30 de abril de 1975.", facts: none },
  north: { text: "O Vietnã do Norte (República Democrática do Vietnã), liderado por Ho Chi Minh até sua morte em 1969, apoiado pela União Soviética e pela China.", facts: none },
  dmz: { text: "O paralelo 17: a “linha provisória de demarcação militar” dos Acordos de Genebra, com eleições nacionais prometidas para 1956. Elas nunca foram realizadas.", facts: none },
  trail: { text: "A Trilha Ho Chi Minh: uma rede de caminhos e estradas através do Laos e do Camboja que levava soldados e suprimentos para o sul. O bombardeio dos EUA nunca a fechou.", facts: none },
  rolling: { text: "Operação Rolling Thunder (março de 1965 – novembro de 1968): uma campanha de bombardeio contínuo contra o Vietnã do Norte, destinada a quebrar a vontade de Hanói e cortar o fluxo de homens e suprimentos para o sul. Não fez nem uma coisa nem outra; Johnson a suspendeu antes da eleição de 1968.", facts: () => [['began', "2 de março de 1965"], ['halted', "1º de novembro de 1968"]] },
  dbp: { text: "Dien Bien Phu: a guarnição francesa em um vale do noroeste do Vietnã caiu diante do Viet Minh em 7 de maio de 1954, após um cerco de quase dois meses. A derrota pôs fim ao domínio francês na Indochina; a conferência de Genebra dividiu o Vietnã em julho daquele ano.", facts: () => [['fell', "7 de maio de 1954"]] },
  tet: { text: "A Ofensiva do Tet (a partir de 30 de janeiro de 1968): ataques em todo o Sul, inclusive em Saigon e na embaixada dos EUA; Hue foi mantida por semanas. Os atacantes sofreram pesadas perdas, mas os americanos deixaram de acreditar que a guerra estava quase vencida.", facts: none },
  usforces: { text: "Forças dos EUA no Vietnã: um bloco para cerca de 50,000 americanos. As tropas chegaram em grande número a partir de março de 1965 e saíram com a vietnamização a partir de 1969.", facts: s => [['now', `about ${k(Math.round(M.troopsAt(Y('viet', s))) * 1000)}`], ['peak', `cerca de ${k(M.PEAK.troops * 1000)}, abril de 1969`]] },
  troopchart: { text: "Efetivo militar dos EUA no Vietnã no fim de cada ano (Departamento de Defesa).", facts: () => [1963, 1965, 1967, 1968, 1970, 1972].map(y => [`${y}`, k(M.troopsAt(y + 1) * 1000)]) },
  laws: { text: "As leis da Grande Sociedade, conforme sancionadas: direitos civis e voto (esquerda), pobreza, saúde e escolas (centro), terra, artes e imigração (direita).", facts: s => [["leis até agora", `${M.lawsBy(Y('great', s))}`], ['latest', M.latest(M.LAWS.map(l => [l[0], l[1]]), Y('great', s), '—')]] },
  roof: { text: "“A Grande Sociedade se baseia na abundância e na liberdade para todos. Ela exige o fim da pobreza e da injustiça racial”: Johnson na Universidade de Michigan, 22 de maio de 1964.", facts: none },
  waronpoverty: { text: "Johnson declarou uma “guerra incondicional à pobreza na América” em seu discurso sobre o Estado da União de 8 de janeiro de 1964. O Medicare e o Medicaid, sancionados em 30 de julho de 1965, reduziram a pobreza sobretudo entre os idosos.", facts: () => [['declared', "8 de janeiro de 1964"], ["Medicare", "30 de julho de 1965"]] },
  poverty: { text: "A taxa oficial de pobreza (Census Bureau). Caiu mais depressa na década de 1960, com o crescimento e os novos programas; entre os idosos, a Previdência Social e o Medicare a reduziram em mais da metade.", facts: s => [['year', `${yr(Y('great', s))}`], ['all', `${M.povertyAt(Y('great', s)).toFixed(1)}%`], ["65 anos ou mais", `${M.povertyOldAt(Y('great', s)).toFixed(1)}%`]] },
  black: { text: "A luta afro-americana pela liberdade: o modelo que os outros movimentos seguiram.", facts: () => M.LANES[0].marks.map(([t, n]) => [`${yr(t)}`, n]) },
  women: { text: "O movimento das mulheres: as feministas liberais (NOW) buscavam igualdade na lei e no trabalho; a libertação das mulheres questionava a própria cultura dos papéis sexuais.", facts: () => M.LANES[1].marks.map(([t, n]) => [`${yr(t)}`, n]) },
  latino: { text: "Movimentos latinos: trabalhadores rurais, o movimento chicano, ativistas porto-riquenhos.", facts: () => M.LANES[2].marks.map(([t, n]) => [`${yr(t)}`, n]) },
  indian: { text: "O movimento indígena americano: o “Red Power”, contra a extinção das tribos e pelos direitos dos tratados e pela autodeterminação.", facts: () => M.LANES[3].marks.map(([t, n]) => [`${yr(t)}`, n]) },
  asian: { text: "O movimento asiático-americano: uma identidade compartilhada entre americanos chineses, japoneses, filipinos, coreanos e outros, estudos étnicos e reparação.", facts: () => M.LANES[4].marks.map(([t, n]) => [`${yr(t)}`, n]) },
  gay: { text: "Direitos de gays e lésbicas: das petições discretas dos grupos homófilos à libertação gay depois de Stonewall.", facts: () => M.LANES[5].marks.map(([t, n]) => [`${yr(t)}`, n]) },
  pentagon: { text: "O Pentágono, sede do Departamento de Defesa. A Marcha sobre o Pentágono (21 de outubro de 1967) reuniu dezenas de milhares de manifestantes.", facts: none },
  march67: { text: "A Marcha sobre o Pentágono (21 de outubro de 1967): depois de um comício no Lincoln Memorial, dezenas de milhares marcharam até o Pentágono; centenas foram presos. Norman Mailer a relatou em The Armies of the Night.", facts: () => [['date', "21 de outubro de 1967"]] },
  poll: { text: "Cem americanos, conforme as respostas das amostras da Gallup: as figuras vermelhas disseram que enviar tropas ao Vietnã foi um erro.", facts: s => [['date', M.monthOf(Y('youth', s))], ["“um erro”", `${Math.round(M.mistakeAt(Y('youth', s)))}%`]] },
  gallup: { text: "A pergunta da Gallup, feita a partir de 1965: “você acha que os EUA cometeram um erro ao enviar tropas para lutar no Vietnã?” A maioria respondeu que sim a partir de agosto de 1968.", facts: () => M.MISTAKE.slice(-4).map(([t, v]) => [M.monthOf(t), `${v}%`]) },
  factory: { text: "A indústria era a maior fonte de poluição do ar e da água. A Lei do Ar Limpo (Clean Air Act) de 1970 fixou padrões nacionais de qualidade do ar para a nova EPA fazer cumprir.", facts: none },
  smoke: { text: "Fumaça da chaminé, reduzida pelos novos padrões da década de 1970.", facts: s => [['year', `${yr(Y('env', s))}`], ['now', M.latest(M.ENV, Y('env', s))]] },
  river: { text: "Os rios industriais eram esgotos: o Cuyahoga, em Cleveland, pegou fogo em 1969, e não pela primeira vez. A Lei da Água Limpa (Clean Water Act, 1972) fixou limites para os despejos.", facts: none },
  earthday: { text: "O Dia da Terra, 22 de abril de 1970, organizado pelo senador Gaylord Nelson: debates e manifestações pelo país, com cerca de 20 milhões de pessoas.", facts: () => [['participants', `cerca de ${M.EARTHDAY.people} milhões`]] },
  gasline: { text: "Filas nos postos: durante o embargo de 1973–74 e a escassez de 1979, os motoristas esperavam horas, e os estados racionaram a gasolina por placas pares e ímpares.", facts: () => [['embargo', "outubro de 1973 – março de 1974"], ["segundo choque", '1979']] },
  oil: { text: "O preço do petróleo, preço de referência do Arabian Light, médias anuais, em dólares por barril (Energy Institute).", facts: () => M.OIL.filter(([y]) => [1970, 1973, 1974, 1978, 1979, 1980].includes(y)).map(([y, v]) => [`${y}`, `$${v.toFixed(2)}`]) },
  presidents: { text: "Os presidentes do Período 8: Truman (D), Eisenhower (R), Kennedy (D), Johnson (D), Nixon (R), Ford (R), Carter (D).", facts: () => M.PRESIDENTS.map(([a, b, n]) => [n, `${yr(a)}–${yr(b)}`]) },
  wars: { text: "As duas guerras quentes da contenção: Coreia (1950–53) e Vietnã (tropas de combate dos EUA, 1965–73).", facts: () => [["Coreia, mortos dos EUA", k(M.KOREA.usDead)], ["Vietnã, mortos dos EUA", k(M.VIET.usDead)]] },
  changes: { text: "Pontos de virada do período: cada um é uma mudança, ou o sinal de uma.", facts: () => M.SYNTH.map(([t, n]) => [`${yr(t)}`, n]) },
};
