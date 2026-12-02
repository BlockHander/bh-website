// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const r = x => Math.round(x);
const pc = x => `${Math.round(100 * x)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const Ls = '<i>L</i>*';
const S = k => M.SCHEMES.find(x => x.key === k);
const names = k => S(k).at.map(M.hue).join(', ');
const step = L => M.stepAt(L).toFixed(1);
const dims = s => M.dimsAt(M.U(s, 'dims'));
const mixD = s => M.mixD(M.U(s, 'mix'));

export const PAGES = [
  {
    kicker: 'Chapter 3', title: 'Color', sub: 'hue, value, saturation, mixing and interaction',
    body: `
      <p class="lede">Color is often the first thing a viewer notices and the hardest thing to control, because a color is never seen alone: it changes with the light, the surface it is on, and every color beside it.</p>
      <p>Any color can be described by three separate qualities. Its <b>hue</b> is its color family, a position on the color wheel. Its <b>value</b> is how light or dark it is. Its <b>saturation</b> (also called intensity or chroma) is how pure or how greyed it is. The figure changes one quality at a time. First the hue moves around the wheel from red to blue. Then the blue fades to a grey of the same value. Last, the red is lightened with white and darkened with black. Watch the three pointers: only one moves at a time.</p>
      <p>The figure paints every hue of the wheel in its own color. Tints, shades and tones are drawn as transparent films over a tile (white, grey or black), so each one is a real blend.</p>
      <p>The chapter covers the three dimensions of color; the wheel and the relationships drawn on it; tints, shades and tones; mixing light and mixing ink; warm and cool; how colors change one another (Josef Albers, <i>Interaction of Color</i>, 1963); value inside color; color for emphasis, unity and mood; and color on screen versus in print.</p>
      <p>Color is one of the 2-D skills on the AP rubric, alongside line, shape, value, emphasis, contrast and the rest. There is no written exam. Readers judge the color in your images: in row D of the Sustained Investigation rubric, and as part of the single Selected Works score. The course framework gives this as its example of describing a skill: focus on color within a graphic design, “using words to describe how skillful use of color emphasizes shapes that are integral to the design concept.”</p>`,
    cam: { target: [ST.dims - 0.4, 2.6, 0], az: -6, el: 6, dist: 50 }, lit: 'swatch', look: {}, scene: 'dims',
    fig: 'One color, three dials',
  },
  {
    kicker: '3.1', title: 'Hue, value and saturation', sub: 'three separate dimensions of every color',
    body: `
      <p class="lede">A color is not one quality. It is three, and each can change while the other two stay still.</p>
      <ul>
        <li><b>Hue</b>: the color family, such as red, blue-green or yellow-orange, and its position on the wheel. White, black and the greys have no hue. They are <b>neutrals</b> (achromatic).</li>
        <li><b>Value</b>: lightness or darkness. A <b>value scale</b> runs in steps from black to white; the figure’s has ${M.STEPS}. Every hue has a value of its own. A pure yellow is light and a pure violet is dark.</li>
        <li><b>Saturation</b>, also called <b>intensity</b> or <b>chroma</b>: how vivid a color is, from the pure hue down to a grey of the same value. A low-saturation color is muted, dull or greyed.</li>
      </ul>
      <p>The figure measures its own colors on the 0–100 lightness scale (${Ls}, 0 black, 100 white). Its red is ${Ls} ${r(M.L.red)} and its blue is ${Ls} ${r(M.L.blue)}. Both fall between steps 4 and 5 (${step(M.L.red)} and ${step(M.L.blue)}). They are different hues at almost the same value, so the value pointer ends where it started as the hue swings from one to the other. On the way it dips a little, because the violets between them are darker (violet is ${Ls} ${r(M.L.violet)}). When the blue is drained to grey, the value pointer stays put too: the grey is ${Ls} ${r(M.L.grey)}.</p>
      <p>In paint the dimensions are harder to separate. Adding white raises value but also lowers saturation. To lower saturation alone, mix in a grey of the same value, or a little of the hue’s complement. Albert Munsell’s color system (1905) names every color by these three coordinates: hue, value and chroma.</p>
      <p>In your writing, name the dimension you changed. “I lowered the saturation of the background so the red figure would stand out” is evidence of a skill. “I used bold colors” is not.</p>`,
    cam: { target: [ST.dims - 0.4, 2.0, 0], az: -4, el: 8, dist: 48 }, lit: 'hueDial', look: {}, scene: 'dims',
    fig: 'Hue, value, saturation',
  },
  {
    kicker: '3.2', title: 'The color wheel', sub: 'primary, secondary and tertiary hues',
    body: `
      <p class="lede">The color wheel bends the spectrum into a circle, so that every hue sits between the two it can be mixed from. Isaac Newton drew the first color circle in <i>Opticks</i> (1704).</p>
      <p>The painter’s wheel, the one art classes use, has ${M.N} hues:</p>
      <ul>
        <li><b>Primary</b>: ${M.ofOrder(0).map(M.hue).join(', ')}. In this traditional model they cannot be mixed from other hues, and all the others are mixed from them. They sit evenly spaced, a third of the way around from each other.</li>
        <li><b>Secondary</b>: ${M.ofOrder(1).map(i => `${M.hue(i)} (${M.parents(i).map(M.hue).join(' + ')})`).join(', ')}. Each is mixed from two primaries and sits halfway between them.</li>
        <li><b>Tertiary</b>: ${M.ofOrder(2).map(M.hue).join(', ')}. Each mixes a primary with the secondary beside it, and its name puts the primary first.</li>
      </ul>
      <p>The figure lifts each order in turn. The ink lines join each hue to the two it is mixed from.</p>
      <p>Light and print use other primaries: red, green and blue for light, and cyan, magenta and yellow for ink (topic 3.5). So the color wheel in a digital program is arranged differently. On it, red’s opposite is cyan, not green. Use the wheel your medium uses, and name it when you write about a scheme.</p>`,
    cam: { target: [ST.wheel, 1.6, 0], az: -4, el: 10, dist: 54 }, lit: 'wheel', look: {}, scene: 'wheel',
    fig: 'Primaries, secondaries, tertiaries',
  },
  {
    kicker: '3.3', title: 'Contrasting schemes', sub: 'complementary, split-complementary and triadic',
    body: `
      <p class="lede">A color scheme is a choice of positions on the wheel. The shape those positions make, a line, a narrow triangle or an even one, predicts how much the hues will contrast.</p>
      <ul>
        <li><b>Complementary</b>: two hues directly opposite, ${M.steps(...S('comp').at)} steps (${M.steps(...S('comp').at) * M.DEG}°) apart: ${names('comp')}; blue and orange; yellow and violet. This is the strongest hue contrast. Side by side, complements make each other look more intense. Mixed together in paint, they cancel toward a grey or brown.</li>
        <li><b>Split-complementary</b>: a hue and the two hues on either side of its complement: ${names('split')}. It keeps most of the contrast with less tension.</li>
        <li><b>Triadic</b>: three hues evenly spaced, ${M.steps(S('triad').at[0], S('triad').at[1])} steps (${M.steps(S('triad').at[0], S('triad').at[1]) * M.DEG}°) apart: ${names('triad')}, which are the primaries, or orange, green and violet. It is lively and balanced.</li>
      </ul>
      <p>The figure keys every scheme on red and draws its shape. Turn the shape and the same relationship holds for any starting hue.</p>
      <p>A scheme is a plan, not a guarantee. Equal amounts of two complements at full saturation compete for attention. Most strong designs let one hue dominate, use the others in smaller areas, and vary their value and saturation. That use of <b>proportion</b> is what readers notice as skill.</p>`,
    cam: { target: [ST.scheme + 0.6, 1.6, 0], az: -4, el: 10, dist: 56 }, lit: 'scheme', look: { near: 0 }, scene: 'scheme',
    fig: 'Opposite and evenly spaced',
  },
  {
    kicker: '3.3', title: 'Close schemes', sub: 'analogous and monochromatic',
    body: `
      <p class="lede">The opposite approach chooses hues close together on the wheel. These schemes unify a work easily, but they need value contrast to stay readable.</p>
      <ul>
        <li><b>Analogous</b>: two to four neighbors on the wheel, such as ${names('analog')}. These hues share a parent, so they sit together calmly. Analogous schemes are common in landscapes (greens, yellow-greens, blue-greens) and in designs that should feel unified.</li>
        <li><b>Monochromatic</b>: one hue with its tints, shades and tones, like the ladder of reds in the figure. Unity is built in. Contrast must come from value, saturation, texture and scale.</li>
      </ul>
      <p>An <b>achromatic</b> scheme uses no hue at all: black, white and greys. A neutral scheme with one accent, a grey design with a single red, combines the calm of a close scheme with a strong focal point (topic 3.9).</p>
      <p>Close schemes fail in a predictable way. If all the hues share a value, the shapes melt together, and from across a room, or in a small portfolio image, the work reads as one flat area. Check it in greyscale (topic 3.8).</p>`,
    cam: { target: [ST.scheme + 1.6, 1.6, 0], az: -4, el: 10, dist: 60 }, lit: 'scheme', look: { near: 1 }, scene: 'scheme',
    fig: 'Neighbors and one hue',
  },
  {
    kicker: '3.4', title: 'Tints, shades and tones', sub: 'a hue with white, black or grey',
    body: `
      <p class="lede">Each hue has a whole family of colors, made by mixing in a neutral.</p>
      ${tbl(['add', 'name', 'what changes', `red’s ${Ls}, 0% → ${pc(M.AMOUNTS.at(-1))} added`], M.MIXES.map((m, i) => [m.adds, m.name.toLowerCase().replace(/s$/, ''), m.does, `${r(M.MIX_L[i][0])} → ${r(M.MIX_L[i].at(-1))}`]))}
      <ul>
        <li>A <b>tint</b> is a hue plus white: lighter and softer. Pastels are tints.</li>
        <li>A <b>shade</b> is a hue plus black: darker. Black can deaden a hue, so many painters darken a color with its complement or a darker neighbor instead.</li>
        <li>A <b>tone</b> is a hue plus grey: duller. If the grey matches the hue’s value, as the grey in the figure matches its red, only the saturation changes. The tone row keeps its ${Ls} near ${r(M.L.red)} all the way across.</li>
      </ul>
      <p>The figure lifts one tile at a time along each row and prints its lightness.</p>
      <p>On screen, the HSB (hue, saturation, brightness) sliders do the same work. Lowering saturation at full brightness makes a tint. Lowering brightness makes a shade. Lowering saturation at a middle brightness makes a tone.</p>
      <p>A palette built from one or two hues and their tints, shades and tones looks deliberate. Colors squeezed straight from the tube often look as if they came from different works.</p>`,
    cam: { target: [ST.tts - 0.6, 1.2, 0], az: -6, el: 10, dist: 52 }, lit: 'tones', look: {}, scene: 'tts',
    fig: 'Red with white, black, grey',
  },
  {
    kicker: '3.5', title: 'Mixing light, mixing ink', sub: 'additive (RGB) and subtractive (CMY + K)',
    body: `
      <p class="lede">Colors mix in two opposite ways, depending on whether you are adding light or taking it away.</p>
      <p><b>Additive mixing</b> is mixing light. Start in darkness and add colored light: red, green and blue are the primaries. ${M.ADD.names.map((n, i) => `${i ? n : n[0].toUpperCase() + n.slice(1)} and ${M.ADD.names[(i + 1) % 3]} make ${M.ADD.pairs[i]}`).join('; ')}. All three together make white. Every pixel of a screen is three tiny lights, red, green and blue.</p>
      <p><b>Subtractive mixing</b> is mixing pigment, dye or ink. Start with white paper, which reflects all light. Each ink absorbs, or subtracts, part of it: cyan absorbs red, magenta absorbs green, and yellow absorbs blue. ${M.SUB.names.map((n, i) => `${i ? n : n[0].toUpperCase() + n.slice(1)} and ${M.SUB.names[(i + 1) % 3]} make ${M.SUB.pairs[i]}`).join('; ')}. All three together should make black. In practice they make a muddy dark brown, so printers add black ink, called <b>K</b> (for “key”). That gives <b>CMYK</b>.</p>
      <p>In the figure the three lights really add on black and the three inks really multiply on white, so every overlap shows the color it makes.</p>
      <p>The painter’s red–yellow–blue wheel is a simplified subtractive model. Every pigment absorbs some light, so each one added to a mix makes it duller and darker. A mix of many paints ends up as mud.</p>`,
    cam: { target: [ST.mix, 1.4, 0], az: -4, el: 8, dist: 52 }, lit: 'additive', look: {}, scene: 'mix',
    fig: 'Light adds, ink subtracts',
  },
  {
    kicker: '3.6', title: 'Warm and cool', sub: 'color temperature; advancing and receding',
    body: `
      <p class="lede">Hues feel warm or cool, and that feeling changes how far away they seem.</p>
      <ul>
        <li><b>Warm</b> hues are the reds, oranges and yellows: the colors of fire and sun.</li>
        <li><b>Cool</b> hues are the blues, greens and violets: the colors of water, shadow and distance.</li>
      </ul>
      <p>Temperature is relative. A red-violet looks cool beside orange and warm beside blue, and even a grey leans warm or cool depending on its neighbors.</p>
      <p>Warm, saturated and high-contrast colors tend to <b>advance</b>: they seem to come forward from the picture plane. Cool, muted colors close in value to their surroundings tend to <b>recede</b>. Landscape painters use this as <b>atmospheric perspective</b>: distant hills are painted bluer, lighter and less saturated than near ones. In the figure, every swatch really lies on the picture plane. The ghosts show where each one seems to sit.</p>
      <p>Temperature also sets mood. Warm palettes are usually read as energetic, urgent or intimate; cool palettes as calm, distant or cold. These are tendencies, not rules. Context, value and saturation can turn them around.</p>`,
    cam: { target: [ST.temp, 2.2, 0], az: -38, el: 14, dist: 56 }, lit: 'warm', look: {}, scene: 'temp',
    fig: 'Warm advances, cool recedes',
  },
  {
    kicker: '3.7', title: 'Color is relative', sub: 'simultaneous contrast',
    body: `
      <p class="lede">The same paint can look like two different colors. Every color is seen against its neighbors, and they change it.</p>
      <p>Josef Albers, who taught at the Bauhaus, at Black Mountain College and at Yale, built his color course on this. In <i>Interaction of Color</i> (1963) he argued that a color is almost never seen as it physically is, and he taught through exercises with sheets of colored paper rather than through rules. The figure repeats his most famous exercise: one grey (${Ls} ${r(M.ALB_L[0][0])}) on black and on white. On black it looks lighter. On white it looks darker. The bridge of the same grey that slides between them proves it is one color.</p>
      <p>This is <b>simultaneous contrast</b>, described by the chemist Michel-Eugène Chevreul in 1839. A color pushes its neighbor toward the opposite of itself:</p>
      <ul>
        <li>in value: a dark ground makes a color look lighter, and a light ground makes it look darker;</li>
        <li>in hue: a grey on a red ground takes on a slightly green cast, the red’s complement;</li>
        <li>in saturation: a muted color looks brighter among greys and duller among vivid colors.</li>
      </ul>
      <p>So judge a color where it will be seen, beside its neighbors. A swatch mixed on the palette and judged there will look different on the work.</p>`,
    cam: { target: [ST.albers, 1.6, 0], az: -4, el: 6, dist: 48 }, lit: 'inners', look: { two: 0 }, scene: 'albers',
    fig: 'One grey, two grounds',
  },
  {
    kicker: '3.7', title: 'Two colors that look like one', sub: 'Albers’ exercise in reverse',
    body: `
      <p class="lede">If a ground can make one color look like two, it can also make two colors look like one.</p>
      <p>Here the small squares are different greys. The left is darker (${Ls} ${r(M.ALB_L[1][0])}) and the right is lighter (${Ls} ${r(M.ALB_L[1][1])}). The darker one sits on black, which lightens it. The lighter one sits on white, which darkens it. Each is pushed toward the middle, and the two look close. Only the bridge, a strip of each grey joined edge to edge, shows how far apart they are.</p>
      <p>Albers’ students worked through exercises like these with colored paper: one color made to look like two, two made to look like one, opaque papers arranged to look transparent. The rubric’s 2-D skills include <b>opacity</b> and <b>transparency</b>, and both can be built from flat color alone.</p>
      <p>A related effect is <b>optical mixing</b>. Small marks of two colors placed side by side blend in the eye at a distance, as the dots of a printed image do.</p>
      <p>What this means for revision: when a color “looks wrong,” the fix is often a change to its neighbor, not to the color itself.</p>`,
    cam: { target: [ST.albers, 1.6, 0], az: -4, el: 6, dist: 48 }, lit: 'bridge', look: { two: 1 }, scene: 'albers',
    fig: 'Two greys, one look',
  },
  {
    kicker: '3.8', title: 'Value in color', sub: 'checking a palette in greyscale',
    body: `
      <p class="lede">Hue gets the attention, but value does most of the work. A design reads, at a distance and in a small photograph, through its lights and darks.</p>
      <p>The figure checks two hypothetical palettes by wiping them into greyscale, the way a black-and-white photocopy would show them.</p>
      ${tbl(['palette', 'colors and their ' + Ls, 'spread'], [['before', M.BEFORE.map(p => `${p.name} ${r(p.L)}`).join(', '), r(M.spread(M.BEFORE))], ['after', M.AFTER.map(p => `${p.name} ${r(p.L)}`).join(', '), r(M.spread(M.AFTER))]])}
      <p>The first palette has three clearly different colors that almost vanish into one grey: they are only ${r(M.spread(M.BEFORE))} points apart in lightness. Where a red and a blue of equal value meet, the edge seems to vibrate, because the eye sees the change in hue but finds no edge in value. The revised palette keeps the hues and spreads their values ${r(M.spread(M.AFTER))} points apart. Now the shapes hold together in greyscale too.</p>
      <p>To check a palette, photograph the work in black-and-white mode, desaturate a copy in an editing program, or squint until the hues fade. If the image falls apart, the problem is value, not hue. Plan the value structure first (topic 3.1’s nine-step scale is the tool), then choose hues to fit it.</p>`,
    cam: { target: [ST.grey, 1.8, 0], az: -4, el: 6, dist: 46 }, lit: 'before', look: {}, scene: 'grey',
    fig: 'Palettes, then their greys',
  },
  {
    kicker: '3.9', title: 'Color for emphasis', sub: 'an accent among neutrals',
    body: `
      <p class="lede">The eye goes first to the place of greatest contrast. Color is the quickest way to make that place.</p>
      <p>In the figure, nine shapes share one grey, and a single saturated red moves from shape to shape. Wherever it goes, it becomes the <b>focal point</b>. Its shape and size don’t change. Only its color does.</p>
      <p>Ways to build emphasis with color:</p>
      <ul>
        <li><b>saturation</b>: one intense color among muted ones;</li>
        <li><b>hue</b>: a complement set against a field of its opposite, such as a small orange in a blue design;</li>
        <li><b>temperature</b>: a warm accent in a cool design (it also advances);</li>
        <li><b>value</b>: the strongest light-dark contrast placed at the focal point.</li>
      </ul>
      <p>Emphasis depends on <b>proportion</b>. A small area of intense color holds its own against a large area of muted color. Give the accent too much area and it becomes the field. In graphic design, color also sets <b>hierarchy</b>: one color for headings, another for links, a third for warnings, used the same way everywhere.</p>
      <p>Describe it with visual evidence: what is emphasized, by which dimension of color, and against what.</p>`,
    cam: { target: [ST.emph, 2.2, 0], az: -4, el: 8, dist: 48 }, lit: 'accent', look: { uni: 0 }, scene: 'emph',
    fig: 'One accent, the focal point',
  },
  {
    kicker: '3.9', title: 'Color for unity and mood', sub: 'a limited palette, repeated',
    body: `
      <p class="lede">Repeating a color ties the parts of a work together. The overall palette sets its mood.</p>
      <p>On this page the nine shapes take one hue family, blues at ${M.UNITY.length} different values, and the red accent remains. The repeated blue gives <b>unity</b>. The changing values give <b>variety</b> inside it. The red still leads the eye, now with more force, because it is the one warm hue in a cool design.</p>
      <ul>
        <li><b>Limited palette</b>: a few colors, plus their tints, shades and tones, used across the whole work.</li>
        <li><b>Repetition</b>: each important color appears in more than one place, so the eye travels between them (this is <b>rhythm</b> and <b>movement</b>).</li>
        <li><b>A shared mix</b>: a little of one color mixed into all the others pulls them toward each other.</li>
      </ul>
      <p><b>Mood</b> comes from all three dimensions together. Cool hues, low saturation and close values feel quiet or melancholy. Warm hues, high saturation and strong value contrast feel energetic or tense. Meanings also depend on culture and context: white is worn for weddings in some cultures and for mourning in others.</p>
      <p>Across a Sustained Investigation, a palette can be one of the threads that makes 15 images read as one inquiry, and a deliberate change of palette is visible evidence of experimentation and revision.</p>`,
    cam: { target: [ST.emph, 2.2, 0], az: -4, el: 8, dist: 48 }, lit: 'layout', look: { uni: 1 }, scene: 'emph',
    fig: 'One hue family, one accent',
  },
  {
    kicker: '3.10', title: 'Screen and print', sub: 'RGB, CMYK and gamut',
    body: `
      <p class="lede">A color on a screen and the same color on paper are made in opposite ways, and they don’t have the same range.</p>
      <ul>
        <li><b>Screens</b> mix light (additive, RGB). Each pixel sets red, green and blue, each to one of ${M.LEVELS} levels in ordinary 8-bit color: ${M.LEVELS}<sup>3</sup> = ${M.COMBOS.toLocaleString('en-US')} combinations. Colors are often written in hexadecimal, two digits each for red, green and blue.</li>
        <li><b>Print</b> mixes ink (subtractive, CMYK). Tiny dots of cyan, magenta, yellow and black, in a pattern called a <b>halftone</b>, blend in the eye.</li>
      </ul>
      <p>A device’s <b>gamut</b> is the range of colors it can reproduce. The schematic figure draws every color we can see as the outer outline. Inside it is the triangle of colors a screen’s RGB lights can mix, and inside that the smaller region a CMYK press can print. The red dot is a screen color. While it is inside the print region, it prints as it looks. When it wanders out, the printer has to substitute the nearest color it can make, and vivid screen colors come out duller.</p>
      <p>In practice, convert a file meant for print to CMYK early, and preview it with soft-proofing or a gamut warning. Expect brilliant blues, greens and oranges to lose some intensity.</p>
      <p>For the portfolio, the direction runs the other way. Readers score images on screens, so photograph each work in even light, and correct the image until its color matches the work.</p>`,
    cam: { target: [ST.gamut, 1.6, 0], az: -4, el: 6, dist: 40 }, lit: 'cmyk', look: {}, scene: 'gamut',
    fig: 'What prints, of what shows',
  },
];

const sch = () => [...M.FAR, ...M.NEAR].map(k => M.SCHEMES[k]);
export const PLATES = {
  swatch: { text: 'The swatch: a grey tile with films of the hues from red round to blue, and of white and black, over it. Every color in the loop is a real blend of those.', facts: s => { const d = dims(s); return [['hue', d.sat < 0.02 ? 'none (grey)' : d.name], ['lightness', `L* ${r(d.L)}`], ['saturation', pc(d.sat)]]; } },
  hueDial: { text: 'Hue: the color family, as a position on the wheel.', facts: s => [['pointing at', dims(s).name], ['changing now', dims(s).phase]] },
  valueScale: { text: `Value: a ${M.STEPS}-step scale from near-black to white, made of ink films over white paper.`, facts: s => [['swatch at step', M.stepAt(dims(s).L).toFixed(1)], ['step 1', `L* ${r(M.STEP_L[0])}`], [`step ${M.STEPS}`, `L* ${r(M.STEP_L[M.STEPS - 1])}`]] },
  satStrip: { text: 'Saturation: the current hue fading to a grey of its own value. The grey under its films is mixed to match the hue in lightness.', facts: s => [['now', pc(dims(s).sat)], ['hue', dims(s).name], ['grey', `L* ${r(dims(s).hueL)}`]] },
  wheel: { text: `The painter’s wheel: ${M.N} hues, yellow at the top.`, facts: s => { const k = M.cycle(s, 'wheel', 3).k; return [['lifted', `${M.ORDERS[k]} hues`], ['they are', M.ofOrder(k).map(M.hue).join(', ')]]; } },
  mixlines: { text: 'Each line joins a hue to one of the two it is mixed from.', facts: () => M.ofOrder(1).map(i => [M.hue(i), M.parents(i).map(M.hue).join(' + ')]) },
  wheel2: { text: 'The same wheel. A scheme is a set of positions on it, so it works the same way from any starting hue.', facts: () => [['steps around', `${M.N}, ${M.DEG}° each`]] },
  scheme: { text: 'The scheme’s shape: a line through the center, a narrow triangle, an even triangle, a short arc, or a single position.', facts: () => sch().map(x => [x.name, x.at.map(M.hue).join(', ')]) },
  tints: { text: 'Tints: red with white added, lighter and softer at each step.', facts: () => M.AMOUNTS.map((a, j) => [`+${pc(a)} white`, `L* ${r(M.MIX_L[0][j])}`]) },
  shades: { text: 'Shades: red with black added, darker at each step.', facts: () => M.AMOUNTS.map((a, j) => [`+${pc(a)} black`, `L* ${r(M.MIX_L[1][j])}`]) },
  tones: { text: 'Tones: red with a grey of its own value added. Saturation falls while value hardly moves.', facts: () => M.AMOUNTS.map((a, j) => [`+${pc(a)} grey`, `L* ${r(M.MIX_L[2][j])}`]) },
  additive: { text: 'Red, green and blue light on black. Where they overlap they add up: lighter, toward white.', facts: s => [['overlapping', M.allOn(mixD(s)) ? 'all three' : M.pairOn(mixD(s)) ? 'in pairs' : 'not yet'], ...M.ADD.pairs.map((p, i) => [`${M.ADD.names[i]} + ${M.ADD.names[(i + 1) % 3]}`, p]), ['all three', M.ADD.all]] },
  subtractive: { text: 'Cyan, magenta and yellow ink on white. Each absorbs part of the light; together they absorb more: darker, toward black.', facts: () => [['cyan absorbs', 'red'], ['magenta absorbs', 'green'], ['yellow absorbs', 'blue'], ...M.SUB.pairs.map((p, i) => [`${M.SUB.names[i]} + ${M.SUB.names[(i + 1) % 3]}`, p]), ['all three', M.SUB.all]] },
  plane: { text: 'The picture plane: the flat surface the swatches are really on.', facts: () => [['real depth', 'none']] },
  warm: { text: 'Warm swatches (orange, red) and the ghosts showing where they seem to sit: in front of the plane.', facts: s => [['seems to come forward', `${(M.TEMP.depth * M.tempU(M.U(s, 'temp'))).toFixed(1)} units (an illustration)`]] },
  cool: { text: 'Cool swatches (a pale blue, a blue) and their ghosts behind the plane.', facts: () => [['tends to', 'recede']] },
  grounds: { text: 'Two grounds: black on the left, white on the right.', facts: () => [['black', `L* ${r(M.L.ink)}`], ['white', `L* ${r(M.L.paper)}`]] },
  inners: { text: 'The small squares. On the first page they are one grey; on the second, two different greys.', facts: () => [['one grey', `L* ${r(M.ALB_L[0][0])}`], ['two greys', `L* ${r(M.ALB_L[1][0])} and ${r(M.ALB_L[1][1])}`]] },
  bridge: { text: 'The bridge: a strip of the same paint as each square, joined across the grounds. It shows what the eye hides.', facts: s => [['now', M.bridgeU(M.U(s, 'albers')) > 0.5 ? 'joined' : 'apart']] },
  before: { text: 'A palette of three hues at nearly one value (hypothetical). In greyscale it collapses.', facts: () => M.BEFORE.map(p => [p.name, `L* ${r(p.L)}`]) },
  after: { text: 'The same hues, revised: the blue split into a deep shade and a pale tint (hypothetical).', facts: () => M.AFTER.map(p => [p.name, `L* ${r(p.L)}`]) },
  scan: { text: 'A greyscale filter passing over the palettes: it keeps each color’s value and drops its hue and saturation.', facts: () => [['before: spread', `${r(M.spread(M.BEFORE))}`], ['after: spread', `${r(M.spread(M.AFTER))}`]] },
  layout: { text: 'Nine shapes on a page. Grey on one page; on the next, one blue family at nine values.', facts: () => [['blue films', M.UNITY.map(pc).join(', ')]] },
  accent: { text: 'The accent: the only saturated warm color, so the eye goes to it first.', facts: s => [['now on', `shape ${M.ACCENT[M.cycle(s, 'emph', M.ACCENT.length).k] + 1} of ${M.SHAPES.length}`]] },
  visible: { text: 'Every color a person can see, as an outline (schematic, not measured).', facts: () => [['contains', 'both gamuts']] },
  rgb: { text: 'The screen’s gamut: the colors its red, green and blue lights can mix. Its corners are the three primaries.', facts: () => [['combinations, 8-bit', M.COMBOS.toLocaleString('en-US')]] },
  cmyk: { text: 'The print gamut: what cyan, magenta, yellow and black ink can print. It is smaller than the screen’s (schematic).', facts: s => [['the red dot', M.inside(M.CMYK, M.gamutDot(M.U(s, 'gamut'))) ? 'inside: prints as seen' : 'outside: shifts to the nearest printable color']] },
  swatchDot: { text: 'A color on screen, wandering on a loop. The grey dot is what it would print as.', facts: s => [['in RGB', M.inside(M.RGB, M.gamutDot(M.U(s, 'gamut'))) ? 'yes' : 'no'], ['in CMYK', M.inside(M.CMYK, M.gamutDot(M.U(s, 'gamut'))) ? 'yes' : 'no']] },
};
