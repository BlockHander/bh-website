// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the CED's own words (AP Art and Design Course
// and Exam Description, effective Fall 2026). The CED lists the principles without defining them: the one-line
// meanings here are the book's, in the ordinary studio sense.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
const n0 = n => Math.round(n).toLocaleString('en-US');
const f1 = x => x.toFixed(1), f2 = x => x.toFixed(2);
// a quotation from the CED, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const Q = M.MAQ, K = Q.k, BIG = M.scaled(K), MB = M.MOB, T = M.TIP;
const sumTable = `<table class="data"><tr><th>principle</th><th>what it is</th><th>how it shows in 3-D</th></tr>${M.PRINCIPLES.map(p => `<tr><td><b>${p.name}</b></td><td>${p.gloss}</td><td>${p.how}</td></tr>`).join('')}</table>`;
const scaleTable = `<table class="data"><tr><th></th><th>maquette</th><th>×${K}</th><th>factor</th></tr><tr><td>height</td><td>${n0(100 * Q.h)} cm</td><td>${f1(BIG.h)} m</td><td>×${K}</td></tr><tr><td>surface</td><td>${M.MAQ_AREA.toFixed(3)} m²</td><td>${f1(BIG.area)} m²</td><td>×${K * K}</td></tr><tr><td>volume, weight</td><td>${Q.kg} kg</td><td>${n0(BIG.kg)} kg</td><td>×${n0(K ** 3)}</td></tr></table>`;
const comAt = L => f1(M.comX(L)), MIDL = (T.from + M.TIP_L) / 2;

