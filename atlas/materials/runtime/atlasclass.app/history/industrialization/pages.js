// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const n = x => x.toLocaleString('en-US');
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const rail = k => M.RAIL[k].km.map(v => `<td>${v == null ? '—' : n(v)}</td>`).join('');
const lvl = k => [1860, 1880, 1900, 1913].map(y => `<td>${M.levelAt(k, y)}</td>`).join('');
const coalRow = r => r.mt.map(v => `<td>${v == null ? '—' : v}</td>`).join('');
const spd = y => M.SPD.find(r => r[0] === y)[1];
const I = M.INVENT;

export const PAGES = [
  {
    kicker: 'Unit 6', title: 'Industrialization and its effects', sub: `c. ${M.UNIT.from}–${M.UNIT.to}`,
    body: `
      <p class="lede">Between ${M.UNIT.from} and ${M.UNIT.to} machines, steam and coal remade Europe. Industry spread from Britain to Belgium, France and the German states, then to the east and south; railways tied the continent together; tens of millions moved from villages to cities; and Europeans argued, voted, marched and fought over what the new world should look like.</p>
      <p>The unit has three big ideas. First, the <b>Industrial Revolution spread from Great Britain to the continent</b>, where the state played a larger part in promoting it, and a <b>second industrial revolution</b> after about 1870 brought steel, electricity, chemicals and mass consumption. Second, industrialization <b>changed everyday life</b>: it created a self-conscious <b>middle class</b> and <b>working class</b>, crowded cities, and new ideas of family, gender and leisure. Third, the new society met an old political order. The victors over Napoleon built the <b>Concert of Europe</b> to hold back revolution; <b>liberals, radicals, nationalists, socialists and anarchists</b> challenged it, most of all in <b>1848</b>; and by 1914 governments were regulating factories, rebuilding cities, schooling children and insuring workers.</p>
      <p>The figure is that spread, ${M.IND.from}–${M.IND.to}: ${red('red')} Britain’s industrial districts, ${blue('blue')} the continent’s, each lighting in about the decade it became a centre of mechanized industry, and in ink a few of the first railways and the great trunk lines. Districts are drawn by approximate location: a schematic, not a survey.</p>
      <table class="data">
        <tr><th>railway line open (km)</th>${M.RAIL_YEARS.map(y => `<th>${y}</th>`).join('')}</tr>
        ${['gb', 'de', 'fr', 'ah', 'ru', 'it'].map(k => `<tr><td>${M.RAIL[k].name}</td>${rail(k)}</tr>`).join('')}
      </table>
      <p>(Fontana Economic History of Europe, as tabulated in the Internet Modern History Sourcebook.)</p>
      <table class="data">
        <tr><th>topic</th><th></th></tr>
        <tr><td>6.1</td><td>Contextualizing Industrialization and Its Origins and Effects</td></tr>
        <tr><td>6.2</td><td>The Spread of Industry Throughout Europe</td></tr>
        <tr><td>6.3</td><td>Second Wave Industrialization and Its Effects</td></tr>
        <tr><td>6.4</td><td>Social Effects of Industrialization</td></tr>
        <tr><td>6.5</td><td>The Concert of Europe and European Conservatism</td></tr>
        <tr><td>6.6</td><td>Reactions and Revolutions</td></tr>
        <tr><td>6.7</td><td>Ideologies of Change and Reform Movements</td></tr>
        <tr><td>6.8</td><td>19th-Century Social Reform</td></tr>
        <tr><td>6.9</td><td>Institutional Responses and Reform</td></tr>
        <tr><td>6.10</td><td>Causation in the Age of Industrialization</td></tr>
      </table>
      <p>Unit 6 is about ${M.UNIT.share} of the AP exam.</p>`,
    cam: { target: [ST.ind + 0.4, 0, 0.6], az: 0, el: 64, dist: 70 }, lit: 'britain', look: { coal: 0, rev: 0 }, scene: 'ind',
    fig: 'Industry and railways spread from Britain, 1780–1900',
  },
  {
    kicker: '6.1', title: 'Contextualizing Industrialization and Its Origins and Effects', sub: 'why Britain, why then, and what followed',
    body: `
      <p class="lede">The Industrial Revolution was a shift from hand tools and muscle, water and wind to machines driven by steam and fed by coal, and from work at home to work in factories. It began in Britain in the late 1700s and spread across Europe in the century after ${M.UNIT.from}.</p>
      <p><b>What came before.</b> It grew out of earlier changes (Units 1–4): the <b>commercial revolution</b> and overseas trade that built up capital and markets; the <b>agricultural revolution</b> (enclosure, crop rotation, new crops such as the potato) that fed more people with fewer farmers; the <b>putting-out</b> or cottage system, in which merchants paid rural families to spin and weave at home; and the Scientific Revolution’s habit of experiment.</p>
      <p><b>Textiles first.</b> A run of inventions mechanized cotton: Kay’s flying shuttle (${I.kay}), Hargreaves’s spinning jenny (about ${I.jenny}), Arkwright’s water frame (${I.waterframe}) and his mill at Cromford (${I.cromford}), Crompton’s mule (${I.mule}) and Cartwright’s power loom (${I.powerloom}). Spinning moved from cottages into mills, first beside rivers, then beside coal.</p>
      <p><b>Steam.</b> Newcomen’s engine (${I.newcomen}) pumped water from mines but wasted fuel, because its one cylinder was cooled at every stroke. <b>James Watt</b>’s <b>separate condenser</b> (patented ${I.watt}) kept the cylinder hot and cut the coal it burned; with Matthew Boulton (partners from ${I.boulton}) he made the engine double-acting (${I.doubleAct}) and able to turn wheels (${I.rotary}), so it could drive any machine, anywhere coal could reach. Abraham Darby’s smelting with coke (${I.darby}) and Henry Cort’s puddling and rolling (${I.cort}) made iron cheap.</p>
      <p><b>Effects.</b> Output rose and prices fell; cities grew round mills and mines; a factory working class and an industrial middle class appeared; and the new economy raised questions, about work, wages, housing, health and political power, that the rest of this unit follows. Industrialization was uneven: in ${M.LEVEL_YEARS[4]} Britain’s industry per head was more than three times France’s.</p>
      <table class="data">
        <tr><th>industry per head (Britain 1900 = 100)</th><th>1860</th><th>1880</th><th>1900</th><th>1913</th></tr>
        ${['gb', 'be', 'de', 'fr', 'it', 'ru'].map(k => `<tr><td>${M.LEVEL[k].name}</td>${lvl(k)}</tr>`).join('')}
      </table>
      <p>(Paul Bairoch’s estimates, 1982.)</p>
      <p>The figure is a Boulton and Watt engine of the 1780s, simplified: ${red('red')} live steam from the boiler pushing the piston, first from below and then from above; ${blue('blue')} the spent steam drawn off to the cold <b>separate condenser</b>; the beam rocks, the crank turns the flywheel, and a belt drives a spinning frame.</p>`,
    cam: { target: [ST.engine + 0.4, 2.2, 0], az: 0, el: 16, dist: 36 }, lit: 'condenser', look: {}, scene: 'engine',
    fig: 'Watt’s steam engine',
  },
  {
    kicker: '6.2', title: 'The Spread of Industry Throughout Europe', sub: 'Britain first; the continent followed, often with the state’s help',
    body: `
      <p class="lede">Britain industrialized first because it had the resources, the money, the people and the politics together. The continent followed after ${M.UNIT.from}, more slowly, and with governments doing much of what private enterprise had done in Britain.</p>
      <p><b>Why Britain.</b> It had <b>coal and iron ore</b> close together and close to the sea; navigable rivers and, from the 1760s, canals; a large, protected home market with no internal tolls; an empire and a navy that guarded overseas markets and supplied raw cotton. It had <b>banks</b> and a capital market (the Bank of England, country banks, joint-stock companies), a tradition of practical <b>engineers and inventors</b> rewarded by patents and prizes, and a labor force freed from the land by enclosure. Its <b>Parliament</b> represented landed and commercial wealth, protected property and passed the acts that built canals and railways; when manufacturers won more seats after 1832, it repealed the <b>Corn Laws</b> (${M.BRITAIN.cornLaws}), the tariffs on imported grain, opening Britain to free trade. The <b>Great Exhibition</b> of ${M.BRITAIN.exhibition}, in the iron-and-glass <b>Crystal Palace</b> in Hyde Park, displayed its lead, with about ${n(M.BRITAIN.exhibitors)} exhibitors.</p>
      <p><b>The continent.</b> War and blockade had held it back until 1815; after that it borrowed British machines, mechanics and money. <b>Belgium</b>, with coal and iron and a state that built a national railway network from 1834, industrialized first. <b>France</b> moved more gradually, with government support (the railway law of 1842 had the state build the roadbeds and private companies run the lines) and less disruption of artisan and rural production. The German states formed a customs union, the <b>Zollverein</b> (${M.GERMANY.zollverein}), led by Prussia; the economist <b>Friedrich List</b> argued in his <i>National System</i> (${M.GERMANY.list}) for tariffs to protect “infant industries” and for a national railway network. Coal from the Ruhr and Silesia fed rapid growth after 1850.</p>
      <p><b>The lag in the east and south.</b> Spain, southern Italy, the Balkans, Austria-Hungary’s eastern lands and Russia industrialized late: they had fewer resources or poor access to them, little transport, powerful landed elites, weak or unwilling governments and, in Russia until 1861, <b>serfdom</b>. Agriculture stayed backward; famine, debt and land hunger persisted. In the “Hungry Forties” blight destroyed potato crops across Europe, and in <b>Ireland</b> the famine of ${M.BRITAIN.ireland[0]}–${M.BRITAIN.ireland[1]} killed about a million people and drove more than a million abroad.</p>
      <table class="data">
        <tr><th>coal, million tons a year</th>${M.COAL_PERIODS.map(p => `<th>${p}</th>`).join('')}</tr>
        ${M.COAL.map(r => `<tr><td>${r.name}</td>${coalRow(r)}</tr>`).join('')}
      </table>
      <p>(Coal and lignite, annual averages; Fontana Economic History of Europe.)</p>
      <p>The figure: coal output, ${M.COAL_PERIODS[0]} to ${M.COAL_PERIODS[4]}, as columns on the map, ${red('red')} the United Kingdom, ${blue('blue')} the continent, with the industrial districts beneath.</p>`,
    cam: { target: [ST.ind + 0.4, 1.4, 0.6], az: 0, el: 44, dist: 68 }, lit: 'coal', look: { coal: 1, rev: 0 }, scene: 'coal',
    fig: 'Coal output, 1820–1904',
  },
  {
    kicker: '6.3', title: 'Second Wave Industrialization and Its Effects', sub: 'steel, electricity, chemicals and the consumer',
    body: `
      <p class="lede">From about 1870 to 1914 a <b>second industrial revolution</b> spread industry to more of Europe and made it larger, more scientific and more complex: steel instead of iron, electricity and oil beside steam, giant firms and a mass market.</p>
      <p><b>New technologies.</b> Henry <b>Bessemer</b>’s converter (${M.STEEL.bessemer}) blew air through molten pig iron to burn out carbon, making steel quickly and cheaply; the Siemens–Martin open-hearth furnace (${M.STEEL.openHearth}) and the Gilchrist–Thomas process (${M.STEEL.thomas}), which could use phosphoric ores such as Lorraine’s, followed. Steel went into rails, ships, bridges, girders and guns; the <b>Krupp</b> works at Essen (founded ${M.GERMANY.krupp}) became one of the world’s largest firms. <b>Electricity</b> (dynamos, the light bulb, electric trams and motors), the <b>chemical industry</b> (dyes, fertilizers, drugs, explosives), and the <b>internal combustion engine</b> created new industries.</p>
      <table class="data">
        <tr><th>year</th><th>invention or turning point</th></tr>
        ${M.SECOND.map(e => `<tr><td>${e.y}</td><td>${e.what}</td></tr>`).join('')}
      </table>
      <p><b>Integrated economies.</b> Railways, steamships, the telegraph and the telephone tied national markets together and made a truly <b>global</b> economy; refrigerated rail cars and ships carried meat, and the ice box kept it. Mechanization and the <b>factory system</b> became the predominant ways of producing goods by 1914, and urbanization rose.</p>
      <p><b>Managing the market.</b> A long slump of falling prices after the crash of 1873 made business cycles feel dangerous. Firms combined into <b>cartels</b> and trusts to fix prices and output (most of all in Germany); great investment banks financed industry; and governments returned to <b>tariffs</b>: Germany in ${M.GERMANY.tariff}, France in 1892.</p>
      <p><b>Germany.</b> Prussia’s industry (coal, iron, railways, the Zollverein) gave it the strength to unify Germany in ${M.GERMANY.empire} (Unit 7); the new empire then industrialized at great speed under government sponsorship, with state railways, technical schools and research laboratories. By about 1900 it made more steel than Britain.</p>
      <table class="data">
        <tr><th>pig iron, thousand tons a year</th>${M.IRON_PERIODS.map(p => `<th>${p}</th>`).join('')}</tr>
        <tr><td>United Kingdom</td>${M.IRON.uk.map(v => `<td>${n(v)}</td>`).join('')}</tr>
        <tr><td>Germany</td>${M.IRON.de.map(v => `<td>${n(v)}</td>`).join('')}</tr>
        <tr><td>France</td>${M.IRON.fr.map(v => `<td>${n(v)}</td>`).join('')}</tr>
        <tr><td>Russia</td>${M.IRON.ru.map(v => `<td>${n(v)}</td>`).join('')}</tr>
      </table>
      <p>(Annual averages; Fontana Economic History of Europe.)</p>
      <p><b>Consumers.</b> Mass production and mass marketing (advertising, <b>department stores</b> such as the Bon Marché in Paris, mail-order catalogs) increased both the supply of and the demand for a new range of consumer goods: ready-made clothing, processed and canned foods, sewing machines, bicycles. Better harvests and better food helped population grow, life expectancy lengthen and infant mortality fall; workers gained more leisure, and with it seaside trips, professional sport and leisure travel.</p>
      <p>The figure is a steel works: the converter blows (${blue('blue')} air through the ${red('red')} melt, the flame of burning carbon at its mouth), tips and pours; the ingots ride to the rolling mill and come out as rails.</p>`,
    cam: { target: [ST.steel + 1.0, 2.0, 0], az: 0, el: 20, dist: 46 }, lit: 'converter', look: {}, scene: 'steel',
    fig: 'The Bessemer converter and the steel works',
  },
  {
    kicker: '6.4', title: 'Social Effects of Industrialization', sub: 'classes, cities, families and leisure',
    body: `
      <p class="lede">Industrialization reorganized society. It divided people by their place in the economy, owners and managers on one side and wage-earners on the other, packed them into cities, and changed how families lived, married, worked and played.</p>
      <p><b>New classes.</b> In the industrialized north and west of Europe a new division of labor produced self-conscious classes: the <b>bourgeoisie</b> (factory owners, merchants, bankers, professionals, and a growing lower middle class of clerks and shopkeepers) and the <b>proletariat</b>, wage-workers who owned no means of production. Each built its identity in associations: the middle classes in philanthropic, political and social clubs; workers in <b>mutual aid</b> (friendly) societies and <b>trade unions</b>. Where industry was weak, in the south and east, landed aristocrats still dominated into the twentieth century.</p>
      <p><b>Cities.</b> Population grew fast: Great Britain’s from about ${M.POP.gb1801} million in 1801 to about ${M.POP.gb1851} million in 1851, Europe’s from about ${M.POP.europe1800} million to about ${M.POP.europe1850} million. By the 1851 census about ${M.URBAN1851}% of the people of England and Wales lived in towns, the first such country. Cities grew faster than housing, water or drains: families crowded into cellars and tenements, often one to a room, sharing pumps and privies; cholera and typhus spread. Friedrich <b>Engels</b> described Manchester’s slums in <i>The Condition of the Working Class in England</i> (${M.ENGELS.y}). Rural areas that people left lost labor and saw their communities weaken.</p>
      <p><b>Work.</b> The factory imposed the clock: long shifts, fines and the pace of machines. Children and women worked in mills and mines, and Parliament began to limit it:</p>
      <table class="data">
        <tr><th>law</th><th>what it did</th></tr>
        <tr><td>Factory Act, ${M.FACTORY_ACT.y}</td><td>no children under ${M.FACTORY_ACT.minAge} in textile mills; ${M.FACTORY_ACT.under13} hours a day for ages 9–13, ${M.FACTORY_ACT.under18} for 13–18; paid inspectors</td></tr>
        <tr><td>Mines Act, ${M.MINES_ACT.y}</td><td>no women or girls, and no boys under ${M.MINES_ACT.boysUnder}, underground</td></tr>
        <tr><td>Ten Hours Act, ${M.TEN_HOURS.y}</td><td>women and young people in textile mills limited to ${M.TEN_HOURS.hours} hours a day</td></tr>
      </table>
      <p><b>Family and gender.</b> Bourgeois families centred on the <b>nuclear family</b> and the <b>cult of domesticity</b>: “separate spheres” in which the husband earned in the public world and the wife ran the home as a moral refuge and raised the children (Isabella Beeton’s <i>Book of Household Management</i>, ${M.BEETON}). Working-class women usually had to earn too. Economic motives for marriage remained, but the middle-class ideal of <b>companionate marriage</b>, based on affection, spread to working people. By the end of the century higher real wages, better diet, laws on women’s and children’s work, welfare programs and more access to <b>birth control</b> improved working-class life, and families were getting smaller.</p>
      <p><b>Leisure</b> centred more and more on the family and small groups, with new spaces to spend it in: public parks, museums, music halls, theaters and opera houses, sports clubs and stadiums, seaside beaches reached by excursion trains, and department stores.</p>
      <p>The figure is one working day in an industrial town: the ${red('red')} mill hands leave the tenement for the mill at the bell and come home after twelve hours; the ${blue('blue')} middle-class father walks to his office while mother and children stay in the villa.</p>`,
    cam: { target: [ST.town - 0.4, 1.9, 0], az: 0, el: 24, dist: 46 }, lit: 'tenement', look: {}, scene: 'town',
    fig: 'A day in an industrial town',
  },
  {
    kicker: '6.5', title: 'The Concert of Europe and European Conservatism', sub: 'Metternich’s order, 1815–1848',
    body: `
      <p class="lede">After Napoleon, the victors, Austria, Prussia, Russia and Britain, set out to restore and protect the old order: legitimate monarchs, established churches, and a balance of power kept by meeting together. This system, the <b>Concert of Europe</b> (or Congress System), held for a generation.</p>
      <p><b>Conservatism</b> became a coherent ideology in reaction to the French Revolution. <b>Edmund Burke</b>’s <i>Reflections on the Revolution in France</i> (${M.BURKE}) argued that society was a partnership between the dead, the living and the unborn, and that inherited institutions held wisdom no abstract plan could replace; reform should be slow. <b>Joseph de Maistre</b> went further, defending throne and altar, absolute monarchy and the authority of the pope. Conservatives believed human nature was flawed and not perfectible, so order needed authority, tradition and religion.</p>
      <p><b>The settlement.</b> At the <b>Congress of Vienna</b> (${M.VIENNA.from}–${M.VIENNA.to}) Austria’s foreign minister, Prince <b>Klemens von Metternich</b>, the British foreign secretary Castlereagh, Tsar Alexander I and the French diplomat Talleyrand restored the Bourbons in France and Spain, ringed France with stronger neighbours, and sought a <b>balance of power</b>. Russia, Austria and Prussia formed the <b>Holy Alliance</b> (${M.VIENNA.holy}), pledging to rule as Christian monarchs; the four victors renewed the <b>Quadruple Alliance</b> (${M.VIENNA.quadruple}) and agreed to meet in congresses. France was admitted in ${M.VIENNA.aix}.</p>
      <p><b>Suppressing change.</b> Metternich used the Concert against liberal and nationalist movements. The <b>Carlsbad Decrees</b> (${M.VIENNA.carlsbad}) censored the press and policed the universities of the German Confederation. At <b>Troppau</b> (${M.VIENNA.troppau}) the eastern powers claimed the right to intervene against revolution in other states; Austrian armies crushed the revolutions in <b>Naples</b> and <b>Piedmont</b> (${M.VIENNA.laibach}), and in 1823 a French army restored Ferdinand VII’s absolute rule in <b>Spain</b>. Britain, whose parliamentary government had no wish to police Europe, broke with the congresses after Verona (${M.VIENNA.verona}). Restored monarchs strengthened established churches, and in many states conservatives held power until 1848.</p>
      <p>The figure is Europe, ${M.CONCERT.from}–${M.CONCERT.to}: ${red('red')} the eastern powers, ${blue('blue')} Britain, gray France, joining in 1818; ink pins at the congresses as they met; the marches of Austria’s and France’s armies.</p>`,
    cam: { target: [ST.order + 0.4, 0, 0.6], az: 0, el: 64, dist: 70 }, lit: 'austria', look: { coal: 0, rev: 0 }, scene: 'concert',
    fig: 'The Concert of Europe, 1814–1825',
  },
  {
    kicker: '6.6', title: 'Reactions and Revolutions', sub: '1820, 1830, 1848, and reform from above in Russia',
    body: `
      <p class="lede">Liberals, nationalists and radicals did not accept the Vienna settlement. Three waves of revolution, in the 1820s, in 1830 and in 1848, tested the Concert, and the last broke it.</p>
      <p><b>The 1820s.</b> Army officers forced constitutions on the kings of Spain (1820), Naples (1820) and Piedmont (1821), but Austria and France put them down. The <b>Greek War of Independence</b> (from 1821) won, because Britain, France and Russia, moved by sympathy for Christian Greeks and their own interests, destroyed the Ottoman-Egyptian fleet at Navarino (1827); Greece was independent in 1830. In Russia the <b>Decembrist revolt</b> (December ${M.RUSSIA.decembrists}), liberal officers who wanted a constitution, was crushed on the day by Nicholas I.</p>
      <p><b>1830.</b> In Paris the <b>July Revolution</b> overthrew Charles X, who had tried to rule by decree, and made Louis-Philippe a constitutional “citizen king.” Belgians rose against Dutch rule and won independence. The <b>Polish rebellion</b> against Russia (1830–1831) was crushed, and Poland lost its constitution.</p>
      <p><b>1848, the springtime of peoples.</b> Bad harvests (the Hungry Forties), high food prices and unemployment combined with frustration at the political order. Revolution broke out in Palermo in January and Paris in February (the <b>Second Republic</b>, with universal male suffrage), then in March in Vienna (Metternich fled), Budapest, Berlin, Milan and Venice. The <b>Frankfurt Parliament</b> met to unite Germany under a constitution. But the revolutionaries divided, liberals against radicals and workers (Paris’s June Days), nationality against nationality; armies stayed loyal to their kings. By late 1849 Austrian, Prussian, Russian and French troops had restored order nearly everywhere. Yet serfdom was abolished in the Austrian Empire, Prussia kept a constitution, and the <b>Concert of Europe</b> had broken down; in the 1850s its powers fought one another (Unit 7).</p>
      <p><b>Russia: reform from above.</b> After defeat in the Crimean War, <b>Alexander II</b> emancipated the serfs (${M.RUSSIA.emancipation}), created elected local councils (zemstvos, ${M.RUSSIA.zemstvos}) and reformed the courts and army. Freed peasants owed redemption payments and stayed bound to their village communes; reform raised hopes it did not satisfy, and revolutionaries assassinated the tsar in ${M.RUSSIA.assassinated}. As finance minister (${M.RUSSIA.witteFrom}–${M.RUSSIA.witteTo}) <b>Sergei Witte</b> drove state-led industrialization, with foreign loans, tariffs and the Trans-Siberian Railway (begun ${M.RUSSIA.transSib}). Defeat by Japan and the massacre of “Bloody Sunday” set off the <b>Revolution of ${M.RUSSIA.bloodySunday}</b>; Nicholas II conceded an elected Duma in the October Manifesto, and <b>Peter Stolypin</b> (prime minister ${M.RUSSIA.stolypinFrom}–${M.RUSSIA.stolypinTo}) combined repression with land reform.</p>
      <p>The figure: the revolutions of 1820–1849 rise in ${red('red')} in their months, the 1848 wave slowed down so its weeks can be followed, and turn ${blue('blue')} when they were crushed.</p>`,
    cam: { target: [ST.order + 0.4, 0, 0.6], az: 0, el: 64, dist: 70 }, lit: 'revolts', look: { coal: 0, rev: 1 }, scene: 'rev',
    fig: 'Revolutions, 1820–1849',
  },
  {
    kicker: '6.7', title: 'Ideologies of Change and Reform Movements', sub: 'liberals, radicals, socialists and anarchists',
    body: `
      <p class="lede">The double shock of the French and Industrial revolutions produced the “isms” that framed politics for a century. Each answered two questions differently: who should govern, and who should own.</p>
      <p><b>Liberalism</b> emphasized popular sovereignty, individual rights (speech, press, religion, property), constitutions and the rule of law, and in economics free markets and enlightened self-interest. <b>Jeremy Bentham</b>’s <b>utilitarianism</b> judged laws by whether they produced “the greatest happiness of the greatest number.” Manchester’s <b>Anti-Corn Law League</b> (${M.TEXTS.acll}), led by Richard Cobden and John Bright, campaigned for free trade. <b>John Stuart Mill</b> defended individual liberty against the state and the majority (<i>On Liberty</i>, ${M.TEXTS.onLiberty}) and, with Harriet Taylor, women’s equality (<i>The Subjection of Women</i>, ${M.TEXTS.subjection}). Liberals debated how far participation should go; most wanted the vote limited to men of property and education.</p>
      <p><b>Radicals</b> in Britain and <b>republicans</b> on the continent demanded universal male suffrage and full citizenship without regard to wealth. The <b>Chartists</b>’ People’s Charter (${M.TEXTS.charter}) had ${M.TEXTS.charterPoints} points, among them a vote for every man, the secret ballot and pay for MPs; Parliament rejected their mass petitions. Some argued that rights should extend to women: <b>Flora Tristan</b>’s <i>The Workers’ Union</i> (${M.TEXTS.tristan}) joined workers’ and women’s emancipation.</p>
      <p><b>Socialists</b> called for redistributing society’s wealth and resources. The <b>utopian socialists</b> imagined cooperative communities: <b>Henri de Saint-Simon</b> a society run by scientists and industrialists for the poorest, <b>Charles Fourier</b> self-sufficient “phalanxes,” <b>Robert Owen</b> his model mill town at <b>New Lanark</b>. <b>Karl Marx</b> and <b>Friedrich Engels</b> dismissed them as dreamers and offered “scientific” socialism: in <i>The Communist Manifesto</i> (${M.TEXTS.manifesto}) and <i>Capital</i> (${M.TEXTS.capital}) history is a struggle of classes driven by economics, capitalism exploits the proletariat, and the workers will overthrow it, abolish private property in the means of production and, in the end, a classless society. Later Marxists included <b>Clara Zetkin</b>, a leader of socialist women, and <b>Rosa Luxemburg</b>, a revolutionary critic of reformism.</p>
      <p><b>Anarchists</b> held that all government was unnecessary and oppressive and should be overthrown and replaced by voluntary cooperation. <b>Mikhail Bakunin</b> fought Marx for control of the First International; <b>Georges Sorel</b>’s <i>Reflections on Violence</i> (${M.TEXTS.reflections}) praised the general strike. Some anarchists turned to assassination: a French president, an Austrian empress and an Italian king were killed in the 1890s and 1900.</p>
      <table class="data">
        <tr><th>ideology</th><th>wanted</th><th>names</th></tr>
        ${M.IDEAS.map(m => `<tr><td>${m.name}</td><td>${m.what}</td><td>${m.who}</td></tr>`).join('')}
      </table>
      <p>The figure sets them on plinths, ${blue('blue')} the liberal and radical answers about the vote, ${red('red')} the socialist answers about property, gray anarchism’s rejection of the state.</p>`,
    cam: { target: [ST.ideas, 0.6, 0.6], az: 0, el: 30, dist: 46 }, lit: 'marxist', look: {}, scene: 'ideas',
    fig: 'The ideologies of change',
  },
  {
    kicker: '6.8', title: '19th-Century Social Reform', sub: 'mass parties, unions, feminists and reformers',
    body: `
      <p class="lede">By the late nineteenth century the problems of industrial society were being pressed, not only in books, but by organized millions: mass political parties, labor unions, women’s movements and religious and humanitarian campaigns.</p>
      <p><b>Mass-based parties.</b> As the vote widened (Britain’s reform acts of 1832, 1867 and 1884; universal male suffrage in France’s Third Republic and for Germany’s Reichstag), parties became sophisticated vehicles for reform, with members, newspapers and local branches: <b>Conservatives</b> and <b>Liberals</b> in Britain; Conservatives, republicans and <b>Socialists</b> in France.</p>
      <p><b>Workers’ unions and parties.</b> Trade unions, legal in Britain from 1824–1825, grew from skilled crafts to the mass “new unions” of dockers and gasworkers (the London dock strike, 1889), and turned to politics. Germany’s socialist workers united at Gotha in ${M.PARTIES.gotha}; Bismarck banned them under the <b>Anti-Socialist Laws</b> (${M.ANTISOC.from}–${M.ANTISOC.to}), but their deputies kept being elected, and the <b>Social Democratic Party (SPD)</b> became Germany’s largest party in ${M.SPD[M.SPD.length - 1][0]}. British unions founded the Labour Representation Committee (${M.PARTIES.lrc}), the <b>Labour Party</b> from ${M.PARTIES.labour}. The <b>Russian Social Democratic Labor Party</b> (${M.PARTIES.rsdlp}) split into Bolsheviks and Mensheviks in ${M.PARTIES.split}.</p>
      <table class="data">
        <tr><th>Reichstag election</th>${M.SPD.map(([y]) => `<th>${y}</th>`).join('')}</tr>
        <tr><td>SPD % of the vote</td>${M.SPD.map(([, p]) => `<td>${p}</td>`).join('')}</tr>
      </table>
      <p><b>Feminists</b> pressed for legal, economic and political rights for women and better working conditions. <b>Barbara Leigh Smith Bodichon</b> campaigned for married women’s property rights and helped found Girton College; <b>Josephine Butler</b> led the fight against the Contagious Diseases Acts, which subjected women suspected of prostitution to forced examination (repealed ${M.PARTIES.cdRepeal}). Emmeline <b>Pankhurst</b> and her daughters founded the <b>Women’s Social and Political Union</b> (${M.PARTIES.wspu}), whose militant “suffragettes” broke windows, went on hunger strike and were force-fed in prison.</p>
      <p><b>Nongovernmental reform</b>, much of it religious, assisted the poor and worked to end slavery and serfdom: the <b>Sunday School movement</b> taught working children to read; the <b>temperance</b> movement fought drink; British <b>abolitionists</b> won the end of the slave trade (${M.PARTIES.slaveTrade}) and of slavery in the empire (${M.PARTIES.slavery}).</p>
      <p>The figure is the SPD’s share of the vote, ${M.SPD[0][0]}–${M.SPD[M.SPD.length - 1][0]}, in ${red('red')}: it nearly doubled from ${spd(1887)}% to ${spd(1890)}% as the ban ended, and reached ${spd(1912)}% in 1912. The ${blue('blue')} band is the Anti-Socialist Laws.</p>`,
    cam: { target: [ST.spd, 4.6, 0], az: 0, el: 6, dist: 44 }, lit: 'spd', look: {}, scene: 'spd',
    fig: 'The SPD’s share of the vote, 1877–1912',
  },
  {
    kicker: '6.9', title: 'Institutional Responses and Reform', sub: 'from laissez-faire to the interventionist state',
    body: `
      <p class="lede">Early liberals had wanted government to leave the economy alone. By 1914 liberal and conservative governments alike were cleaning cities, policing streets, schooling every child and insuring workers: <b>liberalism shifted from laissez-faire to intervention</b>.</p>
      <p><b>Public health.</b> Cholera struck Britain in 1832 and again in 1848–1849. <b>Edwin Chadwick</b>’s <i>Report on the Sanitary Condition of the Labouring Population</i> (${M.CITY.chadwick}) tied disease to filth, bad drains and bad water, and argued that prevention was cheaper than poor relief; the <b>Public Health Act</b> (${M.CITY.health}) let towns set up boards of health. After the “Great Stink” of ${M.CITY.stink}, London built Joseph Bazalgette’s great sewers. Cities laid water mains and sewers, paved and lit streets with gas, opened parks, built public housing and ran trams.</p>
      <p><b>Urban redesign.</b> In Paris, under Napoleon III, the prefect <b>Georges Haussmann</b> (${M.CITY.haussmannFrom}–${M.CITY.haussmannTo}) cut wide, straight boulevards through the crowded medieval quarters, lined them with uniform apartment blocks, and laid sewers and water mains beneath: healthier, grander and easier for troops to command than the narrow lanes where revolutionaries had built barricades in 1830 and 1848. Vienna’s Ringstrasse replaced its old walls.</p>
      <p><b>Order.</b> Robert Peel’s <b>Metropolitan Police</b> (${M.CITY.police}) gave London a uniformed force, and other cities followed; reformers such as Elizabeth Fry pressed for cleaner prisons that would reform rather than merely punish.</p>
      <p><b>Schools.</b> Reformers promoted compulsory public education for public order, national unity and a skilled workforce: Britain’s Education Act (${M.CITY.forster}), compulsory from ${M.CITY.compulsory}; France’s Ferry laws (${M.CITY.ferry[0]}–${M.CITY.ferry[1]}), free, compulsory and secular primary schools; Prussia had required schooling since the 1700s.</p>
      <p><b>Social insurance.</b> To win workers from socialism, <b>Bismarck</b>’s Germany created sickness (${M.CITY.sickness}), accident (${M.CITY.accident}) and old-age and disability (${M.CITY.oldAge}) insurance, the first national system. Britain’s Liberals followed with old-age pensions (${M.CITY.pensions}) and the National Insurance Act (${M.CITY.insurance}). Governments acted under pressure from public opinion, prominent individuals and charities, and out of fear of disorder.</p>
      <p>The figure is a street in section: the old quarter is pulled down, a sewer dug beneath, its water in ${blue('blue')}; the boulevard’s blocks and gas lamps rise in ${red('red')}.</p>`,
    cam: { target: [ST.city, 0.4, 0], az: 0, el: 30, dist: 42 }, lit: 'sewer', look: {}, scene: 'city',
    fig: 'The city remade',
  },
  {
    kicker: '6.10', title: 'Causation in the Age of Industrialization', sub: 'technology, society and politics',
    body: `
      <p class="lede">Causation means explaining why something happened, telling the main causes from the secondary ones, and following an effect to its own effects. Unit 6 is a set of chains that start with new technology and end in new politics.</p>
      <table class="data">
        <tr><th>cause</th><th>effect</th></tr>
        <tr><td>steam power, mechanized textiles, coal and iron</td><td>factories, a working class and an industrial middle class</td></tr>
        <tr><td>railways, the telegraph, steamships</td><td>integrated national economies, urbanization, a global market</td></tr>
        <tr><td>state support: the Zollverein, tariffs, state railways</td><td>continental industrialization; a strong, united Germany</td></tr>
        <tr><td>serfdom, landed elites, poor transport</td><td>the lag of eastern and southern Europe; famine and emigration</td></tr>
        <tr><td>crowded, unhealthy cities and harsh factory work</td><td>new ideologies; unions and workers’ parties; reform laws</td></tr>
        <tr><td>conservative suppression and economic crisis</td><td>the revolutions of 1830 and 1848; the end of the Concert</td></tr>
        <tr><td>socialism’s growth and fear of revolution</td><td>social insurance, schools and the interventionist state</td></tr>
      </table>
      <p><b>The influence of innovation.</b> New technology changed more than production. Railways made national markets and helped states move armies; cheap print and the telegraph made mass politics and mass newspapers possible; medicine and sanitation cut deaths and helped population grow; and the wealth and weapons of industry gave European states the means to expand overseas (Unit 7).</p>
      <p><b>Continuity and change.</b> Monarchs, aristocrats and churches kept much power in 1914, especially in central and eastern Europe; but they ruled societies that were more urban, literate, organized and politically demanding than in 1815. Historians still debate the costs: optimists stress rising real wages after about 1850; pessimists, the crowding, disease and insecurity of the first generations.</p>
      <p>The figure is the age on one line: each event rises in its year in its row, ${red('red')} industry and the economy, ${blue('blue')} society and reform, gray politics and revolution, and arcs join causes to their effects.</p>`,
    cam: { target: [ST.cause + 0.6, 0.6, -3.4], az: 0, el: 58, dist: 112 }, lit: 'causes', look: {}, scene: 'cause',
    fig: 'The age of industry on one line',
  },
];

