// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const neg = v => v < 0 ? `−${-v}` : `${v}`;
const G = k => M.ANAT.find(a => a.key === k);
const LV = k => M.LEVELS.find(l => l.key === k);
const SK = k => M.STAGES.find(s => s.key === k);
const rat = s => { const k = M.strokes(s.ratio, s.stress); return (k.thick / k.thin).toFixed(1); };
const f = j => `f/${M.F_MARK[j]}`, t = k => `${M.T_MARK[k]} s`;
const m1 = x => (x / 1000).toFixed(2);
const DZ = (fl, N) => M.dof(fl, N);
const [w300, h300] = M.printIn(300), [w150, h150] = M.printIn(150);
const loc = n => n.toLocaleString('en-US');

export const PAGES = [
  {
    kicker: 'Chapter 5', title: 'Type and image', sub: 'letterforms, layout, photography, digital images, printmaking',
    body: `
      <p class="lede">A poster, a book cover, a photograph, a screen print: much of 2-D design is made of two things, words and pictures, and of the decisions that put them on a flat surface together.</p>
      <p>The figure is a poster built on a grid. The headline (red) is the largest, heaviest type, so the reader’s eye (blue) lands there first; it jumps to the image, then the subhead, then the body text. Each stop is a <b>fixation</b>, each jump a <b>saccade</b>. Size, weight and position decide the order: that order is <b>hierarchy</b>, one of the 2-D skills the AP rubric names.</p>
      <p>This chapter is about the materials and processes behind such work: how letters are built and measured, how type is classified, sized, spaced and aligned, what makes it legible and readable, and how it meets images; how a camera’s aperture, shutter speed and ISO set an exposure, and what sets depth of field; raster and vector images, resolution, layers and masks; and printmaking and collage.</p>
      <p>The College Board’s course description lists “graphic design, digital imaging, photography, collage, fabric design, weaving, fashion design, fashion illustration, painting, and printmaking” among the possibilities for a 2-D portfolio. For each image you submit you also name its materials (${M.FIELDS.materials} characters), processes and digital tools (${M.FIELDS.digital} characters), so knowing the exact names of what you did matters.</p>`,
    cam: { target: [ST.poster + 1.4, 8, 0], az: -8, el: 2, dist: 48 }, lit: 'pHead', look: {}, scene: 'poster',
    fig: 'Type and image on a grid',
  },
  {
    kicker: '5.1', title: 'The anatomy of a letter', sub: 'baseline, x-height, cap height, ascenders, descenders, counters, serifs',
    body: `
      <p class="lede">A typeface is drawn on a set of horizontal guidelines, and its letters share parts with names. Designers use the names to compare faces, and you can use them to describe exactly what you changed.</p>
      <ul>
        <li><b>Baseline</b>: the line the letters sit on.</li>
        <li><b>x-height</b>: the height of the lowercase letters without ascenders, measured on the x.</li>
        <li><b>Cap height</b>: the height of a flat-topped capital such as H.</li>
        <li><b>Ascender</b>: the part of b, d, f, h, k, l that rises above the x-height, often a little past the cap height.</li>
        <li><b>Descender</b>: the part of g, j, p, q, y that drops below the baseline.</li>
        <li><b>Counter</b>: the space enclosed, wholly or partly, by a letter, as inside o, d and p.</li>
        <li><b>Serif</b>: a short finishing stroke at the end of a main stroke. The main vertical strokes are <b>stems</b>; the H’s horizontal is its <b>crossbar</b>; the round part of d and p is the <b>bowl</b>.</li>
      </ul>
      <p>Fonts measure everything in fractions of the <b>em</b>, the height of the type’s body. In the figure’s made-up face, with ${loc(M.EM)} units to the em, the cap height is ${M.MET.cap}, the x-height ${M.MET.xh}, the ascender ${M.MET.asc} and the descender ${neg(M.MET.desc)}. Round letters such as o run slightly past the baseline and x-height (here by ${M.MET.over} units), an <b>overshoot</b> that keeps them from looking smaller than flat ones.</p>
      <p>The point size of type measures the em, not any one letter. That is why two faces set at the same size can look different sizes: a face with a large x-height (here ${pc(M.XRATIO)} of the cap height) looks bigger, and stays legible smaller, than one whose x-height is half its cap height.</p>`,
    cam: { target: [ST.anatomy + 0.6, 2.8, 0], az: -4, el: 4, dist: 86 }, lit: 'measure', look: {}, scene: 'anatomy',
    fig: 'Letters on their guidelines',
  },
  {
    kicker: '5.1', title: 'Stroke contrast and stress', sub: 'thick and thin, and the axis of the round letters',
    body: `
      <p class="lede">Look closely at an o. In many faces its sides are thick and its top and bottom thin, as if drawn with a broad pen. How much the stroke changes is its <b>contrast</b>; the axis through the thinnest parts is its <b>stress</b>.</p>
      <p>The figure’s o and l pass through four stages, the thick stroke (blue) held while the thin stroke (red) changes:</p>
      ${tbl(['stage', 'thick : thin', 'stress', 'example'], M.STAGES.map(s => [s.name, `about ${rat(s)} : 1`, s.stress ? `${s.stress}° from upright` : 'upright', s.eg]))}
      <ul>
        <li><b>Monoline</b>: strokes of one weight, no contrast. Most sans serifs are close to this.</li>
        <li><b>Old style</b> faces, modeled on Renaissance pen lettering, have moderate contrast and an <b>oblique</b> stress, tilted to the left, the angle a broad pen held at a slant leaves.</li>
        <li><b>Transitional</b> faces of the 18th century push the contrast up and stand the stress nearly upright.</li>
        <li><b>Modern</b> or Didone faces, around 1800, go to the extreme: hairline thin strokes, heavy thick ones, vertical stress, thin flat serifs.</li>
      </ul>
      <p>Contrast affects use. High-contrast faces sparkle at large sizes but their hairlines thin out and break up when small or on a screen; low-contrast faces hold up at small sizes and at a distance. Serifs follow the thin strokes: as fine as them in a Didone, absent in a sans.</p>`,
    cam: { target: [ST.contrast - 0.2, 5.2, 0], az: -6, el: 4, dist: 40 }, lit: 'stress', look: {}, scene: 'contrast',
    fig: 'Thick, thin and the stress',
  },
  {
    kicker: '5.2', title: 'Classifying type', sub: 'serif, sans serif, slab serif, script, display; families and weights',
    body: `
      <p class="lede">Typefaces fall into a few broad classes by the shapes of their strokes. Naming the class tells a reader, a client or an AP reader what voice the type has before anyone reads a word.</p>
      ${tbl(['class', 'what marks it', 'for example', 'often used for'], M.CLASSES.map(c => [c.name, c.text, c.eg, c.use]))}
      <p>The figure sets one lowercase n in each. Notice how much of the difference is in a few places: the ends of the strokes (bracketed serifs, slabs, nothing), the contrast between stems and the arch, and the angle and joining of a script.</p>
      <p>A <b>typeface</b> is the design; a <b>family</b> gathers its versions: weights such as ${M.WEIGHTS.map(([n, w]) => `${n.toLowerCase()} (${w})`).join(', ')}, widths (condensed, extended) and italics. Working inside one family, or pairing two that contrast clearly (a serif for text and a sans for headings, say), gives a layout <b>unity</b> with enough <b>variety</b>. Two faces that are almost alike look like a mistake, not a choice.</p>
      <p>A <b>font</b>, strictly, is one style of a face (Garamond Bold Italic); today the words are often used interchangeably.</p>`,
    cam: { target: [ST.classes, 3.4, 0], az: -3, el: 6, dist: 78 }, lit: 'pick', look: {}, scene: 'classes',
    fig: 'One n in five classes',
  },
  {
    kicker: '5.3', title: 'Size, weight and hierarchy', sub: 'points and picas; levels a reader can see',
    body: `
      <p class="lede">A reader takes in a page in an order, and the designer sets it. The strongest tools are size and weight: big and heavy is read first, small and light last.</p>
      <p>Type is measured in <b>points</b>: ${M.PT_IN} to the inch, ${M.PT_PICA} to the <b>pica</b> (so 6 picas make an inch). Body text in print is usually 9 to 12 points; a headline can be anything larger.</p>
      <p>The figure’s page starts with every level the same: ${M.FLAT.pt} pt, regular weight. Nothing tells the reader where to begin. Then the levels separate:</p>
      ${tbl(['level', 'size', 'weight'], M.LEVELS.map(l => [l.name, `${l.pt} pt`, `${l.wt}${l.wt === 700 ? ' (bold)' : ' (regular)'}`]))}
      <p>The headline is ${LV('head').pt / LV('body').pt} times the size of the body text, the subhead ${LV('sub').pt / LV('body').pt} times: steps big enough to be seen as different on purpose. Steps that are too close (12 and 13 pt) read as an error. Size, weight, color, position and space around an element all add to its rank, and they can work against each other: a small red word on a grey page can outrank a large grey one.</p>
      <p><b>Hierarchy</b> is one of the 2-D skills on the AP rubric, and it is not only for text. Any composition has an order of looking; in a design with type, the type’s levels are where you build it most deliberately.</p>`,
    cam: { target: [ST.hier, 6.2, 0], az: -6, el: 2, dist: 44 }, lit: 'head', look: {}, scene: 'hier',
    fig: 'From flat to three levels',
  },
  {
    kicker: '5.4', title: 'Kerning, tracking and leading', sub: 'the space between letters, across words, between lines',
    body: `
      <p class="lede">Type is as much the space around letters as the letters. Three controls set it, and each answers a different problem.</p>
      <ul>
        <li><b>Kerning</b> adjusts the space between one particular pair of letters. Some pairs, such as ${M.KERN.pair}, To and LT, leave a hole at their default spacing because of their shapes. In the figure the V moves ${neg(M.KERN.kern)} units (thousandths of an em) into the A’s space, its body overlapping the A’s.</li>
        <li><b>Tracking</b> (letterspacing) adds or removes the same space between every letter in a run of text. The figure tracks the word ${M.TRACK.word} from ${neg(M.TRACK.lo)} to +${M.TRACK.hi}. Large display type often looks better tracked slightly tight; small capitals and all-caps lines usually need positive tracking.</li>
        <li><b>Leading</b> (rhymes with “bedding”) is the distance from one baseline to the next, named for the strips of lead set between lines of metal type. It is written size/leading: ${M.LEAD.size}/${M.LEAD.steps[1]} is ${M.LEAD.size}-point type with ${M.LEAD.steps[1]} points baseline to baseline. Many layout programs default to ${pc(M.LEAD.auto)} of the size. ${M.LEAD.size}/${M.LEAD.steps[0]} is set solid; ${M.LEAD.size}/${M.LEAD.steps[2]} is open.</li>
      </ul>
      <p>Too little leading crowds the lines and the ascenders and descenders collide; too much and the lines drift apart into stripes. Longer lines need more leading so the eye can find the start of the next one.</p>
      <p>Each of these is a choice about <b>space</b> and <b>rhythm</b>. In a written response, “I tightened the tracking of the title so it reads as one shape” describes a process; “I changed the font” does not.</p>`,
    cam: { target: [ST.spacing + 0.6, 3.4, 0], az: -4, el: 4, dist: 80 }, lit: 'kernAmt', look: {}, scene: 'spacing',
    fig: 'Kerning, tracking, leading',
  },
  {
    kicker: '5.5', title: 'Alignment and the layout grid', sub: 'margins, columns and gutters; flush, centered, justified',
    body: `
      <p class="lede">A grid is a set of invisible lines that every element on the page snaps to. It is why a well-designed magazine feels orderly even when no two pages are alike.</p>
      <p>The figure’s page is US letter, ${M.PAGE.w} × ${M.PAGE.h} points, with ${M.PAGE.margin}-point margins and ${M.PAGE.cols} columns separated by ${M.PAGE.gutter}-point <b>gutters</b>. Each column is (${M.PAGE.w} − 2 × ${M.PAGE.margin} − ${M.PAGE.cols - 1} × ${M.PAGE.gutter}) ÷ ${M.PAGE.cols} = ${M.COL} points wide. An element can span any whole number of columns: the image spans four (${M.span(4)} points with the gutters inside it), the text blocks two or three.</p>
      <p>Because everything shares the same edges, the parts relate even when far apart: the grid gives <b>unity</b> through <b>repetition</b> and <b>connection</b>, and leaves room for <b>variety</b> in how many columns each element takes. Breaking the grid once, on purpose, is a way to create <b>emphasis</b>.</p>
      <p>Inside each block the text is aligned in one of four ways, shown in turn:</p>
      ${tbl(['alignment', 'what it does'], M.ALIGN.map(a => [a.name, a.text]))}`,
    cam: { target: [ST.grid, 8.4, 0], az: -5, el: 2, dist: 54 }, lit: 'gText', look: {}, scene: 'grid',
    fig: 'Six columns, four alignments',
  },
  {
    kicker: '5.6', title: 'Legibility and readability', sub: 'telling letters apart; reading a text with ease',
    body: `
      <p class="lede">The two words are often used as one, but they name different things, and they are fixed in different places.</p>
      <ul>
        <li><b>Legibility</b> is how easily one character can be told from another. It belongs to the design of the typeface: a generous x-height, open counters, distinct shapes for look-alikes such as capital I, lowercase l and the numeral 1, or rn and m. A display face can be striking and still illegible.</li>
        <li><b>Readability</b> is how easily a whole text can be read, line after line. It belongs to how the type is set: size, line length, leading, alignment, and the value contrast between the type and its ground.</li>
      </ul>
      <p>The figure reflows one made-up paragraph of ${M.WORDS.length} words as the line length, the <b>measure</b>, sweeps from ${M.MEASURE.min} to ${M.MEASURE.max} characters. At ${M.MEASURE.min} it breaks into ${M.flow(M.MEASURE.min).length} short lines and the eye jumps constantly; at ${M.MEASURE.max} it is ${M.flow(M.MEASURE.max).length} long lines, and the eye loses its place on the way back. Robert Bringhurst’s <i>The Elements of Typographic Style</i> (1992) gives ${M.MEASURE.lo} to ${M.MEASURE.hi} characters as comfortable for a single column (blue), and ${M.MEASURE.ideal} as ideal.</p>
      <p>Value contrast matters as much: dark type on a light ground reads most easily; light type on dark (<b>reversed</b>) needs to be a little larger or heavier; type over a busy photograph loses its <b>figure/ground</b> relationship and can become unreadable. A legible face set badly can be unreadable, and a less legible one set well can be read with ease.</p>`,
    cam: { target: [ST.read - 0.2, 4.4, 0], az: -5, el: 2, dist: 50 }, lit: 'mMark', look: {}, scene: 'read',
    fig: 'One paragraph, many measures',
  },
  {
    kicker: '5.7', title: 'Text and image together', sub: 'caption, overlay, runaround, type as image; juxtaposition',
    body: `
      <p class="lede">When words and a picture share a surface, each changes what the other means. The designer decides which leads, how they touch, and whether they agree.</p>
      ${tbl(['relationship', 'what happens'], M.MODES.map(m => [m.name, m.text]))}
      <p>The figure moves one headline, caption, block of text and made-up photograph through the four. In the overlay the type sits on the dark hills; a <b>scrim</b>, a translucent dark band behind it, keeps its value contrast. In the runaround the lines shorten beside the image, so text and image make one shape. In the last, two letters fill the poster and the photograph shrinks to fit in the o’s counter: the type has become the image.</p>
      <p>Words can also <b>anchor</b> a picture, narrowing what it can mean (the semiologist Roland Barthes’s term, in “Rhetoric of the Image,” 1964): a photograph of an empty street means one thing captioned “Sunday morning” and another captioned “Curfew.” Set a word against an image that contradicts it and the meaning comes from the collision: that is <b>juxtaposition</b>, a 2-D skill on the AP rubric.</p>
      <p>If the image or the words are not yours, the course’s artistic integrity rules apply: any preexisting photograph, image or work must be cited and observably transformed through your own practice, experimentation and revision.</p>`,
    cam: { target: [ST.textimg, 7.6, 0], az: -6, el: 2, dist: 50 }, lit: 'tHead', look: {}, scene: 'textimg',
    fig: 'Four ways words meet a picture',
  },
  {
    kicker: '5.8', title: 'Exposure: aperture, shutter speed, ISO', sub: 'f-numbers and stops; equivalent exposures',
    body: `
      <p class="lede">A photograph is light recorded on a flat surface. How much light the sensor (or film) gathers is the <b>exposure</b>, and three settings control it.</p>
      <ul>
        <li><b>Aperture</b>: the opening in the lens. Its <b>f-number</b> <i>N</i> is the focal length divided by the opening’s diameter: a 50 mm lens at f/2 has a 25 mm opening. A larger f-number is a smaller opening. The light admitted goes as the opening’s area, so as 1/<i>N</i>².</li>
        <li><b>Shutter speed</b>: how long the shutter stays open, in seconds. Fast speeds freeze motion; slow ones record it as blur, a way to show <b>time</b> in a still image.</li>
        <li><b>ISO</b>: how strongly the sensor’s signal is amplified. Doubling the ISO doubles the brightness for the same light, and adds <b>noise</b>, a grainy speckle.</li>
      </ul>
      <p>A <b>stop</b> is a doubling or halving of the light. The full-stop f-numbers go up by √2 because that halves the area: ${[3, 4, 5, 6, 7, 8].map(f).join(', ')}. The full-stop shutter speeds halve: ${[9, 8, 7, 6, 5].map(t).join(', ')} (the marked numbers are rounded: ${M.T_MARK[7]} stands for 1/128).</p>
      <p>Close the aperture one stop and open the shutter one stop longer and the light is the same. The figure steps through equal exposures, the light drawn as a red block whose height is the aperture’s area, its length the time, its depth the ISO, so its volume never changes:</p>
      ${tbl(['aperture', 'shutter', 'ISO'], M.EXPSEQ.map(([j, k, iso]) => [f(j), t(k), iso]))}
      <p>Each is exposure value ${M.EV(...M.EQUIV[0].slice(0, 2))} at ISO 100 (EV = log₂(<i>N</i>²/<i>t</i>); ${f(6)} at ${t(7)} gives ${M.evOf(8, 1 / 125).toFixed(2)} from the marked numbers). Which to choose depends on what else you want: a fast shutter to freeze a dancer, a small aperture for depth, a low ISO for a clean image. The “sunny 16” rule: in bright sun, f/16 at a shutter speed of 1/ISO.</p>`,
    cam: { target: [ST.exposure + 0.4, 4.0, 0], az: -16, el: 12, dist: 70 }, lit: 'prism', look: {}, scene: 'exposure',
    fig: 'Equal exposures',
  },
  {
    kicker: '5.8', title: 'Depth of field and focal length', sub: 'what is sharp, and how wide the lens sees',
    body: `
      <p class="lede">A lens focuses sharply at one distance. Points nearer or farther spread into small blur circles on the sensor; while those stay small enough, they still look sharp. The range of distances that look sharp is the <b>depth of field</b>.</p>
      <p>Three things set it: the aperture (a larger f-number gives more depth), the focal length (a longer lens gives less) and the distance focused on (closer gives less). The figure focuses on a subject (red) at ${M.LENS.s / 1000} m, with posts at ${M.POSTS.map(p => p / 1000).join(', ')} m, and draws each one’s blur circle above it. With a full-frame sensor and a ${M.LENS.c} mm limit for “sharp”:</p>
      ${tbl(['lens', 'sharp from', 'to'], M.DOFSEQ.filter((x, i, a) => a.findIndex(y => y[0] === x[0] && y[1] === x[1]) === i).map(([fl, N]) => { const z = DZ(fl, N); return [`${fl} mm at f/${N}`, `${m1(z.near)} m`, z.far === Infinity ? 'infinity' : `${m1(z.far)} m`]; }))}
      <p>Shallow depth of field isolates a subject against a soft background: a way to create <b>emphasis</b> and a clear <b>figure/ground</b> relationship. Deep depth of field keeps a whole scene readable, near and far.</p>
      <p><b>Focal length</b> also sets the <b>angle of view</b>. Across a 36 mm-wide frame, a 24 mm wide-angle lens sees ${M.aov(24).toFixed(1)}°, a 50 mm “normal” lens ${M.aov(50).toFixed(1)}° and a 200 mm telephoto ${M.aov(200).toFixed(1)}°. Long lenses seem to flatten distance, stacking near and far together; wide lenses exaggerate it, and very close up they distort a face.</p>`,
    cam: { target: [ST.dof + 1.4, 2.8, 0], az: -12, el: 22, dist: 66 }, lit: 'zone', look: {}, scene: 'dof',
    fig: 'Depth of field',
  },
  {
    kicker: '5.9', title: 'Raster and vector images', sub: 'pixels against paths; what happens when you enlarge them',
    body: `
      <p class="lede">A digital image is stored in one of two ways, and the difference decides what you can do with it.</p>
      <ul>
        <li>A <b>raster</b> (bitmap) image is a grid of <b>pixels</b>, each holding one color. Photographs, scans and digital paintings are raster: JPEG, PNG, TIFF, and a Photoshop file’s layers. The figure’s disc is ${M.PX.n} × ${M.PX.n} = ${M.PX.n ** 2} pixels.</li>
        <li>A <b>vector</b> image is stored as geometry: <b>anchor points</b> joined by straight lines or curves, each curve shaped by <b>handles</b>, and filled or stroked with color. Logos, icons, illustrations and type itself (a font’s letters are outlines) are vector: SVG, Illustrator files, and fonts.</li>
      </ul>
      <p>Enlarge both to ${pc(M.ZOOM)}. The raster image has no more pixels than before, so each grows and the edge turns to steps. The vector circle is redrawn from its four anchors at the new size, as sharp as ever. (Four cubic curves make a near-perfect circle when each handle is about ${M.BEZ_K.toFixed(3)} of the radius long.)</p>
      <p>So artwork that will be printed at many sizes, a logo or lettering, is best drawn as vector; continuous tone, texture and photographic detail need raster. Many works combine the two: vector type laid over a raster photograph.</p>`,
    cam: { target: [ST.raster, 4.0, 0], az: -4, el: 4, dist: 64 }, lit: 'vectorG', look: {}, scene: 'raster',
    fig: 'Raster and vector, enlarged',
  },
  {
    kicker: '5.9', title: 'Resolution', sub: 'pixels, pixels per inch, and the size of a print',
    body: `
      <p class="lede">A raster image has a fixed number of pixels. How big it prints depends on how tightly you pack them.</p>
      <p><b>Pixel dimensions</b> are the image’s width and height in pixels: the figure’s file is ${loc(M.IMG.w)} × ${loc(M.IMG.h)}, ${M.MP} megapixels. <b>Resolution</b> for printing is <b>pixels per inch (ppi)</b>, and</p>
      <p style="text-align:center">print size = pixels ÷ ppi.</p>
      ${tbl(['ppi', 'print size (inches)'], M.PPI.map(p => [p, M.printIn(p).join(' × ')]))}
      <p>The same file makes a ${w300} × ${h300}-inch print at 300 ppi, a common standard for prints seen up close, or a ${w150} × ${h150}-inch one at 150 ppi, each pixel twice as wide. Halve the ppi and each side doubles, and the area grows four times. The grid in the figure marks blocks of ${M.CELL} × ${M.CELL} pixels; watch one (red) grow.</p>
      <p>Changing ppi alone resizes the print without changing a pixel. <b>Resampling</b> (upsampling) invents new pixels from their neighbors; it does not add detail, so a small image enlarged that way looks soft. Start with enough pixels: photograph your work at the highest quality you can. The course description warns that images “out of focus, lacking in contrast and detail, distorted, too light or dark” do not support success, and advises finishing edits “in the high-resolution file” and then saving a copy that meets the submission specifications.</p>
      <p>(<b>dpi</b>, dots per inch, properly describes a printer’s ink dots, but is often used to mean ppi.)</p>`,
    cam: { target: [ST.res - 0.4, 6.0, 0], az: -5, el: 4, dist: 56 }, lit: 'pxgrid', look: {}, scene: 'res',
    fig: 'One file, four print sizes',
  },
  {
    kicker: '5.9', title: 'Layers and masks', sub: 'stacking order, opacity, transparency; hiding without erasing',
    body: `
      <p class="lede">Digital imaging programs build a picture as a stack of <b>layers</b>, like sheets of clear film. What is higher covers what is lower, except where it is transparent.</p>
      <p>The figure pulls a three-layer image apart: a background at the bottom, a photo layer, and a type layer on top. Each layer has an <b>opacity</b>, from 100% (solid) to 0% (invisible), and its empty areas are <b>transparent</b>, so the layers below show through. <b>Layer</b>, <b>opacity</b> and <b>transparency</b> are all 2-D skills on the AP rubric.</p>
      <p>A <b>layer mask</b> is a grayscale image paired with a layer: <b>white reveals</b> it, <b>black conceals</b> it, and grays partly reveal it (a 50% gray shows it at half strength). In the figure the mask’s edge slides across and the photo disappears where the mask turns black, then returns. The edge is <b>feathered</b>, a soft gradient rather than a cut.</p>
      <p>Masking is <b>non-destructive</b>: the hidden pixels are still there, so you can repaint the mask and bring them back. Erasing deletes them. Working this way makes revision easy: keep versions, try an idea on its own layer, and compare.</p>
      <p>For each image in your portfolio there is a Digital Tools field (${M.FIELDS.digital} characters): “Photoshop: layer masks to blend two scans; curves adjustment” tells a reader more than “edited digitally.” The course description also states that using generative AI tools for final submitted artwork can lead to a score being canceled.</p>`,
    cam: { target: [ST.layers + 1.2, 4.2, 0], az: -34, el: 14, dist: 42 }, lit: 'maskL', look: {}, scene: 'layers',
    fig: 'A stack of layers and a mask',
  },
  {
    kicker: '5.10', title: 'Printmaking, collage and mixed media', sub: 'relief, intaglio, screen printing; cut paper glued down',
    body: `
      <p class="lede">Printmaking makes an image on a <b>matrix</b> (a block, plate or screen) and transfers it to paper, so the same image can be pulled many times as an <b>edition</b>. The processes differ in where the ink sits.</p>
      ${tbl(['process', 'for example', 'where the ink is'], M.PROC.map(p => [p.name, p.ex, p.ink]))}
      <ul>
        <li><b>Relief</b>: you cut away what should stay white; a roller (brayer) inks the raised surface that is left.</li>
        <li><b>Intaglio</b>: lines are cut into a metal plate by hand (engraving, drypoint) or bitten by acid (etching). Ink is pushed into them, the surface wiped, and a press forces damp paper into the lines.</li>
        <li><b>Screen printing</b>: a stencil on a fine mesh blocks the ink; a squeegee pushes it through the open areas. Each color is usually its own screen, printed in register.</li>
      </ul>
      <p>The figure runs all three at once. Watch the prints below: relief and intaglio prints are <b>mirror images</b> of the matrix, because the paper is laid face down on it and turned over, so lettering must be cut backward. A screen print is not reversed: the paper sits under the screen, face up. (Lithography, a fourth family, prints from a flat stone or plate using the way grease and water repel.)</p>
      <p><b>Collage</b> glues cut or torn materials (papers, photographs, fabric) to a ground; Georges Braque and Pablo Picasso made the first <i>papiers collés</i> in 1912. <b>Mixed media</b> combines processes in one work: a screen print drawn into, a collage painted over. Collage is built on <b>layer</b>, <b>opacity</b> and <b>juxtaposition</b>; and found images in it must be cited and transformed like any preexisting work.</p>`,
    cam: { target: [ST.print, 0.8, 0], az: -3, el: 20, dist: 82 }, lit: 'prints', look: {}, scene: 'print',
    fig: 'Where the ink sits',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const anat = s => M.ANAT[M.cycle(s, 'anatomy', M.ANAT.length).k];
const stage = s => M.contrastAt(M.U(s, 'contrast'));
const cls = s => M.CLASSES[M.cycle(s, 'classes', M.CLASSES.length).k];
const lvl = (s, k) => M.levelNow(LV(k), M.hierAt(M.U(s, 'hier')));
const sp = s => { const u = M.U(s, 'spacing'); return { kern: Math.round(M.kernAt(u)), track: Math.round(M.trackAt(u)), lead: +M.leadAt(u).toFixed(1) }; };
const algn = s => { const st = M.stepper(M.U(s, 'grid'), M.ALIGN.length, 0.72); return M.ALIGN[st.t < 0.5 ? st.k : st.next]; };
const meas = s => M.measureAt(M.U(s, 'read'));
const mode = s => { const st = M.stepper(M.U(s, 'textimg'), M.MODES.length, 0.7); return M.MODES[st.t < 0.5 ? st.k : st.next]; };
const ex = s => M.EXPSEQ[M.expAt(M.U(s, 'exposure')).k];
const dq = s => M.DOFSEQ[M.dofAt(M.U(s, 'dof')).k];
const ppi = s => M.PPI[M.resAt(M.U(s, 'res')).k];
const shown = s => { const e = M.edgeAt(M.U(s, 'layers')); let a = 0; for (let i = 0; i < M.STRIPS; i++) a += M.maskAt((i + 0.5) / M.STRIPS, e); return a / M.STRIPS; };
const letterP = (ch, text) => ({ text, facts: s => [['now naming', anat(s).name.toLowerCase()]] });
export const PLATES = {
  pGrid: { text: 'The poster’s grid: six columns inside the margins. Every element starts and ends on a column edge.', facts: () => [['columns', '6']] },
  pImage: { text: 'The image: a made-up photograph (sky, sun, hills) spanning the full width.', facts: () => [['rank', 'second, after the headline']] },
  pHead: { text: 'The headline: the largest and heaviest type, in the one strong color, so it is read first.', facts: () => [['rank', 'first']] },
  pBody: { text: 'The subhead and the body text: the lower levels of the hierarchy, read last.', facts: () => [['rank', 'third and fourth']] },
  eye: { text: 'Where the reader’s eye rests (a fixation) before it jumps (a saccade) to the next thing.', facts: s => [['path', 'headline → image → subhead → body'], ['stop', `${M.stepper(M.U(s, 'poster'), 5, 0.55).k + 1} of 5`]] },
  H: letterP('H', 'A capital H: two stems to the cap height, a crossbar, four bracketed serifs.'),
  o: letterP('o', 'A lowercase o: a bowl around a counter. It overshoots the baseline and x-height slightly so it looks as tall as the flat letters.'),
  d: letterP('d', 'A lowercase d: a bowl and a stem whose ascender rises above the x-height.'),
  p: letterP('p', 'A lowercase p: a bowl and a stem whose descender drops below the baseline.'),
  guides: { text: 'The guidelines a face is drawn on, in thousandths of an em.', facts: () => M.GUIDES.map(g => [g.name, neg(g.y)]) },
  measure: { text: 'The part being named, measured from the baseline or lit where it is.', facts: s => [['part', anat(s).name], ['what it is', anat(s).text]] },
  oC: { text: 'The o: its sides thick, its top and bottom thinner. How much thinner is its contrast.', facts: s => { const c = stage(s), k = M.strokes(c.ratio, c.stress); return [['thick : thin', `${(k.thick / k.thin).toFixed(1)} : 1`], ['stage', M.STAGES[c.k].name]]; } },
  stemC: { text: 'An l: one stem, with serifs as fine as the o’s thin strokes (none in a monoline sans).', facts: s => [['serifs', stage(s).serif > 0.5 ? 'yes' : 'none']] },
  stress: { text: 'The stress axis: the line through the thinnest parts of the o. Tilted in old style faces, upright in moderns.', facts: s => [['stress', `${Math.round(stage(s).stress)}° from upright`]] },
  serif: { text: 'A serif n: bracketed serifs (they flare into the stem) and moderate contrast.', facts: () => [['examples', M.CLASSES[0].eg]] },
  sans: { text: 'A sans serif n: no serifs, strokes nearly one weight.', facts: () => [['examples', M.CLASSES[1].eg]] },
  slab: { text: 'A slab serif n: square serifs nearly as heavy as the stems.', facts: () => [['examples', M.CLASSES[2].eg]] },
  script: { text: 'A script n: one slanted, joined stroke, as if written.', facts: () => [['examples', M.CLASSES[3].eg]] },
  display: { text: 'A display n: a fat face, enormous stems against hairline thins and serifs. Built to be seen large.', facts: () => [['examples', M.CLASSES[4].eg]] },
  pick: { text: 'The class being described.', facts: s => [['class', cls(s).name], ['used for', cls(s).use]] },
  page: { text: 'A US letter page, 8½ × 11 inches, with made-up text greeked as bars.', facts: () => [['inch', `${M.PT_IN} points`], ['pica', `${M.PT_PICA} points`]] },
  head: { text: 'The headline: first in the hierarchy.', facts: s => [['size', `${Math.round(lvl(s, 'head').pt)} pt`], ['weight', `${Math.round(lvl(s, 'head').wt)}`]] },
  sub: { text: 'The subhead: second.', facts: s => [['size', `${Math.round(lvl(s, 'sub').pt)} pt`]] },
  body: { text: 'The body text: the reading level, set at a comfortable size.', facts: () => [['size', `${LV('body').pt} pt`]] },
  cap: { text: 'The caption: the smallest level.', facts: s => [['size', `${Math.round(lvl(s, 'cap').pt)} pt`]] },
  kernRow: { text: `The pair ${M.KERN.pair}: their slanted strokes leave a wedge of space at the default spacing.`, facts: s => [['kern now', `${neg(sp(s).kern)} / 1,000 em`]] },
  sorts: { text: 'Each letter’s body: its width plus the space built in at either side (its sidebearings). Kerning lets bodies overlap.', facts: () => [['em', `${loc(M.EM)} units`]] },
  kernAmt: { text: 'The kern: space removed between one pair only.', facts: () => [['this pair', `${neg(M.KERN.kern)} units`]] },
  trackRow: { text: `The word ${M.TRACK.word}, tracked: the same space added after every letter.`, facts: s => [['tracking now', `${neg(sp(s).track)}`]] },
  trackGap: { text: 'The tracking: equal space between every pair.', facts: () => [['range shown', `${neg(M.TRACK.lo)} to +${M.TRACK.hi}`]] },
  leadRow: { text: `Four lines of ${M.LEAD.size}-point type.`, facts: s => [['set', `${M.LEAD.size}/${sp(s).lead}`]] },
  leadDim: { text: 'The leading: baseline to baseline, in points.', facts: s => [['now', `${sp(s).lead} pt`], ['auto', `${pc(M.LEAD.auto)} of size`]] },
  gPage: { text: `A US letter page, ${M.PAGE.w} × ${M.PAGE.h} points, inside ${M.PAGE.margin}-point margins.`, facts: () => [['live area', `${M.PAGE.w - 2 * M.PAGE.margin} × ${M.PAGE.h - 2 * M.PAGE.margin} pt`]] },
  cols: { text: 'The columns (blue) and the gutters between them.', facts: () => [['column', `${M.COL} pt`], ['gutter', `${M.PAGE.gutter} pt`], ['4 columns', `${M.span(4)} pt`]] },
  gImage: { text: 'An image spanning four columns: its edges line up with the text beside and below it.', facts: () => [['width', `${M.span(4)} pt`]] },
  gHead: { text: 'The headline across all six columns.', facts: () => [['width', `${M.span(6)} pt`]] },
  gText: { text: 'Text blocks on two and three columns, aligned in turn.', facts: s => [['alignment', algn(s).name]] },
  rText: { text: `A made-up paragraph of ${M.WORDS.length} words, reflowed to the measure.`, facts: s => [['lines', `${M.flow(meas(s)).length}`]] },
  ruler: { text: `Characters per line. Blue: ${M.MEASURE.lo} to ${M.MEASURE.hi}, comfortable for one column; ${M.MEASURE.ideal} ideal (Bringhurst, 1992).`, facts: () => [['comfortable', `${M.MEASURE.lo}–${M.MEASURE.hi}`]] },
  mMark: { text: 'The measure: the length of the line.', facts: s => [['now', `${meas(s)} characters`], ['comfortable?', M.inBand(meas(s)) ? 'yes' : 'no']] },
  tFrame: { text: 'A poster, 12 by 16 units: one image and three kinds of text, arranged four ways.', facts: s => [['now', mode(s).name]] },
  tImage: { text: 'A made-up photograph: sky, sun, two hills (the near one dark).', facts: s => [['now', mode(s).name]] },
  tHead: { text: 'The headline, three words.', facts: s => [['relationship', mode(s).name], ['what happens', mode(s).text]] },
  tCaption: { text: 'A caption: two short lines tied to the image.', facts: () => [['job', 'anchors the meaning']] },
  tBody: { text: 'Body text: in the runaround it wraps the image.', facts: s => [['now', mode(s).name]] },
  scrim: { text: 'A scrim: a translucent dark band that keeps type readable over a busy image.', facts: () => [['restores', 'value contrast, figure/ground']] },
  tGlyphs: { text: 'Type as image: H and o large enough to be the main visual form; the photograph sits in the o’s counter.', facts: () => [['dominant', 'the letterforms']] },
  aperture: { text: 'The aperture: a red opening whose diameter is the focal length ÷ the f-number.', facts: s => [['f-number', f(ex(s)[0])], ['area', 'goes as 1/N²']] },
  prism: { text: 'The light gathered, drawn as a block: height the aperture’s area, length the shutter time, depth the ISO.', facts: s => [['settings', `${f(ex(s)[0])}, ${t(ex(s)[1])}, ISO ${ex(s)[2]}`], ['exposure', `EV ${M.EV(ex(s)[0], ex(s)[1]) - Math.log2(ex(s)[2] / 100)} at ISO 100`]] },
  tile: { text: 'A patch of the photograph: the same brightness at every setting shown.', facts: () => [['exposure', 'unchanged']] },
  noise: { text: 'Noise: random speckle that grows as the signal is amplified.', facts: s => [['ISO', `${ex(s)[2]}`]] },
  lensD: { text: 'A camera with a full-frame (36 × 24 mm) sensor, focused at 3 m.', facts: s => [['lens', `${dq(s)[0]} mm at f/${dq(s)[1]}`]] },
  ground: { text: 'The ground, marked in meters from the camera.', facts: () => [['axis', `0 to ${M.DEPTH / 1000} m`]] },
  postsD: { text: 'Posts at 1.5, 6 and 10 m, in front of and behind the subject.', facts: s => { const [fl, N] = dq(s); return M.POSTS.filter(p => p !== M.LENS.s).map(p => [`${p / 1000} m`, M.blur(fl, N, p) <= M.LENS.c ? 'looks sharp' : 'blurred']); } },
  subject: { text: 'The subject, where the lens is focused: its blur circle is a point.', facts: () => [['distance', `${M.LENS.s / 1000} m`]] },
  zone: { text: `Depth of field: the distances whose blur circles stay under ${M.LENS.c} mm.`, facts: s => { const [fl, N] = dq(s), z = DZ(fl, N); return [['near', `${m1(z.near)} m`], ['far', z.far === Infinity ? 'infinity' : `${m1(z.far)} m`]]; } },
  discs: { text: 'Blur circles: how far a point at each distance spreads on the sensor (drawn enlarged).', facts: s => { const [fl, N] = dq(s); return M.POSTS.map(p => [`${p / 1000} m`, `${M.blur(fl, N, p).toFixed(3)} mm`]); } },
  fan: { text: 'The angle of view across the frame’s 36 mm width.', facts: s => [['lens', `${dq(s)[0]} mm`], ['angle', `${M.aov(dq(s)[0]).toFixed(1)}°`]] },
  rasterG: { text: `A raster disc: ${M.PX.n} × ${M.PX.n} pixels, each one color. Enlarged, the pixels just get bigger.`, facts: s => [['zoom', pc(M.zoomAt(M.U(s, 'raster')))], ['pixels', `${M.PX.n ** 2}`]] },
  vectorG: { text: 'A vector disc: one closed path, filled. Enlarged, it is redrawn at the new size.', facts: s => [['zoom', pc(M.zoomAt(M.U(s, 'raster')))], ['edge', 'still smooth']] },
  anchors: { text: 'Four anchor points, each with two handles that set the direction of the curve through it.', facts: () => [['handle length', `${M.BEZ_K.toFixed(3)} × radius`]] },
  printR: { text: `The print of one ${loc(M.IMG.w)} × ${loc(M.IMG.h)}-pixel file (made-up image).`, facts: s => [['ppi', `${ppi(s)}`], ['print', `${M.printIn(ppi(s)).join(' × ')} in`]] },
  pxgrid: { text: `The pixel grid, one square per ${M.CELL} × ${M.CELL} pixels. Red: one block, growing as the ppi falls.`, facts: s => [['one block', `${(M.CELL / ppi(s)).toFixed(2)} in wide`]] },
  ruler2: { text: 'A ruler in inches, at the print’s real size.', facts: () => [['marks', 'every 5 in']] },
  typeL: { text: 'The type layer, on top: the headline, with transparent space around it.', facts: () => [['opacity', '100%']] },
  photoL: { text: 'The photo layer, shown through its mask.', facts: s => [['revealed', pc(shown(s))]] },
  bgL: { text: 'The background layer, at the bottom of the stack.', facts: () => [['opacity', '100%']] },
  maskL: { text: 'The layer mask: white reveals the photo, black conceals it, gray partly. Hidden pixels are kept, not erased.', facts: s => [['photo revealed', pc(shown(s))]] },
  prints: { text: 'The three prints. Relief and intaglio are mirror images of their matrix; the screen print reads the same way as its stencil.', facts: () => [['mirrored', 'relief, intaglio'], ['not mirrored', 'screen print']] },
  relief: { text: 'A relief block: the raised surface takes the ink; the cut-away areas print as the paper’s white.', facts: s => [['now', M.printStep(M.U(s, 'print'))]] },
  intaglio: { text: 'An intaglio plate: ink lies in the incised grooves; the wiped surface prints white.', facts: s => [['now', M.printStep(M.U(s, 'print'))]] },
  screen: { text: 'A screen: a stencil (blue) on mesh in a frame; the squeegee pushes ink through the open mesh onto the paper below.', facts: s => [['now', M.printStep(M.U(s, 'print'))]] },
  collage: { text: 'Collage: cut papers, one translucent tissue, glued down overlapping on a ground.', facts: () => [['built from', 'layer, opacity, juxtaposition']] },
};