export const PAGES = [
  {
    kicker: 'Chapter 2', title: 'Principles of 3-D design', sub: 'unity, rhythm, balance, scale and hierarchy',
    body: `
      <p class="lede">Elements are what a sculpture is made of: lines, planes, forms, masses, spaces. Principles are how those parts are arranged, and the arrangement is what a viewer actually responds to.</p>
      <p>In the figure, the same ${M.COMPOSE.parts} forms lie scattered on a plinth, then gather into a composition: ${M.COMPOSE.cubes} cubes in a row (repetition), a plane laid across them with a sphere at its far end (balance), and one tall red column the eye goes to first (emphasis). Nothing was added. Only the arrangement changed.</p>
      <p>The CED names the elements and the principles in one list, as the skills a 3-D portfolio shows:</p>
      ${q(`3-D skills: the application of three-dimensional elements and principles—${M.CED_LIST}`, 'CED')}
      <p>The thirteen after the semicolon are the principles, and this chapter takes them one at a time: unity and variety, rhythm and repetition, movement, proportion, scale, balance (visual and physical), emphasis and contrast, connection, juxtaposition and hierarchy.</p>
      <p>They count. In the Sustained Investigation, row D (2-D/3-D/Drawing Skills) is ${pc(M.ROW_D.weight)} of the section, and in the Selected Works, criterion B asks for visual evidence of 3-D skills. There is no written test of vocabulary: the evidence is in the work and the photographs of it.</p>`,
    cam: { target: [ST.compose, 2.0, 0], az: -14, el: 16, dist: 44 }, lit: 'col', look: {}, scene: 'compose',
    fig: 'The same forms, arranged',
  },
  {
    kicker: '2.1', title: 'Unity and variety', sub: 'one whole, alive with difference',
    body: `
      <p class="lede"><b>Unity</b> is the sense that the parts belong to one work. <b>Variety</b> is the difference that keeps that work interesting. They pull against each other, and a strong piece holds both.</p>
      <p>The figure runs one loop through three states, with ${M.UNITY.n} units on a grid:</p>
      <ul>
        <li><b>Unity without variety:</b> nine identical blocks. Ordered, and dull: the eye takes it in at once and leaves.</li>
        <li><b>Unity with variety:</b> the heights change and the units turn, one (red) furthest of all, but they keep the grid, the material and a shared blue cap. The cap is what ties them together.</li>
        <li><b>Variety without unity:</b> the units scatter and the caps slide off. Nothing is shared, so nothing holds it together.</li>
      </ul>
      <p>Ways to build unity in 3-D: one material or surface treatment throughout, a repeated form or module, a consistent joint, a shared color, a grid or an axis. Ways to add variety: change size, angle, spacing, form, texture or color in one of those while keeping the others.</p>
      <p>In the studio: if a piece feels dull, change one property of some parts. If it feels chaotic, make the parts share one more thing.</p>`,
    cam: { target: [ST.unity, 1.6, 0], az: -20, el: 28, dist: 42 }, lit: 'caps', look: {}, scene: 'unity',
    fig: 'Nine units: alike, varied, scattered',
  },
  {
    kicker: '2.2', title: 'Rhythm and repetition', sub: 'units, intervals, and the beat between them',
    body: `
      <p class="lede"><b>Repetition</b> is using the same element again. <b>Rhythm</b> is what repetition does to time: as the eye moves from unit to unit it feels a beat, set by the intervals.</p>
      <p>In the figure, ${M.FINS} fins stand on a slab. The red fin is the beat, travelling along the row the way your eye does; the blue bars on the floor are the intervals. The same fins make three rhythms:</p>
      <ul>
        <li><b>Regular:</b> ${M.RHYTHMS[0].text}. Calm and steady, like a colonnade or a fence.</li>
        <li><b>Alternating:</b> ${M.RHYTHMS[1].text}: a tall fin, then a short one, with a short gap, then a long one.</li>
        <li><b>Progressive:</b> ${M.RHYTHMS[2].text}, from ${f1(M.RHYTHMS[2].h(0))} to ${f1(M.RHYTHMS[2].h(M.FINS - 1))} units tall, the gaps widening too. The beat speeds up or builds, and carries the eye in one direction.</li>
      </ul>
      <p>In 3-D the intervals are real empty space, so rhythm is as much about the unoccupied space between units as about the units. Walking past a row of forms, a viewer feels the rhythm in time as well.</p>
      <p>Repetition is also a working method: modules cast from one mold, the same joint used throughout, one strip bent fifty ways. It builds unity cheaply, and the variations within it become the interest.</p>`,
    cam: { target: [ST.rhythm, 1.4, 0], az: -18, el: 16, dist: 44 }, lit: 'beat', look: {}, scene: 'rhythm',
    fig: 'Twelve fins, three rhythms',
  },
  {
    kicker: '2.3', title: 'Movement', sub: 'actual and implied',
    body: `
      <p class="lede">Sculpture can move in two ways: the work itself can move, or it can make the viewer’s eye move.</p>
      <ul>
        <li><b>Actual movement:</b> the parts physically move, driven by air, water, a motor, a viewer’s touch, or gravity. Work that moves is called <b>kinetic</b>. In the figure, the red vane turns on its axle, one turn every ${M.VANE_T} seconds.</li>
        <li><b>Implied movement:</b> the work is still, but its lines, edges and sequences lead the eye along a path. In the figure, the blue spiral ramp winds ${M.SPIRAL.turns} times up a column; the blue dot is your eye climbing it.</li>
      </ul>
      <p>Implied movement comes from diagonals and curves (more than verticals and horizontals), from a sequence of forms that changes step by step (a progressive rhythm), from forms that lean or appear to be caught mid-gesture, and from a path that spirals or wraps so the viewer must walk around to follow it.</p>
      <p>Movement in 3-D always includes the viewer’s own: a work in the round is seen by walking, and each step changes what is seen. It is one reason the 3-D Selected Works asks for two views of each work.</p>`,
    cam: { target: [ST.movement, 2.6, 0], az: -10, el: 14, dist: 40 }, lit: 'vane', look: {}, scene: 'movement',
    fig: 'A vane that turns, a spiral that leads',
  },
  {
    kicker: '2.4', title: 'Proportion', sub: 'parts measured against each other and the whole',
    body: `
      <p class="lede"><b>Proportion</b> is the relationship of sizes within a work: one part’s height to its width, a head to a body, a base to what it carries.</p>
      <p>In the figure, one red block keeps its width (call it 1) while its height runs through four ratios beside a blue cube of the same width:</p>
      <ul>
        ${M.RATIOS.map(r => `<li><b>${r.name}</b>: height ${f2(r.r)} × the width.</li>`).join('')}
      </ul>
      <p>The same block reads differently at each ratio: a cube is stable and inert; a block twice as tall as it is wide stands up; three times as tall becomes a slender pillar. The <b>golden ratio</b>, (1 + √5) ÷ 2 ≈ ${f2(M.PHI)}, is one proportion designers have long used and argued about; it is a choice, not a rule.</p>
      <p>In 3-D, proportion has three dimensions: a form can be tall and thin from the front and broad from the side. Check proportion from more than one view.</p>
      <p>Exaggerated or distorted proportion is a tool too: enlarging one part (hands, a handle, a base) makes it the subject.</p>`,
    cam: { target: [ST.proportion, 2.4, 0], az: -16, el: 14, dist: 34 }, lit: 'block', look: {}, scene: 'proportion',
    fig: 'One width, four heights',
  },
  {
    kicker: '2.5', title: 'Scale', sub: 'size against the body, and the square–cube law',
    body: `
      <p class="lede"><b>Scale</b> is size relative to something else, and for sculpture that something is usually the human body. Proportion is inside the work; scale is the work against the viewer.</p>
      <p>A piece you hold in your hand, one you stand beside, and one you walk under are different experiences even with the same proportions. In the figure, a ${M.HUMAN} m viewer stands beside the work.</p>
      <p><b>From maquette to monument.</b> A <b>maquette</b> is a small model of a planned work. Enlarging it multiplies its dimensions unequally: lengths by the scale factor <i>k</i>, surfaces by <i>k</i>², volume (and, in the same material, weight) by <i>k</i>³. This is the <b>square–cube law</b>. The figure enlarges an invented ${n0(100 * Q.h)} × ${n0(100 * Q.w)} × ${n0(100 * Q.d)} cm solid maquette weighing ${Q.kg} kg by ×${K}:</p>
      ${scaleTable}
      <p>So ${K} times taller is ${K * K} times more surface to sand, paint or patinate and ${n0(K ** 3)} times the weight to carry. A thin leg that holds the maquette will not hold the monument: weight grows by ${n0(K ** 3)} while the leg’s cross-section, which does the holding, grows only by ${K * K}. Large works are hollowed, built over an armature, or re-engineered rather than simply enlarged.</p>`,
    cam: { target: [ST.scale, 3.2, 0], az: -12, el: 10, dist: 36 }, lit: 'maq', look: {}, scene: 'scale',
    fig: 'A maquette enlarged ×10',
  },
  {
    kicker: '2.6', title: 'Visual balance', sub: 'symmetrical, asymmetrical and radial',
    body: `
      <p class="lede"><b>Balance</b> is the sense of equilibrium among the parts: no side seems heavier than the other. In 3-D it is both visual and physical; this page is the visual kind.</p>
      <p>In the figure, the same seven forms rearrange themselves around a blue axis:</p>
      <ul>
        <li><b>Symmetrical</b> (formal) balance: ${M.BAL[0].text}. Stable, calm, formal.</li>
        <li><b>Asymmetrical</b> (informal) balance: ${M.BAL[1].text}. Here the large red form sits near the axis on one side and several small forms sit farther out on the other: a big weight near the center balances small weights far from it, as on a seesaw.</li>
        <li><b>Radial</b> balance: ${M.BAL[2].text}, like spokes or petals. In the round it reads the same from many sides.</li>
      </ul>
      <p><b>Visual weight</b> is not only size. A part looks heavier if it is darker, more saturated in color, denser, more textured, more complex, or isolated. A small red form can balance a large pale one.</p>
      <p>A sculpture has a balance from every side. Turn the work (or walk around it) and check each view.</p>`,
    cam: { target: [ST.balance, 1.6, 0], az: -10, el: 30, dist: 50 }, lit: 'lead', look: {}, scene: 'balance',
    fig: 'Seven forms, three balances',
  },
  {
    kicker: '2.7', title: 'Physical balance: the mobile', sub: 'weight times distance, on both sides',
    body: `
      <p class="lede">A hanging sculpture balances when the turning effect of the weight on one side equals the turning effect on the other. Each turning effect (a <b>torque</b>) is weight × distance from the hanging point.</p>
      <p>In the figure (invented weights), a blue ${MB.m1} g weight hangs ${MB.d1} cm left of the pivot. The red ${MB.m2} g weight starts ${MB.from} cm to the right and slides outward:</p>
      <ul>
        <li>left: ${MB.m1} g × ${MB.d1} cm = ${n0(M.torque(MB.m1, MB.d1))} g·cm;</li>
        <li>right at ${MB.from} cm: ${MB.m2} g × ${MB.from} cm = ${n0(M.torque(MB.m2, MB.from))} g·cm, too little, and the beam tips left;</li>
        <li>right at ${n0(M.MOB_BAL)} cm: ${MB.m2} × ${n0(M.MOB_BAL)} = ${n0(M.torque(MB.m2, M.MOB_BAL))} g·cm, and the beam hangs level.</li>
      </ul>
      <p>The rule: <i>m</i>₁<i>d</i>₁ = <i>m</i>₂<i>d</i>₂, so the balance point is <i>d</i>₂ = <i>m</i>₁<i>d</i>₁ ÷ <i>m</i>₂. A light part must be farther out; a part three times lighter sits three times as far. A mobile with several tiers is balanced from the bottom up: each lower beam, with everything hanging from it, becomes one weight on the beam above.</p>
      <p>Physical balance is also asymmetrical balance made literal: the figure’s mobile is lopsided and level.</p>`,
    cam: { target: [ST.mobile + 0.8, 4.2, 0], az: 0, el: 6, dist: 38 }, lit: 'm2', look: {}, scene: 'mobile',
    fig: 'Torques equal, the beam level',
  },
  {
    kicker: '2.8', title: 'Center of mass over the base', sub: 'why a standing work stands, or tips',
    body: `
      <p class="lede">A free-standing sculpture stays up as long as its <b>center of mass</b>, the point where its whole weight can be taken to act, lies above its base. Once it passes beyond the edge of the base, the work tips.</p>
      <p>In the figure (invented masses), a ${T.post} kg post stands on a base ${2 * T.edge} cm wide, centered on it. A red arm, ${T.perCm} kg per cm, grows out to the right from the top. The blue dot is the center of mass, with a plumb line dropped to the floor. Its distance from the center line is the average of the parts’ positions weighted by their masses:</p>
      <p style="text-align:center"><i>x</i> = (${T.post} × 0 + ${T.perCm}<i>L</i> × <i>L</i>/2) ÷ (${T.post} + ${T.perCm}<i>L</i>)</p>
      <ul>
        <li>arm ${T.from} cm: <i>x</i> = ${comAt(T.from)} cm, well inside the ${T.edge} cm edge;</li>
        <li>arm ${n0(MIDL)} cm: <i>x</i> = ${comAt(MIDL)} cm, still standing;</li>
        <li>arm ${n0(M.TIP_L)} cm: <i>x</i> = ${comAt(M.TIP_L)} cm, exactly over the edge. Any longer and it tips.</li>
      </ul>
      <p>Studio fixes, all of which move the center of mass back over the base or widen the base under it: a wider or heavier base, a counterweight on the opposite side, a heavier material low and a lighter one high, a hidden anchor bolted to the floor.</p>
      <p>A cantilever that seems impossible is a strong visual effect precisely because viewers sense where the weight is.</p>`,
    cam: { target: [ST.tip + 1.0, 2.4, 0], az: -8, el: 8, dist: 34 }, lit: 'com', look: {}, scene: 'tip',
    fig: 'The center of mass reaches the edge',
  },
  {
    kicker: '2.9', title: 'Emphasis and contrast', sub: 'the focal point, and what makes it',
    body: `
      <p class="lede"><b>Emphasis</b> makes one part dominant: the focal point the eye goes to first. <b>Contrast</b> is strong difference between parts, and it is the usual way to create emphasis.</p>
      <p>In the figure, ${M.FIELD.n * M.FIELD.n} identical cubes give the eye nowhere to rest. Then one cube changes, one contrast at a time:</p>
      <ul>
        <li><b>color</b>: it turns red, and already it is the focal point;</li>
        <li><b>size</b>: it grows ×${M.SIZE_K};</li>
        <li><b>form</b>: it becomes a sphere among cubes.</li>
      </ul>
      <p>Each added contrast strengthens the emphasis. Other contrasts in 3-D: value (light and dark), texture (polished and rough), material (glass and stone), opacity and transparency, mass and void, stillness and motion. Placement creates emphasis too: the highest, most central or most isolated part draws the eye.</p>
      <p>One focal point is clear; several competing ones cancel each other out. Decide what the viewer should see first, then let everything else support it.</p>`,
    cam: { target: [ST.emphasis, 0.8, 0], az: -18, el: 38, dist: 42 }, lit: 'focal', look: {}, scene: 'emphasis',
    fig: 'One cube in twenty-five',
  },
  {
    kicker: '2.10', title: 'Connection', sub: 'how parts join and relate',
    body: `
      <p class="lede"><b>Connection</b> is how the parts of a work join or relate to each other: physically, where they meet, and visually, where the eye links them.</p>
      <p>In the figure, a bar and a blue block relate four ways in turn; red marks the connection:</p>
      <ul>
        ${M.JOINS.map(j => `<li><b>${j.name}</b>: ${j.text}.</li>`).join('')}
      </ul>
      <p>Each says something different. A gap with aligned edges is tense and light; touching is a meeting; interpenetrating makes two forms one; a bridge adds a third element that can itself carry meaning.</p>
      <p>The joint is part of the work. A visible weld, a lashing, a pin or a slot is a decision a viewer reads; a hidden one makes parts seem to grow together. The rubrics score a related idea, ‘Visual Relationships: connections between the visual components included in a student’s works of art and design’ (CED, rubric terminology), which at its strongest they call synthesis.</p>
      <p>How joints are actually made (slots, tabs, laps, pins, glue, welds) is in Chapter 3.</p>`,
    cam: { target: [ST.connect, 1.6, 0], az: -16, el: 16, dist: 38 }, lit: 'joint', look: {}, scene: 'connect',
    fig: 'Aligned, touching, interpenetrating, bridged',
  },
  {
    kicker: '2.11', title: 'Juxtaposition', sub: 'unlike things, side by side',
    body: `
      <p class="lede"><b>Juxtaposition</b> is placing different things next to each other so the difference itself becomes the subject. Each makes the other more visible.</p>
      <p>In the figure, a red cube stands beside, in turn:</p>
      <ul>
        ${M.PAIRS.map(p => `<li><b>${p.name}</b>: ${p.text}.</li>`).join('')}
      </ul>
      <p>Two cubes say little to each other. A cube beside a soft mass makes the cube look harder and the mass softer. Make the cube small and the mass looks bigger than it is.</p>
      <p>Juxtapositions common in 3-D work: geometric and organic, rough and polished, heavy and light, natural and manufactured, old and new, a found object and a made one, a soft material in a hard form. Juxtaposition differs from contrast in emphasis: contrast makes one part stand out; juxtaposition puts two things in conversation, and the meaning comes from the pairing.</p>`,
    cam: { target: [ST.juxta, 1.8, 0], az: -10, el: 12, dist: 38 }, lit: 'geo', look: {}, scene: 'juxta',
    fig: 'What stands beside what',
  },
  {
    kicker: '2.12', title: 'Hierarchy', sub: 'an order of importance',
    body: `
      <p class="lede"><b>Hierarchy</b> ranks the parts: which the viewer sees first, second and last. Emphasis picks one focal point; hierarchy orders everything.</p>
      <p>In the figure, three levels rise in the order the eye reads them:</p>
      <ul>
        ${M.LEVELS.map(l => `<li><b>${l.name}</b> (${l.n}): ${l.text}.</li>`).join('')}
      </ul>
      <p>The tools of hierarchy are the other principles: scale (bigger ranks higher), position (higher, central, raised on a step, nearer the front), contrast (the red form), isolation, and detail (the most worked part ranks highest). The step under the dominant form works as a small plinth does: raising something says it matters.</p>
      <p>Check a work’s hierarchy by asking a classmate where they looked first, second and third. If the answer is not the order you intended, change the size, position or contrast of the parts.</p>`,
    cam: { target: [ST.hierarchy, 2.0, 0], az: -14, el: 18, dist: 42 }, lit: 'dominant', look: {}, scene: 'hierarchy',
    fig: 'Dominant, subdominant, subordinate',
  },
  {
    kicker: '2.13', title: 'The thirteen principles, as evidence', sub: 'what row D and criterion B look for',
    body: `
      <p class="lede">The principles are a vocabulary for decisions. The portfolio scores the decisions, as visual evidence in the work.</p>
      ${sumTable}
      ${q('Making work that shows visual evidence of skills is a goal of the AP 2-D Art and Design, AP 3-D Art and Design, and AP Drawing portfolios.', 'CED')}
      <p>Sustained Investigation row D, ${pc(M.ROW_D.weight)} of the section, uses these decision rules:</p>
      ${q('Does the visual evidence include some works with good (proficient) skills? If no, award 1 point. If yes, move to criteria for score point 2. Does the visual evidence include some works with advanced (highly developed) skills? If no, award 2 points. If yes, move to criteria for score point 3. Does the visual evidence across all works include a range of good to advanced skills? If no, award 2 points. If yes, award 3 points.', 'CED, Sustained Investigation rubric, row D')}
      <p>The figure lights each principle in turn. In the studio, pick a few to push in each piece on purpose, and photograph the work so the evidence shows.</p>`,
    cam: { target: [ST.summary, 1.2, 0], az: -8, el: 26, dist: 40 }, lit: 'current', look: {}, scene: 'summary',
    fig: 'Thirteen principles',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const unity = s => M.unityStep(M.U(s, 'unity'));
const rh = s => M.RHYTHMS[M.rhythmAt(s).k];
const k = s => M.scaleK(M.U(s, 'scale'));
const d2 = s => M.mobD(M.U(s, 'mobile'));
const L = s => M.armL(M.U(s, 'tip'));
export const PLATES = {
  plinth0: { text: 'The plinth: the ground the work stands on, and part of the work’s presentation.', facts: () => [['forms on it', `${M.COMPOSE.parts}`]] },
  col: { text: 'The column: tallest, red, at one end. Emphasis, by size, color and position at once.', facts: () => [['principle', 'emphasis']] },
  cubes: { text: 'Three equal cubes at equal spacing: repetition, and a regular rhythm.', facts: () => [['units', `${M.COMPOSE.cubes}`], ['principle', 'repetition']] },
  plane: { text: 'A plane resting across the cubes, carrying the sphere: the composition’s balance.', facts: () => [['principle', 'balance']] },
  ball: { text: 'The sphere: a round form among straight ones, and a weight at the plane’s end.', facts: () => [['principle', 'balance, contrast']] },
  units: { text: 'Nine units on one grid. Their heights and angles vary; the grid keeps them together until it is broken.', facts: s => [['now', unity(s)], ['units', `${M.UNITY.n}`]] },
  accent: { text: 'The most varied unit: the tallest and most turned. Variety is strongest here.', facts: () => [['height', `${f1(Math.max(...M.UNITY.h))} (base ${f1(M.UNITY.base)})`]] },
  caps: { text: 'The shared cap: one element every unit has. While it stays, the varied units still read as one work.', facts: s => [['now', unity(s)]] },
  fins: { text: 'Twelve fins: one unit, repeated. Their heights and intervals set the rhythm.', facts: s => [['rhythm', rh(s).name], ['', rh(s).text]] },
  beat: { text: 'The beat: where the eye is as it travels along the row.', facts: s => [['rhythm', rh(s).name]] },
  intervals: { text: 'The intervals: the empty spaces between units, as much a part of the rhythm as the fins.', facts: s => { const l = M.LAYOUTS[M.rhythmAt(s).k]; return [['first gap', f2(l[1].x - l[0].x)], ['last gap', f2(l[M.FINS - 1].x - l[M.FINS - 2].x)]]; } },
  vane: { text: `The vane: actual movement. Kinetic work moves physically, here one turn every ${M.VANE_T} seconds.`, facts: () => [['one turn', `${M.VANE_T} s`], ['kind', 'actual (kinetic)']] },
  spiral: { text: 'The spiral ramp: implied movement. Nothing moves, but the curve carries the eye up and around.', facts: () => [['turns', `${M.SPIRAL.turns}`], ['kind', 'implied']] },
  block: { text: 'The block: one width, four heights. Proportion is the ratio, not the size.', facts: s => [['height : width', `${f2(M.propAt(s).r)} : 1`]] },
  ref: { text: 'A cube of the same width: the 1 : 1 reference.', facts: () => [['ratio', '1 : 1']] },
  maq: { text: 'The maquette enlarged. Length grows by k, surface by k², volume and weight by k³.', facts: s => { const S = M.scaled(k(s)); return [['k', f1(k(s))], ['height', `${f2(S.h)} m`], ['surface', `${f2(S.area)} m²`], ['weight', `${n0(S.kg)} kg`]]; } },
  orig: { text: `The maquette: an invented solid study, ${n0(100 * Q.h)} × ${n0(100 * Q.w)} × ${n0(100 * Q.d)} cm.`, facts: () => [['height', `${n0(100 * Q.h)} cm`], ['weight', `${Q.kg} kg`]] },
  viewer: { text: 'A viewer: the body every work is measured against.', facts: () => [['height', `${M.HUMAN} m`]] },
  forms: { text: 'Six smaller forms, rearranged around the axis.', facts: s => [['now', M.BAL[M.balAt(s).k].name]] },
  lead: { text: 'The largest form: the heaviest-looking part, which the others balance.', facts: s => [['now', M.BAL[M.balAt(s).k].name], ['', M.BAL[M.balAt(s).k].text]] },
  axis: { text: 'The balance axis: the line the visual weights balance about.', facts: () => [['kinds', 'symmetrical, asymmetrical, radial']] },
  beam: { text: 'The beam hangs from one pivot. It is level when the torques on both sides are equal.', facts: s => [['left', `${n0(M.torque(MB.m1, MB.d1))} g·cm`], ['right', `${n0(M.torque(MB.m2, d2(s)))} g·cm`]] },
  m1: { text: `The fixed weight, an invented ${MB.m1} g at ${MB.d1} cm.`, facts: () => [['torque', `${MB.m1} × ${MB.d1} = ${n0(M.torque(MB.m1, MB.d1))} g·cm`]] },
  m2: { text: 'The sliding weight: lighter, so it must hang farther out.', facts: s => [['distance', `${f1(d2(s))} cm`], ['torque', `${n0(M.torque(MB.m2, d2(s)))} g·cm`], ['balances at', `${n0(M.MOB_BAL)} cm`]] },
  post: { text: 'The post and its base. The base’s edge is the limit the center of mass must not pass.', facts: () => [['post', `${T.post} kg`], ['base edge', `${T.edge} cm from the center`]] },
  arm: { text: 'The arm, growing outward and carrying the center of mass with it.', facts: s => [['length', `${f1(L(s))} cm`], ['mass', `${f2(T.perCm * L(s))} kg`]] },
  com: { text: 'The center of mass, with its plumb line. Over the base, the work stands; past the edge, it tips.', facts: s => [['from center', `${f1(M.comX(L(s)))} cm`], ['edge', `${T.edge} cm`], ['tips past', `${n0(M.TIP_L)} cm of arm`]] },
  field: { text: 'The field: identical cubes, no contrast, no focal point.', facts: () => [['cubes', `${M.FIELD.n * M.FIELD.n}`]] },
  focal: { text: 'The focal point: the one cube that differs, by color, then size, then form.', facts: s => [['now', M.emphStep(M.U(s, 'emphasis'))]] },
  partA: { text: 'The bar: the part that moves to meet the block.', facts: s => [['now', M.JOINS[M.joinAt(s).k].name]] },
  partB: { text: 'The block: the second part.', facts: () => [['ways to relate', `${M.JOINS.length}`]] },
  joint: { text: 'The connection: a seam where the parts touch or interpenetrate, a span where they are bridged.', facts: s => [['now', M.JOINS[M.joinAt(s).k].name], ['', M.JOINS[M.joinAt(s).k].text]] },
  geo: { text: 'The cube: geometric. Beside an organic mass it looks harder and more exact.', facts: s => [['pairing', M.PAIRS[M.juxAt(s).k].name]] },
  organic: { text: 'The organic mass: irregular and rounded, the cube’s opposite.', facts: s => [['pairing', M.PAIRS[M.juxAt(s).k].name]] },
  dominant: { text: 'The dominant form: largest, raised, central and red. Seen first.', facts: () => [['level', '1 of 3']] },
  subdominant: { text: 'The subdominant forms: middle-sized, beside the dominant. Seen second.', facts: () => [['level', '2 of 3'], ['forms', `${M.LEVELS[1].n}`]] },
  subordinate: { text: 'The subordinate forms: small, low, at the edges. Seen last.', facts: () => [['level', '3 of 3'], ['forms', `${M.LEVELS[2].n}`]] },
  pedestals: { text: 'The thirteen principles in the CED’s order.', facts: () => [['principles', `${M.PRINCIPLES.length}`]] },
  current: { text: 'The principle now lit.', facts: s => { const p = M.PRINCIPLES[M.sumAt(s).k]; return [['principle', p.name], ['what it is', p.gloss], ['in 3-D', p.how]]; } },
};