const P0 = (k, list) => list.find(x => x.key === k);
const coalFacts = (s, key) => { const row = M.COAL.find(r => r.key === key), y = M.indYear(s.c, 1); return [['period', M.COAL_PERIODS[Math.max(0, M.coalPeriod(y))]], ['million tons', M.coalNow(row, y).toFixed(1)]]; };

export const PLATES = {
  britain: { text: 'Britain’s industrial districts: Lancashire’s cotton mills round Manchester, the Black Country’s iron and Birmingham’s metal trades, Yorkshire wool, the coal and iron of South Wales and Tyneside, Clydeside’s engineering and ships.', facts: s => { const y = M.indYear(s.c); return [['year', `${Math.round(y)}`], ['Britain’s railways, 1840', `${n(M.railAt('gb', 1840))} km`]]; } },
  continent: { text: 'Industry on the continent: Belgium’s Wallonia first; then northern France, Alsace, Saxony, the Ruhr, Silesia and Bohemia; Catalonia; last northern Italy, Russian Poland, St Petersburg, Moscow and the Donbas.', facts: s => { const d = M.districtNow(M.indYear(s.c)); return [['latest', d ? `${d.name} (${d.y}s)` : '—']]; } },
  railways: { text: 'A few of the first railways (Stockton and Darlington, 1825; Liverpool and Manchester, 1830; Brussels–Mechelen and Nuremberg–Fürth, 1835) and great trunk lines and tunnels through the Alps.', facts: () => [['Germany, 1840 → 1900', `${n(M.railAt('de', 1840))} → ${n(M.railAt('de', 1900))} km`], ['Russia, 1840 → 1900', `${n(M.railAt('ru', 1840))} → ${n(M.railAt('ru', 1900))} km`]] },
  coal: { text: 'Coal and lignite mined a year, in million metric tons: the fuel of steam engines, ironworks and gasworks. Britain led all century; Germany’s output rose fastest after 1860.', facts: s => coalFacts(s, 'uk').slice(0, 1).concat(M.COAL.map(r => [r.name, M.coalNow(r, M.indYear(s.c, 1)).toFixed(1)])) },
  enginehouse: { text: 'A Boulton and Watt rotative engine of the 1780s, simplified: the boiler, the double-acting cylinder, the separate condenser, the beam, and the crank and flywheel that turned a mill’s machinery.', facts: () => [['Newcomen', `${I.newcomen}`], ['Watt’s condenser', `${I.watt}`], ['Boulton and Watt', `from ${I.boulton}`]] },
  boiler: { text: 'The boiler: a coal fire turns water into steam at a little above the air’s pressure. Steam engines tied industry to coal.', facts: () => [['fuel', 'coal']] },
  cylinder: { text: 'The cylinder. Watt’s double-acting engine (1782) let steam in above and below the piston in turn, so it pushed on both strokes.', facts: s => [['now', M.strokeUp(s.c) ? 'steam below: the piston rises' : 'steam above: the piston falls']] },
  condenser: { text: 'Watt’s separate condenser (1769): the spent steam is drawn off into a vessel kept cold in water, so the cylinder itself never has to be cooled. That saved most of the fuel Newcomen’s engine wasted.', facts: () => [['patent', `${I.watt}`], ['effect', 'far less coal per stroke']] },
  beam: { text: 'The beam rocks on its pivot, carrying the piston’s push to the crank.', facts: s => [['piston', M.pistonAt(s.c) > 0 ? 'upper half of stroke' : 'lower half of stroke']] },
  flywheel: { text: 'Rotary motion (1781): the crank (Watt used a sun-and-planet gear) and the flywheel turned the engine’s push into steady turning, so it could drive spinning frames, looms and rolling mills, not only pumps.', facts: () => [['rotary patent', `${I.rotary}`], ['turns a loop', `${M.ENGINE.turns}`]] },
  spinning: { text: 'A spinning frame, driven by belt from the engine: one engine could power a whole mill, so mills moved from rivers to coalfields and towns.', facts: () => [['water frame', `${I.waterframe}`], ['mule', `${I.mule}`]] },
  works: { text: 'A steel works of the 1870s–1900s, simplified: the converter, the ingot car and the rolling mill. Firms like Krupp in Essen employed tens of thousands.', facts: s => [['now', M.steelPhase(s.c)]] },
  converter: { text: 'Bessemer’s converter (1856): a blast of air through molten pig iron burns off the carbon and impurities in about twenty minutes, making steel in bulk and cheaply.', facts: () => [['Bessemer', `${M.STEEL.bessemer}`], ['open hearth', `${M.STEEL.openHearth}`], ['Gilchrist–Thomas', `${M.STEEL.thomas}`]] },
  air: { text: 'The blast of air, blown in through holes (tuyeres) in the bottom. The oxygen burns the carbon; no fuel is needed, the burning keeps the metal molten.', facts: () => [['fuel', 'none: the burning heats the melt']] },
  ingots: { text: 'Ingots: the steel cast in molds, carried still hot to the mill. Later on: rails, plates, girders, armor.', facts: s => [['now', M.steelPhase(s.c)]] },
  mill: { text: 'The rolling mill: rolls squeeze a hot ingot into a rail, a plate or a girder.', facts: () => [['products', 'rails, plates, girders']] },
  rails: { text: 'Finished steel rails: harder-wearing than iron. Railways were the first great market for steel.', facts: () => [['Germany’s pig iron', `${n(M.IRON.de[0])} → ${n(M.IRON.de[3])} thousand tons a year`]] },
  townground: { text: 'An industrial town on one day, from 5 a.m. to 11 p.m.', facts: s => [['hour', `${Math.floor(M.hourOf(s.c))}:00`]] },
  tenement: { text: 'A working-class tenement: families often lived one to a room, sharing a pump and a privy in the court. Damp, crowding and bad water spread cholera and typhus.', facts: () => [['Engels’s Manchester', `${M.ENGELS.y}`], ['England and Wales urban, 1851', `about ${M.URBAN1851}%`]] },
  townmill: { text: 'The mill: a twelve-hour shift, the bell and the clock, fines for lateness. Children worked there until the Factory Acts limited it.', facts: () => [['Factory Act', `${M.FACTORY_ACT.y}: no children under ${M.FACTORY_ACT.minAge}`], ['Ten Hours Act', `${M.TEN_HOURS.y}`]] },
  villa: { text: 'The middle-class villa: the nuclear family and the cult of domesticity, the husband at work in the public world, the wife running the home, servants, a garden.', facts: () => [['Mrs Beeton’s book', `${M.BEETON}`]] },
  austria: { text: 'The Austrian Empire of Metternich, the Concert’s centre: German, Hungarian, Czech, Polish, Italian and South Slav lands, held together by the dynasty, the army and the Church. Nationalism threatened it more than any other state.', facts: s => { const e = M.concertEvent(M.concertYear(s.c)); return [['latest', e ? e.text : '—']]; } },
  prussia: { text: 'Prussia, enlarged in 1815 by the Rhineland and Westphalia, a partner of Austria and Russia in the Holy Alliance.', facts: () => [['Holy Alliance', `${M.VIENNA.holy}`]] },
  russia: { text: 'The Russian Empire of Alexander I, who proposed the Holy Alliance; it held Congress Poland under the tsar.', facts: () => [['Holy Alliance', `${M.VIENNA.holy}`]] },
  uk: { text: 'Britain: in the Quadruple Alliance against a revived France, but against intervening in other states’ affairs; it broke with the congresses in 1822.', facts: () => [['Quadruple Alliance', `${M.VIENNA.quadruple}`], ['broke away', `${M.VIENNA.verona}`]] },
  france: { text: 'France under the restored Bourbons (Louis XVIII), admitted to the Concert at Aix-la-Chapelle in 1818; in 1823 its army restored Ferdinand VII in Spain.', facts: () => [['admitted', `${M.VIENNA.aix}`]] },
  congresses: { text: 'The congresses: Vienna (1814–1815), Aix-la-Chapelle (1818), Troppau (1820), Laibach (1821) and Verona (1822); the Carlsbad meeting (1819) set the German Confederation’s decrees.', facts: () => M.CONGRESSES.map(k => [`${Math.floor(k.y)}`, k.text]) },
  marches: { text: 'Armies sent to restore kings: Austria to Naples and Piedmont in 1821, France to Spain in 1823.', facts: () => M.MARCHES.map(m => [m.name, '']) },
  revolts: { text: 'Revolutions, 1820–1849: red while they held, blue once crushed. Greece, France (1830) and Belgium won; in 1848–1849 almost every rising was put down.', facts: s => { const r = M.revNow(M.revYear(s.c)); return r ? [[r.name, `${Math.floor(r.y)}`], ['outcome', r.by]] : [['from', `${M.REV.from}`]]; } },
  liberal: { text: 'Liberalism: rights, constitutions, the rule of law and free trade; a vote for men of property. Bentham, Mill, the Anti-Corn Law League.', facts: () => [['On Liberty', `${M.TEXTS.onLiberty}`], ['Anti-Corn Law League', `${M.TEXTS.acll}`]] },
  radical: { text: 'Radicalism: a vote for every man regardless of property; some radicals, such as Flora Tristan, for women too. The Chartists’ six points.', facts: () => [['People’s Charter', `${M.TEXTS.charter}`], ['Tristan', `${M.TEXTS.tristan}`]] },
  utopian: { text: 'Utopian socialism: model communities built on cooperation instead of competition. Owen’s New Lanark, Fourier’s phalanxes, Saint-Simon’s industrial society.', facts: () => [['New Lanark', `from ${M.TEXTS.newLanark}`]] },
  marxist: { text: 'Marxism: history as class struggle; capitalism exploits the proletariat, which will overthrow it. Scientific, deterministic and revolutionary.', facts: () => [['Communist Manifesto', `${M.TEXTS.manifesto}`], ['Capital', `${M.TEXTS.capital}`]] },
  anarchist: { text: 'Anarchism: every form of government is unnecessary and should be abolished, replaced by voluntary association. Bakunin; Sorel and the general strike.', facts: () => [['Reflections on Violence', `${M.TEXTS.reflections}`]] },
  spd: { text: 'The SPD’s share of the Reichstag vote at each election, 1877–1912. Germany’s Reichstag was elected by universal male suffrage.', facts: s => { const k = M.spdNow(s.c); return k < 0 ? [['from', `${M.SPD[0][0]}`]] : [[`${M.SPD[k][0]}`, `${M.SPD[k][1]}%`]]; } },
  antisocialist: { text: 'The Anti-Socialist Laws (1878–1890) banned socialist meetings, newspapers and organizations, but not socialist candidates; the SPD’s vote kept growing.', facts: () => [['in force', `${M.ANTISOC.from}–${M.ANTISOC.to}`], ['1890', `${spd(1890)}% of the vote`]] },
  street: { text: 'A street in section, before and after the rebuilding.', facts: s => [['now', M.cityPhase(s.c)]] },
  oldquarter: { text: 'The old quarter: crooked lanes, crowded houses, no drains, and wells near cesspits, where cholera spread.', facts: () => [['cholera in Britain', '1832, 1848–1849']] },
  boulevard: { text: 'The boulevard: wide and straight, lined with uniform blocks and trees. Haussmann rebuilt central Paris in this way, 1853–1870.', facts: () => [['Haussmann', `${M.CITY.haussmannFrom}–${M.CITY.haussmannTo}`]] },
  lamps: { text: 'Gas lamps: lit streets for safety, policing and an evening city of cafés, theaters and shops.', facts: () => [['London’s police', `${M.CITY.police}`]] },
  sewer: { text: 'The sewer: waste carried away underground, apart from the clean-water mains. Sewers and clean water did more than doctors to cut deaths from cholera and typhoid.', facts: () => [['Chadwick’s report', `${M.CITY.chadwick}`], ['Public Health Act', `${M.CITY.health}`], ['the Great Stink', `${M.CITY.stink}`]] },
  line: { text: `The age of industry on one line, ${M.CAUSE.from}–${M.CAUSE.to}.`, facts: s => [['year', `${Math.floor(M.causeYear(s.c))}`]] },
  row0: { text: 'Industry and the economy: steam, railways, the Zollverein, steel, Witte’s railways.', facts: () => M.EVENTS.filter(e => e.row === 0).map(e => [`${e.y}`, e.name]) },
  row1: { text: 'Society and reform: factory laws, reports, ideas, parties and insurance.', facts: () => M.EVENTS.filter(e => e.row === 1).map(e => [`${e.y}`, e.name]) },
  row2: { text: 'Politics and revolution: the Vienna order, its challengers, and reform from above.', facts: () => M.EVENTS.filter(e => e.row === 2).map(e => [`${e.y}`, e.name]) },
  causes: { text: 'Each arc joins a cause to its effect: the steam engine to railways and factory laws, the potato blight (1845) to the repeal of the Corn Laws and to 1848, Marx to the SPD and the SPD to Bismarck’s insurance, emancipation to Witte’s industrialization and that to 1905.', facts: () => M.EVENTS.filter(e => e.cause >= 0).map(e => [M.EVENTS[e.cause].name, e.name]) },
};
