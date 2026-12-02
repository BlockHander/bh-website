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
const rubric = `<table class="data"><tr><th>baris</th><th>poin</th><th>yang mendapatkannya</th></tr>${R.map(r => `<tr><td>${r.row}</td><td>${r.pts}</td><td>${r.what}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Bab 1", title: "Karakter", sub: "perspektif, motif, dan perubahan",
    body: `
      <p class="lede">Seorang tokoh dibangun dari kata-kata. Semua yang kamu ketahui tentang seorang tokoh diberitahukan kepadamu lewat deskripsi, sebaris dialog, atau tindakan yang dilaporkan, dan seseorang memilih untuk memberitahumu.</p>
      <p>Figur ini menunjukkannya dalam skala kecil. Sebuah bagian dari <i>A Christmas Carol</i> adalah selembar kertas; baris-barisnya adalah batangnya. Baris yang ditandai membawa bukti: apa yang dikatakan narator tentang Scrooge, apa yang dikatakan Scrooge, apa yang dilakukan Scrooge. Setiap detail bergerak ke bidak dan mengisinya, dan pada akhirnya ia mendapat sudut pandangnya sendiri, yaitu kerucut: cara ia melihat dunianya.</p>
      <p>AP English Literature menyebut gagasan besar ini <b>Tokoh</b> (Character), dan pemahaman abadinya menjadi rencana bab ini: tokoh dalam sastra memungkinkan pembaca mempelajari dan menjelajahi beragam nilai, keyakinan, asumsi, bias, dan norma budaya yang diwakili oleh tokoh-tokoh itu. Kamu akan membaca bagaimana detail mengungkap seorang tokoh; apa itu perspektif dan apa yang membentuknya; bagaimana seorang pembicara membuka dirinya sendiri; harapan yang dibangun oleh sebuah deskripsi; perbandingan; motif; tokoh yang berubah dan tokoh yang tidak; epiphany (epifani); protagonis, antagonis, dan foil (tokoh pembanding); pikiran yang bertentangan dengan tindakan; tokoh di dalam atau di luar kelompok; dan bagaimana seorang tokoh menjawab akhir cerita. Halaman terakhir mengubah semuanya menjadi sebuah esai.</p>
      <p>Pada ujian, soal tentang tokoh berjumlah ${E.charLo}–${E.charHi}% dari ${E.mcq} soal pilihan ganda (${E.mcqMin} menit, ${E.mcqWeight}% dari nilai). Tokoh juga menjadi pokok banyak soal Prose Fiction Analysis, salah satu dari ${E.frq} esai (${E.frqMin} menit seluruhnya, ${E.frqWeight}%). Contoh di sini berasal dari fiksi pendek, puisi, dan drama, seperti bagian teks pada ujian. Kamu tidak akan diminta menyebut arketipe tokoh; kamu akan ditanya apa yang ditunjukkan sebuah detail dan mengapa itu penting.</p>`,
    cam: { target: [ST.reveal + 0.2, 2.6, 0], az: -8, el: 10, dist: 54 }, lit: 'evidence', look: {}, scene: 'reveal',
    fig: "Tokoh yang dibangun dari bukti",
  },
  {
    kicker: "1.A", title: "Bagaimana teks mengungkap seorang tokoh", sub: "deskripsi, dialog, dan perilaku, serta siapa yang menyampaikannya",
    body: `
      <p class="lede">Description, dialogue and behavior reveal characters to readers. Here are all three, from the first pages of <i>A Christmas Carol</i>.</p>
      ${prose([`Oh! But he was a tight-fisted hand at the grind-stone, Scrooge! a squeezing, wrenching, grasping, scraping, clutching, covetous, old sinner! Hard and sharp as flint, from which no steel had ever struck out generous fire; secret, and self-contained, and solitary as an oyster.`], "Charles Dickens, A Christmas Carol (1843), Stave One: deskripsi")}
      ${prose([M.CAROL.dialogue], "sama: dialog, untuk “A merry Christmas, uncle!” dari keponakannya")}
      ${prose([M.CAROL.behavior], "sama: perilaku")}
      <ul>
        <li><b>Description</b> tells you directly. Five participles pile up (“squeezing, wrenching, grasping, scraping, clutching”), every one a hand closing on something.</li>
        <li><b>Dialogue</b> shows you. Two words answer a Christmas greeting, and they dismiss it.</li>
        <li><b>Behavior</b> lets you infer. No one calls him cruel to his clerk; he simply keeps the coal.</li>
      </ul>
      <p><b>Who describes</b> matters too: a description may come from a speaker, a narrator, other characters, or the character himself. Here the narrator judges openly (“old sinner!”). A character’s own description of himself, or another character’s description of him, has to be weighed: who is talking, and what do they want? Every detail tied to a character, even the coal, adds to your reading of him.</p>
      <p>On the exam the stems read “The description of Scrooge in lines 1–3 chiefly serves to,” or “Scrooge’s reply to his nephew primarily reveals.” The traps: an answer true of Scrooge but not of <i>these</i> lines, and an answer that turns a detail into a fact about the plot.</p>
      ${essay("Dickens pertama-tama mendeskripsikan Scrooge dengan rentetan kata kerja menggenggam, lalu membiarkan dia menegaskannya dalam dua kata, sehingga ketika kita melihat sebongkah batu bara milik juru tulis itu, kita membaca kekejamannya tanpa diberi tahu.")}`,
    cam: { target: [ST.reveal + 0.4, 2.8, 0], az: 6, el: 8, dist: 56 }, lit: 'passage', look: {}, scene: 'reveal',
    fig: "Deskripsi, dialog, perilaku",
  },
  {
    kicker: "1.A", title: "Perspektif", sub: "bagaimana seorang tokoh memahami keadaannya",
    body: `
      <p class="lede">Perspective is how narrators, characters or speakers understand their circumstances; it is informed by background, personality traits, biases and relationships.</p>
      ${prose([`… his friend Mr. Darcy soon drew the attention of the room by his fine, tall person, handsome features, noble mien, and the report, which was in general circulation within five minutes after his entrance, of his having ten thousand a year. The gentlemen pronounced him to be a fine figure of a man, the ladies declared he was much handsomer than Mr. Bingley, and he was looked at with great admiration for about half the evening, till his manners gave a disgust which turned the tide of his popularity; for he was discovered to be proud, to be above his company, and above being pleased …`], "Jane Austen, Pride and Prejudice (1813), Bab 3")}
      <p>Read each view as the product of its viewer. The room admires Darcy as long as his money is the news, then turns on him. Mrs. Bennet’s dislike, Austen says, was “sharpened into particular resentment by his having slighted one of her daughters”: a relationship shapes the perspective. Elizabeth overhears him call her “tolerable: but not handsome enough to tempt <i>me</i>,” and is left “with no very cordial feelings towards him.” Darcy has a perspective too, and his remark shows it: his pride, his bad mood, his sense of rank.</p>
      <p>A perspective is both <b>shaped and revealed</b> by relationships, setting, events and ideas. Different perspectives reveal different information and lead to different readings; the figure shows four cones aimed at one man, each seeing something else. And a perspective may shift: many chapters later Elizabeth cries, “Till this moment, I never knew myself.”</p>
      <p>Exam stems: “The narrator’s description of the company’s opinion suggests,” or “Elizabeth’s view of Darcy is shaped chiefly by.” Distinguish the character’s perspective from the narrator’s: Austen’s narrator lets us see the room’s fickleness that the room cannot see.</p>
      ${essay("Austen membiarkan seluruh pertemuan itu menilai Darcy dalam satu malam, dan cepatnya penilaian itu berbalik, dari “a fine figure of a man” menjadi “the proudest, most disagreeable man in the world,” menyingkap betapa penilaian mereka bergantung pada pangkat dan harga diri yang terluka.")}`,
    cam: { target: [ST.cones + 0.4, 2.2, 0.4], az: -6, el: 16, dist: 54 }, lit: 'views', look: {}, scene: 'cones',
    fig: "Empat cara melihat Darcy",
  },
  {
    kicker: "1.A", title: "Seorang pembicara membuka dirinya sendiri", sub: "pilihan kata, detail, dan bentuk sebuah pikiran",
    body: `
      <p class="lede">Characters reveal their perspectives and biases through the words they use, the details they give, the organization of their thinking, their decisions and their actions.</p>
      ${poem(["She had", "A heart—how shall I say?—too soon made glad,", "Too easily impressed; she liked whate’er", "She looked on, and her looks went everywhere."], "Robert Browning, “My Last Duchess” (1842), baris 21–24", 21)}
      ${poem(["… as if she ranked", "My gift of a nine-hundred-years-old name", "With anybody’s gift."], "sama, baris 32–34", 32)}
      ${poem(["Oh, sir, she smiled, no doubt,", "Whene’er I passed her; but who passed without", "Much the same smile? This grew; I gave commands;", "Then all smiles stopped together."], "sama, baris 43–46", 43)}
      <p>The Duke of Ferrara is showing a portrait of his late wife to the envoy of a Count whose daughter he means to marry. Everything he says about her comes back as a fact about him. “Too soon made glad” blames her for being happy; “her looks went everywhere” is jealousy; the “nine-hundred-years-old name” is the gift he thinks should outrank a bough of cherries. The <b>organization</b> of his thinking gives him away as well: he hesitates (“how shall I say?”), interrupts himself, then states the most terrible fact in a few flat words, “I gave commands; / Then all smiles stopped together,” and moves straight on to the dowry.</p>
      <p>Because a speaker is often the only source of the story, a reader’s understanding of any character in it depends on that speaker’s perspective. We never hear the Duchess. We see her only through a man who, it seems, had her killed, and what he resents in her (warmth, gratitude, delight) is exactly what makes her sympathetic to us.</p>
      <p>Exam stems: “The speaker’s attitude toward the Duchess is best described as,” “The parenthetical ‘how shall I say?’ suggests.” The trap is to take him at his word.</p>
      ${essay("Sang Duke bermaksud menggambarkan seorang istri yang tak pantas, tetapi sintaksisnya yang tersendat dan kebanggaannya pada “a nine-hundred-years-old name” justru menggambarkan seorang pria yang tak tahan menjadi satu kesenangan di antara banyak kesenangan.")}`,
    cam: { target: [ST.speaker + 0.2, 2.8, 0], az: -10, el: 10, dist: 56 }, lit: 'words', look: {}, scene: 'speaker',
    fig: "Apa yang ia katakan tentangnya",
  },
  {
    kicker: "1.A", title: "Harapan, terpenuhi atau patah", sub: "apa yang dijanjikan sebuah deskripsi",
    body: `
      <p class="lede">The description of a character creates expectations for that character’s behavior; whether the character meets them shapes a reader’s interpretation.</p>
      ${poem(["Whenever Richard Cory went down town,", "We people on the pavement looked at him:", "He was a gentleman from sole to crown,", "Clean favored, and imperially slim.", "|And he was always quietly arrayed,", "And he was always human when he talked;", "But still he fluttered pulses when he said,", "“Good-morning,” and he glittered when he walked.", "|And he was rich,—yes, richer than a king,—", "And admirably schooled in every grace:", "In fine, we thought that he was everything", "To make us wish that we were in his place.", "|So on we worked, and waited for the light,", "And went without the meat, and cursed the bread;", "And Richard Cory, one calm summer night,", "Went home and put a bullet through his head."], "Edwin Arlington Robinson, “Richard Cory” (1897)")}
      <p>Fourteen lines build an expectation, block by block, as the figure stacks them: a gentleman, slim, gracious, rich, “everything.” The last line breaks it. The break sends you back to reread, and the rereading is the point: every detail came from “we people on the pavement,” who saw only his surface. The details associated with him are the town’s envy, not his life. The ending does not reveal a secret about Cory; it reveals what the town never knew.</p>
      <p>Expectations can also be met. When Scrooge, described as “solitary as an oyster,” refuses his nephew’s dinner, the description is confirmed, and the confirmation is what makes his later change a surprise.</p>
      <p>Exam stems: “The final two lines primarily serve to,” “The speaker’s use of ‘we’ emphasizes.” The trap answer reads the ending as the town’s judgment of Cory; it is a judgment of the town’s way of seeing.</p>
      ${essay("Robinson membiarkan kota itu membangun Cory dari permukaan (“imperially slim,” “richer than a king”) sehingga bunuh dirinya mendakwa bukan keputusasaan rahasianya, melainkan kegagalan mereka membayangkannya.")}`,
    cam: { target: [ST.pedestal - 0.4, 2.8, 0.4], az: -8, el: 18, dist: 52 }, lit: 'pedestal', look: {}, scene: 'pedestal',
    fig: "Harapan, dibangun dan dipatahkan",
  },
  {
    kicker: "1.A", title: "Perbandingan", sub: "apa yang dikatakan sebuah perbandingan tentang kedua sisinya",
    body: `
      <p class="lede">When narrators, characters or speakers compare a character to something or someone else, they reveal their perspective on that character, and may reveal something innate about the character.</p>
      ${prose(["Hard and sharp as flint, from which no steel had ever struck out generous fire; secret, and self-contained, and solitary as an oyster."], "Charles Dickens, A Christmas Carol (1843), Stave One")}
      <p>Two comparisons, two kinds of trait. Flint gives <b>hard</b> and <b>sharp</b>. The oyster gives <b>secret</b>, <b>self-contained</b>, <b>solitary</b>. But each also carries more than the narrator states. Flint is the stone that makes fire when steel strikes it: “no steel had <i>ever</i>” struck generous fire from Scrooge, which leaves open that some steel could. An oyster is closed, not empty. The comparisons judge him, and they also hint at what the Spirits will find.</p>
      ${prose(["“It’s her fu-fur which is so funny,” giggled the girl. “It’s exactly like a fried whiting.”"], "Katherine Mansfield, “Miss Brill” (1920)")}
      <p>A comparison made by a character tells you about the one who makes it. The girl’s simile is cruel, and that is the point: it reveals her more than it reveals Miss Brill. When the Duke says his wife thanked men “as if she ranked / My gift of a nine-hundred-years-old name / With anybody’s gift,” the comparison is his, and it reveals his pride.</p>
      <p>Exam stems: “The comparison in line 4 suggests that,” “The simile ‘solitary as an oyster’ emphasizes.” Ask two questions of every comparison: what does it say about the character, and what does it say about the one comparing?</p>
      ${essay("Dengan membuat Scrooge “hard and sharp as flint,” Dickens mengutuknya dan diam-diam menjanjikan pertobatannya, karena batu api adalah batu yang memercikkan api.")}`,
    cam: { target: [ST.oyster, 2.2, 0], az: -4, el: 10, dist: 52 }, lit: 'traits', look: {}, scene: 'oyster',
    fig: "Batu api dan tiram",
  },
  {
    kicker: "1.A", title: "Motif", sub: "membaca tindakan dan ketiadaan tindakan",
    body: `
      <p class="lede">Readers can infer a character’s motives from that character’s actions or inactions. Characters’ choices, in speech, action and inaction, reveal what they value.</p>
      ${poem(["Now might I do it pat, now he is praying.", "And now I’ll do’t. And so he goes to heaven;", "And so am I reveng’d. That would be scann’d:", "A villain kills my father, and for that", "I, his sole son, do this same villain send", "To heaven."], "William Shakespeare, Hamlet (c. 1600), Act 3, Scene 3")}
      ${poem(["Up, sword, and know thou a more horrid hent:", "When he is drunk asleep; or in his rage …"], "sama")}
      <p>Hamlet finds Claudius alone, kneeling, and does not kill him. He gives a motive: killed at prayer, Claudius would go to heaven, and Hamlet wants him damned. But inaction is evidence too, and readers have long asked whether the stated motive is the real one. Is it the cold logic of revenge, or another of the delays that fill the play, a conscience looking for a reason? The scene then gives the audience something Hamlet cannot know: Claudius rises and says, “My words fly up, my thoughts remain below.” He was not truly praying. The reason for waiting was false.</p>
      <p>A character’s significance often shows in their <b>agency</b>, what they choose to do or refuse to do, and in nuanced description. The figure lays out the two courses and lights the one he takes.</p>
      <p>Exam stems: “Hamlet’s decision not to act primarily reveals,” “Which of the following best describes Hamlet’s reasoning?” A strong answer separates the motive a character <i>states</i> from the motive his actions <i>suggest</i>, and lets the passage decide how far to trust him.</p>
      ${essay("Hamlet membiarkan Raja yang berlutut itu hidup dengan alasan yang begitu rumit hingga terdengar seperti dalih, dan pengakuan Claudius, “my thoughts remain below,” mengubah alasan itu menjadi ironi paling kejam dalam lakon ini.")}`,
    cam: { target: [ST.motive - 0.8, 2.4, 0.6], az: -8, el: 12, dist: 56 }, lit: 'paths', look: {}, scene: 'motive',
    fig: "Bertindak sekarang, atau menunggu",
  },
  {
    kicker: "1.B", title: "Tokoh dinamis dan statis", sub: "siapa yang berubah, siapa yang tetap, dan apa artinya",
    body: `
      <p class="lede">A dynamic character develops over the narrative and often makes choices that shape its climax or resolution. Some characters remain unchanged, or largely unaffected by events.</p>
      ${prose(["“I will honour Christmas in my heart, and try to keep it all the year.”"], "Charles Dickens, A Christmas Carol (1843), Stave Four")}
      ${prose(["Scrooge was better than his word. He did it all, and infinitely more; and to Tiny Tim, who did NOT die, he was a second father."], "sama, Stave Five")}
      <p>The figure plots a reading of Scrooge’s generosity stave by stave (a reading, not a measurement). His line climbs; the change is the plot, and his choices make the ending: Tiny Tim lives because Scrooge acts. His nephew Fred is <b>static</b>: cheerful in Stave One (“A merry Christmas, uncle!”) and cheerful at the end. Static is not a flaw. Fred’s steadiness is the standard Scrooge finally meets.</p>
      <p>Change can be <b>external</b> (health, wealth, position) or <b>internal</b> (psychological, emotional), and one can lead to the other. Scrooge’s inner change shows in outer acts, and the book draws the line for us: the man who “kept the coal-box in his own room” now shouts “Make up the fires.”</p>
      <p><b>Minor characters</b> often stay unchanged because the narrative does not focus on them; they may exist to advance the plot or to interact with major characters. Readers’ interpretations often turn on whether a character changes, and on what that change, or its absence, means.</p>
      <p>Exam stems: “Over the course of the passage, the character’s attitude shifts from … to,” “The contrast between the character’s behavior at the beginning and at the end emphasizes.” Name both ends of a change and the cause.</p>
      ${essay("Fred tidak pernah berubah, dan itulah mengapa ia penting: sambutannya yang tak berubah mengukur sejauh mana Scrooge harus melangkah untuk menerimanya.")}`,
    cam: { target: [ST.arc + 2.6, 2.8, 0], az: -4, el: 4, dist: 48 }, lit: 'scroogeArc', look: {}, scene: 'arc',
    fig: "Satu garis menanjak, satu tetap datar",
  },
  {
    kicker: "1.B", title: "Perubahan karena keadaan", sub: "peristiwa luar, perubahan batin",
    body: `
      <p class="lede">Changes in a character’s circumstances may lead to changes in that character. Often the change emerges directly from a conflict of values in the narrative.</p>
      ${prose(["Now her bosom rose and fell tumultuously. She was beginning to recognize this thing that was approaching to possess her, and she was striving to beat it back with her will—as powerless as her two white slender hands would have been. When she abandoned herself a little whispered word escaped her slightly parted lips. She said it over and over under her breath: “free, free, free!”"], "Kate Chopin, “The Story of an Hour” (1894)")}
      <p>Louise Mallard is told that her husband has died in a railroad disaster. That is an <b>external</b> change: in one telegram, wife becomes widow. Alone at an open window, among “the new spring life,” she feels an <b>internal</b> one: “There would be no one to live for her during those coming years; she would live for herself.” The conflict of values is in the story’s own words: love against “this possession of self-assertion which she suddenly recognized as the strongest impulse of her being.”</p>
      <p>Then the outer change is undone. Brently Mallard walks in, never near the accident, and she dies. The doctors say “she had died of heart disease—of the joy that kills.” The reader knows better: the inner change could not survive the return of the old circumstance. The figure draws the circumstance as a translucent shell (wife, widow, wife) and the inner change as a red core that the shell’s return extinguishes.</p>
      <p>Exam stems: “The open window primarily serves to,” “The final sentence is ironic because.” Keep cause and effect in order: what changed outside, what changed inside, and which caused which.</p>
      ${essay("Chopin membiarkan perubahan luar membebaskan Louise Mallard secara batin, lalu membalikkan perubahan luar itu dalam satu kalimat, dan diagnosis para dokter, “the joy that kills,” menunjukkan betapa sedikitnya orang di sekitarnya bisa membayangkan apa yang ia hilangkan.")}`,
    cam: { target: [ST.shell, 2.8, 0], az: -6, el: 10, dist: 50 }, lit: 'louise', look: {}, scene: 'shell',
    fig: "Janda, bebas, istri",
  },
  {
    kicker: "1.B", title: "Epiphany (epifani)", sub: "realisasi mendadak",
    body: `
      <p class="lede">Characters can change gradually, or suddenly, through a moment of realization, an <b>epiphany</b>. An epiphany lets a character see things in a new light and is often tied to a central conflict.</p>
      ${prose(["Gazing up into the darkness I saw myself as a creature driven and derided by vanity; and my eyes burned with anguish and anger."], "James Joyce, “Araby,” Dubliners (1914): kalimat terakhir")}
      <p>The boy in “Araby” has made a quest of his crush. Her name is “like a summons to all my foolish blood”; carrying his aunt’s parcels through the market, “I imagined that I bore my chalice safely through a throng of foes.” He reaches the bazaar late, hears a shop girl’s small talk with two young men, and the hall goes dark: “the light was out.” Then the sentence above. The figure plots a reading of how bright the quest looks to him, rising through the story and dropping to the floor in one sentence. A gradual change (the faint line) would slope; an epiphany falls.</p>
      <p>An epiphany may affect the plot by causing a character to act on the sudden realization. Elizabeth Bennet’s (“Till this moment, I never knew myself”) changes how she treats Darcy and drives the rest of <i>Pride and Prejudice</i>. The boy’s comes on the last line, so its consequence is left to the reader.</p>
      <p>Exam stems: “The final paragraph marks a shift from … to,” “In context, ‘driven and derided by vanity’ suggests that the narrator.” Notice that an older narrator is looking back at a younger self: the realization is the boy’s, the words for it the man’s.</p>
      ${essay("Joyce membangun tugas si anak laki-laki menjadi perang salib, “my chalice … through a throng of foes,” sehingga satu aula gelap dan beberapa kata yang terdengar tak sengaja dapat meruntuhkan seluruh romansa dalam satu kalimat.")}`,
    cam: { target: [ST.epiphany + 0.2, 3.0, 0], az: -4, el: 4, dist: 50 }, lit: 'quest', look: {}, scene: 'epiphany',
    fig: "Sebuah pencarian, dan saat ia jatuh",
  },
  {
    kicker: "1.C", title: "Protagonis dan antagonis", sub: "siapa atau apa yang menentang tokoh utama",
    body: `
      <p class="lede">The main character is the protagonist; the antagonist opposes the protagonist, and may be another character, the protagonist’s internal conflicts, a collective such as society, or nature. A group or force can function as a character.</p>
      ${prose(["No, she must keep silence! What is it that suddenly forbids her and makes her dumb? Has she been nine years growing and now, when the great world for the first time puts out a hand to her, must she thrust it aside for a bird’s sake?"], "Sarah Orne Jewett, “A White Heron” (1886)")}
      <p>Sylvia, a girl of nine living with her grandmother on a farm in the woods, meets a young hunter who collects birds, “stuffed and preserved, dozens and dozens of them,” and wants the white heron. “I would give ten dollars to anybody who could show it to me,” he says. She climbs a great pine at dawn, finds the nest, and then cannot tell him.</p>
      <p>Who is the antagonist? The hunter, as a character; also “the great world” he comes from, a collective with money and its own values; and, in the end, Sylvia herself, since the struggle is between her wish to please him and her loyalty to the heron. The figure turns each kind of opponent toward her in turn.</p>
      <p>Protagonists and antagonists may represent <b>contrasting values</b>, and conflict among characters often arises from their different value systems. The hunter is “most kind and sympathetic,” yet Sylvia “could not understand why he killed the very birds he seemed to like so much.” His values put a price on the heron; hers do not. The figure’s balance weighs “ten dollars” against the heron’s life.</p>
      <p>Exam stems: “The conflict in the passage is primarily between,” “The young man and Sylvia differ chiefly in.” A trap answer makes the hunter a villain; Jewett makes him likable, which is what makes Sylvia’s choice hard.</p>
      ${essay("Jewett membuat sang pemburu baik hati, sehingga antagonis sejati Sylvia adalah kerinduannya sendiri, dan keheningannya menjadi pilihan atas nyawa si bangau dibandingkan “the great world” dan sepuluh dolarnya.")}`,
    cam: { target: [ST.opponents, 2.4, 0], az: -6, el: 16, dist: 56 }, lit: 'sylvia', look: {}, scene: 'opponents',
    fig: "Empat jenis penentang",
  },
  {
    kicker: "1.C", title: "Foil (tokoh pembanding)", sub: "kontras yang menerangi seorang tokoh",
    body: `
      <p class="lede">Foil characters (foils) illuminate, through contrast, the traits, attributes or values of another character.</p>
      ${poem(["How came he dead? I’ll not be juggled with.", "To hell, allegiance! Vows, to the blackest devil!", "Conscience and grace, to the profoundest pit!", "I dare damnation."], "William Shakespeare, Hamlet (c. 1600), Babak 4, Adegan 5: Laertes")}
      ${poem(["For by the image of my cause I see", "The portraiture of his."], "sama, Babak 5, Adegan 2: Hamlet, tentang Laertes")}
      <p>Laertes and Hamlet share a situation: each has a father killed, each is sworn to revenge. They answer it in opposite ways. Laertes storms the palace and throws conscience “to the profoundest pit”; asked what he would do to show himself his father’s son, he says, “To cut his throat i’ th’ church.” Hamlet, with the King at prayer, put up his sword. Set side by side, Laertes’ speed makes Hamlet’s reflection visible, and Hamlet’s scruples make Laertes’ recklessness frightening. Hamlet himself names the likeness: “by the image of my cause I see / The portraiture of his.”</p>
      <p>A foil works through likeness first: the more two characters share, the more their difference shows. Austen’s narrator marks a foil outright at the Meryton assembly: Bingley “danced every dance … What a contrast between him and his friend!”</p>
      <p>Exam stems: “The contrast between Laertes and Hamlet primarily serves to,” “Bingley functions in the passage chiefly to.” A foil answer names a trait of the main character that the contrast brings out, not merely the difference itself.</p>
      ${essay("Shakespeare memberi Laertes kesalahan yang sama dengan Hamlet tetapi tanpa keraguannya, dan kontras itu mengubah penundaan Hamlet dari kelemahan menjadi sesuatu yang lebih dekat pada hati nurani.")}`,
    cam: { target: [ST.foil, 2.6, 0], az: -6, el: 10, dist: 52 }, lit: 'mirror', look: {}, scene: 'foil',
    fig: "Sebab yang sama, dua jawaban",
  },
  {
    kicker: "1.E", title: "Pikiran melawan tindakan", sub: "nilai pribadi dan nilai yang diakui, serta kompleksitas",
    body: `
      <p class="lede">Inconsistencies between characters’ private thoughts and their actual behavior reveal tensions between private and professed values. A character’s competing, conflicting or inconsistent choices make a text complex.</p>
      ${prose(["She stood up in a sudden impulse of terror. Escape! She must escape! Frank would save her. He would give her life, perhaps love, too. But she wanted to live. Why should she be unhappy? She had a right to happiness."], "James Joyce, “Eveline,” Dubliners (1914)")}
      ${prose(["All the seas of the world tumbled about her heart. He was drawing her into them: he would drown her. She gripped with both hands at the iron railing."], "sama, di dermaga")}
      <p>Eveline has promised to leave Dublin with Frank, a sailor, for Buenos Ayres. Her thoughts run one way: “Escape! She must escape!” Her body runs the other: at the boat, she grips the railing and does not move. Neither is false. Her mind has another promise in it too (she promised her dying mother to keep the home together), and the prayer that comes out of her is “to show her what was her duty.” The figure lets her thoughts float toward the ship while her hands stay on the iron.</p>
      <p>The final image is the complexity made visible: “She set her white face to him, passive, like a helpless animal. Her eyes gave him no sign of love or farewell or recognition.” Is it fear, duty, wisdom about Frank, or paralysis? The story will not choose, and an essay should not pretend it does.</p>
      <p>Exam stems: “The contrast between Eveline’s thoughts and her actions at the quay suggests,” “The simile ‘like a helpless animal’ emphasizes.” The trap is an answer that resolves the tension (“she realizes Frank is deceiving her”) when the passage keeps it open.</p>
      ${essay("Joyce memberi Eveline setiap alasan untuk pergi lalu tubuh yang tidak mau pergi, sehingga makna cerita terletak pada jarak antara apa yang ia katakan kepada dirinya dan apa yang dilakukan tangannya.")}`,
    cam: { target: [ST.torn + 0.2, 2.4, 0], az: -6, el: 10, dist: 52 }, lit: 'thoughts', look: {}, scene: 'torn',
    fig: "Pikirannya pergi; ia tetap tinggal",
  },
  {
    kicker: "1.D", title: "Seorang tokoh dan sebuah kelompok", sub: "inklusi, eksklusi, dan apa yang diungkapkannya",
    body: `
      <p class="lede">To understand a character, examine how that character interacts with other characters, groups or forces. A character’s inclusion in a group, or exclusion from it, reveals the group’s attitude toward the character and possibly the character’s attitude toward the group.</p>
      ${prose(["They were all on the stage. They weren’t only the audience, not only looking on; they were acting. Even she had a part and came every Sunday. No doubt somebody would have noticed if she hadn’t been there; she was part of the performance after all."], "Katherine Mansfield, “Miss Brill” (1920)")}
      ${prose(["“But why? Because of that stupid old thing at the end there?” asked the boy. “Why does she come here at all—who wants her? Why doesn’t she keep her silly old mug at home?”"], "sama")}
      <p>Every Sunday Miss Brill sits in the public gardens, listens to the band, and watches the crowd. Earlier she has looked down on the old people on the benches: “odd, silent, nearly all old,” as if they had come “from dark little rooms or even—even cupboards!” Now she imagines herself inside the company, one actor among many. The young couple’s words put her out of it in one stroke.</p>
      <p>Both directions matter. The group’s attitude toward her is plain: “who wants her?” Her attitude toward the group is quieter and more revealing: she wanted to belong to people she had privately judged, and the couple’s word for her, “old,” is her word for them. The figure draws the company as a ring, puts her in it, and closes the ring when she leaves.</p>
      <p>Exam stems: “The boy’s question primarily serves to,” “Miss Brill’s view of the other people in the gardens suggests.” Keep apart what the group thinks of the character and what the character thinks of the group.</p>
      ${essay("Mansfield membiarkan Miss Brill menuliskan dirinya ke dalam keramaian hari Minggu, lalu menyerahkan putusannya kepada dua orang asing, yang “who wants her?” mengulang penilaian yang ia jatuhkan kepada semua orang lain.")}`,
    cam: { target: [ST.ring + 0.8, 2.0, 0.4], az: -4, el: 22, dist: 68 }, lit: 'company', look: {}, scene: 'ring',
    fig: "Di dalam rombongan, lalu keluar",
  },
  {
    kicker: "1.E", title: "Tanggapan terhadap akhir cerita", sub: "apa yang dilakukan tokoh ketika cerita berakhir",
    body: `
      <p class="lede">A character’s response to the resolution, in words or actions, reveals the character’s own values, and may be inconsistent with the character’s earlier behavior or perspective.</p>
      ${prose([M.BRILL_END], "Katherine Mansfield, “Miss Brill” (1920): paragraf terakhir")}
      <p>Read the response against the established pattern. Miss Brill’s Sundays are a ritual: the honey-cake, the almond that makes “a great difference,” the kettle lit “in quite a dashing way.” Now she passes the baker’s by. The room she goes home to is “like a cupboard,” the very word she used for the old people she pitied. She puts away the fur “without looking.” She does not say that she is hurt; the crying she hears comes, she thinks, from the box.</p>
      <p>Inconsistencies and unexpected developments affect how readers interpret the character, other characters, the plot, its conflicts, the narrator’s perspective and the setting. Here the break in routine tells us more than any statement could. The displaced sound of crying reveals what she values (her dignity, the fiction that keeps her going) and that she will not, or cannot, face the hurt directly. The same holds for Louise Mallard and Scrooge: the last thing a character does is evidence.</p>
      <p>Exam stems: “The final sentence suggests that Miss Brill,” “The detail that she ‘passed the baker’s by’ primarily indicates.” Ask what changed from the established pattern and what that change reveals.</p>
      ${essay("Miss Brill tidak pernah menyebut penghinaannya; ia melewatkan kue madu, menyimpan bulunya “without looking,” dan mendengar tangisannya, bukan tangisnya sendiri, dan pemindahan itu adalah tindakan penokohan terakhir dan paling tajam dalam cerita.")}`,
    cam: { target: [ST.ring + 1.0, 2.0, 0], az: 8, el: 14, dist: 68 }, lit: 'furbox', look: {}, scene: 'ring',
    fig: "Pulang ke kotak bulu",
  },
  {
    kicker: "1.E", title: "Dari tokoh ke klaim", sub: "mengubah pembacaan menjadi esai",
    body: `
      <p class="lede">Esai Prose Fiction Analysis sering menanyakan bagaimana seorang pengarang mengembangkan tokoh, hubungan, atau perspektif kompleks seorang tokoh. Esai ini dinilai dengan rubrik analitis, ${E.points} poin.</p>
      ${rubric}
      <p>Figur ini menyusun jawaban dari paragraf terakhir “Miss Brill.” Empat detail menjadi <b>bukti</b> (balok biru): “passed the baker’s by,” “like a cupboard,” “without looking,” “something crying.” Bukti bukan poin dengan sendirinya; komentar yang menjelaskan fungsi setiap detaillah yang mendapatkannya. Di atasnya bertumpu sebuah <b>tesis</b> (merah): klaim yang bisa dibantah seseorang, tentang apa yang ditunjukkan detail-detail itu. Tutup tipisnya adalah <b>sofistikasi</b>, di sini ironi bahwa ia dinilai seperti ia menilai orang lain.</p>
      <ul>
        <li><b>Tesis yang mendapat poin</b> adalah tafsiran yang dapat dipertahankan, bukan ringkasan: “Mansfield uses Miss Brill’s broken routine to show a woman protecting her dignity by refusing to name her pain.” Bukan: “Miss Brill goes to the park and is insulted.”</li>
        <li><b>Komentar</b> menjelaskan bagaimana setiap detail membangun klaim: “The room ‘like a cupboard’ returns her own phrase for the old people she pitied, so the insult she overheard has become her verdict on herself.”</li>
        <li><b>Sofistikasi</b> berasal dari ketegangan dan kompleksitas: nilai tokoh yang bersaing, ironi yang tidak dapat dilihat tokoh, tafsiran alternatif yang ditimbang, semuanya dipertahankan sepanjang esai, bukan ditempelkan di kalimat terakhirnya.</li>
      </ul>
      <p>Kebiasaan dari setiap halaman bab ini adalah metodenya: tanyakan siapa yang menyampaikan sebuah detail, perspektif apa yang membentuknya, apa yang dijanjikan atau dipatahkannya, apa yang dikatakan sebuah perbandingan tentang kedua sisinya, apa yang diungkapkan sebuah tindakan atau ketiadaan tindakan, dan apa yang berubah, atau tidak, pada akhirnya. Setiap jawaban adalah satu kalimat komentar.</p>`,
    cam: { target: [ST.claim - 0.2, 2.4, 0], az: -6, el: 10, dist: 52 }, lit: 'thesis', look: {}, scene: 'claim',
    fig: "Detail menjadi klaim",
  },
];

