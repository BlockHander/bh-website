// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, S = M.SHELF, R = M.ROD, Fo = M.FOS, Tr = M.TRUSS, St = M.STOOL, B = M.BEAM;
const cap = s => s[0].toUpperCase() + s.slice(1);
const [FLAT, EDGE, IB] = M.SECTIONS;
const thDeg = Tr.th * 180 / Math.PI;

export const PAGES = [
  {
    kicker: 'Chapter 5', title: 'Structures', sub: 'how products carry load',
    body: `
      <p class="lede">A shelf, a chair, a bicycle frame and a bottle are all structures: they carry loads to the ground without breaking or bending too far.</p>
      <p>This chapter follows a load through a structure. It sorts <b>loads</b> into static and dynamic, dead and live, and names the five <b>forces</b> they set up inside members. It measures what those forces do with <b>stress</b>, <b>strain</b> and <b>Young’s modulus</b>, and builds in a <b>factor of safety</b>.</p>
      <p>Then it looks at shape: <b>frame</b>, <b>shell</b> and <b>mass</b> structures, why <b>triangles</b> make frames rigid, how to find the forces in a simple <b>truss</b>, why an <b>I-section</b> beam is stiffer than a plank of the same weight, and how a designer chooses a structure for a product.</p>`,
    cam: { target: [ST.loads, 3, 0], az: 16, el: 16, dist: 46 }, lit: 'books', look: {}, scene: 'loads',
    fig: 'A shelf under load',
  },
  {
    kicker: 'A3.2 · IB Design Technology HL', title: 'Loads', sub: 'static and dynamic, dead and live',
    body: `
      <p class="lede">A <b>load</b> is a force that a structure has to carry. Loads are sorted two ways: by whether they change, and by where they come from.</p>
      ${tbl(['load', 'what it is', 'on this shelf'], [
        ['<b>static</b>', 'steady, or changing so slowly it can be treated as steady', 'the board, books standing on it'],
        ['<b>dynamic</b>', 'changes quickly: impacts, vibration, wind gusts, moving loads', 'a box dropped on it'],
        ['<b>dead</b>', 'the structure’s own weight and anything fixed to it: always there', `the board, ${S.m} kg`],
        ['<b>live</b>', 'loads that come and go: people, contents, snow, vehicles', `books, ${S.books} kg`],
      ])}
      <p>The ${S.L} m shelf weighs ${S.m} kg, a dead load of ${S.m} × ${M.G} = ${f(S.Wd, 1)} N. ${S.books} kg of books add a live load of ${f(S.Wl, 1)} N. With the books central, each bracket pushes up with half the total:</p>
      <div class="eq">${tex(String.raw`R = \frac{W_\text{dead} + W_\text{live}}{2} = \frac{${f(S.Wd, 1)} + ${f(S.Wl, 1)}}{2} = ${f(S.R, 1)}\ \text{N}`)}</div>
      <p>A load applied suddenly is dynamic: a ${S.box} kg box (${f(S.Wb, 1)} N) let go just as it touches the shelf bends it <b>twice</b> as far at first as the same box lowered gently, as if it weighed ${f(S.peak, 1)} N, before it rings down to its static value. Dropped from a height, it hits harder still. So designers multiply live loads by a dynamic factor.</p>`,
    cam: { target: [ST.loads, 3.2, 0], az: 0, el: 10, dist: 40 }, lit: 'dropbox', look: {}, scene: 'loads',
    fig: 'Dead, live and dynamic loads on a shelf',
  },
  {
    kicker: 'A3.2 · IB Design Technology HL', title: 'Forces in members', sub: 'tension, compression, shear, torsion, bending',
    body: `
      <p class="lede">Inside a structure, loads set up internal forces in each <b>member</b>. There are five kinds.</p>
      ${tbl(['force', 'what it does', 'examples'], M.FORCES.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
      <p>Members are often named by the force they carry: a <b>tie</b> is in tension, a <b>strut</b> in compression. Ties can be thin, even cables, because a pulled member cannot buckle; struts must be stocky or braced, because a slender member in compression bows sideways and <b>buckles</b> long before the material itself crushes.</p>
      <p><b>Bending</b> combines the first two. In the beam in the figure, the top face shortens in compression and the bottom face stretches in tension; halfway between, along the <b>neutral axis</b>, there is neither. That is why material far from the neutral axis does most of the work, a fact the I-section uses later in the chapter.</p>`,
    cam: { target: [ST.forces, 2.8, 0], az: 6, el: 10, dist: 52 }, lit: 'bending', look: {}, scene: 'forces',
    fig: 'The five forces',
  },
  {
    kicker: 'A3.2 · IB Design Technology HL', title: 'Stress, strain and stiffness', sub: 'σ = F/A, ε = ΔL/L, E = σ/ε',
    body: `
      <p class="lede">Two rods of the same material, one thick and one thin, carry the same load very differently. <b>Stress</b> takes the size away: it is the force on each square millimeter of section.</p>
      <p>A ${R.d} mm aluminum hanger rod, ${R.L / 1000} m long, carries ${R.F} N:</p>
      <div class="eq">${tex(String.raw`A = \frac{\pi d^2}{4} = \frac{\pi (${R.d})^2}{4} = ${f(R.A, 1)}\ \text{mm}^2, \qquad \sigma = \frac{F}{A} = \frac{${R.F}}{${f(R.A, 1)}} = ${f(R.sigma, 1)}\ \text{MPa}`)}</div>
      <p><b>Strain</b> is the stretch as a fraction of the length, ε = Δ<i>L</i>/<i>L</i>. While the material is elastic, stress and strain are proportional, and their ratio is <b>Young’s modulus</b> <i>E</i>, the material’s stiffness. For aluminum <i>E</i> ≈ ${R.E} GPa = ${R.E * 1000} MPa:</p>
      <div class="eq">${tex(String.raw`\varepsilon = \frac{\sigma}{E} = \frac{${f(R.sigma, 1)}}{${R.E * 1000}} = ${f(R.eps * 1000, 3)}\times10^{-3}, \qquad \Delta L = \varepsilon L = ${f(R.eps * 1000, 3)}\times10^{-3}\times${R.L} = ${f(R.dL, 2)}\ \text{mm}`)}</div>
      <p>On the graph the rod climbs a straight line of slope <i>E</i>. Its <b>yield strength</b>, about ${R.sy} MPa, is where the line ends: loaded past it, the rod would stay stretched when the load came off.</p>`,
    cam: { target: [ST.stress - 1.4, 4.2, 0], az: 0, el: 6, dist: 44 }, lit: 'rod', look: {}, scene: 'stress',
    fig: 'A hanger rod and its stress–strain line',
  },
  {
    kicker: 'A3.2 · IB Design Technology HL', title: 'Factor of safety', sub: 'designing well below failure',
    body: `
      <p class="lede">Real loads are bigger than expected, materials have flaws, and calculations simplify. So a structure is designed to fail only at several times its working load. The ratio is the <b>factor of safety</b>:</p>
      <div class="eq">${tex(String.raw`\text{FoS} = \frac{\text{failure stress}}{\text{working stress}} = \frac{\text{failure load}}{\text{working load}}`)}</div>
      <p>For the ${R.d} mm hanger rod, FoS = ${R.sy} ÷ ${f(R.sigma, 1)} = <b>${f(Fo.now, 2)}</b>. If the brief asks for a factor of ${Fo.need}, the working stress may be at most ${R.sy} ÷ ${Fo.need} = ${f(R.sy / Fo.need, 1)} MPa, so the rod needs</p>
      <div class="eq">${tex(String.raw`A \ge \frac{F \times \text{FoS}}{\sigma_y} = \frac{${R.F}\times${Fo.need}}{${R.sy}} = ${f(Fo.Areq, 1)}\ \text{mm}^2 \;\Rightarrow\; d \ge ${f(Fo.dreq, 2)}\ \text{mm}`)}</div>
      <p>The next stock size up is ${Fo.d2} mm: stress ${f(Fo.s2, 1)} MPa, FoS ${f(Fo.fos2, 2)}.</p>
      ${tbl(['use', 'typical factor of safety'], M.FOS_TYPICAL)}
      <p>A higher factor costs material, mass and money; a lower one needs better data, testing and quality control. Aircraft can use low factors because their loads and materials are tightly known and inspected.</p>`,
    cam: { target: [ST.fos - 1, 3.6, 0], az: 0, el: 6, dist: 40 }, lit: 'margin', look: {}, scene: 'fos',
    fig: 'Working stress against yield strength',
  },
  {
    kicker: 'B3.2 · IB Design Technology HL', title: 'Frame, shell and mass', sub: 'three ways to carry a load',
    body: `
      <p class="lede">Structures, natural and made, carry loads in one of three ways, and many products combine them.</p>
      ${tbl(['structure', 'how it carries load', 'examples'], M.KINDS.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
      <ul>
        <li><b>Frames</b> use little material: loads run along slender members to the joints. They are light and easy to make from stock tube, rod and section, but every joint must be designed.</li>
        <li><b>Shells</b> are thin and curved; the curve spreads a load through the whole skin, so a thin sheet becomes stiff. They suit molded and pressed products (bottles, helmets, car bodies) but are weak to a sharp point load and can buckle or dent.</li>
        <li><b>Mass</b> structures rely on their own weight to resist overturning and sliding. They are simple and durable but heavy, and use a lot of material.</li>
      </ul>
      <p>A car combines a shell body with a frame of sills and pillars; a monitor stand is a mass base under a frame arm.</p>`,
    cam: { target: [ST.kinds, 2.4, 0], az: 10, el: 16, dist: 56 }, lit: 'frame', look: {}, scene: 'kinds',
    fig: 'A frame, a shell and a mass',
  },
  {
    kicker: 'A3.2 · IB Design Technology HL', title: 'Triangulation', sub: 'why frames are made of triangles',
    body: `
      <p class="lede">A rectangle of members joined by pins is not a structure but a <b>mechanism</b>: pushed sideways, it leans over into a parallelogram (it <b>racks</b>), because its angles can change while every member keeps its length.</p>
      <p>A <b>triangle</b> cannot do that. Three sides of fixed length fix all three angles, so a triangle of pinned members is rigid. Adding one <b>diagonal</b> brace turns the square into two triangles, and the side load is now carried along the diagonal as a push or a pull instead of bending the joints.</p>
      <p>In the figure both frames take the same side load. The square leans over by up to ${M.RACK}°; the braced frame does not move.</p>
      <p>Triangulation is everywhere: the diamond of a bicycle frame (two triangles), the cross-bracing of a shelving unit or a scaffold, gate braces, roof trusses, the lattice of a crane. A rigid joint (welded or glued) can stop racking too, but it then has to resist bending, so it needs more material than a brace.</p>`,
    cam: { target: [ST.triang + 0.6, 2.8, 0], az: 0, el: 8, dist: 40 }, lit: 'diagonal', look: {}, scene: 'triang',
    fig: 'A square that racks and a braced one that cannot',
  },
  {
    kicker: 'A3.2 · IB Design Technology HL', title: 'A simple truss', sub: 'finding the forces in its members',
    body: `
      <p class="lede">A <b>truss</b> is a triangulated frame whose members carry only tension or compression. The forces in a simple one follow from the balance of forces at each joint.</p>
      <p>Two rafters ${f(Tr.raft, 1)} m long meet ${Tr.h} m above a tie ${Tr.L} m long, so each rafter rises at θ with tan θ = ${Tr.h} ÷ ${Tr.L / 2} (θ = ${f(thDeg, 1)}°, sin θ = ${f(Math.sin(Tr.th), 2)}, cos θ = ${f(Math.cos(Tr.th), 2)}). A load <i>P</i> = ${Tr.P} kN hangs from the apex.</p>
      <p>By symmetry each support pushes up with <i>P</i>/2 = ${f(Tr.R, 1)} kN. At a support joint, the rafter’s vertical part must balance that reaction:</p>
      <div class="eq">${tex(String.raw`F_\text{rafter}\sin\theta = \frac{P}{2} \;\Rightarrow\; F_\text{rafter} = \frac{${f(Tr.R, 1)}}{${f(Math.sin(Tr.th), 2)}} = ${f(Tr.Fr, 1)}\ \text{kN (compression)}`)}</div>
      <p>and its horizontal part is balanced by the tie:</p>
      <div class="eq">${tex(String.raw`F_\text{tie} = F_\text{rafter}\cos\theta = ${f(Tr.Fr, 1)}\times${f(Math.cos(Tr.th), 2)} = ${f(Tr.Ft, 1)}\ \text{kN (tension)}`)}</div>
      <p>The rafters push on the joints (arrows toward them); the tie pulls (arrows away). Each member force is bigger than the load’s share, ${f(Tr.Fr / Tr.R, 2)} times it here: the flatter the roof, the smaller sin θ and the bigger the forces. The tie could be a steel rod; the rafters, in compression, must resist buckling and are made deeper.</p>`,
    cam: { target: [ST.truss, 3, 0], az: 0, el: 6, dist: 34 }, lit: 'rafters', look: {}, scene: 'truss',
    fig: 'A two-rafter truss under load',
  },
  {
    kicker: 'B3.2 · IB Design Technology HL', title: 'Beams and I-sections', sub: 'the same material, shaped to be stiff',
    body: `
      <p class="lede">A beam carries loads across a gap by bending. How far it bends depends on its material (<i>E</i>), its span and its <b>shape of section</b>, measured by the <b>second moment of area</b> <i>I</i>.</p>
      <p><i>I</i> grows with the square of each bit of material’s distance from the neutral axis. Material near the top and bottom faces, where bending stress is greatest, counts most; material near the middle barely helps. For a rectangle <i>b</i> wide and <i>h</i> deep, <i>I</i> = <i>bh</i>³/12, so doubling the depth makes a beam eight times stiffer.</p>
      <p>The figure bends three aluminum beams, each with the same ${FLAT.area} mm² of section (so the same mass), over a ${B.L} mm span under ${B.F} N:</p>
      ${tbl(['section', '<i>I</i> (mm⁴)', 'stiffer than flat', 'deflection (mm)'], M.SECTIONS.map(s => [s.n, s.I.toLocaleString('en-US'), `${r0(s.ratio)}×`, f(s.d, 2)]))}
      <p>using δ = <i>FL</i>³/(48<i>EI</i>). Turning the plank on edge makes it ${r0(EDGE.ratio)} times stiffer; the I-section puts most of its area in two <b>flanges</b> far from the axis, joined by a thin <b>web</b>, and is ${r0(IB.ratio)} times stiffer still with no extra material. Box sections and tubes work the same way and also resist twisting, which is why frames use tube.</p>`,
    cam: { target: [ST.beams - 1, 3.3, 0], az: 20, el: 14, dist: 42 }, lit: 'ibeam', look: {}, scene: 'beams',
    fig: 'Three beams of one area',
  },
  {
    kicker: 'B3.2 · IB Design Technology HL', title: 'Choosing a structure', sub: 'a camping stool',
    body: `
      <p class="lede">Choosing a structure means matching how it carries load to what the product must do: the loads (and how they vary), mass, size, cost, the materials and processes available, and how the user handles it.</p>
      <p>A camping stool must hold an adult, be light to carry and pack small. A <b>frame</b> suits it: three aluminum tube legs, triangulated by the seat, with a <b>textile</b> seat that only ever carries tension. Three legs always stand firm on uneven ground.</p>
      <p>Check the legs for a ${St.m} kg user who sits down hard, doubling the load for a moment (a dynamic factor of ${St.dyn}). Each leg leans ${St.ang}° from vertical:</p>
      <div class="eq">${tex(String.raw`F_\text{leg} = \frac{${St.dyn}\times${St.m}\times${M.G}}{${St.legs}\cos ${St.ang}^\circ} = ${r0(St.leg)}\ \text{N}, \qquad \sigma = \frac{${r0(St.leg)}}{${f(St.A, 1)}\ \text{mm}^2} = ${f(St.sigma, 1)}\ \text{MPa}`)}</div>
      <p>for a ${St.D} mm tube with a ${St.t} mm wall. Against aluminum’s ${R.sy} MPa that is a factor of safety of about ${r0(St.fos)} in crushing; the real limit is buckling of the slender legs and the strength of the joints, which a prototype would be tested for.</p>
      <ul>
        <li><b>Frame</b>: light, packs flat, cheap from stock tube; joints need design.</li>
        <li><b>Shell</b>: a molded plastic stool, stackable and one part, but bulky to carry.</li>
        <li><b>Mass</b>: a solid log seat: stable and simple, far too heavy to carry.</li>
      </ul>`,
    cam: { target: [ST.choose, 3.6, 0], az: 24, el: 16, dist: 30 }, lit: 'legs', look: {}, scene: 'choose',
    fig: 'A tripod stool under a sitter',
  },
];

