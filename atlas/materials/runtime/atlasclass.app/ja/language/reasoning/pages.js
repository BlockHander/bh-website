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
    kicker: "第3章", title: "推論と構成", sub: "line of reasoning、commentary、transition",
    body: `
      <p class="lede">論証は、よい論点の山ではありません。道です。どの一歩も次の一歩につながっていなければならず、最後の一歩は thesis でなければなりません。</p>
      <p>この科目は、その道を<b>line of reasoning（論の筋道）</b>と呼びます。書き手が順に述べる claim で、それぞれが根拠に支えられ、commentary で説明され、合わせて thesis を正当化するものです。そのおおもとの考えを CED の言葉で言うと、‘Writers guide understanding of a text’s lines of reasoning and claims through that text’s organization and integration of evidence.’ です。</p>
      <p>図は、論証を飛び石として描きます。根拠（青）が claim へつながり、三つの claim、すなわち三つの本論の段落が thesis（赤）へつながります。読み手は、石を一つずつ渡ります。石が欠けていたり、二つの石が離れすぎていたりすると、読み手は止まります。</p>
      <p>この章は、このスキルの両面を扱います。読解（skill category 5）：line of reasoning を述べ、それが thesis を支えているかを説明し、構成がどのように統一性とまとまりをつくるかを説明し、展開の方法を見分けます。作文（category 6）：commentary で line of reasoning を築き、transition（つなぎ）で読み手を導き、論証を進める展開の方法を選びます。</p>
      <p>試験では、推論と構成の問題は、選択問題で ${E.read}（読解）、${E.write}（作文）を占めます。${E.essays} 本のエッセイそれぞれで、${E.points} 点のうち ${E.rowB} 点を占める Row B は、根拠が line of reasoning をどう支えるかを一貫して説明する commentary を評価します。</p>`,
    cam: { target: [ST.path + 0.5, 2.2, 0], az: -8, el: 16, dist: 66 }, lit: 'thesis', look: {}, scene: 'path',
    fig: "line of reasoning",
  },
  {
    kicker: "5.A · line of reasoning", title: "Line of reasoning", sub: "thesis を先に置く、または thesis にたどり着く",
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
    fig: "thesis が先、thesis が最後",
  },
  {
    kicker: "6.A · commentary", title: "Commentary(解説)", sub: "根拠がなぜ claim を証明するかを説明する",
    body: `
      <p class="lede">Evidence does not explain itself. <b>Commentary</b> is the writer’s explanation of how a piece of evidence supports a claim, and why it matters to the argument.</p>
      <p>The CED puts it in three statements: writers explain their reasoning through commentary that connects chosen evidence to a claim; commentary explains the significance and relevance of evidence in relation to the line of reasoning; and a body paragraph makes a claim, supports it with evidence, and provides commentary that explains how the paragraph contributes to the reasoning of the argument.</p>
      <p>Compare two versions of the same body paragraph (written for Atlas) about Paine’s line ‘The first a patron, the last a punisher’:</p>
      ${tbl(['', "働き"], [
        ["<b>Summary.</b> Paine says that society is a patron and government is a punisher. He compares the two of them.", "根拠を言い直しただけで、出発点に戻る"],
        ["<b>Commentary.</b> By pairing society and government in two four-word phrases, Paine makes the contrast sound like a rule, not an opinion: one gives, the other only corrects. A reader who accepts it has already accepted that government should be kept small, the premise Paine needs before he asks colonists to design their own.", "言葉づかいが読み手にどう働くかを説明し、line of reasoning に結びつける"],
      ])}
      <p>In the figure the evidence is a block on the ground and the claim a platform above it. Commentary (red) is the ramp built between them, plank by plank, and the reader walks up it. Summary only circles the evidence and comes back to where it started.</p>
      <p>A test for your own commentary: could the sentence be written by someone who had not read the passage? If it only repeats the passage, it is summary. Commentary answers ‘so what?’ and ‘how?’</p>`,
    cam: { target: [ST.commentary, 2.2, 0], az: -12, el: 16, dist: 48 }, lit: 'commentary', look: {}, scene: 'commentary',
    fig: "Commentary が読み手を上へ運ぶ",
  },
  {
    kicker: "5.A · 推論が崩れるとき", title: "推論は thesis を支えているか", sub: "すき間、そしてもっともらしいが論理の通らない論証",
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
    fig: "欠けた一歩",
  },
  {
    kicker: "5.B · 統一性とまとまり", title: "統一性とまとまり", sub: "一本の線で、どの考えも次の考えにつながる",
    body: `
      <p class="lede">Explain how the organization of a text creates unity and coherence and reflects a line of reasoning.</p>
      <p>A paragraph has <b>unity</b> when every sentence serves its claim. It has <b>coherence</b> when each idea leads logically to the next. The CED describes coherence at three levels:</p>
      ${tbl(['level', "つながるもの"], M.LEVELS.map(l => [l.name.toLowerCase(), l.text]))}
      <p>The figure lights the links one level at a time: clause to clause inside each sentence, sentence to sentence inside each paragraph, then paragraph to paragraph across the text. One sentence (grey) is off topic. Nothing links to it, because it serves no claim: it breaks the paragraph’s unity.</p>
      <p>An example (written for Atlas): ‘(1) The library should open on Sundays. (2) Sunday is the only day many working parents can bring their children. (3) The building was designed in 1931. (4) Families who cannot come on weekdays now have no access at all.’ Sentence 3 is true but serves no claim; sentences 2 and 4 link, because both explain who needs Sunday hours. Deleting sentence 3 restores unity.</p>`,
    cam: { target: [ST.levels, 0.6, 0.4], az: -8, el: 48, dist: 36 }, lit: 'links', look: {}, scene: 'levels',
    fig: "三つのレベルでのまとまり",
  },
  {
    kicker: "5.B · 繰り返しと照応", title: "繰り返し、類義語、代名詞、並列構造", sub: "文章を結びつける糸",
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
    fig: "一つの枠でできた四つの文",
  },
  {
    kicker: "6.B · transition", title: "道しるべとしての transition", sub: "考えどうしの関係を示す語、句、文",
    body: `
      <p class="lede"><b>Transitional elements</b> ‘are words or other elements (phrases, clauses, sentences, or paragraphs) that assist in creating coherence among sentences, paragraphs, or sections in a text by showing relationships among ideas’.</p>
      <p>Each transition makes a promise about the next idea. The figure draws each as a bridge whose shape is that promise:</p>
      ${tbl(['relationship', 'transitions', "橋"], M.TRANS.map(t => [t.name, t.words.join(', '), t.shape]))}
      <p>Eisenhower turns twice in two sentences:</p>
      ${q("We recognize the imperative need for this development. Yet we must not fail to comprehend its grave implications.", "Dwight D. Eisenhower, farewell address, January 17, 1961")}
      <p>The first sentence concedes; ‘Yet’ turns to his real point. A transition can also be a whole sentence: his next section opens ‘Akin to, and largely responsible for the sweeping changes in our industrial-military posture, has been the technological revolution during recent decades’, which ties what came before to what follows.</p>
      <p>Transitions also introduce evidence and show how it relates to other ideas. The Declaration turns from principle to proof with a single transitional sentence: ‘To prove this, let Facts be submitted to a candid world.’</p>`,
    cam: { target: [ST.bridges, 1.2, 1.2], az: -8, el: 34, dist: 76 }, lit: 'contrast', look: {}, scene: 'bridges',
    fig: "関係の形をした、それぞれの橋",
  },
  {
    kicker: "5.C · 展開の方法", title: "展開の方法", sub: "推論を展開し、組み立てるよくある方法",
    body: `
      <p class="lede">‘Methods of development are common approaches writers frequently use to develop and organize the reasoning of their arguments. A method of development provides an audience with the means to trace a writer’s reasoning’.</p>
      <p>The CED names ‘some typical methods’: narration, cause-effect, comparison-contrast, definition, and description. Its own teaching examples add classification, and every argument uses examples.</p>
      ${tbl(['method', "それを通して考えを展開する"], M.METHODS.map(m => [m.name + (m.core ? '' : ' *'), m.text]))}
      <p style="font-size: 14px; color: var(--muted)">* not in the course description’s list, but common, and worth recognizing.</p>
      <p>The figure sets them on one shelf, each a different paper machine: a strip of events with a reflection card, an object turned to show its features, a term inside a fence of features, two columns matched pair by pair, falling dominoes, things sorted into bins, a claim held up by examples.</p>
      <p>The exam asks you to recognize a method and explain how it serves the writer’s <i>purpose</i>. Name the method, then say what it lets the writer do: a definition sets the terms of a debate; a cause-effect chain makes a danger feel inevitable; a narrative makes an abstract point personal. Most arguments mix several.</p>`,
    cam: { target: [ST.shelf, 1.2, 0], az: -6, el: 18, dist: 100 }, lit: 'shelf', look: {}, scene: 'shelf',
    fig: "一つの棚に並んだ展開の方法",
  },
  {
    kicker: "5.C · 語り", title: "語り", sub: "経験と、その意味",
    body: `
      <p class="lede">‘When developing ideas through narration, writers offer details about real-life experiences and offer reflections and insights on the significance of those experiences’.</p>
      ${q("When I was a child of seven years old, my friends, on a holiday, filled my pocket with coppers. I went directly to a shop where they sold toys for children; and, being charmed with the sound of a <i>whistle</i>, that I met by the way in the hands of another boy, I voluntarily offered and gave all my money for one.", "Benjamin Franklin, ‘The Whistle’, letter to Madame Brillon, November 1779")}
      <p>The story is specific: his age, the coppers, the shop, the boy he heard. His family tells him he paid four times what it was worth. Then comes the reflection: ‘This, however, was afterwards of use to me’. Whenever he was tempted to buy something unnecessary, he told himself not to give too much for the whistle.</p>
      <p>From there the essay turns to a run of cases (the courtier, the politician, the miser), each judged with the same phrase, and ends on the general claim:</p>
      ${q("In short, I conceive that great part of the miseries of mankind are brought upon them by the false estimates they have made of the value of things, and by their <i>giving too much for their whistles</i>.", "Franklin, ‘The Whistle’")}
      <p>Narration gives the argument a memorable image; the reflection turns the image into a standard the reader can apply. In the figure the events light one by one along the strip, and the last stop is the standing card: the reflection.</p>`,
    cam: { target: [shelfX('narr'), 1.0, 0.4], az: -10, el: 20, dist: 18 }, lit: 'narr', look: {}, scene: 'shelf',
    fig: "出来事、そして省察",
  },
  {
    kicker: "5.C · 原因と結果", title: "原因と結果", sub: "原因とその結果、または複数の原因とその影響",
    body: `
      <p class="lede">‘When developing ideas through cause-effect, writers present a cause, assert effects or consequences of that cause, or present a series of causes and the subsequent effect(s)’.</p>
      ${q("The alternate domination of one faction over another, sharpened by the spirit of revenge natural to party dissension, which in different ages and countries has perpetrated the most horrid enormities, is itself a frightful despotism. But this leads at length to a more formal and permanent despotism. The disorders and miseries which result gradually incline the minds of men to seek security and repose in the absolute power of an individual …", "George Washington, Farewell Address, 1796")}
      <p>Washington builds a chain, each link the cause of the next: parties take turns dominating; the disorder that results makes people long for security; they turn to one strong man; and ‘the chief of some prevailing faction’ rises ‘on the ruins of public liberty’. Like the dominoes in the figure, the first one falling makes the last one fall.</p>
      <p>The purpose is in the chain. Party spirit in 1796 looks like a nuisance; traced to its end, it is a road to tyranny. That is why ‘a wise people’ should ‘discourage and restrain it’.</p>
      <p>When you analyze a causal argument, check each link. A chain is only as strong as its weakest step, which is where a careful reader, or an opponent, will push.</p>`,
    cam: { target: [shelfX('cause'), 1.0, 0], az: -12, el: 18, dist: 17 }, lit: 'cause', look: {}, scene: 'shelf',
    fig: "各輪が次の輪の原因",
  },
  {
    kicker: "5.C · 比較と対照", title: "比較と対照", sub: "同じ種類の項目で",
    body: `
      <p class="lede">‘When developing ideas through comparison-contrast, writers present a category of comparison and then examine the similarities and/or differences between the objects of the comparison. When analyzing similarities and/or differences, like categories of comparison must be used’.</p>
      <p>In <i>Life on the Mississippi</i>, Twain describes a sunset as he saw it before he learned to pilot, then the same sunset as a pilot would read it, feature by feature:</p>
      ${q("This sun means that we are going to have wind to-morrow; that floating log means that the river is rising, small thanks to it; that slanting mark on the water refers to a bluff reef which is going to kill somebody’s steamboat one of these nights …", "Mark Twain, <i>Life on the Mississippi</i>, 1883")}
      <p>The categories match: the sun, the log, the slanting mark, the ‘boils’, the dead tree appear in both versions, first as beauty, then as information. Because the categories are alike, the difference is entirely in the viewer, which is his point: ‘All the grace, the beauty, the poetry had gone out of the majestic river!’</p>
      <p>Paine’s contrast of society and government works the same way: origin (‘Society is produced by our wants, and government by our wickedness’), effect (one ‘promotes our happiness positively’, the other ‘negatively by restraining our vices’), role (‘The first a patron, the last a punisher’).</p>
      <p>A comparison in unlike categories (one thing’s cost against another’s beauty) proves nothing. In the figure the two columns are matched row by row, and the bar crosses one like pair at a time.</p>`,
    cam: { target: [shelfX('comp'), 0.8, 0], az: -8, el: 34, dist: 17 }, lit: 'comp', look: {}, scene: 'shelf',
    fig: "同じ種類の項目を組ごとに",
  },
  {
    kicker: "5.C · 定義と描写", title: "定義と描写", sub: "それが何であるか、どのようなものか",
    body: `
      <p class="lede">‘When developing ideas through a definition or description, writers relate the characteristics, features, or sensory details of an object or idea, sometimes using examples or illustrations’.</p>
      <p>A <b>definition</b> draws a boundary: these features are inside it, those are not. Arguments often turn on one, because whoever defines the term sets the terms of the debate. Newman defines a gentleman by what he does not do:</p>
      ${q("Hence it is that it is almost a definition of a gentleman to say he is one who never inflicts pain. This description is both refined and, as far as it goes, accurate.", "John Henry Newman, <i>The Idea of a University</i>, Discourse VIII (1852)")}
      <p>He then illustrates it with a comparison (the gentleman is ‘like an easy chair or a good fire’) and a list of what he avoids: ‘all clashing of opinion, or collision of feeling, all restraint, or suspicion, or gloom, or resentment’. Note the qualifier ‘almost’: he offers the definition as nearly, not wholly, complete.</p>
      <p><b>Description</b> gives the sensory details of a thing. Twain’s sunset is all detail: ‘A broad expanse of the river was turned to blood; in the middle distance the red hue brightened into gold, through which a solitary log came floating, black and conspicuous’. The description is not decoration: it is what he loses, so its richness is the measure of the loss.</p>
      <p>In the figure the term sits inside a fence of defining features, and something that lacks them is turned away; beside it, an object turns to show its details.</p>`,
    cam: { target: [(shelfX('desc') + shelfX('defn')) / 2, 1.0, 0], az: -8, el: 22, dist: 24 }, lit: 'defn', look: {}, scene: 'shelf',
    fig: "境界線と細部",
  },
  {
    kicker: "5.A · 帰納的推論と演繹的推論", title: "帰納的推論と演繹的推論", sub: "事例から規則へ、規則から事例へ",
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
    fig: "事例は上へ、法則は下へ",
  },
  {
    kicker: "6.A · 議論の配列", title: "議論の配列", sub: "段落の順序は推論の一部",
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
    fig: "同じ段落、2通りの順序",
  },
  {
    kicker: "6.C · 自分の推論の筋道を書く", title: "推論の筋道を書く", sub: "順序立てた主張、全体にわたる解説、それを進める方法",
    body: `
      <p class="lede">On all three essays, Row B of the rubric scores evidence and commentary together, from 0 to ${E.rowB}, and its top band asks you to <i>consistently</i> explain how the evidence supports a line of reasoning.</p>
      ${tbl(["Row B", "この段階の解説"], [
        ['1', "根拠を要約しているが、それが論証をどう支えるかを説明していない"],
        ['2', "一部の証拠が議論とどう関係するかは説明するが、推論の筋道が確立されていないか、誤っている"],
        ['3', "根拠の一部が論証の筋道をどう支えるかを説明している"],
        ['4', "根拠が論証の筋道をどう支えるかを、一貫して説明している"],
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
    fig: "すべての段階に解説を",
  },
  {
    kicker: "5.A · 読解問題", title: "推論の問題：読解", sub: "試験が文章の構成について問うこと",
    body: `
      <p class="lede">推論と構成についての読解問題は、文章の一部が議論の中で何を<i>しているか</i>を問います。何と言っているかではありません。</p>
      <p>典型的な設問文は次のとおりです。</p>
      <ul>
        <li>‘In the fourth paragraph, the writer introduces a hypothetical scenario primarily to …’</li>
        <li>‘The writer criticizes the logic of those who … on the grounds that they have …’</li>
        <li>‘Which of the following best describes the function of the third paragraph in relation to the second?’</li>
        <li>‘The writer develops the argument in the passage primarily by …’（展開の方法）</li>
        <li>‘The shift in the passage from … to … serves to …’</li>
      </ul>
      <p>有効な方法は次のとおりです。</p>
      <ol>
        <li>読みながら、各段落の役割を余白に動詞で書く：<i>concedes</i>、<i>illustrates</i>、<i>defines</i>、<i>turns</i>、<i>concludes</i>。</li>
        <li>‘primarily to’ の問いでは、その部分が仕える主張を探します。答えはその機能を述べるもので、中の細部ではありません。</li>
        <li>文章全体には当てはまってもその部分には当てはまらない選択肢、強すぎる（‘proves’、‘refutes entirely’）選択肢、狭すぎる選択肢を消します。</li>
        <li>つなぎに注意します。‘But’、‘Yet’、‘however’ は推論が向きを変える転換点を示し、問いはそこに集まります。</li>
      </ol>`,
    cam: { target: [ST.path + 1, 2.2, 0], az: 16, el: 22, dist: 64 }, lit: 'claim', look: {}, scene: 'path',
    fig: "各部分のはたらき",
  },
  {
    kicker: "6.B · 作文問題", title: "推論の問題：作文", sub: "つなぎ、配置、説明",
    body: `
      <p class="lede">作文問題は、番号付きの文からなる生徒の下書きを示し、書き手の望みどおりに修正するよう求めます。この章では3種類が出ます。</p>
      <ul>
        <li><b>どのつなぎが最適か。</b>‘The writer wants to add a phrase at the beginning of sentence 5 to set up a comparison with the idea discussed in sentence 4.’ まず選択肢は無視します。5番目の文が4番目の文とどう関係するか（追加、対比、結果、例示、譲歩）を自分の言葉で言い、その関係を表す語を選びます。誤答はたいてい別の関係に合う良いつなぎです。</li>
        <li><b>文はどこに入れるか。</b>‘The writer wants to add the following sentence to the third paragraph … Where would the sentence best be placed?’ 新しい文の最初の語を見ます。代名詞（‘This means’、‘These’）やつなぎは、具体的な何かを指し戻さなければなりません。説明する文の直後に置きます。図では、新しい文が、説明すべきものが前にない位置を試し、合う位置へ移ります。</li>
        <li><b>どの版が最もよく説明しているか。</b>‘The writer wants to provide a convincing explanation for why …’ 答えは解説です。主張に結びつけて<i>どのように</i>、<i>なぜ</i>を述べます。誤答は事実、日付、関連する点を足すだけで説明しません。</li>
      </ul>
      <p>ほかによく出るのは、どの文を削除するか（まとまりを壊す文）と、文や段落のどの順序が最も論理的か（各段階が前の段階だけに依存する順序）です。</p>
      <p>問いは必ず書き手の目標を教えてくれます。選ぶ前にその目標を読み直し、最も良く聞こえるものではなく、目標を満たす選択肢を選びましょう。</p>`,
    cam: { target: [ST.insert + 1.5, 0.4, 0], az: -12, el: 50, dist: 34 }, lit: 'newsent', look: {}, scene: 'insert',
    fig: "文が収まる場所",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const tr = s => M.TRANS[M.transAt(s).k];
const meth = k => M.METHODS.find(m => m.key === k);
const mp = (k, extra) => ({ text: `${meth(k).name}: ${meth(k).text}.${extra ? ` ${extra}` : ''}`, facts: () => [['in the CED list', meth(k).core ? 'yes' : "いいえ：よくある追加"]] });
const transPlate = t => ({ text: `${t.name}：${t.rel}。つなぎ：${t.shape}。`, facts: () => [['transitions', t.words.join(', ')]] });
export const PLATES = {
  ground: { text: "議論全体：読み手が最初の文から最後の文まで渡るもの。", facts: () => [["本論段落", `${M.CLAIMS}`], ['steps', `${M.STEPS}`]] },
  evid: { text: "証拠：主張が拠って立つ事実、例、細部、引用。それだけでは何も証明せず、解説がつなぎます。", facts: () => [['kinds', "事実、統計、逸話、観察、引用、専門家の見解"]] },
  claim: { text: "主張：各本論段落の要点で、論旨に向かう推論の筋道の1段階。", facts: () => [['claims', `${M.CLAIMS}`]] },
  thesis: { text: "論旨：推論の筋道全体が正当化する立場。最初に来ることも、最後に到達することもあります。", facts: () => [] },
  reader: { text: "読み手が1段ずつ導かれる。各飛び石は前の石から届かなければならない。", facts: s => [["段階", `${Math.min(Math.floor(M.walkAt(M.U(s, 'path'))) + 1, M.STEPS)} of ${M.STEPS}`]] },
  ground2: { text: "同じ部分を2通りの順序にした2つの議論。", facts: () => [] },
  first: { text: "論旨が先：書き手は主張を述べてから、それを正当化する推論を展開する。最初から明快。", facts: () => [['example', "ペイン、Common Sense：社会は恵み、政府は必要悪"]] },
  last: { text: "論旨が後：書き手は読み手を推論に導き、論旨に到達する。懐疑的な聴衆に向く。", facts: () => [['example', "独立宣言：原則、事実、そして “We, therefore …”"]] },
  ground3: { text: 'One body paragraph: a claim, evidence for it, and commentary explaining how the paragraph contributes to the reasoning.', facts: () => [] },
  cevid: { text: "証拠：書き手が示せるもの。ここでは本文からの引用。", facts: () => [["自己説明できる？", 'no']] },
  cclaim: { text: "段落が論じる主張は証拠の上にある。読み手はそこまで運び上げられなければならない。", facts: () => [] },
  commentary: { text: 'Commentary: how and why this evidence supports this claim, and its significance for the line of reasoning.', facts: s => [["スロープ完成", `${M.PLANKS}枚中${Math.round(M.PLANKS * M.comU(M.U(s, 'commentary')).build)}枚の板`]] },
  summary: { text: "要約：証拠を言い直すだけ。ぐるりと回って出発点で終わる：B行の1点の段階。", facts: () => [["1周あたりの回数", `${M.SUMMARY_LAPS}`]] },
  creader: { text: "読み手は、解説だけによって証拠から主張へ運ばれる。", facts: () => [] },
  ground4: { text: "ペインが反駁するために引用する議論：アメリカはイギリスのもとで栄えたのだから、つながったままであるべきだ。", facts: () => [["Paine", "“Nothing can be more fallacious than this kind of argument.”"]] },
  gstones: { text: "述べられた段階：証拠（栄えた）と結論（だから残るべき）。", facts: () => [] },
  missing: { text: "欠けた段階：かつて役立ったものは常に役立つという前提。言葉にすれば明らかに誤り：乳で育った子どもにも、やはり肉が要る。", facts: s => [['now', M.gapU(M.U(s, 'gap')).fill > 0.5 ? "言葉にされ、暴かれる" : 'unstated']] },
  greader: { text: 'The reader stops where a step is missing: the argument is specious.', facts: () => [] },
  text: { text: "全体の文章：3つの段落、それぞれが文から、それぞれの文が節からなる。", facts: () => [['sentences', `${M.PARAS.reduce((a, b) => a + b)}`]] },
  paras: { text: "段落：それぞれが1つの主張を展開する。", facts: () => [['paragraphs', `${M.PARAS.length}`]] },
  sents: { text: "文：それぞれ2つの節からなる。", facts: () => [] },
  stray: { text: "主題から外れた文：おそらく真だが、どの主張にも仕えず、何もつながらない。削除すると統一が戻る。", facts: () => [['where', `段落${M.STRAY.para + 1}、文${M.STRAY.sent + 1}`]] },
  links: { text: 'Coherence: the logical links between ideas, at each level.', facts: s => { const l = M.LEVELS[M.part(s, 'levels', 3).k]; return [['level', l.name], ['', l.text]]; } },
  ground6: { text: "ルーズベルトの四つの自由、1941年1月6日。", facts: () => [['freedoms', `${M.FREEDOMS.length}`]] },
  ords: { text: "繰り返される枠：“The first is … The second is …”：平行構造が1つのリストの4項目を示す。", facts: () => M.FREEDOMS.map(f => [f.ord.toLowerCase(), f.name]) },
  names: { text: "自由そのもの：各文で変わる唯一の部分。", facts: () => M.FREEDOMS.map((f, i) => [`${i + 1}`, f.name]) },
  ends: { text: "繰り返される結びは、どの自由にも同じ範囲を与える。4つ目は “anywhere” と言う。", facts: () => M.FREEDOMS.map((f, i) => [`${i + 1}`, f.end]) },
  threadz: { text: 'Repetition and parallel structure develop the relationship between the sentences.', facts: () => [] },
  ground7: { text: "推論の筋道：7つのつなぎで結ばれた8つの考え。", facts: s => [['crossing', tr(s).name]] },
  ideas: { text: "考え：文または段落。その間のつなぎが、それぞれが前のものとどう関係するかを示す。", facts: () => [] },
  breader: { text: "読み手が、つなぎを1つずつ渡っていく。", facts: s => [['now', `${tr(s).name}: ${tr(s).words.slice(0, 3).join(', ')}`]] },
  ...Object.fromEntries(M.TRANS.map(t => [t.key, transPlate(t)])),
  shelf: { text: 'Methods of development: common approaches that develop and organize an argument’s reasoning and let the reader trace it.', facts: () => [["示した方法の数", `${M.METHODS.length}`], ['named in the course description', `${M.METHODS.filter(m => m.core).length}`]] },
  narr: mp('narr', 'Events in time order, then a reflection on their significance. Franklin: the whistle, then “Don’t give too much for the whistle.”'),
  desc: mp('desc', "水先案内を学ぶ前のトウェインの夕日。"),
  defn: mp('defn', "ニューマン：紳士とは “one who never inflicts pain”。"),
  comp: mp('comp', 'Like categories must be used. Twain: the same sunset, feature by feature, as beauty and as information.'),
  cause: mp('cause', "ワシントン：党派 → 無秩序 → 1人の強い人物への願い → 専制。"),
  class: mp('class', "正しい法と不正な法の区別のように、1つの原理で分類する。"),
  exem: mp('exem', "フランクリンの一連の例：廷臣、政治家、守銭奴。いずれも笛に払いすぎている。"),
  ground9: { text: "ハクスリーの果物屋。1863年の労働者向け講演より。", facts: () => [] },
  cases: { text: "事例：試した2つのリンゴ、どちらも硬くて緑で酸っぱい。帰納はそこから一般化する。", facts: () => [['cases', `${M.APPLES.tried}`], ["ハクスリー", "“a very small basis”"]] },
  law: { text: "帰納で得られ、演繹の前提として使われる一般法則。", facts: () => [['law', M.APPLES.law]] },
  newcase: { text: "新しい事例：小前提 “this apple is hard and green”。", facts: () => [] },
  verdict: { text: "三段論法の結論と、決定。", facts: () => [['conclusion', M.APPLES.verdict]] },
  ground10: { text: "町の洪水防壁を求める議論（Atlas用に作った例）：4つの段落、それぞれが1回の洪水について。", facts: () => [] },
  cards: { text: "段落。高さは、それぞれが主張をどれだけ強く支えるかを示す。", facts: s => [['order', M.arrW(M.U(s, 'arrange')) < 0.5 ? 'chronological' : "重要度順"], ...M.FLOOD.map(f => [f.name, `strength ${f.weight}`])] },
  strongest: { text: "最も強い段落：重要度順では最後なので、読み手が持ち帰るもの。", facts: () => { const b = M.FLOOD.reduce((x, f) => f.weight > x.weight ? f : x); return [['paragraph', b.name]]; } },
  ground11: { text: "7つの番号付きの文からなる生徒の下書き（Atlas用に作成）。", facts: () => [] },
  draft: { text: "下書きの文を順に。新しい文は、それが説明する、または指し戻す文の次に来なければならない。", facts: () => [['sentences', `${M.DRAFT.n}`]] },
  newsent: { text: "追加する文。2番目の文の後に試すと、そこには指し戻すものがない。5番目の文の後なら収まる。", facts: () => [["最適な位置", `${M.DRAFT.right}番目の文の後`]] },
};
