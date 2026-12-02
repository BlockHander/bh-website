// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST, geoAt } from './world.js';

const n = x => x.toLocaleString('en-US');
const mil = (x, d = 2) => `${(x / 1e6).toFixed(d)} million`;
const pc = (a, b, d = 1) => `${(100 * a / b).toFixed(d)}%`;
const red = t => `<span style="color:var(--red)">${t}</span>`, blue = t => `<span style="color:var(--blue)">${t}</span>`;
const eng = s => M.ENG.find(e => e.short === s).y;
const reg = k => M.REGIMES.find(r => r.key === k);
const ch = k => M.CHALLENGES.find(c => c.key === k);
const war = k => M.WARS.find(w => w.key === k);
const gain = k => M.GAINS.find(g => g.key === k);
const post = k => M.POSTS.find(p => p.key === k);
const D = M.DUTCH, P = M.PETER, L = M.LOUIS, H = M.HOHENZOLLERN, A = M.HABSBURG, C = M.CATHERINE, F = M.FINANCE;
const POP = M.ENGLAND_POP, MID = M.EMBARKED - M.LANDED;

export const PAGES = [
  {
    kicker: 'Unit 3', title: 'Absolutism and Constitutionalism', sub: 'c. 1648–1815',
    body: `
      <p class="lede">After the wars of religion, Europe’s rulers set out to build stronger states: larger armies, more taxes, more officials, and fewer rivals to their power at home. Most did it by making the monarch absolute. A few, England and the Dutch Republic above all, did it by sharing sovereignty with an assembly of the propertied. The two paths, absolutism and constitutionalism, shaped European politics until the French Revolution.</p>
      <p>The unit has three big ideas. First, <b>the struggle for sovereignty</b>: monarchs fought nobles, estates, regions and religious minorities for control of the state, and the results ranged from Louis XIV’s France to England’s Parliament to Poland’s noble republic. Second, <b>the balance of power</b>: after the Peace of Westphalia (${M.WESTPHALIA.y}) states went to war for dynastic and state interests more than religion, and allied to stop any one of them from dominating, while the military revolution rewarded the states that could pay for it. Third, <b>a market economy</b>: agriculture, cottage industry, banking and an Atlantic trade built on enslaved labor made Europe richer and gave it a new global role.</p>
      <p>The figure is Europe from ${M.GOV.y0} to ${M.GOV.y1}, year by year: ${red('red')} each state as its ruler becomes absolute, ${blue('blue')} the states where an assembly held the purse (the Dutch Republic from ${reg('dutch').y}, England from ${reg('england').y}), gray Poland-Lithuania, where the nobles’ assembly ruled the king. Sweden turns back in ${M.SWEDEN_LIBERTY}, when its Riksdag took power again.</p>
      <table class="data">
        <tr><th>topic</th><th></th></tr>
        <tr><td>3.1</td><td>Contextualizing state building</td></tr>
        <tr><td>3.2</td><td>The English Civil War and the Glorious Revolution</td></tr>
        <tr><td>3.3</td><td>Continuities and changes to economic practice and development</td></tr>
        <tr><td>3.4</td><td>Economic development and mercantilism</td></tr>
        <tr><td>3.5</td><td>The Dutch Golden Age</td></tr>
        <tr><td>3.6</td><td>Balance of power</td></tr>
        <tr><td>3.7</td><td>Absolutist approaches to power</td></tr>
        <tr><td>3.8</td><td>Comparison in the age of absolutism and constitutionalism</td></tr>
      </table>
      <p>Unit 3 is about ${M.PERIOD.examShare} of the AP exam.</p>`,
    cam: { target: geoAt('gov', 15, 49.5), az: 0, el: 64, dist: 50 }, lit: 'absolute', look: { rev: 0 }, scene: 'gov',
    fig: 'Europe’s governments, 1610–1720',
  },
  {
    kicker: '3.1', title: 'Contextualizing State Building', sub: 'sovereignty, and who would hold it',
    body: `
      <p class="lede">In the 1600s a new idea of the state took hold: a <b>sovereign state</b>, a single authority over a defined territory, making law by secular reasoning rather than by custom or the church, and owing obedience to no outside power such as the pope or the emperor. Who would wield that sovereignty inside each state was the question that divided Europe.</p>
      <p><b>The Peace of Westphalia</b> (${M.WESTPHALIA.y}) ended the Thirty Years’ War (${M.WESTPHALIA.war[0]}–${M.WESTPHALIA.war[1]}). It let each prince of the Holy Roman Empire choose his state’s religion, now including Calvinism; made the princes nearly independent of the emperor, with the right to make their own alliances; and recognized the independence of the Dutch Republic and the Swiss Confederation. After Westphalia, religion declined as a cause of war between states, and the <b>state system</b> of sovereign, competing powers became the frame of European politics. Writers such as Jean Bodin, earlier, and Thomas Hobbes argued that order required one undivided sovereign.</p>
      <p><b>Monarchs against nobles.</b> Kings seeking more power ran into nobles and assemblies that wanted to keep the old shared government and regional self-rule. In France Cardinal <b>Richelieu</b>, Louis XIII’s chief minister (${M.RICHELIEU.from}–${M.RICHELIEU.to}), took the Huguenots’ fortified towns (La Rochelle, ${ch('rochelle').y}), razed nobles’ castles, and sent royal <b>intendants</b> into the provinces. When he and Louis XIII died, the <b>Fronde</b> (${M.FRONDE[0]}–${M.FRONDE[1]}), a revolt first of the Paris law courts and then of great nobles, forced the boy king Louis XIV to flee Paris; he never forgot it. In Spain the Catalans rose against Philip IV’s demands for taxes and troops (${ch('barcelona').y}–1652), and Portugal broke away for good (${ch('lisbon').y}). In Poland the nobles kept the upper hand: any single deputy could dissolve the Sejm with the <b>liberum veto</b>, first used in ${ch('warsaw').y}.</p>
      <p><b>Minorities and regions against the dominant group.</b> Local identities built on language, culture and religion resisted the centralizing state. In Bohemia, where the memory of the reformer Jan Hus (burned in ${M.HUS}) shaped a Czech Protestant identity, the estates threw the emperor’s regents from a window in the <b>Defenestration of Prague</b> (${ch('prague').y}), starting the Thirty Years’ War; after their defeat at White Mountain (1620) the Habsburgs imposed Catholicism and replaced the Czech Protestant nobles with loyal, often German-speaking, Catholic ones. The Dutch provinces had fought Spain for eighty years. The Celtic regions resisted too: the Scots signed the National Covenant against Charles I’s prayer book (${ch('edinburgh').y}), Irish Catholics rose in ${ch('dublin').y}, and Brittany revolted against Louis XIV’s new taxes in ${ch('rennes').y}.</p>
      <table class="data">
        <tr><th>year</th><th>where</th><th>what</th></tr>
        ${M.CHALLENGES.map(c => `<tr><td>${c.y}</td><td>${c.name}</td><td>${c.text}</td></tr>`).join('')}
      </table>
      <p>The outcomes differed: absolutism in France, Prussia and Russia; Parliament’s supremacy in England; a republic of merchants in the Netherlands; noble anarchy in Poland. The figure pins the challenges on the map as their years come: ${red('red')} nobles and estates against a monarch, ${blue('blue')} regions and minorities against the dominant nation, gray the Peace of Westphalia.</p>`,
    cam: { target: geoAt('gov', 6, 49), az: 0, el: 62, dist: 46 }, lit: 'elites', look: { rev: 1 }, scene: 'challenges',
    fig: 'Challenges to the crowns',
  },
  {
    kicker: '3.2', title: 'The English Civil War and the Glorious Revolution', sub: 'the crown in Parliament',
    body: `
      <p class="lede">In England the struggle between monarch and other elites was fought out in the open. The Stuart kings claimed to rule by divine right; Parliament, the assembly of the landed gentry and aristocracy, claimed the right to consent to taxes and to share in government. A civil war, a king’s execution, a republic and a second, bloodless revolution settled it in Parliament’s favor.</p>
      <p><b>James I</b> (${eng('James I')}–${eng('Charles I')}) told Parliament in 1610: “The state of monarchy is the supremest thing upon earth: for kings are not only God’s lieutenants upon earth, and sit upon God’s throne, but even by God himself they are called gods.” His son <b>Charles I</b> raised money without Parliament, accepted the <b>Petition of Right</b> (${eng('Petition of Right')}) and then ignored it, and ruled without Parliament from ${M.CROWN.personal[0]} to ${M.CROWN.personal[1]}, collecting “ship money” by royal decree. Puritans feared that his archbishop, William Laud, was leading the Church of England back toward Catholicism. When Charles forced a new prayer book on Scotland, the Scots rebelled, and to pay for the war he had to call Parliament.</p>
      <p><b>The Civil War</b> (${M.CROWN.war[0]}–${M.CROWN.war[1]}). The Long Parliament abolished the king’s special courts and his non-parliamentary taxes; in ${eng('Civil war')} war broke out between Royalists (Cavaliers) and Parliamentarians (Roundheads). Parliament’s <b>New Model Army</b>, led by <b>Oliver Cromwell</b>, won at Naseby (${eng('Naseby')}). The army purged Parliament, tried the king for treason and beheaded him on 30 January ${eng('Charles executed')}. England became a republic, the Commonwealth, without a king or House of Lords. Radical groups pressed further: the Levellers demanded a wide male franchise, the Diggers common land. Cromwell conquered Ireland and Scotland and, unable to work with any Parliament, ruled as <b>Lord Protector</b> (${M.CROWN.cromwell[0]}–${M.CROWN.cromwell[1]}), in effect a military dictatorship. Thomas Hobbes, appalled by the war, argued in <i>Leviathan</i> (${M.STUART.leviathan}) that without an absolute sovereign life would be “solitary, poor, nasty, brutish, and short.”</p>
      <p><b>The Restoration and the Glorious Revolution.</b> After Cromwell’s death, Parliament restored <b>Charles II</b> (${eng('Restoration')}), but on its terms: the king could not tax without it. The Test Act (${M.STUART.testAct}) kept Catholics from office, and the Habeas Corpus Act (${eng('Habeas Corpus')}) protected against arbitrary arrest. When the Catholic <b>James II</b> (${eng('James II')}–${eng('Glorious Revolution')}) suspended laws against Catholics and kept a standing army, Parliament’s leaders invited his Protestant daughter <b>Mary</b> and her husband, the Dutch stadtholder <b>William of Orange</b>, to take the throne. James fled: the <b>Glorious Revolution</b> of ${eng('Glorious Revolution')}.</p>
      <p><b>The English Bill of Rights</b> (${eng('Bill of Rights')}) made the settlement law. It declared, among other things (spelling modernized):</p>
      <p class="quote">“That the pretended power of suspending of laws, or the execution of laws, by regal authority, without consent of Parliament, is illegal…<br>That levying money for or to the use of the Crown, by pretence of prerogative, without grant of Parliament… is illegal…<br>That election of members of Parliament ought to be free.”</p>
      <p>It also barred a standing army in peacetime without Parliament’s consent and guaranteed free speech in Parliament. The Toleration Act (${M.STUART.toleration}) allowed Protestant dissenters to worship. The Act of Settlement (${eng('Act of Settlement')}) let Parliament choose the next dynasty, and by the 1720s the king governed through ministers who needed Parliament’s majority, led by <b>Robert Walpole</b> (from ${eng('Walpole')}). This was <b>parliamentary sovereignty</b>, a <b>constitutional monarchy</b>. It protected the rights of the gentry and aristocracy against absolutism; it was not democracy, since only a small minority of men could vote. John Locke’s <i>Two Treatises of Government</i> (${M.STUART.twoTreatises}) justified it: government rests on consent, and a ruler who violates natural rights may be resisted.</p>
      <table class="data">
        <tr><th>year</th><th>event</th></tr>
        ${M.ENG.map(e => `<tr><td>${e.y}</td><td>${e.text}</td></tr>`).join('')}
      </table>
      <p>The figure weighs the two: the ${blue('blue')} crown against ${red('red')} Parliament, the beam tipping as each event moves power one way or the other (a schematic of who had the upper hand, not a measurement). The crown leaves its pan from ${M.CROWN.gone[0]} to ${M.CROWN.gone[1]}, and Cromwell stands there as Protector.</p>`,
    cam: { target: [ST.crown, 1.5, 0.6], az: 0, el: 15, dist: 25 }, lit: 'parliament', look: {}, scene: 'crown',
    fig: 'Crown and Parliament, 1603–1721',
  },
  {
    kicker: '3.3', title: 'Continuities and Changes to Economic Practice and Development', sub: 'fields, cottages and banks',
    body: `
      <p class="lede">Between 1648 and 1815 most Europeans still lived on the land, and most work was still done by hand. But how farms were run, where cloth was made and how money was raised all changed, first in the Netherlands and England, laying the foundation of a market economy and of Europe’s global role.</p>
      <p><b>The Agricultural Revolution.</b> Dutch and then English farmers raised productivity and the supply of food. Instead of leaving a third of the land <b>fallow</b> each year, as in the medieval three-field system, they planted fodder crops that restored the soil. In the <b>Norfolk four-course rotation</b> a field went from wheat to turnips to barley to clover: turnips fed livestock through the winter, clover fixed nitrogen in the soil, and more animals meant more manure and so more grain. Viscount Townshend, who retired to his Norfolk estates in ${M.AGRI.townshend}, promoted turnips (“Turnip” Townshend); Jethro Tull’s seed drill (about ${M.AGRI.tull}) sowed seed in rows; Robert Bakewell bred bigger sheep and cattle (from about ${M.AGRI.bakewell}). <b>Enclosure</b>, fencing open fields and common pastures into compact private farms, often by act of Parliament, let landlords use the new methods, but it pushed many poor villagers off the land to work for wages.</p>
      <p><b>American crops.</b> The potato and maize, brought from the Americas, spread across Europe in the 1700s; the potato yielded far more calories per acre than grain and grew in poor soil. Frederick II ordered Prussian farmers to plant it (${M.AGRI.potatoPrussia}); Ireland came to depend on it. Better harvests and new crops helped Europe’s population grow. England’s, by the Cambridge Group’s estimates:</p>
      <table class="data">
        <tr><th>England</th>${POP.map(r => `<th>${r[0]}</th>`).join('')}</tr>
        <tr><td>people, millions (about)</td>${POP.map(r => `<td>${r[1]}</td>`).join('')}</tr>
      </table>
      <p>That is growth of about ${Math.round(100 * (POP[2][1] / POP[0][1] - 1))}% over the century, most of it after ${POP[1][0]}.</p>
      <p><b>Cottage industry.</b> Labor and trade were increasingly freed from the old restrictions of guilds and governments. In the <b>putting-out system</b>, or cottage industry, a merchant owned the raw wool or flax, “put it out” to rural families who spun and wove it at home for a piece rate, collected the cloth and sold it. Countryside workers were cheap, needed in winter when farm work was slack, and outside the guilds’ rules on prices, quality and who could work. The system expanded as more and more households produced for distant markets through such middlemen.</p>
      <p><b>New financial practices and institutions.</b> The growing market economy needed credit and ways to spread risk:</p>
      <table class="data">
        <tr><th>institution</th><th>what it did</th></tr>
        <tr><td>joint-stock companies</td><td>pooled many investors’ money for long voyages: the Dutch East India Company (${F.voc})</td></tr>
        <tr><td>the Bank of Amsterdam (${F.wisselbank})</td><td>a public exchange bank with sound money for merchants across Europe</td></tr>
        <tr><td>the Bank of England (${F.boe})</td><td>lent to the government against taxes voted by Parliament; turned private savings into public credit</td></tr>
        <tr><td>insurance</td><td>marine insurance underwritten at Lloyd’s coffee house in London (from about ${F.lloyds})</td></tr>
        <tr><td>property rights</td><td>protection against confiscation by the crown, secured in England after 1689, made lending and investing safer</td></tr>
      </table>
      <p>Speculation came too: the Mississippi Company in France and the South Sea Company in Britain both collapsed in the bubbles of ${F.bubbles}. <b>Continuities:</b> most people were still peasants; east of the Elbe, lords tightened <b>serfdom</b> to grow grain for the western market; and guilds still controlled many town trades.</p>
      <p>The figure: four enclosed fields turn through the rotation, a crop a year (${red('red')} turnips, ${blue('blue')} clover), with the sheep on the turnips; beside them the ${red('red')} merchant takes wool round the cottages and brings back their ${blue('blue')} cloth to the market town.</p>`,
    cam: { target: [ST.econ + 0.7, 0.3, 0.7], az: 0, el: 42, dist: 31 }, lit: 'merchant', look: {}, scene: 'econ',
    fig: 'The rotation and the putting-out system',
  },
  {
    kicker: '3.4', title: 'Economic Development and Mercantilism', sub: 'colonies, slavery and the consumer',
    body: `
      <p class="lede">A European-dominated worldwide economic network grew up in the 1600s and 1700s. Governments ran it on <b>mercantilist</b> principles, colonies supplied it, and enslaved Africans did much of its work. Its products changed what Europeans ate, drank and wore.</p>
      <p><b>Mercantilism</b> held that the world’s wealth was fixed, that a state grew strong by exporting more than it imported and piling up gold and silver, and that colonies existed to supply raw materials and buy the mother country’s manufactures. In France <b>Jean-Baptiste Colbert</b>, Louis XIV’s finance minister (${M.LOUIS.colbert[0]}–${M.LOUIS.colbert[1]}), subsidized industries such as silk and glass, raised tariffs, built roads and canals and founded trading companies, among them the French East India Company (${M.MERC.frEic}). England’s <b>Navigation Acts</b> (from ${M.MERC.navigation}) required colonial goods to travel in English ships, a blow aimed at the Dutch. Chartered companies with monopolies, such as the English East India Company (${M.MERC.eic}) and the Dutch VOC (${M.MERC.voc}), carried the trade with Asia.</p>
      <p><b>The transatlantic slave-labor system</b> expanded in the 1600s and 1700s as demand for American sugar, tobacco, coffee and cotton grew. In the <b>triangle trade</b> ships carried cloth, guns, iron and alcohol to West Africa, exchanged them for enslaved people, carried the captives across the Atlantic on the <b>Middle Passage</b>, and brought plantation goods home. Most went to the sugar colonies of the Caribbean and to Brazil. At the Peace of Utrecht (${M.MERC.asiento}) Britain won the <i>asiento</i>, the right to sell enslaved Africans in Spanish America.</p>
      <table class="data">
        <tr><th>years</th><th>people embarked from Africa (estimate)</th></tr>
        ${M.SLAVE_CENTURY.map(([y, v]) => `<tr><td>${y}</td><td>${n(v)}</td></tr>`).join('')}
        <tr><td>total</td><td>${n(M.EMBARKED)}</td></tr>
      </table>
      <p>(The Trans-Atlantic Slave Trade Database’s estimates.) About ${mil(M.EMBARKED, 1)} people were carried off and about ${mil(M.LANDED, 1)} landed alive: roughly ${pc(MID, M.EMBARKED, 0)} died on the voyage. The eighteenth century alone accounts for ${pc(M.SLAVE_CENTURY[2][1], M.EMBARKED, 0)} of the trade. By the flag of the ships that carried them:</p>
      <table class="data">
        <tr><th>carrier</th><th>embarked (estimate)</th><th>share</th></tr>
        ${M.SLAVE_FLAG.map(([k, v]) => `<tr><td>${k}</td><td>${n(v)}</td><td>${pc(v, M.EMBARKED)}</td></tr>`).join('')}
      </table>
      <p><b>A consumer culture.</b> Overseas products created new habits and new markets in Europe. Sugar went from a luxury to an everyday item, sweetening tea, coffee and chocolate. <b>Coffeehouses</b> (London’s first opened in ${M.MERC.coffeeLondon}) became places to read newspapers, talk politics and do business. Tobacco, rum, Chinese tea and porcelain, and Indian cotton calicoes (so popular that England banned printed calico imports in ${M.MERC.calico} to protect its woolen weavers) spread down the social scale. Historians speak of an “industrious revolution”: families worked longer for wages to buy such goods.</p>
      <p><b>Effects in Europe.</b> American crops increased the food supply (3.3). Foreign lands provided raw materials, finished goods, laborers and markets for European enterprise; profits from the Atlantic trade enriched ports such as Liverpool, Bristol, Nantes and Bordeaux. Colonial rivalry also caused wars, fought in the Americas and India as well as Europe (3.6).</p>
      <p>The figure sails the triangle: gray goods out to Africa, the ${red('red')} Middle Passage to the ${red('red')} plantation colonies, ${blue('blue')} sugar and tobacco home to the gray mercantilist powers; a second ${red('red')} route carries captives from Angola to Brazil.</p>`,
    cam: { target: geoAt('atl', -34, 20), az: 0, el: 62, dist: 64 }, lit: 'leg_middle', look: {}, scene: 'atl',
    fig: 'The Atlantic triangle trade',
  },
  {
    kicker: '3.5', title: 'The Dutch Golden Age', sub: 'a republic of merchants',
    body: `
      <p class="lede">In the 1600s a small republic of fewer than two million people, with almost no natural resources, became the richest society in Europe and its greatest trading power. The <b>Dutch Republic</b> was the age’s great exception to absolutism: a federation run by merchants, open to trade, ideas and religious refugees.</p>
      <p><b>Origins.</b> The Dutch Republic was born of a Protestant revolt against the Catholic Habsburg king Philip II of Spain, who taxed the Netherlands heavily and persecuted Calvinists. The northern provinces joined in the Union of Utrecht (${D.utrecht}) and renounced Philip in the Act of Abjuration (${D.abjuration}). After a truce (${D.truce[0]}–${D.truce[1]}) and decades more of war, Spain recognized their independence at the Peace of Münster in ${D.munster}.</p>
      <p><b>Government.</b> The seven provinces kept their traditional rights. Each sent delegates to the <b>States General</b>; real power lay with the <b>regents</b>, an <b>oligarchy</b> of urban merchant families and rural landholders who ran the towns and provinces to promote trade and protect local liberties. The <b>stadtholder</b>, usually the Prince of Orange, commanded the army and gained power in wartime: in the “disaster year” of ${D.rampjaar}, when France invaded, William III took charge. As William and Mary he and his wife later took England’s throne (3.2).</p>
      <p><b>Trade and finance.</b> The Dutch were Europe’s carriers. Their “mother trade” brought Baltic grain and timber from Danzig through the Danish Sound to Amsterdam, and their cheap, roomy cargo ship, the <b>fluyt</b>, undercut rivals. The <b>Dutch East India Company</b> (VOC, ${D.voc}), a joint-stock company whose shares traded on the Amsterdam exchange, could make war and treaties in Asia. It seized the spice islands from the Portuguese, founded <b>Batavia</b> (${post('batavia').y}) as its headquarters, and was for two centuries the only European company allowed to trade with Japan (from Dejima, ${post('dejima').y}). The West India Company (${D.wic}) traded in the Atlantic, including in enslaved Africans, and founded New Amsterdam (${D.newAmsterdam[0]}; lost to England in ${D.newAmsterdam[1]}). The <b>Bank of Amsterdam</b> (${D.wisselbank}) gave merchants a sound currency, and Amsterdam became Europe’s money market.</p>
      <table class="data">
        <tr><th>year</th><th>VOC post</th><th></th></tr>
        ${M.POSTS.map(p => `<tr><td>${p.y}</td><td>${p.name}</td><td>${p.text}</td></tr>`).join('')}
      </table>
      <p><b>Culture and toleration.</b> The Reformed (Calvinist) church was official, but Catholics, Lutherans, Mennonites and Jews could worship privately, and refugees, including Sephardic Jews from Portugal and Huguenots from France, brought skills and capital. Printers published books banned elsewhere. Hugo Grotius argued for freedom of the seas (<i>Mare Liberum</i>, ${D.mareLiberum}); Baruch Spinoza’s <i>Ethics</i> appeared in ${D.ethics}. Painters sold to a broad middle-class market: Rembrandt’s group portrait of a civic militia, <i>The Night Watch</i> (${D.nightWatch}), Vermeer’s domestic interiors, still lifes and landscapes, rather than church altarpieces or royal portraits. Speculation peaked in “tulip mania” (${D.tulips}).</p>
      <p><b>Decline.</b> Three Anglo-Dutch wars (${D.angloDutch.map(w => w.join('–')).join(', ')}), fought over trade and the Navigation Acts, and long wars against Louis XIV drained the republic. By the 1700s Britain had overtaken it, though Amsterdam stayed a great financial center.</p>
      <p>The figure: the ${red('red')} Dutch Republic, its ${blue('blue')} Baltic trade, and the ${red('red')} routes and posts of the VOC as their years come, from the Cape to Japan.</p>`,
    cam: { target: geoAt('dutch', 56, 9), az: 0, el: 62, dist: 74 }, lit: 'republic', look: {}, scene: 'dutch',
    fig: 'The Dutch Republic and the VOC',
  },
  {
    kicker: '3.6', title: 'Balance of Power', sub: 'Louis XIV and the coalitions',
    body: `
      <p class="lede">After 1648 European states fought for dynastic and state interests, territory, trade and colonies rather than religion. The idea of a <b>balance of power</b>, that no single state should dominate the continent, structured their diplomacy: when one power grew too strong, the others combined against it.</p>
      <p><b>Louis XIV’s wars.</b> Louis XIV sought glory, his dynasty’s claims and defensible “natural” frontiers on the Rhine and the Alps. His nearly continuous wars provoked coalitions against him:</p>
      <table class="data">
        <tr><th>war</th><th>years</th><th>against France</th><th>peace</th></tr>
        ${M.WARS.map(w => `<tr><td>${w.name.replace(/^the /, '')}</td><td>${w.a}–${w.b}</td><td>${{ devolution: 'Spain (England, the Dutch and Sweden forced a peace)', dutchwar: 'the Dutch Republic, Spain, the Austrian Habsburgs, Brandenburg', nineyears: 'the League of Augsburg: the Dutch, England, the Habsburgs, Spain, Savoy', succession: 'the Grand Alliance: Britain, the Dutch, Austria, Prussia, Portugal, Savoy' }[w.key]}</td><td>${w.treaty}</td></tr>`).join('')}
      </table>
      <p>Earlier, the Treaty of the Pyrenees (${gain('roussillon').y}) had given France Roussillon and Artois. Louis took Lille (${gain('flanders').y}) and Franche-Comté (${gain('comte').y}), and seized Strasbourg in peacetime (${M.STRASBOURG.y}). The <b>War of the Spanish Succession</b> was fought because the childless Charles II of Spain left his whole empire to Louis’s grandson Philip: a union of France and Spain would have overturned the balance. At <b>Utrecht</b> (${M.UTRECHT.y}) and Rastatt (${M.UTRECHT.rastatt}) Philip V kept Spain and its colonies, on condition that the French and Spanish crowns never unite; Austria took the Spanish Netherlands, Milan and Naples; Britain gained Gibraltar, Minorca, Newfoundland, Nova Scotia and the <i>asiento</i>. France was exhausted, and Britain emerged as a great power.</p>
      <p><b>The Ottomans.</b> In ${M.VIENNA.y} an Ottoman army besieged Vienna; on ${M.VIENNA.day} a relief army under the Polish king Jan Sobieski broke the siege. The Austrian Habsburgs went on to take Hungary and Transylvania at the Treaty of Karlowitz (${M.VIENNA.karlowitz}). The Ottomans ceased their westward expansion, and Austria turned east and south.</p>
      <p><b>The 1700s.</b> The balance shifted east. When Maria Theresa inherited the Habsburg lands, Frederick II of Prussia seized Silesia, starting the War of the Austrian Succession (${A.theresa[0]}–${A.aix}). In the <b>Diplomatic Revolution</b> of ${A.diplomatic} the old enemies Austria and France allied, and Britain backed Prussia; the <b>Seven Years’ War</b> (${A.sevenYears[0]}–${A.sevenYears[1]}) that followed was fought in Europe, North America and India, and Britain won Canada and dominance in India. Poland, whose kings could not master the nobility, was carved up by Prussia, Russia and Austria in ${M.PARTITIONS.join(', ')} and disappeared from the map (3.8).</p>
      <p><b>The military revolution.</b> Advances in military technology changed warfare: more infantry with firearms, then flintlock muskets with bayonets, mobile field cannon, and elaborate star-shaped fortresses designed to resist artillery, like those of Louis XIV’s engineer Vauban. Sweden under Gustavus Adolphus (r. ${M.MILITARY.gustavus[0]}–${M.MILITARY.gustavus[1]}) showed what drilled infantry and light guns could do at Breitenfeld (${M.MILITARY.breitenfeld}). Standing armies grew to hundreds of thousands, financed by <b>heavier taxation</b> and run by a <b>larger bureaucracy</b>. The new warfare tipped the balance toward states that could marshal the resources to pay for it, which in turn drove kings to centralize.</p>
      <p>The figure: ${red('red')} France grows by Louis XIV’s treaties; the ${blue('blue')} coalitions rise against it war by war; gray Bourbon Spain from 1700; pins mark Strasbourg and Vienna.</p>`,
    cam: { target: geoAt('louis', 6.5, 47.5), az: 0, el: 60, dist: 54 }, lit: 'gains', look: {}, scene: 'louis',
    fig: 'Louis XIV and the coalitions',
  },
  {
    kicker: '3.7', title: 'Absolutist Approaches to Power', sub: 'Versailles, Moscow and Berlin',
    body: `
      <p class="lede">An absolute monarch claimed to rule by divine right, answerable to God alone, and governed without the consent of any assembly. In practice absolutism limited the nobility’s share in government while preserving the aristocracy’s social position and legal privileges: nobles kept their lands, titles, tax exemptions and serfs, and served the king as courtiers, officers and officials.</p>
      <p><b>Louis XIV’s France.</b> Louis XIV began his personal rule in ${L.personal} and reigned until ${L.died}. The bishop Jacques-Bénigne Bossuet supplied the theory: kings are God’s ministers, and royal authority is sacred, paternal and absolute. (“I am the state” is a later attribution, not a recorded saying.) With his finance minister <b>Jean-Baptiste Colbert</b> (${L.colbert[0]}–${L.colbert[1]}) Louis extended the central state’s control:</p>
      <table class="data">
        <tr><th>control</th><th>how</th></tr>
        <tr><td>administrative</td><td><b>intendants</b>, royal officials sent to the provinces, collected taxes and enforced the king’s orders; ministers were often drawn from merchant or recently ennobled families, not the great nobles; the Estates-General never met</td></tr>
        <tr><td>financial</td><td>Colbert’s mercantilism (3.4): tariffs, royal manufactures, better tax collection, though the nobles and clergy stayed largely exempt</td></tr>
        <tr><td>military</td><td>a standing army paid and commanded by the crown, among the largest in Europe</td></tr>
        <tr><td>religious</td><td>the <b>revocation of the Edict of Nantes</b> (${L.nantes}) outlawed Protestant worship; perhaps ${n(M.HUGUENOTS)} Huguenots fled abroad</td></tr>
        <tr><td>the nobles</td><td>at <b>Versailles</b>, the seat of court and government from ${M.VERSAILLES.court}, nobles competed for the king’s favor, pensions and offices in an elaborate etiquette instead of ruling their provinces</td></tr>
      </table>
      <p>Versailles itself, with its Hall of Mirrors (${M.VERSAILLES.hall[0]}–${M.VERSAILLES.hall[1]}) and gardens, was propaganda in stone, copied by princes across Europe. Absolutism had limits: Louis governed through bargains with local elites, the parlements and venal officeholders, and the nobility’s tax privileges left the crown in debt.</p>
      <p><b>Peter the Great’s Russia.</b> Peter I (tsar from ${P.tsar}, sole ruler from ${P.sole}, died ${P.died}) toured western Europe in his Grand Embassy (${P.embassy[0]}–${P.embassy[1]}), working in Dutch and English shipyards, and set out to <b>westernize</b> the Russian state and society. He built a navy and a conscript army and beat Sweden in the Great Northern War (Poltava, ${P.poltava}; Treaty of Nystad, ${P.nystad}), winning the Baltic coast. He founded <b>St Petersburg</b> (${P.stPete}) as his “window on Europe” and made it the capital. He replaced the boyars’ council with a Senate (${P.senate}), abolished the patriarch and put the Orthodox Church under a state <b>Holy Synod</b> (${P.synod}), and created the <b>Table of Ranks</b> (${P.ranks}), ${P.ranksN} grades in which nobles rose by service to the state. He ordered nobles to shave their beards (from ${P.beards}) and wear Western dress, founded schools of navigation and engineering and the <b>Academy of Sciences</b> (${P.academy}). Serfdom deepened to pay for it all. <b>Catherine the Great</b> (${C.from}–${C.to}) continued the process: she corresponded with Enlightenment writers and expanded Russia to the Black Sea and into Poland, but after Pugachev’s peasant revolt (${C.pugachev[0]}–${C.pugachev[1]}) her Charter of the Nobility (${C.charter}) confirmed the nobles’ privileges and power over their serfs.</p>
      <p><b>Prussia and Austria.</b> In Brandenburg-Prussia the Great Elector, Frederick William (${H.elector[0]}–${H.elector[1]}), won taxes for a standing army from his estates (${H.recess}) and in return confirmed the <b>Junkers’</b> power over their serfs; the Junkers became the officer corps. His son was crowned king in Prussia (${H.kingdom}); Frederick William I, the “soldier king” (${H.soldier[0]}–${H.soldier[1]}), left an army of about ${n(H.army1740)}, very large for so small a state; and Frederick II (${H.fred2[0]}–${H.fred2[1]}), who called the ruler “the first servant of the state,” used it to take Silesia. The Habsburgs ruled a patchwork of kingdoms, Austria, Bohemia, Hungary, through their separate estates; the Pragmatic Sanction (${A.pragmatic}) secured the succession of a daughter, Maria Theresa (${A.theresa[0]}–${A.theresa[1]}), who centralized taxes and the army.</p>
      <p>The figure is Versailles at work: the ${red('red')} king at the center, nobles leaving their estates to live at court, ${blue('blue')} intendants riding out to the provinces and ${red('red')} taxes coming back, and the ${red('red')} standing army drilling behind the palace.</p>`,
    cam: { target: [ST.court + 0.3, 0.5, 0.6], az: 0, el: 36, dist: 26 }, lit: 'king', look: {}, scene: 'court',
    fig: 'Versailles: the court and the state',
  },
  {
    kicker: '3.8', title: 'Comparison in the Age of Absolutism and Constitutionalism', sub: 'who held sovereignty, and what came of it',
    body: `
      <p class="lede">Comparing means naming similarities and differences and explaining them. Every European state of 1648–1815 faced the same pressures: the cost of the military revolution, the rivalry of the state system, nobles and regions that guarded their rights. They answered in different ways, and the answers decided which states grew and which vanished.</p>
      <table class="data">
        <tr><th></th><th>who held sovereignty</th><th>the nobles</th><th>outcome</th></tr>
        <tr><td>France</td><td>an absolute king, through intendants and ministers</td><td>privileged courtiers and officers, excluded from rule</td><td>the strongest state of 1700, but deep in debt; revolution in 1789</td></tr>
        <tr><td>Prussia</td><td>an absolute king, through army and bureaucracy</td><td>Junker officers, masters of their serfs</td><td>from scattered lands to a great power</td></tr>
        <tr><td>Russia</td><td>an autocratic tsar, the church under the state</td><td>bound to serve, ranked by the Table of Ranks; later freed of service</td><td>a great power on the Baltic and the Black Sea</td></tr>
        <tr><td>England</td><td>the crown in Parliament</td><td>the gentry and aristocracy ruled through Parliament</td><td>stable credit, a navy and an empire; the strongest economy by 1800</td></tr>
        <tr><td>Dutch Republic</td><td>the States General and the regents</td><td>a merchant oligarchy; a weak nobility</td><td>a Golden Age of trade, then decline</td></tr>
        <tr><td>Poland-Lithuania</td><td>an elected king, bound by the Sejm and the liberum veto</td><td>the nobles ruled the state</td><td>partitioned away by ${M.PARTITIONS[2]}</td></tr>
      </table>
      <p><b>Similarities.</b> Absolute and constitutional states alike raised bigger armies and taxes, built bureaucracies, pursued mercantilist trade, and kept the aristocracy’s social privileges. In both, the propertied few held power: England’s Parliament represented landowners, not the people.</p>
      <p><b>Differences.</b> In France, Prussia and Russia, the monarch alone made law and taxed, and the nobles were bought off with privilege and service. In England and the Dutch Republic, an assembly of the propertied controlled taxation, so rulers had to bargain, and lenders trusted states whose debts were voted by their own creditors: the British government borrowed more cheaply than the French crown. Poland shows the cost of failing to centralize: unable to tax or field an army without the nobles’ unanimous consent, it was partitioned by its absolutist neighbors in ${M.PARTITIONS[0]}, ${M.PARTITIONS[1]} and ${M.PARTITIONS[2]}.</p>
      <p><b>Supporting an argument with evidence.</b> A claim such as “the military revolution pushed states toward centralization” needs specific evidence: the Great Elector’s taxes for a standing army (${H.recess}); Peter the Great’s conscript army, navy and Table of Ranks; Louis XIV’s intendants and Colbert’s finances. A counter-claim, that absolutism was never complete, can point to Louis XIV’s bargains with provincial elites, the Fronde, or the Habsburgs’ need to govern Hungary through its own diet. Each piece of evidence must be explained, not just named: say how it supports the claim.</p>
      <p>The figure is the east from ${M.EAST.y0} to ${M.EAST.y1}: ${red('red')} Prussia, ${blue('blue')} Russia and gray Austria grow, by war, by treaty and finally by the partitions, until Poland-Lithuania, raised in paper, is gone.</p>`,
    cam: { target: geoAt('east', 24, 52.5), az: 0, el: 60, dist: 46 }, lit: 'poland', look: {}, scene: 'east',
    fig: 'The east, 1640–1795',
  },
];

