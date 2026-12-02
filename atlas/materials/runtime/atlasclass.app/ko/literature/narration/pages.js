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
    kicker: "4장", title: "서술", sub: "서술자, 화자, 시점, 어조",
    body: `
      <p class="lede">Every story reaches you through someone. Who that someone is, where they stand and how they feel about what they tell decide what you see, what you never see, and how you are meant to take it.</p>
      <p>The figure shows the idea the whole chapter rests on. The pawns on the disc are the characters; the red pawn is the narrator. The red cone is the <b>point of view</b>: where the story is told from, and what can be seen from there. The glassy red shells are windows into minds: whose thoughts the narrator can report. Watch it move through the four positions a narrator can take: inside the story as a character (first person), outside as an observer who sees but cannot read minds, riding with one character, and above everything.</p>
      <p>The CED puts it in one sentence: a narrator’s or speaker’s perspective controls the details and emphases that affect how readers experience and interpret a text. This chapter takes that apart: who the teller is, what their point of view lets them know, the details, diction and syntax that show their attitude, which is <b>tone</b>, and whether you should believe them.</p>
      <p>On the multiple-choice section this is the heaviest skill: questions about the narrator or speaker are 21–26% of the score, more than any other category. The most common stem in the whole exam is a version of “The speaker’s attitude toward … is best described as.” Every prose and poetry essay also asks you to explain how a writer uses narration, so the sentences this chapter builds are sentences you will write.</p>`,
    cam: { target: [ST.cones, 2.6, 0], az: -14, el: 16, dist: 40 }, lit: 'narrator', look: {}, scene: 'cones',
    fig: "이야기를 어디서 들려주는가",
  },
  {
    kicker: "4.A", title: "서술자는 작가가 아니다", sub: "누가 누구에게 이야기하는가",
    body: `
      <p class="lede">A <b>narrator</b> is the voice that tells a story; a <b>speaker</b> is the voice of a poem. Neither is necessarily the author. The author makes the narrator, the way a playwright makes a character.</p>
      ${prose(M.POE)}
      <p>Poe was a writer and editor; the narrator of “The Tell-Tale Heart” is a man who has killed an old neighbor because of his “Evil Eye.” Poe built this voice so that it would give itself away: the narrator insists on his calm in a sentence full of dashes and exclamations. If you read the narrator as Poe, you miss the whole point.</p>
      <p>A narrator also sets up a relationship between the text and its reader. This one speaks to a “you” who already thinks he is mad: “why will you say that I am mad?” He is arguing a case, and you are cast as the doubter. In the figure, Poe (grey) writes the page and stays behind it; the words that travel come from the narrator (red) to the listener (blue).</p>
      <p><b>On the exam.</b> Stems ask “The narrator can best be described as,” “The narrator addresses,” or “The ‘you’ in line … most likely refers to.” Answer from the text, not from the author’s life. Trap answers treat the narrator’s claims as facts (“a calm man explaining his actions”).</p>
      <p><b>In an essay</b>, name the teller as a teller: “Poe’s narrator protests his sanity in a voice whose broken syntax argues the opposite,” never “Poe says he is not mad.”</p>`,
    cam: { target: [ST.voice, 2.2, 0], az: -10, el: 14, dist: 48 }, lit: 'teller', look: {}, scene: 'voice',
    fig: "작가, 서술자, 청자",
  },
  {
    kicker: "4.A", title: "시의 화자", sub: "시인이 만들어 낸 목소리",
    body: `
      <p class="lede">시의 “I”는 <b>화자(speaker)</b>, 곧 시인이 만든 목소리이며 시인과 다른 사람인 경우가 많습니다. “화자”라고 부르면 읽기가 정직하게 유지됩니다.</p>
      ${poem(M.HARDY_MAN)}
      <p>이 시는 따옴표 안에 있습니다. 누군가가 말하고 있습니다. 소설가이자 시인인 Hardy는 전쟁에서 돌아온 노동자에게 말을 주어, 그가 쏜 적군 병사 이야기를 하게 합니다. 세 번째 연을 소리 내어 읽으면 그가 머뭇거리는 것이 들립니다. “because—/Because he was my foe,/Just so: my foe of course he was;/That’s clear enough; although.” 반복과 대시는 자기 이유를 스스로 믿지 못하는 마음입니다. 그림에서 읽는 눈은 한 행에 한 박자를 쉬고 대시마다 한 박자를 더 쉽니다. 바로 그 연에서 느려집니다(파란색).</p>
      <p>어떤 화자는 시인일 수가 없습니다. Dickinson의 화자는 자신이 죽은 뒤에 말합니다.</p>
      ${poem(M.FLY)}
      <p><b>화자를 묘사할 때는</b> 시가 주는 것을 사용하세요. 누구인지(군인, 공작, 죽은 이), 어디에 있는지(여관, 화랑, 임종의 자리), 누구에게 말하는지, 무엇을 원하는지. 그다음 태도입니다. Hardy의 화자는 “quaint and curious war is!”라며 불안해하고 당혹스러워하지, 자랑스러워하지 않습니다.</p>
      <p><b>시험에서.</b> “The speaker is best described as,” “The speaker’s repetition of ‘my foe’ in lines 10–11 suggests.” 함정은 내세운 이유를 액면 그대로 받아들이는 선택지입니다(“confident that he acted rightly”).</p>`,
    cam: { target: [ST.speaker, 3.4, 0], az: -8, el: 10, dist: 40 }, lit: 'speaker', look: {}, scene: 'speaker',
    fig: "시인이 만들어 낸 목소리",
  },
  {
    kicker: "4.A", title: "관점과 시점", sub: "누군가가 어떻게 보는가, 그리고 이야기를 어디서 들려주는가",
    body: `
      <p class="lede">Two words the exam keeps apart. <b>Point of view</b> is the position from which a narrator relates events: first person, third person. <b>Perspective</b> is how a narrator, character or speaker sees their circumstances: their feelings, values and blind spots.</p>
      ${prose(M.EVELINE)}
      <p>The point of view is third person: “She sat at the window.” But the perspective is Eveline’s. The evening does not simply fall; it “invade[s]” the avenue, as if her small world were under siege. The smell is “dusty cretonne,” a detail only someone inside the room, inside her weariness, would notice. “She was tired” is her state, given from within. A third-person narrator here rides with one character and takes on her way of seeing.</p>
      <p>The figure holds that position: the narrator floats just behind one character (lit), its cone looking where she looks, with a window into her head and no one else’s.</p>
      <p><b>Why it matters.</b> Point of view is a fact you identify; perspective is what you interpret. Most exam questions are about perspective: “The details in lines 1–3 primarily convey Eveline’s,” “The word ‘invade’ suggests.” The trap answer confuses them, reading a third-person narrator as neutral just because it says “she.”</p>
      <p><b>In an essay:</b> “Although Joyce narrates in the third person, the diction of the opening (‘invade,’ ‘dusty cretonne’) belongs to Eveline, so the reader feels her home closing in before she says a word about leaving it.”</p>`,
    cam: { target: [ST.cones + 0.8, 2.2, 0.4], az: -24, el: 20, dist: 42 }, lit: 'minds', look: { lim: 1 }, scene: 'cones',
    fig: "하나의 마음만 열려 있음",
  },
  {
    kicker: "4.B", title: "1인칭: 이야기 안에서", sub: "이야기에 관여한 서술자가 알 수 있는 것과 알 수 없는 것",
    body: `
      <p class="lede">A <b>first-person narrator</b> is involved in the narrative: a character who says “I.” Their relationship to the events and the other characters shapes everything they report.</p>
      ${prose(M.BARTLEBY)}
      <p>Melville’s narrator, an elderly Wall Street lawyer, tells us the limit of his own point of view: “What my own astonished eyes saw of Bartleby, <i>that</i> is all I know of him.” He cannot enter Bartleby’s mind; he can only watch his clerk, guess, and be baffled. That limit is the story: Bartleby stays a mystery because the only person who could tell us about him does not understand him.</p>
      <p>And the narrator is a character with a stake. He is Bartleby’s employer; he worries about his reputation, his business and his conscience. When he tells us that “All who know me, consider me an eminently <i>safe</i> man,” notice how much of the story is about how he looks, and ask what his role makes him notice and excuse.</p>
      <p>In the figure the red narrator stands among the characters. Its cone points forward only; the characters outside it go grey, because a first-person narrator cannot report what it did not see. Only one mind is open: its own.</p>
      <p><b>On the exam:</b> “The narrator’s comment in the last sentence emphasizes,” “The narrator’s attitude toward Bartleby is one of.” Wrong answers give the narrator knowledge he lacks (“reveals Bartleby’s motives”).</p>`,
    cam: { target: [ST.cones, 1.4, 0.4], az: -30, el: 26, dist: 49 }, lit: 'cone', look: { fp: 1 }, scene: 'cones',
    fig: "이야기 안에서",
  },
  {
    kicker: "4.B", title: "3인칭: 관찰자에서 전지적 시점까지", sub: "이야기 바깥에서, 접근할 수 있는 정도가 다름",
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
    fig: "범위로서의 지식",
  },
  {
    kicker: "4.A", title: "여러분에게 말하는 서술자", sub: "사건을 회상하거나, 일어나는 대로 이야기함",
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
    fig: "독자에게 말함",
  },
  {
    kicker: "4.B", title: "서사적 거리", sub: "서술자가 사건에서 얼마나 떨어져 서 있는가",
    body: `
      <p class="lede"><b>Narrative distance</b> is how far the narrator is from the events or characters: in physical distance, in time, in relationship, or in emotional investment.</p>
      ${prose(M.GATSBY)}
      <p>Nick Carraway opens at a distance in time: “my younger and more vulnerable years,” advice he has been “turning over in my mind ever since.” He tells the story from after it ended, and from outside the wealth he describes. That distance lets him judge, and it also lets him claim to “reserve all judgements,” a claim the novel will test.</p>
      ${prose(M.ARABY)}
      <p>The man telling “Araby” is years older than the boy who lay on the parlour floor watching a girl’s door. The boy felt a summons; the man calls it “my foolish blood.” One adjective measures the distance between them.</p>
      <p>In the figure the slider pulls the narrator (red) away from the event and the younger self (blue). Close up, every small detail is there and no judgment; far away, the details thin and a judgment appears that only distance allows.</p>
      <p><b>Reading for distance:</b> tense (“I had been,” “ever since”), judgment words (“foolish,” “vain”), what is remembered vividly and what blurs. <b>On the exam:</b> “The phrase ‘my foolish blood’ primarily reveals” (the older narrator’s ironic view of his younger self). The trap: assigning the man’s judgment to the boy.</p>`,
    cam: { target: [ST.distance + 1.2, 1.4, 0.6], az: -4, el: 30, dist: 52 }, lit: 'teller2', look: {}, scene: 'distance',
    fig: "시간상 멀어짐",
  },
  {
    kicker: "4.B", title: "의식의 흐름과 자유 간접 화법", sub: "인물의 마음속으로 들어가는 서술",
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
    fig: "계속 흐르는 생각",
  },
  {
    kicker: "4.C", title: "어조: 말하는 방식에 담긴 태도", sub: "들리게 만든 관점",
    body: `
      <p class="lede"><b>Tone</b> is the attitude of a narrator, character or speaker toward an idea, a character or a situation. It grows out of who they are: their background and perspective shape it.</p>
      ${prose(M.PRIDE)}
      <p>The first sentence sounds solemn: “a truth universally acknowledged,” the language of philosophy. Then the truth turns out to be gossip. It is not the rich man who is “in want of a wife”; it is the neighbours who want him for a daughter, and the second sentence says so by calling him “the rightful property” of their families. The gap between the grand claim and the small truth is <b>irony</b>, and the narrator’s attitude toward the families is amused, gently mocking.</p>
      <p>In the figure each marked word travels from the passage to the dial and moves the needle: solemn surface, then amusement, then irony. A tone is not a guess about mood; it is read off words like these.</p>
      <p>The tone a narrator takes shapes how readers judge the ideas connected to it: after this opening, no one in the book can talk about marriage and money without the reader smiling.</p>
      <p><b>On the exam</b>, the most common stem: “The narrator’s attitude toward … is best described as.” Two-word answers (“wry amusement,” “detached curiosity,” “bitter resentment”) must fit every marked word. Traps: an answer of the right kind but the wrong strength (“contempt” for gentle irony), the reverse (“sincere approval”), or the attitude of a character instead of the narrator. Tone words worth owning: wry, sardonic, earnest, reverent, detached, wistful, bitter, indignant, ambivalent, sympathetic, condescending.</p>`,
    cam: { target: [ST.dial + 0.3, 2.2, 0], az: -6, el: 10, dist: 44 }, lit: 'dial', look: {}, scene: 'dial',
    fig: "단어에서 읽어 내는 어조",
  },
  {
    kicker: "4.C", title: "어휘: 편을 드는 단어", sub: "형용사와 부사가 관점을 실어 나름",
    body: `
      <p class="lede">Descriptive words, adjectives and adverbs above all, do more than say what a thing is like. They convey the perspective of whoever chooses them.</p>
      ${prose(M.GILMAN)}
      ${prose(M.GILMAN_PLAIN)}
      <p>The two describe the same wall. The plain version reports a color. Gilman’s narrator, kept in an upstairs room by her physician husband as a rest cure, piles up judgments: the color is “repellant, almost revolting,” “smouldering,” “unclean,” “sickly.” “Smouldering” makes it alive and dangerous; “unclean” makes it a moral stain. The wallpaper has become the enemy, and her diction is the first sign of how her confinement is working on her mind.</p>
      <p>In the figure both walls are the same block. On the left the narrator’s words (red) stack up on it one by one; on the right two plain words (blue). The thing does not change; the perspective does.</p>
      <p><b>How to read diction:</b> mark the adjectives and adverbs; ask what each one adds besides description (a judgment? a fear?), then what they share. Here they share disgust and dread.</p>
      <p><b>On the exam:</b> “The words ‘smouldering’ and ‘unclean’ (line 1) chiefly convey the narrator’s,” or “In context, ‘lurid’ most nearly suggests.” <b>In an essay:</b> “Gilman’s narrator describes the paper in the diction of contamination, ‘unclean,’ ‘sickly,’ so that a room meant to cure her reads as the source of her illness.”</p>`,
    cam: { target: [ST.diction - 0.4, 2.2, 0], az: -8, el: 14, dist: 41 }, lit: 'gwall', look: {}, scene: 'diction',
    fig: "같은 벽, 두 가지 시선",
  },
  {
    kicker: "4.C", title: "기울어지는 구문", sub: "어순과 문장 모양이 어조를 전하는 방식",
    body: `
      <p class="lede">The arrangement of phrases and clauses in a sentence can emphasize details or ideas and convey a narrator’s or speaker’s tone.</p>
      ${prose(M.BLEAK)}
      <p>Dickens opens <i>Bleak House</i> with ${M.SENTENCES} sentences built of ${M.CLAUSES.length} clauses, and the word “fog” ${M.FOG_ALL} times; ${M.FOG_OPEN} of the clauses begin with it. Not one sentence has a main verb. “Fog everywhere.” is a fragment, and so is each sentence after it. The syntax does what the fog does: it spreads, clause after clause, and nothing in it acts. The repetition at the start of each clause (anaphora) makes the fog the subject of everything.</p>
      <p>Then a parenthesis: “a great (and dirty) city.” The aside is the narrator’s opinion slipped into a description, a sardonic aside that tells you this narrator is no neutral reporter of London.</p>
      <p>In the figure each row is a sentence and each block a clause, as long as its words; “fog” is the red cap that opens clause after clause, and the aside (blue) stands up out of its sentence.</p>
      <p><b>What to look for in syntax:</b> fragments and very short sentences (emphasis, shock); long accumulating sentences (abundance, breathlessness); a periodic sentence that saves its key word for the end; repetition and parallel structure; interruptions: dashes, parentheses, asides.</p>
      <p><b>On the exam:</b> “The repetition of ‘fog’ throughout the paragraph primarily serves to,” “The parenthetical ‘(and dirty)’ reveals the narrator’s.” Don’t just name the device: say what it emphasizes and what attitude it shows.</p>`,
    cam: { target: [ST.syntax - 2.4, 2.2, 0], az: -6, el: 10, dist: 26 }, lit: 'fog', look: {}, scene: 'syntax',
    fig: "절에 절을 잇는 안개",
  },
  {
    kicker: "4.C", title: "말해진 것과 빠진 것", sub: "세부 사항, 강조, 침묵",
    body: `
      <p class="lede">What a teller includes, and what they leave out, conveys their perspective. Their perspective decides which details appear and how many, and can reveal biases, motives and understandings.</p>
      ${poem(M.DUCHESS, 0, 13)}
      ${poem(M.DUCHESS, 42, 56)}
      <p>The Duke of Ferrara is showing a portrait of his late wife to the envoy of a count whose daughter he means to marry. Count his lines. He spends ${M.DUKE_LINES[1]} on ${dk('smiles').name}, the grievance he cannot let go: “She thanked men—good! but thanked / Somehow—I know not how—as if she ranked / My gift of a nine-hundred-years-old name / With anybody’s gift.” He spends ${M.DUKE_LINES[2]} line, three words of it, on what he did: “I gave commands; / Then all smiles stopped together.” He never says what the commands were.</p>
      <p>The silence is the most important thing in the poem, and the reader fills it. The proportions show the Duke’s perspective: pride and jealousy fill his speech; murder is a half-line. And he moves straight on to “the dowry” and a bronze sea-horse, as if a wife were another work in his collection.</p>
      <p>The figure lays the blocks beside the lines they span: the long block of smiles, the tiny red one of commands, and the ghost of what he leaves unsaid.</p>
      <p><b>On the exam:</b> “The Duke’s statement in lines 45–46 is best understood as,” “The details in lines 25–31 chiefly reveal.” <b>In an essay:</b> “Browning lets the Duke dwell for line after line on his wife’s smiles and pass over her death in three words, so that the poem’s proportion exposes what the Duke never admits.”</p>`,
    cam: { target: [ST.omit + 1.4, 4.6, 0], az: -6, el: 8, dist: 55 }, lit: 'topics', look: {}, scene: 'omit',
    fig: "그가 행을 쓰는 곳",
  },
  {
    kicker: "4.D", title: "편견과 신뢰성", sub: "언제 서술자를 믿지 말아야 하는가",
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
    fig: "그가 말하는 것, 그것이 보여 주는 것",
  },
  {
    kicker: "4.D", title: "하나 이상의 이야기꾼", sub: "여러 개의, 서로 모순되는 관점",
    body: `
      <p class="lede">Some narrators or speakers provide details others do not or cannot, and multiple tellers can contradict each other. Multiple, even contrasting, perspectives within one text add to its complexity.</p>
      ${poem(M.RUINED)}
      <p>Two women meet in Town. The friend from the country (${M.RUIN_COUNT.friend} lines) sees fine clothes, polished speech and soft hands, and envies them. ’Melia (${M.RUIN_COUNT.melia} lines) answers each time with the same word: she has been “ruined,” in Victorian terms a fallen woman, kept by men. Neither speaker is the poet, and neither has the whole truth. The friend misses what the finery costs; ’Melia’s cheerful refrains (“We never do work when we’re ruined”) are both a boast and a bitter joke on the society that calls her ruined and lets her live better than an honest farm girl.</p>
      <p>The poem’s irony lives in the meeting of the two perspectives. In the figure each line is marked by who speaks it, red for the friend, blue for ’Melia, and goes to its speaker in turn.</p>
      <p>In novels the same thing happens on a larger scale: <i>Wuthering Heights</i> reaches the reader through Lockwood, a visitor who misreads almost everything, and Nelly Dean, a servant with her own loyalties; <i>The Turn of the Screw</i> through the governess’s manuscript, which a frame narrator introduces.</p>
      <p><b>On the exam:</b> “The contrast between the two speakers primarily serves to,” “’Melia’s final reply (lines 23–24) suggests.” The trap answer takes one speaker’s view as the poem’s.</p>`,
    cam: { target: [ST.voices, 3.6, 0], az: -6, el: 10, dist: 48 }, lit: 'ruined', look: {}, scene: 'voices',
    fig: "두 화자, 하나의 단어",
  },
  {
    kicker: "4.C", title: "변하는 서술자", sub: "관점의 변화, 아이러니, 복합성",
    body: `
      <p class="lede">A narrator or speaker may change over a text as a result of actions and interactions. Changes and inconsistencies in their perspective can create irony or deepen a text’s complexity.</p>
      <p>“Araby” is told by a man remembering a boy in love with a friend’s sister, who promises to bring her a gift from a bazaar. For most of the story the boy’s enchantment fills the telling: “my body was like a harp and her words and gestures were like fingers running upon the wires.” But the older narrator is there all along, calling it “my foolish blood.” That double perspective is the story’s irony: we hear the boy’s rapture and the man’s judgment of it at once.</p>
      <p>The boy arrives late, the bazaar is closing, a shop-girl flirts with two young men and barely serves him. And then he sees what the man has known all along:</p>
      ${prose(M.ARABY_END)}
      <p>In the figure (an illustration, not a measurement), the red curve is the boy’s enchantment as the story goes on; the blue line is the older narrator’s cooler view. The gap between them is the irony; at the last sentence the boy falls to meet the man. The change is the story’s ending.</p>
      <p><b>On the exam:</b> “The final sentence marks a shift from … to …,” “Compared with the narrator’s attitude in the opening paragraphs, his attitude at the end is.” Look for the turn (a “but,” a new tense, a new tone) and name both sides of it.</p>
      <p><b>In an essay</b>, a change in perspective is often the key to a defensible thesis about complexity: “Joyce lets an adult narrator retell his boyhood devotion in the language of romance, so that the final epiphany, ‘driven and derided by vanity,’ condemns the boy in the very terms the man has been using all along.”</p>`,
    cam: { target: [ST.shift - 0.8, 3.4, 0], az: -4, el: 6, dist: 35 }, lit: 'irony', look: {}, scene: 'shift',
    fig: "그때의 소년, 지금의 남자",
  },
];

