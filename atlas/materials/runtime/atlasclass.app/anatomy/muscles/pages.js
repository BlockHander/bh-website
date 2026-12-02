// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const ty = k => M.TYPES.find(t => t.key === k);
const lv = k => M.LEVELS.find(l => l.key === k);
const src = k => M.SOURCES.find(x => x.key === k);
const step = s => M.STEPS[M.stepAt(M.U(s, 'crossbridge'))].say;
const len = s => M.lenAt(M.U(s, 'sarcomere'));

export const PAGES = [
  {
    kicker: 'Chapter 3', title: 'Muscles and movement', sub: 'three kinds of muscle; how a muscle contracts and moves a bone',
    body: `
      <p class="lede">Every movement the body makes, from a heartbeat to a sprint to food moving through the gut, is muscle tissue shortening. There are three kinds, built differently for different jobs.</p>
      ${tbl(['muscle', 'cells', 'control', 'found'], M.TYPES.map(t => [t.name, t.cells, t.control, t.where]))}
      <p><b>Striated</b> muscle (skeletal and cardiac) looks striped under a microscope because its contractile proteins are lined up in repeating units. <b>Smooth</b> muscle has the same proteins arranged less regularly, so it has no stripes; it contracts more slowly and can hold a contraction for a long time.</p>
      <p>Cardiac cells are joined end to end by <b>intercalated discs</b>, which pass the electrical signal straight from cell to cell, so the heart contracts as one. Smooth muscle in the gut contracts in waves on its own.</p>
      <p>The body has over ${M.MUSCLES} skeletal muscles. Besides moving the skeleton, they hold posture, guard openings (the sphincters) and make most of the body’s heat: shivering is skeletal muscle contracting to warm the body.</p>`,
    cam: { target: [ST.types, 2.0, 0], az: -10, el: 20, dist: 64 }, lit: 'skeletal', look: {}, scene: 'types',
    fig: 'Three kinds of muscle',
  },
  {
    kicker: '3.1', title: 'Inside a skeletal muscle', sub: 'muscle, fascicle, fiber, myofibril, sarcomere',
    body: `
      <p class="lede">A skeletal muscle is bundles within bundles, each wrapped in its own layer of connective tissue, down to the protein filaments that do the pulling.</p>
      ${tbl(['level', 'what it is'], M.LEVELS.map(l => [l.name, l.is]))}
      <p>The connective tissue wrappings (endomysium around each fiber, perimysium around each fascicle, epimysium around the whole muscle) run together at the ends into the <b>tendon</b>, which attaches the muscle to bone. A muscle pulls on its tendons; it can never push.</p>
      <p>A <b>muscle fiber</b> is one very long cell, formed when many embryonic cells fused, which is why it has many nuclei. Its cell membrane is the <b>sarcolemma</b>; folds of it, the <b>T tubules</b>, carry the electrical signal deep into the fiber. Wrapped around each myofibril is the <b>sarcoplasmic reticulum</b>, a store of calcium ions.</p>
      <p>Each <b>myofibril</b> is a chain of <b>sarcomeres</b>, end to end. The sarcomere is where contraction happens, and the next page opens one.</p>`,
    cam: { target: [ST.hierarchy, 2.2, 0], az: -10, el: 16, dist: 84 }, lit: 'fiber', look: {}, scene: 'hierarchy',
    fig: 'From muscle to sarcomere',
  },
  {
    kicker: '3.2', title: 'The sliding filament', sub: 'actin, myosin and the bands of the sarcomere',
    body: `
      <p class="lede">A sarcomere shortens without any of its filaments getting shorter. The thin filaments slide past the thick ones, pulling the ends of the sarcomere together.</p>
      <ul>
        <li><b>Thin filaments</b> (red) are mostly <b>actin</b>, anchored to the <b>Z discs</b> at each end of the sarcomere.</li>
        <li><b>Thick filaments</b> (blue) are <b>myosin</b>, held in the middle by the <b>M line</b>. Each myosin molecule has a head that can grab actin.</li>
      </ul>
      <p>The overlap makes the stripes. The <b>A band</b> is the length of the thick filaments; the <b>I band</b>, either side of a Z disc, has thin filaments only; the <b>H zone</b>, in the middle of the A band, has thick filaments only.</p>
      <p>In the figure, as the myosin heads pull the thin filaments toward the M line, the Z discs move together. Watch the bands: the <b>A band stays the same length</b> (the thick filaments do not change), while the <b>I band and the H zone shrink</b>, the H zone to nothing at full contraction. That observation, made in 1954, is the evidence for the sliding filament model.</p>
      <p>Every sarcomere along every myofibril shortens at once, so the whole fiber shortens.</p>`,
    cam: { target: [ST.sarcomere, 3.6, 0], az: -8, el: 10, dist: 38 }, lit: 'thin', look: {}, scene: 'sarcomere',
    fig: 'A sarcomere shortening',
  },
  {
    kicker: '3.2', title: 'From nerve to cross-bridge', sub: 'the neuromuscular junction, calcium and the cross-bridge cycle',
    body: `
      <p class="lede">A skeletal muscle contracts only when a motor neuron tells it to, and the order has to be turned into a chemical event at the filaments.</p>
      <ol>
        <li>At the <b>neuromuscular junction</b>, the motor neuron releases <b>acetylcholine (ACh)</b>, which binds receptors on the sarcolemma.</li>
        <li>That starts an action potential in the muscle fiber, which runs along the sarcolemma and down the T tubules.</li>
        <li>The sarcoplasmic reticulum releases <b>calcium ions (Ca²⁺)</b> among the filaments.</li>
        <li>Calcium binds <b>troponin</b>, which moves <b>tropomyosin</b> off the binding sites on actin.</li>
        <li>Myosin heads bind actin and pull, in the cycle the figure runs.</li>
      </ol>
      ${tbl(['cross-bridge cycle', ''], M.STEPS.map((x, i) => [`${i + 1}`, x.say]))}
      <p>ATP is needed to <i>release</i> the head, not just to power it. After death, ATP runs out and the heads stay locked to actin: the stiffness of <b>rigor mortis</b>.</p>
      <p>Contraction ends when the nerve stops firing: acetylcholinesterase breaks down the ACh, calcium is pumped back into the sarcoplasmic reticulum (which also uses ATP), and tropomyosin covers the sites again.</p>`,
    cam: { target: [ST.crossbridge, 3.0, 0], az: -8, el: 8, dist: 46 }, lit: 'myosin', look: {}, scene: 'crossbridge',
    fig: 'The cross-bridge cycle',
  },
  {
    kicker: '3.3', title: 'Twitch, summation and tetanus', sub: 'how a muscle grades its force; motor units',
    body: `
      <p class="lede">One action potential in a fiber gives one <b>twitch</b>: a brief pull that rises and falls in a fraction of a second. Smooth, strong movements come from stacking twitches and from using more fibers.</p>
      <p>The figure gives an illustrative trace of tension in a muscle over one second, as stimuli (blue) arrive faster and faster:</p>
      <ul>
        <li><b>Single twitches</b>: each has a short <b>latent period</b> (the steps of the last page), a <b>contraction phase</b> and a <b>relaxation phase</b>. Stimuli far apart give separate twitches.</li>
        <li><b>Wave summation</b>: a second stimulus before the fiber has relaxed adds onto the first, so the tension climbs higher, because calcium has not yet been cleared.</li>
        <li><b>Tetanus</b>: stimuli so fast the fiber never relaxes; the tension rises to a smooth, steady maximum. Almost every voluntary movement is a brief tetanus.</li>
      </ul>
      <p>A <b>motor unit</b> is one motor neuron and all the fibers it controls. Muscles for fine movements (the eye, the fingers) have small motor units of a few fibers; big postural muscles have units of hundreds or thousands. To pull harder, the nervous system <b>recruits</b> more and larger motor units.</p>
      <p>Even at rest, a few units are always active, giving muscles their slight firmness: <b>muscle tone</b>.</p>`,
    cam: { target: [ST.twitch, 3.0, 0], az: -6, el: 6, dist: 52 }, lit: 'tension', look: {}, scene: 'twitch',
    fig: 'Twitch, summation, tetanus',
  },
  {
    kicker: '3.4', title: 'Energy for contraction', sub: 'creatine phosphate, glycolysis, aerobic respiration; fatigue',
    body: `
      <p class="lede">A working muscle uses ATP fast, and a fiber holds only enough for a few seconds. It keeps going by switching between three ways of making more.</p>
      ${tbl(['source', 'lasts'], M.SOURCES.map(x => [x.name, x.lasts]))}
      <ul>
        <li><b>Creatine phosphate</b> hands its phosphate straight to ADP: the fastest refill, used up in a short sprint.</li>
        <li><b>Anaerobic glycolysis</b> splits glucose without oxygen, giving ${M.ATP_PER_GLUCOSE.anaerobic} ATP per glucose and <b>lactate</b> (lactic acid). It is fast but wasteful.</li>
        <li><b>Aerobic respiration</b> in the mitochondria uses oxygen to burn glucose and fatty acids completely, giving about ${M.ATP_PER_GLUCOSE.aerobic} ATP per glucose. It is slow to ramp up but supplies nearly all the energy for long effort.</li>
      </ul>
      <p>The figure shows the illustrative pattern over two minutes of hard work: each source peaks and gives way to the next. After the effort, the body keeps breathing hard to restore oxygen and creatine phosphate and clear lactate (excess post-exercise oxygen consumption, once called oxygen debt).</p>
      <p>Fibers differ. <b>Slow oxidative</b> fibers (red, from myoglobin and many capillaries) work aerobically and resist fatigue: posture, distance running. <b>Fast glycolytic</b> fibers (pale) contract hard and fast but tire quickly: sprinting, lifting.</p>`,
    cam: { target: [ST.energy, 2.4, 0], az: -6, el: 6, dist: 52 }, lit: 'cp', look: {}, scene: 'energy',
    fig: 'Where the ATP comes from',
  },
  {
    kicker: '3.5', title: 'Muscles move bones', sub: 'levers, origins and insertions, antagonists',
    body: `
      <p class="lede">A muscle moves a bone by pulling on it across a joint. The bone is a lever, the joint its fulcrum.</p>
      <p>Each muscle has an <b>origin</b>, its attachment on the bone that stays still, and an <b>insertion</b> on the bone that moves. The biceps brachii originates on the scapula and inserts on the radius just below the elbow.</p>
      ${tbl(['lever', 'arrangement', 'example'], M.LEVERS.map(l => [l.cls, l.order, l.ex]))}
      <p>The figure’s forearm is a <b>third-class lever</b>: the effort (the biceps, red) acts between the fulcrum (the elbow) and the load (blue). With hypothetical numbers, the biceps inserts ${M.ARM.effort} cm from the elbow and a ${M.ARM.kg} kg weight is held ${M.ARM.load} cm away. Balancing turning effects, effort × ${M.ARM.effort} = load × ${M.ARM.load}, so the biceps must pull with ${M.ARM.load / M.ARM.effort} times the weight: ${Math.round(M.LOAD_N)} N × ${M.ARM.load / M.ARM.effort} = ${Math.round(M.EFFORT_N)} N, with the arm horizontal.</p>
      <p>That is a mechanical disadvantage (${M.ARM.effort}/${M.ARM.load} = ${M.MA}), but it buys speed and range: a small shortening of the muscle swings the hand a long way.</p>
      <p>Muscles work in opposing pairs. The muscle doing a movement is the <b>agonist</b> (prime mover); the one that does the opposite is the <b>antagonist</b>, and it relaxes. Flexing the elbow, the biceps is the agonist and the triceps the antagonist; extending it, the roles swap. <b>Synergists</b> help the agonist.</p>`,
    cam: { target: [ST.lever + 1, 5.4, 0], az: -6, el: 6, dist: 34 }, lit: 'biceps', look: {}, scene: 'lever',
    fig: 'The forearm as a lever',
  },
];

