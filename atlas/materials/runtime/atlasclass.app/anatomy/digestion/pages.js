// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const org = k => M.ORGANS.find(o => o.key === k);
const orgNow = s => M.ORGANS[M.cycle(s, 'tract', M.ORGANS.length).k];
const sp = k => M.SPLIT.find(p => p.key === k);
const dc = k => M.DUCTS.find(d => d.key === k);
const at = k => M.ATP.find(a => a.key === k);
const mk = M.MEAL, kc = M.KCAL;

export const PAGES = [
  {
    kicker: 'Chapter 8', title: 'Digestion and metabolism', sub: 'the digestive tract, chemical digestion, absorption, and how cells get energy from food',
    body: `
      <p class="lede">Food is made of large molecules that can’t cross a cell membrane. Digestion breaks them into small ones that can be absorbed into the blood; metabolism then turns them into energy and building materials.</p>
      <p>The <b>alimentary canal</b> is one long tube from mouth to anus; the <b>accessory organs</b> (teeth, tongue, salivary glands, liver, gallbladder, pancreas) help but food never passes through them. The figure lights each in turn:</p>
      ${tbl(['organ', 'does'], M.ORGANS.map(o => [o.name, o.does]))}
      <p>Along the way the system carries out six processes: <b>ingestion</b>, <b>propulsion</b> (swallowing, peristalsis), <b>mechanical digestion</b> (chewing, churning), <b>chemical digestion</b> (enzymes), <b>absorption</b>, and <b>defecation</b>. In the large intestine water is absorbed, and trillions of bacteria ferment leftover fiber and make some vitamins (vitamin K and some B vitamins).</p>`,
    cam: { target: [ST.tract, 6.2, 0], az: -10, el: 6, dist: 22 }, lit: 'stomach', look: {}, scene: 'tract',
    fig: 'The digestive system',
  },
  {
    kicker: '8.1', title: 'Mouth, esophagus and stomach', sub: 'chewing, swallowing, peristalsis, acid',
    body: `
      <p class="lede">In the mouth, chewing tears food apart and saliva moistens it and starts digesting starch, forming a soft lump, the <b>bolus</b>.</p>
      <p>Swallowing pushes the bolus into the pharynx; the epiglottis folds over the larynx so food goes down the <b>esophagus</b>, not the airway. Then <b>peristalsis</b> takes over: a ring of muscle contracts behind the bolus and relaxes ahead of it, and the wave moves down. Because it is a squeeze, not a fall, you can swallow lying down, or upside down. The figure runs one wave.</p>
      <p>The <b>stomach</b> stores food and churns it with gastric juice:</p>
      <ul>
        <li><b>Hydrochloric acid</b> makes the contents very acidic, pH ${M.PH[0]}–${M.PH[1]}: it kills most microbes and unfolds proteins.</li>
        <li><b>Pepsin</b>, made as inactive pepsinogen and activated by the acid, starts digesting protein.</li>
        <li>A thick layer of <b>mucus</b> protects the stomach wall from its own acid; when it fails, an ulcer forms (often linked to the bacterium <i>H. pylori</i>).</li>
      </ul>
      <p>The result, a soupy <b>chyme</b>, is let into the small intestine a little at a time through the pyloric sphincter.</p>`,
    cam: { target: [ST.esoph, 5.0, 0], az: -10, el: 6, dist: 32 }, lit: 'squeeze', look: {}, scene: 'esoph',
    fig: 'Peristalsis',
  },
  {
    kicker: '8.2', title: 'Chemical digestion', sub: 'enzymes break polymers into monomers',
    body: `
      <p class="lede">Each nutrient is a polymer, a chain of smaller units. Digestive enzymes cut the bonds between the units, adding a water molecule each time: <b>hydrolysis</b>.</p>
      ${tbl(['nutrient', 'broken into', 'enzymes', 'where'], M.SPLIT.map(p => [p.name, p.into, p.enzyme, p.where]))}
      <p>Each enzyme fits one kind of bond, the way a key fits one lock, which is why it takes several enzymes, in several places, to digest a meal. The figure cuts each polymer in turn.</p>
      <p>Fat is special: it doesn’t mix with water, so it clumps. <b>Bile</b> from the liver breaks it into tiny droplets (<b>emulsification</b>), giving lipase much more surface to work on. Bile has no enzymes; it works like dish soap.</p>
      <p>The last steps of carbohydrate and protein digestion happen right at the surface of the small intestine, by <b>brush-border enzymes</b> on its cells. People with lactose intolerance make too little of one of these, lactase.</p>`,
    cam: { target: [ST.enzymes, 5.4, 0], az: -6, el: 6, dist: 30 }, lit: 'carb', look: {}, scene: 'enzymes',
    fig: 'Cutting the chains',
  },
  {
    kicker: '8.3', title: 'Absorption in the small intestine', sub: 'folds, villi and microvilli',
    body: `
      <p class="lede">Nearly all absorption happens in the small intestine, about ${M.SI.m} m (${M.SI.ft} ft) long in a living person. What matters most is its surface.</p>
      <p>Three levels of folding multiply that surface:</p>
      <ul>
        <li><b>Circular folds</b> of the wall itself.</li>
        <li><b>Villi</b>, finger-like projections about a millimeter tall, covering the folds.</li>
        <li><b>Microvilli</b>, the “brush border”, on every absorptive cell.</li>
      </ul>
      <p>Together they raise the absorptive area more than ${M.SI.fold}-fold, to about ${M.SI.area} m².</p>
      <p>Each villus holds a capillary bed and a central lymph capillary, the <b>lacteal</b>. Sugars, amino acids, water and minerals enter the blood capillaries and go first to the liver through the <b>hepatic portal vein</b>, which processes and stores them. Fats are packed into <b>chylomicrons</b> and enter the lacteals, reaching the blood later through the lymphatic system. The figure shows both routes.</p>
      <p>In <b>celiac disease</b>, an immune reaction to gluten flattens the villi, and absorption falls sharply.</p>`,
    cam: { target: [ST.villi, 4.6, 0], az: -8, el: 10, dist: 38 }, lit: 'villus', look: {}, scene: 'villi',
    fig: 'A forest of villi',
  },
  {
    kicker: '8.4', title: 'The liver, gallbladder and pancreas', sub: 'what drains into the duodenum',
    body: `
      <p class="lede">The first part of the small intestine, the <b>duodenum</b>, receives three things at once: acidic chyme from the stomach, bile, and pancreatic juice.</p>
      ${tbl(['', 'from', 'does'], M.DUCTS.map(d => [d.name, d.from, d.does]))}
      <p>Bicarbonate from the pancreas matters as much as its enzymes: intestinal enzymes work best near neutral pH, and the duodenum’s lining has none of the stomach’s protection against acid.</p>
      <p>The <b>liver</b> does far more than make bile. It is the body’s chemical factory: it stores glycogen, vitamins and iron; makes plasma proteins like albumin and fibrinogen; turns ammonia from protein breakdown into <b>urea</b>; and detoxifies drugs and alcohol. Nutrient-rich blood from the gut reaches it first, through the hepatic portal vein.</p>
      <p>The figure lights each source in turn as bile (blue), pancreatic juice (red) and chyme (dark) flow into the duodenum.</p>`,
    cam: { target: [ST.ducts - 0.4, 5.2, 0], az: -8, el: 6, dist: 42 }, lit: 'bile', look: {}, scene: 'ducts',
    fig: 'Into the duodenum',
  },
  {
    kicker: '8.5', title: 'Cellular respiration', sub: 'turning glucose into ATP',
    body: `
      <p class="lede">Absorbed glucose is the cells’ main fuel. Cellular respiration releases its energy step by step and stores it in <b>ATP</b>, the cell’s energy currency.</p>
      <p class="eq">glucose + 6 O₂ → 6 CO₂ + 6 H₂O + ATP (and heat)</p>
      ${tbl(['stage', 'where', 'ATP per glucose', 'needs O₂'], M.ATP.map(a => [a.name, a.where, a.n, a.o2]))}
      <p>In all, aerobic respiration nets about ${at('glyc').n} + ${at('krebs').n} + ${at('etc').n} = ${M.ATP_TOTAL} ATP per glucose, nearly all from the electron transport chain, which needs O₂. Without O₂, cells fall back on glycolysis alone, ${at('glyc').n} ATP per glucose, turning pyruvate into lactic acid; that is how muscle makes a burst of ATP in a sprint.</p>
      <p>Fats and proteins feed the same pathway: fatty acids are cut into two-carbon pieces that enter the Krebs cycle, and amino acids, after their nitrogen is removed (and turned into urea), enter at several points. The figure fills in the ATP stage by stage.</p>`,
    cam: { target: [ST.atp - 1, 3.6, 0], az: -6, el: 6, dist: 36 }, lit: 'etc', look: {}, scene: 'atp',
    fig: 'ATP from one glucose',
  },
  {
    kicker: '8.6', title: 'Energy and nutrition', sub: 'calories, metabolic rate and balance',
    body: `
      <p class="lede">Food energy is measured in kilocalories (kcal), the “Calories” on food labels. Carbohydrate and protein give about ${kc.carb} kcal per gram; fat gives about ${kc.fat}, more than twice as much.</p>
      <p>For an example meal of ${mk.carb} g carbohydrate, ${mk.prot} g protein and ${mk.fat} g fat (hypothetical):</p>
      <p class="eq">${mk.carb} × ${kc.carb} + ${mk.prot} × ${kc.prot} + ${mk.fat} × ${kc.fat} = ${mk.carb * kc.carb} + ${mk.prot * kc.prot} + ${mk.fat * kc.fat} = ${M.mealKcal(mk)} kcal</p>
      <p>The figure builds that total. The body spends energy three ways: the <b>basal metabolic rate</b> (keeping cells alive at rest: the largest share for most people), physical activity, and digesting food. When intake matches spending, weight stays steady; extra is stored, mostly as fat, which packs the most energy per gram.</p>
      <p>Besides energy, food supplies what the body can’t make: essential amino acids and fatty acids, <b>vitamins</b> (fat-soluble A, D, E, K, stored in the body; water-soluble B and C, not stored) and <b>minerals</b> such as calcium, iron and iodine.</p>`,
    cam: { target: [ST.kcal, 3.6, 0], az: -6, el: 6, dist: 38 }, lit: 'meal', look: {}, scene: 'kcal',
    fig: 'Counting the energy',
  },
];

