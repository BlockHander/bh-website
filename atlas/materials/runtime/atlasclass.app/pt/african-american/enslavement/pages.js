// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js. Quotations are from public-domain texts, each
// checked against the archive named in the comment beside it.
import * as M from './model.js';
import { ST } from './world.js';

const n = M.n, pct = x => `${Math.round(x * 100)}%`;
const T = M.TRADE, C1790 = M.CENSUS[0], C1860 = M.CENSUS.at(-1);
const flag = i => `${M.FLAGS[i][0]} (${(M.FLAGS[i][1] / 1e6).toFixed(1)} milhões)`;
const NOLOOK = { trade: 0, dom: 0, revolt: 0, maroon: 0, emig: 0, ugrr: 0 };
const look = k => ({ ...NOLOOK, [k]: 1 });

export const PAGES = [
  {
    kicker: '2.1–2.2', title: "Exploradores africanos e o tráfico de escravizados para os Estados Unidos", sub: "Unidade 2: Liberdade, escravização e resistência, do 16.º século a 1865",
    body: `
      <p class="lede">Os primeiros africanos nas Américas vieram em muitos papéis: como soldados da conquista, como trabalhadores escravizados e como trabalhadores qualificados livres. Em um século, o tráfico atlântico de escravizados fez dos africanos o maior grupo de pessoas a atravessar o oceano rumo às Américas, um comércio que durou mais de 350 anos.</p>
      <p><b>Africanos na conquista.</b> <b>Juan Garrido</b>, nascido no Reino do Congo, chegou à Espanha por Lisboa como homem livre e serviu nas forças espanholas; em ${M.GARRIDO.florida} navegou com a expedição de Juan Ponce de León à atual Flórida, o primeiro africano conhecido a chegar ao que viria a ser os Estados Unidos. Manteve sua liberdade guerreando na conquista dos povos indígenas. <b>Estevanico</b> (Esteban), um muçulmano escravizado de ${M.ESTEVANICO.from}, foi um dos quatro sobreviventes de uma expedição espanhola naufragada em ${M.ESTEVANICO.forced}; como curandeiro, guia e tradutor, atravessou o Texas e o Sudoeste, e foi morto pelos zunis, que resistiam aos espanhóis. A maioria dos africanos, porém, chegou como trabalhadores escravizados em minas e plantações, gerando lucro para os europeus.</p>
      <p><b>A escala.</b> Entre ${T.years[0]} e ${T.years[1]}, cerca de ${(T.embarked / 1e6).toFixed(1)} milhões de africanos foram forçados a embarcar em navios com destino às Américas, em cerca de ${n(T.voyages)} viagens conhecidas, e cerca de ${(T.landed / 1e6).toFixed(1)} milhões sobreviveram à travessia. Antes dos anos 1800, chegaram às Américas mais pessoas vindas da África do que de qualquer outro lugar. Os cinco maiores transportadores foram ${flag(0)}, ${flag(1)}, ${flag(2)}, ${flag(3)} e ${flag(4)}.</p>
      <p><b>Para os Estados Unidos.</b> Apenas cerca de ${pct(T.usShare)} dos sobreviventes, aproximadamente ${n(T.usArrived)} pessoas, foram levados diretamente da África ao que viria a ser os Estados Unidos; a maioria foi para o Brasil e o Caribe. ${pct(T.charleston)} dos que chegaram diretamente desembarcaram em <b>Charleston</b>, na Carolina do Sul, o centro do tráfico.</p>
      <table class="data">
        <tr><th>região da África</th><th>parcela das chegadas aos EUA</th></tr>
        ${M.REGIONS.map(r => `<tr><td>${r.name}</td><td>${r.share}%</td></tr>`).join('')}
      </table>
      <p>A Senegâmbia e a África Centro-Ocidental (Angola) juntas forneceram quase metade. Os cativos vinham de muitos povos, entre eles os <b>wolof</b>, <b>akan</b>, <b>igbo</b> e <b>iorubá</b>, e quase metade vinha de regiões onde se praticava o islamismo ou o cristianismo. O lugar onde cada grupo se estabeleceu moldou a mistura de línguas, práticas e crenças africanas em cada comunidade negra do Sul.</p>
      <p>A figura: as regiões elevadas em <span style="color:var(--red)">vermelho</span> conforme sua parcela das chegadas, as travessias até Charleston traçadas uma a uma e, em <span style="color:var(--blue)">azul</span>, o Brasil e o Caribe, onde desembarcou a maioria dos cativos.</p>
`,
    cam: { target: [ST.atl + 0.2, 0, 0.4], az: 0, el: 62, dist: 74 }, lit: 'crossings', look: look('trade'), scene: 'trade',
    fig: "O tráfico para o que viria a ser os Estados Unidos",
  },
  {
    kicker: '2.3–2.4', title: "A captura, a Passagem do Meio e a resistência no mar", sub: "a viagem em três partes e o navio negreiro",
    body: `
      <p class="lede">Captives endured a journey in three parts: capture and a march to the coast, the Middle Passage across the Atlantic, and a “final passage” to the place they would be made to work.</p>
      <table class="data">
        <tr><th>passage</th><th>what it meant</th></tr>
        ${M.JOURNEY.map(j => `<tr><td>${j.name}</td><td>${j.time}</td></tr>`).join('')}
      </table>
      <p><b>Africa.</b> The trade raised the reward for violence: rulers and raiders seized neighbors and war captives to sell, sometimes armed with guns bought from Europeans. Some coastal states grew rich on the trade while interior societies lived under constant threat of capture, and communities lost the people who would have led them, raised families and carried on their traditions.</p>
      <p><b>The Middle Passage</b> could last up to ${M.BROOKS.days} days. Captives were beaten, starved, raped and crowded below decks among disease; about ${pct(M.DIED)} of those embarked died on the way (${n(T.embarked)} embarked, ${n(T.landed)} landed, by SlaveVoyages’ estimates). <b>Olaudah Equiano</b>, describing his own crossing in 1789, recalled the hold’s stench and his despair: “I now wished for the last friend, death, to relieve me.” When he refused to eat, he was flogged.</p>
      <p><b>Resistance at sea.</b> Captives resisted individually and together: hunger strikes, leaping overboard rather than live enslaved, and revolts organized across differences of language. Resistance made the trade costlier and more dangerous, and ships were built for it, with barricades, nets and guns. In ${M.AMISTAD.revolt} <b>${M.AMISTAD.leader}</b>, a ${M.AMISTAD.people} man from ${M.AMISTAD.from}, led the captives of the schooner <i>La Amistad</i> to take the ship; after two years in the courts the Supreme Court declared them free (${M.AMISTAD.decision}), a case that won the cause of abolition public sympathy.</p>
      <p><b>The diagram.</b> Abolitionists circulated the plan of the Liverpool ship <i>Brooks</i> (${M.BROOKS.year}) to show the Middle Passage’s inhumanity. It packs ${M.BROOKS.drawn} people into rows like cargo, yet diagrams like it showed only about half the number such ships carried, and left out the barricades, nets and force-feeding instruments used against resistance. Black artists since, such as Willie Cole in his woodblock <i>Stowage</i> (1997), have reworked the image to honor the ancestors.</p>
      <p><b>Writing back.</b> Formerly enslaved Africans answered in poems and in a new genre, the <b>slave narrative</b>: history, literature and political argument at once, written to end the trade, show Black humanity and claim a place in American society. Phillis Wheatley, the first African American to publish a book of poetry (${M.WHEATLEY.published}), wrote:</p>
      <!-- Phillis Wheatley, Poems on Various Subjects, Religious and Moral (London, 1773): https://www.gutenberg.org/ebooks/409 -->
      <blockquote>’Twas mercy brought me from my Pagan land,<br>Taught my benighted soul to understand<br>That there’s a God, that there’s a Saviour too:<br>Once I redemption neither sought nor knew.<br>Some view our sable race with scornful eye,<br>“Their colour is a diabolic die.”<br>Remember, Christians, Negroes, black as Cain,<br>May be refin’d, and join th’ angelic train.</blockquote>
      <p>Readers still debate the poem: it thanks providence for the crossing, yet its last lines rebuke white Christians who scorn Black people, claiming spiritual equality.</p>
      <!-- Equiano, The Interesting Narrative (1789), ch. 2: https://www.gutenberg.org/ebooks/15399 -->`,
    cam: { target: [ST.ship + 1.6, 0.6, 0.6], az: 0, el: 50, dist: 44 }, lit: 'captives', look: {}, scene: 'ship',
    fig: "O navio negreiro em planta",
  },
  {
    kicker: '2.5', title: "Leilões de escravizados e o tráfico interno", sub: "a “Segunda Passagem do Meio”",
    body: `
      <p class="lede">After Congress banned bringing enslaved people from abroad in ${M.IMPORT_BAN}, the trade turned inward. Over a million African Americans were sold from the upper South to the cotton and sugar lands of the lower South: the largest forced migration in American history.</p>
      <p>With imports banned, the enslaved population grew mainly through births, and the demand for laborers in the <b>lower South</b> (South Carolina, Georgia, Florida, Alabama, Mississippi, Louisiana and Texas) made enslaved people there especially valuable as commodities. Traders bought people in the <b>upper South</b>, in states like Virginia, Maryland, Kentucky, Tennessee and Missouri, and moved them south in chained columns called <b>coffles</b>, marching hundreds of miles, or by ship round Florida to New Orleans. The removal of Indigenous nations, as on the Trail of Tears, opened the land they were forced onto.</p>
      <p>About ${n(M.DOM.moved)} people were displaced this way between ${M.DOM.from} and ${M.DOM.to}: about ${M.DOM_RATIO.toFixed(1)} times the roughly ${n(T.usArrived)} who had come straight from Africa. Historians call it the <b>Second Middle Passage</b>. It broke up families, as children, spouses and parents were sold apart.</p>
      <p><b>The auction.</b> At auctions enslavers wielded the law and the doctrine of white supremacy over people’s bodies and minds: people were stripped and inspected, and those who resisted sale could be whipped in front of their families. Broadsides like one for an auction at the Charleston courthouse (1859) listed people by name and age alongside livestock and goods.</p>
      <p><b>Writing against it.</b> African American writers described the sale of human beings to counter the claim that slavery was benign. <b>Solomon Northup</b>, a free New Yorker kidnapped in Washington in 1841 and sold to Louisiana, told in <i>Twelve Years a Slave</i> (1853) of being driven to “Freeman’s slave pen” in New Orleans and sold there, separated from the other captives he had come to know.</p>
      <!-- Solomon Northup, Twelve Years a Slave (1853): https://www.gutenberg.org/ebooks/45631 -->
      <p>The figure: the upper South in <span style="color:var(--blue)">blue</span>, which sold people; the lower South in <span style="color:var(--red)">red</span>, which bought them; and the routes south, on foot and by sea.</p>`,
    cam: { target: [ST.atl - 8.2, 0, -4.3], az: 0, el: 58, dist: 28 }, lit: 'coffles', look: look('dom'), scene: 'dom',
    fig: "O tráfico interno de escravizados",
  },
  {
    kicker: '2.6', title: "Trabalho, cultura e economia", sub: "o algodão, o censo e quem detinha a riqueza",
    body: `
      <p class="lede">As pessoas escravizadas e seu trabalho foram alicerces da economia americana, no Norte e no Sul, embora elas e seus descendentes tenham sido excluídos da riqueza que encarnavam e produziam.</p>
      <table class="data">
        <tr><th></th><th>culturas</th><th>como se trabalhava</th><th>o que surgiu disso</th></tr>
        ${M.SYSTEMS.map(s => `<tr><td>${s.name}</td><td>${s.crops}</td><td>${s.how}</td><td>${s.culture}</td></tr>`).join('')}
      </table>
      <p>No <b>sistema de turmas</b> (gang system), as pessoas escravizadas trabalhavam juntas do nascer ao pôr do sol sob a vigilância de um feitor e criavam canções de trabalho com ritmos sincopados para manter o ritmo. No <b>sistema de tarefas</b> (task system), usado para o arroz e o anil no litoral baixo, elas trabalhavam sozinhas, com uma cota diária e menos supervisão, o que ajudou a preservar práticas de origem africana, como a língua crioula <b>gullah</b>.</p>
      <p><b>O algodão e o censo.</b> A máquina de descaroçar algodão de Eli Whitney (${M.GIN}) tornou lucrativo o algodão de fibra curta em todo o Sul, e a produção disparou, de ${n(M.COTTON[0][1] * 1000)} fardos em ${M.COTTON[0][0]} para ${n(M.COTTON.at(-1)[1] * 1000)} em ${M.COTTON.at(-1)[0]}. A população escravizada cresceu de ${n(C1790[2])} em ${C1790[0]} para ${n(C1860[2])} em ${C1860[0]}, cerca de ${M.GROWTH.toFixed(1)} vezes mais.</p>
      <table class="data">
        <tr><th>censo</th><th>escravizados</th><th>negros livres</th></tr>
        ${M.CENSUS.map(([y, f, e]) => `<tr><td>${y}</td><td>${n(e)}</td><td>${n(f)}</td></tr>`).join('')}
      </table>
      <p><b>Norte e Sul.</b> A escravidão ligava as regiões. Bancos, seguradoras, transportadoras e fábricas têxteis do Norte lucravam com o algodão cultivado por pessoas escravizadas, de modo que cidades que pouco participaram do tráfico africano se beneficiaram da economia da escravidão. E, como as pessoas escravizadas não recebiam salário nem tinham direito legal de possuir propriedade, a escravidão consolidou uma desigualdade de riqueza segundo a raça que durou muito depois de seu fim.</p>
      <p>A figura: o censo em papel milimetrado, as pessoas escravizadas em <span style="color:var(--red)">vermelho</span> (uma figura na frente para cada 250,000), os negros livres em cinza e o algodão em <span style="color:var(--blue)">azul</span> (um fardo para cada 250,000 fardos).</p>
`,
    cam: { target: [ST.eco, 2.4, 0.8], az: 0, el: 20, dist: 31 }, lit: 'enslavedpop', look: {}, scene: 'eco',
    fig: "O algodão e o censo, 1790–1860",
  },
  {
    kicker: '2.7–2.8', title: "A escravidão e a lei americana; a construção social da raça", sub: "códigos da escravidão, casos marcantes e partus sequitur ventrem",
    body: `
      <p class="lede">Law made slavery what it was in the United States: race-based, inherited and lifelong. Codes and court decisions sorted people by race and tied freedom, rights and citizenship to it.</p>
      <p><b>Partus sequitur ventrem.</b> English common law gave a child its father’s status. In 1656 <b>Elizabeth Key</b>, daughter of an enslaved African mother and a free English father, sued for her freedom in Virginia and won. Six years later Virginia’s assembly settled “doubts” about such children:</p>
      <!-- Laws of Virginia, Act XII, December 1662 (Hening, Statutes at Large, vol. 2, p. 170), via Encyclopedia Virginia: https://encyclopediavirginia.org/primary-documents/negro-womens-children-to-serve-according-to-the-condition-of-the-mother-1662/ -->
      <blockquote>“all children borne in this country shalbe held bond or free only according to the condition of the mother”</blockquote>
      <p>The rule made slavery hereditary through enslaved women. It denied enslaved parents any claim to their children, let enslavers disown the children they fathered, most often through rape, and turned enslaved women’s reproductive lives into a source of profit.</p>
      <p><b>Slave codes</b> across the Americas, from Virginia’s (1705) to French Louisiana’s <b>Code Noir</b> (1724) and Spain’s Código Negro, restricted movement, gatherings, weapons and even fine clothing. After the <b>Stono Rebellion</b> (1739) South Carolina’s <b>Negro Act of 1740</b> forbade enslaved people to gather, drum, learn to read or travel abroad, presumed all Black people enslaved, and condemned to death any enslaved person who struck a white person even in self-defense. Free states, too, kept Black people down: some barred them from entering, others from voting (New York) or testifying against white people (Ohio); before the Fifteenth Amendment (1870) only Wisconsin and Iowa had let Black men vote.</p>
      <p><b>The Constitution</b> (1787) protected slavery without naming it: Article I counted “three fifths of all other Persons” for representation, and Article IV required the return of any “Person held to Service or Labour” who escaped to another state. The word “slavery” entered the Constitution only with the Thirteenth Amendment (1865), which abolished it.</p>
      <p><b>Dred Scott v. Sandford</b> (${M.DRED.decided}). Dred Scott, enslaved, sued for freedom on the ground that he had lived on free soil. The Supreme Court ruled ${M.DRED.vote} that no Black person, enslaved or free, was or could ever be a citizen. Chief Justice ${M.DRED.chief} wrote that people of African descent had long been</p>
      <!-- Dred Scott v. Sandford, 60 U.S. 393 (1857), opinion of the Court: https://www.law.cornell.edu/supremecourt/text/60/393 -->
      <blockquote>“regarded as beings of an inferior order, and altogether unfit to associate with the white race, either in social or political relations; and so far inferior, that they had no rights which the white man was bound to respect”</blockquote>
      <p><b>Race as a social construction.</b> African American Studies, like biology, treats race as socially constructed, not a clear biological division: there is more genetic variation within so-called races than between them. Racial categories grew up alongside slavery. The law, not skin color alone, defined who was Black, and states differed on how much ancestry counted until the later “one-drop rule” classed anyone with any African ancestry as Black (<b>hypodescent</b>), denying many African Americans their European and Indigenous heritage.</p>`,
    cam: { target: [ST.law + 1.6, 0.5, 1.8], az: 0, el: 26, dist: 66 }, lit: 'timeline', look: {}, scene: 'law',
    fig: "A lei, 1650–1870",
  },
  {
    kicker: '2.9–2.10', title: "A criação da cultura afro-americana; o orgulho negro e a escolha do nome", sub: "música, artesanato, língua e a questão de um nome",
    body: `
      <p class="lede">De muitos povos africanos e de seus encontros com vizinhos europeus e indígenas, as pessoas escravizadas fizeram uma nova cultura: a afro-americana.</p>
      <p><b>Artesanato e memória.</b> Os afro-americanos levaram a estética africana à cerâmica e fizeram da colcha de retalhos um meio de narrar histórias e guardar memória. O ceramista <b>David Drake</b> (“Dave”), escravizado em Edgefield, Carolina do Sul, assinou e datou grandes jarras de grés, como uma de 1858, e inscreveu em algumas versos, numa época em que o estado considerava crime ensinar pessoas escravizadas a ler. Os <b>cestos peneiradores de arroz</b> do litoral baixo, de capim-doce trançado em espiral, seguem formas da Senegâmbia.</p>
      <p><b>Instrumentos e música.</b> Com cabaças e peles, os músicos escravizados reconstruíram instrumentos da África Ocidental: chocalhos, tambores e o <b>banjo</b>. Eles misturaram hinos cristãos com a performance africana (<b>chamada e resposta</b>, palmas, improvisação, síncope) para criar os spirituals, a base do gospel e do blues; senegambianos e africanos centro-ocidentais na Luisiana moldaram o blues, cujo sistema musical corresponde ao <i>fodet</i> da Senegâmbia.</p>
      <p>Os <b>spirituals</b> (também chamados de canções de dor e canções de jubileu) davam voz ao sofrimento e à esperança, mantinham viva a fé e a comunidade e carregavam significados cifrados: canções de libertação podiam sinalizar um plano de fuga pela Ferrovia Subterrânea. A <b>língua</b> também se misturou: africanos habituados a comerciar entre línguas criaram crioulos como o <b>gullah</b>, mesclando idiomas da África Ocidental e da Europa.</p>
      <p><b>Como chamar a nós mesmos.</b> “African” foi o nome mais comum para as pessoas de ascendência africana nos EUA até o fim dos anos 1820, escolhido por instituições negras livres como a Igreja Metodista Episcopal Africana. Depois, a <b>Sociedade Americana de Colonização</b> (${M.ACS}), fundada por líderes brancos para enviar negros livres à África, fez do nome uma arma. Muitos responderam enfatizando que eram americanos e, em cartas ao <i>Freedom’s Journal</i> (${M.FREEDOMS_JOURNAL}), ao <i>The Liberator</i> e ao <i>The Colored American</i>, e nas Convenções de Pessoas de Cor a partir de ${M.CONVENTIONS}, debateram nomes como “Colored American.” Gerações posteriores escolheram Afro-American, Black e African American.</p>
      <table class="data">
        <tr><th>nome</th><th>quando ganhou força</th></tr>
        ${M.NAMES.map(x => `<tr><td>${x.name}</td><td>${x.era}</td></tr>`).join('')}
      </table>
      <p>A figura: as formas trazidas da África em <span style="color:var(--red)">vermelho</span> (banjo, tambor, cesto trançado), as formas renovadas na América em <span style="color:var(--blue)">azul</span> (a colcha, a jarra de Drake) e os nomes surgindo atrás delas em ordem (datas aproximadas).</p>
`,
    cam: { target: [ST.cult, 0.9, -0.4], az: 0, el: 24, dist: 34 }, lit: 'african', look: {}, scene: 'cult',
    fig: "Artesanato, música e nomes",
  },
  {
    kicker: '2.11–2.13', title: "Stono, Fort Mose, o Haiti e as revoltas nos Estados Unidos", sub: "refúgio e rebelião",
    body: `
      <p class="lede">As pessoas escravizadas resistiam todos os dias e, às vezes, se levantavam. A oferta de liberdade da Flórida espanhola, a Revolução Haitiana e a fé das igrejas negras alimentaram a luta.</p>
      <p><b>Resistência diária.</b> As pessoas escravizadas retardavam o trabalho, quebravam ferramentas, pegavam comida e fugiam. As igrejas reuniam as comunidades para celebrar, chorar os mortos, compartilhar notícias e, no Norte, se organizar, e esses atos cotidianos sustentaram o movimento maior rumo à abolição.</p>
      <p><b>A Flórida espanhola.</b> A partir dos anos 1600, pessoas que escapavam da escravidão nas Carolinas e na Geórgia fugiram para St. Augustine (fundada em 1565), onde a Espanha oferecia liberdade a quem se tornasse católico. Em ${M.MOSE.y}, o governador fundou <b>Gracia Real de Santa Teresa de Mose</b> sob <b>Francisco Menéndez</b>, um senegambiano que havia lutado contra os ingleses na Guerra Yamasee: Fort Mose, a primeira cidade negra livre oficialmente reconhecida no que hoje são os Estados Unidos.</p>
      <p><b>Stono</b> (${M.STONO.y}). Em parte inspirado por essa promessa, <b>Jemmy</b>, da região de Angola, liderou ${M.STONO.rebels} pessoas escravizadas na Carolina do Sul, muitas delas católicas falantes de português do Reino do Congo, queimando plantações enquanto marchavam em direção à Flórida. A colônia esmagou a revolta, aprovou seu severo código de ${M.STONO.code} e invadiu a Flórida, destruindo Fort Mose em ${M.MOSE.destroyed}.</p>
      <p><b>Haiti</b> (${M.HAITI.from}–${M.HAITI.to}). A única revolta de pessoas escravizadas a derrubar um governo colonial e escravista transformou a colônia mais rica da França, Saint-Domingue, no Haiti, uma república negra sem escravidão e a segunda nação independente das Américas. Os quilombolas (maroons) espalharam a notícia e lideraram ataques, e muitos dos combatentes haviam sido soldados nas guerras civis do Congo. O custo da guerra levou Napoleão a vender a Luisiana aos Estados Unidos (${M.HAITI.louisiana}), quase dobrando o tamanho do país e abrindo terras à escravidão; a França aboliu a escravidão em todo o seu império de ${M.HAITI.abolished[0]} a ${M.HAITI.abolished[1]}; a produção de açúcar se deslocou para Cuba, o Brasil e os EUA. Refugiados, fazendeiros com as pessoas que escravizavam, chegaram a Baltimore, Nova York e Filadélfia, alimentando temores que ajudaram a aprovar as Alien and Sedition Acts (1798). O Haiti pagou à França uma indenização pelo seu reconhecimento (${M.HAITI.indemnity}) durante cerca de ${M.HAITI.years} anos. Para muitos afro-americanos, o Haiti mostrou a promessa não cumprida da Revolução Americana e continuou sendo um símbolo da liberdade e da soberania negras.</p>
      <p><b>Revoltas nos Estados Unidos.</b> Em ${M.REVOLTS[0].y}, africanos trazidos de Santo Domingo para uma colônia espanhola na costa entre a Carolina do Sul e a Geórgia lideraram a mais antiga revolta conhecida no que hoje são os EUA e fugiram para comunidades indígenas próximas. Em ${M.DESLONDES.y}, <b>Charles Deslondes</b>, inspirado pelo Haiti, liderou até ${M.DESLONDES.people} pessoas em direção a Nova Orleans na <b>Revolta da Costa Alemã</b> (German Coast Uprising), a maior em solo americano, antes de ela ser reprimida com violência. A fé inspirou a insurreição planejada por <b>Denmark Vesey</b> em Charleston (1822) e a rebelião de <b>Nat Turner</b> na Virgínia (1831). Em ${M.CREOLE.y}, <b>Madison Washington</b> liderou um motim no navio negreiro <i>Creole</i>, que ia da Virgínia a Nova Orleans, e o levou às Bahamas, onde a Grã-Bretanha havia abolido a escravidão (${M.CREOLE.britishAbolition}): ${M.CREOLE.freed} pessoas ficaram livres.</p>
      <p>A figura: as revoltas em <span style="color:var(--red)">vermelho</span> e os refúgios em <span style="color:var(--blue)">azul</span>, cada um surgindo em seu ano.</p>
`,
    cam: { target: [ST.atl - 7.0, 0, -3.0], az: 0, el: 60, dist: 28 }, lit: 'revolts', look: look('revolt'), scene: 'revolt',
    fig: "Revoltas e refúgios, 1526–1841",
  },
  {
    kicker: '2.14–2.15', title: "A organização negra no Norte; as sociedades de quilombolas", sub: "comunidades livres e comunidades autolibertadas",
    body: `
      <p class="lede">Os negros livres construíram instituições próprias nas cidades e, em toda a diáspora, pessoas que fugiram da escravidão construíram comunidades inteiras fora do alcance dos escravizadores.</p>
      <p><b>Comunidades livres.</b> A população negra livre cresceu de ${n(C1790[1])} em ${C1790[0]} para ${n(C1860[1])} em ${C1860[0]}, cerca de ${pct(M.FREE_1860)} de todos os negros americanos. Mais negros livres viviam no Sul do que no Norte, mas em toda parte eram poucos diante dos escravizados. Na Filadélfia, em Nova York, em Nova Orleans e em outras cidades, fundaram <b>sociedades de ajuda mútua</b> que pagavam escolas, negócios e igrejas independentes e davam apoio a escritores e oradores negros.</p>
      <p><b>Ativistas negras.</b> <b>Maria W. Stewart</b>, em Boston, foi a primeira mulher negra a publicar um manifesto político e uma das primeiras americanas a falar a plateias públicas. Em sua palestra “Why Sit Ye Here and Die?” (${M.STEWART.speech}), ela protestou contra o trabalho estreito e servil aberto às mulheres negras livres no Norte. As ativistas negras chamaram a atenção para como a discriminação de raça e de gênero se cruzava em suas vidas; lutaram tanto pela abolição quanto pelos direitos das mulheres, abrindo caminho para o movimento sufragista e antecipando debates sobre raça, gênero e classe ainda centrais na política afro-americana.</p>
      <p><b>Quilombolas (maroons).</b> As pessoas que fugiam da escravidão e viviam livres em lugares escondidos eram chamadas de <b>maroons</b>. Algumas comunidades duraram poucos anos, outras um século; eram formadas por autolibertados e por quem nascia livre entre eles, e nelas línguas e práticas de origem africana se misturaram e floresceram, mesmo com os maroons enfrentando doenças, fome e a ameaça constante de captura.</p>
      <table class="data">
        <tr><th>comunidade</th><th>onde e quando</th></tr>
        ${M.MAROONS.map(m => `<tr><td>${m.name}</td><td>${m.note}</td></tr>`).join('')}
      </table>
      <p>Os maroons eram chamados de <i>palenques</i> na América espanhola e de <i>quilombos</i> no Brasil, onde <b>Palmares</b> durou quase um século. Seus líderes faziam guerra para defender a liberdade, como <b>Bayano</b> contra a Espanha no Panamá e a <b>Rainha Nanny</b> contra os ingleses na Jamaica; outros assinaram tratados que os obrigavam a ajudar a reprimir revoltas de escravizados.</p>
      <p>A figura: as comunidades de maroons em <span style="color:var(--blue)">azul</span>, surgindo uma a uma sobre as sociedades escravistas, em <span style="color:var(--red)">vermelho</span>, das quais fugiram.</p>
`,
    cam: { target: [ST.atl - 3.2, 0, -0.2], az: 0, el: 62, dist: 50 }, lit: 'maroons', look: look('maroon'), scene: 'maroon',
    fig: "Comunidades de maroons pela diáspora",
  },
  {
    kicker: '2.16–2.18', title: "O Brasil, o território indígena e o debate sobre a emigração", sub: "a diáspora comparada, e onde ser livre",
    body: `
      <p class="lede">Slavery took different shapes across the diaspora and the continent, and free Black Americans debated whether freedom was to be won in the United States or found beyond it.</p>
      <p><b>Brazil</b> received more enslaved Africans than anywhere else: about half of the roughly ten million who survived the crossing, forced into sugar, gold, coffee, ranching and urban work. So many were African-born that communities preserved practices still alive today, such as <b>capoeira</b>, a martial art set to music and call and response, and the <b>congada</b>, honoring the king of Kongo and Our Lady of the Rosary. In ${M.BRAZIL.male} Muslim Africans led the <b>Malê</b> revolt in Salvador. Manumission was frequent under Iberian law and Catholic custom, so Brazil’s free population of African descent grew large long before ${M.BRAZIL.abolished}, when it became the last country in the Americas to abolish slavery. In the United States, by contrast, the enslaved population kept growing after the ${M.IMPORT_BAN} ban, through births, to about four million: some half of all enslaved people in the Americas by the Civil War.</p>
      <p><b>African Americans in Indigenous territory.</b> Some freedom seekers found refuge among the <b>Seminoles</b> of Florida, were welcomed as kin, and fought beside them against removal in the Second Seminole War (${M.SEMINOLE_WAR[0]}–${M.SEMINOLE_WAR[1]}). But the five large Indigenous nations of the Southeast also enslaved Black people, adopted slave codes and patrols, and took the people they enslaved with them on the Trail of Tears. Codifying racial slavery hardened racial lines, cut Black–Indigenous kinship ties and made mixed-race members outsiders.</p>
      <p><b>Emigration.</b> As abolition spread in Latin America and the Caribbean, some African Americans looked for freedom abroad. In ${M.CUFFEE.y} the merchant <b>Paul Cuffee</b> took ${M.CUFFEE.people} African Americans to Freetown, Sierra Leone. <b>Martin R. Delany</b>, in <i>The Condition, Elevation, Emigration, and Destiny of the Colored People of the United States</i> (${M.DELANY.book}), argued that Black Americans were “a nation within a nation,” denied equality, and urged emigration to Central or South America. Black-led emigration of this kind, rooted in Black nationalism, unity and self-determination, was distinct from the white-led American Colonization Society, which founded Liberia (1822) to remove free Black people from the US.</p>
      <!-- Delany (1852), ch. 1: https://www.gutenberg.org/ebooks/17154 -->
      <p><b>Staying.</b> Anti-emigrationists, Frederick Douglass among them, insisted on their birthright as Americans: abolition and equality were the nation’s own ideals, and they meant to win full citizenship at home. Even so, the Fugitive Slave Acts left formerly enslaved abolitionists open to recapture in the North, and many, Douglass included, spent years in Britain and Ireland, campaigning from there. Both sides pointed to the same paradox: a nation celebrating its independence while denying citizenship to millions and profiting from their labor.</p>
      <p>The figure: Brazil in <span style="color:var(--red)">red</span>; emigrants’ routes and destinations in <span style="color:var(--blue)">blue</span>, the Colonization Society’s Liberia and Indian Territory in gray.</p>`,
    cam: { target: [ST.atl - 2.0, 0, -0.8], az: 0, el: 62, dist: 60 }, lit: 'emigration', look: look('emig'), scene: 'emig',
    fig: "O Brasil, o Território Indígena e as rotas de emigração",
  },
  {
    kicker: '2.19–2.20', title: "Resistência radical, abolicionismo e a Ferrovia Subterrânea", sub: "Walker, Garnet, Tubman",
    body: `
      <p class="lede">Some Black abolitionists answered slavery’s daily violence with calls for direct action, even revolt; thousands of freedom seekers took that action themselves.</p>
      <p><b>Radical resistance.</b> In the 1830s and 1840s advocates of radical resistance rejected <b>moral suasion</b>, the strategy of changing hearts by appeals to conscience, and urged enslaved people to win freedom by any means, violence included. <b>David Walker</b>’s <i>Appeal to the Coloured Citizens of the World</i> (1829), smuggled into the South sewn into sailors’ clothing, answered Thomas Jefferson’s claims of Black inferiority, addressed the whole diaspora, and rejected colonization:</p>
      <!-- David Walker, Appeal (Boston, 3rd edition, 1830): https://docsouth.unc.edu/nc/walker/walker.html -->
      <blockquote>“America is more our country, than it is the whites—we have enriched it with our blood and tears.”</blockquote>
      <p>At the National Convention of Colored Citizens in Buffalo in 1843, <b>Henry Highland Garnet</b> called on the enslaved to rise: “Let your motto be resistance! resistance! resistance!” The convention, divided, declined by a narrow vote to adopt the address.</p>
      <!-- Garnet, An Address to the Slaves of the United States of America (1843; printed 1848 with Walker's Appeal): https://cuny.manifoldapp.org/read/an-address-to-the-slaves-of-the-united-states-of-america -->
      <p>Frederick Douglass, at first a moral-suasion abolitionist, came to agree that freedom had to be taken. In 1857 he told a celebration of West Indian emancipation:</p>
      <!-- Frederick Douglass, "West India Emancipation," Canandaigua, N.Y., August 3, 1857: https://en.wikisource.org/wiki/West_India_Emancipation -->
      <blockquote>“If there is no struggle there is no progress. … Power concedes nothing without a demand. It never did and it never will.”</blockquote>
      <p><b>The Underground Railroad</b> was a covert network of Black and white abolitionists who gave transportation, shelter and other help to people fleeing the South for the free North, Canada and Mexico. An estimated ${n(M.UGRR.reached)} people reached freedom through it; it was larger than early accounts suggested, and it ran on freedom seekers’ own determination, since they took the first step. So many escaped that Congress passed the Fugitive Slave Acts of ${M.UGRR.fsa[0]} and ${M.UGRR.fsa[1]}, which let enslavers seize them even in free states.</p>
      <p><b>Harriet Tubman</b> escaped from Maryland in ${M.UGRR.tubman.escaped} and went back again and again, guiding family and others north and signaling with spirituals. The CED gives at least ${M.UGRR.tubman.trips} trips and about ${M.UGRR.tubman.people} people. Because the work was secret, counts differ: Sarah Bradford’s biography, based on interviews with Tubman, gave larger numbers, while the historian Kate Clifford Larson counts about 13 trips and some 70 people. In the Civil War she served the Union as a scout, spy and nurse, and in the <b>Combahee River raid</b> (${M.UGRR.tubman.combahee}), which freed ${M.UGRR.tubman.freed} people, she became the first American woman to lead a major military operation.</p>
      <p>The figure: the slave states in <span style="color:var(--red)">red</span>, free soil in <span style="color:var(--blue)">blue</span>, and three routes north and south to freedom.</p>`,
    cam: { target: [ST.atl - 8.4, 0, -4.6], az: 0, el: 58, dist: 32 }, lit: 'ugrr', look: look('ugrr'), scene: 'ugrr',
    fig: "A Ferrovia Subterrânea",
  },
  {
    kicker: '2.21–2.22', title: "Arte, fotografia e gênero nas narrativas de escravizados", sub: "autorretratos em palavras e imagens",
    body: `
      <p class="lede">Formerly enslaved writers and activists made their own images: narratives that argued for freedom, and photographs that showed them as citizens.</p>
      <p><b>Photography.</b> Nineteenth-century Black leaders took up the new technology to counter racist caricatures, presenting themselves with dignity as citizens worthy of equal rights. <b>Frederick Douglass</b> was the most photographed American man of his century. <b>Sojourner Truth</b> sold <i>cartes de visite</i>, small card-mounted portraits, to fund her work, alongside speaking tours and recruiting Black soldiers; her portraits made Black women’s leadership visible. Portraits of Truth, Douglass and <b>Harriet Tubman</b> showed what freedom made possible, and contemporary artists keep reworking these leaders’ images.</p>
      <p><b>The narratives</b> told of suffering under slavery, of learning to read and of escape, stressing enslaved people’s humanity to win readers to abolition. Gender shaped them. Men’s narratives, like Douglass’s, emphasized autonomy and manhood; women’s narratives worked within nineteenth-century ideals of modesty and domestic life to expose what those ideals hid: enslaved women’s constant vulnerability to sexual violence. Laws against rape did not protect enslaved women, who resisted by fighting back, by using plants to end pregnancies, by running away with their children and, in extremity, by infanticide.</p>
      <p><b>Harriet Jacobs</b>, as “${M.JACOBS.pseudonym},” published <i>Incidents in the Life of a Slave Girl, Written by Herself</i> (${M.JACOBS.published}), the first narrative by an enslaved African American woman. To escape her enslaver’s pursuit she hid for nearly ${M.JACOBS.hidden} years in a tiny garret in her grandmother’s house.</p>
      <!-- Harriet A. Jacobs, Incidents in the Life of a Slave Girl (Boston, 1861): https://www.gutenberg.org/ebooks/11030 -->
      <blockquote>“Slavery is terrible for men; but it is far more terrible for women.”</blockquote>
      <p>She ended, turning the domestic novel’s convention on its head: “Reader, my story ends with freedom; not in the usual way, with marriage.” Women’s narratives in the US and the Caribbean, such as <i>The History of Mary Prince</i> (1831), advanced both abolition and feminism.</p>
      <table class="data">
        <tr><th>year</th><th>book</th><th>by</th></tr>
        ${M.BOOKS.map(b => `<tr><td>${b.y}</td><td><i>${b.title}</i></td><td>${b.who}</td></tr>`).join('')}
      </table>
      <p>The figure: books by women in <span style="color:var(--red)">red</span> and by men in <span style="color:var(--blue)">blue</span>, shelved as they appeared, and a carte de visite.</p>`,
    cam: { target: [ST.shelf + 0.2, 1.1, 0.6], az: 0, el: 18, dist: 33 }, lit: 'women', look: {}, scene: 'shelf',
    fig: "Narrativas e retratos",
  },
  {
    kicker: '2.23', title: "A Guerra Civil e as comunidades negras", sub: "lutar pela liberdade e pela cidadania",
    body: `
      <p class="lede">Os afro-americanos fizeram da Guerra Civil uma guerra contra a escravidão: fugindo para as linhas da União, trabalhando e cuidando de doentes para o exército e lutando nele.</p>
      <p>Milhares de pessoas escravizadas fugiram para as linhas da União assim que os exércitos se aproximaram. Os homens serviram como soldados e trabalhadores; as mulheres, como cozinheiras, enfermeiras, lavadeiras e espiãs. As comunidades negras livres do Norte arrecadaram dinheiro para os refugiados da escravidão e foram ao Sul fundar escolas e prestar atendimento médico.</p>
      <p><b>Soldados.</b> No início impedidos de lutar, os homens negros foram alistados quando a União precisou de homens, sobretudo depois da Proclamação de Emancipação (${M.EMANCIPATION}). Dos cerca de ${n(M.USCT.total)} que serviram no exército e na marinha, cerca de ${n(M.USCT.free)} eram homens livres do Norte e cerca de ${n(M.USCT.freed)} eram homens antes escravizados, libertados pelas tropas da União e pela Proclamação. Alistaram-se em condições desiguais: um soldado negro recebia $${M.USCT.payBlack} por mês, contra $${M.USCT.payWhite} de um soldado raso branco, até o Congresso igualar o soldo em ${M.USCT.equalPay}, e soldados negros capturados corriam o risco de escravização ou morte. Para muitos, o serviço provou seu direito à cidadania. O 54.º de Massachusetts, no qual serviram dois filhos de Frederick Douglass, atacou Fort Wagner em ${M.FORT_WAGNER}.</p>
      <p><b>Em casa.</b> As comunidades negras do Norte enfrentaram a violência de quem se opunha ao serviço militar e à cidadania dos negros; nos tumultos do alistamento em Nova York, em ${M.DRAFT_RIOTS}, multidões, em grande parte de trabalhadores imigrantes irlandeses ressentidos com o alistamento, atacaram bairros negros e mataram nova-iorquinos negros. Os soldados negros guardaram um orgulho duradouro por terem salvado a União e posto fim à escravidão, embora tenham demorado a ser honrados; poemas como “The Colored Soldiers” (1895), de Paul Laurence Dunbar, e as fotografias da guerra preservam seu serviço.</p>
      <p>A figura: uma figura para cada ${n(M.USCT.per)} soldados, os nortistas livres em <span style="color:var(--blue)">azul</span> e os homens antes escravizados em <span style="color:var(--red)">vermelho</span>; ao lado deles, o soldo de um mês.</p>
`,
    cam: { target: [ST.war + 0.4, 0.9, 0.2], az: 0, el: 36, dist: 40 }, lit: 'freedmen', look: {}, scene: 'war',
    fig: "Soldados negros da União",
  },
  {
    kicker: '2.24', title: "Dias da liberdade", sub: "comemorar a luta contínua pela liberdade",
    body: `
      <p class="lede">Slavery ended in stages, and African Americans have marked each with celebrations of their own: freedom days.</p>
      <p>The <b>Emancipation Proclamation</b> (January 1, 1863) was a war measure: it freed people held in the Confederate states still at war. Slavery went on in the border states loyal to the Union until the <b>Thirteenth Amendment</b> (ratified December 6, 1865), which freed about ${n(M.ENSLAVED_1865)} people, nearly a third of the South’s population:</p>
      <!-- US Constitution, Amendment XIII, section 1 (1865): https://www.archives.gov/milestone-documents/13th-amendment -->
      <blockquote>“Neither slavery nor involuntary servitude, except as a punishment for crime whereof the party shall have been duly convicted, shall exist within the United States, or any place subject to their jurisdiction.”</blockquote>
      <p>The amendment did not reach the nearly ${n(M.IT_ENSLAVED)} people enslaved by Indigenous nations; treaties ended slavery in Indian Territory in ${M.IT_TREATIES}, without making the freed people tribal citizens.</p>
      <p><b>Juneteenth.</b> On June 19, ${M.JUNETEENTH.y}, Union general Gordon Granger read General Order No. 3 in Galveston, Texas, the last state of the rebellion to hear the news:</p>
      <!-- General Order No. 3, June 19, 1865 (National Archives): https://www.archives.gov/news/articles/juneteenth-original-document -->
      <blockquote>“The people of Texas are informed that, in accordance with a proclamation from the Executive of the United States, all slaves are free. This involves an absolute equality of personal rights and rights of property between former masters and slaves …”</blockquote>
      <p>It was the first such document to speak of racial equality. Early Juneteenths, also called Jubilee Day and Emancipation Day, brought spirituals, new clothes as a sign of freedom, feasting and dancing. It became a federal holiday in ${M.JUNETEENTH.holiday}, more than 150 years after the first celebration.</p>
      <p><b>Many freedom days.</b> African Americans had celebrated freedom days since New York’s abolition was marked on July 5, 1827, and abolitionists kept the First of August for emancipation in the British West Indies (1834). Freedom days honor the ancestors’ part in ending slavery, the embrace of a fraught freedom amid continuing struggles for equal rights, and the joy and validation communities found among themselves despite the nation’s slow recognition.</p>
      <table class="data">
        <tr><th>day</th><th>marks</th><th>since</th></tr>
        ${M.DAYS.map(d => `<tr><td>${d.name}</td><td>${d.what}</td><td>${d.y}</td></tr>`).join('')}
      </table>
      <p>The figure: the year as a wheel, with US freedom days in <span style="color:var(--red)">red</span> and the West Indies’ First of August in <span style="color:var(--blue)">blue</span>.</p>`,
    cam: { target: [ST.days - 0.6, 0, 0.4], az: 0, el: 62, dist: 30 }, lit: 'usdays', look: {}, scene: 'days',
    fig: "Dias da liberdade ao longo do ano",
  },
];

