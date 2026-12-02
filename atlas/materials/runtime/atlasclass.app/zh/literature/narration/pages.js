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
    kicker: "第 4 章", title: "叙述", sub: "叙述者、说话人、视角（point of view）与语气（tone）",
    body: `
      <p class="lede">Every story reaches you through someone. Who that someone is, where they stand and how they feel about what they tell decide what you see, what you never see, and how you are meant to take it.</p>
      <p>The figure shows the idea the whole chapter rests on. The pawns on the disc are the characters; the red pawn is the narrator. The red cone is the <b>point of view</b>: where the story is told from, and what can be seen from there. The glassy red shells are windows into minds: whose thoughts the narrator can report. Watch it move through the four positions a narrator can take: inside the story as a character (first person), outside as an observer who sees but cannot read minds, riding with one character, and above everything.</p>
      <p>The CED puts it in one sentence: a narrator’s or speaker’s perspective controls the details and emphases that affect how readers experience and interpret a text. This chapter takes that apart: who the teller is, what their point of view lets them know, the details, diction and syntax that show their attitude, which is <b>tone</b>, and whether you should believe them.</p>
      <p>On the multiple-choice section this is the heaviest skill: questions about the narrator or speaker are 21–26% of the score, more than any other category. The most common stem in the whole exam is a version of “The speaker’s attitude toward … is best described as.” Every prose and poetry essay also asks you to explain how a writer uses narration, so the sentences this chapter builds are sentences you will write.</p>`,
    cam: { target: [ST.cones, 2.6, 0], az: -14, el: 16, dist: 40 }, lit: 'narrator', look: {}, scene: 'cones',
    fig: "故事是从哪里讲的",
  },
  {
    kicker: "4.A", title: "叙述者不是作者", sub: "谁在讲故事，讲给谁听",
    body: `
      <p class="lede">A <b>narrator</b> is the voice that tells a story; a <b>speaker</b> is the voice of a poem. Neither is necessarily the author. The author makes the narrator, the way a playwright makes a character.</p>
      ${prose(M.POE)}
      <p>Poe was a writer and editor; the narrator of “The Tell-Tale Heart” is a man who has killed an old neighbor because of his “Evil Eye.” Poe built this voice so that it would give itself away: the narrator insists on his calm in a sentence full of dashes and exclamations. If you read the narrator as Poe, you miss the whole point.</p>
      <p>A narrator also sets up a relationship between the text and its reader. This one speaks to a “you” who already thinks he is mad: “why will you say that I am mad?” He is arguing a case, and you are cast as the doubter. In the figure, Poe (grey) writes the page and stays behind it; the words that travel come from the narrator (red) to the listener (blue).</p>
      <p><b>On the exam.</b> Stems ask “The narrator can best be described as,” “The narrator addresses,” or “The ‘you’ in line … most likely refers to.” Answer from the text, not from the author’s life. Trap answers treat the narrator’s claims as facts (“a calm man explaining his actions”).</p>
      <p><b>In an essay</b>, name the teller as a teller: “Poe’s narrator protests his sanity in a voice whose broken syntax argues the opposite,” never “Poe says he is not mad.”</p>`,
    cam: { target: [ST.voice, 2.2, 0], az: -10, el: 14, dist: 48 }, lit: 'teller', look: {}, scene: 'voice',
    fig: "作者、叙述者、听者",
  },
  {
    kicker: "4.A", title: "诗的说话人", sub: "诗人虚构的一个声音",
    body: `
      <p class="lede">一首诗里的“I”是<b>说话人（speaker）</b>，是诗人创造的一个声音，往往是诗人本人并不是的那种人。把它称作“the speaker”，能让你的解读保持诚实。</p>
      ${poem(M.HARDY_MAN)}
      <p>这首诗用了引号：有人在说话。Hardy 既是小说家也是诗人，他把这些话交给一个从战场回来的工人，讲他射杀的那位敌方士兵。大声读第三节，你会听到他在支吾：“because—/Because he was my foe,/Just so: my foe of course he was;/That’s clear enough; although.”重复和破折号，是一颗头脑不能让自己相信自己的理由。图中，阅读的目光每行占一拍，每遇一个破折号再加一拍；恰在那一节它慢了下来（蓝色）。</p>
      <p>有些说话人绝不可能是诗人本人。Dickinson 的说话人是在她自己死后说话：</p>
      ${poem(M.FLY)}
      <p><b>描述说话人</b>要用诗给你的东西：他们是谁（士兵、公爵、死者），在哪里（客栈、画廊、临终的床），对谁说话，想要什么。然后是他们的态度：Hardy 的说话人局促不安、困惑迷惘，“quaint and curious war is!”，并不骄傲。</p>
      <p><b>在考试中。</b>“The speaker is best described as”“The speaker’s repetition of ‘my foe’ in lines 10–11 suggests.”陷阱：一个照单全收地接受他所陈述的理由的选项（“confident that he acted rightly”）。</p>`,
    cam: { target: [ST.speaker, 3.4, 0], az: -8, el: 10, dist: 40 }, lit: 'speaker', look: {}, scene: 'speaker',
    fig: "诗人虚构的一个声音",
  },
  {
    kicker: "4.A", title: "视角（perspective）与 point of view", sub: "一个人如何看，以及故事是从哪里讲的",
    body: `
      <p class="lede">Two words the exam keeps apart. <b>Point of view</b> is the position from which a narrator relates events: first person, third person. <b>Perspective</b> is how a narrator, character or speaker sees their circumstances: their feelings, values and blind spots.</p>
      ${prose(M.EVELINE)}
      <p>The point of view is third person: “She sat at the window.” But the perspective is Eveline’s. The evening does not simply fall; it “invade[s]” the avenue, as if her small world were under siege. The smell is “dusty cretonne,” a detail only someone inside the room, inside her weariness, would notice. “She was tired” is her state, given from within. A third-person narrator here rides with one character and takes on her way of seeing.</p>
      <p>The figure holds that position: the narrator floats just behind one character (lit), its cone looking where she looks, with a window into her head and no one else’s.</p>
      <p><b>Why it matters.</b> Point of view is a fact you identify; perspective is what you interpret. Most exam questions are about perspective: “The details in lines 1–3 primarily convey Eveline’s,” “The word ‘invade’ suggests.” The trap answer confuses them, reading a third-person narrator as neutral just because it says “she.”</p>
      <p><b>In an essay:</b> “Although Joyce narrates in the third person, the diction of the opening (‘invade,’ ‘dusty cretonne’) belongs to Eveline, so the reader feels her home closing in before she says a word about leaving it.”</p>`,
    cam: { target: [ST.cones + 0.8, 2.2, 0.4], az: -24, el: 20, dist: 42 }, lit: 'minds', look: { lim: 1 }, scene: 'cones',
    fig: "一个敞开的头脑",
  },
  {
    kicker: "4.B", title: "第一人称：在故事之内", sub: "一个身在其中的叙述者能知道什么、不能知道什么",
    body: `
      <p class="lede">A <b>first-person narrator</b> is involved in the narrative: a character who says “I.” Their relationship to the events and the other characters shapes everything they report.</p>
      ${prose(M.BARTLEBY)}
      <p>Melville’s narrator, an elderly Wall Street lawyer, tells us the limit of his own point of view: “What my own astonished eyes saw of Bartleby, <i>that</i> is all I know of him.” He cannot enter Bartleby’s mind; he can only watch his clerk, guess, and be baffled. That limit is the story: Bartleby stays a mystery because the only person who could tell us about him does not understand him.</p>
      <p>And the narrator is a character with a stake. He is Bartleby’s employer; he worries about his reputation, his business and his conscience. When he tells us that “All who know me, consider me an eminently <i>safe</i> man,” notice how much of the story is about how he looks, and ask what his role makes him notice and excuse.</p>
      <p>In the figure the red narrator stands among the characters. Its cone points forward only; the characters outside it go grey, because a first-person narrator cannot report what it did not see. Only one mind is open: its own.</p>
      <p><b>On the exam:</b> “The narrator’s comment in the last sentence emphasizes,” “The narrator’s attitude toward Bartleby is one of.” Wrong answers give the narrator knowledge he lacks (“reveals Bartleby’s motives”).</p>`,
    cam: { target: [ST.cones, 1.4, 0.4], az: -30, el: 26, dist: 49 }, lit: 'cone', look: { fp: 1 }, scene: 'cones',
    fig: "在故事之内",
  },
  {
    kicker: "4.B", title: "第三人称：从观察者到无所不知", sub: "在故事之外，所能接触的多少不同",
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
    fig: "作为一个范围的知识",
  },
  {
    kicker: "4.A", title: "对你说话的叙述者", sub: "回忆事件，或在事件发生时讲述",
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
    fig: "对读者说话",
  },
  {
    kicker: "4.B", title: "叙述距离（Narrative distance）", sub: "叙述者站得离事件有多远",
    body: `
      <p class="lede"><b>Narrative distance</b> is how far the narrator is from the events or characters: in physical distance, in time, in relationship, or in emotional investment.</p>
      ${prose(M.GATSBY)}
      <p>Nick Carraway opens at a distance in time: “my younger and more vulnerable years,” advice he has been “turning over in my mind ever since.” He tells the story from after it ended, and from outside the wealth he describes. That distance lets him judge, and it also lets him claim to “reserve all judgements,” a claim the novel will test.</p>
      ${prose(M.ARABY)}
      <p>The man telling “Araby” is years older than the boy who lay on the parlour floor watching a girl’s door. The boy felt a summons; the man calls it “my foolish blood.” One adjective measures the distance between them.</p>
      <p>In the figure the slider pulls the narrator (red) away from the event and the younger self (blue). Close up, every small detail is there and no judgment; far away, the details thin and a judgment appears that only distance allows.</p>
      <p><b>Reading for distance:</b> tense (“I had been,” “ever since”), judgment words (“foolish,” “vain”), what is remembered vividly and what blurs. <b>On the exam:</b> “The phrase ‘my foolish blood’ primarily reveals” (the older narrator’s ironic view of his younger self). The trap: assigning the man’s judgment to the boy.</p>`,
    cam: { target: [ST.distance + 1.2, 1.4, 0.6], az: -4, el: 30, dist: 52 }, lit: 'teller2', look: {}, scene: 'distance',
    fig: "在时间上被拉开",
  },
  {
    kicker: "4.B", title: "意识流（Stream of consciousness）与自由间接体（free indirect style）", sub: "转入人物头脑的叙述",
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
    fig: "一路奔涌的思绪",
  },
  {
    kicker: "4.C", title: "语气（Tone）：讲述中的态度", sub: "让视角（perspective）听得见",
    body: `
      <p class="lede"><b>Tone</b> is the attitude of a narrator, character or speaker toward an idea, a character or a situation. It grows out of who they are: their background and perspective shape it.</p>
      ${prose(M.PRIDE)}
      <p>The first sentence sounds solemn: “a truth universally acknowledged,” the language of philosophy. Then the truth turns out to be gossip. It is not the rich man who is “in want of a wife”; it is the neighbours who want him for a daughter, and the second sentence says so by calling him “the rightful property” of their families. The gap between the grand claim and the small truth is <b>irony</b>, and the narrator’s attitude toward the families is amused, gently mocking.</p>
      <p>In the figure each marked word travels from the passage to the dial and moves the needle: solemn surface, then amusement, then irony. A tone is not a guess about mood; it is read off words like these.</p>
      <p>The tone a narrator takes shapes how readers judge the ideas connected to it: after this opening, no one in the book can talk about marriage and money without the reader smiling.</p>
      <p><b>On the exam</b>, the most common stem: “The narrator’s attitude toward … is best described as.” Two-word answers (“wry amusement,” “detached curiosity,” “bitter resentment”) must fit every marked word. Traps: an answer of the right kind but the wrong strength (“contempt” for gentle irony), the reverse (“sincere approval”), or the attitude of a character instead of the narrator. Tone words worth owning: wry, sardonic, earnest, reverent, detached, wistful, bitter, indignant, ambivalent, sympathetic, condescending.</p>`,
    cam: { target: [ST.dial + 0.3, 2.2, 0], az: -6, el: 10, dist: 44 }, lit: 'dial', look: {}, scene: 'dial',
    fig: "从词语中读出语气",
  },
  {
    kicker: "4.C", title: "用词（diction）：站队的词", sub: "形容词和副词带着一种看法",
    body: `
      <p class="lede">Descriptive words, adjectives and adverbs above all, do more than say what a thing is like. They convey the perspective of whoever chooses them.</p>
      ${prose(M.GILMAN)}
      ${prose(M.GILMAN_PLAIN)}
      <p>The two describe the same wall. The plain version reports a color. Gilman’s narrator, kept in an upstairs room by her physician husband as a rest cure, piles up judgments: the color is “repellant, almost revolting,” “smouldering,” “unclean,” “sickly.” “Smouldering” makes it alive and dangerous; “unclean” makes it a moral stain. The wallpaper has become the enemy, and her diction is the first sign of how her confinement is working on her mind.</p>
      <p>In the figure both walls are the same block. On the left the narrator’s words (red) stack up on it one by one; on the right two plain words (blue). The thing does not change; the perspective does.</p>
      <p><b>How to read diction:</b> mark the adjectives and adverbs; ask what each one adds besides description (a judgment? a fear?), then what they share. Here they share disgust and dread.</p>
      <p><b>On the exam:</b> “The words ‘smouldering’ and ‘unclean’ (line 1) chiefly convey the narrator’s,” or “In context, ‘lurid’ most nearly suggests.” <b>In an essay:</b> “Gilman’s narrator describes the paper in the diction of contamination, ‘unclean,’ ‘sickly,’ so that a room meant to cure her reads as the source of her illness.”</p>`,
    cam: { target: [ST.diction - 0.4, 2.2, 0], az: -8, el: 14, dist: 41 }, lit: 'gwall', look: {}, scene: 'diction',
    fig: "同一面墙，两种看法",
  },
  {
    kicker: "4.C", title: "倾斜的句法（syntax）", sub: "词序和句子形状如何传达语气",
    body: `
      <p class="lede">The arrangement of phrases and clauses in a sentence can emphasize details or ideas and convey a narrator’s or speaker’s tone.</p>
      ${prose(M.BLEAK)}
      <p>Dickens opens <i>Bleak House</i> with ${M.SENTENCES} sentences built of ${M.CLAUSES.length} clauses, and the word “fog” ${M.FOG_ALL} times; ${M.FOG_OPEN} of the clauses begin with it. Not one sentence has a main verb. “Fog everywhere.” is a fragment, and so is each sentence after it. The syntax does what the fog does: it spreads, clause after clause, and nothing in it acts. The repetition at the start of each clause (anaphora) makes the fog the subject of everything.</p>
      <p>Then a parenthesis: “a great (and dirty) city.” The aside is the narrator’s opinion slipped into a description, a sardonic aside that tells you this narrator is no neutral reporter of London.</p>
      <p>In the figure each row is a sentence and each block a clause, as long as its words; “fog” is the red cap that opens clause after clause, and the aside (blue) stands up out of its sentence.</p>
      <p><b>What to look for in syntax:</b> fragments and very short sentences (emphasis, shock); long accumulating sentences (abundance, breathlessness); a periodic sentence that saves its key word for the end; repetition and parallel structure; interruptions: dashes, parentheses, asides.</p>
      <p><b>On the exam:</b> “The repetition of ‘fog’ throughout the paragraph primarily serves to,” “The parenthetical ‘(and dirty)’ reveals the narrator’s.” Don’t just name the device: say what it emphasizes and what attitude it shows.</p>`,
    cam: { target: [ST.syntax - 2.4, 2.2, 0], az: -6, el: 10, dist: 26 }, lit: 'fog', look: {}, scene: 'syntax',
    fig: "一个分句接一个分句的雾",
  },
  {
    kicker: "4.C", title: "讲了什么，略去了什么", sub: "细节、强调与沉默",
    body: `
      <p class="lede">What a teller includes, and what they leave out, conveys their perspective. Their perspective decides which details appear and how many, and can reveal biases, motives and understandings.</p>
      ${poem(M.DUCHESS, 0, 13)}
      ${poem(M.DUCHESS, 42, 56)}
      <p>The Duke of Ferrara is showing a portrait of his late wife to the envoy of a count whose daughter he means to marry. Count his lines. He spends ${M.DUKE_LINES[1]} on ${dk('smiles').name}, the grievance he cannot let go: “She thanked men—good! but thanked / Somehow—I know not how—as if she ranked / My gift of a nine-hundred-years-old name / With anybody’s gift.” He spends ${M.DUKE_LINES[2]} line, three words of it, on what he did: “I gave commands; / Then all smiles stopped together.” He never says what the commands were.</p>
      <p>The silence is the most important thing in the poem, and the reader fills it. The proportions show the Duke’s perspective: pride and jealousy fill his speech; murder is a half-line. And he moves straight on to “the dowry” and a bronze sea-horse, as if a wife were another work in his collection.</p>
      <p>The figure lays the blocks beside the lines they span: the long block of smiles, the tiny red one of commands, and the ghost of what he leaves unsaid.</p>
      <p><b>On the exam:</b> “The Duke’s statement in lines 45–46 is best understood as,” “The details in lines 25–31 chiefly reveal.” <b>In an essay:</b> “Browning lets the Duke dwell for line after line on his wife’s smiles and pass over her death in three words, so that the poem’s proportion exposes what the Duke never admits.”</p>`,
    cam: { target: [ST.omit + 1.4, 4.6, 0], az: -6, el: 8, dist: 55 }, lit: 'topics', look: {}, scene: 'omit',
    fig: "他的诗行花在什么上",
  },
  {
    kicker: "4.D", title: "偏见与可靠性", sub: "什么时候不再相信叙述者",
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
    fig: "他说的，它显示的",
  },
  {
    kicker: "4.D", title: "不止一个讲述者", sub: "多重而相互矛盾的视角",
    body: `
      <p class="lede">Some narrators or speakers provide details others do not or cannot, and multiple tellers can contradict each other. Multiple, even contrasting, perspectives within one text add to its complexity.</p>
      ${poem(M.RUINED)}
      <p>Two women meet in Town. The friend from the country (${M.RUIN_COUNT.friend} lines) sees fine clothes, polished speech and soft hands, and envies them. ’Melia (${M.RUIN_COUNT.melia} lines) answers each time with the same word: she has been “ruined,” in Victorian terms a fallen woman, kept by men. Neither speaker is the poet, and neither has the whole truth. The friend misses what the finery costs; ’Melia’s cheerful refrains (“We never do work when we’re ruined”) are both a boast and a bitter joke on the society that calls her ruined and lets her live better than an honest farm girl.</p>
      <p>The poem’s irony lives in the meeting of the two perspectives. In the figure each line is marked by who speaks it, red for the friend, blue for ’Melia, and goes to its speaker in turn.</p>
      <p>In novels the same thing happens on a larger scale: <i>Wuthering Heights</i> reaches the reader through Lockwood, a visitor who misreads almost everything, and Nelly Dean, a servant with her own loyalties; <i>The Turn of the Screw</i> through the governess’s manuscript, which a frame narrator introduces.</p>
      <p><b>On the exam:</b> “The contrast between the two speakers primarily serves to,” “’Melia’s final reply (lines 23–24) suggests.” The trap answer takes one speaker’s view as the poem’s.</p>`,
    cam: { target: [ST.voices, 3.6, 0], az: -6, el: 10, dist: 48 }, lit: 'ruined', look: {}, scene: 'voices',
    fig: "两个说话人，一个词",
  },
  {
    kicker: "4.C", title: "一个会变化的叙述者", sub: "视角的转变、反讽与复杂性",
    body: `
      <p class="lede">A narrator or speaker may change over a text as a result of actions and interactions. Changes and inconsistencies in their perspective can create irony or deepen a text’s complexity.</p>
      <p>“Araby” is told by a man remembering a boy in love with a friend’s sister, who promises to bring her a gift from a bazaar. For most of the story the boy’s enchantment fills the telling: “my body was like a harp and her words and gestures were like fingers running upon the wires.” But the older narrator is there all along, calling it “my foolish blood.” That double perspective is the story’s irony: we hear the boy’s rapture and the man’s judgment of it at once.</p>
      <p>The boy arrives late, the bazaar is closing, a shop-girl flirts with two young men and barely serves him. And then he sees what the man has known all along:</p>
      ${prose(M.ARABY_END)}
      <p>In the figure (an illustration, not a measurement), the red curve is the boy’s enchantment as the story goes on; the blue line is the older narrator’s cooler view. The gap between them is the irony; at the last sentence the boy falls to meet the man. The change is the story’s ending.</p>
      <p><b>On the exam:</b> “The final sentence marks a shift from … to …,” “Compared with the narrator’s attitude in the opening paragraphs, his attitude at the end is.” Look for the turn (a “but,” a new tense, a new tone) and name both sides of it.</p>
      <p><b>In an essay</b>, a change in perspective is often the key to a defensible thesis about complexity: “Joyce lets an adult narrator retell his boyhood devotion in the language of romance, so that the final epiphany, ‘driven and derided by vanity,’ condemns the boy in the very terms the man has been using all along.”</p>`,
    cam: { target: [ST.shift - 0.8, 3.4, 0], az: -4, el: 6, dist: 35 }, lit: 'irony', look: {}, scene: 'shift',
    fig: "当时的男孩，现在的男人",
  },
];

