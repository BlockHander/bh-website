// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');
const nm = m => f(m * 1e9, 0);

export const PAGES = [
  {
    kicker: 'Chapter 1', title: 'Looking at cells', sub: 'microscopes, resolution and fractionation',
    body: `
      <p class="lede">Almost everything a cell does happens on a scale too small to see. Cell biology is, first of all, the history of the instruments that let people look.</p>
      <p>Robert Hooke named the “cells” of cork in 1665. Antonie van Leeuwenhoek saw living bacteria a few years later with a single lens. By 1839 Matthias Schleiden and Theodor Schwann had concluded that all plants and animals are made of cells, and in 1855 Rudolf Virchow added that every cell comes from another cell.</p>
      <p>This chapter is about how cells are seen and taken apart: how big things in a cell are, why a light microscope cannot show anything much smaller than a fifth of a micrometer, how fluorescent tags light up single kinds of protein, how electrons beat the limit, and how a centrifuge sorts a broken cell’s parts by size.</p>`,
    cam: { target: [ST.scale, 0.3, 0], az: -8, el: 8, dist: 31 }, lit: 'things', look: {}, scene: 'scale',
    fig: 'From a membrane to an egg',
  },
  {
    kicker: '1.1', title: 'The scale of cells', sub: 'nanometers to micrometers',
    body: `
      <p class="lede">Cells and what is in them span five powers of ten. A ruler that gives each power of ten the same width, a <b>log scale</b>, is the only way to put them side by side.</p>
      <table class="data">
        <tr><th>thing</th><th>typical size</th><th></th></tr>
        ${M.THINGS.map(t => `<tr><td>${t.name}</td><td>${M.fmtSize(t.size)}</td><td>${t.note}</td></tr>`).join('')}
      </table>
      <p>The units: 1 millimeter (mm) = 1,000 micrometers (µm), and 1 µm = 1,000 nanometers (nm). About ${big(M.RBC_PER_MM)} red blood cells laid edge to edge span a millimeter.</p>
      <p>Each instrument has a smallest detail it can separate, its <b>resolution</b>. The bars below the ruler show them: the naked eye about ${M.fmtSize(M.LIMITS[0][1])}, the light microscope about ${M.fmtSize(M.LIMITS[1][1])}, the electron microscope about ${M.fmtSize(M.LIMITS[2][1])} on a biological section. So a light microscope shows cells, nuclei and the larger organelles, while ribosomes, membranes and viruses need electrons.</p>
      <p>Most cells are small for a reason: everything a cell takes in or gets rid of crosses its surface, and its volume grows faster than its surface. Bacteria are a few micrometers long; most animal cells are 10 to 30 µm across.</p>`,
    cam: { target: [ST.scale, 0.3, 0], az: 0, el: 3, dist: 29 }, lit: 'things', look: {}, scene: 'scale',
    fig: 'A log ruler of cells',
  },
  {
    kicker: '1.2', title: 'The limit of the light microscope', sub: 'diffraction and resolution',
    body: `
      <p class="lede">A lens cannot focus light to a point. Light passing through the lens’s round opening spreads by diffraction, so each point of a specimen images as a small bright disc with faint rings round it, an <b>Airy pattern</b>.</p>
      <p>Two points can be told apart only while their discs do not overlap too much. The usual rule, the <b>Rayleigh criterion</b>, takes the limit where one disc’s center falls on the other’s first dark ring:</p>
      <div class="eq">${tex(String.raw`d = \frac{0.61\,\lambda}{\mathrm{NA}}, \qquad \mathrm{NA} = n \sin\theta`)}</div>
      <p>where λ is the wavelength and NA the lens’s <b>numerical aperture</b>: the refractive index <i>n</i> between lens and specimen times the sine of the half-angle θ of the cone of light the lens collects. A good oil-immersion objective (oil, <i>n</i> = ${M.RES.oil}) reaches NA = ${M.RES.NA}. For green light of ${nm(M.RES.lambda)} nm:</p>
      <div class="eq">${tex(String.raw`d = \frac{0.61 \times ${nm(M.RES.lambda)}\ \text{nm}}{${M.RES.NA}} \approx ${nm(M.D_LIMIT)}\ \text{nm}`)}</div>
      <p>A dry lens (air, NA ${0.95}) gives ${nm(M.D_DRY)} nm. In the figure the two points slide together: at the Rayleigh distance the summed image (red) still dips ${f(M.DIP_RAYLEIGH * 100, 0)}% between its two peaks; closer, the dip is gone and the two points read as one.</p>
      <p>Magnification cannot fix this. A bigger image of a blur is a bigger blur: “empty magnification.” Only a shorter wavelength or a larger aperture shrinks <i>d</i>. Super-resolution methods (STED, PALM, STORM, awarded the 2014 Nobel Prize in Chemistry) get round the limit by switching fluorescent molecules on and off so that neighbors never shine at once.</p>`,
    cam: { target: [ST.res, 0, 0], az: 0, el: 3, dist: 27 }, lit: 'airySum', look: {}, scene: 'res',
    fig: 'Two points, resolved and not',
  },
  {
    kicker: '1.3', title: 'Fluorescence', sub: 'lighting up one kind of molecule',
    body: `
      <p class="lede">A fluorescent molecule absorbs light of one color and, a few nanoseconds later, gives out light of a longer wavelength. Seeing only the emitted color shows where that molecule is, against a dark background.</p>
      <p>Green fluorescent protein (GFP), from the jellyfish <i>Aequorea victoria</i>, made this routine. Its gene can be fused to the gene of any protein, so a living cell makes its own tagged copy. The common form, EGFP, absorbs best at ${M.FLUOR.ex} nm (blue) and emits best at ${M.FLUOR.em} nm (green). Osamu Shimomura, Martin Chalfie and Roger Tsien shared the 2008 Nobel Prize in Chemistry for it.</p>
      <p>The emitted photon has less energy than the absorbed one, because some is lost as the molecule relaxes in between. With <i>E</i> = <i>hc</i>/λ and <i>hc</i> = ${M.HC} eV·nm:</p>
      <div class="eq">${tex(String.raw`E_{${M.FLUOR.ex}} = \frac{${M.HC}}{${M.FLUOR.ex}} = ${f(M.eV(M.FLUOR.ex))}\ \text{eV}, \qquad E_{${M.FLUOR.em}} = ${f(M.eV(M.FLUOR.em))}\ \text{eV}`)}</div>
      <p>The ${M.STOKES} nm gap between the peaks is the <b>Stokes shift</b>. It is what lets a microscope separate the two: a filter cube passes ${M.FILTER.ex.join('–')} nm to the specimen and only ${M.FILTER.em.join('–')} nm back to the eye or camera, through a mirror that reflects below ${M.FILTER.mirror} nm and passes above it.</p>
      <p>A <b>confocal</b> microscope adds a pinhole that blocks light from above and below the focal plane, so it can take optical sections through a thick cell and stack them in 3-D. Antibodies carrying fluorescent dyes (immunofluorescence) label proteins in fixed cells the same way.</p>`,
    cam: { target: [ST.fluor, 0, 0], az: 0, el: 3, dist: 26 }, lit: 'emit', look: {}, scene: 'fluor',
    fig: 'GFP’s spectra and the filter cube',
  },
  {
    kicker: '1.4', title: 'The electron microscope', sub: 'a shorter wavelength',
    body: `
      <p class="lede">Electrons behave as waves, with de Broglie wavelength λ = <i>h</i>/<i>p</i>. Accelerated through a large voltage, their wavelength is thousands of times shorter than light’s.</p>
      <p>An electron accelerated through a voltage <i>V</i> has momentum from its kinetic energy <i>eV</i>; at 100 kV it is going about half the speed of light, so a small relativistic term is included:</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{h}{\sqrt{2 m_e e V\left(1 + \frac{eV}{2 m_e c^2}\right)}} = ${f(M.L100 * 1e12)}\ \text{pm at } ${M.EM.kV}\ \text{kV}`)}</div>
      <p>(Without the correction, ${f(M.L100C * 1e12)} pm.) That is about ${big(M.RATIO / 1000)},000 times shorter than ${nm(M.RES.lambda)} nm light. Electron lenses are coils whose magnetic fields bend the beam, and they are far less perfect than glass, so their apertures are tiny. A real transmission electron microscope resolves about ${f(M.EM_RES * 1e9, 1)} nm on a biological section: a thousand times better than light, not a hundred thousand.</p>
      <table class="data">
        <tr><th>method</th><th>what it shows</th></tr>
        <tr><td>transmission EM (TEM)</td><td>electrons through a thin section, 50–100 nm thick, stained with heavy metals (osmium, uranium, lead)</td></tr>
        <tr><td>scanning EM (SEM)</td><td>electrons scattered from a metal-coated surface: 3-D-looking surfaces</td></tr>
        <tr><td>cryo-EM</td><td>unstained molecules frozen in thin ice; thousands of images averaged into a 3-D map (2017 Nobel Prize)</td></tr>
      </table>
      <p>The column is kept under vacuum, since air would scatter the beam, so specimens must be fixed or frozen: the electron microscope does not see living cells. The best cryo-EM maps now reach about ${f(M.CRYO_RES * 1e10, 1)} Å, enough to place single atoms.</p>`,
    cam: { target: [ST.em, 0, 0], az: -14, el: 6, dist: 24 }, lit: 'beam', look: {}, scene: 'em',
    fig: 'A transmission electron microscope',
  },
  {
    kicker: '1.5', title: 'Taking cells apart', sub: 'differential centrifugation',
    body: `
      <p class="lede">To find out what an organelle does, purify it. Cells are broken open (homogenized) in a buffered sugar solution, and a centrifuge sorts the pieces by how fast they sink.</p>
      <p>A spinning rotor pushes a tube’s contents outward as if gravity were thousands of times stronger. The <b>relative centrifugal force</b> is ω²<i>r</i>/<i>g</i>. With <i>r</i> in centimeters and the speed in revolutions per minute:</p>
      <div class="eq">${tex(String.raw`\text{RCF} = 1.118 \times 10^{-5}\; r\,(\text{rpm})^2 = 1.118\times10^{-5} \times ${M.SPIN.r} \times ${big(M.SPIN.rpm)}^2 = ${big(M.RCF)} \times g`)}</div>
      <p>Big, dense particles reach the bottom first. <b>Differential centrifugation</b> spins the homogenate, pours off the liquid above the pellet (the supernatant), and spins that harder and longer:</p>
      <table class="data">
        <tr><th>spin</th><th>time</th><th>pellet</th></tr>
        ${M.STEPS.map(s => `<tr><td>${big(s.g)} × <i>g</i></td><td>${s.time}</td><td>${s.pellet}</td></tr>`).join('')}
      </table>
      <p>Each pellet is enriched, not pure. A further step, <b>density-gradient centrifugation</b>, layers the sample on a gradient of sucrose and spins until each particle settles where the solution is as dense as it is. Albert Claude, Christian de Duve and George Palade shared the 1974 Nobel Prize for fractionating cells this way and with the electron microscope; de Duve found lysosomes and peroxisomes, Palade the path of secreted proteins.</p>
      <p>The rate a particle sinks, divided by the acceleration, is its <b>sedimentation coefficient</b> in svedbergs (S, 10<sup>−13</sup> s): a eukaryotic ribosome is 80S, its subunits 60S and 40S. S values do not add, because sinking depends on shape as well as mass.</p>`,
    cam: { target: [ST.spin, 0, 0], az: 0, el: 3, dist: 29 }, lit: 'tubes', look: {}, scene: 'spin',
    fig: 'Four spins, four pellets',
  },
];

export const PLATES = {
  ruler: { text: 'A log scale: each labeled step is ten times the one before, so a nanometer and a millimeter fit on one ruler.', facts: () => [['left end', '1 nm'], ['right end', '1 mm'], ['span', 'a million times']] },
  things: { text: 'Each thing sits at its typical size; the arrow visits them in order, smallest first.', facts: s => { const t = M.THINGS[M.thingAt(s.c)]; return [['in view', t.name.replace(/<[^>]+>/g, '')], ['size', M.fmtSize(t.size)], ['note', t.note]]; } },
  limits: { text: 'Each bar runs from the smallest detail an instrument separates up to a millimeter: what it can show.', facts: () => M.LIMITS.map(([n, m]) => [n, M.fmtSize(m)]) },
  airyA: { text: 'Each point images as an Airy pattern: a central disc and faint rings. Its first dark ring is one Rayleigh distance out.', facts: s => [['separation', `${f(M.sepAt(s.c))} Rayleigh distances`], ['Rayleigh distance', `${nm(M.D_LIMIT)} nm (λ ${nm(M.RES.lambda)} nm, NA ${M.RES.NA})`]] },
  airySum: { text: 'The two images add. While there is a dip between two peaks the points are resolved; closer than the Rayleigh distance it fills in.', facts: s => [['dip', `${f(M.dip(M.sepAt(s.c)) * 100, 0)}%`], ['dip at the limit', `${f(M.DIP_RAYLEIGH * 100, 0)}%`]] },
  excite: { text: 'How strongly EGFP absorbs each wavelength, peaking in the blue.', facts: () => [['peak', `${M.FLUOR.ex} nm`], ['photon energy', `${f(M.eV(M.FLUOR.ex))} eV`]] },
  emit: { text: 'The light EGFP gives back, at longer wavelength and lower energy.', facts: () => [['peak', `${M.FLUOR.em} nm`], ['photon energy', `${f(M.eV(M.FLUOR.em))} eV`], ['Stokes shift', `${M.STOKES} nm`]] },
  filters: { text: 'The excitation filter lets the blue band reach the cell; the emission filter lets only the green band reach the camera.', facts: () => [['in', `${M.FILTER.ex.join('–')} nm`], ['out', `${M.FILTER.em.join('–')} nm`]] },
  gfp: { text: 'GFP: a can of eleven β-strands with its light-emitting chromophore, formed from three of its own amino acids, inside.', facts: () => [['from', 'Aequorea victoria'], ['size', '238 amino acids']] },
  gun: { text: 'A heated or field-emission cathode releases electrons; the anode accelerates them through 100 kV.', facts: () => [['wavelength', `${f(M.L100 * 1e12)} pm`], ['vs green light', `${big(M.RATIO)} × shorter`]] },
  lenses: { text: 'Coils whose magnetic fields focus the beam: the condenser onto the specimen, the objective and projector into a magnified image.', facts: () => [['resolution', `≈ ${f(M.EM_RES * 1e9, 1)} nm on a section`]] },
  specimen: { text: 'A fixed, embedded section thin enough for electrons to pass, stained with heavy metals that scatter them.', facts: () => [['thickness', '50–100 nm'], ['stains', 'osmium, uranium, lead']] },
  screen: { text: 'Where scattered electrons are missing, the image is dark: a negative of the stain.', facts: () => [['detector', 'fluorescent screen or camera']] },
  beam: { text: 'Electrons in flight, focused by each lens; the column is under vacuum so air does not scatter them.', facts: () => [['voltage', `${M.EM.kV} kV`], ['speed', 'about half the speed of light']] },
  rotor: { text: 'The rotor swings the tubes out; their contents feel ω²r/g times gravity, and the pellet packs at the outer end.', facts: () => [['radius', `${M.SPIN.r} cm`], ['speed', `${big(M.SPIN.rpm)} rpm`], ['RCF', `${big(M.RCF)} × g`]] },
  tubes: { text: 'Each spin’s supernatant goes on to a harder, longer spin; each pellet holds smaller particles than the last.', facts: s => { const st = M.STEPS[M.stepAt(s.c)]; return [['spin', `${big(st.g)} × g, ${st.time}`], ['pellet', st.pellet]]; } },
};
