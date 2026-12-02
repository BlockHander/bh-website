// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';
import { tex } from '../engine/tex.js';

const f = M.f;
const jump = s => M.jumpAt(M.U(s, 'third'));
const sprintT = s => M.sprintT(M.U(s, 'sprint'));
const SHOE_LABEL = `${M.SHOE.m} kg player`;
const shotT = s => M.S_T * M.smooth(0.08, 0.74, M.U(s, 'flight'));

export const PAGES = [
  {
    kicker: 'Chapter 11', title: 'Forces in sport', sub: 'scalars and vectors; distance and displacement',
    body: `
      <p class="lede">Every movement in sport is a body or an object being pushed and pulled. Biomechanics describes that motion with a few quantities, and the first thing to know about each is whether it has a direction.</p>
      <ul>
        <li>A <b>scalar</b> has size only: distance, speed, mass, time, energy.</li>
        <li>A <b>vector</b> has size and direction: displacement, velocity, acceleration, force, momentum. It is drawn as an arrow.</li>
      </ul>
      <p><b>Distance</b> is the length of the path traveled. <b>Displacement</b> is the straight-line change in position, from start to finish, with its direction.</p>
      <p>In the figure a winger (seen from above, hypothetical) runs ${M.LEGS[0][0]} m east, ${M.LEGS[1][1]} m north and ${-M.LEGS[2][0]} m west in ${M.RUN_S} s. The distance is ${M.LEG_LEN.join(' + ')} = ${M.DIST} m, but the east and west legs cancel, so the displacement is ${M.DISP} m north.</p>
      <div class="eq">${tex(String.raw`\text{speed} = \frac{\text{distance}}{\text{time}} = \frac{${M.DIST}}{${M.RUN_S}} = ${f(M.SPEED_AVG, 1)}\ \text{m/s} \qquad \text{velocity} = \frac{\text{displacement}}{\text{time}} = \frac{${M.DISP}}{${M.RUN_S}} = ${f(M.VEL_AVG, 1)}\ \text{m/s north}`)}</div>
      <p>One lap of a ${M.LAP} m track is a distance of ${M.LAP} m and a displacement of zero, so the average velocity over the lap is zero however fast it was run. Vectors add head to tail: the red displacement arrow is the sum of the three leg arrows.</p>`,
    cam: { target: [ST.vectors - 1.9, 4.2, 0], az: -6, el: 8, dist: 50 }, lit: 'displacement', look: {}, scene: 'vectors',
    fig: 'Distance and displacement',
  },
  {
    kicker: 'B.2.1 · IB SEHS', title: 'Displacement, velocity, acceleration: the 100 m', sub: 'splits, a velocity–time graph, and when a sprinter stops accelerating',
    body: `
      <p class="lede">A 100 m race is a whole lesson in kinematics. The sprinter starts at rest, accelerates hard, and spends the second half of the race at almost constant speed.</p>
      <p><b>Velocity</b> is the rate of change of displacement; <b>acceleration</b> is the rate of change of velocity (m/s²). On a velocity–time graph, the gradient is the acceleration and the area under the line is the displacement.</p>
      <p>The figure models a hypothetical elite sprinter with the standard exponential sprint curve, top speed ${M.SPRINT.vmax} m/s. The time for each 10 m, computed from that model:</p>
      ${tbl(['to', 'time (s)', '10 m split (s)', 'average speed (m/s)'], M.SPLITS.map(s => [`${s.x} m`, f(s.t, 2), f(s.split, 2), f(s.vbar, 2)]))}
      <p>The first 10 m takes ${f(M.SPLITS[0].split, 2)} s; each later 10 m takes less, until the splits settle near ${f(M.SPLITS[9].split, 2)} s. Add a reaction time of ${M.SPRINT.react} s to the ${f(M.T100, 2)} s of running and the time from the gun is ${f(M.TIME100, 2)} s.</p>
      <p>Acceleration is greatest at the start (${f(M.A0, 1)} m/s² here), which is why the drive phase from the blocks matters so much; by about 50–60 m it is almost zero. Real sprinters then <i>decelerate</i> slightly near the end, and the winner is often the one who slows least.</p>`,
    cam: { target: [ST.sprint, 4.4, 0], az: -6, el: 8, dist: 62 }, lit: 'velocity', look: {}, scene: 'sprint',
    fig: 'A 100 m sprint',
  },
  {
    kicker: 'B.2.1 · IB SEHS', title: 'Newton’s first and second laws', sub: 'inertia; F = ma at the start of a sprint',
    body: `
      <p class="lede">Newton’s laws connect force and motion. The first two say when an athlete’s velocity changes, and by how much.</p>
      <p><b>First law (inertia).</b> A body stays at rest, or moves at constant velocity in a straight line, unless an unbalanced (net) force acts on it. A ball on the penalty spot stays there until it is kicked; a sprinter at top speed needs no net forward force to keep going, only enough to balance the resistances.</p>
      <p><b>Second law.</b> The acceleration of a body is proportional to the net force on it and in the same direction:</p>
      <div class="eq">${tex(String.raw`F_{\text{net}} = ma`)}</div>
      <p>The figure is a free-body diagram of the sprinter leaving the blocks. Weight (${f(M.W_SPRINT)} N) and the track’s normal reaction balance vertically, so there is no vertical acceleration. Horizontally, friction from the track on her spikes is unbalanced. With mass ${M.SPRINT.m} kg and the model’s starting acceleration of ${f(M.A0, 2)} m/s²:</p>
      <div class="eq">${tex(String.raw`F = ma = ${M.SPRINT.m} \times ${f(M.A0, 2)} = ${f(M.F_START)}\ \text{N}`)}</div>
      <p>As she speeds up the net force falls: ${f(M.F_1S)} N after ${M.T_1S} s, ${f(M.F_4S)} N after ${M.T_4S} s. Her velocity (blue) keeps rising, but more and more slowly. A heavier athlete needs a bigger force for the same acceleration: that is inertia, measured by mass.</p>`,
    cam: { target: [ST.newton - 3.4, 3.4, 0], az: -6, el: 8, dist: 46 }, lit: 'netforce', look: {}, scene: 'newton',
    fig: 'Free-body diagram of a sprint start',
  },
  {
    kicker: 'B.2.1 · IB SEHS', title: 'Newton’s third law and ground reaction force', sub: 'action and reaction in a jump',
    body: `
      <p class="lede">An athlete can only accelerate by pushing on something that pushes back. The thing that pushes back is usually the ground.</p>
      <p><b>Third law.</b> When body A exerts a force on body B, B exerts an equal and opposite force on A. The two forces act on <i>different</i> bodies, so they never cancel each other.</p>
      <p>In the figure the jumper pushes down on the ground (blue); the ground pushes up on her with the same force, the <b>ground reaction force (GRF)</b> (red). Standing still, the GRF equals her weight, ${f(M.J_W)} N, and the net force is zero.</p>
      <p>To jump she pushes harder. With a hypothetical average GRF of ${M.JUMP.F} N for ${M.JUMP.push} s:</p>
      <div class="eq">${tex(String.raw`F_{\text{net}} = ${M.JUMP.F} - ${f(M.J_W)} = ${f(M.J_NET)}\ \text{N} \qquad a = \frac{${f(M.J_NET)}}{${M.JUMP.m}} = ${f(M.J_A, 2)}\ \text{m/s}^2`)}</div>
      <div class="eq">${tex(String.raw`v = at = ${f(M.J_A, 2)} \times ${M.JUMP.push} = ${f(M.J_V, 2)}\ \text{m/s} \qquad h = \frac{v^2}{2g} = ${f(M.J_H, 2)}\ \text{m}`)}</div>
      <p>The Earth also feels her push, but its mass is so large that its acceleration is immeasurably small. The same law drives a swimmer (pushing water back), a rower (the blade on the water) and a sprinter (pushing back and down on the track, which pushes her forward and up).</p>`,
    cam: { target: [ST.third - 0.4, 4.0, 0], az: -8, el: 8, dist: 40 }, lit: 'grf', look: {}, scene: 'third',
    fig: 'Action and reaction in a jump',
  },
  {
    kicker: 'B.2.1 · IB SEHS', title: 'Momentum and impulse', sub: 'a soft landing, a stiff landing, and a tackle',
    body: `
      <p class="lede">Momentum is mass in motion, and changing it takes a force acting for a time. How long that time is decides how big the force must be.</p>
      <div class="eq">${tex(String.raw`p = mv \qquad \text{impulse} = F\,\Delta t = \Delta p`)}</div>
      <p><b>Momentum</b> (kg m/s) is a vector. <b>Impulse</b> (N s) is the area under a force–time graph and equals the change in momentum.</p>
      <p><b>Landing.</b> A ${M.DROP.m} kg athlete steps off a ${M.DROP.h} m box and lands at ${f(M.L_V, 2)} m/s, with momentum ${f(M.L_P)} kg m/s to remove. The impulse is the same however she lands, but the force is not:</p>
      ${tbl(['landing', 'time to stop', 'average extra force'], [['stiff, legs straight', `${M.DROP.stiff} s`, `${f(M.F_STIFF)} N`], ['soft, knees and hips bending', `${M.DROP.soft} s`, `${f(M.F_SOFT)} N`]])}
      <p>In the figure both force–time curves enclose the same area; bending the joints spreads it over ${f(M.DROP.soft / M.DROP.stiff, 2)} times as long, so the force is ${f(M.DROP.soft / M.DROP.stiff, 2)} times smaller. The same idea explains crash mats, padded gloves and "giving" with the hands to catch a ball. (These forces are on top of body weight.)</p>
      <p><b>A tackle.</b> In a collision the total momentum is conserved. A ${M.TACKLE.m1} kg forward running at ${M.TACKLE.v1} m/s meets a ${M.TACKLE.m2} kg back running at ${-M.TACKLE.v2} m/s the other way, and they move off together:</p>
      <div class="eq">${tex(String.raw`v = \frac{${M.TACKLE.m1}\times${M.TACKLE.v1} + ${M.TACKLE.m2}\times(${M.TACKLE.v2})}{${M.TACKLE.m1}+${M.TACKLE.m2}} = \frac{${M.T_P1} - ${-M.T_P2}}{${M.TACKLE.m1 + M.TACKLE.m2}} = ${f(M.T_V, 2)}\ \text{m/s}`)}</div>
      <p>The pair keeps moving in the forward’s direction: the side with more momentum wins the collision.</p>`,
    cam: { target: [ST.landing, 5.6, 0], az: -6, el: 8, dist: 62 }, lit: 'soft', look: {}, scene: 'landing',
    fig: 'The same impulse, two landings',
  },
  {
    kicker: 'B.2.1 · IB SEHS', title: 'Projectile motion', sub: 'the flight of a shot put',
    body: `
      <p class="lede">Once a shot leaves the hand, the athlete can no longer change its path. Gravity alone (air resistance is tiny for a heavy shot) decides where it lands.</p>
      <p>Treat the release velocity as two independent parts:</p>
      <ul>
        <li><b>Horizontal</b>: no horizontal force, so the horizontal velocity stays constant (first law). The dots in the figure, at equal time intervals, are equally spaced across.</li>
        <li><b>Vertical</b>: gravity accelerates the shot downward at ${M.G} m/s² all the way (second law), so it slows on the way up, stops rising at the top, and speeds up on the way down.</li>
      </ul>
      <p>A hypothetical throw at ${M.SHOT.v} m/s and ${M.SHOT.deg}°, released ${M.SHOT.h} m up:</p>
      <div class="eq">${tex(String.raw`v_x = ${M.SHOT.v}\cos${M.SHOT.deg}^\circ = ${f(M.S_VX, 2)}\ \text{m/s} \qquad v_y = ${M.SHOT.v}\sin${M.SHOT.deg}^\circ = ${f(M.S_VY, 2)}\ \text{m/s}`)}</div>
      <p>It rises for ${f(M.S_VY, 2)} / ${M.G} = ${f(M.S_TUP, 2)} s to a peak of ${f(M.S_TOP, 2)} m, and lands after ${f(M.S_T, 2)} s in all (solving ${M.SHOT.h} + ${f(M.S_VY, 2)}<i>t</i> − ½ × ${M.G}<i>t</i>² = 0). The range is the horizontal speed times the flight time:</p>
      <div class="eq">${tex(String.raw`R = v_x\,t = ${f(M.S_VX, 2)} \times ${f(M.S_T, 2)} = ${f(M.S_R, 2)}\ \text{m}`)}</div>
      <p>The path is a <b>parabola</b>. A long jumper’s center of mass, a ball thrown or kicked, and a diver all follow one, as long as air resistance is small.</p>`,
    cam: { target: [ST.flight, 3.0, 0], az: -6, el: 6, dist: 58 }, lit: 'gravity', look: {}, scene: 'flight',
    fig: 'The flight of a shot',
  },
  {
    kicker: 'B.2.1 · IB SEHS', title: 'Release speed, angle and height', sub: 'what decides how far a projectile goes',
    body: `
      <p class="lede">Three things at the moment of release decide a projectile’s range: its speed, its angle and its height. Speed matters most.</p>
      <p>Changing one factor at a time from the throw on the last page (${M.SHOT.v} m/s, ${M.SHOT.deg}°, ${M.SHOT.h} m):</p>
      ${tbl(['release', 'speed (m/s)', 'angle', 'height (m)', 'range (m)'], M.CASES.map(c => [c.name, f(c.v, 1), `${c.deg}°`, f(c.h, 1), f(c.R, 2)]))}
      <ul>
        <li><b>Speed</b>: range grows roughly with the square of speed, so 1 m/s more adds ${f(M.CASES[1].R - M.CASES[0].R, 2)} m. This is why throwers train for power.</li>
        <li><b>Angle</b>: released and landing at the same height, the best angle is 45°. Released above the landing point, the best angle is <i>less</i> than 45°: for this throw it is ${f(M.S_OPT, 1)}°, giving ${f(M.S_OPT_R, 2)} m. In practice shot putters release nearer 37°, because they can push faster at a flatter angle.</li>
        <li><b>Height</b>: a higher release lengthens the flight; tall throwers gain a little.</li>
      </ul>
      <p>A long jumper takes off at about 18–22°, far below 45°: at take-off speed (here a hypothetical ${M.LONG.v} m/s) they cannot generate much vertical velocity in the brief foot contact, so they keep their horizontal speed. With a ${M.LONG.deg}° take-off and level landing, the center of mass travels ${f(M.LONG_R, 2)} m in the air; the measured jump adds the distances in front of the board and behind the landing.</p>`,
    cam: { target: [ST.release, 4.0, 0], az: -6, el: 6, dist: 58 }, lit: 'angle', look: {}, scene: 'release',
    fig: 'Range against release angle',
  },
  {
    kicker: 'B.2.1 · IB SEHS', title: 'Center of mass', sub: 'the balance point; the Fosbury flop',
    body: `
      <p class="lede">The center of mass is the point where the whole mass of a body can be treated as concentrated. Gravity acts through it, and in flight it follows a parabola whatever the limbs do.</p>
      <p>Standing upright, a person’s center of mass is roughly at the level of the hips, about 55% of their height, just in front of the sacrum. It moves whenever the body changes shape, and it can lie <i>outside</i> the body, as it does in a pike or an arch. Segment masses, as shares of body mass (approximate), are:</p>
      ${tbl(['segment', 'share of body mass'], M.SEG.map(([n, x]) => [n, `${Math.round(100 * x)}%`]))}
      <p><b>The Fosbury flop.</b> A high jumper crosses the bar head first, back to the bar, then arches. Head, arms and legs hang below the bar on both sides, so the center of mass can pass <i>under</i> the bar while every part of the body goes over it. In the figure, modeling the arched body as an arc, the center of mass is ${f(M.COM_BELOW * 100)} cm below a ${M.FLOP.bar} m bar at the crossing. The jumper clears a bar higher than their center of mass ever reaches.</p>
      <p><b>Stability.</b> A body is more stable when its center of mass is low and over a wide base of support: a wrestler crouches and widens the stance; a sprinter in the set position puts the center of mass far forward, close to the edge of the base, so as to fall forward into the run.</p>`,
    cam: { target: [ST.com - 2, 3.4, 0], az: -14, el: 10, dist: 44 }, lit: 'center', look: {}, scene: 'com',
    fig: 'The center of mass under the bar',
  },
  {
    kicker: 'B.2.1 · IB SEHS HL', title: 'Collisions and the coefficient of restitution', sub: 'how bouncy a ball is, and why it matters',
    body: `
      <p class="lede">When a ball hits the ground, a racket or a bat, some of its kinetic energy is lost as heat, sound and deformation. The coefficient of restitution, <i>e</i>, measures how much bounce is left.</p>
      <div class="eq">${tex(String.raw`e = \frac{\text{relative speed of separation}}{\text{relative speed of approach}} \qquad \text{dropped on a fixed surface: } e = \sqrt{\frac{h_{\text{bounce}}}{h_{\text{drop}}}}`)}</div>
      <p><i>e</i> runs from 0 (perfectly inelastic: the bodies stick together, as in a tackle) to 1 (perfectly elastic: no energy lost). The tennis rules test balls by dropping them ${M.ITF.drop} cm onto concrete; they must rebound between ${M.ITF.lo} and ${M.ITF.hi} cm, that is <i>e</i> between ${f(M.E_LO, 2)} and ${f(M.E_HI, 2)}. The figure’s ball rebounds ${M.BALL.bounce} cm:</p>
      <div class="eq">${tex(String.raw`e = \sqrt{\frac{${M.BALL.bounce}}{${M.BALL.drop}}} = ${f(M.E_BALL, 2)} \qquad v_{\text{in}} = ${f(M.V_IN, 2)}\ \text{m/s} \rightarrow v_{\text{out}} = ${f(M.V_OUT, 2)}\ \text{m/s}`)}</div>
      <p>Each bounce reaches <i>e</i>² = ${f(M.E_BALL ** 2, 2)} of the height before: ${M.BALL.drop}, then ${[1, 2, 3].map(n => f(M.heightN(n))).join(', ')} cm.</p>
      <p><i>e</i> depends on both surfaces, the speed of impact and temperature. A squash ball is warmed before play because a cold one hardly bounces; clay courts give a slower, higher bounce than grass; and a racket’s strings, a bat’s "sweet spot" and a golf ball’s core are all designed around how much energy they return.</p>`,
    cam: { target: [ST.bounce - 0.5, 2.6, 0], az: -6, el: 6, dist: 58 }, lit: 'tennis', look: {}, scene: 'bounce',
    fig: 'A tennis ball’s bounces',
  },
  {
    kicker: 'B.2.1 · IB SEHS HL', title: 'Friction', sub: 'static and kinetic; grip and slide',
    body: `
      <p class="lede">Friction is the force between two surfaces that opposes their sliding over each other. An athlete needs it to push off, and sometimes wants as little as possible.</p>
      <p>Static friction matches whatever force tries to slide the surfaces, up to a limit; once they slide, kinetic friction is roughly constant and a little smaller:</p>
      <div class="eq">${tex(String.raw`F_{\text{static}} \le \mu_s R \qquad F_{\text{kinetic}} = \mu_k R`)}</div>
      <p>where <i>R</i> is the normal reaction and μ the coefficient of friction for the two surfaces. In the figure an athlete pushes a ${M.SLED.m} kg training sled (hypothetical coefficients μ<sub>s</sub> = ${M.SLED.us}, μ<sub>k</sub> = ${M.SLED.uk}). <i>R</i> = ${M.SLED.m} × ${M.G} = ${f(M.SLED_R)} N, so:</p>
      <ul>
        <li>The sled does not move until the push reaches μ<sub>s</sub><i>R</i> = ${f(M.F_SMAX)} N: static friction rises with the push.</li>
        <li>Once it slides, friction drops to μ<sub>k</sub><i>R</i> = ${f(M.F_K)} N. To keep it moving at constant speed she needs only that much push (the first law: no net force, no acceleration).</li>
      </ul>
      <p>Friction depends on the surfaces and how hard they are pressed together, not on the contact area. Sport shapes it both ways: spikes, studs, chalk and rubber soles raise μ for grip (a ${SHOE_LABEL} on a dry court with μ<sub>s</sub> = ${M.SHOE.us} can push sideways with up to ${f(M.SHOE_F)} N before slipping), while skis are waxed, curling ice is swept and bobsleigh runners are polished to lower it.</p>`,
    cam: { target: [ST.friction, 3.6, 0], az: -6, el: 8, dist: 56 }, lit: 'fric', look: {}, scene: 'friction',
    fig: 'Friction on a sled',
  },
  {
    kicker: 'B.2.1 · IB SEHS HL', title: 'Work, energy and power', sub: 'where the energy of a jump comes from',
    body: `
      <p class="lede">Work is done when a force moves something along its direction; power is how fast the work is done. Explosive sport is about power.</p>
      <div class="eq">${tex(String.raw`W = Fd \qquad E_k = \tfrac12 mv^2 \qquad E_p = mgh \qquad P = \frac{W}{t} = Fv`)}</div>
      <p>Take the squat jump from the third-law page: ${M.JUMP.m} kg, ${M.JUMP.F} N of ground reaction force for ${M.JUMP.push} s. The hips rise ${f(M.J_D, 3)} m during the push, so:</p>
      <div class="eq">${tex(String.raw`W = ${M.JUMP.F} \times ${f(M.J_D, 3)} = ${f(M.W_PUSH)}\ \text{J} = \underbrace{${f(M.KE_TO)}\ \text{J}}_{E_k\ \text{at take-off}} + \underbrace{${f(M.PE_PUSH)}\ \text{J}}_{E_p\ \text{gained in the push}}`)}</div>
      <p>In the air the kinetic energy turns into potential energy, raising her another ${f(M.J_H, 2)} m. The average power of the push is ${f(M.W_PUSH)} J / ${M.JUMP.push} s = ${f(M.P_AVG)} W, and at take-off (<i>Fv</i>) it reaches ${f(M.P_PEAK)} W. The same work done in half the time would double the power: this is why plyometric and Olympic-lift training aim to apply force <i>quickly</i>.</p>
      <p>Energy is conserved but changes form. A pole vaulter runs in at about ${M.VAULT.v} m/s; if all that kinetic energy became height, it would lift the center of mass ${f(M.VAULT_H, 1)} m (v²/2g). Add the take-off height of the center of mass and the push off the top of the pole, and this is why vaulters clear about 6 m.</p>`,
    cam: { target: [ST.work, 3.6, 0], az: -6, el: 8, dist: 46 }, lit: 'workdone', look: {}, scene: 'work',
    fig: 'Energy in a jump',
  },
  {
    kicker: 'B.2.2 · IB SEHS', title: 'Fluid mechanics: drag', sub: 'air and water resist motion, more and more with speed',
    body: `
      <p class="lede">Air and water are fluids, and anything moving through them is resisted. That resistance, drag, is the main force a cyclist, swimmer or skier works against at speed.</p>
      <p>Drag acts opposite to the motion. It comes in three forms:</p>
      <ul>
        <li><b>Surface (skin) drag</b>: fluid rubbing along the surface; reduced by smooth suits, shaved skin, swim caps.</li>
        <li><b>Form (pressure) drag</b>: a low-pressure wake behind the body; reduced by a <b>streamlined</b> shape and a small frontal area.</li>
        <li><b>Wave drag</b>: in swimming, the energy spent making waves at the surface; reduced by swimming deeper after a start or turn.</li>
      </ul>
      <div class="eq">${tex(String.raw`F_D = \tfrac12 \rho v^2 C_D A`)}</div>
      <p>ρ is the fluid’s density (air ${M.RHO} kg/m³; water about 800 times more), <i>v</i> the speed relative to the fluid, <i>C</i><sub>D</sub> the drag coefficient (shape) and <i>A</i> the frontal area. Drag grows with the <b>square</b> of speed. For a hypothetical cyclist at ${M.V_RIDE} m/s:</p>
      ${tbl(['position', 'C<sub>D</sub>A (m²)', 'drag (N)', 'power against drag (W)'], [['upright', M.CDA.upright, f(M.D_UP, 1), f(M.P_UP)], ['tucked', M.CDA.tuck, f(M.D_TUCK, 1), f(M.P_TUCK)]])}
      <p>The power needed is drag × speed, so it grows with the <b>cube</b> of speed. Tucking saves ${f(M.P_UP - M.P_TUCK)} W here, which is why riders crouch, wear skinsuits and ride in a group: <b>drafting</b> in another rider’s wake cuts drag sharply.</p>`,
    cam: { target: [ST.drag + 0.5, 3.0, 0], az: -6, el: 8, dist: 66 }, lit: 'dragf', look: {}, scene: 'drag',
    fig: 'Drag on a cyclist',
  },
  {
    kicker: 'B.2.2 · IB SEHS HL', title: 'Buoyancy, lift and the Magnus effect', sub: 'floating, flying and bending the ball',
    body: `
      <p class="lede">A fluid can also push sideways and upward on a body. That is how swimmers float, discuses glide and spinning balls swerve.</p>
      <p><b>Buoyancy.</b> A body in a fluid is pushed up with a force equal to the weight of fluid it displaces (Archimedes’ principle). Lungs full of air make a swimmer float higher. The buoyant force acts through the <b>center of buoyancy</b> (in the chest), the weight through the center of mass (near the hips), so the legs tend to sink and the body rotates: one reason for a strong kick.</p>
      <p><b>Lift</b> acts at right angles to the flow. A discus or javelin held at an <b>angle of attack</b> deflects air downward and is pushed up (third law), lengthening its flight; ski jumpers spread into a V for the same reason. Lift follows the same form as drag, ½ρ<i>v</i>²<i>C</i><sub>L</sub><i>A</i>.</p>
      <p><b>The Magnus effect.</b> A spinning ball drags the air round with it, so the flow leaving the ball is deflected to one side and the ball is pushed to the other (third law). The ball is pushed toward the side where its surface moves the same way as the air streaming past it. Topspin dips a tennis ball; backspin makes a golf ball climb; sidespin bends a free kick.</p>
      <p>In the figure (seen from above, hypothetical numbers) a ${M.KICK.m} kg ball is struck at ${M.KICK.v} m/s with sidespin. Taking <i>C</i><sub>L</sub> = ${M.KICK.cl}:</p>
      <div class="eq">${tex(String.raw`F = \tfrac12 \rho C_L A v^2 = \tfrac12 \times ${M.RHO} \times ${M.KICK.cl} \times ${f(M.K_A, 4)} \times ${M.KICK.v}^2 = ${f(M.K_F, 2)}\ \text{N} \qquad a = \frac{F}{m} = ${f(M.K_ACC, 1)}\ \text{m/s}^2`)}</div>
      <p>Over the ${f(M.K_T, 1)} s the ball takes to travel ${M.KICK.dist} m, that bends it ½<i>at</i>² = ${f(M.K_BEND, 1)} m: struck wide of the wall, it curls back onto target, where without spin it would miss.</p>`,
    cam: { target: [ST.magnus - 0.5, 4.4, 0], az: -4, el: 8, dist: 56 }, lit: 'magnusf', look: {}, scene: 'magnus',
    fig: 'The Magnus effect on a free kick',
  },
  {
    kicker: 'B.2.3 · IB SEHS', title: 'Movement analysis', sub: 'phases, video analysis and force plates',
    body: `
      <p class="lede">Biomechanists break a skill into phases, measure each one, and compare the athlete with a model of good technique. Two tools do most of the measuring: video and force plates.</p>
      <p><b>Phases.</b> Most skills split into <b>preparation</b> (backswing, run-up, the dip before a jump), <b>execution</b> (the action itself) and <b>recovery</b> (follow-through, landing). Analyzing them separately shows where force is produced and where it is lost.</p>
      <p><b>Video analysis</b> films the movement, often with markers on the joints, and measures angles, displacements and velocities frame by frame. Frame rate limits it: at ${M.FPS[0]} frames per second a sprinter at ${M.SPRINT.vmax} m/s moves ${f(100 * M.FRAME_MOVE[0])} cm between frames; at ${M.FPS[1]} frames per second, ${f(100 * M.FRAME_MOVE[1], 1)} cm. One camera gives two-dimensional data, in one plane; several give three.</p>
      <p><b>Force plates</b> measure the ground reaction force many times a second. The figure is a countermovement jump by a hypothetical ${M.CMJ.m} kg athlete, force in body weights:</p>
      ${tbl(['phase', 'from (s)', 'to (s)'], M.PHASES.map(p => [p.name, f(p.from, 2), f(p.to, 2)]))}
      <p>Below the body-weight line she accelerates down; above it, up. Adding up (F − W) × Δt from the start gives the net impulse, and dividing by mass gives the take-off velocity: ${f(M.CMJ_V, 2)} m/s, so the jump height is ${f(M.CMJ_V, 2)}² / (2 × ${M.G}) = ${f(100 * M.CMJ_H)} cm and the flight lasts ${f(M.CMJ_FT, 2)} s. The peak force was ${f(M.PEAK_BW, 1)} times body weight.</p>
      <p>Coaches use the same data to spot asymmetry between legs, track fatigue and judge readiness to return from injury.</p>`,
    cam: { target: [ST.analysis + 1.5, 2.8, 0], az: -6, el: 8, dist: 60 }, lit: 'trace', look: {}, scene: 'analysis',
    fig: 'A force plate trace',
  },
];

