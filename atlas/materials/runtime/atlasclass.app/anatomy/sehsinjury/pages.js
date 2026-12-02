// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';
import { tex } from '../engine/tex.js';

const f = M.f;
const grade = s => M.GRADES[M.cycle(s, 'soft', 3).k];
const SESSION_TEXT = `${M.SESSION.min}-minute session rated ${M.SESSION.rpe} gives ${M.SESSION.rpe} × ${M.SESSION.min} = ${M.SESSION_AU} arbitrary units (AU)`;
const week = s => M.weekAt(M.U(s, 'acwr'));

export const PAGES = [
  {
    kicker: 'Chapter 12', title: 'Injury', sub: 'intrinsic and extrinsic risk factors',
    body: `
      <p class="lede">Most sports injuries are not bad luck. They happen when the load on a tissue exceeds what it can bear, and many things, inside the athlete and around them, change both sides of that balance.</p>
      <p><b>Intrinsic</b> risk factors belong to the athlete; <b>extrinsic</b> ones come from outside. The figure lights each in turn:</p>
      ${tbl(['factor', 'type', 'why it matters'], M.RISKS.map(r => [r.name, r.kind, r.why]))}
      <p>Factors combine. A fatigued player (intrinsic) on a wet pitch (extrinsic) late in a congested week of fixtures (extrinsic) is at far higher risk than any one factor suggests. Previous injury is the strongest single predictor, which is why full rehabilitation matters so much.</p>
      <p>Some factors can be changed (fitness, technique, load, equipment, surfaces) and some cannot (age, sex, previous injury). Prevention concentrates on the first group, and screens for the second so that athletes at risk get extra attention.</p>`,
    cam: { target: [ST.risk, 4.8, 0], az: -6, el: 8, dist: 54 }, lit: 'previous', look: {}, scene: 'risk',
    fig: 'Risk factors for injury',
  },
  {
    kicker: 'B.3.1 · IB SEHS HL', title: 'Acute and overuse injuries', sub: 'one big load, or many small ones',
    body: `
      <p class="lede">Every tissue has a capacity: the load it can take before it fails. An injury is acute or chronic depending on how that capacity is exceeded.</p>
      <ul>
        <li><b>Acute</b> injuries happen suddenly, from one identifiable event: a single load far above capacity (a tackle, a fall, a mistimed landing). Pain and swelling are immediate. Sprains, strains, fractures, dislocations and concussions are usually acute.</li>
        <li><b>Chronic (overuse)</b> injuries build gradually, from repeated loads each well within capacity. If the tissue does not fully repair between sessions, its capacity creeps down until an ordinary load is too much. There is no single moment of injury; pain starts mild, during or after exercise, and worsens.</li>
      </ul>
      <p>In the illustrative right-hand panel each daily session loads the tissue to ${M.REP.load} of its fresh capacity. Each costs ${M.REP.damage} of capacity but a day’s recovery restores only ${M.REP.repair}, a net loss of ${f(M.REP.damage - M.REP.repair, 3)} a day. Capacity falls from ${M.CAP0} to ${M.REP.load} in (${M.CAP0} − ${M.REP.load}) ÷ ${f(M.REP.damage - M.REP.repair, 3)} = ${M.N_FAIL} sessions: on day ${M.N_FAIL} the usual session injures.</p>
      ${tbl(['overuse injury', 'typical case'], M.OVERUSE.map(o => [o.name, o.ex]))}
      <p>Overuse injuries come mostly from training errors: too much, too soon, too often, too little rest. They are common in endurance and repetitive sports and in young athletes, whose growing bones and tendon attachments are vulnerable.</p>`,
    cam: { target: [ST.overuse - 0.4, 3.0, 0], az: -6, el: 8, dist: 60 }, lit: 'overuse', look: {}, scene: 'overuse',
    fig: 'Acute against overuse',
  },
  {
    kicker: 'B.3.1 · IB SEHS', title: 'Soft-tissue injuries', sub: 'sprains, strains and contusions',
    body: `
      <p class="lede">Soft tissues (ligaments, muscles, tendons) are the most often injured. They are named by the tissue that fails.</p>
      ${tbl(['injury', 'tissue', 'example'], M.SOFT.map(x => [x.name, x.tissue, x.ex]))}
      <p>Sprains and strains are <b>graded</b> by how much of the tissue is torn. In the figure the collagen fibers of a ligament and a muscle–tendon unit tear as the grade rises:</p>
      ${tbl(['grade', 'damage'], M.GRADES.map(g => [g.g, g.is]))}
      <p>A <b>contusion</b> is a bruise: a direct blow crushes muscle against bone and bleeding (a haematoma) spreads in the tissue. A deep thigh contusion that is massaged or heated too early can lead to bone forming in the muscle (myositis ossificans), one reason for gentle early treatment.</p>
      <p>Muscle strains are commonest in two-joint muscles working eccentrically at speed: the hamstrings in sprinting, the calf (gastrocnemius) in pushing off. Ligament sprains are commonest at the ankle, where the foot rolls inward (inversion).</p>`,
    cam: { target: [ST.soft - 1, 2.0, 0], az: -6, el: 10, dist: 56 }, lit: 'sprain', look: {}, scene: 'soft',
    fig: 'Sprain, strain and contusion',
  },
  {
    kicker: 'B.3.1 · IB SEHS', title: 'Bone injuries: fractures', sub: 'how bones break, and why the pattern tells you the force',
    body: `
      <p class="lede">A fracture is a break in a bone. The direction and type of force leave their mark in the pattern of the break.</p>
      ${tbl(['fracture', 'what it looks like and causes'], M.FRACTURES.map(x => [x.name, x.is]))}
      <p>A fracture is also <b>closed</b> (simple), where ${M.OPEN_CLOSED.closed}, or <b>open</b> (compound), where ${M.OPEN_CLOSED.open}.</p>
      <p>Signs: pain at one point on the bone, swelling, deformity, loss of function, sometimes a grating feeling (crepitus). An X-ray confirms it; a stress fracture may not show for two or three weeks, and an MRI or bone scan finds it earlier.</p>
      <p><b>Stress fractures</b> are overuse injuries: repeated loading causes microdamage faster than bone remodels. They are common in runners (tibia, metatarsals) after sudden rises in mileage, and more likely with low energy availability and, in female athletes, with menstrual disturbance (low bone density).</p>`,
    cam: { target: [ST.bone, 3.6, 0], az: -6, el: 8, dist: 64 }, lit: 'transverse', look: {}, scene: 'bone',
    fig: 'Types of fracture',
  },
  {
    kicker: 'B.3.1 · IB SEHS', title: 'Joint injuries', sub: 'the ACL, menisci and dislocation',
    body: `
      <p class="lede">A joint is held together by ligaments, cartilage and the muscles round it. Joint injuries can end seasons because the tissues involved heal slowly or not at all.</p>
      <p><b>Anterior cruciate ligament (ACL).</b> Inside the knee, the ACL runs from the back of the femur to the front of the tibia and stops the tibia sliding forward under the femur (the PCL stops it sliding back). In the figure the tibia is drawn forward, as in a clinical (Lachman) test: with the ACL intact it moves about ${M.KNEE.normal} mm; once torn, much further (illustrative numbers). A side-to-side difference of ${M.SIDE_DIFF} mm or more on an arthrometer suggests a tear.</p>
      <p>Most ACL tears are <b>non-contact</b>, during:</p>
      <ul>${M.ACL_RISK.map(r => `<li>${r}</li>`).join('')}</ul>
      <p>A torn ACL does not heal by itself; athletes who want to return to cutting sports usually have it reconstructed with a tendon graft, then spend 9 months or more in rehabilitation. The <b>menisci</b>, cartilage pads that spread load across the knee, are often torn at the same time by twisting.</p>
      <p><b>Dislocation</b>: the bones of a joint are forced fully out of contact (partly out: subluxation). The shoulder is the commonest, the humeral head pushed forward out of its shallow socket by a fall on an outstretched, turned-out arm. Ligaments and the joint capsule are stretched or torn, so it can happen again.</p>`,
    cam: { target: [ST.knee + 0.4, 4.2, 0], az: -10, el: 8, dist: 40 }, lit: 'acl', look: {}, scene: 'knee',
    fig: 'The ACL in the knee',
  },
  {
    kicker: 'B.3.1 · IB SEHS', title: 'Concussion', sub: 'a brain injury from a blow; graded return to sport',
    body: `
      <p class="lede">Concussion is a brain injury caused by a blow to the head, or to the body that jerks the head. Most do not involve losing consciousness, which is why so many are missed.</p>
      <p>The brain floats in cerebrospinal fluid inside the skull. When the head is struck or stopped suddenly, the skull changes speed first; the brain lags, strikes the skull on the side of the impact (<b>coup</b>), then rebounds into the opposite side (<b>contrecoup</b>). Rotation of the head shears nerve fibers too. The damage is to how brain cells work, not usually something an ordinary scan can see.</p>
      <p>Signs and symptoms can appear at once or over hours:</p>
      <ul>${M.SIGNS.map(x => `<li>${x}</li>`).join('')}</ul>
      <p>The rule is <b>"if in doubt, sit them out"</b>: an athlete suspected of concussion leaves play and does not return that day. A second blow before recovery can be far more serious. Return follows a graded strategy, each step taking at least ${M.STEP_H} hours, dropping back a step if symptoms return:</p>
      ${tbl(['step', 'stage', 'activity'], M.RTS.map(r => [r.step, r.name, r.is]))}
      <p>So even if every step passes at the first attempt, return to sport comes at the earliest ${M.MIN_DAYS} days after starting step 1; children and adolescents are usually managed more cautiously.</p>`,
    cam: { target: [ST.concussion + 1.2, 5.6, 0], az: -6, el: 8, dist: 36 }, lit: 'brain', look: {}, scene: 'concussion',
    fig: 'Coup and contrecoup',
  },
  {
    kicker: 'B.3.1 · IB SEHS', title: 'Preventing injury: warm-up and more', sub: 'why a warm muscle tears less easily',
    body: `
      <p class="lede">Prevention attacks the risk factors that can be changed. The warm-up is the most familiar, and it works partly by changing the tissues themselves.</p>
      ${tbl(['warm-up part', 'what it does'], M.WARMUP.map(w => [w.name, w.is]))}
      <p>A warm muscle–tendon unit is more compliant: it stretches further and absorbs more energy before it fails. The figure shows the pattern found in laboratory tests with illustrative curves: the area under each stress–strain curve is the energy absorbed before failure, here ${f(100 * M.E_GAIN)}% more for the warm muscle. Warming also speeds nerve conduction and reaction time.</p>
      <p>Other prevention strategies:</p>
      <ul>
        <li><b>Structured programs</b> such as the FIFA 11+ (running, strength, plyometric and balance exercises) reduce injuries in team sports when done regularly.</li>
        <li><b>Strength and neuromuscular training</b>: eccentric hamstring exercise (the Nordic curl) for strains; landing and cutting technique for ACL injury.</li>
        <li><b>Protective equipment</b>: helmets, mouthguards, shin pads, braces and taping, properly fitted.</li>
        <li><b>Rules and officiating</b>: banning dangerous tackles, concussion substitutes.</li>
        <li><b>Load management</b>, the next page.</li>
      </ul>`,
    cam: { target: [ST.warm - 0.5, 4.0, 0], az: -6, el: 8, dist: 52 }, lit: 'warm', look: {}, scene: 'warm',
    fig: 'Cold and warm muscle stretched to failure',
  },
  {
    kicker: 'B.3.1 · IB SEHS', title: 'Load management: the acute:chronic workload ratio', sub: 'how sudden rises in training load raise injury risk',
    body: `
      <p class="lede">Athletes who train hard and steadily are injured less, not more. Trouble comes from training load that rises faster than the body has adapted to.</p>
      <p>Coaches quantify internal load with <b>session RPE</b>: the athlete’s rating of perceived exertion (0–10) times the session’s minutes. A ${SESSION_TEXT}.</p>
      <p>The <b>acute:chronic workload ratio (ACWR)</b> compares this week’s load (acute) with the average weekly load over the last four weeks (chronic, what the athlete is prepared for):</p>
      <div class="eq">${tex(String.raw`\text{ACWR} = \frac{\text{acute load (this week)}}{\text{chronic load (4-week average)}}`)}</div>
      <p>Ratios of about ${M.ZONE.lo}–${M.ZONE.hi} have been linked to the lowest risk (the "sweet spot"); above about ${M.ZONE.danger} risk rises sharply. In the hypothetical diary in the figure, week ${M.SPIKE_WEEK + 1} jumps to ${f(M.WEEKS[M.SPIKE_WEEK])} AU:</p>
      <div class="eq">${tex(String.raw`\text{chronic} = \frac{${M.WEEKS.slice(M.SPIKE_WEEK - 3, M.SPIKE_WEEK + 1).join(' + ')}}{4} = ${f(M.SPIKE_CHRONIC)} \qquad \text{ACWR} = \frac{${M.WEEKS[M.SPIKE_WEEK]}}{${f(M.SPIKE_CHRONIC)}} = ${f(M.SPIKE_ACWR, 2)}`)}</div>
      ${tbl(['week', ...M.WEEKS.map((_, i) => i + 1)], [['load (AU)', ...M.WEEKS], ['ACWR', ...M.WEEKS.map((_, i) => f(M.acwrAt(i), 2))]])}
      <p>A ratio of ${f(M.SPIKE_ACWR, 2)} puts the athlete in the danger zone. The fix is to raise load gradually (a common rule of thumb is no more than about 10% a week) and to keep chronic load high, which protects. The ACWR is a monitoring tool, not a precise predictor: researchers still debate how best to calculate it.</p>`,
    cam: { target: [ST.acwr, 5.0, 0], az: -6, el: 8, dist: 50 }, lit: 'ratio', look: {}, scene: 'acwr',
    fig: 'Acute:chronic workload ratio',
  },
  {
    kicker: 'B.3.2 · IB SEHS', title: 'First aid: from PRICE to POLICE', sub: 'the first days, and the phases of healing',
    body: `
      <p class="lede">What is done in the first minutes and days after a soft-tissue injury limits the damage and sets up the repair.</p>
      <p>The traditional protocol was <b>PRICE</b>: ${M.PRICE.map(([k, n]) => `<b>${k}</b>${n.slice(1)}`).join(', ')}. It has largely been replaced by <b>POLICE</b>: ${M.POLICE.map(([k, n]) => `<b>${k}</b> ${n.toLowerCase()}`).join(', ')}.</p>
      <ul>
        <li><b>Protection</b>: stop playing, protect the area (crutches, a brace) for the first day or so.</li>
        <li><b>Optimal loading</b> replaces rest: early, gentle, pain-free movement and loading guide the new collagen and avoid stiffness and muscle loss. Complete rest slows healing.</li>
        <li><b>Ice</b>: ${M.ICE.min[0]}–${M.ICE.min[1]} minutes about every ${M.ICE.every} hours, through a cloth, eases pain.</li>
        <li><b>Compression</b> and <b>elevation</b> limit swelling.</li>
      </ul>
      <p>Soft tissue heals in three overlapping phases, shown on a log time scale in the figure:</p>
      ${tbl(['phase', 'roughly', 'what happens'], M.PHASES.map(p => [p.name, `day ${p.from || '0'} to ${p.to >= 365 ? 'a year or more' : `day ${p.to}`}`, p.is]))}
      <p>Treatment follows the phases: protect during inflammation, load progressively during repair, and add strength, speed and sport-specific stress during remodeling, so the scar lines up along the lines of stress.</p>`,
    cam: { target: [ST.healing - 1, 4.2, 0], az: -6, el: 8, dist: 56 }, lit: 'inflam', look: {}, scene: 'healing',
    fig: 'The phases of healing',
  },
  {
    kicker: 'B.3.2 · IB SEHS', title: 'Rehabilitation and return to play', sub: 'stages passed by criteria, not by the calendar',
    body: `
      <p class="lede">Rehabilitation restores the injured athlete to full function and lowers the chance of the injury coming back. It is a sequence of stages, each started only when the last is complete.</p>
      ${tbl(['stage', 'aim'], M.STAGES.map((s, i) => [`${i + 1}. ${s.name}`, s.is]))}
      <p>Modern rehabilitation is <b>criteria-based</b>: the athlete moves on by meeting targets (full range of motion, no swelling, strength within 10% of the other side, completing sport-specific drills), not when a number of weeks has passed. Psychological readiness counts too: fear of re-injury lowers performance and raises risk.</p>
      <p>A common return-to-play test after a knee injury is the <b>limb symmetry index</b> on single-leg hop tests. A hypothetical athlete hops ${M.HOP.injured} m on the injured leg and ${M.HOP.healthy} m on the healthy one:</p>
      <div class="eq">${tex(String.raw`\text{LSI} = \frac{\text{injured}}{\text{healthy}} \times 100 = \frac{${M.HOP.injured}}{${M.HOP.healthy}} \times 100 = ${f(M.LSI, 1)}\%`)}</div>
      <p>At least ${M.LSI_MIN}% is a usual threshold, so this athlete passes that criterion. The final decision to return to play is shared between the medical staff, the coach and the athlete, weighing the risk of the sport and the stage of the season.</p>`,
    cam: { target: [ST.rehab, 4.6, 0], az: -10, el: 10, dist: 48 }, lit: 'stage0', look: {}, scene: 'rehab',
    fig: 'Stages of rehabilitation',
  },
];

