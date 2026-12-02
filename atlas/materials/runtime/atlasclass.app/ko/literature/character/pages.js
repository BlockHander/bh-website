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
const rubric = `<table class="data"><tr><th>항목</th><th>점수</th><th>점수를 받는 요소</th></tr>${R.map(r => `<tr><td>${r.row}</td><td>${r.pts}</td><td>${r.what}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "1장", title: "성품", sub: "관점, 동기, 변화",
    body: `
      <p class="lede">인물은 말로 만들어진다. 한 인물에 대해 아는 모든 것은 묘사, 대화 한 줄, 또는 전해진 행동을 통해 들은 것이며, 누군가가 그것을 들려주기로 선택한 것이다.</p>
      <p>그림은 이를 축소해서 보여 준다. <i>A Christmas Carol</i>의 한 대목이 종이 한 장이고, 그 줄들이 막대이다. 표시된 줄들이 근거를 담고 있다. 서술자가 말하는 Scrooge의 모습, Scrooge가 하는 말, Scrooge가 하는 행동이다. 각 세부 내용은 말(pawn)에게로 가서 그를 채우고, 마지막에 그는 자신만의 시점, 곧 원뿔을 얻는다. 그가 자신의 세계를 바라보는 방식이다.</p>
      <p>AP English Literature는 이 big idea를 <b>Character</b>(인물)라고 부르며, 그 enduring understanding이 이 장의 계획이다. 문학 속 인물은 독자가 그 인물들이 대표하는 다양한 가치, 신념, 가정, 편견, 문화적 규범을 공부하고 탐구할 수 있게 해 준다. 이 장에서는 세부 내용이 인물을 어떻게 드러내는지, 관점이란 무엇이고 무엇이 그것을 만드는지, 화자가 어떻게 스스로를 드러내는지, 묘사가 세우는 기대, 비교, 동기, 변하는 인물과 변하지 않는 인물, 깨달음(epiphany), protagonist(주인공)와 antagonist(대립자)와 foil(대조 인물), 행동과 어긋나는 생각, 집단 안팎의 인물, 그리고 인물이 결말에 어떻게 답하는지를 읽는다. 마지막 페이지는 이 모든 것을 에세이로 바꾼다.</p>
      <p>시험에서 인물에 관한 문제는 객관식 ${E.mcq}문항(${E.mcqMin}분, 점수의 ${E.mcqWeight}%) 중 ${E.charLo}–${E.charHi}%를 차지한다. 인물은 또한 ${E.frq}개의 에세이(${E.frqMin}분 동안, 합쳐서 ${E.frqWeight}%) 중 하나인 Prose Fiction Analysis 문항의 주제이기도 하다. 여기 나오는 예시는 시험 지문처럼 단편 소설, 시, 희곡에서 가져왔다. 인물의 원형(archetype)을 말하라고 하지는 않는다. 세부 내용이 무엇을 보여 주고 왜 중요한지를 묻는다.</p>
    `,
    cam: { target: [ST.reveal + 0.2, 2.6, 0], az: -8, el: 10, dist: 54 }, lit: 'evidence', look: {}, scene: 'reveal',
    fig: "근거로 만들어진 인물",
  },
  {
    kicker: "1.A", title: "텍스트가 인물을 드러내는 방법", sub: "묘사, 대화, 행동, 그리고 그것을 제공하는 사람",
    body: `
      <p class="lede">Description, dialogue and behavior reveal characters to readers. Here are all three, from the first pages of <i>A Christmas Carol</i>.</p>
      ${prose([`Oh! But he was a tight-fisted hand at the grind-stone, Scrooge! a squeezing, wrenching, grasping, scraping, clutching, covetous, old sinner! Hard and sharp as flint, from which no steel had ever struck out generous fire; secret, and self-contained, and solitary as an oyster.`], "Charles Dickens, A Christmas Carol (1843), Stave One: 묘사")}
      ${prose([M.CAROL.dialogue], "같은 작품: 대화, 조카의 “A merry Christmas, uncle!”에 대한 답")}
      ${prose([M.CAROL.behavior], "같은 작품: 행동")}
      <ul>
        <li><b>Description</b> tells you directly. Five participles pile up (“squeezing, wrenching, grasping, scraping, clutching”), every one a hand closing on something.</li>
        <li><b>Dialogue</b> shows you. Two words answer a Christmas greeting, and they dismiss it.</li>
        <li><b>Behavior</b> lets you infer. No one calls him cruel to his clerk; he simply keeps the coal.</li>
      </ul>
      <p><b>Who describes</b> matters too: a description may come from a speaker, a narrator, other characters, or the character himself. Here the narrator judges openly (“old sinner!”). A character’s own description of himself, or another character’s description of him, has to be weighed: who is talking, and what do they want? Every detail tied to a character, even the coal, adds to your reading of him.</p>
      <p>On the exam the stems read “The description of Scrooge in lines 1–3 chiefly serves to,” or “Scrooge’s reply to his nephew primarily reveals.” The traps: an answer true of Scrooge but not of <i>these</i> lines, and an answer that turns a detail into a fact about the plot.</p>
      ${essay("Dickens는 먼저 Scrooge를 움켜쥐는 동사들의 쏟아짐으로 묘사하고, 이어 그가 두 단어로 그것을 확인하게 한다. 그래서 서기의 석탄 한 덩이가 나올 때쯤이면, 우리는 누가 말해 주지 않아도 그 잔인함을 읽어 낸다.")}`,
    cam: { target: [ST.reveal + 0.4, 2.8, 0], az: 6, el: 8, dist: 56 }, lit: 'passage', look: {}, scene: 'reveal',
    fig: "묘사, 대화, 행동",
  },
  {
    kicker: "1.A", title: "관점", sub: "인물이 자신의 처지를 이해하는 방식",
    body: `
      <p class="lede">Perspective is how narrators, characters or speakers understand their circumstances; it is informed by background, personality traits, biases and relationships.</p>
      ${prose([`… his friend Mr. Darcy soon drew the attention of the room by his fine, tall person, handsome features, noble mien, and the report, which was in general circulation within five minutes after his entrance, of his having ten thousand a year. The gentlemen pronounced him to be a fine figure of a man, the ladies declared he was much handsomer than Mr. Bingley, and he was looked at with great admiration for about half the evening, till his manners gave a disgust which turned the tide of his popularity; for he was discovered to be proud, to be above his company, and above being pleased …`], "Jane Austen, Pride and Prejudice (1813), Chapter 3")}
      <p>Read each view as the product of its viewer. The room admires Darcy as long as his money is the news, then turns on him. Mrs. Bennet’s dislike, Austen says, was “sharpened into particular resentment by his having slighted one of her daughters”: a relationship shapes the perspective. Elizabeth overhears him call her “tolerable: but not handsome enough to tempt <i>me</i>,” and is left “with no very cordial feelings towards him.” Darcy has a perspective too, and his remark shows it: his pride, his bad mood, his sense of rank.</p>
      <p>A perspective is both <b>shaped and revealed</b> by relationships, setting, events and ideas. Different perspectives reveal different information and lead to different readings; the figure shows four cones aimed at one man, each seeing something else. And a perspective may shift: many chapters later Elizabeth cries, “Till this moment, I never knew myself.”</p>
      <p>Exam stems: “The narrator’s description of the company’s opinion suggests,” or “Elizabeth’s view of Darcy is shaped chiefly by.” Distinguish the character’s perspective from the narrator’s: Austen’s narrator lets us see the room’s fickleness that the room cannot see.</p>
      ${essay("Austen은 한 저녁 사이에 모인 사람들 전체가 Darcy를 판단하게 하는데, “a fine figure of a man”에서 “the proudest, most disagreeable man in the world”로 뒤집히는 속도는 그들의 판단이 지위와 상처 입은 자존심에 얼마나 크게 좌우되는지를 드러낸다.")}`,
    cam: { target: [ST.cones + 0.4, 2.2, 0.4], az: -6, el: 16, dist: 54 }, lit: 'views', look: {}, scene: 'cones',
    fig: "Darcy를 보는 네 가지 방식",
  },
  {
    kicker: "1.A", title: "화자는 스스로를 드러낸다", sub: "단어 선택, 세부 내용, 생각의 형태",
    body: `
      <p class="lede">Characters reveal their perspectives and biases through the words they use, the details they give, the organization of their thinking, their decisions and their actions.</p>
      ${poem(["She had", "A heart—how shall I say?—too soon made glad,", "Too easily impressed; she liked whate’er", "She looked on, and her looks went everywhere."], "Robert Browning, “My Last Duchess” (1842), lines 21–24", 21)}
      ${poem(["… as if she ranked", "My gift of a nine-hundred-years-old name", "With anybody’s gift."], "같은 작품, 32–34행", 32)}
      ${poem(["Oh, sir, she smiled, no doubt,", "Whene’er I passed her; but who passed without", "Much the same smile? This grew; I gave commands;", "Then all smiles stopped together."], "같은 작품, 43–46행", 43)}
      <p>The Duke of Ferrara is showing a portrait of his late wife to the envoy of a Count whose daughter he means to marry. Everything he says about her comes back as a fact about him. “Too soon made glad” blames her for being happy; “her looks went everywhere” is jealousy; the “nine-hundred-years-old name” is the gift he thinks should outrank a bough of cherries. The <b>organization</b> of his thinking gives him away as well: he hesitates (“how shall I say?”), interrupts himself, then states the most terrible fact in a few flat words, “I gave commands; / Then all smiles stopped together,” and moves straight on to the dowry.</p>
      <p>Because a speaker is often the only source of the story, a reader’s understanding of any character in it depends on that speaker’s perspective. We never hear the Duchess. We see her only through a man who, it seems, had her killed, and what he resents in her (warmth, gratitude, delight) is exactly what makes her sympathetic to us.</p>
      <p>Exam stems: “The speaker’s attitude toward the Duchess is best described as,” “The parenthetical ‘how shall I say?’ suggests.” The trap is to take him at his word.</p>
      ${essay("공작은 자격 없는 아내를 묘사하려 하지만, 그의 더듬거리는 구문과 “a nine-hundred-years-old name”에 대한 자부심은 오히려 여럿 중 하나의 기쁨이 되는 것을 견디지 못한 남자를 묘사한다.")}`,
    cam: { target: [ST.speaker + 0.2, 2.8, 0], az: -10, el: 10, dist: 56 }, lit: 'words', look: {}, scene: 'speaker',
    fig: "그가 그녀에 대해 하는 말",
  },
  {
    kicker: "1.A", title: "충족되거나 깨지는 기대", sub: "묘사가 약속하는 것",
    body: `
      <p class="lede">The description of a character creates expectations for that character’s behavior; whether the character meets them shapes a reader’s interpretation.</p>
      ${poem(["Whenever Richard Cory went down town,", "We people on the pavement looked at him:", "He was a gentleman from sole to crown,", "Clean favored, and imperially slim.", "|And he was always quietly arrayed,", "And he was always human when he talked;", "But still he fluttered pulses when he said,", "“Good-morning,” and he glittered when he walked.", "|And he was rich,—yes, richer than a king,—", "And admirably schooled in every grace:", "In fine, we thought that he was everything", "To make us wish that we were in his place.", "|So on we worked, and waited for the light,", "And went without the meat, and cursed the bread;", "And Richard Cory, one calm summer night,", "Went home and put a bullet through his head."], "Edwin Arlington Robinson, “Richard Cory” (1897)")}
      <p>Fourteen lines build an expectation, block by block, as the figure stacks them: a gentleman, slim, gracious, rich, “everything.” The last line breaks it. The break sends you back to reread, and the rereading is the point: every detail came from “we people on the pavement,” who saw only his surface. The details associated with him are the town’s envy, not his life. The ending does not reveal a secret about Cory; it reveals what the town never knew.</p>
      <p>Expectations can also be met. When Scrooge, described as “solitary as an oyster,” refuses his nephew’s dinner, the description is confirmed, and the confirmation is what makes his later change a surprise.</p>
      <p>Exam stems: “The final two lines primarily serve to,” “The speaker’s use of ‘we’ emphasizes.” The trap answer reads the ending as the town’s judgment of Cory; it is a judgment of the town’s way of seeing.</p>
      ${essay("Robinson은 마을이 표면(“imperially slim,” “richer than a king”)만으로 Cory를 만들게 하여, 그의 자살이 숨은 절망이 아니라 그것을 상상하지 못한 마을 사람들의 실패를 고발하게 한다.")}`,
    cam: { target: [ST.pedestal - 0.4, 2.8, 0.4], az: -8, el: 18, dist: 52 }, lit: 'pedestal', look: {}, scene: 'pedestal',
    fig: "쌓였다가 깨지는 기대",
  },
  {
    kicker: "1.A", title: "비교", sub: "비교가 양쪽에 대해 말해 주는 것",
    body: `
      <p class="lede">When narrators, characters or speakers compare a character to something or someone else, they reveal their perspective on that character, and may reveal something innate about the character.</p>
      ${prose(["Hard and sharp as flint, from which no steel had ever struck out generous fire; secret, and self-contained, and solitary as an oyster."], "Charles Dickens, A Christmas Carol (1843), Stave One")}
      <p>Two comparisons, two kinds of trait. Flint gives <b>hard</b> and <b>sharp</b>. The oyster gives <b>secret</b>, <b>self-contained</b>, <b>solitary</b>. But each also carries more than the narrator states. Flint is the stone that makes fire when steel strikes it: “no steel had <i>ever</i>” struck generous fire from Scrooge, which leaves open that some steel could. An oyster is closed, not empty. The comparisons judge him, and they also hint at what the Spirits will find.</p>
      ${prose(["“It’s her fu-fur which is so funny,” giggled the girl. “It’s exactly like a fried whiting.”"], "Katherine Mansfield, “Miss Brill” (1920)")}
      <p>A comparison made by a character tells you about the one who makes it. The girl’s simile is cruel, and that is the point: it reveals her more than it reveals Miss Brill. When the Duke says his wife thanked men “as if she ranked / My gift of a nine-hundred-years-old name / With anybody’s gift,” the comparison is his, and it reveals his pride.</p>
      <p>Exam stems: “The comparison in line 4 suggests that,” “The simile ‘solitary as an oyster’ emphasizes.” Ask two questions of every comparison: what does it say about the character, and what does it say about the one comparing?</p>
      ${essay("Dickens는 Scrooge를 “hard and sharp as flint”라고 함으로써 그를 비난하는 동시에 은근히 그의 개심을 약속한다. 부싯돌은 불꽃을 일으키는 돌이기 때문이다.")}`,
    cam: { target: [ST.oyster, 2.2, 0], az: -4, el: 10, dist: 52 }, lit: 'traits', look: {}, scene: 'oyster',
    fig: "부싯돌과 굴",
  },
  {
    kicker: "1.A", title: "동기", sub: "행동과 무행동 읽기",
    body: `
      <p class="lede">Readers can infer a character’s motives from that character’s actions or inactions. Characters’ choices, in speech, action and inaction, reveal what they value.</p>
      ${poem(["Now might I do it pat, now he is praying.", "And now I’ll do’t. And so he goes to heaven;", "And so am I reveng’d. That would be scann’d:", "A villain kills my father, and for that", "I, his sole son, do this same villain send", "To heaven."], "William Shakespeare, Hamlet (c. 1600), 3막 3장")}
      ${poem(["Up, sword, and know thou a more horrid hent:", "When he is drunk asleep; or in his rage …"], "같다")}
      <p>Hamlet finds Claudius alone, kneeling, and does not kill him. He gives a motive: killed at prayer, Claudius would go to heaven, and Hamlet wants him damned. But inaction is evidence too, and readers have long asked whether the stated motive is the real one. Is it the cold logic of revenge, or another of the delays that fill the play, a conscience looking for a reason? The scene then gives the audience something Hamlet cannot know: Claudius rises and says, “My words fly up, my thoughts remain below.” He was not truly praying. The reason for waiting was false.</p>
      <p>A character’s significance often shows in their <b>agency</b>, what they choose to do or refuse to do, and in nuanced description. The figure lays out the two courses and lights the one he takes.</p>
      <p>Exam stems: “Hamlet’s decision not to act primarily reveals,” “Which of the following best describes Hamlet’s reasoning?” A strong answer separates the motive a character <i>states</i> from the motive his actions <i>suggest</i>, and lets the passage decide how far to trust him.</p>
      ${essay("Hamlet은 너무 정교해서 핑계처럼 들리는 이유로 무릎 꿇은 왕을 살려 두고, Claudius의 고백 “my thoughts remain below”는 그 이유를 극에서 가장 잔인한 아이러니로 바꾼다.")}`,
    cam: { target: [ST.motive - 0.8, 2.4, 0.6], az: -8, el: 12, dist: 56 }, lit: 'paths', look: {}, scene: 'motive',
    fig: "지금 행동할까, 기다릴까",
  },
  {
    kicker: "1.B", title: "동적 인물과 정적 인물", sub: "누가 변하고, 누가 그대로이며, 그것이 무엇을 뜻하는가",
    body: `
      <p class="lede">A dynamic character develops over the narrative and often makes choices that shape its climax or resolution. Some characters remain unchanged, or largely unaffected by events.</p>
      ${prose(["“I will honour Christmas in my heart, and try to keep it all the year.”"], "Charles Dickens, A Christmas Carol (1843), Stave Four")}
      ${prose(["Scrooge was better than his word. He did it all, and infinitely more; and to Tiny Tim, who did NOT die, he was a second father."], "같은 작품, Stave Five")}
      <p>The figure plots a reading of Scrooge’s generosity stave by stave (a reading, not a measurement). His line climbs; the change is the plot, and his choices make the ending: Tiny Tim lives because Scrooge acts. His nephew Fred is <b>static</b>: cheerful in Stave One (“A merry Christmas, uncle!”) and cheerful at the end. Static is not a flaw. Fred’s steadiness is the standard Scrooge finally meets.</p>
      <p>Change can be <b>external</b> (health, wealth, position) or <b>internal</b> (psychological, emotional), and one can lead to the other. Scrooge’s inner change shows in outer acts, and the book draws the line for us: the man who “kept the coal-box in his own room” now shouts “Make up the fires.”</p>
      <p><b>Minor characters</b> often stay unchanged because the narrative does not focus on them; they may exist to advance the plot or to interact with major characters. Readers’ interpretations often turn on whether a character changes, and on what that change, or its absence, means.</p>
      <p>Exam stems: “Over the course of the passage, the character’s attitude shifts from … to,” “The contrast between the character’s behavior at the beginning and at the end emphasizes.” Name both ends of a change and the cause.</p>
      ${essay("Fred는 결코 변하지 않으며, 그래서 중요하다. 변함없는 그의 환대는 Scrooge가 그것을 받아들이기까지 얼마나 멀리 와야 하는지를 재는 잣대이다.")}`,
    cam: { target: [ST.arc + 2.6, 2.8, 0], az: -4, el: 4, dist: 48 }, lit: 'scroogeArc', look: {}, scene: 'arc',
    fig: "한 선은 올라가고, 한 선은 수평이다",
  },
  {
    kicker: "1.B", title: "상황에서 오는 변화", sub: "바깥 사건, 안의 변화",
    body: `
      <p class="lede">Changes in a character’s circumstances may lead to changes in that character. Often the change emerges directly from a conflict of values in the narrative.</p>
      ${prose(["Now her bosom rose and fell tumultuously. She was beginning to recognize this thing that was approaching to possess her, and she was striving to beat it back with her will—as powerless as her two white slender hands would have been. When she abandoned herself a little whispered word escaped her slightly parted lips. She said it over and over under her breath: “free, free, free!”"], "Kate Chopin, “The Story of an Hour” (1894)")}
      <p>Louise Mallard is told that her husband has died in a railroad disaster. That is an <b>external</b> change: in one telegram, wife becomes widow. Alone at an open window, among “the new spring life,” she feels an <b>internal</b> one: “There would be no one to live for her during those coming years; she would live for herself.” The conflict of values is in the story’s own words: love against “this possession of self-assertion which she suddenly recognized as the strongest impulse of her being.”</p>
      <p>Then the outer change is undone. Brently Mallard walks in, never near the accident, and she dies. The doctors say “she had died of heart disease—of the joy that kills.” The reader knows better: the inner change could not survive the return of the old circumstance. The figure draws the circumstance as a translucent shell (wife, widow, wife) and the inner change as a red core that the shell’s return extinguishes.</p>
      <p>Exam stems: “The open window primarily serves to,” “The final sentence is ironic because.” Keep cause and effect in order: what changed outside, what changed inside, and which caused which.</p>
      ${essay("Chopin은 바깥의 변화가 Louise Mallard를 내면에서 자유롭게 하게 한 뒤 한 문장으로 그 변화를 되돌리고, 의사들의 진단 “the joy that kills”는 그녀 곁의 누구도 그녀가 무엇을 잃었는지 거의 상상하지 못함을 보여 준다.")}`,
    cam: { target: [ST.shell, 2.8, 0], az: -6, el: 10, dist: 50 }, lit: 'louise', look: {}, scene: 'shell',
    fig: "과부, 자유, 아내",
  },
  {
    kicker: "1.B", title: "Epiphany", sub: "갑작스러운 깨달음",
    body: `
      <p class="lede">Characters can change gradually, or suddenly, through a moment of realization, an <b>epiphany</b>. An epiphany lets a character see things in a new light and is often tied to a central conflict.</p>
      ${prose(["Gazing up into the darkness I saw myself as a creature driven and derided by vanity; and my eyes burned with anguish and anger."], "James Joyce, “Araby,” Dubliners (1914): 마지막 문장")}
      <p>The boy in “Araby” has made a quest of his crush. Her name is “like a summons to all my foolish blood”; carrying his aunt’s parcels through the market, “I imagined that I bore my chalice safely through a throng of foes.” He reaches the bazaar late, hears a shop girl’s small talk with two young men, and the hall goes dark: “the light was out.” Then the sentence above. The figure plots a reading of how bright the quest looks to him, rising through the story and dropping to the floor in one sentence. A gradual change (the faint line) would slope; an epiphany falls.</p>
      <p>An epiphany may affect the plot by causing a character to act on the sudden realization. Elizabeth Bennet’s (“Till this moment, I never knew myself”) changes how she treats Darcy and drives the rest of <i>Pride and Prejudice</i>. The boy’s comes on the last line, so its consequence is left to the reader.</p>
      <p>Exam stems: “The final paragraph marks a shift from … to,” “In context, ‘driven and derided by vanity’ suggests that the narrator.” Notice that an older narrator is looking back at a younger self: the realization is the boy’s, the words for it the man’s.</p>
      ${essay("Joyce는 소년의 심부름을 십자군 원정으로 만들어 “my chalice … through a throng of foes”라 하고, 그래서 어두운 홀 하나와 우연히 들은 몇 마디가 한 문장으로 그 모든 낭만을 무너뜨릴 수 있다.")}`,
    cam: { target: [ST.epiphany + 0.2, 3.0, 0], az: -4, el: 4, dist: 50 }, lit: 'quest', look: {}, scene: 'epiphany',
    fig: "탐색, 그리고 그것이 무너지는 순간",
  },
  {
    kicker: "1.C", title: "Protagonist와 antagonist", sub: "주인공에게 맞서는 사람 또는 무엇",
    body: `
      <p class="lede">The main character is the protagonist; the antagonist opposes the protagonist, and may be another character, the protagonist’s internal conflicts, a collective such as society, or nature. A group or force can function as a character.</p>
      ${prose(["No, she must keep silence! What is it that suddenly forbids her and makes her dumb? Has she been nine years growing and now, when the great world for the first time puts out a hand to her, must she thrust it aside for a bird’s sake?"], "Sarah Orne Jewett, “A White Heron” (1886)")}
      <p>Sylvia, a girl of nine living with her grandmother on a farm in the woods, meets a young hunter who collects birds, “stuffed and preserved, dozens and dozens of them,” and wants the white heron. “I would give ten dollars to anybody who could show it to me,” he says. She climbs a great pine at dawn, finds the nest, and then cannot tell him.</p>
      <p>Who is the antagonist? The hunter, as a character; also “the great world” he comes from, a collective with money and its own values; and, in the end, Sylvia herself, since the struggle is between her wish to please him and her loyalty to the heron. The figure turns each kind of opponent toward her in turn.</p>
      <p>Protagonists and antagonists may represent <b>contrasting values</b>, and conflict among characters often arises from their different value systems. The hunter is “most kind and sympathetic,” yet Sylvia “could not understand why he killed the very birds he seemed to like so much.” His values put a price on the heron; hers do not. The figure’s balance weighs “ten dollars” against the heron’s life.</p>
      <p>Exam stems: “The conflict in the passage is primarily between,” “The young man and Sylvia differ chiefly in.” A trap answer makes the hunter a villain; Jewett makes him likable, which is what makes Sylvia’s choice hard.</p>
      ${essay("Jewett는 사냥꾼을 친절하게 그려, Sylvia의 진짜 antagonist가 그녀 자신의 갈망이 되게 하고, 그녀의 침묵은 “the great world”와 그 ten dollars보다 왜가리의 생명을 택하는 선택이 된다.")}`,
    cam: { target: [ST.opponents, 2.4, 0], az: -6, el: 16, dist: 56 }, lit: 'sylvia', look: {}, scene: 'opponents',
    fig: "네 종류의 적대자",
  },
  {
    kicker: "1.C", title: "Foil", sub: "인물을 돋보이게 하는 대조",
    body: `
      <p class="lede">Foil characters (foils) illuminate, through contrast, the traits, attributes or values of another character.</p>
      ${poem(["How came he dead? I’ll not be juggled with.", "To hell, allegiance! Vows, to the blackest devil!", "Conscience and grace, to the profoundest pit!", "I dare damnation."], "William Shakespeare, Hamlet (c. 1600), 4막 5장: Laertes")}
      ${poem(["For by the image of my cause I see", "The portraiture of his."], "같은 작품, 5막 2장: Hamlet이 Laertes에 대해 한 말")}
      <p>Laertes and Hamlet share a situation: each has a father killed, each is sworn to revenge. They answer it in opposite ways. Laertes storms the palace and throws conscience “to the profoundest pit”; asked what he would do to show himself his father’s son, he says, “To cut his throat i’ th’ church.” Hamlet, with the King at prayer, put up his sword. Set side by side, Laertes’ speed makes Hamlet’s reflection visible, and Hamlet’s scruples make Laertes’ recklessness frightening. Hamlet himself names the likeness: “by the image of my cause I see / The portraiture of his.”</p>
      <p>A foil works through likeness first: the more two characters share, the more their difference shows. Austen’s narrator marks a foil outright at the Meryton assembly: Bingley “danced every dance … What a contrast between him and his friend!”</p>
      <p>Exam stems: “The contrast between Laertes and Hamlet primarily serves to,” “Bingley functions in the passage chiefly to.” A foil answer names a trait of the main character that the contrast brings out, not merely the difference itself.</p>
      ${essay("Shakespeare는 Laertes에게 Hamlet이 당한 부당함은 주되 그의 망설임은 주지 않으며, 그 대조는 Hamlet의 지연을 약점에서 양심에 더 가까운 것으로 바꿔 놓는다.")}`,
    cam: { target: [ST.foil, 2.6, 0], az: -6, el: 10, dist: 52 }, lit: 'mirror', look: {}, scene: 'foil',
    fig: "같은 원인, 두 가지 대응",
  },
  {
    kicker: "1.E", title: "생각과 행동의 어긋남", sub: "사적인 가치와 공언한 가치, 그리고 복합성",
    body: `
      <p class="lede">Inconsistencies between characters’ private thoughts and their actual behavior reveal tensions between private and professed values. A character’s competing, conflicting or inconsistent choices make a text complex.</p>
      ${prose(["She stood up in a sudden impulse of terror. Escape! She must escape! Frank would save her. He would give her life, perhaps love, too. But she wanted to live. Why should she be unhappy? She had a right to happiness."], "James Joyce, “Eveline,” Dubliners (1914)")}
      ${prose(["All the seas of the world tumbled about her heart. He was drawing her into them: he would drown her. She gripped with both hands at the iron railing."], "같은 작품, 부두에서")}
      <p>Eveline has promised to leave Dublin with Frank, a sailor, for Buenos Ayres. Her thoughts run one way: “Escape! She must escape!” Her body runs the other: at the boat, she grips the railing and does not move. Neither is false. Her mind has another promise in it too (she promised her dying mother to keep the home together), and the prayer that comes out of her is “to show her what was her duty.” The figure lets her thoughts float toward the ship while her hands stay on the iron.</p>
      <p>The final image is the complexity made visible: “She set her white face to him, passive, like a helpless animal. Her eyes gave him no sign of love or farewell or recognition.” Is it fear, duty, wisdom about Frank, or paralysis? The story will not choose, and an essay should not pretend it does.</p>
      <p>Exam stems: “The contrast between Eveline’s thoughts and her actions at the quay suggests,” “The simile ‘like a helpless animal’ emphasizes.” The trap is an answer that resolves the tension (“she realizes Frank is deceiving her”) when the passage keeps it open.</p>
      ${essay("Joyce는 Eveline에게 떠나야 할 모든 논거를 주고 나서 가려 하지 않는 몸을 준다. 그래서 이야기의 의미는 그녀가 스스로에게 하는 말과 그녀의 손이 하는 일 사이의 거리에 있다.")}`,
    cam: { target: [ST.torn + 0.2, 2.4, 0], az: -6, el: 10, dist: 52 }, lit: 'thoughts', look: {}, scene: 'torn',
    fig: "그녀의 생각은 떠나지만, 그녀는 남는다",
  },
  {
    kicker: "1.D", title: "인물과 집단", sub: "포함, 배제, 그리고 그것이 드러내는 것",
    body: `
      <p class="lede">To understand a character, examine how that character interacts with other characters, groups or forces. A character’s inclusion in a group, or exclusion from it, reveals the group’s attitude toward the character and possibly the character’s attitude toward the group.</p>
      ${prose(["They were all on the stage. They weren’t only the audience, not only looking on; they were acting. Even she had a part and came every Sunday. No doubt somebody would have noticed if she hadn’t been there; she was part of the performance after all."], "Katherine Mansfield, “Miss Brill” (1920)")}
      ${prose(["“But why? Because of that stupid old thing at the end there?” asked the boy. “Why does she come here at all—who wants her? Why doesn’t she keep her silly old mug at home?”"], "같다")}
      <p>Every Sunday Miss Brill sits in the public gardens, listens to the band, and watches the crowd. Earlier she has looked down on the old people on the benches: “odd, silent, nearly all old,” as if they had come “from dark little rooms or even—even cupboards!” Now she imagines herself inside the company, one actor among many. The young couple’s words put her out of it in one stroke.</p>
      <p>Both directions matter. The group’s attitude toward her is plain: “who wants her?” Her attitude toward the group is quieter and more revealing: she wanted to belong to people she had privately judged, and the couple’s word for her, “old,” is her word for them. The figure draws the company as a ring, puts her in it, and closes the ring when she leaves.</p>
      <p>Exam stems: “The boy’s question primarily serves to,” “Miss Brill’s view of the other people in the gardens suggests.” Keep apart what the group thinks of the character and what the character thinks of the group.</p>
      ${essay("Mansfield는 Miss Brill이 스스로를 일요일 군중 속에 써 넣게 한 뒤, 판결을 두 낯선 사람에게 넘긴다. 그들의 “who wants her?”는 그녀가 다른 모두에게 내렸던 판단을 되풀이한다.")}`,
    cam: { target: [ST.ring + 0.8, 2.0, 0.4], az: -4, el: 22, dist: 68 }, lit: 'company', look: {}, scene: 'ring',
    fig: "무리 안에 있다가, 밖으로",
  },
  {
    kicker: "1.E", title: "결말에 대한 반응", sub: "이야기가 끝날 때 인물이 하는 일",
    body: `
      <p class="lede">A character’s response to the resolution, in words or actions, reveals the character’s own values, and may be inconsistent with the character’s earlier behavior or perspective.</p>
      ${prose([M.BRILL_END], "Katherine Mansfield, “Miss Brill” (1920): 마지막 단락")}
      <p>Read the response against the established pattern. Miss Brill’s Sundays are a ritual: the honey-cake, the almond that makes “a great difference,” the kettle lit “in quite a dashing way.” Now she passes the baker’s by. The room she goes home to is “like a cupboard,” the very word she used for the old people she pitied. She puts away the fur “without looking.” She does not say that she is hurt; the crying she hears comes, she thinks, from the box.</p>
      <p>Inconsistencies and unexpected developments affect how readers interpret the character, other characters, the plot, its conflicts, the narrator’s perspective and the setting. Here the break in routine tells us more than any statement could. The displaced sound of crying reveals what she values (her dignity, the fiction that keeps her going) and that she will not, or cannot, face the hurt directly. The same holds for Louise Mallard and Scrooge: the last thing a character does is evidence.</p>
      <p>Exam stems: “The final sentence suggests that Miss Brill,” “The detail that she ‘passed the baker’s by’ primarily indicates.” Ask what changed from the established pattern and what that change reveals.</p>
      ${essay("Miss Brill은 자신의 굴욕을 결코 입에 올리지 않는다. 꿀 케이크를 건너뛰고, 모피를 “without looking” 치워 두고, 자신의 울음 대신 모피의 울음을 듣는다. 그 전치(displacement)가 이야기의 마지막이자 가장 날카로운 인물 묘사이다.")}`,
    cam: { target: [ST.ring + 1.0, 2.0, 0], az: 8, el: 14, dist: 68 }, lit: 'furbox', look: {}, scene: 'ring',
    fig: "모피 상자가 있는 집으로",
  },
  {
    kicker: "1.E", title: "인물에서 주장으로", sub: "독해를 에세이로 바꾸기",
    body: `
      <p class="lede">Prose Fiction Analysis 에세이는 흔히 작가가 인물, 관계, 또는 인물의 복합적인 관점을 어떻게 발전시키는지를 묻는다. 분석 채점 기준표로 채점되며 ${E.points}점이다.</p>
      ${rubric}
      <p>그림은 “Miss Brill”의 마지막 단락으로 답안을 쌓아 올린다. 네 가지 세부 내용이 <b>근거</b>(파란 블록)가 된다. “passed the baker’s by,” “like a cupboard,” “without looking,” “something crying.” 근거 자체는 점수가 아니며, 각 세부 내용의 기능을 설명하는 commentary가 점수를 만든다. 그 위에 <b>thesis</b>(빨강)가 놓이는데, 세부 내용이 무엇을 보여 주는지에 대해 누군가 반박할 수 있는 주장이다. 얇은 덮개는 <b>sophistication</b>이며, 여기서는 그녀가 남을 판단한 대로 판단받는다는 아이러니이다.</p>
      <ul>
        <li><b>점수를 받는 thesis</b>는 요약이 아니라 옹호할 수 있는 해석이다. “Mansfield uses Miss Brill’s broken routine to show a woman protecting her dignity by refusing to name her pain.” 이런 것은 아니다. “Miss Brill goes to the park and is insulted.”</li>
        <li><b>Commentary</b>는 각 세부 내용이 주장을 어떻게 세우는지 설명한다. “The room ‘like a cupboard’ returns her own phrase for the old people she pitied, so the insult she overheard has become her verdict on herself.”</li>
        <li><b>Sophistication</b>은 긴장과 복합성에서 나온다. 인물의 서로 경쟁하는 가치, 인물이 보지 못하는 아이러니, 저울질한 대안적 해석 등을 에세이 마지막 줄에 덧붙이는 것이 아니라 전체에 걸쳐 이어 간다.</li>
      </ul>
      <p>이 장의 모든 페이지에서 익힌 습관이 곧 방법이다. 세부 내용을 누가 제공하는지, 어떤 관점이 그것을 만드는지, 그것이 무엇을 약속하거나 깨는지, 비교가 양쪽에 대해 무엇을 말하는지, 행동이나 무행동이 무엇을 드러내는지, 끝에 이르러 무엇이 변하고 변하지 않는지를 묻는다. 각 답이 곧 commentary의 한 문장이다.</p>
    `,
    cam: { target: [ST.claim - 0.2, 2.4, 0], az: -6, el: 10, dist: 52 }, lit: 'thesis', look: {}, scene: 'claim',
    fig: "세부 내용에서 주장으로",
  },
];

