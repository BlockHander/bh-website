// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const K = k => M.KEYS.find(x => x.key === k);
const rng = k => { const [a, b] = M.rangeOf(M.KEYS.findIndex(x => x.key === k)); return `${a}–${b}`; };

export const PAGES = [
  {
    kicker: 'Chapter 1', title: 'Elements of 2-D design', sub: 'the parts every flat work is made of',
    body: `
      <p class="lede">A 2-D work exists on a flat surface: a sheet of paper, a canvas, a print, a screen, a photograph, a page layout. Everything in it is built from a short list of parts, the <b>elements</b>.</p>
      <p>The figure builds the first few from nothing. A <b>point</b> marks one position. Moved, it leaves a <b>line</b>. Closed, the line bounds a <b>shape</b>. Filled, the shape takes a <b>value</b>, a degree of light or dark (here step ${M.INTRO.valueStep} of a ${M.STEPS}-step scale). The other elements follow the same way: planes and layers, implied form, texture, space, opacity and transparency, and time.</p>
      <p>On the AP 2-D Art and Design portfolio there is no written exam. Readers score your images, and one thing they look for in every one is <b>visual evidence of 2-D skills</b>: the elements and principles applied with control and on purpose. This chapter is the elements; Chapter 2 is the principles that arrange them, and color has a chapter of its own.</p>
      <p>The goal of the chapter is a working vocabulary: to see each element in a work, name it exactly, and say what it does there, which is also what your own written statements and your teacher’s critiques will ask of you.</p>`,
    cam: { target: [ST.intro, 3.4, 0], az: -6, el: 8, dist: 34 }, lit: 'line0', look: {}, scene: 'intro',
    fig: 'Point, line, shape, value',
  },
  {
    kicker: '1.1', title: 'What readers score', sub: 'the 2-D skills: elements, principles and four levels',
    body: `
      <p class="lede">The College Board defines 2-D skills as “the application of two-dimensional elements and principles.” Its list is the vocabulary of the whole course.</p>
      <ul>
        <li><b>Elements</b> (${M.ELEMENTS.length}): ${M.ELEMENTS.map(e => e.name).join(', ')}.</li>
        <li><b>Principles</b> (${M.PRINCIPLES.length}): unity, variety, rhythm, movement, proportion, scale, balance, emphasis, contrast, repetition, figure/ground relationship, connection, juxtaposition, hierarchy.</li>
      </ul>
      <p>Elements are the parts; principles are how the parts are arranged. A diagonal line is an element; the movement it sends across the page is a principle at work.</p>
      <p>Both sections of the portfolio score these skills. In the Sustained Investigation (${pc(M.PORTFOLIO.si)} of the score, ${M.PORTFOLIO.siImages} images) they are row D of the rubric, scored 1 to 3; in Selected Works (${pc(M.PORTFOLIO.sw)}, ${M.PORTFOLIO.swWorks} works) they are criterion B of one holistic score from 1 to 5. The rubric describes skill in four words, and its terminology list defines each:</p>
      ${tbl(['level', 'means'], M.LEVELS.map(l => [l.name, l.means]))}
      <p>Row D’s decision rules: if no works show good (proficient) skills, 1 point; if some show good skills but none advanced, 2 points; if some show advanced skills, 3 points only when the works across the whole section show a range of good to advanced skills, and 2 otherwise. Skill is judged from the images alone: readers look for the visual evidence, so it must be visible in the work, not only described.</p>`,
    cam: { target: [ST.vocab + 3.2, 3.6, 0], az: -4, el: 6, dist: 62 }, lit: 'now', look: {}, scene: 'vocab',
    fig: 'The vocabulary of 2-D skills',
  },
  {
    kicker: '1.2', title: 'Point', sub: 'a position; a row of points; points massed into tone',
    body: `
      <p class="lede">A <b>point</b> is the simplest element: a single position on the picture plane, usually made visible as a small dot or mark.</p>
      <p>On its own a point is a focus. Where it sits matters: near the center of a format it feels settled; near an edge or corner it pulls the eye there and sets up tension with the edge. The red point in the figure wanders its frame to show that position, not size, is what a point is.</p>
      <p>Points also work in groups:</p>
      <ul>
        <li><b>Points in a row</b> imply a line. The ${M.ROW_N} points in the middle frame never touch, yet the eye joins them into a curve. That is an implied line (page 1.3).</li>
        <li><b>Points massed</b> make tone. In <b>stippling</b>, value comes from the density of dots: the closer together, the darker the area reads. The right frame fills with ${M.STIP.n} dots, sparse at the left and dense at the right, and a gradient from light to dark appears without a single grey mark.</li>
      </ul>
      <p>The same idea runs through printing and screens. A halftone print builds an image from dots of different sizes, and a digital image is a grid of pixels, each a point of one value. Seen from far enough away, points stop being points and become area, value and texture.</p>`,
    cam: { target: [ST.point, 3.0, 0], az: -4, el: 6, dist: 46 }, lit: 'stipple', look: {}, scene: 'point',
    fig: 'A point, a row, a tone',
  },
  {
    kicker: '1.3', title: 'Line', sub: 'actual, implied, contour and gesture',
    body: `
      <p class="lede">A <b>line</b> is a point in motion: a path with length and direction, much longer than it is wide. Lines describe edges, lead the eye, and carry feeling.</p>
      <ul>
        <li>An <b>actual line</b> is really there: a continuous mark of pencil, ink, thread, a vector stroke, the edge of a cut.</li>
        <li>An <b>implied line</b> is not drawn but read. Dashes with gaps, a row of points, edges of separate shapes that line up, or the direction of a figure’s gaze or pointing hand: the eye closes the gaps and follows the line anyway. In the figure the dashes appear, then the line the eye completes fades in.</li>
        <li>A <b>contour line</b> follows the edges of a form, outer and inner, slowly and accurately. A blind contour is drawn without looking at the paper; cross-contour lines run across a surface to describe its curve.</li>
        <li>A <b>gesture line</b> is fast and loose. It catches movement, weight and pose rather than exact edges, often in seconds.</li>
      </ul>
      <p>The kinds can overlap: an actual line may also be a contour. For the portfolio, what counts is control: lines chosen for what they do, and doing it consistently across the works.</p>`,
    cam: { target: [ST.lines, 3.0, 0], az: -4, el: 6, dist: 52 }, lit: 'implied', look: {}, scene: 'lines',
    fig: 'Four kinds of line',
  },
  {
    kicker: '1.3', title: 'Line weight, quality and direction', sub: 'thick and thin, smooth and jagged, flat and diagonal',
    body: `
      <p class="lede">Two lines along the same path can say different things. Their weight, quality and direction carry the difference.</p>
      <p><b>Line weight</b> is how thick and dark a line is. With a pencil, brush or pressure-sensitive stylus it follows pressure: in the figure the pen presses lightly at the ends and fully in the middle, and the stroke swells from a half-width of ${M.W.min} to ${M.W.max} (the figure’s units). Varied weight can suggest light and shadow (thinner where light hits an edge, heavier on the shadow side and where forms overlap) and can push lines forward or back.</p>
      <p><b>Line quality</b> is a line’s character: smooth or jagged, continuous or broken, confident or hesitant, mechanical or hand-drawn. A jagged line reads as tense, a smooth one as calm.</p>
      <p><b>Direction</b> carries a feeling of its own:</p>
      ${tbl(['direction', 'tends to read as'], Object.entries(M.DIR))}
      <p>The red line in the figure turns half a turn: horizontal, through the diagonals, upright, and back. Diagonals are why a composition with leaning forms feels active; Chapter 2 picks this up as movement.</p>`,
    cam: { target: [ST.weight, 2.4, 0], az: -4, el: 6, dist: 48 }, lit: 'stroke', look: {}, scene: 'weight',
    fig: 'Pressure into weight',
  },
  {
    kicker: '1.4', title: 'Shape', sub: 'geometric and organic',
    body: `
      <p class="lede">A <b>shape</b> is a flat, enclosed area: it has height and width but no depth. A line can bound it, or a change of value, color or texture can.</p>
      <ul>
        <li><b>Geometric shapes</b> are regular and measurable: circles, squares, triangles, rectangles. They read as made, ordered and precise, and fill logos, signage and architecture.</li>
        <li><b>Organic shapes</b> are irregular and free-flowing, like leaves, clouds, puddles or bodies. They read as natural, soft or alive.</li>
      </ul>
      <p>The figure loosens one square into a free outline and back. Nothing changes but the edge, yet the character of the shape changes completely. Shapes can also be <b>abstract</b> (simplified from something real) or <b>nonobjective</b> (based on nothing seen).</p>
      <p>Contrasting the two kinds in one work is a common strategy: a crisp geometric frame around organic forms, or one organic shape in a grid of rectangles, where the odd one out becomes the focal point.</p>`,
    cam: { target: [ST.shape, 3.2, 0], az: -4, el: 6, dist: 44 }, lit: 'morph', look: {}, scene: 'shape',
    fig: 'Geometric to organic',
  },
  {
    kicker: '1.4', title: 'Positive and negative shape', sub: 'the shape, and the shape around it',
    body: `
      <p class="lede">Every shape inside a format makes two shapes: the <b>positive shape</b> (the figure, the thing) and the <b>negative shape</b> (the area around it, out to the edges).</p>
      <p>In the figure the red positive shape lifts out of its format. What is left, in blue, is not empty: it is a shape with an edge of its own, and that edge is exactly the positive shape’s. The two always share their boundaries, so changing one changes the other.</p>
      <p>Strong designers shape the negative areas on purpose. Let a form touch or crop at the edge of the format and the negative space splits into separate shapes; leave too even a margin and the negative space goes dull. A useful check while revising: squint, or turn the work upside down, and look only at the negative shapes. Are they varied and interesting, or leftover?</p>
      <p>When positive and negative are balanced so evenly that either can be read as the figure, the result is an ambiguous figure/ground relationship, one of the principles in Chapter 2.</p>`,
    cam: { target: [ST.posneg + 2.4, 3.4, 0], az: -14, el: 10, dist: 40 }, lit: 'negative', look: {}, scene: 'posneg',
    fig: 'Positive lifted from negative',
  },
  {
    kicker: '1.5', title: 'Plane and layer', sub: 'flat surfaces, stacked',
    body: `
      <p class="lede">A <b>plane</b> is a flat surface. The most important one is the <b>picture plane</b>, the surface of the work itself; every other plane in a 2-D work is shown on it or built up on it.</p>
      <p>A <b>layer</b> is a plane over another plane. 2-D work is full of them:</p>
      <ul>
        <li><b>Collage</b>: papers and photographs glued one over another.</li>
        <li><b>Digital layers</b>: images, type and adjustments stacked in editing software, each changed without touching the rest.</li>
        <li><b>Printmaking</b>: one color or block printed over another.</li>
        <li><b>Paint</b>: glazes and washes over an underpainting.</li>
      </ul>
      <p>The figure pulls ${M.LAYERS.length} planes apart, then presses them flat. Order decides what shows: the front plane covers whatever is under it, and a hole cut in the middle plane lets the back plane show through. Pressed flat, the stack is one picture, but its order still reads as near and far.</p>
      <p>Your Sustained Investigation can show process this way: an image of a work before and after a layer is added is visual evidence of practice and revision.</p>`,
    cam: { target: [ST.layers, 3.2, 1.6], az: -38, el: 14, dist: 38 }, lit: 'middle', look: {}, scene: 'layers',
    fig: 'Three planes, pulled apart',
  },
  {
    kicker: '1.6', title: 'Form', sub: 'volume implied on a flat surface',
    body: `
      <p class="lede">A <b>form</b> has three dimensions: height, width and depth. A 2-D work cannot have real depth, so it <b>implies</b> form, mostly with value.</p>
      <p>The figure sets a flat circle (a shape) beside the same circle modeled with six values. The second reads as a sphere, yet it is as flat as the first: drag the figure to turn it and see.</p>
      ${tbl(['part', 'step', 'where it falls'], [
        ['highlight', M.SPHERE.highlight, 'the brightest spot, facing the light'],
        ['light', M.SPHERE.light, 'the side turned toward the light'],
        ['halftone', M.SPHERE.halftone, 'where the surface turns away'],
        ['core shadow', M.SPHERE['core shadow'], 'the darkest band on the form, where it faces away'],
        ['reflected light', M.SPHERE['reflected light'], 'light bounced back from the ground, at the shadow edge'],
        ['cast shadow', M.SPHERE['cast shadow'], 'on the ground, away from the light'],
      ])}
      <p>The steps are on a 1-to-${M.STEPS} value scale (page 1.7), chosen for the figure. Two common slips: making the reflected light as bright as the lit side (it belongs to the shadow: here step ${M.SPHERE['reflected light']}, lighter than the core shadow’s ${M.SPHERE['core shadow']} but far darker than the light’s ${M.SPHERE.light}), and drawing a dark outline all the way around, which flattens the form back into a shape.</p>
      <p>As the light swings, every value moves with it: the highlight toward the light, the cast shadow away. Consistent light across a whole work is visual evidence of skill.</p>`,
    cam: { target: [ST.form, 3.2, 0], az: -4, el: 6, dist: 40 }, lit: 'sphere', look: {}, scene: 'form',
    fig: 'A circle becomes a sphere',
  },
  {
    kicker: '1.7', title: 'Value and value contrast', sub: 'the value scale; contrast makes things visible',
    body: `
      <p class="lede"><b>Value</b> is how light or dark something is, from white to black. Every color has a value too (Chapter 3), which is why a photograph turned to greyscale still reads.</p>
      <p>A <b>value scale</b> divides the range into even steps. The figure’s has ${M.STEPS}: step 1 white, step ${M.STEPS} black, step ${(M.STEPS + 1) / 2} the middle grey. Making one, by hand, with each step looking evenly spaced from the next, is a standard exercise in control.</p>
      <p><b>Value contrast</b> is the difference between neighboring values. The figure fixes a square at step ${M.CONTRAST.fig} and sweeps the ground beneath it from 1 to ${M.STEPS}. At either end of the scale the square is plainest, with ${M.CONTRAST.fig - 1} steps of contrast; as the ground nears step ${M.CONTRAST.fig} the edge fades, and when they match the square disappears.</p>
      <ul>
        <li><b>High contrast</b> (values far apart) makes edges sharp and draws the eye: the strongest contrast in a work is often its focal point.</li>
        <li><b>Low contrast</b> (values close together) makes edges soft, quiet and atmospheric, and lets shapes merge.</li>
      </ul>
      <p>A quick check for any work: photograph it in greyscale. If the important parts do not stand out, the values are too close, whatever the colors are.</p>`,
    cam: { target: [ST.value, 3.6, 0], az: -4, el: 6, dist: 42 }, lit: 'ground', look: {}, scene: 'value',
    fig: 'One figure, a sweeping ground',
  },
  {
    kicker: '1.7', title: 'High key, low key, chiaroscuro', sub: 'the range of values a work uses',
    body: `
      <p class="lede">A work’s <b>key</b> is the part of the value scale it lives in. The same subject in a different key feels different.</p>
      <ul>
        <li><b>High key</b>: mostly light values. In the figure, steps ${rng('high')} only. It reads as airy, bright, soft or calm.</li>
        <li><b>Low key</b>: mostly dark values, steps ${rng('low')} here. It reads as somber, mysterious or intimate.</li>
        <li><b>Chiaroscuro</b> (Italian for “light-dark”): strong contrasts of light and shadow that model form dramatically, here the whole range, steps ${rng('chiaro')}, with the light falling from step ${K('chiaro').tones.light} to ${K('chiaro').tones['core shadow']} across the form and a dark ground. Its most extreme form, mostly darkness with a few lit areas, is called tenebrism, associated with Caravaggio.</li>
      </ul>
      <p>The figure keeps the sphere’s arrangement and changes only its values; the red bracket marks the steps each key uses.</p>
      <p>Choosing a key is a decision about mood, and it can be part of an inquiry: a student investigating memory might keep a series high key and washed out, then move to low key for the memories that are harder to face. Writing that choice down is evidence that a skill serves the idea.</p>`,
    cam: { target: [ST.key, 3.0, 0], az: -4, el: 6, dist: 38 }, lit: 'bracket', look: {}, scene: 'key',
    fig: 'One sphere, three keys',
  },
  {
    kicker: '1.8', title: 'Texture', sub: 'actual, simulated and invented',
    body: `
      <p class="lede"><b>Texture</b> is the quality of a surface: rough, smooth, soft, grainy, slick. In 2-D work it comes in three kinds.</p>
      ${tbl(['kind', 'what it is', 'examples'], [
        ['actual', 'physically there: it can be felt', 'thick paint (impasto), collage, sand in paint, embroidery, embossed paper'],
        ['simulated', 'drawn or photographed to look like a real surface', 'wood grain drawn in pencil, a painted fur, a photograph of rust'],
        ['invented', 'a pattern of marks that imitates no real surface', 'hatching, repeated symbols, a digital pattern'],
      ])}
      <p>The figure runs a fingertip across all three panels. Over the actual texture it rises and falls with the ridges; over the other two it stays level, because they are flat. Simulated and invented texture are <b>visual</b>: seen, not felt.</p>
      <p>On the portfolio, readers see only a digital image, so actual texture has to be photographed to show: light from a low angle across the surface throws the raised parts into relief, and a detail image can show it close up. Texture also changes value: a rough area catches small shadows and reads darker than a smooth one of the same material.</p>`,
    cam: { target: [ST.texture, 2.6, 0], az: -8, el: 26, dist: 46 }, lit: 'tactual', look: {}, scene: 'texture',
    fig: 'Felt and seen',
  },
  {
    kicker: '1.9', title: 'Space', sub: 'positive and negative; shallow and deep; implied depth',
    body: `
      <p class="lede"><b>Space</b> is the area around, between and within things. In 2-D work it has two senses: the flat space of the surface, and the illusion of depth.</p>
      <p><b>Positive and negative space</b> work like positive and negative shape (page 1.4): the areas things occupy, and the areas around them. Generous negative space can isolate and emphasize a subject; crowded space can feel busy or tense.</p>
      <p><b>Shallow and deep space.</b> In shallow space everything sits close to the picture plane, like shapes on a wall; in deep space the picture seems to open back like a window. The figure moves three shapes between the two. Flat: one size, one baseline, one value. Deep, the shapes use four cues to depth:</p>
      <ul>
        <li><b>Overlap</b>: a shape that covers another reads as in front.</li>
        <li><b>Size</b>: the same thing drawn smaller reads as farther away.</li>
        <li><b>Placement</b>: higher on the picture plane (nearer the horizon) reads as farther.</li>
        <li><b>Value and detail</b>: distant things are lighter, lower in contrast and less detailed (atmospheric perspective).</li>
      </ul>
      <p>None of these is real depth; the space is <b>implied</b>. Linear perspective, the strongest cue, gets its own pages in Chapter 4.</p>`,
    cam: { target: [ST.space, 3.2, 0], az: -4, el: 6, dist: 38 }, lit: 'snear', look: {}, scene: 'space',
    fig: 'Shallow to deep',
  },
  {
    kicker: '1.10', title: 'Opacity and transparency', sub: 'what a plane hides, and what it lets through',
    body: `
      <p class="lede"><b>Opacity</b> is how much a plane hides what is behind it; <b>transparency</b> is how much it lets through. They are one scale seen from two ends: 100% opaque is not transparent at all.</p>
      <p>The figure turns a red plane from ${pc(M.OP.max)} opaque to ${pc(M.OP.min)} and back. Opaque, it simply covers the blue plane, and they read as two shapes, one in front. Transparent, the overlap appears as a <b>third shape</b> with a value and color of its own, and the two planes seem to pass through each other.</p>
      <p>Transparent layers also add up. On the right, sheets of the same tinted film each let through ${pc(1 - M.FILM.a)} of what is behind them. One sheet darkens the paper by ${pc(M.cover(1))}; where two overlap, ${pc(M.cover(2))} (not ${pc(2 * M.FILM.a)}); where three do, ${pc(M.cover(3))}. Each sheet passes ${pc(1 - M.FILM.a)} of what reaches it, so the light left is ${(1 - M.FILM.a).toFixed(1)} × ${(1 - M.FILM.a).toFixed(1)} × … and the darkening is 1 minus that.</p>
      <p>In practice: watercolor glazes, tracing and tissue paper, layer opacity in digital software, double exposures in photography, ink on acetate. Overlapping transparent planes are a way to show two things at once, or one thing through another, which often fits an idea about memory, identity or time.</p>`,
    cam: { target: [ST.trans, 3.2, 0], az: -4, el: 6, dist: 42 }, lit: 'frontop', look: {}, scene: 'trans',
    fig: 'Opaque to transparent',
  },
  {
    kicker: '1.11', title: 'Time', sub: 'sequence, implied motion, series',
    body: `
      <p class="lede">A still image is one moment, but 2-D work can still show <b>time</b>: change, order and motion.</p>
      <ul>
        <li><b>Sequence</b>: separate frames read in order, as in comics, storyboards and photo sequences. Time passes in the gaps between frames. In the figure the eye reads ${M.FRAMES} frames left to right, and a ball rises and falls across them. Eadweard Muybridge’s photographs of a galloping horse (${M.MUYBRIDGE}) split one motion into a sequence.</li>
        <li><b>Implied motion</b>: one frame suggests movement, with repeated and fading images (the ${M.GHOSTS} ghosts behind the ball), blur, speed lines, diagonals or a figure caught mid-step. Marcel Duchamp’s <i>Nude Descending a Staircase, No. 2</i> (${M.DUCHAMP}) overlaps many positions of one figure.</li>
        <li><b>Series</b>: several works made to be seen together, each a variation, so that change across them becomes part of the meaning. Claude Monet painted series of grainstacks in changing light and seasons (1890–91).</li>
      </ul>
      <p>Time is also built into the portfolio. Still images from video and animation are accepted, and a Sustained Investigation is itself a sequence over time: ${M.PORTFOLIO.siImages} images that show how an inquiry developed through practice, experimentation and revision. The order you present them in tells that story.</p>`,
    cam: { target: [ST.time, 3.0, 0], az: -4, el: 6, dist: 44 }, lit: 'playhead', look: {}, scene: 'time',
    fig: 'A sequence and one frame',
  },
];

