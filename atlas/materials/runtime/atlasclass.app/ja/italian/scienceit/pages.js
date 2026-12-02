// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Italian (examples, the article, the interview, the instructions, the
// essay) is written for Atlas, set inside lang="it" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
// Volta's pile (described in his letter to the Royal Society of 20 March 1800), Marconi's Nobel Prize in Physics (1909,
// shared with Ferdinand Braun) and Olivetti's Programma 101 (shown in New York in 1965) are as their institutions record.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ja/js/speech.js';

const it = t => `<i lang="it">${t}</i>`;
const passage = lines => `<ol class="passage" lang="it">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const table = (rows, head) => `<table class="data">${head ? `<tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>` : ''}${rows.map(r => `<tr>${r.map((c, i) => `<td${i === 0 ? ' lang="it"' : ''}>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const survey = table(M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]), [`<span lang="it">${M.SURVEY.title}</span>`, '%']);
// the essay's audio source (Fonte 1): written for Atlas, the teacher hypothetical
const FONTE1 = [
  ['A', "In molte scuole si discute se i cellulari debbano restare fuori dall’aula."],
  ['B', "Da quando mettiamo via i telefoni all’inizio della lezione, i ragazzi si concentrano di più. Ma quando dobbiamo cercare qualcosa, li tiriamo fuori con il permesso."],
  ['A', "Alcuni genitori, però, vogliono che i figli possano chiamarli in caso di emergenza."],
];

