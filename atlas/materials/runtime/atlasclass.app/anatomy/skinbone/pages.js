// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const part = s => M.BONE[M.cycle(s, 'longbone', M.BONE.length).k];
const layer = s => M.LAYERS[M.cycle(s, 'skin', 3).k];
const nine = k => M.NINES.find(r => r.key === k);

export const PAGES = [
  {
    kicker: 'Chapter 2', title: 'Skin, bones and joints', sub: 'the integumentary and skeletal systems',
    body: `
      <p class="lede">The skin covers the body and the skeleton holds it up. Both are living organs: the skin replaces its surface about every ${M.SKIN_WEEKS} weeks, and bone is dissolved and rebuilt throughout life.</p>
      <p>The figure is a <b>long bone</b>, longer than it is wide, like the femur or humerus, drawn with its shaft see-through:</p>
      ${tbl(['part', 'what it is'], M.BONE.map(b => [b.name, b.does]))}
      <p>Bones do more than hold the body up. They protect organs (the skull, the ribs), act as levers for muscles, store calcium and phosphate, store fat in yellow marrow, and make blood cells in red marrow (hematopoiesis), found in the spongy bone of the hip bones, sternum, vertebrae and the ends of long bones.</p>
      <p>This chapter starts with the skin and its layers, then bone tissue, how bones grow and remodel, the skeleton as a whole, and the joints where bones meet.</p>`,
    cam: { target: [ST.longbone, 3.6, 0], az: -10, el: 14, dist: 42 }, lit: 'plate', look: {}, scene: 'longbone',
    fig: 'A long bone',
  },
  {
    kicker: '2.1', title: 'The layers of the skin', sub: 'epidermis, dermis and hypodermis',
    body: `
      <p class="lede">The skin, with its hair, nails and glands, is the integumentary system, the body’s largest organ. It has two layers on a third that anchors it.</p>
      <ul>
        <li>The <b>epidermis</b> is keratinized stratified squamous epithelium, with no blood vessels. Its cells, <b>keratinocytes</b>, are born by division in the deepest layer and pushed up toward the surface, filling with the tough protein keratin and dying as they go. The figure shows them rising and flattening.</li>
        <li>The <b>dermis</b> is connective tissue, rich in collagen and elastic fibers, holding the blood vessels, nerves and touch receptors, the hair follicles and the sweat and oil glands.</li>
        <li>The <b>hypodermis</b> (subcutaneous layer), below the skin proper, is mostly fat: it insulates, stores energy and anchors the skin to the muscle beneath.</li>
      </ul>
      ${tbl(['stratum (top to bottom)', 'what is there'], M.STRATA.map(x => [x.name, x.is]))}
      <p>Thin skin, over most of the body, has four strata; the thick skin of the palms and soles has five, adding the stratum lucidum. The stratum corneum is shed and replaced about every ${M.SKIN_WEEKS} weeks.</p>`,
    cam: { target: [ST.skin, 3.6, 0], az: -24, el: 16, dist: 30 }, lit: 'epidermis', look: {}, scene: 'skin',
    fig: 'The skin in section',
  },
  {
    kicker: '2.1', title: 'What the skin does, and burns', sub: 'protection, temperature, vitamin D; the rule of nines',
    body: `
      <p class="lede">The skin is a barrier against water loss, microbes and ultraviolet light, a sense organ, and one of the body’s main ways of controlling temperature.</p>
      <ul>
        <li><b>Temperature</b>: when the body is hot, <b>eccrine sweat glands</b> secrete sweat that cools as it evaporates, and dermal blood vessels widen to shed heat. When it is cold, they narrow.</li>
        <li><b>Melanin</b>, made by melanocytes in the stratum basale, absorbs ultraviolet light and protects the DNA of dividing cells. Skin color depends on how much melanin they make, not on how many melanocytes there are.</li>
        <li><b>Vitamin D</b>: ultraviolet B light turns a cholesterol-based molecule in the skin into vitamin D, which the body needs to absorb calcium from food.</li>
      </ul>
      ${tbl(['burn', 'reaches'], M.DEGREES.map(d => [d.name, d.reaches]))}
      <p>How serious a burn is depends on its depth and on how much of the body’s surface it covers, which decides how much fluid a patient will lose. The <b>rule of nines</b> estimates the area in an adult: the head and neck 9%, each arm 9%, the front and back of the trunk 18% each, each leg 18%, the perineum 1%, which adds to ${M.NINES_TOTAL}%.</p>
      <p>The figure burns a hypothetical patient region by region: the ${M.CASE.map(k => `${nine(k).name.toLowerCase()} (${nine(k).pc}%)`).join(', ')}, for ${M.casePc(M.CASE.length)}% of the body.</p>`,
    cam: { target: [ST.burns, 4.6, 0], az: -16, el: 8, dist: 30 }, lit: 'burned', look: {}, scene: 'burns',
    fig: 'The rule of nines',
  },
  {
    kicker: '2.2', title: 'Bone tissue', sub: 'compact and spongy bone; the osteon; bone cells',
    body: `
      <p class="lede">Bone is connective tissue whose matrix has hardened: collagen fibers give it flexibility, and crystals of calcium phosphate (hydroxyapatite) give it hardness.</p>
      <ul>
        <li><b>Compact bone</b> is dense and forms the outer shell of every bone. Its unit is the <b>osteon</b> (Haversian system): rings of matrix called <b>lamellae</b> around a <b>central canal</b> that carries blood vessels and nerves. The figure cuts one open.</li>
        <li><b>Spongy bone</b> fills the ends of long bones and the inside of flat bones: a lattice of thin struts (trabeculae) along the lines of stress, lighter than compact bone, with red marrow between them.</li>
      </ul>
      ${tbl(['cell', 'does'], M.CELLS.map(c => [c.name, c.does]))}
      <p>Osteocytes sit in small spaces (lacunae) between the lamellae and reach each other, and the central canal, through tiny channels called canaliculi, so nutrients pass from cell to cell through hard bone.</p>`,
    cam: { target: [ST.osteon, 3.0, 0], az: -14, el: 24, dist: 36 }, lit: 'osteon', look: {}, scene: 'osteon',
    fig: 'An osteon, cut open',
  },
  {
    kicker: '2.2', title: 'Bone growth and remodeling', sub: 'the epiphyseal plate; osteoclasts and osteoblasts; calcium',
    body: `
      <p class="lede">Bone is never finished. Osteoclasts dissolve old bone and osteoblasts lay down new bone, all through life, so the skeleton repairs itself and follows the loads put on it.</p>
      <p>The figure runs one cycle of <b>remodeling</b>: an osteoclast (red) dissolves a pit in the surface, releasing calcium into the blood; then osteoblasts (blue) fill it with new matrix, which hardens. Weight-bearing exercise tips the balance toward building, which is why bones thicken with use and thin with bed rest or in space.</p>
      <p><b>Growth in length</b> happens at the <b>epiphyseal plates</b>, discs of cartilage between the shaft and the ends. The cartilage grows on the epiphysis side and is replaced by bone on the shaft side. After puberty the cartilage stops growing, the plate is replaced by bone (the epiphyseal line) and the bone can grow no longer. Bones grow in width by osteoblasts under the periosteum.</p>
      <p>Bone is also the body’s calcium store, holding about ${M.CA_PC}% of it, and two hormones draw on it to keep blood calcium steady by negative feedback:</p>
      <ul>
        <li>When blood calcium falls, the parathyroid glands release <b>parathyroid hormone (PTH)</b>: osteoclasts become more active and calcium moves from bone into the blood.</li>
        <li>When blood calcium rises, the thyroid releases <b>calcitonin</b>, which slows osteoclasts, so calcium stays in bone.</li>
      </ul>`,
    cam: { target: [ST.remodel, 2.8, 0], az: -10, el: 14, dist: 36 }, lit: 'osteoclast', look: {}, scene: 'remodel',
    fig: 'Bone resorbed and rebuilt',
  },
  {
    kicker: '2.3', title: 'The skeleton', sub: 'axial and appendicular',
    body: `
      <p class="lede">The adult skeleton has ${M.BONES.total} bones, in two divisions.</p>
      <ul>
        <li>The <b>axial skeleton</b> (red), ${M.BONES.axial} bones, is the body’s central axis: it supports the head and trunk and protects the brain, spinal cord and organs of the chest.</li>
        <li>The <b>appendicular skeleton</b> (blue), ${M.BONES.appendicular} bones, is the limbs and the <b>girdles</b> that attach them: the pectoral girdle (clavicles and scapulae) for the arms, the pelvic girdle (the two hip bones) for the legs.</li>
      </ul>
      ${tbl(['axial', 'bones'], M.AXIAL)}
      ${tbl(['appendicular', 'bones'], M.APPEND)}
      <p>Bones are also sorted by shape: <b>long</b> (femur, phalanges), <b>short</b> (the carpals of the wrist), <b>flat</b> (sternum, skull roof, ribs), <b>irregular</b> (vertebrae) and <b>sesamoid</b>, bones that form inside tendons (the patella).</p>
      <p>A newborn has more separate bones than an adult; several, such as those of the skull and the sacrum, fuse during growth.</p>`,
    cam: { target: [ST.skeleton, 5.2, 0], az: -18, el: 8, dist: 26 }, lit: 'axial', look: {}, scene: 'skeleton',
    fig: 'Axial and appendicular',
  },
  {
    kicker: '2.4', title: 'Joints', sub: 'fibrous, cartilaginous and synovial; the kinds of synovial joint',
    body: `
      <p class="lede">A joint (articulation) is where two bones meet. Joints are classified by what holds the bones together, which largely decides how much they can move.</p>
      ${tbl(['structural class', 'bones joined by', 'movement', 'example'], M.JOINTS.map(j => [j.name, j.bound, j.moves, j.ex]))}
      <p>Most joints of the limbs are <b>synovial</b>, and the figure flexes one, a hinge like the knee. The bone ends are capped with smooth <b>articular cartilage</b>; a <b>joint capsule</b> encloses them, lined by a synovial membrane that secretes <b>synovial fluid</b> (blue), which lubricates the joint and feeds the cartilage; <b>ligaments</b> join bone to bone and keep the joint stable.</p>
      ${tbl(['synovial joint', 'moves in', 'example'], M.SYNOVIAL)}
      <p>Movements come in opposite pairs: <b>flexion</b> decreases the angle at a joint and <b>extension</b> increases it; <b>abduction</b> moves a limb away from the midline and <b>adduction</b> toward it; <b>rotation</b> turns a bone about its own axis.</p>`,
    cam: { target: [ST.joints, 4.4, 0], az: -64, el: 10, dist: 26 }, lit: 'fluid', look: {}, scene: 'joints',
    fig: 'A hinge joint flexing',
  },
];