const ev = s => M.revealU(M.U(s, 'reveal'));
export const PLATES = {
  passage: { text: "Bagian teks: tiga kutipan pendek dari halaman-halaman awal A Christmas Carol, satu batang per baris. Baris yang ditandai membawa bukti.", facts: () => [['lines', `${M.CAROL_LINES.filter(l => l.text).length}`], ['kinds', M.KINDS.join(', ')]] },
  scrooge: { text: "Scrooge, diisi oleh bukti: pembaca hanya tahu apa yang disediakan bagian teks.", facts: s => [["bukti telah tiba", `${ev(s).fly.filter(f => f > 0.98).length} of ${M.EVIDENCE.length}`]] },
  evidence: { text: "Bukti dalam tiga jenis: deskripsi (bola), dialog (kubus), perilaku (silinder). Masing-masing bergerak dari baris tempatnya berada.", facts: () => M.EVIDENCE.map(e => [e.kind, `${e.words} → ${e.trait}`]) },
  view: { text: "Sudut pandangnya: perspektif adalah cara seorang tokoh memahami keadaannya, dibentuk oleh latar belakang, sifat, bias, dan hubungan.", facts: () => [] },
  assembly: { text: "Pertemuan di Meryton, malam ketika dua tokoh utama novel bertemu.", facts: () => [['source', "Pride and Prejudice, Bab 3"]] },
  darcy: { text: "Mr. Darcy: dikagumi karena penampilannya dan “ten thousand a year”-nya, lalu tidak disukai karena sopan santunnya.", facts: () => [["ucapannya", "“She is tolerable”"]] },
  room: { text: "Ruangan itu: perspektif kolektif, yang berbalik dalam satu malam.", facts: () => [['first', M.VIEWS[0].before], ['then', M.VIEWS[0].after]] },
  mrsb: { text: "Mrs. Bennet: rasa tidak sukanya yang umum “sharpened into particular resentment” karena Darcy menghina putrinya.", facts: () => [["dibentuk oleh", "sebuah hubungan"]] },
  eliz: { text: "Elizabeth Bennet: ia mendengar hinaan itu tanpa sengaja dan tertinggal “with no very cordial feelings towards him.” Perspektifnya akan bergeser.", facts: () => [['later', "“Till this moment, I never knew myself.”"]] },
  views: { text: "Empat perspektif pada satu malam: masing-masing mengungkap informasi berbeda tentang Darcy, dan sesuatu tentang yang memandang.", facts: s => { const t = M.turn(s, 'cones', M.VIEWS.length), v = M.VIEWS[t.k]; return [['now', v.who], ['sees', v.before && t.u < 0.45 ? v.before : v.after], ["dibentuk oleh", v.shaped]]; } },
  gallery: { text: "Galeri sang Duke di Ferrara. Sebuah monolog dramatik: satu pembicara, satu pendengar yang diam, dan pembaca yang mendengar tanpa sengaja.", facts: () => [['source', "Browning, “My Last Duchess” (1842)"]] },
  portrait: { text: "Potret sang Duchess terakhir, oleh “Fra Pandolf”: satu-satunya cara ia muncul dalam puisi.", facts: () => [["ia berbicara", 'never']] },
  curtain: { text: "Tirai di atas potret itu: “none puts by / The curtain I have drawn for you, but I.” Ia mengendalikan siapa yang melihatnya, seperti ia mengendalikan dirinya dulu.", facts: () => [["ditarik oleh", "sang Duke seorang diri"]] },
  duke: { text: "Sang Duke: semua yang ia katakan tentang istrinya mengungkap kecemburuan, kesombongan, dan kekejamannya sendiri.", facts: () => M.SAYS.map(w => [w.said, w.shows]) },
  envoy: { text: "Utusan sang Count yang putrinya hendak dinikahi sang Duke. Ia tak pernah bicara; ancaman puisi itu ditujukan kepada putri majikannya.", facts: () => [['business', "mas kawin"]] },
  words: { text: "Kata-katanya: ucapan tentang sang Duchess (biru) kembali sebagai pengungkapan tentang sang Duke (merah).", facts: s => { const t = M.turn(s, 'speaker', M.SAYS.length); return [["ia berkata", M.SAYS[t.k].said], ["ini menunjukkan", M.SAYS[t.k].shows]]; } },
  pavement: { text: "Trotoar: tempat para pembicara berdiri, menengadah.", facts: () => [['speaker', "“We people on the pavement”"]] },
  town: { text: "Kota itu: “we” dalam puisi. Setiap detail tentang Cory adalah milik mereka.", facts: () => [['they', "worked, waited, went without"]] },
  pedestal: { text: "Harapan itu: dibangun baris demi baris dari deskripsi kota tentang Cory, dan dibiarkan berdiri kosong oleh baris terakhir.", facts: () => M.CORY.map((c, i) => [`block ${i + 1}`, c.words]) },
  cory: { text: "Richard Cory, hanya terlihat dari luar.", facts: () => [["baris terakhir", "“Went home and put a bullet through his head.”"]] },
  gaze: { text: "Tatapan kota: perspektif mereka satu-satunya yang diberikan puisi.", facts: () => [] },
  cmpfloor: { text: "Dua perbandingan dalam satu kalimat A Christmas Carol.", facts: () => M.COMPARE.map(c => [c.from, c.words]) },
  flint: { text: "Batu api: keras dan tajam, dan batu yang memercikkan api dari baja. Perbandingan itu menyimpan isyarat tentang apa yang bisa menjadi Scrooge.", facts: () => [['traits', M.COMPARE[0].traits.join(', ')]] },
  oyster: { text: "Tiram: tertutup dalam cangkangnya. Tertutup bukan berarti kosong.", facts: () => [['traits', M.COMPARE[1].traits.join(', ')]] },
  scrooge2: { text: "Scrooge, tokoh yang dibandingkan: perbandingan itu adalah perspektif narator tentang dia.", facts: () => [] },
  traits: { text: "Sifat yang dibawa setiap perbandingan kepada Scrooge.", facts: () => M.COMPARE.map(c => [c.from, c.traits.join(', ')]) },
  chapel: { text: "Sang Raja sendirian saat berdoa, satu-satunya saat dalam lakon ketika Hamlet dapat membunuhnya tanpa penjaga.", facts: () => [['scene', "Babak 3, Adegan 3"]] },
  claudius: { text: "Claudius, berlutut. Setelah Hamlet pergi ia bangkit: “My words fly up, my thoughts remain below. / Words without thoughts never to heaven go.”", facts: () => [["benar-benar berdoa?", 'no']] },
  hamlet: { text: "Hamlet: ia punya kesempatan dan tidak mengambilnya. Motif yang ia nyatakan dan motif yang disimpulkan pembaca bisa berbeda.", facts: s => [['now', M.motiveStep(M.U(s, 'motive')) || '…']] },
  sword: { text: "Pedang itu: diangkat (“And now I’ll do’t”), lalu diturunkan (“Up, sword”).", facts: () => [['used', "bukan di sini"]] },
  paths: { text: "Dua jalan: bertindak sekarang, atau menunggu. Ketiadaan tindakan adalah pilihan, dan bukti motif.", facts: () => [['taken', 'wait'], ["alasan yang dinyatakan", "untuk mengutuknya, bukan mengirimnya ke surga"]] },
  scroogeArc: { text: "Scrooge: tokoh dinamis. Ketinggiannya adalah pembacaan atas kemurahan hatinya, stave demi stave, digambar untuk figur ini.", facts: s => { const x = M.arcX(M.U(s, 'arc')); return [['stave', `${Math.min(Math.floor(x), M.STAVES)}`], ['first', "“kept the coal-box”"], ['last', "“Make up the fires”"]]; } },
  fredArc: { text: "Fred: tokoh statis, ceria dari baris pertama sampai terakhir.", facts: () => [["baris pertama", "“A merry Christmas, uncle!”"]] },
  room3: { text: "Kamar Louise Mallard, dengan jendela terbukanya dan kursi berlengan yang menghadapnya.", facts: () => [['outside', "pepohonan “all aquiver with the new spring life”"]] },
  louise: { text: "Louise Mallard: apa yang ia rasakan di dalam, diri yang “would live for herself.”", facts: s => [['now', M.hourStep(M.U(s, 'shell')).step]] },
  circ: { text: "Keadaannya, perubahan luar: istri, lalu janda, lalu istri lagi.", facts: s => [['now', M.hourStep(M.U(s, 'shell')).outer || '—']] },
  spring: { text: "Lewat jendela: “the delicious breath of rain,” burung pipit, “patches of blue sky.” Latar membawa perubahan batin masuk.", facts: () => [] },
  news: { text: "Kabar itu: nama Brently Mallard “leading the list of ‘killed.’”", facts: () => [["dibawa oleh", "saudarinya Josephine, dan Richards"]] },
  brently: { text: "Brently Mallard, yang “had been far from the scene of the accident, and did not even know there had been one.”", facts: () => [["akhir cerita", "“the joy that kills”"]] },
  quest: { text: "Pencarian si anak laki-laki dalam “Araby”: seberapa terang tampaknya baginya, sebuah pembacaan yang digambar untuk figur ini. Ia naik, lalu jatuh dalam satu kalimat.", facts: s => { const t = M.arabyT(M.U(s, 'epiphany')); return [['now', t >= M.EPIPHANY_T ? "setelah epiphany (epifani)" : 'before']]; } },
  gradual: { text: "Sebagai kontras: seperti apa perubahan bertahap. Epifani adalah penurunan tajam, bukan lereng.", facts: () => [] },
  lamp: { text: "Lampu di aula: “I heard a voice call from one end of the gallery that the light was out.”", facts: () => [['then', "epifani"]] },
  woods: { text: "Hutan dalam “A White Heron”: rumah Sylvia dan rumah si bangau.", facts: () => [['source', "Jewett (1886)"]] },
  sylvia: { text: "Sylvia, protagonis: sembilan tahun, betah di hutan, dan terjepit di antara dua kesetiaan.", facts: () => [["pilihannya", 'silence']] },
  other: { text: "Tokoh lain sebagai antagonis: sang pemburu muda, baik dan menawan, yang menginginkan bangau itu untuk koleksinya.", facts: () => [["ia menawarkan", "“ten dollars”"]] },
  group: { text: "Kolektif sebagai antagonis: “the great world,” yang mengulurkan tangannya kepadanya untuk pertama kali.", facts: () => [['note', 'a group or force can function as a character']] },
  nature: { text: "Alam sebagai antagonis: badai, laut, dingin. Dalam cerita ini alam adalah sekutu Sylvia; di tempat lain ia adalah penentang.", facts: () => [] },
  self: { text: "Diri sendiri sebagai antagonis: konflik batin. Keinginan Sylvia menyenangkan sang pemburu melawan kesetiaannya pada si bangau.", facts: () => [["kata-katanya", "“No, she must keep silence!”"]] },
  opposition: { text: "Perlawanan: kekuatan yang menekan protagonis, dari jenis antagonis mana pun yang ditunjukkan giliran itu.", facts: s => { const t = M.turn(s, 'opponents', M.OPPOSE.length); return [['now', M.OPPOSE[t.k].name], ['here', M.OPPOSE[t.k].ex]]; } },
  balance: { text: "Nilai-nilainya di timbangan: harga dari sang pemburu melawan nyawa si bangau. Konflik antartokoh muncul dari sistem nilai yang berbeda.", facts: () => [['his', M.VALUES.hunter], ['hers', M.VALUES.sylvia]] },
  court2: { text: "Elsinore: dua putra, dua ayah yang telah tiada, satu lakon.", facts: () => [['source', "Hamlet (c. 1600)"]] },
  hamletF: { text: "Hamlet: tokoh yang diterangi oleh foil. Renungannya tampak lewat kontras dengan kecepatan Laertes.", facts: () => [["menjawab dengan", M.FOILS.hamlet.trait]] },
  laertes: { text: "Laertes, sang foil: kesalahan yang sama, tanpa keraguan.", facts: () => [["menjawab dengan", M.FOILS.laertes.trait], ['says', M.FOILS.laertes.words]] },
  mirror: { text: "Kontras: sama dalam sebabnya, berlawanan dalam jawabannya. Hamlet: “by the image of my cause I see / The portraiture of his.”", facts: () => [['shared', M.SHARED.join('; ')]] },
  sharedc: { text: "Yang mereka bagi bersama: sebuah foil membutuhkan kemiripan sebelum perbedaannya dapat terlihat.", facts: () => M.SHARED.map(t => ['both', t]) },
  bars: { text: "Bagaimana masing-masing menjawab kesalahan itu: kecepatan bertindak dan renungan, digambar sebagai batang. Sebuah pembacaan, bukan pengukuran.", facts: () => [["Laertes", M.FOILS.laertes.trait], ["Hamlet", M.FOILS.hamlet.trait]] },
  quay: { text: "Dermaga di North Wall, Dublin: stasiun yang “full of soldiers with brown baggages.”", facts: () => [["tujuan", "Buenos Ayres"]] },
  railing: { text: "Pagar besi: yang ia pegang sebagai ganti tangan Frank.", facts: () => [["tindakannya", "“Her hands clutched the iron in frenzy.”"]] },
  ship: { text: "Kapal, “with illumined portholes,” yang berlayar tanpa dia.", facts: () => [["peluitnya", "“long mournful”"]] },
  eveline: { text: "Eveline: apa yang ia lakukan, melawan apa yang ia pikirkan.", facts: s => [['now', M.tornU(M.U(s, 'torn')).grip > 0.5 ? "memegang pagar" : "memikirkan pelarian"]] },
  frank: { text: "Frank, seorang pelaut, yang “had a home waiting for her” di Buenos Ayres.", facts: () => [["ia berkata", '“Come!”']] },
  thoughts: { text: "Pikiran pribadinya: argumen untuk pergi. Pikiran itu pergi ke kapal; ia tidak.", facts: () => M.THOUGHTS.map(t => ["ia berpikir", t]) },
  jardins: { text: "Jardins Publiques pada hari Minggu: band, bangku, keramaian.", facts: () => [['source', "Mansfield, “Miss Brill” (1920)"]] },
  company: { text: "Rombongan: kelompok yang dibayangkan Miss Brill sebagai tempatnya. Ketika ia pergi, ia menutup tanpa dia.", facts: s => [['now', M.ringStep(M.U(s, 'ring')).step]] },
  brill: { text: "Miss Brill, yang mengajar bahasa Inggris dan membacakan koran untuk seorang penderita sakit, dan yakin ia punya “a part” dalam pertunjukan hari Minggu.", facts: () => [["yang telah ia hakimi", "“odd, silent, nearly all old”"]] },
  couple: { text: "Anak laki-laki dan perempuan itu: baginya, “the hero and heroine, of course.” Bagi mereka, ia menghalangi.", facts: () => [["kata mereka untuknya", "“that stupid old thing”"]] },
  remark: { text: "Ucapan yang mengucilkannya, dan simile yang mengejek bulunya: “exactly like a fried whiting.”", facts: () => [] },
  room2: { text: "Kamarnya, “like a cupboard”: kata miliknya sendiri untuk tempat asal orang-orang tua itu seolah datang.", facts: () => [['she', "sat there for a long time"]] },
  furbox: { text: "Kotak tempat bulu itu dikeluarkan. Ia menyimpan bulu itu “without looking,” dan mendengar tangis dari kotak.", facts: s => [['now', M.ringStep(M.U(s, 'ring')).step]] },
  passage2: { text: "Paragraf terakhir “Miss Brill,” satu batang per baris; baris yang ditandai adalah buktinya.", facts: () => M.CLAIM_EV.map(w => ['detail', `“${w}”`]) },
  essay: { text: "Bukti dan komentar: setiap detail, dipilih dan dijelaskan. Baris terbesar dalam rubrik.", facts: () => [['points', `${R[1].pts} of ${E.points}`]] },
  thesis: { text: "Tesis: tafsiran yang dapat dipertahankan yang didukung bukti.", facts: () => [['points', `${R[0].pts}`], ['here', "her dream of belonging breaks, and she hides the hurt"]] },
  soph: { text: "Sofistikasi: kompleksitas, yang dipertahankan. Di sini, ironi bahwa ia dinilai seperti ia menilai orang lain.", facts: () => [['points', `${R[2].pts}`]] },
};
