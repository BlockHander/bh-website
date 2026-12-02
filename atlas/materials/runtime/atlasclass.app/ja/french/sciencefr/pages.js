// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the French (examples, the article, the interview, the instructions, the essay)
// is written for Atlas, set inside lang="fr" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ja/js/speech.js';

const fr = t => `<i lang="fr">${t}</i>`;
const passage = lines => `<ol class="passage" lang="fr">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const table = (rows, head) => `<table class="data">${head ? `<tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>` : ''}${rows.map(r => `<tr>${r.map((c, i) => `<td${i === 0 ? ' lang="fr"' : ''}>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const survey = table(M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]), [`<span lang="fr">${M.SURVEY.title}</span>`, '%']);
const pct = k => M.SURVEY.rows[k][1];
// the essay's audio source (Source 1), in Senegalese voices: written for Atlas, the speakers hypothetical
const SOURCE1 = [
  ['A', "Au Sénégal, le paiement par téléphone fait désormais partie de la vie quotidienne, du taxi au marché."],
  ['B', "Moi, je paie presque tout avec mon téléphone. C’est rapide, et je n’ai plus peur de perdre mon portefeuille."],
  ['A', "Mais quand le réseau tombe en panne, certains commerçants ne peuvent plus rien vendre. C’est pourquoi beaucoup gardent toujours un peu d’argent liquide."],
];

