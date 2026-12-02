// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const red = t => `<span style="color:var(--red)">${t}</span>`, blue = t => `<span style="color:var(--blue)">${t}</span>`;
const MAP = (X, dz = 0.6, dist = 96) => ({ target: [X, 0, dz], az: 0, el: 62, dist });
const n = x => x.toLocaleString('en-US');
const S = M.PLANS.map(P => M.seats(P));
const euIn = y => M.EU[y].filter(c => c !== 'Luxembourg' && c !== 'Malta').concat(M.EU[y].filter(c => c === 'Luxembourg' || c === 'Malta')).join(', ');

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Padrões e processos políticos", sub: "Estados, fronteiras e soberania",
    body: `
      <p class="lede">A superfície terrestre está quase toda dividida entre Estados, e as linhas entre eles estão entre as coisas de maiores consequências que as pessoas já traçaram. A geografia política pergunta como esse mapa foi feito, a quem serve e o que o desfaz ou o mantém unido.</p>
      <p>A unidade vai das peças às forças. Primeiro o vocabulário: <b>Estado</b>, <b>nação</b>, <b>soberania</b> e as maneiras como nações e Estados se encaixam ou deixam de se encaixar. Depois os processos que desenharam o mapa: <b>colonialismo</b>, <b>imperialismo</b>, <b>independência</b> e <b>devolução</b>. Depois as <b>fronteiras</b>, como são classificadas, como são feitas e como funcionam no mar e dentro de um Estado. Por fim, as <b>formas de governo</b> e as <b>forças centrífugas</b> e <b>centrípetas</b> que desafiam ou fortalecem a soberania, de movimentos separatistas à União Europeia.</p>
      <p>A escala importa o tempo todo: uma disputa de fronteira é local e global ao mesmo tempo, uma organização supranacional atua acima do Estado e a redefinição de distritos atua abaixo dele.</p>
      <p>A figura são os Estados do mundo, cada um elevado a uma de quatro alturas, de modo que dois vizinhos nunca compartilham a mesma e toda fronteira fica marcada em tinta; em ${red('red')}, um por vez, os Estados que este capítulo visita.</p>
      <table class="data">
        <tr><th>tópico</th><th></th></tr>
        <tr><td>4.1</td><td>Introdução à geografia política</td></tr>
        <tr><td>4.2</td><td>Processos políticos</td></tr>
        <tr><td>4.3</td><td>Poder político e territorialidade</td></tr>
        <tr><td>4.4</td><td>Definição de fronteiras políticas</td></tr>
        <tr><td>4.5</td><td>A função das fronteiras políticas</td></tr>
        <tr><td>4.6</td><td>Fronteiras internas</td></tr>
        <tr><td>4.7</td><td>Formas de governança</td></tr>
        <tr><td>4.8</td><td>Definição dos fatores de devolução</td></tr>
        <tr><td>4.9</td><td>Desafios à soberania</td></tr>
        <tr><td>4.10</td><td>Consequências das forças centrífugas e centrípetas</td></tr>
      </table>
      <p>A Unidade 4 vale cerca de 12–17% do exame AP.</p>
`,
    cam: { target: [ST.cover + 0.5, 0, 0.6], az: 0, el: 64, dist: 76 }, lit: 'example', look: {}, scene: 'cover',
    fig: "Os Estados do mundo",
  },
  {
    kicker: '4.1', title: "Introdução à geografia política", sub: "Estados, nações e como se encaixam",
    body: `
      <p class="lede">Um <b>Estado</b> é uma unidade política: um território com população permanente, um governo e <b>soberania</b>, o direito reconhecido de governar a si mesmo sem interferência externa. Uma <b>nação</b> é um povo: um grupo que compartilha uma cultura, muitas vezes uma língua, uma religião, uma história e o sentimento de pertencerem juntos.</p>
      <p><b>O Estado.</b> A ideia moderna de Estados soberanos e territoriais costuma ser atribuída à Paz de Vestfália (${M.WESTPHALIA}), que encerrou a Guerra dos Trinta Anos ao reconhecer a autoridade de cada governante dentro de suas próprias fronteiras. A Convenção de Montevidéu (${M.MONTEVIDEO}) listou o que um Estado precisa: ${M.CRITERIA.join(', ')}. Na prática, o reconhecimento por outros Estados também importa: Taiwan cumpre todos os critérios, mas é reconhecido por poucos Estados, e as Nações Unidas, com ${M.UN.members} membros, não dão assento nem a ele nem a ${M.UN.observers.join(' and ')}, que são observadores. “País” é a palavra do dia a dia para um Estado.</p>
      <p><b>A nação.</b> Uma nação não precisa de território nem de governo para existir. Benedict Anderson chamou as nações de “comunidades imaginadas”: nenhum membro conhece mais do que alguns dos outros, e ainda assim eles se sentem unidos. O <b>nacionalismo</b> é a crença de que uma nação deve ter seu próprio Estado, ou a lealdade a esse Estado.</p>
      <table class="data">
        <tr><th>termo</th><th>significado</th><th>exemplos</th></tr>
        <tr><td>Estado-nação</td><td>um Estado cujo povo é, quase todo, uma só nação</td><td>${M.KINDS[0].eg}</td></tr>
        <tr><td>Estado multinacional</td><td>um Estado com duas ou mais nações</td><td>o Reino Unido (Inglaterra, Escócia, País de Gales, Irlanda do Norte), a Rússia</td></tr>
        <tr><td>nação multiestatal</td><td>uma nação que vive em dois ou mais Estados</td><td>${M.KINDS[2].eg}; os curdos</td></tr>
        <tr><td>nação sem Estado</td><td>uma nação sem um Estado próprio</td><td>${M.KINDS[3].eg}, os palestinos</td></tr>
        <tr><td>região autônoma ou semiautônoma</td><td>parte de um Estado com autogoverno em alguns assuntos</td><td>${M.KINDS[4].eg}, Hong Kong</td></tr>
      </table>
      <p><b>Os curdos</b> são o caso clássico de uma nação sem Estado e multiestatal. As estimativas de seu número vão de cerca de ${M.KURDS.lo} a ${M.KURDS.hi} milhões, sobretudo onde se encontram ${M.KURDS.states.slice(0, 3).join(', ')} e ${M.KURDS.states[3]}. Depois da Primeira Guerra Mundial, o Tratado de Sèvres (1920) lhes prometeu a chance de um Estado; o Tratado de Lausana (1923), que traçou as fronteiras da Turquia moderna, abandonou a ideia. A constituição do Iraque de ${M.KURDS.krg} reconhece a <b>Região do Curdistão</b>, com parlamento e forças de segurança próprios: uma região autônoma. Seu referendo de ${M.KURDS.vote} deu ${M.KURDS.yes}% pela independência, mas nenhum Estado o reconheceu e Bagdá retomou a cidade disputada de Kirkuk semanas depois.</p>
      <p>Poucos Estados são verdadeiros Estados-nação. Até o Japão e a Islândia têm minorias (os ainu e os ryukyuanos no Japão), e a maioria dos Estados é multinacional. A discrepância entre o mapa das nações e o mapa dos Estados é uma das principais fontes de conflito desta unidade.</p>
      <p>A figura: ${red('red')} as terras de maioria curda (aproximadamente) em quatro Estados; ${blue('blue')} a Região Autônoma do Curdistão do Iraque. Abaixo, os cinco encaixes como diagramas: as plataformas são Estados, as figuras são pessoas, em vermelho a nação em questão.</p>
`,
    cam: { target: [ST.nation, 0, -0.4], az: 0, el: 58, dist: 60 }, lit: 'kurds', look: {}, scene: 'nation',
    fig: "Nações e Estados",
  },
  {
    kicker: '4.2', title: "Processos políticos", sub: "colonialismo, imperialismo, independência e devolução",
    body: `
      <p class="lede">O mapa político é produto de processos históricos. O <b>colonialismo</b> e o <b>imperialismo</b> traçaram fronteiras em grande parte do mundo; os <b>movimentos de independência</b> e a <b>autodeterminação</b> transformaram colônias em Estados; e a <b>devolução</b> continua mudando o mapa dentro deles e entre eles.</p>
      <p>O <b>colonialismo</b> é o povoamento e o controle direto, por um Estado, de território além de suas fronteiras; o <b>imperialismo</b> é a extensão mais ampla do poder de um Estado sobre outros povos, pelo domínio, pela força ou pelo controle econômico. A primeira onda do colonialismo europeu (a partir dos anos 1500) tomou as Américas e entrepostos comerciais costeiros; a segunda, no fim dos anos 1800, tomou a África e boa parte da Ásia e do Pacífico. Na Conferência de Berlim (${M.BERLIN[0]}–${M.BERLIN[1]}), as potências europeias estabeleceram as regras para reivindicar a África; em 1914, só a Etiópia e a Libéria eram independentes.</p>
      <table class="data">
        <tr><th>potência em 1914</th><th>territórios africanos no mapa</th></tr>
        ${M.EMPIRES.map(p => `<tr><td>${p}</td><td>${Object.keys(M.AFRICA).filter(c => M.AFRICA[c][0] === p).length}</td></tr>`).join('')}
      </table>
      <p><b>Independência.</b> Duas guerras mundiais enfraqueceram as potências coloniais, e a Carta da ONU (1945) afirmou a <b>autodeterminação</b> dos povos, o direito de um povo escolher seu próprio governo. As colônias conquistaram a independência por negociação (Gana, ${M.AFRICA.Ghana[1]}, muitas vezes citada como a primeira da África Subsaariana) ou pela guerra (a Argélia, da França, ${M.AFRICA.Algeria[1]}; Angola e Moçambique, de Portugal, ${M.AFRICA.Angola[1]}). Em ${M.YEAR_OF_AFRICA}, o “Ano da África”, ${M.inYear(M.YEAR_OF_AFRICA).length} Estados africanos tornaram-se independentes. Os novos Estados mantiveram em sua maioria as fronteiras coloniais, que a Organização da Unidade Africana (1963) escolheu respeitar em vez de redesenhar, de modo que muitos contêm nações rivais ou dividem povos entre eles.</p>
      <p>A <b>devolução</b> é a transferência de poder de um governo central para as regiões, ou a divisão de um Estado em outros menores: a União Soviética em ${M.USSR.end}, a Iugoslávia a partir de ${M.YUGO.from}, o Sudão quando o Sudão do Sul se separou em ${M.SSUDAN.free}. A devolução pode ser pacífica (o “Divórcio de Veludo” da Tchecoslováquia, 1993) ou violenta (Iugoslávia). Os tópicos 4.8 e 4.9 voltam ao assunto.</p>
      <p>A figura: a África de 1914 a 2014. ${red("Vermelho")} é o domínio colonial (territórios britânicos mais altos, franceses em seguida, as outras potências mais baixos; as colônias alemãs passam às potências mandatárias depois da Primeira Guerra Mundial); cada Estado se torna ${blue('blue')} em sua independência e se eleva por um momento. A Eritreia e o Sudão do Sul aparecem em azul enquanto eram partes da Etiópia e do Sudão. O Saara Ocidental (cinza) nunca foi um Estado.</p>
`,
    cam: { target: [ST.process, 0, 0.6], az: 0, el: 70, dist: 72 }, lit: 'free', look: {}, scene: 'process',
    fig: "África, 1914–2014",
  },
  {
    kicker: '4.3', title: "Poder político e territorialidade", sub: "controle do espaço e dos recursos nele",
    body: `
      <p class="lede">O poder político se expressa geograficamente como controle sobre pessoas, terra e recursos. A <b>territorialidade</b> é a ligação das pessoas, de sua cultura e de seus sistemas econômicos com a terra: a tentativa de controlar uma área reivindicando-a e defendendo-a.</p>
      <p>A <b>territorialidade</b> atua em todas as escalas: o território de uma gangue, um condomínio fechado, a fronteira de um Estado, suas reivindicações sobre o mar. As ilhas artificiais da China nas Spratly, construídas a partir de 2013, e sua “linha dos nove traços” no Mar da China Meridional são territorialidade no mar: reivindicações sobre os peixes, o petróleo e o gás embaixo, rejeitadas por um tribunal internacional em 2016.</p>
      <p>O <b>neocolonialismo</b> é o controle de um Estado por outro, ou por empresas, por meio de pressão econômica, política ou cultural, e não do domínio direto: a dependência de empréstimos e de suas condições, da exportação de uma única matéria-prima ou de empresas estrangeiras donas de minas e plantações. Kwame Nkrumah, o primeiro presidente de Gana, deu-lhe esse nome em 1965. Os críticos veem padrões neocoloniais nas dívidas dos países pobres e em alguns investimentos estrangeiros em terras e minas africanas.</p>
      <p>Os <b>pontos de estrangulamento</b> são lugares estreitos em uma rota difícil de evitar: um estreito ou um canal. Quem controla um deles tem poder sobre o comércio que precisa passar. Pelo Estreito de Ormuz passaram cerca de ${M.HORMUZ.mbd} milhões de barris de petróleo por dia em ${M.HORMUZ.year}, cerca de ${M.HORMUZ.share}% do consumo mundial (EIA), de modo que ameaças de fechá-lo movem os preços mundiais do petróleo.</p>
      <table class="data">
        <tr><th>ponto de estrangulamento</th><th>por que importa</th></tr>
        ${M.CHOKE.map(k => `<tr><td>${k.name}</td><td>${k.what}</td></tr>`).join('')}
      </table>
      <p>As <b>zonas de fragmentação</b> (shatterbelts) são regiões pressionadas entre potências externas mais fortes e divididas internamente por conflitos étnicos, religiosos ou políticos, de modo que disputas locais se tornam guerras por procuração. O geógrafo Saul Cohen apontou o Oriente Médio e, durante a Guerra Fria, o Sudeste Asiático e a África Subsaariana; a Europa Oriental, entre a Alemanha e a Rússia, foi uma nas duas guerras mundiais. A guerra civil da Síria depois de 2011, com Rússia, Irã, Turquia e Estados Unidos envolvidos, mostra o padrão.</p>
      <p>A figura: ${red('red')} pontos de estrangulamento, o citado elevado, e petroleiros nas rotas que passam por eles; ${blue('blue')} o Oriente Médio como zona de fragmentação.</p>
`,
    cam: MAP(ST.power + 0.5, 0.2, 80), lit: 'choke', look: {}, scene: 'power',
    fig: "Pontos de estrangulamento",
  },
  {
    kicker: '4.4', title: "Definição de fronteiras políticas", sub: "quando e como uma fronteira foi traçada",
    body: `
      <p class="lede">As fronteiras são classificadas de duas maneiras: por <b>quando</b> foram traçadas, em relação ao povoamento da terra (antecedente, subsequente, superposta, relíquia), e por <b>como</b>, ou seja, pelo que seguem (consequente, geométrica e acidentes físicos como rios e montanhas).</p>
      <table class="data">
        <tr><th>tipo</th><th>significado</th><th>exemplo</th></tr>
        ${M.BTYPES.map(b => `<tr><td>${b.name}</td><td>${b.note}</td><td>${b.eg} (${b.when})</td></tr>`).join('')}
      </table>
      <p>As fronteiras <b>antecedentes</b> vieram antes das pessoas: o paralelo ${M.US_CANADA} entre os Estados Unidos e o Canadá foi fixado a oeste dos Grandes Lagos em 1818 e até o Pacífico em 1846, antes de a maior parte da terra ser povoada. (Ela também é geométrica.) As fronteiras <b>subsequentes</b> foram traçadas depois do povoamento, muitas vezes após conflitos, à medida que as culturas se desenvolviam; a fronteira China–Vietnã mudou ao longo de dois mil anos de contato e foi fixada por tratado em 1999. Uma fronteira <b>consequente</b> (ou etnográfica) é uma subsequente traçada para acompanhar uma divisão cultural, como a língua ou a religião: a partição de 1947 da Índia britânica por religião em Índia e Paquistão (o Paquistão Oriental tornou-se Bangladesh em 1971), que desenraizou talvez 15 milhões de pessoas.</p>
      <p>As fronteiras <b>superpostas</b> são impostas a uma área por potências externas, ignorando as culturas que já estavam lá: as fronteiras coloniais da África, ou o paralelo 38, que os Estados Unidos e a União Soviética escolheram em 1945 para dividir a Coreia entre si. Uma fronteira <b>relíquia</b> já não funciona, mas ainda deixa marca na paisagem: a fronteira interna alemã de ${M.INNER.from}–${M.INNER.to}, com o Muro de Berlim (${M.INNER.wall[0]}–${M.INNER.wall[1]}); a Muralha de Adriano; a Grande Muralha da China.</p>
      <p>As fronteiras <b>geométricas</b> são linhas retas de latitude ou longitude, comuns onde foram traçadas longe, sobre terras pouco conhecidas por quem as desenhava: o paralelo ${M.EGYPT_SUDAN} entre o Egito e o Sudão, muitas divisas estaduais dos EUA. As fronteiras <b>físicas</b> (naturais) seguem rios (o Rio Grande), montanhas (os Pireneus entre a França e a Espanha) ou lagos; parecem naturais, mas os rios mudam de curso e os divisores de águas são contestados.</p>
      <p>Uma fronteira pode ter vários rótulos: a da Coreia é superposta e era geométrica quando foi traçada; a linha EUA–Canadá é antecedente e geométrica.</p>
      <p>A figura: seis fronteiras reais, uma por tipo, ${red('red')} de um lado e ${blue('blue')} do outro; cada painel se ergue na sua vez. Na vez da relíquia, os dois lados se elevam à mesma altura: a fronteira desapareceu da terra.</p>
`,
    cam: { target: [ST.types, 0, 0.8], az: 0, el: 66, dist: 80 }, lit: 'superimposed', look: {}, scene: 'types',
    fig: "Seis fronteiras",
  },
  {
    kicker: '4.5', title: "A função das fronteiras políticas", sub: "do tratado ao posto de fronteira, e até o mar",
    body: `
      <p class="lede">As fronteiras marcam os limites da soberania: onde terminam as leis, os impostos e as forças armadas de um Estado e começam os de outro. Estabelecer uma exige quatro estágios, e cada estágio pode ser contestado.</p>
      <table class="data">
        <tr><th>estágio</th><th>a fronteira é</th></tr>
        ${M.STAGES.map(s => `<tr><td>${s.name}</td><td>${s.what}</td></tr>`).join('')}
      </table>
      <p>Uma fronteira é <b>definida</b> na linguagem jurídica de um tratado, <b>delimitada</b> quando é traçada em um mapa, <b>demarcada</b> quando é marcada no terreno com postes, cercas ou muros e <b>administrada</b> quando um Estado a fiscaliza: quem e o que pode cruzar, com alfândega e passaportes. Muitas fronteiras são definidas, mas nunca demarcadas; a fronteira Índia–China no Himalaia nunca foi acordada, e tropas dos dois países lutaram ali em 2020.</p>
      <p>As <b>disputas</b> são de vários tipos: <b>definicionais</b> (sobre a redação do tratado), <b>locacionais</b> (sobre por onde a linha passa no terreno, como quando uma fronteira fluvial se desloca), <b>operacionais</b> (sobre como a fronteira funciona: migração, contrabando) e <b>alocacionais</b> (sobre recursos que a atravessam, como campos de petróleo ou água). As fronteiras podem refletir ou criar poder: podem dividir um povo ou unir um Estado e, quando as condições políticas, econômicas e culturais mudam, podem ser redesenhadas.</p>
      <p><b>O mar.</b> A Convenção das Nações Unidas sobre o Direito do Mar (UNCLOS), assinada em ${M.UNCLOS.signed} e em vigor desde ${M.UNCLOS.force}, mede as zonas a partir da linha de base de um Estado costeiro (a linha da maré baixa ao longo de sua costa). Uma milha náutica equivale a ${M.NMI} km.</p>
      <table class="data">
        <tr><th>zona</th><th>até</th><th>o Estado costeiro</th></tr>
        <tr><td>mar territorial</td><td>${M.UNCLOS.terr} milhas náuticas (${(M.UNCLOS.terr * M.NMI).toFixed(1)} km)</td><td>é soberano, como em terra; navios estrangeiros têm apenas o direito de passagem inocente</td></tr>
        <tr><td>zona contígua</td><td>${M.UNCLOS.contig} milhas náuticas</td><td>pode fazer cumprir leis alfandegárias, fiscais, de imigração e de poluição</td></tr>
        <tr><td>zona econômica exclusiva (EEZ)</td><td>${M.UNCLOS.eez} milhas náuticas (${n(Math.round(M.UNCLOS.eez * M.NMI))} km)</td><td>só ele pode pescar e extrair petróleo, gás e minerais; outros Estados podem navegar e sobrevoá-la</td></tr>
        <tr><td>alto-mar</td><td>além</td><td>nenhum Estado é soberano</td></tr>
      </table>
      <p>Onde duas costas estão a menos de ${2 * M.UNCLOS.eez} milhas náuticas uma da outra, suas EEZs se sobrepõem e precisam ser divididas por acordo, uma fonte frequente de disputas (o Mar da China Meridional, os campos de gás do Mediterrâneo oriental). Um Estado pode reivindicar sua plataforma continental além da EEZ, até ${M.UNCLOS.shelf} milhas náuticas. Os Estados Unidos não ratificaram a UNCLOS, embora observem suas regras sobre as zonas.</p>
      <p>A figura: ao fundo, os quatro estágios, o citado elevado; na frente, as zonas em escala: ${red('red')} o mar territorial e a zona contígua, ${blue('blue')} a EEZ, e um navio zarpando por elas.</p>
`,
    cam: { target: [ST.sea - 2.0, 0, -1.2], az: 0, el: 44, dist: 50 }, lit: 'eez', look: {}, scene: 'sea',
    fig: "Fronteiras em terra e no mar",
  },
  {
    kicker: '4.6', title: "Fronteiras internas", sub: "distritos, redefinição de distritos e gerrymandering",
    body: `
      <p class="lede">As fronteiras dentro de um Estado o dividem em províncias, condados, cidades e distritos eleitorais. Onde essas linhas caem decide quem representa quem, de modo que elas também são políticas.</p>
      <p><b>Reapportionment e redistricting.</b> A Câmara dos Representantes dos EUA tem ${M.HOUSE.seats} cadeiras, divididas entre os estados por população depois de cada censo (<b>reapportionment</b>, a redistribuição das cadeiras). Depois do censo de 2020, o Texas ganhou ${M.HOUSE.gained.Texas} cadeiras, ${Object.keys(M.HOUSE.gained).filter(s => s !== 'Texas').join(', ')} uma cada; ${M.HOUSE.lost.join(', ')} perderam uma cada. Cada estado então redesenha suas linhas distritais para que os distritos tenham populações iguais (<b>redistricting</b>), na maioria dos estados pelo próprio legislativo.</p>
      <p>O <b>gerrymandering</b> é o desenho de distritos para dar vantagem a um partido ou grupo. A palavra data de ${M.GERRY}, quando um distrito de Massachusetts sancionado pelo governador Elbridge Gerry foi comparado a uma salamandra. Funciona por dois movimentos:</p>
      <ul>
        <li><b>concentração</b> (packing): concentrar os eleitores do outro lado em poucos distritos, que eles vencem por margens enormes e “desperdiçadas”;</li>
        <li><b>fragmentação</b> (cracking): espalhar os eleitores do outro lado de forma esparsa por muitos distritos, de modo que sejam minoria em cada um.</li>
      </ul>
      <table class="data">
        <tr><th>os mesmos ${M.VOTES.red + M.VOTES.blue} eleitores (hipotético)</th><th>cadeiras vermelhas</th><th>cadeiras azuis</th></tr>
        ${M.PLANS.map((P, i) => `<tr><td>${P.name}: ${P.how}</td><td>${S[i].red}</td><td>${S[i].blue}</td></tr>`).join('')}
      </table>
      <p>Com ${M.VOTES.red} eleitores vermelhos e ${M.VOTES.blue} azuis, ${(100 * M.VOTES.red / (M.VOTES.red + M.VOTES.blue)).toFixed(0)}% a ${(100 * M.VOTES.blue / (M.VOTES.red + M.VOTES.blue)).toFixed(0)}%, só o mapa pode dar ao vermelho de ${Math.min(...S.map(x => x.red))} cadeiras a ${Math.max(...S.map(x => x.red))} de ${M.GRID.seats}.</p>
      <p><b>Lei e limites.</b> A Lei dos Direitos de Voto de 1965 levou aos <b>distritos de maioria minoritária</b>, desenhados para que uma minoria racial pudesse eleger seus candidatos; a Suprema Corte decidiu em <i>Shaw v. Reno</i> (1993) que distritos desenhados principalmente com base na raça podem ser derrubados como inconstitucionais e, em <i>Rucho v. Common Cause</i> (2019), que os tribunais federais não podem julgar o gerrymandering partidário, deixando-o para os estados. Alguns estados (Califórnia, Arizona, Michigan) entregam a redefinição dos distritos a comissões independentes. Fronteiras internas em outros lugares também moldam a representação: no Reino Unido, Comissões de Fronteiras independentes traçam os distritos eleitorais.</p>
      <p>A figura: cinquenta eleitores, ${red('red')} ${M.VOTES.red} e ${blue('blue')} ${M.VOTES.blue}, sob três mapas de cinco distritos; a bandeira de cada distrito é seu vencedor, e as cadeiras ficam empilhadas à direita.</p>
`,
    cam: { target: [ST.district - 0.6, 0.4, 0.6], az: 0, el: 50, dist: 42 }, lit: 'pack', look: {}, scene: 'district',
    fig: "Três mapas dos mesmos votos",
  },
  {
    kicker: '4.7', title: "Formas de governança", sub: "Estados unitários e federais",
    body: `
      <p class="lede">Os Estados dividem o poder entre o governo nacional e as regiões de duas maneiras amplas. Um <b>Estado unitário</b> concentra o poder no governo central; um <b>Estado federal</b> o compartilha, por sua constituição, entre o governo nacional e estados ou províncias com poderes próprios.</p>
      <p>Os <b>Estados unitários</b> governam a partir do centro: existem governos regionais e locais, mas eles detêm só os poderes que o governo nacional lhes empresta, e este pode retomá-los. A forma convém a Estados compactos e culturalmente uniformes. A França, governada a partir de Paris por departamentos cujos prefeitos o governo nomeia, é o caso clássico; o Japão, a China, a Suécia e a maioria dos Estados do mundo são unitários.</p>
      <p>Os <b>Estados federais</b> dividem a soberania: a constituição dá alguns poderes ao governo nacional e reserva outros aos estados, e nenhum dos dois pode abolir o outro. A forma convém a Estados grandes (Estados Unidos, Rússia, Brasil, Austrália) ou que abrigam várias nações ou línguas (Suíça, Bélgica, Índia, Nigéria, Etiópia), pois permite que as regiões governem suas próprias escolas, polícia ou línguas. O sistema federal da Alemanha, com ${M.LANDER} Länder, foi concebido depois de 1945 para impedir que o poder voltasse a se concentrar.</p>
      <p>Há ${M.FEDERAL.length + M.FED_SMALL.length} federações pela contagem feita aqui (as ${M.FEDERAL.length} do mapa mais ${M.FED_SMALL.join(', ')}), mas elas incluem muitos dos maiores Estados, e cerca de duas em cada cinco pessoas no mundo vivem em uma (Forum of Federations).</p>
      <p><b>Entre os dois.</b> Os Estados unitários podem <b>devolver</b> poder sem se tornarem federações:</p>
      <table class="data">
        <tr><th>Estado unitário</th><th>devolvido a</th></tr>
        ${M.DEVOLVED.map(d => `<tr><td>${d.country === 'Greenland' ? 'Denmark' : d.country}</td><td>${d.what}</td></tr>`).join('')}
      </table>
      <p>Contrapartidas: um Estado unitário pode agir rápido e tratar todos igualmente, mas pode ignorar minorias regionais, o que pode alimentar o separatismo; um Estado federal acomoda a diversidade, mas pode ser lento, desigual de um estado para outro e consolidar divisões regionais.</p>
      <p>A figura: ${red('red')} as federações no mapa, ${blue('blue')} os Estados unitários que devolveram poder. Na frente, os dois modelos: no Estado unitário, o poder sai do centro para províncias que detêm só o que ele empresta; no Estado federal, os ${blue('blue')} estados têm poderes próprios, e o poder corre nos dois sentidos.</p>
`,
    cam: { target: [ST.govern, 0, 3.2], az: 0, el: 60, dist: 102 }, lit: 'federal', look: {}, scene: 'govern',
    fig: "Unitário e federal",
  },
  {
    kicker: '4.8', title: "Definição dos fatores de devolução", sub: "o que afasta as regiões do Estado",
    body: `
      <p class="lede">Vários fatores empurram um Estado para a <b>devolução</b>, a transferência de poder para suas regiões ou a separação delas: ${M.FACTORS.join(', ')}. A maioria dos casos reais combina vários.</p>
      <p><b>Geografia física.</b> Distância, montanhas e água separam as regiões do núcleo. Um <b>Estado fragmentado</b>, como a Indonésia, espalhada por milhares de ilhas, ou as Filipinas, tem dificuldade para integrá-las, e o separatismo se acendeu em Aceh, em Timor-Leste (independente em 2002) e em Mindanao. Ilhas distantes da capital (Córsega, Groenlândia) costumam ter identidades próprias.</p>
      <p><b>Separatismo étnico.</b> Uma nação concentrada em uma região, com língua ou religião próprias, pode buscar autonomia ou independência: Escócia, Catalunha, País Basco, Flandres, Kosovo, Quebec, no Canadá (referendos perdidos em 1980 e, por pouco, em 1995).</p>
      <p>O <b>terrorismo</b>, a violência contra civis para forçar mudanças políticas, foi usado por alguns movimentos separatistas: o IRA nos Troubles da Irlanda do Norte, a ETA no País Basco, a FLNC na Córsega, os separatistas chechenos na Rússia. Pode conquistar concessões ou endurecer o Estado contra eles.</p>
      <p><b>Problemas econômicos e sociais.</b> O desenvolvimento desigual alimenta ressentimento nos dois sentidos: as regiões mais ricas se opõem a subsidiar as mais pobres (Catalunha, Flandres, norte da Itália), e as regiões mais pobres ou negligenciadas protestam contra a exploração ou a exclusão (a discussão da Escócia sobre o petróleo do Mar do Norte).</p>
      <p>O <b>irredentismo</b> é a reivindicação de um Estado por território em um vizinho onde vivem pessoas de sua nação: a anexação da Crimeia à Ucrânia pela Rússia em 2014, reivindicada por seus falantes de russo; a tomada dos Sudetos pela Alemanha nazista (1938); a guerra da Somália com a Etiópia pelo Ogaden (1977–1978).</p>
      <table class="data">
        <tr><th>região</th><th>fatores</th><th></th></tr>
        ${M.DEVO.map(r => `<tr><td>${r.name}</td><td>${r.f.map(i => M.FACTORS[i]).join(', ')}</td><td>${r.what}</td></tr>`).join('')}
      </table>
      <p>O Parlamento da Escócia (${M.SCOT.parl}) mostra a devolução pensada para satisfazer uma região; seu referendo de ${M.SCOT.y} (${M.SCOT.yes}% sim, ${M.SCOT.no}% não) mostra a pressão continuando.</p>
      <p>A figura: ${red('red')} as regiões, a citada elevada; na frente, a matriz de fatores, um bloco vermelho onde um se aplica.</p>
`,
    cam: { target: [ST.devo, 0, -0.8], az: 0, el: 60, dist: 70 }, lit: 'matrix', look: {}, scene: 'devo',
    fig: "Regiões que se afastam",
  },
  {
    kicker: '4.9', title: "Desafios à soberania", sub: "rupturas, órgãos supranacionais e um clima em mudança",
    body: `
      <p class="lede">A soberania do Estado é desafiada por baixo, pela devolução e pela ruptura; por cima, por organizações supranacionais às quais os Estados cedem alguns poderes; e além das fronteiras, por problemas que nenhum Estado resolve sozinho, como a mudança climática.</p>
      <p><b>Devolução e ruptura.</b> A União Soviética se dissolveu em ${M.USSR.end} em ${M.USSR.republics} Estados independentes, seguindo as linhas de suas repúblicas. A Iugoslávia se desfez a partir de ${M.YUGO.from} em ${M.YUGO.states} Estados (Eslovênia, Croácia, Bósnia e Herzegovina, Sérvia, Montenegro, Macedônia do Norte e Kosovo), por meio de guerras que trouxeram a “limpeza étnica” e o genocídio de Srebrenica (1995). A Tchecoslováquia se dividiu pacificamente em 1993. O sul do Sudão, africano e em grande parte cristão ou animista, lutou por décadas contra o norte árabe e muçulmano; em seu referendo de ${M.SSUDAN.vote}, ${M.SSUDAN.yes}% votaram pela secessão, e o Sudão do Sul se tornou o membro mais novo da ONU.</p>
      <p>As <b>organizações supranacionais</b> são associações de três ou mais Estados que abrem mão de parte da soberania por objetivos comuns: comércio, defesa, meio ambiente.</p>
      <table class="data">
        <tr><th>organização</th><th>fundada</th><th>membros</th></tr>
        ${M.SUPRA.map(o => `<tr><td>${o.name}</td><td>${o.y}</td><td>${o.n}${o.note ? ` (${o.note})` : ''}</td></tr>`).join('')}
      </table>
      <p>A <b>União Europeia</b> vai mais longe: um mercado único com livre circulação de bens, capitais, serviços e pessoas; uma moeda comum, o euro, na maioria dos membros; leis que se sobrepõem às nacionais. Ela cresceu de seis membros em 1958 para ${M.euCount(2019)} antes de o Reino Unido sair em ${M.LEFT['United Kingdom']}, após um referendo de 2016 travado em grande parte em torno da soberania. A OTAN é uma aliança militar cujos membros se comprometem a tratar um ataque a um como um ataque a todos; a União Africana e a ASEAN coordenam a política e o comércio; o Conselho do Ártico reúne os oito Estados árticos.</p>
      <table class="data">
        <tr><th>entrou na CEE ou na UE</th><th></th></tr>
        ${Object.keys(M.EU).map(y => `<tr><td>${y}</td><td>${euIn(y)}</td></tr>`).join('')}
      </table>
      <p><b>Mudança climática.</b> A elevação dos mares ameaça o território dos Estados insulares de baixa altitude (Tuvalu, Kiribati, Maldivas), levantando a questão de se um Estado pode sobreviver à perda de suas terras; em 2023, a Austrália concordou em oferecer aos tuvaluanos o direito de se mudar para lá. O derretimento do gelo do Ártico abre novas rotas de navegação e recursos do fundo do mar, e os Estados árticos defendem reivindicações concorrentes sobre a plataforma continental.</p>
      <p>A figura: ${red('red')} cada Estado a partir do ano em que entrou na CEE ou na UE (a Alemanha Oriental com a unificação em ${M.EAST_JOIN}, o Reino Unido fora depois de ${M.LEFT['United Kingdom']}); ${blue('blue')}, sobre eles, os Estados nascidos das rupturas soviética, iugoslava e tchecoslovaca; a contagem no papel milimetrado.</p>
`,
    cam: { target: [ST.sover, 1.0, 0.6], az: 0, el: 56, dist: 66 }, lit: 'eu', look: {}, scene: 'sover',
    fig: "Europa, 1950–2026",
  },
  {
    kicker: '4.10', title: "Consequências das forças centrífugas e centrípetas", sub: "o que desfaz um Estado e o que o mantém unido",
    body: `
      <p class="lede">As <b>forças centrífugas</b> dividem um Estado e podem levá-lo ao fracasso; as <b>forças centrípetas</b> o unificam. Se um Estado se mantém coeso depende do equilíbrio entre elas, que pode mudar.</p>
      <p><b>Forças centrífugas</b>: o <b>nacionalismo étnico</b>, a lealdade de uma nação a si mesma acima do Estado; o <b>desenvolvimento desigual</b>, quando uma região prospera e outra é negligenciada; as <b>nações sem Estado</b> e os movimentos separatistas; a divisão religiosa; o governo fraco ou corrupto. Quando vencem, um Estado pode se desfazer ou se tornar um <b>Estado falido</b>, que já não consegue prover segurança ou serviços básicos nem controlar seu território: a Somália depois de 1991, sem governo central efetivo por duas décadas; o Iêmen e o Sudão do Sul, dilacerados pela guerra civil; o Afeganistão em certos períodos. Estados falidos podem se tornar refúgios para grupos armados e enviar refugiados através das fronteiras.</p>
      <p><b>Forças centrípetas</b>: o <b>nacionalismo</b> no sentido de uma identidade cívica compartilhada, construída com bandeiras, hinos, feriados e uma história nacional; as <b>instituições compartilhadas</b>, escolas públicas que ensinam uma língua e uma história, tribunais, um exército; a <b>infraestrutura compartilhada</b>, estradas, ferrovias e comunicações que ligam as regiões entre si e à capital (o Sistema Rodoviário Interestadual dos EUA, autorizado em ${M.INTERSTATE}; a rede de trens de alta velocidade da China); uma ameaça externa comum; e uma divisão justa da riqueza e do poder entre as regiões.</p>
      <table class="data">
        <tr><th>centrífugas (dividem)</th><th>centrípetas (unificam)</th></tr>
        <tr><td>nacionalismo étnico, separatismo</td><td>nacionalismo cívico, identidade compartilhada</td></tr>
        <tr><td>desenvolvimento desigual</td><td>infraestrutura compartilhada e integração econômica</td></tr>
        <tr><td>nações sem Estado dentro do Estado</td><td>instituições que incluem as minorias (devolução, federalismo)</td></tr>
        <tr><td>divisão religiosa ou linguística</td><td>uma língua comum ou a tolerância de várias</td></tr>
      </table>
      <p><b>Consequências.</b> Um mesmo Estado pode mostrar ambas. A Suíça, com quatro línguas nacionais, se mantém unida por meio do federalismo, da democracia direta e de uma forte identidade cívica. A Bélgica, dividida entre falantes de neerlandês e de francês, descentralizou tanto que ficou 541 dias sem governo eleito em 2010–2011. A Iugoslávia, onde o nacionalismo étnico sobrepujou uma identidade compartilhada depois de 1980, se despedaçou em guerra. O próprio nacionalismo corta nos dois sentidos: une um Estado-nação e divide um multinacional.</p>
      <p>A <b>devolução</b> como resposta pode fazer qualquer um dos dois: a autonomia pode satisfazer uma região (Escócia, o estatuto de autonomia da Catalunha) ou alimentar exigências por mais. A cooperação supranacional pode unir os Estados ou, como no Brexit, provocar uma reação em nome da soberania.</p>
      <p>A figura é um modelo, não dados: um Estado de seis regiões com três forças centrífugas ${red('red')} puxando para fora e três forças centrípetas ${blue('blue')} empurrando para dentro, cada uma subindo e descendo; enquanto o vermelho supera o azul, o Estado se racha.</p>
`,
    cam: { target: [ST.forces, 0, 0.4], az: 0, el: 52, dist: 46 }, lit: 'centrifugal', look: {}, scene: 'forces',
    fig: "Forças centrífugas e centrípetas",
  },
];

