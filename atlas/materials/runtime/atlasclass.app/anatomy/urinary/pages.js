// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const og = k => M.ORGANS.find(o => o.key === k);
const pt = k => M.PARTS.find(p => p.key === k);
const rs = k => M.RAAS.find(r => r.key === k);
const ogNow = s => M.ORGANS[M.cycle(s, 'organs', M.ORGANS.length).k];
const ptNow = s => M.PARTS[M.cycle(s, 'nephron', M.PARTS.length).k];
const rsNow = s => M.RAAS[M.cycle(s, 'raas', M.RAAS.length).k];

export const PAGES = [
  {
    kicker: 'Chapter 9', title: 'Kidneys and fluid balance', sub: 'filtration, reabsorption, urine, and the hormones that hold blood volume and pH steady',
    body: `
      <p class="lede">The kidneys clean the blood. They filter about ${M.FILT_L} liters of fluid a day out of it, take back nearly all of it, and let go of a liter or two of urine carrying what the body doesn’t want.</p>
      ${tbl(['organ', 'does'], M.ORGANS.map(o => [o.name, o.does]))}
      <p>Making urine is how the kidneys do much more than remove waste. They:</p>
      <ul>${M.JOBS.map(j => `<li>${j};</li>`).join('')}</ul>
      <p>The figure lights each organ of the urinary system in turn. The kidneys sit high at the back of the abdomen, behind the peritoneum, partly protected by the lower ribs.</p>`,
    cam: { target: [ST.organs, 5.6, 0], az: -10, el: 6, dist: 20 }, lit: 'kidneys', look: {}, scene: 'organs',
    fig: 'The urinary system',
  },
  {
    kicker: '9.1', title: 'The nephron', sub: 'the kidney’s working unit',
    body: `
      <p class="lede">Each kidney has about a million <b>nephrons</b>. Each one filters a little blood and turns the filtrate into urine.</p>
      ${tbl(['part', 'does'], M.PARTS.map(p => [p.name, p.does]))}
      <p>The kidney has an outer <b>cortex</b>, where the glomeruli and convoluted tubules lie, and an inner <b>medulla</b>, into which the loops and collecting ducts dip. Many nephrons drain into each collecting duct; the ducts empty into the renal pelvis and then the ureter.</p>
      <p>Every part of the tubule is wrapped in its own capillaries, the <b>peritubular capillaries</b>, so whatever the tubule takes back goes straight into the blood. The figure lights each part in turn as filtrate flows through.</p>`,
    cam: { target: [ST.nephron - 1, 4.6, 0], az: -6, el: 6, dist: 34 }, lit: 'glom', look: {}, scene: 'nephron',
    fig: 'One nephron',
  },
  {
    kicker: '9.2', title: 'Filtration', sub: 'the glomerulus and the glomerular filtration rate',
    body: `
      <p class="lede">Urine making starts with a crude filter. Blood pressure in the glomerulus pushes water and small solutes out of the capillaries into the capsule.</p>
      ${tbl(['in the blood', 'into the filtrate?'], M.FILTERED)}
      <p>Glomerular pressure is high because the arteriole bringing blood in (<b>afferent</b>) is wider than the one taking it out (<b>efferent</b>). The figure shows small molecules passing into the capsule while cells and proteins stay in the capillaries; protein in the urine is a sign of glomerular damage.</p>
      <p>The <b>glomerular filtration rate</b> (GFR) is the volume of filtrate made by both kidneys per minute: about ${M.GFR.men} mL/min in men and ${M.GFR.women} in women. Per day:</p>
      <p class="eq">${M.GFR.men} mL/min × ${M.MIN_DAY} min/day = ${M.GFR.men * M.MIN_DAY} mL ≈ ${M.FILT_L} L/day</p>
      <p>That is many times the body’s whole plasma volume, filtered again and again each day. A falling GFR is the main measure of kidney failure.</p>`,
    cam: { target: [ST.filter - 0.6, 5.4, 0], az: -8, el: 8, dist: 34 }, lit: 'glomF', look: {}, scene: 'filter',
    fig: 'The filter',
  },
  {
    kicker: '9.3', title: 'Reabsorption and secretion', sub: 'taking back what the body needs',
    body: `
      <p class="lede">Filtration takes out the useful with the useless. The tubule then takes back what the body needs (<b>reabsorption</b>) and adds a few things it wants rid of (<b>secretion</b>).</p>
      <ul>
        <li>About ${M.REABS}% of the filtrate is reabsorbed, so ${M.FILT_L} L of filtrate becomes about ${M.URINE[0]}–${M.URINE[1]} L of urine a day.</li>
        <li>The <b>proximal convoluted tubule</b> does most of it: most of the water and Na⁺, and almost all glucose and amino acids, often by transporters that move them with Na⁺.</li>
        <li>Transporters have a maximum rate. When blood glucose is very high, as in untreated diabetes, more is filtered than can be taken back, and glucose spills into the urine.</li>
        <li><b>Secretion</b> moves H⁺, K⁺, and some drugs and toxins from the blood into the tubule.</li>
      </ul>
      <p>The figure tracks the share of the filtrate still in the tubule at each stage (illustrative fractions) as water and solutes return to the peritubular capillaries.</p>`,
    cam: { target: [ST.reabs + 1.4, 4.4, 0], az: -6, el: 6, dist: 40 }, lit: 'reabsorbed', look: {}, scene: 'reabs',
    fig: 'Taking it back',
  },
  {
    kicker: '9.4', title: 'ADH and concentrated urine', sub: 'how the kidneys save water',
    body: `
      <p class="lede">The kidneys can make urine much more concentrated than blood when water is short, or very dilute when there is extra. The final say is at the collecting duct.</p>
      <p>The nephron loops make the medulla around the collecting ducts very salty, saltier the deeper it goes. Whether water leaves the duct for that salty tissue depends on <b>antidiuretic hormone (ADH)</b>, made in the hypothalamus and released from the posterior pituitary:</p>
      <ul>
        <li><b>Dehydrated:</b> blood gets more concentrated; the hypothalamus senses it and releases ADH. ADH makes collecting duct cells insert <b>aquaporins</b>, water channels; water flows out into the medulla by osmosis and returns to the blood. Urine is small in volume and concentrated.</li>
        <li><b>Well hydrated:</b> little ADH, few aquaporins; water stays in the duct. Urine is plentiful and dilute.</li>
      </ul>
      <p>The figure alternates the two. Alcohol blocks ADH release, which is why drinking makes you urinate more and can leave you dehydrated. The body must make at least about 500 mL of urine a day to clear its wastes.</p>`,
    cam: { target: [ST.adh, 5.0, 0], az: -6, el: 6, dist: 32 }, lit: 'aquaporins', look: {}, scene: 'adh',
    fig: 'Water channels',
  },
  {
    kicker: '9.5', title: 'Blood pressure hormones', sub: 'renin, angiotensin, aldosterone, and ANP',
    body: `
      <p class="lede">The kidneys hold blood pressure steady over hours and days by controlling how much salt and water the body keeps. The main tool is a chain of hormones, the <b>renin–angiotensin–aldosterone system</b>.</p>
      <ol>${M.RAAS.map(r => `<li><b>${r.name}:</b> ${r.say}.</li>`).join('')}</ol>
      <p>The figure walks the loop. Its opposite number is <b>atrial natriuretic peptide (ANP)</b>, released by the heart’s atria when they are overstretched by too much blood volume: it raises GFR and blocks aldosterone and ADH, so more Na⁺ and water leave in the urine and pressure falls.</p>
      <p>Many blood pressure drugs act on this chain: <b>ACE inhibitors</b> block the making of angiotensin II, and <b>diuretics</b> make the kidneys excrete more salt and water.</p>`,
    cam: { target: [ST.raas, 5.6, 0], az: -6, el: 6, dist: 44 }, lit: 'ang2', look: {}, scene: 'raas',
    fig: 'The RAAS loop',
  },
  {
    kicker: '9.6', title: 'Acid–base balance', sub: 'buffers, the lungs and the kidneys',
    body: `
      <p class="lede">Metabolism makes acid all the time, yet blood pH stays between ${M.PH_RANGE[0]} and ${M.PH_RANGE[1]}. Three defenses, at three speeds, keep it there.</p>
      <ol>
        <li><b>Buffers</b> (seconds). The main one in blood is the <b>bicarbonate buffer</b>: CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻. Bicarbonate soaks up added H⁺; carbonic acid gives H⁺ back when blood turns basic.</li>
        <li><b>The lungs</b> (minutes): breathing faster blows off CO₂, removing acid; slower breathing keeps it.</li>
        <li><b>The kidneys</b> (hours to days): they secrete H⁺ into the urine and reabsorb and make bicarbonate. Only the kidneys actually remove non-volatile acid from the body.</li>
      </ol>
      <p>At normal pH, blood holds about ${M.RATIO} bicarbonate for each carbonic acid. The pH depends on that ratio (with carbonic acid’s pKa of ${M.PKA}):</p>
      <p class="eq">pH = ${M.PKA} + log(HCO₃⁻ / H₂CO₃) = ${M.PKA} + log ${M.RATIO} ≈ ${M.phOf(M.RATIO).toFixed(2)}</p>
      <p>The figure adds acid, which uses up bicarbonate and drops the ratio and the pH, then lets the lungs and kidneys restore it. Below ${M.PH_RANGE[0]} is <b>acidosis</b>; above ${M.PH_RANGE[1]}, <b>alkalosis</b>. Urine pH, by contrast, can range from 4.5 to 8.0 as the kidneys dump acid or base.</p>`,
    cam: { target: [ST.ph, 4.4, 0], az: -6, el: 6, dist: 34 }, lit: 'bicarb', look: {}, scene: 'ph',
    fig: 'The 20 : 1 buffer',
  },
];

