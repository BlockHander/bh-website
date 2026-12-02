// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const n = x => x.toLocaleString('en-US'), f1 = x => x.toFixed(1), D = Math.PI / 180;
const red = t => `<span style="color:var(--red)">${t}</span>`, blue = t => `<span style="color:var(--blue)">${t}</span>`;
const MAP = (X, dx = 0, dz = 0) => ({ target: [X + dx, 0, dz], az: 0, el: 62, dist: 62 });
const dens = d => n(Math.round(d));
const gain = Object.entries(M.CHANGE).filter(([, v]) => v > 0), loss = Object.entries(M.CHANGE).filter(([, v]) => v < 0);
const stName = st => M.STATE_NAMES[st] || st;
const merc60 = M.mercArea(60), mercG = M.mercArea(M.GREENLAND_LAT);

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Pensar geograficamente", sub: "mapas, dados, escala e regiões",
    body: `
      <p class="lede">A geografia faz duas perguntas sobre tudo: <b>onde</b> está e <b>por que ali</b>? A geografia humana as faz sobre as pessoas: onde vivem, como usam a terra, como ideias e mercadorias se movem entre os lugares e como os lugares diferem e se conectam.</p>
      <p>Os geógrafos respondem com um pequeno conjunto de ferramentas que o resto do curso usa várias vezes: os <b>mapas</b> (e as escolhas que todo mapa faz), os <b>dados</b> sobre os lugares (de onde vêm e quem os usa), os <b>conceitos espaciais</b> (localização, lugar, distância, padrão), a <b>interação</b> das pessoas com o ambiente, a <b>escala</b> (a mesma pergunta parece diferente em áreas de tamanhos diferentes) e as <b>regiões</b> (como dividimos o mundo em áreas que se articulam).</p>
      <p>A figura é um mapa temático: cada país é elevado por sua <b>densidade demográfica</b>, as pessoas por quilômetro quadrado de terra, uma classe de cada vez (Banco Mundial, 2022). O mundo como um todo tem em média ${M.WORLD_DENSITY}. Bangladesh tem ${dens(M.DENSITY['Bangladesh'])}; a Mongólia, ${dens(M.DENSITY['Mongolia'])}. Um mapa como este mostra um padrão que nenhuma tabela mostraria: as pessoas se aglomeram no Sul e no Leste da Ásia, na Europa e no Nilo, e deixam quase vazios os desertos, o extremo norte e o interior da Austrália.</p>
      <table class="data">
        <tr><th>tópico</th><th></th></tr>
        <tr><td>1.1</td><td>Introdução aos mapas</td></tr>
        <tr><td>1.2</td><td>Dados geográficos</td></tr>
        <tr><td>1.3</td><td>O poder dos dados geográficos</td></tr>
        <tr><td>1.4</td><td>Conceitos espaciais</td></tr>
        <tr><td>1.5</td><td>Interação entre o ser humano e o ambiente</td></tr>
        <tr><td>1.6</td><td>Escalas de análise</td></tr>
        <tr><td>1.7</td><td>Análise regional</td></tr>
      </table>
      <p>A Unidade 1 vale cerca de 8–10% do exame AP, mas suas ideias atravessam todas as outras unidades: você usará escala, região, declínio com a distância e leitura de mapas em todas elas.</p>
`,
    cam: { target: [ST.cover + 1, 0, 0.6], az: 0, el: 66, dist: 104 }, lit: 'density', look: {}, scene: 'cover',
    fig: "Pessoas por quilômetro quadrado",
  },
  {
    kicker: '1.1', title: "Introdução aos mapas", sub: "todo mapa é uma escolha",
    body: `
      <p class="lede">Um mapa é um modelo da Terra: mostra algumas coisas e deixa outras de fora e, como a Terra é redonda e o papel é plano, todo mapa plano distorce alguma coisa. Ler bem um mapa é perguntar para que ele foi feito e o que ele deixou de lado.</p>
      <p><b>Mapas de referência</b> mostram onde as coisas estão: mapas políticos (fronteiras, capitais), mapas físicos (montanhas, rios), mapas rodoviários, <b>mapas topográficos</b> (a altitude desenhada com curvas de nível) e plantas cadastrais com os limites dos terrenos. <b>Mapas temáticos</b> mostram o padrão espacial de um único tema:</p>
      <table class="data">
        <tr><th>mapa temático</th><th>como mostra os dados</th><th>exemplo</th></tr>
        <tr><td><b>coroplético</b></td><td>áreas coloridas por uma taxa ou classe</td><td>densidade demográfica por país (a capa)</td></tr>
        <tr><td><b>de pontos (densidade de pontos)</b></td><td>um ponto para uma quantidade fixa de coisas</td><td>um ponto para cada 10,000 pessoas</td></tr>
        <tr><td><b>de símbolos proporcionais</b></td><td>um símbolo cujo tamanho acompanha a quantidade</td><td>círculos proporcionais à população de uma cidade; cadeiras da Câmara (1.3)</td></tr>
        <tr><td><b>de isolinhas</b></td><td>linhas que unem pontos de mesmo valor</td><td>curvas de nível da altitude, isotermas da temperatura</td></tr>
        <tr><td><b>cartograma</b></td><td>cada área redimensionada pelo seu valor</td><td>países desenhados pela população: Índia enorme, Rússia pequena</td></tr>
      </table>
      <p>Um mapa coroplético só funciona com taxas ou proporções (pessoas por km², porcentagem), não com totais absolutos: as áreas grandes pareceriam importantes só por serem grandes. Um mapa de pontos mostra aglomerações dentro de uma área que o coroplético esconde.</p>
      <p><b>Projeções.</b> Passar a Terra redonda para uma superfície plana distorce <b>forma, área, distância ou direção</b>; a projeção escolhe o que preservar. A figura desenha a mesma terra de quatro maneiras, com a Groenlândia em ${red('red')} e a África em ${blue('blue')}. A África é ${f1(M.AREA.Africa / M.AREA.Greenland)} vezes maior que a Groenlândia.</p>
      <table class="data">
        <tr><th>projeção</th><th>preserva</th><th>distorce</th></tr>
        ${M.PROJ.map(p => `<tr><td>${p.name} (${p.y})</td><td>${p.keeps}</td><td>${p.loses}</td></tr>`).join('')}
      </table>
      <p>A <b>projeção de Mercator</b> preserva os ângulos, então uma linha reta é um rumo constante da bússola, o que a tornou o mapa dos navegadores. O preço é a área: ela amplia cada lugar pelo quadrado da secante de sua latitude, ${f1(merc60)} vezes a 60°, ${f1(mercG)} vezes no meio da Groenlândia, de modo que a Groenlândia parece tão grande quanto a África. A <b>projeção de Gall–Peters</b> preserva a área, mas estica os trópicos para cima; Arno Peters a promoveu em 1973 como mais justa com o Sul Global. A <b>projeção de Robinson</b> é um meio-termo que distorce um pouco de tudo. A <b>projeção homolosena de Goode</b> preserva a área e recorta os oceanos para manter a forma dos continentes.</p>
      <p>O círculo ${red('red')} tem o mesmo tamanho real em qualquer lugar, 5° de largura. Veja-o deslizar para o norte: na projeção de Mercator ele incha; nos mapas de áreas iguais sua área permanece a mesma, enquanto a forma se comprime.</p>
      <p><b>Escala do mapa</b> é a razão entre a distância no mapa e a distância no terreno, escrita como fração representativa, barra de escala ou por extenso. Um mapa de <b>grande escala</b> (1:${n(M.RF.large)}, 1 cm para ${M.RF.large / 100000} km) mostra uma área pequena com muito detalhe; um mapa de <b>pequena escala</b> (1:${n(M.RF.small)}, 1 cm para ${n(M.rfKm(M.RF.small))} km) mostra uma área grande com pouco detalhe. Grande escala, muito detalhe.</p>`,
    cam: { target: [ST.maps, 0, 0.3], az: 0, el: 64, dist: 46 }, lit: 'tissot', look: {}, scene: 'maps',
    fig: "Um mundo, quatro projeções",
  },
  {
    kicker: '1.2', title: "Dados geográficos", sub: "do trabalho de campo ao satélite",
    body: `
      <p class="lede">Geógrafos coletam dados sobre os lugares no campo e de muito alto, de indivíduos e de organizações. Cada tipo responde a perguntas diferentes, e cada um tem seus limites.</p>
      <p>A <b>observação de campo</b> é ir a um lugar e registrá-lo: croquis, fotografias, contagens de trânsito ou de consumidores, anotações sobre o uso do solo e as construções, entrevistas. Dá muito detalhe sobre um lugar, mas leva tempo e cobre uma área pequena. <b>Questionários</b> e <b>entrevistas</b> perguntam às pessoas sobre sua vida, suas escolhas e suas percepções; medem o que nenhum satélite enxerga (por que as pessoas se mudaram, o que o bairro significa para elas), mas dependem de quem responde e de como as perguntas são feitas. Relatos de viagem, fotos, documentos de políticas públicas, a mídia e depoimentos pessoais são fontes <b>qualitativas</b>: descrevem e explicam.</p>
      <p>Os dados do <b>censo</b> são a contagem que um governo faz de cada pessoa e de cada domicílio; os Estados Unidos fazem um a cada dez anos desde ${M.CENSUS.first}. O censo é <b>quantitativo</b>: números por área, comparáveis entre lugares e ao longo do tempo.</p>
      <p>O <b>sensoriamento remoto</b> reúne dados à distância, por satélites, aviões e drones: cobertura do solo, lavouras, expansão das cidades, a luz das cidades à noite, os estragos depois de uma enchente. O Landsat registra imagens da Terra inteira desde ${M.GPS.landsat}. O <b>Sistema de Posicionamento Global (GPS)</b> determina a localização absoluta: ${M.GPS.sats} satélites (o sistema foi projetado para essa quantidade, em seis órbitas a cerca de ${n(M.GPS.km)} km de altura) transmitem seu horário e sua posição, e um receptor com ${M.GPS.need} à vista calcula sua latitude, longitude, altitude e o horário.</p>
      <p>Um <b>sistema de informação geográfica (SIG)</b> é um programa que guarda dados sobre os lugares em camadas, cada camada um tema sobre o mesmo terreno, de modo que podem ser sobrepostas e comparadas. A sobreposição revela relações que nenhuma camada sozinha mostra.</p>
      <p>A figura é um pequeno SIG do Egito: uma camada de terra, uma camada do Nilo (${blue('blue')}, uma linha), uma camada de onde as pessoas vivem (${red('red')}, áreas) e uma camada de cidades (pontos). Separadas, cada uma é um fato; juntas, mostram por que é enganoso dizer que os ${n(M.EGYPT.pop)} milhões de habitantes do Egito têm uma média de ${Math.round(M.EGYPT.density)} por km²: cerca de ${Math.round(M.EGYPT.share * 100)}% deles vivem no vale e no delta do Nilo, em cerca de ${Math.round(M.EGYPT.land * 100)}% do território, onde a densidade chega perto de ${n(M.egyptValley())} por km². O satélite ${red('red')} acima registra imagens do terreno em faixas enquanto o cruza; os ${blue('blue')} satélites do GPS determinam a posição de um receptor no Cairo.</p>`,
    cam: { target: [ST.data, 4.4, 0.6], az: 0, el: 24, dist: 50 }, lit: 'people', look: {}, scene: 'data',
    fig: "Um SIG em camadas",
  },
  {
    kicker: '1.3', title: "O poder dos dados geográficos", sub: "quem os usa e para quê",
    body: `
      <p class="lede">Governos, empresas e organizações usam dados geográficos para tomar decisões em todas as escalas, desde onde colocar um ponto de ônibus até como repartir o poder de uma nação.</p>
      <p><b>Formuladores de políticas.</b> A Constituição dos Estados Unidos vincula a representação ao censo. Depois de cada contagem, as 435 cadeiras da Câmara dos Representantes são redistribuídas entre os estados conforme a população; em seguida os estados redesenham seus distritos, e o governo federal usa as contagens para repartir centenas de bilhões de dólares por ano para escolas, estradas e saúde. A figura mostra o resultado do censo de ${M.CENSUS.year}: ${M.moved()} cadeiras passaram dos estados que cresceram devagar para os que cresceram rápido, ${red('red')} aos que ganharam (${gain.map(([s, v]) => `${stName(s)} +${v}`).join(', ')}) e ${blue('blue')} aos que perderam (${loss.map(([s]) => stName(s)).join(', ')}, cada um com −1). O disco de cada estado tem o tamanho de suas cadeiras: um mapa de símbolos proporcionais. Com ${n(M.CENSUS.apportion)} pessoas contadas para a distribuição das cadeiras, uma cadeira representa cerca de ${n(M.perSeat())} pessoas.</p>
      <table class="data">
        <tr><th>usuário</th><th>escala</th><th>exemplo</th></tr>
        <tr><td>governo nacional</td><td>nacional</td><td>distribuição das cadeiras e repasses federais a partir do censo</td></tr>
        <tr><td>governos estaduais e municipais</td><td>regional, local</td><td>desenhar distritos; onde construir uma escola, uma clínica ou uma linha de transporte</td></tr>
        <tr><td>empresas</td><td>local a global</td><td>onde abrir uma loja (clientes, renda, concorrentes, tráfego); onde instalar uma fábrica ou um armazém</td></tr>
        <tr><td>organizações não governamentais</td><td>local a global</td><td>mapear onde doenças, fome ou danos de desastres são piores, para levar ajuda até lá</td></tr>
        <tr><td>saúde pública</td><td>local</td><td>mapa de John Snow das mortes por cólera, Londres, 1854</td></tr>
      </table>
      <p>Em 1854, o médico <b>John Snow</b> mapeou as mortes por cólera no Soho, em Londres, e descobriu que se concentravam em torno da bomba de água da Broad Street; convenceu a paróquia a retirar a alavanca da bomba, e o mapa se tornou o caso clássico de dados espaciais que resolvem um problema. Depois do terremoto de janeiro de 2010 no Haiti, voluntários mapearam em poucos dias as ruas e os danos de Porto Príncipe a partir de imagens de satélite, orientando as equipes de resgate.</p>
      <p>Os dados também são poder em outro sentido: quem os coleta, quais lugares e pessoas eles contam e como são mapeados influencia as decisões. A subcontagem de um bairro significa menos dinheiro e menos representação para ele.</p>`,
    cam: MAP(ST.power, 0, 0.8), lit: 'gain', look: {}, scene: 'power',
    fig: "A Câmara depois do censo de 2020",
  },
  {
    kicker: '1.4', title: "Conceitos espaciais", sub: "localização, lugar, distância e padrão",
    body: `
      <p class="lede">Algumas ideias permitem aos geógrafos descrever onde algo está e como os lugares se relacionam: localização, lugar, espaço, distância e padrão.</p>
      <p><b>Localização absoluta</b> é uma posição na malha de coordenadas da Terra: latitude e longitude (${M.PLACE.name}, cerca de ${M.PLACE.lat}° N, ${Math.abs(M.PLACE.lon)}° O) ou um endereço. <b>Localização relativa</b> é a posição em relação a outros lugares: “no rio Potomac, entre Maryland e Virgínia, entre Baltimore e Richmond.” A localização relativa muda quando as conexões mudam; a absoluta, não.</p>
      <p><b>Lugar</b> é uma localização com significado: suas características físicas e humanas e o <b>sentimento de lugar</b> que as pessoas lhe atribuem (o lar, um local sagrado, o time da cidade). <b>Espaço</b> é a área entre os lugares e o modo como as coisas se organizam nela.</p>
      <p><b>Distância</b> pode ser absoluta (quilômetros, milhas) ou relativa (tempo de viagem, custo). A <b>compressão espaço-tempo</b>, termo de David Harvey, é o encurtamento da distância relativa conforme os transportes e as comunicações ficam mais rápidos: uma mensagem que levava semanas de navio leva um segundo pela internet. O <b>atrito da distância</b> é o esforço que a distância custa; o <b>decaimento da distância</b> é seu resultado: a interação entre lugares diminui à medida que a distância cresce. Waldo Tobler resumiu isso como a “primeira lei” da geografia (${M.TOBLER}): tudo se relaciona com tudo, mas as coisas próximas se relacionam mais do que as distantes.</p>
      <p>A figura mostra o decaimento da distância em torno de uma cidade comercial (os números são hipotéticos). As pessoas vivem distribuídas por igual pelo terreno, mas a parcela que faz compras na cidade cai pela metade a cada quilômetro:</p>
      <table class="data">
        <tr><th>distância</th>${[1, 2, 3, 4, 5].map(k => `<th>${k} km</th>`).join('')}</tr>
        <tr><td>compradores a cada 100 pessoas</td>${[1, 2, 3, 4, 5].map(k => `<td>${M.shoppers(k)}</td>`).join('')}</tr>
        <tr><td>viagens vindas do anel (100 pessoas por km²)</td>${[1, 2, 3, 4, 5].map(k => `<td>${M.ringTrips(k)}</td>`).join('')}</tr>
      </table>
      <p>Cada anel abriga mais gente que o anterior, então o total de um anel pode subir antes de cair: os ${red('red')} pedestres são os compradores. O número deles por anel atinge o pico em 2 km, embora a parcela caia desde o primeiro quilômetro.</p>
      <p><b>Padrão</b> é a disposição das coisas no espaço. As coisas são <b>concentradas</b> (ou aglomeradas) quando estão próximas, <b>dispersas</b> quando se espalham por igual e aleatórias quando não são nem uma coisa nem outra. Outros padrões são <b>linear</b> (cidades ao longo de um rio ou de uma rodovia) ou circular. A <b>altitude</b>, a altura acima do nível do mar, molda muitos padrões: o clima, a agricultura e o povoamento mudam com ela. Os três tabuleiros mostram ${M.PATTERN_N} pontos cada: concentrado, aleatório, disperso.</p>`,
    cam: { target: [ST.concepts + 2.2, 0.6, -1.4], az: 0, el: 46, dist: 48 }, lit: 'decay', look: {}, scene: 'concepts',
    fig: "Decaimento da distância",
  },
  {
    kicker: '1.5', title: "Interação entre o ser humano e o ambiente", sub: "a terra molda as pessoas; as pessoas remodelam a terra",
    body: `
      <p class="lede">As pessoas dependem do ambiente para obter água, alimento, energia e materiais, e o modificam: drenam, terraceiam, irrigam, desmatam e pavimentam. Até que ponto o ambiente limita as pessoas é uma das discussões mais antigas da geografia.</p>
      <p>O <b>determinismo ambiental</b> sustentava que o ambiente físico, sobretudo o clima, determina o comportamento humano e o nível de desenvolvimento de uma sociedade. Ellen Churchill Semple e Ellsworth Huntington defendiam, no início do século XX, que os climas temperados geravam povos enérgicos e avançados e os tropicais, não. A ideia serviu para justificar o colonialismo e o racismo, e não resiste às evidências: ambientes parecidos abrigam sociedades muito diferentes, e as sociedades mudam muito mais depressa que os climas.</p>
      <p>O <b>possibilismo</b>, do geógrafo francês Paul Vidal de la Blache, sustenta que o ambiente impõe limites e oferece possibilidades, e que as pessoas escolhem entre elas com base em sua cultura e tecnologia. A maioria dos geógrafos hoje trabalha nesse espírito, reconhecendo que certos ambientes tornam algumas escolhas bem mais difíceis.</p>
      <p>A figura mostra duas respostas a terras difíceis. Nos <b>Países Baixos</b>, cerca de ${M.NL.below}% do país fica abaixo do nível do mar; seu ponto mais baixo é −${-M.NL.lowest} m. Os holandeses construíram <b>diques</b> para conter o mar e drenaram a terra atrás deles, formando os <b>pôlderes</b> (${red('red')}), primeiro tirando a água com moinhos de vento, depois com bombas a vapor e elétricas. O Afsluitdijk (${M.NL.afsluit}) fechou o Zuiderzee com uma barragem de ${M.NL.afsluitKm} km de comprimento. No corte, a vala se enche com chuva e infiltração, e o moinho eleva a água por cima do dique até o mar (${blue('blue')}). Nas montanhas de Ifugao, nas Filipinas, os agricultores cortaram as encostas em <b>terraços</b> alagados para o arroz, os terraços de arroz de Banaue (Patrimônio Mundial da UNESCO, ${M.TERRACE.unesco}), de modo que a água corra de degrau em degrau.</p>
      <p>A interação também causa danos. <b>Sustentabilidade</b> significa usar os recursos de modo a atender às necessidades presentes sem arruiná-los para o futuro. Quando os planejadores soviéticos desviaram, a partir da década de 1960, os rios que alimentavam o Mar de Aral para irrigar o algodão, o mar encolheu até uma fração de seu tamanho e suas cidades pesqueiras ficaram isoladas. Nas Grandes Planícies, a aração das pradarias seguida pela seca provocou o Dust Bowl da década de 1930. O uso do solo (agricultura, cidades, mineração), o esgotamento de recursos como aquíferos e florestas e a poluição são todos interações entre o ser humano e o ambiente; também o são a conservação, a energia renovável e a recuperação de áreas úmidas.</p>`,
    cam: { target: [ST.hei + 3.6, -0.5, 0], az: 0, el: 14, dist: 58 }, lit: 'polder', look: {}, scene: 'hei',
    fig: "Terra feita pelas pessoas",
  },
  {
    kicker: '1.6', title: "Escalas de análise", sub: "os mesmos dados, padrões diferentes",
    body: `
      <p class="lede">Os geógrafos olham uma questão em diferentes <b>escalas de análise</b>: global, regional, nacional e local. Os mesmos dados, agrupados em áreas maiores ou menores, podem mostrar padrões muito diferentes, e um padrão numa escala pode esconder o padrão oposto em outra.</p>
      <p>Não confunda dois sentidos de escala. A <b>escala do mapa</b> é a razão entre a distância no mapa e a distância no terreno (1.1); a barra de escala da figura mostra ${M.KM_BAR} km. A <b>escala de análise</b> é o tamanho da área estudada, ou o tamanho das unidades em que os dados são agrupados: o mundo, uma região de países, um país, seus estados, seus condados, uma cidade, um bairro.</p>
      <p>A figura agrupa um mesmo conjunto de dados, a eleição presidencial de 2020, em duas escalas. Na escala <b>nacional</b> há um único resultado: Joe Biden venceu o voto popular, ${f1(M.share('biden'))}% a ${f1(M.share('trump'))}% de Donald Trump, de ${n(M.VOTE.total)} votos. Na escala <b>estadual</b>, o mapa se divide: Biden levou ${M.BIDEN.length} estados e o Distrito de Colúmbia, Trump levou ${M.TRUMP.length}, e os votos do Colégio Eleitoral ficaram ${M.VOTE.ev.biden}–${M.VOTE.ev.trump}. Na escala dos <b>condados</b>, o mapa seria diferente outra vez: Trump venceu em cerca de ${n(M.COUNTIES.trump)} dos aproximadamente ${n(M.COUNTIES.all)} condados, em sua maioria rurais e com poucos eleitores, enquanto Biden venceu nos condados metropolitanos populosos. Qual mapa está “certo”? Cada um é verdadeiro em sua escala; cada um responde a uma pergunta diferente.</p>
      <table class="data">
        <tr><th>escala de análise</th><th>pergunta que responde</th></tr>
        <tr><td>global</td><td>onde no mundo a população cresce mais depressa?</td></tr>
        <tr><td>regional</td><td>como o Sudeste Asiático se compara ao Sul da Ásia?</td></tr>
        <tr><td>nacional</td><td>a população dos Estados Unidos está crescendo?</td></tr>
        <tr><td>local</td><td>quais bairros de uma cidade ganham gente e quais perdem?</td></tr>
      </table>
      <p>Dados agrupados numa escala de análise ampla (um país inteiro) dão uma única média; numa escala menor (estados, condados) mostram a variação dentro dele. As médias nacionais escondem diferenças regionais e locais: a renda por pessoa de um país não diz nada sobre a distância entre suas províncias mais ricas e mais pobres. Escolher a escala faz parte do argumento, por isso as questões do AP costumam perguntar como um padrão muda quando a escala muda.</p>`,
    cam: MAP(ST.scale, 0, 1.2), lit: 'states', look: {}, scene: 'scale',
    fig: "Uma eleição em duas escalas",
  },
  {
    kicker: '1.7', title: "Análise regional", sub: "regiões formais, funcionais e perceptivas",
    body: `
      <p class="lede">Uma <b>região</b> é uma área que compartilha uma ou mais características, ou que é unida por conexões. Dividir o mundo em regiões (regionalização) facilita o estudo, mas as regiões são feitas por pessoas, e seus limites costumam ser imprecisos, sobrepostos e contestados.</p>
      <p>Uma <b>região formal</b> (uniforme ou homogênea) é definida por uma característica compartilhada em toda ela: uma língua, uma religião, um clima, uma cultura agrícola, um governo. Seu limite pode ser medido, embora, para traços culturais, seja muitas vezes uma zona de transição gradual. Países e estados são regiões formais; também o é o Corn Belt, ou a área em que o francês é a língua principal. A figura mostra primeiro o <b>Sul</b> como o Departamento do Censo o define (${blue('blue')}): ${M.SOUTH.length} estados e o Distrito de Colúmbia, escolhidos para fins estatísticos, com um limite nítido.</p>
      <p>Uma <b>região funcional</b> (nodal) se organiza em torno de um <b>nó</b>, um lugar central, e é definida pelas conexões com ele: o deslocamento diário até uma cidade, os leitores de um jornal, o sinal de uma emissora de TV, a área de entrega de uma pizzaria, o hub de uma companhia aérea. É mais forte no nó e enfraquece para fora, seguindo o decaimento da distância (1.4). A figura mostra em seguida a região funcional de ${M.NODE.name} (${red('red')}), mais intensa no nó, com fluxos para ${M.LINKS.slice(0, 4).map(l => l.name).join(', ')} e outras cidades ao redor.</p>
      <p>Uma <b>região perceptiva</b> (vernacular) existe na mente das pessoas: um sentido compartilhado da identidade de um lugar, não uma linha medida. “O Sul”, “o Meio-Oeste”, “o Oriente Médio” são perceptivas: as pessoas concordam sobre o núcleo e discordam sobre a borda. O Texas está no Sul ou no Sudoeste? E o Missouri? A última camada (escura) ilustra uma região assim, mais forte no núcleo e esmaecendo para fora; pesquisas reais mostram o mesmo formato.</p>
      <table class="data">
        <tr><th>região</th><th>definida por</th><th>limite</th><th>exemplo</th></tr>
        <tr><td>formal</td><td>um traço compartilhado</td><td>mensurável, muitas vezes uma zona de transição</td><td>um país; a área de língua francesa; o Corn Belt</td></tr>
        <tr><td>funcional</td><td>conexões com um nó</td><td>onde os laços se enfraquecem</td><td>uma área metropolitana; um mercado de TV; uma zona de entrega</td></tr>
        <tr><td>perceptiva</td><td>aquilo em que as pessoas acreditam</td><td>vago, varia conforme quem é perguntado</td><td>o Sul; o Meio-Oeste; o Oriente Médio</td></tr>
      </table>
      <p>As regiões se sobrepõem e se encaixam em diferentes escalas (a Geórgia está no Sul do Censo, na região funcional de Atlanta e no Sul perceptivo de quase todo mundo), e seus limites são contestados: as bordas do Oriente Médio, da Europa, da Caxemira e da Cisjordânia são disputadas em mapas, salas de aula e guerras.</p>`,
    cam: MAP(ST.regions, 0, 0.8), lit: 'functional', look: {}, scene: 'regions',
    fig: "Três tipos de região",
  },
];

