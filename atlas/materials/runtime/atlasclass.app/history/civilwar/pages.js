// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const { T } = M;
const n = x => Math.round(x).toLocaleString('en-US');
const Y = k => M.yr(T[k]), Dd = k => M.day(T[k]);
const mil = x => `${+(x / 1e6).toFixed(1)} million`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const stName = { VA: 'Virginia', NC: 'North Carolina', SC: 'South Carolina', GA: 'Georgia', AL: 'Alabama', FL: 'Florida', MS: 'Mississippi', AR: 'Arkansas', LA: 'Louisiana', TX: 'Texas', TN: 'Tennessee' };
const NA = ST.na, SX = ST.war + 1.9;   // the South map's centre (its crop sits east of the full map's centre)

export const PAGES = [
  {
    kicker: 'Period 5', title: 'Civil War and Reconstruction', sub: '1844–1877',
    body: `
      <p class="lede">In 1844 the United States ended at the Rocky Mountains. Nine years later it reached the Pacific, and the new land reopened the question the Missouri Compromise had settled in 1820: would slavery go west?</p>
      <p>That question broke the parties, then the Union. Eleven slave states seceded and fought four years for a slaveholding republic; the Union’s victory ended both slavery and secession. Twelve years of <b>Reconstruction</b> then rewrote the Constitution to make the freed people citizens and voters, before Northern resolve faded and white Southern Democrats took back power.</p>
      <p>The period grows out of the one before it: the market revolution, which tied the North’s farms to its factories and the South’s plantations to cotton markets abroad; the Second Great Awakening’s reform movements, abolition above all; and the <b>Second Party System</b> of Whigs and Democrats, two national parties that had kept slavery off the agenda. Period 5 ends in ${Y('hayes')}, when the last federal troops left Southern statehouses.</p>
      ${tbl(['years', 'what happened'], [
        [`${Y('texas')}–${M.yr(M.ACQ[3].when)}`, 'expansion: Texas, Oregon, the Mexican Cession, the Gadsden Purchase'],
        [`${Y('compromise')}–${Y('election')}`, 'compromises over slavery in the territories fail; the parties split by section'],
        [`${Y('sumter')}–${Y('appomattox')}`, 'the Civil War; emancipation'],
        [`${Y('appomattox')}–${Y('hayes')}`, 'Reconstruction: three amendments, Black citizenship and office-holding, then retreat'],
      ])}
      <p>The figure runs the whole period on one map. The United States of 1844 is gray; red rises where it grows. Blue is the Confederacy, rising as each state secedes. As Union armies take it, it turns to small red tiles, the land the Union held, which return to the map of the nation as each state is readmitted.</p>`,
    cam: { target: [NA - 1.0, 0, 0.4], az: 0, el: 56, dist: 72 }, lit: 'csa1', look: { cover: 1 }, scene: 'cover',
    fig: 'The United States, 1844–1877',
  },
  {
    kicker: '5.2', title: 'Manifest Destiny', sub: 'expansion to the Pacific',
    body: `
      <p class="lede">In ${Y('texas')} the <i>Democratic Review</i>, edited by John L. O’Sullivan, called it “our manifest destiny to overspread the continent allotted by Providence for the free development of our yearly multiplying millions.”</p>
      <p><b>Manifest Destiny</b> held that the superiority of American institutions, and to many of its advocates the superiority of white Americans, gave the United States the right and the duty to expand to the Pacific. Behind it lay hard interests: land for farmers and planters, gold and other minerals, and Pacific ports for the trade with Asia. Expansion meant competition and often violence with Mexico, with Britain, and with the American Indians who held the land.</p>
      <p>James K. Polk won the presidency in ${Y('polk')} on annexing Texas and taking all of Oregon. Texas, independent since 1836, came in by joint resolution of Congress in ${Y('texas')}; Oregon, held jointly with Britain, was split at the 49th parallel by treaty in ${Y('oregon')}, short of the “Fifty-four forty” the expansionists had demanded. The war with Mexico (5.3) brought the Southwest.</p>
      ${tbl(['acquisition', 'year', 'area', 'how'], M.ACQ.map(a => [a.name, M.yr(a.when), M.sq(a.area), `${a.how}${a.price ? `, ${M.money(a.price)}` : ''}`]))}
      <p>Settlers followed. Families took the <b>Oregon Trail</b> to the Willamette Valley; the <b>Mormons</b>, led by Brigham Young, sought religious refuge by the Great Salt Lake in ${Y('mormons')}. Gold found at Sutter’s Mill in ${Y('gold')} brought the <b>Gold Rush</b>: California counted ${n(M.CA.pop1850)} people in the 1850 census and became a state that year. Chinese immigrants came too, and met discrimination (in <i>People v. Hall</i>, 1854, California’s court barred them from testifying against white people). California’s Native population fell from about ${n(M.CA.nativeBefore)} to about ${n(M.CA.native1870)} by 1870, from disease, starvation and killing.</p>
      <p>Expansion reached across the Pacific: the Treaty of Wangxia (1844) opened Chinese ports to American trade, and Commodore Perry’s squadron forced open Japan (Treaty of Kanagawa, 1854). During the Civil War, Congress boosted westward migration with the <b>Homestead Act</b> (${Y('homestead')}: 160 acres free to a settler who farmed it five years) and the <b>Pacific Railway Act</b> (${Y('pacificRailway')}), whose transcontinental railroad was finished in ${Y('railroad')}. On the plains, treaties such as Fort Laramie (1851) pushed tribes onto reservations, and soldiers and militia met resistance with force: at <b>Sand Creek</b>, Colorado, in 1864, militia killed well over a hundred Cheyenne and Arapaho, most of them women, children and old people.</p>`,
    cam: { target: [NA - 2.2, 0, -0.4], az: 0, el: 58, dist: 74 }, lit: 'mc', look: { grow: 1 }, scene: 'grow',
    fig: 'The nation reaches the Pacific',
  },
  {
    kicker: '5.3', title: 'The Mexican–American War', sub: '1846–1848',
    body: `
      <p class="lede">Annexing Texas brought a border dispute with it: Texas claimed the Rio Grande, Mexico the Nueces River, a hundred miles or more to the north. Polk wanted far more, California and New Mexico, and offered to buy them; Mexico refused even to receive his envoy, John Slidell.</p>
      <p>Polk ordered General Zachary Taylor’s army to the Rio Grande. When Mexican cavalry attacked a patrol in the disputed strip (the Thornton Affair, ${Dd('thornton')}), Polk told Congress that Mexico had shed American blood on American soil. Congress declared war on ${Dd('warDeclared')}.</p>
      <p>The figure follows the campaigns. Taylor won at Palo Alto, took Monterrey and held at Buena Vista. Stephen Kearny marched from Fort Leavenworth to take Santa Fe, then on to California, where American settlers had raised the Bear Flag and the navy held the ports. Winfield Scott landed at Veracruz in March 1847 and fought his way inland to take Mexico City in September.</p>
      <p>At home the war divided the country. Whigs, abolitionists and many Northerners saw a war to spread slavery: congressman Abraham Lincoln’s <b>Spot Resolutions</b> demanded to know the spot where American blood had been shed; Henry David Thoreau went to jail rather than pay a tax that supported it and wrote “Civil Disobedience”; Frederick Douglass condemned it in the <i>North Star</i>. In ${Y('wilmot')} the <b>Wilmot Proviso</b> proposed to bar slavery from any land won from Mexico. It passed the House and failed in the Senate, again and again, and split both parties along sectional lines.</p>
      <p>The <b>Treaty of Guadalupe Hidalgo</b> (${Dd('guadalupe')}) set the border on the Rio Grande and ceded California and the Southwest for ${M.money(M.ACQ[2].price)}, with the US taking on up to ${M.money(M.CLAIMS)} of its citizens’ claims against Mexico. Mexicans in the ceded land were promised citizenship and their property, but many Californios and Tejanos lost their land to Anglo claimants and courts; Juan Cortina’s 1859 revolt in South Texas listed their grievances. American Indians in the Southwest now faced the US Army.</p>
      ${tbl(['US forces', ''], [['served', n(M.MEX_WAR.served)], ['killed in battle', n(M.MEX_WAR.battle)], ['other deaths, mostly disease', n(M.MEX_WAR.other)]])}
      <p>The war trained the officers who would lead both sides in 1861, Grant and Lee among them, and its prize reopened the question of slavery in the territories.</p>`,
    cam: { target: [NA - 4.2, 0, 2.4], az: 0, el: 60, dist: 50 }, lit: 'occ', look: { mex: 1 }, scene: 'mex',
    fig: 'The war with Mexico, 1846–1848',
  },
  {
    kicker: '5.4', title: 'The Compromise of 1850', sub: 'California, and a new Fugitive Slave Act',
    body: `
      <p class="lede">The Mexican Cession forced the question every party had dodged: could slavery go into the new territories, and who decided?</p>
      ${tbl(['position', 'held by', 'answer'], [
        ['Wilmot Proviso, free soil', 'most Northern Whigs and many Northern Democrats; the Free Soil Party (1848)', 'Congress must bar slavery from the territories'],
        ['extend the Missouri line', 'many moderates, North and South', 'slavery south of 36°30′ to the Pacific, free soil north'],
        ['popular sovereignty', 'Lewis Cass, Stephen Douglas; Northern Democrats', 'the settlers of each territory decide'],
        ['slavery follows the flag', 'John C. Calhoun and the Deep South', 'Congress cannot bar slaveholders’ property from any territory'],
      ])}
      <p>The Gold Rush made it urgent. California asked to enter as a free state, which would break the Senate’s balance of free and slave states, kept even since 1820 by admitting states in pairs. Some Southern leaders talked of secession.</p>
      <p>Henry Clay proposed a package in January 1850, and the Senate debated it for months: Calhoun, dying, demanded equal rights for slavery in the territories; Daniel Webster backed the compromise in his Seventh of March speech; William Seward invoked a “higher law” than the Constitution against slavery. President Taylor opposed the package, then died in July; Millard Fillmore supported it, and Stephen Douglas passed it as separate bills in September.</p>
      ${tbl(['the Compromise of 1850', 'terms', 'mainly for'], M.COMPROMISE_1850)}
      <p>The figure weighs the Senate. The pans hold ${M.STATES_1844.free.length} free and ${M.STATES_1844.slave.length} slave states in 1844; Florida and Texas, then Iowa and Wisconsin keep it level, until California tips it for good.</p>
      <p>The <b>Fugitive Slave Act</b> was the South’s prize and the compromise’s undoing. It denied accused fugitives a jury trial or the right to testify and paid commissioners more for sending a person south than for setting one free. Northerners who had never seen slavery watched people seized in their streets; free Black communities organized to resist, and some fled to Canada. Northern states passed <b>personal liberty laws</b>, the Underground Railroad (Harriet Tubman led many to freedom) grew bolder, and Harriet Beecher Stowe’s <i>Uncle Tom’s Cabin</i> (${Y('uncleTom')}) carried the case against slavery into Northern homes. The Compromise bought a decade, not a settlement.</p>`,
    cam: { target: [ST.bal, 2.6, 0], az: 0, el: 9, dist: 27 }, lit: 'free', look: {}, scene: 'bal',
    fig: 'The Senate’s balance, 1844–1861',
  },
  {
    kicker: '5.5', title: 'Sectional conflict: regional differences', sub: 'free labor, slavery and immigration',
    body: `
      <p class="lede">By the 1850s North and South had become two societies, and each saw the other’s as a threat to its own.</p>
      <p>The North’s economy ran on <b>free labor</b>: wage work in factories and shops, family farms in the Midwest, linked by canals and railroads. The South’s ran on the labor of nearly four million enslaved people, ${n(M.ENSLAVED_US)} in the 1860 census, growing cotton for Britain and the North. Many Northerners who did not object to slavery on principle feared it would degrade free labor if it spread: the <b>free-soil</b> movement wanted the West for free white farmers.</p>
      ${tbl(['1861', 'Union', 'Confederacy'], [
        ...M.SHARES.map(([w, a, b]) => [`${w} (% of the nation)`, `${a}%`, `${b}%`]),
        ['factories', n(M.FACTORIES.north), n(M.FACTORIES.south)], ['railroad miles', n(M.RAIL.north), n(M.RAIL.south)],
        ['population', `about ${mil(M.POP.north)}`, `about ${mil(M.POP.south)}, ${mil(M.POP.southEnslaved)} of them enslaved`],
      ])}
      <p><b>Abolitionists</b>, Black and white, were a minority even in the North, but loud: Frederick Douglass asked “What to the Slave Is the Fourth of July?” (1852); Sojourner Truth and Harriet Tubman spoke at antislavery meetings; William Lloyd Garrison’s <i>Liberator</i> demanded immediate emancipation. They argued from morality and religion, helped people escape, and a few, like John Brown, were ready to use violence.</p>
      <p>Defenders of slavery answered with racial doctrine, with the claim that slavery was a <b>positive good</b> (Calhoun’s phrase), and with the Constitution: slaves were property, and states’ rights protected it. South Carolina’s James Henry Hammond told the Senate in 1858 that every society rests on a “mudsill” class of laborers, and that the South’s enslaved were better off than the North’s wage workers.</p>
      <p>Immigration remade the North’s cities. Arrivals rose from ${n(M.decade(1830))} in the 1830s to ${n(M.decade(1840))} in the 1840s and ${n(M.decade(1850))} in the 1850s, most from Ireland, fleeing the potato famine, and from Germany. They settled in ethnic neighborhoods (New York’s Kleindeutschland) and kept their languages, churches and customs; many were Catholic. A <b>nativist</b> movement answered: anti-Catholic riots in Philadelphia in 1844, then the secret Order of the Star-Spangled Banner, the <b>Know-Nothings</b>, who as the American Party sought to limit immigrants’ political power. Few immigrants settled in the South, where enslaved labor left little room for wage work, which widened the gap between the sections.</p>`,
    cam: { target: [ST.sect - 4.4, 4.4, 0.5], az: 0, el: 8, dist: 42 }, lit: 'shares', look: {}, scene: 'sect',
    fig: 'North and South, by the numbers',
  },
  {
    kicker: '5.6', title: 'Failure of compromise', sub: 'Kansas, Dred Scott, Harpers Ferry',
    body: `
      <p class="lede">In the 1850s each attempt to settle slavery in the territories made the conflict worse, and the parties that had held the Union together broke apart.</p>
      <p>Stephen Douglas wanted a railroad to the Pacific through the Nebraska country, and to organize it he needed Southern votes. His <b>Kansas–Nebraska Act</b> (${Dd('kansasNebraska')}) left slavery in Kansas and Nebraska to popular sovereignty, which repealed the Missouri Compromise line. Northerners were outraged.</p>
      <p>Proslavery “Border Ruffians” from Missouri and free-state settlers, some sent by the New England Emigrant Aid Company, poured into Kansas to win its vote. Two rival governments followed, then <b>Bleeding Kansas</b>: proslavery men sacked the free-state town of Lawrence (${Dd('lawrence')}); John Brown and his sons killed five proslavery settlers at Pottawatomie Creek three days later. One study counts ${M.KANSAS.political} political killings among ${M.KANSAS.violent} violent deaths in the territory, 1854–1861. In the Senate, after Charles Sumner’s speech “The Crime Against Kansas,” Representative Preston Brooks beat him unconscious with a cane. President Buchanan backed the proslavery <b>Lecompton Constitution</b>; Kansas voters rejected it, and Kansas entered the Union free in 1861.</p>
      <p>The Supreme Court tried to settle the matter. In <b><i>Dred Scott v. Sandford</i></b> (${Dd('dredScott')}), Chief Justice Roger Taney held for a ${M.DRED.majority}–${M.DRED.minority} majority that Black Americans, free or enslaved, were not citizens and could not sue, and that Congress could not bar slavery from a territory, so the Missouri Compromise had been unconstitutional. Republicans saw a “Slave Power” conspiracy reaching the White House and the Court.</p>
      <p>Running against Douglas for the Senate in 1858, Lincoln warned that “A house divided against itself cannot stand.” In their debates, Douglas’s <b>Freeport Doctrine</b> (settlers could keep slavery out by refusing to pass laws protecting it) won him the seat but cost him the South. In October ${Y('harpersFerry')} John Brown raided the federal arsenal at <b>Harpers Ferry</b>, Virginia, hoping to arm a slave rebellion; he was captured and hanged, a traitor to the South and a martyr to many in the North.</p>
      <p>The figure shows the <b>Second Party System</b> ending. Slavery and nativism broke loyalties to the old parties: the Whigs split and vanished after 1854; the Know-Nothings rose and split in turn; antislavery Whigs, Free Soilers and anti-Nebraska Democrats formed the <b>Republican Party</b>, a party of the North alone, pledged to keep slavery out of the territories. By 1860 even the Democrats, the last national party, had split in two.</p>`,
    cam: { target: [ST.party, 2.3, 0], az: 0, el: 6, dist: 26 }, lit: 'antislavery', look: {}, scene: 'party',
    fig: 'The parties break apart, 1848–1860',
  },
  {
    kicker: '5.7', title: 'The election of 1860 and secession', sub: 'a president with no Southern votes',
    body: `
      <p class="lede">The Democrats split in 1860: Northern Democrats nominated Stephen Douglas on popular sovereignty, Southern Democrats John C. Breckinridge on federal protection for slavery in every territory. Border-state moderates formed the Constitutional Union Party behind John Bell. The Republicans chose Abraham Lincoln.</p>
      <p>Lincoln ran on <b>free soil</b>: no slavery in the territories, though no interference where it already existed, along with a protective tariff, free homesteads and a Pacific railroad. He was not on the ballot in ten Southern states.</p>
      ${tbl(['candidate', 'party', 'popular vote', 'electoral votes'], M.CANDS.map(c => [c.name, c.party, `${n(c.pop)} (${c.pct}%)`, c.ev]))}
      <p>Lincoln won with under 40 per cent of the vote and not one Southern electoral vote: every free state’s electors but three of New Jersey’s seven. He did not need the South. To the Deep South that was the point: a sectional party now held the presidency, and slavery’s future in the Union looked like slow strangulation.</p>
      <p><b>Secession</b> came in two waves. South Carolina left on ${M.day(M.SECEDE.SC)}; by ${M.day(M.SECEDE.TX)} the six other states of the Lower South had followed, and in February they formed the <b>Confederate States of America</b> at Montgomery, Alabama, with Jefferson Davis as president. Its vice president, Alexander Stephens, said in his “Cornerstone Speech” (March 1861) that the new government rested on slavery and white supremacy. Congress’s last attempt at compromise, the Crittenden plan to extend the Missouri line to the Pacific, failed because Lincoln would not accept slavery’s expansion.</p>
      <p>The Upper South waited, until Confederate guns fired on <b>Fort Sumter</b> in Charleston harbor (${Dd('sumter')}) and Lincoln called for ${n(M.CALL_UP)} volunteers to put down the rebellion. Virginia, Arkansas, Tennessee and North Carolina then seceded rather than fight their neighbors. The Upper South had fewer enslaved people and closer ties to the North than the cotton states, and debate there was bitter: Virginia’s western counties refused to go and became West Virginia (1863). The slave states of the border, Delaware, Maryland, Kentucky and Missouri, stayed in the Union, held by loyalty, by Lincoln’s caution and, in Maryland, by force.</p>`,
    cam: { target: [NA - 0.8, 0, 1.0], az: 0, el: 56, dist: 76 }, lit: 'secede', look: { elec: 1 }, scene: 'elec',
    fig: 'The election of 1860, then secession',
  },
  {
    kicker: '5.8', title: 'Military conflict in the Civil War', sub: '1861–1865',
    body: `
      <p class="lede">The Confederacy needed only to survive; the Union had to conquer. The Union had more of nearly everything, but the war was long and its outcome was not settled until 1864.</p>
      <p>Both sides mobilized their economies and societies. The Confederacy passed the first draft in American history (1862); the Union followed (${Y('conscription')}), letting a man pay $300 or hire a substitute, and the New York City <b>draft riots</b> (July 1863) turned into attacks on Black New Yorkers. In the South, hunger brought the Richmond bread riot (1863). Northern Peace Democrats (“Copperheads”) called for a negotiated peace, and Lincoln suspended <i>habeas corpus</i> to hold suspected disloyal civilians.</p>
      <p>The Union’s plan, Winfield Scott’s <b>Anaconda Plan</b>, was to squeeze: blockade the Southern coast and take the Mississippi to split the Confederacy. In the West it worked. Ulysses S. Grant took Forts Henry and Donelson, won at Shiloh, and after a long campaign took <b>Vicksburg</b> (${Dd('vicksburg')}); New Orleans had fallen in 1862, and the Union held the river.</p>
      <p>In the East the Confederacy showed early initiative and daring. It won at Bull Run (1861 and 1862), and Robert E. Lee drove the Union back from Richmond in 1862 and won at Fredericksburg and Chancellorsville. Lee’s invasions of the North failed: at <b>Antietam</b> (${Dd('antietam')}, about ${n(M.ANTIETAM)} casualties, the bloodiest single day in American history) and at <b>Gettysburg</b> (July 1–3, 1863, about ${n(M.GETTYSBURG)} casualties).</p>
      <p>Better leadership and strategy finished it. Lincoln made Grant general-in-chief in 1864; Grant fought Lee without pause through the Wilderness to the siege of Petersburg, while William T. Sherman took <b>Atlanta</b> (${Dd('atlanta')}, which helped re-elect Lincoln, ${M.E1864.lincoln} electoral votes to ${M.E1864.mcclellan}) and marched to the sea, destroying railroads, crops and property the Confederate war effort depended on. Lee surrendered at <b>Appomattox Court House</b> on ${Dd('appomattox')}; five days later John Wilkes Booth shot Lincoln.</p>
      <p>About ${n(M.SERVED.union)} men served in the Union armies and ${n(M.SERVED.csaLow)}–${n(M.SERVED.csaHigh)} in the Confederate. Some ${n(M.DEATHS.traditional)} soldiers died, the long-standing count; a 2011 census-based estimate puts it near ${n(M.DEATHS.hacker)}, within ${n(M.DEATHS.low)}–${n(M.DEATHS.high)}. Disease killed about twice as many as battle.</p>
      <p>The Union won through greater manpower and industry, improving leadership and strategy, key victories, the blockade, the destruction of the South’s infrastructure, and emancipation, which turned enslaved workers into Union soldiers (5.9).</p>`,
    cam: { target: [SX + 0.3, 0, 0.8], az: 0, el: 60, dist: 82 }, lit: 'union', look: { war: 1 }, scene: 'war',
    fig: 'Union control spreading, 1861–1865',
  },
  {
    kicker: '5.9', title: 'Government policies during the Civil War', sub: 'Lincoln, emancipation and the war’s purpose',
    body: `
      <p class="lede">Lincoln and most Northerners went to war to preserve the Union, not to end slavery. By 1863 the war was doing both.</p>
      <p>Enslaved people forced the question by escaping to Union lines; generals treated them as “contraband of war,” and Congress’s Confiscation Acts (1861, 1862) freed those who reached the army. Congress abolished slavery in the District of Columbia and the territories in 1862. After Antietam, Lincoln issued the preliminary proclamation (${Dd('prelim')}), and on ${Dd('emancipation')} the <b>Emancipation Proclamation</b>, as commander in chief, declared free all enslaved people in areas still in rebellion.</p>
      <p>It did not reach the loyal border states, Tennessee, or the parts of Louisiana and Virginia the Union already held: about ${mil(M.enslavedIn(M.BORDER))} of the ${mil(M.ENSLAVED_US)} enslaved lived in the border states alone. Where it did apply, freedom came as the army arrived; the figure shows it spreading. The last news reached Galveston, Texas, on ${Dd('juneteenth')}, now Juneteenth. Maryland, Missouri, Tennessee and West Virginia abolished slavery themselves; the <b>13th Amendment</b> ended it everywhere (${Dd('thirteenth')}).</p>
      <p>The Proclamation <b>reframed the war</b> as a war for freedom, and it opened the army to Black men. About ${n(M.USCT.army)} served in the Union Army (a tenth of it) and ${n(M.USCT.navy)} in the navy, most of them formerly enslaved: the 54th Massachusetts at Fort Wagner, the First South Carolina Volunteers. They were paid less than white soldiers until 1864, and Confederates massacred Black prisoners at Fort Pillow.</p>
      <p>It also served <b>diplomacy</b>. The Confederacy had counted on “King Cotton” to win recognition from Britain and France. Britain, which had abolished slavery, would not side against emancipation, and it found cotton in Egypt and India; no European power recognized the Confederacy.</p>
      <p>Lincoln used words to give the war a meaning. At <b>Gettysburg</b> (${Dd('address')}) he called it a test of whether a nation “dedicated to the proposition that all men are created equal” could endure, and asked for “a new birth of freedom” so that “government of the people, by the people, for the people, shall not perish from the earth.” His second inaugural (March 1865) called for peace “with malice toward none, with charity for all.”</p>
      <p>With Southern Democrats gone from Congress, Republicans also passed their economic program: the Homestead and Pacific Railway Acts, the <b>Morrill Land-Grant Act</b> (${Y('morrill')}) for colleges, high tariffs, a national banking system, paper “greenbacks,” and the first federal income tax.</p>`,
    cam: { target: [SX + 0.3, 0, 0.6], az: 0, el: 62, dist: 90 }, lit: 'efree', look: { eman: 1 }, scene: 'eman',
    fig: 'Where emancipation reached, and when',
  },
  {
    kicker: '5.10', title: 'Reconstruction', sub: '1865–1877',
    body: `
      <p class="lede">The war settled that the Union could not be broken and that slavery was over. Reconstruction asked what came next: on what terms the Confederate states would return, and what freedom and citizenship would mean for four million freed people.</p>
      ${tbl(['plan', 'terms'], [
        [`Lincoln’s Ten Percent Plan (${Y('tenPercent')})`, 'pardon for an oath of loyalty; a state could form a government once 10% of its 1860 voters swore it and accepted emancipation'],
        [`Wade–Davis Bill (${Y('wadeDavis')})`, 'a majority must swear loyalty; Lincoln pocket-vetoed it'],
        ['Johnson’s plan (1865)', 'pardons for most; states had to abolish slavery and repudiate secession and Confederate debts; planters back in power; Black Codes'],
        [`Congressional (Radical) Reconstruction (${Y('reconActs')})`, 'five military districts; new state constitutions with Black men voting; ratify the 14th Amendment to return'],
      ])}
      <p>President Andrew Johnson, a Tennessee Democrat, let the old Confederate leadership return. Their legislatures passed <b>Black Codes</b> that bound freedpeople to labor contracts and punished “vagrancy.” Congress answered with the <b>Freedmen’s Bureau</b> (${Y('freedmensBureau')}: food, schools, labor contracts), the Civil Rights Act of 1866, passed over Johnson’s veto, and Radical Republicans led by Thaddeus Stevens and Charles Sumner took control of Reconstruction. When Johnson defied the Tenure of Office Act, the House impeached him; the Senate fell ${M.IMPEACH.needed - M.IMPEACH.guilty} vote short of removing him (${M.IMPEACH.guilty}–${M.IMPEACH.notGuilty}, ${Y('acquitted')}).</p>
      ${tbl(['amendment', 'what it does', 'ratified'], M.AMEND.map(([a, w, d]) => [a, w, M.yr(d)]))}
      <p>The amendments changed the balance between the states and the federal government, which now guaranteed citizens’ rights against the states. They also split the <b>women’s rights movement</b>: Elizabeth Cady Stanton and Susan B. Anthony opposed a 15th Amendment that left women out and founded the National Woman Suffrage Association; Lucy Stone’s American Woman Suffrage Association backed it (1869).</p>
      <p>For a few years the South had interracial democracy. Black men voted, and about ${n(M.OFFICE.documented)} Black men are known to have held office (perhaps ${n(M.OFFICE.estimate)} in all), ${M.OFFICE.congress} of them in Congress, including Senators Hiram Revels and Blanche K. Bruce of Mississippi. Freedpeople reunited families, founded churches and schools (Howard, Fisk and Shaw universities), and organized through the Union League. Reconstruction governments built the South’s first public schools.</p>
      <p>The figure follows the states: governments under Johnson, then military rule, readmission (each state’s date below) and, already from 1869, Democrats retaking control (5.11).</p>
      ${tbl(['state', 'district', 'readmitted'], M.CSA.map(s => [stName[s], M.RECON[s].district || '—', M.yr(M.RECON[s].readmit2 || M.RECON[s].readmit) + (M.RECON[s].readmit2 ? ` (first in ${M.yr(M.RECON[s].readmit)})` : '')]))}`,
    cam: { target: [SX + 0.3, 0, 0.6], az: 0, el: 62, dist: 90 }, lit: 'rreadm', look: { recon: 1 }, scene: 'recon',
    fig: 'Reconstruction, state by state',
  },
  {
    kicker: '5.11', title: 'Failure of Reconstruction', sub: 'land, violence, courts and the Compromise of 1877',
    body: `
      <p class="lede">Reconstruction failed because white Southerners resisted it with every means, and the North stopped insisting.</p>
      <p><b>Land.</b> Freedpeople wanted land of their own. Sherman’s Field Order No. 15 had set aside coastal land for them, but Johnson returned it to pardoned planters, and no general redistribution came. Planters kept most of the South’s land; landless freedpeople and poor white farmers became <b>sharecroppers</b>, working a plot for a share of the crop, or tenants. Merchants furnished supplies on credit against the crop (the crop-lien system) at prices above cash. A poor harvest or a low cotton price left a family in debt to the next year, and the next. The figure follows an illustrative account through three years. The system tied the South to cotton, wore out its soil, and kept most Black farmers from ever becoming self-sufficient.</p>
      <p><b>Violence.</b> The <b>Ku Klux Klan</b>, founded in Tennessee in 1865, and later the White League and Red Shirts terrorized Black voters and their white allies. At Colfax, Louisiana, in ${Y('colfax')}, an armed white mob killed between ${M.COLFAX[0]} and ${M.COLFAX[1]} Black men. Congress passed the Enforcement Acts and the Ku Klux Klan Act (${Y('kkkAct')}), and Grant used troops against the Klan, but the violence only changed its form.</p>
      <p><b>The North’s waning resolve.</b> The Panic of 1873 began a long depression; scandals in Grant’s administration discredited Republicans; Democrats won the House in 1874. Many Northerners, never committed to racial equality, tired of “the Southern question.” White Southerners called the Northern Republicans who came South “carpetbaggers” and Southern white Republicans “scalawags.”</p>
      <p><b>The courts.</b> The <b>Slaughterhouse Cases</b> (${Y('slaughterhouse')}) read the 14th Amendment’s privileges or immunities clause narrowly; <b><i>United States v. Cruikshank</i></b> (${Y('cruikshank')}), arising from Colfax, held that the amendment restrained states, not individuals, leaving victims of private violence without federal protection.</p>
      ${tbl(['state', 'Democrats back in control'], M.CSA.slice().sort((a, b) => M.RECON[a].redeem - M.RECON[b].redeem).map(s => [stName[s], M.yr(M.RECON[s].redeem)]))}
      <p><b>Redemption</b> and the <b>Compromise of 1877</b>. In the election of 1876 Samuel Tilden won the popular vote (${M.E1876.tildenPct}%), but ${M.E1876.disputed} electoral votes were disputed. A commission voted ${M.E1876.commission[0]}–${M.E1876.commission[1]} on party lines to give them all to Rutherford B. Hayes, who won ${M.E1876.hayes}–${M.E1876.tilden}. Southern Democrats accepted him; in return federal troops left the last Republican statehouses, in South Carolina and Louisiana, in April 1877.</p>
      <p>Reconstruction left continuity and change in what it meant to be American. White supremacy returned to Southern government, and segregation and disfranchisement would follow. But slavery was gone, and the 14th and 15th Amendments stayed in the Constitution, the basis of the twentieth century’s civil rights decisions.</p>`,
    cam: { target: [ST.crop + 0.2, 0.9, -0.2], az: 0, el: 30, dist: 25 }, lit: 'ledger', look: {}, scene: 'crop',
    fig: 'A sharecropper’s year, three times',
  },
  {
    kicker: '5.12', title: 'Comparison in Period 5', sub: 'what the Civil War changed, and what it did not',
    body: `
      <p class="lede">The AP question for the period: compare the relative significance of the Civil War’s effects on American values. The timeline sets the period’s events on three strands; each strand changed by a different amount.</p>
      ${tbl(['', '1844', '1877'], [
        ['the nation', 'a union many thought states could leave', 'secession settled by war; one nation'],
        ['slavery', `legal in ${M.STATES_1844.slave.length} of ${M.STATES_1844.slave.length + M.STATES_1844.free.length} states`, 'abolished (13th Amendment)'],
        ['citizenship', 'defined by the states; Black people excluded (Dred Scott, 1857)', 'everyone born in the US (14th Amendment)'],
        ['voting', 'white men', 'no denial by race (15th), though violence and fraud had begun to undo it'],
        ['federal power', 'small; states’ rights', 'guarantor of rights; a national bank and currency, income tax, land grants'],
        ['the West', 'Rockies; Texas and Oregon disputed', 'the Pacific; a transcontinental railroad'],
        ['Southern economy', 'plantations worked by enslaved people', 'plantations worked by sharecroppers in debt'],
      ])}
      <p><b>Most changed: freedom and citizenship.</b> Four million people were no longer property, and the Constitution now defined citizenship nationally and promised equal protection. These were the most radical changes in American law since 1787, and they lasted.</p>
      <p><b>Much changed: federal power and national identity.</b> The war answered the secession question and built a stronger national government. Lincoln at Gettysburg recast the Union as a nation dedicated to equality.</p>
      <p><b>Least changed: equality in practice.</b> Most freedpeople stayed landless; white supremacy returned to Southern government by 1877; the courts narrowed the new amendments. Women, who had hoped Reconstruction would bring them the vote, did not get it.</p>
      <p>A good argument weighs these: for example, that the war’s greatest effect was to make equality a <i>constitutional</i> value, even though Americans would not make it real for another century.</p>`,
    cam: { target: [ST.tl - 0.1, 0.6, -2.6], az: 0, el: 50, dist: 52 }, lit: 'row1', look: {}, scene: 'tl',
    fig: 'Period 5 on three strands',
  },
];

