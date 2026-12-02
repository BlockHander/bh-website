// The chapter, page by page: text on the left; for the figure, the camera, the one lit thing and what is shown.
// Every date and number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST, geoAt } from './world.js';

const n = x => Math.round(x).toLocaleString('en-US');
const pct = x => `${Math.round(x * 100)}%`;
const R = Object.fromEntries(M.REGIMES.map(r => [r.key, r]));
const day = t => M.dayText(t), yr = t => Math.floor(t);
const rng = ([a, b], u = 'million') => `${a}–${b} ${u}`;
const A = Object.fromEntries(M.ATROCITIES.map(a => [a.key, a]));
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const V = M.VERSAILLES;

export const PAGES = [
  {
    kicker: 'Unit 7', title: 'Global conflict', sub: 'c. 1900–present',
    body: `
      <p class="lede">In 1900 a handful of empires ruled most of the world. Within fifty years two world wars had killed tens of millions, the old land empires of the Qing, the Romanovs, the Habsburgs and the Ottomans had fallen, a depression had shut down world trade, and governments had murdered whole peoples. Unit 7 is the story of that violence: its causes, how it was fought, and what it left behind.</p>
      <p>The unit has four big ideas. <b>Governance</b>: old states collapsed from within and without, and new ideologies (communism, fascism, nationalism) built new states in their place. <b>Economics</b>: after World War I and the Great Depression, governments took a far larger role in economic life. <b>Technology</b>: machine guns, gas, tanks, aircraft and finally the atomic bomb made war more lethal, for soldiers and civilians alike. <b>Society</b>: total war mobilized whole populations, colonies included, and the century saw genocides and mass atrocities on a scale never seen before.</p>
      <p>The causes interlock. World War I grew out of imperial rivalry, alliances, militarism and nationalism. It destroyed four empires and left a peace settlement that satisfied almost no one. The Great Depression then broke the world economy and helped fascists and militarists to power in Germany, Italy and Japan, whose aggression began World War II. That war, in turn, set the stage for the Cold War and for the end of the European empires (Units 8 and 9).</p>
      <p>The figure is the Axis rise and fall, ${yr(M.AXIS.a0)}–${yr(M.AXIS.b1)}, month by month: ${red('red')} where Germany, Italy, Japan and their allies ruled, ${blue('blue')} the Allies, gray the Soviet Union while it was Germany’s partner (1939–1941) and Vichy France. Pins rise at the turning points.</p>
      <table class="data">
        <tr><th>topic</th><th></th></tr>
        <tr><td>7.1</td><td>Shifting power after 1900</td></tr>
        <tr><td>7.2</td><td>Causes of World War I</td></tr>
        <tr><td>7.3</td><td>Conducting World War I</td></tr>
        <tr><td>7.4</td><td>Economy in the interwar period</td></tr>
        <tr><td>7.5</td><td>Unresolved tensions after World War I</td></tr>
        <tr><td>7.6</td><td>Causes of World War II</td></tr>
        <tr><td>7.7</td><td>Conducting World War II</td></tr>
        <tr><td>7.8</td><td>Mass atrocities after 1900</td></tr>
        <tr><td>7.9</td><td>Causation in global conflict</td></tr>
      </table>
      <p>Unit 7 is about ${M.UNIT.share} of the AP exam.</p>`,
    cam: { target: geoAt('axis', 64, 27), az: 0, el: 62, dist: 88 }, lit: 'axis', look: {}, scene: 'axis',
    fig: 'The Axis rise and fall, 1931–1945',
  },
  {
    kicker: '7.1', title: 'Shifting power after 1900', sub: 'old empires fall, new powers rise',
    body: `
      <p class="lede">Between 1910 and 1923 the great land empires of the Qing, the Romanovs and the Ottomans collapsed, and a revolution overthrew Mexico’s long dictatorship. Each fell to a combination of <b>internal</b> causes (economic hardship, political and social discontent, technological stagnation) and <b>external</b> ones, above all military defeat.</p>
      <p><b>Qing China.</b> Defeats by Britain, France and Japan, the Taiping Rebellion and foreign spheres of influence had already weakened the dynasty. In ${yr(M.FALL_PINS[0].y)} the anti-foreign <b>Boxers</b> besieged Beijing’s foreign legations; eight foreign powers marched in, and the Boxer Protocol (1901) loaded China with a huge indemnity. Late reforms came too slowly. An army uprising at <b>Wuchang</b> on ${day(R.qing.fell[0])} spread province by province; Sun Yat-sen was proclaimed provisional president, and the boy emperor Puyi abdicated on ${day(R.qing.fell[1])}, ending more than two thousand years of imperial rule. The republic soon fell apart among warlords. The Nationalist party (Guomindang) and the Chinese Communist Party (founded 1921) fought to reunify it, first together, then against each other.</p>
      <p><b>Russia.</b> Defeat by Japan in 1904–1905 set off the <b>Revolution of 1905</b>: troops fired on marchers in St. Petersburg on Bloody Sunday, strikes spread, and Nicholas II conceded an elected Duma, which he then curbed. World War I brought defeat, hunger and millions of casualties. In March 1917 (February in Russia’s old calendar) bread riots and a mutiny in Petrograd forced the tsar to abdicate. The Provisional Government kept fighting the war; on ${day(R.russia.fell[1])} Lenin’s <b>Bolsheviks</b> seized power promising “peace, land and bread,” won a civil war (1918–1921), and founded the <b>Soviet Union</b> in 1922.</p>
      <p><b>The Ottoman Empire.</b> The “sick man of Europe” lost Libya to Italy (1911–1912) and nearly all its Balkan lands (1912–1913). The <b>Young Turks</b>, nationalist officers, had restored the constitution in 1908 and then ruled more and more as a Turkish nationalist dictatorship. They took the empire into World War I on Germany’s side; defeat brought occupation and partition. <b>Mustafa Kemal</b> (Atatürk) led a war of independence, the sultanate was abolished on ${day(R.turkey.fell[0])}, and the <b>Republic of Turkey</b> was proclaimed on ${day(R.turkey.fell[1])}: secular, Western-facing and nationalist.</p>
      <p><b>Mexico.</b> Porfirio Díaz had ruled for over thirty years, welcoming foreign investment in railways, mines and oil while land was concentrated in a few hands and most rural families had none. Francisco Madero called for revolt on ${day(R.mexico.fell[0])}; Díaz resigned in May 1911. A decade of civil war followed, in which <b>Emiliano Zapata</b> in the south (“land and liberty”) and <b>Pancho Villa</b> in the north led peasant armies. Hundreds of thousands died. The <b>Constitution of 1917</b> promised land reform, labor rights, limits on the Church and national ownership of the subsoil, and so of oil.</p>
      <table class="data">
        <tr><th>state</th><th>internal pressures</th><th>external blows</th><th>result</th></tr>
        <tr><td>Qing China</td><td>rebellions, slow reform, a weak treasury</td><td>defeats; foreign spheres; the Boxer Protocol</td><td>republic, ${yr(R.qing.fell[1])}; then warlords</td></tr>
        <tr><td>Russian Empire</td><td>peasant poverty, strikes, autocracy</td><td>defeat by Japan; World War I</td><td>Soviet state, ${yr(R.russia.fell[1])}</td></tr>
        <tr><td>Ottoman Empire</td><td>nationalism of its peoples; debt</td><td>lost wars, ${yr(R.libya.fell[0])}–1913; World War I</td><td>Republic of Turkey, ${yr(R.turkey.fell[1])}</td></tr>
        <tr><td>Mexico</td><td>landlessness, dictatorship</td><td>foreign ownership of land and oil</td><td>revolution, ${yr(R.mexico.fell[0])}–1920</td></tr>
      </table>
      <p><b>Who rose.</b> Western European empires still held, and after 1918 even grew. <b>Japan</b>, industrialized since the Meiji Restoration, took Taiwan from China (1895), destroyed Russia’s fleet at Tsushima (${yr(M.JAPAN.tsushima)}), the first defeat of a European great power by an Asian one in modern war, and annexed Korea (${yr(M.JAPAN.korea[1])}).</p>
      <p>The figure runs from ${M.FALL.y0} to ${M.FALL.y1}: the old regimes stand raised in paper, and ${red('red')} spreads across each from where its revolution or defeat began. ${blue('Blue')} is Japan’s empire; gray the Western European empires that held on.</p>`,
    cam: { target: geoAt('fall', 12, 30), az: 0, el: 62, dist: 70 }, lit: 'revolution', look: {}, scene: 'fall',
    fig: 'The old regimes fall, 1900–1924',
  },
  {
    kicker: '7.2', title: 'Causes of World War I', sub: 'from Sarajevo to a world war in five weeks',
    body: `
      <p class="lede">World War I grew from <b>imperialist expansion and competition for resources</b>, <b>territorial and regional conflicts</b>, a <b>flawed alliance system</b> and intense <b>nationalism</b>. An assassination in the Balkans set them off.</p>
      <p><b>Imperial rivalry.</b> The great powers competed for colonies, markets and raw materials. Germany, unified only in 1871, wanted its “place in the sun” and clashed with France over Morocco in 1905 and 1911. Its naval building challenged Britain, which answered with the all-big-gun <i>Dreadnought</i> (1906) and an arms race. <b>Militarism</b> ran through it all: huge conscript armies and railway timetables for mobilizing them, like Germany’s <b>Schlieffen Plan</b> to defeat France quickly through Belgium before turning on Russia.</p>
      <p><b>Territorial and regional conflicts.</b> France had lost Alsace-Lorraine to Germany in 1871. In the Balkans, where Ottoman power was retreating, Austria-Hungary annexed Bosnia (1908), angering Serbia and its patron Russia, and two Balkan Wars (1912–1913) left Serbia larger and bolder.</p>
      <p><b>Alliances.</b> Two blocs had formed: the <b>Triple Alliance</b> of Germany, Austria-Hungary and Italy (1882), and the <b>Triple Entente</b> of France, Russia and Britain (the Franco-Russian alliance of 1894 and Britain’s agreements with France, 1904, and Russia, 1907). Alliances meant to deter turned a local quarrel into a general war.</p>
      <p><b>Nationalism.</b> Pan-Slavism tied Russia to Serbia; Serbian nationalists wanted the South Slavs of Austria-Hungary; the multinational Habsburg and Ottoman empires feared their own peoples’ nationalism. On ${day(M.SARAJEVO.t)} <b>Gavrilo Princip</b>, a Bosnian Serb nationalist armed through the Serbian secret society the Black Hand, shot <b>Archduke Franz Ferdinand</b>, heir to Austria-Hungary’s throne, in Sarajevo.</p>
      <table class="data">
        <tr><th>date</th><th>the July crisis</th></tr>
        ${M.JULY_EVENTS.slice(0, 8).map(e => `<tr><td>${day(e.t).replace(' 1914', '')}</td><td>${e.text}</td></tr>`).join('')}
      </table>
      <p>Germany invaded Belgium because the Schlieffen Plan required it; Britain, a guarantor of Belgian neutrality since 1839, declared war. Italy refused to join its allies, and in May 1915 joined the other side. The Ottoman Empire (October 1914) and Bulgaria (October 1915) joined the <b>Central Powers</b>; Japan (August 1914), Romania (1916), the United States and Greece (1917) the <b>Allies</b>.</p>
      <p>The figure is Europe from Sarajevo to July 1917, day by day through the crisis: ${red('red')} the Central Powers’ bloc, ${blue('blue')} the Entente’s, low while they are only allied, raised once at war. The red arrow is Germany’s sweep through Belgium; the black line the Western Front as it set in late 1914.</p>`,
    cam: { target: geoAt('july', 17, 48.5), az: 0, el: 60, dist: 58 }, lit: 'central', look: {}, scene: 'july',
    fig: 'Europe goes to war, 1914–1917',
  },
  {
    kicker: '7.3', title: 'Conducting World War I', sub: 'total war, at home and in the colonies',
    body: `
      <p class="lede">World War I was the first <b>total war</b>: governments mobilized whole societies, colonies included, and new technology killed on an industrial scale. About ${M.WW1_DEAD.military} million soldiers died.</p>
      <p><b>Mobilizing the home front.</b> Governments conscripted millions, took control of industry, rationed food and fuel, censored the press and used <b>propaganda</b> (posters, newspapers, film) to portray the enemy as monstrous and the cause as sacred. Women took factory, farm and office jobs on a scale never seen before; in Britain nearly a million worked in munitions. Intensified nationalism held populations to the effort through enormous losses.</p>
      <p><b>Mobilizing the empires.</b> Britain and France drew on their colonies for soldiers and workers, promising, or letting colonial leaders hope for, more self-rule in return.</p>
      <table class="data">
        <tr><th>from</th><th>who</th><th>how many</th></tr>
        ${M.ROUTES.map(r => `<tr><td>${r.name}</td><td>${r.who}</td><td>${r.n}</td></tr>`).join('')}
      </table>
      <p>(Rounded; estimates vary.) In Africa the war was fought between colonies: Allied forces took Germany’s colonies one by one, though in German East Africa Paul von Lettow-Vorbeck’s force fought on until after the armistice. Hundreds of thousands of African porters carried the armies’ supplies; many tens of thousands of them died, perhaps more than 100,000 (estimates vary). In the Middle East Britain backed the <b>Arab Revolt</b> (1916) against the Ottomans with promises of independence, while secretly agreeing with France to divide the Arab lands (the Sykes–Picot Agreement, 1916) and promising a Jewish “national home” in Palestine (the Balfour Declaration, 1917).</p>
      <p><b>New technology.</b> Machine guns, quick-firing artillery and barbed wire gave defenders the advantage, so the Western Front became a line of <b>trenches</b> from the Channel to Switzerland. Generals tried to break it with <b>poison gas</b> (first used on a large scale at Ypres, April 1915), <b>tanks</b> (the Somme, 1916) and aircraft, and with massed attacks: on the first day of the Somme alone the British suffered about 57,000 casualties. At sea, German <b>submarines</b> sank merchant ships, including the <i>Lusitania</i> (1915); their unrestricted campaign of 1917 helped bring the United States in.</p>
      <p><b>The end.</b> Revolution took Russia out of the war (Treaty of Brest-Litovsk, March 1918). American troops and supplies arrived as Germany’s last offensives failed and its allies collapsed; the armistice came on ${day(M.WW1.t1)}. In 1918–1919 an <b>influenza pandemic</b>, spread by troop movements, killed tens of millions more worldwide (estimates vary widely).</p>
      <p>The figure runs from July 1914 to the armistice: ${red('red')} the Central Powers (and Germany’s colonies until each was taken), ${blue('blue')} the Allies and their empires, joining one by one. Troopships sail the routes that brought soldiers and workers from India, Africa, Australia and New Zealand, Canada, China and the United States.</p>`,
    cam: { target: geoAt('ww1', 32, 14), az: 0, el: 62, dist: 70 }, lit: 'india', look: {}, scene: 'ww1',
    fig: 'The world at war, 1914–1918',
  },
  {
    kicker: '7.4', title: 'Economy in the interwar period', sub: 'the Great Depression, and governments step in',
    body: `
      <p class="lede">After World War I, and above all after the Great Depression began in 1929, governments everywhere took a far more active role in their economies, by very different routes: the New Deal, fascist corporatism, Soviet central planning.</p>
      <p><b>A fragile recovery.</b> The war left Europe in debt to the United States and Germany owing reparations. In 1923 German prices spiraled into hyperinflation; American loans under the Dawes Plan (1924) restarted a circle of money, from US banks to Germany as loans, to Britain and France as reparations, and back to the US as war-debt payments. Farmers worldwide overproduced and prices fell through the 1920s.</p>
      <p><b>The crash and the spiral.</b> The New York stock market crashed in October 1929; the Dow Jones average fell from ${M.DEP.dowPeak} (September 1929) to ${M.DEP.dowLow} (July 1932), ${pct(M.DOW_FALL)} of its value. American banks recalled their loans; banks failed across Europe after Austria’s Credit-Anstalt collapsed (May 1931). Governments raised tariffs to protect their own producers, starting with the US <b>Smoot–Hawley Tariff</b> (June 1930), and others retaliated. Britain left the gold standard in September 1931. World trade shrank month after month: the figure is Charles Kindleberger’s famous spiral of the imports of ${75} countries, which fell from $${n(M.SPIRAL[0][1])} million in January 1929 to $${n(M.SPIRAL[4][1])} million in January 1933, about ${pct(M.TRADE_FALL)} less.</p>
      <p>The depression was worldwide. Unemployment reached about ${M.DEP.usUnemp1933}% in the United States (1933); about ${M.DEP.germanyUnemp1932} million Germans were registered unemployed early in 1932. Countries that exported raw materials and food (coffee from Brazil, rubber from Malaya, wheat from Argentina and Australia) saw prices and earnings collapse.</p>
      <table class="data">
        <tr><th>where</th><th>how the state took charge</th></tr>
        ${M.RESPONSES.map(r => `<tr><td>${r.who}</td><td>${r.what}</td></tr>`).join('')}
      </table>
      <p><b>New Deal.</b> Franklin Roosevelt’s government put the unemployed to work on public projects, regulated banks and stock markets, and created Social Security. The British economist <b>John Maynard Keynes</b> argued (<i>The General Theory</i>, 1936) that in a slump governments should spend, even borrowing to do it, to restore demand.</p>
      <p><b>Fascist corporatism.</b> In Mussolini’s Italy and Hitler’s Germany the state organized business and labor into state-run bodies, banned independent unions, and spent heavily on public works and rearmament; German unemployment fell fast in the 1930s.</p>
      <p><b>Soviet planning.</b> Stalin’s <b>Five-Year Plans</b> (from 1928) built heavy industry at forced speed, and <b>collectivization</b> seized peasants’ land and livestock for state farms. It was enforced by repression: millions of peasants labeled kulaks were deported, and a famine in 1932–1933 killed millions, above all in Ukraine (7.8).</p>
      <p><b>Latin America and Asia.</b> Brazil’s Getúlio Vargas, in power from 1930, built a centralized Estado Novo (“New State,” 1937) that directed industry; Mexico’s Lázaro Cárdenas redistributed land and nationalized the foreign oil companies in 1938. Japan recovered early with deficit spending and a cheaper yen, but turned to military expansion for markets and raw materials.</p>`,
    cam: { target: [ST.spiral + 0.4, 4.3, 0], az: 0, el: 6, dist: 31 }, lit: 'trade', look: {}, scene: 'spiral',
    fig: 'The contracting spiral of world trade',
  },
  {
    kicker: '7.5', title: 'Unresolved tensions after World War I', sub: 'a peace that settled little',
    body: `
      <p class="lede">The peace settlements of 1919–1923 redrew the map of Europe and the Middle East, but left the defeated resentful, the colonized disappointed, and Japan and Italy hungry for more.</p>
      <p><b>The Treaty of Versailles</b>, signed on ${day(V.signed)} after negotiations dominated by Wilson, Lloyd George and Clemenceau, made Germany accept responsibility for the war (Article ${V.article}, the “war guilt” clause). Germany lost about ${V.landLost}% of its European territory and about ${V.popLost}% of its people, including Alsace-Lorraine and the “Polish Corridor,” and all its colonies; its army was limited to ${n(V.army)} men, the Rhineland was demilitarized, and reparations were set in 1921 at ${V.reparations} billion gold marks. Most Germans saw a dictated peace.</p>
      <p><b>New states.</b> Woodrow Wilson’s <b>Fourteen Points</b> called for <b>self-determination</b>. In Europe it was partly applied: Poland, Czechoslovakia, Yugoslavia, Austria, Hungary, Finland and the Baltic states rose from the fallen empires, though each held minorities of its neighbors’ nationalities. Outside Europe it was not.</p>
      <p><b>Mandates.</b> Germany’s colonies and the Ottoman Arab lands became <b>League of Nations mandates</b>, to be governed by the victors until they could “stand alone”: Syria and Lebanon under France; Iraq, Palestine and Transjordan under Britain; in Africa, Tanganyika, Ruanda-Urundi, Cameroon, Togo and South West Africa. Arab leaders who had been promised independence for the Arab Revolt got European rule instead. Of the mandates, only Iraq became independent before World War II (${yr(M.MANDATES[1].end)}).</p>
      <p><b>The colonized answer.</b> Colonial peoples who had fought and worked for the empires demanded more say, and in 1919 protest broke out across Asia and Africa:</p>
      <table class="data">
        <tr><th>when</th><th>where</th><th>what</th></tr>
        ${M.PROTESTS.filter(p => p.name !== 'Versailles').sort((a, b) => a.y - b.y).map(p => `<tr><td>${M.monthText(p.y)}</td><td>${p.name}</td><td>${p.what}</td></tr>`).join('')}
      </table>
      <p>In India the <b>Indian National Congress</b> (founded 1885) turned under <b>Mohandas Gandhi</b> to mass nonviolent resistance (satyagraha): non-cooperation in 1920–1922 and the <b>Salt March</b> of about 240 miles to the sea at Dandi in 1930. In China the May Fourth Movement, angry that the peace gave Germany’s rights in Shandong to Japan, fed both the Nationalists and the new Communist Party. A Pan-African Congress met in Paris in 1919.</p>
      <p><b>Unsatisfied powers.</b> Italy, on the winning side, felt cheated of the lands it had been promised (a “mutilated victory”), which helped Mussolini to power in 1922. <b>Japan</b> had its proposal for a racial equality clause rejected at Paris, kept Korea and Taiwan, and in September 1931 seized <b>Manchuria</b>. The <b>League of Nations</b> began without the United States, whose Senate rejected the treaty, and without Germany (admitted 1926) or the Soviet Union (admitted 1934); it had no army of its own.</p>
      <p>The figure runs from 1917 to 1932: ${blue('blue')} the new nation-states, ${red('red')} the mandates, gray Japan’s empire (Shandong held 1919–1922, Manchuria from 1931); pins rise at the protests of 1919, Versailles and the Salt March.</p>`,
    cam: { target: geoAt('peace', 63, 20), az: 0, el: 62, dist: 74 }, lit: 'mandates', look: {}, scene: 'peace',
    fig: 'The peace and its discontents, 1918–1932',
  },
  {
    kicker: '7.6', title: 'Causes of World War II', sub: 'an unsustainable peace, a depression, and aggression',
    body: `
      <p class="lede">The causes of World War II included the unsustainable peace settlement after World War I, the global crisis of the Great Depression, continued imperialist ambitions, and above all the rise of <b>fascist and totalitarian regimes</b> whose aggressive militarism, especially that of Nazi Germany under Adolf Hitler, the democracies failed to stop.</p>
      <p><b>Fascism</b> was a new, radical nationalism: it glorified the nation (or race) and war, demanded total loyalty to a leader, crushed parties, unions and dissent, and promised to restore national greatness. <b>Benito Mussolini</b> came to power in Italy after the March on Rome (October 1922). In Germany the Depression made the Nazis the largest party; <b>Hitler</b> became chancellor on ${day(M.D(1933, 1, 30))} and within months had made himself dictator. Nazi ideology was racist and antisemitic: it promised to overturn Versailles and to win <i>Lebensraum</i>, “living space,” in eastern Europe. In Japan, military officers and nationalists won control of policy, and the army’s seizure of Manchuria in ${yr(M.AXIS_PINS[0].t)} set Japan on a path of conquest. The Soviet Union under Stalin was totalitarian too, but its communist ideology made it the fascists’ enemy.</p>
      <table class="data">
        <tr><th>year</th><th>aggression</th><th>response</th></tr>
        <tr><td>1931</td><td>Japan seizes Manchuria</td><td>the League’s Lytton Report condemns it; Japan leaves the League (1933)</td></tr>
        <tr><td>1935–1936</td><td>Italy conquers Ethiopia</td><td>League sanctions, too weak to stop it</td></tr>
        <tr><td>1936</td><td>Germany remilitarizes the Rhineland; Germany and Italy back Franco in Spain</td><td>none from Britain or France</td></tr>
        <tr><td>1937</td><td>Japan begins full war on China; Nanjing taken in December</td><td>none effective</td></tr>
        <tr><td>1938</td><td>Germany annexes Austria; demands the Sudetenland</td><td><b>appeasement</b>: Britain and France agree at Munich</td></tr>
        <tr><td>1939</td><td>Germany takes the rest of Czechoslovakia (March), signs a pact with Stalin (August), invades Poland (1 September)</td><td>Britain and France declare war (3 September)</td></tr>
      </table>
      <p><b>Why appeasement?</b> British and French leaders, above all Neville Chamberlain, remembered the slaughter of 1914–1918; their voters wanted peace, their budgets were stretched by the Depression, many thought Germany had grievances under Versailles, and some saw Hitler as a barrier against communism. At <b>Munich</b> in September 1938 they gave him the Sudetenland in return for his promise to seek no more. In March 1939 he broke it.</p>
      <p><b>The Nazi–Soviet Pact</b> (${day(M.D(1939, 8, 23))}) promised that neither would attack the other and, secretly, divided eastern Europe between them. Freed from a two-front war, Germany invaded Poland a week later; the Soviet Union invaded from the east on 17 September. In Asia the war had already been going on since 1937. Germany, Italy and Japan formalized the <b>Axis</b> in the Tripartite Pact of September 1940.</p>
      <p>The figure runs from 1931 to the outbreak in September 1939: ${red('red')} Germany, Italy and Japan and what each took, ${blue('blue')} the democracies and China, gray the Soviet Union. Pins rise at Mukden, the Rhineland, Addis Ababa, Spain, Nanjing, Munich and the Nazi–Soviet Pact.</p>`,
    cam: { target: geoAt('axis', 63, 30), az: 0, el: 62, dist: 86 }, lit: 'axis', look: { pre: 1 }, scene: 'axis',
    fig: 'The road to war, 1931–1939',
  },
  {
    kicker: '7.7', title: 'Conducting World War II', sub: 'total war, from Blitzkrieg to the bomb',
    body: `
      <p class="lede">World War II was total war on an even greater scale. Governments mobilized whole populations and colonies with ideology and propaganda, and new weapons and strategies, from Blitzkrieg to firebombing to the atomic bomb, made civilians the majority of the dead: some ${rng(M.WW2.dead)} people in all (estimates vary).</p>
      <p><b>The Axis advance, 1939–1942.</b> German <b>Blitzkrieg</b> (“lightning war”), tanks and aircraft working together, overran Poland (1939), Denmark and Norway, the Low Countries and France (1940). Britain held out in the air (the Battle of Britain, 1940). On ${day(M.D(1941, 6, 22))} Germany invaded the Soviet Union and reached the outskirts of Moscow. On 7 December 1941 Japan attacked the US fleet at <b>Pearl Harbor</b> and, within months, took Malaya and Singapore, the Philippines, the Dutch East Indies and Burma, proclaiming a “Greater East Asia Co-Prosperity Sphere” that in practice meant Japanese rule and forced labor.</p>
      <p><b>The turn, 1942–1943.</b> The US Navy sank four Japanese carriers at <b>Midway</b> (June 1942). The British stopped the Axis at <b>El Alamein</b> in Egypt (November 1942). At <b>Stalingrad</b> the Soviet army encircled a German army, which surrendered on ${day(M.AXIS_PINS[8].t)}. The Allies took North Africa, landed in Sicily and Italy (1943), and Italy changed sides, though German troops fought on there until 1945.</p>
      <p><b>Allied victory, 1944–1945.</b> Soviet offensives drove west; the Western Allies landed in <b>Normandy</b> on ${day(M.AXIS_PINS[9].t)}. Germany surrendered on 8 May 1945. In the Pacific, American forces advanced island by island; US bombers burned Japan’s cities (a single raid on Tokyo in March 1945 killed about ${M.WW2.tokyoRaid},000 people). The United States dropped atomic bombs on <b>Hiroshima</b> (6 August) and <b>Nagasaki</b> (9 August), killing about ${rng(M.WW2.hiroshima, 'thousand')} and ${rng(M.WW2.nagasaki, 'thousand')} people respectively by the end of 1945; the Soviet Union declared war on Japan on 8 August. Japan surrendered on 2 September 1945.</p>
      <p><b>How it was fought.</b> Governments used <b>ideology</b> (fascism, communism, democracy) and propaganda to mobilize; drafted men and, in the Soviet Union, women into the army; brought women into factories; rationed everything. Both sides bombed cities: German raids on Warsaw, Rotterdam and London; British and American raids on Hamburg, Dresden and Tokyo. The empires mobilized their colonies again: India raised an army of about ${M.WW2.indiaVolunteers} million volunteers, the largest volunteer force in history; Africans served in Burma, North Africa and Europe; Japan conscripted Koreans and Taiwanese and forced women from across its empire into sexual slavery. The United States removed Japanese Americans to camps.</p>
      <table class="data">
        <tr><th>country</th><th>dead, military and civilian (estimates)</th></tr>
        <tr><td>Soviet Union</td><td>${rng(M.WW2.ussr)}</td></tr>
        <tr><td>China</td><td>${rng(M.WW2.china)}</td></tr>
        <tr><td>Germany</td><td>${rng(M.WW2.germany)}</td></tr>
        <tr><td>Poland</td><td>${rng(M.WW2.poland)}</td></tr>
        <tr><td>Japan</td><td>${rng(M.WW2.japan)}</td></tr>
      </table>
      <p><b>Why the Allies won</b>: the industrial output of the United States, the Soviet Union’s manpower and willingness to absorb enormous losses, command of the sea and the air, broken enemy codes, and Axis overreach: Germany and Japan took on enemies far larger than themselves.</p>
      <p>The figure runs from August 1939 to September 1945: ${red('red')} the Axis and its conquests spreading to their height in 1942 and then falling back, ${blue('blue')} the Allies and the liberated, gray the Soviet Union until June 1941 and Vichy France. Pins rise at El Alamein, Stalingrad, Normandy and Hiroshima.</p>`,
    cam: { target: geoAt('axis', 63, 28), az: 0, el: 60, dist: 90 }, lit: 'alliesx', look: { war: 1 }, scene: 'axis',
    fig: 'World War II, 1939–1945',
  },
  {
    kicker: '7.8', title: 'Mass atrocities after 1900', sub: 'genocide and the killing of civilians',
    body: `
      <p class="lede">The twentieth century saw states and armed movements set out to destroy whole groups of people. The word <b>genocide</b> was coined in 1944 by the jurist Raphael Lemkin, and the United Nations made it a crime under international law in 1948: acts “committed with intent to destroy, in whole or in part, a national, ethnical, racial or religious group.”</p>
      <p><b>The Armenian genocide</b> (${M.yearsOf(A.armenian)}). During World War I the Young Turk government of the Ottoman Empire, accusing Armenians of siding with Russia, arrested Armenian leaders and deported Armenian communities into the Syrian desert on death marches, with massacres along the way. Estimates of the dead run from about ${n(A.armenian.lo * 1e6)} to ${A.armenian.hi} million. Turkey disputes that it was genocide; many countries recognize it as one.</p>
      <p><b>The Holodomor</b> (${M.yearsOf(A.holodomor)}). Stalin’s collectivization drive set impossible grain quotas, seized food, and barred starving peasants from leaving Ukraine to look for it. Most estimates of the dead in Ukraine fall between about ${A.holodomor.lo} and ${A.holodomor.hi} million; famine also struck Kazakhstan and other regions. Ukraine and many other states call it a genocide; some historians call it a man-made famine aimed at the peasantry.</p>
      <p><b>The Holocaust</b>. Nazi Germany stripped Jews of citizenship (the Nuremberg Laws, ${M.HOLOCAUST.nuremberg}), unleashed the Kristallnacht pogrom (November 1938), and after the conquest of Poland forced Jews into ghettos. From the invasion of the Soviet Union in 1941, mobile killing units shot Jews by the hundreds of thousands; at the Wannsee Conference (January 1942) officials coordinated the “Final Solution,” the murder of every Jew in Europe, carried out in death camps such as Auschwitz-Birkenau and Treblinka. About ${A.holocaust.mid} million Jews were murdered, about two of every three Jews in Europe. The Nazis also murdered Roma, disabled people, Soviet prisoners of war, Polish civilians and political opponents. The Nuremberg trials (1945–1946) tried Nazi leaders for crimes against humanity.</p>
      <p><b>The Cambodian genocide</b> (${M.yearsOf(A.cambodia)}). The communist <b>Khmer Rouge</b> under Pol Pot emptied the cities and drove the population into rural labor camps to build a peasant utopia. Through execution, starvation and overwork, about ${A.cambodia.lo}–${A.cambodia.hi} million people died, roughly a fifth to a quarter of the population, among them ethnic Vietnamese, Cham Muslims, the educated and anyone seen as an enemy. Vietnam’s invasion ended the regime in January 1979.</p>
      <p><b>The Rwandan genocide</b> (${M.yearsOf(A.rwanda)}). After the president’s plane was shot down on 6 April 1994, Hutu extremists in the government, the army and the Interahamwe militias, urged on by radio broadcasts, killed Tutsi and Hutu who opposed them, in about ${M.RWANDA.days} days: estimates run from ${n(A.rwanda.lo * 1e6)} to ${n(A.rwanda.hi * 1e6)} dead. UN peacekeepers were cut back rather than reinforced; the Tutsi-led Rwandan Patriotic Front ended the killing in July.</p>
      <table class="data">
        <tr><th></th><th>years</th><th>who was targeted</th><th>by whom</th><th>estimated dead</th></tr>
        ${M.ATROCITIES.map(a => `<tr><td>${a.name}</td><td>${M.yearsOf(a)}</td><td>${a.who}</td><td>${a.by}</td><td>${a.lo}–${a.hi} million</td></tr>`).join('')}
      </table>
      <p>Others include the Nanjing massacre (1937), the killings in Bosnia (Srebrenica, 1995) and Darfur (from 2003). The common threads: war or revolution as cover, ideologies that defined a group as an enemy or as less than human, propaganda, and the power of a modern state to identify, gather and kill.</p>
      <p>The figure is one sheet of graph paper, 1900–2000: each ${red('red')} bar stands at its years with the dead at the most commonly cited estimate; the gray line beside it spans historians’ estimates.</p>`,
    cam: { target: [ST.atro - 0.5, 3.2, 0], az: 0, el: 6, dist: 31 }, lit: 'holocaust', look: {}, scene: 'atro',
    fig: 'Mass atrocities, 1900–2000',
  },
  {
    kicker: '7.9', title: 'Causation in global conflict', sub: 'the relative significance of causes',
    body: `
      <p class="lede">The skill for this unit is <b>causation</b>: not just listing causes, but weighing their <b>relative significance</b>, saying which mattered most, which were long-term conditions and which were triggers, and how one conflict caused the next.</p>
      <table class="data">
        <tr><th></th><th>World War I</th><th>World War II</th></tr>
        <tr><td>long-term causes</td><td>imperial and economic rivalry; militarism and the arms race; nationalism</td><td>the Versailles settlement; the Great Depression; imperial ambitions of Japan and Italy</td></tr>
        <tr><td>political systems</td><td>monarchies and multinational empires; rigid alliances</td><td>fascist and militarist regimes; the League’s weakness; appeasement</td></tr>
        <tr><td>trigger</td><td>the assassination at Sarajevo (1914)</td><td>the invasion of Poland (1939); in Asia, the Marco Polo Bridge (1937)</td></tr>
        <tr><td>most often judged decisive</td><td>debated: German war aims, or shared miscalculation</td><td>the aims and aggression of Hitler’s Germany</td></tr>
      </table>
      <p><b>Weighing causes.</b> For World War I historians still disagree. Fritz Fischer (1961) argued that Germany’s leaders sought a war of expansion; Christopher Clark (2012) described all the powers as “sleepwalkers,” stumbling into war through mutual fear and miscalculation. For World War II most historians make Hitler’s aims central, but argue over how far Versailles and the Depression made his rise possible; A. J. P. Taylor (1961) controversially portrayed Hitler as an opportunist exploiting others’ mistakes.</p>
      <p><b>One war causing the next.</b> World War I destroyed four empires and created the mandates and the grievances of Versailles. The war debts and the fragile recovery that followed fed the Great Depression; the Depression helped fascists and militarists to power; their aggression began World War II. World War II left two superpowers facing each other (the Cold War, Unit 8) and empires too weak to hold their colonies (decolonization, Unit 8).</p>
      <p><b>Comparing.</b> Both wars were total wars that mobilized colonies; both were fought with the newest technology and killed civilians in great numbers; both ended empires. They differed in that World War II was driven far more by ideology, was fought more globally from the start (in Asia from 1937), and killed many more civilians, through bombing, famine and genocide.</p>
      <p>The figure builds the chain of causes, a link at a time: ${red('red')} the wars, ${blue('blue')} the economic cause, gray the political causes, paper the results.</p>`,
    cam: { target: [ST.cause, 0, 0.9], az: 0, el: 58, dist: 44 }, lit: 'ww2', look: {}, scene: 'cause',
    fig: 'The chain of causes',
  },
];

