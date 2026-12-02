// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is copied from the text named in its source line.
// Sources (all public domain in the US):
//   A Christmas Carol (Dickens, 1843): https://www.gutenberg.org/ebooks/46
//   Pride and Prejudice (Austen, 1813): https://www.gutenberg.org/ebooks/1342
//   “My Last Duchess” (Browning, 1842), text of Browning’s Shorter Poems: https://www.gutenberg.org/ebooks/16376
//   “Richard Cory” (Robinson, 1897): https://en.wikisource.org/wiki/The_Children_of_the_Night_(1921)/Richard_Cory
//   Hamlet (Shakespeare, c. 1600): https://www.gutenberg.org/ebooks/1524
//   “The Story of an Hour” (Chopin, 1894): https://en.wikisource.org/wiki/The_Story_of_an_Hour
//   “Araby” and “Eveline” (Joyce, Dubliners, 1914): https://www.gutenberg.org/ebooks/2814
//   “A White Heron” (Jewett, 1886): https://en.wikisource.org/wiki/A_White_Heron
//   “Miss Brill” (Mansfield, 1920; The Garden Party, 1922): https://www.gutenberg.org/ebooks/1429
import * as M from './model.js';
import { ST } from './world.js';

const E = M.EXAM, R = M.RUBRIC;
// a poem or numbered lines: one <li> per line; a line starting with '|' begins a new stanza
const poem = (lines, src, start = 1) => `<ol class="passage" start="${start}" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${lines.map(l => l.startsWith('|') ? `<li style="margin-top: .9em">${l.slice(1)}</li>` : `<li>${l}</li>`).join('')}</ol><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
const prose = (paras, src) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${paras.map(p => `<p>${p}</p>`).join('')}</blockquote><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
// a sentence from an essay, set off
const essay = t => `<p style="font: italic 16px/1.5 var(--serif); color: var(--strong); padding-left: 14px; border-left: 2px solid var(--red)">${t}</p>`;
const rubric = `<table class="data"><tr><th>पंक्ति</th><th>अंक</th><th>किससे मिलता है</th></tr>${R.map(r => `<tr><td>${r.row}</td><td>${r.pts}</td><td>${r.what}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "अध्याय 1", title: "चरित्र", sub: "दृष्टिकोण, उद्देश्य और परिवर्तन",
    body: `
      <p class="lede">एक पात्र शब्दों से बना होता है। उसके बारे में आप जो कुछ जानते हैं, वह आपको किसी वर्णन, संवाद की किसी पंक्ति या बताए गए किसी कर्म ने बताया है, और किसी ने चुना कि आपको बताए।</p>
      <p>आकृति यही छोटे रूप में दिखाती है। <i>A Christmas Carol</i> का एक अनुच्छेद कागज़ का एक पन्ना है; उसकी पंक्तियाँ पट्टियाँ हैं। चिह्नित पंक्तियाँ प्रमाण ढोती हैं: कथावाचक कहता है कि स्क्रूज क्या है, स्क्रूज क्या कहता है, स्क्रूज क्या करता है। हर ब्योरा प्यादे तक पहुँचकर उसे भरता है, और अंत में उसे अपना एक दृष्टिकोण मिलता है, शंकु: वह तरीका जिससे वह अपनी दुनिया को देखता है।</p>
      <p>AP English Literature इस बड़े विचार को <b>चरित्र (Character)</b> कहता है, और इसकी enduring understanding ही इस अध्याय की योजना है: साहित्य के पात्र पाठकों को उन मूल्यों, विश्वासों, मान्यताओं, पूर्वाग्रहों और सांस्कृतिक मानदंडों का अध्ययन और अन्वेषण करने देते हैं जिनका वे पात्र प्रतिनिधित्व करते हैं। आप पढ़ेंगे कि ब्योरे किसी पात्र को कैसे प्रकट करते हैं; दृष्टिकोण क्या है और उसे क्या गढ़ता है; कोई वक्ता स्वयं को कैसे प्रकट कर देता है; वर्णन से बँधी अपेक्षाएँ; तुलनाएँ; उद्देश्य; बदलने वाले और न बदलने वाले पात्र; epiphany; नायक, प्रतिनायक और foils; कर्मों से उलट विचार; किसी समूह के भीतर या बाहर का पात्र; और पात्र अंत का उत्तर कैसे देता है। अंतिम पन्ना यह सब एक निबंध में बदल देता है।</p>
      <p>परीक्षा में, चरित्र पर प्रश्न ${E.mcq} बहुविकल्पीय प्रश्नों (${E.mcqMin} मिनट, स्कोर का ${E.mcqWeight}%) का ${E.charLo}–${E.charHi}% होते हैं। चरित्र गद्य-गल्प विश्लेषण (Prose Fiction Analysis) के कई prompts का भी विषय है, जो ${E.frq} निबंधों (${E.frqMin} मिनट मिलाकर, ${E.frqWeight}%) में से एक है। यहाँ के उदाहरण लघु गल्प, कविता और नाटक से हैं, जैसे परीक्षा के अनुच्छेद होते हैं। आपसे चरित्र के आदर्श-रूपों (archetypes) के नाम नहीं पूछे जाएँगे; पूछा जाएगा कि कोई ब्योरा क्या दिखाता है और क्यों मायने रखता है।</p>`,
    cam: { target: [ST.reveal + 0.2, 2.6, 0], az: -8, el: 10, dist: 54 }, lit: 'evidence', look: {}, scene: 'reveal',
    fig: "प्रमाण से गढ़ा गया एक पात्र",
  },
  {
    kicker: "1.A", title: "कोई पाठ पात्र को कैसे प्रकट करता है", sub: "वर्णन, संवाद और व्यवहार, और इन्हें कौन देता है",
    body: `
      <p class="lede">Description, dialogue and behavior reveal characters to readers. Here are all three, from the first pages of <i>A Christmas Carol</i>.</p>
      ${prose([`Oh! But he was a tight-fisted hand at the grind-stone, Scrooge! a squeezing, wrenching, grasping, scraping, clutching, covetous, old sinner! Hard and sharp as flint, from which no steel had ever struck out generous fire; secret, and self-contained, and solitary as an oyster.`], "Charles Dickens, A Christmas Carol (1843), Stave One: वर्णन")}
      ${prose([M.CAROL.dialogue], "वही: संवाद, भतीजे के “A merry Christmas, uncle!” के उत्तर में")}
      ${prose([M.CAROL.behavior], "वही: व्यवहार")}
      <ul>
        <li><b>Description</b> tells you directly. Five participles pile up (“squeezing, wrenching, grasping, scraping, clutching”), every one a hand closing on something.</li>
        <li><b>Dialogue</b> shows you. Two words answer a Christmas greeting, and they dismiss it.</li>
        <li><b>Behavior</b> lets you infer. No one calls him cruel to his clerk; he simply keeps the coal.</li>
      </ul>
      <p><b>Who describes</b> matters too: a description may come from a speaker, a narrator, other characters, or the character himself. Here the narrator judges openly (“old sinner!”). A character’s own description of himself, or another character’s description of him, has to be weighed: who is talking, and what do they want? Every detail tied to a character, even the coal, adds to your reading of him.</p>
      <p>On the exam the stems read “The description of Scrooge in lines 1–3 chiefly serves to,” or “Scrooge’s reply to his nephew primarily reveals.” The traps: an answer true of Scrooge but not of <i>these</i> lines, and an answer that turns a detail into a fact about the plot.</p>
      ${essay("डिकेंस पहले स्क्रूज का वर्णन जकड़ने वाली क्रियाओं की झड़ी में करते हैं, फिर उसे दो शब्दों में उसकी पुष्टि करने देते हैं, ताकि जब तक हम क्लर्क का अकेला कोयला देखें, हम बिना बताए क्रूरता को पढ़ लें।")}`,
    cam: { target: [ST.reveal + 0.4, 2.8, 0], az: 6, el: 8, dist: 56 }, lit: 'passage', look: {}, scene: 'reveal',
    fig: "वर्णन, संवाद, व्यवहार",
  },
  {
    kicker: "1.A", title: "दृष्टिकोण", sub: "कोई पात्र अपनी परिस्थितियों को कैसे समझता है",
    body: `
      <p class="lede">Perspective is how narrators, characters or speakers understand their circumstances; it is informed by background, personality traits, biases and relationships.</p>
      ${prose([`… his friend Mr. Darcy soon drew the attention of the room by his fine, tall person, handsome features, noble mien, and the report, which was in general circulation within five minutes after his entrance, of his having ten thousand a year. The gentlemen pronounced him to be a fine figure of a man, the ladies declared he was much handsomer than Mr. Bingley, and he was looked at with great admiration for about half the evening, till his manners gave a disgust which turned the tide of his popularity; for he was discovered to be proud, to be above his company, and above being pleased …`], "Jane Austen, Pride and Prejudice (1813), Chapter 3")}
      <p>Read each view as the product of its viewer. The room admires Darcy as long as his money is the news, then turns on him. Mrs. Bennet’s dislike, Austen says, was “sharpened into particular resentment by his having slighted one of her daughters”: a relationship shapes the perspective. Elizabeth overhears him call her “tolerable: but not handsome enough to tempt <i>me</i>,” and is left “with no very cordial feelings towards him.” Darcy has a perspective too, and his remark shows it: his pride, his bad mood, his sense of rank.</p>
      <p>A perspective is both <b>shaped and revealed</b> by relationships, setting, events and ideas. Different perspectives reveal different information and lead to different readings; the figure shows four cones aimed at one man, each seeing something else. And a perspective may shift: many chapters later Elizabeth cries, “Till this moment, I never knew myself.”</p>
      <p>Exam stems: “The narrator’s description of the company’s opinion suggests,” or “Elizabeth’s view of Darcy is shaped chiefly by.” Distinguish the character’s perspective from the narrator’s: Austen’s narrator lets us see the room’s fickleness that the room cannot see.</p>
      ${essay("ऑस्टिन पूरी सभा को एक शाम के भीतर डार्सी पर फ़ैसला करने देती हैं, और उसके उलट जाने की गति, “a fine figure of a man” से “the proudest, most disagreeable man in the world” तक, उजागर करती है कि उसका निर्णय पद और आहत अभिमान पर कितना निर्भर है।")}`,
    cam: { target: [ST.cones + 0.4, 2.2, 0.4], az: -6, el: 16, dist: 54 }, lit: 'views', look: {}, scene: 'cones',
    fig: "डार्सी को देखने के चार तरीके",
  },
  {
    kicker: "1.A", title: "एक वक्ता स्वयं को प्रकट कर देता है", sub: "शब्द-चयन, ब्योरे और विचार का आकार",
    body: `
      <p class="lede">Characters reveal their perspectives and biases through the words they use, the details they give, the organization of their thinking, their decisions and their actions.</p>
      ${poem(["She had", "A heart—how shall I say?—too soon made glad,", "Too easily impressed; she liked whate’er", "She looked on, and her looks went everywhere."], "Robert Browning, “My Last Duchess” (1842), पंक्तियाँ 21–24", 21)}
      ${poem(["… as if she ranked", "My gift of a nine-hundred-years-old name", "With anybody’s gift."], "वही, पंक्तियाँ 32–34", 32)}
      ${poem(["Oh, sir, she smiled, no doubt,", "Whene’er I passed her; but who passed without", "Much the same smile? This grew; I gave commands;", "Then all smiles stopped together."], "वही, पंक्तियाँ 43–46", 43)}
      <p>The Duke of Ferrara is showing a portrait of his late wife to the envoy of a Count whose daughter he means to marry. Everything he says about her comes back as a fact about him. “Too soon made glad” blames her for being happy; “her looks went everywhere” is jealousy; the “nine-hundred-years-old name” is the gift he thinks should outrank a bough of cherries. The <b>organization</b> of his thinking gives him away as well: he hesitates (“how shall I say?”), interrupts himself, then states the most terrible fact in a few flat words, “I gave commands; / Then all smiles stopped together,” and moves straight on to the dowry.</p>
      <p>Because a speaker is often the only source of the story, a reader’s understanding of any character in it depends on that speaker’s perspective. We never hear the Duchess. We see her only through a man who, it seems, had her killed, and what he resents in her (warmth, gratitude, delight) is exactly what makes her sympathetic to us.</p>
      <p>Exam stems: “The speaker’s attitude toward the Duchess is best described as,” “The parenthetical ‘how shall I say?’ suggests.” The trap is to take him at his word.</p>
      ${essay("ड्यूक एक अयोग्य पत्नी का वर्णन करना चाहता है, पर उसका लड़खड़ाता वाक्य-विन्यास और “a nine-hundred-years-old name” पर उसका गर्व इसके बजाय एक ऐसे आदमी का वर्णन करते हैं जो बहुतों में से एक आनंद बनकर रहना सह नहीं सका।")}`,
    cam: { target: [ST.speaker + 0.2, 2.8, 0], az: -10, el: 10, dist: 56 }, lit: 'words', look: {}, scene: 'speaker',
    fig: "वह उसके बारे में क्या कहता है",
  },
  {
    kicker: "1.A", title: "अपेक्षाएँ, पूरी हुई या टूटी", sub: "वर्णन क्या वादा करता है",
    body: `
      <p class="lede">The description of a character creates expectations for that character’s behavior; whether the character meets them shapes a reader’s interpretation.</p>
      ${poem(["Whenever Richard Cory went down town,", "We people on the pavement looked at him:", "He was a gentleman from sole to crown,", "Clean favored, and imperially slim.", "|And he was always quietly arrayed,", "And he was always human when he talked;", "But still he fluttered pulses when he said,", "“Good-morning,” and he glittered when he walked.", "|And he was rich,—yes, richer than a king,—", "And admirably schooled in every grace:", "In fine, we thought that he was everything", "To make us wish that we were in his place.", "|So on we worked, and waited for the light,", "And went without the meat, and cursed the bread;", "And Richard Cory, one calm summer night,", "Went home and put a bullet through his head."], "Edwin Arlington Robinson, “Richard Cory” (1897)")}
      <p>Fourteen lines build an expectation, block by block, as the figure stacks them: a gentleman, slim, gracious, rich, “everything.” The last line breaks it. The break sends you back to reread, and the rereading is the point: every detail came from “we people on the pavement,” who saw only his surface. The details associated with him are the town’s envy, not his life. The ending does not reveal a secret about Cory; it reveals what the town never knew.</p>
      <p>Expectations can also be met. When Scrooge, described as “solitary as an oyster,” refuses his nephew’s dinner, the description is confirmed, and the confirmation is what makes his later change a surprise.</p>
      <p>Exam stems: “The final two lines primarily serve to,” “The speaker’s use of ‘we’ emphasizes.” The trap answer reads the ending as the town’s judgment of Cory; it is a judgment of the town’s way of seeing.</p>
      ${essay("रॉबिन्सन नगर को कोरी को सतहों से गढ़ने देते हैं (“imperially slim,” “richer than a king”) ताकि उसकी आत्महत्या उसकी छिपी निराशा पर नहीं, बल्कि उसकी कल्पना कर पाने में नगर की विफलता पर आरोप लगाए।")}`,
    cam: { target: [ST.pedestal - 0.4, 2.8, 0.4], az: -8, el: 18, dist: 52 }, lit: 'pedestal', look: {}, scene: 'pedestal',
    fig: "एक अपेक्षा, बनी और टूटी",
  },
  {
    kicker: "1.A", title: "तुलनाएँ", sub: "तुलना दोनों पक्षों के बारे में क्या कहती है",
    body: `
      <p class="lede">When narrators, characters or speakers compare a character to something or someone else, they reveal their perspective on that character, and may reveal something innate about the character.</p>
      ${prose(["Hard and sharp as flint, from which no steel had ever struck out generous fire; secret, and self-contained, and solitary as an oyster."], "Charles Dickens, A Christmas Carol (1843), Stave One")}
      <p>Two comparisons, two kinds of trait. Flint gives <b>hard</b> and <b>sharp</b>. The oyster gives <b>secret</b>, <b>self-contained</b>, <b>solitary</b>. But each also carries more than the narrator states. Flint is the stone that makes fire when steel strikes it: “no steel had <i>ever</i>” struck generous fire from Scrooge, which leaves open that some steel could. An oyster is closed, not empty. The comparisons judge him, and they also hint at what the Spirits will find.</p>
      ${prose(["“It’s her fu-fur which is so funny,” giggled the girl. “It’s exactly like a fried whiting.”"], "Katherine Mansfield, “Miss Brill” (1920)")}
      <p>A comparison made by a character tells you about the one who makes it. The girl’s simile is cruel, and that is the point: it reveals her more than it reveals Miss Brill. When the Duke says his wife thanked men “as if she ranked / My gift of a nine-hundred-years-old name / With anybody’s gift,” the comparison is his, and it reveals his pride.</p>
      <p>Exam stems: “The comparison in line 4 suggests that,” “The simile ‘solitary as an oyster’ emphasizes.” Ask two questions of every comparison: what does it say about the character, and what does it say about the one comparing?</p>
      ${essay("स्क्रूज को “hard and sharp as flint” बनाकर, डिकेंस उसे दोषी ठहराते हैं और चुपचाप उसके सुधार का वादा भी करते हैं, क्योंकि चकमक वह पत्थर है जो आग देता है।")}`,
    cam: { target: [ST.oyster, 2.2, 0], az: -4, el: 10, dist: 52 }, lit: 'traits', look: {}, scene: 'oyster',
    fig: "चकमक और एक सीप",
  },
  {
    kicker: "1.A", title: "उद्देश्य", sub: "कर्म और निष्क्रियता को पढ़ना",
    body: `
      <p class="lede">Readers can infer a character’s motives from that character’s actions or inactions. Characters’ choices, in speech, action and inaction, reveal what they value.</p>
      ${poem(["Now might I do it pat, now he is praying.", "And now I’ll do’t. And so he goes to heaven;", "And so am I reveng’d. That would be scann’d:", "A villain kills my father, and for that", "I, his sole son, do this same villain send", "To heaven."], "William Shakespeare, Hamlet (c. 1600), Act 3, Scene 3")}
      ${poem(["Up, sword, and know thou a more horrid hent:", "When he is drunk asleep; or in his rage …"], "उतना ही")}
      <p>Hamlet finds Claudius alone, kneeling, and does not kill him. He gives a motive: killed at prayer, Claudius would go to heaven, and Hamlet wants him damned. But inaction is evidence too, and readers have long asked whether the stated motive is the real one. Is it the cold logic of revenge, or another of the delays that fill the play, a conscience looking for a reason? The scene then gives the audience something Hamlet cannot know: Claudius rises and says, “My words fly up, my thoughts remain below.” He was not truly praying. The reason for waiting was false.</p>
      <p>A character’s significance often shows in their <b>agency</b>, what they choose to do or refuse to do, and in nuanced description. The figure lays out the two courses and lights the one he takes.</p>
      <p>Exam stems: “Hamlet’s decision not to act primarily reveals,” “Which of the following best describes Hamlet’s reasoning?” A strong answer separates the motive a character <i>states</i> from the motive his actions <i>suggest</i>, and lets the passage decide how far to trust him.</p>
      ${essay("हैमलेट घुटनों के बल बैठे राजा को एक ऐसे कारण से छोड़ देता है जो इतना जटिल है कि बहाना लगता है, और क्लॉडियस की स्वीकारोक्ति, “my thoughts remain below,” उस कारण को नाटक की सबसे क्रूर विडंबना (irony) बना देती है।")}`,
    cam: { target: [ST.motive - 0.8, 2.4, 0.6], az: -8, el: 12, dist: 56 }, lit: 'paths', look: {}, scene: 'motive',
    fig: "अभी कर्म करें, या प्रतीक्षा",
  },
  {
    kicker: "1.B", title: "गतिशील और स्थिर पात्र", sub: "कौन बदलता है, कौन वैसा रहता है, और इसका क्या अर्थ है",
    body: `
      <p class="lede">A dynamic character develops over the narrative and often makes choices that shape its climax or resolution. Some characters remain unchanged, or largely unaffected by events.</p>
      ${prose(["“I will honour Christmas in my heart, and try to keep it all the year.”"], "Charles Dickens, A Christmas Carol (1843), Stave Four")}
      ${prose(["Scrooge was better than his word. He did it all, and infinitely more; and to Tiny Tim, who did NOT die, he was a second father."], "वही, Stave Five")}
      <p>The figure plots a reading of Scrooge’s generosity stave by stave (a reading, not a measurement). His line climbs; the change is the plot, and his choices make the ending: Tiny Tim lives because Scrooge acts. His nephew Fred is <b>static</b>: cheerful in Stave One (“A merry Christmas, uncle!”) and cheerful at the end. Static is not a flaw. Fred’s steadiness is the standard Scrooge finally meets.</p>
      <p>Change can be <b>external</b> (health, wealth, position) or <b>internal</b> (psychological, emotional), and one can lead to the other. Scrooge’s inner change shows in outer acts, and the book draws the line for us: the man who “kept the coal-box in his own room” now shouts “Make up the fires.”</p>
      <p><b>Minor characters</b> often stay unchanged because the narrative does not focus on them; they may exist to advance the plot or to interact with major characters. Readers’ interpretations often turn on whether a character changes, and on what that change, or its absence, means.</p>
      <p>Exam stems: “Over the course of the passage, the character’s attitude shifts from … to,” “The contrast between the character’s behavior at the beginning and at the end emphasizes.” Name both ends of a change and the cause.</p>
      ${essay("फ़्रेड कभी नहीं बदलता, और इसीलिए वह मायने रखता है: उसका अपरिवर्तित स्वागत नापता है कि उसे स्वीकार करने के लिए स्क्रूज को कितनी दूर आना पड़ा।")}`,
    cam: { target: [ST.arc + 2.6, 2.8, 0], az: -4, el: 4, dist: 48 }, lit: 'scroogeArc', look: {}, scene: 'arc',
    fig: "एक रेखा चढ़ती है, एक समतल रहती है",
  },
  {
    kicker: "1.B", title: "परिस्थिति से बदलाव", sub: "बाहरी घटनाएँ, भीतरी बदलाव",
    body: `
      <p class="lede">Changes in a character’s circumstances may lead to changes in that character. Often the change emerges directly from a conflict of values in the narrative.</p>
      ${prose(["Now her bosom rose and fell tumultuously. She was beginning to recognize this thing that was approaching to possess her, and she was striving to beat it back with her will—as powerless as her two white slender hands would have been. When she abandoned herself a little whispered word escaped her slightly parted lips. She said it over and over under her breath: “free, free, free!”"], "Kate Chopin, “The Story of an Hour” (1894)")}
      <p>Louise Mallard is told that her husband has died in a railroad disaster. That is an <b>external</b> change: in one telegram, wife becomes widow. Alone at an open window, among “the new spring life,” she feels an <b>internal</b> one: “There would be no one to live for her during those coming years; she would live for herself.” The conflict of values is in the story’s own words: love against “this possession of self-assertion which she suddenly recognized as the strongest impulse of her being.”</p>
      <p>Then the outer change is undone. Brently Mallard walks in, never near the accident, and she dies. The doctors say “she had died of heart disease—of the joy that kills.” The reader knows better: the inner change could not survive the return of the old circumstance. The figure draws the circumstance as a translucent shell (wife, widow, wife) and the inner change as a red core that the shell’s return extinguishes.</p>
      <p>Exam stems: “The open window primarily serves to,” “The final sentence is ironic because.” Keep cause and effect in order: what changed outside, what changed inside, and which caused which.</p>
      ${essay("शोपैं एक बाहरी बदलाव को लुइज़ा मैलार्ड को भीतर से मुक्त करने देती हैं, फिर एक ही वाक्य में बाहरी बदलाव को उलट देती हैं, और डॉक्टरों का निदान, “the joy that kills,” दिखाता है कि उसके आसपास के लोग कल्पना तक नहीं कर सकते कि उसने क्या खोया।")}`,
    cam: { target: [ST.shell, 2.8, 0], az: -6, el: 10, dist: 50 }, lit: 'louise', look: {}, scene: 'shell',
    fig: "विधवा, मुक्त, पत्नी",
  },
  {
    kicker: "1.B", title: "Epiphany", sub: "एक अचानक हुआ बोध",
    body: `
      <p class="lede">Characters can change gradually, or suddenly, through a moment of realization, an <b>epiphany</b>. An epiphany lets a character see things in a new light and is often tied to a central conflict.</p>
      ${prose(["Gazing up into the darkness I saw myself as a creature driven and derided by vanity; and my eyes burned with anguish and anger."], "James Joyce, “Araby,” Dubliners (1914): अंतिम वाक्य")}
      <p>The boy in “Araby” has made a quest of his crush. Her name is “like a summons to all my foolish blood”; carrying his aunt’s parcels through the market, “I imagined that I bore my chalice safely through a throng of foes.” He reaches the bazaar late, hears a shop girl’s small talk with two young men, and the hall goes dark: “the light was out.” Then the sentence above. The figure plots a reading of how bright the quest looks to him, rising through the story and dropping to the floor in one sentence. A gradual change (the faint line) would slope; an epiphany falls.</p>
      <p>An epiphany may affect the plot by causing a character to act on the sudden realization. Elizabeth Bennet’s (“Till this moment, I never knew myself”) changes how she treats Darcy and drives the rest of <i>Pride and Prejudice</i>. The boy’s comes on the last line, so its consequence is left to the reader.</p>
      <p>Exam stems: “The final paragraph marks a shift from … to,” “In context, ‘driven and derided by vanity’ suggests that the narrator.” Notice that an older narrator is looking back at a younger self: the realization is the boy’s, the words for it the man’s.</p>
      ${essay("जॉयस लड़के के काम को एक धर्मयुद्ध बना देते हैं, “my chalice … through a throng of foes,” ताकि एक अँधेरा हॉल और कुछ सुने हुए शब्द पूरे रोमांस को एक ही वाक्य में गिरा सकें।")}`,
    cam: { target: [ST.epiphany + 0.2, 3.0, 0], az: -4, el: 4, dist: 50 }, lit: 'quest', look: {}, scene: 'epiphany',
    fig: "एक खोज, और वह क्षण जब वह गिरती है",
  },
  {
    kicker: "1.C", title: "नायक और प्रतिनायक", sub: "कौन या क्या मुख्य पात्र का विरोध करता है",
    body: `
      <p class="lede">The main character is the protagonist; the antagonist opposes the protagonist, and may be another character, the protagonist’s internal conflicts, a collective such as society, or nature. A group or force can function as a character.</p>
      ${prose(["No, she must keep silence! What is it that suddenly forbids her and makes her dumb? Has she been nine years growing and now, when the great world for the first time puts out a hand to her, must she thrust it aside for a bird’s sake?"], "Sarah Orne Jewett, “A White Heron” (1886)")}
      <p>Sylvia, a girl of nine living with her grandmother on a farm in the woods, meets a young hunter who collects birds, “stuffed and preserved, dozens and dozens of them,” and wants the white heron. “I would give ten dollars to anybody who could show it to me,” he says. She climbs a great pine at dawn, finds the nest, and then cannot tell him.</p>
      <p>Who is the antagonist? The hunter, as a character; also “the great world” he comes from, a collective with money and its own values; and, in the end, Sylvia herself, since the struggle is between her wish to please him and her loyalty to the heron. The figure turns each kind of opponent toward her in turn.</p>
      <p>Protagonists and antagonists may represent <b>contrasting values</b>, and conflict among characters often arises from their different value systems. The hunter is “most kind and sympathetic,” yet Sylvia “could not understand why he killed the very birds he seemed to like so much.” His values put a price on the heron; hers do not. The figure’s balance weighs “ten dollars” against the heron’s life.</p>
      <p>Exam stems: “The conflict in the passage is primarily between,” “The young man and Sylvia differ chiefly in.” A trap answer makes the hunter a villain; Jewett makes him likable, which is what makes Sylvia’s choice hard.</p>
      ${essay("ज्यूइट शिकारी को दयालु बनाती हैं, ताकि सिल्विया का असली प्रतिनायक उसकी अपनी लालसा हो, और उसकी चुप्पी “the great world” और उसके दस डॉलर के ऊपर बगुले के जीवन का चुनाव बन जाए।")}`,
    cam: { target: [ST.opponents, 2.4, 0], az: -6, el: 16, dist: 56 }, lit: 'sylvia', look: {}, scene: 'opponents',
    fig: "चार तरह के विरोधी",
  },
  {
    kicker: "1.C", title: "Foils", sub: "एक विरोधाभास जो किसी पात्र को उजागर करता है",
    body: `
      <p class="lede">Foil characters (foils) illuminate, through contrast, the traits, attributes or values of another character.</p>
      ${poem(["How came he dead? I’ll not be juggled with.", "To hell, allegiance! Vows, to the blackest devil!", "Conscience and grace, to the profoundest pit!", "I dare damnation."], "William Shakespeare, Hamlet (c. 1600), Act 4, Scene 5: Laertes")}
      ${poem(["For by the image of my cause I see", "The portraiture of his."], "वही, Act 5, Scene 2: हैमलेट, लेर्टीज़ के बारे में")}
      <p>Laertes and Hamlet share a situation: each has a father killed, each is sworn to revenge. They answer it in opposite ways. Laertes storms the palace and throws conscience “to the profoundest pit”; asked what he would do to show himself his father’s son, he says, “To cut his throat i’ th’ church.” Hamlet, with the King at prayer, put up his sword. Set side by side, Laertes’ speed makes Hamlet’s reflection visible, and Hamlet’s scruples make Laertes’ recklessness frightening. Hamlet himself names the likeness: “by the image of my cause I see / The portraiture of his.”</p>
      <p>A foil works through likeness first: the more two characters share, the more their difference shows. Austen’s narrator marks a foil outright at the Meryton assembly: Bingley “danced every dance … What a contrast between him and his friend!”</p>
      <p>Exam stems: “The contrast between Laertes and Hamlet primarily serves to,” “Bingley functions in the passage chiefly to.” A foil answer names a trait of the main character that the contrast brings out, not merely the difference itself.</p>
      ${essay("शेक्सपियर लेर्टीज़ को हैमलेट का अन्याय देते हैं और उसकी हिचक बिल्कुल नहीं, और यह विरोधाभास हैमलेट की देरी को कमज़ोरी से विवेक के अधिक निकट कुछ में बदल देता है।")}`,
    cam: { target: [ST.foil, 2.6, 0], az: -6, el: 10, dist: 52 }, lit: 'mirror', look: {}, scene: 'foil',
    fig: "वही कारण, दो उत्तर",
  },
  {
    kicker: "1.E", title: "विचार बनाम कर्म", sub: "निजी और घोषित मूल्य, और जटिलता",
    body: `
      <p class="lede">Inconsistencies between characters’ private thoughts and their actual behavior reveal tensions between private and professed values. A character’s competing, conflicting or inconsistent choices make a text complex.</p>
      ${prose(["She stood up in a sudden impulse of terror. Escape! She must escape! Frank would save her. He would give her life, perhaps love, too. But she wanted to live. Why should she be unhappy? She had a right to happiness."], "James Joyce, “Eveline,” Dubliners (1914)")}
      ${prose(["All the seas of the world tumbled about her heart. He was drawing her into them: he would drown her. She gripped with both hands at the iron railing."], "वही, घाट पर")}
      <p>Eveline has promised to leave Dublin with Frank, a sailor, for Buenos Ayres. Her thoughts run one way: “Escape! She must escape!” Her body runs the other: at the boat, she grips the railing and does not move. Neither is false. Her mind has another promise in it too (she promised her dying mother to keep the home together), and the prayer that comes out of her is “to show her what was her duty.” The figure lets her thoughts float toward the ship while her hands stay on the iron.</p>
      <p>The final image is the complexity made visible: “She set her white face to him, passive, like a helpless animal. Her eyes gave him no sign of love or farewell or recognition.” Is it fear, duty, wisdom about Frank, or paralysis? The story will not choose, and an essay should not pretend it does.</p>
      <p>Exam stems: “The contrast between Eveline’s thoughts and her actions at the quay suggests,” “The simile ‘like a helpless animal’ emphasizes.” The trap is an answer that resolves the tension (“she realizes Frank is deceiving her”) when the passage keeps it open.</p>
      ${essay("जॉयस एवलिन को जाने के हर तर्क देते हैं और फिर एक ऐसा शरीर जो नहीं जाएगा, ताकि कहानी का अर्थ उस दूरी में रहे जो वह स्वयं से कहती है और उसके हाथ जो करते हैं, उनके बीच है।")}`,
    cam: { target: [ST.torn + 0.2, 2.4, 0], az: -6, el: 10, dist: 52 }, lit: 'thoughts', look: {}, scene: 'torn',
    fig: "उसके विचार जाते हैं; वह रुकी रहती है",
  },
  {
    kicker: "1.D", title: "एक पात्र और एक समूह", sub: "समावेश, बहिष्कार और वे क्या प्रकट करते हैं",
    body: `
      <p class="lede">To understand a character, examine how that character interacts with other characters, groups or forces. A character’s inclusion in a group, or exclusion from it, reveals the group’s attitude toward the character and possibly the character’s attitude toward the group.</p>
      ${prose(["They were all on the stage. They weren’t only the audience, not only looking on; they were acting. Even she had a part and came every Sunday. No doubt somebody would have noticed if she hadn’t been there; she was part of the performance after all."], "Katherine Mansfield, “Miss Brill” (1920)")}
      ${prose(["“But why? Because of that stupid old thing at the end there?” asked the boy. “Why does she come here at all—who wants her? Why doesn’t she keep her silly old mug at home?”"], "उतना ही")}
      <p>Every Sunday Miss Brill sits in the public gardens, listens to the band, and watches the crowd. Earlier she has looked down on the old people on the benches: “odd, silent, nearly all old,” as if they had come “from dark little rooms or even—even cupboards!” Now she imagines herself inside the company, one actor among many. The young couple’s words put her out of it in one stroke.</p>
      <p>Both directions matter. The group’s attitude toward her is plain: “who wants her?” Her attitude toward the group is quieter and more revealing: she wanted to belong to people she had privately judged, and the couple’s word for her, “old,” is her word for them. The figure draws the company as a ring, puts her in it, and closes the ring when she leaves.</p>
      <p>Exam stems: “The boy’s question primarily serves to,” “Miss Brill’s view of the other people in the gardens suggests.” Keep apart what the group thinks of the character and what the character thinks of the group.</p>
      ${essay("मैन्सफ़ील्ड मिस ब्रिल को रविवार की भीड़ में स्वयं को लिखने देती हैं, फिर निर्णय दो अजनबियों को सौंप देती हैं, जिनका “who wants her?” वही फ़ैसला दोहराता है जो उसने बाकी सबके बारे में सुनाया था।")}`,
    cam: { target: [ST.ring + 0.8, 2.0, 0.4], az: -4, el: 22, dist: 68 }, lit: 'company', look: {}, scene: 'ring',
    fig: "मंडली के भीतर, फिर बाहर",
  },
  {
    kicker: "1.E", title: "अंत के प्रति प्रतिक्रियाएँ", sub: "कहानी बंद होने पर पात्र क्या करता है",
    body: `
      <p class="lede">A character’s response to the resolution, in words or actions, reveals the character’s own values, and may be inconsistent with the character’s earlier behavior or perspective.</p>
      ${prose([M.BRILL_END], "Katherine Mansfield, “Miss Brill” (1920): अंतिम अनुच्छेद")}
      <p>Read the response against the established pattern. Miss Brill’s Sundays are a ritual: the honey-cake, the almond that makes “a great difference,” the kettle lit “in quite a dashing way.” Now she passes the baker’s by. The room she goes home to is “like a cupboard,” the very word she used for the old people she pitied. She puts away the fur “without looking.” She does not say that she is hurt; the crying she hears comes, she thinks, from the box.</p>
      <p>Inconsistencies and unexpected developments affect how readers interpret the character, other characters, the plot, its conflicts, the narrator’s perspective and the setting. Here the break in routine tells us more than any statement could. The displaced sound of crying reveals what she values (her dignity, the fiction that keeps her going) and that she will not, or cannot, face the hurt directly. The same holds for Louise Mallard and Scrooge: the last thing a character does is evidence.</p>
      <p>Exam stems: “The final sentence suggests that Miss Brill,” “The detail that she ‘passed the baker’s by’ primarily indicates.” Ask what changed from the established pattern and what that change reveals.</p>
      ${essay("मिस ब्रिल अपने अपमान का नाम कभी नहीं लेती; वह शहद का केक छोड़ देती है, फर को “without looking” बंद कर देती है, और अपने रोने की जगह उसका रोना सुनती है, और वह विस्थापन कहानी का अंतिम और सबसे तीखा चरित्र-चित्रण है।")}`,
    cam: { target: [ST.ring + 1.0, 2.0, 0], az: 8, el: 14, dist: 68 }, lit: 'furbox', look: {}, scene: 'ring',
    fig: "घर, फर के डिब्बे तक",
  },
  {
    kicker: "1.E", title: "पात्र से दावे तक", sub: "एक पाठ को निबंध में बदलना",
    body: `
      <p class="lede">गद्य-गल्प विश्लेषण निबंध अक्सर पूछता है कि कोई लेखक किसी पात्र, किसी संबंध, या किसी पात्र के जटिल दृष्टिकोण को कैसे विकसित करता है। उसे विश्लेषणात्मक rubric पर अंक दिए जाते हैं, ${E.points} अंक।</p>
      ${rubric}
      <p>आकृति “Miss Brill” के अंतिम अनुच्छेद से एक उत्तर बनाती है। चार ब्योरे <b>प्रमाण</b> बनते हैं (नीले ब्लॉक): “passed the baker’s by,” “like a cupboard,” “without looking,” “something crying.” प्रमाण अपने-आप में अंक नहीं है; वह commentary जो हर ब्योरे का कार्य समझाती है, अंक दिलाती है। उन पर एक <b>thesis</b> (लाल) टिकी है: एक दावा जिसका कोई विरोध कर सके, इस बारे में कि ब्योरे क्या दिखाते हैं। पतली टोपी <b>sophistication</b> है, यहाँ वह विडंबना कि उसे उसी तरह परखा जाता है जैसे उसने दूसरों को परखा।</p>
      <ul>
        <li><b>जो thesis अंक पाती है</b> वह एक बचाव-योग्य व्याख्या है, सारांश नहीं: “Mansfield uses Miss Brill’s broken routine to show a woman protecting her dignity by refusing to name her pain.” यह नहीं: “Miss Brill goes to the park and is insulted.”</li>
        <li><b>Commentary</b> समझाती है कि हर ब्योरा दावे को कैसे बनाता है: “The room ‘like a cupboard’ returns her own phrase for the old people she pitied, so the insult she overheard has become her verdict on herself.”</li>
        <li><b>Sophistication</b> तनाव और जटिलता से आती है: किसी पात्र के प्रतिस्पर्धी मूल्य, एक विडंबना जिसे पात्र नहीं देख सकता, तौले गए वैकल्पिक पाठ, सब पूरे निबंध में बने रहें, उसकी अंतिम पंक्ति में चिपकाए नहीं।</li>
      </ul>
      <p>इस अध्याय के हर पन्ने की आदतें ही विधि हैं: पूछिए कि ब्योरा कौन देता है, कौन-सा दृष्टिकोण उसे गढ़ता है, वह क्या वादा करता है या तोड़ता है, तुलना दोनों पक्षों के बारे में क्या कहती है, कोई कर्म या निष्क्रियता क्या प्रकट करती है, और अंत तक क्या बदलता है, या नहीं बदलता। हर उत्तर commentary का एक वाक्य है।</p>`,
    cam: { target: [ST.claim - 0.2, 2.4, 0], az: -6, el: 10, dist: 52 }, lit: 'thesis', look: {}, scene: 'claim',
    fig: "ब्योरों से दावा",
  },
];

const ev = s => M.revealU(M.U(s, 'reveal'));
export const PLATES = {
  passage: { text: "अनुच्छेद: A Christmas Carol के पहले पन्नों से तीन छोटे अंश, हर पंक्ति के लिए एक पट्टी। चिह्नित पंक्तियाँ प्रमाण ढोती हैं।", facts: () => [['lines', `${M.CAROL_LINES.filter(l => l.text).length}`], ['kinds', M.KINDS.join(', ')]] },
  scrooge: { text: "प्रमाण से भरा गया स्क्रूज: पाठक केवल वही जानता है जो अनुच्छेद देता है।", facts: s => [["प्रमाण पहुँचा", `${ev(s).fly.filter(f => f > 0.98).length} of ${M.EVIDENCE.length}`]] },
  evidence: { text: "तीन तरह के प्रमाण: वर्णन (गोले), संवाद (घन), व्यवहार (बेलन)। हर एक उस पंक्ति से चलता है जिसमें वह है।", facts: () => M.EVIDENCE.map(e => [e.kind, `${e.words} → ${e.trait}`]) },
  view: { text: "उसका दृष्टिकोण: दृष्टिकोण वह है जिससे कोई पात्र अपनी परिस्थितियों को समझता है, जो पृष्ठभूमि, गुणों, पूर्वाग्रहों और संबंधों से बनता है।", facts: () => [] },
  assembly: { text: "मेरिटन की सभा, वह रात जब उपन्यास के दोनों मुख्य पात्र मिलते हैं।", facts: () => [['source', "Pride and Prejudice, अध्याय 3"]] },
  darcy: { text: "मिस्टर डार्सी: अपने रूप और “ten thousand a year” के लिए सराहे गए, फिर अपने तौर-तरीकों के लिए नापसंद किए गए।", facts: () => [["उसकी टिप्पणी", "“She is tolerable”"]] },
  room: { text: "सभा-कक्ष: एक सामूहिक दृष्टिकोण, जो एक शाम के भीतर उलट जाता है।", facts: () => [['first', M.VIEWS[0].before], ['then', M.VIEWS[0].after]] },
  mrsb: { text: "मिसेज़ बेनेट: उनकी सामान्य नापसंदगी “sharpened into particular resentment” में बदल गई क्योंकि डार्सी ने उनकी बेटी की उपेक्षा की।", facts: () => [["जिसने गढ़ा", "एक संबंध"]] },
  eliz: { text: "एलिज़ाबेथ बेनेट: वह उपेक्षा सुन लेती है और “with no very cordial feelings towards him” रह जाती है। उसका दृष्टिकोण बदलेगा।", facts: () => [['later', "“Till this moment, I never knew myself.”"]] },
  views: { text: "एक शाम पर चार दृष्टिकोण: हर एक डार्सी के बारे में अलग जानकारी प्रकट करता है, और देखने वाले के बारे में भी कुछ।", facts: s => { const t = M.turn(s, 'cones', M.VIEWS.length), v = M.VIEWS[t.k]; return [['now', v.who], ['sees', v.before && t.u < 0.45 ? v.before : v.after], ["जिसने गढ़ा", v.shaped]]; } },
  gallery: { text: "फ़ेरारा में ड्यूक की दीर्घा। एक नाटकीय एकालाप: एक वक्ता, एक मौन श्रोता, और कान लगाए पाठक।", facts: () => [['source', "Browning, “My Last Duchess” (1842)"]] },
  portrait: { text: "अंतिम ड्यूक्वेस का चित्र, “Fra Pandolf” द्वारा: कविता में वह इसी एक ढंग से दिखती है।", facts: () => [["वह बोलती है", 'never']] },
  curtain: { text: "चित्र पर परदा: “none puts by / The curtain I have drawn for you, but I.” वह नियंत्रित करता है कि उसे कौन देखे, जैसे उसने उसे नियंत्रित किया था।", facts: () => [["द्वारा खींचा गया", "केवल ड्यूक"]] },
  duke: { text: "ड्यूक: अपनी पत्नी के बारे में वह जो कुछ कहता है, सब उसकी अपनी ईर्ष्या, अभिमान और निर्ममता प्रकट करता है।", facts: () => M.SAYS.map(w => [w.said, w.shows]) },
  envoy: { text: "उस काउंट का दूत जिसकी बेटी से ड्यूक विवाह करना चाहता है। वह कभी नहीं बोलता; कविता की धमकी उसके स्वामी की बेटी की ओर तनी है।", facts: () => [['business', "दहेज"]] },
  words: { text: "उसके शब्द: ड्यूक्वेस के बारे में एक टिप्पणी (नीला) ड्यूक के बारे में एक रहस्योद्घाटन (लाल) बनकर लौटती है।", facts: s => { const t = M.turn(s, 'speaker', M.SAYS.length); return [["वह कहता है", M.SAYS[t.k].said], ["यह दिखाता है", M.SAYS[t.k].shows]]; } },
  pavement: { text: "पटरी: जहाँ वक्ता खड़े हैं, ऊपर देखते हुए।", facts: () => [['speaker', "“We people on the pavement”"]] },
  town: { text: "नगर: कविता का “we.” कोरी के बारे में हर ब्योरा उनका है।", facts: () => [['they', "काम किया, प्रतीक्षा की, बिना रहे"]] },
  pedestal: { text: "अपेक्षा: कोरी के नगर-वर्णन से पंक्ति-दर-पंक्ति बनी, और अंतिम पंक्ति से ख़ाली खड़ी छोड़ दी गई।", facts: () => M.CORY.map((c, i) => [`block ${i + 1}`, c.words]) },
  cory: { text: "रिचर्ड कोरी, केवल बाहर से देखा गया।", facts: () => [["अंतिम पंक्ति", "“Went home and put a bullet through his head.”"]] },
  gaze: { text: "नगर की दृष्टि: उनका दृष्टिकोण ही एकमात्र है जो कविता देती है।", facts: () => [] },
  cmpfloor: { text: "A Christmas Carol के एक वाक्य में दो तुलनाएँ।", facts: () => M.COMPARE.map(c => [c.from, c.words]) },
  flint: { text: "चकमक: कठोर और तीखा, और वह पत्थर जो इस्पात से आग देता है। तुलना में एक संकेत है कि स्क्रूज क्या बन सकता था।", facts: () => [['traits', M.COMPARE[0].traits.join(', ')]] },
  oyster: { text: "एक सीप: अपने खोल में बंद। बंद होना ख़ाली होना नहीं है।", facts: () => [['traits', M.COMPARE[1].traits.join(', ')]] },
  scrooge2: { text: "स्क्रूज, तुलना किया गया पात्र: तुलनाएँ उस पर कथावाचक का दृष्टिकोण हैं।", facts: () => [] },
  traits: { text: "वे गुण जो हर तुलना स्क्रूज तक ले जाती है।", facts: () => M.COMPARE.map(c => [c.from, c.traits.join(', ')]) },
  chapel: { text: "अकेला प्रार्थना करता राजा, नाटक का वह एकमात्र क्षण जब हैमलेट उसे बिना सुरक्षा के मार सकता था।", facts: () => [['scene', "Act 3, Scene 3"]] },
  claudius: { text: "क्लॉडियस, घुटनों के बल। हैमलेट के जाने के बाद वह उठता है: “My words fly up, my thoughts remain below. / Words without thoughts never to heaven go.”", facts: () => [["क्या सच में प्रार्थना?", 'no']] },
  hamlet: { text: "हैमलेट: उसके पास मौका है और वह उसे नहीं लेता। उसका बताया उद्देश्य और पाठकों द्वारा अनुमानित उद्देश्य अलग हो सकते हैं।", facts: s => [['now', M.motiveStep(M.U(s, 'motive')) || '…']] },
  sword: { text: "तलवार: उठी हुई (“And now I’ll do’t”), फिर नीचे (“Up, sword”)।", facts: () => [['used', "यहाँ नहीं"]] },
  paths: { text: "दो मार्ग: अभी कर्म करें, या प्रतीक्षा। निष्क्रियता एक चुनाव है, और उद्देश्य का प्रमाण।", facts: () => [['taken', 'wait'], ["बताया गया कारण", "उसे नरक में भेजना, स्वर्ग में नहीं"]] },
  scroogeArc: { text: "स्क्रूज: एक गतिशील पात्र। ऊँचाइयाँ उसकी उदारता की एक व्याख्या हैं, Stave-दर-Stave, आकृति के लिए खींची गई।", facts: s => { const x = M.arcX(M.U(s, 'arc')); return [['stave', `${Math.min(Math.floor(x), M.STAVES)}`], ['first', "“kept the coal-box”"], ['last', "“Make up the fires”"]]; } },
  fredArc: { text: "फ़्रेड: एक स्थिर पात्र, अपनी पहली पंक्ति से अंतिम तक प्रसन्न।", facts: () => [["पहली पंक्ति", "“A merry Christmas, uncle!”"]] },
  room3: { text: "लुइज़ा मैलार्ड का कमरा, उसकी खुली खिड़की और उसकी ओर मुँह किए आरामकुर्सी के साथ।", facts: () => [['outside', "trees “all aquiver with the new spring life”"]] },
  louise: { text: "लुइज़ा मैलार्ड: वह भीतर क्या महसूस करती है, एक स्वयं जो “would live for herself.”", facts: s => [['now', M.hourStep(M.U(s, 'shell')).step]] },
  circ: { text: "उसकी परिस्थितियाँ, बाहरी बदलाव: पत्नी, फिर विधवा, फिर पत्नी।", facts: s => [['now', M.hourStep(M.U(s, 'shell')).outer || '—']] },
  spring: { text: "खिड़की से: “the delicious breath of rain,” गौरैयाँ, “patches of blue sky.” परिवेश भीतरी बदलाव को अंदर लाता है।", facts: () => [] },
  news: { text: "ख़बर: ब्रेंटली मैलार्ड का नाम “leading the list of ‘killed.’” में।", facts: () => [["लाने वाले", "उसकी बहन जोसफ़ीन, और रिचर्ड्स"]] },
  brently: { text: "ब्रेंटली मैलार्ड, जो “had been far from the scene of the accident, and did not even know there had been one.”", facts: () => [["अंत", "“the joy that kills”"]] },
  quest: { text: "“Araby” में लड़के की खोज: वह उसे कितनी उज्ज्वल दिखती है, आकृति के लिए खींची गई एक व्याख्या। वह चढ़ती है, फिर एक वाक्य में गिर जाती है।", facts: s => { const t = M.arabyT(M.U(s, 'epiphany')); return [['now', t >= M.EPIPHANY_T ? "epiphany के बाद" : 'before']]; } },
  gradual: { text: "विरोध के लिए: क्रमिक बदलाव कैसा दिखेगा। Epiphany एक गिरावट है, ढलान नहीं।", facts: () => [] },
  lamp: { text: "हॉल की बत्ती: “I heard a voice call from one end of the gallery that the light was out.”", facts: () => [['then', "epiphany"]] },
  woods: { text: "“A White Heron” के जंगल: सिल्विया का घर और बगुले का।", facts: () => [['source', "ज्यूइट (1886)"]] },
  sylvia: { text: "सिल्विया, नायक: नौ साल की, जंगल में रची-बसी, और दो निष्ठाओं के बीच फँसी।", facts: () => [["उसका चुनाव", 'silence']] },
  other: { text: "प्रतिनायक के रूप में एक और पात्र: युवा शिकारी, दयालु और आकर्षक, जो अपने संग्रह के लिए बगुला चाहता है।", facts: () => [["वह प्रस्ताव देता है", "“ten dollars”"]] },
  group: { text: "प्रतिनायक के रूप में एक समूह: “the great world,” जो पहली बार उसकी ओर हाथ बढ़ाती है।", facts: () => [['note', 'a group or force can function as a character']] },
  nature: { text: "प्रतिनायक के रूप में प्रकृति: एक तूफ़ान, समुद्र, ठंड। इस कहानी में प्रकृति सिल्विया की सहयोगी है; अन्यत्र वह विरोधी है।", facts: () => [] },
  self: { text: "प्रतिनायक के रूप में स्वयं: भीतरी संघर्ष। उसे ख़ुश करने की सिल्विया की इच्छा बनाम बगुले के प्रति उसकी निष्ठा।", facts: () => [["उसके शब्द", "“No, she must keep silence!”"]] },
  opposition: { text: "विरोध: वह शक्ति जो नायक के विरुद्ध दबाव डालती है, उस प्रतिनायक की जिस भी तरह से मोड़ दिखाता है।", facts: s => { const t = M.turn(s, 'opponents', M.OPPOSE.length); return [['now', M.OPPOSE[t.k].name], ['here', M.OPPOSE[t.k].ex]]; } },
  balance: { text: "तराज़ू में उसके मूल्य: शिकारी की क़ीमत बनाम बगुले का जीवन। पात्रों के बीच संघर्ष अलग मूल्य-प्रणालियों से उठता है।", facts: () => [['his', M.VALUES.hunter], ['hers', M.VALUES.sylvia]] },
  court2: { text: "एल्सिनोर: दो बेटे, दो मृत पिता, एक नाटक।", facts: () => [['source', "Hamlet (c. 1600)"]] },
  hamletF: { text: "हैमलेट: वह पात्र जिसे foil प्रकाशित करता है। उसका चिंतन लेर्टीज़ की तेज़ी के विरोध में दिखता है।", facts: () => [["इससे उत्तर देता है", M.FOILS.hamlet.trait]] },
  laertes: { text: "लेर्टीज़, foil: वही अन्याय, हिचक बिल्कुल नहीं।", facts: () => [["इससे उत्तर देता है", M.FOILS.laertes.trait], ['says', M.FOILS.laertes.words]] },
  mirror: { text: "विरोधाभास: कारण में समान, उत्तर में विपरीत। हैमलेट: “by the image of my cause I see / The portraiture of his.”", facts: () => [['shared', M.SHARED.join('; ')]] },
  sharedc: { text: "उनमें क्या साझा है: foil को अपना अंतर दिखने से पहले समानता चाहिए।", facts: () => M.SHARED.map(t => ['both', t]) },
  bars: { text: "हर एक अन्याय का उत्तर कैसे देता है: कर्म करने की गति और चिंतन, पट्टियों के रूप में। एक व्याख्या, माप नहीं।", facts: () => [["लेर्टीज़", M.FOILS.laertes.trait], ["हैमलेट", M.FOILS.hamlet.trait]] },
  quay: { text: "North Wall का घाट, डबलिन: स्टेशन “full of soldiers with brown baggages.”", facts: () => [["के लिए रवाना", "Buenos Ayres"]] },
  railing: { text: "लोहे की रेलिंग: जो वह फ़्रैंक के हाथ की जगह पकड़े है।", facts: () => [["उसका कर्म", "“Her hands clutched the iron in frenzy.”"]] },
  ship: { text: "वह जहाज़, “with illumined portholes,” जो उसके बिना रवाना होता है।", facts: () => [["उसकी सीटी", "“long mournful”"]] },
  eveline: { text: "एवलिन: वह जो करती है, बनाम जो सोचती है।", facts: s => [['now', M.tornU(M.U(s, 'torn')).grip > 0.5 ? "रेलिंग पकड़े है" : "पलायन के बारे में सोचती है"]] },
  frank: { text: "फ़्रैंक, एक नाविक, जिसके पास Buenos Ayres में “had a home waiting for her” था।", facts: () => [["वह कहता है", '“Come!”']] },
  thoughts: { text: "उसके निजी विचार: जाने का तर्क। वे जहाज़ तक जाते हैं; वह नहीं।", facts: () => M.THOUGHTS.map(t => ["वह सोचती है", t]) },
  jardins: { text: "रविवार को Jardins Publiques: बैंड, बेंचें, भीड़।", facts: () => [['source', "Mansfield, “Miss Brill” (1920)"]] },
  company: { text: "मंडली: वह समूह जिसका मिस ब्रिल स्वयं को हिस्सा समझती है। जब वह जाती है, वह उसके बिना बंद हो जाती है।", facts: s => [['now', M.ringStep(M.U(s, 'ring')).step]] },
  brill: { text: "मिस ब्रिल, जो अंग्रेज़ी पढ़ाती है और एक अपाहिज को अख़बार पढ़कर सुनाती है, और मानती है कि रविवार के प्रदर्शन में उसका “a part” है।", facts: () => [["जिन्हें उसने परखा", "“odd, silent, nearly all old”"]] },
  couple: { text: "लड़का और लड़की: उसके लिए, “the hero and heroine, of course.” उनके लिए, वह रास्ते में है।", facts: () => [["उसके लिए उनका शब्द", "“that stupid old thing”"]] },
  remark: { text: "वह टिप्पणी जो उसे बाहर करती है, और वह उपमा जो उसके फर का मज़ाक उड़ाती है: “exactly like a fried whiting.”", facts: () => [] },
  room2: { text: "उसका कमरा, “like a cupboard”: वह उसका अपना शब्द जहाँ से बूढ़े लोग आए लगते थे।", facts: () => [['she', "sat there for a long time"]] },
  furbox: { text: "वह डिब्बा जिससे फर निकला था। वह फर को “without looking” रख देती है, और डिब्बे से रोना सुनती है।", facts: s => [['now', M.ringStep(M.U(s, 'ring')).step]] },
  passage2: { text: "“Miss Brill” का अंतिम अनुच्छेद, हर पंक्ति के लिए एक पट्टी; चिह्नित पंक्तियाँ प्रमाण हैं।", facts: () => M.CLAIM_EV.map(w => ['detail', `“${w}”`]) },
  essay: { text: "प्रमाण और commentary: हर ब्योरा, चुना और समझाया हुआ। Rubric की सबसे बड़ी पंक्ति।", facts: () => [['points', `${R[1].pts} of ${E.points}`]] },
  thesis: { text: "Thesis: एक बचाव-योग्य व्याख्या जिसका प्रमाण समर्थन करता है।", facts: () => [['points', `${R[0].pts}`], ['here', "उसका अपनेपन का सपना टूटता है, और वह चोट छिपा लेती है"]] },
  soph: { text: "Sophistication: जटिलता, बनी रहने वाली। यहाँ, वह विडंबना कि उसे उसी तरह परखा जाता है जैसे उसने दूसरों को परखा।", facts: () => [['points', `${R[2].pts}`]] },
};
