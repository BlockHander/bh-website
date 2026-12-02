// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the AP Art and Design CED's own words.
import * as M from './model.js';
import { ST } from './world.js';

const pc = M.pc;
// a quotation from the CED, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const fam = k => M.FAMILIES.find(f => f.key === k);
const famTable = `<table class="data"><tr><th>process</th><th>what it does</th></tr>${M.FAMILIES.map(f => `<tr><td>${f.name}</td><td>${f.verb}: ${f.what}</td></tr>`).join('')}</table>`;
const jointTable = `<table class="data"><tr><th>joint</th><th>what holds it</th><th>comes apart?</th></tr>${M.JOINTS.map(j => `<tr><td>${j.name}</td><td>${j.holds}</td><td>${j.apart === null ? 'depends' : j.apart ? 'yes' : 'no'}</td></tr>`).join('')}</table>`;
const handTable = `<table class="data"><tr><th>method</th><th>how</th></tr>${M.HAND.map(h => `<tr><td>${h.name}</td><td>${h.how}</td></tr>`).join('')}</table>`;
const fireTable = `<table class="data"><tr><th>stage</th><th>state of the clay</th></tr>${M.FIRE_STAGES.map(s => `<tr><td>${s.name}</td><td>${s.what}</td></tr>`).join('')}</table>`;
const f1 = x => x.toFixed(1), f2 = x => x.toFixed(2);

