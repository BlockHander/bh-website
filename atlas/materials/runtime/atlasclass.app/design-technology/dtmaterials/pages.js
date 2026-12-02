// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, D = M.DENS, R = M.ROD, C = M.CONC, S = M.STIFF, P = M.PAN, W = M.WIRE;
const cap = s => s[0].toUpperCase() + s.slice(1);
const [ST_T, AL_T, CF_T] = M.TUBES;
const strain = E => f(M.SIG / E, 2);

export const PAGES = [
  {
    kicker: 'Chapter 3', title: 'Materials', sub: 'properties, classes and selection',
    body: `
      <p class="lede">Every product is a choice of materials. A bicycle frame, a mug, a phone case and a shirt each use a material picked for what it has to do, what it costs and what happens to it afterward.</p>
      <p>Designers sort materials into a handful of <b>classes</b>: metals, polymers, ceramics, composites, timbers, textiles and smart materials. Within each class the members share a structure, and so share a family of properties.</p>
      <p>This chapter measures those properties the way a materials laboratory does: <b>density</b>, <b>strength</b>, <b>stiffness</b>, <b>toughness</b>, <b>hardness</b> and <b>conductivity</b>, each with a worked example. Then it uses them to <b>select</b> a material for a product, with a property chart that puts every class on one page, and weighs the result against cost, availability and sustainability.</p>`,
    cam: { target: [ST.classes, 1.4, 0], az: 0, el: 20, dist: 66 }, lit: 'classmark', look: {}, scene: 'classes',
    fig: 'Seven classes of material',
  },
  {
    kicker: 'A3.1 · IB Design Technology', title: 'Classes of material', sub: 'metals, polymers, ceramics, composites, timbers, textiles',
    body: `
      ${tbl(['class', 'examples', 'typical properties'], [
        ['<b>metals</b>', 'ferrous: mild steel, stainless steel, cast iron; non-ferrous: aluminum, copper, titanium; alloys such as brass', 'strong, stiff, tough, ductile; conduct heat and electricity'],
        ['<b>polymers</b>', 'thermoplastics: PP, PET, ABS, PLA, acrylic; thermosets: epoxy, melamine, polyester resin', 'light, cheap to mold, insulating; low stiffness'],
        ['<b>ceramics</b>', 'clay ware, glass, alumina, concrete', 'hard, stiff, heat-resistant; brittle; weak in tension'],
        ['<b>composites</b>', 'CFRP, GFRP, reinforced concrete, plywood', 'tailored: strong fibers carry load, the matrix holds them'],
        ['<b>timbers</b>', 'hardwoods (oak, beech), softwoods (pine), manufactured boards (MDF, plywood)', 'light, renewable; properties depend on the grain'],
        ['<b>textiles</b>', 'natural (cotton, wool, silk) and synthetic (polyester, nylon) fibers', 'flexible, light; woven or knitted into sheets'],
      ])}
      <p>The figure heats two polymers. A <b>thermoplastic</b> is made of long chains held to each other only by weak forces. Warmed from ${M.TEMP.room} °C toward ${M.TEMP.hot} °C, the chains slide past each other, the plastic softens, and it can be molded again and again, so it can be recycled. A <b>thermoset</b> sets as its chains are joined by strong cross-links; heat cannot undo them, so it stays rigid (until it chars) and cannot be remelted. That is why kettle handles and electrical fittings are thermosets.</p>`,
    cam: { target: [ST.plastics, 3, 0], az: 0, el: 12, dist: 58 }, lit: 'xlinks', look: {}, scene: 'plastics',
    fig: 'A thermoplastic and a thermoset, heated',
  },
  {
    kicker: 'A3.1 · IB Design Technology', title: 'Smart materials', sub: 'properties that respond to a stimulus',
    body: `
      <p class="lede">A <b>smart material</b> changes one of its properties in response to a change in its surroundings, such as temperature, light, stress or an electric field, and changes back when the stimulus goes.</p>
      ${tbl(['material', 'stimulus', 'response', 'used in'], [
        ['<b>shape-memory alloy</b> (nitinol)', 'temperature', 'returns to a trained shape', 'glasses frames, actuators, stents'],
        ['<b>thermochromic pigment</b>', 'temperature', 'changes color', 'kettles, baby spoons, mugs'],
        ['<b>photochromic</b>', 'UV light', 'darkens', 'lenses that tint in sunshine'],
        ['<b>piezoelectric</b>', 'stress', 'makes a voltage (and bends under one)', 'gas lighters, sensors, buzzers'],
        ['<b>electro- and magnetorheological fluids</b>', 'electric or magnetic field', 'thickens almost to a solid', 'dampers in car suspension'],
        ['<b>QTC</b> (quantum tunneling composite)', 'pressure', 'insulator becomes a conductor', 'touch switches'],
      ])}
      <p>In the figure a nitinol spring is squashed while cold and stays squashed when the load comes off. Heated past its <b>austenite finish</b> temperature, here about ${M.SMA.af} °C, its crystal structure changes back and it springs to its trained length, with real force: enough to drive a small actuator with no motor. The thermochromic tile beside it changes color over the same warming.</p>`,
    cam: { target: [ST.sma, 2, 0], az: 18, el: 14, dist: 42 }, lit: 'spring', look: {}, scene: 'sma',
    fig: 'A shape-memory spring and a thermochromic tile',
  },
  {
    kicker: 'A3.1 · IB Design Technology', title: 'Density and strength', sub: 'mass per volume; the stress a material can carry',
    body: `
      <p class="lede"><b>Density</b> is mass per unit volume. An aluminum block ${D.a} × ${D.b} × ${D.c} mm with a mass of ${D.m} g:</p>
      <div class="eq">${tex(String.raw`\rho = \frac{m}{V} = \frac{${D.m}\ \text{g}}{${D.V}\ \text{cm}^3} = ${f(D.rho, 1)}\ \text{g/cm}^3`)}</div>
      <p><b>Stress</b> is the force on each unit of a cross-section, σ = <i>F</i>/<i>A</i>, in N/mm² (= MPa). A ${R.d} mm aluminum rod pulled with ${R.F} N:</p>
      <div class="eq">${tex(String.raw`\sigma = \frac{F}{A} = \frac{${R.F}\ \text{N}}{\pi (${R.d}\ \text{mm})^2/4} = \frac{${R.F}}{${f(R.A, 1)}} = ${f(R.sigma, 1)}\ \text{MPa}`)}</div>
      <p>A material's <b>strength</b> is the stress it can take before it fails, and it can depend on the direction of the load. <b>Tensile strength</b> resists pulling; <b>compressive strength</b> resists squashing. Concrete is the classic case: it crushes at about ${C.comp} MPa but cracks at about ${C.tens} MPa in tension. In the figure, both ${C.d} mm specimens have the same ${r0(C.A)} mm² section; the bar in tension cracks at ${f(C.Ft, 1)} kN, while the cylinder carries ten times that, ${f(C.Fc, 1)} kN, before it crushes. So concrete beams are reinforced with steel bars where they are pulled.</p>`,
    cam: { target: [ST.strength - 2, 2.4, 0], az: 12, el: 14, dist: 60 }, lit: 'tensbar', look: {}, scene: 'strength',
    fig: 'Concrete in compression and in tension',
  },
  {
    kicker: 'A3.1 · IB Design Technology', title: 'Stiffness', sub: 'Young’s modulus, E = σ/ε',
    body: `
      <p class="lede"><b>Stiffness</b> is resistance to bending or stretching under load. It is measured by <b>Young’s modulus</b> <i>E</i>, the ratio of stress to <b>strain</b> while the material is still elastic (springs back when unloaded).</p>
      <p>Strain is the fractional change in length, ε = Δ<i>L</i>/<i>L</i>, with no units. A steel tie ${S.L} mm long stretches ${S.dL} mm under a stress of ${S.sigma} MPa:</p>
      <div class="eq">${tex(String.raw`\varepsilon = \frac{\Delta L}{L} = \frac{${S.dL}}{${S.L}} = ${S.eps}, \qquad E = \frac{\sigma}{\varepsilon} = \frac{${S.sigma}\ \text{MPa}}{${S.eps}} = ${r0(S.E * 1000)}\ \text{MPa} = ${S.E}\ \text{GPa}`)}</div>
      ${tbl(['material', '<i>E</i> (GPa)'], M.MODS.map(([n, e]) => [n, `${e}`]))}
      <p>In the figure three bars carry the same stress, rising to ${M.SIG} MPa. On a graph of σ against ε each material is a straight line whose slope is <i>E</i>: the steeper, the stiffer. At ${M.SIG} MPa steel has strained ${strain(200)} × 10⁻³, CFRP ${strain(110)} × 10⁻³ and aluminum ${strain(70)} × 10⁻³, nearly three times as much as steel. (The bars' stretch is drawn magnified.) <b>Elasticity</b> is this springing back; past the elastic limit a material deforms with <b>plasticity</b>, permanently.</p>`,
    cam: { target: [ST.stiff - 0.8, 2.4, 0], az: 0, el: 8, dist: 58 }, lit: 'e_steel', look: {}, scene: 'stiff',
    fig: 'Three materials under one stress',
  },
  {
    kicker: 'A3.1 · IB Design Technology', title: 'Toughness, ductility and hardness', sub: 'how materials fail',
    body: `
      <p class="lede"><b>Toughness</b> is the energy a material absorbs before it fractures: the area under its stress–strain curve. A tough material resists cracks and impacts; a <b>brittle</b> one snaps with little warning.</p>
      <p>The figure draws two curves (illustrative values). A <b>ductile</b> metal yields at ${M.DUCT.sy} MPa, work-hardens to ${M.DUCT.su} MPa and stretches to ${M.PCT_EL}% before it breaks; <b>ductility</b> is this ability to be drawn out (into wire, for example) without breaking, and is quoted as the percentage elongation. A ceramic breaks at ${M.BRIT.sf} MPa after a strain of only ${f(M.BRIT.ef * 1000, 2)} × 10⁻³. The ceramic is nearly as strong, but the areas under the curves are</p>
      <div class="eq">${tex(String.raw`\text{ductile: } \approx ${r0(M.TOUGH_D)}\ \text{MJ/m}^3, \qquad \text{brittle: } \tfrac12 (${M.BRIT.sf})(${f(M.BRIT.ef, 5)}) = ${f(M.TOUGH_B, 2)}\ \text{MJ/m}^3`)}</div>
      <p>so the metal is about ${r0(M.TOUGH_D / M.TOUGH_B)} times tougher. <b>Malleability</b> is the matching ability to be hammered or rolled into shape in compression.</p>
      <p><b>Hardness</b> is resistance to scratching, wear and indentation. It is tested by pressing a hard indenter in under a set load and measuring the dent:</p>
      ${tbl(['test', 'indenter; what is measured'], M.HARD.map(([t, d]) => [`<b>${t}</b>`, d]))}`,
    cam: { target: [ST.tough - 2, 2.2, 0], az: 8, el: 10, dist: 58 }, lit: 'toughness', look: {}, scene: 'tough',
    fig: 'Toughness as area; a hardness test',
  },
  {
    kicker: 'A3.1 · IB Design Technology', title: 'Thermal and electrical conductivity', sub: 'how well heat and current pass through',
    body: `
      <p class="lede"><b>Thermal conductivity</b> <i>k</i> measures how readily heat flows through a material; <b>electrical resistivity</b> ρ measures how strongly it opposes a current (its inverse is electrical conductivity).</p>
      ${tbl(['material', '<i>k</i> (W/m K)', 'resistivity (Ω m)'], M.COND.map(([n, k, , rho]) => [n, `${k}`, rho < 1 ? `${f(rho * 1e8, 1)} × 10⁻⁸` : `about 10¹²`]).concat(M.MORE_K.map(([n, k]) => [n, `${k}`, 'insulator'])))}
      <p>In the figure four 200 mm bars stand on one hot block. Heat reaches roughly 2√(α<i>t</i>) along each, where α is the thermal diffusivity. After ${M.HEAT_T} s it has crept ${M.COND.map(([n, , a]) => `${r0(M.front(a, M.HEAT_T) * 1000)} mm along the ${n}`).join(', ')}.</p>
      <p>The heat flowing through a pan base ${P.L * 1000} mm thick, ${P.A} m² in area, with ${P.dT} °C across it:</p>
      <div class="eq">${tex(String.raw`P = \frac{kA\Delta T}{L} = \frac{${P.k}\times${P.A}\times${P.dT}}{${P.L}} = ${r0(P.P)}\ \text{W}`)}</div>
      <p>and the resistance of ${W.L} m of copper wire of ${f(W.A * 1e6, 1)} mm² section, <i>R</i> = ρ<i>L</i>/<i>A</i>:</p>
      <div class="eq">${tex(String.raw`R = \frac{(1.7\times10^{-8})(${W.L})}{${f(W.A * 1e6, 1)}\times10^{-6}} = ${f(W.R, 3)}\ \Omega`)}</div>
      <p>So pans are metal and their handles polymer or timber; wires are copper sheathed in PVC.</p>`,
    cam: { target: [ST.conduct + 1, 1.8, 0], az: 0, el: 22, dist: 52 }, lit: 'fronts', look: {}, scene: 'conduct',
    fig: 'Heat spreading along four bars',
  },
  {
    kicker: 'B3.1 · IB Design Technology', title: 'Property charts', sub: 'every material on one page',
    body: `
      <p class="lede">An <b>Ashby chart</b> plots one property against another for every material at once, on log scales so that foams and steels both fit. Each family of materials fills a bubble, because each grade differs.</p>
      <p>The figure plots Young’s modulus against density. Metals sit top right (stiff and heavy), polymers in the middle, elastomers and foams bottom left. Timber has two bubbles: along the grain it is more than ten times stiffer than across it.</p>
      <p>On log scales, a line of slope 1 joins materials with equal <b>specific stiffness</b> <i>E</i>/ρ. The red guideline sweeps from <i>E</i>/ρ = ${M.GUIDE.lo} to ${M.GUIDE.hi}; every bubble that turns blue above it is stiffer for its weight than the line. Specific stiffness, at the middle of each bubble:</p>
      ${tbl(['material', '<i>E</i>/ρ (GPa per Mg/m³)'], [0, 1, 2, 4, 6, 9, 11].map(i => [M.ASHBY[i][0], f(M.specific(M.ASHBY[i]), 1)]))}
      <p>Steel, aluminum and titanium all come out near ${r0(M.specific(M.ASHBY[0]))}: weight for weight they are about equally stiff in tension. CFRP is more than twice as good, which is why it is used where every gram counts. Charts for strength, cost, embodied energy or conductivity are read the same way.</p>`,
    cam: { target: [ST.ashby, 1, 0], az: 0, el: 4, dist: 46 }, lit: 'guide', look: {}, scene: 'ashby',
    fig: 'Young’s modulus against density',
  },
  {
    kicker: 'B3.1 · IB Design Technology', title: 'Selecting a material', sub: 'a bicycle down tube',
    body: `
      <p class="lede">Material selection starts from what the part must do. A bicycle tube must be <b>stiff</b> (not flex under the rider) and <b>light</b>, and its diameter is fixed by the frame's design.</p>
      <p>For a thin-walled tube of diameter <i>D</i> and wall <i>t</i>, bending stiffness is proportional to <i>E t</i>. So for equal stiffness the wall must be thicker as <i>E</i> falls, <i>t</i> ∝ 1/<i>E</i>, and the mass, ρπ<i>DtL</i>, goes as ρ/<i>E</i>: the lightest tube is the material with the highest <i>E</i>/ρ, read straight off the chart.</p>
      <p>Taking a ${M.TUBE.D} mm, ${M.TUBE.L * 1000} mm tube with a ${M.TUBE.t0} mm steel wall as the reference:</p>
      ${tbl(['material', '<i>E</i> (GPa)', 'wall (mm)', 'mass (g)'], M.TUBES.map(T => [T.n, `${T.E}`, f(T.t, 2), f(T.m * 1000, 0)]))}
      <div class="eq">${tex(String.raw`m_\text{steel} = \rho\pi D t L = ${ST_T.rho}\times\pi\times${M.TUBE.D / 1000}\times${f(ST_T.t / 1000, 3)}\times${M.TUBE.L} = ${f(ST_T.m, 3)}\ \text{kg}`)}</div>
      <p>The three tubes bend exactly the same under the same load. Aluminum's wall is ${f(AL_T.t, 2)} mm but its mass, ${f(AL_T.m * 1000, 0)} g, is almost the same as steel's, as their equal <i>E</i>/ρ predicts. The CFRP tube is ${f(CF_T.m * 1000, 0)} g, ${r0(100 * (1 - CF_T.m / ST_T.m))}% lighter. (In practice aluminum tubes are made wider instead, which helps them.)</p>`,
    cam: { target: [ST.tubes - 2.6, 2.4, 0], az: 14, el: 10, dist: 58 }, lit: 'tube_CFRP', look: {}, scene: 'tubes',
    fig: 'Three tubes of equal stiffness',
  },
  {
    kicker: 'B3.1 · IB Design Technology', title: 'Cost, availability and sustainability', sub: 'the rest of the choice',
    body: `
      <p class="lede">Properties narrow the choice; the final decision weighs <b>cost</b>, <b>availability</b> and <b>sustainability</b> too.</p>
      <p>Per kilogram, CFRP is about ${CF_T.cost} times the price of steel and takes ${r0(CF_T.ee / ST_T.ee)} times the <b>embodied energy</b> (energy used to extract and process it). But a design uses tubes, not kilograms. Multiplying by each tube's mass (rough, typical values):</p>
      ${tbl(['tube', 'mass (g)', 'embodied energy (MJ)', 'price ($)'], M.TUBES.map(T => [T.n, f(T.m * 1000, 0), f(T.energy, 1), f(T.price, 2)]))}
      <p>The light CFRP tube now costs less energy than aluminum, though still more than steel, and its price stays far higher. A city bike might choose steel; a racing bike, CFRP.</p>
      <ul>
        <li><b>Cost</b>: the raw material, plus processing; a cheap material that is hard to shape can cost more in the end.</li>
        <li><b>Availability</b>: stock forms and sizes, supply from few countries (some metals are critical raw materials), lead times, minimum orders.</li>
        <li><b>Sustainability</b>: embodied energy and carbon, whether it is renewable or recyclable (steel and aluminum recycle well; thermosets and CFRP hardly at all), toxicity, and the product's life.</li>
        <li><b>Aesthetics and culture</b>: how it looks, feels and is perceived; what users trust.</li>
      </ul>`,
    cam: { target: [ST.impact, 1.2, 0], az: 0, el: 4, dist: 56 }, lit: 'pertube', look: {}, scene: 'impact',
    fig: 'Per kilogram and per tube',
  },
];

