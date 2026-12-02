// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Spanish (examples, the article, the interview, the instructions, the
// essay) is written for Atlas, set inside lang="es" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ja/js/speech.js';

const es = t => `<i lang="es">${t}</i>`;
const passage = lines => `<ol class="passage" lang="es">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const table = (rows, head) => `<table class="data">${head ? `<tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>` : ''}${rows.map(r => `<tr>${r.map((c, i) => `<td${i === 0 ? ' lang="es"' : ''}>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const survey = table(M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]), [`<span lang="es">${M.SURVEY.title}</span>`, '%']);
// the essay's audio source (Fuente 1), in Spain's Spanish: written for Atlas, the teacher hypothetical
const FUENTE1 = [
  ['A', "En muchas escuelas se debate si los teléfonos móviles deben quedarse fuera del aula."],
  ['B', "Desde que guardamos los móviles al empezar la clase, los alumnos se concentran más. Pero cuando necesitamos buscar algo, los sacamos con permiso."],
  ['A', "Algunos padres, sin embargo, quieren que sus hijos puedan llamarlos en caso de emergencia."],
];

export const PAGES = [
  {
    kicker: "第4章", title: "科学と技術", sub: "文脈の中の語、結びつく資料、そして小論文",
    body: `
      <p class="lede">Unit 4 asks how science and technology change people’s lives in Spanish-speaking communities, and it asks more of your Spanish: academic vocabulary, sources read together, and an argument of your own.</p>
      <p>Its essential questions: ${es("¿Qué factores impulsan la innovación y los descubrimientos?")} (What drives innovation and discovery?), ${es("¿Cómo mejora la tecnología las comunicaciones globales?")}, and ${es("¿Qué impacto social tienen los avances científicos y tecnológicos?")}</p>
      <p>The unit’s reading and listening skills are two:</p>
      <ul>
        <li>Determine the meaning of words and phrases using textual cues;</li>
        <li>Connect information within or across sources;</li>
      </ul>
      <p>and its writing skills all build toward one exam task, the <b>Argumentative Essay</b>: ${M.ESSAY.minutes} minutes, ${M.ESSAY.weight} of the exam, ${M.ESSAY.points} points. You read two sources, hear a third (twice), and defend your own position on a question, using all three.</p>
      <p>The figure is that task in miniature. Three sources (blue) stand on the left: ${M.SOURCES.map(s => `${s.name}, ${es(s.es)}`).join('; ')}. Each is tied in turn to a claim on the right, and the claims hold up one position (red): ${es(M.POSITION)}</p>`,
    cam: { target: [ST.sources, 2.2, 0], az: -8, el: 14, dist: 38 }, lit: 'position', look: {}, scene: 'sources',
    fig: "1つの立場を支える3つの資料",
  },
  {
    kicker: '4.1 · words in context', title: "文脈から語を読み取る", sub: "まわりの語から知らない語を読み取る",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. On the exam, no one gives you a glossary.</p>
      <p>The figure’s sentence has one word you may not know (red): ${es(M.CONTEXT.words.join(' '))}</p>
      <p>Its neighbors light up one by one (blue): ${M.CONTEXT.cues.map(k => es(M.CONTEXT.words[k])).join(', ')}. Farmers, moisture, soil: whatever farmers do less of because a sensor measures the soil’s moisture, it must be ${M.CONTEXT.gloss}. ${es("Regar")} is to water or irrigate.</p>
      <p>Cues to use, in order:</p>
      <ul>
        <li><b>The topic</b>: what is the sentence about? A farm, a phone, a hospital narrows the field.</li>
        <li><b>The grammar</b>: ${es('riegan')} sits after a plural subject and ends in <i>-an</i>, so it is a verb in the present: something farmers do.</li>
        <li><b>Contrast and cause words</b>: ${es('porque')}, ${es('pero')}, ${es("en cambio")}, ${es("es decir")} (that is) often explain the word for you.</li>
        <li><b>The rest of the passage</b>: the word may come back in a form you know (${es("el riego")}, irrigation).</li>
      </ul>
      <p>Word-in-context questions look like ${es("¿Qué significa la palabra «riegan» en el contexto del artículo?")} or ${es("¿Qué quiere decir la expresión «…»?")} The right choice fits <i>this</i> sentence; a choice that is a real meaning of the word in another context is the usual trap.</p>`,
    cam: { target: [ST.context, 0.6, 0.4], az: 0, el: 40, dist: 56 }, lit: 'unknown', look: {}, scene: 'context',
    fig: "まわりの語が、その語を教えてくれる",
  },
  {
    kicker: '4.2 · word formation', title: "語を分解する", sub: "接頭辞、語根、語尾",
    body: `
      <p class="lede">専門的なスペイン語は、一度覚えればどこでも読める部品からできています。</p>
      <p>図は3つの語を分け、接頭辞を赤、語根を青で示します：</p>
      ${table(M.PARTS.map(p => [p.bits.join(' + '), p.en, p.why]))}
      <p>この単元の読み物で最もよく働く部品：</p>
      ${table(M.AFFIX, ['part', 'means', "例"])}
      <p>見たことのない語、たとえば ${es('reutilizable')} は、${es('re-')}（再び）+ ${es('utiliz-')}（使う）+ ${es('-able')}：再利用できる、と分かれます。これを前のページの文脈の手がかりと組み合わせれば、ほとんどの新しい語は正体を現します。</p>`,
    cam: { target: [ST.parts, 0.5, 0.8], az: 0, el: 50, dist: 34 }, lit: 'p0', look: {}, scene: 'parts',
    fig: "接頭辞、語根、語尾",
  },
  {
    kicker: '4.3 · cognates', title: "同じ語源の語と、まぎらわしい語", sub: "英語の似た語が助けになるとき、そして裏切るとき",
    body: `
      <p class="lede">科学と技術は同根語にあふれています。どちらもラテン語やギリシャ語から来ているので、英語に似て見えるスペイン語の語です。たいていは助けになりますが、いくつかは惑わせます。</p>
      <p>図では、スペイン語の各語が、それに似た英語の語と結ばれます。本当の同根語は青に、偽のものは赤になり、本当の意味が示されます：</p>
      ${table(M.COGNATES.map(c => [c.es, c.looks, c.means]), ["スペイン語", "に見える", 'means'])}
      <p>何度も出てくる偽の同根語：</p>
      ${table(M.FALSE)}
      <p>試験では、選択肢の罠が偽の友（見かけが似ているだけの語）であることがよくあります。本文は「現在の」という意味なのに、${es('actual')} を「actual」（実際の）と読ませる選択肢です。同根語のせいで文が不自然になるときは、もう一つの意味を試しましょう。</p>`,
    cam: { target: [ST.cognates, 2, 0], az: -6, el: 16, dist: 38 }, lit: 'cog', look: {}, scene: 'cognates',
    fig: "本物の似た語とまぎらわしい語",
  },
  {
    kicker: '4.4 · article and chart', title: "記事とグラフを結びつける", sub: "同じ事実を、言葉と数字で",
    body: `
      <p class="lede">Connect information within or across sources. The Article and Chart task gives you both and asks what they say together.</p>
      <p>The article (written for Atlas; the school is hypothetical):</p>
      <p><b lang="es">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>And the chart (${M.SURVEY.place}):</p>
      ${survey}
      <p>In the figure a red tie joins sentence ${M.ARTICLE.link + 1} to the bar it describes: ${es("casi ocho de cada diez alumnos")} is the chart’s ${M.SURVEY.rows[M.CHART_KEY][1]}%. Questions on the pair work the same way:</p>
      <ul>
        <li>${es("Según el gráfico, …")} reads one number; ${es("Según el artículo y el gráfico, …")} needs both.</li>
        <li>The article rounds and paraphrases (${es("casi ocho de cada diez")}); the chart is exact. Match the claim to the bar.</li>
        <li>The chart can complicate the article. Sentence 4’s students who use the phone to look things up are the chart’s ${M.SURVEY.rows[2][1]}% (${es(M.SURVEY.rows[2][0])}), not a handful.</li>
      </ul>`,
    cam: { target: [ST.chart + 0.4, 2.2, 0], az: -8, el: 16, dist: 46 }, lit: 'link', look: {}, scene: 'chart',
    fig: "文と、それが述べる棒を結ぶ",
  },
  {
    kicker: '4.5 · the interview', title: "インタビューを聞く", sub: "質問と答えを結びつける",
    body: `
      <p class="lede">Interview is a listening task type: a host asks, a guest answers, and the questions test whether you followed the thread from one answer to the next.</p>
      <p>An interview written for Atlas, in Argentine voices (the engineer and her app are hypothetical):</p>
      ${listen(M.INTERVIEW, { lang: M.INTERVIEW_LANG, label: "インタビューを聞く", kind: 'interview' })}
      <p>The turns rise in order in the figure: question (blue), answer, question, answer. Each answer connects to the one before it:</p>
      <ul>
        <li>The problem (her grandfather ${es("regaba a ojo")}, watered by eye, and lost water in dry years) explains the invention.</li>
        <li>The invention (${es("unos sensores miden la humedad del suelo")}) answers the problem.</li>
        <li>The cost question leads to the solution for small growers: ${es("las cooperativas")} share the sensors.</li>
      </ul>
      <p>Argentine Spanish you will hear: ${es('vos')} for <i>tú</i>, and <i>ll</i> and <i>y</i> pronounced “sh” (${es('lluvia')}, ${es('ya')}). The exam draws its audio from across the Spanish-speaking world.</p>
      <p>Questions to expect: ${es("¿Por qué decidió la ingeniera crear la aplicación?")} (cause), ${es("¿Cómo resuelve el problema del costo?")} (connection), and one that goes beyond: ${es("¿Qué pregunta sería apropiada para continuar la entrevista?")}</p>`,
    cam: { target: [ST.interview, 1.8, 0], az: -6, el: 14, dist: 24 }, lit: 'turns', look: {}, scene: 'interview',
    fig: "質問、答え、質問、答え",
  },
  {
    kicker: '4.6 · instructional guidance', title: "指示と助言", sub: "手順を聞き、手順を伝える",
    body: `
      <p class="lede">Instructional Guidance is a listening task type: a recording that tells you how to do something. The exam asks you to give advice and information the same way.</p>
      <p>A recording written for Atlas, in a Mexican voice:</p>
      ${listen(M.STEPS.map(s => ['A', s.es]), { lang: M.STEPS_LANG, label: "指示を聞く", kind: 'announcement' })}
      <p>The figure deals the steps out in order; the one negative command is red:</p>
      ${passage(M.STEPS.map(s => s.es))}
      <p>Instructions are almost all commands (the next page), and order matters: questions ask ${es("¿Qué se debe hacer primero?")} or ${es("¿Qué recomienda la grabación que NO hagas?")} Listen for sequence words: ${es('primero')}, ${es('después')}, ${es('luego')}, ${es("por último")}, ${es("antes de")}, ${es("en cuanto")} (as soon as).</p>
      <p>To give advice yourself, soften the command: ${es("Te recomiendo que…")}, ${es("Es mejor que…")}, ${es('Deberías…')} (you should), ${es("Si yo fuera tú, …")}.</p>`,
    cam: { target: [ST.steps, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'steps', look: {}, scene: 'steps',
    fig: "5つの手順を順に",
  },
  {
    kicker: '4.7 · commands', title: "命令", sub: "tú と usted、肯定と否定",
    body: `
      <p class="lede">Four command forms cover almost every instruction you will read or give. The board lights them a row at a time.</p>
      ${table(M.CMD_VERBS.map((v, c) => [v, ...M.CMDS.map(r => r[c])]), ['', ...M.CMD_ROWS])}
      <ul>
        <li><b>Tú, affirmative</b>: the él/ella form of the present: ${es('apaga')}, ${es('guarda')}. Eight short irregulars: ${M.IRREG.map(([a, b]) => `${es(a)} → ${es(b)}`).join(', ')}.</li>
        <li><b>Tú, negative</b>, and <b>both usted forms</b>: the present subjunctive (two pages on): ${es("no apagues")}, ${es('apague')}, ${es("no apague")}. Spelling keeps the sound: ${es('apagar')} → ${es('apague')}, ${es('buscar')} → ${es('busque')}.</li>
        <li><b>Pronouns</b> attach to the end of an affirmative command and go before a negative one: ${es("Apágalo")}, ${es("No lo apagues")}. The attached form needs a written accent to keep its stress.</li>
      </ul>
      <p>Choose the form for your audience: a friend gets ${es('tú')}; a teacher, an official or the reader of a formal text gets ${es('usted')}. Printed instructions often use ${es('usted')} or the infinitive (${es("No fumar")}).</p>`,
    cam: { target: [ST.commands, 0, 0.4], az: 0, el: 56, dist: 34 }, lit: 'cmd', look: {}, scene: 'commands',
    fig: "4行の命令",
  },
  {
    kicker: '4.8 · the subjunctive', title: "勧めの後の接続法", sub: "引き金が節を切り替える",
    body: `
      <p class="lede">スイッチを入れる動詞や表現があります。そのあとの節の動詞が、接続法になるのです。</p>
      <p>図にはレバーが4つあります。3つが倒され、節の動詞が ${es(M.CLAUSE.ind)} から ${es(M.CLAUSE.subj)}（赤）に変わります。4つ目はオフのままで、動詞は直説法のままです（青）：</p>
      ${table(M.TRIG.map(t => [`${t.es} ${t.subj ? M.CLAUSE.subj : M.CLAUSE.ind} ${M.CLAUSE.rest}`, t.en, t.why]))}
      <ul>
        <li>この単元の<b>引き金</b>：推奨と依頼（${es("recomendar, aconsejar, pedir, sugerir que")}）、願望（${es("querer, esperar, preferir que")}）、非人称の判断（${es("es importante, es necesario, es mejor, es posible que")}）。</li>
        <li><b>主語が2つ。</b>スイッチは、節に新しい主語があるときだけ働きます：${es("Quiero que apagues el celular")} ですが ${es("Quiero apagar el celular")}。</li>
        <li><b>事実は直説法のまま</b>：${es("es verdad que")}、${es("es cierto que")}、${es("sé que")}。</li>
      </ul>
      <p>作り方：現在形の yo の形を取り、<i>-o</i> を落として、母音を入れ替えます（-ar 動詞は <i>e</i>、-er と -ir 動詞は <i>a</i> を取ります）：</p>
      ${table(M.SUBJ_FORMS.map(([a, b, c]) => [a, b, c]), ['infinitive', "yo、現在形", 'subjunctive'])}
      <p>不規則形が6つ：${M.SUBJ_IRREG.map(([a, b]) => `${es(a)} → ${es(b)}`).join(', ')}。</p>`,
    cam: { target: [ST.subj, 0.8, -0.4], az: 0, el: 34, dist: 36 }, lit: 'triggers', look: {}, scene: 'subj',
    fig: "スイッチを入れて、法を変える",
  },
  {
    kicker: '4.9 · se', title: "se：特定の誰でもない", sub: "非人称と受身の se",
    body: `
      <p class="lede">科学的で技術的なスペイン語は、誰がその動作をするかを省くことがよくあります。${es("Se")} がそのための方法です。</p>
      <p>名詞があるときは、gustar と同じように、動詞が名詞に一致します。図では、名詞（青）が複数になり、動詞（赤）がそれに従います：${M.SE.map(g => `${es(g.words.join(' '))} (${g.en})`).join('; ')}。</p>
      ${table(M.SE_MORE)}
      <ul>
        <li><b>受身の se</b>：${es("se + verb + noun")}、動詞は単数か複数かを名詞に合わせます：${es("se necesitan voluntarios")}。</li>
        <li><b>非人称の se</b>：名詞はなく、動詞はいつも単数：${es("se trabaja mucho")}、${es("se dice que…")}（〜と言われている）。</li>
      </ul>
      <p>読解のコツ：記事では、${es("se descubrió")}、${es("se desarrolló")}、${es("se espera")} は、誰がしたのかを述べずに、発見されたこと、開発されたこと、予想されたことを伝えます。誰がしたのかを問う問題は、本文に答えがないこともあり、その場合の正しい選択肢は、そのことを述べています。</p>`,
    cam: { target: [ST.se, 0.6, 0.4], az: 0, el: 42, dist: 32 }, lit: 'sesentence', look: {}, scene: 'se',
    fig: "動詞は名詞に従う",
  },
  {
    kicker: '4.10 · integrating sources', title: "3つの資料をすべて使う", sub: "自分の立場のための、出典つきの根拠",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. On the essay it is Row B, and it is all or nothing past two: two sources earn 1 point, all three earn 2.</p>
      <p>A practice prompt, with the stable wording of the exam: ${es(`Vas a escribir un ensayo argumentativo para un curso universitario sobre el siguiente tema: ${M.ESSAY.prompt}`)}</p>
      <p>Its three sources are this chapter’s: Fuente 1, an audio report (Spain’s Spanish; written for Atlas):</p>
      ${listen(FUENTE1, { lang: M.LANG, label: "Fuente 1 を聞く", kind: 'report', plays: M.ESSAY.plays })}
      <p>Fuente 2, the article on the Valparaíso school, and Fuente 3, the survey chart (four pages back). In the figure each is tied to a claim (red ties).</p>
      <p>Three ways to bring a source in, and the citation each needs:</p>
      <ul>
        <li><b>Quote</b>: ${es("La directora afirma: «No queremos castigar la tecnología, sino aprender a usarla» (Fuente 2).")}</li>
        <li><b>Paraphrase</b>: ${es("Un profesor explica que los alumnos se concentran más cuando guardan el móvil (Fuente 1).")}</li>
        <li><b>Cite a number</b>: ${es(`Según la encuesta, el ${M.SURVEY.rows[2][1]} % usa el celular para buscar información (Fuente 3).`)}</li>
      </ul>
      <p>The CED allows citing by title, author or source number. Verbs that introduce a source: ${es("según, afirma, explica, señala, sostiene, muestra")}.</p>`,
    cam: { target: [ST.sources, 1.6, 0], az: 18, el: 22, dist: 34 }, lit: 'srcs', look: {}, scene: 'sources',
    fig: "すべての資料が主張に結ばれる",
  },
  {
    kicker: '4.11 · organization', title: "小論文を組み立てる", sub: "5つの段落、1つの立場",
    body: `
      <p class="lede">Apply an appropriate organizational structure. Row D gives 2 points to an essay that is easy to follow, with an introduction and a conclusion.</p>
      <p>The figure deals the essay out a paragraph at a time:</p>
      ${table(M.PARAS.map(p => [`${p.name}: ${p.es}`, p.role]))}
      <p>A model introduction and first body paragraph for the practice prompt (written for Atlas):</p>
      <blockquote lang="es">Hoy casi todos los estudiantes llevan un celular en el bolsillo. Aunque el teléfono puede distraer, creo que las escuelas deben limitar su uso, no prohibirlo, porque también sirve para aprender.</blockquote>
      <blockquote lang="es">Es cierto que el celular distrae: según la encuesta de Valparaíso (Fuente 3), el ${M.SURVEY.rows[0][1]} % de los estudiantes lo usa para enviar mensajes durante las clases. Sin embargo, el mismo gráfico muestra que el ${M.SURVEY.rows[2][1]} % lo usa para buscar información, y en el artículo (Fuente 2) algunos alumnos explican que lo necesitan para buscar palabras. Por lo tanto, una regla clara, como guardar el móvil y sacarlo con permiso (Fuente 1), es mejor que una prohibición total.</blockquote>
      <p>Notice the position in the introduction’s last sentence (Row A), all three sources in one paragraph (Row B), and a claim explained, not only reported (Row C: ${es("por lo tanto")} draws the conclusion from the evidence).</p>
      <p>Build the paragraphs around your claims, not around the sources. The CED’s scoring notes put an essay organized as ‘source-by-source summaries rather than claims’ at 1 point in Row D, not 2.</p>
      <p>Plan before you write: of the ${M.ESSAY.minutes} minutes, spend the first few listing each source’s main point and deciding which side each supports.</p>`,
    cam: { target: [ST.essay, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'paras', look: {}, scene: 'essay',
    fig: "段落ごとのエッセイ",
  },
  {
    kicker: '4.12 · cohesive devices', title: "アイデアをつなぐ", sub: "読み手に次を知らせるつなぎ言葉",
    body: `
      <p class="lede">Use a variety of cohesive devices (relative pronouns, pronoun referents, conjunctions, transitions) to connect ideas.</p>
      <p>The figure keeps one sentence, ${es(M.LINK.a)}, and changes the connector (red) after it. Each connector tells the reader what the next sentence (blue) will do:</p>
      ${table(M.LINK.pairs.map(p => [`${M.LINK.a} ${p.c} ${p.b}`, p.en, p.does]))}
      <p>A set to have ready:</p>
      ${table(M.CONNECTORS)}
      <p>Two notes. ${es("Aunque")} takes the indicative for a fact and the subjunctive for a concession you don’t vouch for: ${es("aunque el celular distrae")} (it does), ${es("aunque el celular distraiga")} (even if it does). And variety counts: the rubric’s top organization score names a ‘variety of cohesive devices’, so an essay that says ${es('también')} five times reads as limited.</p>`,
    cam: { target: [ST.cohesion, 0.6, 0.4], az: 0, el: 40, dist: 44 }, lit: 'connector', look: {}, scene: 'cohesion',
    fig: "1つの接続語、4つの方向",
  },
  {
    kicker: "試験 · 論述エッセイ", title: "エッセイの採点のされ方", sub: "5つの行、10点",
    body: `
      <p class="lede">第I部の問い3：${M.ESSAY.minutes} 分、試験の ${M.ESSAY.weight}、5つの項目で ${M.ESSAY.points} 点で採点されます。</p>
      ${table(M.ROWS.map(r => [`${r.row}: ${r.name}`, `0–${r.max}`, r.top]), ['row', 'points', "最高点に必要なこと"])}
      <p>図は、一つの見本エッセイのためにボードを満たします：${M.ESSAY.points} 点中 ${M.SCORED.reduce((a, b) => a + b, 0)} 点。明確な立場を取り、3つすべての資料を使って主張を説明しましたが、構成と言語運用で点を落としました。</p>
      <p>試験当日の課題の流れ：</p>
      <ul>
        <li>音声が流れる前の ${M.ESSAY.countdown} 分のカウントダウンのあいだに、課題と印刷された2つの資料を読みます。</li>
        <li>音声資料は ${M.ESSAY.plays} 回流れます。1回目は要点を、2回目は詳細と数字をメモします。</li>
        <li>CED のA項目についての注記：条件つきの立場（「場合による……」）でも、問いに答えていれば点がもらえます。英語のエッセイは0点です。</li>
        <li>B項目は、立場を支えるために使った資料を数えるので、要約するだけの資料は、論じる資料より役に立ちません。</li>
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
  unknown: { text: `知らない語：riegan。regar（水をやる、灌漑する）の活用形。`, facts: () => [["読み取る手がかり", M.CONTEXT.cues.map(k => M.CONTEXT.words[k]).join(', ')]] },
  ...Object.fromEntries(M.PARTS.map((p, i) => [`p${i}`, { text: `${p.word}: ${p.en}.`, facts: () => [['parts', p.bits.join(' + ')], ['', p.why]] }])),
  cog: { text: "スペイン語の語と、それに似た英語の語。本当の同根語（青）は同じ意味で、偽の同根語（赤）は違います。", facts: () => M.COGNATES.map(c => [c.es, c.means]) },
  article: { text: "Atlas のために書かれた記事。学校は架空です。2番目の文がグラフで測られているものです。", facts: () => [["結ばれた文", `${M.ARTICLE.link + 1}`]] },
  chart: { text: `調査（架空）：${M.SURVEY.place}。複数回答が認められました。`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  link: { text: "つながり：記事の “casi ocho de cada diez” は、グラフの最初の棒です。", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  speakers: { text: "ラジオの司会者とエンジニア。Atlas のために書かれたもので、アルゼンチンの声です。", facts: () => [['turns', `${M.INTERVIEW.length}`]] },
  turns: { text: "インタビューのやり取りを順に：質問は青、答えは紙色。", facts: s => { const q = M.interviewU(M.U(s, 'interview')); return [[M.INTERVIEW[q.k][0] === 'A' ? 'question' : 'answer', M.INTERVIEW[q.k][1]]]; } },
  steps: { text: "命令形としての指示を、順番に。否定の命令（赤）は接続法を使います。", facts: () => M.STEPS.map((s, k) => [`${k + 1}`, s.verb]) },
  cmd: { text: "命令形：肯定の tú は現在形の él の形。否定の tú と usted の両方の形は接続法現在。", facts: s => { const k = M.turn(s, 'commands', 4).k; return [[M.CMD_ROWS[k], M.CMDS[k].join(', ')]]; } },
  triggers: { text: "引き金：推奨、願望、判断は、次の節を接続法にします。事実の陳述はしません。", facts: s => { const t = M.TRIG[M.turn(s, 'subj', M.TRIG.length).k]; return [[t.es, t.subj ? 'subjunctive' : 'indicative']]; } },
  clause: { text: "引き金の後ろの節。動詞の法が変わり、残りは同じままです。", facts: () => [['indicative', M.CLAUSE.ind], ['subjunctive', M.CLAUSE.subj]] },
  sesentence: { text: "受身の se：動詞は、続く名詞に一致します。", facts: s => { const p = M.seU(M.U(s, 'se')); return [['now', M.SE[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  paras: { text: "5つの段落からなる小論文：立場を述べる導入、資料を使う3つの本論、結論。", facts: () => M.PARAS.map(p => [p.name, p.es]) },
  connector: { text: "接続語は、次の文が何をするかを読み手に告げます：付け加える、対比する、結論づける、例を挙げる。", facts: s => { const p = M.LINK.pairs[M.turn(s, 'cohesion', M.LINK.pairs.length).k]; return [[p.c, p.does]]; } },
  rubric: { text: `論証小論文の採点基準：行AからE、${M.ESSAY.points}点。`, facts: () => M.ROWS.map((r, i) => [`${r.row} ${r.name}`, `${M.SCORED[i]} of ${r.max}`]) },
};