export const PAGES = [
  {
    kicker: 'Chapter 3', title: 'Materials and processes', sub: 'modeling, carving, casting and construction',
    body: `
      <p class="lede">Every 3-D work is made of something, made in some way, and made about something. The CED names those three components and uses them on every page of the portfolio.</p>
      ${q(`${M.EK.materials} ${M.EK.processes} ${M.EK.ideas}`, 'CED')}
      <p>In the figure, four benches make a form four different ways. Almost every sculptural process belongs to one of these families, or combines them:</p>
      ${famTable}
      <p>The portfolio accepts nearly any material: “Figurative or nonfigurative sculpture, architectural models, metal work, ceramics, glasswork, installation, performance, assemblage, and 3-D fabric/fiber arts are among the possibilities for submission.” This chapter goes bench by bench: what each process does to a material, what it lets a form do, and how to name it precisely in the written fields, where every Selected Works image asks for <b>materials</b> (${M.SW.materials} characters) and <b>processes</b> (${M.SW.processes}).</p>`,
    cam: { target: [ST.joints / 2 - 1, 1.6, 0], az: -50, el: 24, dist: 96 }, lit: 'cast', look: {}, scene: 'four',
    fig: 'Four ways to make a form',
  },
  {
    kicker: '3.1', title: 'Additive: modeling', sub: 'building a form up from soft material',
    body: `
      <p class="lede">An <b>additive</b> process makes a form by adding material: pressing on clay, building up wax, stacking, piling.</p>
      <p>In the figure, ${M.ADD.n} lumps of clay are pressed on one at a time, in rings from the foot up, and each is pushed a little flatter as it joins the mass. That is <b>modeling</b>: working a soft, plastic material by hand and with tools (loops, ribs, wooden modeling tools).</p>
      <ul>
        <li><b>Modeling materials</b>: water-based clay, oil-based (plasticine) clay, which never dries, wax, papier-mâché, plaster built up over a structure.</li>
        <li><b>Why choose it</b>: you can always add more, take some back, and change your mind. Modeling suits experimentation and revision: a form can be pushed, cut and rebuilt many times.</li>
        <li><b>What it leaves</b>: tool marks and fingerprints are actual texture. Keep them or smooth them on purpose.</li>
      </ul>
      <p>Modeling is often the first step of another process: a clay model can become the <b>positive</b> for a mold (see casting, below), or a maquette (a small study) for a large work in another material.</p>`,
    cam: { target: [ST.add, 1.6, 0], az: -14, el: 16, dist: 24 }, lit: 'lumps', look: {}, scene: 'add',
    fig: 'Built up, lump by lump',
  },
  {
    kicker: '3.2', title: 'Subtractive: carving', sub: 'removing material until the form is left',
    body: `
      <p class="lede">A <b>subtractive</b> process makes a form by taking material away: carving stone or wood, cutting foam, filing, grinding, sanding.</p>
      <p>In the figure, a block of ${M.BLOCK_N} cubes stands for the stone. The carver works from the outside in, and each chip (red) falls away. The form is what is left: ${M.KEPT} cubes. ${M.REMOVED} of ${M.BLOCK_N}, ${pc(M.REMOVED_SHARE)} of the block, ends up on the floor.</p>
      <ul>
        <li><b>Carving materials</b>: soapstone, alabaster, limestone, marble; wood; plaster blocks; foam; dense wax.</li>
        <li><b>It cannot be undone.</b> A cut is permanent, so carvers plan: drawings on every face of the block, a model to copy from, roughing out the big masses before any detail.</li>
        <li><b>The block limits the form.</b> A form can be no bigger than the block, and thin parts that stick out break easily, so carved work tends toward compact mass.</li>
        <li><b>Machines carve too</b>: a CNC router or mill removes material along a computer path. It is still subtractive.</li>
      </ul>
      <p>Compare the two benches: modeling suits revision, carving rewards planning. Either can show practice, experimentation and revision in a Sustained Investigation; carving shows it in tests on scrap blocks and in drawings before the cut.</p>`,
    cam: { target: [ST.carve, 1.6, 0], az: -14, el: 16, dist: 26 }, lit: 'chips', look: {}, scene: 'carve',
    fig: 'Everything that is not the form',
  },
  {
    kicker: '3.3', title: 'Construction and assembly', sub: 'joining parts: slot, tab, lap, pin, glue, weld',
    body: `
      <p class="lede"><b>Construction</b> makes a form from separate parts joined together: cardboard planes, wood, wire, sheet metal, found things. How the parts join is part of the work: <b>connection</b> is one of the 3-D principles the CED lists.</p>
      <p>In the figure, six joints close and open on one bench. Red marks what does the joining.</p>
      ${jointTable}
      <ul>
        <li><b>Interlocking joints</b> (slot, tab) need no fasteners or glue, so planes can be assembled flat and taken apart again. Cardboard and laser-cut sheets often use them.</li>
        <li><b>Fastened joints</b> (pins, dowels, rivets, screws, bolts) can hold moving parts: in the figure, the upper bar can still swing on its pin.</li>
        <li><b>Bonded joints</b> (glue, welding, soldering) are permanent. Welding melts metal so the two parts fuse into one; it needs training and supervision.</li>
      </ul>
      <p>A joint can be hidden or shown. Exposed bolts, stitched seams or a visible weld bead are choices a viewer reads, and worth naming in the processes field.</p>`,
    cam: { target: [ST.joints, 0.9, 0], az: -10, el: 30, dist: 40 }, lit: 'slot', look: {}, scene: 'joints',
    fig: 'Six ways to join two parts',
  },
  {
    kicker: '3.4', title: 'Casting and molds', sub: 'positive, negative, pour, cast',
    body: `
      <p class="lede"><b>Casting</b> copies a form in a new material: a mold is made around an original, and a liquid poured into it sets in the original’s shape.</p>
      <p>In the figure, a clay <b>positive</b> (the original) stands on the table. Two mold halves (blue) form around it: the mold is the <b>negative</b>, a hollow in the shape of the form. The mold opens, the original comes out and stands aside, and the mold closes again on its empty hollow. Liquid material is poured in (red), sets, and the mold opens on the <b>cast</b>.</p>
      <ul>
        <li><b>Mold materials</b>: plaster, silicone rubber, alginate; for metal, heat-resistant investment or sand.</li>
        <li><b>Casting materials</b>: plaster, concrete, resin, wax, slip (liquid clay), and metals such as bronze and aluminum, poured molten in a foundry.</li>
        <li><b>A two-part mold</b> lets a form with curves come out without breaking the mold; forms with deep undercuts need more parts or a flexible mold.</li>
        <li><b>One mold, many casts</b>: a reusable mold makes an edition of copies, or a set of repeated units to assemble.</li>
        <li><b>Lost-wax casting</b>: a wax positive is covered in investment, the wax is melted out, and molten metal fills the space it left.</li>
      </ul>
      <p>Casting turns one material into another: the idea can live in that change (a soft thing cast hard, an object cast in ice that melts).</p>`,
    cam: { target: [ST.cast - 1.6, 2.2, 0.6], az: -8, el: 14, dist: 40 }, lit: 'cast', look: {}, scene: 'cast',
    fig: 'Positive, negative, cast',
  },
  {
    kicker: '3.5', title: 'Armature and structure', sub: 'what holds mass up',
    body: `
      <p class="lede">An <b>armature</b> is an inner skeleton, usually wire, rod or wood on a base, that holds a soft material up while you model it.</p>
      <p>In the figure, wire (red) rises from the base, branching out where the form will reach, and clay (drawn see-through) is pressed over it until the wire is buried. Without the wire, those reaching arms would sag or break off under their own weight.</p>
      <ul>
        <li><b>Mass needs support.</b> A soft material can hold only a short reach on its own; an armature lets a form extend, lean or balance on a narrow point.</li>
        <li><b>Armature materials</b>: aluminum armature wire (soft, easy to bend), steel rod, wood, chicken wire, crumpled newspaper or foil to bulk out the inside and save material.</li>
        <li><b>Clay that will be fired</b> cannot keep a metal armature inside: build it hollow, or build on a removable armature and take it out before the clay dries.</li>
        <li><b>Structure without an armature</b>: a form can stand by its own shape: folds and ribs stiffen a plane, a wide base lowers the center of mass, triangles keep a frame from racking.</li>
      </ul>
      <p>Structure is a 3-D skill in itself: the CED’s elements include <b>mass</b> and <b>occupied/unoccupied space</b>, and a form that reaches into space is a structural problem you solve.</p>`,
    cam: { target: [ST.armature, 2.2, 0], az: -16, el: 12, dist: 26 }, lit: 'armature', look: {}, scene: 'armature',
    fig: 'A skeleton for the clay',
  },
  {
    kicker: '3.6', title: 'Ceramics: building with clay', sub: 'pinch, coil, slab and wheel',
    body: `
      <p class="lede">Ceramics shapes clay and then fires it to make it permanent. Four ways to build a form:</p>
      ${handTable}
      <p>In the figure, ${M.COIL.n} coils are stacked on a banding wheel, widening and then narrowing to shape the pot, and then smoothed into one wall, inside and out. A coil wall can also be left unsmoothed, showing the coils as texture and rhythm.</p>
      <ul>
        <li><b>Joining clay to clay</b>: score both surfaces (scratch them) and add slip (clay thinned with water), then press together. Joins that are not scored and slipped tend to crack as the clay dries.</li>
        <li><b>Leather-hard</b>: partly dried clay, firm enough to hold its shape and still able to be carved, trimmed and joined.</li>
        <li><b>Wedging</b> kneads clay to an even consistency and works out air pockets before building.</li>
        <li><b>Even walls</b>: thick and thin parts dry and fire at different rates, so a solid lump is hollowed out to an even thickness before firing.</li>
      </ul>
      <p>Ceramics combines processes: a thrown form can be cut, altered, carved, slab-built onto, or assembled with others.</p>`,
    cam: { target: [ST.coil, 2.3, 0], az: -12, el: 20, dist: 26 }, lit: 'coils', look: {}, scene: 'coil',
    fig: 'A coil pot',
  },
  {
    kicker: '3.7', title: 'Ceramics: drying, firing and shrinkage', sub: 'greenware, bisque, glaze; every length shrinks',
    body: `
      <p class="lede">Clay shrinks as it dries and again as it fires, so a piece comes out of the kiln smaller than you made it.</p>
      ${fireTable}
      <p>In the figure, one pot goes through all four stages beside a faint outline of its size as made. It shrinks by <b>${pc(M.SHRINK)}</b> in every direction. ${pc(M.SHRINK)} is a typical total for a stoneware clay: each clay body has its own figure, which the supplier lists, and it varies with the clay and how hot it is fired.</p>
      <ul>
        <li><b>Every length</b> is multiplied by 1 − ${M.SHRINK} = ${M.LIN}: a pot made ${M.POT.h} in tall comes out ${f1(M.POT_FIRED)} in.</li>
        <li><b>Volume</b> scales as the cube: ${M.LIN}<sup>3</sup> = ${f2(M.VOL)}, so the pot holds about ${pc(M.VOL_LOSS)} less.</li>
        <li><b>To hit a size</b>, divide: to finish at ${M.TARGET} in, make it ${M.TARGET} ÷ ${M.LIN} = ${f2(M.MAKE_AT)} in tall wet. (Not ${M.TARGET} × ${1 + M.SHRINK}, which gives ${f1(M.TARGET * (1 + M.SHRINK))} in wet and a pot under ${M.TARGET} in fired.)</li>
      </ul>
      <p>A size in the portfolio (height × width × depth, in inches) is the finished piece’s, after firing.</p>`,
    cam: { target: [ST.fire, 2.0, 0], az: -10, el: 12, dist: 26 }, lit: 'pot', look: {}, scene: 'fire',
    fig: 'Every length shrinks',
  },
  {
    kicker: '3.8', title: 'Fiber and soft sculpture', sub: 'weaving, knotting, stitching, stuffing',
    body: `
      <p class="lede">Fiber processes build form from thread, yarn, cloth, rope, paper or felt, materials that are flexible and can hang, drape, fold and stretch.</p>
      <p>In the figure, a frame loom holds ${M.WEAVE.warp} <b>warp</b> threads taut (blue). The <b>weft</b> (red) crosses them row by row, over one and under the next, and each new row goes under where the last went over, which locks the cloth together. ${M.WEAVE.rows} rows make a strip of weaving.</p>
      <ul>
        <li><b>Fiber processes</b>: weaving, knotting and macramé, knitting and crochet, felting, coiling and basketry, stitching, quilting, dyeing.</li>
        <li><b>Soft sculpture</b> sews fabric into a form and fills it (stuffing, foam, sand). Its form changes with how it is hung, piled or handled.</li>
        <li><b>Elements fiber makes visible</b>: actual <b>texture</b>, <b>layer</b>, <b>opacity and transparency</b> (an open weave lets light through), <b>line</b> in space (a thread is a line), and <b>time</b> when it moves or sags.</li>
      </ul>
      <p>The CED lists “3-D fabric/fiber arts” among the possible submissions. Gravity is the fiber artist’s armature: how a soft form hangs is a decision, so photograph it the way you meant it to hang.</p>`,
    cam: { target: [ST.fiber, 2.9, 0], az: -10, el: 8, dist: 30 }, lit: 'weft', look: {}, scene: 'fiber',
    fig: 'Over, under',
  },
  {
    kicker: '3.9', title: 'Found objects and assemblage', sub: 'everyday things made into a work',
    body: `
      <p class="lede">An <b>assemblage</b> is a 3-D work built from found objects: things not made as art, collected and joined into a new form.</p>
      ${q('Investigating materials, processes, and ideas beyond those traditionally used to make art and design can expand possibilities for thinking and making. Researching materials, processes, and ideas that diverse thinkers and makers use can inform artists’ and designers’ selections.', 'CED')}
      <p>In the figure, ${M.FOUND.length} objects lie scattered on the floor (a crate slat, a tin can, a lid, a ball, a pipe offcut, a funnel, a rubber ring). One by one they rise onto the plinth and stack into one form, and red wire binds the joins.</p>
      <ul>
        <li><b>A found object brings meaning with it</b>: what it was for, where it came from, how worn it is. That history becomes part of the idea.</li>
        <li><b>Transformation is the point.</b> Choosing, cutting, combining, joining, painting and placing turn objects into a work; the processes field should say what you did to them.</li>
        <li><b>Someone else’s work is not a found object.</b> Any use of preexisting photographs, images or works must be credited and “[e]xtend beyond mere duplication and demonstrate your observable transformation of materials, processes, and ideas through practice, experimentation, and revision.”</li>
      </ul>`,
    cam: { target: [ST.found, 1.8, 0], az: -10, el: 16, dist: 38 }, lit: 'objects', look: {}, scene: 'found',
    fig: 'Found, then assembled',
  },
  {
    kicker: '3.10', title: 'Digital fabrication', sub: '3-D printing, laser cutting, and the Digital Tools field',
    body: `
      <p class="lede">Digital fabrication makes a physical form from a computer file. It can be additive (a 3-D printer) or subtractive (a laser cutter, a CNC router).</p>
      <p>In the figure, a printer’s nozzle (blue) traces each layer’s outline in melted plastic, and the form rises one layer at a time. At a common layer height of ${M.PRINT.layer} mm, a print ${M.PRINT.h} mm tall takes ${M.PRINT.h} ÷ ${M.PRINT.layer} = ${M.LAYERS} layers; at ${M.PRINT.fine} mm, ${M.LAYERS_FINE}: finer layers show less stepping, but the print takes longer. The figure draws ${M.PRINT.drawn} slices, each standing for ${M.PER_DRAWN} layers.</p>
      <ul>
        <li><b>3-D printing</b> (here, filament printing) melts plastic such as PLA and builds layers; the layer lines are a texture you can keep, sand off or paint over.</li>
        <li><b>Laser cutting</b> cuts flat sheets (cardboard, plywood, acrylic) along drawn lines; the parts are then assembled, often with slot and tab joints.</li>
        <li><b>The file is not the work.</b> The portfolio scores what you made and photographed: the modeling decisions, the tests, the assembly, the finish.</li>
      </ul>
      <p>Every image has a <b>Digital Tools</b> field (${M.SW.digital} characters, in both sections): name the software and machines, and what you did with them (“modeled in CAD software; printed in PLA at ${M.PRINT.layer} mm layers; sanded and painted by hand”). Under the rubric’s terminology, AI is not a material: “AI tools may support ideation or research, but are not considered materials or processes for scoring purposes.”</p>`,
    cam: { target: [ST.print, 1.8, 0], az: -12, el: 18, dist: 24 }, lit: 'layers', look: {}, scene: 'print',
    fig: 'Layer by layer',
  },
  {
    kicker: '3.11', title: 'Inherent and interpreted attributes', sub: 'what a material is, and what it means',
    body: `
      <p class="lede">Choosing a material is choosing two things at once: its physical properties and its associations.</p>
      ${q('Selecting materials, processes, and ideas to investigate may be intentional, based on experiences, interests, and availability of materials and tools. Selection can be spontaneous, open to experimentation and discovery, or strategic, focused on a question, hypothesis, or goal. Artists and designers consider inherent (observable, physical) and interpreted (determined by context, including personal and cultural perspectives of the artist/designer and viewers) attributes.', 'CED')}
      <p>In the figure, one weathered beam (red) moves from a stack of timber to a plinth with a label card. Its <b>inherent</b> attributes travel with it: ${M.INHERENT.join(', ')}. What changes is how it is read (blue): lumber in the stack, a sculpture on the plinth. Context changed the <b>interpreted</b> attributes.</p>
      <ul>
        <li><b>Inherent</b> (observable, physical): weight, hardness, flexibility, transparency, color, surface, how it takes a cut or a weld.</li>
        <li><b>Interpreted</b> (determined by context): what the material is associated with, its history, its cost, what it means in a culture or to a viewer. Steel can read as industry, gold as wealth, a child’s blanket as comfort.</li>
      </ul>
      ${q('Selecting one component to investigate can lead to questions about other components. For example, selecting a material to investigate can lead to questions about processes: how can the material be used? and ideas: what concepts and connotations are associated with the material?', 'CED')}`,
    cam: { target: [ST.attr, 1.8, 0], az: -8, el: 12, dist: 38 }, lit: 'beam', look: {}, scene: 'attr',
    fig: 'The same beam, read two ways',
  },
  {
    kicker: '3.12', title: 'Unrelated, related, synthesized', sub: 'how materials, processes and ideas come together',
    body: `
      <p class="lede">The goal of both portfolio sections is <b>synthesis</b>: a work where the material, the process and the idea are one decision.</p>
      ${q('Materials, processes, and ideas used to make a work of art or design may be visually unrelated or disconnected within a work. They may be related or connected; or they may be synthesized. Synthesis of materials, processes, and ideas of works of art and design is demonstrated by visual evidence of integration or coalescence of these components.', 'CED')}
      <p>In the figure, the three components start apart on one base: a material (the cube), a process (the blue post), an idea (the red sphere). Unrelated, they just sit side by side. Related, lines connect them. Synthesized, they merge into one form, where none can be taken away without changing the others.</p>
      <p>The rubric’s terminology defines synthesis as “the integration of materials, processes, and ideas as demonstrated through intentional student decisions and manipulation into a unified result.” In the Selected Works rubric, criterion C runs:</p>
      <table class="data"><tr><th>score</th><th>visual relationships among materials, processes and ideas</th></tr>${M.RUBRIC_C.map((t, i) => `<tr><td>${i + 1}</td><td>${t}</td></tr>`).join('')}</table>
      <p>A hypothetical example: a work about drought made of clay that is left unfired and allowed to crack as it dries. The material (raw clay), the process (drying without firing) and the idea (drought) are one thing. The same idea carved in foam and painted brown is only related.</p>`,
    cam: { target: [ST.synth, 1.4, 0], az: -10, el: 14, dist: 30 }, lit: 'links', look: {}, scene: 'synth',
    fig: 'Three components, one form',
  },
  {
    kicker: '3.13', title: 'Naming materials and processes', sub: 'specific words, in the character limits; summary',
    body: `
      <p class="lede">The written fields are scored with the images, so the words have to match what the work shows.</p>
      <p>The CED: “When identifying materials, processes, and ideas of a work of art or design in writing, it is important to:”</p>
      <ul><li>“Begin by carefully and methodically observing the work of art or design”</li><li>“Consider which components are used, as well as why and how they are used”</li><li>“Use clear, concise words to provide essential information about materials, processes, and ideas”</li></ul>
      <table class="data"><tr><th>field (characters, with spaces)</th><th>Selected Works</th><th>Sustained Investigation</th></tr>
        <tr><td>Materials</td><td>${M.SW.materials}</td><td>${M.SI.materials}</td></tr><tr><td>Processes</td><td>${M.SW.processes}</td><td>${M.SI.processes}</td></tr>
        <tr><td>Digital Tools</td><td>${M.SW.digital}</td><td>${M.SI.digital}</td></tr><tr><td>Ideas visually evident</td><td>${M.SW.ideas}</td><td>(in the two prompts)</td></tr></table>
      <ul>
        <li><b>Specific beats general</b>: “reclaimed cedar fence boards, steel wire” says more than “wood”; “coil-built, scored and slipped, pit-fired” says more than “ceramics”.</li>
        <li><b>Name the family and the step</b>: modeled, carved, cast (and in what mold), constructed (with what joint), fired (how).</li>
      </ul>
      <p>The chapter in one line each: modeling <b>adds</b>, carving <b>removes</b>, casting <b>replaces</b>, construction <b>joins</b>. Armatures hold mass up; clay shrinks (${pc(M.SHRINK)} is a typical total); fiber hangs; found objects bring their history; digital tools go in their own field. Choose for inherent and interpreted attributes, and aim for a work where material, process and idea are synthesized.</p>`,
    cam: { target: [ST.joints / 2 - 1, 1.6, 0], az: -50, el: 26, dist: 98 }, lit: 'form', look: {}, scene: 'four',
    fig: 'Adds, removes, replaces, joins',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const J = k => M.JOINTS.find(j => j.key === k);
const jf = k => () => [['holds by', J(k).holds], ['comes apart', J(k).apart === null ? 'depends on the fixing' : J(k).apart ? 'yes' : 'no']];
export const PLATES = {
  addbase: { text: 'A modeling stand: a turntable, so the form can be worked from every side.', facts: () => [['process', fam('add').name]] },
  lumps: { text: 'Modeling, an additive process: soft material pressed on and worked by hand.', facts: s => [['lumps on', `${M.addCount(M.U(s, 'add'))} of ${M.ADD.n}`], ['can be revised', 'yes: add, remove, reshape']] },
  carvebase: { text: 'The carving bench.', facts: () => [['process', fam('carve').name]] },
  form: { text: 'The form: what the carver keeps. It was inside the block all along.', facts: () => [['kept', `${M.KEPT} of ${M.BLOCK_N} cubes`]] },
  block: { text: 'The block, before carving: the most the form can ever be.', facts: () => [['cubes', `${M.BLOCK_N} (${M.CARVE.nx} × ${M.CARVE.ny} × ${M.CARVE.nz})`]] },
  chips: { text: 'Subtractive: material removed, from the outside in. A cut cannot be undone.', facts: s => [['removed', `${M.carvedNow(M.U(s, 'carve'))} of ${M.REMOVED}`], ['share of the block', pc(M.REMOVED_SHARE)]] },
  castbase: { text: 'The casting table.', facts: () => [['process', fam('cast').name]] },
  positive: { text: 'The positive: the original form, here modeled in clay. The mold is made around it.', facts: () => [['also called', 'the original, the pattern']] },
  mold: { text: 'The mold, the negative: a hollow in the shape of the positive, in two halves so it can open.', facts: () => [['mold materials', 'plaster, silicone rubber, alginate']] },
  cast: { text: 'The cast: the positive again, in a new material.', facts: s => [['now', M.castStep(M.U(s, 'cast'))], ['casting materials', 'plaster, resin, concrete, wax, slip, metals']] },
  jointbase: { text: 'Six joints on one bench; red marks what does the joining.', facts: () => [['joints', M.JOINTS.map(j => j.name.toLowerCase()).join(', ')]] },
  slot: { text: 'Slot joint: two slits interlock, no glue.', facts: jf('slot') },
  tab: { text: 'Tab joint: a tongue goes through a slit and folds flat.', facts: jf('tab') },
  lap: { text: 'Lap joint: two parts overlap, and the overlap is fixed.', facts: jf('lap') },
  pin: { text: 'Pin joint: a dowel, rivet or bolt through both parts; it can let them pivot.', facts: jf('pin') },
  glue: { text: 'Glue joint: an adhesive layer bonds the faces.', facts: jf('glue') },
  weld: { text: 'Weld: metal melted at the seam so the parts fuse.', facts: jf('weld') },
  armbase: { text: 'The base the armature is fixed to.', facts: () => [['often', 'plywood with a pipe or post']] },
  armature: { text: 'The armature: a wire skeleton that holds the clay up where it reaches out.', facts: s => [['now', M.armStep(M.U(s, 'armature'))], ['materials', 'armature wire, rod, wood, foil, chicken wire']] },
  clay: { text: 'The clay, drawn see-through so the wire shows. Its mass is what the armature carries.', facts: () => [['lumps', `${M.ARM.lumps}`]] },
  bat: { text: 'A banding wheel: turned by hand to work all around the pot.', facts: () => [['not', 'a potter’s wheel; it does not throw']] },
  coils: { text: 'Coils: ropes of clay stacked, scored, slipped and joined.', facts: s => [['coils', `${M.coilCount(M.U(s, 'coil'))} of ${M.COIL.n}`]] },
  wall: { text: 'The coils smoothed into one wall, inside and out.', facts: () => [['methods', M.HAND.map(h => h.name.toLowerCase()).join(', ')]] },
  shelf: { text: 'The kiln shelf.', facts: () => [['firings', 'bisque, then glaze']] },
  pot: { text: 'One pot through four stages. Every length shrinks; the total here is a typical value, not a rule.', facts: s => { const st = M.FIRE_STAGES[M.fireStage(M.U(s, 'fire'))]; return [['stage', st.name], ['', st.what], ['made', `${M.POT.h} in`], ['fired', `${f1(M.POT_FIRED)} in (${pc(M.SHRINK)} smaller)`]]; } },
  ghost: { text: 'The pot’s outline as made, for comparison.', facts: () => [['volume after firing', `${pc(M.VOL)} of the original`]] },
  kiln: { text: 'The kiln, for the bisque and glaze firings.', facts: () => [['bisque', 'hard, porous'], ['glaze', 'glassy coat, final size']] },
  loom: { text: 'A frame loom: it holds the warp taut while the weft is woven.', facts: () => [['warp threads', `${M.WEAVE.warp}`]] },
  warp: { text: 'The warp: threads stretched lengthwise on the loom.', facts: () => [['threads', `${M.WEAVE.warp}`]] },
  weft: { text: 'The weft: crosses the warp, over one and under the next, alternating each row.', facts: s => [['rows', `${M.rowsNow(M.U(s, 'fiber'))} of ${M.WEAVE.rows}`]] },
  foundfloor: { text: 'The studio floor, where the objects were collected.', facts: () => [['objects', `${M.FOUND.length}`]] },
  foundplinth: { text: 'The plinth the assemblage is built on.', facts: () => [['', 'a base sets an object apart to be looked at']] },
  objects: { text: 'Found objects: everyday things, made for other purposes, chosen for their form and history.', facts: () => [['objects', M.FOUND.map(f => f.name.slice(2).toLowerCase()).join(', ')]] },
  binding: { text: 'Wire binding the joins: in an assemblage, how things are joined is part of what you made.', facts: () => [['joins', 'wire, bolts, glue, welds']] },
  bed: { text: 'The print bed: the first layer sticks to it.', facts: () => [['layer height', `${M.PRINT.layer} mm`]] },
  layers: { text: 'The printed layers, each a thin slice of the form traced by the nozzle.', facts: s => [['layer', `${M.printLayer(M.U(s, 'print'))} of ${M.LAYERS}`], ['each drawn slice', `${M.PER_DRAWN} layers`], ['at 0.1 mm', `${M.LAYERS_FINE} layers`]] },
  nozzle: { text: 'The nozzle: lays melted plastic along each layer’s path.', facts: () => [['material', 'plastic filament, e.g. PLA']] },
  attrfloor: { text: 'The floor: a timber yard on the left, a gallery on the right.', facts: () => [['context', 'changes'], ['the beam', 'does not']] },
  pile: { text: 'A stack of timber: here the beam reads as building material.', facts: () => [['read as', 'lumber']] },
  attrplinth: { text: 'A plinth and a label card: a context that tells a viewer to look.', facts: () => [['read as', 'a sculpture']] },
  beam: { text: 'One beam. Its inherent attributes are the same everywhere; its interpreted attributes change with context.', facts: s => [['inherent', M.INHERENT.join(', ')], ['now', M.attrPlace(M.U(s, 'attr'))]] },
  synthbase: { text: 'One work, with its three components.', facts: () => [['components', 'materials, processes, ideas']] },
  material: { text: 'Material: “physical substances that artists and designers use”.', facts: s => [['now', M.SYN[M.synStage(M.U(s, 'synth'))].name]] },
  process: { text: 'Process: “physical and conceptual activities … involved with making”.', facts: s => [['now', M.SYN[M.synStage(M.U(s, 'synth'))].name]] },
  idea: { text: 'Idea: “concepts used to make works of art and design”.', facts: s => [['now', M.SYN[M.synStage(M.U(s, 'synth'))].name]] },
  links: { text: 'Visible relationships among the components; synthesis integrates them into one result.', facts: s => { const k = M.synStage(M.U(s, 'synth')); return [['now', M.SYN[k].name], ['CED', M.SYN[k].text]]; } },
};