export const PAGES = [
  {
    kicker: "第4章", title: "科学と技術", sub: "文脈の中の語、結びつく資料、そして小論文",
    body: `
      <p class="lede">Unit 4 asks how science and technology change people’s lives in Italian-speaking communities, and it asks more of your Italian: academic vocabulary, sources read together, and an argument of your own.</p>
      <p>Science is part of Italian culture’s products: Alessandro Volta’s electric pile, announced in 1800 (the <i>volt</i> is named for him); Guglielmo Marconi’s radio, which won him a share of the 1909 Nobel Prize in Physics; Olivetti’s Programma 101, a desktop computer shown in New York in 1965.</p>
      <p>The unit’s reading and listening skills are two:</p>
      <ul>
        <li>Determine the meaning of words and phrases using textual cues;</li>
        <li>Connect information within or across sources;</li>
      </ul>
      <p>and its writing skills all build toward one exam task, the <b>Argumentative Essay</b>: ${M.ESSAY.minutes} minutes, ${M.ESSAY.weight} of the exam, ${M.ESSAY.points} points. You read two sources, hear a third (twice), and defend your own position on a question, using all three.</p>
      <p>The figure is that task in miniature. Three sources (blue) stand on the left: ${M.SOURCES.map(s => `${s.name}, ${it(s.it)}`).join('; ')}. Each is tied in turn to a claim on the right, and the claims hold up one position (red): ${it(M.POSITION)}</p>`,
    cam: { target: [ST.sources, 2.2, 0], az: -8, el: 14, dist: 38 }, lit: 'position', look: {}, scene: 'sources',
    fig: "1つの立場を支える3つの資料",
  },
  {
    kicker: '4.1 · words in context', title: "文脈から語を読み取る", sub: "まわりの語から知らない語を読み取る",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. On the exam, no one gives you a glossary.</p>
      <p>The figure’s sentence has one word you may not know (red): ${it(M.CONTEXT.words.join(' '))}</p>
      <p>Its neighbors light up one by one (blue): ${M.CONTEXT.cues.map(k => it(M.CONTEXT.words[k])).join(', ')}. Farmers, moisture, soil: whatever farmers do less of because a sensor measures the soil’s moisture, it must be ${M.CONTEXT.gloss}. ${it("Irrigare")} is to water or irrigate.</p>
      <p>Cues to use, in order:</p>
      <ul>
        <li><b>The topic</b>: what is the sentence about? A farm, a phone, a hospital narrows the field.</li>
        <li><b>The grammar</b>: ${it('irrigano')} follows a plural subject and ends in <i>-ano</i>, so it is a verb in the present: something farmers do.</li>
        <li><b>Contrast and cause words</b>: ${it('perché')}, ${it('ma')}, ${it('invece')}, ${it('cioè')} (that is) often explain the word for you.</li>
        <li><b>The rest of the passage</b>: the word may come back in a form you know (${it('l’irrigazione')}).</li>
      </ul>
      <p>Word-in-context questions look like ${it("Che cosa significa la parola «irrigano» nel contesto dell’articolo?")} The right choice fits <i>this</i> sentence; a real meaning of the word in another context is the usual trap.</p>`,
    cam: { target: [ST.context, 0.6, 0.4], az: 0, el: 40, dist: 56 }, lit: 'unknown', look: {}, scene: 'context',
    fig: "まわりの語が、その語を教えてくれる",
  },
  {
    kicker: '4.2 · word formation', title: "語を分解する", sub: "接頭辞、語根、語尾",
    body: `
      <p class="lede">技術的なイタリア語は、一度覚えればどこでも読める部品からできています。</p>
      <p>図は三つの語を分けます。接頭辞は赤、語根は青です：</p>
      ${table(M.PARTS.map(p => [p.bits.join(' + '), p.en, p.why]))}
      <p>この単元の読み物で最もよく働く部品：</p>
      ${table(M.AFFIX, ['part', 'means', "例"])}
      <p>見たことのない語、たとえば${it('riutilizzabile')}は、${it('ri-')}（再び）+ ${it('utilizz-')}（使う）+ ${it('-abile')}に分かれます。再利用できる、という意味です。イタリア語は、大きさや気持ちを変える語尾も好みます：${it("il telefonino")}（携帯電話、文字どおりには小さな電話）、${it("il portone")}（大きな正面玄関）、${it("una casetta")}。これを前のページの文脈の手がかりと組み合わせれば、ほとんどの新しい語は意味を明かしてくれます。</p>`,
    cam: { target: [ST.parts, 0.5, 0.8], az: 0, el: 50, dist: 34 }, lit: 'p0', look: {}, scene: 'parts',
    fig: "接頭辞、語根、語尾",
  },
  {
    kicker: '4.3 · cognates', title: "同じ語源の語と、まぎらわしい語", sub: "英語の似た語が助けになるとき、そして裏切るとき",
    body: `
      <p class="lede">科学と技術には同源語があふれています。英語とよく似たイタリア語の単語は、どちらもラテン語かギリシャ語に由来するからです。ほとんどは助けになりますが、いくつかは惑わします（${it("i falsi amici")}）。</p>
      <p>図では、それぞれのイタリア語が似た英語に結ばれます。本当の同源語は青に、偽物は赤に変わり、本当の意味が示されます：</p>
      ${table(M.COGNATES.map(c => [c.it, c.looks, c.means]), ["イタリア語", "に見える", 'means'])}
      <p>何度も出てくるフォールスフレンド：</p>
      ${table(M.FALSE)}
      <p>試験では、ひっかけの選択肢がフォールスフレンドであることがよくあります。本文が「現在の」という意味で使っているのに、${it('attuale')}を「実際の」と読む選択肢です。同源語のせいで文が不自然になったら、もう一つの意味を試しましょう。</p>`,
    cam: { target: [ST.cognates, 2, 0], az: -6, el: 16, dist: 38 }, lit: 'cog', look: {}, scene: 'cognates',
    fig: "本物の似た語とまぎらわしい語",
  },
  {
    kicker: '4.4 · article and chart', title: "記事とグラフを結びつける", sub: "同じ事実を、言葉と数字で",
    body: `
      <p class="lede">Connect information within or across sources. The Article and Chart task gives you both and asks what they say together.</p>
      <p>The article (written for Atlas; the school is hypothetical):</p>
      <p><b lang="it">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>And the chart (${M.SURVEY.place}):</p>
      ${survey}
      <p>In the figure a red tie joins sentence ${M.ARTICLE.link + 1} to the bar it describes: ${it("quasi otto studenti su dieci")} is the chart’s ${M.SURVEY.rows[M.CHART_KEY][1]}%. Questions on the pair work the same way:</p>
      <ul>
        <li>${it("Secondo il grafico, …")} reads one number; ${it("Secondo l’articolo e il grafico, …")} needs both.</li>
        <li>The article rounds and paraphrases (${it("quasi otto su dieci")}); the chart is exact. Match the claim to the bar.</li>
        <li>The chart can complicate the article. Sentence 4’s students who use the phone to look things up are the chart’s ${M.SURVEY.rows[2][1]}% (${it(M.SURVEY.rows[2][0])}), not a handful.</li>
      </ul>`,
    cam: { target: [ST.chart + 0.4, 2.2, 0], az: -8, el: 16, dist: 46 }, lit: 'link', look: {}, scene: 'chart',
    fig: "文と、それが述べる棒を結ぶ",
  },
  {
    kicker: '4.5 · the interview', title: "インタビューを聞く", sub: "質問と答えを結びつける",
    body: `
      <p class="lede">Interview is a listening task type: a host asks, a guest answers, and the questions test whether you followed the thread from one answer to the next.</p>
      <p>An interview written for Atlas, in Swiss Italian voices from Ticino (the engineer and her app are hypothetical):</p>
      ${listen(M.INTERVIEW, { lang: M.INTERVIEW_LANG, label: "インタビューを聞く", kind: 'interview' })}
      <p>The turns rise in order in the figure: question (blue), answer, question, answer. Each answer connects to the one before it:</p>
      <ul>
        <li>The problem (her grandfather ${it("irrigava a occhio")}, watered by eye, and wasted water in dry years) explains the invention.</li>
        <li>The invention (${it("alcuni sensori misurano l’umidità del terreno")}) answers the problem.</li>
        <li>The cost question leads to the solution for small growers: ${it("le cooperative")} share the sensors.</li>
      </ul>
      <p>A regional note: the Mendrisiotto is the southern tip of Ticino, and Ticino’s vineyards are mostly Merlot. Swiss Italian sounds close to the Italian of nearby Lombardy; the vocabulary is where it differs (Chapter 2).</p>
      <p>Questions to expect: ${it("Perché l’ingegnera ha deciso di creare l’app?")} (cause), ${it("Come risolve il problema dei costi?")} (connection), and one that goes beyond: ${it("Quale domanda sarebbe adatta per continuare l’intervista?")}</p>`,
    cam: { target: [ST.interview, 1.8, 0], az: -6, el: 14, dist: 24 }, lit: 'turns', look: {}, scene: 'interview',
    fig: "質問、答え、質問、答え",
  },
  {
    kicker: '4.6 · instructional guidance', title: "指示と助言", sub: "手順を聞き、手順を伝える",
    body: `
      <p class="lede">Instructional Guidance is a listening task type: a recording that tells you how to do something. The exam asks you to give advice and information the same way.</p>
      <p>A recording written for Atlas:</p>
      ${listen(M.STEPS.map(s => ['A', s.it]), { lang: M.STEPS_LANG, label: "指示を聞く", kind: 'announcement' })}
      <p>The figure deals the steps out in order; the one negative command is red:</p>
      ${passage(M.STEPS.map(s => s.it))}
      <p>Instructions are almost all commands (the next page), and order matters: questions ask ${it("Che cosa bisogna fare per prima cosa?")} or ${it("Che cosa consiglia di NON fare la registrazione?")} Listen for sequence words: ${it('prima')}, ${it('poi')}, ${it('dopo')}, ${it('infine')}, ${it("prima di")}, ${it('appena')} (as soon as).</p>
      <p>To give advice yourself, soften the command: ${it("Ti consiglio di…")}, ${it("È meglio che…")}, ${it('Dovresti…')} (you should), ${it("Se fossi in te, …")}.</p>`,
    cam: { target: [ST.steps, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'steps', look: {}, scene: 'steps',
    fig: "5つの手順を順に",
  },
  {
    kicker: '4.7 · the imperative', title: "命令", sub: "tu と Lei、肯定と否定",
    body: `
      <p class="lede">Four command forms cover almost every instruction you will read or give. The board lights them a row at a time.</p>
      ${table(M.CMD_VERBS.map((v, c) => [v, ...M.CMDS.map(r => r[c])]), ['', ...M.CMD_ROWS])}
      <ul>
        <li><b>Tu, affirmative</b>: like the present tense (${it("spegni, dormi")}), except that -are verbs end in <i>-a</i>: ${it("salva, guarda")}. Short irregulars: ${M.IRREG.map(([a, b]) => `${it(a)} → ${it(b)}`).join(', ')}.</li>
        <li><b>Tu, negative</b>: ${it('non')} + the infinitive: ${it("non spegnere, non salvare, non fare")}. This is the form students most often get wrong.</li>
        <li><b>Lei</b>, affirmative and negative: the present subjunctive (two pages on): ${it("spenga, non spenga")}.</li>
        <li><b>Pronouns</b> attach to the end of a tu command (${it('Spegnilo!')}, and with the short forms the consonant doubles: ${it('Dimmi!')}, ${it("Fammi vedere")}) but go before a Lei command: ${it("Lo spenga, per favore.")}</li>
      </ul>
      <p>Choose the form for your audience: a friend gets ${it('tu')}; a teacher, an official or the reader of a formal text gets ${it("Lei")}. Printed instructions and signs often use the infinitive: ${it("Non fumare")}, ${it("Spegnere il cellulare")}.</p>`,
    cam: { target: [ST.commands, 0, 0.4], az: 0, el: 56, dist: 34 }, lit: 'cmd', look: {}, scene: 'commands',
    fig: "4行の命令",
  },
  {
    kicker: '4.8 · the subjunctive', title: "勧めの後の接続法", sub: "引き金が節を切り替える",
    body: `
      <p class="lede">動詞や表現には、スイッチを入れるものがあります。その後ろの節の動詞は接続法になります（${it("il congiuntivo")}）。</p>
      <p>図にはレバーが四つあります。三つは倒され、節の動詞が${it(M.CLAUSE.ind)}から${it(M.CLAUSE.subj)}に変わります（赤）。四つ目は倒れないままで、動詞は直説法のままです（青）：</p>
      ${table(M.TRIG.map(t => [`${t.it} ${t.subj ? M.CLAUSE.subj : M.CLAUSE.ind} ${M.CLAUSE.rest}`, t.en, t.why]))}
      <ul>
        <li>この単元の<b>きっかけとなる表現</b>：助言と依頼（${it("consigliare, chiedere, suggerire che")}）、願望（${it("volere, sperare, preferire che")}）、非人称の判断（${it("è importante, è necessario, è meglio, bisogna che")}）。</li>
        <li><b>主語が二つ。</b>スイッチは、節に新しい主語があるときだけ働きます：${it("Voglio che tu spenga il cellulare")}、でも${it("Voglio spegnere il cellulare")}。</li>
        <li><b>事実は直説法のまま</b>：${it("so che")}、${it("è vero che")}、${it("è chiaro che")}。</li>
        <li>単数の三つの形は同じ（${it("che io parli, che tu parli, che lui parli")}）なので、イタリア語では主語の代名詞を残すことがよくあります：${it("che tu")}。</li>
      </ul>
      <p>作り方：現在形の io の形から <i>-o</i> を取り、母音を入れ替えます（-are 動詞は <i>i</i>、-ere と -ire 動詞は <i>a</i> になります）：</p>
      ${table(M.SUBJ_FORMS.map(([a, b, c]) => [a, b, c]), ['infinitive', "io、現在形", 'congiuntivo'])}
      <p>不規則形：${M.SUBJ_IRREG.map(([a, b]) => `${it(a)} → ${it(b)}`).join(', ')}。</p>`,
    cam: { target: [ST.subj, 0.8, -0.4], az: 0, el: 34, dist: 36 }, lit: 'triggers', look: {}, scene: 'subj',
    fig: "スイッチを入れて、法を変える",
  },
  {
    kicker: '4.9 · si', title: "Si：特定の誰でもない", sub: "非人称の si と受け身の si",
    body: `
      <p class="lede">科学や技術のイタリア語では、誰がするのかを言わないことがよくあります。その方法が ${it("Si")} です。</p>
      <p>名詞があるときは、動詞が名詞に合わせます。${it('piacere')} がそうです。図では名詞（青）が複数になり、動詞（赤）がそれに従います：${M.SE.map(g => `${it(g.words.join(' '))} (${g.en})`).join('; ')}。</p>
      ${table(M.SE_MORE)}
      <ul>
        <li><b>受け身の si</b>（${it("si passivante")}）：${it("si + 動詞 + 名詞")}。動詞は名詞に合わせて単数か複数になります：${it("si cercano volontari")}。広告では一語にまとめます：${it("Vendesi")}、${it("Affittasi")}、${it("Cercasi")}。</li>
        <li><b>非人称の si</b>：名詞がなく、動詞は単数です：${it("si lavora molto")}、${it("si dice che…")}（…と言われている）。</li>
      </ul>
      <p>読み方のコツ：記事では、${it("si è scoperto")}、${it("si prevede")}、${it("si stima")} が、誰かを名指さずに、発見されたこと、予想されること、見積もられたことを伝えます。誰がしたのかを問う問題には、本文に答えがない場合があり、正しい選択肢はそう述べています。</p>`,
    cam: { target: [ST.se, 0.6, 0.4], az: 0, el: 42, dist: 32 }, lit: 'sesentence', look: {}, scene: 'se',
    fig: "動詞は名詞に従う",
  },
  {
    kicker: '4.10 · integrating sources', title: "3つの資料をすべて使う", sub: "自分の立場のための、出典つきの根拠",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. On the essay it is Row B: two sources earn 1 point, all three earn 2.</p>
      <p>A practice prompt, with the stable wording of the exam (CED p. 100): ${it(`${M.ESSAY.stable} ${M.ESSAY.prompt}`)}</p>
      <p>Its three sources are this chapter’s. Fonte 1, an audio report (written for Atlas):</p>
      ${listen(FONTE1, { lang: M.LANG, label: "Fonte 1 を聞く", kind: 'report', plays: M.ESSAY.plays })}
      <p>Fonte 2, the article on the Bari school, and Fonte 3, the survey chart (six pages back). In the figure each is tied to a claim (red ties).</p>
      <p>Three ways to bring a source in, and the citation each needs:</p>
      <ul>
        <li><b>Quote</b>: ${it("La preside afferma: «Non vogliamo punire la tecnologia, ma imparare a usarla» (Fonte 2).")}</li>
        <li><b>Paraphrase</b>: ${it("Un’insegnante spiega che i ragazzi si concentrano di più quando mettono via il telefono (Fonte 1).")}</li>
        <li><b>Cite a number</b>: ${it(`Secondo il sondaggio, il ${M.SURVEY.rows[2][1]}% usa il cellulare per cercare informazioni (Fonte 3).`)}</li>
      </ul>
      <p>The prompt itself says sources may be cited by title, author or number (${it("ad es. Fonte 1")}). Verbs that introduce a source: ${it("secondo, afferma, spiega, sottolinea, sostiene, mostra")}.</p>`,
    cam: { target: [ST.sources, 1.6, 0], az: 18, el: 22, dist: 34 }, lit: 'srcs', look: {}, scene: 'sources',
    fig: "すべての資料が主張に結ばれる",
  },
  {
    kicker: '4.11 · organization', title: "小論文を組み立てる", sub: "5つの段落、1つの立場",
    body: `
      <p class="lede">Apply an appropriate organizational structure. Row D gives 2 points to an essay that is easy to follow, with an introduction and a conclusion.</p>
      <p>The figure deals the essay out a paragraph at a time:</p>
      ${table(M.PARAS.map(p => [`${p.name}: ${p.it}`, p.role]))}
      <p>A model introduction and first body paragraph for the practice prompt (written for Atlas):</p>
      <blockquote lang="it">Oggi quasi tutti gli studenti hanno un cellulare in tasca. Anche se il telefono può distrarre, credo che le scuole debbano limitarne l’uso, non vietarlo, perché serve anche per imparare.</blockquote>
      <blockquote lang="it">È vero che il cellulare distrae: secondo il sondaggio di Bari (Fonte 3), il ${M.SURVEY.rows[0][1]}% degli studenti lo usa per mandare messaggi durante le lezioni. Tuttavia, lo stesso grafico mostra che il ${M.SURVEY.rows[2][1]}% lo usa per cercare informazioni, e nell’articolo (Fonte 2) alcuni ragazzi spiegano che ne hanno bisogno per il dizionario. Quindi una regola chiara, come mettere via il telefono e tirarlo fuori con il permesso (Fonte 1), è meglio di un divieto totale.</blockquote>
      <p>Notice the position in the introduction’s last sentence (Row A), all three sources in one paragraph (Row B), and a claim explained, not only reported (Row C: ${it('quindi')} draws the conclusion from the evidence). And ${it("credo che le scuole debbano")}: in Italian an opinion with ${it("credo che")} takes the subjunctive.</p>
      <p>Build the paragraphs around your claims, not around the sources: an essay organized as source-by-source summaries loses the organization point.</p>
      <p>Plan before you write: of the ${M.ESSAY.minutes} minutes, spend the first few listing each source’s main point and deciding which side each supports.</p>`,
    cam: { target: [ST.essay, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'paras', look: {}, scene: 'essay',
    fig: "段落ごとのエッセイ",
  },
  {
    kicker: '4.12 · cohesive devices', title: "アイデアをつなぐ", sub: "読み手に次を知らせるつなぎ言葉",
    body: `
      <p class="lede">Use a variety of cohesive devices (relative pronouns, pronoun referents, conjunctions, transitions) to connect ideas.</p>
      <p>The figure keeps one sentence, ${it(M.LINK.a)}, and changes the connector (red) after it. Each connector tells the reader what the next sentence (blue) will do:</p>
      ${table(M.LINK.pairs.map(p => [`${M.LINK.a} ${p.c} ${p.b}`, p.en, p.does]))}
      <p>A set to have ready:</p>
      ${table(M.CONNECTORS)}
      <p>Two notes. ${it("Sebbene")} and ${it('benché')} (although) always take the subjunctive: ${it("sebbene il cellulare distragga")}; ${it("anche se")} takes the indicative: ${it("anche se il cellulare distrae")}. And variety counts: the rubric’s top organization score names a ‘variety of cohesive devices’, so an essay that says ${it('inoltre')} five times reads as limited.</p>`,
    cam: { target: [ST.cohesion, 0.6, 0.4], az: 0, el: 40, dist: 44 }, lit: 'connector', look: {}, scene: 'cohesion',
    fig: "1つの接続語、4つの方向",
  },
  {
    kicker: "試験 · 論述エッセイ", title: "エッセイの採点のされ方", sub: "5つの行、10点",
    body: `
      <p class="lede">第I部の問題3：${M.ESSAY.minutes}分、試験の${M.ESSAY.weight}、五つの行で${M.ESSAY.points}点満点の採点です。</p>
      ${table(M.ROWS.map(r => [`${r.row}: ${r.name}`, `0–${r.max}`, r.top]), ['row', 'points', "最高点に必要なこと"])}
      <p>図は一つの見本の小論文について、ボードを埋めます：${M.ESSAY.points}点中${M.SCORED.reduce((a, b) => a + b, 0)}点。立場は明確で、三つの資料をすべて使い、主張も説明していましたが、構成と言語の制御で点を落としました。</p>
      <p>試験当日の課題の進み方：</p>
      <ul>
        <li>音声が流れる前の${M.ESSAY.countdown}分間のカウントダウンの間に、問題文と印刷された二つの資料を読みます（CED p. 100）。</li>
        <li>音声の資料は${M.ESSAY.plays}回流れます。1回目は要点を、2回目は詳細と数字をメモしましょう。</li>
        <li>条件つきの立場（${it('dipende…')}）でも、問題文に答えていれば、立場の点は得られます。英語で書いた小論文は点になりません。</li>
        <li>行 B は立場を支えるために使った資料を数えるので、要約しただけの資料は、論じた資料より効果が小さくなります。</li>
      </ul>`,
    cam: { target: [ST.rubric - 1, 0, 0], az: 0, el: 56, dist: 28 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "行ごとに埋まる採点基準",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  srcs: { text: "論証的な小論文の三つの資料：2回聞く音声レポート、記事、グラフ。行 B：資料が二つなら1点、三つすべてなら2点。", facts: s => [["主張に結ばれた", `3のうち ${M.sourcesU(M.U(s, 'sources')).filter(v => v > 0.9).length}`]] },
  position: { text: "立場：課題への1つの明確な答えを、主張が支える（行A、1点）。", facts: () => [['here', M.POSITION]] },
  csentence: { text: "知らない語が1つある文。その隣の語が手がかりです。話題、文法、原因を表す語。", facts: () => [["英語で", M.CONTEXT.en]] },
  unknown: { text: "知らない語：irrigano。irrigare（水をやる、灌漑する）から。", facts: () => [["読み取る手がかり", M.CONTEXT.cues.map(k => M.CONTEXT.words[k]).join(', ')]] },
  ...Object.fromEntries(M.PARTS.map((p, i) => [`p${i}`, { text: `${p.word}: ${p.en}.`, facts: () => [['parts', p.bits.join(' + ')], ['', p.why]] }])),
  cog: { text: "似た英語に結ばれたイタリア語の単語。本当の同源語（青）は同じ意味で、フォールスフレンド（赤）は違います。", facts: () => M.COGNATES.map(c => [c.it, c.means]) },
  article: { text: "Atlas のために書かれた記事。学校は架空です。2番目の文がグラフで測られているものです。", facts: () => [["結ばれた文", `${M.ARTICLE.link + 1}`]] },
  chart: { text: `調査（架空）：${M.SURVEY.place}。複数回答が認められました。`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  link: { text: "つながり：記事の “quasi otto su dieci” は、グラフの最初の棒です。", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  speakers: { text: "ラジオの司会者と技術者。Atlas のために書かれた、スイス・イタリア語の声です。", facts: () => [['turns', `${M.INTERVIEW.length}`]] },
  turns: { text: "インタビューのやり取りを順に：質問は青、答えは紙色。", facts: s => { const q = M.interviewU(M.U(s, 'interview')); return [[M.INTERVIEW[q.k][0] === 'A' ? 'question' : 'answer', M.INTERVIEW[q.k][1]]]; } },
  steps: { text: "順番に並んだ命令としての指示。否定の tu の命令（赤）は non + 不定詞です。", facts: () => M.STEPS.map((s, k) => [`${k + 1}`, s.verb]) },
  cmd: { text: "命令：tu の肯定は現在形に近く、tu の否定は non + 不定詞、Lei は現在の接続法を使う。", facts: s => { const k = M.turn(s, 'commands', 4).k; return [[M.CMD_ROWS[k], M.CMDS[k].join(', ')]]; } },
  triggers: { text: "きっかけとなる表現：助言、願望、判断は、次の節を接続法にする。事実を述べる文はそうしない。", facts: s => { const t = M.TRIG[M.turn(s, 'subj', M.TRIG.length).k]; return [[t.it, t.subj ? 'congiuntivo' : 'indicativo']]; } },
  clause: { text: "引き金の後ろの節。動詞の法が変わり、残りは同じままです。", facts: () => [['indicative', M.CLAUSE.ind], ['subjunctive', M.CLAUSE.subj]] },
  sesentence: { text: "受け身の si：動詞は後ろに続く名詞に合わせる。", facts: s => { const p = M.seU(M.U(s, 'se')); return [['now', M.SE[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  paras: { text: "5つの段落からなる小論文：立場を述べる導入、資料を使う3つの本論、結論。", facts: () => M.PARAS.map(p => [p.name, p.it]) },
  connector: { text: "接続語は、次の文が何をするかを読み手に告げます：付け加える、対比する、結論づける、例を挙げる。", facts: s => { const p = M.LINK.pairs[M.turn(s, 'cohesion', M.LINK.pairs.length).k]; return [[p.c, p.does]]; } },
  rubric: { text: `論証小論文の採点基準：行AからE、${M.ESSAY.points}点。`, facts: () => M.ROWS.map((r, i) => [`${r.row} ${r.name}`, `${M.SCORED[i]} of ${r.max}`]) },
};
