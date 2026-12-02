// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const n = x => x.toLocaleString('en-US');
const yr = y => Math.floor(y);
const red = t => `<span style="color:var(--red)">${t}</span>`, blue = t => `<span style="color:var(--blue)">${t}</span>`;
const [CL, NO, TH] = M.ESTATES;
const rev = s => M.REV.find(e => e.short === s);
const war = k => M.WARS[k];
const N = M.NAPOLEON, H = M.HAITI, VI = M.VIENNA, SD = M.SAINT_DOMINGUE;
// the empire's map, in world units (europe map, 28 wide at ST.empire / ST.vienna): for the cameras
const geo = (X, lon, lat) => [X + (lon - 18) * 0.4667, 0, -(lat - 48.5) * 0.6975];
const gainOf = k => M.GAINS.find(g => g.key === k);
const minard = `about ${n(M.MARCH.out)}`;

export const PAGES = [
  {
    kicker: 'Unit 5', title: 'Conflict, Crisis, and Reaction', sub: 'in the late 18th century, c. 1648–1815',
    body: `
      <p class="lede">For a century after the Peace of Westphalia (${M.PERIOD.from}) Europe’s great powers fought over successions, borders and trade, and the costs of those wars strained even the richest kingdoms. In 1789 the strain broke France: a bankrupt monarchy summoned its estates, and the French Revolution set out to remake government, society and religion on the principles of the Enlightenment. Napoleon Bonaparte then carried its ideas, and French rule, across most of the continent, until a coalition of Europe’s powers defeated him and met at Vienna to put the old order back together.</p>
      <p>The unit has four big ideas. First, <b>commercial and imperial rivalry</b>, above all between Britain and France, drove a series of world wars fought in Europe and the colonies, from which Britain emerged as the greatest European power. Second, <b>the French Revolution</b> posed a fundamental challenge to Europe’s political and social order: it ended hereditary privilege, nationalized the church, executed a king and raised mass armies. Third, <b>Napoleon</b>, claiming to defend the Revolution’s ideals, imposed French control on much of Europe, which in time provoked nationalist resistance. Fourth, the age produced its own <b>reactions</b>: conservatism, the Congress of Vienna’s restoration, and Romanticism’s challenge to Enlightenment reason.</p>
      <p>The figure is Europe year by year from ${M.EMP.y0} to Waterloo: ${red('red')} France and the lands annexed to it, ruled from Paris; ${blue('blue')} the dependent states it set up (sister republics, kingdoms under Napoleon’s brothers and marshals, the Confederation of the Rhine, the Duchy of Warsaw); gray the states bound to France as allies after defeat. Today’s borders stand in for the old: a schematic of who held what when.</p>
      <table class="data">
        <tr><th>topic</th><th></th></tr>
        <tr><td>5.1</td><td>Contextualizing 18th-century states</td></tr>
        <tr><td>5.2</td><td>The rise of global markets</td></tr>
        <tr><td>5.3</td><td>Britain’s ascendency</td></tr>
        <tr><td>5.4</td><td>The French Revolution</td></tr>
        <tr><td>5.5</td><td>The French Revolution’s effects</td></tr>
        <tr><td>5.6</td><td>Napoleon’s rise, dominance, and defeat</td></tr>
        <tr><td>5.7</td><td>The Congress of Vienna</td></tr>
        <tr><td>5.8</td><td>Romanticism</td></tr>
        <tr><td>5.9</td><td>Continuity and change in 18th-century states</td></tr>
      </table>
      <p>Unit 5 is about ${M.PERIOD.examShare} of the AP exam.</p>`,
    cam: { target: geo(ST.empire, 10, 47.5), az: 0, el: 62, dist: 50 }, lit: 'empire', look: { nap: 0 }, scene: 'empire',
    fig: 'Napoleon’s Europe, 1789–1815',
  },
  {
    kicker: '5.1', title: 'Contextualizing 18th-Century States', sub: 'wars, debts and a society of orders',
    body: `
      <p class="lede">The crises of the late 1700s grew out of the European state system built after ${M.PERIOD.from}. Sovereign states, each answering to no higher authority, competed for territory, trade and prestige; the <b>balance of power</b> meant that when one grew too strong, the others combined against it. Keeping up in that competition meant ever larger armies and navies, and ever larger debts.</p>
      <p><b>Two models of sovereignty.</b> Absolute monarchs such as Louis XIV of France claimed to rule by divine right, without a parliament’s consent, and built standing armies and bureaucracies to do it. In Britain and the Dutch Republic, by contrast, constitutional government gave a parliament or estates control of taxation, which, by reassuring lenders, let those states borrow cheaply. Enlightened absolutists, such as Frederick II of Prussia, Catherine II of Russia and Joseph II of Austria, adopted reforms the philosophes urged while keeping their own power intact.</p>
      <p><b>Wars without end.</b> The great powers fought over who would inherit thrones (Spain in 1701, Austria in 1740), over colonies and trade, and over Poland, which Russia, Prussia and Austria partitioned out of existence in 1772, 1793 and 1795. The wars between Britain and France, fought on several continents, were the most costly of all (5.2, 5.3).</p>
      <p><b>The old regime’s society.</b> Most of Europe was still organized as a <b>society of orders</b>: people belonged by birth to legally defined estates with different rights and duties. In France the clergy formed the First Estate and the nobility the Second; everyone else, from rich bankers to landless laborers, made up the Third. The first two were largely exempt from the main direct tax, the taille, which fell on the Third Estate, above all on the peasants, who also owed dues to their lords and the tithe to the church.</p>
      <table class="data">
        <tr><th>France, about 1789 (estimates)</th><th>share of the people</th><th>share of the land</th><th>deputies in 1789</th></tr>
        ${M.ESTATES.map(e => `<tr><td>${e.name} (${e.who.split(':')[0]})</td><td>about ${e.pop}%</td><td>about ${e.land}%</td><td>about ${e.deputies}</td></tr>`).join('')}
      </table>
      <p>France had about ${M.FRANCE_POP} million people. Historians’ figures for the estates differ, but every estimate shows a tiny privileged minority holding a large share of the land and much of the power.</p>
      <p><b>New ideas and new pressures.</b> Enlightenment writers questioned privilege, divine right and the church’s authority, and a growing reading public in salons, coffeehouses and the press debated their ideas. A prosperous bourgeoisie resented being shut out of the honors and offices reserved for nobles. Meanwhile rising population pushed up food prices. These long-term pressures, joined to the short-term fiscal crisis of the 1780s, produced the French Revolution, and revolution, war and rebellion would show the <b>emotional power of mass politics and nationalism</b>.</p>
      <p>The figure is France on the eve of 1789: a pawn for every half percent of the people (${blue('blue')} the clergy, gray the nobles, ${red('red')} the Third Estate), the land each estate owned, and their deputies in the Estates-General, where voting by order gave each estate one vote. Then the Third Estate, joined by many clergy, walks out to form the National Assembly.</p>`,
    cam: { target: [ST.estates, 0.6, 0.3], az: 0, el: 34, dist: 40 }, lit: 'third_people', look: {}, scene: 'estates',
    fig: 'France’s three estates, 1789',
  },
  {
    kicker: '5.2', title: 'The Rise of Global Markets', sub: 'sugar, slaves, spices and the sea powers',
    body: `
      <p class="lede">In the 1600s and 1700s the expansion of European commerce bound the world into one economic network. The sea powers, first Portugal and Spain, then the Dutch Republic, Britain and France, competed for the profits of long-distance trade, and their commercial rivalries shaped their diplomacy and their wars.</p>
      <p><b>Mercantilism.</b> States believed that the world’s wealth was limited and that a nation grew rich by selling more than it bought. Colonies were to supply raw materials and buy the mother country’s manufactures; foreign ships were to be shut out. England’s <b>Navigation Act</b> of ${M.BRITAIN.navAct} required goods entering England or its colonies to be carried in English ships (or those of the producing country), a direct blow at the Dutch carrying trade, and led to three <b>Anglo-Dutch Wars</b> (1652–1654, 1665–1667, 1672–1674). In 1664 the English seized New Amsterdam, which became New York.</p>
      <p><b>Chartered companies.</b> Merchants pooled capital in joint-stock companies with royal or state charters and monopolies: the English East India Company (1600) and the Dutch East India Company (VOC, 1602), the most powerful of them, which had its own fleets and armies and could make war and treaties in Asia.</p>
      <p><b>The Atlantic economy.</b> The plantation colonies of the Caribbean and Brazil grew sugar, and later tobacco, coffee, indigo and cotton, with enslaved African labor. Ships carried European manufactures and guns to West Africa, enslaved people across the Atlantic (the Middle Passage), and plantation goods back to Europe: the <b>triangular trade</b>. About ${M.SLAVE_TRADE.embarked} million Africans were forced aboard slave ships between ${M.SLAVE_TRADE.from} and ${M.SLAVE_TRADE.to}, and the 1700s were the trade’s busiest century; Britain was its largest carrier. At the Peace of Utrecht (1713) Britain won the <b>asiento</b>, the right to supply enslaved Africans to Spain’s colonies, for ${M.BRITAIN.asientoYears} years. French Saint-Domingue became the richest colony in the world.</p>
      <p><b>Rivalry in Asia.</b> The Portuguese had come first, to Goa and Malacca; the Dutch took Malacca (1641) and Ceylon (1658) from them and, from Batavia on Java (founded 1619), built control of the spice islands that became the Dutch East Indies. The British and French East India companies competed in India; after Robert Clive’s victory at Plassey (1757), the British company took control of Bengal and its revenues (1765), and by the early 1800s it ruled or dominated most of India. Portuguese, Dutch, French and British rivalries thus ended in <b>British domination in India and Dutch control of the East Indies</b>.</p>
      <table class="data">
        <tr><th>trade</th><th>route</th></tr>
        ${M.ROUTES.map(r => `<tr><td>${r.short}</td><td>${r.name.split(': ')[1] || r.name.split('Company: ')[1] || r.name}</td></tr>`).join('')}
      </table>
      <p><b>Consumers and capital.</b> Sugar, tea, coffee, tobacco and Indian cotton cloth went from luxuries to everyday goods for many Europeans. Port cities such as Liverpool, Nantes, Bordeaux and Amsterdam grew rich, and commercial profits fed banking and, later, industry.</p>
      <p>The figure is the world from ${M.GLOBE.y0} to ${M.GLOBE.y1}, the colonies of each sea power rising as they are won and sinking as they are lost: ${red('red')} Britain, ${blue('blue')} France, gray the Dutch; the routes of the trade run across it, a ship riding each.</p>`,
    cam: { target: [ST.globe - 1.5, 0, 0.6], az: 0, el: 70, dist: 80 }, lit: 'rt_tri_brit', look: { trade: 1, rival: 0 }, scene: 'globe',
    fig: 'The sea powers’ trade',
  },
  {
    kicker: '5.3', title: 'Britain’s Ascendency', sub: 'the second Hundred Years’ War, 1689–1815',
    body: `
      <p class="lede">From ${M.BRITAIN.hundredYears[0]} to ${M.BRITAIN.hundredYears[1]} Britain and France fought seven major wars, so many that historians call the era a “second Hundred Years’ War.” Their rivalry produced world wars fought both in Europe and in the colonies, and it ended with Britain supplanting France as the greatest European power.</p>
      <table class="data">
        <tr><th>war</th><th>peace</th><th>what changed</th></tr>
        ${M.WARS.map(w => `<tr><td>${w.name}, ${w.a}–${w.b}</td><td>${w.peace}</td><td>${w.moved}</td></tr>`).join('')}
      </table>
      <p><b>The Seven Years’ War</b> (${war(3).a}–${war(3).b}) was the decisive round. Fought in Europe (where Prussia, Britain’s ally, survived against Austria, France and Russia), in North America (where it began as the French and Indian War) and in India, it ended in a British triumph. By the Treaty of Paris (1763) France gave Canada and all its lands east of the Mississippi to Britain and Louisiana west of it to Spain; in India it kept only unfortified trading posts.</p>
      <p><b>France’s revenge, and its price.</b> To weaken Britain, France backed the <b>American Revolution</b>, joining the war in 1778; at Yorktown (1781) a French fleet and army helped force the British surrender. The United States won independence (1783), but France gained little, and the war cost it ${M.CRISIS.americanWar}, paid for with loans. By 1788 servicing the debt took ${M.CRISIS.debtShare} of the royal budget: the fiscal crisis that led directly to 1789.</p>
      <p><b>Why Britain won.</b></p>
      <table class="data">
        <tr><th>advantage</th><th>Britain</th><th>France</th></tr>
        <tr><td>money</td><td>a “financial revolution”: the Bank of England (${M.BRITAIN.bank}) and a national debt backed by Parliament’s taxes, so loans were cheap</td><td>a tax system riddled with exemptions; the crown borrowed dearly and defaulted</td></tr>
        <tr><td>the sea</td><td>an island, needing no great army; the strongest navy</td><td>a land power that had to fight on its borders and at sea at once</td></tr>
        <tr><td>commerce</td><td>a growing trade and, from the late 1700s, industry to tax</td><td>a large economy, but more of it on the land</td></tr>
        <tr><td>allies</td><td>paid subsidies to continental allies (Prussia, Austria) to fight France in Europe</td><td>often faced coalitions</td></tr>
      </table>
      <p>In ${M.BRITAIN.union} England and Scotland united as Great Britain (and with Ireland in ${M.BRITAIN.union2}). In the wars against Revolutionary and Napoleonic France Britain was the one great power that fought almost throughout; Nelson’s victories at the Nile (1798) and Trafalgar (1805) kept command of the sea, and British money paid for coalition after coalition. By 1815 Britain held the world’s largest empire and, with the start of its Industrial Revolution, the strongest economy.</p>
      <p>The figure is the same world map with the battles of the rivalry as pins, each rising in its year: ${red('red')} a British victory, ${blue('blue')} a French or French-allied one. Watch New France turn red in ${war(3).b}, and the thirteen colonies leave the map in 1783.</p>`,
    cam: { target: [ST.globe - 3, 0, -1.2], az: 0, el: 70, dist: 70 }, lit: 'col_brit', look: { trade: 0, rival: 1 }, scene: 'globe',
    fig: 'Britain against France, 1650–1815',
  },
  {
    kicker: '5.4', title: 'The French Revolution', sub: 'from the Estates-General to Brumaire, 1789–1799',
    body: `
      <p class="lede">The French Revolution resulted from long-term social and political causes and Enlightenment ideas, set off by short-term fiscal and economic crises. In ten years it moved from a constitutional monarchy to a radical republic and the Terror, then back to a narrower regime that ended in a general’s coup.</p>
      <p><b>Causes.</b> Long-term: a society of privileged orders (5.1), the grievances of peasants burdened by taxes, dues and tithes, and of bourgeois shut out of honors; Enlightenment ideas of natural rights and popular sovereignty. Short-term: the crown’s debt, swollen by French involvement in the American Revolution; nobles who refused new taxes (the Assembly of Notables, ${M.CRISIS.notables}); and the bad harvest of 1788, which sent bread prices to their highest in decades in the summer of 1789.</p>
      <p><b>The liberal (moderate) phase, 1789–1792.</b> The Estates-General met at Versailles on 5 May 1789. When the privileged orders insisted on voting by estate, the Third Estate declared itself the <b>National Assembly</b> (17 June) and swore the <b>Tennis Court Oath</b> not to disband until France had a constitution. Parisians stormed the Bastille (14 July); in the countryside the “Great Fear” led peasants to burn manor records. On the night of 4 August the Assembly abolished feudal dues and hereditary privileges, and on 26 August it issued the <b>Declaration of the Rights of Man and of the Citizen</b>: equality before the law, popular sovereignty, freedom of speech and religion. It then seized and sold church lands, nationalized the church by the <b>Civil Constitution of the Clergy</b> (1790), which made priests elected state employees, replaced the old provinces with ${M.DEPARTMENTS} <b>departments</b>, and wrote the <b>Constitution of 1791</b>: a constitutional monarchy with an elected Legislative Assembly and a vote limited to men who paid a set amount of tax.</p>
      <p><b>The radical phase, 1792–1794.</b> War with Austria and Prussia (April 1792) and the king’s attempted flight to Varennes (1791) destroyed trust in the monarchy. A Paris crowd stormed the Tuileries (10 August 1792); the new National Convention, elected by all adult men, declared a republic, and Louis XVI was guillotined (21 January 1793). The <b>Jacobins</b>, led by Maximilien Robespierre with Georges Danton and the journalist Jean-Paul Marat, purged their Girondin rivals. The <b>Committee of Public Safety</b> answered war abroad and revolt at home (the Vendée, the federalist cities) with the <b>Reign of Terror</b>: the Law of Suspects, revolutionary tribunals, the guillotine. It <b>fixed prices and wages</b> (the General Maximum) and pursued <b>de-Christianization</b>: a new calendar dated from the republic, churches closed, a cult of Reason. The <b>levée en masse</b> (August 1793) conscripted the nation: every unmarried man aged ${M.LEVEE.ages[0]} to ${M.LEVEE.ages[1]} was called up. These mass armies sought to carry the Revolution’s changes to the rest of Europe. In February 1794 the Convention abolished slavery in the colonies.</p>
      <table class="data">
        <tr><th>the Terror’s ${n(M.GREER.total)} death sentences, by class</th><th>%</th></tr>
        ${M.GREER.rows.map(([k, v]) => `<tr><td>${k}</td><td>${v}</td></tr>`).join('')}
      </table>
      <p>(Donald Greer, 1935; the official sentences only, not the many who died in prison or in the civil war in the Vendée. The rest are of unknown class.) Most of the Terror’s victims were commoners, not nobles or priests.</p>
      <p><b>Thermidor and the Directory, 1794–1799.</b> When the Terror turned on Danton and even its own supporters, the Convention overthrew Robespierre on 9 Thermidor (27 July 1794) and guillotined him the next day. A new constitution set up the <b>Directory</b> (1795), a five-man executive and a legislature elected by property owners. Weak, corrupt and dependent on the army, it fell to Napoleon’s coup of 18 Brumaire (9 November 1799).</p>
      <p><b>Women in the Revolution.</b> Women enthusiastically took part in the early phases: market women led the <b>October March on Versailles</b> (5–6 October 1789) that brought the royal family to Paris. <b>Olympe de Gouges</b> answered the Rights of Man with her Declaration of the Rights of Woman and the Female Citizen (1791). The <b>Society of Revolutionary Republican Women</b> (1793) demanded the right to bear arms. Divorce was legalized (1792) and daughters given equal inheritance; but in October 1793 the Convention banned women’s political clubs, de Gouges was guillotined, and citizenship in the republic was restricted to men.</p>
      <p>The figure is the decade on one strip: ${blue('blue')} the liberal phase, ${red('red')} the radical republic and the Terror, gray Thermidor and the Directory; acts of the assemblies rise above the line, the crowds, the women and the war hang below it. Beside it the guillotine’s blade falls with each of four executions: the king, the queen, Danton and Robespierre.</p>`,
    cam: { target: [ST.terror + 0.6, 1.2, 0], az: 0, el: 12, dist: 66 }, lit: 'revstrip', look: {}, scene: 'terror',
    fig: 'The Revolution, 1789–1799',
  },
  {
    kicker: '5.5', title: 'The French Revolution’s Effects', sub: 'Haiti, and the argument over the Revolution',
    body: `
      <p class="lede">The Revolution’s ideals spread far beyond France. Many were inspired by its emphasis on equality and human rights; others condemned its violence and its disregard for traditional authority. In the Caribbean its ideals inspired the most successful slave revolt in history.</p>
      <p><b>Haiti.</b> Saint-Domingue, France’s richest colony, produced much of Europe’s sugar and coffee. In 1789 it held about ${n(SD.enslaved)} enslaved people, about ${n(SD.white)} whites and about ${n(SD.free)} free people of color (estimates vary). Free people of color demanded the equal rights the Rights of Man promised; in August ${yr(H.revolt)} the enslaved rose in revolt. <b>Toussaint L’Ouverture</b>, a formerly enslaved man, became the revolution’s leading general; France abolished slavery in its colonies in ${yr(H.abolition)}, and Toussaint governed the colony. When Napoleon sent an army under his brother-in-law Leclerc (${yr(H.leclerc)}) to restore French control, Toussaint was seized and died in a French prison (${yr(H.toussaintDied)}); yellow fever and the resistance led by Jean-Jacques Dessalines destroyed the French army. On 1 January ${yr(H.independence)} Dessalines declared the independent nation of <b>Haiti</b>, the first state founded by formerly enslaved people.</p>
      <p><b>The argument in print.</b> The Revolution set off a war of books that founded modern political ideologies:</p>
      <table class="data">
        <tr><th>year</th><th>author, work</th><th>argument</th></tr>
        ${M.DEBATE.map(b => `<tr><td>${yr(b.y)}</td><td>${b.who}, <i>${b.title}</i></td><td>${b.side ? red('for') : blue('against')}: ${b.idea}</td></tr>`).join('')}
      </table>
      <p><b>Edmund Burke</b>, a British Whig who had defended the American colonists, warned in his <i>Reflections</i> (1790), before the Terror, that a revolution built on abstract rights and contempt for inherited institutions would end in violence and dictatorship. Society, he argued, is a partnership between the dead, the living and the unborn, and should be reformed slowly, not torn down. His book became the founding text of modern <b>conservatism</b>. <b>Thomas Paine</b> replied in <i>Rights of Man</i> that no generation can bind the next, and <b>Mary Wollstonecraft</b> answered Burke and then extended the argument to women. On the continent, <b>Joseph de Maistre</b> saw the Revolution as divine punishment and called for throne and altar to be restored.</p>
      <p><b>Inspiration and repression.</b> Radicals in Britain, Ireland and the German and Italian states formed clubs and corresponded with Paris; the United Irishmen rose in 1798 with French help. Governments answered with repression: Britain suspended habeas corpus (1794) and banned seditious meetings (1795). The Revolution’s armies set up sister republics in the Netherlands, Switzerland and Italy, which spread its laws and its ideals, but also its taxes and requisitions.</p>
      <p>The figure is the argument as two stacks of books, each dropping in its year: ${red('red')} the Revolution’s friends, ${blue('blue')} its critics, the tricolour between them. In ${yr(H.flag)} Haiti’s flag rises behind it, by tradition the tricolour with the white torn out.</p>`,
    cam: { target: [ST.debate, 1.4, 0], az: 0, el: 16, dist: 29 }, lit: 'burke', look: {}, scene: 'debate',
    fig: 'The Revolution’s friends and critics',
  },
  {
    kicker: '5.6', title: 'Napoleon’s Rise, Dominance, and Defeat', sub: 'the Revolution’s heir, Europe’s master, and his fall',
    body: `
      <p class="lede">Napoleon Bonaparte, a Corsican artillery officer who rose in the revolutionary wars, seized power in ${yr(N.brumaire)} and ruled France until 1815. He undertook enduring domestic reforms while curtailing rights behind a façade of representative institutions, and his armies spread the Revolution’s ideals across Europe, until his empire provoked the nationalism that helped destroy it.</p>
      <p><b>Rise.</b> Napoleon made his name retaking Toulon (1793), conquering northern Italy (1796–1797) and invading Egypt (1798). In the coup of 18 Brumaire (9 November 1799) he made himself First Consul; plebiscites approved his constitution, made him consul for life (${N.plebiscite}) and emperor: he crowned himself in Notre-Dame on 2 December 1804.</p>
      <table class="data">
        <tr><th>reform</th><th>what it did</th></tr>
        <tr><td>the Civil Code (${yr(N.code)})</td><td>one law for all France: equality before the law, property rights, the end of feudal privilege, freedom of religion; also a husband’s authority over his wife and a father’s over his children</td></tr>
        <tr><td>the Concordat (${yr(N.concordat)})</td><td>peace with the pope: Catholicism recognized as the religion of most of the French; the church’s lands stayed sold; the state named the bishops</td></tr>
        <tr><td>careers open to talent</td><td>promotion by merit, not birth, in the army and the state; the Legion of Honor (1802)</td></tr>
        <tr><td>education</td><td>state secondary schools (lycées, 1802) to train officers and officials</td></tr>
        <tr><td>a centralized bureaucracy</td><td>prefects, named in Paris, ran every department; the Bank of France (1800) steadied the money</td></tr>
      </table>
      <p><b>Rights curtailed.</b> Napoleon kept elected assemblies with little power and ruled by plebiscite, which gave dictatorship the look of popular consent. A <b>secret police</b> under Joseph Fouché watched opponents; <b>censorship</b> closed most Paris newspapers and controlled the rest; the Code <b>limited women’s rights</b>, making wives legally subordinate to their husbands. He restored slavery in the colonies (1802).</p>
      <p><b>Dominance.</b> New military methods, mass conscript armies split into self-sufficient corps that moved fast and concentrated for battle, massed artillery and promotion by merit, let him crush coalition after coalition: Austria and Russia at Austerlitz (1805), Prussia at Jena (1806), Russia at Friedland (1807), Austria again at Wagram (1809). He dissolved the Holy Roman Empire (1806) and organized the German states in the Confederation of the Rhine, put his brothers on the thrones of Holland, Naples, Westphalia and Spain, and set up the Duchy of Warsaw. Wherever he ruled he abolished feudal privilege and introduced the Code, spreading the Revolution’s ideals across Europe. But at sea Britain won at Trafalgar (1805), and his <b>Continental System</b> (the Berlin Decree, ${yr(N.berlin)}), which barred British goods from Europe, hurt Europe’s own trade more than Britain’s.</p>
      <p><b>Nationalist responses.</b> French rule, taxes and conscription provoked resistance. In <b>Spain</b>, from the Madrid rising of 2 May 1808, guerrilla war tied down hundreds of thousands of French troops, while a British army under Wellington fought in Portugal and Spain. In the <b>German states</b> Johann Gottlieb Fichte’s <i>Addresses to the German Nation</i> (1807–1808) and student and patriotic societies called for a German nation; Prussia’s reformers freed the serfs (1807) and rebuilt the army. In <b>Russia</b> (1812) the army retreated and the land was laid waste before the invader (a <b>scorched-earth policy</b>); Moscow burned. Of ${minard} men of the Grande Armée who crossed the Niemen, about ${n(M.MARCH.moscow)} reached Moscow and about ${n(M.MARCH.home)} came back across it (Charles Minard’s figures).</p>
      <p><b>Defeat.</b> A coalition of Russia, Prussia, Austria, Britain and Sweden beat Napoleon at Leipzig, the “Battle of the Nations” (October 1813), and took Paris. He abdicated (April 1814) and was exiled to Elba, escaped for the <b>Hundred Days</b>, and was beaten at <b>Waterloo</b> (18 June 1815) by Wellington and the Prussian Blücher. He died a prisoner on St. Helena in ${N.died}.</p>
      <p>The figure is the empire map again, now with Napoleon’s battles as pins (${red('red')} his victories, ${blue('blue')} his defeats) and, in 1812, the march to Moscow and back, the army shrinking with Minard’s numbers.</p>`,
    cam: { target: geo(ST.empire, 17, 49), az: 0, el: 60, dist: 60 }, lit: 'battles', look: { nap: 1 }, scene: 'empire',
    fig: 'Napoleon’s battles and the march on Moscow',
  },
  {
    kicker: '5.7', title: 'The Congress of Vienna', sub: 'balance, legitimacy and containment, 1814–1815',
    body: `
      <p class="lede">After the defeat of Napoleon by a coalition of European powers, the Congress of Vienna (1814–1815) attempted to restore the balance of power in Europe and to contain the danger of revolutionary or nationalistic upheavals in the future.</p>
      <p><b>The peacemakers.</b> The Austrian foreign minister Prince Klemens von <b>Metternich</b> presided; Britain sent Viscount <b>Castlereagh</b>, Russia’s Tsar <b>Alexander I</b> came himself, Prussia sent Prince Hardenberg, and the defeated French were represented by <b>Talleyrand</b>, who won France a seat among the powers. The Congress met from September 1814; its Final Act was signed on 9 June 1815, nine days before Waterloo.</p>
      <p><b>Principles.</b> <b>Balance of power</b>: no single state should dominate the continent again, so the great powers were compensated with territory in rough balance. <b>Containment of France</b>: France was ringed by stronger neighbors, a kingdom of the Netherlands to the north, Prussia on the Rhine, Piedmont-Sardinia to the southeast. <b>Legitimacy</b>: the rightful dynasties overthrown by the Revolution and Napoleon were restored, the Bourbons in France, Spain and Naples, the pope in Rome.</p>
      <table class="data">
        <tr><th>power</th><th>gained</th></tr>
        ${M.GAINS.map(g => `<tr><td>${g.who}</td><td>${g.what}</td></tr>`).join('')}
        <tr><td>Britain</td><td>no land in Europe, but bases: Malta, the Ionian Islands (a protectorate), Heligoland, the Cape Colony, Ceylon</td></tr>
      </table>
      <p><b>France</b> was treated leniently at first: the first Treaty of Paris (1814) left it its borders of 1792. After the Hundred Days the second (November 1815) cut it back to its borders of 1790, imposed an indemnity of ${VI.indemnity} million francs and an allied occupation of up to ${VI.occupationYears} years (it ended in ${VI.aixla}). Louis XVIII, Louis XVI’s brother, reigned under a charter that kept a parliament and many of the Revolution’s civil gains.</p>
      <p>The Holy Roman Empire was not restored: in its place a <b>German Confederation</b> of ${VI.confed} states, under Austria’s presidency, loosely joined the German lands. Nationalist hopes were ignored: Poles were divided again, Italians left under Austrian rule or influence, and Belgians joined to the Dutch (they revolted in 1830).</p>
      <p><b>The Concert of Europe.</b> To keep the settlement, Britain, Russia, Austria and Prussia renewed their alliance in the <b>Quadruple Alliance</b> (20 November 1815) and agreed to meet in congresses; France joined in ${VI.aixla}. Alexander’s <b>Holy Alliance</b> (September 1815) bound Russia, Austria and Prussia to rule by Christian principles. In practice the conservative powers used the Concert to put down liberal and nationalist movements, as Metternich did with the Carlsbad Decrees (${VI.carlsbad}), which censored the German press and universities. Britain withdrew from intervention, and the system weakened; but no general European war broke out for a century, and none among the great powers until the Crimean War (1853).</p>
      <p>The figure is the map of 1815 built gain by gain: ${blue('blue')} France within its 1790 borders, ${red('red')} what each victor gained, gray the great powers’ own lands; then Britain’s bases rise, and last the restored dynasties’ capitals.</p>`,
    cam: { target: geo(ST.vienna, 12, 49), az: 0, el: 62, dist: 50 }, lit: 'g_prussia', look: {}, scene: 'vienna',
    fig: 'The map of 1815',
  },
  {
    kicker: '5.8', title: 'Romanticism', sub: 'feeling against reason; faith revived',
    body: `
      <p class="lede">While Enlightenment values dominated European ideas and culture, they were challenged in the late 1700s and early 1800s by a revival of the public expression of emotion and feeling. Romanticism emerged as a challenge to Enlightenment rationality, and religious revival grew alongside it.</p>
      <p><b>Rousseau</b> led the way. An Enlightenment writer himself, he questioned exclusive reliance on reason and emphasized the role of the emotions, and of nature, in the moral improvement of self and society. His novel <i>Julie</i> (1761) made sentiment fashionable, and <i>Émile</i> (1762) urged that children be educated by experience of nature rather than by rote learning.</p>
      <p><b>The Romantic movement</b> valued:</p>
      <table class="data">
        <tr><th>the Enlightenment</th><th>Romanticism</th></tr>
        <tr><td>reason, logic, science</td><td>emotion, intuition, imagination</td></tr>
        <tr><td>nature as an orderly machine, to be understood</td><td>nature as wild, sublime, a source of spiritual feeling</td></tr>
        <tr><td>universal laws for all people</td><td>the unique individual, the creative genius</td></tr>
        <tr><td>the classical past; progress</td><td>the Middle Ages, folk traditions, the nation’s past</td></tr>
        <tr><td>religion judged by reason (deism, skepticism)</td><td>faith and religious feeling</td></tr>
      </table>
      <table class="data">
        <tr><th>year</th><th>who</th><th>what</th></tr>
        ${M.ROMANTIC.map(r => `<tr><td>${r.y}</td><td>${r.who}</td><td>${r.what}</td></tr>`).join('')}
      </table>
      <p>Goethe’s <i>Werther</i>, the story of a young man destroyed by passion, swept Europe. The English poets Wordsworth and Coleridge found truth in nature and ordinary speech; German writers collected folk tales (the Brothers Grimm, from 1812) as the spirit of the people. Painters such as Friedrich showed the lone individual before overwhelming nature; Goya painted the horror of war.</p>
      <p><b>Religious revival.</b> Consistent with the Romantic Movement, religious revival swept Europe. In England <b>John Wesley</b>, an Anglican priest, felt his heart “strangely warmed” at a meeting in Aldersgate Street (${M.WESLEY.aldersgate}) and from ${M.WESLEY.fieldPreaching} preached in the open air to crowds of miners and laborers. His <b>Methodism</b> stressed personal conversion, emotional faith and disciplined living, and spread among the working poor; it separated from the Church of England after his death (${M.WESLEY.died}). In the German lands Pietism emphasized inner devotion; after the Revolution, a Catholic revival followed, voiced by Chateaubriand’s <i>Genius of Christianity</i>.</p>
      <p><b>The emotional power of mass politics.</b> Revolution, war and rebellion showed what feeling could move: the revolutionary festivals, the <i>Marseillaise</i> (1792), the levée en masse, and the patriotic risings against Napoleon in Spain and the German states. Romantic writers would make the nation, its language and its history objects of passion, and Romantic nationalism would shape the century after 1815.</p>
      <p>The figure sets reason against feeling: on one side the formal garden of the Enlightenment (${blue('blue')}), geometry imposed on nature; on the other the sublime, crags, drifting fog and a lone wanderer (${red('red')}) on the highest peak, a Gothic ruin, and a crowd gathered round a field preacher.</p>`,
    cam: { target: [ST.roman - 0.3, 1.2, 0.3], az: 0, el: 22, dist: 42 }, lit: 'wanderer', look: {}, scene: 'roman',
    fig: 'Reason and feeling',
  },
  {
    kicker: '5.9', title: 'Continuity and Change in 18th-Century States', sub: 'what the age of revolution changed, and what it did not',
    body: `
      <p class="lede">Between ${M.PERIOD.from} and ${M.PERIOD.to} developments and challenges to the political order produced deep change, but much of the old order survived, and some of it was deliberately restored.</p>
      <table class="data">
        <tr><th></th><th>changed</th><th>continued</th></tr>
        <tr><td>sovereignty</td><td>the idea of popular sovereignty and written constitutions; republics in France and its sister states</td><td>monarchy restored in France, Spain and Naples; absolutism in Russia, Austria and Prussia</td></tr>
        <tr><td>society</td><td>hereditary privilege and feudal dues abolished in France and many lands Napoleon ruled; careers open to talent; equality before the law (the Code)</td><td>nobles kept land and status across Europe; serfdom in Russia; women still excluded from citizenship</td></tr>
        <tr><td>religion</td><td>the church’s lands sold; religious toleration; the state controlled the clergy (Concordat)</td><td>Catholicism remained the faith of most of France; revival (Methodism, Pietism, a Catholic revival)</td></tr>
        <tr><td>the state system</td><td>the Holy Roman Empire gone; mass conscript armies; a Concert of great powers</td><td>the balance of power, restored at Vienna</td></tr>
        <tr><td>the world</td><td>Britain the leading power; Haiti independent; British rule in India</td><td>Atlantic slavery outside Haiti; mercantile empires and their rivalry</td></tr>
        <tr><td>ideas</td><td>conservatism (Burke), liberalism and nationalism as political forces; Romanticism</td><td>the Enlightenment’s faith in reason and rights still dominant</td></tr>
      </table>
      <p><b>Causation.</b> Commercial rivalry produced the wars (5.2, 5.3); their cost, joined to the old regime’s inequalities and Enlightenment ideas, produced the Revolution (5.1, 5.4); the Revolution’s wars produced Napoleon, whose conquests spread its reforms and provoked nationalism (5.6); his defeat produced the Vienna settlement (5.7). Each development set off a reaction: Burke against the Revolution, the Concert against revolution in general, Romanticism against the rule of reason.</p>
      <p><b>Writing about it.</b> A strong argument names the extent of change: for example, “Although the Congress of Vienna restored legitimate monarchs and the balance of power, the French Revolution permanently changed European politics by making popular sovereignty, legal equality and nationalism forces that the restored order could suppress but not remove.” Support it with specific evidence: the Code’s survival under Louis XVIII, the revolutions of 1820 and 1830, the Belgian revolt.</p>
      <p>The figure is the whole period on one strip: ${red('red')} wars and revolutions above the line, ${blue('blue')} the treaties and settlements that tried to contain them below.</p>`,
    cam: { target: [ST.long - 1.8, 0.8, 0], az: 0, el: 12, dist: 66 }, lit: 'longstrip', look: {}, scene: 'long',
    fig: 'Crisis and reaction, 1648–1815',
  },
];

