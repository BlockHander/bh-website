// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';
import { tex } from '../engine/tex.js';

const f = M.f;
const plan = k => M.RS_PLANS.find(p => p.key === k);
const trace = (s, key, a, b) => a + (b - a) * 0.999 * M.smooth(0.03, 0.86, M.U(s, key));

export const PAGES = [
  {
    kicker: 'Chapter 7 · IB SEHS HL', title: 'Fatigue and recovery', sub: 'why muscles tire, and how they come back',
    body: `
      <p class="lede"><b>Fatigue</b> is a fall in the ability to produce force or power, brought on by exercise and reversed by rest. Its causes depend on what the exercise was: a sprint tires a muscle in a different way from a marathon.</p>
      <p>A repeated-sprint test shows it. A hypothetical player does ${M.SPR.n} sprints of ${M.SPR.work} s with ${M.SPR.rest} s of rest between them, and peak power is measured on each:</p>
      ${tbl(['sprint', ...M.POWER.map((_, i) => i + 1)], [['peak power (W)', ...M.POWER]])}
      <p>A <b>fatigue index</b> sums up how much power fell:</p>
      <div class="eq">${tex(String.raw`\text{fatigue index} = \frac{\text{highest} - \text{lowest}}{\text{highest}} \times 100 = \frac{${M.P_PEAK} - ${M.P_LOW}}{${M.P_PEAK}} \times 100 = ${f(M.FI, 1)}\%`)}</div>
      <p>Power falls fastest over the first sprints, as phosphocreatine stores run down faster than ${M.SPR.rest} s of rest can rebuild them, then levels off as the aerobic system supplies more of the energy. A fitter player, with faster PCr recovery, has a lower fatigue index.</p>
      <p>This chapter separates <b>where</b> fatigue arises (central or peripheral), then <b>what</b> causes it (PCr and glycogen depletion, H⁺, dehydration and heat), then how the body <b>recovers</b>, and what happens when recovery is not enough: overtraining.</p>`,
    cam: { target: [ST.sprints, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'power', look: {}, scene: 'sprints',
    fig: 'Repeated sprints',
  },
  {
    kicker: 'A.3.3 · IB SEHS HL', title: 'Central and peripheral fatigue', sub: 'in the nervous system, or in the muscle itself',
    body: `
      <p class="lede">Force needs an unbroken chain from the brain to the cross-bridges. Fatigue can arise anywhere along it.</p>
      ${tbl(['link', 'type', 'role'], M.CHAIN.map(c => [c.name, c.side, c.is]))}
      <p><b>Central fatigue</b> is a fall in the drive the nervous system sends to the muscles: fewer motor units recruited, firing less often. The muscle could still contract harder if stimulated directly. Causes include:</p>
      <ul>${M.CENTRAL.map(x => `<li>${x}</li>`).join('')}</ul>
      <p>It is protective: the brain reduces the drive before the muscles or the body’s temperature reach a dangerous state, which is why fatigue is felt before true exhaustion, and why motivation, music or a crowd can change performance.</p>
      <p><b>Peripheral fatigue</b> arises at or beyond the neuromuscular junction, in the muscle fiber itself. Causes include:</p>
      <ul>${M.PERIPHERAL.map(x => `<li>${x}</li>`).join('')}</ul>
      <p>In the figure, action potentials (blue) carry the drive down the chain; the lit links switch between the central and the peripheral sites. In most real exercise, both contribute.</p>`,
    cam: { target: [ST.chain, 4.6, 0], az: -8, el: 8, dist: 56 }, lit: 'fiber', look: {}, scene: 'chain',
    fig: 'Brain to muscle',
  },
  {
    kicker: 'A.3.3 · IB SEHS HL', title: 'Phosphocreatine depletion', sub: 'the fatigue of short, maximal efforts',
    body: `
      <p class="lede">In all-out efforts of a few seconds, ATP is rebuilt mainly from phosphocreatine (PCr). The store is small, and as it runs down, power falls.</p>
      <p>In the illustrative figure, a ${M.PCR.sprint} s sprint leaves about ${f(M.pcrEnd)}% of the resting PCr. Recovery is aerobic: the mitochondria rebuild PCr using ATP from oxidative phosphorylation, so it needs oxygen and time. With a half-time of about ${M.PCR.half} s, the share of the used PCr that is back is</p>
      <div class="eq">${tex(String.raw`\text{restored} = 100\% \times \left(1 - 0.5^{\,t/${M.PCR.half}\,\text{s}}\right)`)}</div>
      ${tbl(['rest', ...M.REST_TIMES.map(r => `${r} s`)], [['% restored', ...M.REST_TIMES.map(r => f(M.restored(r), 1))]])}
      <p>That is why rest intervals in sprint training are long (2–3 minutes or more) when the aim is quality, and short when the aim is to train tolerance of fatigue. Inorganic phosphate (Pi), freed as PCr is used, also accumulates and directly reduces cross-bridge force, so it adds to the fatigue.</p>
      <p>Training the aerobic system speeds PCr recovery, which helps players repeat sprints. Creatine supplements raise the PCr store and help in repeated high-intensity efforts.</p>`,
    cam: { target: [ST.pcr, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'pcrline', look: {}, scene: 'pcr',
    fig: 'PCr used and rebuilt',
  },
  {
    kicker: 'A.3.3 · IB SEHS HL', title: 'Glycogen depletion', sub: 'the fatigue of long endurance events',
    body: `
      <p class="lede">In exercise lasting more than about 90 minutes at a good pace, the limit is often fuel: muscle and liver glycogen run low.</p>
      <ul>
        <li>As <b>muscle glycogen</b> falls, the fibers can no longer run glycolysis fast enough, and fat oxidation cannot supply ATP as quickly. The pace has to drop: in marathon running, “hitting the wall”.</li>
        <li>As <b>liver glycogen</b> falls, blood glucose drops (hypoglycemia). The brain depends on glucose, so this causes <b>central</b> fatigue: dizziness, poor concentration and loss of drive.</li>
      </ul>
      <p>In the illustrative figure, a cyclist drinking only water runs muscle glycogen down to the “wall” level after about ${Math.round(M.wallAt(M.GLY.without))} minutes. Taking ${M.CARB_H} g of carbohydrate an hour keeps blood glucose up and spares some muscle glycogen, delaying it to about ${Math.round(M.wallAt(M.GLY.with))} minutes.</p>
      <p>Glycogen depletion is also fiber-specific: slow-twitch fibers empty first at moderate pace; a late surge recruits fast-twitch fibers whose glycogen remains, until it too runs out.</p>
      <p>Prevention follows the fueling strategies: train the aerobic system (more fat used at a given pace), carbohydrate-load before long events, eat carbohydrate before and during, and pace evenly.</p>`,
    cam: { target: [ST.glycogen, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'without', look: {}, scene: 'glycogen',
    fig: 'Glycogen on a long ride',
  },
  {
    kicker: 'A.3.3 · IB SEHS HL', title: 'H⁺ and acidosis', sub: 'the fatigue of hard efforts lasting about a minute',
    body: `
      <p class="lede">When anaerobic glycolysis runs fast, hydrogen ions accumulate in the muscle faster than they can be buffered or removed, and the pH falls.</p>
      <p>pH is a logarithmic scale: [H⁺] = 10<sup>−pH</sup> mol/L. In the hypothetical figure, muscle pH falls from ${f(M.PH.rest, 1)} to ${f(M.PH.end, 1)}:</p>
      <div class="eq">${tex(String.raw`\frac{[\text{H}^+]_{${f(M.PH.end, 1)}}}{[\text{H}^+]_{${f(M.PH.rest, 1)}}} = 10^{\,${f(M.PH.rest, 1)} - ${f(M.PH.end, 1)}} = 10^{${f(M.PH.rest - M.PH.end, 1)}} \approx ${f(M.H_RATIO, 1)}`)}</div>
      <p>a drop of “only” ${f(M.PH.rest - M.PH.end, 1)} units is ${f(M.H_RATIO, 1)} times as many hydrogen ions (${Math.round(M.hplus(M.PH.rest))} to ${Math.round(M.hplus(M.PH.end))} nmol/L).</p>
      <p>How acidosis is thought to contribute to fatigue:</p>
      <ul>
        <li>it inhibits <b>phosphofructokinase (PFK)</b>, slowing glycolysis;</li>
        <li>it interferes with <b>calcium</b> release and with calcium binding to troponin, reducing cross-bridge formation;</li>
        <li>it stimulates pain receptors, adding to the sensation of effort (a central effect).</li>
      </ul>
      <p>Lactate itself is no longer seen as the cause: it is a fuel, and the fatigue of such efforts comes from H⁺ together with inorganic phosphate. Bicarbonate in the blood buffers H⁺ (and sodium bicarbonate supplements can help in 1–7 minute events); training raises the muscle’s buffering capacity and its ability to remove H⁺ and lactate.</p>`,
    cam: { target: [ST.acid, 4.0, 0], az: -10, el: 10, dist: 48 }, lit: 'hions', look: {}, scene: 'acid',
    fig: 'A fiber turning acidic',
  },
  {
    kicker: 'A.3.3 · IB SEHS HL', title: 'Dehydration and hyperthermia', sub: 'the fatigue of exercise in the heat',
    body: `
      <p class="lede">Exercising muscle releases most of its energy as heat. In hot, humid conditions, losing that heat becomes the limit, and dehydration makes it worse.</p>
      <ul>
        <li><b>Competition for blood:</b> blood is needed both by the muscles and by the skin to lose heat. As plasma volume falls with sweating, stroke volume falls and heart rate rises (cardiovascular drift); less blood can be spared for either.</li>
        <li><b>Less cooling:</b> a dehydrated athlete sweats less and sends less blood to the skin, so core temperature climbs faster.</li>
        <li><b>A protective brake:</b> as core and brain temperature approach about ${M.HEAT.critical} °C, the brain reduces the drive to the muscles: <b>central</b> fatigue that guards against heat stroke.</li>
      </ul>
      <p>In the illustrative figure, a runner drinking to replace sweat levels off near ${f(M.HEAT.fluids, 1)} °C after an hour, while the same runner without fluid climbs past ${M.HEAT.critical} °C after about ${Math.round(M.critAt)} minutes.</p>
      <p>Glycogen is also used faster in the heat. Prevention: acclimatize (10–14 days of training in the heat raises plasma volume and sweat rate and lowers the core temperature at a given pace), hydrate before and during, pre-cool (ice slurries, cooling vests), and adjust pace and timing.</p>`,
    cam: { target: [ST.heat, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'dry', look: {}, scene: 'heat',
    fig: 'Core temperature in the heat',
  },
  {
    kicker: 'A.3.3 · IB SEHS HL', title: 'Recovery: EPOC', sub: 'what the extra oxygen after exercise is for',
    body: `
      <p class="lede">After exercise, oxygen uptake stays above resting for minutes to hours. This excess post-exercise oxygen consumption (EPOC) pays for restoring the body.</p>
      ${tbl(['component', 'when', 'what it restores'], M.EPOC_PHASES.map(p => [p.name, p.when, p.does]))}
      <p>In the hypothetical figure, uptake falls from ${f(M.vo2At(0), 1)} L/min back toward ${M.EP.rest} L/min. Over the ${M.EP.span} minutes shown, the fast component takes about ${f(M.EP_FAST, 1)} L of oxygen and the slow component about ${f(M.EP_SLOW, 1)} L: the slow component is smaller per minute but lasts far longer.</p>
      <ul>
        <li>The <b>fast component</b> is mostly over in 2–3 minutes. It is why PCr is largely restored in a few minutes of rest.</li>
        <li>The <b>slow component</b> covers lactate removal (most is oxidized as fuel; some is rebuilt into glucose in the liver), the extra work of a heart and breathing muscles still working hard, the raised body temperature, and the effects of hormones such as adrenaline. After long or very intense exercise it can last hours.</li>
      </ul>
      <p>Everything that speeds the body back to rest, from an active cool-down to cooling down in the heat, shortens the slow component.</p>`,
    cam: { target: [ST.epoc, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'fast', look: {}, scene: 'epoc',
    fig: 'Fast and slow EPOC',
  },
  {
    kicker: 'A.3.3 · IB SEHS HL', title: 'Glycogen resynthesis', sub: 'refueling takes a day, and timing matters',
    body: `
      <p class="lede">After exhausting endurance exercise, glycogen takes far longer to rebuild than PCr: about a day with enough carbohydrate, and longer without.</p>
      ${tbl(['after exercise', 'rate (illustrative)', 'back to full'], M.RS_PLANS.map(p => [p.name, `${p.rate} mmol/kg/h${p.delay ? `, after ${p.delay} h at a lower rate` : ''}`, M.rsHours(p) > M.RS.span ? `more than ${M.RS.span} h` : `about ${Math.round(M.rsHours(p))} h`]))}
      <p>Taking the illustrative rate of ${plan('early').rate} mmol/kg an hour, from ${M.RS.from} to ${M.RS.full} mmol/kg takes</p>
      <div class="eq">${tex(String.raw`\frac{${M.RS.full} - ${M.RS.from}\ \text{mmol/kg}}{${plan('early').rate}\ \text{mmol/kg/h}} = ${f((M.RS.full - M.RS.from) / plan('early').rate)}\ \text{h}`)}</div>
      <ul>
        <li><b>Timing:</b> the first hours after exercise are the fastest, because the muscle is more sensitive to insulin and glycogen synthase is most active. Eating carbohydrate (${f(M.RECOVER.g[0], 1)}–${f(M.RECOVER.g[1], 1)} g/kg an hour for the first ${M.RECOVER.h} h) straight away matters most when the next session is within a day.</li>
        <li><b>Amount:</b> a low-carbohydrate diet leaves stores short even after 2 days.</li>
        <li>Adding protein to the recovery snack helps muscle repair and can help glycogen synthesis when carbohydrate intake is low.</li>
      </ul>
      <p>So athletes training twice a day, or in tournaments, refuel at once; with a few days between events, total daily carbohydrate matters more than the timing.</p>`,
    cam: { target: [ST.resynth, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'early', look: {}, scene: 'resynth',
    fig: 'Refilling glycogen',
  },
  {
    kicker: 'A.3.3 · IB SEHS HL', title: 'Active and passive recovery; sleep', sub: 'keep moving gently, then sleep enough',
    body: `
      <p class="lede">How an athlete spends the hours after hard exercise changes how fast they recover.</p>
      <p><b>Active recovery</b> (easy jogging, swimming or cycling at low intensity) keeps blood flowing through the muscles. Working muscle fibers, the heart and the liver take up lactate and use it, so blood lactate falls faster than when resting still (<b>passive recovery</b>). In the illustrative figure, starting at ${M.LR.start} mmol/L:</p>
      ${tbl(['', `after ${M.LR.at} min`], [['active recovery', `${f(M.lacAt(M.LR.at, M.LR.tauActive), 1)} mmol/L`], ['passive recovery', `${f(M.lacAt(M.LR.at, M.LR.tauPassive), 1)} mmol/L`]])}
      <p>Active recovery is most useful between heats, rounds or matches on the same day. Passive rest is still needed for PCr rebuilding between sprints, where any extra work would slow it.</p>
      <p><b>Sleep</b> is the most important recovery tool. Growth hormone is released mainly in deep sleep, supporting tissue repair; sleep restores the nervous system and immune function. Adults need about ${M.SLEEP.adult[0]}–${M.SLEEP.adult[1]} hours a night and adolescents ${M.SLEEP.teen[0]}–${M.SLEEP.teen[1]}. Too little sleep worsens reaction time, endurance, mood and decision-making, and is linked to more injuries and illness. Naps, consistent bedtimes and limiting screens and caffeine late in the day help.</p>
      <p>Nutrition and rehydration (earlier pages) complete the recovery picture.</p>`,
    cam: { target: [ST.lactate, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'active', look: {}, scene: 'lactate',
    fig: 'Active against passive recovery',
  },
  {
    kicker: 'A.3.3 · IB SEHS HL', title: 'Cold-water immersion and other strategies', sub: 'what the evidence does and does not show',
    body: `
      <p class="lede">Ice baths are common after matches. The evidence for them is real but limited, and depends on the goal.</p>
      <p>A common protocol is immersion to the waist or chest in water at ${M.CWI.range[0]}–${M.CWI.range[1]} °C for ${M.CWI.dur[0]}–${M.CWI.dur[1]} minutes (the figure: ${M.CWI.temp} °C for ${M.CWI.min} minutes). Proposed mechanisms: cooling reduces the temperature of tissue and slows nerve conduction (less pain); blood vessels in the legs constrict, which may limit swelling; and water pressure pushes fluid from the legs back toward the heart.</p>
      <ul>
        <li><b>What studies tend to show:</b> cold-water immersion can reduce muscle soreness and perceived fatigue in the following day or two, and may help performance when events come close together.</li>
        <li><b>What they do not show clearly:</b> large or consistent effects on how fast muscle function actually recovers; many studies are small, and athletes know whether they were immersed, so placebo effects are hard to exclude.</li>
        <li><b>A possible cost:</b> regular cold-water immersion straight after resistance training has been found to reduce long-term gains in muscle size and strength, probably by damping the inflammation and signaling that drive adaptation.</li>
      </ul>
      <p>So it suits tournaments and congested fixtures more than training blocks where adaptation is the aim. <b>Compression garments</b> and <b>massage</b> show small effects on soreness and perceived recovery. None of these replaces sleep, food and planned rest.</p>`,
    cam: { target: [ST.cold, 4.4, 0], az: -14, el: 14, dist: 40 }, lit: 'water', look: {}, scene: 'cold',
    fig: 'An ice bath',
  },
  {
    kicker: 'A.3.3 · IB SEHS HL', title: 'Overtraining', sub: 'when recovery does not keep up',
    body: `
      <p class="lede">Hard training is meant to cause short-term fatigue. Trouble starts when the load keeps exceeding the capacity to recover.</p>
      ${tbl(['state', 'performance recovers in'], M.OVER.map(o => [o.name, o.back]))}
      <ul>
        <li><b>Functional overreaching</b> is a planned, short period of overload: performance dips, then supercompensates after a few days of easier training. It is part of good periodization.</li>
        <li><b>Non-functional overreaching</b> lasts longer: weeks to months to recover, with no gain at the end.</li>
        <li><b>Overtraining syndrome</b> is a long-term decline in performance despite rest, lasting months or longer.</li>
      </ul>
      <p>Signs include performance falling despite training, persistent fatigue and heavy legs, mood disturbance (irritability, low motivation, depression), poor sleep, frequent infections, loss of appetite and weight, and changes in resting heart rate or heart-rate variability. No single test confirms it; other causes (illness, low energy availability, anemia) must be ruled out.</p>
      <p>Prevention: periodize training with recovery weeks, progress load gradually, eat enough, sleep enough, and <b>monitor</b>: training load and RPE, mood questionnaires, sleep, and resting heart rate. Treatment is rest, sometimes for months, which is why preventing it matters so much.</p>`,
    cam: { target: [ST.over, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'ots', look: {}, scene: 'over',
    fig: 'Three outcomes of a hard block',
  },
];

const link = k => { const c = M.CHAIN.find(x => x.key === k); return { text: `${c.name} (${c.side}): ${c.is}.`, facts: () => [['fatigue here is', c.side]] }; };
const rs = k => { const p = plan(k); return { text: `${p.name} (illustrative).`, facts: s => { const t = trace(s, 'resynth', 0, M.RS.span); return [['hours', f(t, 1)], ['glycogen', `${Math.round(M.rsAt(p, t))} mmol/kg`]]; } }; };
const ov = k => { const o = M.OVER.find(x => x.key === k); return { text: `${o.name}: performance back in ${o.back} (illustrative).`, facts: () => [['lowest', `${f(Math.min(...Array.from({ length: 121 }, (_, i) => o.f(i / 10))), 2)} × start`]] }; };
export const PLATES = {
  power: { text: 'Peak power in each sprint (hypothetical).', facts: () => [['highest', `${M.P_PEAK} W`], ['lowest', `${M.P_LOW} W`]] },
  index: { text: 'The fatigue index: how far power fell, as a % of the highest.', facts: () => [['fatigue index', `${f(M.FI, 1)}%`]] },
  brain: link('brain'), cord: link('cord'), neuron: link('neuron'), nmj: link('nmj'), fiber: link('fiber'),
  signals: { text: 'Action potentials carrying the drive. With central fatigue they come less often.', facts: () => [['central causes', M.CENTRAL.length], ['peripheral causes', M.PERIPHERAL.length]] },
  sprint: { text: `A ${M.PCR.sprint} s all-out sprint.`, facts: () => [['PCr left', `${f(M.pcrEnd)}%`]] },
  pcrline: { text: 'Muscle phosphocreatine: used in the sprint, rebuilt aerobically in recovery (illustrative).', facts: s => { const t = trace(s, 'pcr', 0, M.PCR.span); return [['time', `${Math.round(t)} s`], ['PCr', `${f(M.pcrAt(t))}%`]]; } },
  resttimes: { text: 'How much of the used PCr is back after each rest.', facts: () => M.REST_TIMES.map(r => [`${r} s`, `${f(M.restored(r), 1)}%`]) },
  without: { text: 'Muscle glycogen on a ride with water only (illustrative).', facts: () => [['at the wall after', `about ${Math.round(M.wallAt(M.GLY.without))} min`]] },
  with: { text: `Muscle glycogen with ${M.CARB_H} g of carbohydrate an hour (illustrative).`, facts: () => [['at the wall after', `about ${Math.round(M.wallAt(M.GLY.with))} min`]] },
  wall: { text: 'The level at which the pace has to drop.', facts: () => [['level', `${M.GLY.wall} mmol/kg`]] },
  cell: { text: 'The sarcoplasm of a muscle fiber, where glycolysis runs.', facts: () => [['buffers', 'proteins, phosphate, bicarbonate (in blood)']] },
  hions: { text: 'Hydrogen ions: drawn in proportion to their concentration.', facts: s => { const ph = M.phAt(M.U(s, 'acid')); return [['pH', f(ph, 2)], ['[H⁺]', `${Math.round(M.hplus(ph))} nmol/L`]]; } },
  gauge: { text: 'Muscle pH: a log scale, so small falls are large rises in H⁺.', facts: () => [['rest', f(M.PH.rest, 1)], ['end of a hard minute', f(M.PH.end, 1)], ['H⁺ ratio', `${f(M.H_RATIO, 1)}×`]] },
  dry: { text: 'Core temperature with no fluid (illustrative).', facts: () => [['after 60 min', `${f(M.coreAt(60, M.HEAT.dry), 1)} °C`], [`passes ${M.HEAT.critical} °C at`, `about ${Math.round(M.critAt)} min`]] },
  fluids: { text: 'Core temperature drinking to replace sweat (illustrative).', facts: () => [['after 60 min', `${f(M.coreAt(60, M.HEAT.fluids), 1)} °C`]] },
  critical: { text: 'Near this core temperature the brain reduces the drive to the muscles.', facts: () => [['about', `${M.HEAT.critical} °C`]] },
  fast: { text: `${M.EPOC_PHASES[0].name}: ${M.EPOC_PHASES[0].does}.`, facts: () => [['oxygen (figure)', `${f(M.EP_FAST, 2)} L`], ['lasts', M.EPOC_PHASES[0].when]] },
  slow: { text: `${M.EPOC_PHASES[1].name}: ${M.EPOC_PHASES[1].does}.`, facts: () => [['oxygen (figure)', `${f(M.EP_SLOW, 2)} L`], ['lasts', M.EPOC_PHASES[1].when]] },
  recvo2: { text: 'Oxygen uptake in recovery (hypothetical).', facts: () => [['at the end of exercise', `${f(M.vo2At(0), 1)} L/min`], ['resting', `${M.EP.rest} L/min`]] },
  early: rs('early'), late: rs('late'), low: rs('low'),
  full: { text: 'Full muscle glycogen stores (illustrative).', facts: () => [['level', `${M.RS.full} mmol/kg`]] },
  active: { text: 'Active recovery: blood lactate falls faster (illustrative).', facts: () => [[`after ${M.LR.at} min`, `${f(M.lacAt(M.LR.at, M.LR.tauActive), 1)} mmol/L`]] },
  passive: { text: 'Passive recovery: resting still (illustrative).', facts: () => [[`after ${M.LR.at} min`, `${f(M.lacAt(M.LR.at, M.LR.tauPassive), 1)} mmol/L`]] },
  mark20: { text: `${M.LR.at} minutes into recovery.`, facts: () => [['difference', `${f(M.lacAt(M.LR.at, M.LR.tauPassive) - M.lacAt(M.LR.at, M.LR.tauActive), 1)} mmol/L`]] },
  tub: { text: 'An ice bath.', facts: () => [['water', `${M.CWI.range[0]}–${M.CWI.range[1]} °C`], ['time', `${M.CWI.dur[0]}–${M.CWI.dur[1]} min`]] },
  water: { text: 'Cold water: may reduce soreness for a day or two; regular use after strength training may blunt gains.', facts: () => [['here', `${M.CWI.temp} °C`]] },
  athlete: { text: 'Immersed to the waist.', facts: () => [['time', `${M.CWI.min} min`]] },
  ripples: { text: 'Ripples on the surface.', facts: () => [['moves', 'as the athlete settles']] },
  thermo: { text: 'The water temperature.', facts: () => [['reading', `${M.CWI.temp} °C`]] },
  for: ov('for'), nfor: ov('nfor'), ots: ov('ots'),
};
