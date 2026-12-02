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
    kicker: "अध्याय 5", title: "अलंकारिक भाषा", sub: "शब्द-चयन, बिंब, तुलना और प्रतीक",
    body: `
      <p class="lede">लेखक कोई बात शायद ही कभी केवल एक बार, या केवल सीधे-सीधे कहते हैं। वे ऐसा शब्द चुनते हैं जिसके दो अर्थ हों, एक चीज़ को दूसरी के पास रखते हैं ताकि उसके गुण उस पर चढ़ जाएँ, और किसी वस्तु को विचार जमा करने देते हैं जब तक वह उन विचारों का प्रतीक न बन जाए।</p>
      <p>आकृति इस अध्याय के केंद्र की चाल दिखाती है। शेक्सपियर अपनी प्रियतमा (<b>मुख्य विषय</b>, लाल) को “a summer’s day” (<b>तुलना का विषय</b>, नीला) के पास रखते हैं। गुण एक-एक करके ग्रीष्म-दिवस से निकलते हैं। कुछ आगे चले जाते हैं (${list(go(T18))}); कुछ पीछे रह जाते हैं (${list(stay(T18))}), और सॉनेट का मर्म उसी में है जो पीछे रह जाता है। तुलना को पढ़ने का अर्थ है पूछना कि कौन-से गुण पार जाते हैं, और क्यों।</p>
      <p>अध्याय सबसे छोटी इकाई से सबसे बड़ी तक जाता है: शाब्दिक और लाक्षणिक अर्थ; एक से अधिक अर्थ वाले शब्द; संदर्भित (referent) और अस्पष्टता; दोहराव और ध्वनि; वर्णनात्मक शब्द और बिंब; उपमा, रूपक और संदर्भ की भूमिका; अतिशयोक्ति, न्यूनोक्ति और मानवीकरण; विस्तारित रूपक और conceit; संकेत (allusion); प्रतीक और motif; और अंत में, निबंध में तुलना के बारे में कैसे लिखा जाए। उदाहरण कविताओं, लघु गल्प और उपन्यासों से हैं, जैसे परीक्षा के अनुच्छेद होते हैं।</p>
      <p>AP परीक्षा में, शब्द-चयन, बिंब और प्रतीकों पर प्रश्न बहुविकल्पीय का 10–13% हैं, और तुलना पर प्रश्न और 10–13%: कुल मिलाकर 20–26%। कविता-विश्लेषण निबंध इस अध्याय पर किसी भी और अध्याय से अधिक निर्भर है। प्रश्न कभी किसी युक्ति का नाम बताने के लिए नहीं पूछते; वे पूछते हैं कि शब्द क्या करते हैं।</p>`,
    cam: { target: [ST.meta, 3.2, 0], az: -6, el: 10, dist: 60 }, lit: 'traits', look: {}, scene: 'meta',
    fig: "गुण एक चीज़ से दूसरी तक जाते हैं",
  },
  {
    kicker: "5.A", title: "शाब्दिक और लाक्षणिक", sub: "जब शब्द केवल वही नहीं कह सकते जो वे कहते हैं",
    body: `
      <p class="lede">A <b>literal</b> meaning is what the words say at face value. A <b>figurative</b> meaning is what they stand for beyond it. Most figurative language announces itself the same way: taken literally, the words stop making sense.</p>
      ${poem(M.HOPE, "Emily Dickinson, “Hope is the thing with feathers” (Poems, Second Series, 1891), पंक्तियाँ 1–8")}
      <p>Read line 1 literally and you have a bird. Line 2 breaks the literal reading: no bird “perches in the soul”. The song has no words, and it never stops. Each line of context pushes the reading further from a bird and toward a feeling, as the pointer swings in the figure. By line 8, the “little bird” that “kept so many warm” is plainly hope, which comforts people in hard times (“the gale”, “the storm”).</p>
      <p>The skill is to <b>distinguish</b> the two, not to throw the literal away. The bird still matters: hope is small, light, easily overlooked, and yet it sings in a storm. The figurative meaning is built out of the literal one.</p>
      <p>On the exam the stem reads “In context, the phrase … most nearly suggests” or “The phrase … can best be understood as”. Two traps: the <b>too-literal</b> choice (the speaker hears a real bird) and the choice that is figurative but <b>unsupported</b> (hope as a trap or a burden). The key is the reading the surrounding lines allow.</p>
      ${essay("डिकिन्सन आशा को पक्षी बनाती हैं ताकि वह छोटी होकर भी अपराजित हो सके: “little bird” “sweetest in the gale” गाता है, इसलिए आशा तब सबसे प्रबल होती है जब उसकी सबसे अधिक ज़रूरत होती है।")}`,
    cam: { target: [ST.lit - 2.8, 2.6, 0], az: -6, el: 10, dist: 54 }, lit: 'figurative', look: {}, scene: 'lit',
    fig: "संदर्भ पाठ को घुमाता है",
  },
  {
    kicker: "5.A", title: "एक से अधिक अर्थ वाले शब्द", sub: "वाच्यार्थ (denotation), व्यंजना (connotation) और उनके बीच की सूक्ष्मता",
    body: `
      <p class="lede">A word’s <b>denotation</b> is its dictionary meaning. Its <b>connotations</b> are the associations it brings with it. Words with several meanings, or strong connotations, “add nuance or complexity” to a text.</p>
      ${poem(M.LONDON.slice(0, 4), "William Blake, “London” (Songs of Experience, 1794; modernized spelling), पंक्तियाँ 1–4")}
      <p>“Chartered” denotes something granted a charter: a city’s rights, a company’s license. Charters were documents of liberty. Blake turns the word against itself. If a street is chartered, someone owns it, maps it, hires it out; and in line 2 even the river is chartered, as if nature itself had been bought. In the figure the denotation sits at the core and the connotations ring outward one at a time: ${list(M.CONN.rings)}.</p>
      <p>Line 3 doubles a word too. Blake’s own engraved plate reads “And mark in every face I meet”, a verb (I notice) beside the noun “Marks” in line 4; this edition prints “A mark”. Either way, seeing and scarring become the same act.</p>
      <p>Connotation is the difference between near-synonyms. Scrooge is “covetous”, not “thrifty”: the same habit, judged. When a question asks why a writer chose a word, compare it with the plainer word the writer did not choose.</p>
      <p>Exam stems: “The word … in line 1 most nearly means” (choose the meaning that fits this context, not the most common one) and “The repetition of ‘chartered’ chiefly emphasizes”. A trap: the choice that gives the word’s modern or everyday sense.</p>
      ${essay("टेम्स को भी “chartered” कहकर, ब्लेक सुझाते हैं कि लंदन में कुछ भी, प्रकृति तक नहीं, स्वामित्व से मुक्त है: जिस शब्द का कभी अर्थ स्वतंत्रता था, उसका अब अर्थ नियंत्रण है।")}`,
    cam: { target: [ST.conn - 1.2, 2.0, 0.6], az: -4, el: 34, dist: 58 }, lit: 'rings', look: {}, scene: 'conn',
    fig: "एक शब्द, अर्थों के घेरे",
  },
  {
    kicker: "5.B", title: "संदर्भित (referent) और अस्पष्टता", sub: "“it” किसकी ओर लौटता है, और जो पाठ खुले रहते हैं",
    body: `
      <p class="lede">An <b>antecedent</b> is a word, phrase or clause that comes before its <b>referent</b>, the pronoun or noun that points back to it. When a referent could point to more than one antecedent, it is <b>ambiguous</b>, and that changes the interpretation.</p>
      ${prose(M.YGB.filter(Boolean).join(' ').replace('a pink ribbon. “My', 'a pink ribbon.</p><p style="margin: 0 0 .5em">“My'), "Nathaniel Hawthorne, “Young Goodman Brown” (1835; Mosses from an Old Manse, 1846)")}
      <p>“The young man seized it”: “it” has one antecedent, “something”, and the next clause names it, a pink ribbon. Then “My Faith is gone!” Faith is his wife’s name, and faith is what a Puritan would fear to lose. The sentence means both: he believes his wife has joined the witches, and with her he loses his belief that anyone is good (“There is no good on earth”). The figure sends the phrase to one antecedent, then the other, then both.</p>
      <p><b>Ambiguity</b> more broadly “allows for different readings and understandings of a text by different readers”. Hawthorne builds it in on purpose. Near the end he asks: “Had Goodman Brown fallen asleep in the forest and only dreamed a wild dream of a witch-meeting? Be it so if you will.” Frost’s speaker says he “shall be telling this with a sigh”: of regret, of contentment, or of a man who knows his story is a little untrue.</p>
      <p>On the exam: “The pronoun ‘it’ in line 6 refers to” (trap: the nearest noun, not the right one). For ambiguity, a good answer does not pick one reading and discard the other; it explains what holding both does.</p>
      ${essay("क्योंकि “Faith” उसकी पत्नी और उसकी आस्था दोनों का नाम है, ब्राउन की पुकार एक निजी क्षति को एक आध्यात्मिक क्षति से जोड़ देती है, ताकि एक व्यक्ति पर भरोसा खोना सबके प्रति भरोसा खोना बन जाए।")}`,
    cam: { target: [ST.fork - 1.8, 2.8, 0], az: -6, el: 10, dist: 54 }, lit: 'refer', look: {}, scene: 'fork',
    fig: "एक वाक्यांश, दो antecedents",
  },
  {
    kicker: "5.B", title: "दोहराव और ध्वनि", sub: "प्रतिध्वनि से बल: दोहराए शब्द, अनुप्रास",
    body: `
      <p class="lede">Words or phrases “may be repeated to emphasize ideas or associations”. <b>Alliteration</b>, the same first sound in nearby words, ties those words together and stresses what they share.</p>
      ${poem(M.LONDON, "William Blake, “London” (1794), पंक्तियाँ 1–8")}
      <p>The figure counts them off the lines. “Every” comes ${M.N_EVERY} times in eight lines: every face, every cry, every man, every voice, every ban. Repetition turns one sight into a whole city; no one escapes. Then the m- sounds, ${M.N_M} of them: “mark … meet … Marks … marks … man … mind-forged manacles”. Alliteration links the marks on faces to the “manacles” the speaker hears, and “mind-forged” says who made the chains: the people’s own minds.</p>
      <p>Prose repeats, too. Dickens opens a novel with a chain of paired clauses:</p>
      ${prose(M.CITIES, "Charles Dickens, A Tale of Two Cities (1859), आरंभ")}
      <p>Each pair repeats a frame (“it was the … of …”) and reverses its content, so the repetition itself argues that the age was both at once.</p>
      <p>You will not be asked to label meter or rhyme schemes. You may be asked what a repetition or a sound pattern does: “The repetition of ‘every’ in lines 5–7 chiefly serves to”. The answer names an effect (universality, insistence, a growing intensity), not the device.</p>
      ${essay("ब्लेक का “every”, दूसरे छंद में दोहराया गया, पीड़ा को सार्वभौमिक बना देता है, और “mind-forged manacles” का अनुप्रास उनके देखे निशानों को उन बेड़ियों से बाँध देता है जिन्हें लोगों के सिवा किसी ने नहीं गढ़ा।")}`,
    cam: { target: [ST.echo - 1.8, 2.4, 0], az: -6, el: 10, dist: 46 }, lit: 'every', look: {}, scene: 'echo',
    fig: "प्रतिध्वनियाँ गिनना",
  },
  {
    kicker: "5.D", title: "वर्णनात्मक शब्द और इंद्रिय-बिंब", sub: "विशेषण और क्रिया-विशेषण; इंद्रियों के लिए बिंब",
    body: `
      <p class="lede">Descriptive words, such as adjectives and adverbs, qualify the things they describe and shape how a reader meets them. They also build <b>sensory imagery</b>: language that reaches sight, sound, touch, taste or smell.</p>
      ${prose(M.CAROL, "Charles Dickens, A Christmas Carol (1843), Stave One")}
      <p>Seven descriptive words pile on Scrooge before a single action: “squeezing, wrenching, grasping, scraping, clutching, covetous, old”. Five of them are verbs turned into adjectives, so even at rest he is gripping something. The narrator’s judgment arrives through the modifiers.</p>
      ${poem(M.OWEN, "Wilfred Owen, “Dulce et Decorum Est” (Poems, 1920), पंक्तियाँ 1–14")}
      <p>Owen’s images in the figure fall into bins: ${S('sight')} of sight, ${S('sound')} of sound, ${S('body')} of touch and the body. The body wins: “Bent double”, “Knock-kneed”, “limped on, blood-shod”. The soldiers are experienced through aching, failing bodies, and sight comes last and dim, “through the misty panes”.</p>
      <p>An image “can be literal or it can be a form of a comparison”. “Bent double” is literal; “like old beggars under sacks” is an image and a simile at once, and it ages young men into beggars.</p>
      <p>Exam stems: “The imagery in lines 1–8 chiefly emphasizes”, “The descriptive details … serve primarily to”. Distractors name a sense the lines do not use, or an effect (heroism, excitement) the details work against.</p>
      ${essay("ओवेन के बिंब सबसे पहले शारीरिक हैं (“Knock-kneed”, “blood-shod”, “lame”), इसलिए पाठक कुछ भी देखने से पहले मार्च को थकान के रूप में महसूस करता है, और शीर्षक जिस गौरव का वादा करता है वह कभी प्रकट नहीं होता।")}`,
    cam: { target: [ST.senses - 1.9, 2.6, 0], az: -6, el: 10, dist: 50 }, lit: 'bins', look: {}, scene: 'senses',
    fig: "बिंब, इंद्रिय के अनुसार",
  },
  {
    kicker: "5.D", title: "एक पैटर्न के रूप में बिंब", sub: "कई बिंब, एक विचार",
    body: `
      <p class="lede">A collection of images, <b>imagery</b>, can emphasize an idea in part of a text or all through it. One image is a detail; a pattern of them is an argument.</p>
      ${poem(M.AUTUMN, "John Keats, “To Autumn” (1820), पंक्तियाँ 1–11")}
      <p>Almost every line adds weight. Autumn and the sun “load and bless” the vines; the apples “bend” the trees; fruit is filled “to the core”; the gourd swells, the hazel shells are plumped, flowers keep budding “more, / And still more”. The figure drops each image of plenty into one vessel, the stanza, until the last one, “o’er-brimm’d”, sits above the rim.</p>
      <p>The pattern has a turn inside it. Fullness is ripeness, and ripeness is the point just before decay. The bees “think warm days will never cease”, which tells us they will. Keats’s later stanzas move from plenty toward ending: the “soft-dying day”, the “stubble-plains”, the “gathering swallows”. Read the pattern and you see the poem’s shape: it celebrates autumn because it is the end.</p>
      <p>On the exam, a pattern question looks like “The images in lines 3–8 have in common” or “Throughout the passage, the imagery of … suggests”. Find what the images share, then ask what changes in the pattern, and where.</p>
      ${essay("कीट्स अपना पहला छंद परिपूर्णता के बिंबों से भर देते हैं, फल लदे, झुके, फूले और “o’er-brimm’d”, इसलिए प्रचुरता स्वयं एक चेतावनी बन जाती है: ऋतु उस बिंदु तक भर गई है जहाँ वह केवल ख़ाली ही हो सकती है।")}`,
    cam: { target: [ST.pattern - 3.5, 2.6, 0], az: -6, el: 12, dist: 46 }, lit: 'fullness', look: {}, scene: 'pattern',
    fig: "किनारे के पार तक भरा",
  },
  {
    kicker: "6.A", title: "उपमा", sub: "मुख्य विषय, तुलना का विषय, और क्या स्थानांतरित होता है",
    body: `
      <p class="lede">A <b>simile</b> uses “like” or “as” to liken two things, in order to transfer the traits or qualities of one to the other. The thing being described is the <b>main subject</b>; the thing it is compared to is the <b>comparison subject</b>.</p>
      ${poem(M.BURNS, "Robert Burns, “A Red, Red Rose” (1794), पंक्तियाँ 1–12")}
      <p>Main subject: “my Luve”. Comparison subject: “a red, red rose, / That’s newly sprung in June”. In the figure the rose offers its traits: ${list(go(TB))} cross to the beloved; ${list(stay(TB))} stay behind. Nothing in the song asks for thorns. And the poem itself rules out wilting: the speaker will love “Till a’ the seas gang dry”.</p>
      <p>The second simile adds what the rose cannot: “like the melodie / That’s sweetly play’d in tune”. A rose is seen; a melody is heard, and it is in tune, in harmony. Two comparison subjects make the love both beautiful and harmonious.</p>
      <p>The function “relies on the selection of the objects being compared as well as the traits”. Owen’s soldiers, “like old beggars under sacks”, could have been compared to anything; he chose the poorest, most bent figures he could find. The choice is the meaning.</p>
      <p>Exam stems: “The simile in lines 1–2 serves to”, “The comparison of … to … emphasizes”. Wrong answers transfer the wrong trait (the rose’s fragility) or describe the comparison subject instead of the main subject.</p>
      ${essay("अपने प्रेम की तुलना “newly sprung in June” गुलाब से करके, बर्न्स उसे गुलाब की ताज़गी और रंग देते हैं, और फिर यह प्रण करके कि वह समुद्रों से भी लंबा चलेगा, गुलाब के छोटे जीवन को नकार देते हैं।")}`,
    cam: { target: [ST.meta, 3.2, 0], az: 6, el: 8, dist: 54 }, lit: 'comp', look: { sim: 1 }, scene: 'meta',
    fig: "एक उपमा: गुलाब से गुण",
  },
  {
    kicker: "6.B", title: "रूपक", sub: "“like” के बिना तुलना, और वे गुण जो वह चुनती है",
    body: `
      <p class="lede">A <b>metaphor</b> implies a likeness between two usually unrelated things to reveal or stress something about one of them, “though the differences between the two may also be revealing”. Like a simile, it has a main subject and a comparison subject.</p>
      ${poem(M.S18, "William Shakespeare, Sonnet 18 (1609)")}
      <p>Main subject: “thee”. Comparison subject: “a summer’s day”. Readers bring what they already know of summer: warmth, beauty, ease. Shakespeare lets only some of it across. The beloved is “more lovely and more temperate”, and fair. Then he lists what stays behind: “Rough winds”, a “lease” “all too short”, a sun “too hot” or “dimm’d”, and above all fading. The figure plays that sorting.</p>
      <p>A metaphor focuses not on the objects but on “the particular traits” of them. Here the differences are the argument: the beloved has a summer that will not end, “thy eternal summer shall not fade”, because the poem itself preserves it (“So long lives this, and this gives life to thee”). The sonnet starts by comparing a person to summer and ends by claiming that poetry beats time.</p>
      <p>Exam stems: “The speaker’s comparison in line 1 is primarily developed by”, “In lines 9–12 the speaker suggests that the beloved differs from a summer’s day in that”. A trap: assuming every trait of the comparison subject transfers.</p>
      ${essay("शेक्सपियर प्रियतमा की तुलना ग्रीष्म-दिवस से केवल यह दिखाने के लिए करते हैं कि तुलना क्या नहीं थाम सकती: ग्रीष्म हवादार, छोटा और मुरझाने वाला है, जबकि प्रियतमा का “eternal summer” टिकता है, क्योंकि सॉनेट उसे सँजोए रखता है।")}`,
    cam: { target: [ST.meta, 3.4, 0], az: -10, el: 12, dist: 51 }, lit: 'main', look: {}, scene: 'meta',
    fig: "क्या आगे जाता है, और क्या रह जाता है",
  },
  {
    kicker: "6.B", title: "संदर्भ तय करता है", sub: "तुलना क्या स्थानांतरित करती है, यह इस पर निर्भर है कि उसके आसपास क्या है",
    body: `
      <p class="lede">The same comparison can carry different traits. What is happening in the text determines what transfers, and a comparison can carry a perspective as well as a meaning.</p>
      <p>Take a sentence written for Atlas: “He was a lion.” Said of a soldier at the gate, it means courage. Said of a guest at a buffet, it means greed. The comparison subject is the same; the context chooses the trait.</p>
      ${poem(M.HUGHES, "Langston Hughes, “Mother to Son” (The Crisis, 1922), पंक्तियाँ 1–13")}
      <p>A crystal stair could be fragile, clear as glass, smooth and polished, grand and costly. The lines that follow decide which. “Tacks”, “splinters”, “boards torn up”, “no carpet”: every detail is a stair that is rough, cheap and unfinished. So the traits that matter are smoothness and grandeur, the stair of a wealthy house, and the metaphor is negative: life “ain’t been” that. In the figure the context lines light first, and only those two traits pass through them.</p>
      <p>The perspective comes with it. The mother does not complain about the stair; she keeps “a’climbin’ on”, “reachin’ landin’s”, “turnin’ corners”. The metaphor carries her attitude: hard-won endurance, offered to her son as an example.</p>
      <p>On the exam, the right answer for a comparison is the one the passage around it supports. Before choosing, reread two lines before and after.</p>
      ${essay("ह्यूज़ जीवन को इससे परिभाषित करते हैं कि वह क्या नहीं है, एक “crystal stair”, और आगे आने वाले कीलें, किरचें और ग़ायब कालीन छूटे हुए गुण को साफ़ कर देते हैं: माँ के जीवन में वह चिकनापन कभी नहीं रहा जो धन ख़रीदता है, और फिर भी वह उस पर चढ़ी है।")}`,
    cam: { target: [ST.ctx - 1.8, 2.8, 0], az: -6, el: 10, dist: 60 }, lit: 'gate', look: {}, scene: 'ctx',
    fig: "संदर्भ कुछ गुणों को आगे जाने देता है",
  },
  {
    kicker: "5.B", title: "अतिशयोक्ति और न्यूनोक्ति", sub: "किसी गुण को तथ्य से बड़ा या छोटा बनाना",
    body: `
      <p class="lede"><b>Hyperbole</b> exaggerates; <b>understatement</b> minimizes. Either one focuses attention on the trait it distorts and conveys a perspective on it.</p>
      ${poem(M.BURNS.slice(5, 14), "Robert Burns, “A Red, Red Rose” (1794), पंक्तियाँ 5–12", 5)}
      <p>No love lasts until the seas run dry or the rocks melt in the sun. Burns knows it, and so does the reader. The exaggeration is not a lie but a measure: it says how the love feels from inside, larger than any natural limit. In the figure the red column grows far past the plain fact.</p>
      ${poem(M.S130.slice(0, 1), "William Shakespeare, Sonnet 130 (1609), पंक्ति 1")}
      ${poem(M.S130.slice(1), "वही सॉनेट, पंक्तियाँ 11–14", M.S130_AT[1])}
      <p>Shakespeare goes the other way. Poets of his day compared their mistresses’ eyes to suns and their walk to a goddess’s. Sonnet 130 shrinks every trait to its plain size: her eyes are “nothing like the sun”, and “when she walks, treads on the ground”. The understatement mocks the inflated conventions, “false compare”, and in the couplet turns into a stronger compliment: a real woman, loved as she is, is “as rare” as any of those goddesses.</p>
      <p>Exam stems: “The hyperbole in lines 7–10 chiefly serves to”, “The speaker’s understatement in line 12 suggests”. The trap is reading the distortion literally (the speaker expects the seas to dry) or missing the tone it sets (sincere, ironic, mocking).</p>
      ${essay("बर्न्स अपने प्रेम को असंभव से नापते हैं, “Till a’ the seas gang dry”, जबकि शेक्सपियर अपने प्रेम को सादे तथ्य से नापते हैं, एक स्त्री जो “treads on the ground”; एक भावना की गहराई दिखाने के लिए बढ़ा-चढ़ाकर कहता है, दूसरा यह दिखाने के लिए घटाकर कहता है कि सच्चे प्रेम को बढ़ा-चढ़ाने की ज़रूरत नहीं।")}`,
    cam: { target: [ST.scale, 2.4, 0], az: -6, el: 8, dist: 38 }, lit: 'hyper', look: {}, scene: 'scale',
    fig: "जीवन से बड़ा, और छोटा",
  },
  {
    kicker: "6.C", title: "मानवीकरण", sub: "चीज़ों के लिए मानवीय गुण, और लोगों के लिए चीज़ों के गुण",
    body: `
      <p class="lede"><b>Personification</b> is a comparison that gives a human trait to a nonhuman object, entity or idea, and so characterizes it.</p>
      ${poem(M.CHARIOT, "Emily Dickinson, “Because I could not stop for Death” (“The Chariot”, Poems, 1890), पंक्तियाँ 1–8")}
      <p>Death is “kindly”, he “stopped for me”, “knew no haste”, and the speaker puts away her work “For his civility”. In the figure each human quality lands on Death, and a gentleman caller takes shape around him. Personification here does more than decorate: it makes the most feared thing courteous and patient, a suitor taking a lady for a drive, and so lets the poem treat dying calmly, even strangely pleasantly. That calm is the poem’s unsettling tone.</p>
      <p>Keats does the same for a season: in the second stanza of “To Autumn” Autumn sits “careless on a granary floor, / Thy hair soft-lifted by the winnowing wind”, a harvest worker resting.</p>
      <p>The reverse move also characterizes. When a writer gives a person the qualities of a nonhuman object, the narrator or speaker “communicates an attitude about that person”. Dickens’s Scrooge is “Hard and sharp as flint, from which no steel had ever struck out generous fire; secret, and self-contained, and solitary as an oyster.” The figure gives him a stone shell. Flint will make a spark only when struck; Scrooge never has. The narrator’s scorn is in the stone.</p>
      <p>Exam stems: “The personification of death in lines 1–4 primarily serves to”, “The comparison of Scrooge to flint suggests the narrator regards him as”. A trap: calling the effect “frightening” when the human traits given are kind.</p>
      ${essay("मृत्यु को एक शिष्ट सारथी बनाकर जिसने “kindly stopped”, डिकिन्सन आतंक की जगह शिष्टाचार रख देती हैं, ताकि वक्ता की कब्र तक की यात्रा अंत से कम और एक ऐसी सैर जैसी लगे जिसे ठुकराने का उसके पास समय नहीं था।")}`,
    cam: { target: [ST.pers - 0.6, 3.0, 0], az: -6, el: 8, dist: 52 }, lit: 'death', look: {}, scene: 'pers',
    fig: "मृत्यु एक भद्र पुरुष बनी",
  },
  {
    kicker: "6.B", title: "विस्तारित रूपक और conceit", sub: "एक तुलना, जो पूरी कविता में विकसित होती है",
    body: `
      <p class="lede">An <b>extended metaphor</b> is a comparison of main subject and comparison subject that persists through part or all of a text and grows through added details, similes and images. Its meaning, too, depends on context. A <b>conceit</b> is an extended metaphor, usually in poetry, that develops a complex comparison in a surprising or paradoxical way, often between the natural world and an individual.</p>
      ${poem(M.DONNE.slice(30), "John Donne, “A Valediction: forbidding mourning” (1633; Grierson’s old-spelling text), पंक्तियाँ 25–36", 25)}
      <p>A man about to travel tells his wife not to weep. Their two souls, he argues, are like a pair of drawing compasses: two legs, one instrument. Donne then works the comparison out detail by detail, as the figure does. She is the “fixt foot” in the center; when he roams, her leg “leanes, and hearkens after it”, and stands upright again “as that comes home”. Her steadiness keeps his path true, “Thy firmnes makes my circle just”, and a compass circle ends where it began, as he will return to her.</p>
      <p>The surprise is the point. A compass is cold, mathematical, a tool; love poems compare women to roses. Donne’s choice says their love is not of the senses (“Dull sublunary lovers love / (Whose soule is sense)”) but of the mind, precise and unbreakable. Earlier the poem compares their souls to gold “to ayery thinnesse beate”: separation stretches their love without breaking it. Hughes’s crystal stair is an extended metaphor too: tacks, landings and corners all extend it.</p>
      <p>The exam does not ask you to label a conceit. It asks how a comparison develops: “The comparison in lines 25–36 is extended primarily through”, “The image of the circle in line 35 suggests”.</p>
      ${essay("डन अपने परकार को तीन छंदों तक बढ़ाते हैं ताकि हर गति एक वादा बन जाए: उसका स्थिर पैर उसके पैर की ओर झुकता है, उसकी दृढ़ता उसके वृत्त को “just” बनाती है, और वृत्त का अपने आरंभ पर लौटना उसका उसके पास लौटना बन जाता है।")}`,
    cam: { target: [ST.chain - 1.2, 4.0, 0], az: -8, el: 20, dist: 61 }, lit: 'compass', look: {}, scene: 'chain',
    fig: "दो आत्माएँ, एक परकार",
  },
  {
    kicker: "6.D", title: "संकेत (Allusion)", sub: "पाठ के बाहर का कोई संदर्भ, और वह क्या वापस लाता है",
    body: `
      <p class="lede">An <b>allusion</b> refers to something outside the text: a literary work, including myths and sacred texts; a painting or a piece of music; or a person, place or event. Because writer and reader share knowledge of it, the allusion brings emotional or intellectual associations with it.</p>
      ${poem(M.NIGHT1, "John Keats, “Ode to a Nightingale” (1820), पंक्तियाँ 1–4")}
      ${poem(M.NIGHT7, "वही कविता, पंक्तियाँ 61–67", 61)}
      <p>“Lethe-wards” points to Greek myth: Lethe is the river of forgetting in the underworld. In one word, the speaker’s numbness becomes a drift toward oblivion and death. “The sad heart of Ruth” points to the Book of Ruth: a Moabite widow who left her own people to follow her mother-in-law to Bethlehem and gleaned grain in the fields of Bethlehem. Keats never retells the story; the allusion brings back exile, homesickness and loyalty in a line (“corn”, in British use, is grain). In the figure, each phrase opens a thread to its source, and the associations travel back.</p>
      <p>Titles allude, too. Owen’s “Dulce et Decorum Est” quotes the Roman poet Horace: “it is sweet and fitting to die for one’s country”. The poem ends by calling that line “The old Lie”.</p>
      <p>On the exam, you will not need to know an obscure source; the passage or a footnote will give what you need. The question is what the reference does: “The reference to Ruth in lines 65–67 serves primarily to”. Distractors summarize the source instead of saying what it adds to the poem.</p>
      ${essay("कीट्स बुलबुल के गीत को रूथ के कान में रखते हैं, “sick for home” “the alien corn” के बीच, इसलिए पक्षी की कालातीत आवाज़ युगों-युगों के निर्वासित सुनते हैं, और वक्ता की अपनी तड़प एक लंबे मानवीय शोक से जुड़ जाती है।")}`,
    cam: { target: [ST.allu - 0.8, 2.8, -0.8], az: -8, el: 14, dist: 56 }, lit: 'thread', look: {}, scene: 'allu',
    fig: "पाठ के बाहर जाते धागे",
  },
  {
    kicker: "5.C", title: "प्रतीक", sub: "कोई वस्तु जो एक विचार का प्रतीक बन जाती है",
    body: `
      <p class="lede">When a material object comes to represent an idea, it becomes a <b>symbol</b>. A symbol can mean different things to different readers and in different contexts.</p>
      <p>Some symbols are <b>conventional</b>: readers bring associations before they start (a dove for peace, dawn for a new beginning, a rose for love). Others are <b>contextual</b>: they come to mean something only through their use in one text.</p>
      <p>The scarlet letter is both. It begins as the Puritans’ conventional sign of sin, an A on Hester Prynne’s breast. Hawthorne then lets it gather meanings, as the figure stacks them chapter by chapter:</p>
      <ul>${M.LETTER.map(l => `<li>अध्याय ${l.ch}: “${l.words}”</li>`).join('')}</ul>
      <p>By the last chapter, the letter has “ceased to be a stigma” and become “a type of something to be sorrowed over, and looked upon with awe, yet with reverence too.” The object never changes; what the town sees in it does. And how characters read a symbol shows their attitudes: the townspeople who “refused to interpret the scarlet A by its original signification” have softened toward Hester.</p>
      <p>Fitzgerald’s green light is purely contextual. Nick first sees “${M.GATSBY[0].words}”. By chapter ${M.GATSBY[1].ch}, with Daisy beside him, “${M.GATSBY[1].words}” In the last chapter: “${M.GATSBY[2].words}” A light on a dock becomes a dream, shrinks back to a light, and grows into the future itself.</p>
      <p>Settings can be symbols too: see Chapter 2, Setting. On the exam: “The scarlet letter functions in the passage primarily as” (the answer is tied to this passage, not to the whole novel unless given).</p>
      ${essay("हॉथोर्न अक्षर को वही रखते हैं और उसके पाठकों को बदलते हैं: जो A हेस्टर की शर्म का निशान था वह “Able” का और अंत में श्रद्धा का प्रतीक बन जाता है, इसलिए प्रतीक उसके बजाय नगर के हृदय-परिवर्तन को दर्ज करता है।")}`,
    cam: { target: [ST.sym, 3.6, 0.6], az: -6, el: 12, dist: 44 }, lit: 'meanings', look: {}, scene: 'sym',
    fig: "अर्थ जमा करता एक प्रतीक",
  },
  {
    kicker: "5.C", title: "Motif और प्रतीकात्मक पात्र", sub: "एक वस्तु जो बार-बार आती है; एक पात्र जो एक विचार का प्रतीक है",
    body: `
      <p class="lede">A <b>motif</b> is a unified pattern of recurring objects or images that emphasizes a significant idea in large parts of, or all through, a text. Where a symbol is one object meaning more, a motif is an object coming back.</p>
      <p>In “Young Goodman Brown” the pink ribbons of Faith’s cap recur ${M.RIBBONS.length} times. The figure runs down the story’s ${M.YGB_PARAS.length} paragraphs (each bar one paragraph, as long as the real one) and pulls out each ribbon where it falls:</p>
      <ul>${M.RIBBONS.map(r => `<li>“${r.words}”: ${r.means}</li>`).join('')}</ul>
      <p>Pink is a color of youth and innocence, and the ribbons are what Brown sees of his wife as he leaves. When one flutters down in the forest, the innocence he trusted seems to fall with it; when he returns and sees them again, he can no longer believe in what they meant. The motif tracks the loss.</p>
      <p>When a character comes to represent an idea, that character becomes <b>symbolic</b>; some symbolic characters are so common they are archetypal. Faith is named for what she represents (“Faith, as the wife was aptly named”), so losing her and losing faith are one event. The exam will not ask you to identify or label archetypes.</p>
      <p>Motif questions often span a whole passage: “The recurring references to … serve to”, “Over the course of the passage, the image of … changes from … to”. Track each recurrence and what has changed around it.</p>
      ${essay("हॉथोर्न बिछड़ते समय, जंगल में और घर लौटने पर Faith के गुलाबी फ़ीतों पर लौटते हैं, इसलिए वही छोटी वस्तु ब्राउन के पतन के हर चरण को चिह्नित करती है: भरोसा, संदेह, निराशा, और एक ऐसी ठंडक जो पलटी नहीं जा सकती।")}`,
    cam: { target: [ST.motif, 5.2, 0], az: -4, el: 8, dist: 58 }, lit: 'ribbons', look: {}, scene: 'motif',
    fig: "फ़ीते, बार-बार आते हुए",
  },
  {
    kicker: "6.B", title: "तुलना के बारे में लिखना", sub: "गुण बताइए, केवल युक्ति का नाम नहीं",
    body: `
      <p class="lede">Multiple comparisons can combine and affect one another in complex ways. An essay that does justice to them names what each one transfers and how they build.</p>
      ${poem(M.S73, "William Shakespeare, Sonnet 73 (1609)")}
      <p>Three comparison subjects, one main subject (“me”): ${M.S73_IMG.map(c => c.comp).join('; ')}. Each is a shorter span than the last: a season, then the hour after sunset, then a fire burning on its own ashes. The figure lines them up and shows each one ending sooner; the speaker’s time is running out faster with every quatrain. And each adds a trait: autumn gives bareness and cold, twilight gives the coming of “black night”, “Death’s second self”, and the fire gives the strangest one, that the speaker is “Consum’d with that which it was nourish’d by”: life itself uses life up. The couplet turns to the listener: knowing this “makes thy love more strong”.</p>
      <p>How to write about a comparison:</p>
      <ul>
        <li><b>Name both subjects</b>: the main subject and the comparison subject.</li>
        <li><b>Name the traits that transfer</b>, and if it matters, the ones that do not.</li>
        <li><b>Say what the transfer does</b> for the text’s larger idea or the speaker’s attitude.</li>
        <li><b>For several comparisons, say how they relate</b>: they build, narrow, contrast, or one corrects another.</li>
      </ul>
      <p>Weak (names the device only): “Shakespeare uses metaphors of autumn, twilight and fire.”</p>
      ${essay("शेक्सपियर अपनी तुलना पहले पतझड़ से, फिर गोधूलि से, फिर बुझती आग से करते हैं, हर एक पिछले से छोटा विस्तार, ताकि कविता आगे बढ़ने के साथ वक्ता का बचा समय सिकुड़ता-सा लगे, और couplet का “love that well” का आग्रह हर चतुष्पदी के साथ और तीव्र होता जाए।")}
      <p>The strong sentence earns evidence-and-commentary credit on the Poetry Analysis rubric because its commentary explains how the choices build meaning. A thesis that also names the complexity (the comparisons console as they warn) reaches toward the sophistication point.</p>`,
    cam: { target: [ST.s73 - 2.2, 3.0, 0], az: -6, el: 8, dist: 55 }, lit: 'images', look: {}, scene: 's73',
    fig: "तीन अंत, हर एक पहले",
  },
];

