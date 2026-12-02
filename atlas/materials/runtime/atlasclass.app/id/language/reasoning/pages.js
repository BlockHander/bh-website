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
    kicker: "Bab 3", title: "Penalaran dan organisasi", sub: "line of reasoning (alur penalaran), commentary (komentar), dan transisi",
    body: `
      <p class="lede">Argumen bukanlah tumpukan poin yang bagus. Ia adalah sebuah jalan: setiap langkah harus menuju langkah berikutnya, dan langkah terakhir harus menjadi tesis.</p>
      <p>Kursus menyebut jalan itu <b>line of reasoning (alur penalaran)</b>: klaim-klaim yang dibuat penulis, berurutan, masing-masing didukung bukti dan dijelaskan oleh commentary (komentar), yang bersama-sama membenarkan tesis. Gagasan besarnya, dalam kata-kata CED: ‘Writers guide understanding of a text’s lines of reasoning and claims through that text’s organization and integration of evidence.’</p>
      <p>Gambar ini menggambar argumen sebagai batu pijakan. Bukti (biru) menuju klaim; tiga klaim, tiga paragraf isi, menuju tesis (merah). Pembaca menyeberang satu batu pada satu waktu. Jika sebuah batu hilang, atau dua batu terlalu berjauhan, pembaca berhenti.</p>
      <p>Bab ini membahas kedua sisi keterampilan itu. Membaca (kategori keterampilan 5): menjelaskan sebuah alur penalaran dan mengatakan apakah ia mendukung tesis, menjelaskan bagaimana organisasi menciptakan kesatuan dan koherensi, dan mengenali metode pengembangan. Menulis (kategori 6): membangun alur penalaran dengan komentar, memandu pembaca dengan transisi, dan memilih metode pengembangan yang memajukan argumenmu.</p>
      <p>Pada ujian, soal penalaran dan organisasi berjumlah ${E.read} dari pilihan ganda (membaca) dan ${E.write} (menulis). Pada masing-masing dari ${E.essays} esai, Baris B, ${E.rowB} dari ${E.points} poin, memberi penghargaan pada komentar yang secara konsisten menjelaskan bagaimana buktimu mendukung sebuah alur penalaran.</p>
    `,
    cam: { target: [ST.path + 0.5, 2.2, 0], az: -8, el: 16, dist: 66 }, lit: 'thesis', look: {}, scene: 'path',
    fig: "Sebuah alur penalaran",
  },
  {
    kicker: "5.A · alur penalaran", title: "Alur penalaran", sub: "tesis lebih dulu, atau tesis yang dicapai",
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
    fig: "Tesis di awal, tesis di akhir",
  },
  {
    kicker: "6.A · komentar", title: "Komentar", sub: "menjelaskan bagaimana bukti membuktikan klaim",
    body: `
      <p class="lede">Evidence does not explain itself. <b>Commentary</b> is the writer’s explanation of how a piece of evidence supports a claim, and why it matters to the argument.</p>
      <p>The CED puts it in three statements: writers explain their reasoning through commentary that connects chosen evidence to a claim; commentary explains the significance and relevance of evidence in relation to the line of reasoning; and a body paragraph makes a claim, supports it with evidence, and provides commentary that explains how the paragraph contributes to the reasoning of the argument.</p>
      <p>Compare two versions of the same body paragraph (written for Atlas) about Paine’s line ‘The first a patron, the last a punisher’:</p>
      ${tbl(['', "fungsinya"], [
        ["<b>Summary.</b> Paine says that society is a patron and government is a punisher. He compares the two of them.", "menyatakan ulang buktinya; berakhir di tempat ia mulai"],
        ["<b>Commentary.</b> By pairing society and government in two four-word phrases, Paine makes the contrast sound like a rule, not an opinion: one gives, the other only corrects. A reader who accepts it has already accepted that government should be kept small, the premise Paine needs before he asks colonists to design their own.", "menjelaskan bagaimana pilihan kata bekerja pada pembaca, dan menghubungkannya dengan alur penalaran"],
      ])}
      <p>In the figure the evidence is a block on the ground and the claim a platform above it. Commentary (red) is the ramp built between them, plank by plank, and the reader walks up it. Summary only circles the evidence and comes back to where it started.</p>
      <p>A test for your own commentary: could the sentence be written by someone who had not read the passage? If it only repeats the passage, it is summary. Commentary answers ‘so what?’ and ‘how?’</p>`,
    cam: { target: [ST.commentary, 2.2, 0], az: -12, el: 16, dist: 48 }, lit: 'commentary', look: {}, scene: 'commentary',
    fig: "Komentar membawa pembaca naik",
  },
  {
    kicker: "5.A · ketika penalaran gagal", title: "Apakah penalaran mendukung tesis?", sub: "celah, dan argumen yang menyesatkan atau tidak logis",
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
    fig: "Sebuah langkah yang hilang",
  },
  {
    kicker: "5.B · kesatuan dan koherensi", title: "Kesatuan dan koherensi", sub: "satu garis, setiap gagasan terhubung ke gagasan berikutnya",
    body: `
      <p class="lede">Explain how the organization of a text creates unity and coherence and reflects a line of reasoning.</p>
      <p>A paragraph has <b>unity</b> when every sentence serves its claim. It has <b>coherence</b> when each idea leads logically to the next. The CED describes coherence at three levels:</p>
      ${tbl(['level', "yang menghubungkan"], M.LEVELS.map(l => [l.name.toLowerCase(), l.text]))}
      <p>The figure lights the links one level at a time: clause to clause inside each sentence, sentence to sentence inside each paragraph, then paragraph to paragraph across the text. One sentence (grey) is off topic. Nothing links to it, because it serves no claim: it breaks the paragraph’s unity.</p>
      <p>An example (written for Atlas): ‘(1) The library should open on Sundays. (2) Sunday is the only day many working parents can bring their children. (3) The building was designed in 1931. (4) Families who cannot come on weekdays now have no access at all.’ Sentence 3 is true but serves no claim; sentences 2 and 4 link, because both explain who needs Sunday hours. Deleting sentence 3 restores unity.</p>`,
    cam: { target: [ST.levels, 0.6, 0.4], az: -8, el: 48, dist: 36 }, lit: 'links', look: {}, scene: 'levels',
    fig: "Koherensi pada tiga tingkat",
  },
  {
    kicker: "5.B · pengulangan dan rujukan", title: "Pengulangan, sinonim, kata ganti, struktur paralel", sub: "benang-benang yang mengikat sebuah teks",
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
    fig: "Empat kalimat pada satu kerangka",
  },
  {
    kicker: "6.B · transisi", title: "Transisi sebagai rambu", sub: "kata, frasa, kalimat yang menunjukkan hubungan antargagasan",
    body: `
      <p class="lede"><b>Transitional elements</b> ‘are words or other elements (phrases, clauses, sentences, or paragraphs) that assist in creating coherence among sentences, paragraphs, or sections in a text by showing relationships among ideas’.</p>
      <p>Each transition makes a promise about the next idea. The figure draws each as a bridge whose shape is that promise:</p>
      ${tbl(['relationship', 'transitions', "jembatan"], M.TRANS.map(t => [t.name, t.words.join(', '), t.shape]))}
      <p>Eisenhower turns twice in two sentences:</p>
      ${q("We recognize the imperative need for this development. Yet we must not fail to comprehend its grave implications.", "Dwight D. Eisenhower, farewell address, January 17, 1961")}
      <p>The first sentence concedes; ‘Yet’ turns to his real point. A transition can also be a whole sentence: his next section opens ‘Akin to, and largely responsible for the sweeping changes in our industrial-military posture, has been the technological revolution during recent decades’, which ties what came before to what follows.</p>
      <p>Transitions also introduce evidence and show how it relates to other ideas. The Declaration turns from principle to proof with a single transitional sentence: ‘To prove this, let Facts be submitted to a candid world.’</p>`,
    cam: { target: [ST.bridges, 1.2, 1.2], az: -8, el: 34, dist: 76 }, lit: 'contrast', look: {}, scene: 'bridges',
    fig: "Setiap jembatan berbentuk seperti hubungannya",
  },
  {
    kicker: "5.C · metode pengembangan", title: "Metode pengembangan", sub: "cara-cara umum mengembangkan dan mengorganisasi penalaran",
    body: `
      <p class="lede">‘Methods of development are common approaches writers frequently use to develop and organize the reasoning of their arguments. A method of development provides an audience with the means to trace a writer’s reasoning’.</p>
      <p>The CED names ‘some typical methods’: narration, cause-effect, comparison-contrast, definition, and description. Its own teaching examples add classification, and every argument uses examples.</p>
      ${tbl(['method', "mengembangkan gagasan melalui"], M.METHODS.map(m => [m.name + (m.core ? '' : ' *'), m.text]))}
      <p style="font-size: 14px; color: var(--muted)">* not in the course description’s list, but common, and worth recognizing.</p>
      <p>The figure sets them on one shelf, each a different paper machine: a strip of events with a reflection card, an object turned to show its features, a term inside a fence of features, two columns matched pair by pair, falling dominoes, things sorted into bins, a claim held up by examples.</p>
      <p>The exam asks you to recognize a method and explain how it serves the writer’s <i>purpose</i>. Name the method, then say what it lets the writer do: a definition sets the terms of a debate; a cause-effect chain makes a danger feel inevitable; a narrative makes an abstract point personal. Most arguments mix several.</p>`,
    cam: { target: [ST.shelf, 1.2, 0], az: -6, el: 18, dist: 100 }, lit: 'shelf', look: {}, scene: 'shelf',
    fig: "Metode pengembangan dalam satu rak",
  },
  {
    kicker: "5.C · narasi", title: "Narasi", sub: "sebuah pengalaman, dan maknanya",
    body: `
      <p class="lede">‘When developing ideas through narration, writers offer details about real-life experiences and offer reflections and insights on the significance of those experiences’.</p>
      ${q("When I was a child of seven years old, my friends, on a holiday, filled my pocket with coppers. I went directly to a shop where they sold toys for children; and, being charmed with the sound of a <i>whistle</i>, that I met by the way in the hands of another boy, I voluntarily offered and gave all my money for one.", "Benjamin Franklin, ‘The Whistle’, letter to Madame Brillon, November 1779")}
      <p>The story is specific: his age, the coppers, the shop, the boy he heard. His family tells him he paid four times what it was worth. Then comes the reflection: ‘This, however, was afterwards of use to me’. Whenever he was tempted to buy something unnecessary, he told himself not to give too much for the whistle.</p>
      <p>From there the essay turns to a run of cases (the courtier, the politician, the miser), each judged with the same phrase, and ends on the general claim:</p>
      ${q("In short, I conceive that great part of the miseries of mankind are brought upon them by the false estimates they have made of the value of things, and by their <i>giving too much for their whistles</i>.", "Franklin, ‘The Whistle’")}
      <p>Narration gives the argument a memorable image; the reflection turns the image into a standard the reader can apply. In the figure the events light one by one along the strip, and the last stop is the standing card: the reflection.</p>`,
    cam: { target: [shelfX('narr'), 1.0, 0.4], az: -10, el: 20, dist: 18 }, lit: 'narr', look: {}, scene: 'shelf',
    fig: "Peristiwa, lalu refleksi",
  },
  {
    kicker: "5.C · sebab dan akibat", title: "Sebab dan akibat", sub: "sebuah sebab dan konsekuensinya, atau beberapa sebab dan akibatnya",
    body: `
      <p class="lede">‘When developing ideas through cause-effect, writers present a cause, assert effects or consequences of that cause, or present a series of causes and the subsequent effect(s)’.</p>
      ${q("The alternate domination of one faction over another, sharpened by the spirit of revenge natural to party dissension, which in different ages and countries has perpetrated the most horrid enormities, is itself a frightful despotism. But this leads at length to a more formal and permanent despotism. The disorders and miseries which result gradually incline the minds of men to seek security and repose in the absolute power of an individual …", "George Washington, Farewell Address, 1796")}
      <p>Washington builds a chain, each link the cause of the next: parties take turns dominating; the disorder that results makes people long for security; they turn to one strong man; and ‘the chief of some prevailing faction’ rises ‘on the ruins of public liberty’. Like the dominoes in the figure, the first one falling makes the last one fall.</p>
      <p>The purpose is in the chain. Party spirit in 1796 looks like a nuisance; traced to its end, it is a road to tyranny. That is why ‘a wise people’ should ‘discourage and restrain it’.</p>
      <p>When you analyze a causal argument, check each link. A chain is only as strong as its weakest step, which is where a careful reader, or an opponent, will push.</p>`,
    cam: { target: [shelfX('cause'), 1.0, 0], az: -12, el: 18, dist: 17 }, lit: 'cause', look: {}, scene: 'shelf',
    fig: "Setiap mata rantai menjadi sebab bagi yang berikutnya",
  },
  {
    kicker: "5.C · perbandingan dan kontras", title: "Perbandingan dan kontras", sub: "dalam kategori yang sepadan",
    body: `
      <p class="lede">‘When developing ideas through comparison-contrast, writers present a category of comparison and then examine the similarities and/or differences between the objects of the comparison. When analyzing similarities and/or differences, like categories of comparison must be used’.</p>
      <p>In <i>Life on the Mississippi</i>, Twain describes a sunset as he saw it before he learned to pilot, then the same sunset as a pilot would read it, feature by feature:</p>
      ${q("This sun means that we are going to have wind to-morrow; that floating log means that the river is rising, small thanks to it; that slanting mark on the water refers to a bluff reef which is going to kill somebody’s steamboat one of these nights …", "Mark Twain, <i>Life on the Mississippi</i>, 1883")}
      <p>The categories match: the sun, the log, the slanting mark, the ‘boils’, the dead tree appear in both versions, first as beauty, then as information. Because the categories are alike, the difference is entirely in the viewer, which is his point: ‘All the grace, the beauty, the poetry had gone out of the majestic river!’</p>
      <p>Paine’s contrast of society and government works the same way: origin (‘Society is produced by our wants, and government by our wickedness’), effect (one ‘promotes our happiness positively’, the other ‘negatively by restraining our vices’), role (‘The first a patron, the last a punisher’).</p>
      <p>A comparison in unlike categories (one thing’s cost against another’s beauty) proves nothing. In the figure the two columns are matched row by row, and the bar crosses one like pair at a time.</p>`,
    cam: { target: [shelfX('comp'), 0.8, 0], az: -8, el: 34, dist: 17 }, lit: 'comp', look: {}, scene: 'shelf',
    fig: "Kategori sepadan, pasangan demi pasangan",
  },
  {
    kicker: "5.C · definisi dan deskripsi", title: "Definisi dan deskripsi", sub: "apa sesuatu itu, dan seperti apa ia",
    body: `
      <p class="lede">‘When developing ideas through a definition or description, writers relate the characteristics, features, or sensory details of an object or idea, sometimes using examples or illustrations’.</p>
      <p>A <b>definition</b> draws a boundary: these features are inside it, those are not. Arguments often turn on one, because whoever defines the term sets the terms of the debate. Newman defines a gentleman by what he does not do:</p>
      ${q("Hence it is that it is almost a definition of a gentleman to say he is one who never inflicts pain. This description is both refined and, as far as it goes, accurate.", "John Henry Newman, <i>The Idea of a University</i>, Discourse VIII (1852)")}
      <p>He then illustrates it with a comparison (the gentleman is ‘like an easy chair or a good fire’) and a list of what he avoids: ‘all clashing of opinion, or collision of feeling, all restraint, or suspicion, or gloom, or resentment’. Note the qualifier ‘almost’: he offers the definition as nearly, not wholly, complete.</p>
      <p><b>Description</b> gives the sensory details of a thing. Twain’s sunset is all detail: ‘A broad expanse of the river was turned to blood; in the middle distance the red hue brightened into gold, through which a solitary log came floating, black and conspicuous’. The description is not decoration: it is what he loses, so its richness is the measure of the loss.</p>
      <p>In the figure the term sits inside a fence of defining features, and something that lacks them is turned away; beside it, an object turns to show its details.</p>`,
    cam: { target: [(shelfX('desc') + shelfX('defn')) / 2, 1.0, 0], az: -8, el: 22, dist: 24 }, lit: 'defn', look: {}, scene: 'shelf',
    fig: "Sebuah batas, dan detailnya",
  },
  {
    kicker: "5.A · penalaran induktif dan deduktif", title: "Penalaran induktif dan deduktif", sub: "dari kasus ke aturan, dari aturan ke kasus",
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
    fig: "Kasus naik, hukum turun",
  },
  {
    kicker: "6.A · menyusun argumen", title: "Menyusun argumen", sub: "urutan paragraf adalah bagian dari penalaran",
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
    fig: "Paragraf yang sama, dua urutan",
  },
  {
    kicker: "6.C · menulis alur penalaranmu sendiri", title: "Menulis alur penalaran", sub: "klaim berurutan, komentar di sepanjang tulisan, metode yang memajukannya",
    body: `
      <p class="lede">On all three essays, Row B of the rubric scores evidence and commentary together, from 0 to ${E.rowB}, and its top band asks you to <i>consistently</i> explain how the evidence supports a line of reasoning.</p>
      ${tbl(["Baris B", "komentar pada tingkat ini"], [
        ['1', "meringkas bukti tetapi tidak menjelaskan bagaimana bukti itu mendukung argumen"],
        ['2', "menjelaskan bagaimana sebagian bukti berkaitan dengan argumen, tetapi tidak terbentuk alur penalaran, atau alurnya keliru"],
        ['3', "menjelaskan bagaimana sebagian bukti mendukung alur penalaran"],
        ['4', "secara konsisten menjelaskan bagaimana bukti mendukung alur penalaran"],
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
    fig: "Komentar di setiap langkah",
  },
  {
    kicker: "5.A · soal membaca", title: "Soal penalaran: membaca", sub: "apa yang ditanyakan ujian tentang organisasi sebuah bacaan",
    body: `
      <p class="lede">Soal membaca tentang penalaran dan organisasi menanyakan apa yang <i>dilakukan</i> sebuah bagian bacaan dalam argumen, bukan apa yang dikatakannya.</p>
      <p>Pertanyaan yang khas:</p>
      <ul>
        <li>‘In the fourth paragraph, the writer introduces a hypothetical scenario primarily to …’</li>
        <li>‘The writer criticizes the logic of those who … on the grounds that they have …’</li>
        <li>‘Which of the following best describes the function of the third paragraph in relation to the second?’</li>
        <li>‘The writer develops the argument in the passage primarily by …’ (sebuah metode pengembangan)</li>
        <li>‘The shift in the passage from … to … serves to …’</li>
      </ul>
      <p>Metode yang berhasil:</p>
      <ol>
        <li>Sambil membaca, tulis tugas tiap paragraf di margin, dalam satu kata kerja: <i>concedes</i>, <i>illustrates</i>, <i>defines</i>, <i>turns</i>, <i>concludes</i>.</li>
        <li>Untuk soal ‘primarily to’, temukan klaim yang dilayani bagian itu. Jawabannya menyebut fungsi tersebut, bukan detail di dalamnya.</li>
        <li>Singkirkan pilihan yang benar untuk bacaan tetapi bukan untuk bagian itu, dan pilihan yang terlalu kuat (‘proves’, ‘refutes entirely’) atau terlalu sempit.</li>
        <li>Perhatikan transisi: ‘But’, ‘Yet’ dan ‘however’ menandai belokan tempat penalaran berganti arah, dan soal-soal mengumpul di situ.</li>
      </ol>`,
    cam: { target: [ST.path + 1, 2.2, 0], az: 16, el: 22, dist: 64 }, lit: 'claim', look: {}, scene: 'path',
    fig: "Apa yang dilakukan tiap bagian",
  },
  {
    kicker: "6.B · soal menulis", title: "Soal penalaran: menulis", sub: "transisi, penempatan, penjelasan",
    body: `
      <p class="lede">Soal menulis memberikan draf siswa dengan kalimat-kalimat bernomor dan meminta kamu merevisinya sesuai keinginan penulis. Tiga jenis soal menguji bab ini.</p>
      <ul>
        <li><b>Transisi mana yang terbaik?</b> ‘The writer wants to add a phrase at the beginning of sentence 5 to set up a comparison with the idea discussed in sentence 4.’ Abaikan pilihan jawaban dulu. Katakan dengan kata-katamu sendiri bagaimana kalimat 5 berhubungan dengan kalimat 4 (menambah, mengontraskan, akibat, mengilustrasikan, mengakui), lalu pilih kata yang menamai hubungan itu. Pilihan yang salah biasanya transisi yang bagus untuk hubungan yang lain.</li>
        <li><b>Di mana kalimat itu sebaiknya ditempatkan?</b> ‘The writer wants to add the following sentence to the third paragraph … Where would the sentence best be placed?’ Lihat kata-kata pertama kalimat baru: kata ganti (‘This means’, ‘These’) atau transisi harus merujuk ke sesuatu yang spesifik. Tempatkan tepat setelah kalimat yang dijelaskannya. Pada gambar, kalimat baru mencoba tempat yang tidak punya apa pun di depannya untuk dijelaskan, lalu pindah ke tempat yang cocok.</li>
        <li><b>Versi mana yang paling menjelaskan?</b> ‘The writer wants to provide a convincing explanation for why …’ Jawabannya adalah komentar: ia menyatakan <i>bagaimana</i> atau <i>mengapa</i>, dikaitkan dengan klaim. Jawaban yang salah menambahkan fakta, tanggal, atau poin terkait tanpa menjelaskannya.</li>
      </ul>
      <p>Yang juga sering muncul: kalimat mana yang harus dihapus (yang merusak kesatuan), dan urutan kalimat atau paragraf mana yang paling logis (yang tiap langkahnya hanya bergantung pada langkah-langkah sebelumnya).</p>
      <p>Soal selalu memberi tahu tujuan penulis. Baca ulang tujuan itu sebelum memilih, dan pilih opsi yang memenuhinya, bukan yang terdengar paling bagus.</p>`,
    cam: { target: [ST.insert + 1.5, 0.4, 0], az: -12, el: 50, dist: 34 }, lit: 'newsent', look: {}, scene: 'insert',
    fig: "Tempat kalimat itu cocok",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const tr = s => M.TRANS[M.transAt(s).k];
const meth = k => M.METHODS.find(m => m.key === k);
const mp = (k, extra) => ({ text: `${meth(k).name}: ${meth(k).text}.${extra ? ` ${extra}` : ''}`, facts: () => [['in the CED list', meth(k).core ? 'yes' : "bukan: tambahan yang umum"]] });
const transPlate = t => ({ text: `${t.name}: ${t.rel}. Jembatannya: ${t.shape}.`, facts: () => [['transitions', t.words.join(', ')]] });
export const PLATES = {
  ground: { text: "Seluruh argumen: apa yang dilintasi pembaca dari kalimat pertama sampai terakhir.", facts: () => [["paragraf isi", `${M.CLAIMS}`], ['steps', `${M.STEPS}`]] },
  evid: { text: "Bukti (evidence): fakta, contoh, detail, dan kutipan yang menjadi dasar sebuah klaim. Sendirian ia tidak membuktikan apa-apa; komentar yang menghubungkannya.", facts: () => [['kinds', "fakta, statistik, anekdot, pengamatan, kutipan, pendapat ahli"]] },
  claim: { text: "Klaim (claim): poin tiap paragraf isi, satu langkah dalam alur penalaran menuju tesis.", facts: () => [['claims', `${M.CLAIMS}`]] },
  thesis: { text: "Tesis (thesis): posisi yang dibenarkan oleh seluruh alur penalaran. Ia bisa muncul di awal atau baru dicapai di akhir.", facts: () => [] },
  reader: { text: "Pembaca, dituntun selangkah demi selangkah. Setiap batu pijakan harus bisa dijangkau dari yang sebelumnya.", facts: s => [["pada pijakan", `${Math.min(Math.floor(M.walkAt(M.U(s, 'path'))) + 1, M.STEPS)} of ${M.STEPS}`]] },
  ground2: { text: "Dua argumen dengan bagian yang sama dalam dua urutan.", facts: () => [] },
  first: { text: "Tesis di awal: penulis menyatakan klaim, lalu mengembangkan penalaran yang membenarkannya. Jelas sejak awal.", facts: () => [['example', "Paine, Common Sense: masyarakat adalah berkat, pemerintah adalah kejahatan yang perlu"]] },
  last: { text: "Tesis di akhir: penulis menuntun pembaca melalui penalaran dan tiba pada tesis. Cocok untuk audiens yang skeptis.", facts: () => [['example', "Deklarasi: prinsip, fakta, lalu “We, therefore …”"]] },
  ground3: { text: 'One body paragraph: a claim, evidence for it, and commentary explaining how the paragraph contributes to the reasoning.', facts: () => [] },
  cevid: { text: "Buktinya: apa yang bisa ditunjukkan penulis. Di sini, sebuah kutipan dari teks.", facts: () => [["menjelaskan dirinya sendiri?", 'no']] },
  cclaim: { text: "Klaim yang diargumentasikan paragraf itu, di atas bukti: pembaca harus dibawa naik ke sana.", facts: () => [] },
  commentary: { text: 'Commentary: how and why this evidence supports this claim, and its significance for the line of reasoning.', facts: s => [["tanjakan terbangun", `${Math.round(M.PLANKS * M.comU(M.U(s, 'commentary')).build)} dari ${M.PLANKS} papan`]] },
  summary: { text: "Ringkasan: mengulang bukti. Ia berputar dan berakhir di tempat ia mulai: pita 1 poin pada Baris B.", facts: () => [["putaran per lingkaran", `${M.SUMMARY_LAPS}`]] },
  creader: { text: "Pembaca, dibawa dari bukti ke klaim hanya oleh komentar.", facts: () => [] },
  ground4: { text: "Argumen yang dikutip Paine untuk disanggah: Amerika makmur di bawah Inggris, jadi ia harus tetap terhubung.", facts: () => [["Paine", "“Nothing can be more fallacious than this kind of argument.”"]] },
  gstones: { text: "Langkah-langkah yang dinyatakan: bukti (ia makmur) dan kesimpulan (maka ia harus tetap terhubung).", facts: () => [] },
  missing: { text: "Langkah yang hilang: asumsi bahwa apa yang pernah membantu akan selalu membantu. Jika dinyatakan, jelas salah: anak yang tumbuh sehat dengan susu tetap membutuhkan daging.", facts: s => [['now', M.gapU(M.U(s, 'gap')).fill > 0.5 ? "dinyatakan, dan terbongkar" : 'unstated']] },
  greader: { text: 'The reader stops where a step is missing: the argument is specious.', facts: () => [] },
  text: { text: "Satu teks utuh: tiga paragraf, masing-masing terdiri dari kalimat, dan tiap kalimat dari klausa.", facts: () => [['sentences', `${M.PARAS.reduce((a, b) => a + b)}`]] },
  paras: { text: "Paragraf: tiap paragraf mengembangkan satu klaim.", facts: () => [['paragraphs', `${M.PARAS.length}`]] },
  sents: { text: "Kalimat, masing-masing terdiri dari dua klausa.", facts: () => [] },
  stray: { text: "Kalimat di luar topik: mungkin benar, tetapi tidak melayani klaim mana pun, sehingga tidak ada yang terhubung dengannya. Menghapusnya memulihkan kesatuan.", facts: () => [['where', `paragraf ${M.STRAY.para + 1}, kalimat ${M.STRAY.sent + 1}`]] },
  links: { text: 'Coherence: the logical links between ideas, at each level.', facts: s => { const l = M.LEVELS[M.part(s, 'levels', 3).k]; return [['level', l.name], ['', l.text]]; } },
  ground6: { text: "Empat kebebasan Roosevelt, 6 Januari 1941.", facts: () => [['freedoms', `${M.FREEDOMS.length}`]] },
  ords: { text: "Kerangka yang diulang: “The first is … The second is …”: struktur paralel menandai empat butir dalam satu daftar.", facts: () => M.FREEDOMS.map(f => [f.ord.toLowerCase(), f.name]) },
  names: { text: "Kebebasan itu sendiri: satu-satunya bagian tiap kalimat yang berubah.", facts: () => M.FREEDOMS.map((f, i) => [`${i + 1}`, f.name]) },
  ends: { text: "Penutup yang diulang memberi setiap kebebasan cakupan yang sama. Yang keempat berkata “anywhere”.", facts: () => M.FREEDOMS.map((f, i) => [`${i + 1}`, f.end]) },
  threadz: { text: 'Repetition and parallel structure develop the relationship between the sentences.', facts: () => [] },
  ground7: { text: "Sebuah alur penalaran: delapan gagasan yang dihubungkan tujuh transisi.", facts: s => [['crossing', tr(s).name]] },
  ideas: { text: "Gagasan-gagasannya: kalimat atau paragraf. Transisi di antaranya menyatakan bagaimana masing-masing berhubungan dengan yang sebelumnya.", facts: () => [] },
  breader: { text: "Pembaca, melintasi satu transisi pada satu waktu.", facts: s => [['now', `${tr(s).name}: ${tr(s).words.slice(0, 3).join(', ')}`]] },
  ...Object.fromEntries(M.TRANS.map(t => [t.key, transPlate(t)])),
  shelf: { text: 'Methods of development: common approaches that develop and organize an argument’s reasoning and let the reader trace it.', facts: () => [["metode yang ditampilkan", `${M.METHODS.length}`], ['named in the course description', `${M.METHODS.filter(m => m.core).length}`]] },
  narr: mp('narr', 'Events in time order, then a reflection on their significance. Franklin: the whistle, then “Don’t give too much for the whistle.”'),
  desc: mp('desc', "Matahari terbenam Twain sebelum ia mempelajari sungai itu."),
  defn: mp('defn', "Newman: seorang gentleman adalah “one who never inflicts pain”."),
  comp: mp('comp', 'Like categories must be used. Twain: the same sunset, feature by feature, as beauty and as information.'),
  cause: mp('cause', "Washington: faksi → kekacauan → keinginan akan satu orang kuat → despotisme."),
  class: mp('class', "Memilah menurut satu prinsip, seperti pembedaan antara hukum yang adil dan tidak adil."),
  exem: mp('exem', "Rangkaian kasus Franklin: si bangsawan istana, si politikus, si kikir, masing-masing membayar terlalu mahal untuk peluitnya."),
  ground9: { text: "Toko buah Huxley, dari sebuah kuliah untuk para pekerja pada 1863.", facts: () => [] },
  cases: { text: "Kasus-kasusnya: dua apel yang dicoba, masing-masing keras, hijau, dan asam. Induksi menggeneralisasi dari kasus-kasus itu.", facts: () => [['cases', `${M.APPLES.tried}`], ["Huxley", "“a very small basis”"]] },
  law: { text: "Hukum umum, dicapai lewat induksi dan dipakai sebagai premis deduksi.", facts: () => [['law', M.APPLES.law]] },
  newcase: { text: "Kasus baru: premis minor, “this apple is hard and green”.", facts: () => [] },
  verdict: { text: "Kesimpulan silogisme, dan keputusannya.", facts: () => [['conclusion', M.APPLES.verdict]] },
  ground10: { text: "Argumen untuk tembok penahan banjir kota, dibuat khusus untuk Atlas: empat paragraf, masing-masing tentang satu banjir.", facts: () => [] },
  cards: { text: "Paragraf-paragrafnya. Tinggi menunjukkan seberapa kuat tiap paragraf mendukung klaim.", facts: s => [['order', M.arrW(M.U(s, 'arrange')) < 0.5 ? 'chronological' : "urutan kepentingan"], ...M.FLOOD.map(f => [f.name, `strength ${f.weight}`])] },
  strongest: { text: "Paragraf terkuat: terakhir dalam urutan kepentingan, sehingga itulah yang dibawa pulang pembaca.", facts: () => { const b = M.FLOOD.reduce((x, f) => f.weight > x.weight ? f : x); return [['paragraph', b.name]]; } },
  ground11: { text: "Sebuah draf siswa berisi tujuh kalimat bernomor, ditulis untuk Atlas.", facts: () => [] },
  draft: { text: "Kalimat-kalimat draf secara berurutan. Kalimat baru harus mengikuti kalimat yang dijelaskan atau yang dirujuknya.", facts: () => [['sentences', `${M.DRAFT.n}`]] },
  newsent: { text: "Kalimat yang akan ditambahkan. Dicoba setelah kalimat 2, ia merujuk ke sesuatu yang tidak ada di sana; setelah kalimat 5, ia cocok.", facts: () => [["penempatan terbaik", `setelah kalimat ${M.DRAFT.right}`]] },
};
