// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const n = x => x.toLocaleString('en-US');
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const share = y => M.LANDSHARE.find(r => r[0] === y)[1];
const pctYes = k => (100 * M.PLEBISCITE[k].yes / (M.PLEBISCITE[k].yes + M.PLEBISCITE[k].no)).toFixed(1);
const lang = k => M.ahPct(k).toFixed(1);
const idea = k => M.IDEAS.find(d => d.key === k);
const ans = k => M.ANSWERS.find(a => a.key === k);

export const PAGES = [
  {
    kicker: "Unidade 7", title: "Perspectivas e Desenvolvimentos Políticos do Século 19", sub: `c. ${M.UNIT.from}–${M.UNIT.to}`,
    body: `
      <p class="lede">Entre o Congresso de Viena em ${M.UNIT.from} e os tiros de Sarajevo em ${M.UNIT.to}, a Europa foi refeita sobretudo por uma ideia, a <b>nação</b>. O nacionalismo uniu a Itália e a Alemanha, dividiu as terras dos Habsburgo e dos otomanos, alimentou uma corrida armamentista e a disputa por impérios, e dividiu as grandes potências em dois campos armados.</p>
      <p>A unidade tem três eixos. Primeiro, a <b>política</b>: a ordem conservadora construída em Viena e vigiada pelo <b>Concerto Europeu</b> ruiu depois de ${M.CRIMEA.to}, e uma nova geração de líderes conservadores, Napoleão III, Cavour e Bismarck, aproveitou o nacionalismo para construir Estados fortes; a nova Alemanha mudou então o equilíbrio de poder, e as alianças europeias se endureceram nos blocos que entraram em guerra em 1914. Segundo, o <b>império</b>: a Europa industrial usou novas armas, navios a vapor e a medicina para conquistar a maior parte da África e grande parte da Ásia, e suas rivalidades no exterior voltaram para casa como crises diplomáticas. Terceiro, as <b>ideias e as artes</b>: depois de 1848 a Europa se voltou para o realismo e a ciência, entre elas a teoria da evolução de Darwin; por volta de 1900, pensadores, cientistas e artistas já começavam a duvidar de que a razão e o conhecimento objetivo pudessem explicar o mundo.</p>
      <table class="data">
        <tr><th>tópico</th><th></th></tr>
        <tr><td>7.1</td><td>Contextualização das Perspectivas e dos Desenvolvimentos Políticos do Século 19</td></tr>
        <tr><td>7.2</td><td>Nacionalismo</td></tr>
        <tr><td>7.3</td><td>Unificações Nacionais e Tensões Diplomáticas</td></tr>
        <tr><td>7.4</td><td>Darwinismo, Darwinismo Social</td></tr>
        <tr><td>7.5</td><td>A Era do Progresso e a Modernidade</td></tr>
        <tr><td>7.6</td><td>Novo Imperialismo: Motivações e Métodos</td></tr>
        <tr><td>7.7</td><td>Efeitos Globais do Imperialismo</td></tr>
        <tr><td>7.8</td><td>Cultura e Artes no Século 19</td></tr>
        <tr><td>7.9</td><td>Causalidade nas Perspectivas e nos Desenvolvimentos Políticos do Século 19</td></tr>
      </table>
      <p>A figura mostra as duas grandes unificações da unidade, região por região, ${M.UNI.from}–${M.ITALY.capital}: ${red('red')} o Reino da Sardenha (Piemonte) tornando-se a Itália, ${blue('blue')} a Prússia tornando-se a Alemanha, em cinza o Império Austríaco, que perdeu para ambas. As fronteiras são desenhadas por país atual: um esquema, não um levantamento topográfico.</p>
      <p>A Unidade 7 corresponde a ${M.UNIT.share} da prova do AP.</p>`,
    cam: { target: [ST.uni - 0.5, 0, 0.6], az: 0, el: 64, dist: 64 }, lit: 'italy', look: { ally: 0 }, scene: 'uni',
    fig: "Unificação da Itália e da Alemanha, 1856–1871",
  },
  {
    kicker: '7.1', title: "Contextualização das Perspectivas e dos Desenvolvimentos Políticos do Século 19", sub: "a ordem de Viena e sua derrocada",
    body: `
      <p class="lede">O nacionalismo e o imperialismo nasceram do mundo que o Congresso de Viena tentou congelar em ${M.UNIT.from}: uma Europa de dinastias e de grandes potências em equilíbrio, abalada por revoltas liberais e nacionais e depois pela Guerra da Crimeia.</p>
      <p><b>A ordem de Viena.</b> Depois da derrota de Napoleão, as cinco grandes potências, ${M.VIENNA.five.join(', ')}, redesenharam o mapa em Viena (${M.VIENNA.from}–${M.VIENNA.to}) com base em três princípios: a <b>legitimidade</b> (restaurar as antigas dinastias), a <b>compensação</b> e o <b>equilíbrio de poder</b>. O chanceler austríaco <b>Klemens von Metternich</b> liderou o esforço para conter o liberalismo e o nacionalismo, que via como ameaças a um império multinacional; as potências se reuniam em congressos (o <b>Concerto Europeu</b>) e enviavam tropas para esmagar revoltas, como a Áustria fez em Nápoles em 1821. Nos Estados alemães, os <b>Decretos de Karlsbad</b> (${M.VIENNA.carlsbad}) censuraram a imprensa e vigiaram as universidades.</p>
      <p><b>As ondas de revolta.</b> Os liberais queriam constituições, assembleias eleitas e direitos civis; os nacionalistas queriam suas nações unidas ou livres. Eles se levantaram em três ondas:</p>
      <table class="data">
        <tr><th>onda</th><th>onde</th><th>resultado</th></tr>
        <tr><td>1820–1825</td><td>Espanha, Nápoles, Grécia, São Petersburgo</td><td>esmagadas, exceto na Grécia (independente em 1830)</td></tr>
        <tr><td>1830</td><td>Paris, Bruxelas, Varsóvia</td><td>um rei liberal na França; Bélgica independente; Polônia esmagada</td></tr>
        <tr><td>1848–1849</td><td>Paris, Viena, Berlim, Milão, Budapeste, Praga, Frankfurt, Roma</td><td>Metternich cai; quase todas as revoluções são derrotadas até 1849</td></tr>
      </table>
      <p>As <b>revoluções de 1848</b>, a “Primavera dos Povos”, fracassaram porque liberais e radicais se dividiram, as nacionalidades se voltaram umas contra as outras (húngaros contra croatas, alemães contra tchecos) e os exércitos permaneceram leais aos seus reis. Mas elas puseram fim à servidão nas terras dos Habsburgo, trouxeram o sufrágio universal masculino à França e deixaram uma lição: o idealismo e os parlamentos não haviam unido a Alemanha nem a Itália. Depois de 1848, a Europa se voltou para o <b>realismo</b> na política (a <i>Realpolitik</i>), na filosofia e nas artes.</p>
      <p>A <b>Guerra da Crimeia</b> (${M.CRIMEA.from}–${M.CRIMEA.to}) opôs a Rússia ao Império Otomano, à Grã-Bretanha e à França, e, a partir de ${M.CRIMEA.piedmont}, ao Piemonte. Ela expôs a fraqueza do Império Otomano, o “homem doente da Europa”, e rompeu o Concerto: a Áustria, salva pela Rússia em 1849, recusou-se a ajudá-la, e a Rússia deixou de defender a ordem de 1815. Sem essa garantia, a Itália e a Alemanha puderam ser unificadas pela guerra nos quinze anos seguintes.</p>
      <p><b>O contexto mais amplo.</b> A segunda revolução industrial (aço, produtos químicos, eletricidade) deu às potências os meios para construir ferrovias, armar exércitos de massa e conquistar impérios; a alfabetização em massa e os jornais baratos espalharam o sentimento nacional; e a ciência parecia prometer que todo problema podia ser resolvido.</p>
      <p>A figura mostra a Europa em ${M.UNIT.from}: ${blue('blue')} o Império Austríaco, em cinza as outras quatro grandes potências, em tom claro o Império Otomano; ${red('red')} marcadores sobem a cada revolta, de 1820 a 1849, e depois a Guerra da Crimeia.</p>`,
    cam: { target: [ST.ctx + 1, 0, 0.6], az: 0, el: 64, dist: 64 }, lit: 'revolts', look: {}, scene: 'ctx',
    fig: "A ordem de Viena e suas revoltas, 1815–1856",
  },
  {
    kicker: '7.2', title: "Nacionalismo", sub: "romântico, liberal, conservador, racial",
    body: `
      <p class="lede">O nacionalismo, a crença de que um povo que compartilha língua, história e cultura deve ter seu próprio Estado e dever-lhe a primeira lealdade, assumiu muitas formas no século 19, do amor dos poetas pelas canções folclóricas ao ódio racial dos antissemitas.</p>
      <table class="data">
        <tr><th>forma</th><th>ideia</th><th>exemplos</th></tr>
        <tr><td>romântico</td><td>cada povo tem uma alma (um <i>Volksgeist</i>) em sua língua, suas canções e seus contos</td><td><i>Discursos à Nação Alemã</i> de J. G. Fichte (${M.NATS.fichte[0]}–${M.NATS.fichte[1]}); os contos dos irmãos Grimm (${M.NATS.grimm})</td></tr>
        <tr><td>liberal</td><td>nações livres, com constituições e direitos, vivendo como irmãs</td><td>a Jovem Itália de Giuseppe Mazzini (${M.NATS.mazzini}); o Parlamento de Frankfurt (1848)</td></tr>
        <tr><td>conservador</td><td>nacionalismo aproveitado para fortalecer o Estado e a coroa</td><td>Napoleão III, Cavour, Bismarck</td></tr>
        <tr><td>racial e chauvinista</td><td>a nação como uma raça; glória pela expansão; inimigos internos</td><td>antissemitismo, o caso Dreyfus, o pan-eslavismo, a Liga Pan-Germânica</td></tr>
      </table>
      <p><b>Os novos conservadores.</b> Depois de 1848, uma nova geração de líderes aprendeu a usar o nacionalismo popular em vez de combatê-lo. <b>Napoleão III</b>, eleito presidente em 1848 e imperador a partir de ${M.NATS.napoleonIII}, combinou sufrágio universal masculino e plebiscitos com governo autoritário e uma política externa gloriosa. <b>Cavour</b> e <b>Bismarck</b> usaram o nacionalismo para ampliar o Piemonte e a Prússia (7.3).</p>
      <p>O <b>pan-eslavismo</b> ensinava que os povos eslavos (russos, poloneses, tchecos, sérvios e outros) formavam uma só família; um Congresso Eslavo reuniu-se em Praga em ${M.NATS.slavic}, e mais tarde os pan-eslavistas russos apresentaram a Rússia como protetora dos eslavos dos Bálcãs contra os otomanos e a Áustria-Hungria.</p>
      <p><b>A monarquia dual.</b> O nacionalismo ameaçava mais que tudo o império multinacional dos Habsburgo. Derrotado pela Prússia em 1866, o imperador Francisco José firmou o <b>Compromisso (<i>Ausgleich</i>) de ${M.NATS.ausgleich}</b> com os magiares, sua maior minoria: a Áustria e a Hungria tornaram-se dois Estados com um só monarca, um só exército e uma só política externa. Isso estabilizou o império ao dividir o poder com os húngaros, mas tchecos, poloneses, eslavos do sul, romenos e outros ficaram de fora. Em 1910, os falantes de alemão eram ${lang("Alemã")}% da população e os de húngaro ${lang("húngaro")}%: juntos, bem menos da metade.</p>
      <p><b>Antissemitismo e sionismo.</b> Os judeus da Europa Ocidental conquistaram direitos civis (França em 1791, Áustria-Hungria em 1867, Alemanha em 1871) e muitos se aculturaram à vida nacional. Mas, no fim do século, um novo antissemitismo, racial, passou a tratar os judeus como uma raça estrangeira, e não como uma religião. O Partido Social Cristão de Adolf Stoecker em Berlim (${M.NATS.stoecker}) e Karl Lueger, prefeito de Viena (${M.NATS.lueger[0]}–${M.NATS.lueger[1]}), ganharam votos com ele; na Rússia, houve pogroms após o assassinato de Alexandre II (${M.NATS.pogroms}). Na França, o capitão judeu do exército <b>Alfred Dreyfus</b> foi condenado falsamente por espionagem em ${M.NATS.dreyfus}; a carta aberta “J’accuse…!” de Émile Zola (${M.NATS.zola}) dividiu a nação, e Dreyfus só foi inocentado em ${M.NATS.dreyfusCleared}. O jornalista <b>Theodor Herzl</b>, que cobriu o caso, concluiu que os judeus só estariam seguros em um Estado próprio: <i>O Estado Judeu</i> (${M.NATS.herzl}) e o Primeiro Congresso Sionista, na Basileia (${M.NATS.basel}), fundaram o <b>sionismo</b> político, um nacionalismo judaico.</p>
      <p>A figura mostra cinco formas sobre cinco pedestais, ${red('red')} as que construíram nações, em cinza o nacionalismo racial, ${blue('blue')} o sionismo; ao fundo, as línguas da Áustria-Hungria no censo de 1910, ${red('red')} as duas nações do Compromisso.</p>`,
    cam: { target: [ST.nat, 1.6, 0], az: 0, el: 18, dist: 50 }, lit: 'state', look: {}, scene: 'nat',
    fig: "As formas do nacionalismo",
  },
  {
    kicker: '7.3', title: "Unificações Nacionais e Tensões Diplomáticas", sub: "Cavour, Garibaldi, Bismarck e as alianças",
    body: `
      <p class="lede">A Itália e a Alemanha foram unificadas não pelos idealistas de 1848, mas por estadistas conservadores que usaram a diplomacia, a guerra e o voto do povo; a nova Alemanha mudou então o equilíbrio de poder, e a Europa se dividiu em dois campos armados.</p>
      <p><b>Itália.</b> O <b>conde Camillo di Cavour</b>, primeiro-ministro do Piemonte-Sardenha, modernizou sua economia e seu exército, enviou tropas à Crimeia para ganhar um lugar na mesa da paz e, em ${M.ITALY.plombieres}, combinou em segredo com Napoleão III, em Plombières, lutar juntos contra a Áustria. A guerra veio em ${M.ITALY.war}: depois de Magenta e Solferino, o Piemonte ganhou a Lombardia, e em 1860 os ducados centrais votaram pela união com ele; a França ficou com a Saboia e Nice como preço. Então <b>Giuseppe Garibaldi</b>, o popular republicano, desembarcou na Sicília com cerca de ${n(M.ITALY.men)} voluntários, os “Camisas Vermelhas”, e conquistou o Reino das Duas Sicílias. Cavour mandou o exército piemontês para o sul, atravessando os Estados Papais, ao seu encontro; Garibaldi entregou suas conquistas ao rei Vítor Emanuel II. Plebiscitos selaram cada etapa: em 21 de outubro de 1860, ${pctYes('naples')}% dos eleitores do sul continental e ${pctYes('sicily')}% da Sicília votaram sim, em votação aberta. O <b>Reino da Itália</b> foi proclamado em ${M.ITALY.kingdom}; tomou o Vêneto em ${M.ITALY.venetia} (como aliado da Prússia) e Roma em ${M.ITALY.rome}, quando as tropas francesas partiram para lutar contra a Prússia.</p>
      <table class="data">
        <tr><th>plebiscito, 21 de out. de 1860</th><th>sim</th><th>não</th></tr>
        <tr><td>Nápoles (continente)</td><td>${n(M.PLEBISCITE.naples.yes)}</td><td>${n(M.PLEBISCITE.naples.no)}</td></tr>
        <tr><td>Sicília</td><td>${n(M.PLEBISCITE.sicily.yes)}</td><td>${n(M.PLEBISCITE.sicily.no)}</td></tr>
      </table>
      <p><b>Alemanha.</b> A Prússia já liderava o <b>Zollverein</b>, uma união aduaneira (${M.GERMANY.zollverein}), e tinha a indústria que mais crescia na Alemanha. <b>Otto von Bismarck</b>, primeiro-ministro a partir de ${M.GERMANY.bismarck}, desafiou o parlamento liberal para ampliar o exército, declarando que as grandes questões da época não seriam decididas por discursos e votações por maioria, o erro de 1848, mas por “ferro e sangue”. Sua <b>Realpolitik</b> exigiu três guerras curtas: com a Áustria contra a Dinamarca (${M.GERMANY.denmark}), por causa de Schleswig e Holstein; contra a Áustria (${M.GERMANY.austria}), vencida em Königgrätz em sete semanas, depois da qual a Prússia anexou Hanôver e seus outros inimigos do norte e formou a Confederação da Alemanha do Norte (${M.GERMANY.northConf}) com um Reichstag eleito; e contra a França (${M.GERMANY.war[0]}–${M.GERMANY.war[1]}), provocada por seu telegrama de Ems editado. Ferrovias, telégrafo, fuzis de retrocarga e canhões de aço Krupp venceram essas guerras. O <b>Império Alemão</b> foi proclamado em Versalhes em 18 de janeiro de ${M.GERMANY.empire}; a França perdeu a Alsácia-Lorena e pagou ${M.GERMANY.indemnity} bilhões de francos.</p>
      <p><b>As alianças de Bismarck.</b> A Alemanha era agora a maior potência da Europa. Para manter a paz que lhe convinha, Bismarck isolou uma França ávida de vingança: a <b>Liga dos Três Imperadores</b> com a Áustria-Hungria e a Rússia (${M.BISMARCK.league}), a <b>Aliança Dupla</b> com a Áustria-Hungria (${M.BISMARCK.dual}), a <b>Tríplice Aliança</b> com a Itália (${M.BISMARCK.triple}) e o secreto <b>Tratado de Resseguro</b> com a Rússia (${M.BISMARCK.reinsurance}). O kaiser Guilherme II o demitiu em ${M.BISMARCK.dismissed} e deixou o tratado com a Rússia expirar. França e Rússia se aliaram (${M.ENTENTE.francoRussian}); a marinha alemã e sua diplomacia desajeitada empurraram a Grã-Bretanha para fora de seu “esplêndido isolamento”, rumo à <b>Entente Cordiale</b> com a França (${M.ENTENTE.cordiale}) e a um acordo com a Rússia (${M.ENTENTE.angloRussian}): a <b>Tríplice Entente</b>.</p>
      <p><b>Os Bálcãs.</b> À medida que o poder otomano declinava, as nações balcânicas se levantaram. O <b>Congresso de Berlim</b> (${M.BALKAN.berlin}) tornou independentes a Sérvia, Montenegro e a Romênia, reduziu a Bulgária que a Rússia havia criado e permitiu que a Áustria-Hungria ocupasse a Bósnia-Herzegovina. A anexação da Bósnia pela Áustria-Hungria (${M.BALKAN.bosnia}) enfureceu a Sérvia, que olhava para a Rússia; nas <b>Guerras dos Bálcãs</b> (${M.BALKAN.first}–${M.BALKAN.second}), os Estados balcânicos tomaram quase todas as terras europeias dos otomanos e depois brigaram pelos despojos. Uma Sérvia maior ficou ao lado de uma Áustria-Hungria temerosa, cada uma apoiada por uma grande potência.</p>
      <p>A figura é o mesmo mapa, ${M.ALLY.from}–${M.ALLY.to}: ${red('red')} a Alemanha e as potências aliadas a ela em cada ano, ${blue('blue')} a Entente, em cinza uma potência isolada ou sem compromisso. Observe a Rússia mudar de lado em 1890–1894, e a França e a Grã-Bretanha deixarem o isolamento.</p>`,
    cam: { target: [ST.uni + 2, 0, 0.6], az: 0, el: 64, dist: 64 }, lit: 'triple', look: { ally: 1 }, scene: 'ally',
    fig: "As alianças, 1871–1914",
  },
  {
    kicker: '7.4', title: "Darwinismo, Darwinismo Social", sub: "a seleção natural e seu mau uso",
    body: `
      <p class="lede">Charles Darwin deu uma explicação científica e material de como os seres vivos mudam e de como os seres humanos surgiram; outros a transformaram, contra boa parte do que ele escreveu, em justificativa para o racismo, a guerra e o império.</p>
      <p><b>A teoria.</b> Na viagem do HMS <i>Beagle</i> (${M.TREE.beagle[0]}–${M.TREE.beagle[1]}), Darwin coletou fósseis e espécies, entre elas os tentilhões e as tartarugas de Galápagos; em ${M.TREE.notebook} ele esboçou em seu caderno uma árvore ramificada de descendência. Lendo Malthus sobre a população, percebeu que nascem mais criaturas do que podem sobreviver: as que têm variações adequadas ao ambiente vivem para se reproduzir e as transmitem. Ao longo de eras, essa <b>seleção natural</b> forma novas espécies. Quando Alfred Russel Wallace chegou à mesma ideia, seus trabalhos foram lidos juntos (${M.TREE.wallace}), e Darwin publicou <i>A Origem das Espécies</i> em ${M.TREE.origin}. <i>A Descendência do Homem</i> (${M.TREE.descent}) pôs os seres humanos na mesma árvore.</p>
      <blockquote>“Há grandeza nessa visão da vida, com seus vários poderes, tendo sido originalmente insuflada em poucas formas ou em uma só; e, enquanto este planeta continuou girando de acordo com a lei fixa da gravidade, de um começo tão simples inúmeras formas, as mais belas e as mais maravilhosas, evoluíram e continuam a evoluir.”<br>— Charles Darwin, <i>A Origem das Espécies</i>, ${M.TREE.origin}</blockquote>
      <p><b>A reação.</b> A teoria dispensava um criador e tornava a Terra muito mais velha do que uma leitura literal do Gênesis admitia. Muitos clérigos a atacaram (o bispo Samuel Wilberforce debateu com Thomas Huxley, o “buldogue de Darwin”, em Oxford em 1860); outros cristãos fizeram as pazes com ela. Ela reforçou a crença de que a ciência, e não a revelação, explica a natureza (7.5).</p>
      <p><b>Darwinismo social.</b> <b>Herbert Spencer</b>, que cunhou a expressão “sobrevivência dos mais aptos” (${M.TREE.spencer}), e outros aplicaram a luta e a seleção às sociedades humanas. Os darwinistas sociais sustentavam que a competição entre indivíduos, nações e raças era natural e boa: os pobres eram “inaptos”, de modo que a assistência só enfraquecia a raça; as nações fortes deviam dominar as fracas; a guerra era um teste de aptidão nacional. O primo de Darwin, Francis Galton, cunhou a palavra <b>eugenia</b> (${M.TREE.galton}), a ideia de melhorar uma população controlando quem tem filhos. Essas ideias alimentaram o racialismo, o antissemitismo (7.2) e as alegações de superioridade cultural e racial que justificavam o império (7.6).</p>
      <table class="data">
        <tr><th>A ciência de Darwin</th><th>Darwinismo social</th></tr>
        <tr><td>descreve como as espécies mudam ao longo das gerações</td><td>prescreve como as sociedades devem se comportar</td></tr>
        <tr><td>aptidão: deixar descendentes em um dado ambiente</td><td>aptidão: riqueza, poder, “raça”</td></tr>
        <tr><td>evidências: fósseis, cruzamentos, geografia das espécies</td><td>analogia, com poucas evidências</td></tr>
      </table>
      <p><b>Lendo uma fonte.</b> Uma charge ou um discurso darwinista social diz o que seu autor queria que os leitores acreditassem sobre competição, classe ou raça, e é uma boa evidência das atitudes da época; é uma evidência fraca sobre biologia.</p>
      <p>A figura é uma árvore de descendência que cresce nível por nível: ramos de tinta, ${red('red')} uma linha do ancestral comum até uma espécie viva, em cinza as linhas que se extinguiram; ao lado, o livro de Darwin e o de Spencer.</p>`,
    cam: { target: [ST.tree + 2.5, 3.6, 0], az: 0, el: 12, dist: 48 }, lit: 'lineage', look: {}, scene: 'tree',
    fig: "A árvore da vida",
  },
  {
    kicker: '7.5', title: "A Era do Progresso e a Modernidade", sub: "o positivismo, depois o irracional e o relativo",
    body: `
      <p class="lede">Durante a maior parte do século, os europeus instruídos confiaram na razão e na ciência para explicar a natureza e melhorar a sociedade. Por volta de 1900, filósofos, um psicólogo e físicos começaram a sustentar que os seres humanos eram movidos pelo irracional e que nem mesmo a física dava uma imagem fixa e objetiva do mundo: era o começo do <b>modernismo</b>.</p>
      <p><b>Positivismo e progresso.</b> O <i>Curso de Filosofia Positiva</i> (1830–1842), de <b>Auguste Comte</b>, ensinava que o conhecimento passa por estágios religioso e filosófico até um estágio final, científico (“positivo”), e que uma ciência da sociedade, que ele chamou de sociologia, poderia descobrir suas leis. A teoria dos germes (Louis Pasteur, década de 1860), a cirurgia antisséptica (Joseph Lister, ${M.SCIENCE.lister}), a tabela periódica, a eletricidade e o aço pareciam prová-lo. Karl Marx chamou seu socialismo de científico; os romancistas realistas estudavam a sociedade como cientistas (7.8).</p>
      <p><b>O irracional.</b> Pensadores posteriores destacaram o impulso, a vontade e a luta acima da razão:</p>
      <table class="data">
        <tr><th>ano</th><th>quem</th><th>ideia</th></tr>
        ${M.IDEAS.filter(d => d.side === 'new').map(d => `<tr><td>${Math.floor(d.y)}</td><td>${d.who}</td><td>${d.what}</td></tr>`).join('')}
      </table>
      <p><b>Friedrich Nietzsche</b> declarou que “Deus está morto”, atacou a moral cristã e a moral burguesa como servis e elogiou a vontade de poder e o “super-homem” que criaria seus próprios valores. <b>Henri Bergson</b> valorizou a intuição e uma força vital acima da análise. <b>Georges Sorel</b> sustentou que os trabalhadores precisavam de um mito, a greve geral, e da violência para se mover, não de programas racionais. Tais ideias alimentaram a crença de que o conflito e a luta levavam ao progresso.</p>
      <p><b>Freud.</b> O médico vienense <b>Sigmund Freud</b>, em <i>A Interpretação dos Sonhos</i> (datada de 1900), descreveu uma mente em grande parte oculta de si mesma: desejos e lembranças inconscientes, muitos sexuais e da infância, lutam com o eu consciente e com a consciência moral, e afloram em sonhos, lapsos e neuroses. A psicanálise tornou o irracional parte da natureza humana.</p>
      <p><b>A nova física.</b> As leis de Newton haviam retratado o universo como um mecanismo de relógio, com espaço e tempo absolutos e matéria que podia ser medida com exatidão. Os raios X (${M.SCIENCE.xrays}) e a radioatividade (Becquerel, ${M.SCIENCE.becquerel}; Marie e Pierre Curie) mostraram que os átomos não eram sólidos nem imutáveis; <b>Max Planck</b> propôs (1900) que a energia vem em pacotes, os quanta, o início da <b>mecânica quântica</b>; a relatividade restrita de <b>Albert Einstein</b> (${idea('einstein').y}) tornou o tempo e o espaço relativos ao observador. A física newtoniana continuava funcionando para as coisas do dia a dia, mas deixou de ser a descrição final e objetiva da natureza.</p>
      <p>A figura: ${red('red')} o mecanismo de relógio de Newton, um planetário cujas órbitas começam a oscilar ao fim do século, e ${blue('blue')} a superfície da mente de Freud, quase toda abaixo; na linha, cada ideia sobe em seu ano, ${red('red')} as confiantes, ${blue('blue')} as perturbadoras.</p>`,
    cam: { target: [ST.mod + 0.5, 0.8, 1.2], az: 0, el: 22, dist: 50 }, lit: 'orrery', look: {}, scene: 'mod',
    fig: "Da certeza à dúvida",
  },
  {
    kicker: '7.6', title: "Novo Imperialismo: Motivações e Métodos", sub: "por que a Europa conquistou e como pôde fazê-lo",
    body: `
      <p class="lede">A partir de cerca de 1870, as potências europeias tomaram a maior parte da África e grande parte da Ásia numa explosão de conquistas, o <b>Novo Imperialismo</b>. Queriam mercados, matérias-primas e prestígio; diziam a si mesmas que era um dever civilizador; e novas armas, navios e remédios o tornaram barato.</p>
      <p><b>Motivos.</b></p>
      <table class="data">
        <tr><th>motivo</th><th>por exemplo</th></tr>
        <tr><td>econômico: matérias-primas, mercados, investimento</td><td>borracha, óleo de palma, algodão, cobre, ouro e diamantes; escoadouros para produtos industriais e capitais</td></tr>
        <tr><td>estratégico e de rivalidade nacional</td><td>a Grã-Bretanha protegendo a rota para a Índia (Egito, Suez, o Cabo); a França recuperando prestígio depois de 1871; a Alemanha e a Itália querendo colônias como convém às grandes potências; entrepostos de carvão para as marinhas a vapor</td></tr>
        <tr><td>superioridade cultural e racial</td><td>a <i>mission civilisatrice</i> francesa; “O Fardo do Homem Branco” (1899), de Kipling; o darwinismo social; os missionários</td></tr>
      </table>
      <p>Na <b>Conferência de Berlim</b> (${M.BERLIN_CONF.from}–${M.BERLIN_CONF.to}), convocada por Bismarck, ${M.BERLIN_CONF.powers} Estados, e nenhum africano, estabeleceram regras para reivindicar a África: uma reivindicação exigia “ocupação efetiva”. Cerca de ${M.AFR.share1870}% da África estava sob domínio europeu em 1870 e cerca de ${M.AFR.share1914}% em 1914. Enquanto isso, as colônias mais antigas da Europa nas Américas haviam se libertado politicamente, mas não economicamente: a América Latina continuava vendendo matérias-primas à Grã-Bretanha e tomando dinheiro emprestado dela.</p>
      <table class="data">
        <tr><th>ano</th>${M.LANDSHARE.map(([y]) => `<th>${y}</th>`).join('')}</tr>
        <tr><td>terras controladas pelos europeus e seus descendentes</td>${M.LANDSHARE.map(([, p]) => `<td>${p}%</td>`).join('')}</tr>
      </table>
      <p>(Números de D. K. Fieldhouse, citados por Daniel Headrick; incluem as Américas.)</p>
      <p><b>Métodos: as armas.</b> A bala Minié (${M.TECH.minie}), um projétil para mosquetes de cano raiado; os fuzis de retrocarga, rápidos de carregar deitado; e a <b>metralhadora Maxim</b> (${M.TECH.maxim}), a primeira totalmente automática. Em Omdurman, no Sudão (${M.OMDURMAN.y}), cerca de ${n(M.OMDURMAN.sudaneseDead[0])}–${n(M.OMDURMAN.sudaneseDead[1])} sudaneses foram mortos (as estimativas variam), contra cerca de ${M.OMDURMAN.britishDead} mortos britânicos e egípcios.</p>
      <p><b>Comunicação e transporte.</b> Navios a vapor e canhoneiras fluviais levaram tropas para o interior; o Canal de Suez (${M.TECH.suez}) encurtou a viagem à Índia; as ferrovias abriram os interiores; o telégrafo permitiu que Londres e Paris comandassem colônias distantes em horas; a fotografia levou imagens do império para casa.</p>
      <p><b>Medicina.</b> O <b>quinino</b> (isolado em ${M.TECH.quinine}) protegeu os europeus da malária, de modo que a África tropical deixou de ser “o túmulo do homem branco”; a teoria dos germes de Pasteur, os antissépticos, a anestesia e as obras de saúde pública reduziram as mortes nas cidades coloniais e nos exércitos.</p>
      <p>A figura é a partilha, casa por casa, ${M.AFR.from}–${M.AFR.to}: ${red('red')} domínio britânico, ${blue('blue')} francês, em cinza as outras potências (o rei da Bélgica, a Alemanha, Portugal, a Itália, a Espanha); em papel, a Etiópia e a Libéria, ainda independentes em 1914.</p>`,
    cam: { target: [ST.afr, 0, 0.6], az: 0, el: 64, dist: 74 }, lit: 'britain', look: {}, scene: 'afr',
    fig: "A partilha da África, 1870–1914",
  },
  {
    kicker: '7.7', title: "Efeitos Globais do Imperialismo", sub: "rivalidade, debate e resistência",
    body: `
      <p class="lede">O império mudou a Europa tanto quanto as terras que governou: tensionou as alianças, dividiu a opinião em casa, mudou o que os artistas pintavam e provocou uma resistência que, por volta de 1914, se transformava em nacionalismo moderno.</p>
      <p><b>Tensões diplomáticas.</b> A rivalidade colonial levou as potências à beira da guerra repetidas vezes. Em <b>Fachoda</b>, no Alto Nilo (${ans('fashoda').y}), um exército britânico encontrou uma pequena força francesa; a França recuou e depois escolheu a amizade com a Grã-Bretanha (1904). Nas <b>crises marroquinas</b>, a Alemanha tentou romper essa amizade: Guilherme II desembarcou em Tânger (${ans('tangier').y}) para apoiar a independência do Marrocos, mas na Conferência de Algeciras (1906) só a Áustria-Hungria apoiou a Alemanha; quando uma canhoneira alemã chegou a Agadir (${ans('agadir').y}), a Grã-Bretanha ficou de novo ao lado da França. Cada crise estreitou a Entente e aprofundou o medo alemão de cerco.</p>
      <p><b>Debate em casa.</b> O imperialismo era popular entre as ligas nacionalistas, como a Liga Pan-Germânica (${M.DEBATE.panGerman}), e na imprensa barata; outros o atacaram. O economista britânico <b>J. A. Hobson</b> (<i>Imperialism: A Study</i>, ${M.DEBATE.hobson}) argumentou que o império servia aos investidores, não à nação; <b>Lênin</b> (<i>Imperialismo, Fase Superior do Capitalismo</i>, ${M.DEBATE.lenin}) o chamou de última etapa do capitalismo. A <b>Associação para a Reforma do Congo</b> (${M.DEBATE.congoReform}) denunciou o trabalho forçado e as mutilações no Congo do rei Leopoldo II, e a Bélgica tomou a colônia dele em 1908. A Guerra dos Bôeres (${M.DEBATE.boer[0]}–${M.DEBATE.boer[1]}), com seus campos de concentração, abalou a confiança britânica.</p>
      <p><b>Cultura.</b> O contato com outros povos mudou a arte europeia: as gravuras japonesas inspiraram os impressionistas e Van Gogh, Gauguin pintou o Taiti e as máscaras africanas moldaram o cubismo de Picasso (7.8). Exposições e romances como <i>Coração das Trevas</i> (1899), de Conrad, levaram o império para casa.</p>
      <p><b>Respostas ao império.</b></p>
      <table class="data">
        <tr><th>ano</th><th>onde</th><th>o quê</th></tr>
        ${M.ANSWERS.filter(a => a.kind === 'resist').map(a => `<tr><td>${a.y}</td><td>${a.name}</td><td>${a.text}</td></tr>`).join('')}
      </table>
      <p>Sobretudo à medida que os não europeus aprendiam as ideias ocidentais de liberdade e de nação, voltaram-nas contra seus governantes: o Congresso Nacional Indiano (${ans('congress').y}) pressionou por autogoverno; o Japão modernizou sua economia, seu exército e seu governo depois da <b>Restauração Meiji</b> (${ans('meiji').y}), derrotou a China (1895) e a Rússia (1905) e mostrou que um Estado não europeu podia igualar-se às potências.</p>
      <p>A figura é o mundo em 1914: ${red('red')} domínio britânico, ${blue('blue')} francês, em cinza as outras potências europeias; marcadores de tinta sobem nas respostas ao império, os de papel nas crises entre as potências.</p>`,
    cam: { target: [ST.emp, 0, 0.4], az: 0, el: 76, dist: 82 }, lit: 'answers', look: {}, scene: 'emp',
    fig: "Os impérios europeus em 1914",
  },
  {
    kicker: '7.8', title: "Cultura e Artes no Século 19", sub: "Romantismo, Realismo, arte moderna",
    body: `
      <p class="lede">A arte do século 19 oscilou entre o sentimento e o fato: os românticos romperam com as regras clássicas para pintar a emoção, a natureza e as nações; os realistas mostraram as pessoas comuns e os problemas sociais; e os artistas modernos abandonaram a representação, muitas vezes para indignação do público.</p>
      <p>O <b>Romantismo</b> (cerca de 1800–1850) rejeitou a razão fria do Iluminismo e as regras do Neoclassicismo em favor da emoção, da intuição, da natureza, do indivíduo, do sobrenatural e do passado nacional. Pintores: <i>O Três de Maio de 1808</i>, de Francisco Goya (${M.ARTS.goya}); as figuras solitárias de Caspar David Friedrich diante de vastas paisagens (<i>O Caminhante sobre o Mar de Névoa</i>, cerca de ${M.ARTS.wanderer}); as tempestades e o vapor de J. M. W. Turner; o campo de John Constable (<i>A Carroça de Feno</i>, ${M.ARTS.hayWain}); <i>A Liberdade Guiando o Povo</i>, de Eugène Delacroix (${M.ARTS.liberty}). Compositores esticaram as formas clássicas para expressar o sentimento e a nação: a Nona Sinfonia de Beethoven (${M.ARTS.ninth}), as mazurcas polonesas de Chopin, as óperas de Wagner sobre mitos alemães, Tchaikovsky. Escritores reagiram às revoluções francesa e industrial: Wordsworth e Coleridge (<i>Lyrical Ballads</i>, ${M.ARTS.lyrical}), Goethe, Byron (que morreu pela independência grega), Percy Shelley, Keats, <i>Frankenstein</i> de Mary Shelley (${M.ARTS.frankenstein}), um alerta contra a ciência sem freios, e Victor Hugo.</p>
      <p>O <b>Realismo</b> (cerca de 1840–1880) seguiu-se aos fracassos de 1848 e ao avanço da ciência e da indústria: artistas e escritores se propuseram a retratar a vida como era, em especial a dos operários e camponeses, e a expor os problemas sociais. <i>Os Quebradores de Pedra</i>, de Gustave Courbet (${M.ARTS.stoneBreakers}); <i>As Respigadoras</i>, de Jean-François Millet (${M.ARTS.gleaners}); as caricaturas de políticos e advogados de Honoré Daumier; os romances de Balzac, Charles Dickens (<i>Tempos Difíceis</i>, ${M.ARTS.hardTimes}), George Eliot (Mary Ann Evans), Dostoiévski (<i>Crime e Castigo</i>, ${M.ARTS.crime}), Tolstói (<i>Guerra e Paz</i>, ${M.ARTS.war}), Thomas Hardy e Émile Zola, cujo <i>Germinal</i> (${M.ARTS.germinal}) trata de uma greve de mineiros de carvão.</p>
      <p>A <b>arte moderna</b> passou do representativo ao subjetivo, abstrato e expressivo:</p>
      <table class="data">
        <tr><th>movimento</th><th>artistas</th><th>a novidade</th></tr>
        <tr><td>Impressionismo (primeira exposição em ${M.ARTS.firstShow})</td><td>Claude Monet, Edgar Degas</td><td>a luz e o momento passageiro, em pinceladas rápidas e visíveis, muitas vezes ao ar livre; o nome zombava de <i>Impressão, Nascer do Sol</i>, de Monet (${M.ARTS.sunrise})</td></tr>
        <tr><td>Pós-Impressionismo</td><td>Paul Cézanne, Vincent van Gogh</td><td>estrutura e emoção: as formas sólidas de Cézanne, as cores em redemoinho de Van Gogh (<i>A Noite Estrelada</i>, ${M.ARTS.starry})</td></tr>
        <tr><td>Fauvismo (${M.ARTS.fauves})</td><td>Henri Matisse</td><td>cor pura e antinatural para expressar</td></tr>
        <tr><td>Cubismo (a partir de ${M.ARTS.demoiselles})</td><td>Pablo Picasso, Georges Braque</td><td>objetos decompostos em facetas, vistos de vários lados ao mesmo tempo</td></tr>
      </table>
      <p>Muitos públicos acreditavam que a arte devia mostrar valores comuns e idealizados, como a beleza e o patriotismo, e se sentiram provocados: os críticos zombaram dos impressionistas, e a estreia de <i>A Sagração da Primavera</i>, de Stravinsky, em Paris (${M.ARTS.rite}) terminou em tumulto.</p>
      <p>A figura: quatro cavaletes pintados um após o outro, uma tela romântica, uma realista, uma impressionista e uma cubista, ${red('red')} em cada uma a coisa de que trata.</p>`,
    cam: { target: [ST.art, 1.9, 0], az: 0, el: 10, dist: 49 }, lit: 'monet', look: {}, scene: 'art',
    fig: "Quatro cavaletes",
  },
  {
    kicker: '7.9', title: "Causalidade nas Perspectivas e nos Desenvolvimentos Políticos do Século 19", sub: "o nacionalismo, o império e o caminho para 1914",
    body: `
      <p class="lede">Explicar a causalidade é distinguir as causas principais das secundárias e seguir os efeitos até os seus próprios efeitos. A Unidade 7 pergunta como os movimentos nacionalistas e imperialistas afetaram a estabilidade da Europa e do mundo: na maior parte, minando-a.</p>
      <table class="data">
        <tr><th>causa</th><th>efeito</th></tr>
        <tr><td>a repressão de liberais e nacionalistas pela ordem de Viena</td><td>as revoluções de 1820, 1830 e 1848</td></tr>
        <tr><td>o fracasso de 1848; o fim do Concerto Europeu pela Guerra da Crimeia</td><td>a unificação pela Realpolitik: Cavour, Garibaldi, Bismarck</td></tr>
        <tr><td>uma Alemanha unida e industrial</td><td>um novo equilíbrio de poder; as alianças de Bismarck para isolar a França</td></tr>
        <tr><td>a demissão de Bismarck (1890), a marinha alemã e a <i>Weltpolitik</i></td><td>a Aliança Franco-Russa, a Entente Cordiale, a Tríplice Entente</td></tr>
        <tr><td>indústria, nacionalismo, darwinismo social, nova tecnologia</td><td>o Novo Imperialismo; as crises coloniais (Fachoda, Marrocos)</td></tr>
        <tr><td>o declínio otomano e o nacionalismo balcânico</td><td>as crises de 1878, 1908, 1912–1913 e Sarajevo, 1914</td></tr>
        <tr><td>Darwin, a nova física, Freud, Nietzsche</td><td>dúvida sobre a razão e o conhecimento objetivo: o modernismo</td></tr>
      </table>
      <p><b>Pesando as causas.</b> O nacionalismo construiu e destruiu Estados: uniu a Itália e a Alemanha, mas ameaçou a Áustria-Hungria e o Império Otomano de dissolução. O imperialismo exportou as rivalidades europeias, mas, por algum tempo, também lhes deu uma válvula de escape longe da Europa; depois de 1900, as crises no exterior voltaram a influenciar as alianças em casa. O sistema de alianças tinha o objetivo de dissuadir a guerra; em 1914, significava que uma briga entre a Áustria-Hungria e a Sérvia podia arrastar todas as grandes potências.</p>
      <p><b>Continuidade e mudança.</b> O equilíbrio de poder, a monarquia dinástica e a diplomacia entre grandes potências duraram de 1815 a 1914; o que mudou foi a força da política de massas, do nacionalismo e do poderio industrial por trás deles.</p>
      <p>A figura é o século em uma só linha: cada evento sobe em seu ano, em sua fileira, ${red('red')} nações e unificação, ${blue('blue')} alianças e império, em cinza ideias e artes, e arcos ligam causas a efeitos.</p>`,
    cam: { target: [ST.cause - 1.2, 0.6, -3.4], az: 0, el: 58, dist: 112 }, lit: 'causes', look: {}, scene: 'cause',
    fig: "O século em uma só linha",
  },
];