const f$ = x => `$${Math.round(x)}`;
export const PLATES = {
  land: { text: 'North America in paper relief: every hex tile knows its present-day state or country, so territory, war and votes can be drawn tile by tile.', facts: () => [] },
  us44: { text: 'The United States in 1844: twenty-six states, and territories to the Rocky Mountains (the Louisiana Purchase and the lands east of the Mississippi).', facts: () => [['states', `${M.STATES_1844.free.length} free, ${M.STATES_1844.slave.length} slave`], ['western limit', 'the Adams–Onís line (1819)']] },
  ...Object.fromEntries(M.ACQ.map(a => [a.key, { text: `${a.name}: ${a.how}.`, facts: () => [['year', `${M.yr(a.when)}`], ['area', M.sq(a.area)], ...(a.price ? [['price', M.money(a.price)]] : [])] }])),
  pre: { text: 'Before they joined the United States: the Republic of Texas (independent from Mexico, 1836–1845) and the Oregon Country, occupied jointly by Britain and the US from 1818; the US claimed it to 54°40′ and settled for the 49th parallel.', facts: () => [['Texas annexed', Dd('texas')], ['Oregon Treaty', Dd('oregon')]] },
  mex: { text: 'Mexico, whose northern lands in 1846 ran from Texas’s border to Oregon’s. Blue shrinks as the US takes them.', facts: () => [['lost in 1848', M.sq(M.ACQ[2].area)], ['sold in 1853', M.sq(M.ACQ[3].area)]] },
  csa1: { text: 'The Confederate States of America: eleven states that seceded in 1860–1861. Each turns back to red as the Union Army takes it, and fills when it is readmitted.', facts: s => [['year', `${Math.floor(M.coverYear(s.c))}`], ['states', M.CSA.length]] },
  occ1: { text: 'Held by the Union Army, and later under Reconstruction: small tiles until the state is readmitted to Congress.', facts: () => [['first readmitted', `Tennessee, ${M.yr(M.RECON.TN.readmit)}`], ['last', `Georgia, ${M.yr(M.RECON.GA.readmit2)}`]] },
  trails: { text: 'The overland trails. Emigrants took the Oregon Trail to the Willamette Valley from the 1840s; Mormons followed their own trail to the Great Salt Lake in 1847; the California Trail carried the Gold Rush, after gold was found at Sutter’s Mill in 1848.', facts: () => M.TRAILS.map(t => [t.name, `from ${M.yr(t.from)}`]) },
  nueces: { text: 'The Nueces Strip: Texas claimed the Rio Grande as its border, Mexico the Nueces River. Polk sent Taylor’s army into it, and the war began there.', facts: () => [['Thornton Affair', Dd('thornton')], ['settled', `Treaty of Guadalupe Hidalgo, ${Y('guadalupe')}`]] },
  occ: { text: 'Land the US Army held during the war: California and New Mexico (kept), and northern Mexico and the road from Veracruz to Mexico City (returned).', facts: s => { const d = M.mexDate(s.c); return [['date', M.mon(d)], ...M.OCCUPIED.map(o => [o.name, d >= o.when ? `held from ${M.mon(o.when)}` : 'not yet'])]; } },
  mexarmies: { text: 'The three US campaigns: Zachary Taylor into northern Mexico, Stephen Kearny to Santa Fe and California, Winfield Scott by sea from the Rio Grande to Lobos Island and Veracruz, then inland to Mexico City.', facts: () => [['Taylor', 'Palo Alto, Monterrey, Buena Vista'], ['Kearny', 'Santa Fe, San Pasqual'], ['Scott', 'Veracruz, Cerro Gordo, Mexico City']] },
  mexbattles: { text: 'Battles of the war, lighting up in turn.', facts: s => { const d = M.mexDate(s.c); return M.MEX_BATTLES.filter(b => d >= b.when).map(b => [b.name, M.mon(b.when)]); } },
  lincoln: { text: 'Abraham Lincoln, Republican: every free state’s electors except three of New Jersey’s seven, on a free-soil platform.', facts: () => [['electoral votes', M.CANDS[0].ev], ['popular vote', `${M.CANDS[0].pct}%`]] },
  breck: { text: 'John C. Breckinridge, Southern Democrat: the Lower South, plus Delaware, Maryland and North Carolina.', facts: () => [['electoral votes', M.CANDS[1].ev], ['popular vote', `${M.CANDS[1].pct}%`]] },
  bell: { text: 'John Bell, Constitutional Union: the Upper South states of Virginia, Kentucky and Tennessee, for the Union and the Constitution and nothing more specific.', facts: () => [['electoral votes', M.CANDS[2].ev], ['popular vote', `${M.CANDS[2].pct}%`]] },
  douglas: { text: 'Stephen Douglas, Northern Democrat: second in the popular vote but only Missouri and three of New Jersey’s electors.', facts: () => [['electoral votes', M.CANDS[3].ev], ['popular vote', `${M.CANDS[3].pct}%`]] },
  secede: { text: 'Secession in two waves: the Lower South after Lincoln’s election, the Upper South after Fort Sumter and Lincoln’s call for troops.', facts: () => M.CSA.map(s => [stName[s], M.day(M.SECEDE[s])]) },
  sumter: { text: 'Fort Sumter, a federal fort in Charleston harbor. Confederate batteries fired on it and it surrendered; Lincoln called for troops, and the Upper South seceded.', facts: () => [['fired on', Dd('sumter')], ['volunteers called for', n(M.CALL_UP)]] },
  evboard: { text: `The electoral college of 1860: ${M.EV_TOTAL} electors, ${M.EV_MAJ} to win. Lincoln won a majority from the free states alone.`, facts: () => M.CANDS.map(c => [c.name, `${c.ev}`]) },
  scale: { text: 'The Senate as a balance: two senators per state, so the count of free and slave states decided which section could block the other. The House, apportioned by population, already had a free-state majority.', facts: s => { const nn = M.stateCount(M.balYear(s.c)); return [['year', `${Math.floor(M.balYear(s.c))}`], ['free : slave', `${nn.free} : ${nn.slave}`]]; } },
  free: { text: 'Free states, one block each. California (1850) broke the tie; Minnesota, Oregon and Kansas followed.', facts: s => { const y = M.balYear(s.c); return M.ADMIT.filter(a => a.free).map(a => [a.name, y >= a.when ? `${M.yr(a.when)}` : `(${M.yr(a.when)})`]); } },
  slave: { text: 'Slave states, one block each. Florida and Texas (1845) were the last slave states admitted.', facts: s => { const y = M.balYear(s.c); return M.ADMIT.filter(a => !a.free).map(a => [a.name, y >= a.when ? `${M.yr(a.when)}` : `(${M.yr(a.when)})`]); } },
  floor: { text: 'Two economies: the North’s factories and free labor; the South’s plantations, cotton and enslaved labor.', facts: () => [['enslaved people, 1860', n(M.ENSLAVED_US)]] },
  north: { text: 'The North’s factories made nearly all the nation’s manufactured goods, and its railroads tied them to the Midwest’s farms.', facts: () => [['factories', n(M.FACTORIES.north)], ['railroad miles', n(M.RAIL.north)]] },
  south: { text: 'The South’s plantations grew cotton, the nation’s leading export, with enslaved labor; capital went into land and enslaved people rather than factories.', facts: () => [['factories', n(M.FACTORIES.south)], ['railroad miles', n(M.RAIL.south)]] },
  shares: { text: 'Each pair of bars shares the nation’s total between the Union states and the eleven Confederate states, 1861 (US Army Center of Military History, from the 1860 census).', facts: () => M.SHARES.map(([w, a, b]) => [w, `${a}% : ${b}%`]) },
  immig: { text: 'Immigrants arriving each year. The Irish famine and German emigration drove the surge of the late 1840s; the peak came in 1854, as the Know-Nothings rose; the war cut it in half.', facts: () => [['1840s', n(M.decade(1840))], ['1850s', n(M.decade(1850))], ['peak (1854)', n(M.IMMIG[1854])]] },
  pboard: { text: 'Popular vote by party in four elections. The Whigs’ share passes to the American Party and the Constitutional Unionists, then vanishes; the antislavery share grows from Free Soil to the Republicans.', facts: () => M.VOTES.map(v => [`${v.year}`, v.rows.map(r => `${r[1]} ${r[2]}%`).join(', ')]) },
  antislavery: { text: 'The antislavery parties: Free Soil (1848, 1852), then the Republicans, founded in 1854 against the Kansas–Nebraska Act. They won no votes in the South.', facts: () => M.VOTES.map(v => { const r = v.rows.find(x => x[3] === 'R'); return [`${v.year}`, `${r[0]}: ${r[2]}%`]; }) },
  whigs: { text: 'The Whigs and their heirs: the Whig Party split over slavery and dissolved after 1854; many of its voters went to the nativist American (Know-Nothing) Party in 1856 and the Constitutional Union Party in 1860.', facts: () => M.VOTES.map(v => { const r = v.rows.find(x => x[3] === 'W'); return [`${v.year}`, `${r[0]}: ${r[2]}%`]; }) },
  dems: { text: 'The Democrats, the last national party, split in 1860 into Northern (Douglas) and Southern (Breckinridge) wings; the paler block is the Southern Democrats.', facts: () => M.VOTES.map(v => [`${v.year}`, v.rows.filter(x => x[3] === 'D').map(r => `${r[1]} ${r[2]}%`).join(', ')]) },
  warmap: { text: 'The South and the border close up, from Texas to the Chesapeake.', facts: () => [] },
  union: { text: 'The Union, and the land of the Confederacy its armies held: footholds on the coast, then Tennessee and the Mississippi, then Georgia and the Carolinas. Lines are approximate at the map’s scale.', facts: s => [['date', M.mon(M.warDate(s.c))]] },
  confed: { text: 'Land the Confederacy still held. Every tile here turns red by the surrenders of April–June 1865.', facts: s => [['date', M.mon(M.warDate(s.c))]] },
  blockade: { text: 'The blockade, proclaimed in April 1861: the first coil of Winfield Scott’s Anaconda Plan. It grew tighter each year and starved the South of imports and of income from cotton.', facts: () => [['proclaimed', M.day(M.BLOCKADE.proclaimed)]] },
  river: { text: 'The Mississippi: the Union came down it from Cairo and up it from New Orleans; Vicksburg and Port Hudson closed the gap in July 1863 and cut the Confederacy in two.', facts: () => [['New Orleans', 'April 1862'], ['Vicksburg', Dd('vicksburg')]] },
  armies: { text: 'Three armies: Grant’s, from the western rivers to Vicksburg, Chattanooga and then Virginia; Sherman’s, from Chattanooga through Atlanta to the sea and the Carolinas; Lee’s Army of Northern Virginia, into Maryland and Pennsylvania and back.', facts: s => [['date', M.mon(M.warDate(s.c))]] },
  march: { text: 'Sherman’s march: Atlanta to Savannah (November–December 1864), then north through the Carolinas, destroying railroads, mills and supplies across a wide swath.', facts: () => [['left Atlanta', Dd('marchStart')], ['Savannah', Dd('savannah')]] },
  battles: { text: 'Battles in turn. Pin heads: red, Union victory; blue, Confederate; gray, indecisive.', facts: s => { const d = M.warDate(s.c); return M.BATTLES.filter(b => d >= b.when).slice(-6).map(b => [b.name, M.mon(b.when)]); } },
  efree: { text: 'Free: in areas in rebellion, freedom came with the Union Army after January 1, 1863; elsewhere by state action or the 13th Amendment.', facts: s => [['date', M.mon(M.emanDate(s.c))]] },
  edecl: { text: 'Declared free by the Proclamation but still held by the Confederacy: freedom here waited for the army.', facts: () => [['enslaved in the Confederate states, 1860', n(M.enslavedIn(M.CSA))]] },
  eexempt: { text: 'Not covered: the loyal border states, Tennessee, and the Union-held parishes of Louisiana and counties of Virginia (and West Virginia). Slavery stayed legal there until each state, or the 13th Amendment, ended it.', facts: () => [...M.BORDER.map(s => [s, n(M.ENSLAVED[s])]), ['Tennessee', n(M.ENSLAVED.TN)]] },
  eplaces: { text: 'Where the war for freedom was fought and announced: the 54th Massachusetts, a Black regiment, assaulted Fort Wagner; Confederates massacred Black soldiers who had surrendered at Fort Pillow; at Galveston the Union Army announced freedom to Texas.', facts: () => M.EMAN_PLACES.map(v => [v.name, M.day(v.when)]) },
  rpres: { text: 'Presidential Reconstruction, 1865–1867: governments formed under Johnson’s terms, many led by former Confederates, which passed the Black Codes.', facts: () => [['Reconstruction Acts', Dd('reconActs')]] },
  rmil: { text: 'Military rule under the Reconstruction Acts: five districts, each under a general, until the state wrote a constitution with Black male suffrage and ratified the 14th Amendment.', facts: () => [['I', 'Virginia'], ['II', 'North and South Carolina'], ['III', 'Georgia, Alabama, Florida'], ['IV', 'Mississippi, Arkansas'], ['V', 'Louisiana, Texas']] },
  rreadm: { text: 'Readmitted to Congress, with Reconstruction governments elected by Black and white voters. Georgia was readmitted, put back under military rule for expelling its Black legislators, and readmitted again.', facts: s => { const d = M.reconDate(s.c); return [['date', M.mon(d)], ['readmitted so far', `${M.CSA.filter(x => ['readm', 'redeem'].includes(M.reconStatus(x, d))).length} of ${M.CSA.length}`]]; } },
  rredeem: { text: '“Redeemed”: Democrats, the party of white supremacy, back in control of the state, by elections carried with violence and fraud.', facts: () => M.CSA.slice().sort((a, b) => M.RECON[a].redeem - M.RECON[b].redeem).map(s => [stName[s], `${M.yr(M.RECON[s].redeem)}`]) },
  violence: { text: 'Massacres of Black Southerners and their allies, lighting up in turn. Violence was the main weapon against Reconstruction.', facts: () => M.VIOLENCE.map(v => [v.name, `${M.yr(v.when)}`]) },
  farm: { text: 'A plantation after the war: the land still the planter’s, worked now by families on shares.', facts: () => [] },
  cabin: { text: 'The sharecropping family: they bring their labor; the landlord provides the land, a cabin, often tools and a mule, and takes half the crop.', facts: () => [['their share', `${Math.round(M.CROP.share * 100)}% of the crop`]] },
  landlord: { text: 'The landlord: usually the old planter, or his heirs. He takes his half of the crop at settling-up time.', facts: () => [['his share (figure)', `${M.CROP.bales * M.CROP.share} bales`]] },
  store: { text: 'The furnishing merchant (sometimes the landlord himself): food, seed and tools on credit, secured by a lien on the crop, at credit prices above the cash price.', facts: () => [['furnished a year (figure)', f$(M.CROP.furnish)], ['credit markup (illustrative)', `${Math.round(M.CROP.markup * 100)}%`]] },
  field: { text: 'Cotton, the only crop the merchant would lend against. Planting it year after year exhausted the soil and tied the South to cotton prices.', facts: () => [] },
  credit: { text: 'Supplies on credit in spring, against the coming crop.', facts: () => [['a year’s supplies (figure)', f$(M.CROP.furnish)], ['owed at harvest, with markup', f$(M.CROP.furnish * (1 + M.CROP.markup))]] },
  bales: { text: 'The crop, baled: half goes to the landlord; the family’s half goes to the merchant against the debt, and rarely covers it.', facts: () => [['bales (figure)', M.CROP.bales], ['the family’s half is worth', f$(M.CROP.bales * M.CROP.share * M.CROP.perBale)]] },
  ledger: { text: 'What the family still owes after each settling up, in this illustrative account: the debt carries over and grows.', facts: () => [1, 2, 3].map(k => [`after year ${k}`, f$(M.owedAfter(k))]) },
  timeline: { text: 'Period 5, 1844–1877, on one strip: the Mexican–American War, the Civil War and Reconstruction marked on it.', facts: () => [['wars', `${Y('warDeclared')}–${Y('guadalupe')}, ${Y('sumter')}–${Y('appomattox')}`]] },
  row0: { text: 'Land and expansion: from Texas to the transcontinental railroad.', facts: () => M.EVENTS.filter(e => e[1] === 0).map(e => [e[2], `${M.yr(e[0])}`]) },
  row1: { text: 'Slavery and the Union: the crisis of the 1850s, the war and emancipation.', facts: () => M.EVENTS.filter(e => e[1] === 1).map(e => [e[2], `${M.yr(e[0])}`]) },
  row2: { text: 'Rights and federal power: the Reconstruction amendments and laws, and the court decisions and bargain that undid them.', facts: () => M.EVENTS.filter(e => e[1] === 2).map(e => [e[2], `${M.yr(e[0])}`]) },
  cursor: { text: 'The year, running through the period.', facts: s => [['year', `${Math.min(M.TL.to, Math.floor(M.tlYear(s.c)))}`]] },
};
