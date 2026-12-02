// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { SC } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const sciT = (x, n = 3) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n - 1)}\\times10^{${e}}`; };
const E1 = M.EX1, E2 = M.EX2, S = M.ST, D = M.DES, H = M.HB;

export const PAGES = [
  {
    kicker: 'Chapter 3', title: 'Mechanical properties', sub: 'stress, strain and the tensile test',
    body: `
      <p class="lede">How stiff is a material, how much load before it bends for good, how much before it breaks, and how far it stretches on the way? One test answers all four.</p>
      <p>In a <b>tensile test</b> a round bar is gripped at both ends and pulled at a steady rate while the machine records the force and the stretch. The figure runs one: the bar lengthens evenly, then narrows at one spot, a <b>neck</b>, and breaks there. Beside it the record is traced as a <b>stress–strain curve</b> (red).</p>
      <p>This chapter defines stress and strain, then reads the curve: the elastic line and its modulus, the sideways shrinking of Poisson’s ratio, the yield strength and tensile strength, ductility, resilience and toughness, true stress, hardness, and finally how designers turn scattered test results into a safe working stress.</p>`,
    cam: { target: [SC.tensile + 1, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'sscurve', look: {}, scene: 'tensile',
    fig: 'A tensile test',
  },
  {
    kicker: '3.1', title: 'Stress and strain', sub: 'load per area, stretch per length',
    body: `
      <p class="lede">A thick bar carries more than a thin one, and a long bar stretches more than a short one under the same load. Dividing out the size gives properties of the material itself.</p>
      <p><b>Engineering stress</b> is the force over the original cross-section, and <b>engineering strain</b> the change in length over the original length:</p>
      <div class="eq">${tex(String.raw`\sigma = \frac{F}{A_0},\qquad \varepsilon = \frac{l_i - l_0}{l_0} = \frac{\Delta l}{l_0}`)}</div>
      <p>Stress is in pascals; 1 MPa = 10<sup>6</sup> N/m<sup>2</sup> = 1 N/mm<sup>2</sup>. Strain has no units; it is often given as a percent.</p>
      <p>The figure shows three ways to load a cube. <b>Tension</b> stretches it; <b>compression</b> is the same with the force reversed, a negative stress. In <b>shear</b> (red) the forces run parallel to the faces: the <b>shear stress</b> is τ = <i>F</i>/<i>A</i><sub>0</sub> over the face they act on, and the <b>shear strain</b> γ = tan θ, the tangent of the angle the cube leans. Twisting a shaft (<b>torsion</b>) is shear too.</p>`,
    cam: { target: [SC.loads, 0.4, 0], az: 8, el: 12, dist: 30 }, lit: 'shear', look: {}, scene: 'loads',
    fig: 'Tension, compression and shear',
  },
  {
    kicker: '3.2', title: 'Elastic deformation', sub: 'Hooke’s law and the modulus',
    body: `
      <p class="lede">At small strains most metals obey <b>Hooke’s law</b>: stress proportional to strain, and the bar springs back fully when unloaded.</p>
      <div class="eq">${tex(String.raw`\sigma = E\varepsilon`)}</div>
      <p><i>E</i> is the <b>modulus of elasticity</b>, or Young’s modulus: the slope of the elastic line, the material’s stiffness. It comes from the bonds: the steeper the force–separation curve at <i>r</i><sub>0</sub> (Chapter 1), the higher <i>E</i>.</p>
      <table class="data"><tr><th>metal</th><th><i>E</i> (GPa)</th><th><i>G</i> (GPa)</th><th>ν</th></tr>
        ${M.MODULI.map(([n, e, g, nu]) => `<tr><td>${n}</td><td>${e}</td><td>${g}</td><td>${nu.toFixed(2)}</td></tr>`).join('')}</table>
      <p>The figure loads steel, copper and aluminum bars to the same ${M.ELAST.sigma} MPa: aluminum, with a third of steel’s modulus, stretches three times as far.</p>
      <p><b>Example.</b> A copper bar ${E1.L0} mm long is pulled to ${E1.sigma} MPa, within its elastic range. Its stretch:</p>
      <div class="eq">${tex(String.raw`\Delta l = \frac{\sigma l_0}{E} = \frac{(${E1.sigma}\ \text{MPa})(${E1.L0}\ \text{mm})}{${E1.E}\times10^{3}\ \text{MPa}} = ${f(M.EX1_DL)}\ \text{mm}`)}</div>`,
    cam: { target: [SC.elastic + 1.5, 0, 0], az: 0, el: 4, dist: 38 }, lit: 'e_aluminum', look: {}, scene: 'elastic',
    fig: 'Three moduli under one stress',
  },
  {
    kicker: '3.3', title: 'Poisson’s ratio', sub: 'pulled longer, it gets thinner',
    body: `
      <p class="lede">Stretch a bar and it narrows. The ratio of the sideways strain to the lengthwise strain is <b>Poisson’s ratio</b>:</p>
      <div class="eq">${tex(String.raw`\nu = -\frac{\varepsilon_x}{\varepsilon_z}`)}</div>
      <p>The minus sign makes ν positive: ε<sub><i>x</i></sub> is negative in tension. Most metals have ν between about 0.25 and 0.35. For an isotropic material the shear modulus follows from <i>E</i> and ν:</p>
      <div class="eq">${tex(String.raw`G = \frac{E}{2(1+\nu)}`)}</div>
      <p><b>Example.</b> A brass cylinder ${E2.d0} mm across is pulled along its axis until its diameter shrinks by ${f(-E2.dd * 1000, 1)} µm. Brass: ν = ${E2.nu}, <i>E</i> = ${E2.E} GPa. What force?</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\varepsilon_x &= \frac{${sciT(E2.dd, 2)}}{${E2.d0}} = ${sciT(E2.ex, 2)}\\ \varepsilon_z &= -\frac{\varepsilon_x}{\nu} = ${sciT(E2.ez, 3)}\\ \sigma &= E\varepsilon_z = (${E2.E}\times10^{3})(${sciT(E2.ez, 3)}) = ${f(E2.sigma, 1)}\ \text{MPa}\\ F &= \sigma\,\frac{\pi d_0^2}{4} = ${f(E2.F, 0)}\ \text{N}\end{aligned}`)}</div>
      <p>The figure draws the strains 200 times real size; at true scale the change is invisible.</p>`,
    cam: { target: [SC.poisson, 0, 0], az: 16, el: 12, dist: 24 }, lit: 'lateral', look: {}, scene: 'poisson',
    fig: 'Lengthening and narrowing',
  },
  {
    kicker: '3.4', title: 'Plastic deformation', sub: 'yield strength and tensile strength',
    body: `
      <p class="lede">Past a point the bar no longer springs back. That permanent, <b>plastic</b> deformation is atoms slipping to new neighbors, carried by dislocations (Chapter 2).</p>
      <p>The change from elastic to plastic is gradual in most metals, so the <b>yield strength</b> σ<sub><i>y</i></sub> is defined by convention: draw a line of slope <i>E</i> starting from ε = 0.002 (the <b>0.2% offset</b>, blue in the inset on the right, which magnifies the first 1% of strain) and read where it crosses the curve. For this hypothetical steel, σ<sub><i>y</i></sub> = ${f(M.SY, 0)} MPa.</p>
      <p>As plastic strain grows, the metal gets stronger (<b>strain hardening</b>, Chapter 4), and the stress keeps rising to a maximum, the <b>tensile strength</b>: here TS = ${f(M.SU, 0)} MPa at ε = ${f(M.EU)}. There the bar starts to neck. All further stretch concentrates in the neck, the load it can carry falls, and it fractures at ε = ${f(S.ef)}.</p>
      <p>Design uses the yield strength: a part that yields has already failed at its job. The tensile strength is the most a structure can bear before it starts to come apart.</p>`,
    cam: { target: [SC.curve + 2.5, 0, 0], az: 0, el: 4, dist: 36 }, lit: 'yield', look: {}, scene: 'curve',
    fig: 'Reading the stress–strain curve',
  },
  {
    kicker: '3.5', title: 'Ductility, resilience and toughness', sub: 'how far, and how much energy',
    body: `
      <p class="lede"><b>Ductility</b> is how much plastic deformation a material takes before it breaks. It is reported two ways:</p>
      <div class="eq">${tex(String.raw`\%\text{EL} = \frac{l_f - l_0}{l_0}\times100,\qquad \%\text{RA} = \frac{A_0 - A_f}{A_0}\times100`)}</div>
      <p>For this steel, %EL = ${f(M.PCT_EL, 0)}% (the plastic strain at fracture). A specimen ${M.RA.d0} mm across that breaks with an ${f(M.RA.df, 1)} mm neck has %RA = ${f(M.PCT_RA, 0)}%. A material with under about 5% elongation is called <b>brittle</b>.</p>
      <p><b>Resilience</b> (red, in the inset) is the energy a material absorbs elastically and gives back on unloading, the area under the elastic part:</p>
      <div class="eq">${tex(String.raw`U_r = \frac{\sigma_y^2}{2E} = \frac{(${f(M.SY, 0)})^2}{2(${S.E / 1000}\times10^{3})} = ${f(M.RESIL, 3)}\ \text{MJ/m}^3`)}</div>
      <p><b>Toughness</b> (blue) is the energy to fracture, the whole area under the curve: ${f(M.TOUGH, 0)} MJ/m<sup>3</sup> for this steel. The hypothetical ceramic beside it is nearly as strong but breaks with almost no area under its line: ${f(M.BRITTLE_TOUGH, 2)} MJ/m<sup>3</sup>. Tough materials need both strength and ductility.</p>`,
    cam: { target: [SC.areas + 2.5, 0, 0], az: 0, el: 4, dist: 36 }, lit: 'tough', look: {}, scene: 'areas',
    fig: 'Resilience and toughness as areas',
  },
  {
    kicker: '3.6', title: 'True stress and strain', sub: 'the load over the area that is actually there',
    body: `
      <p class="lede">Engineering stress divides by the original area. After necking the actual area is much smaller, so the falling curve does not mean the metal is getting weaker; it is the neck carrying the load on less and less metal.</p>
      <p><b>True stress</b> uses the instantaneous area <i>A<sub>i</sub></i>; <b>true strain</b> adds up each small stretch over the current length. Before necking, with volume conserved,</p>
      <div class="eq">${tex(String.raw`\sigma_T = \frac{F}{A_i} = \sigma(1+\varepsilon),\qquad \varepsilon_T = \ln\frac{l_i}{l_0} = \ln(1+\varepsilon)`)}</div>
      <p>The true curve (red) keeps rising to fracture. In the plastic region up to necking it is often fit by the <b>Hollomon equation</b>,</p>
      <div class="eq">${tex(String.raw`\sigma_T = K\varepsilon_T^{\,n}`)}</div>
      <p>where <i>n</i> is the <b>strain-hardening exponent</b>. This steel has <i>K</i> = ${S.K} MPa and <i>n</i> = ${S.n}. Necking starts where ε<sub><i>T</i></sub> = <i>n</i>: at the tensile strength, the true stress is ${f(M.SUT, 0)} MPa against an engineering ${f(M.SU, 0)} MPa.</p>`,
    cam: { target: [SC.true, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'truecurve', look: {}, scene: 'true',
    fig: 'True and engineering stress',
  },
  {
    kicker: '3.7', title: 'Hardness', sub: 'resistance to a small dent',
    body: `
      <p class="lede"><b>Hardness</b> measures resistance to local plastic deformation. A hard indenter is pressed into the surface under a set load and the size or depth of the dent is measured: the smaller the dent, the harder the material. The test is quick, cheap and nearly nondestructive.</p>
      <p>In a <b>Brinell</b> test a ${H.D} mm ball is pressed in, typically under ${H.P} kg for steels, and the dent’s diameter <i>d</i> is measured:</p>
      <div class="eq">${tex(String.raw`\text{HB} = \frac{2P}{\pi D\left(D - \sqrt{D^2 - d^2}\right)}`)}</div>
      <p>with <i>P</i> in kilograms and <i>D</i>, <i>d</i> in millimeters. A ${f(H.d, 1)} mm dent gives HB = ${f(M.HB_VAL, 0)}.</p>
      <p><b>Rockwell</b> tests read depth from a minor and a major load on several scales (HRB, HRC); <b>Vickers</b> and <b>Knoop</b> microhardness tests use a diamond pyramid and small loads, for thin layers or single grains.</p>
      <p>Hardness tracks strength. For most steels, TS (MPa) ≈ ${M.TS_HB} × HB, so this steel would have a tensile strength near ${f(M.TS_HB * M.HB_VAL, 0)} MPa.</p>`,
    cam: { target: [SC.hardness, 1, 0], az: 18, el: 22, dist: 34 }, lit: 'dent', look: {}, scene: 'hardness',
    fig: 'A Brinell hardness test',
  },
  {
    kicker: '3.8', title: 'Variability and design', sub: 'from scattered tests to a safe working stress',
    body: `
      <p class="lede">Twenty tensile tests of one steel do not give one number. Specimens differ in tiny ways, and so do test setups. The figure plots twenty hypothetical results: mean ${f(M.TEST_MEAN, 0)} MPa, standard deviation ${f(M.TEST_SD, 0)} MPa.</p>
      <p>Design has to allow for that scatter, for loads larger than expected, and for consequences of failure. It does so with a <b>factor of safety</b> <i>N</i>, dividing the yield strength to get a <b>working stress</b>:</p>
      <div class="eq">${tex(String.raw`\sigma_w = \frac{\sigma_y}{N}`)}</div>
      <p><i>N</i> usually lies between 1.2 and 4: smaller when loads and materials are well known and weight matters, larger when failure would be costly or dangerous.</p>
      <p><b>Example.</b> A steel rod with σ<sub><i>y</i></sub> = ${D.sy} MPa must carry ${(D.F / 1000).toFixed(0)} kN in tension with <i>N</i> = ${D.N}. Its minimum diameter:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\sigma_w &= \frac{${D.sy}}{${D.N}} = ${D.sw}\ \text{MPa}\\ d &= 2\sqrt{\frac{F}{\pi\sigma_w}} = 2\sqrt{\frac{${D.F}\ \text{N}}{\pi(${D.sw}\ \text{N/mm}^2)}} = ${f(D.d, 1)}\ \text{mm}\end{aligned}`)}</div>`,
    cam: { target: [SC.design, 0, 0], az: 0, el: 4, dist: 32 }, lit: 'working', look: {}, scene: 'design',
    fig: 'Test scatter and the working stress',
  },
];

