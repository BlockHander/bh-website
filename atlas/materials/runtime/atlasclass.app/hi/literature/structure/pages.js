// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is copied from the source named under it.
// Sources (all published before 1931):
//   Sophocles, Oedipus the King, tr. F. Storr (1912): https://www.gutenberg.org/ebooks/31
//   Maupassant, "The Diamond Necklace" (1884; Complete Original Short Stories, 1903): https://www.gutenberg.org/ebooks/3090
//   Chopin, "The Story of an Hour" (1894): https://www.katechopin.org/story-hour/
//   Glaspell, Trifles (1916; Plays, 1920): https://www.gutenberg.org/ebooks/10623 ("--" set as a dash)
//   Bierce, "An Occurrence at Owl Creek Bridge" (1890): https://www.gutenberg.org/ebooks/375
//   Shakespeare, Romeo and Juliet (1597): https://www.gutenberg.org/ebooks/1513 ; Sonnets (1609): https://www.gutenberg.org/ebooks/1041
//   Fitzgerald, The Great Gatsby (1925): https://www.gutenberg.org/ebooks/64317
//   Stockton, "The Lady, or the Tiger?" (1882): https://www.gutenberg.org/ebooks/396 (its "--" set as a dash)
//   Dickens, A Tale of Two Cities (1859): https://www.gutenberg.org/ebooks/98 (its "--" set as a dash)
//   Frost, "Nothing Gold Can Stay" (New Hampshire, 1923): https://www.gutenberg.org/ebooks/58611
//   Whitman, "When I Heard the Learn'd Astronomer" (1865): https://www.gutenberg.org/ebooks/1322
import * as M from './model.js';
import { ST } from './world.js';