const organ = k => ({ text: `${org(k).name}: ${org(k).does}.`, facts: s => [['part of', org(k).tract ? 'the tract' : 'the accessory organs'], ['lit now', orgNow(s).name]] });
const split = k => ({ text: `${sp(k).name} → ${sp(k).into}.`, facts: () => [['enzymes', sp(k).enzyme], ['where', sp(k).where]] });
const duct = k => ({ text: `${dc(k).name}, from the ${dc(k).from}.`, facts: () => [['does', dc(k).does]] });
const stage = k => ({ text: `${at(k).name}, in the ${at(k).where}.`, facts: () => [['ATP', `${at(k).n} per glucose`], ['O₂', at(k).o2]] });
export const PLATES = {
  bodyD: { text: 'The body, see-through.', facts: () => [['small intestine', `about ${M.SI.m} m long`]] },
  mouth: organ('mouth'), esophagus: organ('esophagus'), stomach: organ('stomach'), liver: organ('liver'), pancreas: organ('pancreas'), small: organ('small'), large: organ('large'), rectum: organ('rectum'),
  esoTube: { text: 'The esophagus, with rings of circular muscle.', facts: () => [['moves food by', 'peristalsis']] },
  stomachE: { text: 'The stomach.', facts: () => [['pH of contents', `${M.PH[0]}–${M.PH[1]}`], ['enzyme', 'pepsin']] },
  squeeze: { text: 'The contracting ring of muscle behind the bolus.', facts: () => [['wave', 'peristalsis']] },
  bolus: { text: 'A bolus: chewed food mixed with saliva.', facts: s => [['position', `${Math.round(100 * M.U(s, 'esoph'))}% of the way down`]] },
  carb: split('carb'), prot: split('prot'), fat: split('fat'),
  enzymeD: { text: 'A digestive enzyme, cutting bonds by hydrolysis.', facts: () => [['adds', 'one water molecule per bond']] },
  wall: { text: 'The small intestine’s wall.', facts: () => [['absorptive area', `about ${M.SI.area} m²`]] },
  villus: { text: 'Villi, each with a capillary bed and a lacteal.', facts: () => [['raise the area', `with folds and microvilli, more than ${M.SI.fold}-fold`]] },
  capV: { text: 'Blood capillaries in the villi.', facts: () => [['take up', 'sugars, amino acids, water, minerals'], ['go first to', 'the liver']] },
  lacteal: { text: 'Lacteals: lymph capillaries.', facts: () => [['take up', 'fats, as chylomicrons']] },
  nutrients: { text: 'Absorbed nutrients.', facts: () => [['dark', 'to the blood'], ['blue', 'to the lymph']] },
  bile: duct('bile'), juice: duct('juice'), cck: duct('cck'),
  flowsD: { text: 'Bile, pancreatic juice and chyme meeting in the duodenum.', facts: () => [['bicarbonate', 'neutralizes the acid']] },
  glucoseA: { text: 'Glucose, split into two pyruvate.', facts: () => [['glycolysis', `${at('glyc').n} ATP, no O₂ needed`]] },
  mito: { text: 'A mitochondrion.', facts: () => [['makes', `about ${at('krebs').n + at('etc').n} of the ${M.ATP_TOTAL} ATP`]] },
  glyc: stage('glyc'), krebs: stage('krebs'), etc: stage('etc'),
  perGram: { text: 'Energy per gram of each nutrient.', facts: () => [['carbohydrate', `${kc.carb} kcal`], ['protein', `${kc.prot} kcal`], ['fat', `${kc.fat} kcal`]] },
  meal: { text: 'An example meal’s energy, nutrient by nutrient (hypothetical).', facts: () => [['total', `${M.mealKcal(mk)} kcal`]] },
};
