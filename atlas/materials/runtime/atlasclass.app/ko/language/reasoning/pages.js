// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every count comes from model.js; every quotation is verbatim from the public-domain text at the URL
// in the comment beside it (fetched November 2026). Drafts and sample paragraphs marked 'written for Atlas' are ours.
import * as M from './model.js';
import { ST } from './world.js';

// a quotation set off from the text, with its source
const q = (t, who) => `<blockquote style="margin: 14px 0; border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.45 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></blockquote>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const shelfX = k => ST.shelf - 16.5 + M.METHODS.findIndex(m => m.key === k) * 5.5;
const E = M.EXAM;

export const PAGES = [
  {
    kicker: "3장", title: "추론과 구성", sub: "추론의 흐름, 해설, 연결",
    body: `
      <p class="lede">논증은 좋은 요점을 쌓아 놓은 더미가 아닙니다. 하나의 길입니다. 각 단계가 다음 단계로 이어져야 하고, 마지막 단계는 논지여야 합니다.</p>
      <p>이 과정은 그 길을 <b>추론의 흐름</b>(line of reasoning)이라고 부릅니다. 필자가 순서대로 내놓는 주장들이며, 각각 근거로 뒷받침되고 해설로 설명되어, 함께 논지를 정당화합니다. 그 핵심 개념은 CED의 말로 이렇습니다. ‘Writers guide understanding of a text’s lines of reasoning and claims through that text’s organization and integration of evidence.’</p>
      <p>그림은 논증을 징검돌로 그립니다. 근거(파란색)는 주장으로 이어지고, 주장 셋, 곧 본론 문단 셋은 논지(붉은색)로 이어집니다. 독자는 돌을 하나씩 건넙니다. 돌이 빠져 있거나 두 돌이 너무 멀리 떨어져 있으면 독자는 멈춥니다.</p>
      <p>이 단원은 이 기능의 양면을 다룹니다. 읽기(기능 범주 5)는 추론의 흐름을 설명하고 그것이 논지를 뒷받침하는지 말하기, 구성이 어떻게 통일성과 응집성을 만드는지 설명하기, 전개 방식을 알아보기입니다. 쓰기(범주 6)는 해설로 추론의 흐름을 세우기, 연결 표현으로 독자를 이끌기, 논증을 앞으로 나아가게 하는 전개 방식을 고르기입니다.</p>
      <p>시험에서 추론과 구성 문제는 객관식의 ${E.read}(읽기)과 ${E.write}(쓰기)입니다. 에세이 ${E.essays}개 각각에서 ${E.points}점 중 ${E.rowB}점이 걸린 B항목은 근거가 추론의 흐름을 어떻게 뒷받침하는지 일관되게 설명하는 해설에 점수를 줍니다.</p>`,
    cam: { target: [ST.path + 0.5, 2.2, 0], az: -8, el: 16, dist: 66 }, lit: 'thesis', look: {}, scene: 'path',
    fig: "추론의 흐름",
  },
  {
    kicker: "5.A · 추론의 흐름", title: "논리 전개", sub: "논지가 먼저일 때와 논지에 이를 때",
    body: `
      <p class="lede">A line of reasoning can run in either direction. The CED names both.</p>
      <ul>
        <li><b>Claim, then justify</b>: the writer states the thesis and then develops reasons for it. Paine opens <i>Common Sense</i> this way, with the position first:</li>
      </ul>
      ${q("Society in every state is a blessing, but government even in its best state is but a necessary evil; in its worst state an intolerable one …", "Thomas Paine, <i>Common Sense</i>, 1776")}
      <ul>
        <li><b>Reasoning, then the thesis</b>: the writer leads the reader through premises and evidence and arrives at the thesis at the end. The Declaration of Independence states its principles, lists ‘Facts … submitted to a candid world’, and only then concludes:</li>
      </ul>
      ${q("We, therefore, the Representatives of the united States of America … solemnly publish and declare, That these United Colonies are, and of Right ought to be Free and Independent States …", "Declaration of Independence (독립 선언문), 1776")}
      <p>Thesis-first is clear and easy to follow. Thesis-last lets a skeptical audience accept each step before it sees where the steps lead.</p>
      <p>Either way, <b>the sequence of paragraphs reveals the line of reasoning</b>. To describe one, give each paragraph a job in a few words (‘sets out the principle’, ‘offers the evidence’, ‘answers the objection’, ‘draws the conclusion’) and say how each job depends on the one before it.</p>`,
    cam: { target: [ST.twoways, 1, 0], az: -4, el: 30, dist: 56 }, lit: 'last', look: {}, scene: 'twoways',
    fig: "논지가 먼저, 논지가 나중",
  },
  {
    kicker: "6.A · 해설", title: "해설", sub: "근거가 어떻게 주장을 증명하는지 설명하기",
    body: `
      <p class="lede">Evidence does not explain itself. <b>Commentary</b> is the writer’s explanation of how a piece of evidence supports a claim, and why it matters to the argument.</p>
      <p>The CED puts it in three statements: writers explain their reasoning through commentary that connects chosen evidence to a claim; commentary explains the significance and relevance of evidence in relation to the line of reasoning; and a body paragraph makes a claim, supports it with evidence, and provides commentary that explains how the paragraph contributes to the reasoning of the argument.</p>
      <p>Compare two versions of the same body paragraph (written for Atlas) about Paine’s line ‘The first a patron, the last a punisher’:</p>
      ${tbl(['', "하는 일"], [
        ["<b>요약.</b> Paine says that society is a patron and government is a punisher. He compares the two of them.", "근거를 되풀이하고, 시작한 곳에서 끝남"],
        ["<b>해설.</b> By pairing society and government in two four-word phrases, Paine makes the contrast sound like a rule, not an opinion: one gives, the other only corrects. A reader who accepts it has already accepted that government should be kept small, the premise Paine needs before he asks colonists to design their own.", "표현이 독자에게 어떻게 작용하는지 설명하고 추론의 흐름에 연결함"],
      ])}
      <p>In the figure the evidence is a block on the ground and the claim a platform above it. Commentary (red) is the ramp built between them, plank by plank, and the reader walks up it. Summary only circles the evidence and comes back to where it started.</p>
      <p>A test for your own commentary: could the sentence be written by someone who had not read the passage? If it only repeats the passage, it is summary. Commentary answers ‘so what?’ and ‘how?’</p>`,
    cam: { target: [ST.commentary, 2.2, 0], az: -12, el: 16, dist: 48 }, lit: 'commentary', look: {}, scene: 'commentary',
    fig: "해설이 독자를 위로 데려간다",
  },
  {
    kicker: "5.A · 추론이 실패할 때", title: "추론이 논지를 뒷받침하는가?", sub: "빈틈, 그리고 그럴듯하지만 틀렸거나 비논리적인 논증",
    body: `
      <p class="lede">The exam asks two things: describe the line of reasoning, and explain whether it supports the argument’s thesis. ‘Flaws in a line of reasoning may render an argument specious or illogical’.</p>
      <p>An argument is <b>specious</b> when it looks sound but is not. Paine takes apart one such argument for staying under British rule:</p>
      ${q("I have heard it asserted by some, that as America hath flourished under her former connexion with Great-Britain, that the same connexion is necessary towards her future happiness, and will always have the same effect. Nothing can be more fallacious than this kind of argument. We may as well assert that because a child has thrived upon milk, that it is never to have meat …", "Thomas Paine, <i>Common Sense</i>, 1776")}
      <p>The opponents’ evidence (America flourished) and their conclusion (so it must stay connected) are both stated. The step between them is not: <i>whatever helped once will always help</i>. The figure lights that missing stone. Once it is said out loud, the milk-and-meat analogy shows it is false, and the argument falls.</p>
      <p>Common ways a line of reasoning breaks:</p>
      <ul>
        <li>an unstated assumption the reader will not grant (as here);</li>
        <li>too few cases for the general claim drawn from them;</li>
        <li>one thing following another treated as cause and effect;</li>
        <li>only two options offered when there are more;</li>
        <li>evidence that is accurate but supports a different claim;</li>
        <li>a step out of order, so a claim depends on one not yet made.</li>
      </ul>
      <p>The exam does not ask you to name fallacies. Its questions ask what a writer criticizes in an opponent’s logic, or which revision would repair a draft’s reasoning.</p>`,
    cam: { target: [ST.gap, 1.6, 0], az: -10, el: 16, dist: 50 }, lit: 'missing', look: {}, scene: 'gap',
    fig: "빠진 단계",
  },
  {
    kicker: "5.B · 통일성과 응집성", title: "통일성과 응집성", sub: "하나의 선, 생각마다 다음 생각에 이어짐",
    body: `
      <p class="lede">Explain how the organization of a text creates unity and coherence and reflects a line of reasoning.</p>
      <p>A paragraph has <b>unity</b> when every sentence serves its claim. It has <b>coherence</b> when each idea leads logically to the next. The CED describes coherence at three levels:</p>
      ${tbl(['level', "무엇이 잇는가"], M.LEVELS.map(l => [l.name.toLowerCase(), l.text]))}
      <p>The figure lights the links one level at a time: clause to clause inside each sentence, sentence to sentence inside each paragraph, then paragraph to paragraph across the text. One sentence (grey) is off topic. Nothing links to it, because it serves no claim: it breaks the paragraph’s unity.</p>
      <p>An example (written for Atlas): ‘(1) The library should open on Sundays. (2) Sunday is the only day many working parents can bring their children. (3) The building was designed in 1931. (4) Families who cannot come on weekdays now have no access at all.’ Sentence 3 is true but serves no claim; sentences 2 and 4 link, because both explain who needs Sunday hours. Deleting sentence 3 restores unity.</p>`,
    cam: { target: [ST.levels, 0.6, 0.4], az: -8, el: 48, dist: 36 }, lit: 'links', look: {}, scene: 'levels',
    fig: "세 수준의 응집성",
  },
  {
    kicker: "5.B · 반복과 지시", title: "반복, 동의어, 대명사, 평행 구조", sub: "글을 하나로 묶는 실",
    body: `
      <p class="lede">‘Repetition, synonyms, pronoun references, and parallel structure may indicate or develop a relationship between elements of a text’.</p>
      ${q("In the future days, which we seek to make secure, we look forward to a world founded upon four essential human freedoms. The first is freedom of speech and expression—everywhere in the world. The second is freedom of every person to worship God in his own way—everywhere in the world. The third is freedom from want … everywhere in the world. The fourth is freedom from fear … anywhere in the world.", "Franklin D. Roosevelt, annual message to Congress, January 6, 1941")}
      <ul>
        <li><b>Parallel structure</b>: four sentences built on one frame, ‘The first is … The second is …’. The reader sees at once that they are four items of one list, equal in rank.</li>
        <li><b>Repetition</b>: ‘everywhere in the world’ closes each sentence, so the scope of every freedom is the same. The fourth changes to ‘anywhere’: no nation should be able to commit aggression against any neighbor, anywhere.</li>
        <li><b>Pronoun reference</b> and <b>synonyms</b> point back without repeating: Eisenhower, having described ‘an immense military establishment and a large arms industry’, continues ‘We recognize the imperative need for <i>this development</i>.’</li>
      </ul>
      <p>In the figure, the frame (blue) and the repeated ending (red) are threaded together from sentence to sentence; only the middle of each sentence changes.</p>`,
    cam: { target: [ST.threads - 0.8, 0.6, 0], az: -4, el: 50, dist: 50 }, lit: 'ends', look: {}, scene: 'threads',
    fig: "하나의 틀로 지은 문장 넷",
  },
  {
    kicker: "6.B · 연결 표현", title: "길잡이 표지로서의 연결 표현", sub: "생각들이 어떻게 관계 맺는지 보여 주는 단어, 구, 문장",
    body: `
      <p class="lede"><b>Transitional elements</b> ‘are words or other elements (phrases, clauses, sentences, or paragraphs) that assist in creating coherence among sentences, paragraphs, or sections in a text by showing relationships among ideas’.</p>
      <p>Each transition makes a promise about the next idea. The figure draws each as a bridge whose shape is that promise:</p>
      ${tbl(['relationship', 'transitions', "다리"], M.TRANS.map(t => [t.name, t.words.join(', '), t.shape]))}
      <p>Eisenhower turns twice in two sentences:</p>
      ${q("We recognize the imperative need for this development. Yet we must not fail to comprehend its grave implications.", "Dwight D. Eisenhower, 고별 연설, January 17, 1961")}
      <p>The first sentence concedes; ‘Yet’ turns to his real point. A transition can also be a whole sentence: his next section opens ‘Akin to, and largely responsible for the sweeping changes in our industrial-military posture, has been the technological revolution during recent decades’, which ties what came before to what follows.</p>
      <p>Transitions also introduce evidence and show how it relates to other ideas. The Declaration turns from principle to proof with a single transitional sentence: ‘To prove this, let Facts be submitted to a candid world.’</p>`,
    cam: { target: [ST.bridges, 1.2, 1.2], az: -8, el: 34, dist: 76 }, lit: 'contrast', look: {}, scene: 'bridges',
    fig: "관계에 맞는 모양의 다리",
  },
  {
    kicker: "5.C · 전개 방식", title: "전개 방식", sub: "추론을 전개하고 구성하는 흔한 방법",
    body: `
      <p class="lede">‘Methods of development are common approaches writers frequently use to develop and organize the reasoning of their arguments. A method of development provides an audience with the means to trace a writer’s reasoning’.</p>
      <p>The CED names ‘some typical methods’: narration, cause-effect, comparison-contrast, definition, and description. Its own teaching examples add classification, and every argument uses examples.</p>
      ${tbl(['method', "생각을 전개하는 방법"], M.METHODS.map(m => [m.name + (m.core ? '' : ' *'), m.text]))}
      <p style="font-size: 14px; color: var(--muted)">* not in the course description’s list, but common, and worth recognizing.</p>
      <p>The figure sets them on one shelf, each a different paper machine: a strip of events with a reflection card, an object turned to show its features, a term inside a fence of features, two columns matched pair by pair, falling dominoes, things sorted into bins, a claim held up by examples.</p>
      <p>The exam asks you to recognize a method and explain how it serves the writer’s <i>purpose</i>. Name the method, then say what it lets the writer do: a definition sets the terms of a debate; a cause-effect chain makes a danger feel inevitable; a narrative makes an abstract point personal. Most arguments mix several.</p>`,
    cam: { target: [ST.shelf, 1.2, 0], az: -6, el: 18, dist: 100 }, lit: 'shelf', look: {}, scene: 'shelf',
    fig: "한 선반 위의 전개 방식",
  },
  {
    kicker: "5.C · 서사", title: "서술", sub: "경험, 그리고 그것이 뜻하는 것",
    body: `
      <p class="lede">‘When developing ideas through narration, writers offer details about real-life experiences and offer reflections and insights on the significance of those experiences’.</p>
      ${q("When I was a child of seven years old, my friends, on a holiday, filled my pocket with coppers. I went directly to a shop where they sold toys for children; and, being charmed with the sound of a <i>whistle</i>, that I met by the way in the hands of another boy, I voluntarily offered and gave all my money for one.", "Benjamin Franklin, ‘The Whistle’, letter to Madame Brillon, November 1779")}
      <p>The story is specific: his age, the coppers, the shop, the boy he heard. His family tells him he paid four times what it was worth. Then comes the reflection: ‘This, however, was afterwards of use to me’. Whenever he was tempted to buy something unnecessary, he told himself not to give too much for the whistle.</p>
      <p>From there the essay turns to a run of cases (the courtier, the politician, the miser), each judged with the same phrase, and ends on the general claim:</p>
      ${q("In short, I conceive that great part of the miseries of mankind are brought upon them by the false estimates they have made of the value of things, and by their <i>giving too much for their whistles</i>.", "Franklin, ‘The Whistle’")}
      <p>Narration gives the argument a memorable image; the reflection turns the image into a standard the reader can apply. In the figure the events light one by one along the strip, and the last stop is the standing card: the reflection.</p>`,
    cam: { target: [shelfX('narr'), 1.0, 0.4], az: -10, el: 20, dist: 18 }, lit: 'narr', look: {}, scene: 'shelf',
    fig: "사건, 그리고 성찰",
  },
  {
    kicker: "5.C · 원인과 결과", title: "원인과 결과", sub: "원인과 그 결과, 또는 여러 원인과 그 영향",
    body: `
      <p class="lede">‘When developing ideas through cause-effect, writers present a cause, assert effects or consequences of that cause, or present a series of causes and the subsequent effect(s)’.</p>
      ${q("The alternate domination of one faction over another, sharpened by the spirit of revenge natural to party dissension, which in different ages and countries has perpetrated the most horrid enormities, is itself a frightful despotism. But this leads at length to a more formal and permanent despotism. The disorders and miseries which result gradually incline the minds of men to seek security and repose in the absolute power of an individual …", "George Washington, Farewell Address, 1796")}
      <p>Washington builds a chain, each link the cause of the next: parties take turns dominating; the disorder that results makes people long for security; they turn to one strong man; and ‘the chief of some prevailing faction’ rises ‘on the ruins of public liberty’. Like the dominoes in the figure, the first one falling makes the last one fall.</p>
      <p>The purpose is in the chain. Party spirit in 1796 looks like a nuisance; traced to its end, it is a road to tyranny. That is why ‘a wise people’ should ‘discourage and restrain it’.</p>
      <p>When you analyze a causal argument, check each link. A chain is only as strong as its weakest step, which is where a careful reader, or an opponent, will push.</p>`,
    cam: { target: [shelfX('cause'), 1.0, 0], az: -12, el: 18, dist: 17 }, lit: 'cause', look: {}, scene: 'shelf',
    fig: "각 고리가 다음의 원인",
  },
  {
    kicker: "5.C · 비교와 대조", title: "비교와 대조", sub: "같은 범주끼리",
    body: `
      <p class="lede">‘When developing ideas through comparison-contrast, writers present a category of comparison and then examine the similarities and/or differences between the objects of the comparison. When analyzing similarities and/or differences, like categories of comparison must be used’.</p>
      <p>In <i>Life on the Mississippi</i>, Twain describes a sunset as he saw it before he learned to pilot, then the same sunset as a pilot would read it, feature by feature:</p>
      ${q("This sun means that we are going to have wind to-morrow; that floating log means that the river is rising, small thanks to it; that slanting mark on the water refers to a bluff reef which is going to kill somebody’s steamboat one of these nights …", "Mark Twain, <i>Life on the Mississippi</i>, 1883")}
      <p>The categories match: the sun, the log, the slanting mark, the ‘boils’, the dead tree appear in both versions, first as beauty, then as information. Because the categories are alike, the difference is entirely in the viewer, which is his point: ‘All the grace, the beauty, the poetry had gone out of the majestic river!’</p>
      <p>Paine’s contrast of society and government works the same way: origin (‘Society is produced by our wants, and government by our wickedness’), effect (one ‘promotes our happiness positively’, the other ‘negatively by restraining our vices’), role (‘The first a patron, the last a punisher’).</p>
      <p>A comparison in unlike categories (one thing’s cost against another’s beauty) proves nothing. In the figure the two columns are matched row by row, and the bar crosses one like pair at a time.</p>`,
    cam: { target: [shelfX('comp'), 0.8, 0], az: -8, el: 34, dist: 17 }, lit: 'comp', look: {}, scene: 'shelf',
    fig: "같은 범주끼리, 쌍마다",
  },
  {
    kicker: "5.C · 정의와 묘사", title: "정의와 묘사", sub: "사물이 무엇인지, 그리고 어떠한지",
    body: `
      <p class="lede">‘When developing ideas through a definition or description, writers relate the characteristics, features, or sensory details of an object or idea, sometimes using examples or illustrations’.</p>
      <p>A <b>definition</b> draws a boundary: these features are inside it, those are not. Arguments often turn on one, because whoever defines the term sets the terms of the debate. Newman defines a gentleman by what he does not do:</p>
      ${q("Hence it is that it is almost a definition of a gentleman to say he is one who never inflicts pain. This description is both refined and, as far as it goes, accurate.", "John Henry Newman, <i>The Idea of a University</i>, Discourse VIII (1852)")}
      <p>He then illustrates it with a comparison (the gentleman is ‘like an easy chair or a good fire’) and a list of what he avoids: ‘all clashing of opinion, or collision of feeling, all restraint, or suspicion, or gloom, or resentment’. Note the qualifier ‘almost’: he offers the definition as nearly, not wholly, complete.</p>
      <p><b>Description</b> gives the sensory details of a thing. Twain’s sunset is all detail: ‘A broad expanse of the river was turned to blood; in the middle distance the red hue brightened into gold, through which a solitary log came floating, black and conspicuous’. The description is not decoration: it is what he loses, so its richness is the measure of the loss.</p>
      <p>In the figure the term sits inside a fence of defining features, and something that lacks them is turned away; beside it, an object turns to show its details.</p>`,
    cam: { target: [(shelfX('desc') + shelfX('defn')) / 2, 1.0, 0], az: -8, el: 22, dist: 24 }, lit: 'defn', look: {}, scene: 'shelf',
    fig: "경계와 세부",
  },
  {
    kicker: "5.A · 귀납적 추론과 연역적 추론", title: "귀납적 추론과 연역적 추론", sub: "사례에서 규칙으로, 규칙에서 사례로",
    body: `
      <p class="lede">One question to ask of any argument: ‘Does the writer’s reasoning proceed from an established claim, or does the reasoning advance toward a claim?’ The two directions have names.</p>
      <ul>
        <li><b>Inductive reasoning</b> moves from particular cases to a general conclusion. Its conclusion is only probable, and grows stronger with more, and more varied, cases.</li>
        <li><b>Deductive reasoning</b> moves from a general premise to a particular case. If the premises are true and the steps valid, the conclusion must be true.</li>
      </ul>
      <p>Thomas Huxley explained both to an audience of working men with a trip to a fruit shop:</p>
      ${q("You found that, in two experiences, hardness and greenness in apples went together with sourness. … you generalise the facts, and you expect to find sourness in apples where you get hardness and greenness. You found upon that a general law, that all hard and green apples are sour … you say, “All hard and green apples are sour; this apple is hard and green, therefore this apple is sour.”", "Thomas Henry Huxley, ‘On our Knowledge of the Causes of the Phenomena of Organic Nature’, 1863")}
      <p>In the figure, ${M.APPLES.tried} tried apples (blue) send their evidence up to the law (red): induction. The law then comes down to the third apple, and to the verdict, ‘${M.APPLES.verdict}’: deduction. Huxley himself admits the induction rests on ‘a very small basis’; he strengthens it with more cases from Somersetshire, Normandy and North America.</p>
      <p>The Declaration is deductive: a general principle (when government destroys the people’s rights, they may abolish it), facts showing the king has done so, and the conclusion, ‘We, therefore …’. Paine’s opponents reasoned inductively from too few cases: one period of flourishing.</p>`,
    cam: { target: [ST.induct + 0.5, 2.6, 0], az: -8, el: 10, dist: 56 }, lit: 'law', look: {}, scene: 'induct',
    fig: "사례는 위로, 법칙은 아래로",
  },
  {
    kicker: "6.A · 논증 배열하기", title: "논증 배열하기", sub: "문단의 순서도 추론의 일부",
    body: `
      <p class="lede">Because the sequence of paragraphs reveals the line of reasoning, choosing the order is part of the argument, not a matter of neatness. The course asks: ‘How might you sequence the paragraphs of your argument to enhance your line of reasoning?’</p>
      <p>Common arrangements:</p>
      <ul>
        <li><b>Chronological</b>: in time order. Natural for narration and for history; shows how a problem grew.</li>
        <li><b>Order of importance</b>: usually from the least to the most important, so the strongest point is the last one the reader meets; sometimes strongest first, to win an impatient audience early.</li>
        <li><b>Problem–solution</b>: what is wrong, why, and what should be done.</li>
        <li><b>Spatial</b>: by place (near to far, outside to inside), mostly within description.</li>
        <li><b>Concession and refutation</b>: an opposing view stated fairly, then answered, often just before the conclusion.</li>
        <li><b>General to specific</b>, or the reverse: a principle and its cases, or cases building to a principle (the deductive and inductive shapes).</li>
      </ul>
      <p>The figure takes four paragraphs of an argument for a town flood wall (made up for Atlas) and arranges them twice: by date (${M.FLOOD.map(f => f.year).join(', ')}), then by how strongly each supports the claim, with ${M.FLOOD.reduce((b, f) => f.weight > b.weight ? f : b).name} (red) last. The paragraphs are the same; the argument they make is not. By date, the essay tells a history; by importance, it builds a case.</p>`,
    cam: { target: [ST.arrange, 2.4, 0], az: -8, el: 12, dist: 40 }, lit: 'strongest', look: {}, scene: 'arrange',
    fig: "같은 문단, 두 가지 순서",
  },
  {
    kicker: "6.C · 나만의 추론의 흐름 쓰기", title: "추론의 흐름 쓰기", sub: "순서대로 놓인 주장, 곳곳의 해설, 논증을 밀고 나가는 방법",
    body: `
      <p class="lede">On all three essays, Row B of the rubric scores evidence and commentary together, from 0 to ${E.rowB}, and its top band asks you to <i>consistently</i> explain how the evidence supports a line of reasoning.</p>
      ${tbl(["B항목", "이 수준의 해설"], [
        ['1', "근거를 요약하지만 그것이 논증을 어떻게 뒷받침하는지는 설명하지 않음"],
        ['2', "일부 근거가 논증과 어떻게 관련되는지 설명하지만, 추론의 흐름이 성립하지 않거나 결함이 있다"],
        ['3', "근거 중 일부가 line of reasoning을 어떻게 뒷받침하는지 설명함"],
        ['4', "근거가 line of reasoning을 어떻게 뒷받침하는지 일관되게 설명함"],
      ])}
      <p>A plan that earns the top band:</p>
      <ul>
        <li><b>Write the thesis, then the claims as a chain.</b> Before you draft, write each body paragraph’s claim as one sentence, and check that each one moves the argument forward rather than sideways.</li>
        <li><b>Open each paragraph with its claim</b>, not with a quotation or a fact. The reader should know what the evidence is for before seeing it.</li>
        <li><b>After every piece of evidence, explain it.</b> At least as many words of commentary as of quotation. Use verbs that show reasoning: ‘this suggests’, ‘which means’, ‘because’.</li>
        <li><b>End each paragraph by linking back</b> to the thesis or forward to the next claim.</li>
        <li><b>Choose a method that fits the claim</b>: define a disputed term before arguing about it; trace effects to show a danger; compare to show a choice; tell a story to make an abstraction personal.</li>
      </ul>
      <p>The figure is the path again: each commentary ramp is what lets the reader reach the next stone.</p>`,
    cam: { target: [ST.commentary + 0.6, 2.4, 0], az: 14, el: 12, dist: 44 }, lit: 'commentary', look: {}, scene: 'commentary',
    fig: "모든 단계에 해설을",
  },
  {
    kicker: "5.A · 읽기 문제", title: "추론 문제: 읽기", sub: "지문의 구성에 대해 시험이 묻는 것",
    body: `
      <p class="lede">추론과 구성에 관한 읽기 문제는 지문이 무엇을 말하는지가 아니라, 지문의 한 부분이 논증에서 무엇을 <i>하는지</i> 묻습니다.</p>
      <p>전형적인 문제 형태는 다음과 같습니다.</p>
      <ul>
        <li>‘In the fourth paragraph, the writer introduces a hypothetical scenario primarily to …’</li>
        <li>‘The writer criticizes the logic of those who … on the grounds that they have …’</li>
        <li>‘Which of the following best describes the function of the third paragraph in relation to the second?’</li>
        <li>‘The writer develops the argument in the passage primarily by …’ (전개 방법)</li>
        <li>‘The shift in the passage from … to … serves to …’</li>
      </ul>
      <p>효과적인 방법은 다음과 같습니다.</p>
      <ol>
        <li>읽으면서 각 문단의 역할을 여백에 동사 하나로 적으세요. <i>concedes</i>, <i>illustrates</i>, <i>defines</i>, <i>turns</i>, <i>concludes</i>처럼요.</li>
        <li>‘primarily to’ 문제에서는 그 부분이 뒷받침하는 주장을 찾으세요. 답은 그 안의 세부 내용이 아니라 그 기능을 말합니다.</li>
        <li>지문에는 맞지만 그 부분에는 맞지 않는 선택지, 그리고 너무 강하거나(‘proves’, ‘refutes entirely’) 너무 좁은 선택지는 지우세요.</li>
        <li>전환에 주의하세요. ‘But’, ‘Yet’, ‘however’는 추론이 방향을 바꾸는 지점을 나타내며, 문제는 그곳에 몰립니다.</li>
      </ol>`,
    cam: { target: [ST.path + 1, 2.2, 0], az: 16, el: 22, dist: 64 }, lit: 'claim', look: {}, scene: 'path',
    fig: "각 부분이 하는 일",
  },
  {
    kicker: "6.B · 쓰기 문제", title: "추론 문제: 쓰기", sub: "전환 표현, 위치, 설명",
    body: `
      <p class="lede">쓰기 문제는 번호가 붙은 문장으로 된 학생 초안을 주고, 글쓴이가 원하는 대로 고치라고 합니다. 이 장에서는 세 가지 유형을 다룹니다.</p>
      <ul>
        <li><b>어떤 전환 표현이 가장 좋은가?</b> ‘The writer wants to add a phrase at the beginning of sentence 5 to set up a comparison with the idea discussed in sentence 4.’ 먼저 선택지는 무시하세요. 5번 문장이 4번 문장과 어떤 관계인지(추가, 대조, 결과, 예시, 양보) 자기 말로 말한 다음, 그 관계를 나타내는 낱말을 고르세요. 오답은 대개 다른 관계에 어울리는 좋은 전환 표현입니다.</li>
        <li><b>문장은 어디에 들어가야 하는가?</b> ‘The writer wants to add the following sentence to the third paragraph … Where would the sentence best be placed?’ 새 문장의 첫 낱말을 보세요. 대명사(‘This means’, ‘These’)나 전환 표현은 구체적인 무언가를 가리켜야 합니다. 그 문장이 설명하는 문장 바로 뒤에 두세요. 그림에서는 새 문장이 설명할 앞 내용이 없는 자리에 먼저 놓여 보고, 맞는 자리로 옮겨 갑니다.</li>
        <li><b>어느 버전이 가장 잘 설명하는가?</b> ‘The writer wants to provide a convincing explanation for why …’ 답은 해설(commentary)입니다. 주장과 이어서 <i>어떻게</i> 또는 <i>왜</i>를 말합니다. 오답은 설명 없이 사실, 날짜, 관련된 요점을 덧붙입니다.</li>
      </ul>
      <p>그 밖에 흔한 유형으로는 어느 문장을 삭제해야 하는지(통일성을 깨는 문장), 문장이나 문단의 어떤 순서가 가장 논리적인지(각 단계가 앞선 단계에만 의존하는 순서)가 있습니다.</p>
      <p>문제는 언제나 글쓴이의 목표를 알려 줍니다. 고르기 전에 그 목표를 다시 읽고, 가장 그럴듯하게 들리는 선택지가 아니라 그 목표를 충족하는 선택지를 고르세요.</p>`,
    cam: { target: [ST.insert + 1.5, 0.4, 0], az: -12, el: 50, dist: 34 }, lit: 'newsent', look: {}, scene: 'insert',
    fig: "문장이 들어갈 자리",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const tr = s => M.TRANS[M.transAt(s).k];
const meth = k => M.METHODS.find(m => m.key === k);
const mp = (k, extra) => ({ text: `${meth(k).name}: ${meth(k).text}.${extra ? ` ${extra}` : ''}`, facts: () => [['in the CED list', meth(k).core ? 'yes' : "아니요: 흔한 추가 항목"]] });
const transPlate = t => ({ text: `${t.name}: ${t.rel}. 연결 표현: ${t.shape}.`, facts: () => [['transitions', t.words.join(', ')]] });
export const PLATES = {
  ground: { text: "논증 전체: 독자가 첫 문장부터 마지막 문장까지 건너가는 길.", facts: () => [["본문 문단", `${M.CLAIMS}`], ['steps', `${M.STEPS}`]] },
  evid: { text: "근거: 주장이 의지하는 사실, 예, 세부 내용, 인용. 근거만으로는 아무것도 증명하지 못하며, 해설이 이를 잇습니다.", facts: () => [['kinds', "사실, 통계, 일화, 관찰, 인용, 전문가의 견해"]] },
  claim: { text: "주장: 각 본문 문단의 요점으로, 논지를 향한 추론의 흐름에서 한 걸음입니다.", facts: () => [['claims', `${M.CLAIMS}`]] },
  thesis: { text: "논지: 추론의 흐름 전체가 정당화하는 입장. 처음에 나올 수도, 마지막에 도달할 수도 있습니다.", facts: () => [] },
  reader: { text: "한 단계씩 이끌려 가는 독자. 각 디딤돌은 앞의 디딤돌에서 닿을 수 있어야 합니다.", facts: s => [["디딤돌 위", `${Math.min(Math.floor(M.walkAt(M.U(s, 'path'))) + 1, M.STEPS)} of ${M.STEPS}`]] },
  ground2: { text: "같은 부분을 두 가지 순서로 놓은 두 논증.", facts: () => [] },
  first: { text: "논지 먼저: 글쓴이가 주장을 밝히고, 그것을 정당화하는 추론을 전개합니다. 처음부터 분명합니다.", facts: () => [['example', "페인, Common Sense: 사회는 축복, 정부는 필요악"]] },
  last: { text: "논지 나중: 글쓴이가 독자를 추론으로 이끌어 논지에 도달합니다. 회의적인 독자에게 좋습니다.", facts: () => [['example', "독립 선언문: 원칙, 사실, 그리고 “We, therefore …”"]] },
  ground3: { text: 'One body paragraph: a claim, evidence for it, and commentary explaining how the paragraph contributes to the reasoning.', facts: () => [] },
  cevid: { text: "근거: 글쓴이가 보여 줄 수 있는 것. 여기서는 텍스트에서 가져온 인용문.", facts: () => [["스스로 설명되는가?", 'no']] },
  cclaim: { text: "문단이 논증하는 주장이 근거 위에 있습니다. 독자는 그곳까지 실려 올라가야 합니다.", facts: () => [] },
  commentary: { text: 'Commentary: how and why this evidence supports this claim, and its significance for the line of reasoning.', facts: s => [["경사로 완성", `널빤지 ${M.PLANKS}개 중 ${Math.round(M.PLANKS * M.comU(M.U(s, 'commentary')).build)}개`]] },
  summary: { text: "요약: 근거를 다시 말하는 것. 한 바퀴 돌아 출발한 곳에서 끝납니다. 이는 B행의 1점 구간입니다.", facts: () => [["한 바퀴당 반복", `${M.SUMMARY_LAPS}`]] },
  creader: { text: "해설만으로 근거에서 주장으로 실려 가는 독자.", facts: () => [] },
  ground4: { text: "페인이 반박하려고 인용하는 논증: 미국은 영국 아래에서 번영했으니 계속 연결되어 있어야 한다.", facts: () => [["Paine", "“Nothing can be more fallacious than this kind of argument.”"]] },
  gstones: { text: "명시된 단계: 근거(번영했다)와 결론(그러니 남아야 한다).", facts: () => [] },
  missing: { text: "빠진 단계: 한때 도움이 된 것은 언제나 도움이 된다는 가정. 말로 드러내면 분명히 틀립니다. 우유로 잘 자란 아이도 고기가 필요합니다.", facts: s => [['now', M.gapU(M.U(s, 'gap')).fill > 0.5 ? "명시되어 드러남" : 'unstated']] },
  greader: { text: 'The reader stops where a step is missing: the argument is specious.', facts: () => [] },
  text: { text: "글 전체: 세 문단, 각 문단은 문장으로, 각 문장은 절로 이루어져 있습니다.", facts: () => [['sentences', `${M.PARAS.reduce((a, b) => a + b)}`]] },
  paras: { text: "문단: 각 문단은 하나의 주장을 전개합니다.", facts: () => [['paragraphs', `${M.PARAS.length}`]] },
  sents: { text: "문장, 각각 두 개의 절로 이루어짐.", facts: () => [] },
  stray: { text: "주제에서 벗어난 문장: 어쩌면 사실일 수 있지만 어떤 주장에도 쓰이지 않으므로 아무것도 이 문장과 이어지지 않습니다. 삭제하면 통일성이 회복됩니다.", facts: () => [['where', `${M.STRAY.para + 1}번째 문단, ${M.STRAY.sent + 1}번째 문장`]] },
  links: { text: 'Coherence: the logical links between ideas, at each level.', facts: s => { const l = M.LEVELS[M.part(s, 'levels', 3).k]; return [['level', l.name], ['', l.text]]; } },
  ground6: { text: "루스벨트의 네 가지 자유, 1941년 1월 6일.", facts: () => [['freedoms', `${M.FREEDOMS.length}`]] },
  ords: { text: "반복되는 틀: “The first is … The second is …”. 병렬 구조는 네 항목이 한 목록임을 나타냅니다.", facts: () => M.FREEDOMS.map(f => [f.ord.toLowerCase(), f.name]) },
  names: { text: "자유 그 자체: 각 문장에서 바뀌는 유일한 부분.", facts: () => M.FREEDOMS.map((f, i) => [`${i + 1}`, f.name]) },
  ends: { text: "반복되는 끝맺음이 모든 자유에 같은 범위를 줍니다. 네 번째는 “anywhere”라고 말합니다.", facts: () => M.FREEDOMS.map((f, i) => [`${i + 1}`, f.end]) },
  threadz: { text: 'Repetition and parallel structure develop the relationship between the sentences.', facts: () => [] },
  ground7: { text: "추론의 흐름: 일곱 개의 전환 표현으로 이어진 여덟 개의 생각.", facts: s => [['crossing', tr(s).name]] },
  ideas: { text: "생각들: 문장이나 문단. 그 사이의 전환 표현이 각각 앞의 것과 어떻게 관련되는지 말해 줍니다.", facts: () => [] },
  breader: { text: "한 번에 하나의 전환 표현을 건너는 독자.", facts: s => [['now', `${tr(s).name}: ${tr(s).words.slice(0, 3).join(', ')}`]] },
  ...Object.fromEntries(M.TRANS.map(t => [t.key, transPlate(t)])),
  shelf: { text: 'Methods of development: common approaches that develop and organize an argument’s reasoning and let the reader trace it.', facts: () => [["보이는 방법", `${M.METHODS.length}`], ['named in the course description', `${M.METHODS.filter(m => m.core).length}`]] },
  narr: mp('narr', 'Events in time order, then a reflection on their significance. Franklin: the whistle, then “Don’t give too much for the whistle.”'),
  desc: mp('desc', "트웨인이 강을 알기 전의 일몰."),
  defn: mp('defn', "뉴먼: 신사란 “one who never inflicts pain”."),
  comp: mp('comp', 'Like categories must be used. Twain: the same sunset, feature by feature, as beauty and as information.'),
  cause: mp('cause', "워싱턴: 당파 → 무질서 → 강력한 한 사람에 대한 바람 → 전제 정치."),
  class: mp('class', "하나의 원리로 분류하기. 정의로운 법과 부당한 법의 구별이 그 예입니다."),
  exem: mp('exem', "프랭클린의 사례 나열: 궁정 신하, 정치인, 구두쇠가 저마다 호루라기에 너무 많은 값을 치릅니다."),
  ground9: { text: "1863년 노동자들에게 한 강연에 나온 헉슬리의 과일 가게.", facts: () => [] },
  cases: { text: "사례: 먹어 본 사과 두 개, 각각 딱딱하고 초록색이며 신맛. 귀납은 여기서 일반화합니다.", facts: () => [['cases', `${M.APPLES.tried}`], ["헉슬리", "“a very small basis”"]] },
  law: { text: "일반 법칙: 귀납으로 얻어 연역의 전제로 쓰입니다.", facts: () => [['law', M.APPLES.law]] },
  newcase: { text: "새로운 사례: 소전제 “this apple is hard and green”.", facts: () => [] },
  verdict: { text: "삼단논법의 결론, 그리고 결정.", facts: () => [['conclusion', M.APPLES.verdict]] },
  ground10: { text: "마을 방조벽을 위한 논증(Atlas가 만든 예): 네 문단, 각각 한 번의 홍수에 관한 것.", facts: () => [] },
  cards: { text: "문단들. 높이는 각 문단이 주장을 얼마나 강하게 뒷받침하는지 보여 줍니다.", facts: s => [['order', M.arrW(M.U(s, 'arrange')) < 0.5 ? 'chronological' : "중요도순"], ...M.FLOOD.map(f => [f.name, `strength ${f.weight}`])] },
  strongest: { text: "가장 강한 문단: 중요도순에서 마지막에 놓이므로 독자가 가져가는 것이 됩니다.", facts: () => { const b = M.FLOOD.reduce((x, f) => f.weight > x.weight ? f : x); return [['paragraph', b.name]]; } },
  ground11: { text: "Atlas를 위해 쓴 번호 붙은 문장 일곱 개의 학생 초안.", facts: () => [] },
  draft: { text: "초안의 문장들을 순서대로. 새 문장은 그것이 설명하거나 되짚는 문장 뒤에 와야 합니다.", facts: () => [['sentences', `${M.DRAFT.n}`]] },
  newsent: { text: "추가할 문장. 2번 문장 뒤에 넣어 보면 거기에는 되짚을 것이 없고, 5번 문장 뒤에서는 맞습니다.", facts: () => [["가장 알맞은 자리", `${M.DRAFT.right}번 문장 뒤`]] },
};