const n0 = n => n.toLocaleString('en-US');
const src = t => `<p style="font: 12px var(--mono); color: var(--muted)">${t}</p>`;
// a poem (or numbered lines) and a prose passage, in the shared passage markup; stanza: indexes that start a stanza
const poem = (lines, s, { start = 1, stanza = [] } = {}) => `<ol class="passage" start="${start}" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${lines.map((l, i) => `<li${stanza.includes(i) ? ' style="margin-top: .9em"' : ''}>${l}</li>`).join('')}</ol>${src(s)}`;
const prose = (paras, s) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${paras.map(p => `<p>${p}</p>`).join('')}</blockquote>${src(s)}`;
const essay = t => `<p><i>निबंध में:</i> “${t}”</p>`;
const O = M.OWL, FR = M.FR;

export const PAGES = [
  {
    kicker: "अध्याय 3", title: "कथानक और संरचना", sub: "क्रम, टकराव, विरोधाभास और रूप",
    body: `
      <p class="lede">कहानी सिर्फ़ यह नहीं है कि क्या होता है। वह यह है कि क्या होता है <i>चुने हुए क्रम में, चुनी हुई गति से, चुने हुए अंत के साथ</i>, और इनमें से हर चुनाव कहानी का अर्थ बदल देता है।</p>
      <p>यह आकृति एक कथानक (plot) को वक्र के रूप में खींचती है। हर खंड Sophocles के <i>Oedipus the King</i> का एक दृश्य है, जो नाटक में अपनी जगह पर खड़ा है; उसकी ऊँचाई तनाव है, यानी कितना कुछ दाँव पर है और अभी सुलझा नहीं है। वक्र दृश्य दर दृश्य उस क्षण तक चढ़ता है जब Oedipus को सच पता चलता है, फिर गिरता है। (ऊँचाइयाँ नाटक की एक व्याख्या हैं, माप नहीं।)</p>
      <p><b>संरचना (structure)</b> पूरी व्यवस्था है: कथानक में घटनाओं की, पाठ में हिस्सों की, कविता में पंक्तियों और छंदों की। यह अध्याय उसे क्रम से लेता है: कारण और प्रभाव के रूप में कथानक, भूमिका (exposition), घटनाएँ और टकराव; कहने का क्रम और कहने की गति; रहस्य, चरम बिंदु और अंत, जिनमें वे अंत भी हैं जो सुलझने से इनकार करते हैं; मोड़ों, विडंबना, प्रतिपक्ष और विरोधाभास के ज़रिए विरोधाभासी तत्वों का मेल; और कविताओं के आकार, sonnet से मुक्त छंद तक।</p>
      <p>AP परीक्षा में कथानक और संरचना के प्रश्न बहुविकल्पीय खंड का 16–20% हैं, चरित्र के बराबर हिस्सा। ऐसे प्रश्न-वाक्य अपेक्षित हैं: “The shift in line 9 chiefly serves to …”, “The placement of the final paragraph …”, “The flashback primarily functions to …”। निबंधों में संरचना अक्सर वही चीज़ है जो तर्क को सारांश से विश्लेषण तक उठाती है: आप सिर्फ़ यह नहीं समझाते कि पाठ क्या कहता है, बल्कि यह भी कि <i>वह उसे वहीं क्यों कहता है</i>।</p>`,
    cam: { target: [ST.curve, 3.6, 0], az: 0, el: 8, dist: 72 }, lit: 'tension', look: {}, scene: 'curve',
    fig: "कथानक, तनाव के वक्र के रूप में",
  },
  {
    kicker: "3.A", title: "कथानक: एक घटना से अगली घटना", sub: "क्रम, नाटकीय स्थिति, चढ़ती और गिरती क़िस्मत",
    body: `
      <p class="lede">Plot is the sequence of events in a narrative, and the events are connected: each builds on the others, often as cause and effect.</p>
      <p>Maupassant’s “The Diamond Necklace” is a chain with no loose links. Mathilde Loisel longs for luxury; an invitation to a ball arrives; she has nothing to wear, so her husband gives her ${FR.gown} francs for a gown; she still has no jewels, so she borrows a diamond necklace from a rich friend; at the ball she is a triumph; at home the necklace is gone.</p>
      ${prose(["She removed her wraps before the glass so as to see herself once more in all her glory. But suddenly she uttered a cry. She no longer had the necklace around her neck!"], "Guy de Maupassant, “The Diamond Necklace” (1884), 1903 के अंग्रेज़ी संस्करण से")}
      <p>From there each event forces the next: a replacement costing ${n0(FR.paid)} francs, half of it borrowed; ${FR.years} years of labor to repay it. Watch the red arrows run along the row: no event could be removed without breaking the ones after it.</p>
      <p>The <b>dramatic situation</b> is the setting and action that place characters in conflict, and it often involves the <b>rising or falling fortunes</b> of a main character. Mathilde’s fortunes (blue) climb to the ball and fall off a cliff at the loss. The shape of that line is the story’s argument: the night she gets everything she wanted is the cause of losing everything she had.</p>
      <p>On the exam, “identify and describe how plot orders events” means you can say <i>why</i> one event leads to another, not only <i>that</i> it follows.</p>
      ${essay("Maupassant builds the plot as an unbroken chain of causes, so that Mathilde’s single night of triumph becomes the direct cause of ten years of poverty.")}`,
    cam: { target: [ST.chain, 2.4, 0], az: -6, el: 10, dist: 96 }, lit: 'cause', look: { reveal: 0 }, scene: 'chain',
    fig: "कारणों की एक श्रृंखला",
  },
  {
    kicker: "3.B", title: "भूमिका: शुरुआत क्या बोती है", sub: "शुरुआत बताती है कि आगे क्या मायने रखेगा",
    body: `
      <p class="lede">Exposition is the information a story gives you about its characters, their relationships and their setting. With the plot, it points your attention at what will matter most.</p>
      <p>Chopin’s “The Story of an Hour” opens with one sentence of exposition:</p>
      ${prose(["Knowing that Mrs. Mallard was afflicted with a heart trouble, great care was taken to break to her as gently as possible the news of her husband’s death."], "Kate Chopin, “The Story of an Hour” (1894)")}
      <p>In ${M.HOUR.paras.length} short paragraphs (the bars in the figure, each as long as its paragraph), that detail is mentioned once, in the first, and then not again until the last:</p>
      ${prose(["When the doctors came they said she had died of heart disease—of joy that kills."], "Kate Chopin, “The Story of an Hour” (1894)")}
      <p>The “heart trouble” (red) is planted where it seems only to explain why the news is broken gently. It is paid off at the end, where it explains her death. Good exposition does double work like this: it reads as background the first time and as a setup the second.</p>
      <p>Notice what else the opening establishes: the people around her assume she is fragile, and that her husband’s death can only mean grief. The story will test both assumptions.</p>
      <p><i>On the exam:</i> “The first sentence primarily serves to …”. The trap answers are too small (“describe Mrs. Mallard’s health”) or jump ahead (“reveal that she did not love her husband”). The best answer names the function: it establishes a condition that the ending depends on.</p>
      ${essay("By opening with Mrs. Mallard’s “heart trouble,” Chopin plants the detail that will close the story, so that her death reads both as the doctors’ diagnosis and as the cost of a freedom she has tasted for one hour.")}`,
    cam: { target: [ST.expo + 1.6, 4.4, 0], az: -10, el: 6, dist: 34 }, lit: 'planted', look: { irony: 0 }, scene: 'expo',
    fig: "पहले अनुच्छेद में बोया गया",
  },
  {
    kicker: "3.E", title: "घटनाएँ और उनका महत्व", sub: "प्रसंग, मुठभेड़ें और दृश्य, और एक का दूसरे से ज़्यादा मायने रखना",
    body: `
      <p class="lede">A narrative is delivered through a series of events that relate to a conflict. Events include episodes, encounters and scenes, and they introduce and develop the plot.</p>
      <p>Not all events weigh the same. The <b>significance</b> of an event depends on its relationship to the narrative, the conflict and the development of characters. In “The Diamond Necklace” the lit block, the loss, is the hinge: everything before it builds toward the ball; everything after it is the price.</p>
      <p>Test an event’s significance three ways:</p>
      <ul>
        <li><b>Plot:</b> what would not happen without it? Without the loss there is no debt, no ten years, no ending.</li>
        <li><b>Conflict:</b> what tension does it start, raise or settle? It turns Mathilde’s inner conflict (what she wants against what she has) into an external one (the debt).</li>
        <li><b>Character:</b> what does it show or change? She responds “with sudden heroism”: the woman who could not bear shabby curtains scrubs pots for a decade.</li>
      </ul>
      ${prose(["Thereafter Madame Loisel knew the horrible existence of the needy. She bore her part, however, with sudden heroism. That dreadful debt must be paid. She would pay it."], "Guy de Maupassant, “The Diamond Necklace” (1884), 1903 के अंग्रेज़ी संस्करण से")}
      <p>Significant events often stage <b>competing value systems</b>. The decision not to tell Madame Forestier the truth puts appearance and pride against honesty, and Mathilde chooses appearance, the same value that made her borrow the necklace.</p>
      <p><i>On the exam:</i> “The episode in lines 20–31 is significant chiefly because it …”. The right answer connects the event to the larger conflict or a change in character; the trap answers retell the event.</p>
      ${essay("The loss of the necklace is the story’s pivot: it converts Mathilde’s private discontent into a public debt and reveals, in her refusal to confess, that she values appearance even above her own comfort.")}`,
    cam: { target: [ST.chain, 2.0, 0], az: 10, el: 14, dist: 94 }, lit: 'loss', look: { reveal: 0 }, scene: 'chain',
    fig: "वह घटना जिस पर सब कुछ टिका है",
  },
  {
    kicker: "3.F", title: "टकराव, भीतर और बाहर", sub: "भीतरी और बाहरी, कई और एक-दूसरे को काटते हुए",
    body: `
      <p class="lede">Conflict is tension between competing values, either within a character (internal, or psychological, conflict) or with outside forces that obstruct a character (external conflict).</p>
      <p>Susan Glaspell’s one-act play <i>Trifles</i> (1916) is built on two conflicts that cross. A farmer, John Wright, has been strangled; his wife Minnie is in jail. The sheriff and the county attorney search the house for a motive and find nothing; the two women who came with them, waiting in the kitchen, find it among the “trifles”: a quilt, a broken birdcage, a dead canary.</p>
      ${prose(["MRS HALE: (<i>with a slow look around her</i>) I wonder how it would seem never to have had any children around, (<i>pause</i>) No, Wright wouldn't like the bird—a thing that sang. She used to sing. He killed that, too.", "MRS PETERS: (<i>moving uneasily</i>) We don't know who killed the bird."], "Susan Glaspell, <i>Trifles</i> (1916)")}
      <ul>
        <li><b>External</b> (red in the figure): the men against the women. The men dismiss the kitchen; one says “women are used to worrying over trifles.”</li>
        <li><b>Internal</b> (blue): Mrs. Peters, the sheriff’s wife, between “the law is the law” and her growing sympathy for Minnie. Watch her sway.</li>
      </ul>
      <p>A text may contain multiple conflicts, and they often intersect; a primary conflict is heightened by others that cross it. Mrs. Peters stands where the two lines meet, so her choice at the end (whether to hide the bird) settles both at once.</p>
      <p>Inconsistencies can create contrasts that represent conflicts of values or perspectives: the county attorney tells Mrs. Peters that “a sheriff\'s wife is married to the law,” and she answers “Not—just that way.”</p>
      <p><i>On the exam:</i> name both sides of a conflict as <i>values</i> (law against loyalty), not just people (Mrs. Peters against her husband). That is what “explain the function of conflict” asks.</p>
      ${essay("Glaspell sets Mrs. Peters at the crossing of two conflicts, so that her private struggle between law and sympathy decides the public one between the men who search and the women who see.")}`,
    cam: { target: [ST.conflict, 1.2, 0], az: -18, el: 30, dist: 38 }, lit: 'peters', look: {}, scene: 'conflict',
    fig: "दो टकराव जो एक-दूसरे को काटते हैं",
  },
  {
    kicker: "3.A", title: "कहानी का क्रम और कहने का क्रम", sub: "फ्लैशबैक, पूर्वाभास, in medias res, चेतना-प्रवाह",
    body: `
      <p class="lede">Every narrative has two orders: the order in which events happen (chronology) and the order in which the text tells them. Some structures interrupt chronology on purpose.</p>
      <ul>
        <li><b>In medias res</b> (“into the middle of things”): beginning in the middle of the action.</li>
        <li><b>Flashback</b>: an earlier event told after a later one.</li>
        <li><b>Foreshadowing</b>: a hint of something that will happen later.</li>
        <li><b>Stream of consciousness</b>: the flow of a character’s thoughts and sensations, moving as a mind moves rather than as a clock does.</li>
      </ul>
      <p>Ambrose Bierce’s “An Occurrence at Owl Creek Bridge” (1890) uses three of them. Part I begins in medias res, with a man about to be hanged:</p>
      ${prose(["A man stood upon a railroad bridge in northern Alabama, looking down into the swift water twenty feet below. The man’s hands were behind his back, the wrists bound with a cord. A rope closely encircled his neck."], "Ambrose Bierce, “An Occurrence at Owl Creek Bridge” (1890)")}
      <p>Part II is a flashback to the evening that put him there, when a “gray-clad soldier” told him about the bridge, and turned out to be “a Federal scout.” Part III follows his fall, his escape and his long journey home, all inside his mind. In the figure the parts slide from the order on the page into the order in the story: only the flashback (red) moves, but it changes everything about how Part I reads. We meet the man before we know who he is or why he is there.</p>
      <p>Some patterns of dramatic situation are so common they are archetypes (the quest, the fall from a high place) and they raise expectations of how a story will go. The exam does not ask you to name archetypes, only to notice the expectations they create.</p>
      ${essay("By opening in medias res and withholding the flashback until Part II, Bierce makes us watch the execution before we can judge the man, so our sympathy is fixed before we learn his part in the war.")}`,
    cam: { target: [ST.order, 1.6, 0], az: -6, el: 12, dist: 46 }, lit: 'flashback', look: {}, scene: 'order',
    fig: "दूसरे नंबर पर कही गई, पहले नंबर पर घटी",
  },
  {
    kicker: "3.B", title: "टूटा हुआ कालक्रम पाठक के साथ क्या करता है", sub: "प्रत्याशा, रहस्य और तनाव",
    body: `
      <p class="lede">Structures that interrupt chronology directly shape a reader’s experience: they create anticipation or suspense, and build tension.</p>
      <p><b>Foreshadowing can give the ending away and make the story more tense, not less.</b> The prologue to <i>Romeo and Juliet</i> is a sonnet that tells the audience the plot before the first scene:</p>
      ${poem(["Two households, both alike in dignity,", "In fair Verona, where we lay our scene,", "From ancient grudge break to new mutiny,", "Where civil blood makes civil hands unclean.", "From forth the fatal loins of these two foes", "A pair of star-cross’d lovers take their life;", "Whose misadventur’d piteous overthrows", "Doth with their death bury their parents’ strife."], "William Shakespeare, <i>Romeo and Juliet</i> (1597), Prologue, पंक्तियाँ 1–8")}
      <p>Because we know “their death” is coming, every hopeful scene becomes painful to watch. The question is no longer <i>what</i> will happen but <i>how</i>, and whether anyone will see it in time. That gap between what the audience knows and what the characters know is <b>dramatic irony</b>.</p>
      <p><b>A long, interior section can stretch suspense almost unbearably.</b> In Part III of “Owl Creek Bridge” (blue), the man’s escape fills more of the story than the other parts put together, and it is told so vividly that a first reader believes it. Bierce has prepared the trick: in Part I, as the man waits, the ticking of his watch slows and swells until “the delays became maddening.” Time inside the mind already runs differently from time on the bridge.</p>
      <p><i>On the exam:</i> “The prologue primarily serves to …” — the best answer is about the audience’s experience (it creates anticipation by revealing the outcome), not about information alone.</p>
      ${essay("Shakespeare announces the lovers’ deaths in the prologue so that the audience watches every chance meeting already knowing its cost, turning romance into suspense.")}`,
    cam: { target: [ST.order + 0.5, 1.6, 0], az: 14, el: 16, dist: 54 }, lit: 'dream', look: {}, scene: 'order',
    fig: "अंत जान लेना",
  },
  {
    kicker: "3.A", title: "गति: कहानी में समय, पृष्ठ पर जगह", sub: "लेखक कैसे तेज़ और धीमा करता है",
    body: `
      <p class="lede">Pacing is the manipulation of time in a text. A narrative’s pace depends on the arrangement of details, the frequency of events, its structures, its syntax, the tempo at which events occur, and shifts in tense and chronology.</p>
      <p>Compare two clocks: how long something takes in the story, and how many words the text spends on it. In “Owl Creek Bridge”:</p>
      <table class="data"><tr><th>part</th><th>time in the story</th><th>words</th></tr>${O.map(p => `<tr><td>${p.name}</td><td>${p.story}</td><td>${n0(p.words)}</td></tr>`).join('')}</table>
      <p>Part III gives ${n0(O[2].words)} of the story’s ${n0(M.OWL_WORDS)} words to the instant of the fall. Then the ending takes one sentence:</p>
      ${prose(["Peyton Farquhar was dead; his body, with a broken neck, swung gently from side to side beneath the timbers of the Owl Creek bridge."], "Ambrose Bierce, “An Occurrence at Owl Creek Bridge” (1890)")}
      <p>The figure’s blue cursor reads at a steady speed: it crawls across the long red bar, then crosses the last in a moment. Slowing down (many details for a short time) makes us live inside a moment; speeding up (a summary of years, or one blunt sentence) creates shock or distance. Maupassant does the opposite of Bierce: “This life lasted ten years.” Five words for a decade.</p>
      <p>Pace also shifts with tense. Near the end of Part III Bierce moves from past to present: “for now he sees another scene.” The change of tense is a signal that the dream is accelerating to its end.</p>
      <p><i>On the exam:</i> when a question asks about a passage that lingers, ask what the slowing does (intensifies, delays, reveals a mind), not just that it is slow.</p>
      ${essay("Bierce spends more words on the fall than on everything else together, then ends in a single sentence, so the reader is pulled inside Farquhar’s hope and dropped out of it as abruptly as he is.")}`,
    cam: { target: [ST.pace - 1, 3.0, 0], az: -6, el: 6, dist: 54 }, lit: 'instant', look: {}, scene: 'pace',
    fig: "शब्द बनाम समय",
  },
  {
    kicker: "3.B", title: "उजागर करने का क्रम", sub: "क्या रोका जाता है, और कब कहा जाता है",
    body: `
      <p class="lede">Pacing can evoke an emotional reaction through the order in which information is revealed: when it is provided, how it relates to other parts of the narrative, and what it means for them.</p>
      <p>“The Diamond Necklace” keeps one fact from us until its last line. After ten years of debt Mathilde meets Madame Forestier and tells her the truth:</p>
      ${prose(["Madame Forestier, deeply moved, took her hands.", "“Oh, my poor Mathilde! Why, my necklace was paste! It was worth at most only five hundred francs!”"], "Guy de Maupassant, “The Diamond Necklace” (1884), 1903 के अंग्रेज़ी संस्करण से")}
      <p>The story stops there. There is no scene of Mathilde’s reaction, no repayment, no lesson spoken aloud. In the figure the last block turns red and its arrow reaches back to the moment she borrowed the necklace: the reveal does not add a new event so much as <i>change the meaning of all the old ones</i>. Her ten years of sacrifice were for a debt that never needed to exist; it came from her pride and from not asking a simple question.</p>
      <p>Placed earlier, the same fact would make the story a comedy of errors. Placed last, it is a blow, and it sends the reader back through the plot. That is what the exam means by the relationship between when information is provided and its significance to other parts of the narrative.</p>
      <p><i>On the exam:</i> “The final line chiefly serves to …”. Strong answers say how it <i>recasts</i> earlier events. Trap answers call it “a resolution of the conflict” (it opens a new one) or “a moral” (Maupassant never states one).</p>
      ${essay("Maupassant withholds the necklace’s worth until the final line, so the revelation falls with the force of the whole decade behind it and turns Mathilde’s sacrifice into an irony that her own pride created.")}`,
    cam: { target: [ST.chain, 3.2, 0], az: 6, el: 10, dist: 96 }, lit: 'paste', look: { reveal: 1 }, scene: 'chain',
    fig: "आख़िरी पंक्ति पीछे लौटती है",
  },
  {
    kicker: "3.E", title: "रहस्य, चरम बिंदु और विरेचन (catharsis)", sub: "घटनाएँ कैसे जमा होती हैं, और उसके बाद राहत",
    body: `
      <p class="lede">Events in a plot collide and accumulate to create anticipation and suspense. The resolution of that suspense, or of the central conflict, may be called the moment of catharsis, an emotional release.</p>
      <p>In <i>Oedipus the King</i>, King Oedipus vows to find the murderer of the old king, Laius, to save Thebes from a plague. Each witness raises the tension, because each answer brings the truth closer to Oedipus himself: the prophet Tiresias names him; his wife Jocasta, trying to reassure him, mentions that Laius was killed at “a spot where three roads meet,” a place Oedipus remembers; a messenger from Corinth reveals that the parents who raised Oedipus were not his own; a herdsman confirms where the baby came from. The figure’s curve climbs with each.</p>
      ${poem(["Ah me! ah me! all brought to pass, all true!", "O light, may I behold thee nevermore!", "I stand a wretch, in birth, in wedlock cursed,", "A parricide, incestuously, triply cursed!"], "Sophocles, <i>Oedipus the King</i> (c. 429 BCE), translated by F. Storr (1912)")}
      <p>That is the <b>climax</b> (the red block): the recognition, after which nothing can stay hidden. What follows — Jocasta’s death, Oedipus blinding himself — is terrible, but the tension falls, because the question that drove the play has been answered. The Chorus closes:</p>
      ${poem(["Therefore wait to see life’s ending ere thou count one mortal blest;", "Wait till free from pain and sorrow he has gained his final rest."], "Sophocles, <i>Oedipus the King</i>, translated by F. Storr (1912)")}
      <p>Aristotle used <i>catharsis</i> for the purging of pity and fear an audience feels at a tragedy’s end. The AP course uses it more broadly: any release of built-up suspense. It need not be happy. It is the moment the reader can breathe out.</p>
      <p><i>On the exam:</i> identify which event the others build toward, and explain why the tension falls after it even if the events grow worse.</p>
      ${essay("Sophocles गवाहों को इस क्रम में रखता है कि हर उत्तर खोज को खुद Oedipus की ओर तंग करता जाता है; पहचान नाटक के रहस्य को मुक्त कर देती है, जबकि वही उसका विनाश पूरा करती है।")}`,
    cam: { target: [ST.curve + 1, 4.4, 0], az: 12, el: 10, dist: 70 }, lit: 'climax', look: {}, scene: 'curve',
    fig: "चरमोत्कर्ष और मुक्ति",
  },
  {
    kicker: "3.F", title: "खुले अंत, न दिखाई गई बातें", sub: "अनसुलझे संघर्ष और अदृश्य शक्तियाँ",
    body: `
      <p class="lede">Most plots resolve their central conflicts. Some do not, and the lack of resolution may itself contribute to interpretations of the text.</p>
      <p>Frank Stockton’s “The Lady, or the Tiger?” (1882) sends a young man into an arena with two doors: behind one a lady he must marry, behind the other a tiger. The princess who loves him knows which is which. She signals; he opens the door she indicated. And the narrator stops:</p>
      ${prose(["The question of her decision is one not to be lightly considered, and it is not for me to presume to set myself up as the one person able to answer it. And so I leave it with all of you: Which came out of the opened door,—the lady, or the tiger?"], "Frank R. Stockton, “The Lady, or the Tiger?” (1882)")}
      <p>The open ending moves the conflict from the arena into the reader, who must weigh the princess’s love against her jealousy. The story is about that weighing; an answer would end it.</p>
      <p>Things <b>not shown</b> can drive conflict too: an unseen character or an action that happened before the story began. In <i>Trifles</i>, Minnie Wright never appears on stage and the murder has already happened, yet everything in the play is about her. The last line of <i>The Great Gatsby</i> (1925) turns from Gatsby to a past no one can reach:</p>
      ${prose(["So we beat on, boats against the current, borne back ceaselessly into the past."], "F. Scott Fitzgerald, <i>The Great Gatsby</i> (1925)")}
      <p><i>On the exam:</i> don’t treat an unresolved ending as a flaw or a puzzle to solve. Ask what the lack of resolution makes the reader do or feel, and what it suggests about the conflict (that it has no clean answer).</p>
      ${essay("Stockton हमारे लिए दरवाज़ा नहीं खोलता, इसलिए कहानी का असली संघर्ष, राजकुमारी के प्रेम और उसकी ईर्ष्या के बीच, पाठक को तय करना पड़ता है।")}`,
    cam: { target: [ST.doors, 2.4, 0], az: -14, el: 16, dist: 38 }, lit: 'doorR', look: {}, scene: 'doors',
    fig: "वह दरवाज़ा जिसे कहानी नहीं खोलती",
  },
  {
    kicker: "3.D", title: "मोड़ और सहस्थापन", sub: "पाठ कहाँ मुड़ता है, और यह कैसे बताता है",
    body: `
      <p class="lede">Contrast can come through focus, tone, point of view, perspective, dramatic situation, setting or time, or imagery. Contrasts are the result of <b>shifts</b>, <b>juxtapositions</b> or both.</p>
      <p>A shift may be signaled by a word, by a structural convention, or by punctuation, and it emphasizes the contrast between the segments on either side. Shakespeare’s Sonnet 29 turns on one word:</p>
      ${poem(M.SON29, "William Shakespeare, Sonnet 29 (1609)", { stanza: [M.TURN29] })}
      <p>Lines 1–8 are one long complaint: “outcast state,” “curse my fate,” envy of “this man’s art, and that man’s scope.” Then “Yet” (line 9) folds the poem, as the figure folds its leaf: the speaker remembers the beloved, and the imagery leaps from “sullen earth” to the lark that “sings hymns at heaven’s gate.” The word “state” appears on both sides — “my outcast state” (line 2), “I scorn to change my state with kings” (line 14) — and the same word now means the opposite.</p>
      <ul>
        <li><b>A word:</b> <i>but, yet, still, now, then, suddenly</i>.</li>
        <li><b>A structural convention:</b> a stanza break, a section number, a new scene, the couplet of a sonnet.</li>
        <li><b>Punctuation:</b> a dash, a colon, a question breaking a run of statements.</li>
      </ul>
      <p>A <b>juxtaposition</b> places two things side by side without a turn between them, and lets the reader feel the difference.</p>
      <p><i>On the exam:</i> “The shift in line 9 marks a change from … to …”. Name both sides precisely (despair about his status to joy in remembered love), and say what the contrast emphasizes.</p>
      ${essay("पंक्ति 9 का “Yet” सॉनेट को दो हिस्सों में तह कर देता है, ताकि वही शब्द “state”, जो अष्टक (octave) में वक्ता की दुर्गति नापता था, द्विपदी (couplet) में उसकी संपन्नता नापता है।")}`,
    cam: { target: [ST.fold + 1.2, 4.2, 0], az: 34, el: 8, dist: 34 }, lit: 'turn', look: {}, scene: 'fold',
    fig: "तह के रूप में मोड़",
  },
  {
    kicker: "3.D", title: "विडंबना", sub: "जब घटनाएँ या शब्द अपेक्षा के उलट जाते हैं",
    body: `
      <p class="lede">Situational or verbal irony is created when events or statements are inconsistent with the expectations readers bring to a text, or with the expectations the text itself has set up.</p>
      <ul>
        <li><b>Situational irony:</b> what happens is the opposite of what was expected or intended.</li>
        <li><b>Verbal irony:</b> what is said differs from what is meant.</li>
        <li><b>Dramatic irony:</b> the audience knows what a character does not.</li>
      </ul>
      <p>“The Story of an Hour” sets up an expectation in its first line: a fragile woman, terrible news, grief. Alone in her room, Mrs. Mallard finds something else:</p>
      ${prose(["When she abandoned herself a little whispered word escaped her slightly parted lips. She said it over and over under her breath: “free, free, free!”"], "Kate Chopin, “The Story of an Hour” (1894)")}
      <p>Then her husband walks in, alive, and she dies. The last sentence holds two ironies. The situation: the news that should have killed her did not, and the good news did. And the words: the doctors say she died “of joy that kills,” joy at seeing her husband. We know (blue in the figure) that her joy was in her freedom, and what killed her was losing it. The doctors’ explanation is true in a sense they cannot see.</p>
      <p>The differences a contrast highlights point to the traits that matter, and contrasts often represent conflicts of values tied to a perspective: here, what the household believes a wife must feel against what this wife does.</p>
      <p><i>On the exam:</i> for irony, always state <i>both</i> halves: what was expected, and what happened or was meant instead. Trap answers name only one, or call it sarcasm.</p>
      ${essay("Chopin अंतिम शब्द डॉक्टरों को देती है, इसलिए उनका आत्मविश्वास भरा “joy that kills” उजागर करता है कि Louise Mallard के आसपास के लोग उस आज़ादी को कितना कम समझते थे जो उसने अभी खोई थी।")}`,
    cam: { target: [ST.expo + 1.4, 4.2, 0], az: 12, el: 4, dist: 42 }, lit: 'free', look: { irony: 1 }, scene: 'expo',
    fig: "उसने क्या महसूस किया, और उन्होंने क्या कहा",
  },
  {
    kicker: "3.D", title: "प्रतिपक्ष (antithesis) और विरोधाभास", sub: "आमने-सामने रखे गए विरोधी कथन",
    body: `
      <p class="lede">Juxtaposition may create an <b>antithesis</b>: opposites set against each other, usually in parallel grammar. A <b>paradox</b> juxtaposes seemingly contradictory elements, and the contradiction, reconciled or not, reveals a hidden or unexpected idea.</p>
      ${prose(["It was the best of times, it was the worst of times, it was the age of wisdom, it was the age of foolishness, it was the epoch of belief, it was the epoch of incredulity, it was the season of Light, it was the season of Darkness, it was the spring of hope, it was the winter of despair, we had everything before us, we had nothing before us …"], "Charles Dickens, <i>A Tale of Two Cities</i> (1859)")}
      <p>Dickens balances each claim with its opposite in the same frame (“it was the …”), and the figure stacks them on a beam that never tips. Neither half cancels the other: the age of the French Revolution was <i>both</i>, and the novel will show hope and terror growing from the same events.</p>
      <p>Romeo, lovesick and confused by a street brawl, speaks in paradoxes:</p>
      ${poem(["Why, then, O brawling love! O loving hate!", "O anything, of nothing first create!", "O heavy lightness! serious vanity!", "Misshapen chaos of well-seeming forms!", "Feather of lead, bright smoke, cold fire, sick health!"], "William Shakespeare, <i>Romeo and Juliet</i> (1597), Act 1, Scene 1")}
      <p>Each pair (an <b>oxymoron</b>, a paradox in two words) fuses opposites in one block. The hidden idea: in this play love and hate are not separate forces, which is exactly what the feud and the romance will prove.</p>
      <p>Contrasts like these introduce nuance, ambiguity or contradiction, and so make texts more complex. That complexity is what the essay rubric’s sophistication point rewards when you explain it rather than resolve it away.</p>
      ${essay("Romeo की विरोधाभासों की झड़ी, “brawling love” और “loving hate”, छोटे रूप में नाटक का बड़ा दावा बता देती है कि उसका प्रेम और उसकी घृणा एक ही जड़ से उगते हैं।")}`,
    cam: { target: [ST.contrast, 4.4, 0], az: -8, el: 10, dist: 46 }, lit: 'balance', look: {}, scene: 'contrast',
    fig: "संतुलित विरोधी",
  },
  {
    kicker: "3.C", title: "पैटर्न, और पैटर्न का टूटना", sub: "कोई हिस्सा कहाँ है, और क्यों",
    body: `
      <p class="lede">A text’s structure affects readers’ reactions and expectations by the relative positions of its ideas and their placement in the whole. Structures combine to emphasize ideas. And when a text creates a pattern, any interruption of it creates a point of emphasis.</p>
      ${poem(["My mistress’ eyes are nothing like the sun;", "Coral is far more red, than her lips red:", "If snow be white, why then her breasts are dun;", "If hairs be wires, black wires grow on her head.", "I have seen roses damask’d, red and white,", "But no such roses see I in her cheeks;", "And in some perfumes is there more delight", "Than in the breath that from my mistress reeks.", "I love to hear her speak, yet well I know", "That music hath a far more pleasing sound:", "I grant I never saw a goddess go;", "My mistress, when she walks, treads on the ground:", "And yet by heaven, I think my love as rare,", "As any she belied with false compare."], "William Shakespeare, Sonnet 130 (1609)", { stanza: [12] })}
      <p>Love poets of Shakespeare’s day praised a mistress by comparing her to the sun, coral, snow, roses. Sonnet 130 repeats the move twelve lines running and loses every time: in the figure each comparison is a pair, her (paper) beside the ideal (blue), and the ideal is always taller. The repetition builds an expectation of mockery.</p>
      <p>Then “And yet” breaks the pattern (red). The couplet does not compare her to anything; it says she is “as rare / As any she belied with false compare,” as any woman misrepresented by such comparisons. The break shows what the pattern was for: the poem’s target was never the mistress but the false comparisons.</p>
      <p><b>Position matters in prose too.</b> What comes first frames; what comes last lingers. The placement of Gatsby’s green light in the novel’s closing paragraphs, or of a single short paragraph after many long ones (“But Richards was too late.”), is a structural choice to analyze.</p>
      <p><i>On the exam:</i> “The final two lines differ from the preceding lines in that they …” — identify the pattern, the break, and what the break emphasizes.</p>
      ${essay("बारह पंक्तियों तक अपनी प्रेयसी के हारने वाली तुलनाओं के बाद, Shakespeare “And yet” से पैटर्न तोड़ता है, और दिखाता है कि कविता का निशाना कभी उसकी साधारणता नहीं था, बल्कि पारंपरिक प्रेम-कविता की “false compare” थी।")}`,
    cam: { target: [ST.pattern, 1.6, 0], az: -6, el: 12, dist: 72 }, lit: 'couplet', look: {}, scene: 'pattern',
    fig: "एक पैटर्न, और उसकी टूटन",
  },
  {
    kicker: "3.C", title: "पंक्तियाँ, पद और विराम-चिह्न", sub: "कविता कहाँ रुकती है, और कहाँ बहती जाती है",
    body: `
      <p class="lede">Line and stanza breaks, and the arrangement of lines and stanzas, contribute to the development and relationship of ideas in a poem. Ideas and images may extend beyond a single line or stanza. Punctuation is often crucial to understanding.</p>
      ${poem(M.FROST, "Robert Frost, “Nothing Gold Can Stay,” from <i>New Hampshire</i> (1923)")}
      <p>Every line of Frost’s poem is <b>end-stopped</b>: it ends with punctuation, and the reader (blue in the figure) pauses at each. The full stops (red) fall at lines 2, 4, 5, 7 and 8: two sentences of two lines each, one of a single line (“Then leaf subsides to leaf.”), another of two, and a one-line close. The punctuation makes each statement final, like a law of nature, and the poem’s subject is exactly that finality.</p>
      <p>Note the semicolon in line 3: “Her early leaf\'s a flower;” holds the image open for one line, so that “But only so an hour” arrives as a correction.</p>
      <p>The opposite is <b>enjambment</b>, when a sentence runs past the end of a line without punctuation. In Sonnet 29 the lark is “at break of day arising / From sullen earth”: the line ends on “arising” and the sentence lifts over the break, as the bird does.</p>
      <ul>
        <li><b>A line break</b> creates a slight pause and gives weight to the last word of a line and the first of the next.</li>
        <li><b>A stanza break</b> separates units of thought; a new stanza often shifts time, focus or tone.</li>
        <li><b>Punctuation</b> sets the speed: a dash interrupts, a colon announces, a full stop closes.</li>
      </ul>
      <p><i>On the exam:</i> quote the exact line and the exact mark. “The semicolon in line 3 …” is a far stronger observation than “the punctuation.”</p>
      ${essay("Frost हर पंक्ति विराम-चिह्न पर खत्म करता है, इसलिए हर अवलोकन एक बंद तथ्य की तरह उतरता है, और कविता का रूप उसके इस दावे को निभाता है कि सोने जैसा कुछ भी टिकता नहीं।")}`,
    cam: { target: [ST.lines + 0.2, 3.2, 0], az: -6, el: 6, dist: 27 }, lit: 'stops', look: {}, scene: 'lines',
    fig: "जहाँ पंक्तियाँ रुकती हैं",
  },
  {
    kicker: "3.C", title: "बंद रूप और खुले रूप", sub: "सॉनेट का मोड़, मुक्त छंद और नाटक के अंक",
    body: `
      <p class="lede">Closed forms follow predictable patterns of lines, stanzas, meter and rhyme, and those patterns develop relationships among ideas. Open forms may not follow predictable patterns, but they still have structures that relate ideas.</p>
      <p>The AP exam will <b>not</b> ask you to label rhyme schemes, metrical patterns or forms. It will ask what a structure does. A sonnet is fourteen lines; Shakespeare’s kind groups them into three quatrains and a couplet, and the turn (or <i>volta</i>) is where its argument changes direction.</p>
      ${poem(M.SON73, "William Shakespeare, Sonnet 73 (1609)", { stanza: [4, 8, 12] })}
      <p>Sonnet 73 uses its three quatrains for three images of the same thing, each shorter than the last: a year in autumn, a day after sunset, a fire burning down to ashes. The speaker is ageing, and the time left shrinks with each image. Then the couplet swings on its hinge (red) and turns from the speaker to the listener: knowing this “makes thy love more strong.”</p>
      ${poem(M.WHIT, "Walt Whitman, “When I Heard the Learn’d Astronomer” (1865)")}
      <p>Whitman’s poem has no rhyme and no regular meter, but it has a shape. Four lines begin “When” and grow longer (blue), piling up the lecture’s proofs and charts; the sentence turns at “How soon”; and the last line, outside under the stars, is quiet and shorter than all but the first (red). The form enacts the escape from crowded measurement into “perfect silence.”</p>
      <p><b>Drama</b> has its own structure: acts and scenes. A scene break can juxtapose two places or moments (a feud in the street, then a quiet balcony); a prologue or chorus can frame the whole.</p>
      ${essay("Sonnet 73 की तीन चतुष्पदियाँ समय को मौसम से दिन और फिर बुझती आग तक सिकोड़ देती हैं, इसलिए जब द्विपदी श्रोता की ओर मुड़ती है, तो “ere long” की तात्कालिकता रूप में ही बुनी जा चुकी होती है।")}`,
    cam: { target: [ST.sonnet + 3.5, 4.2, 0], az: -8, el: 8, dist: 72 }, lit: 'volta', look: {}, scene: 'sonnet',
    fig: "कब्ज़े पर एक मोड़; एक मुक्त पंक्ति",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const oedAt = s => M.OED[Math.max(M.curveAt(M.U(s, 'curve')) - 1, 0)];
const neckAt = s => M.NECK[Math.min(Math.round(M.chainP(M.U(s, 'chain'))), M.NECK.length - 1)];
export const PLATES = {
  tension: { text: "तनाव वक्र: नाटक के हर बिंदु पर कितना दाँव पर है और अनसुलझा है। एक पाठ-व्याख्या, माप नहीं: आकार ही तर्क है।", facts: s => [['now', oedAt(s).name]] },
  events: { text: "Oedipus the King के दृश्य। हर गवाह सच को उस आदमी के और पास लाता है जो उसे खोज रहा है।", facts: () => [["दिखाए गए दृश्य", `${M.OED.length}`]] },
  climax: { text: "चरमोत्कर्ष: Oedipus जान लेता है कि उसने अपने पिता को मारा और अपनी माँ से विवाह किया। इसके बाद, जिस प्रश्न ने नाटक को चलाया उसका उत्तर मिल चुका है।", facts: () => [['words', "“all brought to pass, all true!”"]] },
  necklace: { text: "The Diamond Necklace की घटनाएँ, क्रम से। हर एक अगली का कारण है।", facts: s => [['now', neckAt(s).name]] },
  loss: { text: "हार का खो जाना: कथानक का कब्ज़ा। इसके बिना, नाच के बाद कुछ भी नहीं होता।", facts: () => [['replacement', `${n0(FR.paid)} francs (${n0(FR.price)} में आँका गया)`], ['inherited', `${n0(FR.inherited)} francs; बाकी उधार`]] },
  paste: { text: "आखिरी पंक्ति: हार नकली था। सबसे अंत में प्रकट होकर, यह उससे पहले की हर घटना का अर्थ बदल देता है।", facts: () => [['worth', `अधिकतम ${FR.paste} francs`], ['paid', `${n0(FR.paid)} francs`], ['years', `${FR.years}`]] },
  cause: { text: "कारण और परिणाम: हर घटना अगली को घटित करती है।", facts: s => [['now', neckAt(s).name]] },
  fortune: { text: "Mathilde का भाग्य: नाच तक चढ़ता, उसके बाद गिरता। कहानी की एक व्याख्या, उसका आकार दिखाने के लिए खींची गई।", facts: s => [['at', neckAt(s).name]] },
  story: { text: "“The Story of an Hour”: हर पट्टी एक अनुच्छेद है, अनुच्छेद जितनी लंबी। आखिरी दो सबसे छोटों में हैं।", facts: () => [['paragraphs', `${M.HOUR.paras.length}`], ['last', "“When the doctors came …”"]] },
  planted: { text: "हृदय की बीमारी: पहले वाक्य में पृष्ठभूमि के रूप में रोपी गई, आखिरी में मृत्यु के कारण के रूप में फली।", facts: () => [['first', "अनुच्छेद 1"], ['again', `paragraph ${M.HOUR.end + 1}`]] },
  free: { text: "अकेले में उसने जो महसूस किया: “free, free, free!” डॉक्टरों के “joy that kills” के सामने रखने पर यह अंत को विडंबनापूर्ण बना देता है।", facts: () => [['paragraphs', M.HOUR.free.map(i => i + 1).join(' and ')]] },
  kitchen: { text: "Wright परिवार की रसोई, नाटक का एकमात्र दृश्य-स्थल: वह जगह जिसे पुरुष तुच्छ समझते हैं और स्त्रियाँ पढ़ लेती हैं।", facts: () => [['play', "Trifles, 1916"]] },
  peters: { text: "Mrs. Peters, शेरिफ़ की पत्नी: दोनों संघर्षों के चौराहे पर, इसलिए उसका चुनाव दोनों को तय करता है।", facts: () => [['says', "“the law is the law”"], ['later', "“Not—just that way.”"]] },
  loyal: { text: "उसका आंतरिक संघर्ष: कानून (उसके पति का, और उसके अपने कर्तव्य-बोध का) बनाम Minnie Wright के प्रति सहानुभूति, जो कभी दिखाई नहीं देती।", facts: () => [['unseen', "Minnie Wright"]] },
  sides: { text: "बाहरी संघर्ष: वे पुरुष जो घर की तलाशी लेते हैं और “trifles” पर हँसते हैं, और वे स्त्रियाँ जो उन्हीं में उद्देश्य ढूँढ लेती हैं।", facts: () => [['men', "शेरिफ़, काउंटी अटॉर्नी, Mr. Hale"], ['women', "Mrs. Peters, Mrs. Hale"]] },
  flashback: { text: "भाग II: स्काउट की भेंट, जो भाग I से पहले हुई थी। दूसरे स्थान पर बताई गई, यह समझाती है कि वह आदमी पुल तक कैसे पहुँचा।", facts: () => [['words', n0(O[1].words)], ["कहानी में", O[1].story]] },
  parts: { text: "कहानी के भाग, हर एक पन्ने पर अपने शब्दों जितना चौड़ा।", facts: () => [['total', `${n0(M.OWL_WORDS)} words`]] },
  dream: { text: "भाग III: गिरना और कल्पित पलायन। यह एक पल में होता है, और कहानी का अधिकांश भरता है।", facts: () => [['words', n0(O[2].words)], ["कहानी में", O[2].story]] },
  text: { text: "हर भाग के पन्ने पर शब्द, सैकड़ों में।", facts: () => O.map(p => [p.name, n0(p.words)]) },
  instant: { text: "गिरने का पल, धीमा करके कहानी के अधिकांश तक खींचा गया।", facts: () => [['words', n0(O[2].words)], ['share', `${Math.round(100 * O[2].words / M.OWL_WORDS)}%`]] },
  reading: { text: "एक पाठक स्थिर गति से: लंबे भागों में धीमा, छोटों में तेज़। कहानी का समय और पढ़ने का समय अलग हो जाते हैं।", facts: () => [['ending', `${O[3].words} words`]] },
  arena: { text: "अखाड़ा: दो एक जैसे दरवाज़े। एक के पीछे एक स्त्री, दूसरे के पीछे एक बाघ।", facts: () => [['story', "The Lady, or the Tiger? (1882)"]] },
  doorL: { text: "बायाँ दरवाज़ा: चुना नहीं गया। उसके पीछे क्या है, यह भी कभी नहीं बताया जाता।", facts: () => [['behind', 'unknown']] },
  doorR: { text: "दायाँ दरवाज़ा, जिसका राजकुमारी ने संकेत किया। वह खुलता है, और कहानी तब खत्म हो जाती है जब हम देखते कि क्या निकलता है।", facts: () => [['behind', 'unknown'], ['narrator', "“I leave it with all of you”"]] },
  youth: { text: "युवक उस दरवाज़े की ओर चलता है जिसका राजकुमारी ने संकेत किया।", facts: () => [['chooses', "दायाँ"]] },
  princess: { text: "राजकुमारी जानती है कि कौन सा दरवाज़ा किसे छिपाता है; उसका प्रेम और उसकी ईर्ष्या ही कहानी का असली संघर्ष हैं।", facts: () => [["उसका संकेत", "“she had moved her hand to the right”"]] },
  octave: { text: "पंक्तियाँ 1–8: वक्ता की शिकायत, ईर्ष्या और आत्म-दया।", facts: () => [["मुख्य शब्द", "“outcast state,” “curse my fate”"]] },
  sestet: { text: "पंक्तियाँ 9–14: मोड़ के बाद, याद किया हुआ प्रेम उसे “like to the lark” ऊपर उठा देता है।", facts: () => [['ends', "“I scorn to change my state with kings”"]] },
  turn: { text: "पंक्ति 9 पर मोड़, एक शब्द से संकेतित: “Yet.” कविता यहीं तह होती है।", facts: s => [['fold', `${Math.round(M.foldA(M.U(s, 'fold')) * 180 / Math.PI)}°`]] },
  balance: { text: "प्रतिपक्ष (antithesis): विरोधी बातें एक ही व्याकरणिक साँचे में, इस तरह संतुलित कि कोई भी हिस्सा दूसरे को नहीं काटता।", facts: () => [['pairs', `${M.TWO.length}`]] },
  best: { text: "हर जोड़े का पहला हिस्सा: “best,” “wisdom,” “belief,” “Light,” “hope,” “everything.”", facts: () => [['frame', "“it was the …”"]] },
  worst: { text: "हर जोड़े का दूसरा हिस्सा: “worst,” “foolishness,” “incredulity,” “Darkness,” “despair,” “nothing.”", facts: () => [['frame', "“it was the …”"]] },
  oxy: { text: "दो शब्दों में विरोधाभास (oxymoron): विरोधी बातें एक ही वाक्यांश में जुड़ी हुई।", facts: s => [['now', `“${M.OXY[M.oxyAt(s).k].join(' ')}”`]] },
  compare: { text: "पैटर्न: हर पंक्ति प्रेयसी की तुलना एक आदर्श से करती है, और वह कम पड़ती है। कागज़ी रंग: वह; नीला: आदर्श।", facts: () => [['comparisons', M.S130.map(p => p[1]).join(', ')]] },
  couplet: { text: "द्विपदी पैटर्न तोड़ती है: कोई तुलना नहीं, सिर्फ़ “And yet …”। वह उतनी ही दुर्लभ है जितनी झूठी तुलनाओं से चापलूसी की गई कोई भी स्त्री।", facts: () => [['lines', '13–14']] },
  poem: { text: "“Nothing Gold Can Stay”: आठ छोटी पंक्तियाँ, हर एक विराम-चिह्न पर खत्म।", facts: () => [["पूर्ण विराम", `${M.FROST.filter(M.FULL).length}`], ["अल्पविराम और अर्धविराम", `${M.FROST.filter(l => !M.FULL(l)).length}`]] },
  stops: { text: "हर पंक्ति के अंत का विराम-चिह्न। लाल पूर्ण विराम कथन को बंद करते हैं; अल्पविराम या अर्धविराम उसे खुला रखता है।", facts: () => M.FROST.map((l, i) => [`line ${i + 1}`, `“${M.stopOf(l)}”`]) },
  reader: { text: "पाठक हर पंक्ति से गुज़रता है और उसके अंत पर रुकता है।", facts: s => [['line', `${M.linesU(M.U(s, 'lines')).line + 1}: ${M.FROST[M.linesU(M.U(s, 'lines')).line]}`]] },
  quatrains: { text: "तीन चतुष्पदियाँ, अंत के तीन बिंब: एक साल, एक दिन, एक आग, हर एक समय का छोटा विस्तार।", facts: () => M.Q73.map((q, k) => [`पंक्तियाँ ${4 * k + 1}–${4 * k + 4}`, q]) },
  couplet73: { text: "द्विपदी: वक्ता के बुढ़ापे से श्रोता के प्रेम की ओर मोड़।", facts: () => [['lines', '13–14']] },
  volta: { text: "मोड़ (volta): जहाँ सॉनेट का तर्क दिशा बदलता है। यहाँ, द्विपदी पर।", facts: () => [['signal', "“This thou perceiv’st”"]] },
  openform: { text: "खुला रूप: न तुक, न नियमित मीटर, पर एक आकार। चार “When” पंक्तियाँ लंबी होती जाती हैं; आखिरी छोटी और अकेली है।", facts: () => [['lines', `${M.WHIT.length}`], ['longest', `line ${M.WHIT.indexOf(M.WHIT.reduce((a, b) => b.length > a.length ? b : a)) + 1}`]] },
};