const regFacts = kind => s => { const y = M.govYear(s.c), on = M.REGIMES.filter(r => r.kind === kind && r.y <= y && !(r.to && y >= r.to)); return [['year', `${Math.round(y)}`], ['shown', on.map(r => r.name).join(', ') || '—']]; };
const pinFacts = kind => () => M.CHALLENGES.filter(c => c.kind === kind).map(c => [`${c.y}, ${c.name}`, c.text]);
const fieldPlate = i => ({ text: `Field ${i + 1}. In the four-course rotation it grows wheat, turnips, barley and clover in turn, so no year is wasted fallow.`, facts: s => { const r = M.cropOf(i, s.c); return [['this year', r.name], ['why', r.role]]; } });
const legPlate = l => ({ text: `${l.name.replace(/^the /, 'The ')}: ${l.cargo}.`, facts: () => [['cargo', l.cargo]] });
const routePlate = r => ({ text: `${r.name}, from ${r.y}: ${r.short}.`, facts: () => [['from', `${r.y}`]] });
const eastPlate = k => ({ text: `${M.POWERS3[k].name}. ${{ prussia: 'Brandenburg, Ducal Prussia and Cleves in 1640; Pomerania, Stettin, Silesia and the partitions made it a great power.', russia: 'Muscovy in 1640; Peter I took the Baltic coast (1721), Catherine II the Black Sea and most of Poland-Lithuania.', austria: 'The Habsburg lands: Hungary and Transylvania from the Ottomans (1699), Silesia lost to Prussia (1742), Galicia and Little Poland from the partitions.', poland: 'The Commonwealth of Poland-Lithuania: an elected king, the Sejm of nobles, the liberum veto. Partitioned in 1772, 1793 and 1795.' }[k]}`, facts: s => { const y = M.eastYear(s.c); return [['year', `${Math.round(y)}`], ['latest', M.eastAt(y)?.text || '—']]; } });

