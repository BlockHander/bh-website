// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const n = x => x.toLocaleString('en-US');
const share = y => M.LANDSHARE.find(r => r[0] === y)[1];
const ev = (list, y) => list.find(e => e.y === y).text;
const R = k => M.RESIST.find(r => r.key === k);
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;

export const PAGES = [
  {
    kicker: 'Unit 6', title: 'Consequences of industrialization', sub: `c. ${M.UNIT.from}–${M.UNIT.to}`,
    body: `
      <p class="lede">Between ${M.UNIT.from} and ${M.UNIT.to} the industrial powers turned their new machines, money and confidence outward. By 1914 Europeans and their descendants held about ${share(1914)}% of the world’s land, and every part of Africa except Ethiopia and Liberia was ruled from Europe.</p>
      <p>The unit has three big ideas. First, <b>industrializing states expanded</b> the empires they had and built new ones in Africa, Asia and the Pacific, by war, by diplomacy and by economic pressure, and justified it with ideologies such as <b>Social Darwinism</b> and the <b>“civilizing mission.”</b> Second, the peoples they conquered <b>resisted</b>: in open war, by building states of their own, in religious movements, and in the first anticolonial nationalism. Third, industry <b>remade the world economy</b>: regions far from the factories became <b>export economies</b> selling one or two raw materials, the powers practiced <b>economic imperialism</b> in China and Latin America, and tens of millions of people <b>migrated</b>, some freely, many under contract or in chains.</p>
      <p>The empires were not new. Spain and Portugal had held American colonies since the 1500s, and the Dutch and British East India Companies had traded and fought in Asia since the 1600s. What changed after 1750 was the reason (factories needed raw materials and markets), the means (steamships, quinine, rapid-firing guns) and the pace. In 1870 Europeans ruled about ${M.AFR.share1870}% of Africa, mostly along the coasts; by 1914 they ruled about ${M.AFR.share1914}% of it.</p>
      <p>The figure is that scramble, tile by tile, ${M.AFR.from}–${M.AFR.to}: ${red('red')} where Britain ruled, ${blue('blue')} France, gray the other powers (King Leopold II of Belgium, Germany, Portugal, Italy and Spain). The two states still independent in 1914 stand raised in paper. Dates are approximate, by modern country: a schematic of control, not a survey.</p>
      <table class="data">
        <tr><th>topic</th><th></th></tr>
        <tr><td>6.1</td><td>Rationales for imperialism</td></tr>
        <tr><td>6.2</td><td>State expansion</td></tr>
        <tr><td>6.3</td><td>Indigenous responses to state expansion</td></tr>
        <tr><td>6.4</td><td>Global economic development</td></tr>
        <tr><td>6.5</td><td>Economic imperialism</td></tr>
        <tr><td>6.6</td><td>Causes of migration in an interconnected world</td></tr>
        <tr><td>6.7</td><td>Effects of migration</td></tr>
        <tr><td>6.8</td><td>Causation in the imperial age</td></tr>
      </table>
      <p>Unit 6 is about ${M.UNIT.share} of the AP exam.</p>`,
    cam: { target: [ST.afr, 0, 0.6], az: 0, el: 64, dist: 72 }, lit: 'britain', look: { res: 0, eff: 0 }, scene: 'afr',
    fig: 'The scramble for Africa, 1870–1914',
  },
  {
    kicker: '6.1', title: 'Rationales for imperialism from 1750 to 1900', sub: 'profit, prestige and a sense of mission',
    body: `
      <p class="lede">Industrial states built empires for material reasons, raw materials, markets and rivalry, and explained them with ideas: that some peoples were “fit” to rule others, and that ruling them was a duty.</p>
      <table class="data">
        <tr><th>motive</th><th>what it meant</th><th>for example</th></tr>
        <tr><td>economic</td><td>raw materials for factories; markets for manufactured goods; places to invest</td><td>cotton for Lancashire’s mills; palm oil for soap and machine grease; rubber for tires</td></tr>
        <tr><td>nationalism</td><td>colonies as proof of a nation’s greatness; rivalry; ports and coaling stations for steam navies</td><td>France after its defeat by Prussia (1871); Germany and Italy, newly united, wanting “a place in the sun”</td></tr>
        <tr><td>religion and “civilization”</td><td>a duty to spread Christianity, Western schooling and law</td><td>missionaries such as David Livingstone; France’s <i>mission civilisatrice</i></td></tr>
        <tr><td>racial ideas</td><td>Social Darwinism: nations and races compete, and the “fittest” should rule</td><td>Kipling’s “The White Man’s Burden” (${M.IDEAS.kipling.y})</td></tr>
      </table>
      <p><b>Social Darwinism.</b> Charles Darwin described natural selection among living things (1859). <b>Herbert Spencer</b> and others applied the idea to human societies; Spencer coined the phrase “survival of the fittest” (${M.IDEAS.spencer.y}). Social Darwinists ranked peoples and races and argued that the domination of the “weaker” by the “stronger” was natural, even progressive. Racial science claimed to measure the ranking. The ideas were used to justify conquest, and to brush aside the deaths it caused.</p>
      <p><b>The civilizing mission.</b> Many Europeans and Americans believed they had a duty to “civilize” others: to end the slave trade in Africa, to convert, to bring schools, hospitals, railways and law. Missionary societies were among the first Europeans in much of Africa and the Pacific. Rudyard Kipling’s poem, addressed to the United States as it took the Philippines, began:</p>
      <blockquote>“Take up the White Man’s burden— / Send forth the best ye breed—”<br>— Rudyard Kipling, “The White Man’s Burden,” ${M.IDEAS.kipling.y}</blockquote>
      <p>The French politician <b>${M.IDEAS.ferry.who}</b>, defending colonial policy in ${M.IDEAS.ferry.y}, joined the two motives: colonies would give French industry markets, and the “superior races” had, he said, a duty to civilize the “inferior.” Critics at the time, in Europe and in the colonies, answered that the mission was a cover for conquest and profit.</p>
      <p><b>The means.</b> Motive needed means. Steam-powered gunboats carried force up rivers; <b>quinine</b> (isolated ${M.IDEAS.quinine}) protected Europeans from malaria, so they could live in tropical Africa; breech-loading rifles and the <b>Maxim gun</b> (${M.IDEAS.maxim}), the first fully automatic machine gun, gave small forces overwhelming firepower. The telegraph and cables tied colonies to capitals. Hilaire Belloc’s verse put it bluntly: “Whatever happens, we have got / The Maxim gun, and they have not.”</p>
      <p>The figure shows the motives on four plinths, ${red('red')} economic, ${blue('blue')} ideological, gray nationalism, and the means in paper; behind them, Europe’s share of the world’s land: about ${share(1800)}% in 1800, ${share(1878)}% in 1878 and ${share(1914)}% in 1914 (D. K. Fieldhouse’s figures, quoted by Daniel Headrick; they count the Americas, settled by Europeans’ descendants).</p>`,
    cam: { target: [ST.why, 1.4, 0], az: 0, el: 20, dist: 35 }, lit: 'econ', look: {}, scene: 'why',
    fig: 'Why empire?',
  },
  {
    kicker: '6.2', title: 'State expansion from 1750 to 1900', sub: 'old colonies tightened, new empires built',
    body: `
      <p class="lede">States with colonies tightened their hold on them; new imperial powers, Germany, Italy, Belgium’s king, the United States and Japan, joined the old ones; and Africa was divided in a generation.</p>
      <p><b>Tightening control: the British in India.</b> The British East India Company, a trading company with its own army, won at <b>Plassey</b> in ${M.INDIA.plassey} and in 1765 took the right to collect Bengal’s taxes. Over the next ninety years it conquered or annexed most of the subcontinent and ruled the rest through allied princes. After the great revolt of ${M.INDIA.revolt[0]}–${M.INDIA.revolt[1]}, Parliament dissolved the Company’s rule and the Crown governed India directly from ${M.INDIA.raj} (the <b>British Raj</b>); Queen Victoria became Empress of India in ${M.INDIA.empress}.</p>
      <p><b>The Dutch in Indonesia.</b> After the Dutch East India Company collapsed (1799) the Netherlands ruled its holdings itself. It crushed Prince Diponegoro’s rising in the <b>Java War</b> (1825–1830) and imposed the <b>Cultivation System</b> (1830), which made Javanese villages grow export crops such as coffee, sugar and indigo for the government; it pushed its rule over the outer islands up to the conquest of Aceh (1904) and Bali (1908).</p>
      <p><b>New empires in Asia and the Pacific.</b> France took Cochinchina (1862) and built <b>French Indochina</b> (1887, Laos added 1893). Britain added Burma and Malaya. <b>Japan</b>, industrializing after the Meiji Restoration, took Taiwan after defeating China (1895) and annexed Korea (1910). The <b>United States</b> annexed Hawaii and took the Philippines, Guam and Puerto Rico from Spain in 1898. Meanwhile Spanish and Portuguese influence declined: most of Spanish America was independent by 1826, and Spain lost almost all its remaining colonies in 1898.</p>
      <p><b>Africa: warfare and diplomacy.</b> At the <b>Berlin Conference</b> (${M.BERLIN.from}–${M.BERLIN.to}) ${M.BERLIN.powers} states, with no African present, set rules for claiming African land: a claim had to rest on “effective occupation.” Treaties, often signed by African rulers who did not share the Europeans’ idea of what they were giving away, and wars of conquest followed. Britain moved into West Africa (Asante, Nigeria) and from Egypt south; <b>King Leopold II of Belgium</b> ruled the Congo Free State as his own, until Belgium took it over in 1908 after an international outcry over forced labor in the rubber trade.</p>
      <p><b>Settler colonies.</b> In some places Europeans came to stay and take the land: the British in southern Africa, Australia (from 1788) and New Zealand (1840), the French in Algeria (from 1830). <b>Land empires</b> grew too: Russia conquered Central Asia (Tashkent 1865, Samarkand 1868), and the United States pushed west across North America.</p>
      <p>The figure is Asia, ${M.ASIA.from}–${M.ASIA.to}: ${red('red')} British rule, ${blue('blue')} French, gray Dutch, Russian, Japanese and American; the pale tiles are the old Spanish and Portuguese colonies. China, Japan and Siam (Thailand) stayed independent, though not untouched (6.5).</p>`,
    cam: { target: [ST.asia, 0, 0.6], az: 0, el: 64, dist: 78 }, lit: 'britishasia', look: {}, scene: 'asia',
    fig: 'Empires in Asia, 1750–1914',
  },
  {
    kicker: '6.3', title: 'Indigenous responses to state expansion from 1750 to 1900', sub: 'war, new states, prophecy and nationalism',
    body: `
      <p class="lede">Conquered and threatened peoples did not simply submit. They fought, built states strong enough to bargain or win, turned to religious prophecy, and, by the end of the century, organized as nations.</p>
      <p><b>Direct resistance within empires.</b> In Peru, <b>Túpac Amaru II</b> led a great Indigenous rising against Spanish rule (1780–1781). In India in ${M.INDIA.revolt[0]} the Company’s Indian soldiers, the <b>sepoys</b>, mutinied over rifle cartridges said to be greased with cow and pig fat, an insult to Hindus and Muslims alike, and over annexations and reforms; the revolt spread across northern India before it was crushed. In West Africa <b>Samori Touré</b> fought the French for sixteen years until his capture in 1898; in 1900 the Asante queen mother <b>Yaa Asantewaa</b> led the War of the Golden Stool against the British.</p>
      <p><b>New states on the edges of empires.</b> Some peoples built states able to deal with the newcomers on their own terms. The <b>Cherokee Nation</b> adopted a written constitution (1827), a syllabary and a newspaper; the United States removed them anyway, on the Trail of Tears (1838–1839). The <b>Zulu kingdom</b>, built by Shaka in the 1810s and 1820s, destroyed a British column at Isandlwana (1879) before it was defeated. <b>Ethiopia</b>, under Menelik II, bought modern rifles and artillery and beat Italy at <b>Adwa</b> in 1896: it stayed independent.</p>
      <p><b>Religious and millenarian movements</b> promised that faith would restore the world as it had been. In 1856–1857 the young Xhosa prophet Nongqawuse said that if the people killed their cattle the dead would rise and the British be swept away; tens of thousands starved. In Sudan, <b>Muhammad Ahmad, the Mahdi</b>, built an Islamic state that drove out the Egyptians and British (Khartoum, 1885), until it fell at Omdurman (1898). On the American Plains the <b>Ghost Dance</b> (1889–1890), spread by the Paiute prophet Wovoka, promised the return of the dead and the bison; the army’s fear of it led to the massacre at Wounded Knee (December 1890).</p>
      <p><b>Anticolonial nationalism.</b> Western-educated elites began to argue in the colonizers’ own terms of liberty and nationhood: the <b>Indian National Congress</b> (founded ${M.INDIA.congress}) pressed for a greater Indian voice in government; in the Philippines José Rizal’s writings inspired a revolution against Spain (1896) and then resistance to the United States.</p>
      <table class="data">
        <tr><th>in the figure</th><th>year</th><th>form</th></tr>
        ${M.RESIST.map(r => `<tr><td>${r.name}</td><td>${r.y}${r.end ? `–${r.end}` : ''}</td><td>${r.kind}</td></tr>`).join('')}
      </table>
      <p>The figure is Africa again, ${M.AFR.resFrom}–${M.AFR.to}: ${blue('blue')} every colonized tile, whoever ruled it; ${red('red')} the resistance, and the two states that kept their independence.</p>`,
    cam: { target: [ST.afr + 0.6, 0, 0.6], az: 0, el: 62, dist: 70 }, lit: 'resistance', look: { res: 1, eff: 0 }, scene: 'res',
    fig: 'Resistance in Africa',
  },
  {
    kicker: '6.4', title: 'Global economic development from 1750 to 1900', sub: 'export economies and the industrial core',
    body: `
      <p class="lede">Factories needed raw materials and growing cities needed food. Across the world, regions became <b>export economies</b> that specialized in mass-producing one or two natural resources, and used the profits to buy finished goods from the industrial countries.</p>
      <table class="data">
        <tr><th>raw material</th><th>where</th><th>used for</th></tr>
        <tr><td>cotton</td><td>the US South, Egypt, India</td><td>textile mills in Britain and New England</td></tr>
        <tr><td>rubber</td><td>the Congo, the Amazon (later Malaya)</td><td>bicycle and car tires, hoses, insulation</td></tr>
        <tr><td>palm oil</td><td>West Africa</td><td>soap, candles, machine lubricant</td></tr>
        <tr><td>sugar</td><td>Cuba, Hawaii, Java</td><td>the cheap calories of industrial workers</td></tr>
        <tr><td>wheat and beef</td><td>Argentina, Australia (also Canada, the US)</td><td>bread and meat for European cities (refrigerated ships from the late 1870s)</td></tr>
        <tr><td>guano and nitrates</td><td>Peru, Chile</td><td>fertilizer; nitrates also for explosives</td></tr>
        <tr><td>gold, diamonds, copper</td><td>South Africa, Chile</td><td>money, jewels, electric wire</td></tr>
      </table>
      <p><b>Mines and plantations.</b> Diamonds were found at Kimberley in South Africa (${M.KIMBERLEY}) and gold on the Witwatersrand (${M.RAND}); Cecil Rhodes’s De Beers company (${M.DEBEERS}) came to control most of the world’s diamonds, and African miners worked under contracts, passes and compounds. Peru’s state lived for a generation on <b>guano</b>, seabird droppings dug on islands off its coast. In the Congo Free State, people were forced to tap wild rubber under threat of mutilation and death.</p>
      <p><b>The tools of a world market.</b> Railways reached into the interiors, steamships and the <b>Suez Canal</b> (${M.SUEZ.opened}) shortened voyages, and telegraph cables carried prices across oceans in minutes. Banks such as the Hongkong and Shanghai Banking Corporation (1865) financed trade, and investors in London, Paris and New York put money into foreign railways, mines and government bonds. <b>Transnational businesses</b> grew, such as the United Fruit Company (${M.LATAM.bananas}) in Central America.</p>
      <p><b>A great divergence.</b> Cheap machine-made cloth undersold hand spinners and weavers, and the shares of world manufacturing shifted:</p>
      <table class="data">
        <tr><th>% of world manufacturing</th>${M.MFG_YEARS.map(y => `<th>${y}</th>`).join('')}</tr>
        <tr><td>China</td>${M.MFG.china.map(v => `<td>${v}</td>`).join('')}</tr>
        <tr><td>India</td>${M.MFG.india.map(v => `<td>${v}</td>`).join('')}</tr>
        <tr><td>United Kingdom</td>${M.MFG.uk.map(v => `<td>${v}</td>`).join('')}</tr>
        <tr><td>United States</td>${M.MFG.us.map(v => `<td>${v}</td>`).join('')}</tr>
      </table>
      <p>(Paul Bairoch’s estimates, 1982. Other historians think the early Asian shares too high, but not the direction of the change.)</p>
      <p>The figure: the export economies in ${red('red')}, each lighting with its raw material as it is shipped to London; the industrial core in ${blue('blue')}; then finished goods go back the other way.</p>`,
    cam: { target: [ST.econ, 0, 0.4], az: 0, el: 76, dist: 72 }, lit: 'exports', look: {}, scene: 'econ',
    fig: 'Export economies',
  },
  {
    kicker: '6.5', title: 'Economic imperialism from 1750 to 1900', sub: 'opium, treaty ports and foreign capital',
    body: `
      <p class="lede">Industrial states and their businesses did not need to conquer a country to profit from it. In China and Latin America they used trade, loans, investment and, when it served them, gunboats: <b>economic imperialism</b>.</p>
      <p><b>Opium.</b> Britain bought Chinese tea, silk and porcelain, but China wanted little that Britain made, so silver flowed to China. The East India Company’s answer was opium, grown under its monopoly in Bengal and sold to private traders who smuggled it into China, though the Qing had banned it. Imports rose from about ${n(M.OPIUM[0][1])} chests a year in ${M.OPIUM[0][0]} to about ${n(M.OPIUM[2][1])} by ${M.OPIUM[2][0]} (estimates vary), addiction spread, and silver began to flow out of China instead.</p>
      <p><b>The Opium Wars.</b> In ${M.LIN.y} the emperor’s commissioner <b>Lin Zexu</b> seized and destroyed ${n(M.LIN.chests)} chests at ${M.LIN.place}, and wrote to Queen Victoria asking how Britain could sell abroad a drug it forbade at home. Britain went to war (${M.OPIUM_WARS[0].from}–${M.OPIUM_WARS[0].to}); its steam gunboats were unanswerable. The <b>Treaty of Nanjing</b> (${M.NANJING.y}) ceded ${M.NANJING.cede}, opened ${M.NANJING.ports} <b>treaty ports</b> to British trade, fixed low tariffs and charged China an indemnity of ${M.NANJING.indemnity} million silver dollars; a supplementary treaty gave British subjects <b>extraterritoriality</b>, trial by their own consuls. In the <b>Second Opium War</b> (${M.OPIUM_WARS[1].from}–${M.OPIUM_WARS[1].to}) Britain and France forced open more ports and the interior, legalized the opium trade and burned the emperor’s Summer Palace. Chinese called them the <b>unequal treaties</b>.</p>
      <p>Weakened by the wars and by the Taiping Rebellion (1850–1864), China lost Taiwan to Japan (1895); in 1898 the powers carved out <b>spheres of influence</b>, regions where each claimed special rights to railways, mines and trade. The United States, which had no sphere, asked for an “Open Door” to all (1899).</p>
      <p><b>Latin America.</b> Independent Latin American states welcomed foreign capital. British investors built and owned much of Argentina’s railways, ports and utilities, and lent to its governments; beef, wheat and nitrates went out, manufactures and coal came in. Britain had no colony there, but its banks and merchants had great influence, an “informal empire.” By 1900 US companies, such as United Fruit, were taking the lead in Central America and the Caribbean.</p>
      <p><b>Debt as a lever.</b> Egypt borrowed heavily to modernize and to build the Suez Canal; in ${M.SUEZ.shares} its ruler sold his canal shares to Britain, and from ${M.SUEZ.egyptDebt} British and French officials managed its finances. A nationalist revolt brought British occupation in 1882.</p>
      <p>The figure is China, ${M.CHINA.from}–${M.CHINA.to}: the opium route from Calcutta and its chests (${red('red')}, one per thousand) piling up at Canton until ${M.LIN.y}, silver going back, the treaty ports rising, and the spheres of about 1898 (${red('red')} Britain, ${blue('blue')} France, gray Germany, Russia and Japan).</p>`,
    cam: { target: [ST.china - 0.6, 0, -0.6], az: 0, el: 64, dist: 68 }, lit: 'opium', look: {}, scene: 'china',
    fig: 'China and the powers, 1800–1900',
  },
  {
    kicker: '6.6', title: 'Causes of migration in an interconnected world', sub: 'work, land, famine and contracts',
    body: `
      <p class="lede">More people moved farther between 1846 and 1940 than ever before. Most went in search of work or land; many were pushed by famine, poverty or persecution; and many went under contracts that bound them for years.</p>
      <p><b>More people.</b> The world’s population grew from about ${M.WORLDPOP[0][1]} billion in ${M.WORLDPOP[0][0]} to about ${M.WORLDPOP[1][1]} billion in ${M.WORLDPOP[1][0]}, as farming improved, new crops spread and, later, medicine and sanitation cut death rates. Industrializing cities drew people from the countryside, and countries with more people than land sent them abroad.</p>
      <p><b>Free migration.</b> Steamships and railways made the journey cheaper, faster and safer. Europeans, from Ireland, Germany, Italy, Scandinavia, Poland and the Russian Empire, crossed to the United States, Canada, Argentina and Brazil; Chinese went to Southeast Asia, and to California after the gold rush of 1849; Japanese to Hawaii and the Americas. Ireland’s potato famine (1845–1852) killed about ${M.IRELAND.died} million people and drove about ${M.IRELAND.left} million or more abroad: the census counted ${n(M.IRELAND.c1841)} people in 1841 and ${n(M.IRELAND.c1851)} in 1851.</p>
      <p><b>Coerced and semi-coerced labor.</b> The new global economy still relied on unfree labor. Britain abolished slavery in its empire in 1833, but slavery lasted in Cuba until 1886 and Brazil until 1888. Plantations replaced the enslaved with <b>indentured servants</b>, bound by contract to work for years, often five, for passage and a wage: about ${M.INDIAN_INDENTURED} million Indians went to Mauritius, the Caribbean, Natal and Fiji (${M.BOUND[0].y0}–${M.BOUND[0].y1}); some ${n(M.CUBA_CHINESE)} Chinese contract laborers went to Cuba and about ${n(M.PERU_CHINESE)} to Peru, where many dug guano. Britain transported about ${n(M.CONVICTS)} convicts to Australia (${M.BOUND[2].y0}–${M.BOUND[2].y1}).</p>
      <table class="data">
        <tr><th>McKeown’s circuits, ${M.MCKEOWN.from}–${M.MCKEOWN.to}</th><th>millions</th></tr>
        ${M.CIRCUITS.map(c => `<tr><td>${c.name}</td><td>${c.lo}–${c.hi}</td></tr>`).join('')}
      </table>
      <p>(Adam McKeown’s estimates, 2004. The Atlantic flow is the famous one, but the two Asian flows were nearly as large.)</p>
      <p>The figure draws the circuits one after another, ${red('red')} Europeans to the Americas, ${blue('blue')} Indians and southern Chinese to Southeast Asia and the Indian Ocean, gray northeast Asians and Russians to Manchuria, Siberia and Central Asia, then the bound routes in black.</p>`,
    cam: { target: [ST.mig, 0, 0.4], az: 0, el: 76, dist: 72 }, lit: 'atl', look: { res: 0, eff: 0 }, scene: 'mig',
    fig: 'The great migrations',
  },
  {
    kicker: '6.7', title: 'Effects of migration', sub: 'enclaves, new roles and nativism',
    body: `
      <p class="lede">Migration changed the places people left, the places they went, and the migrants themselves.</p>
      <p><b>Who went, who stayed.</b> Most long-distance migrants were young men. Where they left in large numbers, women at home took on new roles, running farms and households, and families came to depend on <b>remittances</b>, money sent home. Many migrants meant to return, and many did; Chinese and Italians especially went back and forth.</p>
      <p><b>Ethnic enclaves.</b> Migrants often settled together, keeping their languages, food, religion and associations, and helping new arrivals find work: Chinese communities in Southeast Asia, the Caribbean, South America and North America (San Francisco’s Chinatown); Indians in East and southern Africa, the Caribbean and Southeast Asia; Irish in Boston and New York; Italians in Buenos Aires. Enclaves carried culture: Hindu temples in Trinidad, Chinese associations in Singapore, Italian words in the Spanish of Buenos Aires.</p>
      <p><b>Receiving societies did not always welcome them.</b> Migrants were blamed for low wages and disease, and racial ideas hardened the hostility. The United States passed the <b>Chinese Exclusion Act</b> (${M.LIMITS[0].y}), the first US law to bar immigrants by nationality; Canada charged Chinese immigrants a head tax (1885); Australia’s new federal government passed the Immigration Restriction Act (${M.LIMITS[1].y}), the start of the <b>White Australia</b> policy. Japan and the United States limited Japanese migration by the “Gentlemen’s Agreement” (1907).</p>
      <table class="data">
        <tr><th>enclave</th><th>from about</th></tr>
        ${M.ENCLAVES.map(p => `<tr><td>${p.name}</td><td>${p.y}</td></tr>`).join('')}
      </table>
      <p>The figure: the routes fade back; ${red('red')} pins rise at enclaves as they grew, ${blue('blue')} ones where receiving societies shut migrants out, ${M.EFF.from}–${M.EFF.to}.</p>`,
    cam: { target: [ST.mig, 0, 0.4], az: 0, el: 74, dist: 70 }, lit: 'enclaves', look: { res: 0, eff: 1 }, scene: 'eff',
    fig: 'Enclaves and restrictions',
  },
  {
    kicker: '6.8', title: 'Causation in the imperial age', sub: 'industry, empire and migration',
    body: `
      <p class="lede">Causation means explaining why something happened, telling the main cause from the secondary ones, and following an effect to its own effects. Unit 6 is one long chain, with branches.</p>
      <table class="data">
        <tr><th>cause</th><th>effect</th></tr>
        <tr><td>industrialization: factories, steam, new demand</td><td>a search for raw materials, markets and investments abroad</td></tr>
        <tr><td>that search, nationalism and rivalry, justified by Social Darwinism and the civilizing mission</td><td>new empires in Africa, Asia and the Pacific; tighter rule over old colonies</td></tr>
        <tr><td>steamships, quinine, the Maxim gun, the telegraph</td><td>conquest that was quick and cheap for the conquerors</td></tr>
        <tr><td>conquest, annexation, new taxes and labor demands</td><td>resistance: revolts, new states, millenarian movements, nationalism</td></tr>
        <tr><td>industrial demand and foreign capital</td><td>export economies; economic imperialism in China and Latin America</td></tr>
        <tr><td>population growth, famine, the end of slavery, plantations’ need for labor</td><td>mass migration, free and indentured</td></tr>
        <tr><td>mass migration</td><td>ethnic enclaves, remittances, and exclusion laws</td></tr>
      </table>
      <p><b>Continuity and change.</b> Empire, forced labor and long-distance trade were not new (Units 4 and 5). What was new was their scale and drivers: industrial demand, industrial weapons, and ideas of race. Some of the effects lasted long after the empires: borders drawn in Berlin, economies built round one export, and diasporas from Trinidad to Singapore.</p>
      <p><b>Comparing.</b> Most of Africa was conquered outright in thirty years; China kept its government but lost control of its trade, tariffs and ports; Japan avoided both fates by industrializing and became an empire itself. The difference lay partly in timing and partly in each state’s strength when the industrial powers arrived.</p>
      <p>The figure is the age on one line: each event rises in its year in its row, ${red('red')} industry and trade, ${blue('blue')} empire and resistance, gray people on the move, and arcs join causes to their effects.</p>`,
    cam: { target: [ST.cause - 1.2, 0.6, -3.4], az: 0, el: 58, dist: 92 }, lit: 'causes', look: {}, scene: 'cause',
    fig: 'The imperial age on one line',
  },
];

