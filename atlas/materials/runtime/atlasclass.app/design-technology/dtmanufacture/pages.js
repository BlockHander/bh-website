// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, k = M.k, Tn = M.TURN, P = M.PRINT, I = M.INJ, G = M.GLUE, C = M.CNC, Co = M.COST, Tk = M.TAKT, D = M.DFA;
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: 'Chapter 8', title: 'Manufacture and production', sub: 'how designs become products',
    body: `
      <p class="lede">Every product is made by some combination of three things: cutting material away, adding it, or forming it into shape, and then joining the parts.</p>
      <p>This chapter looks at those <b>manufacturing techniques</b>: <b>wasting</b> (turning, milling, drilling), <b>addition</b> (3D printing), <b>forming</b> (casting, injection molding, vacuum forming, extrusion) and <b>joining</b>, and how <b>CNC</b> machines and <b>CAD/CAM</b> link a computer model to the machine.</p>
      <p>Then it turns to <b>production systems</b>: one-off, batch, mass and continuous production; how cost per unit falls with volume, with a computed <b>break-even</b>; <b>lean</b> production, <b>just-in-time</b> and <b>automation</b>. It ends with <b>design for manufacture</b>: designing a product so it is easy and cheap to make and assemble.</p>`,
    cam: { target: [ST.wasting, 2.6, 0], az: 24, el: 16, dist: 48 }, lit: 'tool', look: {}, scene: 'wasting',
    fig: 'A bar turned on a lathe',
  },
  {
    kicker: 'A4.1 · IB Design Technology HL', title: 'Wasting', sub: 'cutting material away',
    body: `
      <p class="lede"><b>Wasting</b> (subtractive) processes make a shape by removing material: sawing, drilling, <b>turning</b> on a lathe, <b>milling</b>, routing, laser cutting.</p>
      ${tbl(['process', 'how it cuts', 'makes'], [['<b>turning</b>', 'the work spins; a tool feeds along it', 'round parts: shafts, pins, knobs'], ['<b>milling</b>', 'a spinning multi-toothed cutter moves over fixed work', 'flat faces, slots, pockets'], ['<b>drilling</b>', 'a spinning drill bit plunges in', 'holes'], ['<b>laser cutting</b>', 'a focused beam melts or burns a line', 'flat profiles from sheet']])}
      <p>A ${Tn.D0} mm aluminum bar turned down to ${Tn.D1} mm along ${Tn.L} mm loses</p>
      <div class="eq">${tex(String.raw`V = \frac{\pi}{4}(${Tn.D0}^2 - ${Tn.D1}^2)\times${Tn.L} = ${k(Tn.Vcut)}\ \text{mm}^3`)}</div>
      <p>${r0(Tn.frac * 100)}% of that length of bar, as <b>swarf</b>. At ${Tn.n} rpm its surface passes the tool at π × ${Tn.D0 / 1000} m × ${Tn.n} = ${r0(Tn.v)} m/min, the cutting speed.</p>
      <p>Wasting is accurate, gives fine finishes and works on almost any solid material, from stock that is easy to buy. But it is slow for complex shapes and wastes material (metal swarf can at least be recycled).</p>`,
    cam: { target: [ST.wasting, 2.8, 0], az: 16, el: 12, dist: 40 }, lit: 'swarf', look: {}, scene: 'wasting',
    fig: 'Turning a bar down',
  },
  {
    kicker: 'A4.1 · IB Design Technology HL', title: 'Addition', sub: 'building up layer by layer',
    body: `
      <p class="lede"><b>Additive manufacturing</b> (3D printing) builds a part a thin layer at a time from a CAD model, putting material only where the part needs it.</p>
      ${tbl(['process', 'how it works', 'materials'], [['<b>FDM</b>', 'a heated nozzle extrudes a thread of plastic', 'PLA, ABS, PETG'], ['<b>SLA</b>', 'a laser or light cures liquid resin', 'photopolymer resins'], ['<b>SLS</b>', 'a laser fuses a bed of powder', 'nylon, metal powders']])}
      <p>Print time is set mainly by the number of layers. A part ${P.h} mm tall at ${P.layer} mm layers needs ${P.h} ÷ ${P.layer} = ${P.layers} layers; at about ${P.perLayer} s a layer</p>
      <div class="eq">${tex(String.raw`t = ${P.layers}\times${P.perLayer}\ \text{s} = ${k(P.layers * P.perLayer)}\ \text{s} = ${f(P.time, 1)}\ \text{h}`)}</div>
      <p>Halving the layer height doubles the time but smooths the steps on curved surfaces.</p>
      <p>Addition needs no tooling, so each part can differ: ideal for prototypes, one-offs and complex internal shapes that could not be cut or molded. It is slow per part, its layers make parts weaker across them, and finishes are rougher than machining or molding.</p>`,
    cam: { target: [ST.additive, 3.2, 0], az: 24, el: 18, dist: 38 }, lit: 'printed', look: {}, scene: 'additive',
    fig: 'A part printed layer by layer',
  },
  {
    kicker: 'A4.1 · IB Design Technology HL', title: 'Casting and molding', sub: 'liquid material set into shape',
    body: `
      <p class="lede"><b>Forming</b> processes shape material without removing any: they melt it and let it set in a mold, or soften it and press, blow or pull it into shape.</p>
      ${tbl(['process', 'how', 'examples'], M.PROCESSES.slice(0, 4).map(([n, h, e]) => [`<b>${n}</b>`, h, e]))}
      <p>The figure runs one <b>injection-molding</b> cycle: the mold clamps shut, the screw rams molten plastic in, the part cools and sets, the mold opens and pins eject the part. A ${I.cycle} s cycle with a ${I.cavities}-cavity mold makes</p>
      <div class="eq">${tex(String.raw`\frac{3600\ \text{s}}{${I.cycle}\ \text{s}}\times${I.cavities} = ${k(I.perHour)}\ \text{parts an hour}`)}</div>
      <p>The steel mold is precise and costly (thousands to hundreds of thousands of dollars), so injection molding only pays at high volumes; after that, parts are cheap, accurate, finished straight from the mold, and need no assembly of features such as clips and bosses.</p>`,
    cam: { target: [ST.molding - 3, 3, 0], az: 14, el: 12, dist: 50 }, lit: 'melt', look: {}, scene: 'molding',
    fig: 'An injection-molding cycle',
  },
  {
    kicker: 'A4.1 · IB Design Technology HL', title: 'Vacuum forming and extrusion', sub: 'sheets and profiles',
    body: `
      ${tbl(['process', 'how', 'examples'], M.PROCESSES.slice(4).map(([n, h, e]) => [`<b>${n}</b>`, h, e]))}
      <p><b>Vacuum forming</b>: a thermoplastic sheet (HIPS, PETG, acrylic) is clamped, heated until soft, and the <b>former</b> rises into it; air is sucked out beneath, pulling the sheet tight over it. Formers need <b>draft angles</b> (tapered sides) and rounded corners so the part can be lifted off, and deep shapes thin the sheet. Tooling is cheap (even wood or MDF), so it suits small batches of trays, packaging and covers.</p>
      <p><b>Extrusion</b> forces material through a shaped <b>die</b>, like toothpaste from a tube, making a long part with the same cross-section all along. Plastic pipe, window frames, aluminum sections and rubber seals are extruded, then cut to length. It is continuous: at ${M.EXT.speed} m a minute a line makes ${M.EXT.perHour} m an hour.</p>
      <p><b>Bending</b> and <b>pressing</b> also form sheet without heat (metals) or with it (line bending acrylic).</p>`,
    cam: { target: [ST.vacuum - 0.5, 3, 0], az: 18, el: 14, dist: 52 }, lit: 'sheet', look: {}, scene: 'vacuum',
    fig: 'Vacuum forming and extrusion',
  },
  {
    kicker: 'A4.1 · IB Design Technology HL', title: 'Joining', sub: 'permanent and temporary',
    body: `
      ${tbl(['method', 'type', 'notes'], M.JOINS.map(([n, t, d]) => [`<b>${n}</b>`, t, d]))}
      <p><b>Permanent</b> joints cannot be taken apart without damage; <b>temporary</b> ones can, for maintenance, upgrade or recycling at the end of the product’s life, which is why designers increasingly choose screws and clips over glue.</p>
      <p>An adhesive joint is designed so the glue works in <b>shear</b> over a large area. A lap joint with ${G.w} × ${G.l} mm of overlap and an epoxy good for about ${G.tau} MPa in shear holds</p>
      <div class="eq">${tex(String.raw`F = \tau A = ${G.tau}\ \text{N/mm}^2\times(${G.w}\times${G.l})\ \text{mm}^2 = ${k(G.F)}\ \text{N}`)}</div>
      <p>Doubling the overlap doubles it. Glue is weak in <b>peel</b>, so joints are shaped to avoid it.</p>`,
    cam: { target: [ST.joining, 2.4, 0], az: 16, el: 18, dist: 50 }, lit: 'glue', look: {}, scene: 'joining',
    fig: 'A rivet, a bolt and a glued joint',
  },
  {
    kicker: 'A4.1 · IB Design Technology HL', title: 'CNC and CAD/CAM', sub: 'from a model to a machine',
    body: `
      <p class="lede"><b>CAD</b> (computer-aided design) models the part. <b>CAM</b> (computer-aided manufacture) software turns the model into <b>toolpaths</b> and writes them as <b>G-code</b>, the numbered moves a <b>CNC</b> (computer numerical control) machine follows: routers, mills, lathes, laser cutters and 3D printers.</p>
      <p>A line such as <code>G01 X200 Y0 Z−2 F${C.feed}</code> means: move in a straight line to X = 200, Y = 0 mm, at a depth of 2 mm, at a feed of ${C.feed} mm a minute.</p>
      <p>The figure routes a ${C.w} × ${C.h} mm rectangle ${C.depth} mm deep in passes of ${C.step} mm. Each pass runs the ${C.per} mm perimeter:</p>
      <div class="eq">${tex(String.raw`t = \frac{${C.depth}}{${C.step}}\times\frac{${C.per}\ \text{mm}}{${C.feed}\ \text{mm/min}} = ${C.passes}\times${f(C.per / C.feed, 1)} = ${f(C.time, 1)}\ \text{min}`)}</div>
      <p>CNC is accurate and <b>repeatable</b>: the hundredth part matches the first. Programs can be edited and reused, one operator can run several machines, and complex shapes need no extra skill. The machines are expensive, and setting up and programming take time, so very short runs of simple parts may still be made by hand.</p>`,
    cam: { target: [ST.cnc, 1.6, 0], az: 18, el: 40, dist: 40 }, lit: 'groove', look: {}, scene: 'cnc',
    fig: 'A CNC router cutting in passes',
  },
  {
    kicker: 'B4.1 · IB Design Technology HL', title: 'Scales of production', sub: 'one-off, batch, mass, continuous',
    body: `
      ${tbl(['scale', 'what it is', 'examples'], M.SCALES.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
      <p>As the scale rises, the cost of each item falls, because the fixed costs of tools, machines and setting up are shared by more items; but the system becomes less flexible.</p>
      <ul>
        <li><b>One-off</b>: skilled labor, general-purpose tools, high cost per item, exactly what the client wants.</li>
        <li><b>Batch</b>: jigs, templates and molds make each batch quicker; the line is reset between batches, which costs downtime.</li>
        <li><b>Mass</b>: dedicated machines, production lines and semi-skilled or automated work; huge investment, very low cost per item.</li>
        <li><b>Continuous</b>: plants run nonstop, because stopping and restarting a furnace or a paper machine is so costly.</li>
      </ul>`,
    cam: { target: [ST.scales - 1, 3.6, 0], az: 0, el: 12, dist: 54 }, lit: 's_mass', look: {}, scene: 'scales',
    fig: 'Four scales of production',
  },
  {
    kicker: 'B4.1 · IB Design Technology HL', title: 'Cost and volume', sub: 'a break-even graph',
    body: `
      <p class="lede">Every process has <b>fixed costs</b> (tooling, setup) paid once, and <b>variable costs</b> (material, machine time, labor) paid for each part. The cost per part is</p>
      <div class="eq">${tex(String.raw`\text{cost per part} = \frac{\text{fixed cost}}{n} + \text{variable cost}`)}</div>
      <p>Take a plastic housing (hypothetical figures). <b>3D printing</b>: about $${Co.fdm[0]} to set up, $${Co.fdm[1]} a part. <b>Injection molding</b>: a $${k(Co.inj[0])} mold, then $${f(Co.inj[1], 2)} a part. At 100 parts they cost $${f(M.perUnit(Co.fdm, 100), 2)} and $${f(M.perUnit(Co.inj, 100), 2)} each; at 5,000, $${f(M.perUnit(Co.fdm, 5000), 2)} and $${f(M.perUnit(Co.inj, 5000), 2)}. They break even where the totals are equal:</p>
      <div class="eq">${tex(String.raw`${Co.fdm[0]} + ${Co.fdm[1]}n = ${Co.inj[0]} + ${Co.inj[1]}n \;\Rightarrow\; n = \frac{${Co.inj[0]} - ${Co.fdm[0]}}{${Co.fdm[1]} - ${Co.inj[1]}} \approx ${k(Co.n)}`)}</div>
      <p>at about $${f(Co.c, 2)} a part. Below about ${k(Co.n)} parts, printing is cheaper; above it, molding wins, and keeps getting cheaper as its mold cost is spread further. This is why prototypes and small batches are printed or machined, and mass-produced parts are molded.</p>`,
    cam: { target: [ST.breakeven, 4.6, 0], az: 0, el: 4, dist: 52 }, lit: 'beven', look: {}, scene: 'breakeven',
    fig: 'Cost per part against volume',
  },
  {
    kicker: 'B4.1 · IB Design Technology HL', title: 'Lean, JIT and automation', sub: 'making production efficient',
    body: `
      <p class="lede"><b>Lean production</b>, from the Toyota Production System, removes everything that adds cost without adding value. It names seven wastes: ${M.WASTES.join(', ')}.</p>
      <p><b>Just-in-time</b> (JIT) delivers parts as they are needed, not to a warehouse: little money is tied up in stock and faults are seen at once, but a late delivery stops the line. <b>Kanban</b> cards signal when more parts are needed. <b>Takt time</b> paces the line to demand:</p>
      <div class="eq">${tex(String.raw`\text{takt} = \frac{\text{time available}}{\text{units needed}} = \frac{${Tk.shift}\times3600\ \text{s}}{${Tk.demand}} = ${r0(Tk.t)}\ \text{s per unit}`)}</div>
      <p><b>Automation</b> uses machines and <b>robots</b> for work that is repetitive, precise, heavy or dangerous: welding car bodies, painting, palletizing. Robots work around the clock with consistent quality, but cost a lot to buy and program and replace some jobs; <b>cobots</b> work safely beside people. In the figure a robot picks each part from a conveyor that brings one just as it is needed, and places it on a pallet.</p>`,
    cam: { target: [ST.lean + 2.4, 2.4, -1.4], az: 30, el: 20, dist: 44 }, lit: 'robot', look: {}, scene: 'lean',
    fig: 'A robot picking and placing',
  },
  {
    kicker: 'C4.1 · IB Design Technology HL', title: 'Design for manufacture', sub: 'fewer parts, easier assembly',
    body: `
      <p class="lede"><b>Design for manufacture</b> (DfM) shapes a product so it is easy and cheap to make; <b>design for assembly</b> (DfA) so it is quick to put together. Most of a product’s cost is fixed by decisions made at the design stage.</p>
      <ul>
        <li><b>Reduce the part count</b>: combine parts; mold clips instead of adding screws.</li>
        <li><b>Design for process</b>: draft angles and even wall thickness for molding; standard hole sizes for drilling; shapes the chosen process can make.</li>
        <li><b>Design for materials</b>: standard stock sizes; fewer different materials, which also eases recycling.</li>
        <li><b>Design for assembly</b>: symmetric or clearly keyed parts that only fit one way, self-locating features, assembly from one direction (top-down).</li>
      </ul>
      <p>The enclosure in the figure (times are typical estimates) had ${D.nBefore} parts taking ${D.tBefore} s to assemble. Redesigned with molded snap hooks it has ${D.nAfter}, taking ${D.tAfter} s. Over ${k(D.units)} units a year that saves</p>
      <div class="eq">${tex(String.raw`\frac{(${D.tBefore} - ${D.tAfter})\ \text{s}\times${k(D.units)}}{3600} = ${k(D.hours)}\ \text{h} \approx \$${k(D.saving)}\ \text{at}\ \$${D.rate}/\text{h}`)}</div>
      <p>The snap fit costs a more complex mold, paid once. Design for disassembly asks the opposite question too: can it be taken apart for repair and recycling?</p>`,
    cam: { target: [ST.dfm, 1.2, 0], az: 16, el: 18, dist: 50 }, lit: 'after', look: {}, scene: 'dfm',
    fig: 'Eight parts redesigned as two',
  },
];

