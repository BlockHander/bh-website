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
    kicker: 'Chapter 4', title: 'Political patterns and processes', sub: 'states, boundaries and sovereignty',
    body: `
      <p class="lede">The land surface of the earth is almost all divided among states, and the lines between them are among the most consequential things people have ever drawn. Political geography asks how that map was made, who it serves, and what pulls it apart or holds it together.</p>
      <p>The unit moves from the pieces to the forces. First the vocabulary: <b>state</b>, <b>nation</b>, <b>sovereignty</b>, and the ways nations and states fit or fail to fit. Then the processes that drew the map: <b>colonialism</b>, <b>imperialism</b>, <b>independence</b> and <b>devolution</b>. Then <b>boundaries</b>, how they are classified, how they are made, and how they work at sea and inside a state. Last, the <b>forms of government</b> and the <b>centrifugal</b> and <b>centripetal forces</b> that challenge or strengthen sovereignty, from separatist movements to the European Union.</p>
      <p>Scale matters throughout: a boundary dispute is local and global at once, a supranational organization works above the state, and redistricting works below it.</p>
      <p>The figure is the world’s states, each raised to one of four heights so that no two neighbors share one and every boundary is inked; in ${red('red')}, one at a time, states this chapter visits.</p>
      <table class="data">
        <tr><th>topic</th><th></th></tr>
        <tr><td>4.1</td><td>Introduction to political geography</td></tr>
        <tr><td>4.2</td><td>Political processes</td></tr>
        <tr><td>4.3</td><td>Political power and territoriality</td></tr>
        <tr><td>4.4</td><td>Defining political boundaries</td></tr>
        <tr><td>4.5</td><td>The function of political boundaries</td></tr>
        <tr><td>4.6</td><td>Internal boundaries</td></tr>
        <tr><td>4.7</td><td>Forms of governance</td></tr>
        <tr><td>4.8</td><td>Defining devolutionary factors</td></tr>
        <tr><td>4.9</td><td>Challenges to sovereignty</td></tr>
        <tr><td>4.10</td><td>Consequences of centrifugal and centripetal forces</td></tr>
      </table>
      <p>Unit 4 is about 12–17% of the AP exam.</p>`,
    cam: { target: [ST.cover + 0.5, 0, 0.6], az: 0, el: 64, dist: 76 }, lit: 'example', look: {}, scene: 'cover',
    fig: 'The world’s states',
  },
  {
    kicker: '4.1', title: 'Introduction to political geography', sub: 'states, nations and how they fit',
    body: `
      <p class="lede">A <b>state</b> is a political unit: a territory with a permanent population, a government and <b>sovereignty</b>, the recognized right to govern itself without outside interference. A <b>nation</b> is a people: a group that shares a culture, often a language, religion, history and a sense of belonging together.</p>
      <p><b>The state.</b> The modern idea of sovereign, territorial states is usually traced to the Peace of Westphalia (${M.WESTPHALIA}), which ended the Thirty Years’ War by recognizing each ruler’s authority within his own borders. The Montevideo Convention (${M.MONTEVIDEO}) listed what a state needs: ${M.CRITERIA.join(', ')}. In practice, recognition by other states matters too: Taiwan meets every criterion but is recognized by only a handful of states, and the United Nations, with ${M.UN.members} members, seats neither it nor ${M.UN.observers.join(' and ')}, which are observers. “Country” is the everyday word for a state.</p>
      <p><b>The nation.</b> A nation needs no territory or government to exist. Benedict Anderson called nations “imagined communities”: no member knows more than a few of the others, yet they feel bound together. <b>Nationalism</b> is the belief that a nation should have its own state, or loyalty to that state.</p>
      <table class="data">
        <tr><th>term</th><th>meaning</th><th>examples</th></tr>
        <tr><td>nation-state</td><td>a state whose people are, almost all, one nation</td><td>${M.KINDS[0].eg}</td></tr>
        <tr><td>multinational state</td><td>a state with two or more nations</td><td>the United Kingdom (England, Scotland, Wales, Northern Ireland), Russia</td></tr>
        <tr><td>multistate nation</td><td>a nation that lives in two or more states</td><td>${M.KINDS[2].eg}; the Kurds</td></tr>
        <tr><td>stateless nation</td><td>a nation without a state of its own</td><td>${M.KINDS[3].eg}, the Palestinians</td></tr>
        <tr><td>autonomous or semi-autonomous region</td><td>part of a state given self-rule over some matters</td><td>${M.KINDS[4].eg}, Hong Kong</td></tr>
      </table>
      <p><b>The Kurds</b> are the textbook case of a stateless, multistate nation. Estimates of their number run from about ${M.KURDS.lo} to ${M.KURDS.hi} million, mostly where ${M.KURDS.states.slice(0, 3).join(', ')} and ${M.KURDS.states[3]} meet. After World War I, the Treaty of Sèvres (1920) promised them a chance at a state; the Treaty of Lausanne (1923), which drew modern Turkey’s borders, dropped it. Iraq’s constitution of ${M.KURDS.krg} recognizes the <b>Kurdistan Region</b>, with its own parliament and security forces: an autonomous region. Its referendum of ${M.KURDS.vote} returned ${M.KURDS.yes}% for independence, but no state recognized it and Baghdad took back the disputed city of Kirkuk weeks later.</p>
      <p>Few states are true nation-states. Even Japan and Iceland have minorities (the Ainu and Ryukyuans in Japan), and most states are multinational. The mismatch between the map of nations and the map of states is a main source of conflict in this unit.</p>
      <p>The figure: ${red('red')} Kurdish-majority lands (approximately) across four states; ${blue('blue')} the autonomous Kurdistan Region of Iraq. Below, the five fits as diagrams: platforms are states, figures people, red the nation in question.</p>`,
    cam: { target: [ST.nation, 0, -0.4], az: 0, el: 58, dist: 60 }, lit: 'kurds', look: {}, scene: 'nation',
    fig: 'Nations and states',
  },
  {
    kicker: '4.2', title: 'Political processes', sub: 'colonialism, imperialism, independence and devolution',
    body: `
      <p class="lede">The political map is the product of historical processes. <b>Colonialism</b> and <b>imperialism</b> drew boundaries over much of the world; <b>independence movements</b> and <b>self-determination</b> turned colonies into states; and <b>devolution</b> keeps changing the map within and between them.</p>
      <p><b>Colonialism</b> is a state’s settlement and direct control of territory beyond its borders; <b>imperialism</b> is the wider extension of a state’s power over other peoples, by rule, by force or by economic control. Europe’s first wave of colonialism (the 1500s on) took the Americas and coastal trading posts; the second, in the late 1800s, took Africa and much of Asia and the Pacific. At the Berlin Conference (${M.BERLIN[0]}–${M.BERLIN[1]}), European powers set the rules for claiming Africa; by 1914 only Ethiopia and Liberia were independent.</p>
      <table class="data">
        <tr><th>power in 1914</th><th>African territories on the map</th></tr>
        ${M.EMPIRES.map(p => `<tr><td>${p}</td><td>${Object.keys(M.AFRICA).filter(c => M.AFRICA[c][0] === p).length}</td></tr>`).join('')}
      </table>
      <p><b>Independence.</b> Two world wars weakened the colonial powers, and the UN Charter (1945) affirmed the <b>self-determination</b> of peoples, the right of a people to choose its own government. Colonies won independence by negotiation (Ghana, ${M.AFRICA.Ghana[1]}, often called the first in sub-Saharan Africa) or by war (Algeria from France, ${M.AFRICA.Algeria[1]}; Angola and Mozambique from Portugal, ${M.AFRICA.Angola[1]}). In ${M.YEAR_OF_AFRICA}, the “Year of Africa,” ${M.inYear(M.YEAR_OF_AFRICA).length} African states became independent. The new states mostly kept the colonial boundaries, which the Organisation of African Unity (1963) chose to respect rather than redraw, so many contain rival nations or split peoples between them.</p>
      <p><b>Devolution</b> is the transfer of power from a central government to regions, or the breakup of a state into smaller ones: the Soviet Union in ${M.USSR.end}, Yugoslavia from ${M.YUGO.from}, Sudan when South Sudan seceded in ${M.SSUDAN.free}. Devolution can be peaceful (Czechoslovakia’s “Velvet Divorce,” 1993) or violent (Yugoslavia). Topics 4.8 and 4.9 return to it.</p>
      <p>The figure: Africa from 1914 to 2014. ${red('Red')} is colonial rule (British territories highest, French next, the other powers lowest; German colonies pass to the mandate powers after World War I); each state turns ${blue('blue')} on its independence and rises briefly. Eritrea and South Sudan show blue while they were parts of Ethiopia and Sudan. Western Sahara (gray) was never a state.</p>`,
    cam: { target: [ST.process, 0, 0.6], az: 0, el: 70, dist: 72 }, lit: 'free', look: {}, scene: 'process',
    fig: 'Africa, 1914–2014',
  },
  {
    kicker: '4.3', title: 'Political power and territoriality', sub: 'control of space and the resources in it',
    body: `
      <p class="lede">Political power is expressed geographically as control over people, land and resources. <b>Territoriality</b> is the connection of people, their culture and their economic systems to the land: the attempt to control an area by claiming and defending it.</p>
      <p><b>Territoriality</b> works at every scale: a gang’s turf, a gated community, a state’s boundary, its claims to the sea. China’s artificial islands in the Spratlys, built from 2013 on, and its “nine-dash line” in the South China Sea are territoriality at sea: claims to the fish, oil and gas beneath, rejected by an international tribunal in 2016.</p>
      <p><b>Neocolonialism</b> is control of one state by another, or by companies, through economic, political or cultural pressure rather than direct rule: dependence on loans and the conditions attached to them, on exports of a single raw material, or on foreign companies that own the mines and plantations. Kwame Nkrumah, Ghana’s first president, named it in 1965. Critics see neocolonial patterns in the debts of poor countries and in some foreign investment in African land and mines.</p>
      <p><b>Choke points</b> are narrow places on a route that is hard to avoid: a strait or a canal. Whoever controls one has power over the trade that must pass. Through the Strait of Hormuz passed about ${M.HORMUZ.mbd} million barrels of oil a day in ${M.HORMUZ.year}, about ${M.HORMUZ.share}% of the world’s consumption (EIA), so threats to close it move world oil prices.</p>
      <table class="data">
        <tr><th>choke point</th><th>why it matters</th></tr>
        ${M.CHOKE.map(k => `<tr><td>${k.name}</td><td>${k.what}</td></tr>`).join('')}
      </table>
      <p><b>Shatterbelts</b> are regions caught between stronger outside powers and divided internally by ethnic, religious or political conflict, so that local disputes become proxy wars. The geographer Saul Cohen named the Middle East and, during the Cold War, Southeast Asia and sub-Saharan Africa; Eastern Europe, between Germany and Russia, was one in both world wars. Syria’s civil war after 2011, with Russia, Iran, Turkey and the United States all involved, shows the pattern.</p>
      <p>The figure: ${red('red')} choke points, the named one raised, and tankers on the routes that run through them; ${blue('blue')} the Middle East as a shatterbelt.</p>`,
    cam: MAP(ST.power + 0.5, 0.2, 80), lit: 'choke', look: {}, scene: 'power',
    fig: 'Choke points',
  },
  {
    kicker: '4.4', title: 'Defining political boundaries', sub: 'when and how a boundary was drawn',
    body: `
      <p class="lede">Boundaries are classified two ways: by <b>when</b> they were drawn, relative to the settlement of the land (antecedent, subsequent, superimposed, relic), and by <b>how</b>, along what they follow (consequent, geometric, and physical features such as rivers and mountains).</p>
      <table class="data">
        <tr><th>type</th><th>meaning</th><th>example</th></tr>
        ${M.BTYPES.map(b => `<tr><td>${b.name}</td><td>${b.note}</td><td>${b.eg} (${b.when})</td></tr>`).join('')}
      </table>
      <p><b>Antecedent</b> boundaries came before the people: the ${M.US_CANADA}th parallel between the United States and Canada was set west of the Great Lakes in 1818 and to the Pacific in 1846, before most of the land was settled. (It is also geometric.) <b>Subsequent</b> boundaries were drawn after settlement, often after conflict, as cultures developed; the China–Vietnam boundary has shifted over two thousand years of contact and was fixed by treaty in 1999. A <b>consequent</b> (or ethnographic) boundary is a subsequent one drawn to fit a cultural divide such as language or religion: the 1947 partition of British India by religion into India and Pakistan (East Pakistan became Bangladesh in 1971), which uprooted perhaps 15 million people.</p>
      <p><b>Superimposed</b> boundaries are forced on an area by outside powers, ignoring the cultures already there: the colonial borders of Africa, or the 38th parallel, which the United States and the Soviet Union chose in 1945 to divide Korea between them. A <b>relic</b> boundary no longer functions but still leaves a mark on the landscape: the inner German border of ${M.INNER.from}–${M.INNER.to}, with the Berlin Wall (${M.INNER.wall[0]}–${M.INNER.wall[1]}); Hadrian’s Wall; the Great Wall of China.</p>
      <p><b>Geometric</b> boundaries are straight lines of latitude or longitude, common where they were drawn far away over land little known to the people drawing them: the ${M.EGYPT_SUDAN}nd parallel between Egypt and Sudan, many US state lines. <b>Physical</b> (natural) boundaries follow rivers (the Rio Grande), mountains (the Pyrenees between France and Spain) or lakes; they look natural but rivers move, and watersheds are disputed.</p>
      <p>One boundary can have several labels: Korea’s is superimposed and was geometric when drawn; the US–Canada line is antecedent and geometric.</p>
      <p>The figure: six real boundaries, one per type, ${red('red')} on one side and ${blue('blue')} on the other; each panel stands up in its turn. On the relic’s turn both sides rise to one height: the boundary is gone from the land.</p>`,
    cam: { target: [ST.types, 0, 0.8], az: 0, el: 66, dist: 80 }, lit: 'superimposed', look: {}, scene: 'types',
    fig: 'Six boundaries',
  },
  {
    kicker: '4.5', title: 'The function of political boundaries', sub: 'from treaty to border post, and out to sea',
    body: `
      <p class="lede">Boundaries mark the limits of sovereignty: where one state’s laws, taxes and armed forces end and another’s begin. Establishing one takes four stages, and every stage can be contested.</p>
      <table class="data">
        <tr><th>stage</th><th>the boundary is</th></tr>
        ${M.STAGES.map(s => `<tr><td>${s.name}</td><td>${s.what}</td></tr>`).join('')}
      </table>
      <p>A boundary is <b>defined</b> in a treaty’s legal language, <b>delimited</b> when it is drawn on a map, <b>demarcated</b> when it is marked on the ground with posts, fences or walls, and <b>administered</b> when a state enforces it: who and what may cross, with customs and passports. Many boundaries are defined but never demarcated; the India–China boundary in the Himalayas has never been agreed, and troops of both countries fought there in 2020.</p>
      <p><b>Disputes</b> come in kinds: <b>definitional</b> (over the wording of the treaty), <b>locational</b> (over where the line runs on the ground, as when a river boundary moves), <b>operational</b> (over how the boundary works: migration, smuggling) and <b>allocational</b> (over resources that cross it, such as oil fields or water). Boundaries can reflect or create power: they can divide a people or unite a state, and as political, economic and cultural conditions change, they can be redrawn.</p>
      <p><b>The sea.</b> The UN Convention on the Law of the Sea (UNCLOS), signed in ${M.UNCLOS.signed} and in force from ${M.UNCLOS.force}, measures zones out from a coastal state’s baseline (the low-water line along its coast). One nautical mile is ${M.NMI} km.</p>
      <table class="data">
        <tr><th>zone</th><th>out to</th><th>the coastal state</th></tr>
        <tr><td>territorial sea</td><td>${M.UNCLOS.terr} nautical miles (${(M.UNCLOS.terr * M.NMI).toFixed(1)} km)</td><td>is sovereign, as on land; foreign ships have only the right of innocent passage</td></tr>
        <tr><td>contiguous zone</td><td>${M.UNCLOS.contig} nautical miles</td><td>may enforce customs, tax, immigration and pollution laws</td></tr>
        <tr><td>exclusive economic zone (EEZ)</td><td>${M.UNCLOS.eez} nautical miles (${n(Math.round(M.UNCLOS.eez * M.NMI))} km)</td><td>alone may fish and take oil, gas and minerals; other states may sail and fly over it</td></tr>
        <tr><td>high seas</td><td>beyond</td><td>no state is sovereign</td></tr>
      </table>
      <p>Where two coasts are closer than ${2 * M.UNCLOS.eez} nautical miles their EEZs overlap and must be divided by agreement, a frequent source of disputes (the South China Sea, the eastern Mediterranean’s gas fields). A state may claim its continental shelf beyond the EEZ, up to ${M.UNCLOS.shelf} nautical miles. The United States has not ratified UNCLOS, though it observes its rules on the zones.</p>
      <p>The figure: behind, the four stages, the named one raised; in front, the zones to scale: ${red('red')} the territorial sea and contiguous zone, ${blue('blue')} the EEZ, and a ship sailing out through them.</p>`,
    cam: { target: [ST.sea - 2.0, 0, -1.2], az: 0, el: 44, dist: 50 }, lit: 'eez', look: {}, scene: 'sea',
    fig: 'Boundaries on land and sea',
  },
  {
    kicker: '4.6', title: 'Internal boundaries', sub: 'districts, redistricting and gerrymandering',
    body: `
      <p class="lede">Boundaries inside a state divide it into provinces, counties, cities and voting districts. Where those lines fall decides who represents whom, so they are political too.</p>
      <p><b>Reapportionment and redistricting.</b> The US House of Representatives has ${M.HOUSE.seats} seats, divided among the states by population after each census (<b>reapportionment</b>). After the 2020 census Texas gained ${M.HOUSE.gained.Texas} seats, ${Object.keys(M.HOUSE.gained).filter(s => s !== 'Texas').join(', ')} one each; ${M.HOUSE.lost.join(', ')} lost one each. Each state then redraws its district lines so the districts hold equal populations (<b>redistricting</b>), in most states by the legislature itself.</p>
      <p><b>Gerrymandering</b> is drawing districts to give one party or group an advantage. The word dates from ${M.GERRY}, when a Massachusetts district signed into law by Governor Elbridge Gerry was said to look like a salamander. It works by two moves:</p>
      <ul>
        <li><b>packing</b>: concentrating the other side’s voters into a few districts, which they win by huge, “wasted” margins;</li>
        <li><b>cracking</b>: spreading the other side’s voters thinly across many districts, so they are a minority in each.</li>
      </ul>
      <table class="data">
        <tr><th>the same ${M.VOTES.red + M.VOTES.blue} voters (hypothetical)</th><th>red seats</th><th>blue seats</th></tr>
        ${M.PLANS.map((P, i) => `<tr><td>${P.name}: ${P.how}</td><td>${S[i].red}</td><td>${S[i].blue}</td></tr>`).join('')}
      </table>
      <p>With ${M.VOTES.red} red voters and ${M.VOTES.blue} blue, ${(100 * M.VOTES.red / (M.VOTES.red + M.VOTES.blue)).toFixed(0)}% to ${(100 * M.VOTES.blue / (M.VOTES.red + M.VOTES.blue)).toFixed(0)}%, the map alone can give red anywhere from ${Math.min(...S.map(x => x.red))} seats to ${Math.max(...S.map(x => x.red))} of ${M.GRID.seats}.</p>
      <p><b>Law and limits.</b> The Voting Rights Act of 1965 led to <b>majority-minority districts</b>, drawn so that a racial minority could elect its candidates; the Supreme Court ruled in <i>Shaw v. Reno</i> (1993) that districts drawn mainly on race can be struck down as unconstitutional, and in <i>Rucho v. Common Cause</i> (2019) that federal courts cannot judge partisan gerrymandering, leaving it to the states. Some states (California, Arizona, Michigan) hand redistricting to independent commissions. Internal boundaries elsewhere also shape representation: in the United Kingdom, independent Boundary Commissions draw the constituencies.</p>
      <p>The figure: fifty voters, ${red('red')} ${M.VOTES.red} and ${blue('blue')} ${M.VOTES.blue}, under three maps of five districts; each district’s flag is its winner, and the seats are stacked at the right.</p>`,
    cam: { target: [ST.district - 0.6, 0.4, 0.6], az: 0, el: 50, dist: 42 }, lit: 'pack', look: {}, scene: 'district',
    fig: 'Three maps of the same votes',
  },
  {
    kicker: '4.7', title: 'Forms of governance', sub: 'unitary and federal states',
    body: `
      <p class="lede">States divide power between the national government and the regions in two broad ways. A <b>unitary state</b> concentrates power in the central government; a <b>federal state</b> shares it, by its constitution, between the national government and states or provinces with powers of their own.</p>
      <p><b>Unitary states</b> govern from the center: regional and local governments exist, but they hold only the powers the national government lends them, and it can take those back. The form suits states that are compact and culturally uniform. France, run from Paris through departments whose prefects the government appoints, is the classic case; Japan, China, Sweden and most of the world’s states are unitary.</p>
      <p><b>Federal states</b> divide sovereignty: the constitution gives some powers to the national government and keeps others for the states, and neither can abolish the other. The form suits states that are large (the United States, Russia, Brazil, Australia) or home to several nations or languages (Switzerland, Belgium, India, Nigeria, Ethiopia), since it lets regions govern their own schools, police or languages. Germany’s federal system, with ${M.LANDER} Länder, was designed after 1945 to keep power from being concentrated again.</p>
      <p>There are ${M.FEDERAL.length + M.FED_SMALL.length} federations by the count here (the ${M.FEDERAL.length} on the map plus ${M.FED_SMALL.join(', ')}), but they include many of the largest states, and about two in five of the world’s people live in one (Forum of Federations).</p>
      <p><b>Between the two.</b> Unitary states can <b>devolve</b> power without becoming federations:</p>
      <table class="data">
        <tr><th>unitary state</th><th>devolved to</th></tr>
        ${M.DEVOLVED.map(d => `<tr><td>${d.country === 'Greenland' ? 'Denmark' : d.country}</td><td>${d.what}</td></tr>`).join('')}
      </table>
      <p>Tradeoffs: a unitary state can act fast and treat everyone alike but may ignore regional minorities, which can feed separatism; a federal state accommodates diversity but can be slow, unequal from state to state, and can entrench regional divisions.</p>
      <p>The figure: ${red('red')} the federations on the map, ${blue('blue')} unitary states that devolved power. In front, the two models: in the unitary state power runs out from the center to provinces that hold only what it lends; in the federal state the ${blue('blue')} states have powers of their own, and power runs both ways.</p>`,
    cam: { target: [ST.govern, 0, 3.2], az: 0, el: 60, dist: 102 }, lit: 'federal', look: {}, scene: 'govern',
    fig: 'Unitary and federal',
  },
  {
    kicker: '4.8', title: 'Defining devolutionary factors', sub: 'what pulls regions away from the state',
    body: `
      <p class="lede">Several factors push a state toward <b>devolution</b>, the transfer of power to its regions or their breaking away: ${M.FACTORS.join(', ')}. Most real cases combine several.</p>
      <p><b>Physical geography.</b> Distance, mountains and water separate regions from the core. A <b>fragmented state</b> such as Indonesia, spread over thousands of islands, or the Philippines struggles to integrate them, and separatism has flared in Aceh, East Timor (independent in 2002) and Mindanao. Islands far from the capital (Corsica, Greenland) often have their own identities.</p>
      <p><b>Ethnic separatism.</b> A nation concentrated in one region, with its own language or religion, may seek autonomy or independence: Scotland, Catalonia, the Basque Country, Flanders, Kosovo, Quebec in Canada (referendums lost in 1980 and, narrowly, 1995).</p>
      <p><b>Terrorism</b>, violence against civilians to force political change, has been used by some separatist movements: the IRA in Northern Ireland’s Troubles, ETA in the Basque Country, the FLNC in Corsica, Chechen separatists in Russia. It can win concessions or harden the state against them.</p>
      <p><b>Economic and social problems.</b> Uneven development fuels resentment both ways: richer regions object to subsidizing poorer ones (Catalonia, Flanders, northern Italy), and poorer or neglected regions protest exploitation or exclusion (Scotland’s argument over North Sea oil).</p>
      <p><b>Irredentism</b> is a state’s claim to territory in a neighbor where people of its nation live: Russia’s annexation of Crimea from Ukraine in 2014, claimed for its Russian speakers; Nazi Germany’s seizure of the Sudetenland (1938); Somalia’s war with Ethiopia over the Ogaden (1977–1978).</p>
      <table class="data">
        <tr><th>region</th><th>factors</th><th></th></tr>
        ${M.DEVO.map(r => `<tr><td>${r.name}</td><td>${r.f.map(i => M.FACTORS[i]).join(', ')}</td><td>${r.what}</td></tr>`).join('')}
      </table>
      <p>Scotland’s Parliament (${M.SCOT.parl}) shows devolution meant to satisfy a region; its ${M.SCOT.y} referendum (${M.SCOT.yes}% yes, ${M.SCOT.no}% no) shows the pressure continuing.</p>
      <p>The figure: ${red('red')} the regions, the named one raised; in front, the matrix of factors, a red block where one applies.</p>`,
    cam: { target: [ST.devo, 0, -0.8], az: 0, el: 60, dist: 70 }, lit: 'matrix', look: {}, scene: 'devo',
    fig: 'Regions pulling away',
  },
  {
    kicker: '4.9', title: 'Challenges to sovereignty', sub: 'breakups, supranational bodies and a changing climate',
    body: `
      <p class="lede">State sovereignty is challenged from below, by devolution and breakup; from above, by supranational organizations to which states give up some powers; and across borders, by problems no state can solve alone, such as climate change.</p>
      <p><b>Devolution and breakup.</b> The Soviet Union dissolved in ${M.USSR.end} into ${M.USSR.republics} independent states, along the lines of its republics. Yugoslavia broke up from ${M.YUGO.from} into ${M.YUGO.states} states (Slovenia, Croatia, Bosnia and Herzegovina, Serbia, Montenegro, North Macedonia and Kosovo), through wars that brought “ethnic cleansing” and the genocide at Srebrenica (1995). Czechoslovakia split peacefully in 1993. Sudan’s south, African and largely Christian or animist, fought the Arab, Muslim north for decades; in its ${M.SSUDAN.vote} referendum ${M.SSUDAN.yes}% voted to secede, and South Sudan became the newest UN member.</p>
      <p><b>Supranational organizations</b> are associations of three or more states that give up some sovereignty for shared goals: trade, defense, the environment.</p>
      <table class="data">
        <tr><th>organization</th><th>founded</th><th>members</th></tr>
        ${M.SUPRA.map(o => `<tr><td>${o.name}</td><td>${o.y}</td><td>${o.n}${o.note ? ` (${o.note})` : ''}</td></tr>`).join('')}
      </table>
      <p>The <b>European Union</b> goes furthest: a single market with free movement of goods, capital, services and people; a shared currency, the euro, in most members; laws that override national ones. It grew from six members in 1958 to ${M.euCount(2019)} before the United Kingdom left in ${M.LEFT['United Kingdom']}, after a 2016 referendum fought largely over sovereignty. NATO is a military alliance whose members pledge that an attack on one is an attack on all; the African Union and ASEAN coordinate politics and trade; the Arctic Council brings together the eight Arctic states.</p>
      <table class="data">
        <tr><th>joined the EEC or EU</th><th></th></tr>
        ${Object.keys(M.EU).map(y => `<tr><td>${y}</td><td>${euIn(y)}</td></tr>`).join('')}
      </table>
      <p><b>Climate change.</b> Rising seas threaten the territory of low-lying island states (Tuvalu, Kiribati, the Maldives), raising the question of whether a state can survive the loss of its land; in 2023 Australia agreed to offer Tuvaluans the right to move there. Melting Arctic ice opens new shipping routes and seabed resources, and the Arctic states press competing claims to the continental shelf.</p>
      <p>The figure: ${red('red')} each state from the year it joined the EEC or EU (East Germany with unity in ${M.EAST_JOIN}, the United Kingdom gone after ${M.LEFT['United Kingdom']}); ${blue('blue')}, standing on them, the states born of the Soviet, Yugoslav and Czechoslovak breakups; the count on graph paper.</p>`,
    cam: { target: [ST.sover, 1.0, 0.6], az: 0, el: 56, dist: 66 }, lit: 'eu', look: {}, scene: 'sover',
    fig: 'Europe, 1950–2026',
  },
  {
    kicker: '4.10', title: 'Consequences of centrifugal and centripetal forces', sub: 'what pulls a state apart, and what holds it',
    body: `
      <p class="lede"><b>Centrifugal forces</b> divide a state and can lead to its failure; <b>centripetal forces</b> unify it. Whether a state holds together depends on the balance between them, which can change.</p>
      <p><b>Centrifugal forces</b>: <b>ethnic nationalism</b>, a nation’s loyalty to itself over the state; <b>uneven development</b>, when one region prospers and another is neglected; <b>stateless nations</b> and separatist movements; religious division; weak or corrupt government. When they win, a state may break up or become a <b>failed state</b>, one that can no longer provide security or basic services or control its territory: Somalia after 1991, with no effective central government for two decades; Yemen and South Sudan, torn by civil war; Afghanistan at times. Failed states can become havens for armed groups and send refugees across borders.</p>
      <p><b>Centripetal forces</b>: <b>nationalism</b> in the sense of a shared civic identity, built with flags, anthems, holidays and a national story; <b>shared institutions</b>, public schools that teach one language and history, courts, an army; <b>shared infrastructure</b>, roads, railways and communications that tie regions to each other and to the capital (the US Interstate Highway System, authorized in ${M.INTERSTATE}; China’s high-speed rail network); a common external threat; and a fair sharing of wealth and power among regions.</p>
      <table class="data">
        <tr><th>centrifugal (divide)</th><th>centripetal (unify)</th></tr>
        <tr><td>ethnic nationalism, separatism</td><td>civic nationalism, shared identity</td></tr>
        <tr><td>uneven development</td><td>shared infrastructure and economic integration</td></tr>
        <tr><td>stateless nations within the state</td><td>institutions that include minorities (devolution, federalism)</td></tr>
        <tr><td>religious or linguistic division</td><td>a common language or tolerance of several</td></tr>
      </table>
      <p><b>Consequences.</b> The same state can show both. Switzerland, with four national languages, holds together through federalism, direct democracy and a strong civic identity. Belgium, divided between Dutch and French speakers, has devolved so far that it went without an elected government for 541 days in 2010–2011. Yugoslavia, where ethnic nationalism overwhelmed a shared identity after 1980, broke apart in war. Nationalism itself cuts both ways: it unites a nation-state and divides a multinational one.</p>
      <p><b>Devolution</b> as a response can do either: autonomy may satisfy a region (Scotland, Catalonia’s autonomy statute) or feed demands for more. Supranational cooperation can bind states together or, as in Brexit, provoke a backlash in the name of sovereignty.</p>
      <p>The figure is a model, not data: a state of six regions with three ${red('red')} centrifugal forces pulling outward and three ${blue('blue')} centripetal forces pushing in, each rising and falling; while the red outweighs the blue, the state cracks apart.</p>`,
    cam: { target: [ST.forces, 0, 0.4], az: 0, el: 52, dist: 46 }, lit: 'centrifugal', look: {}, scene: 'forces',
    fig: 'Centrifugal and centripetal forces',
  },
];