const cls = M.CLASSES.reduce((a, [n, sub, ex]) => ({ ...a, [n === 'smart materials' ? 'smart' : n]: { text: `${cap(n)}: ${sub}.`, facts: () => [['sample', ex]] } }), {});
export const PLATES = {
  ...cls,
  classmark: { text: 'A ring moves from one class to the next.', facts: s => [['class', M.CLASSES[M.cycle(s, 'classes', 7).k][0]]] },
  tplastic: { text: 'A thermoplastic: long chains held by weak forces. Heated, they slide past each other and the sample softens and sags.', facts: s => [['temperature', `${r0(M.tempAt(M.U(s, 'plastics')))} °C`]] },
  tset: { text: 'A thermoset: the same chains, cross-linked. Heated, they barely move.', facts: () => [['remoldable', 'no']] },
  xlinks: { text: 'Cross-links: strong covalent bonds formed as the resin cures. They are why a thermoset cannot be remelted.', facts: () => [] },
  hotplate: { text: 'Hot plates under both samples.', facts: s => [['temperature', `${r0(M.tempAt(M.U(s, 'plastics')))} °C`], ['range', `${M.TEMP.room}–${M.TEMP.hot} °C`]] },
  spring: { text: 'A nitinol spring: deformed when cold, it recovers its trained shape when heated past its transition.', facts: s => [['heat', `${r0(100 * M.smaAt(M.U(s, 'sma')).heat)}%`], ['A_f', `${M.SMA.af} °C`]] },
  press: { text: 'A load squashes the cold spring.', facts: () => [] },
  heater: { text: 'A heater under the spring.', facts: () => [] },
  thermo: { text: 'A thermochromic tile: its pigment changes color as it warms.', facts: () => [] },
  compcyl: { text: `A concrete cylinder, ${C.d} mm across, in compression.`, facts: s => [['load', `${r0(C.Fc * M.loadAt(M.U(s, 'strength')))} kN`], ['crushes at', `${f(C.Fc, 1)} kN`]] },
  platens: { text: 'The testing machine’s steel platens.', facts: () => [] },
  tensbar: { text: `A concrete bar of the same section in tension. It cracks at a tenth of the load.`, facts: () => [['cracks at', `${f(C.Ft, 1)} kN`], ['tensile strength', `${C.tens} MPa`]] },
  loads: { text: 'The loads: pushing on the cylinder, pulling on the bar.', facts: () => [['area', `${r0(C.A)} mm²`]] },
  block: { text: 'An aluminum block on a scale.', facts: () => [['volume', `${D.V} cm³`], ['mass', `${D.m} g`], ['density', `${f(D.rho, 1)} g/cm³`]] },
  ...Object.fromEntries(M.ELINES.map(([n, E]) => [`e_${n}`, { text: `${cap(n)}: its stress–strain line has slope E = ${E} GPa.`, facts: s => { const sg = M.sweep(M.U(s, 'stiff'), 0, M.SIG); return [['σ', `${r0(sg)} MPa`], ['ε', `${f(sg / E, 2)} × 10⁻³`]]; } }])),
  wall: { text: 'A rigid support holding the bars’ left ends.', facts: () => [] },
  ductile: { text: 'A ductile metal (illustrative): yield, work-hardening, necking, fracture.', facts: () => [['yield', `${M.DUCT.sy} MPa`], ['tensile strength', `${M.DUCT.su} MPa`], ['elongation', `${M.PCT_EL}%`]] },
  toughness: { text: 'The area under the curve: the energy absorbed per unit volume.', facts: () => [['ductile', `${r0(M.TOUGH_D)} MJ/m³`], ['brittle', `${f(M.TOUGH_B, 2)} MJ/m³`]] },
  brittle: { text: 'A brittle ceramic: a straight line to fracture.', facts: () => [['breaks at', `${M.BRIT.sf} MPa`], ['strain', `${f(M.BRIT.ef * 1000, 2)} × 10⁻³`]] },
  indenter: { text: 'A Vickers test: a diamond pyramid pressed in; the dent’s diagonals give the hardness.', facts: () => [] },
  hot: { text: 'A hot block heating one end of each bar.', facts: () => [] },
  fronts: { text: 'How far heat has reached along each bar, roughly 2√(αt).', facts: s => { const t = M.HEAT_T * M.smooth(0.02, 0.85, M.U(s, 'conduct')); return M.COND.map(([n, , a]) => [n, `${r0(Math.min(M.front(a, t) * 1000, 200))} mm`]); } },
  ...Object.fromEntries(M.COND.map(([n, k, a, rho], i) => [`bar_${i}`, { text: `A ${n} bar, 200 mm long.`, facts: () => [['k', `${k} W/m K`], ['α', `${f(a * 1e6, 2)} mm²/s`]] }])),
  bubbles: { text: 'Each family of materials as a bubble of its ranges of density and modulus.', facts: () => [] },
  beats: { text: 'Bubbles above the guideline: stiffer for their weight.', facts: s => { const c = M.guideAt(M.U(s, 'ashby')); return [['beat E/ρ = ' + f(c, 0), M.ASHBY.filter(r => M.specific(r) > c).map(r => r[0]).join(', ')]]; } },
  guide: { text: 'The guideline E/ρ = c, slope 1 on log scales.', facts: s => [['c', f(M.guideAt(M.U(s, 'ashby')), 0)]] },
  supports: { text: 'Supports under each tube’s ends.', facts: () => [['span', `${M.TUBE.L * 1000} mm`]] },
  tload: { text: 'The same load at the middle of each tube; each bends the same amount (drawn magnified).', facts: () => [] },
  ...Object.fromEntries(M.TUBES.map(T => [`tube_${T.n}`, { text: `A ${T.n} tube, ${M.TUBE.D} mm across.`, facts: () => [['E', `${T.E} GPa`], ['wall', `${f(T.t, 2)} mm`], ['mass', `${f(T.m * 1000, 0)} g`]] }])),
  massbars: { text: 'The mass of each tube.', facts: () => M.TUBES.map(T => [T.n, `${f(T.m * 1000, 0)} g`]) },
  perkg: { text: 'Embodied energy and price per kilogram (rough, typical values).', facts: () => M.TUBES.map(T => [T.n, `${T.ee} MJ/kg, $${f(T.cost, 1)}/kg`]) },
  pertube: { text: 'Per tube: per kilogram times the tube’s mass.', facts: () => M.TUBES.map(T => [T.n, `${f(T.energy, 1)} MJ, $${f(T.price, 2)}`]) },
};
