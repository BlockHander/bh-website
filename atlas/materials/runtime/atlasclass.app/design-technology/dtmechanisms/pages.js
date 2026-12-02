// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, L = M.LEVER, Bl = M.BELL, S = M.SPUR, C = M.COMP, W = M.WORM, Rk = M.RACK, Bt = M.BELT, Bk = M.BIKE, Tk = M.TACKLE, Gb = M.GEARBOX, Cr = M.CAR;
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: 'Chapter 6', title: 'Mechanisms', sub: 'changing motion and force',
    body: `
      <p class="lede">A mechanism takes an input motion and force and turns them into the output a product needs: faster or slower, stronger or weaker, round or straight, this way or that.</p>
      <p>This chapter starts with the four kinds of <b>motion</b>, then the simplest mechanism, the <b>lever</b>, and the ideas every mechanism shares: <b>mechanical advantage</b>, <b>velocity ratio</b> and <b>efficiency</b>.</p>
      <p>It goes on to <b>linkages</b>, <b>gears</b> (spur, idler, compound, worm, rack and pinion, bevel), <b>belts and chains</b>, and <b>cams</b>, each with a worked example, and ends by choosing a mechanism for a product.</p>`,
    cam: { target: [ST.motion, 2.6, 0], az: 10, el: 14, dist: 54 }, lit: 'rotary', look: {}, scene: 'motion',
    fig: 'Four kinds of motion',
  },
  {
    kicker: 'A3.3 · IB Design Technology HL', title: 'Types of motion', sub: 'linear, rotary, reciprocating, oscillating',
    body: `
      ${tbl(['motion', 'what it is', 'examples'], M.MOTIONS.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
      <p>Most machines take one kind of motion in and give another out. An electric motor gives <b>rotary</b> motion; a mechanism might turn it into the <b>reciprocating</b> motion of a jigsaw blade (a crank and slider), the <b>linear</b> motion of a car window (a rack and pinion) or the <b>oscillating</b> sweep of a wiper (a crank and rocker).</p>
      <p>Every mechanism also trades force against distance. It can make the output force bigger than the input, but only by making it move a shorter distance, so the work put in, force × distance, is never less than the work got out.</p>`,
    cam: { target: [ST.motion, 2.6, 0], az: 0, el: 8, dist: 50 }, lit: 'reciprocating', look: {}, scene: 'motion',
    fig: 'Linear, rotary, reciprocating and oscillating',
  },
  {
    kicker: 'A3.3 · IB Design Technology HL', title: 'Levers', sub: 'mechanical advantage and velocity ratio',
    body: `
      <p class="lede">A <b>lever</b> is a rigid bar turning about a pivot, the <b>fulcrum</b>. The <b>effort</b> applied at one point moves a <b>load</b> at another.</p>
      ${tbl(['class', 'arrangement', 'examples'], M.CLASSES.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
      <p>Taking moments about the fulcrum, effort × its distance = load × its distance. A crowbar ${L.a} m long on the effort side of the fulcrum and ${L.b} m on the load side lifts a ${L.load} N load with</p>
      <div class="eq">${tex(String.raw`E = \frac{${L.load}\times${L.b}}{${L.a}} = ${f(L.effort, 0)}\ \text{N}, \qquad \text{MA} = \frac{\text{load}}{\text{effort}} = \frac{${L.load}}{${f(L.effort, 0)}} = ${f(L.MA, 0)}`)}</div>
      <p><b>Mechanical advantage</b> (MA) is load ÷ effort. <b>Velocity ratio</b> (VR) is the distance the effort moves ÷ the distance the load moves: here the effort end swings ${f(L.MA, 0)} times as far, so VR = ${f(L.MA, 0)} too. With no friction MA = VR; in real mechanisms MA is smaller.</p>
      <p>Class 2 levers always have MA greater than 1. Class 3 levers have MA less than 1: they give up force to gain distance and speed, as your forearm does.</p>`,
    cam: { target: [ST.lever + 1.6, 4.4, 0], az: 0, el: 8, dist: 44 }, lit: 'effort', look: {}, scene: 'lever',
    fig: 'A class 1 lever, with classes 2 and 3',
  },
  {
    kicker: 'A3.3 · IB Design Technology HL', title: 'Linkages', sub: 'bell cranks and parallel motion',
    body: `
      <p class="lede">A <b>linkage</b> is a set of rigid links joined by pivots. It carries a motion to where it is needed and can change its direction, its size or its force.</p>
      ${tbl(['linkage', 'what it does', 'examples'], M.LINKS.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
      <p>A <b>bell crank</b> is an L-shaped lever with the pivot at the corner. In the figure the input arm is ${Bl.a} mm and the output arm ${Bl.b} mm. A ${Bl.F} N push moving ${Bl.x} mm gives</p>
      <div class="eq">${tex(String.raw`F_\text{out} = ${Bl.F}\times\frac{${Bl.a}}{${Bl.b}} = ${f(Bl.Fout, 0)}\ \text{N}, \qquad x_\text{out} = ${Bl.x}\times\frac{${Bl.b}}{${Bl.a}} = ${f(Bl.xout, 0)}\ \text{mm}`)}</div>
      <p>at right angles to the input. The work in and out are the same, ${Bl.F} × ${Bl.x} = ${f(Bl.Fout, 0)} × ${f(Bl.xout, 0)} N mm, if friction is ignored.</p>
      <p>The <b>parallel linkage</b> on the right uses two equal links pivoted the same distance apart at both ends: the four pivots always form a parallelogram, so the tray stays level as it swings out of the box.</p>`,
    cam: { target: [ST.link, 3.4, 0], az: 0, el: 8, dist: 56 }, lit: 'bellcrank', look: {}, scene: 'link',
    fig: 'A bell crank and a parallel linkage',
  },
  {
    kicker: 'A3.3 · IB Design Technology HL', title: 'Gears', sub: 'velocity ratio, idlers and torque',
    body: `
      <p class="lede"><b>Spur gears</b> are toothed wheels on parallel shafts. Meshing teeth cannot slip, so the drive is exact, and the two gears turn in opposite directions.</p>
      <p>Each tooth of the driver pushes one tooth of the driven gear, so their speeds are in inverse proportion to their teeth:</p>
      <div class="eq">${tex(String.raw`\text{VR} = \frac{\text{teeth on driven}}{\text{teeth on driver}} = \frac{${S.z2}}{${S.z1}} = ${f(S.VR, 0)}, \qquad n_\text{out} = \frac{${S.n1}}{${f(S.VR, 0)}} = ${r0(S.n2)}\ \text{rpm}`)}</div>
      <p>The output turns ${f(S.VR, 0)} times slower and, ignoring friction, with ${f(S.VR, 0)} times the <b>torque</b> (turning force): a small gear driving a large one gears down for force; a large one driving a small one gears up for speed.</p>
      <p>The ${S.zi}-tooth gear between them is an <b>idler</b>. It turns at ${r0(S.ni)} rpm but cancels out of the ratio (${S.zi}/${S.z1} × ${S.z2}/${S.zi} = ${S.z2}/${S.z1}). It is used to make the driven gear turn the <b>same</b> way as the driver, or to bridge a gap between shafts.</p>`,
    cam: { target: [ST.gears + 1.2, 4.2, 0], az: 0, el: 6, dist: 52 }, lit: 'driven', look: {}, scene: 'gears',
    fig: 'A driver, an idler and a driven gear',
  },
  {
    kicker: 'B3.3 · IB Design Technology HL', title: 'Compound gear trains', sub: 'big ratios in a small space',
    body: `
      <p class="lede">One pair of spur gears rarely gives more than about 6:1 without the driven gear becoming huge. A <b>compound train</b> puts two gears on one shaft so that the ratios multiply.</p>
      <p>In the figure, motor pinion A (${C.A} teeth) drives B (${C.B} teeth). Fixed to B’s shaft is C (${C.C} teeth), which drives D (${C.D} teeth). B and C turn together.</p>
      <div class="eq">${tex(String.raw`\text{VR} = \frac{B}{A}\times\frac{D}{C} = \frac{${C.B}}{${C.A}}\times\frac{${C.D}}{${C.C}} = ${f(C.VR1, 0)}\times${f(C.VR2, 0)} = ${f(C.VR, 0)}`)}</div>
      <div class="eq">${tex(String.raw`n_D = \frac{${C.n}\ \text{rpm}}{${f(C.VR, 0)}} = ${r0(C.nD)}\ \text{rpm}`)}</div>
      <p>The middle shaft turns at ${C.n} ÷ ${f(C.VR1, 0)} = ${r0(C.nB)} rpm. A single pair would need a ${C.A * C.VR}-tooth gear for the same ratio. Each meshing pair reverses the direction, so after two pairs D turns the same way as the motor. Clocks, food mixers, electric screwdrivers and gearboxes are compound trains.</p>`,
    cam: { target: [ST.compound + 1.5, 4.6, 0], az: 20, el: 10, dist: 54 }, lit: 'gBC', look: {}, scene: 'compound',
    fig: 'A two-stage compound train',
  },
  {
    kicker: 'A3.3 · IB Design Technology HL', title: 'Worms, racks and bevels', sub: 'gears that change the axis or the motion',
    body: `
      ${tbl(['gear', 'what it does', 'used in'], [
        ['<b>worm and wheel</b>', 'a screw-like worm drives a wheel on a shaft at 90°; a huge reduction in one step; usually cannot be driven backward (self-locking)', 'guitar tuning pegs, gates, hoists'],
        ['<b>rack and pinion</b>', 'a pinion turning against a toothed bar: rotary ↔ linear', 'car steering, a drill press, sliding gates'],
        ['<b>bevel gears</b>', 'cone-shaped gears on shafts at an angle, usually 90°', 'hand drills, a car’s differential'],
      ])}
      <p>A single-start <b>worm</b> advances the wheel by one tooth per turn, so with a ${W.z}-tooth wheel</p>
      <div class="eq">${tex(String.raw`\text{VR} = \frac{\text{teeth on wheel}}{\text{starts on worm}} = \frac{${W.z}}{${W.starts}} = ${W.VR}, \qquad ${W.n}\ \text{rpm} \to ${r0(W.nout)}\ \text{rpm}`)}</div>
      <p>The price is efficiency: the worm slides across the wheel’s teeth, so much of the input is lost as heat.</p>
      <p>A <b>rack and pinion</b> moves the rack one circumference of the pinion’s pitch circle per turn. A ${Rk.z}-tooth pinion of module ${Rk.m} mm has a pitch diameter of ${Rk.z} × ${Rk.m} = ${Rk.d} mm:</p>
      <div class="eq">${tex(String.raw`\text{travel per turn} = \pi d = \pi\times${Rk.d} = ${f(Rk.travel, 1)}\ \text{mm}`)}</div>`,
    cam: { target: [ST.special - 1, 3.8, 0], az: 14, el: 10, dist: 60 }, lit: 'worm', look: {}, scene: 'special',
    fig: 'A worm and wheel, a rack and pinion, a bevel pair',
  },
  {
    kicker: 'A3.3 · IB Design Technology HL', title: 'Pulleys, belts and chains', sub: 'drives between distant shafts',
    body: `
      <p class="lede">A <b>belt</b> joins two pulleys on shafts some distance apart. Both rims move at the belt’s speed, so their turning speeds are in inverse proportion to their diameters.</p>
      <div class="eq">${tex(String.raw`\text{VR} = \frac{\text{driven diameter}}{\text{driver diameter}} = \frac{${Bt.d2}}{${Bt.d1}} = ${f(Bt.VR, 0)}, \qquad n_\text{out} = \frac{${Bt.n1}}{${f(Bt.VR, 0)}} = ${r0(Bt.n2)}\ \text{rpm}`)}</div>
      <p>Belts are quiet, cheap, need no lubrication and absorb shocks; a flat or V-belt can <b>slip</b> if overloaded, which protects the machine but makes the ratio inexact. A toothed (timing) belt cannot slip, so it is used where shafts must stay in step, as in a 3D printer.</p>
      <p>A <b>chain and sprockets</b> works the same way with teeth, so it cannot slip either. On a bicycle, a ${Bk.ring}-tooth chainring driving a ${Bk.sprocket}-tooth sprocket turns the back wheel ${f(Bk.turns, 0)} times per turn of the pedals; a ${Bk.wheel} m wheel then rolls</p>
      <div class="eq">${tex(String.raw`${f(Bk.turns, 0)}\times\pi\times${Bk.wheel} = ${f(Bk.dist, 2)}\ \text{m per turn of the pedals}`)}</div>
      <p>Here the ratio is a gear-<i>up</i>: speed gained for force given up.</p>`,
    cam: { target: [ST.belt - 0.2, 3.6, 0], az: 0, el: 6, dist: 38 }, lit: 'belt', look: {}, scene: 'belt',
    fig: 'A belt drive',
  },
  {
    kicker: 'A3.3 · IB Design Technology HL', title: 'Cams and followers', sub: 'rotary motion into a timed rise and fall',
    body: `
      <p class="lede">A <b>cam</b> is a shaped disc on a rotating shaft. A <b>follower</b> resting on its edge rises and falls as it turns, turning rotary motion into reciprocating motion with any timing the designer draws.</p>
      ${tbl(['cam', 'motion of the follower'], [['<b>eccentric</b> (a circle off-centre)', 'a smooth, continuous rise and fall'], ['<b>pear</b>', 'a long <b>dwell</b> (no motion), then a rise and a fall'], ['<b>snail (drop)</b>', 'a slow rise, then a sudden drop; it can turn one way only'], ['<b>heart</b>', 'a steady rise and fall at constant speed']])}
      <p>The pear cam in the figure has a ${M.CAM.R0} mm base circle and a nose that lifts a <b>knife-edge</b> follower ${M.CAM.lift} mm. Its <b>displacement graph</b> shows the follower’s lift against the cam’s angle: a dwell for 180°, a rise over 90° and a fall over 90°. One turn of the cam is one cycle.</p>
      <p>Followers can be <b>knife-edge</b> (precise but wears fast), <b>roller</b> (low friction, for fast cams) or <b>flat</b>. They are held on the cam by gravity or a spring. Cams time the valves in a car engine and drive many automata and toys.</p>`,
    cam: { target: [ST.cam + 1.5, 4.2, 0], az: 0, el: 6, dist: 54 }, lit: 'cam', look: {}, scene: 'cam',
    fig: 'A pear cam and its displacement graph',
  },
  {
    kicker: 'A3.3 · IB Design Technology HL', title: 'Efficiency', sub: 'work out over work in',
    body: `
      <p class="lede">Friction, bending and slipping waste some of the work put into every mechanism, mostly as heat. <b>Efficiency</b> is the fraction that comes out as useful work:</p>
      <div class="eq">${tex(String.raw`\eta = \frac{\text{useful work out}}{\text{work in}} = \frac{\text{MA}}{\text{VR}}`)}</div>
      <p>The block and tackle in the figure has ${Tk.n} sections of rope holding the moving block, so VR = ${Tk.VR}. It lifts ${Tk.load} N with an effort of ${Tk.effort} N:</p>
      <div class="eq">${tex(String.raw`\text{MA} = \frac{${Tk.load}}{${Tk.effort}} = ${f(Tk.MA, 1)}, \qquad \eta = \frac{${f(Tk.MA, 1)}}{${Tk.VR}} = ${r0(Tk.eff * 100)}\%`)}</div>
      <p>Lifting the load ${Tk.h} m means pulling ${f(Tk.n * Tk.h, 1)} m of rope: work in ${Tk.effort} × ${f(Tk.n * Tk.h, 1)} = ${r0(Tk.win)} J, useful work out ${Tk.load} × ${Tk.h} = ${r0(Tk.wout)} J. The other ${r0(Tk.win - Tk.wout)} J heats the pulleys’ bearings and the rope.</p>
      <p>The same applies to power: a gearbox taking ${Gb.pin} W in and giving ${Gb.pout} W out is ${r0(Gb.eff * 100)}% efficient. Lubrication, ball bearings and fewer stages raise efficiency.</p>`,
    cam: { target: [ST.eff - 0.5, 5, 0], az: 0, el: 6, dist: 52 }, lit: 'work', look: {}, scene: 'eff',
    fig: 'A block and tackle and its work',
  },
  {
    kicker: 'B3.3 · IB Design Technology HL', title: 'Choosing a mechanism', sub: 'a toy car’s gearbox',
    body: `
      <p class="lede">Choosing a mechanism starts from the motion the product needs and the motion available: the kind of motion, the speed and force, the direction, the space, the cost, the noise and the efficiency.</p>
      <p>A toy car’s small motor runs at ${Cr.motor} rpm; its wheels should turn at about ${Cr.wheel} rpm. It needs</p>
      <div class="eq">${tex(String.raw`\text{VR} = \frac{${Cr.motor}}{${Cr.wheel}} = ${f(Cr.VR, 0)}`)}</div>
      ${tbl(['option', 'for', 'against'], [
        [`<b>worm and wheel</b>, ${f(Cr.VR, 0)} teeth`, 'one stage, compact, turns the drive through 90° to the axle', `low efficiency (around ${r0(Cr.worm * 100)}%, typical), drains batteries`],
        [`<b>compound spur</b>, ${Cr.p}→${Cr.g1} and ${Cr.p}→${Cr.g2}`, `${Cr.VR1} × ${Cr.VR2} = ${f(Cr.VR1 * Cr.VR2, 0)}; about ${r0(Cr.eff2 * 100)}% efficient (${r0(Cr.spur * 100)}% per stage, typical)`, 'more parts; needs parallel shafts'],
        ['<b>belt</b>', 'quiet, cheap, protects the motor by slipping', `a ${f(Cr.VR, 0)}:1 pulley would be far too big`],
      ])}
      <p>The compound train wins for a battery toy: two cheap molded stages give the ratio and waste little energy. A worm would suit a slow, self-locking drive instead, such as a garage door or a lifting jack, where stopping the load slipping back matters more than efficiency.</p>`,
    cam: { target: [ST.choose + 1.4, 4.4, 0], az: 14, el: 8, dist: 48 }, lit: 'stage2', look: {}, scene: 'choose',
    fig: 'A two-stage gearbox driving a wheel',
  },
];

