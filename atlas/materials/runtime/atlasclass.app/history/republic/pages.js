// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, mapP } from './world.js';

const n = x => x.toLocaleString('en-US');
const mil = x => (x / 1e6).toFixed(1);
const row = cells => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
const [jackson24, adams24, crawford24, clay24] = M.E1824;
const census = y => M.CENSUS.find(r => r[0] === y);
const turnout = y => M.TURNOUT.find(r => r[0] === y)[1];
const rail = y => n(M.RAIL.find(r => r[0] === y)[1]);
const imm = k => n(M.IMMIG[k][1]);
const alc = y => M.ALCOHOL.find(r => r[0] === y)[1];
const cot = y => n(M.COTTON.find(r => r[0] === y)[1] * 1000);
const tr = (y, c) => M.TRAVEL.find(r => r[0] === y)[1][c];

export const PAGES = [
  {
    kicker: 'Period 4', title: 'The early republic', sub: '1800–1848',
    body: `
      <p class="lede">Between Jefferson’s election in 1800 and the end of the war with Mexico in 1848, the United States grew from ${M.statesIn(1800)} states to ${M.statesIn(1848)}, from ${mil(M.POP[1800])} million people to ${mil(M.POP[1850])} million (by the 1850 census), and from a republic run by gentlemen into a mass democracy for white men.</p>
      <p>The figure runs the clock from 1800 to 1848. <b>Red</b> is the United States: states raised, territories lower. <b>Blue</b> is Spain and, after 1821, Mexico. Gray is land held by neither nation alone: the Oregon Country, occupied jointly with Britain from 1818, and the Republic of Texas, 1836–45.</p>
      <p>Three big changes run through the period, and the College Board organizes it around them:</p>
      <table class="data">
        <tr><th>key concept</th><th>what changed</th></tr>
        ${row(['4.1 democracy and culture', 'voting by all adult white men replaced property qualifications; mass parties; a national culture; religious revival and reform movements'])}
        ${row(['4.2 the market revolution', 'roads, canals, steamboats, railroads and factories tied farms to distant markets and remade work, family and region'])}
        ${row(['4.3 expansion and slavery', 'the nation spread across the continent, and every new territory reopened the question of slavery'])}
      </table>
      <p>The period grew out of the one before. The Constitution of 1787 had left open how strong the federal government should be, and the parties of the 1790s, Hamilton’s Federalists and Jefferson’s Republicans, split over a national bank, tariffs, and Britain against France. The Northwest Ordinance had opened the Ohio country, and Native nations there and in the South kept resisting settlement. The Haitian Revolution (1791–1804) frightened slaveholders and, by costing France an army, helped persuade Napoleon to sell Louisiana.</p>
      <table class="data">
        <tr><th>year</th><th>land added</th><th>from</th></tr>
        ${M.ACQ.slice(1).map(a => row([a.year, a.name, a.from])).join('')}
      </table>
      <p>Expansion was not empty land filling up. It took the homelands of Native nations, by treaty, war and removal, and it carried slavery west with cotton. By 1848 the questions the period settled, who could vote, how the economy would grow, how far the nation would reach, had made the one it could not settle, slavery in the territories, impossible to avoid.</p>`,
    cam: { target: mapP('na', -93, 37), az: 0, el: 62, dist: 68 }, lit: 'us', look: {}, scene: 'cover',
    fig: 'The United States, 1800–1848',
  },
  {
    kicker: '4.2', title: 'The rise of political parties and the era of Jefferson', sub: '1800–1815',
    body: `
      <p class="lede">The election of 1800 handed power from one party to the other without violence: the Federalists left office and Jefferson’s Democratic-Republicans took it. Jefferson called it a revolution.</p>
      <p>Jefferson and his running mate Aaron Burr tied with 73 electoral votes each, and the House chose Jefferson on its 36th ballot in February 1801. The <b>Twelfth Amendment</b> (1804) then gave electors separate votes for president and vice president.</p>
      <table class="data">
        <tr><th></th><th>Federalists</th><th>Democratic-Republicans</th></tr>
        ${row(['leaders', 'Hamilton, John Adams, John Marshall', 'Jefferson, Madison, Monroe'])}
        ${row(['Constitution', 'loose construction: implied powers', 'strict construction: states’ rights'])}
        ${row(['economy', 'a national bank, tariffs, commerce and manufacturing', 'an agrarian republic of independent farmers'])}
        ${row(['abroad', 'closer to Britain', 'closer to France'])}
        ${row(['strength', 'New England, merchants', 'the South and West, farmers'])}
      </table>
      <p>In office Jefferson cut the army, the navy and the national debt and ended the whiskey excise, but he kept the national bank. The Federalists kept the courts. Chief Justice <b>John Marshall</b> (1801–35) made the Supreme Court the final judge of what the Constitution means and put federal law above state law:</p>
      <table class="data">
        <tr><th>case</th><th>held</th></tr>
        ${row(['<i>Marbury v. Madison</i> (1803)', 'the Court may strike down an act of Congress: judicial review'])}
        ${row(['<i>Fletcher v. Peck</i> (1810)', 'a state cannot cancel a contract: first state law struck down'])}
        ${row(['<i>McCulloch v. Maryland</i> (1819)', 'Congress may charter a bank (implied powers); a state may not tax it'])}
        ${row(['<i>Dartmouth College v. Woodward</i> (1819)', 'a corporate charter is a contract states must honor'])}
        ${row(['<i>Gibbons v. Ogden</i> (1824)', 'Congress, not New York, regulates interstate commerce'])}
      </table>
      <p>The <b>Louisiana Purchase</b> (1803) bought about ${n(M.LP.area)} square miles from France for about ${M.ACQ[1].price}, less than three cents an acre. Jefferson wanted New Orleans, the outlet for western farmers’ crops; Napoleon, his army beaten in Haiti and war with Britain coming, sold everything. Jefferson doubted the Constitution allowed it but took it. <b>Lewis and Clark</b>’s Corps of Discovery (1804–06), guided in part by the Shoshone woman <b>Sacagawea</b>, mapped the Missouri and the Columbia and met dozens of Native nations: exploration in the service of control. Zebulon Pike explored the Southwest (1806–07).</p>
      <p>The parties also argued over war in Europe. Jefferson fought the Barbary states (1801–05) to protect American trade. When Britain and France seized American ships and Britain impressed sailors (the <i>Chesapeake</i>–<i>Leopard</i> affair, 1807), his <b>Embargo Act</b> (December 1807) stopped all exports. It hurt New England far more than Britain, revived the Federalists, and was replaced in 1809 by the Non-Intercourse Act and in 1810 by Macon’s Bill No. 2.</p>`,
    cam: { target: mapP('na', -103, 42), az: 0, el: 56, dist: 56 }, lit: 'purchase', look: { lc: 1 }, scene: 'lc',
    fig: 'The Purchase and the Corps of Discovery',
  },
  {
    kicker: '4.3', title: 'Politics and regional interests', sub: 'the American System and the Missouri Compromise',
    body: `
      <p class="lede">After the War of 1812 the Republicans adopted much of the Federalists’ program. But a national economic plan helped some regions more than others, and slavery in the West divided them most of all.</p>
      <p>Henry Clay’s <b>American System</b> had three parts: a protective <b>tariff</b> (the Tariff of 1816) to shelter northern manufacturing; a <b>Second Bank of the United States</b> (chartered in ${M.BANK2.chartered} for ${M.BANK2.years} years) for a sound currency; and federally funded <b>internal improvements</b>, roads and canals, to carry western food east and eastern goods west. Madison vetoed the Bonus Bill for internal improvements in 1817 on constitutional grounds, though federal money had already built the National Road.</p>
      <table class="data">
        <tr><th>region</th><th>economy</th><th>wanted</th></tr>
        ${row(['Northeast', 'commerce, then manufacturing', 'high tariffs; a national bank'])}
        ${row(['South', 'cotton and other staples for export', 'low tariffs (they raised the price of goods and invited retaliation against cotton); slavery protected'])}
        ${row(['West (Ohio valley and beyond)', 'grain and livestock for market', 'internal improvements; cheap public land; easy credit'])}
      </table>
      <p>Regional interest could outweigh national loyalty. New England Federalists, angry at the war, met at the <b>Hartford Convention</b> (1814–15) and proposed constitutional amendments to protect their section, such as a two-thirds vote of Congress to declare war or admit states. The war ended as they reported, and the party never recovered. With one party left, Monroe’s presidency (1817–25) was called the <b>Era of Good Feelings</b>: in 1820 he won ${M.E1820.monroe} of ${M.E1820.total} electoral votes. The Panic of 1819, when the Second Bank called in loans after a land boom, showed how far the feelings went.</p>
      <p>In 1819 Missouri asked to enter as a slave state. Representative James Tallmadge of New York proposed to bar further importation of enslaved people into Missouri and free those born there at age 25. It passed the House, where the more populous North had more seats, and failed in the Senate, where each state had two votes; by the end of 1819 there were ${M.FREE_1819.length} free states and ${M.SLAVE_1819.length} slave. The <b>Missouri Compromise</b> (1820) admitted <b>Maine</b> as a free state and <b>Missouri</b> as a slave state and barred slavery from the rest of the Louisiana Purchase north of <b>36°30′</b>.</p>
      <p>The compromise held the balance, but it only postponed the fight. Jefferson wrote that the question, “like a fire bell in the night, awakened and filled me with terror,” and that with slavery “we have the wolf by the ear, and we can neither hold him, nor safely let him go.”</p>`,
    cam: { target: mapP('na', -88, 38.5), az: 0, el: 56, dist: 56 }, lit: 'line', look: { mo: 1 }, scene: 'mo',
    fig: 'The Missouri Compromise, 1820–21',
  },
  {
    kicker: '4.4', title: 'America on the world stage', sub: 'the War of 1812 and the Monroe Doctrine',
    body: `
      <p class="lede">The young republic tried to trade with a world at war, to claim the continent, and to keep Europe out of the hemisphere. It fought Britain to a draw, took Florida from Spain, and told Europe to stay out.</p>
      <p><b>Causes of the War of 1812.</b> Britain seized American ships trading with France and impressed thousands of American sailors. In the Northwest, the Shawnee brothers <b>Tecumseh</b> and <b>Tenskwatawa</b> (the Prophet) built a confederacy to stop the sale of Native land; Americans blamed British arms for it, and William Henry Harrison attacked their town at <b>Tippecanoe</b> (1811). Western and southern <b>War Hawks</b> in Congress, led by Henry Clay and John C. Calhoun, also eyed Canada. Congress declared war on ${M.WAR.declared}; New England Federalists voted against it.</p>
      <p><b>The war.</b> Invasions of Canada failed. Oliver Hazard Perry won <b>Lake Erie</b> (1813), and Harrison won at the <b>Thames</b>, where Tecumseh was killed. In the South, Andrew Jackson defeated the Red Stick Creeks at <b>Horseshoe Bend</b> (1814) and took some 23 million acres from the Creek Nation in the Treaty of Fort Jackson. In August 1814 the British burned Washington, but they were stopped at Baltimore (<b>Fort McHenry</b>, where Francis Scott Key wrote “The Star-Spangled Banner”) and at <b>Plattsburgh</b>. The <b>Treaty of Ghent</b> (${M.WAR.ghent}) restored the prewar borders. News traveled slowly: Jackson won the <b>Battle of New Orleans</b> two weeks later.</p>
      <p><b>Results:</b> a surge of nationalism; a hero, Jackson; the end of the Federalists; manufacturing started while trade was cut off; and the end of British support for Native resistance east of the Mississippi.</p>
      <table class="data">
        <tr><th>year</th><th>diplomacy</th></tr>
        ${row(['1817', 'Rush–Bagot Agreement: no warships on the Great Lakes'])}
        ${row(['1818', 'Convention of 1818: the border at 49° to the Rockies; Oregon held jointly with Britain'])}
        ${row(['1819', 'Adams–Onís Treaty: Spain cedes Florida (Jackson had invaded it in the First Seminole War, 1817–18) and a border is drawn to the Pacific'])}
        ${row(['1823', 'Monroe Doctrine'])}
      </table>
      <p>As Spain’s colonies won independence (Mexico in 1821), Secretary of State <b>John Quincy Adams</b> drafted the <b>Monroe Doctrine</b> (December 1823): the Americas were closed to new European colonization, and the United States would stay out of Europe’s affairs. Only the British navy could have enforced it then, but it became the basis of U.S. claims to influence in the hemisphere. The same aims drove military action against Native nations, from the Seminole Wars in Florida (1817–18, 1835–42) to removal, and the push for trade, from the Mediterranean to China.</p>`,
    cam: { target: mapP('na', -80.5, 37.5), az: 0, el: 52, dist: 48 }, lit: 'battles', look: { war: 1 }, scene: 'war',
    fig: 'The War of 1812',
  },
  {
    kicker: '4.5', title: 'Market revolution: industrialization', sub: 'roads, canals, railroads and factories',
    body: `
      <p class="lede">In 1800 most Americans grew most of what they ate and wore. By 1850, roads, canals, steamboats and railroads carried their crops to distant markets and brought back factory goods: a <b>market revolution</b>.</p>
      <p><b>Entrepreneurs</b> organized production. Samuel Slater built the first successful water-powered spinning mill in Rhode Island (1790) from British designs he had memorized. Francis Cabot Lowell and the Boston Associates put spinning and weaving under one roof at Waltham (${M.MILL.waltham}) and then built the mill town of Lowell (${M.MILL.lowell}).</p>
      <table class="data">
        <tr><th>innovation</th><th>who, when</th></tr>
        ${row(['textile machinery', 'Slater (1790); the power loom at Waltham (1814)'])}
        ${row(['steam engines', 'Fulton’s steamboat <i>Clermont</i> (1807); steamboats on the Mississippi from 1811'])}
        ${row(['interchangeable parts', 'promoted by Eli Whitney for muskets; achieved in the federal armories at Springfield and Harpers Ferry'])}
        ${row(['agricultural inventions', 'McCormick’s mechanical reaper (1831); Deere’s steel plow (1837)'])}
        ${row(['the telegraph', 'Morse’s line, Washington to Baltimore (1844)'])}
      </table>
      <p><b>Transportation.</b> The federally funded <b>National Road</b> reached Wheeling from Cumberland, Maryland, in 1818. New York State built the <b>Erie Canal</b> (opened ${M.ERIE.opened}): ${M.ERIE.miles} miles from Albany to Buffalo, ${M.ERIE.locks} locks, about ${M.ERIE.cost}. It cut the cost of shipping a ton of freight between Buffalo and New York from about $${M.ERIE.before} to about $${M.ERIE.after} and made New York City the nation’s port. Other states rushed to copy it. Railroads followed: the Baltimore and Ohio was chartered in 1827, and track grew from ${rail(1830)} miles in 1830 to ${rail(1840)} in 1840 and ${rail(1850)} in 1850.</p>
      <table class="data">
        <tr><th>days from New York to</th><th>1800</th><th>1830</th><th>1857</th></tr>
        ${['Charleston', 'New Orleans', 'Chicago'].map(c => row([c, tr(1800, c), tr(1830, c), tr(1857, c)])).join('')}
      </table>
      <p><b>Law and government</b> helped. States chartered corporations and built or funded canals and railroads; <i>Gibbons v. Ogden</i> (1824) struck down New York’s steamboat monopoly; and Chief Justice Taney’s <i>Charles River Bridge v. Warren Bridge</i> (1837) held that a charter grants no implied monopoly, favoring new competitors.</p>
      <p>The new routes ran mostly east–west, so they linked the North and the Midwest more closely than either to the South, whose rivers carried cotton to the coast. Yet southern cotton fed northern mills, and northern banks, insurers and ships financed and carried the crop: the market revolution tied the sections together commercially even as it set them apart.</p>`,
    cam: { target: [ST.east + 4.6, 0, 0.8], az: 0, el: 46, dist: 70 }, lit: 'canals', look: {}, scene: 'east',
    fig: 'The transportation revolution',
  },
  {
    kicker: '4.6', title: 'Market revolution: society and culture', sub: 'wage work, the middle class and the home',
    body: `
      <p class="lede">The market revolution changed who worked, where and for whom. More Americans earned wages producing goods for distant markets instead of living mainly off their own farms.</p>
      <p>The first factory workers in large numbers were young unmarried women from New England farms: the <b>Lowell mill women</b>. The companies housed them in boardinghouses with curfews and required church attendance, and paid cash wages that many sent home or saved. The work week ran about ${M.MILL.hours} hours. When the companies cut wages and raised board, the women walked out in ${M.MILL.strikes[0]} and ${M.MILL.strikes[1]}; in ${M.MILL.lflra} Sarah Bagley and others founded the <b>Lowell Female Labor Reform Association</b> to petition for a ten-hour day. By the 1840s Irish immigrants were replacing them at lower pay.</p>
      <p>The growth of manufacturing raised living standards for some and widened the gaps between classes:</p>
      <table class="data">
        <tr><th>class</th><th>who</th></tr>
        ${row(['a small, wealthy business elite', 'merchants, mill owners, bankers'])}
        ${row(['a growing middle class', 'clerks, shopkeepers, professionals, master craftsmen, prosperous farmers'])}
        ${row(['a large laboring poor', 'factory hands, day laborers, journeymen no longer able to become masters, many immigrants'])}
      </table>
      <p>Workers organized: Working Men’s Parties in Philadelphia and New York (1828–29) demanded free public schools and shorter hours, and in <i>Commonwealth v. Hunt</i> (1842) the Massachusetts high court held that unions were not illegal conspiracies.</p>
      <p><b>Migration.</b> Immigrants arriving per decade rose from ${imm(0)} in the 1820s to ${imm(1)} in the 1830s and ${imm(2)} in the 1840s, most of them Irish and German, many fleeing the Irish famine after 1845. Most settled in northern cities; Catholics among them met <b>nativism</b>, as when a mob burned an Ursuline convent near Boston in 1834. Meanwhile Americans moved west of the Appalachians, building towns along the Ohio and Mississippi: Cincinnati, Louisville, St. Louis.</p>
      <p><b>Gender and family.</b> As paid work left the home, a middle-class ideal of <b>separate spheres</b> held that men belonged to the public world of work and politics and women to the private home, where they were to raise moral, republican children (the <b>cult of domesticity</b>). Writers such as Catharine Beecher and Lydia Maria Child (<i>The American Frugal Housewife</i>, 1829) taught it. Middle-class families had fewer children. The ideal fit few working-class, enslaved or farm women, and some women used its claim to moral authority to enter public life through reform.</p>`,
    cam: { target: [ST.mill + 1.5, 1.3, 0.3], az: 14, el: 24, dist: 50 }, lit: 'workers', look: {}, scene: 'mill',
    fig: 'A Lowell mill, cut away',
  },
  {
    kicker: '4.7', title: 'Expanding democracy', sub: 'from property to white manhood suffrage',
    body: `
      <p class="lede">In 1800 most states let only men who owned property or paid taxes vote. By the 1840s nearly every adult white man could, and turnout had tripled. Over the same years, women and most free Black men were shut out.</p>
      <p>New western states entered the Union without property requirements, and older states rewrote their constitutions to drop them: New York did so for white men in ${M.SUFF.nyWhite}, while raising the bar for Black men to $${M.SUFF.nyBlack} in property. In Rhode Island, where a colonial charter still limited the vote to landowners, Thomas Dorr’s rival government (the <b>Dorr Rebellion</b>, 1841–42) collapsed, but it forced a new constitution that widened the vote. Virginia kept a property requirement until 1851.</p>
      <table class="data">
        <tr><th>excluded</th><th>how</th></tr>
        ${row(['women', 'New Jersey, the one state that had let property-owning women vote, ended it in ' + M.SUFF.njWomen])}
        ${row(['free Black men', 'barred or burdened in most states: New York (property, 1821), North Carolina (1835), Pennsylvania (' + M.SUFF.paBlack + ')'])}
        ${row(['Native Americans, the enslaved', 'not citizens'])}
      </table>
      <p>Voters also gained more to vote for. By 1832 every state but South Carolina chose presidential electors by popular vote. Turnout of eligible voters rose from ${turnout(1824)}% in 1824 to ${turnout(1828)}% in 1828 and ${turnout(1840)}% in 1840.</p>
      <p><b>1824 and 1828.</b> In 1824 four Democratic-Republicans ran. Andrew Jackson led with ${jackson24[1]} electoral votes and about ${M.E1824_POP[0][1]}% of the popular vote, John Quincy Adams had ${adams24[1]}, William Crawford ${crawford24[1]} and Henry Clay ${clay24[1]}; no one had the ${M.E1824_MAJ} needed. The House chose among the top three, one vote per state, and Clay, Speaker of the House, backed Adams, who won with ${adams24[2]} states. When Adams named Clay secretary of state, Jacksonians cried “<b>corrupt bargain</b>.” In 1828 Jackson beat Adams ${M.E1828[0][1]} to ${M.E1828[1][1]}.</p>
      <p><b>Parties.</b> Martin Van Buren built the Democrats into the first modern mass party: newspapers, local committees, rallies, and loyalty rewarded with office (the <b>spoils system</b>, which Jackson defended as rotation in office). National nominating conventions, first held by the Anti-Masonic Party in 1831, replaced choosing candidates by congressional caucus. Opponents of Jackson formed the <b>Whigs</b> in the mid-1830s, and the <b>Second Party System</b>, Democrats against Whigs, was born. In 1840 the Whigs beat the Democrats at their own game with the “log cabin and hard cider” campaign for William Henry Harrison, who won ${M.E1840[0][1]} electoral votes to ${M.E1840[1][1]}.</p>`,
    cam: { target: [ST.vote - 1.4, 1.1, 0], az: 0, el: 6, dist: 46 }, lit: 'turnout', look: {}, scene: 'vote',
    fig: 'Turnout, and the elections of 1824 and 1828',
  },
  {
    kicker: '4.8', title: 'Jackson and federal power', sub: 'the Bank War, nullification, Indian removal',
    body: `
      <p class="lede">Andrew Jackson used the presidency more forcefully than any president before him: to destroy the national bank, to face down South Carolina, and to remove the southeastern nations west of the Mississippi.</p>
      <table class="data">
        <tr><th></th><th>Democrats (Jackson, Van Buren)</th><th>Whigs (Clay, Webster)</th></tr>
        ${row(['national bank', 'against: a monster of privilege', 'for: sound money and credit'])}
        ${row(['tariffs', 'lower', 'protective'])}
        ${row(['internal improvements', 'by the states', 'federally funded (the American System)'])}
        ${row(['the presidency', 'strong, the people’s tribune', 'weaker; they called Jackson “King Andrew”'])}
        ${row(['strength', 'small farmers, workers, the South and West, immigrants', 'business, the commercial North, evangelical reformers'])}
      </table>
      <p><b>The Bank War.</b> Jackson vetoed a federal road inside Kentucky (the <b>Maysville Road</b>, 1830) and, on ${M.BANKWAR.veto}, the early recharter of Nicholas Biddle’s Second Bank, calling it a privileged monopoly. He beat Clay in 1832, ${M.E1832[0][1]} electoral votes to ${M.E1832[1][1]}, and in ${M.BANKWAR.removal} moved federal deposits to state “pet banks.” Loose credit fed a land boom; Jackson’s <b>Specie Circular</b> (${M.BANKWAR.specie}) required gold or silver for public land, and the <b>Panic of ${M.BANKWAR.panic}</b> fell on his successor, Van Buren.</p>
      <p><b>Nullification.</b> The <b>Tariff of 1828</b> (“of Abominations”) angered South Carolina. Vice President John C. Calhoun anonymously wrote the <i>South Carolina Exposition and Protest</i>, arguing, as Jefferson and Madison’s Kentucky and Virginia Resolutions had, that a state could nullify an unconstitutional law. In ${M.NULL.ordinance} South Carolina nullified the tariffs of 1828 and 1832. Jackson declared nullification treason against the Union, and Congress passed a <b>Force Bill</b> and Clay’s <b>Compromise Tariff</b> (${M.NULL.force}), lowering rates over ten years. Both sides claimed victory.</p>
      <p><b>Indian removal.</b> Frontier settlers wanted Native land, and the Cherokee, who had a written language, a newspaper and a constitution, refused to leave Georgia. The <b>Indian Removal Act</b> (${M.REMOVAL_ACT.signed}) passed the Senate ${M.REMOVAL_ACT.senate.join('–')} and the House ${M.REMOVAL_ACT.house.join('–')}. In <i>Cherokee Nation v. Georgia</i> (1831) the Court called the Cherokee a “domestic dependent nation”; in <i>Worcester v. Georgia</i> (1832) it held that Georgia’s laws had no force in Cherokee territory. Jackson did not enforce it. A minority signed the Treaty of New Echota (1835) over Chief <b>John Ross</b>’s protest, and in 1838–39 the army forced ${M.CHEROKEE.removed} Cherokee west on the <b>Trail of Tears</b>; ${M.CHEROKEE.died} died, by a contemporary estimate. The Choctaw, Creek, Chickasaw and Seminole were removed too. Some resisted by arms: the Sauk under Black Hawk (1832), and the Seminole in the Second Seminole War (1835–42).</p>`,
    cam: { target: mapP('jack', -86.0, 32.6), az: 0, el: 54, dist: 70 }, lit: 'routes', look: {}, scene: 'removal',
    fig: 'Indian removal and the Bank War',
  },
  {
    kicker: '4.9', title: 'The development of an American culture', sub: 'romanticism, transcendentalism, a national literature',
    body: `
      <p class="lede">Americans set out to make a culture of their own, and made it out of American subjects, European forms and the sensibilities of their regions.</p>
      <p><b>Romanticism</b>, from Europe, prized feeling, nature, the individual and the belief that people and society could be perfected. In America it met a new nation looking for its own voice.</p>
      <table class="data">
        <tr><th>year</th><th>who</th><th>work</th></tr>
        ${M.WORKS.map(([y, who, w, note]) => row([y, who, `<i>${w}</i>: ${note}`])).join('')}
      </table>
      <p><b>Literature.</b> Washington Irving and James Fenimore Cooper wrote American legends and the frontier; Noah Webster’s dictionary set American spelling. Edgar Allan Poe explored the darker side, an American Gothic. Nathaniel Hawthorne and Herman Melville doubted that people could be perfected.</p>
      <p><b>Transcendentalism.</b> Ralph Waldo Emerson (<i>Nature</i>, 1836) taught that truth comes from intuition and nature rather than tradition, and urged Americans to intellectual independence and self-reliance. Henry David Thoreau lived at Walden Pond and went to jail rather than pay a tax supporting slavery and the Mexican War (“Civil Disobedience,” 1849). Margaret Fuller edited their journal, <i>The Dial</i>, and argued for women’s equality. Their ideals fed reform and utopian communities such as Brook Farm.</p>
      <p><b>Art and architecture.</b> Thomas Cole and the <b>Hudson River School</b> painted the American landscape as sublime and national; the African American painter Robert Duncanson worked in the same tradition. <b>Greek Revival</b> buildings, from the Second Bank in Philadelphia to state capitols and farmhouses, linked the republic to ancient democracy.</p>
      <p><b>Other voices.</b> The Frenchman Alexis de Tocqueville found Americans egalitarian, joiners of associations, and individualistic (<i>Democracy in America</i>, 1835). Slave narratives such as Frederick Douglass’s were among the most read books of the age. Popular culture included the penny press and the minstrel show, in which white performers in blackface mocked African Americans: national entertainment built on racism.</p>`,
    cam: { target: [ST.cult + 0.3, 1.1, 0], az: 0, el: 18, dist: 50 }, lit: 'books', look: {}, scene: 'culture',
    fig: 'American books, buildings and landscapes',
  },
  {
    kicker: '4.10', title: 'The Second Great Awakening', sub: 'revival and the democratization of religion',
    body: `
      <p class="lede">From about 1800 to the 1840s a wave of Protestant revivals swept the country: the Second Great Awakening. It taught that anyone could choose salvation, and it sent the saved out to perfect the world.</p>
      <p><b>Causes</b>, in the College Board’s terms:</p>
      <table class="data">
        <tr><th>cause</th><th>how it fed revival</th></tr>
        ${row(['democratic and individualistic beliefs', 'if ordinary men could govern, ordinary people could choose to be saved, without a learned clergy’s permission'])}
        ${row(['a response to rationalism', 'against the Enlightenment’s cool reason and deism: religion of the heart'])}
        ${row(['the market revolution', 'new towns, wage work and anxiety about drink and disorder; the new middle class wanted moral order'])}
        ${row(['social and geographic mobility', 'settlers on the frontier without churches; circuit riders and camp meetings reached them'])}
      </table>
      <p>On the frontier, <b>camp meetings</b> drew whole districts for days of preaching; estimates of the crowd at <b>Cane Ridge</b>, Kentucky, in ${M.REVIVAL.caneRidge} run from ${M.REVIVAL.crowd}. Methodist circuit riders such as Peter Cartwright and Baptist farmer-preachers needed no college degree. The Methodists grew from ${M.REVIVAL.meth0}% of America’s churchgoers in 1776 to ${M.REVIVAL.meth1}% in 1850.</p>
      <p>In the towns of western New York, swept by so many revivals it was called the <b>burned-over district</b>, <b>Charles Grandison Finney</b> used “new measures”: the anxious bench, meetings night after night, women praying in public. His sermon titled “Sinners Bound to Change Their Own Hearts” (1834) broke with the Calvinist teaching that God had already chosen the saved. His Rochester revival (${M.REVIVAL.rochester}) won over factory owners, who then pressed sobriety on their workers.</p>
      <p>Women made up most converts and ran most church societies. African Americans built their own churches: Richard Allen’s <b>African Methodist Episcopal Church</b> became a denomination in ${M.REVIVAL.ame}, and preachers such as Jarena Lee and Harry Hosier drew Black and white listeners.</p>
      <p>The Awakening also bred new faiths. Joseph Smith published the Book of Mormon in ${M.REVIVAL.bookMormon} and founded the Church of Jesus Christ of Latter-day Saints; driven from New York, Ohio, Missouri and Illinois (where Smith was killed in 1844), the Mormons followed Brigham Young to Utah in 1846–47. William Miller’s followers expected Christ’s return in 1843–44. The Shakers lived in celibate communities. And the conviction that a saved person must fight sin launched the reform movements of the next page.</p>`,
    cam: { target: [ST.rev + 1.4, 0.6, -0.8], az: 0, el: 34, dist: 48 }, lit: 'converts', look: {}, scene: 'revival',
    fig: 'A camp meeting',
  },
  {
    kicker: '4.11', title: 'An age of reform', sub: 'temperance, abolition, schools, asylums, women’s rights',
    body: `
      <p class="lede">Inspired by revival and by romantic faith in human perfectibility, Americans formed voluntary societies to change individual behavior and remake institutions, mostly outside government.</p>
      <p><b>Temperance</b> was the largest. Americans aged 15 and over drank about ${alc(1830)} gallons of pure alcohol each in 1830; the American Temperance Society (1826) and later the Washingtonians (1840), many of them reformed drinkers, pressed pledges of abstinence, and by 1845 the figure was ${alc(1845)}.</p>
      <p><b>Antislavery.</b> Northern states had abolished slavery or passed gradual emancipation laws (New York’s last enslaved people were freed in 1827), so the free Black population grew, even as states restricted Black voting, schooling and settlement. The <b>American Colonization Society</b> (1816) proposed to send free Black Americans to Africa (Liberia); most free Black leaders rejected it. <b>William Lloyd Garrison</b>’s <i>Liberator</i> (1831) demanded immediate emancipation, and the <b>American Anti-Slavery Society</b> (1833) flooded the country with petitions and pamphlets such as Theodore Weld and the Grimké sisters’ <i>American Slavery As It Is</i> (1839). The House’s <b>gag rule</b> (1836–44) tabled antislavery petitions unread, and mobs attacked abolitionists, killing the editor Elijah Lovejoy (1837). The movement split in 1840; the Liberty Party took the cause into politics. Many more northerners were antislavery than abolitionist: they opposed slavery’s spread, not slavery where it was.</p>
      <table class="data">
        <tr><th>reform</th><th>leaders and landmarks</th></tr>
        ${row(['public schools', 'Horace Mann, first secretary of the Massachusetts Board of Education (1837): tax-supported common schools'])}
        ${row(['asylums and prisons', 'Dorothea Dix’s memorials to state legislatures (from 1843) for hospitals for the mentally ill; penitentiaries'])}
        ${row(['schools for the deaf', 'Thomas Gallaudet and Laurent Clerc, Hartford (1817)'])}
        ${row(['higher education', 'Oberlin (1833): women from its founding, Black students from 1835'])}
        ${row(['utopias', 'Brook Farm and Fruitlands (transcendentalist), the Shakers, New Harmony, Oneida (1848)'])}
      </table>
      <p><b>Women’s rights</b> grew out of abolition, where women learned to organize and speak and were told not to. Barred from the floor of the World Anti-Slavery Convention in London (1840), Lucretia Mott and Elizabeth Cady Stanton met there; with Mary M’Clintock and others they called the <b>Seneca Falls Convention</b> (${M.SENECA.dates}). Its <b>Declaration of Sentiments</b>, modeled on the Declaration of Independence, held “that all men and women are created equal” and listed women’s grievances: no vote, no property in marriage, no access to most colleges and professions. ${M.SENECA.women} women and ${M.SENECA.men} men signed; the demand for the vote passed narrowly, with Frederick Douglass’s support. Over time, arguments emerged over whether to narrow the movement’s goals to white women.</p>`,
    cam: { target: [ST.ref - 0.4, 0.5, 0], az: 0, el: 6, dist: 46 }, lit: 'reforms', look: {}, scene: 'reform',
    fig: 'Temperance and the reform societies',
  },
  {
    kicker: '4.12', title: 'African Americans in the early republic', sub: 'communities, resistance, and the fight for freedom',
    body: `
      <p class="lede">African Americans, enslaved and free, built communities and strategies to protect their families and dignity, resisted slavery, and joined political efforts to end it.</p>
      <table class="data">
        <tr><th>census</th><th>enslaved</th><th>free</th></tr>
        ${M.CENSUS.map(([y, f, s]) => row([y, n(s), n(f)])).join('')}
      </table>
      <p>Congress banned the import of enslaved Africans from ${M.BLACK.importBan}, but the enslaved population kept growing, by natural increase, from ${n(census(1800)[2])} in 1800 to ${n(census(1850)[2])} in 1850. The free Black population grew too, mostly in the North and the upper South, as northern states ended slavery and some owners freed people.</p>
      <p><b>Enslaved communities.</b> The law did not recognize enslaved people’s marriages, and sale could break any family, so they built wide networks of kin and named children for relatives. They made their own Christianity, meeting secretly away from the owners’ preachers, singing spirituals of deliverance; some, like the West African scholar Omar ibn Said, held to Islam. In New Orleans, enslaved and free people of color gathered on Sundays at Congo Square to trade, drum and dance. Everyday resistance, slowing work, breaking tools, running away, was far more common than revolt.</p>
      <p><b>Rebellion.</b> In the South, organized antislavery was largely limited to rebellions by enslaved people, all of them crushed:</p>
      <table class="data">
        <tr><th>year</th><th>revolt or plot</th></tr>
        ${M.REVOLTS.map(([y, r]) => row([y, r])).join('')}
      </table>
      <p>Nat Turner’s rebels killed some ${M.BLACK.turnerKilled} white people before militia crushed them; Turner was hanged, scores of Black people were killed in reprisal, and southern states tightened slave codes, banned teaching enslaved people to read, and curbed free Black people. In the Cherokee Nation, enslaved people revolted in 1842.</p>
      <p><b>Free communities.</b> Northern free Black people founded churches (the AME Church; Boston’s African Meeting House, 1806), schools, mutual-aid and literary societies. They spoke for themselves in print: the merchant James Forten’s letters against a Pennsylvania bill to bar Black migrants (1813); <i>Freedom’s Journal</i> (${M.BLACK.freedomsJournal}), the first Black-owned newspaper; David Walker’s <i>Appeal</i> (${M.BLACK.walker}), which urged the enslaved to resist; Maria Stewart’s speeches; national Black conventions from 1830. Most rejected colonization: this was their country. Frederick Douglass, who escaped slavery in 1838, became abolition’s most powerful voice.</p>`,
    cam: { target: [ST.blk, 0.4, 0], az: 0, el: 6, dist: 46 }, lit: 'enslaved', look: {}, scene: 'black',
    fig: 'Enslaved and free African Americans, 1800–1850',
  },
  {
    kicker: '4.13', title: 'The society of the South in the early republic', sub: 'cotton, the westward spread of slavery, and a regional identity',
    body: `
      <p class="lede">Cotton made the South rich, carried slavery west, and set the region apart. By 1850 it grew most of the world’s cotton with the labor of more than three million enslaved people.</p>
      <p>Eli Whitney’s <b>cotton gin</b> (${M.SOUTH.gin}; patented ${M.SOUTH.patent}) pulled lint from the sticky seeds of short-staple cotton, which grew almost anywhere in the South, many times faster than by hand. British and then New England mills bought all the South could grow. Output rose from about ${cot(1800)} bales in 1800 to ${cot(1830)} in 1830 and ${cot(1850)} in 1850 (series differ in their totals), and cotton became the country’s leading export.</p>
      <p><b>West to new land.</b> Tobacco and cotton exhausted the soil of the Southeast, so slaveholders moved their plantations west of the Appalachians to the fertile <b>Black Belt</b> of Alabama and Mississippi, the Mississippi Valley, Louisiana, Arkansas and Texas, onto land taken from the removed nations. They moved enslaved people with them and bought more from the Upper South: the <b>domestic slave trade</b> forced about a million people from Virginia, Maryland and the Carolinas to the Deep South between 1790 and 1860 (estimates vary), breaking up families by the hundreds of thousands. Slavery grew, rather than dying out as some founders had hoped.</p>
      <table class="data">
        <tr><th>white southerners</th><th></th></tr>
        ${row(['planters', 'a small elite (by one common definition, owners of 20 or more enslaved people) who held most of the enslaved and most political power'])}
        ${row(['smaller slaveholders', 'farmers who owned a few'])}
        ${row(['yeoman farmers', 'the majority: owned no enslaved people; grew food and some cotton; aspired to own land and slaves'])}
        ${row(['poor whites', 'tenants and laborers on poor land'])}
      </table>
      <p>Although most white southerners owned no enslaved people, most southern leaders argued that slavery was part of the southern way of life. They moved from calling it a “necessary evil” to defending it, with John C. Calhoun (${M.SOUTH.positiveGood}), as a “positive good” that civilized and cared for the enslaved: <b>paternalism</b>. Shared race united poorer whites with planters.</p>
      <p>A <b>distinct regional identity</b> grew from relying on exporting staples (cotton, tobacco, rice, sugar): fewer cities, factories, railroads, schools and immigrants than the North; a culture of honor; evangelical churches that would split from their northern brethren over slavery in 1844–45. Southern cotton nonetheless bound the South to the North’s textile mills, banks and shipping, and to Britain.</p>`,
    cam: { target: [ST.south - 0.4, 0.7, 0], az: 0, el: 12, dist: 48 }, lit: 'gin', look: {}, scene: 'south',
    fig: 'The cotton gin; cotton and slavery, 1800–1850',
  },
  {
    kicker: '4.14', title: 'Causation in Period 4', sub: 'what caused what, 1800–1848',
    body: `
      <p class="lede">Causation asks why something happened and what it led to. In Period 4 three engines, democracy, the market and expansion, kept setting each other off, and each fed the conflict over slavery.</p>
      <p>The figure strings the period on one strip. Above the presidents, each arc runs from a cause to an effect:</p>
      <table class="data">
        <tr><th>cause</th><th>effect</th><th>how</th></tr>
        ${row(['cotton gin (1793)', 'Missouri Compromise (1820)', 'profitable cotton carried slavery west; each new state forced the question of balance'])}
        ${row(['Embargo (1807), War of 1812', 'New England mills (Waltham, 1814)', 'cut off from British goods, merchants put capital into manufacturing'])}
        ${row(['Second Bank chartered (1816)', 'Bank veto (1832)', 'Jacksonians saw a privileged monopoly; the Bank War followed'])}
        ${row(['Specie Circular (1836)', 'Panic of 1837', 'demanding gold and silver for land squeezed credit after a speculative boom'])}
        ${row(['Cane Ridge and the revivals (1801–)', 'Anti-Slavery Society (1833)', 'the Second Great Awakening made slavery a sin to be fought now'])}
        ${row(['Tariff of Abominations (1828)', 'nullification (1832)', 'South Carolina’s planters saw the tariff as a tax on them for the North'])}
        ${row(['Indian Removal Act (1830)', 'Trail of Tears (1838)', 'settlers’ demand for land and cotton, and Jackson’s refusal to enforce <i>Worcester</i>'])}
        ${row(['women barred at London (1840)', 'Seneca Falls (1848)', 'abolition taught women to organize and showed them their own exclusion'])}
      </table>
      <p><b>Long causes.</b> The market revolution tied the North and Midwest together and built a northern middle class whose values, sobriety, schooling, free labor, drove reform. Cotton tied the South to slavery and to the world market. Wider white male suffrage made parties the way to power, and parties tried to keep slavery off the agenda; the gag rule shows how hard that became.</p>
      <p><b>Change and continuity.</b> What changed: the size of the nation, the vote, the economy, the religion. What continued: the exclusion of women, Black and Native Americans from the democracy; slavery, now larger and more profitable; and the argument begun in the 1790s about federal power, from the Bank to nullification.</p>
      <p><b>Into Period 5.</b> Texas was annexed in 1845; war with Mexico (1846–48) added the Mexican Cession. Whether slavery could follow the flag into that land, the question the Missouri Compromise had only postponed, broke the Second Party System and led to the Civil War.</p>`,
    cam: { target: [ST.cause - 1.8, 0.3, -2.6], az: 0, el: 64, dist: 80 }, lit: 'events', look: {}, scene: 'cause',
    fig: 'Period 4: causes and effects',
  },
];