const latest = (pow, s, res = 0) => { const y = M.afrYear(s.c, res), r = M.afrLatest(pow, y); return [['year', `${Math.round(y)}`], ['latest', r ? `${r.name} (${r.d0})` : '—']]; };
const exp = k => M.EXPORTS.find(e => e.key === k);

export const PLATES = {
  britain: { text: 'Britain’s African empire: Egypt (occupied 1882) and the Sudan, East Africa, the Cape and the Boer republics (taken in the war of 1899–1902), the Rhodesias, and Nigeria, the Gold Coast, Sierra Leone and the Gambia in the west.', facts: s => latest('br', s) },
  france: { text: 'France’s: Algeria (from 1830), Tunisia and Morocco; French West Africa and Equatorial Africa, run from Dakar and Brazzaville; Madagascar (1896).', facts: s => latest('fr', s) },
  others: { text: 'The other powers: Leopold II’s Congo Free State (Belgium’s from 1908); Germany’s Togo, Kamerun, South West Africa and East Africa; Portugal’s Angola, Mozambique and Guinea; Italy’s Eritrea, Somaliland and Libya; Spain’s Sahara and Guinea.', facts: s => latest('ot', s) },
  independent: { text: 'Ethiopia and Liberia, the two African states still independent in 1914. Liberia was founded by freed African Americans (independent 1847); Ethiopia defeated Italy at Adwa in 1896.', facts: () => [['Adwa', '1 March 1896'], ['Liberia', 'independent 1847']] },
  colonized: { text: 'Every tile under European rule, whichever power held it.', facts: s => [['year', `${Math.round(M.afrYear(s.c, 1))}`]] },
  kept: { text: 'The states that kept their independence. Ethiopia won it in battle; Liberia kept it, though it lost border lands to Britain and France.', facts: () => [['Ethiopia', 'Menelik II'], ['Liberia', 'Monrovia']] },
  afrplaces: { text: 'The Suez Canal (1869), which made Egypt vital to Britain; Kimberley’s diamonds (1871); Adwa (1896); Fashoda (1898), where British and French expeditions met on the Nile and France backed down.', facts: s => { const e = M.afrEvent(M.afrYear(s.c)); return [['latest', e ? `${e.y}: ${e.text}` : '—']]; } },
  resistance: { text: 'Resistance in Africa: direct war, states strong enough to win, and movements of religious prophecy.', facts: s => { const r = M.resistNow(M.afrYear(s.c, 1)); return r ? [[`${r.y}`, r.name], ['', r.text]] : [['from', `${M.AFR.resFrom}`]]; } },
  econ: { text: 'The economic motive: industry needed raw materials (cotton, rubber, palm oil, minerals), markets for its goods, and places to invest.', facts: () => [['in', 'cotton, rubber, palm oil, ores'], ['out', 'cloth, rails, machines']] },
  ideas: { text: 'The ideological motive: missions and schools, the “civilizing mission,” and Social Darwinism’s claim that the strong should rule the weak.', facts: () => [['Spencer', `“survival of the fittest,” ${M.IDEAS.spencer.y}`], ['Kipling', `${M.IDEAS.kipling.what}, ${M.IDEAS.kipling.y}`]] },
  nation: { text: 'Nationalism and rivalry: colonies as prestige, and coaling stations and naval bases for steam navies.', facts: () => [['rivals', 'Britain, France, Germany, Italy, Russia, the US, Japan']] },
  tools: { text: 'The means, not a motive: steamships, quinine against malaria, breech-loading rifles and the Maxim gun made conquest quick and cheap for the conquerors.', facts: () => [['quinine isolated', `${M.IDEAS.quinine}`], ['Maxim gun', `${M.IDEAS.maxim}`]] },
  share: { text: 'Land occupied or controlled by Europeans and their descendants, percent of the world’s land surface (Fieldhouse’s figures, quoted by Headrick). The Americas count, as lands settled by Europeans.', facts: () => M.LANDSHARE.map(([y, p]) => [`${y}`, `${p}%`]) },
  britishasia: { text: 'British India, annexed piece by piece by the East India Company from 1757 and ruled by the Crown from 1858; Ceylon, Burma, Malaya, Singapore, and northern Borneo.', facts: s => { const e = M.asiaEvent(M.asiaYear(s.c)); return [['year', `${Math.round(M.asiaYear(s.c))}`], ['latest', e ? `${e.y}: ${e.text}` : '—']]; } },
  indochina: { text: 'French Indochina: Cochinchina (1862), Cambodia (1863), Annam and Tonkin (1883–1885), joined as a union in 1887; Laos added in 1893.', facts: () => [['Saigon', '1859'], ['union', '1887'], ['Laos', '1893']] },
  otherasia: { text: 'The Dutch East Indies (Java from 1830, the outer islands to 1908); Russian Central Asia (1850s–1880s) and the Amur (1858–1860); Japan’s Taiwan (1895) and Korea (1910); the American Philippines (1898).', facts: () => [['Java War', '1825–1830'], ['Tashkent', '1865'], ['Taiwan', '1895'], ['Korea', '1910']] },
  iberian: { text: 'The old empires: Spain’s Philippines (from 1571), lost to the United States in 1898, and Portugal’s Timor.', facts: () => [['Manila', '1571–1898']] },
  asiaplaces: { text: 'Plassey (1757), Singapore (1819), Hong Kong (1842), Meerut, where the 1857 revolt began, Saigon (1859), Tashkent (1865), Seoul (1910).', facts: s => [['year', `${Math.round(M.asiaYear(s.c))}`]] },
  exports: { text: 'Export economies: regions that specialized in mass-producing one or two raw materials for the industrial countries, and bought finished goods with the profits.', facts: s => { const e = M.exportNow(s.c); return e ? [[e.name, e.where]] : [['now', 'finished goods going back']]; } },
  core: { text: 'The industrial core: Britain, western Europe and the northern United States, where the factories were.', facts: () => [['UK, 1880', `${M.mfgAt('uk', 1880)}% of world manufacturing`], ['US, 1900', `${M.mfgAt('us', 1900)}%`]] },
  goods: { text: 'Finished goods going back: machine-made cloth, rails and locomotives, machines and guns.', facts: () => [['India, 1750', `${M.mfgAt('india', 1750)}% of world manufacturing`], ['India, 1900', `${M.mfgAt('india', 1900)}%`]] },
  ...Object.fromEntries(['cotton', 'rubber', 'palm', 'sugar', 'wheat', 'guano', 'minerals'].map(k => [k, { text: `${exp(k).name[0].toUpperCase() + exp(k).name.slice(1)}: from ${exp(k).where}.`, facts: () => [['from', exp(k).where]] }])),
  yangtze: { text: 'Britain’s sphere of influence, about 1898: the Yangtze valley, China’s richest region, with Hong Kong and its New Territories and Weihaiwei.', facts: () => [['from', '1898']] },
  frsphere: { text: 'France’s sphere: the southern provinces next to Indochina, and the leased port of Guangzhouwan.', facts: () => [['from', '1897–1898']] },
  otsphere: { text: 'Germany’s Shandong (Qingdao leased 1898), Russia’s Manchuria (Port Arthur leased 1898), Japan’s Fujian; and Taiwan, a Japanese colony from 1895.', facts: () => [['Taiwan', '1895'], ['spheres', '1898']] },
  opium: { text: 'The opium route: grown under the East India Company’s monopoly in Bengal, auctioned at Calcutta, smuggled into China by private traders.', facts: s => { const y = M.chinaYear(s.c), o = M.opiumAt(y); return [['year', `${Math.round(y)}`], ['chests a year', o ? `about ${n(Math.round(o / 500) * 500)}` : 'trade legal from 1858–1860']]; } },
  silver: { text: 'Silver: once it flowed into China to pay for tea; by the 1830s opium sent it flowing out, and its price in copper coin rose, hurting peasants who paid taxes in silver.', facts: () => [['1830s', 'silver leaving China']] },
  chests: { text: `Chests of opium imported a year, one chest drawn for every thousand: about ${n(M.OPIUM[0][1])} in ${M.OPIUM[0][0]}, ${n(M.OPIUM[1][1])} in the 1820s, ${n(M.OPIUM[2][1])} by ${M.OPIUM[2][0]}. In ${M.LIN.y} Lin Zexu destroyed ${n(M.LIN.chests)}.`, facts: s => { const o = M.opiumAt(M.chinaYear(s.c)); return [['now', o ? `about ${n(Math.round(o / 500) * 500)} a year` : 'destroyed and war, 1839–1842']]; } },
  ports: { text: 'Treaty ports: Guangzhou, Xiamen, Fuzhou, Ningbo and Shanghai (1842); Tianjin, Hankou and others under the treaties of 1858–1860. Foreigners lived there under their own law.', facts: s => [['open', `${M.PORTS.filter(p => p.y <= M.chinaYear(s.c)).length} of ${M.PORTS.length} shown`]] },
  taiping: { text: 'The Taiping Rebellion (1850–1864), led by Hong Xiuquan, who believed himself Jesus’s younger brother: perhaps 20 million or more died. It held Nanjing from 1853.', facts: () => [['years', '1850–1864'], ['capital', 'Nanjing']] },
  atl: { text: 'Europeans to the Americas: to the United States above all, and to Canada, Argentina and Brazil.', facts: () => [['millions', `${M.CIRCUITS[0].lo}–${M.CIRCUITS[0].hi}`]] },
  south: { text: 'Indians and southern Chinese to Southeast Asia, the Indian Ocean rim and the South Pacific: to mines, plantations and ports.', facts: () => [['millions', `${M.CIRCUITS[1].lo}–${M.CIRCUITS[1].hi}`]] },
  north: { text: 'Northeast Asians and Russians to Manchuria, Siberia and Central Asia, often by the new railways.', facts: () => [['millions', `${M.CIRCUITS[2].lo}–${M.CIRCUITS[2].hi}`]] },
  bound: { text: 'Bound labor: indentured Indians, Chinese contract laborers, British convicts.', facts: () => M.BOUND.map(b => [b.name, `to ${b.to}, ${b.y0}–${b.y1}`]) },
  enclaves: { text: 'Ethnic enclaves: neighborhoods and communities where migrants kept their language, food, faith and associations.', facts: () => M.ENCLAVES.map(p => [p.name, `from about ${p.y}`]) },
  limits: { text: 'Restrictions by receiving societies: the US Chinese Exclusion Act (1882) and the White Australia policy (1901).', facts: () => M.LIMITS.map(p => [p.name, `${p.y}`]) },
  line: { text: `The imperial age on one line, ${M.CAUSE.from}–${M.CAUSE.to}.`, facts: s => [['year', `${Math.floor(M.causeYear(s.c))}`]] },
  row0: { text: 'Industry and trade: the steam engine, canals, refrigerated ships, treaty ports.', facts: () => M.EVENTS.filter(e => e.row === 0).map(e => [`${e.y}`, e.name]) },
  row1: { text: 'Empire and resistance: conquests, conferences and the answers to them.', facts: () => M.EVENTS.filter(e => e.row === 1).map(e => [`${e.y}`, e.name]) },
  row2: { text: 'People on the move: convicts, indentured laborers, famine emigrants, and the laws that shut them out.', facts: () => M.EVENTS.filter(e => e.row === 2).map(e => [`${e.y}`, e.name]) },
  causes: { text: 'Each arc joins a cause to its effect: Plassey to the Opium War and the revolt of 1857, the revolt to the Raj, the Opium War to the treaty ports and the spheres, the steam engine to Suez and refrigerated ships, Suez to the Berlin Conference and Adwa.', facts: () => M.EVENTS.filter(e => e.cause >= 0).map(e => [M.EVENTS[e.cause].name, e.name]) },
};