const tones = s => { const c = M.cycle(s, 'key', M.KEYS.length); return M.KEYS[c.k]; };
export const PLATES = {
  point0: { text: 'A point: one position on the picture plane. Moved, it draws a line.', facts: () => [['dimensions', 'none: only a position']] },
  line0: { text: 'The line the moving point leaves. Closed, it bounds a shape.', facts: s => [['now', M.introStage(M.U(s, 'intro'))]] },
  shape0: { text: 'The shape the closed line bounds, then filled with a value.', facts: () => [['value', `step ${M.INTRO.valueStep} of ${M.STEPS}`]] },
  elements: { text: 'The thirteen elements of the CED’s 2-D skills: the parts a 2-D work is made of.', facts: () => [['count', `${M.ELEMENTS.length}`], ['color', 'its own chapter, Chapter 3']] },
  principles: { text: 'The principles: how the elements are arranged. Chapter 2.', facts: () => [['count', `${M.PRINCIPLES.length}`]] },
  now: { text: 'One element at a time, with what it is.', facts: s => { const e = M.ELEMENTS[M.cycle(s, 'vocab', M.ELEMENTS.length).k]; return [[e.name, e.is]]; } },
  levels: { text: 'The rubric’s four words for the level of skill the visual evidence shows, as its terminology defines them.', facts: () => M.LEVELS.map(l => [l.name, l.means]) },
  lone: { text: 'A lone point: its position, near the center or near an edge, sets up its tension with the format.', facts: s => { const [x, y] = M.pointAt(M.U(s, 'point')); return [['from the center', `${Math.hypot(x, y).toFixed(1)} units`]]; } },
  row: { text: 'Points in a row: they never touch, but the eye joins them into an implied line.', facts: s => [['shown', `${M.rowShown(M.U(s, 'point'))} of ${M.ROW_N}`]] },
  stipple: { text: 'Stippling: dots massed so that their density makes value. More dots, darker tone.', facts: s => [['dots', `${M.stipShown(M.U(s, 'point'))} of ${M.STIP.n}`], ['density', 'rising left to right']] },
  actual: { text: 'An actual line: a continuous mark, really drawn.', facts: () => [['examples', 'pencil, ink, thread, a vector stroke']] },
  implied: { text: 'An implied line: dashes with gaps. The eye closes them and reads one line.', facts: () => [['also', 'aligned edges, a row of points, a gaze']] },
  contour: { text: 'A contour line: the edge of a form, followed slowly and accurately.', facts: () => [['variants', 'blind contour, cross-contour']] },
  gesture: { text: 'A gesture line: fast and loose, for movement, weight and pose.', facts: () => [['speed', 'seconds, not minutes']] },
  stroke: { text: 'One stroke whose weight follows the pen’s pressure.', facts: s => { const x = M.penAt(M.U(s, 'weight')); return [['pressure', pc(M.pressure(x))], ['half-width', M.weightAt(x).toFixed(2)]]; } },
  pressure: { text: 'Pressure along the stroke (the figure’s own numbers): light at the ends, full in the middle.', facts: () => [['range of half-width', `${M.W.min} to ${M.W.max}`]] },
  quality: { text: 'Line quality: the character of a line, independent of its path.', facts: () => M.QUALITY.map((q, i) => [q, ['calm, fluid', 'tense, agitated', 'hesitant, implied'][i]]) },
  dir: { text: 'A line turning half a turn, and what each direction tends to suggest.', facts: s => { const a = M.angleAt(M.U(s, 'weight')); return [['angle', `${Math.round(a)}°`], [M.dirOf(a), M.DIR[M.dirOf(a)]]]; } },
  morph: { text: 'One shape, from a square (geometric) to a free outline (organic). Only the edge changes.', facts: s => [['organic', pc(M.organicAt(M.U(s, 'shape')))]] },
  geo: { text: 'Geometric shapes: regular, measurable, made.', facts: () => [['shapes', 'circle, triangle, square']] },
  org: { text: 'Organic shapes: irregular and free, like living things.', facts: () => [['read as', 'natural, soft, alive']] },
  format: { text: 'The format: the edges of the work. Inside them, everything is positive or negative.', facts: () => [['size here', `${M.FORMAT.w} × ${M.FORMAT.h}`]] },
  positive: { text: 'The positive shape: the figure, the thing the eye takes as the subject.', facts: s => [['now', M.liftAt(M.U(s, 'posneg')) > 0.5 ? 'lifted out' : 'in place']] },
  negative: { text: 'The negative shape: the area around the positive one. It shares every edge with it.', facts: () => [['revise by', 'looking at it alone: is it interesting?']] },
  back: { text: 'The back plane: the ground the other layers sit on.', facts: () => [['order', '1 of 3, farthest']] },
  middle: { text: 'The middle plane: a band with a hole, so the back plane shows through.', facts: () => [['order', '2 of 3']] },
  front: { text: 'The front plane: nearest, and it covers what is under it.', facts: () => [['order', '3 of 3, nearest']] },
  flat: { text: 'A circle: a shape, one flat value, no volume.', facts: () => [['values', '1']] },
  sphere: { text: 'The same circle modeled with six values: it reads as a sphere, though it is flat.', facts: () => M.PARTS.map(p => [p, `step ${M.SPHERE[p]}`]) },
  light: { text: 'The light: its direction decides where every value falls.', facts: s => [['from', `${Math.round(M.lightAt(M.U(s, 'form')))}° (90° is straight above)`]] },
  legend: { text: 'The six values used to model the sphere, on the 1-to-9 scale.', facts: () => M.PARTS.map(p => [p, `${M.SPHERE[p]}`]) },
  scale: { text: `A value scale of ${M.STEPS} even steps, white to black.`, facts: () => [['step 1', 'white'], [`step ${(M.STEPS + 1) / 2}`, 'middle grey'], [`step ${M.STEPS}`, 'black']] },
  ground: { text: 'The ground under the figure, sweeping the scale.', facts: s => [['step', `${Math.round(M.groundAt(M.U(s, 'value')))}`]] },
  figure: { text: `The figure, fixed at step ${M.CONTRAST.fig}. Its visibility depends only on the contrast with its ground.`, facts: s => [['contrast', `${Math.abs(Math.round(M.groundAt(M.U(s, 'value'))) - M.CONTRAST.fig)} steps`]] },
  marker: { text: 'Where the ground is on the value scale now.', facts: s => [['step', `${Math.round(M.groundAt(M.U(s, 'value')))}`]] },
  keyground: { text: 'The ground: the background value, set by the key.', facts: s => [['step', `${tones(s).tones.ground}`]] },
  keysphere: { text: 'The same modeled sphere in each key: only the values change.', facts: s => [['key', tones(s).name]] },
  keyscale: { text: 'The value scale the key draws from.', facts: () => [['steps', `1 to ${M.STEPS}`]] },
  bracket: { text: 'The range of steps this key uses.', facts: s => { const k = M.cycle(s, 'key', M.KEYS.length).k, [a, b] = M.rangeOf(k); return [['key', M.KEYS[k].name], ['steps', `${a}–${b}`]]; } },
  tactual: { text: 'Actual texture: raised ridges, really there. A fingertip feels them.', facts: () => [['ridges', `${M.RIDGES}`], ['felt', 'yes']] },
  tsimulated: { text: 'Simulated texture: wood grain, drawn. It looks like a surface but is flat.', facts: () => [['felt', 'no: visual only']] },
  tinvented: { text: 'Invented texture: a pattern of marks that imitates nothing real.', facts: () => [['felt', 'no: visual only']] },
  tip: { text: 'A fingertip running across the three panels: it rises only over actual texture.', facts: s => { const t = M.tipAt(M.U(s, 'texture')), k = Math.min(Math.floor(t * 3), 2); return [['over', M.TEXTURE[k].name]]; } },
  spaceplane: { text: 'The picture plane. The area around the shapes is negative space.', facts: () => [['cues to depth', M.CUES.join(', ')]] },
  snear: { text: 'The near shape: in deep space, largest, lowest, darkest, and overlapping the middle one.', facts: s => [['depth', pc(M.deepAt(M.U(s, 'space')))]] },
  smid: { text: 'The middle shape: covered by the near one, so it reads as behind it.', facts: s => [['depth', pc(M.deepAt(M.U(s, 'space')))]] },
  sfar: { text: 'The far shape: smallest, highest and lightest.', facts: s => [['depth', pc(M.deepAt(M.U(s, 'space')))]] },
  horizon: { text: 'A horizon line: shapes placed nearer it read as farther away.', facts: () => [['cue', 'placement']] },
  behind: { text: 'The plane behind: opaque, always.', facts: () => [['opacity', '100%']] },
  frontop: { text: 'The front plane: its opacity sweeps. Opaque, it hides the overlap; transparent, the overlap becomes a third shape.', facts: s => [['opacity', pc(M.opAt(M.U(s, 'trans')))]] },
  film: { text: `Sheets of the same tinted film. Each lets through ${pc(1 - M.FILM.a)} of what is behind it, so overlaps darken by 1 − ${(1 - M.FILM.a).toFixed(1)}ⁿ.`, facts: () => [1, 2, 3].map(k => [`${k} sheet${k > 1 ? 's' : ''}`, pc(M.cover(k))]) },
  frames: { text: `A sequence of ${M.FRAMES} frames: one moment each, read in order.`, facts: () => [['time passes', 'between the frames']] },
  playhead: { text: 'The frame being read now.', facts: s => [['frame', `${M.cycle(s, 'time', M.FRAMES).k + 1} of ${M.FRAMES}`]] },
  motion: { text: 'Implied motion in a single frame: the ball and where it just was.', facts: () => [['devices', 'repeated images, blur, speed lines']] },
  ghosts: { text: 'Repeated, fading images of the ball: the eye reads them as its path.', facts: () => [['ghosts', `${M.GHOSTS}`]] },
};