const ech = s => M.echoU(M.U(s, 'echo'));
export const PLATES = {
  comp: { text: "तुलना का विषय: वह चीज़ जिससे मुख्य विषय की तुलना की जाती है। उसके गुण प्रस्तुत हैं; पाठ तय करता है कि कौन-से आगे जाएँ।", facts: () => [["Sonnet 18", M.META.s18.comp], ["बर्न्स", M.META.burns.comp]] },
  main: { text: "मुख्य विषय: वह चीज़ जिसका तुलना वर्णन करती है। वह केवल वही गुण लेता है जो पाठ भेजता है।", facts: () => [["Sonnet 18", M.META.s18.main], ["बर्न्स", M.META.burns.main]] },
  traits: { text: "हर गुण बारी-बारी तुलना के विषय से निकलता है। लाल मुख्य विषय तक पहुँच जाता है; नीला कोशिश करता है, और लौट आता है।", facts: () => [["Sonnet 18, ले जाया गया", go(T18).join(', ')], ["Sonnet 18, पीछे छूटा", stay(T18).join(', ')]] },
  hopeText: { text: "डिकिन्सन की कविता: पंक्ति 1 वह वाक्यांश है; पंक्तियाँ 2–4 (जैसे वे जगमगाती हैं, नीली) वह संदर्भ हैं जो शाब्दिक पक्षी को ख़ारिज करता है।", facts: () => [['lines', `${M.HOPE.filter(Boolean).length}`], ['published', '1891']] },
  literal: { text: "शाब्दिक पाठ: पंखों वाला एक असली पक्षी। पंक्ति 2 उसे तोड़ देती है: कोई पक्षी आत्मा में नहीं बैठता।", facts: () => [['reading', M.LIT.literal]] },
  figurative: { text: "संदर्भ जिस लाक्षणिक पाठ की माँग करता है: आशा, जिसे एक पक्षी की लघुता, गीत और सहनशक्ति दी गई है।", facts: () => [['reading', M.LIT.figurative]] },
  londonText: { text: "ब्लेक का पहला छंद; “chartered” वाली दो पंक्तियाँ चिह्नित।", facts: () => [['published', "1794, Songs of Experience"]] },
  word: { text: "शब्द स्वयं, केंद्र में उसके वाच्यार्थ (नीला) के साथ।", facts: () => [['denotation', M.CONN.core]] },
  rings: { text: "वे व्यंजनाएँ जो कविता शब्द को देती है, एक-एक करके बाहर घेरे बनाती हुई।", facts: () => M.CONN.rings.map((r, i) => [`${i + 1}`, r]) },
  ygbText: { text: "हॉथोर्न का जंगल का दृश्य, जैसा Gutenberg उसकी पंक्तियाँ छापता है। नीला: “it” और उसका antecedent। लाल: “My Faith is gone!”", facts: () => [['story', '1835']] },
  wife: { text: "“My Faith” का एक antecedent: उसकी पत्नी, जिसका नाम Faith है।", facts: () => [['', "“Faith, as the wife was aptly named”"]] },
  belief: { text: "दूसरा: उसकी आस्था, उसका विश्वास कि संसार में अच्छाई है।", facts: () => [['', "“There is no good on earth”"]] },
  refer: { text: "हर तीर एक शब्द से उस चीज़ की ओर लौटता संदर्भ है जिसे वह नाम देता है।", facts: s => [['now', M.forkStep(M.U(s, 'fork'))]] },
  londonLeaf: { text: "ब्लेक के पहले दो छंद। लाल: “every” वाली पंक्तियाँ; नीला: m- वाले शब्द।", facts: () => [['“every”', `${M.N_EVERY} times`], ["m- वाले शब्द", `${M.N_M}`]] },
  every: { text: "दोहराव: हर “every” पंक्तियों में से गिना गया, हर एक के लिए एक टोकन।", facts: s => [['counted', `${Math.min(ech(s).every, M.N_EVERY)} of ${M.N_EVERY}`]] },
  mwords: { text: "अनुप्रास: mark, meet, Marks, marks, man, mind-forged, manacles।", facts: s => [['counted', `${Math.min(ech(s).m, M.N_M)} of ${M.N_M}`]] },
  owenText: { text: "ओवेन के पहले दो छंद; हर पंक्ति उस इंद्रिय के रंग में चिह्नित है जिस तक उसका बिंब पहुँचता है।", facts: () => [['lines', `${M.OWEN.filter(Boolean).length}`]] },
  bins: { text: "वे इंद्रियाँ जिन तक ओवेन पहुँचते हैं, हर पंक्ति के लिए एक टोकन: सबसे अधिक शरीर।", facts: () => M.SENSES.map(k => [k, `${S(k)} lines`]) },
  autumnText: { text: "कीट्स का पहला छंद, जहाँ समृद्धि का हर बिंब पात्र को भरते समय चिह्नित है।", facts: () => [["समृद्धि के बिंब", `${M.AUTUMN.length} में से ${M.FULL.length} पंक्तियाँ`]] },
  fullness: { text: "पैटर्न: हर बिंब एक विचार में जुड़ता है, परिपूर्णता, जब तक आख़िरी किनारे के ऊपर नहीं बैठ जाता, “o’er-brimm’d”।", facts: () => [['images', `${M.FULL.length}`]] },
  hughesText: { text: "ह्यूज़ की पहली तेरह पंक्तियाँ। लाल: रूपक; नीला: वे संदर्भ-पंक्तियाँ जो उसे तय करती हैं।", facts: () => [['published', "The Crisis, दिसंबर 1922"]] },
  stair: { text: "तुलना का विषय: एक काँच की सीढ़ी, किसी भव्य घर की सीढ़ियाँ।", facts: () => [['offers', M.CTX.traits.map(t => t[0]).join('; ')]] },
  gate: { text: "संदर्भ: कीलें, किरचें, उखड़े तख़्ते, कोई कालीन नहीं। वह केवल उन्हीं गुणों को आगे जाने देता है जिनके विपरीत वह है।", facts: () => [["आगे जाने देता है", go(M.CTX.traits).join('; ')], ["रोक लेता है", stay(M.CTX.traits).join('; ')]] },
  life: { text: "मुख्य विषय, “life for me”, जो “ain’t been” एक crystal stair: उसमें वे गुण नहीं हैं।", facts: () => [['attitude', "सहनशक्ति, शिकायत नहीं"]] },
  ctraits: { text: "सीढ़ी के गुण, एक-एक करके भेजे गए; संदर्भ तय करता है कि कौन पहुँचते हैं।", facts: () => [['arrive', go(M.CTX.traits).join('; ')]] },
  plain: { text: "सादा तथ्य, अपने सच्चे आकार में: हर स्तंभ के बगल में भूतिया रूपरेखा।", facts: () => [['size', '1×']] },
  hyper: { text: "अतिशयोक्ति: बर्न्स का प्रेम, समुद्रों के सूखने और चट्टानों के पिघलने के सामने नापा गया।", facts: s => [['size', `${(1 + (M.SCALE.up - 1) * M.scaleW(M.U(s, 'scale'))).toFixed(1)}×`]] },
  under: { text: "न्यूनोक्ति: शेक्सपियर की प्रेयसी, जो किसी भी और की तरह “treads on the ground”।", facts: s => [['size', `${(1 + (M.SCALE.down - 1) * M.scaleW(M.U(s, 'scale'))).toFixed(2)}×`]] },
  death: { text: "मृत्यु, एक गैर-मानवीय विचार, जो हर मानवीय गुण के उतरने पर एक भद्र पुरुष का आकार लेता है।", facts: () => [['qualities', M.DEATH.join('; ')]] },
  human: { text: "वे मानवीय गुण जो डिकिन्सन मृत्यु को देती हैं।", facts: () => M.DEATH.map((d, i) => [`${i + 1}`, d]) },
  scrooge: { text: "उलटा: किसी व्यक्ति को पत्थर और सीप के गुण दिए गए, और उनके साथ कथावाचक का रुख़।", facts: () => [['qualities', M.SCROOGE.join('; ')]] },
  donneText: { text: "डन की पूरी कविता; परकार वाले तीन छंद बारी-बारी जगमगाते हैं।", facts: s => [['now', M.chainStep(M.U(s, 'chain'))]] },
  compass: { text: "Conceit: लाल, उसकी आत्मा, स्थिर पैर; नीला, उसकी, घूमता पैर। एक जोड़: एक प्रेम।", facts: s => [['now', M.chainStep(M.U(s, 'chain'))]] },
  circle: { text: "वह वृत्त जो उसका पैर खींचता है, “just” क्योंकि उसका पैर दृढ़ है, वहीं समाप्त होता है जहाँ शुरू हुआ।", facts: s => [['drawn', `${Math.round(100 * M.chainU(M.U(s, 'chain')).turn)}%`]] },
  keatsText: { text: "कीट्स का आरंभ और उनका सातवाँ छंद; संकेत करने वाली पंक्तियाँ जगमगाती हैं जैसे उनके धागे खुलते हैं।", facts: () => M.ALLU.map(a => [a.words, M.SOURCES[a.src]]) },
  sources: { text: "संकेत किस ओर इशारा कर सकता है: मिथक और पवित्र ग्रंथ, कला और संगीत, लोग, स्थान और घटनाएँ।", facts: () => M.ALLU.map(a => [M.SOURCES[a.src], a.words]) },
  thread: { text: "संकेत: वाक्यांश से उसके स्रोत तक एक धागा, और लौटकर आते साहचर्य।", facts: () => M.ALLU.map(a => [a.words, a.brings.join(', ')]) },
  letter: { text: "लाल A: पहले अध्याय से अंतिम तक वही वस्तु।", facts: () => [['novel', "1850, 24 अध्याय"]] },
  meanings: { text: "उपन्यास आगे बढ़ने पर अक्षर को क्या कहा जाता है, हर अर्थ के लिए एक पट्टिका।", facts: s => M.LETTER.slice(0, M.symN(M.U(s, 'sym'))).map(l => [`ch. ${l.ch}`, `“${l.words}”`]) },
  novel: { text: "उपन्यास के अध्याय; लाल निशान जहाँ अक्षर को एक अर्थ मिलता है।", facts: s => [['chapter', `${Math.floor(M.symCh(M.U(s, 'sym')))} of ${M.CHAPTERS}`]] },
  story: { text: "पूरी कहानी, हर अनुच्छेद के लिए एक पट्टी, हर एक असली अनुच्छेद जितनी लंबी।", facts: s => [['paragraph', `${Math.round(M.motifP(M.U(s, 'motif'))) + 1} of ${M.YGB_PARAS.length}`]] },
  ribbons: { text: "Motif: हर बार जब फ़ीते लौटते हैं, और उनके आसपास क्या हो रहा है।", facts: s => M.RIBBONS.slice(0, M.motifN(M.U(s, 'motif'))).map(r => [`¶ ${r.p + 1}`, r.means]) },
  faith: { text: "Faith: एक पत्नी, और एक प्रतीकात्मक पात्र जिसका नाम उसी पर है जिसे खोने का ब्राउन को ख़तरा है।", facts: () => [['', "“Faith, as the wife was aptly named”"]] },
  s73Text: { text: "Sonnet 73: तीन चतुष्पदी, हर एक एक तुलना (नीला), और couplet (लाल)।", facts: () => [['quatrains', `${M.S73_IMG.length}`]] },
  images: { text: "तीन तुलना के विषय, हर एक छोटा विस्तार जिसका अंतिम भाग लाल है।", facts: () => M.S73_IMG.map(c => [c.comp, `पंक्तियाँ ${c.lines[0] + 1}–${c.lines[3] + 1}`]) },
  speaker: { text: "मुख्य विषय, वक्ता: हर तुलना उस पर वही गुण डालती है, अंत के निकट होना।", facts: () => [['couplet', "“love that well”"]] },
};
