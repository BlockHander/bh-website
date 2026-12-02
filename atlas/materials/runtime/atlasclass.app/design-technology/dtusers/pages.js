// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, S = M.STAT, P = M.POP, R = M.RAMP, B = M.BODYMM;
const th = p => `${p}<sup>th</sup>`;

export const PAGES = [
  {
    kicker: 'Chapter 1', title: 'Designing for people', sub: 'ergonomics, research and inclusive design',
    body: `
      <p class="lede">Every product is used by a body and a mind. Design a doorway, a chair or a kettle for the “average” person and it fits almost nobody well: people come in a range of sizes, strengths, abilities and tastes.</p>
      <p>The figure lines up seven men from a hypothetical population, from the ${th(1)} to the ${th(99)} percentile of stature: ${r0(M.pct(1, S))} mm to ${r0(M.pct(99, S))} mm. The red lines mark the ${th(5)} and ${th(95)} percentiles, the band most designs are made to fit.</p>
      <p><b>Ergonomics</b> (or human factors) is the study of how people interact with products, systems and environments, and the design of those to suit people. It draws on three kinds of data: <b>anthropometric</b> (body size), <b>physiological</b> (how the body works: strength, fatigue, comfort) and <b>psychological</b> (how people perceive, think and feel).</p>
      <p>This chapter covers ergonomics, then how designers find out what users need (interviews, observation, surveys, personas and empathy maps), the user-centred design process, inclusive design, and, for HL, what makes a product a pleasure rather than merely usable.</p>`,
    cam: { target: [ST.crowd, 3.3, 0], az: 0, el: 6, dist: 44 }, lit: 'range', look: {}, scene: 'crowd',
    fig: 'People come in a range of sizes',
  },
  {
    kicker: 'A1.1 · IB Design Technology', title: 'Anthropometrics', sub: 'static and dynamic data',
    body: `
      <p class="lede"><b>Anthropometrics</b> is the measurement of the size and proportions of the human body, so that products can be sized to fit the people who will use them.</p>
      <p><b>Static (structural) data</b> are measured on a still body in a standard posture: stature, eye height, shoulder height, elbow height, sitting height, popliteal height (floor to the underside of the thigh behind the knee), hand length, head circumference. <b>Dynamic (functional) data</b> are measured while the body moves or works: reach, grip, the range of movement of a joint, the space needed to kneel or turn.</p>
      ${tbl(['dimension', 'kind', '50th-percentile man (mm)'], [['stature', 'static', r0(B.stature)], ['eye height', 'static', r0(B.eye)], ['shoulder height', 'static', r0(B.shoulder)], ['elbow height', 'static', r0(B.elbow)], ['vertical grip reach', 'dynamic', r0(B.reachUp)]])}
      <p>The values are worked out from the body’s typical proportions (eye height about 0.936 of stature, shoulder 0.818), so they are estimates: real surveys measure each dimension directly. The red arc in the figure is a <b>reach envelope</b>: where the hand can be with a straight arm. Overhead, the grip reaches the shoulder height plus the arm’s length, ${r0(B.shoulder)} + ${r0(B.arm)} = ${r0(B.reachUp)} mm.</p>
      <p><b>Primary data</b> are measured by the designer on real users; <b>secondary data</b> come from published tables. Either way the data must match the <b>user population</b>: age, sex, nationality and even decade matter (people have grown taller over the last century), and clothing, shoes and posture add allowances.</p>`,
    cam: { target: [ST.measure + 0.6, 3.6, 0], az: 0, el: 6, dist: 38 }, lit: 'reach', look: {}, scene: 'measure',
    fig: 'Static and dynamic data',
  },
  {
    kicker: 'A1.1 · IB Design Technology', title: 'Percentiles', sub: 'where a value sits in its population',
    body: `
      <p class="lede">Most body dimensions are close to <b>normally distributed</b>: many people near the mean, fewer and fewer towards the extremes, in a symmetrical bell curve.</p>
      <p>The <b><i>p</i>th percentile</b> is the value below which <i>p</i>% of the population fall. The ${th(50)} percentile is the median, which for a normal distribution is the mean. Any percentile follows from the mean μ and the standard deviation σ:</p>
      <div class="eq">${tex(String.raw`x_p = \mu + z\,\sigma`)}</div>
      <p>where <i>z</i> is read from normal tables: <i>z</i> = −${f(M.Z95, 3)} for the ${th(5)} percentile and +${f(M.Z95, 3)} for the ${th(95)}, so the ${th(5)} to ${th(95)} range covers the middle 90% of people.</p>
      <p><b>Example.</b> Stature of a hypothetical population of adult men: μ = ${S.mu} mm, σ = ${S.sd} mm.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}x_{5} &= ${S.mu} - ${f(M.Z95, 3)}\times${S.sd} = ${f(M.P5, 0)}\ \text{mm}\\ x_{95} &= ${S.mu} + ${f(M.Z95, 3)}\times${S.sd} = ${f(M.P95, 0)}\ \text{mm}\end{aligned}`)}</div>
      <p>Backwards: a doorway ${M.DOOR} mm high clears men up to <i>z</i> = (${M.DOOR} − ${S.mu})/${S.sd} = ${f(M.DOOR_Z, 2)}, the ${f(M.DOOR_RANK, 1)}th percentile, before any allowance for shoes, hats or a stride’s bounce.</p>
      <p>Percentiles do not add up: a man at the ${th(95)} percentile of stature is not at the ${th(95)} for every dimension, so a design is checked dimension by dimension, never built from one “${th(95)}-percentile person”.</p>`,
    cam: { target: [ST.curve - 1.6, 1, 0], az: 0, el: 4, dist: 50 }, lit: 'band', look: {}, scene: 'curve',
    fig: 'A normal curve of stature',
  },
  {
    kicker: 'A1.1 · IB Design Technology', title: 'Designing for a range', sub: 'clearance, reach and adjustability',
    body: `
      <p class="lede">Which percentile a designer chooses depends on what goes wrong at the extremes.</p>
      ${tbl(['the design must…', 'design for', 'examples'], [['give <b>clearance</b>', `the large: ${th(95)} (or ${th(99)} where safety matters)`, 'doorways, bed length, escape hatches, crawl spaces'], ['be within <b>reach</b>', `the small: ${th(5)} (or ${th(1)})`, 'shelf height, controls, emergency stops'], ['<b>fit everyone</b>', `adjust from the ${th(5)} to the ${th(95)}`, 'office chairs, car seats, cycle saddles, desks']])}
      <p>A product that must fit a mixed population of men and women takes its ${th(5)} percentile from the smaller group and its ${th(95)} from the larger, so the range is wider than for either alone.</p>
      <p><b>Example.</b> An office chair for adults whose popliteal height (hypothetical) has μ = ${P.mu} mm, σ = ${P.sd} mm. The seat should be no higher than the popliteal height, plus a ${M.SHOE} mm shoe allowance:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{lowest} &= ${P.mu} - ${f(M.Z95, 3)}\times${P.sd} + ${M.SHOE} = ${f(M.SEAT_LO, 0)}\ \text{mm}\\ \text{highest} &= ${P.mu} + ${f(M.Z95, 3)}\times${P.sd} + ${M.SHOE} = ${f(M.SEAT_HI, 0)}\ \text{mm}\end{aligned}`)}</div>
      <p>The gas column needs about ${f(M.SEAT_RANGE, 0)} mm of travel. A fixed seat ${M.FIXED} mm high would leave the ${f(M.FIXED_SHORT, 0)}% of users with popliteal heights below ${M.FIXED - M.SHOE} mm with their feet off the floor and the seat’s front edge pressing into their thighs.</p>`,
    cam: { target: [ST.seat - 0.4, 3.3, 0], az: 12, el: 8, dist: 36 }, lit: 'seatpan', look: {}, scene: 'seat',
    fig: 'A seat that fits the 5th to the 95th percentile',
  },
  {
    kicker: 'A1.1 · IB Design Technology', title: 'Physiological factors', sub: 'comfort, fatigue and posture',
    body: `
      <p class="lede"><b>Physiological factors</b> are about how the body works: its strength, endurance, posture, temperature, senses and how it tires. Designs that ignore them cause discomfort, fatigue and, over months, injury.</p>
      <p>Muscles holding a posture still (<b>static</b> work) tire faster than muscles moving (<b>dynamic</b> work), because a steadily contracted muscle squeezes its own blood supply. So a good design avoids long static loads, awkward joint angles and repetitive motions, and keeps forces within what the weaker users can exert.</p>
      <p><b>Example.</b> A seated user’s eyes are ${r0(M.DESK.eye)} mm above the floor. Looking at a laptop screen centred ${M.SCREENS[0].c} mm up and ${M.SCREENS[0].d} mm away, the line of sight drops</p>
      <div class="eq">${tex(String.raw`\theta = \tan^{-1}\frac{${r0(M.DESK.eye)} - ${M.SCREENS[0].c}}{${M.SCREENS[0].d}} = ${f(M.GAZE.laptop, 1)}^\circ`)}</div>
      <p>The eyes look down about ${M.EYE_ROLL}° comfortably; the neck bows for the other ${f(M.bow(M.GAZE.laptop), 1)}°. Modelling the ${M.HEAD.m} kg head as tipping about a pivot with its centre of mass ${M.HEAD.d} m above it, the neck muscles must hold a moment of <i>mgd</i> sin θ = ${M.HEAD.m} × ${M.HEAD.g} × ${M.HEAD.d} × sin ${f(M.bow(M.GAZE.laptop), 1)}° = ${f(M.neckMoment(M.bow(M.GAZE.laptop)), 2)} N m, all day. A monitor on an arm, centred ${M.SCREENS[1].c} mm up and ${M.SCREENS[1].d} mm away, brings the gaze to ${f(M.GAZE.monitor, 1)}°: no bow at all.</p>
      <p>The environment counts too: hearing is damaged by long exposure to noise above about ${M.NOISE.limit} dB(A) over an ${M.NOISE.hours}-hour day, and comfort depends on temperature, humidity and light.</p>`,
    cam: { target: [ST.posture + 1.6, 3.8, 0], az: 0, el: 6, dist: 38 }, lit: 'sight', look: {}, scene: 'posture',
    fig: 'Raising the screen',
  },
  {
    kicker: 'A1.1 · IB Design Technology', title: 'Psychological and human factors', sub: 'perception, mapping and error',
    body: `
      <p class="lede"><b>Psychological factors</b> are about how people perceive and respond: to light, sound, smell, taste, texture, temperature and colour, and to stress, alertness and expectation.</p>
      <p>Perception differs between people and situations, so psychological data are often <b>qualitative</b> or collected on scales: <b>nominal</b> (categories: red, green), <b>ordinal</b> (ranked: hotter, cooler), <b>interval</b> (equal steps, no true zero: °C) and <b>ratio</b> (with a true zero: mass, illuminance in lux). An alarm must be heard over background noise; a warm colour reads as “hot”; a cluttered display slows a stressed user.</p>
      <p><b>Human factors</b> are about the whole interaction. People make <b>slips</b> (the right intention, the wrong action) and <b>mistakes</b> (the wrong intention), and good design makes both less likely: clear <b>feedback</b> (a click, a light), <b>affordances</b> (a handle that says “pull”), <b>constraints</b> (a plug that fits one way) and natural <b>mapping</b>.</p>
      <p>The figure shows mapping. With four knobs in a row, the left two work the left burners, but which is back and which front? The user must read a label or guess, and a guess under stress lights the wrong burner. Laid out like the burners themselves, the knobs need no label at all.</p>`,
    cam: { target: [ST.mapping, 0, 0.7], az: 0, el: 50, dist: 26 }, lit: 'knobs', look: {}, scene: 'mapping',
    fig: 'Natural mapping on a hob',
  },
  {
    kicker: 'A2.1 · IB Design Technology', title: 'User research methods', sub: 'interviews, observation and surveys',
    body: `
      <p class="lede">User-centred research finds out who the users are, what they need and what goes wrong for them now, before anything is designed.</p>
      ${tbl(['method', 'data', 'strengths', 'limitations'], [['<b>interview</b>: one user, open or set questions', 'mostly qualitative', 'depth; can follow up an answer', 'few users; time; the interviewer can lead'], ['<b>observation</b>: watching users in context', 'qualitative, some counts', 'shows what people do, not what they say', 'being watched changes behavior; no reasons given'], ['<b>survey</b>: a questionnaire to many', 'mostly quantitative', 'many users, cheap, easy to analyse', 'closed questions miss the unexpected; low response'], ['<b>focus group</b>: a guided discussion', 'qualitative', 'ideas build on each other', 'loud voices dominate']])}
      <p>Methods are often combined: observe and interview a few users to find the issues, then survey many to see how widespread each one is. <b>Ethics</b> apply to all: informed consent, anonymity, the right to withdraw.</p>
      <p><b>Example.</b> ${M.N} users rate “The kettle is easy to pour” from 1 (strongly disagree) to 5 (strongly agree), a <b>Likert scale</b>: ${M.COUNTS.map((c, i) => `${c} chose ${i + 1}`).join(', ')}. The mean is (${M.COUNTS.map((c, i) => `${c}×${i + 1}`).join(' + ')})/${M.N} = ${f(M.MEAN, 3)}; the median and the mode are both ${M.MEDIAN}; ${r0(M.AGREE)}% agree. Likert answers are ordinal, so the median is the safer summary: the gap from 1 to 2 need not equal the gap from 4 to 5.</p>`,
    cam: { target: [ST.survey - 0.6, 0.7, 0], az: 0, el: 4, dist: 38 }, lit: 'answers', look: {}, scene: 'survey',
    fig: 'A Likert survey',
  },
  {
    kicker: 'A2.1 · IB Design Technology', title: 'Personas and empathy maps', sub: 'making the research into a person',
    body: `
      <p class="lede">Research produces piles of quotes, counts and notes. A <b>persona</b> and an <b>empathy map</b> turn them into something a team can design for.</p>
      <p>A <b>persona</b> is a fictional but research-based user who stands for a group: a name, an age, a photo, a context, goals and frustrations. Here: ${M.PERSONA.name}, ${M.PERSONA.age}, a ${M.PERSONA.about}, whose goal is to ${M.PERSONA.goal}. A team asks “would ${M.PERSONA.name} manage this?” rather than designing for itself. A persona not grounded in data is only a stereotype.</p>
      <p>An <b>empathy map</b> sorts what was learned about one user (or persona) into four quadrants:</p>
      ${tbl(['quadrant', 'what goes in it', 'from the kettle research'], M.QUADS.map(q => [q, { says: 'quotes from interviews', thinks: 'beliefs and worries, often unspoken', does: 'actions seen in observation', feels: 'emotions' }[q], M.NOTES.filter(n => n[0] === q).map(n => n[1]).join('; ')]))}
      <p>The value is in the gaps between quadrants: ${M.PERSONA.name} says she manages, but she slides the kettle rather than lifting it and is afraid of a scald. That gap is a design opportunity.</p>`,
    cam: { target: [ST.empathy, 0, 0], az: 0, el: 4, dist: 42 }, lit: 'persona', look: {}, scene: 'empathy',
    fig: 'An empathy map',
  },
  {
    kicker: 'B1.1 · IB Design Technology', title: 'User-centred design', sub: 'users involved at every step',
    body: `
      <p class="lede"><b>User-centred design</b> (UCD) is an approach in which the users’ needs, abilities and context drive every decision, and users take part throughout, not just at the end.</p>
      <p>The international standard for it (ISO 9241-210) names four activities, repeated as a loop:</p>
      ${tbl(['activity', 'what happens'], M.UCD.map(([a, b]) => [a, b]))}
      <p>Its principles: the design is based on an explicit understanding of users, tasks and environments; users are involved throughout; the design is driven and refined by evaluation with users; the process is <b>iterative</b>; it addresses the whole user experience; and the team brings several disciplines.</p>
      <p>The aim is <b>usability</b>: the extent to which a product can be used by specified users to reach specified goals with <b>effectiveness</b> (can they do it?), <b>efficiency</b> (how much effort and time?) and <b>satisfaction</b> (how do they feel about it?).</p>
      <p>In the figure, each lap the evaluation finds that users with weak grips still struggle, and the kettle’s handle gets thicker. Iteration stops when the requirements are met, not when the designers like the result.</p>`,
    cam: { target: [ST.ucd, 0, 0], az: 0, el: 4, dist: 54 }, lit: 'token', look: {}, scene: 'ucd',
    fig: 'The user-centred design cycle',
  },
  {
    kicker: 'C1.2 · IB Design Technology', title: 'Inclusive design', sub: 'usable by as many people as possible',
    body: `
      <p class="lede"><b>Inclusive design</b> makes mainstream products and environments usable by as many people as reasonably possible, whatever their age, ability or situation, without the need for special adaptation.</p>
      <p>It differs from designing <i>for</i> disability (a specialist product for one group, often looking medical) and from adding <b>assistive technology</b> afterwards. Disability can be permanent (one arm), temporary (a broken arm) or situational (a parent holding a baby), so designing for the extremes helps everyone. The <b>seven principles of universal design</b> (Mace and colleagues, 1997):</p>
      ${tbl(['principle', 'meaning'], M.UD.map(([a, b]) => [a, b]))}
      <p><b>Accessibility</b> is the measurable part: whether a person with a given impairment can use the product at all, often set by law and standards.</p>
      <p><b>Example.</b> A ramp at the usual maximum slope of 1 : ${R.slope} to a landing ${R.rise} mm up needs a run of ${R.rise} × ${R.slope} = ${R.run} mm, a slope of tan<sup>−1</sup>(1/${R.slope}) = ${f(R.angle, 2)}°, and a surface ${r0(R.length)} mm long. The ${R.steps} steps beside it are shorter but exclude wheelchair users, and the ramp serves prams, trolleys and tired legs too.</p>`,
    cam: { target: [ST.ramp, 1.2, 0], az: 22, el: 20, dist: 56 }, lit: 'ramp', look: {}, scene: 'ramp',
    fig: 'A ramp and steps',
  },
  {
    kicker: 'C1.3 · IB Design Technology HL', title: 'Beyond usability', sub: 'pleasure and emotion',
    body: `
      <p class="lede">A product can work and be easy to use and still be unloved. Patrick Jordan’s <b>hierarchy of user needs</b> (2000) puts <b>functionality</b> at the base, <b>usability</b> above it and <b>pleasure</b> at the top: once a product works and is usable, people want it to be a pleasure.</p>
      <p>Jordan described <b>four pleasures</b> a product can give, here for a kettle:</p>
      ${tbl(['pleasure', 'from', 'a kettle that gives it'], M.PLEASURES.map(([a, b, c]) => [`<b>${a}-pleasure</b>`, b, c]))}
      <p>Donald Norman’s <b>emotional design</b> (2004) describes three levels at which people respond: <b>visceral</b> (instant reactions to looks, feel and sound), <b>behavioral</b> (the experience of use) and <b>reflective</b> (meaning, self-image, memories). The same product can delight at one level and annoy at another.</p>
      <p>Pleasure is subjective and depends on culture, age and personality, so it is researched with users: rating scales of emotional response, interviews about attachment, and observation of what people keep, repair and show off. Products people are attached to are kept longer, which links pleasure to sustainability.</p>`,
    cam: { target: [ST.pleasure, 3.0, 0], az: 0, el: 20, dist: 38 }, lit: 'pleasure', look: {}, scene: 'pleasure',
    fig: 'Jordan’s hierarchy and four pleasures',
  },
];