const latNow = s => M.tissotLat(s.c);
const proj = p => ({ text: `A projeção ${p.name} (${p.y}, ${p.by}). Preserva ${p.keeps}; perde ${p.loses}. Usada para ${p.use}.`,
  facts: s => { const l = latNow(s), a = M.scales(p.f, 20 * D, l * D).area; return [["círculo em", `${f1(Math.abs(l))}° ${l < 0 ? 'S' : 'N'}`], ["desenhado em", `${f1(a)}× sua área real`]]; } });
const seatFacts = () => [...gain, ...loss].map(([st, v]) => [stName(st), `${M.seats2010(st)} → ${M.SEATS[st]} (${v > 0 ? '+' : '−'}${Math.abs(v)})`]);

export const PLATES = {
  density: { text: "Densidade demográfica, em pessoas por km² de terra, por país (Banco Mundial, 2022): um mapa coroplético em quatro classes, cada uma destacada em sequência. Abaixo de 25 permanece plana.", facts: s => { const k = M.coverClass(s.c); return [['world', `${M.WORLD_DENSITY} por km²`], ['Bangladesh', dens(M.DENSITY['Bangladesh'])], ['Mongolia', dens(M.DENSITY['Mongolia'])], ["destacada agora", k >= 0 ? M.CLASS_NAMES[k] : '—']]; } },
  ...Object.fromEntries(M.PROJ.map(p => [p.key, proj(p)])),
  tissot: { text: "Um círculo de tamanho real único (5° de largura), tal como cada projeção o desenha: a indicatriz de Tissot. O vermelho desliza de 60° S a 70° N e volta; os cinzentos ficam a cada 30° e 60°.", facts: s => { const l = latNow(s); return [['latitude', `${f1(l)}°`], ["Área em Mercator", `${f1(M.mercArea(l))}×`], ["Área em Gall–Peters", `${f1(M.scales(M.peters, 20 * D, l * D).area)}×`]]; } },
  greenland: { text: `Groenlândia: ${n(M.AREA.Greenland)} km². A projeção de Mercator a desenha cerca de ${f1(mercG)} vezes grande demais, tão grande quanto a África.`, facts: () => [["área real", `${n(M.AREA.Greenland)} km²`], ["Mercator, a 72° N", `${f1(mercG)}× grande demais`]] },
  africa: { text: `África: cerca de ${n(M.AREA.Africa / 1e6)} milhões de km², ${f1(M.AREA.Africa / M.AREA.Greenland)} vezes a Groenlândia. Nos mapas de áreas iguais, a diferença é evidente.`, facts: () => [["área real", `${n(M.AREA.Africa / 1e6)} milhões de km²`], ["África ÷ Groenlândia", f1(M.AREA.Africa / M.AREA.Greenland)]] },
  cities: { text: "Uma camada de pontos: as maiores cidades do Egito e as cidades do vale.", facts: () => M.CITIES.map(c => [c.name, `${c.lat}° N, ${c.lon}° L`]) },
  people: { text: `Uma camada de áreas: onde vivem os egípcios, o vale e o delta do Nilo (desenhados de forma aproximada). Cerca de ${Math.round(M.EGYPT.share * 100)}% da população em cerca de ${Math.round(M.EGYPT.land * 100)}% do território.`, facts: () => [['people', `cerca de ${M.EGYPT.pop} milhões`], ["densidade, país inteiro", `${Math.round(M.EGYPT.density)} por km²`], ["densidade onde vivem", `cerca de ${n(M.egyptValley())} por km²`]] },
  nile: { text: "Uma camada de linhas: o Nilo desde o Lago Nasser até seus dois braços do delta, em Rosetta e Damieta.", facts: () => [['flows', "do sul ao norte"], ['branches', "Rosetta, Damieta"]] },
  satellite: { text: `Sensoriamento remoto: um satélite registra imagens do terreno em faixas ao passar, aqui do sul ao norte. O Landsat faz isso desde ${M.GPS.landsat}.`, facts: s => [['pass', `${Math.round(M.satU(s.c) * 100)}% de largura`]] },
  gps: { text: `O Sistema de Posicionamento Global: ${M.GPS.sats} satélites a cerca de ${n(M.GPS.km)} km de altura transmitem seu horário e sua posição; um receptor com ${M.GPS.need} à vista determina sua localização absoluta.`, facts: () => [['satellites', `${M.GPS.sats}`], ["necessários à vista", `${M.GPS.need}`]] },
  gain: { text: "Estados que ganharam cadeiras na Câmara depois do censo de 2020, destacados pelo ganho.", facts: () => seatFacts().slice(0, gain.length) },
  loss: { text: "Estados que perderam uma cadeira depois do censo de 2020.", facts: () => seatFacts().slice(gain.length) },
  seats: { text: `Cadeiras na Câmara por estado, com a área do disco proporcional às cadeiras (símbolos proporcionais): ${M.CENSUS.house} no total. Estados pequenos demais para um quadro neste mapa, e o Alasca e o Havaí, ficaram de fora.`, facts: s => [['census', M.houseU(s.c) > 0.5 ? '2020' : '2010'], ["Califórnia", `${M.houseU(s.c) > 0.5 ? M.SEATS.CA : M.seats2010('CA')}`], ["Texas", `${M.houseU(s.c) > 0.5 ? M.SEATS.TX : M.seats2010('TX')}`], ["pessoas por cadeira", n(M.perSeat())]] },
  town: { text: "Uma cidade comercial, o nó, e o território ao redor em anéis de 1 km. As pessoas em cinza fazem compras em outro lugar (hipotético).", facts: () => [['people', "3 por unidade de área, distribuídos por igual"]] },
  decay: { text: "Decaimento da distância: os pedestres vermelhos são as pessoas de cada anel que fazem compras na cidade. A parcela cai pela metade a cada quilômetro (hipotético).", facts: () => [1, 2, 3, 4, 5].map(k => [`${k} km`, `${M.shoppers(k)} por 100`]) },
  curve: { text: "Compradores a cada 100 pessoas por distância: barras para cada anel e a curva de decaimento que passa por elas (hipotético).", facts: () => [["1 km", `${M.shoppers(1)}`], ["a cada km a mais", `× ${M.DECAY.ratio}`]] },
  patterns: { text: `Padrão: ${M.PATTERN_N} pontos em cada, concentrado (vermelho), aleatório (cinza), disperso (azul).`, facts: () => [['clustered', "próximos, em grupos"], ['dispersed', "espalhados por igual"]] },
  sea: { text: "O Mar do Norte, cuja superfície serve de referência para o corte: 0 m.", facts: () => [["nível do mar", "0 m"]] },
  dike: { text: "Um dique: um aterro de argila e areia que segura o mar longe de terras mais baixas que ele.", facts: () => [["crista (figura)", `+${M.SECTION.crest} m`], ["Afsluitdijk", `${M.NL.afsluit}, ${M.NL.afsluitKm} km`]] },
  polder: { text: `Um pôlder: terra drenada do mar ou de um lago, abaixo do nível do mar, mantida seca por bombeamento. Cerca de ${M.NL.below}% dos Países Baixos fica abaixo do nível do mar.`, facts: s => [["fundo (figura)", `−${-M.SECTION.floor} m`], ["ponto mais baixo", `−${-M.NL.lowest} m`], ["vala agora", `−${f1(-M.ditch(s.c))} m`]] },
  mill: { text: "Um moinho de drenagem: o vento girava uma roda de pás ou um parafuso para elevar a água das valas do pôlder por cima do dique. As bombas a vapor vieram nos anos 1800, as elétricas depois.", facts: s => [["elevação agora", `${f1(-M.ditch(s.c))} m`]] },
  terraces: { text: `Os terraços de arroz de Banaue, em Ifugao, nas Filipinas: uma encosta cortada em degraus alagados, com a água conduzida de um para o próximo (Patrimônio Mundial da UNESCO, ${M.TERRACE.unesco}).`, facts: () => [["degraus (figura)", `${M.TERRACE.steps}`]] },
  nation: { text: `A nação como uma única unidade: Biden ${f1(M.share('biden'))}%, Trump ${f1(M.share('trump'))}% do voto popular (FEC).`, facts: () => [['votes', n(M.VOTE.total)], ["Biden", `${f1(M.share('biden'))}%`], ["Trump", `${f1(M.share('trump'))}%`]] },
  states: { text: "A mesma eleição na escala dos estados, cada um pelo vencedor estadual. Maine e Nebraska também concedem um voto do Colégio Eleitoral por distrito.", facts: () => [["Biden", `${M.BIDEN.length} estados e DC`], ["Trump", `${M.TRUMP.length} states`], ["votos eleitorais", `${M.VOTE.ev.biden}–${M.VOTE.ev.trump}`]] },
  vote: { text: "O voto popular como uma única barra, a escala nacional: azul Biden, vermelho Trump, cinza todos os outros.", facts: () => [['others', `${f1(100 - M.share('biden') - M.share('trump'))}%`]] },
  scalebar: { text: `Uma barra de escala, uma forma de indicar a escala do mapa: ${M.KM_BAR} km no terreno.`, facts: () => [['length', `${M.KM_BAR} km`]] },
  formal: { text: `Uma região formal: o Sul do Departamento do Censo, ${M.SOUTH.length} estados e DC, definido por uma regra e com borda nítida.`, facts: () => [['states', `${M.SOUTH.length} e DC`], ['kind', "formal (uniforme)"]] },
  functional: { text: `Uma região funcional: ${M.NODE.name} e a área ligada a ela por fluxos diários, mais forte no nó e enfraquecendo para fora (sua borda desenhada de forma ilustrativa).`, facts: () => [['node', M.NODE.name], ["ligado a", M.LINKS.map(l => l.name).slice(0, 4).join(', ')]] },
  perceptual: { text: "Uma região perceptiva: o Sul como as pessoas o imaginam, um núcleo e uma borda que se esmaece. As intensidades são ilustrativas, não dados de pesquisa.", facts: () => [['core', "Alabama, Mississippi, Geórgia, Luisiana, Carolina do Sul"], ["borda disputada", "Texas, Flórida, Virgínia, Kentucky, Missouri"]] },
};
