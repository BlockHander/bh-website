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
    kicker: "第 3 章", title: "推理與組織", sub: "推理脈絡、評述與轉承",
    body: `
      <p class="lede">論證不是一堆好論點的堆疊。它是一條路徑：每一步都必須通向下一步，而最後一步必須是論點。</p>
      <p>課程把這條路徑稱為<b>推理脈絡</b>（line of reasoning）：作者依序提出的各個主張，每一個都有證據支持、有評述說明，合在一起證成論點。用 CED 的話來說，它的核心概念是：‘Writers guide understanding of a text’s lines of reasoning and claims through that text’s organization and integration of evidence.’</p>
      <p>這張圖把論證畫成墊腳石。證據（藍色）通向主張；三個主張、三個主體段落，通向論點（紅色）。讀者一次踏過一塊石頭。如果少了一塊石頭，或兩塊石頭相隔太遠，讀者就會停下來。</p>
      <p>這一章涵蓋這項技能的兩個面向。閱讀（技能類別 5）：描述一條推理脈絡，並說明它是否支持論點；解釋組織如何創造統一性與連貫性；辨認發展方式。寫作（類別 6）：用評述建立推理脈絡，用轉承引導讀者，並選擇能推進你論證的發展方式。</p>
      <p>在考試中，推理與組織的題目佔選擇題（閱讀）的 ${E.read}，以及（寫作）的 ${E.write}。在 ${E.essays} 篇作文的每一篇中，評分項 B 佔 ${E.points} 分中的 ${E.rowB} 分，獎勵的是始終一致地解釋你的證據如何支持推理脈絡的評述。</p>`,
    cam: { target: [ST.path + 0.5, 2.2, 0], az: -8, el: 16, dist: 66 }, lit: 'thesis', look: {}, scene: 'path',
    fig: "一條推理脈絡",
  },
  {
    kicker: "5.A · 推理脈絡", title: "推理脈絡", sub: "論點在先，或最後才抵達論點",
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
    fig: "論點在先，論點在後",
  },
  {
    kicker: "6.A · 評述", title: "評述", sub: "說明證據如何證明主張",
    body: `
      <p class="lede">Evidence does not explain itself. <b>Commentary</b> is the writer’s explanation of how a piece of evidence supports a claim, and why it matters to the argument.</p>
      <p>The CED puts it in three statements: writers explain their reasoning through commentary that connects chosen evidence to a claim; commentary explains the significance and relevance of evidence in relation to the line of reasoning; and a body paragraph makes a claim, supports it with evidence, and provides commentary that explains how the paragraph contributes to the reasoning of the argument.</p>
      <p>Compare two versions of the same body paragraph (written for Atlas) about Paine’s line ‘The first a patron, the last a punisher’:</p>
      ${tbl(['', "作用"], [
        ["<b>摘要。</b> Paine says that society is a patron and government is a punisher. He compares the two of them.", "複述證據；結束在開始的地方"],
        ["<b>評述。</b> By pairing society and government in two four-word phrases, Paine makes the contrast sound like a rule, not an opinion: one gives, the other only corrects. A reader who accepts it has already accepted that government should be kept small, the premise Paine needs before he asks colonists to design their own.", "說明用字如何作用於讀者，並把它連到推理脈絡"],
      ])}
      <p>In the figure the evidence is a block on the ground and the claim a platform above it. Commentary (red) is the ramp built between them, plank by plank, and the reader walks up it. Summary only circles the evidence and comes back to where it started.</p>
      <p>A test for your own commentary: could the sentence be written by someone who had not read the passage? If it only repeats the passage, it is summary. Commentary answers ‘so what?’ and ‘how?’</p>`,
    cam: { target: [ST.commentary, 2.2, 0], az: -12, el: 16, dist: 48 }, lit: 'commentary', look: {}, scene: 'commentary',
    fig: "評述帶著讀者向上走",
  },
  {
    kicker: "5.A · 推理失敗的時候", title: "推理是否支持論點？", sub: "缺口，以及似是而非或不合邏輯的論證",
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
    fig: "一個缺少的步驟",
  },
  {
    kicker: "5.B · 統一性與連貫性", title: "統一性與連貫性", sub: "一條線，每個想法都連到下一個",
    body: `
      <p class="lede">Explain how the organization of a text creates unity and coherence and reflects a line of reasoning.</p>
      <p>A paragraph has <b>unity</b> when every sentence serves its claim. It has <b>coherence</b> when each idea leads logically to the next. The CED describes coherence at three levels:</p>
      ${tbl(['level', "連結了什麼"], M.LEVELS.map(l => [l.name.toLowerCase(), l.text]))}
      <p>The figure lights the links one level at a time: clause to clause inside each sentence, sentence to sentence inside each paragraph, then paragraph to paragraph across the text. One sentence (grey) is off topic. Nothing links to it, because it serves no claim: it breaks the paragraph’s unity.</p>
      <p>An example (written for Atlas): ‘(1) The library should open on Sundays. (2) Sunday is the only day many working parents can bring their children. (3) The building was designed in 1931. (4) Families who cannot come on weekdays now have no access at all.’ Sentence 3 is true but serves no claim; sentences 2 and 4 link, because both explain who needs Sunday hours. Deleting sentence 3 restores unity.</p>`,
    cam: { target: [ST.levels, 0.6, 0.4], az: -8, el: 48, dist: 36 }, lit: 'links', look: {}, scene: 'levels',
    fig: "三個層次的連貫性",
  },
  {
    kicker: "5.B · 重複與指涉", title: "重複、同義詞、代名詞、平行結構", sub: "把文章綁在一起的線",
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
    fig: "同一個框架上的四個句子",
  },
  {
    kicker: "6.B · 轉承", title: "轉承就是路標", sub: "顯示想法之間關係的字詞、片語與句子",
    body: `
      <p class="lede"><b>Transitional elements</b> ‘are words or other elements (phrases, clauses, sentences, or paragraphs) that assist in creating coherence among sentences, paragraphs, or sections in a text by showing relationships among ideas’.</p>
      <p>Each transition makes a promise about the next idea. The figure draws each as a bridge whose shape is that promise:</p>
      ${tbl(['relationship', 'transitions', "橋"], M.TRANS.map(t => [t.name, t.words.join(', '), t.shape]))}
      <p>Eisenhower turns twice in two sentences:</p>
      ${q("We recognize the imperative need for this development. Yet we must not fail to comprehend its grave implications.", "Dwight D. Eisenhower, farewell address, January 17, 1961")}
      <p>The first sentence concedes; ‘Yet’ turns to his real point. A transition can also be a whole sentence: his next section opens ‘Akin to, and largely responsible for the sweeping changes in our industrial-military posture, has been the technological revolution during recent decades’, which ties what came before to what follows.</p>
      <p>Transitions also introduce evidence and show how it relates to other ideas. The Declaration turns from principle to proof with a single transitional sentence: ‘To prove this, let Facts be submitted to a candid world.’</p>`,
    cam: { target: [ST.bridges, 1.2, 1.2], az: -8, el: 34, dist: 76 }, lit: 'contrast', look: {}, scene: 'bridges',
    fig: "每座橋的形狀都像它的關係",
  },
  {
    kicker: "5.C · 發展方式", title: "發展方式", sub: "發展並組織推理的常見方法",
    body: `
      <p class="lede">‘Methods of development are common approaches writers frequently use to develop and organize the reasoning of their arguments. A method of development provides an audience with the means to trace a writer’s reasoning’.</p>
      <p>The CED names ‘some typical methods’: narration, cause-effect, comparison-contrast, definition, and description. Its own teaching examples add classification, and every argument uses examples.</p>
      ${tbl(['method', "發展一個想法的方式是"], M.METHODS.map(m => [m.name + (m.core ? '' : ' *'), m.text]))}
      <p style="font-size: 14px; color: var(--muted)">* not in the course description’s list, but common, and worth recognizing.</p>
      <p>The figure sets them on one shelf, each a different paper machine: a strip of events with a reflection card, an object turned to show its features, a term inside a fence of features, two columns matched pair by pair, falling dominoes, things sorted into bins, a claim held up by examples.</p>
      <p>The exam asks you to recognize a method and explain how it serves the writer’s <i>purpose</i>. Name the method, then say what it lets the writer do: a definition sets the terms of a debate; a cause-effect chain makes a danger feel inevitable; a narrative makes an abstract point personal. Most arguments mix several.</p>`,
    cam: { target: [ST.shelf, 1.2, 0], az: -6, el: 18, dist: 100 }, lit: 'shelf', look: {}, scene: 'shelf',
    fig: "擺在同一個架子上的發展方式",
  },
  {
    kicker: "5.C · 敘事", title: "敘事", sub: "一段經驗，以及它的意義",
    body: `
      <p class="lede">‘When developing ideas through narration, writers offer details about real-life experiences and offer reflections and insights on the significance of those experiences’.</p>
      ${q("When I was a child of seven years old, my friends, on a holiday, filled my pocket with coppers. I went directly to a shop where they sold toys for children; and, being charmed with the sound of a <i>whistle</i>, that I met by the way in the hands of another boy, I voluntarily offered and gave all my money for one.", "班傑明·富蘭克林，‘The Whistle’，致布里永夫人（Madame Brillon）的信，1779 年 11 月")}
      <p>The story is specific: his age, the coppers, the shop, the boy he heard. His family tells him he paid four times what it was worth. Then comes the reflection: ‘This, however, was afterwards of use to me’. Whenever he was tempted to buy something unnecessary, he told himself not to give too much for the whistle.</p>
      <p>From there the essay turns to a run of cases (the courtier, the politician, the miser), each judged with the same phrase, and ends on the general claim:</p>
      ${q("In short, I conceive that great part of the miseries of mankind are brought upon them by the false estimates they have made of the value of things, and by their <i>giving too much for their whistles</i>.", "富蘭克林，‘The Whistle’")}
      <p>Narration gives the argument a memorable image; the reflection turns the image into a standard the reader can apply. In the figure the events light one by one along the strip, and the last stop is the standing card: the reflection.</p>`,
    cam: { target: [shelfX('narr'), 1.0, 0.4], az: -10, el: 20, dist: 18 }, lit: 'narr', look: {}, scene: 'shelf',
    fig: "先有事件，再有反思",
  },
  {
    kicker: "5.C · 因果", title: "因與果", sub: "一個原因及其後果，或多個原因及其結果",
    body: `
      <p class="lede">‘When developing ideas through cause-effect, writers present a cause, assert effects or consequences of that cause, or present a series of causes and the subsequent effect(s)’.</p>
      ${q("The alternate domination of one faction over another, sharpened by the spirit of revenge natural to party dissension, which in different ages and countries has perpetrated the most horrid enormities, is itself a frightful despotism. But this leads at length to a more formal and permanent despotism. The disorders and miseries which result gradually incline the minds of men to seek security and repose in the absolute power of an individual …", "喬治·華盛頓，告別演說，1796 年")}
      <p>Washington builds a chain, each link the cause of the next: parties take turns dominating; the disorder that results makes people long for security; they turn to one strong man; and ‘the chief of some prevailing faction’ rises ‘on the ruins of public liberty’. Like the dominoes in the figure, the first one falling makes the last one fall.</p>
      <p>The purpose is in the chain. Party spirit in 1796 looks like a nuisance; traced to its end, it is a road to tyranny. That is why ‘a wise people’ should ‘discourage and restrain it’.</p>
      <p>When you analyze a causal argument, check each link. A chain is only as strong as its weakest step, which is where a careful reader, or an opponent, will push.</p>`,
    cam: { target: [shelfX('cause'), 1.0, 0], az: -12, el: 18, dist: 17 }, lit: 'cause', look: {}, scene: 'shelf',
    fig: "每一環都是下一環的原因",
  },
  {
    kicker: "5.C · 比較與對比", title: "比較與對比", sub: "在同類範疇中比較",
    body: `
      <p class="lede">‘When developing ideas through comparison-contrast, writers present a category of comparison and then examine the similarities and/or differences between the objects of the comparison. When analyzing similarities and/or differences, like categories of comparison must be used’.</p>
      <p>In <i>Life on the Mississippi</i>, Twain describes a sunset as he saw it before he learned to pilot, then the same sunset as a pilot would read it, feature by feature:</p>
      ${q("This sun means that we are going to have wind to-morrow; that floating log means that the river is rising, small thanks to it; that slanting mark on the water refers to a bluff reef which is going to kill somebody’s steamboat one of these nights …", "馬克·吐溫，<i>Life on the Mississippi</i>，1883 年")}
      <p>The categories match: the sun, the log, the slanting mark, the ‘boils’, the dead tree appear in both versions, first as beauty, then as information. Because the categories are alike, the difference is entirely in the viewer, which is his point: ‘All the grace, the beauty, the poetry had gone out of the majestic river!’</p>
      <p>Paine’s contrast of society and government works the same way: origin (‘Society is produced by our wants, and government by our wickedness’), effect (one ‘promotes our happiness positively’, the other ‘negatively by restraining our vices’), role (‘The first a patron, the last a punisher’).</p>
      <p>A comparison in unlike categories (one thing’s cost against another’s beauty) proves nothing. In the figure the two columns are matched row by row, and the bar crosses one like pair at a time.</p>`,
    cam: { target: [shelfX('comp'), 0.8, 0], az: -8, el: 34, dist: 17 }, lit: 'comp', look: {}, scene: 'shelf',
    fig: "同類範疇，逐組對照",
  },
  {
    kicker: "5.C · 定義與描述", title: "定義與描述", sub: "事物是什麼，以及它像什麼",
    body: `
      <p class="lede">‘When developing ideas through a definition or description, writers relate the characteristics, features, or sensory details of an object or idea, sometimes using examples or illustrations’.</p>
      <p>A <b>definition</b> draws a boundary: these features are inside it, those are not. Arguments often turn on one, because whoever defines the term sets the terms of the debate. Newman defines a gentleman by what he does not do:</p>
      ${q("Hence it is that it is almost a definition of a gentleman to say he is one who never inflicts pain. This description is both refined and, as far as it goes, accurate.", "約翰·亨利·紐曼，<i>The Idea of a University</i>，第 VIII 講（1852 年）")}
      <p>He then illustrates it with a comparison (the gentleman is ‘like an easy chair or a good fire’) and a list of what he avoids: ‘all clashing of opinion, or collision of feeling, all restraint, or suspicion, or gloom, or resentment’. Note the qualifier ‘almost’: he offers the definition as nearly, not wholly, complete.</p>
      <p><b>Description</b> gives the sensory details of a thing. Twain’s sunset is all detail: ‘A broad expanse of the river was turned to blood; in the middle distance the red hue brightened into gold, through which a solitary log came floating, black and conspicuous’. The description is not decoration: it is what he loses, so its richness is the measure of the loss.</p>
      <p>In the figure the term sits inside a fence of defining features, and something that lacks them is turned away; beside it, an object turns to show its details.</p>`,
    cam: { target: [(shelfX('desc') + shelfX('defn')) / 2, 1.0, 0], az: -8, el: 22, dist: 24 }, lit: 'defn', look: {}, scene: 'shelf',
    fig: "一條界線，與一些細節",
  },
  {
    kicker: "5.A · 歸納與演繹推理", title: "歸納與演繹推理", sub: "從個案到通則，從通則到個案",
    body: `
      <p class="lede">One question to ask of any argument: ‘Does the writer’s reasoning proceed from an established claim, or does the reasoning advance toward a claim?’ The two directions have names.</p>
      <ul>
        <li><b>Inductive reasoning</b> moves from particular cases to a general conclusion. Its conclusion is only probable, and grows stronger with more, and more varied, cases.</li>
        <li><b>Deductive reasoning</b> moves from a general premise to a particular case. If the premises are true and the steps valid, the conclusion must be true.</li>
      </ul>
      <p>Thomas Huxley explained both to an audience of working men with a trip to a fruit shop:</p>
      ${q("You found that, in two experiences, hardness and greenness in apples went together with sourness. … you generalise the facts, and you expect to find sourness in apples where you get hardness and greenness. You found upon that a general law, that all hard and green apples are sour … you say, “All hard and green apples are sour; this apple is hard and green, therefore this apple is sour.”", "湯瑪斯·亨利·赫胥黎，‘On our Knowledge of the Causes of the Phenomena of Organic Nature’，1863 年")}
      <p>In the figure, ${M.APPLES.tried} tried apples (blue) send their evidence up to the law (red): induction. The law then comes down to the third apple, and to the verdict, ‘${M.APPLES.verdict}’: deduction. Huxley himself admits the induction rests on ‘a very small basis’; he strengthens it with more cases from Somersetshire, Normandy and North America.</p>
      <p>The Declaration is deductive: a general principle (when government destroys the people’s rights, they may abolish it), facts showing the king has done so, and the conclusion, ‘We, therefore …’. Paine’s opponents reasoned inductively from too few cases: one period of flourishing.</p>`,
    cam: { target: [ST.induct + 0.5, 2.6, 0], az: -8, el: 10, dist: 56 }, lit: 'law', look: {}, scene: 'induct',
    fig: "案例向上，通則向下",
  },
  {
    kicker: "6.A · 安排論證的順序", title: "安排論證的順序", sub: "段落的順序也是推理的一部分",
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
    fig: "同樣的段落，兩種順序",
  },
  {
    kicker: "6.C · 寫出你自己的推理脈絡", title: "寫出推理脈絡", sub: "依序提出主張，全程搭配評述，用方法推進論證",
    body: `
      <p class="lede">On all three essays, Row B of the rubric scores evidence and commentary together, from 0 to ${E.rowB}, and its top band asks you to <i>consistently</i> explain how the evidence supports a line of reasoning.</p>
      ${tbl(["評分項 B", "此級距的評述"], [
        ['1', "概述證據，但沒有說明它如何支持論證"],
        ['2', "說明了部分證據與論證的關係，但沒有建立推理脈絡，或推理脈絡有缺陷"],
        ['3', "說明一部分證據如何支持推理脈絡"],
        ['4', "始終如一地說明證據如何支持推理脈絡"],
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
    fig: "每一步都要有評述",
  },
  {
    kicker: "5.A · 閱讀題", title: "推理題：閱讀", sub: "考試如何考段落的組織方式",
    body: `
      <p class="lede">有關推理與組織的閱讀題，問的是文章中某個部分在論證裡<i>起什麼作用</i>，而不是它說了什麼。</p>
      <p>常見的題幹：</p>
      <ul>
        <li>‘In the fourth paragraph, the writer introduces a hypothetical scenario primarily to …’</li>
        <li>‘The writer criticizes the logic of those who … on the grounds that they have …’</li>
        <li>‘Which of the following best describes the function of the third paragraph in relation to the second?’</li>
        <li>‘The writer develops the argument in the passage primarily by …’（一種發展方式）</li>
        <li>‘The shift in the passage from … to … serves to …’</li>
      </ul>
      <p>有效的方法：</p>
      <ol>
        <li>閱讀時，在頁邊用一個動詞替每個段落寫下它的任務：<i>concedes</i>、<i>illustrates</i>、<i>defines</i>、<i>turns</i>、<i>concludes</i>。</li>
        <li>遇到 ‘primarily to’ 的題目，找出該部分所服務的主張。答案要說出那個作用，而不是其中的某個細節。</li>
        <li>排除那些對整篇文章為真、但對該部分不成立的選項，以及太強（‘proves’、‘refutes entirely’）或太窄的選項。</li>
        <li>留意轉折詞：‘But’、‘Yet’ 和 ‘however’ 標示推理改變方向的轉折點，題目常集中在那裡。</li>
      </ol>`,
    cam: { target: [ST.path + 1, 2.2, 0], az: 16, el: 22, dist: 64 }, lit: 'claim', look: {}, scene: 'path',
    fig: "每個部分的作用",
  },
  {
    kicker: "6.B · 寫作題", title: "推理題：寫作", sub: "轉折、位置、說明",
    body: `
      <p class="lede">寫作題會給一篇學生草稿，句子有編號，要你照作者的意圖修改。本章考三種題型。</p>
      <ul>
        <li><b>哪個轉折詞最好？</b>‘The writer wants to add a phrase at the beginning of sentence 5 to set up a comparison with the idea discussed in sentence 4.’ 一開始先別看選項。用自己的話說出第 5 句和第 4 句的關係（補充、對比、結果、舉例、讓步），再選出名稱符合那個關係的詞。錯誤選項通常是適用於另一種關係的好轉折詞。</li>
        <li><b>這個句子該放在哪裡？</b>‘The writer wants to add the following sentence to the third paragraph … Where would the sentence best be placed?’ 看新句子開頭的幾個字：代名詞（‘This means’、‘These’）或轉折詞必須指回某個具體的東西。把它放在它所說明的那個句子之後。圖中，新句子先試放在前面沒有任何東西可供說明的位置，然後移到合適的位置。</li>
        <li><b>哪個版本的說明最好？</b>‘The writer wants to provide a convincing explanation for why …’ 答案是評述（commentary）：它說出<i>如何</i>或<i>為什麼</i>，並與主張相連。錯誤答案只是加入一項事實、一個日期或相關的論點，卻沒有加以說明。</li>
      </ul>
      <p>另外也常考：該刪掉哪個句子（破壞統一性的那一句），以及哪種句子或段落的順序最合邏輯（每一步只依賴前面的步驟）。</p>
      <p>題目一定會告訴你作者的目標。選擇之前先重讀那個目標，選出達成目標的選項，而不是聽起來最順耳的那一個。</p>`,
    cam: { target: [ST.insert + 1.5, 0.4, 0], az: -12, el: 50, dist: 34 }, lit: 'newsent', look: {}, scene: 'insert',
    fig: "句子該放的位置",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const tr = s => M.TRANS[M.transAt(s).k];
const meth = k => M.METHODS.find(m => m.key === k);
const mp = (k, extra) => ({ text: `${meth(k).name}: ${meth(k).text}.${extra ? ` ${extra}` : ''}`, facts: () => [['in the CED list', meth(k).core ? 'yes' : "否：常見的補充"]] });
const transPlate = t => ({ text: `${t.name}：${t.rel}。連接：${t.shape}。`, facts: () => [['transitions', t.words.join(', ')]] });
export const PLATES = {
  ground: { text: "整個論證：讀者從第一句走到最後一句所跨越的路程。", facts: () => [["主體段落", `${M.CLAIMS}`], ['steps', `${M.STEPS}`]] },
  evid: { text: "證據：主張所依據的事實、例子、細節和引文。證據本身什麼也證明不了；要靠評述把它連起來。", facts: () => [['kinds', "事實、統計數據、軼事、觀察、引文、專家意見"]] },
  claim: { text: "主張：每個主體段落的重點，是通往論點的推理脈絡中的一步。", facts: () => [['claims', `${M.CLAIMS}`]] },
  thesis: { text: "論點：整條推理脈絡所證成的立場。它可以放在最前面，也可以到最後才得出。", facts: () => [] },
  reader: { text: "讀者，被一步步帶著走。每一塊踏石都必須能從上一塊走到。", facts: s => [["的一步", `${Math.min(Math.floor(M.walkAt(M.U(s, 'path'))) + 1, M.STEPS)} of ${M.STEPS}`]] },
  ground2: { text: "同樣的部分，兩種順序的兩個論證。", facts: () => [] },
  first: { text: "論點在前：作者先陳述主張，再展開證成它的推理。一開始就很清楚。", facts: () => [['example', "潘恩，Common Sense：社會是福祉，政府是必要之惡"]] },
  last: { text: "論點在後：作者帶領讀者走過推理，最後才得出論點。適合持懷疑態度的受眾。", facts: () => [['example', "《獨立宣言》：先有原則，再有事實，最後是 “We, therefore …”"]] },
  ground3: { text: 'One body paragraph: a claim, evidence for it, and commentary explaining how the paragraph contributes to the reasoning.', facts: () => [] },
  cevid: { text: "證據：作者能拿出來展示的東西。這裡是來自文本的一段引文。", facts: () => [["自己能說明自己嗎？", 'no']] },
  cclaim: { text: "段落所論證的主張，位在證據之上：必須把讀者一路帶上去。", facts: () => [] },
  commentary: { text: 'Commentary: how and why this evidence supports this claim, and its significance for the line of reasoning.', facts: s => [["斜坡已搭好", `${M.PLANKS} 塊踏板中的 ${Math.round(M.PLANKS * M.comU(M.U(s, 'commentary')).build)} 塊`]] },
  summary: { text: "摘要：把證據重述一遍。它繞了一圈，又回到起點：評分標準 B 列的 1 分級距。", facts: () => [["每圈繞行次數", `${M.SUMMARY_LAPS}`]] },
  creader: { text: "讀者，只靠評述才從證據被帶到主張。", facts: () => [] },
  ground4: { text: "潘恩引用來加以駁斥的一個論證：美洲在英國治下繁榮，所以必須維持連結。", facts: () => [["Paine", "“Nothing can be more fallacious than this kind of argument.”"]] },
  gstones: { text: "明說的步驟：證據（它很繁榮）與結論（所以必須維持）。", facts: () => [] },
  missing: { text: "缺少的一步：認定曾經有益的事就永遠有益的假設。把它明說出來，顯然是錯的：靠牛奶長大的孩子，仍然需要吃肉。", facts: s => [['now', M.gapU(M.U(s, 'gap')).fill > 0.5 ? "明說，並被揭穿" : 'unstated']] },
  greader: { text: 'The reader stops where a step is missing: the argument is specious.', facts: () => [] },
  text: { text: "一整篇文本：三個段落，每個段落由句子組成，每個句子由子句組成。", facts: () => [['sentences', `${M.PARAS.reduce((a, b) => a + b)}`]] },
  paras: { text: "段落：每個段落發展一項主張。", facts: () => [['paragraphs', `${M.PARAS.length}`]] },
  sents: { text: "句子，每句由兩個子句組成。", facts: () => [] },
  stray: { text: "一個離題的句子：也許是真的，卻不為任何主張服務，所以沒有任何東西與它相連。刪掉它就恢復了統一性。", facts: () => [['where', `第 ${M.STRAY.para + 1} 段，第 ${M.STRAY.sent + 1} 句`]] },
  links: { text: 'Coherence: the logical links between ideas, at each level.', facts: s => { const l = M.LEVELS[M.part(s, 'levels', 3).k]; return [['level', l.name], ['', l.text]]; } },
  ground6: { text: "羅斯福的四大自由，1941 年 1 月 6 日。", facts: () => [['freedoms', `${M.FREEDOMS.length}`]] },
  ords: { text: "重複的句型：“The first is … The second is …”：平行結構標示出同一份清單中的四個項目。", facts: () => M.FREEDOMS.map(f => [f.ord.toLowerCase(), f.name]) },
  names: { text: "自由本身：每個句子裡唯一變動的部分。", facts: () => M.FREEDOMS.map((f, i) => [`${i + 1}`, f.name]) },
  ends: { text: "重複的結尾讓每一項自由有相同的範圍。第四項說的是 “anywhere”。", facts: () => M.FREEDOMS.map((f, i) => [`${i + 1}`, f.end]) },
  threadz: { text: 'Repetition and parallel structure develop the relationship between the sentences.', facts: () => [] },
  ground7: { text: "一條推理脈絡：八個觀點，由七個轉折詞連接。", facts: s => [['crossing', tr(s).name]] },
  ideas: { text: "觀點：句子或段落。它們之間的轉折詞說明每一個與上一個有什麼關係。", facts: () => [] },
  breader: { text: "讀者，一次跨過一個轉折。", facts: s => [['now', `${tr(s).name}: ${tr(s).words.slice(0, 3).join(', ')}`]] },
  ...Object.fromEntries(M.TRANS.map(t => [t.key, transPlate(t)])),
  shelf: { text: 'Methods of development: common approaches that develop and organize an argument’s reasoning and let the reader trace it.', facts: () => [["所展示的方式", `${M.METHODS.length}`], ['named in the course description', `${M.METHODS.filter(m => m.core).length}`]] },
  narr: mp('narr', 'Events in time order, then a reflection on their significance. Franklin: the whistle, then “Don’t give too much for the whistle.”'),
  desc: mp('desc', "吐溫在學會這條河之前所見的日落。"),
  defn: mp('defn', "紐曼：紳士是 “one who never inflicts pain”。"),
  comp: mp('comp', 'Like categories must be used. Twain: the same sunset, feature by feature, as beauty and as information.'),
  cause: mp('cause', "華盛頓：派系 → 混亂 → 渴望一位強人 → 專制。"),
  class: mp('class', "依單一原則分類，如區分正義與不正義的法律。"),
  exem: mp('exem', "富蘭克林的一連串例子：朝臣、政客、守財奴，每個人都為了他的哨子付出太多。"),
  ground9: { text: "赫胥黎的水果店，出自 1863 年對工人的演講。", facts: () => [] },
  cases: { text: "案例：試吃過的兩顆蘋果，每顆都硬、青、酸。歸納從它們得出通則。", facts: () => [['cases', `${M.APPLES.tried}`], ["赫胥黎", "“a very small basis”"]] },
  law: { text: "通則，由歸納得出，並作為演繹的前提。", facts: () => [['law', M.APPLES.law]] },
  newcase: { text: "一個新案例：小前提，“this apple is hard and green”。", facts: () => [] },
  verdict: { text: "三段論的結論，以及決定。", facts: () => [['conclusion', M.APPLES.verdict]] },
  ground10: { text: "一個支持建造城鎮防洪牆的論證，為 Atlas 編寫：四個段落，每段談一次洪水。", facts: () => [] },
  cards: { text: "這些段落。高度表示各段對主張的支持力道。", facts: s => [['order', M.arrW(M.U(s, 'arrange')) < 0.5 ? 'chronological' : "重要性順序"], ...M.FLOOD.map(f => [f.name, `strength ${f.weight}`])] },
  strongest: { text: "最有力的段落：依重要性排在最後，所以是讀者帶走的那一個。", facts: () => { const b = M.FLOOD.reduce((x, f) => f.weight > x.weight ? f : x); return [['paragraph', b.name]]; } },
  ground11: { text: "一篇學生草稿，共七個有編號的句子，為 Atlas 編寫。", facts: () => [] },
  draft: { text: "草稿中依序排列的句子。新句子必須接在它所說明或回指的那個句子之後。", facts: () => [['sentences', `${M.DRAFT.n}`]] },
  newsent: { text: "要加入的句子。試放在第 2 句之後，它回指不到任何東西；放在第 5 句之後，就恰到好處。", facts: () => [["最適合的位置", `第 ${M.DRAFT.right} 句之後`]] },
};
