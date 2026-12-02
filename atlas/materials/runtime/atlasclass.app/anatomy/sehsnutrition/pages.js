// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';
import { tex } from '../engine/tex.js';

const f = M.f;
const mac = k => M.MACROS.find(m => m.key === k);
const share = k => Math.round(100 * M.mealKcal(k) / M.MEAL_KCAL);
const sys = k => M.SYSTEMS.find(x => x.key === k);
const range = a => `${a[0]}–${a[1]}`;

export const PAGES = [
  {
    kicker: 'Chapter 5', title: 'Nutrition and energy systems', sub: 'water, fuel, and how muscle makes its ATP',
    body: `
      <p class="lede">An athlete runs on water and food. Water carries, cools and cushions; food supplies the fuel that three energy systems turn into ATP, the only energy a muscle can use.</p>
      <p>Water is about ${100 * M.TBW_FRAC}% of an adult’s body mass: ${f(M.TBW)} L in a ${M.BM} kg adult. The share is lower in people with more body fat (adipose tissue holds little water) and higher in infants. It sits in two main compartments, separated by cell membranes:</p>
      ${tbl(['compartment', 'volume', 'where'], M.COMPART.slice(0, 3).map(c => [c.name, `${f(c.L, 1)} L`, c.is]))}
      <p>The <b>intracellular fluid</b> is rich in potassium; the <b>extracellular fluid</b> (interstitial fluid and plasma) is rich in sodium and chloride. Water moves freely between them by osmosis, toward whichever side has more dissolved particles, so the body controls where water goes by controlling its <b>electrolytes</b>.</p>
      <p>Water in the body is a <b>transport medium</b> (plasma carries glucose, oxygen, hormones and heat), a <b>coolant</b> (sweat evaporating from the skin carries heat away), a <b>lubricant</b> (synovial fluid in joints), a <b>reactant</b> (hydrolysis reactions) and a <b>cushion</b> (around the brain and spinal cord).</p>
      <p>This chapter follows water first (balance, sweat, dehydration), then food (macronutrients, micronutrients, fueling), then the energy systems that turn fuel into ATP.</p>`,
    cam: { target: [ST.body, 4.6, 0], az: -8, el: 10, dist: 50 }, lit: 'icf', look: {}, scene: 'body',
    fig: 'Where the body’s water is',
  },
  {
    kicker: 'A.2.1 · IB SEHS', title: 'Water balance', sub: 'water in equals water out, kept there by thirst and the kidneys',
    body: `
      <p class="lede">Over a day the body takes in about as much water as it loses. At rest, for a typical adult, both sides come to about ${M.IN_TOT} mL.</p>
      ${tbl(['water in', 'mL', '%', 'water out', 'mL', '%'], M.OUT.map((o, i) => { const x = M.IN[i]; return [x ? x.name : '', x ? x.mL : '', x ? M.pct(x.mL, M.IN_TOT) : '', o.name, o.mL, M.pct(o.mL, M.OUT_TOT)]; }))}
      <p><b>Metabolic water</b> is made by aerobic respiration, when oxygen takes the hydrogen at the end of the electron transport chain. <b>Insensible losses</b> are water that evaporates from the skin and leaves in breath without our noticing.</p>
      <p>The <b>kidneys</b> are the main regulator. When the plasma becomes more concentrated (after sweating, or without drinking), osmoreceptors in the <b>hypothalamus</b> detect it. They trigger <b>thirst</b>, and the posterior pituitary releases <b>antidiuretic hormone (ADH)</b>, which makes the collecting ducts of the kidneys reabsorb more water: less urine, and more concentrated. When blood volume falls, <b>aldosterone</b> from the adrenal cortex makes the kidneys keep more sodium, and water follows it.</p>
      <p><b>Electrolytes</b> (sodium, potassium, chloride, calcium, magnesium) are ions dissolved in body fluids. They carry the charges for nerve impulses and muscle contraction and set where water goes. Sweat carries sodium and chloride with it, so heavy sweating loses electrolytes as well as water.</p>
      <p>In exercise the output side changes most: sweat, a few hundred mL a day at rest, can reach more than a liter an hour.</p>`,
    cam: { target: [ST.balance, 6.2, 0], az: -6, el: 8, dist: 52 }, lit: 'output', look: {}, scene: 'balance',
    fig: 'Water in, water out',
  },
  {
    kicker: 'A.2.1 · IB SEHS', title: 'Measuring sweat loss', sub: 'a sweat rate from the bathroom scales',
    body: `
      <p class="lede">The simplest way to measure sweat loss is to weigh the athlete before and after exercise. Almost all the short-term change in body mass is water, and 1 kg of water is 1 L.</p>
      <p>A hypothetical runner, towelled dry and weighed in the same light clothing, runs for ${M.RUNW.hours} h:</p>
      ${tbl(['', ''], [['mass before', `${f(M.RUNW.pre, 1)} kg`], ['mass after', `${f(M.RUNW.post, 1)} kg`], ['drunk during the run', `${M.RUNW.drink} L`], ['urine passed', `${M.RUNW.urine} L`]])}
      <div class="eq">${tex(String.raw`\text{sweat loss} = \Delta\text{mass} + \text{fluid drunk} - \text{urine} = ${f(M.MASS_LOSS, 1)} + ${M.RUNW.drink} - ${M.RUNW.urine} = ${f(M.SWEAT_L, 2)}\ \text{L}`)}</div>
      <div class="eq">${tex(String.raw`\text{sweat rate} = \frac{${f(M.SWEAT_L, 2)}\ \text{L}}{${M.RUNW.hours}\ \text{h}} = ${f(M.SWEAT_RATE, 1)}\ \text{L/h} \qquad \text{mass lost} = \frac{${f(M.MASS_LOSS, 1)}}{${f(M.RUNW.pre, 1)}} = ${f(M.LOSS_PCT, 1)}\%`)}</div>
      <p>The drink and the urine must be counted: the runner sweated more than the scales alone show. A loss of ${f(M.LOSS_PCT, 1)}% of body mass is just under the ${M.DEHYD_PCT}% at which endurance performance usually starts to suffer.</p>
      <p>Sweat also carries sodium. At a typical ${M.RUNW.naSweat} mmol/L (it varies several-fold between people), ${f(M.SWEAT_L, 2)} L of sweat holds ${f(M.NA_MMOL)} mmol, about ${f(M.NA_MG / 1000, 1)} g of sodium.</p>
      <p>To rehydrate after exercise, athletes are advised to drink about ${M.REPLACE[0]}–${M.REPLACE[1]} L for every kg lost, more than was lost because urine keeps flowing as they drink: here ${f(M.REPLACE[0] * M.MASS_LOSS, 1)}–${f(M.REPLACE[1] * M.MASS_LOSS, 1)} L, with some sodium to help the body hold it.</p>
      <p>Sweat rates range from under 0.5 to over 2 L/h, rising with heat, humidity, intensity, body size and heat acclimatization, which is why a personal measurement beats a general rule.</p>`,
    cam: { target: [ST.sweat, 5.0, 0], az: -10, el: 10, dist: 42 }, lit: 'sweatdrops', look: {}, scene: 'sweat',
    fig: 'Weighed before and after',
  },
  {
    kicker: 'A.2.1 · IB SEHS', title: 'Dehydration and hyponatremia', sub: 'too little water, and too much',
    body: `
      <p class="lede">Plasma sodium normally sits between ${M.NA.lo} and ${M.NA.hi} mmol/L. Lose water faster than sodium and the plasma concentrates; drink far more water than is lost and it dilutes. Either way water crosses cell membranes, and the cells change size.</p>
      <p><b>Dehydration</b> is a body-water deficit. Losing more than about ${M.DEHYD_PCT}% of body mass impairs endurance performance and concentration. Its effects:</p>
      <ul>
        <li>plasma volume falls, so <b>stroke volume falls</b> and heart rate rises to hold cardiac output (<b>cardiovascular drift</b>);</li>
        <li>skin blood flow and sweating fall, so <b>core temperature rises</b> faster and the risk of heat illness grows;</li>
        <li>exercise feels harder (higher rating of perceived exertion); urine is dark and scanty; thirst, headache and dizziness follow.</li>
      </ul>
      <p>The concentrated plasma draws water <i>out of</i> the cells: in the figure, at ${M.NA.dehyd} mmol/L, a cell shrinks to ${Math.round(100 * M.cellVol(M.NA.dehyd))}% of its volume.</p>
      <p><b>Hyponatremia</b> is plasma sodium below ${M.NA.lo} mmol/L. In sport it mostly comes from <b>drinking more than is sweated</b> over a long event, often by slower runners who drink at every station and finish heavier than they started; sodium lost in sweat adds to it. The dilute plasma drives water <i>into</i> the cells: at ${M.NA.severe} mmol/L a cell swells to ${Math.round(100 * M.cellVol(M.NA.severe))}%. In the skull there is no room to swell, so the signs are headache, nausea, confusion and, in severe cases, seizures, coma and death.</p>
      <p>The protection against both is the same: know your sweat rate, drink to replace losses but not exceed them (gaining mass during an event is a warning sign), and take sodium in long events.</p>`,
    cam: { target: [ST.cell, 4.6, 0], az: -6, el: 8, dist: 48 }, lit: 'cell', look: {}, scene: 'cell',
    fig: 'A cell in concentrated and dilute plasma',
  },
  {
    kicker: 'A.2.2 · IB SEHS', title: 'Macronutrients', sub: 'carbohydrate, fat and protein, and the energy in each',
    body: `
      <p class="lede">The macronutrients are eaten in grams, and they supply all of the body’s energy.</p>
      ${tbl(['macronutrient', 'energy per gram', 'stored as', 'main use'], M.MACROS.map(m => [m.name, `${m.kcal} kcal (${m.kJ} kJ)`, m.store, m.use]))}
      <ul>
        <li><b>Carbohydrates</b> are built from sugars (C, H and O): monosaccharides (glucose, fructose, galactose), disaccharides (sucrose, lactose, maltose) and polysaccharides (starch in plants, glycogen in animals, and fiber, which we cannot digest).</li>
        <li><b>Fats</b> are mostly triglycerides: glycerol with three fatty acids. Saturated fatty acids have no C=C double bonds; unsaturated ones have one or more.</li>
        <li><b>Proteins</b> are chains of amino acids; of the 20, nine are essential, meaning they must come from food.</li>
      </ul>
      <p>The energy in a meal is the grams of each times its energy per gram. A hypothetical pasta meal with ${M.MEAL.carb} g carbohydrate, ${M.MEAL.fat} g fat and ${M.MEAL.protein} g protein:</p>
      <div class="eq">${tex(String.raw`E = ${M.MEAL.carb}\times ${mac('carb').kcal} + ${M.MEAL.fat}\times ${mac('fat').kcal} + ${M.MEAL.protein}\times ${mac('protein').kcal} = ${M.mealKcal('carb')} + ${M.mealKcal('fat')} + ${M.mealKcal('protein')} = ${M.MEAL_KCAL}\ \text{kcal}`)}</div>
      <p>That is ${M.MEAL_KCAL} × ${M.KJ_PER_KCAL} ≈ ${f(M.MEAL_KJ)} kJ. Carbohydrate gives ${share('carb')}% of the energy, fat ${share('fat')}% and protein ${share('protein')}%, even though there is four times as much carbohydrate as fat by mass: fat holds more than twice the energy per gram.</p>
      <p>Water, fiber, vitamins and minerals supply no energy. Alcohol supplies about 7 kcal per gram but no nutrients.</p>`,
    cam: { target: [ST.macros, 3.4, 0], az: -8, el: 12, dist: 46 }, lit: 'fat', look: {}, scene: 'macros',
    fig: 'The energy in a meal',
  },
  {
    kicker: 'A.2.2 · IB SEHS HL', title: 'Micronutrients and the gut microbiome', sub: 'small amounts that matter, and the microbes that feed on fiber',
    body: `
      <p class="lede">Micronutrients are needed in milligrams or micrograms and supply no energy, yet energy cannot be released without them.</p>
      <p><b>Vitamins</b> are organic. The fat-soluble ones (A, D, E, K) are stored in the liver and fat; the water-soluble ones (the B group and C) are not stored much, so they are needed regularly. <b>Minerals</b> are inorganic elements: macrominerals such as calcium, sodium, potassium and magnesium, and trace elements such as iron, zinc and iodine.</p>
      ${tbl(['micronutrient', 'role', 'if short'], M.MICRO.map(m => [m.name, m.role, m.low]))}
      <p>Athletes most often run short of iron (especially female endurance athletes), vitamin D (training indoors, winter) and calcium (when energy intake is too low). A varied diet comes first; supplements make sense when a deficiency is diagnosed.</p>
      <p>The <b>gut microbiome</b> is the community of trillions of microbes, mostly bacteria, living in the large intestine. They <b>ferment fiber</b> that our own enzymes cannot digest, producing <b>short-chain fatty acids</b> (acetate, propionate and butyrate). Butyrate is the main fuel of the cells lining the colon; short-chain fatty acids help keep the gut wall a tight barrier and influence immunity and inflammation.</p>
      <p>A diet rich in varied fiber supports a more diverse microbiome, and regular exercise is associated with greater diversity. Very long or hot exercise diverts blood from the gut, which can make its lining leakier and cause stomach upsets in endurance events. Evidence for probiotic supplements in athletes is still mixed.</p>`,
    cam: { target: [ST.gut, 4.0, 0], az: -10, el: 14, dist: 46 }, lit: 'microbes', look: {}, scene: 'gut',
    fig: 'Microbes feeding on fiber',
  },
  {
    kicker: 'A.2.2 · IB SEHS', title: 'Fueling for health and performance', sub: 'carbohydrate loading, timing, and protein',
    body: `
      <p class="lede">For health, a balanced diet gets most of its energy from carbohydrate (mostly whole grains, fruit and vegetables), limits saturated fat, added sugar and salt, and includes plenty of fiber. Athletes need the same foods, in amounts matched to their training.</p>
      ${tbl(['training load', 'carbohydrate per day'], M.CARB_DAY.map(c => [c.load, `${range(c.g)} g/kg`]))}
      <p>Glycogen stores are small: a few hundred grams in muscle and about 100 g in the liver, enough for roughly 90 minutes of hard endurance exercise. <b>Carbohydrate loading</b> raises them before events longer than ${M.LOADING.event} minutes: ease the training and eat ${range(M.LOADING.g)} g of carbohydrate per kg of body mass per day for ${range(M.LOADING.hours)} hours. The figure shows the illustrative result, muscle glycogen rising to about ${M.PEAK_X} times normal.</p>
      <p>For a ${M.ATH} kg runner, ${M.LOADING.g[0]} g/kg is ${M.ATH} × ${M.LOADING.g[0]} = ${M.LOAD_G} g a day, ${M.LOAD_G} × 4 = ${M.LOAD_KCAL} kcal from carbohydrate alone. Each gram of glycogen is stored with about 3 g of water, so loaded athletes gain a little mass.</p>
      <ul>
        <li><b>Before:</b> a carbohydrate meal of ${range(M.PRE.g)} g/kg, ${range(M.PRE.h)} h before the event, low in fat and fiber so it empties from the stomach quickly.</li>
        <li><b>During:</b> ${range(M.DURING.g)} g of carbohydrate per hour in events of 1 to ${M.DURING.longH} h; up to ${M.DURING.long} g/h beyond that, from mixed sugars (glucose and fructose use different gut transporters).</li>
        <li><b>After:</b> ${M.RECOVER.g[0]}–${M.RECOVER.g[1]} g/kg of carbohydrate per hour for the first ${M.RECOVER.h} h when the next session is soon, since glycogen is rebuilt fastest straight after exercise.</li>
        <li><b>Protein:</b> ${M.PROTEIN.day[0]}–${M.PROTEIN.day[1]} g/kg a day, spread out, with about ${M.PROTEIN.dose} g/kg (${f(M.PROT_DOSE)} g for this runner) soon after training and every few hours, to repair and build muscle.</li>
      </ul>`,
    cam: { target: [ST.glycogen, 4.2, 0], az: -6, el: 6, dist: 46 }, lit: 'loaded', look: {}, scene: 'glycogen',
    fig: 'Carbohydrate loading',
  },
  {
    kicker: 'A.2.3 · IB SEHS', title: 'ATP and the ATP–CP system', sub: 'the energy currency, and the fastest way to rebuild it',
    body: `
      <p class="lede">Every muscle contraction is paid for in ATP. Splitting off its end phosphate releases energy that the myosin heads use for the power stroke.</p>
      <div class="eq">${tex(String.raw`\text{ATP} + \text{H}_2\text{O} \xrightarrow{\text{ATPase}} \text{ADP} + \text{P}_i + \text{energy}`)}</div>
      <p><b>ATP</b> (adenosine triphosphate) is adenine and ribose with a chain of three phosphates. A muscle holds only enough for about ${M.ATP_STORE_S} seconds of all-out work, so ATP must be rebuilt from ADP as fast as it is used. Three energy systems do that; they differ in speed and in how long they last.</p>
      <p>The fastest is the <b>ATP–CP system</b> (the phosphocreatine system). <b>Phosphocreatine (PCr)</b>, stored in the sarcoplasm, hands its phosphate straight to ADP, catalyzed by creatine kinase:</p>
      <div class="eq">${tex(String.raw`\text{PCr} + \text{ADP} \xrightarrow{\text{creatine kinase}} \text{ATP} + \text{Cr}`)}</div>
      <ul>
        <li>It is <b>anaerobic</b> and takes one step, so it supplies ATP at the highest rate.</li>
        <li>PCr stores are small: they last about ${M.PCR_S[0]}–${M.PCR_S[1]} s of maximal effort (a 100 m sprint, a jump, a throw).</li>
        <li>It leaves no fatiguing by-products. PCr is rebuilt aerobically in recovery: about half in ${M.PCR_HALF} s and nearly all within about ${M.PCR_FULL} minutes.</li>
      </ul>
      <p>That recovery time is why repeated sprints with short rests get slower, and why creatine supplements, which raise muscle PCr stores, help most in repeated short, high-intensity efforts.</p>`,
    cam: { target: [ST.atp + 1, 5.0, 0], az: -6, el: 8, dist: 44 }, lit: 'pcr', look: {}, scene: 'atp',
    fig: 'ATP split and rebuilt',
  },
  {
    kicker: 'A.2.3 · IB SEHS', title: 'Anaerobic glycolysis', sub: 'glucose to lactate, fast but short',
    body: `
      <p class="lede">The second system breaks glucose down without needing oxygen. It is fast, but it yields little ATP per glucose and its by-products build up.</p>
      <p><b>Glycolysis</b> is a chain of ten enzyme-controlled steps in the sarcoplasm. Its fuel is glucose from the blood or glycogen stored in the muscle, and its key regulating enzyme is phosphofructokinase (PFK).</p>
      <ol>${M.GLY_STEPS.map(x => `<li>${x.say}.</li>`).join('')}</ol>
      <p>The net yield is <b>${M.GLY.net} ATP per glucose</b> (${M.GLY.fromGlycogen} per glucose unit taken from glycogen, which skips the first ATP-spending step).</p>
      <p>When oxygen delivery and the mitochondria cannot keep up with the rate of glycolysis, pyruvate is converted to <b>lactate</b>. That frees NAD⁺ so glycolysis can keep running. The system dominates in high-intensity efforts from about 10 seconds to about 2 minutes (a 400 m run, a 100 m swim).</p>
      <p>Its limit is acidity. Hydrogen ions accumulate with lactate and lower the pH in the muscle, which inhibits enzymes such as PFK and interferes with contraction: one cause of fatigue in hard efforts. Lactate itself is not a waste: it is carried to the liver and rebuilt into glucose, or used as fuel by the heart and by slow-twitch fibers.</p>`,
    cam: { target: [ST.glyco + 1.5, 4.6, 0], az: -6, el: 8, dist: 48 }, lit: 'lactate', look: {}, scene: 'glyco',
    fig: 'Glucose to lactate',
  },
  {
    kicker: 'A.2.3 · IB SEHS', title: 'The aerobic system', sub: 'complete breakdown in the mitochondria',
    body: `
      <p class="lede">With oxygen, fuel is broken down all the way to carbon dioxide and water, releasing far more ATP, but more slowly.</p>
      ${tbl(['stage', 'where', 'what happens'], M.AERO_STAGES.map(x => [x.name, x.where, x.does]))}
      <ul>
        <li><b>Carbohydrate:</b> pyruvate from glycolysis enters the mitochondria. One glucose yields about ${M.AERO.glucose} ATP in all.</li>
        <li><b>Fat:</b> fatty acids from triglycerides are cut by beta-oxidation into acetyl CoA. One palmitate (16 carbons) yields about ${M.AERO.palmitate} ATP, but needs more oxygen per ATP than glucose does. So fat is the main fuel at rest and in easy exercise, and carbohydrate takes over as intensity rises.</li>
        <li><b>Protein:</b> usually a few percent of the energy, more late in very long exercise when glycogen runs low.</li>
      </ul>
      <p>Oxygen is the final electron acceptor at the end of the electron transport chain, forming water. Without it the chain stops, and so does the Krebs cycle.</p>
      <p>The aerobic system is slow to reach full rate, because oxygen delivery has to rise first, and it cannot supply ATP as fast as the anaerobic systems. But its capacity is practically unlimited (it lasts as long as fuel does) and its by-products, carbon dioxide and water, are easily removed. It supplies nearly all the energy for exercise lasting more than a few minutes, and for recovery.</p>`,
    cam: { target: [ST.aerobic, 4.8, 0], az: -8, el: 12, dist: 50 }, lit: 'atpout', look: {}, scene: 'aerobic',
    fig: 'A mitochondrion at work',
  },
  {
    kicker: 'A.2.3 · IB SEHS', title: 'Energy systems working together', sub: 'which system dominates depends on intensity and duration',
    body: `
      <p class="lede">All three systems run all the time. What changes with the intensity and length of the effort is the share each supplies.</p>
      ${tbl(['system', 'fuel', 'ATP rate', 'lasts (all-out)', 'by-products', 'example'], M.SYSTEMS.map(x => [x.name, x.fuel, x.rate, x.lasts, x.by, x.ex]))}
      <p>The figure shows approximate shares in all-out efforts of different lengths, from studies reviewed by Gastin (2001). Even a ${M.GASTIN[0][0]} s sprint gets about ${M.GASTIN[0][1]}% of its energy aerobically. The two sides are equal at about ${Math.round(M.CROSS)} s, and by ${M.GASTIN[M.GASTIN.length - 1][0]} s about ${M.GASTIN[M.GASTIN.length - 1][1]}% is aerobic.</p>
      <p>To read a value between the measured points, interpolate. For a ${M.WORKED_T} s all-out effort, between ${M.GASTIN[4][0]} s (${M.GASTIN[4][1]}%) and ${M.GASTIN[5][0]} s (${M.GASTIN[5][1]}%):</p>
      <div class="eq">${tex(String.raw`${M.GASTIN[4][1]} + (${M.GASTIN[5][1]} - ${M.GASTIN[4][1]}) \times \frac{${M.WORKED_T} - ${M.GASTIN[4][0]}}{${M.GASTIN[5][0]} - ${M.GASTIN[4][0]}} \approx ${Math.round(M.aerobicPct(M.WORKED_T))}\%\ \text{aerobic}`)}</div>
      <p>so about ${100 - Math.round(M.aerobicPct(M.WORKED_T))}% comes from the ATP–CP system and anaerobic glycolysis together.</p>
      <p>Intermittent sports mix them within seconds. In soccer or basketball, each sprint draws on the ATP–CP system and glycolysis, while the aerobic system rebuilds PCr and clears lactate in the easier spells, which is why a high aerobic fitness helps players repeat their sprints.</p>`,
    cam: { target: [ST.share, 4.4, 0], az: -6, el: 6, dist: 46 }, lit: 'anaer', look: {}, scene: 'share',
    fig: 'Aerobic and anaerobic shares',
  },
  {
    kicker: 'A.2.3 · IB SEHS HL', title: 'The lactate inflection point', sub: 'where blood lactate starts to climb',
    body: `
      <p class="lede">Lactate is made and removed all the time. At low intensities removal keeps pace and blood lactate stays near its resting level; above a certain intensity production outruns removal and lactate climbs steeply.</p>
      <p>That intensity is the <b>lactate inflection point (LIP)</b>, also called the lactate threshold. It is found with a step test: the speed rises each stage and a drop of blood is sampled at the end of each one. A hypothetical runner:</p>
      ${tbl(['speed (km/h)', ...M.STAGES], [['lactate (mmol/L)', ...M.LAC.map(l => f(l, 1))]])}
      <p>One common rule places the LIP at the first stage where lactate is ${M.LIP_RISE} mmol/L or more above the baseline: here baseline is ${f(M.LAC[0], 1)} mmol/L and the first stage at or above ${f(M.LAC[0] + M.LIP_RISE, 1)} is <b>${M.LIP_V} km/h</b> (${f(M.LAC[M.LIP_I], 1)} mmol/L). A second marker, the <b>onset of blood lactate accumulation (OBLA)</b>, is the intensity at which lactate reaches a fixed ${M.OBLA} mmol/L: about ${f(M.OBLA_V, 1)} km/h for this runner.</p>
      <p>Why it rises: at higher intensities more fast glycolytic fibers are recruited, adrenaline speeds glycolysis, and lactate is produced faster than the liver, heart and slow-twitch fibers can take it up.</p>
      <p>In untrained people the LIP is often at about 50–60% of VO₂max; in trained endurance athletes it can be 70–80% or more. Endurance training shifts the curve to the right (more mitochondria and capillaries, better lactate clearance), so athletes can hold a faster pace before lactate and H⁺ accumulate. Coaches use the LIP to set race pace and training zones.</p>`,
    cam: { target: [ST.lactate, 4.2, 0], az: -6, el: 6, dist: 46 }, lit: 'lip', look: {}, scene: 'lactate',
    fig: 'A lactate step test',
  },
  {
    kicker: 'A.2.3 · IB SEHS HL', title: 'Oxygen deficit and EPOC', sub: 'the oxygen debt and how it is repaid',
    body: `
      <p class="lede">When exercise starts, the work needs more ATP at once, but oxygen uptake takes a minute or two to rise to meet it. After exercise stops, uptake stays above resting for a while. Both gaps show on a graph of oxygen uptake.</p>
      <p>A hypothetical runner rests at ${M.OX.rest} L/min, then runs steadily from minute ${M.OX.t0} to minute ${M.OX.t1} at a pace needing ${M.OX.steady} L/min.</p>
      <ul>
        <li>The <b>oxygen deficit</b> (blue) is the difference between the oxygen required and the oxygen taken up at the start, here about ${f(M.DEFICIT, 1)} L. It is covered by the anaerobic systems (stored ATP, PCr and glycolysis) and the oxygen stored on myoglobin.</li>
        <li><b>Excess post-exercise oxygen consumption (EPOC)</b> (red) is the oxygen taken up above the resting level in recovery, here about ${f(M.EPOC, 1)} L over the ${M.OX.end - M.OX.t1} minutes shown. EPOC is larger than the deficit, because recovery has extra costs of its own.</li>
      </ul>
      ${tbl(['component', 'oxygen here', 'what it pays for'], [['fast (alactacid)', `${f(M.EPOC_FAST, 1)} L, over the first 2 to 3 minutes`, 'resynthesis of ATP and PCr; reloading myoglobin with oxygen'], ['slow (lactacid)', `${f(M.EPOC_SLOW, 1)} L, minutes to hours`, 'converting and removing lactate; raised body temperature, heart rate and breathing; hormones such as adrenaline; glycogen resynthesis']])}
      <p>The harder and longer the exercise, the larger and longer the EPOC. Trained athletes reach a steady state sooner, because their oxygen delivery rises faster, so they run up a smaller deficit; and they recover faster.</p>`,
    cam: { target: [ST.epoc, 4.2, 0], az: -6, el: 6, dist: 46 }, lit: 'epoc', look: {}, scene: 'epoc',
    fig: 'Oxygen deficit and EPOC',
  },
];

