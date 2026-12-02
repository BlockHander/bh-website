// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. One page per topic of Period 6 in the College Board's Course and Exam Description. Every number
// comes from model.js.
import * as M from './model.js';
import { ST, FIT } from './world.js';

const k = n => M.thousands(n), mil = n => `${+(n / 1e6).toFixed(1)} million`, pct = x => `${Math.round(x * 100)}%`;
const yr = y => `${Math.floor(y + 1e-3)}`;
const row = cells => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
const head = cells => `<tr>${cells.map(c => `<th>${c}</th>`).join('')}</tr>`;
const tgt = (f, lon, lat, y = 0) => { const p = f.P(lon, lat); return [p[0], y, p[2]]; };
const D = M.DECADES, I = M.IMM;

export const PAGES = [
  {
    kicker: 'Period 6', title: 'The Gilded Age', sub: '1865–1898',
    body: `
      <p class="lede">Between the end of the Civil War and the war with Spain, the United States became the world’s leading industrial nation, and the change reached into every farm, city and family.</p>
      <p>In the figure two lines of track grow toward each other from Omaha and Sacramento and meet at Promontory Summit, Utah, on May 10, 1869. Then the network spreads: about ${k(M.TRACK[0][1])} miles of railroad in 1865, ${k(M.TRACK[4][1])} by 1900. Railroads, steel, oil and electricity built a national market, and the men who controlled them built fortunes and corporations larger than anything before.</p>
      <p>Mark Twain and Charles Dudley Warner’s novel <i>The Gilded Age</i> (1873) gave the period its name: a thin layer of gold over something cheaper. Growth was real. Wages and standards of living rose for many, while the gap between rich and poor widened, panics in 1873 and 1893 threw millions out of work, and workers and farmers organized against the power of corporations.</p>
      <table class="data">
        ${head(['', '1870', '1900'])}
        ${row(['population', mil(M.POP[1870]), mil(M.POP[1900])])}
        ${row(['living in towns and cities', `${M.URBAN[1870]}%`, `${M.URBAN[1900]}%`])}
        ${row(['miles of railroad', k(M.TRACK[1][1]), k(M.TRACK[4][1])])}
      </table>
      <p>The period has three big stories, the course’s three key concepts. <b>Industrial capitalism</b>: technology, large-scale production and new markets, with labor and farmers pushing back. <b>Migration</b>: millions of immigrants into the cities and settlers into the West, at the expense of American Indians. <b>Debate</b>: new ideas about wealth and poverty, reform movements, and political fights over corruption, tariffs, money and the role of government.</p>
      <p>Context: the Civil War had left a stronger federal government and a Republican Party friendly to business (the Pacific Railway and Homestead Acts of 1862, high tariffs). The market revolution and Manifest Destiny of the early 1800s set the pattern this period carried to a continental scale. Reconstruction’s collapse in 1877 shaped the South for the rest of it.</p>`,
    cam: { target: tgt(FIT.rail, -95.5, 36.5), az: 0, el: 52, dist: 60 }, lit: 'transcon', look: {}, scene: 'rail',
    fig: 'The railroads cross the continent',
  },
  {
    kicker: '6.2', title: 'Westward expansion: the economy', sub: 'railroads, mines, cattle and farms',
    body: `
      <p class="lede">After the Civil War, government aid, the railroads and the land’s resources drew millions west and tied the West to the national market.</p>
      <p><b>Government subsidies</b> opened the West. The <b>Pacific Railway Act</b> (${M.TRANSCON.act}) gave the Union Pacific and Central Pacific land along their tracks and loans for every mile built; later railroads received grants too. The Union Pacific built ${k(M.TRANSCON.up)} miles west from Omaha, largely with Irish immigrants and Civil War veterans; the Central Pacific built ${k(M.TRANSCON.cp)} miles east over the Sierra Nevada, mostly with Chinese laborers (estimates run from ${k(M.TRANSCON.chinese[0])} to ${k(M.TRANSCON.chinese[1])} or more). The <b>Homestead Act</b> (${M.HOMESTEAD.y}) offered ${M.HOMESTEAD.acres} acres free to a settler who lived on and farmed it for ${M.HOMESTEAD.years} years; about ${mil(M.HOMESTEAD.n)} claims were proved by the 1930s, though railroads and speculators held much of the best land.</p>
      <p>The railroads created towns and centers of trade. <b>Mining</b> booms (blue pins) made boomtowns like Virginia City on the Comstock Lode (${M.MINES[0].y}), Deadwood in the Black Hills (${M.MINES[1].y}), Leadville and Tombstone (${M.MINES[2].y}); later, big companies with heavy machinery took over from lone prospectors. <b>Cattle drives</b> took Texas longhorns north along trails like the Chisholm to railheads at cow towns such as Abilene and Dodge City, to be shipped to Chicago’s packinghouses. Many cowboys were Mexican American vaqueros and Black Texans.</p>
      <p><b>Mechanization</b> raised farm output and lowered food prices: steel plows, reapers and binders, steam threshers, and <b>barbed wire</b> (patented ${M.BARBED}), which fenced the open range and ended the long drives by the late 1880s, along with overstocking and the hard winter of 1886–87. Farmers grew more, but prices fell and they depended on railroads, banks and grain elevators that set the rates.</p>
      <p>So farmers organized. The <b>Grange</b> (Patrons of Husbandry, 1867) ran cooperatives and won state “Granger laws” regulating railroad and elevator rates, upheld in <i>Munn v. Illinois</i> (1877). In the 1880s the <b>Farmers’ Alliances</b>, including the Colored Farmers’ Alliance, built regional cooperatives; they led to the Populists (6.13).</p>`,
    cam: { target: tgt(FIT.rail, -104, 38), az: 0, el: 55, dist: 40 }, lit: 'trails', look: { west: 1 }, scene: 'west',
    fig: 'Trails, mines and railheads',
  },
  {
    kicker: '6.3', title: 'Westward expansion: society and culture', sub: 'settlers, American Indians and the bison',
    body: `
      <p class="lede">Migrants went west for land and independence; as they came, and as the bison were destroyed, the struggle for land with American Indians and Mexican Americans turned violent.</p>
      <p>Migrants went to farms and boomtowns: homesteaders from the East and from Europe (Germans, Scandinavians), Chinese miners and railroad workers, and Black Southerners, the <b>Exodusters</b>, who founded towns like Nicodemus, Kansas (${M.NICODEMUS.y}) to escape the end of Reconstruction. In New Mexico, <b>Las Gorras Blancas</b> (the White Caps) cut settlers’ fences to defend Hispano common lands.</p>
      <p>The <b>bison</b>, the base of the Plains nations’ way of life, numbered perhaps ${M.BISON.lo / 1e6}–${M.BISON.hi / 1e6} million before the collapse (estimates differ). Hide hunters, with the railroads to carry the hides east and the Army’s encouragement, killed most of them between ${M.BISON.hunt[0]} and ${M.BISON.hunt[1]}; William Hornaday’s ${M.BISON.y1} survey found about a thousand left. The chart’s line between the two ends is drawn smooth; the years between were not counted.</p>
      <p>The United States <b>violated treaties</b> and met resistance with force. The <b>Treaty of Fort Laramie</b> (1868) recognized the Black Hills as Sioux land; after gold was found there, the Army and miners took them. The wars of the Plains and Southwest, from the Sand Creek Massacre (1864) through the Lakota and Cheyenne victory at the <b>Little Bighorn</b> (1876), the flight of the Nez Perce (1877) and Geronimo’s surrender (1886), ended with the confinement of nations on <b>reservations</b>. At <b>Wounded Knee</b> (1890) the 7th Cavalry killed about 150–300 Lakota, many of them women and children, after the spread of the <b>Ghost Dance</b>, a religious movement begun by the Paiute prophet Wovoka.</p>
      <p>Policy then aimed to end tribal identity. Off-reservation boarding schools like <b>Carlisle</b> (1879), founded by Richard Henry Pratt (“Kill the Indian in him, and save the man”), cut children’s hair and banned their languages. The <b>Dawes Act</b> (${M.DAWES.y}) broke reservations into family plots, ${M.DAWES.head} acres to a head of family, held in trust ${M.DAWES.trust} years, with citizenship for allottees, and sold the “surplus.” Indian-held land fell from about ${mil(M.DAWES.acres0)} acres to about ${mil(M.DAWES.acres1)} by ${M.DAWES.y1}: in the figure, the red plots that remain. Helen Hunt Jackson’s <i>A Century of Dishonor</i> (1881) had exposed broken treaties. Many nations nonetheless kept their languages, religions and governments, and tried farming and ranching on what land remained.</p>`,
    cam: { target: [ST.bison - 1.9, -1.0, 0.6], az: 0, el: 22, dist: 38 }, lit: 'reserve', look: {}, scene: 'bison',
    fig: 'The bison and allotment',
  },
  {
    kicker: '6.4', title: 'The “New South”', sub: 'industry, sharecropping and Jim Crow',
    body: `
      <p class="lede">Southern boosters promised a “New South” of factories and railroads, but most Southerners still farmed someone else’s land, and the gains of Reconstruction were taken away.</p>
      <p><b>Henry Grady</b>, editor of the <i>Atlanta Constitution</i>, preached the New South in a famous speech in New York in ${M.GRADY}: Northern investment, industry, reconciliation. Some of it came: textile mills in the Carolina Piedmont, tobacco (the Dukes’ American Tobacco Company), and coal, iron and steel around Birmingham, Alabama. Southern wages stayed the lowest in the nation, and much of the capital came from the North.</p>
      <p><b>Continuity</b>: agriculture remained the South’s main work, and most Black and many white farmers were <b>sharecroppers</b> or <b>tenant farmers</b>. In the figure a family farms a landowner’s land for a share: half the cotton goes to the landowner, and the <b>crop lien</b> to the merchant who sold them seed, food and tools on credit at high interest takes most of the rest. Debt carried from year to year and tied families to the land; falling cotton prices made it worse.</p>
      <p><b>Jim Crow</b>. After 1877 white Democrats, the “Redeemers,” took back Southern governments. Laws segregated railroads, schools and public places, and new state constitutions took away Black men’s votes with <b>poll taxes</b>, <b>literacy tests</b> and <b>grandfather clauses</b>, the Mississippi Plan (1890) leading. Louisiana had ${k(M.LA_REG[0][1])} registered Black voters in ${M.LA_REG[0][0]}; after its 1898 constitution, ${k(M.LA_REG[1][1])} in ${M.LA_REG[1][0]}. In <b><i>Plessy v. Ferguson</i></b> (${M.PLESSY.y}, ${M.PLESSY.vote}) the Supreme Court upheld Louisiana’s Separate Car Act: “separate but equal” facilities did not violate the Fourteenth Amendment. Justice John Marshall Harlan dissented: “Our Constitution is color-blind.” Violence enforced the order: the Tuskegee Institute counted ${k(M.LYNCH.n)} lynchings from ${M.LYNCH.from} to ${M.LYNCH.to}, ${k(M.LYNCH.black)} of the victims Black; at Thibodaux, Louisiana (${M.THIBODAUX}) militia killed striking Black sugar workers, and in Wilmington, North Carolina (${M.WILMINGTON}) white supremacists overthrew an elected biracial government.</p>
      <p>African Americans fought back. <b>Ida B. Wells</b> exposed lynching in <i>Southern Horrors</i> (1892). New Orleans’s Comité des Citoyens organized Homer Plessy’s test case. <b>Booker T. Washington</b>, head of Tuskegee Institute, urged in his “Atlanta Compromise” speech (${M.ATLANTA}) that Black Southerners put economic progress ahead of demands for equality, accepting segregation for now, an approach others, later W. E. B. Du Bois, would reject.</p>`,
    cam: { target: [ST.south + 1.5, -0.4, 0.2], az: 0, el: 34, dist: 39 }, lit: 'field', look: {}, scene: 'south',
    fig: 'A sharecropper’s year',
  },
  {
    kicker: '6.5', title: 'Technological innovation', sub: 'steel, electricity, the telephone',
    body: `
      <p class="lede">New technology and the country’s vast resources let businesses produce goods in quantities no one had imagined.</p>
      <p><b>Steel</b> was the age’s material. Iron is brittle with carbon; steel is strong. The <b>Bessemer process</b> (Henry Bessemer’s patent, ${M.BESS.patent}; William Kelly worked out the same idea in Kentucky) blows air through molten pig iron so that the carbon burns out, making tons of steel in minutes instead of days. In the figure iron is poured into the converter, the air blast (blue) roars up through it, and the steel is poured into ingot molds. Andrew Carnegie built the Edgar Thomson Works near Pittsburgh in 1875 around it; the open-hearth furnace later took over. U.S. output rose from ${k(M.STEEL[0][1])} long tons in ${M.STEEL[0][0]} to ${(M.STEEL[3][1] / 1e6).toFixed(1)} million in ${M.STEEL[3][0]}, more than any other country. Steel made rails, bridges (the Brooklyn Bridge, 1883), skyscrapers and machines.</p>
      <table class="data">
        ${head(['year', 'invention or first', 'who'])}
        ${M.INVENT.map(e => row([e.y, e.what, e.who])).join('')}
      </table>
      <p><b>Communication</b> knit the market together: the telegraph followed the railroads, the Atlantic cable reached Europe, and Bell’s <b>telephone</b> moved from offices to homes. <b>Electricity</b> came with Thomas Edison’s laboratory at Menlo Park, his light bulb and his Pearl Street station; George Westinghouse and Nikola Tesla’s alternating current carried power farther. The railroads themselves set the country’s <b>time zones</b> in 1883.</p>
      <p>Industry used <b>natural resources</b> on a new scale: coal for steam, iron ore from Minnesota’s Mesabi Range, oil from Pennsylvania (first well 1859), copper for electric wire. <b>Refrigerated railcars</b> let Gustavus Swift ship Chicago-dressed beef nationwide. The connection to the market revolution of the early 1800s (topic 4.5): canals, steamboats and early factories had begun what steel, electricity and the national rail network now completed.</p>`,
    cam: { target: [ST.steel + 0.4, 0.8, 0], az: 26, el: 14, dist: 39 }, lit: 'converter', look: {}, scene: 'steel',
    fig: 'A Bessemer converter',
  },
  {
    kicker: '6.6', title: 'The rise of industrial capitalism', sub: 'corporations, trusts and new markets',
    body: `
      <p class="lede">Business leaders used new financial and management structures, mass marketing and a growing labor force to build giant corporations, and combined them into trusts and holding companies that concentrated wealth.</p>
      <p><b>Corporations</b> sold stock to raise capital; investment bankers like <b>J. P. Morgan</b> reorganized railroads and steel, and placed their partners on many boards (interlocking directorates). The railroads pioneered modern management: departments, accountants, managers.</p>
      <p>Two strategies of combination, in the figure:</p>
      <table class="data">
        ${head(['', 'vertical integration', 'horizontal integration'])}
        ${row(['idea', 'own every stage of production, raw material to finished product', 'buy out or merge with competitors in the same business'])}
        ${row(['example', 'Andrew Carnegie: ore mines, ore ships, railroads, coke ovens, steel mills', 'John D. Rockefeller: Standard Oil absorbs rival refineries'])}
        ${row(['result', 'lower costs, control of supply', `control of a market: about ${pct(M.STD.s0)} of refining in ${M.STD.y0}, about ${pct(M.STD.s1)} by ${M.STD.y1}`])}
      </table>
      <p>Rockefeller won railroad rebates, undersold rivals and bought them out. Then came new forms of combination: <b>pools</b> (agreements to share markets and fix prices), the <b>trust</b> (the Standard Oil Trust, ${M.STD.trust}: stockholders of many companies handed their shares to one board of trustees), and the <b>holding company</b>, a corporation that owns other corporations (New Jersey allowed them from 1889). In ${M.USSTEEL.y} Morgan bought Carnegie Steel for about $${M.USSTEEL.carnegie / 1e6} million and formed U.S. Steel, the first corporation worth more than a billion dollars. The <b>Sherman Antitrust Act</b> (${M.SHERMAN}) outlawed combinations “in restraint of trade,” but in <i>United States v. E. C. Knight</i> (${M.KNIGHT.y}, ${M.KNIGHT.vote}) the Court ruled that a company refining ${M.KNIGHT.share}% of the nation’s sugar was manufacturing, not commerce, and left it alone.</p>
      <p>Admirers called them <b>captains of industry</b>, who built industries, created jobs and gave fortunes away; critics called them <b>robber barons</b>, who crushed competitors, bribed officials and exploited workers. Smaller entrepreneurs prospered too: Levi Strauss’s riveted work pants, Eduardo Manrara’s cigar factories in Tampa, Warren Coleman’s Black-owned cotton mill in North Carolina. <b>Marketing</b> changed: brand names, advertising, department stores and mail-order catalogs.</p>
      <p>Businesses also looked <b>abroad</b> for markets and resources: sugar planters in Hawaii (Castle & Cooke), the guano mines of Navassa Island in the Caribbean, investors in Mexico and Cuba, traders in China, a step toward the expansion of 1898 (6.12).</p>`,
    cam: { target: [ST.trust, -0.8, 0.4], az: 0, el: 38, dist: 35 }, lit: 'standard', look: {}, scene: 'trust',
    fig: 'Vertical and horizontal integration',
  },
  {
    kicker: '6.7', title: 'Labor in the Gilded Age', sub: 'unions and the great strikes',
    body: `
      <p class="lede">Industrial workers gained cheaper goods and, on average, higher real wages, but faced long hours, danger, wage cuts and unemployment, and they organized and struck.</p>
      <p>Prices fell faster than wages, so <b>real wages</b> rose for many, and catalogs like Montgomery Ward’s and Sears’s brought goods to farm families. But a ten-hour day six days a week was usual, accidents were common, and in depressions (1873–1879, 1893–1897) wages were cut and millions lost work. Factories broke skilled work into simple, repeated tasks (“deskilling”). The workforce grew more diverse with immigrants and internal migrants, and <b>child labor</b> grew: the 1900 Census found ${k(M.CHILD.n)} children aged 10 to 15 at work, ${M.CHILD.pct}% of their age group.</p>
      <table class="data">
        ${head(['union', 'founded', 'who and what'])}
        ${row(['National Labor Union', '1866', 'William Sylvis; the eight-hour day; faded after 1873'])}
        ${row(['Colored National Labor Union', '1869', 'Isaac Myers; Black workers shut out of white unions'])}
        ${row(['Knights of Labor', '1869', `Terence Powderly (from 1879); skilled and unskilled, women and Black workers (not Chinese); cooperatives; about ${k(M.KNIGHTS.peak)} members in ${M.KNIGHTS.y}`])}
        ${row(['American Federation of Labor', '1886', 'Samuel Gompers; skilled crafts; “pure and simple” unionism: wages, hours, contracts'])}
        ${row(['American Railway Union', '1893', 'Eugene V. Debs; all railroad workers in one union'])}
      </table>
      <p>The great strikes, on the figure’s line, as the strikers (red) meet troops and guards (blue):</p>
      <table class="data">
        ${head(['year', 'strike', 'cause', 'outcome'])}
        ${M.STRIKES.map(s => row([s.y, s.name, s.why, s.end])).join('')}
      </table>
      <p>Haymarket was blamed on anarchists and, unfairly, on the Knights, who declined fast afterward; the AFL survived by organizing skilled workers only. Management had the upper hand: blacklists, “yellow-dog” contracts forbidding union membership, Pinkerton guards, strikebreakers, court <b>injunctions</b> (upheld in <i>In re Debs</i>, 1895), and governors and presidents who sent troops. Las Gorras Blancas’s leader Juan José Herrera also organized for the Knights in New Mexico, and the Knights organized Black sugar workers in Louisiana.</p>`,
    cam: { target: [ST.labor - 0.4, 0, -0.3], az: 0, el: 62, dist: 40 }, lit: 'strikers', look: {}, scene: 'labor',
    fig: 'Unions and strikes, 1865–1900',
  },
  {
    kicker: '6.8', title: 'Immigration and migration', sub: 'the “new” immigrants and the cities',
    body: `
      <p class="lede">Factories and cities drew immigrants from Asia and from southern and eastern Europe, and African Americans within and out of the South; they came to escape poverty, persecution and limited chances at home.</p>
      <p>In the figure each country rises by the number who came from it in each decade (the Department of Homeland Security’s counts by country of last residence). Before the 1880s most immigrants were “<b>old</b>” immigrants from northern and western Europe (blue): Irish, British, Germans, Scandinavians, largely Protestant except the Irish and many Germans. From the 1880s the “<b>new</b>” immigrants (red) came from Italy, Austria-Hungary, the Russian Empire and Greece: Catholics, Orthodox Christians and Jews, many fleeing pogroms, most poor and from farms, many intending to return home.</p>
      <table class="data">
        ${head(['', ...D.slice(0, 5)])}
        ${row(['all immigrants', ...I.total.map(n => mil(n))])}
        ${row(['old (NW Europe)', ...D.map((_, i) => mil(M.oldN(i)))])}
        ${row(['new (S & E Europe)', ...D.map((_, i) => mil(M.newN(i)))])}
        ${row(['China', ...I.china.map(k)])}
        ${row(['Canada', ...I.canada.map(k)])}
      </table>
      <p>Steamships cut the crossing to about ten days. Most landed in New York, at <b>Castle Garden</b> (${M.CASTLE[0]}–${M.CASTLE[1]}) and from ${M.ELLIS} the federal station on <b>Ellis Island</b>. Chinese came to San Francisco; Japanese to Hawaii and the West Coast from the 1880s; French Canadians to New England mill towns.</p>
      <p>Cities exploded: Chicago grew from ${k(M.CHICAGO[1870])} people in 1870 to ${k(M.CHICAGO[1900])} in 1900. Immigrants clustered in <b>ethnic neighborhoods</b>: Chinatowns in San Francisco and Seattle, Little Italys, Chicago’s “Polish Downtown,” Tacoma’s Japantown, Tampa’s Ybor City of Cuban, Spanish and Italian cigar makers. There churches and synagogues, mutual aid societies, foreign-language newspapers and saloons made a new urban culture, and labor bosses (Italian <i>padroni</i>) found work for newcomers. Black migrants moved to Southern cities and, in smaller numbers, to Northern ones and to Kansas, while rural white Americans also moved to the cities.</p>`,
    cam: { target: [ST.immig, 1.0, -1.0], az: 0, el: 44, dist: 56 }, lit: 'new', look: {}, scene: 'immig',
    fig: 'Old and new immigration',
  },
  {
    kicker: '6.9', title: 'Responses to immigration', sub: 'nativism, exclusion and assimilation',
    body: `
      <p class="lede">The new immigration set off debates over who could become American, and how: some Americans wanted the newcomers kept out, others wanted them remade, and many immigrants blended old ways with new.</p>
      <p><b>Nativism</b> struck first at the Chinese. Denis Kearney’s Workingmen’s Party of California (1877) cried “The Chinese must go!”; the <b>Page Act</b> (${M.EXCL.page}) barred Chinese women said to be immoral; and the <b>Chinese Exclusion Act</b> (${M.EXCL.y}) suspended the immigration of Chinese laborers for ${M.EXCL.years} years, the first federal law to bar a group by nationality. It was renewed by the Geary Act (${M.EXCL.geary}) and made permanent in ${M.EXCL.perm}. Chinese arrivals fell from ${k(M.CHN[2])} in the 1870s to ${k(M.CHN[4])} in the 1890s (the figure’s red bars), while Japanese immigration (blue) rose to take their place in western labor. Mobs attacked Chinese communities; at Rock Springs, Wyoming (${M.EXCL.rock}), white miners killed ${M.EXCL.rockKilled} Chinese miners.</p>
      <p>Chinese Americans fought in court. Mary and Joseph Tape won their daughter’s right to attend a San Francisco public school (<i>Tape v. Hurley</i>, 1885), and in <i>United States v. Wong Kim Ark</i> (${M.ARK.y}, ${M.ARK.vote}) the Supreme Court held that a man born in the United States to Chinese parents was a citizen by the Fourteenth Amendment. The Chinese Equal Rights League (1892) protested exclusion’s renewal.</p>
      <p>Restriction widened: the Foran Act (1885) banned bringing in laborers under contract; the Immigration Act of 1891 set up federal inspection; the anti-Catholic <b>American Protective Association</b> (1887) and the Immigration Restriction League (1894) wanted new immigrants kept out, the League by a literacy test.</p>
      <p><b>Social Darwinism</b> gave inequality a scientific gloss: Herbert Spencer’s “survival of the fittest” (1864) and William Graham Sumner’s <i>What Social Classes Owe to Each Other</i> (1883) argued that the success of those at the top was natural and inevitable, and that government help for the poor or for newcomers interfered with nature; it fed theories of racial hierarchy.</p>
      <p>Others helped immigrants adapt. <b>Settlement houses</b>, led mostly by college-educated women, settled among the poor: <b>Jane Addams</b> and Ellen Gates Starr’s <b>Hull House</b> in Chicago (${M.HULL}), Boston’s Denison House, Cleveland’s Hiram House, Lillian Wald’s Henry Street. They offered English and citizenship classes, kindergartens, clubs and baths, and pressed for laws on child labor and sanitation. Americanization was a negotiation: immigrants learned English and joined unions and parties while keeping their faiths, foods and languages at home.</p>`,
    cam: { target: [ST.chinese - 1.6, 0.0, 0], az: 0, el: 16, dist: 36 }, lit: 'excl', look: {}, scene: 'chinese',
    fig: 'Exclusion and the settlement house',
  },
  {
    kicker: '6.10', title: 'Development of the middle class', sub: 'clerks, consumers and the Gospel of Wealth',
    body: `
      <p class="lede">Big corporations needed managers, salesmen and clerks, and with more schooling and more leisure a distinctive middle class grew up in the cities and their suburbs.</p>
      <p><b>White-collar work</b> multiplied in offices like the figure’s tower (Chicago’s ten-story Home Insurance Building, 1885, is often called the first skyscraper). Typewriters and telephones opened office jobs to women, as typists, clerks and telephone operators, and department stores hired women as sales clerks. <b>Education</b> grew: high schools spread, land-grant colleges under the Morrill Acts (1862; the 1890 act funded Black land-grant colleges), historically Black colleges and universities, and women’s colleges like Vassar, Smith and Wellesley. College students rose from ${k(M.COLLEGE[0][1])} in ${M.COLLEGE[0][0]} to ${k(M.COLLEGE[1][1])} in ${M.COLLEGE[1][0]}.</p>
      <p>The middle class lived a new <b>consumer culture</b>: department stores (Marshall Field in Chicago, Macy’s, Wanamaker’s), mail-order catalogs, brand names. Electric <b>streetcars</b> (from 1888) carried them from <b>streetcar suburbs</b> of single-family houses to downtown, the city sorting itself by class. With more <b>leisure time</b> came spectator sports (baseball’s National League, 1876; basketball, invented at a YMCA school in 1891), vaudeville, amusement parks like Coney Island, and the 1893 World’s Columbian Exposition in Chicago. Horatio Alger’s novels (<i>Ragged Dick</i>, 1868) told boys that hard work and luck could lift them up.</p>
      <p>The <b>Gospel of Wealth</b>. In “Wealth” (1889), Andrew Carnegie argued that the rich had a moral duty to use their fortunes, in their lifetimes, to improve society: “The man who dies thus rich dies disgraced.” He gave libraries (the figure’s), concert halls and universities; Rockefeller funded the University of Chicago and schools in the South; Washington Duke funded Trinity College (later Duke); Biddy Mason, born enslaved, gave to Black Los Angeles. Russell Conwell’s lecture “Acres of Diamonds,” delivered more than ${k(M.CONWELL)} times, told audiences it was their duty to get rich. The Gospel of Wealth differed from Social Darwinism (6.9): both defended great fortunes, but Carnegie said the wealthy owed the public their help, through philanthropy, not government.</p>`,
    cam: { target: [ST.city, -0.3, 0.2], az: 0, el: 24, dist: 32 }, lit: 'streetcar', look: {}, scene: 'city',
    fig: 'A streetcar city',
  },
  {
    kicker: '6.11', title: 'Reform in the Gilded Age', sub: 'utopians, the Social Gospel and women reformers',
    body: `
      <p class="lede">Critics of industrial capitalism, from agrarians and socialists to ministers and novelists, offered other visions of a good society, and women led much of the reform.</p>
      <p>Journalist <b>Jacob Riis</b> photographed New York’s tenements by magnesium flash for <i>How the Other Half Lives</i> (${M.RIIS.y}): “To-day three-fourths of its people live in the tenements.” The figure is the typical “dumbbell” tenement of the 1879 law, narrowed in the middle so that neighbors’ notches formed an air shaft that gave the inner rooms little light or air; ${M.TEN.apts} apartments to a floor, here ${M.TEN.floors} floors of families. New York’s Tenement House Act of 1901 later required better light, air and toilets.</p>
      <table class="data">
        ${head(['critic', 'work', 'vision'])}
        ${row(['Henry George', '<i>Progress and Poverty</i>, 1879', 'a single tax on land values to end poverty amid progress'])}
        ${row(['Edward Bellamy', '<i>Looking Backward</i>, 1888', 'a utopian novel of a cooperative, nationalized America in 2000'])}
        ${row(['Washington Gladden', '<i>Applied Christianity</i>, 1887', 'the <b>Social Gospel</b>: Christians must reform society, support labor'])}
        ${row(['Charles Sheldon', '<i>In His Steps</i>, 1896', '“What would Jesus do?”: a novel of the Social Gospel'])}
        ${row(['Eugene V. Debs, Reverdy Ransom', 'socialism, 1890s', 'public ownership; Ransom urged it on Black workers shut out by unions'])}
      </table>
      <p>Agrarians (6.13) wanted government to control railroads and money. The Social Gospel, the Salvation Army and the YMCA brought religion to the cities’ poor.</p>
      <p><b>Women</b> sought greater equality by joining voluntary organizations, going to college and promoting reform. The <b>Woman’s Christian Temperance Union</b> (1874), led from 1879 by <b>Frances Willard</b>, became the largest women’s organization, campaigning against alcohol and for the vote, the eight-hour day and an end to child labor. The two suffrage groups split over the Fifteenth Amendment merged in 1890 as the <b>National American Woman Suffrage Association</b>; Wyoming (a territory in 1869, a state in 1890), Colorado, Utah and Idaho gave women the vote by 1896. Black clubwomen formed the <b>National Association of Colored Women</b> (1896) under Mary Church Terrell, campaigning against lynching with Ida B. Wells. Florence Kelley exposed child labor (<i>Our Toiling Children</i>, 1889). Settlement houses (6.9) trained a generation of women reformers. Later, Zitkála-Šá, sent to boarding schools as a girl, would argue for Native pride and rights. Many of these campaigns became the Progressive movement after 1900.</p>`,
    cam: { target: [ST.tenement + 0.3, 0.2, 0.6], az: 32, el: 24, dist: 30 }, lit: 'tenement', look: {}, scene: 'tenement',
    fig: 'A dumbbell tenement, cut away',
  },
  {
    kicker: '6.12', title: 'Controversies over the role of government', sub: 'laissez-faire, regulation and markets abroad',
    body: `
      <p class="lede">Many argued that laissez-faire and competition made the economy grow and that government should stay out, even in hard times; yet government aided business at home and increasingly helped it reach markets abroad.</p>
      <p><b>Laissez-faire</b>: let business alone. Social Darwinists and many economists held that competition, not regulation, produced long-run growth. When Congress voted seed for drought-stricken Texas farmers, President <b>Grover Cleveland</b> vetoed it (1887): “though the people support the Government the Government should not support the people.” In the depression of the 1890s, Cleveland refused relief; Coxey’s Army of the unemployed marched on Washington (1894) and its leaders were arrested for walking on the Capitol lawn.</p>
      <p>Yet government was not hands-off. It gave railroads land, kept <b>tariffs</b> high to protect industry (the McKinley Tariff, 1890), used troops and injunctions against strikes, and maintained the gold standard. Regulation came slowly and the courts limited it, as the figure’s line shows (ink pegs):</p>
      <table class="data">
        ${head(['year', 'law or case', 'what it did'])}
        ${row(['1877', '<i>Munn v. Illinois</i>', 'states may regulate businesses “affected with a public interest” (grain elevators)'])}
        ${row(['1886', '<i>Wabash v. Illinois</i>', 'states may not set rates on interstate railroads: only Congress'])}
        ${row(['1887', 'Interstate Commerce Act', 'rates must be “reasonable and just”; created the ICC, a weak regulator at first'])}
        ${row(['1890', 'Sherman Antitrust Act', 'outlawed combinations in restraint of trade; in the 1890s used more against unions than trusts'])}
        ${row(['1895', '<i>E. C. Knight</i>; <i>Pollock</i>; <i>In re Debs</i>', 'manufacturing not commerce; income tax struck down; strike injunctions upheld'])}
      </table>
      <p><b>Looking abroad</b> (red pegs). Secretary of State William Seward bought <b>Alaska</b> from Russia in ${M.ALASKA.y} for $${M.ALASKA.price / 1e6} million, about ${M.ALASKA.perAcre} cents an acre (“Seward’s Folly” to critics), and the United States claimed the Midway Islands. Policymakers sought markets and resources in the Pacific Rim, Asia and Latin America: coaling stations for steamships (Pago Pago in Samoa, 1878), the first Pan-American Conference (1889), and a modern steel navy, urged by Alfred Thayer Mahan’s <i>The Influence of Sea Power upon History</i> (1890). In <b>Hawaii</b> American sugar planters gained duty-free trade (1875) and a naval base at Pearl Harbor (1887); in ${M.HAWAII.coup} they overthrew Queen Liliʻuokalani. Cleveland refused to annex the islands, but Congress did by joint resolution on July 7, ${M.HAWAII.y}, in the middle of the war with Spain.</p>`,
    cam: { target: [ST.world - 1.0, 0, 1.8], az: 0, el: 50, dist: 68 }, lit: 'govtl', look: {}, scene: 'world',
    fig: 'Laws at home, interests abroad',
  },
  {
    kicker: '6.13', title: 'Politics in the Gilded Age', sub: 'parties, machines, Populists and the election of 1896',
    body: `
      <p class="lede">The two parties fought close elections over the memory of the Civil War, tariffs and money, while reformers charged that greed had corrupted government at every level, and angry farmers built a third party.</p>
      <p><b>Republicans</b> “waved the bloody shirt,” reminding Union veterans who had started the war, and stood for high tariffs and sound money; their base was the Northeast and Midwest. <b>Democrats</b> held the “Solid South” and the immigrant cities and favored lower tariffs. Turnout was high, around 80% of eligible voters, and the margins were narrow: in 1876 and 1888 the winner lost the popular vote.</p>
      <p><b>Corruption</b>. Grant’s administration had the Crédit Mobilier and Whiskey Ring scandals. The <b>spoils system</b> rewarded party workers with federal jobs until a disappointed office seeker shot President Garfield in 1881; the <b>Pendleton Act</b> (1883) began a merit-based civil service with exams. In the cities, <b>political machines</b> thrived where power was unequally shared: “Boss” William Tweed’s Tammany Hall in New York (exposed in 1871) and George Washington Plunkitt’s “honest graft” traded jobs, food, coal and help with the law for immigrants’ and the poor’s votes, and lined the bosses’ pockets.</p>
      <p><b>Money</b>. Farmers in debt wanted inflation; creditors wanted gold. The Coinage Act of 1873 ended the coining of silver (“the Crime of ’73”); the Bland–Allison (1878) and Sherman Silver Purchase (1890) Acts bought some back, until Cleveland had the Sherman Act repealed in the Panic of 1893. <b>Free silver</b> meant coining all silver offered at 16 ounces to one of gold, when in the 1896 market an ounce of gold ($${M.GOLD}) bought about ${Math.round(M.MARKET_RATIO)} ounces of silver: the figure’s balance tips at 16 and only levels near ${Math.round(M.MARKET_RATIO)}. More money would have meant higher crop prices and cheaper debts.</p>
      <p>The <b>People’s (Populist) Party</b> grew from the Farmers’ Alliances. Its <b>Omaha Platform</b> (July 4, 1892) demanded free silver, a graduated income tax, government ownership of railroads, telegraphs and telephones, direct election of senators, postal savings banks and a shorter workday. James B. Weaver won ${k(M.WEAVER.votes)} votes (${M.WEAVER.pct}%) and ${M.WEAVER.ev} electoral votes in ${M.WEAVER.y}. In 1896 the Democrats nominated <b>William Jennings Bryan</b> on free silver after his “Cross of Gold” speech (“you shall not crucify mankind upon a cross of gold”), and the Populists endorsed him too. Republican <b>William McKinley</b>, with Mark Hanna’s money and the votes of the industrial cities, won ${M.E96.mPct}% to ${M.E96.bPct}%, ${M.evOf('M')} electoral votes to ${M.evOf('B')}. The Populists faded, but many of their demands became law in the Progressive Era: the income tax (16th Amendment) and direct election of senators (17th).</p>`,
    cam: { target: [ST.vote, 0.4, 3.7], az: 0, el: 40, dist: 59 }, lit: 'bryan', look: {}, scene: 'vote',
    fig: 'The election of 1896',
  },
  {
    kicker: '6.14', title: 'Continuity and change in Period 6', sub: 'how much did industrialization change America?',
    body: `
      <p class="lede">The skill for the period is argumentation: to what extent did industrialization bring change from 1865 to 1898? The figure runs the period on one line; the answer is “a great deal, but not for everyone, and not everything.”</p>
      <table class="data">
        ${head(['', 'change', 'continuity'])}
        ${row(['economy', 'national market, steel and oil, corporations and trusts; the U.S. the leading industrial power', 'boom and bust: panics in 1873 and 1893; most Southerners still farm cotton'])}
        ${row(['the West', 'railroads, mines, ranches, farms; the 1890 Census finds no frontier line', 'conquest and broken treaties, as since colonial times; American Indians keep their identities'])}
        ${row(['labor', 'national unions, mass strikes', 'employers and government usually win; long hours, low pay'])}
        ${row(['society', 'new immigrants, big cities, a middle class, women in college and reform', 'nativism (as in the 1850s); Jim Crow continues white supremacy after slavery'])}
        ${row(['politics', 'civil service, the first federal regulation, a farmers’ party', 'parties divided by the Civil War; courts protect property; limited government'])}
      </table>
      <p>A strong argument corroborates, qualifies or modifies a claim with evidence. For example: <i>industrialization transformed how Americans worked and lived</i>, as the railroad network (from about ${k(M.TRACK[0][1])} to ${k(M.TRACK[4][1])} miles), steel output and urban growth (from ${M.URBAN[1870]}% to ${M.URBAN[1900]}% urban) show; <i>qualify it</i>: the South stayed agricultural and poor, and for Black Southerners segregation and disfranchisement made the 1890s worse than the 1870s. Or argue that <b>reform did little by 1898</b> (the Pendleton Act covered a small share of jobs; the ICC and the Sherman Act were weak; strikes were broken), and qualify that with the settlement houses, the WCTU, philanthropy and the Populist ideas later made law.</p>
      <p>Connections across periods: the market revolution (Period 4) and Manifest Destiny lead into this one; the Gilded Age’s problems set the Progressive Era’s agenda and its push into the Pacific led to the war of 1898 and empire (Period 7).</p>`,
    cam: { target: [ST.time - 1.2, 0, -0.2], az: 0, el: 60, dist: 50 }, lit: 'events', look: {}, scene: 'time',
    fig: 'Period 6 on one line',
  },
];

