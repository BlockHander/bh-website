// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const gl = k => M.GLANDS.find(q => q.key === k);
const zn = k => M.ZONES.find(z => z.key === k);
const glandNow = s => M.GLANDS[M.cycle(s, 'glands', M.GLANDS.length).k];
const zoneNow = s => M.ZONES[M.cycle(s, 'adrenal', M.ZONES.length).k];

export const PAGES = [
  {
    kicker: 'Chapter 5', title: 'Hormones and reproduction', sub: 'the endocrine glands, how hormones act and are controlled, and the reproductive cycle',
    body: `
      <p class="lede">The endocrine system is the body’s slow, long-lasting control system. Its glands release <b>hormones</b> into the blood, which carries them everywhere; only cells with the matching <b>receptor</b> respond.</p>
      <p>Compared with the nervous system, it acts more slowly (seconds to days, not milliseconds) but its effects last longer: growth, metabolism, water and salt balance, the stress response and reproduction. The two systems work together, and the <b>hypothalamus</b> is where they meet.</p>
      ${tbl(['gland', 'main hormones', 'does'], M.GLANDS.map(q => [q.name, q.makes, q.does]))}
      <p>The figure lights each gland in turn. Some organs not usually called glands also make hormones: the heart, kidneys, stomach and fat tissue among them.</p>`,
    cam: { target: [ST.glands, 6.2, 0], az: -12, el: 6, dist: 30 }, lit: 'thyroidE', look: {}, scene: 'glands',
    fig: 'The endocrine glands',
  },
  {
    kicker: '5.1', title: 'How hormones act', sub: 'receptors, second messengers, and steroids',
    body: `
      <p class="lede">A hormone does nothing until it binds a receptor. Where that receptor is depends on whether the hormone dissolves in water or in fat.</p>
      <ul>
        <li><b>Water-soluble hormones</b> (peptides and proteins such as insulin, and amine hormones like epinephrine) cannot cross the cell membrane. They bind a <b>receptor on the cell surface</b>, which sets off a <b>second messenger</b> inside, most often <b>cyclic AMP (cAMP)</b>. The second messenger activates enzymes, and the signal is amplified: one hormone molecule can change thousands of reactions.</li>
        <li><b>Lipid-soluble hormones</b> (steroids made from cholesterol, such as cortisol, estrogen and testosterone, and thyroid hormone) pass straight through the membrane and bind a <b>receptor inside the cell</b>. The hormone–receptor pair acts on DNA and changes which genes are read, so these effects are slower to start but last longer.</li>
      </ul>
      <p>The figure shows both: a peptide binding a surface receptor and cAMP spreading inside (left); a steroid entering and binding its receptor near the nucleus (right).</p>
      <p>A cell’s response also depends on how many receptors it has: with constant high hormone levels, cells can make fewer (<b>down-regulation</b>); with low levels, more (<b>up-regulation</b>).</p>`,
    cam: { target: [ST.receptors, 5.4, 0], az: -8, el: 6, dist: 40 }, lit: 'surfaceR', look: {}, scene: 'receptors',
    fig: 'Two ways in',
  },
  {
    kicker: '5.2', title: 'The hypothalamus and pituitary', sub: 'the master link between the brain and the glands',
    body: `
      <p class="lede">The pituitary gland, the size of a pea, hangs from the hypothalamus by a stalk. It has two parts that work completely differently.</p>
      <p>The <b>anterior pituitary</b> is glandular tissue. The hypothalamus sends it <b>releasing</b> and <b>inhibiting</b> hormones through a short set of blood vessels, the <b>portal system</b>, and in response it makes and releases its own hormones:</p>
      ${tbl(['hormone', 'target', 'effect'], M.ANTERIOR)}
      <p>The <b>posterior pituitary</b> is nervous tissue and makes no hormones. Neurons in the hypothalamus make two hormones, send them down their axons, and the posterior pituitary stores and releases them:</p>
      ${tbl(['hormone', 'target', 'effect'], M.POSTERIOR)}
      <p>The figure alternates the two routes: blood (red) to the anterior lobe, axons (blue) to the posterior.</p>`,
    cam: { target: [ST.pituitary, 5.0, 0], az: -10, el: 6, dist: 34 }, lit: 'anterior', look: {}, scene: 'pituitary',
    fig: 'Two lobes, two routes',
  },
  {
    kicker: '5.3', title: 'Negative feedback: the thyroid', sub: 'how hormone levels stay in range',
    body: `
      <p class="lede">Most hormones are controlled by <b>negative feedback</b>: the hormone’s own effect shuts down its release. The thyroid is the standard example.</p>
      <ol>
        <li>The hypothalamus releases <b>TRH</b> (thyrotropin-releasing hormone).</li>
        <li>TRH makes the anterior pituitary release <b>TSH</b> (thyroid-stimulating hormone).</li>
        <li>TSH makes the thyroid release <b>T₄ and T₃</b>, built from the amino acid tyrosine and iodine. Far more T₄ is made, but T₃ is the more potent; cells convert T₄ to T₃.</li>
        <li>T₃ and T₄ raise the metabolic rate of nearly every cell, and also feed back to the hypothalamus and pituitary to <b>slow TRH and TSH</b> release.</li>
      </ol>
      <p>When the level is low, feedback is weak, so more TRH and TSH flow and the level rises; when it is high, feedback is strong and release falls. The figure runs that loop.</p>
      <p>Too little iodine in the diet means too little thyroid hormone, so feedback is weak and TSH stays high, driving the gland to enlarge: a <b>goiter</b>. This is why table salt is iodized.</p>`,
    cam: { target: [ST.thyroid, 5.2, 0], az: -8, el: 6, dist: 38 }, lit: 'feedbackT', look: {}, scene: 'thyroid',
    fig: 'The loop that keeps it steady',
  },
  {
    kicker: '5.4', title: 'Blood glucose: insulin and glucagon', sub: 'two hormones from the pancreas, working in opposite directions',
    body: `
      <p class="lede">The pancreas is both a digestive gland and an endocrine one. Its <b>pancreatic islets</b> keep fasting blood glucose in a narrow range, about ${M.GLU.normal[0]}–${M.GLU.normal[1]} mg/dL.</p>
      <ul>
        <li>After a meal glucose rises; <b>beta cells</b> release <b>insulin</b>. Insulin lets muscle and fat cells take glucose up, and the liver stores it as <b>glycogen</b>. Glucose falls.</li>
        <li>Between meals glucose falls; <b>alpha cells</b> release <b>glucagon</b>. The liver breaks glycogen down and makes new glucose, releasing it into the blood. Glucose rises.</li>
      </ul>
      <p>The figure draws one illustrative day’s stretch: a meal at half an hour, the rise and the insulin response, then a dip hours later met by glucagon.</p>
      <p>In <b>diabetes mellitus</b> this fails: in <b>type 1</b> the immune system destroys the beta cells, so there is no insulin; in <b>type 2</b>, the more common, cells respond poorly to insulin. Glucose stays high (hyperglycemia); a fasting level of ${M.GLU.diabetes} mg/dL or more, on two tests, is the usual diagnostic cutoff (American Diabetes Association).</p>`,
    cam: { target: [ST.glucose, 4.4, 0], az: -6, el: 4, dist: 46 }, lit: 'glucoseG', look: {}, scene: 'glucose',
    fig: 'After a meal',
  },
  {
    kicker: '5.5', title: 'The adrenal glands and stress', sub: 'cortex and medulla',
    body: `
      <p class="lede">Each adrenal gland, on top of a kidney, is really two glands in one: an outer <b>cortex</b> that makes steroid hormones and an inner <b>medulla</b> that acts like part of the sympathetic nervous system.</p>
      ${tbl(['layer', 'makes', 'effect'], M.ZONES.map(z => [z.name, z.makes, z.does]))}
      <p>The stress response has two speeds:</p>
      <ul>
        <li><b>Fast:</b> sympathetic nerves stimulate the medulla, which releases <b>epinephrine</b> and <b>norepinephrine</b> (about 4 to 1) within seconds: heart rate, blood pressure and blood glucose rise.</li>
        <li><b>Slow:</b> the hypothalamus releases CRH, the pituitary ACTH, and the cortex <b>cortisol</b>, which over hours raises blood glucose (from protein and fat) and suppresses inflammation and the immune system. Long-term high cortisol has costs: muscle wasting, poor healing, more infections.</li>
      </ul>
      <p>The figure cuts the gland open and lights each layer in turn, from the outside in.</p>`,
    cam: { target: [ST.adrenal + 1, 4.6, 0], az: -6, el: 8, dist: 34 }, lit: 'fasc', look: {}, scene: 'adrenal',
    fig: 'The adrenal gland, outside in',
  },
  {
    kicker: '5.6', title: 'The ovarian and uterine cycles', sub: 'FSH, LH, estrogen and progesterone over about 28 days',
    body: `
      <p class="lede">The reproductive systems make <b>gametes</b>, eggs and sperm, each with ${M.CHROMO.gamete} chromosomes, by meiosis. In the male, the testes make sperm continuously from puberty, under FSH and testosterone (released in response to LH). In the female, eggs mature in a monthly cycle, which the figure draws over a typical ${M.DAYS} days (the shapes are illustrative).</p>
      <ul>
        <li><b>Days 1–${M.MENSES}, menses:</b> the uterine lining (endometrium) is shed.</li>
        <li><b>Follicular phase:</b> FSH makes a follicle in the ovary grow; the follicle makes <b>estrogen</b>, which rebuilds the lining.</li>
        <li><b>Ovulation, about day ${M.OVULATE}:</b> high estrogen switches the pituitary from negative to positive feedback, and an <b>LH surge</b> makes the follicle release its egg.</li>
        <li><b>Luteal phase:</b> the empty follicle becomes the <b>corpus luteum</b>, which makes <b>progesterone</b> (and estrogen) to keep the lining ready. With no pregnancy it breaks down after about two weeks; progesterone falls and menses begins again.</li>
      </ul>
      <p>Cycle length varies from person to person; the luteal phase is the more constant part, so ovulation is about 14 days <i>before</i> the next period.</p>`,
    cam: { target: [ST.cycle, 5.0, 0], az: -6, el: 4, dist: 38 }, lit: 'lhC', look: {}, scene: 'cycle',
    fig: 'One cycle',
  },
  {
    kicker: '5.7', title: 'Fertilization and pregnancy', sub: 'zygote, cleavage, implantation and hCG',
    body: `
      <p class="lede">Fertilization usually happens in the uterine tube. Of the many sperm that reach the egg, only one fuses with it, and the egg’s coat then blocks the rest.</p>
      <p>The fused cell, the <b>zygote</b>, has ${M.CHROMO.gamete} + ${M.CHROMO.gamete} = ${M.CHROMO.zygote} chromosomes. It divides by mitosis without growing (<b>cleavage</b>): 2 cells, 4, 8, then a solid ball, the <b>morula</b>, then a hollow <b>blastocyst</b> that implants in the uterine lining about a week after fertilization. The figure runs the first steps.</p>
      <p>The implanting blastocyst’s outer layer releases <b>human chorionic gonadotropin (hCG)</b>, which keeps the corpus luteum alive and making progesterone, so the lining is not shed. Pregnancy tests detect hCG. Later the placenta takes over making progesterone and estrogen.</p>
      <p>A full-term pregnancy lasts about ${M.WEEKS} weeks from fertilization (about 40 from the last menstrual period). Labor is an example of positive feedback: stretching of the cervix releases <b>oxytocin</b>, which strengthens contractions, which stretch the cervix more.</p>`,
    cam: { target: [ST.fert, 5.0, 0], az: -8, el: 6, dist: 32 }, lit: 'zygoteF', look: {}, scene: 'fert',
    fig: 'The first divisions',
  },
];

