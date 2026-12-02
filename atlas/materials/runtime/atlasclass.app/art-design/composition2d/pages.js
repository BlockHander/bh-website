// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
const f = M.f;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sq = M.SQUARES.map(q => f(q.s, 3));
const neg = M.NEG.gap.map(g => pc(M.posShare(g)));
const view = k => M.VIEWS.find(v => v.key === k);

export const PAGES = [
  {
    kicker: 'Chapter 4', title: 'Composition and space', sub: 'the picture plane, its structure, the eye’s path and the illusion of depth',
    body: `
      <p class="lede">Composition is the arrangement of everything inside the edges of a work: where each thing goes, how big it is, what is left empty, and the order in which a viewer’s eye finds it all.</p>
      <p>The figure shows the basic decision. A flat <b>picture plane</b> (${M.PLANE.w} × ${M.PLANE.h}, a 3:2 format) holds one red <b>focal point</b> and a horizon. The focal point moves from the dead center to each of the four places where the lines dividing the plane into thirds cross, and the horizon moves with it. Nothing else changes, yet each arrangement feels different: still or restless, crowded or open.</p>
      <p><b>Space</b> means two things in 2-D work. It is the actual area of the picture plane, shared between shapes and the space around them (the <b>figure/ground relationship</b>). And it is the <i>illusion</i> of depth: a flat surface made to look as if it opens back into distance.</p>
      <p>This chapter follows that order: the picture plane, its format and crop; the structures that organize it (thirds, the golden ratio, layout grids); visual weight and the path of the eye; negative space; then the cues that create depth, linear perspective, foreshortening and viewpoint; and finally thumbnails, where compositions are planned.</p>
      <p>The AP 2-D Art and Design portfolio has no written exam. Composition is scored as part of <b>2-D skills</b>: row D of the Sustained Investigation rubric and criterion B of the Selected Works score. The College Board’s list of 2-D skills names space, plane, balance, movement, emphasis, proportion, scale, hierarchy and the figure/ground relationship, all of which this chapter uses.</p>`,
    cam: { target: [ST.thirds, 4.4, 0], az: -8, el: 10, dist: 52 }, lit: 'focal', look: {}, scene: 'thirds',
    fig: 'A focal point finds its place',
  },
  {
    kicker: '4.1', title: 'The picture plane and its format', sub: 'the flat surface, its shape and its aspect ratio',
    body: `
      <p class="lede">Every 2-D work starts as a flat surface with edges: paper, canvas, a print, a screen. That surface is the <b>picture plane</b>, and its edges are the first lines in the composition.</p>
      <p>There are two ways to think of it, and artists use both. As a <b>flat surface</b>, it is a field to divide with shapes, lines and planes, and everything on it relates to the edges. As a <b>window</b>, it is a pane we look through into an imagined space; Leon Battista Alberti described the painting as an open window in <i>On Painting</i> (1435).</p>
      <p>The <b>format</b> is the picture plane’s shape and size. Its <b>aspect ratio</b> is width to height, often written as a ratio (3:2) or a decimal (width ÷ height). The figure keeps one area and changes the shape:</p>
      ${tbl(['format', 'width ÷ height', 'found in'], M.FORMATS.map(F => [F.name, f(M.ratioOf(F), 3), F.where]))}
      <ul>
        <li>A <b>horizontal</b> (landscape) format stresses width: panoramas, calm, movement from side to side.</li>
        <li>A <b>vertical</b> (portrait) format stresses height: a standing figure, a tower, a fall from top to bottom.</li>
        <li>A <b>square</b> pulls toward the center and toward stillness, since no direction dominates.</li>
      </ul>
      <p>ISO paper is 1:√2 so that a sheet cut in half has the same shape: half of A4 is A5. Choose the format before composing, because the same shapes arranged for a wide format rarely survive being squeezed into a tall one.</p>`,
    cam: { target: [ST.format, 4.8, 0], az: -6, el: 8, dist: 50 }, lit: 'format', look: {}, scene: 'format',
    fig: 'One area, five formats',
  },
  {
    kicker: '4.2', title: 'Cropping and framing', sub: 'choosing the edges and what they cut',
    body: `
      <p class="lede">A <b>crop</b> decides what is in the picture and what is left out. Moving the edges changes the subject’s size, its place, and what it seems to be about, without changing the subject at all.</p>
      <p>The figure crops one ${M.FIELD.w} × ${M.FIELD.h} field four ways. In the whole field the red subject fills ${pc(M.subjShare(M.CROPS[0]))} of the picture and is one shape among many. A tight ${M.CROPS[1].w} × ${M.CROPS[1].h} square makes it ${pc(M.subjShare(M.CROPS[1]))} of the picture: there is no doubt what it is about. A ${M.CROPS[2].w} × ${M.CROPS[2].h} vertical crop (4:5) sets it on the crossing of two thirds lines. The last crop runs its edge straight through the subject.</p>
      <ul>
        <li>A <b>tight crop</b> raises emphasis, scale and intimacy, and can make a familiar thing hard to recognize. A <b>loose crop</b> gives context and room.</li>
        <li>A <b>closed</b> composition keeps everything inside the edges. An <b>open</b> one lets shapes run off them, implying that the picture continues past the frame.</li>
        <li>A crop through a shape creates tension. Done on purpose, it is a strong choice; done by accident (a head trimmed at the chin, a shape just grazing the edge in a <b>tangent</b>) it reads as a mistake.</li>
      </ul>
      <p><b>Framing</b> is arranging things inside the edges, including frames within the picture, such as a doorway, a window or a gap between shapes, that enclose the subject and point to it.</p>
      <p>Cropping works in every medium: a viewfinder card held up while drawing from observation, the camera’s frame, or a crop in software. Cropping also changes the format, so the decision of 4.1 is made again.</p>`,
    cam: { target: [ST.crop, 5.2, 0], az: -6, el: 8, dist: 58 }, lit: 'cropFrame', look: {}, scene: 'crop',
    fig: 'Four pictures in one field',
  },
  {
    kicker: '4.3', title: 'The rule of thirds', sub: 'a grid of nine and its four crossings',
    body: `
      <p class="lede">Divide the picture plane into thirds with two vertical and two horizontal lines. The <b>rule of thirds</b> suggests placing the focal point near one of the four crossings, and a horizon on one of the lines rather than across the middle.</p>
      <p>On the figure’s ${M.PLANE.w} × ${M.PLANE.h} plane the lines fall ${f(M.PLANE.w / 3, 0)} and ${f(2 * M.PLANE.w / 3, 0)} across and ${f(M.PLANE.h / 3, 2)} and ${f(2 * M.PLANE.h / 3, 2)} up. Each crossing splits both directions into unequal parts, one to two. A centered focal point and a horizon through the middle split the plane into equal halves: symmetrical and still. Off center, the larger share of space becomes active, and the eye has somewhere to travel.</p>
      <p>The name comes from John Thomas Smith’s <i>Remarks on Rural Scenery</i> (1797), but it is a guideline, not a law. Centering is a choice too: for formality, symmetry, confrontation, or a subject that stares straight out. Readers do not score a portfolio by checking for thirds; they look for decisions that clearly serve the work.</p>
      <p>Use it as a starting point. Place the focal point, then judge the balance, the space left over and the path the eye takes, which the next pages take one at a time.</p>`,
    cam: { target: [ST.thirds, 4.2, 0], az: -4, el: 6, dist: 44 }, lit: 'thirdsGrid', look: {}, scene: 'thirds',
    fig: 'Thirds and the four crossings',
  },
  {
    kicker: '4.4', title: 'The golden ratio', sub: 'φ ≈ 1.618: what it is and what it is not',
    body: `
      <p class="lede">Divide a line so that the whole is to the longer part as the longer part is to the shorter. The ratio that does this is the <b>golden ratio</b>, φ (phi) = (1 + √5) ÷ 2 = ${f(M.PHI, 6)}…</p>
      <p>Euclid described this division, as the “extreme and mean ratio,” in the <i>Elements</i> around 300 BCE. Its numbers are linked: 1 ÷ φ = φ − 1 = ${f(1 / M.PHI, 3)}, and φ² = φ + 1 = ${f(M.PHI ** 2, 3)}. A <b>golden rectangle</b> has sides in the ratio φ. Cut a square off one end and the piece left is a golden rectangle again, which the figure does ${M.GOLD.n} times: from short side ${sq[0]}, the squares are ${sq.slice(1, 5).join(', ')} and so on, each rectangle left over still ${f(M.PHI, 3)} to 1.</p>
      <p>The ratios of neighboring <b>Fibonacci numbers</b> (${M.FIB.join(', ')}…) close in on φ: 8 ÷ 5 = ${f(8 / 5, 3)}, 13 ÷ 8 = ${f(13 / 8, 3)}, 21 ÷ 13 = ${f(21 / 13, 3)}.</p>
      <p>The <b>golden section</b> of a width falls ${f(M.GOLDEN_CUT, 3)} of the way across (${f(1 - M.GOLDEN_CUT, 3)} from the other side), close to the two-thirds line at ${f(2 / 3, 3)}. A “phi grid” is a thirds grid pulled slightly toward the center. Some designers have used it deliberately: Le Corbusier built his Modulor system of proportions (1948) on it.</p>
      <p>Be careful with the myths. Claims that the Parthenon, the Great Pyramid, the <i>Mona Lisa</i> or the nautilus shell are built on φ do not survive careful measurement; most depend on choosing which points to measure. Experiments since Gustav Fechner’s in the 1870s have not reliably shown that people prefer golden rectangles. It is one proportion system among others (the √2 of paper, simple ratios such as 2:3), not a formula for beauty.</p>`,
    cam: { target: [ST.golden, 4.6, 0], az: -4, el: 6, dist: 46 }, lit: 'squares', look: {}, scene: 'golden',
    fig: 'Golden rectangles inside golden rectangles',
  },
  {
    kicker: '4.5', title: 'Layout grids', sub: 'margins, columns, gutters and rows',
    body: `
      <p class="lede">A <b>grid</b> is a set of invisible guides that divide the picture plane into regular parts. Elements placed on it share edges and widths, so a page, a poster or a series of works holds together.</p>
      <ul>
        <li><b>Margins</b>: the space between the edge of the page and the live area where content goes.</li>
        <li><b>Columns</b>: vertical divisions of the live area. <b>Rows</b> divide it horizontally; columns and rows together make <b>modules</b>.</li>
        <li><b>Gutters</b>: the gaps between columns and rows.</li>
      </ul>
      <p>The figure’s grid is a ${M.PAGE.w} × ${M.PAGE.h} in page with ${M.PAGE.m} in margins, leaving a live area of ${M.LIVE.w} × ${M.LIVE.h} in. Four columns with ${M.PAGE.gut} in gutters are each (${M.LIVE.w} − 3 × ${M.PAGE.gut}) ÷ 4 = ${M.COL} in wide; five rows are each ${M.ROW} in tall. A block spanning <i>n</i> columns is <i>n</i> column widths plus <i>n</i> − 1 gutters: two columns ${M.spanW(2)} in, three ${M.spanW(3)} in, all four ${M.spanW(4)} in.</p>
      <p>The same six blocks snap into three layouts. Each starts and ends on a column edge, so the image, title and text line up however they move. That alignment creates <b>unity</b>; differences of size along the grid create <b>hierarchy</b>, telling the viewer what to read first.</p>
      <p>Josef Müller-Brockmann’s <i>Grid Systems in Graphic Design</i> (1981) set out the method for designers. A grid is also useful outside layout: a modular series of photographs, panels in a sequence, or a painter’s underlying structure. Breaking the grid once, on purpose, is a strong way to give one element emphasis.</p>`,
    cam: { target: [ST.grid + 0.6, 4.8, 0], az: -4, el: 6, dist: 46 }, lit: 'img', look: {}, scene: 'grid',
    fig: 'One grid, three layouts',
  },
  {
    kicker: '4.6', title: 'Visual weight', sub: 'what makes part of a picture feel heavy',
    body: `
      <p class="lede">Some parts of a composition pull harder on the eye than others and seem heavier. That pull is <b>visual weight</b>, and balancing it is what keeps a composition from feeling as if it will tip.</p>
      <p>Weight grows with:</p>
      <ul>
        <li><b>Size</b>: a larger shape weighs more.</li>
        <li><b>Value and contrast</b>: a dark shape on a light ground (or a light one on dark) outweighs a shape close in value to its ground.</li>
        <li><b>Color</b>: saturated and warm colors outweigh dull and cool ones (chapter 3).</li>
        <li><b>Isolation</b>: a shape on its own outweighs the same shape in a crowd.</li>
        <li><b>Position</b>: shapes far from the center, and high in the picture, weigh more.</li>
        <li><b>Detail and texture</b>: a busy area outweighs a plain one; faces and words draw the eye first.</li>
      </ul>
      <p>The figure turns these into a hypothetical rule of thumb: weight = area × a value factor (${M.VW.light} for light, ${M.VW.dark} for dark), and its turning effect = weight × distance from the center, like a seesaw. The big light square (side ${M.LEFT.side}, weight ${M.weightOf(M.LEFT)}) sits ${M.LEFT.d} from the center: ${M.weightOf(M.LEFT)} × ${M.LEFT.d} = ${M.MOM_L}. The small dark square (side ${M.RIGHT.side}, weight ${M.weightOf(M.RIGHT)}) balances it only at ${f(M.D_EVEN, 2)} from the center, since ${M.weightOf(M.RIGHT)} × ${f(M.D_EVEN, 2)} = ${M.MOM_L}.</p>
      <p>No one measures weight this way; the eye judges it. But the idea is real: a small, dark, isolated shape far out can balance a large, pale one near the middle. That is asymmetrical balance, which chapter 2 sets beside symmetry and radial balance.</p>`,
    cam: { target: [ST.weight, 4.4, 0], az: -4, el: 6, dist: 48 }, lit: 'dense', look: {}, scene: 'weight',
    fig: 'Weight against distance',
  },
  {
    kicker: '4.7', title: 'The path of the eye', sub: 'entry, focal point and movement through a composition',
    body: `
      <p class="lede">A viewer does not take in a picture all at once. The eye lands somewhere, usually the point of greatest emphasis, then moves from one area to the next. Designing that route is designing <b>movement</b>.</p>
      <p>The figure’s eye path is a likely one for its picture, stop by stop:</p>
      <ol>${M.STOPS.map(q => `<li><b>${q.name[0].toUpperCase() + q.name.slice(1)}</b>: ${q.why}.</li>`).join('')}</ol>
      <p>From the row the path turns back to the focal point, so the eye circulates inside the picture instead of leaving it.</p>
      <p>What moves the eye:</p>
      <ul>
        <li><b>Contrast</b>: the eye goes first to the strongest difference of value, color, size or detail.</li>
        <li><b>Lines and edges</b>, actual or <b>implied</b>: a line of sight, a pointing gesture, edges that line up.</li>
        <li><b>Diagonals</b> feel active and carry the eye along their length; horizontals and verticals feel stable.</li>
        <li><b>Repetition</b> sets up a rhythm the eye follows.</li>
        <li><b>Hierarchy</b>: a clear first, second and third, so the eye knows where to go next.</li>
      </ul>
      <p>Watch the exits. A strong line that runs straight into a corner carries the eye out of the picture; a shape near the edge that turns inward sends it back. Eye-tracking studies of text-heavy screens find that readers of left-to-right languages tend to start at the top left, so where text matters, that is the natural entry.</p>`,
    cam: { target: [ST.path, 4.4, 0], az: -4, el: 6, dist: 44 }, lit: 'eyepath', look: {}, scene: 'path',
    fig: 'A route for the eye',
  },
  {
    kicker: '4.8', title: 'Negative space', sub: 'the figure/ground relationship; space as a shape',
    body: `
      <p class="lede">Every part of the picture plane is either <b>positive space</b> (the shapes, the figure) or <b>negative space</b> (the space around and between them, the ground). Negative space is not leftover: it has shapes of its own, and those shapes are part of the composition.</p>
      <p>The figure sets four dark squares in the corners of a ${M.NEG.side} × ${M.NEG.side} plane. Look at the squares and the space is just background; look at the space and it becomes a cross. As the gap widens from ${M.NEG.gap[0]} to ${M.NEG.gap[1]}, the squares’ share of the plane falls from ${neg[0]} to ${neg[1]}, and the cross grows from a crack into the stronger shape.</p>
      <ul>
        <li><b>Figure/ground relationship</b>: how positive and negative shapes relate. When both read as shapes, the relationship is <b>ambiguous</b> and can flip back and forth, as in the vase-or-two-faces figure published by the psychologist Edgar Rubin in 1915.</li>
        <li><b>Active</b> negative space has a deliberate shape and does work: it separates, frames or points. <b>Passive</b> negative space is what is left after the shapes are placed.</li>
        <li><b>Room to look or move</b>: leaving more space in front of a subject that faces or travels in a direction gives it somewhere to go.</li>
      </ul>
      <p>Arthur Wesley Dow’s <i>Composition</i> (1899) taught the Japanese idea of <b>notan</b>, the balance of light and dark masses, as a basic exercise in this. Drawing the negative shapes rather than the object is also a standard way to get proportions right, since an unfamiliar shape is drawn as it is seen, not as it is assumed to be.</p>`,
    cam: { target: [ST.negative - 0.8, 5.6, 0], az: -4, el: 6, dist: 48 }, lit: 'cross', look: {}, scene: 'negative',
    fig: 'The space between is a shape',
  },
  {
    kicker: '4.9', title: 'Overlap, size and placement', sub: 'making a flat surface look deep',
    body: `
      <p class="lede">The picture plane is flat, but a few cues make it read as deep space. Each is something the eye already uses to judge distance in the world.</p>
      <p>The figure starts with five identical shapes side by side, then adds the cues one at a time:</p>
      <ul>
        <li><b>Overlap</b>: a shape that covers part of another is in front of it. It is the strongest single cue, and it works even with nothing else.</li>
        <li><b>Relative size</b>: of identical things, the smaller looks farther. Here each shape is ${f(M.DEPTH.shrink, 2)} the size of the one before, so the fifth is ${f(M.scaleOf(M.DEPTH.n - 1), 2)} the size of the first.</li>
        <li><b>Vertical placement</b>: on the ground, farther things sit higher in the picture, closer to the horizon. (Above eye level it reverses: farther clouds sit lower, nearer the horizon.)</li>
      </ul>
      <p>Two more cues tell the same story: <b>detail and texture</b> grow finer and denser with distance, and <b>atmospheric perspective</b>, the last cue the figure adds, is the next page.</p>
      <p>Together they divide a picture into <b>foreground</b>, <b>middle ground</b> and <b>background</b>. Few cues give <b>shallow space</b>, like layers of paper close together; many give <b>deep space</b>. Neither is better. Flat, overlapping planes are a 2-D skill too (plane and layer are both on the College Board’s list), and cues that contradict each other, such as a small shape overlapping a large one, can create ambiguity on purpose.</p>`,
    cam: { target: [ST.depth, 4.6, 0], az: -4, el: 6, dist: 56 }, lit: 'shapes5', look: {}, scene: 'depth',
    fig: 'Depth cues added one by one',
  },
  {
    kicker: '4.10', title: 'Atmospheric perspective', sub: 'distance in value, contrast and color',
    body: `
      <p class="lede">Air is not perfectly clear. Moisture and dust scatter light, so the farther away something is, the more air lies between it and the eye, and the more it fades. This is <b>atmospheric</b> (or <b>aerial</b>) <b>perspective</b>.</p>
      <p>With distance, things become:</p>
      <ul>
        <li><b>Lighter in value</b> and <b>lower in contrast</b>: darks lift toward the value of the sky.</li>
        <li><b>Less detailed</b>, with softer edges.</li>
        <li><b>Less saturated</b> and <b>cooler</b>, shifting toward blue.</li>
      </ul>
      <p>In the figure each shape is the same ink, faded more the farther back it stands: the farthest by ${pc(M.hazeOf(M.DEPTH.n - 1))}. With overlap, size and placement already in place, the haze completes the depth. Leonardo da Vinci described the effect in his notes on painting, and landscape painters have used it since.</p>
      <p>It works in any medium. In a drawing, press harder and keep edges sharp in front, lighter and softer behind. In a photograph, haze or fog does it; in digital work, layers set to lower <b>opacity</b> or overlaid with a pale, <b>transparent</b> plane. Reversing it (dark, sharp distance behind a pale foreground) flattens the space or makes it strange, which can also be the point.</p>`,
    cam: { target: [ST.depth - 2.4, 4, 0], az: -4, el: 6, dist: 40 }, lit: 'far', look: {}, scene: 'depth',
    fig: 'Paler with distance',
  },
  {
    kicker: '4.11', title: 'Linear perspective: one point', sub: 'horizon line, vanishing point, orthogonals',
    body: `
      <p class="lede"><b>Linear perspective</b> is a geometric system for drawing depth: parallel lines running away from the viewer are drawn converging, until they meet at a <b>vanishing point</b> on the <b>horizon line</b>.</p>
      <p>Filippo Brunelleschi demonstrated it in Florence in the early 1400s, and Alberti wrote down the method in 1435. Its terms:</p>
      <ul>
        <li><b>Horizon line</b>: the viewer’s <b>eye level</b>. It is where the horizon would be, whether or not one is visible.</li>
        <li><b>Vanishing point</b> (VP): where receding parallel lines meet, on the horizon.</li>
        <li><b>Orthogonals</b>: the receding lines drawn toward the VP. Horizontal and vertical edges that are parallel to the picture plane stay horizontal and vertical.</li>
      </ul>
      <p>In <b>one-point perspective</b> the object faces us square on, so its front face is drawn at its true shape and every edge going back runs to one VP. The figure’s box keeps a ${M.ONE.box[0]} × ${M.ONE.box[1]} front face as it circles the VP; its back face is the front scaled ${M.ONE.k} of the way toward the VP.</p>
      <p>Where it sits against eye level decides what shows. <b>Below</b> the horizon we look down on it and see its top; <b>above</b>, we see its underside; <b>on</b> the horizon, neither. To the left of the VP its right side shows, to the right its left side. Hallways, roads and rooms seen straight down their length are one-point scenes.</p>`,
    cam: { target: [ST.onept, 4.6, 0], az: -4, el: 6, dist: 50 }, lit: 'orth1', look: {}, scene: 'onept',
    fig: 'One vanishing point',
  },
  {
    kicker: '4.11', title: 'Linear perspective: two points', sub: 'a corner toward the viewer',
    body: `
      <p class="lede">Turn the box so a corner points at the viewer, and no face is square to the picture plane. Now its horizontal edges run back in two directions, each to its own vanishing point on the same horizon line: <b>two-point perspective</b>.</p>
      <p>To construct it, as the figure does:</p>
      <ol>
        <li>Draw the horizon line and two vanishing points on it (here ${2 * M.TWO.vp} units apart).</li>
        <li>Draw the <b>leading edge</b>, the vertical corner nearest the viewer (${M.TWO.edge} units tall).</li>
        <li>Run lines from its top and bottom to each vanishing point.</li>
        <li>Choose where the sides end and draw their back vertical edges between those lines.</li>
        <li>From each back edge, run lines to the <i>opposite</i> vanishing point. Where they cross is the far corner of the top (or bottom).</li>
      </ol>
      <p>Vertical edges stay vertical. The same rules hold as in one point: below eye level the top shows, above it the underside. Vanishing points set far apart give a calm, natural view; set close together they exaggerate the depth and distort the box.</p>
      <p>Seen from far above or below, a tall object’s verticals also converge, toward a third vanishing point above or below the picture: <b>three-point perspective</b>, the view of 4.13. Perspective is a tool for convincing space, but many strong 2-D works bend or ignore it, flattening space or mixing viewpoints on purpose.</p>`,
    cam: { target: [ST.twopt, 4.6, 0], az: -4, el: 6, dist: 54 }, lit: 'vp2', look: {}, scene: 'twopt',
    fig: 'Two vanishing points',
  },
  {
    kicker: '4.12', title: 'Foreshortening', sub: 'length lost to depth',
    body: `
      <p class="lede">A form pointing toward or away from the viewer looks shorter than its true length, and its nearer end looks larger. Drawing that is <b>foreshortening</b>.</p>
      <p>The figure tips a card back from upright. Ignoring perspective’s convergence, a length tipped θ away from the picture plane is drawn cos θ as long: at 60° the ${M.CARD.h}-unit card is drawn ${f(M.CARD.h * M.shortOf(60), 0)} units tall (cos 60° = ${f(M.shortOf(60), 2)}); at ${M.CARD.tilt[1]}° it is ${f(M.CARD.h * M.shortOf(M.CARD.tilt[1]), 2)} (× ${f(M.shortOf(M.CARD.tilt[1]), 2)}). Its width, which does not tip, stays the same. The circle on it becomes an <b>ellipse</b> whose short axis is cos θ of its long one.</p>
      <ul>
        <li>An arm pointed at the viewer: the hand looms, the forearm almost disappears, and the forms <b>overlap</b> one another.</li>
        <li>A tabletop seen from a chair: far deeper in reality than on paper.</li>
        <li>The top of a cup or a wheel turned away: an ellipse, flatter the closer it is to eye level.</li>
      </ul>
      <p>The usual mistake is to draw what you know (an arm is long) instead of what you see. <b>Sighting</b> helps: hold a pencil at arm’s length, measure one part against another, and transfer the comparison. Exaggerated foreshortening, with the near part made even bigger, is a way to make a form burst toward the viewer.</p>`,
    cam: { target: [ST.fore, 4.6, 0], az: -14, el: 12, dist: 48 }, lit: 'drawn', look: {}, scene: 'fore',
    fig: 'Tipped away, drawn shorter',
  },
  {
    kicker: '4.13', title: 'Viewpoint', sub: 'eye level, bird’s-eye and worm’s-eye',
    body: `
      <p class="lede">Where the viewer stands is a compositional decision. Raise or lower the eye and the horizon moves, different faces of things appear, and the subject’s character changes.</p>
      <p>The figure keeps one ${M.BLOCK.w} × ${M.BLOCK.h} × ${M.BLOCK.d} m block and moves the eye; the sheet beside it is the picture that eye would make.</p>
      <ul>
        <li><b>Eye level</b> (${view('level').eye} m, a standing adult): ordinary and neutral. The horizon crosses the block at exactly ${view('level').eye} m, because anything at the eye’s height lies on the horizon line. For the same reason, on level ground, the heads of standing adults the same height as the viewer line up along the horizon, near or far.</li>
        <li><b>Bird’s-eye view</b> (${view('bird').eye} m): from above. The top shows, the horizon rides high or leaves the picture, and the subject can look small, mapped or vulnerable.</li>
        <li><b>Worm’s-eye view</b> (${view('worm').eye} m): from near the ground. The horizon drops low, the block towers, and vertical edges begin to converge upward. The subject looks monumental or threatening.</li>
      </ul>
      <p>An unexpected viewpoint is one of the simplest ways to make a familiar subject new. Trying a subject from several viewpoints is a direct form of <b>experimentation</b>, and a series of works can turn on how viewpoint changes meaning.</p>`,
    cam: { target: [ST.view - 1.8, 4.4, 0], az: -6, el: 8, dist: 66 }, lit: 'eye', look: {}, scene: 'view',
    fig: 'Three heights of the eye',
  },
  {
    kicker: '4.14', title: 'Thumbnails and studies', sub: 'planning a composition before making it',
    body: `
      <p class="lede">Compositions are rarely right the first time. <b>Thumbnails</b> are small, fast sketches of a composition’s big shapes, made to compare options before committing to one.</p>
      <p>The figure tries ${M.THUMBS.length} arrangements of the same three things (a subject, a dark bar and a horizon), then works each up at the size of a study in turn:</p>
      <ol>${M.THUMBS.map(t => `<li>${t.name}</li>`).join('')}</ol>
      <ul>
        <li>Draw thumbnails in the <b>same aspect ratio</b> as the final work, with the frame drawn first, or the plan will not transfer.</li>
        <li>Keep them small and simple: big shapes and three or four values, no detail. The point is the structure.</li>
        <li>Change one thing at a time: the crop, the viewpoint, the horizon, the size of the subject, the pattern of light and dark.</li>
      </ul>
      <p>A <b>compositional study</b> takes the strongest thumbnail further: larger, with value worked out, sometimes color, in the materials of the final piece. Studies show problems while they are still cheap to fix.</p>
      <p>This is <b>practice, experimentation and revision</b> in the College Board’s sense, and it can be shown. The 15 Sustained Investigation images may include details and process images, so a page of thumbnails beside the finished work is visual evidence of how the composition was found.</p>`,
    cam: { target: [ST.thumbs - 0.6, 5, 0], az: -4, el: 6, dist: 64 }, lit: 'pick', look: {}, scene: 'thumbs',
    fig: 'Six plans and a study',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const foc = s => { const q = M.cycle(s, 'thirds', M.FOCAL.length); return M.FOCAL[q.go > 0.5 ? q.next : q.k]; };
const fmt = s => { const q = M.cycle(s, 'format', M.FORMATS.length, 0.7); return M.FORMATS[q.go > 0.5 ? q.next : q.k]; };
const crop = s => { const q = M.cycle(s, 'crop', M.CROPS.length); return M.CROPS[q.go > 0.5 ? q.next : q.k]; };
const gold = s => M.SQUARES[M.cycle(s, 'golden', M.GOLD.n).k];
const lay = s => { const q = M.cycle(s, 'grid', M.LAYOUTS.length, 0.7); return M.LAYOUTS[q.go > 0.5 ? q.next : q.k]; };
const dW = s => M.dAt(M.clk(s, 'weight'));
const stop = s => { const p = M.pathAt(M.clk(s, 'path')); return M.STOPS[p.move > 0.5 ? p.next : p.k]; };
const gap = s => M.gapAt(M.clk(s, 'negative'));
const cues = s => { const on = M.cuesAt(M.U(s, 'depth')); return M.CUES.filter(q => on[q.key] > 0.5).map(q => q.name).join(', ') || 'none'; };
const one = s => { const c = M.oneAt(M.clk(s, 'onept')); return M.showsOf(c.x, c.y, M.ONE.box[0], M.ONE.box[1], M.ONE.hz); };
const two = s => { const c = M.twoAt(M.clk(s, 'twopt')); return c.y + M.TWO.edge < M.TWO.hz ? 'top' : c.y > M.TWO.hz ? 'underside' : 'neither top nor underside'; };
const tilt = s => M.tiltOf(M.clk(s, 'fore'));
const vw = s => { const v = M.viewAt(s); return { ...v, name: M.VIEWS[v.go > 0.5 ? v.next : v.k].name }; };
const thumb = s => { const q = M.thumbAt(s); return q.go > 0.5 ? q.next : q.k; };
const shows = o => ['top', 'bottom', 'left', 'right'].filter(k => o[k]).map(k => k === 'bottom' ? 'underside' : `${k}${k === 'top' ? '' : ' side'}`).join(' and ') || 'only its front';
export const PLATES = {
  plane: { text: 'The picture plane: the flat surface of the work. Here a 3:2 rectangle, the format of a 35 mm film frame.', facts: () => [['size', `${M.PLANE.w} × ${M.PLANE.h}`], ['aspect ratio', f(M.PLANE.w / M.PLANE.h, 2)]] },
  horizon: { text: 'The horizon line: where the ground meets the sky. Through the middle it splits the plane in half; on a third line it gives more room to sky or to ground.', facts: s => [['height', `${f(M.horizonOf(foc(s)), 2)} of the way up`]] },
  thirdsGrid: { text: 'The grid of thirds: two vertical and two horizontal lines dividing the plane into nine equal parts. Their four crossings are the usual places for a focal point.', facts: () => [['verticals at', `${f(M.PLANE.w / 3, 0)} and ${f(2 * M.PLANE.w / 3, 0)} across`], ['horizontals at', `${f(M.PLANE.h / 3, 2)} and ${f(2 * M.PLANE.h / 3, 2)} up`]] },
  focal: { text: 'The focal point: the area of greatest emphasis, where the eye lands first. Moving it changes the balance and the space of the whole picture.', facts: s => { const p = foc(s); return [['now on', p.name], ['effect', p.note]]; } },
  format: { text: 'The format: the shape and size of the picture plane. Its aspect ratio is width ÷ height.', facts: s => { const F = fmt(s), z = M.sizeOf(F); return [['format', F.name], ['width ÷ height', f(M.ratioOf(F), 3)], ['drawn at', `${f(z.w, 2)} × ${f(z.h, 2)}`]]; } },
  ghosts: { text: 'The five standard formats outlined at the same area, so only their shape differs.', facts: () => [['area', `${M.FMT_AREA} square units each`]] },
  subject: { text: 'One subject at the center of each format. In a wide format the space beside it dominates; in a tall one, the space above and below.', facts: s => [['format', fmt(s).name]] },
  field: { text: 'The field: everything the artist could include, before any crop.', facts: () => [['size', `${M.FIELD.w} × ${M.FIELD.h}`]] },
  subjectC: { text: 'The subject: one disc, never moved. Only the crop changes how big and how central it seems.', facts: s => [['share of the crop', pc(M.subjShare(crop(s)))]] },
  cropFrame: { text: 'The crop: the frame that decides what is in the picture. Everything outside it is cut away.', facts: s => { const C = crop(s); return [['crop', C.name], ['size', `${C.w} × ${C.h}`], ['subject fills', pc(M.subjShare(C))], ['effect', C.note]]; } },
  gold: { text: 'A golden rectangle: its long side is φ ≈ 1.618 times its short side.', facts: () => [['sides', `${f(M.PHI * M.GOLD.h, 3)} × ${M.GOLD.h}`], ['φ', f(M.PHI, 6)]] },
  squares: { text: 'Squares cut from the golden rectangle in turn. Each square’s side is the short side of the rectangle it was cut from; each is 1 ÷ φ the size of the one before.', facts: s => { const q = gold(s); return [['square side', f(q.s, 3)], ['shrinks by', `× ${f(1 / M.PHI, 3)} each time`]]; } },
  rest: { text: 'The rectangle left over after each cut: golden again, because φ − 1 = 1 ÷ φ.', facts: s => { const r = gold(s).rest; return [['sides', `${f(Math.max(r.w, r.h), 3)} × ${f(Math.min(r.w, r.h), 3)}`], ['ratio', f(Math.max(r.w, r.h) / Math.min(r.w, r.h), 3)]]; } },
  thirdsLine: { text: 'The golden section of the width (red, 0.618 across) against the two-thirds line (grey, 0.667): close, but not the same.', facts: () => [['golden section', f(M.GOLDEN_CUT, 3)], ['two thirds', f(2 / 3, 3)], ['difference', `${f((2 / 3 - M.GOLDEN_CUT) * M.PHI * M.GOLD.h, 2)} units on this rectangle`]] },
  page: { text: 'A letter-size page with equal margins all round.', facts: () => [['page', `${M.PAGE.w} × ${M.PAGE.h} in`], ['margins', `${M.PAGE.m} in`], ['live area', `${M.LIVE.w} × ${M.LIVE.h} in`]] },
  columns: { text: 'The grid: four columns and five rows inside the margins, separated by gutters. Columns and rows together make modules.', facts: () => [['column', `${M.COL} in`], ['row', `${M.ROW} in`], ['gutter', `${M.PAGE.gut} in`]] },
  img: { text: 'The image block: always a whole number of columns and rows wide, so it lines up with the text however the layout changes.', facts: s => { const L = lay(s), [, cs, , rs] = L.img; return [['layout', L.name], ['spans', `${cs} columns × ${rs} rows`], ['size', `${M.spanW(cs)} × ${M.spanH(rs)} in`]]; } },
  blocks: { text: 'The title and text blocks: each starts and ends on the grid, which keeps their edges aligned.', facts: s => [['title spans', `${lay(s).head[1]} column${lay(s).head[1] > 1 ? 's' : ''}`]] },
  fulcrum: { text: 'The center of the picture plane: visual weight turns about it, as on a seesaw.', facts: () => [] },
  wplane: { text: 'The picture plane, balanced on its center. It tips toward the side whose weight × distance is greater (a hypothetical rule of thumb).', facts: s => [['left', f(M.MOM_L, 1)], ['right', f(M.weightOf(M.RIGHT) * dW(s), 1)]] },
  heavy: { text: 'A big, light square: large, but close in value to its ground and near the center.', facts: () => [['area', `${M.LEFT.side ** 2}`], ['value factor', `${M.LEFT.value}`], ['distance', `${M.LEFT.d}`], ['weight × distance', `${M.MOM_L}`]] },
  dense: { text: 'A small, dark square: a quarter the area, but dark against the pale ground. Far enough out, it balances the big one.', facts: s => [['area', `${M.RIGHT.side ** 2}`], ['value factor', `${M.RIGHT.value}`], ['distance now', f(dW(s), 2)], ['balances at', f(M.D_EVEN, 2)]] },
  pplane: { text: 'A picture plane composed to move the eye in a loop. The pale block at the lower right is quiet: the path skips it.', facts: () => [] },
  focal2: { text: 'The focal point: the strongest contrast in the picture, and the first stop.', facts: () => [['stop', '1']] },
  diag: { text: 'A diagonal line: active and directional, it leads the eye from the focal point down to the left.', facts: () => [['stop', '2']] },
  bar: { text: 'A tall dark bar near the left edge: it catches the eye before it leaves and turns it upward.', facts: () => [['stop', '3']] },
  row: { text: 'Three repeated discs: repetition sets up a rhythm that carries the eye across and back to the start.', facts: () => [['stop', '4']] },
  eyepath: { text: 'The eye path: a likely route, from the focal point round the picture and back. A closed path keeps the eye inside the frame.', facts: s => { const q = stop(s); return [['now', q.name], ['why', q.why]]; } },
  negplane: { text: 'The picture plane: every part of it is positive shape or negative space.', facts: () => [['size', `${M.NEG.side} × ${M.NEG.side}`]] },
  shapes: { text: 'The positive shapes: four dark squares in the corners.', facts: s => [['side', f(M.squareOf(gap(s)), 2)], ['share of the plane', pc(M.posShare(gap(s)))]] },
  cross: { text: 'The negative space: the gap between the squares, which reads as a cross once you look at it.', facts: s => [['width', f(gap(s), 2)], ['share of the plane', pc(1 - M.posShare(gap(s)))]] },
  depthPlane: { text: 'A flat picture plane with a ground below the horizon. The depth is all illusion.', facts: () => [] },
  horizon2: { text: 'The horizon: shapes on the ground sit higher, closer to it, the farther away they are meant to be.', facts: () => [] },
  shapes5: { text: 'Identical shapes. Only the cues of overlap, size, placement and haze make some look farther away.', facts: s => [['cues on', cues(s)], ['size step', `× ${M.DEPTH.shrink}`]] },
  far: { text: 'The farthest shape: smallest, highest, behind the others, and palest.', facts: () => [['size', `${f(M.scaleOf(M.DEPTH.n - 1), 2)} of the nearest`], ['faded', pc(M.hazeOf(M.DEPTH.n - 1))]] },
  onePlane: { text: 'The picture plane: the box is drawn on it, flat.', facts: () => [] },
  horizon1: { text: 'The horizon line, at the viewer’s eye level. Above it we see undersides; below it, tops.', facts: () => [['height', `${M.ONE.hz}`]] },
  vp1: { text: 'The vanishing point: where all edges running straight back from the viewer meet.', facts: () => [['on', 'the horizon line']] },
  orth1: { text: 'Orthogonals: the receding lines, drawn from each corner of the front face to the vanishing point.', facts: () => [['all meet at', 'the vanishing point']] },
  box1: { text: 'The box in one-point perspective: the front face keeps its true shape; the back face is the front scaled toward the vanishing point.', facts: s => [['front face', `${M.ONE.box[0]} × ${M.ONE.box[1]}`], ['back face scale', `${M.ONE.k}`], ['we see', shows(one(s))]] },
  twoPlane: { text: 'The picture plane for the two-point drawing.', facts: () => [] },
  horizon3: { text: 'The horizon line at eye level: both vanishing points sit on it.', facts: () => [['height', `${M.TWO.hz}`]] },
  vp2: { text: 'Two vanishing points: one for each set of the box’s horizontal edges.', facts: () => [['apart', `${2 * M.TWO.vp} units`]] },
  lines2: { text: 'Construction lines from the box’s edges to the vanishing points. The far corner is where the lines to opposite vanishing points cross.', facts: () => [] },
  box2: { text: 'The box corner-on: vertical edges stay vertical; horizontal edges recede to two vanishing points.', facts: s => [['leading edge', `${M.TWO.edge} units`], ['we see', `two sides and the ${two(s)}`]] },
  table: { text: 'The tabletop the card stands on.', facts: () => [] },
  card: { text: 'The card, hinged at its bottom edge and tipping back away from the picture plane.', facts: s => [['true height', `${M.CARD.h}`], ['tipped', `${Math.round(tilt(s))}°`]] },
  drawn: { text: 'The drawing of the card: its height shrinks to cos θ of the true height; its width does not change; the circle becomes an ellipse.', facts: s => [['drawn height', f(M.CARD.h * M.shortOf(tilt(s)), 2)], ['cos θ', f(M.shortOf(tilt(s)), 2)]] },
  ruler: { text: 'The true height (grey) against the drawn height (red).', facts: s => [['true', `${M.CARD.h}`], ['drawn', f(M.CARD.h * M.shortOf(tilt(s)), 2)]] },
  ground5: { text: 'Level ground, shared by the eye and the block.', facts: () => [] },
  block: { text: 'A block, turned so two of its sides face the eye.', facts: () => [['size', `${M.BLOCK.w} × ${M.BLOCK.h} × ${M.BLOCK.d} m`]] },
  eye: { text: 'The eye: its height decides the viewpoint. It stays the same distance from the block’s center and looks at it.', facts: s => { const v = vw(s); return [['eye height', `${f(v.eye, 1)} m`], ['view', v.name]]; } },
  level: { text: 'Eye level: a level line from the eye. In the drawing it is the horizon line.', facts: s => [['height', `${f(vw(s).eye, 1)} m`]] },
  drawing: { text: 'The picture this eye would make, by projecting each corner of the block toward the eye onto the picture plane.', facts: s => [['view', vw(s).name]] },
  thumbsA: { text: 'Six thumbnails: the same subject, bar and horizon arranged six ways.', facts: () => [['format', '3:2, the same as the study']] },
  pick: { text: 'The thumbnail being weighed. Each is tried at a larger size before one is chosen.', facts: s => [['thumbnail', `${thumb(s) + 1} of ${M.THUMBS.length}`], ['plan', M.THUMBS[thumb(s)].name]] },
  study: { text: 'The compositional study: the plan worked up larger, so its balance and space can be judged.', facts: s => [['from thumbnail', `${thumb(s) + 1}`]] },
};