export const PLATES = {
  usmap: { text: 'The United States as paper relief; Canada and Mexico set lower. The territories of the West became states through the period: Colorado 1876; the Dakotas, Montana and Washington 1889; Idaho and Wyoming 1890; Utah 1896.', facts: s => [['year', yr(M.railYear(M.T(s, 'rail')))]] },
  transcon: { text: 'The first transcontinental railroad: the Union Pacific west from Omaha, the Central Pacific east from Sacramento, joined at Promontory Summit, Utah Territory, on May 10, 1869, with a golden spike. Both were paid in land grants and federal loans by the mile.', facts: () => [['Union Pacific', `${k(M.TRANSCON.up)} miles`], ['Central Pacific', `${k(M.TRANSCON.cp)} miles`], ['Chinese workers (CP)', `${k(M.TRANSCON.chinese[0])}–${k(M.TRANSCON.chinese[1])}+`]] },
  network: { text: 'More transcontinentals followed: the Northern Pacific and Southern Pacific (1883), the Santa Fe (linked 1881), and James J. Hill’s Great Northern (1893), built without federal land grants. The figure draws each from where its building began.', facts: s => M.LINES.map(L => [L.name, `${L.y0}–${Math.floor(L.y1)}`]) },
  east: { text: 'The railroads of 1865, simplified to their trunk lines: dense in the Northeast and Midwest, thinner in the South (and damaged by the war), almost none west of Missouri.', facts: () => [['miles, 1865', `about ${k(M.TRACK[0][1])}`], ['miles, 1900', k(M.TRACK[4][1])]] },
  trains: { text: 'Once the lines met, the trip from the Missouri to California took about a week instead of months by wagon.', facts: () => [] },
  trails: { text: 'Cattle trails from Texas north to the railheads in Kansas and beyond, about 1866 to the late 1880s; herds were shipped from cow towns to Chicago’s packinghouses. Barbed wire, settlement, overgrazing and the winter of 1886–87 ended the open range.', facts: () => M.TRAILS.map(t => [t.name, `to ${t.to}`]) },
  mines: { text: 'Mining strikes drew rushes and boomtowns; big companies soon took over with stamp mills and deep shafts. Nicodemus, Kansas, was founded by Black settlers in 1877.', facts: () => M.MINES.map(m => [m.town, `${m.ore}, ${m.y}`]) },
  herd: { text: 'The bison on a log scale (each line ten times the one below). The red bar is the range of estimates for the herd before the collapse; the dot is Hornaday’s 1889 count. The years between were not counted, so the curve between is drawn smooth, steepest in the shaded hide-hunting years.', facts: s => [['year', yr(M.bisonYear(M.T(s, 'bison')))], ['before', '30–60 million (estimates)'], ['1889', `about 1,000 (${k(M.BISON.left)} counted)`]] },
  bisonherd: { text: 'One figure for each million bison. The count between the known ends is schematic.', facts: () => [] },
  reserve: { text: 'A reservation divided under the Dawes Act: land held in common cut into family allotments, the rest sold as “surplus,” and many allotments later sold or lost. The red that remains is the share still Indian-held by 1934.', facts: s => [['year', yr(M.dawesYear(M.T(s, 'bison')))], ['still Indian-held', pct(M.dawesKeep(M.T(s, 'bison')))], ['1887', mil(M.DAWES.acres0) + ' acres'], ['1934', mil(M.DAWES.acres1) + ' acres'], ['head of family', `${M.DAWES.head} acres`], ['single adult', `${M.DAWES.single} acres`]] },
  settlers: { text: 'Land sold to white settlers and speculators, from the “surplus” and from allotments sold after the trust period, or lost to taxes and fraud.', facts: () => [] },
  field: { text: 'A sharecropper’s cotton field. The figure’s year is illustrative: half the crop to the landowner, then the lien to the merchant takes the rest.', facts: () => [['bales (figure)', `${M.CROP.bales}`], ['landowner’s share', pct(M.CROP.owner)], ['to the merchant', `${M.CROP.lien}`]] },
  cabin: { text: 'The sharecropper’s cabin, often the landowner’s too. Black families and, increasingly, poor white families farmed this way.', facts: () => [] },
  planter: { text: 'The landowner supplied land, a cabin and often mules, and took half the crop or more.', facts: () => [] },
  store: { text: 'The furnishing merchant sold on credit against the coming crop (the crop lien), at high prices and interest, and could tell the farmer what to plant: cotton.', facts: () => [] },
  mill: { text: 'The New South’s industry: Piedmont textile mills, tobacco factories, Birmingham iron and steel. Low wages, long hours, child labor; most mill jobs were for white workers.', facts: () => [['Grady’s speech', `${M.GRADY}`]] },
  coach: { text: 'Louisiana’s Separate Car Act (1890) required “equal but separate” railroad cars. Homer Plessy, arrested in 1892 in a test case, lost in the Supreme Court in 1896, 7–1.', facts: () => [['decided', `${M.PLESSY.y}`], ['vote', M.PLESSY.vote]] },
  vote: { text: 'Registered Black voters in Louisiana: after the 1898 constitution’s poll tax, literacy test and grandfather clause (which exempted men whose fathers or grandfathers could vote before 1867), almost none remained.', facts: () => M.LA_REG.map(([y, n]) => [y, k(n)]) },
  converter: { text: 'A Bessemer converter, cut away. Air forced up through molten pig iron burns out carbon and impurities; the reaction’s own heat keeps the metal molten. The vessel tilts on its trunnions to take iron and pour steel.', facts: s => [['now', M.bessStep(M.T(s, 'steel'))], ['patent', `${M.BESS.patent}`]] },
  ladle: { text: 'A ladle brings molten pig iron from the blast furnace; the steel is poured into molds to cool as ingots, then rolled into rails and beams.', facts: () => [] },
  output: { text: 'U.S. steel output, long tons a year (American Iron and Steel Association).', facts: () => M.STEEL.map(([y, t]) => [y, `${(t / 1e6).toFixed(2)} million`]) },
  vertical: { text: 'Vertical integration: Carnegie Steel came to own its ore (Lake Superior), the ships and railroad that carried it, Henry Clay Frick’s coke ovens, and the mills, so no supplier could squeeze it.', facts: () => M.CHAIN.map((c, i) => [`stage ${i + 1}`, c]) },
  standard: { text: 'Horizontal integration: Standard Oil (founded 1870) took over rival refineries with railroad rebates, price cutting and buyouts, then organized them as a trust (1882).', facts: s => { const y = M.stdYear(M.T(s, 'trust')); return [['year', yr(y)], ['share of U.S. refining', pct(M.stdShare(y))]]; } },
  rivals: { text: 'Independent refineries: bought out, or undersold until they sold.', facts: () => [] },
  tl: { text: 'Labor, 1865–1900: union lifetimes as bars behind, the year strip in front, the year moving as a red line.', facts: s => [['year', yr(M.laborYear(M.T(s, 'labor')))]] },
  unions: { text: 'Unions of the period, from the National Labor Union to the American Railway Union.', facts: () => M.UNIONS.map(u => [u.name, `${u.a}`]) },
  strikers: { text: 'The great strikes, each in its year.', facts: () => M.STRIKES.map(s => [`${s.y}`, s.name]) },
  troops: { text: 'State militia (the National Guard), federal troops and private Pinkerton guards broke most of the great strikes.', facts: () => [] },
  atl: { text: 'Europe and North America across the Atlantic. Countries rise by the number of immigrants from them in each decade (today’s borders: Poland, then divided, is drawn with the Russian Empire).', facts: s => { const d = Math.min(4, Math.floor(M.immD(M.T(s, 'immig')))); return [['decade', D[d]], ['all immigrants', k(I.total[d])]]; } },
  old: { text: '“Old” immigrants: northern and western Europe.', facts: s => { const d = Math.min(4, Math.floor(M.immD(M.T(s, 'immig')))); return [['decade', D[d]], ['Ireland', k(I.ireland[d])], ['United Kingdom', k(I.uk[d])], ['Germany', k(I.germany[d])], ['Scandinavia', k(I.scand[d])]]; } },
  new: { text: '“New” immigrants: southern and eastern Europe.', facts: s => { const d = Math.min(4, Math.floor(M.immD(M.T(s, 'immig')))); return [['decade', D[d]], ['Italy', k(I.italy[d])], ['Austria-Hungary', k(I.ah[d])], ['Russian Empire and Poland', k(I.russia[d])], ['Greece, Portugal, Spain, Romania', k(I.south[d])]]; } },
  ships: { text: 'Steamship lines from Europe’s emigrant ports to New York (simplified: Scandinavians often sailed via Liverpool, Austro-Hungarians via Bremen, Russians via Hamburg). Each ship’s size follows its ports’ numbers.', facts: () => [] },
  ellis: { text: 'Ellis Island, New York Harbor: the federal immigration station from 1892, after New York State’s Castle Garden.', facts: () => [['opened', `${M.ELLIS}`]] },
  decades: { text: 'Immigrants by decade: old (blue) and new (red), millions. The new pass the old in the 1890s and far outnumber them in the 1900s.', facts: () => D.map((d, i) => [d, `${mil(M.oldN(i))} old, ${mil(M.newN(i))} new`]) },
  asia: { text: 'Immigrants from China (red) and Japan (blue), by decade (DHS).', facts: () => M.CHN_DEC.map((d, i) => [d, `${k(M.CHN[i])} · ${k(M.JPN[i])}`]) },
  excl: { text: 'The Chinese Exclusion Act, May 1882: no Chinese laborers for ten years; Chinese immigrants barred from citizenship. Renewed 1892, permanent 1902, repealed 1943.', facts: () => [['passed', `${M.EXCL.y}`], ['renewed', `${M.EXCL.geary}`], ['permanent', `${M.EXCL.perm}`]] },
  hull: { text: 'Hull House, Chicago, opened by Jane Addams and Ellen Gates Starr in 1889 in an old mansion among immigrant neighborhoods: English and citizenship classes, a kindergarten, clubs, a gym, a public bath; its residents studied the neighborhood and pushed for laws.', facts: () => [['opened', `${M.HULL}`]] },
  newcomers: { text: 'Neighbors coming and going: classes, clubs and help.', facts: () => [] },
  tower: { text: 'An office tower of ten floors, like the Home Insurance Building (1885), whose steel frame carried its walls: offices for managers, salesmen and clerks.', facts: () => [] },
  store2: { text: 'A department store: many goods under one roof at fixed prices, sold by women clerks to middle-class women shoppers.', facts: () => [] },
  library: { text: 'A free public library, the kind Carnegie gave to towns across the country from 1889: philanthropy as the Gospel of Wealth prescribed.', facts: () => [] },
  suburb: { text: 'Single-family houses in a streetcar suburb, away from the factories and tenements.', facts: () => [] },
  streetcar: { text: 'The electric streetcar (Frank Sprague’s Richmond line, 1888): a nickel ride from suburb to downtown.', facts: s => [['now', M.cityStep(M.T(s, 'city'))]] },
  tenement: { text: 'A dumbbell tenement, cut away: front and rear apartments on each floor, the middle pinched in so that it and its neighbor leave an air shaft. Built by the thousands on New York’s 25-by-100-foot lots after 1879.', facts: s => [['residents (figure)', `${M.tenN(M.T(s, 'tenement'))}`], ['apartments a floor', `${M.TEN.apts}`]] },
  shaft: { text: 'The next tenement: its notch and this one’s make the air shaft, dark and foul in practice, and a fire chimney.', facts: () => [] },
  families: { text: 'A family of five to an apartment in the figure; many took in boarders, and many did piecework at home.', facts: () => [['people (figure)', `${M.TEN_PEOPLE}`]] },
  riis: { text: 'Jacob Riis, a Danish immigrant and police reporter, lit dark rooms with magnesium flash powder; his book moved readers, among them Theodore Roosevelt.', facts: () => [['book', `${M.RIIS.y}`]] },
  globe: { text: 'The Pacific and the Americas, where U.S. business and policymakers looked for markets, coaling stations and resources.', facts: s => [['year', yr(M.govYear(M.T(s, 'world')))]] },
  alaska: { text: 'Alaska, bought from Russia in 1867 for $7.2 million, about 2 cents an acre.', facts: () => [['bought', `${M.ALASKA.y}`], ['price', `$${M.ALASKA.price / 1e6} million`]] },
  hawaii: { text: 'Hawaii: an independent kingdom (blue); after the 1893 overthrow of Queen Liliʻuokalani by American planters, a republic (dark, 1894); annexed by joint resolution in 1898 (red).', facts: s => [['year', yr(M.govYear(M.T(s, 'world')))]] },
  routes: { text: 'Steamship lanes: San Francisco to Honolulu and on to Japan and China; New York to the Caribbean and the Isthmus of Panama.', facts: () => [] },
  govtl: { text: 'Laws, cases and acquisitions, 1865–1898: at home (ink) and abroad (red), each peg rising in its year.', facts: s => { const e = M.latest(M.GOV, M.govYear(M.T(s, 'world'))); return e ? [['latest', `${Math.floor(e.y)}: ${e.what}`]] : []; } },
  usvote: { text: 'The election of 1896 by state; territories (no electoral votes) in gray.', facts: () => [['McKinley', `${M.E96.mPct}%, ${M.evOf('M')} electoral votes`], ['Bryan', `${M.E96.bPct}%, ${M.evOf('B')} electoral votes`], ['turnout', `${M.E96.turnout}%`]] },
  bryan: { text: 'States carried by Bryan, the Democratic and Populist candidate: the South, the Plains and the mountain West, the farm and silver-mining states.', facts: () => [['electoral votes', `${M.evOf('B')}`]] },
  mckinley: { text: 'States carried by McKinley: the industrial Northeast and Midwest, and the Pacific coast (California split 8–1, Kentucky 12–1).', facts: () => [['electoral votes', `${M.evOf('M')}`]] },
  ev: { text: 'Electoral votes as the states fill in, west to east; 224 of 447 to win.', facts: () => [['McKinley', `${M.evOf('M')}`], ['Bryan', `${M.evOf('B')}`]] },
  scale: { text: 'One ounce of gold (blue) against ounces of silver (red). Free silver would have coined silver at 16 to 1; in the 1896 market an ounce of gold was worth about 31 of silver, so 16:1 meant cheaper money: inflation.', facts: s => { const v = LIVEoz(s); return [['silver on the scale', `${v} oz`], ['gold, an ounce', `$${M.GOLD}`], ['silver, an ounce (1896)', `$${M.SILVER96}`], ['market ratio', `about ${Math.round(M.MARKET_RATIO)} : 1`]]; } },
  period: { text: 'Period 6 on one line, in five rows; the two long depressions shaded.', facts: s => [['year', yr(M.tlYear(M.T(s, 'time')))]] },
  events: { text: 'The period’s turning points, rising as the year passes.', facts: s => { const e = M.latest(M.EVENTS, M.tlYear(M.T(s, 'time'))); return e ? [['latest', `${Math.floor(e.y)}: ${e.what}`]] : []; } },
};
function LIVEoz(s) { return Math.round(M.sweep(M.T(s, 'vote'), 0, 34, M.VRUN.run)); }