export const PLATES = {
  states: { text: `Os Estados do mundo, cada um em uma de quatro alturas, de modo que dois vizinhos nunca coincidem e toda fronteira aparece: o mapa político. A ONU tem ${M.UN.members} membros.`, facts: () => [["Membros da ONU", `${M.UN.members}`], ['observers', M.UN.observers.join(', ')]] },
  example: { text: "Estados que este capítulo visita, um por vez: um Estado-nação, um Estado multinacional, o Estado mais novo, uma federação, um Estado unitário, um Estado fragmentado.", facts: s => { const e = M.coverNow(s.c); return [['state', e.name], ['', e.what]]; } },
  kurds: { text: `Terras de maioria curda, aproximadamente, em ${M.KURDS.states.join(', ')}: uma nação de talvez ${M.KURDS.lo}–${M.KURDS.hi} milhões sem Estado.`, facts: () => [['people', `cerca de ${M.KURDS.lo}–${M.KURDS.hi} milhões (estimativas)`], ['states', M.KURDS.states.join(', ')]] },
  krg: { text: `A Região do Curdistão do Iraque: autônoma sob a constituição do Iraque de ${M.KURDS.krg}, com parlamento e forças próprios. Seu referendo de independência de ${M.KURDS.vote} não foi reconhecido.`, facts: () => [['autonomy', `${M.KURDS.krg} constitution`], ['referendum', `${M.KURDS.vote}: ${M.KURDS.yes}% sim`]] },
  ...Object.fromEntries(M.KINDS.map(k => [k.key, { text: `Um ${k.name}: ${{ nstate: "um Estado, uma nação (quase).", multinational: "um Estado, várias nações.", multistate: "uma nação espalhada por dois ou mais Estados.", stateless: "uma nação, em vermelho, que é minoria em cada um de vários Estados e não tem nenhum próprio.", autonomous: "uma região de um Estado, elevada, com autogoverno em alguns assuntos." }[k.key]}`, facts: () => [['example', k.eg], ["Estados desenhados", `${k.states}`]] }])),
  colonies: { text: "Domínio colonial na África: territórios britânicos mais altos, franceses em seguida, as outras potências (alemã, belga, portuguesa, italiana, espanhola) mais baixos. As colônias alemãs passam às potências mandatárias depois da Primeira Guerra Mundial.", facts: s => { const y = M.afYear(s.c); return [['year', Y(y)], ["ainda não independente", `${M.AF_STATES.length - M.afFree(y)}`]]; } },
  free: { text: "Estados africanos independentes, cada um a partir de seu dia da independência; Etiópia e Libéria o tempo todo (a Itália ocupou a Etiópia em 1936–1941).", facts: s => { const y = M.afYear(s.c); return [['year', Y(y)], ['independent', `${M.afFree(y)} of ${M.AF_STATES.length}`], [`${M.YEAR_OF_AFRICA}`, `${M.inYear(M.YEAR_OF_AFRICA).length} states`]]; } },
  wsahara: { text: "Saara Ocidental: espanhol até 1975, desde então mantido em grande parte pelo Marrocos e reivindicado pela Frente Polisário; um território não autônomo, não um Estado.", facts: () => [["espanhol até", '1975']] },
  shatter: { text: "O Oriente Médio como zona de fragmentação: dividido internamente por religião, etnia e política, e disputado por potências externas.", facts: () => [["Estados mostrados", `${M.SHATTER.length}`]] },
  choke: { text: "Pontos de estrangulamento: estreitos e canais por onde o comércio precisa passar. Quem controla um deles tem poder sobre o comércio.", facts: s => { const k = M.chokeNow(s.c); return [['now', k.name], ['', k.what]]; } },
  tankers: { text: "Petroleiros em três rotas pelos pontos de estrangulamento: do Golfo Pérsico ao Leste da Ásia (Ormuz, Malaca), à Europa (Ormuz, Bab-el-Mandeb, Suez, Gibraltar) e da Costa do Golfo dos EUA pelo Panamá.", facts: () => M.ROUTES.map(r => [r.name, `${r.ships} petroleiros mostrados`]) },
  ...Object.fromEntries(M.BTYPES.map(b => [b.key, { text: `Uma fronteira ${b.name}, ${b.note}: ${b.eg} (${b.when}).`, facts: () => [['type', b.name], ['example', b.eg], ['drawn', b.when]] }])),
  coast: { text: "Um Estado costeiro. Suas zonas no mar são medidas a partir da linha de base, a linha da maré baixa ao longo de sua costa.", facts: () => [["milha náutica", `${M.NMI} km`]] },
  terr: { text: `O mar territorial, até ${M.UNCLOS.terr} milhas náuticas: soberano, como em terra, com passagem inocente para navios estrangeiros. A zona contígua, até ${M.UNCLOS.contig}: leis alfandegárias, de imigração e de poluição.`, facts: s => [['ship', `a ${Math.round(M.shipAt(s.c))} mn`], ['zone', M.zoneAt(M.shipAt(s.c))]] },
  eez: { text: `A zona econômica exclusiva, até ${M.UNCLOS.eez} milhas náuticas (UNCLOS, ${M.UNCLOS.signed}): só o Estado costeiro pode pescar e extrair petróleo, gás e minerais.`, facts: s => [['ship', `a ${Math.round(M.shipAt(s.c))} mn (${Math.round(M.shipAt(s.c) * M.NMI)} km)`], ['zone', M.zoneAt(M.shipAt(s.c))]] },
  high: { text: "O alto-mar: além de toda EEZ, aberto a todos.", facts: () => [] },
  ship: { text: "Um navio estrangeiro zarpando da costa: o que pode fazer depende da zona em que está.", facts: s => [['distance', `${Math.round(M.shipAt(s.c))} nmi`], ['zone', M.zoneAt(M.shipAt(s.c))]] },
  ...Object.fromEntries(M.STAGES.map(st => [st.key, { text: `Uma fronteira ${st.name}: ${st.what}.`, facts: () => [['stage', `${M.STAGES.indexOf(st) + 1} of ${M.STAGES.length}`]] }])),
  voters: { text: `Os eleitores de um estado hipotético: ${M.VOTES.red} vermelhos, ${M.VOTES.blue} azuis, em ${M.GRID.cols * M.GRID.rows} seções eleitorais.`, facts: () => [['red', `${M.VOTES.red}`], ['blue', `${M.VOTES.blue}`]] },
  ...Object.fromEntries(M.PLANS.map((P, i) => [P.key, { text: `${P.name[0].toUpperCase() + P.name.slice(1)}: ${P.how}.`, facts: () => [["cadeiras vermelhas", `${S[i].red}`], ["cadeiras azuis", `${S[i].blue}`], ['districts', S[i].districts.map(d => `${d.red}–${d.blue}`).join(' · ')]] }])),
  seats: { text: "As cadeiras que cada plano dá, uma por distrito.", facts: s => { const P = M.PLANS[M.planNow(s.c).k], r = M.seats(P); return [['plan', P.name], ['red', `${r.red}`], ['blue', `${r.blue}`]]; } },
  federal: { text: `Federações: ${M.FEDERAL.length} no mapa (e ${M.FED_SMALL.join(', ')}). Suas constituições dividem o poder entre o governo nacional e os estados.`, facts: () => [["no mapa", `${M.FEDERAL.length}`]] },
  devolved: { text: "Estados unitários que devolveram poder a regiões próprias sem se tornarem federações.", facts: () => M.DEVOLVED.map(d => [d.country, d.what]) },
  unitary: { text: "Um Estado unitário: o poder sai do centro para províncias que detêm só o que ele lhes empresta.", facts: () => [['example', 'France']] },
  federation: { text: "Um Estado federal: a constituição dá aos estados poderes próprios, e o poder corre nos dois sentidos.", facts: () => [['example', "Estados Unidos, Alemanha, Índia"]] },
  ...Object.fromEntries(M.DEVO.map(r => [r.key, { text: `${r.name}: ${r.what}.`, facts: () => [['factors', r.f.map(i => M.FACTORS[i]).join(', ')]] }])),
  matrix: { text: "Quais fatores de devolução se aplicam a cada região: um bloco vermelho onde um se aplica. A maioria das regiões combina vários.", facts: s => { const r = M.DEVO[M.devoNow(s.c).k]; return [['region', r.name], ['factors', r.f.map(i => M.FACTORS[i]).join(', ')]]; } },
  eu: { text: "A União Europeia (a CEE até 1993), cada Estado a partir de sua adesão; a Alemanha Oriental com a unificação em 1990; o Reino Unido saiu em 2020.", facts: s => { const y = M.euYear(s.c); return [['year', Y(y)], ['members', `${M.euCount(y)}`]]; } },
  newstates: { text: "Estados nascidos das rupturas da União Soviética (1991), da Iugoslávia (a partir de 1991) e da Tchecoslováquia (1993).", facts: s => { const y = M.euYear(s.c); return [['year', Y(y)], ["novos Estados no mapa", `${M.newCount(y)}`]]; } },
  count: { text: "Membros da CEE e da UE por ano.", facts: s => [['members', `${M.euCount(M.euYear(s.c))}`]] },
  state: { text: "Um Estado de seis regiões. Ele se sustenta enquanto as forças centrípetas (azul) superam as centrífugas (vermelho); as intensidades são ilustrativas.", facts: s => { const x = M.sums(s.c); return [['centrifugal', x.out.toFixed(1)], ['centripetal', x.inn.toFixed(1)]]; } },
  centrifugal: { text: "As forças centrífugas dividem um Estado: nacionalismo étnico, desenvolvimento desigual, nações sem Estado e separatismo.", facts: s => M.FORCES.filter(f => f.pal === 'red').map(f => [f.name, M.pull(f, s.c).toFixed(1)]) },
  centripetal: { text: "As forças centrípetas unificam um Estado: o nacionalismo como identidade compartilhada, infraestrutura compartilhada, instituições compartilhadas.", facts: s => M.FORCES.filter(f => f.pal === 'blue').map(f => [f.name, M.pull(f, s.c).toFixed(1)]) },
};
function Y(y) { return `${Math.floor(y)}`; }
