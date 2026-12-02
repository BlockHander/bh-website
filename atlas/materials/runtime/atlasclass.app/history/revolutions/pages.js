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
    kicker: 'Unit 5', title: 'Revolutions', sub: 'c. 1750–1900',
    body: `
      <p class="lede">Between ${M.PERIOD.from} and ${M.PERIOD.to} two kinds of revolution remade the world. Political revolutions, fed by the Enlightenment, overthrew kings and empires across the Atlantic and spread new ideas of rights, nationhood and government by the people. The Industrial Revolution, beginning in Britain, harnessed coal and steam to make goods in factories, and shifted wealth and power toward the states that industrialized.</p>
      <p>The unit has three big ideas. First, <b>Enlightenment thought</b> challenged the authority of monarchs and churches and inspired revolutions, nationalism and movements to widen rights. Second, <b>industrialization</b>, made possible by new machines and fossil fuels, spread from Britain to western Europe, the United States, Russia and Japan, while India’s and China’s share of the world’s manufacturing fell. Third, <b>industrial capitalism changed societies</b>: new classes, new cities, new ideologies such as socialism, and reforms and resistance in response.</p>
      <p>In ${M.PERIOD.from} nearly all of the Americas was ruled from Europe. By ${M.PERIOD.to} almost all of it was independent, and Italy and Germany, divided for centuries, were single states. The same years saw the first railways, steamships and telegraphs bind the world into one economy, run from a few industrial countries.</p>
      <p>The figure is the Atlantic world as the period runs, year by year: ${red('red')} the new nations as each wins independence or unifies (and France while it is a revolution, ${M.FRANCE_REV[0]}–${M.FRANCE_REV[1]}), ${blue('blue')} the colonies still ruled from Europe, gray the imperial homelands.</p>
      <table class="data">
        <tr><th>topic</th><th></th></tr>
        <tr><td>5.1</td><td>The Enlightenment</td></tr>
        <tr><td>5.2</td><td>Nationalism and revolutions, 1750–1900</td></tr>
        <tr><td>5.3</td><td>Industrial Revolution begins</td></tr>
        <tr><td>5.4</td><td>Industrialization spreads, 1750–1900</td></tr>
        <tr><td>5.5</td><td>Technology of the Industrial Age</td></tr>
        <tr><td>5.6</td><td>Industrialization: government’s role, 1750–1900</td></tr>
        <tr><td>5.7</td><td>Economic developments and innovations in the Industrial Age</td></tr>
        <tr><td>5.8</td><td>Reactions to the industrial economy, 1750–1900</td></tr>
        <tr><td>5.9</td><td>Society and the Industrial Age</td></tr>
        <tr><td>5.10</td><td>Continuity and change in the Industrial Age</td></tr>
      </table>
      <p>Unit 5 is about ${M.PERIOD.examShare} of the AP exam.</p>`,
    cam: { target: [ST.atl - 0.5, 0, 0.8], az: 0, el: 66, dist: 76 }, lit: 'nations', look: { rev: 0 }, scene: 'atl',
    fig: 'The Atlantic world, 1750–1900',
  },
  {
    kicker: '5.1', title: 'The Enlightenment', sub: 'reason applied to people and power',
    body: `
      <p class="lede">The Enlightenment was an intellectual movement of the 1600s and 1700s that applied to human society the methods of the Scientific Revolution: observation, experiment and reason. If nature ran by laws that reason could discover, perhaps government, religion and the economy could be judged by reason too, rather than by tradition or revelation.</p>
      <p>Enlightenment thinkers <b>challenged the place of religion in public life</b> and insisted on <b>reason over revelation</b>. Many were <b>deists</b>, who believed a creator had made the universe and left it to run by natural law. They met in salons and coffeehouses and spread their ideas through printed books, pamphlets and the great <i>Encyclopédie</i> edited by Denis Diderot.</p>
      <table class="data">
        <tr><th>thinker</th><th>work</th><th>idea</th></tr>
        ${M.BOOKS.map(b => `<tr><td>${b.who}</td><td><i>${b.title}</i> (${b.y})</td><td>${b.idea}</td></tr>`).join('')}
      </table>
      <p><b>John Locke</b> argued that people have natural rights to life, liberty and property, that government rests on the <b>consent of the governed</b>, and that people may overthrow a government that violates their rights. <b>Rousseau</b> made sovereignty belong to the people as a whole: the <b>social contract</b> and the general will. His book opens: “Man is born free, and everywhere he is in chains.” <b>Montesquieu</b> proposed dividing power among legislative, executive and judicial branches so that each checks the others. <b>Voltaire</b> attacked religious intolerance and censorship. <b>Adam Smith</b> applied reason to the economy (5.7).</p>
      <p>These ideas went straight into revolutionary documents. The <b>Declaration of Independence</b> (${M.DOCS[0].y}) holds “that all men are created equal, that they are endowed by their Creator with certain unalienable Rights, that among these are Life, Liberty and the pursuit of Happiness,” Locke’s natural rights restated. The French <b>Declaration of the Rights of Man and of the Citizen</b> (${M.DOCS[1].y}) declares that “men are born and remain free and equal in rights” and that law is “the expression of the general will.”</p>
      <p><b>Widening rights.</b> Enlightenment ideas led many to challenge existing social relations, which contributed to the <b>expansion of rights</b>: wider suffrage, the abolition of slavery and the end of serfdom. Women pressed their own claims: Olympe de Gouges answered the Rights of Man with a Declaration of the Rights of Woman and the Female Citizen (1791), and Mary Wollstonecraft argued for women’s education and equality. The struggle was slow and uneven:</p>
      <table class="data">
        <tr><th>year</th><th>change</th></tr>
        ${M.RIGHTS.map(r => `<tr><td>${r.y}</td><td>${r.what}</td></tr>`).join('')}
      </table>
      <p>The figure fills a shelf as the years pass: each book drops in the year it was published; the ${red('red')} ones are those the revolutionary declarations (${blue('blue')}) drew on, and a thread joins each to the document it fed.</p>`,
    cam: { target: [ST.books + 0.4, 1.6, 0], az: 0, el: 14, dist: 33 }, lit: 'locke', look: { rev: 0 }, scene: 'books',
    fig: 'Books and the declarations they fed',
  },
  {
    kicker: '5.2', title: 'Nationalism and revolutions in the period from 1750 to 1900', sub: 'from the Atlantic world outward',
    body: `
      <p class="lede">Enlightenment ideas and growing discontent with monarchy and imperial rule drove a wave of revolutions around the Atlantic. At the same time <b>nationalism</b>, a sense of belonging to a nation defined by shared language, religion, customs and territory, became one of the strongest forces in politics.</p>
      <p><b>The American Revolution</b> (1775–1783). Britain taxed its thirteen colonies to pay for the Seven Years’ War; colonists, denied representation in Parliament, resisted. The Declaration of Independence (${ev('Independence')}) justified revolt by natural rights; independence was won in ${nat('us').d1}, and the Constitution of 1787 set up a <b>democratic republic</b> with separated powers.</p>
      <p><b>The French Revolution</b> (from ${ev('French Revolution')}). A bankrupt monarchy called the Estates-General; the Third Estate, the commoners, declared itself a National Assembly. Crowds stormed the Bastille on 14 July ${ev('French Revolution')}; the Assembly abolished feudal privileges and issued the Declaration of the Rights of Man. France became a republic in 1792 and executed Louis XVI in 1793; the radical Jacobins ruled by the Terror (1793–1794). <b>Napoleon Bonaparte</b> seized power in 1799 and crowned himself emperor in ${M.FRANCE_REV[1]}. His conquests spread the revolution’s legal equality (the Napoleonic Code) across Europe, and stirred nationalism against French rule.</p>
      <p><b>The Haitian Revolution</b> (${ev('Saint-Domingue')}–${ev('Haiti')}). Saint-Domingue, France’s richest colony, held about ${n(M.SAINT_DOMINGUE.enslaved)} enslaved people and only about ${n(M.SAINT_DOMINGUE.white)} whites (estimates vary). Enslaved people rose in ${ev('Saint-Domingue')}; under <b>Toussaint Louverture</b>, a formerly enslaved man, they won freedom, and after Napoleon tried to restore slavery, Jean-Jacques Dessalines declared <b>Haiti</b> independent in ${ev('Haiti')}: the only successful slave revolt to found a state.</p>
      <p><b>Latin American independence</b> (1810–1826). Napoleon’s invasion of Spain in 1808 weakened royal authority. <b>Creoles</b> (criollos), American-born whites barred from the top offices held by peninsulares, led the movements. <b>Simón Bolívar</b> freed northern South America (in exile he wrote the Jamaica Letter, ${M.REVS.find(r => r.name === 'Kingston').y}, setting out the case for independence and a republic); <b>José de San Martín</b> crossed the Andes to free Chile (${nat('chile').d1}) and Peru; the battle of <b>Ayacucho</b> (${ev('Ayacucho')}) ended Spain’s power in South America. In Mexico the priest <b>Miguel Hidalgo</b> called the poor to revolt in ${ev('Hidalgo')}; independence came in ${nat('mexico').d1}. <b>Brazil</b> separated from Portugal almost peacefully in ${nat('brazil').d0} under Pedro I. Independence mostly kept the creole elite on top. Before all this, the Andean revolt of <b>Túpac Amaru II</b> (1780–1781), a mestizo who claimed Inca descent, had challenged Spanish rule and been crushed.</p>
      <p><b>Nationalism and unification.</b> Nationalists linked a people to a state’s borders, and some sought to unite fragmented lands. In Italy, Piedmont-Sardinia’s prime minister <b>Camillo di Cavour</b> used diplomacy and war, and <b>Giuseppe Garibaldi</b>’s volunteers took the south; the Kingdom of Italy was proclaimed in ${ev('Italy')} and took Rome in 1870. In Germany, Prussia’s <b>Otto von Bismarck</b> practiced <b>Realpolitik</b>, power politics, and won three short wars (Denmark 1864, Austria 1866, France 1870–1871); the German Empire was proclaimed in ${ev('Germany')}. Elsewhere nationalism challenged empires: Greece broke from the Ottomans (${nat('greece').d0}–${nat('greece').d1}); in the Philippines the <b>Propaganda Movement</b> of José Rizal pressed Spain for reform in the 1880s and 1890s, and revolution followed in 1896.</p>
      <p><b>New ideologies.</b> Discontent with monarchy encouraged <b>democracy</b> and <b>liberalism</b>: constitutions, elected assemblies, individual rights and free markets. In ${ev('Europe in revolt')} revolutions swept Europe; most were defeated, but they spread demands for constitutions and national unity.</p>
      <p>The figure is the same Atlantic map with the revolutions as pins, each rising in its year.</p>`,
    cam: { target: [ST.atl + 0.5, 0, 0.8], az: 0, el: 62, dist: 74 }, lit: 'revs', look: { rev: 1 }, scene: 'revs',
    fig: 'The age of revolutions',
  },
  {
    kicker: '5.3', title: 'Industrial Revolution begins', sub: 'coal, steam and the factory',
    body: `
      <p class="lede">The Industrial Revolution was the shift from making goods by hand at home or in workshops to making them by machine in factories, powered first by water and then by steam from coal. It began in Britain in the second half of the 1700s.</p>
      <p><b>Why Britain first?</b> Several factors came together:</p>
      <table class="data">
        <tr><th>factor</th><th>in Britain</th></tr>
        <tr><td>coal and iron</td><td>large deposits, close together and near water</td></tr>
        <tr><td>rivers, canals and harbors</td><td>cheap transport; an island with a long coast</td></tr>
        <tr><td>agricultural improvement</td><td>enclosure, new crops and crop rotation fed more people with fewer farmers</td></tr>
        <tr><td>urbanization and labor</td><td>a growing population, many pushed off the land, worked for wages</td></tr>
        <tr><td>capital and law</td><td>banks, merchants’ profits and legal protection of private property and patents</td></tr>
        <tr><td>empire and trade</td><td>access to foreign resources (cotton, sugar) and markets</td></tr>
      </table>
      <p><b>Proto-industrialization</b> came first: in the “putting-out” system merchants supplied raw wool or cotton to rural families who spun and wove at home. Inventions then moved textile work into mills. James Hargreaves’ spinning jenny (about ${T.jenny}), Richard Arkwright’s water frame (${T.waterFrame}) and Samuel Crompton’s mule (${T.mule}) spun thread; Edmund Cartwright’s power loom (${T.powerLoom}) wove it. Arkwright’s water-powered mill at Cromford (${T.cromford}) is often called the first modern <b>factory</b>. The <b>factory system</b> concentrated production in one place and divided the work into small, repeated tasks: <b>specialization of labor</b>.</p>
      <p><b>Steam and fossil fuels.</b> Thomas Newcomen’s engine (${M.ENGINE.newcomen}) pumped water from mines but wasted fuel. <b>James Watt</b> added a <b>separate condenser</b> (patented ${M.ENGINE.watt}) and, with Matthew Boulton, a rotary motion that could drive any machine (${M.ENGINE.rotary}). Steam engines freed factories from rivers. Coal heated the engines and, smelted as coke (Abraham Darby, ${T.darby}), made cheap iron. Later the <b>internal combustion engine</b> (Nikolaus Otto’s, ${ev('Otto engine')}) would burn oil. The <b>fossil-fuels revolution</b> greatly increased the energy available to human societies: energy stored for millions of years, rather than muscle, wind, water and wood.</p>
      <table class="data">
        <tr><th>year</th>${M.COAL.map(r => `<th>${r[0]}</th>`).join('')}</tr>
        <tr><td>British coal, million tons (about)</td>${M.COAL.map(r => `<td>${r[1]}</td>`).join('')}</tr>
      </table>
      <p>(Estimates before 1854, official figures after.) The figure is a Watt beam engine at work: steam (${red('red')}) from the boiler pushes the piston down and then up, the cold condenser (${blue('blue')}) takes the spent steam, the beam rocks and the crank turns the flywheel, which drives the mill.</p>`,
    cam: { target: [ST.engine + 1.6, 1.9, 0], az: 0, el: 12, dist: 34 }, lit: 'cylinder', look: { rev: 0 }, scene: 'engine',
    fig: 'A Watt steam engine',
  },
  {
    kicker: '5.4', title: 'Industrialization spreads in the period from 1750 to 1900', sub: 'the great divergence',
    body: `
      <p class="lede">From Britain, factory production spread in the 1800s to other parts of northwestern Europe, then to the United States, Russia and Japan. Where it arrived, output soared; where it did not, older industries lost their markets.</p>
      <p><b>Belgium</b>, with coal and iron, was the first on the continent to follow. <b>France</b> industrialized more slowly. The <b>German states</b>, joined in a customs union (the Zollverein, 1834) and then united in ${ev('Germany')}, became Europe’s leader in steel, chemicals and electrical goods by 1900. In the <b>United States</b>, Samuel Slater copied British spinning machines from memory (1790), New England filled with textile mills, and after the Civil War railroads, steel and oil made it the largest industrial economy in the world. <b>Russia</b> and <b>Japan</b> industrialized late and with heavy state direction (5.6).</p>
      <p><b>Decline elsewhere.</b> Steam-powered production in Europe and the United States contributed to the decline of Middle Eastern and Asian shares of world manufacturing. Machine-made British cotton undersold the handwoven cloth of India, which had been the world’s greatest textile exporter; India became a supplier of raw cotton and a market for British goods. Shipbuilding in India and Southeast Asia, iron works in India and textile production in India and Egypt all declined.</p>
      <table class="data">
        <tr><th>share of world manufacturing, %</th>${Y.map(y => `<th>${y}</th>`).join('')}</tr>
        ${['uk', 'germany', 'france', 'russia', 'usa', 'japan', 'china', 'india'].map(k => `<tr><td>${S[k].name}</td>${S[k].v.map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}
        <tr><td>Europe (all, with Russia)</td>${M.SHARE_EUROPE.map(v => `<td>${v}</td>`).join('')}</tr>
      </table>
      <p>(Paul Bairoch’s estimates, as tabled by Paul Kennedy. The early Asian figures are uncertain, but every estimate shows the shift.) In ${Y[0]} China and India together made ${(M.shareCol('china', 1750) + M.shareCol('india', 1750)).toFixed(1)}% of the world’s manufactures and Britain ${sh('uk', 1750)}; by ${Y[5]} China and India made ${(M.shareCol('china', 1900) + M.shareCol('india', 1900)).toFixed(1)}%, Britain ${sh('uk', 1900)} and the United States ${sh('usa', 1900)}. Historians call this the <b>great divergence</b> between the industrial West and the rest.</p>
      <p>The figure raises each country by its share as the years pass: ${red('red')} Britain, western Europe and the United States, ${blue('blue')} China and India, gray Russia and Japan.</p>`,
    cam: { target: [ST.world, 0, 0.6], az: 0, el: 46, dist: 96 }, lit: 'uk', look: { net: 0 }, scene: 'world',
    fig: 'Shares of world manufacturing',
  },
  {
    kicker: '5.5', title: 'Technology of the Industrial Age', sub: 'railroads, steamships and the telegraph',
    body: `
      <p class="lede">Railroads, steamships and the telegraph made it possible to explore, develop and communicate with interior regions around the world, which increased trade and migration. Distance, measured in time, shrank.</p>
      <p><b>Railroads.</b> George Stephenson’s <i>Rocket</i> won the trials of ${R.rocket}, and the Liverpool and Manchester Railway (${R.lm}) was the first intercity line run by steam. Railways opened continents: India’s first line ran ${R.indiaMiles} miles from Bombay in ${R.india}; the U.S. transcontinental railroad was joined in ${R.uspac}; the Canadian Pacific reached the Pacific in ${R.cpr}; Russia began the Trans-Siberian in ${M.WITTE.transsib}. Trains carried raw materials to ports and factories, goods to markets, and settlers into the interior.</p>
      <p><b>Steamships.</b> Steam freed ships from the wind. The <i>Great Western</i> crossed the Atlantic in about ${R.gwDays} days in ${R.greatWestern}, roughly half the time of a sailing ship westbound; later iron and steel steamers were larger and faster still. River steamers carried trade and armies up the Niger, the Yangzi and the Mississippi. The <b>Suez Canal</b> (${R.suez}) cut the voyage from Britain to India by thousands of miles, and steam coaling stations became prizes of empire.</p>
      <p><b>The telegraph</b> sent messages as electric pulses: Samuel Morse’s line from Washington to Baltimore opened in ${R.morse}. A cable under the Atlantic worked briefly in ${R.cable1858}; a lasting one followed in ${R.cable}, and by ${M.ROUTES.find(r => r.key === 'redsea').y} London could reach Bombay by cable. News, prices and orders that had taken weeks by ship now took minutes or hours. The telephone (${R.telephone}) followed.</p>
      <table class="data">
        <tr><th>year</th><th>link</th><th>kind</th></tr>
        ${M.ROUTES.slice().sort((a, b) => a.y - b.y).map(r => `<tr><td>${r.y}</td><td>${r.name}</td><td>${{ rail: 'railway', cable: 'telegraph cable', steam: 'steamship line' }[r.kind]}</td></tr>`).join('')}
      </table>
      <p>Other inventions of the age: the <b>Bessemer process</b> (${ev('Bessemer steel')}) for cheap steel, electric light and power, chemical dyes and fertilizers, and the internal combustion engine. Historians sometimes call these the <b>Second Industrial Revolution</b>.</p>
      <p>The figure draws the links as their years come: ${red('red')} railways, ${blue('blue')} telegraph cables (a message running down each), gray steamship lines.</p>`,
    cam: { target: [ST.world + 0.5, 0, 0.3], az: 0, el: 66, dist: 94 }, lit: 'rt_suez', look: { net: 1 }, scene: 'net',
    fig: 'Railways, steamers and cables',
  },
  {
    kicker: '5.6', title: 'Industrialization: government’s role from 1750 to 1900', sub: 'the state builds industry',
    body: `
      <p class="lede">In Britain and the United States private entrepreneurs led industrialization. As its power became clear, a small number of states and governments set out to industrialize on purpose, with state money, state factories and state-built railways.</p>
      <p><b>Egypt under Muhammad Ali</b> (r. ${M.EGYPT.from}–${M.EGYPT.to}). The Ottoman governor of Egypt built a modern army and, to supply it, state-owned <b>cotton textile mills</b>, arsenals and shipyards, staffed with European advisers and paid for by state monopolies on crops such as long-staple cotton. The project faltered: the Anglo-Ottoman treaty of ${M.EGYPT.balta} opened Egypt to cheap British goods, the powers forced him to shrink his army in 1841, and the mills declined. Egypt became an exporter of raw cotton, deep in debt, and Britain occupied it in ${M.EGYPT.british}.</p>
      <p><b>Meiji Japan.</b> The arrival of U.S. warships under Matthew Perry (1853–1854) and unequal treaties showed Japan’s weakness. In the <b>Meiji Restoration</b> of ${M.MEIJI.y} reformers ruling in the emperor’s name set out to make Japan strong enough to resist the West: “rich country, strong army.” The Iwakura Mission (${M.MEIJI.iwakura[0]}–${M.MEIJI.iwakura[1]}) studied Western institutions. The state abolished the samurai’s privileges, introduced conscription (${M.MEIJI.conscription}), a land tax and a constitution (${M.MEIJI.constitution}); it built the Tokyo–Yokohama railway (${M.MEIJI.rail}) and model factories such as the Tomioka Silk Mill (${M.MEIJI.tomioka}), then sold many of them to private firms, which grew into the <b>zaibatsu</b>, family conglomerates such as Mitsui and Mitsubishi. The state-run Yawata Steel Works opened in ${M.MEIJI.yawata}. Japan became an industrial and <b>imperial power</b>: it defeated China in 1894–1895 and Russia in 1904–1905.</p>
      <p><b>Russia.</b> After freeing the serfs (${ev('Serfs freed')}), the tsars promoted industry from above. <b>Sergei Witte</b>, finance minister ${M.WITTE.from}–${M.WITTE.to}, raised tariffs to protect Russian industry, borrowed heavily from abroad (above all from France), put the ruble on gold (${M.WITTE.gold}) and built the <b>Trans-Siberian Railway</b> (begun ${M.WITTE.transsib}, through to Vladivostok by ${M.WITTE.through}). Coal, iron and oil output boomed in the 1890s.</p>
      <table class="data">
        <tr><th></th><th>Egypt</th><th>Japan</th><th>Russia</th></tr>
        <tr><td>who led</td><td>Muhammad Ali</td><td>the Meiji government</td><td>the tsars; Witte</td></tr>
        <tr><td>aim</td><td>an army and independence from the Ottomans</td><td>to resist the West, then rival it</td><td>to keep up with the great powers</td></tr>
        <tr><td>outcome by 1900</td><td>mills declined; a raw-cotton exporter, under British occupation</td><td>a rising industrial empire</td><td>fast growth, but late and dependent on foreign loans</td></tr>
      </table>
      <p>The figure runs from ${M.STATE.y0} to ${M.STATE.y1}: each country rises as its state pushes industry (${red('red')} Egypt and Japan, gray Russia), pins mark the mills, railways and steelworks, and the Trans-Siberian grows across Asia.</p>`,
    cam: { target: [ST.state + 4.0, 0, -3.0], az: 0, el: 60, dist: 70 }, lit: 'japanstate', look: {}, scene: 'state',
    fig: 'The state and industry',
  },
  {
    kicker: '5.7', title: 'Economic developments and innovations in the Industrial Age', sub: 'capital, companies and markets',
    body: `
      <p class="lede">Industrial capitalism needed huge sums of money, to build factories, railways and ships, and new ways to raise, move and protect it. The 1800s produced them, along with an ideology that the economy works best when governments leave it alone.</p>
      <p><b>Laissez-faire.</b> In <i>The Wealth of Nations</i> (${F.smith}) <b>Adam Smith</b> argued that individuals pursuing their own gain in free markets are “led by an invisible hand” to benefit society, and that the division of labor multiplies output. He attacked mercantilism, the old system of state-granted monopolies and tariffs. <b>John Stuart Mill</b> developed liberal economics and, in <i>On Liberty</i> (1859), the case for individual freedom, while accepting some reforms. Britain repealed its Corn Laws, tariffs on grain, in 1846 and moved toward free trade.</p>
      <p><b>Financial instruments.</b> The scale of industry fostered new financial institutions:</p>
      <table class="data">
        <tr><th>innovation</th><th>what it did</th><th>example</th></tr>
        <tr><td>stock markets</td><td>let investors buy and sell shares in companies</td><td>London Stock Exchange (formally ${F.lse}); New York (${F.nyse})</td></tr>
        <tr><td>limited-liability corporations</td><td>shareholders could lose only what they invested, not their homes</td><td>Britain’s Limited Liability Act (${F.limited})</td></tr>
        <tr><td>insurance</td><td>spread the risk of shipwreck, fire and death</td><td>Lloyd’s of London</td></tr>
        <tr><td>the gold standard</td><td>currency convertible into a fixed weight of gold, stabilizing exchange and lending</td><td>Britain (${F.ukGold}), Germany (${F.deGold}), the U.S. (${F.usGold})</td></tr>
      </table>
      <p><b>Transnational businesses</b> grew up to operate across borders and empires. The <b>Hong Kong and Shanghai Banking Corporation</b> (HSBC, ${F.hsbc}) financed trade in China and Southeast Asia; <b>Lever Brothers</b> (${F.lever}; part of Unilever from ${F.unilever}) made soap from palm oil drawn from Britain’s tropical empire and Africa. Mass-produced consumer goods were sold through advertising, brand names and new department stores such as Le Bon Marché in Paris (${F.bonMarche}).</p>
      <p>The figure follows the money: shareholders’ capital (${red('red')}) goes through the stock exchange into a company, whose factory sends goods to market and pays dividends (${blue('blue')}) back to the shareholders. Beside the exchange, the gold reserve that backed the currency.</p>`,
    cam: { target: [ST.capital + 0.4, 1.0, 0.2], az: 0, el: 18, dist: 27 }, lit: 'exchange', look: {}, scene: 'capital',
    fig: 'How a company raised capital',
  },
  {
    kicker: '5.8', title: 'Reactions to the industrial economy from 1750 to 1900', sub: 'unions, socialism and reform',
    body: `
      <p class="lede">Industrial capitalism made some people rich and many people poor, and it changed how they worked. Workers, intellectuals and governments responded in different ways: organizing, imagining alternatives, reforming, or resisting.</p>
      <p><b>Workers organized.</b> In industrialized states many workers formed <b>labor unions</b> to improve working conditions, limit hours and win higher wages, often by strikes. Early responses were sometimes violent: the <b>Luddites</b> (${L.luddites[0]}–${L.luddites[1]}) smashed machines that took their jobs. The <b>Chartists</b> (from ${L.charter}) demanded the vote for working men. British unions formed the Trades Union Congress in ${L.tuc}. Workers’ movements and political parties such as Germany’s Social Democrats grew across Europe.</p>
      <p><b>Socialism.</b> Utopian socialists such as Robert Owen, who ran a model mill at New Lanark and founded New Harmony in Indiana (${L.harmony}), tried cooperative communities. <b>Karl Marx</b> and Friedrich Engels, in <i>The Communist Manifesto</i> (${L.manifesto}), argued that “the history of all hitherto existing society is the history of class struggles,” that the industrial working class (the proletariat) would overthrow the owners of capital (the bourgeoisie), and that private property would be abolished. Marx’s <i>Das Kapital</i> followed in ${L.kapital}.</p>
      <p><b>Reform.</b> Governments passed laws to blunt the worst abuses. Britain’s Factory Act of ${ev('Factory Act')} barred children under nine from textile mills and limited older children’s hours; later acts shortened the week further:</p>
      <table class="data">
        <tr><th>Factory Act</th><th>legal week, ages 13–18, textile mills</th></tr>
        ${M.HOURS.map(([y, h]) => `<tr><td>${y}</td><td>${h} hours</td></tr>`).join('')}
      </table>
      <p>In Germany Bismarck, hoping to undercut the socialists, introduced the first national health, accident and old-age insurance (${L.bismarck[0]}–${L.bismarck[1]}). Reformers also pushed public education, sanitation and housing laws.</p>
      <p><b>Reform and resistance outside the industrial West.</b> Some states in Asia and Africa sought to modernize their economies and armies in response to industrial powers, and met opposition from established elites. The Ottoman <b>Tanzimat</b> reforms (${L.tanzimat[0]}–${L.tanzimat[1]}) reorganized law, schools and the army and promised equality to all subjects; a constitution of ${L.ottoConst} was suspended by Sultan Abdul Hamid II two years later. In China the <b>Self-Strengthening Movement</b> (${L.selfStr[0]}–${L.selfStr[1]}) built arsenals and shipyards such as the Jiangnan Arsenal (${L.jiangnan}) while keeping Confucian government; conservative officials limited it, defeat by Japan in ${L.selfStr[1]} exposed it, and the Empress Dowager Cixi ended the <b>Hundred Days’ Reform</b> of ${L.hundredDays}. The <b>Boxer Rebellion</b> (${L.boxers[0]}–${L.boxers[1]}) turned violently against foreigners and Chinese Christians.</p>
      <p>The figure: the mill runs, its workers (${red('red')}) walk out on strike under a banner, and go back; beside it, the legal week (${blue('blue')}) shortening act by act.</p>`,
    cam: { target: [ST.labor + 0.7, 1.6, 0.2], az: 0, el: 14, dist: 31 }, lit: 'strikers', look: {}, scene: 'labor',
    fig: 'A strike, and the law',
  },
  {
    kicker: '5.9', title: 'Society and the Industrial Age', sub: 'new classes, new cities',
    body: `
      <p class="lede">Industrialization remade society: who people were, where they lived and how families worked. It created a new <b>middle class</b> and an industrial <b>working class</b>, and moved millions from the countryside into fast-growing, crowded cities.</p>
      <p><b>New classes.</b> Factory owners, merchants, bankers, managers and professionals formed a growing <b>middle class</b> (the bourgeoisie) that valued education, thrift and respectability and gained political power. The <b>working class</b> lived on wages that could stop with a slump or an injury, worked long hours under the clock and the foreman, and faced dangerous machines. Old landed elites lost relative wealth and power, though they kept much of their status.</p>
      <p><b>Families and gender.</b> Work left the home. Women and children worked in textile mills and mines, often for lower pay than men. In middle-class families an ideal of <b>separate spheres</b> confined respectable women to home and family while men went out to work; it was rarely affordable for working-class families. Over the century, child-labor laws and schooling pulled children out of factories.</p>
      <p><b>Urbanization.</b> Cities grew faster than anyone could house or clean them. By about ${M.URBAN.half} half of Britain’s people lived in towns. Manchester, “Cottonopolis”:</p>
      <table class="data">
        <tr><th>census</th>${M.MANCH.map(r => `<th>${r[0]}</th>`).join('')}</tr>
        <tr><td>Manchester (about)</td>${M.MANCH.map(r => `<td>${n(r[1] * 1000)}</td>`).join('')}</tr>
        <tr><td>London (about)</td>${M.LONDON.map(r => `<td>${r[1]} million</td>`).join('')}</tr>
      </table>
      <p>Workers crowded into back-to-back terraces and cellars without clean water or sewers; coal smoke darkened the air. Cholera struck in 1832, 1848–1849 and 1854; John Snow traced one London outbreak (1854) to a single water pump. Edwin Chadwick’s report of 1842 found the average age at death in Manchester was:</p>
      <table class="data">
        <tr><th>class</th><th>average age at death</th></tr>
        ${M.CHADWICK.map(([c, a]) => `<tr><td>${c}</td><td>${a}</td></tr>`).join('')}
      </table>
      <p>(Infant deaths pulled every average down.) Friedrich Engels described the city in <i>The Condition of the Working Class in England</i> (1845). Later in the century sewers, clean water, building codes and parks slowly improved city life.</p>
      <p>The figure: Manchester grows round its mill, one ${red('red')} terraced house for every ${n(M.CITY.perHouse * 1000)} people; ${blue('blue')} middle-class villas rise at the edge, out of the smoke; behind, the population on graph paper.</p>`,
    cam: { target: [ST.city + 0.4, 1.4, 0.3], az: 0, el: 24, dist: 29 }, lit: 'terraces', look: {}, scene: 'city',
    fig: 'The industrial city',
  },
  {
    kicker: '5.10', title: 'Continuity and change in the Industrial Age', sub: 'what changed, and what did not',
    body: `
      <p class="lede">Explaining continuity and change means naming what changed, what stayed the same, and why. Between ${M.PERIOD.from} and ${M.PERIOD.to} the changes were huge, but much of the older world carried on.</p>
      <table class="data">
        <tr><th></th><th>changed</th><th>continued</th></tr>
        <tr><td>work and energy</td><td>factories, wage labor, coal and steam in industrial states</td><td>most of the world’s people still farmed; hand production went on outside the industrial core</td></tr>
        <tr><td>the world economy</td><td>an industrial West drew raw materials and sold goods worldwide; Asia’s share of manufacturing collapsed</td><td>global trade, already linked since the 1500s, kept growing along old sea routes</td></tr>
        <tr><td>government</td><td>republics and constitutions; nationalism; new nations in the Americas, Italy and Germany</td><td>monarchies and land empires (Russia, the Ottomans, Qing China, Austria-Hungary) survived to 1900</td></tr>
        <tr><td>labor and rights</td><td>the slave trade and slavery abolished; serfdom ended in Russia</td><td>coerced labor persisted in new forms, such as indentured servitude; women almost everywhere could not vote</td></tr>
        <tr><td>society</td><td>a middle class and a working class; rapid urbanization</td><td>landed elites kept much of their status; patriarchy held</td></tr>
      </table>
      <p><b>Why the change?</b> Enlightenment ideas gave people reasons to overthrow kings and abolish slavery; industrialization gave a few states the wealth and weapons to dominate others, the background to the imperialism of Unit 6. <b>Why the continuity?</b> Industry spread slowly and unevenly; elites resisted reform; and new nations, such as those of Latin America, often kept their old social hierarchies.</p>
      <p><b>Comparison.</b> Industrialization in Britain was led by private enterprise over a century; in Japan and Russia it was driven by the state in a few decades. The American and Haitian Revolutions both won independence, but only Haiti’s also ended slavery. The Latin American revolutions replaced Spanish rule while leaving the creole elite in charge.</p>
      <p>The figure is the period on one strip: ${red('red')} political revolutions and new nations above the line, ${blue('blue')} industry and technology below it, gray reforms and reactions.</p>`,
    cam: { target: [ST.time - 0.3, 0.6, 0], az: 0, el: 12, dist: 58 }, lit: 'timeline', look: {}, scene: 'time',
    fig: 'The period on one strip',
  },
];

const shareFacts = k => s => { const y = M.shareYear(s.c); return [['year', `${Math.round(y)}`], ['share', `${M.shareAt(k, y).toFixed(1)}%`], ['1750 → 1900', `${S[k].v[0]}% → ${S[k].v[5]}%`]]; };
const bookPlate = b => ({ text: `${b.who}, <i>${b.title}</i> (${b.y}): ${b.idea}.`, facts: () => [['published', `${b.y}`], ['idea', b.idea], ['fed', M.DOCS.filter(d => d.from.includes(b.key)).map(d => d.name).join('; ') || '—']] });
const routePlate = r => ({ text: `${r.name}, ${r.y0 ? `built ${r.y0}–${r.y}` : `from ${r.y}`}.`, facts: () => [['opened', `${r.y}`], ['kind', { rail: 'railway', cable: 'telegraph cable', steam: 'steamship line' }[r.kind]]] });

export const PLATES = {
  nations: { text: 'The new nations of the Americas, each red from its independence; in Europe, Greece, Belgium, Italy and Germany as they won independence or unified. Today’s borders stand in for the old: a schematic of when, not a survey of where.', facts: s => { const y = M.atlYear(s.c), r = M.NATIONS.filter(x => x.d1 <= y).map(x => x.name); return [['year', `${Math.round(y)}`], ['latest', r.length ? r[r.length - 1] : '—'], ['free or unified', `${r.length} of ${M.NATIONS.length}`]]; } },
  colonies: { text: 'Colonies ruled from Europe. By 1900 those left in the Americas were mostly British (Canada, the Caribbean, Guiana), Dutch, French and Danish; Spain lost Cuba and Puerto Rico in 1898.', facts: () => [['still colonies in 1900', 'Canada (a self-governing dominion from 1867), Jamaica, the Guianas, Greenland']] },
  empires: { text: 'The imperial homelands: Britain, Spain, Portugal, France and the Netherlands. Spain and Portugal lost nearly all their American empires by 1826.', facts: () => [['Spain', 'lost the mainland by 1826'], ['Portugal', 'Brazil independent 1822'], ['Britain', 'lost thirteen colonies 1783']] },
  revfrance: { text: `Revolutionary France: from the fall of the Bastille (${M.FRANCE_REV[0]}) through the republic (1792) to Napoleon’s empire (${M.FRANCE_REV[1]}).`, facts: () => [['revolution', `${M.FRANCE_REV[0]}`], ['republic', '1792'], ['Napoleon emperor', `${M.FRANCE_REV[1]}`]] },
  revs: { text: 'Revolutions and nationalist movements, each pin rising in its year, from Philadelphia (1776) to Havana (1898).', facts: s => { const r = M.revAt(M.atlYear(s.c)); return [['year', `${Math.round(M.atlYear(s.c))}`], ['latest', r ? `${r.name}, ${r.y}: ${r.text}` : '—']]; } },
  ...Object.fromEntries(M.BOOKS.map(b => [b.key, bookPlate(b)])),
  independence: { text: 'The Declaration of Independence (1776), written mainly by Thomas Jefferson: natural rights, government by consent, and the right to abolish a government that destroys them. Locke’s ideas, nearly word for word.', facts: () => [['adopted', '4 July 1776'], ['drew on', 'Locke']] },
  rights: { text: 'The Declaration of the Rights of Man and of the Citizen (August 1789): equal rights, sovereignty in the nation, law as the general will, the separation of powers.', facts: () => [['adopted', 'August 1789'], ['drew on', 'Locke, Montesquieu, Rousseau']] },
  boiler: { text: 'The boiler: a coal fire boils water; the steam goes by the pipe to the cylinder.', facts: () => [['fuel', 'coal']] },
  cylinder: { text: 'The cylinder, cut away. Steam enters above the piston and pushes it down, then below it and pushes it up: Watt’s double-acting engine.', facts: s => [['stroke', Math.cos(M.crank(s.c)) > 0 ? 'down' : 'up'], ['strokes shown', `${M.ENGINE.strokes / M.RUN * 60} a minute`]] },
  condenser: { text: `Watt’s separate condenser (${M.ENGINE.watt}): the spent steam is cooled in a vessel kept in cold water, so the cylinder need not be cooled and reheated each stroke. It cut fuel use by about three-quarters compared with Newcomen’s engine.`, facts: () => [['patent', `${M.ENGINE.watt}`], ['before', `Newcomen, ${M.ENGINE.newcomen}`]] },
  beam: { text: 'The beam rocks on its column: the piston pulls one end, the connecting rod hangs from the other.', facts: () => [] },
  flywheel: { text: `The crank and flywheel turn the rocking into rotation, steady enough to drive spinning and weaving machines: Boulton and Watt’s rotary engine (${M.ENGINE.rotary}).`, facts: () => [['rotary engine', `${M.ENGINE.rotary}`]] },
  coal: { text: 'British coal output, millions of long tons a year: estimates before 1854, official returns after. Coal fed engines, furnaces and homes.', facts: s => { const r = M.coalShown(s.c); return [['shown', r ? `${r[0]}: about ${r[1]} million tons` : '—'], ['1750 → 1900', `${M.COAL[0][1]} → ${M.COAL[M.COAL.length - 1][1]} million tons`]]; } },
  ...Object.fromEntries(Object.entries(S).map(([k, v]) => [k, { text: `${v.name}: share of world manufacturing output, Bairoch’s estimates.`, facts: shareFacts(k) }])),
  ...Object.fromEntries(M.ROUTES.map(r => [`rt_${r.key}`, routePlate(r)])),
  egypt: { text: `Egypt under Muhammad Ali (${M.EGYPT.from}–${M.EGYPT.to}): state cotton mills, arsenals and shipyards to arm a modern army. They faded after the ${M.EGYPT.balta} treaty opened Egypt to British goods.`, facts: s => [['year', `${Math.round(M.stateYear(s.c))}`], ['state push', `${Math.round(100 * M.egyptPush(M.stateYear(s.c)))}%`]] },
  japanstate: { text: `Meiji Japan, from ${M.MEIJI.y}: the state built railways, model mills and shipyards, then sold many to the zaibatsu.`, facts: s => [['year', `${Math.round(M.stateYear(s.c))}`], ['railway', `${M.MEIJI.rail}`], ['Tomioka mill', `${M.MEIJI.tomioka}`], ['Yawata steel', `${M.MEIJI.yawata}`]] },
  russiastate: { text: `Russia: industry pushed from above after the serfs were freed (1861), and above all under Sergei Witte (${M.WITTE.from}–${M.WITTE.to}): tariffs, foreign loans, gold, railways.`, facts: () => [['gold standard', `${M.WITTE.gold}`], ['loans', 'mostly French']] },
  transsib: { text: `The Trans-Siberian Railway, from Moscow to Vladivostok: begun ${M.WITTE.transsib}, through by ${M.WITTE.through} (by way of Manchuria; the all-Russian route in 1916).`, facts: s => [['built (shown)', `${Math.round(100 * M.transsibU(M.stateYear(s.c)))}%`]] },
  statepins: { text: 'Mills, railways and steelworks the states built or ran.', facts: () => M.STATE_PINS.map(p => [p.name, `${p.y}`]) },
  investors: { text: 'Shareholders: many small investors pooling money in a company. With limited liability each could lose only what he put in.', facts: () => [['limited liability', `${F.limited} (Britain)`]] },
  exchange: { text: 'The stock exchange, where shares in companies and government bonds were bought and sold.', facts: () => [['London', `${F.lse}`], ['New York', `${F.nyse}`]] },
  gold: { text: 'The gold standard: banknotes convertible into a fixed weight of gold. By 1900 most industrial countries were on it.', facts: () => [['Britain', `${F.ukGold}`], ['Germany', `${F.deGold}`], ['United States', `${F.usGold}`]] },
  company: { text: 'The company: the shareholders’ capital builds and runs the factory; its profits are paid out as dividends.', facts: () => [['capital', 'from shareholders'], ['returns', 'dividends']] },
  market: { text: 'Goods to market: mass-produced, shipped at home and abroad, sold with brand names and advertising.', facts: () => [] },
  labmill: { text: 'A textile mill: long hours by the clock, women and children among the workers, smoke from the engine’s chimney. The smoke stops while the workers strike.', facts: s => [['mill', M.strikeOut(s.c) > 0.5 ? 'idle (strike)' : 'running']] },
  strikers: { text: 'Workers on strike: by stopping work together a union could press for higher wages and shorter hours.', facts: s => [['now', M.strikeOut(s.c) > 0.5 ? 'on strike' : 'at work'], ['TUC founded', `${L.tuc}`]] },
  hours: { text: 'The legal week of young people aged 13–18 in British textile mills under the Factory Acts. There was no limit for them before 1833.', facts: s => { const y = M.labYear(s.c), h = M.hoursAt(y); return [['year', `${Math.round(y)}`], ['legal week', h ? `${h} hours` : 'no limit']]; } },
  citymill: { text: 'The mill at the center: the city grew round the work, and its coal smoke hung over the houses.', facts: () => [] },
  terraces: { text: `Workers’ terraced houses, one for every ${n(M.CITY.perHouse * 1000)} people, crowding nearest the mill: back-to-backs, cellars and courts with shared privies and pumps.`, facts: s => [['year', `${Math.round(M.cityYear(s.c))}`], ['houses shown', `${Math.min(Math.floor(M.manchAt(M.cityYear(s.c)) / M.CITY.perHouse), Math.ceil(M.MANCH[2][1] / M.CITY.perHouse))}`]] },
  villas: { text: 'Middle-class villas at the edge of town, upwind of the smoke: the first suburbs.', facts: () => [['from about', `${M.CITY.villas}`]] },
  manchester: { text: 'Manchester’s population at the censuses of 1801, 1851 and 1901 (about), joined by straight lines.', facts: s => [['year', `${Math.round(M.cityYear(s.c))}`], ['people', `about ${Math.round(M.manchAt(M.cityYear(s.c)))},000`]] },
  timeline: { text: 'The period on one strip, 1750–1900. Red: political revolutions and new nations; blue: industry and technology; gray: reforms and reactions.', facts: s => { const y = M.timeYear(s.c), e = M.eventAt(y); return [['year', `${Math.round(y)}`], ['last', e ? `${e.y}: ${e.text}` : '—']]; } },
};
