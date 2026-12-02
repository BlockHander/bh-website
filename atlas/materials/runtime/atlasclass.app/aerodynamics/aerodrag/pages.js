// Chapter 3, page by page: drag. Pressure drag and skin friction; the boundary layer; laminar and turbulent friction;
// separation; streamlining; the drag crisis. Every number from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { ST } from './world.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const e = (x, n = 2) => { const p = Math.floor(Math.log10(x)); return `${(x / 10 ** p).toFixed(n)} × 10<sup>${p}</sup>`; };
const at = (k, dx = 0, dy = 0, dz = 0) => [ST[k] + dx, dy, dz];
const P = M.PLATE;

export const PAGES = [
  {
    kicker: 'Chapter 3', title: 'Drag', sub: 'pressure drag and skin friction',
    body: `
      <p class="lede">Ideal flow, with no viscosity, gives a body no drag at all. Real air is slightly sticky, and that stickiness makes drag two ways.</p>
      <p><b>Skin friction</b>: the air rubs along the surface. <b>Pressure drag</b> (or form drag): the flow breaks away behind the body, leaving a wake where the pressure stays low, so the push on the front is not balanced by the push on the back.</p>
      <p>The same 1 m square plate in a ${P.V} m/s wind at sea level (<i>q</i> = ${f(P.q, 1)} Pa):</p>
      <table class="data">
        <tr><th></th><th>mostly</th><th>drag</th></tr>
        <tr><td>face-on</td><td>pressure, <i>C<sub>D</sub></i> ≈ ${P.CD_NORMAL}</td><td>${f(P.Dn, 1)} N</td></tr>
        <tr><td>edge-on</td><td>friction, both faces</td><td>${f(P.Df, 3)} N</td></tr>
      </table>
      <p>About ${Math.round(P.ratio / 10) * 10} times less edge-on. Drag is written like lift, a coefficient times the dynamic pressure and an area:</p>
      <div class="eq">${tex(String.raw`D = q_\infty S\, C_D`)}</div>
      <p class="hintline">Drag arrows: face-on 8 cm per newton; edge-on, ten times longer than that to be seen at all.</p>`,
    cam: { target: at('kinds', 0.4, 1.5), az: -18, el: 12, dist: 16 }, lit: 'kinds', scene: 'kinds', look: {},
    fig: 'The same plate, face-on and edge-on',
  },
  {
    kicker: '3.1', title: 'The boundary layer', sub: 'where viscosity lives',
    body: `
      <p class="lede">Air touching a surface sticks to it: its speed there is zero (the <b>no-slip condition</b>). A little way out it moves at the full stream speed. The thin layer between, where the speed climbs from zero, is the <b>boundary layer</b>, and nearly all the friction happens in it.</p>
      <p>On a flat plate it starts at nothing at the leading edge and thickens downstream. Laminar, its thickness (to 99% of the stream speed) is, after Blasius,</p>
      <div class="eq">${tex(String.raw`\delta \approx \frac{5.0\,x}{\sqrt{Re_x}}, \qquad Re_x = \frac{\rho V x}{\mu}`)}</div>
      <p>so it grows as √<i>x</i>. Along the 1 m plate at ${P.V} m/s it reaches only ${f(M.deltaLam(1) * 1000, 1)} mm at the trailing edge (<i>Re</i> = ${e(P.Re)}). The figure draws it 40 times thicker.</p>
      <p>Outside the layer the flow is nearly ideal, which is why the last chapter’s inviscid theory got lift right. Inside it, the wall shear stress τ<sub><i>w</i></sub> = μ(∂<i>u</i>/∂<i>y</i>) at the wall is the skin friction.</p>
      <p class="hintline">Blue arrows: the speed at each height. The red probe slides along, measuring δ.</p>`,
    cam: { target: at('layer', 0, 1.0), az: -10, el: 8, dist: 13.5 }, lit: 'layer', scene: 'layer', look: {},
    fig: 'The boundary layer along a plate',
  },
  {
    kicker: '3.2', title: 'Laminar and turbulent', sub: 'smooth layers, then eddies',
    body: `
      <p class="lede">Near the leading edge the boundary layer is <b>laminar</b>: smooth sheets of air sliding over one another. Farther along, small disturbances grow and it becomes <b>turbulent</b>, full of eddies. On a smooth plate the change, <b>transition</b>, comes at about <i>Re<sub>x</sub></i> = ${e(M.RE_CRIT, 0)}; roughness or a disturbed stream brings it sooner.</p>
      <p>A turbulent layer is thicker, and its eddies carry fast air down toward the wall, so its profile is fuller there and it rubs harder. The friction coefficient over a whole plate of length <i>L</i>:</p>
      <div class="eq">${tex(String.raw`C_f = \frac{1.328}{\sqrt{Re_L}}\ \ \text{laminar}, \qquad C_f \approx \frac{0.074}{Re_L^{1/5}}\ \ \text{turbulent}`)}</div>
      <p>At <i>Re<sub>L</sub></i> = 10⁶: ${f(M.cfLam(1e6) * 1000, 2)} × 10⁻³ laminar against ${f(M.cfTurb(1e6) * 1000, 2)} × 10⁻³ turbulent, ${f(M.cfTurb(1e6) / M.cfLam(1e6), 1)} times as much. A real smooth plate is laminar to the transition point and turbulent after it (the red dot).</p>`,
    cam: { target: at('cf', 0.8, 2.0), az: -6, el: 5, dist: 21 }, lit: 'cf', scene: 'cf', look: {},
    fig: 'Friction against Reynolds number',
  },
  {
    kicker: '3.3', title: 'Separation', sub: 'when the flow breaks away',
    body: `
      <p class="lede">Round the back of a body the pressure rises again: an <b>adverse pressure gradient</b>. The free stream has the momentum to climb it; the slow air deep in the boundary layer doesn’t. It stalls, reverses, and the flow <b>separates</b> from the surface, leaving a wide, churning wake.</p>
      <p>In ideal flow (left) the pressure round a cylinder is <i>C<sub>p</sub></i> = 1 − 4 sin²θ, the same front and back, so the pushes cancel: <i>c<sub>d</sub></i> = 0.</p>
      <p>In real flow at ordinary Reynolds numbers (right) the layer separates near θ = ${f(M.CYL.sep / Math.PI * 180, 0)}° and the whole back sits in the wake at <i>C<sub>p</sub></i> ≈ ${f(M.CYL.cpBase, 1)}. The front still pushes and the back now pulls. Integrating this simplified pressure gives <i>c<sub>d</sub></i> = ${f(M.CD_REAL, 2)}, close to the ≈ ${M.CD_CYL_MEASURED} measured for long cylinders:</p>
      <div class="eq">${tex(String.raw`c_d = \tfrac12 \oint C_p \cos\theta\, d\theta`)}</div>
      <p>Separation is also what stalls a wing: past the stall angle the layer leaves the upper surface.</p>`,
    cam: { target: at('separation', 0.6, 1.8), az: -4, el: 8, dist: 21 }, lit: 'separation', scene: 'separation', look: {},
    fig: 'Ideal and separated flow round a cylinder',
  },
  {
    kicker: '3.4', title: 'Streamlining', sub: 'let the pressure recover',
    body: `
      <p class="lede">The cure for pressure drag is a long, gently tapering tail. The pressure can then rise slowly enough that the boundary layer stays attached nearly to the end, and the back is pushed forward almost as hard as the front is pushed back.</p>
      <p>The trade is more surface, so more friction; but friction is far smaller. A well-streamlined strut ends up with about the drag of a round wire roughly a tenth of its thickness, which is why struts and wires on early airplanes were faired, and why airfoils look the way they do.</p>
      <p>For a wing section, both kinds are lumped together as <b>profile drag</b>, <i>c<sub>d</sub></i>: friction plus the pressure drag from separation. Lift brings one more kind on a real, finite wing (Chapter 4).</p>`,
    cam: { target: at('streamline', 0.4, 1.6), az: -6, el: 8, dist: 16 }, lit: 'streamline', scene: 'streamline', look: {},
    fig: 'A strut and a wire, about the same drag',
  },
  {
    kicker: '3.5', title: 'The drag crisis', sub: 'why golf balls have dimples',
    body: `
      <p class="lede">A smooth sphere’s drag coefficient sits near ${f(M.cdSmooth(1e5), 2)} over a wide range of Reynolds numbers, then, at about <i>Re</i> = 3 × 10⁵, drops to roughly a quarter. This is the <b>drag crisis</b>.</p>
      <p>Below it, the laminar boundary layer separates early, ahead of the sphere’s widest point, leaving a wide wake. Above it, the layer turns turbulent first. A turbulent layer’s eddies keep feeding momentum to the wall, so it clings to the surface well past the widest point; the wake narrows and the pressure drag falls, even though the friction rises.</p>
      <p>Dimples trip the layer into turbulence early. A golf ball (${f(M.GOLF.d * 1000, 1)} mm) driven at ${M.GOLF.V} m/s has <i>Re</i> = ${e(M.GOLF.Re)}, below a smooth sphere’s crisis but above a dimpled ball’s, so its dimples roughly halve its drag and it flies much farther.</p>
      <p class="hintline">The curves are sketches of the measured trends, not data. The gray wake narrows past the crisis.</p>`,
    cam: { target: at('crisis', -0.4, 2.0), az: -6, el: 5, dist: 20 }, lit: 'crisis', scene: 'crisis', look: {},
    fig: 'A sphere’s drag against Reynolds number',
  },
];

