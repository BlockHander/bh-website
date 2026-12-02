// Colonial America, page by page: text on the left; for the figure on the right the camera, the one lit thing and what
// is shown. Every number the figure draws comes from model.js.
import * as M from './model.js';
import { ST, mapPt } from './world.js';

const fmt = n => Math.round(n).toLocaleString('en-US');
const pct = (x, n = 0) => `${(x * 100).toFixed(n)}%`;
const at = (which, lon, lat, y = 0) => { const [x, z] = mapPt(which, lon, lat); return [x, y, z]; };
const row = cells => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
const head = cells => `<tr>${cells.map(c => `<th>${c}</th>`).join('')}</tr>`;
const pop = y => fmt(M.POP.find(p => p[0] === y)[1]);
const col = st => M.COLONIES.find(c => c[0] === st);
const ev = name => M.EVENTS.find(e => e[0] === name);
const R = Object.fromEntries(M.REGIONS.map(r => [r.key, r]));

export const PAGES = [
  {
    kicker: 'Period 2', title: 'Colonial America', sub: '1607–1754',
    body: `
      <p class="lede">In ${col('VA')[2]} about a hundred English men and boys built a fort on the James River in Virginia. By 1750 some ${pop(1750)} people lived in Britain’s mainland colonies, and four European empires were contesting North America with its Native nations.</p>
      <p><b>The context.</b> Spain had conquered the Aztec and Inca empires in the 1500s and grown rich on American silver; the Columbian Exchange had carried crops, animals and epidemic disease across the Atlantic (Period 1). England came late. Rivalry with Catholic Spain after the Protestant Reformation, a growing population with too little land, and new <b>joint-stock companies</b> that pooled investors’ money pushed it to try again after the failure of Roanoke in the 1580s. France and the Netherlands followed the same years.</p>
      <p>The figure runs the period on the map. Spain (dark) held Mexico and the Caribbean and pushed missions north into Florida and New Mexico; France (blue) built a thin chain of fur-trade posts up the St. Lawrence, round the Great Lakes and down the Mississippi; the Dutch (ink) held the Hudson until ${M.NN.lost}; and English settlement (red) spread inland from the coast, farm by farm. Watch New Mexico empty in ${M.PUEBLO.revolt}, and the Dutch colony turn English.</p>
      <p>The period’s two big ideas, in the College Board’s words, are that <b>Europeans developed a variety of colonization and migration patterns</b>, shaped by imperial goals, cultures and the North American environment, and competed with each other and American Indians for resources; and that <b>the British colonies were tied to Britain</b> by exchanges of goods, beliefs and political ideas that bred both loyalty and resistance.</p>
      <table class="data">
        ${head(['topic', 'the question'])}
        ${row(['2.2', 'How did the Spanish, French, Dutch and English colonize differently?'])}
        ${row(['2.3', 'Why did the British colonies grow into distinct regions?'])}
        ${row(['2.4', 'How did Atlantic trade and mercantilism bind the empire?'])}
        ${row(['2.5', 'How did relations with American Indians shift between alliance and war?'])}
        ${row(['2.6', 'Why and how did slavery take root, and how did enslaved people resist?'])}
        ${row(['2.7', 'How did ideas, religion and print shape a colonial culture?'])}
      </table>
      <p>The period ends in ${M.PERIOD.to}, when fighting in the Ohio valley began the French and Indian War (Period 3).</p>`,
    cam: { target: at('cover', -84.5, 35.5), az: 0, el: 58, dist: 62 }, lit: 'brit', look: {}, scene: 'cover',
    fig: 'North America, 1600–1754',
  },
  {
    kicker: '2.2', title: 'European Colonization', sub: 'four empires, four patterns',
    body: `
      <p class="lede">Spain, France, the Netherlands and England wanted different things from North America, and their goals for land and labor shaped their colonies and their dealings with Native peoples.</p>
      <p><b>Spain</b> sought wealth and converts. It built institutions on subjugating Native people: the <b>encomienda</b> (grants of Native tribute and labor) and the later <b>repartimiento</b> (forced labor drafts), <b>missions</b> where Franciscan friars converted and put Native people to work, and <b>presidios</b> (forts) to guard them. On its northern frontier it founded St. Augustine (1565), Santa Fe (1610) and, after 1690, missions in Texas. Native people and enslaved and free Africans were incorporated into a ranked <b>casta</b> society of Spaniards, mestizos, mulattoes and others; in New Mexico, <b>genízaros</b> were Native people, often captives, absorbed into Spanish society.</p>
      <p><b>France</b> sent few colonists: about ${fmt(M.RIVALS.newFrance)} lived in New France and Louisiana by ${M.RIVALS.newFranceYear}. Samuel de Champlain founded Quebec in 1608. Its wealth was <b>fur</b>, which only Native hunters could supply, so traders (<b>coureurs de bois</b>) lived among Native peoples, married into their families and joined their alliances, and Jesuit missionaries learned their languages. La Salle claimed the Mississippi basin as Louisiana in 1682.</p>
      <p><b>The Dutch</b> came for trade too. Henry Hudson sailed up his river in 1609; the <b>Dutch West India Company</b>, chartered in ${M.NN.company}, ran New Netherland from New Amsterdam and bought furs from the Mohawk and Mahican at Fort Orange. To draw farmers it gave <b>patroons</b> great estates to settle with tenants. With about ${fmt(M.RIVALS.newNetherland)} people it fell to the English in ${M.RIVALS.newNetherlandYear} and became New York.</p>
      <p><b>England</b> sent people. Comparatively large numbers of men and women, and other Europeans, came seeking land, social mobility, religious freedom and better lives. They farmed, on land taken from Native peoples, and lived apart from them. By 1750 the British mainland held ${pop(1750)} people.</p>
      <table class="data">
        ${head(['', 'goal', 'Europeans', 'relations with Native peoples'])}
        ${row(['Spain', 'silver, land, converts', 'few; soldiers, friars', 'conquest, forced labor, conversion'])}
        ${row(['France', 'furs, converts', 'very few', 'trade, alliance, intermarriage'])}
        ${row(['Netherlands', 'furs, trade', 'few', 'trade; wars near New Amsterdam'])}
        ${row(['England', 'land, farms, refuge', 'many, in families', 'displacement; separation; wars'])}
      </table>`,
    cam: { target: [ST.settle, 0.4, 0.4], az: 0, el: 42, dist: 33 }, lit: 'engtown', look: {}, scene: 'settle',
    fig: 'How each empire settled',
  },
  {
    kicker: '2.3', title: 'The Regions of British Colonies', sub: 'environment, economy, people',
    body: `
      <p class="lede">England’s colonies along the Atlantic grew into distinct regions, shaped by climate and soil, by what they could sell, and by who came.</p>
      <p><b>The Chesapeake</b> (Virginia, Maryland) and North Carolina. The Virginia Company’s Jamestown nearly died in the “starving time” of 1609–1610; John Rolfe’s tobacco, first shipped in 1614, saved it. Tobacco is labor-hungry, so planters imported workers: at first white, mostly male <b>indentured servants</b>, who worked four to seven years for their passage; the <b>headright</b> gave ${M.HEADRIGHT} acres for each person brought over. Later, enslaved Africans did the work. Virginia’s <b>House of Burgesses</b> (${M.BURGESSES}) was the first elected assembly in English America; Virginia became a royal colony in 1624. Maryland (${col('MD')[2]}) was Lord Baltimore’s refuge for Catholics; its Toleration Act (${M.TOLERATION}) protected all Trinitarian Christians.</p>
      <p><b>New England.</b> Separatist <b>Pilgrims</b> signed the <b>Mayflower Compact</b> (${M.MAYFLOWER}) and settled Plymouth; <b>Puritans</b> under John Winthrop founded Massachusetts Bay in 1630, a covenanted “city upon a hill.” About 20,000 came in the Great Migration of the 1630s, in families. They built compact towns round a meetinghouse, governed by <b>town meetings</b>, and a mixed economy of family farms, fishing, timber, shipbuilding and trade. Dissenters founded new colonies: Roger Williams, banished for urging separation of church and state, founded Rhode Island (${col('RI')[2]}); Anne Hutchinson followed; Connecticut wrote its Fundamental Orders (${M.FUNDAMENTAL}).</p>
      <p><b>The middle colonies</b> (New York, New Jersey, Pennsylvania, Delaware) grew wheat and other grains for export through New York and Philadelphia. They drew the widest range of migrants (Dutch, English, Germans, Scots-Irish, Swedes, Huguenots, Jews) and were the most tolerant. William Penn, a Quaker, founded Pennsylvania (${col('PA')[2]}) as a “holy experiment” with liberty of conscience.</p>
      <p><b>The southern Atlantic coast and the British West Indies</b> used long growing seasons for plantation crops: sugar in Barbados and Jamaica; rice (grown with West African skill) and later indigo in the Carolina lowcountry, settled from Barbados. Enslaved Africans were often the majority (South Carolina by about ${M.SC_BLACK_MAJORITY}) and built their own cultures. Georgia (${col('GA')[2]}) was a buffer against Spanish Florida.</p>
      <p><b>Self-government.</b> Distance and Britain’s lax attention let the colonies build unusually democratic institutions: New England’s town meetings elected their legislatures; in the South, elite planters ran the counties and dominated the assemblies.</p>
      <table class="data">
        ${head(['region', 'economy', 'labor'])}
        ${M.REGIONS.map(r => row([r.name, r.crops, r.labor])).join('')}
      </table>`,
    cam: { target: at('regions', -75.5, 37.6), az: 0, el: 60, dist: 62 }, lit: 'colonies', look: {}, scene: 'regions',
    fig: 'The colonies and their regions',
  },
  {
    kicker: '2.4', title: 'Transatlantic Trade', sub: 'mercantilism and the Atlantic economy',
    body: `
      <p class="lede">An Atlantic economy tied Europe, Africa and the Americas together: colonial staples east, manufactures west, and enslaved Africans and American Indians traded as goods.</p>
      <p><b>Mercantilism</b> held that a nation grows rich by exporting more than it imports. Colonies existed to supply raw materials the mother country lacked and to buy its manufactures, and their trade was to stay inside the empire. England wrote this into law in the <b>Navigation Acts</b>, aimed first at the Dutch, whose ships carried much of the colonies’ trade.</p>
      <table class="data">
        ${head(['year', 'law', 'what it did'])}
        ${M.ACTS.map(([y, n, t]) => row([y, n, t])).join('')}
      </table>
      <p>The legs of the trade are often drawn as a <b>triangle</b>: manufactures from Britain to West Africa, enslaved Africans across the <b>Middle Passage</b> to the West Indies, sugar and molasses back to Britain or to New England, where molasses became rum for Africa. Real voyages were more varied, but the pattern held: the plantation colonies sent tobacco, rice, indigo and sugar to Britain, and New England merchants built ships and carried food and lumber to the sugar islands. Colonists also <b>smuggled</b>, above all French molasses.</p>
      <p><b>American Indians</b> were drawn into the same trade. Furs and deerskins bought guns, metal tools, cloth and alcohol, changing how Native communities hunted, fought and lived; horses spread across the Plains, especially after the Pueblo Revolt; and epidemics followed the traders, causing radical population losses. Carolina traders bought Native captives from rival nations and shipped many to the West Indies as slaves; estimates for 1670–1715 run from about 24,000 to over 50,000.</p>
      <p><b>Tighter control, unevenly enforced.</b> England tried to bind the colonies into a hierarchical empire. James II merged the northern colonies into the <b>Dominion of New England</b> (${M.DOMINION.from}–${M.DOMINION.to}) under ${M.DOMINION.governor}, abolishing their assemblies. When the <b>Glorious Revolution</b> (${M.GLORIOUS}) toppled James, Bostonians jailed Andros; New York (Leisler’s Rebellion) and Maryland rose too. Afterward Parliament created the Board of Trade (1696), but in the decades of <b>salutary neglect</b> under Prime Minister Robert Walpole (from 1721) it enforced the trade laws loosely, and colonial assemblies grew used to running their own affairs.</p>`,
    cam: { target: at('trade', -38, 25), az: 0, el: 62, dist: 72 }, lit: 'mp', look: {}, scene: 'trade',
    fig: 'The Atlantic trade',
  },
  {
    kicker: '2.5', title: 'Interactions Between American Indians and Europeans', sub: 'accommodation and conflict',
    body: `
      <p class="lede">Native nations were not bystanders. They allied with Europeans, traded with them, fought them and played them against one another, and Europeans armed their Native allies against rival nations.</p>
      <p><b>Alliances.</b> The French allied with the Huron (Wendat) and Algonquian nations of the north; the Dutch, then the English, traded with the <b>Haudenosaunee</b> (Iroquois Confederacy), whose <b>Beaver Wars</b> against rivals for the fur trade shook the Great Lakes until 1701. New York and the Haudenosaunee bound themselves in the <b>Covenant Chain</b> (1677); in 1701 the Haudenosaunee made the <b>Great Peace of Montreal</b> with New France and dozens of nations, and kept a neutrality that let them play the empires off against each other.</p>
      <p><b>The English and the land.</b> English farms needed land, not partners, so conflict came early. Powhatan’s confederacy first traded food to Jamestown; John Smith was captured by Opechancanough in 1607; peace followed Pocahontas’s marriage to John Rolfe in 1614. In 1622 Opechancanough’s warriors killed about ${M.POWHATAN_1622} colonists; the Crown took over Virginia, and a final war in 1644–1646 broke the confederacy. In New England the <b>Pequot War</b> (1636–1638) ended with the massacre at Mystic. Puritan missionaries such as John Eliot gathered converts in “praying towns.” <b>Metacom’s War</b> (King Philip’s War, 1675–1676), led by the Wampanoag sachem Metacom against English expansion, destroyed about a dozen towns and was, for its population, among the deadliest wars in American history; Native nations of southern New England lost their independence, and many captives were sold into slavery.</p>
      <p><b>Bacon’s Rebellion</b> (1676) in Virginia began as frontier settlers’ war on Native peoples, against Governor William Berkeley’s policy; Nathaniel Bacon’s men burned Jamestown. Later wars, the <b>Tuscarora</b> (1711–1715) and the <b>Yamasee</b> (1715–1717), struck the Carolinas. In Pennsylvania, the <b>Walking Purchase</b> (${M.WALK.walk}) used an old deed and a relay of runners to take about ${fmt(M.WALK.acres)} acres from the Lenape.</p>
      <p><b>The Spanish Southwest.</b> In ${M.PUEBLO.revolt} the Pueblo peoples, led by ${M.PUEBLO.leader}, rose against forced labor and the suppression of their religion, killed about ${M.PUEBLO.killed} Spaniards (${M.PUEBLO.friars} of them friars) and drove the rest out of New Mexico. ${M.PUEBLO.reconquest} retook it in ${M.PUEBLO.back}, but Spain now <b>accommodated</b> Pueblo culture: it tolerated more of their religion, granted lands to each pueblo and named a defender for their cases.</p>
      <table class="data">
        ${head(['event', 'years', ''])}
        ${M.EVENTS.map(e => row([e[0], e[1], e[7]])).join('')}
      </table>`,
    cam: { target: at('meet', -87.6, 37.0), az: 0, el: 54, dist: 68 }, lit: 'wars', look: {}, scene: 'meet',
    fig: 'Wars and alliances, 1607–1754',
  },
  {
    kicker: '2.6', title: 'Slavery in the British Colonies', sub: 'law, labor and resistance',
    body: `
      <p class="lede">Every British colony took part in the Atlantic slave trade, but slavery took the shape of each region’s economy, numbers and land.</p>
      <p><b>Why slavery grew.</b> Land was plentiful and labor scarce, and Europe wanted more tobacco, rice and sugar. In the Chesapeake, servants did most of the work until the 1670s; then fewer came, as England’s economy improved, while former servants pressed for land, as in Bacon’s Rebellion. Enslaved people, bound for life and so were their children, became the planters’ answer; the Royal African Company (chartered ${M.ROYAL_AFRICAN.chartered}) and, after ${M.ROYAL_AFRICAN.monopolyEnds}, independent traders supplied them.</p>
      <p><b>Where they went.</b> Of about ${fmt(M.TRADE_TOTAL.embarked)} Africans carried across the Atlantic from 1501 to 1866, about ${fmt(M.TRADE_TOTAL.landed)} survived the <b>Middle Passage</b>, packed below deck for weeks; under ${Math.ceil(M.NA_SHARE * 100)} in 100 (about ${fmt(M.TRADE_TOTAL.northAmerica)}) were landed in mainland North America. In the British empire the great majority went to the West Indies. New England’s small farms used few enslaved workers; every port city held significant minorities; the Chesapeake and the southern coast held many. By 1750 the mainland colonies had about ${fmt(M.BLACK_1750)} Black people, roughly a fifth of all, most of them enslaved; unlike the sugar islands, their number grew by natural increase.</p>
      <p><b>Law made slavery racial and hereditary.</b> As <b>chattel slavery</b> (people owned as property) became the South’s main labor system, laws drew a strict racial line, banned interracial marriage and made the children of enslaved mothers slaves for life.</p>
      <table class="data">
        ${head(['year', 'where', ''])}
        ${M.LAWS.filter(l => l[3] !== 'revolt').map(l => row([l[0], l[1], l[2]])).join('')}
      </table>
      <p><b>Resistance.</b> Enslaved people resisted overtly and covertly: they slowed work, broke tools, ran away (Spanish Florida promised freedom, and in ${M.LAWS.find(l => l[1] === 'Florida')[0]} founded Fort Mose for those who came), and rose in revolt. In the <b>Stono Rebellion</b> (${M.STONO.date}) about ${M.STONO.start} enslaved men, led by ${M.STONO.leader}, marched south from the ${M.STONO.river}, grew to some ${M.STONO.peak}, and killed ${M.STONO.whites} colonists before militia caught them; ${M.STONO.rebels} rebels died. South Carolina answered with the Negro Act of 1740. They also kept their families, languages, music, names and faith, as in the <b>Gullah</b> culture of the lowcountry and the <b>task system</b> of the rice fields, which left them some time of their own.</p>
      <p>The chart shows the Black share of each region’s people, from the Census estimates; the squares, every 100 captives landed alive in the Americas.</p>`,
    cam: { target: [ST.slave + 1.0, 0.2, 0], az: 0, el: 6, dist: 44 }, lit: 'chart', look: {}, scene: 'slave',
    fig: 'The Black share of the colonies’ people',
  },
  {
    kicker: '2.7', title: 'Colonial Society and Culture', sub: 'awakening, enlightenment, Anglicization',
    body: `
      <p class="lede">People and ideas crossing the Atlantic made colonial society more varied, more English and more independent-minded, all at once.</p>
      <p><b>Pluralism.</b> Germans (many as <b>redemptioners</b>, who paid their passage by service after arriving), Scots-Irish Presbyterians from Ulster, French Huguenots, Dutch, Swedes and Jews joined the English and the Africans. Religious toleration grew: Maryland’s Toleration Act (${M.TOLERATION}), Rhode Island’s liberty of conscience, and Pennsylvania’s <b>Charter of Privileges</b> (${M.CHARTER_PRIV}).</p>
      <p><b>The First Great Awakening</b> (1730s–1740s) was a wave of Protestant revivals that stressed a personal, emotional experience of conversion. Jonathan Edwards led a revival at Northampton, Massachusetts, in 1734–1735 and preached “Sinners in the Hands of an Angry God” in 1741. George Whitefield, an English preacher, toured the colonies in 1739–1740 and preached outdoors to huge crowds: Benjamin Franklin reckoned more than ${fmt(M.AWAKE.heard)} could hear him at once in Philadelphia. Churches split between revivalist <b>New Lights</b> and traditional <b>Old Lights</b>; new denominations and colleges (Princeton, 1746) grew; ordinary people, women and enslaved Africans claimed a voice in religion, and the authority of established ministers weakened.</p>
      <p><b>The Enlightenment</b> taught that reason and observation could explain nature and improve society. Isaac Newton’s <i>Principia</i> (1687) described a universe of natural laws; John Locke’s <i>Two Treatises of Government</i> (1689) argued that people have <b>natural rights</b> to life, liberty and property and that government rests on their consent. Franklin, printer and scientist, embodied it; some educated colonists became <b>Deists</b>, believing in a creator who does not intervene.</p>
      <p><b>Anglicization.</b> The colonies grew more like England over time: assemblies modeled on Parliament, Anglican churches, English goods in a <b>consumer revolution</b>, and a <b>transatlantic print culture</b> of newspapers (the Boston News-Letter, 1704), almanacs and pamphlets. Intercolonial trade and the Awakening’s traveling preachers tied the colonies to each other.</p>
      <p><b>Growing mistrust.</b> British leaders and colonists’ goals diverged over trade, frontier defense, land and self-rule. Assemblies fought royal governors over the power of the purse. In the <b>Zenger trial</b> (${M.ZENGER.year}) a New York jury acquitted a printer of libel after his lawyer, ${M.ZENGER.lawyer}, argued that printing the truth was no crime; in ${M.KNOWLES} Boston rioted against the navy’s <b>impressment</b> of sailors. Colonists drew on their own self-government, Enlightenment ideas, religious independence and a British opposition ideology that saw the empire’s ministers as corrupt.</p>`,
    cam: { target: [ST.culture, 0.6, 0.4], az: 0, el: 28, dist: 36 }, lit: 'pulpit', look: {}, scene: 'culture',
    fig: 'Revival, print and the Atlantic',
  },
  {
    kicker: '2.8', title: 'Comparison in Period 2', sub: 'the period on one page',
    body: `
      <p class="lede">The AP exam asks you to compare: how colonial societies developed in different regions and empires, and why. The evidence is this period’s, on one strip.</p>
      <table class="data">
        ${head(['', 'New England', 'Middle', 'Chesapeake', 'Lower South and West Indies'])}
        ${row(['economy', 'mixed: farms, fish, ships, trade', 'wheat, flour, trade', 'tobacco', 'rice, indigo; sugar'])}
        ${row(['labor', 'families', 'families, tenants, servants', 'servants, then the enslaved', 'enslaved majorities'])}
        ${row(['religion', 'Puritan (Congregational)', 'many: Quaker, Dutch Reformed, Lutheran …', 'Anglican', 'Anglican'])}
        ${row(['government', 'town meetings', 'proprietors and assemblies', 'planters in the assembly', 'planters in the assembly'])}
      </table>
      <p><b>Compare the empires.</b> Spain subjugated and converted; France and the Netherlands traded and allied, with few settlers; England settled many and displaced. All competed for Native trade, land and allies, and all depended to some degree on unfree labor.</p>
      <p><b>Change and continuity.</b> The British mainland grew from ${fmt(M.POP[0][1])} people in ${M.POP[0][0]} to ${pop(1750)} in 1750, by migration and by birth rates among the highest in the Western world. Labor changed from servitude to slavery; colonial government stayed self-governing in practice, under laws that bound trade to Britain. Wars between the empires (King William’s, Queen Anne’s and King George’s) reached into America, and the Treaty of Utrecht (${M.ACADIA_TO_BRITAIN}) gave Britain Nova Scotia.</p>
      <table class="data">
        ${head(['imperial war', 'years', 'in Europe, and the outcome'])}
        ${M.WARS.map(([n, a, b, t]) => row([n, `${a}–${b}`, t])).join('')}
      </table>
      <p><b>Toward Period 3.</b> In ${M.ALBANY} colonial delegates met at Albany; Franklin’s Albany Plan of Union, for common defense and Indian affairs, was rejected by every colonial assembly. That spring French troops and Virginians under George Washington clashed in the Ohio valley, and the French and Indian War began.</p>`,
    cam: { target: [ST.line - 1.6, 0.6, 0], az: 0, el: 6, dist: 64 }, lit: 'timeline', look: {}, scene: 'line',
    fig: 'The period on one strip',
  },
];

