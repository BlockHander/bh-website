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
const rubric = `<table class="data"><tr><th>観点</th><th>点数</th><th>点になる条件</th></tr>${R.map(r => `<tr><td>${r.row}</td><td>${r.pts}</td><td>${r.what}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第1章", title: "性格", sub: "視点・動機・変化",
    body: `
      <p class="lede">登場人物は言葉でできています。ある人物について知っていることはすべて、描写、会話の一行、または報告された行動によって知らされたもので、だれかがあなたにそれを伝えると選んだのです。</p>
      <p>この図は、それをごく小さな形で見せます。<i>A Christmas Carol</i> の一節は1枚の紙で、その行がバーです。印のついた行が根拠を運びます。語り手が Scrooge をどんな人物だと言うか、Scrooge が何を言うか、Scrooge が何をするか。それぞれの細部がポーンまで飛んで彼を満たし、最後に彼は自分自身の視点、つまり円錐を持ちます。彼が自分の世界をどう見ているか、です。</p>
      <p>AP English Literature はこの大きな考え方を<b>登場人物(Character)</b>と呼び、その永続的な理解がこの章の計画です。文学の登場人物は、その人物たちが表す価値観・信念・前提・偏見・文化的規範の幅を、読者が調べ、探究できるようにします。細部がどのように人物を明かすか。視点とは何か、何がそれを形づくるか。話し手がどのようにボロを出すか。描写が生む期待。比較。動機。変わる人物と変わらない人物。エピファニー(epiphany)。主人公・敵対者・対照(foil)。行動とは食い違う考え。集団の内側または外側にいる人物。そして人物が結末にどう答えるか。最後のページが、これらすべてをエッセイにします。</p>
      <p>試験では、登場人物についての問題は、${E.mcq}問の選択問題(${E.mcqMin}分、得点の${E.mcqWeight}%)のうち${E.charLo}〜${E.charHi}%を占めます。登場人物は、${E.frq}つのエッセイ(合わせて${E.frqMin}分、${E.frqWeight}%)の1つである Prose Fiction Analysis(散文小説の分析)の多くの課題のテーマでもあります。ここでの例は、試験の文章と同じく、短編小説・詩・戯曲から取っています。登場人物の類型の名前を答えさせられることはありません。問われるのは、ある細部が何を示し、それがなぜ重要かです。</p>`,
    cam: { target: [ST.reveal + 0.2, 2.6, 0], az: -8, el: 10, dist: 54 }, lit: 'evidence', look: {}, scene: 'reveal',
    fig: "根拠から作られる登場人物",
  },
  {
    kicker: "1.A", title: "テキストは登場人物をどう明かすか", sub: "描写・会話・行動と、それをだれが与えるか",
    body: `
      <p class="lede">Description, dialogue and behavior reveal characters to readers. Here are all three, from the first pages of <i>A Christmas Carol</i>.</p>
      ${prose([`Oh! But he was a tight-fisted hand at the grind-stone, Scrooge! a squeezing, wrenching, grasping, scraping, clutching, covetous, old sinner! Hard and sharp as flint, from which no steel had ever struck out generous fire; secret, and self-contained, and solitary as an oyster.`], "Charles Dickens, A Christmas Carol (1843), Stave One:描写")}
      ${prose([M.CAROL.dialogue], "同上:会話、甥の “A merry Christmas, uncle!” への返事")}
      ${prose([M.CAROL.behavior], "同上:行動")}
      <ul>
        <li><b>Description</b> tells you directly. Five participles pile up (“squeezing, wrenching, grasping, scraping, clutching”), every one a hand closing on something.</li>
        <li><b>Dialogue</b> shows you. Two words answer a Christmas greeting, and they dismiss it.</li>
        <li><b>Behavior</b> lets you infer. No one calls him cruel to his clerk; he simply keeps the coal.</li>
      </ul>
      <p><b>Who describes</b> matters too: a description may come from a speaker, a narrator, other characters, or the character himself. Here the narrator judges openly (“old sinner!”). A character’s own description of himself, or another character’s description of him, has to be weighed: who is talking, and what do they want? Every detail tied to a character, even the coal, adds to your reading of him.</p>
      <p>On the exam the stems read “The description of Scrooge in lines 1–3 chiefly serves to,” or “Scrooge’s reply to his nephew primarily reveals.” The traps: an answer true of Scrooge but not of <i>these</i> lines, and an answer that turns a detail into a fact about the plot.</p>
      ${essay("Dickens はまず、つかむ動詞を矢継ぎ早に並べて Scrooge を描写し、次に2語でそれを本人に裏づけさせる。だから事務員の1つだけの石炭を目にするころには、私たちは言われなくても残酷さを読み取っている。")}`,
    cam: { target: [ST.reveal + 0.4, 2.8, 0], az: 6, el: 8, dist: 56 }, lit: 'passage', look: {}, scene: 'reveal',
    fig: "描写・会話・行動",
  },
  {
    kicker: "1.A", title: "視点", sub: "登場人物が自分の状況をどう理解しているか",
    body: `
      <p class="lede">Perspective is how narrators, characters or speakers understand their circumstances; it is informed by background, personality traits, biases and relationships.</p>
      ${prose([`… his friend Mr. Darcy soon drew the attention of the room by his fine, tall person, handsome features, noble mien, and the report, which was in general circulation within five minutes after his entrance, of his having ten thousand a year. The gentlemen pronounced him to be a fine figure of a man, the ladies declared he was much handsomer than Mr. Bingley, and he was looked at with great admiration for about half the evening, till his manners gave a disgust which turned the tide of his popularity; for he was discovered to be proud, to be above his company, and above being pleased …`], "Jane Austen, Pride and Prejudice (1813), Chapter 3")}
      <p>Read each view as the product of its viewer. The room admires Darcy as long as his money is the news, then turns on him. Mrs. Bennet’s dislike, Austen says, was “sharpened into particular resentment by his having slighted one of her daughters”: a relationship shapes the perspective. Elizabeth overhears him call her “tolerable: but not handsome enough to tempt <i>me</i>,” and is left “with no very cordial feelings towards him.” Darcy has a perspective too, and his remark shows it: his pride, his bad mood, his sense of rank.</p>
      <p>A perspective is both <b>shaped and revealed</b> by relationships, setting, events and ideas. Different perspectives reveal different information and lead to different readings; the figure shows four cones aimed at one man, each seeing something else. And a perspective may shift: many chapters later Elizabeth cries, “Till this moment, I never knew myself.”</p>
      <p>Exam stems: “The narrator’s description of the company’s opinion suggests,” or “Elizabeth’s view of Darcy is shaped chiefly by.” Distinguish the character’s perspective from the narrator’s: Austen’s narrator lets us see the room’s fickleness that the room cannot see.</p>
      ${essay("Austen は、集まった全員に一晩のうちに Darcy を判断させる。“a fine figure of a man” から “the proudest, most disagreeable man in the world” へという評価の変わり身の速さが、その判断がいかに身分と傷ついた誇りに左右されているかを暴いている。")}`,
    cam: { target: [ST.cones + 0.4, 2.2, 0.4], az: -6, el: 16, dist: 54 }, lit: 'views', look: {}, scene: 'cones',
    fig: "Darcy を見る4つの見方",
  },
  {
    kicker: "1.A", title: "話し手は自分をさらけ出す", sub: "言葉の選び方・細部・考えの形",
    body: `
      <p class="lede">Characters reveal their perspectives and biases through the words they use, the details they give, the organization of their thinking, their decisions and their actions.</p>
      ${poem(["She had", "A heart—how shall I say?—too soon made glad,", "Too easily impressed; she liked whate’er", "She looked on, and her looks went everywhere."], "Robert Browning, “My Last Duchess” (1842), 21–24行目", 21)}
      ${poem(["… as if she ranked", "My gift of a nine-hundred-years-old name", "With anybody’s gift."], "同上、32–34行目", 32)}
      ${poem(["Oh, sir, she smiled, no doubt,", "Whene’er I passed her; but who passed without", "Much the same smile? This grew; I gave commands;", "Then all smiles stopped together."], "同上、43–46行目", 43)}
      <p>The Duke of Ferrara is showing a portrait of his late wife to the envoy of a Count whose daughter he means to marry. Everything he says about her comes back as a fact about him. “Too soon made glad” blames her for being happy; “her looks went everywhere” is jealousy; the “nine-hundred-years-old name” is the gift he thinks should outrank a bough of cherries. The <b>organization</b> of his thinking gives him away as well: he hesitates (“how shall I say?”), interrupts himself, then states the most terrible fact in a few flat words, “I gave commands; / Then all smiles stopped together,” and moves straight on to the dowry.</p>
      <p>Because a speaker is often the only source of the story, a reader’s understanding of any character in it depends on that speaker’s perspective. We never hear the Duchess. We see her only through a man who, it seems, had her killed, and what he resents in her (warmth, gratitude, delight) is exactly what makes her sympathetic to us.</p>
      <p>Exam stems: “The speaker’s attitude toward the Duchess is best described as,” “The parenthetical ‘how shall I say?’ suggests.” The trap is to take him at his word.</p>
      ${essay("公爵は不出来な妻を描こうとしているが、言いよどむ構文と “a nine-hundred-years-old name” への誇りは、多くの楽しみのうちの1つであることに耐えられなかった男を描き出している。")}`,
    cam: { target: [ST.speaker + 0.2, 2.8, 0], az: -10, el: 10, dist: 56 }, lit: 'words', look: {}, scene: 'speaker',
    fig: "彼が彼女について語ること",
  },
  {
    kicker: "1.A", title: "満たされる期待、崩れる期待", sub: "描写が約束するもの",
    body: `
      <p class="lede">The description of a character creates expectations for that character’s behavior; whether the character meets them shapes a reader’s interpretation.</p>
      ${poem(["Whenever Richard Cory went down town,", "We people on the pavement looked at him:", "He was a gentleman from sole to crown,", "Clean favored, and imperially slim.", "|And he was always quietly arrayed,", "And he was always human when he talked;", "But still he fluttered pulses when he said,", "“Good-morning,” and he glittered when he walked.", "|And he was rich,—yes, richer than a king,—", "And admirably schooled in every grace:", "In fine, we thought that he was everything", "To make us wish that we were in his place.", "|So on we worked, and waited for the light,", "And went without the meat, and cursed the bread;", "And Richard Cory, one calm summer night,", "Went home and put a bullet through his head."], "Edwin Arlington Robinson, “Richard Cory” (1897)")}
      <p>Fourteen lines build an expectation, block by block, as the figure stacks them: a gentleman, slim, gracious, rich, “everything.” The last line breaks it. The break sends you back to reread, and the rereading is the point: every detail came from “we people on the pavement,” who saw only his surface. The details associated with him are the town’s envy, not his life. The ending does not reveal a secret about Cory; it reveals what the town never knew.</p>
      <p>Expectations can also be met. When Scrooge, described as “solitary as an oyster,” refuses his nephew’s dinner, the description is confirmed, and the confirmation is what makes his later change a surprise.</p>
      <p>Exam stems: “The final two lines primarily serve to,” “The speaker’s use of ‘we’ emphasizes.” The trap answer reads the ending as the town’s judgment of Cory; it is a judgment of the town’s way of seeing.</p>
      ${essay("Robinson は町の人々に、表面(“imperially slim”、“richer than a king”)だけで Cory を作り上げさせる。だから彼の自殺は、彼の隠れた絶望ではなく、それを想像できなかった町の人々を告発している。")}`,
    cam: { target: [ST.pedestal - 0.4, 2.8, 0.4], az: -8, el: 18, dist: 52 }, lit: 'pedestal', look: {}, scene: 'pedestal',
    fig: "築かれ、崩される期待",
  },
  {
    kicker: "1.A", title: "比較", sub: "比較は両側について何を語るか",
    body: `
      <p class="lede">When narrators, characters or speakers compare a character to something or someone else, they reveal their perspective on that character, and may reveal something innate about the character.</p>
      ${prose(["Hard and sharp as flint, from which no steel had ever struck out generous fire; secret, and self-contained, and solitary as an oyster."], "Charles Dickens, A Christmas Carol (1843), Stave One")}
      <p>Two comparisons, two kinds of trait. Flint gives <b>hard</b> and <b>sharp</b>. The oyster gives <b>secret</b>, <b>self-contained</b>, <b>solitary</b>. But each also carries more than the narrator states. Flint is the stone that makes fire when steel strikes it: “no steel had <i>ever</i>” struck generous fire from Scrooge, which leaves open that some steel could. An oyster is closed, not empty. The comparisons judge him, and they also hint at what the Spirits will find.</p>
      ${prose(["“It’s her fu-fur which is so funny,” giggled the girl. “It’s exactly like a fried whiting.”"], "Katherine Mansfield, “Miss Brill” (1920)")}
      <p>A comparison made by a character tells you about the one who makes it. The girl’s simile is cruel, and that is the point: it reveals her more than it reveals Miss Brill. When the Duke says his wife thanked men “as if she ranked / My gift of a nine-hundred-years-old name / With anybody’s gift,” the comparison is his, and it reveals his pride.</p>
      <p>Exam stems: “The comparison in line 4 suggests that,” “The simile ‘solitary as an oyster’ emphasizes.” Ask two questions of every comparison: what does it say about the character, and what does it say about the one comparing?</p>
      ${essay("Dickens は Scrooge を “hard and sharp as flint” にすることで、彼を断罪すると同時に、更生をひそかに約束している。火打ち石は火を打ち出す石だからだ。")}`,
    cam: { target: [ST.oyster, 2.2, 0], az: -4, el: 10, dist: 52 }, lit: 'traits', look: {}, scene: 'oyster',
    fig: "火打ち石とカキ",
  },
  {
    kicker: "1.A", title: "動機", sub: "行動と不作為を読む",
    body: `
      <p class="lede">Readers can infer a character’s motives from that character’s actions or inactions. Characters’ choices, in speech, action and inaction, reveal what they value.</p>
      ${poem(["Now might I do it pat, now he is praying.", "And now I’ll do’t. And so he goes to heaven;", "And so am I reveng’d. That would be scann’d:", "A villain kills my father, and for that", "I, his sole son, do this same villain send", "To heaven."], "William Shakespeare, Hamlet (c. 1600), Act 3, Scene 3")}
      ${poem(["Up, sword, and know thou a more horrid hent:", "When he is drunk asleep; or in his rage …"], "変わらない")}
      <p>Hamlet finds Claudius alone, kneeling, and does not kill him. He gives a motive: killed at prayer, Claudius would go to heaven, and Hamlet wants him damned. But inaction is evidence too, and readers have long asked whether the stated motive is the real one. Is it the cold logic of revenge, or another of the delays that fill the play, a conscience looking for a reason? The scene then gives the audience something Hamlet cannot know: Claudius rises and says, “My words fly up, my thoughts remain below.” He was not truly praying. The reason for waiting was false.</p>
      <p>A character’s significance often shows in their <b>agency</b>, what they choose to do or refuse to do, and in nuanced description. The figure lays out the two courses and lights the one he takes.</p>
      <p>Exam stems: “Hamlet’s decision not to act primarily reveals,” “Which of the following best describes Hamlet’s reasoning?” A strong answer separates the motive a character <i>states</i> from the motive his actions <i>suggest</i>, and lets the passage decide how far to trust him.</p>
      ${essay("Hamlet はひざまずく王を、口実のように聞こえるほど手の込んだ理由で見逃し、Claudius の告白 “my thoughts remain below” は、その理由を劇で最も残酷なアイロニーに変える。")}`,
    cam: { target: [ST.motive - 0.8, 2.4, 0.6], az: -8, el: 12, dist: 56 }, lit: 'paths', look: {}, scene: 'motive',
    fig: "今すぐ行動するか、待つか",
  },
  {
    kicker: "1.B", title: "動的な登場人物と静的な登場人物", sub: "だれが変わり、だれが変わらないか、そしてそれが意味すること",
    body: `
      <p class="lede">A dynamic character develops over the narrative and often makes choices that shape its climax or resolution. Some characters remain unchanged, or largely unaffected by events.</p>
      ${prose(["“I will honour Christmas in my heart, and try to keep it all the year.”"], "Charles Dickens, A Christmas Carol (1843), Stave Four")}
      ${prose(["Scrooge was better than his word. He did it all, and infinitely more; and to Tiny Tim, who did NOT die, he was a second father."], "同上、Stave Five")}
      <p>The figure plots a reading of Scrooge’s generosity stave by stave (a reading, not a measurement). His line climbs; the change is the plot, and his choices make the ending: Tiny Tim lives because Scrooge acts. His nephew Fred is <b>static</b>: cheerful in Stave One (“A merry Christmas, uncle!”) and cheerful at the end. Static is not a flaw. Fred’s steadiness is the standard Scrooge finally meets.</p>
      <p>Change can be <b>external</b> (health, wealth, position) or <b>internal</b> (psychological, emotional), and one can lead to the other. Scrooge’s inner change shows in outer acts, and the book draws the line for us: the man who “kept the coal-box in his own room” now shouts “Make up the fires.”</p>
      <p><b>Minor characters</b> often stay unchanged because the narrative does not focus on them; they may exist to advance the plot or to interact with major characters. Readers’ interpretations often turn on whether a character changes, and on what that change, or its absence, means.</p>
      <p>Exam stems: “Over the course of the passage, the character’s attitude shifts from … to,” “The contrast between the character’s behavior at the beginning and at the end emphasizes.” Name both ends of a change and the cause.</p>
      ${essay("Fred は決して変わらず、だからこそ重要だ。変わらない彼の歓迎は、Scrooge がそれを受け入れるまでにどれだけの道のりを歩むかを測る物差しになる。")}`,
    cam: { target: [ST.arc + 2.6, 2.8, 0], az: -4, el: 4, dist: 48 }, lit: 'scroogeArc', look: {}, scene: 'arc',
    fig: "1本は上り、1本は水平のまま",
  },
  {
    kicker: "1.B", title: "状況による変化", sub: "外の出来事、内面の変化",
    body: `
      <p class="lede">Changes in a character’s circumstances may lead to changes in that character. Often the change emerges directly from a conflict of values in the narrative.</p>
      ${prose(["Now her bosom rose and fell tumultuously. She was beginning to recognize this thing that was approaching to possess her, and she was striving to beat it back with her will—as powerless as her two white slender hands would have been. When she abandoned herself a little whispered word escaped her slightly parted lips. She said it over and over under her breath: “free, free, free!”"], "Kate Chopin, “The Story of an Hour” (1894)")}
      <p>Louise Mallard is told that her husband has died in a railroad disaster. That is an <b>external</b> change: in one telegram, wife becomes widow. Alone at an open window, among “the new spring life,” she feels an <b>internal</b> one: “There would be no one to live for her during those coming years; she would live for herself.” The conflict of values is in the story’s own words: love against “this possession of self-assertion which she suddenly recognized as the strongest impulse of her being.”</p>
      <p>Then the outer change is undone. Brently Mallard walks in, never near the accident, and she dies. The doctors say “she had died of heart disease—of the joy that kills.” The reader knows better: the inner change could not survive the return of the old circumstance. The figure draws the circumstance as a translucent shell (wife, widow, wife) and the inner change as a red core that the shell’s return extinguishes.</p>
      <p>Exam stems: “The open window primarily serves to,” “The final sentence is ironic because.” Keep cause and effect in order: what changed outside, what changed inside, and which caused which.</p>
      ${essay("Chopin は、外的な変化で Louise Mallard を内面から解き放ち、次にその外的な変化を1つの文で覆す。医師たちの診断 “the joy that kills” は、彼女が何を失ったかを周囲のだれも想像できないことを示している。")}`,
    cam: { target: [ST.shell, 2.8, 0], az: -6, el: 10, dist: 50 }, lit: 'louise', look: {}, scene: 'shell',
    fig: "未亡人、自由、妻",
  },
  {
    kicker: "1.B", title: "エピファニー", sub: "突然の気づき",
    body: `
      <p class="lede">Characters can change gradually, or suddenly, through a moment of realization, an <b>epiphany</b>. An epiphany lets a character see things in a new light and is often tied to a central conflict.</p>
      ${prose(["Gazing up into the darkness I saw myself as a creature driven and derided by vanity; and my eyes burned with anguish and anger."], "James Joyce, “Araby,” Dubliners (1914):最後の一文")}
      <p>The boy in “Araby” has made a quest of his crush. Her name is “like a summons to all my foolish blood”; carrying his aunt’s parcels through the market, “I imagined that I bore my chalice safely through a throng of foes.” He reaches the bazaar late, hears a shop girl’s small talk with two young men, and the hall goes dark: “the light was out.” Then the sentence above. The figure plots a reading of how bright the quest looks to him, rising through the story and dropping to the floor in one sentence. A gradual change (the faint line) would slope; an epiphany falls.</p>
      <p>An epiphany may affect the plot by causing a character to act on the sudden realization. Elizabeth Bennet’s (“Till this moment, I never knew myself”) changes how she treats Darcy and drives the rest of <i>Pride and Prejudice</i>. The boy’s comes on the last line, so its consequence is left to the reader.</p>
      <p>Exam stems: “The final paragraph marks a shift from … to,” “In context, ‘driven and derided by vanity’ suggests that the narrator.” Notice that an older narrator is looking back at a younger self: the realization is the boy’s, the words for it the man’s.</p>
      ${essay("Joyce は少年の使いを十字軍に仕立てる(“my chalice … through a throng of foes”)。だから、暗い広間と耳にした数語が、ロマンス全体を1つの文で崩せるのだ。")}`,
    cam: { target: [ST.epiphany + 0.2, 3.0, 0], az: -4, el: 4, dist: 50 }, lit: 'quest', look: {}, scene: 'epiphany',
    fig: "探求と、それが崩れる瞬間",
  },
  {
    kicker: "1.C", title: "主人公と敵対者", sub: "主人公に立ちはだかるのはだれか、何か",
    body: `
      <p class="lede">The main character is the protagonist; the antagonist opposes the protagonist, and may be another character, the protagonist’s internal conflicts, a collective such as society, or nature. A group or force can function as a character.</p>
      ${prose(["No, she must keep silence! What is it that suddenly forbids her and makes her dumb? Has she been nine years growing and now, when the great world for the first time puts out a hand to her, must she thrust it aside for a bird’s sake?"], "Sarah Orne Jewett, “A White Heron” (1886)")}
      <p>Sylvia, a girl of nine living with her grandmother on a farm in the woods, meets a young hunter who collects birds, “stuffed and preserved, dozens and dozens of them,” and wants the white heron. “I would give ten dollars to anybody who could show it to me,” he says. She climbs a great pine at dawn, finds the nest, and then cannot tell him.</p>
      <p>Who is the antagonist? The hunter, as a character; also “the great world” he comes from, a collective with money and its own values; and, in the end, Sylvia herself, since the struggle is between her wish to please him and her loyalty to the heron. The figure turns each kind of opponent toward her in turn.</p>
      <p>Protagonists and antagonists may represent <b>contrasting values</b>, and conflict among characters often arises from their different value systems. The hunter is “most kind and sympathetic,” yet Sylvia “could not understand why he killed the very birds he seemed to like so much.” His values put a price on the heron; hers do not. The figure’s balance weighs “ten dollars” against the heron’s life.</p>
      <p>Exam stems: “The conflict in the passage is primarily between,” “The young man and Sylvia differ chiefly in.” A trap answer makes the hunter a villain; Jewett makes him likable, which is what makes Sylvia’s choice hard.</p>
      ${essay("Jewett は狩人を親切に描く。だから Sylvia の本当の敵対者は彼女自身の憧れであり、彼女の沈黙は、“the great world” とその10ドルよりも、サギの命を選ぶという決断になる。")}`,
    cam: { target: [ST.opponents, 2.4, 0], az: -6, el: 16, dist: 56 }, lit: 'sylvia', look: {}, scene: 'opponents',
    fig: "4種類の敵対者",
  },
  {
    kicker: "1.C", title: "対照(foil)", sub: "登場人物を際立たせる対比",
    body: `
      <p class="lede">Foil characters (foils) illuminate, through contrast, the traits, attributes or values of another character.</p>
      ${poem(["How came he dead? I’ll not be juggled with.", "To hell, allegiance! Vows, to the blackest devil!", "Conscience and grace, to the profoundest pit!", "I dare damnation."], "William Shakespeare, Hamlet (c. 1600), Act 4, Scene 5:Laertes")}
      ${poem(["For by the image of my cause I see", "The portraiture of his."], "同上、Act 5, Scene 2:Hamlet、Laertes について")}
      <p>Laertes and Hamlet share a situation: each has a father killed, each is sworn to revenge. They answer it in opposite ways. Laertes storms the palace and throws conscience “to the profoundest pit”; asked what he would do to show himself his father’s son, he says, “To cut his throat i’ th’ church.” Hamlet, with the King at prayer, put up his sword. Set side by side, Laertes’ speed makes Hamlet’s reflection visible, and Hamlet’s scruples make Laertes’ recklessness frightening. Hamlet himself names the likeness: “by the image of my cause I see / The portraiture of his.”</p>
      <p>A foil works through likeness first: the more two characters share, the more their difference shows. Austen’s narrator marks a foil outright at the Meryton assembly: Bingley “danced every dance … What a contrast between him and his friend!”</p>
      <p>Exam stems: “The contrast between Laertes and Hamlet primarily serves to,” “Bingley functions in the passage chiefly to.” A foil answer names a trait of the main character that the contrast brings out, not merely the difference itself.</p>
      ${essay("Shakespeare は Laertes に、Hamlet と同じ不正とためらいのなさを与える。その対比が、Hamlet の遅れを弱さから、良心に近いものへと変える。")}`,
    cam: { target: [ST.foil, 2.6, 0], az: -6, el: 10, dist: 52 }, lit: 'mirror', look: {}, scene: 'foil',
    fig: "同じ大義、2つの答え",
  },
  {
    kicker: "1.E", title: "思考と行動の食い違い", sub: "私的な価値観と公言する価値観、そして複雑さ",
    body: `
      <p class="lede">Inconsistencies between characters’ private thoughts and their actual behavior reveal tensions between private and professed values. A character’s competing, conflicting or inconsistent choices make a text complex.</p>
      ${prose(["She stood up in a sudden impulse of terror. Escape! She must escape! Frank would save her. He would give her life, perhaps love, too. But she wanted to live. Why should she be unhappy? She had a right to happiness."], "James Joyce, “Eveline,” Dubliners (1914)")}
      ${prose(["All the seas of the world tumbled about her heart. He was drawing her into them: he would drown her. She gripped with both hands at the iron railing."], "同上、埠頭にて")}
      <p>Eveline has promised to leave Dublin with Frank, a sailor, for Buenos Ayres. Her thoughts run one way: “Escape! She must escape!” Her body runs the other: at the boat, she grips the railing and does not move. Neither is false. Her mind has another promise in it too (she promised her dying mother to keep the home together), and the prayer that comes out of her is “to show her what was her duty.” The figure lets her thoughts float toward the ship while her hands stay on the iron.</p>
      <p>The final image is the complexity made visible: “She set her white face to him, passive, like a helpless animal. Her eyes gave him no sign of love or farewell or recognition.” Is it fear, duty, wisdom about Frank, or paralysis? The story will not choose, and an essay should not pretend it does.</p>
      <p>Exam stems: “The contrast between Eveline’s thoughts and her actions at the quay suggests,” “The simile ‘like a helpless animal’ emphasizes.” The trap is an answer that resolves the tension (“she realizes Frank is deceiving her”) when the passage keeps it open.</p>
      ${essay("Joyce は Eveline に、去るためのあらゆる理由を与え、それから動こうとしない体を与える。だから物語の意味は、彼女が自分に言い聞かせることと、彼女の手がすることとの距離にある。")}`,
    cam: { target: [ST.torn + 0.2, 2.4, 0], az: -6, el: 10, dist: 52 }, lit: 'thoughts', look: {}, scene: 'torn',
    fig: "考えは出ていき、彼女はとどまる",
  },
  {
    kicker: "1.D", title: "登場人物と集団", sub: "仲間に入ること、排除されること、そしてそれが明かすもの",
    body: `
      <p class="lede">To understand a character, examine how that character interacts with other characters, groups or forces. A character’s inclusion in a group, or exclusion from it, reveals the group’s attitude toward the character and possibly the character’s attitude toward the group.</p>
      ${prose(["They were all on the stage. They weren’t only the audience, not only looking on; they were acting. Even she had a part and came every Sunday. No doubt somebody would have noticed if she hadn’t been there; she was part of the performance after all."], "Katherine Mansfield, “Miss Brill” (1920)")}
      ${prose(["“But why? Because of that stupid old thing at the end there?” asked the boy. “Why does she come here at all—who wants her? Why doesn’t she keep her silly old mug at home?”"], "変わらない")}
      <p>Every Sunday Miss Brill sits in the public gardens, listens to the band, and watches the crowd. Earlier she has looked down on the old people on the benches: “odd, silent, nearly all old,” as if they had come “from dark little rooms or even—even cupboards!” Now she imagines herself inside the company, one actor among many. The young couple’s words put her out of it in one stroke.</p>
      <p>Both directions matter. The group’s attitude toward her is plain: “who wants her?” Her attitude toward the group is quieter and more revealing: she wanted to belong to people she had privately judged, and the couple’s word for her, “old,” is her word for them. The figure draws the company as a ring, puts her in it, and closes the ring when she leaves.</p>
      <p>Exam stems: “The boy’s question primarily serves to,” “Miss Brill’s view of the other people in the gardens suggests.” Keep apart what the group thinks of the character and what the character thinks of the group.</p>
      ${essay("Mansfield は Miss Brill に自分を日曜の人混みの一員として書き込ませ、それから評決を2人の見知らぬ人に渡す。その “who wants her?” は、彼女がほかのすべての人に下した判断の繰り返しになる。")}`,
    cam: { target: [ST.ring + 0.8, 2.0, 0.4], az: -4, el: 22, dist: 68 }, lit: 'company', look: {}, scene: 'ring',
    fig: "一座の中へ、そして外へ",
  },
  {
    kicker: "1.E", title: "結末への反応", sub: "物語が閉じるとき、登場人物がすること",
    body: `
      <p class="lede">A character’s response to the resolution, in words or actions, reveals the character’s own values, and may be inconsistent with the character’s earlier behavior or perspective.</p>
      ${prose([M.BRILL_END], "Katherine Mansfield, “Miss Brill” (1920):最後の段落")}
      <p>Read the response against the established pattern. Miss Brill’s Sundays are a ritual: the honey-cake, the almond that makes “a great difference,” the kettle lit “in quite a dashing way.” Now she passes the baker’s by. The room she goes home to is “like a cupboard,” the very word she used for the old people she pitied. She puts away the fur “without looking.” She does not say that she is hurt; the crying she hears comes, she thinks, from the box.</p>
      <p>Inconsistencies and unexpected developments affect how readers interpret the character, other characters, the plot, its conflicts, the narrator’s perspective and the setting. Here the break in routine tells us more than any statement could. The displaced sound of crying reveals what she values (her dignity, the fiction that keeps her going) and that she will not, or cannot, face the hurt directly. The same holds for Louise Mallard and Scrooge: the last thing a character does is evidence.</p>
      <p>Exam stems: “The final sentence suggests that Miss Brill,” “The detail that she ‘passed the baker’s by’ primarily indicates.” Ask what changed from the established pattern and what that change reveals.</p>
      ${essay("Miss Brill は自分の屈辱に決して名前をつけない。ハチミツ入りのケーキを抜かし、毛皮を “without looking” しまい込み、自分の泣き声ではなく毛皮の泣き声を聞く。その置き換えこそが、物語の最後にして最も鋭い人物描写である。")}`,
    cam: { target: [ST.ring + 1.0, 2.0, 0], az: 8, el: 14, dist: 68 }, lit: 'furbox', look: {}, scene: 'ring',
    fig: "毛皮の箱のある家へ",
  },
  {
    kicker: "1.E", title: "登場人物から主張へ", sub: "読みをエッセイにする",
    body: `
      <p class="lede">Prose Fiction Analysis(散文小説の分析)のエッセイは、作者が登場人物・人間関係・登場人物の複雑な視点をどう展開しているかを問うことがよくあります。採点は分析的ルーブリック(rubric)で、${E.points}点満点です。</p>
      ${rubric}
      <p>図は、“Miss Brill” の最後の段落から解答を組み立てます。4つの細部が<b>根拠</b>(青いブロック)になります。“passed the baker’s by”、“like a cupboard”、“without looking”、“something crying”。根拠はそれだけでは点になりません。点になるのは、それぞれの細部の働きを説明する考察です。その上に<b>論旨</b>(赤)があります。細部が何を示すかについての、異論の余地のある主張です。細い蓋は<b>洗練</b>で、ここでは、彼女が他者を裁いたように自分も裁かれているというアイロニーです。</p>
      <ul>
        <li><b>点になる論旨</b>は、要約ではなく、擁護できる解釈です。“Mansfield uses Miss Brill’s broken routine to show a woman protecting her dignity by refusing to name her pain.” 次のようなものは不可です。“Miss Brill goes to the park and is insulted.”</li>
        <li><b>考察</b>は、それぞれの細部が主張をどう築くかを説明します。“The room ‘like a cupboard’ returns her own phrase for the old people she pitied, so the insult she overheard has become her verdict on herself.”</li>
        <li><b>洗練</b>は、緊張と複雑さから生まれます。登場人物の相反する価値観、本人には見えないアイロニー、比較検討される別の読み。これらがエッセイ全体を通して保たれ、最後の行に付け足されたものではないことが必要です。</li>
      </ul>
      <p>この章のどのページにもある習慣が、方法そのものです。細部をだれが与えるか、どんな視点がそれを形づくるか、それが何を約束し何を崩すか、比較が両側について何を語るか、行動や不作為が何を明かすか、そして結末までに何が変わり、何が変わらないかを問います。その答えの1つ1つが、考察の1文になります。</p>`,
    cam: { target: [ST.claim - 0.2, 2.4, 0], az: -6, el: 10, dist: 52 }, lit: 'thesis', look: {}, scene: 'claim',
    fig: "細部から主張へ",
  },
];

