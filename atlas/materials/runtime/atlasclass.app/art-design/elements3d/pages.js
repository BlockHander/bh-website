// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the CED's own words (AP Art and Design Course and
// Exam Description, effective Fall 2026), with the spaces its text extraction lost put back.
import * as M from './model.js';
import { ST } from './world.js';

const { pc } = M;
const n0 = n => n.toLocaleString('en-US');
// a quotation from the CED, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const EL = M.ELEMENTS, PR = M.PRINCIPLES, F = M.FRAME, SP = M.SPACE, LY = M.LAYER, TX = M.TEX;
const SPACE_MAX = M.voidShare(SP.wMax), RING = M.frameSection(0), BARS = M.frameSection(F.s / 2);
const elTable = `<table class="data"><tr><th></th><th>element</th><th>in the figure</th></tr>${[
  'a ball on a plinth', 'a wire drawn through space', 'a flat square lying down', 'a thin sheet standing up', 'four boards stacked',
  'a cube', 'an open frame around clear space', 'a heavy dark block', 'a ring around its hole', 'ridges you could feel',
  'a blue cube', 'four steps, light to dark', 'a sheet that hides a ball', 'a clear sheet that shows it', 'a vane that turns',
].map((d, i) => `<tr><td>${i + 1}</td><td>${EL[i]}</td><td>${d}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: 'Chapter 1', title: 'Elements of 3-D design', sub: 'point, line, plane, form, volume, mass and space',
    body: `
      <p class="lede">A drawing sits on a flat surface and is seen from one place. A sculpture stands in the same room as you: it has a back, it takes up space, and you have to move to see all of it.</p>
      <p>The CED names the parts of the visual language you are scored on in the 3-D portfolio:</p>
      ${q(`3-D skills: the application of three-dimensional elements and principles—${M.CED_3D}`, 'CED')}
      <p>Before the semicolon are the <b>elements</b> (${EL.length} of them), the raw parts a work is made of. After it are the <b>principles</b> (${PR.length}), the ways those parts are arranged; they are Chapter 2. Set the list beside the 2-D portfolio's and three elements are new: <b>${M.ADDED.join('</b>, <b>')}</b>. They are what 3-D adds: a form holds space, has weight, and has space around and through it.</p>
      <ul>
        <li><b>In the round</b>: a freestanding work, finished on every side, meant to be walked around.</li>
        <li><b>Relief</b>: forms raised from a background plane, seen from the front. In <b>high relief</b> they stand far out (half a cylinder, half a ball); in <b>low relief</b> (bas-relief) they barely rise.</li>
      </ul>
      <p>In the figure, a viewer (blue) walks all the way round a form in the round, and it changes at every step: the red ring is a hole from the side and a thin edge from the front. The second viewer can only pace in front of the relief. One photograph cannot show a form in the round, which is why the Selected Works asks for two views of each work.</p>`,
    cam: { target: [ST.round - 0.6, 2.4, 0], az: -14, el: 14, dist: 50 }, lit: 'inround', look: {}, scene: 'round',
    fig: 'In the round, and in relief',
  },
  {
    kicker: '1.1', title: 'Point and line', sub: 'actual, implied and contour lines; a wire drawing in space',
    body: `
      <p class="lede">A <b>point</b> is a position: where a line starts, stops, turns or meets another. A <b>line</b> is a point that moved, and in 3-D it is a real thing: a wire, a rod, an edge, a thread.</p>
      <ul>
        <li><b>Actual line</b>: a physical line, such as bent wire, a stick, string or a welded rod. It has length and almost no thickness, so it marks space without filling it.</li>
        <li><b>Implied line</b>: a line the viewer’s eye supplies, joining separate things that line up (a row of beads, a gaze, a gesture pointing).</li>
        <li><b>Contour line</b>: the edge where a form turns away from you. It moves as you walk, because the edge you see is a different part of the surface from each side.</li>
      </ul>
      <p>In the figure, a red wire draws itself through space and is taken back again; red points mark its two ends. In front, ${M.LINE.beads} blue beads on pegs never touch, yet you read them as one rising line: that is implied line.</p>
      <p>Alexander Calder made wire figures in the 1920s and 1930s that were described as drawings in space; in 1931 Marcel Duchamp gave the name <i>mobile</i> to his moving works. In your own work, try bending one wire into a form without cutting it, and photograph it against a plain wall so the line reads.</p>`,
    cam: { target: [ST.line, 2.4, 0], az: -10, el: 12, dist: 30 }, lit: 'wire', look: {}, scene: 'line',
    fig: 'A line drawn through space',
  },
  {
    kicker: '1.2', title: 'Shape and plane', sub: 'a flat sheet bent, folded and slotted',
    body: `
      <p class="lede">A <b>shape</b> is a flat area with an outline: a square, a leaf, a cut-out. A <b>plane</b> is a flat surface in space, a shape made of something (cardboard, sheet metal, plywood, paper) that has a front, a back and edges.</p>
      <p>A single plane lying flat is still almost a drawing. It becomes 3-D when you change it:</p>
      <ul>
        <li><b>Bend</b> it into a curve, and it stands on its own and encloses space on one side.</li>
        <li><b>Fold</b> it along a crease, and the two halves meet at an angle; every fold adds an edge that reads as a line.</li>
        <li><b>Slot</b> two planes (cut each halfway, from opposite sides) and they slide together into a cross that stands without glue.</li>
      </ul>
      <p>In the figure, a curved sheet stands at the left; in the middle, a red sheet folds to ${M.FOLD.max}° along its crease and flattens again; at the right, the blue plane drops onto the white one, slot into slot. A study in planes (folded paper, slotted card) is a quick and cheap way to test a form before building it large.</p>`,
    cam: { target: [ST.plane, 1.8, 0], az: -20, el: 18, dist: 34 }, lit: 'fold', look: {}, scene: 'plane',
    fig: 'A plane bent, folded and slotted',
  },
  {
    kicker: '1.3', title: 'Form and volume', sub: 'closed and open form, geometric and organic',
    body: `
      <p class="lede">A <b>form</b> is a three-dimensional thing with height, width and depth. <b>Volume</b> is the amount of space a form takes up or encloses.</p>
      <ul>
        <li><b>Closed form</b>: a continuous outer surface; the eye cannot see into or through it (a cube, a stone).</li>
        <li><b>Open form</b>: space passes into and through it; it is made of edges, rods or gaps (a frame, a cage, a wire drawing).</li>
        <li><b>Geometric form</b>: measured and regular: cubes, cylinders, cones, spheres.</li>
        <li><b>Organic form</b>: irregular and flowing, like things that grew: pebbles, bones, shells.</li>
      </ul>
      <p>In the figure, three works turn on their plinths: a closed geometric cube, a closed organic form, and an open form of twelve edges. All three fit the same imaginary box. Red space fills the open one: a ${M.FORM.side} cm cube encloses ${M.FORM.side} × ${M.FORM.side} × ${M.FORM.side} = ${n0(M.FORM_VOL)} cm³ whether it is solid or only its edges. Volume is the space defined; how much of it is material is mass, on the next page.</p>`,
    cam: { target: [ST.form, 2, 0], az: -8, el: 16, dist: 40 }, lit: 'volume', look: {}, scene: 'form',
    fig: 'Closed, open, and the volume enclosed',
  },
  {
    kicker: '1.4', title: 'Mass', sub: 'bulk, density and perceived weight',
    body: `
      <p class="lede"><b>Mass</b> is how much solid material a form has and how heavy it looks: its bulk. Two works can enclose the same volume and have very different mass.</p>
      <p>In the figure, a solid block (red) and a frame (blue) have the same outside: ${F.s} cm on every side. A cut travels in from the front and back again, showing what is inside at each depth. The solid is material all the way through. The frame is twelve ${F.t} cm square bars, ${n0(M.FRAME_VOL)} cm³ of material in all, only ${pc(M.FRAME_SHARE)} of the solid’s ${n0(M.FORM_VOL)} cm³. A cut through its face shows a ring (${pc(RING)} of the square); a cut through the middle shows four bar ends (${pc(BARS)}).</p>
      <ul>
        <li><b>Actual weight</b> depends on the material: the same block in foam, wood or bronze.</li>
        <li><b>Perceived weight</b> is what the eye reads: dark, dense, closed, low forms look heavy; pale, open, raised or pierced ones look light, whatever they weigh.</li>
      </ul>
      <p>When you write about a work, name the mass you meant: “a dense, closed block that feels heavy” says more than “a block”.</p>`,
    cam: { target: [ST.mass - 0.4, 2, 0], az: -24, el: 18, dist: 30 }, lit: 'solid', look: {}, scene: 'mass',
    fig: 'The same volume, different mass',
  },
  {
    kicker: '1.5', title: 'Occupied and unoccupied space', sub: 'positive and negative space, voids and openings',
    body: `
      <p class="lede">A 3-D work has two kinds of space. <b>Occupied space</b> (positive space) is where the material is. <b>Unoccupied space</b> (negative space) is the space around, between and through it, and it is part of the work too.</p>
      <ul>
        <li>A <b>void</b> is an opening right through a form: the eye passes through it and sees what is behind.</li>
        <li>The spaces <b>between</b> parts (two forms almost touching) and <b>around</b> a work (its silhouette against the room) are shaped by the artist as much as the solid parts are.</li>
      </ul>
      <p>In the figure, a ${SP.side} cm block opens a square void that grows to ${SP.wMax} cm across and closes again. At its widest, the opening is ${SP.wMax} × ${SP.wMax} = ${SP.wMax * SP.wMax} cm² of the ${SP.side} × ${SP.side} = ${SP.side * SP.side} cm² front: ${pc(SPACE_MAX)} of the front unoccupied, ${pc(1 - SPACE_MAX)} occupied.</p>
      <p>In 1931 Barbara Hepworth pierced a hole through a small carving (<i>Pierced Form</i>); the pierced form became central to her work and, later, to Henry Moore’s. Try it with a block of plaster or foam: cut one opening, then photograph the work from the angle where the void lines up with your eye.</p>`,
    cam: { target: [ST.space, 2.6, 0], az: -16, el: 10, dist: 26 }, lit: 'unoccupied', look: {}, scene: 'space',
    fig: 'A void through a mass',
  },
  {
    kicker: '1.6', title: 'Layer', sub: 'stacked sections, overlapping parts',
    body: `
      <p class="lede">A <b>layer</b> is one level of a work built in levels: a slice of cardboard in a stack, a course of bricks, a sheet laid over another.</p>
      <ul>
        <li><b>Stacked sections</b>: cut each slice’s outline from a flat material and stack them; the edges of the slices step up the form like contour lines on a map.</li>
        <li><b>Overlapping layers</b>: planes or sheets set one in front of another, so a viewer looks through or past one to the next.</li>
        <li>3-D printing builds a form the same way, one thin layer at a time.</li>
      </ul>
      <p>In the figure, ${LY.n} boards ${LY.th} mm thick drop one at a time (red while falling) into a dome ${LY.n} × ${LY.th} = ${M.LAYER_H} mm tall. Their radii shrink from ${M.LAYER_R[0]} cm to ${M.LAYER_R[LY.n - 1]} cm, and the stepped edges show how the form was made: the layers are both the structure and the look.</p>`,
    cam: { target: [ST.layer, 2, 0], az: -10, el: 18, dist: 26 }, lit: 'layers', look: {}, scene: 'layer',
    fig: 'Layers stacked into a form',
  },
  {
    kicker: '1.7', title: 'Texture', sub: 'actual and implied',
    body: `
      <p class="lede"><b>Texture</b> is the quality of a surface: rough, smooth, ridged, soft, polished.</p>
      <ul>
        <li><b>Actual texture</b> is physically there: you could feel it with a fingertip (carved grooves, raked clay, woven fiber, rust).</li>
        <li><b>Implied texture</b> is only seen: a smooth surface painted, printed or glazed to look textured.</li>
      </ul>
      <p>In the figure, a stylus (red) rides across two surfaces of the same width, ${TX.ridges} ridges in ${M.TEX_W} mm. On the left, real ${TX.r} mm ridges lift it ${TX.r} mm and drop it again; the trace above (drawn ${TX.trace}× high) records every bump. On the right the same ridges are only painted on, and the trace is flat: the eye reads texture the finger cannot find.</p>
      <p>Texture in 3-D also changes with light: actual texture casts tiny shadows, so photograph textured work with light from one side, not straight on.</p>`,
    cam: { target: [ST.texture, 2, 0], az: -8, el: 24, dist: 28 }, lit: 'actual', look: {}, scene: 'texture',
    fig: 'Texture felt, and texture seen',
  },
  {
    kicker: '1.8', title: 'Color and value', sub: 'local color, and value as a form turns to the light',
    body: `
      <p class="lede"><b>Color</b> is hue (red, blue), with its intensity. <b>Value</b> is how light or dark it is. On a 3-D form, value is not only painted: light makes it.</p>
      <ul>
        <li><b>Local color</b>: the color of the material or paint itself, red clay, white plaster, green copper.</li>
        <li>A face turned toward the light is light; a face turned away is dark. As a form turns, each face runs through its whole range of values while its local color stays the same.</li>
      </ul>
      <p>In the figure, a white cube and a red cube turn once under a fixed light (blue arrow). Face A starts facing you, ${M.faceOff(0)}° from the light, at ${pc(M.faceValue(0))} of its lightest value; turned square to the light it is at its lightest, and turned away it is at its darkest. The red cube is red throughout: one local color, many values. The value scale at the back runs light to dark in four steps.</p>
      <p>So color choices in 3-D include the material’s own color, any surface you add (paint, glaze, patina), and where the light will fall when the work is shown and photographed.</p>`,
    cam: { target: [ST.value, 1.8, 1], az: -6, el: 14, dist: 32 }, lit: 'redCube', look: {}, scene: 'value',
    fig: 'One local color, many values',
  },
  {
    kicker: '1.9', title: 'Opacity and transparency', sub: 'what a surface hides, and what it shows',
    body: `
      <p class="lede"><b>Opacity</b> is how much a material blocks light and sight. An <b>opaque</b> material (wood, clay, metal) hides what is behind it; a <b>translucent</b> one (frosted acrylic, tissue, thin fabric) lets light through but blurs what is behind; a <b>transparent</b> one (clear glass, clear acrylic, water) lets you see straight through.</p>
      <p>In the figure, a box’s walls fade from fully opaque to ${pc(M.OPA.lo)} opaque and back. A red form inside is hidden, then glimpsed, then plain to see. Nothing about the form changes: only what the surface around it reveals.</p>
      <ul>
        <li>Transparent and translucent layers let a viewer see several depths at once, and let light pass through and color the space.</li>
        <li>An opaque skin can keep an inside secret, and a single opening in it (a void, a window) decides what is seen.</li>
      </ul>
      <p>When you photograph translucent work, light it from behind or from the side so the light passing through it shows.</p>`,
    cam: { target: [ST.opacity, 2, 0], az: -14, el: 14, dist: 26 }, lit: 'walls', look: {}, scene: 'opacity',
    fig: 'Opaque to transparent',
  },
  {
    kicker: '1.10', title: 'Time', sub: 'kinetic, ephemeral and performed work; the viewer’s walk',
    body: `
      <p class="lede"><b>Time</b> is the element that 3-D work uses most naturally, because a viewer meets it over time.</p>
      <ul>
        <li><b>Kinetic</b> work moves: by air, water, a motor or a touch. In the figure, a red vane turns once every ${M.TIME.vane} s.</li>
        <li><b>Ephemeral</b> work is made to change or disappear: ice, sand, leaves, food, a chalk line in the rain. In the figure, a block of ice melts until only ${pc(1 - M.TIME.melt)} is left. Andy Goldsworthy makes works outdoors from ice, leaves and stone that melt, blow away or decay; many survive only as his photographs.</li>
        <li><b>Performance and installation</b> unfold while the viewer is there, and the viewer’s path through them is part of the work.</li>
        <li>Even a still work takes time to see: the walk round a work in the round (the opener) is a sequence of views.</li>
      </ul>
      <p>The CED accepts still images from videos or film for 3-D work. For a work that moves or melts, choose the images that show the change: a before and an after, or the work at two points in its motion.</p>`,
    cam: { target: [ST.time - 0.4, 2.6, 0], az: -8, el: 12, dist: 34 }, lit: 'vane', look: {}, scene: 'time',
    fig: 'A work that moves, a work that melts',
  },
  {
    kicker: '1.11', title: 'All fifteen elements, and where they are scored', sub: 'visual evidence of 3-D skills',
    body: `
      <p class="lede">The ${EL.length} elements the CED lists, each as a small work. In the figure each in turn steps up on a red plinth.</p>
      ${elTable}
      <p>The elements are not a checklist to tick in one work: they are the vocabulary for describing and making decisions. They are scored as visual evidence of 3-D skills, in row D of the Sustained Investigation and criterion B of the Selected Works:</p>
      ${q('Visual evidence of rudimentary and moderate 2-D/3-D/Drawing skills. · Visual evidence of moderate and good 2-D/3-D/Drawing skills. · Visual evidence of good and advanced 2-D/3-D/Drawing skills.', 'Sustained Investigation, row D, score points 1 · 2 · 3')}
      <p>The CED lists what making skilled work includes: selecting specific skills to develop, developing them through practice, experimentation and revision, and identifying them in a work with visual evidence from the work. In practice: name the element you are working on (“the void”, “the layers”), make it visible, and show it in your images.</p>`,
    cam: { target: [ST.sampler, 0.6, 0.4], az: -4, el: 38, dist: 46 }, lit: 'elements', look: {}, scene: 'sampler',
    fig: 'The fifteen elements',
  },
];

