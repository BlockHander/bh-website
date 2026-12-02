// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const n = x => x.toLocaleString('en-US');
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const share = y => M.LANDSHARE.find(r => r[0] === y)[1];
const pctYes = k => (100 * M.PLEBISCITE[k].yes / (M.PLEBISCITE[k].yes + M.PLEBISCITE[k].no)).toFixed(1);
const lang = k => M.ahPct(k).toFixed(1);
const idea = k => M.IDEAS.find(d => d.key === k);
const ans = k => M.ANSWERS.find(a => a.key === k);

export const PAGES = [
  {
    kicker: 'Unit 7', title: '19th-Century Perspectives and Political Developments', sub: `c. ${M.UNIT.from}–${M.UNIT.to}`,
    body: `
      <p class="lede">Between the Congress of Vienna in ${M.UNIT.from} and the shots at Sarajevo in ${M.UNIT.to}, Europe was remade by one idea above all, the <b>nation</b>. Nationalism united Italy and Germany, split the Habsburg and Ottoman lands, fed an arms race and a scramble for empire, and set the great powers into two armed camps.</p>
      <p>The unit has three strands. First, <b>politics</b>: the conservative order built at Vienna and policed by the <b>Concert of Europe</b> broke down after ${M.CRIMEA.to}, and a new generation of conservative leaders, Napoleon III, Cavour and Bismarck, harnessed nationalism to build strong states; the new Germany then changed the balance of power, and Europe’s alliances hardened into the blocs that went to war in 1914. Second, <b>empire</b>: industrial Europe used new weapons, steamships and medicine to conquer most of Africa and much of Asia, and its rivalries abroad came home as diplomatic crises. Third, <b>ideas and the arts</b>: after 1848 Europe turned to realism and science, Darwin’s theory of evolution among them; by 1900 thinkers, scientists and artists had begun to doubt that reason and objective knowledge could explain the world.</p>
      <table class="data">
        <tr><th>topic</th><th></th></tr>
        <tr><td>7.1</td><td>Contextualizing 19th-Century Perspectives and Political Developments</td></tr>
        <tr><td>7.2</td><td>Nationalism</td></tr>
        <tr><td>7.3</td><td>National Unification and Diplomatic Tensions</td></tr>
        <tr><td>7.4</td><td>Darwinism, Social Darwinism</td></tr>
        <tr><td>7.5</td><td>The Age of Progress and Modernity</td></tr>
        <tr><td>7.6</td><td>New Imperialism: Motivations and Methods</td></tr>
        <tr><td>7.7</td><td>Imperialism’s Global Effects</td></tr>
        <tr><td>7.8</td><td>19th-Century Culture and Arts</td></tr>
        <tr><td>7.9</td><td>Causation in 19th-Century Perspectives and Political Developments</td></tr>
      </table>
      <p>The figure is the unit’s two great unifications, region by region, ${M.UNI.from}–${M.ITALY.capital}: ${red('red')} the Kingdom of Sardinia (Piedmont) becoming Italy, ${blue('blue')} Prussia becoming Germany, gray the Austrian Empire, which lost to both. Borders are drawn by modern country: a schematic, not a survey.</p>
      <p>Unit 7 is about ${M.UNIT.share} of the AP exam.</p>`,
    cam: { target: [ST.uni - 0.5, 0, 0.6], az: 0, el: 64, dist: 64 }, lit: 'italy', look: { ally: 0 }, scene: 'uni',
    fig: 'Italy and Germany unified, 1856–1871',
  },
  {
    kicker: '7.1', title: 'Contextualizing 19th-Century Perspectives and Political Developments', sub: 'the Vienna settlement and its undoing',
    body: `
      <p class="lede">Nationalism and imperialism grew out of the world the Congress of Vienna tried to freeze in ${M.UNIT.from}: a Europe of dynasties and balanced great powers, shaken by liberal and national revolts and then by the Crimean War.</p>
      <p><b>The settlement.</b> After Napoleon’s defeat the five great powers, ${M.VIENNA.five.join(', ')}, redrew the map at Vienna (${M.VIENNA.from}–${M.VIENNA.to}) on three principles: <b>legitimacy</b> (restore the old dynasties), <b>compensation</b> and the <b>balance of power</b>. The Austrian chancellor <b>Klemens von Metternich</b> led the effort to hold down liberalism and nationalism, which he saw as threats to a multinational empire; the powers met in congresses (the <b>Concert of Europe</b>) and sent troops to crush revolts, as Austria did in Naples in 1821. In the German states the <b>Carlsbad Decrees</b> (${M.VIENNA.carlsbad}) censored the press and policed the universities.</p>
      <p><b>The waves of revolt.</b> Liberals wanted constitutions, elected assemblies and civil rights; nationalists wanted their nations united or free. They rose in three waves:</p>
      <table class="data">
        <tr><th>wave</th><th>where</th><th>outcome</th></tr>
        <tr><td>1820–1825</td><td>Spain, Naples, Greece, St Petersburg</td><td>crushed, except Greece (independent 1830)</td></tr>
        <tr><td>1830</td><td>Paris, Brussels, Warsaw</td><td>a liberal king in France; Belgium independent; Poland crushed</td></tr>
        <tr><td>1848–1849</td><td>Paris, Vienna, Berlin, Milan, Budapest, Prague, Frankfurt, Rome</td><td>Metternich falls; almost every revolution defeated by 1849</td></tr>
      </table>
      <p>The <b>revolutions of 1848</b>, the “springtime of peoples,” failed because liberals and radicals split, nationalities turned on one another (Hungarians against Croats, Germans against Czechs), and armies stayed loyal to their kings. But they ended serfdom in the Habsburg lands, brought universal male suffrage to France, and taught a lesson: idealism and parliaments had not united Germany or Italy. After 1848 Europe turned toward <b>realism</b> in politics (<i>Realpolitik</i>), in philosophy and in the arts.</p>
      <p><b>The Crimean War</b> (${M.CRIMEA.from}–${M.CRIMEA.to}) pitted Russia against the Ottoman Empire, Britain and France, and from ${M.CRIMEA.piedmont} Piedmont. It exposed the weakness of the Ottoman Empire, “the sick man of Europe,” and broke the Concert: Austria, saved by Russia in 1849, refused to help it, and Russia stopped defending the order of 1815. Without that guarantee, Italy and Germany could be unified by war in the next fifteen years.</p>
      <p><b>The wider context.</b> The second industrial revolution (steel, chemicals, electricity) gave the powers the means to build railways, arm mass armies and conquer empires; mass literacy and cheap newspapers spread national feeling; and science seemed to promise that every problem could be solved.</p>
      <p>The figure is Europe in ${M.UNIT.from}: ${blue('blue')} the Austrian Empire, gray the other four great powers, pale the Ottoman Empire; ${red('red')} pins rise at each revolt, 1820–1849, and then the Crimean War.</p>`,
    cam: { target: [ST.ctx + 1, 0, 0.6], az: 0, el: 64, dist: 64 }, lit: 'revolts', look: {}, scene: 'ctx',
    fig: 'The Vienna order and its revolts, 1815–1856',
  },
  {
    kicker: '7.2', title: 'Nationalism', sub: 'romantic, liberal, conservative, racial',
    body: `
      <p class="lede">Nationalism, the belief that a people sharing a language, history and culture should have its own state and owe it first loyalty, took many forms in the nineteenth century, from the poets’ love of folk songs to the racial hatred of anti-Semites.</p>
      <table class="data">
        <tr><th>form</th><th>idea</th><th>examples</th></tr>
        <tr><td>romantic</td><td>each people has a soul (a <i>Volksgeist</i>) in its language, songs and tales</td><td>J. G. Fichte’s <i>Addresses to the German Nation</i> (${M.NATS.fichte[0]}–${M.NATS.fichte[1]}); the Grimm brothers’ tales (${M.NATS.grimm})</td></tr>
        <tr><td>liberal</td><td>free nations, with constitutions and rights, living as brothers</td><td>Giuseppe Mazzini’s Young Italy (${M.NATS.mazzini}); the Frankfurt Parliament (1848)</td></tr>
        <tr><td>conservative</td><td>nationalism harnessed to strengthen the state and the crown</td><td>Napoleon III, Cavour, Bismarck</td></tr>
        <tr><td>racial and chauvinist</td><td>the nation as a race; glory through expansion; enemies within</td><td>anti-Semitism, the Dreyfus affair, Pan-Slavism, the Pan-German League</td></tr>
      </table>
      <p><b>New conservatives.</b> After 1848 a new generation of leaders learned to use popular nationalism instead of fighting it. <b>Napoleon III</b>, elected president in 1848 and emperor from ${M.NATS.napoleonIII}, combined universal male suffrage and plebiscites with authoritarian rule and a glorious foreign policy. <b>Cavour</b> and <b>Bismarck</b> used nationalism to enlarge Piedmont and Prussia (7.3).</p>
      <p><b>Pan-Slavism</b> taught that the Slavic peoples (Russians, Poles, Czechs, Serbs and others) were one family; a Slavic Congress met in Prague in ${M.NATS.slavic}, and later Russian Pan-Slavists cast Russia as the protector of the Balkan Slavs against the Ottomans and Austria-Hungary.</p>
      <p><b>The dual monarchy.</b> Nationalism threatened the multinational Habsburg empire most. Beaten by Prussia in 1866, Emperor Franz Joseph struck the <b>Compromise (<i>Ausgleich</i>) of ${M.NATS.ausgleich}</b> with the Magyars, its largest minority: Austria and Hungary became two states with one monarch, one army and one foreign policy. It stabilized the empire by sharing power with the Hungarians, but the Czechs, Poles, South Slavs, Romanians and others were left out. In 1910 German speakers were ${lang('German')}% of the people and Hungarian speakers ${lang('Hungarian')}%: together well under half.</p>
      <p><b>Anti-Semitism and Zionism.</b> Western European Jews gained civil rights (France 1791, Austria-Hungary 1867, Germany 1871) and many became acculturated to national life. But late in the century a new, racial anti-Semitism treated Jews as an alien race rather than a religion. Adolf Stoecker’s Christian Social party in Berlin (${M.NATS.stoecker}) and Karl Lueger, mayor of Vienna (${M.NATS.lueger[0]}–${M.NATS.lueger[1]}), won votes with it; in Russia, pogroms followed the assassination of Alexander II (${M.NATS.pogroms}). In France the Jewish army captain <b>Alfred Dreyfus</b> was falsely convicted of spying in ${M.NATS.dreyfus}; Émile Zola’s open letter “J’accuse…!” (${M.NATS.zola}) split the nation, and Dreyfus was cleared only in ${M.NATS.dreyfusCleared}. The journalist <b>Theodor Herzl</b>, who covered the affair, concluded that Jews would be safe only in a state of their own: <i>The Jewish State</i> (${M.NATS.herzl}) and the First Zionist Congress at Basel (${M.NATS.basel}) founded political <b>Zionism</b>, a Jewish nationalism.</p>
      <p>The figure: five forms on five plinths, ${red('red')} those that built nations, gray racial nationalism, ${blue('blue')} Zionism; behind them, Austria-Hungary’s languages in the census of 1910, ${red('red')} the two nations of the Compromise.</p>`,
    cam: { target: [ST.nat, 1.6, 0], az: 0, el: 18, dist: 50 }, lit: 'state', look: {}, scene: 'nat',
    fig: 'The forms of nationalism',
  },
  {
    kicker: '7.3', title: 'National Unification and Diplomatic Tensions', sub: 'Cavour, Garibaldi, Bismarck, and the alliances',
    body: `
      <p class="lede">Italy and Germany were united not by the idealists of 1848 but by conservative statesmen using diplomacy, war and the votes of the people; the new Germany then changed the balance of power, and Europe split into two armed camps.</p>
      <p><b>Italy.</b> <b>Count Camillo di Cavour</b>, prime minister of Piedmont-Sardinia, modernized its economy and army, sent troops to the Crimea to win a seat at the peace, and in ${M.ITALY.plombieres} secretly agreed with Napoleon III at Plombières to fight Austria together. War came in ${M.ITALY.war}: after Magenta and Solferino, Piedmont gained Lombardy, and in 1860 the central duchies voted to join it; France took Savoy and Nice as its price. Then <b>Giuseppe Garibaldi</b>, the popular republican, landed in Sicily with about ${n(M.ITALY.men)} volunteers, the “Red Shirts,” and conquered the Kingdom of the Two Sicilies. Cavour sent Piedmont’s army south through the Papal States to meet him; Garibaldi handed his conquests to King Victor Emmanuel II. Plebiscites sealed each step: on 21 October 1860, ${pctYes('naples')}% of voters in the mainland south and ${pctYes('sicily')}% in Sicily voted yes, in open ballots. The <b>Kingdom of Italy</b> was proclaimed in ${M.ITALY.kingdom}; it took Venetia in ${M.ITALY.venetia} (as Prussia’s ally) and Rome in ${M.ITALY.rome}, when French troops left to fight Prussia.</p>
      <table class="data">
        <tr><th>plebiscite, 21 Oct 1860</th><th>yes</th><th>no</th></tr>
        <tr><td>Naples (mainland)</td><td>${n(M.PLEBISCITE.naples.yes)}</td><td>${n(M.PLEBISCITE.naples.no)}</td></tr>
        <tr><td>Sicily</td><td>${n(M.PLEBISCITE.sicily.yes)}</td><td>${n(M.PLEBISCITE.sicily.no)}</td></tr>
      </table>
      <p><b>Germany.</b> Prussia already led the <b>Zollverein</b>, a customs union (${M.GERMANY.zollverein}), and had Germany’s fastest-growing industry. <b>Otto von Bismarck</b>, minister-president from ${M.GERMANY.bismarck}, defied the liberal parliament to expand the army, declaring that the great questions of the day would be decided not by speeches and majority votes, the mistake of 1848, but by “iron and blood.” His <b>Realpolitik</b> took three short wars: with Austria against Denmark (${M.GERMANY.denmark}), over Schleswig and Holstein; against Austria (${M.GERMANY.austria}), won at Königgrätz in seven weeks, after which Prussia annexed Hanover and its other northern foes and formed the North German Confederation (${M.GERMANY.northConf}) with an elected Reichstag; and against France (${M.GERMANY.war[0]}–${M.GERMANY.war[1]}), provoked by his edited Ems telegram. Railways, the telegraph, breech-loading rifles and Krupp steel guns won them. The <b>German Empire</b> was proclaimed at Versailles on 18 January ${M.GERMANY.empire}; France lost Alsace-Lorraine and paid ${M.GERMANY.indemnity} billion francs.</p>
      <p><b>Bismarck’s alliances.</b> Germany was now Europe’s strongest power. To keep the peace that suited it, Bismarck isolated a France bent on revenge: the <b>Three Emperors’ League</b> with Austria-Hungary and Russia (${M.BISMARCK.league}), the <b>Dual Alliance</b> with Austria-Hungary (${M.BISMARCK.dual}), the <b>Triple Alliance</b> with Italy (${M.BISMARCK.triple}), and the secret <b>Reinsurance Treaty</b> with Russia (${M.BISMARCK.reinsurance}). Kaiser Wilhelm II dismissed him in ${M.BISMARCK.dismissed} and let the treaty with Russia lapse. France and Russia allied (${M.ENTENTE.francoRussian}); Germany’s navy and its clumsy diplomacy pushed Britain out of its “splendid isolation” into the <b>Entente Cordiale</b> with France (${M.ENTENTE.cordiale}) and an agreement with Russia (${M.ENTENTE.angloRussian}): the <b>Triple Entente</b>.</p>
      <p><b>The Balkans.</b> As Ottoman power ebbed, the Balkan nations rose. The <b>Congress of Berlin</b> (${M.BALKAN.berlin}) made Serbia, Montenegro and Romania independent, shrank the Bulgaria Russia had created, and let Austria-Hungary occupy Bosnia-Herzegovina. Austria-Hungary’s annexation of Bosnia (${M.BALKAN.bosnia}) enraged Serbia, which looked to Russia; in the <b>Balkan Wars</b> (${M.BALKAN.first}–${M.BALKAN.second}) the Balkan states took almost all the Ottomans’ European lands, then fought over the spoils. A larger Serbia stood beside a fearful Austria-Hungary, each backed by a great power.</p>
      <p>The figure is the same map, ${M.ALLY.from}–${M.ALLY.to}: ${red('red')} Germany and the powers allied with it each year, ${blue('blue')} the Entente, gray a power isolated or uncommitted. Watch Russia change sides in 1890–1894, and France and Britain leave isolation.</p>`,
    cam: { target: [ST.uni + 2, 0, 0.6], az: 0, el: 64, dist: 64 }, lit: 'triple', look: { ally: 1 }, scene: 'ally',
    fig: 'The alliances, 1871–1914',
  },
  {
    kicker: '7.4', title: 'Darwinism, Social Darwinism', sub: 'natural selection, and its misuse',
    body: `
      <p class="lede">Charles Darwin gave a scientific, material account of how living things change and how human beings came to be; others turned it, against much of what he wrote, into a justification for racism, war and empire.</p>
      <p><b>The theory.</b> On the voyage of HMS <i>Beagle</i> (${M.TREE.beagle[0]}–${M.TREE.beagle[1]}) Darwin collected fossils and species, among them the Galápagos finches and tortoises; in ${M.TREE.notebook} he sketched a branching tree of descent in his notebook. Reading Malthus on population, he saw that more creatures are born than can survive: those with variations that suit their surroundings live to breed and pass them on. Over long ages this <b>natural selection</b> forms new species. When Alfred Russel Wallace reached the same idea, their papers were read together (${M.TREE.wallace}), and Darwin published <i>On the Origin of Species</i> in ${M.TREE.origin}. <i>The Descent of Man</i> (${M.TREE.descent}) put human beings in the same tree.</p>
      <blockquote>“There is grandeur in this view of life, with its several powers, having been originally breathed into a few forms or into one; and that, whilst this planet has gone cycling on according to the fixed law of gravity, from so simple a beginning endless forms most beautiful and most wonderful have been, and are being, evolved.”<br>— Charles Darwin, <i>On the Origin of Species</i>, ${M.TREE.origin}</blockquote>
      <p><b>The reaction.</b> The theory needed no designer and made the earth far older than a literal reading of Genesis. Many churchmen attacked it (Bishop Samuel Wilberforce debated Thomas Huxley, “Darwin’s bulldog,” at Oxford in 1860); other Christians made their peace with it. It strengthened the belief that science, not revelation, explains nature (7.5).</p>
      <p><b>Social Darwinism.</b> <b>Herbert Spencer</b>, who coined “survival of the fittest” (${M.TREE.spencer}), and others applied struggle and selection to human societies. Social Darwinists argued that competition between individuals, nations and races was natural and good: the poor were “unfit,” so welfare only weakened the race; strong nations should rule weak ones; war was a test of national fitness. Darwin’s cousin Francis Galton coined <b>eugenics</b> (${M.TREE.galton}), the idea of improving a population by controlling who has children. These ideas fed racialism, anti-Semitism (7.2) and the claims of cultural and racial superiority that justified empire (7.6).</p>
      <table class="data">
        <tr><th>Darwin’s science</th><th>Social Darwinism</th></tr>
        <tr><td>describes how species change over generations</td><td>prescribes how societies should behave</td></tr>
        <tr><td>fitness: leaving offspring in a given environment</td><td>fitness: wealth, power, “race”</td></tr>
        <tr><td>evidence: fossils, breeding, geography of species</td><td>analogy, with little evidence</td></tr>
      </table>
      <p><b>Reading a source.</b> A Social Darwinist cartoon or speech tells you what its author wanted readers to believe about competition, class or race, and is good evidence of that era’s attitudes; it is poor evidence about biology.</p>
      <p>The figure is a tree of descent growing level by level: ink branches, ${red('red')} one line from the common ancestor to a living species, gray the lines that died out; beside it, Darwin’s book and Spencer’s.</p>`,
    cam: { target: [ST.tree + 2.5, 3.6, 0], az: 0, el: 12, dist: 48 }, lit: 'lineage', look: {}, scene: 'tree',
    fig: 'The tree of life',
  },
  {
    kicker: '7.5', title: 'The Age of Progress and Modernity', sub: 'positivism, then the irrational and the relative',
    body: `
      <p class="lede">Through most of the century educated Europeans trusted reason and science to explain nature and improve society. By 1900 philosophers, a psychologist and physicists had begun to argue that human beings were driven by the irrational, and that even physics did not give a fixed, objective picture of the world: the start of <b>modernism</b>.</p>
      <p><b>Positivism and progress.</b> <b>Auguste Comte</b>’s <i>Course of Positive Philosophy</i> (1830–1842) taught that knowledge passes through religious and philosophical stages to a final, scientific (“positive”) one, and that a science of society, which he named sociology, could find its laws. Germ theory (Louis Pasteur, 1860s), antiseptic surgery (Joseph Lister, ${M.SCIENCE.lister}), the periodic table, electricity and steel seemed to prove it. Karl Marx called his socialism scientific; realist novelists studied society like scientists (7.8).</p>
      <p><b>The irrational.</b> Later thinkers stressed impulse, will and struggle over reason:</p>
      <table class="data">
        <tr><th>year</th><th>who</th><th>idea</th></tr>
        ${M.IDEAS.filter(d => d.side === 'new').map(d => `<tr><td>${Math.floor(d.y)}</td><td>${d.who}</td><td>${d.what}</td></tr>`).join('')}
      </table>
      <p><b>Friedrich Nietzsche</b> declared “God is dead,” attacked Christian and middle-class morality as slavish, and praised the will to power and the “superman” who would create his own values. <b>Henri Bergson</b> valued intuition and a vital force over analysis. <b>Georges Sorel</b> argued that workers needed a myth, the general strike, and violence to move them, not reasoned programs. Such ideas fed the belief that conflict and struggle led to progress.</p>
      <p><b>Freud.</b> The Viennese doctor <b>Sigmund Freud</b>, in <i>The Interpretation of Dreams</i> (dated 1900), described a mind mostly hidden from itself: unconscious desires and memories, many sexual and from childhood, struggle with the conscious self and with conscience, and surface in dreams, slips and neuroses. Psychoanalysis made the irrational part of human nature.</p>
      <p><b>The new physics.</b> Newton’s laws had pictured the universe as clockwork, absolute space and time, and matter that could be measured exactly. X-rays (${M.SCIENCE.xrays}) and radioactivity (Becquerel ${M.SCIENCE.becquerel}; Marie and Pierre Curie) showed atoms were not solid and unchanging; <b>Max Planck</b> proposed (1900) that energy comes in packets, quanta, the start of <b>quantum mechanics</b>; <b>Albert Einstein</b>’s special relativity (${idea('einstein').y}) made time and space relative to the observer. Newtonian physics still worked for everyday things, but no longer counted as the final, objective description of nature.</p>
      <p>The figure: ${red('red')} Newton’s clockwork, an orrery whose orbits start to wobble as the century ends, and ${blue('blue')} the surface of Freud’s mind, most of it below; on the line, each idea rising in its year, ${red('red')} the confident, ${blue('blue')} the unsettling.</p>`,
    cam: { target: [ST.mod + 0.5, 0.8, 1.2], az: 0, el: 22, dist: 50 }, lit: 'orrery', look: {}, scene: 'mod',
    fig: 'From certainty to doubt',
  },
  {
    kicker: '7.6', title: 'New Imperialism: Motivations and Methods', sub: 'why Europe conquered, and how it could',
    body: `
      <p class="lede">From about 1870 the European powers seized most of Africa and much of Asia in a burst of conquest, the <b>New Imperialism</b>. They wanted markets, raw materials and prestige; they told themselves it was a civilizing duty; and new weapons, ships and medicines made it cheap.</p>
      <p><b>Motives.</b></p>
      <table class="data">
        <tr><th>motive</th><th>for example</th></tr>
        <tr><td>economic: raw materials, markets, investment</td><td>rubber, palm oil, cotton, copper, gold and diamonds; outlets for factory goods and capital</td></tr>
        <tr><td>strategic and national rivalry</td><td>Britain guarding the route to India (Egypt, Suez, the Cape); France restoring prestige after 1871; Germany and Italy wanting colonies as great powers should; coaling stations for steam navies</td></tr>
        <tr><td>cultural and racial superiority</td><td>the French <i>mission civilisatrice</i>; Kipling’s “The White Man’s Burden” (1899); Social Darwinism; missionaries</td></tr>
      </table>
      <p>At the <b>Berlin Conference</b> (${M.BERLIN_CONF.from}–${M.BERLIN_CONF.to}), called by Bismarck, ${M.BERLIN_CONF.powers} states, and no African, set rules for claiming Africa: a claim needed “effective occupation.” About ${M.AFR.share1870}% of Africa was under European rule in 1870 and about ${M.AFR.share1914}% by 1914. Meanwhile Europe’s older colonies in the Americas had broken free politically, though not economically: Latin America still sold raw materials to, and borrowed from, Britain.</p>
      <table class="data">
        <tr><th>year</th>${M.LANDSHARE.map(([y]) => `<th>${y}</th>`).join('')}</tr>
        <tr><td>land held by Europeans and their descendants</td>${M.LANDSHARE.map(([, p]) => `<td>${p}%</td>`).join('')}</tr>
      </table>
      <p>(D. K. Fieldhouse’s figures, as quoted by Daniel Headrick; they count the Americas.)</p>
      <p><b>Methods: weapons.</b> The Minié ball (${M.TECH.minie}), a bullet for rifled muskets; breech-loading rifles, quick to load lying down; and the <b>Maxim gun</b> (${M.TECH.maxim}), the first fully automatic machine gun. At Omdurman in Sudan (${M.OMDURMAN.y}) about ${n(M.OMDURMAN.sudaneseDead[0])}–${n(M.OMDURMAN.sudaneseDead[1])} Sudanese were killed (estimates vary) against about ${M.OMDURMAN.britishDead} British and Egyptian dead.</p>
      <p><b>Communication and transport.</b> Steamships and river gunboats carried troops inland; the Suez Canal (${M.TECH.suez}) cut the voyage to India; railways opened interiors; the telegraph let London and Paris command distant colonies in hours; photography carried images of empire home.</p>
      <p><b>Medicine.</b> <b>Quinine</b> (isolated ${M.TECH.quinine}) protected Europeans from malaria, so tropical Africa was no longer “the white man’s grave”; Pasteur’s germ theory, antiseptics and anesthesia, and public-health works cut deaths in colonial towns and armies.</p>
      <p>The figure is the scramble tile by tile, ${M.AFR.from}–${M.AFR.to}: ${red('red')} British rule, ${blue('blue')} French, gray the other powers (Belgium’s king, Germany, Portugal, Italy, Spain); in paper, Ethiopia and Liberia, still independent in 1914.</p>`,
    cam: { target: [ST.afr, 0, 0.6], az: 0, el: 64, dist: 74 }, lit: 'britain', look: {}, scene: 'afr',
    fig: 'The scramble for Africa, 1870–1914',
  },
  {
    kicker: '7.7', title: 'Imperialism’s Global Effects', sub: 'rivalry, debate and resistance',
    body: `
      <p class="lede">Empire changed Europe as well as the lands it ruled: it strained the alliances, divided opinion at home, changed what artists painted, and provoked resistance that, by 1914, was turning into modern nationalism.</p>
      <p><b>Diplomatic tensions.</b> Colonial rivalry brought the powers close to war again and again. At <b>Fashoda</b> on the Upper Nile (${ans('fashoda').y}) a British army met a small French force; France backed down, and then chose friendship with Britain (1904). In the <b>Moroccan crises</b> Germany tried to break that friendship: Wilhelm II landed at Tangier (${ans('tangier').y}) to back Morocco’s independence, but at the Algeciras Conference (1906) only Austria-Hungary supported Germany; when a German gunboat arrived at Agadir (${ans('agadir').y}), Britain stood with France again. Each crisis tightened the Entente and deepened Germany’s fear of encirclement.</p>
      <p><b>Debate at home.</b> Imperialism was popular with nationalist leagues, such as the Pan-German League (${M.DEBATE.panGerman}), and with the cheap press; it was attacked by others. The British economist <b>J. A. Hobson</b> (<i>Imperialism: A Study</i>, ${M.DEBATE.hobson}) argued that empire served investors, not the nation; <b>Lenin</b> (<i>Imperialism, the Highest Stage of Capitalism</i>, ${M.DEBATE.lenin}) called it capitalism’s last stage. The <b>Congo Reform Association</b> (${M.DEBATE.congoReform}) exposed forced labor and mutilation in King Leopold II’s Congo, and Belgium took the colony from him in 1908. The Boer War (${M.DEBATE.boer[0]}–${M.DEBATE.boer[1]}), with its concentration camps, shook British confidence.</p>
      <p><b>Culture.</b> Encounters with other peoples changed European art: Japanese prints inspired the Impressionists and Van Gogh, Gauguin painted Tahiti, and African masks shaped Picasso’s Cubism (7.8). Exhibitions and novels such as Conrad’s <i>Heart of Darkness</i> (1899) carried empire home.</p>
      <p><b>Responses to empire.</b></p>
      <table class="data">
        <tr><th>year</th><th>where</th><th>what</th></tr>
        ${M.ANSWERS.filter(a => a.kind === 'resist').map(a => `<tr><td>${a.y}</td><td>${a.name}</td><td>${a.text}</td></tr>`).join('')}
      </table>
      <p>Especially as non-Europeans learned Western ideas of liberty and nationhood, they turned them against their rulers: the Indian National Congress (${ans('congress').y}) pressed for self-government; Japan modernized its economy, army and government after the <b>Meiji Restoration</b> (${ans('meiji').y}), defeated China (1895) and Russia (1905), and showed that a non-European state could match the powers.</p>
      <p>The figure is the world in 1914: ${red('red')} British rule, ${blue('blue')} French, gray the other European powers; ink pins rise at the answers to empire, paper ones at the crises between the powers.</p>`,
    cam: { target: [ST.emp, 0, 0.4], az: 0, el: 76, dist: 82 }, lit: 'answers', look: {}, scene: 'emp',
    fig: 'The European empires in 1914',
  },
  {
    kicker: '7.8', title: '19th-Century Culture and Arts', sub: 'Romanticism, Realism, modern art',
    body: `
      <p class="lede">Nineteenth-century art swung between feeling and fact: Romantics broke with classical rules to paint emotion, nature and nations; Realists showed ordinary people and social problems; and modern artists left representation behind, often to the public’s outrage.</p>
      <p><b>Romanticism</b> (about 1800–1850) rejected the Enlightenment’s cool reason and Neoclassicism’s rules for emotion, intuition, nature, the individual, the supernatural and the national past. Painters: Francisco Goya’s <i>Third of May 1808</i> (${M.ARTS.goya}); Caspar David Friedrich’s lone figures before vast landscapes (<i>Wanderer above the Sea of Fog</i>, about ${M.ARTS.wanderer}); J. M. W. Turner’s storms and steam; John Constable’s countryside (<i>The Hay Wain</i>, ${M.ARTS.hayWain}); Eugène Delacroix’s <i>Liberty Leading the People</i> (${M.ARTS.liberty}). Composers stretched classical forms to express feeling and nation: Beethoven’s Ninth Symphony (${M.ARTS.ninth}), Chopin’s Polish mazurkas, Wagner’s operas of German myth, Tchaikovsky. Writers responded to the French and industrial revolutions: Wordsworth and Coleridge (<i>Lyrical Ballads</i>, ${M.ARTS.lyrical}), Goethe, Byron (who died for Greek independence), Percy Shelley, Keats, Mary Shelley’s <i>Frankenstein</i> (${M.ARTS.frankenstein}), a warning against science unbound, and Victor Hugo.</p>
      <p><b>Realism</b> (about 1840–1880) followed the failures of 1848 and the rise of science and industry: artists and writers set out to depict life as it was, especially the lives of workers and peasants, and to expose social problems. Gustave Courbet’s <i>Stone Breakers</i> (${M.ARTS.stoneBreakers}); Jean-François Millet’s <i>Gleaners</i> (${M.ARTS.gleaners}); Honoré Daumier’s caricatures of politicians and lawyers; the novels of Balzac, Charles Dickens (<i>Hard Times</i>, ${M.ARTS.hardTimes}), George Eliot (Mary Ann Evans), Dostoevsky (<i>Crime and Punishment</i>, ${M.ARTS.crime}), Tolstoy (<i>War and Peace</i>, ${M.ARTS.war}), Thomas Hardy, and Émile Zola, whose <i>Germinal</i> (${M.ARTS.germinal}) is about a coal miners’ strike.</p>
      <p><b>Modern art</b> moved from the representational to the subjective, abstract and expressive:</p>
      <table class="data">
        <tr><th>movement</th><th>artists</th><th>what was new</th></tr>
        <tr><td>Impressionism (first exhibition ${M.ARTS.firstShow})</td><td>Claude Monet, Edgar Degas</td><td>light and the passing moment, in quick visible strokes, often outdoors; the name mocked Monet’s <i>Impression, Sunrise</i> (${M.ARTS.sunrise})</td></tr>
        <tr><td>Post-Impressionism</td><td>Paul Cézanne, Vincent van Gogh</td><td>structure and emotion: Cézanne’s solid forms, Van Gogh’s swirling color (<i>The Starry Night</i>, ${M.ARTS.starry})</td></tr>
        <tr><td>Fauvism (${M.ARTS.fauves})</td><td>Henri Matisse</td><td>pure, unnatural color for expression</td></tr>
        <tr><td>Cubism (from ${M.ARTS.demoiselles})</td><td>Pablo Picasso, Georges Braque</td><td>objects broken into facets, seen from several sides at once</td></tr>
      </table>
      <p>Many audiences believed art should show shared, idealized values such as beauty and patriotism, and were provoked: critics jeered the Impressionists, and the premiere of Stravinsky’s <i>Rite of Spring</i> in Paris (${M.ARTS.rite}) ended in uproar.</p>
      <p>The figure: four easels painted in turn, a Romantic, a Realist, an Impressionist and a Cubist canvas, ${red('red')} on each the thing it is about.</p>`,
    cam: { target: [ST.art, 1.9, 0], az: 0, el: 10, dist: 49 }, lit: 'monet', look: {}, scene: 'art',
    fig: 'Four easels',
  },
  {
    kicker: '7.9', title: 'Causation in 19th-Century Perspectives and Political Developments', sub: 'nationalism, empire and the road to 1914',
    body: `
      <p class="lede">Explaining causation means telling the main causes from the secondary ones and following effects to their own effects. Unit 7 asks how nationalist and imperialist movements affected the stability of Europe and the world: mostly, by undermining it.</p>
      <table class="data">
        <tr><th>cause</th><th>effect</th></tr>
        <tr><td>the Vienna settlement’s suppression of liberals and nationalists</td><td>revolutions in 1820, 1830 and 1848</td></tr>
        <tr><td>the failure of 1848; the Crimean War’s breakup of the Concert</td><td>unification by Realpolitik: Cavour, Garibaldi, Bismarck</td></tr>
        <tr><td>a united, industrial Germany</td><td>a new balance of power; Bismarck’s alliances to isolate France</td></tr>
        <tr><td>Bismarck’s dismissal (1890), Germany’s navy and <i>Weltpolitik</i></td><td>the Franco-Russian Alliance, the Entente Cordiale, the Triple Entente</td></tr>
        <tr><td>industry, nationalism, Social Darwinism, new technology</td><td>the New Imperialism; colonial crises (Fashoda, Morocco)</td></tr>
        <tr><td>Ottoman decline and Balkan nationalism</td><td>the crises of 1878, 1908, 1912–1913, and Sarajevo, 1914</td></tr>
        <tr><td>Darwin, the new physics, Freud, Nietzsche</td><td>doubt about reason and objective knowledge: modernism</td></tr>
      </table>
      <p><b>Weighing causes.</b> Nationalism both built and broke states: it united Italy and Germany but threatened Austria-Hungary and the Ottoman Empire with dissolution. Imperialism exported European rivalries but, for a time, also gave them an outlet far from Europe; after 1900 the crises abroad fed back into the alliances at home. The alliance system was meant to deter war; by 1914 it meant a quarrel between Austria-Hungary and Serbia could draw in every great power.</p>
      <p><b>Continuity and change.</b> The balance of power, dynastic monarchy and great-power diplomacy lasted from 1815 to 1914; what changed was the force of mass politics, nationalism and industrial power behind them.</p>
      <p>The figure is the century on one line: each event rises in its year in its row, ${red('red')} nations and unification, ${blue('blue')} alliances and empire, gray ideas and arts, and arcs join causes to effects.</p>`,
    cam: { target: [ST.cause - 1.2, 0.6, -3.4], az: 0, el: 58, dist: 112 }, lit: 'causes', look: {}, scene: 'cause',
    fig: 'The century on one line',
  },
];

