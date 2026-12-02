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
const rubric = `<table class="data"><tr><th>hàng</th><th>điểm</th><th>điều làm nên điểm</th></tr>${R.map(r => `<tr><td>${r.row}</td><td>${r.pts}</td><td>${r.what}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Chương 1", title: "Tính cách", sub: "góc nhìn, động cơ và sự thay đổi",
    body: `
      <p class="lede">Một nhân vật được làm nên từ chữ. Mọi điều bạn biết về nhân vật, bạn biết qua một lời mô tả, một câu đối thoại hay một hành động được thuật lại, và có người đã chọn kể cho bạn.</p>
      <p>Hình vẽ cho thấy điều đó thu nhỏ lại. Một đoạn của <i>A Christmas Carol</i> là một tờ giấy; các dòng của nó là những thanh. Các dòng được đánh dấu mang bằng chứng: điều người kể chuyện nói Scrooge là gì, điều Scrooge nói, điều Scrooge làm. Mỗi chi tiết bay đến quân cờ và làm đầy dần hình hài ông, và cuối cùng ông có góc nhìn của riêng mình, hình nón: cách ông nhìn thế giới của mình.</p>
      <p>AP English Literature gọi big idea (ý lớn) này là <b>Character</b> (Nhân vật), và enduring understanding (hiểu biết bền vững) của nó chính là kế hoạch của chương này: các nhân vật trong văn học cho phép người đọc nghiên cứu và khám phá một loạt giá trị, niềm tin, giả định, định kiến và chuẩn mực văn hóa mà các nhân vật ấy đại diện. Bạn sẽ đọc xem các chi tiết bộc lộ một nhân vật thế nào; góc nhìn là gì và điều gì định hình nó; một người nói tự để lộ mình ra sao; những kỳ vọng mà một lời mô tả dựng lên; các phép so sánh; động cơ; những nhân vật thay đổi và những nhân vật không thay đổi; epiphany (khoảnh khắc giác ngộ); nhân vật chính, phản diện và foil (nhân vật đối trọng); ý nghĩ đi ngược hành động; một nhân vật ở trong hay ngoài một nhóm; và cách một nhân vật đáp lại cái kết. Trang cuối biến tất cả thành một bài luận.</p>
      <p>Trong kỳ thi, các câu hỏi về nhân vật chiếm ${E.charLo}–${E.charHi}% trong ${E.mcq} câu trắc nghiệm (${E.mcqMin} phút, ${E.mcqWeight}% điểm). Nhân vật cũng là chủ đề của nhiều đề Prose Fiction Analysis, một trong ${E.frq} bài luận (${E.frqMin} phút tổng cộng, ${E.frqWeight}%). Các ví dụ ở đây lấy từ truyện ngắn, thơ và kịch, như các đoạn trích của kỳ thi. Bạn sẽ không bị hỏi để gọi tên các nguyên mẫu nhân vật; bạn sẽ được hỏi một chi tiết cho thấy điều gì và vì sao nó quan trọng.</p>`,
    cam: { target: [ST.reveal + 0.2, 2.6, 0], az: -8, el: 10, dist: 54 }, lit: 'evidence', look: {}, scene: 'reveal',
    fig: "Một nhân vật được dựng từ bằng chứng",
  },
  {
    kicker: "1.A", title: "Một văn bản bộc lộ nhân vật như thế nào", sub: "mô tả, đối thoại và hành vi, và ai cung cấp chúng",
    body: `
      <p class="lede">Description, dialogue and behavior reveal characters to readers. Here are all three, from the first pages of <i>A Christmas Carol</i>.</p>
      ${prose([`Oh! But he was a tight-fisted hand at the grind-stone, Scrooge! a squeezing, wrenching, grasping, scraping, clutching, covetous, old sinner! Hard and sharp as flint, from which no steel had ever struck out generous fire; secret, and self-contained, and solitary as an oyster.`], "Charles Dickens, A Christmas Carol (1843), Stave One: mô tả")}
      ${prose([M.CAROL.dialogue], "như trên: đối thoại, đáp lại “A merry Christmas, uncle!” của người cháu")}
      ${prose([M.CAROL.behavior], "như trên: hành vi")}
      <ul>
        <li><b>Description</b> tells you directly. Five participles pile up (“squeezing, wrenching, grasping, scraping, clutching”), every one a hand closing on something.</li>
        <li><b>Dialogue</b> shows you. Two words answer a Christmas greeting, and they dismiss it.</li>
        <li><b>Behavior</b> lets you infer. No one calls him cruel to his clerk; he simply keeps the coal.</li>
      </ul>
      <p><b>Who describes</b> matters too: a description may come from a speaker, a narrator, other characters, or the character himself. Here the narrator judges openly (“old sinner!”). A character’s own description of himself, or another character’s description of him, has to be weighed: who is talking, and what do they want? Every detail tied to a character, even the coal, adds to your reading of him.</p>
      <p>On the exam the stems read “The description of Scrooge in lines 1–3 chiefly serves to,” or “Scrooge’s reply to his nephew primarily reveals.” The traps: an answer true of Scrooge but not of <i>these</i> lines, and an answer that turns a detail into a fact about the plot.</p>
      ${essay("Dickens first describes Scrooge in a rush of grasping verbs, then lets him confirm it in two words, so that by the time we see the clerk’s single coal, we read the cruelty without being told.")}`,
    cam: { target: [ST.reveal + 0.4, 2.8, 0], az: 6, el: 8, dist: 56 }, lit: 'passage', look: {}, scene: 'reveal',
    fig: "Mô tả, đối thoại, hành vi",
  },
  {
    kicker: "1.A", title: "Góc nhìn", sub: "cách một nhân vật hiểu hoàn cảnh của mình",
    body: `
      <p class="lede">Perspective is how narrators, characters or speakers understand their circumstances; it is informed by background, personality traits, biases and relationships.</p>
      ${prose([`… his friend Mr. Darcy soon drew the attention of the room by his fine, tall person, handsome features, noble mien, and the report, which was in general circulation within five minutes after his entrance, of his having ten thousand a year. The gentlemen pronounced him to be a fine figure of a man, the ladies declared he was much handsomer than Mr. Bingley, and he was looked at with great admiration for about half the evening, till his manners gave a disgust which turned the tide of his popularity; for he was discovered to be proud, to be above his company, and above being pleased …`], "Jane Austen, Pride and Prejudice (1813), Chương 3")}
      <p>Read each view as the product of its viewer. The room admires Darcy as long as his money is the news, then turns on him. Mrs. Bennet’s dislike, Austen says, was “sharpened into particular resentment by his having slighted one of her daughters”: a relationship shapes the perspective. Elizabeth overhears him call her “tolerable: but not handsome enough to tempt <i>me</i>,” and is left “with no very cordial feelings towards him.” Darcy has a perspective too, and his remark shows it: his pride, his bad mood, his sense of rank.</p>
      <p>A perspective is both <b>shaped and revealed</b> by relationships, setting, events and ideas. Different perspectives reveal different information and lead to different readings; the figure shows four cones aimed at one man, each seeing something else. And a perspective may shift: many chapters later Elizabeth cries, “Till this moment, I never knew myself.”</p>
      <p>Exam stems: “The narrator’s description of the company’s opinion suggests,” or “Elizabeth’s view of Darcy is shaped chiefly by.” Distinguish the character’s perspective from the narrator’s: Austen’s narrator lets us see the room’s fickleness that the room cannot see.</p>
      ${essay("Austen lets the whole assembly judge Darcy within an evening, and the speed of its reversal, from “a fine figure of a man” to “the proudest, most disagreeable man in the world,” exposes how much its judgment depends on rank and wounded pride.")}`,
    cam: { target: [ST.cones + 0.4, 2.2, 0.4], az: -6, el: 16, dist: 54 }, lit: 'views', look: {}, scene: 'cones',
    fig: "Bốn cách nhìn Darcy",
  },
  {
    kicker: "1.A", title: "Một người nói tự để lộ mình", sub: "lựa chọn từ ngữ, chi tiết và hình dạng của một dòng suy nghĩ",
    body: `
      <p class="lede">Characters reveal their perspectives and biases through the words they use, the details they give, the organization of their thinking, their decisions and their actions.</p>
      ${poem(["She had", "A heart—how shall I say?—too soon made glad,", "Too easily impressed; she liked whate’er", "She looked on, and her looks went everywhere."], "Robert Browning, “My Last Duchess” (1842), lines 21–24", 21)}
      ${poem(["… as if she ranked", "My gift of a nine-hundred-years-old name", "With anybody’s gift."], "như trên, dòng 32–34", 32)}
      ${poem(["Oh, sir, she smiled, no doubt,", "Whene’er I passed her; but who passed without", "Much the same smile? This grew; I gave commands;", "Then all smiles stopped together."], "như trên, dòng 43–46", 43)}
      <p>The Duke of Ferrara is showing a portrait of his late wife to the envoy of a Count whose daughter he means to marry. Everything he says about her comes back as a fact about him. “Too soon made glad” blames her for being happy; “her looks went everywhere” is jealousy; the “nine-hundred-years-old name” is the gift he thinks should outrank a bough of cherries. The <b>organization</b> of his thinking gives him away as well: he hesitates (“how shall I say?”), interrupts himself, then states the most terrible fact in a few flat words, “I gave commands; / Then all smiles stopped together,” and moves straight on to the dowry.</p>
      <p>Because a speaker is often the only source of the story, a reader’s understanding of any character in it depends on that speaker’s perspective. We never hear the Duchess. We see her only through a man who, it seems, had her killed, and what he resents in her (warmth, gratitude, delight) is exactly what makes her sympathetic to us.</p>
      <p>Exam stems: “The speaker’s attitude toward the Duchess is best described as,” “The parenthetical ‘how shall I say?’ suggests.” The trap is to take him at his word.</p>
      ${essay("The Duke means to describe an unworthy wife, but his halting syntax and his pride in “a nine-hundred-years-old name” describe instead a man who could not bear to be one pleasure among many.")}`,
    cam: { target: [ST.speaker + 0.2, 2.8, 0], az: -10, el: 10, dist: 56 }, lit: 'words', look: {}, scene: 'speaker',
    fig: "Điều ông nói về bà",
  },
  {
    kicker: "1.A", title: "Kỳ vọng, được đáp ứng hay bị phá vỡ", sub: "điều một lời mô tả hứa hẹn",
    body: `
      <p class="lede">The description of a character creates expectations for that character’s behavior; whether the character meets them shapes a reader’s interpretation.</p>
      ${poem(["Whenever Richard Cory went down town,", "We people on the pavement looked at him:", "He was a gentleman from sole to crown,", "Clean favored, and imperially slim.", "|And he was always quietly arrayed,", "And he was always human when he talked;", "But still he fluttered pulses when he said,", "“Good-morning,” and he glittered when he walked.", "|And he was rich,—yes, richer than a king,—", "And admirably schooled in every grace:", "In fine, we thought that he was everything", "To make us wish that we were in his place.", "|So on we worked, and waited for the light,", "And went without the meat, and cursed the bread;", "And Richard Cory, one calm summer night,", "Went home and put a bullet through his head."], "Edwin Arlington Robinson, “Richard Cory” (1897)")}
      <p>Fourteen lines build an expectation, block by block, as the figure stacks them: a gentleman, slim, gracious, rich, “everything.” The last line breaks it. The break sends you back to reread, and the rereading is the point: every detail came from “we people on the pavement,” who saw only his surface. The details associated with him are the town’s envy, not his life. The ending does not reveal a secret about Cory; it reveals what the town never knew.</p>
      <p>Expectations can also be met. When Scrooge, described as “solitary as an oyster,” refuses his nephew’s dinner, the description is confirmed, and the confirmation is what makes his later change a surprise.</p>
      <p>Exam stems: “The final two lines primarily serve to,” “The speaker’s use of ‘we’ emphasizes.” The trap answer reads the ending as the town’s judgment of Cory; it is a judgment of the town’s way of seeing.</p>
      ${essay("Robinson lets the town build Cory out of surfaces (“imperially slim,” “richer than a king”) so that his suicide indicts not his secret despair but their failure to imagine one.")}`,
    cam: { target: [ST.pedestal - 0.4, 2.8, 0.4], az: -8, el: 18, dist: 52 }, lit: 'pedestal', look: {}, scene: 'pedestal',
    fig: "Một kỳ vọng, được dựng lên và bị phá vỡ",
  },
  {
    kicker: "1.A", title: "So sánh", sub: "một phép so sánh nói gì về cả hai vế",
    body: `
      <p class="lede">When narrators, characters or speakers compare a character to something or someone else, they reveal their perspective on that character, and may reveal something innate about the character.</p>
      ${prose(["Hard and sharp as flint, from which no steel had ever struck out generous fire; secret, and self-contained, and solitary as an oyster."], "Charles Dickens, A Christmas Carol (1843), Stave One")}
      <p>Two comparisons, two kinds of trait. Flint gives <b>hard</b> and <b>sharp</b>. The oyster gives <b>secret</b>, <b>self-contained</b>, <b>solitary</b>. But each also carries more than the narrator states. Flint is the stone that makes fire when steel strikes it: “no steel had <i>ever</i>” struck generous fire from Scrooge, which leaves open that some steel could. An oyster is closed, not empty. The comparisons judge him, and they also hint at what the Spirits will find.</p>
      ${prose(["“It’s her fu-fur which is so funny,” giggled the girl. “It’s exactly like a fried whiting.”"], "Katherine Mansfield, “Miss Brill” (1920)")}
      <p>A comparison made by a character tells you about the one who makes it. The girl’s simile is cruel, and that is the point: it reveals her more than it reveals Miss Brill. When the Duke says his wife thanked men “as if she ranked / My gift of a nine-hundred-years-old name / With anybody’s gift,” the comparison is his, and it reveals his pride.</p>
      <p>Exam stems: “The comparison in line 4 suggests that,” “The simile ‘solitary as an oyster’ emphasizes.” Ask two questions of every comparison: what does it say about the character, and what does it say about the one comparing?</p>
      ${essay("By making Scrooge “hard and sharp as flint,” Dickens condemns him and quietly promises his reform, since flint is the stone that strikes fire.")}`,
    cam: { target: [ST.oyster, 2.2, 0], az: -4, el: 10, dist: 52 }, lit: 'traits', look: {}, scene: 'oyster',
    fig: "Đá lửa và con hàu",
  },
  {
    kicker: "1.A", title: "Động cơ", sub: "đọc hành động và không hành động",
    body: `
      <p class="lede">Readers can infer a character’s motives from that character’s actions or inactions. Characters’ choices, in speech, action and inaction, reveal what they value.</p>
      ${poem(["Now might I do it pat, now he is praying.", "And now I’ll do’t. And so he goes to heaven;", "And so am I reveng’d. That would be scann’d:", "A villain kills my father, and for that", "I, his sole son, do this same villain send", "To heaven."], "William Shakespeare, Hamlet (c. 1600), Hồi 3, Cảnh 3")}
      ${poem(["Up, sword, and know thou a more horrid hent:", "When he is drunk asleep; or in his rage …"], "như nhau")}
      <p>Hamlet finds Claudius alone, kneeling, and does not kill him. He gives a motive: killed at prayer, Claudius would go to heaven, and Hamlet wants him damned. But inaction is evidence too, and readers have long asked whether the stated motive is the real one. Is it the cold logic of revenge, or another of the delays that fill the play, a conscience looking for a reason? The scene then gives the audience something Hamlet cannot know: Claudius rises and says, “My words fly up, my thoughts remain below.” He was not truly praying. The reason for waiting was false.</p>
      <p>A character’s significance often shows in their <b>agency</b>, what they choose to do or refuse to do, and in nuanced description. The figure lays out the two courses and lights the one he takes.</p>
      <p>Exam stems: “Hamlet’s decision not to act primarily reveals,” “Which of the following best describes Hamlet’s reasoning?” A strong answer separates the motive a character <i>states</i> from the motive his actions <i>suggest</i>, and lets the passage decide how far to trust him.</p>
      ${essay("Hamlet spares the kneeling King for a reason so elaborate that it sounds like a pretext, and Claudius’s confession, “my thoughts remain below,” turns that reason into the play’s cruelest irony.")}`,
    cam: { target: [ST.motive - 0.8, 2.4, 0.6], az: -8, el: 12, dist: 56 }, lit: 'paths', look: {}, scene: 'motive',
    fig: "Hành động ngay, hay chờ đợi",
  },
  {
    kicker: "1.B", title: "Nhân vật động và nhân vật tĩnh", sub: "ai thay đổi, ai giữ nguyên, và điều đó có nghĩa gì",
    body: `
      <p class="lede">A dynamic character develops over the narrative and often makes choices that shape its climax or resolution. Some characters remain unchanged, or largely unaffected by events.</p>
      ${prose(["“I will honour Christmas in my heart, and try to keep it all the year.”"], "Charles Dickens, A Christmas Carol (1843), Stave Four")}
      ${prose(["Scrooge was better than his word. He did it all, and infinitely more; and to Tiny Tim, who did NOT die, he was a second father."], "như trên, Stave Five")}
      <p>The figure plots a reading of Scrooge’s generosity stave by stave (a reading, not a measurement). His line climbs; the change is the plot, and his choices make the ending: Tiny Tim lives because Scrooge acts. His nephew Fred is <b>static</b>: cheerful in Stave One (“A merry Christmas, uncle!”) and cheerful at the end. Static is not a flaw. Fred’s steadiness is the standard Scrooge finally meets.</p>
      <p>Change can be <b>external</b> (health, wealth, position) or <b>internal</b> (psychological, emotional), and one can lead to the other. Scrooge’s inner change shows in outer acts, and the book draws the line for us: the man who “kept the coal-box in his own room” now shouts “Make up the fires.”</p>
      <p><b>Minor characters</b> often stay unchanged because the narrative does not focus on them; they may exist to advance the plot or to interact with major characters. Readers’ interpretations often turn on whether a character changes, and on what that change, or its absence, means.</p>
      <p>Exam stems: “Over the course of the passage, the character’s attitude shifts from … to,” “The contrast between the character’s behavior at the beginning and at the end emphasizes.” Name both ends of a change and the cause.</p>
      ${essay("Fred never changes, and that is why he matters: his unchanged welcome measures how far Scrooge has to travel to accept it.")}`,
    cam: { target: [ST.arc + 2.6, 2.8, 0], az: -4, el: 4, dist: 48 }, lit: 'scroogeArc', look: {}, scene: 'arc',
    fig: "Một đường đi lên, một đường nằm ngang",
  },
  {
    kicker: "1.B", title: "Thay đổi do hoàn cảnh", sub: "sự kiện bên ngoài, thay đổi bên trong",
    body: `
      <p class="lede">Changes in a character’s circumstances may lead to changes in that character. Often the change emerges directly from a conflict of values in the narrative.</p>
      ${prose(["Now her bosom rose and fell tumultuously. She was beginning to recognize this thing that was approaching to possess her, and she was striving to beat it back with her will—as powerless as her two white slender hands would have been. When she abandoned herself a little whispered word escaped her slightly parted lips. She said it over and over under her breath: “free, free, free!”"], "Kate Chopin, “The Story of an Hour” (1894)")}
      <p>Louise Mallard is told that her husband has died in a railroad disaster. That is an <b>external</b> change: in one telegram, wife becomes widow. Alone at an open window, among “the new spring life,” she feels an <b>internal</b> one: “There would be no one to live for her during those coming years; she would live for herself.” The conflict of values is in the story’s own words: love against “this possession of self-assertion which she suddenly recognized as the strongest impulse of her being.”</p>
      <p>Then the outer change is undone. Brently Mallard walks in, never near the accident, and she dies. The doctors say “she had died of heart disease—of the joy that kills.” The reader knows better: the inner change could not survive the return of the old circumstance. The figure draws the circumstance as a translucent shell (wife, widow, wife) and the inner change as a red core that the shell’s return extinguishes.</p>
      <p>Exam stems: “The open window primarily serves to,” “The final sentence is ironic because.” Keep cause and effect in order: what changed outside, what changed inside, and which caused which.</p>
      ${essay("Chopin lets an outer change free Louise Mallard inwardly, then reverses the outer change in a single sentence, and the doctors’ diagnosis, “the joy that kills,” shows how little anyone around her can imagine what she lost.")}`,
    cam: { target: [ST.shell, 2.8, 0], az: -6, el: 10, dist: 50 }, lit: 'louise', look: {}, scene: 'shell',
    fig: "Góa phụ, tự do, vợ",
  },
  {
    kicker: "1.B", title: "Epiphany", sub: "một nhận ra đột ngột",
    body: `
      <p class="lede">Characters can change gradually, or suddenly, through a moment of realization, an <b>epiphany</b>. An epiphany lets a character see things in a new light and is often tied to a central conflict.</p>
      ${prose(["Gazing up into the darkness I saw myself as a creature driven and derided by vanity; and my eyes burned with anguish and anger."], "James Joyce, “Araby,” Dubliners (1914): câu cuối")}
      <p>The boy in “Araby” has made a quest of his crush. Her name is “like a summons to all my foolish blood”; carrying his aunt’s parcels through the market, “I imagined that I bore my chalice safely through a throng of foes.” He reaches the bazaar late, hears a shop girl’s small talk with two young men, and the hall goes dark: “the light was out.” Then the sentence above. The figure plots a reading of how bright the quest looks to him, rising through the story and dropping to the floor in one sentence. A gradual change (the faint line) would slope; an epiphany falls.</p>
      <p>An epiphany may affect the plot by causing a character to act on the sudden realization. Elizabeth Bennet’s (“Till this moment, I never knew myself”) changes how she treats Darcy and drives the rest of <i>Pride and Prejudice</i>. The boy’s comes on the last line, so its consequence is left to the reader.</p>
      <p>Exam stems: “The final paragraph marks a shift from … to,” “In context, ‘driven and derided by vanity’ suggests that the narrator.” Notice that an older narrator is looking back at a younger self: the realization is the boy’s, the words for it the man’s.</p>
      ${essay("Joyce builds the boy’s errand into a crusade, “my chalice … through a throng of foes,” so that one dark hall and a few overheard words can bring the whole romance down in a single sentence.")}`,
    cam: { target: [ST.epiphany + 0.2, 3.0, 0], az: -4, el: 4, dist: 50 }, lit: 'quest', look: {}, scene: 'epiphany',
    fig: "Một cuộc tìm kiếm, và khoảnh khắc nó sụp đổ",
  },
  {
    kicker: "1.C", title: "Nhân vật chính và phản diện", sub: "ai hoặc điều gì chống lại nhân vật chính",
    body: `
      <p class="lede">The main character is the protagonist; the antagonist opposes the protagonist, and may be another character, the protagonist’s internal conflicts, a collective such as society, or nature. A group or force can function as a character.</p>
      ${prose(["No, she must keep silence! What is it that suddenly forbids her and makes her dumb? Has she been nine years growing and now, when the great world for the first time puts out a hand to her, must she thrust it aside for a bird’s sake?"], "Sarah Orne Jewett, “A White Heron” (1886)")}
      <p>Sylvia, a girl of nine living with her grandmother on a farm in the woods, meets a young hunter who collects birds, “stuffed and preserved, dozens and dozens of them,” and wants the white heron. “I would give ten dollars to anybody who could show it to me,” he says. She climbs a great pine at dawn, finds the nest, and then cannot tell him.</p>
      <p>Who is the antagonist? The hunter, as a character; also “the great world” he comes from, a collective with money and its own values; and, in the end, Sylvia herself, since the struggle is between her wish to please him and her loyalty to the heron. The figure turns each kind of opponent toward her in turn.</p>
      <p>Protagonists and antagonists may represent <b>contrasting values</b>, and conflict among characters often arises from their different value systems. The hunter is “most kind and sympathetic,” yet Sylvia “could not understand why he killed the very birds he seemed to like so much.” His values put a price on the heron; hers do not. The figure’s balance weighs “ten dollars” against the heron’s life.</p>
      <p>Exam stems: “The conflict in the passage is primarily between,” “The young man and Sylvia differ chiefly in.” A trap answer makes the hunter a villain; Jewett makes him likable, which is what makes Sylvia’s choice hard.</p>
      ${essay("Jewett makes the hunter kind, so that Sylvia’s real antagonist is her own longing, and her silence becomes a choice of the heron’s life over “the great world” and its ten dollars.")}`,
    cam: { target: [ST.opponents, 2.4, 0], az: -6, el: 16, dist: 56 }, lit: 'sylvia', look: {}, scene: 'opponents',
    fig: "Bốn loại đối thủ",
  },
  {
    kicker: "1.C", title: "Foil", sub: "một sự đối lập làm sáng tỏ một nhân vật",
    body: `
      <p class="lede">Foil characters (foils) illuminate, through contrast, the traits, attributes or values of another character.</p>
      ${poem(["How came he dead? I’ll not be juggled with.", "To hell, allegiance! Vows, to the blackest devil!", "Conscience and grace, to the profoundest pit!", "I dare damnation."], "William Shakespeare, Hamlet (c. 1600), Hồi 4, Cảnh 5: Laertes")}
      ${poem(["For by the image of my cause I see", "The portraiture of his."], "như trên, Hồi 5, Cảnh 2: Hamlet, về Laertes")}
      <p>Laertes and Hamlet share a situation: each has a father killed, each is sworn to revenge. They answer it in opposite ways. Laertes storms the palace and throws conscience “to the profoundest pit”; asked what he would do to show himself his father’s son, he says, “To cut his throat i’ th’ church.” Hamlet, with the King at prayer, put up his sword. Set side by side, Laertes’ speed makes Hamlet’s reflection visible, and Hamlet’s scruples make Laertes’ recklessness frightening. Hamlet himself names the likeness: “by the image of my cause I see / The portraiture of his.”</p>
      <p>A foil works through likeness first: the more two characters share, the more their difference shows. Austen’s narrator marks a foil outright at the Meryton assembly: Bingley “danced every dance … What a contrast between him and his friend!”</p>
      <p>Exam stems: “The contrast between Laertes and Hamlet primarily serves to,” “Bingley functions in the passage chiefly to.” A foil answer names a trait of the main character that the contrast brings out, not merely the difference itself.</p>
      ${essay("Shakespeare gives Laertes Hamlet’s wrong and none of his hesitation, and the contrast turns Hamlet’s delay from weakness into something closer to conscience.")}`,
    cam: { target: [ST.foil, 2.6, 0], az: -6, el: 10, dist: 52 }, lit: 'mirror', look: {}, scene: 'foil',
    fig: "Cùng một nguyên nhân, hai cách đáp lại",
  },
  {
    kicker: "1.E", title: "Ý nghĩ đối lập hành động", sub: "giá trị riêng tư và giá trị tuyên bố, và sự phức tạp",
    body: `
      <p class="lede">Inconsistencies between characters’ private thoughts and their actual behavior reveal tensions between private and professed values. A character’s competing, conflicting or inconsistent choices make a text complex.</p>
      ${prose(["She stood up in a sudden impulse of terror. Escape! She must escape! Frank would save her. He would give her life, perhaps love, too. But she wanted to live. Why should she be unhappy? She had a right to happiness."], "James Joyce, “Eveline,” Dubliners (1914)")}
      ${prose(["All the seas of the world tumbled about her heart. He was drawing her into them: he would drown her. She gripped with both hands at the iron railing."], "như trên, ở bến tàu")}
      <p>Eveline has promised to leave Dublin with Frank, a sailor, for Buenos Ayres. Her thoughts run one way: “Escape! She must escape!” Her body runs the other: at the boat, she grips the railing and does not move. Neither is false. Her mind has another promise in it too (she promised her dying mother to keep the home together), and the prayer that comes out of her is “to show her what was her duty.” The figure lets her thoughts float toward the ship while her hands stay on the iron.</p>
      <p>The final image is the complexity made visible: “She set her white face to him, passive, like a helpless animal. Her eyes gave him no sign of love or farewell or recognition.” Is it fear, duty, wisdom about Frank, or paralysis? The story will not choose, and an essay should not pretend it does.</p>
      <p>Exam stems: “The contrast between Eveline’s thoughts and her actions at the quay suggests,” “The simile ‘like a helpless animal’ emphasizes.” The trap is an answer that resolves the tension (“she realizes Frank is deceiving her”) when the passage keeps it open.</p>
      ${essay("Joyce gives Eveline every argument for leaving and then a body that will not go, so that the story’s meaning lies in the distance between what she tells herself and what her hands do.")}`,
    cam: { target: [ST.torn + 0.2, 2.4, 0], az: -6, el: 10, dist: 52 }, lit: 'thoughts', look: {}, scene: 'torn',
    fig: "Ý nghĩ cô đi; cô ở lại",
  },
  {
    kicker: "1.D", title: "Một nhân vật và một nhóm", sub: "được vào nhóm, bị loại khỏi nhóm và điều chúng bộc lộ",
    body: `
      <p class="lede">To understand a character, examine how that character interacts with other characters, groups or forces. A character’s inclusion in a group, or exclusion from it, reveals the group’s attitude toward the character and possibly the character’s attitude toward the group.</p>
      ${prose(["They were all on the stage. They weren’t only the audience, not only looking on; they were acting. Even she had a part and came every Sunday. No doubt somebody would have noticed if she hadn’t been there; she was part of the performance after all."], "Katherine Mansfield, “Miss Brill” (1920)")}
      ${prose(["“But why? Because of that stupid old thing at the end there?” asked the boy. “Why does she come here at all—who wants her? Why doesn’t she keep her silly old mug at home?”"], "như nhau")}
      <p>Every Sunday Miss Brill sits in the public gardens, listens to the band, and watches the crowd. Earlier she has looked down on the old people on the benches: “odd, silent, nearly all old,” as if they had come “from dark little rooms or even—even cupboards!” Now she imagines herself inside the company, one actor among many. The young couple’s words put her out of it in one stroke.</p>
      <p>Both directions matter. The group’s attitude toward her is plain: “who wants her?” Her attitude toward the group is quieter and more revealing: she wanted to belong to people she had privately judged, and the couple’s word for her, “old,” is her word for them. The figure draws the company as a ring, puts her in it, and closes the ring when she leaves.</p>
      <p>Exam stems: “The boy’s question primarily serves to,” “Miss Brill’s view of the other people in the gardens suggests.” Keep apart what the group thinks of the character and what the character thinks of the group.</p>
      ${essay("Mansfield lets Miss Brill write herself into the Sunday crowd, then hands the verdict to two strangers, whose “who wants her?” repeats the judgment she had passed on everyone else.")}`,
    cam: { target: [ST.ring + 0.8, 2.0, 0.4], az: -4, el: 22, dist: 68 }, lit: 'company', look: {}, scene: 'ring',
    fig: "Ở trong đoàn người, rồi bị đẩy ra",
  },
  {
    kicker: "1.E", title: "Phản ứng trước cái kết", sub: "nhân vật làm gì khi câu chuyện khép lại",
    body: `
      <p class="lede">A character’s response to the resolution, in words or actions, reveals the character’s own values, and may be inconsistent with the character’s earlier behavior or perspective.</p>
      ${prose([M.BRILL_END], "Katherine Mansfield, “Miss Brill” (1920): đoạn cuối")}
      <p>Read the response against the established pattern. Miss Brill’s Sundays are a ritual: the honey-cake, the almond that makes “a great difference,” the kettle lit “in quite a dashing way.” Now she passes the baker’s by. The room she goes home to is “like a cupboard,” the very word she used for the old people she pitied. She puts away the fur “without looking.” She does not say that she is hurt; the crying she hears comes, she thinks, from the box.</p>
      <p>Inconsistencies and unexpected developments affect how readers interpret the character, other characters, the plot, its conflicts, the narrator’s perspective and the setting. Here the break in routine tells us more than any statement could. The displaced sound of crying reveals what she values (her dignity, the fiction that keeps her going) and that she will not, or cannot, face the hurt directly. The same holds for Louise Mallard and Scrooge: the last thing a character does is evidence.</p>
      <p>Exam stems: “The final sentence suggests that Miss Brill,” “The detail that she ‘passed the baker’s by’ primarily indicates.” Ask what changed from the established pattern and what that change reveals.</p>
      ${essay("Miss Brill never names her humiliation; she skips the honey-cake, shuts the fur away “without looking,” and hears its crying instead of her own, and that displacement is the story’s last and sharpest act of characterization.")}`,
    cam: { target: [ST.ring + 1.0, 2.0, 0], az: 8, el: 14, dist: 68 }, lit: 'furbox', look: {}, scene: 'ring',
    fig: "Về nhà với hộp đựng áo lông",
  },
  {
    kicker: "1.E", title: "Từ nhân vật đến luận điểm", sub: "biến một cách đọc thành một bài luận",
    body: `
      <p class="lede">Bài luận Prose Fiction Analysis thường hỏi một tác giả phát triển một nhân vật, một mối quan hệ, hay góc nhìn phức tạp của một nhân vật như thế nào. Nó được chấm theo thang chấm phân tích (analytic rubric), ${E.points} điểm.</p>
      ${rubric}
      <p>Hình vẽ dựng một câu trả lời từ đoạn cuối của “Miss Brill.” Bốn chi tiết trở thành <b>bằng chứng</b> (các khối xanh): “passed the baker’s by,” “like a cupboard,” “without looking,” “something crying.” Bằng chứng tự nó không phải là một điểm; commentary giải thích chức năng của từng chi tiết mới là thứ ghi điểm. Trên chúng đặt một <b>luận điểm</b> (đỏ): một nhận định mà người khác có thể tranh luận, về điều các chi tiết cho thấy. Chiếc mũ mỏng là <b>sophistication</b>, ở đây là sự mỉa mai khi bà bị phán xét như bà đã phán xét người khác.</p>
      <ul>
        <li><b>Một luận điểm được điểm</b> là một cách diễn giải có thể bảo vệ được, không phải một bản tóm tắt: “Mansfield uses Miss Brill’s broken routine to show a woman protecting her dignity by refusing to name her pain.” Không phải: “Miss Brill goes to the park and is insulted.”</li>
        <li><b>Commentary</b> giải thích từng chi tiết xây dựng nhận định như thế nào: “The room ‘like a cupboard’ returns her own phrase for the old people she pitied, so the insult she overheard has become her verdict on herself.”</li>
        <li><b>Sophistication</b> đến từ sự căng thẳng và phức tạp: những giá trị cạnh tranh của một nhân vật, một sự mỉa mai mà nhân vật không thấy, các cách đọc khác được cân nhắc, tất cả được duy trì xuyên suốt bài luận, chứ không gắn thêm vào câu cuối.</li>
      </ul>
      <p>Những thói quen từ mọi trang của chương này chính là phương pháp: hỏi ai cung cấp một chi tiết, góc nhìn nào định hình nó, nó hứa hẹn hay phá vỡ điều gì, một phép so sánh nói gì về cả hai vế, một hành động hay một sự không hành động bộc lộ điều gì, và điều gì thay đổi, hoặc không thay đổi, cho đến cuối. Mỗi câu trả lời là một câu commentary.</p>`,
    cam: { target: [ST.claim - 0.2, 2.4, 0], az: -6, el: 10, dist: 52 }, lit: 'thesis', look: {}, scene: 'claim',
    fig: "Từ chi tiết đến nhận định",
  },
];