export const PLATES = {
  absolute: { text: 'Absolute monarchies, each red from the year its ruler became absolute: Spain, the Austrian Habsburgs, Brandenburg-Prussia, Denmark-Norway, France, Sweden (until 1719) and Russia.', facts: regFacts('abs') },
  constitutional: { text: `States where an assembly held the purse: the Dutch Republic (from ${reg('dutch').y}) and England under the Bill of Rights (from ${reg('england').y}).`, facts: regFacts('con') },
  noblerep: { text: 'Poland-Lithuania: the nobles elected the king and any one deputy could dissolve the Sejm with the liberum veto.', facts: () => [['first liberum veto', `${reg('poland').y}`], ['partitioned', M.PARTITIONS.join(', ')]] },
  elites: { text: 'Nobles and estates against a monarch: the Huguenot towns, the Fronde, the Catalans, the Polish Sejm, the Hungarian nobles.', facts: pinFacts('elite') },
  regions: { text: 'Regional and minority identities against the dominant group: the Czechs, the Scots, the Irish, the Portuguese, the Bretons.', facts: pinFacts('region') },
  westphalia: { text: `The Peace of Westphalia (${M.WESTPHALIA.y}), signed at Münster and Osnabrück: the princes sovereign, Calvinism recognized, the Dutch and Swiss independent.`, facts: () => [['ended', `the Thirty Years’ War, ${M.WESTPHALIA.war.join('–')}`]] },
  balance: { text: 'A balance between the crown and Parliament. The tilt is a schematic of who had the upper hand, not a measurement.', facts: s => { const y = M.crownYear(s.c), e = M.engAt(y); return [['year', `${Math.round(y)}`], ['upper hand', M.tiltAt(y) > 0.15 ? 'Parliament' : M.tiltAt(y) < -0.15 ? 'the crown' : 'in the balance'], ['latest', `${e.y}: ${e.short}`]]; } },
  crownpan: { text: 'The crown: the Stuart kings and their claim to rule by divine right. It is empty from the execution of Charles I to the Restoration.', facts: () => [['James I', `${eng('James I')}`], ['Charles I executed', `${eng('Charles executed')}`], ['Restoration', `${eng('Restoration')}`], ['James II flees', `${eng('Glorious Revolution')}`]] },
  cromwell: { text: `Oliver Cromwell, Lord Protector ${M.CROWN.cromwell[0]}–${M.CROWN.cromwell[1]}: the New Model Army’s general, ruling without king or, often, Parliament.`, facts: () => [['Protector', `${M.CROWN.cromwell.join('–')}`]] },
  parliament: { text: 'Parliament: the Lords and the Commons, the landed gentry and aristocracy. Its power over taxation was the lever it used against the kings.', facts: () => [['Petition of Right', `${eng('Petition of Right')}`], ['Bill of Rights', `${eng('Bill of Rights')}`], ['Act of Settlement', `${eng('Act of Settlement')}`]] },
  englandline: { text: 'England, 1603–1721: a pin per event, red if it moved power toward Parliament, blue toward the crown; the Personal Rule and the civil wars as bars.', facts: s => { const e = M.engAt(M.crownYear(s.c)); return [['latest', `${e.y}: ${e.text}`]]; } },
  ...Object.fromEntries([0, 1, 2, 3].map(i => [`field${i}`, fieldPlate(i)])),
  hedges: { text: 'Enclosure: open fields and commons fenced into compact private farms, where an owner could adopt the new rotation and breeding. Many cottagers lost their grazing rights.', facts: () => [] },
  livestock: { text: 'Sheep on the turnips: fodder crops kept more animals alive through the winter, and their manure enriched the fields.', facts: () => [['breeding', `Robert Bakewell, from about ${M.AGRI.bakewell}`]] },
  market: { text: 'The market town, where the merchant sells the cloth and where the guilds still controlled the crafts.', facts: () => [] },
  cottages: { text: 'Rural cottages: families spin and weave the merchant’s wool at home, paid by the piece, outside the guilds’ rules.', facts: s => [['the merchant', M.putU(s.c) * 4 > 3.65 ? 'at market' : 'on his round']] },
  merchant: { text: 'The putting-out merchant owns the raw material and the product; the cottagers own only their labor and their looms.', facts: s => [['round', `${Math.min(Math.floor(M.putU(s.c) * 4), 3) + 1} of 4 legs`], ['rounds a run', `${M.RUN / M.PUT.per}`]] },
  plantations: { text: 'The plantation colonies: the Caribbean sugar islands, Brazil, the Guianas and the Chesapeake and Carolina tobacco and rice colonies, worked by enslaved Africans.', facts: () => [] },
  powers: { text: 'The mercantilist powers: Britain, France, Spain, Portugal and the Netherlands, each trying to keep its colonies’ trade to itself.', facts: () => [['Navigation Act', `${M.MERC.navigation}`], ['Colbert', `${M.LOUIS.colbert.join('–')}`]] },
  ...Object.fromEntries(M.LEGS.map(l => [`leg_${l.key}`, legPlate(l)])),
  leg_south: { text: 'Luanda to Bahia: a direct trade between Portuguese Angola and Brazil, the largest destination of all.', facts: () => [['Portugal and Brazil carried', `about ${mil(M.SLAVE_FLAG[0][1])} people`]] },
  slaveships: { text: 'Slave ships on the triangle: manufactures out, captives across, plantation goods home. The cargo on deck shows the leg.', facts: s => { const l = M.legAt(M.frac(s.c / M.RUN)); return [['leg', l.name], ['cargo', l.cargo]]; } },
  republic: { text: `The Dutch Republic: seven provinces, a States General, a merchant oligarchy, independent from ${D.munster}.`, facts: () => [['Union of Utrecht', `${D.utrecht}`], ['VOC', `${D.voc}`], ['Bank of Amsterdam', `${D.wisselbank}`]] },
  ...Object.fromEntries(M.NL_ROUTES.map(r => [`rt_${r.key}`, routePlate(r)])),
  posts: { text: 'The VOC’s forts and trading posts, many taken from the Portuguese.', facts: () => M.POSTS.map(p => [`${p.name}`, `${p.y}`]) },
  france: { text: `France under Louis XIV (king ${L.king}, personal rule ${L.personal}–${L.died}). Lorraine, Savoy, Nice and Corsica, French later, are left out.`, facts: s => { const w = M.warAt(M.balYear(s.c)); return [['year', `${Math.round(M.balYear(s.c))}`], ['at war', w ? w.name : 'no']]; } },
  gains: { text: 'France’s gains, raised as each treaty gives them: Roussillon and Artois (1659), Lille (1668), Franche-Comté and the Hainaut towns (1678).', facts: () => M.GAINS.map(g => [g.name, `${g.y}, ${g.treaty}`]) },
  coalition: { text: 'The coalitions against France, raised while each war lasts: a balance of power against one dominant state.', facts: s => { const w = M.warAt(M.balYear(s.c)); return [['war', w ? w.name : 'at peace'], ['peace', w ? w.treaty : '—']]; } },
  bourbonspain: { text: 'Spain under Philip V, Louis XIV’s grandson, from 1700: France’s ally in the War of the Spanish Succession. Utrecht kept the crowns apart.', facts: () => [['Utrecht', `${M.UTRECHT.y}`]] },
  strasbourg: { text: `Strasbourg, annexed in peacetime in ${M.STRASBOURG.y} and kept at Ryswick (1697).`, facts: () => [['annexed', `${M.STRASBOURG.y}`]] },
  vienna: { text: `Vienna, ${M.VIENNA.day} ${M.VIENNA.y}: Jan Sobieski’s relief army broke the Ottoman siege; Hungary followed at Karlowitz (${M.VIENNA.karlowitz}).`, facts: () => [['siege lifted', `${M.VIENNA.day} ${M.VIENNA.y}`], ['Karlowitz', `${M.VIENNA.karlowitz}`]] },
  palace: { text: `Versailles: Louis XIV’s palace outside Paris, the seat of court and government from ${M.VERSAILLES.court}. Its Hall of Mirrors holds ${M.VERSAILLES.mirrors} mirrors.`, facts: () => [['court moved', `${M.VERSAILLES.court}`], ['Hall of Mirrors', `${M.VERSAILLES.hall.join('–')}`]] },
  king: { text: 'Louis XIV, at the center of the court: every ritual of his day, from rising to retiring, was a public ceremony for the nobles.', facts: () => [['born', `${L.born}`], ['king', `${L.king}`], ['personal rule', `${L.personal}`], ['died', `${L.died}`]] },
  chateaux: { text: 'The nobles’ estates: they kept their lands, titles and tax exemptions, but not the power to rule their provinces.', facts: () => [] },
  courtiers: { text: 'Nobles at court: living at Versailles, competing for the king’s favor, offices and pensions, under his eye.', facts: () => [['at court', `${M.COURT.nobles} shown`]] },
  provinces: { text: 'The provinces (généralités), governed for the crown by intendants.', facts: () => [] },
  intendants: { text: 'Intendants: royal officials, often of middle-class or recent noble families, sent out to collect taxes, oversee justice and report to the king. They could be recalled at will.', facts: () => [] },
  taxes: { text: 'Taxes flow to the crown: the taille (a land tax paid by commoners), indirect taxes, and Colbert’s customs duties.', facts: () => [['Colbert', `${L.colbert.join('–')}`]] },
  army: { text: 'The standing army: paid, drilled and commanded by the crown, in wartime and peace.', facts: () => [] },
  ...Object.fromEntries(Object.keys(M.POWERS3).map(k => [k, eastPlate(k)])),
  eastpins: { text: 'St Petersburg, founded 1703; Poltava, where Peter beat Charles XII (1709); Königsberg, where Frederick I was crowned king in Prussia (1701).', facts: () => M.EAST_PINS.map(p => [p.name, `${p.y}`]) },
};
