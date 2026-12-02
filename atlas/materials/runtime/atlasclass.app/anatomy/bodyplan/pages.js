// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const lvl = s => M.LEVELS[M.cycle(s, 'levels', M.LEVELS.length).k];
const term = s => M.TERMS[M.cycle(s, 'terms', M.TERMS.length).k];
const cav = k => M.CAVITIES.find(c => c.key === k);
const tis = k => M.TISSUES.find(t => t.key === k);
const sys = s => M.SYSTEMS[M.cycle(s, 'systems', M.SYSTEMS.length).k];
const tempU = s => M.U(s, 'negative');

export const PAGES = [
  {
    kicker: 'Chapter 1', title: 'The body’s plan', sub: 'levels of organization, the language of anatomy, and homeostasis',
    body: `
      <p class="lede">Anatomy is the body’s structure: what is there and where. Physiology is its function: how each part works. The two go together, because what a part is built like explains what it can do.</p>
      <p>The body is built in levels, each made of the one before. The figure climbs them with one example, the heart:</p>
      <ul>
        <li><b>Chemical</b>: atoms and the molecules they make (water, proteins).</li>
        <li><b>Cellular</b>: the cell, the smallest unit that is alive. Here, a cardiac muscle cell.</li>
        <li><b>Tissue</b>: a group of similar cells doing one job together: cardiac muscle tissue.</li>
        <li><b>Organ</b>: two or more tissues forming a structure with a job: the heart.</li>
        <li><b>Organ system</b>: organs working together: the cardiovascular system, the heart and blood vessels.</li>
        <li><b>Organism</b>: the whole person, all ${M.SYSTEMS.length} organ systems at once.</li>
      </ul>
      <p>This chapter sets up the rest of the book: the words anatomists use to say where things are, how the body is divided into regions and cavities, the four kinds of tissue, and <b>homeostasis</b>, the steady internal state every system works to keep.</p>`,
    cam: { target: [ST.levels + 1.5, 2.4, 0], az: -6, el: 14, dist: 66 }, lit: 'organ', look: {}, scene: 'levels',
    fig: 'Levels of organization',
  },
  {
    kicker: '1.1', title: 'Anatomical position and directional terms', sub: 'superior, anterior, medial, proximal, superficial and their opposites',
    body: `
      <p class="lede">“Above” and “in front of” change when a person lies down or turns around. Anatomy avoids that by describing every body as if it stood in one fixed pose.</p>
      <p>In <b>anatomical position</b> the body stands upright, facing forward, feet together, arms at the sides with the palms facing forward. “Right” and “left” are always the person’s own, not the viewer’s: in the figure, the person’s right side is on your left.</p>
      ${tbl(['term', 'opposite', 'means', 'example'], M.TERMS.map(t => [t.a, t.b, t.say, t.ex]))}
      <p><b>Proximal</b> and <b>distal</b> are used for limbs (and some tubes, like the parts of a kidney tubule): the shoulder is proximal to the elbow, the fingers distal to the wrist. In humans <b>anterior</b> means the same as <b>ventral</b> (the belly side) and <b>posterior</b> the same as <b>dorsal</b> (the back).</p>
      <p>Terms compare two structures, so a sentence needs both: “the knee is distal to the hip” is a full statement; “the knee is distal” is not.</p>`,
    cam: { target: [ST.terms, 5.2, 0], az: -32, el: 8, dist: 30 }, lit: 'pair', look: {}, scene: 'terms',
    fig: 'Directional terms',
  },
  {
    kicker: '1.2', title: 'Planes and sections', sub: 'sagittal, frontal and transverse',
    body: `
      <p class="lede">To see inside the body, anatomists and scanners cut it, really or in an image, along flat surfaces called planes. A cut along a plane is a section.</p>
      ${tbl(['plane', 'divides the body into'], M.PLANES.map(p => [p.name, p.cuts]))}
      <ul>
        <li>A <b>sagittal plane</b> runs vertically from front to back. The <b>midsagittal</b> (median) plane runs down the middle; any other sagittal plane is parasagittal.</li>
        <li>A <b>frontal plane</b>, also called coronal, runs vertically from side to side.</li>
        <li>A <b>transverse plane</b> runs horizontally. A CT or MRI “slice” of the abdomen is usually a transverse section.</li>
      </ul>
      <p>The figure sweeps each plane through the body in turn. The same organ looks different in each section, so a radiologist always says which plane an image is in.</p>`,
    cam: { target: [ST.planes, 5.0, 0], az: -38, el: 16, dist: 30 }, lit: 'plane', look: {}, scene: 'planes',
    fig: 'Three planes of section',
  },
  {
    kicker: '1.3', title: 'Body cavities and regions', sub: 'dorsal and ventral cavities; quadrants and regions',
    body: `
      <p class="lede">The organs sit in closed spaces called body cavities, which protect them and let them move and change size, as the lungs and stomach do.</p>
      <ul>
        <li>The <b>dorsal cavity</b> (blue) is at the back: the <b>cranial cavity</b>, inside the skull, holds the brain; the <b>vertebral canal</b>, inside the backbone, holds the spinal cord. Both are lined by the meninges.</li>
        <li>The <b>ventral cavity</b> (red) is at the front and much larger. The <b>diaphragm</b> divides it into the <b>thoracic cavity</b> above (the lungs in their pleural cavities, and the heart in its pericardial cavity, in the middle region called the mediastinum) and the <b>abdominopelvic cavity</b> below: the <b>abdominal cavity</b> (stomach, intestines, liver, spleen) over the <b>pelvic cavity</b> (bladder, rectum, reproductive organs).</li>
      </ul>
      <p>Thin double-layered <b>serous membranes</b> line the ventral cavity and cover its organs: the pleura around the lungs, the pericardium around the heart, the peritoneum in the abdomen. The fluid between the layers lets organs slide without friction.</p>
      <p>To describe where pain or an organ is, clinicians divide the abdomen into ${M.QUADRANTS.length} <b>quadrants</b> (${M.QUADRANTS.join(', ')}) or, more finely, ${M.REGIONS} <b>regions</b> in a three-by-three grid. Appendicitis pain classically settles in the right lower quadrant.</p>`,
    cam: { target: [ST.cavities, 5.6, 0], az: -62, el: 8, dist: 26 }, lit: 'thoracic', look: {}, scene: 'cavities',
    fig: 'Dorsal and ventral cavities',
  },
  {
    kicker: '1.4', title: 'Four kinds of tissue', sub: 'epithelial, connective, muscle and nervous',
    body: `
      <p class="lede">Every organ in the body is built from just four kinds of tissue, in different amounts and arrangements.</p>
      ${tbl(['tissue', 'does', 'examples'], M.TISSUES.map(t => [t.name, t.does, t.ex]))}
      <ul>
        <li><b>Epithelial tissue</b> is cells packed edge to edge in sheets, with almost nothing between them, resting on a <b>basement membrane</b>. It has no blood vessels of its own. Epithelia are named by layers (simple: one; stratified: several) and cell shape (squamous: flat; cuboidal; columnar: tall).</li>
        <li><b>Connective tissue</b> is the opposite: a few cells scattered in a lot of <b>extracellular matrix</b>, made of protein fibers (collagen, elastic, reticular) in a ground substance. The matrix sets what the tissue is like: hard in bone, rubbery in cartilage, fluid in blood.</li>
        <li><b>Muscle tissue</b> is cells that shorten. Skeletal muscle moves bones under voluntary control; cardiac muscle pumps the heart; smooth muscle squeezes hollow organs and vessels.</li>
        <li><b>Nervous tissue</b> is neurons, which carry electrical signals, and the glial cells that support them.</li>
      </ul>
      <p>The stomach shows all four: an epithelium lining it, connective tissue binding it, smooth muscle churning it, and nerves controlling it.</p>`,
    cam: { target: [ST.tissues + 1.5, 1.2, 0], az: -8, el: 24, dist: 58 }, lit: 'epi', look: {}, scene: 'tissues',
    fig: 'The four tissue types',
  },
  {
    kicker: '1.5', title: 'Homeostasis and negative feedback', sub: 'set point, receptor, control center, effector',
    body: `
      <p class="lede">Outside, the temperature swings, meals come and go, and you run or sit still. Inside, body temperature, blood sugar, blood pressure and blood pH stay within narrow ranges. Keeping them there is <b>homeostasis</b>.</p>
      <p>Most of it is done by <b>negative feedback</b>: a change in a variable sets off a response that pushes the variable back the other way. Every loop has the same parts:</p>
      <ul>
        <li>A <b>stimulus</b>: a change in the controlled variable.</li>
        <li>A <b>receptor</b> (sensor) that detects it.</li>
        <li>A <b>control center</b> that compares it with the <b>set point</b> and decides on a response. For temperature it is the hypothalamus, with a set point near ${M.SET} °C.</li>
        <li>An <b>effector</b>, a muscle or gland, that carries out the response.</li>
      </ul>
      <p>The figure runs an illustrative hour. Exercise warms the body toward ${M.TEMP.hot.toFixed(1)} °C: sweat glands secrete and skin blood vessels dilate, losing heat, and the temperature falls back. Later, cold pushes it toward ${M.TEMP.cold.toFixed(1)} °C: skeletal muscles shiver and skin vessels constrict, keeping heat in. Either way the response <i>opposes</i> the change.</p>
      <p>Because the correction starts only after a change, a controlled variable never sits exactly at the set point. It wobbles in a small range around it, which is the normal range a lab report quotes.</p>`,
    cam: { target: [ST.negative, 4.4, 0], az: -6, el: 8, dist: 52 }, lit: 'loop', look: {}, scene: 'negative',
    fig: 'Temperature held at its set point',
  },
  {
    kicker: '1.5', title: 'Positive feedback', sub: 'a response that amplifies the change, until an event ends it',
    body: `
      <p class="lede">In <b>positive feedback</b> the response pushes the variable further the same way. That would be dangerous if it ran on, so the body uses it only for events that must finish quickly, and something outside the loop ends it.</p>
      <p>Childbirth is the classic case, and the figure runs it:</p>
      <ol>
        <li>The baby’s head presses on the cervix and stretches it.</li>
        <li>Stretch receptors send signals to the hypothalamus.</li>
        <li>The posterior pituitary releases <b>oxytocin</b> (blue) into the blood.</li>
        <li>Oxytocin makes the uterus contract harder, which pushes the head against the cervix harder still.</li>
      </ol>
      <p>Each contraction in the illustration is ${M.LABOR.grow} times as strong as the one before. The loop ends with the birth: the stretch stops, and so does the signal.</p>
      <p>Blood clotting is another: platelets stuck to a torn vessel release chemicals that attract more platelets, until the plug seals the tear. On the exam, ask whether the response reduces the change (negative) or adds to it (positive).</p>`,
    cam: { target: [ST.positive, 4.6, 0], az: -6, el: 8, dist: 52 }, lit: 'ploop', look: {}, scene: 'positive',
    fig: 'Contractions build on themselves',
  },
  {
    kicker: '1.6', title: 'The organ systems', sub: 'eleven systems, one organism',
    body: `
      <p class="lede">The rest of this book takes the body system by system. They are separated for study, but none works alone.</p>
      ${tbl(['system', 'main organs', 'main jobs'], M.SYSTEMS.map(x => [x.name, x.organs, x.does]))}
      <p>Take one breath: the respiratory system brings in oxygen, the cardiovascular system carries it to a muscle, the muscle uses it to move a bone of the skeletal system, the nervous system ordered the movement, and the urinary and respiratory systems will clear the wastes. Every homeostatic loop crosses systems the same way.</p>
      <p>Two systems do the body’s control: the <b>nervous system</b>, fast and targeted, by electrical signals; and the <b>endocrine system</b>, slower and widespread, by hormones in the blood.</p>`,
    cam: { target: [ST.systems, 4.6, 0], az: -6, el: 8, dist: 38 }, lit: 'osys', look: {}, scene: 'systems',
    fig: 'Eleven organ systems',
  },
];