const debPlate = b => ({ text: `${b.who}, <i>${b.title}</i> (${yr(b.y)}): ${b.idea}.`, facts: () => [['published', `${yr(b.y)}`], ['side', b.side ? 'for the Revolution' : 'against it']] });
const estPlate = (e, what) => ({ text: `${e.name}: ${e.who}. ${what}`, facts: () => [['people', `about ${e.pop}%`], ['land', `about ${e.land}%`], ['deputies, 1789', `about ${e.deputies}`]] });
const routePlate = r => ({ text: `${r.name}.`, facts: () => [['power', { brit: 'Britain', fr: 'France', dutch: 'the Dutch Republic' }[r.kind]]] });
const colPlate = k => ({ text: { brit: 'Britain and its colonies, rising as each is won (Jamaica and the Caribbean islands are too small for the map’s tiles).', fr: 'France and its colonies: New France and Louisiana until the 1760s, Saint-Domingue until 1804, Senegal, Guiana; south India under Dupleix’s sway, 1749–1761.', dutch: 'The Dutch Republic and its colonies: the East Indies, Ceylon to 1796, the Cape to 1806, Suriname, New Netherland to 1664.' }[k],
  facts: s => { const y = M.globeYear(s.c), r = M.overNow(y); return [['year', `${yr(y)}`], ['last change', r ? `${yr(r.y)}: ${r.o.name} → ${r.k ? { brit: 'Britain', fr: 'France', dutch: 'the Dutch' }[r.k] : 'lost'}` : '—']]; } });
