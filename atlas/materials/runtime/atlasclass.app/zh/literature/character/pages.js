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
const rubric = `<table class="data"><tr><th>评分行</th><th>分数</th><th>得分条件</th></tr>${R.map(r => `<tr><td>${r.row}</td><td>${r.pts}</td><td>${r.what}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第1章", title: "品格", sub: "视角、动机与变化",
    body: `
      <p class="lede">人物是由文字构成的。你对一个人物所知的一切，都是由一段描写、一句对话或一个被记述的行动告诉你的，而且是有人选择了告诉你。</p>
      <p>图形把这一点缩小来演示。<i>A Christmas Carol</i> 中的一段选文是一张纸，它的行是纸上的条。带标记的行承载着证据：叙述者说 Scrooge 是怎样的人，Scrooge 自己说了什么，Scrooge 做了什么。每个细节都飞向棋子，把他一点点填满，最后他有了自己的视角，也就是那个锥体：他看待自己世界的方式。</p>
      <p>AP English Literature 把这个大概念叫作<b>人物（Character）</b>，它的持久理解（enduring understanding）就是本章的计划：文学中的人物让读者研究和探索这些人物所代表的各种价值观、信念、假设、偏见和文化规范。你将读到：细节如何揭示人物；视角是什么，什么塑造了它；说话者如何不经意地暴露自己；描写所建立的期待；比较；动机；会变的人物和不变的人物；顿悟（epiphany）；主角、对手与衬托人物（foil）；与行动相矛盾的想法；人物在群体之内还是之外；以及人物如何回应结局。最后一页把这一切变成一篇作文。</p>
      <p>在考试中，关于人物的题目占 ${E.mcq} 道选择题的 ${E.charLo}–${E.charHi}%（${E.mcqMin} 分钟，占总分的 ${E.mcqWeight}%）。人物也是许多散文小说分析（Prose Fiction Analysis）题的主题，这是 ${E.frq} 篇作文（合计 ${E.frqMin} 分钟，${E.frqWeight}%）中的一篇。这里的例子来自短篇小说、诗歌和戏剧，与考试选文一样。不会要你说出人物的原型名称；会要你说出一个细节表明了什么，为什么重要。</p>`,
    cam: { target: [ST.reveal + 0.2, 2.6, 0], az: -8, el: 10, dist: 54 }, lit: 'evidence', look: {}, scene: 'reveal',
    fig: "由证据构建的人物",
  },
  {
    kicker: "1.A", title: "文本如何揭示人物", sub: "描写、对话和行为，以及由谁提供它们",
    body: `
      <p class="lede">Description, dialogue and behavior reveal characters to readers. Here are all three, from the first pages of <i>A Christmas Carol</i>.</p>
      ${prose([`Oh! But he was a tight-fisted hand at the grind-stone, Scrooge! a squeezing, wrenching, grasping, scraping, clutching, covetous, old sinner! Hard and sharp as flint, from which no steel had ever struck out generous fire; secret, and self-contained, and solitary as an oyster.`], "Charles Dickens, A Christmas Carol (1843), Stave One：描写")}
      ${prose([M.CAROL.dialogue], "同上：对话，回应他外甥的 “A merry Christmas, uncle!”")}
      ${prose([M.CAROL.behavior], "同上：行为")}
      <ul>
        <li><b>Description</b> tells you directly. Five participles pile up (“squeezing, wrenching, grasping, scraping, clutching”), every one a hand closing on something.</li>
        <li><b>Dialogue</b> shows you. Two words answer a Christmas greeting, and they dismiss it.</li>
        <li><b>Behavior</b> lets you infer. No one calls him cruel to his clerk; he simply keeps the coal.</li>
      </ul>
      <p><b>Who describes</b> matters too: a description may come from a speaker, a narrator, other characters, or the character himself. Here the narrator judges openly (“old sinner!”). A character’s own description of himself, or another character’s description of him, has to be weighed: who is talking, and what do they want? Every detail tied to a character, even the coal, adds to your reading of him.</p>
      <p>On the exam the stems read “The description of Scrooge in lines 1–3 chiefly serves to,” or “Scrooge’s reply to his nephew primarily reveals.” The traps: an answer true of Scrooge but not of <i>these</i> lines, and an answer that turns a detail into a fact about the plot.</p>
      ${essay("Dickens 先用一连串攥取的动词描写 Scrooge，再让他用两个词加以印证，所以等我们看到职员那一块煤时，不用别人告诉，就读出了其中的残酷。")}`,
    cam: { target: [ST.reveal + 0.4, 2.8, 0], az: 6, el: 8, dist: 56 }, lit: 'passage', look: {}, scene: 'reveal',
    fig: "描写、对话、行为",
  },
  {
    kicker: "1.A", title: "视角", sub: "人物如何理解自己的处境",
    body: `
      <p class="lede">Perspective is how narrators, characters or speakers understand their circumstances; it is informed by background, personality traits, biases and relationships.</p>
      ${prose([`… his friend Mr. Darcy soon drew the attention of the room by his fine, tall person, handsome features, noble mien, and the report, which was in general circulation within five minutes after his entrance, of his having ten thousand a year. The gentlemen pronounced him to be a fine figure of a man, the ladies declared he was much handsomer than Mr. Bingley, and he was looked at with great admiration for about half the evening, till his manners gave a disgust which turned the tide of his popularity; for he was discovered to be proud, to be above his company, and above being pleased …`], "Jane Austen, Pride and Prejudice (1813), Chapter 3")}
      <p>Read each view as the product of its viewer. The room admires Darcy as long as his money is the news, then turns on him. Mrs. Bennet’s dislike, Austen says, was “sharpened into particular resentment by his having slighted one of her daughters”: a relationship shapes the perspective. Elizabeth overhears him call her “tolerable: but not handsome enough to tempt <i>me</i>,” and is left “with no very cordial feelings towards him.” Darcy has a perspective too, and his remark shows it: his pride, his bad mood, his sense of rank.</p>
      <p>A perspective is both <b>shaped and revealed</b> by relationships, setting, events and ideas. Different perspectives reveal different information and lead to different readings; the figure shows four cones aimed at one man, each seeing something else. And a perspective may shift: many chapters later Elizabeth cries, “Till this moment, I never knew myself.”</p>
      <p>Exam stems: “The narrator’s description of the company’s opinion suggests,” or “Elizabeth’s view of Darcy is shaped chiefly by.” Distinguish the character’s perspective from the narrator’s: Austen’s narrator lets us see the room’s fickleness that the room cannot see.</p>
      ${essay("Austen 让整个舞会的人在一晚上就对 Darcy 下了判断，而这个判断从 “a fine figure of a man” 翻转到 “the proudest, most disagreeable man in the world,” 的速度之快，暴露出他们的判断多么依赖地位和受伤的自尊。")}`,
    cam: { target: [ST.cones + 0.4, 2.2, 0.4], az: -6, el: 16, dist: 54 }, lit: 'views', look: {}, scene: 'cones',
    fig: "看待 Darcy 的四种方式",
  },
  {
    kicker: "1.A", title: "说话者暴露了自己", sub: "用词、细节与思路的形状",
    body: `
      <p class="lede">Characters reveal their perspectives and biases through the words they use, the details they give, the organization of their thinking, their decisions and their actions.</p>
      ${poem(["She had", "A heart—how shall I say?—too soon made glad,", "Too easily impressed; she liked whate’er", "She looked on, and her looks went everywhere."], "Robert Browning, “My Last Duchess” (1842), lines 21–24", 21)}
      ${poem(["… as if she ranked", "My gift of a nine-hundred-years-old name", "With anybody’s gift."], "同上，lines 32–34", 32)}
      ${poem(["Oh, sir, she smiled, no doubt,", "Whene’er I passed her; but who passed without", "Much the same smile? This grew; I gave commands;", "Then all smiles stopped together."], "同上，lines 43–46", 43)}
      <p>The Duke of Ferrara is showing a portrait of his late wife to the envoy of a Count whose daughter he means to marry. Everything he says about her comes back as a fact about him. “Too soon made glad” blames her for being happy; “her looks went everywhere” is jealousy; the “nine-hundred-years-old name” is the gift he thinks should outrank a bough of cherries. The <b>organization</b> of his thinking gives him away as well: he hesitates (“how shall I say?”), interrupts himself, then states the most terrible fact in a few flat words, “I gave commands; / Then all smiles stopped together,” and moves straight on to the dowry.</p>
      <p>Because a speaker is often the only source of the story, a reader’s understanding of any character in it depends on that speaker’s perspective. We never hear the Duchess. We see her only through a man who, it seems, had her killed, and what he resents in her (warmth, gratitude, delight) is exactly what makes her sympathetic to us.</p>
      <p>Exam stems: “The speaker’s attitude toward the Duchess is best described as,” “The parenthetical ‘how shall I say?’ suggests.” The trap is to take him at his word.</p>
      ${essay("公爵本想描绘一个不配做妻子的女人，但他磕磕绊绊的句法和他对 “a nine-hundred-years-old name” 的自豪，描绘出的却是一个无法忍受自己只是众多快乐之一的男人。")}`,
    cam: { target: [ST.speaker + 0.2, 2.8, 0], az: -10, el: 10, dist: 56 }, lit: 'words', look: {}, scene: 'speaker',
    fig: "他对她说的话",
  },
  {
    kicker: "1.A", title: "期待：实现或落空", sub: "一段描写所承诺的东西",
    body: `
      <p class="lede">The description of a character creates expectations for that character’s behavior; whether the character meets them shapes a reader’s interpretation.</p>
      ${poem(["Whenever Richard Cory went down town,", "We people on the pavement looked at him:", "He was a gentleman from sole to crown,", "Clean favored, and imperially slim.", "|And he was always quietly arrayed,", "And he was always human when he talked;", "But still he fluttered pulses when he said,", "“Good-morning,” and he glittered when he walked.", "|And he was rich,—yes, richer than a king,—", "And admirably schooled in every grace:", "In fine, we thought that he was everything", "To make us wish that we were in his place.", "|So on we worked, and waited for the light,", "And went without the meat, and cursed the bread;", "And Richard Cory, one calm summer night,", "Went home and put a bullet through his head."], "Edwin Arlington Robinson, “Richard Cory” (1897)")}
      <p>Fourteen lines build an expectation, block by block, as the figure stacks them: a gentleman, slim, gracious, rich, “everything.” The last line breaks it. The break sends you back to reread, and the rereading is the point: every detail came from “we people on the pavement,” who saw only his surface. The details associated with him are the town’s envy, not his life. The ending does not reveal a secret about Cory; it reveals what the town never knew.</p>
      <p>Expectations can also be met. When Scrooge, described as “solitary as an oyster,” refuses his nephew’s dinner, the description is confirmed, and the confirmation is what makes his later change a surprise.</p>
      <p>Exam stems: “The final two lines primarily serve to,” “The speaker’s use of ‘we’ emphasizes.” The trap answer reads the ending as the town’s judgment of Cory; it is a judgment of the town’s way of seeing.</p>
      ${essay("Robinson 让镇上的人用表面把 Cory 拼出来（“imperially slim,” “richer than a king”），所以他的自杀控诉的不是他隐藏的绝望，而是他们想象不到这种绝望。")}`,
    cam: { target: [ST.pedestal - 0.4, 2.8, 0.4], az: -8, el: 18, dist: 52 }, lit: 'pedestal', look: {}, scene: 'pedestal',
    fig: "一个被建立又被打破的期待",
  },
  {
    kicker: "1.A", title: "比较", sub: "一个比较对两边各说明了什么",
    body: `
      <p class="lede">When narrators, characters or speakers compare a character to something or someone else, they reveal their perspective on that character, and may reveal something innate about the character.</p>
      ${prose(["Hard and sharp as flint, from which no steel had ever struck out generous fire; secret, and self-contained, and solitary as an oyster."], "Charles Dickens, A Christmas Carol (1843), Stave One")}
      <p>Two comparisons, two kinds of trait. Flint gives <b>hard</b> and <b>sharp</b>. The oyster gives <b>secret</b>, <b>self-contained</b>, <b>solitary</b>. But each also carries more than the narrator states. Flint is the stone that makes fire when steel strikes it: “no steel had <i>ever</i>” struck generous fire from Scrooge, which leaves open that some steel could. An oyster is closed, not empty. The comparisons judge him, and they also hint at what the Spirits will find.</p>
      ${prose(["“It’s her fu-fur which is so funny,” giggled the girl. “It’s exactly like a fried whiting.”"], "Katherine Mansfield, “Miss Brill” (1920)")}
      <p>A comparison made by a character tells you about the one who makes it. The girl’s simile is cruel, and that is the point: it reveals her more than it reveals Miss Brill. When the Duke says his wife thanked men “as if she ranked / My gift of a nine-hundred-years-old name / With anybody’s gift,” the comparison is his, and it reveals his pride.</p>
      <p>Exam stems: “The comparison in line 4 suggests that,” “The simile ‘solitary as an oyster’ emphasizes.” Ask two questions of every comparison: what does it say about the character, and what does it say about the one comparing?</p>
      ${essay("Dickens 把 Scrooge 写成 “hard and sharp as flint,” 既谴责了他，又悄悄预示了他的改过，因为燧石正是能迸出火的石头。")}`,
    cam: { target: [ST.oyster, 2.2, 0], az: -4, el: 10, dist: 52 }, lit: 'traits', look: {}, scene: 'oyster',
    fig: "燧石与牡蛎",
  },
  {
    kicker: "1.A", title: "动机", sub: "解读行动与不行动",
    body: `
      <p class="lede">Readers can infer a character’s motives from that character’s actions or inactions. Characters’ choices, in speech, action and inaction, reveal what they value.</p>
      ${poem(["Now might I do it pat, now he is praying.", "And now I’ll do’t. And so he goes to heaven;", "And so am I reveng’d. That would be scann’d:", "A villain kills my father, and for that", "I, his sole son, do this same villain send", "To heaven."], "William Shakespeare, Hamlet (c. 1600), Act 3, Scene 3")}
      ${poem(["Up, sword, and know thou a more horrid hent:", "When he is drunk asleep; or in his rage …"], "相同")}
      <p>Hamlet finds Claudius alone, kneeling, and does not kill him. He gives a motive: killed at prayer, Claudius would go to heaven, and Hamlet wants him damned. But inaction is evidence too, and readers have long asked whether the stated motive is the real one. Is it the cold logic of revenge, or another of the delays that fill the play, a conscience looking for a reason? The scene then gives the audience something Hamlet cannot know: Claudius rises and says, “My words fly up, my thoughts remain below.” He was not truly praying. The reason for waiting was false.</p>
      <p>A character’s significance often shows in their <b>agency</b>, what they choose to do or refuse to do, and in nuanced description. The figure lays out the two courses and lights the one he takes.</p>
      <p>Exam stems: “Hamlet’s decision not to act primarily reveals,” “Which of the following best describes Hamlet’s reasoning?” A strong answer separates the motive a character <i>states</i> from the motive his actions <i>suggest</i>, and lets the passage decide how far to trust him.</p>
      ${essay("Hamlet 放过了下跪的国王，理由繁复得像是借口，而 Claudius 的自白 “my thoughts remain below,” 把这个理由变成了全剧最残酷的反讽。")}`,
    cam: { target: [ST.motive - 0.8, 2.4, 0.6], az: -8, el: 12, dist: 56 }, lit: 'paths', look: {}, scene: 'motive',
    fig: "现在行动，还是等待",
  },
  {
    kicker: "1.B", title: "动态人物与静态人物", sub: "谁在变，谁不变，这意味着什么",
    body: `
      <p class="lede">A dynamic character develops over the narrative and often makes choices that shape its climax or resolution. Some characters remain unchanged, or largely unaffected by events.</p>
      ${prose(["“I will honour Christmas in my heart, and try to keep it all the year.”"], "Charles Dickens, A Christmas Carol (1843), Stave Four")}
      ${prose(["Scrooge was better than his word. He did it all, and infinitely more; and to Tiny Tim, who did NOT die, he was a second father."], "同上，Stave Five")}
      <p>The figure plots a reading of Scrooge’s generosity stave by stave (a reading, not a measurement). His line climbs; the change is the plot, and his choices make the ending: Tiny Tim lives because Scrooge acts. His nephew Fred is <b>static</b>: cheerful in Stave One (“A merry Christmas, uncle!”) and cheerful at the end. Static is not a flaw. Fred’s steadiness is the standard Scrooge finally meets.</p>
      <p>Change can be <b>external</b> (health, wealth, position) or <b>internal</b> (psychological, emotional), and one can lead to the other. Scrooge’s inner change shows in outer acts, and the book draws the line for us: the man who “kept the coal-box in his own room” now shouts “Make up the fires.”</p>
      <p><b>Minor characters</b> often stay unchanged because the narrative does not focus on them; they may exist to advance the plot or to interact with major characters. Readers’ interpretations often turn on whether a character changes, and on what that change, or its absence, means.</p>
      <p>Exam stems: “Over the course of the passage, the character’s attitude shifts from … to,” “The contrast between the character’s behavior at the beginning and at the end emphasizes.” Name both ends of a change and the cause.</p>
      ${essay("Fred 从不改变，这正是他重要的原因：他始终不变的欢迎，衡量出 Scrooge 要走多远才能接受它。")}`,
    cam: { target: [ST.arc + 2.6, 2.8, 0], az: -4, el: 4, dist: 48 }, lit: 'scroogeArc', look: {}, scene: 'arc',
    fig: "一条线上升，一条线持平",
  },
  {
    kicker: "1.B", title: "由处境引起的变化", sub: "外部事件，内心变化",
    body: `
      <p class="lede">Changes in a character’s circumstances may lead to changes in that character. Often the change emerges directly from a conflict of values in the narrative.</p>
      ${prose(["Now her bosom rose and fell tumultuously. She was beginning to recognize this thing that was approaching to possess her, and she was striving to beat it back with her will—as powerless as her two white slender hands would have been. When she abandoned herself a little whispered word escaped her slightly parted lips. She said it over and over under her breath: “free, free, free!”"], "Kate Chopin, “The Story of an Hour” (1894)")}
      <p>Louise Mallard is told that her husband has died in a railroad disaster. That is an <b>external</b> change: in one telegram, wife becomes widow. Alone at an open window, among “the new spring life,” she feels an <b>internal</b> one: “There would be no one to live for her during those coming years; she would live for herself.” The conflict of values is in the story’s own words: love against “this possession of self-assertion which she suddenly recognized as the strongest impulse of her being.”</p>
      <p>Then the outer change is undone. Brently Mallard walks in, never near the accident, and she dies. The doctors say “she had died of heart disease—of the joy that kills.” The reader knows better: the inner change could not survive the return of the old circumstance. The figure draws the circumstance as a translucent shell (wife, widow, wife) and the inner change as a red core that the shell’s return extinguishes.</p>
      <p>Exam stems: “The open window primarily serves to,” “The final sentence is ironic because.” Keep cause and effect in order: what changed outside, what changed inside, and which caused which.</p>
      ${essay("Chopin 让一个外部变化在内心解放了 Louise Mallard，然后用一个句子撤销了外部变化，而医生的诊断 “the joy that kills,” 显示出她周围的人多么想象不到她失去了什么。")}`,
    cam: { target: [ST.shell, 2.8, 0], az: -6, el: 10, dist: 50 }, lit: 'louise', look: {}, scene: 'shell',
    fig: "寡妇，自由，妻子",
  },
  {
    kicker: "1.B", title: "顿悟（Epiphany）", sub: "一个突然的领悟",
    body: `
      <p class="lede">Characters can change gradually, or suddenly, through a moment of realization, an <b>epiphany</b>. An epiphany lets a character see things in a new light and is often tied to a central conflict.</p>
      ${prose(["Gazing up into the darkness I saw myself as a creature driven and derided by vanity; and my eyes burned with anguish and anger."], "James Joyce, “Araby,” Dubliners (1914)：最后一句")}
      <p>The boy in “Araby” has made a quest of his crush. Her name is “like a summons to all my foolish blood”; carrying his aunt’s parcels through the market, “I imagined that I bore my chalice safely through a throng of foes.” He reaches the bazaar late, hears a shop girl’s small talk with two young men, and the hall goes dark: “the light was out.” Then the sentence above. The figure plots a reading of how bright the quest looks to him, rising through the story and dropping to the floor in one sentence. A gradual change (the faint line) would slope; an epiphany falls.</p>
      <p>An epiphany may affect the plot by causing a character to act on the sudden realization. Elizabeth Bennet’s (“Till this moment, I never knew myself”) changes how she treats Darcy and drives the rest of <i>Pride and Prejudice</i>. The boy’s comes on the last line, so its consequence is left to the reader.</p>
      <p>Exam stems: “The final paragraph marks a shift from … to,” “In context, ‘driven and derided by vanity’ suggests that the narrator.” Notice that an older narrator is looking back at a younger self: the realization is the boy’s, the words for it the man’s.</p>
      ${essay("Joyce 把男孩的差事建成一场十字军东征，“my chalice … through a throng of foes,” 于是一个昏暗的大厅和几句无意听到的话，就能在一句话里让整场浪漫倒塌。")}`,
    cam: { target: [ST.epiphany + 0.2, 3.0, 0], az: -4, el: 4, dist: 50 }, lit: 'quest', look: {}, scene: 'epiphany',
    fig: "一场追寻，以及它坠落的那一刻",
  },
  {
    kicker: "1.C", title: "主角与对手", sub: "谁或什么在反对主要人物",
    body: `
      <p class="lede">The main character is the protagonist; the antagonist opposes the protagonist, and may be another character, the protagonist’s internal conflicts, a collective such as society, or nature. A group or force can function as a character.</p>
      ${prose(["No, she must keep silence! What is it that suddenly forbids her and makes her dumb? Has she been nine years growing and now, when the great world for the first time puts out a hand to her, must she thrust it aside for a bird’s sake?"], "Sarah Orne Jewett, “A White Heron” (1886)")}
      <p>Sylvia, a girl of nine living with her grandmother on a farm in the woods, meets a young hunter who collects birds, “stuffed and preserved, dozens and dozens of them,” and wants the white heron. “I would give ten dollars to anybody who could show it to me,” he says. She climbs a great pine at dawn, finds the nest, and then cannot tell him.</p>
      <p>Who is the antagonist? The hunter, as a character; also “the great world” he comes from, a collective with money and its own values; and, in the end, Sylvia herself, since the struggle is between her wish to please him and her loyalty to the heron. The figure turns each kind of opponent toward her in turn.</p>
      <p>Protagonists and antagonists may represent <b>contrasting values</b>, and conflict among characters often arises from their different value systems. The hunter is “most kind and sympathetic,” yet Sylvia “could not understand why he killed the very birds he seemed to like so much.” His values put a price on the heron; hers do not. The figure’s balance weighs “ten dollars” against the heron’s life.</p>
      <p>Exam stems: “The conflict in the passage is primarily between,” “The young man and Sylvia differ chiefly in.” A trap answer makes the hunter a villain; Jewett makes him likable, which is what makes Sylvia’s choice hard.</p>
      ${essay("Jewett 把猎人写得和善，所以 Sylvia 真正的对手是她自己的渴望，她的沉默成为一个选择：选了白鹭的生命，而不是 “the great world” 和它的 ten dollars。")}`,
    cam: { target: [ST.opponents, 2.4, 0], az: -6, el: 16, dist: 56 }, lit: 'sylvia', look: {}, scene: 'opponents',
    fig: "四种对手",
  },
  {
    kicker: "1.C", title: "衬托人物（Foils）", sub: "一种照亮人物的对比",
    body: `
      <p class="lede">Foil characters (foils) illuminate, through contrast, the traits, attributes or values of another character.</p>
      ${poem(["How came he dead? I’ll not be juggled with.", "To hell, allegiance! Vows, to the blackest devil!", "Conscience and grace, to the profoundest pit!", "I dare damnation."], "William Shakespeare, Hamlet (c. 1600), Act 4, Scene 5：Laertes")}
      ${poem(["For by the image of my cause I see", "The portraiture of his."], "同上，Act 5, Scene 2：Hamlet 谈 Laertes")}
      <p>Laertes and Hamlet share a situation: each has a father killed, each is sworn to revenge. They answer it in opposite ways. Laertes storms the palace and throws conscience “to the profoundest pit”; asked what he would do to show himself his father’s son, he says, “To cut his throat i’ th’ church.” Hamlet, with the King at prayer, put up his sword. Set side by side, Laertes’ speed makes Hamlet’s reflection visible, and Hamlet’s scruples make Laertes’ recklessness frightening. Hamlet himself names the likeness: “by the image of my cause I see / The portraiture of his.”</p>
      <p>A foil works through likeness first: the more two characters share, the more their difference shows. Austen’s narrator marks a foil outright at the Meryton assembly: Bingley “danced every dance … What a contrast between him and his friend!”</p>
      <p>Exam stems: “The contrast between Laertes and Hamlet primarily serves to,” “Bingley functions in the passage chiefly to.” A foil answer names a trait of the main character that the contrast brings out, not merely the difference itself.</p>
      ${essay("Shakespeare 给了 Laertes 与 Hamlet 相同的冤屈，却没给他一丝犹豫，这一对比把 Hamlet 的拖延从软弱变成了更接近良心的东西。")}`,
    cam: { target: [ST.foil, 2.6, 0], az: -6, el: 10, dist: 52 }, lit: 'mirror', look: {}, scene: 'foil',
    fig: "同样的起因，两种回应",
  },
  {
    kicker: "1.E", title: "想法与行动", sub: "私下的价值观与公开宣称的价值观，以及复杂性",
    body: `
      <p class="lede">Inconsistencies between characters’ private thoughts and their actual behavior reveal tensions between private and professed values. A character’s competing, conflicting or inconsistent choices make a text complex.</p>
      ${prose(["She stood up in a sudden impulse of terror. Escape! She must escape! Frank would save her. He would give her life, perhaps love, too. But she wanted to live. Why should she be unhappy? She had a right to happiness."], "James Joyce, “Eveline,” Dubliners (1914)")}
      ${prose(["All the seas of the world tumbled about her heart. He was drawing her into them: he would drown her. She gripped with both hands at the iron railing."], "同上，在码头")}
      <p>Eveline has promised to leave Dublin with Frank, a sailor, for Buenos Ayres. Her thoughts run one way: “Escape! She must escape!” Her body runs the other: at the boat, she grips the railing and does not move. Neither is false. Her mind has another promise in it too (she promised her dying mother to keep the home together), and the prayer that comes out of her is “to show her what was her duty.” The figure lets her thoughts float toward the ship while her hands stay on the iron.</p>
      <p>The final image is the complexity made visible: “She set her white face to him, passive, like a helpless animal. Her eyes gave him no sign of love or farewell or recognition.” Is it fear, duty, wisdom about Frank, or paralysis? The story will not choose, and an essay should not pretend it does.</p>
      <p>Exam stems: “The contrast between Eveline’s thoughts and her actions at the quay suggests,” “The simile ‘like a helpless animal’ emphasizes.” The trap is an answer that resolves the tension (“she realizes Frank is deceiving her”) when the passage keeps it open.</p>
      ${essay("Joyce 给了 Eveline 离开的全部理由，却给了她一具不肯动的身体，所以故事的意义就在于她对自己说的话和她的双手所做的事之间的距离。")}`,
    cam: { target: [ST.torn + 0.2, 2.4, 0], az: -6, el: 10, dist: 52 }, lit: 'thoughts', look: {}, scene: 'torn',
    fig: "她的想法走了；她留下",
  },
  {
    kicker: "1.D", title: "人物与群体", sub: "被接纳、被排斥，以及它们揭示了什么",
    body: `
      <p class="lede">To understand a character, examine how that character interacts with other characters, groups or forces. A character’s inclusion in a group, or exclusion from it, reveals the group’s attitude toward the character and possibly the character’s attitude toward the group.</p>
      ${prose(["They were all on the stage. They weren’t only the audience, not only looking on; they were acting. Even she had a part and came every Sunday. No doubt somebody would have noticed if she hadn’t been there; she was part of the performance after all."], "Katherine Mansfield, “Miss Brill” (1920)")}
      ${prose(["“But why? Because of that stupid old thing at the end there?” asked the boy. “Why does she come here at all—who wants her? Why doesn’t she keep her silly old mug at home?”"], "相同")}
      <p>Every Sunday Miss Brill sits in the public gardens, listens to the band, and watches the crowd. Earlier she has looked down on the old people on the benches: “odd, silent, nearly all old,” as if they had come “from dark little rooms or even—even cupboards!” Now she imagines herself inside the company, one actor among many. The young couple’s words put her out of it in one stroke.</p>
      <p>Both directions matter. The group’s attitude toward her is plain: “who wants her?” Her attitude toward the group is quieter and more revealing: she wanted to belong to people she had privately judged, and the couple’s word for her, “old,” is her word for them. The figure draws the company as a ring, puts her in it, and closes the ring when she leaves.</p>
      <p>Exam stems: “The boy’s question primarily serves to,” “Miss Brill’s view of the other people in the gardens suggests.” Keep apart what the group thinks of the character and what the character thinks of the group.</p>
      ${essay("Mansfield 让 Miss Brill 把自己写进星期日的人群，然后把判决交给两个陌生人，他们的 “who wants her?” 重复了她自己对所有人下过的评判。")}`,
    cam: { target: [ST.ring + 0.8, 2.0, 0.4], az: -4, el: 22, dist: 68 }, lit: 'company', look: {}, scene: 'ring',
    fig: "先在人群之中，然后被排除在外",
  },
  {
    kicker: "1.E", title: "对结局的回应", sub: "故事结束时人物做了什么",
    body: `
      <p class="lede">A character’s response to the resolution, in words or actions, reveals the character’s own values, and may be inconsistent with the character’s earlier behavior or perspective.</p>
      ${prose([M.BRILL_END], "Katherine Mansfield, “Miss Brill” (1920)：最后一段")}
      <p>Read the response against the established pattern. Miss Brill’s Sundays are a ritual: the honey-cake, the almond that makes “a great difference,” the kettle lit “in quite a dashing way.” Now she passes the baker’s by. The room she goes home to is “like a cupboard,” the very word she used for the old people she pitied. She puts away the fur “without looking.” She does not say that she is hurt; the crying she hears comes, she thinks, from the box.</p>
      <p>Inconsistencies and unexpected developments affect how readers interpret the character, other characters, the plot, its conflicts, the narrator’s perspective and the setting. Here the break in routine tells us more than any statement could. The displaced sound of crying reveals what she values (her dignity, the fiction that keeps her going) and that she will not, or cannot, face the hurt directly. The same holds for Louise Mallard and Scrooge: the last thing a character does is evidence.</p>
      <p>Exam stems: “The final sentence suggests that Miss Brill,” “The detail that she ‘passed the baker’s by’ primarily indicates.” Ask what changed from the established pattern and what that change reveals.</p>
      ${essay("Miss Brill 从不说出自己的屈辱；她不去买蜂蜜蛋糕，“without looking” 把毛皮收起，听到的是它的哭声而不是她自己的哭声，这种转移是整个故事最后也最尖锐的人物刻画。")}`,
    cam: { target: [ST.ring + 1.0, 2.0, 0], az: 8, el: 14, dist: 68 }, lit: 'furbox', look: {}, scene: 'ring',
    fig: "回到毛皮盒子旁",
  },
  {
    kicker: "1.E", title: "从人物到论点", sub: "把一种解读变成一篇作文",
    body: `
      <p class="lede">散文小说分析（Prose Fiction Analysis）作文常常问作者如何塑造一个人物、一段关系，或一个人物复杂的视角。它按分析性评分标准评分，共 ${E.points} 分。</p>
      ${rubric}
      <p>图形用 “Miss Brill” 的最后一段搭出一个回答。四个细节成为<b>证据</b>（蓝色方块）：“passed the baker’s by,” “like a cupboard,” “without looking,” “something crying.” 证据本身不得分；解释每个细节作用的评述才能得分。它们之上是<b>论点</b>（红色）：一个别人可能反驳的论断，说明这些细节表明了什么。薄薄的顶盖是<b>深度见解</b>，在这里是她受到的评判正如她评判别人那样的反讽。</p>
      <ul>
        <li><b>能得分的论点</b>是站得住脚的解读，而不是概述：“Mansfield uses Miss Brill’s broken routine to show a woman protecting her dignity by refusing to name her pain.” 不是：“Miss Brill goes to the park and is insulted.”</li>
        <li><b>评述</b>解释每个细节如何建立论断：“The room ‘like a cupboard’ returns her own phrase for the old people she pitied, so the insult she overheard has become her verdict on herself.”</li>
        <li><b>深度见解</b>来自张力与复杂性：人物相互竞争的价值观、人物自己看不到的反讽、被权衡过的其他解读，并且贯穿全文，而不是在最后一行硬加上去。</li>
      </ul>
      <p>本章每一页的习惯就是方法：问是谁提供了一个细节，什么视角塑造了它，它承诺或打破了什么，一个比较对两边各说明了什么，一个行动或不行动揭示了什么，以及到最后什么变了，或什么没变。每一个回答就是一句评述。</p>`,
    cam: { target: [ST.claim - 0.2, 2.4, 0], az: -6, el: 10, dist: 52 }, lit: 'thesis', look: {}, scene: 'claim',
    fig: "把细节变成论断",
  },
];