const comp = k => { const c = M.COMPART.find(x => x.key === k); return { text: `${c.name}: ${c.is}.`, facts: () => [['amount', `${f(c.L, 1)} ${k === 'solids' ? 'kg' : 'L'}`], ['share of body mass', `${Math.round(100 * c.L / M.BM)}%`]] }; };
const macro = k => { const m = mac(k); return { text: `${m.name}: ${m.use}. Stored as ${m.store}.`, facts: () => [['energy', `${m.kcal} kcal/g (${m.kJ} kJ/g)`], ['in the meal', `${M.MEAL[k]} g → ${M.mealKcal(k)} kcal`]] }; };
export const PLATES = {
  person: { text: `A ${M.BM} kg adult: about ${100 * M.TBW_FRAC}% of the mass is water, taken in by drinking and eating and lost in urine, sweat and breath.`, facts: () => [['body water', `${f(M.TBW)} L`]] },
  icf: comp('icf'), isf: comp('isf'), plasma: comp('plasma'), solids: comp('solids'),
  beam: { text: 'Over a day at rest, water in and water out balance; the kidneys adjust the urine to keep it so.', facts: () => [['each side', `${M.IN_TOT} mL`]] },
  intake: { text: 'Water in: drinks, the water in food, and metabolic water made by aerobic respiration.', facts: () => M.IN.map(x => [x.name, `${x.mL} mL`]) },
  output: { text: 'Water out: urine, insensible losses from skin and lungs, sweat and feces. In exercise, sweat grows most.', facts: () => M.OUT.map(x => [x.name, `${x.mL} mL`]) },
  scale: { text: 'Weighing before and after exercise: the change is almost all water, 1 kg for each liter.', facts: () => [['before', `${f(M.RUNW.pre, 1)} kg`], ['after', `${f(M.RUNW.post, 1)} kg`]] },
  athlete: { text: `A hypothetical runner, ${M.RUNW.hours} h of running.`, facts: () => [['mass lost', `${f(M.MASS_LOSS, 1)} kg (${f(M.LOSS_PCT, 1)}%)`], ['urine', `${M.RUNW.urine} L`]] },
  sweatdrops: { text: 'Sweat: mass lost, plus fluid drunk, minus urine.', facts: () => [['sweat loss', `${f(M.SWEAT_L, 2)} L`], ['sweat rate', `${f(M.SWEAT_RATE, 1)} L/h`], ['sodium lost', `${f(M.NA_MMOL)} mmol`]] },
  bottle: { text: 'What was drunk during the run has to be added back: it replaced some of the sweat.', facts: () => [['drunk', `${M.RUNW.drink} L`]] },
  bath: { text: 'The extracellular fluid. Its sodium concentration decides which way water crosses cell membranes.', facts: s => [['plasma Na⁺ now', `${Math.round(M.naAt(M.U(s, 'cell')))} mmol/L`], ['normal', `${M.NA.lo}–${M.NA.hi} mmol/L`]] },
  cell: { text: 'A cell behaves like an osmometer: its volume changes inversely with the concentration outside. Drawn at four times the real change.', facts: s => [['volume now', `${Math.round(100 * M.cellVol(M.naAt(M.U(s, 'cell'))))}%`]] },
  sodium: { text: 'Sodium is the main ion outside cells, so it sets the concentration that water follows.', facts: () => [['dehydration (figure)', `${M.NA.dehyd} mmol/L`], ['hyponatremia below', `${M.NA.lo} mmol/L`]] },
  waterflow: { text: 'Water moves by osmosis toward the more concentrated side: out of cells in dehydration, into cells in hyponatremia.', facts: s => { const n = M.naAt(M.U(s, 'cell')); return [['now', n > M.NA.normal + 0.5 ? 'out of the cell' : n < M.NA.normal - 0.5 ? 'into the cell' : 'balanced']]; } },
  carb: macro('carb'), fat: macro('fat'), protein: macro('protein'),
  wall: { text: 'The lining of the large intestine. Short-chain fatty acids fuel its cells and keep it a tight barrier.', facts: () => [['main fuel of colon cells', 'butyrate']] },
  microbes: { text: 'The gut microbiome: trillions of microbes, mostly bacteria, mostly in the colon. A varied, fiber-rich diet supports diversity.', facts: () => [['they make', 'short-chain fatty acids, some vitamins (K, some B)']] },
  fiber: { text: 'Dietary fiber: plant carbohydrate that reaches the colon undigested, where microbes ferment it.', facts: () => [['found in', 'whole grains, beans, fruit, vegetables']] },
  scfa: { text: 'Short-chain fatty acids: acetate, propionate and butyrate, made by fermenting fiber.', facts: () => [['effects', 'fuel colon cells; gut barrier; immunity']] },
  window: { text: `Carbohydrate loading: ${range(M.LOADING.g)} g/kg a day for ${range(M.LOADING.hours)} h, with training eased, before events over ${M.LOADING.event} min.`, facts: () => [[`${M.ATH} kg athlete`, `${M.LOAD_G} g a day or more`]] },
  normal: { text: 'Muscle glycogen on a normal training diet, dipping a little with each training day (illustrative).', facts: () => [['level', '1 × normal']] },
  loaded: { text: 'Muscle glycogen with carbohydrate loading (illustrative).', facts: s => { const d = M.DAYS * smooth01(M.U(s, 'glycogen')); return [['day', f(d, 1)], ['diet', M.carbAt(d)], ['glycogen', `${f(M.glyAt(d), 2)} × normal`]]; } },
  atp: { text: 'ATP: adenine, ribose and three phosphates. The bond to the end phosphate is split to release energy.', facts: () => [['stored ATP lasts', `about ${M.ATP_STORE_S} s all-out`]] },
  pcr: { text: 'Phosphocreatine hands its phosphate to ADP in one step: the fastest way to rebuild ATP.', facts: () => [['lasts', `about ${M.PCR_S[0]}–${M.PCR_S[1]} s all-out`], ['restored', `half in ${M.PCR_HALF} s; nearly all in ${M.PCR_FULL} min`]] },
  energy: { text: 'The energy released by splitting ATP powers the myosin power stroke, the calcium pumps and the sodium–potassium pumps.', facts: s => [['now', M.ATP_STEPS[M.atpStep(M.U(s, 'atp'))].say]] },
  glucose: { text: 'Glycolysis: one 6-carbon glucose split into two 3-carbon pyruvates, then, without enough oxygen, two lactates.', facts: s => [['now', M.GLY_STEPS[M.glyStep(M.U(s, 'glyco'))].say]] },
  gatp: { text: `Glycolysis spends ${M.GLY.used} ATP and makes ${M.GLY.made}.`, facts: () => [['net per glucose', `${M.GLY.net} ATP`], ['net per glycogen unit', `${M.GLY.fromGlycogen} ATP`]] },
  lactate: { text: 'Lactate formation regenerates NAD⁺ so glycolysis can continue. The H⁺ that accumulates lowers muscle pH.', facts: () => [['dominant', 'about 10 s to 2 min of hard effort']] },
  mito: { text: 'The mitochondrion: the link reaction, Krebs cycle and beta-oxidation in the matrix; the electron transport chain on the cristae.', facts: () => [['needs', 'oxygen']] },
  fuel: { text: 'Fuel for the aerobic system: pyruvate from glycolysis and fatty acids from triglycerides.', facts: () => [['ATP per glucose', M.AERO.glucose], ['ATP per palmitate', `about ${M.AERO.palmitate}`]] },
  oxygen: { text: 'Oxygen takes the electrons at the end of the chain, forming water; carbon dioxide leaves from the link reaction and Krebs cycle.', facts: () => [['by-products', 'CO₂ and water']] },
  atpout: { text: 'The aerobic system makes far more ATP per glucose than glycolysis alone, but at a lower rate.', facts: () => [['per glucose', `${M.AERO.glucose} vs ${M.GLY.net} ATP`]] },
  aerob: { text: 'The aerobic share of the energy in an all-out effort, by its length (approximate, Gastin 2001).', facts: s => { const t = shareT(s); return [['effort', `${Math.round(t)} s`], ['aerobic', `${Math.round(M.aerobicPct(t))}%`]]; } },
  anaer: { text: 'The anaerobic share: the ATP–CP system and anaerobic glycolysis together.', facts: s => { const t = shareT(s); return [['effort', `${Math.round(t)} s`], ['anaerobic', `${100 - Math.round(M.aerobicPct(t))}%`]]; } },
  cursor: { text: 'Drag through efforts from a sprint to four minutes.', facts: () => [['half and half at', `about ${Math.round(M.CROSS)} s`]] },
  stages: { text: 'Blood lactate at the end of each stage of a step test (hypothetical runner).', facts: () => M.STAGES.map((v, i) => [`${v} km/h`, `${f(M.LAC[i], 1)} mmol/L`]).slice(0, 9) },
  lip: { text: 'The lactate inflection point: the intensity at which blood lactate begins to rise sharply.', facts: () => [['here', `${M.LIP_V} km/h`], ['rule used', `${M.LIP_RISE} mmol/L above baseline`]] },
  obla: { text: `Onset of blood lactate accumulation: the intensity at which lactate reaches ${M.OBLA} mmol/L.`, facts: () => [['here', `about ${f(M.OBLA_V, 1)} km/h`]] },
  need: { text: 'The oxygen the work requires: a step up when running starts, and back down when it stops.', facts: () => [['running', `${M.OX.steady} L/min`], ['rest', `${M.OX.rest} L/min`]] },
  vo2: { text: 'Oxygen uptake: it lags at the start and falls away gradually after.', facts: s => { const t = epocT(s); return [['time', `${f(t, 1)} min`], ['uptake', `${f(M.vo2At(t), 2)} L/min`]]; } },
  deficit: { text: 'Oxygen deficit: met by ATP–CP, glycolysis and myoglobin oxygen.', facts: () => [['size', `${f(M.DEFICIT, 2)} L`]] },
  epoc: { text: 'EPOC: oxygen above resting during recovery. Fast component first, slow component after.', facts: () => [['total shown', `${f(M.EPOC, 2)} L`], ['fast', `${f(M.EPOC_FAST, 2)} L`], ['slow', `${f(M.EPOC_SLOW, 2)} L`]] },
};
function smooth01(u) { return 0.999 * M.smooth(0.03, 0.85, u); }
function shareT(s) { return 10 + (M.SPAN - 10) * Math.sin(Math.PI * M.U(s, 'share')) ** 2; }
function epocT(s) { return M.OX.end * 0.999 * M.smooth(0.02, 0.86, M.U(s, 'epoc')); }
