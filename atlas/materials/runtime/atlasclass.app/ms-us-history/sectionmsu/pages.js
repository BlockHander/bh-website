// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, NP } from './world.js';

const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;
const BAL = { target: [ST.balance, 3.2, 0], az: 0, el: 10, dist: 44 };
const MAP = { target: NP(-92, 37), az: 0, el: 58, dist: 70 };

export const PAGES = [
  {
    kicker: 'Chapter 8', title: 'Sectionalism and slavery', sub: '1820–1861',
    body: `
      <p class="lede">By the 1820s, the North and the South were growing apart. <b>Sectionalism</b> means loyalty to one’s own region over the nation as a whole.</p>
      <p>The deepest difference was slavery. Every new state raised the same question: would it be free or slave? The figure is a balance: a blue block joins the left pan for each free state, a red block the right pan for each slave state. In the Senate, where each state has two votes, keeping the balance even meant neither side could outvote the other.</p>
      <p>This chapter follows the compromises that kept the balance for forty years, and why they finally failed.</p>`,
    cam: BAL, lit: 'scales', look: {}, scene: 'balance',
    fig: 'Free states and slave states, 1789–1861',
  },
  {
    kicker: '8.1', title: 'Two economies', sub: 'factories in the North, cotton in the South',
    body: `
      <p class="lede">The North and the South made their livings in different ways, and that shaped what each wanted from the government.</p>
      <table class="data"><tr><th></th><th>North</th><th>South</th></tr>
        ${row('work', 'farms, factories, shops, trade', 'farms and plantations')}
        ${row('labor', 'free workers, many of them immigrants', 'nearly 4 million enslaved people by 1860')}
        ${row('cities and railroads', 'many', 'few')}
        ${row('wanted from Congress', 'tariffs to protect its factories', 'low tariffs; protection for slavery')}</table>
      <p>In ${M.GIN}, Eli Whitney’s <b>cotton gin</b> made it fast to clean the seeds from cotton. Growing cotton became very profitable, and planters moved west into Alabama, Mississippi, Louisiana and Texas. Instead of dying out, slavery grew. The bars show the enslaved population in each census: from about ${M.ENSLAVED[0][1]} million in ${M.ENSLAVED[0][0]} to about ${M.ENSLAVED.at(-1)[1]} million in ${M.ENSLAVED.at(-1)[0]}, more than ${Math.floor(M.growth())} times as many. Hundreds of thousands were sold away from their families to the new cotton lands.</p>
      <p>Enslaved people resisted: they ran away, slowed their work, kept their families and faith alive, and sometimes rebelled, as Nat Turner did in Virginia in 1831.</p>`,
    cam: { target: [ST.census, 3.2, 0], az: 0, el: 12, dist: 40 }, lit: 'census', look: {}, scene: 'census',
    fig: 'Enslaved people, by census',
  },
  {
    kicker: '8.2', title: 'The Missouri Compromise', sub: `${M.MISSOURI.year}`,
    body: `
      <p class="lede">In 1819 there were ${M.MISSOURI.before} free states and ${M.MISSOURI.before} slave states. Missouri asked to join as a slave state, which would upset the balance.</p>
      <p>Henry Clay of Kentucky helped arrange the <b>Missouri Compromise</b> (${M.MISSOURI.year}):</p>
      <ul class="rules">
        <li>Missouri joined as a slave state.</li>
        <li>Maine, split off from Massachusetts, joined as a free state, keeping the balance: ${M.MISSOURI.before + 1} and ${M.MISSOURI.before + 1}.</li>
        <li>In the rest of the Louisiana Purchase, slavery was banned north of latitude 36°30′.</li>
      </ul>
      <p>The old Thomas Jefferson called the crisis “a fire bell in the night”: he feared it warned of a deeper split to come.</p>`,
    cam: BAL, lit: 'slave', look: {}, scene: 'balance',
    fig: 'The balance in 1820',
  },
  {
    kicker: '8.3', title: 'The Compromise of 1850', sub: 'California, and the Fugitive Slave Act',
    body: `
      <p class="lede">The land won from Mexico reopened the question. In 1850 California asked to join as a free state, which would make ${M.countBy(1850, 'F')} free states to ${M.countBy(1850, 'S')} slave.</p>
      <p>Clay, now old, proposed one more bargain, the <b>Compromise of 1850</b>:</p>
      <table class="data"><tr><th>for the North</th><th>for the South</th></tr>
        ${row('California joins as a free state', 'a strict <b>Fugitive Slave Act</b>')}
        ${row('the slave trade ends in Washington, D.C.', 'New Mexico and Utah territories decide on slavery themselves (<b>popular sovereignty</b>)')}</table>
      <p>The Fugitive Slave Act required Northerners to help catch people who had escaped slavery, and it denied the accused a jury trial. It angered many Northerners who had never cared much about slavery. In ${M.C1850.tom}, Harriet Beecher Stowe’s novel <i>Uncle Tom’s Cabin</i> showed slavery’s cruelty to hundreds of thousands of readers.</p>`,
    cam: BAL, lit: 'free', look: {}, scene: 'balance',
    fig: 'The balance tips',
  },
  {
    kicker: '8.4', title: 'Bleeding Kansas and Dred Scott', sub: '1854–1859',
    body: `
      <p class="lede">In the 1850s, compromise broke down.</p>
      <p><b>The Kansas-Nebraska Act</b> (${M.KN}) let settlers in Kansas and Nebraska vote on slavery, repealing the Missouri Compromise line. Proslavery and antislavery settlers rushed into Kansas and fought: “Bleeding Kansas.” Northerners opposed to the spread of slavery formed the <b>Republican Party</b>.</p>
      <p><b>Dred Scott</b>, an enslaved man, sued for his freedom because he had lived in free territory. On ${M.DRED.date}, the Supreme Court ruled ${M.DRED.vote} against him: Black Americans could not be citizens, and Congress could not ban slavery in the territories.</p>
      <p>In ${M.DEBATES}, Abraham Lincoln, running for the Senate in Illinois, warned: “${M.HOUSE_DIVIDED}” He lost to Stephen Douglas, but the debates made him famous. In ${M.BROWN}, the abolitionist <b>John Brown</b> raided the federal arsenal at Harpers Ferry, Virginia, hoping to start a revolt of enslaved people. He was hanged; many Northerners called him a martyr, and Southerners were horrified.</p>`,
    cam: MAP, lit: 'kansas', look: { kansas: 1 }, scene: 'map',
    fig: 'Free and slave states, and Kansas',
  },
  {
    kicker: '8.5', title: 'Lincoln’s election and secession', sub: '1860–1861',
    body: `
      <p class="lede">On ${M.ELECTION}, Abraham Lincoln, a Republican, was elected president. He won without a single electoral vote from the South.</p>
      <p>Lincoln promised not to end slavery where it existed, but to stop it from spreading. Many white Southerners believed that slavery, and their way of life, could not survive. On ${M.SECEDE[0][1]}, South Carolina <b>seceded</b>, declaring that it had left the Union. By ${M.SECEDE[6][1]}, ${M.seceded(M.SECEDE[6][2])} states had seceded. They formed the <b>Confederate States of America</b>, with Jefferson Davis as president.</p>
      <p>Lincoln said secession was illegal: the Union could not be broken. Four more states left in the spring of 1861, after the war began. Four slave states on the border, ${M.BORDER.join(', ')}, stayed in the Union. Watch the seceding states rise, in the order they left.</p>`,
    cam: MAP, lit: 'confederacy', look: { secede: 1 }, scene: 'map',
    fig: 'Secession, December 1860 – June 1861',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  scales: { text: 'A balance of free and slave states. In the Senate, each state had two votes.', facts: s => { const y = M.balYear(s.c); return [['year', `${Math.floor(y)}`], ['free', `${M.countBy(y, 'F')}`], ['slave', `${M.countBy(y, 'S')}`]]; } },
  free: { text: 'Free states, where slavery was banned or being ended.', facts: s => [['now', `${M.countBy(M.balYear(s.c), 'F')}`], ['in 1861', `${M.countBy(1862, 'F')}`]] },
  slave: { text: 'Slave states, where slavery was legal.', facts: s => [['now', `${M.countBy(M.balYear(s.c), 'S')}`], ['in 1861', `${M.countBy(1862, 'S')}`]] },
  census: { text: 'Enslaved people in the United States, census by census (millions, rounded).', facts: () => M.ENSLAVED.map(([y, v]) => [`${y}`, `${v} million`]) },
  gin: { text: 'Eli Whitney’s cotton gin (1793) made cotton, and slavery, far more profitable.', facts: () => [] },
  land: { text: 'North America as paper relief.', facts: () => [] },
  freestates: { text: 'The free states in 1861.', facts: () => [] },
  slavestates: { text: 'Slave states that stayed in the Union: the border states.', facts: () => [['border states', M.BORDER.join(', ')]] },
  kansas: { text: 'Kansas, where free-state and proslavery settlers fought. It joined as a free state in January 1861.', facts: () => [['opened by', `the Kansas-Nebraska Act, ${M.KN}`]] },
  confederacy: { text: 'The eleven states that seceded and formed the Confederacy.', facts: s => [['seceded so far', `${M.seceded(M.secYear(s.c))} of ${M.SECEDE.length}`], ['first', `South Carolina, ${M.SECEDE[0][1]}`]] },
  line: { text: 'The Missouri Compromise line, 36°30′ north, in the Louisiana Purchase.', facts: () => [['drawn', `${M.MISSOURI.year}`], ['repealed', `${M.KN}`]] },
};