const organ = k => ({ text: `${og(k).name}: ${og(k).does}.`, facts: s => [['lit now', ogNow(s).name]] });
const part = k => ({ text: `${pt(k).name}: ${pt(k).does}.`, facts: s => [['lit now', ptNow(s).name]] });
const step = k => ({ text: `${rs(k).name}: ${rs(k).say}.`, facts: s => [['lit now', rsNow(s).name]] });
export const PLATES = {
  bodyU: { text: 'The body, see-through.', facts: () => [['urine a day', `about ${M.URINE[0]}–${M.URINE[1]} L`]] },
  kidneys: organ('kidneys'), ureters: organ('ureters'), bladder: organ('bladder'), urethra: organ('urethra'),
  regions: { text: 'The kidney’s cortex and medulla.', facts: () => [['nephrons per kidney', 'about a million']] },
  glom: part('glom'), capsule: part('capsule'), pct: part('pct'), loop: part('loop'), dct: part('dct'), duct: part('duct'),
  filtrateN: { text: 'Filtrate flowing through the nephron.', facts: () => [['made per day', `about ${M.FILT_L} L`]] },
  capsuleF: { text: 'The glomerular capsule.', facts: () => [['GFR', `about ${M.GFR.men} mL/min (men), ${M.GFR.women} (women)`]] },
  glomF: { text: 'The glomerulus: capillaries under high pressure.', facts: () => [['afferent arteriole', 'wider than the efferent']] },
  passes: { text: 'What is filtered and what stays.', facts: () => M.FILTERED },
  tubuleR: { text: 'The tubule, where filtrate becomes urine.', facts: () => [['reabsorbed', `about ${M.REABS}%`]] },
  peritub: { text: 'Peritubular capillaries.', facts: () => [['receive', 'everything reabsorbed']] },
  reabsorbed: { text: 'Water and solutes returning to the blood.', facts: () => [['glucose', 'almost all, in the proximal tubule']] },
  volumeR: { text: 'The share of the filtrate still in the tubule (illustrative).', facts: () => M.SEGS.map(([n, f]) => [n, `${Math.round(f * 100)}%`]) },
  medullaU: { text: 'The medulla, saltier with depth.', facts: () => [['made salty by', 'the nephron loops']] },
  ductA: { text: 'A collecting duct.', facts: s => [['ADH now', M.adhAt(M.U(s, 'adh')) > 0.5 ? 'high' : 'low']] },
  aquaporins: { text: 'Aquaporins, inserted under ADH.', facts: () => [['let', 'water leave the duct by osmosis']] },
  waterA: { text: 'Water leaving the duct.', facts: () => [['returns to', 'the blood']] },
  urineA: { text: 'Urine leaving the collecting duct.', facts: s => [['now', M.adhAt(M.U(s, 'adh')) > 0.5 ? 'small volume, concentrated' : 'large volume, dilute']] },
  lowbp: step('lowbp'), renin: step('renin'), ace: step('ace'), ang2: step('ang2'), aldo: step('aldo'), upbp: step('upbp'),
  raasArrows: { text: 'The renin–angiotensin–aldosterone loop.', facts: () => [['opposed by', 'ANP from the heart']] },
  bicarb: { text: 'Bicarbonate, the buffer’s base.', facts: () => [['normal ratio', `${M.RATIO} : 1`]] },
  carbonic: { text: 'Carbonic acid, the buffer’s acid.', facts: () => [['made from', 'CO₂ and water (carbonic anhydrase)']] },
  phScale: { text: 'Blood pH.', facts: s => [['now', M.phOf(M.ratioAt(M.U(s, 'ph'))).toFixed(2)], ['normal', `${M.PH_RANGE[0]}–${M.PH_RANGE[1]}`]] },
};
