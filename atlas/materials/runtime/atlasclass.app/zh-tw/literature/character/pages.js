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
const rubric = `<table class="data"><tr><th>列</th><th>分數</th><th>得分條件</th></tr>${R.map(r => `<tr><td>${r.row}</td><td>${r.pts}</td><td>${r.what}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第 1 章", title: "性格", sub: "觀點、動機與轉變",
    body: `
      <p class="lede">角色是由文字構成的。關於一個角色，你知道的一切都是透過一段描述、一句對話或一個被敘述的行動告訴你的，而且是有人選擇了要告訴你。</p>
      <p>這張圖以縮小的形式展示了這一點。<i>A Christmas Carol</i> 的一段文字是一張紙，它的行是一條條橫條。被標記的行承載著證據:敘述者說 Scrooge 是什麼樣的人、Scrooge 說了什麼、Scrooge 做了什麼。每個細節都飛向那個棋子，把他填滿，最後他得到屬於自己的觀點，也就是那個圓錐:他看待自己世界的方式。</p>
      <p>AP English Literature 把這個大概念稱為<b>角色（Character）</b>，它的持久理解就是這一章的藍圖:文學中的角色讓讀者得以研究並探索這些角色所代表的各種價值觀、信念、假設、偏見和文化規範。你會讀到細節如何揭示一個角色;什麼是觀點，以及什麼塑造了它;說話者如何不自覺地洩露自己;描述所建立的期待;比較;動機;會改變的角色與不會改變的角色;頓悟（epiphany）;主角、反派（antagonist）與襯托角色（foil）;與行動相矛盾的想法;一個角色在群體之內或之外;以及一個角色如何回應結局。最後一頁把這一切變成一篇作文。</p>
      <p>在考試中，關於角色的題目占 ${E.mcq} 道選擇題的 ${E.charLo}–${E.charHi}%(${E.mcqMin} 分鐘，占總分 ${E.mcqWeight}%)。角色也是許多小說散文分析（Prose Fiction Analysis）題目的主題，這是 ${E.frq} 篇作文之一(合計 ${E.frqMin} 分鐘，占 ${E.frqWeight}%)。這裡的例子來自短篇小說、詩歌與戲劇，和考試的選文一樣。你不會被要求說出角色的原型名稱;你會被問的是一個細節顯示了什麼，以及它為什麼重要。</p>`,
    cam: { target: [ST.reveal + 0.2, 2.6, 0], az: -8, el: 10, dist: 54 }, lit: 'evidence', look: {}, scene: 'reveal',
    fig: "由證據建立起來的角色",
  },
  {
    kicker: "1.A", title: "文本如何揭示一個角色", sub: "描述、對話與行為，以及是誰提供它們",
    body: `
      <p class="lede">Description, dialogue and behavior reveal characters to readers. Here are all three, from the first pages of <i>A Christmas Carol</i>.</p>
      ${prose([`Oh! But he was a tight-fisted hand at the grind-stone, Scrooge! a squeezing, wrenching, grasping, scraping, clutching, covetous, old sinner! Hard and sharp as flint, from which no steel had ever struck out generous fire; secret, and self-contained, and solitary as an oyster.`], "Charles Dickens, A Christmas Carol (1843), Stave One:描述")}
      ${prose([M.CAROL.dialogue], "同一段:對話，回應他外甥的 “A merry Christmas, uncle!”")}
      ${prose([M.CAROL.behavior], "同一段:行為")}
      <ul>
        <li><b>Description</b> tells you directly. Five participles pile up (“squeezing, wrenching, grasping, scraping, clutching”), every one a hand closing on something.</li>
        <li><b>Dialogue</b> shows you. Two words answer a Christmas greeting, and they dismiss it.</li>
        <li><b>Behavior</b> lets you infer. No one calls him cruel to his clerk; he simply keeps the coal.</li>
      </ul>
      <p><b>Who describes</b> matters too: a description may come from a speaker, a narrator, other characters, or the character himself. Here the narrator judges openly (“old sinner!”). A character’s own description of himself, or another character’s description of him, has to be weighed: who is talking, and what do they want? Every detail tied to a character, even the coal, adds to your reading of him.</p>
      <p>On the exam the stems read “The description of Scrooge in lines 1–3 chiefly serves to,” or “Scrooge’s reply to his nephew primarily reveals.” The traps: an answer true of Scrooge but not of <i>these</i> lines, and an answer that turns a detail into a fact about the plot.</p>
      ${essay("Dickens 先用一連串抓取的動詞描述 Scrooge，再讓他用兩個字證實這一點，所以等我們看到職員那一塊孤零零的煤時，不必有人說明，我們就讀出了那份殘忍。")}`,
    cam: { target: [ST.reveal + 0.4, 2.8, 0], az: 6, el: 8, dist: 56 }, lit: 'passage', look: {}, scene: 'reveal',
    fig: "描述、對話、行為",
  },
  {
    kicker: "1.A", title: "觀點", sub: "角色如何理解自己的處境",
    body: `
      <p class="lede">Perspective is how narrators, characters or speakers understand their circumstances; it is informed by background, personality traits, biases and relationships.</p>
      ${prose([`… his friend Mr. Darcy soon drew the attention of the room by his fine, tall person, handsome features, noble mien, and the report, which was in general circulation within five minutes after his entrance, of his having ten thousand a year. The gentlemen pronounced him to be a fine figure of a man, the ladies declared he was much handsomer than Mr. Bingley, and he was looked at with great admiration for about half the evening, till his manners gave a disgust which turned the tide of his popularity; for he was discovered to be proud, to be above his company, and above being pleased …`], "Jane Austen, Pride and Prejudice (1813), 第 3 章")}
      <p>Read each view as the product of its viewer. The room admires Darcy as long as his money is the news, then turns on him. Mrs. Bennet’s dislike, Austen says, was “sharpened into particular resentment by his having slighted one of her daughters”: a relationship shapes the perspective. Elizabeth overhears him call her “tolerable: but not handsome enough to tempt <i>me</i>,” and is left “with no very cordial feelings towards him.” Darcy has a perspective too, and his remark shows it: his pride, his bad mood, his sense of rank.</p>
      <p>A perspective is both <b>shaped and revealed</b> by relationships, setting, events and ideas. Different perspectives reveal different information and lead to different readings; the figure shows four cones aimed at one man, each seeing something else. And a perspective may shift: many chapters later Elizabeth cries, “Till this moment, I never knew myself.”</p>
      <p>Exam stems: “The narrator’s description of the company’s opinion suggests,” or “Elizabeth’s view of Darcy is shaped chiefly by.” Distinguish the character’s perspective from the narrator’s: Austen’s narrator lets us see the room’s fickleness that the room cannot see.</p>
      ${essay("Austen 讓整個舞會的賓客在一個晚上之內就評判了 Darcy，而這個評價逆轉得這麼快，從 “a fine figure of a man” 變成 “the proudest, most disagreeable man in the world,” 顯示他們的判斷多麼依賴地位和受傷的自尊。")}`,
    cam: { target: [ST.cones + 0.4, 2.2, 0.4], az: -6, el: 16, dist: 54 }, lit: 'views', look: {}, scene: 'cones',
    fig: "看待 Darcy 的四種方式",
  },
  {
    kicker: "1.A", title: "說話者不自覺地洩露自己", sub: "用字、細節與思想的結構",
    body: `
      <p class="lede">Characters reveal their perspectives and biases through the words they use, the details they give, the organization of their thinking, their decisions and their actions.</p>
      ${poem(["She had", "A heart—how shall I say?—too soon made glad,", "Too easily impressed; she liked whate’er", "She looked on, and her looks went everywhere."], "Robert Browning, “My Last Duchess” (1842), 第 21–24 行", 21)}
      ${poem(["… as if she ranked", "My gift of a nine-hundred-years-old name", "With anybody’s gift."], "同上，第 32–34 行", 32)}
      ${poem(["Oh, sir, she smiled, no doubt,", "Whene’er I passed her; but who passed without", "Much the same smile? This grew; I gave commands;", "Then all smiles stopped together."], "同上，第 43–46 行", 43)}
      <p>The Duke of Ferrara is showing a portrait of his late wife to the envoy of a Count whose daughter he means to marry. Everything he says about her comes back as a fact about him. “Too soon made glad” blames her for being happy; “her looks went everywhere” is jealousy; the “nine-hundred-years-old name” is the gift he thinks should outrank a bough of cherries. The <b>organization</b> of his thinking gives him away as well: he hesitates (“how shall I say?”), interrupts himself, then states the most terrible fact in a few flat words, “I gave commands; / Then all smiles stopped together,” and moves straight on to the dowry.</p>
      <p>Because a speaker is often the only source of the story, a reader’s understanding of any character in it depends on that speaker’s perspective. We never hear the Duchess. We see her only through a man who, it seems, had her killed, and what he resents in her (warmth, gratitude, delight) is exactly what makes her sympathetic to us.</p>
      <p>Exam stems: “The speaker’s attitude toward the Duchess is best described as,” “The parenthetical ‘how shall I say?’ suggests.” The trap is to take him at his word.</p>
      ${essay("公爵想描述一位不值得的妻子，但他吞吞吐吐的句法，以及他對 “a nine-hundred-years-old name” 的自豪，反而描述了一個無法忍受自己只是眾多喜悅之一的男人。")}`,
    cam: { target: [ST.speaker + 0.2, 2.8, 0], az: -10, el: 10, dist: 56 }, lit: 'words', look: {}, scene: 'speaker',
    fig: "他對她的描述",
  },
  {
    kicker: "1.A", title: "被滿足或被打破的期待", sub: "一段描述所承諾的",
    body: `
      <p class="lede">The description of a character creates expectations for that character’s behavior; whether the character meets them shapes a reader’s interpretation.</p>
      ${poem(["Whenever Richard Cory went down town,", "We people on the pavement looked at him:", "He was a gentleman from sole to crown,", "Clean favored, and imperially slim.", "|And he was always quietly arrayed,", "And he was always human when he talked;", "But still he fluttered pulses when he said,", "“Good-morning,” and he glittered when he walked.", "|And he was rich,—yes, richer than a king,—", "And admirably schooled in every grace:", "In fine, we thought that he was everything", "To make us wish that we were in his place.", "|So on we worked, and waited for the light,", "And went without the meat, and cursed the bread;", "And Richard Cory, one calm summer night,", "Went home and put a bullet through his head."], "Edwin Arlington Robinson, “Richard Cory” (1897)")}
      <p>Fourteen lines build an expectation, block by block, as the figure stacks them: a gentleman, slim, gracious, rich, “everything.” The last line breaks it. The break sends you back to reread, and the rereading is the point: every detail came from “we people on the pavement,” who saw only his surface. The details associated with him are the town’s envy, not his life. The ending does not reveal a secret about Cory; it reveals what the town never knew.</p>
      <p>Expectations can also be met. When Scrooge, described as “solitary as an oyster,” refuses his nephew’s dinner, the description is confirmed, and the confirmation is what makes his later change a surprise.</p>
      <p>Exam stems: “The final two lines primarily serve to,” “The speaker’s use of ‘we’ emphasizes.” The trap answer reads the ending as the town’s judgment of Cory; it is a judgment of the town’s way of seeing.</p>
      ${essay("Robinson 讓鎮上的人用表面的東西拼出 Cory (“imperially slim,” “richer than a king”)，所以他的自殺指控的不是他隱藏的絕望，而是他們無法想像有這種絕望的失敗。")}`,
    cam: { target: [ST.pedestal - 0.4, 2.8, 0.4], az: -8, el: 18, dist: 52 }, lit: 'pedestal', look: {}, scene: 'pedestal',
    fig: "一個被建立又被打破的期待",
  },
  {
    kicker: "1.A", title: "比較", sub: "一個比較對兩邊說了什麼",
    body: `
      <p class="lede">When narrators, characters or speakers compare a character to something or someone else, they reveal their perspective on that character, and may reveal something innate about the character.</p>
      ${prose(["Hard and sharp as flint, from which no steel had ever struck out generous fire; secret, and self-contained, and solitary as an oyster."], "Charles Dickens, A Christmas Carol (1843), Stave One")}
      <p>Two comparisons, two kinds of trait. Flint gives <b>hard</b> and <b>sharp</b>. The oyster gives <b>secret</b>, <b>self-contained</b>, <b>solitary</b>. But each also carries more than the narrator states. Flint is the stone that makes fire when steel strikes it: “no steel had <i>ever</i>” struck generous fire from Scrooge, which leaves open that some steel could. An oyster is closed, not empty. The comparisons judge him, and they also hint at what the Spirits will find.</p>
      ${prose(["“It’s her fu-fur which is so funny,” giggled the girl. “It’s exactly like a fried whiting.”"], "Katherine Mansfield, “Miss Brill” (1920)")}
      <p>A comparison made by a character tells you about the one who makes it. The girl’s simile is cruel, and that is the point: it reveals her more than it reveals Miss Brill. When the Duke says his wife thanked men “as if she ranked / My gift of a nine-hundred-years-old name / With anybody’s gift,” the comparison is his, and it reveals his pride.</p>
      <p>Exam stems: “The comparison in line 4 suggests that,” “The simile ‘solitary as an oyster’ emphasizes.” Ask two questions of every comparison: what does it say about the character, and what does it say about the one comparing?</p>
      ${essay("Dickens 把 Scrooge 寫成 “hard and sharp as flint,” 既譴責了他，也悄悄預告他會悔改，因為 flint 是能擊出火花的石頭。")}`,
    cam: { target: [ST.oyster, 2.2, 0], az: -4, el: 10, dist: 52 }, lit: 'traits', look: {}, scene: 'oyster',
    fig: "燧石與牡蠣",
  },
  {
    kicker: "1.A", title: "動機", sub: "解讀行動與不行動",
    body: `
      <p class="lede">Readers can infer a character’s motives from that character’s actions or inactions. Characters’ choices, in speech, action and inaction, reveal what they value.</p>
      ${poem(["Now might I do it pat, now he is praying.", "And now I’ll do’t. And so he goes to heaven;", "And so am I reveng’d. That would be scann’d:", "A villain kills my father, and for that", "I, his sole son, do this same villain send", "To heaven."], "William Shakespeare, Hamlet (c. 1600), Act 3, Scene 3")}
      ${poem(["Up, sword, and know thou a more horrid hent:", "When he is drunk asleep; or in his rage …"], "相同")}
      <p>Hamlet finds Claudius alone, kneeling, and does not kill him. He gives a motive: killed at prayer, Claudius would go to heaven, and Hamlet wants him damned. But inaction is evidence too, and readers have long asked whether the stated motive is the real one. Is it the cold logic of revenge, or another of the delays that fill the play, a conscience looking for a reason? The scene then gives the audience something Hamlet cannot know: Claudius rises and says, “My words fly up, my thoughts remain below.” He was not truly praying. The reason for waiting was false.</p>
      <p>A character’s significance often shows in their <b>agency</b>, what they choose to do or refuse to do, and in nuanced description. The figure lays out the two courses and lights the one he takes.</p>
      <p>Exam stems: “Hamlet’s decision not to act primarily reveals,” “Which of the following best describes Hamlet’s reasoning?” A strong answer separates the motive a character <i>states</i> from the motive his actions <i>suggest</i>, and lets the passage decide how far to trust him.</p>
      ${essay("Hamlet 放過了跪著的國王，理由複雜到聽起來像藉口，而 Claudius 的自白 “my thoughts remain below,” 把這個理由變成這齣戲最殘酷的反諷。")}`,
    cam: { target: [ST.motive - 0.8, 2.4, 0.6], az: -8, el: 12, dist: 56 }, lit: 'paths', look: {}, scene: 'motive',
    fig: "現在行動，還是等待",
  },
  {
    kicker: "1.B", title: "動態角色與靜態角色", sub: "誰改變、誰不變，以及這代表什麼",
    body: `
      <p class="lede">A dynamic character develops over the narrative and often makes choices that shape its climax or resolution. Some characters remain unchanged, or largely unaffected by events.</p>
      ${prose(["“I will honour Christmas in my heart, and try to keep it all the year.”"], "Charles Dickens, A Christmas Carol (1843), Stave Four")}
      ${prose(["Scrooge was better than his word. He did it all, and infinitely more; and to Tiny Tim, who did NOT die, he was a second father."], "同上，Stave Five")}
      <p>The figure plots a reading of Scrooge’s generosity stave by stave (a reading, not a measurement). His line climbs; the change is the plot, and his choices make the ending: Tiny Tim lives because Scrooge acts. His nephew Fred is <b>static</b>: cheerful in Stave One (“A merry Christmas, uncle!”) and cheerful at the end. Static is not a flaw. Fred’s steadiness is the standard Scrooge finally meets.</p>
      <p>Change can be <b>external</b> (health, wealth, position) or <b>internal</b> (psychological, emotional), and one can lead to the other. Scrooge’s inner change shows in outer acts, and the book draws the line for us: the man who “kept the coal-box in his own room” now shouts “Make up the fires.”</p>
      <p><b>Minor characters</b> often stay unchanged because the narrative does not focus on them; they may exist to advance the plot or to interact with major characters. Readers’ interpretations often turn on whether a character changes, and on what that change, or its absence, means.</p>
      <p>Exam stems: “Over the course of the passage, the character’s attitude shifts from … to,” “The contrast between the character’s behavior at the beginning and at the end emphasizes.” Name both ends of a change and the cause.</p>
      ${essay("Fred 從不改變，而這正是他重要的原因:他始終不變的歡迎，衡量出 Scrooge 要走多遠才能接受它。")}`,
    cam: { target: [ST.arc + 2.6, 2.8, 0], az: -4, el: 4, dist: 48 }, lit: 'scroogeArc', look: {}, scene: 'arc',
    fig: "一條線往上爬，一條線保持水平",
  },
  {
    kicker: "1.B", title: "因處境而來的改變", sub: "外在事件，內在改變",
    body: `
      <p class="lede">Changes in a character’s circumstances may lead to changes in that character. Often the change emerges directly from a conflict of values in the narrative.</p>
      ${prose(["Now her bosom rose and fell tumultuously. She was beginning to recognize this thing that was approaching to possess her, and she was striving to beat it back with her will—as powerless as her two white slender hands would have been. When she abandoned herself a little whispered word escaped her slightly parted lips. She said it over and over under her breath: “free, free, free!”"], "Kate Chopin, “The Story of an Hour” (1894)")}
      <p>Louise Mallard is told that her husband has died in a railroad disaster. That is an <b>external</b> change: in one telegram, wife becomes widow. Alone at an open window, among “the new spring life,” she feels an <b>internal</b> one: “There would be no one to live for her during those coming years; she would live for herself.” The conflict of values is in the story’s own words: love against “this possession of self-assertion which she suddenly recognized as the strongest impulse of her being.”</p>
      <p>Then the outer change is undone. Brently Mallard walks in, never near the accident, and she dies. The doctors say “she had died of heart disease—of the joy that kills.” The reader knows better: the inner change could not survive the return of the old circumstance. The figure draws the circumstance as a translucent shell (wife, widow, wife) and the inner change as a red core that the shell’s return extinguishes.</p>
      <p>Exam stems: “The open window primarily serves to,” “The final sentence is ironic because.” Keep cause and effect in order: what changed outside, what changed inside, and which caused which.</p>
      ${essay("Chopin 讓一個外在的改變在內心釋放了 Louise Mallard，接著用一個句子逆轉了這個外在改變，而醫生的診斷 “the joy that kills,” 顯示她身邊的人多麼無法想像她失去了什麼。")}`,
    cam: { target: [ST.shell, 2.8, 0], az: -6, el: 10, dist: 50 }, lit: 'louise', look: {}, scene: 'shell',
    fig: "寡婦，自由，妻子",
  },
  {
    kicker: "1.B", title: "頓悟", sub: "一個突然的領悟",
    body: `
      <p class="lede">Characters can change gradually, or suddenly, through a moment of realization, an <b>epiphany</b>. An epiphany lets a character see things in a new light and is often tied to a central conflict.</p>
      ${prose(["Gazing up into the darkness I saw myself as a creature driven and derided by vanity; and my eyes burned with anguish and anger."], "James Joyce, “Araby,” Dubliners (1914):最後一句")}
      <p>The boy in “Araby” has made a quest of his crush. Her name is “like a summons to all my foolish blood”; carrying his aunt’s parcels through the market, “I imagined that I bore my chalice safely through a throng of foes.” He reaches the bazaar late, hears a shop girl’s small talk with two young men, and the hall goes dark: “the light was out.” Then the sentence above. The figure plots a reading of how bright the quest looks to him, rising through the story and dropping to the floor in one sentence. A gradual change (the faint line) would slope; an epiphany falls.</p>
      <p>An epiphany may affect the plot by causing a character to act on the sudden realization. Elizabeth Bennet’s (“Till this moment, I never knew myself”) changes how she treats Darcy and drives the rest of <i>Pride and Prejudice</i>. The boy’s comes on the last line, so its consequence is left to the reader.</p>
      <p>Exam stems: “The final paragraph marks a shift from … to,” “In context, ‘driven and derided by vanity’ suggests that the narrator.” Notice that an older narrator is looking back at a younger self: the realization is the boy’s, the words for it the man’s.</p>
      ${essay("Joyce 把男孩的差事建構成一場十字軍東征, “my chalice … through a throng of foes,” 所以一個黑暗的大廳和幾句無意中聽到的話，就能在一個句子裡讓整段浪漫幻想崩塌。")}`,
    cam: { target: [ST.epiphany + 0.2, 3.0, 0], az: -4, el: 4, dist: 50 }, lit: 'quest', look: {}, scene: 'epiphany',
    fig: "一場追尋，以及它崩落的那一刻",
  },
  {
    kicker: "1.C", title: "主角與反派", sub: "是誰或什麼在對抗主要角色",
    body: `
      <p class="lede">The main character is the protagonist; the antagonist opposes the protagonist, and may be another character, the protagonist’s internal conflicts, a collective such as society, or nature. A group or force can function as a character.</p>
      ${prose(["No, she must keep silence! What is it that suddenly forbids her and makes her dumb? Has she been nine years growing and now, when the great world for the first time puts out a hand to her, must she thrust it aside for a bird’s sake?"], "Sarah Orne Jewett, “A White Heron” (1886)")}
      <p>Sylvia, a girl of nine living with her grandmother on a farm in the woods, meets a young hunter who collects birds, “stuffed and preserved, dozens and dozens of them,” and wants the white heron. “I would give ten dollars to anybody who could show it to me,” he says. She climbs a great pine at dawn, finds the nest, and then cannot tell him.</p>
      <p>Who is the antagonist? The hunter, as a character; also “the great world” he comes from, a collective with money and its own values; and, in the end, Sylvia herself, since the struggle is between her wish to please him and her loyalty to the heron. The figure turns each kind of opponent toward her in turn.</p>
      <p>Protagonists and antagonists may represent <b>contrasting values</b>, and conflict among characters often arises from their different value systems. The hunter is “most kind and sympathetic,” yet Sylvia “could not understand why he killed the very birds he seemed to like so much.” His values put a price on the heron; hers do not. The figure’s balance weighs “ten dollars” against the heron’s life.</p>
      <p>Exam stems: “The conflict in the passage is primarily between,” “The young man and Sylvia differ chiefly in.” A trap answer makes the hunter a villain; Jewett makes him likable, which is what makes Sylvia’s choice hard.</p>
      ${essay("Jewett 把獵人寫得和善，所以 Sylvia 真正的反派是她自己的渴望，而她的沉默變成了一個選擇，選擇白鷺的生命，而不是 “the great world” 和它的十美元。")}`,
    cam: { target: [ST.opponents, 2.4, 0], az: -6, el: 16, dist: 56 }, lit: 'sylvia', look: {}, scene: 'opponents',
    fig: "四種對手",
  },
  {
    kicker: "1.C", title: "襯托角色（foil）", sub: "一種點亮角色的對比",
    body: `
      <p class="lede">Foil characters (foils) illuminate, through contrast, the traits, attributes or values of another character.</p>
      ${poem(["How came he dead? I’ll not be juggled with.", "To hell, allegiance! Vows, to the blackest devil!", "Conscience and grace, to the profoundest pit!", "I dare damnation."], "William Shakespeare, Hamlet (c. 1600), 第 4 幕第 5 場:Laertes")}
      ${poem(["For by the image of my cause I see", "The portraiture of his."], "同上，第 5 幕第 2 場:Hamlet 談 Laertes")}
      <p>Laertes and Hamlet share a situation: each has a father killed, each is sworn to revenge. They answer it in opposite ways. Laertes storms the palace and throws conscience “to the profoundest pit”; asked what he would do to show himself his father’s son, he says, “To cut his throat i’ th’ church.” Hamlet, with the King at prayer, put up his sword. Set side by side, Laertes’ speed makes Hamlet’s reflection visible, and Hamlet’s scruples make Laertes’ recklessness frightening. Hamlet himself names the likeness: “by the image of my cause I see / The portraiture of his.”</p>
      <p>A foil works through likeness first: the more two characters share, the more their difference shows. Austen’s narrator marks a foil outright at the Meryton assembly: Bingley “danced every dance … What a contrast between him and his friend!”</p>
      <p>Exam stems: “The contrast between Laertes and Hamlet primarily serves to,” “Bingley functions in the passage chiefly to.” A foil answer names a trait of the main character that the contrast brings out, not merely the difference itself.</p>
      ${essay("Shakespeare 給了 Laertes 與 Hamlet 相同的冤屈，卻沒有給他一絲猶豫，這個對比把 Hamlet 的拖延從軟弱變成了更接近良知的東西。")}`,
    cam: { target: [ST.foil, 2.6, 0], az: -6, el: 10, dist: 52 }, lit: 'mirror', look: {}, scene: 'foil',
    fig: "同一個起因，兩種回應",
  },
  {
    kicker: "1.E", title: "想法與行動相反", sub: "私下的價值觀與公開宣稱的價值觀，以及複雜性",
    body: `
      <p class="lede">Inconsistencies between characters’ private thoughts and their actual behavior reveal tensions between private and professed values. A character’s competing, conflicting or inconsistent choices make a text complex.</p>
      ${prose(["She stood up in a sudden impulse of terror. Escape! She must escape! Frank would save her. He would give her life, perhaps love, too. But she wanted to live. Why should she be unhappy? She had a right to happiness."], "James Joyce, “Eveline,” Dubliners (1914)")}
      ${prose(["All the seas of the world tumbled about her heart. He was drawing her into them: he would drown her. She gripped with both hands at the iron railing."], "同上，在碼頭")}
      <p>Eveline has promised to leave Dublin with Frank, a sailor, for Buenos Ayres. Her thoughts run one way: “Escape! She must escape!” Her body runs the other: at the boat, she grips the railing and does not move. Neither is false. Her mind has another promise in it too (she promised her dying mother to keep the home together), and the prayer that comes out of her is “to show her what was her duty.” The figure lets her thoughts float toward the ship while her hands stay on the iron.</p>
      <p>The final image is the complexity made visible: “She set her white face to him, passive, like a helpless animal. Her eyes gave him no sign of love or farewell or recognition.” Is it fear, duty, wisdom about Frank, or paralysis? The story will not choose, and an essay should not pretend it does.</p>
      <p>Exam stems: “The contrast between Eveline’s thoughts and her actions at the quay suggests,” “The simile ‘like a helpless animal’ emphasizes.” The trap is an answer that resolves the tension (“she realizes Frank is deceiving her”) when the passage keeps it open.</p>
      ${essay("Joyce 給了 Eveline 所有離開的理由，卻給了她一個不肯離開的身體，所以這個故事的意義就在於她對自己說的話與她的雙手所做的事之間的距離。")}`,
    cam: { target: [ST.torn + 0.2, 2.4, 0], az: -6, el: 10, dist: 52 }, lit: 'thoughts', look: {}, scene: 'torn',
    fig: "她的思緒離開了;她留下來",
  },
  {
    kicker: "1.D", title: "角色與群體", sub: "納入、排除，以及它們揭示了什麼",
    body: `
      <p class="lede">To understand a character, examine how that character interacts with other characters, groups or forces. A character’s inclusion in a group, or exclusion from it, reveals the group’s attitude toward the character and possibly the character’s attitude toward the group.</p>
      ${prose(["They were all on the stage. They weren’t only the audience, not only looking on; they were acting. Even she had a part and came every Sunday. No doubt somebody would have noticed if she hadn’t been there; she was part of the performance after all."], "Katherine Mansfield, “Miss Brill” (1920)")}
      ${prose(["“But why? Because of that stupid old thing at the end there?” asked the boy. “Why does she come here at all—who wants her? Why doesn’t she keep her silly old mug at home?”"], "相同")}
      <p>Every Sunday Miss Brill sits in the public gardens, listens to the band, and watches the crowd. Earlier she has looked down on the old people on the benches: “odd, silent, nearly all old,” as if they had come “from dark little rooms or even—even cupboards!” Now she imagines herself inside the company, one actor among many. The young couple’s words put her out of it in one stroke.</p>
      <p>Both directions matter. The group’s attitude toward her is plain: “who wants her?” Her attitude toward the group is quieter and more revealing: she wanted to belong to people she had privately judged, and the couple’s word for her, “old,” is her word for them. The figure draws the company as a ring, puts her in it, and closes the ring when she leaves.</p>
      <p>Exam stems: “The boy’s question primarily serves to,” “Miss Brill’s view of the other people in the gardens suggests.” Keep apart what the group thinks of the character and what the character thinks of the group.</p>
      ${essay("Mansfield 讓 Miss Brill 把自己寫進星期天的人群，再把判決交給兩個陌生人，他們的 “who wants her?” 重複了她自己對所有人的評斷。")}`,
    cam: { target: [ST.ring + 0.8, 2.0, 0.4], az: -4, el: 22, dist: 68 }, lit: 'company', look: {}, scene: 'ring',
    fig: "先在圈內，然後被擠出",
  },
  {
    kicker: "1.E", title: "對結局的回應", sub: "故事結束時，角色做了什麼",
    body: `
      <p class="lede">A character’s response to the resolution, in words or actions, reveals the character’s own values, and may be inconsistent with the character’s earlier behavior or perspective.</p>
      ${prose([M.BRILL_END], "Katherine Mansfield, “Miss Brill” (1920):最後一段")}
      <p>Read the response against the established pattern. Miss Brill’s Sundays are a ritual: the honey-cake, the almond that makes “a great difference,” the kettle lit “in quite a dashing way.” Now she passes the baker’s by. The room she goes home to is “like a cupboard,” the very word she used for the old people she pitied. She puts away the fur “without looking.” She does not say that she is hurt; the crying she hears comes, she thinks, from the box.</p>
      <p>Inconsistencies and unexpected developments affect how readers interpret the character, other characters, the plot, its conflicts, the narrator’s perspective and the setting. Here the break in routine tells us more than any statement could. The displaced sound of crying reveals what she values (her dignity, the fiction that keeps her going) and that she will not, or cannot, face the hurt directly. The same holds for Louise Mallard and Scrooge: the last thing a character does is evidence.</p>
      <p>Exam stems: “The final sentence suggests that Miss Brill,” “The detail that she ‘passed the baker’s by’ primarily indicates.” Ask what changed from the established pattern and what that change reveals.</p>
      ${essay("Miss Brill 從未說出她的屈辱;她跳過蜂蜜蛋糕，把毛皮收起來 “without looking,” 聽到的是毛皮的哭聲而不是她自己的，而這種移轉就是這個故事中最後、也最尖銳的角色塑造。")}`,
    cam: { target: [ST.ring + 1.0, 2.0, 0], az: 8, el: 14, dist: 68 }, lit: 'furbox', look: {}, scene: 'ring',
    fig: "回到毛皮盒子",
  },
  {
    kicker: "1.E", title: "從角色到論點", sub: "把閱讀變成作文",
    body: `
      <p class="lede">小說散文分析（Prose Fiction Analysis）作文常常會問，作者如何發展一個角色、一段關係，或一個角色複雜的觀點。它依分析型評分標準計分，共 ${E.points} 分。</p>
      ${rubric}
      <p>圖中以 “Miss Brill” 的最後一段建構出一份答案。四個細節成為<b>證據</b>(藍色方塊): “passed the baker’s by,” “like a cupboard,” “without looking,” “something crying.” 證據本身不是得分點;說明每個細節功能的評述才是得分的來源。在它們之上是<b>論點</b>(紅色):一個別人可以反駁的主張，說明這些細節顯示了什麼。頂端那層薄蓋是<b>老練度（sophistication）</b>，在這裡是這個反諷:她被評判的方式，正是她評判別人的方式。</p>
      <ul>
        <li><b>能得分的論點</b>是站得住腳的詮釋，不是摘要: “Mansfield uses Miss Brill’s broken routine to show a woman protecting her dignity by refusing to name her pain.” 不是: “Miss Brill goes to the park and is insulted.”</li>
        <li><b>評述（commentary）</b>說明每個細節如何建立這個主張: “The room ‘like a cupboard’ returns her own phrase for the old people she pitied, so the insult she overheard has become her verdict on herself.”</li>
        <li><b>老練度</b>來自張力與複雜性:角色相互競爭的價值觀、角色自己看不見的反諷、經過權衡的其他解讀，而且是貫穿整篇作文持續發展，而不是在最後一句硬加上去。</li>
      </ul>
      <p>這一章每一頁的習慣就是方法:問是誰提供了一個細節、是什麼觀點塑造了它、它承諾或打破了什麼、一個比較對兩邊說了什麼、一個行動或不行動揭示了什麼，以及到最後什麼改變了、什麼沒有。每一個答案都是一句評述。</p>`,
    cam: { target: [ST.claim - 0.2, 2.4, 0], az: -6, el: 10, dist: 52 }, lit: 'thesis', look: {}, scene: 'claim',
    fig: "把細節變成論點",
  },
];

