// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { AT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// a camera on scene k, looking at math point (x, y, z): world X = x, Y = z, Z = −y
const cam = (k, [x, y, z], az = 135, el = 24, dist = 16) => ({ target: [AT[k][0] + x, z, -y], az, el, dist });

export const PAGES = [
  {
    kicker: 'Chapter 7', title: 'Flux, Stokes and divergence', sub: 'what flows through a surface',
    body: `
      <p class="lede">Chapter 6 added up a field <i>along</i> a curve. This chapter adds it up <i>through</i> a surface: how much water crosses a net each second, how much electric field leaves a closed box. That total is the <b>flux</b>.</p>
      <p>The figure shows <b>F</b> = ⟨<i>x</i>, <i>y</i>, <i>z</i>⟩ leaving a sphere of radius 2. At each point it crosses the surface straight on.</p>
      <p>Two new derivatives of a field, <b>divergence</b> and <b>curl</b>, lead to the last two big theorems. <b>Stokes' theorem</b> links the curl through a surface to the circulation around its edge. The <b>divergence theorem</b> links the flux out of a closed surface to the divergence inside it.</p>`,
    cam: cam('flux', [0, 0, 0], 140, 22, 15), lit: 'xArrows', look: {}, scene: 'flux',
    fig: 'F = ⟨x, y, z⟩ leaving a sphere',
  },
  {
    kicker: '7.1', title: 'Curl and divergence', sub: 'how a field spins and spreads',
    body: `
      <p class="lede">For <b>F</b> = ⟨<i>P</i>, <i>Q</i>, <i>R</i>⟩, treat ∇ = ⟨∂/∂<i>x</i>, ∂/∂<i>y</i>, ∂/∂<i>z</i>⟩ as a vector. Its dot product with <b>F</b> is the <b>divergence</b>, and its cross product is the <b>curl</b>:</p>
      <div class="eq">${tex(String.raw`\operatorname{div}\mathbf F = \nabla\cdot\mathbf F = P_x + Q_y + R_z`)}</div>
      <div class="eq">${tex(String.raw`\begin{aligned}\nabla\times\mathbf F = \langle &R_y - Q_z,\\ &P_z - R_x,\ Q_x - P_y\rangle\end{aligned}`)}</div>
      <p>Divergence is a number: how fast the flow spreads out from a point. Curl is a vector: its direction is the axis a tiny paddle wheel spins about, and its length is twice the wheel's spin rate.</p>
      <p>The spiral <b>S</b> = ⟨<i>x</i> − <i>y</i>, <i>x</i> + <i>y</i>, 0⟩ has div <b>S</b> = 1 + 1 = 2 and curl <b>S</b> = ⟨0, 0, 1 − (−1)⟩ = ⟨0, 0, 2⟩. Its particles spiral outward, and the wheel turns at 1 radian per second.</p>
      ${rows(['field', 'div', 'curl'], [['⟨<i>x</i>, <i>y</i>, <i>z</i>⟩', '3', '<b>0</b>'], ['⟨−<i>y</i>, <i>x</i>, 0⟩', '0', '⟨0, 0, 2⟩'], ['⟨<i>x</i> − <i>y</i>, <i>x</i> + <i>y</i>, 0⟩', '2', '⟨0, 0, 2⟩']])}
      <p>Two identities hold for any smooth <i>f</i> and <b>F</b>: curl(∇<i>f</i>) = <b>0</b>, so gradient fields never spin, and div(curl <b>F</b>) = 0.</p>`,
    cam: cam('spiral', [0, 0, 0.3], 150, 50, 15), lit: 'dWheel', look: {}, scene: 'spiral',
    fig: 'Spreading and turning at once',
  },
  {
    kicker: '7.2', title: 'Parametric surfaces and area', sub: 'a surface from a rectangle',
    body: `
      <p class="lede">A curve needs one parameter; a surface needs two. <b>r</b>(<i>u</i>, <i>v</i>) maps a region of the <i>uv</i>-plane onto a surface in space. The paraboloid <i>z</i> = <i>x</i>² + <i>y</i>² for <i>x</i>² + <i>y</i>² ≤ 1 is</p>
      <div class="eq">${tex(String.raw`\mathbf r(u, \theta) = \langle u\cos\theta,\ u\sin\theta,\ u^2\rangle`)}</div>
      <p>with 0 ≤ <i>u</i> ≤ 1 and 0 ≤ θ ≤ 2π. A small Δ<i>u</i> by Δθ rectangle maps to a patch that is nearly a parallelogram with sides <b>r</b><sub><i>u</i></sub>Δ<i>u</i> and <b>r</b><sub>θ</sub>Δθ. Its area is |<b>r</b><sub><i>u</i></sub> × <b>r</b><sub>θ</sub>| Δ<i>u</i> Δθ, so</p>
      <div class="eq">${tex(String.raw`\text{Area} = \iint_D |\mathbf r_u \times \mathbf r_\theta|\,du\,d\theta`)}</div>
      <p>Here <b>r</b><sub><i>u</i></sub> × <b>r</b><sub>θ</sub> = ⟨−2<i>u</i>² cos θ, −2<i>u</i>² sin θ, <i>u</i>⟩, with length <i>u</i>√(1 + 4<i>u</i>²):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\int_0^{2\pi}\!\!\int_0^1 u\sqrt{1+4u^2}\,du\,d\theta\\ &\quad= \frac{\pi(5\sqrt5 - 1)}{6} \approx ${f(M.PAR_AREA, 3)}\end{aligned}`)}</div>
      <p>The vector <b>r</b><sub><i>u</i></sub> × <b>r</b><sub>θ</sub> is also <b>normal</b> to the surface, which 7.3 needs. For a graph <i>z</i> = <i>g</i>(<i>x</i>, <i>y</i>) the formula becomes ∬ √(1 + <i>g<sub>x</sub></i>² + <i>g<sub>y</sub></i>²) <i>dA</i>.</p>`,
    cam: cam('surf', [0, 0, 0.7], 150, 46, 14), lit: 'pVecs', look: {}, scene: 'surf',
    fig: 'One patch: |r_u × r_θ| Δu Δθ',
  },
  {
    kicker: '7.3', title: 'Flux through a surface', sub: 'the surface integral of F · n',
    body: `
      <p class="lede">If <b>F</b> is the velocity of a fluid, the amount crossing a small patch per second is the part of <b>F</b> along the unit normal <b>n</b>, times the patch's area. Adding these up gives the <b>flux</b>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\iint_S \mathbf F\cdot\mathbf n\,dS &= \iint_D \mathbf F(\mathbf r)\cdot(\mathbf r_u\times\mathbf r_v)\\ &\qquad du\,dv\end{aligned}`)}</div>
      <p>The second form needs no unit vectors: <b>r</b><sub><i>u</i></sub> × <b>r</b><sub><i>v</i></sub> carries both the direction and the area. A surface must be <b>oriented</b>, with a chosen side; for a closed surface it is the outside. Flipping <b>n</b> flips the sign.</p>
      <p><b>Out of a sphere.</b> On the sphere of radius 2, <b>F</b> = ⟨<i>x</i>, <i>y</i>, <i>z</i>⟩ points straight out with length 2, so <b>F</b> · <b>n</b> = 2. The flux is 2 times the area 16π:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\iint_S \mathbf F\cdot\mathbf n\,dS &= 2\cdot 16\pi = 32\pi\\ &\approx ${f(M.SPH_FLUX, 2)}\end{aligned}`)}</div>
      <p><b>Up through the paraboloid.</b> For <b>F</b> = ⟨0, 0, 1⟩, <b>F</b> · (<b>r</b><sub><i>u</i></sub> × <b>r</b><sub>θ</sub>) = <i>u</i>, and ∬ <i>u du d</i>θ = π. A steady vertical flow crosses the bowl exactly as much as it crosses the flat disk under it.</p>`,
    cam: cam('flux', [0, 0, 0], 150, 28, 14), lit: 'xPatch', look: {}, scene: 'flux',
    fig: 'Flux = 2 × 16π',
  },
  {
    kicker: '7.4', title: 'Stokes\' theorem', sub: 'the curl through a surface, from its edge',
    body: `
      <p class="lede">Let <i>S</i> be an oriented surface whose edge is the closed curve <i>C</i>, traced so that <i>S</i> is on your left when you walk along <i>C</i> with your head along <b>n</b>. Then</p>
      <div class="eq">${tex(String.raw`\oint_C \mathbf F\cdot d\mathbf r = \iint_S (\nabla\times\mathbf F)\cdot\mathbf n\,dS`)}</div>
      <p>This is Green's theorem with the flat region lifted into space. The spin of each tiny patch cancels its neighbors' along their shared edges, leaving only the outer edge.</p>
      <p>Take the whirl <b>F</b> = ⟨−<i>y</i>, <i>x</i>, 0⟩ and <i>C</i> the circle of radius 2 in the <i>xy</i>-plane, counterclockwise from above. On <i>C</i>, <b>F</b> · <b>r</b>′ = 4, so the circulation is 4 · 2π = 8π ≈ ${f(M.EDGE_WORK, 3)}.</p>
      <p>On the right, curl <b>F</b> = ⟨0, 0, 2⟩ goes through a surface that bulges from a flat disk to a full hemisphere. Each patch lets through 2 times its shadow on the floor. The shadows always add to 4π, so the flux of the curl is 8π every time.</p>
      <p>So any two surfaces with the same edge get the same flux of a curl. A curl-free field in a region with no holes has zero circulation around every loop, which is the conservative test of 6.4 again.</p>`,
    cam: cam('stokes', [0, 0, 0.8], 135, 22, 15), lit: 'kCap', look: {}, scene: 'stokes',
    fig: 'Any cap, the same 8π',
  },
  {
    kicker: '7.5', title: 'The divergence theorem', sub: 'flux out equals what is made inside',
    body: `
      <p class="lede">Let <i>E</i> be a solid whose boundary <i>S</i> is a closed surface, with <b>n</b> pointing out. Then</p>
      <div class="eq">${tex(String.raw`\iint_S \mathbf F\cdot\mathbf n\,dS = \iiint_E \operatorname{div}\mathbf F\,dV`)}</div>
      <p>Divergence is the rate fluid is made at a point. Everything made inside must leave through the surface.</p>
      <p><b>The ball.</b> For <b>F</b> = ⟨<i>x</i>, <i>y</i>, <i>z</i>⟩, div <b>F</b> = 3. On the ball of radius 2, 3 times the volume 32π/3 is 32π, the flux found in 7.3 without touching the sphere.</p>
      <p><b>The cube.</b> For <b>F</b> = ⟨<i>x</i>², <i>y</i>², <i>z</i>²⟩ on [0, 1]³, ∭ (2<i>x</i> + 2<i>y</i> + 2<i>z</i>) <i>dV</i> = 1 + 1 + 1 = ${M.CUBE}. Face by face: the faces at <i>x</i>, <i>y</i>, <i>z</i> = 1 each let out 1, and the faces at 0 let out nothing.</p>
      <p>Every theorem in this book has one shape: the integral of a derivative over a region equals the function on its boundary.</p>
      ${rows(['theorem', 'inside', 'boundary'], [['FTC', '∫ <i>f</i> ′ <i>dx</i>', '<i>f</i>(<i>b</i>) − <i>f</i>(<i>a</i>)'], ['line integrals', '∫ ∇φ · <i>d</i><b>r</b>', 'φ(end) − φ(start)'], ['Green, Stokes', '∬ curl <b>F</b> · <b>n</b> <i>dS</i>', '∮ <b>F</b> · <i>d</i><b>r</b>'], ['divergence', '∭ div <b>F</b> <i>dV</i>', '∯ <b>F</b> · <b>n</b> <i>dS</i>']])}`,
    cam: cam('div', [0, 0, 0], 140, 22, 15), lit: 'vFlow', look: {}, scene: 'div',
    fig: 'Made inside, flowing out',
  },
];

