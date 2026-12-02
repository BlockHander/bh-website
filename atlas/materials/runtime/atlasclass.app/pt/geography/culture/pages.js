// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number and list the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const red = t => `<span style="color:var(--red)">${t}</span>`, blue = t => `<span style="color:var(--blue)">${t}</span>`;
const MAP = (X, dx = 0) => ({ target: [X + dx, 0, 0.6], az: 0, el: 62, dist: 96 });
const EASEL = X => ({ target: [X + 0.5, 1.5, -2.4], az: 0, el: 54, dist: 100 });
const H = M.hearth, S = M.share, SP = Object.fromEntries(M.SPREAD.map(r => [r.to, r]));
const n = x => x.toLocaleString('en-US');
const list = xs => xs.length < 3 ? xs.join(' and ') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`;
const D = M.diff, CO = M.COLONIAL, Q = M.QUEBEC, HS = M.HS;
const nIE = M.TOP.filter(r => r.fam === 'Indo-European').length;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Padrões e processos culturais", sub: "paisagens, difusão, religião e língua",
    body: `
      <p class="lede">Cultura é tudo o que um grupo de pessoas aprende e compartilha: sua língua, religião, comida, roupas, música, edifícios e crenças sobre o que é certo. Ela não está espalhada de modo uniforme pela Terra. Começa em lugares específicos, se desloca e, onde se instala, refaz a terra.</p>
      <p>A geografia humana pergunta <b>onde</b> uma cultura é encontrada, <b>por que ali</b> e <b>como chegou lá</b>. A unidade tem três grandes ideias. Primeiro, a cultura deixa uma marca visível: a <b>paisagem cultural</b> de casas, templos, campos e plantas de ruas. Segundo, a cultura se organiza em <b>padrões regionais</b> (de língua, religião e etnia) que podem manter um país unido ou separá-lo. Terceiro, a cultura <b>se difunde</b>: levada por migrantes, espalhada pelo contato, imposta por impérios, transmitida por telefones e transformada pelos lugares aonde chega.</p>
      <p>A figura é essa terceira ideia em um mapa-múndi: a partir de ${red('red')} berços, as quatro religiões <b>universalizantes</b> se espalham por seus caminhos, cada uma chegando em seu ano (o budismo ao Sri Lanka por volta de ${M.yr(SP['Sri Lanka'].b)}, o cristianismo a Roma em uma geração depois de Jesus, o islamismo à Espanha em ${SP['Spain'].b}); os ${blue('blue')} berços das religiões <b>étnicas</b>, o hinduísmo no sul da Ásia e o judaísmo no Levante, permanecem em grande parte onde começaram.</p>
      <table class="data">
        <tr><th>tópico</th><th></th></tr>
        <tr><td>3.1</td><td>Introdução à cultura</td></tr>
        <tr><td>3.2</td><td>Paisagens culturais</td></tr>
        <tr><td>3.3</td><td>Padrões culturais</td></tr>
        <tr><td>3.4</td><td>Tipos de difusão</td></tr>
        <tr><td>3.5</td><td>Causas históricas da difusão</td></tr>
        <tr><td>3.6</td><td>Causas contemporâneas da difusão</td></tr>
        <tr><td>3.7</td><td>Difusão da religião e da língua</td></tr>
        <tr><td>3.8</td><td>Efeitos da difusão</td></tr>
      </table>
      <p>A Unidade 3 representa cerca de 12–17% da prova AP.</p>`,
    cam: { target: [ST.cover + 0.5, 0, 0.6], az: 0, el: 70, dist: 96 }, lit: 'spread', look: {}, scene: 'cover',
    fig: "Berços e caminhos das principais religiões",
  },
  {
    kicker: '3.1', title: "Introdução à cultura", sub: "traços, cultura popular tradicional e de massa, e como julgamos os outros",
    body: `
      <p class="lede">Cultura são as práticas, tecnologias, atitudes e comportamentos compartilhados que uma sociedade aprende e transmite. Os geógrafos a estudam peça por peça e lugar por lugar.</p>
      <p>Os <b>traços culturais</b> são elementos isolados de uma cultura: um alimento, uma peça de roupa, um feriado, uma palavra. Os traços que andam juntos formam um <b>complexo cultural</b> (os traços, por exemplo, da cultura mexicana ou do pastoreio de renas dos sámi). Um <b>berço cultural</b> é o lugar onde um traço ou complexo começou. Um traço pode ser uma coisa material, um <b>artefato</b> (uma casa, uma ferramenta); uma instituição social, um <b>sociofato</b> (uma estrutura familiar, uma escola); ou uma ideia, um <b>mentifato</b> (uma crença, um valor).</p>
      <p>A <b>cultura folk</b> (popular tradicional) é a cultura tradicional de um grupo pequeno e homogêneo, muitas vezes rural e isolado: feita à mão, lenta para mudar, transmitida pela palavra e pelo exemplo e estreitamente ligada ao ambiente local. Difere de lugar para lugar, mas muda pouco, em um mesmo lugar, ao longo do tempo. A <b>cultura popular</b> (de massa) é a cultura de sociedades grandes, diversas e geralmente urbanas: produzida em massa, de mudança rápida, espalhada pela mídia e pelo comércio e muito parecida de um lugar para outro. Ao se espalhar, pode substituir formas locais, deixando o que Edward Relph chamou de <b>não lugar</b> (placelessness): paisagens que se parecem onde quer que você esteja.</p>
      <table class="data">
        <tr><th></th><th>cultura folk</th><th>cultura popular</th></tr>
        <tr><td>grupo</td><td>pequeno, homogêneo, muitas vezes rural</td><td>grande, diverso, muitas vezes urbano</td></tr>
        <tr><td>se espalha por</td><td>relocação, devagar</td><td>difusão hierárquica e por contágio, rápido</td></tr>
        <tr><td>no espaço</td><td>varia de lugar para lugar</td><td>semelhante de lugar para lugar</td></tr>
        <tr><td>no tempo</td><td>muda devagar</td><td>muda rápido (modismos)</td></tr>
        <tr><td>exemplos</td><td>roupas amish, tecido kente, habitação tradicional</td><td>fast food, música em streaming, tênis</td></tr>
      </table>
      <p>A <b>habitação tradicional</b> é o exemplo clássico. O geógrafo Fred Kniffen rastreou os primeiros tipos de casa americanos até três berços do leste: ${list(M.FOLK.villages.map(v => `<b>${v.name}</b> (${v.house})`))}. Os colonos levaram cada tipo para o oeste pelas rotas em que migraram, de modo que as casas mapeiam as migrações. Depois de 1945, casas suburbanas construídas em série, iguais do Maine à Califórnia, se espalharam por toda parte.</p>
      <p>Os <b>tabus</b>, restrições ao comportamento impostas pelo costume, também são traços: a maioria dos hindus não come carne bovina, e muçulmanos e judeus não comem carne de porco, o que molda a agricultura e o comércio de regiões inteiras.</p>
      <p><b>Julgar outras culturas.</b> <b>Etnocentrismo</b> é julgar outra cultura pelos padrões da própria, em geral como inferior. <b>Relativismo cultural</b> é a tentativa de entender uma cultura em seus próprios termos, por seus valores e seu ambiente. Os geógrafos praticam o relativismo como método: explicar por que as pessoas fazem o que fazem onde o fazem, antes de julgar.</p>
      <p>A figura: três aldeias, uma em cada berço de Kniffen, cada uma com sua casa; depois uma casa de loteamento de telhado ${red('red')} substitui ${M.FOLK.swap[0].length} das ${M.FOLK.per} casas de cada aldeia, e os três lugares começam a se parecer. (As aldeias são hipotéticas.)</p>`,
    cam: { target: [ST.folk + 1.0, 0.3, 0.4], az: 0, el: 38, dist: 44 }, lit: 'tract', look: {}, scene: 'folk',
    fig: "Casas tradicionais e uma casa de loteamento",
  },
  {
    kicker: '3.2', title: "Paisagens culturais", sub: "o que as pessoas constroem e o que isso diz sobre elas",
    body: `
      <p class="lede">Uma <b>paisagem cultural</b> é a marca visível da atividade humana na terra: campos, cercas, casas, locais de culto, estradas, placas. Carl Sauer (1925) resumiu assim: a cultura é o agente, a área natural é o meio e a paisagem cultural é o resultado. Ler uma paisagem diz quem vive ali e o que valoriza.</p>
      <p><b>Ocupação sucessiva (sequent occupance).</b> Um lugar é ocupado por um grupo depois do outro, e cada um deixa uma camada: Derwent Whittlesey (1929) chamou isso de <b>ocupação sucessiva</b>. A <b>Santa Sofia</b>, em Istambul, é o caso de livro didático. Justiniano a construiu como igreja, concluída em ${HS.built}; os cruzados a transformaram em catedral latina (${HS.latin.join('–')}); depois da conquista otomana de ${HS.mosque}, tornou-se mesquita, e quatro minaretes se ergueram em volta; a República Turca laica a transformou em museu em ${HS.museum}; em ${HS.again}, voltou a ser mesquita. Cada uso deixou sua marca: mosaicos cristãos sob o reboco otomano, medalhões árabes sob a cúpula bizantina.</p>
      <p><b>Arquitetura tradicional e pós-moderna.</b> A arquitetura <b>tradicional</b> usa materiais e projetos locais, adequados ao clima e à cultura: adobe no Sudoeste seco, casas sobre palafitas nos trópicos alagados, casas de paredes grossas com pátio no Oriente Médio. A arquitetura <b>pós-moderna</b>, do fim do século XX, mistura estilos de forma lúdica, enquanto o <b>arranha-céu</b> de vidro e aço se tornou o sinal global de poder econômico (o Burj Khalifa, em Dubai, 828 m, inaugurado em 2010). Estilos globais podem produzir não lugares; os locais expressam identidade.</p>
      <p>Os <b>espaços sagrados</b> são lugares que uma religião considera santos e marcam a paisagem: Meca, em direção à qual os muçulmanos rezam; a Cidade Velha de Jerusalém, sagrada para os judeus (o Muro das Lamentações), os cristãos (a Igreja do Santo Sepulcro) e os muçulmanos (a Cúpula da Rocha e Al-Aqsa), e por isso há tanto tempo disputada; Varanasi, no Ganges, para os hindus; Bodh Gaya para os budistas; o Templo Dourado de Amritsar para os siques. A religião também molda a paisagem do dia a dia: torres de igreja, minaretes, pagodes, cemitérios, santuários à beira da estrada.</p>
      <p>Os <b>padrões de uso da terra</b> também carregam cultura. Os colonos franceses traçaram <b>lotes longos</b>, faixas estreitas que se afastam de um rio, em Quebec e na Louisiana; as colônias britânicas originais usaram <b>metes and bounds</b>, parcelas irregulares delimitadas por árvores, riachos e pedras; a Land Ordinance dos EUA de 1785 impôs a grade de <b>township and range</b> de milhas quadradas por todo o Oeste. Sobrevoe o Meio-Oeste e você vê a grade.</p>
      <table class="data">
        <tr><th>a Santa Sofia</th><th>desde</th><th>sob</th></tr>
        ${M.HS_USE.map(r => `<tr><td>${r.use}</td><td>${r.from}</td><td>${r.who}</td></tr>`).join('')}
      </table>
      <p>A figura: o edifício se ergue sobre as camadas de seus usos, ${blue('blue')} a igreja, ${red('red')} a mesquita (e seus minaretes), cinza o museu; a linha do tempo abaixo vai de ${M.LAND.from} até hoje.</p>`,
    cam: { target: [ST.land, 1.6, 1.8], az: -14, el: 20, dist: 44 }, lit: 'layers', look: {}, scene: 'land',
    fig: "Ocupação sucessiva: a Santa Sofia",
  },
  {
    kicker: '3.3', title: "Padrões culturais", sub: "regiões de língua, religião e etnia",
    body: `
      <p class="lede">Língua, religião e etnia se distribuem pela Terra em <b>padrões regionais</b>, e esses padrões moldam como as pessoas usam o espaço, quem pertence a onde e se um país se mantém unido.</p>
      <p><b>Religião.</b> A maioria dos países tem uma religião majoritária, e as regiões são claras: o cristianismo nas Américas, na Europa, na Rússia, no sul da África e na Oceania; o islamismo do norte da África pelo Oriente Médio e pela Ásia Central até a Indonésia; o hinduísmo na Índia e no Nepal; o budismo no Sudeste Asiático continental, no Sri Lanka e na Mongólia. No leste da Ásia, a maioria das pessoas não segue uma única religião ou mistura religião popular, budismo e ideias confucionistas ou taoístas.</p>
      <table class="data">
        <tr><th>o mundo, 2020</th><th>%</th><th>bilhões</th></tr>
        ${M.SHARES.map(r => `<tr><td>${r.name}</td><td>${r.pct}</td><td>${r.bn < 0.1 ? "menos de 0.1" : r.bn.toFixed(1)}</td></tr>`).join('')}
      </table>
      <p>(Pew Research Center, 2025. “Sem afiliação” são os que não declaram religião; a maioria vive na China.)</p>
      <p><b>Língua e etnia.</b> Uma <b>etnia</b> é a identidade de um grupo com ancestralidade, tradição cultural e, muitas vezes, pátria em comum; a língua e a religião costumam ser suas marcas. Dentro de um país, os grupos étnicos se agrupam: os <b>enclaves étnicos</b>, como os bairros chineses (Chinatowns), a Little Havana de Miami ou os bairros árabe-americanos de Dearborn, permitem que os migrantes mantenham a língua, a comida e o culto, e remodelam a paisagem com placas, lojas e templos.</p>
      <p><b>Forças centrípetas e centrífugas.</b> Uma força <b>centrípeta</b> une um Estado: língua ou religião comum, hino e feriados nacionais, bons transportes, um inimigo comum. Uma força <b>centrífuga</b> o divide. Na <b>Bélgica</b>, o norte flamengo, de língua holandesa, e o sul valão, de língua francesa, têm seus próprios partidos e governos. O <b>Quebec</b>, de língua francesa, votou sobre a independência em ${Q.first} (${Q.first_yes}% a favor) e em ${Q.y}, quando perdeu por pouco: ${Q.yes}% sim contra ${Q.no}% não. No <b>Sri Lanka</b>, a maioria em grande parte budista e de língua cingalesa e a minoria em grande parte hindu e de língua tâmil travaram uma guerra civil de 1983 a 2009. O mesmo traço pode funcionar nos dois sentidos: uma língua comum une; duas línguas podem dividir.</p>
      <p><b>Etnia e gênero no espaço.</b> As culturas atribuem espaços a grupos. A segregação, por lei (o apartheid da África do Sul) ou por costume e mercado imobiliário, coloca grupos étnicos em bairros separados. O gênero também molda o espaço: em muitos lugares o acesso das mulheres ao espaço público, às escolas e aos empregos é limitado (a Arábia Saudita só permitiu que mulheres dirigissem em junho de 2018), e a casa e o mercado são lugares marcados pelo gênero. Tais atitudes mudam com o tempo e diferem de lugar para lugar.</p>
      <p>A figura: a religião majoritária de cada país (estimativas do Pew para 2010), ${red('red')} cristã, ${blue('blue')} muçulmana, cinza hindu ou budista, branco sem maioria; ao fundo, as parcelas do mundo em 2020.</p>`,
    cam: EASEL(ST.pattern), lit: 'christian', look: {}, scene: 'pattern',
    fig: "Onde cada religião é majoritária",
  },
  {
    kicker: '3.4', title: "Tipos de difusão", sub: "como um traço vai de seu berço para todos os outros lugares",
    body: `
      <p class="lede">A <b>difusão</b> é a propagação de um traço de seu <b>berço</b> para outros lugares. Há duas famílias: na <b>difusão por relocação</b>, as pessoas se mudam e levam o traço consigo; na <b>difusão por expansão</b>, o traço se espalha para fora e continua forte em casa.</p>
      <p><b>Difusão por relocação.</b> Os migrantes levam sua língua, religião e comida para um novo lugar, pulando os lugares intermediários: refugiados hmong do Laos levaram sua cultura para Minnesota; católicos irlandeses levaram a sua para Boston; o cristianismo chegou às Américas com colonos espanhóis e portugueses. O traço não continua necessariamente a se espalhar a partir do novo lugar.</p>
      <p>A <b>difusão por expansão</b> tem três formas:</p>
      <ul>
        <li><b>Por contágio</b>: de pessoa para pessoa e de lugar para lugar, do mais próximo ao mais distante, como uma doença (COVID-19), um boato ou um vídeo viral. A distância importa: quanto mais longe do berço, mais tarde e mais fraco (<b>atrito da distância</b>, distance decay).</li>
        <li><b>Hierárquica</b>: das pessoas ou lugares mais importantes para os menos importantes, a <b>hierarquia urbana</b> das grandes cidades até as vilas, pulando o campo entre elas: a moda e as novas tecnologias chegam a Nova York, Londres e Tóquio antes das cidades pequenas. A difusão <b>hierárquica reversa</b> segue o caminho oposto: o Walmart abriu em ${M.WALMART.y} em ${M.WALMART.where} e se espalhou por cidades pequenas antes de entrar nas grandes; o hip-hop subiu dos bairros do Bronx para o mainstream.</li>
        <li><b>Por estímulo</b>: a ideia de fundo se espalha, mas o próprio traço muda ao ser adotado. Sequoyah, que não sabia ler inglês, viu que a escrita funcionava e, em ${M.SEQUOYAH}, criou um silabário para o cherokee; o McDonald’s na Índia não vende carne bovina, e o Big Mac foi refeito como sanduíche de frango.</li>
      </ul>
      <p>A difusão real mistura tipos: uma música nova pode saltar entre grandes cidades (hierárquica), se espalhar de amigo para amigo (por contágio) e ser remixada em cada país (por estímulo). As <b>barreiras</b> a retardam: distância, montanhas e oceanos, língua, religião e governos que censuram ou proíbem.</p>
      <p>A figura: um conjunto de ${M.TOWN_N} cidades hipotéticas, dimensionadas pela regra da ordem-tamanho, repetido cinco vezes. Em cada um, o traço ${red('red')} se espalha do berço circulado em uma ordem diferente; na difusão por estímulo ele chega modificado (${blue('blue')}); na difusão por relocação, migrantes o levam pela região até ${M.DIFF.find(d => d.key === 'relocation').t.filter(Number.isFinite).length - 1} cidades, e as outras ${M.RELOC.never} nunca o recebem.</p>`,
    cam: { target: [ST.types + 1.2, 0, 0.8], az: 0, el: 62, dist: 72 }, lit: 'contagious', look: {}, scene: 'types',
    fig: "Cinco maneiras de um traço se espalhar",
  },
  {
    kicker: '3.5', title: "Causas históricas da difusão", sub: "colonialismo, imperialismo e comércio",
    body: `
      <p class="lede">Antes da era moderna da comunicação, a cultura se espalhava principalmente para onde as pessoas iam: com o <b>colonialismo</b> (povoar e governar outras terras), o <b>imperialismo</b> (controlar outros povos, com ou sem povoá-los) e o <b>comércio</b>.</p>
      <p><b>Colonialismo e imperialismo.</b> A partir da década de 1490, os impérios europeus levaram suas línguas, religiões e costumes pelo mundo, por relocação (colonos) e impondo-os aos colonizados (escolas, igrejas, tribunais e repartições que funcionavam na língua do colonizador). O resultado está no mapa hoje: neste mapa, o inglês é língua oficial em ${CO.english.length} países, o espanhol ou o português em ${CO.iberian.length} e o francês em ${CO.french.length}. As missões espanholas converteram grande parte das Américas ao catolicismo; o domínio britânico fez do inglês a língua do governo na Índia, na Nigéria e no Quênia. Trabalhadores contratados (indentured), levados pelos britânicos da Índia a Trinidad, Fiji e Maurício, levaram o hinduísmo consigo.</p>
      <p><b>Comércio.</b> Os mercadores espalhavam ideias além de mercadorias. Comerciantes muçulmanos levaram o islamismo pelo Oceano Índico até a costa suaíli e a Indonésia, hoje o maior país de maioria muçulmana; as Rotas da Seda levaram o budismo à China.</p>
      <p><b>Língua franca.</b> Quando pessoas de línguas diferentes precisam lidar umas com as outras, usam uma <b>língua franca</b>, uma língua comum do comércio e da diplomacia: o <b>suaíli</b> na África Oriental, o latim na Europa medieval, o árabe no mundo islâmico, o russo na União Soviética e, hoje, o <b>inglês</b>, a língua dos negócios, da ciência, da aviação e da internet.</p>
      <p><b>Pidgins, crioulos e crioulização.</b> Onde colonizadores, comerciantes e trabalhadores escravizados ou contratados se encontraram, surgiram línguas mistas simplificadas, os <b>pidgins</b>, para a comunicação básica. Quando as crianças crescem falando um pidgin como primeira língua, ele se torna um <b>crioulo</b> completo: ${M.CREOLES.map(c => `${c.name} (de base ${c.base}, ${c.where})`).join('; ')}. A <b>crioulização</b> é essa mistura de culturas em algo novo, na língua, na música e na comida.</p>
      <p>A figura: as rotas marítimas dos impérios a partir de Londres, Sevilha, Lisboa e Paris; depois os países em que as línguas dos colonizadores são oficiais hoje, ${red('red')} inglês, ${blue('blue')} espanhol ou português, cinza francês (onde há duas, vale a falada por mais pessoas; o francês conta onde hoje é língua “de trabalho”).</p>`,
    cam: MAP(ST.hist), lit: 'english', look: {}, scene: 'hist',
    fig: "As línguas do império",
  },
  {
    kicker: '3.6', title: "Causas contemporâneas da difusão", sub: "globalização, comunicação e o mundo que encolhe",
    body: `
      <p class="lede">Hoje a cultura se espalha menos por navios e soldados do que por telas. A <b>globalização</b>, a crescente interconexão das economias, políticas e culturas do mundo, tornou a difusão mais rápida e mais ampla do que nunca.</p>
      <p><b>Tecnologia de comunicação.</b> O telefone, o rádio, a televisão e, acima de tudo, a <b>internet</b> e as <b>redes sociais</b> permitem que um traço atravesse o mundo em horas. A parcela da população mundial on-line subiu de ${M.val(M.INTERNET, 2005)}% em 2005 para ${M.val(M.INTERNET, 2024)}% em 2024 (UIT). A música pop coreana, o anime japonês e os filmes nigerianos chegam diretamente a públicos globais; o inglês se espalha como língua da web.</p>
      <p><b>Compressão espaço-tempo.</b> Com o transporte e a comunicação cada vez mais rápidos, os lugares parecem mais próximos: David Harvey chamou isso de <b>compressão espaço-tempo</b>, e Donald Janelle mediu a <b>convergência espaço-tempo</b>, o encurtamento do tempo de viagem entre lugares. A distância relativa entre os lugares diminui, embora a distância absoluta não. Uma consequência é um <b>atrito da distância</b> mais fraco: uma tendência pode aparecer em Seul e em São Paulo ao mesmo tempo.</p>
      <table class="data">
        <tr><th>era</th><th>viagem comum mais rápida</th><th>velocidade</th></tr>
        ${M.ERAS.map(r => `<tr><td>${r.era}</td><td>${r.how}</td><td>${r.text}</td></tr>`).join('')}
      </table>
      <p>(Harvey, 1989, a partir de McHale.)</p>
      <p><b>Urbanização.</b> As cidades são onde a difusão acontece mais rápido: densas, diversas, conectadas a outras cidades. A parcela urbana do mundo subiu de cerca de ${M.URBAN[1950]}% em 1950 para ${M.URBAN[2018]}% em 2018 e deve chegar a ${M.URBAN[2050]}% em 2050 (ONU). Os migrantes para as cidades trocam a cultura folk pela popular e levam seus próprios traços para a cidade.</p>
      <p><b>Os resultados.</b> A globalização empurra para a <b>convergência cultural</b>, culturas cada vez mais parecidas (as mesmas marcas, programas e modas em toda parte), mas também provoca <b>divergência</b> e resistência: governos protegem línguas e mídias nacionais, e comunidades revivem tradições locais. O global e o local se misturam na <b>glocalização</b>: um produto global adaptado a uma cultura local.</p>
      <p>A figura: quatro globos, cada um do tamanho do tempo que levava para dar a volta ao mundo em sua era; e a parcela ${red('red')} de pessoas on-line, 2005–2024.</p>`,
    cam: { target: [ST.now - 1.4, 2.8, 0], az: 0, el: 8, dist: 64 }, lit: 'globes', look: {}, scene: 'now',
    fig: "O mundo que encolhe",
  },
  {
    kicker: '3.7', title: "Difusão da religião e da língua", sub: "famílias, ramos, berços e caminhos",
    body: `
      <p class="lede">Línguas e religiões são os traços mais profundos que uma cultura carrega, e seu mapa atual é o registro de como se difundiram.</p>
      <p><b>Famílias linguísticas.</b> As línguas são agrupadas por ancestralidade comum: uma <b>família</b> (indo-europeia), seus <b>ramos</b> (germânico, românico), seus <b>grupos</b> (germânico ocidental) e as próprias línguas (inglês, alemão). O <b>indo-europeu</b> é a maior família em número de falantes, falada por quase metade da humanidade; depois vem o <b>sino-tibetano</b> (línguas chinesas, tibetano, birmanês), depois o níger-congo, o afro-asiático (árabe, hebraico, amárico), o austronésio (indonésio, malaio, tagalo, malgaxe), o dravídico (tâmil, telugu) e outros.</p>
      <p><b>O berço do indo-europeu</b> é debatido. A <b>hipótese Kurgan</b> o situa nas estepes ao norte do Mar Negro e do Mar Cáspio por volta de 4000–3000 a.C., espalhado por pastores a cavalo, em parte por conquista. A <b>hipótese anatólica</b> o situa na Anatólia (Turquia) mais cedo, espalhado de forma pacífica com a agricultura. Depois de 1492, a colonização o levou por relocação às Américas, à Sibéria, à Austrália e à Nova Zelândia.</p>
      <p>O <b>inglês</b> é uma língua germânica ocidental levada à Grã-Bretanha por anglos, saxões e jutos nos anos 400; a conquista normanda de 1066 acrescentou milhares de palavras francesas. ${nIE} das dez línguas com mais falantes são indo-europeias:</p>
      <table class="data">
        <tr><th>língua</th><th>família</th><th>falantes (milhões)</th></tr>
        ${M.TOP.map(r => `<tr><td>${r.lang}</td><td>${r.fam}</td><td>${n(r.m)}</td></tr>`).join('')}
      </table>
      <p>(Ethnologue, 2023, primeira e segunda língua.)</p>
      <p><b>Religiões universalizantes e étnicas.</b> Uma religião <b>universalizante</b> busca convertidos em toda parte: o <b>cristianismo</b>, o <b>islamismo</b>, o <b>budismo</b> e o <b>siquismo</b>. Cada uma tem um fundador e um berço, e cada uma se espalhou tanto por relocação (missionários, migrantes) quanto por expansão (hierárquica, quando governantes se converteram: o rei da Armênia em ${SP['Armenia'].b}, Vladimir de Kiev em ${SP['Kyiv'].b}; por contágio, pelo comércio). Uma religião <b>étnica</b> está ligada a um povo e a uma pátria e raramente busca convertidos: o <b>hinduísmo</b> (a maioria de seus seguidores vive na Índia e no Nepal) e o <b>judaísmo</b> (espalhado pelo mundo por relocação, a diáspora, mas não por conversão).</p>
      <table class="data">
        <tr><th>religião</th><th>berço</th><th>início</th><th>tipo</th></tr>
        ${M.HEARTHS.map(h => `<tr><td>${h.rel}</td><td>${h.place}</td><td>${h.when}</td><td>${h.kind}</td></tr>`).join('')}
      </table>
      <p><b>Ramos.</b> O cristianismo se dividiu em ortodoxo oriental e católico romano (1054) e depois protestante (a partir de 1517); o islamismo em sunita (cerca de 87–90% dos muçulmanos) e xiita (10–13%, a maioria no Irã e no Iraque); o budismo em Theravada (Sri Lanka e Sudeste Asiático continental), Mahayana (leste da Ásia) e Vajrayana (Tibete).</p>
      <p>A figura: o indo-europeu (${red('red')}) se espalhando do berço na estepe por toda a Eurásia e depois, com a colonização, pelos oceanos; ${blue('blue')} sino-tibetano e cinza afro-asiático; ao fundo, a árvore da família.</p>`,
    cam: EASEL(ST.lang), lit: 'ie', look: {}, scene: 'lang',
    fig: "A família indo-europeia",
  },
  {
    kicker: '3.8', title: "Efeitos da difusão", sub: "assimilação, aculturação, sincretismo e multiculturalismo",
    body: `
      <p class="lede">Quando culturas se encontram, por migração, conquista ou mídia, cada uma pode mudar a outra. Os geógrafos dão nome aos resultados conforme o quanto de cada cultura sobrevive.</p>
      <ul>
        <li><b>Assimilação</b>: um grupo abandona seus próprios traços e assume os da cultura dominante até se tornar indistinguível dela. Muitas vezes é forçada: a partir de 1879, a Carlisle Indian Industrial School e os internatos criados a seu modelo tiraram crianças nativas americanas de suas famílias e proibiram suas línguas e religiões, nas palavras de seu fundador, Richard Henry Pratt, para “matar o índio nele e salvar o homem”. Imigrantes de terceira geração que falam apenas inglês se assimilaram, na língua.</li>
        <li><b>Aculturação</b>: um grupo adota alguns traços de outra cultura mantendo seu próprio núcleo: imigrantes que aprendem inglês e usam roupas americanas no trabalho, mas mantêm em casa a religião, a comida e as festas.</li>
        <li><b>Sincretismo</b>: traços de duas culturas se fundem em uma nova. A Santería em Cuba e o Vodu no Haiti misturam a religião da África Ocidental (iorubá e fon) com o catolicismo; o Día de los Muertos do México une ritos mesoamericanos para os mortos ao Dia de Finados católico; a comida tex-mex e o “Spanglish” também se misturam.</li>
        <li><b>Multiculturalismo</b>: várias culturas vivem lado a lado em uma mesma sociedade, cada uma mantendo sua identidade dentro de um quadro cívico comum. O Canadá fez dele política nacional em ${M.CANADA.policy} e lei na Canadian Multiculturalism Act de ${M.CANADA.act}; grandes cidades como Toronto, Londres e Nova York são multiculturais na prática.</li>
      </ul>
      <p><b>Convergência e divergência.</b> A <b>convergência cultural</b> é as culturas se tornando mais parecidas pelo contato e pela difusão: as marcas, a música e a tecnologia compartilhadas da globalização. A <b>divergência cultural</b> é as culturas se afastando, muitas vezes para proteger a identidade: os amish limitando a tecnologia; a Carta da Língua Francesa do Quebec (1977), que exige o francês nas placas e nas escolas; as cotas da França para música em francês no rádio.</p>
      <p>Os resultados não são etapas fixas. Uma mesma família pode se assimilar na língua, se aculturar no vestuário e manter sua religião; e a cultura dominante também muda (o inglês tomou milhares de palavras dos povos que encontrou).</p>
      <p>A figura: quatro encontros da mesma minoria ${blue('blue')} e da maioria ${red('red')}, cada traço um bloco (${M.TRAITS.join(', ')}). Na assimilação, todos os ${M.OUTCOMES[0].swap.length} ficam vermelhos; na aculturação, apenas ${list(M.OUTCOMES[1].swap.map(j => M.TRAITS[j]))}; no sincretismo, ${list(M.OUTCOMES[2].blend.map(j => M.TRAITS[j]))} se misturam; no multiculturalismo nada é abandonado, e um quadro cívico comum se forma sob ambos. (Hipotético.)</p>`,
    cam: { target: [ST.effects + 0.4, 1.2, 0.4], az: 0, el: 20, dist: 64 }, lit: 'syncretism', look: {}, scene: 'effects',
    fig: "Quatro resultados do contato cultural",
  },
];

const spreadFacts = s => { const y = M.coverYear(s.c), k = M.spreadNow(y); return [['year', M.yr(y)], ["última chegada", k ? `${H(k.rel).rel} a ${k.to}, ${M.yr(k.b)}` : '—'], ["caminhos traçados", `${M.spreadCount(y)} of ${M.SPREAD.length}`]]; };
const diffPlate = d => ({ text: `Difusão ${d.name} (${d.kind}): ${d.rule}. Por exemplo: ${d.ex}.`, facts: s => [['adopted', `${M.adopted(s.c, d)} de ${M.TOWN_N} cidades`], ['hearth', `a cidade em ${d.hearth.rank}.º lugar por tamanho`]] });
const outPlate = (o, k) => ({ text: `${o.name}: ${o.text}.`, facts: s => [["traços mudados", `${M.effCount(s.c, k)} of ${M.TRAITS.length}`], ['kept', M.TRAITS.filter(t => ![...o.swap, ...o.blend].includes(M.TRAITS.indexOf(t))).join(', ') || 'none']] });
const langPlate = (k, text) => ({ text, facts: () => [["países no mapa", `${CO[k].length}`], ["por exemplo", CO[k].slice(0, 4).join(', ')]] });

export const PLATES = {
  spread: { text: "As religiões universalizantes se espalhando de seus berços, cada caminho traçado até sua chegada datada: por missionários, comerciantes, conquista e conversão de governantes, e depois de 1492 pela colonização.", facts: spreadFacts },
  hearths: { text: "Os berços das quatro religiões universalizantes, cada uma com um fundador: o budismo em Bodh Gaya, o cristianismo em Jerusalém e na Galileia, o islamismo em Meca, o siquismo no Punjab.", facts: () => M.HEARTHS.filter(h => h.kind === 'universalizing').map(h => [h.rel, `${h.place}, ${h.when}`]) },
  ethnic: { text: "As religiões étnicas ficam em grande parte perto de seus berços: o hinduísmo no sul da Ásia (Índia e Nepal mostrados), o judaísmo no Levante, levado ao exterior pela diáspora, mas não pela busca de convertidos.", facts: () => M.HEARTHS.filter(h => h.kind === 'ethnic').map(h => [h.rel, `${h.place}, ${h.when}`]) },
  ...Object.fromEntries(M.FOLK.villages.map((v, i) => [v.key, { text: `Habitação tradicional do berço ${v.name} (Kniffen, 1965): ${v.house}. Construída à mão com materiais locais, difere das casas dos outros berços, mas muda pouco com o tempo.`, facts: s => [["casas locais de pé", `${M.FOLK.per - [0, 1, 2].filter(k => M.folkSwap(s.c, i, k) > 0.5).length} of ${M.FOLK.per}`]] }])),
  tract: { text: "A casa da cultura popular: um único projeto produzido em massa, igual em todas as regiões, que se espalha rápido e substitui os estilos locais (não lugar).", facts: s => { const k = M.folkCounts(s.c); return [["casas de loteamento", `${k.pop} of ${k.all}`], ["casas tradicionais", `${k.folk} of ${k.all}`]]; } },
  layers: { text: "Ocupação sucessiva (Whittlesey): cada ocupante de um lugar deixa uma camada de sua cultura na paisagem, construída sobre as camadas anteriores.", facts: s => { const y = M.landYear(s.c); return [['year', `${Math.round(y)}`], ['layers', `${M.HS_USE.filter(r => r.from <= y).length} of ${M.HS_USE.length}`]]; } },
  hagia: { text: `A Santa Sofia, Istambul, construída para Justiniano e concluída em ${HS.built}: uma igreja, depois (a partir de ${HS.mosque}) uma mesquita, depois (a partir de ${HS.museum}) um museu e, desde ${HS.again}, uma mesquita de novo.`, facts: s => { const k = M.hsUse(M.landYear(s.c)); return [['now', k ? k.use : '—'], ['under', k ? k.who : '—']]; } },
  minarets: { text: "Os quatro minaretes que os otomanos acrescentaram depois de 1453, os dois últimos projetados por Sinan: a marca de uma mesquita sobre uma igreja bizantina.", facts: () => [['added', "de Mehmed II a Selim II"], ["a conquista", `${HS.mosque}`]] },
  uses: { text: "Seus usos em uma linha do tempo, de 500 até hoje: a igreja (azul, com a catedral latina dos cruzados abaixo), a mesquita (vermelho), o museu (cinza), a mesquita de novo.", facts: () => M.HS_USE.map(r => [`${r.from}`, r.use]) },
  christian: { text: "Países em que mais da metade da população é cristã (Pew, 2010): as Américas, a Europa, a Rússia, a maior parte da África ao sul do Sahel, a Oceania e as Filipinas.", facts: () => [["países no mapa", `${M.MAJ.christian.length}`], ["Cristãos, mundo 2020", `${S('christian').pct}%`]] },
  muslim: { text: "Países em que mais da metade da população é muçulmana (Pew, 2010): o norte da África e o Sahel, o Oriente Médio, a Ásia Central, o Paquistão, Bangladesh, a Malásia e a Indonésia.", facts: () => [["países no mapa", `${M.MAJ.muslim.length}`], ["Muçulmanos, mundo 2020", `${S('muslim').pct}%`]] },
  dharmic: { text: "Índia e Nepal, de maioria hindu, e Mianmar, Tailândia, Laos, Camboja, Sri Lanka e Mongólia, de maioria budista (Pew, 2010).", facts: () => [["Maioria hindu", list(M.MAJ.hindu)], ["Maioria budista", `${M.MAJ.buddhist.length} countries`], ["Hindus, mundo 2020", `${S('hindu').pct}%`]] },
  shares: { text: "As pessoas do mundo por religião em 2020 (Pew Research Center, 2025): cristãos e muçulmanos juntos mais da metade; os sem afiliação um quarto.", facts: () => M.SHARES.map(r => [r.name, `${r.pct}%`]) },
  ...Object.fromEntries(M.DIFF.map(d => [d.key, diffPlate(d)])),
  english: langPlate('english', "O inglês como língua oficial: o legado do Império Britânico (e dos Estados Unidos nas Filipinas e na Libéria) e das colônias de povoamento que se tornaram nações de língua inglesa."),
  iberian: langPlate('iberian', "O espanhol ou o português como língua oficial: o legado dos impérios da Espanha e de Portugal, a partir da década de 1490, na América Latina e em Angola e Moçambique."),
  french: langPlate('french', "O francês como língua oficial ou de trabalho: o império da França na África Ocidental e Central e no Oceano Índico, e o da Bélgica no Congo."),
  globes: { text: "O mundo que encolhe (Harvey, 1989): o tamanho de cada globo é proporcional ao tempo de uma viagem à melhor velocidade média de sua era. Viagens mais rápidas fizeram o mundo parecer menor: compressão espaço-tempo.", facts: s => { const k = M.eraNow(s.c); return k < 0 ? [['era', '—']] : [['era', M.ERAS[k].era], ['by', M.ERAS[k].how], ["tamanho contra 1500–1840", `1/${Math.round(M.ERAS[k].mph / M.ERAS[0].mph)}`]]; } },
  online: { text: "A parcela da população mundial que usa a internet (UIT, pelo Banco Mundial): o canal de difusão mais novo.", facts: s => { const y = M.nowYear(s.c); return [['year', `${Math.floor(y)}`], ['online', `${M.at(M.INTERNET, y).toFixed(0)}%`]]; } },
  ie: { text: "Indo-europeu, pela língua principal de cada país: espalhado pela Eurásia a partir do berço (a estepe ou a Anatólia), depois por colonização e povoamento até as Américas, a Sibéria e a Oceania.", facts: () => [["as dez línguas mais faladas nela", `${nIE} de 10`], ['branches', M.IE_TREE.slice(0, 4).map(b => b.branch.split(' ')[0]).join(', ')]] },
  sino: { text: "Sino-tibetano, a segunda maior família: as línguas chinesas (o mandarim acima de tudo), o tibetano e o birmanês.", facts: () => [["Falantes de mandarim", `${n(M.TOP.find(r => r.id === 'cmn').m)} million`]] },
  afro: { text: "Afro-asiático: as línguas semíticas (árabe, hebraico, amárico), as línguas berberes e cuxitas (somali) e o hauçá.", facts: () => [["Falantes de árabe padrão", `${M.TOP.find(r => r.id === 'arb').m} million`]] },
  tree: { text: "A árvore genealógica indo-europeia: o proto-indo-europeu, reconstruído a partir de seus descendentes, e seus ramos com algumas línguas cada.", facts: () => M.IE_TREE.map(b => [b.branch, b.langs]) },
  ...Object.fromEntries(M.OUTCOMES.map((o, k) => [o.key, outPlate(o, k)])),
};
