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
    kicker: 'Chapter 3', title: 'Cultural patterns and processes', sub: 'landscapes, diffusion, religion and language',
    body: `
      <p class="lede">Culture is everything a group of people learns and shares: its language, religion, food, dress, music, buildings and beliefs about what is right. It is not spread evenly over the earth. It begins in particular places, it moves, and where it settles it remakes the land.</p>
      <p>Human geography asks <b>where</b> a culture is found, <b>why there</b>, and <b>how it got there</b>. The unit has three big ideas. First, culture leaves a visible mark: the <b>cultural landscape</b> of houses, temples, fields and street plans. Second, culture is arranged in <b>regional patterns</b> (of language, religion and ethnicity) that can hold a country together or pull it apart. Third, culture <b>diffuses</b>: carried by migrants, spread by contact, imposed by empires, broadcast by phones, and changed by the places it reaches.</p>
      <p>The figure is that third idea on a world map: from ${red('red')} hearths, the four <b>universalizing</b> religions spread along their paths, each arriving in its year (Buddhism to Sri Lanka by about ${M.yr(SP['Sri Lanka'].b)}, Christianity to Rome within a generation of Jesus, Islam to Spain by ${SP['Spain'].b}); the ${blue('blue')} hearths of the <b>ethnic</b> religions, Hinduism in South Asia and Judaism in the Levant, stay largely where they began.</p>
      <table class="data">
        <tr><th>topic</th><th></th></tr>
        <tr><td>3.1</td><td>Introduction to culture</td></tr>
        <tr><td>3.2</td><td>Cultural landscapes</td></tr>
        <tr><td>3.3</td><td>Cultural patterns</td></tr>
        <tr><td>3.4</td><td>Types of diffusion</td></tr>
        <tr><td>3.5</td><td>Historical causes of diffusion</td></tr>
        <tr><td>3.6</td><td>Contemporary causes of diffusion</td></tr>
        <tr><td>3.7</td><td>Diffusion of religion and language</td></tr>
        <tr><td>3.8</td><td>Effects of diffusion</td></tr>
      </table>
      <p>Unit 3 is about 12–17% of the AP exam.</p>`,
    cam: { target: [ST.cover + 0.5, 0, 0.6], az: 0, el: 70, dist: 96 }, lit: 'spread', look: {}, scene: 'cover',
    fig: 'Hearths and paths of the major religions',
  },
  {
    kicker: '3.1', title: 'Introduction to culture', sub: 'traits, folk and popular culture, and how we judge others',
    body: `
      <p class="lede">Culture is the shared practices, technologies, attitudes and behaviors a society learns and passes on. Geographers study it piece by piece and place by place.</p>
      <p><b>Culture traits</b> are single elements of a culture: a food, a garment, a holiday, a word. Traits that go together form a <b>culture complex</b> (the traits of, say, Mexican culture or Sámi reindeer herding). A <b>cultural hearth</b> is the place where a trait or complex began. A trait can be a material thing, an <b>artifact</b> (a house, a tool); a social institution, a <b>sociofact</b> (a family structure, a school); or an idea, a <b>mentifact</b> (a belief, a value).</p>
      <p><b>Folk culture</b> is the traditional culture of a small, homogeneous group, often rural and isolated: handmade, slow to change, passed on by word and example, and closely tied to the local environment. It differs from place to place but changes little in one place over time. <b>Popular culture</b> is the culture of large, diverse, usually urban societies: mass-produced, fast-changing, spread by media and trade, and much the same from place to place. As it spreads it can replace local forms, leaving what Edward Relph called <b>placelessness</b>: landscapes that look alike wherever you are.</p>
      <table class="data">
        <tr><th></th><th>folk culture</th><th>popular culture</th></tr>
        <tr><td>group</td><td>small, homogeneous, often rural</td><td>large, diverse, often urban</td></tr>
        <tr><td>spreads by</td><td>relocation, slowly</td><td>hierarchical and contagious diffusion, fast</td></tr>
        <tr><td>over space</td><td>varies place to place</td><td>similar place to place</td></tr>
        <tr><td>over time</td><td>changes slowly</td><td>changes quickly (fads)</td></tr>
        <tr><td>examples</td><td>Amish dress, Kente cloth, folk housing</td><td>fast food, streaming music, sneakers</td></tr>
      </table>
      <p><b>Folk housing</b> is the classic example. The geographer Fred Kniffen traced the early American house types to three eastern hearths: ${list(M.FOLK.villages.map(v => `<b>${v.name}</b> (${v.house})`))}. Settlers carried each type west along the routes they migrated by, so the houses map the migrations. After 1945, mass-built suburban houses, the same from Maine to California, spread everywhere.</p>
      <p><b>Taboos</b>, restrictions on behavior imposed by custom, are traits too: most Hindus do not eat beef, and Muslims and Jews do not eat pork, which shapes the farming and the shops of whole regions.</p>
      <p><b>Judging other cultures.</b> <b>Ethnocentrism</b> is judging another culture by the standards of one’s own, usually as inferior. <b>Cultural relativism</b> is the attempt to understand a culture on its own terms, by its own values and environment. Geographers practice relativism as a method: to explain why people do what they do where they do it, before judging it.</p>
      <p>The figure: three villages, one in each of Kniffen’s hearths, each with its own house; then one ${red('red')}-roofed tract house replaces ${M.FOLK.swap[0].length} of the ${M.FOLK.per} houses in every village, and the three places start to look alike. (The villages are hypothetical.)</p>`,
    cam: { target: [ST.folk + 1.0, 0.3, 0.4], az: 0, el: 38, dist: 44 }, lit: 'tract', look: {}, scene: 'folk',
    fig: 'Folk houses and one tract house',
  },
  {
    kicker: '3.2', title: 'Cultural landscapes', sub: 'what people build, and what it says about them',
    body: `
      <p class="lede">A <b>cultural landscape</b> is the visible imprint of human activity on the land: fields, fences, houses, places of worship, roads, signs. Carl Sauer (1925) put it simply: culture is the agent, the natural area is the medium, the cultural landscape is the result. Reading a landscape tells you who lives there and what they value.</p>
      <p><b>Sequent occupance.</b> A place is occupied by one group after another, and each leaves a layer: Derwent Whittlesey (1929) called this <b>sequent occupance</b>. Istanbul’s <b>Hagia Sophia</b> is the textbook case. Justinian built it as a church, finished in ${HS.built}; the crusaders made it a Latin cathedral (${HS.latin.join('–')}); after the Ottoman conquest of ${HS.mosque} it became a mosque, and four minarets rose around it; the secular Turkish Republic made it a museum in ${HS.museum}; in ${HS.again} it became a mosque again. Each use left its mark: Christian mosaics under the Ottoman plaster, Arabic medallions under the Byzantine dome.</p>
      <p><b>Traditional and postmodern architecture.</b> <b>Traditional</b> architecture uses local materials and local designs suited to the climate and the culture: adobe in the dry Southwest, stilt houses in the flooded tropics, thick-walled courtyard houses in the Middle East. <b>Postmodern</b> architecture, from the late twentieth century, mixes styles playfully, while the glass-and-steel <b>skyscraper</b> has become the global sign of economic power (the Burj Khalifa in Dubai, 828 m, opened in 2010). Global styles can produce placelessness; local ones express identity.</p>
      <p><b>Sacred spaces</b> are places a religion holds holy, and they mark the landscape: Mecca, toward which Muslims pray; Jerusalem’s Old City, holy to Jews (the Western Wall), Christians (the Church of the Holy Sepulchre) and Muslims (the Dome of the Rock and al-Aqsa), and so long contested; Varanasi on the Ganges for Hindus; Bodh Gaya for Buddhists; the Golden Temple at Amritsar for Sikhs. Religion also shapes the everyday landscape: church steeples, minarets, pagodas, cemeteries, roadside shrines.</p>
      <p><b>Land-use patterns</b> carry culture too. French settlers laid out <b>long lots</b>, narrow strips reaching back from a river, in Quebec and Louisiana; the original British colonies used <b>metes and bounds</b>, irregular plots bounded by trees, streams and stones; the US Land Ordinance of 1785 imposed the <b>township and range</b> grid of square miles across the West. Fly over the Midwest and you see the grid.</p>
      <table class="data">
        <tr><th>the Hagia Sophia</th><th>from</th><th>under</th></tr>
        ${M.HS_USE.map(r => `<tr><td>${r.use}</td><td>${r.from}</td><td>${r.who}</td></tr>`).join('')}
      </table>
      <p>The figure: the building rises on the layers of its uses, ${blue('blue')} the church, ${red('red')} the mosque (and its minarets), gray the museum; the timeline below runs from ${M.LAND.from} to today.</p>`,
    cam: { target: [ST.land, 1.6, 1.8], az: -14, el: 20, dist: 44 }, lit: 'layers', look: {}, scene: 'land',
    fig: 'Sequent occupance: the Hagia Sophia',
  },
  {
    kicker: '3.3', title: 'Cultural patterns', sub: 'regions of language, religion and ethnicity',
    body: `
      <p class="lede">Language, religion and ethnicity are spread over the earth in <b>regional patterns</b>, and those patterns shape how people use space, who belongs where, and whether a country holds together.</p>
      <p><b>Religion.</b> Most countries have a majority religion, and the regions are clear: Christianity across the Americas, Europe, Russia, southern Africa and Oceania; Islam from North Africa through the Middle East and Central Asia to Indonesia; Hinduism in India and Nepal; Buddhism in mainland Southeast Asia, Sri Lanka and Mongolia. In East Asia most people follow no single religion, or blend folk religion, Buddhism and Confucian or Daoist ideas.</p>
      <table class="data">
        <tr><th>the world, 2020</th><th>%</th><th>billion</th></tr>
        ${M.SHARES.map(r => `<tr><td>${r.name}</td><td>${r.pct}</td><td>${r.bn < 0.1 ? 'under 0.1' : r.bn.toFixed(1)}</td></tr>`).join('')}
      </table>
      <p>(Pew Research Center, 2025. “Unaffiliated” are those who claim no religion; most live in China.)</p>
      <p><b>Language and ethnicity.</b> An <b>ethnicity</b> is a group’s identity with a shared ancestry, cultural tradition and often a homeland; language and religion are often its markers. Within a country, ethnic groups cluster: <b>ethnic enclaves</b> such as Chinatowns, Miami’s Little Havana or Dearborn’s Arab American neighborhoods let migrants keep their language, food and worship, and they reshape the landscape with signs, shops and temples.</p>
      <p><b>Centripetal and centrifugal forces.</b> A <b>centripetal</b> force unites a state: a shared language or religion, a national anthem and holidays, good transport, a common enemy. A <b>centrifugal</b> force divides it. In <b>Belgium</b> the Dutch-speaking Flemish north and French-speaking Walloon south have their own parties and governments. French-speaking <b>Quebec</b> voted on independence in ${Q.first} (${Q.first_yes}% yes) and ${Q.y}, when it lost by a hair: ${Q.yes}% yes to ${Q.no}% no. In <b>Sri Lanka</b> the mostly Buddhist, Sinhala-speaking majority and the mostly Hindu, Tamil-speaking minority fought a civil war from 1983 to 2009. The same trait can work either way: a shared language unites; two languages can divide.</p>
      <p><b>Ethnicity and gender in space.</b> Cultures assign spaces to groups. Segregation, by law (South Africa’s apartheid) or by custom and housing markets, puts ethnic groups in separate neighborhoods. Gender shapes space too: in many places women’s access to public space, schools and jobs is limited (Saudi Arabia let women drive only in June 2018), and the home and the market are gendered places. Such attitudes change over time and differ from place to place.</p>
      <p>The figure: each country’s majority religion (Pew’s estimates for 2010), ${red('red')} Christian, ${blue('blue')} Muslim, gray Hindu or Buddhist, white no majority; behind it, the world’s shares in 2020.</p>`,
    cam: EASEL(ST.pattern), lit: 'christian', look: {}, scene: 'pattern',
    fig: 'Where each religion is the majority',
  },
  {
    kicker: '3.4', title: 'Types of diffusion', sub: 'how a trait gets from its hearth to everywhere else',
    body: `
      <p class="lede"><b>Diffusion</b> is the spread of a trait from its <b>hearth</b> to other places. There are two families: in <b>relocation diffusion</b> people move and take the trait with them; in <b>expansion diffusion</b> the trait spreads outward while staying strong at home.</p>
      <p><b>Relocation diffusion.</b> Migrants carry their language, religion and food to a new place, skipping the places between: Hmong refugees from Laos brought their culture to Minnesota; Irish Catholics brought theirs to Boston; Christianity reached the Americas with Spanish and Portuguese colonists. The trait does not necessarily keep spreading from the new place.</p>
      <p><b>Expansion diffusion</b> takes three forms:</p>
      <ul>
        <li><b>Contagious</b>: from person to person and place to place, the nearest first, like a disease (COVID-19), a rumor or a viral video. Distance matters: the farther from the hearth, the later and weaker (<b>distance decay</b>).</li>
        <li><b>Hierarchical</b>: from the most important people or places to the less important, the <b>urban hierarchy</b> from big cities down to towns, skipping the countryside between: fashion and new technology reach New York, London and Tokyo before small towns. <b>Reverse hierarchical</b> diffusion runs the other way: Walmart opened in ${M.WALMART.y} in ${M.WALMART.where}, and spread through small towns before entering big cities; hip-hop rose from the Bronx’s neighborhoods to the mainstream.</li>
        <li><b>Stimulus</b>: the underlying idea spreads, but the trait itself changes as it is adopted. Sequoyah, who could not read English, saw that writing worked and in ${M.SEQUOYAH} created a syllabary for Cherokee; McDonald’s in India sells no beef, the Big Mac reworked as a chicken burger.</li>
      </ul>
      <p>Real diffusion mixes types: a new song may jump between big cities (hierarchical), spread friend to friend (contagious), and be remixed in each country (stimulus). <b>Barriers</b> slow it: distance, mountains and oceans, language, religion, and governments that censor or ban.</p>
      <p>The figure: one set of ${M.TOWN_N} hypothetical towns, sized by the rank-size rule, five times over. In each the ${red('red')} trait spreads from the ringed hearth in a different order; in stimulus diffusion it arrives changed (${blue('blue')}); in relocation diffusion migrants carry it across the region to ${M.DIFF.find(d => d.key === 'relocation').t.filter(Number.isFinite).length - 1} towns, and the other ${M.RELOC.never} never get it.</p>`,
    cam: { target: [ST.types + 1.2, 0, 0.8], az: 0, el: 62, dist: 72 }, lit: 'contagious', look: {}, scene: 'types',
    fig: 'Five ways a trait spreads',
  },
  {
    kicker: '3.5', title: 'Historical causes of diffusion', sub: 'colonialism, imperialism and trade',
    body: `
      <p class="lede">Before the modern age of communication, culture spread mostly where people went: with <b>colonialism</b> (settling and ruling other lands), <b>imperialism</b> (controlling other peoples, with or without settling them) and <b>trade</b>.</p>
      <p><b>Colonialism and imperialism.</b> From the 1490s European empires carried their languages, religions and customs around the world, by relocation (settlers) and by imposing them on the colonized (schools, churches, courts and offices that worked in the colonizer’s language). The result is on the map today: on this map English is an official language in ${CO.english.length} countries, Spanish or Portuguese in ${CO.iberian.length}, and French in ${CO.french.length}. Spanish missions converted much of the Americas to Catholicism; British rule made English the language of government in India, Nigeria and Kenya. Indentured laborers moved by the British from India to Trinidad, Fiji and Mauritius carried Hinduism with them.</p>
      <p><b>Trade.</b> Merchants spread ideas as well as goods. Muslim traders carried Islam along the Indian Ocean to the Swahili coast and to Indonesia, now the largest Muslim-majority country; the Silk Roads carried Buddhism to China.</p>
      <p><b>Lingua franca.</b> When people with different languages must deal with each other, they use a <b>lingua franca</b>, a common language of trade and diplomacy: <b>Swahili</b> across East Africa, Latin in medieval Europe, Arabic across the Islamic world, Russian in the Soviet Union, and today <b>English</b>, the language of business, science, aviation and the internet.</p>
      <p><b>Pidgins, creoles and creolization.</b> Where colonizers, traders and enslaved or indentured workers met, simplified mixed languages, <b>pidgins</b>, grew up for basic communication. When children grow up speaking a pidgin as their first language, it becomes a full <b>creole</b>: ${M.CREOLES.map(c => `${c.name} (${c.base}-based, ${c.where})`).join('; ')}. <b>Creolization</b> is this blending of cultures into something new, in language, music and food alike.</p>
      <p>The figure: the empires’ sea lanes from London, Seville, Lisbon and Paris; then the countries where the colonizers’ languages are official today, ${red('red')} English, ${blue('blue')} Spanish or Portuguese, gray French (where two are, the one more people speak; French counts where it is now a “working” language).</p>`,
    cam: MAP(ST.hist), lit: 'english', look: {}, scene: 'hist',
    fig: 'The languages of empire',
  },
  {
    kicker: '3.6', title: 'Contemporary causes of diffusion', sub: 'globalization, communication and the shrinking world',
    body: `
      <p class="lede">Today culture spreads less by ships and soldiers than by screens. <b>Globalization</b>, the growing interconnection of the world’s economies, politics and cultures, has made diffusion faster and wider than ever.</p>
      <p><b>Communication technology.</b> The telephone, radio, television, and above all the <b>internet</b> and <b>social media</b> let a trait cross the world in hours. The share of the world’s people online rose from ${M.val(M.INTERNET, 2005)}% in 2005 to ${M.val(M.INTERNET, 2024)}% in 2024 (ITU). Korean pop music, Japanese anime and Nigerian films reach global audiences directly; English spreads as the language of the web.</p>
      <p><b>Time-space compression.</b> As transport and communication speed up, places feel closer together: David Harvey called this <b>time-space compression</b>, and Donald Janelle measured <b>time-space convergence</b>, the shrinking of travel time between places. The relative distance between places shrinks even though their absolute distance does not. One consequence is weaker <b>distance decay</b>: a trend can appear in Seoul and São Paulo at once.</p>
      <table class="data">
        <tr><th>era</th><th>fastest common travel</th><th>speed</th></tr>
        ${M.ERAS.map(r => `<tr><td>${r.era}</td><td>${r.how}</td><td>${r.text}</td></tr>`).join('')}
      </table>
      <p>(Harvey, 1989, after McHale.)</p>
      <p><b>Urbanization.</b> Cities are where diffusion happens fastest: dense, diverse, connected to other cities. The world’s urban share rose from about ${M.URBAN[1950]}% in 1950 to ${M.URBAN[2018]}% in 2018 and is projected to reach ${M.URBAN[2050]}% by 2050 (UN). Migrants to cities trade folk culture for popular culture, and bring their own traits to the city.</p>
      <p><b>The results.</b> Globalization pushes toward <b>cultural convergence</b>, cultures growing more alike (the same brands, shows and fashions everywhere), but also provokes <b>divergence</b> and resistance: governments protect national languages and media, and communities revive local traditions. Global and local blend into <b>glocalization</b>: a global product adapted to a local culture.</p>
      <p>The figure: four globes, each as big as the time it took to go around the world in its era; and the ${red('red')} share of people online, 2005–2024.</p>`,
    cam: { target: [ST.now - 1.4, 2.8, 0], az: 0, el: 8, dist: 64 }, lit: 'globes', look: {}, scene: 'now',
    fig: 'The shrinking world',
  },
  {
    kicker: '3.7', title: 'Diffusion of religion and language', sub: 'families, branches, hearths and paths',
    body: `
      <p class="lede">Languages and religions are the deepest traits a culture carries, and their present map is the record of how they diffused.</p>
      <p><b>Language families.</b> Languages are grouped by common ancestry: a <b>family</b> (Indo-European), its <b>branches</b> (Germanic, Romance), its <b>groups</b> (West Germanic), and the languages themselves (English, German). <b>Indo-European</b> is the largest family by speakers, spoken by nearly half of humanity; then <b>Sino-Tibetan</b> (Chinese languages, Tibetan, Burmese), then Niger-Congo, Afro-Asiatic (Arabic, Hebrew, Amharic), Austronesian (Indonesian, Malay, Tagalog, Malagasy), Dravidian (Tamil, Telugu) and others.</p>
      <p><b>Indo-European’s hearth</b> is debated. The <b>Kurgan hypothesis</b> puts it on the steppes north of the Black and Caspian Seas about 4000–3000 BCE, spread by horse-riding herders, partly by conquest. The <b>Anatolian hypothesis</b> puts it in Anatolia (Turkey) earlier, spread peacefully with farming. After 1492, colonization carried it by relocation to the Americas, Siberia, Australia and New Zealand.</p>
      <p><b>English</b> is a West Germanic language brought to Britain by Angles, Saxons and Jutes in the 400s; the Norman conquest of 1066 added thousands of French words. ${nIE} of the ten languages with the most speakers are Indo-European:</p>
      <table class="data">
        <tr><th>language</th><th>family</th><th>speakers (millions)</th></tr>
        ${M.TOP.map(r => `<tr><td>${r.lang}</td><td>${r.fam}</td><td>${n(r.m)}</td></tr>`).join('')}
      </table>
      <p>(Ethnologue, 2023, first and second language.)</p>
      <p><b>Universalizing and ethnic religions.</b> A <b>universalizing</b> religion seeks converts everywhere: <b>Christianity</b>, <b>Islam</b>, <b>Buddhism</b> and <b>Sikhism</b>. Each has a founder and a hearth, and each spread by both relocation (missionaries, migrants) and expansion (hierarchical, when rulers converted: Armenia’s king in ${SP['Armenia'].b}, Vladimir of Kyiv in ${SP['Kyiv'].b}; contagious, through trade). An <b>ethnic</b> religion is tied to a people and a homeland and seldom seeks converts: <b>Hinduism</b> (most of its followers live in India and Nepal) and <b>Judaism</b> (spread over the world by relocation, the diaspora, but not by conversion).</p>
      <table class="data">
        <tr><th>religion</th><th>hearth</th><th>began</th><th>kind</th></tr>
        ${M.HEARTHS.map(h => `<tr><td>${h.rel}</td><td>${h.place}</td><td>${h.when}</td><td>${h.kind}</td></tr>`).join('')}
      </table>
      <p><b>Branches.</b> Christianity split into Eastern Orthodox and Roman Catholic (1054) and then Protestant (from 1517); Islam into Sunni (about 87–90% of Muslims) and Shia (10–13%, most in Iran and Iraq); Buddhism into Theravada (Sri Lanka and mainland Southeast Asia), Mahayana (East Asia) and Vajrayana (Tibet).</p>
      <p>The figure: Indo-European (${red('red')}) spreading from the steppe hearth across Eurasia, then with colonization across the oceans; ${blue('blue')} Sino-Tibetan and gray Afro-Asiatic; behind, the family’s tree.</p>`,
    cam: EASEL(ST.lang), lit: 'ie', look: {}, scene: 'lang',
    fig: 'The Indo-European family',
  },
  {
    kicker: '3.8', title: 'Effects of diffusion', sub: 'assimilation, acculturation, syncretism and multiculturalism',
    body: `
      <p class="lede">When cultures meet, through migration, conquest or media, each can change the other. Geographers name the outcomes by how much of each culture survives.</p>
      <ul>
        <li><b>Assimilation</b>: a group gives up its own traits and takes on those of the dominant culture until it is indistinguishable from it. Often forced: from 1879 the Carlisle Indian Industrial School and the boarding schools modeled on it took Native American children from their families and banned their languages and religions, in the words of its founder, Richard Henry Pratt, to “kill the Indian in him, and save the man.” Third-generation immigrants who speak only English have, in language, assimilated.</li>
        <li><b>Acculturation</b>: a group adopts some traits of another culture while keeping its own core: immigrants who learn English and American dress for work but keep their religion, food and festivals at home.</li>
        <li><b>Syncretism</b>: traits from two cultures fuse into a new one. Santería in Cuba and Vodou in Haiti blend West African (Yoruba and Fon) religion with Catholicism; Mexico’s Día de los Muertos joins Mesoamerican rites for the dead to the Catholic All Souls’ Day; Tex-Mex food and “Spanglish” blend too.</li>
        <li><b>Multiculturalism</b>: several cultures live side by side in one society, each keeping its identity within a shared civic frame. Canada made it national policy in ${M.CANADA.policy} and law in the Canadian Multiculturalism Act of ${M.CANADA.act}; big cities such as Toronto, London and New York are multicultural in practice.</li>
      </ul>
      <p><b>Convergence and divergence.</b> <b>Cultural convergence</b> is cultures becoming more alike through contact and diffusion: globalization’s shared brands, music and technology. <b>Cultural divergence</b> is cultures growing apart, often to protect identity: the Amish limiting technology; Quebec’s Charter of the French Language (1977) requiring French on signs and in schools; France’s quotas for French-language music on the radio.</p>
      <p>The outcomes are not fixed stages. One family can assimilate in language, acculturate in dress and keep its religion; and the dominant culture changes too (English took thousands of words from the peoples it met).</p>
      <p>The figure: four meetings of the same ${blue('blue')} minority and ${red('red')} majority, each trait a block (${M.TRAITS.join(', ')}). In assimilation all ${M.OUTCOMES[0].swap.length} turn red; in acculturation only ${list(M.OUTCOMES[1].swap.map(j => M.TRAITS[j]))}; in syncretism ${list(M.OUTCOMES[2].blend.map(j => M.TRAITS[j]))} blend; in multiculturalism nothing is given up, and a shared civic frame forms under both. (Hypothetical.)</p>`,
    cam: { target: [ST.effects + 0.4, 1.2, 0.4], az: 0, el: 20, dist: 64 }, lit: 'syncretism', look: {}, scene: 'effects',
    fig: 'Four outcomes of cultural contact',
  },
];