const ev = s => M.revealU(M.U(s, 'reveal'));
export const PLATES = {
  passage: { text: "Đoạn trích: ba trích đoạn ngắn từ những trang đầu của A Christmas Carol, mỗi dòng một thanh. Các dòng được đánh dấu mang bằng chứng.", facts: () => [['lines', `${M.CAROL_LINES.filter(l => l.text).length}`], ['kinds', M.KINDS.join(', ')]] },
  scrooge: { text: "Scrooge, được lấp đầy bằng bằng chứng: người đọc chỉ biết điều đoạn trích cung cấp.", facts: s => [["bằng chứng đã đến", `${ev(s).fly.filter(f => f > 0.98).length} of ${M.EVIDENCE.length}`]] },
  evidence: { text: "Bằng chứng gồm ba loại: mô tả (hình cầu), đối thoại (hình lập phương), hành vi (hình trụ). Mỗi loại đi ra từ dòng chứa nó.", facts: () => M.EVIDENCE.map(e => [e.kind, `${e.words} → ${e.trait}`]) },
  view: { text: "Điểm nhìn của ông: góc nhìn là cách một nhân vật hiểu hoàn cảnh của mình, được định hình bởi xuất thân, nét tính cách, định kiến và các mối quan hệ.", facts: () => [] },
  assembly: { text: "Buổi dạ hội ở Meryton, đêm hai nhân vật chính của tiểu thuyết gặp nhau.", facts: () => [['source', "Pride and Prejudice, Chương 3"]] },
  darcy: { text: "Mr. Darcy: được ngưỡng mộ vì vẻ ngoài và “ten thousand a year” của chàng, rồi bị ghét vì cách cư xử.", facts: () => [["lời nhận xét của chàng", "“She is tolerable”"]] },
  room: { text: "Căn phòng: một góc nhìn tập thể, đảo ngược chỉ trong một buổi tối.", facts: () => [['first', M.VIEWS[0].before], ['then', M.VIEWS[0].after]] },
  mrsb: { text: "Mrs. Bennet: sự không ưa chung chung của bà “sharpened into particular resentment” vì Darcy coi thường con gái bà.", facts: () => [["được định hình bởi", "một mối quan hệ"]] },
  eliz: { text: "Elizabeth Bennet: cô nghe lỏm lời coi thường và còn lại “with no very cordial feelings towards him.” Góc nhìn của cô sẽ thay đổi.", facts: () => [['later', "“Till this moment, I never knew myself.”"]] },
  views: { text: "Bốn góc nhìn về một buổi tối: mỗi góc bộc lộ thông tin khác nhau về Darcy, và điều gì đó về người nhìn.", facts: s => { const t = M.turn(s, 'cones', M.VIEWS.length), v = M.VIEWS[t.k]; return [['now', v.who], ['sees', v.before && t.u < 0.45 ? v.before : v.after], ["được định hình bởi", v.shaped]]; } },
  gallery: { text: "Phòng tranh của Công tước ở Ferrara. Một độc thoại kịch tính: một người nói, một người nghe im lặng, và người đọc nghe lỏm.", facts: () => [['source', "Browning, “My Last Duchess” (1842)"]] },
  portrait: { text: "Bức chân dung của Nữ công tước quá cố, do “Fra Pandolf” vẽ: cách duy nhất bà xuất hiện trong bài thơ.", facts: () => [["bà nói", 'never']] },
  curtain: { text: "Tấm màn che bức chân dung: “none puts by / The curtain I have drawn for you, but I.” Ông kiểm soát ai được thấy bà, như ông từng kiểm soát bà.", facts: () => [["được kéo bởi", "chỉ mình Công tước"]] },
  duke: { text: "Công tước: mọi điều ông nói về vợ đều bộc lộ lòng ghen tuông, kiêu hãnh và sự tàn nhẫn của chính ông.", facts: () => M.SAYS.map(w => [w.said, w.shows]) },
  envoy: { text: "Sứ giả của vị Bá tước có con gái mà Công tước định cưới. Ông không bao giờ nói; mối đe dọa của bài thơ nhắm vào con gái của chủ ông.", facts: () => [['business', "của hồi môn"]] },
  words: { text: "Lời ông: một nhận xét về Nữ công tước (xanh) quay lại thành một sự bộc lộ về Công tước (đỏ).", facts: s => { const t = M.turn(s, 'speaker', M.SAYS.length); return [["ông nói", M.SAYS[t.k].said], ["điều đó cho thấy", M.SAYS[t.k].shows]]; } },
  pavement: { text: "Vỉa hè: nơi những người nói đứng, ngước nhìn lên.", facts: () => [['speaker', "“We people on the pavement”"]] },
  town: { text: "Thị trấn: chữ “we” của bài thơ. Mọi chi tiết về Cory đều là của họ.", facts: () => [['they', "làm việc, chờ đợi, thiếu thốn"]] },
  pedestal: { text: "Kỳ vọng: được dựng từng dòng từ lời mô tả của thị trấn về Cory, và bị bỏ trống bởi dòng cuối.", facts: () => M.CORY.map((c, i) => [`block ${i + 1}`, c.words]) },
  cory: { text: "Richard Cory, chỉ được nhìn từ bên ngoài.", facts: () => [["dòng cuối", "“Went home and put a bullet through his head.”"]] },
  gaze: { text: "Ánh nhìn của thị trấn: góc nhìn của họ là góc nhìn duy nhất bài thơ đưa ra.", facts: () => [] },
  cmpfloor: { text: "Hai phép so sánh trong một câu của A Christmas Carol.", facts: () => M.COMPARE.map(c => [c.from, c.words]) },
  flint: { text: "Đá lửa: cứng và sắc, và là hòn đá đánh ra lửa từ thép. Phép so sánh chứa một gợi ý về điều Scrooge có thể trở thành.", facts: () => [['traits', M.COMPARE[0].traits.join(', ')]] },
  oyster: { text: "Một con hàu: khép kín trong vỏ. Khép kín không có nghĩa là trống rỗng.", facts: () => [['traits', M.COMPARE[1].traits.join(', ')]] },
  scrooge2: { text: "Scrooge, nhân vật được so sánh: các phép so sánh là góc nhìn của người kể chuyện về ông.", facts: () => [] },
  traits: { text: "Những nét mà mỗi phép so sánh truyền sang Scrooge.", facts: () => M.COMPARE.map(c => [c.from, c.traits.join(', ')]) },
  chapel: { text: "Nhà vua một mình cầu nguyện, khoảnh khắc duy nhất trong vở kịch mà Hamlet có thể giết ông ta khi không có vệ sĩ.", facts: () => [['scene', "Hồi 3, Cảnh 3"]] },
  claudius: { text: "Claudius, đang quỳ. Sau khi Hamlet rời đi ông đứng dậy: “My words fly up, my thoughts remain below. / Words without thoughts never to heaven go.”", facts: () => [["có thật sự cầu nguyện?", 'no']] },
  hamlet: { text: "Hamlet: chàng có cơ hội và không nắm lấy. Động cơ chàng nêu và động cơ người đọc suy ra có thể khác nhau.", facts: s => [['now', M.motiveStep(M.U(s, 'motive')) || '…']] },
  sword: { text: "Thanh kiếm: giơ lên (“And now I’ll do’t”), rồi hạ xuống (“Up, sword”).", facts: () => [['used', "không phải lúc này"]] },
  paths: { text: "Hai hướng đi: hành động ngay, hay chờ đợi. Không hành động là một lựa chọn, và là bằng chứng của động cơ.", facts: () => [['taken', 'wait'], ["lý do được nêu", "để đày ông ta xuống địa ngục, không đưa ông ta lên thiên đường"]] },
  scroogeArc: { text: "Scrooge: một nhân vật động. Các độ cao là một cách đọc sự hào phóng của ông, từng stave, được vẽ cho hình này.", facts: s => { const x = M.arcX(M.U(s, 'arc')); return [['stave', `${Math.min(Math.floor(x), M.STAVES)}`], ['first', "“kept the coal-box”"], ['last', "“Make up the fires”"]]; } },
  fredArc: { text: "Fred: một nhân vật tĩnh, vui vẻ từ lời thoại đầu đến lời cuối.", facts: () => [["lời thoại đầu", "“A merry Christmas, uncle!”"]] },
  room3: { text: "Phòng của Louise Mallard, với cửa sổ mở và chiếc ghế bành hướng ra đó.", facts: () => [['outside', "những hàng cây “all aquiver with the new spring life”"]] },
  louise: { text: "Louise Mallard: điều bà cảm thấy bên trong, một bản ngã sẽ “would live for herself.”", facts: s => [['now', M.hourStep(M.U(s, 'shell')).step]] },
  circ: { text: "Hoàn cảnh của bà, thay đổi bên ngoài: vợ, rồi góa phụ, rồi lại vợ.", facts: s => [['now', M.hourStep(M.U(s, 'shell')).outer || '—']] },
  spring: { text: "Qua cửa sổ: “the delicious breath of rain,” chim sẻ, “patches of blue sky.” Khung cảnh đưa thay đổi bên trong vào.", facts: () => [] },
  news: { text: "Tin báo: tên Brently Mallard “leading the list of ‘killed.’”", facts: () => [["do ai mang tới", "chị gái bà Josephine, và Richards"]] },
  brently: { text: "Brently Mallard, người “had been far from the scene of the accident, and did not even know there had been one.”", facts: () => [["phần kết", "“the joy that kills”"]] },
  quest: { text: "Cuộc tìm kiếm của cậu bé trong “Araby”: nó trông sáng thế nào với cậu, một cách đọc được vẽ cho hình này. Nó đi lên, rồi rơi xuống trong một câu.", facts: s => { const t = M.arabyT(M.U(s, 'epiphany')); return [['now', t >= M.EPIPHANY_T ? "sau epiphany" : 'before']]; } },
  gradual: { text: "Để đối chiếu: một thay đổi dần dần sẽ trông thế nào. Epiphany là một cú rơi, không phải một con dốc.", facts: () => [] },
  lamp: { text: "Ánh sáng trong hội trường: “I heard a voice call from one end of the gallery that the light was out.”", facts: () => [['then', "epiphany"]] },
  woods: { text: "Khu rừng trong “A White Heron”: nhà của Sylvia và của con diệc.", facts: () => [['source', "Jewett (1886)"]] },
  sylvia: { text: "Sylvia, nhân vật chính: chín tuổi, sống quen trong rừng, và bị kẹt giữa hai lòng trung thành.", facts: () => [["lựa chọn của cô", 'silence']] },
  other: { text: "Một nhân vật khác làm phản diện: chàng thợ săn trẻ, tử tế và quyến rũ, muốn con diệc cho bộ sưu tập của mình.", facts: () => [["anh đề nghị", "“ten dollars”"]] },
  group: { text: "Một tập thể làm phản diện: “the great world,” lần đầu tiên đưa tay ra với cô.", facts: () => [['note', 'a group or force can function as a character']] },
  nature: { text: "Thiên nhiên làm phản diện: một cơn bão, biển, cái lạnh. Trong truyện này thiên nhiên là đồng minh của Sylvia; ở nơi khác nó là đối thủ.", facts: () => [] },
  self: { text: "Bản thân làm phản diện: xung đột nội tâm. Mong muốn làm anh hài lòng của Sylvia đối lập với lòng trung thành của cô với con diệc.", facts: () => [["lời cô", "“No, she must keep silence!”"]] },
  opposition: { text: "Sự đối lập: lực đẩy ngược lại nhân vật chính, từ loại phản diện nào mà lượt hiện tại cho thấy.", facts: s => { const t = M.turn(s, 'opponents', M.OPPOSE.length); return [['now', M.OPPOSE[t.k].name], ['here', M.OPPOSE[t.k].ex]]; } },
  balance: { text: "Giá trị của cô trên cán cân: cái giá của người thợ săn so với mạng sống của con diệc. Xung đột giữa các nhân vật nảy sinh từ các hệ giá trị khác nhau.", facts: () => [['his', M.VALUES.hunter], ['hers', M.VALUES.sylvia]] },
  court2: { text: "Elsinore: hai người con trai, hai người cha đã chết, một vở kịch.", facts: () => [['source', "Hamlet (c. 1600)"]] },
  hamletF: { text: "Hamlet: nhân vật mà foil làm sáng tỏ. Sự suy xét của chàng hiện ra khi đối chiếu với sự nhanh nhảy của Laertes.", facts: () => [["đáp lại bằng", M.FOILS.hamlet.trait]] },
  laertes: { text: "Laertes, foil: cùng một nỗi oan, không chút do dự.", facts: () => [["đáp lại bằng", M.FOILS.laertes.trait], ['says', M.FOILS.laertes.words]] },
  mirror: { text: "Sự tương phản: giống nhau về nguyên nhân, đối lập về cách đáp lại. Hamlet: “by the image of my cause I see / The portraiture of his.”", facts: () => [['shared', M.SHARED.join('; ')]] },
  sharedc: { text: "Điều họ có chung: một foil cần sự giống nhau trước khi sự khác biệt của nó có thể lộ ra.", facts: () => M.SHARED.map(t => ['both', t]) },
  bars: { text: "Mỗi người đáp lại nỗi oan thế nào: tốc độ hành động và sự suy xét, vẽ thành các thanh. Một cách đọc, không phải một phép đo.", facts: () => [["Laertes", M.FOILS.laertes.trait], ["Hamlet", M.FOILS.hamlet.trait]] },
  quay: { text: "Bến tàu ở North Wall, Dublin: nhà ga “full of soldiers with brown baggages.”", facts: () => [["đi tới", "Buenos Ayres"]] },
  railing: { text: "Thanh lan can sắt: thứ cô nắm thay vì bàn tay của Frank.", facts: () => [["hành động của cô", "“Her hands clutched the iron in frenzy.”"]] },
  ship: { text: "Con tàu, “with illumined portholes,” nhổ neo mà không có cô.", facts: () => [["tiếng còi của nó", "“long mournful”"]] },
  eveline: { text: "Eveline: điều cô làm, đối lập với điều cô nghĩ.", facts: s => [['now', M.tornU(M.U(s, 'torn')).grip > 0.5 ? "nắm chặt lan can" : "nghĩ đến trốn thoát"]] },
  frank: { text: "Frank, một thủy thủ, người “had a home waiting for her” ở Buenos Ayres.", facts: () => [["ông nói", '“Come!”']] },
  thoughts: { text: "Những ý nghĩ riêng của cô: lý lẽ để ra đi. Chúng đi về phía con tàu; cô thì không.", facts: () => M.THOUGHTS.map(t => ["cô nghĩ", t]) },
  jardins: { text: "Jardins Publiques vào một ngày Chủ nhật: ban nhạc, những chiếc ghế đá, đám đông.", facts: () => [['source', "Mansfield, “Miss Brill” (1920)"]] },
  company: { text: "Đoàn người: nhóm mà Miss Brill tưởng tượng mình thuộc về. Khi bà rời đi, nó khép lại mà không có bà.", facts: s => [['now', M.ringStep(M.U(s, 'ring')).step]] },
  brill: { text: "Miss Brill, người dạy tiếng Anh và đọc báo cho một người bệnh, và tin rằng mình có “a part” trong buổi biểu diễn Chủ nhật.", facts: () => [["bà đã phán xét", "“odd, silent, nearly all old”"]] },
  couple: { text: "Cậu bé và cô gái: với bà, “the hero and heroine, of course.” Với họ, bà là kẻ cản đường.", facts: () => [["từ họ dùng cho bà", "“that stupid old thing”"]] },
  remark: { text: "Lời nhận xét loại bà ra, và phép so sánh chế nhạo chiếc áo lông của bà: “exactly like a fried whiting.”", facts: () => [] },
  room2: { text: "Phòng của bà, “like a cupboard”: chính từ bà dùng cho nơi những người già dường như đã đến.", facts: () => [['she', "ngồi đó rất lâu"]] },
  furbox: { text: "Chiếc hộp đựng chiếc áo lông. Bà cất chiếc áo “without looking,” và nghe tiếng khóc từ chiếc hộp.", facts: s => [['now', M.ringStep(M.U(s, 'ring')).step]] },
  passage2: { text: "Đoạn cuối của “Miss Brill,” mỗi dòng một thanh; các dòng được đánh dấu là bằng chứng.", facts: () => M.CLAIM_EV.map(w => ['detail', `“${w}”`]) },
  essay: { text: "Bằng chứng và commentary: mỗi chi tiết, được chọn và được giải thích. Hàng lớn nhất của thang chấm.", facts: () => [['points', `${R[1].pts} of ${E.points}`]] },
  thesis: { text: "Luận điểm: một cách diễn giải có thể bảo vệ được mà bằng chứng ủng hộ.", facts: () => [['points', `${R[0].pts}`], ['here', "giấc mơ thuộc về của bà vỡ tan, và bà giấu nỗi đau"]] },
  soph: { text: "Sophistication: sự phức tạp, được duy trì. Ở đây, sự mỉa mai khi bà bị phán xét như bà đã phán xét người khác.", facts: () => [['points', `${R[2].pts}`]] },
};