const ev = s => M.revealU(M.U(s, 'reveal'));
export const PLATES = {
  passage: { text: "选文：A Christmas Carol 开头几页的三段简短摘录，每行一个条。带标记的行承载着证据。", facts: () => [['lines', `${M.CAROL_LINES.filter(l => l.text).length}`], ['kinds', M.KINDS.join(', ')]] },
  scrooge: { text: "由证据填充起来的 Scrooge：读者只知道选文提供的东西。", facts: s => [["已到达的证据", `${ev(s).fly.filter(f => f > 0.98).length} of ${M.EVIDENCE.length}`]] },
  evidence: { text: "三类证据：描写（球体）、对话（立方体）、行为（圆柱体）。每一个都从它所在的行飞出。", facts: () => M.EVIDENCE.map(e => [e.kind, `${e.words} → ${e.trait}`]) },
  view: { text: "他的视角：视角是人物如何理解自己的处境，由背景、特质、偏见和人际关系塑造。", facts: () => [] },
  assembly: { text: "Meryton 的舞会，小说两位主要人物相遇的那一晚。", facts: () => [['source', "Pride and Prejudice, Chapter 3"]] },
  darcy: { text: "Mr. Darcy：因外表和他的 “ten thousand a year” 而受人倾慕，随后因举止而被人讨厌。", facts: () => [["他的话", "“She is tolerable”"]] },
  room: { text: "满座的人：一种集体视角，在一个晚上之内就翻转了。", facts: () => [['first', M.VIEWS[0].before], ['then', M.VIEWS[0].after]] },
  mrsb: { text: "Mrs. Bennet：她一般的反感 “sharpened into particular resentment”，因为 Darcy 冷落了她的女儿。", facts: () => [["塑造者", "一种人际关系"]] },
  eliz: { text: "Elizabeth Bennet：她无意中听到那句冷落她的话，于是 “with no very cordial feelings towards him.” 她的视角将会转变。", facts: () => [['later', "“Till this moment, I never knew myself.”"]] },
  views: { text: "同一个晚上的四种视角：每一种都揭示了关于 Darcy 的不同信息，也揭示了看的人的一些东西。", facts: s => { const t = M.turn(s, 'cones', M.VIEWS.length), v = M.VIEWS[t.k]; return [['now', v.who], ['sees', v.before && t.u < 0.45 ? v.before : v.after], ["塑造者", v.shaped]]; } },
  gallery: { text: "Ferrara 公爵的画廊。一首戏剧性独白：一个说话者，一个沉默的听者，以及偷听的读者。", facts: () => [['source', "Browning, “My Last Duchess” (1842)"]] },
  portrait: { text: "上一位公爵夫人的肖像，出自 “Fra Pandolf”：她在诗里出现的唯一方式。", facts: () => [["她开口说话", 'never']] },
  curtain: { text: "肖像上的帘子：“none puts by / The curtain I have drawn for you, but I.” 他控制着谁能看到她，就像他曾经控制她一样。", facts: () => [["拉开者", "只有公爵"]] },
  duke: { text: "公爵：他所说的关于妻子的一切，都揭示了他自己的嫉妒、傲慢和冷酷。", facts: () => M.SAYS.map(w => [w.said, w.shows]) },
  envoy: { text: "那位伯爵的使者，公爵打算娶他的女儿。他从不开口；诗中的威胁是冲着他主人的女儿的。", facts: () => [['business', "嫁妆"]] },
  words: { text: "他的话：一句关于公爵夫人的评论（蓝色）变成了关于公爵的揭示（红色）。", facts: s => { const t = M.turn(s, 'speaker', M.SAYS.length); return [["他说", M.SAYS[t.k].said], ["它表明", M.SAYS[t.k].shows]]; } },
  pavement: { text: "人行道：说话者站着仰望的地方。", facts: () => [['speaker', "“We people on the pavement”"]] },
  town: { text: "镇上的人：诗中的 “we”。关于 Cory 的每个细节都是他们的。", facts: () => [['they', "干活，等待，吃不上"]] },
  pedestal: { text: "期待：由镇上的人对 Cory 的描述一行一行建立起来，被最后一行留下空荡荡的。", facts: () => M.CORY.map((c, i) => [`block ${i + 1}`, c.words]) },
  cory: { text: "Richard Cory，只从外面看。", facts: () => [["最后一行", "“Went home and put a bullet through his head.”"]] },
  gaze: { text: "镇上人的目光：他们的视角是诗中给出的唯一视角。", facts: () => [] },
  cmpfloor: { text: "A Christmas Carol 一个句子里的两个比较。", facts: () => M.COMPARE.map(c => [c.from, c.words]) },
  flint: { text: "燧石：坚硬而锋利，也是被钢敲击时会迸出火的石头。这个比较暗示着 Scrooge 可能变成什么样。", facts: () => [['traits', M.COMPARE[0].traits.join(', ')]] },
  oyster: { text: "牡蛎：闭在壳里。闭着不等于空。", facts: () => [['traits', M.COMPARE[1].traits.join(', ')]] },
  scrooge2: { text: "Scrooge，被比较的人物：这些比较是叙述者对他的视角。", facts: () => [] },
  traits: { text: "每个比较转移到 Scrooge 身上的特质。", facts: () => M.COMPARE.map(c => [c.from, c.traits.join(', ')]) },
  chapel: { text: "独自祈祷的国王，是全剧中 Hamlet 能无人防卫地杀死他的唯一时刻。", facts: () => [['scene', "Act 3, Scene 3"]] },
  claudius: { text: "Claudius，跪着。Hamlet 离开后他站起来：“My words fly up, my thoughts remain below. / Words without thoughts never to heaven go.”", facts: () => [["真的在祈祷吗？", 'no']] },
  hamlet: { text: "Hamlet：他有机会却没有动手。他声称的动机和读者推断的动机可能不同。", facts: s => [['now', M.motiveStep(M.U(s, 'motive')) || '…']] },
  sword: { text: "剑：举起（“And now I’ll do’t”），然后放下（“Up, sword”）。", facts: () => [['used', "不在这里"]] },
  paths: { text: "两条路：现在行动，或者等待。不行动也是一种选择，也是动机的证据。", facts: () => [['taken', 'wait'], ["声称的理由", "为了让他下地狱，而不是送他上天堂"]] },
  scroogeArc: { text: "Scrooge：一个动态人物。这些高度是对他慷慨程度逐章（stave）的一种解读，为图形而画。", facts: s => { const x = M.arcX(M.U(s, 'arc')); return [['stave', `${Math.min(Math.floor(x), M.STAVES)}`], ['first', "“kept the coal-box”"], ['last', "“Make up the fires”"]]; } },
  fredArc: { text: "Fred：一个静态人物，从他的第一句话到最后一句话都很快乐。", facts: () => [["第一句话", "“A merry Christmas, uncle!”"]] },
  room3: { text: "Louise Mallard 的房间，有一扇敞开的窗户和一把面朝窗户的扶手椅。", facts: () => [['outside', "树木 “all aquiver with the new spring life”"]] },
  louise: { text: "Louise Mallard：她内心的感受，一个 “would live for herself” 的自我。", facts: s => [['now', M.hourStep(M.U(s, 'shell')).step]] },
  circ: { text: "她的处境，外部的变化：妻子，然后是寡妇，然后又是妻子。", facts: s => [['now', M.hourStep(M.U(s, 'shell')).outer || '—']] },
  spring: { text: "窗外：“the delicious breath of rain,” 麻雀，“patches of blue sky.” 背景把内心的变化带了进来。", facts: () => [] },
  news: { text: "消息：Brently Mallard 的名字 “leading the list of ‘killed.’”", facts: () => [["带来者", "她的姐姐 Josephine 和 Richards"]] },
  brently: { text: "Brently Mallard，他 “had been far from the scene of the accident, and did not even know there had been one.”", facts: () => [["结局", "“the joy that kills”"]] },
  quest: { text: "“Araby” 中男孩的追寻：它在他眼中有多明亮，是为图形画出的一种解读。它一路上升，然后在一句话里坠落。", facts: s => { const t = M.arabyT(M.U(s, 'epiphany')); return [['now', t >= M.EPIPHANY_T ? "顿悟之后" : 'before']]; } },
  gradual: { text: "作对比：渐变会是什么样子。顿悟是一次坠落，而不是一道斜坡。", facts: () => [] },
  lamp: { text: "大厅里的灯：“I heard a voice call from one end of the gallery that the light was out.”", facts: () => [['then', "顿悟"]] },
  woods: { text: "“A White Heron” 的树林：Sylvia 的家，也是白鹭的家。", facts: () => [['source', "Jewett (1886)"]] },
  sylvia: { text: "Sylvia，主角：九岁，在树林里长大，夹在两种忠诚之间。", facts: () => [["她的选择", 'silence']] },
  other: { text: "作为对手的另一个人物：年轻的猎人，和善而迷人，想把白鹭收进他的收藏。", facts: () => [["他开价", "“ten dollars”"]] },
  group: { text: "作为对手的集体：“the great world,” 它第一次向她伸出手。", facts: () => [['note', 'a group or force can function as a character']] },
  nature: { text: "作为对手的自然：风暴、大海、严寒。在这个故事里自然是 Sylvia 的盟友；在别处它是对手。", facts: () => [] },
  self: { text: "作为对手的自我：内心冲突。Sylvia 想讨好他的愿望，对抗她对白鹭的忠诚。", facts: () => [["她的话", "“No, she must keep silence!”"]] },
  opposition: { text: "对立：推动主角的反作用力，来自当前转到的那一种对手。", facts: s => { const t = M.turn(s, 'opponents', M.OPPOSE.length); return [['now', M.OPPOSE[t.k].name], ['here', M.OPPOSE[t.k].ex]]; } },
  balance: { text: "她的价值观在天平上：猎人开的价格，对比白鹭的生命。人物之间的冲突来自不同的价值体系。", facts: () => [['his', M.VALUES.hunter], ['hers', M.VALUES.sylvia]] },
  court2: { text: "Elsinore：两个儿子，两位亡父，一出戏。", facts: () => [['source', "Hamlet (c. 1600)"]] },
  hamletF: { text: "Hamlet：被衬托人物照亮的人物。他的深思在与 Laertes 的迅速的对比中显现出来。", facts: () => [["回应以", M.FOILS.hamlet.trait]] },
  laertes: { text: "Laertes，衬托人物：同样的冤屈，没有一丝犹豫。", facts: () => [["回应以", M.FOILS.laertes.trait], ['says', M.FOILS.laertes.words]] },
  mirror: { text: "对比：起因相似，回应相反。Hamlet：“by the image of my cause I see / The portraiture of his.”", facts: () => [['shared', M.SHARED.join('; ')]] },
  sharedc: { text: "他们的共同点：衬托人物需要先有相似，差异才能显现。", facts: () => M.SHARED.map(t => ['both', t]) },
  bars: { text: "各自如何回应那桩冤屈：行动的迅速与反思，画成条形。是一种解读，而不是测量。", facts: () => [["Laertes", M.FOILS.laertes.trait], ["Hamlet", M.FOILS.hamlet.trait]] },
  quay: { text: "Dublin 的 North Wall 码头：车站 “full of soldiers with brown baggages.”", facts: () => [["驶往", "Buenos Ayres"]] },
  railing: { text: "铁栏杆：她抓住的，是 Frank 的手之外的东西。", facts: () => [["她的行动", "“Her hands clutched the iron in frenzy.”"]] },
  ship: { text: "那艘 “with illumined portholes” 的船，没有她就启航了。", facts: () => [["它的汽笛", "“long mournful”"]] },
  eveline: { text: "Eveline：她做的，对照她想的。", facts: s => [['now', M.tornU(M.U(s, 'torn')).grip > 0.5 ? "抓紧栏杆" : "想着逃离"]] },
  frank: { text: "Frank，一名水手，他在 Buenos Ayres “had a home waiting for her.”", facts: () => [["他说", '“Come!”']] },
  thoughts: { text: "她心里的想法：离开的理由。它们去了船那边；她没有。", facts: () => M.THOUGHTS.map(t => ["她想", t]) },
  jardins: { text: "星期日的 Jardins Publiques：乐队，长椅，人群。", facts: () => [['source', "Mansfield, “Miss Brill” (1920)"]] },
  company: { text: "这群人：Miss Brill 想象自己属于的群体。她一离开，它就在没有她的情况下合拢了。", facts: s => [['now', M.ringStep(M.U(s, 'ring')).step]] },
  brill: { text: "Miss Brill，教英语，给一位病人读报，并相信自己在星期日的表演中有 “a part”。", facts: () => [["她评判过的人", "“odd, silent, nearly all old”"]] },
  couple: { text: "男孩和女孩：在她看来是 “the hero and heroine, of course.” 对他们来说，她碍事。", facts: () => [["他们对她的称呼", "“that stupid old thing”"]] },
  remark: { text: "排斥她的那句话，以及嘲笑她毛皮的明喻：“exactly like a fried whiting.”", facts: () => [] },
  room2: { text: "她的房间，“like a cupboard”：她自己用来形容那些老人像是来自哪里的词。", facts: () => [['she', "sat there for a long time"]] },
  furbox: { text: "装毛皮的盒子。她 “without looking” 把毛皮收起，并听到盒子里传出的哭声。", facts: s => [['now', M.ringStep(M.U(s, 'ring')).step]] },
  passage2: { text: "“Miss Brill” 的最后一段，每行一个条；带标记的行是证据。", facts: () => M.CLAIM_EV.map(w => ['detail', `“${w}”`]) },
  essay: { text: "证据与评述：每个细节都经过选取并加以解释。评分标准中分值最大的一行。", facts: () => [['points', `${R[1].pts} of ${E.points}`]] },
  thesis: { text: "论点：证据所支持的、站得住脚的解读。", facts: () => [['points', `${R[0].pts}`], ['here', "她归属的梦破碎了，她把伤痛藏了起来"]] },
  soph: { text: "深度见解：被持续展开的复杂性。在这里，是她受到的评判正如她评判别人那样的反讽。", facts: () => [['points', `${R[2].pts}`]] },
};
