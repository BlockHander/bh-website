// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
const mv = v => `${v < 0 ? '−' : '+'}${Math.abs(v)} mV`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const K = k => M.KIN.find(x => x.key === k);
const SEL_LAST = M.SEL.gens - 1;
const remMin = M.REM_MIN;
const tone = f => pc(M.placeOf(f));

export const PAGES = [
  {
    kicker: 'Chapter 1', title: 'Biological bases of behavior', sub: 'genes, neurons, the brain, sleep and the senses',
    body: `
      <p class="lede">Every thought, feeling and act is something a body does: cells signaling to cells, chemicals carried in the blood, a brain built from parts shaped by evolution.</p>
      <p>The figure shows the basic event. A neuron receives messages at its dendrites (blue). When enough arrive, it fires: an <b>action potential</b> (red) races down its axon to the terminals, where it passes the message on. An electrode on the axon records the spike: the voltage jumps from ${mv(M.AP.rest)} to about ${mv(M.AP.peak)} and back in a few milliseconds.</p>
      <p>This chapter covers, in order: how heredity and environment together shape behavior; how the nervous system is organized; how neurons fire and talk to each other, and how hormones and drugs change that talk; what the parts of the brain do and how we know; sleep and the daily rhythm; and sensation, the first step from the world into the mind.</p>
      <p>The AP exam gives this unit 15–25% of its multiple-choice section. Its questions describe a person, a patient or a study and ask you to name the structure, process or chemical involved, explain a result, or read a graph or table.</p>`,
    cam: { target: [ST.neuron - 0.8, 2.2, 0], az: -8, el: 10, dist: 62 }, lit: 'spike', look: {}, scene: 'neuron',
    fig: 'A neuron fires',
  },
  {
    kicker: '1.1', title: 'Nature and nurture', sub: 'family, twin and adoption studies; heritability',
    body: `
      <p class="lede">Is a trait in the genes or in the upbringing? Almost always both, working together: genes set a range, and environment decides where in it a person lands.</p>
      <p><b>Behavior genetics</b> separates the two with people who share different amounts of each:</p>
      <ul>
        <li><b>Family studies</b>: does a trait run in families? It might, through genes or through a shared home, so families alone cannot tell them apart.</li>
        <li><b>Twin studies</b>: <b>identical (monozygotic)</b> twins come from one fertilized egg and share all their genes; <b>fraternal (dizygotic)</b> twins come from two eggs and share about half, like any siblings. If identical twins are more alike than fraternal twins raised in the same home, genes matter. Identical twins <b>raised apart</b> share genes but not a home.</li>
        <li><b>Adoption studies</b>: adopted children share a home with their adoptive family and genes with their biological one. Resembling the biological parents points to genes; resembling the adoptive family points to environment.</li>
      </ul>
      <p>The figure gives hypothetical correlations in the pattern these studies find: identical twins raised together ${K('mzT').r.toFixed(2)}, apart ${K('mzA').r.toFixed(2)}, fraternal twins ${K('dzT').r.toFixed(2)}, adoptive siblings ${K('adopt').r.toFixed(2)}. Genes show in the drop from identical to fraternal; the home shows in adoptive siblings being alike at all.</p>
      <p><b>Heritability</b> is the share of the <i>variation</i> in a trait <i>within a group</i> that is due to genes. It says nothing about one person, and nothing about differences <i>between</i> groups. It also depends on the environment: the more alike everyone’s surroundings, the more of what differs is left to genes. <b>Epigenetics</b> studies how experience switches genes on and off without changing them.</p>`,
    cam: { target: [ST.twins - 0.4, 1.0, 0], az: -6, el: 10, dist: 44 }, lit: 'kin', look: {}, scene: 'twins',
    fig: 'Genes shared, homes shared',
  },
  {
    kicker: '1.1', title: 'Evolution and its misuse', sub: 'natural selection, evolutionary psychology, eugenics',
    body: `
      <p class="lede">Why do people share so many tendencies: a taste for sweet and fatty food, wariness of snakes and heights, a strong bond to their children? Evolutionary psychology answers with natural selection.</p>
      <p><b>Natural selection</b> (Charles Darwin, <i>On the Origin of Species</i>, 1859): individuals vary; some variations are inherited; those that help an organism survive and reproduce in its environment are passed on more often, and spread through the generations.</p>
      <p>The figure runs a hypothetical case. A trait (red) makes its carriers twice as likely to leave offspring. It starts in ${pc(M.SELP[0])} of the population, ${M.SELN[0]} of every ${M.SEL.row}; after ${SEL_LAST} generations it is in ${pc(M.SELP[SEL_LAST])}, ${M.SELN[SEL_LAST]} of ${M.SEL.row}. Nothing chose it: carriers simply left more children.</p>
      <p><b>Evolutionary psychology</b> asks which behaviors and mental processes were selected because they helped our ancestors. Its explanations work best for traits nearly everyone shares, and must be tested, not just told as stories after the fact.</p>
      <p><b>Eugenics</b> is the example of heredity misused. Francis Galton coined the word in 1883 for improving a population by controlling who reproduces. In the early 1900s many US states passed forced-sterilization laws, upheld by the Supreme Court in <i>Buck v. Bell</i> (1927), and Nazi Germany used eugenics to justify sterilization and murder. It rested on bad science: it ignored the environment, treated traits as fixed, and confused differences within a group with differences between groups.</p>`,
    cam: { target: [ST.select, 2.4, 0], az: -4, el: 22, dist: 54 }, lit: 'trait', look: {}, scene: 'select',
    fig: 'A trait spreads by selection',
  },
  {
    kicker: '1.2', title: 'The nervous system', sub: 'central and peripheral; somatic and autonomic',
    body: `
      <p class="lede">The nervous system is the body’s fast communication network, and it divides into parts by where they are and what they control.</p>
      <ul>
        <li>The <b>central nervous system (CNS)</b>: the brain and the spinal cord. The spinal cord carries messages between body and brain and runs simple reflexes on its own.</li>
        <li>The <b>peripheral nervous system (PNS)</b>: every nerve outside the brain and spinal cord, linking them to the rest of the body. A nerve is a bundle of axons.</li>
      </ul>
      <p>The peripheral system has two parts:</p>
      <ul>
        <li><b>Somatic nervous system</b>: voluntary control of the skeletal muscles, and the sensory input from the skin, muscles and senses. Raising your hand to answer is somatic.</li>
        <li><b>Autonomic nervous system</b>: automatic control of glands and internal organs (heartbeat, digestion, breathing rate). It has two divisions, <b>sympathetic</b> and <b>parasympathetic</b>, on the next page.</li>
      </ul>
      <p>The figure traces one path at a time from the whole system down to a division. On the exam, sort the example: a reflex in the knee (the spinal cord, CNS); typing a text (somatic); a racing heart before a speech (autonomic, sympathetic).</p>`,
    cam: { target: [ST.tree, 4.4, 0], az: -4, el: 8, dist: 74 }, lit: 'path', look: {}, scene: 'tree',
    fig: 'The divisions of the nervous system',
  },
  {
    kicker: '1.2', title: 'Fight or flight, rest and digest', sub: 'the sympathetic and parasympathetic divisions',
    body: `
      <p class="lede">The autonomic nervous system has two divisions that pull in opposite directions, keeping the body’s internal state in balance (homeostasis).</p>
      ${tbl(['', 'sympathetic: arouses', 'parasympathetic: calms'], [['heart rate', 'faster', 'slower'], ['breathing', 'faster', 'slower'], ['pupils', 'dilate', 'contract'], ['digestion', 'slows', 'resumes'], ['adrenal glands', 'release adrenaline', '—']])}
      <p>The <b>sympathetic</b> division prepares the body for action in an emergency: fight or flight. The <b>parasympathetic</b> division calms it afterward and conserves energy: rest and digest.</p>
      <p>The figure follows a hypothetical heart rate for ${M.HR.min} minutes. At rest it is ${M.HR.rest} beats a minute; a sudden alarm (a near miss in traffic) and the sympathetic division takes it to ${M.HR.alarm} within moments; then the parasympathetic division brings it back down to ${M.HR.rest} more slowly.</p>
      <p>Both divisions work all the time, in balance. Stress that keeps the sympathetic division engaged for weeks wears on the body; the stress unit returns to this.</p>`,
    cam: { target: [ST.heart - 0.4, 2.2, 0], az: -6, el: 8, dist: 56 }, lit: 'sympH', look: {}, scene: 'heart',
    fig: 'Heart rate through an alarm',
  },
  {
    kicker: '1.3', title: 'The neuron', sub: 'its parts, glial cells, and the reflex arc',
    body: `
      <p class="lede">A neuron is a cell specialized to carry messages. Its parts each do one job, and the message always runs one way: dendrites, cell body, axon, terminals.</p>
      <ul>
        <li><b>Dendrites</b> receive messages from other neurons.</li>
        <li>The <b>cell body (soma)</b> holds the nucleus, keeps the cell alive, and sums the incoming messages.</li>
        <li>The <b>axon</b> carries the action potential away from the cell body, sometimes over a meter.</li>
        <li>The <b>myelin sheath</b> is fatty insulation around many axons. Between its segments are gaps (nodes), and the signal jumps from node to node, so myelinated axons conduct far faster. In <b>multiple sclerosis</b> the immune system destroys myelin, slowing messages to muscles: weakness, numbness and loss of control.</li>
        <li>The <b>axon terminals</b> (terminal buttons) release the message to the next cell across the <b>synapse</b>.</li>
      </ul>
      <p><b>Glial cells</b> (glia) are the nervous system’s support cells: they provide structure, insulation (they make myelin), communication and waste transport.</p>
      <p>Neurons come in three working kinds. <b>Sensory neurons</b> (afferent) carry information from the body to the CNS; <b>motor neurons</b> (efferent) carry orders from the CNS to muscles and glands; <b>interneurons</b>, inside the brain and spinal cord, connect the two. Touch a hot stove and a <b>reflex arc</b> runs sensory neuron → interneuron in the spinal cord → motor neuron: your hand pulls back before the pain message reaches your brain.</p>`,
    cam: { target: [ST.neuron - 1.2, 4.8, 0], az: -10, el: 14, dist: 52 }, lit: 'myelin', look: {}, scene: 'neuron',
    fig: 'The parts of a neuron',
  },
  {
    kicker: '1.3', title: 'The action potential', sub: 'resting potential, threshold, all-or-nothing, refractory period',
    body: `
      <p class="lede">A neuron fires by letting charged atoms (ions) flow through its membrane. The action potential is a brief electrical reversal that travels the length of the axon.</p>
      <ul>
        <li><b>Resting potential</b>: at rest the inside of the axon is negative, about ${mv(M.AP.rest)}, because the membrane keeps positive sodium ions (Na⁺) mostly outside. It is polarized, ready to fire.</li>
        <li><b>Threshold</b>: incoming messages push the voltage up or down. If the excitatory ones outweigh the inhibitory ones enough to reach about ${mv(M.AP.thresh)} (blue), the neuron fires.</li>
        <li><b>Depolarization</b>: sodium channels open, Na⁺ rushes in, and the inside swings to about ${mv(M.AP.peak)}. Next door the same happens, and the next: the spike moves down the axon.</li>
        <li><b>Repolarization</b>: potassium ions (K⁺) flow out and the voltage falls back, briefly below rest. During the <b>refractory period</b> the neuron cannot fire again; it must reset.</li>
      </ul>
      <p>In the figure the spike passes the electrode at ${M.T.peak} ms, rises in ${M.T.peak - M.T.cross} ms and falls in ${M.T.low - M.T.peak}; by ${M.T.rest} ms the membrane is back at rest.</p>
      <p>Firing is <b>all-or-nothing</b>: a neuron fires completely or not at all, and every action potential is the same size. A stronger stimulus does not make a bigger spike. It makes the neuron fire more often, and makes more neurons fire.</p>`,
    cam: { target: [ST.neuron, 0.8, 0], az: -4, el: 6, dist: 46 }, lit: 'trace', look: {}, scene: 'neuron',
    fig: 'The voltage at the electrode',
  },
  {
    kicker: '1.3', title: 'The synapse and neurotransmitters', sub: 'release, binding, reuptake; excitatory and inhibitory',
    body: `
      <p class="lede">Neurons do not touch. The action potential stops at the terminal, and a chemical carries the message across the gap.</p>
      <p>The figure runs it in order. The action potential reaches the axon terminal; sacs called <b>vesicles</b> release <b>neurotransmitter</b> molecules (red) into the <b>synaptic gap</b> (cleft); they bind to <b>receptor sites</b> (blue) on the receiving neuron, each shaped for one neurotransmitter like a lock for a key. The binding is <b>excitatory</b> (makes the next neuron more likely to fire) or <b>inhibitory</b> (less likely). Then the sending neuron takes the leftovers back: <b>reuptake</b>.</p>
      ${tbl(['neurotransmitter', 'does', 'when it goes wrong'], M.NT.map(n => [n.name, n.does, n.note]))}
      <p>In <b>myasthenia gravis</b> the immune system attacks acetylcholine receptors where nerves meet muscles, so muscles weaken. Exam questions describe symptoms and ask which neurotransmitter is involved: tremors and trouble starting movements, dopamine; a pain-killing ‘runner’s high’, endorphins.</p>`,
    cam: { target: [ST.synapse - 0.3, 4.6, 0], az: -6, el: 8, dist: 44 }, lit: 'nt', look: {}, scene: 'synapse',
    fig: 'Across the synapse',
  },
  {
    kicker: '1.3', title: 'Psychoactive drugs', sub: 'agonists, antagonists, reuptake inhibitors; tolerance and withdrawal',
    body: `
      <p class="lede">Psychoactive drugs change perception, mood or behavior by changing what happens at the synapse.</p>
      <ul>
        <li>An <b>agonist</b> mimics a neurotransmitter: it binds and the receptor fires (or it increases the transmitter’s release). Morphine and other opioids are agonists at the receptors for endorphins.</li>
        <li>An <b>antagonist</b> binds without firing and blocks the receptor. Curare, a poison, blocks acetylcholine receptors and paralyzes; naloxone blocks opioid receptors and reverses an overdose.</li>
        <li>A <b>reuptake inhibitor</b> blocks reuptake, so the transmitter stays in the gap and keeps acting. SSRI antidepressants such as fluoxetine (Prozac) block the reuptake of serotonin; cocaine blocks the reuptake of dopamine.</li>
      </ul>
      ${tbl(['class', 'examples', 'effect'], M.CLASSES.map(c => [c.name, c.ex, c.does]))}
      <p>With repeated use the brain adapts. <b>Tolerance</b>: the same dose has less effect, so the user needs more. <b>Withdrawal</b>: discomfort and distress when use stops. <b>Addiction</b> (substance use disorder): compulsive craving and use despite harm. Alcohol, a depressant, lowers inhibitions and slows reactions and judgment.</p>`,
    cam: { target: [ST.drugs, 2.8, 0], az: -4, el: 10, dist: 72 }, lit: 'danta', look: {}, scene: 'drugs',
    fig: 'Mimic, block, keep',
  },
  {
    kicker: '1.3', title: 'The endocrine system', sub: 'glands and hormones',
    body: `
      <p class="lede">A second, slower communication system: glands release <b>hormones</b>, chemical messengers that travel in the bloodstream to every part of the body.</p>
      <p>The figure compares the two. A nerve signal (blue) crosses in milliseconds to one target; a hormone (red) creeps round the blood for seconds to minutes and reaches everything, but its effect lasts longer. Some chemicals are both: norepinephrine is a neurotransmitter and, from the adrenal glands, a hormone.</p>
      ${tbl(['gland', 'hormone', 'effect'], M.GLANDS.map(g => [g.name, g.hormone, g.does]))}
      <p>The <b>hypothalamus</b>, in the brain, controls the <b>pituitary gland</b>, which in turn directs the other glands: the brain–endocrine link. In an emergency the sympathetic nervous system tells the adrenal glands to release adrenaline, which keeps the body aroused after the danger has passed.</p>
      <p>Hunger is a balance of two hormones: <b>ghrelin</b>, from an empty stomach, says eat; <b>leptin</b>, from fat cells, says the body has enough. Melatonin and the daily rhythm return in topic 1.5.</p>`,
    cam: { target: [ST.hormones, 3.8, 0], az: -4, el: 8, dist: 54 }, lit: 'hormone', look: {}, scene: 'hormones',
    fig: 'Blood is slow; nerves are fast',
  },
  {
    kicker: '1.4', title: 'Inside the brain', sub: 'the brainstem, cerebellum and limbic system',
    body: `
      <p class="lede">The brain is built in layers. The oldest parts, deep inside, keep you alive; the newest, the cortex, wraps around them. The figure lifts the cortex away.</p>
      <ul>
        <li>The <b>brainstem</b>, where the spinal cord enters the skull. Its <b>medulla</b> controls heartbeat and breathing; the <b>pons</b> helps coordinate movement and sleep. The <b>reticular activating system</b>, a network running through it, controls arousal: damage to it can cause a coma.</li>
        <li>The <b>cerebellum</b> (‘little brain’) at the back: balance, coordination and timing, and memories of skills. Alcohol impairs it, which is why a sobriety test asks for a straight walk.</li>
        <li>The <b>thalamus</b>, the sensory switchboard: it relays every sense except smell to the cortex.</li>
        <li>The <b>limbic system</b>: the <b>hypothalamus</b> (hunger, thirst, body temperature, sexual behavior; it controls the pituitary gland); the <b>amygdala</b> (emotion, especially fear and aggression); the <b>hippocampus</b> (forming new explicit memories: after surgery in 1953 removed much of both hippocampi, the patient H.M. could no longer form them).</li>
        <li>The <b>reward center</b>: dopamine pathways, including the nucleus accumbens, that make eating, sex and social reward pleasurable. Addictive drugs take them over.</li>
      </ul>`,
    cam: { target: [ST.brain + 0.3, 2.4, 0], az: -6, el: 6, dist: 46 }, lit: 'limbic', look: { cut: 1 }, scene: 'brain',
    fig: 'Under the cortex',
  },
  {
    kicker: '1.4', title: 'The cerebral cortex', sub: 'the four lobes, and how we study the brain',
    body: `
      <p class="lede">The cerebral cortex is the thin, wrinkled outer layer of the two hemispheres: thinking, planning, language and perception. Each hemisphere has four lobes.</p>
      <ul>
        <li><b>Frontal lobe</b>, just behind the forehead: higher-order thinking and <b>executive functioning</b>, especially in the <b>prefrontal cortex</b>, which plans, judges, controls impulses and holds personality. At its rear the <b>motor cortex</b> controls voluntary movement.</li>
        <li><b>Parietal lobe</b>: at its front the <b>somatosensory cortex</b> registers touch and body position; behind it, space and numbers.</li>
        <li><b>Occipital lobe</b>, at the back: vision.</li>
        <li><b>Temporal lobe</b>, above the ears: hearing, and understanding language.</li>
      </ul>
      <p>On the motor and somatosensory strips, the parts of the body that are most sensitive or most precisely controlled (lips, tongue, fingers) get the most cortex. Most of the cortex is <b>association areas</b>, linking senses, memory and plans. Two language areas sit, in most people, in the left hemisphere: <b>Broca’s area</b> (frontal) produces speech, and damage leaves halting, effortful speech; <b>Wernicke’s area</b> (temporal) understands it, and damage leaves fluent speech with little meaning. A language disorder from brain damage like these is an <b>aphasia</b>.</p>
      <p><b>How we know.</b> <b>Case studies</b>: Phineas Gage survived an iron rod through his frontal lobe in ${M.CASES.gage}, and friends said his personality changed; Paul Broca (${M.CASES.broca}) and Carl Wernicke (${M.CASES.wernicke}) studied patients who had lost speech. <b>Lesioning</b>: removing or destroying tissue, in animals. The <b>EEG</b> records electrical activity from the scalp: excellent timing, poor location. <b>fMRI</b> tracks blood flow to active areas: good location, slower. PET and plain MRI or CT scans add function and structure.</p>`,
    cam: { target: [ST.brain, 3, 0], az: -8, el: 8, dist: 46 }, lit: 'cortex', look: { cut: 0 }, scene: 'brain',
    fig: 'The lobes of the cortex',
  },
  {
    kicker: '1.4', title: 'Two hemispheres, one brain', sub: 'split-brain research, lateralization and plasticity',
    body: `
      <p class="lede">The two hemispheres look alike, and each controls and senses the opposite side of the body: the right hemisphere moves the left hand. They share their work through the <b>corpus callosum</b>, a thick band of axons between them.</p>
      <p>To stop severe epilepsy spreading, surgeons have cut the corpus callosum. Roger Sperry and Michael Gazzaniga tested these <b>split-brain</b> patients (Sperry shared the Nobel Prize in ${M.CASES.sperry}). The trick is the eye’s wiring: whatever is in the <b>left visual field</b> goes to the <b>right hemisphere</b>, from both eyes.</p>
      <p>The figure flashes a ${M.WORD} to the left of where the person is looking. With the corpus callosum intact, the image crosses to the left hemisphere, where language usually lives, and the person says ‘${M.WORD}’. With it cut, the right hemisphere has the image but cannot speak: the person says they saw nothing, yet the left hand, which the right hemisphere controls, picks the ${M.WORD} out of a pile.</p>
      <p>This is <b>hemispheric specialization</b> (lateralization): in most people the left hemisphere leads in language and the right in spatial tasks and recognizing faces. In an intact brain, though, both work on almost everything; ‘left-brained’ and ‘right-brained’ people are a myth.</p>
      <p><b>Neuroplasticity</b>: the brain changes with experience and after injury. Children who lose a whole hemisphere to surgery can recover much of what it did; learning strengthens the connections that are used; in people blind from birth, the visual cortex is put to work for touch and hearing.</p>`,
    cam: { target: [ST.split - 1.4, 0.8, -2.4], az: 0, el: 58, dist: 46 }, lit: 'callosumS', look: {}, scene: 'split',
    fig: 'The split brain',
  },
  {
    kicker: '1.5', title: 'Consciousness and the daily rhythm', sub: 'circadian rhythm, the suprachiasmatic nucleus, melatonin',
    body: `
      <p class="lede"><b>Consciousness</b> is our awareness of ourselves and our surroundings. It shifts through the day, and sleep is its biggest change.</p>
      <p>The body runs on a <b>circadian rhythm</b>, a biological clock of roughly 24 hours that cycles alertness, body temperature and hormones. Its master clock is the <b>suprachiasmatic nucleus (SCN)</b>, in the hypothalamus. The SCN reads light through the eyes; in darkness it signals the <b>pineal gland</b> to release <b>melatonin</b>, which makes us sleepy, and morning light shuts it off.</p>
      <p>The figure draws the pattern (illustrative curves): melatonin (blue) rises in the evening and peaks in the small hours; alertness (red) is lowest before dawn, dips after lunch, and peaks in the late afternoon and evening.</p>
      <p>When the clock and the day disagree, we suffer. <b>Jet lag</b> and <b>shift work</b> put sleep at the wrong point of the rhythm; bright screens late at night delay melatonin and push sleep later. Teenagers’ rhythms run later than adults’, which is why early school start times are hard on them.</p>`,
    cam: { target: [ST.circadian, 2.2, 0], az: -4, el: 6, dist: 46 }, lit: 'alert', look: {}, scene: 'circadian',
    fig: 'A day’s rhythm',
  },
  {
    kicker: '1.5', title: 'The stages of sleep', sub: 'NREM 1, 2 and 3, and REM',
    body: `
      <p class="lede">An EEG shows that sleep is not one state but a cycle of stages, repeated about every 90 minutes through the night.</p>
      ${tbl(['stage', 'EEG', 'what happens'], [['awake, relaxed', 'alpha waves', 'calm, eyes closed'], ['NREM 1', 'theta waves', 'light sleep; hypnagogic sensations such as falling'], ['NREM 2', 'sleep spindles, K-complexes', 'clearly asleep; the most time of any stage'], ['NREM 3', 'delta waves', 'deep sleep: hard to wake; growth hormone released'], ['REM', 'fast, waking-like waves', 'rapid eye movements; vivid dreams; muscles paralyzed']])}
      <p>REM is called <b>paradoxical sleep</b>: the brain is as active as when awake and heart rate and breathing quicken, but the body’s muscles are relaxed to the point of paralysis, so dreams are not acted out.</p>
      <p>The figure’s idealized night shows the pattern. Deep NREM 3 sleep comes in the first cycles and fades; REM periods (red) grow longer toward morning, from ${remMin[0]} minutes in the first cycle to ${remMin[remMin.length - 1]} in the last. Of the ${M.SLEEP_H.toFixed(2).replace(/0$/, '')} hours asleep, REM is ${pc(M.SHARE.REM)}, NREM 2 ${pc(M.SHARE.N2)} and NREM 3 ${pc(M.SHARE.N3)}.</p>`,
    cam: { target: [ST.hypno - 0.6, 2.2, 0], az: -4, el: 6, dist: 54 }, lit: 'eeg', look: {}, scene: 'hypno',
    fig: 'A night’s sleep',
  },
  {
    kicker: '1.5', title: 'Why we sleep, why we dream', sub: 'theories of sleep and dreams; sleep disorders',
    body: `
      <p class="lede">We spend about a third of life asleep. The theories explain what it is for, and what goes wrong.</p>
      <p><b>Why sleep.</b> <b>Restoration</b>: sleep lets the body and brain repair and recover. <b>Memory consolidation</b>: sleep, especially deep and REM sleep, strengthens what was learned that day. Deep sleep also releases growth hormone. Go without sleep and attention, mood, memory and immunity all suffer; deprive someone of REM and they show <b>REM rebound</b>, more REM than usual on the next nights.</p>
      <p><b>Why dream.</b> The <b>activation-synthesis theory</b> (Hobson and McCarley): in REM the brainstem sends random neural activity upward and the cortex weaves it into a story. The <b>consolidation theory</b>: dreams are part of the brain sorting and storing the day’s memories.</p>
      ${tbl(['disorder', 'what happens'], [['Insomnia', 'persistent trouble falling or staying asleep'], ['Narcolepsy', 'sudden attacks of sleep, often dropping straight into REM'], ['Sleep apnea', 'breathing stops again and again; the sleeper wakes briefly without knowing it'], ['REM sleep behavior disorder', 'REM paralysis fails, and the sleeper acts out dreams'], ['Somnambulism (sleepwalking)', 'walking in NREM 3 deep sleep; most common in children']])}
      <p>Sleep disruptions hurt physical and cognitive performance the next day; treating sleep disorders and keeping a regular sleep schedule improve waking performance and well-being. On the exam, the stage tells you the disorder: acting out a dream points to REM; sleepwalking and night terrors to deep NREM 3.</p>`,
    cam: { target: [ST.hypno - 3.2, 2.0, 0], az: -4, el: 6, dist: 44 }, lit: 'rem', look: {}, scene: 'hypno',
    fig: 'REM grows toward morning',
  },
  {
    kicker: '1.6', title: 'Sensation and thresholds', sub: 'absolute threshold, signal detection, Weber’s law, adaptation',
    body: `
      <p class="lede"><b>Sensation</b> is how the sense organs detect energy from the world and turn it into neural signals: <b>transduction</b>. <b>Perception</b>, in the next chapter, is how the brain organizes and interprets them.</p>
      <p>The <b>absolute threshold</b> is the weakest stimulus a person detects 50% of the time. In the figure (hypothetical data) detection rises with intensity, and the threshold is where the curve crosses half. A stimulus below it is <b>subliminal</b>.</p>
      <p><b>Signal detection theory</b>: whether we notice a faint stimulus depends on its strength and on us: expectation, motivation, fatigue. A radiologist told to look for a tumor reports more, true and false.</p>
      ${tbl(['', 'says yes', 'says no'], M.SDT)}
      <p>The <b>difference threshold</b> (just-noticeable difference, JND) is the smallest change detected half the time. <b>Weber’s law</b>: it is a constant proportion of the original stimulus, not a constant amount. With a hypothetical Weber fraction of ${100 * M.WEBER.k}% for weight, someone holding 100 g notices a change of ${M.jnd(100)} g; holding 400 g, it takes ${M.jnd(400)} g.</p>
      <p><b>Sensory adaptation</b>: sensitivity falls to an unchanging stimulus (you stop smelling your own house). <b>Sensory interaction</b>: one sense affects another (smell shapes taste). In <b>synesthesia</b>, one sense triggers another: hearing a note and seeing a color.</p>`,
    cam: { target: [ST.thresh - 0.4, 2.2, 0], az: -4, el: 6, dist: 56 }, lit: 'absolute', look: {}, scene: 'thresh',
    fig: 'Thresholds',
  },
  {
    kicker: '1.6', title: 'Vision', sub: 'the eye, rods and cones, and two theories of color',
    body: `
      <p class="lede">Light enters through the <b>cornea</b>, passes the <b>pupil</b> (its size set by the <b>iris</b>), and is focused by the <b>lens</b>, which changes shape for near and far (accommodation), onto the <b>retina</b> at the back. The image there is upside down; the brain sets it right. If the eye focuses the image in front of the retina, distant things blur (<b>nearsightedness</b>); if behind it, near things blur (<b>farsightedness</b>).</p>
      <p>In the retina two kinds of receptor do the transduction. <b>Rods</b> see in dim light and in black and white, detecting shapes and movement but not color, and fill the periphery; they do much of the work as the eyes adjust to the dark (<b>dark adaptation</b>). <b>Cones</b> see color and fine detail in bright light, and are packed into the <b>fovea</b>, the center of focus. There are about ${M.RODS_PER_CONE} rods for every cone. Their signals pass through bipolar and ganglion cells to the <b>optic nerve</b>, which leaves the eye at the <b>blind spot</b>, where there are no receptors (the brain fills in the gap, so we rarely notice it), and runs through the thalamus to the visual cortex in the occipital lobe.</p>
      <p>Two theories of color are both right, at different stages:</p>
      <ul>
        <li><b>Trichromatic theory</b> (Young and Helmholtz): three kinds of cone, most sensitive to short, medium and long wavelengths (peaks near ${M.CONES.map(c => c.peak).join(', ')} nm in the figure). Every color is a ratio of their three responses.</li>
        <li><b>Opponent-process theory</b> (Hering): later in the pathway, ganglion cells in the retina work in opposing pairs, red–green, blue–yellow, black–white. Stare at red, fatigue that side, and a white wall shows a green <b>afterimage</b>.</li>
      </ul>
      <p><b>Color vision deficiency</b> comes from damage or irregularities in one or more kinds of cone or ganglion cell, most often red–green, and is more common in males. Most people with it see with two kinds of cone (<b>dichromatism</b>); very rarely, with one or none (<b>monochromatism</b>), the world is seen in shades of gray. Damage beyond the eye has odd effects: in <b>prosopagnosia</b> a person cannot recognize faces; in <b>blindsight</b> a person responds to things in a blind area they say they cannot see.</p>`,
    cam: { target: [ST.eye - 1.0, 2.4, 0], az: -4, el: 6, dist: 58 }, lit: 'retina', look: {}, scene: 'eye',
    fig: 'The eye, and three cones',
  },
  {
    kicker: '1.6', title: 'Hearing', sub: 'the ear, place and frequency theories, hearing loss',
    body: `
      <p class="lede">Sound is waves of pressure. Their <b>amplitude</b> is heard as loudness (measured in decibels) and their <b>frequency</b> as pitch (in hertz); people hear from about ${M.HEAR[0]} to ${M.HEAR[1].toLocaleString('en-US')} Hz.</p>
      <p>The outer ear funnels sound to the <b>eardrum</b>, which vibrates; three tiny bones in the middle ear (the hammer, anvil and stirrup) pass the vibration to the oval window of the <b>cochlea</b>, a snail-shaped, fluid-filled tube. Waves in the fluid ripple the <b>basilar membrane</b>, bending the <b>hair cells</b> on it, which transduce the motion into signals in the auditory nerve, relayed by the thalamus to the auditory cortex in the temporal lobe.</p>
      <p>How do we hear pitch?</p>
      <ul>
        <li><b>Place theory</b>: each frequency makes the membrane vibrate most at its own place. The figure unrolls the cochlea: ${M.TONES[0].toLocaleString('en-US')} Hz peaks ${tone(M.TONES[0])} of the way from the apex, ${M.TONES[2]} Hz only ${tone(M.TONES[2])}. It explains high pitches best.</li>
        <li><b>Frequency theory</b>: the auditory nerve fires at the same rate as the sound wave. It explains low pitches; a single neuron cannot fire more than about 1,000 times a second.</li>
        <li><b>Volley principle</b>: groups of neurons take turns, so together they fire faster than any one.</li>
      </ul>
      <p><b>Conduction hearing loss</b>: damage to the mechanical path, the eardrum or the middle-ear bones; a hearing aid that amplifies helps. <b>Sensorineural hearing loss</b>: damage to the hair cells or the auditory nerve, from loud noise or age; a cochlear implant can bypass the hair cells. We locate sounds because one ear hears them slightly sooner and louder than the other.</p>`,
    cam: { target: [ST.cochlea - 1.4, 2.2, 0], az: -4, el: 12, dist: 60 }, lit: 'basilar', look: {}, scene: 'cochlea',
    fig: 'Each pitch has its place',
  },
  {
    kicker: '1.6', title: 'The chemical and body senses', sub: 'smell, taste, touch and pain; balance and body position',
    body: `
      <p class="lede">The other senses detect chemicals, pressure and the body’s own position, and like vision and hearing each turns its stimulus into neural signals.</p>
      <ul>
        <li><b>Smell (olfaction)</b>: molecules in the air bind receptors in the nose, which signal the olfactory bulb. Smell is the one sense that does not pass through the thalamus first, and it links closely to emotion and memory. <b>Pheromones</b> are chemical messages from other members of the same species, picked up by the olfactory system.</li>
        <li><b>Taste (gustation)</b>: taste buds detect sweet, sour, salty, bitter, umami (savory) and <b>oleogustus</b> (fat). People with many taste receptors on the tongue taste more intensely: <b>supertasters</b>, then medium tasters and nontasters. What we call flavor is taste and smell together, a sensory interaction: hold your nose and an apple and an onion taste alike.</li>
        <li><b>Touch</b>: receptors in the skin for pressure, warmth, cold and pain. ‘Hot’ is felt when warm and cold receptors are activated at once.</li>
        <li>The <b>vestibular sense</b>: balance, from the semicircular canals and vestibular sacs in the inner ear. <b>Kinesthesis</b>: the position and movement of body parts, from receptors in muscles, tendons and joints; it lets you move in coordinated ways without watching your limbs.</li>
      </ul>
      <p><b>Pain</b> warns of damage, but how much hurts depends on more than the injury. The <b>gate-control theory</b> (Melzack and Wall, 1965): a ‘gate’ in the spinal cord lets pain signals from small fibers through to the brain, and activity in large fibers, such as rubbing the spot, closes it. The brain can close it too, through distraction and endorphins. The figure opens the gate, then rubs the skin and closes it.</p>
      <p>Pain can even come from a limb that is gone: <b>phantom limb</b> sensations arise because the brain still has the limb’s map and misreads activity in it.</p>`,
    cam: { target: [ST.gate - 4, 3.6, 0], az: -4, el: 8, dist: 44 }, lit: 'gate', look: {}, scene: 'gate',
    fig: 'The pain gate',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const tms = s => Math.min(Math.max(M.tmsAt(M.U(s, 'neuron')), 0), M.T.span);
const kin = k => [['genes shared', pc(K(k).genes)], ['home', K(k).home ? 'shared' : 'separate'], ['r', K(k).r.toFixed(2)]];
const leafOf = s => M.LEAVES[M.cycle(s, 'tree', M.LEAVES.length).k];
const hrU = s => M.U(s, 'heart');
const gland = s => M.GLANDS[M.cycle(s, 'hormones', M.GLANDS.length).k];
const inner = s => M.INNER[M.cycle(s, 'brainIn', M.INNER.length).k];
const lobe = s => M.CORTEX[M.cycle(s, 'brainCx', M.CORTEX.length).k];
const night = s => M.nightH(M.U(s, 'hypno'));
const hour = s => M.hourAt(M.U(s, 'circadian'));
const node = k => ({ text: `${M.NS[k].name}${M.NS[k].text ? `: ${M.NS[k].text}.` : ': the brain, the spinal cord and every nerve.'}`, facts: s => [['now tracing', M.pathTo(leafOf(s)).map(n => M.NS[n].name).join(' → ')]] });
export const PLATES = {
  dendrites: { text: 'Dendrites: the branching fibers that receive messages from other neurons and carry them toward the cell body.', facts: () => [['direction', 'toward the cell body']] },
  soma: { text: 'The cell body (soma): the nucleus and the cell’s machinery. Excitatory and inhibitory messages are summed here; if they reach threshold, the axon fires.', facts: s => [['membrane', `${Math.round(M.vAt(tms(s)))} mV`.replace('-', '−')]] },
  axon: { text: 'The axon: one long fiber carrying the action potential away from the cell body to the terminals.', facts: () => [['direction', 'away from the cell body']] },
  myelin: { text: 'The myelin sheath: segments of fatty insulation made by glial cells. The signal jumps the gaps between them (nodes), so it travels much faster. Multiple sclerosis destroys it.', facts: () => [['made by', 'glial cells'], ['lost in', 'multiple sclerosis']] },
  terminals: { text: 'Axon terminals (terminal buttons): they hold vesicles of neurotransmitter and release them into the synapse.', facts: () => [['passes the message', 'chemically, across the synapse']] },
  spike: { text: 'The action potential: a brief reversal of charge, all-or-nothing, that travels the axon without fading.', facts: s => { const f = M.spikeAt(M.tmsAt(M.U(s, 'neuron'))); return [['position', f > 0 && f < 1 ? `${pc(f)} of the way down the axon` : 'not on the axon now'], ['peak', mv(M.AP.peak)]]; } },
  inputs: { text: 'Messages from other neurons arriving at the dendrites; together they push the cell toward threshold.', facts: () => [['kinds', 'excitatory and inhibitory']] },
  electrode: { text: 'A recording electrode on the axon: it measures the voltage across the membrane at one spot, which the trace below plots.', facts: s => [['now', `${Math.round(M.vAt(tms(s)))} mV`.replace('-', '−')]] },
  trace: { text: 'The voltage at the electrode over eight milliseconds: rest, a climb to threshold, the spike, the fall below rest, the return.', facts: s => [['time', `${tms(s).toFixed(1)} ms`], ['voltage', `${Math.round(M.vAt(tms(s)))} mV`.replace('-', '−')], ['phase', M.phaseAt(tms(s))]] },
  threshold: { text: 'The threshold: the voltage at which sodium channels open and the neuron fires.', facts: () => [['threshold', mv(M.AP.thresh)], ['rest', mv(M.AP.rest)]] },
  kin: { text: 'How alike pairs are on a trait (hypothetical correlations): the more genes shared, the more alike; a shared home adds a little.', facts: () => M.KIN.map(k => [k.name, k.r.toFixed(2)]) },
  homes: { text: 'Blue: the home. One mat is a shared environment; two are separate ones (twins adopted into different families).', facts: () => [['raised apart', 'identical twins only']] },
  pairs: { text: 'The pairs compared. Identical twins (red) share all their genes; fraternal twins and siblings about half; adoptive siblings none.', facts: () => [['identical', '100% of genes'], ['fraternal, siblings', 'about 50%'], ['adoptive', '0%']] },
  generations: { text: 'Six generations of a population, oldest in front (a hypothetical illustration).', facts: () => M.SELP.map((p, g) => [`generation ${g}`, `${M.SELN[g]} of ${M.SEL.row} (${pc(p)})`]) },
  trait: { text: 'Carriers of an inherited trait that doubles their chance of leaving offspring. Selection, not intention, spreads it.', facts: s => { const k = Math.max(M.selShown(M.U(s, 'select')), 1); return [['generation', `${k - 1}`], ['carriers', `${M.SELN[k - 1]} of ${M.SEL.row}`]]; } },
  others: { text: 'Individuals without the trait: their share falls as carriers out-reproduce them.', facts: () => [['generation 0', `${M.SEL.row - M.SELN[0]} of ${M.SEL.row}`], [`generation ${SEL_LAST}`, `${M.SEL.row - M.SELN[SEL_LAST]} of ${M.SEL.row}`]] },
  ns: node('ns'), cns: node('cns'), pns: node('pns'), brain: node('brain'), cord: node('cord'), somatic: node('somatic'), auto: node('auto'), symp: node('symp'), para: node('para'),
  path: { text: 'A path from the whole nervous system down to one division.', facts: s => [['to', M.NS[leafOf(s)].name], ['does', M.NS[leafOf(s)].text]] },
  hrtrace: { text: 'Heart rate over ten minutes (hypothetical): rest, an alarm, and the calm after.', facts: s => [['now', `${Math.round(M.hrAt(hrU(s)))} beats per minute`], ['phase', M.hrPhase(hrU(s))]] },
  sympH: { text: 'The sympathetic division: speeds the heart and breathing, dilates the pupils, slows digestion, releases adrenaline.', facts: () => [['rate', `${M.HR.rest} → ${M.HR.alarm} beats per minute`]] },
  paraH: { text: 'The parasympathetic division: slows the heart, restarts digestion, conserves energy.', facts: () => [['rate', `${M.HR.alarm} → ${M.HR.rest} beats per minute`]] },
  heart: { text: 'The heart, beating at the rate on the graph. Both divisions reach it; which one leads sets the pace.', facts: s => [['rate', `${Math.round(M.hrAt(hrU(s)))} beats per minute`]] },
  pre: { text: 'The sending neuron’s axon terminal, with vesicles of neurotransmitter and a reuptake transporter.', facts: () => [['releases', 'neurotransmitter, from vesicles']] },
  spikeS: { text: 'The action potential arriving: it triggers the vesicles to release their contents.', facts: () => [['triggers', 'release']] },
  post: { text: 'The receiving neuron: its dendrite carries the receptor sites.', facts: () => [['response', 'excited or inhibited']] },
  receptors: { text: 'Receptor sites: each fits one neurotransmitter, like a lock and a key. Binding opens channels in the receiving cell.', facts: s => [['now', M.synStep(M.U(s, 'synapse'))]] },
  nt: { text: 'Neurotransmitter molecules: released, bound, then taken back by reuptake.', facts: s => [['now', M.synStep(M.U(s, 'synapse'))]] },
  dnt: { text: 'The brain’s own neurotransmitter binds and the receptor fires; then it leaves the receptor.', facts: () => [['result', 'a normal signal']] },
  dago: { text: 'An agonist: a drug shaped enough like the neurotransmitter to bind and fire the receptor.', facts: () => [['example', 'morphine at endorphin receptors'], ['result', 'the signal, without the transmitter']] },
  danta: { text: 'An antagonist: a drug that fills the receptor without firing it, so the neurotransmitter cannot bind.', facts: () => [['examples', 'curare (acetylcholine); naloxone (opioids)'], ['result', 'no signal']] },
  drui: { text: 'A reuptake inhibitor: it plugs the transporter, so the neurotransmitter stays in the gap and keeps binding.', facts: () => [['examples', 'SSRIs (serotonin); cocaine (dopamine)'], ['result', 'a longer, stronger signal']] },
  blood: { text: 'The bloodstream: hormones reach every tissue through it, slowly.', facts: () => [['speed', 'seconds to minutes'], ['reach', 'the whole body']] },
  glands: { text: 'Endocrine glands release hormones into the blood. The one lit is releasing now.', facts: s => [['now', `${gland(s).name}: ${gland(s).hormone}`], ['effect', gland(s).does]] },
  hormone: { text: 'A hormone on its way round the body.', facts: s => [['hormone', gland(s).hormone], ['from', gland(s).name]] },
  nerve: { text: 'A nerve, for comparison: its signal is fast and goes to one target.', facts: () => [['speed', 'milliseconds'], ['reach', 'one target']] },
  cortex: { text: 'The cerebral cortex: four lobes of a hemisphere, seen from the left side, front to the left.', facts: s => [['lit', lobe(s).name], ['does', lobe(s).does]] },
  strips: { text: 'The motor cortex (rear of the frontal lobe) and somatosensory cortex (front of the parietal lobe), either side of the central fissure. Each serves the opposite side of the body.', facts: () => [['motor cortex', 'voluntary movement'], ['somatosensory cortex', 'touch and body position']] },
  language: { text: 'Broca’s area (speaking) and Wernicke’s area (understanding), in the left hemisphere for most people.', facts: () => [['Broca’s aphasia', 'halting speech, understanding intact'], ['Wernicke’s aphasia', 'fluent speech, little meaning']] },
  brainstem: { text: 'The brainstem: the midbrain, the pons and the medulla, with the reticular activating system running through them.', facts: () => [['medulla', 'heartbeat, breathing'], ['reticular activating system', 'arousal']] },
  cerebellum: { text: 'The cerebellum: balance, coordination and timing, and memories of how to do things.', facts: () => [['impaired by', 'alcohol']] },
  limbic: { text: 'Under the cortex: the thalamus, the hypothalamus and pituitary, the amygdala, the hippocampus and the reward center.', facts: s => [['lit', inner(s).name], ['does', inner(s).does]] },
  callosum: { text: 'The corpus callosum: millions of axons joining the two hemispheres.', facts: () => [['cut in', 'split-brain surgery']] },
  hemis: { text: 'Left and right hemispheres, from above. Each senses and moves the opposite side of the body.', facts: () => [['language', 'usually the left'], ['left visual field', 'goes to the right hemisphere']] },
  callosumS: { text: 'The corpus callosum: blue. Cut, the hemispheres can no longer share what each knows.', facts: s => [['now', M.splitU(M.U(s, 'split')).cut ? 'cut' : 'intact']] },
  eyes: { text: 'Both eyes send the left visual field to the right hemisphere, through the optic chiasm.', facts: () => [['crossing', 'at the optic chiasm']] },
  object: { text: `A ${M.WORD}, flashed in the left visual field.`, facts: () => [['seen by', 'the right hemisphere']] },
  hand: { text: 'The left hand, moved by the right hemisphere: it can pick out what the right hemisphere saw.', facts: () => [['controlled by', 'the right hemisphere']] },
  info: { text: 'The image on its way through the brain.', facts: s => { const p = M.splitU(M.U(s, 'split')); return [['corpus callosum', p.cut ? 'cut' : 'intact'], ['result', p.cut ? 'cannot name it; the left hand picks it' : 'names it']]; } },
  night: { text: 'Night: the dark hours, when the SCN signals the pineal gland to release melatonin.', facts: () => [['dark', `${M.clockStr(M.NIGHT[0])} to ${M.clockStr(M.NIGHT[1])}`]] },
  alert: { text: 'Alertness across a day (an illustrative curve): lowest before dawn, a dip after lunch, a peak in the evening.', facts: s => [['time', M.clockStr(hour(s))], ['alertness', pc(M.alertAt(hour(s)))]] },
  melatonin: { text: 'Melatonin, from the pineal gland: it rises in darkness and is shut off by morning light (an illustrative curve).', facts: s => [['time', M.clockStr(hour(s))], ['melatonin', pc(M.melAt(hour(s)))]] },
  hypnogram: { text: 'A hypnogram: the sleep stage through an idealized night, in cycles of about 90 minutes.', facts: s => [['hours asleep', night(s).toFixed(1)], ['stage', M.EEG[M.stageAt(night(s))].name]] },
  rem: { text: 'REM periods: each one longer than the last.', facts: () => remMin.map((m, i) => [`REM ${i + 1}`, `${m} min`]) },
  eeg: { text: 'One second of EEG in the stage the night is in.', facts: s => { const k = M.stageAt(night(s)); return [['stage', M.EEG[k].name], ['waves', M.EEG[k].wave]]; } },
  absolute: { text: 'Detection against intensity (hypothetical): the absolute threshold is where half of trials are detected.', facts: s => { const x = M.threshX(M.U(s, 'thresh')); return [['intensity', x.toFixed(1)], ['detected', `${Math.round(M.detect(x))}%`]]; } },
  weber: { text: `Weber’s law: the just-noticeable difference grows in proportion to the stimulus (a hypothetical ${100 * M.WEBER.k}% here).`, facts: s => { const w = M.weberW(M.U(s, 'thresh')); return [['holding', `${Math.round(w)} g`], ['notices', `${M.jnd(w).toFixed(1)} g`]]; } },
  eyeball: { text: 'The eye in cross-section: cornea and iris at the front, the white sclera around.', facts: () => [['light enters', 'cornea → pupil → lens → retina']] },
  lens: { text: 'The lens: it bends light to focus it on the retina, thickening for near things (accommodation).', facts: () => [['image', 'upside down and reversed']] },
  retina: { text: 'The retina: rods and cones transduce light into neural signals.', facts: () => [['rods', 'dim light, periphery, no color'], ['cones', 'color and detail, packed in the fovea'], ['ratio', `about ${M.RODS_PER_CONE} rods per cone`]] },
  opticnerve: { text: 'The optic nerve carries signals to the brain. Where it leaves there are no receptors: the blind spot.', facts: () => [['route', 'thalamus → occipital lobe']] },
  objectE: { text: 'An object in front of the eye.', facts: () => [['on the retina', 'upside down']] },
  image: { text: 'The light rays through the lens cross, and the image lands upside down on the retina.', facts: () => [['set right by', 'the brain']] },
  cones: { text: 'Sensitivity of the three cones (simplified curves). A wavelength is coded by the ratio of their responses: trichromatic theory.', facts: s => { const nm = M.nmAt(M.U(s, 'eye')); return [['wavelength', `${Math.round(nm)} nm`], ...M.CONES.map(c => [`${c.key} cones`, pc(M.coneAt(c, nm))])]; } },
  middle: { text: 'The eardrum and the three middle-ear bones (hammer, anvil, stirrup), carrying vibration to the oval window.', facts: () => [['damage here', 'conduction hearing loss']] },
  sound: { text: 'A sound wave arriving: frequency gives pitch, amplitude gives loudness.', facts: () => [['human range', `${M.HEAR[0]}–${M.HEAR[1].toLocaleString('en-US')} Hz`]] },
  cochlea: { text: 'The cochlea, uncoiled: a fluid-filled tube from the oval window (base) to its tip (apex).', facts: () => [['damage here', 'sensorineural hearing loss']] },
  basilar: { text: 'The basilar membrane, carrying the hair cells. Each frequency vibrates it most at one place: place theory.', facts: s => { const f = M.TONES[M.cycle(s, 'cochlea', M.TONES.length).k]; return [['tone', `${f.toLocaleString('en-US')} Hz`], ['peaks', `${tone(f)} of the way from apex to base`]]; } },
  spinal: { text: 'The spinal cord and the brain. Pain is felt when the signal gets through to the brain.', facts: () => [['gate', 'in the spinal cord']] },
  skin: { text: 'The skin, where the injury is.', facts: () => [['receptors', 'pressure, warmth, cold, pain']] },
  painfiber: { text: 'Small nerve fibers carrying pain signals.', facts: s => [['gate', M.gateU(M.U(s, 'gate')) < 0.5 ? 'open: getting through' : 'closed: held back']] },
  touchfiber: { text: 'Large nerve fibers carrying touch and pressure. Rubbing the spot activates them, and they close the gate.', facts: s => [['active', M.gateU(M.U(s, 'gate')) > 0.5 ? 'yes' : 'no']] },
  gate: { text: 'The gate in the spinal cord (Melzack and Wall, 1965): opened by small-fiber activity, closed by large-fiber activity and by the brain.', facts: s => [['now', M.gateU(M.U(s, 'gate')) < 0.5 ? 'open' : 'closed']] },
};