export const PLATES = {
  lathe: { text: 'A lathe: the chuck grips and spins the work.', facts: () => [['speed', `${Tn.n} rpm`], ['cutting speed', `${r0(Tn.v)} m/min`]] },
  bar: { text: `A ${Tn.D0} mm aluminum bar.`, facts: s => [['turned', `${r0(100 * M.cutAt(M.U(s, 'wasting')))}% of ${Tn.L} mm`]] },
  tool: { text: 'The cutting tool, fed along the spinning bar.', facts: () => [['depth of cut', `${(Tn.D0 - Tn.D1) / 2} mm`]] },
  swarf: { text: 'Swarf: the material cut away, as chips. Wasting’s waste.', facts: () => [['removed', `${k(Tn.Vcut)} mm³`], ['share', `${r0(Tn.frac * 100)}%`]] },
  printer: { text: 'An FDM 3D printer.', facts: () => [['layer', `${P.layer} mm`]] },
  nozzle: { text: 'The print head traces each layer.', facts: s => [['layer', `${r0(P.layers * M.printAt(M.U(s, 'additive')))} of ${P.layers}`]] },
  printed: { text: 'The part, built layer by layer.', facts: s => [['height', `${f(P.h * M.printAt(M.U(s, 'additive')), 1)} mm`], ['print time', `${f(P.time, 1)} h`]] },
  barrel: { text: 'The heated barrel and screw: melt and inject.', facts: () => [] },
  mold: { text: 'The steel mold: two halves.', facts: s => [['stage', M.stageAt(M.U(s, 'molding'))]] },
  melt: { text: 'The molding: molten plastic set in the cavity.', facts: () => [['cycle', `${I.cycle} s`], ['parts an hour', k(I.perHour)]] },
  ejector: { text: 'Ejector pins push the part out.', facts: () => [] },
  former: { text: 'The former, with drafted sides.', facts: () => [] },
  sheet: { text: 'The thermoplastic sheet: heated, then pulled over the former by vacuum.', facts: () => [] },
  heater: { text: 'The heater.', facts: () => [] },
  extrusion: { text: 'An extruded U-channel: one profile all along.', facts: () => [['speed', `${M.EXT.speed} m/min`], ['an hour', `${M.EXT.perHour} m`]] },
  rivet: { text: 'A rivet: a permanent joint.', facts: () => [] },
  bolt: { text: 'A nut and bolt: a temporary joint.', facts: () => [] },
  glue: { text: 'A glued lap joint, in shear.', facts: () => [['area', `${f(G.A, 1)} mm²`], ['strength', `${k(G.F)} N`]] },
  stock: { text: 'The stock, clamped to the bed.', facts: () => [] },
  groove: { text: 'The cut, deepened pass by pass.', facts: s => [['pass', `${Math.min(Math.floor(M.U(s, 'cnc') / 0.9 * C.passes), C.passes - 1) + 1} of ${C.passes}`], ['time', `${f(C.time, 1)} min`]] },
  spindle: { text: 'The spindle and cutter, moved by G-code.', facts: () => [['feed', `${C.feed} mm/min`]] },
  ...Object.fromEntries(M.SCALES.map(([n, d, e]) => [`s_${n}`, { text: `${cap(n)} production: ${d}.`, facts: () => [['examples', e]] }])),
  c_fdm: { text: '3D printing: low fixed cost, high cost per part.', facts: s => { const n = M.nAt(M.U(s, 'breakeven')); return [['parts', k(n)], ['each', `$${f(M.perUnit(Co.fdm, n), 2)}`]]; } },
  c_inj: { text: 'Injection molding: high fixed cost, low cost per part.', facts: s => { const n = M.nAt(M.U(s, 'breakeven')); return [['parts', k(n)], ['each', `$${f(M.perUnit(Co.inj, n), 2)}`]]; } },
  beven: { text: 'Break-even: both cost the same per part.', facts: () => [['parts', k(Co.n)], ['each', `$${f(Co.c, 2)}`]] },
  volume: { text: 'The volume being considered.', facts: s => [['parts', k(M.nAt(M.U(s, 'breakeven')))]] },
  robot: { text: 'An industrial robot arm.', facts: () => [['takt', `${r0(Tk.t)} s`]] },
  conveyor: { text: 'A conveyor delivering parts just in time.', facts: () => [] },
  pallet: { text: 'The pallet the robot loads.', facts: () => [] },
  before: { text: 'The original enclosure.', facts: () => D.before.map(([n, c, s]) => [`${c} × ${n}`, `${c * s} s`]) },
  after: { text: 'Redesigned for assembly: snap hooks molded into the base.', facts: () => [...D.after.map(([n, c, s]) => [`${c} × ${n}`, `${c * s} s`]), ['saving a year', `${k(D.hours)} h`]] },
};