export const PLATES = {
  states: { text: `The world’s states, each at one of four heights so that no two neighbors match and every boundary shows: the political map. The UN has ${M.UN.members} members.`, facts: () => [['UN members', `${M.UN.members}`], ['observers', M.UN.observers.join(', ')]] },
  example: { text: 'States this chapter visits, one at a time: a nation-state, a multinational state, the newest state, a federation, a unitary state, a fragmented state.', facts: s => { const e = M.coverNow(s.c); return [['state', e.name], ['', e.what]]; } },
  kurds: { text: `Kurdish-majority lands, approximately, across ${M.KURDS.states.join(', ')}: a nation of perhaps ${M.KURDS.lo}–${M.KURDS.hi} million without a state.`, facts: () => [['people', `about ${M.KURDS.lo}–${M.KURDS.hi} million (estimates)`], ['states', M.KURDS.states.join(', ')]] },
  krg: { text: `The Kurdistan Region of Iraq: autonomous under Iraq’s ${M.KURDS.krg} constitution, with its own parliament and forces. Its ${M.KURDS.vote} independence referendum went unrecognized.`, facts: () => [['autonomy', `${M.KURDS.krg} constitution`], ['referendum', `${M.KURDS.vote}: ${M.KURDS.yes}% yes`]] },
  ...Object.fromEntries(M.KINDS.map(k => [k.key, { text: `A ${k.name}: ${{ nstate: 'one state, one nation (almost).', multinational: 'one state, several nations.', multistate: 'one nation spread over two or more states.', stateless: 'a nation, red, that is a minority in each of several states and has none of its own.', autonomous: 'a region of a state, raised, with self-rule over some matters.' }[k.key]}`, facts: () => [['example', k.eg], ['states drawn', `${k.states}`]] }])),
  colonies: { text: 'Colonial rule in Africa: British territories highest, French next, the other powers (German, Belgian, Portuguese, Italian, Spanish) lowest. German colonies pass to the mandate powers after World War I.', facts: s => { const y = M.afYear(s.c); return [['year', Y(y)], ['not yet independent', `${M.AF_STATES.length - M.afFree(y)}`]]; } },
  free: { text: 'Independent African states, each from its independence day; Ethiopia and Liberia throughout (Italy occupied Ethiopia 1936–1941).', facts: s => { const y = M.afYear(s.c); return [['year', Y(y)], ['independent', `${M.afFree(y)} of ${M.AF_STATES.length}`], [`${M.YEAR_OF_AFRICA}`, `${M.inYear(M.YEAR_OF_AFRICA).length} states`]]; } },
  wsahara: { text: 'Western Sahara: Spanish until 1975, since then mostly held by Morocco and claimed by the Polisario Front; a non-self-governing territory, not a state.', facts: () => [['Spanish until', '1975']] },
  shatter: { text: 'The Middle East as a shatterbelt: divided internally by religion, ethnicity and politics, and contested by outside powers.', facts: () => [['states shown', `${M.SHATTER.length}`]] },
  choke: { text: 'Choke points: straits and canals that trade must pass. Whoever controls one holds power over the trade.', facts: s => { const k = M.chokeNow(s.c); return [['now', k.name], ['', k.what]]; } },
  tankers: { text: 'Tankers on three routes through the choke points: the Persian Gulf to East Asia (Hormuz, Malacca), to Europe (Hormuz, Bab el-Mandeb, Suez, Gibraltar), and the US Gulf Coast through Panama.', facts: () => M.ROUTES.map(r => [r.name, `${r.ships} tankers shown`]) },
  ...Object.fromEntries(M.BTYPES.map(b => [b.key, { text: `A ${b.name} boundary, ${b.note}: ${b.eg} (${b.when}).`, facts: () => [['type', b.name], ['example', b.eg], ['drawn', b.when]] }])),
  coast: { text: 'A coastal state. Its zones at sea are measured from the baseline, the low-water line along its coast.', facts: () => [['nautical mile', `${M.NMI} km`]] },
  terr: { text: `The territorial sea, to ${M.UNCLOS.terr} nautical miles: sovereign, as on land, with innocent passage for foreign ships. The contiguous zone, to ${M.UNCLOS.contig}: customs, immigration and pollution law.`, facts: s => [['ship', `${Math.round(M.shipAt(s.c))} nmi out`], ['zone', M.zoneAt(M.shipAt(s.c))]] },
  eez: { text: `The exclusive economic zone, to ${M.UNCLOS.eez} nautical miles (UNCLOS, ${M.UNCLOS.signed}): the coastal state alone may fish and take oil, gas and minerals.`, facts: s => [['ship', `${Math.round(M.shipAt(s.c))} nmi (${Math.round(M.shipAt(s.c) * M.NMI)} km) out`], ['zone', M.zoneAt(M.shipAt(s.c))]] },
  high: { text: 'The high seas: beyond every EEZ, open to all.', facts: () => [] },
  ship: { text: 'A foreign ship sailing out from the coast: what it may do depends on the zone it is in.', facts: s => [['distance', `${Math.round(M.shipAt(s.c))} nmi`], ['zone', M.zoneAt(M.shipAt(s.c))]] },
  ...Object.fromEntries(M.STAGES.map(st => [st.key, { text: `A boundary ${st.name}: ${st.what}.`, facts: () => [['stage', `${M.STAGES.indexOf(st) + 1} of ${M.STAGES.length}`]] }])),
  voters: { text: `The voters of one hypothetical state: ${M.VOTES.red} red, ${M.VOTES.blue} blue, on ${M.GRID.cols * M.GRID.rows} precincts.`, facts: () => [['red', `${M.VOTES.red}`], ['blue', `${M.VOTES.blue}`]] },
  ...Object.fromEntries(M.PLANS.map((P, i) => [P.key, { text: `${P.name[0].toUpperCase() + P.name.slice(1)}: ${P.how}.`, facts: () => [['red seats', `${S[i].red}`], ['blue seats', `${S[i].blue}`], ['districts', S[i].districts.map(d => `${d.red}–${d.blue}`).join(' · ')]] }])),
  seats: { text: 'The seats each plan gives, one per district.', facts: s => { const P = M.PLANS[M.planNow(s.c).k], r = M.seats(P); return [['plan', P.name], ['red', `${r.red}`], ['blue', `${r.blue}`]]; } },
  federal: { text: `Federations: ${M.FEDERAL.length} on the map (and ${M.FED_SMALL.join(', ')}). Their constitutions divide power between the national government and the states.`, facts: () => [['on the map', `${M.FEDERAL.length}`]] },
  devolved: { text: 'Unitary states that devolved power to regions of their own without becoming federations.', facts: () => M.DEVOLVED.map(d => [d.country, d.what]) },
  unitary: { text: 'A unitary state: power runs out from the center to provinces that hold only what it lends them.', facts: () => [['example', 'France']] },
  federation: { text: 'A federal state: the constitution gives the states powers of their own, and power runs both ways.', facts: () => [['example', 'the United States, Germany, India']] },
  ...Object.fromEntries(M.DEVO.map(r => [r.key, { text: `${r.name}: ${r.what}.`, facts: () => [['factors', r.f.map(i => M.FACTORS[i]).join(', ')]] }])),
  matrix: { text: 'Which devolutionary factors apply to each region: a red block where one does. Most regions combine several.', facts: s => { const r = M.DEVO[M.devoNow(s.c).k]; return [['region', r.name], ['factors', r.f.map(i => M.FACTORS[i]).join(', ')]]; } },
  eu: { text: 'The European Union (the EEC to 1993), each state from its accession; East Germany with unity in 1990; the United Kingdom left in 2020.', facts: s => { const y = M.euYear(s.c); return [['year', Y(y)], ['members', `${M.euCount(y)}`]]; } },
  newstates: { text: 'States born of the breakups of the Soviet Union (1991), Yugoslavia (from 1991) and Czechoslovakia (1993).', facts: s => { const y = M.euYear(s.c); return [['year', Y(y)], ['new states on the map', `${M.newCount(y)}`]]; } },
  count: { text: 'EEC and EU members by year.', facts: s => [['members', `${M.euCount(M.euYear(s.c))}`]] },
  state: { text: 'A state of six regions. It holds while the centripetal forces (blue) outweigh the centrifugal (red); the strengths are illustrative.', facts: s => { const x = M.sums(s.c); return [['centrifugal', x.out.toFixed(1)], ['centripetal', x.inn.toFixed(1)]]; } },
  centrifugal: { text: 'Centrifugal forces divide a state: ethnic nationalism, uneven development, stateless nations and separatism.', facts: s => M.FORCES.filter(f => f.pal === 'red').map(f => [f.name, M.pull(f, s.c).toFixed(1)]) },
  centripetal: { text: 'Centripetal forces unify a state: nationalism as a shared identity, shared infrastructure, shared institutions.', facts: s => M.FORCES.filter(f => f.pal === 'blue').map(f => [f.name, M.pull(f, s.c).toFixed(1)]) },
};
function Y(y) { return `${Math.floor(y)}`; }
