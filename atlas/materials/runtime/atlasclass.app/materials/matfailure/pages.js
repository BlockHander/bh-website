// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { SC } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const r0 = x => f(x, 0);
const S = M.SCH, G = M.GRIF, K = M.KX, CH = M.CHARPY, FT = M.FAT;
const hp100 = M.hallPetch(M.HP_D[0]), hp10 = M.hallPetch(M.HP_D[1]);
const steelKnee = M.lifeAt(M.SN.steel.limit, 'steel');

export const PAGES = [
  {
    kicker: 'Chapter 4', title: 'Strengthening and failure', sub: 'slip, fracture, fatigue and creep',
    body: `
      <p class="lede">A crack a millimeter long can bring down a plate rated for many times the load on it. Why?</p>
      <p>Lines of force run through a loaded plate like water through a channel. A crack is a gap they cannot cross, so they crowd around its ends (red), and the stress there climbs far above the stress the plate carries overall. The figure pulls on a plate with a sharp crack in it.</p>
      <p>This chapter has two halves. The first is how metals deform plastically, by slip, and the ways engineers make slip harder: smaller grains, alloying, cold work, and how heat undoes cold work. The second is how materials break: fracture and the stress at a crack, fracture toughness, impact tests and the ductile-to-brittle transition, fatigue under repeated loads, and creep at high temperature.</p>`,
    cam: { target: [SC.crack, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'flow', look: {}, scene: 'crack',
    fig: 'Lines of force around a crack',
  },
  {
    kicker: '4.1', title: 'Slip systems', sub: 'the planes and directions dislocations move on',
    body: `
      <p class="lede">A metal deforms plastically by <b>slip</b>: whole planes of atoms shifting over each other, one dislocation at a time (Chapter 2). The figure pulls a single crystal and its slices slide along a tilted plane.</p>
      <p>Slip does not happen on just any plane. It prefers the most densely packed planes, and within them the most densely packed directions, where the atoms have the shortest step to make. A plane together with a direction in it is a <b>slip system</b>.</p>
      <table class="data"><tr><th>structure</th><th>examples</th><th>plane</th><th>direction</th><th>systems</th></tr>
        ${M.SLIP.map(([s, ex, p, d, n]) => `<tr><td>${s}</td><td>${ex}</td><td>${p}</td><td>${d}</td><td>${n}</td></tr>`).join('')}</table>
      <p>FCC and BCC metals have 12 or more slip systems (BCC also slips on other planes), so a grain in almost any orientation has one ready to slip: they are generally ductile. HCP metals slip easily only on the basal plane, with 3 systems, and tend to be more brittle.</p>`,
    cam: { target: [SC.slip, 0, 0], az: 18, el: 10, dist: 30 }, lit: 'slipband', look: {}, scene: 'slip',
    fig: 'A single crystal slipping',
  },
  {
    kicker: '4.2', title: 'Resolved shear stress', sub: 'only the part of the load along the slip system pushes',
    body: `
      <p class="lede">A dislocation moves under shear, but a tensile test pulls straight along the bar. The part of that pull acting as shear on a slip system is the <b>resolved shear stress</b>:</p>
      <div class="eq">${tex(String.raw`\tau_R = \sigma\cos\varphi\cos\lambda`)}</div>
      <p>φ is the angle between the load and the slip plane’s normal (red), λ the angle between the load and the slip direction (blue). The product cos φ cos λ is the <b>Schmid factor</b>; its largest possible value is ${f(M.SCHMID_MAX, 1)}, at φ = λ = 45°. Slip starts when τ<sub><i>R</i></sub> on some system reaches the <b>critical resolved shear stress</b> τ<sub>crss</sub>, a property of the metal.</p>
      <p><b>Example.</b> A BCC iron crystal is pulled along [010] with σ = ${S.sigma} MPa. Slip is on the (110) plane in the [1̄11] direction, and τ<sub>crss</sub> = ${S.crss} MPa.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\cos\varphi &= \frac{(0,1,0)\cdot(1,1,0)}{1\cdot\sqrt2} = ${f(M.COS_PHI, 3)}\quad(\varphi = ${r0(M.PHI)}^\circ)\\ \cos\lambda &= \frac{(0,1,0)\cdot(-1,1,1)}{1\cdot\sqrt3} = ${f(M.COS_LAM, 3)}\quad(\lambda = ${f(M.LAM, 1)}^\circ)\\ \tau_R &= (${S.sigma})(${f(M.COS_PHI, 3)})(${f(M.COS_LAM, 3)}) = ${f(M.TAU_R, 1)}\ \text{MPa}\end{aligned}`)}</div>
      <p>That is below τ<sub>crss</sub>, so this load does not slip the crystal. Slip begins when σ reaches τ<sub>crss</sub>/(cos φ cos λ) = ${f(M.SIGMA_Y, 1)} MPa, this crystal’s yield strength.</p>`,
    cam: { target: [SC.slip + 0.6, 0.4, 0], az: 0, el: 6, dist: 27 }, lit: 'angles', look: { angles: 1 }, scene: 'slip',
    fig: 'The Schmid angles φ and λ',
  },
  {
    kicker: '4.3', title: 'Strengthening by grain size', sub: 'grain boundaries stop dislocations',
    body: `
      <p class="lede">The engineer’s rule for making a metal stronger: make it harder for dislocations to move. The first way is smaller grains.</p>
      <p>A dislocation reaching a grain boundary meets a crystal turned a different way: its slip plane does not continue across. Dislocations pile up at the boundary, and the more boundary per volume, the higher the stress needed to keep plastic flow going. Many metals follow the <b>Hall–Petch equation</b>:</p>
      <div class="eq">${tex(String.raw`\sigma_y = \sigma_0 + k_y\,d^{-1/2}`)}</div>
      <p><i>d</i> is the mean grain diameter, and σ<sub>0</sub>, <i>k<sub>y</sub></i> are constants of the metal. For a hypothetical brass with σ<sub>0</sub> = ${M.HP.s0} MPa and <i>k<sub>y</sub></i> = ${M.HP.ky} MPa·m<sup>½</sup>, refining the grains from ${M.HP_D[0] * 1e6} µm to ${M.HP_D[1] * 1e6} µm raises the yield strength from ${r0(hp100)} to ${r0(hp10)} MPa (blue points).</p>
      <p>Unlike most other strengthening methods, grain refinement often improves toughness as well. It is done by controlling how fast it solidifies and by plastic deformation followed by heat treatment (4.5).</p>`,
    cam: { target: [SC.hp, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'hpline', look: {}, scene: 'hp',
    fig: 'Yield strength against grain size',
  },
  {
    kicker: '4.4', title: 'Solid-solution and strain hardening', sub: 'alloying, and cold work',
    body: `
      <p class="lede">Two more ways to block dislocations: put foreign atoms in their path, or fill the metal with so many dislocations that they block each other.</p>
      <p><b>Solid-solution strengthening.</b> A solute atom of a different size strains the lattice around it (Chapter 2). A dislocation’s own strain field pairs with the solute’s to lower the energy, so solutes gather at dislocations and pin them. Pure metals are almost always softer than their alloys: adding nickel to copper raises both its yield and tensile strength.</p>
      <p><b>Strain hardening</b> (cold working) is the strengthening the tensile test showed: plastic deformation at a temperature well below the melting point. Deformation multiplies dislocations, from about 10<sup>${Math.log10(M.RHO.annealed)}</sup> mm of dislocation line per mm<sup>3</sup> in an annealed metal to about 10<sup>${Math.log10(M.RHO.worked)}</sup> in a heavily worked one, and they tangle (red, after the rolls). How much cold work is measured by the change in area:</p>
      <div class="eq">${tex(String.raw`\%\text{CW} = \frac{A_0 - A_d}{A_0}\times100`)}</div>
      <p><b>Example.</b> A copper rod ${M.CW.d0} mm across is drawn to ${M.CW.dd} mm. For round sections the areas go as diameter squared:</p>
      <div class="eq">${tex(String.raw`\%\text{CW} = \frac{${M.CW.d0}^2 - ${M.CW.dd}^2}{${M.CW.d0}^2}\times100 = ${f(M.CW_PCT, 1)}\%`)}</div>
      <p>Cold work buys strength and hardness at the cost of ductility.</p>`,
    cam: { target: [SC.cold, 0, 0], az: 18, el: 16, dist: 34 }, lit: 'disloc', look: {}, scene: 'cold',
    fig: 'Cold rolling multiplies dislocations',
  },
  {
    kicker: '4.5', title: 'Recovery, recrystallization and grain growth', sub: 'heat undoes cold work',
    body: `
      <p class="lede">Heat a cold-worked metal and its stored strain energy gets released in three stages.</p>
      <p><b>Recovery.</b> Atoms diffuse more easily, dislocations rearrange into lower-energy arrangements, and some internal stress relaxes. The grains look the same; electrical and thermal conductivity come back.</p>
      <p><b>Recrystallization.</b> New, strain-free grains nucleate in the deformed ones (red in the figure) and grow until they have replaced them. Strength and hardness fall back toward the annealed values and ductility returns. The <b>recrystallization temperature</b> is the one at which this finishes in about an hour, typically one-third to one-half of the melting point in kelvins (about 0.3 for pure metals, up to 0.7 for some alloys):</p>
      <table class="data"><tr><th>metal</th><th><i>T<sub>R</sub></i> (°C)</th><th><i>T<sub>m</sub></i> (°C)</th></tr>
        ${M.TRX.map(([n, tr, tm]) => `<tr><td>${n}</td><td>${tr < 0 ? '−' + -tr : tr}</td><td>${tm}</td></tr>`).join('')}</table>
      <p>Lead recrystallizes below room temperature, so it cannot be cold worked at room temperature at all. Deforming above <i>T<sub>R</sub></i> is <b>hot working</b>: the metal stays soft and ductile throughout.</p>
      <p><b>Grain growth.</b> Held hot longer, the large grains grow at the expense of small ones, to cut the total grain-boundary area. Larger grains mean a weaker metal (4.3), so annealing times are controlled.</p>`,
    cam: { target: [SC.anneal, 0, 0], az: 0, el: 6, dist: 28 }, lit: 'newgrains', look: {}, scene: 'anneal',
    fig: 'New grains replacing worked ones',
  },
  {
    kicker: '4.6', title: 'Fracture', sub: 'ductile and brittle, and the stress at a crack',
    body: `
      <p class="lede"><b>Fracture</b> is separation into pieces under stress. It comes in two kinds: <b>ductile</b>, with large plastic deformation and slow crack growth, and <b>brittle</b>, with little deformation and a crack that runs fast.</p>
      <p>Ductile fracture gives warning, and it absorbs much more energy. A ductile metal necks, small cavities open inside the neck and join into a crack, and the last ring of metal shears at about 45°: the <b>cup-and-cone</b> fracture. Brittle fracture goes across the grains (transgranular, along cleavage planes) or along grain boundaries (intergranular), with flat faces.</p>
      <p>Measured fracture strengths of brittle materials are far below what atomic bonds should allow, because every real material has tiny flaws. At the tip of an elliptical crack of length <i>a</i> (a surface crack, or half an internal one) and tip radius ρ<sub><i>t</i></sub>, the stress rises to</p>
      <div class="eq">${tex(String.raw`\sigma_m = 2\sigma_0\left(\frac{a}{\rho_t}\right)^{1/2}`)}</div>
      <p>where σ<sub>0</sub> is the stress applied. For a hypothetical surface crack ${G.a} mm deep with a ${G.rho * 1000} µm tip radius under ${G.s0} MPa, the <b>stress concentration factor</b> is <i>K<sub>t</sub></i> = σ<sub><i>m</i></sub>/σ<sub>0</sub> = ${r0(M.KT)}: the tip feels ${r0(M.SIGMA_TIP)} MPa. In a ductile metal the tip yields and blunts, which lowers the concentration; in a brittle material it cannot.</p>`,
    cam: { target: [SC.crack, 0, 0], az: 0, el: 6, dist: 28 }, lit: 'tips', look: {}, scene: 'crack',
    fig: 'Stress concentrated at the crack tips',
  },
  {
    kicker: '4.7', title: 'Fracture toughness', sub: 'how big a crack a material can live with',
    body: `
      <p class="lede">Every structure has cracks. The question is whether the one it has will grow. <b>Fracture toughness</b> answers it.</p>
      <p>A crack grows when the stress near its tip passes a critical level, which gives a critical combination of stress and crack length:</p>
      <div class="eq">${tex(String.raw`K_c = Y\sigma_c\sqrt{\pi a}`)}</div>
      <p><i>Y</i> is a number near 1 that depends on the crack’s and part’s geometry. For a plate thick enough that the material at the tip cannot contract sideways (<b>plane strain</b>), <i>K<sub>c</sub></i> reaches a lowest value, the <b>plane-strain fracture toughness</b> <i>K</i><sub>Ic</sub>, a material property:</p>
      <table class="data"><tr><th>material</th><th><i>K</i><sub>Ic</sub> (MPa√m)</th></tr>
        ${M.KIC.map(([n, k]) => `<tr><td>${n}</td><td>${k}</td></tr>`).join('')}</table>
      <p><b>Example.</b> A wide plate of a hypothetical aluminum alloy with <i>K</i><sub>Ic</sub> = ${K.Kic} MPa√m and σ<sub><i>y</i></sub> = ${K.sy} MPa is designed to carry ${r0(K.frac * 100)}% of its yield strength, ${f(K.s, 1)} MPa, with <i>Y</i> = ${K.Y}. The longest surface crack it tolerates:</p>
      <div class="eq">${tex(String.raw`a_c = \frac{1}{\pi}\left(\frac{K_{Ic}}{Y\sigma}\right)^2 = \frac{1}{\pi}\left(\frac{${K.Kic}}{${f(K.s, 1)}}\right)^2 = ${f(M.KX_A * 1000, 1)}\ \text{mm}`)}</div>
      <p>On the graph, cracks to the left of <i>a<sub>c</sub></i> are safe at the design stress (blue); longer ones grow. Inspection must find any crack shorter than that.</p>`,
    cam: { target: [SC.kic, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'critical', look: {}, scene: 'kic',
    fig: 'The critical crack length',
  },
  {
    kicker: '4.8', title: 'Impact testing', sub: 'the Charpy test and the ductile-to-brittle transition',
    body: `
      <p class="lede">Some steels that bend in a tensile test shatter when struck on a cold day. An impact test catches this.</p>
      <p>In the <b>Charpy test</b> a heavy pendulum is released from a height <i>h</i><sub>0</sub>, swings down and breaks a notched bar at the bottom of its arc. The energy the bar absorbs is what the pendulum lost: it rises only to <i>h<sub>f</sub></i>.</p>
      <div class="eq">${tex(String.raw`E = mg(h_0 - h_f)`)}</div>
      <p>For a hypothetical ${CH.m} kg hammer dropped from ${CH.h0} m that rises to ${M.CH_HF} m after the break, <i>E</i> = (${CH.m})(${CH.g})(${f(CH.h0 - M.CH_HF, 1)}) = ${r0(M.CH_E)} J.</p>
      <p>Repeating the test at many temperatures gives the curve on the right. BCC metals, low-strength steels among them, show a <b>ductile-to-brittle transition</b>: tough above a temperature range, brittle below it. FCC metals such as aluminum and copper alloys stay ductile and show none. Welded steel ships broke in two in cold water during World War II because their steel was below its transition temperature. Structures must work above it.</p>`,
    cam: { target: [SC.charpy + 1.2, 0, 0], az: 0, el: 4, dist: 44 }, lit: 'dbtt', look: {}, scene: 'charpy',
    fig: 'The Charpy pendulum and the transition curve',
  },
  {
    kicker: '4.9', title: 'Fatigue', sub: 'failure under repeated loads',
    body: `
      <p class="lede">Bend a paper clip back and forth and it snaps at a load it could carry once with ease. That is <b>fatigue</b>, the cause of about 90% of metal failures, often with no warning.</p>
      <p>A fluctuating stress is described by its maximum and minimum, from which come the <b>mean stress</b>, the <b>range</b>, the <b>amplitude</b> and the <b>stress ratio</b>:</p>
      <div class="eq">${tex(String.raw`\sigma_m = \frac{\sigma_{max} + \sigma_{min}}{2},\quad \sigma_r = \sigma_{max} - \sigma_{min},\quad \sigma_a = \frac{\sigma_r}{2},\quad R = \frac{\sigma_{min}}{\sigma_{max}}`)}</div>
      <p>For the hypothetical cycle in the figure, σ<sub><i>max</i></sub> = ${FT.smax} MPa and σ<sub><i>min</i></sub> = ${FT.smin < 0 ? '−' + -FT.smin : FT.smin} MPa: σ<sub><i>m</i></sub> = ${FT.sm} MPa, σ<sub><i>r</i></sub> = ${FT.sr} MPa, σ<sub><i>a</i></sub> = ${FT.sa} MPa, <i>R</i> = ${f(FT.R, 1)}.</p>
      <p>Tests at many amplitudes give the <b>S–N curve</b>: stress amplitude against cycles to failure, on a log scale. Steels and titanium level off at a <b>fatigue limit</b> (here ${M.SN.steel.limit} MPa, reached near ${f(steelKnee / 1e6, 1)} million cycles): below it they never fail by fatigue. Aluminum and copper alloys have none, so they are quoted by a <b>fatigue strength</b> at a set life, here ${r0(M.AL_S)} MPa at 10<sup>8</sup> cycles. (Both curves are hypothetical.)</p>
      <p>A fatigue crack starts at a surface flaw or stress raiser, grows a little each cycle, leaving beach marks and striations, then the remaining section breaks fast. Smooth surfaces, rounded corners and compressive surface stress (shot peening) all extend fatigue life.</p>`,
    cam: { target: [SC.fatigue - 1.2, 0, 0], az: 0, el: 4, dist: 42 }, lit: 'snsteel', look: {}, scene: 'fatigue',
    fig: 'A stress cycle and two S–N curves',
  },
  {
    kicker: '4.10', title: 'Creep', sub: 'slow stretching under a steady load when hot',
    body: `
      <p class="lede">Turbine blades, steam pipes and boiler parts carry steady loads at high temperature, and slowly stretch. That time-dependent deformation is <b>creep</b>. For metals it matters above about 0.4 of the melting point in kelvins.</p>
      <p>Hold a hot bar under a constant load and plot its strain against time: the <b>creep curve</b>. After an instant elastic stretch come three stages:</p>
      <p><b>Primary</b> creep: the rate falls, as strain hardening outpaces recovery. <b>Secondary</b> (steady-state) creep: hardening and recovery balance and the rate is constant; this is the longest stage and its slope, the <b>steady-state creep rate</b>, is the main design number for long-lived parts. <b>Tertiary</b> creep: the rate climbs as voids open, grain boundaries separate or the bar necks, ending in <b>rupture</b>.</p>
      <p>For the hypothetical alloy in the figure the steady rate is ${f(M.CREEP.rate * 1e4, 1)} × 10<sup>−4</sup> per hour, and it ruptures after about ${r0(M.CREEP_TF)} hours. Raising the stress or the temperature raises the steady rate and shortens the rupture life. Creep-resistant alloys use high melting points, solid solutions, fine precipitates and large grains or single crystals (fewer grain boundaries to slide).</p>`,
    cam: { target: [SC.creep - 0.3, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'creepcurve', look: {}, scene: 'creep',
    fig: 'A creep test and its curve',
  },
];

export const PLATES = {
  plate: { text: 'A plate pulled from both ends. Far from the crack the stress is the load over the area.', facts: () => [['applied stress', 'σ₀']] },
  crackline: { text: 'A sharp internal crack across the load, 2a long. Its ends are where the stress gathers.', facts: () => [['length', '2a'], ['tip radius', 'ρ_t']] },
  flow: { text: 'Lines of force that would have passed through the crack have to go around it, crowding at its tips.', facts: () => [['K_t (4.6)', r0(M.KT)]] },
  far: { text: 'Lines of force far from the crack, evenly spaced: the stress there is just the applied stress.', facts: () => [['stress', 'σ₀']] },
  load: { text: 'The tensile load on the plate.', facts: s => [['now', `${f(0.5 + 0.5 * M.sweep(M.U(s, 'crack'), 0, 1), 2)} × full load`]] },
  tips: { text: 'The crack tips, where the stress is highest. For the crack of 4.6 it is 2(a/ρ_t)^½ times the applied stress.', facts: () => [['a', `${G.a} mm`], ['ρ_t', `${G.rho * 1000} µm`], ['σ_m at σ₀ = ' + G.s0 + ' MPa', `${r0(M.SIGMA_TIP)} MPa`]] },
  crystal: { text: 'A single crystal pulled along its axis. It deforms by slices sliding over each other on one set of slip planes.', facts: s => [['slip', `${f(M.slipAt(M.U(s, 'slip')), 2)} of full`]] },
  slipband: { text: 'The slip direction: each slice moves this way along its slip plane, in a close-packed direction.', facts: () => [['FCC', '{111}⟨110⟩'], ['BCC', '{110}⟨111⟩'], ['HCP', '{0001}⟨112̄0⟩']] },
  tension: { text: 'The tensile load along the crystal’s axis.', facts: () => [['σ (4.2)', `${S.sigma} MPa`]] },
  angles: { text: 'The load axis (black), the slip-plane normal (red) at φ to it, and the slip direction (blue) at λ.', facts: () => [['φ', `${r0(M.PHI)}°`], ['λ', `${f(M.LAM, 1)}°`], ['Schmid factor', f(M.SCHMID, 3)], ['τ_R', `${f(M.TAU_R, 1)} MPa`]] },
  hpline: { text: 'The Hall–Petch line for a hypothetical brass: yield strength rises with the inverse square root of grain size.', facts: s => { const x = M.hpDinv(M.U(s, 'hp')); return [['σ₀', `${M.HP.s0} MPa`], ['k_y', `${M.HP.ky} MPa·m^½`], ['d now', `${r0(1e6 / x ** 2)} µm`], ['σ_y now', `${r0(M.HP.s0 + M.HP.ky * x)} MPa`]]; } },
  hpmark: { text: 'Two grain sizes of the same brass.', facts: () => [['100 µm', `${r0(hp100)} MPa`], ['10 µm', `${r0(hp10)} MPa`]] },
  rolls: { text: 'Two rolls squeeze the slab thinner at room temperature: cold rolling.', facts: () => [] },
  slab: { text: 'The slab, before and after the rolls. Its volume stays the same, so it gets longer as it gets thinner.', facts: () => [['%CW of the rod example', `${f(M.CW_PCT, 1)}%`]] },
  disloc: { text: 'Dislocations, few in the annealed metal and many after rolling. They get in each other’s way, so the worked metal is harder to deform further.', facts: () => [['annealed', '~10⁵ mm/mm³'], ['heavily worked', '~10¹⁰ mm/mm³']] },
  worked: { text: 'The cold-worked grains, flattened by rolling and full of dislocations.', facts: () => [] },
  newgrains: { text: 'New, strain-free grains that nucleate in the worked metal and grow until they replace it. Held longer, they coarsen.', facts: s => { const a = M.annealAt(M.U(s, 'anneal')); return [['stage', a.grow > 0.05 ? 'grain growth' : a.recrys > 0.98 ? 'recrystallized' : a.recrys > 0.02 ? 'recrystallizing' : 'cold-worked']]; } },
  kcurve: { text: 'The stress at which a crack of each length grows, for the hypothetical plate of 4.7.', facts: s => { const a = M.kicA(M.U(s, 'kic')); return [['K_Ic', `${K.Kic} MPa√m`], ['a now', `${f(a * 1000, 1)} mm`], ['σ_c now', `${r0(M.sigmaC(K.Kic, K.Y, a))} MPa`]]; } },
  design: { text: 'The design stress, a fraction of the yield strength.', facts: () => [['σ_y', `${K.sy} MPa`], ['σ', `${f(K.s, 1)} MPa`]] },
  critical: { text: 'The critical crack length: at the design stress, a crack this long grows.', facts: () => [['a_c', `${f(M.KX_A * 1000, 1)} mm`]] },
  pendulum: { text: 'The pendulum: released from h₀, it breaks the specimen and swings up to h_f. The energy it lost went into the break.', facts: () => [['m', `${CH.m} kg`], ['h₀', `${CH.h0} m`], ['h_f', `${M.CH_HF} m`], ['E', `${r0(M.CH_E)} J`]] },
  specimen: { text: 'A square bar with a V-notch, set on two supports and struck on the face opposite the notch.', facts: () => [] },
  dbtt: { text: 'Impact energy against temperature for a hypothetical BCC steel: high and ductile when warm, low and brittle when cold.', facts: s => { const tc = M.sweep(M.U(s, 'charpy'), -90, 90); return [['T now', `${r0(tc)} °C`], ['energy', `${r0(M.dbtt(tc))} J`]]; } },
  fcc: { text: 'A hypothetical FCC aluminum alloy: it absorbs a moderate energy at every temperature, with no transition.', facts: () => [] },
  snsteel: { text: 'Stress amplitude against cycles to failure for a hypothetical steel. Below the fatigue limit it never fails by fatigue.', facts: () => [['fatigue limit', `${M.SN.steel.limit} MPa`], ['reached at', `${f(steelKnee / 1e6, 1)} × 10⁶ cycles`]] },
  snal: { text: 'A hypothetical aluminum alloy: its curve keeps falling, so it fails eventually at any stress amplitude.', facts: () => [['at 10⁸ cycles', `${r0(M.AL_S)} MPa`]] },
  cycle: { text: 'The stress over three cycles, between a tensile maximum and a compressive minimum.', facts: () => [['σ_m', `${FT.sm} MPa`], ['σ_a', `${FT.sa} MPa`], ['R', f(FT.R, 1)]] },
  creepbar: { text: 'A bar held at high temperature under a hanging weight. It keeps stretching at a constant load.', facts: s => [['strain', f(M.creepE(M.creepT(M.U(s, 'creep'))), 3)]] },
  creepcurve: { text: 'Strain against time for a hypothetical alloy: a fast primary stage, a long straight secondary stage, a tertiary stage, rupture.', facts: s => { const t = M.creepT(M.U(s, 'creep')); return [['t', `${r0(t)} h`], ['ε', f(M.creepE(t), 3)], ['rupture', `${r0(M.CREEP_TF)} h`]]; } },
  rate: { text: 'The steady-state creep rate, the slope of the secondary stage.', facts: () => [['ε̇_s', `${f(M.CREEP.rate * 1e4, 1)} × 10⁻⁴ per hour`]] },
};