const gainPlate = g => ({ text: `${g.who} gained ${g.what}.`, facts: () => [['gainer', g.who]] });
const empFacts = k => s => { const y = M.empYear(s.c), e = M.empEvent(y); return [['year', `${yr(y)}`], ['latest', e ? e.text : '—']]; };

export const PLATES = {
  empire: { text: 'France and the lands annexed to it and ruled from Paris: Belgium and the Rhine’s left bank (1795–1797), Piedmont, Genoa, Tuscany and Rome, Holland and the North Sea coast (1810), Illyria and, from 1812, Catalonia.', facts: empFacts('emp') },
  satellites: { text: 'The dependent states: the sister republics of the 1790s (Batavian, Helvetic, Cisalpine, Ligurian, Roman), then kingdoms under Napoleon’s family (Holland, Naples, Westphalia, Spain), the Kingdom of Italy, the Confederation of the Rhine and the Duchy of Warsaw.', facts: empFacts('sat') },
  allies: { text: 'States bound to France as allies after defeat or by treaty: Prussia after Tilsit (1807), Austria after Napoleon married Marie-Louise (1810), Denmark-Norway after Britain bombarded Copenhagen (1807). Russia was France’s ally from Tilsit until 1812, shown here as it stayed: unconquered.', facts: empFacts('ally') },
  battles: { text: 'Napoleon’s battles, each pin rising in its year: red a French victory, blue a defeat or a rising against France.', facts: () => M.BATTLES.map(b => [`${b.name} ${yr(b.y)}`, b.text]) },
  march: { text: `The march on Moscow, 1812: the Grande Armée crossed the Niemen on 24 June, reached Moscow on 14 September and left on 19 October. Charles Minard’s famous chart (1869) counts ${minard} men at the start, about ${n(M.MARCH.moscow)} at Moscow and about ${n(M.MARCH.home)} at the end.`, facts: s => { const y = M.empYear(s.c); return [['year', `${yr(y)}`], ['men (Minard)', M.marchOn(y) ? `about ${n(Math.round(M.marchMen(y) / 1000) * 1000)}` : '—']]; } },
  clergy_people: estPlate(CL, 'Bishops and abbots were usually nobles; parish priests often shared the Third Estate’s grievances.'),
  nobles_people: estPlate(NO, 'Old “nobles of the sword” and newer “nobles of the robe” who had bought offices; exempt from the taille.'),
  third_people: estPlate(TH, 'From bankers and lawyers to peasants and laborers: it paid most of the taxes.'),
  land: { text: 'The share of France’s land each estate owned (estimates). Peasants owned much of the rest, in small plots, and still owed dues to their lords.', facts: () => M.ESTATES.map(e => [e.name, `about ${e.land}%`]) },
  clergy_deputies: estPlate(CL, 'In 1789 its deputies were mostly parish priests, and on 19 June most voted to join the Third Estate.'),
  nobles_deputies: estPlate(NO, 'Most of its deputies opposed voting by head; a liberal minority joined the National Assembly on 25 June.'),
  third_deputies: estPlate(TH, 'The king doubled its deputies (December 1788) but at first kept voting by estate, which made the doubling meaningless.'),
  assembly: { text: 'On 17 June 1789 the Third Estate declared itself the National Assembly, claiming to speak for the nation; locked out of its hall, it swore the Tennis Court Oath on 20 June.', facts: () => [['declared', '17 June 1789'], ['oath', '20 June 1789']] },
  vote: { text: 'Voting by order gave each estate one vote, so the clergy and nobles could outvote the Third Estate two to one; voting by head would have given the Third Estate, with its doubled deputies, about half the votes.', facts: s => [['now', { people: 'the people', land: 'the land', seat: 'the deputies take their seats', order: 'voting by order: 2 to 1', assembly: 'the National Assembly', back: '—' }[M.estPhase(s.c)]]] },
  ...Object.fromEntries(['brit', 'fr', 'dutch'].map(k => [`col_${k}`, colPlate(k)])),
  ...Object.fromEntries(M.ROUTES.map(r => [`rt_${r.key}`, routePlate(r)])),
  ports: { text: 'The ports of the trade: Europe’s slave-trading and sugar ports, the West African coast, the sugar islands, and the companies’ Asian bases.', facts: () => M.PORTS.map(p => [p.name, { brit: 'British', fr: 'French', dutch: 'Dutch' }[p.kind]]) },
  rivalpins: { text: 'Battles of the Anglo-French rivalry, each rising in its year: red a British win, blue a French or French-allied one.', facts: () => M.RIVAL_PINS.map(b => [`${b.name} ${yr(b.y)}`, b.text]) },
  revstrip: { text: 'The Revolution, 1789–1799, on one strip. Blue: the liberal phase; red: the radical republic and the Terror; gray: Thermidor and the Directory. Above the line, the acts of the assemblies and governments; below, the crowds, the women and the war.', facts: s => { const y = M.terrorYear(s.c), e = M.revNow(y), p = M.phaseAt(y); return [['date', `${yr(y)}`], ['phase', p ? p.name : 'before the Estates-General'], ['last', e ? e.text : '—']]; } },
  guillotine: { text: `The guillotine, adopted in April 1792 as a quick and equal death for every condemned person, whatever their rank. Under the Terror it carried out most of the ${n(M.GREER.total)} official death sentences.`, facts: s => [['blade', M.bladeDown(M.terrorYear(s.c)) > 0.5 ? 'down' : 'up'], ['first used', 'April 1792']] },
  ...Object.fromEntries(M.DEBATE.map(b => [b.key, debPlate(b)])),
  tricolour: { text: 'The tricolour, blue, white and red: the Revolution’s flag, France’s from 1794.', facts: () => [] },
  haiti: { text: `Haiti’s flag, adopted at Arcahaie on 18 May ${yr(H.flag)}; by tradition Dessalines made it by tearing the white out of the French tricolour. Haiti declared independence on 1 January ${yr(H.independence)}.`, facts: () => [['flag', `${yr(H.flag)}`], ['independence', `${yr(H.independence)}`]] },
  france1815: { text: `France after the second Treaty of Paris (November 1815): its borders of 1790, an indemnity of ${VI.indemnity} million francs, an allied army of occupation until ${VI.aixla}.`, facts: () => [['borders', '1790'], ['indemnity', `${VI.indemnity} million francs`]] },
  ...Object.fromEntries(M.GAINS.map(g => [`g_${g.key}`, gainPlate(g)])),
  powers: { text: 'The great powers’ own lands: Britain, Russia, Austria, Prussia. With France from 1818 they formed the Concert of Europe.', facts: () => [['Quadruple Alliance', '20 November 1815'], ['Holy Alliance', 'September 1815']] },
  bases: { text: 'Britain took no land in Europe, but bases that commanded the sea routes: Malta and the Ionian Islands in the Mediterranean, Heligoland in the North Sea, and beyond this map the Cape Colony and Ceylon on the way to India.', facts: () => M.BRIT_BASES.map(b => [b.name, 'British']) },
  restored: { text: 'Legitimacy: the dynasties the Revolution and Napoleon had overthrown, back on their thrones.', facts: () => M.RESTORED.map(r => [r.name, r.who]) },
  garden: { text: 'The formal garden, as at Versailles: clipped trees on a grid, straight paths. The Enlightenment’s nature: orderly, rational, mastered.', facts: () => [] },
  peaks: { text: 'The sublime: wild nature that overwhelms, inspiring awe and even terror. Romantic poets and painters sought it in the Alps and the Lake District.', facts: () => [] },
  wanderer: { text: 'A lone wanderer on the summit, as in Caspar David Friedrich’s Wanderer above the Sea of Fog (about 1818): the individual’s feeling before nature.', facts: () => [] },
  fog: { text: 'Fog drifting through the crags: mystery and the unknowable, the things reason cannot map.', facts: () => [] },
  ruin: { text: 'A Gothic ruin: the Romantics loved the Middle Ages, which the Enlightenment had scorned as “dark,” and saw in them a nation’s past.', facts: () => [] },
  revival: { text: `Religious revival: John Wesley preached in the open air from ${M.WESLEY.fieldPreaching} to crowds who could not or would not attend church, stressing personal conversion and emotional faith. Methodism grew from it.`, facts: () => [['Aldersgate', `${M.WESLEY.aldersgate}`], ['field preaching', `from ${M.WESLEY.fieldPreaching}`], ['Wesley died', `${M.WESLEY.died}`]] },
  longstrip: { text: 'The period on one strip, 1648–1815. Red: wars and revolutions; blue: treaties, settlements and reforms.', facts: s => { const y = M.longYear(s.c), e = M.longNow(y); return [['year', `${yr(y)}`], ['last', e ? `${e.y}: ${e.text}` : '—']]; } },
};