const jf = s => [['phase', jump(s).name], ['force', `${f(jump(s).F)} N`]];
export const PLATES = {
  legs: { text: 'Each leg of the run is a vector: a size and a direction. Added head to tail they give the displacement.', facts: () => M.LEGS.map(([x, y], i) => [`leg ${i + 1}`, `${Math.abs(x || y)} m ${x > 0 ? 'east' : x < 0 ? 'west' : 'north'}`]) },
  distance: { text: 'Distance: the length of the path, a scalar.', facts: () => [['whole run', `${M.DIST} m`], ['average speed', `${f(M.SPEED_AVG, 1)} m/s`]] },
  displacement: { text: 'Displacement: start to finish in a straight line, a vector.', facts: () => [['whole run', `${M.DISP} m north`], ['average velocity', `${f(M.VEL_AVG, 1)} m/s north`]] },
  runner: { text: 'The winger, seen from above (hypothetical).', facts: () => [['time', `${M.RUN_S} s`]] },
  lane: { text: 'The 100 m lane, marked every 10 m; split times appear as each mark is passed.', facts: () => [['first 10 m', `${f(M.SPLITS[0].split, 2)} s`], ['last 10 m', `${f(M.SPLITS[9].split, 2)} s`]] },
  sprinter: { text: 'A hypothetical elite sprinter: v = vmax(1 − e^(−t/τ)).', facts: s => [['time', `${f(Math.min(sprintT(s), M.T100), 2)} s`], ['position', `${f(Math.min(M.xAt(sprintT(s)), 100), 1)} m`]] },
  velocity: { text: 'Velocity against time: the gradient is the acceleration, the area the distance run.', facts: s => [['velocity', `${f(M.vAt(sprintT(s)), 2)} m/s`], ['acceleration', `${f(M.aAt(sprintT(s)), 2)} m/s²`]] },
  ground: { text: 'The track pushes up (normal reaction) and forward (friction on the spikes).', facts: () => [['normal reaction', `${f(M.W_SPRINT)} N`]] },
  athlete: { text: `The sprinter, ${M.SPRINT.m} kg.`, facts: () => [['weight', `${f(M.W_SPRINT)} N`], ['inertia', 'set by her mass']] },
  netforce: { text: 'The unbalanced forward force. F = ma: it shrinks as she nears top speed.', facts: () => [['at the start', `${f(M.F_START)} N`], [`after ${M.T_1S} s`, `${f(M.F_1S)} N`], [`after ${M.T_4S} s`, `${f(M.F_4S)} N`]] },
  weightreaction: { text: 'Weight and the normal reaction: balanced, so no vertical acceleration.', facts: () => [['each', `${f(M.W_SPRINT)} N`]] },
  vel: { text: 'Her velocity, growing while a net force acts.', facts: () => [['top speed', `${M.SPRINT.vmax} m/s`]] },
  floor: { text: 'The ground: it pushes back on the athlete exactly as hard as she pushes on it.', facts: jf },
  jumper: { text: `A ${M.JUMP.m} kg athlete doing a squat jump (hypothetical numbers).`, facts: () => [['weight', `${f(M.J_W)} N`], ['jump height', `${f(M.J_H, 2)} m`]] },
  grf: { text: 'Ground reaction force: the ground on the athlete. Above body weight, she accelerates upward.', facts: s => [['now', `${f(jump(s).F)} N`], ['net', `${f(jump(s).F - (jump(s).F > 0 ? M.J_W : 0))} N`]] },
  onground: { text: 'The athlete’s push on the ground: equal and opposite to the ground reaction force, acting on the ground.', facts: s => [['now', `${f(jump(s).F)} N, down`]] },
  jweight: { text: 'Weight: the Earth’s pull on the athlete, constant.', facts: () => [['weight', `${f(M.J_W)} N`]] },
  stiff: { text: 'A stiff landing stops the body in a short time, so the force is large.', facts: () => [['time', `${M.DROP.stiff} s`], ['average extra force', `${f(M.F_STIFF)} N`], ['impulse', `${f(M.L_P)} N s`]] },
  soft: { text: 'A soft landing bends the joints, spreading the same impulse over longer.', facts: () => [['time', `${M.DROP.soft} s`], ['average extra force', `${f(M.F_SOFT)} N`], ['impulse', `${f(M.L_P)} N s`]] },
  thrower: { text: 'The thrower: all the shot’s flight is set at release.', facts: () => [['speed', `${M.SHOT.v} m/s`], ['angle', `${M.SHOT.deg}°`], ['height', `${M.SHOT.h} m`]] },
  path: { text: 'The flight path, a parabola. Dots at equal times are equally spaced across.', facts: () => [['range', `${f(M.S_R, 2)} m`], ['flight time', `${f(M.S_T, 2)} s`], ['peak', `${f(M.S_TOP, 2)} m`]] },
  shot: { text: `The ${M.SHOT.m} kg shot.`, facts: s => { const p = M.shotAt(shotT(s)); return [['time', `${f(shotT(s), 2)} s`], ['position', `${f(p.x, 1)} m across, ${f(Math.max(p.y, 0), 1)} m up`]]; } },
  svel: { text: 'Velocity and its horizontal and vertical parts.', facts: s => { const p = M.shotAt(shotT(s)); return [['horizontal', `${f(p.vx, 2)} m/s (constant)`], ['vertical', `${f(p.vy, 2)} m/s`]]; } },
  gravity: { text: 'Weight, the only force in flight: it changes the vertical velocity by 9.81 m/s every second.', facts: () => [['weight', `${f(M.SHOT.m * M.G, 1)} N`], ['acceleration', `${M.G} m/s² down`]] },
  ghosts: { text: 'The same throw released at 30° and at 45°.', facts: () => [['30°', `${f(M.rangeOf(M.SHOT.v, 30, M.SHOT.h), 2)} m`], ['45°', `${f(M.rangeOf(M.SHOT.v, 45, M.SHOT.h), 2)} m`]] },
  optimum: { text: 'Released above the ground, the best angle is below 45°.', facts: () => [['optimum', `${f(M.S_OPT, 1)}°`], ['range', `${f(M.S_OPT_R, 2)} m`]] },
  angle: { text: 'The release angle sweeping; speed and height held.', facts: s => { const d = M.sweepDeg(M.U(s, 'release')); return [['angle', `${f(d)}°`], ['range', `${f(M.rangeOf(M.SHOT.v, d, M.SHOT.h), 2)} m`]]; } },
  bar: { text: 'The bar, seen end-on.', facts: () => [['height', `${M.FLOP.bar} m`]] },
  arch: { text: 'The arched body: head and legs hang below the bar on either side.', facts: () => [['modeled as', 'an arc']] },
  center: { text: 'The center of mass: it follows a parabola in flight, and here passes below the bar.', facts: () => [['at the crossing', `${f(M.COM_Y, 2)} m up`], ['below the bar by', `${f(M.COM_BELOW * 100)} cm`]] },
  stander: { text: 'Standing upright, the center of mass is near the hips.', facts: () => [['about', '55% of height']] },
  ruler: { text: 'The rebound test for tennis balls: dropped onto concrete, measured to the bottom of the ball.', facts: () => [['drop', `${M.ITF.drop} cm`], ['allowed rebound', `${M.ITF.lo}–${M.ITF.hi} cm`]] },
  tennis: { text: 'The ball: each bounce returns only part of its speed.', facts: () => [['e', f(M.E_BALL, 2)], ['speed in, out', `${f(M.V_IN, 2)}, ${f(M.V_OUT, 2)} m/s`]] },
  heights: { text: 'Height against time: each bounce reaches e² of the one before.', facts: () => [1, 2, 3].map(n => [`bounce ${n}`, `${f(M.heightN(n))} cm`]) },
  turf: { text: 'The surface; with the sled’s base it sets μ.', facts: () => [['μs', `${M.SLED.us}`], ['μk', `${M.SLED.uk}`]] },
  sled: { text: `A ${M.SLED.m} kg sled.`, facts: () => [['normal reaction', `${f(M.SLED_R)} N`]] },
  push: { text: 'The athlete’s push.', facts: s => [['now', `${f(M.pushAt(M.U(s, 'friction')))} N`]] },
  fric: { text: 'Friction: equal to the push while static, then the kinetic value while sliding.', facts: s => [['now', `${f(M.frictionAt(M.U(s, 'friction')))} N`], ['state', M.slipAt(M.U(s, 'friction')) ? 'kinetic' : 'static']] },
  limits: { text: 'The static limit and the kinetic friction.', facts: () => [['μs R', `${f(M.F_SMAX)} N`], ['μk R', `${f(M.F_K)} N`]] },
  wjumper: { text: 'The squat jump from the third-law page.', facts: () => [['take-off speed', `${f(M.J_V, 2)} m/s`], ['push distance', `${f(M.J_D, 3)} m`]] },
  workdone: { text: 'Work done by the ground reaction force: force × distance.', facts: () => [['work', `${f(M.W_PUSH)} J`], ['average power', `${f(M.P_AVG)} W`]] },
  ke: { text: 'Kinetic energy: ½mv².', facts: () => [['at take-off', `${f(M.KE_TO)} J`]] },
  pe: { text: 'Potential energy gained since the bottom of the squat: mgh.', facts: () => [['at take-off', `${f(M.PE_PUSH)} J`], ['at the top', `${f(M.PE_PUSH + M.PE_TOP)} J`]] },
  cyclist: { text: 'The rider tucked low: smaller frontal area, lower C<sub>D</sub>A.', facts: () => [['C<sub>D</sub>A', `${M.CDA.tuck} m²`]] },
  bike: { text: 'The bike; its wheels and cranks turn with the speed.', facts: s => [['speed', `${f(M.rideV(M.U(s, 'drag')), 1)} m/s`]] },
  dragf: { text: 'Drag, tucked: ½ρv²C<sub>D</sub>A. Doubling speed quadruples it.', facts: s => { const v = M.rideV(M.U(s, 'drag')); return [['speed', `${f(v, 1)} m/s`], ['drag', `${f(M.dragOf(M.CDA.tuck, v), 1)} N`], ['power', `${f(M.dragOf(M.CDA.tuck, v) * v)} W`]]; } },
  upright: { text: 'The same rider sitting up.', facts: s => { const v = M.rideV(M.U(s, 'drag')); return [['drag', `${f(M.dragOf(M.CDA.upright, v), 1)} N`]]; } },
  speed: { text: 'Velocity: the speed through still air.', facts: s => [['speed', `${f(M.rideV(M.U(s, 'drag')), 1)} m/s`]] },
  wall: { text: 'The defensive wall.', facts: () => [['distance', `${M.WALL} m`], ['ball passes it', `${f(-M.K_WALL_Y, 1)} m to the side`]] },
  goal: { text: 'The goal mouth.', facts: () => [['width', `${2 * M.GOAL_HALF} m`]] },
  straight: { text: 'Without spin the ball would fly straight along its launch direction.', facts: () => [['off target by', `${f(M.K_BEND, 1)} m from the center`]] },
  kick: { text: 'The spinning ball and its bent path.', facts: () => [['speed', `${M.KICK.v} m/s`], ['bend', `${f(M.K_BEND, 1)} m`]] },
  magnusf: { text: 'The Magnus force, at right angles to the path, toward the side whose surface moves with the passing air.', facts: () => [['force', `${f(M.K_F, 2)} N`], ['sideways acceleration', `${f(M.K_ACC, 1)} m/s²`]] },
  kvel: { text: 'The ball’s velocity.', facts: () => [['speed', `${M.KICK.v} m/s`]] },
  plate: { text: 'A force plate: strain gauges or piezoelectric sensors under a stiff plate.', facts: () => [['measures', 'ground reaction force']] },
  cmjumper: { text: `A ${M.CMJ.m} kg athlete, countermovement jump (hypothetical trace).`, facts: () => [['jump height', `${f(100 * M.CMJ_H)} cm`]] },
  trace: { text: 'Force against time. The area above body weight, minus the area below, is the net impulse.', facts: () => [['take-off velocity', `${f(M.CMJ_V, 2)} m/s`], ['flight time', `${f(M.CMJ_FT, 2)} s`], ['peak', `${f(M.PEAK_BW, 1)} × body weight`]] },
  bodyweight: { text: 'The body-weight line.', facts: () => [['body weight', `${f(M.CMJ_W)} N`]] },
};
