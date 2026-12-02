// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);           // true minus sign
const t = (x, n = 1) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);           // the same, for inside tex
// scientific notation: HTML, and the same inside tex
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\times 10^{${e}}`; };
const nuc = (A, Z, s) => `<sup>${A}</sup><sub>${Z}</sub>${s}`;
const L = M.LEVELS;

export const PAGES = [
  {
    kicker: 'Chapter 19', title: 'Modern physics', sub: 'photons, atoms and nuclei',
    body: `
      <p class="lede">Around 1900, light and atoms stopped behaving the way the physics of waves and particles said they should. Light turned out to arrive in lumps of energy. The electron in an atom turned out to sit only on certain levels. Nuclei turned out to break apart at random moments.</p>
      <p>In the figure, the electron of a hydrogen atom drops from level 3 to level 2. It loses ${f(M.dE(3, 2), 2)} eV, and that energy leaves as a single photon of wavelength ${f(M.lamOf(M.dE(3, 2)), 0)} nm: red light. Every hydrogen atom anywhere in the universe gives off exactly this colour, which is how astronomers find hydrogen in stars.</p>
      <p>This chapter follows that idea from light to the nucleus: photons and matter waves, the atom’s energy levels and the spectra they make, the glow of hot objects, light knocking electrons out of metal, photons bouncing off electrons, and the nucleus itself, which releases energy when it splits, fuses or decays.</p>`,
    cam: { target: [ST.spec + 0.1, -1.0, 0], az: 10, el: 6, dist: 30 }, lit: 'emitted', look: {}, scene: 'spec',
    fig: 'An electron drops a level',
  },
  {
    kicker: '19.1', title: 'Quantum theory and wave–particle duality', sub: 'light comes in photons, matter has a wavelength',
    body: `
      <p class="lede">Light is a wave: it diffracts and interferes. But it is absorbed and emitted in lumps, called <b>photons</b>. A photon has no mass and no charge, and carries an energy set by its frequency:</p>
      <div class="eq">${tex(String.raw`E = hf = \frac{hc}{\lambda}`)}</div>
      <p><i>h</i> is Planck’s constant, ${sci(M.H)} J·s or ${sci(M.H_EV)} eV·s. In eV and nm, <i>hc</i> = ${M.HC} eV·nm, which makes photon energies quick to find.</p>
      <p><b>Example.</b> Green light of wavelength ${M.PH.lam} nm:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}f &= \frac{c}{\lambda} = ${ts(M.PH_F)}\ \text{Hz} \\ E &= hf = ${M.PH_E.toFixed(2)}\ \text{eV}\end{aligned}`)}</div>
      <p>The same from <i>hc</i>/λ = ${M.HC}/${M.PH.lam}. In glass (<i>n</i> = ${M.PH.n.toFixed(2)}) the photon slows to <i>c</i>/<i>n</i> = ${sci(M.PH_V)} m/s and its wavelength shortens to ${f(M.PH_LAMG, 0)} nm, but its frequency, and so its energy, stay the same.</p>
      <p>A photon also carries momentum, <i>p</i> = <i>h</i>/λ. De Broglie turned this round: any particle with momentum <i>p</i> has a wavelength</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{h}{p}`)}</div>
      <p>An electron at ${sci(M.EL.v)} m/s has <i>p</i> = ${sci(M.EL_P)} kg·m/s and λ = ${sci(M.EL_LAM)} m, about the spacing of atoms in a crystal, so a crystal diffracts electrons. A baseball (${M.BALL.m} kg at ${f(M.BALL.v, 0)} m/s) has λ = ${sci(M.BALL_LAM)} m, far too small to ever see.</p>
      <p>Fire electrons at two slits one at a time. Each lands at a single spot, like a particle. But the spots build up bright and dark fringes, exactly where a wave through both slits would interfere. Neither picture alone is the whole truth: this is <b>wave–particle duality</b>. Quantum theory also says that the energy of a bound system, such as an electron held in an atom, can take only certain values.</p>`,
    cam: { target: [ST.dual - 0.3, 0.3, 0], az: 4, el: 6, dist: 30 }, lit: 'screen', look: {}, scene: 'dual',
    fig: 'Electrons build interference fringes one by one',
  },
  {
    kicker: '19.2', title: 'The Bohr model of atomic structure', sub: 'orbits that fit whole wavelengths',
    body: `
      <p class="lede">An atom is a tiny, dense nucleus of protons and neutrons with electrons around it. A nucleus is written <sup><i>A</i></sup><sub><i>Z</i></sub>X: <i>Z</i> is the number of protons (which element), <i>A</i> the number of protons plus neutrons. Isotopes of an element have the same <i>Z</i> and different <i>A</i>. An atom with more or fewer electrons than protons is an ion.</p>
      <p>In Bohr’s model of hydrogen, the electron moves in a circle around the proton, and the Coulomb force is what keeps it turning:</p>
      <div class="eq">${tex(String.raw`\frac{k e^2}{r^2} = \frac{m v^2}{r}`)}</div>
      <p>Only some circles are allowed: those whose circumference is a whole number of the electron’s de Broglie wavelengths, so its wave closes on itself as a standing wave:</p>
      <div class="eq">${tex(String.raw`2\pi r = n\lambda, \quad n = 1, 2, 3, \dots`)}</div>
      <p><b>Example.</b> The smallest orbit has <i>r</i> = ${sci(M.R1)} m. Solve the force equation for the speed, then find the wavelength:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}v &= \sqrt{\frac{k e^2}{m r}} = ${ts(M.bohrV(1))}\ \text{m/s} \\ \lambda &= \frac{h}{mv} = ${ts(M.bohrLam(1))}\ \text{m} \\ 2\pi r &= ${ts(2 * Math.PI * M.R1)}\ \text{m}\end{aligned}`)}</div>
      <p>The circumference is one wavelength: this is the <i>n</i> = 1 orbit. The next orbits have radii 4 and 9 times as large, and fit 2 and 3 wavelengths.</p>
      <p>Each allowed orbit has its own energy. For hydrogen:</p>
      <table class="data">
        <tr><th><i>n</i></th>${L.map((_, i) => `<td>${i + 1}</td>`).join('')}<td>∞</td></tr>
        <tr><th><i>E</i> (eV)</th>${L.map(e => `<td>${f(e, 2)}</td>`).join('')}<td>0</td></tr>
      </table>
      <p>The energies are negative because the electron is bound: zero is an electron just free of the atom. The model is used here for its levels only; it says nothing about orbital shapes.</p>`,
    cam: { target: [ST.bohr - 0.6, 0, 0], az: 0, el: 8, dist: 30 }, lit: 'orbit', look: {}, scene: 'bohr',
    fig: 'Orbits that fit 1, 2 and 3 wavelengths',
  },
  {
    kicker: '19.3', title: 'Emission and absorption spectra', sub: 'one photon for each jump between levels',
    body: `
      <p class="lede">An electron in an atom can change levels only by gaining or losing exactly the energy between them. When it does so with light, one photon carries that energy:</p>
      <div class="eq">${tex(String.raw`hf = \frac{hc}{\lambda} = \Delta E = |E_\text{upper} - E_\text{lower}|`)}</div>
      <p>An <b>energy-level diagram</b> draws each level as a rung at its energy. Dropping a rung <b>emits</b> a photon; climbing one <b>absorbs</b> a photon, and only a photon whose energy matches a gap is absorbed. Others pass straight through.</p>
      <p><b>Example.</b> In the figure, a hydrogen atom starts with its electron on level 2:</p>
      <table class="data">
        <tr><th>jump</th><th>Δ<i>E</i> (eV)</th><th>λ = ${M.HC}/Δ<i>E</i> (nm)</th><th></th></tr>
        ${M.SPEC_STEPS.map(([a, b]) => `<tr><td>${a} → ${b}</td><td>${f(M.dE(a, b), 2)}</td><td>${f(M.lamOf(M.dE(a, b)), 0)}</td><td>${b > a ? 'absorbed, blue-green' : M.lamOf(M.dE(a, b)) > 700 ? 'emitted, infrared' : 'emitted, red'}</td></tr>`).join('')}
      </table>
      <p>The energy taken in, ${f(M.dE(2, 4), 2)} eV, equals the energy given out in the two drops, ${f(M.dE(4, 3), 2)} + ${f(M.dE(3, 2), 2)}.</p>
      <p>A hot gas of one element gives off light only at the wavelengths of its own jumps: an <b>emission spectrum</b> of bright lines. White light shone through a cool gas of the same element loses exactly those wavelengths: an <b>absorption spectrum</b>, dark lines on a continuous band. Every element has its own set of levels, so its lines identify it.</p>
      <p>The energy to remove the electron entirely is the <b>ionization energy</b>. It is largest from the ground state: ${f(M.IONIZE, 1)} eV for hydrogen from <i>n</i> = 1, only ${f(-L[1], 2)} eV from <i>n</i> = 2.</p>`,
    cam: { target: [ST.spec + 0.1, -1.0, 0], az: 0, el: 4, dist: 30 }, lit: 'levels', look: {}, scene: 'spec',
    fig: 'Absorb one photon, emit two',
  },
  {
    kicker: '19.4', title: 'Blackbody radiation', sub: 'a hot object’s glow depends only on its temperature',
    body: `
      <p class="lede">A <b>blackbody</b> absorbs all the radiation that falls on it. Heated, it glows with a continuous spectrum whose shape depends only on its temperature, not on what it is made of. Stars, a lamp filament and your skin are all close to blackbodies.</p>
      <p>As the temperature rises the blackbody gives off more at every wavelength, and its peak moves to shorter wavelengths: a poker glows dull red, then orange, then white. <b>Wien’s law</b> places the peak:</p>
      <div class="eq">${tex(String.raw`\lambda_\text{max} = \frac{b}{T}, \quad b = 2.90\times 10^{-3}\ \text{m}\cdot\text{K}`)}</div>
      <table class="data">
        <tr><th></th><th><i>T</i> (K)</th><th>λ<sub>max</sub></th></tr>
        <tr><td>the Sun’s surface</td><td>${M.SUN.T}</td><td>${f(M.SUN_LAM, 0)} nm, visible</td></tr>
        <tr><td>a lamp filament</td><td>${M.LAMP.T}</td><td>${f(M.LAMP_LAM, 0)} nm, infrared</td></tr>
        <tr><td>a person</td><td>${M.BODY.T}</td><td>${f(M.BODY_LAM, 2)} μm, infrared</td></tr>
      </table>
      <p>The total power radiated, the area under the curve times the surface area, grows as the fourth power of the temperature (<b>Stefan–Boltzmann</b>):</p>
      <div class="eq">${tex(String.raw`P = A\sigma T^4, \quad \sigma = 5.67\times 10^{-8}\ \text{W/(m}^2\cdot\text{K}^4)`)}</div>
      <p><b>Example.</b> The Sun, a sphere of radius ${sci(M.SUN.R)} m at ${M.SUN.T} K:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}A &= 4\pi R^2 = ${ts(M.SUN_A)}\ \text{m}^2 \\ \sigma T^4 &= ${ts(M.SUN_FLUX)}\ \text{W/m}^2 \\ P &= A\sigma T^4 = ${ts(M.SUN_P)}\ \text{W}\end{aligned}`)}</div>
      <p>Doubling the temperature multiplies the power by 2<sup>4</sup> = 16. The theory of waves predicted that a blackbody should radiate without limit at short wavelengths. Planck fixed the curve by assuming the energy is emitted in lumps of <i>hf</i>: the first step of quantum theory.</p>`,
    cam: { target: [ST.bb, 0.2, 0], az: 0, el: 4, dist: 29 }, lit: 'peak', look: {}, scene: 'bb',
    fig: 'Hotter: brighter, and bluer',
  },
  {
    kicker: '19.5', title: 'The photoelectric effect', sub: 'one photon frees one electron',
    body: `
      <p class="lede">Light shone on a clean metal can knock electrons out of it. The way it does so cannot be explained by light as a wave:</p>
      <p>Below a <b>threshold frequency</b> no electrons come out, however bright the light. Above it they come out at once, even in dim light. Their maximum kinetic energy depends on the frequency, not the brightness; brighter light frees more electrons, not faster ones.</p>
      <p>Einstein’s explanation: each photon gives all of its energy <i>hf</i> to one electron. Freeing the electron takes at least the metal’s <b>work function</b> φ, and what is left over is kinetic energy:</p>
      <div class="eq">${tex(String.raw`K_\text{max} = hf - \phi`)}</div>
      <p><b>Example.</b> A metal has φ = ${f(M.PE.phi, 2)} eV. Its threshold, and what light of ${M.PE.lamA} nm and ${M.PE.lamB} nm does:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}f_0 &= \frac{\phi}{h} = ${ts(M.PE_F0)}\ \text{Hz} \\ E_{${M.PE.lamA}} &= \frac{${M.HC}}{${M.PE.lamA}} = ${M.PE_EA.toFixed(2)}\ \text{eV} \\ K_\text{max} &= ${M.PE_EA.toFixed(2)} - ${M.PE.phi.toFixed(2)} = ${M.PE_KA.toFixed(2)}\ \text{eV} \\ E_{${M.PE.lamB}} &= \frac{${M.HC}}{${M.PE.lamB}} = ${M.PE_EB.toFixed(2)}\ \text{eV} < \phi\end{aligned}`)}</div>
      <p>The ${M.PE.lamB} nm photons free no electrons at any brightness; the longest wavelength that works is ${M.HC}/${f(M.PE.phi, 2)} = ${f(M.PE_LAM0, 0)} nm.</p>
      <p>To measure <i>K</i><sub>max</sub>, a voltage is set across the gap so that it pushes the electrons back, and raised until the current just stops. At this <b>stopping potential</b> even the fastest electrons are turned back: <i>e</i>Δ<i>V</i><sub>s</sub> = <i>K</i><sub>max</sub>, so Δ<i>V</i><sub>s</sub> = ${f(M.PE_VS, 2)} V at ${M.PE.lamA} nm.</p>
      <p>A graph of <i>K</i><sub>max</sub> against <i>f</i> is a straight line of slope <i>h</i>, the same for every metal. It crosses the <i>f</i>-axis at the threshold <i>f</i><sub>0</sub>, and extended back it meets the <i>K</i>-axis at −φ.</p>`,
    cam: { target: [ST.photo + 0.5, 0, 0], az: 0, el: 6, dist: 30 }, lit: 'kgraph', look: {}, scene: 'photo',
    fig: 'No electrons below the threshold',
  },
  {
    kicker: '19.6', title: 'Compton scattering', sub: 'a photon bounces off an electron',
    body: `
      <p class="lede">X-rays scattered from the electrons in a solid come out with a longer wavelength than they went in with, and the more sharply they are deflected, the longer. A wave would scatter at its own wavelength. A particle that collides and gives up energy does not.</p>
      <p>Compton treated it as a collision between a photon and a free electron at rest, with energy and momentum both conserved, using <i>E</i> = <i>hf</i> and <i>p</i> = <i>h</i>/λ for the photon. The scattered photon has less energy, and so a longer wavelength, by</p>
      <div class="eq">${tex(String.raw`\Delta\lambda = \frac{h}{m_e c}(1 - \cos\theta)`)}</div>
      <p>where θ is the angle the photon turns through. <i>h</i>/(<i>m</i><sub>e</sub><i>c</i>) = ${sci(M.H / (M.ME * M.C))} m, so the shift matters only for short-wavelength X-rays and gamma rays.</p>
      <p><b>Example.</b> A ${f(M.CO.lam, 4)} nm X-ray photon scatters through θ = ${M.CO.th}°:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta\lambda &= \frac{h}{m_e c}(1 - \cos ${M.CO.th}^\circ) \\ &= ${f(M.CO_SHIFT, 5)}\ \text{nm} \\ \lambda' &= ${f(M.CO.lam, 4)} + ${f(M.CO_SHIFT, 5)} = ${f(M.CO_LAM2, 5)}\ \text{nm} \\ E &= ${M.HC}/${f(M.CO.lam, 4)} = ${f(M.CO_E0, 0)}\ \text{keV} \\ E' &= ${M.HC}/${f(M.CO_LAM2, 5)} = ${f(M.CO_E2, 1)}\ \text{keV}\end{aligned}`)}</div>
      <p>The electron recoils with the ${f(M.CO_KE, 1)} keV the photon lost. Momentum is a vector, and is conserved along both axes. The photon came in along <i>x</i> with <i>p</i> = <i>h</i>/λ = ${sci(M.CO_P0)} kg·m/s and leaves along <i>y</i> with <i>h</i>/λ′ = ${sci(M.CO_P2)} kg·m/s, so the electron must carry (in kg·m/s)</p>
      <div class="eq">${tex(String.raw`\begin{aligned}p_x &= ${ts(M.CO_P0)} \\ p_y &= -${ts(M.CO_P2)} \\ p_e &= \sqrt{p_x^2 + p_y^2} = ${ts(M.CO_PE)} \\ \phi &= \tan^{-1}\frac{|p_y|}{p_x} = ${f(M.CO_PHI, 1)}^\circ\end{aligned}`)}</div>
      <p>The electron moves off ${f(M.CO_PHI, 1)}° below the <i>x</i>-axis. In the momentum diagram the photon’s momentum before equals the photon’s after plus the electron’s, tip to tail.</p>`,
    cam: { target: [ST.comp + 0.6, 0.4, 0], az: 0, el: 6, dist: 30 }, lit: 'pdiag', look: {}, scene: 'comp',
    fig: 'Momentum conserved in two dimensions',
  },
  {
    kicker: '19.7', title: 'Fission and fusion', sub: 'missing mass becomes energy',
    body: `
      <p class="lede">The protons in a nucleus repel each other, yet the nucleus holds together. The <b>strong force</b>, which attracts every nucleon to its near neighbours, is what holds it. A nuclear reaction rearranges nucleons; it keeps the nucleon number, the charge, the momentum and the energy, counting mass as energy:</p>
      <div class="eq">${tex(String.raw`E = mc^2, \quad 1\ \text{u} = 931\ \text{MeV}/c^2`)}</div>
      <p>If the products have less mass than the reactants, the missing mass has become energy, carried off as the products’ kinetic energy or as photons.</p>
      <p><b>Fusion</b> joins light nuclei. Deuterium and tritium fuse to helium and a neutron:</p>
      <table class="data">
        <tr><th>before (u)</th><td><sup>2</sup>H ${M.MU.H2}</td><td><sup>3</sup>H ${M.MU.H3}</td><td>${M.FU_IN.toFixed(6)}</td></tr>
        <tr><th>after (u)</th><td><sup>4</sup>He ${M.MU.He4}</td><td>n ${M.MU.n}</td><td>${M.FU_OUT.toFixed(6)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta m &= ${M.FU_IN.toFixed(6)} - ${M.FU_OUT.toFixed(6)} \\ &= ${M.FU_DM.toFixed(6)}\ \text{u} \\ E &= (${M.FU_DM.toFixed(6)})(931) \\ &= ${M.FU_E.toFixed(1)}\ \text{MeV}\end{aligned}`)}</div>
      <p>The two products fly apart with equal and opposite momenta, so the light neutron takes most of the energy: ${M.FU_KN.toFixed(1)} MeV, and the helium ${M.FU_KHE.toFixed(1)} MeV.</p>
      <p><b>Fission</b> splits a heavy nucleus. A slow neutron absorbed by uranium-235 can split it:</p>
      <div class="eq">${tex(String.raw`\text{n} + {}^{235}_{92}\text{U} \rightarrow {}^{141}_{56}\text{Ba} + {}^{92}_{36}\text{Kr} + 3\,\text{n}`)}</div>
      <p>Nucleons (236) and charge (92) balance. The masses (${M.MU.U235}, ${M.MU.Ba141} and ${M.MU.Kr92} u) leave Δ<i>m</i> = ${M.FI_DM.toFixed(6)} u, or ${f(M.FI_E, 0)} MeV (${sci(M.FI_J)} J) from one nucleus. Fission is <b>induced</b> when a particle strikes the nucleus, as here, and <b>spontaneous</b> when an unstable nucleus splits by itself. The 3 neutrons can go on to split more nuclei.</p>`,
    cam: { target: [ST.nuc - 0.2, -0.3, 0], az: 0, el: 6, dist: 30 }, lit: 'massbar', look: {}, scene: 'nuc',
    fig: 'A nucleus splits; two nuclei fuse',
  },
  {
    kicker: '19.8', title: 'Nuclear decay and half-life', sub: 'random for one nucleus, predictable for many',
    body: `
      <p class="lede">An unstable nucleus can change by itself, with no push from outside, into one or more different nuclei, or into a lower energy level of the same nucleus. This is <b>radioactive decay</b>.</p>
      <p>When any one nucleus will decay cannot be predicted: every nucleus of an isotope has the same chance of decaying in each second, whatever its age. With many nuclei, that chance makes the number left fall in a predictable way. The <b>half-life</b> <i>t</i><sub>½</sub> is the time for half of them to decay:</p>
      <div class="eq">${tex(String.raw`N = N_0 e^{-\lambda t}, \quad \lambda = \frac{\ln 2}{t_{1/2}}`)}</div>
      <p>λ is the <b>decay constant</b>. After each half-life the number left halves, so the same law can be written <i>N</i> = <i>N</i><sub>0</sub>(½)<sup><i>t</i>/<i>t</i><sub>½</sub></sup>.</p>
      <p><b>Example.</b> A hypothetical isotope has <i>t</i><sub>½</sub> = ${f(M.DEC.half)} h, and a sample starts with ${sci(M.EX.N0, 1)} nuclei:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\lambda &= \frac{0.693}{${f(M.DEC.half)}\ \text{h}} = ${M.DEC_L.toFixed(4)}\ \text{h}^{-1} \\ N(${f(M.EX.t)}\ \text{h}) &= ${ts(M.EX.N0, 1)}\,(\tfrac12)^{3} \\ &= ${ts(M.EX_N, 1)} \\ N(${f(M.EX.t2)}\ \text{h}) &= ${ts(M.EX.N0, 1)}\,e^{-${(M.DEC_L * M.EX.t2).toFixed(3)}} \\ &= ${ts(M.EX_N2)}\end{aligned}`)}</div>
      <p>${f(M.EX.t)} h is three half-lives, an eighth left. ${f(M.EX.t2)} h is not a whole number of half-lives, so the exponential is needed.</p>
      <p>The figure follows ${M.DEC.N0} nuclei. After one half-life, ${M.decCount(M.DEC.half)} are left, not exactly ${M.DEC.N0 / 2}: with few nuclei, chance shows. With the billions in any real sample, the curve is followed almost exactly. Half-lives range from fractions of a second to billions of years.</p>`,
    cam: { target: [ST.dec, 0.2, 0], az: 0, el: 6, dist: 30 }, lit: 'ncurve', look: {}, scene: 'dec',
    fig: 'Half left after every half-life',
  },
  {
    kicker: '19.9', title: 'Types of radioactive decay', sub: 'alpha, beta and gamma',
    body: `
      <p class="lede">Which way a nucleus decays depends on the isotope. In every decay, the nucleon number and the charge are the same before and after.</p>
      <p><b>Alpha decay.</b> The nucleus emits an alpha particle, a helium-4 nucleus: 2 protons and 2 neutrons. <i>A</i> falls by 4 and <i>Z</i> by 2.</p>
      <div class="eq">${tex(String.raw`{}^{238}_{92}\text{U} \rightarrow {}^{234}_{90}\text{Th} + {}^{4}_{2}\text{He}`)}</div>
      <p><b>Beta-minus decay.</b> A neutron in the nucleus becomes a proton, emitting an electron and an antineutrino. <i>A</i> stays the same and <i>Z</i> rises by 1.</p>
      <div class="eq">${tex(String.raw`{}^{14}_{6}\text{C} \rightarrow {}^{14}_{7}\text{N} + {}^{0}_{-1}e + \bar{\nu}`)}</div>
      <p><b>Beta-plus decay.</b> A proton becomes a neutron, emitting a <b>positron</b> (an electron’s antiparticle: the same mass, charge +<i>e</i>) and a neutrino. <i>Z</i> falls by 1.</p>
      <div class="eq">${tex(String.raw`{}^{22}_{11}\text{Na} \rightarrow {}^{22}_{10}\text{Ne} + {}^{0}_{+1}e + \nu`)}</div>
      <p><b>Gamma decay.</b> A nucleus left in an excited state, often after an alpha or beta decay, drops to a lower level and emits a high-energy photon. <i>A</i> and <i>Z</i> do not change.</p>
      <div class="eq">${tex(String.raw`{}^{60}_{28}\text{Ni}^{*} \rightarrow {}^{60}_{28}\text{Ni} + \gamma`)}</div>
      <p>Neutrinos have no charge and almost no mass, and barely interact with matter. In beta decay they carry off part of the energy, and they keep the <b>lepton number</b> balanced: the electron or positron and its neutrino count +1 and −1.</p>
      <table class="data">
        <tr><th>decay</th><th>emitted</th><th>Δ<i>A</i></th><th>Δ<i>Z</i></th></tr>
        <tr><td>α</td><td>${nuc(4, 2, 'He')}</td><td>−4</td><td>−2</td></tr>
        <tr><td>β<sup>−</sup></td><td>e<sup>−</sup> and an antineutrino</td><td>0</td><td>+1</td></tr>
        <tr><td>β<sup>+</sup></td><td>e<sup>+</sup> and a neutrino</td><td>0</td><td>−1</td></tr>
        <tr><td>γ</td><td>a photon</td><td>0</td><td>0</td></tr>
      </table>`,
    cam: { target: [ST.types, -0.3, 0], az: 0, el: 6, dist: 30 }, lit: 'betam', look: {}, scene: 'types',
    fig: 'Alpha, beta-minus, beta-plus, gamma',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const nm = x => `${x.toFixed(0)} nm`, eV = (x, n = 2) => `${f(x, n)} eV`;
const ab = k => { const s = M.sums(k); return [['nucleons', `${s.A[0]} → ${s.A[1]}`], ['charge', `${s.Z[0]} → ${s.Z[1]}`]]; };
export const PLATES = {
  photon: { text: `A photon of green light, ${M.PH.lam} nm. However the light is spread or dimmed, it is absorbed one photon at a time, each with the same energy.`, facts: () => [['E = hc/λ', eV(M.PH_E)], ['f', `${sci(M.PH_F)} Hz`], ['p = h/λ', `${sci(M.PH_P)} kg·m/s`]] },
  slits: { text: 'Two narrow slits. Each electron goes through as a wave spreading from both slits, and is found at one spot on the screen.', facts: () => [['electron λ', `${sci(M.EL_LAM)} m`], ['at', `${sci(M.EL.v)} m/s`]] },
  screen: { text: 'The screen, seen face on. Each dot is one electron arriving. One at a time they look random; together they make the fringes a wave would.', facts: s => [['electrons so far', `${M.dualN(s.c)}`]] },
  nucleus: { text: 'The nucleus of hydrogen: one proton. It holds the electron by the Coulomb force.', facts: () => [['charge', '+e'], ['force at n = 1', `${sci(M.BOHR_F1)} N`]] },
  orbit: { text: 'An allowed orbit: its circumference holds a whole number of the electron’s wavelengths, so the wave closes on itself.', facts: s => { const n = M.bohrN(s.c); return [['n', `${n}`], ['radius', `${sci(M.bohrR(n))} m`], ['wavelengths around', `${n}`], ['E', eV(M.lev(n))]]; } },
  electron: { text: 'The electron. The Coulomb pull toward the proton (grey) is the centripetal force that turns its velocity (blue).', facts: s => { const n = M.bohrN(s.c); return [['speed', `${sci(M.bohrV(n))} m/s`], ['λ = h/mv', `${sci(M.bohrLam(n))} m`]]; } },
  levels: { text: 'Hydrogen’s energy levels, drawn to scale. Zero is the electron just free; the gaps shrink toward it.', facts: s => [['level now', `${Math.round(M.specLevel(s.c))}`], ['E', eV(M.levE(M.specLevel(s.c)))], ['to ionize from n = 1', eV(M.IONIZE, 1)]] },
  atomE: { text: 'The electron, on one level or jumping between two.', facts: s => [['E', eV(M.levE(M.specLevel(s.c)))]] },
  emitted: { text: 'Photons given off as the electron drops. Each carries exactly the energy between the two levels.', facts: () => [['4 → 3', `${eV(M.dE(4, 3))}, ${nm(M.lamOf(M.dE(4, 3)))}`], ['3 → 2', `${eV(M.dE(3, 2))}, ${nm(M.lamOf(M.dE(3, 2)))}`]] },
  absorbed: { text: 'A photon whose energy matches the gap from level 2 to level 4, absorbed. A photon matching no gap would pass through.', facts: () => [['2 → 4', `${eV(M.dE(2, 4))}, ${nm(M.lamOf(M.dE(2, 4)))}`]] },
  strip: { text: 'The visible part of hydrogen’s spectrum: bright lines in emission, the same wavelengths missing in absorption. All end or start on level 2.', facts: () => [3, 4, 5].map(n => [`${n} → 2`, nm(M.lamOf(M.dE(n, 2)))]) },
  planck: { text: 'The blackbody spectrum: power radiated at each wavelength. Its shape is set by the temperature alone.', facts: s => [['T', `${M.bbT(s.c).toFixed(0)} K`]] },
  peak: { text: 'The peak of the curve, at λmax = b/T. It moves to shorter wavelengths as the temperature rises.', facts: s => [['λmax', nm(M.wien(M.bbT(s.c)) * 1e9)], ['T', `${M.bbT(s.c).toFixed(0)} K`]] },
  area: { text: 'The area under the curve: the total power radiated per square metre, σT⁴. It grows as the fourth power of T.', facts: s => [['σT⁴', `${(M.SIGMA * M.bbT(s.c) ** 4 / 1e6).toFixed(1)} MW/m²`]] },
  band: { text: 'The visible band, 400 to 700 nm. Below about 4000 K most of the light is infrared.', facts: () => [] },
  metal: { text: `A clean metal surface with work function φ = ${M.PE.phi.toFixed(2)} eV: the least energy that frees one of its electrons.`, facts: () => [['φ', eV(M.PE.phi)], ['threshold f₀', `${sci(M.PE_F0)} Hz`]] },
  light: { text: 'Light arriving as photons, each with energy hf. Higher frequency: more energy per photon, shorter wavelength.', facts: s => [['f', `${sci(M.peF(s.c))} Hz`], ['hf', eV(M.H_EV * M.peF(s.c))]] },
  pelec: { text: 'Electrons knocked out, one per photon, with up to hf − φ of kinetic energy. Below the threshold, none.', facts: s => { const k = M.kmax(M.peF(s.c)); return [['K_max', k > 0 ? eV(k) : 'none freed']]; } },
  kgraph: { text: 'K_max against frequency: a straight line of slope h. It crosses the f-axis at the threshold and, extended, meets the K-axis at −φ.', facts: s => [['f', `${sci(M.peF(s.c))} Hz`], ['K_max', eV(Math.max(M.kmax(M.peF(s.c)), 0))], ['slope', `${sci(M.H_EV)} eV·s`]] },
  xray: { text: `The incoming X-ray photon, ${f(M.CO.lam, 4)} nm.`, facts: () => [['E', `${f(M.CO_E0, 0)} keV`], ['p = h/λ', `${sci(M.CO_P0)} kg·m/s`]] },
  scattered: { text: `The scattered photon, turned through ${M.CO.th}°: less energy, so a longer wavelength.`, facts: () => [['λ′', `${f(M.CO_LAM2, 5)} nm`], ['E′', `${f(M.CO_E2, 1)} keV`], ['p′', `${sci(M.CO_P2)} kg·m/s`]] },
  recoil: { text: 'The electron, at rest before, knocked away with the energy and momentum the photon lost.', facts: () => [['kinetic energy', `${f(M.CO_KE, 1)} keV`], ['momentum', `${sci(M.CO_PE)} kg·m/s`], ['direction', `${f(M.CO_PHI, 1)}° below x`]] },
  pdiag: { text: 'Momentum before = momentum after. The incoming photon’s momentum (red) is the sum, tip to tail, of the scattered photon’s and the electron’s (blue).', facts: () => [['p before', `${sci(M.CO_P0)}`], ['p′ photon', `${sci(M.CO_P2)}`], ['p electron', `${sci(M.CO_PE)}`]] },
  fission: { text: 'Uranium-235 absorbs a neutron and splits into barium-141, krypton-92 and three neutrons.', facts: () => [['mass lost', `${M.FI_DM.toFixed(6)} u`], ['energy', `${f(M.FI_E, 0)} MeV`]] },
  fusion: { text: 'Deuterium (1 proton, 1 neutron) and tritium (1 proton, 2 neutrons) fuse into helium-4 and a neutron.', facts: () => [['energy', `${M.FU_E.toFixed(1)} MeV`], ['neutron gets', `${M.FU_KN.toFixed(1)} MeV`], ['helium gets', `${M.FU_KHE.toFixed(1)} MeV`]] },
  massbar: { text: 'The fusion’s mass before and after, from 5.000 u up. The red slice is the mass that became energy.', facts: () => [['before', `${M.FU_IN.toFixed(6)} u`], ['after', `${M.FU_OUT.toFixed(6)} u`], ['Δm × 931', `${M.FU_E.toFixed(1)} MeV`]] },
  sample: { text: `${M.DEC.N0} nuclei of a hypothetical isotope. Red: not yet decayed. Which one goes next is pure chance.`, facts: s => { const tt = M.decT(s.c); return [['time', `${tt.toFixed(1)} h`], ['left', `${M.decCount(tt)}`]]; } },
  ncurve: { text: 'N = N₀e^(−λt): the number left, halving every half-life. The blue dot is the count in the sample.', facts: s => { const tt = M.decT(s.c); return [['t', `${tt.toFixed(1)} h`], ['N₀e^(−λt)', M.decN(tt).toFixed(1)], ['counted', `${M.decCount(tt)}`], ['t½', `${f(M.DEC.half)} h`]]; } },
  alpha: { text: 'Uranium-238 emits an alpha particle, a helium-4 nucleus, and becomes thorium-234.', facts: () => ab('alpha') },
  betam: { text: 'In carbon-14, a neutron becomes a proton, emitting an electron and an antineutrino. The nucleus becomes nitrogen-14.', facts: () => ab('betam') },
  betap: { text: 'In sodium-22, a proton becomes a neutron, emitting a positron and a neutrino. The nucleus becomes neon-22.', facts: () => ab('betap') },
  gamma: { text: 'An excited nickel-60 nucleus, left by a beta decay, drops to its ground state and emits a gamma-ray photon.', facts: () => ab('gamma') },
};