const ev = s => M.revealU(M.U(s, 'reveal'));
export const PLATES = {
  passage: { text: "지문: A Christmas Carol 첫 페이지들에서 가져온 짧은 발췌 세 개, 한 줄에 막대 하나. 표시된 줄들이 근거를 담고 있다.", facts: () => [['lines', `${M.CAROL_LINES.filter(l => l.text).length}`], ['kinds', M.KINDS.join(', ')]] },
  scrooge: { text: "근거로 채워진 Scrooge: 독자는 지문이 제공하는 것만 안다.", facts: s => [["도착한 근거", `${ev(s).fly.filter(f => f > 0.98).length} of ${M.EVIDENCE.length}`]] },
  evidence: { text: "세 종류의 근거: 묘사(구), 대화(정육면체), 행동(원기둥). 각각 자신이 속한 줄에서 날아온다.", facts: () => M.EVIDENCE.map(e => [e.kind, `${e.words} → ${e.trait}`]) },
  view: { text: "그의 시점: 관점이란 인물이 자신의 처지를 이해하는 방식이며, 배경, 특성, 편견, 관계의 영향을 받는다.", facts: () => [] },
  assembly: { text: "Meryton의 무도회, 소설의 두 주인공이 만난 밤.", facts: () => [['source', "Pride and Prejudice, 3장"]] },
  darcy: { text: "Mr. Darcy: 외모와 “ten thousand a year”로 칭송받다가 태도 때문에 미움을 산다.", facts: () => [["그의 말", "“She is tolerable”"]] },
  room: { text: "방 안의 사람들: 한 저녁 안에 뒤집히는 집단적 관점.", facts: () => [['first', M.VIEWS[0].before], ['then', M.VIEWS[0].after]] },
  mrsb: { text: "Mrs. Bennet: Darcy가 자기 딸을 무시했기 때문에 일반적인 반감이 “sharpened into particular resentment”가 된다.", facts: () => [["영향을 준 것", "관계"]] },
  eliz: { text: "Elizabeth Bennet: 무시하는 말을 엿듣고 “with no very cordial feelings towards him” 남는다. 그녀의 관점은 바뀔 것이다.", facts: () => [['later', "“Till this moment, I never knew myself.”"]] },
  views: { text: "한 저녁에 대한 네 가지 관점: 각각 Darcy에 대한 서로 다른 정보와 보는 사람에 관한 무언가를 드러낸다.", facts: s => { const t = M.turn(s, 'cones', M.VIEWS.length), v = M.VIEWS[t.k]; return [['now', v.who], ['sees', v.before && t.u < 0.45 ? v.before : v.after], ["영향을 준 것", v.shaped]]; } },
  gallery: { text: "Ferrara 공작의 화랑. 극적 독백: 한 명의 화자, 말없는 청자, 그리고 엿듣는 독자.", facts: () => [['source', "Browning, “My Last Duchess” (1842)"]] },
  portrait: { text: "“Fra Pandolf”가 그린 지난 공작 부인의 초상: 시에서 그녀가 나타나는 유일한 방식.", facts: () => [["그녀가 말한다", 'never']] },
  curtain: { text: "초상화 위의 커튼: “none puts by / The curtain I have drawn for you, but I.” 그는 그녀를 누가 보는지를 통제하는데, 살아 있을 때 그녀를 통제했던 것과 같다.", facts: () => [["치는 사람", "공작 혼자"]] },
  duke: { text: "공작: 그가 아내에 대해 하는 모든 말이 그 자신의 질투, 자존심, 냉혹함을 드러낸다.", facts: () => M.SAYS.map(w => [w.said, w.shows]) },
  envoy: { text: "공작이 혼인하려는 딸의 아버지인 백작의 사절. 그는 말하지 않는다. 시의 위협은 그의 주인의 딸을 겨냥한다.", facts: () => [['business', "지참금"]] },
  words: { text: "그의 말: 공작 부인에 대한 말(파랑)이 공작에 대한 폭로(빨강)로 되돌아온다.", facts: s => { const t = M.turn(s, 'speaker', M.SAYS.length); return [["그가 말한다", M.SAYS[t.k].said], ["그것이 보여 준다", M.SAYS[t.k].shows]]; } },
  pavement: { text: "보도: 화자들이 서서 올려다보는 곳.", facts: () => [['speaker', "“We people on the pavement”"]] },
  town: { text: "마을: 시의 “we.” Cory에 관한 모든 세부 내용은 그들의 것이다.", facts: () => [['they', "일하고, 기다리고, 없이 지냈다"]] },
  pedestal: { text: "기대: 마을이 Cory를 묘사한 말로 한 행씩 쌓이고, 마지막 행에서 텅 빈 채 남겨진다.", facts: () => M.CORY.map((c, i) => [`block ${i + 1}`, c.words]) },
  cory: { text: "밖에서만 보이는 Richard Cory.", facts: () => [["마지막 행", "“Went home and put a bullet through his head.”"]] },
  gaze: { text: "마을의 시선: 시가 주는 유일한 관점은 그들의 관점이다.", facts: () => [] },
  cmpfloor: { text: "A Christmas Carol의 한 문장 속 두 가지 비교.", facts: () => M.COMPARE.map(c => [c.from, c.words]) },
  flint: { text: "부싯돌: 단단하고 날카로우며, 강철로 치면 불꽃을 내는 돌. 이 비교에는 Scrooge가 무엇이 될 수 있는지에 대한 암시가 담겨 있다.", facts: () => [['traits', M.COMPARE[0].traits.join(', ')]] },
  oyster: { text: "굴: 껍데기 속에 닫혀 있다. 닫혀 있다고 비어 있는 것은 아니다.", facts: () => [['traits', M.COMPARE[1].traits.join(', ')]] },
  scrooge2: { text: "비교 대상인 Scrooge: 이 비교들은 그에 대한 서술자의 관점이다.", facts: () => [] },
  traits: { text: "각 비교가 Scrooge에게 옮겨 주는 특성들.", facts: () => M.COMPARE.map(c => [c.from, c.traits.join(', ')]) },
  chapel: { text: "홀로 기도하는 왕: 극 중 Hamlet이 호위 없는 그를 죽일 수 있는 유일한 순간.", facts: () => [['scene', "3막 3장"]] },
  claudius: { text: "무릎 꿇은 Claudius. Hamlet이 떠난 뒤 그는 일어선다. “My words fly up, my thoughts remain below. / Words without thoughts never to heaven go.”", facts: () => [["정말 기도 중인가?", 'no']] },
  hamlet: { text: "Hamlet: 기회가 있으나 잡지 않는다. 그가 밝힌 동기와 독자가 추론하는 동기는 다를 수 있다.", facts: s => [['now', M.motiveStep(M.U(s, 'motive')) || '…']] },
  sword: { text: "칼: 들어 올렸다가(“And now I’ll do’t”) 내린다(“Up, sword”).", facts: () => [['used', "여기서는 아니다"]] },
  paths: { text: "두 갈래 길: 지금 행동하거나, 기다리거나. 무행동은 선택이며 동기의 근거이다.", facts: () => [['taken', 'wait'], ["밝힌 이유", "천국으로 보내지 않고 저주하기 위해"]] },
  scroogeArc: { text: "Scrooge: dynamic character(동적 인물). 높이는 stave마다 그의 너그러움에 대한 해석이며 그림을 위해 그린 것이다.", facts: s => { const x = M.arcX(M.U(s, 'arc')); return [['stave', `${Math.min(Math.floor(x), M.STAVES)}`], ['first', "“kept the coal-box”"], ['last', "“Make up the fires”"]]; } },
  fredArc: { text: "Fred: static character(정적 인물). 첫 대사부터 마지막 대사까지 명랑하다.", facts: () => [["첫 대사", "“A merry Christmas, uncle!”"]] },
  room3: { text: "Louise Mallard의 방. 열린 창과 그쪽을 향한 안락의자가 있다.", facts: () => [['outside', "나무들 “all aquiver with the new spring life”"]] },
  louise: { text: "Louise Mallard: 그녀가 안에서 느끼는 것, “would live for herself”인 자아.", facts: s => [['now', M.hourStep(M.U(s, 'shell')).step]] },
  circ: { text: "그녀의 상황, 바깥의 변화: 아내, 그다음 과부, 그리고 다시 아내.", facts: s => [['now', M.hourStep(M.U(s, 'shell')).outer || '—']] },
  spring: { text: "창을 통해: “the delicious breath of rain,” 참새들, “patches of blue sky.” 배경이 내적 변화를 안으로 실어 나른다.", facts: () => [] },
  news: { text: "소식: “killed” 명단의 맨 위에 오른 Brently Mallard의 이름.", facts: () => [["소식을 가져온 사람", "그녀의 언니 Josephine과 Richards"]] },
  brently: { text: "Brently Mallard는 “had been far from the scene of the accident, and did not even know there had been one.”", facts: () => [["결말", "“the joy that kills”"]] },
  quest: { text: "“Araby”에서 소년의 탐색: 그에게 얼마나 밝아 보이는지를 그림을 위해 그린 해석. 올라가다가 한 문장에서 떨어진다.", facts: s => { const t = M.arabyT(M.U(s, 'epiphany')); return [['now', t >= M.EPIPHANY_T ? "깨달음 이후" : 'before']]; } },
  gradual: { text: "대비를 위해: 점진적인 변화는 어떤 모양일까. Epiphany는 비탈이 아니라 낭떠러지이다.", facts: () => [] },
  lamp: { text: "홀의 불빛: “I heard a voice call from one end of the gallery that the light was out.”", facts: () => [['then', "깨달음"]] },
  woods: { text: "“A White Heron”의 숲: Sylvia의 집이자 왜가리의 집.", facts: () => [['source', "Jewett (1886)"]] },
  sylvia: { text: "Protagonist Sylvia: 아홉 살이며, 숲에서 자라고, 두 충성심 사이에 끼여 있다.", facts: () => [["그녀의 선택", 'silence']] },
  other: { text: "antagonist인 또 다른 인물: 친절하고 매력적인 젊은 사냥꾼이 왜가리를 자기 수집품으로 원한다.", facts: () => [["그가 제시하는 것", "“ten dollars”"]] },
  group: { text: "antagonist로서의 집단: 처음으로 그녀에게 손을 내미는 “the great world.”", facts: () => [['note', 'a group or force can function as a character']] },
  nature: { text: "antagonist로서의 자연: 폭풍, 바다, 추위. 이 이야기에서 자연은 Sylvia의 편이지만, 다른 곳에서는 적대자이다.", facts: () => [] },
  self: { text: "antagonist로서의 자기 자신: 내적 갈등. 그를 기쁘게 하고 싶은 Sylvia의 바람과 왜가리에 대한 충성심.", facts: () => [["그녀의 말", "“No, she must keep silence!”"]] },
  opposition: { text: "대립: 차례가 보여 주는 어떤 종류의 antagonist에게서든, protagonist를 밀어붙이는 힘.", facts: s => { const t = M.turn(s, 'opponents', M.OPPOSE.length); return [['now', M.OPPOSE[t.k].name], ['here', M.OPPOSE[t.k].ex]]; } },
  balance: { text: "균형 속의 그녀의 가치: 사냥꾼의 값과 왜가리의 생명. 인물 사이의 갈등은 서로 다른 가치 체계에서 생긴다.", facts: () => [['his', M.VALUES.hunter], ['hers', M.VALUES.sylvia]] },
  court2: { text: "Elsinore: 두 아들, 두 죽은 아버지, 하나의 극.", facts: () => [['source', "Hamlet (c. 1600)"]] },
  hamletF: { text: "Hamlet: foil이 밝혀 주는 인물. 그의 숙고는 Laertes의 신속함과 대조되어 드러난다.", facts: () => [["대응하는 방식", M.FOILS.hamlet.trait]] },
  laertes: { text: "foil인 Laertes: 같은 부당함, 망설임은 전혀 없다.", facts: () => [["대응하는 방식", M.FOILS.laertes.trait], ['says', M.FOILS.laertes.words]] },
  mirror: { text: "대조: 원인은 같고, 대응은 정반대이다. Hamlet: “by the image of my cause I see / The portraiture of his.”", facts: () => [['shared', M.SHARED.join('; ')]] },
  sharedc: { text: "둘의 공통점: foil은 차이가 드러나려면 먼저 닮음이 있어야 한다.", facts: () => M.SHARED.map(t => ['both', t]) },
  bars: { text: "각자 부당함에 대응하는 방식: 행동하는 신속함과 숙고를 막대로 그렸다. 측정이 아니라 해석이다.", facts: () => [["Laertes", M.FOILS.laertes.trait], ["Hamlet", M.FOILS.hamlet.trait]] },
  quay: { text: "Dublin의 North Wall 부두: “full of soldiers with brown baggages”인 역.", facts: () => [["행선지", "Buenos Ayres"]] },
  railing: { text: "쇠 난간: Frank의 손 대신 그녀가 붙잡고 있는 것.", facts: () => [["그녀의 행동", "“Her hands clutched the iron in frenzy.”"]] },
  ship: { text: "그녀 없이 출항하는 “with illumined portholes”의 배.", facts: () => [["뱃고동", "“long mournful”"]] },
  eveline: { text: "Eveline: 그녀가 하는 일과 그녀가 생각하는 것의 대비.", facts: s => [['now', M.tornU(M.U(s, 'torn')).grip > 0.5 ? "난간을 붙잡는다" : "탈출을 생각한다"]] },
  frank: { text: "선원 Frank는 Buenos Ayres에 “had a home waiting for her.”", facts: () => [["그가 말한다", '“Come!”']] },
  thoughts: { text: "그녀의 사적인 생각: 떠나야 한다는 논거. 생각은 배로 가고, 그녀는 가지 않는다.", facts: () => M.THOUGHTS.map(t => ["그녀가 생각한다", t]) },
  jardins: { text: "일요일의 Jardins Publiques: 악단, 벤치, 군중.", facts: () => [['source', "Mansfield, “Miss Brill” (1920)"]] },
  company: { text: "무리: Miss Brill이 자신이 속해 있다고 상상하는 집단. 그녀가 떠나면 그녀 없이 닫힌다.", facts: s => [['now', M.ringStep(M.U(s, 'ring')).step]] },
  brill: { text: "영어를 가르치고 병약한 이에게 신문을 읽어 주는 Miss Brill은 자신이 일요일 공연에서 “a part”를 맡고 있다고 믿는다.", facts: () => [["그녀가 판단한 사람들", "“odd, silent, nearly all old”"]] },
  couple: { text: "소년과 소녀: 그녀에게는 “the hero and heroine, of course.” 그들에게 그녀는 방해물이다.", facts: () => [["그들이 그녀를 부르는 말", "“that stupid old thing”"]] },
  remark: { text: "그녀를 배제하는 말과 그녀의 모피를 조롱하는 직유: “exactly like a fried whiting.”", facts: () => [] },
  room2: { text: "그녀의 방, “like a cupboard”: 그녀가 노인들이 온 곳이라고 여겼던 장소를 가리키던 그녀 자신의 말.", facts: () => [['she', "오랫동안 거기 앉아 있었다"]] },
  furbox: { text: "모피가 나온 상자. 그녀는 모피를 “without looking” 치워 두고, 상자에서 나는 울음소리를 듣는다.", facts: s => [['now', M.ringStep(M.U(s, 'ring')).step]] },
  passage2: { text: "“Miss Brill”의 마지막 단락, 한 줄에 막대 하나. 표시된 줄들이 근거이다.", facts: () => M.CLAIM_EV.map(w => ['detail', `“${w}”`]) },
  essay: { text: "근거와 commentary: 각 세부 내용을 고르고 설명한다. 채점 기준표에서 가장 큰 항목.", facts: () => [['points', `${R[1].pts} of ${E.points}`]] },
  thesis: { text: "Thesis: 근거가 뒷받침하는, 옹호할 수 있는 해석.", facts: () => [['points', `${R[0].pts}`], ['here', "소속에 대한 꿈이 깨지고, 그녀는 상처를 숨긴다"]] },
  soph: { text: "Sophistication: 이어지는 복합성. 여기서는 그녀가 남을 판단한 대로 판단받는다는 아이러니.", facts: () => [['points', `${R[2].pts}`]] },
};