const yr = y => `${Math.round(y)}`;
export const PLATES = {
  na: { text: 'North America as paper relief. Each tile is about half a degree across; a tile rises and takes an empire’s color when that empire settles or holds it.', facts: s => [['year', yr(M.coverYear(s.c))]] },
  brit: { text: 'English settlement, spreading inland from the first settlements on the coast toward the Appalachians. From 1707, when England and Scotland united, these were British colonies.', facts: s => { const y = M.coverYear(s.c); return [['year', yr(y)], ['people (Census estimate)', fmt(M.popAt(y))], ['colonies founded', `${M.foundedBy(y)} of ${M.COLONIES.length}`]]; } },
  france: { text: 'New France and Louisiana: forts, trading posts and missions along the rivers, few farms beyond the St. Lawrence valley. Acadia became British Nova Scotia in 1713; the west of Hispaniola became French Saint-Domingue in 1697.', facts: s => [['year', yr(M.coverYear(s.c))], ['Europeans, c. ' + M.RIVALS.newFranceYear, `about ${fmt(M.RIVALS.newFrance)}`], ['posts shown', `${M.FRANCE.filter(p => p[1] <= M.coverYear(s.c)).length}`]] },
  spain: { text: 'New Spain held Mexico, Central America and the large Caribbean islands, and pushed missions and presidios north into Florida, New Mexico and Texas. New Mexico was lost in the Pueblo Revolt and retaken in 1692; Jamaica was lost to England in 1655.', facts: s => [['year', yr(M.coverYear(s.c))], ['Pueblo Revolt', `${M.PUEBLO.revolt}–${M.PUEBLO.back}`]] },
  dutch: { text: 'New Netherland: Fort Orange and New Amsterdam on the Hudson, and, from 1655, the former New Sweden on the Delaware. The English took it in 1664 and named it New York.', facts: () => [['first post', `${M.NN.first}`], ['West India Company', `${M.NN.company}`], ['taken by England', `${M.NN.lost}`], ['people, 1664', `about ${fmt(M.RIVALS.newNetherland)}`]] },
  mission: { text: 'A Spanish mission: a church and its friars, Native converts made to farm and build, and a presidio’s soldiers to guard it. Missions spread Christianity and Spanish rule together.', facts: () => [['labor', 'encomienda, then repartimiento drafts'], ['examples', 'St. Augustine 1565, Santa Fe 1610, San Antonio 1718']] },
  furpost: { text: 'A French fur-trade post. Native hunters brought beaver pelts by canoe and took away kettles, cloth and guns. French traders married into Native families; Jesuits lived among the Huron and others.', facts: s => [['the canoe', M.frac(s.c / M.SETTLE.run) < 0.5 ? 'bringing furs' : 'leaving with trade goods'], ['Europeans in New France, c. 1754', `about ${fmt(M.RIVALS.newFrance)}`]] },
  dutchpost: { text: 'Fort Orange (Albany) and the West India Company’s trade. Patroons were granted estates to settle with tenants; few came.', facts: () => [['company chartered', `${M.NN.company}`], ['surrendered', `${M.NN.lost}`]] },
  engtown: { text: 'An English farming town: families, a meetinghouse, fenced fields. English colonists came in large numbers to farm, so they wanted Native land, not Native labor or partnership.', facts: () => [['British mainland, 1750', fmt(M.POP_1750)]] },
  native: { text: 'A Native village outside the English fences. English colonists mostly lived apart from Native peoples, unlike the French.', facts: () => [] },
  regionmap: { text: 'The Atlantic seaboard from Maine to Florida. Raised tiles are land settled by about 1754, east of the Appalachian frontier.', facts: s => [['year', yr(M.regionYear(s.c))]] },
  colonies: { text: 'The thirteen colonies, each rising in the year it was founded. Most were proprietary or corporate at first and royal colonies by 1754.', facts: s => { const y = M.regionYear(s.c), last = M.COLONIES.filter(c => c[2] <= y).pop(); return [['year', yr(y)], ['founded', `${M.foundedBy(y)} of ${M.COLONIES.length}`], ['latest', last ? `${last[1]} (${last[2]}): ${last[3]}` : '—']]; } },
  nf: { text: 'New France, along the St. Lawrence: Quebec and Montreal. Nova Scotia (Acadia) turns British in 1713.', facts: () => [['Quebec', '1608']] },
  sf: { text: 'Spanish Florida. Georgia was founded in 1732 partly as a buffer between South Carolina and the Spanish; Spain offered freedom to people who escaped slavery there.', facts: () => [['St. Augustine', '1565']] },
  ne: { text: R.ne.name + ': ' + R.ne.crops + '. Cod was salted and dried for export; New England ships carried the empire’s trade.', facts: () => [['labor', R.ne.labor], ['also', R.ne.ex]] },
  mid: { text: R.mid.name + ': ' + R.mid.crops + '. Gristmills ground the grain; flour went to the West Indies and Europe.', facts: () => [['labor', R.mid.labor], ['people', R.mid.ex]] },
  ches: { text: R.ches.name + ': ' + R.ches.crops + ', packed in hogsheads for England. Tobacco exhausted the soil, so planters kept taking new land.', facts: () => [['labor', R.ches.labor], ['assembly', R.ches.ex]] },
  south: { text: R.south.name + ': ' + R.south.crops + '. Rice grew in flooded fields, with skills enslaved West Africans brought; indigo was steeped and beaten in vats for dye.', facts: () => [['labor', R.south.labor], ['culture', R.south.ex]] },
  bwi: { text: R.bwi.name + ': ' + R.bwi.crops + ', crushed between rollers and boiled. The richest and deadliest colonies; most enslaved Africans in the British empire went there.', facts: () => [['labor', R.bwi.labor], ['colonies', R.bwi.ex]] },
  atl: { text: 'The Atlantic world: Europe, West Africa and the Americas, joined by sea.', facts: () => [] },
  empire: { text: 'The British empire in the Atlantic: Britain, the mainland colonies and the sugar islands. Under mercantilism their trade was to stay inside it.', facts: () => [] },
  africa: { text: 'The coast of West and West-Central Africa, from Senegambia to Angola, where European traders bought captives from African states and merchants.', facts: () => [['embarked, 1501–1866', `about ${fmt(M.TRADE_TOTAL.embarked)}`]] },
  rival: { text: 'The Dutch Republic, the great carrier of seventeenth-century trade. The Navigation Acts shut its ships out of England’s colonial trade, and three Anglo-Dutch wars followed.', facts: () => [] },
  routes: { text: 'The legs of the trade, each with its cargo. The “triangle” is a simplification: many ships ran two-way routes.', facts: s => M.LEGS.filter(L => L.key !== 'mp').map(L => [`${L.from} → ${L.to}`, L.cargo]) },
  mp: { text: 'The Middle Passage: captives chained below deck for weeks or months. Many died of disease, abuse and despair.', facts: s => [['this ship', `${Math.round(M.tradeU(s.c, 1) * 100)}% of the way`], ['carried, 1501–1866', `about ${fmt(M.TRADE_TOTAL.embarked)}`], ['landed alive', `about ${fmt(M.TRADE_TOTAL.landed)}`]] },
  acts: { text: 'The Navigation Acts closed the colonies’ direct trade with the Dutch and others: enumerated goods went only to England, in English or colonial ships.', facts: () => M.ACTS.slice(0, 5).map(([y, n]) => [y, n]) },
  meetmap: { text: 'Eastern North America and the Southwest, with some of the Native nations of the period.', facts: s => [['year', yr(M.meetYear(s.c))]] },
  settled: { text: 'Land settled by the English, Dutch and French (raised), growing through the period.', facts: s => [['year', yr(M.meetYear(s.c))]] },
  pueblo: { text: 'Spanish New Mexico, emptied by the Pueblo Revolt of 1680 and reconquered from 1692.', facts: () => [['leader', M.PUEBLO.leader], ['Spaniards killed', `about ${M.PUEBLO.killed}`], ['survivors fled', `about ${fmt(M.PUEBLO.fled)}`]] },
  moves: { text: 'Two movements the wars set off. After the Pueblo Revolt the Spanish survivors fell back down the Rio Grande to El Paso, and Diego de Vargas led the return north in 1692–1693. After the Tuscarora War many Tuscarora walked north to the Haudenosaunee, who adopted them as a sixth nation.', facts: () => [['retreat to El Paso', `${M.RETREAT.go[0]}`], ['reconquest', `${M.RETREAT.back[0]}–${M.RETREAT.back[1]}`], ['Tuscarora north', `${M.TUSCARORA.go[0]}–${M.TUSCARORA.go[1]}`]] },
  wars: { text: 'Wars between colonists and Native nations, lit in turn: over land, trade, captives and sovereignty.', facts: s => { const a = M.activeEvent(M.meetYear(s.c)); return [['year', yr(M.meetYear(s.c))], ['now', a ? `${a[0]} (${a[1]})` : '—'], ['', a ? a[7] : '']]; } },
  pacts: { text: 'Alliances and treaties: the Covenant Chain, the Great Peace of Montreal, and the Walking Purchase, a treaty used to dispossess.', facts: () => M.EVENTS.filter(e => e[6] === 'pact').map(e => [e[0], e[1]]) },
  chart: { text: 'The Black share of the population, per cent, in each region of the British mainland, from the Census’s Historical Statistics (Series Z). The South’s share rose fastest after 1680.', facts: s => { const y = M.slaveYear(s.c); return [['year', yr(y)], ['South', `${M.share('south', y).toFixed(1)}%`], ['Middle', `${M.share('mid', y).toFixed(1)}%`], ['New England', `${M.share('ne', y).toFixed(1)}%`]]; } },
  laws: { text: 'Laws (ink) and acts of resistance (red), placed by year under the chart.', facts: s => M.LAWS.filter(l => l[0] <= M.slaveYear(s.c) + 0.5).slice(-4).map(l => [`${l[0]} ${l[1]}`, l[2]]) },
  hundred: { text: 'Each square is one in every hundred Africans landed alive in the Americas, 1501–1866. The red ones landed in mainland North America; nearly all the rest in the Caribbean and Brazil.', facts: () => [['mainland North America', `${(M.NA_SHARE * 100).toFixed(1)}%`], ['landed there', `about ${fmt(M.TRADE_TOTAL.northAmerica)}`]] },
  pulpit: { text: 'George Whitefield preached outdoors from a portable pulpit, to crowds no church could hold, or when churches shut him out.', facts: s => [['listeners now', fmt(M.crowdAt(s.c) / M.AWAKE.crowd * M.AWAKE.heard)], ['each figure', `about ${fmt(M.AWAKE.heard / M.AWAKE.crowd)} people`]] },
  listeners: { text: 'Revival crowds mixed farmers, artisans, servants, the enslaved, women and men, and the Awakening invited them all to judge their ministers.', facts: s => [['figures', `${M.crowdAt(s.c)} of ${M.AWAKE.crowd}`]] },
  church: { text: 'A parish meetinghouse. Old Light ministers distrusted the revivals’ emotion and traveling preachers; New Lights called them unconverted.', facts: () => [] },
  press: { text: 'A hand press: the bar turns the screw, the platen presses paper onto inked type. Colonial printers turned out newspapers, almanacs, sermons and laws.', facts: () => [['first lasting newspaper', 'Boston News-Letter, 1704'], ['Zenger trial', `${M.ZENGER.year}`]] },
  ideas: { text: 'Ships brought London’s books, papers and fashions: Locke and Newton, the Spectator, sermons and the latest goods. The colonies grew more English as they grew richer.', facts: () => [] },
  timeline: { text: 'The period on one strip, in five rows: settlement, wars with Native nations, wars between empires, empire and trade, and culture. The red line is the year.', facts: s => { const y = M.lineYear(s.c); return [['year', yr(y)], ...M.SPANS.filter(([a, b]) => y >= a && y <= b + 3).map(([a, b, n]) => [n, a === b ? `${a}` : `${a}–${b}`])]; } },
  popchart: { text: 'The population of the British mainland colonies, from the Census’s estimates for each decade. It doubled roughly every 20 to 25 years.', facts: s => { const y = M.lineYear(s.c); return [['year', yr(y)], ['people', y >= 1610 ? fmt(M.popAt(y)) : '—']]; } },
};
