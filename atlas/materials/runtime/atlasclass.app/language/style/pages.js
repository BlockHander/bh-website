// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every passage is quoted verbatim from a public-domain text fetched for this chapter (URL beside it);
// sentences without a source were written for Atlas and the page says so. Figure words and weights come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

// a passage, set off, with its source on the line below
const q = (t, who) => `<blockquote>${t}<span class="who">${who}</span></blockquote>`;
const E = M.EXAM, J = M.JOINTS, C = M.COMPARE;
const PAINE = 'Thomas Paine, <i>The American Crisis</i>, No. I, December 1776';   // https://www.gutenberg.org/cache/epub/3741/pg3741.txt
const DOUG = 'Frederick Douglass, <i>Narrative of the Life of Frederick Douglass</i>, 1845, chapter VI';   // https://www.gutenberg.org/cache/epub/23/pg23.txt
const FDR33 = 'Franklin D. Roosevelt, first inaugural address, March 4, 1933';   // https://www.presidency.ucsb.edu/documents/inaugural-address-8
const FDR41 = 'Franklin D. Roosevelt, address to Congress, December 8, 1941';   // https://www.presidency.ucsb.edu/documents/address-congress-requesting-declaration-war-with-japan
const JFK = 'John F. Kennedy, inaugural address, January 20, 1961';   // https://www.presidency.ucsb.edu/documents/inaugural-address-2
const EMER = 'Ralph Waldo Emerson, “Self-Reliance,” 1841';   // https://www.gutenberg.org/cache/epub/2944/pg2944.txt
const WALDEN = 'Henry David Thoreau, <i>Walden</i>, 1854';   // https://www.gutenberg.org/cache/epub/205/pg205.txt
const SWIFT = 'Jonathan Swift, <i>A Modest Proposal</i>, 1729';   // https://www.gutenberg.org/cache/epub/1080/pg1080.txt
const scaleTable = `<table class="data"><tr><th>word</th><th>connotation</th></tr>${M.SCALE.map(s => `<tr><td>${s.w}</td><td>${M.feel(s.c)}</td></tr>`).join('')}</table>`;
const jointTable = `<table class="data"><tr><th>mark</th><th>what it says about the two parts</th></tr>${J.map(j => `<tr><td>${j.mark} (${j.sign.trim()})</td><td>${j.job}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: 'Chapter 4', title: 'Style', sub: 'diction, comparisons, syntax and punctuation',
    body: `
      <p class="lede">Two writers can make the same claim and sound nothing alike. The difference is <b>style</b>: the mix of word choice, syntax and conventions a writer uses.</p>
      <p>The figure runs one sentence, written for Atlas, through all three. A single word changes, “approved” to “forced through”, and the council goes from doing its job to bullying. The dependent clause moves from the front to the back. The comma marks where the opening clause ends, and goes when the clause moves.</p>
      <p>The course frames every one of these as a choice. Its enduring understanding for style: the rhetorical situation informs the strategic stylistic choices that writers make. A writer picks a word, a comparison or a sentence shape because of the audience, the purpose and the moment. Your job, reading, is to explain the choice by its effect on that audience; writing, it is to make choices that serve your own purpose.</p>
      <p>This chapter covers the four style skills in order: word choice and comparisons, clauses and how they combine, and grammar and punctuation.</p>
      <p>On the exam, style is two of the eight skill categories in the multiple-choice section: ${E.stlRead} of it reading style, ${E.stlWrite} writing style. In the essays, analysis of style is part of row B, and row C (sophistication) can be earned by “employing a style that is consistently vivid and persuasive.”</p>`,
    cam: { target: [ST.row, 1.4, 0], az: -8, el: 18, dist: 46 }, lit: 'word', look: {}, scene: 'row',
    fig: 'One sentence, three kinds of choice',
  },
  {
    kicker: '7.A · denotation and connotation', title: 'Diction: what a word means, and what it suggests', sub: 'denotation, connotation and the reader’s sense of the writer',
    body: `
      <p class="lede">Words have both a <b>denotation</b>, their dictionary meaning, and a <b>connotation</b>, the feelings and associations that come with them.</p>
      <p>The figure puts five words with one denotation (${M.DENOTE}) on a scale. Call someone thrifty and you praise them; call them stingy and you accuse them of the same habit. Where a word sits is a reader’s judgment, but the order is not in doubt:</p>
      ${scaleTable}
      <p><b>Diction</b> is a writer’s word choice. Paine opens his first <i>Crisis</i> paper, written as Washington’s army retreated across New Jersey, with two famous phrases:</p>
      ${q('THESE are the times that try men’s souls. The summer soldier and the sunshine patriot will, in this crisis, shrink from the service of their country; but he that stands it now, deserves the love and thanks of man and woman.', PAINE)}
      <p>A summer soldier is, by denotation, one who serves in summer. The connotation does the work: someone who serves only when it is easy. “Sunshine patriot” says the same about patriotism, and “shrink” makes the retreat small and cowardly.</p>
      <p>Revision shows diction most clearly. The National Archives keeps Roosevelt’s typed draft of his war message: its first line read “a date which will live in world history.” He changed it by hand. The speech he gave:</p>
      ${q('Yesterday, December 7, 1941—a date which will live in infamy—the United States of America was suddenly and deliberately attacked by naval and air forces of the Empire of Japan.', FDR41)}
      <p>Both versions denote that the date will be remembered. Only “infamy” says it will be remembered for disgrace, and puts the disgrace on Japan.</p>`,
    cam: { target: [ST.scale, 1.2, 0], az: -6, el: 18, dist: 50 }, lit: 'pointer', look: {}, scene: 'scale',
    fig: 'One meaning, five feelings',
  },
  {
    kicker: '7.A · descriptive and precise words', title: 'Descriptive and precise words', sub: 'modifiers that take a side; words that leave one reading',
    body: `
      <p class="lede">Descriptive words, such as adjectives and adverbs, do two things at once: they qualify or modify what they describe, and they convey the writer’s perspective toward it.</p>
      <p>Roosevelt could have said Pearl Harbor was attacked. He said it was attacked “suddenly and deliberately.” “Suddenly” describes; “deliberately” accuses. Later in the same speech he asked Congress to declare war “since the unprovoked and dastardly attack by Japan.” Two adjectives decide the moral of the event before Congress votes.</p>
      <p><b>Precise</b> word choice reduces confusion and may help the audience perceive the writer’s perspective. A vague word leaves a reader to choose among meanings; a precise one chooses for them. The figure tries three verbs in one sentence, written for Atlas: “The school ___ phones in class.”</p>
      <ul>${M.PRECISE.verbs.map(v => `<li>“${v.w}”: ${v.n.length === 1 ? 'one reading' : `${v.n.length} readings`} (${v.n.map(i => M.PRECISE.readings[i]).join('; ')})</li>`).join('')}</ul>
      <p>A writer arguing about the rule needs the reader to know which rule. “Changed” hides it; “banned” states it, and states where the writer stands.</p>
      <p>When you analyze diction, quote the word, say what it suggests beyond its denotation, and say what that does for the argument: “deliberately” turns an attack into a crime, which makes war a response rather than a choice.</p>`,
    cam: { target: [ST.precise - 0.3, 2.6, 0], az: -8, el: 16, dist: 58 }, lit: 'verb', look: {}, scene: 'precise',
    fig: 'A vague verb, a precise one',
  },
  {
    kicker: '7.A · tone', title: 'Tone: the writer’s attitude', sub: 'read from word choice and its connotations',
    body: `
      <p class="lede">A writer’s <b>tone</b> is the writer’s attitude or feeling about a subject, conveyed through word choice and writing style.</p>
      <p>Readers infer tone from word choice, and especially from the positive, negative or other connotations of the words. Roosevelt took office in March 1933, with banks failing across the country:</p>
      ${q(M.FDR33, FDR33)}
      <p>The figure weighs nine of its words and phrases on a balance: ${M.TONE_POS} carry positive connotations (truth, boldness, endurance, revival), ${M.TONE_NEG} negative ones (shrinking, terror, paralysis). The beam tips toward confidence. That is the tone: candid and resolute. He names the fear, then dismisses it as “nameless, unreasoning, unjustified.”</p>
      <p>Name a tone with precise words, as the exam does. Not “positive” but <i>resolute</i>, <i>reverent</i>, <i>admiring</i>, <i>urgent</i>; not “negative” but <i>indignant</i>, <i>contemptuous</i>, <i>sardonic</i>, <i>grave</i>, <i>wry</i>. And say toward what: Roosevelt is confident about the nation and scornful of fear.</p>
      <p>The weights in the figure are a reader’s judgment, not a measurement. What makes a tone claim strong is the evidence: the words quoted, and what they suggest.</p>`,
    cam: { target: [ST.tone, 5.0, 0], az: -6, el: 10, dist: 56 }, lit: 'positive', look: {}, scene: 'tone',
    fig: 'Words weighed into a tone',
  },
  {
    kicker: '7.A · shifts in tone', title: 'Shifts in tone, and irony', sub: 'when the attitude turns, and when it says the opposite',
    body: `
      <p class="lede">A writer’s shifts in tone from one part of a text to another may suggest the writer’s qualification, refinement or reconsideration of their perspective on a subject.</p>
      <p>Douglass describes Sophia Auld, his new mistress in Baltimore, as he first knew her (some sentences omitted):</p>
      ${q(`${M.SHIFT.slice(0, M.HINGE).map(s => s.t).join(' … ')}<br><br>${M.SHIFT.slice(M.HINGE).map(s => s.t).join(' ')}`, DOUG)}
      <p>The figure draws the tone as a line over the seven sentences. It runs warm, then turns at the hinge, “But, alas!”, and falls. The shift is the argument: slavery corrupted her. The same face, voice and eye return in the last sentence, each changed (“that cheerful eye … that voice … that angelic face”), so the reader sees the change happen to one person.</p>
      <p>Look for shifts at words like <i>but</i>, <i>yet</i>, <i>still</i>, <i>however</i>, at a new paragraph, and where the diction changes register.</p>
      <p><b>Irony</b>: writers may signal a complex or ironic perspective through stylistic choices. Irony may emerge from the differences between an argument and the readers’ expectations or values. Swift proposed that the poor of Ireland sell their children as food, in the voice of a calm, public-spirited planner:</p>
      ${q('I shall now therefore humbly propose my own thoughts, which I hope will not be liable to the least objection.', SWIFT)}
      <p>“Humbly” and “not … the least objection” are the diction of a reasonable man. The proposal is monstrous. The gap between the polite tone and the horror is the attack: on a society that already treated the poor as commodities.</p>`,
    cam: { target: [ST.shift - 0.8, 2.2, 0], az: -6, el: 14, dist: 58 }, lit: 'hinge', look: {}, scene: 'shift',
    fig: 'The tone turns at “But, alas!”',
  },
  {
    kicker: '7.A · comparisons', title: 'Comparisons: simile, metaphor, analogy', sub: 'carrying what the audience knows to what it does not',
    body: `
      <p class="lede">A comparison puts the writer’s subject beside something the audience already knows, so the audience’s feelings about the familiar thing cross over.</p>
      <ul>
        <li>A <b>simile</b> ${C[0].how}: “${C[0].text}” (${C[0].who}). The figure lays a plank from hell to tyranny, and the quality carried across is what Paine wants his readers to feel about the war: it is a fight against something evil, and it will be long.</li>
        <li>A <b>metaphor</b> ${C[1].how}: “${C[1].text}, in which the members agree, for the better securing of his bread to each shareholder, to surrender the liberty and culture of the eater” (${C[1].who}). Society stops being a community and becomes a business that trades your freedom for your lunch.</li>
        <li>An <b>analogy</b> ${C[2].how}: “${C[2].text} …” (${C[2].who}). The figure breaks both into the same pattern of small parts that will not hold still.</li>
      </ul>
      <p>The course lists anecdotes among comparisons too: a short story that stands for the larger case.</p>
      <p>Effective comparisons must be shared and understood by the audience to advance the writer’s purpose. Thoreau’s readers in 1854 knew the German Confederation, a loose league of dozens of states with shifting borders; most readers today have to look it up, and the analogy loses its force. Roosevelt in 1933 could say “the money changers have fled from their high seats in the temple of our civilization” to an audience that knew the Gospel story of Jesus driving them out.</p>
      <p>To analyze a comparison: name the two things, name the quality that crosses, say why that quality serves the purpose for that audience.</p>`,
    cam: { target: [ST.compare, 2.6, 0], az: -8, el: 14, dist: 54 }, lit: 'bridge', look: {}, scene: 'compare',
    fig: 'What crosses the bridge',
  },
  {
    kicker: '7.A · syntax', title: 'Syntax: length, pattern and order', sub: 'parallelism, repetition, antithesis, short sentences, questions',
    body: `
      <p class="lede"><b>Syntax</b> is the arrangement of words into phrases, clauses and sentences. Like diction, it carries tone.</p>
      <ul>
        <li><b>Parallel structure</b> gives ideas of equal weight the same grammatical form. Kennedy: “we shall pay any price, bear any burden, meet any hardship, support any friend, oppose any foe to assure the survival and the success of liberty” (${JFK}). In the figure the five phrases are five rows of the same shape. The pattern makes the commitment sound total, and “any”, repeated, makes it unlimited.</li>
        <li><b>Repetition</b> at the start of successive sentences (anaphora) builds pressure. Roosevelt, the day after Pearl Harbor: “Last night Japanese forces attacked Hong Kong. Last night Japanese forces attacked Guam. Last night Japanese forces attacked the Philippine Islands.” Each sentence is a new attack; the repetition makes them one campaign.</li>
        <li><b>Antithesis</b> sets opposed ideas in parallel form. Douglass: “What he most dreaded, that I most desired. What he most loved, that I most hated.” A <b>chiasmus</b> reverses the order the second time: “ask not what your country can do for you—ask what you can do for your country.” The figure crosses the matching words.</li>
        <li><b>Sentence length</b>. After long sentences, a short one lands hard. Roosevelt: “Hostilities exist.”</li>
        <li><b>Rhetorical questions</b> make the reader answer. Emerson: “Is it so bad then to be misunderstood?” He answers with a list of the misunderstood: Pythagoras, Socrates, Jesus, Luther, Copernicus, Galileo, Newton.</li>
        <li><b>Inverted order</b> puts weight where it is unexpected. Roosevelt: “But always will our whole Nation remember the character of the onslaught against us.”</li>
      </ul>
      <p>On the exam, never stop at naming the device. Say what the pattern does: equal weight, accumulation, contrast, emphasis.</p>`,
    cam: { target: [ST.parallel + 0.2, 2.4, 0], az: -6, el: 14, dist: 62 }, lit: 'repeat', look: {}, scene: 'parallel',
    fig: 'Five phrases, one shape',
  },
  {
    kicker: '7.B · independent and dependent clauses', title: 'Independent and dependent clauses', sub: 'what can stand alone, and what must hang on it',
    body: `
      <p class="lede">Writers express ideas in sentences. Sentences are made up of clauses, at least one of which must be independent.</p>
      <p>A <b>clause</b> is a group of words with a subject and a verb. An <b>independent clause</b> can stand alone as a sentence. A <b>dependent clause</b> has a subject and a verb too, but it begins with a word that makes it lean on another clause: a subordinating conjunction (<i>although</i>, <i>because</i>, <i>when</i>, <i>if</i>, <i>since</i>, <i>whilst</i>) or a relative pronoun (<i>who</i>, <i>which</i>, <i>that</i>). Punctuated as a sentence on its own, a dependent clause is a <b>fragment</b>.</p>
      ${q(M.CLAUSE.full, DOUG)}
      <p>In the figure, “I was gladdened” stands on its own two feet, its subject and its verb. “Whilst I was saddened” has a subject and a verb as well, but “whilst” hooks it to the main clause; cut loose, it falls. The main idea of the sentence is in the independent clause: what Douglass gained, not what he lost.</p>
      <p>Four sentence types follow:</p>
      <table class="data"><tr><th>type</th><th>clauses</th></tr><tr><td>simple</td><td>one independent</td></tr><tr><td>compound</td><td>two or more independent</td></tr><tr><td>complex</td><td>one independent, one or more dependent</td></tr><tr><td>compound-complex</td><td>two or more independent, one or more dependent</td></tr></table>
      <p>The course asks you to read and analyze complex clause structures; it does not expect you to write them on timed essays. Clear sentences score; ornate ones do not, unless they make the analysis better.</p>`,
    cam: { target: [ST.clauses, 1.8, 0], az: -10, el: 14, dist: 46 }, lit: 'dependent', look: {}, scene: 'clauses',
    fig: 'One stands, one hangs',
  },
  {
    kicker: '7.B · coordination and subordination', title: 'Coordination and subordination', sub: 'equal ideas, and a main idea with its condition',
    body: `
      <p class="lede">Subordination and coordination are used to express the intended relationship between ideas in a sentence.</p>
      <p><b>Coordination</b> joins clauses of equal rank, with a coordinating conjunction (<i>for, and, nor, but, or, yet, so</i>) or a semicolon. Writers frequently use it to illustrate a balance or equality between ideas. <b>Subordination</b> makes one clause depend on another. Writers frequently use it to illustrate an imbalance or inequality: the independent clause carries the main idea, the dependent clause its condition, cause, time or concession.</p>
      <p>The figure sets two clauses, written for Atlas, on pedestals, and gives the main idea a red cap:</p>
      <ul>${M.BAL_STATES.map(b => `<li>“${b.text}” Main idea: ${b.main}.</li>`).join('')}</ul>
      <p>Same facts, three arguments. The first is fair to both. The second reassures. The third warns. Which clause is main tells the reader what the writer wants believed.</p>
      <p>Paine balances: “Tyranny, like hell, is not easily conquered; yet we have this consolation with us, that the harder the conflict, the more glorious the triumph.” Neither half wins; the hardship and the consolation are held together, which is the mood he needs from soldiers. Douglass subordinates: the loss of his teacher sits in the “whilst” clause, the lesson he took from it in the main one.</p>`,
    cam: { target: [ST.balance, 3.0, 0], az: -8, el: 12, dist: 46 }, lit: 'main', look: {}, scene: 'balance',
    fig: 'Which clause stands higher',
  },
  {
    kicker: '7.B · arranging for emphasis', title: 'Placement: periodic and cumulative sentences', sub: 'where the main clause goes, and where the sentence lands',
    body: `
      <p class="lede">The arrangement of clauses, phrases and words in a sentence can emphasize ideas, and so can the arrangement of sentences in a text.</p>
      <p>The end of a sentence is its stress position: what comes last is what the reader carries away. The figure moves the same pieces, written for Atlas, between two orders:</p>
      <ul>
        <li>A <b>periodic sentence</b> holds the main clause until the end: “Through three days of rain, against every forecast, while the town slept, the dam held.” The detail builds suspense; the main clause releases it.</li>
        <li>A <b>cumulative</b> (loose) sentence states the main clause first and lets detail pile up after it: “The dam held through three days of rain, against every forecast, while the town slept.”</li>
      </ul>
      <p>Roosevelt’s war message uses the periodic order to make victory the last word:</p>
      ${q('No matter how long it may take us to overcome this premeditated invasion, the American people in their righteous might will win through to absolute victory.', FDR41)}
      <p>Kennedy’s inaugural uses the cumulative order to describe a generation, one phrase at a time:</p>
      ${q('Let the word go forth from this time and place, to friend and foe alike, that the torch has been passed to a new generation of Americans—born in this century, tempered by war, disciplined by a hard and bitter peace, proud of our ancient heritage …', JFK)}
      <p>The same logic works across sentences. Emerson ends a paragraph on its shortest, most quotable sentence: “To be great is to be misunderstood.” Put the idea you want remembered at the end of the sentence and the end of the paragraph.</p>`,
    cam: { target: [ST.order + 0.4, 1.4, 0], az: -6, el: 18, dist: 62 }, lit: 'mainclause', look: {}, scene: 'order',
    fig: 'The main clause, last or first',
  },
  {
    kicker: '7.C · punctuation that joins', title: 'Punctuation that shows relationships', sub: 'semicolon, colon, dash, comma',
    body: `
      <p class="lede">Writers use punctuation strategically to demonstrate the relationships among ideas in a sentence. Between two clauses, the mark is a claim about how they are related.</p>
      ${jointTable}
      <p>The figure joins four real pairs of clauses, one mark each:</p>
      <ul>${J.map(j => `<li><b>${j.mark}</b>: “${j.a}${j.sign === '—' ? '—' : `${j.sign} `}${j.b} …” (${j.who})</li>`).join('')}</ul>
      <p>Paine’s colon is a promise kept: the clause after it explains why what we get cheaply we value lightly. Roosevelt’s dash throws the weight onto the three adjectives after it. A semicolon says the two clauses are equal partners; Paine’s “yet” then turns the second against the first.</p>
      <p>A colon can also introduce a list or a series, and Paine stacks them for force:</p>
      ${q('I call not upon a few, but upon all: not on this state or that state, but on every state: up and help us; lay your shoulders to the wheel …', PAINE)}
      <p>Two errors to avoid in your own writing: the <b>comma splice</b>, two independent clauses joined by a comma alone (“The bridge is old, it is safe”); and a semicolon before a dependent clause (“The bridge is safe; although it is old”). Fix the first with a semicolon, a period, or a comma and a conjunction; fix the second with a comma.</p>`,
    cam: { target: [ST.joints - 0.5, 4.2, 0], az: -6, el: 10, dist: 54 }, lit: 'colon', look: {}, scene: 'joints',
    fig: 'Four joints between clauses',
  },
  {
    kicker: '7.C · interrupters and emphasis', title: 'Parentheses, dashes and other marks', sub: 'asides, quotation marks, italics and capitals',
    body: `
      <p class="lede">Punctuation (commas, colons, semicolons, dashes, hyphens, parentheses, quotation marks, or end marks) advances a writer’s purpose by clarifying, organizing, emphasizing, indicating purpose, supplementing information, or contributing to tone.</p>
      <p><b>Parenthetical elements</b>, though not essential to understanding what they describe, interrupt sentences to provide additional information that may address an audience’s needs or advance a writer’s purpose. The test: lift the aside out and the sentence still stands. The figure does it with a sentence written for Atlas, then sets the aside back three ways:</p>
      <ul>${M.PAREN.marks.map(m => `<li><b>${m.name}</b>: ${m.loud}</li>`).join('')}</ul>
      <p>“The new law, passed without a hearing, takes effect today” informs. “The new law—passed without a hearing—takes effect today” accuses.</p>
      <p>Paine uses nearly every tool in one sentence:</p>
      ${q('Britain, with an army to enforce her tyranny, has declared that she has a right (not only to TAX) but “to BIND us in ALL CASES WHATSOEVER,” and if being bound in that manner, is not slavery, then is there not such a thing as slavery upon earth.', PAINE)}
      <p>Commas set off the army; parentheses set off the tax, as if it were the lesser outrage; quotation marks show that “to bind us in all cases whatsoever” is Parliament’s own language (the Declaratory Act of 1766), so the charge is in Britain’s words; capitals shout it.</p>
      <p>Some design features, such as italics or boldface, create emphasis. Thoreau italicizes two words to make a doubt sound mild and mean the opposite: most men “have <i>somewhat hastily</i> concluded that it is the chief end of man here to ‘glorify God and enjoy him forever.’” End marks carry tone too: “Simplicity, simplicity, simplicity!”</p>`,
    cam: { target: [ST.paren, 1.8, 0], az: -8, el: 16, dist: 46 }, lit: 'aside', look: {}, scene: 'paren',
    fig: 'An aside, lifted out and set back',
  },
  {
    kicker: '8.C · grammar and mechanics', title: 'Grammar and mechanics for clarity', sub: 'modifiers, agreement, reference and parallel form',
    body: `
      <p class="lede">Grammar and mechanics that follow established conventions of language enable clear communication. An error is a place where the reader has to stop and guess.</p>
      <p><b>Modifiers</b>, whether words, phrases or clauses, qualify, clarify or specify information about the thing with which they are associated. To reduce ambiguity, modifiers should be placed closest to the word, phrase or clause they are meant to modify. The figure shows a sentence written for Atlas:</p>
      <ul>
        <li><b>Dangling</b>: “Rushing to class, my phone fell out of my bag.” The opening phrase attaches to the first noun after it, so the phone was rushing.</li>
        <li><b>Fixed</b>: “Rushing to class, I dropped my phone.” The person who rushed comes right after the phrase.</li>
        <li><b>Misplaced</b>: “The council only approved the park on Tuesday” could mean it did nothing else, or approved nothing else, or did so on no other day. Put <i>only</i> beside what it limits: “approved only the park.”</li>
      </ul>
      <p>The other conventions the exam tests:</p>
      <ul>
        <li><b>Subject–verb agreement</b>, across words in between: “The list of demands <i>was</i> long,” not “were” (the subject is <i>list</i>).</li>
        <li><b>Pronoun reference</b>: “When the mayor met the senator, she agreed” leaves two candidates for <i>she</i>. Name the person.</li>
        <li><b>Parallel form</b>: items in a series take the same grammatical form. “The plan saves money, cuts traffic, and it would be popular” breaks the pattern; “saves money, cuts traffic, and wins votes” keeps it.</li>
        <li><b>Sentence boundaries</b>: no fragments, no comma splices (see the page on punctuation that shows relationships).</li>
      </ul>`,
    cam: { target: [ST.modifier, 2.4, 0], az: -6, el: 16, dist: 46 }, lit: 'modifier', look: {}, scene: 'modifier',
    fig: 'The modifier finds its noun',
  },
  {
    kicker: '8.A · your own style', title: 'Writing with style', sub: 'words, comparisons and sentences that fit your argument',
    body: `
      <p class="lede">The writing skills turn the reading skills around: strategically use words, comparisons and syntax to convey a specific tone or style in an argument, and write sentences that clearly convey ideas and arguments.</p>
      <p><b>Words.</b> Choose for denotation first, then connotation, then effect on this audience. A student draft, written for Atlas, arguing for a later school start to the school board: “The board’s ridiculous schedule is torturing students.” The connotations are strong and the audience is the board: it will stop listening. “The current schedule costs students sleep they need” makes the same claim in words the board can accept. Precise words also do the arguing: “costs sleep” is a claim you can support; “torturing” is one you cannot.</p>
      <p><b>Comparisons.</b> Use one the audience already shares, and only when it carries a quality your argument needs. Comparing a first-period class to “a meeting at 3 a.m.” works for a board of adults who work days.</p>
      <p><b>Sentences.</b> Put each main idea in an independent clause. Subordinate what is background or concession (“Although later start times cost money to schedule buses, …”). Use coordination when two ideas really are equal. End sentences and paragraphs on the point you want remembered.</p>
      <p><b>In your essays.</b> When you analyze a writer’s style (Question 2, rhetorical analysis), every observation needs three parts: the choice (quoted), its effect, and how that effect serves the writer’s purpose with that audience. “Douglass shifts from warm to bitter diction at ‘But, alas!’ so that his readers watch slavery corrupt a kind woman, and see that it harms the enslaver too.” Naming a device without the purpose earns little.</p>`,
    cam: { target: [ST.precise + 1, 2.6, 0], az: 12, el: 22, dist: 52 }, lit: 'readings', look: {}, scene: 'precise',
    fig: 'Choosing the word that says it',
  },
  {
    kicker: '7.A · reading questions', title: 'Reading questions on style', sub: '“the shift in tone”, “the parallel structure emphasizes”',
    body: `
      <p class="lede">Section I has ${E.mcq} questions in ${E.minutes} minutes, ${E.reading} of them on reading passages. Style questions point you at a word, a sentence or a pattern and ask what it does.</p>
      <p>The common stems:</p>
      <ul>
        <li>“The writer’s use of the word ‘___’ (line 12) primarily serves to …”</li>
        <li>“The shift in tone in the third paragraph reflects …”</li>
        <li>“The parallel structure of lines 20–23 emphasizes …”</li>
        <li>“In context, lines 30–34 (‘…’) could be used to support which claim about the writer’s tone?”</li>
        <li>“The writer places the dependent clause at the beginning of the sentence most likely to …”</li>
      </ul>
      <p>A method:</p>
      <ol>
        <li><b>Find it and reread the sentences around it.</b> A word’s connotation and a shift’s meaning depend on context.</li>
        <li><b>Name the choice yourself</b> before you look at the choices: “warm diction turning dark”, “three parallel clauses”, “a concession first”.</li>
        <li><b>Connect it to the purpose.</b> The right answer names a function in this passage: it emphasizes, contrasts, concedes, accuses.</li>
      </ol>
      <p>How wrong answers are built: a true description with the wrong function; a tone word too extreme for the evidence (<i>furious</i> where the text is <i>disappointed</i>); half right (the first part of the shift but not the second); a claim the passage never makes.</p>`,
    cam: { target: [ST.shift - 0.4, 2.2, 0], az: 10, el: 20, dist: 58 }, lit: 'toneline', look: {}, scene: 'shift',
    fig: 'Where the attitude turns',
  },
  {
    kicker: '8.A · writing questions', title: 'Writing questions on style', sub: '“which version best”, “which punctuation”',
    body: `
      <p class="lede">The other ${E.writing} questions of Section I give you a student’s draft, with numbered sentences, and ask you to revise it as the writer would.</p>
      <p>The common stems:</p>
      <ul>
        <li>“In sentence 4 (reproduced below), which of the following versions of the underlined text best conveys the writer’s concern … ?” with “(as it is now)” as choice (A).</li>
        <li>“The writer wants to combine sentences 6 and 7. Which version best shows that the second idea is a result of the first?”</li>
        <li>“Which choice most effectively maintains the formal tone of the passage?”</li>
        <li>“The writer wants to emphasize the final example. Which punctuation …?”</li>
      </ul>
      <p>A method, as the figure tries each version in the slot:</p>
      <ol>
        <li><b>Read the goal in the stem first.</b> Every question states one: a tone, a relationship, an emphasis, a purpose. It is the only test that matters; all four versions may be grammatical.</li>
        <li><b>Test each version against the goal.</b> One that says too much (adds a claim) or too little (loses the relationship) fails, even if it reads well.</li>
        <li><b>Keep “(as it is now)” in play.</b> It is a real option, and sometimes the original is the best version.</li>
        <li><b>Match the draft.</b> The right version fits the writer’s audience, register and line of reasoning.</li>
      </ol>`,
    cam: { target: [ST.slot, 1.2, 1.4], az: -6, el: 30, dist: 44 }, lit: 'versions', look: {}, scene: 'slot',
    fig: 'The version that fits',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cyc = (s, k, n) => M.cycle(s, k, n).k;
export const PLATES = {
  sentence: { text: 'A sentence, written for Atlas: a dependent clause, a comma and an independent clause.', facts: s => [['now', M.rowStep(M.U(s, 'row'))]] },
  depclause: { text: 'The dependent clause: a subject and a verb (“the debate ended”), but “after” makes it lean on the main clause. It can go first or last.', facts: () => [['words', M.ROW.dep.join(' ')]] },
  word: { text: 'The word choice: the same act, two attitudes. “Approved” is neutral; “forced through” accuses.', facts: s => [['now', M.rowU(M.U(s, 'row')).flip > 0.5 ? M.ROW.swap : M.ROW.main[M.ROW.at]]] },
  rowcomma: { text: 'The comma after an introductory dependent clause marks where it ends and the main clause begins.', facts: s => [['shown', M.rowU(M.U(s, 'row')).comma > 0.5 ? 'yes: the clause comes first' : 'no: the clause comes last']] },
  scale: { text: 'A scale of connotation, from negative through neutral to positive. Positions are a reader’s judgment; the order is the point.', facts: () => M.SCALE.map(w => [w.w, M.feel(w.c)]) },
  denotation: { text: 'The denotation: the dictionary meaning all five words share.', facts: () => [['meaning', M.DENOTE]] },
  cards: { text: 'Five words, one denotation. Each carries a different attitude toward the person described.', facts: () => [['words', M.SCALE.map(w => w.w).join(', ')]] },
  pointer: { text: 'The word now being weighed, and where its connotation sits.', facts: s => { const w = M.SCALE[cyc(s, 'scale', M.SCALE.length)]; return [['word', w.w], ['connotation', M.feel(w.c)]]; } },
  psentence: { text: 'A sentence written for Atlas, with its verb open.', facts: () => [['frame', `${M.PRECISE.before} ___ ${M.PRECISE.after}`]] },
  verb: { text: 'The verb. A vague one leaves the reader to choose among readings; a precise one chooses for them.', facts: s => { const v = M.PRECISE.verbs[cyc(s, 'precise', M.PRECISE.verbs.length)]; return [['verb', v.w], ['readings', `${v.n.length} of ${M.PRECISE.readings.length}`]]; } },
  readings: { text: 'What a reader might take the sentence to mean.', facts: () => M.PRECISE.readings.map((r, i) => [`${i + 1}`, r]) },
  balance: { text: 'A balance for tone: positive connotations on one side, negative on the other. The tilt is the attitude, as a reader judges it.', facts: s => { const n = M.toneN(M.U(s, 'tone')); return [['weighed', `${n} of ${M.TONE_W.length}`], ['net', `${M.toneNet(n)}`]]; } },
  positive: { text: 'Words with positive connotations in Roosevelt’s first inaugural: truth, boldness, endurance, revival.', facts: () => M.TONE_W.filter(t => t.v > 0).map(t => ['', t.w]) },
  negative: { text: 'Words with negative connotations: what Roosevelt names in order to dismiss.', facts: () => M.TONE_W.filter(t => t.v < 0).map(t => ['', t.w]) },
  passage: { text: 'Seven sentences of Douglass’s Narrative, chapter VI, each block as long as its sentence (some sentences between are omitted).', facts: s => { const k = Math.min(M.SHIFT.length - 1, Math.floor(M.shiftU(M.U(s, 'shift')) * M.SHIFT.length)); return [['reading', `sentence ${k + 1}`], ['', M.SHIFT[k].t]]; } },
  hinge: { text: '“But, alas!”: the sentence where the tone turns from admiration to grief and accusation.', facts: () => [['sentence', `${M.HINGE + 1} of ${M.SHIFT.length}`], ['', M.SHIFT[M.HINGE].t]] },
  toneline: { text: 'The tone as a reader hears it, warm above the line and dark below. A reader’s judgment, drawn.', facts: () => [['before the turn', 'admiring, warm'], ['after', 'bitter, grieving']] },
  cmpbase: { text: 'Two things side by side: the writer’s subject and something the audience already knows.', facts: s => { const c = C[cyc(s, 'compare', C.length)]; return [['subject', c.a], ['familiar', c.b]]; } },
  subject: { text: 'The subject: what the writer wants the audience to see differently.', facts: s => [['now', C[cyc(s, 'compare', C.length)].a]] },
  image: { text: 'The familiar thing: its qualities, and the audience’s feelings about it, are what cross over.', facts: s => [['now', C[cyc(s, 'compare', C.length)].b]] },
  bridge: { text: 'The comparison itself: a simile says like, a metaphor says is, an analogy carries a whole relationship across.', facts: s => { const c = C[cyc(s, 'compare', C.length)]; return [['kind', c.name], ['', `“${c.text}”`], ['source', c.who]]; } },
  parallel: { text: 'Parallel structure: five phrases in one grammatical shape, verb + “any” + noun.', facts: () => M.PAR.map((g, i) => [`${i + 1}`, g.join(' ')]) },
  repeat: { text: 'The repeated word “any”: it makes the commitment unlimited.', facts: () => [['times', `${M.PAR.length}`]] },
  chiasmus: { text: 'Antithesis in reversed order (chiasmus): “your country” and “you” trade places.', facts: () => [['first', M.CHI.a.join(' ')], ['second', M.CHI.b.join(' ')]] },
  ground: { text: 'Standing alone: what a sentence must be able to do.', facts: () => [['needs', 'at least one independent clause']] },
  independent: { text: 'The independent clause: a subject and a verb, and nothing that makes it lean on another clause. It can be a sentence alone.', facts: () => [['clause', M.CLAUSE.main.join(' ')]] },
  dependent: { text: 'The dependent clause: a subject and a verb, but “whilst” makes it depend on the main clause. Alone, it is a fragment.', facts: s => { const p = M.clauseU(M.U(s, 'clauses')); return [['clause', M.CLAUSE.dep.join(' ')], ['now', p.drop > 0.5 && p.back < 0.5 ? 'cut loose: a fragment' : 'attached']]; } },
  pedestals: { text: 'How much each clause weighs in the sentence: equal under coordination, unequal under subordination.', facts: s => [['now', M.BAL_STATES[cyc(s, 'balance', M.BAL_STATES.length)].text]] },
  clausepair: { text: 'Two independent ideas, written for Atlas.', facts: () => [['first', M.BAL.a], ['second', M.BAL.b]] },
  main: { text: 'The main idea: the clause the sentence asserts most. Under subordination it is the independent clause.', facts: s => [['main idea', M.BAL_STATES[cyc(s, 'balance', M.BAL_STATES.length)].main]] },
  conj: { text: 'The joining word: a coordinating conjunction keeps the clauses equal; a subordinating one ranks them.', facts: () => [['coordinating', 'for, and, nor, but, or, yet, so'], ['subordinating', 'although, because, when, if, since, while']] },
  orderline: { text: 'The sentence from first word to last. The end is the stress position.', facts: s => [['order', M.orderW(M.U(s, 'order')) < 0.5 ? 'periodic' : 'cumulative']] },
  mainclause: { text: 'The main clause, an independent clause. Last, it is a release; first, it is a frame for what follows.', facts: () => [['clause', M.ORDER.main]] },
  modifiers: { text: 'The modifiers: two phrases and a dependent clause, adding detail.', facts: () => M.ORDER.mods.map((m, i) => [`${i + 1}`, m]) },
  jbase: { text: 'Four sentences, each two parts joined by a different mark.', facts: () => J.map(j => [j.mark, j.who]) },
  ...Object.fromEntries(J.map(j => [j.key, { text: `The ${j.mark}: ${j.job}.`, facts: () => [['before', j.a], ['after', j.b], ['writer', j.who]] }])),
  host: { text: 'The sentence without its aside, written for Atlas: still complete.', facts: () => [['sentence', [...M.PAREN.before, ...M.PAREN.after].join(' ')]] },
  aside: { text: 'The parenthetical element: extra information that interrupts the sentence. Not essential, but it can address the audience’s needs or advance the purpose.', facts: () => [['aside', M.PAREN.aside.join(' ')]] },
  pmarks: { text: 'The marks that set the aside off. Same words, different volume.', facts: s => { const m = M.PAREN.marks[M.parenU(M.U(s, 'paren')).k]; return [['now', m.name], ['effect', m.loud]]; } },
  modifier: { text: 'The modifier: an opening phrase describes the first noun that follows it. Put the thing it describes right after it.', facts: s => [['phrase', M.MOD.mod], ['attaches to', M.modU(M.U(s, 'modifier')).fix < 0.5 ? M.MOD.bad[0] : M.MOD.good[0]]] },
  dangling: { text: 'The dangling version: the phrase lands on the phone.', facts: () => [['sentence', `Rushing to class, ${M.MOD.bad.join(' ')}.`]] },
  fixed: { text: 'The fixed version: the person rushing comes right after the phrase.', facts: () => [['sentence', `Rushing to class, ${M.MOD.good.join(' ')}.`]] },
  slotsentence: { text: 'A sentence from a student draft, with its underlined part open for revision.', facts: () => [['test', 'the goal the question states']] },
  versions: { text: 'The four versions. Only one does what the question asks; the others say too much or too little.', facts: s => { const i = [0, 1, 3, 2][M.slotAt(s).k]; return [['trying', `(${'ABCD'[i]})`], ['fits', i === M.SLOT.key ? 'yes' : 'no']]; } },
};
