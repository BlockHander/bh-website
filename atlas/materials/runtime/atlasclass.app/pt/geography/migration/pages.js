// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const n = x => Math.round(x).toLocaleString('en-US'), f1 = x => x.toFixed(1), f2 = x => x.toFixed(2);
const red = t => `<span style="color:var(--red)">${t}</span>`, blue = t => `<span style="color:var(--blue)">${t}</span>`;
const MAP = (X, dx = 0) => ({ target: [X + dx, 0, 1.4], az: 0, el: 52, dist: 88 });
const nm = M.nm, C = M.COMP, val = M.val, at = M.at;
const dbl = c => M.RNI[c] > 0 ? `${Math.round(M.double70(M.RNI[c]))} years` : "não dobra";
const D = Object.fromEntries(M.DENSITY.map(d => [d.key, d.v]));
const TOWN_OVER = M.TOWN.services.map(s => [s.name, M.overAt(s.cap)]);
const UAE = C['United Arab Emirates'];

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "População e migração", sub: "onde as pessoas vivem, como crescem e por que se mudam",
    body: `
      <p class="lede">Em ${M.WORLD.year}, cerca de ${M.WORLD.pop} bilhões de pessoas viviam na Terra (ONU). Elas se distribuem de forma muito desigual: um terço vive em apenas dois países, a Índia e a China, enquanto enormes áreas de deserto, gelo e floresta quase não têm habitantes. E cerca de ${M.WORLD.migrants} milhões delas, ${M.WORLD.migShare}% da humanidade, vivem em um país diferente daquele em que nasceram (UN DESA, ${M.WORLD.migYear}).</p>
      <p>A unidade faz três perguntas. <b>Onde as pessoas vivem, e por quê?</b> Fatores físicos e humanos explicam o padrão, e diferentes medidas de densidade revelam diferentes pressões. <b>Como as populações mudam?</b> Nascimentos, mortes e migração alteram o tamanho de uma população e sua estrutura por idade e sexo; modelos como a transição demográfica descrevem o padrão de longo prazo, e os governos tentam direcioná-lo. <b>Por que as pessoas se mudam, e com quais efeitos?</b> Fatores de repulsão e atração, migração forçada e voluntária, e as remessas, o trabalho e as ideias que a migração leva e traz.</p>
      <p>A figura é o mundo em relevo: os blocos de cada país são elevados por sua densidade demográfica (em escala logarítmica), ${blue('blue')}; a Índia e a China estão ${red('red')}. Migrantes caminham pelo arco ${red('red')} do México aos Estados Unidos, o maior corredor migratório do mundo: quase ${M.CORRIDOR.n} milhões de pessoas nascidas no México vivem nos EUA (OIM).</p>
      <table class="data">
        <tr><th>tópico</th><th></th></tr>
        <tr><td>2.1</td><td>Distribuição da população</td></tr>
        <tr><td>2.2</td><td>Consequências da distribuição da população</td></tr>
        <tr><td>2.3</td><td>Composição da população</td></tr>
        <tr><td>2.4</td><td>Dinâmica populacional</td></tr>
        <tr><td>2.5</td><td>O modelo da transição demográfica</td></tr>
        <tr><td>2.6</td><td>Teoria malthusiana</td></tr>
        <tr><td>2.7</td><td>Políticas populacionais</td></tr>
        <tr><td>2.8</td><td>Mulheres e mudança demográfica</td></tr>
        <tr><td>2.9</td><td>Populações em envelhecimento</td></tr>
        <tr><td>2.10</td><td>Causas da migração</td></tr>
        <tr><td>2.11</td><td>Migração forçada e voluntária</td></tr>
        <tr><td>2.12</td><td>Efeitos da migração</td></tr>
      </table>
      <p>A Unidade 2 vale cerca de 12–17% do exame AP.</p>
`,
    cam: { target: [ST.cover + 0.5, 0, 1.4], az: 0, el: 50, dist: 88 }, lit: 'giants', look: {}, scene: 'cover',
    fig: "A população mundial em relevo",
  },
  {
    kicker: '2.1', title: "Distribuição da população", sub: "onde as pessoas vivem e três maneiras de medir a aglomeração",
    body: `
      <p class="lede">As pessoas se concentram onde a terra, a água e o clima podem alimentá-las, e onde a história, os empregos e os governos as atraíram. Um mesmo país pode parecer vazio ou lotado, dependendo de qual densidade se mede.</p>
      <p><b>Fatores físicos.</b> O clima (frio, seco ou úmido demais), o relevo (montanhas altas, encostas íngremes) e a água determinam onde a agricultura foi possível por milhares de anos. A maioria das pessoas vive em planícies baixas e férteis e em vales de rios nas latitudes médias e perto das costas: o leste da China, a planície do Ganges, Java, a Europa, o Nilo. Desertos, regiões polares, montanhas altas e florestas tropicais densas são pouco povoados.</p>
      <p><b>Fatores humanos.</b> Forças econômicas (empregos, portos, indústria), políticas (capitais, fronteiras, reassentamentos promovidos pelo governo) e históricas (antigos núcleos agrícolas, cidades portuárias coloniais) concentram ainda mais as pessoas. Hoje, mais da metade da população mundial vive em cidades.</p>
      <p><b>Três densidades.</b> A <b>densidade aritmética</b> é o número de pessoas por unidade de área total: Bangladesh tem ${n(M.DENS.Bangladesh)} pessoas por km², o Canadá ${n(M.DENS.Canada)} (${M.YEAR}, ONU). É fácil de calcular, mas esconde onde as pessoas realmente estão. A <b>densidade fisiológica</b> é o número de pessoas por unidade de terra <i>arável</i>: um valor alto significa grande pressão sobre a terra que pode produzir alimentos. A <b>densidade agrícola</b> é o número de <i>agricultores</i> por unidade de terra arável: um valor alto geralmente indica propriedades pequenas e pouca mecanização e, portanto, uma economia menos desenvolvida; os países ricos têm poucos agricultores para muita terra.</p>
      <table class="data">
        <tr><th>Egito, ${M.YEAR}</th><th>por km²</th><th>de</th></tr>
        ${M.DENSITY.map(d => `<tr><td>${d.name.toLowerCase()}</td><td>${n(d.v)}</td><td>${d.of}</td></tr>`).join('')}
      </table>
      <p>(UN WPP; FAO; OIT. A área do Egito é de cerca de ${n(Math.round(M.EGYPT.land / 1000) * 1000)} km², dos quais ${M.EGYPT.arable.toFixed(1)}% são aráveis; cerca de ${f1(M.EGYPT.farmers / 1e6)} milhões de pessoas trabalham na agricultura.)</p>
      <p>A densidade aritmética do Egito parece modesta. Mas quase todos os seus ${f1(M.EGYPT.pop / 1e6)} milhões de habitantes vivem na faixa estreita do vale e do delta do Nilo, cerca de ${M.NILE_SHARE}% deles pela estimativa usual, de modo que sua densidade fisiológica é ${Math.round(D.phys / D.arith)} vezes a aritmética. Onde a densidade fisiológica é alta, um país pode importar alimentos ou cultivar os mesmos campos de forma mais intensiva.</p>
      <p>A figura: os blocos do Egito, com o vale e o delta ${red('red')} e seus habitantes sobre eles; as três densidades como barras em uma mesma escala: aritmética (papel), agrícola (${blue('blue')}) e fisiológica (${red('red')}).</p>
`,
    cam: { target: [ST.dist - 0.4, 1.4, 0.6], az: 0, el: 30, dist: 48 }, lit: 'phys', look: {}, scene: 'dist',
    fig: "As três densidades do Egito",
  },
  {
    kicker: '2.2', title: "Consequências da distribuição da população", sub: "capacidade de suporte e pressão sobre os serviços",
    body: `
      <p class="lede">Onde as pessoas estão, e quantas são, molda a vida política, econômica e social. Um lugar só comporta certo número de pessoas, dado um nível de tecnologia e riqueza, antes que sua terra, sua água e seus serviços fiquem sobrecarregados.</p>
      <p>A <b>capacidade de suporte</b> é o número de pessoas que uma área consegue sustentar sem se degradar. Ela não é fixa: irrigação, fertilizantes, comércio e nova infraestrutura a elevam, e erosão do solo, seca e queda dos aquíferos a reduzem. Quando uma população excede a capacidade de suporte, o resultado é a <b>superpopulação</b> em relação aos recursos, e não simplesmente um número grande: os pastores do Sahel podem excedê-la com poucas pessoas por km², enquanto os Países Baixos, com centenas por km², não a excedem, porque comerciam para obter o que precisam.</p>
      <p><b>Político.</b> As regiões densas conquistam mais cadeiras em legislaturas eleitas por população; as fronteiras pouco povoadas são difíceis de governar e defender, e alguns Estados levam pessoas para elas (o programa de transmigração da Indonésia transferiu milhões de pessoas da superlotada Java para as ilhas externas). <b>Econômico.</b> Os lugares densos fornecem trabalhadores e mercados; os pouco povoados têm dificuldade para atrair investimentos. <b>Social.</b> Cidades de crescimento rápido, como Lagos e Daca, têm dificuldade para construir moradias, escolas, postos de saúde, transporte e abastecimento de água na velocidade necessária, e os assentamentos informais preenchem a lacuna. Em lugares que se esvaziam, ocorre o oposto: aldeias japonesas com poucas crianças fecham suas escolas, e os postos de saúde e as lojas vão atrás.</p>
      <p>A figura é uma cidade modelo (hipotética), que cresce ${100 * M.TOWN.r}% ao ano a partir de ${M.TOWN.p0} mil habitantes. Cada um de seus serviços tem uma capacidade fixa (${blue('blue')}); a demanda os ultrapassa um a um:</p>
      <table class="data">
        <tr><th>serviço</th><th>comporta</th><th>lota após</th></tr>
        ${M.TOWN.services.map((s, i) => `<tr><td>${s.name.toLowerCase()}</td><td>${s.cap} mil</td><td>${f1(TOWN_OVER[i][1])} anos</td></tr>`).join('')}
      </table>
      <p>A ${100 * M.TOWN.r}% ao ano, uma cidade dobra em cerca de ${Math.round(M.double70(100 * M.TOWN.r))} anos, de modo que um serviço construído para hoje lota em uma geração, a menos que também cresça. O ${red('red')} em cada medidor é a demanda que a capacidade não consegue atender: salas de aula lotadas, listas de espera, racionamento de água.</p>
`,
    cam: { target: [ST.cap - 1.0, 2.0, 1.0], az: 0, el: 16, dist: 54 }, lit: 'townpop', look: {}, scene: 'cap',
    fig: "Uma cidade cresce além de seus serviços",
  },
  {
    kicker: '2.3', title: "Composição da população", sub: "pirâmides, razão de sexos e dependência",
    body: `
      <p class="lede">Uma pirâmide etária mostra a estrutura por idade e sexo de uma população: uma barra para cada faixa de cinco anos, homens à esquerda e mulheres à direita. Seu formato registra os nascimentos, as mortes e a migração do passado e prevê o futuro.</p>
      <p>As pirâmides <b>expansivas</b>, largas na base, pertencem a populações de crescimento rápido e altas taxas de natalidade: no Níger, ${Math.round(C.Niger.youngShare)}% das pessoas têm menos de 15 anos. As pirâmides <b>estacionárias</b> (ou quase) têm faixas aproximadamente iguais até a velhice: os Estados Unidos. As pirâmides <b>constritivas</b> são mais estreitas na base do que no meio, marca de uma população com poucos nascimentos que diminuirá sem imigração: o Japão.</p>
      <p>As coortes aparecem como saliências. O <b>baby boom</b> americano (nascidos em 1946–1964) é a faixa larga de cerca de 60–77 anos em ${M.YEAR}, e seus filhos formam uma segunda saliência na casa dos 30. As duas saliências do Japão são seu próprio boom do pós-guerra (na casa dos 70) e os filhos dos nascidos nele (por volta dos 50). Guerras, fomes e políticas deixam reentrâncias.</p>
      <p>A <b>razão de sexos</b> é o número de homens para cada 100 mulheres. Nascem cerca de 105 meninos para cada 100 meninas, mas as mulheres vivem mais, de modo que as faixas mais velhas pendem para o lado feminino (o Japão tem ${n(M.PYR.Japan.female[17])} mil mulheres com 85+ anos e ${n(M.PYR.Japan.male[17])} mil homens). O aborto seletivo por sexo distorce as razões no nascimento (China, Índia), e a migração de trabalhadores homens as distorce nos destinos (ver 2.12).</p>
      <p>A <b>razão de dependência</b> compara as pessoas em geral jovens ou idosas demais para trabalhar (0–14 e 65+) com as em idade ativa (15–64), por 100: (jovens + idosos) ÷ idade ativa × 100.</p>
      <table class="data">
        <tr><th>${M.YEAR}</th><th>menos de 15</th><th>dependência de jovens</th><th>dependência de idosos</th><th>total</th><th>razão de sexos</th></tr>
        ${M.PYRS.map(p => `<tr><td>${p.name}</td><td>${Math.round(C[p.c].youngShare)}%</td><td>${Math.round(C[p.c].ydr)}</td><td>${Math.round(C[p.c].odr)}</td><td>${Math.round(C[p.c].dr)}</td><td>${Math.round(C[p.c].sexRatio)}</td></tr>`).join('')}
      </table>
      <p>(UN WPP 2024.) Os dependentes do Níger são quase todos crianças; os do Japão são, em sua maioria, idosos; ambos têm uma razão alta. Uma população jovem tem <b>inércia demográfica</b>: mesmo que a fecundidade caia para o nível de reposição amanhã, suas grandes coortes jovens manterão alto o número de nascimentos por décadas, à medida que chegarem à idade de ter filhos.</p>
      <p>A figura: as barras de cada país são parcelas de sua própria população, ${red('red')} com menos de 15 anos e ${blue('blue')} com 65 anos ou mais; o cursor sobe uma faixa de cada vez.</p>
`,
    cam: { target: [ST.comp + 0.4, 2.3, 0], az: 0, el: 6, dist: 58 }, lit: 'niger', look: {}, scene: 'comp',
    fig: "Três pirâmides etárias",
  },
  {
    kicker: '2.4', title: "Dinâmica populacional", sub: "taxas de natalidade, taxas de mortalidade, crescimento e duplicação",
    body: `
      <p class="lede">Uma população muda por nascimentos, mortes e migração. Os demógrafos medem cada um como uma taxa, para que países de tamanhos diferentes possam ser comparados.</p>
      <p>A <b>taxa bruta de natalidade</b> (CBR) é o número de nascimentos por 1,000 pessoas ao ano; a <b>taxa bruta de mortalidade</b> (CDR) é o número de mortes por 1,000 ao ano. Sua diferença, dividida por 10, é a <b>taxa de crescimento natural</b> (RNI), em porcentagem: natural porque deixa de fora a migração. RNI = (CBR − CDR) ÷ 10. Com uma RNI constante, uma população dobra em cerca de 70 ÷ RNI anos (a <b>regra dos 70</b>).</p>
      <p>A <b>taxa de fecundidade total</b> (TFR) é o número médio de filhos que uma mulher teria ao longo da vida às taxas atuais; cerca de 2.1 é o <b>nível de reposição</b> onde poucas crianças morrem. A <b>taxa de mortalidade infantil</b> (IMR) é o número de mortes de bebês com menos de um ano por 1,000 nascidos vivos, uma medida sensível da assistência à saúde, da nutrição e do saneamento. Uma CDR baixa pode esconder a alta mortalidade infantil em uma população jovem, e uma CDR alta, uma população idosa e saudável (a do Japão supera a do Níger).</p>
      <table class="data">
        <tr><th>${M.YEAR}</th><th>CBR</th><th>CDR</th><th>RNI</th><th>dobra em</th><th>TFR</th><th>IMR</th></tr>
        ${M.FEATURE.map(c => `<tr><td>${nm(c)}</td><td>${f1(M.CBR[c])}</td><td>${f1(M.CDR[c])}</td><td>${f2(M.RNI[c])}%</td><td>${dbl(c)}</td><td>${f2(M.TFR[c])}</td><td>${f1(M.IMR[c])}</td></tr>`).join('')}
        <tr><td>mundo</td><td>${M.WORLD_RATES.cbr}</td><td>${M.WORLD_RATES.cdr}</td><td>${f2(M.rni(M.WORLD_RATES.cbr, M.WORLD_RATES.cdr))}%</td><td>${Math.round(M.double70(M.rni(M.WORLD_RATES.cbr, M.WORLD_RATES.cdr)))} anos</td><td>${M.WORLD_RATES.tfr}</td><td>${M.WORLD_RATES.imr}</td></tr>
      </table>
      <p>(UN WPP 2024; mortalidade infantil UN IGME. RNI calculada a partir das taxas sem arredondamento.) A <b>expectativa de vida</b> ao nascer, o número médio de anos que um recém-nascido viveria às taxas de mortalidade atuais, completa o quadro.</p>
      <p>O mapa mostra o padrão: o crescimento natural é maior na África Subsaariana e em partes do Sul e do Oeste da Ásia; a maior parte da Europa, o Japão, a Coreia do Sul e agora a China têm <b>decréscimo natural</b>, mais mortes do que nascimentos. Um país ainda pode crescer com decréscimo natural se chegarem imigrantes; os EUA e o Canadá crescem em grande parte pela imigração.</p>
      <p>A figura: ${red('red')} crescimento natural e ${blue('blue')} decréscimo natural, com os blocos de cada país elevados por sua taxa; cinco países se elevam um por vez.</p>
`,
    cam: MAP(ST.dyn), lit: 'increase', look: {}, scene: 'dyn',
    fig: "Crescimento natural, país por país",
  },
  {
    kicker: '2.5', title: "O modelo da transição demográfica", sub: "as mortes caem primeiro, os nascimentos vêm depois",
    body: `
      <p class="lede">O modelo da transição demográfica (DTM) descreve como as taxas de natalidade e mortalidade de um país, e portanto seu crescimento, mudam à medida que ele se industrializa e se urbaniza. Foi extraído da história da Europa e da América do Norte.</p>
      <table class="data">
        <tr><th>etapa</th><th>natalidade</th><th>mortalidade</th><th>crescimento</th><th>por quê</th></tr>
        <tr><td>1 · ${M.STAGES[0].name.toLowerCase()}</td><td>alta</td><td>alta, oscilante</td><td>lento</td><td>fome, doenças; nenhum país hoje</td></tr>
        <tr><td>2 · ${M.STAGES[1].name.toLowerCase()}</td><td>alta</td><td>cai rápido</td><td>rápido</td><td>oferta de alimentos, água limpa, saneamento, vacinas</td></tr>
        <tr><td>3 · ${M.STAGES[2].name.toLowerCase()}</td><td>cai</td><td>baixa</td><td>desacelera</td><td>cidades, escolaridade, mulheres trabalhando, contracepção; os filhos custam mais do que rendem</td></tr>
        <tr><td>4 · ${M.STAGES[3].name.toLowerCase()}</td><td>baixa</td><td>baixa</td><td>próximo de zero</td><td>famílias pequenas por escolha</td></tr>
        <tr><td>5 · ${M.STAGES[4].name.toLowerCase()}</td><td>muito baixa</td><td>sobe</td><td>negativo</td><td>uma população em envelhecimento: as mortes superam os nascimentos</td></tr>
      </table>
      <p>Países reais, por suas taxas de ${M.YEAR}: ${M.DTM_REAL.map(q => `${nm(q.c)} (CBR ${f1(M.CBR[q.c])}, CDR ${f1(M.CDR[q.c])})`).join('; ')}. O Níger está no fim da etapa 2 ou no início da etapa 3, a Índia na etapa 3, os EUA na etapa 4, o Japão na etapa 5.</p>
      <p><b>Limites do modelo.</b> Ele supõe que todo país seguirá o caminho da Europa, impulsionado pela industrialização, mas em muitos países a mortalidade caiu em poucas décadas graças à medicina importada, e não ao crescimento econômico, e alguns estagnaram na etapa 2 ou 3. Ignora a migração. A política governamental pode acelerá-lo (China), e a cultura e a religião podem retardá-lo. A etapa 5 foi acrescentada depois e ainda é discutida. Ele não prevê um ponto final e nada diz sobre quanto tempo dura cada etapa.</p>
      <p><b>A transição epidemiológica</b> (Abdel Omran, 1971) é sua parceira: as causas de morte mudam ao longo das etapas. Etapa 1, pestes e fome (a Peste Negra); etapa 2, pandemias em recuo (a cólera diminui com água limpa); etapa 3, doenças degenerativas e provocadas pelo ser humano (doenças cardíacas, câncer); etapa 4, doenças degenerativas adiadas (a medicina as empurra para idades mais avançadas); e uma possível etapa 5, o ressurgimento de doenças infecciosas e parasitárias (resistência a antibióticos, HIV/AIDS, COVID-19).</p>
      <p>A figura é um país modelo (curvas hipotéticas): a taxa de natalidade em tinta e a de mortalidade escura, o crescimento natural ${red('red')} entre elas, e a população ${blue('blue')} crescendo nas etapas 2 e 3, estabilizando-se na 4 e caindo na 5. Os quatro países reais ficam em suas etapas, com a natalidade sobre a mortalidade.</p>
`,
    cam: { target: [ST.dtm, -0.2, 0], az: 0, el: 4, dist: 44 }, lit: 'gap', look: {}, scene: 'dtm',
    fig: "A transição demográfica",
  },
  {
    kicker: '2.6', title: "Teoria malthusiana", sub: "as pessoas vão superar a produção de alimentos?",
    body: `
      <p class="lede">Em ${M.MALTHUS.essay}, o economista inglês Thomas Malthus argumentou, no <i>Ensaio sobre o Princípio da População</i>, que a população, sem freios, cresce em progressão geométrica, enquanto os alimentos crescem apenas em progressão aritmética, de modo que as pessoas sempre pressionarão o seu suprimento de alimentos.</p>
      <p>A população poderia dobrar a cada ${M.MALTHUS.period} anos: 1, 2, 4, 8, 16. Os alimentos, na melhor das hipóteses, aumentam a mesma quantidade a cada período: 1, 2, 3, 4, 5. Após ${M.MALTHUS.n} períodos, ${M.mPop(M.MALTHUS.n)} vezes mais pessoas dividiriam ${M.mFood(M.MALTHUS.n)} vezes mais alimentos. A população seria contida por <b>freios positivos</b>, que aumentam as mortes (fome, doenças, guerra), ou por <b>freios preventivos</b>, que reduzem os nascimentos (a “contenção moral” de Malthus: casamento tardio e abstinência).</p>
      <p>Os <b>neomalthusianos</b> reviveram o argumento no século XX, acrescentando o esgotamento dos recursos e do meio ambiente: <i>A Bomba Populacional</i> (1968), de Paul Ehrlich, previu fomes em massa nos anos 1970, e <i>Os Limites do Crescimento</i> (1972), do Clube de Roma, modelou o colapso causado pelo uso de recursos.</p>
      <p><b>Críticos.</b> A economista dinamarquesa Ester Boserup (1965) argumentou o contrário: a pressão populacional leva os agricultores a intensificar a produção, com novas ferramentas, irrigação e mais colheitas por ano, de modo que o crescimento pode elevar a produção de alimentos. Julian Simon chamou a engenhosidade humana de “o recurso supremo”. Os críticos marxistas argumentaram que a fome é causada pela pobreza e pela distribuição desigual, não pelo número de pessoas. E Malthus não podia prever as revoluções agrícolas, o comércio e a contracepção que quebraram sua razão.</p>
      <table class="data">
        <tr><th>mundo</th><th>${M.REAL.from}</th><th>${M.REAL.to}</th><th>índice (${M.REAL.from} = 100)</th></tr>
        <tr><td>população (bilhões)</td><td>${f2(M.POP_W[0][1])}</td><td>${f2(val(M.POP_W, M.REAL.to))}</td><td>${Math.round(M.popIdx(M.REAL.to))}</td></tr>
        <tr><td>produção de cereais (milhões de t)</td><td>${n(M.CEREAL[0][1])}</td><td>${n(val(M.CEREAL, M.REAL.to))}</td><td>${Math.round(M.cerIdx(M.REAL.to))}</td></tr>
        <tr><td>cereais por pessoa (kg)</td><td>${Math.round(1000 * M.perHead(M.REAL.from))}</td><td>${Math.round(1000 * M.perHead(M.REAL.to))}</td><td>${Math.round(100 * M.perHead(M.REAL.to) / M.perHead(M.REAL.from))}</td></tr>
      </table>
      <p>(UN WPP; FAO.) Desde 1961 os alimentos cresceram mais do que as pessoas, graças sobretudo às sementes, aos fertilizantes e à irrigação da Revolução Verde. A fome persiste, mas principalmente onde a pobreza, os conflitos e a má distribuição impedem que os alimentos cheguem às pessoas, o que apoia os críticos. Os neomalthusianos respondem que os ganhos dependem de combustíveis fósseis, aquíferos em queda e solos que podem não durar.</p>
      <p>A figura: à esquerda, o modelo de Malthus, ${red('red')} pessoas e ${blue('blue')} alimentos, com a lacuna sombreada representando as pessoas que seus freios eliminariam; à direita, o que aconteceu.</p>
`,
    cam: { target: [ST.malthus - 0.3, 2.5, 0], az: 0, el: 6, dist: 54 }, lit: 'model', look: {}, scene: 'malthus',
    fig: "Malthus e o que aconteceu",
  },
  {
    kicker: '2.7', title: "Políticas populacionais", sub: "os governos tentam direcionar nascimentos e chegadas",
    body: `
      <p class="lede">Os governos tentam mudar quantos filhos seus cidadãos têm e quem pode entrar no país. Os resultados costumam ser menores, mais lentos ou diferentes do planejado.</p>
      <p>As políticas <b>antinatalistas</b> tentam reduzir a taxa de natalidade: programas de planejamento familiar, acesso à contracepção, campanhas educativas e, no extremo, coerção. As políticas <b>pronatalistas</b> tentam elevá-la: dinheiro por filho, licença parental remunerada, creches, benefícios fiscais, moradia e, às vezes, restrições à contracepção e ao aborto. As políticas de <b>imigração</b> decidem quem pode entrar e ficar: cotas por origem, pontos por qualificação, reunião familiar, programas de trabalhadores temporários e reassentamento de refugiados.</p>
      <table class="data">
        <tr><th></th><th>ano</th><th>política</th></tr>
        ${M.POLICIES.map(p => `<tr><td>${nm(p.c)}</td><td>${p.y}</td><td>${p.kind === 'anti' ? 'antinatalist' : p.kind === 'pro' ? 'pronatalist' : 'immigration'}: ${p.what}</td></tr>`).join('')}
      </table>
      <p><b>A política do filho único da China</b> (${M.CHINA.one}–2015) limitou a maioria dos casais urbanos a um filho, aplicada com multas, pressão e abortos e esterilizações forçados; as famílias rurais muitas vezes podiam ter um segundo filho se o primeiro fosse menina. Mas a fecundidade da China já havia caído de ${f2(val(M.CHINA_TFR, 1970))} filhos por mulher em 1970 para ${f2(val(M.CHINA_TFR, 1980))} em 1980, sob a campanha anterior “mais tarde, mais espaçado, menos filhos”. Suas consequências incluem uma razão de sexos distorcida em favor dos meninos (pelo aborto seletivo por sexo), uma população em rápido envelhecimento e a família “4-2-1” (quatro avós, dois pais, um filho). O limite subiu para dois filhos em ${M.CHINA.two} e três em ${M.CHINA.three}; a fecundidade continuou caindo, para ${f2(val(M.CHINA_TFR, M.YEAR))} em ${M.YEAR} (UN WPP).</p>
      <p>As <b>políticas pronatalistas</b> quase sempre elevaram a fecundidade só um pouco: a Coreia do Sul gasta muito desde 2006, e sua TFR foi de ${M.TFR['South Korea']} em ${M.YEAR}, a mais baixa do mundo. A proibição do aborto na Romênia em 1966 dobrou os nascimentos por um ano; depois, muitas mulheres recorreram a abortos ilegais e as mortes maternas aumentaram. As políticas familiares de longa data da França são apontadas como a razão de sua fecundidade se manter entre as mais altas da Europa.</p>
      <p>A figura: os marcadores do mapa se elevam em seus anos, ${red('red')} antinatalistas, ${blue('blue')} pronatalistas, escuras as leis de imigração; a China é elevada durante os anos do filho único; atrás dela, a taxa de fecundidade total da China, 1950–${M.YEAR}.</p>
`,
    cam: { target: [ST.policy, 1.4, -3.2], az: 0, el: 46, dist: 98 }, lit: 'chinatfr', look: {}, scene: 'policy',
    fig: "Políticas populacionais",
  },
  {
    kicker: '2.8', title: "Mulheres e mudança demográfica", sub: "escolaridade, trabalho e famílias menores",
    body: `
      <p class="lede">À medida que as mulheres ganham acesso à educação, ao trabalho remunerado e à saúde, e que seu status legal e social melhora, elas tendem a casar mais tarde e ter menos filhos. A mudança dos papéis das mulheres é uma das forças mais fortes por trás da queda da fecundidade.</p>
      <p><b>Educação.</b> As meninas que permanecem na escola casam e têm filhos mais tarde, sabem mais sobre contracepção e saúde infantil e podem ganhar mais, o que eleva o custo do tempo afastado do trabalho. <b>Trabalho.</b> O emprego remunerado fora de casa dá renda às mulheres e uma razão para adiar e limitar os nascimentos. <b>Saúde e contracepção.</b> A menor mortalidade infantil significa que os pais precisam de menos nascimentos para criar os filhos que desejam; o acesso ao planejamento familiar permite que as mulheres escolham. <b>Direitos.</b> As leis sobre idade para casar, propriedade e herança também mudam as escolhas das mulheres.</p>
      <p>Em ${M.SCATTER.length} países, quanto mais anos de escola têm as mulheres de 25 anos ou mais, menos filhos elas têm: a correlação é r = ${f2(M.CORR)} (PNUD; UN WPP, ${M.YEAR}).</p>
      <table class="data">
        <tr><th></th><th>${M.PATHS.Bangladesh[0][0]}</th><th>${M.YEAR}</th></tr>
        ${Object.entries(M.PATHS).map(([c, P]) => `<tr><td>${c}: escolaridade das mulheres (anos)</td><td>${P[0][1]}</td><td>${P[P.length - 1][1]}</td></tr><tr><td>${c}: filhos por mulher</td><td>${P[0][2]}</td><td>${P[P.length - 1][2]}</td></tr>`).join('')}
      </table>
      <p><b>Bangladesh</b>, ainda majoritariamente rural e pobre em 1990, reduziu pela metade sua fecundidade por meio da escolarização das meninas (incluindo bolsas para meninas no ensino médio), de agentes comunitários de saúde que levaram a contracepção às aldeias e dos empregos das mulheres na indústria de confecções. O <b>Irã</b> impulsionou a educação das mulheres e um programa nacional de planejamento familiar, e sua fecundidade caiu mais rápido do que a de quase qualquer país. Na Índia, o estado de <b>Kerala</b>, há muito à frente do resto do país na alfabetização feminina, atingiu a fecundidade de nível de reposição décadas antes da Índia como um todo.</p>
      <p>Uma correlação não prova causa: países mais ricos e mais urbanos têm tanto mais escolaridade quanto menos nascimentos, e a menor mortalidade infantil ajuda ambos. Mas escolarizar as mulheres é uma das poucas políticas associadas a menor fecundidade em toda parte, sem coerção.</p>
      <p>A figura: cada país como um ponto escuro; ${red('red')} a trajetória de Bangladesh e ${blue('blue')} a do Irã, ${M.WOMEN.from}–${M.YEAR}, movendo-se para baixo e para a direita.</p>
`,
    cam: { target: [ST.women - 0.4, 0.1, 0], az: 0, el: 4, dist: 36 }, lit: 'bangladesh', look: {}, scene: 'women',
    fig: "Escolaridade das mulheres e fecundidade",
  },
  {
    kicker: '2.9', title: "Populações em envelhecimento", sub: "menos trabalhadores para cada idoso",
    body: `
      <p class="lede">Quando as taxas de natalidade permanecem baixas e as pessoas vivem mais, uma população envelhece: a parcela de idosos aumenta e a de trabalhadores diminui. O envelhecimento muda no que um país gasta, quem faz o seu trabalho e como ele paga as aposentadorias.</p>
      <table class="data">
        <tr><th>65 anos ou mais</th><th>1950</th><th>${M.YEAR}</th></tr>
        ${M.AGING.map(c => `<tr><td>${nm(c)}</td><td>${f1(val(M.OLD[c], 1950))}%</td><td>${f1(val(M.OLD[c], M.YEAR))}%</td></tr>`).join('')}
      </table>
      <p>(UN WPP 2024.) No Japão, em 1950 havia ${f1(val(M.WORKERS.Japan, 1950))} pessoas de 15–64 anos para cada pessoa de 65 anos ou mais; em ${M.YEAR} havia ${f1(val(M.WORKERS.Japan, M.YEAR))}. A Nigéria, jovem e de crescimento rápido, mal mudou.</p>
      <p><b>Consequências.</b> Uma <b>razão de dependência de idosos</b> crescente significa menos contribuintes para cada aposentado, de modo que os governos aumentam os impostos ou a idade de aposentadoria, ou cortam benefícios. Crescem a saúde e os cuidados de longa duração; escolas fecham e surge falta de mão de obra. Populações mais velhas podem votar em prioridades diferentes. As áreas rurais, deixadas pelos jovens, envelhecem mais rápido: o Japão tem milhões de casas vazias (<i>akiya</i>), e algumas aldeias italianas vendem casas por um euro simbólico para atrair moradores.</p>
      <p><b>Respostas.</b> A <b>imigração</b> de pessoas em idade ativa (o Canadá e a Alemanha admitem muitas; o Japão abriu lentamente programas para trabalhadores estrangeiros); políticas <b>pronatalistas</b> (2.7); manter os idosos trabalhando por mais tempo; e a <b>automação</b>, como os robôs japoneses em fábricas e no cuidado de idosos. Como as mulheres vivem mais que os homens, as idades mais avançadas são majoritariamente femininas, e o cuidado com elas recai principalmente sobre as mulheres.</p>
      <p>A figura: a parcela com 65 anos ou mais, ${red('red')} o Japão, ${blue('blue')} a Itália, escuros os Estados Unidos, em tinta a China e em tom pálido a Nigéria; e as pessoas em idade ativa do Japão para cada ${red('red')} idoso, ano a ano.</p>
`,
    cam: { target: [ST.aging - 1.4, 0.9, 0], az: 0, el: 8, dist: 54 }, lit: 'old0', look: {}, scene: 'aging',
    fig: "Populações em envelhecimento",
  },
  {
    kicker: '2.10', title: "Causas da migração", sub: "repulsão, atração, distância e o que há entre elas",
    body: `
      <p class="lede">Migração é um deslocamento permanente ou de longo prazo para um novo lugar. As pessoas se mudam por causa de condições que as empurram para fora de um lugar e as atraem para outro, pesadas contra os obstáculos entre eles.</p>
      <p>Os <b>fatores de repulsão e atração</b> são econômicos (empregos, salários, terra), sociais (educação, família, discriminação), políticos (guerra, perseguição, liberdade), ambientais (seca, enchentes, clima, um clima agradável) e culturais (religião, idioma). Um mesmo fator pode repelir de um lugar e atrair para outro: salários baixos repelem, salários altos atraem. Os fatores econômicos impulsionam a maior parte da migração voluntária.</p>
      <p>Os <b>obstáculos intervenientes</b> são barreiras entre a origem e o destino: a distância e seu custo, montanhas e mares, fronteiras e leis de imigração, o idioma. Uma <b>oportunidade interveniente</b> é uma chance encontrada no caminho, como um emprego em uma cidade antes do destino, que interrompe a mudança ali (Everett Lee, 1966; Samuel Stouffer, 1940). <b>Declínio com a distância</b>: quanto mais longe o lugar, menos migrantes chegam a ele.</p>
      <p>As <b>leis da migração de Ravenstein</b> (E. G. Ravenstein, 1885 e 1889), baseadas em dados do censo britânico, ainda descrevem boa parte da migração:</p>
      <table class="data">${M.RAVENSTEIN.map((r, i) => `<tr><td>${i + 1}</td><td>${r}</td></tr>`).join('')}</table>
      <p>(As mulheres migrarem sobretudo dentro do país e os homens para o exterior era a Grã-Bretanha de Ravenstein; hoje as mulheres são cerca de metade dos migrantes internacionais.)</p>
      <p>A <b>transição da mobilidade de Zelinsky</b> (Wilbur Zelinsky, 1971) liga o tipo de migração à etapa da transição demográfica:</p>
      <table class="data">${M.ZELINSKY.map((z, i) => `<tr><td>etapa ${i + 1}</td><td>${z}</td></tr>`).join('')}</table>
      <p>A figura é uma região modelo (hipotética): ${red('red')} fatores de repulsão levam ${M.MOVERS.length} migrantes a deixar a aldeia; ${blue('blue')} fatores de atração os puxam para a cidade. ${M.MOVE_COUNT[0]} param na cidade comercial vizinha, ${M.MOVE_COUNT[1]} na cidade regional, uma oportunidade interveniente, e apenas ${M.MOVE_COUNT[2]} atravessam a serra, o obstáculo interveniente, até a cidade grande: o declínio com a distância e a migração por etapas.</p>
`,
    cam: { target: [ST.causes, 0.4, 0.6], az: 0, el: 42, dist: 56 }, lit: 'migrants', look: {}, scene: 'causes',
    fig: "Repulsão, atração e a serra entre elas",
  },
  {
    kicker: '2.11', title: "Migração forçada e voluntária", sub: "refugiados, deslocados internos e os muitos tipos de mudança por escolha",
    body: `
      <p class="lede">A migração é <b>forçada</b> quando as pessoas são obrigadas a se mudar por violência, perseguição ou desastre, e <b>voluntária</b> quando escolhem se mudar, em geral por oportunidade econômica. A maioria dos deslocamentos reais fica entre as duas: uma escolha feita sob pressão.</p>
      <p><b>Migração forçada.</b> Um <b>refugiado</b> cruzou uma fronteira internacional por temor fundado de perseguição, guerra ou violência (a Convenção de 1951 sobre Refugiados). Um <b>solicitante de asilo</b> pediu essa proteção e aguarda uma decisão. Um <b>deslocado interno</b> (IDP) fugiu de casa, mas ainda está dentro do próprio país e, portanto, não tem status jurídico internacional. O tráfico atlântico de escravizados, que levou cerca de 12.5 milhões de africanos às Américas, foi a maior migração forçada da história. Em ${M.DISPLACED.year}, mais de ${M.DISPLACED.total} milhões de pessoas estavam deslocadas à força (ACNUR).</p>
      <table class="data">
        <tr><th>final de ${M.DISPLACED.year}</th><th>milhões</th></tr>
        <tr><td>refugiados de</td><td>${M.REF_TOP.slice(0, 5).map(([c, v]) => `${nm(c)} ${v}`).join(' · ')}</td></tr>
        <tr><td>refugiados em</td><td>${M.HOST_TOP.slice(0, 5).map(([c, v]) => `${nm(c)} ${v}`).join(' · ')}</td></tr>
        <tr><td>IDPs em</td><td>${M.IDP_TOP.slice(0, 5).map(([c, v]) => `${nm(c)} ${v}`).join(' · ')}</td></tr>
      </table>
      <p>(ACNUR. Refugiados sob o mandato do ACNUR; os venezuelanos no exterior são em sua maioria contados separadamente, como outras pessoas com necessidade de proteção.) A maioria dos refugiados permanece em um país <b>vizinho</b>, muitas vezes pobre: afegãos no Irã e no Paquistão, sírios na Turquia, sul-sudaneses em Uganda, sudaneses no Chade.</p>
      <p>A <b>migração voluntária</b> tem muitas formas. A migração <b>interna</b> ocorre dentro de um país, sobretudo a migração <b>do campo para a cidade</b> (as centenas de milhões de migrantes rurais da China para suas cidades costeiras) e os deslocamentos entre regiões (a Grande Migração de cerca de seis milhões de afro-americanos do Sul rural para cidades do Norte e do Oeste, 1910–1970). A migração <b>internacional</b> cruza fronteiras. A <b>migração em cadeia</b> segue parentes e vizinhos que partiram antes. A <b>migração por etapas</b> avança por estágios, da aldeia para a vila e para a cidade. Os <b>trabalhadores convidados</b> são chamados por um tempo determinado (o Programa Bracero dos EUA com o México, 1942–1964; o acordo da Alemanha Ocidental com a Turquia, 1961). Os <b>migrantes transnacionais</b> vivem em dois países ao mesmo tempo, enviando dinheiro e mantendo laços. A <b>transumância</b> é o deslocamento sazonal de pastores com seus rebanhos entre pastagens.</p>
      <p>A figura: ${red('red')} os países de onde vêm os refugiados, ${blue('blue')} os que os recebem, cada um elevado por sua contagem (países com pelo menos ${M.REF_MIN * 1000} mil); as principais rotas entre eles; e colunas escuras para os deslocados internos.</p>
`,
    cam: MAP(ST.forced), lit: 'flows', look: {}, scene: 'forced',
    fig: "Refugiados e deslocados, 2024",
  },
  {
    kicker: '2.12', title: "Efeitos da migração", sub: "remessas, fuga de cérebros e trabalho migrante",
    body: `
      <p class="lede">A migração muda tanto os lugares que as pessoas deixam quanto os lugares aonde vão: suas economias, suas populações, sua política e suas culturas.</p>
      <p>As <b>remessas</b> são o dinheiro que os migrantes enviam para casa. Estão entre os maiores fluxos de dinheiro para os países em desenvolvimento, maiores que a ajuda externa, e pagam alimentos, mensalidades escolares, casas e pequenos negócios. Alguns países dependem muito delas:</p>
      <table class="data">
        <tr><th>remessas recebidas, % do PIB, 2024</th><th></th></tr>
        ${M.REMIT_TOP.slice(0, 6).map(([c, v]) => `<tr><td>${nm(c)}</td><td>${v}%</td></tr>`).join('')}
      </table>
      <p>(Banco Mundial.) A maioria dos migrantes do Tajiquistão trabalha na Rússia; os do Nepal, nos países do Golfo, na Malásia e na Índia; os dos centro-americanos, nos Estados Unidos. A Índia recebe mais remessas em dólares do que qualquer outro país.</p>
      <p>A <b>fuga de cérebros</b> é a perda de pessoas instruídas e qualificadas, como médicos, enfermeiros e engenheiros, para a emigração, o que custa aos países que pagaram sua formação. Os países receptores ganham (<b>ganho de cérebros</b>), e alguns migrantes voltam com qualificação e capital.</p>
      <p><b>Dependência de mão de obra migrante.</b> Os países do Golfo funcionam com trabalhadores estrangeiros: os imigrantes são ${M.MIGSHARE.Qatar}% da população do Catar e ${M.MIGSHARE['United Arab Emirates']}% da dos Emirados Árabes Unidos (UN DESA, 2024), a maioria homens do Sul da Ásia, do Sudeste Asiático e da África que trabalham na construção e nos serviços sob o sistema de patrocínio <i>kafala</i>, que prende o trabalhador a um empregador. Os Emirados têm ${Math.round(UAE.sexRatio)} homens para cada 100 mulheres (UN WPP, ${M.YEAR}): sua pirâmide tem uma saliência de homens de 20–49 anos. Os países ricos também dependem de migrantes para o trabalho agrícola, o trabalho de cuidado e a saúde.</p>
      <p><b>Outros efeitos.</b> As origens podem perder seus jovens adultos, deixando para trás mais crianças, idosos e mulheres; os destinos ganham trabalhadores e contribuintes, e muitas vezes uma população mais jovem. Os migrantes formam <b>enclaves étnicos</b> e bairros, mudam a culinária, as línguas, as religiões e as paisagens e difundem ideias nos dois sentidos. A migração também pode trazer tensão: <b>nativismo</b> e política anti-imigração, competição por alguns empregos e moradias e debates sobre fronteiras e cidadania.</p>
      <p>A figura: ${red('red')} cada país elevado por suas remessas como parcela do PIB (onde elas são ${M.REMIT_MIN}% ou mais), com dinheiro fluindo para casa por cinco corredores; ${blue('blue')} os países do Golfo elevados pela parcela de migrantes em sua população; e a pirâmide dos Emirados, homens ${blue('blue')}.</p>
`,
    cam: MAP(ST.effects), lit: 'remit', look: {}, scene: 'effects',
    fig: "Remessas e trabalho migrante",
  },
];

