// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, O = M.OBS, K = M.KET, C = M.CAN, F = M.FLOW, D = M.DIS, Fz = M.FAST, L = M.LCA, E = M.ECO;
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: 'Chapter 4', title: 'Sustainable design', sub: 'responsibility, the circular economy and life cycles',
    body: `
      <p class="lede">Every product has a life: its materials are dug up or grown, it is made, shipped, used, and finally thrown away, reused or recycled. Most of what happens at each stage is fixed on the drawing board.</p>
      <p>This chapter starts with the <b>designer’s responsibility</b>: to users, to the people who make the product, and to the planet, including how long a product is meant to last and whether it can be repaired. Then come the strategies of <b>sustainable design</b> and the <b>circular economy</b>, which aim to keep products and materials in use instead of in landfill.</p>
      <p>Last, the tools for judging a design: <b>product analysis</b> against criteria, with real users, and, at HL, <b>life cycle assessment</b>, which adds up a product’s impacts from cradle to grave. One product runs through those pages: a drinks bottle.</p>`,
    cam: { target: [ST.life, 0.5, 0], az: 0, el: 34, dist: 62 }, lit: 'bottle', look: {}, scene: 'life',
    fig: 'A bottle’s life cycle',
  },
  {
    kicker: 'C1.1 · IB Design Technology', title: 'Responsibility of the designer', sub: 'ethics and planned obsolescence',
    body: `
      <p class="lede">A designer’s decisions reach far beyond the product: to the people who use it, the people who make it, and the environment it is made from and ends up in.</p>
      <p><b>Ethical design</b> means products that are safe and honest about what they do; that include people of different abilities, ages and cultures; that are made without exploiting workers; and that respect users’ privacy and data. Designers also choose whether to design at all: some briefs should be challenged.</p>
      <p><b>Planned obsolescence</b> is designing a product to have a limited useful life, so that it is replaced sooner. It takes several forms:</p>
      ${tbl(['kind', 'how it ends a product’s life'], [['<b>functional</b>', 'parts that wear out early, batteries that cannot be replaced'], ['<b>technological</b>', 'software updates that stop, new standards that old products cannot meet'], ['<b>perceived</b> (style)', 'fashion and marketing make a working product feel out of date']])}
      <p>It sells more products, but each one carries the impact of making it. In the figure, over ${O.years} years, a phone designed to last ${O.short} years is bought ${O.nShort} times and one designed to last ${O.long} years ${O.nLong} times. At about ${O.co2} kg CO₂e to make each (hypothetical), that is ${O.cShort} kg against ${O.cLong} kg: half the emissions from making phones, for the same use.</p>`,
    cam: { target: [ST.obsolete + 1.8, 1.0, 0], az: 0, el: 6, dist: 48 }, lit: 'short', look: {}, scene: 'obsolete',
    fig: 'Two phones over ten years',
  },
  {
    kicker: 'C1.1 · IB Design Technology', title: 'The right to repair', sub: 'products designed to be fixed',
    body: `
      <p class="lede">The <b>right to repair</b> is the idea that owners, and independent repairers, should be able to fix the products they buy, with access to parts, tools and information.</p>
      <p>Laws in the EU and in several US states now require some manufacturers to supply spare parts and repair manuals for a number of years. France has, since 2021, required many electronic products to show a <b>repairability index</b> out of 10, built from criteria such as these, each scored out of 10:</p>
      ${tbl(['criterion', 'phone A', 'phone B'], M.RCRIT.map((c, i) => [c, M.RSCORE.A[i], M.RSCORE.B[i]]).concat([['<b>index</b> (the mean)', `<b>${f(M.RIX.A, 1)}</b>`, `<b>${f(M.RIX.B, 1)}</b>`]]))}
      <div class="eq">${tex(String.raw`\text{A: } \frac{${M.RSCORE.A.join('+')}}{${M.RCRIT.length}} = ${f(M.RIX.A, 1)} \qquad \text{B: } \frac{${M.RSCORE.B.join('+')}}{${M.RCRIT.length}} = ${f(M.RIX.B, 1)}`)}</div>
      <p>(The phones and scores are hypothetical; the real index weights its criteria and subcriteria.) In the figure, phone A comes apart with four standard screws: the battery and screen can be swapped in minutes. Phone B’s screen and battery are glued; prying it open risks breaking the screen. Designing for repair means standard fasteners instead of adhesive, modular parts, spare parts that are sold, and published manuals.</p>`,
    cam: { target: [ST.repair, 1.4, 0], az: 0, el: 30, dist: 44 }, lit: 'phoneA', look: {}, scene: 'repair',
    fig: 'A screwed phone and a glued one',
  },
  {
    kicker: 'C2.1 · IB Design Technology', title: 'Design for sustainability', sub: 'the three pillars',
    body: `
      <p class="lede"><b>Sustainable development</b> meets the needs of the present without compromising the ability of future generations to meet theirs. A sustainable product does this in three ways at once.</p>
      ${tbl(['pillar', 'a designer asks'], [['<b>environmental</b>', 'How much material and energy does it use? What does it emit? What happens to it at the end?'], ['<b>social</b>', 'Is it safe and fair for the people who make, use and dispose of it? Does it serve their needs?'], ['<b>economic</b>', 'Can it be made and sold at a price that keeps the business, and its workers, going?']])}
      <p>A product that satisfies only one or two pillars is not sustainable: a cheap, recyclable product made by exploited workers fails the social test; an ethical, low-impact product nobody can afford fails the economic one. The figure slides the three together; sustainability is where they overlap. Businesses that report on all three speak of the <b>triple bottom line</b>: people, planet, profit.</p>
      <p><b>Eco-design</b> turns the environmental pillar into strategies applied at every stage of the life cycle: choose low-impact materials, use less of them, make production efficient, cut packaging and transport, reduce energy and consumables in use, make the product last, and plan its end of life.</p>`,
    cam: { target: [ST.pillars, 2.2, 0], az: 0, el: 0, dist: 46 }, lit: 'core', look: {}, scene: 'pillars',
    fig: 'Environmental, social, economic',
  },
  {
    kicker: 'C2.1 · IB Design Technology', title: 'Less material, longer life, less energy', sub: 'dematerialization, durability, energy in use',
    body: `
      <p class="lede"><b>Dematerialization</b> delivers the same function with less material. An aluminum drinks can that weighed about ${f(C.m0, 1)} g in the early 1970s (about ${C.then} to the pound) weighs about ${f(C.m1, 1)} g today (about ${C.now} to the pound): ${r0(C.cut)}% less metal for the same drink. Taken further, a product becomes a service: music streamed rather than discs, a car shared rather than owned.</p>
      <p><b>Durability</b> spreads the impact of making a product over more years of use. A product that lasts twice as long halves the impact of making it per year.</p>
      <p>For products that use energy, the <b>use</b> stage often matters most. A ${K.P / 1000} kW kettle heats water from ${K.t0} °C to ${K.t1} °C:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}Q_\text{full} &= mc\Delta T = ${K.full}\times${K.c}\times${K.dT} = ${r0(K.Qfull / 1000)}\ \text{kJ}\\ Q_\text{mug} &= ${K.cup}\times${K.c}\times${K.dT} = ${r0(K.Qcup / 1000)}\ \text{kJ}\end{aligned}`)}</div>
      <p>Boiling only what is needed saves ${f(K.save, 3)} kWh a time; at ${K.boils} boils a day that is about ${r0(K.year)} kWh a year from one kettle. In the figure the mug’s worth boils in ${r0(K.tCup)} s, the full kettle in ${r0(K.tFull)} s. Design can nudge the habit: a clear water gauge, a one-cup minimum mark, a kettle that heats only what is dispensed.</p>`,
    cam: { target: [ST.energy - 1.5, 2.6, 0], az: 0, el: 10, dist: 52 }, lit: 'ebars', look: {}, scene: 'energy',
    fig: 'A full kettle and one mug’s worth',
  },
  {
    kicker: 'C2.2 · IB Design Technology', title: 'The circular economy', sub: 'linear and circular',
    body: `
      <p class="lede">Most products follow a <b>linear economy</b>: take materials, make a product, use it, dispose of it. Each new product needs new material, and the old one becomes waste.</p>
      <p>A <b>circular economy</b> designs waste out. Its three principles, as set out by the Ellen MacArthur Foundation, are to eliminate waste and pollution, to circulate products and materials at their highest value, and to regenerate natural systems.</p>
      <p>In the figure, ${F.n} products are made one after another. In the line, each takes a fresh load of material and ends in landfill: ${F.n} loads in all. In the loop, ${r0(F.r * 100)}% of each product is recovered and made into the next:</p>
      <div class="eq">${tex(String.raw`\text{new material} = 1 + (${F.n} - 1)(1 - ${F.r}) = ${f(F.virgin, 2)}\ \text{loads}`)}</div>
      <p>a third of the linear figure, with ${f(F.n - F.virgin, 2)} loads kept out of landfill. Real recovery is never complete: materials are lost, degraded or contaminated, so a circular economy also needs products that use less to begin with and last longer.</p>`,
    cam: { target: [ST.flow + 0.5, 1.4, 0], az: 0, el: 6, dist: 54 }, lit: 'circular', look: {}, scene: 'flow',
    fig: 'Linear and circular',
  },
  {
    kicker: 'C2.2 · IB Design Technology', title: 'The butterfly diagram', sub: 'technical and biological cycles',
    body: `
      <p class="lede">The Ellen MacArthur Foundation’s <b>butterfly diagram</b> maps how materials flow in a circular economy. Down the middle runs the value chain, from materials to parts, products, services and users. The loops on either side are its wings.</p>
      <p>The <b>technical cycle</b> is for materials that are not used up: metals, plastics, electronics. Its loops, from the inside out:</p>
      ${tbl(['loop', 'what happens'], [['<b>maintain, repair</b>', 'the user keeps the product working'], ['<b>reuse, redistribute</b>', 'it passes to another user as it is'], ['<b>refurbish, remanufacture</b>', 'it is restored, or rebuilt from used parts to as-new'], ['<b>recycle</b>', 'it is broken down to its materials']])}
      <p>The innermost loop keeps the most value: repairing a product saves all the energy and labor in its parts, while recycling saves only the material, at the cost of reprocessing it. So designers aim for the tightest loop possible.</p>
      <p>The <b>biological cycle</b> is for materials that are consumed, such as food, cotton and timber. They <b>cascade</b> through uses of falling value (timber to chipboard to fuel), have biochemicals extracted, and return to the soil by composting or anaerobic digestion, which also makes biogas. Products that mix the two, such as cotton–polyester blends, belong to neither cycle.</p>`,
    cam: { target: [ST.butterfly, 1.5, 0], az: 0, el: 4, dist: 52 }, lit: 'inner', look: {}, scene: 'butterfly',
    fig: 'Technical and biological loops',
  },
  {
    kicker: 'C2.2 · IB Design Technology', title: 'Design for disassembly', sub: 'and remanufacture',
    body: `
      <p class="lede"><b>Design for disassembly</b> makes a product quick to take apart, so that it can be repaired, upgraded, remanufactured or sorted into pure materials for recycling.</p>
      <ul>
        <li>fewer parts, and fewer kinds of material;</li>
        <li>screws and snap-fits rather than adhesive, welds or rivets; standard fastener heads;</li>
        <li>modules that unplug: a battery on a connector, not soldered;</li>
        <li>materials marked with their type (such as the resin codes on plastics).</li>
      </ul>
      <p>In the figure, design A comes apart with ${D.A.screw} screws, ${D.A.snap} snap-fits and a plug-in connector. With times per fastener of ${Fz.screw} s, ${Fz.snap} s and ${Fz.plug} s (hypothetical), and ${Fz.glue} s for each glued joint that must be heated and pried:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}t_A &= ${D.A.screw}(${Fz.screw}) + ${D.A.snap}(${Fz.snap}) + ${D.A.plug}(${Fz.plug}) = ${D.tA}\ \text{s}\\ t_B &= ${D.B.screw}(${Fz.screw}) + ${D.B.glue}(${Fz.glue}) + ${D.B.plug}(${Fz.plug}) = ${D.tB}\ \text{s}\end{aligned}`)}</div>
      <p><b>Remanufacture</b> returns a used product to as-new condition, with a warranty: it is taken apart, cleaned, inspected, worn parts replaced, and rebuilt. Car engines and gearboxes, printer cartridges and office furniture are routinely remanufactured, using a fraction of the material and energy of a new one. It only pays if the product comes apart easily.</p>`,
    cam: { target: [ST.disasm + 1.5, 1.8, 0], az: 16, el: 18, dist: 46 }, lit: 'battery', look: {}, scene: 'disasm',
    fig: 'A product taken apart against the clock',
  },
  {
    kicker: 'C3.1 · IB Design Technology', title: 'Product analysis and evaluation', sub: 'criteria and user trials',
    body: `
      <p class="lede"><b>Product analysis</b> judges an existing product against a set of criteria: to learn from it, to compare it with rivals, or to evaluate a prototype against its specification.</p>
      <p>Typical criteria are function, ergonomics, aesthetics, durability, cost, materials and manufacture, safety and sustainability. Evidence comes from several methods: <b>user trials</b>, in which people use the product in its real setting and report on it; <b>performance tests</b> (drop tests, timed tasks, measurements); <b>expert appraisal</b>; and <b>benchmarking</b> against competing products.</p>
      <p>Here a panel of five users scored two bottles from 1 to 5 on six criteria (hypothetical). The figure plots the means:</p>
      ${tbl(['criterion', 'bottle X', 'bottle Y'], M.ACRIT.map((c, i) => [c, f(M.MEANS.X[i], 1), f(M.MEANS.Y[i], 1)]).concat([['<b>overall</b>', `<b>${f(M.OVERALL.X, 2)}</b>`, `<b>${f(M.OVERALL.Y, 2)}</b>`]]))}
      <p>X wins on function and looks; Y on ergonomics, durability and sustainability, and overall. A radar chart shows this shape at a glance. Evaluation should say how reliable the evidence is: five users are a small, perhaps unrepresentative sample; scores are subjective; and the criteria may deserve different weights.</p>`,
    cam: { target: [ST.analysis, 1.8, 0], az: 0, el: 0, dist: 46 }, lit: 'prodX', look: {}, scene: 'analysis',
    fig: 'Two bottles on six criteria',
  },
  {
    kicker: 'C3.2 · IB Design Technology HL', title: 'Life cycle assessment', sub: 'cradle to grave',
    body: `
      <p class="lede">A <b>life cycle assessment</b> (LCA) measures the environmental impacts of a product over its whole life, so that designs can be compared and their worst stages found.</p>
      <p>Standardized in ISO 14040, it has four phases: <b>goal and scope</b> (what is compared, and the <b>functional unit</b>, such as one drink carried); <b>inventory analysis</b> (every input of material and energy and every output of emissions and waste at each stage); <b>impact assessment</b> (what those flows do: global warming, acidification, resource depletion); and <b>interpretation</b>.</p>
      <p>The stages are raw materials, manufacture, distribution, use and end of life. A study that stops at the factory gate is <b>cradle to gate</b>; one to disposal is <b>cradle to grave</b>; one in which the materials become a new product is <b>cradle to cradle</b>.</p>
      <p>The figure builds the energy inventory of a ${M.PET.m * 1000} g single-use PET bottle (rough, typical values), stage by stage:</p>
      ${tbl(['stage', 'energy (MJ)'], M.STAGES.map((s, i) => [s, f(L.pet[i], 2)]).concat([['<b>total</b>', `<b>${f(L.petEach, 2)}</b>`]]))}
      <p>The raw material, ${M.PET.m * 1000} g at about ${M.PET.ee} MJ/kg, is ${r0(L.pet[0] / L.petEach * 100)}% of the total. So a lighter bottle, or recycled PET, attacks the biggest stage.</p>`,
    cam: { target: [ST.stages, 2.6, 0], az: 0, el: 12, dist: 54 }, lit: 'stagebars', look: {}, scene: 'stages',
    fig: 'A PET bottle’s energy, stage by stage',
  },
  {
    kicker: 'C3.2 · IB Design Technology HL', title: 'Comparing two bottles', sub: 'an LCA comparison',
    body: `
      <p class="lede">An LCA is most useful as a comparison. Here the functional unit is one fill of a 500 mL bottle, and the options are a new single-use PET bottle each time, or one reusable stainless-steel bottle washed after each use.</p>
      ${tbl(['stage', 'PET (MJ)', 'steel (MJ)'], M.STAGES.map((s, i) => [s, f(L.pet[i], 2), i === 3 ? `${f(L.steel[i], 2)} per use` : f(L.steel[i], 2)]))}
      <p>The steel bottle (${M.STEEL.m * 1000} g at about ${M.STEEL.ee} MJ/kg) starts ${f(L.steelFixed, 1)} MJ behind, then adds only ${L.steelUse} MJ a use for washing; PET adds ${f(L.petEach, 2)} MJ every use. They break even when</p>
      <div class="eq">${tex(String.raw`${f(L.steelFixed, 1)} + ${L.steelUse}n = ${f(L.petEach, 2)}n \;\Rightarrow\; n = \frac{${f(L.steelFixed, 1)}}{${f(L.petEach, 2)} - ${L.steelUse}} = ${f(L.even, 1)}`)}</div>
      <p>so from the ${Math.ceil(L.even)}th use on, the steel bottle has used less energy. The answer depends on the assumptions (rough, typical values here): wash by hand in cold water and it breaks even sooner; lose it after ten uses and it never does. A good LCA states its assumptions and tests how sensitive the result is to them.</p>`,
    cam: { target: [ST.compare + 0.5, 2.0, 0], az: 0, el: 4, dist: 52 }, lit: 'even', look: {}, scene: 'compare',
    fig: 'Energy against number of uses',
  },
  {
    kicker: 'C3.2 · IB Design Technology HL', title: 'Eco-indicators', sub: 'one number for many impacts',
    body: `
      <p class="lede">A full LCA gives many separate impacts. An <b>eco-indicator</b> method weights them into a single score, so a designer can compare options quickly.</p>
      <p><b>Eco-indicator 99</b>, for example, models damage to human health, to ecosystems and to resources, weights the three, and gives scores in <b>millipoints</b> (mPt) per kilogram of material, per kilowatt-hour, per tonne-kilometer of transport. The designer multiplies each amount by its indicator and adds.</p>
      <p>With illustrative indicators of ${M.EI.pet} mPt/kg for PET and ${M.EI.steel} mPt/kg for stainless steel:</p>
      ${tbl(['stage', 'PET (mPt)', 'steel (mPt)'], M.STAGES.map((s, i) => [s, f(E.pet[i], 1), i === 3 ? `${f(E.steel[i], 1)} per use` : f(E.steel[i], 1)]).concat([['<b>to make and deliver</b>', `<b>${f(E.petEach, 1)}</b> per bottle`, `<b>${f(E.steelFixed, 1)}</b>`]]))}
      <div class="eq">${tex(String.raw`n = \frac{${f(E.steelFixed, 1)}}{${f(E.petEach, 1)} - ${E.steelUse}} = ${f(E.even, 1)}\ \text{uses}`)}</div>
      <p>The single score puts break-even at about ${r0(E.even)} uses, not ${r0(L.even)}: the single score counts steel’s material impacts for more than its energy alone suggests. Eco-indicators are quick and easy to compare, but the weighting is a value judgment, and one number hides which impacts drive it; they suit early design decisions better than final claims.</p>`,
    cam: { target: [ST.eco + 1, 2.0, 0], az: 0, el: 6, dist: 46 }, lit: 'ecobars', look: {}, scene: 'eco',
    fig: 'Eco-points as the uses mount',
  },
];