const bonePart = k => ({ text: `${M.BONE.find(b => b.key === k).name}: ${M.BONE.find(b => b.key === k).does}.`, facts: s => [['lit now', part(s).name]] });
const lay = k => ({ text: `${M.LAYERS.find(l => l.key === k).name}: ${M.LAYERS.find(l => l.key === k).is}.`, facts: s => [['lit now', layer(s).name]] });
const cell = k => ({ text: `${M.CELLS.find(c => c.key === k).name}: ${M.CELLS.find(c => c.key === k).does}.`, facts: s => [['now', M.remStep(M.U(s, 'remodel'))]] });
export const PLATES = {
  diaphysis: bonePart('diaphysis'), epiphysis: bonePart('epiphysis'), plate: bonePart('plate'), cavity: bonePart('cavity'), cartilage: bonePart('cartilage'), periosteum: bonePart('periosteum'),
  epidermis: lay('epidermis'), dermis: lay('dermis'), hypodermis: lay('hypodermis'),
  appendages: { text: 'The dermis holds the hair follicles, the arrector pili muscles that raise the hairs, blood vessels and touch receptors.', facts: () => [['oil glands', 'sebaceous, opening into follicles']] },
  sweat: { text: 'An eccrine sweat gland: a coil in the dermis and a duct to the surface. Sweat evaporating cools the skin.', facts: () => [['controlled by', 'the hypothalamus, through the sympathetic nerves']] },
  body9: { text: 'An adult, divided by the rule of nines.', facts: () => M.NINES.map(r => [r.name.toLowerCase(), `${r.pc}%`]) },
  burned: { text: 'The burned regions of a hypothetical patient, added up.', facts: () => [...M.CASE.map(k => [nine(k).name.toLowerCase(), `${nine(k).pc}%`]), ['total', `${M.casePc(M.CASE.length)}%`]] },
  osteon: { text: 'An osteon: concentric lamellae around a central canal, cut open to show the rings.', facts: () => [['lamellae drawn', M.LAMELLAE], ['found in', 'compact bone']] },
  canal: { text: 'The central canal: blood vessels and nerves running the length of the osteon.', facts: () => [['joined by', 'perforating canals, crosswise']] },
  osteocyte: cell('osteocyte'), osteoclast: cell('osteoclast'), osteoblast: cell('osteoblast'),
  flow: { text: 'Blood moving through the central canal.', facts: () => [['reaches osteocytes', 'through the canaliculi']] },
  surface: { text: 'A bone surface being remodeled: old bone dissolved, new bone (blue) laid down.', facts: s => [['now', M.remStep(M.U(s, 'remodel'))]] },
  calcium: { text: 'Calcium ions freed by resorption pass into the blood. PTH speeds this when blood calcium is low.', facts: () => [['bone holds', `about ${M.CA_PC}% of the body’s calcium`]] },
  axial: { text: `The axial skeleton: ${M.BONES.axial} bones.`, facts: () => M.AXIAL.map(([a, b]) => [a, b]) },
  appendicular: { text: `The appendicular skeleton: ${M.BONES.appendicular} bones.`, facts: () => M.APPEND.map(([a, b]) => [a, b]) },
  femurJ: { text: 'The upper bone of the joint.', facts: () => [['ends in', 'cartilage-capped condyles']] },
  tibiaJ: { text: 'The lower bone, swinging on the hinge.', facts: s => [['flexion', `${Math.round(M.flexAt(M.U(s, 'joints')))}°`]] },
  cartilageJ: { text: 'Articular cartilage: smooth hyaline cartilage with no blood vessels, fed by the synovial fluid.', facts: () => [['wears away in', 'osteoarthritis']] },
  capsule: { text: 'The joint capsule: a fibrous outer layer and the synovial membrane inside.', facts: () => [['encloses', 'the joint cavity']] },
  fluid: { text: 'Synovial fluid: a thin, slippery film that lets the cartilage surfaces glide.', facts: () => [['made by', 'the synovial membrane']] },
  ligament: { text: 'Ligaments join bone to bone and stop the joint moving the wrong way.', facts: () => [['tendons, by contrast', 'join muscle to bone']] },
};