const yr = y => `${Math.floor(y)}`;
export const PLATES = {
  naland: { text: 'North America outside the United States: British North America to the north (blue during the war), Spain and then Mexico to the south and west.', facts: () => [] },
  us: { text: 'The United States: states raised, territories lower. It grows by purchase, treaty, annexation and conquest.', facts: s => { const y = M.coverYear(s.still ? M.STILL.cover : s.c); return [['year', yr(y)], ['states', `${M.statesIn(y)}`], ['latest addition', M.lastAcq(y).name]]; } },
  purchase: { text: 'The Louisiana Purchase, 1803: the western half of the Mississippi basin, bought from France. It roughly doubled the nation.', facts: () => [['area', `${n(M.LP.area)} sq mi`], ['price', M.ACQ[1].price], ['per acre', `${M.LP_ACRE.toFixed(1)}¢`]] },
  spain: { text: 'Spain’s empire in North America, independent as Mexico from 1821. The United States took Florida from Spain (1819), and Texas (1845) and the Mexican Cession (1848) from Mexico.', facts: () => [['Mexico independent', '1821']] },
  third: { text: 'Land neither nation held alone: the Oregon Country, occupied jointly by the United States and Britain under the Convention of 1818 until the Oregon Treaty of 1846; and the Republic of Texas, 1836–45.', facts: () => [['Oregon divided at', '49°, 1846'], ['Texas annexed', '1845']] },
  lewis: { text: 'The Corps of Discovery, led by Meriwether Lewis and William Clark: up the Missouri, over the Rockies, down the Columbia to the Pacific, and back.', facts: s => [['now', M.lcStep(s.still ? M.STILL.lc : s.c)], ['out', 'May 1804'], ['back', 'September 1806']] },
  free: { text: 'Free states, and the part of the Purchase closed to slavery north of 36°30′ (Missouri excepted).', facts: s => [['free states', `${M.moCount(s.still ? M.STILL.mo : s.c).free}`]] },
  slave: { text: 'Slave states, Missouri among them from 1821, and the Purchase south of 36°30′ (Arkansas Territory).', facts: s => [['slave states', `${M.moCount(s.still ? M.STILL.mo : s.c).slave}`]] },
  line: { text: 'The Missouri Compromise line: slavery barred from the Louisiana Purchase north of 36°30′, except in Missouri. It held until the Kansas–Nebraska Act of 1854.', facts: s => { const c = M.moCount(s.still ? M.STILL.mo : s.c); return [['now', M.moStep(s.still ? M.STILL.mo : s.c)], ['free · slave', `${c.free} · ${c.slave}`]]; } },
  senate: { text: 'The Senate’s balance: in 1819 the Union had as many slave states as free, so the South could block in the Senate what the more populous North passed in the House. Maine’s admission as a free state let Missouri come in as a slave state with the balance kept.', facts: s => { const c = M.moCount(s.still ? M.STILL.mo : s.c); return [['free states', `${c.free}`], ['slave states', `${c.slave}`], ['senators', `${c.free * M.SENATORS} · ${c.slave * M.SENATORS}`]]; } },
  canada: { text: 'British North America (Upper and Lower Canada): American invasions in 1812–13 failed.', facts: () => [] },
  battles: { text: 'Battles of the War of 1812, lighting as the war reaches them: red where Americans won, blue where the British did.', facts: s => { const y = M.warYear(s.still ? M.STILL.war : s.c), b = M.BATTLES.filter(r => r[0] <= y).pop(); return [['date', M.fmtMonth(y)], ['latest', b ? b[1] : 'Tippecanoe, Nov 1811']]; } },
  fleet: { text: 'The British fleet in 1814: up the Chesapeake to burn Washington and attack Baltimore, then to the Gulf, where Jackson stopped the army it landed below New Orleans.', facts: () => [['Washington burned', 'August 24, 1814'], ['New Orleans', 'January 8, 1815']] },
  eastland: { text: 'The eastern United States, from the Atlantic to the Mississippi.', facts: () => [] },
  roads: { text: 'The National Road, begun at Cumberland, Maryland, in 1811: federally funded, it reached Wheeling on the Ohio in 1818 and pushed on across Ohio.', facts: s => [['year', yr(M.eastYear(s.still ? M.STILL.east : s.c))]] },
  canals: { text: 'Canals: the Erie (1825) joined the Great Lakes to the Hudson and New York City; Ohio and Pennsylvania built their own to compete.', facts: () => [['Erie Canal', `${M.ERIE.miles} mi, ${M.ERIE.locks} locks`], ['freight per ton', `$${M.ERIE.before} → about $${M.ERIE.after}`]] },
  rails: { text: 'Railroads: the Baltimore and Ohio (chartered 1827) and the Charleston and Hamburg (136 miles, 1833) among the first.', facts: () => M.RAIL.map(([y, mi]) => [`${y}`, `${n(mi)} mi`]) },
  wire: { text: 'Morse’s telegraph line from Washington to Baltimore, 1844: news now moved faster than people.', facts: () => [['first message', 'May 24, 1844']] },
  steam: { text: 'Steamboats: Robert Fulton’s Clermont ran from New York up the Hudson to Albany in 1807, and from 1811 steamboats worked up and down the Ohio and Mississippi, carrying western crops downriver and goods back up against the current.', facts: () => M.RIVERS.map(([r, y]) => [r, `from ${y}`]) },
  cities: { text: 'Cities on the routes. New York, at the mouth of the Erie Canal’s trade, became the nation’s largest port; Chicago, Cincinnati and Buffalo grew on the western traffic.', facts: () => [['New York → Chicago, 1800', `${tr(1800, 'Chicago')} days`], ['1830', `${tr(1830, 'Chicago')} days`], ['1857', `${tr(1857, 'Chicago')} days`]] },
  railboard: { text: 'Miles of railroad in operation.', facts: () => M.RAIL.map(([y, mi]) => [`${y}`, `${n(mi)} mi`]) },
  river: { text: 'The Merrimack River’s falls, led through canals to the mills: Lowell ran on water power.', facts: () => [] },
  mill: { text: 'A Lowell mill: brick, four or more stories, every process from raw cotton to cloth under one roof, the Waltham–Lowell system.', facts: () => [['Waltham', `${M.MILL.waltham}`], ['Lowell’s first mills', `${M.MILL.lowell}`]] },
  wheel: { text: 'The waterwheel turns an upright shaft and a line shaft on each floor; leather belts carry the power down to every machine.', facts: () => [] },
  looms: { text: 'Carding engines comb the cotton, spinning frames twist it into thread, and power looms weave it into cloth.', facts: () => [] },
  goods: { text: 'Cotton in, cloth out: bales of slave-grown southern cotton came in at the ground floor, and bolts of finished cloth left from the top. The mills tied New England’s wage workers to the South’s enslaved ones.', facts: s => [['now', M.millStep(s.still ? M.STILL.mill : s.c)]] },
  boarding: { text: 'Company boardinghouses: the women lived under a keeper’s rules, with a curfew and church on Sunday.', facts: () => [] },
  workers: { text: 'The mill women: young, unmarried, from New England farms, working for wages for a few years.', facts: s => [['now', M.millStep(s.still ? M.STILL.mill : s.c)], ['work week', `about ${M.MILL.hours} hours`], ['turn-outs (strikes)', M.MILL.strikes.join(', ')]] },
  immig: { text: 'Immigrants by decade: most came to northern cities, the Irish and Germans above all.', facts: () => M.IMMIG.map(([d, v]) => [d, n(v)]) },
  turnout: { text: 'Turnout of eligible voters in presidential elections: the end of property qualifications, popular choice of electors and party competition drove it up.', facts: () => M.TURNOUT.map(([y, p]) => [`${y}`, `${p}%`]) },
  ev: { text: 'Electoral votes. In 1824 no one had a majority; in 1828 Jackson won easily.', facts: () => [...M.E1824.map(([who, v]) => [`1824 ${who}`, `${v}`]), ...M.E1828.map(([who, v]) => [`1828 ${who}`, `${v}`])] },
  house: { text: 'The House election of February 1825: each state delegation cast one vote among the top three.', facts: () => M.E1824.slice(0, 3).map(([who, , st]) => [who, `${st} states`]) },
  southland: { text: 'The Southeast and the land west of the Mississippi, about 1830.', facts: () => [] },
  nations: { text: 'The homelands of the five southeastern nations in about 1830 (approximate). Each sinks as its treaty is signed and its people are removed.', facts: () => M.NATIONS.map(x => [x.name, `${x.treaty[1]}, ${x.treaty[0]}`]) },
  territory: { text: 'Indian Territory: land west of Arkansas set aside for the removed nations, most of today’s Oklahoma.', facts: () => [] },
  routes: { text: 'The routes west, by land and river. The army escorted most parties; thousands died of exposure, disease and hunger.', facts: s => { const y = M.remYear(s.still ? M.STILL.removal : s.c); const on = M.NATIONS.filter(x => y >= x.go[0] && y <= x.go[1] + 0.6).map(x => x.name); return [['year', yr(y)], ['on the move', on.join(', ') || '—'], ['Cherokee removed', M.CHEROKEE.removed], ['Cherokee deaths', M.CHEROKEE.died]]; } },
  nullify: { text: 'South Carolina’s convention declared the tariffs of 1828 and 1832 null and void in the state. Jackson answered with a proclamation and the Force Bill; Clay’s Compromise Tariff of 1833 lowered rates, and the state withdrew its ordinance.', facts: () => [['ordinance', M.NULL.ordinance], ['Jackson’s proclamation', M.NULL.proclamation], ['Force Bill', M.NULL.force], ['Compromise Tariff', `${M.NULL.compromise}`]] },
  bank: { text: 'The Second Bank of the United States, in its Greek temple in Philadelphia. Jackson vetoed its recharter and moved the government’s deposits to state “pet banks.”', facts: () => [['veto', M.BANKWAR.veto], ['deposits removed', `${M.BANKWAR.removal}`], ['charter ran out', `${M.BANK2.expired}`]] },
  books: { text: 'American books, each rising in its year: an American literature on American subjects.', facts: s => { const y = M.cultYear(s.still ? M.STILL.culture : s.c), w = M.WORKS.filter(r => r[0] <= y).pop(); return [['year', yr(y)], ['latest', w ? `${w[1]}, ${w[2]}` : '—']]; } },
  portico: { text: 'Greek Revival: columns and pediments for banks, capitols, churches and houses, the republic dressed as Athens.', facts: () => [] },
  easel: { text: 'A Hudson River School landscape: mountains, a winding river, light, the American wilderness as a national treasure. The river bends as in Thomas Cole’s The Oxbow (1836).', facts: () => [['leading painter', 'Thomas Cole']] },
  stand: { text: 'The preachers’ stand and, below it, the mourners’ or anxious bench, where sinners came forward to pray for salvation in front of everyone.', facts: () => [] },
  tents: { text: 'Families camped for several days: the camp meeting was also the biggest social event of a frontier year.', facts: () => [] },
  crowd: { text: 'The crowd at a camp meeting: men and women, Black and white, though usually seated apart.', facts: () => [['Cane Ridge, 1801', M.REVIVAL.crowd]] },
  converts: { text: 'Converts coming forward: in the new theology each person could choose salvation.', facts: () => [] },
  meth: { text: 'The Methodists’ share of America’s religious adherents: the denomination of circuit riders and camp meetings.', facts: () => [['1776', `${M.REVIVAL.meth0}%`], ['1850', `${M.REVIVAL.meth1}%`]] },
  alcohol: { text: 'Gallons of pure alcohol a year per American aged 15 and over (Rorabaugh’s estimates): high through 1830, then falling fast as temperance spread.', facts: s => { const y = M.refYear(s.still ? M.STILL.reform : s.c); return [['year', yr(y)], ['gallons', M.alcohol(y).toFixed(1)]]; } },
  reforms: { text: 'Reform societies and causes, each flag at its founding.', facts: () => M.REFORMS.map(([y, r]) => [r, `${y}`]) },
  enslaved: { text: 'Enslaved people counted by the census: their number more than tripled from 1800 to 1850.', facts: () => M.CENSUS.map(([y, , s]) => [`${y}`, n(s)]) },
  freeb: { text: 'Free African Americans counted by the census.', facts: () => M.CENSUS.map(([y, f]) => [`${y}`, n(f)]) },
  revolts: { text: 'Revolts and plots by enslaved people. Each was crushed, and each was followed by harsher slave codes. The line marks 1808, when Congress’s ban on importing enslaved Africans took effect: after it the enslaved population grew by natural increase.', facts: () => [...M.REVOLTS.map(([y, r]) => [`${y}`, r]), ['import ban', `${M.BLACK.importBan}`]] },
  gin: { text: 'The cotton gin: a cylinder of wire teeth turns through slots in a grate, pulling the fibers through; the seeds are too big to pass. A brush cylinder strips the lint from the teeth.', facts: () => [['invented', `${M.SOUTH.gin}`], ['patented', `${M.SOUTH.patent}`]] },
  cotton: { text: 'Cotton grown in the United States, in bales.', facts: () => M.COTTON.map(([y, b]) => [`${y}`, n(b * 1000)]) },
  slavecurve: { text: 'Enslaved people in the United States, by census.', facts: () => M.CENSUS.map(([y, , s]) => [`${y}`, n(s)]) },
  pres: { text: 'Presidents, 1801–1849: red the Jeffersonian Republicans and Jackson’s Democrats; blue John Quincy Adams and the Whigs (Tyler was expelled from the party in 1841).', facts: () => M.PRES.map(([a, b, who]) => [who, `${a}–${b}`]) },
  events: { text: 'Each arc runs from a cause (blue) to an effect (red), drawn as the year passes the effect.', facts: s => { const y = M.causeYear(s.still ? M.STILL.cause : s.c); return [['year', yr(y)], ...M.CHAINS.filter(r => r[2] <= y).map(r => [r[1], r[3]])]; } },
};
