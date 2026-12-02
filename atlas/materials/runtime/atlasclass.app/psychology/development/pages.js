// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; curves marked schematic or illustrative are said to be so.
import * as M from './model.js';
import { ST } from './world.js';

const P = M.PIAGET, PN = M.PRENATAL, L = M.LANG, S = M.SCHED;
const ages = p => p.to ? `${p.from}–${p.to}` : `${p.from} and up`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const walk = M.MOTOR.at(-1);

export const PAGES = [
  {
    kicker: 'Chapter 3', title: 'Development and learning', sub: 'how people change across the life span, and how experience changes behavior',
    body: `
      <p class="lede">A newborn cannot hold up its own head. Twenty years later the same person reasons about hypotheses, holds a job and keeps friendships. This chapter asks how that happens, and how experience shapes behavior at every age.</p>
      <p>The figure poses the field’s oldest question. Does a child develop the way a ramp rises, a little more each day (blue), or the way a staircase rises, in flat stretches and sudden jumps (red)? Watch the same child climb both.</p>
      <p>The first half of the chapter follows <b>development</b> across the life span: the methods researchers use, physical growth from conception to old age, gender, thinking, language and social and emotional life. The second half turns to <b>learning</b>: classical conditioning, operant conditioning, and learning by watching and by thinking.</p>
      <p>The AP exam gives this unit 15–25% of its weight. Expect scenarios you have not seen: name the stage, the attachment style, the conditioned stimulus or the schedule of reinforcement it shows, and spot the research design and its weakness.</p>`,
    cam: { target: [ST.stairs - 0.2, 0.6, 0], az: -8, el: 8, dist: 32 }, lit: 'stages', look: {}, scene: 'stairs',
    fig: 'A ramp or a staircase?',
  },
  {
    kicker: '3.1', title: 'Themes in developmental psychology', sub: 'nature and nurture, continuity and stages, stability and change',
    body: `
      <p class="lede"><b>Developmental psychology</b> studies physical, cognitive and social change across the whole life span, from conception to death. Three debates run through it.</p>
      <ul>
        <li><b>Nature and nurture.</b> How much do genes (nature) and experience (nurture) contribute? The modern answer is that they interact: genes set a range and experience works within it, and experience can even change how genes are expressed (epigenetics).</li>
        <li><b>Continuity and stages (discontinuity).</b> Is development a gradual, continuous process (the blue ramp), or a sequence of distinct stages, each qualitatively different from the one before (the red staircase)? Stage theorists such as Piaget and Erikson argue for steps; researchers who stress learning and experience see a smoother climb.</li>
        <li><b>Stability and change.</b> Do traits persist from infancy to old age, or do people change? Temperament shows real stability, while much of personality and social style changes, especially in adolescence and early adulthood.</li>
      </ul>
      <p>In the figure, the staircase’s steps are Piaget’s four stages at their usual ages: ${P.map(p => `${p.name.toLowerCase()} (${ages(p)})`).join(', ')}.</p>
      <p>Most researchers take a middle position on all three: development has stagelike shifts on a continuous base, built from nature and nurture together, with both stable and changing parts.</p>`,
    cam: { target: [ST.stairs - 0.2, 0.4, 0], az: 10, el: 6, dist: 31 }, lit: 'ramp', look: {}, scene: 'stairs',
    fig: 'Continuity and stages',
  },
  {
    kicker: '3.1', title: 'Methods: cross-sectional and longitudinal', sub: 'comparing ages at one time, or following one group over time',
    body: `
      <p class="lede">To learn how people change with age, researchers can compare people of different ages now, or follow the same people as they age.</p>
      <ul>
        <li>A <b>cross-sectional study</b> tests people of different ages at the same time (red: ages ${M.METH.ages.join(', ')}, all in ${M.METH.year}). It is fast and cheap. But each age group is also a different <b>birth cohort</b>, raised in a different era with different schooling, nutrition and technology, so a difference between ages may be a <b>cohort effect</b> rather than an effect of aging.</li>
        <li>A <b>longitudinal study</b> follows one group over time, testing the same people again and again (blue: one cohort, born ${M.METH.born}, tested in ${M.METH.tests.join(', ')}). It shows real change within individuals. But it takes years, it is expensive, and people drop out (<b>attrition</b>); those who remain may differ from those who leave.</li>
      </ul>
      <p>The two designs can disagree. Cross-sectional studies of intelligence once suggested a steep decline after early adulthood; longitudinal studies of the same abilities found a much later and smaller decline, because the older groups in the cross-sectional studies had had less schooling (page 3.4).</p>
      <p>Both are usually <b>correlational</b>: age cannot be randomly assigned, so neither design by itself shows that age causes a change.</p>`,
    cam: { target: [ST.methods - 0.6, 0.4, 0], az: -5, el: 5, dist: 31 }, lit: 'cross', look: {}, scene: 'methods',
    fig: 'One year, or one cohort',
  },
  {
    kicker: '3.2', title: 'Prenatal development and the newborn', sub: 'teratogens and timing; reflexes; the visual cliff',
    body: `
      <p class="lede">Development begins at conception, when a sperm fertilizes an egg. The figure runs the ${M.TERM} weeks to birth (about 40 weeks counted from the last menstrual period, as doctors count). What reaches the developing child, and when, can shape it for life.</p>
      <p><b>Teratogens</b> are agents, such as alcohol, nicotine, some medications and drugs, and some viruses, that can reach the developing child through the <b>placenta</b> and cause harm. Maternal illness, genetic mutations and hormones can also change the course of prenatal development.</p>
      <p>The damage depends on dose and on <b>timing</b>. Each organ has a critical period, the weeks in which it forms, and most major organs form between about weeks ${PN[1].from} and ${PN[1].to} after conception (red): exposure then is most likely to cause major structural defects. Later exposure mainly affects growth and function, especially of the brain, which keeps developing through pregnancy and after birth. Heavy drinking during pregnancy can cause <b>fetal alcohol syndrome</b>: a small head, distinctive facial features and lasting intellectual and behavioral problems.</p>
      <p>Newborns arrive with <b>reflexes</b>, unlearned automatic responses that help them survive:</p>
      <ul>
        <li><b>rooting</b>: touched on the cheek, the baby turns toward the touch and opens its mouth;</li>
        <li><b>sucking</b>: anything placed in the mouth is sucked;</li>
        <li><b>grasping</b>: fingers close around an object pressed into the palm;</li>
        <li><b>Moro (startle)</b>: at a sudden loss of support or a loud sound, the arms fling out and then pull in.</li>
      </ul>
      <p>Newborns also prefer faces and their mother’s voice and smell. Researchers learn what infants can perceive through <b>habituation</b>: a baby looks less and less at a repeated stimulus, then looks longer at one it notices is new.</p>
      <p>Depth perception appears early. On Eleanor Gibson and Richard Walk’s <b>visual cliff</b> (1960), a glass-topped table with a patterned surface just under one side and a drop beneath the other, nearly all crawling infants (6 to 14 months old) refused to cross onto the ‘cliff’, even when their mothers called them. The apparatus was also a new way to test infants too young to talk.</p>`,
    cam: { target: [ST.prenatal - 0.2, 0.6, 0], az: -6, el: 6, dist: 30 }, lit: 'periods', look: {}, scene: 'prenatal',
    fig: 'Timing matters',
  },
  {
    kicker: '3.2', title: 'Motor development and maturation', sub: 'the same sequence, different timing; sensitive periods',
    body: `
      <p class="lede">Babies sit before they stand and stand before they walk. The order is largely set by <b>maturation</b>, the biological growth processes that unfold on a genetic schedule; experience mainly speeds or slows it.</p>
      <p>The figure shows the World Health Organization’s windows for six milestones in healthy children from six countries (Brazil, Ghana, India, Norway, Oman and the United States). Each bar runs from the 1st to the 99th percentile: walking alone, for example, from ${walk.from} to ${walk.to} months.</p>
      ${tbl(['milestone', 'window (months)'], M.MOTOR.map(m => [m.name, `${m.from}–${m.to}`]))}
      <p>Two lessons. The <b>sequence</b> is much the same everywhere, but the <b>timing</b> varies widely between normal children: a baby walking at ${Math.ceil(walk.from)} months and one walking at ${Math.floor(walk.to)} are both typical. And the windows overlap, so the sequence is a tendency, not a law: some children never crawl on hands and knees at all.</p>
      <p>Skills that depend on the brain’s growth cannot be hurried much by training before the nervous system is ready. The brain grows by forming connections and by <b>pruning</b> the ones that are not used.</p>
      <p>A <b>critical period</b> is a time early in life when certain experiences must occur for normal development (the term is used most strictly for animals: in <b>imprinting</b>, some newly hatched birds, such as goslings, attach to the first moving object they see, page 3.6). A <b>sensitive period</b> is a time when development is especially responsive to experience, but not closed off afterward, as in language learning (page 3.5).</p>`,
    cam: { target: [ST.motor - 0.8, 0.4, 0], az: -4, el: 5, dist: 31 }, lit: 'passed', look: {}, scene: 'motor',
    fig: 'Same order, different times',
  },
  {
    kicker: '3.2', title: 'Adolescence and adulthood', sub: 'puberty, the teenage brain, and aging',
    body: `
      <p class="lede"><b>Adolescence</b> runs from puberty to independence. <b>Puberty</b> is the period of sexual maturation, driven by a surge of hormones.</p>
      <ul>
        <li>Puberty brings the <b>adolescent growth spurt</b>, a rapid gain in height and weight, starting about two years earlier in girls (around 11) than in boys (around 13).</li>
        <li><b>Primary sex characteristics</b> are the reproductive organs and external genitalia, which develop dramatically.</li>
        <li><b>Secondary sex characteristics</b> are the nonreproductive traits: breasts and wider hips in girls, facial hair and a deeper voice in boys, pubic and underarm hair in both.</li>
        <li>The landmarks are <b>menarche</b>, the first menstrual period, and <b>spermarche</b>, the first ejaculation. Early or late maturation can matter socially: being out of step with peers carries risks for both sexes.</li>
      </ul>
      <p>The teenage brain develops unevenly. The <b>limbic system</b>, which drives emotion and responds to reward, matures early in adolescence. The <b>prefrontal cortex</b>, which supplies judgment, planning and impulse control, keeps developing into the mid-20s as its connections are pruned and myelinated. The figure (schematic, not measured) shows the gap between them, one reason adolescents take more risks, especially among peers.</p>
      <p>In adulthood, physical abilities peak in the mid-20s, then decline slowly: muscle strength, reaction time, sensory sharpness (vision, hearing, smell) and cardiac output. Around age 50 women reach <b>menopause</b>, the end of menstruation; men’s fertility declines more gradually. Exercise slows much of the decline and supports the brain as well.</p>`,
    cam: { target: [ST.brain - 0.2, 0.4, 0], az: -5, el: 5, dist: 30 }, lit: 'pfc', look: {}, scene: 'brain',
    fig: 'The accelerator before the brakes',
  },
  {
    kicker: '3.3', title: 'Gender and sexual orientation', sub: 'sex, gender, gender roles; what research shows about orientation',
    body: `
      <p class="lede">Psychologists distinguish <b>sex</b>, the biologically influenced characteristics by which people are defined as male, female or intersex, from <b>gender</b>, the socially influenced characteristics by which people define men and women.</p>
      <ul>
        <li><b>Gender roles</b> are a culture’s expectations about how men and women should act. They vary across cultures and change over time.</li>
        <li><b>Gender identity</b> is a person’s own sense of being male, female, neither or some combination. A <b>transgender</b> person’s gender identity differs from the sex assigned at birth.</li>
        <li><b>Gender typing</b> is acquiring a traditional masculine or feminine role. <b>Androgyny</b> is displaying both traditionally masculine and feminine traits.</li>
      </ul>
      <p>The figure shows three sources feeding gender identity. <b>Biology</b>: chromosomes and hormones, before birth and at puberty. <b>Social learning theory</b>: children imitate models and are rewarded or punished for gender-typed behavior. <b>Gender schema theory</b>: children build their own concepts (schemas) of what boys and girls do, then organize their perceptions and behavior around them.</p>
      <p><b>Sexual orientation</b> is an enduring sexual attraction toward members of one’s own sex, the other sex, or both. Research has found no evidence that it is caused by parenting styles or childhood experiences, and it is not easily changed by choice. Twin studies show a genetic influence (identical twins are more similar in orientation than fraternal twins, though far from identical), and differences in prenatal hormone exposure are linked to it. One replicated finding is the <b>fraternal birth order effect</b>: men with more older brothers are somewhat more likely to be gay.</p>`,
    cam: { target: [ST.gender, 2.6, 0], az: -8, el: 16, dist: 38 }, lit: 'identity', look: {}, scene: 'gender',
    fig: 'Three sources of gender',
  },
  {
    kicker: '3.4', title: 'Piaget’s stages of cognitive development', sub: 'schemas, assimilation and accommodation, four stages',
    body: `
      <p class="lede">Jean Piaget watched children answer questions wrongly, and noticed that children of the same age made the same mistakes. He concluded that children are not small adults with less knowledge: they think in qualitatively different ways.</p>
      <p>Children build <b>schemas</b>, mental frameworks that organize experience (a schema for ‘dog’, for ‘pouring’). New experience is handled in two ways:</p>
      <ul>
        <li><b>Assimilation</b>: interpreting the new in terms of an existing schema (a toddler calls a cow ‘doggy’).</li>
        <li><b>Accommodation</b>: changing a schema to fit new information (learning that the four-legged thing that moos is something else).</li>
      </ul>
      ${tbl(['stage', 'ages (years)', 'hallmarks'], P.map(p => [p.name, ages(p), p.mark]))}
      <ul>
        <li><b>Sensorimotor</b>: infants know the world through looking, touching and mouthing. By about 8 months they develop <b>object permanence</b>, the awareness that things continue to exist when out of sight: they search under the blanket (the figure’s first step). <b>Stranger anxiety</b> appears around the same time.</li>
        <li><b>Preoperational</b>: children use words and images to represent things (<b>symbolic thinking</b>, <b>pretend play</b>) but cannot yet perform mental operations: they lack conservation and reversibility, are <b>egocentric</b>, and show <b>animism</b>, the belief that objects are alive and have feelings (‘the moon is following me’).</li>
        <li><b>Concrete operational</b>: children reason logically about concrete events, grasp <b>conservation</b> and simple math transformations (if 8 + 4 = 12, then 12 − 4 = 8).</li>
        <li><b>Formal operational</b>: adolescents reason abstractly and hypothetically: ‘if this, then that’, even about situations that are only imagined. Piaget held that not everyone reaches this stage.</li>
      </ul>
      <p>Later research found that children reach some abilities earlier than Piaget thought, and that development is more continuous than his stages suggest. His sequence, and his view of the child as an active builder of understanding, have held up.</p>`,
    cam: { target: [ST.piaget, 2.6, 0], az: -10, el: 12, dist: 38 }, lit: 'climber', look: {}, scene: 'piaget',
    fig: 'Four stages in order',
  },
  {
    kicker: '3.4', title: 'Conservation and egocentrism', sub: 'the preoperational mind, and theory of mind',
    body: `
      <p class="lede"><b>Conservation</b> is the principle that quantity stays the same despite changes in shape. Preoperational children lack it.</p>
      <p>In Piaget’s best-known task (the figure), a child agrees that two short, wide glasses hold the same amount of water. One is poured into a tall, narrow glass, where the water stands ${M.CONS_RATIO} times as high. Asked which has more, a preoperational child (about 2–7) points to the tall one: the child centers on one feature, the height, and cannot mentally reverse the pouring. A concrete operational child says they are the same: ‘you only poured it.’ The same holds for number (a row of coins spread out), mass (a ball of clay rolled into a sausage) and length.</p>
      <p><b>Egocentrism</b>: the preoperational child has difficulty taking another’s point of view. In Piaget’s three-mountains task, children asked what a doll sees from across a model of mountains describe their own view. A child who covers her eyes and says ‘you can’t see me’ is egocentric in the same way.</p>
      <p><b>Theory of mind</b> is the understanding that other people have their own thoughts, beliefs and feelings, which may differ from one’s own and from reality. It develops in the preschool years. In a <b>false-belief task</b>, a child sees a toy moved while a puppet is out of the room. Asked where the puppet will look, most 3-year-olds say ‘where the toy is now’; by about 4 or 5, most children say ‘where the puppet left it’. Difficulty with theory of mind is one feature associated with autism spectrum disorder.</p>`,
    cam: { target: [ST.conserve - 0.4, 2.6, 0], az: -6, el: 10, dist: 32 }, lit: 'water', look: {}, scene: 'conserve',
    fig: 'Same water, taller glass',
  },
  {
    kicker: '3.4', title: 'Vygotsky and the social child', sub: 'the zone of proximal development and scaffolding',
    body: `
      <p class="lede">Where Piaget saw a child discovering the world alone, Lev Vygotsky stressed that thinking develops through social interaction with parents, teachers and more skilled peers, and through language.</p>
      <ul>
        <li>The <b>zone of proximal development</b> (ZPD) is the gap between what a child can do alone (blue, in the figure) and what the child can do with guidance (red). Beyond it lies what is still out of reach, even with help.</li>
        <li><b>Scaffolding</b> is the support a more skilled person gives within that zone: hints, demonstrations, breaking a task into steps. As the child’s competence grows, the support is withdrawn. In the figure, what the child can do alone grows outward, and the zone moves out with it.</li>
        <li>Language is central: children first use words to guide others, then talk themselves through tasks (private speech), and finally think in inner speech.</li>
      </ul>
      <p>Applied to a classroom: teach just beyond what a student can do alone. A task the student can already do teaches little; one far beyond reach, even with help, teaches nothing.</p>
      <p>Vygotsky’s view is <b>sociocultural</b>: what children learn, and how, depends on the tools and practices of their culture.</p>`,
    cam: { target: [ST.zpd, 0.4, 0], az: -10, el: 38, dist: 30 }, lit: 'zone', look: {}, scene: 'zpd',
    fig: 'Alone, with help, not yet',
  },
  {
    kicker: '3.4', title: 'Thinking in adulthood', sub: 'fluid and crystallized intelligence; memory; neurocognitive disorders',
    body: `
      <p class="lede">Cognitive change does not stop at adolescence, and it is not simply decline.</p>
      <ul>
        <li><b>Fluid intelligence</b>, the ability to reason speedily and abstractly, especially on new problems, declines gradually from early adulthood, and faster in later life (red, schematic).</li>
        <li><b>Crystallized intelligence</b>, accumulated knowledge and verbal skills such as vocabulary, holds steady or rises into later adulthood (blue, schematic).</li>
      </ul>
      <p>Research design matters here (page 3.1). Cross-sectional studies compare older and younger people from different cohorts, and older cohorts had less schooling; they exaggerated the decline. Longitudinal studies, following the same people, found intelligence fairly stable until late in life. They have their own bias: those who remain to be retested tend to be healthier and brighter.</p>
      <p>Memory changes selectively. Older adults <b>recall</b> new information less well than young adults, especially meaningless material, but <b>recognition</b> stays strong; prospective memory (remembering to do something later) holds up better with cues. Older adults also tend to focus on positive information.</p>
      <p><b>Neurocognitive disorders</b> (formerly dementia) are not normal aging. <b>Alzheimer’s disease</b>, the most common cause, destroys neurons, including those that produce acetylcholine, and erodes memory, then reasoning, then the ability to care for oneself. Physical exercise and mental and social activity are associated with better cognitive aging.</p>`,
    cam: { target: [ST.fluid - 0.2, 0.4, 0], az: -5, el: 5, dist: 30 }, lit: 'fluidline', look: {}, scene: 'fluid',
    fig: 'Fluid falls, crystallized holds',
  },
  {
    kicker: '3.5', title: 'Communication and language development', sub: 'the building blocks, the milestones, and how children acquire language',
    body: `
      <p class="lede">Language has four layers. <b>Phonemes</b> are the smallest distinctive sound units (the sounds of <i>c</i>, <i>a</i> and <i>t</i> in ‘cat’). <b>Morphemes</b> are the smallest units that carry meaning: ‘cats’ has two (cat and the plural -s). <b>Grammar</b> is the system of rules for using a language: its <b>semantics</b> (deriving meaning from morphemes, words and sentences) and its <b>syntax</b> (the rules for ordering words into sentences).</p>
      ${tbl(['stage', 'typical age', 'example'], L.map(l => [l.name, l.key === 'more' ? `after about ${l.at / 12 | 0} years` : `about ${l.at} months`, `‘${l.ex}’: ${l.text}`]))}
      <p>From about 2 months babies <b>coo</b>, making vowel-like sounds such as ‘ooh’ and ‘aah’. From about ${L[0].at} months they <b>babble</b> syllables with sounds from many languages; within months their babbling narrows to the phonemes of the language they hear. Words then arrive one at a time (often <b>holophrases</b>: ‘Doggy!’ for ‘look at the dog’), then in pairs as <b>telegraphic speech</b>, then sentences. Before and alongside words, babies communicate by gesture, such as pointing. Early grammar shows <b>overgeneralization</b> (overregularization): a child who says ‘I goed’ or ‘two mouses’ is applying a rule, not imitating.</p>
      <p>How do children learn so fast? <b>B. F. Skinner</b> held that language is learned through association, imitation and reinforcement. <b>Noam Chomsky</b> argued that children are born with a readiness for language, a <b>universal grammar</b> (once called a language acquisition device): they pick up the vocabulary and specific rules of whatever language surrounds them. Overgeneralization supports Chomsky: no adult models ‘goed’.</p>
      <p>Timing matters. Children exposed to a language early learn it best; those deprived of language early, or who learn a second language later, rarely master its grammar like native speakers. This is a <b>sensitive period</b> for language.</p>`,
    cam: { target: [ST.language - 0.2, 0.8, 0], az: -5, el: 6, dist: 30 }, lit: 'words', look: {}, scene: 'language',
    fig: 'Sounds, then words',
  },
  {
    kicker: '3.6', title: 'The ecology of a childhood', sub: 'Bronfenbrenner’s systems; parenting styles',
    body: `
      <p class="lede">Urie Bronfenbrenner’s <b>ecological systems theory</b> places the developing child at the center of nested systems, each influencing the ones inside it.</p>
      ${tbl(['system', 'what it is'], M.ECO.map(e => [e.name, e.ex]).concat([['Chronosystem', 'change over time: in the child (aging) and around the child (a divorce, a war, new technology)']]))}
      <p>In the figure, a parent loses a job. The workplace is in the child’s exosystem: the child never goes there. But the loss travels inward, through the family’s stress and income, to the child.</p>
      <p>The family is the closest microsystem, and Diana Baumrind described <b>parenting styles</b> by how demanding parents are and how responsive. She named three; Eleanor Maccoby and John Martin later added a fourth:</p>
      ${tbl(['style', 'demands', 'responsiveness', 'in practice'], [['Authoritarian', 'high', 'low', '‘Because I said so’: rules, obedience, little explanation'], ['Authoritative', 'high', 'high', 'firm rules, explained; open discussion; independence encouraged'], ['Permissive', 'low', 'high', 'few rules or demands; warm and indulgent'], ['Neglectful (uninvolved)', 'low', 'low', 'careless, inattentive; little warmth or control']])}
      <p>Authoritative parenting is associated with the highest self-esteem, self-reliance and social competence. These are correlations: a child’s temperament shapes the parenting it receives, and other factors (culture, income) affect both.</p>`,
    cam: { target: [ST.eco, 0.8, 0.8], az: -12, el: 32, dist: 34 }, lit: 'event', look: {}, scene: 'eco',
    fig: 'Systems within systems',
  },
  {
    kicker: '3.6', title: 'Attachment', sub: 'imprinting, contact comfort, the strange situation, temperament',
    body: `
      <p class="lede"><b>Attachment</b> is the emotional tie with another person, shown in young children by seeking closeness to the caregiver and distress on separation.</p>
      <ul>
        <li><b>Imprinting</b>: Konrad Lorenz found that newly hatched goslings follow the first moving object they see, normally their mother, and stay attached to it. The window is a <b>critical period</b> shortly after hatching. Human attachment does not work this way, but early relationships matter.</li>
        <li><b>Contact comfort</b>: Harry Harlow raised infant rhesus monkeys with two artificial mothers, a wire one that gave milk and a cloth one that gave none. The infants spent most of their time clinging to the cloth mother, went to the wire one to feed, and ran to the cloth mother when frightened (the figure). Attachment rests on body contact and comfort, not only on nourishment.</li>
      </ul>
      <p>Mary Ainsworth’s <b>strange situation</b> observes a toddler as its caregiver leaves the room and returns, with a stranger present.</p>
      ${tbl(['attachment', 'with the caregiver present', 'on the caregiver’s return'], [['Secure', 'explores happily, using the caregiver as a secure base', 'seeks contact, is comforted, returns to play'], ['Insecure-avoidant', 'explores with little reference to the caregiver', 'ignores or avoids the caregiver'], ['Insecure-anxious (ambivalent)', 'clings, explores little', 'seeks contact but resists it, stays upset'], ['Disorganized', 'confused, contradictory behavior', 'freezes or approaches and then backs away']])}
      <p>Sensitive, responsive caregiving is associated with secure attachment, which in turn predicts better later relationships. Early neglect can disrupt attachment, though many children recover with consistent care.</p>
      <p>Around the time object permanence appears, infants show <b>separation anxiety</b>: heightened distress or fear when away from the caregiver or with a stranger. It peaks at around 13 months, then declines.</p>
      <p><b>Adverse childhood experiences</b> (ACEs), such as abuse, neglect, violence at home, or a parent’s substance abuse, mental illness or imprisonment, are linked to poorer relationships and poorer physical and mental health throughout life: the more ACEs, the higher the risk. Cultures differ in what counts as an ACE and in how ACEs affect outcomes.</p>
      <p><b>Temperament</b>, a person’s characteristic emotional reactivity and intensity, is visible from birth and fairly stable. Alexander Thomas and Stella Chess described <b>easy</b>, <b>difficult</b> and <b>slow-to-warm-up</b> infants. A difficult temperament can affect attachment by making caregiving harder.</p>`,
    cam: { target: [ST.attach, 2.4, 0], az: -8, el: 10, dist: 32 }, lit: 'cloth', look: {}, scene: 'attach',
    fig: 'Comfort over milk',
  },
  {
    kicker: '3.6', title: 'Erikson, adolescence and adult life', sub: 'eight psychosocial stages; identity; emerging adulthood',
    body: `
      <p class="lede">Erik Erikson proposed that each stage of life has its own psychosocial task, a crisis to resolve. The figure walks a person through all eight.</p>
      ${tbl(['stage', 'age', 'the question'], M.ERIKSON.map(e => [e.name, e.age, e.q]))}
      <p><b>Adolescence</b> is the search for <b>identity</b>, a sense of self. Teens try out roles, and James Marcia described four <b>identity statuses</b> by whether a teen has explored options and made a commitment: <b>identity achievement</b> (explored, then committed), <b>foreclosure</b> (committed without exploring, often to parents’ values), <b>moratorium</b> (exploring, not yet committed) and <b>identity diffusion</b> (neither exploring nor committed). Identity has many parts, among them racial and ethnic, gender, religious, occupational and family identity, and teens weigh <b>possible selves</b>, who they might become. Adolescents also show a lingering egocentrism (David Elkind): the <b>imaginary audience</b>, the feeling that everyone is watching them, and the <b>personal fable</b>, the belief that they are unique and that bad things happen to others.</p>
      <p>Peer relationships begin in play. Toddlers often engage in <b>parallel play</b>, playing side by side with similar toys without interacting; preschoolers increasingly share <b>pretend play</b>, taking on roles together (‘you be the doctor’).</p>
      <p>Relationships with parents often grow more distant and conflicted in adolescence while <b>peers</b> gain influence, but most teens still share their parents’ core values and report a positive relationship with them.</p>
      <p>In wealthy nations the years from about 18 to the mid-20s, when many are no longer adolescents but not yet independent adults, are called <b>emerging adulthood</b> (Jeffrey Arnett). Adult life is then marked by love and work (intimacy, generativity), and, for many, the <b>social clock</b>: a culture’s preferred timing for leaving home, marrying, having children and retiring. Life satisfaction is fairly stable across adulthood; contrary to the stereotype, older adults report no less well-being than younger ones.</p>`,
    cam: { target: [ST.erikson, 1.4, 0], az: -6, el: 14, dist: 36 }, lit: 'crisis', look: {}, scene: 'erikson',
    fig: 'One crisis at a time',
  },
  {
    kicker: '3.7', title: 'Classical conditioning', sub: 'Pavlov: NS, UCS, UCR, CS, CR',
    body: `
      <p class="lede"><b>Learning</b> is a relatively enduring change in behavior due to experience. The simplest kind is <b>habituation</b>, a decreasing response to a repeated stimulus. Next comes <b>associative learning</b>: learning that certain events occur together.</p>
      <p>Ivan Pavlov, studying digestion, noticed his dogs began to salivate before food reached their mouths: at the sight of the food, the dish, or the attendant’s footsteps. He measured it, trial by trial, as in the figure:</p>
      <ul>
        <li><b>Before conditioning.</b> Food is an <b>unconditioned stimulus (UCS)</b>: it triggers salivation, an <b>unconditioned response (UCR)</b>, without any learning. A tone is a <b>neutral stimulus (NS)</b>: it produces no salivation.</li>
        <li><b>During conditioning.</b> The tone is sounded just before the food is given, again and again.</li>
        <li><b>After conditioning.</b> The tone alone produces salivation. The tone is now a <b>conditioned stimulus (CS)</b>, and salivation to it is a <b>conditioned response (CR)</b>. In the figure the CR is a little weaker than the UCR, as it usually is.</li>
      </ul>
      <p>The same response (salivation) is a UCR to food and a CR to the tone. Ask what triggers it, and whether that had to be learned.</p>
      <p>Timing matters: conditioning works best when the NS comes just before the UCS (about half a second, in many experiments), so the NS predicts it. Presented after the UCS, the NS is rarely conditioned. Robert Rescorla showed that what animals learn is this predictability, an expectation: the cognitive side of conditioning.</p>`,
    cam: { target: [ST.pavlov - 0.4, 0.4, 0], az: -4, el: 5, dist: 29 }, lit: 'tone', look: {}, scene: 'pavlov',
    fig: 'Tone, food, salivation',
  },
  {
    kicker: '3.7', title: 'Acquisition, extinction and recovery', sub: 'generalization, discrimination, higher-order conditioning',
    body: `
      <p class="lede">The figure (illustrative) tracks the strength of the conditioned response as the procedure changes.</p>
      <ul>
        <li><b>Acquisition</b>: the initial stage, when the NS is paired with the UCS and comes to elicit the CR. The response strengthens quickly, then levels off.</li>
        <li><b>Extinction</b>: when the CS is presented repeatedly without the UCS, the CR weakens and fades.</li>
        <li><b>Spontaneous recovery</b>: after a rest, the extinguished CR reappears, weaker, when the CS is presented again. Extinction suppressed the response; it did not erase the learning.</li>
        <li><b>Generalization</b>: stimuli similar to the CS also elicit the CR, more weakly the less similar they are: a dog conditioned to one tone salivates to nearby tones.</li>
        <li><b>Discrimination</b>: learning to tell the CS apart from similar stimuli that do not signal the UCS, so only the CS elicits the CR.</li>
        <li><b>Higher-order (second-order) conditioning</b>: a CS is used as if it were a UCS. Once the tone predicts food, a light paired with the tone comes to elicit salivation too, without ever being paired with food. The response is usually weaker.</li>
      </ul>
      <p>Generalization and discrimination are both adaptive: generalize from one dangerous snake to others, but discriminate a friendly dog from a growling one.</p>`,
    cam: { target: [ST.acq - 0.2, 0.4, 0], az: -5, el: 5, dist: 30 }, lit: 'crline', look: {}, scene: 'acq',
    fig: 'Learning, fading, returning',
  },
  {
    kicker: '3.7', title: 'Conditioning in human life', sub: 'Little Albert, counterconditioning, taste aversion, preparedness',
    body: `
      <p class="lede">John B. Watson, the founder of behaviorism, argued that psychology should study observable behavior, and that emotions, too, are conditioned.</p>
      <p><b>Little Albert</b> (Watson and Rayner, 1920). An 11-month-old infant showed no fear of a white rat. Each time he touched it, the experimenters struck a steel bar behind his head with a hammer; the loud noise (UCS) made him cry (UCR). After several pairings the rat (CS) alone made him cry (CR), and the fear <b>generalized</b> to a rabbit, a dog and a fur coat. The study would be unethical today: Albert was never deconditioned.</p>
      <p><b>Counterconditioning</b> replaces an unwanted CR with a new, incompatible one by pairing the CS with a new UCS. Mary Cover Jones (1924) helped a boy, Peter, lose his fear of a rabbit by bringing the rabbit gradually closer while he ate food he enjoyed. Behavior therapies for phobias, such as exposure therapy and systematic desensitization, build on it; <b>aversive conditioning</b> runs the other way, pairing an unwanted behavior (drinking alcohol) with an unpleasant state (nausea).</p>
      <p><b>Taste aversion</b>. John Garcia found that rats made sick (by radiation or a drug) long after tasting a flavor avoided that flavor afterward, from a single pairing (<b>one-trial learning</b>), and despite a delay that should have prevented conditioning. And Garcia and Koelling (1966) found the pairing is selective: rats readily linked a taste with illness, and light and sound with a shock, but not taste with shock or light and sound with illness.</p>
      <p>This is <b>biological preparedness</b>: each species is predisposed to learn the associations that helped its ancestors survive. Humans, likewise, acquire fears of snakes, spiders and heights much more readily than fears of cars or electric outlets.</p>`,
    cam: { target: [ST.pavlov + 0.4, 0.6, 0], az: 12, el: 8, dist: 29 }, lit: 'drool', look: {}, scene: 'pavlov',
    fig: 'A stimulus that predicts',
  },
  {
    kicker: '3.8', title: 'Operant conditioning', sub: 'the law of effect; reinforcement and punishment, positive and negative',
    body: `
      <p class="lede">In classical conditioning, the organism learns associations between stimuli it does not control. In <b>operant conditioning</b>, it learns to associate its own behavior with the consequences that follow.</p>
      <p>Edward Thorndike put hungry cats in puzzle boxes; they escaped faster and faster on each trial. His <b>law of effect</b>: behaviors followed by favorable consequences become more likely, and behaviors followed by unfavorable ones less likely. B. F. Skinner built on it with the <b>operant chamber</b> (Skinner box), in which a rat presses a bar or a pigeon pecks a key for food, and a recorder counts every response.</p>
      <p>Two questions classify any consequence. Does the behavior become more likely (<b>reinforcement</b>) or less likely (<b>punishment</b>)? Is a stimulus added (<b>positive</b>) or taken away (<b>negative</b>)?</p>
      ${tbl(['', 'add a stimulus (positive)', 'take one away (negative)'], [['behavior increases', `<b>positive reinforcement</b>: ${M.QUAD[0].ex}`, `<b>negative reinforcement</b>: ${M.QUAD[1].ex}`], ['behavior decreases', `<b>positive punishment</b>: ${M.QUAD[2].ex}`, `<b>negative punishment</b>: ${M.QUAD[3].ex}`]])}
      <p>Negative reinforcement is not punishment: it <i>increases</i> a behavior by removing something unpleasant (taking an aspirin removes a headache, so you take aspirin again).</p>
      <p>Punishment has drawbacks: the behavior is often suppressed only while the punisher is present, it teaches fear of the punisher and discrimination (where the behavior is safe), it can model aggression, and it does not teach what to do instead. Reinforcing a better behavior is usually more effective.</p>
      <p><b>Primary reinforcers</b> satisfy a biological need (food, water, warmth). <b>Conditioned (secondary) reinforcers</b> get their power by association with primary ones (money, grades, praise; tokens in a token economy).</p>`,
    cam: { target: [ST.quad - 0.4, 3.0, 0], az: -6, el: 12, dist: 44 }, lit: 'negR', look: {}, scene: 'quad',
    fig: 'Add or remove; up or down',
  },
  {
    kicker: '3.8', title: 'Shaping and schedules of reinforcement', sub: 'continuous and partial reinforcement; ratio and interval',
    body: `
      <p class="lede">Most behavior is not there to reinforce at first. <b>Shaping</b> builds it by reinforcing <b>successive approximations</b>: first any turn toward the bar, then a step toward it, then a touch, then only a press.</p>
      <p><b>Continuous reinforcement</b> (every response reinforced) produces the fastest learning but also the fastest extinction once reinforcement stops. <b>Partial (intermittent) reinforcement</b> produces slower learning but much greater resistance to extinction, the <b>partial reinforcement effect</b>. Four schedules, shown in the figure as cumulative records (illustrative: each response raises the line, so a steeper line means a faster rate; dots are reinforcers):</p>
      ${tbl(['schedule', 'reinforces', 'pattern'], [['Fixed ratio (FR)', `after a set number of responses (here every ${S.FR.n}th)`, 'high rate, a brief pause after each reinforcer; piecework pay'], ['Variable ratio (VR)', `after an unpredictable number (here about ${Math.round(M.VR_MEAN)} on average)`, 'highest, steadiest rate; most resistant to extinction; slot machines'], ['Fixed interval (FI)', `the first response after a set time (here ${S.FI.every} s)`, 'a ‘scallop’: little responding early, a burst near the deadline; checking the oven, cramming'], ['Variable interval (VI)', 'the first response after an unpredictable time', 'slow, steady rate; checking for a text or email']])}
      <p>Ratio schedules give higher rates than interval schedules, because responding faster earns more. Variable schedules give steadier responding than fixed ones, because the next reinforcer could come at any moment.</p>
      <p>Behaviorism has limits. Keller and Marian Breland, training animals for shows, found them drifting back to instinct: raccoons that were supposed to drop coins into a box kept rubbing them together, as they would wash food. This <b>instinctive drift</b> is operant conditioning’s version of biological preparedness. And a reinforcer that follows a behavior by chance can produce <b>superstitious behavior</b>, as Skinner reported in pigeons fed at fixed times regardless of what they did. When aversive consequences cannot be controlled at all, organisms can learn <b>learned helplessness</b>: they stop trying to escape, even when escape becomes possible (page 3.9).</p>`,
    cam: { target: [ST.sched - 0.2, 0.4, 0], az: -5, el: 5, dist: 30 }, lit: 'VR', look: {}, scene: 'sched',
    fig: 'Four schedules, four records',
  },
  {
    kicker: '3.9', title: 'Observational learning', sub: 'Bandura’s Bobo doll; modeling; mirror neurons',
    body: `
      <p class="lede"><b>Observational learning</b> (social learning) is learning by watching others, without direct reinforcement. Albert Bandura showed how powerful it is.</p>
      <p>In the <b>Bobo doll experiment</b> (Bandura, Ross and Ross, 1961), preschool children watched an adult model in a playroom. For some, the adult attacked an inflatable Bobo doll, hitting it with a mallet, kicking it and shouting; for others, the adult played quietly; others saw no model. Later, mildly frustrated and left alone with toys including the doll, children who had seen the aggressive model were far more aggressive, often copying the model’s exact acts and words. The figure shows the sequence: watch, then do.</p>
      <p>Bandura described four processes, each necessary for imitation: ${M.BANDURA.map(b => `<b>${b.toLowerCase()}</b>`).join(', ')} (the learner must notice the behavior, remember it, be able to perform it, and have a reason to).</p>
      <ul>
        <li><b>Modeling</b> is the process of observing and imitating a specific behavior. Models who are similar, successful or admired are imitated most.</li>
        <li><b>Vicarious conditioning</b>: we learn from the consequences others receive. In a later study, children who saw the model punished imitated less, though they could still reproduce the acts when offered a reward: they had learned them all along.</li>
        <li>Models can be <b>prosocial</b> (helpful, generous) or <b>antisocial</b>. Children of parents who say ‘do as I say, not as I do’ tend to do as their parents do. Research links viewing media violence with more aggressive behavior, though the size of the effect is debated.</li>
      </ul>
      <p>A possible <b>neurological</b> basis: <b>mirror neurons</b>, found in monkeys’ frontal lobes, fire both when the monkey performs an action and when it watches another perform it. Human brains show similar mirroring activity, though how much it explains imitation and empathy is still debated.</p>`,
    cam: { target: [ST.bandura + 0.6, 2.2, 0], az: -6, el: 10, dist: 30 }, lit: 'hit', look: {}, scene: 'bandura',
    fig: 'Watch, then do',
  },
  {
    kicker: '3.9', title: 'Cognitive factors in learning', sub: 'latent learning, cognitive maps, insight, learned helplessness',
    body: `
      <p class="lede">Strict behaviorists held that learning is a change in behavior and nothing else. Several findings showed that organisms also learn knowledge that may not show in behavior right away.</p>
      <p><b>Latent learning.</b> Edward Tolman and C. H. Honzik (1930) ran three groups of rats through a maze daily: one found food in the goal box every day, one never did, and one found food only from day ${M.LAT.rewardDay}. The third group’s errors fell abruptly once food appeared, at once matching or beating the rats rewarded all along (the figure; the shape of their results, with illustrative values). Without reward the rats had been learning the maze, a <b>cognitive map</b> (a mental representation of the layout), and showed it only when there was a reason to.</p>
      <p><b>Insight learning.</b> Wolfgang Köhler watched chimpanzees facing food out of reach. After failing, a chimpanzee named Sultan would pause, then suddenly join two sticks, or stack boxes, and reach it: a sudden realization of a solution, not gradual trial and error.</p>
      <p><b>Learned helplessness.</b> Martin Seligman and Steven Maier gave dogs shocks they could not escape. Later, placed where they could escape by jumping a barrier, the dogs lay down and took the shocks. They had learned that nothing they did mattered. People exposed to repeated uncontrollable bad events can likewise become passive and hopeless, one model of depression. Its opposite is a sense of control: an <b>internal locus of control</b>, the belief that you control your own fate.</p>
      <p>The lesson of this unit’s second half: what organisms learn includes expectations and knowledge, shaped by biology, by others, and by thought, not only stimulus and response.</p>`,
    cam: { target: [ST.latent - 0.2, 0.2, 0], az: -5, el: 5, dist: 30 }, lit: 'delayed', look: {}, scene: 'latent',
    fig: 'Learning that waited',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const age = s => M.stairAge(M.U(s, 'stairs'));
const stg = a => P[M.piagetAt(a)];
const wk = s => M.preWeek(M.U(s, 'prenatal'));
const mo = s => M.motorMonth(M.U(s, 'motor'));
const lang = s => M.langMonth(M.U(s, 'language'));
const trial = s => M.TRIALS[M.pavAt(s).k];
const sch = (k, s) => { const t = M.schedT(M.U(s, 'sched')), c = M.SCH[k]; return [['responses so far', `${Math.floor(c.y(t))}`], ['reinforcers so far', `${M.SCH_R[k].filter(x => x <= t).length}`]]; };
const day = s => M.latDay(M.U(s, 'latent'));
export const PLATES = {
  stages: { text: 'Development as a staircase: long flat stretches, then a jump to a new, qualitatively different way of thinking. Here, Piaget’s four stages.', facts: s => [['age', `${Math.floor(age(s))}`], ['stage', stg(age(s)).name]] },
  ramp: { text: 'Development as a ramp: gradual, cumulative change, the same kind of process at every age.', facts: () => [['view', 'continuity'], ['stressed by', 'learning and experience researchers']] },
  child: { text: 'One child on two paths. Both reach the same place by 16; they differ in how they get there.', facts: s => [['age', `${Math.floor(age(s))}`]] },
  cohorts: { text: 'Each gray line is one birth cohort, aging one year per year. People born in different years grew up in different times.', facts: () => [['cohorts', M.METH.cohorts.join(', ')]] },
  cross: { text: 'A cross-sectional study: different people of different ages, tested once. Fast, but age is mixed up with cohort.', facts: () => [['tested in', `${M.METH.year}`], ['ages', M.METH.ages.join(', ')], ['weakness', 'cohort effects']] },
  long: { text: 'A longitudinal study: the same people tested again and again as they age. Shows real change, but slow, costly, and people drop out.', facts: () => [['born', `${M.METH.born}`], ['tested', M.METH.tests.join(', ')], ['weakness', 'attrition; time and cost']] },
  periods: { text: 'Weeks after conception. Red: the weeks in which most major organs form, when teratogens do the most structural harm.', facts: () => PN.map(p => [p.name, `weeks ${p.from}–${p.to}`]) },
  organism: { text: 'The developing organism, growing from a single cell.', facts: s => [['week', `${Math.floor(wk(s))}`], ['now', PN[M.preStage(wk(s))].name]] },
  teratogen: { text: 'A teratogen crosses the placenta. Harm depends on dose and timing; while organs form, in the weeks shaded red, the risk of structural defects is greatest.', facts: () => [['examples', 'alcohol, nicotine, some drugs, some viruses'], ['alcohol', 'fetal alcohol syndrome']] },
  windows: { text: 'The WHO windows of achievement: the ages by which 1% and 99% of healthy children reached each milestone.', facts: () => M.MOTOR.map(m => [m.name, `${m.from}–${m.to} months`]) },
  passed: { text: 'This age, sweeping across the windows. Red: the part of each window already passed.', facts: s => [['age', `${mo(s).toFixed(1)} months`], ['windows opened', `${M.MOTOR.filter(m => m.from <= mo(s)).length} of ${M.MOTOR.length}`]] },
  limbic: { text: 'The limbic system, including the amygdala and reward circuits: emotion and sensitivity to reward, near adult levels early in adolescence (schematic).', facts: () => [['drives', 'emotion, reward seeking']] },
  pfc: { text: 'The prefrontal cortex: judgment, planning and impulse control, still developing into the mid-20s as connections are pruned and myelinated (schematic).', facts: () => [['supplies', 'judgment, impulse control'], ['mature', 'mid-20s']] },
  gap: { text: 'The gap between the two: during adolescence, the emotional accelerator develops ahead of the brakes.', facts: () => [['shows up as', 'risk taking, especially with peers']] },
  identity: { text: 'Gender identity: a person’s own sense of gender, built from biology, social learning and the child’s own schemas.', facts: () => [['distinct from', 'sex (biological) and gender roles (cultural)']] },
  bio: { text: 'Biology: sex chromosomes, prenatal hormones that shape the developing brain and body, and the hormones of puberty.', facts: () => [['includes', M.GENDER[0].text]] },
  social: { text: 'Social learning theory: children learn gender by observing and imitating models and by being rewarded or punished for gender-typed behavior.', facts: () => [['includes', M.GENDER[1].text]] },
  schema: { text: 'Gender schema theory: children form concepts of what is masculine and feminine, then organize their thinking and behavior around them.', facts: () => [['includes', M.GENDER[2].text]] },
  sensorimotor: { text: `Sensorimotor stage, ages ${ages(P[0])}: knowing the world by senses and actions. The toy under the blanket is still there: object permanence.`, facts: () => [['hallmark', P[0].mark]] },
  preop: { text: `Preoperational stage, ages ${ages(P[1])}: a block can be a car (symbolic thinking, pretend play), but no logical operations yet.`, facts: () => [['hallmarks', P[1].mark]] },
  concrete: { text: `Concrete operational stage, ages ${ages(P[2])}: two glasses, the same water. Logic about real, concrete things.`, facts: () => [['hallmarks', P[2].mark]] },
  formal: { text: `Formal operational stage, from about ${P[3].from}: a hypothesis branching into possibilities. Abstract and hypothetical reasoning.`, facts: () => [['hallmark', P[3].mark]] },
  climber: { text: 'A child climbing the stages. Piaget held that every child passes through them in the same order; the ages are approximate.', facts: s => { const u = M.U(s, 'piaget'), k = Math.min(3, Math.floor(4 * M.smooth(0.04, 0.86, u))); return [['stage', P[k].name], ['ages', ages(P[k])]]; } },
  glasses: { text: 'Two short, wide glasses and one tall, narrow glass.', facts: () => [['radius, wide', `${M.CONS.rWide}`], ['radius, tall', `${M.CONS.rTall}`]] },
  water: { text: 'The same volume of water, poured from a wide glass into a narrow one: it stands higher, but there is no more of it.', facts: () => [['height ratio', `${M.CONS_RATIO} : 1`], ['volume', 'unchanged']] },
  level: { text: 'The higher water level: what a preoperational child centers on when judging which glass has more.', facts: () => [['judgment', '“the tall one has more”']] },
  beyond: { text: 'What the child cannot do yet, even with help.', facts: () => [['teaches', 'nothing yet']] },
  zone: { text: 'The zone of proximal development: what the child can do with guidance but not alone. Where teaching works.', facts: s => [['skill grown', `${Math.round(100 * M.zpdW(M.U(s, 'zpd')))}% of the loop’s growth`]] },
  scaffold: { text: 'Scaffolding: temporary support from a more skilled person, withdrawn as the child can do more alone.', facts: () => [['examples', 'hints, modeling, breaking a task into steps']] },
  alone: { text: 'What the child can do alone. It grows outward as the zone’s skills are learned.', facts: () => [['theorist', 'Lev Vygotsky']] },
  fluidline: { text: 'Fluid intelligence: reasoning speedily and abstractly about new problems. Declines gradually from early adulthood (schematic).', facts: () => [['examples', 'novel puzzles, speed of processing']] },
  crystline: { text: 'Crystallized intelligence: accumulated knowledge and verbal skill. Holds or rises into later adulthood (schematic).', facts: () => [['examples', 'vocabulary, general knowledge']] },
  sounds: { text: 'Babbling: from about 6 months, spontaneous sounds; at first not tied to the household language, then narrowing to its phonemes.', facts: () => [['example', `‘${L[0].ex}’`]] },
  words: { text: 'Words: one at a time, then telegraphic pairs, then sentences, with overgeneralized grammar along the way.', facts: s => { const k = M.langAt(lang(s)); return [['age', `${Math.floor(lang(s))} months`], ['stage', k < 0 ? 'before babbling' : L[k].name]]; } },
  micro: { text: 'The microsystem: the settings the child is in directly.', facts: () => [['examples', M.ECO[0].ex]] },
  meso: { text: 'The mesosystem: the connections among the microsystems.', facts: () => [['examples', M.ECO[1].ex]] },
  exo: { text: 'The exosystem: settings that affect the child without the child being in them.', facts: () => [['examples', M.ECO[2].ex]] },
  macro: { text: 'The macrosystem: the culture all the other systems sit in.', facts: () => [['examples', M.ECO[3].ex]] },
  links: { text: 'Links between the settings of the microsystem: the mesosystem.', facts: () => [['example', 'a parent-teacher conference']] },
  ecochild: { text: 'The child, at the center: influenced by every system, and influencing the nearest ones in return.', facts: () => [['theorist', 'Urie Bronfenbrenner']] },
  event: { text: 'A parent loses a job. The workplace is in the child’s exosystem; the effect reaches the child through the family.', facts: () => [['from', 'exosystem'], ['through', 'microsystem: the family']] },
  wire: { text: 'Harlow’s wire mother, with a bottle of milk. The infants fed here, then left.', facts: () => [['gave', 'milk'], ['comfort', 'none']] },
  cloth: { text: 'Harlow’s cloth mother, soft and warm but with no milk. The infants clung to her, and ran to her when afraid: contact comfort.', facts: () => [['gave', 'contact comfort'], ['milk', 'none']] },
  infant: { text: 'An infant rhesus monkey: with the cloth mother except to feed.', facts: s => { const p = M.harlowU(M.U(s, 'attach')), t = p.go * (1 - p.back); return [['now', t > 0.5 ? 'feeding at the wire mother' : p.fright > 0.3 ? 'clinging to the cloth mother, afraid' : 'with the cloth mother']]; } },
  fright: { text: 'A frightening mechanical toy. Afraid, the infant ran to the cloth mother, and from that secure base later explored.', facts: () => [['ran to', 'the cloth mother']] },
  eight: { text: 'Erikson’s eight stages, from infancy to old age.', facts: () => [['stages', `${M.ERIKSON.length}`]] },
  crisis: { text: 'The stage the person is in now, with its psychosocial crisis.', facts: s => { const e = M.ERIKSON[M.eriksonAt(s).k]; return [['stage', e.name], ['age', e.age], ['question', e.q]]; } },
  walker: { text: 'A person walking through the life span.', facts: s => [['stage', `${M.eriksonAt(s).k + 1} of ${M.ERIKSON.length}`]] },
  tone: { text: 'The tone: a neutral stimulus at first; after pairing with food, a conditioned stimulus.', facts: s => { const t = trial(s); return [['this trial', t ? (t.tone ? (t.phase === 'before' ? 'NS' : t.phase === 'during' ? 'NS, paired with food' : 'CS') : 'no tone') : '—']]; } },
  food: { text: 'The food: an unconditioned stimulus, which triggers salivation without any learning.', facts: s => { const t = trial(s); return [['this trial', t ? (t.food ? 'UCS' : 'no food') : '—']]; } },
  drool: { text: 'Salivation: the UCR when it follows food, the CR when it follows the tone alone.', facts: s => { const t = trial(s); return [['this trial', t ? (t.drool === 0 ? 'none' : t.food ? 'UCR' : 'CR') : '—']]; } },
  crline: { text: 'The strength of the conditioned response (illustrative): rises in acquisition, falls in extinction, returns weaker after a rest.', facts: s => [['phase', M.acqPhase(M.acqT(M.U(s, 'acq')))]] },
  phases: { text: 'Where the procedure changes: pairing stops, then a rest, then the CS is tested again.', facts: () => [['acquisition', `trials 0–${M.ACQ.acq}`], ['extinction', `trials ${M.ACQ.acq}–${M.ACQ.ext}`], ['recovery', `from trial ${M.ACQ.rest}`]] },
  posR: { text: 'Positive reinforcement: add a desirable stimulus after a behavior, and the behavior becomes more likely.', facts: () => [['example', M.QUAD[0].ex]] },
  negR: { text: 'Negative reinforcement: take away an unpleasant stimulus after a behavior, and the behavior becomes more likely. Not punishment.', facts: () => [['example', M.QUAD[1].ex]] },
  posP: { text: 'Positive punishment: add an unpleasant stimulus after a behavior, and the behavior becomes less likely.', facts: () => [['example', M.QUAD[2].ex]] },
  negP: { text: 'Negative punishment: take away a desirable stimulus after a behavior, and the behavior becomes less likely.', facts: () => [['example', M.QUAD[3].ex]] },
  FR: { text: `Fixed ratio: a reinforcer after every ${S.FR.n}th response. Fast responding, with a pause after each reinforcer (illustrative).`, facts: s => sch('FR', s) },
  VR: { text: `Variable ratio: a reinforcer after an unpredictable number of responses, here about ${Math.round(M.VR_MEAN)} on average. The highest, steadiest rate (illustrative).`, facts: s => sch('VR', s) },
  FI: { text: `Fixed interval: the first response after ${S.FI.every} s is reinforced. Responding slows after each reinforcer and speeds up near the next: a scallop (illustrative).`, facts: s => sch('FI', s) },
  VI: { text: 'Variable interval: the first response after an unpredictable time is reinforced. Slow and steady (illustrative).', facts: s => sch('VI', s) },
  bobo: { text: 'The Bobo doll: an inflatable clown, weighted at the bottom so it bounces back up when hit.', facts: () => [['study', 'Bandura, Ross and Ross, 1961']] },
  model: { text: 'The adult model, acting aggressively toward the doll while the child watches.', facts: () => [['also tested', 'a nonaggressive model; no model']] },
  observer: { text: 'The child: watches, remembers, and later reproduces the model’s acts.', facts: () => [['processes', M.BANDURA.join(', ').toLowerCase()]] },
  hit: { text: 'The aggressive act: modeled by the adult, then imitated by the child, often blow for blow.', facts: s => [['now', M.banU(M.U(s, 'bandura')).walk > 0.5 ? 'the child imitating' : 'the model acting, the child watching']] },
  rewarded: { text: 'Rats with food in the goal box every day: errors fall steadily (illustrative values).', facts: s => [['day', `${Math.floor(day(s))}`], ['errors', M.latRewarded(day(s)).toFixed(1)]] },
  never: { text: 'Rats never rewarded: errors fall only a little. Their behavior shows little learning (illustrative values).', facts: s => [['day', `${Math.floor(day(s))}`], ['errors', M.latNever(day(s)).toFixed(1)]] },
  delayed: { text: `Rats rewarded from day ${M.LAT.rewardDay}: no better than the unrewarded rats until then, and at once as good as the rewarded rats after: latent learning (illustrative values).`, facts: s => [['day', `${Math.floor(day(s))}`], ['errors', M.latDelayed(day(s)).toFixed(1)]] },
  reward: { text: `Day ${M.LAT.rewardDay}: food is placed in the goal box for the third group.`, facts: () => [['shows', 'learning that was already there']] },
};