const spreadFacts = s => { const y = M.coverYear(s.c), k = M.spreadNow(y); return [['year', M.yr(y)], ['latest arrival', k ? `${H(k.rel).rel} to ${k.to}, ${M.yr(k.b)}` : '—'], ['paths drawn', `${M.spreadCount(y)} of ${M.SPREAD.length}`]]; };
const diffPlate = d => ({ text: `${d.name} diffusion (${d.kind}): ${d.rule}. For example: ${d.ex}.`, facts: s => [['adopted', `${M.adopted(s.c, d)} of ${M.TOWN_N} towns`], ['hearth', `the town ranked ${d.hearth.rank} by size`]] });
const outPlate = (o, k) => ({ text: `${o.name}: ${o.text}.`, facts: s => [['traits changed', `${M.effCount(s.c, k)} of ${M.TRAITS.length}`], ['kept', M.TRAITS.filter(t => ![...o.swap, ...o.blend].includes(M.TRAITS.indexOf(t))).join(', ') || 'none']] });
const langPlate = (k, text) => ({ text, facts: () => [['countries on the map', `${CO[k].length}`], ['for example', CO[k].slice(0, 4).join(', ')]] });

export const PLATES = {
  spread: { text: 'The universalizing religions spreading from their hearths, each path drawn to its dated arrival: by missionaries, traders, conquest and the conversion of rulers, and after 1492 by colonization.', facts: spreadFacts },
  hearths: { text: 'The hearths of the four universalizing religions, each with a founder: Buddhism at Bodh Gaya, Christianity in Jerusalem and Galilee, Islam at Mecca, Sikhism in the Punjab.', facts: () => M.HEARTHS.filter(h => h.kind === 'universalizing').map(h => [h.rel, `${h.place}, ${h.when}`]) },
  ethnic: { text: 'The ethnic religions stay mostly near their hearths: Hinduism in South Asia (India and Nepal shown), Judaism in the Levant, carried abroad by the diaspora but not by seeking converts.', facts: () => M.HEARTHS.filter(h => h.kind === 'ethnic').map(h => [h.rel, `${h.place}, ${h.when}`]) },
  ...Object.fromEntries(M.FOLK.villages.map((v, i) => [v.key, { text: `Folk housing of the ${v.name} hearth (Kniffen, 1965): ${v.house}. Built by hand from local materials, it differs from the other hearths’ houses but changes little over time.`, facts: s => [['local houses standing', `${M.FOLK.per - [0, 1, 2].filter(k => M.folkSwap(s.c, i, k) > 0.5).length} of ${M.FOLK.per}`]] }])),
  tract: { text: 'Popular culture’s house: one mass-built design, the same in every region, spreading fast and replacing the local styles (placelessness).', facts: s => { const k = M.folkCounts(s.c); return [['tract houses', `${k.pop} of ${k.all}`], ['folk houses', `${k.folk} of ${k.all}`]]; } },
  layers: { text: 'Sequent occupance (Whittlesey): each occupant of a place leaves a layer of its culture on the landscape, built on the layers before.', facts: s => { const y = M.landYear(s.c); return [['year', `${Math.round(y)}`], ['layers', `${M.HS_USE.filter(r => r.from <= y).length} of ${M.HS_USE.length}`]]; } },
  hagia: { text: `The Hagia Sophia, Istanbul, built for Justinian and finished in ${HS.built}: a church, then (from ${HS.mosque}) a mosque, then (from ${HS.museum}) a museum, and since ${HS.again} a mosque again.`, facts: s => { const k = M.hsUse(M.landYear(s.c)); return [['now', k ? k.use : '—'], ['under', k ? k.who : '—']]; } },
  minarets: { text: 'The four minarets the Ottomans added after 1453, the last two designed by Sinan: a mosque’s mark on a Byzantine church.', facts: () => [['added', 'from Mehmed II to Selim II'], ['the conquest', `${HS.mosque}`]] },
  uses: { text: 'Its uses on a timeline, 500 to today: the church (blue, with the crusaders’ Latin cathedral below), the mosque (red), the museum (gray), the mosque again.', facts: () => M.HS_USE.map(r => [`${r.from}`, r.use]) },
  christian: { text: 'Countries where over half the people are Christian (Pew, 2010): the Americas, Europe, Russia, most of Africa south of the Sahel, Oceania and the Philippines.', facts: () => [['countries on the map', `${M.MAJ.christian.length}`], ['Christians, world 2020', `${S('christian').pct}%`]] },
  muslim: { text: 'Countries where over half the people are Muslim (Pew, 2010): North Africa and the Sahel, the Middle East, Central Asia, Pakistan, Bangladesh, Malaysia and Indonesia.', facts: () => [['countries on the map', `${M.MAJ.muslim.length}`], ['Muslims, world 2020', `${S('muslim').pct}%`]] },
  dharmic: { text: 'Hindu-majority India and Nepal, and Buddhist-majority Myanmar, Thailand, Laos, Cambodia, Sri Lanka and Mongolia (Pew, 2010).', facts: () => [['Hindu majority', list(M.MAJ.hindu)], ['Buddhist majority', `${M.MAJ.buddhist.length} countries`], ['Hindus, world 2020', `${S('hindu').pct}%`]] },
  shares: { text: 'The world’s people by religion in 2020 (Pew Research Center, 2025): Christians and Muslims together over half; the unaffiliated a quarter.', facts: () => M.SHARES.map(r => [r.name, `${r.pct}%`]) },
  ...Object.fromEntries(M.DIFF.map(d => [d.key, diffPlate(d)])),
  english: langPlate('english', 'English as an official language: the legacy of the British Empire (and of the United States in the Philippines and Liberia), and of settler colonies that became English-speaking nations.'),
  iberian: langPlate('iberian', 'Spanish or Portuguese as an official language: the legacy of Spain’s and Portugal’s empires, from the 1490s, in Latin America and in Angola and Mozambique.'),
  french: langPlate('french', 'French as an official or working language: France’s empire in West and Central Africa and the Indian Ocean, and Belgium’s in the Congo.'),
  globes: { text: 'The shrinking world (Harvey, 1989): each globe’s size is in proportion to the time a trip takes at the best average speed of its era. Faster travel made the world feel smaller: time-space compression.', facts: s => { const k = M.eraNow(s.c); return k < 0 ? [['era', '—']] : [['era', M.ERAS[k].era], ['by', M.ERAS[k].how], ['size against 1500–1840', `1/${Math.round(M.ERAS[k].mph / M.ERAS[0].mph)}`]]; } },
  online: { text: 'The share of the world’s people using the internet (ITU, via the World Bank): the newest channel of diffusion.', facts: s => { const y = M.nowYear(s.c); return [['year', `${Math.floor(y)}`], ['online', `${M.at(M.INTERNET, y).toFixed(0)}%`]]; } },
  ie: { text: 'Indo-European, by the main language of each country: spread across Eurasia from its hearth (the steppe, or Anatolia), then by colonization and settlement to the Americas, Siberia and Oceania.', facts: () => [['top-ten languages in it', `${nIE} of 10`], ['branches', M.IE_TREE.slice(0, 4).map(b => b.branch.split(' ')[0]).join(', ')]] },
  sino: { text: 'Sino-Tibetan, the second-largest family: the Chinese languages (Mandarin above all), Tibetan and Burmese.', facts: () => [['Mandarin speakers', `${n(M.TOP.find(r => r.id === 'cmn').m)} million`]] },
  afro: { text: 'Afro-Asiatic: the Semitic languages (Arabic, Hebrew, Amharic), the Berber and Cushitic languages (Somali) and Hausa.', facts: () => [['Standard Arabic speakers', `${M.TOP.find(r => r.id === 'arb').m} million`]] },
  tree: { text: 'The Indo-European family tree: Proto-Indo-European, reconstructed from its descendants, and its branches with a few languages each.', facts: () => M.IE_TREE.map(b => [b.branch, b.langs]) },
  ...Object.fromEntries(M.OUTCOMES.map((o, k) => [o.key, outPlate(o, k)])),
};
