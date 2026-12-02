// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js. Quotations are from public-domain texts, each
// checked against the archive named in the comment beside it.
import * as M from './model.js';
import { ST } from './world.js';

const n = M.n, pct = x => `${Math.round(x * 100)}%`;
const T = M.TRADE, C1790 = M.CENSUS[0], C1860 = M.CENSUS.at(-1);
const flag = i => `${M.FLAGS[i][0]} (${(M.FLAGS[i][1] / 1e6).toFixed(1)} million)`;
const NOLOOK = { trade: 0, dom: 0, revolt: 0, maroon: 0, emig: 0, ugrr: 0 };
const look = k => ({ ...NOLOOK, [k]: 1 });

export const PAGES = [
  {
    kicker: '2.1–2.2', title: 'African explorers and the slave trade to the United States', sub: 'Unit 2: Freedom, Enslavement, and Resistance, 16th century–1865',
    body: `
      <p class="lede">The first Africans in the Americas came in many roles: as soldiers of conquest, as enslaved laborers, and as free skilled workers. Within a century the Atlantic slave trade had made Africans the largest group of people crossing the ocean to the Americas, a trade that lasted more than 350 years.</p>
      <p><b>Africans in the conquest.</b> <b>Juan Garrido</b>, born in the Kingdom of Kongo, came to Spain by way of Lisbon as a free man and served in the Spanish forces; in ${M.GARRIDO.florida} he sailed with Juan Ponce de León’s expedition to present-day Florida, the first known African to reach what became the United States. He kept his freedom by soldiering in the conquest of Indigenous peoples. <b>Estevanico</b> (Esteban), an enslaved Muslim from ${M.ESTEVANICO.from}, was one of four survivors of a Spanish expedition wrecked in ${M.ESTEVANICO.forced}; as a healer, guide and translator he crossed Texas and the Southwest, and was killed by Zuni people resisting the Spanish. Most Africans, though, came as enslaved laborers in mines and fields, producing profit for Europeans.</p>
      <p><b>The scale.</b> Between ${T.years[0]} and ${T.years[1]} about ${(T.embarked / 1e6).toFixed(1)} million Africans were forced onto ships bound for the Americas, on some ${n(T.voyages)} known voyages, and about ${(T.landed / 1e6).toFixed(1)} million survived the crossing. Before the 1800s more people came to the Americas from Africa than from anywhere else. The five largest carriers were ${flag(0)}, ${flag(1)}, ${flag(2)}, ${flag(3)} and ${flag(4)}.</p>
      <p><b>To the United States.</b> Only about ${pct(T.usShare)} of the survivors, roughly ${n(T.usArrived)} people, were brought straight from Africa to what became the United States; most went to Brazil and the Caribbean. ${pct(T.charleston)} of those who came directly landed at <b>Charleston</b>, South Carolina, the center of the trade.</p>
      <table class="data">
        <tr><th>African region</th><th>share of arrivals in the US</th></tr>
        ${M.REGIONS.map(r => `<tr><td>${r.name}</td><td>${r.share}%</td></tr>`).join('')}
      </table>
      <p>Senegambia and West Central Africa (Angola) together supplied nearly half. The captives came from many peoples, among them the <b>Wolof</b>, <b>Akan</b>, <b>Igbo</b> and <b>Yoruba</b>, and nearly half came from regions where Islam or Christianity was practiced. Where each group settled shaped the mix of African languages, practices and beliefs in each Black community of the South.</p>
      <p>The figure: the regions raised in <span style="color:var(--red)">red</span> to their share of arrivals, the crossings to Charleston drawn one by one, and in <span style="color:var(--blue)">blue</span> Brazil and the Caribbean, where most captives landed.</p>`,
    cam: { target: [ST.atl + 0.2, 0, 0.4], az: 0, el: 62, dist: 74 }, lit: 'crossings', look: look('trade'), scene: 'trade',
    fig: 'The trade to what became the United States',
  },
  {
    kicker: '2.3–2.4', title: 'Capture, the Middle Passage and resistance at sea', sub: 'the three-part journey and the slave ship',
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
    fig: 'The slave ship in plan',
  },
  {
    kicker: '2.5', title: 'Slave auctions and the domestic slave trade', sub: 'the “Second Middle Passage”',
    body: `
      <p class="lede">After Congress banned bringing enslaved people from abroad in ${M.IMPORT_BAN}, the trade turned inward. Over a million African Americans were sold from the upper South to the cotton and sugar lands of the lower South: the largest forced migration in American history.</p>
      <p>With imports banned, the enslaved population grew mainly through births, and the demand for laborers in the <b>lower South</b> (South Carolina, Georgia, Florida, Alabama, Mississippi, Louisiana and Texas) made enslaved people there especially valuable as commodities. Traders bought people in the <b>upper South</b>, in states like Virginia, Maryland, Kentucky, Tennessee and Missouri, and moved them south in chained columns called <b>coffles</b>, marching hundreds of miles, or by ship round Florida to New Orleans. The removal of Indigenous nations, as on the Trail of Tears, opened the land they were forced onto.</p>
      <p>About ${n(M.DOM.moved)} people were displaced this way between ${M.DOM.from} and ${M.DOM.to}: about ${M.DOM_RATIO.toFixed(1)} times the roughly ${n(T.usArrived)} who had come straight from Africa. Historians call it the <b>Second Middle Passage</b>. It broke up families, as children, spouses and parents were sold apart.</p>
      <p><b>The auction.</b> At auctions enslavers wielded the law and the doctrine of white supremacy over people’s bodies and minds: people were stripped and inspected, and those who resisted sale could be whipped in front of their families. Broadsides like one for an auction at the Charleston courthouse (1859) listed people by name and age alongside livestock and goods.</p>
      <p><b>Writing against it.</b> African American writers described the sale of human beings to counter the claim that slavery was benign. <b>Solomon Northup</b>, a free New Yorker kidnapped in Washington in 1841 and sold to Louisiana, told in <i>Twelve Years a Slave</i> (1853) of being driven to “Freeman’s slave pen” in New Orleans and sold there, separated from the other captives he had come to know.</p>
      <!-- Solomon Northup, Twelve Years a Slave (1853): https://www.gutenberg.org/ebooks/45631 -->
      <p>The figure: the upper South in <span style="color:var(--blue)">blue</span>, which sold people; the lower South in <span style="color:var(--red)">red</span>, which bought them; and the routes south, on foot and by sea.</p>`,
    cam: { target: [ST.atl - 8.2, 0, -4.3], az: 0, el: 58, dist: 28 }, lit: 'coffles', look: look('dom'), scene: 'dom',
    fig: 'The domestic slave trade',
  },
  {
    kicker: '2.6', title: 'Labor, culture and economy', sub: 'cotton, the census and who held the wealth',
    body: `
      <p class="lede">Enslaved people and their labor were foundations of the American economy, North and South, though they and their descendants were shut out of the wealth they embodied and produced.</p>
      <table class="data">
        <tr><th></th><th>crops</th><th>how people worked</th><th>what grew from it</th></tr>
        ${M.SYSTEMS.map(s => `<tr><td>${s.name}</td><td>${s.crops}</td><td>${s.how}</td><td>${s.culture}</td></tr>`).join('')}
      </table>
      <p>In the <b>gang system</b>, enslaved people worked together from sunup to sundown under an overseer’s watch, and made work songs with syncopated rhythms to keep the pace. In the <b>task system</b>, used for rice and indigo in the lowcountry, they worked alone to a daily quota with less supervision, which helped preserve African-based practices such as the <b>Gullah</b> creole language.</p>
      <p><b>Cotton and the census.</b> Eli Whitney’s cotton gin (${M.GIN}) made short-staple cotton profitable across the South, and production soared, from ${n(M.COTTON[0][1] * 1000)} bales in ${M.COTTON[0][0]} to ${n(M.COTTON.at(-1)[1] * 1000)} in ${M.COTTON.at(-1)[0]}. The enslaved population grew from ${n(C1790[2])} in ${C1790[0]} to ${n(C1860[2])} in ${C1860[0]}, about ${M.GROWTH.toFixed(1)} times as many.</p>
      <table class="data">
        <tr><th>census</th><th>enslaved</th><th>free Black</th></tr>
        ${M.CENSUS.map(([y, f, e]) => `<tr><td>${y}</td><td>${n(e)}</td><td>${n(f)}</td></tr>`).join('')}
      </table>
      <p><b>North and South.</b> Slavery tied the regions together. Northern banks, insurers, shippers and textile mills profited from cotton grown by enslaved people, so cities that took little part in the African trade still benefited from slavery’s economy. And because enslaved people earned no wages and had no legal right to own property, slavery entrenched a gap in wealth along racial lines that lasted long after it ended.</p>
      <p>The figure: the census on graph paper, enslaved people in <span style="color:var(--red)">red</span> (one figure in front per 250,000), free Black people in gray, and cotton in <span style="color:var(--blue)">blue</span> (one bale per 250,000 bales).</p>`,
    cam: { target: [ST.eco, 2.4, 0.8], az: 0, el: 20, dist: 31 }, lit: 'enslavedpop', look: {}, scene: 'eco',
    fig: 'Cotton and the census, 1790–1860',
  },
  {
    kicker: '2.7–2.8', title: 'Slavery and American law; the social construction of race', sub: 'slave codes, landmark cases and partus sequitur ventrem',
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
    fig: 'The law, 1650–1870',
  },
  {
    kicker: '2.9–2.10', title: 'Creating African American culture; Black pride and naming', sub: 'music, craft, language and the question of a name',
    body: `
      <p class="lede">Out of many African peoples and their encounters with European and Indigenous neighbors, enslaved people made a new culture: African American.</p>
      <p><b>Craft and memory.</b> African Americans brought African aesthetics to pottery and made quilting a medium of storytelling and memory. The potter <b>David Drake</b> (“Dave”), enslaved in Edgefield, South Carolina, signed and dated great stoneware jars, such as one of 1858, and inscribed some with verses, at a time when the state made it a crime to teach enslaved people to read. Coiled sweetgrass <b>rice fanner baskets</b> of the lowcountry follow Senegambian forms.</p>
      <p><b>Instruments and music.</b> From gourds and skins enslaved musicians rebuilt West African instruments: rattles, drums and the <b>banjo</b>. They blended Christian hymns with African performance (<b>call and response</b>, clapping, improvisation, syncopation) to create spirituals, the foundation of gospel and the blues; Senegambians and West Central Africans in Louisiana shaped the blues, whose musical system matches the Senegambian <i>fodet</i>.</p>
      <p><b>Spirituals</b> (also called sorrow songs and jubilee songs) voiced hardship and hope, kept faith and community alive, and carried coded meanings: songs of deliverance could signal a plan to escape on the Underground Railroad. <b>Language</b>, too, blended: Africans used to trading across languages built creoles such as <b>Gullah</b>, mixing West African and European tongues.</p>
      <p><b>What to call ourselves.</b> “African” was the most common name for people of African descent in the US until the late 1820s, chosen by free Black institutions such as the African Methodist Episcopal Church. Then the <b>American Colonization Society</b> (${M.ACS}), founded by white leaders to send free Black people to Africa, made the name a weapon. Many answered by stressing that they were Americans, and in letters to <i>Freedom’s Journal</i> (${M.FREEDOMS_JOURNAL}), <i>The Liberator</i> and <i>The Colored American</i>, and at the Colored Conventions from ${M.CONVENTIONS}, they debated names such as “Colored American.” Later generations chose Afro-American, Black and African American.</p>
      <table class="data">
        <tr><th>name</th><th>when it rose</th></tr>
        ${M.NAMES.map(x => `<tr><td>${x.name}</td><td>${x.era}</td></tr>`).join('')}
      </table>
      <p>The figure: forms carried from Africa in <span style="color:var(--red)">red</span> (banjo, drum, coiled basket), forms made new in America in <span style="color:var(--blue)">blue</span> (the quilt, Drake’s jar), and the names rising behind them in order (dates approximate).</p>`,
    cam: { target: [ST.cult, 0.9, -0.4], az: 0, el: 24, dist: 34 }, lit: 'african', look: {}, scene: 'cult',
    fig: 'Craft, music and names',
  },
  {
    kicker: '2.11–2.13', title: 'Stono, Fort Mose, Haiti and revolts in the United States', sub: 'refuge and rebellion',
    body: `
      <p class="lede">Enslaved people resisted every day, and sometimes rose up. Spanish Florida’s offer of freedom, the Haitian Revolution and the faith of Black churches all fed the struggle.</p>
      <p><b>Daily resistance.</b> Enslaved people slowed work, broke tools, took food and ran away. Churches gathered communities to celebrate, mourn, share news and, in the North, organize, and these daily acts sustained the larger movement toward abolition.</p>
      <p><b>Spanish Florida.</b> From the 1600s people escaping slavery in the Carolinas and Georgia fled to St. Augustine (founded 1565), where Spain offered freedom to those who became Catholic. In ${M.MOSE.y} the governor founded <b>Gracia Real de Santa Teresa de Mose</b> under <b>Francisco Menéndez</b>, a Senegambian who had fought the English in the Yamasee War: Fort Mose, the first sanctioned free Black town in what is now the United States.</p>
      <p><b>Stono</b> (${M.STONO.y}). Partly inspired by that promise, <b>Jemmy</b>, from the Angola region, led ${M.STONO.rebels} enslaved people in South Carolina, many of them Portuguese-speaking Catholics from the Kingdom of Kongo, burning plantations as they marched toward Florida. The colony crushed the revolt, passed its harsh code of ${M.STONO.code}, and invaded Florida, destroying Fort Mose in ${M.MOSE.destroyed}.</p>
      <p><b>Haiti</b> (${M.HAITI.from}–${M.HAITI.to}). The only revolt of enslaved people to overthrow a colonial, slaveholding government turned France’s richest colony, Saint-Domingue, into Haiti, a Black republic without slavery and the second independent nation in the Americas. Maroons spread word and led attacks, and many of the fighters had been soldiers in Kongo’s civil wars. The war’s cost led Napoleon to sell Louisiana to the United States (${M.HAITI.louisiana}), nearly doubling its size and opening land to slavery; France abolished slavery across its empire from ${M.HAITI.abolished[0]} to ${M.HAITI.abolished[1]}; sugar production shifted to Cuba, Brazil and the US. Refugees, planters with the people they enslaved, reached Baltimore, New York and Philadelphia, feeding fears that helped pass the Alien and Sedition Acts (1798). Haiti paid France an indemnity for its recognition (${M.HAITI.indemnity}) for about ${M.HAITI.years} years. To many African Americans Haiti showed the American Revolution’s unkept promise, and it remained a symbol of Black freedom and sovereignty.</p>
      <p><b>Revolts in the United States.</b> In ${M.REVOLTS[0].y} Africans brought from Santo Domingo to a Spanish colony on the South Carolina–Georgia coast led the earliest known revolt in what is now the US and escaped to nearby Indigenous communities. In ${M.DESLONDES.y} <b>Charles Deslondes</b>, inspired by Haiti, led up to ${M.DESLONDES.people} people toward New Orleans in the <b>German Coast Uprising</b>, the largest on US soil, before it was violently suppressed. Faith inspired <b>Denmark Vesey</b>’s planned rising in Charleston (1822) and <b>Nat Turner</b>’s rebellion in Virginia (1831). In ${M.CREOLE.y} <b>Madison Washington</b> led a mutiny on the slave ship <i>Creole</i>, bound from Virginia to New Orleans, and sailed it to the Bahamas, where Britain had abolished slavery (${M.CREOLE.britishAbolition}): ${M.CREOLE.freed} people went free.</p>
      <p>The figure: revolts in <span style="color:var(--red)">red</span> and refuges in <span style="color:var(--blue)">blue</span>, each rising in its year.</p>`,
    cam: { target: [ST.atl - 7.0, 0, -3.0], az: 0, el: 60, dist: 28 }, lit: 'revolts', look: look('revolt'), scene: 'revolt',
    fig: 'Revolts and refuges, 1526–1841',
  },
  {
    kicker: '2.14–2.15', title: 'Black organizing in the North; maroon societies', sub: 'free communities and self-emancipated ones',
    body: `
      <p class="lede">Free Black people built institutions of their own in the cities, and across the diaspora people who escaped slavery built whole communities beyond enslavers’ reach.</p>
      <p><b>Free communities.</b> The free Black population grew from ${n(C1790[1])} in ${C1790[0]} to ${n(C1860[1])} in ${C1860[0]}, about ${pct(M.FREE_1860)} of all Black Americans. More free Black people lived in the South than in the North, but everywhere they were few beside the enslaved. In Philadelphia, New York, New Orleans and other cities they founded <b>mutual-aid societies</b> that paid for schools, businesses and independent churches and supported Black writers and speakers.</p>
      <p><b>Black women activists.</b> <b>Maria W. Stewart</b>, in Boston, was the first Black woman to publish a political manifesto and one of the first American women to speak to public audiences. In her lecture “Why Sit Ye Here and Die?” (${M.STEWART.speech}) she protested the narrow, menial work open to free Black women in the North. Black women activists called attention to how race and gender discrimination intersected in their lives; they fought both for abolition and for women’s rights, opening a path to the suffrage movement and anticipating debates about race, gender and class still central to African American politics.</p>
      <p><b>Maroons.</b> People who escaped slavery and lived free in hidden places were called <b>maroons</b>. Some communities lasted a few years, others a century; they were made up of the self-emancipated and those born free among them, and in them African-based languages and practices blended and flourished, even as maroons faced illness, hunger and the constant threat of capture.</p>
      <table class="data">
        <tr><th>community</th><th>where and when</th></tr>
        ${M.MAROONS.map(m => `<tr><td>${m.name}</td><td>${m.note}</td></tr>`).join('')}
      </table>
      <p>Maroons were called <i>palenques</i> in Spanish America and <i>quilombos</i> in Brazil, where <b>Palmares</b> lasted nearly a century. Their leaders made war to defend their freedom, as <b>Bayano</b> did against Spain in Panama and <b>Queen Nanny</b> against the English in Jamaica; others signed treaties that obliged them to help put down slave revolts.</p>
      <p>The figure: maroon communities in <span style="color:var(--blue)">blue</span>, appearing one by one over the slave societies, in <span style="color:var(--red)">red</span>, that they escaped.</p>`,
    cam: { target: [ST.atl - 3.2, 0, -0.2], az: 0, el: 62, dist: 50 }, lit: 'maroons', look: look('maroon'), scene: 'maroon',
    fig: 'Maroon communities across the diaspora',
  },
  {
    kicker: '2.16–2.18', title: 'Brazil, Indigenous territory and the debate over emigration', sub: 'the diaspora compared, and where to be free',
    body: `
      <p class="lede">Slavery took different shapes across the diaspora and the continent, and free Black Americans debated whether freedom was to be won in the United States or found beyond it.</p>
      <p><b>Brazil</b> received more enslaved Africans than anywhere else: about half of the roughly ten million who survived the crossing, forced into sugar, gold, coffee, ranching and urban work. So many were African-born that communities preserved practices still alive today, such as <b>capoeira</b>, a martial art set to music and call and response, and the <b>congada</b>, honoring the king of Kongo and Our Lady of the Rosary. In ${M.BRAZIL.male} Muslim Africans led the <b>Malê</b> revolt in Salvador. Manumission was frequent under Iberian law and Catholic custom, so Brazil’s free population of African descent grew large long before ${M.BRAZIL.abolished}, when it became the last country in the Americas to abolish slavery. In the United States, by contrast, the enslaved population kept growing after the ${M.IMPORT_BAN} ban, through births, to about four million: some half of all enslaved people in the Americas by the Civil War.</p>
      <p><b>African Americans in Indigenous territory.</b> Some freedom seekers found refuge among the <b>Seminoles</b> of Florida, were welcomed as kin, and fought beside them against removal in the Second Seminole War (${M.SEMINOLE_WAR[0]}–${M.SEMINOLE_WAR[1]}). But the five large Indigenous nations of the Southeast also enslaved Black people, adopted slave codes and patrols, and took the people they enslaved with them on the Trail of Tears. Codifying racial slavery hardened racial lines, cut Black–Indigenous kinship ties and made mixed-race members outsiders.</p>
      <p><b>Emigration.</b> As abolition spread in Latin America and the Caribbean, some African Americans looked for freedom abroad. In ${M.CUFFEE.y} the merchant <b>Paul Cuffee</b> took ${M.CUFFEE.people} African Americans to Freetown, Sierra Leone. <b>Martin R. Delany</b>, in <i>The Condition, Elevation, Emigration, and Destiny of the Colored People of the United States</i> (${M.DELANY.book}), argued that Black Americans were “a nation within a nation,” denied equality, and urged emigration to Central or South America. Black-led emigration of this kind, rooted in Black nationalism, unity and self-determination, was distinct from the white-led American Colonization Society, which founded Liberia (1822) to remove free Black people from the US.</p>
      <!-- Delany (1852), ch. 1: https://www.gutenberg.org/ebooks/17154 -->
      <p><b>Staying.</b> Anti-emigrationists, Frederick Douglass among them, insisted on their birthright as Americans: abolition and equality were the nation’s own ideals, and they meant to win full citizenship at home. Even so, the Fugitive Slave Acts left formerly enslaved abolitionists open to recapture in the North, and many, Douglass included, spent years in Britain and Ireland, campaigning from there. Both sides pointed to the same paradox: a nation celebrating its independence while denying citizenship to millions and profiting from their labor.</p>
      <p>The figure: Brazil in <span style="color:var(--red)">red</span>; emigrants’ routes and destinations in <span style="color:var(--blue)">blue</span>, the Colonization Society’s Liberia and Indian Territory in gray.</p>`,
    cam: { target: [ST.atl - 2.0, 0, -0.8], az: 0, el: 62, dist: 60 }, lit: 'emigration', look: look('emig'), scene: 'emig',
    fig: 'Brazil, Indian Territory and the emigration routes',
  },
  {
    kicker: '2.19–2.20', title: 'Radical resistance, abolitionism and the Underground Railroad', sub: 'Walker, Garnet, Tubman',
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
    fig: 'The Underground Railroad',
  },
  {
    kicker: '2.21–2.22', title: 'Art, photography and gender in the slave narratives', sub: 'self-portraits in words and pictures',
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
    fig: 'Narratives and portraits',
  },
  {
    kicker: '2.23', title: 'The Civil War and Black communities', sub: 'fighting for freedom and citizenship',
    body: `
      <p class="lede">African Americans made the Civil War a war against slavery: by fleeing to Union lines, by working and nursing for the army, and by fighting in it.</p>
      <p>Thousands of enslaved people fled to Union lines as soon as the armies came near. Men served as soldiers and laborers; women as cooks, nurses, laundresses and spies. Free Black communities in the North raised money for refugees from slavery and went south to found schools and give medical care.</p>
      <p><b>Soldiers.</b> At first barred from fighting, Black men were enlisted once the Union needed men, especially after the Emancipation Proclamation (${M.EMANCIPATION}). Of some ${n(M.USCT.total)} who served in the army and navy, about ${n(M.USCT.free)} were free men from the North and about ${n(M.USCT.freed)} formerly enslaved men freed by Union troops and the Proclamation. They enlisted under unequal terms: a Black soldier was paid $${M.USCT.payBlack} a month to a white private’s $${M.USCT.payWhite} until Congress equalized pay in ${M.USCT.equalPay}, and captured Black soldiers risked enslavement or death. For many, service proved their claim to citizenship. The 54th Massachusetts, in which two of Frederick Douglass’s sons served, assaulted Fort Wagner in ${M.FORT_WAGNER}.</p>
      <p><b>At home.</b> Black communities in the North met violence from those who opposed Black military service and citizenship; in the New York draft riots of ${M.DRAFT_RIOTS}, mobs, largely of Irish immigrant workers resentful of the draft, attacked Black neighborhoods and killed Black New Yorkers. Black soldiers took lasting pride in saving the Union and ending slavery, though they were slow to be honored; poems such as Paul Laurence Dunbar’s “The Colored Soldiers” (1895) and the war’s photographs preserve their service.</p>
      <p>The figure: one figure per ${n(M.USCT.per)} soldiers, free Northerners in <span style="color:var(--blue)">blue</span> and formerly enslaved men in <span style="color:var(--red)">red</span>; beside them, a month’s pay.</p>`,
    cam: { target: [ST.war + 0.4, 0.9, 0.2], az: 0, el: 36, dist: 40 }, lit: 'freedmen', look: {}, scene: 'war',
    fig: 'Black soldiers of the Union',
  },
  {
    kicker: '2.24', title: 'Freedom days', sub: 'commemorating the ongoing struggle for freedom',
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
    fig: 'Freedom days through the year',
  },
];