const risk = r => ({ text: `${r.name} (${r.kind}): ${r.why}.`, facts: () => [['type', r.kind], ['can be changed', ['previous', 'age'].includes(r.key) ? 'no' : 'yes, at least partly']] });
const frac = x => ({ text: `${x.name} fracture: ${x.is}.`, facts: () => [['type', x.name.toLowerCase()]] });
const phase = p => ({ text: `${p.name}: ${p.is}.`, facts: s => { const d = M.dayAt(M.U(s, 'healing')); return [['roughly', `day ${p.from} to ${p.to}`], ['activity now', `${Math.round(100 * M.activity(p, d))}%`]]; } });
const stage = (st, i) => ({ text: `Stage ${i + 1}, ${st.name.toLowerCase()}: ${st.is}.`, facts: () => [['passed by', i === M.STAGES.length - 1 ? `hop LSI ≥ ${M.LSI_MIN}%` : 'meeting its criteria']] });
export const PLATES = {
  athlete: { text: 'The athlete: intrinsic factors are part of them.', facts: () => [['intrinsic', `${M.RISKS.filter(r => r.kind === 'intrinsic').length} shown`], ['extrinsic', `${M.RISKS.filter(r => r.kind === 'extrinsic').length} shown`]] },
  ...Object.fromEntries(M.RISKS.map(r => [r.key, risk(r)])),
  acute: { text: 'Acute injury: one load above capacity.', facts: () => [['load', `${M.SPIKE} × capacity`]] },
  overuse: { text: 'Overuse: each load below capacity, but capacity wears down without enough recovery.', facts: () => [['daily load', `${M.REP.load} × fresh capacity`], ['net loss a day', f(M.REP.damage - M.REP.repair, 3)], ['injured on day', M.N_FAIL]] },
  sprain: { text: 'A sprain: ligament fibers stretched or torn.', facts: s => [['grade now', grade(s).g], ['means', grade(s).is]] },
  strain: { text: 'A strain: muscle or tendon fibers stretched or torn.', facts: s => [['grade now', grade(s).g]] },
  contusion: { text: 'A contusion: a blow crushes muscle; bleeding spreads.', facts: () => [['also called', 'a bruise; a "dead leg"']] },
  ...Object.fromEntries(M.FRACTURES.map(x => [x.key, frac(x)])),
  femur: { text: 'The femur and its condyles; the patella in front.', facts: () => [['joint', 'the knee, a modified hinge']] },
  tibia: { text: 'The tibia, drawn forward as in a Lachman test.', facts: s => [['forward', `${f(M.transAt(M.U(s, 'knee')).mm, 1)} mm (illustrative)`]] },
  acl: { text: 'The ACL: back of the femur to the front of the tibia. It stops the tibia sliding forward.', facts: s => [['now', M.transAt(M.U(s, 'knee')).torn ? 'torn' : 'intact'], ['tear suggested by', `≥ ${M.SIDE_DIFF} mm side-to-side`]] },
  pcl: { text: 'The PCL: stops the tibia sliding backward.', facts: () => [['crosses', 'the ACL, making an X']] },
  pull: { text: 'The pull forward on the tibia.', facts: () => [['test', 'Lachman']] },
  body: { text: 'Neck and shoulders: a blow to the body can also jerk the head.', facts: () => [['rule', 'if in doubt, sit them out']] },
  skull: { text: 'The skull changes speed first.', facts: () => [['inside', 'cerebrospinal fluid']] },
  brain: { text: 'The brain lags, then strikes the skull: coup, then contrecoup.', facts: () => [['return', `${M.RTS.length} graded steps, ≥ ${M.STEP_H} h each`]] },
  ball: { text: 'The blow.', facts: () => [['could be', 'a ball, an elbow, the ground']] },
  cold: { text: 'A cold muscle–tendon unit: stiffer, fails at a shorter stretch.', facts: () => [['fails at', `${f(100 * M.CURVES.cold.fail)}% stretch`], ['energy absorbed', `${f(M.E_COLD, 2)} (illustrative)`]] },
  warm: { text: 'A warm muscle–tendon unit: stretches further and absorbs more energy before failing.', facts: () => [['fails at', `${f(100 * M.CURVES.warm.fail)}% stretch`], ['energy absorbed', `${f(M.E_WARM, 2)} (illustrative)`]] },
  weekly: { text: 'Weekly load: the sum of session RPE × minutes (hypothetical diary).', facts: s => [['week', week(s) + 1], ['load', `${M.WEEKS[week(s)]} AU`]] },
  chronic: { text: 'Chronic load: the four-week rolling average.', facts: s => [['now', `${f(M.chronicAt(week(s)))} AU`]] },
  zone: { text: 'The sweet spot, and the danger line.', facts: () => [['sweet spot', `${M.ZONE.lo}–${M.ZONE.hi}`], ['danger above', M.ZONE.danger]] },
  ratio: { text: 'The acute:chronic workload ratio.', facts: s => [['week', week(s) + 1], ['ACWR', f(M.acwrAt(week(s)), 2)], ['zone', M.zoneOf(M.acwrAt(week(s)))]] },
  ...Object.fromEntries(M.PHASES.map(p => [p.key, phase(p)])),
  today: { text: 'Time since injury, on a log scale.', facts: s => [['day', f(M.dayAt(M.U(s, 'healing')), 1)]] },
  police: { text: 'POLICE: Protection, Optimal Loading, Ice, Compression, Elevation.', facts: () => [['replaced', 'PRICE (Rest became Optimal loading)']] },
  ...Object.fromEntries(M.STAGES.map((st, i) => [`stage${i}`, stage(st, i)])),
  criteria: { text: 'Criteria: an athlete moves on when they can do what the next stage needs.', facts: () => [['example', `hop LSI ≥ ${M.LSI_MIN}%`]] },
  rehabber: { text: 'The athlete, climbing the stages.', facts: s => [['stage', `${M.stageAt(M.U(s, 'rehab')) + 1} of ${M.STAGES.length}`]] },
};