const ev = (y, list, f) => { const e = f(y); return e ? `${Math.floor(e.y)}: ${e.text}` : '—'; };
const latest = (pow, s) => { const y = M.afrYear(s.c), r = M.afrLatest(pow, y); return [['year', `${Math.round(y)}`], ['latest', r ? `${r.name} (${r.d0})` : '—']]; };
const step = (side, s) => { const y = M.uniYear(s.c), done = M.STEPS.filter(r => r.side === side && r.d0 <= y); return [['year', `${Math.floor(y)}`], ['latest', done.length ? done[done.length - 1].name : '—']]; };
const bloc = (k, s) => { const y = M.allyYear(s.c); return Object.entries(M.POWERS).filter(([p]) => M.blocOf(p, y) === k).map(([, p]) => p.name).join(', ') || 'none'; };

export const PLATES = {
  italy: { text: "Itália, unificada em torno do Reino da Sardenha (Piemonte): Lombardia (1859), ducados centrais (1860), o sul tomado por Garibaldi e as Marcas e a Úmbria (1860), Vêneto (1866), Roma (1870). A Saboia e Nice passaram à França em 1860.", facts: s => step('it', s) },
  germany: { text: "Alemanha, unificada em torno da Prússia: Schleswig-Holstein (1864), Hanôver e os Estados do norte anexados (1866), a Confederação da Alemanha do Norte (1867), os Estados do sul e a Alsácia-Lorena (1871).", facts: s => step('de', s) },
  austria: { text: "O Império Austríaco: derrotado pela França e pelo Piemonte em 1859 e pela Prússia em 1866, perdeu a Lombardia e o Vêneto e foi excluído da Alemanha; o Trentino e Trieste continuaram austríacos (a “Itália irredenta”).", facts: () => [["Solferino", '1859'], ["Königgrätz", '1866'], ["Compromisso", `${M.NATS.ausgleich}`]] },
  uniplaces: { text: "Turim, capital do Piemonte; Marsala, onde desembarcaram os Mil; Roma; Berlim; Königgrätz (1866); Sedan, onde Napoleão III se rendeu (1870).", facts: s => [['latest', ev(M.uniYear(s.c), M.UNI_EVENTS, M.uniEvent)]] },
  triple: { text: "A Alemanha e seus parceiros: a Liga dos Três Imperadores de Bismarck (1873), a Aliança Dupla (1879), a Tríplice Aliança (1882) e o Tratado de Resseguro (1887); depois de 1890, a Tríplice Aliança de Alemanha, Áustria-Hungria e Itália.", facts: s => [['year', `${Math.floor(M.allyYear(s.c))}`], ["aliada da Alemanha", bloc('red', s)]] },
  entente: { text: "A Entente: a Aliança Franco-Russa (1894), a Entente Cordiale (1904), a Convenção Anglo-Russa (1907).", facts: s => [['year', `${Math.floor(M.allyYear(s.c))}`], ["a Entente", bloc('blue', s)]] },
  isolated: { text: "Potências sem parceiro: a França, isolada por Bismarck até 1894; a Grã-Bretanha, em “esplêndido isolamento” até 1904; a Rússia, deixada à deriva em 1890.", facts: s => [['year', `${Math.floor(M.allyYear(s.c))}`], ['isolated', bloc('dark', s)]] },
  crises: { text: "O Congresso de Berlim (1878), a primeira crise marroquina em Tânger (1905), a anexação da Bósnia (1908), as Guerras dos Bálcãs (1912–1913) e o assassinato em Sarajevo (1914).", facts: s => [['latest', ev(M.allyYear(s.c), M.ALLY_EVENTS, M.allyEvent)]] },
  austria15: { text: "O Império Austríaco de 1815: alemães, magiares, tchecos, poloneses, italianos, eslavos do sul e outros sob uma só dinastia, razão pela qual Metternich temia sobretudo o nacionalismo.", facts: () => [['chancellor', "Metternich, até 1848"], ["Decretos de Karlsbad", `${M.VIENNA.carlsbad}`]] },
  greatpowers: { text: "As outras grandes potências do Concerto: Grã-Bretanha, França (readmitida em 1818), Prússia e Rússia.", facts: () => [["Congresso de Viena", `${M.VIENNA.from}–${M.VIENNA.to}`]] },
  ottoman: { text: "O Império Otomano em declínio: a Grécia conquistou a independência em 1830, a Sérvia e os principados romenos a autonomia; sua fraqueza, a “Questão do Oriente”, atraiu as potências.", facts: () => [['Greece', "independente em 1830"]] },
  revolts: { text: "Levantes contra a ordem de Viena: 1820–1825 (Espanha, Nápoles, Grécia, os decembristas), 1830 (Paris, Bruxelas, Varsóvia), 1848–1849 (em toda a Europa Central).", facts: s => { const r = M.ctxEvent(M.ctxYear(s.c)); return r ? [[`${Math.floor(r.y)}`, r.name], ['', r.text]] : [['from', `${M.CTX.from}`]]; } },
  crimea: { text: `A Guerra da Crimeia (${M.CRIMEA.from}–${M.CRIMEA.to}): a Rússia contra os otomanos, a Grã-Bretanha e a França, e o Piemonte a partir de ${M.CRIMEA.piedmont}; Sebastopol caiu após um longo cerco. Ela pôs fim ao Concerto Europeu.`, facts: () => [['treaty', M.CRIMEA.treaty]] },
  romantic: { text: "Nacionalismo romântico: a nação como espírito vivo, encontrado nos contos populares, nas canções e na língua. Os Discursos de Fichte (1807–1808); os contos dos Grimm (1812).", facts: () => [["Grimm", `${M.NATS.grimm}`]] },
  liberal: { text: "Nacionalismo liberal: nações livres sob constituições, com parlamentos eleitos e direitos. Mazzini fundou a Jovem Itália em 1831.", facts: () => [["Jovem Itália", `${M.NATS.mazzini}`]] },
  state: { text: "Nacionalismo conservador: Napoleão III, Cavour e Bismarck usaram plebiscitos, eleições e guerra para fortalecer o Estado, unindo pequenos Estados sob uma só coroa.", facts: () => [['Italy', `${M.ITALY.kingdom}`], ['Germany', `${M.GERMANY.empire}`]] },
  racial: { text: "Nacionalismo racial e chauvinismo: a nação como uma raça com inimigos internos; o novo antissemitismo de Stoecker e Lueger; o caso Dreyfus (1894–1906).", facts: () => [["Dreyfus condenado", `${M.NATS.dreyfus}`], ['“J’accuse…!”', `${M.NATS.zola}`]] },
  zion: { text: "Sionismo: nacionalismo judaico, em resposta ao antissemitismo. O Estado Judeu, de Herzl (1896); o Primeiro Congresso Sionista, na Basileia (1897).", facts: () => [["O Estado Judeu", `${M.NATS.herzl}`], ["Basileia", `${M.NATS.basel}`]] },
  langs: { text: "As línguas da Áustria-Hungria no censo de 1910, em porcentagem de toda a sua população. O Compromisso de 1867 dividiu o poder entre os falantes de alemão e de húngaro, juntos menos da metade.", facts: () => M.AH1910.langs.slice(0, 5).map(([k]) => [k, `${lang(k)}%`]) },
  tree: { text: "A árvore de Darwin: toda espécie descende, com modificação, de ancestrais comuns; a seleção natural conserva as variações adequadas a cada ambiente.", facts: () => [["esboço do caderno", `${M.TREE.notebook}`], ["Origem", `${M.TREE.origin}`]] },
  lineage: { text: "Uma linha de descendência, do ancestral comum até uma espécie viva. A Descendência do Homem (1871) pôs os seres humanos na mesma árvore.", facts: () => [["Descendência do Homem", `${M.TREE.descent}`]] },
  extinct: { text: "Linhas que se extinguiram: a maioria das espécies que já existiram está extinta, conhecida por fósseis.", facts: () => [['evidence', "fósseis, cruzamentos, geografia das espécies"]] },
  origin: { text: "A Origem das Espécies (1859): a seleção natural, com as evidências dos fósseis, dos cruzamentos e de Galápagos.", facts: () => [["Beagle", `${M.TREE.beagle[0]}–${M.TREE.beagle[1]}`], ["com Wallace", `${M.TREE.wallace}`]] },
  spencer: { text: "Darwinismo social: a “sobrevivência dos mais aptos” de Herbert Spencer, aplicada a classes, nações e raças; a eugenia de Galton.", facts: () => [["Spencer", `${M.TREE.spencer}`], ['eugenics', `${M.TREE.galton}`]] },
  orrery: { text: "O universo-relógio: as leis de Newton, espaço e tempo absolutos, como os positivistas confiavam nelas. Os quanta (1900) e a relatividade (1905) o abalaram.", facts: s => { const d = M.ideaNow(M.modYear(s.c)); return [['year', `${Math.floor(M.modYear(s.c))}`], ['latest', d ? `${d.who}` : '—']]; } },
  mind: { text: "A mente de Freud, na imagem comum dela: o consciente um pouco acima da superfície, o inconsciente, desejos e lembranças, quase todo abaixo.", facts: () => [["A Interpretação dos Sonhos", "1900 (publicado no fim de 1899)"]] },
  ideas: { text: "Da certeza à dúvida: Comte, Darwin e Marx; depois Nietzsche, Freud, Planck, Einstein, Bergson e Sorel.", facts: () => M.IDEAS.map(d => [`${Math.floor(d.y)}`, d.who]) },
  britain: { text: "O império africano da Grã-Bretanha: o Egito (ocupado em 1882) e o Sudão, a África Oriental, o Cabo e as repúblicas bôeres, as Rodésias, e a Nigéria, a Costa do Ouro, Serra Leoa e a Gâmbia.", facts: s => latest('br', s) },
  france: { text: "O da França: a Argélia (desde 1830), a Tunísia e o Marrocos; a África Ocidental e a África Equatorial Francesas; Madagascar.", facts: s => latest('fr', s) },
  others: { text: "As outras potências: o Estado Livre do Congo de Leopoldo II (da Bélgica a partir de 1908); o Togo, Camarões, o Sudoeste Africano e a África Oriental da Alemanha; Angola, Moçambique e a Guiné de Portugal; a Eritreia, a Somália e a Líbia da Itália; o Saara e a Guiné da Espanha.", facts: s => latest('ot', s) },
  independent: { text: "A Etiópia e a Libéria, os dois Estados africanos ainda independentes em 1914. A Etiópia derrotou a Itália em Adwa, em 1896.", facts: () => [["Adwa", '1896'], ["Libéria", "independente em 1847"]] },
  afrplaces: { text: "O Canal de Suez (1869); Adwa (1896); Omdurman (1898), onde metralhadoras ceifaram o exército mahdista; Fachoda (1898), onde a Grã-Bretanha e a França se enfrentaram.", facts: s => [['latest', ev(M.afrYear(s.c), M.AFR_EVENTS, M.afrEvent)]] },
  britemp: { text: "O Império Britânico em 1914: a Índia, os domínios (Canadá, Austrália, Nova Zelândia, África do Sul) e colônias na África e na Ásia.", facts: () => [["Índia", "Governo da Coroa desde 1858"]] },
  fremp: { text: "O Império Francês em 1914: a África do Norte e Ocidental, a África Equatorial, Madagascar e a Indochina, o segundo maior.", facts: () => [["Indochina", '1887']] },
  otemp: { text: "Os outros impérios europeus: o Congo Belga; a África Alemã e a Nova Guiné; as Índias Orientais Holandesas; Angola e Moçambique portugueses; a Líbia, a Eritreia e a Somália italianas; o Saara espanhol.", facts: () => [["Índias Orientais Holandesas", "o mais rico deles"]] },
  europe14: { text: "As potências imperiais da Europa em casa.", facts: () => [["parcela das terras do mundo", `${share(1914)}% (com as Américas)`]] },
  answers: { text: "Respostas ao império: a revolta (os sipaios, os zulus, os boxers), a derrota de um invasor (Adwa), a modernização (o Japão Meiji) e o nacionalismo (o Congresso Nacional Indiano).", facts: s => { const a = M.answerNow(M.empYear(s.c)); return a ? [[`${a.y}`, a.name], ['', a.text]] : [['from', `${M.EMP.from}`]]; } },
  crises7: { text: "Crises entre as potências por causa do império: Fachoda (1898), Tânger (1905), Agadir (1911).", facts: () => M.ANSWERS.filter(a => a.kind === 'crisis').map(a => [a.name, `${a.y}`]) },
  friedrich: { text: "Romantismo: o caminhante solitário de Friedrich sobre um mar de névoa, a natureza vasta e o indivíduo pequeno.", facts: () => [['when', M.EASELS[0].when]] },
  millet: { text: "Realismo: As Respigadoras de Millet (1857), três mulheres pobres recolhendo o que a colheita deixou.", facts: () => [['when', M.EASELS[1].when]] },
  monet: { text: "Impressionismo: Impressão, Nascer do Sol, de Monet (1872), o porto de Le Havre em rápidas manchas de cor; deu nome ao movimento.", facts: () => [["primeira exposição", `${M.ARTS.firstShow}`]] },
  picasso: { text: "Cubismo: uma figura decomposta em facetas, vista de vários lados ao mesmo tempo.", facts: () => [["As Senhoritas de Avignon", `${M.ARTS.demoiselles}`]] },
  line: { text: `O século em uma só linha, ${M.CAUSE.from}–${M.CAUSE.to}.`, facts: s => [['year', `${Math.floor(M.causeYear(s.c))}`]] },
  row0: { text: "Nações e unificação: Viena, as revoluções, a Guerra da Crimeia, a unificação, os Bálcãs.", facts: () => M.EVENTS.filter(e => e.row === 0).map(e => [`${e.y}`, e.name]) },
  row1: { text: "Alianças e império: os blocos, a Conferência de Berlim, as crises coloniais.", facts: () => M.EVENTS.filter(e => e.row === 1).map(e => [`${e.y}`, e.name]) },
  row2: { text: "Ideias e artes: Darwin, Spencer, os impressionistas, Freud e Planck.", facts: () => M.EVENTS.filter(e => e.row === 2).map(e => [`${e.y}`, e.name]) },
  causes: { text: "Cada arco liga uma causa ao seu efeito: Viena às revoluções e à Guerra da Crimeia, a Guerra da Crimeia à unificação, a Alemanha às alianças e à Conferência de Berlim, Fachoda à Entente, a Bósnia às Guerras dos Bálcãs e a Sarajevo.", facts: () => M.EVENTS.filter(e => e.cause >= 0).map(e => [M.EVENTS[e.cause].name, e.name]) },
};