const regFacts = () => M.REGIONS.map(r => [r.name.split(' (')[0], `${r.share}%`]);
export const PLATES = {
  regions: { text: 'The African regions that captives brought straight to what became the United States came from, raised to their share of arrivals (the CED’s map, from SlaveVoyages data). Senegambia and West Central Africa supplied nearly half; 2.7% are of unknown origin.', facts: regFacts },
  landings: { text: 'Brazil and the Caribbean, where the great majority of captives landed: Brazil alone took about half of all who survived the crossing.', facts: () => [['to Brazil', 'about half'], ['to the US directly', `about ${pct(T.usShare)}`]] },
  crossings: { text: 'The crossings to Charleston, drawn region by region. Routes are schematic: ships sailed by many paths and to many ports.', facts: s => { const r = M.crossNow(s.c); return [['region', r.name], ['shipped from', r.portName], ['share of US arrivals', `${r.share}%`]]; } },
  charleston: { text: 'Charleston, South Carolina: the center of the trade in the United States.', facts: () => [['arrivals direct from Africa', pct(T.charleston)], ['US total', `about ${n(T.usArrived)}`]] },
  lowersouth: { text: 'The lower South (the CED’s list): South Carolina, Georgia, Florida, Alabama, Mississippi, Louisiana and Texas. Cotton and sugar made it a buyer of people.', facts: () => [['states', M.LOWER.join(', ')]] },
  uppersouth: { text: 'The upper South, whose enslavers sold people south as tobacco lands wore out and cotton prices rose.', facts: () => [['states', M.UPPER.join(', ')]] },
  coffles: { text: 'The domestic slave trade: coffles marched overland to Natchez, and ships sailed round Florida to New Orleans.', facts: s => [['year', `${Math.round(M.domYear(s.c))}`], ['moved, 1808–1860', `over ${n(M.DOM.moved)}`], ['vs. direct from Africa', `${M.DOM_RATIO.toFixed(1)}×`]] },
  haiti: { text: 'Saint-Domingue, France’s richest colony, becomes Haiti: the only revolt of the enslaved to overthrow a slaveholding colony.', facts: () => [['revolution', `${M.HAITI.from}–${M.HAITI.to}`], ['Louisiana sold', `${M.HAITI.louisiana}`], ['indemnity to France', `from ${M.HAITI.indemnity}, about ${M.HAITI.years} years`]] },
  revolts: { text: 'Uprisings of enslaved people, each rising in its year.', facts: s => { const e = M.revAt(M.revYear(s.c)); return [['year', `${Math.round(M.revYear(s.c))}`], ['latest', e ? `${e.name}, ${e.y}` : '—']]; } },
  refuges: { text: 'Places of freedom: Fort Mose in Spanish Florida (1738) and the Bahamas, where the Creole’s people went free in 1841.', facts: () => [['Fort Mose', `${M.MOSE.y}–${M.MOSE.destroyed}`], ['the Creole', `${M.CREOLE.y}`]] },
  maroons: { text: 'Maroon communities: self-emancipated people living free, in swamps, mountains and forests across the diaspora.', facts: s => { const m = M.maroonNow(s.c); return [['now', m.name], ['where, when', m.note]]; } },
  plantations: { text: 'The slave societies maroons escaped: the US South, the Caribbean and Brazil’s plantation coast.', facts: () => [] },
  brazil: { text: 'Brazil: about half of those who survived the Middle Passage landed here; it was the last country in the Americas to abolish slavery.', facts: () => [['abolition', `${M.BRAZIL.abolished}`], ['Malê revolt', `${M.BRAZIL.male}`], ['Palmares', `${M.BRAZIL.palmares[0]}–${M.BRAZIL.palmares[1]}`]] },
  indian: { text: 'Indian Territory (present-day Oklahoma), where the federal government removed the Cherokee, Chickasaw, Choctaw, Muscogee (Creek) and Seminole nations, with the people some of them enslaved.', facts: () => [['enslaved by the nations', `nearly ${n(M.IT_ENSLAVED)}`], ['slavery ended', `${M.IT_TREATIES} treaties`]] },
  emigration: { text: 'Emigration and colonization: blue the Black-led ventures, gray the white-led American Colonization Society’s Liberia.', facts: s => { const e = M.emigNow(s.c); return [['to', `${e.name}, ${e.y}`], ['who', e.who]]; } },
  free: { text: 'Free soil: the free states of 1860, Canada (slavery abolished across the British Empire from 1834) and Mexico (abolition, 1829).', facts: () => [['free states', `${M.FREE.length}`]] },
  slavestates: { text: 'The fifteen slave states of 1860.', facts: () => [['states', `${M.LOWER.length + M.UPPER.length}`]] },
  ugrr: { text: 'Three of the many routes: from Maryland’s Eastern Shore through Philadelphia and New York to St. Catharines, Canada (Tubman’s way north); from Kentucky across the Ohio to Detroit; from Texas into Mexico.', facts: () => [['reached freedom', `an estimated ${n(M.UGRR.reached)}`], ['Fugitive Slave Acts', M.UGRR.fsa.join(', ')]] },
  ship: { text: 'Two decks of a slave ship in plan, after the Brooks print. A schematic, not a copy of the print.', facts: () => [['crossing', `up to ${M.BROOKS.days} days`]] },
  captives: { text: 'The people the 1789 print drew, filled in row by row as it packed them: about half of what ships of the kind carried.', facts: s => [['drawn so far', `${M.shipFill(s.c)} of ${M.BROOKS.drawn}`], ['died on the crossing', `about ${pct(M.DIED)}`]] },
  omitted: { text: 'What the diagrams left out: the barricade the crew fell back behind in a revolt, nets along the rails against captives leaping overboard, and the guns.', facts: () => [] },
  journey: { text: 'The three-part journey: capture and the march to the coast, the Middle Passage, and the final passage inland.', facts: s => { const j = M.journeyNow(s.c); return [['now', j.name], ['', j.time]]; } },
  toll: { text: 'Embarked and landed, 1501–1866 (SlaveVoyages estimates).', facts: () => [['embarked', n(T.embarked)], ['landed', n(T.landed)], ['died', pct(M.DIED)]] },
  enslavedpop: { text: 'Enslaved people counted by the census: the population grew mostly by births after the 1808 import ban.', facts: s => { const y = M.ecoYear(s.c); return [['year', `${Math.round(y)}`], ['enslaved', n(M.lerpSeries(M.CENSUS, y, 2))], ['1790 → 1860', `×${M.GROWTH.toFixed(1)}`]]; } },
  freepop: { text: 'Free Black people counted by the census.', facts: s => { const y = M.ecoYear(s.c); return [['year', `${Math.round(y)}`], ['free', n(M.lerpSeries(M.CENSUS, y, 1))]]; } },
  cotton: { text: 'Cotton bales a year (Historical Statistics of the United States). The series stops at 1850; sources differ after.', facts: s => { const y = Math.min(M.ecoYear(s.c), 1850); return [['year', `${Math.round(y)}`], ['bales', y < 1800 ? '—' : n(M.lerpSeries(M.COTTON, y) * 1000)]]; } },
  timeline: { text: 'Codes, cases and amendments, 1650–1870: red pins above the strip bound slavery tighter, blue pins below challenged it or ended it.', facts: s => { const y = M.lawYear(s.c), e = M.lawAt(y); return [['year', `${Math.round(y)}`], ['latest', e ? `${e.y}: ${e.text}` : '—']]; } },
  partus: { text: 'Partus sequitur ventrem: a child took the mother’s status. Free fathers, often the enslavers themselves, could not pass on their freedom, and the line stays enslaved.', facts: () => [['Virginia', '1662'], ['English common law', 'the father’s status']] },
  african: { text: 'Forms carried from West and Central Africa: the gourd banjo, the drum, the coiled sweetgrass basket.', facts: s => { const o = M.objNow(s.c); return [['now', o.name], ['', o.note]]; } },
  american: { text: 'Forms made new in America: the appliquéd quilt, and David Drake’s signed and inscribed stoneware.', facts: s => { const o = M.objNow(s.c); return [['now', o.name], ['', o.note]]; } },
  names: { text: 'The names African Americans chose for themselves, in the order they rose. Eras are approximate; several were used at once.', facts: () => M.NAMES.map(x => [x.name, x.era]) },
  women: { text: 'Books by women: Phillis Wheatley’s poems, Mary Prince’s and Sojourner Truth’s narratives, Harriet Jacobs’s Incidents.', facts: () => M.BOOKS.filter(b => b.pal === 'red').map(b => [`${b.y}`, b.who]) },
  men: { text: 'Books by men: Equiano, Walker, Douglass, Northup.', facts: () => M.BOOKS.filter(b => b.pal === 'blue').map(b => [`${b.y}`, b.who]) },
  carte: { text: 'A carte de visite: a small photograph on a card, sold and traded by the thousand. Sojourner Truth sold hers to fund her work.', facts: () => [['size', 'about 2½ × 4 in'], ['use', 'sold, traded, collected']] },
  freemen: { text: 'Free Black men from the North: about 50,000 of the 200,000 who served.', facts: () => [['served', `about ${n(M.USCT.free)}`]] },
  freedmen: { text: 'Formerly enslaved men, freed by Union troops and the Emancipation Proclamation: about 150,000.', facts: s => [['served', `about ${n(M.USCT.freed)}`], ['formed up', `${n(M.soldiersIn(s.c))} of ${n(M.USCT.total)}`]] },
  pay: { text: 'Pay a month: a Black soldier got $7 after a clothing deduction to a white private’s $13, until Congress equalized pay in 1864.', facts: () => [['white private', `$${M.USCT.payWhite}`], ['Black soldier', `$${M.USCT.payBlack}, then $${M.USCT.payWhite}`]] },
  wheel: { text: 'The year, January at the top, the pointer running once round it.', facts: s => [['day', `${Math.round(M.wheelDay(s.c))}`]] },
  usdays: { text: 'Freedom days in the United States: Emancipation Day, Juneteenth, July 5, and the Thirteenth Amendment’s ratification.', facts: () => M.DAYS.filter(d => d.pal === 'red').map(d => [d.name, `${d.y}`]) },
  westindies: { text: 'The First of August: emancipation in the British West Indies (1834), long celebrated by African American abolitionists.', facts: () => [['since', '1834']] },
};
