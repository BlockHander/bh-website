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
const rubric = `<table class="data"><tr><th>baris</th><th>mata</th><th>apa yang memperolehnya</th></tr>${R.map(r => `<tr><td>${r.row}</td><td>${r.pts}</td><td>${r.what}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Bab 1", title: "Watak", sub: "perspektif, motif dan perubahan",
    body: `
      <p class="lede">Watak dibina daripada kata-kata. Segala yang anda tahu tentang seseorang watak, anda diberitahu melalui huraian, sebaris dialog atau tindakan yang dilaporkan, dan seseorang telah memilih untuk memberitahu anda.</p>
      <p>Rajah menunjukkannya dalam bentuk kecil. Petikan daripada <i>A Christmas Carol</i> ialah sehelai kertas; barisnya ialah palangnya. Baris yang ditanda membawa bukti: apa yang dikatakan pencerita tentang Scrooge, apa yang Scrooge katakan, apa yang Scrooge lakukan. Setiap butiran bergerak ke bidak dan mengisinya, dan pada akhirnya dia mendapat sudut pandangnya sendiri, iaitu kon: cara dia melihat dunianya.</p>
      <p>AP English Literature menamakan idea besar ini <b>Watak</b> (Character), dan pemahaman berkekalannya ialah pelan bab ini: watak dalam sastera membolehkan pembaca mengkaji dan meneroka pelbagai nilai, kepercayaan, andaian, berat sebelah dan norma budaya yang diwakili oleh watak itu. Anda akan membaca bagaimana butiran mendedahkan watak; apakah perspektif dan apa yang membentuknya; bagaimana penutur membocorkan dirinya; jangkaan yang ditetapkan oleh huraian; perbandingan; motif; watak yang berubah dan watak yang tidak; epifani (epiphany); protagonis, antagonis dan watak pembanding (foil); fikiran yang bercanggah dengan tindakan; watak di dalam atau di luar kumpulan; dan bagaimana watak menjawab pengakhiran. Halaman terakhir menukar semuanya menjadi esei.</p>
      <p>Dalam peperiksaan, soalan tentang watak ialah ${E.charLo}–${E.charHi}% daripada ${E.mcq} soalan aneka pilihan (${E.mcqMin} minit, ${E.mcqWeight}% daripada skor). Watak juga ialah subjek banyak soalan Prose Fiction Analysis, salah satu daripada ${E.frq} esei (${E.frqMin} minit bersama, ${E.frqWeight}%). Contoh di sini datang daripada fiksyen pendek, puisi dan drama, seperti petikan peperiksaan. Anda tidak akan diminta menamakan arketaip watak; anda akan diminta apa yang ditunjukkan oleh sesuatu butiran dan mengapa ia penting.</p>`,
    cam: { target: [ST.reveal + 0.2, 2.6, 0], az: -8, el: 10, dist: 54 }, lit: 'evidence', look: {}, scene: 'reveal',
    fig: "Watak yang dibina daripada bukti",
  },
  {
    kicker: "1.A", title: "Bagaimana teks mendedahkan watak", sub: "huraian, dialog dan tingkah laku, dan siapa yang membekalkannya",
    body: `
      <p class="lede">Description, dialogue and behavior reveal characters to readers. Here are all three, from the first pages of <i>A Christmas Carol</i>.</p>
      ${prose([`Oh! But he was a tight-fisted hand at the grind-stone, Scrooge! a squeezing, wrenching, grasping, scraping, clutching, covetous, old sinner! Hard and sharp as flint, from which no steel had ever struck out generous fire; secret, and self-contained, and solitary as an oyster.`], "Charles Dickens, A Christmas Carol (1843), Stave One: huraian")}
      ${prose([M.CAROL.dialogue], "sama: dialog, kepada “A merry Christmas, uncle!” anak saudaranya")}
      ${prose([M.CAROL.behavior], "sama: tingkah laku")}
      <ul>
        <li><b>Description</b> tells you directly. Five participles pile up (“squeezing, wrenching, grasping, scraping, clutching”), every one a hand closing on something.</li>
        <li><b>Dialogue</b> shows you. Two words answer a Christmas greeting, and they dismiss it.</li>
        <li><b>Behavior</b> lets you infer. No one calls him cruel to his clerk; he simply keeps the coal.</li>
      </ul>
      <p><b>Who describes</b> matters too: a description may come from a speaker, a narrator, other characters, or the character himself. Here the narrator judges openly (“old sinner!”). A character’s own description of himself, or another character’s description of him, has to be weighed: who is talking, and what do they want? Every detail tied to a character, even the coal, adds to your reading of him.</p>
      <p>On the exam the stems read “The description of Scrooge in lines 1–3 chiefly serves to,” or “Scrooge’s reply to his nephew primarily reveals.” The traps: an answer true of Scrooge but not of <i>these</i> lines, and an answer that turns a detail into a fact about the plot.</p>
      ${essay("Dickens mula-mula menghuraikan Scrooge dengan limpahan kata kerja menggenggam, kemudian membiarkannya mengesahkannya dalam dua perkataan, sehingga apabila kita melihat arang tunggal kerani itu, kita membaca kekejaman itu tanpa diberitahu.")}`,
    cam: { target: [ST.reveal + 0.4, 2.8, 0], az: 6, el: 8, dist: 56 }, lit: 'passage', look: {}, scene: 'reveal',
    fig: "Huraian, dialog, tingkah laku",
  },
  {
    kicker: "1.A", title: "Perspektif", sub: "bagaimana watak memahami keadaannya",
    body: `
      <p class="lede">Perspective is how narrators, characters or speakers understand their circumstances; it is informed by background, personality traits, biases and relationships.</p>
      ${prose([`… his friend Mr. Darcy soon drew the attention of the room by his fine, tall person, handsome features, noble mien, and the report, which was in general circulation within five minutes after his entrance, of his having ten thousand a year. The gentlemen pronounced him to be a fine figure of a man, the ladies declared he was much handsomer than Mr. Bingley, and he was looked at with great admiration for about half the evening, till his manners gave a disgust which turned the tide of his popularity; for he was discovered to be proud, to be above his company, and above being pleased …`], "Jane Austen, Pride and Prejudice (1813), Chapter 3")}
      <p>Read each view as the product of its viewer. The room admires Darcy as long as his money is the news, then turns on him. Mrs. Bennet’s dislike, Austen says, was “sharpened into particular resentment by his having slighted one of her daughters”: a relationship shapes the perspective. Elizabeth overhears him call her “tolerable: but not handsome enough to tempt <i>me</i>,” and is left “with no very cordial feelings towards him.” Darcy has a perspective too, and his remark shows it: his pride, his bad mood, his sense of rank.</p>
      <p>A perspective is both <b>shaped and revealed</b> by relationships, setting, events and ideas. Different perspectives reveal different information and lead to different readings; the figure shows four cones aimed at one man, each seeing something else. And a perspective may shift: many chapters later Elizabeth cries, “Till this moment, I never knew myself.”</p>
      <p>Exam stems: “The narrator’s description of the company’s opinion suggests,” or “Elizabeth’s view of Darcy is shaped chiefly by.” Distinguish the character’s perspective from the narrator’s: Austen’s narrator lets us see the room’s fickleness that the room cannot see.</p>
      ${essay("Austen membiarkan seluruh perhimpunan menilai Darcy dalam satu malam, dan kepantasan pembalikannya, daripada “a fine figure of a man” kepada “the proudest, most disagreeable man in the world,” mendedahkan betapa penilaiannya bergantung pada pangkat dan kesombongan yang tercalar.")}`,
    cam: { target: [ST.cones + 0.4, 2.2, 0.4], az: -6, el: 16, dist: 54 }, lit: 'views', look: {}, scene: 'cones',
    fig: "Empat cara melihat Darcy",
  },
  {
    kicker: "1.A", title: "Penutur membocorkan dirinya", sub: "pemilihan kata, butiran dan bentuk fikiran",
    body: `
      <p class="lede">Characters reveal their perspectives and biases through the words they use, the details they give, the organization of their thinking, their decisions and their actions.</p>
      ${poem(["She had", "A heart—how shall I say?—too soon made glad,", "Too easily impressed; she liked whate’er", "She looked on, and her looks went everywhere."], "Robert Browning, “My Last Duchess” (1842), lines 21–24", 21)}
      ${poem(["… as if she ranked", "My gift of a nine-hundred-years-old name", "With anybody’s gift."], "sama, baris 32–34", 32)}
      ${poem(["Oh, sir, she smiled, no doubt,", "Whene’er I passed her; but who passed without", "Much the same smile? This grew; I gave commands;", "Then all smiles stopped together."], "sama, baris 43–46", 43)}
      <p>The Duke of Ferrara is showing a portrait of his late wife to the envoy of a Count whose daughter he means to marry. Everything he says about her comes back as a fact about him. “Too soon made glad” blames her for being happy; “her looks went everywhere” is jealousy; the “nine-hundred-years-old name” is the gift he thinks should outrank a bough of cherries. The <b>organization</b> of his thinking gives him away as well: he hesitates (“how shall I say?”), interrupts himself, then states the most terrible fact in a few flat words, “I gave commands; / Then all smiles stopped together,” and moves straight on to the dowry.</p>
      <p>Because a speaker is often the only source of the story, a reader’s understanding of any character in it depends on that speaker’s perspective. We never hear the Duchess. We see her only through a man who, it seems, had her killed, and what he resents in her (warmth, gratitude, delight) is exactly what makes her sympathetic to us.</p>
      <p>Exam stems: “The speaker’s attitude toward the Duchess is best described as,” “The parenthetical ‘how shall I say?’ suggests.” The trap is to take him at his word.</p>
      ${essay("Duke bermaksud menghuraikan isteri yang tidak layak, tetapi sintaksnya yang tersekat-sekat dan kebanggaannya terhadap “a nine-hundred-years-old name” menghuraikan seorang lelaki yang tidak tahan menjadi satu keseronokan di antara banyak yang lain.")}`,
    cam: { target: [ST.speaker + 0.2, 2.8, 0], az: -10, el: 10, dist: 56 }, lit: 'words', look: {}, scene: 'speaker',
    fig: "Apa yang dikatakannya tentang wanita itu",
  },
  {
    kicker: "1.A", title: "Jangkaan, dipenuhi atau dipecahkan", sub: "apa yang dijanjikan oleh huraian",
    body: `
      <p class="lede">The description of a character creates expectations for that character’s behavior; whether the character meets them shapes a reader’s interpretation.</p>
      ${poem(["Whenever Richard Cory went down town,", "We people on the pavement looked at him:", "He was a gentleman from sole to crown,", "Clean favored, and imperially slim.", "|And he was always quietly arrayed,", "And he was always human when he talked;", "But still he fluttered pulses when he said,", "“Good-morning,” and he glittered when he walked.", "|And he was rich,—yes, richer than a king,—", "And admirably schooled in every grace:", "In fine, we thought that he was everything", "To make us wish that we were in his place.", "|So on we worked, and waited for the light,", "And went without the meat, and cursed the bread;", "And Richard Cory, one calm summer night,", "Went home and put a bullet through his head."], "Edwin Arlington Robinson, “Richard Cory” (1897)")}
      <p>Fourteen lines build an expectation, block by block, as the figure stacks them: a gentleman, slim, gracious, rich, “everything.” The last line breaks it. The break sends you back to reread, and the rereading is the point: every detail came from “we people on the pavement,” who saw only his surface. The details associated with him are the town’s envy, not his life. The ending does not reveal a secret about Cory; it reveals what the town never knew.</p>
      <p>Expectations can also be met. When Scrooge, described as “solitary as an oyster,” refuses his nephew’s dinner, the description is confirmed, and the confirmation is what makes his later change a surprise.</p>
      <p>Exam stems: “The final two lines primarily serve to,” “The speaker’s use of ‘we’ emphasizes.” The trap answer reads the ending as the town’s judgment of Cory; it is a judgment of the town’s way of seeing.</p>
      ${essay("Robinson membiarkan penduduk bandar membina Cory daripada permukaan (“imperially slim,” “richer than a king”) supaya bunuh dirinya mendakwa bukan keputusasaan rahsianya tetapi kegagalan mereka membayangkan keputusasaan itu.")}`,
    cam: { target: [ST.pedestal - 0.4, 2.8, 0.4], az: -8, el: 18, dist: 52 }, lit: 'pedestal', look: {}, scene: 'pedestal',
    fig: "Jangkaan, dibina dan dipecahkan",
  },
  {
    kicker: "1.A", title: "Perbandingan", sub: "apa yang dikatakan perbandingan tentang kedua-dua belah",
    body: `
      <p class="lede">When narrators, characters or speakers compare a character to something or someone else, they reveal their perspective on that character, and may reveal something innate about the character.</p>
      ${prose(["Hard and sharp as flint, from which no steel had ever struck out generous fire; secret, and self-contained, and solitary as an oyster."], "Charles Dickens, A Christmas Carol (1843), Stave One")}
      <p>Two comparisons, two kinds of trait. Flint gives <b>hard</b> and <b>sharp</b>. The oyster gives <b>secret</b>, <b>self-contained</b>, <b>solitary</b>. But each also carries more than the narrator states. Flint is the stone that makes fire when steel strikes it: “no steel had <i>ever</i>” struck generous fire from Scrooge, which leaves open that some steel could. An oyster is closed, not empty. The comparisons judge him, and they also hint at what the Spirits will find.</p>
      ${prose(["“It’s her fu-fur which is so funny,” giggled the girl. “It’s exactly like a fried whiting.”"], "Katherine Mansfield, “Miss Brill” (1920)")}
      <p>A comparison made by a character tells you about the one who makes it. The girl’s simile is cruel, and that is the point: it reveals her more than it reveals Miss Brill. When the Duke says his wife thanked men “as if she ranked / My gift of a nine-hundred-years-old name / With anybody’s gift,” the comparison is his, and it reveals his pride.</p>
      <p>Exam stems: “The comparison in line 4 suggests that,” “The simile ‘solitary as an oyster’ emphasizes.” Ask two questions of every comparison: what does it say about the character, and what does it say about the one comparing?</p>
      ${essay("Dengan menjadikan Scrooge “hard and sharp as flint,” Dickens mengutuknya dan secara senyap menjanjikan pembaharuannya, kerana batu api ialah batu yang memercikkan api.")}`,
    cam: { target: [ST.oyster, 2.2, 0], az: -4, el: 10, dist: 52 }, lit: 'traits', look: {}, scene: 'oyster',
    fig: "Batu api dan tiram",
  },
  {
    kicker: "1.A", title: "Motif", sub: "membaca tindakan dan tidak bertindak",
    body: `
      <p class="lede">Readers can infer a character’s motives from that character’s actions or inactions. Characters’ choices, in speech, action and inaction, reveal what they value.</p>
      ${poem(["Now might I do it pat, now he is praying.", "And now I’ll do’t. And so he goes to heaven;", "And so am I reveng’d. That would be scann’d:", "A villain kills my father, and for that", "I, his sole son, do this same villain send", "To heaven."], "William Shakespeare, Hamlet (c. 1600), Act 3, Scene 3")}
      ${poem(["Up, sword, and know thou a more horrid hent:", "When he is drunk asleep; or in his rage …"], "sama")}
      <p>Hamlet finds Claudius alone, kneeling, and does not kill him. He gives a motive: killed at prayer, Claudius would go to heaven, and Hamlet wants him damned. But inaction is evidence too, and readers have long asked whether the stated motive is the real one. Is it the cold logic of revenge, or another of the delays that fill the play, a conscience looking for a reason? The scene then gives the audience something Hamlet cannot know: Claudius rises and says, “My words fly up, my thoughts remain below.” He was not truly praying. The reason for waiting was false.</p>
      <p>A character’s significance often shows in their <b>agency</b>, what they choose to do or refuse to do, and in nuanced description. The figure lays out the two courses and lights the one he takes.</p>
      <p>Exam stems: “Hamlet’s decision not to act primarily reveals,” “Which of the following best describes Hamlet’s reasoning?” A strong answer separates the motive a character <i>states</i> from the motive his actions <i>suggest</i>, and lets the passage decide how far to trust him.</p>
      ${essay("Hamlet menyelamatkan Raja yang melutut atas sebab yang begitu rumit sehingga kedengaran seperti helah, dan pengakuan Claudius, “my thoughts remain below,” menjadikan sebab itu ironi paling kejam dalam drama itu.")}`,
    cam: { target: [ST.motive - 0.8, 2.4, 0.6], az: -8, el: 12, dist: 56 }, lit: 'paths', look: {}, scene: 'motive',
    fig: "Bertindak sekarang, atau menunggu",
  },
  {
    kicker: "1.B", title: "Watak dinamik dan statik", sub: "siapa yang berubah, siapa yang kekal, dan apa maksudnya",
    body: `
      <p class="lede">A dynamic character develops over the narrative and often makes choices that shape its climax or resolution. Some characters remain unchanged, or largely unaffected by events.</p>
      ${prose(["“I will honour Christmas in my heart, and try to keep it all the year.”"], "Charles Dickens, A Christmas Carol (1843), Stave Four")}
      ${prose(["Scrooge was better than his word. He did it all, and infinitely more; and to Tiny Tim, who did NOT die, he was a second father."], "sama, Stave Five")}
      <p>The figure plots a reading of Scrooge’s generosity stave by stave (a reading, not a measurement). His line climbs; the change is the plot, and his choices make the ending: Tiny Tim lives because Scrooge acts. His nephew Fred is <b>static</b>: cheerful in Stave One (“A merry Christmas, uncle!”) and cheerful at the end. Static is not a flaw. Fred’s steadiness is the standard Scrooge finally meets.</p>
      <p>Change can be <b>external</b> (health, wealth, position) or <b>internal</b> (psychological, emotional), and one can lead to the other. Scrooge’s inner change shows in outer acts, and the book draws the line for us: the man who “kept the coal-box in his own room” now shouts “Make up the fires.”</p>
      <p><b>Minor characters</b> often stay unchanged because the narrative does not focus on them; they may exist to advance the plot or to interact with major characters. Readers’ interpretations often turn on whether a character changes, and on what that change, or its absence, means.</p>
      <p>Exam stems: “Over the course of the passage, the character’s attitude shifts from … to,” “The contrast between the character’s behavior at the beginning and at the end emphasizes.” Name both ends of a change and the cause.</p>
      ${essay("Fred tidak pernah berubah, dan itulah sebabnya dia penting: sambutannya yang tidak berubah mengukur sejauh mana Scrooge perlu melangkah untuk menerimanya.")}`,
    cam: { target: [ST.arc + 2.6, 2.8, 0], az: -4, el: 4, dist: 48 }, lit: 'scroogeArc', look: {}, scene: 'arc',
    fig: "Satu garis mendaki, satu kekal mendatar",
  },
  {
    kicker: "1.B", title: "Perubahan daripada keadaan", sub: "peristiwa luar, perubahan dalam",
    body: `
      <p class="lede">Changes in a character’s circumstances may lead to changes in that character. Often the change emerges directly from a conflict of values in the narrative.</p>
      ${prose(["Now her bosom rose and fell tumultuously. She was beginning to recognize this thing that was approaching to possess her, and she was striving to beat it back with her will—as powerless as her two white slender hands would have been. When she abandoned herself a little whispered word escaped her slightly parted lips. She said it over and over under her breath: “free, free, free!”"], "Kate Chopin, “The Story of an Hour” (1894)")}
      <p>Louise Mallard is told that her husband has died in a railroad disaster. That is an <b>external</b> change: in one telegram, wife becomes widow. Alone at an open window, among “the new spring life,” she feels an <b>internal</b> one: “There would be no one to live for her during those coming years; she would live for herself.” The conflict of values is in the story’s own words: love against “this possession of self-assertion which she suddenly recognized as the strongest impulse of her being.”</p>
      <p>Then the outer change is undone. Brently Mallard walks in, never near the accident, and she dies. The doctors say “she had died of heart disease—of the joy that kills.” The reader knows better: the inner change could not survive the return of the old circumstance. The figure draws the circumstance as a translucent shell (wife, widow, wife) and the inner change as a red core that the shell’s return extinguishes.</p>
      <p>Exam stems: “The open window primarily serves to,” “The final sentence is ironic because.” Keep cause and effect in order: what changed outside, what changed inside, and which caused which.</p>
      ${essay("Chopin membiarkan perubahan luaran membebaskan Louise Mallard secara dalaman, kemudian membalikkan perubahan luaran itu dalam satu ayat, dan diagnosis doktor, “the joy that kills,” menunjukkan betapa sedikitnya sesiapa di sekelilingnya dapat membayangkan apa yang hilang daripadanya.")}`,
    cam: { target: [ST.shell, 2.8, 0], az: -6, el: 10, dist: 50 }, lit: 'louise', look: {}, scene: 'shell',
    fig: "Balu, bebas, isteri",
  },
  {
    kicker: "1.B", title: "Epifani", sub: "kesedaran yang tiba-tiba",
    body: `
      <p class="lede">Characters can change gradually, or suddenly, through a moment of realization, an <b>epiphany</b>. An epiphany lets a character see things in a new light and is often tied to a central conflict.</p>
      ${prose(["Gazing up into the darkness I saw myself as a creature driven and derided by vanity; and my eyes burned with anguish and anger."], "James Joyce, “Araby,” Dubliners (1914): the last sentence")}
      <p>The boy in “Araby” has made a quest of his crush. Her name is “like a summons to all my foolish blood”; carrying his aunt’s parcels through the market, “I imagined that I bore my chalice safely through a throng of foes.” He reaches the bazaar late, hears a shop girl’s small talk with two young men, and the hall goes dark: “the light was out.” Then the sentence above. The figure plots a reading of how bright the quest looks to him, rising through the story and dropping to the floor in one sentence. A gradual change (the faint line) would slope; an epiphany falls.</p>
      <p>An epiphany may affect the plot by causing a character to act on the sudden realization. Elizabeth Bennet’s (“Till this moment, I never knew myself”) changes how she treats Darcy and drives the rest of <i>Pride and Prejudice</i>. The boy’s comes on the last line, so its consequence is left to the reader.</p>
      <p>Exam stems: “The final paragraph marks a shift from … to,” “In context, ‘driven and derided by vanity’ suggests that the narrator.” Notice that an older narrator is looking back at a younger self: the realization is the boy’s, the words for it the man’s.</p>
      ${essay("Joyce membina tugas budak lelaki itu menjadi perang salib, “my chalice … through a throng of foes,” supaya satu dewan gelap dan beberapa perkataan yang terdengar dapat meruntuhkan seluruh percintaan itu dalam satu ayat.")}`,
    cam: { target: [ST.epiphany + 0.2, 3.0, 0], az: -4, el: 4, dist: 50 }, lit: 'quest', look: {}, scene: 'epiphany',
    fig: "Satu pencarian, dan detik ia jatuh",
  },
  {
    kicker: "1.C", title: "Protagonis dan antagonis", sub: "siapa atau apa yang menentang watak utama",
    body: `
      <p class="lede">The main character is the protagonist; the antagonist opposes the protagonist, and may be another character, the protagonist’s internal conflicts, a collective such as society, or nature. A group or force can function as a character.</p>
      ${prose(["No, she must keep silence! What is it that suddenly forbids her and makes her dumb? Has she been nine years growing and now, when the great world for the first time puts out a hand to her, must she thrust it aside for a bird’s sake?"], "Sarah Orne Jewett, “A White Heron” (1886)")}
      <p>Sylvia, a girl of nine living with her grandmother on a farm in the woods, meets a young hunter who collects birds, “stuffed and preserved, dozens and dozens of them,” and wants the white heron. “I would give ten dollars to anybody who could show it to me,” he says. She climbs a great pine at dawn, finds the nest, and then cannot tell him.</p>
      <p>Who is the antagonist? The hunter, as a character; also “the great world” he comes from, a collective with money and its own values; and, in the end, Sylvia herself, since the struggle is between her wish to please him and her loyalty to the heron. The figure turns each kind of opponent toward her in turn.</p>
      <p>Protagonists and antagonists may represent <b>contrasting values</b>, and conflict among characters often arises from their different value systems. The hunter is “most kind and sympathetic,” yet Sylvia “could not understand why he killed the very birds he seemed to like so much.” His values put a price on the heron; hers do not. The figure’s balance weighs “ten dollars” against the heron’s life.</p>
      <p>Exam stems: “The conflict in the passage is primarily between,” “The young man and Sylvia differ chiefly in.” A trap answer makes the hunter a villain; Jewett makes him likable, which is what makes Sylvia’s choice hard.</p>
      ${essay("Jewett menjadikan pemburu itu baik hati, supaya antagonis sebenar Sylvia ialah kerinduannya sendiri, dan kesenyapannya menjadi pilihan nyawa burung heron berbanding “the great world” dan sepuluh dolarnya.")}`,
    cam: { target: [ST.opponents, 2.4, 0], az: -6, el: 16, dist: 56 }, lit: 'sylvia', look: {}, scene: 'opponents',
    fig: "Empat jenis penentang",
  },
  {
    kicker: "1.C", title: "Watak pembanding", sub: "kontras yang menyerlahkan watak",
    body: `
      <p class="lede">Foil characters (foils) illuminate, through contrast, the traits, attributes or values of another character.</p>
      ${poem(["How came he dead? I’ll not be juggled with.", "To hell, allegiance! Vows, to the blackest devil!", "Conscience and grace, to the profoundest pit!", "I dare damnation."], "William Shakespeare, Hamlet (c. 1600), Babak 4, Adegan 5: Laertes")}
      ${poem(["For by the image of my cause I see", "The portraiture of his."], "sama, Babak 5, Adegan 2: Hamlet, tentang Laertes")}
      <p>Laertes and Hamlet share a situation: each has a father killed, each is sworn to revenge. They answer it in opposite ways. Laertes storms the palace and throws conscience “to the profoundest pit”; asked what he would do to show himself his father’s son, he says, “To cut his throat i’ th’ church.” Hamlet, with the King at prayer, put up his sword. Set side by side, Laertes’ speed makes Hamlet’s reflection visible, and Hamlet’s scruples make Laertes’ recklessness frightening. Hamlet himself names the likeness: “by the image of my cause I see / The portraiture of his.”</p>
      <p>A foil works through likeness first: the more two characters share, the more their difference shows. Austen’s narrator marks a foil outright at the Meryton assembly: Bingley “danced every dance … What a contrast between him and his friend!”</p>
      <p>Exam stems: “The contrast between Laertes and Hamlet primarily serves to,” “Bingley functions in the passage chiefly to.” A foil answer names a trait of the main character that the contrast brings out, not merely the difference itself.</p>
      ${essay("Shakespeare memberi Laertes kesalahan yang sama dengan Hamlet tetapi tiada sedikit pun keraguannya, dan kontras itu menukar penundaan Hamlet daripada kelemahan kepada sesuatu yang lebih dekat dengan hati nurani.")}`,
    cam: { target: [ST.foil, 2.6, 0], az: -6, el: 10, dist: 52 }, lit: 'mirror', look: {}, scene: 'foil',
    fig: "Sebab yang sama, dua jawapan",
  },
  {
    kicker: "1.E", title: "Fikiran lawan tindakan", sub: "nilai peribadi dan yang diakui, dan kerumitan",
    body: `
      <p class="lede">Inconsistencies between characters’ private thoughts and their actual behavior reveal tensions between private and professed values. A character’s competing, conflicting or inconsistent choices make a text complex.</p>
      ${prose(["She stood up in a sudden impulse of terror. Escape! She must escape! Frank would save her. He would give her life, perhaps love, too. But she wanted to live. Why should she be unhappy? She had a right to happiness."], "James Joyce, “Eveline,” Dubliners (1914)")}
      ${prose(["All the seas of the world tumbled about her heart. He was drawing her into them: he would drown her. She gripped with both hands at the iron railing."], "sama, di dermaga")}
      <p>Eveline has promised to leave Dublin with Frank, a sailor, for Buenos Ayres. Her thoughts run one way: “Escape! She must escape!” Her body runs the other: at the boat, she grips the railing and does not move. Neither is false. Her mind has another promise in it too (she promised her dying mother to keep the home together), and the prayer that comes out of her is “to show her what was her duty.” The figure lets her thoughts float toward the ship while her hands stay on the iron.</p>
      <p>The final image is the complexity made visible: “She set her white face to him, passive, like a helpless animal. Her eyes gave him no sign of love or farewell or recognition.” Is it fear, duty, wisdom about Frank, or paralysis? The story will not choose, and an essay should not pretend it does.</p>
      <p>Exam stems: “The contrast between Eveline’s thoughts and her actions at the quay suggests,” “The simile ‘like a helpless animal’ emphasizes.” The trap is an answer that resolves the tension (“she realizes Frank is deceiving her”) when the passage keeps it open.</p>
      ${essay("Joyce memberi Eveline setiap hujah untuk pergi dan kemudian tubuh yang tidak mahu pergi, supaya makna cerita terletak pada jarak antara apa yang dikatakannya kepada dirinya dengan apa yang dilakukan tangannya.")}`,
    cam: { target: [ST.torn + 0.2, 2.4, 0], az: -6, el: 10, dist: 52 }, lit: 'thoughts', look: {}, scene: 'torn',
    fig: "Fikirannya pergi; dia kekal",
  },
  {
    kicker: "1.D", title: "Watak dan kumpulan", sub: "kemasukan, pengecualian dan apa yang didedahkannya",
    body: `
      <p class="lede">To understand a character, examine how that character interacts with other characters, groups or forces. A character’s inclusion in a group, or exclusion from it, reveals the group’s attitude toward the character and possibly the character’s attitude toward the group.</p>
      ${prose(["They were all on the stage. They weren’t only the audience, not only looking on; they were acting. Even she had a part and came every Sunday. No doubt somebody would have noticed if she hadn’t been there; she was part of the performance after all."], "Katherine Mansfield, “Miss Brill” (1920)")}
      ${prose(["“But why? Because of that stupid old thing at the end there?” asked the boy. “Why does she come here at all—who wants her? Why doesn’t she keep her silly old mug at home?”"], "sama")}
      <p>Every Sunday Miss Brill sits in the public gardens, listens to the band, and watches the crowd. Earlier she has looked down on the old people on the benches: “odd, silent, nearly all old,” as if they had come “from dark little rooms or even—even cupboards!” Now she imagines herself inside the company, one actor among many. The young couple’s words put her out of it in one stroke.</p>
      <p>Both directions matter. The group’s attitude toward her is plain: “who wants her?” Her attitude toward the group is quieter and more revealing: she wanted to belong to people she had privately judged, and the couple’s word for her, “old,” is her word for them. The figure draws the company as a ring, puts her in it, and closes the ring when she leaves.</p>
      <p>Exam stems: “The boy’s question primarily serves to,” “Miss Brill’s view of the other people in the gardens suggests.” Keep apart what the group thinks of the character and what the character thinks of the group.</p>
      ${essay("Mansfield membiarkan Miss Brill menulis dirinya ke dalam orang ramai hari Ahad, kemudian menyerahkan keputusan kepada dua orang asing, yang “who wants her?” mengulang penilaian yang telah dijatuhkannya kepada semua orang lain.")}`,
    cam: { target: [ST.ring + 0.8, 2.0, 0.4], az: -4, el: 22, dist: 68 }, lit: 'company', look: {}, scene: 'ring',
    fig: "Di dalam kumpulan, kemudian di luar",
  },
  {
    kicker: "1.E", title: "Tindak balas terhadap pengakhiran", sub: "apa yang dilakukan watak apabila cerita ditutup",
    body: `
      <p class="lede">A character’s response to the resolution, in words or actions, reveals the character’s own values, and may be inconsistent with the character’s earlier behavior or perspective.</p>
      ${prose([M.BRILL_END], "Katherine Mansfield, “Miss Brill” (1920): perenggan terakhir")}
      <p>Read the response against the established pattern. Miss Brill’s Sundays are a ritual: the honey-cake, the almond that makes “a great difference,” the kettle lit “in quite a dashing way.” Now she passes the baker’s by. The room she goes home to is “like a cupboard,” the very word she used for the old people she pitied. She puts away the fur “without looking.” She does not say that she is hurt; the crying she hears comes, she thinks, from the box.</p>
      <p>Inconsistencies and unexpected developments affect how readers interpret the character, other characters, the plot, its conflicts, the narrator’s perspective and the setting. Here the break in routine tells us more than any statement could. The displaced sound of crying reveals what she values (her dignity, the fiction that keeps her going) and that she will not, or cannot, face the hurt directly. The same holds for Louise Mallard and Scrooge: the last thing a character does is evidence.</p>
      <p>Exam stems: “The final sentence suggests that Miss Brill,” “The detail that she ‘passed the baker’s by’ primarily indicates.” Ask what changed from the established pattern and what that change reveals.</p>
      ${essay("Miss Brill tidak pernah menamakan penghinaannya; dia melangkau kek madu, menyimpan bulu itu “without looking,” dan mendengar tangisan bulu itu sebagai ganti tangisannya sendiri, dan pengalihan itu ialah tindakan perwatakan terakhir dan terhebat cerita itu.")}`,
    cam: { target: [ST.ring + 1.0, 2.0, 0], az: 8, el: 14, dist: 68 }, lit: 'furbox', look: {}, scene: 'ring',
    fig: "Pulang ke kotak bulu",
  },
  {
    kicker: "1.E", title: "Daripada watak kepada tuntutan", sub: "menukar pembacaan menjadi esei",
    body: `
      <p class="lede">Esei Prose Fiction Analysis sering bertanya bagaimana pengarang membangunkan watak, hubungan, atau perspektif kompleks watak. Ia dinilai mengikut rubrik analitik, ${E.points} mata.</p>
      ${rubric}
      <p>Rajah membina jawapan daripada perenggan terakhir “Miss Brill.” Empat butiran menjadi <b>bukti</b> (blok biru): “passed the baker’s by,” “like a cupboard,” “without looking,” “something crying.” Bukti bukan mata dengan sendirinya; ulasan (commentary) yang menerangkan fungsi setiap butiran itulah yang memperolehnya. Di atasnya terletak <b>tesis</b> (merah): tuntutan yang boleh dipertikaikan, tentang apa yang ditunjukkan oleh butiran itu. Penutup nipis ialah <b>kecanggihan</b> (sophistication), di sini ironi bahawa dia dihakimi seperti dia menghakimi orang lain.</p>
      <ul>
        <li><b>Tesis yang memperoleh mata</b> ialah tafsiran yang boleh dipertahankan, bukan ringkasan: “Mansfield uses Miss Brill’s broken routine to show a woman protecting her dignity by refusing to name her pain.” Bukan: “Miss Brill goes to the park and is insulted.”</li>
        <li><b>Ulasan</b> menerangkan bagaimana setiap butiran membina tuntutan: “The room ‘like a cupboard’ returns her own phrase for the old people she pitied, so the insult she overheard has become her verdict on herself.”</li>
        <li><b>Kecanggihan</b> datang daripada ketegangan dan kerumitan: nilai watak yang bersaing, ironi yang tidak dapat dilihat watak, bacaan alternatif yang ditimbang, semuanya dikekalkan sepanjang esei, bukan dilekatkan pada barisnya yang terakhir.</li>
      </ul>
      <p>Tabiat daripada setiap halaman bab ini ialah kaedahnya: tanya siapa yang membekalkan butiran, perspektif apa yang membentuknya, apa yang dijanjikan atau dipecahkannya, apa yang dikatakan oleh perbandingan tentang kedua-dua belah, apa yang didedahkan oleh tindakan atau ketidaktindakan, dan apa yang berubah, atau tidak, menjelang akhir. Setiap jawapan ialah sebaris ulasan.</p>`,
    cam: { target: [ST.claim - 0.2, 2.4, 0], az: -6, el: 10, dist: 52 }, lit: 'thesis', look: {}, scene: 'claim',
    fig: "Butiran menjadi tuntutan",
  },
];

