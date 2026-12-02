// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every passage and number comes from model.js; every quotation is the author's own words.
import * as M from './model.js';
import { ST } from './world.js';

// a passage set off on the page: a poem as numbered lines (a stanza starts with a gap), prose as a block quotation
const SRC = s => `<p style="font: 12px var(--mono); color: var(--muted)">${s}</p>`;
const poem = (p, from = 0, to = p.lines.length) => `<ol class="passage" start="${from + 1}" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${p.lines.slice(from, to).map((l, k) => `<li${p.stanza && k && (from + k) % p.stanza === 0 ? ' style="margin-top: .9em"' : ''}>${l}</li>`).join('')}</ol>${SRC(p.src)}`;
const prose = p => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${p.paras.map(t => `<p>${t}</p>`).join('')}</blockquote>${SRC(p.src)}`;
const mode = k => M.MODES.find(m => m.key === k);
const dk = k => M.DUKE.find(d => d.key === k);
const AG = k => M.AGITATION.find(a => a.key === k).n;

export const PAGES = [
  {
    kicker: "अध्याय 4", title: "कथन", sub: "कथावाचक, वक्ता, दृष्टिकोण और स्वर",
    body: `
      <p class="lede">Every story reaches you through someone. Who that someone is, where they stand and how they feel about what they tell decide what you see, what you never see, and how you are meant to take it.</p>
      <p>The figure shows the idea the whole chapter rests on. The pawns on the disc are the characters; the red pawn is the narrator. The red cone is the <b>point of view</b>: where the story is told from, and what can be seen from there. The glassy red shells are windows into minds: whose thoughts the narrator can report. Watch it move through the four positions a narrator can take: inside the story as a character (first person), outside as an observer who sees but cannot read minds, riding with one character, and above everything.</p>
      <p>The CED puts it in one sentence: a narrator’s or speaker’s perspective controls the details and emphases that affect how readers experience and interpret a text. This chapter takes that apart: who the teller is, what their point of view lets them know, the details, diction and syntax that show their attitude, which is <b>tone</b>, and whether you should believe them.</p>
      <p>On the multiple-choice section this is the heaviest skill: questions about the narrator or speaker are 21–26% of the score, more than any other category. The most common stem in the whole exam is a version of “The speaker’s attitude toward … is best described as.” Every prose and poetry essay also asks you to explain how a writer uses narration, so the sentences this chapter builds are sentences you will write.</p>`,
    cam: { target: [ST.cones, 2.6, 0], az: -14, el: 16, dist: 40 }, lit: 'narrator', look: {}, scene: 'cones',
    fig: "जहाँ से कहानी सुनाई जाती है",
  },
  {
    kicker: "4.A", title: "कथावाचक लेखक नहीं होता", sub: "कहानी कौन सुनाता है, और किसे",
    body: `
      <p class="lede">A <b>narrator</b> is the voice that tells a story; a <b>speaker</b> is the voice of a poem. Neither is necessarily the author. The author makes the narrator, the way a playwright makes a character.</p>
      ${prose(M.POE)}
      <p>Poe was a writer and editor; the narrator of “The Tell-Tale Heart” is a man who has killed an old neighbor because of his “Evil Eye.” Poe built this voice so that it would give itself away: the narrator insists on his calm in a sentence full of dashes and exclamations. If you read the narrator as Poe, you miss the whole point.</p>
      <p>A narrator also sets up a relationship between the text and its reader. This one speaks to a “you” who already thinks he is mad: “why will you say that I am mad?” He is arguing a case, and you are cast as the doubter. In the figure, Poe (grey) writes the page and stays behind it; the words that travel come from the narrator (red) to the listener (blue).</p>
      <p><b>On the exam.</b> Stems ask “The narrator can best be described as,” “The narrator addresses,” or “The ‘you’ in line … most likely refers to.” Answer from the text, not from the author’s life. Trap answers treat the narrator’s claims as facts (“a calm man explaining his actions”).</p>
      <p><b>In an essay</b>, name the teller as a teller: “Poe’s narrator protests his sanity in a voice whose broken syntax argues the opposite,” never “Poe says he is not mad.”</p>`,
    cam: { target: [ST.voice, 2.2, 0], az: -10, el: 14, dist: 48 }, lit: 'teller', look: {}, scene: 'voice',
    fig: "लेखक, कथावाचक, श्रोता",
  },
  {
    kicker: "4.A", title: "कविता का वक्ता", sub: "कवि द्वारा गढ़ी गई एक आवाज़",
    body: `
      <p class="lede">कविता का “I” एक <b>वक्ता (speaker)</b> है, कवि की गढ़ी हुई आवाज़, जो अक्सर ऐसा व्यक्ति होता है जो कवि खुद नहीं है। इसे “the speaker” कहना आपकी पढ़त को ईमानदार रखता है।</p>
      ${poem(M.HARDY_MAN)}
      <p>कविता उद्धरण-चिह्नों में है: कोई बोल रहा है। उपन्यासकार और कवि Hardy ये शब्द युद्ध से लौटे एक मेहनतकश आदमी को देते हैं, जो उस दुश्मन सैनिक के बारे में बताता है जिसे उसने गोली मारी। तीसरा छंद ज़ोर से पढ़िए और आप उसे अटकते हुए सुनेंगे: “because—/Because he was my foe,/Just so: my foe of course he was;/That’s clear enough; although.” दोहराव और डैश एक ऐसा मन हैं जो अपने ही कारण पर यक़ीन नहीं कर पा रहा। आकृति में पढ़ने वाली आँख हर पंक्ति पर एक ठहराव लेती है और हर डैश पर एक और; वह ठीक उसी छंद में धीमी पड़ जाती है (नीला)।</p>
      <p>कुछ वक्ता कभी कवि हो ही नहीं सकते। Dickinson की वक्ता अपनी ही मृत्यु के बाद बोलती है:</p>
      ${poem(M.FLY)}
      <p><b>वक्ता का वर्णन कीजिए</b> उसी से जो कविता आपको देती है: वे कौन हैं (एक सैनिक, एक ड्यूक, मृतक), कहाँ हैं (एक सराय, एक दीर्घा, एक मृत्युशय्या), किससे बोल रहे हैं, और क्या चाहते हैं। फिर उनका रवैया: Hardy का वक्ता बेचैन और उलझन में है, “quaint and curious war is!”, गर्व में नहीं।</p>
      <p><b>परीक्षा में।</b> “The speaker is best described as,” “The speaker’s repetition of ‘my foe’ in lines 10–11 suggests.” जाल: वह विकल्प जो बताए गए कारण को ज्यों-का-त्यों मान लेता है (“confident that he acted rightly”)।</p>`,
    cam: { target: [ST.speaker, 3.4, 0], az: -8, el: 10, dist: 40 }, lit: 'speaker', look: {}, scene: 'speaker',
    fig: "कवि द्वारा गढ़ी गई एक आवाज़",
  },
  {
    kicker: "4.A", title: "नज़रिया (perspective) और दृष्टिकोण (point of view)", sub: "कोई चीज़ कैसे देखता है, और कहानी कहाँ से कही जाती है",
    body: `
      <p class="lede">Two words the exam keeps apart. <b>Point of view</b> is the position from which a narrator relates events: first person, third person. <b>Perspective</b> is how a narrator, character or speaker sees their circumstances: their feelings, values and blind spots.</p>
      ${prose(M.EVELINE)}
      <p>The point of view is third person: “She sat at the window.” But the perspective is Eveline’s. The evening does not simply fall; it “invade[s]” the avenue, as if her small world were under siege. The smell is “dusty cretonne,” a detail only someone inside the room, inside her weariness, would notice. “She was tired” is her state, given from within. A third-person narrator here rides with one character and takes on her way of seeing.</p>
      <p>The figure holds that position: the narrator floats just behind one character (lit), its cone looking where she looks, with a window into her head and no one else’s.</p>
      <p><b>Why it matters.</b> Point of view is a fact you identify; perspective is what you interpret. Most exam questions are about perspective: “The details in lines 1–3 primarily convey Eveline’s,” “The word ‘invade’ suggests.” The trap answer confuses them, reading a third-person narrator as neutral just because it says “she.”</p>
      <p><b>In an essay:</b> “Although Joyce narrates in the third person, the diction of the opening (‘invade,’ ‘dusty cretonne’) belongs to Eveline, so the reader feels her home closing in before she says a word about leaving it.”</p>`,
    cam: { target: [ST.cones + 0.8, 2.2, 0.4], az: -24, el: 20, dist: 42 }, lit: 'minds', look: { lim: 1 }, scene: 'cones',
    fig: "एक मन खुला",
  },
  {
    kicker: "4.B", title: "उत्तम पुरुष: कहानी के भीतर से", sub: "कहानी में शामिल कथावाचक क्या जान सकता है और क्या नहीं",
    body: `
      <p class="lede">A <b>first-person narrator</b> is involved in the narrative: a character who says “I.” Their relationship to the events and the other characters shapes everything they report.</p>
      ${prose(M.BARTLEBY)}
      <p>Melville’s narrator, an elderly Wall Street lawyer, tells us the limit of his own point of view: “What my own astonished eyes saw of Bartleby, <i>that</i> is all I know of him.” He cannot enter Bartleby’s mind; he can only watch his clerk, guess, and be baffled. That limit is the story: Bartleby stays a mystery because the only person who could tell us about him does not understand him.</p>
      <p>And the narrator is a character with a stake. He is Bartleby’s employer; he worries about his reputation, his business and his conscience. When he tells us that “All who know me, consider me an eminently <i>safe</i> man,” notice how much of the story is about how he looks, and ask what his role makes him notice and excuse.</p>
      <p>In the figure the red narrator stands among the characters. Its cone points forward only; the characters outside it go grey, because a first-person narrator cannot report what it did not see. Only one mind is open: its own.</p>
      <p><b>On the exam:</b> “The narrator’s comment in the last sentence emphasizes,” “The narrator’s attitude toward Bartleby is one of.” Wrong answers give the narrator knowledge he lacks (“reveals Bartleby’s motives”).</p>`,
    cam: { target: [ST.cones, 1.4, 0.4], az: -30, el: 26, dist: 49 }, lit: 'cone', look: { fp: 1 }, scene: 'cones',
    fig: "कहानी के भीतर",
  },
  {
    kicker: "4.B", title: "अन्य पुरुष: पर्यवेक्षक से सर्वज्ञ तक", sub: "कहानी के बाहर, कम या ज़्यादा पहुँच के साथ",
    body: `
      <p class="lede">A <b>third-person narrator</b> is an outside observer. How much it knows ranges from what a camera could record to everything, including what no character knows.</p>
      <p>The same moment, told three ways (written for Atlas):</p>
      <table class="data"><tr><th>${M.THREE_WAYS[0].name}</th><td>${M.THREE_WAYS[0].text}</td></tr><tr><th>${M.THREE_WAYS[1].name}</th><td>${M.THREE_WAYS[1].text}</td></tr><tr><th>${M.THREE_WAYS[2].name}</th><td>${M.THREE_WAYS[2].text}</td></tr></table>
      <ul>
        <li><b>${mode('obs').name}</b>: ${mode('obs').knows}. We must infer the feeling from the gesture (the letter face down, the open door).</li>
        <li><b>${mode('lim').name}</b>: ${mode('lim').knows}. We learn she knows every word, and what she regrets.</li>
        <li><b>${mode('omni').name}</b>: ${mode('omni').knows}. The narrator knows things the woman does not, and the future.</li>
      </ul>
      <p>George Eliot’s narrator in <i>Middlemarch</i> is omniscient and says so by knowing Dorothea better than she knows herself, down to how her life will go:</p>
      ${prose(M.MIDDLEMARCH)}
      <p>Because such a narrator stands outside, its perspective need not be shaken by what happens: it can be calm, wry or judging where the characters are in turmoil. That steadiness is itself a tone to describe.</p>
      <p>The figure runs the range: the cone from the side with no minds open, then riding one character, then from above with every mind open. <b>On the exam</b>, “The narrator’s comment ‘likely to seek martyrdom’ primarily serves to” wants the function of omniscience: foreshadowing and judging, giving the reader a knowledge the character lacks.</p>`,
    cam: { target: [ST.cones - 0.8, 3.4, 0], az: -14, el: 18, dist: 50 }, lit: 'cone', look: { third: 1 }, scene: 'cones',
    fig: "जानकारी एक दायरे के रूप में",
  },
  {
    kicker: "4.A", title: "वह कथावाचक जो आपसे बात करता है", sub: "घटनाओं को याद करना, या उन्हें घटते हुए सुनाना",
    body: `
      <p class="lede">A narrator can be a character who turns and addresses the reader directly, and who either recalls events long past or describes them as they happen.</p>
      ${prose(M.JANE)}
      <p>The novel’s last chapter opens with the most famous address to the reader in English fiction. Jane is telling her life from ten years after her marriage; she knows how everything ended while the girl in the earlier chapters did not. Her address makes the reader a confidant, someone she owes the outcome to, and its blunt word order (“Reader, I married him,” not “he married me”) makes her the one who acts.</p>
      <ul>
        <li><b>Recalling</b>: the narrating “I” is older than the experiencing “I” (Jane, the narrator of “Araby,” Nick Carraway). Look for hindsight: judgment, foreshadowing, “I did not know then.”</li>
        <li><b>As it happens</b>: diaries, letters, present-tense narration. The narrator knows no more than the moment (the narrator of “The Yellow Wall-Paper” writes in a journal, and her account changes from entry to entry).</li>
      </ul>
      <p>In the figure the narrator stands far down the track from the event, and the reader is brought in to be spoken to.</p>
      <p><b>On the exam:</b> “The narrator’s direct address to the reader has the effect of” (intimacy, confession, a claim on our trust). <b>In an essay:</b> “By turning to the reader, Jane claims the authority of a woman who has lived to tell the ending, and asks us to judge her choice as she judges it.”</p>`,
    cam: { target: [ST.distance + 1.2, 1.4, 1.2], az: -4, el: 30, dist: 54 }, lit: 'reader', look: { reader: 1 }, scene: 'distance',
    fig: "पाठक से बात करना",
  },
  {
    kicker: "4.B", title: "वर्णन की दूरी (narrative distance)", sub: "कथावाचक घटनाओं से कितनी दूर खड़ा है",
    body: `
      <p class="lede"><b>Narrative distance</b> is how far the narrator is from the events or characters: in physical distance, in time, in relationship, or in emotional investment.</p>
      ${prose(M.GATSBY)}
      <p>Nick Carraway opens at a distance in time: “my younger and more vulnerable years,” advice he has been “turning over in my mind ever since.” He tells the story from after it ended, and from outside the wealth he describes. That distance lets him judge, and it also lets him claim to “reserve all judgements,” a claim the novel will test.</p>
      ${prose(M.ARABY)}
      <p>The man telling “Araby” is years older than the boy who lay on the parlour floor watching a girl’s door. The boy felt a summons; the man calls it “my foolish blood.” One adjective measures the distance between them.</p>
      <p>In the figure the slider pulls the narrator (red) away from the event and the younger self (blue). Close up, every small detail is there and no judgment; far away, the details thin and a judgment appears that only distance allows.</p>
      <p><b>Reading for distance:</b> tense (“I had been,” “ever since”), judgment words (“foolish,” “vain”), what is remembered vividly and what blurs. <b>On the exam:</b> “The phrase ‘my foolish blood’ primarily reveals” (the older narrator’s ironic view of his younger self). The trap: assigning the man’s judgment to the boy.</p>`,
    cam: { target: [ST.distance + 1.2, 1.4, 0.6], az: -4, el: 30, dist: 52 }, lit: 'teller2', look: {}, scene: 'distance',
    fig: "समय में दूर खींचा गया",
  },
  {
    kicker: "4.B", title: "चेतना-प्रवाह (stream of consciousness) और मुक्त अप्रत्यक्ष शैली (free indirect style)", sub: "वर्णन जो किसी पात्र के मन में उतर जाता है",
    body: `
      <p class="lede"><b>Stream of consciousness</b> is narration that relates a character’s thoughts as a continuous flow of thought and feeling, jumping by association rather than by logic.</p>
      ${prose(M.DALLOWAY)}
      <p>One plain sentence of report, “Mrs. Dalloway said she would buy the flowers herself,” then the narration slips into Clarissa’s mind. “What a lark! What a plunge!” is her exclamation, not the narrator’s; the squeak of the hinges “which she could hear now” pulls her back to a morning at Bourton when she was eighteen, and a few sentences later to Peter Walsh. The narrator is still there in “thought Clarissa Dalloway,” but almost out of sight.</p>
      <p>In the figure the thought (blue) runs on in one continuous tube, out to memories and back; the narrator’s tag (red) joins it once and lets it go.</p>
      <p>A close relative is <b>free indirect style</b>: third-person, past-tense narration that takes on a character’s own words and feeling. Austen uses it after Emma has humiliated Miss Bates:</p>
      ${prose(M.EMMA)}
      <p>The grammar is the narrator’s (“she,” past tense); the exclamation is Emma’s. You can tell because the narrator does not exclaim: the feeling has entered the sentence.</p>
      <p><b>On the exam:</b> “The shift in lines … from the report of Clarissa’s errand to her memories of Bourton primarily serves to” (show how her mind moves by association; join past and present). A trap reads the exclamations as the narrator’s judgment.</p>`,
    cam: { target: [ST.stream - 0.4, 3, 0], az: -6, el: 10, dist: 46 }, lit: 'stream', look: {}, scene: 'stream',
    fig: "विचार जो बहता चला जाता है",
  },
  {
    kicker: "4.C", title: "स्वर (tone): कहने के ढंग में छिपा रवैया", sub: "नज़रिया, जिसे सुना जा सकता है",
    body: `
      <p class="lede"><b>Tone</b> is the attitude of a narrator, character or speaker toward an idea, a character or a situation. It grows out of who they are: their background and perspective shape it.</p>
      ${prose(M.PRIDE)}
      <p>The first sentence sounds solemn: “a truth universally acknowledged,” the language of philosophy. Then the truth turns out to be gossip. It is not the rich man who is “in want of a wife”; it is the neighbours who want him for a daughter, and the second sentence says so by calling him “the rightful property” of their families. The gap between the grand claim and the small truth is <b>irony</b>, and the narrator’s attitude toward the families is amused, gently mocking.</p>
      <p>In the figure each marked word travels from the passage to the dial and moves the needle: solemn surface, then amusement, then irony. A tone is not a guess about mood; it is read off words like these.</p>
      <p>The tone a narrator takes shapes how readers judge the ideas connected to it: after this opening, no one in the book can talk about marriage and money without the reader smiling.</p>
      <p><b>On the exam</b>, the most common stem: “The narrator’s attitude toward … is best described as.” Two-word answers (“wry amusement,” “detached curiosity,” “bitter resentment”) must fit every marked word. Traps: an answer of the right kind but the wrong strength (“contempt” for gentle irony), the reverse (“sincere approval”), or the attitude of a character instead of the narrator. Tone words worth owning: wry, sardonic, earnest, reverent, detached, wistful, bitter, indignant, ambivalent, sympathetic, condescending.</p>`,
    cam: { target: [ST.dial + 0.3, 2.2, 0], az: -6, el: 10, dist: 44 }, lit: 'dial', look: {}, scene: 'dial',
    fig: "स्वर, शब्दों से पढ़ा गया",
  },
  {
    kicker: "4.C", title: "शब्द-चयन (diction): पक्ष लेने वाले शब्द", sub: "विशेषण और क्रियाविशेषण एक नज़रिया ढोते हैं",
    body: `
      <p class="lede">Descriptive words, adjectives and adverbs above all, do more than say what a thing is like. They convey the perspective of whoever chooses them.</p>
      ${prose(M.GILMAN)}
      ${prose(M.GILMAN_PLAIN)}
      <p>The two describe the same wall. The plain version reports a color. Gilman’s narrator, kept in an upstairs room by her physician husband as a rest cure, piles up judgments: the color is “repellant, almost revolting,” “smouldering,” “unclean,” “sickly.” “Smouldering” makes it alive and dangerous; “unclean” makes it a moral stain. The wallpaper has become the enemy, and her diction is the first sign of how her confinement is working on her mind.</p>
      <p>In the figure both walls are the same block. On the left the narrator’s words (red) stack up on it one by one; on the right two plain words (blue). The thing does not change; the perspective does.</p>
      <p><b>How to read diction:</b> mark the adjectives and adverbs; ask what each one adds besides description (a judgment? a fear?), then what they share. Here they share disgust and dread.</p>
      <p><b>On the exam:</b> “The words ‘smouldering’ and ‘unclean’ (line 1) chiefly convey the narrator’s,” or “In context, ‘lurid’ most nearly suggests.” <b>In an essay:</b> “Gilman’s narrator describes the paper in the diction of contamination, ‘unclean,’ ‘sickly,’ so that a room meant to cure her reads as the source of her illness.”</p>`,
    cam: { target: [ST.diction - 0.4, 2.2, 0], az: -8, el: 14, dist: 41 }, lit: 'gwall', look: {}, scene: 'diction',
    fig: "एक ही दीवार, दो नज़रिए",
  },
  {
    kicker: "4.C", title: "झुका हुआ वाक्य-विन्यास (syntax)", sub: "शब्दों का क्रम और वाक्य की बनावट स्वर (tone) कैसे बताती है",
    body: `
      <p class="lede">The arrangement of phrases and clauses in a sentence can emphasize details or ideas and convey a narrator’s or speaker’s tone.</p>
      ${prose(M.BLEAK)}
      <p>Dickens opens <i>Bleak House</i> with ${M.SENTENCES} sentences built of ${M.CLAUSES.length} clauses, and the word “fog” ${M.FOG_ALL} times; ${M.FOG_OPEN} of the clauses begin with it. Not one sentence has a main verb. “Fog everywhere.” is a fragment, and so is each sentence after it. The syntax does what the fog does: it spreads, clause after clause, and nothing in it acts. The repetition at the start of each clause (anaphora) makes the fog the subject of everything.</p>
      <p>Then a parenthesis: “a great (and dirty) city.” The aside is the narrator’s opinion slipped into a description, a sardonic aside that tells you this narrator is no neutral reporter of London.</p>
      <p>In the figure each row is a sentence and each block a clause, as long as its words; “fog” is the red cap that opens clause after clause, and the aside (blue) stands up out of its sentence.</p>
      <p><b>What to look for in syntax:</b> fragments and very short sentences (emphasis, shock); long accumulating sentences (abundance, breathlessness); a periodic sentence that saves its key word for the end; repetition and parallel structure; interruptions: dashes, parentheses, asides.</p>
      <p><b>On the exam:</b> “The repetition of ‘fog’ throughout the paragraph primarily serves to,” “The parenthetical ‘(and dirty)’ reveals the narrator’s.” Don’t just name the device: say what it emphasizes and what attitude it shows.</p>`,
    cam: { target: [ST.syntax - 2.4, 2.2, 0], az: -6, el: 10, dist: 26 }, lit: 'fog', look: {}, scene: 'syntax',
    fig: "उपवाक्य के बाद उपवाक्य, कोहरा ही कोहरा",
  },
  {
    kicker: "4.C", title: "क्या बताया गया और क्या छोड़ दिया गया", sub: "ब्योरा, ज़ोर और चुप्पी",
    body: `
      <p class="lede">What a teller includes, and what they leave out, conveys their perspective. Their perspective decides which details appear and how many, and can reveal biases, motives and understandings.</p>
      ${poem(M.DUCHESS, 0, 13)}
      ${poem(M.DUCHESS, 42, 56)}
      <p>The Duke of Ferrara is showing a portrait of his late wife to the envoy of a count whose daughter he means to marry. Count his lines. He spends ${M.DUKE_LINES[1]} on ${dk('smiles').name}, the grievance he cannot let go: “She thanked men—good! but thanked / Somehow—I know not how—as if she ranked / My gift of a nine-hundred-years-old name / With anybody’s gift.” He spends ${M.DUKE_LINES[2]} line, three words of it, on what he did: “I gave commands; / Then all smiles stopped together.” He never says what the commands were.</p>
      <p>The silence is the most important thing in the poem, and the reader fills it. The proportions show the Duke’s perspective: pride and jealousy fill his speech; murder is a half-line. And he moves straight on to “the dowry” and a bronze sea-horse, as if a wife were another work in his collection.</p>
      <p>The figure lays the blocks beside the lines they span: the long block of smiles, the tiny red one of commands, and the ghost of what he leaves unsaid.</p>
      <p><b>On the exam:</b> “The Duke’s statement in lines 45–46 is best understood as,” “The details in lines 25–31 chiefly reveal.” <b>In an essay:</b> “Browning lets the Duke dwell for line after line on his wife’s smiles and pass over her death in three words, so that the poem’s proportion exposes what the Duke never admits.”</p>`,
    cam: { target: [ST.omit + 1.4, 4.6, 0], az: -6, el: 8, dist: 55 }, lit: 'topics', look: {}, scene: 'omit',
    fig: "वह अपनी पंक्तियाँ किस पर ख़र्च करता है",
  },
  {
    kicker: "4.D", title: "पूर्वाग्रह और विश्वसनीयता", sub: "कथावाचक पर भरोसा कब छोड़ें",
    body: `
      <p class="lede">You infer a narrator’s biases from the details they choose to include and omit. A narrator in whom you detect bias becomes less <b>reliable</b>, and that changes how you read every character’s motives, the narrator’s included.</p>
      ${prose(M.POE)}
      <p>The narrator claims he will tell the story “calmly,” and asks to be judged sane by his method. But count: one paragraph holds ${AG('dash')} dashes, ${AG('bang')} exclamations and ${AG('ask')} questions. He hears “many things in hell.” What he says (calm) and what his sentences show (agitation) pull apart, and the gap is where the reader stops believing him. His account of his motive is just as unstable: “Object there was none. Passion there was none. I loved the old man,” and then, “I think it was his eye!”</p>
      <p>In the figure the red marker stays at “calm,” where he says he is; the blue one climbs as each mark of agitation is counted from the text. The space between is the gap.</p>
      <p>Unreliability is not always madness. Nick Carraway says:</p>
      ${prose(M.NICK)}
      <p>A narrator who calls himself one of the few honest people he has ever known invites the reader to check.</p>
      <p><b>Kinds of unreliable narrator:</b> deceiving us (or themselves), too naive to understand what they report, too biased by self-interest or prejudice, too disturbed. <b>On the exam:</b> “The narrator’s insistence in lines … primarily serves to” (undermine his credibility). <b>In an essay:</b> “The more the narrator insists on his calm, the less we believe him: Poe makes the syntax testify against the speaker.”</p>`,
    cam: { target: [ST.gap + 0.8, 2.6, 0], az: -6, el: 10, dist: 44 }, lit: 'gapblock', look: {}, scene: 'gap',
    fig: "वह क्या कहता है, वह क्या दिखाता है",
  },
  {
    kicker: "4.D", title: "एक से ज़्यादा कहने वाले", sub: "कई और विरोधी दृष्टिकोण",
    body: `
      <p class="lede">Some narrators or speakers provide details others do not or cannot, and multiple tellers can contradict each other. Multiple, even contrasting, perspectives within one text add to its complexity.</p>
      ${poem(M.RUINED)}
      <p>Two women meet in Town. The friend from the country (${M.RUIN_COUNT.friend} lines) sees fine clothes, polished speech and soft hands, and envies them. ’Melia (${M.RUIN_COUNT.melia} lines) answers each time with the same word: she has been “ruined,” in Victorian terms a fallen woman, kept by men. Neither speaker is the poet, and neither has the whole truth. The friend misses what the finery costs; ’Melia’s cheerful refrains (“We never do work when we’re ruined”) are both a boast and a bitter joke on the society that calls her ruined and lets her live better than an honest farm girl.</p>
      <p>The poem’s irony lives in the meeting of the two perspectives. In the figure each line is marked by who speaks it, red for the friend, blue for ’Melia, and goes to its speaker in turn.</p>
      <p>In novels the same thing happens on a larger scale: <i>Wuthering Heights</i> reaches the reader through Lockwood, a visitor who misreads almost everything, and Nelly Dean, a servant with her own loyalties; <i>The Turn of the Screw</i> through the governess’s manuscript, which a frame narrator introduces.</p>
      <p><b>On the exam:</b> “The contrast between the two speakers primarily serves to,” “’Melia’s final reply (lines 23–24) suggests.” The trap answer takes one speaker’s view as the poem’s.</p>`,
    cam: { target: [ST.voices, 3.6, 0], az: -6, el: 10, dist: 48 }, lit: 'ruined', look: {}, scene: 'voices',
    fig: "दो वक्ता, एक शब्द",
  },
  {
    kicker: "4.C", title: "बदलता हुआ कथावाचक", sub: "दृष्टिकोण में बदलाव, व्यंग्य और जटिलता",
    body: `
      <p class="lede">A narrator or speaker may change over a text as a result of actions and interactions. Changes and inconsistencies in their perspective can create irony or deepen a text’s complexity.</p>
      <p>“Araby” is told by a man remembering a boy in love with a friend’s sister, who promises to bring her a gift from a bazaar. For most of the story the boy’s enchantment fills the telling: “my body was like a harp and her words and gestures were like fingers running upon the wires.” But the older narrator is there all along, calling it “my foolish blood.” That double perspective is the story’s irony: we hear the boy’s rapture and the man’s judgment of it at once.</p>
      <p>The boy arrives late, the bazaar is closing, a shop-girl flirts with two young men and barely serves him. And then he sees what the man has known all along:</p>
      ${prose(M.ARABY_END)}
      <p>In the figure (an illustration, not a measurement), the red curve is the boy’s enchantment as the story goes on; the blue line is the older narrator’s cooler view. The gap between them is the irony; at the last sentence the boy falls to meet the man. The change is the story’s ending.</p>
      <p><b>On the exam:</b> “The final sentence marks a shift from … to …,” “Compared with the narrator’s attitude in the opening paragraphs, his attitude at the end is.” Look for the turn (a “but,” a new tense, a new tone) and name both sides of it.</p>
      <p><b>In an essay</b>, a change in perspective is often the key to a defensible thesis about complexity: “Joyce lets an adult narrator retell his boyhood devotion in the language of romance, so that the final epiphany, ‘driven and derided by vanity,’ condemns the boy in the very terms the man has been using all along.”</p>`,
    cam: { target: [ST.shift - 0.8, 3.4, 0], az: -4, el: 6, dist: 35 }, lit: 'irony', look: {}, scene: 'shift',
    fig: "तब का लड़का, अब का आदमी",
  },
];

export const PLATES = {
  stage: { text: "कहानी की दुनिया: उसके लोग, जगहें और घटनाएँ, जिन्हें कथावाचक बताता है।", facts: () => [['characters', `${M.CAST}`]] },
  cast: { text: "पात्र। पाठक उनमें से कितनों से और कितना मिलता है, यह दृष्टिकोण (point of view) पर निर्भर करता है।", facts: () => [['characters', `${M.CAST}`], ["पहला", "वह जिसके साथ सीमित कथावाचक चलता है"]] },
  narrator: { text: "कथावाचक: कहने वाली आवाज़। वह कहानी के भीतर का कोई पात्र हो सकता है या बाहर का कोई पर्यवेक्षक।", facts: s => { const m = M.MODES.find(x => x.key === M.CYCLE_ALL[Math.floor(M.U(s, 'cones') * 4) % 4]); return [['now', m.name], ['who', m.who]]; } },
  cone: { text: "दृष्टिकोण (point of view): वह स्थिति जहाँ से कहानी कही जाती है, और इसलिए वहाँ से क्या दिख सकता है।", facts: s => { const m = M.MODES.find(x => x.key === M.CYCLE_ALL[Math.floor(M.U(s, 'cones') * 4) % 4]); return [['sees', m.sees]]; } },
  minds: { text: "मन की खिड़कियाँ: कथावाचक किसके विचार और भावनाएँ सीधे बता सकता है।", facts: () => M.MODES.map(m => [m.name, m.knows]) },
  page: { text: "लेखक का लिखा और कथावाचक का बोला पाठ: “The Tell-Tale Heart” का पहला अनुच्छेद।", facts: () => [['published', '1843'], ["यहाँ की पंक्तियाँ", `${M.wrap(M.POE.paras).length}`]] },
  author: { text: "लेखक: Edgar Allan Poe। उसने कथावाचक को गढ़ा और उसके शब्दों को इस तरह सजाया कि वे उसी को धोखा दें।", facts: () => [['not', "कथावाचक"]] },
  teller: { text: "कथावाचक: एक आदमी जिसने अपने पड़ोसी को मार डाला है और ज़ोर देता है कि वह समझदार है।", facts: () => [['to', "एक “you” जो उसे पागल समझता है"], ['claims', "“how calmly I can tell you”"]] },
  listener: { text: "श्रोता: वह “you” जिससे कथावाचक बहस करता है। पाठकों को शक करने वाले की भूमिका मिलती है।", facts: () => [["उसका सवाल", "“why will you say that I am mad?”"]] },
  poem: { text: "“The Man He Killed,” Thomas Hardy की: एक सैनिक के बोले पाँच छंद, उद्धरण-चिह्नों में।", facts: () => [['lines', `${M.HARDY_MAN.lines.length}`], ['dashes', `${M.HARDY_MAN.lines.reduce((a, l) => a + M.dashes(l), 0)}`]] },
  speaker: { text: "वक्ता: एक मेहनतकश आदमी जो “out of work” होकर भर्ती हुआ और अपने जैसे एक आदमी को गोली मार दी।", facts: () => [['attitude', "बेचैन, उलझन में: “quaint and curious war is!”"]] },
  poet: { text: "कवि: Thomas Hardy, जो आवाज़ ऐसे इंसान को देता है जो वह खुद नहीं है।", facts: () => [['dated', '1902']] },
  eye: { text: "पढ़ती आँख: हर पंक्ति पर एक ठहराव, हर डैश पर एक और। जहाँ वक्ता अटकता है वहाँ वह धीमी पड़ जाती है।", facts: s => { const a = M.manAt(M.U(s, 'speaker')); return [['line', `${a.i + 1}`], ['text', M.HARDY_MAN.lines[a.i]], ['beats', `${M.MAN_BEATS[a.i]}`]]; } },
  track: { text: "कथा-दूरी (narrative distance): घटनाओं से भौतिक, कालिक, संबंधगत या भावनात्मक दूरी।", facts: s => [['now', M.distName(M.distU(M.U(s, 'distance')))]] },
  event: { text: "घटना, और उसे जीता हुआ छोटा रूप। पास से, हर ब्योरा; दूर से, उसका आकार और एक फ़ैसला।", facts: s => [["दिखाए गए ब्योरे", `${Math.round(M.DETAILS * (1 - 0.85 * M.distU(M.U(s, 'distance'))))} of ${M.DETAILS}`]] },
  teller2: { text: "कथावाचक, जो घटना को कुछ दूरी से बताता है: जैसे वह घट रही हो, उसके तुरंत बाद, या बरसों बाद।", facts: () => M.DIST.map(d => [d.name, d.ex]) },
  reader: { text: "पाठक, जिससे सीधे बात की जाती है: “Reader, I married him.”", facts: () => [['source', M.JANE.src]] },
  clarissa: { text: "Clarissa Dalloway, जिसके मन के पीछे कथन जून की एक सुबह भर चलता है।", facts: () => [['novel', "Mrs. Dalloway (1925)"]] },
  stream: { text: "विचार की धारा: लगातार, साहचर्य से वर्तमान से स्मृति और फिर वापस चलती हुई।", facts: () => M.STREAM.map((p, i) => [`${i + 1}`, p.text]) },
  memories: { text: "वे स्मृतियाँ जिनकी ओर विचार खुद बह जाता है: अठारह की उम्र का Bourton, Peter Walsh की छेड़छाड़।", facts: () => [["Peter", "“I prefer men to cauliflowers”"]] },
  tag: { text: "कथावाचक का टैग, “thought Clarissa Dalloway”: वह एकमात्र जगह जहाँ कथावाचक खुद को दिखाता है।", facts: () => [['also', "मुक्त अप्रत्यक्ष शैली (free indirect style): कथावाचक का व्याकरण, पात्र के शब्द"]] },
  page2: { text: "Pride and Prejudice की शुरुआत: दो वाक्य, एक व्यंग्यभरा “सच”।", facts: () => [['published', '1813']] },
  dial: { text: "स्वर (tone): कथावाचक का रवैया, जो चिह्नित शब्दों से पढ़ा जाता है।", facts: s => [['now', M.dialName(M.dialAt(M.U(s, 'dial')))], ['scale', M.DIAL.join(' · ')]] },
  words: { text: "वे शब्द जो रवैये को ढोते हैं। हर एक सुई को खिसकाता है।", facts: () => M.TONE_WORDS.map(t => [`“${t.word}”`, t.why]) },
  gwall: { text: "Gilman की कथावाचक को दीवार जैसी दिखती है: हर विशेषण एक फ़ैसला जोड़ता है।", facts: () => [['words', M.DICTION.gilman.join(', ')]] },
  pwall: { text: "वही दीवार, सादे शब्दों में (Atlas के लिए लिखा गया)। वही चीज़, कोई नज़रिया नहीं।", facts: () => [['words', M.DICTION.plain.join(', ')]] },
  sentences: { text: "Bleak House का पहला अनुच्छेद: पंक्तियाँ वाक्य हैं, ब्लॉक उपवाक्य हैं, शब्दों के हिसाब से नापे गए।", facts: () => [['sentences', `${M.SENTENCES}`], ['clauses', `${M.CLAUSES.length}`], ["मुख्य क्रियाएँ", 'none']] },
  fog: { text: "उपवाक्य के बाद उपवाक्य के शीर्ष पर “Fog”: दोहराव (anaphora) जो कोहरे को हर चीज़ का कर्ता बनाता है।", facts: () => [['“fog”', `${M.FOG_ALL} times`], ["उससे शुरू होने वाले उपवाक्य", `${M.FOG_OPEN}`]] },
  aside: { text: "“(and dirty)”: वर्णन में चुपके से घुसी कथावाचक की राय, व्यंग्यभरी।", facts: () => [['in', "“a great (and dirty) city”"]] },
  duchess: { text: "“My Last Duchess,” Robert Browning की: Ferrara के Duke का बोला नाटकीय एकालाप (dramatic monologue)।", facts: () => [['lines', `${M.DUCHESS.lines.length}`], ['printed', '1842']] },
  topics: { text: "Duke अपनी पंक्तियाँ किस पर ख़र्च करता है। अनुपात ही दृष्टिकोण है।", facts: () => M.DUKE.map((d, i) => [d.name, `${M.DUKE_LINES[i]} lines`]) },
  unsaid: { text: "वह क्या छोड़ देता है: आदेश क्या थे। तीन शब्द, और बाक़ी पाठक भाँप लेता है।", facts: () => [["पंक्ति 45", "“This grew; I gave commands;”"], ["पंक्ति 46", "“Then all smiles stopped together.”"]] },
  duke: { text: "Duke: अपने “nine-hundred-years-old name” पर गर्व करने वाला, ईर्ष्यालु, और “never to stoop” चुनने वाला।", facts: () => [['to', "एक Count का दूत"], ['wants', "Count की बेटी, और उसका दहेज"]] },
  envoy: { text: "दूत: चुप श्रोता। उसके ज़रिए पाठक वह सुनता है जो Duke बिना चाहे उजागर कर देता है।", facts: () => [['says', "हमें कुछ सुनाई नहीं देता"]] },
  page3: { text: "“The Tell-Tale Heart” का पहला अनुच्छेद, उसकी बेचैनी के चिह्न गिने जाते ही रोशन होते हैं।", facts: () => M.AGITATION.map(a => [a.name, `${a.n}`]) },
  scale: { text: "शांत से बेचैन तक: कथावाचक कहता है कि वह कहाँ है, और उसके वाक्य उसे कहाँ रखते हैं।", facts: () => [["कुल चिह्न", `${M.AGIT_N}`]] },
  claim: { text: "वह क्या कहता है: “how calmly I can tell you the whole story.”", facts: () => [['claims', "शांत, समझदार, विवेकी"]] },
  shows: { text: "कथन क्या दिखाता है: एक उथल-पुथल भरे मन के डैश, विस्मयादिबोधक और प्रश्न।", facts: s => [['counted', `${M.agitIn(M.U(s, 'gap'))} of ${M.AGIT_N}`]] },
  gapblock: { text: "दावे और सबूत के बीच की खाई: जहाँ कथावाचक अविश्वसनीय हो जाता है।", facts: () => [["भाँपें", 'details included and omitted']] },
  ruined: { text: "“The Ruined Maid,” Thomas Hardy की: एक संवाद-कविता, हर पंक्ति पर उसके वक्ता का निशान।", facts: s => { const i = M.ruinAt(M.U(s, 'voices')); return [['line', `${i + 1}`], ['speaker', M.RUINED_WHO[i] === 'friend' ? "सहेली" : '’Melia'], ['', M.RUINED.lines[i]]]; } },
  friend: { text: "घर की सहेली: वह कपड़े, बोली और मुलायम हाथ देखती है, और उनसे जलती है।", facts: () => [['lines', `${M.RUIN_COUNT.friend}`]] },
  melia: { text: "’Melia: “ruined,” और अपने ही व्यंग्यभरे बयान में उससे बेहतर हाल में।", facts: () => [['lines', `${M.RUIN_COUNT.melia}`], ['refrain', "“said she”"]] },
  boy: { text: "तब का लड़का: लड़की और बाज़ार के लिए उसकी मोहिनी, जैसी उसने उसे जिया (एक चित्रण)।", facts: () => [["चरम पर", "“my body was like a harp”"]] },
  man: { text: "अब का आदमी: बड़ा कथावाचक, ठंडा, जो इसे “my foolish blood” कहता है।", facts: () => [["अंत में", "“driven and derided by vanity”"]] },
  irony: { text: "व्यंग्य: लड़के की भावना और आदमी के ज्ञान के बीच की खाई, जो आख़िरी वाक्य पर बंद हो जाती है।", facts: s => { const x = M.shiftX(M.U(s, 'shift')); return [['gap', x > 0.98 ? 'closed' : 'open']]; } },
};
