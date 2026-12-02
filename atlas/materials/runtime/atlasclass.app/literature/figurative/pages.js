// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every passage comes from model.js (public domain, copied from the sources named there); every
// count the text quotes is computed there from the lines themselves.
import * as M from './model.js';
import { ST } from './world.js';

// a poem with numbered lines ('' starts a new stanza), and a prose passage, each with its source line
const PS = 'font: 16px/1.5 var(--serif); color: var(--strong)';
const src = s => `<p style="font: 12px var(--mono); color: var(--muted)">${s}</p>`;
const poem = (lines, from, start = 1) => {
  let gap = false;
  const li = lines.map(l => { if (!l) { gap = true; return ''; } const s = gap ? ' style="margin-top: .9em"' : ''; gap = false; return `<li${s}>${l}</li>`; }).join('');
  return `<ol class="passage"${start > 1 ? ` start="${start}"` : ''} style="${PS}; padding-left: 2.6em; margin: 8px 0 6px">${li}</ol>${src(from)}`;
};
const prose = (paras, from) => `<blockquote style="${PS}; border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${[].concat(paras).map(p => `<p style="margin: 0 0 .5em">${p}</p>`).join('')}</blockquote>${src(from)}`;
// an essay sentence, set off
const essay = t => `<p style="border-left: 2px solid var(--red); padding-left: 12px; font: 15px/1.45 var(--serif); color: var(--strong)">${t}</p>`;
const T18 = M.META.s18.traits, TB = M.META.burns.traits;
const go = ts => ts.filter(t => t[1]).map(t => t[0]), stay = ts => ts.filter(t => !t[1]).map(t => t[0]);
const list = xs => xs.length < 3 ? xs.join(' and ') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`;
const S = M.senseN;

export const PAGES = [
  {
    kicker: 'Chapter 5', title: 'Figurative language', sub: 'word choice, imagery, comparison and symbol',
    body: `
      <p class="lede">Writers rarely say a thing only once, or only plainly. They choose a word that carries two meanings, set one thing beside another so that its traits rub off, and let an object gather ideas until it stands for them.</p>
      <p>The figure shows the move at the heart of this chapter. Shakespeare sets his beloved (the <b>main subject</b>, red) beside “a summer’s day” (the <b>comparison subject</b>, blue). Traits leave the summer’s day one at a time. Some carry over (${list(go(T18))}); some stay behind (${list(stay(T18))}), and the sonnet’s point is in what stays. Reading a comparison means asking which traits cross, and why.</p>
      <p>The chapter goes from the smallest unit to the largest: literal and figurative meaning; words with more than one meaning; referents and ambiguity; repetition and sound; descriptive words and imagery; simile, metaphor and the role of context; hyperbole, understatement and personification; extended metaphor and the conceit; allusion; symbol and motif; and, last, how to write about a comparison in an essay. Examples come from poems, short fiction and novels, as the exam’s passages do.</p>
      <p>On the AP exam, questions on word choice, imagery and symbols make up 10–13% of the multiple choice, and questions on comparison another 10–13%: together 20–26%. The Poetry Analysis essay leans on this chapter more than any other. Questions never ask you to name a device for its own sake; they ask what the words do.</p>`,
    cam: { target: [ST.meta, 3.2, 0], az: -6, el: 10, dist: 60 }, lit: 'traits', look: {}, scene: 'meta',
    fig: 'Traits carry from one thing to another',
  },
  {
    kicker: '5.A', title: 'Literal and figurative', sub: 'when the words cannot mean only what they say',
    body: `
      <p class="lede">A <b>literal</b> meaning is what the words say at face value. A <b>figurative</b> meaning is what they stand for beyond it. Most figurative language announces itself the same way: taken literally, the words stop making sense.</p>
      ${poem(M.HOPE, 'Emily Dickinson, “Hope is the thing with feathers” (Poems, Second Series, 1891), lines 1–8')}
      <p>Read line 1 literally and you have a bird. Line 2 breaks the literal reading: no bird “perches in the soul”. The song has no words, and it never stops. Each line of context pushes the reading further from a bird and toward a feeling, as the pointer swings in the figure. By line 8, the “little bird” that “kept so many warm” is plainly hope, which comforts people in hard times (“the gale”, “the storm”).</p>
      <p>The skill is to <b>distinguish</b> the two, not to throw the literal away. The bird still matters: hope is small, light, easily overlooked, and yet it sings in a storm. The figurative meaning is built out of the literal one.</p>
      <p>On the exam the stem reads “In context, the phrase … most nearly suggests” or “The phrase … can best be understood as”. Two traps: the <b>too-literal</b> choice (the speaker hears a real bird) and the choice that is figurative but <b>unsupported</b> (hope as a trap or a burden). The key is the reading the surrounding lines allow.</p>
      ${essay('Dickinson makes hope a bird so that it can be small and yet unbeaten: the “little bird” sings “sweetest in the gale”, so hope is strongest exactly when it is most needed.')}`,
    cam: { target: [ST.lit - 2.8, 2.6, 0], az: -6, el: 10, dist: 54 }, lit: 'figurative', look: {}, scene: 'lit',
    fig: 'Context swings the reading',
  },
  {
    kicker: '5.A', title: 'Words with more than one meaning', sub: 'denotation, connotation and the nuance between them',
    body: `
      <p class="lede">A word’s <b>denotation</b> is its dictionary meaning. Its <b>connotations</b> are the associations it brings with it. Words with several meanings, or strong connotations, “add nuance or complexity” to a text.</p>
      ${poem(M.LONDON.slice(0, 4), 'William Blake, “London” (Songs of Experience, 1794; modernized spelling), lines 1–4')}
      <p>“Chartered” denotes something granted a charter: a city’s rights, a company’s license. Charters were documents of liberty. Blake turns the word against itself. If a street is chartered, someone owns it, maps it, hires it out; and in line 2 even the river is chartered, as if nature itself had been bought. In the figure the denotation sits at the core and the connotations ring outward one at a time: ${list(M.CONN.rings)}.</p>
      <p>Line 3 doubles a word too. Blake’s own engraved plate reads “And mark in every face I meet”, a verb (I notice) beside the noun “Marks” in line 4; this edition prints “A mark”. Either way, seeing and scarring become the same act.</p>
      <p>Connotation is the difference between near-synonyms. Scrooge is “covetous”, not “thrifty”: the same habit, judged. When a question asks why a writer chose a word, compare it with the plainer word the writer did not choose.</p>
      <p>Exam stems: “The word … in line 1 most nearly means” (choose the meaning that fits this context, not the most common one) and “The repetition of ‘chartered’ chiefly emphasizes”. A trap: the choice that gives the word’s modern or everyday sense.</p>
      ${essay('By calling even the Thames “chartered”, Blake suggests that nothing in London, not even nature, is free of ownership: the word that once meant liberty now means control.')}`,
    cam: { target: [ST.conn - 1.2, 2.0, 0.6], az: -4, el: 34, dist: 58 }, lit: 'rings', look: {}, scene: 'conn',
    fig: 'One word, rings of meaning',
  },
  {
    kicker: '5.B', title: 'Referents and ambiguity', sub: 'what “it” points back to, and readings that stay open',
    body: `
      <p class="lede">An <b>antecedent</b> is a word, phrase or clause that comes before its <b>referent</b>, the pronoun or noun that points back to it. When a referent could point to more than one antecedent, it is <b>ambiguous</b>, and that changes the interpretation.</p>
      ${prose(M.YGB.filter(Boolean).join(' ').replace('a pink ribbon. “My', 'a pink ribbon.</p><p style="margin: 0 0 .5em">“My'), 'Nathaniel Hawthorne, “Young Goodman Brown” (1835; Mosses from an Old Manse, 1846)')}
      <p>“The young man seized it”: “it” has one antecedent, “something”, and the next clause names it, a pink ribbon. Then “My Faith is gone!” Faith is his wife’s name, and faith is what a Puritan would fear to lose. The sentence means both: he believes his wife has joined the witches, and with her he loses his belief that anyone is good (“There is no good on earth”). The figure sends the phrase to one antecedent, then the other, then both.</p>
      <p><b>Ambiguity</b> more broadly “allows for different readings and understandings of a text by different readers”. Hawthorne builds it in on purpose. Near the end he asks: “Had Goodman Brown fallen asleep in the forest and only dreamed a wild dream of a witch-meeting? Be it so if you will.” Frost’s speaker says he “shall be telling this with a sigh”: of regret, of contentment, or of a man who knows his story is a little untrue.</p>
      <p>On the exam: “The pronoun ‘it’ in line 6 refers to” (trap: the nearest noun, not the right one). For ambiguity, a good answer does not pick one reading and discard the other; it explains what holding both does.</p>
      ${essay('Because “Faith” names both his wife and his belief, Brown’s cry fuses a private loss with a spiritual one, so that losing trust in one person becomes losing trust in everyone.')}`,
    cam: { target: [ST.fork - 1.8, 2.8, 0], az: -6, el: 10, dist: 54 }, lit: 'refer', look: {}, scene: 'fork',
    fig: 'One phrase, two antecedents',
  },
  {
    kicker: '5.B', title: 'Repetition and sound', sub: 'emphasis by echo: repeated words, alliteration',
    body: `
      <p class="lede">Words or phrases “may be repeated to emphasize ideas or associations”. <b>Alliteration</b>, the same first sound in nearby words, ties those words together and stresses what they share.</p>
      ${poem(M.LONDON, 'William Blake, “London” (1794), lines 1–8')}
      <p>The figure counts them off the lines. “Every” comes ${M.N_EVERY} times in eight lines: every face, every cry, every man, every voice, every ban. Repetition turns one sight into a whole city; no one escapes. Then the m- sounds, ${M.N_M} of them: “mark … meet … Marks … marks … man … mind-forged manacles”. Alliteration links the marks on faces to the “manacles” the speaker hears, and “mind-forged” says who made the chains: the people’s own minds.</p>
      <p>Prose repeats, too. Dickens opens a novel with a chain of paired clauses:</p>
      ${prose(M.CITIES, 'Charles Dickens, A Tale of Two Cities (1859), the opening')}
      <p>Each pair repeats a frame (“it was the … of …”) and reverses its content, so the repetition itself argues that the age was both at once.</p>
      <p>You will not be asked to label meter or rhyme schemes. You may be asked what a repetition or a sound pattern does: “The repetition of ‘every’ in lines 5–7 chiefly serves to”. The answer names an effect (universality, insistence, a growing intensity), not the device.</p>
      ${essay('Blake’s “every”, repeated through the second stanza, makes the suffering universal, and the alliteration of “mind-forged manacles” binds the marks he sees to chains no one forged but the people themselves.')}`,
    cam: { target: [ST.echo - 1.8, 2.4, 0], az: -6, el: 10, dist: 46 }, lit: 'every', look: {}, scene: 'echo',
    fig: 'Counting the echoes',
  },
  {
    kicker: '5.D', title: 'Descriptive words and sensory imagery', sub: 'adjectives and adverbs; images for the senses',
    body: `
      <p class="lede">Descriptive words, such as adjectives and adverbs, qualify the things they describe and shape how a reader meets them. They also build <b>sensory imagery</b>: language that reaches sight, sound, touch, taste or smell.</p>
      ${prose(M.CAROL, 'Charles Dickens, A Christmas Carol (1843), Stave One')}
      <p>Seven descriptive words pile on Scrooge before a single action: “squeezing, wrenching, grasping, scraping, clutching, covetous, old”. Five of them are verbs turned into adjectives, so even at rest he is gripping something. The narrator’s judgment arrives through the modifiers.</p>
      ${poem(M.OWEN, 'Wilfred Owen, “Dulce et Decorum Est” (Poems, 1920), lines 1–14')}
      <p>Owen’s images in the figure fall into bins: ${S('sight')} of sight, ${S('sound')} of sound, ${S('body')} of touch and the body. The body wins: “Bent double”, “Knock-kneed”, “limped on, blood-shod”. The soldiers are experienced through aching, failing bodies, and sight comes last and dim, “through the misty panes”.</p>
      <p>An image “can be literal or it can be a form of a comparison”. “Bent double” is literal; “like old beggars under sacks” is an image and a simile at once, and it ages young men into beggars.</p>
      <p>Exam stems: “The imagery in lines 1–8 chiefly emphasizes”, “The descriptive details … serve primarily to”. Distractors name a sense the lines do not use, or an effect (heroism, excitement) the details work against.</p>
      ${essay('Owen’s imagery is first of all bodily (“Knock-kneed”, “blood-shod”, “lame”), so the reader feels the march as exhaustion before seeing anything, and the glory the title promises never appears.')}`,
    cam: { target: [ST.senses - 1.9, 2.6, 0], az: -6, el: 10, dist: 50 }, lit: 'bins', look: {}, scene: 'senses',
    fig: 'Images, by sense',
  },
  {
    kicker: '5.D', title: 'Imagery as a pattern', sub: 'many images, one idea',
    body: `
      <p class="lede">A collection of images, <b>imagery</b>, can emphasize an idea in part of a text or all through it. One image is a detail; a pattern of them is an argument.</p>
      ${poem(M.AUTUMN, 'John Keats, “To Autumn” (1820), lines 1–11')}
      <p>Almost every line adds weight. Autumn and the sun “load and bless” the vines; the apples “bend” the trees; fruit is filled “to the core”; the gourd swells, the hazel shells are plumped, flowers keep budding “more, / And still more”. The figure drops each image of plenty into one vessel, the stanza, until the last one, “o’er-brimm’d”, sits above the rim.</p>
      <p>The pattern has a turn inside it. Fullness is ripeness, and ripeness is the point just before decay. The bees “think warm days will never cease”, which tells us they will. Keats’s later stanzas move from plenty toward ending: the “soft-dying day”, the “stubble-plains”, the “gathering swallows”. Read the pattern and you see the poem’s shape: it celebrates autumn because it is the end.</p>
      <p>On the exam, a pattern question looks like “The images in lines 3–8 have in common” or “Throughout the passage, the imagery of … suggests”. Find what the images share, then ask what changes in the pattern, and where.</p>
      ${essay('Keats crowds his first stanza with images of fullness, fruit loaded, bent, swelled and “o’er-brimm’d”, so that abundance itself becomes a warning: the season has filled to the point where it can only empty.')}`,
    cam: { target: [ST.pattern - 3.5, 2.6, 0], az: -6, el: 12, dist: 46 }, lit: 'fullness', look: {}, scene: 'pattern',
    fig: 'Filled past the brim',
  },
  {
    kicker: '6.A', title: 'Simile', sub: 'main subject, comparison subject, and what transfers',
    body: `
      <p class="lede">A <b>simile</b> uses “like” or “as” to liken two things, in order to transfer the traits or qualities of one to the other. The thing being described is the <b>main subject</b>; the thing it is compared to is the <b>comparison subject</b>.</p>
      ${poem(M.BURNS, 'Robert Burns, “A Red, Red Rose” (1794), lines 1–12')}
      <p>Main subject: “my Luve”. Comparison subject: “a red, red rose, / That’s newly sprung in June”. In the figure the rose offers its traits: ${list(go(TB))} cross to the beloved; ${list(stay(TB))} stay behind. Nothing in the song asks for thorns. And the poem itself rules out wilting: the speaker will love “Till a’ the seas gang dry”.</p>
      <p>The second simile adds what the rose cannot: “like the melodie / That’s sweetly play’d in tune”. A rose is seen; a melody is heard, and it is in tune, in harmony. Two comparison subjects make the love both beautiful and harmonious.</p>
      <p>The function “relies on the selection of the objects being compared as well as the traits”. Owen’s soldiers, “like old beggars under sacks”, could have been compared to anything; he chose the poorest, most bent figures he could find. The choice is the meaning.</p>
      <p>Exam stems: “The simile in lines 1–2 serves to”, “The comparison of … to … emphasizes”. Wrong answers transfer the wrong trait (the rose’s fragility) or describe the comparison subject instead of the main subject.</p>
      ${essay('By likening his love to a rose “newly sprung in June”, Burns gives it the rose’s freshness and color, and then, by vowing it will outlast the seas, refuses the rose’s brief life.')}`,
    cam: { target: [ST.meta, 3.2, 0], az: 6, el: 8, dist: 54 }, lit: 'comp', look: { sim: 1 }, scene: 'meta',
    fig: 'A simile: traits from a rose',
  },
  {
    kicker: '6.B', title: 'Metaphor', sub: 'a comparison without “like”, and the traits it chooses',
    body: `
      <p class="lede">A <b>metaphor</b> implies a likeness between two usually unrelated things to reveal or stress something about one of them, “though the differences between the two may also be revealing”. Like a simile, it has a main subject and a comparison subject.</p>
      ${poem(M.S18, 'William Shakespeare, Sonnet 18 (1609)')}
      <p>Main subject: “thee”. Comparison subject: “a summer’s day”. Readers bring what they already know of summer: warmth, beauty, ease. Shakespeare lets only some of it across. The beloved is “more lovely and more temperate”, and fair. Then he lists what stays behind: “Rough winds”, a “lease” “all too short”, a sun “too hot” or “dimm’d”, and above all fading. The figure plays that sorting.</p>
      <p>A metaphor focuses not on the objects but on “the particular traits” of them. Here the differences are the argument: the beloved has a summer that will not end, “thy eternal summer shall not fade”, because the poem itself preserves it (“So long lives this, and this gives life to thee”). The sonnet starts by comparing a person to summer and ends by claiming that poetry beats time.</p>
      <p>Exam stems: “The speaker’s comparison in line 1 is primarily developed by”, “In lines 9–12 the speaker suggests that the beloved differs from a summer’s day in that”. A trap: assuming every trait of the comparison subject transfers.</p>
      ${essay('Shakespeare compares the beloved to a summer’s day only to show what the comparison cannot hold: summer is windy, short and fading, while the beloved’s “eternal summer” lasts, because the sonnet keeps it.')}`,
    cam: { target: [ST.meta, 3.4, 0], az: -10, el: 12, dist: 51 }, lit: 'main', look: {}, scene: 'meta',
    fig: 'What carries over, and what stays',
  },
  {
    kicker: '6.B', title: 'Context decides', sub: 'what a comparison transfers depends on what surrounds it',
    body: `
      <p class="lede">The same comparison can carry different traits. What is happening in the text determines what transfers, and a comparison can carry a perspective as well as a meaning.</p>
      <p>Take a sentence written for Atlas: “He was a lion.” Said of a soldier at the gate, it means courage. Said of a guest at a buffet, it means greed. The comparison subject is the same; the context chooses the trait.</p>
      ${poem(M.HUGHES, 'Langston Hughes, “Mother to Son” (The Crisis, 1922), lines 1–13')}
      <p>A crystal stair could be fragile, clear as glass, smooth and polished, grand and costly. The lines that follow decide which. “Tacks”, “splinters”, “boards torn up”, “no carpet”: every detail is a stair that is rough, cheap and unfinished. So the traits that matter are smoothness and grandeur, the stair of a wealthy house, and the metaphor is negative: life “ain’t been” that. In the figure the context lines light first, and only those two traits pass through them.</p>
      <p>The perspective comes with it. The mother does not complain about the stair; she keeps “a’climbin’ on”, “reachin’ landin’s”, “turnin’ corners”. The metaphor carries her attitude: hard-won endurance, offered to her son as an example.</p>
      <p>On the exam, the right answer for a comparison is the one the passage around it supports. Before choosing, reread two lines before and after.</p>
      ${essay('Hughes defines life by what it is not, a “crystal stair”, and the tacks, splinters and missing carpet that follow make the missing trait clear: the mother’s life has had none of the smoothness wealth buys, and she has climbed it anyway.')}`,
    cam: { target: [ST.ctx - 1.8, 2.8, 0], az: -6, el: 10, dist: 60 }, lit: 'gate', look: {}, scene: 'ctx',
    fig: 'Context lets some traits through',
  },
  {
    kicker: '5.B', title: 'Hyperbole and understatement', sub: 'making a trait larger or smaller than the fact',
    body: `
      <p class="lede"><b>Hyperbole</b> exaggerates; <b>understatement</b> minimizes. Either one focuses attention on the trait it distorts and conveys a perspective on it.</p>
      ${poem(M.BURNS.slice(5, 14), 'Robert Burns, “A Red, Red Rose” (1794), lines 5–12', 5)}
      <p>No love lasts until the seas run dry or the rocks melt in the sun. Burns knows it, and so does the reader. The exaggeration is not a lie but a measure: it says how the love feels from inside, larger than any natural limit. In the figure the red column grows far past the plain fact.</p>
      ${poem(M.S130.slice(0, 1), 'William Shakespeare, Sonnet 130 (1609), line 1')}
      ${poem(M.S130.slice(1), 'the same sonnet, lines 11–14', M.S130_AT[1])}
      <p>Shakespeare goes the other way. Poets of his day compared their mistresses’ eyes to suns and their walk to a goddess’s. Sonnet 130 shrinks every trait to its plain size: her eyes are “nothing like the sun”, and “when she walks, treads on the ground”. The understatement mocks the inflated conventions, “false compare”, and in the couplet turns into a stronger compliment: a real woman, loved as she is, is “as rare” as any of those goddesses.</p>
      <p>Exam stems: “The hyperbole in lines 7–10 chiefly serves to”, “The speaker’s understatement in line 12 suggests”. The trap is reading the distortion literally (the speaker expects the seas to dry) or missing the tone it sets (sincere, ironic, mocking).</p>
      ${essay('Burns measures his love by the impossible, “Till a’ the seas gang dry”, while Shakespeare measures his by the plain fact, a woman who “treads on the ground”; one exaggerates to show depth of feeling, the other understates to show that real love needs no exaggeration.')}`,
    cam: { target: [ST.scale, 2.4, 0], az: -6, el: 8, dist: 38 }, lit: 'hyper', look: {}, scene: 'scale',
    fig: 'Larger, and smaller, than life',
  },
  {
    kicker: '6.C', title: 'Personification', sub: 'human traits for things, and things’ traits for people',
    body: `
      <p class="lede"><b>Personification</b> is a comparison that gives a human trait to a nonhuman object, entity or idea, and so characterizes it.</p>
      ${poem(M.CHARIOT, 'Emily Dickinson, “Because I could not stop for Death” (“The Chariot”, Poems, 1890), lines 1–8')}
      <p>Death is “kindly”, he “stopped for me”, “knew no haste”, and the speaker puts away her work “For his civility”. In the figure each human quality lands on Death, and a gentleman caller takes shape around him. Personification here does more than decorate: it makes the most feared thing courteous and patient, a suitor taking a lady for a drive, and so lets the poem treat dying calmly, even strangely pleasantly. That calm is the poem’s unsettling tone.</p>
      <p>Keats does the same for a season: in the second stanza of “To Autumn” Autumn sits “careless on a granary floor, / Thy hair soft-lifted by the winnowing wind”, a harvest worker resting.</p>
      <p>The reverse move also characterizes. When a writer gives a person the qualities of a nonhuman object, the narrator or speaker “communicates an attitude about that person”. Dickens’s Scrooge is “Hard and sharp as flint, from which no steel had ever struck out generous fire; secret, and self-contained, and solitary as an oyster.” The figure gives him a stone shell. Flint will make a spark only when struck; Scrooge never has. The narrator’s scorn is in the stone.</p>
      <p>Exam stems: “The personification of death in lines 1–4 primarily serves to”, “The comparison of Scrooge to flint suggests the narrator regards him as”. A trap: calling the effect “frightening” when the human traits given are kind.</p>
      ${essay('By making Death a courteous driver who “kindly stopped”, Dickinson replaces terror with civility, so that the speaker’s journey to the grave feels less like an ending than a drive she did not have time to refuse.')}`,
    cam: { target: [ST.pers - 0.6, 3.0, 0], az: -6, el: 8, dist: 52 }, lit: 'death', look: {}, scene: 'pers',
    fig: 'Death made a gentleman',
  },
  {
    kicker: '6.B', title: 'Extended metaphor and the conceit', sub: 'one comparison, developed through a whole poem',
    body: `
      <p class="lede">An <b>extended metaphor</b> is a comparison of main subject and comparison subject that persists through part or all of a text and grows through added details, similes and images. Its meaning, too, depends on context. A <b>conceit</b> is an extended metaphor, usually in poetry, that develops a complex comparison in a surprising or paradoxical way, often between the natural world and an individual.</p>
      ${poem(M.DONNE.slice(30), 'John Donne, “A Valediction: forbidding mourning” (1633; Grierson’s old-spelling text), lines 25–36', 25)}
      <p>A man about to travel tells his wife not to weep. Their two souls, he argues, are like a pair of drawing compasses: two legs, one instrument. Donne then works the comparison out detail by detail, as the figure does. She is the “fixt foot” in the center; when he roams, her leg “leanes, and hearkens after it”, and stands upright again “as that comes home”. Her steadiness keeps his path true, “Thy firmnes makes my circle just”, and a compass circle ends where it began, as he will return to her.</p>
      <p>The surprise is the point. A compass is cold, mathematical, a tool; love poems compare women to roses. Donne’s choice says their love is not of the senses (“Dull sublunary lovers love / (Whose soule is sense)”) but of the mind, precise and unbreakable. Earlier the poem compares their souls to gold “to ayery thinnesse beate”: separation stretches their love without breaking it. Hughes’s crystal stair is an extended metaphor too: tacks, landings and corners all extend it.</p>
      <p>The exam does not ask you to label a conceit. It asks how a comparison develops: “The comparison in lines 25–36 is extended primarily through”, “The image of the circle in line 35 suggests”.</p>
      ${essay('Donne extends his compass through three stanzas so that every motion becomes a promise: her fixed foot leans after his, her firmness makes his circle “just”, and the circle’s return to its start becomes his return to her.')}`,
    cam: { target: [ST.chain - 1.2, 4.0, 0], az: -8, el: 20, dist: 61 }, lit: 'compass', look: {}, scene: 'chain',
    fig: 'Two souls as one compass',
  },
  {
    kicker: '6.D', title: 'Allusion', sub: 'a reference outside the text, and what it brings back',
    body: `
      <p class="lede">An <b>allusion</b> refers to something outside the text: a literary work, including myths and sacred texts; a painting or a piece of music; or a person, place or event. Because writer and reader share knowledge of it, the allusion brings emotional or intellectual associations with it.</p>
      ${poem(M.NIGHT1, 'John Keats, “Ode to a Nightingale” (1820), lines 1–4')}
      ${poem(M.NIGHT7, 'the same poem, lines 61–67', 61)}
      <p>“Lethe-wards” points to Greek myth: Lethe is the river of forgetting in the underworld. In one word, the speaker’s numbness becomes a drift toward oblivion and death. “The sad heart of Ruth” points to the Book of Ruth: a Moabite widow who left her own people to follow her mother-in-law to Bethlehem and gleaned grain in the fields of Bethlehem. Keats never retells the story; the allusion brings back exile, homesickness and loyalty in a line (“corn”, in British use, is grain). In the figure, each phrase opens a thread to its source, and the associations travel back.</p>
      <p>Titles allude, too. Owen’s “Dulce et Decorum Est” quotes the Roman poet Horace: “it is sweet and fitting to die for one’s country”. The poem ends by calling that line “The old Lie”.</p>
      <p>On the exam, you will not need to know an obscure source; the passage or a footnote will give what you need. The question is what the reference does: “The reference to Ruth in lines 65–67 serves primarily to”. Distractors summarize the source instead of saying what it adds to the poem.</p>
      ${essay('Keats sets the nightingale’s song in the ear of Ruth, “sick for home” amid “the alien corn”, so the bird’s timeless voice is heard by exiles across the ages, and the speaker’s own longing joins a long human sorrow.')}`,
    cam: { target: [ST.allu - 0.8, 2.8, -0.8], az: -8, el: 14, dist: 56 }, lit: 'thread', look: {}, scene: 'allu',
    fig: 'Threads to outside the text',
  },
  {
    kicker: '5.C', title: 'Symbol', sub: 'an object that comes to stand for an idea',
    body: `
      <p class="lede">When a material object comes to represent an idea, it becomes a <b>symbol</b>. A symbol can mean different things to different readers and in different contexts.</p>
      <p>Some symbols are <b>conventional</b>: readers bring associations before they start (a dove for peace, dawn for a new beginning, a rose for love). Others are <b>contextual</b>: they come to mean something only through their use in one text.</p>
      <p>The scarlet letter is both. It begins as the Puritans’ conventional sign of sin, an A on Hester Prynne’s breast. Hawthorne then lets it gather meanings, as the figure stacks them chapter by chapter:</p>
      <ul>${M.LETTER.map(l => `<li>chapter ${l.ch}: “${l.words}”</li>`).join('')}</ul>
      <p>By the last chapter, the letter has “ceased to be a stigma” and become “a type of something to be sorrowed over, and looked upon with awe, yet with reverence too.” The object never changes; what the town sees in it does. And how characters read a symbol shows their attitudes: the townspeople who “refused to interpret the scarlet A by its original signification” have softened toward Hester.</p>
      <p>Fitzgerald’s green light is purely contextual. Nick first sees “${M.GATSBY[0].words}”. By chapter ${M.GATSBY[1].ch}, with Daisy beside him, “${M.GATSBY[1].words}” In the last chapter: “${M.GATSBY[2].words}” A light on a dock becomes a dream, shrinks back to a light, and grows into the future itself.</p>
      <p>Settings can be symbols too: see Chapter 2, Setting. On the exam: “The scarlet letter functions in the passage primarily as” (the answer is tied to this passage, not to the whole novel unless given).</p>
      ${essay('Hawthorne keeps the letter the same and changes its readers: the A that marked Hester’s shame comes to stand for “Able” and finally for reverence, so the symbol records the town’s change of heart more than hers.')}`,
    cam: { target: [ST.sym, 3.6, 0.6], az: -6, el: 12, dist: 44 }, lit: 'meanings', look: {}, scene: 'sym',
    fig: 'A symbol gathering meanings',
  },
  {
    kicker: '5.C', title: 'Motif and symbolic characters', sub: 'an object that recurs; a character who stands for an idea',
    body: `
      <p class="lede">A <b>motif</b> is a unified pattern of recurring objects or images that emphasizes a significant idea in large parts of, or all through, a text. Where a symbol is one object meaning more, a motif is an object coming back.</p>
      <p>In “Young Goodman Brown” the pink ribbons of Faith’s cap recur ${M.RIBBONS.length} times. The figure runs down the story’s ${M.YGB_PARAS.length} paragraphs (each bar one paragraph, as long as the real one) and pulls out each ribbon where it falls:</p>
      <ul>${M.RIBBONS.map(r => `<li>“${r.words}”: ${r.means}</li>`).join('')}</ul>
      <p>Pink is a color of youth and innocence, and the ribbons are what Brown sees of his wife as he leaves. When one flutters down in the forest, the innocence he trusted seems to fall with it; when he returns and sees them again, he can no longer believe in what they meant. The motif tracks the loss.</p>
      <p>When a character comes to represent an idea, that character becomes <b>symbolic</b>; some symbolic characters are so common they are archetypal. Faith is named for what she represents (“Faith, as the wife was aptly named”), so losing her and losing faith are one event. The exam will not ask you to identify or label archetypes.</p>
      <p>Motif questions often span a whole passage: “The recurring references to … serve to”, “Over the course of the passage, the image of … changes from … to”. Track each recurrence and what has changed around it.</p>
      ${essay('Hawthorne returns to Faith’s pink ribbons at the parting, in the forest and at the homecoming, so the same small object marks each stage of Brown’s fall: trust, doubt, despair, and a coldness that cannot be undone.')}`,
    cam: { target: [ST.motif, 5.2, 0], az: -4, el: 8, dist: 58 }, lit: 'ribbons', look: {}, scene: 'motif',
    fig: 'The ribbons, recurring',
  },
  {
    kicker: '6.B', title: 'Writing about a comparison', sub: 'name the traits, not just the device',
    body: `
      <p class="lede">Multiple comparisons can combine and affect one another in complex ways. An essay that does justice to them names what each one transfers and how they build.</p>
      ${poem(M.S73, 'William Shakespeare, Sonnet 73 (1609)')}
      <p>Three comparison subjects, one main subject (“me”): ${M.S73_IMG.map(c => c.comp).join('; ')}. Each is a shorter span than the last: a season, then the hour after sunset, then a fire burning on its own ashes. The figure lines them up and shows each one ending sooner; the speaker’s time is running out faster with every quatrain. And each adds a trait: autumn gives bareness and cold, twilight gives the coming of “black night”, “Death’s second self”, and the fire gives the strangest one, that the speaker is “Consum’d with that which it was nourish’d by”: life itself uses life up. The couplet turns to the listener: knowing this “makes thy love more strong”.</p>
      <p>How to write about a comparison:</p>
      <ul>
        <li><b>Name both subjects</b>: the main subject and the comparison subject.</li>
        <li><b>Name the traits that transfer</b>, and if it matters, the ones that do not.</li>
        <li><b>Say what the transfer does</b> for the text’s larger idea or the speaker’s attitude.</li>
        <li><b>For several comparisons, say how they relate</b>: they build, narrow, contrast, or one corrects another.</li>
      </ul>
      <p>Weak (names the device only): “Shakespeare uses metaphors of autumn, twilight and fire.”</p>
      ${essay('Shakespeare compares himself to autumn, then to twilight, then to a dying fire, each a shorter span than the last, so that the speaker’s remaining time seems to shrink as the poem goes on, and the couplet’s plea to “love that well” grows more urgent with each quatrain.')}
      <p>The strong sentence earns evidence-and-commentary credit on the Poetry Analysis rubric because its commentary explains how the choices build meaning. A thesis that also names the complexity (the comparisons console as they warn) reaches toward the sophistication point.</p>`,
    cam: { target: [ST.s73 - 2.2, 3.0, 0], az: -6, el: 8, dist: 55 }, lit: 'images', look: {}, scene: 's73',
    fig: 'Three endings, each sooner',
  },
];

const ech = s => M.echoU(M.U(s, 'echo'));
export const PLATES = {
  comp: { text: 'The comparison subject: the thing the main subject is compared to. Its traits are on offer; the text decides which carry.', facts: () => [['Sonnet 18', M.META.s18.comp], ['Burns', M.META.burns.comp]] },
  main: { text: 'The main subject: the thing the comparison describes. It takes only the traits the text sends.', facts: () => [['Sonnet 18', M.META.s18.main], ['Burns', M.META.burns.main]] },
  traits: { text: 'Each trait leaves the comparison subject in turn. Red carries over to the main subject; blue tries, and returns.', facts: () => [['Sonnet 18, carried', go(T18).join(', ')], ['Sonnet 18, left', stay(T18).join(', ')]] },
  hopeText: { text: 'Dickinson’s poem: line 1 is the phrase; lines 2–4 (blue as they light) are the context that rules out a literal bird.', facts: () => [['lines', `${M.HOPE.filter(Boolean).length}`], ['published', '1891']] },
  literal: { text: 'The literal reading: a real bird with feathers. Line 2 breaks it: no bird perches in the soul.', facts: () => [['reading', M.LIT.literal]] },
  figurative: { text: 'The figurative reading the context requires: hope, given a bird’s smallness, song and endurance.', facts: () => [['reading', M.LIT.figurative]] },
  londonText: { text: 'Blake’s first stanza; the two lines with “chartered” marked.', facts: () => [['published', '1794, Songs of Experience']] },
  word: { text: 'The word itself, with its denotation (blue) at the core.', facts: () => [['denotation', M.CONN.core]] },
  rings: { text: 'The connotations the poem gives the word, ringing outward one at a time.', facts: () => M.CONN.rings.map((r, i) => [`${i + 1}`, r]) },
  ygbText: { text: 'Hawthorne’s forest scene, as Gutenberg prints its lines. Blue: “it” and its antecedent. Red: “My Faith is gone!”', facts: () => [['story', '1835']] },
  wife: { text: 'One antecedent of “My Faith”: his wife, named Faith.', facts: () => [['', '“Faith, as the wife was aptly named”']] },
  belief: { text: 'The other: his faith, his belief that there is good in the world.', facts: () => [['', '“There is no good on earth”']] },
  refer: { text: 'Each arrow is a reference from a word back to what it names.', facts: s => [['now', M.forkStep(M.U(s, 'fork'))]] },
  londonLeaf: { text: 'Blake’s first two stanzas. Red: the lines with “every”; blue: the m- words.', facts: () => [['“every”', `${M.N_EVERY} times`], ['m- words', `${M.N_M}`]] },
  every: { text: 'Repetition: each “every” counted off the lines, one token each.', facts: s => [['counted', `${Math.min(ech(s).every, M.N_EVERY)} of ${M.N_EVERY}`]] },
  mwords: { text: 'Alliteration: mark, meet, Marks, marks, man, mind-forged, manacles.', facts: s => [['counted', `${Math.min(ech(s).m, M.N_M)} of ${M.N_M}`]] },
  owenText: { text: 'Owen’s first two stanzas; each line is marked in the colour of the sense its image reaches.', facts: () => [['lines', `${M.OWEN.filter(Boolean).length}`]] },
  bins: { text: 'The senses Owen reaches, one token per line: the body most of all.', facts: () => M.SENSES.map(k => [k, `${S(k)} lines`]) },
  autumnText: { text: 'Keats’s first stanza, with each image of plenty marked as it fills the vessel.', facts: () => [['images of plenty', `${M.FULL.length} of ${M.AUTUMN.length} lines`]] },
  fullness: { text: 'The pattern: every image adds to one idea, fullness, until the last sits above the brim, “o’er-brimm’d”.', facts: () => [['images', `${M.FULL.length}`]] },
  hughesText: { text: 'Hughes’s first thirteen lines. Red: the metaphor; blue: the context lines that decide it.', facts: () => [['published', 'The Crisis, December 1922']] },
  stair: { text: 'The comparison subject: a crystal stair, the staircase of a grand house.', facts: () => [['offers', M.CTX.traits.map(t => t[0]).join('; ')]] },
  gate: { text: 'The context: tacks, splinters, boards torn up, no carpet. It lets through only the traits it contrasts with.', facts: () => [['lets through', go(M.CTX.traits).join('; ')], ['keeps out', stay(M.CTX.traits).join('; ')]] },
  life: { text: 'The main subject, “life for me”, which “ain’t been” a crystal stair: it lacks those traits.', facts: () => [['attitude', 'endurance, not complaint']] },
  ctraits: { text: 'The stair’s traits, sent one at a time; the context decides which arrive.', facts: () => [['arrive', go(M.CTX.traits).join('; ')]] },
  plain: { text: 'The plain fact, at its true size: the ghost outline beside each column.', facts: () => [['size', '1×']] },
  hyper: { text: 'Hyperbole: Burns’s love, measured against seas running dry and rocks melting.', facts: s => [['size', `${(1 + (M.SCALE.up - 1) * M.scaleW(M.U(s, 'scale'))).toFixed(1)}×`]] },
  under: { text: 'Understatement: Shakespeare’s mistress, who “treads on the ground” like anyone.', facts: s => [['size', `${(1 + (M.SCALE.down - 1) * M.scaleW(M.U(s, 'scale'))).toFixed(2)}×`]] },
  death: { text: 'Death, a nonhuman idea, taking on a gentleman’s shape as each human quality lands.', facts: () => [['qualities', M.DEATH.join('; ')]] },
  human: { text: 'The human qualities Dickinson gives Death.', facts: () => M.DEATH.map((d, i) => [`${i + 1}`, d]) },
  scrooge: { text: 'The reverse: a person given a stone’s and a shellfish’s qualities, and the narrator’s attitude with them.', facts: () => [['qualities', M.SCROOGE.join('; ')]] },
  donneText: { text: 'Donne’s whole poem; the three compass stanzas light in turn.', facts: s => [['now', M.chainStep(M.U(s, 'chain'))]] },
  compass: { text: 'The conceit: red, her soul, the fixed foot; blue, his, the foot that roams. One joint: one love.', facts: s => [['now', M.chainStep(M.U(s, 'chain'))]] },
  circle: { text: 'The circle his foot draws, “just” because hers is firm, ending where it began.', facts: s => [['drawn', `${Math.round(100 * M.chainU(M.U(s, 'chain')).turn)}%`]] },
  keatsText: { text: 'Keats’s opening and his seventh stanza; the alluding lines light as their threads open.', facts: () => M.ALLU.map(a => [a.words, M.SOURCES[a.src]]) },
  sources: { text: 'What an allusion can point to: myth and sacred texts, art and music, people, places and events.', facts: () => M.ALLU.map(a => [M.SOURCES[a.src], a.words]) },
  thread: { text: 'The allusion: a thread from the phrase to its source, and the associations that come back.', facts: () => M.ALLU.map(a => [a.words, a.brings.join(', ')]) },
  letter: { text: 'The scarlet A: the same object from first chapter to last.', facts: () => [['novel', '1850, 24 chapters']] },
  meanings: { text: 'What the letter is called as the novel goes on, one plate per meaning.', facts: s => M.LETTER.slice(0, M.symN(M.U(s, 'sym'))).map(l => [`ch. ${l.ch}`, `“${l.words}”`]) },
  novel: { text: 'The novel’s chapters; red ticks where the letter gains a meaning.', facts: s => [['chapter', `${Math.floor(M.symCh(M.U(s, 'sym')))} of ${M.CHAPTERS}`]] },
  story: { text: 'The whole story, one bar per paragraph, each as long as the real one.', facts: s => [['paragraph', `${Math.round(M.motifP(M.U(s, 'motif'))) + 1} of ${M.YGB_PARAS.length}`]] },
  ribbons: { text: 'The motif: each time the ribbons recur, and what is happening around them.', facts: s => M.RIBBONS.slice(0, M.motifN(M.U(s, 'motif'))).map(r => [`¶ ${r.p + 1}`, r.means]) },
  faith: { text: 'Faith: a wife, and a symbolic character named for what Brown stands to lose.', facts: () => [['', '“Faith, as the wife was aptly named”']] },
  s73Text: { text: 'Sonnet 73: three quatrains, each one comparison (blue), and the couplet (red).', facts: () => [['quatrains', `${M.S73_IMG.length}`]] },
  images: { text: 'The three comparison subjects, each a shorter span with its last part red.', facts: () => M.S73_IMG.map(c => [c.comp, `lines ${c.lines[0] + 1}–${c.lines[3] + 1}`]) },
  speaker: { text: 'The main subject, the speaker: each comparison lands on him the same trait, nearness to the end.', facts: () => [['couplet', '“love that well”']] },
};