const r0 = x => x.toFixed(0);
export const PLATES = {
  specimen: { text: 'A round tensile specimen: a narrow gauge section between two thick ends held in the grips. Its volume stays the same as it stretches, so it narrows.', facts: s => { const e = M.tensE(M.U(s, 'tensile')); return [['strain', f(e, 3)], ['necking', e > M.EU ? 'yes' : 'not yet']]; } },
  pull: { text: 'The force, pulling the two grips apart at a steady rate.', facts: s => { const u = M.U(s, 'tensile'), e = M.tensE(u); return [['σ', M.broken(u) ? 'broken' : `${r0(M.sigmaEng(e))} MPa`]]; } },
  sscurve: { text: 'The record of the test: engineering stress against engineering strain, traced as the bar stretches.', facts: () => [['σ_y', `${r0(M.SY)} MPa`], ['TS', `${r0(M.SU)} MPa`], ['fracture strain', f(S.ef)]] },
  tension: { text: 'Tension: forces pulling along the axis. The cube lengthens and, keeping its volume, narrows.', facts: () => [['σ', 'F/A₀ > 0']] },
  compression: { text: 'Compression: forces pushing along the axis. Stress and strain are negative.', facts: () => [['σ', 'F/A₀ < 0']] },
  shear: { text: 'Shear: equal and opposite forces along the top and bottom faces. The cube leans over by an angle θ.', facts: () => [['τ', 'F/A₀'], ['γ', 'tan θ']] },
  ...Object.fromEntries(M.ELAST.metals.map(n => [`e_${n}`, { text: `${n[0].toUpperCase() + n.slice(1)} under ${M.ELAST.sigma} MPa. Strain is stress over modulus.`, facts: () => [['E', `${M.mod(n)[1]} GPa`], ['ε', `${(M.elastStrain(n) * 1000).toFixed(2)} × 10⁻³`], ['stretch of 1 m', `${(M.elastStrain(n) * 1000).toFixed(2)} mm`]] }])),
  cylinder: { text: 'The brass cylinder of the example. The ghost is its original shape.', facts: () => [['ν', `${E2.nu}`], ['E', `${E2.E} GPa`]] },
  axial: { text: 'The lengthwise strain, along the pull.', facts: () => [['ε_z', `${(E2.ez * 1e4).toFixed(2)} × 10⁻⁴`]] },
  lateral: { text: 'The sideways strain: the diameter shrinks by ν times the axial strain.', facts: () => [['ε_x', `${(E2.ex * 1e4).toFixed(2)} × 10⁻⁴`]] },
  fullcurve: { text: 'The engineering stress–strain curve of a hypothetical annealed low-carbon steel: elastic, then plastic with strain hardening, then necking to fracture.', facts: () => [['E', `${S.E / 1000} GPa`], ['K, n', `${S.K} MPa, ${S.n}`]] },
  yield: { text: 'The 0.2% offset construction, in the first 1% of strain: a line of slope E from ε = 0.002 cuts the curve at the yield strength.', facts: () => [['σ_y', `${r0(M.SY)} MPa`], ['at ε', f(M.EY, 4)]] },
  uts: { text: 'The tensile strength: the highest engineering stress. The neck starts here.', facts: () => [['TS', `${r0(M.SU)} MPa`], ['at ε', f(M.EU, 3)]] },
  fracture: { text: 'The bar breaks at the neck.', facts: () => [['ε_f', f(S.ef)], ['%EL', `${r0(M.PCT_EL)}%`]] },
  tough: { text: 'Toughness: energy absorbed per volume up to fracture, the whole area under the curve.', facts: () => [['toughness', `${r0(M.TOUGH)} MJ/m³`]] },
  resil: { text: 'Resilience: energy stored elastically per volume, recovered on unloading.', facts: () => [['U_r', `${f(M.RESIL, 3)} MJ/m³`]] },
  brittle: { text: 'A hypothetical brittle ceramic: strong, stiff, and elastic right up to fracture.', facts: () => [['E', `${M.BRITTLE.E / 1000} GPa`], ['strength', `${M.BRITTLE.sf} MPa`], ['toughness', `${f(M.BRITTLE_TOUGH, 2)} MJ/m³`]] },
  eng: { text: 'Engineering stress, F/A₀: falls after the tensile strength because the neck carries the load on less area.', facts: () => [['max', `${r0(M.SU)} MPa`]] },
  truecurve: { text: 'True stress, F/Aᵢ, against true strain: rises all the way. Past the neck it is drawn as the Hollomon law continued.', facts: () => [['K', `${S.K} MPa`], ['n', `${S.n}`], ['σ_T at necking', `${r0(M.SUT)} MPa`]] },
  block: { text: 'The test piece: its surface must be flat and smooth so the dent can be measured.', facts: () => [] },
  indenter: { text: 'A hardened steel or tungsten carbide ball, pressed in under a fixed load for a set time.', facts: () => [['D', `${H.D} mm`], ['P', `${H.P} kg`]] },
  dent: { text: 'The dent left behind, measured across with a microscope.', facts: () => [['d', `${H.d} mm`], ['HB', r0(M.HB_VAL)]] },
  tests: { text: 'Twenty yield-strength tests of one steel (hypothetical results), stacked by 10 MPa bins.', facts: () => [['mean', `${r0(M.TEST_MEAN)} MPa`], ['std. dev.', `${r0(M.TEST_SD)} MPa`]] },
  mean: { text: 'The yield strength the design uses.', facts: () => [['σ_y', `${D.sy} MPa`]] },
  rod: { text: 'The rod being sized.', facts: () => [['F', `${D.F / 1000} kN`], ['d', `${f(D.d, 1)} mm`]] },
  working: { text: 'The working stress: the yield strength divided by the factor of safety.', facts: () => [['N', `${D.N}`], ['σ_w', `${D.sw} MPa`]] },
};
