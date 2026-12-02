// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const ev = s => M.EVENTS.find(e => e.short === s).y;
const nat = k => M.NATIONS.find(r => r.key === k);
const n = x => x.toLocaleString('en-US');
const S = M.SHARE, Y = M.SHARE_YEARS, F = M.FINANCE, L = M.LABOR, T = M.TEXTILE, R = M.FIRSTS;
const sh = (k, y) => `${M.shareCol(k, y)}%`;
const red = t => `<span style="color:var(--red)">${t}</span>`, blue = t => `<span style="color:var(--blue)">${t}</span>`;

export const PAGES = [
  {
    kicker: "Unidade 5", title: "Revoluções", sub: "c. 1750–1900",
    body: `
      <p class="lede">Entre ${M.PERIOD.from} e ${M.PERIOD.to}, dois tipos de revolução refizeram o mundo. As revoluções políticas, alimentadas pelo Iluminismo, derrubaram reis e impérios em todo o Atlântico e espalharam novas ideias de direitos, nação e governo pelo povo. A Revolução Industrial, que começou na Grã-Bretanha, usou o carvão e o vapor para produzir mercadorias em fábricas e deslocou riqueza e poder para os Estados que se industrializaram.</p>
      <p>A unidade tem três grandes ideias. Primeira, o <b>pensamento iluminista</b> questionou a autoridade dos monarcas e das igrejas e inspirou revoluções, o nacionalismo e movimentos por ampliar direitos. Segunda, a <b>industrialização</b>, tornada possível por novas máquinas e combustíveis fósseis, espalhou-se da Grã-Bretanha para a Europa ocidental, os Estados Unidos, a Rússia e o Japão, enquanto a parcela da Índia e da China na produção industrial mundial caiu. Terceira, o <b>capitalismo industrial transformou as sociedades</b>: novas classes, novas cidades, novas ideologias como o socialismo, e reformas e resistências em resposta.</p>
      <p>Em ${M.PERIOD.from}, quase toda a América era governada a partir da Europa. Em ${M.PERIOD.to}, quase toda ela era independente, e a Itália e a Alemanha, divididas por séculos, eram Estados únicos. Esses mesmos anos viram as primeiras ferrovias, navios a vapor e telégrafos unirem o mundo numa só economia, comandada por poucos países industriais.</p>
      <p>A figura mostra o mundo atlântico ao longo do período, ano a ano: ${red('red')} as novas nações, à medida que cada uma conquista a independência ou se unifica (e a França enquanto é uma revolução, ${M.FRANCE_REV[0]}–${M.FRANCE_REV[1]}), ${blue('blue')} as colônias ainda governadas a partir da Europa, cinza as metrópoles imperiais.</p>
      <table class="data">
        <tr><th>tópico</th><th></th></tr>
        <tr><td>5.1</td><td>O Iluminismo</td></tr>
        <tr><td>5.2</td><td>Nacionalismo e revoluções, 1750–1900</td></tr>
        <tr><td>5.3</td><td>Começa a Revolução Industrial</td></tr>
        <tr><td>5.4</td><td>A industrialização se espalha, 1750–1900</td></tr>
        <tr><td>5.5</td><td>A tecnologia da Era Industrial</td></tr>
        <tr><td>5.6</td><td>Industrialização: o papel do governo, 1750–1900</td></tr>
        <tr><td>5.7</td><td>Desenvolvimentos e inovações econômicas na Era Industrial</td></tr>
        <tr><td>5.8</td><td>Reações à economia industrial, 1750–1900</td></tr>
        <tr><td>5.9</td><td>A sociedade e a Era Industrial</td></tr>
        <tr><td>5.10</td><td>Continuidade e mudança na Era Industrial</td></tr>
      </table>
      <p>A Unidade 5 vale cerca de ${M.PERIOD.examShare} do exame AP.</p>`,
    cam: { target: [ST.atl - 0.5, 0, 0.8], az: 0, el: 66, dist: 76 }, lit: 'nations', look: { rev: 0 }, scene: 'atl',
    fig: "O mundo atlântico, 1750–1900",
  },
  {
    kicker: '5.1', title: "O Iluminismo", sub: "a razão aplicada às pessoas e ao poder",
    body: `
      <p class="lede">O Iluminismo foi um movimento intelectual dos anos 1600 e 1700 que aplicou à sociedade humana os métodos da Revolução Científica: observação, experimento e razão. Se a natureza seguia leis que a razão podia descobrir, talvez o governo, a religião e a economia também pudessem ser julgados pela razão, e não pela tradição ou pela revelação.</p>
      <p>Os pensadores iluministas <b>questionaram o lugar da religião na vida pública</b> e defenderam a <b>razão acima da revelação</b>. Muitos eram <b>deístas</b>, que acreditavam que um criador fizera o universo e o deixara funcionar pela lei natural. Eles se reuniam em salões e cafés e espalhavam suas ideias por livros, panfletos e pela grande <i>Encyclopédie</i>, organizada por Denis Diderot.</p>
      <table class="data">
        <tr><th>pensador</th><th>obra</th><th>ideia</th></tr>
        ${M.BOOKS.map(b => `<tr><td>${b.who}</td><td><i>${b.title}</i> (${b.y})</td><td>${b.idea}</td></tr>`).join('')}
      </table>
      <p><b>John Locke</b> argumentou que as pessoas têm direitos naturais à vida, à liberdade e à propriedade, que o governo se apoia no <b>consentimento dos governados</b> e que o povo pode derrubar um governo que viole seus direitos. <b>Rousseau</b> fez a soberania pertencer ao povo como um todo: o <b>contrato social</b> e a vontade geral. Seu livro começa assim: “O homem nasce livre, e por toda parte encontra-se acorrentado.” <b>Montesquieu</b> propôs dividir o poder entre os ramos legislativo, executivo e judiciário, para que cada um controle os outros. <b>Voltaire</b> atacou a intolerância religiosa e a censura. <b>Adam Smith</b> aplicou a razão à economia (5.7).</p>
      <p>Essas ideias entraram direto nos documentos revolucionários. A <b>Declaração de Independência</b> (${M.DOCS[0].y}) afirma “que todos os homens são criados iguais, que são dotados pelo Criador de certos direitos inalienáveis, entre os quais a Vida, a Liberdade e a busca da Felicidade”, os direitos naturais de Locke reformulados. A francesa <b>Declaração dos Direitos do Homem e do Cidadão</b> (${M.DOCS[1].y}) declara que “os homens nascem e permanecem livres e iguais em direitos” e que a lei é “a expressão da vontade geral”.</p>
      <p><b>A ampliação dos direitos.</b> As ideias iluministas levaram muitos a questionar as relações sociais existentes, o que contribuiu para a <b>expansão dos direitos</b>: sufrágio mais amplo, abolição da escravidão e fim da servidão. As mulheres também fizeram suas reivindicações: Olympe de Gouges respondeu aos Direitos do Homem com a Declaração dos Direitos da Mulher e da Cidadã (1791), e Mary Wollstonecraft defendeu a educação e a igualdade das mulheres. A luta foi lenta e desigual:</p>
      <table class="data">
        <tr><th>ano</th><th>mudança</th></tr>
        ${M.RIGHTS.map(r => `<tr><td>${r.y}</td><td>${r.what}</td></tr>`).join('')}
      </table>
      <p>A figura enche uma prateleira com o passar dos anos: cada livro cai no ano em que foi publicado; os ${red('red')} são aqueles em que as declarações revolucionárias (${blue('blue')}) se inspiraram, e um fio liga cada um ao documento que alimentou.</p>`,
    cam: { target: [ST.books + 0.4, 1.6, 0], az: 0, el: 14, dist: 33 }, lit: 'locke', look: { rev: 0 }, scene: 'books',
    fig: "Os livros e as declarações que eles inspiraram",
  },
  {
    kicker: '5.2', title: "Nacionalismo e revoluções no período de 1750 a 1900", sub: "do mundo atlântico para o resto do mundo",
    body: `
      <p class="lede">As ideias iluministas e o crescente descontentamento com a monarquia e o domínio imperial provocaram uma onda de revoluções em torno do Atlântico. Ao mesmo tempo, o <b>nacionalismo</b>, o sentimento de pertencer a uma nação definida por língua, religião, costumes e território em comum, tornou-se uma das forças mais fortes da política.</p>
      <p><b>A Revolução Americana</b> (1775–1783). A Grã-Bretanha taxou suas treze colônias para pagar a Guerra dos Sete Anos; os colonos, sem representação no Parlamento, resistiram. A Declaração de Independência (${ev("Independência")}) justificou a revolta pelos direitos naturais; a independência foi conquistada em ${nat('us').d1}, e a Constituição de 1787 criou uma <b>república democrática</b> com poderes separados.</p>
      <p><b>A Revolução Francesa</b> (a partir de ${ev("Revolução Francesa")}). Uma monarquia falida convocou os Estados Gerais; o Terceiro Estado, os plebeus, declarou-se Assembleia Nacional. A multidão tomou a Bastilha em 14 de julho de ${ev("Revolução Francesa")}; a Assembleia aboliu os privilégios feudais e emitiu a Declaração dos Direitos do Homem. A França tornou-se república em 1792 e executou Luís XVI em 1793; os jacobinos radicais governaram pelo Terror (1793–1794). <b>Napoleão Bonaparte</b> tomou o poder em 1799 e coroou-se imperador em ${M.FRANCE_REV[1]}. Suas conquistas espalharam pela Europa a igualdade legal da Revolução (o Código Napoleônico) e despertaram o nacionalismo contra o domínio francês.</p>
      <p><b>A Revolução Haitiana</b> (${ev('Saint-Domingue')}–${ev('Haiti')}). Saint-Domingue, a colônia mais rica da França, tinha cerca de ${n(M.SAINT_DOMINGUE.enslaved)} pessoas escravizadas e apenas cerca de ${n(M.SAINT_DOMINGUE.white)} brancos (as estimativas variam). Os escravizados se revoltaram em ${ev('Saint-Domingue')}; sob <b>Toussaint Louverture</b>, um ex-escravizado, conquistaram a liberdade e, depois que Napoleão tentou restabelecer a escravidão, Jean-Jacques Dessalines declarou a independência do <b>Haiti</b> em ${ev('Haiti')}: a única revolta de escravos bem-sucedida que fundou um Estado.</p>
      <p><b>A independência da América Latina</b> (1810–1826). A invasão da Espanha por Napoleão em 1808 enfraqueceu a autoridade real. Os <b>criollos</b> (crioulos), brancos nascidos na América e impedidos de ocupar os altos cargos reservados aos peninsulares, lideraram os movimentos. <b>Simón Bolívar</b> libertou o norte da América do Sul (no exílio escreveu a Carta da Jamaica, ${M.REVS.find(r => r.name === 'Kingston').y}, expondo a defesa da independência e da república); <b>José de San Martín</b> atravessou os Andes para libertar o Chile (${nat('chile').d1}) e o Peru; a batalha de <b>Ayacucho</b> (${ev("Ayacucho")}) pôs fim ao poder da Espanha na América do Sul. No México, o padre <b>Miguel Hidalgo</b> chamou os pobres à revolta em ${ev("Hidalgo")}; a independência veio em ${nat('mexico').d1}. O <b>Brasil</b> separou-se de Portugal quase sem violência em ${nat('brazil').d0}, sob Pedro I. A independência manteve, na maior parte, a elite crioula no topo. Antes disso, a revolta andina de <b>Túpac Amaru II</b> (1780–1781), um mestiço que se dizia descendente dos incas, havia desafiado o domínio espanhol e sido esmagada.</p>
      <p><b>Nacionalismo e unificação.</b> Os nacionalistas ligavam um povo às fronteiras de um Estado, e alguns buscaram unir terras fragmentadas. Na Itália, o primeiro-ministro do Piemonte-Sardenha, <b>Camillo di Cavour</b>, usou a diplomacia e a guerra, e os voluntários de <b>Giuseppe Garibaldi</b> tomaram o sul; o Reino da Itália foi proclamado em ${ev('Italy')} e tomou Roma em 1870. Na Alemanha, o prussiano <b>Otto von Bismarck</b> praticou a <b>Realpolitik</b>, a política de poder, e venceu três guerras curtas (Dinamarca 1864, Áustria 1866, França 1870–1871); o Império Alemão foi proclamado em ${ev('Germany')}. Em outros lugares, o nacionalismo desafiou impérios: a Grécia rompeu com os otomanos (${nat('greece').d0}–${nat('greece').d1}); nas Filipinas, o <b>Movimento Propaganda</b> de José Rizal pressionou a Espanha por reformas nas décadas de 1880 e 1890, e a revolução veio em 1896.</p>
      <p><b>Novas ideologias.</b> O descontentamento com a monarquia estimulou a <b>democracia</b> e o <b>liberalismo</b>: constituições, assembleias eleitas, direitos individuais e livre mercado. Em ${ev("Europa em revolta")}, revoluções varreram a Europa; a maioria foi derrotada, mas espalharam as exigências de constituições e de unidade nacional.</p>
      <p>A figura é o mesmo mapa do Atlântico, com as revoluções marcadas por alfinetes, cada um surgindo em seu ano.</p>`,
    cam: { target: [ST.atl + 0.5, 0, 0.8], az: 0, el: 62, dist: 74 }, lit: 'revs', look: { rev: 1 }, scene: 'revs',
    fig: "A era das revoluções",
  },
  {
    kicker: '5.3', title: "Começa a Revolução Industrial", sub: "carvão, vapor e fábrica",
    body: `
      <p class="lede">A Revolução Industrial foi a passagem da produção de mercadorias à mão, em casa ou em oficinas, para a produção por máquinas em fábricas, movidas primeiro a água e depois a vapor, a partir do carvão. Começou na Grã-Bretanha, na segunda metade dos anos 1700.</p>
      <p><b>Por que a Grã-Bretanha primeiro?</b> Vários fatores se reuniram:</p>
      <table class="data">
        <tr><th>fator</th><th>na Grã-Bretanha</th></tr>
        <tr><td>carvão e ferro</td><td>grandes jazidas, próximas entre si e da água</td></tr>
        <tr><td>rios, canais e portos</td><td>transporte barato; uma ilha com longo litoral</td></tr>
        <tr><td>melhorias na agricultura</td><td>cercamentos, novas culturas e rotação de culturas alimentaram mais gente com menos agricultores</td></tr>
        <tr><td>urbanização e mão de obra</td><td>uma população crescente, muitos expulsos do campo, trabalhava por salário</td></tr>
        <tr><td>capital e leis</td><td>bancos, lucros dos comerciantes e proteção legal da propriedade privada e das patentes</td></tr>
        <tr><td>império e comércio</td><td>acesso a recursos (algodão, açúcar) e mercados estrangeiros</td></tr>
      </table>
      <p>A <b>proto-industrialização</b> veio antes: no sistema doméstico (“putting-out”), comerciantes forneciam lã ou algodão bruto a famílias rurais, que fiavam e teciam em casa. Depois, invenções levaram o trabalho têxtil para as fábricas. A spinning jenny de James Hargreaves (por volta de ${T.jenny}), o water frame de Richard Arkwright (${T.waterFrame}) e a mule de Samuel Crompton (${T.mule}) fiavam o fio; o tear mecânico de Edmund Cartwright (${T.powerLoom}) o tecia. A fábrica de Arkwright movida a água em Cromford (${T.cromford}) costuma ser chamada de primeira <b>fábrica</b> moderna. O <b>sistema fabril</b> concentrou a produção num só lugar e dividiu o trabalho em pequenas tarefas repetidas: a <b>especialização do trabalho</b>.</p>
      <p><b>Vapor e combustíveis fósseis.</b> A máquina de Thomas Newcomen (${M.ENGINE.newcomen}) bombeava água das minas, mas desperdiçava combustível. <b>James Watt</b> acrescentou um <b>condensador separado</b> (patenteado em ${M.ENGINE.watt}) e, com Matthew Boulton, um movimento rotativo que podia acionar qualquer máquina (${M.ENGINE.rotary}). As máquinas a vapor libertaram as fábricas dos rios. O carvão aquecia as máquinas e, fundido como coque (Abraham Darby, ${T.darby}), produzia ferro barato. Mais tarde, o <b>motor de combustão interna</b> (o de Nikolaus Otto, ${ev("Motor de Otto")}) queimaria petróleo. A <b>revolução dos combustíveis fósseis</b> aumentou muito a energia à disposição das sociedades humanas: energia armazenada por milhões de anos, em vez de músculos, vento, água e lenha.</p>
      <table class="data">
        <tr><th>ano</th>${M.COAL.map(r => `<th>${r[0]}</th>`).join('')}</tr>
        <tr><td>Carvão britânico, milhões de toneladas (aprox.)</td>${M.COAL.map(r => `<td>${r[1]}</td>`).join('')}</tr>
      </table>
      <p>(Estimativas antes de 1854, números oficiais depois.) A figura é uma máquina de balancim de Watt em funcionamento: o vapor (${red('red')}) da caldeira empurra o pistão para baixo e depois para cima, o condensador frio (${blue('blue')}) recebe o vapor usado, o balancim oscila e a manivela gira o volante, que aciona a fábrica.</p>`,
    cam: { target: [ST.engine + 1.6, 1.9, 0], az: 0, el: 12, dist: 34 }, lit: 'cylinder', look: { rev: 0 }, scene: 'engine',
    fig: "Uma máquina a vapor de Watt",
  },
  {
    kicker: '5.4', title: "A industrialização se espalha no período de 1750 a 1900", sub: "a grande divergência",
    body: `
      <p class="lede">A partir da Grã-Bretanha, a produção fabril se espalhou, nos anos 1800, por outras partes do noroeste da Europa, depois pelos Estados Unidos, a Rússia e o Japão. Onde chegou, a produção disparou; onde não chegou, as indústrias antigas perderam seus mercados.</p>
      <p>A <b>Bélgica</b>, com carvão e ferro, foi a primeira do continente a seguir o exemplo. A <b>França</b> se industrializou mais devagar. Os <b>Estados alemães</b>, reunidos numa união aduaneira (o Zollverein, 1834) e depois unificados em ${ev('Germany')}, tornaram-se o líder europeu em aço, produtos químicos e bens elétricos por volta de 1900. Nos <b>Estados Unidos</b>, Samuel Slater copiou de memória as máquinas de fiar britânicas (1790), a Nova Inglaterra se encheu de fábricas têxteis e, depois da Guerra Civil, ferrovias, aço e petróleo fizeram do país a maior economia industrial do mundo. A <b>Rússia</b> e o <b>Japão</b> se industrializaram tarde e com forte direção do Estado (5.6).</p>
      <p><b>O declínio em outras regiões.</b> A produção a vapor na Europa e nos Estados Unidos contribuiu para a queda da parcela do Oriente Médio e da Ásia na produção industrial mundial. O algodão britânico feito à máquina vendia mais barato que o tecido tecido à mão da Índia, que fora o maior exportador têxtil do mundo; a Índia passou a fornecer algodão bruto e a ser mercado para produtos britânicos. A construção naval na Índia e no Sudeste Asiático, as forjas de ferro na Índia e a produção têxtil na Índia e no Egito entraram em declínio.</p>
      <table class="data">
        <tr><th>parcela da produção industrial mundial, %</th>${Y.map(y => `<th>${y}</th>`).join('')}</tr>
        ${['uk', 'germany', 'france', 'russia', 'usa', 'japan', 'china', 'india'].map(k => `<tr><td>${S[k].name}</td>${S[k].v.map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}
        <tr><td>Europa (toda, com a Rússia)</td>${M.SHARE_EUROPE.map(v => `<td>${v}</td>`).join('')}</tr>
      </table>
      <p>(Estimativas de Paul Bairoch, tabuladas por Paul Kennedy. Os números asiáticos mais antigos são incertos, mas todas as estimativas mostram a mudança.) Em ${Y[0]}, China e Índia juntas produziam ${(M.shareCol('china', 1750) + M.shareCol('india', 1750)).toFixed(1)}% das manufaturas do mundo e a Grã-Bretanha ${sh('uk', 1750)}; em ${Y[5]}, China e Índia produziam ${(M.shareCol('china', 1900) + M.shareCol('india', 1900)).toFixed(1)}%, a Grã-Bretanha ${sh('uk', 1900)} e os Estados Unidos ${sh('usa', 1900)}. Os historiadores chamam isso de <b>grande divergência</b> entre o Ocidente industrial e o resto do mundo.</p>
      <p>A figura eleva cada país conforme sua parcela, com o passar dos anos: ${red('red')} a Grã-Bretanha, a Europa ocidental e os Estados Unidos, ${blue('blue')} a China e a Índia, cinza a Rússia e o Japão.</p>`,
    cam: { target: [ST.world, 0, 0.6], az: 0, el: 46, dist: 96 }, lit: 'uk', look: { net: 0 }, scene: 'world',
    fig: "Parcelas da produção industrial mundial",
  },
  {
    kicker: '5.5', title: "A tecnologia da Era Industrial", sub: "ferrovias, navios a vapor e telégrafo",
    body: `
      <p class="lede">Ferrovias, navios a vapor e o telégrafo tornaram possível explorar, desenvolver e se comunicar com regiões do interior em todo o mundo, o que aumentou o comércio e a migração. A distância, medida em tempo, encolheu.</p>
      <p><b>Ferrovias.</b> A <i>Rocket</i>, de George Stephenson, venceu os testes de ${R.rocket}, e a ferrovia Liverpool–Manchester (${R.lm}) foi a primeira linha entre cidades movida a vapor. As ferrovias abriram continentes: a primeira linha da Índia percorria ${R.indiaMiles} milhas a partir de Bombaim em ${R.india}; a ferrovia transcontinental dos EUA foi concluída em ${R.uspac}; a Canadian Pacific chegou ao Pacífico em ${R.cpr}; a Rússia começou a Transiberiana em ${M.WITTE.transsib}. Os trens levavam matérias-primas aos portos e às fábricas, mercadorias aos mercados e colonos ao interior.</p>
      <p><b>Navios a vapor.</b> O vapor libertou os navios do vento. O <i>Great Western</i> cruzou o Atlântico em cerca de ${R.gwDays} dias em ${R.greatWestern}, mais ou menos metade do tempo de um veleiro rumo ao oeste; depois, os vapores de ferro e de aço ficaram ainda maiores e mais rápidos. Vapores fluviais levaram comércio e exércitos pelo Níger, pelo Yangtzé e pelo Mississippi. O <b>Canal de Suez</b> (${R.suez}) encurtou em milhares de milhas a viagem da Grã-Bretanha à Índia, e as estações de carvão para os vapores tornaram-se prêmios do império.</p>
      <p><b>O telégrafo</b> enviava mensagens como pulsos elétricos: a linha de Samuel Morse entre Washington e Baltimore foi inaugurada em ${R.morse}. Um cabo sob o Atlântico funcionou por pouco tempo em ${R.cable1858}; um duradouro veio em ${R.cable}, e em ${M.ROUTES.find(r => r.key === 'redsea').y} Londres já podia falar com Bombaim por cabo. Notícias, preços e pedidos que levavam semanas de navio passaram a levar minutos ou horas. O telefone (${R.telephone}) veio em seguida.</p>
      <table class="data">
        <tr><th>ano</th><th>ligação</th><th>tipo</th></tr>
        ${M.ROUTES.slice().sort((a, b) => a.y - b.y).map(r => `<tr><td>${r.y}</td><td>${r.name}</td><td>${{ rail: 'railway', cable: "cabo telegráfico", steam: "linha de navios a vapor" }[r.kind]}</td></tr>`).join('')}
      </table>
      <p>Outras invenções da época: o <b>processo Bessemer</b> (${ev("Aço Bessemer")}) para o aço barato, a luz e a energia elétricas, corantes e fertilizantes químicos e o motor de combustão interna. Os historiadores às vezes chamam isso de <b>Segunda Revolução Industrial</b>.</p>
      <p>A figura traça as ligações conforme seus anos chegam: ${red('red')} ferrovias, ${blue('blue')} cabos telegráficos (com uma mensagem correndo por cada um), cinza as linhas de navios a vapor.</p>`,
    cam: { target: [ST.world + 0.5, 0, 0.3], az: 0, el: 66, dist: 94 }, lit: 'rt_suez', look: { net: 1 }, scene: 'net',
    fig: "Ferrovias, vapores e cabos",
  },
  {
    kicker: '5.6', title: "Industrialização: o papel do governo de 1750 a 1900", sub: "o Estado constrói a indústria",
    body: `
      <p class="lede">Na Grã-Bretanha e nos Estados Unidos, empresários privados lideraram a industrialização. À medida que seu poder ficou claro, alguns Estados e governos decidiram se industrializar de propósito, com dinheiro público, fábricas estatais e ferrovias construídas pelo Estado.</p>
      <p><b>O Egito sob Muhammad Ali</b> (r. ${M.EGYPT.from}–${M.EGYPT.to}). O governador otomano do Egito montou um exército moderno e, para abastecê-lo, <b>fábricas têxteis de algodão</b>, arsenais e estaleiros estatais, com assessores europeus e financiados por monopólios estatais de produtos como o algodão de fibra longa. O projeto fracassou: o tratado anglo-otomano de ${M.EGYPT.balta} abriu o Egito aos produtos britânicos baratos, as potências o forçaram a reduzir seu exército em 1841 e as fábricas decaíram. O Egito virou exportador de algodão bruto, muito endividado, e a Grã-Bretanha o ocupou em ${M.EGYPT.british}.</p>
      <p><b>O Japão Meiji.</b> A chegada dos navios de guerra americanos comandados por Matthew Perry (1853–1854) e os tratados desiguais mostraram a fraqueza do Japão. Na <b>Restauração Meiji</b> de ${M.MEIJI.y}, reformadores que governavam em nome do imperador se propuseram a tornar o Japão forte o bastante para resistir ao Ocidente: “país rico, exército forte”. A Missão Iwakura (${M.MEIJI.iwakura[0]}–${M.MEIJI.iwakura[1]}) estudou as instituições ocidentais. O Estado aboliu os privilégios dos samurais e introduziu o serviço militar obrigatório (${M.MEIJI.conscription}), um imposto sobre a terra e uma constituição (${M.MEIJI.constitution}); construiu a ferrovia Tóquio–Yokohama (${M.MEIJI.rail}) e fábricas-modelo como a Fiação de Seda de Tomioka (${M.MEIJI.tomioka}), e depois vendeu muitas delas a empresas privadas, que se transformaram nos <b>zaibatsu</b>, conglomerados familiares como Mitsui e Mitsubishi. A siderúrgica estatal de Yawata foi inaugurada em ${M.MEIJI.yawata}. O Japão tornou-se uma <b>potência industrial e imperial</b>: derrotou a China em 1894–1895 e a Rússia em 1904–1905.</p>
      <p><b>A Rússia.</b> Depois de libertar os servos (${ev("Servos libertados")}), os czares promoveram a indústria por cima. <b>Serguei Witte</b>, ministro das Finanças de ${M.WITTE.from} a ${M.WITTE.to}, elevou as tarifas para proteger a indústria russa, tomou grandes empréstimos no exterior (sobretudo da França), pôs o rublo no padrão-ouro (${M.WITTE.gold}) e construiu a <b>Ferrovia Transiberiana</b> (iniciada em ${M.WITTE.transsib}, chegando a Vladivostok em ${M.WITTE.through}). A produção de carvão, ferro e petróleo explodiu nos anos 1890.</p>
      <table class="data">
        <tr><th></th><th>Egito</th><th>Japão</th><th>Rússia</th></tr>
        <tr><td>quem liderou</td><td>Muhammad Ali</td><td>o governo Meiji</td><td>os czares; Witte</td></tr>
        <tr><td>objetivo</td><td>um exército e a independência dos otomanos</td><td>resistir ao Ocidente e depois rivalizar com ele</td><td>acompanhar as grandes potências</td></tr>
        <tr><td>resultado até 1900</td><td>fábricas em declínio; exportador de algodão bruto, sob ocupação britânica</td><td>um império industrial em ascensão</td><td>crescimento rápido, mas tardio e dependente de empréstimos estrangeiros</td></tr>
      </table>
      <p>A figura vai de ${M.STATE.y0} a ${M.STATE.y1}: cada país sobe conforme seu Estado impulsiona a indústria (${red('red')} Egito e Japão, cinza a Rússia), alfinetes marcam as fábricas, ferrovias e siderúrgicas, e a Transiberiana avança pela Ásia.</p>`,
    cam: { target: [ST.state + 4.0, 0, -3.0], az: 0, el: 60, dist: 70 }, lit: 'japanstate', look: {}, scene: 'state',
    fig: "O Estado e a indústria",
  },
  {
    kicker: '5.7', title: "Desenvolvimentos e inovações econômicas na Era Industrial", sub: "capital, companhias e mercados",
    body: `
      <p class="lede">O capitalismo industrial precisava de somas enormes de dinheiro, para construir fábricas, ferrovias e navios, e de novas formas de captá-lo, movimentá-lo e protegê-lo. Os anos 1800 as produziram, junto com uma ideologia segundo a qual a economia funciona melhor quando os governos a deixam em paz.</p>
      <p><b>Laissez-faire.</b> Em <i>A Riqueza das Nações</i> (${F.smith}), <b>Adam Smith</b> argumentou que indivíduos que buscam o próprio ganho em mercados livres são “conduzidos por uma mão invisível” a beneficiar a sociedade, e que a divisão do trabalho multiplica a produção. Ele atacou o mercantilismo, o antigo sistema de monopólios e tarifas concedidos pelo Estado. <b>John Stuart Mill</b> desenvolveu a economia liberal e, em <i>Sobre a Liberdade</i> (1859), a defesa da liberdade individual, aceitando algumas reformas. A Grã-Bretanha revogou em 1846 suas Leis dos Cereais, tarifas sobre o grão, e avançou rumo ao livre comércio.</p>
      <p><b>Instrumentos financeiros.</b> A escala da indústria estimulou novas instituições financeiras:</p>
      <table class="data">
        <tr><th>inovação</th><th>o que fazia</th><th>exemplo</th></tr>
        <tr><td>bolsas de valores</td><td>permitiam aos investidores comprar e vender ações de companhias</td><td>Bolsa de Valores de Londres (formalmente ${F.lse}); Nova York (${F.nyse})</td></tr>
        <tr><td>sociedades de responsabilidade limitada</td><td>os acionistas podiam perder apenas o que investiram, não suas casas</td><td>a Lei de Responsabilidade Limitada britânica (${F.limited})</td></tr>
        <tr><td>seguros</td><td>dividiam o risco de naufrágio, incêndio e morte</td><td>Lloyd’s de Londres</td></tr>
        <tr><td>o padrão-ouro</td><td>moeda conversível num peso fixo de ouro, o que estabilizava o câmbio e o crédito</td><td>Grã-Bretanha (${F.ukGold}), Alemanha (${F.deGold}), EUA (${F.usGold})</td></tr>
      </table>
      <p><b>As empresas transnacionais</b> surgiram para operar além das fronteiras e dos impérios. O <b>Hong Kong and Shanghai Banking Corporation</b> (HSBC, ${F.hsbc}) financiou o comércio na China e no Sudeste Asiático; a <b>Lever Brothers</b> (${F.lever}; parte da Unilever a partir de ${F.unilever}) fazia sabão com óleo de palma tirado do império tropical britânico e da África. Bens de consumo produzidos em massa eram vendidos por meio de publicidade, marcas e novas lojas de departamento, como a Le Bon Marché, em Paris (${F.bonMarche}).</p>
      <p>A figura segue o dinheiro: o capital dos acionistas (${red('red')}) passa pela bolsa até uma companhia, cuja fábrica envia mercadorias ao mercado e paga dividendos (${blue('blue')}) de volta aos acionistas. Ao lado da bolsa, a reserva de ouro que lastreava a moeda.</p>`,
    cam: { target: [ST.capital + 0.4, 1.0, 0.2], az: 0, el: 18, dist: 27 }, lit: 'exchange', look: {}, scene: 'capital',
    fig: "Como uma companhia captava capital",
  },
  {
    kicker: '5.8', title: "Reações à economia industrial de 1750 a 1900", sub: "sindicatos, socialismo e reforma",
    body: `
      <p class="lede">O capitalismo industrial enriqueceu alguns e empobreceu muitos, e mudou a forma como as pessoas trabalhavam. Trabalhadores, intelectuais e governos responderam de maneiras diferentes: organizando-se, imaginando alternativas, reformando ou resistindo.</p>
      <p><b>Os trabalhadores se organizaram.</b> Nos Estados industrializados, muitos trabalhadores formaram <b>sindicatos</b> para melhorar as condições de trabalho, limitar a jornada e conquistar salários maiores, muitas vezes por greves. As primeiras respostas às vezes foram violentas: os <b>ludistas</b> (${L.luddites[0]}–${L.luddites[1]}) quebravam as máquinas que lhes tiravam o emprego. Os <b>cartistas</b> (a partir de ${L.charter}) exigiam o voto para os trabalhadores homens. Os sindicatos britânicos fundaram o Trades Union Congress em ${L.tuc}. Movimentos operários e partidos políticos, como os Social-Democratas da Alemanha, cresceram por toda a Europa.</p>
      <p><b>O socialismo.</b> Socialistas utópicos como Robert Owen, que dirigiu uma fábrica-modelo em New Lanark e fundou New Harmony, em Indiana (${L.harmony}), tentaram criar comunidades cooperativas. <b>Karl Marx</b> e Friedrich Engels, em <i>O Manifesto Comunista</i> (${L.manifesto}), argumentaram que “a história de todas as sociedades até hoje existentes é a história das lutas de classes”, que a classe operária industrial (o proletariado) derrubaria os donos do capital (a burguesia) e que a propriedade privada seria abolida. <i>O Capital</i>, de Marx, veio em ${L.kapital}.</p>
      <p><b>A reforma.</b> Os governos aprovaram leis para atenuar os piores abusos. A Lei Fabril britânica de ${ev("Lei Fabril")} proibiu crianças menores de nove anos nas fábricas têxteis e limitou a jornada das mais velhas; leis posteriores encurtaram ainda mais a semana:</p>
      <table class="data">
        <tr><th>Lei Fabril</th><th>semana legal, 13 a 18 anos, fábricas têxteis</th></tr>
        ${M.HOURS.map(([y, h]) => `<tr><td>${y}</td><td>${h} horas</td></tr>`).join('')}
      </table>
      <p>Na Alemanha, Bismarck, na esperança de enfraquecer os socialistas, criou os primeiros seguros nacionais de saúde, de acidentes e de velhice (${L.bismarck[0]}–${L.bismarck[1]}). Os reformadores também defenderam leis sobre educação pública, saneamento e moradia.</p>
      <p><b>Reforma e resistência fora do Ocidente industrial.</b> Alguns Estados da Ásia e da África procuraram modernizar suas economias e exércitos em resposta às potências industriais, e enfrentaram a oposição das elites estabelecidas. As reformas otomanas do <b>Tanzimat</b> (${L.tanzimat[0]}–${L.tanzimat[1]}) reorganizaram as leis, as escolas e o exército e prometeram igualdade a todos os súditos; uma constituição de ${L.ottoConst} foi suspensa pelo sultão Abdul Hamid II dois anos depois. Na China, o <b>Movimento de Autofortalecimento</b> (${L.selfStr[0]}–${L.selfStr[1]}) construiu arsenais e estaleiros como o Arsenal de Jiangnan (${L.jiangnan}), mantendo o governo confuciano; funcionários conservadores o limitaram, a derrota para o Japão em ${L.selfStr[1]} o expôs, e a imperatriz-viúva Cixi pôs fim à <b>Reforma dos Cem Dias</b> de ${L.hundredDays}. A <b>Revolta dos Boxers</b> (${L.boxers[0]}–${L.boxers[1]}) voltou-se com violência contra estrangeiros e cristãos chineses.</p>
      <p>A figura: a fábrica funciona, seus operários (${red('red')}) saem em greve sob uma faixa e voltam ao trabalho; ao lado, a semana legal (${blue('blue')}) encurta a cada lei.</p>`,
    cam: { target: [ST.labor + 0.7, 1.6, 0.2], az: 0, el: 14, dist: 31 }, lit: 'strikers', look: {}, scene: 'labor',
    fig: "Uma greve e a lei",
  },
  {
    kicker: '5.9', title: "A sociedade e a Era Industrial", sub: "novas classes, novas cidades",
    body: `
      <p class="lede">A industrialização refez a sociedade: quem as pessoas eram, onde viviam e como as famílias trabalhavam. Criou uma nova <b>classe média</b> e uma <b>classe operária</b> industrial, e levou milhões de pessoas do campo para cidades que cresciam depressa e ficavam lotadas.</p>
      <p><b>Novas classes.</b> Donos de fábricas, comerciantes, banqueiros, gerentes e profissionais liberais formaram uma <b>classe média</b> (a burguesia) em crescimento, que valorizava a educação, a poupança e a respeitabilidade e ganhou poder político. A <b>classe operária</b> vivia de salários que podiam parar numa crise ou num acidente, trabalhava longas horas sob o relógio e o capataz e enfrentava máquinas perigosas. As antigas elites de proprietários de terras perderam riqueza e poder em termos relativos, embora mantivessem grande parte de seu status.</p>
      <p><b>Famílias e gênero.</b> O trabalho saiu de casa. Mulheres e crianças trabalhavam em fábricas têxteis e minas, muitas vezes com salários menores que os dos homens. Nas famílias de classe média, o ideal das <b>esferas separadas</b> confinava as mulheres respeitáveis ao lar e à família enquanto os homens saíam para trabalhar; raramente era possível para famílias operárias. Ao longo do século, leis contra o trabalho infantil e a escolarização tiraram as crianças das fábricas.</p>
      <p><b>Urbanização.</b> As cidades cresceram mais depressa do que se podia alojar ou limpar. Por volta de ${M.URBAN.half}, metade dos britânicos vivia em cidades. Manchester, a “Cottonopolis”:</p>
      <table class="data">
        <tr><th>censo</th>${M.MANCH.map(r => `<th>${r[0]}</th>`).join('')}</tr>
        <tr><td>Manchester (aprox.)</td>${M.MANCH.map(r => `<td>${n(r[1] * 1000)}</td>`).join('')}</tr>
        <tr><td>Londres (aprox.)</td>${M.LONDON.map(r => `<td>${r[1]} milhões</td>`).join('')}</tr>
      </table>
      <p>Os operários se amontoavam em fileiras de casas coladas pelos fundos e em porões, sem água limpa nem esgoto; a fumaça do carvão escurecia o ar. A cólera atingiu a Grã-Bretanha em 1832, 1848–1849 e 1854; John Snow ligou um surto em Londres (1854) a uma única bomba d’água. O relatório de Edwin Chadwick, de 1842, constatou que a idade média ao morrer em Manchester era:</p>
      <table class="data">
        <tr><th>classe</th><th>idade média ao morrer</th></tr>
        ${M.CHADWICK.map(([c, a]) => `<tr><td>${c}</td><td>${a}</td></tr>`).join('')}
      </table>
      <p>(As mortes de bebês puxavam todas as médias para baixo.) Friedrich Engels descreveu a cidade em <i>A Situação da Classe Trabalhadora na Inglaterra</i> (1845). Mais tarde no século, esgotos, água limpa, códigos de obras e parques foram melhorando lentamente a vida urbana.</p>
      <p>A figura: Manchester cresce em torno de sua fábrica, uma casa geminada ${red('red')} para cada ${n(M.CITY.perHouse * 1000)} pessoas; ${blue('blue')} vilas de classe média surgem na periferia, longe da fumaça; ao fundo, a população num gráfico em papel quadriculado.</p>`,
    cam: { target: [ST.city + 0.4, 1.4, 0.3], az: 0, el: 24, dist: 29 }, lit: 'terraces', look: {}, scene: 'city',
    fig: "A cidade industrial",
  },
  {
    kicker: '5.10', title: "Continuidade e mudança na Era Industrial", sub: "o que mudou e o que não mudou",
    body: `
      <p class="lede">Explicar continuidade e mudança significa dizer o que mudou, o que permaneceu igual e por quê. Entre ${M.PERIOD.from} e ${M.PERIOD.to}, as mudanças foram enormes, mas boa parte do mundo antigo continuou.</p>
      <table class="data">
        <tr><th></th><th>mudou</th><th>continuou</th></tr>
        <tr><td>trabalho e energia</td><td>fábricas, trabalho assalariado, carvão e vapor nos Estados industriais</td><td>a maioria das pessoas do mundo ainda cultivava a terra; a produção manual continuou fora do núcleo industrial</td></tr>
        <tr><td>a economia mundial</td><td>um Ocidente industrial buscava matérias-primas e vendia mercadorias pelo mundo todo; a parcela da Ásia na produção industrial desabou</td><td>o comércio global, já ligado desde os anos 1500, continuou crescendo pelas velhas rotas marítimas</td></tr>
        <tr><td>governo</td><td>repúblicas e constituições; nacionalismo; novas nações nas Américas, na Itália e na Alemanha</td><td>monarquias e impérios terrestres (Rússia, otomanos, China Qing, Áustria-Hungria) sobreviveram até 1900</td></tr>
        <tr><td>trabalho e direitos</td><td>o tráfico de escravos e a escravidão abolidos; fim da servidão na Rússia</td><td>o trabalho forçado persistiu sob novas formas, como a servidão por contrato; as mulheres quase em toda parte não votavam</td></tr>
        <tr><td>sociedade</td><td>uma classe média e uma classe operária; urbanização rápida</td><td>as elites proprietárias de terras mantiveram boa parte do seu status; o patriarcado permaneceu</td></tr>
      </table>
      <p><b>Por que a mudança?</b> As ideias iluministas deram às pessoas motivos para derrubar reis e abolir a escravidão; a industrialização deu a alguns Estados a riqueza e as armas para dominar outros, o pano de fundo do imperialismo da Unidade 6. <b>Por que a continuidade?</b> A indústria se espalhou devagar e de forma desigual; as elites resistiram às reformas; e as novas nações, como as da América Latina, muitas vezes mantiveram suas velhas hierarquias sociais.</p>
      <p><b>Comparação.</b> A industrialização na Grã-Bretanha foi conduzida pela iniciativa privada ao longo de um século; no Japão e na Rússia, foi impulsionada pelo Estado em poucas décadas. As revoluções americana e haitiana conquistaram a independência, mas só a do Haiti também acabou com a escravidão. As revoluções latino-americanas puseram fim ao domínio espanhol, mas deixaram a elite crioula no comando.</p>
      <p>A figura é o período numa só faixa: ${red('red')} revoluções políticas e novas nações acima da linha, ${blue('blue')} indústria e tecnologia abaixo dela, cinza reformas e reações.</p>`,
    cam: { target: [ST.time - 0.3, 0.6, 0], az: 0, el: 12, dist: 58 }, lit: 'timeline', look: {}, scene: 'time',
    fig: "O período em uma faixa",
  },
];

const shareFacts = k => s => { const y = M.shareYear(s.c); return [['year', `${Math.round(y)}`], ['share', `${M.shareAt(k, y).toFixed(1)}%`], ['1750 → 1900', `${S[k].v[0]}% → ${S[k].v[5]}%`]]; };
const bookPlate = b => ({ text: `${b.who}, <i>${b.title}</i> (${b.y}): ${b.idea}.`, facts: () => [['published', `${b.y}`], ['idea', b.idea], ['fed', M.DOCS.filter(d => d.from.includes(b.key)).map(d => d.name).join('; ') || '—']] });
const routePlate = r => ({ text: `${r.name}, ${r.y0 ? `construída ${r.y0}–${r.y}` : `from ${r.y}`}.`, facts: () => [['opened', `${r.y}`], ['kind', { rail: 'railway', cable: "cabo telegráfico", steam: "linha de navios a vapor" }[r.kind]]] });

export const PLATES = {
  nations: { text: "As novas nações das Américas, cada uma em vermelho a partir de sua independência; na Europa, Grécia, Bélgica, Itália e Alemanha quando conquistaram a independência ou se unificaram. As fronteiras de hoje representam as antigas: um esquema de quando, não um levantamento de onde.", facts: s => { const y = M.atlYear(s.c), r = M.NATIONS.filter(x => x.d1 <= y).map(x => x.name); return [['year', `${Math.round(y)}`], ['latest', r.length ? r[r.length - 1] : '—'], ["livres ou unificadas", `${r.length} of ${M.NATIONS.length}`]]; } },
  colonies: { text: "Colônias governadas a partir da Europa. Em 1900, as que restavam nas Américas eram em sua maioria britânicas (Canadá, Caribe, Guiana), holandesas, francesas e dinamarquesas; a Espanha perdeu Cuba e Porto Rico em 1898.", facts: () => [["ainda colônias em 1900", "Canadá (domínio autogovernado desde 1867), Jamaica, as Guianas, Groenlândia"]] },
  empires: { text: "As metrópoles imperiais: Grã-Bretanha, Espanha, Portugal, França e Países Baixos. Espanha e Portugal perderam quase todo o seu império americano até 1826.", facts: () => [["Espanha", "perdeu o continente até 1826"], ["Portugal", "Brasil independente em 1822"], ["Grã-Bretanha", "perdeu treze colônias em 1783"]] },
  revfrance: { text: `A França revolucionária: da queda da Bastilha (${M.FRANCE_REV[0]}), passando pela república (1792), ao império de Napoleão (${M.FRANCE_REV[1]}).`, facts: () => [['revolution', `${M.FRANCE_REV[0]}`], ['republic', '1792'], ["Napoleão imperador", `${M.FRANCE_REV[1]}`]] },
  revs: { text: "Revoluções e movimentos nacionalistas, cada alfinete surgindo em seu ano, de Filadélfia (1776) a Havana (1898).", facts: s => { const r = M.revAt(M.atlYear(s.c)); return [['year', `${Math.round(M.atlYear(s.c))}`], ['latest', r ? `${r.name}, ${r.y}: ${r.text}` : '—']]; } },
  ...Object.fromEntries(M.BOOKS.map(b => [b.key, bookPlate(b)])),
  independence: { text: "A Declaração de Independência (1776), escrita principalmente por Thomas Jefferson: direitos naturais, governo por consentimento e o direito de abolir um governo que os destrua. As ideias de Locke, quase palavra por palavra.", facts: () => [['adopted', "4 de julho de 1776"], ["inspirou-se em", "Locke"]] },
  rights: { text: "A Declaração dos Direitos do Homem e do Cidadão (agosto de 1789): direitos iguais, soberania na nação, a lei como vontade geral, a separação dos poderes.", facts: () => [['adopted', "agosto de 1789"], ["inspirou-se em", "Locke, Montesquieu, Rousseau"]] },
  boiler: { text: "A caldeira: um fogo de carvão ferve a água; o vapor segue pelo cano até o cilindro.", facts: () => [['fuel', 'coal']] },
  cylinder: { text: "O cilindro, em corte. O vapor entra acima do pistão e o empurra para baixo, depois entra abaixo e o empurra para cima: a máquina de duplo efeito de Watt.", facts: s => [['stroke', Math.cos(M.crank(s.c)) > 0 ? 'down' : 'up'], ["golpes mostrados", `${M.ENGINE.strokes / M.RUN * 60} por minuto`]] },
  condenser: { text: `O condensador separado de Watt (${M.ENGINE.watt}): o vapor usado é resfriado num recipiente mantido em água fria, de modo que o cilindro não precisa ser resfriado e reaquecido a cada golpe. Reduziu o consumo de combustível em cerca de três quartos em comparação com a máquina de Newcomen.`, facts: () => [['patent', `${M.ENGINE.watt}`], ['before', `Newcomen, ${M.ENGINE.newcomen}`]] },
  beam: { text: "O balancim oscila sobre sua coluna: o pistão puxa uma ponta, e a biela pende da outra.", facts: () => [] },
  flywheel: { text: `A manivela e o volante transformam a oscilação em rotação, constante o bastante para acionar máquinas de fiar e de tecer: a máquina rotativa de Boulton e Watt (${M.ENGINE.rotary}).`, facts: () => [["máquina rotativa", `${M.ENGINE.rotary}`]] },
  coal: { text: "Produção britânica de carvão, em milhões de toneladas longas por ano: estimativas antes de 1854, registros oficiais depois. O carvão alimentava máquinas, fornalhas e lares.", facts: s => { const r = M.coalShown(s.c); return [['shown', r ? `${r[0]}: cerca de ${r[1]} milhões de toneladas` : '—'], ['1750 → 1900', `${M.COAL[0][1]} → ${M.COAL[M.COAL.length - 1][1]} milhões de toneladas`]]; } },
  ...Object.fromEntries(Object.entries(S).map(([k, v]) => [k, { text: `${v.name}: parcela da produção industrial mundial, estimativas de Bairoch.`, facts: shareFacts(k) }])),
  ...Object.fromEntries(M.ROUTES.map(r => [`rt_${r.key}`, routePlate(r)])),
  egypt: { text: `O Egito sob Muhammad Ali (${M.EGYPT.from}–${M.EGYPT.to}): fábricas de algodão, arsenais e estaleiros estatais para armar um exército moderno. Decaíram depois que o tratado de ${M.EGYPT.balta} abriu o Egito aos produtos britânicos.`, facts: s => [['year', `${Math.round(M.stateYear(s.c))}`], ["impulso do Estado", `${Math.round(100 * M.egyptPush(M.stateYear(s.c)))}%`]] },
  japanstate: { text: `O Japão Meiji, a partir de ${M.MEIJI.y}: o Estado construiu ferrovias, fábricas-modelo e estaleiros, e depois vendeu muitos aos zaibatsu.`, facts: s => [['year', `${Math.round(M.stateYear(s.c))}`], ['railway', `${M.MEIJI.rail}`], ["Fiação de Tomioka", `${M.MEIJI.tomioka}`], ["Siderúrgica de Yawata", `${M.MEIJI.yawata}`]] },
  russiastate: { text: `Rússia: indústria impulsionada de cima depois da libertação dos servos (1861), e sobretudo sob Serguei Witte (${M.WITTE.from}–${M.WITTE.to}): tarifas, empréstimos estrangeiros, ouro, ferrovias.`, facts: () => [["padrão-ouro", `${M.WITTE.gold}`], ['loans', "em sua maioria franceses"]] },
  transsib: { text: `A Ferrovia Transiberiana, de Moscou a Vladivostok: iniciada em ${M.WITTE.transsib}, concluída em ${M.WITTE.through} (passando pela Manchúria; a rota inteiramente russa em 1916).`, facts: s => [["construída (mostrada)", `${Math.round(100 * M.transsibU(M.stateYear(s.c)))}%`]] },
  statepins: { text: "Fábricas, ferrovias e siderúrgicas que os Estados construíram ou administraram.", facts: () => M.STATE_PINS.map(p => [p.name, `${p.y}`]) },
  investors: { text: "Acionistas: muitos pequenos investidores reunindo dinheiro numa companhia. Com a responsabilidade limitada, cada um podia perder apenas o que investiu.", facts: () => [["responsabilidade limitada", `${F.limited} (Britain)`]] },
  exchange: { text: "A bolsa de valores, onde se compravam e vendiam ações de companhias e títulos do governo.", facts: () => [["Londres", `${F.lse}`], ["Nova York", `${F.nyse}`]] },
  gold: { text: "O padrão-ouro: cédulas conversíveis num peso fixo de ouro. Em 1900, a maioria dos países industriais o adotava.", facts: () => [["Grã-Bretanha", `${F.ukGold}`], ['Germany', `${F.deGold}`], ["Estados Unidos", `${F.usGold}`]] },
  company: { text: "A companhia: o capital dos acionistas constrói e mantém a fábrica; seus lucros são pagos como dividendos.", facts: () => [['capital', "dos acionistas"], ['returns', 'dividends']] },
  market: { text: "Mercadorias para o mercado: produzidas em massa, despachadas no país e no exterior, vendidas com marcas e publicidade.", facts: () => [] },
  labmill: { text: "Uma fábrica têxtil: longas jornadas marcadas pelo relógio, mulheres e crianças entre os operários, fumaça saindo da chaminé da máquina. A fumaça para enquanto os operários estão em greve.", facts: s => [['mill', M.strikeOut(s.c) > 0.5 ? "parada (greve)" : 'running']] },
  strikers: { text: "Operários em greve: parando o trabalho juntos, um sindicato podia pressionar por salários maiores e jornadas menores.", facts: s => [['now', M.strikeOut(s.c) > 0.5 ? "em greve" : "trabalhando"], ["TUC fundado", `${L.tuc}`]] },
  hours: { text: "A semana legal de jovens de 13 a 18 anos nas fábricas têxteis britânicas segundo as Leis Fabris. Antes de 1833, não havia limite para eles.", facts: s => { const y = M.labYear(s.c), h = M.hoursAt(y); return [['year', `${Math.round(y)}`], ["semana legal", h ? `${h} hours` : "sem limite"]]; } },
  citymill: { text: "A fábrica no centro: a cidade cresceu em torno do trabalho, e a fumaça do carvão pairava sobre as casas.", facts: () => [] },
  terraces: { text: `Casas geminadas operárias, uma para cada ${n(M.CITY.perHouse * 1000)} pessoas, amontoadas junto à fábrica: casas coladas pelos fundos, porões e pátios com latrinas e bombas d’água compartilhadas.`, facts: s => [['year', `${Math.round(M.cityYear(s.c))}`], ["casas mostradas", `${Math.min(Math.floor(M.manchAt(M.cityYear(s.c)) / M.CITY.perHouse), Math.ceil(M.MANCH[2][1] / M.CITY.perHouse))}`]] },
  villas: { text: "Vilas de classe média na periferia, longe da fumaça: os primeiros subúrbios.", facts: () => [["a partir de cerca de", `${M.CITY.villas}`]] },
  manchester: { text: "A população de Manchester nos censos de 1801, 1851 e 1901 (aprox.), unidos por linhas retas.", facts: s => [['year', `${Math.round(M.cityYear(s.c))}`], ['people', `cerca de ${Math.round(M.manchAt(M.cityYear(s.c)))}.000`]] },
  timeline: { text: "O período numa só faixa, 1750–1900. Vermelho: revoluções políticas e novas nações; azul: indústria e tecnologia; cinza: reformas e reações.", facts: s => { const y = M.timeYear(s.c), e = M.eventAt(y); return [['year', `${Math.round(y)}`], ['last', e ? `${e.y}: ${e.text}` : '—']]; } },
};