export const PLATES = {
  ring: { text: 'The life cycle: five stages, and back to the start if the bottle is recycled.', facts: () => [] },
  ...Object.fromEntries(M.STAGES.map((s, i) => [`st_${i}`, { text: `${cap(s)}.`, facts: () => [] }])),
  bottle: { text: 'A PET drinks bottle moving through its life.', facts: s => [['stage', M.STAGES[M.cycle(s, 'life', 5).k]]] },
  short: { text: `A phone designed to last ${O.short} years.`, facts: () => [['phones in 10 years', `${O.nShort}`], ['CO₂e to make them', `${O.cShort} kg`]] },
  long: { text: `A phone designed to last ${O.long} years.`, facts: () => [['phones in 10 years', `${O.nLong}`], ['CO₂e to make them', `${O.cLong} kg`]] },
  cursor: { text: 'The years passing.', facts: s => [['year', f(O.years * M.smooth(0.03, 0.85, M.U(s, 'obsolete')), 1)]] },
  phoneA: { text: 'Phone A: screen, board, battery and back come apart.', facts: () => [['repairability', `${f(M.RIX.A, 1)}/10`]] },
  phoneB: { text: 'Phone B: glued; the screen barely lifts.', facts: () => [['repairability', `${f(M.RIX.B, 1)}/10`]] },
  screws: { text: 'Four standard screws hold phone A together.', facts: () => [] },
  glue: { text: 'Adhesive around phone B’s screen.', facts: () => [] },
  pboard: { text: 'The three pillars of sustainability.', facts: () => [] },
  env: { text: 'Environmental: resources, energy, emissions, waste.', facts: () => [] },
  soc: { text: 'Social: health, safety, fair labor, communities.', facts: () => [] },
  econ: { text: 'Economic: cost, profit, jobs.', facts: () => [] },
  core: { text: 'Where all three overlap: sustainable design.', facts: () => [] },
  kfull: { text: `A kettle filled to ${K.full} L.`, facts: () => [['energy to boil', `${r0(K.Qfull / 1000)} kJ`], ['time', `${r0(K.tFull)} s`]] },
  kcup: { text: `A kettle with ${K.cup} L, one mug and the minimum.`, facts: () => [['energy to boil', `${r0(K.Qcup / 1000)} kJ`], ['time', `${r0(K.tCup)} s`]] },
  ebars: { text: 'Energy put into the water so far, Q = mcΔT.', facts: () => [['saved per boil', `${f(K.save, 3)} kWh`], ['a year', `${r0(K.year)} kWh`]] },
  linear: { text: 'Take, make, use, dispose.', facts: () => [['new material', `${F.n} loads for ${F.n} products`]] },
  landfill: { text: 'Landfill, growing with every product.', facts: () => [] },
  circular: { text: `A loop that recovers ${r0(F.r * 100)}% of each product.`, facts: () => [['new material', `${f(F.virgin, 2)} loads for ${F.n} products`]] },
  spine: { text: 'The value chain: materials, parts, product, service, user.', facts: () => [] },
  inner: { text: 'Maintain and repair: the tightest loop.', facts: () => [] },
  tech: { text: 'Technical loops: reuse, remanufacture, recycle.', facts: () => [] },
  bio: { text: 'Biological loops: cascades, biochemicals, compost and biogas.', facts: () => [] },
  housing: { text: 'The housing: a tray and a lid.', facts: () => [] },
  fixings: { text: 'The fixings, undone in order.', facts: () => [['screws', `${D.A.screw} × ${Fz.screw} s`], ['snap-fits', `${D.A.snap} × ${Fz.snap} s`], ['connector', `${D.A.plug} × ${Fz.plug} s`]] },
  battery: { text: 'The battery, the part most often replaced.', facts: () => [['out after', `${D.tA} s`]] },
  dbars: { text: 'Time to take out the battery.', facts: () => [['A', `${D.tA} s`], ['B (glued)', `${D.tB} s`]] },
  radar: { text: 'Six criteria, scored 1–5; rings at each score.', facts: () => [] },
  prodX: { text: 'Bottle X: mean panel scores.', facts: () => M.ACRIT.map((c, i) => [c, f(M.MEANS.X[i], 1)]) },
  prodY: { text: 'Bottle Y: mean panel scores.', facts: () => M.ACRIT.map((c, i) => [c, f(M.MEANS.Y[i], 1)]) },
  stations: { text: 'The five stages of the life cycle.', facts: () => [] },
  petbottle: { text: `A ${M.PET.m * 1000} g PET bottle.`, facts: () => [['material', `${M.PET.ee} MJ/kg`]] },
  stagebars: { text: 'Energy at each stage, MJ per bottle (rough, typical values).', facts: () => M.STAGES.map((s, i) => [s, f(L.pet[i], 2)]) },
  petline: { text: 'Single-use PET: a new bottle every use.', facts: () => [['per use', `${f(L.petEach, 2)} MJ`]] },
  steelline: { text: 'A reusable steel bottle, washed each use.', facts: () => [['to make and deliver', `${f(L.steelFixed, 1)} MJ`], ['per use', `${L.steelUse} MJ`]] },
  even: { text: 'The break-even number of uses.', facts: () => [['n', f(L.even, 1)]] },
  ecobars: { text: 'Eco-indicator points as uses mount (illustrative values).', facts: () => [['break-even', `${f(E.even, 1)} uses`]] },
};
