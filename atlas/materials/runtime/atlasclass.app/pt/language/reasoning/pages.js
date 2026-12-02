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
    kicker: "Capítulo 3", title: "Raciocínio e organização", sub: "a linha de raciocínio, o comentário e as transições",
    body: `
      <p class="lede">Um argumento não é uma pilha de bons pontos. É um caminho: cada passo precisa levar ao seguinte, e o último passo precisa ser a tese.</p>
      <p>O curso chama esse caminho de <b>linha de raciocínio</b> (line of reasoning): as afirmações que um autor faz, em ordem, cada uma apoiada por evidência e explicada por comentário, que juntas justificam a tese. A sua grande ideia, nas palavras do CED: ‘Writers guide understanding of a text’s lines of reasoning and claims through that text’s organization and integration of evidence.’</p>
      <p>A figura desenha um argumento como pedras num rio. A evidência (azul) leva a uma afirmação; três afirmações, três parágrafos de desenvolvimento, levam à tese (vermelho). O leitor atravessa uma pedra de cada vez. Se falta uma pedra, ou se duas ficam longe demais uma da outra, o leitor para.</p>
      <p>Este capítulo cobre os dois lados da habilidade. Leitura (categoria de habilidade 5): descrever uma linha de raciocínio e dizer se ela sustenta a tese, explicar como a organização cria unidade e coerência e reconhecer métodos de desenvolvimento. Escrita (categoria 6): construir uma linha de raciocínio com comentário, guiar o leitor com transições e escolher métodos de desenvolvimento que façam o seu argumento avançar.</p>
      <p>Na prova, as questões de raciocínio e organização são ${E.read} da múltipla escolha (leitura) e ${E.write} (escrita). Em cada uma das ${E.essays} redações, a linha B, ${E.rowB} dos ${E.points} pontos, premia o comentário que explica de forma consistente como a sua evidência sustenta uma linha de raciocínio.</p>`,
    cam: { target: [ST.path + 0.5, 2.2, 0], az: -8, el: 16, dist: 66 }, lit: 'thesis', look: {}, scene: 'path',
    fig: "Uma linha de raciocínio",
  },
  {
    kicker: "5.A · a linha de raciocínio", title: "A linha de raciocínio", sub: "primeiro a tese, ou uma tese a que se chega",
    body: `
      <p class="lede">A line of reasoning can run in either direction. The CED names both.</p>
      <ul>
        <li><b>Claim, then justify</b>: the writer states the thesis and then develops reasons for it. Paine opens <i>Common Sense</i> this way, with the position first:</li>
      </ul>
      ${q("Society in every state is a blessing, but government even in its best state is but a necessary evil; in its worst state an intolerable one …", "Thomas Paine, <i>Common Sense</i>, 1776")}
      <ul>
        <li><b>Reasoning, then the thesis</b>: the writer leads the reader through premises and evidence and arrives at the thesis at the end. The Declaration of Independence states its principles, lists ‘Facts … submitted to a candid world’, and only then concludes:</li>
      </ul>
      ${q("We, therefore, the Representatives of the united States of America … solemnly publish and declare, That these United Colonies are, and of Right ought to be Free and Independent States …", "Declaração de Independência, 1776")}
      <p>Thesis-first is clear and easy to follow. Thesis-last lets a skeptical audience accept each step before it sees where the steps lead.</p>
      <p>Either way, <b>the sequence of paragraphs reveals the line of reasoning</b>. To describe one, give each paragraph a job in a few words (‘sets out the principle’, ‘offers the evidence’, ‘answers the objection’, ‘draws the conclusion’) and say how each job depends on the one before it.</p>`,
    cam: { target: [ST.twoways, 1, 0], az: -4, el: 30, dist: 56 }, lit: 'last', look: {}, scene: 'twoways',
    fig: "Tese primeiro, tese por último",
  },
  {
    kicker: "6.A · comentário", title: "Comentário", sub: "explicar como a evidência prova a afirmação",
    body: `
      <p class="lede">Evidence does not explain itself. <b>Commentary</b> is the writer’s explanation of how a piece of evidence supports a claim, and why it matters to the argument.</p>
      <p>The CED puts it in three statements: writers explain their reasoning through commentary that connects chosen evidence to a claim; commentary explains the significance and relevance of evidence in relation to the line of reasoning; and a body paragraph makes a claim, supports it with evidence, and provides commentary that explains how the paragraph contributes to the reasoning of the argument.</p>
      <p>Compare two versions of the same body paragraph (written for Atlas) about Paine’s line ‘The first a patron, the last a punisher’:</p>
      ${tbl(['', "o que faz"], [
        ["<b>Resumo.</b> Paine says that society is a patron and government is a punisher. He compares the two of them.", "repete a evidência; termina onde começou"],
        ["<b>Comentário.</b> By pairing society and government in two four-word phrases, Paine makes the contrast sound like a rule, not an opinion: one gives, the other only corrects. A reader who accepts it has already accepted that government should be kept small, the premise Paine needs before he asks colonists to design their own.", "explica como a redação das palavras age sobre o leitor e a liga à linha de raciocínio"],
      ])}
      <p>In the figure the evidence is a block on the ground and the claim a platform above it. Commentary (red) is the ramp built between them, plank by plank, and the reader walks up it. Summary only circles the evidence and comes back to where it started.</p>
      <p>A test for your own commentary: could the sentence be written by someone who had not read the passage? If it only repeats the passage, it is summary. Commentary answers ‘so what?’ and ‘how?’</p>`,
    cam: { target: [ST.commentary, 2.2, 0], az: -12, el: 16, dist: 48 }, lit: 'commentary', look: {}, scene: 'commentary',
    fig: "O comentário leva o leitor para cima",
  },
  {
    kicker: "5.A · quando o raciocínio falha", title: "O raciocínio sustenta a tese?", sub: "lacunas e argumentos capciosos ou ilógicos",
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
    fig: "Um passo que falta",
  },
  {
    kicker: "5.B · unidade e coerência", title: "Unidade e coerência", sub: "uma só linha, cada ideia ligada à seguinte",
    body: `
      <p class="lede">Explain how the organization of a text creates unity and coherence and reflects a line of reasoning.</p>
      <p>A paragraph has <b>unity</b> when every sentence serves its claim. It has <b>coherence</b> when each idea leads logically to the next. The CED describes coherence at three levels:</p>
      ${tbl(['level', "o que liga"], M.LEVELS.map(l => [l.name.toLowerCase(), l.text]))}
      <p>The figure lights the links one level at a time: clause to clause inside each sentence, sentence to sentence inside each paragraph, then paragraph to paragraph across the text. One sentence (grey) is off topic. Nothing links to it, because it serves no claim: it breaks the paragraph’s unity.</p>
      <p>An example (written for Atlas): ‘(1) The library should open on Sundays. (2) Sunday is the only day many working parents can bring their children. (3) The building was designed in 1931. (4) Families who cannot come on weekdays now have no access at all.’ Sentence 3 is true but serves no claim; sentences 2 and 4 link, because both explain who needs Sunday hours. Deleting sentence 3 restores unity.</p>`,
    cam: { target: [ST.levels, 0.6, 0.4], az: -8, el: 48, dist: 36 }, lit: 'links', look: {}, scene: 'levels',
    fig: "Coerência em três níveis",
  },
  {
    kicker: "5.B · repetição e referência", title: "Repetição, sinônimos, pronomes, estrutura paralela", sub: "os fios que amarram um texto",
    body: `
      <p class="lede">‘Repetition, synonyms, pronoun references, and parallel structure may indicate or develop a relationship between elements of a text’.</p>
      ${q("In the future days, which we seek to make secure, we look forward to a world founded upon four essential human freedoms. The first is freedom of speech and expression—everywhere in the world. The second is freedom of every person to worship God in his own way—everywhere in the world. The third is freedom from want … everywhere in the world. The fourth is freedom from fear … anywhere in the world.", "Franklin D. Roosevelt, mensagem anual ao Congresso, 6 de janeiro de 1941")}
      <ul>
        <li><b>Parallel structure</b>: four sentences built on one frame, ‘The first is … The second is …’. The reader sees at once that they are four items of one list, equal in rank.</li>
        <li><b>Repetition</b>: ‘everywhere in the world’ closes each sentence, so the scope of every freedom is the same. The fourth changes to ‘anywhere’: no nation should be able to commit aggression against any neighbor, anywhere.</li>
        <li><b>Pronoun reference</b> and <b>synonyms</b> point back without repeating: Eisenhower, having described ‘an immense military establishment and a large arms industry’, continues ‘We recognize the imperative need for <i>this development</i>.’</li>
      </ul>
      <p>In the figure, the frame (blue) and the repeated ending (red) are threaded together from sentence to sentence; only the middle of each sentence changes.</p>`,
    cam: { target: [ST.threads - 0.8, 0.6, 0], az: -4, el: 50, dist: 50 }, lit: 'ends', look: {}, scene: 'threads',
    fig: "Quatro frases sobre uma moldura",
  },
  {
    kicker: "6.B · transições", title: "Transições como sinalização", sub: "palavras, expressões e frases que mostram como as ideias se relacionam",
    body: `
      <p class="lede"><b>Transitional elements</b> ‘are words or other elements (phrases, clauses, sentences, or paragraphs) that assist in creating coherence among sentences, paragraphs, or sections in a text by showing relationships among ideas’.</p>
      <p>Each transition makes a promise about the next idea. The figure draws each as a bridge whose shape is that promise:</p>
      ${tbl(['relationship', 'transitions', "a ponte"], M.TRANS.map(t => [t.name, t.words.join(', '), t.shape]))}
      <p>Eisenhower turns twice in two sentences:</p>
      ${q("We recognize the imperative need for this development. Yet we must not fail to comprehend its grave implications.", "Dwight D. Eisenhower, discurso de despedida, 17 de janeiro de 1961")}
      <p>The first sentence concedes; ‘Yet’ turns to his real point. A transition can also be a whole sentence: his next section opens ‘Akin to, and largely responsible for the sweeping changes in our industrial-military posture, has been the technological revolution during recent decades’, which ties what came before to what follows.</p>
      <p>Transitions also introduce evidence and show how it relates to other ideas. The Declaration turns from principle to proof with a single transitional sentence: ‘To prove this, let Facts be submitted to a candid world.’</p>`,
    cam: { target: [ST.bridges, 1.2, 1.2], az: -8, el: 34, dist: 76 }, lit: 'contrast', look: {}, scene: 'bridges',
    fig: "Cada ponte com a forma da sua relação",
  },
  {
    kicker: "5.C · métodos de desenvolvimento", title: "Métodos de desenvolvimento", sub: "maneiras comuns de desenvolver e organizar o raciocínio",
    body: `
      <p class="lede">‘Methods of development are common approaches writers frequently use to develop and organize the reasoning of their arguments. A method of development provides an audience with the means to trace a writer’s reasoning’.</p>
      <p>The CED names ‘some typical methods’: narration, cause-effect, comparison-contrast, definition, and description. Its own teaching examples add classification, and every argument uses examples.</p>
      ${tbl(['method', "desenvolve uma ideia por meio de"], M.METHODS.map(m => [m.name + (m.core ? '' : ' *'), m.text]))}
      <p style="font-size: 14px; color: var(--muted)">* not in the course description’s list, but common, and worth recognizing.</p>
      <p>The figure sets them on one shelf, each a different paper machine: a strip of events with a reflection card, an object turned to show its features, a term inside a fence of features, two columns matched pair by pair, falling dominoes, things sorted into bins, a claim held up by examples.</p>
      <p>The exam asks you to recognize a method and explain how it serves the writer’s <i>purpose</i>. Name the method, then say what it lets the writer do: a definition sets the terms of a debate; a cause-effect chain makes a danger feel inevitable; a narrative makes an abstract point personal. Most arguments mix several.</p>`,
    cam: { target: [ST.shelf, 1.2, 0], az: -6, el: 18, dist: 100 }, lit: 'shelf', look: {}, scene: 'shelf',
    fig: "Métodos de desenvolvimento numa só estante",
  },
  {
    kicker: "5.C · narração", title: "Narração", sub: "uma experiência e o que ela significa",
    body: `
      <p class="lede">‘When developing ideas through narration, writers offer details about real-life experiences and offer reflections and insights on the significance of those experiences’.</p>
      ${q("When I was a child of seven years old, my friends, on a holiday, filled my pocket with coppers. I went directly to a shop where they sold toys for children; and, being charmed with the sound of a <i>whistle</i>, that I met by the way in the hands of another boy, I voluntarily offered and gave all my money for one.", "Benjamin Franklin, ‘The Whistle’, carta a Madame Brillon, novembro de 1779")}
      <p>The story is specific: his age, the coppers, the shop, the boy he heard. His family tells him he paid four times what it was worth. Then comes the reflection: ‘This, however, was afterwards of use to me’. Whenever he was tempted to buy something unnecessary, he told himself not to give too much for the whistle.</p>
      <p>From there the essay turns to a run of cases (the courtier, the politician, the miser), each judged with the same phrase, and ends on the general claim:</p>
      ${q("In short, I conceive that great part of the miseries of mankind are brought upon them by the false estimates they have made of the value of things, and by their <i>giving too much for their whistles</i>.", "Franklin, ‘The Whistle’")}
      <p>Narration gives the argument a memorable image; the reflection turns the image into a standard the reader can apply. In the figure the events light one by one along the strip, and the last stop is the standing card: the reflection.</p>`,
    cam: { target: [shelfX('narr'), 1.0, 0.4], az: -10, el: 20, dist: 18 }, lit: 'narr', look: {}, scene: 'shelf',
    fig: "Acontecimentos e depois reflexão",
  },
  {
    kicker: "5.C · causa e efeito", title: "Causa e efeito", sub: "uma causa e suas consequências, ou causas e o seu efeito",
    body: `
      <p class="lede">‘When developing ideas through cause-effect, writers present a cause, assert effects or consequences of that cause, or present a series of causes and the subsequent effect(s)’.</p>
      ${q("The alternate domination of one faction over another, sharpened by the spirit of revenge natural to party dissension, which in different ages and countries has perpetrated the most horrid enormities, is itself a frightful despotism. But this leads at length to a more formal and permanent despotism. The disorders and miseries which result gradually incline the minds of men to seek security and repose in the absolute power of an individual …", "George Washington, Farewell Address (Discurso de Despedida), 1796")}
      <p>Washington builds a chain, each link the cause of the next: parties take turns dominating; the disorder that results makes people long for security; they turn to one strong man; and ‘the chief of some prevailing faction’ rises ‘on the ruins of public liberty’. Like the dominoes in the figure, the first one falling makes the last one fall.</p>
      <p>The purpose is in the chain. Party spirit in 1796 looks like a nuisance; traced to its end, it is a road to tyranny. That is why ‘a wise people’ should ‘discourage and restrain it’.</p>
      <p>When you analyze a causal argument, check each link. A chain is only as strong as its weakest step, which is where a careful reader, or an opponent, will push.</p>`,
    cam: { target: [shelfX('cause'), 1.0, 0], az: -12, el: 18, dist: 17 }, lit: 'cause', look: {}, scene: 'shelf',
    fig: "Cada elo é a causa do seguinte",
  },
  {
    kicker: "5.C · comparação e contraste", title: "Comparação e contraste", sub: "em categorias semelhantes",
    body: `
      <p class="lede">‘When developing ideas through comparison-contrast, writers present a category of comparison and then examine the similarities and/or differences between the objects of the comparison. When analyzing similarities and/or differences, like categories of comparison must be used’.</p>
      <p>In <i>Life on the Mississippi</i>, Twain describes a sunset as he saw it before he learned to pilot, then the same sunset as a pilot would read it, feature by feature:</p>
      ${q("This sun means that we are going to have wind to-morrow; that floating log means that the river is rising, small thanks to it; that slanting mark on the water refers to a bluff reef which is going to kill somebody’s steamboat one of these nights …", "Mark Twain, <i>Life on the Mississippi</i>, 1883")}
      <p>The categories match: the sun, the log, the slanting mark, the ‘boils’, the dead tree appear in both versions, first as beauty, then as information. Because the categories are alike, the difference is entirely in the viewer, which is his point: ‘All the grace, the beauty, the poetry had gone out of the majestic river!’</p>
      <p>Paine’s contrast of society and government works the same way: origin (‘Society is produced by our wants, and government by our wickedness’), effect (one ‘promotes our happiness positively’, the other ‘negatively by restraining our vices’), role (‘The first a patron, the last a punisher’).</p>
      <p>A comparison in unlike categories (one thing’s cost against another’s beauty) proves nothing. In the figure the two columns are matched row by row, and the bar crosses one like pair at a time.</p>`,
    cam: { target: [shelfX('comp'), 0.8, 0], az: -8, el: 34, dist: 17 }, lit: 'comp', look: {}, scene: 'shelf',
    fig: "Categorias equivalentes, par por par",
  },
  {
    kicker: "5.C · definição e descrição", title: "Definição e descrição", sub: "o que uma coisa é e como ela é",
    body: `
      <p class="lede">‘When developing ideas through a definition or description, writers relate the characteristics, features, or sensory details of an object or idea, sometimes using examples or illustrations’.</p>
      <p>A <b>definition</b> draws a boundary: these features are inside it, those are not. Arguments often turn on one, because whoever defines the term sets the terms of the debate. Newman defines a gentleman by what he does not do:</p>
      ${q("Hence it is that it is almost a definition of a gentleman to say he is one who never inflicts pain. This description is both refined and, as far as it goes, accurate.", "John Henry Newman, <i>The Idea of a University</i>, Discourse VIII (1852)")}
      <p>He then illustrates it with a comparison (the gentleman is ‘like an easy chair or a good fire’) and a list of what he avoids: ‘all clashing of opinion, or collision of feeling, all restraint, or suspicion, or gloom, or resentment’. Note the qualifier ‘almost’: he offers the definition as nearly, not wholly, complete.</p>
      <p><b>Description</b> gives the sensory details of a thing. Twain’s sunset is all detail: ‘A broad expanse of the river was turned to blood; in the middle distance the red hue brightened into gold, through which a solitary log came floating, black and conspicuous’. The description is not decoration: it is what he loses, so its richness is the measure of the loss.</p>
      <p>In the figure the term sits inside a fence of defining features, and something that lacks them is turned away; beside it, an object turns to show its details.</p>`,
    cam: { target: [(shelfX('desc') + shelfX('defn')) / 2, 1.0, 0], az: -8, el: 22, dist: 24 }, lit: 'defn', look: {}, scene: 'shelf',
    fig: "Uma fronteira e os detalhes",
  },
  {
    kicker: "5.A · raciocínio indutivo e dedutivo", title: "Raciocínio indutivo e dedutivo", sub: "de casos a uma regra, de uma regra a um caso",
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
    fig: "Casos para cima, a lei para baixo",
  },
  {
    kicker: "6.A · organizar um argumento", title: "Organizar um argumento", sub: "a ordem dos parágrafos faz parte do raciocínio",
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
    fig: "Os mesmos parágrafos, duas ordens",
  },
  {
    kicker: "6.C · escrever a sua própria linha de raciocínio", title: "Escrever uma linha de raciocínio", sub: "afirmações em ordem, comentário o tempo todo, métodos que fazem o argumento avançar",
    body: `
      <p class="lede">On all three essays, Row B of the rubric scores evidence and commentary together, from 0 to ${E.rowB}, and its top band asks you to <i>consistently</i> explain how the evidence supports a line of reasoning.</p>
      ${tbl(["Linha B", "comentário neste nível"], [
        ['1', "resume a evidência, mas não explica como ela sustenta o argumento"],
        ['2', "explica como parte da evidência se relaciona com o argumento, mas não se estabelece uma linha de raciocínio, ou ela é falha"],
        ['3', "explica como parte da evidência sustenta uma linha de raciocínio"],
        ['4', "explica de modo consistente como a evidência sustenta uma linha de raciocínio"],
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
    fig: "Comentário a cada passo",
  },
  {
    kicker: "5.A · questões de leitura", title: "Questões de raciocínio: leitura", sub: "o que a prova pergunta sobre a organização de um texto",
    body: `
      <p class="lede">As questões de leitura sobre raciocínio e organização perguntam o que uma parte do texto <i>faz</i> no argumento, não o que ela diz.</p>
      <p>Enunciados típicos:</p>
      <ul>
        <li>‘In the fourth paragraph, the writer introduces a hypothetical scenario primarily to …’</li>
        <li>‘The writer criticizes the logic of those who … on the grounds that they have …’</li>
        <li>‘Which of the following best describes the function of the third paragraph in relation to the second?’</li>
        <li>‘The writer develops the argument in the passage primarily by …’ (um método de desenvolvimento)</li>
        <li>‘The shift in the passage from … to … serves to …’</li>
      </ul>
      <p>Um método que funciona:</p>
      <ol>
        <li>Enquanto lê, anote na margem a função de cada parágrafo, com um verbo: <i>concedes</i>, <i>illustrates</i>, <i>defines</i>, <i>turns</i>, <i>concludes</i>.</li>
        <li>Numa questão ‘primarily to’, encontre a afirmação que a parte serve. A resposta nomeia essa função, não um detalhe dentro dela.</li>
        <li>Elimine alternativas que são verdadeiras para o texto, mas não para aquela parte, e as que são fortes demais (‘proves’, ‘refutes entirely’) ou estreitas demais.</li>
        <li>Observe as transições: ‘But’, ‘Yet’ e ‘however’ marcam as viradas em que o raciocínio muda de direção, e as questões se concentram aí.</li>
      </ol>`,
    cam: { target: [ST.path + 1, 2.2, 0], az: 16, el: 22, dist: 64 }, lit: 'claim', look: {}, scene: 'path',
    fig: "O que cada parte faz",
  },
  {
    kicker: "6.B · questões de escrita", title: "Questões de raciocínio: escrita", sub: "a transição, a posição, a explicação",
    body: `
      <p class="lede">As questões de escrita apresentam o rascunho de um aluno, com frases numeradas, e pedem que você o revise como o autor deseja. Três tipos testam este capítulo.</p>
      <ul>
        <li><b>Qual é a melhor transição?</b> ‘The writer wants to add a phrase at the beginning of sentence 5 to set up a comparison with the idea discussed in sentence 4.’ Ignore as alternativas no início. Diga com suas palavras como a frase 5 se relaciona com a frase 4 (acrescenta, contrasta, resulta, ilustra, concede) e então escolha a palavra que nomeia essa relação. As alternativas erradas costumam ser boas transições para outra relação.</li>
        <li><b>Onde a frase deve entrar?</b> ‘The writer wants to add the following sentence to the third paragraph … Where would the sentence best be placed?’ Olhe as primeiras palavras da frase nova: um pronome (‘This means’, ‘These’) ou uma transição deve apontar para algo específico. Coloque-a logo depois da frase que ela explica. Na figura, a frase nova tenta um lugar em que nada vem antes para ser explicado e passa para aquele em que se encaixa.</li>
        <li><b>Qual versão explica melhor?</b> ‘The writer wants to provide a convincing explanation for why …’ A resposta é comentário (commentary): diz <i>como</i> ou <i>por que</i>, ligado à afirmação. As respostas erradas acrescentam um fato, uma data ou um ponto relacionado sem explicá-lo.</li>
      </ul>
      <p>Também são comuns: qual frase deve ser excluída (a que quebra a unidade) e qual ordem de frases ou de parágrafos é a mais lógica (aquela em que cada passo depende apenas dos anteriores).</p>
      <p>A questão sempre diz qual é o objetivo do autor. Releia esse objetivo antes de escolher e escolha a opção que o cumpre, não a que soa melhor.</p>`,
    cam: { target: [ST.insert + 1.5, 0.4, 0], az: -12, el: 50, dist: 34 }, lit: 'newsent', look: {}, scene: 'insert',
    fig: "Onde a frase se encaixa",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const tr = s => M.TRANS[M.transAt(s).k];
const meth = k => M.METHODS.find(m => m.key === k);
const mp = (k, extra) => ({ text: `${meth(k).name}: ${meth(k).text}.${extra ? ` ${extra}` : ''}`, facts: () => [['in the CED list', meth(k).core ? 'yes' : "não: um acréscimo comum"]] });
const transPlate = t => ({ text: `${t.name}: ${t.rel}. A ponte: ${t.shape}.`, facts: () => [['transitions', t.words.join(', ')]] });
export const PLATES = {
  ground: { text: "O argumento inteiro: o que o leitor atravessa da primeira frase à última.", facts: () => [["parágrafos de desenvolvimento", `${M.CLAIMS}`], ['steps', `${M.STEPS}`]] },
  evid: { text: "Evidência: os fatos, exemplos, detalhes e citações em que uma afirmação se apoia. Sozinha, ela não prova nada; o comentário a conecta.", facts: () => [['kinds', "fatos, estatísticas, anedotas, observações, citações, opiniões de especialistas"]] },
  claim: { text: "Afirmações: o ponto de cada parágrafo de desenvolvimento, um passo na linha de raciocínio rumo à tese.", facts: () => [['claims', `${M.CLAIMS}`]] },
  thesis: { text: "A tese: a posição que toda a linha de raciocínio justifica. Pode vir primeiro ou ser alcançada no fim.", facts: () => [] },
  reader: { text: "O leitor, conduzido passo a passo. Cada pedra deve ser alcançável a partir da anterior.", facts: s => [["no passo", `${Math.min(Math.floor(M.walkAt(M.U(s, 'path'))) + 1, M.STEPS)} of ${M.STEPS}`]] },
  ground2: { text: "Dois argumentos com as mesmas partes em duas ordens.", facts: () => [] },
  first: { text: "Tese primeiro: o autor enuncia a afirmação e depois desenvolve o raciocínio que a justifica. Claro desde o início.", facts: () => [['example', "Paine, Common Sense: a sociedade é uma bênção, o governo é um mal necessário"]] },
  last: { text: "Tese por último: o autor conduz o leitor pelo raciocínio e chega à tese. Bom para um público cético.", facts: () => [['example', "a Declaração: princípios, fatos e depois “We, therefore …”"]] },
  ground3: { text: 'One body paragraph: a claim, evidence for it, and commentary explaining how the paragraph contributes to the reasoning.', facts: () => [] },
  cevid: { text: "A evidência: o que o autor pode mostrar. Aqui, uma citação do texto.", facts: () => [["se explica sozinha?", 'no']] },
  cclaim: { text: "A afirmação que o parágrafo defende, acima da evidência: o leitor precisa ser levado até ela.", facts: () => [] },
  commentary: { text: 'Commentary: how and why this evidence supports this claim, and its significance for the line of reasoning.', facts: s => [["rampa construída", `${Math.round(M.PLANKS * M.comU(M.U(s, 'commentary')).build)} de ${M.PLANKS} tábuas`]] },
  summary: { text: "Resumo: repetir a evidência. Ele dá voltas e termina onde começou: a faixa de 1 ponto da Linha B.", facts: () => [["voltas por ciclo", `${M.SUMMARY_LAPS}`]] },
  creader: { text: "O leitor, levado da evidência à afirmação apenas pelo comentário.", facts: () => [] },
  ground4: { text: "Um argumento que Paine cita para refutá-lo: a América prosperou sob a Grã-Bretanha, então deve continuar ligada a ela.", facts: () => [["Paine", "“Nothing can be more fallacious than this kind of argument.”"]] },
  gstones: { text: "Os passos declarados: evidência (ela prosperou) e conclusão (então deve ficar).", facts: () => [] },
  missing: { text: "O passo que falta: a suposição de que o que ajudou uma vez sempre ajudará. Declarada, é claramente falsa: uma criança que cresceu com leite ainda precisa de carne.", facts: s => [['now', M.gapU(M.U(s, 'gap')).fill > 0.5 ? "declarado e exposto" : 'unstated']] },
  greader: { text: 'The reader stops where a step is missing: the argument is specious.', facts: () => [] },
  text: { text: "Um texto inteiro: três parágrafos, cada um de frases, cada frase de orações.", facts: () => [['sentences', `${M.PARAS.reduce((a, b) => a + b)}`]] },
  paras: { text: "Parágrafos: cada um desenvolve uma afirmação.", facts: () => [['paragraphs', `${M.PARAS.length}`]] },
  sents: { text: "Frases, cada uma com duas orações.", facts: () => [] },
  stray: { text: "Uma frase fora do tema: talvez verdadeira, mas não serve a nenhuma afirmação, então nada se liga a ela. Excluí-la restaura a unidade.", facts: () => [['where', `parágrafo ${M.STRAY.para + 1}, frase ${M.STRAY.sent + 1}`]] },
  links: { text: 'Coherence: the logical links between ideas, at each level.', facts: s => { const l = M.LEVELS[M.part(s, 'levels', 3).k]; return [['level', l.name], ['', l.text]]; } },
  ground6: { text: "As quatro liberdades de Roosevelt, 6 de janeiro de 1941.", facts: () => [['freedoms', `${M.FREEDOMS.length}`]] },
  ords: { text: "A estrutura repetida: “The first is … The second is …”: o paralelismo marca quatro itens de uma mesma lista.", facts: () => M.FREEDOMS.map(f => [f.ord.toLowerCase(), f.name]) },
  names: { text: "As liberdades em si: a única parte de cada frase que muda.", facts: () => M.FREEDOMS.map((f, i) => [`${i + 1}`, f.name]) },
  ends: { text: "O final repetido dá a todas as liberdades o mesmo alcance. A quarta diz “anywhere”.", facts: () => M.FREEDOMS.map((f, i) => [`${i + 1}`, f.end]) },
  threadz: { text: 'Repetition and parallel structure develop the relationship between the sentences.', facts: () => [] },
  ground7: { text: "Uma linha de raciocínio: oito ideias unidas por sete transições.", facts: s => [['crossing', tr(s).name]] },
  ideas: { text: "As ideias: frases ou parágrafos. As transições entre elas dizem como cada uma se relaciona com a anterior.", facts: () => [] },
  breader: { text: "O leitor, atravessando uma transição de cada vez.", facts: s => [['now', `${tr(s).name}: ${tr(s).words.slice(0, 3).join(', ')}`]] },
  ...Object.fromEntries(M.TRANS.map(t => [t.key, transPlate(t)])),
  shelf: { text: 'Methods of development: common approaches that develop and organize an argument’s reasoning and let the reader trace it.', facts: () => [["métodos mostrados", `${M.METHODS.length}`], ['named in the course description', `${M.METHODS.filter(m => m.core).length}`]] },
  narr: mp('narr', 'Events in time order, then a reflection on their significance. Franklin: the whistle, then “Don’t give too much for the whistle.”'),
  desc: mp('desc', "O pôr do sol de Twain antes de ele aprender o rio."),
  defn: mp('defn', "Newman: um cavalheiro é “one who never inflicts pain”."),
  comp: mp('comp', 'Like categories must be used. Twain: the same sunset, feature by feature, as beauty and as information.'),
  cause: mp('cause', "Washington: facção → desordem → o desejo de um homem forte → despotismo."),
  class: mp('class', "Classificar por um único princípio, como numa distinção entre leis justas e injustas."),
  exem: mp('exem', "A série de casos de Franklin: o cortesão, o político, o avarento, cada um pagando demais pelo seu apito."),
  ground9: { text: "A loja de frutas de Huxley, numa palestra para trabalhadores em 1863.", facts: () => [] },
  cases: { text: "Os casos: duas maçãs testadas, cada uma dura, verde e azeda. A indução generaliza a partir delas.", facts: () => [['cases', `${M.APPLES.tried}`], ["Huxley", "“a very small basis”"]] },
  law: { text: "A lei geral, alcançada por indução e usada como premissa de uma dedução.", facts: () => [['law', M.APPLES.law]] },
  newcase: { text: "Um caso novo: a premissa menor, “this apple is hard and green”.", facts: () => [] },
  verdict: { text: "A conclusão do silogismo e a decisão.", facts: () => [['conclusion', M.APPLES.verdict]] },
  ground10: { text: "Um argumento a favor de um muro de contenção de enchentes numa cidade, inventado para o Atlas: quatro parágrafos, cada um sobre uma enchente.", facts: () => [] },
  cards: { text: "Os parágrafos. A altura mostra com que força cada um sustenta a afirmação.", facts: s => [['order', M.arrW(M.U(s, 'arrange')) < 0.5 ? 'chronological' : "ordem de importância"], ...M.FLOOD.map(f => [f.name, `strength ${f.weight}`])] },
  strongest: { text: "O parágrafo mais forte: o último na ordem de importância, então é o que o leitor leva consigo.", facts: () => { const b = M.FLOOD.reduce((x, f) => f.weight > x.weight ? f : x); return [['paragraph', b.name]]; } },
  ground11: { text: "Um rascunho de aluno com sete frases numeradas, escrito para o Atlas.", facts: () => [] },
  draft: { text: "As frases do rascunho em ordem. Uma frase nova deve vir depois daquela que ela explica ou retoma.", facts: () => [['sentences', `${M.DRAFT.n}`]] },
  newsent: { text: "A frase a acrescentar. Testada depois da frase 2, não retoma nada ali; depois da frase 5, ela se encaixa.", facts: () => [["melhor posição", `depois da frase ${M.DRAFT.right}`]] },
};
