// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const F = k => M.FORMATS.find(f => f.key === k);
const lvl = (s, key) => M.PORTS[M.cycle(s, key, M.PORTS.length).k];

export const PAGES = [
  {
    kicker: 'Chapter 2', title: 'Principles of 2-D design', sub: 'how the elements are arranged, and how a viewer reads them',
    body: `
      <p class="lede">Point, line, shape, value and color are what a design is made of. The principles are how they are put together: what the eye sees first, what holds the parts together, where the eye travels next.</p>
      <p>The figure takes six shapes and arranges them. Scattered, they are only elements: nothing leads, nothing groups. Arranged, one red disc becomes the <b>focal point</b>, three small squares make a <b>rhythm</b>, and the blocks fall into a <b>hierarchy</b> of sizes. Nothing new was added. Only the arrangement changed.</p>
      <p>The CED lists the principles a 2-D portfolio is judged on: unity, variety, rhythm, movement, proportion, scale, balance, emphasis, contrast, repetition, figure/ground relationship, connection, juxtaposition and hierarchy. This chapter takes them in turn, and ends with how the Gestalt grouping rules explain why viewers read a design the way they do.</p>
      <p>The portfolio has no written exam. Readers look for <b>visual evidence</b> of these skills in your images. The 2-D skills row (row D) is ${M.SI_WEIGHT.D}% of the Sustained Investigation score, and skills are one of the three things the Selected Works score weighs. Naming a principle in your writing earns nothing if the image doesn’t show it.</p>`,
    cam: { target: [ST.open, 0.4, 0], az: -8, el: 8, dist: 34 }, lit: 'focalO', look: {}, scene: 'open',
    fig: 'Six shapes, arranged',
  },
  {
    kicker: '2.1', title: 'Unity and variety', sub: 'what holds a design together, and what keeps it alive',
    body: `
      <p class="lede">Unity is the sense that every part belongs to one whole. Variety is difference that holds the eye. A strong design needs both.</p>
      <p>The figure starts with ${M.UNI_N} identical tiles: perfectly unified, and dull. Vary ${M.UNI_FEW} of them in size, angle and value and the grid comes alive while still reading as one group. Vary all ${M.UNI_N} and the grid falls apart. (Where one turns into the next is a judgment, not a number; the figure’s labels are illustrative.)</p>
      <p>Ways to build <b>unity</b>:</p>
      <ul>
        <li><b>Repetition</b> of a shape, color, value, line or texture.</li>
        <li><b>Proximity</b>: placing parts close together so they group.</li>
        <li><b>Continuation</b>: a line or edge that carries from one part to the next.</li>
        <li><b>A limited palette</b>, a shared material or a consistent mark.</li>
        <li><b>Alignment</b>: parts that share an edge or an axis.</li>
      </ul>
      <p>Ways to add <b>variety</b>: change size, shape, value, color, texture, direction or spacing, a little or a lot. The usual approach is a strong unifying system with a few controlled departures.</p>
      <p>Unity works at the scale of a portfolio, too. In a Sustained Investigation the ${M.SI_IMAGES} images should read as one inquiry. A shared approach or recurring motif connects them, and each new work still varies something you are investigating.</p>`,
    cam: { target: [ST.unity, 0, 0], az: -6, el: 8, dist: 36 }, lit: 'tilesU', look: {}, scene: 'unity',
    fig: 'Like tiles, a few varied',
  },
  {
    kicker: '2.2', title: 'Symmetrical and radial balance', sub: 'a mirror across an axis; repeats around a center',
    body: `
      <p class="lede">Balance is the sense that a design’s visual weight is evenly distributed, so it feels stable rather than about to tip.</p>
      <p><b>Symmetrical balance</b> (formal balance): one half mirrors the other across a central axis (left figure). Each shape has a twin the same distance from the axis on the other side. It reads as calm, stable, formal and orderly. It can also feel static. <b>Approximate symmetry</b> keeps the mirrored structure but lets the two sides differ in detail, which loosens the stiffness.</p>
      <p><b>Radial balance</b>: the parts repeat around a central point (right figure, ${M.RADIAL.n} repeats ${M.RAD_STEP}° apart), like spokes, petals or a rose window. The center becomes a strong focal point, and the turning repeats suggest movement around it.</p>
      <p>Both are easy to make and easy to read, which is also their weakness: a portfolio of only centered, mirrored layouts can show a limited range. Use symmetry when stability or ceremony is the point of the work.</p>`,
    cam: { target: [ST.sym, 0, 0], az: -6, el: 8, dist: 46 }, lit: 'radialS', look: {}, scene: 'sym',
    fig: 'Mirrored, and turning about a center',
  },
  {
    kicker: '2.2', title: 'Asymmetrical balance', sub: 'unequal parts, weighed against each other',
    body: `
      <p class="lede">An asymmetrical design balances unlike things: a large, quiet area on one side against a small, intense one on the other. Think of the picture’s center line as the fulcrum of a beam.</p>
      <p>In the figure the large grey block has area ${M.BAL_BIG} and sits ${M.BAL.bd} unit left of center. The small red square has area ${M.BAL_SMALL}. As it slides right, the beam answers. Close to the center it is too light, and the beam tips left. At ${M.BAL_D} units out, ${M.BAL_SMALL} × ${M.BAL_D} matches ${M.BAL_BIG} × ${M.BAL.bd}, and the beam is level. Farther out, it tips right. As on a seesaw, a small weight far from the center balances a large one close to it.</p>
      <p>The figure counts weight by area alone. In a real design, many things add <b>visual weight</b>:</p>
      <ul>
        <li><b>Size</b>: larger is heavier.</li>
        <li><b>Value and color</b>: dark, saturated or warm areas weigh more than light, dull or cool ones.</li>
        <li><b>Isolation</b>: a shape alone in empty space weighs more than one in a crowd.</li>
        <li><b>Texture and detail</b>: busy areas weigh more than plain ones.</li>
        <li><b>Position</b>: shapes far from the center or high in the picture weigh more.</li>
        <li><b>Interest</b>: a face, a word or anything that draws attention.</li>
      </ul>
      <p>So the red square is heavier than its area suggests. In practice, balance is judged by eye. Asymmetrical balance is informal and dynamic, and it usually holds attention longer than symmetry.</p>`,
    cam: { target: [ST.beam, 1.4, 0], az: -6, el: 8, dist: 38 }, lit: 'beamB', look: {}, scene: 'beam',
    fig: 'The beam answers the moving weight',
  },
  {
    kicker: '2.3', title: 'Emphasis and focal point', sub: 'what the eye sees first, and how it is made to',
    body: `
      <p class="lede">Emphasis gives one part dominance so the viewer knows where to look. The <b>focal point</b> is that part. Without one, the eye wanders and nothing reads as important.</p>
      <p>The figure takes a field of ${M.EMPH.cols * M.EMPH.rows} like dots and makes the same dot the focal point four ways:</p>
      <ul>
        <li><b>Contrast</b>: the one different thing: ${M.METHODS[0].how}. Contrast of value, size, shape, texture or direction works the same way.</li>
        <li><b>Size</b>: ${M.METHODS[1].how}.</li>
        <li><b>Isolation</b>: set apart from the group, it stands out even when it looks the same.</li>
        <li><b>Convergence</b>: lines, edges or gazes that point to it carry the eye there.</li>
      </ul>
      <p>Placement matters too: a focal point slightly off center is usually stronger than one dead center. A design can have <b>secondary</b> accents, but they must stay subordinate. Several equal focal points compete with each other, and the result reads as having none.</p>
      <p>Emphasis also works by subordination: to make one thing louder, make the rest quieter. Lower their contrast, simplify them, push them back.</p>`,
    cam: { target: [ST.emph, 0, 0], az: -6, el: 8, dist: 36 }, lit: 'focalE', look: {}, scene: 'emph',
    fig: 'One dot, made to stand out',
  },
  {
    kicker: '2.4', title: 'Contrast', sub: 'difference, and how much of it',
    body: `
      <p class="lede">Contrast is the degree of difference between parts. High contrast makes things separate, stand out and read at a distance. Low contrast makes them merge, recede and feel quiet.</p>
      <p>The figure sets two tiles side by side and opens up four kinds of difference, from low to high:</p>
      ${tbl(['contrast of', 'low', 'high'], M.CONTRASTS.map(c => [c.name, c.low, c.high]))}
      <p>Other contrasts work the same way: texture (smooth against rough), direction (vertical against diagonal), edge (hard against soft), temperature (warm against cool) and density (crowded against sparse).</p>
      <p>What contrast does:</p>
      <ul>
        <li><b>Creates emphasis</b>: the most contrasting part becomes the focal point.</li>
        <li><b>Sets legibility</b>: text and figures read when their value contrasts with the ground.</li>
        <li><b>Sets mood</b>: strong value contrast is dramatic; close values are calm, misty or soft.</li>
      </ul>
      <p>Contrast needs a baseline. If everything contrasts with everything, nothing stands out. Choose one or two main contrasts and keep the rest of the design consistent.</p>`,
    cam: { target: [ST.contrast, 0, 0], az: -6, el: 8, dist: 34 }, lit: 'pairC', look: {}, scene: 'contrast',
    fig: 'One pair, four differences',
  },
  {
    kicker: '2.5', title: 'Repetition and pattern', sub: 'a motif used again, and repeated in a system',
    body: `
      <p class="lede">Repetition is using the same element again: a shape, a color, a line, a mark. A pattern is repetition organized into a predictable system.</p>
      <p>The figure starts with one <b>motif</b>, a light square with a dark dot in its corner. Repeated along a row, it is <b>repetition</b>. Repeated in rows and columns, ${M.PAT.cols} × ${M.PAT.rows} = ${M.PAT_N} units, it is a <b>pattern</b>: a viewer can predict where the next unit falls. Then one unit turns and its dot goes red. That <b>break in the pattern</b> is instantly the focal point, because the pattern taught the eye what to expect.</p>
      <p>What repetition does:</p>
      <ul>
        <li><b>Unifies</b>: repeated parts read as belonging together, even across separate works.</li>
        <li><b>Builds rhythm and movement</b>: the eye steps from one repeat to the next (the next page).</li>
        <li><b>Sets up emphasis</b>: a break, an omission or a change stands out against it.</li>
      </ul>
      <p>Patterns can be built on a grid (straight repeat), shifted half a unit per row (half-drop or brick), mirrored or rotated. Too much unbroken repetition is monotonous, so most designs vary a pattern’s scale, color or spacing.</p>`,
    cam: { target: [ST.pattern, 0, 0], az: -6, el: 8, dist: 34 }, lit: 'breakP', look: {}, scene: 'pattern',
    fig: 'A motif, a pattern, a break',
  },
  {
    kicker: '2.5', title: 'Rhythm', sub: 'regular, alternating and progressive',
    body: `
      <p class="lede">Rhythm is repetition with a beat: the timing of repeated elements and the intervals between them, which the eye feels as it moves across.</p>
      <p>The figure’s three rows, each of ${M.RHY.n} bars, show the three kinds the course names. The red line is the beat stepping along them.</p>
      <ul>
        <li><b>Regular rhythm</b>: ${M.RHYTHMS[0].how}. Steady, like a march or a fence, and predictable.</li>
        <li><b>Alternating rhythm</b>: ${M.RHYTHMS[1].how}. Two or more motifs in a repeating order (A B A B), like stripes of two colors or a brick wall.</li>
        <li><b>Progressive rhythm</b>: ${M.RHYTHMS[2].how}. A regular change in size, value, color or spacing from one repeat to the next, like steps or rings spreading on water. It builds direction and often a sense of growth, approach or depth.</li>
      </ul>
      <p>Other rhythms are named in some texts: <b>flowing</b> (repeated curves, like waves) and <b>random</b> (repeats at irregular intervals, like leaves on the ground).</p>
      <p>Rhythm also happens across a portfolio. The sequence of your Sustained Investigation images can repeat, alternate or progress: a motif that grows bolder, a palette that shifts step by step.</p>`,
    cam: { target: [ST.rhythm, -0.1, 0], az: -6, el: 8, dist: 38 }, lit: 'progressive', look: {}, scene: 'rhythm',
    fig: 'Three rhythms, one beat',
  },
  {
    kicker: '2.6', title: 'Movement', sub: 'directing the eye, and the look of motion',
    body: `
      <p class="lede">Movement is the path the viewer’s eye takes through a work, and also the illusion of motion inside it.</p>
      <p>The figure follows one path. The eye ${M.STOPS[0].say}, ${M.STOPS[1].say}, ${M.STOPS[2].say}, ${M.STOPS[3].say}, ${M.STOPS[4].say}, ${M.STOPS[5].say}. A good path keeps the eye inside the frame and brings it back to what matters. A path that leads off the edge, like a diagonal pointing out of the corner, lets attention leak away.</p>
      <p>What directs the eye:</p>
      <ul>
        <li><b>Lines and edges</b>, actual or implied: a diagonal, a row of shapes, a gaze, a pointing hand.</li>
        <li><b>Contrast and emphasis</b>: the eye goes first to the strongest contrast, then the next strongest.</li>
        <li><b>Repetition and rhythm</b>: the eye steps from repeat to repeat.</li>
        <li><b>Diagonals</b> feel active; horizontals and verticals feel stable.</li>
        <li><b>Reading habits</b>: viewers used to left-to-right text often enter at the left.</li>
      </ul>
      <p>The illusion of motion comes from blur, a figure repeated in successive positions, diagonal poses, lines trailing behind a shape, or a sequence of frames. When <b>time</b> is part of the work (animation, a sequence of images), movement is actual, not implied.</p>`,
    cam: { target: [ST.move, 0.4, 0], az: -6, el: 8, dist: 36 }, lit: 'pathM', look: {}, scene: 'move',
    fig: 'The eye’s path',
  },
  {
    kicker: '2.7', title: 'Proportion and scale', sub: 'part against part, and size against the body',
    body: `
      <p class="lede"><b>Proportion</b> is the size of parts compared with each other and with the whole. <b>Scale</b> is size compared with a standard, usually the human body or the expected size of a thing.</p>
      <p>Proportion: the figure on the left keeps the same height but changes how many heads tall it is. Drawn about ${M.PROP.adult} heads tall it reads as an adult; about ${M.PROP.child} heads, a toddler. Nothing about the height changed, only the ratio of head to body. Designers use proportion the same way: the ratio of a margin to a block, of a light area to a dark one, of one shape’s width to its height. Exaggerated proportion is a tool of caricature, fashion illustration and expressive distortion.</p>
      <p>Scale: the same image can be a ${F('postcard').h} × ${F('postcard').w} in postcard, a ${F('poster').h} × ${F('poster').w} in poster or a ${F('mural').h} × ${F('mural').w} in mural. Beside a ${M.VIEWER} in viewer, the postcard is held in a hand, the poster is met face to face and the mural surrounds the body. Scale also works inside a picture. An ordinary object made huge, or a figure made tiny in a vast space, changes what the work means.</p>
      <p>On screen every portfolio image looks about the same size, so the readers rely on what you enter. The CED asks for each work’s size as height × width × depth in inches. For digital or virtual work, give the size of the intended display. For process or detail images, enter “N/A”.</p>`,
    cam: { target: [ST.scale + 3, 2.6, 0], az: -6, el: 8, dist: 64 }, lit: 'figureP', look: {}, scene: 'scale',
    fig: 'Heads tall; formats beside a viewer',
  },
  {
    kicker: '2.8', title: 'Figure/ground relationship', sub: 'stable, reversible and ambiguous',
    body: `
      <p class="lede">The eye sorts a picture into <b>figure</b> (positive shape, the thing) and <b>ground</b> (negative space, what it sits on). The Danish psychologist Edgar Rubin described this sorting in 1915. How clearly a design settles it is a choice.</p>
      ${tbl(['kind', 'what happens'], M.FG_KINDS.map(f => [f.name, f.how]))}
      <ul>
        <li><b>Stable</b> (left): a small, dark, enclosed shape on a large light field is read as figure every time. Most clear graphic communication works this way.</li>
        <li><b>Reversible</b> (middle): two areas of equal size share one edge. The eye takes one as figure, then the other, flipping back and forth. In the figure each half in turn lifts forward. Many logos hide a second shape in their negative space this way.</li>
        <li><b>Ambiguous</b> (right): figure and ground are tangled and can’t be settled. Here a disc is light where it sits on dark and dark where it sits on light, so it belongs to both grounds at once.</li>
      </ul>
      <p>What tends to read as figure: smaller areas, enclosed shapes, convex shapes, the area below or in front, the higher contrast or more detailed area, and familiar shapes. Designing the negative space deliberately (not leaving it as leftover) is a sign of skill a reader can see.</p>`,
    cam: { target: [ST.fg, 0, 0], az: -6, el: 8, dist: 48 }, lit: 'reversF', look: {}, scene: 'fg',
    fig: 'Stable, reversible, ambiguous',
  },
  {
    kicker: '2.9', title: 'Connection and juxtaposition', sub: 'what links parts, and what placing them together means',
    body: `
      <p class="lede"><b>Connection</b> is whatever visually links parts or works: a shared line, color, shape, motif, material or edge that carries from one to the next. <b>Juxtaposition</b> is placing things side by side, often things that contrast, so that the pairing itself makes meaning.</p>
      <p>The figure sets two works side by side. On the left, ${M.JUX.n * M.JUX.n} squares in a strict grid. On the right, the same ${M.JUX.n * M.JUX.n} squares tumbling. Alone, each is just a pattern. <b>Juxtaposed</b>, they make a comparison neither makes alone: order and disorder, before and after, control and its loss. The red line running through both is the <b>connection</b>. Even with a gap between the works, it tells the viewer they belong together.</p>
      <p>Juxtaposition can pair:</p>
      <ul>
        <li>Contrasting <b>forms</b>: geometric against organic, sharp against soft, large against small.</li>
        <li>Contrasting <b>images or ideas</b>: natural and manufactured, old and new, public and private.</li>
        <li>Unexpected <b>materials or scales</b>: something placed where it doesn’t belong, as in collage and surrealist imagery.</li>
      </ul>
      <p>In the portfolio both work across images. Connections let readers see how a Sustained Investigation’s works relate. A deliberate juxtaposition, such as a diptych or a before-and-after pair, can carry an idea that each image only hints at.</p>`,
    cam: { target: [ST.juxt, 0.2, 0], az: -6, el: 8, dist: 40 }, lit: 'lineJ', look: {}, scene: 'juxt',
    fig: 'Order beside disorder, one line through both',
  },
  {
    kicker: '2.10', title: 'Hierarchy', sub: 'first, second and last',
    body: `
      <p class="lede">Hierarchy ranks the parts of a design by importance, so the viewer reads them in an intended order. It is emphasis organized into levels.</p>
      <p>The figure starts with nine equal blocks: no part leads, and the eye has nowhere to begin. Then they are ranked:</p>
      ${tbl(['level', 'made so by'], M.LEVELS.map((l, i) => [`${i + 1} · ${l.name}`, l.by]))}
      <p>Each level is lit in red in turn, in the order the eye takes them.</p>
      <p>The tools of hierarchy are the other principles: <b>scale</b> (bigger reads first), <b>value contrast</b> (darker against light reads first), <b>color</b> (a saturated accent jumps forward), <b>position</b> (top and left, for viewers who read left to right), <b>isolation</b> (space around a part promotes it) and <b>grouping</b> (parts of one level share a look).</p>
      <p>A useful test: squint at your design. The levels that survive the blur are the ones that really lead. If everything survives, or nothing does, there is no hierarchy yet. Hierarchy matters most in graphic design, layout and information design, but it is just as real in a painting: the main subject, the supporting forms, and the background.</p>`,
    cam: { target: [ST.hier, 0.2, 0], az: -6, el: 8, dist: 32 }, lit: 'blocksH', look: {}, scene: 'hier',
    fig: 'Nine blocks, ranked',
  },
  {
    kicker: '2.11', title: 'Gestalt grouping: proximity and similarity', sub: 'why the eye sees groups, not parts',
    body: `
      <p class="lede">Viewers don’t see a design as a list of separate marks. They see wholes. German Gestalt psychologists of the early 1900s, Max Wertheimer among them, described the rules the eye uses to group. They explain why the principles work.</p>
      <p>The figure is ${M.GRP.n} × ${M.GRP.n} identical dots, evenly spaced. It reads as a grid, with no rows or columns favored. Then:</p>
      <ul>
        <li><b>Proximity</b>: things close together are seen as a group. Pull the columns together in pairs and the same ${M.GRP.n * M.GRP.n} dots read as ${M.GRP.n / 2} double columns. Space is a grouping tool: tighten it within a group and widen it between groups.</li>
        <li><b>Similarity</b>: things that look alike (color, value, shape, size, texture) are seen as a group. Turn every other row red and the grid reads as rows, though the spacing never changed.</li>
      </ul>
      <p>These rules combine, and they can be set against each other. When proximity and similarity disagree, which wins depends on how strong each cue is. Designers use them to make parts belong together (unity), to make one part leave its group (emphasis by isolation or by being dissimilar) and to make a layout read in clear chunks (hierarchy).</p>`,
    cam: { target: [ST.group, 0, 0], az: -6, el: 8, dist: 34 }, lit: 'redG', look: {}, scene: 'group',
    fig: 'The same dots, grouped two ways',
  },
  {
    kicker: '2.11', title: 'Gestalt grouping: closure and continuation', sub: 'the eye completes, and the eye follows',
    body: `
      <p class="lede">The eye also fills in what is missing and follows what flows. Two more Gestalt rules describe it.</p>
      <ul>
        <li><b>Closure</b> (left): the eye completes a familiar shape from incomplete information. The circle of ${M.CLO.n} dashes still reads as a circle when the dashes cover only ${Math.round(100 * M.CLO.min)}% of it. Designers leave gaps on purpose: an outline that is only suggested involves the viewer, and a shape implied by the edges around it can be stronger than one drawn.</li>
        <li><b>Continuation</b> (right): the eye follows a line or curve in the direction it is going, even through things that interrupt it. The red curve passes behind a shape, yet the eye sees one line, not two pieces. Two crossing lines are read as two continuous lines, not as four segments meeting.</li>
      </ul>
      <p>Continuation is how a composition directs the eye. An edge that lines up with another, a gaze, or a row of shapes that points somewhere all carry the viewer’s attention along (movement, 2.6). Closure lets a design say more with less, and it is behind much of the power of cropping and implied shape.</p>
      <p>Other Gestalt ideas often taught alongside these: <b>common region</b> (things inside one boundary group), <b>figure/ground</b> (2.8) and <b>common fate</b> (things moving together group).</p>`,
    cam: { target: [ST.closure, 0, 0], az: -6, el: 8, dist: 46 }, lit: 'dashesC', look: {}, scene: 'closure',
    fig: 'Completed and continued',
  },
  {
    kicker: '2.12', title: 'Principles in the portfolio', sub: 'visual evidence of 2-D skills, and how it is scored',
    body: `
      <p class="lede">In the portfolio, the principles are scored as <b>2-D skills</b>: the application of the elements and principles that a reader can see in your images.</p>
      <p><b>Sustained Investigation</b> (${M.SI_SHARE}% of the portfolio score): row D, 2-D skills, is scored 1–3 across the ${M.SI_IMAGES} images and is ${M.SI_WEIGHT.D}% of the section (rows A, B, C, D weigh ${M.SI_WEIGHT.A}%, ${M.SI_WEIGHT.B}%, ${M.SI_WEIGHT.C}%, ${M.SI_WEIGHT.D}%). The scoring guidelines ask three questions in order:</p>
      <ol>
        <li>Does the visual evidence include some works with <b>good</b> (proficient) skills? If no: 1.</li>
        <li>Does it include some works with <b>advanced</b> (highly developed) skills? If no: 2.</li>
        <li>Does the visual evidence across <b>all</b> works include a range of good to advanced skills? If no: 2. If yes: 3.</li>
      </ol>
      <p>The figure scores four hypothetical portfolios. Portfolio C has advanced works but also weaker ones, so it stops at 2. Only D, good to advanced throughout, earns 3. Every image counts, including process images.</p>
      <p><b>Selected Works</b> (${M.SW_SHARE}%): one holistic score of 1–5 over written evidence, skills and synthesis. Skills are described there as rudimentary (2), moderate (3), good (4) and advanced (5).</p>
      <p>Writing about principles goes in the <b>Processes</b> field (Selected Works ${M.FIELDS.processesSW} characters, Sustained Investigation ${M.FIELDS.processesSI}). Name the specific choice: “cropped the figure so the negative space forms a second shape” shows a skill. “Used balance and contrast” is only a label.</p>`,
    cam: { target: [ST.rowd + 0.4, 0.3, 0], az: -6, el: 8, dist: 52 }, lit: 'rulesD', look: {}, scene: 'rowd',
    fig: 'Row D, decided',
  },
];