const ev = (y, list, f) => { const e = f(y); return e ? `${Math.floor(e.y)}: ${e.text}` : '—'; };
const latest = (pow, s) => { const y = M.afrYear(s.c), r = M.afrLatest(pow, y); return [['year', `${Math.round(y)}`], ['latest', r ? `${r.name} (${r.d0})` : '—']]; };
const step = (side, s) => { const y = M.uniYear(s.c), done = M.STEPS.filter(r => r.side === side && r.d0 <= y); return [['year', `${Math.floor(y)}`], ['latest', done.length ? done[done.length - 1].name : '—']]; };
const bloc = (k, s) => { const y = M.allyYear(s.c); return Object.entries(M.POWERS).filter(([p]) => M.blocOf(p, y) === k).map(([, p]) => p.name).join(', ') || 'none'; };

export const PLATES = {
  italy: { text: 'Italy, unified around the Kingdom of Sardinia (Piedmont): Lombardy (1859), the central duchies (1860), the south taken by Garibaldi and the Marche and Umbria (1860), Venetia (1866), Rome (1870). Savoy and Nice went to France in 1860.', facts: s => step('it', s) },
  germany: { text: 'Germany, unified around Prussia: Schleswig-Holstein (1864), Hanover and the northern states annexed (1866), the North German Confederation (1867), the southern states and Alsace-Lorraine (1871).', facts: s => step('de', s) },
  austria: { text: 'The Austrian Empire: beaten by France and Piedmont in 1859 and by Prussia in 1866, it lost Lombardy and Venetia and was shut out of Germany; Trentino and Trieste stayed Austrian (“unredeemed Italy”).', facts: () => [['Solferino', '1859'], ['Königgrätz', '1866'], ['Compromise', `${M.NATS.ausgleich}`]] },
  uniplaces: { text: 'Turin, Piedmont’s capital; Marsala, where the Thousand landed; Rome; Berlin; Königgrätz (1866); Sedan, where Napoleon III surrendered (1870).', facts: s => [['latest', ev(M.uniYear(s.c), M.UNI_EVENTS, M.uniEvent)]] },
  triple: { text: 'Germany and its partners: Bismarck’s Three Emperors’ League (1873), Dual Alliance (1879), Triple Alliance (1882) and Reinsurance Treaty (1887); after 1890 the Triple Alliance of Germany, Austria-Hungary and Italy.', facts: s => [['year', `${Math.floor(M.allyYear(s.c))}`], ['allied with Germany', bloc('red', s)]] },
  entente: { text: 'The Entente: the Franco-Russian Alliance (1894), the Entente Cordiale (1904), the Anglo-Russian Convention (1907).', facts: s => [['year', `${Math.floor(M.allyYear(s.c))}`], ['the Entente', bloc('blue', s)]] },
  isolated: { text: 'Powers without a partner: France, isolated by Bismarck until 1894; Britain, in “splendid isolation” until 1904; Russia, cut loose in 1890.', facts: s => [['year', `${Math.floor(M.allyYear(s.c))}`], ['isolated', bloc('dark', s)]] },
  crises: { text: 'The Congress of Berlin (1878), the first Moroccan crisis at Tangier (1905), the annexation of Bosnia (1908), the Balkan Wars (1912–1913) and the assassination at Sarajevo (1914).', facts: s => [['latest', ev(M.allyYear(s.c), M.ALLY_EVENTS, M.allyEvent)]] },
  austria15: { text: 'The Austrian Empire of 1815: Germans, Magyars, Czechs, Poles, Italians, South Slavs and more under one dynasty, which is why Metternich feared nationalism most.', facts: () => [['chancellor', 'Metternich, to 1848'], ['Carlsbad Decrees', `${M.VIENNA.carlsbad}`]] },
  greatpowers: { text: 'The other great powers of the Concert: Britain, France (readmitted in 1818), Prussia and Russia.', facts: () => [['Congress of Vienna', `${M.VIENNA.from}–${M.VIENNA.to}`]] },
  ottoman: { text: 'The Ottoman Empire, declining: Greece won independence in 1830, Serbia and the Romanian principalities autonomy; its weakness, the “Eastern Question,” drew in the powers.', facts: () => [['Greece', 'independent 1830']] },
  revolts: { text: 'Risings against the Vienna order: 1820–1825 (Spain, Naples, Greece, the Decembrists), 1830 (Paris, Brussels, Warsaw), 1848–1849 (across central Europe).', facts: s => { const r = M.ctxEvent(M.ctxYear(s.c)); return r ? [[`${Math.floor(r.y)}`, r.name], ['', r.text]] : [['from', `${M.CTX.from}`]]; } },
  crimea: { text: `The Crimean War (${M.CRIMEA.from}–${M.CRIMEA.to}): Russia against the Ottomans, Britain and France, and Piedmont from ${M.CRIMEA.piedmont}; Sevastopol fell after a long siege. It ended the Concert of Europe.`, facts: () => [['treaty', M.CRIMEA.treaty]] },
  romantic: { text: 'Romantic nationalism: the nation as a living spirit, found in folk tales, songs and language. Fichte’s Addresses (1807–1808); the Grimms’ tales (1812).', facts: () => [['Grimms', `${M.NATS.grimm}`]] },
  liberal: { text: 'Liberal nationalism: free nations under constitutions, with elected parliaments and rights. Mazzini founded Young Italy in 1831.', facts: () => [['Young Italy', `${M.NATS.mazzini}`]] },
  state: { text: 'Conservative nationalism: Napoleon III, Cavour and Bismarck used plebiscites, elections and war to strengthen the state, joining small states under one crown.', facts: () => [['Italy', `${M.ITALY.kingdom}`], ['Germany', `${M.GERMANY.empire}`]] },
  racial: { text: 'Racial nationalism and chauvinism: the nation as a race with enemies within; the new anti-Semitism of Stoecker and Lueger; the Dreyfus affair (1894–1906).', facts: () => [['Dreyfus convicted', `${M.NATS.dreyfus}`], ['“J’accuse…!”', `${M.NATS.zola}`]] },
  zion: { text: 'Zionism: Jewish nationalism, answering anti-Semitism. Herzl’s The Jewish State (1896); the First Zionist Congress at Basel (1897).', facts: () => [['The Jewish State', `${M.NATS.herzl}`], ['Basel', `${M.NATS.basel}`]] },
  langs: { text: 'Austria-Hungary’s languages in the census of 1910, percent of all its people. The Compromise of 1867 shared power between the German and Hungarian speakers, together under half.', facts: () => M.AH1910.langs.slice(0, 5).map(([k]) => [k, `${lang(k)}%`]) },
  tree: { text: 'Darwin’s tree: every species descends, with modification, from common ancestors; natural selection keeps the variations that suit each environment.', facts: () => [['notebook sketch', `${M.TREE.notebook}`], ['Origin', `${M.TREE.origin}`]] },
  lineage: { text: 'One line of descent, from the common ancestor to one living species. The Descent of Man (1871) put human beings in the same tree.', facts: () => [['Descent of Man', `${M.TREE.descent}`]] },
  extinct: { text: 'Lines that died out: most species that ever lived are extinct, known from fossils.', facts: () => [['evidence', 'fossils, breeding, the geography of species']] },
  origin: { text: 'On the Origin of Species (1859): natural selection, with the evidence of fossils, breeding and the Galápagos.', facts: () => [['Beagle', `${M.TREE.beagle[0]}–${M.TREE.beagle[1]}`], ['with Wallace', `${M.TREE.wallace}`]] },
  spencer: { text: 'Social Darwinism: Herbert Spencer’s “survival of the fittest,” applied to classes, nations and races; Galton’s eugenics.', facts: () => [['Spencer', `${M.TREE.spencer}`], ['eugenics', `${M.TREE.galton}`]] },
  orrery: { text: 'The clockwork universe: Newton’s laws, absolute space and time, as positivists trusted them. Quanta (1900) and relativity (1905) unsettled it.', facts: s => { const d = M.ideaNow(M.modYear(s.c)); return [['year', `${Math.floor(M.modYear(s.c))}`], ['latest', d ? `${d.who}` : '—']]; } },
  mind: { text: 'Freud’s mind, in the common picture of it: the conscious a little above the surface, the unconscious, desires and memories, mostly below.', facts: () => [['The Interpretation of Dreams', '1900 (published late 1899)']] },
  ideas: { text: 'From certainty to doubt: Comte, Darwin and Marx; then Nietzsche, Freud, Planck, Einstein, Bergson and Sorel.', facts: () => M.IDEAS.map(d => [`${Math.floor(d.y)}`, d.who]) },
  britain: { text: 'Britain’s African empire: Egypt (occupied 1882) and the Sudan, East Africa, the Cape and the Boer republics, the Rhodesias, and Nigeria, the Gold Coast, Sierra Leone and the Gambia.', facts: s => latest('br', s) },
  france: { text: 'France’s: Algeria (from 1830), Tunisia and Morocco; French West and Equatorial Africa; Madagascar.', facts: s => latest('fr', s) },
  others: { text: 'The other powers: Leopold II’s Congo Free State (Belgium’s from 1908); Germany’s Togo, Kamerun, South West and East Africa; Portugal’s Angola, Mozambique and Guinea; Italy’s Eritrea, Somaliland and Libya; Spain’s Sahara and Guinea.', facts: s => latest('ot', s) },
  independent: { text: 'Ethiopia and Liberia, the two African states still independent in 1914. Ethiopia defeated Italy at Adwa in 1896.', facts: () => [['Adwa', '1896'], ['Liberia', 'independent 1847']] },
  afrplaces: { text: 'The Suez Canal (1869); Adwa (1896); Omdurman (1898), where machine guns cut down the Mahdist army; Fashoda (1898), where Britain and France faced off.', facts: s => [['latest', ev(M.afrYear(s.c), M.AFR_EVENTS, M.afrEvent)]] },
  britemp: { text: 'The British Empire in 1914: India, the dominions (Canada, Australia, New Zealand, South Africa), and colonies across Africa and Asia.', facts: () => [['India', 'Crown rule from 1858']] },
  fremp: { text: 'The French Empire in 1914: North and West Africa, Equatorial Africa, Madagascar and Indochina, the second largest.', facts: () => [['Indochina', '1887']] },
  otemp: { text: 'The other European empires: Belgian Congo; German Africa and New Guinea; the Dutch East Indies; Portuguese Angola and Mozambique; Italian Libya, Eritrea and Somalia; Spanish Sahara.', facts: () => [['Dutch East Indies', 'the richest of them']] },
  europe14: { text: 'Europe’s imperial powers at home.', facts: () => [['share of world land', `${share(1914)}% (with the Americas)`]] },
  answers: { text: 'Answers to empire: revolt (the Sepoys, the Zulu, the Boxers), defeat of an invader (Adwa), modernization (Meiji Japan) and nationalism (the Indian National Congress).', facts: s => { const a = M.answerNow(M.empYear(s.c)); return a ? [[`${a.y}`, a.name], ['', a.text]] : [['from', `${M.EMP.from}`]]; } },
  crises7: { text: 'Crises between the powers over empire: Fashoda (1898), Tangier (1905), Agadir (1911).', facts: () => M.ANSWERS.filter(a => a.kind === 'crisis').map(a => [a.name, `${a.y}`]) },
  friedrich: { text: 'Romanticism: Friedrich’s lone wanderer above a sea of fog, nature vast and the individual small.', facts: () => [['when', M.EASELS[0].when]] },
  millet: { text: 'Realism: Millet’s Gleaners (1857), three poor women picking up what the harvest left.', facts: () => [['when', M.EASELS[1].when]] },
  monet: { text: 'Impressionism: Monet’s Impression, Sunrise (1872), the port of Le Havre in quick dabs of color; it gave the movement its name.', facts: () => [['first exhibition', `${M.ARTS.firstShow}`]] },
  picasso: { text: 'Cubism: a figure broken into facets, seen from several sides at once.', facts: () => [['Les Demoiselles d’Avignon', `${M.ARTS.demoiselles}`]] },
  line: { text: `The century on one line, ${M.CAUSE.from}–${M.CAUSE.to}.`, facts: s => [['year', `${Math.floor(M.causeYear(s.c))}`]] },
  row0: { text: 'Nations and unification: Vienna, the revolutions, the Crimean War, unification, the Balkans.', facts: () => M.EVENTS.filter(e => e.row === 0).map(e => [`${e.y}`, e.name]) },
  row1: { text: 'Alliances and empire: the blocs, the Berlin Conference, colonial crises.', facts: () => M.EVENTS.filter(e => e.row === 1).map(e => [`${e.y}`, e.name]) },
  row2: { text: 'Ideas and arts: Darwin, Spencer, the Impressionists, Freud and Planck.', facts: () => M.EVENTS.filter(e => e.row === 2).map(e => [`${e.y}`, e.name]) },
  causes: { text: 'Each arc joins a cause to its effect: Vienna to the revolutions and the Crimean War, the Crimean War to unification, Germany to the alliances and the Berlin Conference, Fashoda to the Entente, Bosnia to the Balkan Wars and Sarajevo.', facts: () => M.EVENTS.filter(e => e.cause >= 0).map(e => [M.EVENTS[e.cause].name, e.name]) },
};