const pf = s => M.pct(M.seatP(M.U(s, 'seat')), P);
export const PLATES = {
  row: { text: 'Seven men of a hypothetical population, at the 1st, 5th, 25th, 50th, 75th, 95th and 99th percentiles of stature. The faint two are outside the 5th–95th range.', facts: () => M.ROW.map(p => [`${p}th`, `${r0(M.pct(p, S))} mm`]) },
  range: { text: 'The 5th to 95th percentile: the middle 90% of the population, the band most products are designed to fit.', facts: () => [['5th', `${r0(M.P5)} mm`], ['95th', `${r0(M.P95)} mm`]] },
  stature: { text: 'Stature: the vertical distance from the floor to the top of the head, standing erect, barefoot.', facts: s => { const p = M.ROW[M.cycle(s, 'crowd', M.ROW.length).k]; return [['percentile', `${p}th`], ['stature', `${r0(M.pct(p, S))} mm`]]; } },
  body: { text: 'A 50th-percentile man of the same population, his proportions those of the anthropometry texts.', facts: () => [['stature', `${r0(B.stature)} mm`]] },
  static: { text: 'Static data: measured on a still body in a standard posture.', facts: () => [['eye height', `${r0(B.eye)} mm`], ['shoulder height', `${r0(B.shoulder)} mm`], ['elbow height', `${r0(B.elbow)} mm`]] },
  reach: { text: 'Dynamic data: the reach envelope of a straight arm swinging forward and up from the shoulder.', facts: s => [['grip height now', `${r0(M.gripAt(M.armAngle(M.U(s, 'measure'))))} mm`], ['vertical grip reach', `${r0(B.reachUp)} mm`]] },
  normal: { text: 'The stature of the population as a normal curve: the height of the curve is the share of men in each 10 mm band.', facts: () => [['mean', `${S.mu} mm`], ['standard deviation', `${S.sd} mm`]] },
  band: { text: 'The 5th to 95th percentile, shaded: 90% of the area under the curve.', facts: () => [['5th', `${r0(M.P5)} mm`], ['95th', `${r0(M.P95)} mm`], ['z', `±${f(M.Z95, 3)}`]] },
  marker: { text: 'A percentile sweeping through the population: the stature that p% of men are shorter than.', facts: s => { const p = M.sweep(M.U(s, 'curve'), 1.5, 98.5), x = M.pct(p, S); return [['percentile', `${f(p, 0)}th`], ['stature', `${r0(x)} mm`], ['z', f((x - S.mu) / S.sd, 2)]]; } },
  man: { text: 'A man as tall as the marker, between the 5th and 95th percentile lines most of the time.', facts: s => [['stature', `${r0(M.pct(M.sweep(M.U(s, 'curve'), 1.5, 98.5), S))} mm`]] },
  chair: { text: 'The base and outer gas column, fixed.', facts: () => [] },
  seatpan: { text: 'The seat pan and backrest, raised and lowered on the gas column to suit the user.', facts: s => [['seat height', `${r0(pf(s) + M.SHOE)} mm (with shoes)`], ['range', `${r0(M.SEAT_LO)}–${r0(M.SEAT_HI)} mm`]] },
  user: { text: 'Users from the 5th to the 95th percentile of popliteal height sit down in turn.', facts: s => [['percentile', `${f(M.seatP(M.U(s, 'seat')), 0)}th`], ['popliteal height', `${r0(pf(s))} mm`]] },
  limits: { text: 'The 5th and 95th percentile popliteal heights: the ends of the adjustment, before the shoe allowance.', facts: () => [['5th', `${r0(M.POP5)} mm`], ['95th', `${r0(M.POP95)} mm`], ['travel', `${r0(M.SEAT_RANGE)} mm`]] },
  workstation: { text: 'A desk and chair at common heights.', facts: () => [['seat', `${M.DESK.seat} mm`], ['desk', `${M.DESK.desk} mm`]] },
  sitter: { text: 'A 50th-percentile man, seated. His head bows when the screen is too low for his eyes alone.', facts: () => [['eye height, seated', `${r0(M.DESK.eye)} mm`]] },
  screen: { text: 'The screen: a laptop on the desk, then a monitor raised on an arm.', facts: () => M.SCREENS.map(s => [s.name, `${s.c} mm up, ${s.d} mm away`]) },
  sight: { text: 'The line of sight, and the horizontal it is measured from.', facts: () => [['laptop', `${f(M.GAZE.laptop, 1)}° below`], ['monitor', `${f(M.GAZE.monitor, 1)}° below`], ['neck moment, laptop', `${f(M.neckMoment(M.bow(M.GAZE.laptop)), 2)} N m`]] },
  hob: { text: 'A hob with four burners in a square.', facts: () => [] },
  knobs: { text: 'Four knobs: first in a row, then laid out in a square that matches the burners (natural mapping).', facts: s => [['layout', M.U(s, 'mapping') < 0.46 || M.U(s, 'mapping') > 0.96 ? 'row: needs labels' : 'mapped: self-evident']] },
  link: { text: 'Which burner the turning knob controls.', facts: () => [] },
  answers: { text: `The answers to one Likert item, arriving one by one (hypothetical survey of ${M.N} users).`, facts: s => { const c = M.countsAt(M.arrived(M.U(s, 'survey'))); return c.map((n, i) => [`${i + 1}: ${M.LIKERT[i]}`, `${n}`]); } },
  mean: { text: 'The mean of the answers so far. For ordinal data the median is safer.', facts: () => [['mean', f(M.MEAN, 3)], ['median', `${M.MEDIAN}`], ['mode', `${M.MODE}`]] },
  map: { text: 'An empathy map: says, thinks, does and feels, around the user.', facts: () => [] },
  persona: { text: `${M.PERSONA.name}, the persona: fictional, but built from the research.`, facts: () => [['age', `${M.PERSONA.age}`], ['about', M.PERSONA.about], ['goal', M.PERSONA.goal]] },
  notes: { text: 'Notes from interviews and observation, each sorted into a quadrant.', facts: () => M.QUADS.map(q => [q, `${M.NOTES.filter(n => n[0] === q).length} notes`]) },
  loop: { text: 'The four activities of user-centred design (ISO 9241-210), as a loop.', facts: () => M.UCD.map(([a], i) => [`${i + 1}`, a]) },
  token: { text: 'Where the design team is in the loop.', facts: s => { const { k, u } = M.cycle(s, 'ucd', M.LAPS); return [['iteration', `${k + 1} of ${M.LAPS}`], ['activity', M.UCD[Math.min(3, Math.floor(u * 4))][0]]]; } },
  product: { text: 'The kettle being designed. Its handle thickens after each evaluation (drawn exaggerated).', facts: () => [] },
  ground: { text: 'The ground and a landing above it.', facts: () => [['rise', `${R.rise} mm`]] },
  ramp: { text: `A ramp at 1 : ${R.slope}, the usual maximum slope for wheelchair users.`, facts: () => [['run', `${R.run} mm`], ['angle', `${f(R.angle, 2)}°`], ['length', `${r0(R.length)} mm`]] },
  steps: { text: 'Steps to the same landing: shorter, but they exclude wheelchair users.', facts: () => [['risers', `${R.steps} × ${R.step} mm`]] },
  wheelchair: { text: 'A wheelchair user, going up the ramp and back.', facts: () => [] },
  need0: { text: 'Functionality: the product does what it is for.', facts: () => [] },
  need1: { text: 'Usability: effective, efficient and satisfying to use.', facts: () => [] },
  pleasure: { text: 'Pleasure: the top of Jordan’s hierarchy, reached only once the two below are met.', facts: () => [] },
  four: { text: 'Jordan’s four pleasures, in turn.', facts: s => { const p = M.PLEASURES[M.cycle(s, 'pleasure', 4).k]; return [[`${p[0]}-pleasure`, p[1]], ['example', p[2]]]; } },
};