const load = s => { const a = M.shelfAt(M.U(s, 'loads')); return S.Wd + S.Wl * a.books + S.Wb * a.ring; };
export const PLATES = {
  shelf: { text: `The shelf board: ${S.L} m long, ${S.m} kg. Its weight is a dead load, spread along its length.`, facts: s => [['dead load', `${f(S.Wd, 1)} N`], ['total now', `${r0(load(s))} N`]] },
  brackets: { text: 'Two brackets carry the shelf to the wall and floor.', facts: s => [['each', `${r0(load(s) / 2)} N`]] },
  deadload: { text: 'Dead load: the structure’s own weight. It never changes.', facts: () => [['board', `${f(S.Wd, 1)} N`]] },
  books: { text: 'Live load: the books. They are put on and taken off.', facts: () => [['books', `${f(S.Wl, 1)} N`]] },
  dropbox: { text: 'A box dropped on is a dynamic load: the shelf overshoots to twice the static bend, then rings down.', facts: s => [['box', `${f(S.Wb, 1)} N`], ['peak', `${f(S.peak, 1)} N`], ['now', `${r0(S.Wb * M.shelfAt(M.U(s, 'loads')).ring)} N`]] },
  reactions: { text: 'The brackets push up with half the total load each.', facts: s => [['each', `${r0(load(s) / 2)} N`]] },
  ...Object.fromEntries(M.FORCES.map(([n, d, e]) => [n, { text: `${cap(n)} ${d}.`, facts: () => [['examples', e]] }])),
  rod: { text: `An aluminum hanger rod, ${R.d} mm across. Its stretch is drawn 200 times larger.`, facts: s => { const F = R.F * M.sweep(M.U(s, 'stress'), 0, 1), sg = F / R.A; return [['F', `${r0(F)} N`], ['σ', `${f(sg, 1)} MPa`], ['ΔL', `${f(sg / (R.E * 1000) * R.L, 2)} mm`]]; } },
  beamtop: { text: 'The beam the rod hangs from.', facts: () => [] },
  weight: { text: 'The load on the rod.', facts: () => [['maximum', `${R.F} N`]] },
  ssline: { text: 'Stress against strain: a straight line of slope E up to the yield strength.', facts: () => [['E', `${R.E} GPa`], ['yield', `${R.sy} MPa`]] },
  working: { text: 'Working stress, F/A, in each rod under the same load.', facts: () => [[`${R.d} mm`, `${f(R.sigma, 1)} MPa`], [`${Fo.d2} mm`, `${f(Fo.s2, 1)} MPa`]] },
  margin: { text: 'The margin between working stress and yield. FoS = yield ÷ working.', facts: () => [[`${R.d} mm`, `FoS ${f(Fo.now, 2)}`], [`${Fo.d2} mm`, `FoS ${f(Fo.fos2, 2)}`]] },
  yieldline: { text: 'The yield strength of 6061-T6 aluminum (typical).', facts: () => [['σ_y', `${R.sy} MPa`]] },
  need: { text: `The largest working stress that keeps a factor of safety of ${Fo.need}.`, facts: () => [['limit', `${f(R.sy / Fo.need, 1)} MPa`], ['smallest rod', `${f(Fo.dreq, 2)} mm`]] },
  sections: { text: 'The two rods end on. Area grows with the square of diameter.', facts: () => [[`${R.d} mm`, `${f(R.A, 1)} mm²`], [`${Fo.d2} mm`, `${f(Fo.A2, 1)} mm²`]] },
  ...Object.fromEntries(M.KINDS.map(([n, d, e]) => [n, { text: `A ${n} structure: ${d}.`, facts: () => [['examples', e]] }])),
  kload: { text: 'A load pressed on each structure in turn.', facts: s => [['on', M.KINDS[M.cycle(s, 'kinds', 3).k][0]]] },
  square: { text: 'Four members and four pin joints: it can change shape without any member changing length.', facts: s => [['lean', `${r0(M.RACK * M.sweep(M.U(s, 'triang'), 0, 1))}°`]] },
  braced: { text: 'The same square split into two triangles. It keeps its shape.', facts: () => [['lean', '0°']] },
  diagonal: { text: 'The diagonal brace: one member makes the frame rigid. Pushed this way it is a strut; pushed the other way, a tie.', facts: () => [] },
  push: { text: 'The same side load on both frames.', facts: () => [] },
  rafters: { text: 'The rafters carry the load down to the supports in compression.', facts: s => [['force', `${f(Tr.Fr * M.sweep(M.U(s, 'truss'), 0, 1), 1)} kN C`], ['at full load', `${f(Tr.Fr, 1)} kN`]] },
  tie: { text: 'The tie holds the feet of the rafters together, in tension.', facts: s => [['force', `${f(Tr.Ft * M.sweep(M.U(s, 'truss'), 0, 1), 1)} kN T`], ['at full load', `${f(Tr.Ft, 1)} kN`]] },
  supports: { text: 'A pin at one end and a roller at the other, so the truss can expand freely.', facts: s => [['each', `${f(Tr.R * M.sweep(M.U(s, 'truss'), 0, 1), 1)} kN`]] },
  apexload: { text: 'The load at the apex.', facts: s => [['P', `${f(Tr.P * M.sweep(M.U(s, 'truss'), 0, 1), 1)} kN`]] },
  ...Object.fromEntries(M.SECTIONS.map(x => [x.k, { text: `${cap(x.n)}: ${x.area} mm² of section.`, facts: () => [['I', `${x.I.toLocaleString('en-US')} mm⁴`], ['deflection', `${f(x.d, 2)} mm`]] }])),
  bsupports: { text: 'Supports under each end of each beam.', facts: () => [['span', `${B.L} mm`]] },
  bload: { text: 'The same load at the middle of each beam.', facts: () => [['F', `${B.F} N`]] },
  legs: { text: `Three aluminum tube legs, ${St.D} mm × ${St.t} mm, in compression.`, facts: s => [['per leg now', `${r0(St.W * M.sitAt(M.U(s, 'choose')) / St.legs / Math.cos(St.ang * Math.PI / 180))} N`], ['design', `${r0(St.leg)} N`]] },
  seat: { text: 'A textile seat in tension between the legs.', facts: () => [] },
  sitter: { text: `A ${St.m} kg sitter. Sitting down hard briefly doubles the load.`, facts: s => [['load now', `${r0(St.W * M.sitAt(M.U(s, 'choose')))} N`]] },
};