const D21 = d => () => [["por km²", n(d.v)], ['measures', d.def]];
const pyrFacts = r => () => [["menos de 15", `${Math.round(r.youngShare)}%`], ["65 anos ou mais", `${Math.round(r.oldShare)}%`], ["razão de dependência", `${Math.round(r.dr)}`], ["razão de sexos", `${Math.round(r.sexRatio)} homens para cada 100 mulheres`]];
const feat = s => M.FEATURE[M.featureAt(s.c)];
const svc = sv => s => { const t = M.townT(s.c), p = M.townPop(t); return [['year', f1(t)], ['demand', `${n(p)} thousand`], ['capacity', `${sv.cap} thousand`], ['use', `${Math.round(100 * p / sv.cap)}%`]]; };
const old = (c, i) => s => { const y = M.ageYear(s.c); return [['year', `${Math.floor(y)}`], ["65+ anos", `${f1(M.oldAt(c, y))}%`], ["em 1950", `${f1(val(M.OLD[c], 1950))}%`]]; };

export const PLATES = {
  density: { text: "Os blocos de cada país elevados por sua densidade demográfica, pessoas por km² de terra (UN WPP 2024, 2023), em escala logarítmica: um bloco dez vezes mais denso fica um degrau acima, não dez vezes mais alto.", facts: () => [['Bangladesh', `${n(M.DENS.Bangladesh)} por km²`], ['India', `${n(M.DENS.India)} por km²`], ['United States', `${n(M.DENS.USA)} por km²`], ['Canada', `${n(M.DENS.Canada)} por km²`]] },
  giants: { text: "Índia e China, os dois países mais populosos. A Índia ultrapassou a China em 2023, pelas estimativas da ONU.", facts: () => [['India', `${n(M.GIANTS.India)} million`], ['China', `${n(M.GIANTS.China)} million`], ["parcela do mundo", `${Math.round(100 * M.giantShare)}%`]] },
  corridor: { text: "México para os Estados Unidos, o maior corredor migratório entre dois países do mundo (OIM, Relatório sobre a Migração Mundial 2024).", facts: () => [["pessoas nascidas no México que vivem nos EUA", `quase ${M.CORRIDOR.n} milhões`], ["migrantes no mundo todo", `${M.WORLD.migrants} milhões (${M.WORLD.migYear})`]] },
  egypt: { text: "Egito: cerca de um milhão de km² de terra, quase toda deserto; só a água do Nilo torna a agricultura possível.", facts: () => [['land', `${n(M.EGYPT.land)} km²`], ['arable', `${M.EGYPT.arable.toFixed(1)}% (${n(M.EGYPT.arableKm)} km²)`], ['people', `${f1(M.EGYPT.pop / 1e6)} million`]] },
  nile: { text: `O vale e o delta do Nilo, desenhados à mão sobre os blocos do mapa: lar de cerca de ${M.NILE_SHARE}% dos egípcios. As pessoas sobre ele são uma imagem dessa parcela, não uma contagem.`, facts: () => [["Cairo", "na cabeça do delta"], ["Assuã", "a Represa de Assuã, 1970"]] },
  arith: { text: "Densidade aritmética: todas as pessoas sobre toda a terra. Esconde que a maior parte do Egito é vazia.", facts: D21(M.DENSITY[0]) },
  agri: { text: "Densidade agrícola: agricultores sobre a terra arável. Muitos agricultores em pouca terra significam propriedades pequenas e de uso intensivo de mão de obra.", facts: D21(M.DENSITY[1]) },
  phys: { text: "Densidade fisiológica: todas as pessoas sobre a terra que pode produzir alimentos. A do Egito está entre as mais altas do mundo.", facts: () => [...D21(M.DENSITY[2])(), ["vezes a aritmética", `${Math.round(D.phys / D.arith)}`]] },
  townpop: { text: `Uma cidade modelo (hipotética) que cresce ${100 * M.TOWN.r}% ao ano: dobra em cerca de ${Math.round(M.double70(100 * M.TOWN.r))} anos.`, facts: s => { const t = M.townT(s.c); return [['year', f1(t)], ['people', `${n(M.townPop(t))} thousand`]]; } },
  capacity: { text: "A capacidade de cada serviço: quantas pessoas ele atende antes de ficar superlotado, uma capacidade de suporte para a cidade.", facts: () => TOWN_OVER.map(([nmx, y], i) => [nmx, `${M.TOWN.services[i].cap} mil, lota após ${f1(y)} anos`]) },
  ...Object.fromEntries(M.TOWN.services.map(sv => [sv.key, { text: `${sv.name} (um modelo): em azul a demanda que ele consegue atender, em vermelho a demanda acima de sua capacidade.`, facts: svc(sv) }])),
  niger: { text: "Níger, 2023: uma pirâmide expansiva. Cada faixa é mais larga que a de cima: muitos nascimentos e uma população jovem de grande inércia.", facts: pyrFacts(C['Niger']) },
  usa: { text: "Estados Unidos, 2023: uma pirâmide quase estacionária, com os nascidos no baby boom na casa dos 60 e 70 anos e seus filhos na casa dos 30.", facts: pyrFacts(C['United States']) },
  japan: { text: "Japão, 2023: uma pirâmide constritiva, estreita na base, com os nascidos no boom do pós-guerra na casa dos 70 anos e muito mais mulheres idosas do que homens idosos.", facts: pyrFacts(C['Japan']) },
  cursor: { text: "Uma faixa de cinco anos nas três pirâmides: sua parcela em cada população.", facts: s => { const k = Math.max(M.pyrLit(s.c), 0); return [['ages', M.BANDS[k]], ...M.PYRS.map(p => [p.name, `${f1(100 * (M.PYR[p.c].male[k] + M.PYR[p.c].female[k]) / C[p.c].tot)}%`])]; } },
  increase: { text: "Crescimento natural, 2023: a taxa bruta de natalidade menos a taxa bruta de mortalidade, dividida por 10, em porcentagem (UN WPP). A migração não é contada.", facts: s => { const c = feat(s); return [['country', nm(c)], ['RNI', `${f2(M.RNI[c])}%`], ["tempo de duplicação", dbl(c)]]; } },
  decrease: { text: "Decréscimo natural: mais mortes do que nascimentos. A maior parte da Europa, o Japão, a Coreia do Sul e, desde 2022, a China.", facts: () => ['Japan', 'Italy', 'China', 'South Korea'].map(c => [nm(c), `${f2(M.RNI[c])}%`]) },
  featured: { text: "Cinco países, um por vez, do que cresce mais rápido a um que está encolhendo.", facts: s => { const c = feat(s); return [['country', nm(c)], ['CBR', f1(M.CBR[c])], ['CDR', f1(M.CDR[c])], ['TFR', f2(M.TFR[c])], ['IMR', f1(M.IMR[c])]]; } },
  cbr: { text: "A taxa bruta de natalidade de um país modelo (curva hipotética): alta até a etapa 3, quando cai.", facts: s => { const x = M.dtmX(s.c); return [['stage', `${M.stageOf(x) + 1}`], ["nascimentos por 1,000", f1(M.dtmCbr(x))]]; } },
  cdr: { text: "A taxa bruta de mortalidade (curva hipotética): cai primeiro, na etapa 2, e sobe de novo na etapa 5, à medida que a população envelhece.", facts: s => { const x = M.dtmX(s.c); return [['stage', `${M.stageOf(x) + 1}`], ["mortes por 1,000", f1(M.dtmCdr(x))]]; } },
  gap: { text: "Crescimento natural: a diferença entre as duas taxas. É maior no fim da etapa 2, quando as mortes caíram e os nascimentos não.", facts: s => { const x = M.dtmX(s.c); return [['stage', `${M.stageOf(x) + 1} · ${M.STAGES[M.stageOf(x)].name.toLowerCase()}`], ['RNI', `${f2(M.rni(M.dtmCbr(x), M.dtmCdr(x)))}%`]]; } },
  dpop: { text: "A população, em sua própria escala: cresce mais rápido na etapa 2, se estabiliza na etapa 4 e encolhe na etapa 5.", facts: s => { const x = M.dtmX(s.c); return [['population', `${f1(M.dtmPop(x))} × etapa 1`], ["causas de morte", M.STAGES[M.stageOf(x)].et]]; } },
  real: { text: "Quatro países reais, 2023, cada um com a natalidade (em tinta) sobre a mortalidade (escura), colocado na etapa a que suas taxas correspondem (UN WPP).", facts: () => M.DTM_REAL.map(q => [nm(q.c), `CBR ${f1(M.CBR[q.c])} · CDR ${f1(M.CDR[q.c])}`]) },
  model: { text: `O modelo de Malthus (${M.MALTHUS.essay}): a população dobra a cada ${M.MALTHUS.period} anos, os alimentos aumentam uma quantidade fixa. A lacuna sombreada representa as pessoas que seus freios eliminariam.`, facts: s => { const k = Math.floor(M.malN(s.c) + 1e-9); return [['period', `${k} (${k * M.MALTHUS.period} anos)`], ['people', `${M.mPop(k)}×`], ['food', `${M.mFood(k)}×`]]; } },
  realpop: { text: "População mundial, como um índice com 1961 = 100 (UN WPP).", facts: s => { const y = M.malYear(s.c); return [['year', `${Math.floor(y)}`], ['index', `${Math.round(M.popIdx(y))}`]]; } },
  realfood: { text: "Produção mundial de cereais, como um índice com 1961 = 100 (FAO): cresceu mais rápido que a população.", facts: s => { const y = M.malYear(s.c); return [['year', `${Math.floor(y)}`], ['index', `${Math.round(M.cerIdx(y))}`], ["por pessoa", `${Math.round(1000 * M.perHead(y))} kg`]]; } },
  anti: { text: "Políticas antinatalistas: para reduzir a taxa de natalidade.", facts: () => M.POLICIES.filter(p => p.kind === 'anti').map(p => [`${nm(p.c)} ${p.y}`, p.what]) },
  pro: { text: "Políticas pronatalistas: para elevar a taxa de natalidade.", facts: () => M.POLICIES.filter(p => p.kind === 'pro').map(p => [`${nm(p.c)} ${p.y}`, p.what]) },
  imm: { text: "Leis de imigração que mudaram quem podia entrar.", facts: () => M.POLICIES.filter(p => p.kind === 'imm').map(p => [`${nm(p.c)} ${p.y}`, p.what]) },
  onechild: { text: `A China durante a política do filho único, ${M.CHINA.one}–2015.`, facts: () => [["TFR 1980", f2(val(M.CHINA_TFR, 1980))], ["TFR 2015", f2(val(M.CHINA_TFR, 2015))], [`TFR ${M.YEAR}`, f2(val(M.CHINA_TFR, M.YEAR))]] },
  chinatfr: { text: "A taxa de fecundidade total da China, 1950–2023 (UN WPP), sob suas regras: grande parte da queda ocorreu antes da política do filho único. A queda perto de 1960 é a fome do Grande Salto Adiante.", facts: s => { const y = M.polYear(s.c); return [['year', `${Math.floor(y)}`], ["filhos por mulher", y >= 1950 ? f2(M.at(M.CHINA_TFR, y)) : '—']]; } },
  countries: { text: `${M.SCATTER.length} países: média de anos de escolaridade das mulheres de 25 anos ou mais (PNUD) contra a fecundidade total (UN WPP), ${M.YEAR}.`, facts: () => [['correlation', `r = ${f2(M.CORR)}`], ['Niger', `${M.SCHOOL.Niger} anos · ${f2(M.TFR.Niger)} filhos`], ['South Korea', `${M.SCHOOL['South Korea']} anos · ${f2(M.TFR['South Korea'])} filhos`]] },
  bangladesh: { text: "Bangladesh: à medida que a escolaridade das mulheres subiu, a fecundidade caiu pela metade.", facts: s => { const y = M.womYear(s.c), [a, b] = M.pathAt(M.PATHS['Bangladesh'], y); return [['year', `${Math.floor(y)}`], ['schooling', `${f1(a)} years`], ['TFR', f2(b)]]; } },
  iran: { text: "Irã: a escolaridade das mulheres mais que dobrou, e a fecundidade caiu abaixo do nível de reposição até 2000.", facts: s => { const y = M.womYear(s.c), [a, b] = M.pathAt(M.PATHS['Iran'], y); return [['year', `${Math.floor(y)}`], ['schooling', `${f1(a)} years`], ['TFR', f2(b)]]; } },
  ...Object.fromEntries(M.AGING.map((c, i) => [`old${i}`, { text: `${nm(c)}: a parcela da população com 65 anos ou mais (UN WPP).`, facts: old(c, i) }])),
  workers: { text: "Pessoas em idade ativa (15–64) do Japão para cada pessoa de 65 anos ou mais (UN WPP): a razão de dependência de idosos de cabeça para baixo.", facts: s => { const y = M.ageYear(s.c); return [['year', `${Math.floor(y)}`], ["por idoso", f1(M.at(M.WORKERS['Japan'], y))]]; } },
  origin: { text: "A aldeia (um modelo): fatores de repulsão levam as pessoas a sair.", facts: () => [['push', "poucos empregos, seca, pouca terra, conflito"]] },
  neartown: { text: "A cidade comercial vizinha: a maioria dos migrantes se desloca só a curta distância (Ravenstein).", facts: () => [['arrive', `${M.MOVE_COUNT[0]} of ${M.MOVERS.length}`]] },
  midcity: { text: "A cidade regional: uma oportunidade interveniente, empregos encontrados antes de o migrante chegar à cidade distante.", facts: () => [['arrive', `${M.MOVE_COUNT[1]} of ${M.MOVERS.length}`]] },
  ridge: { text: "A serra: um obstáculo interveniente. No mundo, são a distância e o custo, montanhas e mares, fronteiras, leis e idioma.", facts: () => [] },
  city: { text: "A cidade grande: os fatores de atração puxam os migrantes, mas só poucos chegam tão longe.", facts: () => [['arrive', `${M.MOVE_COUNT[2]} of ${M.MOVERS.length}`], ['pull', "empregos, salários, escolas, hospitais"]] },
  push: { text: "Fatores de repulsão: condições econômicas, sociais, políticas, ambientais e culturais que levam as pessoas a sair.", facts: () => [] },
  pull: { text: "Fatores de atração: condições que atraem as pessoas para um lugar.", facts: () => [] },
  migrants: { text: "Os migrantes (um modelo): declínio com a distância e migração por etapas.", facts: () => ['near', 'between', 'far'].map((t, d) => [t, `${M.MOVE_COUNT[d]}`]) },
  origins: { text: "Países de onde vêm os refugiados, elevados por seu número (ACNUR, final de 2024).", facts: () => M.REF_TOP.slice(0, 6).map(([c, v]) => [nm(c), `${v} million`]) },
  hosts: { text: "Países de asilo, elevados pelos refugiados que recebem (ACNUR, final de 2024). A maioria é vizinha dos países dos quais os refugiados fugiram.", facts: () => M.HOST_TOP.slice(0, 6).map(([c, v]) => [nm(c), `${v} million`]) },
  flows: { text: "As principais rotas de refugiados, da origem ao asilo.", facts: () => M.FLOWS.map(f => [nm(f.from), nm(f.to)]) },
  idps: { text: "Deslocados internos: fugiram de casa, mas continuam no próprio país (ACNUR, conflito, final de 2024).", facts: () => M.IDP_TOP.slice(0, 6).map(([c, v]) => [nm(c), `${v} million`]) },
  remit: { text: "Remessas pessoais recebidas, % do PIB, 2024 (Banco Mundial), cada país elevado por sua parcela.", facts: () => M.REMIT_TOP.slice(0, 6).map(([c, v]) => [nm(c), `${v}%`]) },
  gulf: { text: "Os países do Golfo elevados pela parcela de imigrantes em sua população (UN DESA, 2024).", facts: () => M.GULF.map(c => [c, `${M.MIGSHARE[c]}%`]) },
  sends: { text: "Dinheiro enviado para casa por cinco corredores: dos EUA para o México e Honduras, da Rússia para o Tajiquistão, do Golfo para o Nepal e a Índia.", facts: () => M.SENDS.map(f => [nm(f.from), nm(f.to)]) },
  uae: { text: "Os Emirados Árabes Unidos, 2023 (UN WPP): os homens em azul. A saliência de homens de 20–49 anos são trabalhadores migrantes.", facts: () => [["razão de sexos", `${Math.round(UAE.sexRatio)} homens para cada 100 mulheres`], ['immigrants', `${M.MIGSHARE['United Arab Emirates']}% da população`]] },
};
