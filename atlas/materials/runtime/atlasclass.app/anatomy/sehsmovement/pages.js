// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';
import { tex } from '../engine/tex.js';

const f = M.f;
const range = r => `${r[0]}° to ${r[1]}°`;
const FX = [2, 4, 6, 8, 10];

export const PAGES = [
  {
    kicker: 'Chapter 10', title: 'Movement and levers', sub: 'planes, joints and the body’s levers',
    body: `
      <p class="lede">To describe a movement precisely, everyone has to start from the same posture and use the same words. That posture is the <b>anatomical position</b>: standing upright, facing forward, feet together, arms at the sides and <b>palms facing forward</b>.</p>
      <p>Every directional term describes where one part lies relative to another, as if the body were in that position, whatever it is actually doing. They come in pairs of opposites:</p>
      ${tbl(['term', 'means', 'example'], M.DIRS.map(d => [d.pair.join(' / '), d.is, d.ex]))}
      <p>Proximal and distal are used for the limbs; superior and inferior for the head and trunk. A few more pairs:</p>
      ${tbl(['term', 'means'], M.MORE_DIRS)}
      <p>This chapter names the planes the body moves in, the movements at each joint, and then treats the bones and muscles as <b>levers</b>: a muscle pulls on a bone, which turns about a joint.</p>`,
    cam: { target: [ST.position, 4.8, 0], az: 28, el: 10, dist: 34 }, lit: 'dirs', look: {}, scene: 'position',
    fig: 'Anatomical position',
  },
  {
    kicker: 'B.1.1 · IB SEHS', title: 'Planes and axes', sub: 'three slices through the body, and the lines movements turn about',
    body: `
      <p class="lede">Three imaginary <b>planes</b> cut through the body at right angles to one another. Most movements happen in one of them, turning about an <b>axis</b> that runs at right angles to that plane.</p>
      ${tbl(['plane', 'divides the body into', 'axis', 'movements'], M.PLANES.map(p => [p.name, p.divides, p.axis, p.moves]))}
      <p>The figure takes each plane in turn: arms raised forward in the <b>sagittal</b> plane, turning about a side-to-side axis through the shoulders; arms raised sideways in the <b>frontal</b> plane, turning about a front-to-back axis; the whole body turning in the <b>transverse</b> plane about a vertical axis.</p>
      ${tbl(['plane', 'sporting examples'], M.PLANES.map(p => [p.name, p.ex]))}
      <p>Real sporting movements often combine planes: a tennis serve uses all three. Analyzing one joint at a time keeps it manageable.</p>`,
    cam: { target: [ST.planes, 4.8, 0], az: 36, el: 16, dist: 40 }, lit: 'axis', look: {}, scene: 'planes',
    fig: 'Planes and axes',
  },
  {
    kicker: 'B.1.1 · IB SEHS', title: 'Flexion and extension', sub: 'bending and straightening, in the sagittal plane',
    body: `
      <p class="lede"><b>Flexion</b> decreases the angle at a joint; <b>extension</b> increases it, back toward the anatomical position. Both happen in the sagittal plane.</p>
      ${tbl(['term', 'means'], M.MOVES.filter(m => ['Flexion', 'Extension', 'Dorsiflexion', 'Plantar flexion'].includes(m.name)).map(m => [m.name, m.is]))}
      <p>The figure, seen from the side, runs through four joints. The angles are typical ranges from the anatomical position, not limits that every person reaches:</p>
      ${tbl(['movement', 'joint', 'typical range'], M.SAGITTAL.map(j => [j.name, j.joint, j.key === 'ankle' ? `${-j.range[0]}° plantar flexion to ${j.range[1]}° dorsiflexion` : `0° to ${j.range[1]}° of flexion`]))}
      <p>At the shoulder, flexion raises the arm forward; at the knee, flexion brings the heel toward the buttock. At the ankle the words change: lifting the top of the foot toward the shin is <b>dorsiflexion</b>, and pointing the toes, as in rising on tiptoe, is <b>plantar flexion</b>.</p>
      <p>A kick shows the pair in sequence: the knee flexes as the leg swings back, then extends as it swings through.</p>`,
    cam: { target: [ST.flex, 4.8, 0], az: 0, el: 6, dist: 32 }, lit: 'flexbody', look: {}, scene: 'flex',
    fig: 'Flexion and extension',
  },
  {
    kicker: 'B.1.1 · IB SEHS', title: 'Abduction, rotation and circumduction', sub: 'away from the midline, around a long axis, and in a cone',
    body: `
      <p class="lede">Movements in the frontal plane take a limb away from or back toward the body’s midline; rotation turns a part about its own long axis.</p>
      ${tbl(['term', 'means'], M.MOVES.filter(m => ['Abduction', 'Adduction', 'Rotation', 'Circumduction'].includes(m.name)).map(m => [m.name, m.is]))}
      <p>The figure, from the front:</p>
      ${tbl(['movement', 'typical range'], M.FRONTAL.map(j => [j.name, j.key === 'neckrot' ? `about ${j.range[1]}° each way` : j.key === 'circum' ? 'a full circle' : range(j.range)]))}
      <p><b>Abduction</b> of the shoulder lifts the arm sideways, as in a jumping jack; <b>adduction</b> brings it back. Rotation of the head is a turn in the transverse plane about a vertical axis. <b>Circumduction</b> is not a new direction: it chains flexion, abduction, extension and adduction, so the hand draws a circle and the arm sweeps out a cone. It needs a ball-and-socket joint, like the shoulder or hip, or a joint that moves in two planes.</p>`,
    cam: { target: [ST.abduct, 5.2, 0], az: 18, el: 10, dist: 34 }, lit: 'abbody', look: {}, scene: 'abduct',
    fig: 'Abduction and circumduction',
  },
  {
    kicker: 'B.1.1 · IB SEHS', title: 'More movement terms', sub: 'the forearm, the foot and the shoulder girdle',
    body: `
      <p class="lede">Some joints have movements of their own, with names of their own.</p>
      ${tbl(['movement', 'means'], M.OTHER.map(o => [o.name, o.is]))}
      <p>In the figure the elbow is bent to 90° so the turn of the forearm can be seen. With the palm up the forearm is <b>supinated</b> (a hand holding soup); turned palm down it is <b>pronated</b>. The radius rolls across the ulna to do it, so this is rotation at the elbow and wrist, not the shoulder.</p>
      <p>The foot <b>inverts</b> when its sole turns inward, the movement behind most ankle sprains, and <b>everts</b> when it turns outward. The shoulder girdle is <b>elevated</b> in a shrug and <b>depressed</b> as it lowers.</p>
      ${tbl(['term', 'means'], M.MORE_MOVES)}`,
    cam: { target: [ST.other, 4.8, 0], az: 24, el: 14, dist: 32 }, lit: 'otbody', look: {}, scene: 'other',
    fig: 'Pronation, inversion, elevation',
  },
  {
    kicker: 'B.1.1 · IB SEHS', title: 'Analyzing a movement: the squat', sub: 'joint by joint, phase by phase',
    body: `
      <p class="lede">A movement analysis names, for each joint and each phase, the movement, its plane and the muscles that drive it.</p>
      ${tbl(['joint', 'going down', 'coming up', 'plane', 'main muscles'], M.SQUAT.map(j => [j.joint, j.down, j.up, j.plane, j.agonist]))}
      <p>In this illustrative squat the bottom position has ${M.SQ.hip}° of hip flexion, ${M.SQ.knee}° of knee flexion and ${M.SQ.ankle}° of dorsiflexion. All three joints move in the sagittal plane, so a side view, as in the figure, shows the whole movement.</p>
      <p>On the way down the muscles that will extend the joints are lengthening under load: an <b>eccentric</b> contraction that controls the descent. On the way up the same muscles shorten: a <b>concentric</b> contraction. Gravity does the flexing; the extensors work in both phases.</p>
      <p>The arms come forward (shoulder flexion) to keep the center of mass over the feet as the hips move back.</p>`,
    cam: { target: [ST.squat, 4.6, 0], az: 0, el: 6, dist: 32 }, lit: 'joints', look: {}, scene: 'squat',
    fig: 'A squat',
  },
  {
    kicker: 'B.1.1 · IB SEHS HL', title: 'Anthropometry and ergonomic design', sub: 'measuring people to fit equipment to them',
    body: `
      <p class="lede"><b>Anthropometry</b> is the measurement of the body’s size and proportions: stature, limb lengths, reach, girths. <b>Ergonomics</b> uses those measurements to design equipment, clothing and spaces that fit the people who use them.</p>
      <p>Body dimensions in a population usually follow a normal distribution, so they are given as <b>percentiles</b>: the 5th percentile is the value 5% of people fall below. For a hypothetical population with mean stature ${M.STAT.mean} cm and standard deviation ${M.STAT.sd} cm:</p>
      ${tbl(['percentile', ...M.PCTS.map(p => `${p}th`)], [['z', ...M.PCTS.map(p => f(M.Z[p], 3))], ['stature (cm)', ...M.PCTS.map(p => f(M.statureAt(p), 1))]])}
      <div class="eq">${tex(String.raw`x = \mu + z\sigma = ${M.STAT.mean} + (${f(M.Z[95], 3)})(${M.STAT.sd}) = ${f(M.statureAt(95), 1)}\ \text{cm}`)}</div>
      <p>Designers usually aim to fit the <b>5th to 95th percentile</b>, 90% of users: a doorway is sized for a tall user (clearance), a control or a shelf for a short one (reach). Where one size cannot fit all, the design is made <b>adjustable</b>, like a car seat or a rowing-machine foot stretcher.</p>
      <p>In sport, a bicycle saddle is set from the rider’s inseam. One common rule of thumb puts the top of the saddle at ${M.SEAT.k} × inseam above the center of the bottom bracket: for an ${M.SEAT.inseam} cm inseam, ${M.SEAT.k} × ${M.SEAT.inseam} = ${f(M.SEAT_CM, 1)} cm. Racket grip sizes, shoe lasts and junior equipment (shorter bats, smaller balls, lower nets) are other anthropometric choices.</p>`,
    cam: { target: [ST.anthro - 1, 5.2, 0], az: 0, el: 6, dist: 64 }, lit: 'range', look: {}, scene: 'anthro',
    fig: 'Five statures',
  },
  {
    kicker: 'B.1.4 · IB SEHS', title: 'The three classes of lever', sub: 'fulcrum, load and effort, in three orders',
    body: `
      <p class="lede">A <b>lever</b> is a rigid bar that turns about a fixed point, the <b>fulcrum</b>. An <b>effort</b> applied at one place moves a <b>load</b> (the resistance) at another. In the body the bones are the bars, the joints the fulcrums and the muscles supply the effort; the load is the weight of the body part plus anything it holds.</p>
      <p>Which of the three is in the middle sets the class:</p>
      ${tbl(['class', 'arrangement', 'in the body', 'outside the body'], M.CLASSES.map(c => [c.name, c.order, c.body, c.other]))}
      <p>A way to remember it: <b>${M.MNEMONIC}</b>.</p>
      <p>In the figure each lever rocks in turn about its fulcrum: red arrows are efforts, blue arrows and blocks are loads. Most of the body’s levers are third class, with the muscle attached close to the joint.</p>`,
    cam: { target: [ST.classes, 6.4, 0], az: 0, el: 4, dist: 52 }, lit: 'first', look: {}, scene: 'classes',
    fig: 'Three classes',
  },
  {
    kicker: 'B.1.4 · IB SEHS', title: 'Mechanical advantage', sub: 'effort arm over load arm',
    body: `
      <p class="lede">Each force turns the lever with a <b>moment</b>: force × its perpendicular distance from the fulcrum. That distance is the force’s <b>arm</b>: the <b>effort arm</b> for the effort, the <b>load arm</b> for the load. The lever balances when the two moments are equal:</p>
      <div class="eq">${tex(String.raw`\text{effort} \times \text{effort arm} = \text{load} \times \text{load arm}`)}</div>
      <p>The <b>mechanical advantage</b> compares the arms:</p>
      <div class="eq">${tex(String.raw`\text{MA} = \frac{\text{effort arm}}{\text{load arm}} = \frac{\text{load}}{\text{effort}}`)}</div>
      <p>In the figure a fulcrum slides along a ${M.BEAM.len * M.BEAM.cm} cm bar with a ${M.BEAM.load} N load at one end:</p>
      ${tbl(['load arm (cm)', 'effort arm (cm)', 'MA', 'effort (N)'], FX.map(x => [f(x * M.BEAM.cm), f((M.BEAM.len - x) * M.BEAM.cm), f(M.maAt(x), 2), f(M.effortAt(x), 1)]))}
      <p>With MA above 1 a small effort moves a large load, but the effort has to move further than the load. With MA below 1 the effort must be larger than the load, but the load moves further and faster than the point where the effort acts: a gain in <b>speed and range of motion</b>. Second-class levers always have MA above 1, third-class levers always below 1, and first-class levers can have either.</p>`,
    cam: { target: [ST.ma, 4.2, 0], az: 0, el: 8, dist: 46 }, lit: 'fulcrum', look: {}, scene: 'ma',
    fig: 'A sliding fulcrum',
  },
  {
    kicker: 'B.1.4 · IB SEHS', title: 'First class: nodding the head', sub: 'the skull balanced on the atlas',
    body: `
      <p class="lede">The skull rocks on the first vertebra, the atlas, at the <b>atlanto-occipital joint</b>: the fulcrum. The head’s center of mass lies in front of it, so its weight (the load) tends to tip the face down. The neck extensors pull down on the back of the skull (the effort) to hold it up. Fulcrum in the middle: a first-class lever.</p>
      <p>With hypothetical but realistic sizes: a ${M.NECK.kg} kg head whose weight acts ${M.NECK.load} cm in front of the joint, and extensors acting ${M.NECK.effort} cm behind it.</p>
      <div class="eq">${tex(String.raw`W = mg = ${M.NECK.kg} \times ${M.G} = ${f(M.NECK_W, 1)}\ \text{N}`)}</div>
      <div class="eq">${tex(String.raw`E \times ${M.NECK.effort} = ${f(M.NECK_W, 1)} \times ${M.NECK.load} \;\Rightarrow\; E = ${f(M.NECK_E, 1)}\ \text{N}`)}</div>
      <div class="eq">${tex(String.raw`\text{MA} = \frac{${M.NECK.effort}}{${M.NECK.load}} = ${f(M.NECK_MA)}`)}</div>
      <p>The triceps extending the elbow is another first-class lever: the elbow joint lies between the triceps’ insertion on the olecranon and the load in the hand. Its effort arm is short, so its MA is below 1.</p>`,
    cam: { target: [ST.neck, 2.6, 0], az: 0, el: 6, dist: 44 }, lit: 'extensors', look: {}, scene: 'neck',
    fig: 'The head on the neck',
  },
  {
    kicker: 'B.1.4 · IB SEHS', title: 'Second class: rising on tiptoe', sub: 'the foot pivoting on its ball',
    body: `
      <p class="lede">In a calf raise the foot pivots on the <b>ball of the foot</b> (the fulcrum). Body weight acts down through the ankle (the load), and the gastrocnemius and soleus pull up on the heel through the Achilles tendon (the effort). The load is in the middle: a second-class lever.</p>
      <p>For a hypothetical ${M.CALF.kg} kg athlete on one foot, with the ankle ${M.CALF.load} cm and the Achilles insertion ${M.CALF.effort} cm behind the ball of the foot:</p>
      <div class="eq">${tex(String.raw`W = ${M.CALF.kg} \times ${M.G} = ${f(M.CALF_W)}\ \text{N}`)}</div>
      <div class="eq">${tex(String.raw`E \times ${M.CALF.effort} = ${f(M.CALF_W)} \times ${M.CALF.load} \;\Rightarrow\; E = ${f(M.CALF_E, 1)}\ \text{N}`)}</div>
      <div class="eq">${tex(String.raw`\text{MA} = \frac{${M.CALF.effort}}{${M.CALF.load}} = ${f(M.CALF_MA, 2)}`)}</div>
      <p>The effort arm is always longer than the load arm, so the MA is above 1: the calf muscles lift a load larger than their own pull. The price is distance: the heel must rise further than the ankle does.</p>
      <p>This is the simplified textbook model; biomechanists also analyze the same movement with the ankle as the fulcrum, but the version usually taught treats it as second class.</p>`,
    cam: { target: [ST.calf, 3.2, 0], az: 0, el: 8, dist: 40 }, lit: 'calfmuscle', look: {}, scene: 'calf',
    fig: 'A calf raise',
  },
  {
    kicker: 'B.1.4 · IB SEHS', title: 'Third class: the biceps curl', sub: 'a large force for speed and range',
    body: `
      <p class="lede">The elbow is the fulcrum, the biceps pulls on the radius just below it (the effort) and the weight in the hand is the load. The effort is in the middle: a third-class lever, the commonest kind in the body.</p>
      <p>With hypothetical sizes, an ${M.CURL.kg} kg dumbbell held ${M.CURL.load} cm from the elbow, the biceps inserting ${M.CURL.effort} cm from it, and the forearm level:</p>
      <div class="eq">${tex(String.raw`W = ${M.CURL.kg} \times ${M.G} = ${f(M.CURL_W, 1)}\ \text{N}`)}</div>
      <div class="eq">${tex(String.raw`E \times ${M.CURL.effort} = ${f(M.CURL_W, 1)} \times ${M.CURL.load} \;\Rightarrow\; E = ${f(M.CURL_E)}\ \text{N}`)}</div>
      <div class="eq">${tex(String.raw`\text{MA} = \frac{${M.CURL.effort}}{${M.CURL.load}} = ${f(M.CURL_MA, 3)}`)}</div>
      <p>The biceps pulls with ${f(M.CURL_E / M.CURL_W, 2)} times the dumbbell’s weight (ignoring the forearm’s own weight). The payoff is in the figure’s two arcs: as the elbow flexes from ${M.CURL_ANG[0]}° to ${M.CURL_ANG[1]}°, the hand travels ${f(M.CURL_SPEED, 2)} times as far as the insertion, in the same time, so it moves ${f(M.CURL_SPEED, 2)} times as fast. A short shortening of the muscle becomes a long, fast sweep of the hand: what a throw or a racket swing needs.</p>
      <p>The arms are perpendicular distances, so they change with joint angle; these numbers hold with the forearm level and the biceps pulling vertically.</p>`,
    cam: { target: [ST.curl, 7, 0], az: 0, el: 6, dist: 58 }, lit: 'biceps', look: {}, scene: 'curl',
    fig: 'A biceps curl',
  },
];