const ev = s => M.revealU(M.U(s, 'reveal'));
export const PLATES = {
  passage: { text: "文章:A Christmas Carol の最初のページから3つの短い抜粋。1行が1本のバー。印のついた行が根拠を運ぶ。", facts: () => [['lines', `${M.CAROL_LINES.filter(l => l.text).length}`], ['kinds', M.KINDS.join(', ')]] },
  scrooge: { text: "根拠に満たされていく Scrooge。読者が知るのは、文章が与えるものだけ。", facts: s => [["根拠が到着した", `${ev(s).fly.filter(f => f > 0.98).length} of ${M.EVIDENCE.length}`]] },
  evidence: { text: "3種類の根拠:描写(球)、会話(立方体)、行動(円柱)。それぞれが、含まれている行から運ばれる。", facts: () => M.EVIDENCE.map(e => [e.kind, `${e.words} → ${e.trait}`]) },
  view: { text: "彼の視点:視点とは、登場人物が自分の状況をどう理解しているかのことで、背景・特徴・偏見・人間関係に形づくられる。", facts: () => [] },
  assembly: { text: "Meryton の舞踏会。小説の2人の主役が出会う夜。", facts: () => [['source', "Pride and Prejudice, Chapter 3"]] },
  darcy: { text: "Mr. Darcy:風采と “ten thousand a year” でもてはやされ、のちに態度のせいで嫌われる。", facts: () => [["彼の発言", "“She is tolerable”"]] },
  room: { text: "広間の人々:ひとつの夜のうちに逆転する、集団の視点。", facts: () => [['first', M.VIEWS[0].before], ['then', M.VIEWS[0].after]] },
  mrsb: { text: "Mrs. Bennet:Darcy が自分の娘を軽んじたことで、漠然とした嫌悪が “sharpened into particular resentment” に変わった。", facts: () => [["形づくるもの", "人間関係"]] },
  eliz: { text: "Elizabeth Bennet:彼女は侮辱を耳にし、“no very cordial feelings towards him” を抱くことになる。彼女の視点は変わっていく。", facts: () => [['later', "“Till this moment, I never knew myself.”"]] },
  views: { text: "ひとつの夜への4つの視点:それぞれが Darcy について異なる情報を明かし、見る側についても何かを明かす。", facts: s => { const t = M.turn(s, 'cones', M.VIEWS.length), v = M.VIEWS[t.k]; return [['now', v.who], ['sees', v.before && t.u < 0.45 ? v.before : v.after], ["形づくるもの", v.shaped]]; } },
  gallery: { text: "Ferrara にある公爵の画廊。劇的独白(dramatic monologue):1人の話し手、黙って聞く相手、そして立ち聞きする読者。", facts: () => [['source', "Browning, “My Last Duchess” (1842)"]] },
  portrait: { text: "前の公爵夫人の肖像画、“Fra Pandolf” 作:詩の中で彼女が現れる唯一の方法。", facts: () => [["彼女は語る", 'never']] },
  curtain: { text: "肖像画にかかるカーテン:“none puts by / The curtain I have drawn for you, but I.” 彼は、生前に彼女を支配したように、だれが彼女を見られるかも支配している。", facts: () => [["引いたのは", "公爵だけ"]] },
  duke: { text: "公爵:妻について語るすべての言葉が、彼自身の嫉妬・誇り・非情さを明かす。", facts: () => M.SAYS.map(w => [w.said, w.shows]) },
  envoy: { text: "公爵が結婚しようとしている伯爵の使者。彼は一度も話さない。詩の脅しは、彼の主人の娘に向けられている。", facts: () => [['business', "持参金"]] },
  words: { text: "彼の言葉:公爵夫人についての発言(青)が、公爵についての暴露(赤)になって戻ってくる。", facts: s => { const t = M.turn(s, 'speaker', M.SAYS.length); return [["彼の言葉", M.SAYS[t.k].said], ["それが示すもの", M.SAYS[t.k].shows]]; } },
  pavement: { text: "歩道:話し手たちが立って、見上げている場所。", facts: () => [['speaker', "“We people on the pavement”"]] },
  town: { text: "町:詩の “we”。Cory についての細部はすべて彼らのもの。", facts: () => [['they', "働いた、待った、がまんした"]] },
  pedestal: { text: "期待:町の人々による Cory の描写から1行ずつ築かれ、最後の行で空っぽのまま残される。", facts: () => M.CORY.map((c, i) => [`block ${i + 1}`, c.words]) },
  cory: { text: "Richard Cory。外側からしか見えない。", facts: () => [["最後の行", "“Went home and put a bullet through his head.”"]] },
  gaze: { text: "町の人々のまなざし:この詩が与える視点は、彼らのものだけ。", facts: () => [] },
  cmpfloor: { text: "A Christmas Carol のひとつの文にある2つの比較。", facts: () => M.COMPARE.map(c => [c.from, c.words]) },
  flint: { text: "火打ち石:硬く鋭く、鋼から火を打ち出す石でもある。この比較は、Scrooge がこれから何になりうるかをほのめかしている。", facts: () => [['traits', M.COMPARE[0].traits.join(', ')]] },
  oyster: { text: "カキ:殻の中に閉じている。閉じていることは、空っぽということではない。", facts: () => [['traits', M.COMPARE[1].traits.join(', ')]] },
  scrooge2: { text: "比較される登場人物 Scrooge:比較は、彼についての語り手の視点。", facts: () => [] },
  traits: { text: "それぞれの比較が Scrooge へ運ぶ特徴。", facts: () => M.COMPARE.map(c => [c.from, c.traits.join(', ')]) },
  chapel: { text: "ひとりで祈る王。劇の中で、Hamlet が無防備な彼を殺せる唯一の瞬間。", facts: () => [['scene', "Act 3, Scene 3"]] },
  claudius: { text: "ひざまずく Claudius。Hamlet が去ったあと、彼は立ち上がる:“My words fly up, my thoughts remain below. / Words without thoughts never to heaven go.”", facts: () => [["本当に祈っているのか?", 'no']] },
  hamlet: { text: "Hamlet:機会がありながら、それをつかまない。述べられた動機と、読者が推論する動機は、異なりうる。", facts: s => [['now', M.motiveStep(M.U(s, 'motive')) || '…']] },
  sword: { text: "剣:上げられ(“And now I’ll do’t”)、そして収められる(“Up, sword”)。", facts: () => [['used', "ここではない"]] },
  paths: { text: "2つの進路:今すぐ行動するか、待つか。不作為は選択であり、動機の根拠でもある。", facts: () => [['taken', 'wait'], ["述べられた理由", "天国へ送るのではなく、地獄に落とすため"]] },
  scroogeArc: { text: "Scrooge:動的な登場人物。高さは彼の寛大さを章ごとに読んだもので、この図のために描いた。", facts: s => { const x = M.arcX(M.U(s, 'arc')); return [['stave', `${Math.min(Math.floor(x), M.STAVES)}`], ['first', "“kept the coal-box”"], ['last', "“Make up the fires”"]]; } },
  fredArc: { text: "Fred:静的な登場人物。最初の台詞から最後まで陽気。", facts: () => [["最初の台詞", "“A merry Christmas, uncle!”"]] },
  room3: { text: "Louise Mallard の部屋。開いた窓と、それに向いた肘掛け椅子。", facts: () => [['outside', "木々は “all aquiver with the new spring life”"]] },
  louise: { text: "Louise Mallard:内面で感じていること、“would live for herself” という自己。", facts: s => [['now', M.hourStep(M.U(s, 'shell')).step]] },
  circ: { text: "彼女の状況、外的な変化:妻、そして未亡人、そしてまた妻。", facts: s => [['now', M.hourStep(M.U(s, 'shell')).outer || '—']] },
  spring: { text: "窓の向こう:“the delicious breath of rain”、スズメ、“patches of blue sky.” 舞台が内面の変化を運び込む。", facts: () => [] },
  news: { text: "知らせ:Brently Mallard の名前が “leading the list of ‘killed.’”", facts: () => [["伝えたのは", "姉の Josephine と Richards"]] },
  brently: { text: "Brently Mallard は “had been far from the scene of the accident, and did not even know there had been one.”", facts: () => [["結末", "“the joy that kills”"]] },
  quest: { text: "“Araby” の少年の探求:それが彼の目にどれだけ輝いて見えるか。この図のために描いた一つの読み。上り、そして1つの文で落ちる。", facts: s => { const t = M.arabyT(M.U(s, 'epiphany')); return [['now', t >= M.EPIPHANY_T ? "エピファニーのあと" : 'before']]; } },
  gradual: { text: "比較のために:少しずつの変化ならこう見える。エピファニーは坂ではなく、落下。", facts: () => [] },
  lamp: { text: "広間の明かり:“I heard a voice call from one end of the gallery that the light was out.”", facts: () => [['then', "エピファニー"]] },
  woods: { text: "“A White Heron” の森:Sylvia の家であり、サギの家でもある。", facts: () => [['source', "Jewett (1886)"]] },
  sylvia: { text: "主人公 Sylvia:9歳、森の家で暮らし、2つの忠誠のあいだで揺れる。", facts: () => [["彼女の選択", 'silence']] },
  other: { text: "敵対者としての別の登場人物:サギを自分のコレクションに加えたい、親切で魅力的な若い狩人。", facts: () => [["彼が申し出る", "“ten dollars”"]] },
  group: { text: "敵対者としての集団:彼女に初めて手を差し伸べる “the great world”。", facts: () => [['note', 'a group or force can function as a character']] },
  nature: { text: "敵対者としての自然:嵐、海、寒さ。この物語では自然は Sylvia の味方だが、ほかの作品では敵対者になる。", facts: () => [] },
  self: { text: "敵対者としての自己:内的な葛藤。彼を喜ばせたい Sylvia の願いと、サギへの忠誠。", facts: () => [["彼女の言葉", "“No, she must keep silence!”"]] },
  opposition: { text: "対立:主人公を押し返す力。どの種類の敵対者から来るかは、その時々で示される。", facts: s => { const t = M.turn(s, 'opponents', M.OPPOSE.length); return [['now', M.OPPOSE[t.k].name], ['here', M.OPPOSE[t.k].ex]]; } },
  balance: { text: "はかりにかかる彼女の価値観:狩人の値段と、サギの命。登場人物同士の対立は、異なる価値体系から生じる。", facts: () => [['his', M.VALUES.hunter], ['hers', M.VALUES.sylvia]] },
  court2: { text: "Elsinore:2人の息子、2人の亡き父、1つの劇。", facts: () => [['source', "Hamlet (c. 1600)"]] },
  hamletF: { text: "Hamlet:対照人物が照らし出す登場人物。彼の思慮は、Laertes の速さとの対比で見えてくる。", facts: () => [["答えるのは", M.FOILS.hamlet.trait]] },
  laertes: { text: "対照人物 Laertes:同じ不正、ためらいはなし。", facts: () => [["答えるのは", M.FOILS.laertes.trait], ['says', M.FOILS.laertes.words]] },
  mirror: { text: "対比:大義は同じ、答えは正反対。Hamlet:“by the image of my cause I see / The portraiture of his.”", facts: () => [['shared', M.SHARED.join('; ')]] },
  sharedc: { text: "2人が共有するもの:対照人物は、違いが見える前に、まず似ていることを必要とする。", facts: () => M.SHARED.map(t => ['both', t]) },
  bars: { text: "それぞれが不正にどう答えるか:行動の速さと思慮を、バーで描いたもの。測定ではなく、読み。", facts: () => [["Laertes", M.FOILS.laertes.trait], ["Hamlet", M.FOILS.hamlet.trait]] },
  quay: { text: "Dublin の North Wall の埠頭:駅は “full of soldiers with brown baggages.”", facts: () => [["行き先", "Buenos Ayres"]] },
  railing: { text: "鉄の手すり:Frank の手の代わりに握っているもの。", facts: () => [["彼女の行為", "“Her hands clutched the iron in frenzy.”"]] },
  ship: { text: "“with illumined portholes” の船が、彼女を残して出ていく。", facts: () => [["その汽笛", "“long mournful”"]] },
  eveline: { text: "Eveline:していることと、思っていること。", facts: s => [['now', M.tornU(M.U(s, 'torn')).grip > 0.5 ? "手すりを握る" : "逃げることを考える"]] },
  frank: { text: "船乗りの Frank。彼は Buenos Ayres に “had a home waiting for her”。", facts: () => [["彼の言葉", '“Come!”']] },
  thoughts: { text: "彼女の私的な考え:去るための論拠。それは船へ向かうが、彼女は向かわない。", facts: () => M.THOUGHTS.map(t => ["彼女の思い", t]) },
  jardins: { text: "日曜日の Jardins Publiques:楽隊、ベンチ、人混み。", facts: () => [['source', "Mansfield, “Miss Brill” (1920)"]] },
  company: { text: "一座:Miss Brill が自分も属していると思い描く集団。彼女が去ると、彼女を残して閉じる。", facts: s => [['now', M.ringStep(M.U(s, 'ring')).step]] },
  brill: { text: "Miss Brill。英語を教え、病人に新聞を読んで聞かせ、日曜日の芝居で自分に “a part” があると信じている。", facts: () => [["彼女が裁いた", "“odd, silent, nearly all old”"]] },
  couple: { text: "少年と少女:彼女にとっては “the hero and heroine, of course.” 彼らにとって、彼女は邪魔な存在。", facts: () => [["彼女を指す彼らの言葉", "“that stupid old thing”"]] },
  remark: { text: "彼女を排除する言葉と、彼女の毛皮をあざける直喩:“exactly like a fried whiting.”", facts: () => [] },
  room2: { text: "“like a cupboard” の彼女の部屋:老人たちがそこから来たように見えた場所を指す、彼女自身の言葉。", facts: () => [['she', "長いあいだ座っていた"]] },
  furbox: { text: "毛皮の出てきた箱。彼女は毛皮を “without looking” しまい、箱から泣き声を聞く。", facts: s => [['now', M.ringStep(M.U(s, 'ring')).step]] },
  passage2: { text: "“Miss Brill” の最後の段落、1行が1本のバー。印のついた行が根拠。", facts: () => M.CLAIM_EV.map(w => ['detail', `“${w}”`]) },
  essay: { text: "根拠と考察:選ばれ、説明されたそれぞれの細部。ルーブリックで最も配点の大きい観点。", facts: () => [['points', `${R[1].pts} of ${E.points}`]] },
  thesis: { text: "論旨:根拠が支える、擁護できる解釈。", facts: () => [['points', `${R[0].pts}`], ['here', "帰属への夢が壊れ、彼女は傷を隠す"]] },
  soph: { text: "洗練:持続する複雑さ。ここでは、彼女が他者を裁いたように自分も裁かれるというアイロニー。", facts: () => [['points', `${R[2].pts}`]] },
};
