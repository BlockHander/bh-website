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
    kicker: "Chương 4", title: "Người kể chuyện", sub: "người kể chuyện, người nói, điểm nhìn và giọng điệu",
    body: `
      <p class="lede">Every story reaches you through someone. Who that someone is, where they stand and how they feel about what they tell decide what you see, what you never see, and how you are meant to take it.</p>
      <p>The figure shows the idea the whole chapter rests on. The pawns on the disc are the characters; the red pawn is the narrator. The red cone is the <b>point of view</b>: where the story is told from, and what can be seen from there. The glassy red shells are windows into minds: whose thoughts the narrator can report. Watch it move through the four positions a narrator can take: inside the story as a character (first person), outside as an observer who sees but cannot read minds, riding with one character, and above everything.</p>
      <p>The CED puts it in one sentence: a narrator’s or speaker’s perspective controls the details and emphases that affect how readers experience and interpret a text. This chapter takes that apart: who the teller is, what their point of view lets them know, the details, diction and syntax that show their attitude, which is <b>tone</b>, and whether you should believe them.</p>
      <p>On the multiple-choice section this is the heaviest skill: questions about the narrator or speaker are 21–26% of the score, more than any other category. The most common stem in the whole exam is a version of “The speaker’s attitude toward … is best described as.” Every prose and poetry essay also asks you to explain how a writer uses narration, so the sentences this chapter builds are sentences you will write.</p>`,
    cam: { target: [ST.cones, 2.6, 0], az: -14, el: 16, dist: 40 }, lit: 'narrator', look: {}, scene: 'cones',
    fig: "Câu chuyện được kể từ đâu",
  },
  {
    kicker: "4.A", title: "Người kể chuyện không phải là tác giả", sub: "ai kể câu chuyện, và kể cho ai",
    body: `
      <p class="lede">A <b>narrator</b> is the voice that tells a story; a <b>speaker</b> is the voice of a poem. Neither is necessarily the author. The author makes the narrator, the way a playwright makes a character.</p>
      ${prose(M.POE)}
      <p>Poe was a writer and editor; the narrator of “The Tell-Tale Heart” is a man who has killed an old neighbor because of his “Evil Eye.” Poe built this voice so that it would give itself away: the narrator insists on his calm in a sentence full of dashes and exclamations. If you read the narrator as Poe, you miss the whole point.</p>
      <p>A narrator also sets up a relationship between the text and its reader. This one speaks to a “you” who already thinks he is mad: “why will you say that I am mad?” He is arguing a case, and you are cast as the doubter. In the figure, Poe (grey) writes the page and stays behind it; the words that travel come from the narrator (red) to the listener (blue).</p>
      <p><b>On the exam.</b> Stems ask “The narrator can best be described as,” “The narrator addresses,” or “The ‘you’ in line … most likely refers to.” Answer from the text, not from the author’s life. Trap answers treat the narrator’s claims as facts (“a calm man explaining his actions”).</p>
      <p><b>In an essay</b>, name the teller as a teller: “Poe’s narrator protests his sanity in a voice whose broken syntax argues the opposite,” never “Poe says he is not mad.”</p>`,
    cam: { target: [ST.voice, 2.2, 0], az: -10, el: 14, dist: 48 }, lit: 'teller', look: {}, scene: 'voice',
    fig: "Tác giả, người kể chuyện, người nghe",
  },
  {
    kicker: "4.A", title: "Người nói của một bài thơ", sub: "một giọng mà nhà thơ bịa ra",
    body: `
<p class="lede">Chữ “I” của một bài thơ là một <b>người nói</b> (speaker), một giọng do nhà thơ tạo ra, thường là một người mà nhà thơ không phải. Gọi nó là “người nói” giữ cho cách đọc của bạn trung thực.</p>
${poem(M.HARDY_MAN)}
<p>Bài thơ nằm trong ngoặc kép: có ai đó đang nói. Hardy, một tiểu thuyết gia và nhà thơ, trao lời cho một người lao động từ chiến tranh trở về, kể về người lính địch mà anh đã bắn. Đọc to khổ thứ ba lên và bạn nghe anh ấp úng: “because—/Because he was my foe,/Just so: my foe of course he was;/That’s clear enough; although.” Sự lặp lại và các dấu gạch ngang là một tâm trí không tin nổi lý do của chính mình. Trong hình, con mắt đọc mất một nhịp mỗi dòng và thêm một nhịp ở mỗi dấu gạch ngang; nó chậm lại đúng ở khổ đó (xanh).</p>
<p>Có những người nói không thể là nhà thơ. Người nói của Dickinson nói sau cái chết của chính mình:</p>
${poem(M.FLY)}
<p><b>Mô tả người nói</b> bằng những gì bài thơ cho bạn: họ là ai (một người lính, một công tước, người đã chết), họ ở đâu (một quán trọ, một phòng tranh, một giường bệnh), họ nói với ai, và họ muốn gì. Rồi đến thái độ của họ: người nói của Hardy bất an và bối rối, “quaint and curious war is!”, không kiêu hãnh.</p>
<p><b>Trong kỳ thi.</b> “The speaker is best described as,” “The speaker’s repetition of ‘my foe’ in lines 10–11 suggests.” Cái bẫy: một đáp án nhận lý do được nêu theo nghĩa đen (“confident that he acted rightly”).</p>`,
    cam: { target: [ST.speaker, 3.4, 0], az: -8, el: 10, dist: 40 }, lit: 'speaker', look: {}, scene: 'speaker',
    fig: "Một giọng mà nhà thơ bịa ra",
  },
  {
    kicker: "4.A", title: "Góc nhìn và điểm nhìn", sub: "cách một người nhìn, và câu chuyện được kể từ đâu",
    body: `
      <p class="lede">Two words the exam keeps apart. <b>Point of view</b> is the position from which a narrator relates events: first person, third person. <b>Perspective</b> is how a narrator, character or speaker sees their circumstances: their feelings, values and blind spots.</p>
      ${prose(M.EVELINE)}
      <p>The point of view is third person: “She sat at the window.” But the perspective is Eveline’s. The evening does not simply fall; it “invade[s]” the avenue, as if her small world were under siege. The smell is “dusty cretonne,” a detail only someone inside the room, inside her weariness, would notice. “She was tired” is her state, given from within. A third-person narrator here rides with one character and takes on her way of seeing.</p>
      <p>The figure holds that position: the narrator floats just behind one character (lit), its cone looking where she looks, with a window into her head and no one else’s.</p>
      <p><b>Why it matters.</b> Point of view is a fact you identify; perspective is what you interpret. Most exam questions are about perspective: “The details in lines 1–3 primarily convey Eveline’s,” “The word ‘invade’ suggests.” The trap answer confuses them, reading a third-person narrator as neutral just because it says “she.”</p>
      <p><b>In an essay:</b> “Although Joyce narrates in the third person, the diction of the opening (‘invade,’ ‘dusty cretonne’) belongs to Eveline, so the reader feels her home closing in before she says a word about leaving it.”</p>`,
    cam: { target: [ST.cones + 0.8, 2.2, 0.4], az: -24, el: 20, dist: 42 }, lit: 'minds', look: { lim: 1 }, scene: 'cones',
    fig: "Một tâm trí mở",
  },
  {
    kicker: "4.B", title: "Ngôi thứ nhất: bên trong câu chuyện", sub: "người kể chuyện có tham gia biết được gì và không biết được gì",
    body: `
      <p class="lede">A <b>first-person narrator</b> is involved in the narrative: a character who says “I.” Their relationship to the events and the other characters shapes everything they report.</p>
      ${prose(M.BARTLEBY)}
      <p>Melville’s narrator, an elderly Wall Street lawyer, tells us the limit of his own point of view: “What my own astonished eyes saw of Bartleby, <i>that</i> is all I know of him.” He cannot enter Bartleby’s mind; he can only watch his clerk, guess, and be baffled. That limit is the story: Bartleby stays a mystery because the only person who could tell us about him does not understand him.</p>
      <p>And the narrator is a character with a stake. He is Bartleby’s employer; he worries about his reputation, his business and his conscience. When he tells us that “All who know me, consider me an eminently <i>safe</i> man,” notice how much of the story is about how he looks, and ask what his role makes him notice and excuse.</p>
      <p>In the figure the red narrator stands among the characters. Its cone points forward only; the characters outside it go grey, because a first-person narrator cannot report what it did not see. Only one mind is open: its own.</p>
      <p><b>On the exam:</b> “The narrator’s comment in the last sentence emphasizes,” “The narrator’s attitude toward Bartleby is one of.” Wrong answers give the narrator knowledge he lacks (“reveals Bartleby’s motives”).</p>`,
    cam: { target: [ST.cones, 1.4, 0.4], az: -30, el: 26, dist: 49 }, lit: 'cone', look: { fp: 1 }, scene: 'cones',
    fig: "Bên trong câu chuyện",
  },
  {
    kicker: "4.B", title: "Ngôi thứ ba: từ người quan sát đến toàn tri", sub: "bên ngoài câu chuyện, với quyền tiếp cận nhiều hay ít",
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
    fig: "Hiểu biết như một dải",
  },
  {
    kicker: "4.A", title: "Một người kể chuyện nói với bạn", sub: "nhớ lại sự kiện, hoặc kể chúng khi chúng xảy ra",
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
    fig: "Nói với người đọc",
  },
  {
    kicker: "4.B", title: "Khoảng cách trần thuật", sub: "người kể chuyện đứng xa các sự kiện đến đâu",
    body: `
      <p class="lede"><b>Narrative distance</b> is how far the narrator is from the events or characters: in physical distance, in time, in relationship, or in emotional investment.</p>
      ${prose(M.GATSBY)}
      <p>Nick Carraway opens at a distance in time: “my younger and more vulnerable years,” advice he has been “turning over in my mind ever since.” He tells the story from after it ended, and from outside the wealth he describes. That distance lets him judge, and it also lets him claim to “reserve all judgements,” a claim the novel will test.</p>
      ${prose(M.ARABY)}
      <p>The man telling “Araby” is years older than the boy who lay on the parlour floor watching a girl’s door. The boy felt a summons; the man calls it “my foolish blood.” One adjective measures the distance between them.</p>
      <p>In the figure the slider pulls the narrator (red) away from the event and the younger self (blue). Close up, every small detail is there and no judgment; far away, the details thin and a judgment appears that only distance allows.</p>
      <p><b>Reading for distance:</b> tense (“I had been,” “ever since”), judgment words (“foolish,” “vain”), what is remembered vividly and what blurs. <b>On the exam:</b> “The phrase ‘my foolish blood’ primarily reveals” (the older narrator’s ironic view of his younger self). The trap: assigning the man’s judgment to the boy.</p>`,
    cam: { target: [ST.distance + 1.2, 1.4, 0.6], az: -4, el: 30, dist: 52 }, lit: 'teller2', look: {}, scene: 'distance',
    fig: "Kéo ra xa theo thời gian",
  },
  {
    kicker: "4.B", title: "Dòng ý thức và lời nửa trực tiếp", sub: "lời kể đi vào tâm trí một nhân vật",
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
    fig: "Một dòng suy nghĩ cứ chạy tiếp",
  },
  {
    kicker: "4.C", title: "Giọng điệu: thái độ trong cách kể", sub: "góc nhìn, được nghe thấy",
    body: `
      <p class="lede"><b>Tone</b> is the attitude of a narrator, character or speaker toward an idea, a character or a situation. It grows out of who they are: their background and perspective shape it.</p>
      ${prose(M.PRIDE)}
      <p>The first sentence sounds solemn: “a truth universally acknowledged,” the language of philosophy. Then the truth turns out to be gossip. It is not the rich man who is “in want of a wife”; it is the neighbours who want him for a daughter, and the second sentence says so by calling him “the rightful property” of their families. The gap between the grand claim and the small truth is <b>irony</b>, and the narrator’s attitude toward the families is amused, gently mocking.</p>
      <p>In the figure each marked word travels from the passage to the dial and moves the needle: solemn surface, then amusement, then irony. A tone is not a guess about mood; it is read off words like these.</p>
      <p>The tone a narrator takes shapes how readers judge the ideas connected to it: after this opening, no one in the book can talk about marriage and money without the reader smiling.</p>
      <p><b>On the exam</b>, the most common stem: “The narrator’s attitude toward … is best described as.” Two-word answers (“wry amusement,” “detached curiosity,” “bitter resentment”) must fit every marked word. Traps: an answer of the right kind but the wrong strength (“contempt” for gentle irony), the reverse (“sincere approval”), or the attitude of a character instead of the narrator. Tone words worth owning: wry, sardonic, earnest, reverent, detached, wistful, bitter, indignant, ambivalent, sympathetic, condescending.</p>`,
    cam: { target: [ST.dial + 0.3, 2.2, 0], az: -6, el: 10, dist: 44 }, lit: 'dial', look: {}, scene: 'dial',
    fig: "Giọng điệu, đọc ra từ từ ngữ",
  },
  {
    kicker: "4.C", title: "Cách dùng từ: những từ đứng về một phía", sub: "tính từ và trạng từ mang một quan điểm",
    body: `
      <p class="lede">Descriptive words, adjectives and adverbs above all, do more than say what a thing is like. They convey the perspective of whoever chooses them.</p>
      ${prose(M.GILMAN)}
      ${prose(M.GILMAN_PLAIN)}
      <p>The two describe the same wall. The plain version reports a color. Gilman’s narrator, kept in an upstairs room by her physician husband as a rest cure, piles up judgments: the color is “repellant, almost revolting,” “smouldering,” “unclean,” “sickly.” “Smouldering” makes it alive and dangerous; “unclean” makes it a moral stain. The wallpaper has become the enemy, and her diction is the first sign of how her confinement is working on her mind.</p>
      <p>In the figure both walls are the same block. On the left the narrator’s words (red) stack up on it one by one; on the right two plain words (blue). The thing does not change; the perspective does.</p>
      <p><b>How to read diction:</b> mark the adjectives and adverbs; ask what each one adds besides description (a judgment? a fear?), then what they share. Here they share disgust and dread.</p>
      <p><b>On the exam:</b> “The words ‘smouldering’ and ‘unclean’ (line 1) chiefly convey the narrator’s,” or “In context, ‘lurid’ most nearly suggests.” <b>In an essay:</b> “Gilman’s narrator describes the paper in the diction of contamination, ‘unclean,’ ‘sickly,’ so that a room meant to cure her reads as the source of her illness.”</p>`,
    cam: { target: [ST.diction - 0.4, 2.2, 0], az: -8, el: 14, dist: 41 }, lit: 'gwall', look: {}, scene: 'diction',
    fig: "Cùng một bức tường, hai cách nhìn",
  },
  {
    kicker: "4.C", title: "Cú pháp nghiêng về một phía", sub: "trật tự từ và hình dạng câu truyền đạt giọng điệu",
    body: `
      <p class="lede">The arrangement of phrases and clauses in a sentence can emphasize details or ideas and convey a narrator’s or speaker’s tone.</p>
      ${prose(M.BLEAK)}
      <p>Dickens opens <i>Bleak House</i> with ${M.SENTENCES} sentences built of ${M.CLAUSES.length} clauses, and the word “fog” ${M.FOG_ALL} times; ${M.FOG_OPEN} of the clauses begin with it. Not one sentence has a main verb. “Fog everywhere.” is a fragment, and so is each sentence after it. The syntax does what the fog does: it spreads, clause after clause, and nothing in it acts. The repetition at the start of each clause (anaphora) makes the fog the subject of everything.</p>
      <p>Then a parenthesis: “a great (and dirty) city.” The aside is the narrator’s opinion slipped into a description, a sardonic aside that tells you this narrator is no neutral reporter of London.</p>
      <p>In the figure each row is a sentence and each block a clause, as long as its words; “fog” is the red cap that opens clause after clause, and the aside (blue) stands up out of its sentence.</p>
      <p><b>What to look for in syntax:</b> fragments and very short sentences (emphasis, shock); long accumulating sentences (abundance, breathlessness); a periodic sentence that saves its key word for the end; repetition and parallel structure; interruptions: dashes, parentheses, asides.</p>
      <p><b>On the exam:</b> “The repetition of ‘fog’ throughout the paragraph primarily serves to,” “The parenthetical ‘(and dirty)’ reveals the narrator’s.” Don’t just name the device: say what it emphasizes and what attitude it shows.</p>`,
    cam: { target: [ST.syntax - 2.4, 2.2, 0], az: -6, el: 10, dist: 26 }, lit: 'fog', look: {}, scene: 'syntax',
    fig: "Mệnh đề nối mệnh đề của sương mù",
  },
  {
    kicker: "4.C", title: "Điều được kể và điều bị bỏ qua", sub: "chi tiết, nhấn mạnh và sự im lặng",
    body: `
      <p class="lede">What a teller includes, and what they leave out, conveys their perspective. Their perspective decides which details appear and how many, and can reveal biases, motives and understandings.</p>
      ${poem(M.DUCHESS, 0, 13)}
      ${poem(M.DUCHESS, 42, 56)}
      <p>The Duke of Ferrara is showing a portrait of his late wife to the envoy of a count whose daughter he means to marry. Count his lines. He spends ${M.DUKE_LINES[1]} on ${dk('smiles').name}, the grievance he cannot let go: “She thanked men—good! but thanked / Somehow—I know not how—as if she ranked / My gift of a nine-hundred-years-old name / With anybody’s gift.” He spends ${M.DUKE_LINES[2]} line, three words of it, on what he did: “I gave commands; / Then all smiles stopped together.” He never says what the commands were.</p>
      <p>The silence is the most important thing in the poem, and the reader fills it. The proportions show the Duke’s perspective: pride and jealousy fill his speech; murder is a half-line. And he moves straight on to “the dowry” and a bronze sea-horse, as if a wife were another work in his collection.</p>
      <p>The figure lays the blocks beside the lines they span: the long block of smiles, the tiny red one of commands, and the ghost of what he leaves unsaid.</p>
      <p><b>On the exam:</b> “The Duke’s statement in lines 45–46 is best understood as,” “The details in lines 25–31 chiefly reveal.” <b>In an essay:</b> “Browning lets the Duke dwell for line after line on his wife’s smiles and pass over her death in three words, so that the poem’s proportion exposes what the Duke never admits.”</p>`,
    cam: { target: [ST.omit + 1.4, 4.6, 0], az: -6, el: 8, dist: 55 }, lit: 'topics', look: {}, scene: 'omit',
    fig: "Ông dành các dòng của mình cho điều gì",
  },
  {
    kicker: "4.D", title: "Thiên kiến và độ đáng tin", sub: "khi nào thôi tin người kể chuyện",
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
    fig: "Điều ông nói, điều nó cho thấy",
  },
  {
    kicker: "4.D", title: "Hơn một người kể", sub: "nhiều góc nhìn, kể cả mâu thuẫn nhau",
    body: `
      <p class="lede">Some narrators or speakers provide details others do not or cannot, and multiple tellers can contradict each other. Multiple, even contrasting, perspectives within one text add to its complexity.</p>
      ${poem(M.RUINED)}
      <p>Two women meet in Town. The friend from the country (${M.RUIN_COUNT.friend} lines) sees fine clothes, polished speech and soft hands, and envies them. ’Melia (${M.RUIN_COUNT.melia} lines) answers each time with the same word: she has been “ruined,” in Victorian terms a fallen woman, kept by men. Neither speaker is the poet, and neither has the whole truth. The friend misses what the finery costs; ’Melia’s cheerful refrains (“We never do work when we’re ruined”) are both a boast and a bitter joke on the society that calls her ruined and lets her live better than an honest farm girl.</p>
      <p>The poem’s irony lives in the meeting of the two perspectives. In the figure each line is marked by who speaks it, red for the friend, blue for ’Melia, and goes to its speaker in turn.</p>
      <p>In novels the same thing happens on a larger scale: <i>Wuthering Heights</i> reaches the reader through Lockwood, a visitor who misreads almost everything, and Nelly Dean, a servant with her own loyalties; <i>The Turn of the Screw</i> through the governess’s manuscript, which a frame narrator introduces.</p>
      <p><b>On the exam:</b> “The contrast between the two speakers primarily serves to,” “’Melia’s final reply (lines 23–24) suggests.” The trap answer takes one speaker’s view as the poem’s.</p>`,
    cam: { target: [ST.voices, 3.6, 0], az: -6, el: 10, dist: 48 }, lit: 'ruined', look: {}, scene: 'voices',
    fig: "Hai người nói, một từ",
  },
  {
    kicker: "4.C", title: "Một người kể chuyện thay đổi", sub: "những chuyển dịch góc nhìn, sự mỉa mai và độ phức tạp",
    body: `
      <p class="lede">A narrator or speaker may change over a text as a result of actions and interactions. Changes and inconsistencies in their perspective can create irony or deepen a text’s complexity.</p>
      <p>“Araby” is told by a man remembering a boy in love with a friend’s sister, who promises to bring her a gift from a bazaar. For most of the story the boy’s enchantment fills the telling: “my body was like a harp and her words and gestures were like fingers running upon the wires.” But the older narrator is there all along, calling it “my foolish blood.” That double perspective is the story’s irony: we hear the boy’s rapture and the man’s judgment of it at once.</p>
      <p>The boy arrives late, the bazaar is closing, a shop-girl flirts with two young men and barely serves him. And then he sees what the man has known all along:</p>
      ${prose(M.ARABY_END)}
      <p>In the figure (an illustration, not a measurement), the red curve is the boy’s enchantment as the story goes on; the blue line is the older narrator’s cooler view. The gap between them is the irony; at the last sentence the boy falls to meet the man. The change is the story’s ending.</p>
      <p><b>On the exam:</b> “The final sentence marks a shift from … to …,” “Compared with the narrator’s attitude in the opening paragraphs, his attitude at the end is.” Look for the turn (a “but,” a new tense, a new tone) and name both sides of it.</p>
      <p><b>In an essay</b>, a change in perspective is often the key to a defensible thesis about complexity: “Joyce lets an adult narrator retell his boyhood devotion in the language of romance, so that the final epiphany, ‘driven and derided by vanity,’ condemns the boy in the very terms the man has been using all along.”</p>`,
    cam: { target: [ST.shift - 0.8, 3.4, 0], az: -4, el: 6, dist: 35 }, lit: 'irony', look: {}, scene: 'shift',
    fig: "Cậu bé khi đó, người đàn ông bây giờ",
  },
];