const tissue = k => ({ text: `${ty(k).name} muscle: ${ty(k).cells}.`, facts: () => [['control', ty(k).control], ['found', ty(k).where]] });
const level = k => ({ text: `${lv(k).name}: ${lv(k).is}.`, facts: s => [['lit now', M.LEVELS[M.cycle(s, 'hierarchy', M.LEVELS.length).k].name]] });
const source = k => ({ text: `${src(k).name}: lasts ${src(k).lasts}.`, facts: s => { const t = M.SPAN * M.U(s, 'energy'); return [['time', `${Math.round(t)} s`], ['share now', `${Math.round(100 * src(k).f(t))}% of peak`]]; } });
export const PLATES = {
  skeletal: tissue('skeletal'), cardiac: tissue('cardiac'), smooth: tissue('smooth'),
  muscle: level('muscle'), fascicle: level('fascicle'), fiber: level('fiber'), myofibril: level('myofibril'), sarcomere: level('sarcomere'),
  zdisc: { text: 'Z discs: the boundaries of the sarcomere. They move together as the sarcomere shortens.', facts: s => [['sarcomere', `${len(s).toFixed(2)} (illustrative units)`]] },
  thick: { text: 'Thick filaments: myosin, held in place by the M line. Their length is the A band, which never changes.', facts: () => [['A band', `${M.SARC.thick} (illustrative units)`]] },
  thin: { text: 'Thin filaments: actin, anchored on the Z discs, slide toward the M line.', facts: s => { const b = M.bands(len(s)); return [['I band', b.I.toFixed(2)], ['H zone', b.H.toFixed(2)]]; } },
  actin: { text: 'The thin filament: actin beads with binding sites for myosin.', facts: s => [['now', step(s)]] },
  tropomyosin: { text: 'Tropomyosin lies over the binding sites; troponin, bound to it, moves it when calcium binds.', facts: () => [['moved by', 'Ca²⁺ binding troponin']] },
  myosin: { text: 'A myosin head on the thick filament: it binds actin, pivots, lets go, re-cocks.', facts: s => [['now', step(s)]] },
  ions: { text: 'Calcium ions from the sarcoplasmic reticulum start the cycle; ATP lets each head release and re-cock.', facts: () => [['without ATP', 'heads stay bound: rigor']] },
  tension: { text: 'Tension in the muscle (illustrative): twitches, then summation, then tetanus.', facts: s => { const t = M.U(s, 'twitch'); return [['time', `${t.toFixed(2)} s`], ['now', M.phaseAt(t)]]; } },
  stimuli: { text: 'Each tick is one action potential reaching the muscle.', facts: () => [['stimuli', `${M.STIM.length} in the second`]] },
  atp: source('atp'), cp: source('cp'), glyco: source('glyco'), aero: source('aero'),
  now: { text: 'How long the effort has lasted.', facts: s => [['time', `${Math.round(M.SPAN * M.U(s, 'energy'))} s`]] },
  humerus: { text: 'The upper arm, where the biceps originates (on the scapula, above).', facts: () => [['bone', 'humerus']] },
  fulcrum: { text: 'The elbow: the fulcrum the forearm turns on.', facts: () => [['joint', 'hinge']] },
  forearm: { text: 'The forearm: a third-class lever.', facts: () => [['effort arm', `${M.ARM.effort} cm`], ['load arm', `${M.ARM.load} cm`], ['mechanical advantage', `${M.MA}`]] },
  load: { text: `A ${M.ARM.kg} kg weight held in the hand (hypothetical).`, facts: () => [['weight', `${Math.round(M.LOAD_N)} N`]] },
  biceps: { text: 'The biceps brachii, the agonist for elbow flexion. Its insertion is close to the fulcrum, so it pulls far harder than the load weighs.', facts: () => [['effort needed', `${Math.round(M.EFFORT_N)} N, arm horizontal`], ['antagonist', 'triceps brachii']] },
};