const pct = p => ({ text: `The ${p}th percentile of a hypothetical stature distribution.`, facts: () => [['stature', `${f(M.statureAt(p), 1)} cm`], ['z', f(M.Z[p], 3)]] });
export const PLATES = {
  posbody: { text: 'The anatomical position: the reference posture for every directional and movement term.', facts: () => [['palms', 'forward'], ['feet', 'together, facing forward']] },
  dirs: { text: 'Pairs of directional terms, read from the anatomical position.', facts: () => M.DIRS.map(d => [d.pair.join(' / '), d.is]) },
  plbody: { text: 'The body, moving in one plane at a time.', facts: () => M.PLANES.map(p => [p.name, p.ex]) },
  sagittal: { text: 'The sagittal plane divides the body into left and right.', facts: () => [['axis', M.PLANES[0].axis], ['movements', M.PLANES[0].moves]] },
  frontal: { text: 'The frontal plane divides the body into front and back.', facts: () => [['axis', M.PLANES[1].axis], ['movements', M.PLANES[1].moves]] },
  transverse: { text: 'The transverse plane divides the body into upper and lower.', facts: () => [['axis', M.PLANES[2].axis], ['movements', M.PLANES[2].moves]] },
  axis: { text: 'The axis a movement turns about, at right angles to its plane.', facts: () => M.PLANES.map(p => [p.name, p.axis]) },
  flexbody: { text: 'Flexion and extension, seen from the side.', facts: s => { const t = M.flexAt(s); return [['joint', t.j.joint], ['movement', t.verb], ['angle', `${Math.round(Math.abs(t.ang))}°`]]; } },
  abbody: { text: 'Abduction, adduction, rotation and circumduction, seen from the front.', facts: s => { const t = M.abductAt(s); return [['movement', t.j.name], ['now', t.verb]]; } },
  cone: { text: 'In circumduction the hand traces a circle; the arm sweeps a cone.', facts: () => [['combines', 'flexion, abduction, extension, adduction']] },
  otbody: { text: 'Movements with names of their own.', facts: s => { const t = M.otherAt(s); return [['movement', t.j.name], ['now', t.verb]]; } },
  sqbody: { text: 'A squat seen from the side (illustrative angles).', facts: s => { const t = M.squatAt(s); return [['phase', t.down ? 'down (eccentric)' : 'up (concentric)']]; } },
  joints: { text: 'Hip, knee and ankle: all three move in the sagittal plane.', facts: s => { const t = M.squatAt(s); return [['hip flexion', `${Math.round(t.hip)}°`], ['knee flexion', `${Math.round(t.knee)}°`], ['dorsiflexion', `${Math.round(t.ankle)}°`]]; } },
  p5: pct(5), p25: pct(25), p50: pct(50), p75: pct(75), p95: pct(95),
  range: { text: 'The usual design range: the 5th to the 95th percentile.', facts: () => [['from', `${f(M.statureAt(5), 1)} cm`], ['to', `${f(M.statureAt(95), 1)} cm`], ['fits', '90% of users']] },
  ruler: { text: 'Stature in cm.', facts: () => [['mean', `${M.STAT.mean} cm`], ['standard deviation', `${M.STAT.sd} cm`]] },
  first: { text: `First class: ${M.CLASSES[0].order}.`, facts: () => [['in the body', M.CLASSES[0].body], ['MA', 'above or below 1']] },
  second: { text: `Second class: ${M.CLASSES[1].order}.`, facts: () => [['in the body', M.CLASSES[1].body], ['MA', 'always above 1']] },
  third: { text: `Third class: ${M.CLASSES[2].order}.`, facts: () => [['in the body', M.CLASSES[2].body], ['MA', 'always below 1']] },
  beam: { text: `A ${M.BEAM.len * M.BEAM.cm} cm lever with a ${M.BEAM.load} N load at one end.`, facts: () => [['load', `${M.BEAM.load} N`]] },
  fulcrum: { text: 'The fulcrum, sliding along the bar.', facts: s => { const x = M.fulcrumAt(M.U(s, 'ma')); return [['load arm', `${f(x * M.BEAM.cm)} cm`], ['MA', f(M.maAt(x), 2)]]; } },
  forces: { text: 'The effort needed to balance the load.', facts: s => { const x = M.fulcrumAt(M.U(s, 'ma')); return [['load', `${M.BEAM.load} N`], ['effort', `${f(M.effortAt(x), 1)} N`]]; } },
  arms: { text: 'The effort arm (red) and load arm (blue), each from the fulcrum.', facts: s => { const x = M.fulcrumAt(M.U(s, 'ma')); return [['effort arm', `${f((M.BEAM.len - x) * M.BEAM.cm)} cm`], ['load arm', `${f(x * M.BEAM.cm)} cm`]]; } },
  skull: { text: 'The head: its weight is the load (hypothetical).', facts: () => [['mass', `${M.NECK.kg} kg`], ['weight', `${f(M.NECK_W, 1)} N`]] },
  cervical: { text: 'The atlanto-occipital joint, between the skull and the atlas: the fulcrum.', facts: () => [['class', 'first']] },
  extensors: { text: 'The neck extensors supply the effort.', facts: () => [['effort', `${f(M.NECK_E, 1)} N`], ['effort arm', `${M.NECK.effort} cm`]] },
  neckforces: { text: 'Effort and load on the head.', facts: () => [['effort', `${f(M.NECK_E, 1)} N`], ['load', `${f(M.NECK_W, 1)} N`]] },
  neckarms: { text: 'The lever arms of the head.', facts: () => [['effort arm', `${M.NECK.effort} cm`], ['load arm', `${M.NECK.load} cm`], ['MA', f(M.NECK_MA)]] },
  calffoot: { text: 'The foot as a lever, pivoting on its ball.', facts: () => [['load arm', `${M.CALF.load} cm`], ['class', 'second']] },
  calfmuscle: { text: 'Gastrocnemius and soleus, pulling through the Achilles tendon.', facts: () => [['effort', `${f(M.CALF_E, 1)} N`], ['effort arm', `${M.CALF.effort} cm`]] },
  calfforces: { text: 'Effort and load in a one-foot calf raise (hypothetical).', facts: () => [['effort', `${f(M.CALF_E, 1)} N`], ['load', `${f(M.CALF_W)} N`]] },
  calfarms: { text: 'The lever arms of the foot.', facts: () => [['effort arm', `${M.CALF.effort} cm`], ['load arm', `${M.CALF.load} cm`], ['MA', f(M.CALF_MA, 2)]] },
  upperarm: { text: 'The upper arm, and the elbow: the fulcrum.', facts: s => [['elbow angle', `${Math.round(M.curlAt(M.U(s, 'curl')))}°`]] },
  forearm: { text: 'The forearm: the lever.', facts: () => [['load arm', `${M.CURL.load} cm`]] },
  dumbbell: { text: 'The dumbbell: the load (hypothetical).', facts: () => [['mass', `${M.CURL.kg} kg`], ['weight', `${f(M.CURL_W, 1)} N`]] },
  biceps: { text: 'Biceps brachii: the effort, inserting close to the elbow.', facts: () => [['effort arm', `${M.CURL.effort} cm`], ['effort', `${f(M.CURL_E)} N`]] },
  curlforces: { text: 'Effort and load with the forearm level.', facts: () => [['effort', `${f(M.CURL_E)} N`], ['load', `${f(M.CURL_W, 1)} N`], ['MA', f(M.CURL_MA, 3)]] },
  paths: { text: 'The arcs traced by the hand and by the biceps insertion.', facts: () => [['hand ÷ insertion', `${f(M.CURL_SPEED, 2)} ×`]] },
};