const fallFacts = s => { const y = M.fallYear(s.c), e = M.fallEvent(y); return [['year', `${Math.floor(y)}`], ['latest', e ? e.text : '—']]; };
const july = s => M.julyDate(s.c);
const atroFacts = a => s => { const y = M.atroYear(s.c); return [['years', M.yearsOf(a)], ['targeted', a.who], ['by', a.by], ['estimates', `${a.lo}–${a.hi} million (often cited: ${a.mid})`], ['shown', y >= a.a ? 'standing' : `from ${Math.floor(a.a)}`]]; };
const route = r => s => { const t = M.ww1Date(s.c); return [['who', r.who], ['how many', r.n], ['sailing', t >= r.from ? 'yes' : `from ${M.monthText(r.from)}`]]; };
const chain = (key, text) => ({ text, facts: () => { const to = M.LINKS.filter(l => l[0] === key).map(l => M.nodeOf(l[1]).name), from = M.LINKS.filter(l => l[1] === key).map(l => M.nodeOf(l[0]).name); return [['led to', to.join(', ') || '—'], ['grew from', from.join(', ') || '—']]; } });

export const PLATES = {
  // 7.1
  regimes: { text: 'The old regimes as they stood in 1900: Porfirio Díaz’s Mexico, Qing China, the Russian Empire, the Ottoman Empire, Austria-Hungary and the German Empire. Drawn on modern countries’ tiles: a schematic, not a survey.', facts: fallFacts },
  revolution: { text: 'Where an old regime fell, spreading from where its revolution or defeat began: Mexico from 1910, China from Wuchang in 1911, Russia from Petrograd in 1917, the Ottoman Arab lands to British and Arab armies in 1917–1918, Austria-Hungary and Germany in November 1918, the sultanate in 1922.', facts: s => { const y = M.fallYear(s.c), f = M.REGIMES.filter(r => M.regimeFallen(r, y)).map(r => r.name); return [['year', `${Math.floor(y)}`], ['fallen', f.length ? f[f.length - 1] : '—'], ['in all', `${f.length} of ${M.REGIMES.length}`]]; } },
  japan: { text: 'Japan’s empire: Taiwan, taken from China in 1895; Korea, a protectorate after the Russo-Japanese War (1905) and annexed in 1910.', facts: () => [['Taiwan', `${M.JAPAN.taiwan}`], ['Korea', `${yr(M.JAPAN.korea[0])}, annexed ${yr(M.JAPAN.korea[1])}`], ['Tsushima', day(M.JAPAN.tsushima)]] },
  empires: { text: 'Western Europe’s colonial empires, which held on through these years, and after 1918 grew by the mandates: Britain’s, France’s, and the Netherlands’, Belgium’s and Portugal’s.', facts: () => [['Britain', 'India, much of Africa, the dominions'], ['France', 'North and West Africa, Indochina']] },
  fallpins: { text: 'The turning points: the Boxer Uprising (1900), Tsushima (1905), the Mexican Revolution (1910), the Wuchang uprising (1911), the Russian Revolutions (1917), the Republic of Turkey (1923).', facts: s => { const y = M.fallYear(s.c), p = M.FALL_PINS.filter(x => x.y <= y); return [['year', `${Math.floor(y)}`], ['latest', p.length ? `${p[p.length - 1].name}: ${p[p.length - 1].what}` : '—']]; } },
  // 7.2
  central: { text: 'The Central Powers: Germany and Austria-Hungary, joined by the Ottoman Empire (October 1914) and Bulgaria (October 1915). Italy, their partner in the Triple Alliance, stayed out in 1914. Drawn on 1914’s borders, approximately.', facts: s => { const t = july(s), e = M.julyEvent(t); return [['date', day(t)], ['latest', e ? e.text : '—']]; } },
  allies: { text: 'The Allies: France, Russia and Britain (the Triple Entente), Serbia and Belgium in 1914; Italy (1915), Portugal and Romania (1916), Greece and the United States (1917).', facts: s => { const t = july(s); return [['date', day(t)], ['at war', Object.values(M.SIDES).filter(x => x.steps.some(([d, side, l]) => side === 'blue' && l === 1 && d <= t)).map(x => x.name).join(', ') || '—']]; } },
  sarajevo: { text: 'Sarajevo, capital of Bosnia, annexed by Austria-Hungary in 1908. On 28 June 1914 Gavrilo Princip, a Bosnian Serb nationalist, shot Archduke Franz Ferdinand and his wife Sophie.', facts: () => [['date', day(M.SARAJEVO.t)], ['war on Serbia', day(M.JULY_EVENTS[3].t)]] },
  sweep: { text: 'Germany’s plan for a two-front war: knock France out fast by sweeping through neutral Belgium, then turn on Russia. It was stopped at the Marne, east of Paris, in September 1914.', facts: () => [['Belgium invaded', day(M.SWEEP.t0)], ['the Marne', day(M.JULY_EVENTS[8].t)]] },
  front: { text: 'The Western Front: after the Marne each side tried to outflank the other until the trenches ran from the Channel coast to the Swiss border. It moved little until 1918.', facts: () => [['length', 'about 700 km'], ['set by', 'late 1914']] },
  // 7.3
  centralw: { text: 'The Central Powers, and Germany’s colonies until each was taken: Togoland (August 1914), German New Guinea (September 1914), South West Africa (July 1915), Kamerun (February 1916). German East Africa held out until after the armistice.', facts: s => { const t = M.ww1Date(s.c), e = M.ww1Event(t); return [['date', M.monthText(t)], ['latest', e ? e.text : '—']]; } },
  alliesw: { text: 'The Allies and their empires, each from the date it entered the war. Russia left in March 1918. Colonies are drawn with their rulers; borders are modern countries’, approximately.', facts: s => { const t = M.ww1Date(s.c), j = M.WORLD14.filter(r => r.steps.some(([d, side]) => side === 'blue' && d <= t) && !['togo', 'newguinea', 'swa', 'kamerun'].includes(r.key)); return [['date', M.monthText(t)], ['joined', `${j.length} states and empires`], ['latest', j.length ? j[j.length - 1].name : '—']]; } },
  ...Object.fromEntries(M.ROUTES.map(r => [r.key, { text: `From ${r.name}: ${r.who}. ${r.n[0].toUpperCase() + r.n.slice(1)} (rounded; estimates vary).`, facts: route(r) }])),
  ww1pins: { text: 'The Western Front, where most of the colonial soldiers and laborers served; and Gallipoli, where Australian, New Zealand, British, French and Indian troops landed in April 1915 and withdrew in January 1916.', facts: () => [['Western Front', 'from September 1914'], ['Gallipoli', 'April 1915 – January 1916']] },
  // 7.4
  grid: { text: 'Polar graph paper: the twelve spokes are the months, read clockwise from January at the top; the rings are imports of 500, 1,000 … 3,000 million dollars a month. The closer to the center, the less trade.', facts: () => [['spokes', 'months'], ['rings', '$500 million apart']] },
  trade: { text: 'Kindleberger’s spiral: the total imports of 75 countries, each January from 1929 to 1933 (League of Nations figures, millions of US gold dollars a month). Between the Januaries the curve is joined smoothly.', facts: s => { const y = M.spiralYear(s.c); return [['month', M.monthText(y)], ['imports', `$${n(M.tradeAt(y))} million`], ['since January 1929', `−${pct(1 - M.tradeAt(y) / M.SPIRAL[0][1])}`]]; } },
  // 7.5
  newstates: { text: 'New nation-states: from the Russian, Austro-Hungarian and Ottoman collapse, Finland, the Baltic states, Poland, Czechoslovakia, Austria, Hungary, Yugoslavia and Turkey; Afghanistan (1919), the Irish Free State (1922), Egypt (a nominal independence, 1922) and Iraq (1932).', facts: s => { const y = M.peaceYear(s.c), r = M.NEWSTATES.filter(x => x.y <= y); return [['date', M.monthText(y)], ['latest', r.length ? r[r.length - 1].short || r[r.length - 1].name : '—']]; } },
  mandates: { text: 'League of Nations mandates: the Ottoman Arab lands under Britain and France, Germany’s African colonies under Britain, France, Belgium and South Africa, German New Guinea under Australia.', facts: () => M.MANDATES.map(m => [m.name, m.power]) },
  japanpeace: { text: 'Japan’s empire: Korea and Taiwan; Germany’s former rights in Shandong, awarded to Japan at Versailles and returned to China in 1922; Manchuria, seized from September 1931 and made the puppet state of Manchukuo.', facts: s => { const y = M.peaceYear(s.c); return [['date', M.monthText(y)], ['Shandong', '1919–1922'], ['Manchuria', y >= M.D(1931, 9, 18) ? 'seized, 1931' : 'not yet']]; } },
  protests: { text: 'Where colonial peoples rose in 1919, and after: Cairo, Seoul, Amritsar, Beijing; Gandhi’s Salt March to Dandi, 1930. The gray pin is Versailles, where the treaty was signed.', facts: s => { const y = M.peaceYear(s.c), p = M.PROTESTS.filter(x => x.y <= y).sort((a, b) => a.y - b.y); return [['date', M.monthText(y)], ['latest', p.length ? `${p[p.length - 1].name}: ${p[p.length - 1].what}` : '—']]; } },
  // cover, 7.6, 7.7
  axis: { text: 'The Axis and what it ruled: Germany, Italy and Japan, their allies (Hungary, Romania, Bulgaria, Thailand; Finland fought the Soviet Union beside Germany) and the lands they conquered, each spreading from where the invasion began and shrinking as the Allies took it back. Approximate, on modern borders.', facts: () => { const t = M.NOW.axis, e = M.axisEvent(t); return [['date', M.monthText(t)], ['latest', e ? e.text : '—']]; } },
  alliesx: { text: 'The Allies: Britain and its empire in Asia, China, France until June 1940, the Soviet Union from June 1941, the occupied countries once liberated; the United States fought across the Pacific, off this map.', facts: () => { const t = M.NOW.axis; return [['date', M.monthText(t)], ['Soviet Union', t >= M.D(1941, 6, 22) ? 'an Ally' : 'Germany’s partner']]; } },
  neutralx: { text: 'Gray: the Soviet Union from the Nazi–Soviet Pact until Germany invaded it (with the Baltic states and Bessarabia, which it annexed in 1940), and Vichy France with its North African and Indochinese colonies.', facts: () => [['pact', day(M.D(1939, 8, 23))], ['Barbarossa', day(M.D(1941, 6, 22))], ['Vichy', 'June 1940 – November 1942']] },
  axispins: { text: 'The turning points: Mukden (1931), the Rhineland and Addis Ababa (1936), Spain (1936–1939), Nanjing (1937), Munich (1938), the Nazi–Soviet Pact (1939); El Alamein (1942), Stalingrad (1943), Normandy (1944), Hiroshima (1945).', facts: () => { const t = M.NOW.axis, p = M.AXIS_PINS.filter(x => x.t <= t); return [['latest', p.length ? `${p[p.length - 1].name}: ${p[p.length - 1].what}` : '—']]; } },
  // 7.8
  ...Object.fromEntries(M.ATROCITIES.map(a => [a.key, { text: `${a.name}: ${a.who} killed by ${a.by}. The bar stands at the most commonly cited estimate; the gray line spans historians’ estimates.`, facts: atroFacts(a) }])),
  // 7.9
  imperial: chain('imperial', 'Imperial rivalry: competition for colonies, markets and raw materials, as in the Moroccan crises of 1905 and 1911.'),
  alliances: chain('alliances', 'The alliance system: the Triple Alliance and the Triple Entente, meant to deter, which turned a Balkan crisis into a general war.'),
  militarism: chain('militarism', 'Militarism: mass conscript armies, mobilization timetables and the naval race between Britain and Germany.'),
  nationalism: chain('nationalism', 'Nationalism: Serbian and pan-Slav nationalism, and the great powers’ pride and fear; the trigger at Sarajevo was a nationalist’s shot.'),
  ww1: chain('ww1', 'World War I, 1914–1918: about 8.5 million soldiers dead; four empires destroyed.'),
  collapse: chain('collapse', 'The Russian, Austro-Hungarian, Ottoman and German empires fell, leaving new states, revolutions and a Soviet Union.'),
  versailles: chain('versailles', 'The peace of 1919: war guilt and reparations for Germany, mandates instead of independence for the Arab lands, Shandong to Japan.'),
  depression: chain('depression', 'The Great Depression, from 1929: world trade fell by about two-thirds, unemployment soared, and voters turned to extremes.'),
  fascism: chain('fascism', 'Fascism and militarism: Mussolini’s Italy (1922), Hitler’s Germany (1933), and the army’s power in Japan, each set on expansion.'),
  ww2: chain('ww2', 'World War II, 1937 or 1939 to 1945: some 70–85 million dead, most of them civilians.'),
  coldwar: chain('coldwar', 'The Cold War: the United States and the Soviet Union, allies against Germany, became rivals over the postwar world.'),
  decol: chain('decol', 'Decolonization: exhausted European empires, and colonial peoples who had fought for them, made the empires’ end only a matter of time.'),
  links: { text: 'Each arrow says that one development helped bring about another. Historians weigh them differently; the skill is to argue which mattered most.', facts: s => { const k = M.linkNow(s.c); return [['link', k >= 0 ? `${M.nodeOf(M.LINKS[k][0]).name} → ${M.nodeOf(M.LINKS[k][1]).name}` : '—']]; } },
};