const ev = s => M.revealU(M.U(s, 'reveal'));
export const PLATES = {
  passage: { text: "Petikan: tiga petikan pendek daripada halaman awal A Christmas Carol, satu palang bagi setiap baris. Baris yang ditanda membawa bukti.", facts: () => [['lines', `${M.CAROL_LINES.filter(l => l.text).length}`], ['kinds', M.KINDS.join(', ')]] },
  scrooge: { text: "Scrooge, diisi oleh bukti: pembaca hanya tahu apa yang dibekalkan oleh petikan.", facts: s => [["bukti tiba", `${ev(s).fly.filter(f => f > 0.98).length} of ${M.EVIDENCE.length}`]] },
  evidence: { text: "Bukti dalam tiga jenis: huraian (sfera), dialog (kubus), tingkah laku (silinder). Setiap satu bergerak dari baris tempatnya berada.", facts: () => M.EVIDENCE.map(e => [e.kind, `${e.words} → ${e.trait}`]) },
  view: { text: "Sudut pandangnya: perspektif ialah bagaimana watak memahami keadaannya, dibentuk oleh latar belakang, sifat, berat sebelah dan hubungan.", facts: () => [] },
  assembly: { text: "Perhimpunan di Meryton, malam dua watak utama novel itu bertemu.", facts: () => [['source', "Pride and Prejudice, Bab 3"]] },
  darcy: { text: "Mr. Darcy: dikagumi kerana penampilannya dan “ten thousand a year”nya, kemudian tidak disukai kerana tingkah lakunya.", facts: () => [["kata-katanya", "“She is tolerable”"]] },
  room: { text: "Bilik itu: perspektif kolektif, yang berbalik dalam satu malam.", facts: () => [['first', M.VIEWS[0].before], ['then', M.VIEWS[0].after]] },
  mrsb: { text: "Mrs. Bennet: rasa tidak sukanya yang umum “sharpened into particular resentment” kerana Darcy menghina anak perempuannya.", facts: () => [["dibentuk oleh", "sebuah hubungan"]] },
  eliz: { text: "Elizabeth Bennet: dia terdengar penghinaan itu dan ditinggalkan “with no very cordial feelings towards him.” Perspektifnya akan beralih.", facts: () => [['later', "“Till this moment, I never knew myself.”"]] },
  views: { text: "Empat perspektif tentang satu malam: setiap satu mendedahkan maklumat berbeza tentang Darcy, dan sesuatu tentang yang memandang.", facts: s => { const t = M.turn(s, 'cones', M.VIEWS.length), v = M.VIEWS[t.k]; return [['now', v.who], ['sees', v.before && t.u < 0.45 ? v.before : v.after], ["dibentuk oleh", v.shaped]]; } },
  gallery: { text: "Galeri Duke di Ferrara. Monolog dramatik: seorang penutur, seorang pendengar senyap, dan pembaca yang mencuri dengar.", facts: () => [['source', "Browning, “My Last Duchess” (1842)"]] },
  portrait: { text: "Potret Duchess terakhir, oleh “Fra Pandolf”: satu-satunya cara dia muncul dalam puisi itu.", facts: () => [["dia bercakap", 'never']] },
  curtain: { text: "Tirai di atas potret: “none puts by / The curtain I have drawn for you, but I.” Dia mengawal siapa yang melihatnya, seperti dia mengawalnya.", facts: () => [["ditarik oleh", "Duke seorang"]] },
  duke: { text: "Duke: segala yang dikatakannya tentang isterinya mendedahkan cemburu, kesombongan dan kekejamannya sendiri.", facts: () => M.SAYS.map(w => [w.said, w.shows]) },
  envoy: { text: "Utusan Count yang anak perempuannya hendak dikahwini Duke. Dia tidak pernah bercakap; ancaman puisi itu ditujukan kepada anak perempuan tuannya.", facts: () => [['business', "maskahwin"]] },
  words: { text: "Kata-katanya: kenyataan tentang Duchess (biru) kembali sebagai pendedahan tentang Duke (merah).", facts: s => { const t = M.turn(s, 'speaker', M.SAYS.length); return [["katanya", M.SAYS[t.k].said], ["ia menunjukkan", M.SAYS[t.k].shows]]; } },
  pavement: { text: "Kaki lima: tempat penutur berdiri, memandang ke atas.", facts: () => [['speaker', "“We people on the pavement”"]] },
  town: { text: "Penduduk bandar: “we” dalam puisi itu. Setiap butiran tentang Cory milik mereka.", facts: () => [['they', "bekerja, menunggu, hidup tanpa"]] },
  pedestal: { text: "Jangkaan: dibina baris demi baris daripada huraian penduduk bandar tentang Cory, dan ditinggalkan kosong oleh baris terakhir.", facts: () => M.CORY.map((c, i) => [`block ${i + 1}`, c.words]) },
  cory: { text: "Richard Cory, dilihat hanya dari luar.", facts: () => [["baris terakhir", "“Went home and put a bullet through his head.”"]] },
  gaze: { text: "Pandangan penduduk bandar: perspektif mereka ialah satu-satunya yang diberikan puisi.", facts: () => [] },
  cmpfloor: { text: "Dua perbandingan dalam satu ayat A Christmas Carol.", facts: () => M.COMPARE.map(c => [c.from, c.words]) },
  flint: { text: "Batu api: keras dan tajam, dan batu yang memercikkan api daripada keluli. Perbandingan itu mengandungi bayangan tentang apa yang boleh menjadi Scrooge.", facts: () => [['traits', M.COMPARE[0].traits.join(', ')]] },
  oyster: { text: "Tiram: tertutup dalam cangkerangnya. Tertutup bukan kosong.", facts: () => [['traits', M.COMPARE[1].traits.join(', ')]] },
  scrooge2: { text: "Scrooge, watak yang dibandingkan: perbandingan itu ialah perspektif pencerita terhadapnya.", facts: () => [] },
  traits: { text: "Sifat yang dibawa oleh setiap perbandingan kepada Scrooge.", facts: () => M.COMPARE.map(c => [c.from, c.traits.join(', ')]) },
  chapel: { text: "Raja bersendirian ketika berdoa, satu-satunya detik dalam drama itu apabila Hamlet boleh membunuhnya tanpa pengawal.", facts: () => [['scene', "Babak 3, Adegan 3"]] },
  claudius: { text: "Claudius, melutut. Selepas Hamlet pergi dia bangun: “My words fly up, my thoughts remain below. / Words without thoughts never to heaven go.”", facts: () => [["benar-benar berdoa?", 'no']] },
  hamlet: { text: "Hamlet: dia mempunyai peluang dan tidak mengambilnya. Motif yang dinyatakannya dan motif yang disimpulkan pembaca boleh berbeza.", facts: s => [['now', M.motiveStep(M.U(s, 'motive')) || '…']] },
  sword: { text: "Pedang: diangkat (“And now I’ll do’t”), kemudian diturunkan (“Up, sword”).", facts: () => [['used', "bukan di sini"]] },
  paths: { text: "Dua jalan: bertindak sekarang, atau menunggu. Ketidaktindakan ialah pilihan, dan bukti motif.", facts: () => [['taken', 'wait'], ["sebab yang dinyatakan", "untuk melaknatnya, bukan menghantarnya ke syurga"]] },
  scroogeArc: { text: "Scrooge: watak dinamik. Ketinggiannya ialah pembacaan kemurahan hatinya, stave demi stave, dilukis untuk rajah.", facts: s => { const x = M.arcX(M.U(s, 'arc')); return [['stave', `${Math.min(Math.floor(x), M.STAVES)}`], ['first', "“kept the coal-box”"], ['last', "“Make up the fires”"]]; } },
  fredArc: { text: "Fred: watak statik, ceria dari baris pertama hingga terakhir.", facts: () => [["baris pertama", "“A merry Christmas, uncle!”"]] },
  room3: { text: "Bilik Louise Mallard, dengan tingkap terbuka dan kerusi berlengan yang menghadapnya.", facts: () => [['outside', "pokok “all aquiver with the new spring life”"]] },
  louise: { text: "Louise Mallard: apa yang dirasainya di dalam, diri yang “would live for herself.”", facts: s => [['now', M.hourStep(M.U(s, 'shell')).step]] },
  circ: { text: "Keadaannya, perubahan luaran: isteri, kemudian balu, kemudian isteri semula.", facts: s => [['now', M.hourStep(M.U(s, 'shell')).outer || '—']] },
  spring: { text: "Melalui tingkap: “the delicious breath of rain,” burung pipit, “patches of blue sky.” Latar membawa perubahan dalaman masuk.", facts: () => [] },
  news: { text: "Berita: nama Brently Mallard “leading the list of ‘killed.’”", facts: () => [["dibawa oleh", "kakaknya Josephine, dan Richards"]] },
  brently: { text: "Brently Mallard, yang “had been far from the scene of the accident, and did not even know there had been one.”", facts: () => [["pengakhiran", "“the joy that kills”"]] },
  quest: { text: "Pencarian budak lelaki dalam “Araby”: betapa terang ia kelihatan baginya, pembacaan yang dilukis untuk rajah. Ia mendaki, kemudian jatuh dalam satu ayat.", facts: s => { const t = M.arabyT(M.U(s, 'epiphany')); return [['now', t >= M.EPIPHANY_T ? "selepas epifani" : 'before']]; } },
  gradual: { text: "Sebagai kontras: rupa perubahan beransur-ansur. Epifani ialah penurunan, bukan cerun.", facts: () => [] },
  lamp: { text: "Cahaya di dewan: “I heard a voice call from one end of the gallery that the light was out.”", facts: () => [['then', "epifani"]] },
  woods: { text: "Hutan “A White Heron”: rumah Sylvia dan burung heron.", facts: () => [['source', "Jewett (1886)"]] },
  sylvia: { text: "Sylvia, protagonis: berumur sembilan tahun, di rumah dalam hutan, dan terperangkap antara dua kesetiaan.", facts: () => [["pilihannya", 'silence']] },
  other: { text: "Watak lain sebagai antagonis: pemburu muda, baik hati dan menawan, yang mahukan burung heron untuk koleksinya.", facts: () => [["dia menawarkan", "“ten dollars”"]] },
  group: { text: "Kolektif sebagai antagonis: “the great world,” yang menghulurkan tangannya kepadanya buat kali pertama.", facts: () => [['note', 'a group or force can function as a character']] },
  nature: { text: "Alam sebagai antagonis: ribut, laut, kesejukan. Dalam cerita ini alam ialah sekutu Sylvia; di tempat lain ia penentang.", facts: () => [] },
  self: { text: "Diri sebagai antagonis: konflik dalaman. Keinginan Sylvia menyenangkan hatinya berlawanan dengan kesetiaannya kepada burung heron.", facts: () => [["kata-katanya", "“No, she must keep silence!”"]] },
  opposition: { text: "Penentangan: kuasa yang menolak protagonis, daripada jenis antagonis mana pun yang ditunjukkan oleh giliran itu.", facts: s => { const t = M.turn(s, 'opponents', M.OPPOSE.length); return [['now', M.OPPOSE[t.k].name], ['here', M.OPPOSE[t.k].ex]]; } },
  balance: { text: "Nilainya dalam neraca: harga pemburu berlawanan nyawa burung heron. Konflik antara watak timbul daripada sistem nilai yang berbeza.", facts: () => [['his', M.VALUES.hunter], ['hers', M.VALUES.sylvia]] },
  court2: { text: "Elsinore: dua anak lelaki, dua bapa yang mati, satu drama.", facts: () => [['source', "Hamlet (c. 1600)"]] },
  hamletF: { text: "Hamlet: watak yang diterangi oleh watak pembanding. Renungannya kelihatan melalui kontras dengan kepantasan Laertes.", facts: () => [["menjawab dengan", M.FOILS.hamlet.trait]] },
  laertes: { text: "Laertes, watak pembanding: kesalahan yang sama, tanpa sedikit pun keraguan.", facts: () => [["menjawab dengan", M.FOILS.laertes.trait], ['says', M.FOILS.laertes.words]] },
  mirror: { text: "Kontras: serupa dalam sebab, bertentangan dalam jawapan. Hamlet: “by the image of my cause I see / The portraiture of his.”", facts: () => [['shared', M.SHARED.join('; ')]] },
  sharedc: { text: "Apa yang mereka kongsi: watak pembanding memerlukan persamaan sebelum perbezaannya dapat kelihatan.", facts: () => M.SHARED.map(t => ['both', t]) },
  bars: { text: "Bagaimana masing-masing menjawab kesalahan itu: kepantasan bertindak dan renungan, dilukis sebagai palang. Pembacaan, bukan ukuran.", facts: () => [["Laertes", M.FOILS.laertes.trait], ["Hamlet", M.FOILS.hamlet.trait]] },
  quay: { text: "Dermaga di North Wall, Dublin: stesen “full of soldiers with brown baggages.”", facts: () => [["menuju ke", "Buenos Ayres"]] },
  railing: { text: "Railing besi: apa yang dipegangnya sebagai ganti tangan Frank.", facts: () => [["tindakannya", "“Her hands clutched the iron in frenzy.”"]] },
  ship: { text: "Kapal, “with illumined portholes,” yang belayar tanpanya.", facts: () => [["wisel kapal", "“long mournful”"]] },
  eveline: { text: "Eveline: apa yang dilakukannya, berlawanan apa yang difikirkannya.", facts: s => [['now', M.tornU(M.U(s, 'torn')).grip > 0.5 ? "memegang railing" : "memikirkan pelarian"]] },
  frank: { text: "Frank, seorang kelasi, yang “had a home waiting for her” di Buenos Ayres.", facts: () => [["katanya", '“Come!”']] },
  thoughts: { text: "Fikiran peribadinya: hujah untuk pergi. Ia pergi ke kapal; dia tidak.", facts: () => M.THOUGHTS.map(t => ["dia fikir", t]) },
  jardins: { text: "Jardins Publiques pada hari Ahad: pancaragam, bangku, orang ramai.", facts: () => [['source', "Mansfield, “Miss Brill” (1920)"]] },
  company: { text: "Kumpulan: kumpulan yang Miss Brill bayangkan dia termasuk di dalamnya. Apabila dia pergi, ia tertutup tanpanya.", facts: s => [['now', M.ringStep(M.U(s, 'ring')).step]] },
  brill: { text: "Miss Brill, yang mengajar bahasa Inggeris dan membaca akhbar untuk seorang pesakit, dan percaya dia mempunyai “a part” dalam persembahan hari Ahad.", facts: () => [["dia telah menghakimi", "“odd, silent, nearly all old”"]] },
  couple: { text: "Budak lelaki dan perempuan itu: baginya, “the hero and heroine, of course.” Bagi mereka, dia menghalang.", facts: () => [["perkataan mereka untuknya", "“that stupid old thing”"]] },
  remark: { text: "Kenyataan yang mengecualikannya, dan simile yang mengejek bulunya: “exactly like a fried whiting.”", facts: () => [] },
  room2: { text: "Biliknya, “like a cupboard”: perkataannya sendiri untuk tempat asal orang tua itu nampaknya.", facts: () => [['she', "duduk di situ lama"]] },
  furbox: { text: "Kotak tempat bulu itu dikeluarkan. Dia menyimpan bulu itu “without looking,” dan mendengar tangisan dari kotak itu.", facts: s => [['now', M.ringStep(M.U(s, 'ring')).step]] },
  passage2: { text: "Perenggan terakhir “Miss Brill,” satu palang bagi setiap baris; baris yang ditanda ialah bukti.", facts: () => M.CLAIM_EV.map(w => ['detail', `“${w}”`]) },
  essay: { text: "Bukti dan ulasan: setiap butiran, dipilih dan diterangkan. Baris terbesar rubrik.", facts: () => [['points', `${R[1].pts} of ${E.points}`]] },
  thesis: { text: "Tesis: tafsiran yang boleh dipertahankan yang disokong oleh bukti.", facts: () => [['points', `${R[0].pts}`], ['here', "impiannya untuk diterima musnah, dan dia menyembunyikan luka itu"]] },
  soph: { text: "Kecanggihan: kerumitan, dikekalkan. Di sini, ironi bahawa dia dihakimi seperti dia menghakimi orang lain.", facts: () => [['points', `${R[2].pts}`]] },
};