export const PLATES = {
  stage: { text: "이야기의 세계: 서술자가 들려주는 사람, 장소, 사건.", facts: () => [['characters', `${M.CAST}`]] },
  cast: { text: "인물들. 독자가 몇 명을, 각각 얼마나 만나는지는 시점에 달려 있습니다.", facts: () => [['characters', `${M.CAST}`], ["첫 번째", "제한적 서술자가 함께 움직이는 인물"]] },
  narrator: { text: "서술자: 이야기하는 목소리. 이야기 안의 인물일 수도, 바깥의 관찰자일 수도 있습니다.", facts: s => { const m = M.MODES.find(x => x.key === M.CYCLE_ALL[Math.floor(M.U(s, 'cones') * 4) % 4]); return [['now', m.name], ['who', m.who]]; } },
  cone: { text: "시점: 이야기가 들려지는 위치, 그리고 거기서 볼 수 있는 것.", facts: s => { const m = M.MODES.find(x => x.key === M.CYCLE_ALL[Math.floor(M.U(s, 'cones') * 4) % 4]); return [['sees', m.sees]]; } },
  minds: { text: "마음으로 난 창: 서술자가 누구의 생각과 감정을 직접 전할 수 있는지.", facts: () => M.MODES.map(m => [m.name, m.knows]) },
  page: { text: "작가가 쓰고 서술자가 말하는 텍스트: “The Tell-Tale Heart”의 첫 문단.", facts: () => [['published', '1843'], ["여기서 행 수", `${M.wrap(M.POE.paras).length}`]] },
  author: { text: "작가: Edgar Allan Poe. 그는 서술자를 만들고 그 말이 서술자를 배신하도록 배열했습니다.", facts: () => [['not', "서술자"]] },
  teller: { text: "서술자: 이웃을 죽이고도 자신이 제정신이라고 우기는 남자.", facts: () => [['to', "자신이 미쳤다고 생각하는 “you”"], ['claims', "“how calmly I can tell you”"]] },
  listener: { text: "청자: 서술자가 다투는 상대인 “you”. 독자는 의심하는 사람 역할을 맡습니다.", facts: () => [["그의 질문", "“why will you say that I am mad?”"]] },
  poem: { text: "Thomas Hardy의 “The Man He Killed”: 군인이 따옴표 안에서 말하는 다섯 연.", facts: () => [['lines', `${M.HARDY_MAN.lines.length}`], ['dashes', `${M.HARDY_MAN.lines.reduce((a, l) => a + M.dashes(l), 0)}`]] },
  speaker: { text: "화자: 자신과 같은 사람을 쏜, “out of work”로 입대한 노동자.", facts: () => [['attitude', "불안해하고 당혹스러워함: “quaint and curious war is!”"]] },
  poet: { text: "시인: Thomas Hardy. 자신이 아닌 누군가에게 목소리를 줍니다.", facts: () => [['dated', '1902']] },
  eye: { text: "읽는 눈: 한 행에 한 박자, 대시마다 한 박자 더. 화자가 말을 더듬는 곳에서 느려집니다.", facts: s => { const a = M.manAt(M.U(s, 'speaker')); return [['line', `${a.i + 1}`], ['text', M.HARDY_MAN.lines[a.i]], ['beats', `${M.MAN_BEATS[a.i]}`]]; } },
  track: { text: "서사적 거리: 사건에서 떨어진 물리적, 시간적, 관계적, 정서적 거리.", facts: s => [['now', M.distName(M.distU(M.U(s, 'distance')))]] },
  event: { text: "사건, 그리고 그것을 겪는 어렸을 때의 자신. 가까이서는 모든 세부 사항, 멀리서는 그것의 모양과 판단.", facts: s => [["보이는 세부 사항", `${Math.round(M.DETAILS * (1 - 0.85 * M.distU(M.U(s, 'distance'))))} of ${M.DETAILS}`]] },
  teller2: { text: "일정한 거리에서 사건을 이야기하는 서술자: 일어나는 그대로, 얼마 뒤, 또는 여러 해 뒤.", facts: () => M.DIST.map(d => [d.name, d.ex]) },
  reader: { text: "직접 말을 거는 독자: “Reader, I married him.”", facts: () => [['source', M.JANE.src]] },
  clarissa: { text: "Clarissa Dalloway. 서술은 어느 6월 아침 내내 그녀의 마음을 따라갑니다.", facts: () => [['novel', "Mrs. Dalloway (1925)"]] },
  stream: { text: "생각의 흐름: 끊김 없이, 연상으로 현재에서 기억으로, 다시 돌아옴.", facts: () => M.STREAM.map((p, i) => [`${i + 1}`, p.text]) },
  memories: { text: "생각이 저절로 달려가는 기억: 열여덟 살 때의 Bourton, Peter Walsh의 놀림.", facts: () => [["Peter", "“I prefer men to cauliflowers”"]] },
  tag: { text: "서술자의 표지 “thought Clarissa Dalloway”: 서술자가 모습을 드러내는 유일한 곳.", facts: () => [['also', "자유 간접 화법: 서술자의 문법, 인물의 말"]] },
  page2: { text: "Pride and Prejudice의 도입부: 두 문장, 아이러니한 하나의 “truth”.", facts: () => [['published', '1813']] },
  dial: { text: "어조: 서술자의 태도, 표시된 단어에서 읽어 냄.", facts: s => [['now', M.dialName(M.dialAt(M.U(s, 'dial')))], ['scale', M.DIAL.join(' · ')]] },
  words: { text: "태도를 실어 나르는 단어들. 하나하나가 바늘을 움직입니다.", facts: () => M.TONE_WORDS.map(t => [`“${t.word}”`, t.why]) },
  gwall: { text: "Gilman의 서술자가 본 벽: 형용사마다 판단을 더합니다.", facts: () => [['words', M.DICTION.gilman.join(', ')]] },
  pwall: { text: "같은 벽을 평범하게 묘사한 것(Atlas가 작성). 같은 사물, 시선은 없음.", facts: () => [['words', M.DICTION.plain.join(', ')]] },
  sentences: { text: "Bleak House의 첫 문단: 줄은 문장, 블록은 절이며 단어 수에 따라 크기가 정해집니다.", facts: () => [['sentences', `${M.SENTENCES}`], ['clauses', `${M.CLAUSES.length}`], ["주동사", 'none']] },
  fog: { text: "절마다 맨 앞에 오는 “Fog”: 안개를 모든 것의 주어로 만드는 anaphora.", facts: () => [['“fog”', `${M.FOG_ALL} times`], ["그것으로 시작하는 절", `${M.FOG_OPEN}`]] },
  aside: { text: "“(and dirty)”: 묘사에 슬쩍 끼워 넣은 서술자의 빈정대는 의견.", facts: () => [['in', "“a great (and dirty) city”"]] },
  duchess: { text: "Robert Browning의 “My Last Duchess”: Ferrara 공작이 말하는 극적 독백.", facts: () => [['lines', `${M.DUCHESS.lines.length}`], ['printed', '1842']] },
  topics: { text: "공작이 행을 쓰는 곳. 비율이 곧 관점입니다.", facts: () => M.DUKE.map((d, i) => [d.name, `${M.DUKE_LINES[i]} lines`]) },
  unsaid: { text: "그가 빼놓은 것: 명령이 무엇이었는지. 세 단어, 나머지는 독자가 추론합니다.", facts: () => [["45행", "“This grew; I gave commands;”"], ["46행", "“Then all smiles stopped together.”"]] },
  duke: { text: "공작: “nine-hundred-years-old name”을 자랑스러워하고, 질투하며, “never to stoop”을 택하는 사람.", facts: () => [['to', "백작의 사절"], ['wants', "백작의 딸, 그리고 그녀의 지참금"]] },
  envoy: { text: "사절: 말없는 청자. 그를 통해 독자는 공작이 뜻하지 않게 드러내는 것을 듣습니다.", facts: () => [['says', "우리가 듣는 것은 없음"]] },
  page3: { text: "“The Tell-Tale Heart”의 첫 문단. 동요의 표시를 셀 때마다 불이 켜집니다.", facts: () => M.AGITATION.map(a => [a.name, `${a.n}`]) },
  scale: { text: "침착함에서 동요로: 서술자가 자기가 있다고 말하는 곳과 그의 문장이 그를 데려다 놓은 곳.", facts: () => [["표시 전체", `${M.AGIT_N}`]] },
  claim: { text: "그가 말하는 것: “how calmly I can tell you the whole story.”", facts: () => [['claims', "침착함, 제정신, 현명함"]] },
  shows: { text: "서술이 보여 주는 것: 혼란에 빠진 마음의 대시, 느낌표, 물음표.", facts: s => [['counted', `${M.agitIn(M.U(s, 'gap'))} of ${M.AGIT_N}`]] },
  gapblock: { text: "주장과 근거 사이의 간극: 서술자가 신뢰할 수 없게 되는 곳.", facts: () => [["추론의 바탕", 'details included and omitted']] },
  ruined: { text: "Thomas Hardy의 “The Ruined Maid”: 대화 시, 각 행에 화자가 표시되어 있습니다.", facts: s => { const i = M.ruinAt(M.U(s, 'voices')); return [['line', `${i + 1}`], ['speaker', M.RUINED_WHO[i] === 'friend' ? "친구" : '’Melia'], ['', M.RUINED.lines[i]]]; } },
  friend: { text: "고향에서 온 친구: 옷, 말씨, 부드러운 손을 보고 부러워합니다.", facts: () => [['lines', `${M.RUIN_COUNT.friend}`]] },
  melia: { text: "’Melia: 자신의 아이러니한 이야기에 따르면 “ruined”이고, 그 덕에 더 잘 삽니다.", facts: () => [['lines', `${M.RUIN_COUNT.melia}`], ['refrain', "“said she”"]] },
  boy: { text: "그때의 소년: 그가 겪은 대로의, 소녀와 시장에 대한 그의 황홀감(설명을 위한 그림).", facts: () => [["절정에서", "“my body was like a harp”"]] },
  man: { text: "지금의 남자: 더 차가운 나이 든 서술자, 그것을 “my foolish blood”라고 부름.", facts: () => [["끝에서", "“driven and derided by vanity”"]] },
  irony: { text: "아이러니: 소년의 감정과 남자의 앎 사이의 간극이 마지막 문장에서 닫힘.", facts: s => { const x = M.shiftX(M.U(s, 'shift')); return [['gap', x > 0.98 ? 'closed' : 'open']]; } },
};
