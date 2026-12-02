// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every count comes from model.js; every quotation is verbatim from the public-domain text at the URL
// in the comment beside it (fetched November 2026). Drafts and sample paragraphs marked 'written for Atlas' are ours.
import * as M from './model.js';
import { ST } from './world.js';

// a quotation set off from the text, with its source
const q = (t, who) => `<blockquote style="margin: 14px 0; border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.45 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></blockquote>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const shelfX = k => ST.shelf - 16.5 + M.METHODS.findIndex(m => m.key === k) * 5.5;
const E = M.EXAM;

export const PAGES = [
  {
    kicker: "अध्याय 3", title: "तर्क और संगठन", sub: "तर्क-क्रम, टिप्पणी और संक्रमण",
    body: `
      <p class="lede">तर्क अच्छे बिंदुओं का ढेर नहीं है। वह एक रास्ता है: हर कदम को अगले तक ले जाना है, और आख़िरी कदम थीसिस होना चाहिए।</p>
      <p>पाठ्यक्रम उस रास्ते को <b>तर्क-क्रम (line of reasoning)</b> कहता है: लेखक के दावे, क्रम से, हर एक प्रमाण से समर्थित और टिप्पणी से समझाया गया, जो मिलकर थीसिस को उचित ठहराते हैं। इसका बड़ा विचार, CED के शब्दों में: ‘Writers guide understanding of a text’s lines of reasoning and claims through that text’s organization and integration of evidence.’</p>
      <p>आकृति तर्क को पत्थरों के रास्ते की तरह बनाती है। प्रमाण (नीला) एक दावे तक ले जाता है; तीन दावे, तीन मुख्य अनुच्छेद, थीसिस (लाल) तक ले जाते हैं। पाठक एक बार में एक पत्थर पार करता है। यदि कोई पत्थर गायब हो, या दो पत्थर बहुत दूर हों, तो पाठक रुक जाता है।</p>
      <p>यह अध्याय कौशल के दोनों पक्षों को लेता है। पठन (कौशल श्रेणी 5): तर्क-क्रम का वर्णन करना और बताना कि वह थीसिस का समर्थन करता है या नहीं, समझाना कि संगठन एकता और संगति कैसे बनाता है, और विकास की विधियों को पहचानना। लेखन (श्रेणी 6): टिप्पणी के साथ तर्क-क्रम बनाना, संक्रमणों से पाठक का मार्गदर्शन करना, और ऐसी विकास-विधियाँ चुनना जो आपके तर्क को आगे बढ़ाएँ।</p>
      <p>परीक्षा में तर्क और संगठन के प्रश्न बहुविकल्पीय (पठन) में ${E.read} और (लेखन) में ${E.write} हैं। ${E.essays} निबंधों में से हर एक में पंक्ति B, ${E.points} में से ${E.rowB} अंक, उस टिप्पणी को पुरस्कृत करती है जो लगातार समझाती है कि आपका प्रमाण तर्क-क्रम का समर्थन कैसे करता है।</p>`,
    cam: { target: [ST.path + 0.5, 2.2, 0], az: -8, el: 16, dist: 66 }, lit: 'thesis', look: {}, scene: 'path',
    fig: "एक तर्क-क्रम",
  },
  {
    kicker: "5.A · तर्क-क्रम", title: "Line of reasoning", sub: "पहले थीसिस, या अंत में पहुँची हुई थीसिस",
    body: `
      <p class="lede">A line of reasoning can run in either direction. The CED names both.</p>
      <ul>
        <li><b>Claim, then justify</b>: the writer states the thesis and then develops reasons for it. Paine opens <i>Common Sense</i> this way, with the position first:</li>
      </ul>
      ${q("Society in every state is a blessing, but government even in its best state is but a necessary evil; in its worst state an intolerable one …", "Thomas Paine, <i>Common Sense</i>, 1776")}
      <ul>
        <li><b>Reasoning, then the thesis</b>: the writer leads the reader through premises and evidence and arrives at the thesis at the end. The Declaration of Independence states its principles, lists ‘Facts … submitted to a candid world’, and only then concludes:</li>
      </ul>
      ${q("We, therefore, the Representatives of the united States of America … solemnly publish and declare, That these United Colonies are, and of Right ought to be Free and Independent States …", "Declaration of Independence (स्वतंत्रता की घोषणा), 1776")}
      <p>Thesis-first is clear and easy to follow. Thesis-last lets a skeptical audience accept each step before it sees where the steps lead.</p>
      <p>Either way, <b>the sequence of paragraphs reveals the line of reasoning</b>. To describe one, give each paragraph a job in a few words (‘sets out the principle’, ‘offers the evidence’, ‘answers the objection’, ‘draws the conclusion’) and say how each job depends on the one before it.</p>`,
    cam: { target: [ST.twoways, 1, 0], az: -4, el: 30, dist: 56 }, lit: 'last', look: {}, scene: 'twoways',
    fig: "पहले थीसिस, अंत में थीसिस",
  },
  {
    kicker: "6.A · टिप्पणी", title: "Commentary (टिप्पणी-विश्लेषण)", sub: "यह समझाना कि प्रमाण दावे को कैसे सिद्ध करता है",
    body: `
      <p class="lede">Evidence does not explain itself. <b>Commentary</b> is the writer’s explanation of how a piece of evidence supports a claim, and why it matters to the argument.</p>
      <p>The CED puts it in three statements: writers explain their reasoning through commentary that connects chosen evidence to a claim; commentary explains the significance and relevance of evidence in relation to the line of reasoning; and a body paragraph makes a claim, supports it with evidence, and provides commentary that explains how the paragraph contributes to the reasoning of the argument.</p>
      <p>Compare two versions of the same body paragraph (written for Atlas) about Paine’s line ‘The first a patron, the last a punisher’:</p>
      ${tbl(['', "यह क्या करता है"], [
        ["<b>सार (Summary).</b> Paine says that society is a patron and government is a punisher. He compares the two of them.", "प्रमाण को दोहराता है; वहीं खत्म होता है जहाँ शुरू हुआ था"],
        ["<b>टिप्पणी (Commentary).</b> By pairing society and government in two four-word phrases, Paine makes the contrast sound like a rule, not an opinion: one gives, the other only corrects. A reader who accepts it has already accepted that government should be kept small, the premise Paine needs before he asks colonists to design their own.", "समझाती है कि शब्द-चयन पाठक पर कैसे काम करता है, और उसे तर्क-क्रम से जोड़ती है"],
      ])}
      <p>In the figure the evidence is a block on the ground and the claim a platform above it. Commentary (red) is the ramp built between them, plank by plank, and the reader walks up it. Summary only circles the evidence and comes back to where it started.</p>
      <p>A test for your own commentary: could the sentence be written by someone who had not read the passage? If it only repeats the passage, it is summary. Commentary answers ‘so what?’ and ‘how?’</p>`,
    cam: { target: [ST.commentary, 2.2, 0], az: -12, el: 16, dist: 48 }, lit: 'commentary', look: {}, scene: 'commentary',
    fig: "टिप्पणी पाठक को ऊपर चढ़ाती है",
  },
  {
    kicker: "5.A · जब तर्क विफल होता है", title: "क्या तर्क थीसिस का समर्थन करता है?", sub: "खाइयाँ, और ऐसे तर्क जो भ्रामक या अतार्किक हैं",
    body: `
      <p class="lede">The exam asks two things: describe the line of reasoning, and explain whether it supports the argument’s thesis. ‘Flaws in a line of reasoning may render an argument specious or illogical’.</p>
      <p>An argument is <b>specious</b> when it looks sound but is not. Paine takes apart one such argument for staying under British rule:</p>
      ${q("I have heard it asserted by some, that as America hath flourished under her former connexion with Great-Britain, that the same connexion is necessary towards her future happiness, and will always have the same effect. Nothing can be more fallacious than this kind of argument. We may as well assert that because a child has thrived upon milk, that it is never to have meat …", "Thomas Paine, <i>Common Sense</i>, 1776")}
      <p>The opponents’ evidence (America flourished) and their conclusion (so it must stay connected) are both stated. The step between them is not: <i>whatever helped once will always help</i>. The figure lights that missing stone. Once it is said out loud, the milk-and-meat analogy shows it is false, and the argument falls.</p>
      <p>Common ways a line of reasoning breaks:</p>
      <ul>
        <li>an unstated assumption the reader will not grant (as here);</li>
        <li>too few cases for the general claim drawn from them;</li>
        <li>one thing following another treated as cause and effect;</li>
        <li>only two options offered when there are more;</li>
        <li>evidence that is accurate but supports a different claim;</li>
        <li>a step out of order, so a claim depends on one not yet made.</li>
      </ul>
      <p>The exam does not ask you to name fallacies. Its questions ask what a writer criticizes in an opponent’s logic, or which revision would repair a draft’s reasoning.</p>`,
    cam: { target: [ST.gap, 1.6, 0], az: -10, el: 16, dist: 50 }, lit: 'missing', look: {}, scene: 'gap',
    fig: "एक गायब कदम",
  },
  {
    kicker: "5.B · एकता और संगति", title: "एकता और संगति", sub: "एक रेखा, हर विचार अगले से जुड़ा",
    body: `
      <p class="lede">Explain how the organization of a text creates unity and coherence and reflects a line of reasoning.</p>
      <p>A paragraph has <b>unity</b> when every sentence serves its claim. It has <b>coherence</b> when each idea leads logically to the next. The CED describes coherence at three levels:</p>
      ${tbl(['level', "क्या जोड़ता है"], M.LEVELS.map(l => [l.name.toLowerCase(), l.text]))}
      <p>The figure lights the links one level at a time: clause to clause inside each sentence, sentence to sentence inside each paragraph, then paragraph to paragraph across the text. One sentence (grey) is off topic. Nothing links to it, because it serves no claim: it breaks the paragraph’s unity.</p>
      <p>An example (written for Atlas): ‘(1) The library should open on Sundays. (2) Sunday is the only day many working parents can bring their children. (3) The building was designed in 1931. (4) Families who cannot come on weekdays now have no access at all.’ Sentence 3 is true but serves no claim; sentences 2 and 4 link, because both explain who needs Sunday hours. Deleting sentence 3 restores unity.</p>`,
    cam: { target: [ST.levels, 0.6, 0.4], az: -8, el: 48, dist: 36 }, lit: 'links', look: {}, scene: 'levels',
    fig: "तीन स्तरों पर संगति",
  },
  {
    kicker: "5.B · पुनरावृत्ति और संदर्भ", title: "पुनरावृत्ति, पर्यायवाची, सर्वनाम, समानांतर संरचना", sub: "वे धागे जो पाठ को बाँधते हैं",
    body: `
      <p class="lede">‘Repetition, synonyms, pronoun references, and parallel structure may indicate or develop a relationship between elements of a text’.</p>
      ${q("In the future days, which we seek to make secure, we look forward to a world founded upon four essential human freedoms. The first is freedom of speech and expression—everywhere in the world. The second is freedom of every person to worship God in his own way—everywhere in the world. The third is freedom from want … everywhere in the world. The fourth is freedom from fear … anywhere in the world.", "Franklin D. Roosevelt, कांग्रेस को वार्षिक संदेश, 6 जनवरी 1941")}
      <ul>
        <li><b>Parallel structure</b>: four sentences built on one frame, ‘The first is … The second is …’. The reader sees at once that they are four items of one list, equal in rank.</li>
        <li><b>Repetition</b>: ‘everywhere in the world’ closes each sentence, so the scope of every freedom is the same. The fourth changes to ‘anywhere’: no nation should be able to commit aggression against any neighbor, anywhere.</li>
        <li><b>Pronoun reference</b> and <b>synonyms</b> point back without repeating: Eisenhower, having described ‘an immense military establishment and a large arms industry’, continues ‘We recognize the imperative need for <i>this development</i>.’</li>
      </ul>
      <p>In the figure, the frame (blue) and the repeated ending (red) are threaded together from sentence to sentence; only the middle of each sentence changes.</p>`,
    cam: { target: [ST.threads - 0.8, 0.6, 0], az: -4, el: 50, dist: 50 }, lit: 'ends', look: {}, scene: 'threads',
    fig: "एक ढाँचे पर चार वाक्य",
  },
  {
    kicker: "6.B · संक्रमण", title: "संक्रमण, दिशा-सूचक चिह्न की तरह", sub: "शब्द, वाक्यांश, वाक्य जो दिखाते हैं कि विचार कैसे जुड़ते हैं",
    body: `
      <p class="lede"><b>Transitional elements</b> ‘are words or other elements (phrases, clauses, sentences, or paragraphs) that assist in creating coherence among sentences, paragraphs, or sections in a text by showing relationships among ideas’.</p>
      <p>Each transition makes a promise about the next idea. The figure draws each as a bridge whose shape is that promise:</p>
      ${tbl(['relationship', 'transitions', "पुल"], M.TRANS.map(t => [t.name, t.words.join(', '), t.shape]))}
      <p>Eisenhower turns twice in two sentences:</p>
      ${q("We recognize the imperative need for this development. Yet we must not fail to comprehend its grave implications.", "Dwight D. Eisenhower, विदाई भाषण (farewell address), 17 जनवरी 1961")}
      <p>The first sentence concedes; ‘Yet’ turns to his real point. A transition can also be a whole sentence: his next section opens ‘Akin to, and largely responsible for the sweeping changes in our industrial-military posture, has been the technological revolution during recent decades’, which ties what came before to what follows.</p>
      <p>Transitions also introduce evidence and show how it relates to other ideas. The Declaration turns from principle to proof with a single transitional sentence: ‘To prove this, let Facts be submitted to a candid world.’</p>`,
    cam: { target: [ST.bridges, 1.2, 1.2], az: -8, el: 34, dist: 76 }, lit: 'contrast', look: {}, scene: 'bridges',
    fig: "हर पुल अपने संबंध के आकार का",
  },
  {
    kicker: "5.C · विकास की विधियाँ", title: "विकास की विधियाँ", sub: "तर्क को विकसित और संगठित करने के आम तरीके",
    body: `
      <p class="lede">‘Methods of development are common approaches writers frequently use to develop and organize the reasoning of their arguments. A method of development provides an audience with the means to trace a writer’s reasoning’.</p>
      <p>The CED names ‘some typical methods’: narration, cause-effect, comparison-contrast, definition, and description. Its own teaching examples add classification, and every argument uses examples.</p>
      ${tbl(['method', "विचार को इसके सहारे विकसित करता है"], M.METHODS.map(m => [m.name + (m.core ? '' : ' *'), m.text]))}
      <p style="font-size: 14px; color: var(--muted)">* not in the course description’s list, but common, and worth recognizing.</p>
      <p>The figure sets them on one shelf, each a different paper machine: a strip of events with a reflection card, an object turned to show its features, a term inside a fence of features, two columns matched pair by pair, falling dominoes, things sorted into bins, a claim held up by examples.</p>
      <p>The exam asks you to recognize a method and explain how it serves the writer’s <i>purpose</i>. Name the method, then say what it lets the writer do: a definition sets the terms of a debate; a cause-effect chain makes a danger feel inevitable; a narrative makes an abstract point personal. Most arguments mix several.</p>`,
    cam: { target: [ST.shelf, 1.2, 0], az: -6, el: 18, dist: 100 }, lit: 'shelf', look: {}, scene: 'shelf',
    fig: "एक ही शेल्फ़ पर विकास की विधियाँ",
  },
  {
    kicker: "5.C · कथन", title: "कथन", sub: "एक अनुभव, और उसका अर्थ",
    body: `
      <p class="lede">‘When developing ideas through narration, writers offer details about real-life experiences and offer reflections and insights on the significance of those experiences’.</p>
      ${q("When I was a child of seven years old, my friends, on a holiday, filled my pocket with coppers. I went directly to a shop where they sold toys for children; and, being charmed with the sound of a <i>whistle</i>, that I met by the way in the hands of another boy, I voluntarily offered and gave all my money for one.", "Benjamin Franklin, ‘The Whistle’, letter to Madame Brillon, November 1779")}
      <p>The story is specific: his age, the coppers, the shop, the boy he heard. His family tells him he paid four times what it was worth. Then comes the reflection: ‘This, however, was afterwards of use to me’. Whenever he was tempted to buy something unnecessary, he told himself not to give too much for the whistle.</p>
      <p>From there the essay turns to a run of cases (the courtier, the politician, the miser), each judged with the same phrase, and ends on the general claim:</p>
      ${q("In short, I conceive that great part of the miseries of mankind are brought upon them by the false estimates they have made of the value of things, and by their <i>giving too much for their whistles</i>.", "Franklin, ‘The Whistle’")}
      <p>Narration gives the argument a memorable image; the reflection turns the image into a standard the reader can apply. In the figure the events light one by one along the strip, and the last stop is the standing card: the reflection.</p>`,
    cam: { target: [shelfX('narr'), 1.0, 0.4], az: -10, el: 20, dist: 18 }, lit: 'narr', look: {}, scene: 'shelf',
    fig: "घटनाएँ, फिर चिंतन",
  },
  {
    kicker: "5.C · कारण और प्रभाव", title: "कारण और प्रभाव", sub: "एक कारण और उसके परिणाम, या कई कारण और उनका प्रभाव",
    body: `
      <p class="lede">‘When developing ideas through cause-effect, writers present a cause, assert effects or consequences of that cause, or present a series of causes and the subsequent effect(s)’.</p>
      ${q("The alternate domination of one faction over another, sharpened by the spirit of revenge natural to party dissension, which in different ages and countries has perpetrated the most horrid enormities, is itself a frightful despotism. But this leads at length to a more formal and permanent despotism. The disorders and miseries which result gradually incline the minds of men to seek security and repose in the absolute power of an individual …", "George Washington, Farewell Address, 1796")}
      <p>Washington builds a chain, each link the cause of the next: parties take turns dominating; the disorder that results makes people long for security; they turn to one strong man; and ‘the chief of some prevailing faction’ rises ‘on the ruins of public liberty’. Like the dominoes in the figure, the first one falling makes the last one fall.</p>
      <p>The purpose is in the chain. Party spirit in 1796 looks like a nuisance; traced to its end, it is a road to tyranny. That is why ‘a wise people’ should ‘discourage and restrain it’.</p>
      <p>When you analyze a causal argument, check each link. A chain is only as strong as its weakest step, which is where a careful reader, or an opponent, will push.</p>`,
    cam: { target: [shelfX('cause'), 1.0, 0], az: -12, el: 18, dist: 17 }, lit: 'cause', look: {}, scene: 'shelf',
    fig: "हर कड़ी अगली का कारण",
  },
  {
    kicker: "5.C · तुलना और अंतर", title: "तुलना और अंतर", sub: "समान श्रेणियों में",
    body: `
      <p class="lede">‘When developing ideas through comparison-contrast, writers present a category of comparison and then examine the similarities and/or differences between the objects of the comparison. When analyzing similarities and/or differences, like categories of comparison must be used’.</p>
      <p>In <i>Life on the Mississippi</i>, Twain describes a sunset as he saw it before he learned to pilot, then the same sunset as a pilot would read it, feature by feature:</p>
      ${q("This sun means that we are going to have wind to-morrow; that floating log means that the river is rising, small thanks to it; that slanting mark on the water refers to a bluff reef which is going to kill somebody’s steamboat one of these nights …", "Mark Twain, <i>Life on the Mississippi</i>, 1883")}
      <p>The categories match: the sun, the log, the slanting mark, the ‘boils’, the dead tree appear in both versions, first as beauty, then as information. Because the categories are alike, the difference is entirely in the viewer, which is his point: ‘All the grace, the beauty, the poetry had gone out of the majestic river!’</p>
      <p>Paine’s contrast of society and government works the same way: origin (‘Society is produced by our wants, and government by our wickedness’), effect (one ‘promotes our happiness positively’, the other ‘negatively by restraining our vices’), role (‘The first a patron, the last a punisher’).</p>
      <p>A comparison in unlike categories (one thing’s cost against another’s beauty) proves nothing. In the figure the two columns are matched row by row, and the bar crosses one like pair at a time.</p>`,
    cam: { target: [shelfX('comp'), 0.8, 0], az: -8, el: 34, dist: 17 }, lit: 'comp', look: {}, scene: 'shelf',
    fig: "समान श्रेणियाँ, जोड़ी-दर-जोड़ी",
  },
  {
    kicker: "5.C · परिभाषा और वर्णन", title: "परिभाषा और वर्णन", sub: "कोई चीज़ क्या है, और कैसी है",
    body: `
      <p class="lede">‘When developing ideas through a definition or description, writers relate the characteristics, features, or sensory details of an object or idea, sometimes using examples or illustrations’.</p>
      <p>A <b>definition</b> draws a boundary: these features are inside it, those are not. Arguments often turn on one, because whoever defines the term sets the terms of the debate. Newman defines a gentleman by what he does not do:</p>
      ${q("Hence it is that it is almost a definition of a gentleman to say he is one who never inflicts pain. This description is both refined and, as far as it goes, accurate.", "John Henry Newman, <i>The Idea of a University</i>, Discourse VIII (1852)")}
      <p>He then illustrates it with a comparison (the gentleman is ‘like an easy chair or a good fire’) and a list of what he avoids: ‘all clashing of opinion, or collision of feeling, all restraint, or suspicion, or gloom, or resentment’. Note the qualifier ‘almost’: he offers the definition as nearly, not wholly, complete.</p>
      <p><b>Description</b> gives the sensory details of a thing. Twain’s sunset is all detail: ‘A broad expanse of the river was turned to blood; in the middle distance the red hue brightened into gold, through which a solitary log came floating, black and conspicuous’. The description is not decoration: it is what he loses, so its richness is the measure of the loss.</p>
      <p>In the figure the term sits inside a fence of defining features, and something that lacks them is turned away; beside it, an object turns to show its details.</p>`,
    cam: { target: [(shelfX('desc') + shelfX('defn')) / 2, 1.0, 0], az: -8, el: 22, dist: 24 }, lit: 'defn', look: {}, scene: 'shelf',
    fig: "एक सीमा, और ब्योरे",
  },
  {
    kicker: "5.A · आगमनात्मक और निगमनात्मक तर्क", title: "आगमनात्मक और निगमनात्मक तर्क", sub: "उदाहरणों से नियम तक, नियम से उदाहरण तक",
    body: `
      <p class="lede">One question to ask of any argument: ‘Does the writer’s reasoning proceed from an established claim, or does the reasoning advance toward a claim?’ The two directions have names.</p>
      <ul>
        <li><b>Inductive reasoning</b> moves from particular cases to a general conclusion. Its conclusion is only probable, and grows stronger with more, and more varied, cases.</li>
        <li><b>Deductive reasoning</b> moves from a general premise to a particular case. If the premises are true and the steps valid, the conclusion must be true.</li>
      </ul>
      <p>Thomas Huxley explained both to an audience of working men with a trip to a fruit shop:</p>
      ${q("You found that, in two experiences, hardness and greenness in apples went together with sourness. … you generalise the facts, and you expect to find sourness in apples where you get hardness and greenness. You found upon that a general law, that all hard and green apples are sour … you say, “All hard and green apples are sour; this apple is hard and green, therefore this apple is sour.”", "Thomas Henry Huxley, ‘On our Knowledge of the Causes of the Phenomena of Organic Nature’, 1863")}
      <p>In the figure, ${M.APPLES.tried} tried apples (blue) send their evidence up to the law (red): induction. The law then comes down to the third apple, and to the verdict, ‘${M.APPLES.verdict}’: deduction. Huxley himself admits the induction rests on ‘a very small basis’; he strengthens it with more cases from Somersetshire, Normandy and North America.</p>
      <p>The Declaration is deductive: a general principle (when government destroys the people’s rights, they may abolish it), facts showing the king has done so, and the conclusion, ‘We, therefore …’. Paine’s opponents reasoned inductively from too few cases: one period of flourishing.</p>`,
    cam: { target: [ST.induct + 0.5, 2.6, 0], az: -8, el: 10, dist: 56 }, lit: 'law', look: {}, scene: 'induct',
    fig: "ऊपर उदाहरण, नीचे नियम",
  },
  {
    kicker: "6.A · तर्क को क्रम देना", title: "तर्क को क्रम देना", sub: "अनुच्छेदों का क्रम तर्क-क्रम का हिस्सा है",
    body: `
      <p class="lede">Because the sequence of paragraphs reveals the line of reasoning, choosing the order is part of the argument, not a matter of neatness. The course asks: ‘How might you sequence the paragraphs of your argument to enhance your line of reasoning?’</p>
      <p>Common arrangements:</p>
      <ul>
        <li><b>Chronological</b>: in time order. Natural for narration and for history; shows how a problem grew.</li>
        <li><b>Order of importance</b>: usually from the least to the most important, so the strongest point is the last one the reader meets; sometimes strongest first, to win an impatient audience early.</li>
        <li><b>Problem–solution</b>: what is wrong, why, and what should be done.</li>
        <li><b>Spatial</b>: by place (near to far, outside to inside), mostly within description.</li>
        <li><b>Concession and refutation</b>: an opposing view stated fairly, then answered, often just before the conclusion.</li>
        <li><b>General to specific</b>, or the reverse: a principle and its cases, or cases building to a principle (the deductive and inductive shapes).</li>
      </ul>
      <p>The figure takes four paragraphs of an argument for a town flood wall (made up for Atlas) and arranges them twice: by date (${M.FLOOD.map(f => f.year).join(', ')}), then by how strongly each supports the claim, with ${M.FLOOD.reduce((b, f) => f.weight > b.weight ? f : b).name} (red) last. The paragraphs are the same; the argument they make is not. By date, the essay tells a history; by importance, it builds a case.</p>`,
    cam: { target: [ST.arrange, 2.4, 0], az: -8, el: 12, dist: 40 }, lit: 'strongest', look: {}, scene: 'arrange',
    fig: "वही अनुच्छेद, दो क्रम",
  },
  {
    kicker: "6.C · अपना तर्क-क्रम लिखना", title: "तर्क-क्रम लिखना", sub: "दावे क्रम में, विवेचन हर जगह, और आगे बढ़ाने वाली विधियाँ",
    body: `
      <p class="lede">On all three essays, Row B of the rubric scores evidence and commentary together, from 0 to ${E.rowB}, and its top band asks you to <i>consistently</i> explain how the evidence supports a line of reasoning.</p>
      ${tbl(["पंक्ति B", "इस स्तर पर विवेचन"], [
        ['1', "प्रमाण का सारांश देता है पर यह नहीं समझाता कि वह तर्क का समर्थन कैसे करता है"],
        ['2', "समझाता है कि कुछ साक्ष्य तर्क से कैसे जुड़ता है, पर कोई तर्क-क्रम स्थापित नहीं होता, या वह दोषपूर्ण है"],
        ['3', "समझाता है कि कुछ प्रमाण line of reasoning का समर्थन कैसे करता है"],
        ['4', "लगातार समझाता है कि प्रमाण line of reasoning का समर्थन कैसे करता है"],
      ])}
      <p>A plan that earns the top band:</p>
      <ul>
        <li><b>Write the thesis, then the claims as a chain.</b> Before you draft, write each body paragraph’s claim as one sentence, and check that each one moves the argument forward rather than sideways.</li>
        <li><b>Open each paragraph with its claim</b>, not with a quotation or a fact. The reader should know what the evidence is for before seeing it.</li>
        <li><b>After every piece of evidence, explain it.</b> At least as many words of commentary as of quotation. Use verbs that show reasoning: ‘this suggests’, ‘which means’, ‘because’.</li>
        <li><b>End each paragraph by linking back</b> to the thesis or forward to the next claim.</li>
        <li><b>Choose a method that fits the claim</b>: define a disputed term before arguing about it; trace effects to show a danger; compare to show a choice; tell a story to make an abstraction personal.</li>
      </ul>
      <p>The figure is the path again: each commentary ramp is what lets the reader reach the next stone.</p>`,
    cam: { target: [ST.commentary + 0.6, 2.4, 0], az: 14, el: 12, dist: 44 }, lit: 'commentary', look: {}, scene: 'commentary',
    fig: "हर चरण पर विवेचन",
  },
  {
    kicker: "5.A · पठन प्रश्न", title: "तर्क-क्रम संबंधी प्रश्न: पठन", sub: "गद्यांश के संगठन के बारे में परीक्षा क्या पूछती है",
    body: `
      <p class="lede">तर्क-क्रम और संगठन पर पठन प्रश्न पूछते हैं कि गद्यांश का कोई भाग तर्क में क्या <i>करता</i> है, यह नहीं कि वह क्या कहता है।</p>
      <p>विशिष्ट प्रश्न-रूप:</p>
      <ul>
        <li>‘In the fourth paragraph, the writer introduces a hypothetical scenario primarily to …’</li>
        <li>‘The writer criticizes the logic of those who … on the grounds that they have …’</li>
        <li>‘Which of the following best describes the function of the third paragraph in relation to the second?’</li>
        <li>‘The writer develops the argument in the passage primarily by …’ (विकास की एक विधि)</li>
        <li>‘The shift in the passage from … to … serves to …’</li>
      </ul>
      <p>एक कारगर तरीका:</p>
      <ol>
        <li>पढ़ते समय हर अनुच्छेद के लिए हाशिये में एक क्रिया में उसका काम लिखें: <i>concedes</i>, <i>illustrates</i>, <i>defines</i>, <i>turns</i>, <i>concludes</i>।</li>
        <li>‘primarily to’ वाले प्रश्न में वह दावा खोजें जिसकी सेवा वह भाग करता है। उत्तर उस कार्य का नाम लेता है, उसके भीतर के किसी ब्योरे का नहीं।</li>
        <li>ऐसे विकल्प हटाएँ जो गद्यांश के बारे में सच हैं पर उस भाग के बारे में नहीं, और ऐसे जो बहुत कड़े (‘proves’, ‘refutes entirely’) या बहुत संकीर्ण हैं।</li>
        <li>संक्रमणों पर ध्यान दें: ‘But’, ‘Yet’ और ‘however’ वे मोड़ बताते हैं जहाँ तर्क की दिशा बदलती है, और प्रश्न वहीं जुटते हैं।</li>
      </ol>`,
    cam: { target: [ST.path + 1, 2.2, 0], az: 16, el: 22, dist: 64 }, lit: 'claim', look: {}, scene: 'path',
    fig: "हर भाग क्या करता है",
  },
  {
    kicker: "6.B · लेखन प्रश्न", title: "तर्क-क्रम संबंधी प्रश्न: लेखन", sub: "संक्रमण, स्थान, व्याख्या",
    body: `
      <p class="lede">लेखन प्रश्न किसी छात्र का क्रमांकित वाक्यों वाला मसौदा देते हैं और कहते हैं कि लेखक की इच्छा के अनुसार उसे संशोधित करें। इस अध्याय को तीन तरह के प्रश्न परखते हैं।</p>
      <ul>
        <li><b>कौन-सा संक्रमण सबसे अच्छा है?</b> ‘The writer wants to add a phrase at the beginning of sentence 5 to set up a comparison with the idea discussed in sentence 4.’ पहले विकल्पों को अनदेखा करें। अपने शब्दों में कहें कि वाक्य 5 का वाक्य 4 से क्या संबंध है (जोड़ता है, विरोध करता है, परिणाम है, उदाहरण देता है, स्वीकार करता है), फिर वही शब्द चुनें जो उस संबंध को नाम देता है। गलत विकल्प आमतौर पर किसी और संबंध के लिए अच्छे संक्रमण होते हैं।</li>
        <li><b>वाक्य कहाँ जाना चाहिए?</b> ‘The writer wants to add the following sentence to the third paragraph … Where would the sentence best be placed?’ नए वाक्य के पहले शब्द देखें: कोई सर्वनाम (‘This means’, ‘These’) या संक्रमण किसी विशिष्ट चीज़ की ओर वापस इशारा करता होना चाहिए। उसे ठीक उस वाक्य के बाद रखें जिसे वह समझाता है। आकृति में नया वाक्य एक ऐसी जगह आज़माता है जहाँ उसके पहले कुछ ऐसा नहीं जिसे वह समझाए, और फिर उस जगह जाता है जहाँ वह फिट बैठता है।</li>
        <li><b>कौन-सा रूप सबसे अच्छी व्याख्या करता है?</b> ‘The writer wants to provide a convincing explanation for why …’ उत्तर विवेचन (commentary) होता है: वह दावे से जुड़कर बताता है कि <i>कैसे</i> या <i>क्यों</i>। गलत उत्तर बिना समझाए कोई तथ्य, तारीख़ या संबंधित बात जोड़ देते हैं।</li>
      </ul>
      <p>ये भी आम हैं: कौन-सा वाक्य हटाना चाहिए (जो एकता तोड़ता है), और वाक्यों या अनुच्छेदों का कौन-सा क्रम सबसे तर्कसंगत है (जिसमें हर चरण केवल अपने से पहले के चरणों पर निर्भर हो)।</p>
      <p>प्रश्न हमेशा आपको लेखक का लक्ष्य बता देता है। चुनने से पहले उस लक्ष्य को फिर पढ़ें, और वह विकल्प चुनें जो उसे पूरा करे, वह नहीं जो सबसे अच्छा सुनाई देता है।</p>`,
    cam: { target: [ST.insert + 1.5, 0.4, 0], az: -12, el: 50, dist: 34 }, lit: 'newsent', look: {}, scene: 'insert',
    fig: "वाक्य कहाँ फिट बैठता है",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const tr = s => M.TRANS[M.transAt(s).k];
const meth = k => M.METHODS.find(m => m.key === k);
const mp = (k, extra) => ({ text: `${meth(k).name}: ${meth(k).text}.${extra ? ` ${extra}` : ''}`, facts: () => [['in the CED list', meth(k).core ? 'yes' : "नहीं: एक आम जोड़"]] });
const transPlate = t => ({ text: `${t.name}: ${t.rel}। सेतु: ${t.shape}।`, facts: () => [['transitions', t.words.join(', ')]] });
export const PLATES = {
  ground: { text: "पूरा तर्क: पाठक पहले वाक्य से आख़िरी वाक्य तक क्या पार करता है।", facts: () => [["मुख्य अनुच्छेद", `${M.CLAIMS}`], ['steps', `${M.STEPS}`]] },
  evid: { text: "साक्ष्य: वे तथ्य, उदाहरण, ब्योरे और उद्धरण जिन पर कोई दावा टिका है। अकेले यह कुछ सिद्ध नहीं करता; विवेचन उसे जोड़ता है।", facts: () => [['kinds', "तथ्य, आँकड़े, किस्से, अवलोकन, उद्धरण, विशेषज्ञों के मत"]] },
  claim: { text: "दावे: हर मुख्य अनुच्छेद की बात, थीसिस की ओर तर्क-क्रम में एक चरण।", facts: () => [['claims', `${M.CLAIMS}`]] },
  thesis: { text: "थीसिस: वह पक्ष जिसे पूरा तर्क-क्रम सही ठहराता है। वह पहले आ सकती है या अंत में पहुँची जा सकती है।", facts: () => [] },
  reader: { text: "पाठक, चरण-दर-चरण राह दिखाया गया। हर पत्थर पिछले से पहुँचने योग्य होना चाहिए।", facts: s => [["सीढ़ी पर", `${Math.min(Math.floor(M.walkAt(M.U(s, 'path'))) + 1, M.STEPS)} of ${M.STEPS}`]] },
  ground2: { text: "वही अंग, दो क्रमों में दो तर्क।", facts: () => [] },
  first: { text: "थीसिस पहले: लेखक दावा बताता है, फिर उसे सही ठहराने वाला तर्क-क्रम विकसित करता है। शुरू से स्पष्ट।", facts: () => [['example', "Paine, Common Sense: समाज एक वरदान, सरकार एक आवश्यक बुराई"]] },
  last: { text: "थीसिस अंत में: लेखक पाठक को तर्क-क्रम से ले जाकर थीसिस पर पहुँचता है। संशयी श्रोता-वर्ग के लिए अच्छा।", facts: () => [['example', "घोषणा-पत्र: सिद्धांत, तथ्य, फिर “We, therefore …”"]] },
  ground3: { text: 'One body paragraph: a claim, evidence for it, and commentary explaining how the paragraph contributes to the reasoning.', facts: () => [] },
  cevid: { text: "साक्ष्य: जो लेखक दिखा सकता है। यहाँ, पाठ से एक उद्धरण।", facts: () => [["खुद को समझाता है?", 'no']] },
  cclaim: { text: "वह दावा जिस पर अनुच्छेद तर्क करता है, साक्ष्य के ऊपर: पाठक को वहाँ तक उठाकर ले जाना पड़ता है।", facts: () => [] },
  commentary: { text: 'Commentary: how and why this evidence supports this claim, and its significance for the line of reasoning.', facts: s => [["ढलान बनी", `${M.PLANKS} में से ${Math.round(M.PLANKS * M.comU(M.U(s, 'commentary')).build)} तख़्ते`]] },
  summary: { text: "सार: साक्ष्य को दोहराना। यह चक्कर काटकर वहीं खत्म होता है जहाँ शुरू हुआ था: पंक्ति B का 1-अंक वाला स्तर।", facts: () => [["प्रति चक्कर फेरे", `${M.SUMMARY_LAPS}`]] },
  creader: { text: "पाठक, जिसे केवल विवेचन साक्ष्य से दावे तक ले जाता है।", facts: () => [] },
  ground4: { text: "पेन द्वारा उद्धृत एक तर्क जिसका वे खंडन करते हैं: अमेरिका ब्रिटेन के अधीन फला-फूला, इसलिए उसे जुड़े रहना चाहिए।", facts: () => [["Paine", "“Nothing can be more fallacious than this kind of argument.”"]] },
  gstones: { text: "कही गई कड़ियाँ: साक्ष्य (वह फला-फूला) और निष्कर्ष (इसलिए जुड़े रहना चाहिए)।", facts: () => [] },
  missing: { text: "छूटी हुई कड़ी: यह मान्यता कि जो कभी काम आया वह हमेशा काम आएगा। कह दिया जाए तो साफ़ गलत है: जो बच्चा दूध पर पला उसे अब भी माँस चाहिए।", facts: s => [['now', M.gapU(M.U(s, 'gap')).fill > 0.5 ? "कहा गया, और उजागर हुआ" : 'unstated']] },
  greader: { text: 'The reader stops where a step is missing: the argument is specious.', facts: () => [] },
  text: { text: "एक पूरा पाठ: तीन अनुच्छेद, हर एक वाक्यों से बना, हर वाक्य उपवाक्यों से।", facts: () => [['sentences', `${M.PARAS.reduce((a, b) => a + b)}`]] },
  paras: { text: "अनुच्छेद: हर एक एक दावा विकसित करता है।", facts: () => [['paragraphs', `${M.PARAS.length}`]] },
  sents: { text: "वाक्य, हर एक दो उपवाक्यों का।", facts: () => [] },
  stray: { text: "एक विषय से हटा वाक्य: शायद सच, पर वह किसी दावे की सेवा नहीं करता, इसलिए उससे कुछ नहीं जुड़ता। उसे हटाने से एकता लौट आती है।", facts: () => [['where', `अनुच्छेद ${M.STRAY.para + 1}, वाक्य ${M.STRAY.sent + 1}`]] },
  links: { text: 'Coherence: the logical links between ideas, at each level.', facts: s => { const l = M.LEVELS[M.part(s, 'levels', 3).k]; return [['level', l.name], ['', l.text]]; } },
  ground6: { text: "रूज़वेल्ट की चार स्वतंत्रताएँ, 6 जनवरी 1941।", facts: () => [['freedoms', `${M.FREEDOMS.length}`]] },
  ords: { text: "दोहराया गया ढाँचा: “The first is … The second is …”: समानांतर संरचना बताती है कि चारों बातें एक ही सूची की हैं।", facts: () => M.FREEDOMS.map(f => [f.ord.toLowerCase(), f.name]) },
  names: { text: "स्वतंत्रताएँ स्वयं: हर वाक्य का केवल वही भाग जो बदलता है।", facts: () => M.FREEDOMS.map((f, i) => [`${i + 1}`, f.name]) },
  ends: { text: "दोहराया गया अंत हर स्वतंत्रता को एक-सा दायरा देता है। चौथी में “anywhere” है।", facts: () => M.FREEDOMS.map((f, i) => [`${i + 1}`, f.end]) },
  threadz: { text: 'Repetition and parallel structure develop the relationship between the sentences.', facts: () => [] },
  ground7: { text: "एक तर्क-क्रम: सात संक्रमणों से जुड़े आठ विचार।", facts: s => [['crossing', tr(s).name]] },
  ideas: { text: "विचार: वाक्य या अनुच्छेद। उनके बीच के संक्रमण बताते हैं कि हर एक पिछले से कैसे जुड़ता है।", facts: () => [] },
  breader: { text: "पाठक, एक बार में एक संक्रमण पार करता हुआ।", facts: s => [['now', `${tr(s).name}: ${tr(s).words.slice(0, 3).join(', ')}`]] },
  ...Object.fromEntries(M.TRANS.map(t => [t.key, transPlate(t)])),
  shelf: { text: 'Methods of development: common approaches that develop and organize an argument’s reasoning and let the reader trace it.', facts: () => [["दिखाई गई विधियाँ", `${M.METHODS.length}`], ['named in the course description', `${M.METHODS.filter(m => m.core).length}`]] },
  narr: mp('narr', 'Events in time order, then a reflection on their significance. Franklin: the whistle, then “Don’t give too much for the whistle.”'),
  desc: mp('desc', "ट्वेन का सूर्यास्त, नदी सीखने से पहले का।"),
  defn: mp('defn', "Newman: जेंटलमैन “one who never inflicts pain” है।"),
  comp: mp('comp', 'Like categories must be used. Twain: the same sunset, feature by feature, as beauty and as information.'),
  cause: mp('cause', "Washington: गुटबाज़ी → अव्यवस्था → एक शक्तिशाली व्यक्ति की चाह → तानाशाही।"),
  class: mp('class', "एक ही सिद्धांत से छाँटना, जैसे न्यायसंगत और अन्यायपूर्ण कानूनों के भेद में।"),
  exem: mp('exem', "Franklin के उदाहरणों की शृंखला: दरबारी, राजनेता, कंजूस, हर एक अपनी सीटी के लिए ज़्यादा दे रहा।"),
  ground9: { text: "हक्सले की फलों की दुकान, 1863 में मज़दूरों को दिए व्याख्यान से।", facts: () => [] },
  cases: { text: "उदाहरण: दो परखे गए सेब, हर एक कठोर, हरा और खट्टा। आगमन इन्हीं से सामान्यीकरण करता है।", facts: () => [['cases', `${M.APPLES.tried}`], ["हक्सले", "“a very small basis”"]] },
  law: { text: "आगमन से पहुँचा सामान्य नियम, जो निगमन का आधार-वाक्य बनता है।", facts: () => [['law', M.APPLES.law]] },
  newcase: { text: "एक नया उदाहरण: लघु आधार-वाक्य, “this apple is hard and green”।", facts: () => [] },
  verdict: { text: "न्यायवाक्य (syllogism) का निष्कर्ष, और निर्णय।", facts: () => [['conclusion', M.APPLES.verdict]] },
  ground10: { text: "शहर की बाढ़-दीवार के पक्ष में एक तर्क, Atlas के लिए गढ़ा गया: चार अनुच्छेद, हर एक एक बाढ़ के बारे में।", facts: () => [] },
  cards: { text: "अनुच्छेद। ऊँचाई दिखाती है कि हर एक दावे का कितना सशक्त समर्थन करता है।", facts: s => [['order', M.arrW(M.U(s, 'arrange')) < 0.5 ? 'chronological' : "महत्व का क्रम"], ...M.FLOOD.map(f => [f.name, `strength ${f.weight}`])] },
  strongest: { text: "सबसे सशक्त अनुच्छेद: महत्व के क्रम में अंतिम, इसलिए पाठक वही साथ ले जाता है।", facts: () => { const b = M.FLOOD.reduce((x, f) => f.weight > x.weight ? f : x); return [['paragraph', b.name]]; } },
  ground11: { text: "सात क्रमांकित वाक्यों का एक छात्र-मसौदा, Atlas के लिए लिखा गया।", facts: () => [] },
  draft: { text: "मसौदे के वाक्य क्रम से। नया वाक्य उस वाक्य के बाद आना चाहिए जिसे वह समझाता है या जिसकी ओर वह लौटता है।", facts: () => [['sentences', `${M.DRAFT.n}`]] },
  newsent: { text: "जोड़ा जाने वाला वाक्य। वाक्य 2 के बाद आज़माने पर वह वहाँ किसी चीज़ की ओर नहीं लौटता; वाक्य 5 के बाद वह फिट बैठता है।", facts: () => [["सबसे उपयुक्त स्थान", `वाक्य ${M.DRAFT.right} के बाद`]] },
};