const gland = k => ({ text: `${gl(k).name}: ${gl(k).makes}; ${gl(k).does}.`, facts: s => [['lit now', glandNow(s).name]] });
const zone = k => ({ text: `${zn(k).name}: ${zn(k).makes}. ${zn(k).does}.`, facts: s => [['lit now', zoneNow(s).name]] });
export const PLATES = {
  bodyE: { text: 'The body, see-through, to show the endocrine glands.', facts: () => [['glands shown', `${M.GLANDS.length}`]] },
  hypothalamusE: gland('hypothalamusE'), pituitaryE: gland('pituitaryE'), pineal: gland('pineal'), thyroidE: gland('thyroidE'), parathyroid: gland('parathyroid'),
  thymus: gland('thymus'), adrenalE: gland('adrenalE'), pancreasE: gland('pancreasE'), gonads: gland('gonads'),
  cellsR: { text: 'Two target cells. A hormone affects only cells with its receptor.', facts: () => [['receptor', 'specific to one hormone']] },
  surfaceR: { text: 'A receptor in the cell membrane, for hormones that cannot cross it.', facts: () => [['hormones', 'peptides, proteins, epinephrine']] },
  innerR: { text: 'A receptor inside the cell, for hormones that diffuse through the membrane.', facts: () => [['hormones', 'steroids, thyroid hormone'], ['acts on', 'gene expression']] },
  hormoneR: { text: 'A peptide hormone (left) and a steroid hormone (right).', facts: s => [['now', M.recStep(M.U(s, 'receptors'))]] },
  cAMP: { text: 'Cyclic AMP, the most common second messenger: it relays and amplifies the signal inside the cell.', facts: () => [['made from', 'ATP']] },
  hypo: { text: 'The hypothalamus and the stalk (infundibulum) that holds the pituitary.', facts: () => [['makes', 'releasing hormones; ADH and oxytocin']] },
  anterior: { text: 'The anterior pituitary: glandular tissue, controlled by hormones arriving in portal blood.', facts: () => M.ANTERIOR.map(a => [a[0], a[1]]) },
  posterior: { text: 'The posterior pituitary: nervous tissue that stores and releases two hypothalamic hormones.', facts: () => M.POSTERIOR.map(a => [a[0], a[1]]) },
  pitH: { text: 'Hormones on the move: releasing hormones to the anterior lobe, ADH and oxytocin down axons to the posterior.', facts: s => [['route now', M.cycle(s, 'pituitary', 2).k ? 'axons (posterior)' : 'portal blood (anterior)']] },
  axisT: { text: 'The thyroid axis, top to bottom.', facts: () => M.AXIS.slice(0, 3).map((a, i) => [a, `releases ${M.AXIS_H[i]}`]) },
  thyroidT: { text: 'The thyroid gland: two lobes joined by an isthmus, in front of the trachea.', facts: () => [['needs', 'iodine'], ['more potent', 'T₃']] },
  downT: { text: 'Each hormone triggers the next gland down.', facts: s => [['release now', M.driveAt(M.U(s, 'thyroid')) > 0.5 ? 'high' : 'low']] },
  feedbackT: { text: 'Negative feedback: thyroid hormone slows the release of TRH and TSH.', facts: s => [['level now', M.levelAt(M.U(s, 'thyroid')) > 0.5 ? 'high: strong feedback' : 'low: weak feedback']] },
  levelT: { text: 'The level of thyroid hormone in the blood (relative).', facts: s => [['now', `${Math.round(100 * M.levelAt(M.U(s, 'thyroid')))}% of the scale`]] },
  glucoseG: { text: 'Blood glucose over five hours with a meal (illustrative).', facts: s => { const t = M.tGlu(M.U(s, 'glucose')); return [['now', `${Math.round(M.gluAt(t))} mg/dL`], ['hour', t.toFixed(1)]]; } },
  normalG: { text: 'The normal fasting range.', facts: () => [['range', `${M.GLU.normal[0]}–${M.GLU.normal[1]} mg/dL`], ['diabetes (fasting)', `${M.GLU.diabetes} mg/dL or more`]] },
  islets: { text: 'A pancreatic islet, with the two hormones it releases shown as bars.', facts: () => [['beta cells', 'insulin'], ['alpha cells', 'glucagon']] },
  insulin: { text: 'Insulin: released when glucose is high; lowers it.', facts: () => [['from', 'beta cells'], ['liver', 'stores glycogen']] },
  glucagon: { text: 'Glucagon: released when glucose is low; raises it.', facts: () => [['from', 'alpha cells'], ['liver', 'breaks down glycogen']] },
  kidneyA: { text: 'The kidney, with the adrenal gland on top.', facts: () => [['adrenal also called', 'suprarenal gland']] },
  glom: zone('glom'), fasc: zone('fasc'), retic: zone('retic'), medulla: zone('medulla'),
  hormonesC: { text: 'Hormone levels over a 28-day cycle (illustrative shapes): FSH, estrogen, today’s marker.', facts: s => [['day', `${Math.min(Math.floor(M.dayAt(M.U(s, 'cycle'))) + 1, M.DAYS)}`]] },
  lhC: { text: 'LH: its surge, set off by high estrogen, triggers ovulation.', facts: () => [['ovulation', `about day ${M.OVULATE}`]] },
  progC: { text: 'Progesterone, from the corpus luteum after ovulation.', facts: () => [['keeps', 'the lining ready for implantation']] },
  ovaryC: { text: 'The ovary: a follicle grows, ovulates, and becomes the corpus luteum.', facts: s => [['now', M.phase(M.dayAt(M.U(s, 'cycle')))]] },
  liningC: { text: 'The uterine lining: shed, rebuilt, maintained.', facts: s => [['now', M.phase(M.dayAt(M.U(s, 'cycle')))]] },
  eggF: { text: 'The egg (secondary oocyte), inside its coat.', facts: () => [['chromosomes', `${M.CHROMO.gamete}`]] },
  spermF: { text: 'Sperm reaching the egg.', facts: () => [['chromosomes each', `${M.CHROMO.gamete}`]] },
  zygoteF: { text: 'The zygote and its first divisions (cleavage).', facts: s => [['now', M.FERT[M.fertAt(M.U(s, 'fert'))]], ['chromosomes', `${M.CHROMO.zygote}`]] },
};