export const PLATES = {
  stage: { text: "故事的世界：它的人物、地点和事件，由叙述者讲述。", facts: () => [['characters', `${M.CAST}`]] },
  cast: { text: "人物。读者遇到其中多少人、每个人多少，取决于 point of view。", facts: () => [['characters', `${M.CAST}`], ["第一个", "限知叙述者与之同行的那一个"]] },
  narrator: { text: "叙述者：讲述的声音。它可以是故事内的人物，也可以是外部观察者。", facts: s => { const m = M.MODES.find(x => x.key === M.CYCLE_ALL[Math.floor(M.U(s, 'cones') * 4) % 4]); return [['now', m.name], ['who', m.who]]; } },
  cone: { text: "Point of view：故事讲述所处的位置，因而也是从那里能看见什么。", facts: s => { const m = M.MODES.find(x => x.key === M.CYCLE_ALL[Math.floor(M.U(s, 'cones') * 4) % 4]); return [['sees', m.sees]]; } },
  minds: { text: "通向头脑的窗口：叙述者能直接报告谁的想法和感受。", facts: () => M.MODES.map(m => [m.name, m.knows]) },
  page: { text: "作者写下、叙述者说出的文本：“The Tell-Tale Heart”的第一段。", facts: () => [['published', '1843'], ["这里的行数", `${M.wrap(M.POE.paras).length}`]] },
  author: { text: "作者：Edgar Allan Poe。他创造了叙述者，并安排他的话，使它们出卖他。", facts: () => [['not', "叙述者"]] },
  teller: { text: "叙述者：一个杀了邻居却坚持自己神志清醒的男人。", facts: () => [['to', "一个认为他疯了的“you”"], ['claims', "“how calmly I can tell you”"]] },
  listener: { text: "听者：叙述者与之争辩的那个“you”。读者被安排成怀疑者。", facts: () => [["他的问题", "“why will you say that I am mad?”"]] },
  poem: { text: "“The Man He Killed”，Thomas Hardy 作：五节诗，由一名士兵用引号说出。", facts: () => [['lines', `${M.HARDY_MAN.lines.length}`], ['dashes', `${M.HARDY_MAN.lines.reduce((a, l) => a + M.dashes(l), 0)}`]] },
  speaker: { text: "说话人：一个“out of work”而入伍的工人，射杀了一个跟自己一样的人。", facts: () => [['attitude', "局促不安，困惑迷惘：“quaint and curious war is!”"]] },
  poet: { text: "诗人：Thomas Hardy，他把声音交给了一个并不是他自己的人。", facts: () => [['dated', '1902']] },
  eye: { text: "阅读的目光：每行一拍，每遇一个破折号再加一拍。说话人磕绊的地方，它变慢。", facts: s => { const a = M.manAt(M.U(s, 'speaker')); return [['line', `${a.i + 1}`], ['text', M.HARDY_MAN.lines[a.i]], ['beats', `${M.MAN_BEATS[a.i]}`]]; } },
  track: { text: "叙述距离：与事件之间物理上、时间上、关系上或情感上的距离。", facts: s => [['now', M.distName(M.distU(M.U(s, 'distance')))]] },
  event: { text: "事件，以及经历它的年轻时的自己。近看，每个细节都在；远看，只有它的轮廓和一个评判。", facts: s => [["显示的细节", `${Math.round(M.DETAILS * (1 - 0.85 * M.distU(M.U(s, 'distance'))))} of ${M.DETAILS}`]] },
  teller2: { text: "叙述者从一定距离外讲述事件：在事件发生时、不久之后，或多年以后。", facts: () => M.DIST.map(d => [d.name, d.ex]) },
  reader: { text: "被直接称呼的读者：“Reader, I married him.”", facts: () => [['source', M.JANE.src]] },
  clarissa: { text: "Clarissa Dalloway，叙述在六月的一个早晨跟随着她的头脑。", facts: () => [['novel', "Mrs. Dalloway (1925)"]] },
  stream: { text: "思绪之流：连续不断，按联想从现在移向记忆，再移回来。", facts: () => M.STREAM.map((p, i) => [`${i + 1}`, p.text]) },
  memories: { text: "思绪自己流向的记忆：十八岁时的 Bourton，Peter Walsh 的打趣。", facts: () => [["Peter", "“I prefer men to cauliflowers”"]] },
  tag: { text: "叙述者的标签“thought Clarissa Dalloway”：叙述者显露自己的唯一地方。", facts: () => [['also', "自由间接体（free indirect style）：叙述者的语法，人物的话语"]] },
  page2: { text: "Pride and Prejudice 的开头：两个句子，一个反讽的“truth”。", facts: () => [['published', '1813']] },
  dial: { text: "语气（Tone）：叙述者的态度，从标出的词中读出。", facts: s => [['now', M.dialName(M.dialAt(M.U(s, 'dial')))], ['scale', M.DIAL.join(' · ')]] },
  words: { text: "承载态度的词。每一个都推动指针。", facts: () => M.TONE_WORDS.map(t => [`“${t.word}”`, t.why]) },
  gwall: { text: "Gilman 的叙述者眼中的墙：每个形容词都添上一个评判。", facts: () => [['words', M.DICTION.gilman.join(', ')]] },
  pwall: { text: "同一面墙，平实的描述（为 Atlas 编写）。同样的东西，没有看法。", facts: () => [['words', M.DICTION.plain.join(', ')]] },
  sentences: { text: "Bleak House 的第一段：行是句子，方块是分句，大小按其词数。", facts: () => [['sentences', `${M.SENTENCES}`], ['clauses', `${M.CLAUSES.length}`], ["主要动词", 'none']] },
  fog: { text: "“Fog”位于一个又一个分句的开头：首语重复（anaphora），使雾成为一切的主语。", facts: () => [['“fog”', `${M.FOG_ALL} times`], ["以它开头的分句", `${M.FOG_OPEN}`]] },
  aside: { text: "“(and dirty)”：叙述者的意见被塞进描述之中，带着讥诮。", facts: () => [['in', "“a great (and dirty) city”"]] },
  duchess: { text: "“My Last Duchess”，Robert Browning 作：费拉拉公爵所说的戏剧独白（dramatic monologue）。", facts: () => [['lines', `${M.DUCHESS.lines.length}`], ['printed', '1842']] },
  topics: { text: "公爵的诗行花在什么上。比例就是视角。", facts: () => M.DUKE.map((d, i) => [d.name, `${M.DUKE_LINES[i]} lines`]) },
  unsaid: { text: "他略去的：那些命令是什么。三个词，其余由读者推断。", facts: () => [["第 45 行", "“This grew; I gave commands;”"], ["第 46 行", "“Then all smiles stopped together.”"]] },
  duke: { text: "公爵：为他的“nine-hundred-years-old name”而骄傲、嫉妒，并选择“never to stoop”。", facts: () => [['to', "一位伯爵的使者"], ['wants', "伯爵的女儿，以及她的嫁妆"]] },
  envoy: { text: "使者：沉默的听者。读者通过他听到公爵无意间透露的东西。", facts: () => [['says', "我们什么也听不到"]] },
  page3: { text: "“The Tell-Tale Heart”的第一段，其中激动的迹象在被数到时亮起。", facts: () => M.AGITATION.map(a => [a.name, `${a.n}`]) },
  scale: { text: "从平静到激动：叙述者说自己在哪里，而他的句子把他放在哪里。", facts: () => [["共有这些迹象", `${M.AGIT_N}`]] },
  claim: { text: "他说的：“how calmly I can tell you the whole story.”", facts: () => [['claims', "平静、神志清醒、明智"]] },
  shows: { text: "讲述所显示的：一颗陷入混乱的头脑的破折号、感叹号和问号。", facts: s => [['counted', `${M.agitIn(M.U(s, 'gap'))} of ${M.AGIT_N}`]] },
  gapblock: { text: "主张与证据之间的落差：叙述者在这里变得不可靠。", facts: () => [["据此推断", 'details included and omitted']] },
  ruined: { text: "“The Ruined Maid”，Thomas Hardy 作：一首对话诗，每一行按说话人标记。", facts: s => { const i = M.ruinAt(M.U(s, 'voices')); return [['line', `${i + 1}`], ['speaker', M.RUINED_WHO[i] === 'friend' ? "朋友" : '’Melia'], ['', M.RUINED.lines[i]]]; } },
  friend: { text: "从家乡来的朋友：她看到衣服、谈吐和柔软的手，并羡慕它们。", facts: () => [['lines', `${M.RUIN_COUNT.friend}`]] },
  melia: { text: "’Melia：“ruined”，按她自己反讽的说法，反而过得更好。", facts: () => [['lines', `${M.RUIN_COUNT.melia}`], ['refrain', "“said she”"]] },
  boy: { text: "当时的男孩：他对那个女孩和集市的迷恋，一如他经历时那样（示意）。", facts: () => [["在最高点", "“my body was like a harp”"]] },
  man: { text: "现在的男人：年长的叙述者，更冷静，称它为“my foolish blood”。", facts: () => [["在结尾", "“driven and derided by vanity”"]] },
  irony: { text: "反讽：男孩的感受与男人的认知之间的落差，在最后一句中合拢。", facts: s => { const x = M.shiftX(M.U(s, 'shift')); return [['gap', x > 0.98 ? 'closed' : 'open']]; } },
};
