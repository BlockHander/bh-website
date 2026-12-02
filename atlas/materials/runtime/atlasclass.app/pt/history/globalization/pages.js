// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const ev = M.ev, n = x => x.toLocaleString('en-US');
const at = M.at, val = M.val, red = t => `<span style="color:var(--red)">${t}</span>`, blue = t => `<span style="color:var(--blue)">${t}</span>`;
const MAP = (X, dx = 0) => ({ target: [X + dx, 0, 0.6], az: 0, el: 62, dist: 96 });
const nUN = M.sufLands;
const cupList = cs => cs.map(c => c === 'USA' ? "Estados Unidos" : c === 'United Kingdom' ? "Inglaterra" : c).join(' and ');

export const PAGES = [
  {
    kicker: "Unidade 9", title: "Globalização", sub: "c. 1900–presente",
    body: `
      <p class="lede">Em ${M.PERIOD.from}, cerca de ${val(M.POP, 1900).toFixed(1)} bilhão de pessoas viviam na Terra, a maioria agricultores, poucos a mais de alguns dias de caminhada do lugar onde nasceram. Em ${M.NOW}, eram mais de oito bilhões, a maioria vivendo em cidades, e uma mensagem, uma canção ou um vírus podia dar a volta ao mundo em um dia ou menos.</p>
      <p>A unidade tem três grandes ideias. Primeira, a <b>tecnologia</b>: novas formas de se comunicar, viajar, cultivar alimentos, produzir energia e combater doenças encurtaram as distâncias e prolongaram a vida, mas também trouxeram novas epidemias e mudaram o meio ambiente em escala planetária. Segunda, <b>uma economia global</b>: depois da Depressão e de duas guerras mundiais, o comércio, os investimentos e novas instituições entrelaçaram as economias, e no fim do século XX muitos governos se voltaram para o livre mercado. Terceira, <b>sociedade e cultura</b>: movimentos por direitos desafiaram antigas suposições sobre raça, gênero, classe e religião; a cultura popular se globalizou; e algumas pessoas resistiram aos custos da globalização.</p>
      <p>A unidade se sobrepõe às outras do século XX (Unidades 7 e 8: as guerras mundiais, a Guerra Fria, a descolonização). Aqui o fio condutor é o que uniu o mundo, e quem ganhou e perdeu com isso.</p>
      <p>A figura é o mundo à medida que o período avança, ano a ano: ${red('red')} os elos que o encolheram, cada um desenhado a partir do ano em que foi aberto (o rádio através do Atlântico em ${ev("Marconi")}, o primeiro voo direto, o cabo telefônico, os jatos, os navios porta-contêineres, a Web), e ${blue('blue')} os povos do mundo, um disco para cada bilhão.</p>
      <table class="data">
        <tr><th>tema</th><th></th></tr>
        <tr><td>9.1</td><td>Avanços da tecnologia e das trocas depois de 1900</td></tr>
        <tr><td>9.2</td><td>Avanços e limites tecnológicos depois de 1900: as doenças</td></tr>
        <tr><td>9.3</td><td>Avanços tecnológicos: debates sobre o meio ambiente depois de 1900</td></tr>
        <tr><td>9.4</td><td>A economia na era global</td></tr>
        <tr><td>9.5</td><td>Pedidos de reforma e respostas depois de 1900</td></tr>
        <tr><td>9.6</td><td>Cultura globalizada depois de 1900</td></tr>
        <tr><td>9.7</td><td>Resistência à globalização depois de 1900</td></tr>
        <tr><td>9.8</td><td>Instituições que se desenvolvem num mundo globalizado</td></tr>
        <tr><td>9.9</td><td>Continuidade e mudança num mundo globalizado</td></tr>
      </table>
      <p>A Unidade 9 representa cerca de 8–10% do exame AP.</p>`,
    cam: { target: [ST.cover + 0.5, 0, 0.6], az: 0, el: 70, dist: 96 }, lit: 'links', look: {}, scene: 'cover',
    fig: "O mundo se conecta, 1900–2024",
  },
  {
    kicker: '9.1', title: "Avanços da tecnologia e das trocas depois de 1900", sub: "a distância encolhe",
    body: `
      <p class="lede">Novas formas de se comunicar e de viajar praticamente eliminaram o problema da distância geográfica. A nova agricultura alimentou uma população em rápido crescimento, e novas fontes de energia aumentaram a produtividade e a produção de bens.</p>
      <p><b>Comunicação.</b> Guglielmo Marconi enviou um sinal de <b>rádio</b> através do Atlântico em ${ev("Marconi")}; na década de 1920, as emissoras de rádio transmitiam notícias, música e discursos políticos para dentro das casas. A televisão veio depois da Segunda Guerra Mundial, os satélites a partir da década de 1960 (o Telstar retransmitiu televisão ao vivo através do Atlântico em 1962) e, depois, a <b>internet</b>: a ARPANET ligou seus primeiros computadores em 1969, e a <b>World Wide Web</b>, escrita no CERN, em Genebra, abriu-se ao público em ${ev("a Web")}. Os telefones <b>celulares</b> e, depois de 2007, os smartphones puseram essa rede no bolso. A parcela da população mundial que usa a internet subiu de ${val(M.INTERNET, 2005)}% em 2005 para ${val(M.INTERNET, 2024)}% em 2024 (UIT).</p>
      <p><b>Transporte.</b> Os irmãos Wright voaram em 1903; Alcock e Brown cruzaram o Atlântico em voo direto em ${ev("Alcock e Brown")}; os aviões a jato iniciaram o serviço regular através dele em ${ev('jets')}, e a <b>viagem aérea</b> tornou-se comum para milhões. No mar, o <b>contêiner</b>, uma caixa de aço padronizada que passa do navio ao trem e ao caminhão sem ser desembalada, tornou o transporte de mercadorias muito mais barato: o <i>Ideal X</i>, de Malcom McLean, levou o primeiro em ${ev("navio porta-contêineres")}.</p>
      <table class="data">
        <tr><th>travessia do Atlântico</th><th>ano</th><th>cerca de</th></tr>
        ${M.CROSS.map(r => `<tr><td>${r.name}: ${r.who}</td><td>${r.y}</td><td>${r.h} horas</td></tr>`).join('')}
        <tr><td>sinal de rádio</td><td>${ev("Marconi")}</td><td>cerca de um centésimo de segundo</td></tr>
      </table>
      <p><b>A Revolução Verde.</b> A partir da década de 1940, cientistas desenvolveram culturas de alto rendimento: o trigo de caule curto de Norman Borlaug no México, depois na Índia e no Paquistão (ele ganhou o Prêmio Nobel da Paz em ${M.GREEN.borlaug}), e o arroz IR8 do Instituto Internacional de Pesquisa do Arroz, nas Filipinas (${M.GREEN.ir8}). Com fertilizantes químicos, pesticidas e irrigação, fizeram cada campo render muito mais: o rendimento mundial de cereais subiu de ${val(M.YIELD, 1961)} toneladas por hectare em 1961 para ${val(M.YIELD, 2023)} em 2023 (FAO), mais que triplicando. A <b>agricultura comercial</b> e, a partir da década de 1990, as culturas <b>geneticamente modificadas</b> sustentaram uma população que passou de ${val(M.POP, 1950).toFixed(1)} bilhões em 1950 para ${val(M.POP, 2023).toFixed(1)} bilhões em 2023. Os críticos observaram que os ganhos foram, na maior parte, para os agricultores que podiam pagar por sementes, fertilizantes e água, e que os produtos químicos e os poços sobrecarregaram o solo e os aquíferos.</p>
      <p><b>Energia.</b> O <b>petróleo</b> moveu carros, caminhões, navios, aviões e tratores e se tornou matéria-prima de plásticos e fertilizantes; o controle do petróleo deu importância estratégica ao Oriente Médio. A <b>energia nuclear</b> passou a enviar eletricidade à rede a partir de meados da década de 1950 (Calder Hall, na Grã-Bretanha, abriu em 1956). A energia barata <b>elevou a produtividade</b> e multiplicou a produção de bens materiais.</p>
      <p>A figura: quatro embarcações cruzam o Atlântico, cada uma em sua velocidade real em relação às outras (o transatlântico cruza uma vez enquanto o Concorde cruza ${M.CROSS[3].n} vezes); o pulso de tinta ao fundo é um sinal de rádio. No papel milimetrado, o rendimento mundial de cereais se desenha sozinho, de 1961 a 2023.</p>`,
    cam: { target: [ST.tech, 2.0, -0.8], az: 0, el: 20, dist: 40 }, lit: 'jet', look: {}, scene: 'tech',
    fig: "O Atlântico que encolhe",
  },
  {
    kicker: '9.2', title: "Avanços e limites tecnológicos depois de 1900: as doenças", sub: "vidas mais longas, novas epidemias",
    body: `
      <p class="lede">A medicina permitiu que as pessoas sobrevivessem e vivessem mais do que nunca. Mas as doenças da pobreza persistiram, surgiram novas epidemias, e vidas mais longas e sedentárias trouxeram mais doenças da idade e do estilo de vida.</p>
      <p><b>Inovações médicas.</b> Alexander Fleming descobriu a <b>penicilina</b> em ${ev('penicillin')}; produzidos em massa a partir da Segunda Guerra Mundial, os <b>antibióticos</b> tornaram curáveis infecções que haviam matado milhões. Seguiram-se as <b>vacinas</b>: a <b>vacina contra a pólio</b> de Jonas Salk foi licenciada em ${ev("vacina contra a pólio")}, e os casos de pólio caíram mais de 99% desde 1988 (OMS). Uma campanha mundial de vacinação fez da <b>varíola</b>, que matou cerca de ${M.SMALLPOX.deaths20c} milhões de pessoas só no século XX, a primeira doença humana a ser <b>erradicada</b>: o último caso natural foi na Somália, em ${M.SMALLPOX.last}, e a Assembleia Mundial da Saúde a declarou extinta em ${M.SMALLPOX.declared}. Água limpa, saneamento e melhor nutrição importaram tanto quanto qualquer medicamento.</p>
      <table class="data">
        <tr><th>mundo</th>${[1900, 1950, 1980, 2000, 2023].map(y => `<th>${y}</th>`).join('')}</tr>
        <tr><td>expectativa de vida ao nascer (anos)</td>${[1900, 1950, 1980, 2000, 2023].map(y => `<td>${at(M.LIFE, y).toFixed(0)}</td>`).join('')}</tr>
        <tr><td>crianças que morrem antes dos cinco anos (%)</td>${[1900, 1950, 1980, 2000, 2023].map(y => `<td>${at(M.CHILD, y).toFixed(0)}</td>`).join('')}</tr>
      </table>
      <p>(Our World in Data, a partir de Riley, Gapminder e ONU. As estimativas anteriores a 1950 são aproximadas.)</p>
      <p><b>As doenças da pobreza persistiram.</b> A <b>malária</b>, a <b>tuberculose</b> e a <b>cólera</b> são evitáveis ou curáveis, mas ainda matavam sobretudo onde as pessoas eram pobres: em ${M.POOR.year}, a malária matou cerca de ${n(M.POOR.malaria)} pessoas, a maioria crianças africanas, e a tuberculose cerca de ${M.POOR.tb} milhões (OMS).</p>
      <p><b>Novas epidemias.</b> A <b>pandemia de gripe de 1918–1920</b>, espalhada por tropas e navios no fim da Primeira Guerra Mundial, matou cerca de ${M.FLU.dead} milhões de pessoas (as estimativas vão de ${M.FLU.lo} a ${M.FLU.hi} milhões). O <b>HIV/AIDS</b>, relatado pela primeira vez em ${ev('AIDS')}, havia matado cerca de ${M.HIV.dead} milhões de pessoas até ${M.HIV.year}, e ${M.HIV.living} milhões viviam com HIV, dois terços deles na África subsaariana (UNAIDS); os medicamentos antirretrovirais, a partir do fim da década de 1990, transformaram a doença de sentença de morte em doença crônica para quem conseguia obtê-los. O <b>Ebola</b> atingiu a África Ocidental em 2014–2016. A <b>COVID-19</b>, declarada pandemia em ${ev('COVID-19')}, espalhou-se pelas rotas de um mundo conectado; a OMS contou mais de 7 milhões de mortes registradas até 2024, e as estimativas de mortes em excesso são muito mais altas.</p>
      <p><b>Doenças de vidas mais longas.</b> À medida que as pessoas viviam mais e comiam, fumavam e ficavam sentadas mais, as <b>doenças cardíacas</b>, o <b>diabetes</b>, o câncer e a <b>doença de Alzheimer</b> tornaram-se as principais causas de morte, primeiro nos países ricos e depois em toda parte.</p>
      <p><b>Controle da natalidade.</b> Uma contracepção mais eficaz, sobretudo a pílula (aprovada nos Estados Unidos em 1960), deu às mulheres maior controle sobre a fertilidade, transformou as práticas sexuais e ajudou a reduzir as taxas de natalidade em muitas regiões. Alguns Estados agiram diretamente: a política do filho único na China vigorou de cerca de 1980 a 2015.</p>
      <p>A figura: a expectativa de vida mundial (${red('red')}) e a parcela de crianças que morrem antes dos cinco anos (${blue('blue')}) se desenham sozinhas a partir de 1900; as epidemias pendem abaixo da curva, as curas ficam acima dela.</p>`,
    cam: { target: [ST.health, 5.1, 0], az: 0, el: 6, dist: 40 }, lit: 'life', look: {}, scene: 'health',
    fig: "Vidas mais longas",
  },
  {
    kicker: '9.3', title: "Avanços tecnológicos: debates sobre o meio ambiente depois de 1900", sub: "um planeta transformado pelas pessoas",
    body: `
      <p class="lede">À medida que a população mundial crescia mais rápido do que nunca, os seres humanos mudaram de forma fundamental sua relação com o meio ambiente: usaram mais terra, água e energia, disputaram recursos finitos e alteraram o próprio ar.</p>
      <table class="data">
        <tr><th>a população mundial chegou a</th>${M.BILLIONS.slice(1).map(([b]) => `<th>${b} bi</th>`).join('')}</tr>
        <tr><td>em</td>${M.BILLIONS.slice(1).map(([, y]) => `<td>${y}</td>`).join('')}</tr>
      </table>
      <p>(ONU. O primeiro bilhão levou toda a história humana, até cerca de ${M.BILLIONS[0][1]}; cada bilhão desde 1960 levou de 11 a 14 anos.)</p>
      <p><b>Recursos.</b> As pessoas exploraram e disputaram os recursos da Terra com mais intensidade do que nunca. O petróleo, acima de tudo: os membros árabes da OPEP cortaram o fornecimento em 1973, quadruplicando os preços. A água também: planejadores soviéticos desviaram os rios que alimentavam o <b>Mar de Aral</b> para irrigar o algodão a partir da década de 1960, e na década de 2000 ele havia perdido a maior parte de sua área. As florestas foram derrubadas para lavouras, pastagens e madeira (a Amazônia, o Sudeste Asiático); o excesso de pastoreio e a seca espalharam a <b>desertificação</b> ao longo do Sahel; e as taxas de <b>extinção</b> aumentaram.</p>
      <p>A <b>poluição</b> ameaçou a água e o ar. <i>Primavera Silenciosa</i>, de Rachel Carson (${ev("Primavera Silenciosa")}), alertou sobre o que pesticidas como o DDT faziam com as aves e com as pessoas. Os desastres industriais atingiram mais duramente os pobres: um vazamento de gás na fábrica da Union Carbide em Bhopal, na Índia, matou milhares em 1984; o reator de Chernobyl explodiu em ${ev("Chernobyl")}.</p>
      <p>O <b>aquecimento global</b> foi uma grande consequência da liberação de gases de efeito estufa. A queima de carvão, petróleo e gás lançou ${val(M.CO2, 1900)} bilhões de toneladas de dióxido de carbono no ar em 1900 e ${val(M.CO2, 2024)} bilhões em 2024 (Global Carbon Budget). O CO₂ na atmosfera subiu de cerca de ${M.PREIND} partes por milhão antes da indústria para ${val(M.PPM, 2024)} em 2024, e ${M.WARM.y} foi cerca de ${M.WARM.c} °C mais quente que o fim do século XIX (OMM), o ano mais quente já registrado.</p>
      <table class="data">
        <tr><th></th>${[1900, 1950, 1980, 2000, 2024].map(y => `<th>${y}</th>`).join('')}</tr>
        <tr><td>CO₂ emitido (bilhões de toneladas)</td>${[1900, 1950, 1980, 2000, 2024].map(y => `<td>${at(M.CO2, y).toFixed(1)}</td>`).join('')}</tr>
        <tr><td>CO₂ no ar (ppm)</td>${[1900, 1950, 1980, 2000, 2024].map(y => `<td>${Math.round(at(M.PPM, y))}</td>`).join('')}</tr>
      </table>
      <p><b>Os debates.</b> O primeiro <b>Dia da Terra</b> (${ev("Dia da Terra")}) e novas leis ambientais vieram na esteira de Carson. Os países cooperaram onde o problema era claro e a cura, barata: o <b>Protocolo de Montreal</b> (${ev("Protocolo de Montreal")}) eliminou gradualmente as substâncias químicas que destruíam a camada de ozônio, e funcionou. No clima, o debate foi mais difícil: quem deveria cortar primeiro, os países ricos, que haviam emitido a maior parte do carbono já presente no ar, ou os de rápido crescimento (a China se tornou o maior emissor na década de 2000)? A Cúpula da Terra no Rio (${ev("Rio")}), o <b>Protocolo de Quioto</b> (${ev("Quioto")}), que obrigava apenas os países ricos, e o <b>Acordo de Paris</b> (${ev("Acordo de Paris")}), pelo qual cada país define sua própria meta para manter o aquecimento “bem abaixo” de 2 °C, são os passos dados.</p>
      <p>A figura: o dióxido de carbono emitido a cada ano (${red('red')}) e presente no ar (${blue('blue')}), 1900–2024; a fumaça da fábrica engrossa à medida que as emissões crescem.</p>`,
    cam: { target: [ST.env, 5.2, 0], az: 0, el: 8, dist: 42 }, lit: 'emissions', look: {}, scene: 'env',
    fig: "Dióxido de carbono",
  },
  {
    kicker: '9.4', title: "A economia na era global", sub: "livres mercados e produção global",
    body: `
      <p class="lede">Os Estados responderam aos desafios econômicos do século XX de formas diferentes. Numa tendência acelerada pelo fim da Guerra Fria, muitos governos do fim do século XX estimularam políticas de <b>livre mercado</b> e a <b>liberalização econômica</b>.</p>
      <p><b>Antes.</b> A primeira era da globalização atingiu o auge antes da Primeira Guerra Mundial: o comércio equivalia a cerca de ${val(M.TRADE, 1913)}% da produção mundial em 1913. A guerra, a Depressão e as tarifas protecionistas o reduziram a cerca de ${val(M.TRADE, 1938)}% em 1938. Depois de 1945, os governos passaram a gerir mais suas economias: o New Deal e os gastos keynesianos no Ocidente, os Estados de bem-estar social na Europa, as economias planificadas no mundo comunista e a indústria conduzida pelo Estado em muitos países recém-independentes.</p>
      <p><b>A virada para o mercado.</b> Nos anos 1970, os choques do petróleo e a “estagflação” (inflação com desemprego) desacreditaram o consenso do pós-guerra. Os governos cortaram impostos, desregulamentaram, venderam empresas estatais (<b>privatização</b>) e reduziram as barreiras comerciais:</p>
      <table class="data">
        <tr><th>onde</th><th>a partir de</th><th>quem</th></tr>
        ${M.LIBERAL.map(r => `<tr><td>${r.country === 'USA' ? "Estados Unidos" : r.country === 'United Kingdom' ? "Grã-Bretanha" : r.country}</td><td>${r.y}</td><td>${r.who}</td></tr>`).join('')}
      </table>
      <p>O regime militar de <b>Augusto Pinochet</b> no Chile, depois do golpe de 1973, aplicou as ideias de economistas formados na Universidade de Chicago. <b>Margaret Thatcher</b> privatizou a British Telecom, a British Gas e muito mais e quebrou o poder dos sindicatos; <b>Ronald Reagan</b> cortou impostos e regulamentações. <b>Deng Xiaoping</b> manteve o governo do Partido Comunista, mas abriu a China ao mercado e ao investimento estrangeiro, com Zonas Econômicas Especiais como Shenzhen a partir de 1980. Depois do colapso da União Soviética em 1991, a Rússia e a Europa oriental adotaram o mercado depressa, com resultados dolorosos.</p>
      <p><b>Uma nova divisão do trabalho.</b> As revoluções na tecnologia da informação e das comunicações criaram <b>economias do conhecimento</b> em algumas regiões (finanças, software e pesquisa nos Estados Unidos, na Europa ocidental e no Japão; serviços de software em Bangalore). Enquanto isso, a <b>manufatura</b> se mudou para a <b>Ásia e a América Latina</b>, onde a mão de obra era mais barata: primeiro os “Tigres Asiáticos” (Coreia do Sul, Taiwan, Hong Kong e Singapura), depois a China, que entrou na OMC em ${ev("China na OMC")} e se tornou a oficina do mundo; as <b>maquiladoras</b> da fronteira do México (a partir de 1965) montavam produtos para o mercado dos EUA. As <b>corporações multinacionais</b> organizaram a produção além das fronteiras. O comércio subiu a cerca de ${val(M.TRADE, 2008)}% da produção mundial em 2008, antes de a <b>crise financeira global</b> reduzi-lo; em ${M.NOW}, era cerca de ${val(M.TRADE, 2024)}% (Banco Mundial).</p>
      <p>A integração espalhou também as crises: a crise financeira asiática de 1997 e a quebra de ${ev("a crise de 2008")} viajaram de mercado em mercado em poucas semanas.</p>
      <p>A figura: ${red('red')} os governos que se voltaram para o mercado, cada um em seu ano, e o gráfico do comércio como parcela da produção mundial, 1870–2024; ${blue('blue')} as fábricas exportadoras da Ásia à medida que decolavam.</p>`,
    cam: { target: [ST.econ + 0.5, 1.5, -2.4], az: 0, el: 54, dist: 100 }, lit: 'trade', look: {}, scene: 'econ',
    fig: "A economia global",
  },
  {
    kicker: '9.5', title: "Pedidos de reforma e respostas depois de 1900", sub: "direitos para todos",
    body: `
      <p class="lede">Argumentos baseados em direitos desafiaram antigas suposições sobre <b>raça, classe, gênero e religião</b>. Em boa parte do mundo, a educação e os papéis políticos e profissionais tornaram-se mais abertos a pessoas de todas as raças, classes, gêneros e credos, embora muitas vezes só depois de longas lutas, e alguns Estados responderam com repressão.</p>
      <p><b>Direitos humanos.</b> Em ${M.RIGHTS.udhr}, as Nações Unidas adotaram a <b>Declaração Universal dos Direitos Humanos</b>, redigida por uma comissão presidida por Eleanor Roosevelt: os direitos pertenciam a “todos os membros da família humana”, sem distinção de raça, sexo, religião ou origem. Ela não obrigava ninguém juridicamente, mas movimentos de toda parte apelaram a ela.</p>
      <p><b>Raça.</b> Os escritores da Negritude dos anos 1930 (Aimé Césaire, Léopold Senghor) afirmaram o valor da cultura africana contra o racismo colonial. Nos Estados Unidos, o <b>movimento pelos direitos civis</b> conquistou a Lei dos Direitos Civis (1964) e a Lei do Direito ao Voto (${M.RIGHTS.vra}). Na África do Sul, o <b>apartheid</b>, a segregação legal desde 1948, caiu diante da resistência interna e das sanções externas; Nelson Mandela, libertado em 1990, tornou-se presidente depois da primeira eleição multirracial, em ${M.RIGHTS.apartheid}.</p>
      <p><b>Gênero.</b> As mulheres conquistaram o voto país por país (a figura mostra quando todo adulto, homem e mulher, podia votar) e entraram em escolas, universidades e no trabalho remunerado em número crescente. <i>O Segundo Sexo</i>, de Simone de Beauvoir (${M.RIGHTS.beauvoir}), e <i>A Mística Feminina</i>, de Betty Friedan (${M.RIGHTS.friedan}), moldaram um movimento feminista que se globalizou: a convenção da ONU contra a discriminação das mulheres (CEDAW, ${M.RIGHTS.cedaw}) e a conferência de Pequim (${M.RIGHTS.beijing}), onde “os direitos das mulheres são direitos humanos” virou slogan. A parcela de adultos que sabem ler subiu de cerca de ${val(M.LITERACY, 1900)}% em 1900 para ${val(M.LITERACY, 2023)}% em 2023 (UNESCO), com a diferença entre homens e mulheres diminuindo.</p>
      <p><b>Classe e religião.</b> Movimentos de trabalhadores e camponeses exigiram terra e salários justos. Na América Latina, a <b>teologia da libertação</b> (Gustavo Gutiérrez, <i>Teologia da Libertação</i>, ${M.RIGHTS.gutierrez}) pediu que a Igreja Católica ficasse do lado dos pobres; o arcebispo Óscar Romero, de El Salvador, foi assassinado por isso em 1980. O Concílio Vaticano II (1962–1965) abriu a Igreja ao mundo moderno.</p>
      <p><b>Respostas.</b> Alguns Estados ampliaram os direitos; outros esmagaram a demanda por eles, como fez o exército da China na Praça da Paz Celestial, em junho de 1989.</p>
      <table class="data">
        <tr><th>sufrágio universal para homens e mulheres desde</th><th></th></tr>
        ${[['New Zealand', 'New Zealand'], ["Finlândia", "Finlândia"], ['Russia', 'Russia'], ['United Kingdom', "Grã-Bretanha"], ["França", "França"], ["Índia", "Índia"], ['Japan', 'Japan'], ['USA', "Estados Unidos"], ["Suíça", "Suíça"], ["Brasil", "Brasil"], ['South Africa', 'South Africa']].map(([k, nm]) => `<tr><td>${nm}</td><td>${M.SUFFRAGE[k]}</td></tr>`).join('')}
      </table>
      <p>(Índice Léxico de Democracia Eleitoral: o ano em que todo homem e mulher adultos podiam votar. É rigoroso: os Estados Unidos contam a partir da Lei do Direito ao Voto, o Brasil a partir do fim do seu teste de alfabetização. Em 2024, a Arábia Saudita, o Catar e os Emirados Árabes Unidos não tinham voto universal.)</p>
      <p>A figura: cada país gira ${red('red')} no ano em que teve sufrágio universal; a contagem vai de 1 dos ${nUN} países e territórios no mapa em 1893 até ${M.sufCount(M.NOW)} em ${M.NOW}. O marcador ${blue('blue')} é Paris, onde a Declaração Universal foi adotada.</p>`,
    cam: MAP(ST.rights), lit: 'suffrage', look: {}, scene: 'rights',
    fig: "O voto para todos",
  },
  {
    kicker: '9.6', title: "A cultura globalizada depois de 1900", sub: "um mundo de canções, telas e esporte",
    body: `
      <p class="lede">Mudanças políticas, econômicas, sociais e tecnológicas produziram novas formas de <b>cultura popular e de consumo</b> com alcance cada vez mais global. A influência corria em muitas direções, não apenas a partir do Ocidente.</p>
      <p><b>Telas.</b> <b>Hollywood</b> encheu os cinemas do mundo a partir da década de 1920. A indústria cinematográfica da Índia, centrada em Mumbai (<b>Bollywood</b>), faz mais longas-metragens do que qualquer outro país e tem público na Ásia, na África e no Oriente Médio; a <b>Nollywood</b> da Nigéria cresceu a partir da década de 1990; as <b>telenovelas</b> brasileiras e mexicanas e os <b>animes</b> japoneses foram exibidos no mundo inteiro.</p>
      <p><b>Música.</b> O jazz e o rock se espalharam a partir dos Estados Unidos; o <b>reggae</b>, da Jamaica, deu a volta ao mundo com Bob Marley na década de 1970; o pop coreano (<b>K-pop</b>), apoiado pelo Estado sul-coreano, fez de “Gangnam Style” o primeiro vídeo do YouTube a ser visto um bilhão de vezes (${M.GANGNAM}). A internet e as redes sociais, usadas por ${val(M.INTERNET, 2024)}% da população mundial em 2024, permitem que a cultura de qualquer pessoa alcance todo mundo.</p>
      <p><b>Esporte.</b> Os Jogos Olímpicos modernos começaram em Atenas, em 1896; a <b>Copa do Mundo</b> da FIFA começou no Uruguai, em 1930, e tornou-se o evento mais assistido da Terra. Seus países-sede mostram como o futebol se globalizou: a Ásia primeiro, em ${M.CUPS.find(r => r[1].includes('Japan'))[0]}, a África em ${M.CUPS.find(r => r[1].includes('South Africa'))[0]}, o mundo árabe em ${M.CUPS.find(r => r[1].includes('Qatar'))[0]}. A Premier League Indiana de críquete (2008) atraiu jogadores e dinheiro do mundo todo.</p>
      <table class="data">
        <tr><th>Copa do Mundo</th><th>sede</th></tr>
        ${M.CUPS.filter(([y]) => [1930, 1950, 1970, 1994, 2002, 2010, 2022].includes(y)).map(([y, cs]) => `<tr><td>${y}</td><td>${cupList(cs)}</td></tr>`).join('')}
      </table>
      <p><b>Cultura de consumo.</b> Marcas globais (Coca-Cola, McDonald’s, Sony) venderam os mesmos produtos em toda parte, e o inglês tornou-se a língua comum dos negócios, da ciência e da internet. Os críticos falavam em “americanização”; mas as culturas locais adaptaram o que chegava e enviaram a sua própria, e as religiões também se espalharam: o cristianismo pentecostal cresceu rapidamente na África, na América Latina e na Ásia.</p>
      <p>A figura: cada sede da Copa do Mundo gira ${red('red')} no seu ano, e a mais recente fica mais alta; ${blue('blue')} anéis se espalham a partir dos lugares de onde veio a cultura popular.</p>`,
    cam: MAP(ST.culture), lit: 'cups', look: {}, scene: 'culture',
    fig: "A cultura se globaliza",
  },
  {
    kicker: '9.7', title: "A resistência à globalização depois de 1900", sub: "quem paga os custos?",
    body: `
      <p class="lede">Movimentos de todo o mundo protestaram porque as <b>consequências ambientais e econômicas</b> da integração global recaíam de forma desigual: sobre os pobres, sobre os trabalhadores, sobre as florestas e sobre povos com pouca voz nas decisões.</p>
      <p><b>Movimentos ambientais.</b> O primeiro <b>Dia da Terra</b> (${ev("Dia da Terra")}) reuniu milhões de pessoas nos Estados Unidos. O <b>Greenpeace</b> nasceu em ${ev("Greenpeace")}, quando ativistas navegaram de Vancouver para protestar contra os testes nucleares dos EUA no Alasca, e tornou-se uma organização global. Nos contrafortes do Himalaia, na Índia, aldeões do movimento <b>Chipko</b> (${ev("Chipko")}), muitos deles mulheres, abraçavam árvores para impedir a exploração madeireira comercial. No Quênia, o <b>Movimento Cinturão Verde</b> (${ev("Cinturão Verde")}), de <b>Wangari Maathai</b>, organizou mulheres para plantar dezenas de milhões de árvores contra o desmatamento e a pobreza; em 2004 ela se tornou a primeira mulher africana a ganhar o Prêmio Nobel da Paz.</p>
      <p><b>Protesto econômico.</b> Em 1º de janeiro de ${ev("NAFTA, zapatistas")}, dia em que o Acordo de Livre Comércio da América do Norte entrou em vigor, os <b>zapatistas</b>, um movimento indígena de Chiapas, no México, se levantaram contra ele e contra o fim das terras comunais. Em <b>Seattle</b>, em ${ev("Seattle")}, dezenas de milhares de sindicalistas, ambientalistas e estudantes impediram que a reunião da Organização Mundial do Comércio começasse na hora. O Fórum Social Mundial (Porto Alegre, 2001) respondeu ao fórum dos empresários em Davos com “outro mundo é possível”. Depois da crise de 2008, o <b>Occupy Wall Street</b> (${ev("Occupy")}) protestou contra a desigualdade sob o lema “Nós somos os 99%”, e a austeridade na Grécia e na Espanha provocou protestos de massa.</p>
      <p><b>Reação política.</b> Parte da resistência assumiu forma nacionalista: oposição à imigração e às instituições supranacionais, como quando a Grã-Bretanha votou pela saída da União Europeia em ${ev("Voto do Brexit")}.</p>
      <table class="data">
        <tr><th>movimento</th><th>ano</th><th>contra</th></tr>
        ${M.PROTESTS.map(p => `<tr><td>${p.name}</td><td>${p.y}</td><td>${p.what}</td></tr>`).join('')}
      </table>
      <p>A figura: ${red('red')} marcadores se erguem onde os movimentos começaram; ${blue('blue')} os países do NAFTA a partir de 1994 e a OMC, em Genebra, a partir de 1995; ao lado do mapa, manifestantes cercam o centro de convenções de Seattle.</p>`,
    cam: { target: [ST.resist - 2.2, 0, 0.6], az: 0, el: 62, dist: 104 }, lit: 'protests', look: {}, scene: 'resist',
    fig: "Resistência",
  },
  {
    kicker: '9.8', title: "Instituições que se desenvolvem em um mundo globalizado", sub: "a ONU, os blocos comerciais e as ONGs",
    body: `
      <p class="lede">Novas organizações internacionais surgiram com o objetivo declarado de manter a paz e facilitar a cooperação. Instituições econômicas, corporações multinacionais e acordos comerciais regionais difundiram os princípios da economia de livre mercado. Organizações humanitárias responderam a crises em todo o mundo.</p>
      <p><b>A Organização das Nações Unidas</b> foi fundada em ${ev("Nações Unidas")}, depois do fracasso da Liga das Nações, por ${val(M.UNGROW, 1945)} Estados. Todos os membros têm assento na <b>Assembleia Geral</b>; o <b>Conselho de Segurança</b> pode autorizar o uso da força, e seus cinco membros permanentes (Estados Unidos, União Soviética, hoje Rússia, Grã-Bretanha, França e China) têm direito de veto, o que muitas vezes o paralisou durante a Guerra Fria. As forças de paz da ONU foram enviadas a partir de 1956 (Suez). Agências especializadas atuam na saúde (a OMS, ${ev("direitos humanos")}), na infância (UNICEF, 1946), na educação e na cultura (UNESCO). Com a independência das colônias, o número de membros subiu para ${val(M.UNGROW, 1960)} em 1960 e para ${val(M.UNGROW, 2011)} em 2011.</p>
      <table class="data">
        <tr><th>ano</th>${[1945, 1960, 1975, 1992, 2011].map(y => `<th>${y}</th>`).join('')}</tr>
        <tr><td>membros da ONU</td>${[1945, 1960, 1975, 1992, 2011].map(y => `<td>${val(M.UNGROW, y)}</td>`).join('')}</tr>
      </table>
      <p><b>Instituições econômicas.</b> A conferência de Bretton Woods (${ev("Bretton Woods")}) criou o <b>Fundo Monetário Internacional</b> e o <b>Banco Mundial</b>; o <b>GATT</b> (${ev('GATT')}) reduziu tarifas rodada após rodada e tornou-se a <b>Organização Mundial do Comércio</b> em ${ev('WTO')}. Seus empréstimos muitas vezes vinham com condições de cortar gastos, privatizar e abrir mercados, o que os críticos responsabilizaram por dificuldades.</p>
      <p><b>Blocos regionais.</b> A Comunidade Econômica Europeia (${ev("Tratado de Roma")}) tornou-se a <b>União Europeia</b> (${ev("União Europeia")}), com o euro a partir de 1999; a <b>ASEAN</b> (${ev('ASEAN')}) reuniu o Sudeste Asiático; a Organização da Unidade Africana (1963) tornou-se a União Africana (2002); o Mercosul (1991) uniu economias sul-americanas; e o <b>NAFTA</b> (${ev("NAFTA, zapatistas")}) ligou os Estados Unidos, o Canadá e o México (substituído pelo USMCA em 2020).</p>
      <p><b>As corporações multinacionais</b>, como ${M.MNC.map(m => `${m.name} (${m.home})`).join(', ')}, passaram a rivalizar com os Estados em riqueza, produzindo e vendendo em dezenas de países.</p>
      <p><b>As organizações humanitárias</b>, governamentais ou não (ONGs): a Cruz Vermelha (1863), o UNICEF, a Anistia Internacional (1961), os Médicos Sem Fronteiras (1971) e a OMS, que liderou a campanha que erradicou a varíola.</p>
      <p>A figura: cada Estado gira ${red('red')} no ano em que entrou na ONU (os Estados de hoje, segundo as datas da ONU), e a contagem se acumula no papel quadriculado ao fundo.</p>`,
    cam: { target: [ST.inst + 0.5, 1.5, -2.4], az: 0, el: 54, dist: 100 }, lit: 'unmap', look: {}, scene: 'inst',
    fig: "A ONU cresce",
  },
  {
    kicker: '9.9', title: "Continuidade e mudança em um mundo globalizado", sub: "quanto mudaram a ciência e a tecnologia?",
    body: `
      <p class="lede">Explicar continuidade e mudança é dizer o que mudou, o que permaneceu igual e por quê. De 1900 até hoje, a pergunta é até que ponto a ciência, a tecnologia e a economia global transformaram a vida das pessoas, e com que igualdade.</p>
      <table class="data">
        <tr><th></th><th>mudança</th><th>continuidade</th></tr>
        <tr><td>distância</td><td>rádio, aviação, contêineres, internet: mercadorias e ideias atravessam o mundo em horas</td><td>acesso desigual: ${(100 - val(M.INTERNET, 2024)).toFixed(0)}% das pessoas sem internet em 2024</td></tr>
        <tr><td>saúde</td><td>expectativa de vida de ${val(M.LIFE, 1900).toFixed(0)} → ${val(M.LIFE, 2023).toFixed(0)} anos; varíola erradicada</td><td>malária, tuberculose e cólera ainda matam os pobres; novas epidemias se espalham por novas rotas</td></tr>
        <tr><td>meio ambiente</td><td>CO₂ no ar de ${Math.round(val(M.PPM, 1900))} → ${Math.round(val(M.PPM, 2024))} ppm; aquecimento global</td><td>as economias ainda funcionam em sua maior parte com combustíveis fósseis</td></tr>
        <tr><td>economia</td><td>comércio de ${val(M.TRADE, 1945)}% → ${val(M.TRADE, 2024)}% da produção desde 1945; indústria transferida para a Ásia; economias do conhecimento</td><td>desigualdade entre os países e dentro deles; booms e crises</td></tr>
        <tr><td>sociedade</td><td>sufrágio universal, direitos civis, mulheres na educação e no trabalho</td><td>a discriminação por raça, gênero, classe e religião persiste</td></tr>
        <tr><td>governança</td><td>a ONU, a OMC, a UE, as ONGs</td><td>os Estados soberanos ainda decidem; vetos e nacionalismo limitam a cooperação</td></tr>
      </table>
      <p><b>Mudança.</b> Nenhum século anterior mudou tanto a vida cotidiana de tantas pessoas. A população quintuplicou, a maioria das pessoas foi viver nas cidades, e mercadorias, dinheiro, gente, imagens e doenças circularam mais depressa do que nunca. A tecnologia foi o motor: eletricidade, petróleo, antibióticos, vacinas, culturas de alta produtividade, contêineres, computadores.</p>
      <p><b>Continuidade.</b> Os ganhos foram desiguais: os mais pobres ainda careciam de água limpa e de remédios básicos, e os custos, poluição, desmatamento e mudança climática, atingiram mais duramente quem menos tinha ganhado. A própria globalização não era nova (as Rotas da Seda, o oceano Índico, a Troca Colombiana), e já havia recuado uma vez: o comércio como parcela da produção caiu entre 1913 e 1945. Cada nova conexão encontrou resistência, como antes.</p>
      <p><b>Causas.</b> Por que tanta mudança agora? Energia barata, ciência organizada em universidades e empresas, Estados que investiram em pesquisa durante as guerras mundiais e a Guerra Fria, e mercados que recompensaram a inovação.</p>
      <p>A figura é o período numa só faixa: cada acontecimento aparece quando o ano chega a ele. Acima da faixa, ${red('red')}, a tecnologia e a economia, e em preto os movimentos que resistiram; abaixo, ${blue('blue')} as instituições e os direitos e em cinza a doença e o meio ambiente. As barras são as guerras mundiais, a Grande Depressão, a Guerra Fria e o auge da descolonização.</p>`,
    cam: { target: [ST.time - 0.5, 0.6, 0], az: 0, el: 12, dist: 80 }, lit: 'timeline', look: {}, scene: 'time',
    fig: "O período em uma faixa",
  },
];