const uniU = s => M.U(s, 'unity'), balDs = s => M.balD(M.U(s, 'beam')), em = s => M.METHODS[M.cycle(s, 'emph', M.METHODS.length).k];
const ct = s => M.CONTRASTS[M.cycle(s, 'contrast', M.CONTRASTS.length).k];
export const PLATES = {
  frameO: { text: 'The picture plane: the flat surface the design sits on. Its edges are part of the design: every shape is placed against them.', facts: () => [['format', `${M.FRAME_O.w} × ${M.FRAME_O.h} (portrait)`]] },
  shapesO: { text: 'Five grey shapes: one large block, one middle block, three small squares. The same shapes, scattered or arranged.', facts: s => [['now', M.openW(M.U(s, 'open')) > 0.5 ? 'arranged' : 'scattered']] },
  focalO: { text: 'The red disc: the strongest contrast in the design. Arranged, it becomes the focal point the other shapes lead to.', facts: () => [['emphasis by', 'color, size and isolation']] },
  frameU: { text: 'A sheet holding twenty tiles in a grid.', facts: () => [['grid', `${M.UNI.cols} × ${M.UNI.rows}`]] },
  tilesU: { text: 'Like tiles in a grid: repetition and alignment unify them; the varied ones (size, angle, value) add variety.', facts: s => [['varied', `${M.uniK(uniU(s))} of ${M.UNI_N}`], ['reads as', M.uniZone(M.uniK(uniU(s)))]] },
  scaleU: { text: 'A scale from monotony (all alike) to chaos (all different). Most strong designs sit toward the unified end, with controlled variety.', facts: s => [['now', M.uniZone(M.uniK(uniU(s)))]] },
  symS: { text: 'Symmetrical (formal) balance: the left half mirrors the right across a vertical axis.', facts: () => [['feels', 'stable, formal, calm']] },
  pairs: { text: 'Mirrored pairs: each shape matched by its twin at the same distance from the axis. Moving together, they stay in balance.', facts: () => [['pairs', '3, plus one shape on the axis']] },
  radialS: { text: 'Radial balance: one unit repeated around a center, turning.', facts: () => [['repeats', `${M.RADIAL.n}`], ['between repeats', `${M.RAD_STEP}°`]] },
  centre: { text: 'The center of a radial design: every repeat points to it, so it becomes the focal point.', facts: () => [['emphasis by', 'convergence']] },
  frameB: { text: 'The picture plane. Its vertical center line acts as the fulcrum: weight left of it tips the design left.', facts: () => [['fulcrum', 'the center line']] },
  bigB: { text: 'The large grey block: a big, quiet weight close to the center.', facts: () => [['area', `${M.BAL_BIG}`], ['distance', `${M.BAL.bd}`], ['moment', `${M.BAL_ML}`]] },
  smallB: { text: 'The small red square: a small weight that slides outward until it balances the block.', facts: s => [['area', `${M.BAL_SMALL}`], ['distance', balDs(s).toFixed(1)], ['moment', M.balMR(balDs(s)).toFixed(1)]] },
  beamB: { text: 'The beam: visual weight × distance from the center on each side. It is level when the two match (weight counted here by area alone).', facts: s => [['left', `${M.BAL_ML}`], ['right', M.balMR(balDs(s)).toFixed(1)], ['beam', M.balSay(balDs(s))]] },
  frameE: { text: 'A field of like dots on the picture plane.', facts: () => [['dots', `${M.EMPH.cols * M.EMPH.rows}`]] },
  fieldE: { text: 'The field: the dots that stay alike, the background against which one stands out.', facts: s => [['made quieter by', em(s).key === 'isolation' ? 'crowding together' : 'staying the same']] },
  focalE: { text: 'The focal point: the one dot made to dominate.', facts: s => [['emphasis by', em(s).name], ['how', em(s).how]] },
  leadsE: { text: 'Converging lines: actual or implied lines that all aim at one place lead the eye there.', facts: () => [['lines', '4, from the corners']] },
  frameC: { text: 'Two shapes side by side on the picture plane.', facts: () => [['kinds shown', `${M.CONTRASTS.length}`]] },
  pairC: { text: 'The pair of tiles: contrast is the size of the difference between them.', facts: s => [['contrast of', ct(s).name], ['low', ct(s).low], ['high', ct(s).high]] },
  frameP: { text: 'The picture plane, filled unit by unit.', facts: () => [['units', `${M.PAT_N}`]] },
  motifP: { text: 'The motif: the unit that repeats. A dot set off-center in its square gives it a direction, so a turned unit shows.', facts: () => [['parts', 'a light square, a dark dot']] },
  patternP: { text: 'The pattern: the motif repeated in a predictable system of rows and columns.', facts: s => [['now', M.patSay(M.U(s, 'pattern'))]] },
  breakP: { text: 'The break: one unit turned 90° and colored. Against a regular pattern, it is the focal point.', facts: () => [['at', `column ${M.PAT.brk[0] + 1}, row ${M.PAT.brk[1] + 1}`]] },
  frameR: { text: 'Three rows of bars on the picture plane.', facts: () => [['bars per row', `${M.RHY.n}`]] },
  regular: { text: 'Regular rhythm: one element at one interval, again and again.', facts: () => [['height', `${M.RHY.reg}`]] },
  alternating: { text: 'Alternating rhythm: two elements taking turns in a fixed order.', facts: () => [['heights', `${M.RHY.alt[0]}, ${M.RHY.alt[1]}, ${M.RHY.alt[0]}, ${M.RHY.alt[1]} …`]] },
  progressive: { text: 'Progressive rhythm: each repeat changed by the same step, building a direction.', facts: () => [['from', `${M.rhyH(2, 0)}`], ['to', `${M.rhyH(2, M.RHY.n - 1).toFixed(2)}`], ['step', `${M.RHY.dp}`]] },
  beatR: { text: 'The beat: the eye stepping from bar to bar. The interval between repeats is the rhythm’s tempo.', facts: () => [['passes per loop', `${M.BEATS}`]] },
  frameM: { text: 'A portrait layout designed to direct the eye.', facts: () => [['format', `${M.MOVE.w} × ${M.MOVE.h}`]] },
  layoutM: { text: 'The diagonal leads in from the lower left; the two secondary shapes pass the eye around and back.', facts: () => [['diagonal', 'active, leads the eye in']] },
  focalM: { text: 'The focal point: where the path lands, and returns to.', facts: () => [['visited', 'twice per loop']] },
  pathM: { text: 'The eye’s path through the layout: entry, focal point, secondary shapes, back to the focal point.', facts: s => [['now', `the eye ${M.STOPS[M.moveLeg(M.U(s, 'move')) + 1].say}`]] },
  figureP: { text: 'A figure of fixed height, its proportion changed by the size of the head against the body.', facts: s => [['heads tall', M.headsAt(M.U(s, 'scale')).toFixed(1)], ['adult', `about ${M.PROP.adult}`], ['toddler', `about ${M.PROP.child}`]] },
  headsP: { text: 'Head-heights marked up the side: the head used as a unit to measure the whole.', facts: s => [['heads', M.headsAt(M.U(s, 'scale')).toFixed(1)]] },
  formatsS: { text: 'The same image at three sizes. Scale changes how a viewer meets the work: in the hand, face to face, or all around.', facts: () => M.FORMATS.map(f => [f.name, `${f.h} × ${f.w} in`]) },
  viewerS: { text: 'A viewer: the standard scale is measured against.', facts: () => [['height', `${M.VIEWER} in`]] },
  stableF: { text: 'Stable: a small, dark, enclosed shape on a large light ground. It is read as figure every time.', facts: () => [['figure', 'the disc'], ['ground', 'the sheet']] },
  reversF: { text: 'Reversible: two halves of equal area on one shared edge. Each can be seen as the figure, in turn, but not both at once.', facts: s => [['figure now', `the ${M.fgSide(M.U(s, 'fg'))} half`]] },
  ambigF: { text: 'Ambiguous: a disc light on the dark ground and dark on the light, so it belongs to both and figure and ground can’t be settled.', facts: () => [['figure', 'unsettled']] },
  orderJ: { text: 'The first work: a strict grid of squares.', facts: () => [['squares', `${M.JUX.n * M.JUX.n}`]] },
  chaosJ: { text: 'The second work: the same squares, tumbling. Beside the grid it reads as disorder.', facts: s => [['scattered', `${Math.round(100 * M.juxW(M.U(s, 'juxt')))}%`]] },
  lineJ: { text: 'The connecting line: one element carried through both works, so they read as one pair or series.', facts: () => [['connects by', 'a shared line and color']] },
  frameH: { text: 'A page holding nine blocks.', facts: () => [['blocks', `${M.BLOCKS.length}`]] },
  blocksH: { text: 'The blocks, ranked into levels by size, value and position.', facts: s => { const l = M.hierLevel(M.U(s, 'hier')); return l < 0 ? [['levels', `${M.LEVELS.length}`]] : [['reading', `level ${l + 1}: ${M.LEVELS[l].name}`], ['because', M.LEVELS[l].by]]; } },
  frameG: { text: 'A field of evenly spaced, identical dots.', facts: () => [['dots', `${M.GRP.n * M.GRP.n}`]] },
  dotsG: { text: 'The dots. Moved closer in pairs of columns, they group by proximity.', facts: s => [['grouping by', M.grpPhase(M.U(s, 'group'))]] },
  redG: { text: 'Red dots on every other row: alike in color, they group by similarity.', facts: () => [['red rows', `${M.GRP.n / 2} of ${M.GRP.n}`]] },
  dashesC: { text: 'Closure: a circle of dashes the eye completes. The faint line is what the eye supplies.', facts: s => [['dashes', `${M.CLO.n}`], ['covered', `${Math.round(100 * M.cloCover(M.U(s, 'closure')))}%`]] },
  curveC: { text: 'Continuation: a smooth line the eye follows through the shape that hides part of it.', facts: () => [['seen as', 'one line']] },
  blockC: { text: 'The covering shape. Wherever it slides, the line behind it still reads as continuous.', facts: () => [['hides', 'part of the line']] },
  worksD: { text: 'Fifteen images, each bar the skill a reader sees in it (hypothetical). Grey: rudimentary or moderate. Blue: good. Red: advanced.', facts: s => [4, 3, 2, 1].map(l => [M.SKILL[l], `${M.count(lvl(s, 'rowd').levels, l)}`]) },
  rulesD: { text: 'Row D’s decision rules: three questions asked in order, stopping at the first no.', facts: s => [['portfolio', lvl(s, 'rowd').key], ['score', `${M.rowD(lvl(s, 'rowd').levels)} of 3`]] },
  scoreD: { text: 'Where the questions stop, and the score they give.', facts: s => [['score', `${M.rowD(lvl(s, 'rowd').levels)}`]] },
};