export const PLATES = {
  kinds: { text: `Face-on, the air piles up in front (high pressure) and tumbles in a wake behind (low pressure). Edge-on, it only rubs along the two faces. Same plate, same wind, drags hundreds of times apart.`,
    facts: () => [['q at 5 m/s', `${f(P.q, 2)} Pa`], ['face-on: C_D q S', `${P.CD_NORMAL} × ${f(P.q, 2)} × 1 = ${f(P.Dn, 1)} N`], ['edge-on: 2 C_f q S', `2 × ${f(M.cfLam(P.Re), 5)} × ${f(P.q, 2)} = ${f(P.Df, 3)} N`], ['Re_L', e(P.Re)]] },
  layer: { text: `Each set of arrows is the velocity profile at one place: zero at the wall, the full 5 m/s at the red edge. The layer thickens as it goes because the wall’s drag spreads outward through ever more air.`,
    facts: s => { const x = M.probeX(s.c); return [['probe at x', `${f(x, 2)} m`], ['Re_x', e(M.reOf(M.PLATE.V, x))], ['δ = 5.0x/√Re_x', `${f(M.deltaLam(x) * 1000, 2)} mm`], ['wall shear τ_w', `${f(M.tauW(x), 4)} Pa`]]; } },
  cf: { text: `The blue curve is a laminar plate, the ink one a plate turbulent from its leading edge. A real smooth plate starts laminar; past transition it runs just under the turbulent curve, by 1700/Re.`,
    facts: s => { const Re = M.cfRe(s.c); return [['Re_L', e(Re)], ['laminar C_f', `${f(M.cfLam(Re) * 1000, 3)} × 10⁻³`], ['turbulent C_f', `${f(M.cfTurb(Re) * 1000, 3)} × 10⁻³`], ['a smooth plate', `${f(M.cfPlate(Re) * 1000, 3)} × 10⁻³`]]; } },
  separation: { text: `Arrows show C_p round each cylinder, red where it is suction. On the left the pattern is mirror-symmetric front to back: no drag. On the right the back half sits in the wake at nearly uniform suction, and the cylinder is pulled downstream.`,
    facts: () => [['ideal c_d', f(Math.abs(M.CD_IDEAL), 3)], ['separation angle', `${f(M.CYL.sep / Math.PI * 180, 0)}°`], ['base pressure C_p', f(M.CYL.cpBase, 1)], ['simplified c_d', f(M.CD_REAL, 2)], ['measured, long cylinder', `≈ ${M.CD_CYL_MEASURED}`]] },
  streamline: { text: `The strut’s air leaves its tail smoothly and almost undisturbed; the wire, though small, leaves a wake as wide as itself. Equal red arrows: about the same drag.`,
    facts: () => [['strut', 'attached nearly to the tail; mostly friction'], ['wire', 'separated; mostly pressure drag'], ['thickness ratio for equal drag', `about ${M.STRUT.ratio} : 1`]] },
  crisis: { text: `The drag arrow and the wake follow the smooth sphere’s curve. Past the crisis the turbulent layer holds on round the back, the wake shrinks, and the drag falls by about three quarters.`,
    facts: s => { const Re = M.crisisRe(s.c); return [['Re', e(Re)], ['smooth C_D (sketch)', f(M.cdSmooth(Re), 2)], ['dimpled C_D (sketch)', f(M.cdDimpled(Re), 2)], ['golf drive Re', e(M.GOLF.Re)]]; } },
};