const level = k => ({ text: `${M.LEVELS.find(l => l.key === k).name} level: ${M.LEVELS.find(l => l.key === k).ex}.`, facts: s => [['lit now', lvl(s).name]] });
const cavity = k => ({ text: `The ${cav(k).name.toLowerCase()}, part of the ${cav(k).side} cavity.`, facts: () => [['holds', cav(k).holds]] });
const tissue = k => ({ text: `${tis(k).name} tissue: ${tis(k).does}.`, facts: () => [['examples', tis(k).ex]] });
export const PLATES = {
  chem: level('chem'), cell: level('cell'), tissue: level('tissue'), organ: level('organ'), system: level('system'), organism: level('organism'),
  person: { text: 'A body in anatomical position: upright, facing forward, arms at the sides, palms forward. Right and left are the person’s own.', facts: () => [['used for', 'every directional term']] },
  pair: { text: 'A pair of directional terms, each the opposite of the other.', facts: s => [['red', term(s).a], ['blue', term(s).b], ['example', term(s).ex]] },
  personP: { text: 'The body, cut by one plane at a time.', facts: () => [['planes', M.PLANES.length]] },
  plane: { text: 'A plane of section.', facts: s => { const p = M.PLANES[M.cycle(s, 'planes', 3).k]; return [['plane', p.name], ['divides into', p.cuts]]; } },
  shell: { text: 'The body wall, drawn see-through. Dorsal cavities blue, ventral red.', facts: () => [['separating the ventral cavity', 'the diaphragm']] },
  cranial: cavity('cranial'), vertebral: cavity('vertebral'), thoracic: cavity('thoracic'), abdominal: cavity('abdominal'), pelvic: cavity('pelvic'),
  diaphragm: { text: 'The diaphragm: a dome of skeletal muscle between the thoracic and abdominopelvic cavities, and the main muscle of breathing.', facts: () => [['above', 'thoracic cavity'], ['below', 'abdominopelvic cavity']] },
  epi: tissue('epi'), conn: tissue('conn'), mus: tissue('mus'), nerv: tissue('nerv'),
  temp: { text: 'Body temperature over an hour (an illustrative trace): pushed up by exercise, then down by cold, each time brought back.', facts: s => [['now', `${M.tempAt(tempU(s)).toFixed(1)} °C`], ['effectors', M.effectorAt(tempU(s))]] },
  setpoint: { text: 'The set point the hypothalamus compares against.', facts: () => [['temperature', `about ${M.SET} °C`]] },
  loop: { text: 'A negative feedback loop: the response opposes the stimulus.', facts: () => M.LOOP.map((n, i) => [n.toLowerCase(), M.LOOP_SAY[i]]) },
  contraction: { text: 'The strength of each contraction in labor (illustrative): each one stronger than the last until the birth.', facts: s => [['now', M.laborStep(M.U(s, 'positive'))]] },
  ploop: { text: 'A positive feedback loop: the response strengthens the stimulus.', facts: () => [['ends when', 'the baby is born']] },
  oxytocin: { text: 'Oxytocin, made in the hypothalamus and released from the posterior pituitary; it makes the uterus contract.', facts: () => [['effect', 'stronger contractions']] },
  personS: { text: 'The whole organism: every system working together.', facts: () => [['systems', M.SYSTEMS.length]] },
  osys: { text: 'One organ system at a time.', facts: s => [['system', sys(s).name], ['organs', sys(s).organs], ['does', sys(s).does]] },
};