export const PLATES = {
  dArrows: { text: 'S = ⟨x − y, x + y, 0⟩, drawn at 0.15 of its length. Each arrow points partly away from the origin and partly around it.', facts: () => [['div S', '2'], ['curl S', '⟨0, 0, 2⟩']] },
  dFlow: { text: 'Particles moving with velocity S. Each spirals out as r = r₀eᵗ while turning at 1 radian per second. A patch of them grows in area at the rate div S = 2 per unit area.', facts: () => [['r(t)', 'r₀eᵗ'], ['θ(t)', 'θ₀ + t']] },
  dWheel: { text: 'A paddle wheel in the flow turns at half the curl, 1 radian per second, about the curl vector.', facts: s => [['angle', `${f(s.spiral, 2)} rad`], ['curl S', '⟨0, 0, 2⟩']] },
  pSurf: { text: 'The paraboloid z = x² + y² for x² + y² ≤ 1, as r(u, θ). The grid lines are u = constant and θ = constant.', facts: () => [['area', `π(5√5 − 1)/6 ≈ ${f(M.PAR_AREA, 3)}`]] },
  pPatch: { text: 'The image of a small rectangle in the uθ-plane, 1/5 by π/6. It is nearly a parallelogram.', facts: s => { const u = s.surfU + 0.1; return [['u', f(u)], ['area ≈', f(u * Math.sqrt(1 + 4 * u * u) * 0.2 * Math.PI / 6, 4)]]; } },
  pVecs: { text: 'r_u and r_θ (ink) span the patch. Their cross product (red) is normal to the surface, and its length is the area per unit u θ.', facts: s => { const u = s.surfU + 0.1; return [['|r_u × r_θ|', f(u * Math.sqrt(1 + 4 * u * u), 3)]]; } },
  xSphere: { text: 'The sphere of radius 2, oriented outward.', facts: () => [['area', `16π ≈ ${f(M.SPH_AREA, 2)}`]] },
  xArrows: { text: 'F = ⟨x, y, z⟩ at points of the sphere. It equals 2n there, so F · n = 2 at every point.', facts: () => [['F · n', '2'], ['flux', `32π ≈ ${f(M.SPH_FLUX, 2)}`]] },
  xPatch: { text: 'A patch of the sphere and its normal. The flux through it is F · n = 2 times its area.', facts: s => [['patch area', f(4 * 0.4 * (Math.cos(s.fluxP) - Math.cos(s.fluxP + 0.32)), 3)]] },
  kCap: { text: 'A surface whose edge is the circle of radius 2. Its height changes from 0 (the disk) to 2 (the hemisphere).', facts: s => [['top', f(M.RC * s.stokes)], ['∬ curl F · n dS', `8π ≈ ${f(M.CAP_FLUX, 3)}`]] },
  kCurl: { text: 'curl F = ⟨0, 0, 2⟩ at points of the surface. Through each patch it carries 2 times the patch’s shadow on the floor.', facts: () => [['shadow area', '4π']] },
  kEdge: { text: 'The edge, counterclockwise from above. F · r′ = 4 the whole way round.', facts: () => [['∮ F · dr', `8π ≈ ${f(M.EDGE_WORK, 3)}`]] },
  vBall: { text: 'The ball of radius 2 and its boundary sphere.', facts: () => [['volume', `32π/3 ≈ ${f(32 * Math.PI / 3, 3)}`]] },
  vFlow: { text: 'Particles carried by F = ⟨x, y, z⟩ stream out from the center. div F = 3 everywhere, so the ball makes 3 × 32π/3 = 32π per second, all of which crosses the sphere.', facts: () => [['∭ div F dV', `32π ≈ ${f(M.BALL, 2)}`]] },
};
