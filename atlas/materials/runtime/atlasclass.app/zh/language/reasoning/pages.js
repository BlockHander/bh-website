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
    kicker: "第 3 章", title: "推理与组织", sub: "推理思路、评述与过渡",
    body: `
      <p class="lede">论证不是一堆好观点的堆砌。它是一条路径：每一步都要通向下一步，最后一步必须是中心论点。</p>
      <p>课程把这条路径称为<b>推理思路</b>（line of reasoning）：作者按顺序提出的各个分论点，每个都有论据支持、有评述解释，合起来证明中心论点。用 CED 的话说，它的大概念是：‘Writers guide understanding of a text’s lines of reasoning and claims through that text’s organization and integration of evidence.’</p>
      <p>图中把一篇论证画成垫脚石。蓝色的论据通向分论点；三个分论点、三个主体段，通向红色的中心论点。读者一次踏过一块石头。如果少了一块石头，或者两块石头相隔太远，读者就停住了。</p>
      <p>本章涵盖这项技能的两个方面。阅读（技能类别 5）：描述一条推理思路，并说明它是否支持中心论点；解释组织如何形成统一与连贯；识别展开方式。写作（类别 6）：用评述构建推理思路，用过渡语引导读者，并选择能推进你论证的展开方式。</p>
      <p>在考试中，关于推理与组织的题目占选择题的 ${E.read}（阅读）和 ${E.write}（写作）。在 ${E.essays} 篇作文的每一篇中，Row B 占 ${E.points} 分中的 ${E.rowB} 分，奖励始终如一地解释你的论据如何支持推理思路的评述。</p>`,
    cam: { target: [ST.path + 0.5, 2.2, 0], az: -8, el: 16, dist: 66 }, lit: 'thesis', look: {}, scene: 'path',
    fig: "一条推理思路",
  },
  {
    kicker: "5.A · 推理思路", title: "论证思路", sub: "先给出中心论点，或最后才得出中心论点",
    body: `
      <p class="lede">A line of reasoning can run in either direction. The CED names both.</p>
      <ul>
        <li><b>Claim, then justify</b>: the writer states the thesis and then develops reasons for it. Paine opens <i>Common Sense</i> this way, with the position first:</li>
      </ul>
      ${q("Society in every state is a blessing, but government even in its best state is but a necessary evil; in its worst state an intolerable one …", "Thomas Paine, <i>Common Sense</i>, 1776")}
      <ul>
        <li><b>Reasoning, then the thesis</b>: the writer leads the reader through premises and evidence and arrives at the thesis at the end. The Declaration of Independence states its principles, lists ‘Facts … submitted to a candid world’, and only then concludes:</li>
      </ul>
      ${q("We, therefore, the Representatives of the united States of America … solemnly publish and declare, That these United Colonies are, and of Right ought to be Free and Independent States …", "Declaration of Independence, 1776")}
      <p>Thesis-first is clear and easy to follow. Thesis-last lets a skeptical audience accept each step before it sees where the steps lead.</p>
      <p>Either way, <b>the sequence of paragraphs reveals the line of reasoning</b>. To describe one, give each paragraph a job in a few words (‘sets out the principle’, ‘offers the evidence’, ‘answers the objection’, ‘draws the conclusion’) and say how each job depends on the one before it.</p>`,
    cam: { target: [ST.twoways, 1, 0], az: -4, el: 30, dist: 56 }, lit: 'last', look: {}, scene: 'twoways',
    fig: "中心论点在前，中心论点在后",
  },
  {
    kicker: "6.A · 评述", title: "评述（commentary）", sub: "解释论据如何证明分论点",
    body: `
      <p class="lede">Evidence does not explain itself. <b>Commentary</b> is the writer’s explanation of how a piece of evidence supports a claim, and why it matters to the argument.</p>
      <p>The CED puts it in three statements: writers explain their reasoning through commentary that connects chosen evidence to a claim; commentary explains the significance and relevance of evidence in relation to the line of reasoning; and a body paragraph makes a claim, supports it with evidence, and provides commentary that explains how the paragraph contributes to the reasoning of the argument.</p>
      <p>Compare two versions of the same body paragraph (written for Atlas) about Paine’s line ‘The first a patron, the last a punisher’:</p>
      ${tbl(['', "作用"], [
        ["<b>概述。</b> Paine says that society is a patron and government is a punisher. He compares the two of them.", "重述论据；结束时回到了起点"],
        ["<b>评述。</b> By pairing society and government in two four-word phrases, Paine makes the contrast sound like a rule, not an opinion: one gives, the other only corrects. A reader who accepts it has already accepted that government should be kept small, the premise Paine needs before he asks colonists to design their own.", "解释措辞如何作用于读者，并把它与推理思路联系起来"],
      ])}
      <p>In the figure the evidence is a block on the ground and the claim a platform above it. Commentary (red) is the ramp built between them, plank by plank, and the reader walks up it. Summary only circles the evidence and comes back to where it started.</p>
      <p>A test for your own commentary: could the sentence be written by someone who had not read the passage? If it only repeats the passage, it is summary. Commentary answers ‘so what?’ and ‘how?’</p>`,
    cam: { target: [ST.commentary, 2.2, 0], az: -12, el: 16, dist: 48 }, lit: 'commentary', look: {}, scene: 'commentary',
    fig: "评述把读者带上去",
  },
  {
    kicker: "5.A · 推理失效的时候", title: "推理是否支持中心论点？", sub: "缺口，以及牵强或不合逻辑的论证",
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
    fig: "缺失的一步",
  },
  {
    kicker: "5.B · 统一与连贯", title: "统一与连贯", sub: "一条线，每个观点都与下一个相连",
    body: `
      <p class="lede">Explain how the organization of a text creates unity and coherence and reflects a line of reasoning.</p>
      <p>A paragraph has <b>unity</b> when every sentence serves its claim. It has <b>coherence</b> when each idea leads logically to the next. The CED describes coherence at three levels:</p>
      ${tbl(['level', "连接什么"], M.LEVELS.map(l => [l.name.toLowerCase(), l.text]))}
      <p>The figure lights the links one level at a time: clause to clause inside each sentence, sentence to sentence inside each paragraph, then paragraph to paragraph across the text. One sentence (grey) is off topic. Nothing links to it, because it serves no claim: it breaks the paragraph’s unity.</p>
      <p>An example (written for Atlas): ‘(1) The library should open on Sundays. (2) Sunday is the only day many working parents can bring their children. (3) The building was designed in 1931. (4) Families who cannot come on weekdays now have no access at all.’ Sentence 3 is true but serves no claim; sentences 2 and 4 link, because both explain who needs Sunday hours. Deleting sentence 3 restores unity.</p>`,
    cam: { target: [ST.levels, 0.6, 0.4], az: -8, el: 48, dist: 36 }, lit: 'links', look: {}, scene: 'levels',
    fig: "三个层面的连贯",
  },
  {
    kicker: "5.B · 重复与指代", title: "重复、同义词、代词、平行结构", sub: "把一篇文章系在一起的线",
    body: `
      <p class="lede">‘Repetition, synonyms, pronoun references, and parallel structure may indicate or develop a relationship between elements of a text’.</p>
      ${q("In the future days, which we seek to make secure, we look forward to a world founded upon four essential human freedoms. The first is freedom of speech and expression—everywhere in the world. The second is freedom of every person to worship God in his own way—everywhere in the world. The third is freedom from want … everywhere in the world. The fourth is freedom from fear … anywhere in the world.", "Franklin D. Roosevelt，致国会的年度咨文，1941 年 1 月 6 日")}
      <ul>
        <li><b>Parallel structure</b>: four sentences built on one frame, ‘The first is … The second is …’. The reader sees at once that they are four items of one list, equal in rank.</li>
        <li><b>Repetition</b>: ‘everywhere in the world’ closes each sentence, so the scope of every freedom is the same. The fourth changes to ‘anywhere’: no nation should be able to commit aggression against any neighbor, anywhere.</li>
        <li><b>Pronoun reference</b> and <b>synonyms</b> point back without repeating: Eisenhower, having described ‘an immense military establishment and a large arms industry’, continues ‘We recognize the imperative need for <i>this development</i>.’</li>
      </ul>
      <p>In the figure, the frame (blue) and the repeated ending (red) are threaded together from sentence to sentence; only the middle of each sentence changes.</p>`,
    cam: { target: [ST.threads - 0.8, 0.6, 0], az: -4, el: 50, dist: 50 }, lit: 'ends', look: {}, scene: 'threads',
    fig: "同一个框架上的四个句子",
  },
  {
    kicker: "6.B · 过渡", title: "作为路标的过渡", sub: "显示观点之间关系的词、短语、句子",
    body: `
      <p class="lede"><b>Transitional elements</b> ‘are words or other elements (phrases, clauses, sentences, or paragraphs) that assist in creating coherence among sentences, paragraphs, or sections in a text by showing relationships among ideas’.</p>
      <p>Each transition makes a promise about the next idea. The figure draws each as a bridge whose shape is that promise:</p>
      ${tbl(['relationship', 'transitions', "桥"], M.TRANS.map(t => [t.name, t.words.join(', '), t.shape]))}
      <p>Eisenhower turns twice in two sentences:</p>
      ${q("We recognize the imperative need for this development. Yet we must not fail to comprehend its grave implications.", "Dwight D. Eisenhower，告别演说，1961 年 1 月 17 日")}
      <p>The first sentence concedes; ‘Yet’ turns to his real point. A transition can also be a whole sentence: his next section opens ‘Akin to, and largely responsible for the sweeping changes in our industrial-military posture, has been the technological revolution during recent decades’, which ties what came before to what follows.</p>
      <p>Transitions also introduce evidence and show how it relates to other ideas. The Declaration turns from principle to proof with a single transitional sentence: ‘To prove this, let Facts be submitted to a candid world.’</p>`,
    cam: { target: [ST.bridges, 1.2, 1.2], az: -8, el: 34, dist: 76 }, lit: 'contrast', look: {}, scene: 'bridges',
    fig: "每座桥的形状都与它所表示的关系相符",
  },
  {
    kicker: "5.C · 展开方式", title: "展开方式", sub: "展开并组织推理的常见方法",
    body: `
      <p class="lede">‘Methods of development are common approaches writers frequently use to develop and organize the reasoning of their arguments. A method of development provides an audience with the means to trace a writer’s reasoning’.</p>
      <p>The CED names ‘some typical methods’: narration, cause-effect, comparison-contrast, definition, and description. Its own teaching examples add classification, and every argument uses examples.</p>
      ${tbl(['method', "展开一个观点的方式是"], M.METHODS.map(m => [m.name + (m.core ? '' : ' *'), m.text]))}
      <p style="font-size: 14px; color: var(--muted)">* not in the course description’s list, but common, and worth recognizing.</p>
      <p>The figure sets them on one shelf, each a different paper machine: a strip of events with a reflection card, an object turned to show its features, a term inside a fence of features, two columns matched pair by pair, falling dominoes, things sorted into bins, a claim held up by examples.</p>
      <p>The exam asks you to recognize a method and explain how it serves the writer’s <i>purpose</i>. Name the method, then say what it lets the writer do: a definition sets the terms of a debate; a cause-effect chain makes a danger feel inevitable; a narrative makes an abstract point personal. Most arguments mix several.</p>`,
    cam: { target: [ST.shelf, 1.2, 0], az: -6, el: 18, dist: 100 }, lit: 'shelf', look: {}, scene: 'shelf',
    fig: "同一个架子上的展开方式",
  },
  {
    kicker: "5.C · 叙述", title: "叙述", sub: "一段经历，及其意义",
    body: `
      <p class="lede">‘When developing ideas through narration, writers offer details about real-life experiences and offer reflections and insights on the significance of those experiences’.</p>
      ${q("When I was a child of seven years old, my friends, on a holiday, filled my pocket with coppers. I went directly to a shop where they sold toys for children; and, being charmed with the sound of a <i>whistle</i>, that I met by the way in the hands of another boy, I voluntarily offered and gave all my money for one.", "本杰明·富兰克林,‘The Whistle’,致布里永夫人的信,1779 年 11 月")}
      <p>The story is specific: his age, the coppers, the shop, the boy he heard. His family tells him he paid four times what it was worth. Then comes the reflection: ‘This, however, was afterwards of use to me’. Whenever he was tempted to buy something unnecessary, he told himself not to give too much for the whistle.</p>
      <p>From there the essay turns to a run of cases (the courtier, the politician, the miser), each judged with the same phrase, and ends on the general claim:</p>
      ${q("In short, I conceive that great part of the miseries of mankind are brought upon them by the false estimates they have made of the value of things, and by their <i>giving too much for their whistles</i>.", "富兰克林,‘The Whistle’")}
      <p>Narration gives the argument a memorable image; the reflection turns the image into a standard the reader can apply. In the figure the events light one by one along the strip, and the last stop is the standing card: the reflection.</p>`,
    cam: { target: [shelfX('narr'), 1.0, 0.4], az: -10, el: 20, dist: 18 }, lit: 'narr', look: {}, scene: 'shelf',
    fig: "先是事件,然后是反思",
  },
  {
    kicker: "5.C · 因果", title: "因与果", sub: "一个原因及其后果,或多个原因及其结果",
    body: `
      <p class="lede">‘When developing ideas through cause-effect, writers present a cause, assert effects or consequences of that cause, or present a series of causes and the subsequent effect(s)’.</p>
      ${q("The alternate domination of one faction over another, sharpened by the spirit of revenge natural to party dissension, which in different ages and countries has perpetrated the most horrid enormities, is itself a frightful despotism. But this leads at length to a more formal and permanent despotism. The disorders and miseries which result gradually incline the minds of men to seek security and repose in the absolute power of an individual …", "乔治·华盛顿,《告别演说》(Farewell Address),1796 年")}
      <p>Washington builds a chain, each link the cause of the next: parties take turns dominating; the disorder that results makes people long for security; they turn to one strong man; and ‘the chief of some prevailing faction’ rises ‘on the ruins of public liberty’. Like the dominoes in the figure, the first one falling makes the last one fall.</p>
      <p>The purpose is in the chain. Party spirit in 1796 looks like a nuisance; traced to its end, it is a road to tyranny. That is why ‘a wise people’ should ‘discourage and restrain it’.</p>
      <p>When you analyze a causal argument, check each link. A chain is only as strong as its weakest step, which is where a careful reader, or an opponent, will push.</p>`,
    cam: { target: [shelfX('cause'), 1.0, 0], az: -12, el: 18, dist: 17 }, lit: 'cause', look: {}, scene: 'shelf',
    fig: "每个环节都是下一个环节的原因",
  },
  {
    kicker: "5.C · 比较与对比", title: "比较与对比", sub: "在同类的类别中",
    body: `
      <p class="lede">‘When developing ideas through comparison-contrast, writers present a category of comparison and then examine the similarities and/or differences between the objects of the comparison. When analyzing similarities and/or differences, like categories of comparison must be used’.</p>
      <p>In <i>Life on the Mississippi</i>, Twain describes a sunset as he saw it before he learned to pilot, then the same sunset as a pilot would read it, feature by feature:</p>
      ${q("This sun means that we are going to have wind to-morrow; that floating log means that the river is rising, small thanks to it; that slanting mark on the water refers to a bluff reef which is going to kill somebody’s steamboat one of these nights …", "马克·吐温,<i>Life on the Mississippi</i>,1883 年")}
      <p>The categories match: the sun, the log, the slanting mark, the ‘boils’, the dead tree appear in both versions, first as beauty, then as information. Because the categories are alike, the difference is entirely in the viewer, which is his point: ‘All the grace, the beauty, the poetry had gone out of the majestic river!’</p>
      <p>Paine’s contrast of society and government works the same way: origin (‘Society is produced by our wants, and government by our wickedness’), effect (one ‘promotes our happiness positively’, the other ‘negatively by restraining our vices’), role (‘The first a patron, the last a punisher’).</p>
      <p>A comparison in unlike categories (one thing’s cost against another’s beauty) proves nothing. In the figure the two columns are matched row by row, and the bar crosses one like pair at a time.</p>`,
    cam: { target: [shelfX('comp'), 0.8, 0], az: -8, el: 34, dist: 17 }, lit: 'comp', look: {}, scene: 'shelf',
    fig: "同类的类别,逐对比较",
  },
  {
    kicker: "5.C · 定义与描写", title: "定义与描写", sub: "一个事物是什么,又像什么",
    body: `
      <p class="lede">‘When developing ideas through a definition or description, writers relate the characteristics, features, or sensory details of an object or idea, sometimes using examples or illustrations’.</p>
      <p>A <b>definition</b> draws a boundary: these features are inside it, those are not. Arguments often turn on one, because whoever defines the term sets the terms of the debate. Newman defines a gentleman by what he does not do:</p>
      ${q("Hence it is that it is almost a definition of a gentleman to say he is one who never inflicts pain. This description is both refined and, as far as it goes, accurate.", "约翰·亨利·纽曼,<i>The Idea of a University</i>,第八讲(1852 年)")}
      <p>He then illustrates it with a comparison (the gentleman is ‘like an easy chair or a good fire’) and a list of what he avoids: ‘all clashing of opinion, or collision of feeling, all restraint, or suspicion, or gloom, or resentment’. Note the qualifier ‘almost’: he offers the definition as nearly, not wholly, complete.</p>
      <p><b>Description</b> gives the sensory details of a thing. Twain’s sunset is all detail: ‘A broad expanse of the river was turned to blood; in the middle distance the red hue brightened into gold, through which a solitary log came floating, black and conspicuous’. The description is not decoration: it is what he loses, so its richness is the measure of the loss.</p>
      <p>In the figure the term sits inside a fence of defining features, and something that lacks them is turned away; beside it, an object turns to show its details.</p>`,
    cam: { target: [(shelfX('desc') + shelfX('defn')) / 2, 1.0, 0], az: -8, el: 22, dist: 24 }, lit: 'defn', look: {}, scene: 'shelf',
    fig: "一条边界,以及细节",
  },
  {
    kicker: "5.A · 归纳推理与演绎推理", title: "归纳推理与演绎推理", sub: "从个案到规律,从规律到个案",
    body: `
      <p class="lede">One question to ask of any argument: ‘Does the writer’s reasoning proceed from an established claim, or does the reasoning advance toward a claim?’ The two directions have names.</p>
      <ul>
        <li><b>Inductive reasoning</b> moves from particular cases to a general conclusion. Its conclusion is only probable, and grows stronger with more, and more varied, cases.</li>
        <li><b>Deductive reasoning</b> moves from a general premise to a particular case. If the premises are true and the steps valid, the conclusion must be true.</li>
      </ul>
      <p>Thomas Huxley explained both to an audience of working men with a trip to a fruit shop:</p>
      ${q("You found that, in two experiences, hardness and greenness in apples went together with sourness. … you generalise the facts, and you expect to find sourness in apples where you get hardness and greenness. You found upon that a general law, that all hard and green apples are sour … you say, “All hard and green apples are sour; this apple is hard and green, therefore this apple is sour.”", "托马斯·亨利·赫胥黎,‘On our Knowledge of the Causes of the Phenomena of Organic Nature’,1863 年")}
      <p>In the figure, ${M.APPLES.tried} tried apples (blue) send their evidence up to the law (red): induction. The law then comes down to the third apple, and to the verdict, ‘${M.APPLES.verdict}’: deduction. Huxley himself admits the induction rests on ‘a very small basis’; he strengthens it with more cases from Somersetshire, Normandy and North America.</p>
      <p>The Declaration is deductive: a general principle (when government destroys the people’s rights, they may abolish it), facts showing the king has done so, and the conclusion, ‘We, therefore …’. Paine’s opponents reasoned inductively from too few cases: one period of flourishing.</p>`,
    cam: { target: [ST.induct + 0.5, 2.6, 0], az: -8, el: 10, dist: 56 }, lit: 'law', look: {}, scene: 'induct',
    fig: "个案向上,规律向下",
  },
  {
    kicker: "6.A · 安排论证", title: "安排论证", sub: "段落的顺序本身就是推理的一部分",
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
    fig: "同样的段落,两种顺序",
  },
  {
    kicker: "6.C · 写出你自己的推理思路", title: "写出推理思路", sub: "依次排列的主张、贯穿全文的评析、推进论证的方法",
    body: `
      <p class="lede">On all three essays, Row B of the rubric scores evidence and commentary together, from 0 to ${E.rowB}, and its top band asks you to <i>consistently</i> explain how the evidence supports a line of reasoning.</p>
      ${tbl(["Row B", "这一档的评析"], [
        ['1', "概述证据，但没有解释它如何支持论证"],
        ['2', "解释了部分论据与论证的关系,但没有建立推理思路,或推理思路有缺陷"],
        ['3', "解释了部分证据如何支持思路"],
        ['4', "始终如一地解释证据如何支持思路"],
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
    fig: "每一步都有评析",
  },
  {
    kicker: "5.A · 阅读题", title: "推理类题目:阅读", sub: "考试如何考查一篇文章的组织结构",
    body: `
      <p class="lede">关于推理与组织结构的阅读题,问的是文章的某一部分在论证中<i>起什么作用</i>,而不是它说了什么。</p>
      <p>典型的题干:</p>
      <ul>
        <li>‘In the fourth paragraph, the writer introduces a hypothetical scenario primarily to …’</li>
        <li>‘The writer criticizes the logic of those who … on the grounds that they have …’</li>
        <li>‘Which of the following best describes the function of the third paragraph in relation to the second?’</li>
        <li>‘The writer develops the argument in the passage primarily by …’(一种展开方法)</li>
        <li>‘The shift in the passage from … to … serves to …’</li>
      </ul>
      <p>一个行之有效的方法:</p>
      <ol>
        <li>阅读时,在页边用一个动词写下每个段落的任务:<i>concedes</i>(让步)、<i>illustrates</i>(举例说明)、<i>defines</i>(下定义)、<i>turns</i>(转折)、<i>concludes</i>(总结)。</li>
        <li>遇到 ‘primarily to’ 类题目,先找出这一部分所服务的主张(claim)。答案说的是这个作用,而不是其中的某个细节。</li>
        <li>排除那些对整篇文章成立、但对这一部分不成立的选项,以及过于绝对(‘proves’、‘refutes entirely’)或过于狭窄的选项。</li>
        <li>留意过渡:‘But’、‘Yet’ 和 ‘however’ 标出推理转向的地方,题目往往集中在那里。</li>
      </ol>`,
    cam: { target: [ST.path + 1, 2.2, 0], az: 16, el: 22, dist: 64 }, lit: 'claim', look: {}, scene: 'path',
    fig: "每个部分的作用",
  },
  {
    kicker: "6.B · 写作题", title: "推理类题目:写作", sub: "过渡、位置、解释",
    body: `
      <p class="lede">写作题给出一篇带编号句子的学生初稿,要求你按作者的意图修改。本章考查三类题目。</p>
      <ul>
        <li><b>哪个过渡最恰当?</b>‘The writer wants to add a phrase at the beginning of sentence 5 to set up a comparison with the idea discussed in sentence 4.’ 先不要看选项。用自己的话说出第 5 句与第 4 句的关系(补充、对比、结果、举例、让步),再选出点明这种关系的词。错误选项通常是适合另一种关系的好过渡词。</li>
        <li><b>这个句子应放在哪里?</b>‘The writer wants to add the following sentence to the third paragraph … Where would the sentence best be placed?’ 看新句子开头的几个词:代词(‘This means’、‘These’)或过渡词必须指回某个具体的内容。把它紧放在它所解释的句子之后。图中,新句子先试了一个前面没有可解释内容的位置,然后移到了合适的位置。</li>
        <li><b>哪个版本解释得最好?</b>‘The writer wants to provide a convincing explanation for why …’ 答案是评析(commentary):它说明<i>如何</i>或<i>为什么</i>,并与主张相连。错误答案只是添加一个事实、一个日期或一个相关的点,而没有加以解释。</li>
      </ul>
      <p>同样常见的还有:应该删去哪个句子(破坏统一性的那一句),以及哪种句子或段落的顺序最合乎逻辑(每一步只依赖于它前面各步的那一种)。</p>
      <p>题目总会告诉你作者的目标。选择之前把这个目标重读一遍,选能达到目标的选项,而不是听起来最好的那个。</p>`,
    cam: { target: [ST.insert + 1.5, 0.4, 0], az: -12, el: 50, dist: 34 }, lit: 'newsent', look: {}, scene: 'insert',
    fig: "句子适合放在哪里",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const tr = s => M.TRANS[M.transAt(s).k];
const meth = k => M.METHODS.find(m => m.key === k);
const mp = (k, extra) => ({ text: `${meth(k).name}: ${meth(k).text}.${extra ? ` ${extra}` : ''}`, facts: () => [['in the CED list', meth(k).core ? 'yes' : "否:常见的附加项"]] });
const transPlate = t => ({ text: `${t.name}:${t.rel}。衔接:${t.shape}。`, facts: () => [['transitions', t.words.join(', ')]] });
export const PLATES = {
  ground: { text: "整个论证:读者从第一句走到最后一句所跨越的路程。", facts: () => [["正文段落", `${M.CLAIMS}`], ['steps', `${M.STEPS}`]] },
  evid: { text: "论据(evidence):主张所依据的事实、例子、细节和引文。它本身什么也证明不了;要靠评析来连接。", facts: () => [['kinds', "事实、统计数据、轶事、观察、引文、专家观点"]] },
  claim: { text: "主张(claims):每个正文段落的要点,是通向论点(thesis)的推理思路中的一步。", facts: () => [['claims', `${M.CLAIMS}`]] },
  thesis: { text: "论点(thesis):整条推理思路所证明的立场。它可以放在开头,也可以在最后才得出。", facts: () => [] },
  reader: { text: "读者被一步步带领前行。每块石头都必须能从上一块走到。", facts: s => [["一步", `${Math.min(Math.floor(M.walkAt(M.U(s, 'path'))) + 1, M.STEPS)} of ${M.STEPS}`]] },
  ground2: { text: "两个论证,部件相同,顺序不同。", facts: () => [] },
  first: { text: "论点在前:作者先陈述主张,再展开证明它的推理。从一开始就清晰。", facts: () => [['example', "潘恩,《常识》(Common Sense):社会是福祉,政府是必要的恶"]] },
  last: { text: "论点在后:作者带领读者走过推理,最后得出论点。适合怀疑的受众。", facts: () => [['example', "《独立宣言》:先是原则,再是事实,最后是“We, therefore …”"]] },
  ground3: { text: 'One body paragraph: a claim, evidence for it, and commentary explaining how the paragraph contributes to the reasoning.', facts: () => [] },
  cevid: { text: "论据:作者能够展示的东西。这里是一段引自原文的引文。", facts: () => [["能自行说明吗?", 'no']] },
  cclaim: { text: "该段所论证的主张,位于论据之上:读者必须被带到那里。", facts: () => [] },
  commentary: { text: 'Commentary: how and why this evidence supports this claim, and its significance for the line of reasoning.', facts: s => [["斜坡已搭好", `${Math.round(M.PLANKS * M.comU(M.U(s, 'commentary')).build)} / ${M.PLANKS} 块木板`]] },
  summary: { text: "概述:重述论据。它兜了一圈,又回到起点:评分标准 B 行的 1 分档。", facts: () => [["每圈的圈数", `${M.SUMMARY_LAPS}`]] },
  creader: { text: "读者仅凭评析,从论据被带到主张。", facts: () => [] },
  ground4: { text: "潘恩引用并加以驳斥的一个论证:美洲在英国治下繁荣,所以必须继续与英国保持联系。", facts: () => [["Paine", "“Nothing can be more fallacious than this kind of argument.”"]] },
  gstones: { text: "所陈述的步骤:论据(它繁荣了)和结论(所以必须留下)。", facts: () => [] },
  missing: { text: "缺失的一步:认为曾经有益的东西将永远有益的假设。把它说出来,就明显是错的:靠牛奶长大的孩子仍然需要吃肉。", facts: s => [['now', M.gapU(M.U(s, 'gap')).fill > 0.5 ? "被说出来,也被揭穿" : 'unstated']] },
  greader: { text: 'The reader stops where a step is missing: the argument is specious.', facts: () => [] },
  text: { text: "一篇完整的文章:三个段落,每段由句子构成,每句由分句构成。", facts: () => [['sentences', `${M.PARAS.reduce((a, b) => a + b)}`]] },
  paras: { text: "段落:每段展开一个主张。", facts: () => [['paragraphs', `${M.PARAS.length}`]] },
  sents: { text: "句子,每句由两个分句构成。", facts: () => [] },
  stray: { text: "一个离题的句子:也许是真的,但它不服务于任何主张,所以没有什么与它相连。删去它,统一性就恢复了。", facts: () => [['where', `第 ${M.STRAY.para + 1} 段,第 ${M.STRAY.sent + 1} 句`]] },
  links: { text: 'Coherence: the logical links between ideas, at each level.', facts: s => { const l = M.LEVELS[M.part(s, 'levels', 3).k]; return [['level', l.name], ['', l.text]]; } },
  ground6: { text: "罗斯福的四大自由,1941 年 1 月 6 日。", facts: () => [['freedoms', `${M.FREEDOMS.length}`]] },
  ords: { text: "重复的框架:“The first is … The second is …”:平行结构标明这四项属于同一个列表。", facts: () => M.FREEDOMS.map(f => [f.ord.toLowerCase(), f.name]) },
  names: { text: "自由本身:每个句子中唯一变化的部分。", facts: () => M.FREEDOMS.map((f, i) => [`${i + 1}`, f.name]) },
  ends: { text: "重复的结尾使每一种自由的范围相同。第四个说的是“anywhere”。", facts: () => M.FREEDOMS.map((f, i) => [`${i + 1}`, f.end]) },
  threadz: { text: 'Repetition and parallel structure develop the relationship between the sentences.', facts: () => [] },
  ground7: { text: "一条推理思路:八个观点由七处过渡连接。", facts: s => [['crossing', tr(s).name]] },
  ideas: { text: "观点:句子或段落。它们之间的过渡说明每个观点与上一个是什么关系。", facts: () => [] },
  breader: { text: "读者,一次跨过一处过渡。", facts: s => [['now', `${tr(s).name}: ${tr(s).words.slice(0, 3).join(', ')}`]] },
  ...Object.fromEntries(M.TRANS.map(t => [t.key, transPlate(t)])),
  shelf: { text: 'Methods of development: common approaches that develop and organize an argument’s reasoning and let the reader trace it.', facts: () => [["所示方法", `${M.METHODS.length}`], ['named in the course description', `${M.METHODS.filter(m => m.core).length}`]] },
  narr: mp('narr', 'Events in time order, then a reflection on their significance. Franklin: the whistle, then “Don’t give too much for the whistle.”'),
  desc: mp('desc', "吐温在学会这条河之前所见的日落。"),
  defn: mp('defn', "纽曼:绅士是“one who never inflicts pain”。"),
  comp: mp('comp', 'Like categories must be used. Twain: the same sunset, feature by feature, as beauty and as information.'),
  cause: mp('cause', "华盛顿:派系 → 混乱 → 渴望一位强人 → 专制。"),
  class: mp('class', "按一个原则分类,比如区分正义的法律与不正义的法律。"),
  exem: mp('exem', "富兰克林的一连串事例:朝臣、政客、守财奴,每个人都为他的哨子付出太多。"),
  ground9: { text: "赫胥黎的水果店,出自 1863 年对工人的一次演讲。", facts: () => [] },
  cases: { text: "这些个案:试过的两个苹果,每个都是硬的、青的、酸的。归纳由此概括。", facts: () => [['cases', `${M.APPLES.tried}`], ["赫胥黎", "“a very small basis”"]] },
  law: { text: "一般规律,由归纳得到,并用作演绎的前提。", facts: () => [['law', M.APPLES.law]] },
  newcase: { text: "一个新个案:小前提,“this apple is hard and green”。", facts: () => [] },
  verdict: { text: "三段论的结论,以及决定。", facts: () => [['conclusion', M.APPLES.verdict]] },
  ground10: { text: "一篇支持修建城镇防洪墙的论证,为 Atlas 虚构:四个段落,每段讲一次洪水。", facts: () => [] },
  cards: { text: "这些段落。高度表示每段对主张的支持力度。", facts: s => [['order', M.arrW(M.U(s, 'arrange')) < 0.5 ? 'chronological' : "重要性顺序"], ...M.FLOOD.map(f => [f.name, `strength ${f.weight}`])] },
  strongest: { text: "最强的段落:按重要性顺序排在最后,所以读者带走的就是它。", facts: () => { const b = M.FLOOD.reduce((x, f) => f.weight > x.weight ? f : x); return [['paragraph', b.name]]; } },
  ground11: { text: "一篇学生初稿,共七个编号句子,为 Atlas 编写。", facts: () => [] },
  draft: { text: "初稿的句子按顺序排列。新句子必须紧跟它所解释或回指的那一句。", facts: () => [['sentences', `${M.DRAFT.n}`]] },
  newsent: { text: "要添加的句子。试放在第 2 句之后时,它在那里没有可回指的内容;放在第 5 句之后,就合适了。", facts: () => [["最佳位置", `第 ${M.DRAFT.right} 句之后`]] },
};