const deg = s => Math.round(M.faceAz(M.clk(s, 'value')));
export const PLATES = {
  gallery: { text: 'The floor of the room: the work shares it with the viewer.', facts: () => [['viewers', '2']] },
  relief: { text: 'A relief: forms raised from a background plane, made to be seen from the front. High relief stands far out; low relief barely rises.', facts: () => [['seen from', 'the front'], ['back', 'attached to the plane']] },
  inround: { text: 'A form in the round: freestanding and finished on every side. From the side the ring is a hole; from the front, a thin edge.', facts: s => [['viewer at', `${Math.round(M.viewAz(M.U(s, 'round')))}°`]] },
  viewer: { text: 'The viewers: one walks all the way round the work in the round; the other can only pace in front of the relief.', facts: s => [['walk', `${Math.round(M.viewAz(M.U(s, 'round')))}° of 360°`], ['one lap', `${M.RUN.round} s`]] },
  wire: { text: 'An actual line: a wire with length and almost no thickness, marking space without filling it.', facts: s => { const l = M.lineU(M.U(s, 'line')); return [['drawn', pc(l.head - l.tail)]]; } },
  points: { text: 'Points: where the line begins and where its tip is now.', facts: () => [['points', '2']] },
  beads: { text: 'An implied line: separate beads that line up, joined by the eye.', facts: () => [['beads', `${M.LINE.beads}`], ['touching', 'none']] },
  bent: { text: 'A bent plane: curved, it stands on its own and holds space on its inner side.', facts: () => [['joins', 'none']] },
  fold: { text: 'A folded plane: one crease, two halves meeting at an angle. The crease reads as a line.', facts: s => [['fold', `${Math.round(M.foldDeg(M.U(s, 'plane')))}°`], ['most', `${M.FOLD.max}°`]] },
  slot: { text: 'Slotted planes: each cut halfway from opposite edges, so they slide together into a cross with no glue.', facts: s => [['engaged', pc(M.slotU(M.U(s, 'plane')))]] },
  closed: { text: 'Closed forms: a continuous outer surface. The cube is geometric; the pebble-like form is organic.', facts: () => [['size', `${M.FORM.side} cm`]] },
  frame: { text: 'An open form: twelve edges and no faces; space passes through it.', facts: () => [['edges', '12']] },
  volume: { text: 'Volume: the space the open form encloses, the same as the solid cube’s.', facts: s => [['filled', `${n0(Math.round(M.FORM_VOL * M.formFill(M.U(s, 'form'))))} cm³`], ['whole', `${n0(M.FORM_VOL)} cm³`]] },
  section: { text: 'The cut: it travels in from the front face, showing what is inside each block at that depth.', facts: s => { const z = M.cutZ(M.clk(s, 'mass')); return [['depth', `${Math.round(z)} cm`], ['solid', '100% material'], ['frame', pc(M.frameSection(z))]]; } },
  solid: { text: 'A solid block: material all the way through. All mass.', facts: () => [['material', `${n0(M.FORM_VOL)} cm³`]] },
  lattice: { text: 'A frame of square bars: the same outside size, a tenth of the mass.', facts: () => [['bars', `12, ${F.t} cm square`], ['material', `${n0(M.FRAME_VOL)} cm³`], ['of the solid', pc(M.FRAME_SHARE)]] },
  occupied: { text: 'Occupied space: where the block’s material is.', facts: s => [['occupied', pc(1 - M.voidShare(M.voidW(M.U(s, 'space'))))]] },
  unoccupied: { text: 'Unoccupied space: the void through the block, part of the form though nothing is there.', facts: s => { const w = M.voidW(M.U(s, 'space')); return [['opening', `${w.toFixed(1)} cm square`], ['of the front', pc(M.voidShare(w))]]; } },
  layers: { text: 'Layers: boards cut to shrinking circles and stacked; their stepped edges show how the form was made.', facts: s => { const k = M.layersDown(M.U(s, 'layer')); return [['placed', `${k} of ${LY.n}`], ['height', `${k * LY.th} mm`]]; } },
  stylus: { text: 'The stylus, like a fingertip: it rises only where the surface really rises. The trace above records its height.', facts: s => { const x = M.stylusX(M.clk(s, 'texture')); return [['along', `${Math.round(x)} mm`], ['height', `${M.texH(x).toFixed(1)} mm`]]; } },
  actual: { text: 'Actual texture: real ridges you could feel.', facts: () => [['ridges', `${TX.ridges}`], ['each', `${TX.r} mm high`]] },
  implied: { text: 'Implied texture: the same ridges only painted on. The surface is smooth.', facts: () => [['height', '0 mm']] },
  scale: { text: 'A value scale: light to dark in four steps.', facts: () => [['steps', '4']] },
  whiteCube: { text: 'A white cube: no hue, so only value changes as it turns.', facts: s => [['turned', `${deg(s)}°`], ['face A', pc(M.faceValue(deg(s)))]] },
  redCube: { text: 'A red cube: its local color is red on every face; each face’s value changes as it turns to and from the light.', facts: s => [['turned', `${deg(s)}°`], ['face A from the light', `${M.faceOff(deg(s))}°`], ['face A value', pc(M.faceValue(deg(s)))]] },
  light: { text: 'The light: fixed, from the front left. Every face is lit by how squarely it faces it.', facts: () => [['moves', 'never']] },
  inner: { text: 'The form inside: it never changes. Only the walls around it do.', facts: () => [['parts', 'a drum and a ball']] },
  walls: { text: 'The walls: one material whose opacity changes, from opaque through translucent to nearly transparent.', facts: s => { const o = M.wallOpacity(M.clk(s, 'opacity')); return [['opacity', pc(o)], ['', M.opaWord(o)]]; } },
  vane: { text: 'A kinetic work: a vane on a pivot, turning.', facts: () => [['one turn', `${M.TIME.vane} s`]] },
  ice: { text: 'An ephemeral work: a block of ice melting into its tray.', facts: s => [['left', pc(M.iceLeft(M.U(s, 'time')))]] },
  elements: { text: 'The fifteen elements, in the CED’s order, each as a small work.', facts: s => [['now', `${M.sampleAt(s) + 1}. ${EL[M.sampleAt(s)]}`]] },
};