const ev = s => M.revealU(M.U(s, 'reveal'));
export const PLATES = {
  passage: { text: "選文:取自 A Christmas Carol 開頭幾頁的三段短摘錄，每一行是一條橫條。被標記的行承載著證據。", facts: () => [['lines', `${M.CAROL_LINES.filter(l => l.text).length}`], ['kinds', M.KINDS.join(', ')]] },
  scrooge: { text: "Scrooge 由證據填滿:讀者只知道選文所提供的。", facts: s => [["證據已送達", `${ev(s).fly.filter(f => f > 0.98).length} of ${M.EVIDENCE.length}`]] },
  evidence: { text: "三種證據:描述(球體)、對話(立方體)、行為(圓柱體)。每一個都從它所在的行出發。", facts: () => M.EVIDENCE.map(e => [e.kind, `${e.words} → ${e.trait}`]) },
  view: { text: "他的觀點:觀點是角色如何理解自己的處境，由背景、特質、偏見和人際關係塑造。", facts: () => [] },
  assembly: { text: "Meryton 的舞會，小說兩位主要角色相遇的那一晚。", facts: () => [['source', "Pride and Prejudice，第 3 章"]] },
  darcy: { text: "Mr. Darcy:因外表和 “ten thousand a year” 而受到欽佩，然後因態度而被討厭。", facts: () => [["他的話", "“She is tolerable”"]] },
  room: { text: "在場的人:一種集體觀點，在一個晚上之內就翻轉了。", facts: () => [['first', M.VIEWS[0].before], ['then', M.VIEWS[0].after]] },
  mrsb: { text: "Mrs. Bennet:她對他普遍的不喜歡，因為 Darcy 輕視了她的女兒而 “sharpened into particular resentment”。", facts: () => [["受其塑造", "一段關係"]] },
  eliz: { text: "Elizabeth Bennet:她無意中聽到那句輕蔑的話，於是 “with no very cordial feelings towards him.” 她的觀點將會改變。", facts: () => [['later', "“Till this moment, I never knew myself.”"]] },
  views: { text: "同一個晚上的四種觀點:每一種都揭示關於 Darcy 的不同資訊，以及關於看的人的某些事。", facts: s => { const t = M.turn(s, 'cones', M.VIEWS.length), v = M.VIEWS[t.k]; return [['now', v.who], ['sees', v.before && t.u < 0.45 ? v.before : v.after], ["受其塑造", v.shaped]]; } },
  gallery: { text: "Ferrara 公爵的畫廊。一首戲劇獨白:一位說話者、一位沉默的聽者，以及偷聽的讀者。", facts: () => [['source', "Browning, “My Last Duchess” (1842)"]] },
  portrait: { text: "已故公爵夫人的肖像，出自 “Fra Pandolf” 之手:這是她在詩中出現的唯一方式。", facts: () => [["她說話", 'never']] },
  curtain: { text: "肖像前的簾子: “none puts by / The curtain I have drawn for you, but I.” 他控制誰能看見她，就像他曾控制她一樣。", facts: () => [["被拉開者", "只有公爵"]] },
  duke: { text: "公爵:他所說關於妻子的一切，都揭露了他自己的嫉妒、驕傲和無情。", facts: () => M.SAYS.map(w => [w.said, w.shows]) },
  envoy: { text: "伯爵的使者，公爵打算娶他的女兒。他從不開口;這首詩的威脅指向他主人的女兒。", facts: () => [['business', "嫁妝"]] },
  words: { text: "他的話:一句關於公爵夫人的話(藍色)，回頭變成了對公爵的揭露(紅色)。", facts: s => { const t = M.turn(s, 'speaker', M.SAYS.length); return [["他說", M.SAYS[t.k].said], ["它顯示", M.SAYS[t.k].shows]]; } },
  pavement: { text: "人行道:說話者站著向上看的地方。", facts: () => [['speaker', "“We people on the pavement”"]] },
  town: { text: "鎮上的人:詩中的 “we”。關於 Cory 的每一個細節都屬於他們。", facts: () => [['they', "工作、等待、忍受匱乏"]] },
  pedestal: { text: "期待:由鎮上人對 Cory 的描述一行一行建立起來，卻被最後一行留下一片空白。", facts: () => M.CORY.map((c, i) => [`block ${i + 1}`, c.words]) },
  cory: { text: "Richard Cory，只從外面看。", facts: () => [["最後一行", "“Went home and put a bullet through his head.”"]] },
  gaze: { text: "鎮上人的目光:他們的觀點是這首詩給出的唯一觀點。", facts: () => [] },
  cmpfloor: { text: "A Christmas Carol 一句話裡的兩個比較。", facts: () => M.COMPARE.map(c => [c.from, c.words]) },
  flint: { text: "Flint:堅硬而尖銳，又是能從鋼上敲出火花的石頭。這個比較暗示了 Scrooge 可能成為什麼樣的人。", facts: () => [['traits', M.COMPARE[0].traits.join(', ')]] },
  oyster: { text: "牡蠣:緊閉在殼裡。緊閉不等於空無一物。", facts: () => [['traits', M.COMPARE[1].traits.join(', ')]] },
  scrooge2: { text: "Scrooge，被比較的角色:這些比較是敘述者對他的觀點。", facts: () => [] },
  traits: { text: "每個比較傳給 Scrooge 的特質。", facts: () => M.COMPARE.map(c => [c.from, c.traits.join(', ')]) },
  chapel: { text: "國王獨自禱告，這是整齣戲裡 Hamlet 唯一能在他毫無防備時殺他的時刻。", facts: () => [['scene', "第 3 幕第 3 場"]] },
  claudius: { text: "Claudius 跪著。Hamlet 離開後他站起來: “My words fly up, my thoughts remain below. / Words without thoughts never to heaven go.”", facts: () => [["真的在禱告嗎?", 'no']] },
  hamlet: { text: "Hamlet:他有機會卻沒有動手。他說出的動機與讀者推斷的動機可能不同。", facts: s => [['now', M.motiveStep(M.U(s, 'motive')) || '…']] },
  sword: { text: "劍:舉起(“And now I’ll do’t”)，然後放下(“Up, sword”)。", facts: () => [['used', "不是在這裡"]] },
  paths: { text: "兩條路:現在行動，或等待。不行動也是一種選擇，也是動機的證據。", facts: () => [['taken', 'wait'], ["說出的理由", "讓他下地獄，而不是讓他上天堂"]] },
  scroogeArc: { text: "Scrooge:動態角色。高低起伏是對他慷慨程度一章接一章的解讀，為這張圖而畫。", facts: s => { const x = M.arcX(M.U(s, 'arc')); return [['stave', `${Math.min(Math.floor(x), M.STAVES)}`], ['first', "“kept the coal-box”"], ['last', "“Make up the fires”"]]; } },
  fredArc: { text: "Fred:靜態角色，從第一句話到最後一句話都很開朗。", facts: () => [["第一句話", "“A merry Christmas, uncle!”"]] },
  room3: { text: "Louise Mallard 的房間，有一扇敞開的窗和一張面向窗子的扶手椅。", facts: () => [['outside', "樹木 “all aquiver with the new spring life”"]] },
  louise: { text: "Louise Mallard:她內心所感受的，一個 “would live for herself” 的自我。", facts: s => [['now', M.hourStep(M.U(s, 'shell')).step]] },
  circ: { text: "她的處境，也就是外在的改變:妻子，然後寡婦，然後又是妻子。", facts: s => [['now', M.hourStep(M.U(s, 'shell')).outer || '—']] },
  spring: { text: "透過窗子: “the delicious breath of rain,” 麻雀, “patches of blue sky.” 場景把內在的改變帶了進來。", facts: () => [] },
  news: { text: "消息:Brently Mallard 的名字 “leading the list of ‘killed.’”", facts: () => [["帶來消息的人", "她的姊姊 Josephine，和 Richards"]] },
  brently: { text: "Brently Mallard， “had been far from the scene of the accident, and did not even know there had been one.”", facts: () => [["結局", "“the joy that kills”"]] },
  quest: { text: "“Araby” 中男孩的追尋:它在他眼中有多明亮，這是為這張圖而畫的一種解讀。它不斷上升，然後在一個句子裡墜落。", facts: s => { const t = M.arabyT(M.U(s, 'epiphany')); return [['now', t >= M.EPIPHANY_T ? "頓悟之後" : 'before']]; } },
  gradual: { text: "作為對照:逐漸的改變會是什麼樣子。頓悟是驟降，不是斜坡。", facts: () => [] },
  lamp: { text: "大廳裡的燈光: “I heard a voice call from one end of the gallery that the light was out.”", facts: () => [['then', "頓悟"]] },
  woods: { text: "“A White Heron” 的森林:Sylvia 的家，也是白鷺的家。", facts: () => [['source', "Jewett (1886)"]] },
  sylvia: { text: "Sylvia，主角:九歲，在森林中長大，夾在兩種忠誠之間。", facts: () => [["她的選擇", 'silence']] },
  other: { text: "由另一個角色擔任反派:年輕的獵人，和善又迷人，想把白鷺收進他的收藏。", facts: () => [["他開出", "“ten dollars”"]] },
  group: { text: "由一個集體擔任反派: “the great world,” 它第一次向她伸出手。", facts: () => [['note', 'a group or force can function as a character']] },
  nature: { text: "由自然擔任反派:暴風雨、大海、寒冷。在這個故事裡，自然是 Sylvia 的盟友;在別處，它是對手。", facts: () => [] },
  self: { text: "由自我擔任反派:內在衝突。Sylvia 想取悅他的願望，與她對白鷺的忠誠。", facts: () => [["她的話", "“No, she must keep silence!”"]] },
  opposition: { text: "對立:從每次轉動所顯示的那種反派，施加在主角身上的壓力。", facts: s => { const t = M.turn(s, 'opponents', M.OPPOSE.length); return [['now', M.OPPOSE[t.k].name], ['here', M.OPPOSE[t.k].ex]]; } },
  balance: { text: "她的價值觀在天平上:獵人開的價錢，對上白鷺的生命。角色之間的衝突來自不同的價值體系。", facts: () => [['his', M.VALUES.hunter], ['hers', M.VALUES.sylvia]] },
  court2: { text: "Elsinore:兩個兒子，兩位死去的父親，一齣戲。", facts: () => [['source', "Hamlet (c. 1600)"]] },
  hamletF: { text: "Hamlet:被襯托角色照亮的人。他的沉思在與 Laertes 的迅速對比之下顯現出來。", facts: () => [["回應以", M.FOILS.hamlet.trait]] },
  laertes: { text: "Laertes，襯托角色:同樣的冤屈，卻毫無猶豫。", facts: () => [["回應以", M.FOILS.laertes.trait], ['says', M.FOILS.laertes.words]] },
  mirror: { text: "對比:起因相似，回應相反。Hamlet: “by the image of my cause I see / The portraiture of his.”", facts: () => [['shared', M.SHARED.join('; ')]] },
  sharedc: { text: "他們的共同點:襯托角色必須先有相似之處，差異才能顯現。", facts: () => M.SHARED.map(t => ['both', t]) },
  bars: { text: "各自如何回應這個冤屈:行動的迅速與沉思，以長條表示。這是一種解讀，不是測量。", facts: () => [["Laertes", M.FOILS.laertes.trait], ["Hamlet", M.FOILS.hamlet.trait]] },
  quay: { text: "Dublin 北牆的碼頭:車站 “full of soldiers with brown baggages.”", facts: () => [["前往", "Buenos Ayres"]] },
  railing: { text: "鐵欄杆:她抓住的不是 Frank 的手，而是它。", facts: () => [["她的舉動", "“Her hands clutched the iron in frenzy.”"]] },
  ship: { text: "那艘船， “with illumined portholes,” 沒有帶她就駛離了。", facts: () => [["它的汽笛", "“long mournful”"]] },
  eveline: { text: "Eveline:她所做的，對照她所想的。", facts: s => [['now', M.tornU(M.U(s, 'torn')).grip > 0.5 ? "緊抓欄杆" : "想著逃離"]] },
  frank: { text: "Frank，一位水手，在 Buenos Ayres “had a home waiting for her.”", facts: () => [["他說", '“Come!”']] },
  thoughts: { text: "她私下的想法:離開的理由。它們飛向那艘船;她卻沒有。", facts: () => M.THOUGHTS.map(t => ["她想著", t]) },
  jardins: { text: "星期天的 Jardins Publiques:樂隊、長椅、人群。", facts: () => [['source', "Mansfield, “Miss Brill” (1920)"]] },
  company: { text: "這群人:Miss Brill 想像自己所屬的群體。她離開時，它在沒有她的情況下閉合了。", facts: s => [['now', M.ringStep(M.U(s, 'ring')).step]] },
  brill: { text: "Miss Brill，教英文，並讀報紙給一位病人聽，相信自己在星期天的演出中有 “a part”。", facts: () => [["她已評斷過", "“odd, silent, nearly all old”"]] },
  couple: { text: "男孩與女孩:對她來說是 “the hero and heroine, of course.” 對他們來說，她是礙事的人。", facts: () => [["他們形容她的字眼", "“that stupid old thing”"]] },
  remark: { text: "排除她的那句話，以及嘲弄她毛皮的明喻: “exactly like a fried whiting.”", facts: () => [] },
  room2: { text: "她的房間， “like a cupboard”:這是她自己用來形容老人們彷彿來自哪裡的詞。", facts: () => [['she', "sat there for a long time"]] },
  furbox: { text: "裝毛皮的盒子。她把毛皮收起來時 “without looking,” 並聽到哭聲從盒子裡傳出來。", facts: s => [['now', M.ringStep(M.U(s, 'ring')).step]] },
  passage2: { text: "“Miss Brill” 的最後一段，每一行是一條橫條;被標記的行就是證據。", facts: () => M.CLAIM_EV.map(w => ['detail', `“${w}”`]) },
  essay: { text: "證據與評述:每個細節，經過挑選並加以解釋。這是評分標準中分量最大的一列。", facts: () => [['points', `${R[1].pts} of ${E.points}`]] },
  thesis: { text: "論點:證據所支持的、站得住腳的詮釋。", facts: () => [['points', `${R[0].pts}`], ['here', "her dream of belonging breaks, and she hides the hurt"]] },
  soph: { text: "老練度:持續發展的複雜性。在這裡，是這個反諷:她被評判的方式，正是她評判別人的方式。", facts: () => [['points', `${R[2].pts}`]] },
};