const regFacts = () => M.REGIONS.map(r => [r.name.split(' (')[0], `${r.share}%`]);
export const PLATES = {
  regions: { text: "As regiões da África de onde vieram os cativos levados diretamente ao que viria a ser os Estados Unidos, elevadas conforme sua parcela das chegadas (o mapa do CED, a partir dos dados do SlaveVoyages). A Senegâmbia e a África Centro-Ocidental forneceram quase metade; 2.7% têm origem desconhecida.", facts: regFacts },
  landings: { text: "O Brasil e o Caribe, onde desembarcou a grande maioria dos cativos: só o Brasil recebeu cerca de metade de todos os que sobreviveram à travessia.", facts: () => [["para o Brasil", "cerca de metade"], ["diretamente para os EUA", `about ${pct(T.usShare)}`]] },
  crossings: { text: "As travessias até Charleston, traçadas região por região. As rotas são esquemáticas: os navios seguiam por muitos caminhos e para muitos portos.", facts: s => { const r = M.crossNow(s.c); return [['region', r.name], ["embarcados de", r.portName], ["parcela das chegadas aos EUA", `${r.share}%`]]; } },
  charleston: { text: "Charleston, Carolina do Sul: o centro do tráfico nos Estados Unidos.", facts: () => [["chegadas diretas da África", pct(T.charleston)], ["total dos EUA", `about ${n(T.usArrived)}`]] },
  lowersouth: { text: "O Baixo Sul (a lista do CED): Carolina do Sul, Geórgia, Flórida, Alabama, Mississippi, Luisiana e Texas. O algodão e o açúcar fizeram dele um comprador de pessoas.", facts: () => [['states', M.LOWER.join(', ')]] },
  uppersouth: { text: "O Alto Sul, cujos escravizadores vendiam pessoas para o sul à medida que as terras de tabaco se esgotavam e os preços do algodão subiam.", facts: () => [['states', M.UPPER.join(', ')]] },
  coffles: { text: "O tráfico interno de escravizados: coffles marchavam por terra até Natchez, e navios contornavam a Flórida rumo a Nova Orleans.", facts: s => [['year', `${Math.round(M.domYear(s.c))}`], ["deslocados, 1808–1860", `over ${n(M.DOM.moved)}`], ["contra os vindos diretamente da África", `${M.DOM_RATIO.toFixed(1)}×`]] },
  haiti: { text: "Saint-Domingue, a colônia mais rica da França, torna-se o Haiti: a única revolta de escravizados a derrubar uma colônia escravista.", facts: () => [['revolution', `${M.HAITI.from}–${M.HAITI.to}`], ["Luisiana vendida", `${M.HAITI.louisiana}`], ["indenização à França", `a partir de ${M.HAITI.indemnity}, cerca de ${M.HAITI.years} anos`]] },
  revolts: { text: "Levantes de pessoas escravizadas, cada um surgindo em seu ano.", facts: s => { const e = M.revAt(M.revYear(s.c)); return [['year', `${Math.round(M.revYear(s.c))}`], ['latest', e ? `${e.name}, ${e.y}` : '—']]; } },
  refuges: { text: "Lugares de liberdade: Fort Mose, na Flórida espanhola (1738), e as Bahamas, onde as pessoas do Creole ficaram livres em 1841.", facts: () => [['Fort Mose', `${M.MOSE.y}–${M.MOSE.destroyed}`], ["o Creole", `${M.CREOLE.y}`]] },
  maroons: { text: "Comunidades de maroons: pessoas autolibertadas vivendo livres em pântanos, montanhas e florestas por toda a diáspora.", facts: s => { const m = M.maroonNow(s.c); return [['now', m.name], ["onde, quando", m.note]]; } },
  plantations: { text: "As sociedades escravistas das quais os maroons fugiram: o Sul dos EUA, o Caribe e o litoral de plantações do Brasil.", facts: () => [] },
  brazil: { text: "Brasil: cerca de metade dos que sobreviveram à Passagem do Meio desembarcou aqui; foi o último país das Américas a abolir a escravidão.", facts: () => [['abolition', `${M.BRAZIL.abolished}`], ["Revolta dos Malês", `${M.BRAZIL.male}`], ["Palmares", `${M.BRAZIL.palmares[0]}–${M.BRAZIL.palmares[1]}`]] },
  indian: { text: "O Território Indígena (atual Oklahoma), para onde o governo federal removeu as nações cherokee, chickasaw, choctaw, muscogee (creek) e seminole, com as pessoas que algumas delas escravizavam.", facts: () => [["escravizadas pelas nações", `nearly ${n(M.IT_ENSLAVED)}`], ["fim da escravidão", `${M.IT_TREATIES} treaties`]] },
  emigration: { text: "Emigração e colonização: em azul, os empreendimentos liderados por negros; em cinza, a Libéria da Sociedade Americana de Colonização, liderada por brancos.", facts: s => { const e = M.emigNow(s.c); return [['to', `${e.name}, ${e.y}`], ['who', e.who]]; } },
  free: { text: "Solo livre: os estados livres de 1860, o Canadá (escravidão abolida em todo o Império Britânico a partir de 1834) e o México (abolição, 1829).", facts: () => [["estados livres", `${M.FREE.length}`]] },
  slavestates: { text: "Os quinze estados escravistas de 1860.", facts: () => [['states', `${M.LOWER.length + M.UPPER.length}`]] },
  ugrr: { text: "Três das muitas rotas: da Costa Leste de Maryland, passando pela Filadélfia e por Nova York, até St. Catharines, no Canadá (o caminho de Tubman para o norte); do Kentucky, atravessando o Ohio, até Detroit; do Texas para o México.", facts: () => [["chegaram à liberdade", `cerca de ${n(M.UGRR.reached)}`], ["Leis do Escravo Fugitivo", M.UGRR.fsa.join(', ')]] },
  ship: { text: "Dois conveses de um navio negreiro em planta, segundo a gravura do Brooks. Um esquema, não uma cópia da gravura.", facts: () => [['crossing', `até ${M.BROOKS.days} dias`]] },
  captives: { text: "As pessoas que a gravura de 1789 desenhou, preenchidas fileira por fileira à medida que a gravura as acomodava: cerca de metade do que navios desse tipo transportavam.", facts: s => [["desenhadas até agora", `${M.shipFill(s.c)} of ${M.BROOKS.drawn}`], ["morreram na travessia", `about ${pct(M.DIED)}`]] },
  omitted: { text: "O que os diagramas deixaram de fora: a barricada atrás da qual a tripulação se refugiava numa revolta, as redes ao longo das amuradas contra cativos que se atiravam ao mar e os canhões.", facts: () => [] },
  journey: { text: "A viagem em três partes: a captura e a marcha até a costa, a Passagem do Meio e a passagem final para o interior.", facts: s => { const j = M.journeyNow(s.c); return [['now', j.name], ['', j.time]]; } },
  toll: { text: "Embarcados e desembarcados, 1501–1866 (estimativas do SlaveVoyages).", facts: () => [['embarked', n(T.embarked)], ['landed', n(T.landed)], ['died', pct(M.DIED)]] },
  enslavedpop: { text: "Pessoas escravizadas contadas pelo censo: a população cresceu sobretudo por nascimentos depois da proibição de importação de 1808.", facts: s => { const y = M.ecoYear(s.c); return [['year', `${Math.round(y)}`], ['enslaved', n(M.lerpSeries(M.CENSUS, y, 2))], ['1790 → 1860', `×${M.GROWTH.toFixed(1)}`]]; } },
  freepop: { text: "Negros livres contados pelo censo.", facts: s => { const y = M.ecoYear(s.c); return [['year', `${Math.round(y)}`], ['free', n(M.lerpSeries(M.CENSUS, y, 1))]]; } },
  cotton: { text: "Fardos de algodão por ano (Historical Statistics of the United States). A série termina em 1850; as fontes divergem depois.", facts: s => { const y = Math.min(M.ecoYear(s.c), 1850); return [['year', `${Math.round(y)}`], ['bales', y < 1800 ? '—' : n(M.lerpSeries(M.COTTON, y) * 1000)]]; } },
  timeline: { text: "Códigos, casos e emendas, 1650–1870: os marcadores vermelhos acima da faixa prendiam mais a escravidão, os azuis abaixo a contestavam ou a encerravam.", facts: s => { const y = M.lawYear(s.c), e = M.lawAt(y); return [['year', `${Math.round(y)}`], ['latest', e ? `${e.y}: ${e.text}` : '—']]; } },
  partus: { text: "Partus sequitur ventrem: o filho recebia a condição da mãe. Pais livres, muitas vezes os próprios escravizadores, não podiam transmitir a liberdade, e a linhagem continua escravizada.", facts: () => [["Virgínia", '1662'], ["direito comum inglês", "a condição do pai"]] },
  african: { text: "Formas trazidas da África Ocidental e Central: o banjo de cabaça, o tambor, o cesto de capim-doce trançado em espiral.", facts: s => { const o = M.objNow(s.c); return [['now', o.name], ['', o.note]]; } },
  american: { text: "Formas renovadas na América: a colcha de retalhos aplicados e a cerâmica de grés assinada e inscrita de David Drake.", facts: s => { const o = M.objNow(s.c); return [['now', o.name], ['', o.note]]; } },
  names: { text: "Os nomes que os afro-americanos escolheram para si, na ordem em que ganharam força. As épocas são aproximadas; vários foram usados ao mesmo tempo.", facts: () => M.NAMES.map(x => [x.name, x.era]) },
  women: { text: "Livros de mulheres: os poemas de Phillis Wheatley, as narrativas de Mary Prince e Sojourner Truth, o Incidents de Harriet Jacobs.", facts: () => M.BOOKS.filter(b => b.pal === 'red').map(b => [`${b.y}`, b.who]) },
  men: { text: "Livros de homens: Equiano, Walker, Douglass, Northup.", facts: () => M.BOOKS.filter(b => b.pal === 'blue').map(b => [`${b.y}`, b.who]) },
  carte: { text: "Uma carte de visite: uma pequena fotografia em um cartão, vendida e trocada aos milhares. Sojourner Truth vendia as suas para financiar seu trabalho.", facts: () => [['size', "cerca de 2½ × 4 in"], ['use', "vendida, trocada, colecionada"]] },
  freemen: { text: "Homens negros livres do Norte: cerca de 50,000 dos 200,000 que serviram.", facts: () => [['served', `about ${n(M.USCT.free)}`]] },
  freedmen: { text: "Homens antes escravizados, libertados pelas tropas da União e pela Proclamação de Emancipação: cerca de 150,000.", facts: s => [['served', `about ${n(M.USCT.freed)}`], ["em formação", `${n(M.soldiersIn(s.c))} of ${n(M.USCT.total)}`]] },
  pay: { text: "Soldo mensal: um soldado negro recebia $7, após um desconto pelo uniforme, contra $13 de um soldado raso branco, até o Congresso igualar o soldo em 1864.", facts: () => [["soldado raso branco", `$${M.USCT.payWhite}`], ["soldado negro", `$${M.USCT.payBlack}, depois $${M.USCT.payWhite}`]] },
  wheel: { text: "O ano, com janeiro no alto e o ponteiro dando uma volta completa.", facts: s => [['day', `${Math.round(M.wheelDay(s.c))}`]] },
  usdays: { text: "Os dias da liberdade nos Estados Unidos: o Dia da Emancipação, o Juneteenth, 5 de julho e a ratificação da Décima Terceira Emenda.", facts: () => M.DAYS.filter(d => d.pal === 'red').map(d => [d.name, `${d.y}`]) },
  westindies: { text: "O Primeiro de Agosto: a emancipação nas Índias Ocidentais Britânicas (1834), há muito celebrada pelos abolicionistas afro-americanos.", facts: () => [['since', '1834']] },
};