const Lth = s => M.leverAt(M.U(s, 'lever'));
export const PLATES = {
  ...Object.fromEntries(M.MOTIONS.map(([n, d, e]) => [n, { text: `${cap(n)} motion: ${d}.`, facts: () => [['examples', e]] }])),
  fulcrum: { text: 'The fulcrum: the pivot.', facts: () => [] },
  crowbar: { text: 'A class 1 lever: the fulcrum between effort and load.', facts: s => [['tilt', `${f(Lth(s) * 180 / Math.PI, 0)}°`], ['MA = VR', f(L.MA, 0)]] },
  lload: { text: 'The load, close to the fulcrum.', facts: () => [['load', `${L.load} N`], ['arm', `${L.b} m`]] },
  effort: { text: 'The effort, far from the fulcrum: a sixth of the force, six times the distance.', facts: () => [['effort', `${f(L.effort, 0)} N`], ['arm', `${L.a} m`]] },
  classes: { text: 'Class 2 (load in the middle) and class 3 (effort in the middle).', facts: () => M.CLASSES.slice(1).map(([n, , e]) => [n, e]) },
  bellcrank: { text: 'A bell crank: an L-shaped lever. It turns the motion through 90°.', facts: () => [['arms', `${Bl.a} mm, ${Bl.b} mm`], ['force', `× ${f(Bl.a / Bl.b, 1)}`], ['distance', `× ${f(Bl.b / Bl.a, 0)}`]] },
  bellin: { text: 'The input push.', facts: () => [['force', `${Bl.F} N`], ['travel', `${Bl.x} mm`]] },
  bellout: { text: 'The output lift.', facts: () => [['force', `${f(Bl.Fout, 0)} N`], ['travel', `${f(Bl.xout, 0)} mm`]] },
  parallel: { text: 'A parallel linkage: the four pivots always form a parallelogram, so the tray stays level.', facts: () => [] },
  driver: { text: 'The driver gear, on the motor shaft.', facts: () => [['teeth', `${S.z1}`], ['speed', `${S.n1} rpm`]] },
  idler: { text: 'An idler: it reverses the direction of the driven gear but leaves the ratio alone.', facts: () => [['teeth', `${S.zi}`], ['speed', `${r0(S.ni)} rpm`]] },
  driven: { text: 'The driven gear: three times the teeth, a third of the speed.', facts: () => [['teeth', `${S.z2}`], ['speed', `${r0(S.n2)} rpm`], ['VR', f(S.VR, 0)]] },
  gframe: { text: 'The frame holding the shafts.', facts: () => [] },
  gA: { text: 'Gear A, the motor’s pinion.', facts: () => [['teeth', `${C.A}`], ['speed', `${C.n} rpm`]] },
  gBC: { text: 'Gears B and C share a shaft, so they turn together: the ratios multiply.', facts: () => [['B', `${C.B} teeth`], ['C', `${C.C} teeth`], ['speed', `${r0(C.nB)} rpm`]] },
  gD: { text: 'Gear D, the output.', facts: () => [['teeth', `${C.D}`], ['speed', `${r0(C.nD)} rpm`], ['VR', f(C.VR, 0)]] },
  shafts: { text: 'Shafts and the motor.', facts: () => [] },
  worm: { text: 'A worm and wheel: one tooth of the wheel per turn of a single-start worm.', facts: () => [['VR', `${W.VR}`], ['speed', `${W.n} → ${r0(W.nout)} rpm`]] },
  rack: { text: 'A rack and pinion: rotary motion becomes linear.', facts: () => [['pitch diameter', `${Rk.d} mm`], ['travel per turn', `${f(Rk.travel, 1)} mm`]] },
  bevel: { text: 'A bevel pair: two cone gears turn the drive through 90°.', facts: () => [['teeth', `${M.BEVEL.z} and ${M.BEVEL.z}`], ['VR', '1']] },
  pdriver: { text: 'The small driver pulley on the motor.', facts: () => [['diameter', `${Bt.d1} mm`], ['speed', `${Bt.n1} rpm`]] },
  pdriven: { text: 'The large driven pulley.', facts: () => [['diameter', `${Bt.d2} mm`], ['speed', `${r0(Bt.n2)} rpm`]] },
  belt: { text: 'The belt: one speed all the way round, so both rims move equally fast.', facts: () => [['VR', f(Bt.VR, 0)]] },
  cam: { text: 'A pear cam: a dwell, then a rise and fall.', facts: s => [['angle', `${r0(360 * M.U(s, 'cam'))}°`]] },
  follower: { text: 'A knife-edge follower, guided to move straight up and down.', facts: s => [['lift', `${f(M.camTop(2 * Math.PI * M.U(s, 'cam')), 1)} mm`]] },
  liftgraph: { text: 'The displacement graph: the follower’s lift against the cam’s angle.', facts: () => [['dwell', '180°'], ['rise', '90°'], ['fall', '90°']] },
  upper: { text: 'The fixed block: two pulleys hung from the beam.', facts: () => [] },
  lower: { text: 'The moving block and its load, held by four sections of rope.', facts: s => [['lifted', `${f(Tk.h * M.hoistAt(M.U(s, 'eff')), 2)} m`]] },
  rope: { text: 'Four sections share the load, so the free end moves four times as far as the load: VR = 4.', facts: () => [['VR', `${Tk.VR}`]] },
  teffort: { text: 'The effort on the free end of the rope.', facts: () => [['effort', `${Tk.effort} N`], ['MA', f(Tk.MA, 1)]] },
  work: { text: 'Work in (effort × distance pulled) against useful work out (load × height).', facts: s => { const w = M.hoistAt(M.U(s, 'eff')); return [['in', `${r0(Tk.win * w)} J`], ['out', `${r0(Tk.wout * w)} J`], ['efficiency', `${r0(Tk.eff * 100)}%`]]; } },
  motor: { text: 'A small DC motor with a 10-tooth pinion.', facts: () => [['speed', `${Cr.motor} rpm`]] },
  stage1: { text: 'The first stage, and the pinion on the same shaft.', facts: () => [['VR', `${Cr.VR1}`], ['speed', `${r0(Cr.motor / Cr.VR1)} rpm`]] },
  stage2: { text: 'The second stage turns the axle and wheels.', facts: () => [['VR', `${Cr.VR2}`], ['overall', f(Cr.VR, 0)], ['speed', `${Cr.wheel} rpm`]] },
};
