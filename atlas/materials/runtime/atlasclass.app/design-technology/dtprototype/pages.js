// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, F = M.FEA, P = M.PRINT, L = M.LASER;
const yes = b => (b ? 'meets it' : '<b>fails</b>');

export const PAGES = [
  {
    kicker: 'Chapter 2', title: 'Design process and prototyping', sub: 'from a brief to a tested model',
    body: `
      <p class="lede">No designer gets a product right first time. Ideas are drawn, modelled, tested on real people and changed, again and again, until they work.</p>
      <p>This chapter follows one product all the way: a desk stand for a phone. Its side profile is a base, a sloping arm and a small lip; the phone leans on the arm with its bottom against the lip.</p>
      <p>First come the kinds of <b>prototype</b> a designer can make, from a quick sketch to a working model to a computer simulation. Then the <b>design process</b> that organizes them: a brief, a specification, ideas, development, testing and evaluation. Last, the skills of <b>modelling</b>: orthographic, isometric and exploded drawings, and the rapid prototyping machines (3D printers and laser cutters) that turn a CAD file into an object in hours, ready for <b>user testing</b>.</p>`,
    cam: { target: [ST.stand, 2.6, 0], az: 30, el: 18, dist: 52 }, lit: 'stand', look: {}, scene: 'stand',
    fig: 'A phone stand',
  },
  {
    kicker: 'A2.2 · IB Design Technology', title: 'Prototyping techniques', sub: 'from low to high fidelity',
    body: `
      <p class="lede">A <b>prototype</b> is an early version of a design made to explore or test an idea before the real thing is made. Its <b>fidelity</b> is how closely it resembles the final product, in looks, in function, or both.</p>
      ${tbl(['technique', 'what it is', 'good for'], [['<b>sketch</b>', '2D or 3D drawing by hand, often annotated; thumbnails to explore many ideas', 'speed: ideas in minutes, shared with anyone'], ['<b>CAD</b>', '2D drawings and 3D solid or surface models on a computer', 'precise geometry, easy changes, files for manufacture'], ['<b>physical model</b>', 'card, foam, clay, wood or a 3D print, often to scale', 'form, size and feel in the hand'], ['<b>mock-up</b>', 'a full-size model, often of a space or an interface, that people can step into or use', 'checking size, reach and layout with real users']])}
      <p><b>Low-fidelity</b> prototypes (sketches, card) are quick and cheap, so many ideas can be tried and thrown away, and users criticize them freely because they look unfinished. <b>High-fidelity</b> prototypes (a finished print, a working model) cost more time and money but test the details: the exact angle, the finish, the click of a hinge. Fidelity normally rises as a design develops.</p>`,
    cam: { target: [ST.fidelity, 2.6, 0], az: 0, el: 16, dist: 80 }, lit: 'fidmark', look: {}, scene: 'fidelity',
    fig: 'Four prototypes, rising in fidelity',
  },
  {
    kicker: 'A2.2 · IB Design Technology', title: 'Appearance and functional prototypes', sub: 'looks like, works like',
    body: `
      <p class="lede">Prototypes usually answer one question at a time: <i>what will it look like?</i> or <i>will it work?</i></p>
      <p>An <b>appearance model</b> (aesthetic model) looks like the product, with its color, finish, proportions and branding, but does not work. It is used to judge form, gather user reactions, and in marketing and photography before production. A <b>functional prototype</b> (working prototype) works like the product, often looking rough, and is used to test mechanisms, strength, ergonomics and assembly. An early functional model that only shows an idea can work at all is a <b>proof of concept</b>.</p>
      <p>Only near the end of development are the two combined in a <b>pre-production prototype</b> that both looks and works like the product, made where possible by the real processes.</p>
      <p>In the figure, a painted model of the stand sits beside a card prototype whose arm is pinned at its foot. Users try angles from 50° to 80° with their own phones; most prefer about 60° to 70°, which becomes a requirement in the specification.</p>`,
    cam: { target: [ST.looks, 2.4, 0], az: 18, el: 16, dist: 62 }, lit: 'hinge', look: {}, scene: 'looks',
    fig: 'Appearance model and functional prototype',
  },
  {
    kicker: 'A2.2 · IB Design Technology', title: 'Virtual prototypes and FEA', sub: 'testing a design that doesn’t exist yet',
    body: `
      <p class="lede">A <b>virtual prototype</b> is a CAD model put through simulated tests: whether parts fit and move without clashing, how a digital human manikin reaches the controls, how air flows past, and how the parts bend and stress under load.</p>
      <p><b>Finite element analysis</b> (FEA) divides the model into a mesh of small <b>elements</b> and solves, for each one, how it deforms under the loads and supports the designer sets. The result is a map of stress and deflection that shows where a part will fail first, so material can be added there and taken away where it does nothing.</p>
      <p><b>Example.</b> The laser-cut stand’s arm is two ${F.b / 2} mm acrylic plates (<i>b</i> = ${F.b} mm in all, <i>h</i> = ${F.h} mm deep), ${r0(F.L)} mm long, fixed at the base. A hard tap pushes ${F.F} N at its top. The bending stress is largest at the root:</p>
      <div class="eq">${tex(String.raw`\sigma = \frac{M y}{I} = \frac{(${F.F})(${f(F.L, 1)})(${F.h / 2})}{${F.b}\times${F.h}^3/12} = ${f(F.sigma, 1)}\ \text{MPa}`)}</div>
      <p>Against acrylic’s tensile strength of about ${F.uts} MPa that is a factor of safety of ${f(F.fos, 1)}. The tip deflects <i>FL</i><sup>3</sup>/3<i>EI</i> = ${f(F.defl, 2)} mm (<i>E</i> = ${F.E / 1000} GPa). The figure’s elements are shaded by stress: red at the root, fading to nothing at the tip.</p>
      <p>Virtual prototypes are fast and cheap to change, and test things too costly or dangerous to try physically. But they are only as good as the material data, loads and supports put in, so their results are confirmed with physical tests.</p>`,
    cam: { target: [ST.fea, -0.4, 0], az: 10, el: 14, dist: 40 }, lit: 'mesh', look: {}, scene: 'fea',
    fig: 'A meshed cantilever under load',
  },
  {
    kicker: 'B2.1 · IB Design Technology', title: 'The design process', sub: 'the double diamond',
    body: `
      <p class="lede">Design processes are drawn in many ways, but most alternate between <b>divergent</b> thinking (opening out to many possibilities) and <b>convergent</b> thinking (narrowing to the best one). The <b>double diamond</b> (UK Design Council, 2005) draws this twice.</p>
      ${tbl(['stage', 'thinking', 'what happens'], [['<b>Discover</b>', 'divergent', 'research the problem and the users: observation, interviews, existing products'], ['<b>Define</b>', 'convergent', 'make sense of the findings; write the design brief'], ['<b>Develop</b>', 'divergent', 'generate many ideas; sketch, model and prototype them'], ['<b>Deliver</b>', 'convergent', 'test, refine and choose; produce the final solution']])}
      <p>The first diamond makes sure the team solves the <i>right problem</i>; the second, that it solves it the <i>right way</i>.</p>
      <p>The process is <b>iterative</b>, not a one-way line: testing in the last stage often sends the team back to develop again, or even to discover that the problem was not what they thought. The steps a designer works through (brief → specification → ideas → development → testing → evaluation) sit inside it, and the next two pages follow them.</p>`,
    cam: { target: [ST.diamond, 0, 0], az: 0, el: 4, dist: 60 }, lit: 'ideas', look: {}, scene: 'diamond',
    fig: 'The double diamond',
  },
  {
    kicker: 'B2.1 · IB Design Technology', title: 'Brief and specification', sub: 'what must the design do?',
    body: `
      <p class="lede">A <b>design brief</b> is a short statement of the problem: who the users are, what they need, the context, and the main constraints. A <b>design specification</b> turns it into a list of requirements, each <b>measurable</b>, so that any design can be tested against it.</p>
      <p><b>Brief.</b> Design a desk stand that holds a phone at a comfortable viewing angle for video calls, for students working at home.</p>
      ${tbl(['requirement', 'specification', 'first design', ''], M.SPEC.map(([a, b, c, ok]) => [a, b, c, yes(ok)]))}
      <p>“A comfortable angle” cannot be tested; “60° to 70° from the desk” can. Good specifications cover function, users, ergonomics, size, materials, safety, cost, environment and manufacture.</p>
      <p><b>Testing the first design.</b> A phone of thickness <i>t</i> leaning on an arm at θ = ${f(M.ARM.angle, 1)}° needs a gap along the base of <i>t</i>/sin θ, so a ${M.GAP} mm gap fits phones up to</p>
      <div class="eq">${tex(String.raw`t_{\max} = ${M.GAP}\sin ${f(M.ARM.angle, 1)}^\circ = ${f(M.MAXT, 1)}\ \text{mm}`)}</div>
      <p>which fails the 12 mm requirement: a phone in a thick case rides up on the lip. Moving the lip ${M.GAP2 - M.GAP} mm forward gives ${M.GAP2} sin ${f(M.ARM.angle, 1)}° = ${f(M.MAXT2, 1)} mm, and the design is changed.</p>`,
    cam: { target: [ST.spec, 2.6, 0], az: 12, el: 12, dist: 50 }, lit: 'testphone', look: {}, scene: 'spec',
    fig: 'Testing against the specification',
  },
  {
    kicker: 'B2.1 · IB Design Technology', title: 'Ideas, development and evaluation', sub: 'choosing between concepts',
    body: `
      <p class="lede">With a specification written, the team generates as many ideas as it can, develops the promising ones, and chooses between them on evidence rather than taste.</p>
      <p><b>Idea generation</b>: brainstorming, sketching thumbnails, SCAMPER (substitute, combine, adapt, modify, put to another use, eliminate, reverse), a morphological chart of options for each function, and studying existing products. <b>Development</b> refines the chosen ideas with more detailed drawings, models and tests, resolving materials, sizes and how it will be made.</p>
      <p>A <b>weighted decision matrix</b> compares concepts against the specification. Each criterion gets a weight for its importance; each concept a score out of 5; the weighted scores are added:</p>
      ${tbl(['concept', ...M.CRIT.map(([c, w]) => `${c} (×${w})`), 'total'], M.CONCEPTS.map(([n, d, sc], j) => [`<b>${n}</b>: ${d}`, ...sc.map(String), `<b>${M.TOTALS[j]}</b>`]))}
      <p>Concept A, for example: ${M.CONCEPTS[0][2].map((s, i) => `${s}×${M.CRIT[i][1]}`).join(' + ')} = ${M.TOTALS[0]} out of ${M.MAXTOTAL}. ${M.CONCEPTS[M.BEST][0]} wins, but narrowly: changing one weight could change the answer, so a matrix supports a decision rather than making it.</p>
      <p><b>Evaluation</b> judges the final design against every point of the specification, with evidence from tests and users, and says what should be improved next.</p>`,
    cam: { target: [ST.matrix - 0.6, 0, 0], az: 0, el: 4, dist: 42 }, lit: 'winner', look: {}, scene: 'matrix',
    fig: 'A weighted decision matrix',
  },
  {
    kicker: 'B2.2 · IB Design Technology', title: 'Orthographic and isometric drawing', sub: 'drawings that can be made from',
    body: `
      <p class="lede">An <b>orthographic</b> drawing shows an object as a set of flat views, each looking straight at one face, so every dimension can be shown at its true length.</p>
      <p>Imagine the object inside a glass box. Looking straight at each face projects its outline onto the glass: the <b>front view</b> (front elevation), the <b>plan</b> (top view) and the <b>end view</b> (side elevation). The box is unfolded onto the paper. In <b>first-angle projection</b> (used across Europe and much of the world) the object sits between the viewer and each plane, so the plan goes below the front view and the view from the left goes on the right (the figure projects each view onto the plane behind the object); in <b>third-angle projection</b> (the US) the plane is between, so the plan goes above. A symbol on the drawing says which.</p>
      <p>Conventions: hidden edges as dashed lines, center lines as chain lines, dimensions in millimeters, a title block with the scale.</p>
      <p>An <b>isometric</b> drawing is a single pictorial view: vertical edges stay vertical and the other two axes are drawn at 30° to the horizontal, with true lengths along all three. It shows the form at a glance but distorts circles into ellipses and is harder to dimension. <b>Perspective</b> drawing looks more natural still, with lines meeting at vanishing points, but no length is true.</p>`,
    cam: { target: [ST.ortho - 1, -0.5, 0], az: 34, el: 24, dist: 58 }, lit: 'views', look: {}, scene: 'ortho',
    fig: 'Views projected onto a glass box',
  },
  {
    kicker: 'B2.2 · IB Design Technology', title: 'Exploded views', sub: 'how the parts go together',
    body: `
      <p class="lede">An <b>exploded view</b> draws an assembly with its parts pulled apart along the directions in which they fit together, so each part and its place are visible at once.</p>
      <p>Parts move along straight <b>center lines</b> (thin chain lines) that show the path back into place; each is usually numbered with a <b>balloon</b> that matches a <b>parts list</b> (bill of materials) giving the name, quantity and material. Exploded views appear in assembly instructions, maintenance manuals and on flat-pack furniture.</p>
      <p>The figure explodes the flat-pack version of the stand: two laser-cut ${M.LASER.sheet} mm acrylic side plates, three aluminum crossbars that push into holes in them, and four rubber feet.</p>
      ${tbl(['part', 'quantity', 'material'], [['side plate', 2, `${M.LASER.sheet} mm acrylic`], ['crossbar', 3, 'aluminum tube'], ['foot', 4, 'rubber']])}
      <p>CAD software makes exploded views from the assembly model directly, and can animate the assembly sequence for instructions or check that every part can actually get to its place.</p>`,
    cam: { target: [ST.explode, 2.4, 0], az: 40, el: 22, dist: 50 }, lit: 'sideL', look: {}, scene: 'explode',
    fig: 'An exploded view',
  },
  {
    kicker: 'B2.2 · IB Design Technology', title: '3D printing', sub: 'rapid prototyping by adding material',
    body: `
      <p class="lede"><b>Rapid prototyping</b> makes a physical model straight from a CAD file, in hours rather than the weeks of tooling a production part needs. <b>3D printing</b> (additive manufacturing) builds the part up layer by layer.</p>
      <p>The CAD model is exported (for example as an STL mesh) and <b>sliced</b> into thin horizontal layers. In <b>fused deposition modeling</b> (FDM), the most common, a nozzle melts plastic filament (PLA, ABS, PETG) and draws each layer’s outline and infill; the bed or the nozzle then moves up one layer. <b>Stereolithography</b> (SLA) cures liquid resin with light for fine detail; <b>selective laser sintering</b> (SLS) fuses powder and needs no supports.</p>
      <p><b>Example.</b> The stand printed solid in PLA, lying on its side so the ${M.WIDTH} mm width is the build height:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{layers} &= \frac{${M.WIDTH}\ \text{mm}}{${P.layer}\ \text{mm}} = ${P.layers}\\ V &= ${M.AREA}\ \text{mm}^2\times${M.WIDTH}\ \text{mm} = ${M.VOLUME}\ \text{mm}^3\\ t &= \frac{${M.VOLUME}}{${P.flow}\ \text{mm}^3/\text{s}} = ${P.time}\ \text{s} \approx ${f(P.time / 3600, 1)}\ \text{h}\end{aligned}`)}</div>
      <p>Its mass is ${M.VOLUME} mm<sup>3</sup> × ${M.PLA * 1000} g/cm<sup>3</sup> = ${f(M.MASS, 0)} g. Printing with a sparse infill instead of solid cuts both time and mass. Lying flat it needs no supports, but its layers then run across the arm, where layer bonds are weakest: orientation is a trade-off between time, supports, finish and strength.</p>
      <p>Strengths: complex shapes, no tooling, one-offs cheap. Limits: slow per part, visible layer lines, weaker than molded parts.</p>`,
    cam: { target: [ST.print, 1.6, 0], az: 24, el: 64, dist: 40 }, lit: 'nozzle', look: {}, scene: 'print',
    fig: 'Printing layer by layer',
  },
  {
    kicker: 'B2.2 · IB Design Technology', title: 'Laser cutting', sub: 'rapid prototyping from sheet',
    body: `
      <p class="lede">A <b>laser cutter</b> follows a 2D vector drawing (for example a DXF or SVG file) with a focused beam that melts, burns or vaporizes a narrow line through sheet material: acrylic, plywood, MDF, card, fabric. It is <b>subtractive</b>: the part is cut out of the sheet.</p>
      <p>Lines can be <b>cut</b> right through, <b>scored</b> or <b>engraved</b> at lower power. Flat parts are joined into 3D forms with tabs and slots, finger joints, or living hinges (a pattern of cuts that lets the sheet bend).</p>
      <p>The beam removes a narrow strip, the <b>kerf</b>, here about ${L.kerf} mm. For parts that must fit tightly, the drawing’s lines are offset by half the kerf, ${L.kerf / 2} mm, so the part comes out at its true size.</p>
      <p><b>Example.</b> One side plate’s outline is ${f(M.PERIM, 0)} mm long. At ${L.speed} mm/s through ${L.sheet} mm acrylic:</p>
      <div class="eq">${tex(String.raw`t = \frac{${f(M.PERIM, 1)}\ \text{mm}}{${L.speed}\ \text{mm/s}} = ${f(L.time, 1)}\ \text{s}`)}</div>
      <p>Strengths: fast, precise and cheap for flat parts; acrylic edges come out polished. Limits: flat sheet only, some materials give toxic fumes (PVC must never be cut), and thick or reflective metals need industrial machines.</p>`,
    cam: { target: [ST.laser, 0.8, 0], az: 20, el: 52, dist: 40 }, lit: 'laser', look: {}, scene: 'laser',
    fig: 'Cutting a side plate',
  },
  {
    kicker: 'B2.2 · IB Design Technology', title: 'User testing and trials', sub: 'real people, real tasks',
    body: `
      <p class="lede">A prototype is only proved when the people it is for use it. <b>User testing</b> asks representative users to do set tasks with a prototype while the designer observes and measures.</p>
      <p>Typical measures: whether each user completes the task (<b>success rate</b>), how long it takes, how many errors are made, and how satisfied users are (a rating scale or interview afterwards). Users “think aloud” as they go so the designer hears why. A <b>user trial</b> goes further: users take the product into its real context, for days or weeks, and report how it fits their lives. <b>Performance tests</b> without users (a drop test, a load test) and <b>expert appraisal</b> check what users cannot.</p>
      <p><b>Example.</b> Six users (hypothetical) set up the stand with a phone in a thick case. Times: ${M.TRIAL.map(([n, t]) => `${n} ${t === null ? 'gave up' : `${t} s`}`).join(', ')}. Success rate ${M.DONE.length}/${M.TRIAL.length} = ${f(M.SUCCESS, 0)}%; mean time of those who succeeded (${M.DONE.map(t => t[1]).join(' + ')})/${M.DONE.length} = ${f(M.MEANT, 1)} s. P6 gave up because the thick case would not drop past the lip: the same fault the specification test found, now confirmed by a user.</p>
      <p>Testing on people is ethical only with informed consent, the right to stop, anonymity in the results, and no risk of harm.</p>`,
    cam: { target: [ST.testing, 4.6, 0], az: 0, el: 6, dist: 56 }, lit: 'times', look: {}, scene: 'testing',
    fig: 'Six users test the stand',
  },
];

export const PLATES = {
  stand: { text: 'The phone stand: a base, a sloping arm and a lip, extruded 70 mm wide.', facts: () => [['arm angle', `${f(M.ARM.angle, 1)}°`], ['height', `${M.HEIGHT} mm`], ['footprint', `${M.SIDE[1][0]} × ${M.WIDTH} mm`]] },
  phone: { text: 'A phone, leaning on the arm with its bottom against the lip.', facts: () => [['size', `${M.PHONE.len} × ${M.PHONE.wide} × ${M.PHONE.t} mm`]] },
  sketch: { text: 'A sketch: the profile in pencil. The lowest fidelity, and the fastest.', facts: () => [['fidelity', 'low']] },
  mockup: { text: 'A card mock-up: two card sides and three card strips. Size and proportion can be judged with a real phone.', facts: () => [['fidelity', 'low']] },
  foam: { text: 'A foam model: the true form, carved, with no detail.', facts: () => [['fidelity', 'medium']] },
  printed: { text: 'A 3D print in PLA: the real geometry and nearly the real material.', facts: () => [['fidelity', 'high']] },
  fidmark: { text: 'The prototype in focus, low to high fidelity.', facts: s => [['now', ['sketch', 'card mock-up', 'foam model', '3D print'][M.cycle(s, 'fidelity', 4).k]]] },
  appearance: { text: 'An appearance model: painted and finished like the product, with a dummy phone. It does not work.', facts: () => [] },
  functional: { text: 'A functional prototype in card: rough, but its arm moves so the angle can be tested.', facts: () => [] },
  hinge: { text: 'The arm, pinned at its foot so users can set any angle.', facts: s => [['angle', `${f(M.sweep(M.U(s, 'looks'), 50, 80), 0)}°`]] },
  fixed: { text: 'The fixed support: the arm’s root, modelled as rigid.', facts: () => [] },
  mesh: { text: `The arm meshed into ${F.n} elements, each shaded by its bending stress. Deflection drawn 12 times real.`, facts: () => [['max σ', `${f(F.sigma, 1)} MPa`], ['factor of safety', f(F.fos, 1)], ['tip deflection', `${f(F.defl, 2)} mm`]] },
  load: { text: 'The load: a hard tap on the top of the arm.', facts: () => [['F', `${F.F} N`], ['moment at root', `${r0(F.M)} N mm`]] },
  diamonds: { text: 'The double diamond: discover, define, develop, deliver.', facts: () => [] },
  ideas: { text: 'The team’s options: many while diverging, few while converging.', facts: s => { const x = M.smooth(0.04, 0.92, M.U(s, 'diamond')); return [['stage', ['Discover', 'Define', 'Develop', 'Deliver'][Math.min(3, Math.floor(x * 4))]]]; } },
  specstand: { text: 'The first design, as specified.', facts: () => [['angle', `${f(M.ARM.angle, 1)}°`], ['gap', `${M.GAP} mm`]] },
  testphone: { text: 'Phones from 6 mm to 13 mm thick are tried in turn. Past the gap’s limit the phone rides up on the lip.', facts: s => { const t = M.phoneT(M.U(s, 'spec')); return [['thickness', `${f(t, 1)} mm`], ['fits', t <= M.MAXT ? 'yes' : 'no']]; } },
  gap: { text: 'The gap along the base between the arm and the lip.', facts: () => [['gap', `${M.GAP} mm`], ['thickest phone', `${f(M.MAXT, 1)} mm`]] },
  ...Object.fromEntries(M.CRIT.map(([c, w], i) => [`crit_${c}`, { text: `${c[0].toUpperCase() + c.slice(1)}, weighted ×${w}: each concept’s score out of 5 times the weight.`, facts: () => M.CONCEPTS.map(([n, , sc]) => [n, `${sc[i]} × ${w} = ${sc[i] * w}`]) }])),
  winner: { text: 'The concept with the highest weighted total.', facts: () => M.CONCEPTS.map(([n], j) => [n, `${M.TOTALS[j]} / ${M.MAXTOTAL}`]) },
  solid: { text: 'The stand, inside an imaginary glass box.', facts: () => [] },
  planes: { text: 'Three planes of the glass box: front, horizontal and end.', facts: () => [] },
  views: { text: 'Each view is the object squashed flat along one direction: front view, plan and end view (first-angle).', facts: () => [] },
  sideL: { text: 'A side plate, laser-cut from acrylic.', facts: () => [['material', `${M.LASER.sheet} mm acrylic`], ['quantity', '2']] },
  sideR: { text: 'The other side plate.', facts: () => [] },
  bars: { text: 'Three crossbars, pushed into holes in both side plates.', facts: () => [['quantity', '3']] },
  feet: { text: 'Rubber feet under the side plates.', facts: () => [['quantity', '4']] },
  centre: { text: 'Center lines: the paths the parts take back into place.', facts: () => [] },
  printer: { text: 'An FDM printer: a build plate and a gantry that carries the print head.', facts: () => [['layer height', `${P.layer} mm`]] },
  part: { text: `The stand printed on its side: ${P.layers} layers, ${M.SHOWN} of them drawn.`, facts: s => [['progress', `${r0(100 * M.smooth(0.03, 0.85, M.U(s, 'print')))}%`], ['volume', `${M.VOLUME} mm³`], ['time, solid', `${f(P.time / 3600, 1)} h`]] },
  nozzle: { text: 'The nozzle traces each layer’s outline, then fills it.', facts: () => [['flow', `${P.flow} mm³/s`]] },
  sheet: { text: 'A sheet of acrylic on the cutter’s bed.', facts: () => [['thickness', `${L.sheet} mm`]] },
  cut: { text: 'The cut line, and the side plate that comes out of the sheet.', facts: s => [['cut so far', `${r0(M.PERIM * M.smooth(0.04, 0.7, M.U(s, 'laser')))} of ${r0(M.PERIM)} mm`], ['kerf', `${L.kerf} mm`]] },
  laser: { text: 'The laser head and its beam, focused on the sheet’s surface.', facts: () => [['speed', `${L.speed} mm/s`], ['time', `${f(L.time, 1)} s`]] },
  users: { text: 'Six test users (hypothetical).', facts: () => [] },
  times: { text: 'Each user’s time to set the stand up. Red: gave up.', facts: () => [['success rate', `${f(M.SUCCESS, 0)}%`], ['mean time', `${f(M.MEANT, 1)} s`]] },
};
