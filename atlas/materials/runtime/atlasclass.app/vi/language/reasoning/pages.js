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
    kicker: "Chương 3", title: "Lập luận và tổ chức bài viết", sub: "mạch lập luận, phần bình luận và các từ nối",
    body: `
      <p class="lede">Một lập luận không phải là một đống ý hay. Nó là một con đường: mỗi bước phải dẫn tới bước tiếp theo, và bước cuối phải là luận đề.</p>
      <p>Khóa học gọi con đường đó là <b>mạch lập luận</b> (line of reasoning): các luận điểm người viết đưa ra, theo thứ tự, mỗi luận điểm được dẫn chứng ủng hộ và được phần bình luận giải thích, cùng nhau biện minh cho luận đề. Ý tưởng lớn của nó, theo lời CED: ‘Writers guide understanding of a text’s lines of reasoning and claims through that text’s organization and integration of evidence.’</p>
      <p>Hình vẽ một lập luận như những viên đá lát đường. Dẫn chứng (màu xanh) dẫn tới một luận điểm; ba luận điểm, ba đoạn thân bài, dẫn tới luận đề (màu đỏ). Người đọc bước qua từng viên đá một. Nếu thiếu một viên, hoặc hai viên cách nhau quá xa, người đọc dừng lại.</p>
      <p>Chương này bao quát cả hai mặt của kỹ năng. Đọc (nhóm kỹ năng 5): mô tả một mạch lập luận và nói nó có ủng hộ luận đề hay không, giải thích cách tổ chức tạo ra sự thống nhất và mạch lạc, và nhận ra các phương thức triển khai. Viết (nhóm 6): xây dựng một mạch lập luận với phần bình luận, dẫn dắt người đọc bằng các từ nối, và chọn các phương thức triển khai thúc đẩy lập luận của bạn.</p>
      <p>Trong kỳ thi, các câu hỏi về lập luận và tổ chức chiếm ${E.read} phần trắc nghiệm (đọc) và ${E.write} (viết). Trong mỗi bài trong ${E.essays} bài luận, Hàng B, ${E.rowB} trong ${E.points} điểm, thưởng cho phần bình luận giải thích nhất quán dẫn chứng của bạn ủng hộ một mạch lập luận như thế nào.</p>`,
    cam: { target: [ST.path + 0.5, 2.2, 0], az: -8, el: 16, dist: 66 }, lit: 'thesis', look: {}, scene: 'path',
    fig: "Một mạch lập luận",
  },
  {
    kicker: "5.A · mạch lập luận", title: "Mạch lập luận", sub: "luận đề trước, hoặc luận đề đi tới sau",
    body: `
      <p class="lede">A line of reasoning can run in either direction. The CED names both.</p>
      <ul>
        <li><b>Claim, then justify</b>: the writer states the thesis and then develops reasons for it. Paine opens <i>Common Sense</i> this way, with the position first:</li>
      </ul>
      ${q("Society in every state is a blessing, but government even in its best state is but a necessary evil; in its worst state an intolerable one …", "Thomas Paine, <i>Common Sense</i>, 1776")}
      <ul>
        <li><b>Reasoning, then the thesis</b>: the writer leads the reader through premises and evidence and arrives at the thesis at the end. The Declaration of Independence states its principles, lists ‘Facts … submitted to a candid world’, and only then concludes:</li>
      </ul>
      ${q("We, therefore, the Representatives of the united States of America … solemnly publish and declare, That these United Colonies are, and of Right ought to be Free and Independent States …", "Tuyên ngôn Độc lập, 1776")}
      <p>Thesis-first is clear and easy to follow. Thesis-last lets a skeptical audience accept each step before it sees where the steps lead.</p>
      <p>Either way, <b>the sequence of paragraphs reveals the line of reasoning</b>. To describe one, give each paragraph a job in a few words (‘sets out the principle’, ‘offers the evidence’, ‘answers the objection’, ‘draws the conclusion’) and say how each job depends on the one before it.</p>`,
    cam: { target: [ST.twoways, 1, 0], az: -4, el: 30, dist: 56 }, lit: 'last', look: {}, scene: 'twoways',
    fig: "Luận đề trước, luận đề sau",
  },
  {
    kicker: "6.A · phần bình luận", title: "Bình luận", sub: "giải thích dẫn chứng chứng minh luận điểm như thế nào",
    body: `
      <p class="lede">Evidence does not explain itself. <b>Commentary</b> is the writer’s explanation of how a piece of evidence supports a claim, and why it matters to the argument.</p>
      <p>The CED puts it in three statements: writers explain their reasoning through commentary that connects chosen evidence to a claim; commentary explains the significance and relevance of evidence in relation to the line of reasoning; and a body paragraph makes a claim, supports it with evidence, and provides commentary that explains how the paragraph contributes to the reasoning of the argument.</p>
      <p>Compare two versions of the same body paragraph (written for Atlas) about Paine’s line ‘The first a patron, the last a punisher’:</p>
      ${tbl(['', "tác dụng"], [
        ["<b>Tóm tắt.</b> Paine says that society is a patron and government is a punisher. He compares the two of them.", "nhắc lại dẫn chứng; kết thúc ở chỗ nó bắt đầu"],
        ["<b>Phần bình luận.</b> By pairing society and government in two four-word phrases, Paine makes the contrast sound like a rule, not an opinion: one gives, the other only corrects. A reader who accepts it has already accepted that government should be kept small, the premise Paine needs before he asks colonists to design their own.", "giải thích cách lời văn tác động lên người đọc, và nối nó với mạch lập luận"],
      ])}
      <p>In the figure the evidence is a block on the ground and the claim a platform above it. Commentary (red) is the ramp built between them, plank by plank, and the reader walks up it. Summary only circles the evidence and comes back to where it started.</p>
      <p>A test for your own commentary: could the sentence be written by someone who had not read the passage? If it only repeats the passage, it is summary. Commentary answers ‘so what?’ and ‘how?’</p>`,
    cam: { target: [ST.commentary, 2.2, 0], az: -12, el: 16, dist: 48 }, lit: 'commentary', look: {}, scene: 'commentary',
    fig: "Phần bình luận đưa người đọc đi lên",
  },
  {
    kicker: "5.A · khi lập luận hỏng", title: "Lập luận có ủng hộ luận đề không?", sub: "những lỗ hổng, và các lập luận chỉ bề ngoài đúng hoặc phi logic",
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
    fig: "Một bước còn thiếu",
  },
  {
    kicker: "5.B · sự thống nhất và mạch lạc", title: "Thống nhất và mạch lạc", sub: "một đường thẳng, mỗi ý nối với ý tiếp theo",
    body: `
      <p class="lede">Explain how the organization of a text creates unity and coherence and reflects a line of reasoning.</p>
      <p>A paragraph has <b>unity</b> when every sentence serves its claim. It has <b>coherence</b> when each idea leads logically to the next. The CED describes coherence at three levels:</p>
      ${tbl(['level', "điều nối chúng"], M.LEVELS.map(l => [l.name.toLowerCase(), l.text]))}
      <p>The figure lights the links one level at a time: clause to clause inside each sentence, sentence to sentence inside each paragraph, then paragraph to paragraph across the text. One sentence (grey) is off topic. Nothing links to it, because it serves no claim: it breaks the paragraph’s unity.</p>
      <p>An example (written for Atlas): ‘(1) The library should open on Sundays. (2) Sunday is the only day many working parents can bring their children. (3) The building was designed in 1931. (4) Families who cannot come on weekdays now have no access at all.’ Sentence 3 is true but serves no claim; sentences 2 and 4 link, because both explain who needs Sunday hours. Deleting sentence 3 restores unity.</p>`,
    cam: { target: [ST.levels, 0.6, 0.4], az: -8, el: 48, dist: 36 }, lit: 'links', look: {}, scene: 'levels',
    fig: "Sự mạch lạc ở ba cấp",
  },
  {
    kicker: "5.B · lặp lại và quy chiếu", title: "Lặp lại, từ đồng nghĩa, đại từ, cấu trúc song song", sub: "những sợi chỉ buộc một văn bản lại với nhau",
    body: `
      <p class="lede">‘Repetition, synonyms, pronoun references, and parallel structure may indicate or develop a relationship between elements of a text’.</p>
      ${q("In the future days, which we seek to make secure, we look forward to a world founded upon four essential human freedoms. The first is freedom of speech and expression—everywhere in the world. The second is freedom of every person to worship God in his own way—everywhere in the world. The third is freedom from want … everywhere in the world. The fourth is freedom from fear … anywhere in the world.", "Franklin D. Roosevelt, thông điệp thường niên gửi Quốc hội, 6 tháng 1 năm 1941")}
      <ul>
        <li><b>Parallel structure</b>: four sentences built on one frame, ‘The first is … The second is …’. The reader sees at once that they are four items of one list, equal in rank.</li>
        <li><b>Repetition</b>: ‘everywhere in the world’ closes each sentence, so the scope of every freedom is the same. The fourth changes to ‘anywhere’: no nation should be able to commit aggression against any neighbor, anywhere.</li>
        <li><b>Pronoun reference</b> and <b>synonyms</b> point back without repeating: Eisenhower, having described ‘an immense military establishment and a large arms industry’, continues ‘We recognize the imperative need for <i>this development</i>.’</li>
      </ul>
      <p>In the figure, the frame (blue) and the repeated ending (red) are threaded together from sentence to sentence; only the middle of each sentence changes.</p>`,
    cam: { target: [ST.threads - 0.8, 0.6, 0], az: -4, el: 50, dist: 50 }, lit: 'ends', look: {}, scene: 'threads',
    fig: "Bốn câu trên một khung",
  },
  {
    kicker: "6.B · các từ nối", title: "Từ nối như biển chỉ đường", sub: "từ, cụm từ, câu cho thấy các ý liên hệ với nhau thế nào",
    body: `
      <p class="lede"><b>Transitional elements</b> ‘are words or other elements (phrases, clauses, sentences, or paragraphs) that assist in creating coherence among sentences, paragraphs, or sections in a text by showing relationships among ideas’.</p>
      <p>Each transition makes a promise about the next idea. The figure draws each as a bridge whose shape is that promise:</p>
      ${tbl(['relationship', 'transitions', "cây cầu"], M.TRANS.map(t => [t.name, t.words.join(', '), t.shape]))}
      <p>Eisenhower turns twice in two sentences:</p>
      ${q("We recognize the imperative need for this development. Yet we must not fail to comprehend its grave implications.", "Dwight D. Eisenhower, Diễn văn từ biệt, 17 tháng 1 năm 1961")}
      <p>The first sentence concedes; ‘Yet’ turns to his real point. A transition can also be a whole sentence: his next section opens ‘Akin to, and largely responsible for the sweeping changes in our industrial-military posture, has been the technological revolution during recent decades’, which ties what came before to what follows.</p>
      <p>Transitions also introduce evidence and show how it relates to other ideas. The Declaration turns from principle to proof with a single transitional sentence: ‘To prove this, let Facts be submitted to a candid world.’</p>`,
    cam: { target: [ST.bridges, 1.2, 1.2], az: -8, el: 34, dist: 76 }, lit: 'contrast', look: {}, scene: 'bridges',
    fig: "Mỗi cây cầu có hình dạng như mối quan hệ của nó",
  },
  {
    kicker: "5.C · các phương thức triển khai", title: "Các phương thức triển khai", sub: "những cách thường gặp để phát triển và tổ chức lập luận",
    body: `
      <p class="lede">‘Methods of development are common approaches writers frequently use to develop and organize the reasoning of their arguments. A method of development provides an audience with the means to trace a writer’s reasoning’.</p>
      <p>The CED names ‘some typical methods’: narration, cause-effect, comparison-contrast, definition, and description. Its own teaching examples add classification, and every argument uses examples.</p>
      ${tbl(['method', "triển khai một ý qua"], M.METHODS.map(m => [m.name + (m.core ? '' : ' *'), m.text]))}
      <p style="font-size: 14px; color: var(--muted)">* not in the course description’s list, but common, and worth recognizing.</p>
      <p>The figure sets them on one shelf, each a different paper machine: a strip of events with a reflection card, an object turned to show its features, a term inside a fence of features, two columns matched pair by pair, falling dominoes, things sorted into bins, a claim held up by examples.</p>
      <p>The exam asks you to recognize a method and explain how it serves the writer’s <i>purpose</i>. Name the method, then say what it lets the writer do: a definition sets the terms of a debate; a cause-effect chain makes a danger feel inevitable; a narrative makes an abstract point personal. Most arguments mix several.</p>`,
    cam: { target: [ST.shelf, 1.2, 0], az: -6, el: 18, dist: 100 }, lit: 'shelf', look: {}, scene: 'shelf',
    fig: "Các phương thức triển khai trên một cái kệ",
  },
  {
    kicker: "5.C · kể chuyện", title: "Người kể chuyện", sub: "một trải nghiệm, và ý nghĩa của nó",
    body: `
      <p class="lede">‘When developing ideas through narration, writers offer details about real-life experiences and offer reflections and insights on the significance of those experiences’.</p>
      ${q("When I was a child of seven years old, my friends, on a holiday, filled my pocket with coppers. I went directly to a shop where they sold toys for children; and, being charmed with the sound of a <i>whistle</i>, that I met by the way in the hands of another boy, I voluntarily offered and gave all my money for one.", "Benjamin Franklin, ‘The Whistle’, letter to Madame Brillon, November 1779")}
      <p>The story is specific: his age, the coppers, the shop, the boy he heard. His family tells him he paid four times what it was worth. Then comes the reflection: ‘This, however, was afterwards of use to me’. Whenever he was tempted to buy something unnecessary, he told himself not to give too much for the whistle.</p>
      <p>From there the essay turns to a run of cases (the courtier, the politician, the miser), each judged with the same phrase, and ends on the general claim:</p>
      ${q("In short, I conceive that great part of the miseries of mankind are brought upon them by the false estimates they have made of the value of things, and by their <i>giving too much for their whistles</i>.", "Franklin, ‘The Whistle’")}
      <p>Narration gives the argument a memorable image; the reflection turns the image into a standard the reader can apply. In the figure the events light one by one along the strip, and the last stop is the standing card: the reflection.</p>`,
    cam: { target: [shelfX('narr'), 1.0, 0.4], az: -10, el: 20, dist: 18 }, lit: 'narr', look: {}, scene: 'shelf',
    fig: "Sự kiện, rồi suy ngẫm",
  },
  {
    kicker: "5.C · nguyên nhân và kết quả", title: "Nguyên nhân và hệ quả", sub: "một nguyên nhân và hệ quả của nó, hoặc nhiều nguyên nhân và kết quả của chúng",
    body: `
      <p class="lede">‘When developing ideas through cause-effect, writers present a cause, assert effects or consequences of that cause, or present a series of causes and the subsequent effect(s)’.</p>
      ${q("The alternate domination of one faction over another, sharpened by the spirit of revenge natural to party dissension, which in different ages and countries has perpetrated the most horrid enormities, is itself a frightful despotism. But this leads at length to a more formal and permanent despotism. The disorders and miseries which result gradually incline the minds of men to seek security and repose in the absolute power of an individual …", "George Washington, Farewell Address, 1796")}
      <p>Washington builds a chain, each link the cause of the next: parties take turns dominating; the disorder that results makes people long for security; they turn to one strong man; and ‘the chief of some prevailing faction’ rises ‘on the ruins of public liberty’. Like the dominoes in the figure, the first one falling makes the last one fall.</p>
      <p>The purpose is in the chain. Party spirit in 1796 looks like a nuisance; traced to its end, it is a road to tyranny. That is why ‘a wise people’ should ‘discourage and restrain it’.</p>
      <p>When you analyze a causal argument, check each link. A chain is only as strong as its weakest step, which is where a careful reader, or an opponent, will push.</p>`,
    cam: { target: [shelfX('cause'), 1.0, 0], az: -12, el: 18, dist: 17 }, lit: 'cause', look: {}, scene: 'shelf',
    fig: "Mỗi mắt xích là nguyên nhân của mắt xích kế tiếp",
  },
  {
    kicker: "5.C · so sánh và đối chiếu", title: "So sánh và đối chiếu", sub: "theo các hạng mục tương đồng",
    body: `
      <p class="lede">‘When developing ideas through comparison-contrast, writers present a category of comparison and then examine the similarities and/or differences between the objects of the comparison. When analyzing similarities and/or differences, like categories of comparison must be used’.</p>
      <p>In <i>Life on the Mississippi</i>, Twain describes a sunset as he saw it before he learned to pilot, then the same sunset as a pilot would read it, feature by feature:</p>
      ${q("This sun means that we are going to have wind to-morrow; that floating log means that the river is rising, small thanks to it; that slanting mark on the water refers to a bluff reef which is going to kill somebody’s steamboat one of these nights …", "Mark Twain, <i>Life on the Mississippi</i>, 1883")}
      <p>The categories match: the sun, the log, the slanting mark, the ‘boils’, the dead tree appear in both versions, first as beauty, then as information. Because the categories are alike, the difference is entirely in the viewer, which is his point: ‘All the grace, the beauty, the poetry had gone out of the majestic river!’</p>
      <p>Paine’s contrast of society and government works the same way: origin (‘Society is produced by our wants, and government by our wickedness’), effect (one ‘promotes our happiness positively’, the other ‘negatively by restraining our vices’), role (‘The first a patron, the last a punisher’).</p>
      <p>A comparison in unlike categories (one thing’s cost against another’s beauty) proves nothing. In the figure the two columns are matched row by row, and the bar crosses one like pair at a time.</p>`,
    cam: { target: [shelfX('comp'), 0.8, 0], az: -8, el: 34, dist: 17 }, lit: 'comp', look: {}, scene: 'shelf',
    fig: "Hạng mục tương đồng, từng cặp một",
  },
  {
    kicker: "5.C · định nghĩa và miêu tả", title: "Định nghĩa và miêu tả", sub: "một thứ là gì, và nó giống cái gì",
    body: `
      <p class="lede">‘When developing ideas through a definition or description, writers relate the characteristics, features, or sensory details of an object or idea, sometimes using examples or illustrations’.</p>
      <p>A <b>definition</b> draws a boundary: these features are inside it, those are not. Arguments often turn on one, because whoever defines the term sets the terms of the debate. Newman defines a gentleman by what he does not do:</p>
      ${q("Hence it is that it is almost a definition of a gentleman to say he is one who never inflicts pain. This description is both refined and, as far as it goes, accurate.", "John Henry Newman, <i>The Idea of a University</i>, Discourse VIII (1852)")}
      <p>He then illustrates it with a comparison (the gentleman is ‘like an easy chair or a good fire’) and a list of what he avoids: ‘all clashing of opinion, or collision of feeling, all restraint, or suspicion, or gloom, or resentment’. Note the qualifier ‘almost’: he offers the definition as nearly, not wholly, complete.</p>
      <p><b>Description</b> gives the sensory details of a thing. Twain’s sunset is all detail: ‘A broad expanse of the river was turned to blood; in the middle distance the red hue brightened into gold, through which a solitary log came floating, black and conspicuous’. The description is not decoration: it is what he loses, so its richness is the measure of the loss.</p>
      <p>In the figure the term sits inside a fence of defining features, and something that lacks them is turned away; beside it, an object turns to show its details.</p>`,
    cam: { target: [(shelfX('desc') + shelfX('defn')) / 2, 1.0, 0], az: -8, el: 22, dist: 24 }, lit: 'defn', look: {}, scene: 'shelf',
    fig: "Một ranh giới, và các chi tiết",
  },
  {
    kicker: "5.A · lập luận quy nạp và suy diễn", title: "Lập luận quy nạp và suy diễn", sub: "từ các trường hợp đến một quy luật, từ một quy luật đến một trường hợp",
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
    fig: "Các trường hợp đi lên, quy luật đi xuống",
  },
  {
    kicker: "6.A · sắp xếp một lập luận", title: "Sắp xếp một lập luận", sub: "thứ tự các đoạn là một phần của lập luận",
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
    fig: "Cùng các đoạn, hai thứ tự",
  },
  {
    kicker: "6.C · viết mạch lập luận của riêng bạn", title: "Viết một mạch lập luận", sub: "các luận điểm theo thứ tự, bình luận xuyên suốt, các phương pháp thúc đẩy lập luận",
    body: `
      <p class="lede">On all three essays, Row B of the rubric scores evidence and commentary together, from 0 to ${E.rowB}, and its top band asks you to <i>consistently</i> explain how the evidence supports a line of reasoning.</p>
      ${tbl(["Hàng B", "phần bình luận ở mức này"], [
        ['1', "tóm tắt bằng chứng nhưng không giải thích nó ủng hộ lập luận thế nào"],
        ['2', "giải thích dẫn chứng nào đó liên quan đến lập luận ra sao, nhưng không xây dựng được mạch lập luận, hoặc mạch đó có lỗi"],
        ['3', "giải thích một phần bằng chứng ủng hộ một line of reasoning thế nào"],
        ['4', "giải thích nhất quán bằng chứng ủng hộ một line of reasoning thế nào"],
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
    fig: "Bình luận ở mỗi bước",
  },
  {
    kicker: "5.A · câu hỏi đọc hiểu", title: "Câu hỏi về lập luận: đọc hiểu", sub: "kỳ thi hỏi gì về tổ chức của một đoạn trích",
    body: `
      <p class="lede">Các câu hỏi đọc hiểu về lập luận và tổ chức hỏi một phần của đoạn trích <i>làm gì</i> trong lập luận, chứ không hỏi nó nói gì.</p>
      <p>Các dạng câu hỏi điển hình:</p>
      <ul>
        <li>‘In the fourth paragraph, the writer introduces a hypothetical scenario primarily to …’</li>
        <li>‘The writer criticizes the logic of those who … on the grounds that they have …’</li>
        <li>‘Which of the following best describes the function of the third paragraph in relation to the second?’</li>
        <li>‘The writer develops the argument in the passage primarily by …’ (một phương pháp triển khai)</li>
        <li>‘The shift in the passage from … to … serves to …’</li>
      </ul>
      <p>Một phương pháp hiệu quả:</p>
      <ol>
        <li>Khi đọc, hãy ghi bên lề nhiệm vụ của mỗi đoạn bằng một động từ: <i>nhượng bộ</i>, <i>minh họa</i>, <i>định nghĩa</i>, <i>chuyển hướng</i>, <i>kết luận</i>.</li>
        <li>Với câu hỏi ‘primarily to’, hãy tìm luận điểm mà phần đó phục vụ. Đáp án nêu chức năng đó, không phải một chi tiết bên trong nó.</li>
        <li>Loại các lựa chọn đúng với đoạn trích nhưng không đúng với phần đó, và các lựa chọn quá mạnh (‘proves’, ‘refutes entirely’) hoặc quá hẹp.</li>
        <li>Chú ý các từ chuyển ý: ‘But’, ‘Yet’ và ‘however’ đánh dấu chỗ mạch lập luận đổi hướng, và các câu hỏi thường tập trung ở đó.</li>
      </ol>
`,
    cam: { target: [ST.path + 1, 2.2, 0], az: 16, el: 22, dist: 64 }, lit: 'claim', look: {}, scene: 'path',
    fig: "Mỗi phần làm gì",
  },
  {
    kicker: "6.B · câu hỏi viết", title: "Câu hỏi về lập luận: viết", sub: "từ chuyển ý, vị trí đặt câu, phần giải thích",
    body: `
      <p class="lede">Câu hỏi viết đưa ra một bản nháp của học sinh với các câu được đánh số và yêu cầu bạn sửa theo ý người viết. Có ba dạng kiểm tra chương này.</p>
      <ul>
        <li><b>Từ chuyển ý nào tốt nhất?</b> ‘The writer wants to add a phrase at the beginning of sentence 5 to set up a comparison with the idea discussed in sentence 4.’ Lúc đầu hãy bỏ qua các lựa chọn. Tự nói bằng lời của mình câu 5 liên hệ với câu 4 ra sao (bổ sung, đối lập, kết quả, minh họa, nhượng bộ), rồi chọn từ gọi tên mối quan hệ đó. Các lựa chọn sai thường là những từ chuyển ý tốt cho một mối quan hệ khác.</li>
        <li><b>Câu nên đặt ở đâu?</b> ‘The writer wants to add the following sentence to the third paragraph … Where would the sentence best be placed?’ Nhìn những từ đầu của câu mới: một đại từ (‘This means’, ‘These’) hoặc một từ chuyển ý phải chỉ ngược về một điều cụ thể. Đặt nó ngay sau câu mà nó giải thích. Trong hình, câu mới thử một chỗ mà phía trước chẳng có gì để nó giải thích, rồi chuyển sang chỗ vừa khít.</li>
        <li><b>Phiên bản nào giải thích tốt nhất?</b> ‘The writer wants to provide a convincing explanation for why …’ Đáp án là phần bình luận: nó nói <i>bằng cách nào</i> hoặc <i>vì sao</i>, gắn với luận điểm. Đáp án sai chỉ thêm một dữ kiện, một ngày tháng hoặc một ý liên quan mà không giải thích.</li>
      </ul>
      <p>Cũng thường gặp: nên xóa câu nào (câu phá vỡ tính thống nhất), và thứ tự câu hay đoạn nào hợp lý nhất (thứ tự mà mỗi bước chỉ phụ thuộc vào các bước trước nó).</p>
      <p>Câu hỏi luôn cho bạn biết mục tiêu của người viết. Hãy đọc lại mục tiêu đó trước khi chọn, và chọn phương án đáp ứng nó, không phải phương án nghe hay nhất.</p>
`,
    cam: { target: [ST.insert + 1.5, 0.4, 0], az: -12, el: 50, dist: 34 }, lit: 'newsent', look: {}, scene: 'insert',
    fig: "Chỗ câu vừa khít",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const tr = s => M.TRANS[M.transAt(s).k];
const meth = k => M.METHODS.find(m => m.key === k);
const mp = (k, extra) => ({ text: `${meth(k).name}: ${meth(k).text}.${extra ? ` ${extra}` : ''}`, facts: () => [['in the CED list', meth(k).core ? 'yes' : "không: một bổ sung thường gặp"]] });
const transPlate = t => ({ text: `${t.name}: ${t.rel}. Cầu nối: ${t.shape}.`, facts: () => [['transitions', t.words.join(', ')]] });
export const PLATES = {
  ground: { text: "Toàn bộ lập luận: điều người đọc đi qua từ câu đầu đến câu cuối.", facts: () => [["các đoạn thân bài", `${M.CLAIMS}`], ['steps', `${M.STEPS}`]] },
  evid: { text: "Dẫn chứng: các sự kiện, ví dụ, chi tiết và trích dẫn mà một luận điểm dựa vào. Tự nó không chứng minh được gì; phần bình luận nối chúng lại.", facts: () => [['kinds', "sự kiện, số liệu thống kê, giai thoại, quan sát, trích dẫn, ý kiến chuyên gia"]] },
  claim: { text: "Luận điểm: ý chính của mỗi đoạn thân bài, một bước trong mạch lập luận hướng tới luận đề.", facts: () => [['claims', `${M.CLAIMS}`]] },
  thesis: { text: "Luận đề: lập trường mà toàn bộ mạch lập luận biện minh. Nó có thể đứng đầu hoặc được đưa ra ở cuối.", facts: () => [] },
  reader: { text: "Người đọc, được dẫn từng bước. Mỗi viên đá phải với tới được từ viên trước.", facts: s => [["trên bước", `${Math.min(Math.floor(M.walkAt(M.U(s, 'path'))) + 1, M.STEPS)} of ${M.STEPS}`]] },
  ground2: { text: "Hai lập luận có cùng các phần theo hai thứ tự.", facts: () => [] },
  first: { text: "Luận đề trước: người viết nêu luận điểm, rồi triển khai mạch lập luận biện minh cho nó. Rõ ràng ngay từ đầu.", facts: () => [['example', "Paine, Common Sense: xã hội là điều phúc, chính quyền là điều ác cần thiết"]] },
  last: { text: "Luận đề sau: người viết dẫn người đọc đi qua mạch lập luận rồi đến luận đề. Hợp với thính giả hoài nghi.", facts: () => [['example', "Tuyên ngôn Độc lập: các nguyên tắc, các sự kiện, rồi “We, therefore …”"]] },
  ground3: { text: 'One body paragraph: a claim, evidence for it, and commentary explaining how the paragraph contributes to the reasoning.', facts: () => [] },
  cevid: { text: "Dẫn chứng: điều người viết có thể chỉ ra. Ở đây là một trích dẫn từ văn bản.", facts: () => [["tự giải thích được?", 'no']] },
  cclaim: { text: "Luận điểm mà đoạn văn lập luận, nằm trên dẫn chứng: người đọc phải được đưa lên tới đó.", facts: () => [] },
  commentary: { text: 'Commentary: how and why this evidence supports this claim, and its significance for the line of reasoning.', facts: s => [["dốc đã dựng", `${Math.round(M.PLANKS * M.comU(M.U(s, 'commentary')).build)} trên ${M.PLANKS} tấm ván`]] },
  summary: { text: "Tóm tắt: nhắc lại dẫn chứng. Nó đi vòng và kết thúc ở chỗ đã bắt đầu: mức 1 điểm của Hàng B.", facts: () => [["vòng mỗi lượt", `${M.SUMMARY_LAPS}`]] },
  creader: { text: "Người đọc, chỉ được đưa từ dẫn chứng đến luận điểm nhờ phần bình luận.", facts: () => [] },
  ground4: { text: "Một lập luận mà Paine trích dẫn để bác bỏ: nước Mỹ thịnh vượng dưới sự cai trị của Anh, nên phải giữ mối liên hệ.", facts: () => [["Paine", "“Nothing can be more fallacious than this kind of argument.”"]] },
  gstones: { text: "Các bước được nêu: dẫn chứng (nó thịnh vượng) và kết luận (nên phải giữ).", facts: () => [] },
  missing: { text: "Bước còn thiếu: giả định rằng điều từng giúp ích một lần sẽ luôn giúp ích. Khi nêu ra, nó rõ ràng sai: đứa trẻ từng lớn lên nhờ sữa vẫn cần thịt.", facts: s => [['now', M.gapU(M.U(s, 'gap')).fill > 0.5 ? "được nêu ra, và bị phơi bày" : 'unstated']] },
  greader: { text: 'The reader stops where a step is missing: the argument is specious.', facts: () => [] },
  text: { text: "Một văn bản hoàn chỉnh: ba đoạn, mỗi đoạn gồm các câu, mỗi câu gồm các mệnh đề.", facts: () => [['sentences', `${M.PARAS.reduce((a, b) => a + b)}`]] },
  paras: { text: "Các đoạn: mỗi đoạn triển khai một luận điểm.", facts: () => [['paragraphs', `${M.PARAS.length}`]] },
  sents: { text: "Các câu, mỗi câu gồm hai mệnh đề.", facts: () => [] },
  stray: { text: "Một câu lạc đề: có thể đúng, nhưng không phục vụ luận điểm nào, nên không có gì liên kết với nó. Xóa nó khôi phục tính thống nhất.", facts: () => [['where', `đoạn ${M.STRAY.para + 1}, câu ${M.STRAY.sent + 1}`]] },
  links: { text: 'Coherence: the logical links between ideas, at each level.', facts: s => { const l = M.LEVELS[M.part(s, 'levels', 3).k]; return [['level', l.name], ['', l.text]]; } },
  ground6: { text: "Bốn quyền tự do của Roosevelt, ngày 6 tháng 1 năm 1941.", facts: () => [['freedoms', `${M.FREEDOMS.length}`]] },
  ords: { text: "Khung lặp lại: “The first is … The second is …”: cấu trúc song song đánh dấu bốn mục của một danh sách.", facts: () => M.FREEDOMS.map(f => [f.ord.toLowerCase(), f.name]) },
  names: { text: "Chính các quyền tự do: phần duy nhất của mỗi câu thay đổi.", facts: () => M.FREEDOMS.map((f, i) => [`${i + 1}`, f.name]) },
  ends: { text: "Phần kết lặp lại cho mỗi quyền tự do cùng phạm vi. Quyền thứ tư nói “anywhere”.", facts: () => M.FREEDOMS.map((f, i) => [`${i + 1}`, f.end]) },
  threadz: { text: 'Repetition and parallel structure develop the relationship between the sentences.', facts: () => [] },
  ground7: { text: "Một mạch lập luận: tám ý nối bằng bảy từ chuyển ý.", facts: s => [['crossing', tr(s).name]] },
  ideas: { text: "Các ý: câu hoặc đoạn. Các từ chuyển ý giữa chúng nói mỗi ý liên hệ với ý trước ra sao.", facts: () => [] },
  breader: { text: "Người đọc, qua từng từ chuyển ý một.", facts: s => [['now', `${tr(s).name}: ${tr(s).words.slice(0, 3).join(', ')}`]] },
  ...Object.fromEntries(M.TRANS.map(t => [t.key, transPlate(t)])),
  shelf: { text: 'Methods of development: common approaches that develop and organize an argument’s reasoning and let the reader trace it.', facts: () => [["phương pháp được trình bày", `${M.METHODS.length}`], ['named in the course description', `${M.METHODS.filter(m => m.core).length}`]] },
  narr: mp('narr', 'Events in time order, then a reflection on their significance. Franklin: the whistle, then “Don’t give too much for the whistle.”'),
  desc: mp('desc', "Hoàng hôn của Twain trước khi ông học về dòng sông."),
  defn: mp('defn', "Newman: một quý ông là “one who never inflicts pain”."),
  comp: mp('comp', 'Like categories must be used. Twain: the same sunset, feature by feature, as beauty and as information.'),
  cause: mp('cause', "Washington: bè phái → rối loạn → mong có một người mạnh → chuyên chế."),
  class: mp('class', "Phân loại theo một nguyên tắc, như trong sự phân biệt giữa luật công bằng và luật bất công."),
  exem: mp('exem', "Chuỗi trường hợp của Franklin: người cận thần, chính trị gia, kẻ keo kiệt, mỗi người trả quá nhiều cho cái còi của mình."),
  ground9: { text: "Tiệm trái cây của Huxley, từ một bài giảng cho công nhân năm 1863.", facts: () => [] },
  cases: { text: "Các trường hợp: hai quả táo đã thử, quả nào cũng cứng, xanh và chua. Quy nạp khái quát từ chúng.", facts: () => [['cases', `${M.APPLES.tried}`], ["Huxley", "“a very small basis”"]] },
  law: { text: "Quy luật chung, đạt được bằng quy nạp và dùng làm tiền đề của một phép suy diễn.", facts: () => [['law', M.APPLES.law]] },
  newcase: { text: "Một trường hợp mới: tiền đề nhỏ, “this apple is hard and green”.", facts: () => [] },
  verdict: { text: "Kết luận của tam đoạn luận, và quyết định.", facts: () => [['conclusion', M.APPLES.verdict]] },
  ground10: { text: "Một lập luận về bức tường chắn lũ cho thị trấn, do Atlas tự soạn: bốn đoạn, mỗi đoạn nói về một trận lũ.", facts: () => [] },
  cards: { text: "Các đoạn. Độ cao cho thấy mỗi đoạn ủng hộ luận điểm mạnh đến đâu.", facts: s => [['order', M.arrW(M.U(s, 'arrange')) < 0.5 ? 'chronological' : "theo mức độ quan trọng"], ...M.FLOOD.map(f => [f.name, `strength ${f.weight}`])] },
  strongest: { text: "Đoạn mạnh nhất: đứng cuối theo mức độ quan trọng, nên là điều người đọc mang theo.", facts: () => { const b = M.FLOOD.reduce((x, f) => f.weight > x.weight ? f : x); return [['paragraph', b.name]]; } },
  ground11: { text: "Một bản nháp của học sinh gồm bảy câu đánh số, viết cho Atlas.", facts: () => [] },
  draft: { text: "Các câu của bản nháp theo thứ tự. Một câu mới phải theo sau câu mà nó giải thích hoặc nhắc lại.", facts: () => [['sentences', `${M.DRAFT.n}`]] },
  newsent: { text: "Câu cần thêm. Thử sau câu 2, nó chẳng nhắc lại điều gì ở đó; sau câu 5, nó vừa khít.", facts: () => [["vị trí tốt nhất", `sau câu ${M.DRAFT.right}`]] },
};