const linkNow = s => { const y = M.coverYear(s.c); let k = null; for (const l of M.LINKS) if (l.y <= y) k = l; return [y, k]; };
const crossFacts = r => () => [['year', `${r.y}`], ['crossing', `cerca de ${r.h} horas`], ["viagens enquanto o transatlântico faz uma", `${r.n}`]];

export const PLATES = {
  links: { text: "Os elos que encolheram o mundo, cada um desenhado a partir do ano em que foi aberto: rádio, o primeiro voo sem escalas, o cabo telefônico, os jatos, os navios porta-contêineres, a rota de contêineres entre a Ásia e a Europa e a Web.", facts: s => { const [y, k] = linkNow(s); return [['year', `${Math.floor(y)}`], ['latest', k ? `${k.name}, ${k.y}` : '—'], ['route', k ? k.who : '—']]; } },
  people: { text: "A população mundial, um disco por bilhão (ONU; Our World in Data). O segundo bilhão chegou em 1927, o oitavo em 2022.", facts: s => { const y = M.coverYear(s.c); return [['year', `${Math.floor(y)}`], ['people', `${M.at(M.POP, y).toFixed(2)} billion`]]; } },
  shores: { text: "O Atlântico Norte, a travessia oceânica mais movimentada do século: de Nova York à Europa, cerca de 5,600 km.", facts: () => [] },
  ...Object.fromEntries(M.CROSS.map(r => [r.key, { text: `${r.who} (${r.y}), o ${r.name}: a forma regular mais rápida de atravessar em sua época, cerca de ${r.h} horas.`, facts: crossFacts(r) }])),
  signal: { text: "Um sinal de rádio: o de Marconi, da Cornualha à Terra Nova, em 1901. O rádio, os cabos telefônicos, os satélites e a internet levaram mensagens através do oceano quase instantaneamente.", facts: () => [['first', `${ev("Marconi")}`], ["cabo telefônico", `${M.LINKS.find(l => l.key === 'cable').y}`], ["a Web", `${ev("a Web")}`]] },
  yield: { text: "Rendimento mundial de cereais, toneladas por hectare (FAO): sementes de alta produtividade, fertilizantes, pesticidas e irrigação, a Revolução Verde, mais do que o triplicaram.", facts: s => { const y = M.yieldYear(s.c); return [['year', `${Math.floor(y)}`], ['yield', `${M.at(M.YIELD, y).toFixed(2)} t/ha`], ['1961', `${M.val(M.YIELD, 1961)} t/ha`]]; } },
  life: { text: "Expectativa de vida mundial ao nascer (Our World in Data: Riley antes de 1950, a ONU depois). A queda em 1960 é a fome do Grande Salto Adiante da China; em 2021, a COVID-19.", facts: s => { const y = M.healthYear(s.c); return [['year', `${Math.floor(y)}`], ["expectativa de vida", `${M.at(M.LIFE, y).toFixed(1)} years`]]; } },
  child: { text: "A parcela de crianças que morrem antes de completar cinco anos, no mundo (Gapminder; UN IGME). O pico em 1918 é a pandemia de gripe.", facts: s => { const y = M.healthYear(s.c); return [['year', `${Math.floor(y)}`], ["mortes antes dos cinco anos", `${M.at(M.CHILD, y).toFixed(1)}%`]]; } },
  threats: { text: "Epidemias: a gripe em 1918, o HIV/aids a partir de 1981, o ebola na África Ocidental a partir de 2014, a COVID-19 a partir de 2020.", facts: () => M.HEALTH.filter(h => h.pal === 'red').map(h => [`${h.name}`, h.what]) },
  cures: { text: "Curas: a penicilina, a vacina contra a poliomielite e a campanha que erradicou a varíola.", facts: () => M.HEALTH.filter(h => h.pal === 'blue').map(h => [`${h.name}, ${h.y}`, h.what]) },
  emissions: { text: "Dióxido de carbono de combustíveis fósseis e da indústria, bilhões de toneladas por ano (Global Carbon Budget, via Our World in Data). A queda em 2020 é a pandemia.", facts: s => { const y = M.envYear(s.c); return [['year', `${Math.floor(y)}`], ['emitted', `${M.at(M.CO2, y).toFixed(1)} bilhões de t`]]; } },
  ppm: { text: `Dióxido de carbono na atmosfera, partes por milhão: testemunhos de gelo e, depois, medição direta. Cerca de ${M.PREIND} antes da indústria (a linha escura).`, facts: s => { const y = M.envYear(s.c); return [['year', `${Math.floor(y)}`], ["no ar", `${Math.round(M.at(M.PPM, y))} ppm`], ["aquecimento em 2024", `cerca de ${M.WARM.c} °C`]]; } },
  factory: { text: "A indústria queimando carvão, petróleo e gás: sua fumaça engrossa em proporção às emissões do ano.", facts: s => [["parcela da taxa de 2024", `${Math.round(100 * M.at(M.CO2, M.envYear(s.c)) / M.val(M.CO2, 2024))}%`]] },
  trade: { text: "Comércio mundial, exportações mais importações como parcela da produção mundial (Klasing e Milionis até 1945; Penn World Table; Banco Mundial a partir de 1970). Um primeiro pico em 1913, um colapso até 1945 e depois uma longa alta até 2008.", facts: s => { const y = M.econYear(s.c); return [['year', `${Math.floor(y)}`], ['trade', `${M.at(M.TRADE, y).toFixed(0)}% da produção`], ['1913 · 1945 · 2008', `${M.val(M.TRADE, 1913)} · ${M.val(M.TRADE, 1945)} · ${M.val(M.TRADE, 2008)}%`]]; } },
  liberal: { text: "Governos que se voltaram para o mercado: cortes de impostos, desregulamentação, privatização, abertura ao comércio e aos investimentos.", facts: () => M.LIBERAL.map(r => [`${r.country === 'USA' ? "Estados Unidos" : r.country} ${r.y}`, r.who]) },
  makers: { text: "As fábricas exportadoras da Ásia: Coreia do Sul e Taiwan a partir da década de 1960, depois o Sudeste Asiático, os fabricantes de roupas de Bangladesh e, após 1978, a China (as datas são décadas aproximadas).", facts: () => [['first', "Coreia do Sul, Taiwan, Hong Kong, Singapura"], ['then', "Malásia, Tailândia, Indonésia, Bangladesh, Vietnã, China"]] },
  suffrage: { text: "Países com sufrágio universal para homens e mulheres, cada um a partir do seu primeiro ano (Lexical Index of Electoral Democracy, via Our World in Data). Um país que depois o perdeu mantém a primeira data.", facts: s => { const y = M.sufYear(s.c); return [['year', `${Math.floor(y)}`], ['countries', `${M.sufCount(y)} of ${nUN}`], ['first', `Nova Zelândia ${M.SUFFRAGE['New Zealand']}`]]; } },
  never: { text: "Estados sem direito universal de voto em 2024: Arábia Saudita, Catar e Emirados Árabes Unidos (alguns realizam eleições locais ou consultivas limitadas).", facts: () => M.NEVER.map(c => [c, "sem voto universal"]) },
  udhr: { text: "A Declaração Universal dos Direitos Humanos, adotada pela Assembleia Geral da ONU no Palais de Chaillot, em Paris, em 10 de dezembro de 1948.", facts: () => [['adopted', "10 de dezembro de 1948"], ['votes', "48 a favor, nenhum contra, 8 abstenções"]] },
  cups: { text: "As sedes da Copa do Mundo da FIFA, 1930–2022: a mais recente erguida. Europa e Américas sediaram todas até a Ásia em 2002.", facts: s => { const k = M.cupNow(M.cupYear(s.c)); return [['latest', k ? `${k[0]}: ${M.CUP_HOST[k[0]] || cupList(k[1])}` : '—'], ['first', "Uruguai 1930"]]; } },
  sources: { text: "De onde a cultura popular se espalhou: Hollywood, a Bollywood de Mumbai, o reggae de Kingston, os animes do Japão, as telenovelas do Brasil, o K-pop de Seul. Cada anel é o seu alcance se expandindo.", facts: () => M.SOURCES.map(p => [`${p.name}, ${p.y}`, p.what]) },
  protests: { text: "Movimentos contra os custos da integração global, ambientais e econômicos, cada marcador se erguendo no seu ano.", facts: s => { const y = M.resYear(s.c); return M.PROTESTS.filter(p => p.y <= y).map(p => [`${p.name} ${p.y}`, p.what]); } },
  nafta: { text: "O que foi alvo de protesto: o Acordo de Livre Comércio da América do Norte (1994) e a Organização Mundial do Comércio (1995), em Genebra.", facts: () => [['NAFTA', `${ev("NAFTA, zapatistas")}–2020`], ['WTO', `${ev('WTO')}`]] },
  seattle: { text: `Seattle, 30 de novembro de ${M.SEATTLE.y}: manifestantes (estimativas em torno de ${n(M.SEATTLE.crowd)}) impediram os delegados de chegar à reunião da OMC; a polícia usou gás lacrimogêneo.`, facts: () => [['crowd', `about ${n(M.SEATTLE.crowd)}`], ['against', "a OMC"]] },
  unmap: { text: "Os Estados de hoje, cada um a partir do ano que a ONU registra para sua adesão. A maior parte da África entrou por volta de 1960, as antigas repúblicas soviéticas em 1991–1992.", facts: s => { const y = M.unYear(s.c); return [['year', `${Math.floor(y)}`], ['members', `${M.unAt(y) || '—'}`]]; } },
  members: { text: "Membros da ONU por ano (contagem da própria ONU): 51 fundadores em 1945, 99 em 1960, 193 desde a entrada do Sudão do Sul em 2011.", facts: s => { const y = M.unYear(s.c); return [['year', `${Math.floor(y)}`], ['members', `${M.unAt(y) || '—'}`]]; } },
  timeline: { text: "O período numa só faixa, 1895–2030. Acima: em vermelho, a tecnologia e a economia; em preto, a resistência. Abaixo: em azul, as instituições e os direitos; em cinza, a doença e o meio ambiente.", facts: s => { const y = M.timeYear(s.c), e = M.eventAt(y); return [['year', `${Math.floor(y)}`], ['last', e ? `${e.y}: ${e.text}` : '—']]; } },
};