export const PAGES = [
  {
    kicker: "第4章", title: "科学と技術", sub: "文脈の中の語、結びつく資料、そして小論文",
    body: `
      <p class="lede">Unit 4 asks how science and technology change people’s lives in French-speaking communities, and it asks more of your French: academic vocabulary, sources read together, and an argument of your own.</p>
      <p>Its essential questions: ${M.QUESTIONS.map(([f, e]) => `${fr(f)} (${e})`).join('; ')}.</p>
      <p>The francophone world gives the unit its examples: ${M.FACTS.map(f => `<b>${f.who}</b>, ${f.what}`).join('; ')}.</p>
      <p>The unit’s reading and listening skills are two:</p>
      <ul>
        <li>Determine the meaning of words and phrases using textual cues;</li>
        <li>Connect information within or across sources;</li>
      </ul>
      <p>and its writing skills all build toward one exam task, the <b>Argumentative Essay</b>: ${M.ESSAY.minutes} minutes, ${M.ESSAY.weight} of the exam, ${M.ESSAY.points} points. You read two sources, hear a third (twice), and defend your own position, using all three.</p>
      <p>The figure is that task in miniature. Three sources (blue) stand on the left: ${M.SOURCES.map(s => `${s.name}, ${fr(s.fr)}`).join('; ')}. Each is tied in turn to a claim on the right, and the claims hold up one position (red): ${fr(M.POSITION)}</p>`,
    cam: { target: [ST.sources, 2.2, 0], az: -8, el: 14, dist: 38 }, lit: 'position', look: {}, scene: 'sources',
    fig: "1つの立場を支える3つの資料",
  },
  {
    kicker: '4.1 · words in context', title: "文脈から語を読み取る", sub: "まわりの語から知らない語を読み取る",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. On the exam, no one gives you a glossary.</p>
      <p>The figure’s sentence, from a fishing port in Senegal (written for Atlas), has one word you may not know (red): ${fr(M.CONTEXT.words.join(' '))}</p>
      <p>Its neighbors light up one by one (blue): ${M.CONTEXT.cues.map(k => fr(M.CONTEXT.words[k].replace(/[.,]$/, ''))).join(', ')}. Something measured in meters, that keeps fishermen in port: ${fr("la houle")} must be ${M.CONTEXT.gloss}.</p>
      <p>Cues to use, in order:</p>
      <ul>
        <li><b>The topic</b>: what is the sentence about? A port, a phone, a hospital narrows the field.</li>
        <li><b>The grammar</b>: ${fr("la houle")} has an article, so it is a noun, and ${fr("dépasse trois mètres")} (goes over three meters) says it can be measured.</li>
        <li><b>Cause and restatement words</b>: ${fr("parce que")}, ${fr('donc')}, ${fr('mais')}, ${fr('c’est-à-dire')} (that is) often explain the word for you.</li>
        <li><b>The rest of the passage</b>: the word may come back in a form you know, or beside a synonym (${fr("les vagues")}, the waves).</li>
      </ul>
      <p>Word-in-context questions look like ${fr("Que signifie le mot « houle » dans le contexte de l’article ?")} or ${fr("Que veut dire l’expression « … » ?")} The right choice fits <i>this</i> sentence; a real meaning of the word in another context is the usual trap.</p>`,
    cam: { target: [ST.context, 0.6, 0.4], az: 0, el: 40, dist: 52 }, lit: 'unknown', look: {}, scene: 'context',
    fig: "まわりの語が、その語を教えてくれる",
  },
  {
    kicker: '4.2 · word formation', title: "語を分解する", sub: "接頭辞、語根、語尾",
    body: `
      <p class="lede">専門的なフランス語は、一度覚えればどこでも読める部品からできています。</p>
      <p>図では3つの語を分解し、接頭辞を赤、語根を青で示します。</p>
      ${table(M.PARTS.map(p => [p.bits.join(' + '), p.en, p.why]))}
      <p>この単元の読み物で特によく働く部品です。</p>
      ${table(M.AFFIX, ['part', 'means', "例"])}
      <p>補足が2つあります。副詞の語尾${fr('-ment')}は女性形の形容詞につきます（${fr('lente')} → ${fr('lentement')}）が、動詞の語幹につく${fr('-ment')}は名詞を作ります（${fr('développer')} → ${fr("le développement")}）。そして、見たことのない語、たとえば${fr('réutilisable')}は、${fr('ré-')}（もう一度）+ ${fr('utilis-')}（使う）+ ${fr('-able')}に分かれ、「再利用できる」となります。前のページの文脈の手がかりを合わせれば、新しい語のほとんどは意味が見えてきます。</p>`,
    cam: { target: [ST.parts, 0.5, 0.8], az: 0, el: 50, dist: 34 }, lit: 'p0', look: {}, scene: 'parts',
    fig: "接頭辞、語根、語尾",
  },
  {
    kicker: '4.3 · cognates', title: "同源語と faux amis", sub: "英語の似た語が助けになるとき、そして裏切るとき",
    body: `
      <p class="lede">フランス語と英語には、ラテン語や、1066年以降にイングランドで話されたフランス語を通して、何千もの共通の語があります。同源語のほとんどは助けになりますが、${fr("faux amis")}（まぎらわしい語）は誤解のもとになります。</p>
      <p>図では、それぞれのフランス語が、英語の似た語と結ばれています。本物の同源語は青、まぎらわしい語は赤になり、本当の意味も表示されます。</p>
      ${table(M.COGNATES.map(c => [c.fr, c.looks, c.means]), ["フランス", "に見える", 'means'])}
      <p>何度も出てくる faux amis：</p>
      ${table(M.FALSE)}
      <p>試験では、誤答の選択肢がまぎらわしい語であることがよくあります。本文では「現在」の意味なのに、${fr('actuellement')}を“actually”（実は）と読ませる選択肢などです。同源語のせいで文が不自然になるときは、もう一方の意味を試してみましょう。</p>`,
    cam: { target: [ST.cognates, 2, 0], az: -6, el: 16, dist: 38 }, lit: 'cog', look: {}, scene: 'cognates',
    fig: "本物の似た語とまぎらわしい語",
  },
  {
    kicker: '4.4 · article and chart', title: "記事とグラフを結びつける", sub: "同じ事実を、言葉と数字で",
    body: `
      <p class="lede">Connect information within or across sources. The Article and Chart task gives you both and asks what they say together.</p>
      <p>The article (written for Atlas; the vendor is hypothetical):</p>
      <p><b lang="fr">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>And the chart (${M.SURVEY.place}; more than one answer allowed):</p>
      ${survey}
      <p>In the figure a red tie joins sentence ${M.ARTICLE.link + 1} to the bar it describes: ${fr("plus de deux clients sur trois")} is the chart’s ${pct(M.CHART_KEY)}%. Questions on the pair work the same way:</p>
      <ul>
        <li>${fr("Selon l’infographie, …")} reads one number; ${fr("D’après l’article et l’infographie, …")} needs both.</li>
        <li>The article rounds and paraphrases (${fr("plus de deux sur trois")}); the chart is exact. Match the claim to the bar.</li>
        <li>The chart can complicate the article. Sentence 4 mentions only ${fr("certains clients âgés")} who pay cash, but the chart’s ${fr(M.SURVEY.rows[1][0])} bar is ${pct(1)}%: cash is far from gone.</li>
      </ul>
      <p>Numbers in French: a decimal comma (${fr('3,5 %')}), a space before the percent sign, and fractions in words: ${fr("la moitié")} (half), ${fr("un tiers")} (a third), ${fr("un quart")} (a quarter).</p>`,
    cam: { target: [ST.chart + 1.2, 2.2, 0], az: -8, el: 16, dist: 50 }, lit: 'link', look: {}, scene: 'chart',
    fig: "文と、それが述べる棒を結ぶ",
  },
  {
    kicker: '4.5 · the interview', title: "インタビューを聞く", sub: "質問と答えを結びつける",
    body: `
      <p class="lede">Interview is a listening task type: a host asks, a guest answers, and the questions test whether you followed the thread from one answer to the next.</p>
      <p>An interview written for Atlas, in Belgian voices (the engineer and her network are hypothetical; the floods of July 2021 in the Vesdre valley are real):</p>
      ${listen(M.INTERVIEW, { lang: M.INTERVIEW_LANG, label: "インタビューを聞く", kind: 'interview' })}
      <p>The turns rise in order in the figure: question (blue), answer, question, answer. Each answer connects to the one before it:</p>
      <ul>
        <li>The problem (people warned too late, ${fr("quand l’eau était déjà dans la rue")}) explains the invention.</li>
        <li>The invention (${fr("des capteurs qui mesurent le niveau de l’eau")}) answers the problem.</li>
        <li>The cost question leads to the solution for small towns: ${fr("les communes les partagent")}.</li>
      </ul>
      <p>Belgian French you will hear: ${fr('septante')} (70) and ${fr('nonante')} (90) where France says ${fr('soixante-dix')} and ${fr('quatre-vingt-dix')}, and ${fr("un GSM")} for a cell phone (${fr("un portable")} in France, ${fr("un cellulaire")} in Québec, ${fr("un natel")} in Switzerland). The exam draws its audio from across the French-speaking world.</p>
      <p>Questions to expect: ${fr("Pourquoi l’ingénieure a-t-elle créé ce réseau ?")} (cause), ${fr("Comment résout-elle le problème du coût ?")} (connection), and one that goes beyond: ${fr("Quelle question serait appropriée pour continuer l’interview ?")}</p>`,
    cam: { target: [ST.interview, 1.8, 0], az: -6, el: 14, dist: 24 }, lit: 'turns', look: {}, scene: 'interview',
    fig: "質問、答え、質問、答え",
  },
  {
    kicker: '4.6 · instructional guidance', title: "指示と助言", sub: "手順を聞き、手順を伝える",
    body: `
      <p class="lede">Instructional Guidance is a listening task type: a recording that tells you how to do something. The exam asks you to give advice and information the same way.</p>
      <p>A recording written for Atlas, in a Québec voice:</p>
      ${listen(M.STEPS.map(s => ['A', s.fr]), { lang: M.STEPS_LANG, label: "指示を聞く", kind: 'announcement' })}
      <p>The figure deals the steps out in order; the one negative command is red:</p>
      ${passage(M.STEPS.map(s => s.fr))}
      <p>Instructions are almost all commands (the next page), and order matters: questions ask ${fr("Que faut-il faire en premier ?")} or ${fr("Qu’est-ce que l’enregistrement conseille de NE PAS faire ?")} Listen for sequence words: ${fr('d’abord')}, ${fr('ensuite')}, ${fr('puis')}, ${fr('enfin')}, ${fr("avant de")}, ${fr("dès que")} (as soon as).</p>
      <p>To give advice yourself, soften the command: ${fr("Je te conseille de…")}, ${fr("Il vaut mieux que…")} (+ subjunctive), ${fr("Tu devrais…")} (you should), ${fr("Si j’étais toi, …")}.</p>`,
    cam: { target: [ST.steps, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'steps', look: {}, scene: 'steps',
    fig: "5つの手順を順に",
  },
  {
    kicker: '4.7 · the imperative', title: "命令法", sub: "tu、nous、vous、肯定と否定",
    body: `
      <p class="lede">The French imperative has three persons and no subject pronoun. The board lights them a row at a time.</p>
      ${table(M.CMD_VERBS.map((v, c) => [v, ...M.CMDS.map(r => r[c])]), ['', ...M.CMD_ROWS])}
      <ul>
        <li><b>The forms</b> are the present tense’s ${fr('tu')}, ${fr('nous')} and ${fr('vous')} forms without the pronoun: ${fr("choisis, choisissons, choisissez")}.</li>
        <li><b>-er verbs drop the s</b> of the ${fr('tu')} form: ${fr("tu fermes")} → ${fr("Ferme !")}; ${fr("tu vas")} → ${fr("Va !")} The s comes back before ${fr('y')} and ${fr('en')}: ${fr("Vas-y !")}, ${fr('Parles-en.')}</li>
        <li><b>Four irregulars</b> borrow subjunctive-like forms: ${M.IRREG.map(([a, b]) => `${fr(a)} → ${fr(b)}`).join('; ')}. ${fr("Veuillez")} + infinitive is the formal “please” of written instructions: ${fr("Veuillez éteindre votre téléphone.")}</li>
        <li><b>The negative</b> wraps the same form in ${fr("ne … pas")}: ${fr("Ne fermez pas")}. Unlike Spanish, nothing changes mood.</li>
        <li><b>Pronouns</b> follow an affirmative command, with a hyphen, and ${fr('me')}, ${fr('te')} become ${fr('moi')}, ${fr('toi')}: ${fr('Éteins-le')}, ${fr('Déconnecte-toi')}. In the negative they go back in front: ${fr("Ne l’éteins pas")}.</li>
      </ul>
      <p>Choose the person for your audience: a friend gets ${fr('tu')}; a teacher, an official or the reader of a formal text gets ${fr('vous')}. Printed rules often use the infinitive: ${fr("Ne pas fumer.")}</p>`,
    cam: { target: [ST.commands - 1, 0, 0.4], az: 0, el: 56, dist: 40 }, lit: 'cmd', look: {}, scene: 'commands',
    fig: "4行の命令",
  },
  {
    kicker: '4.8 · the subjunctive', title: "il faut que のあとの接続法", sub: "引き金が節を切り替える",
    body: `
      <p class="lede">動詞や表現のなかには、スイッチを入れるものがあります。その後ろの節の動詞が、接続法になります。</p>
      <p>図にはレバーが4本あります。3本は入れられ、節の動詞が${fr(M.CLAUSE.ind)}から${fr(M.CLAUSE.subj)}（赤）に変わります。4本目は切れたままで、動詞は直説法のままです（青）。</p>
      ${table(M.TRIG.map(t => [`${t.fr} ${t.subj ? M.CLAUSE.subj : M.CLAUSE.ind} ${M.CLAUSE.rest}`, t.en, t.why]))}
      <ul>
        <li>この単元の<b>引き金</b>：必要（${fr("il faut que, il est nécessaire que")}）、勧めや依頼（${fr("recommander, conseiller, demander que")}）、願望（${fr("vouloir, souhaiter, préférer que")}）、判断（${fr("il est important, il vaut mieux que")}）。</li>
        <li><b>主語が2つ。</b>スイッチが入るのは、節が新しい主語をとるときだけです：${fr("Je veux que tu éteignes ton portable")}、しかし${fr("Je veux éteindre mon portable")}。</li>
        <li><b>事実は直説法のまま</b>：${fr("il est vrai que")}、${fr("je sais que")}。${fr("espérer que")}も同じです：${fr("J’espère que tu viens")}。スペイン語を知っている人には落とし穴です。</li>
      </ul>
      <p>作り方：現在形の${fr('ils')}の形をとり、<i>-ent</i> を落として、${fr("-e, -es, -e, -ions, -iez, -ent")}を加えます。レバーの隣の表が、${fr('éteindre')}で人称ごとにそれを見せます。語幹${fr('éteign-')}はどの人称にも現れ、-er 動詞で発音が変わるのは${fr('nous')}と${fr('vous')}だけです（${fr("que nous parlions")}）。</p>
      ${table(M.SUBJ_FORMS, ['infinitive', "ils、現在形", 'subjunctive'])}
      <p>しっかり覚えておきたい7つの不規則動詞：${M.SUBJ_IRREG.map(([a, b]) => `${fr(a)} → ${fr(b)}`).join(', ')}。</p>`,
    cam: { target: [ST.subj + 4, 0.6, -0.2], az: 0, el: 40, dist: 70 }, lit: 'triggers', look: {}, scene: 'subj',
    fig: "スイッチを入れて、法を変える",
  },
  {
    kicker: '4.9 · on and the passive', title: "on と代名動詞の受動", sub: "特定の誰でもない人",
    body: `
      <p class="lede">科学や技術のフランス語は、動作をする人を書かないことがよくあります。それを可能にするのが${fr("On")}と代名動詞の受動です。</p>
      <p>${fr('se')}では、動詞は後ろにくる名詞に一致します。図では名詞（青）が複数になり、動詞（赤）がそれに従います：${M.SE.map(g => `${fr(g.words.join(' '))} (${g.en})`).join('; ')}。</p>
      ${table(M.SE_MORE)}
      <ul>
        <li><b>${fr("On")}</b>＋三人称単数：一般の人々、誰か、または（話し言葉では）私たち：${fr("on dit que…")}（〜と言われている）、${fr("on a découvert…")}。</li>
        <li><b>代名動詞の受動</b>：${fr('se')}＋動詞で、ものごとがふつうどうされるかを表します：${fr("ça ne se fait pas")}（それはされない）、${fr("ce mot s’écrit avec deux l")}。</li>
        <li><b>être を使う受動</b>：être＋過去分詞（一致します）：${fr("Le radium a été découvert par Marie et Pierre Curie.")}</li>
      </ul>
      <p>読み方のコツ：記事では、${fr("on a découvert")}、${fr("on estime que")}、${fr("il a été démontré que")}が、誰かを明示せずに、わかったことや信じられていることを伝えます。誰がしたのかを問う設問は、本文に答えがないこともあり、そのときは正解の選択肢がそう述べています。</p>`,
    cam: { target: [ST.se, 0.6, 0.4], az: 0, el: 42, dist: 32 }, lit: 'sesentence', look: {}, scene: 'se',
    fig: "動詞は名詞に従う",
  },
  {
    kicker: '4.10 · integrating sources', title: "3つの資料をすべて使う", sub: "自分の立場のための、出典つきの根拠",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. On the essay it is Row B: two sources can earn 1 point, only all three earn 2.</p>
      <p>A practice prompt, with the exam’s stable wording: ${fr(`${M.ESSAY.stem} ${M.ESSAY.prompt}`)}</p>
      <p>Source 1, an audio report (Senegalese voices; written for Atlas):</p>
      ${listen(SOURCE1, { lang: 'fr-SN', label: "資料1を聞く", kind: 'report', plays: M.ESSAY.plays })}
      <p>Source 2 is the article on the market in Thiès, and Source 3 the survey chart (both six pages back). In the figure each is tied to a claim (red ties).</p>
      <p>Three ways to bring a source in, and the citation each needs:</p>
      <ul>
        <li><b>Quote</b>: ${fr("La vendeuse affirme : « Le téléphone ne remplace pas la confiance, il l’accompagne » (Source 2).")}</li>
        <li><b>Paraphrase</b>: ${fr("Le reportage explique qu’une panne de réseau peut empêcher les commerçants de vendre (Source 1).")}</li>
        <li><b>Cite a number</b>: ${fr(`Selon l’enquête, ${pct(1)} % des clients paient encore en espèces (Source 3).`)}</li>
      </ul>
      <p>The CED allows citing by title, author or source number. Verbs that bring a source in: ${fr("selon, d’après, affirme, explique, souligne, montre")}. French quotation marks are ${fr('« … »')}, with spaces inside.</p>`,
    cam: { target: [ST.sources, 1.6, 0], az: 18, el: 22, dist: 34 }, lit: 'srcs', look: {}, scene: 'sources',
    fig: "すべての資料が主張に結ばれる",
  },
  {
    kicker: '4.11 · organization', title: "小論文を組み立てる", sub: "5つの段落、1つの立場",
    body: `
      <p class="lede">Apply an appropriate organizational structure. Row D gives 2 points to an essay that is easy to follow, with an introduction and a conclusion.</p>
      <p>The figure deals the essay out a paragraph at a time:</p>
      ${table(M.PARAS.map(p => [`${p.name} : ${p.fr}`, p.role]))}
      <p>A model introduction and first body paragraph for the practice prompt (written for Atlas):</p>
      <blockquote lang="fr">Aujourd’hui, au Sénégal comme ailleurs, on peut presque tout payer avec un téléphone. Pourtant, je pense que le paiement mobile doit compléter l’argent liquide, et non le remplacer, car tout le monde n’y a pas accès de la même façon.</blockquote>
      <blockquote lang="fr">Il est vrai que le paiement mobile simplifie la vie : selon l’enquête menée au marché de Thiès (Source 3), ${pct(0)} % des clients paient avec leur téléphone. De plus, la vendeuse explique qu’elle garde moins d’argent liquide sur elle (Source 2). Cependant, la même enquête montre que ${pct(1)} % des clients utilisent encore les espèces, et le reportage (Source 1) rappelle qu’une panne de réseau peut bloquer toutes les ventes. Par conséquent, supprimer l’argent liquide exclurait une partie des clients au lieu de les aider.</blockquote>
      <p>Notice the position at the end of the introduction (Row A), all three sources in one paragraph (Row B), and a claim explained, not only reported (Row C: ${fr("par conséquent")} draws the conclusion from the evidence).</p>
      <p>Build the paragraphs around your claims, not around the sources. The CED’s scoring notes put an essay organized ‘around source-by-source summaries rather than claims’ at 1 point in Row D, not 2.</p>
      <p>Plan before you write: of the ${M.ESSAY.minutes} minutes, spend the first few listing each source’s main point and deciding which side each supports.</p>`,
    cam: { target: [ST.essay, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'paras', look: {}, scene: 'essay',
    fig: "段落ごとのエッセイ",
  },
  {
    kicker: '4.12 · cohesive devices', title: "アイデアをつなぐ", sub: "読み手に次を知らせるつなぎ言葉",
    body: `
      <p class="lede">Use a variety of cohesive devices (relative pronouns, pronoun referents, conjunctions, transitions) to connect ideas.</p>
      <p>The figure keeps one sentence, ${fr(M.LINK.a)}, and changes the connector (red) after it. Each connector tells the reader what the next sentence (blue) will do:</p>
      ${table(M.LINK.pairs.map(p => [`${M.LINK.a} ${p.c} ${p.b}`, p.en, p.does]))}
      <p>A set to have ready:</p>
      ${table(M.CONNECTORS)}
      <p>Three notes. ${fr("Bien que")} always takes the subjunctive: ${fr("bien que le réseau soit lent")}; ${fr("même si")} never does: ${fr("même si le réseau est lent")}. The relative pronoun ${fr('dont')} replaces ${fr('de')} + a noun and joins two sentences into one: ${fr("C’est une application dont tout le monde parle")}. And variety counts: the rubric’s top organization score ‘effectively uses a variety of cohesive devices’, so an essay that says ${fr('aussi')} five times reads as limited.</p>`,
    cam: { target: [ST.cohesion, 0.6, 0.4], az: 0, el: 40, dist: 48 }, lit: 'connector', look: {}, scene: 'cohesion',
    fig: "1つの接続語、4つの方向",
  },
  {
    kicker: "試験 · 論述エッセイ", title: "エッセイの採点のされ方", sub: "5つの行、10点",
    body: `
      <p class="lede">第Ⅰ部の問3：${M.ESSAY.minutes}分、試験の${M.ESSAY.weight}、5つの行で${M.ESSAY.points}点満点の採点です。</p>
      ${table(M.ROWS.map(r => [`${r.row}: ${r.name}`, `0–${r.max}`, r.top]), ['row', 'points', "最高点に必要なこと"])}
      <p>図は、1つの見本の小論文について、採点表を埋めます。${M.ESSAY.points}点中${M.SCORED.reduce((a, b) => a + b, 0)}点です。立場は明確で、3つの資料すべてを使い、主張を説明できていましたが、構成と言語の運用で点を落としました。</p>
      <p>試験当日の課題の進み方：</p>
      <ul>
        <li>課題文は、いつも同じ書き出しです：${fr(M.ESSAY.stem)} 資料には${fr("Source 1 : audio")}、${fr("Source 2 : article")}、${fr("Source 3 : infographie")}の表示がついています。</li>
        <li>音声が流れる前に、${M.ESSAY.countdown}分間のカウントダウンのあいだに、課題文と印刷された2つの資料を読みます。</li>
        <li>音声の資料は${M.ESSAY.plays}回流れます。1回目は要点を、2回目は細部と数字をメモしましょう。</li>
        <li>行Aについての CED の注記：条件つきの立場（「場合による…」）でも、課題に答えていれば点が得られます。英語で書かれた小論文は0点です。</li>
        <li>行Cは、根拠が主張をどう裏づけるかの説明を評価します。資料を要約するだけの小論文は1点にとどまります。</li>
      </ul>`,
    cam: { target: [ST.rubric - 1, 0, 0], az: 0, el: 56, dist: 28 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "行ごとに埋まる採点基準",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  srcs: { text: "論証小論文の3つの資料：2回聞く音声レポート、記事、インフォグラフィック。行B：資料が2つだと1点、3つすべてで2点。", facts: s => [["主張に結ばれた", `3のうち ${M.sourcesU(M.U(s, 'sources')).filter(v => v > 0.9).length}`]] },
  position: { text: "立場：課題への1つの明確な答えを、主張が支える（行A、1点）。", facts: () => [['here', M.POSITION]] },
  csentence: { text: "知らない語が1つある文。まわりの語が手がかりです：話題、文法、測る単位。", facts: () => [["英語で", M.CONTEXT.en]] },
  unknown: { text: `知らない語：la houle、${M.CONTEXT.gloss}。`, facts: () => [["読み取る手がかり", M.CONTEXT.cues.map(k => M.CONTEXT.words[k]).join(', ')]] },
  ...Object.fromEntries(M.PARTS.map((p, i) => [`p${i}`, { text: `${p.word}: ${p.en}.`, facts: () => [['parts', p.bits.join(' + ')], ['', p.why]] }])),
  cog: { text: "フランス語の語と、英語の似た語を結んだ図。本物の同源語（青）は同じ意味で、faux amis（赤）はちがいます。", facts: () => M.COGNATES.map(c => [c.fr, c.means]) },
  article: { text: "Atlas のために書かれた記事。露天商は架空です。グラフが測っているのは2文目です。", facts: () => [["結ばれた文", `${M.ARTICLE.link + 1}`]] },
  chart: { text: `調査（架空）：${M.SURVEY.place}。複数回答が認められました。`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  link: { text: `つながり：記事の“plus de deux clients sur trois”は、グラフの最初の棒、${pct(M.CHART_KEY)}%です。`, facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${pct(M.CHART_KEY)}%`]] },
  speakers: { text: "ラジオの司会者と技師の対話。Atlas のために書かれた、ベルギーの声です。", facts: () => [['turns', `${M.INTERVIEW.length}`]] },
  turns: { text: "インタビューのやり取りを順に：質問は青、答えは紙色。", facts: s => { const q = M.interviewU(M.U(s, 'interview')); return [[M.INTERVIEW[q.k][0] === 'A' ? 'question' : 'answer', M.INTERVIEW[q.k][1]]]; } },
  steps: { text: "tu の命令で並べた手順を順に。否定の命令（赤）は、同じ形を ne … jamais ではさみます。", facts: () => M.STEPS.map((s, k) => [`${k + 1}`, s.verb]) },
  cmd: { text: "命令法：現在形の tu、nous、vous の形から代名詞を取ったもの。-er 動詞は tu の形の s を落とします。", facts: s => { const k = M.turn(s, 'commands', 4).k; return [[M.CMD_ROWS[k], M.CMDS[k].join(', ')]]; } },
  triggers: { text: "引き金：必要、勧め、願望は次の節を接続法にします。事実を述べる文はしません。", facts: s => { const t = M.TRIG[M.turn(s, 'subj', M.TRIG.length).k]; return [[t.fr, t.subj ? 'subjunctive' : 'indicative']]; } },
  clause: { text: "引き金の後ろの節。動詞の法が変わり、残りは同じままです。", facts: () => [['indicative', M.CLAUSE.ind], ['subjunctive', M.CLAUSE.subj]] },
  forms: { text: "éteindre の現在直説法と接続法。接続法の語幹は ils の形のもの（éteign-）です。", facts: s => { const k = M.turn(s, 'subj', 6).k; return [[M.PERSONS[k], `${M.IND[k]} · que … ${M.SUBJ[k]}`]]; } },
  sesentence: { text: "代名動詞の受動：動詞は se の前の名詞に一致します。", facts: s => { const p = M.seU(M.U(s, 'se')); return [['now', M.SE[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  paras: { text: "5つの段落からなる小論文：立場を述べる導入、資料を使う3つの本論、結論。", facts: () => M.PARAS.map(p => [p.name, p.fr]) },
  connector: { text: "接続語は、次の文が何をするかを読み手に告げます：付け加える、対比する、結論づける、例を挙げる。", facts: s => { const p = M.LINK.pairs[M.turn(s, 'cohesion', M.LINK.pairs.length).k]; return [[p.c, p.does]]; } },
  rubric: { text: `論証小論文の採点基準：行AからE、${M.ESSAY.points}点。`, facts: () => M.ROWS.map((r, i) => [`${r.row} ${r.name}`, `${M.SCORED[i]} of ${r.max}`]) },
};