export const PLATES = {
  stage: { text: "Thế giới của câu chuyện: con người, địa điểm và sự kiện mà người kể chuyện thuật lại.", facts: () => [['characters', `${M.CAST}`]] },
  cast: { text: "Các nhân vật. Người đọc gặp bao nhiêu nhân vật, và mỗi người nhiều hay ít, tùy thuộc vào điểm nhìn.", facts: () => [['characters', `${M.CAST}`], ["người đầu tiên", "người mà một người kể chuyện hạn chế đi cùng"]] },
  narrator: { text: "Người kể chuyện: giọng kể câu chuyện. Có thể là một nhân vật trong truyện hoặc một người quan sát bên ngoài.", facts: s => { const m = M.MODES.find(x => x.key === M.CYCLE_ALL[Math.floor(M.U(s, 'cones') * 4) % 4]); return [['now', m.name], ['who', m.who]]; } },
  cone: { text: "Điểm nhìn: vị trí mà từ đó câu chuyện được kể, và vì thế từ đó thấy được gì.", facts: s => { const m = M.MODES.find(x => x.key === M.CYCLE_ALL[Math.floor(M.U(s, 'cones') * 4) % 4]); return [['sees', m.sees]]; } },
  minds: { text: "Ô cửa vào tâm trí: người kể chuyện có thể trực tiếp thuật lại suy nghĩ và cảm xúc của ai.", facts: () => M.MODES.map(m => [m.name, m.knows]) },
  page: { text: "Văn bản tác giả viết và người kể chuyện nói: đoạn đầu của “The Tell-Tale Heart.”", facts: () => [['published', '1843'], ["dòng ở đây", `${M.wrap(M.POE.paras).length}`]] },
  author: { text: "Tác giả: Edgar Allan Poe. Ông tạo ra người kể chuyện và sắp xếp lời của anh ta để chúng phản bội anh ta.", facts: () => [['not', "người kể chuyện"]] },
  teller: { text: "Người kể chuyện: một người đàn ông đã giết người hàng xóm và khăng khăng mình tỉnh táo.", facts: () => [['to', "một “you” nghĩ ông ta điên"], ['claims', "“how calmly I can tell you”"]] },
  listener: { text: "Người nghe: “you” mà người kể chuyện tranh luận cùng. Người đọc bị đặt vào vai người nghi ngờ.", facts: () => [["câu hỏi của ông", "“why will you say that I am mad?”"]] },
  poem: { text: "“The Man He Killed,” của Thomas Hardy: năm khổ thơ do một người lính nói, đặt trong ngoặc kép.", facts: () => [['lines', `${M.HARDY_MAN.lines.length}`], ['dashes', `${M.HARDY_MAN.lines.reduce((a, l) => a + M.dashes(l), 0)}`]] },
  speaker: { text: "Người nói: một người lao động đã nhập ngũ, “out of work,” và bắn một người giống mình.", facts: () => [['attitude', "bất an, bối rối: “quaint and curious war is!”"]] },
  poet: { text: "Nhà thơ: Thomas Hardy, người trao giọng nói cho một người không phải ông.", facts: () => [['dated', '1902']] },
  eye: { text: "Con mắt đọc: một nhịp mỗi dòng, thêm một nhịp ở mỗi dấu gạch ngang. Nó chậm lại ở chỗ người nói vấp.", facts: s => { const a = M.manAt(M.U(s, 'speaker')); return [['line', `${a.i + 1}`], ['text', M.HARDY_MAN.lines[a.i]], ['beats', `${M.MAN_BEATS[a.i]}`]]; } },
  track: { text: "Khoảng cách trần thuật: khoảng cách về vật lý, thời gian, quan hệ hay cảm xúc so với các sự kiện.", facts: s => [['now', M.distName(M.distU(M.U(s, 'distance')))]] },
  event: { text: "Sự kiện, và bản thân thời trẻ đang sống trong đó. Ở gần, mọi chi tiết; ở xa, hình hài của nó và một phán xét.", facts: s => [["chi tiết được thể hiện", `${Math.round(M.DETAILS * (1 - 0.85 * M.distU(M.U(s, 'distance'))))} of ${M.DETAILS}`]] },
  teller2: { text: "Người kể chuyện, kể sự kiện từ một khoảng cách nào đó: khi nó xảy ra, ngay sau đó, hoặc nhiều năm sau.", facts: () => M.DIST.map(d => [d.name, d.ex]) },
  reader: { text: "Người đọc, được xưng hô trực tiếp: “Reader, I married him.”", facts: () => [['source', M.JANE.src]] },
  clarissa: { text: "Clarissa Dalloway, người mà lời kể theo dõi tâm trí suốt một buổi sáng tháng Sáu.", facts: () => [['novel', "Mrs. Dalloway (1925)"]] },
  stream: { text: "Dòng suy nghĩ: liên tục, di chuyển theo liên tưởng từ hiện tại về ký ức và trở lại.", facts: () => M.STREAM.map((p, i) => [`${i + 1}`, p.text]) },
  memories: { text: "Những ký ức mà dòng suy nghĩ tự chạy tới: Bourton năm mười tám tuổi, lời trêu của Peter Walsh.", facts: () => [["Peter", "“I prefer men to cauliflowers”"]] },
  tag: { text: "Nhãn của người kể chuyện, “thought Clarissa Dalloway”: nơi duy nhất người kể chuyện hiện ra.", facts: () => [['also', "lời nửa trực tiếp: ngữ pháp của người kể chuyện, lời của nhân vật"]] },
  page2: { text: "Phần mở đầu của Pride and Prejudice: hai câu, một “truth” mỉa mai.", facts: () => [['published', '1813']] },
  dial: { text: "Giọng điệu: thái độ của người kể chuyện, đọc ra từ các từ được đánh dấu.", facts: s => [['now', M.dialName(M.dialAt(M.U(s, 'dial')))], ['scale', M.DIAL.join(' · ')]] },
  words: { text: "Những từ mang thái độ. Mỗi từ đẩy kim đi.", facts: () => M.TONE_WORDS.map(t => [`“${t.word}”`, t.why]) },
  gwall: { text: "Bức tường như người kể chuyện của Gilman thấy: mỗi tính từ thêm một phán xét.", facts: () => [['words', M.DICTION.gilman.join(', ')]] },
  pwall: { text: "Cùng bức tường, được mô tả giản dị (do Atlas viết). Cùng một vật, không có quan điểm.", facts: () => [['words', M.DICTION.plain.join(', ')]] },
  sentences: { text: "Đoạn đầu của Bleak House: các hàng là câu, các khối là mệnh đề, lớn theo số từ.", facts: () => [['sentences', `${M.SENTENCES}`], ['clauses', `${M.CLAUSES.length}`], ["động từ chính", 'none']] },
  fog: { text: "“Fog” ở đầu hết mệnh đề này đến mệnh đề khác: điệp ngữ khiến sương mù là chủ ngữ của mọi thứ.", facts: () => [['“fog”', `${M.FOG_ALL} times`], ["mệnh đề mở đầu bằng nó", `${M.FOG_OPEN}`]] },
  aside: { text: "“(and dirty)”: ý kiến của người kể chuyện lồng vào phần miêu tả, giọng châm biếm.", facts: () => [['in', "“a great (and dirty) city”"]] },
  duchess: { text: "“My Last Duchess,” của Robert Browning: một độc thoại kịch do Công tước xứ Ferrara nói.", facts: () => [['lines', `${M.DUCHESS.lines.length}`], ['printed', '1842']] },
  topics: { text: "Công tước dành các dòng của mình cho điều gì. Tỷ lệ là góc nhìn.", facts: () => M.DUKE.map((d, i) => [d.name, `${M.DUKE_LINES[i]} lines`]) },
  unsaid: { text: "Điều ông bỏ qua: các mệnh lệnh là gì. Ba từ, và người đọc suy ra phần còn lại.", facts: () => [["dòng 45", "“This grew; I gave commands;”"], ["dòng 46", "“Then all smiles stopped together.”"]] },
  duke: { text: "Công tước: tự hào về “nine-hundred-years-old name,” ghen tuông, và chọn “never to stoop.”", facts: () => [['to', "sứ giả của một Bá tước"], ['wants', "con gái của Bá tước, và của hồi môn của cô"]] },
  envoy: { text: "Sứ giả: người nghe im lặng. Qua ông, người đọc nghe được điều Công tước tiết lộ mà không có ý.", facts: () => [['says', "không gì ta nghe thấy"]] },
  page3: { text: "Đoạn đầu của “The Tell-Tale Heart,” các dấu hiệu kích động được thắp sáng khi được đếm.", facts: () => M.AGITATION.map(a => [a.name, `${a.n}`]) },
  scale: { text: "Từ bình tĩnh đến kích động: nơi người kể chuyện nói mình đứng, và nơi câu chữ của anh đặt anh.", facts: () => [["dấu hiệu tổng cộng", `${M.AGIT_N}`]] },
  claim: { text: "Điều ông nói: “how calmly I can tell you the whole story.”", facts: () => [['claims', "bình tĩnh, tỉnh táo, khôn ngoan"]] },
  shows: { text: "Điều lời kể cho thấy: các dấu gạch ngang, chấm than và dấu hỏi của một tâm trí rối loạn.", facts: s => [['counted', `${M.agitIn(M.U(s, 'gap'))} of ${M.AGIT_N}`]] },
  gapblock: { text: "Khoảng cách giữa lời tuyên bố và bằng chứng: nơi người kể chuyện trở nên không đáng tin.", facts: () => [["suy ra từ", 'details included and omitted']] },
  ruined: { text: "“The Ruined Maid,” của Thomas Hardy: một bài thơ đối thoại, mỗi dòng được đánh dấu theo người nói.", facts: s => { const i = M.ruinAt(M.U(s, 'voices')); return [['line', `${i + 1}`], ['speaker', M.RUINED_WHO[i] === 'friend' ? "người bạn" : '’Melia'], ['', M.RUINED.lines[i]]]; } },
  friend: { text: "Người bạn từ quê: cô thấy quần áo, lời ăn tiếng nói và đôi tay mềm, và ghen tị.", facts: () => [['lines', `${M.RUIN_COUNT.friend}`]] },
  melia: { text: "’Melia: “ruined,” và nhờ thế khá giả hơn, theo lời kể mỉa mai của chính cô.", facts: () => [['lines', `${M.RUIN_COUNT.melia}`], ['refrain', "“said she”"]] },
  boy: { text: "Cậu bé khi đó: sự mê đắm cô gái và phiên chợ như cậu đã sống (một minh họa).", facts: () => [["ở đỉnh điểm", "“my body was like a harp”"]] },
  man: { text: "Người đàn ông bây giờ: người kể chuyện lớn tuổi, lạnh hơn, gọi nó là “my foolish blood.”", facts: () => [["ở cuối", "“driven and derided by vanity”"]] },
  irony: { text: "Sự mỉa mai: khoảng cách giữa cảm xúc của cậu bé và hiểu biết của người đàn ông, khép lại ở câu cuối.", facts: s => { const x = M.shiftX(M.U(s, 'shift')); return [['gap', x > 0.98 ? 'closed' : 'open']]; } },
};
