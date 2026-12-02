// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Spanish (examples, the article, the interview, the instructions, the
// essay) is written for Atlas, set inside lang="es" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/zh-tw/js/speech.js';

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
    kicker: "第 4 章", title: "科學與科技", sub: "上下文中的字詞、相互連結的資料來源，以及文章寫作",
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
    fig: "三個資料來源，一個立場",
  },
  {
    kicker: '4.1 · words in context', title: "從上下文推測字義", sub: "從鄰近的字讀懂不認識的字",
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
    fig: "鄰近的字會告訴你這個字的意思",
  },
  {
    kicker: '4.2 · word formation', title: "把字拆開來看", sub: "字首、字根和字尾",
    body: `
      <p class="lede">科技西班牙語由你學一次就能到處讀懂的部分組成。</p>
      <p>圖中拆解三個字，字首為紅色，字根為藍色：</p>
      ${table(M.PARTS.map(p => [p.bits.join(' + '), p.en, p.why]))}
      <p>在本單元的閱讀中最常出力的部分：</p>
      ${table(M.AFFIX, ['part', 'means', "例如"])}
      <p>一個你從沒見過的字，例如 ${es('reutilizable')}，可以拆成 ${es('re-')}（再）+ ${es('utiliz-')}（使用）+ ${es('-able')}：可重複使用的。把這一點與上一頁的語境線索結合，大部分新字都會露出它的意思。</p>`,
    cam: { target: [ST.parts, 0.5, 0.8], az: 0, el: 50, dist: 34 }, lit: 'p0', look: {}, scene: 'parts',
    fig: "字首、字根、字尾",
  },
  {
    kicker: '4.3 · cognates', title: "同源詞與假朋友", sub: "英文相似字何時有幫助，何時會騙人",
    body: `
      <p class="lede">科學與科技充滿了同源詞，也就是看起來像英語單字的西班牙語字詞，因為兩者都源自拉丁語或希臘語。大多數有幫助；少數會誤導。</p>
      <p>圖中每個西班牙語字詞都連到它在英語中長得相似的字。真同源詞變藍；假同源詞變紅，並標出它們真正的意思：</p>
      ${table(M.COGNATES.map(c => [c.es, c.looks, c.means]), ["西班牙語", "看起來像", 'means'])}
      <p>一再出現的假同源詞：</p>
      ${table(M.FALSE)}
      <p>在考試中，干擾選項常常就是假朋友：把 ${es('actual')} 讀成「actual」的選項，而文本的意思是「current」。當一個同源詞讓句子變得奇怪時，就試試另一個意思。</p>`,
    cam: { target: [ST.cognates, 2, 0], az: -6, el: 16, dist: 38 }, lit: 'cog', look: {}, scene: 'cognates',
    fig: "真假相似字",
  },
  {
    kicker: '4.4 · article and chart', title: "連結文章與圖表", sub: "同一個事實，用文字和用數字呈現",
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
    fig: "一個句子連到它的長條",
  },
  {
    kicker: '4.5 · the interview', title: "聆聽訪談", sub: "問與答的相互連結",
    body: `
      <p class="lede">Interview is a listening task type: a host asks, a guest answers, and the questions test whether you followed the thread from one answer to the next.</p>
      <p>An interview written for Atlas, in Argentine voices (the engineer and her app are hypothetical):</p>
      ${listen(M.INTERVIEW, { lang: M.INTERVIEW_LANG, label: "聆聽訪談", kind: 'interview' })}
      <p>The turns rise in order in the figure: question (blue), answer, question, answer. Each answer connects to the one before it:</p>
      <ul>
        <li>The problem (her grandfather ${es("regaba a ojo")}, watered by eye, and lost water in dry years) explains the invention.</li>
        <li>The invention (${es("unos sensores miden la humedad del suelo")}) answers the problem.</li>
        <li>The cost question leads to the solution for small growers: ${es("las cooperativas")} share the sensors.</li>
      </ul>
      <p>Argentine Spanish you will hear: ${es('vos')} for <i>tú</i>, and <i>ll</i> and <i>y</i> pronounced “sh” (${es('lluvia')}, ${es('ya')}). The exam draws its audio from across the Spanish-speaking world.</p>
      <p>Questions to expect: ${es("¿Por qué decidió la ingeniera crear la aplicación?")} (cause), ${es("¿Cómo resuelve el problema del costo?")} (connection), and one that goes beyond: ${es("¿Qué pregunta sería apropiada para continuar la entrevista?")}</p>`,
    cam: { target: [ST.interview, 1.8, 0], az: -6, el: 14, dist: 24 }, lit: 'turns', look: {}, scene: 'interview',
    fig: "問題、回答、問題、回答",
  },
  {
    kicker: '4.6 · instructional guidance', title: "指示與建議", sub: "聽懂步驟，也能說出步驟",
    body: `
      <p class="lede">Instructional Guidance is a listening task type: a recording that tells you how to do something. The exam asks you to give advice and information the same way.</p>
      <p>A recording written for Atlas, in a Mexican voice:</p>
      ${listen(M.STEPS.map(s => ['A', s.es]), { lang: M.STEPS_LANG, label: "聆聽操作指示", kind: 'announcement' })}
      <p>The figure deals the steps out in order; the one negative command is red:</p>
      ${passage(M.STEPS.map(s => s.es))}
      <p>Instructions are almost all commands (the next page), and order matters: questions ask ${es("¿Qué se debe hacer primero?")} or ${es("¿Qué recomienda la grabación que NO hagas?")} Listen for sequence words: ${es('primero')}, ${es('después')}, ${es('luego')}, ${es("por último")}, ${es("antes de")}, ${es("en cuanto")} (as soon as).</p>
      <p>To give advice yourself, soften the command: ${es("Te recomiendo que…")}, ${es("Es mejor que…")}, ${es('Deberías…')} (you should), ${es("Si yo fuera tú, …")}.</p>`,
    cam: { target: [ST.steps, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'steps', look: {}, scene: 'steps',
    fig: "五個步驟，依序進行",
  },
  {
    kicker: '4.7 · commands', title: "命令式", sub: "tú 與 usted，肯定與否定",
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
    fig: "四列命令句",
  },
  {
    kicker: '4.8 · the subjunctive', title: "建議之後的虛擬式", sub: "一個觸發詞翻轉整個子句",
    body: `
      <p class="lede">有些動詞和表達像開關一樣：它們後面子句中的動詞要變成虛擬式。</p>
      <p>圖中有四根槓桿。三根被扳動，子句的動詞從 ${es(M.CLAUSE.ind)} 變成 ${es(M.CLAUSE.subj)}（紅色）；第四根維持關閉，動詞維持直陳式（藍色）：</p>
      ${table(M.TRIG.map(t => [`${t.es} ${t.subj ? M.CLAUSE.subj : M.CLAUSE.ind} ${M.CLAUSE.rest}`, t.en, t.why]))}
      <ul>
        <li>本單元的<b>觸發詞</b>：建議與請求（${es("recomendar, aconsejar, pedir, sugerir que")}）、願望（${es("querer, esperar, preferir que")}），以及非人稱的判斷（${es("es importante, es necesario, es mejor, es posible que")}）。</li>
        <li><b>兩個主詞。</b>只有當子句有新的主詞時，開關才起作用：${es("Quiero que apagues el celular")} 但 ${es("Quiero apagar el celular")}。</li>
        <li><b>事實保持直陳式</b>：${es("es verdad que")}、${es("es cierto que")}、${es("sé que")}。</li>
      </ul>
      <p>構成方式：取現在式的 yo 形，去掉 <i>-o</i>，再換母音（-ar 動詞用 <i>e</i>，-er 和 -ir 動詞用 <i>a</i>）：</p>
      ${table(M.SUBJ_FORMS.map(([a, b, c]) => [a, b, c]), ['infinitive', "yo，現在式", 'subjunctive'])}
      <p>六個不規則形：${M.SUBJ_IRREG.map(([a, b]) => `${es(a)} → ${es(b)}`).join(', ')}。</p>`,
    cam: { target: [ST.subj, 0.8, -0.4], az: 0, el: 34, dist: 36 }, lit: 'triggers', look: {}, scene: 'subj',
    fig: "扳下開關，改變語式",
  },
  {
    kicker: '4.9 · se', title: "Se：不指定某個人", sub: "非人稱與被動的 se",
    body: `
      <p class="lede">科學與技術的西班牙語常常省略動作的執行者。${es("Se")} 就是做法。</p>
      <p>有名詞時，動詞與名詞一致，就像 gustar 一樣。圖中名詞（藍色）變成複數，動詞（紅色）也跟著變：${M.SE.map(g => `${es(g.words.join(' '))} (${g.en})`).join('; ')}。</p>
      ${table(M.SE_MORE)}
      <ul>
        <li><b>被動的 se</b>：${es("se + verb + noun")}，動詞配合單數或複數：${es("se necesitan voluntarios")}。</li>
        <li><b>非人稱的 se</b>：沒有名詞，動詞一律用單數：${es("se trabaja mucho")}、${es("se dice que…")}（人們說……）。</li>
      </ul>
      <p>閱讀提示：在文章中，${es("se descubrió")}、${es("se desarrolló")}、${es("se espera")} 報導被發現、被開發或被預期的事，而不點名是誰。問「是誰做的」的題目，文本裡可能沒有答案，而正確的選項會這麼說。</p>`,
    cam: { target: [ST.se, 0.6, 0.4], az: 0, el: 42, dist: 32 }, lit: 'sesentence', look: {}, scene: 'se',
    fig: "動詞跟在名詞後面",
  },
  {
    kicker: '4.10 · integrating sources', title: "運用全部三個資料來源", sub: "為你的立場引用證據",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. On the essay it is Row B, and it is all or nothing past two: two sources earn 1 point, all three earn 2.</p>
      <p>A practice prompt, with the stable wording of the exam: ${es(`Vas a escribir un ensayo argumentativo para un curso universitario sobre el siguiente tema: ${M.ESSAY.prompt}`)}</p>
      <p>Its three sources are this chapter’s: Fuente 1, an audio report (Spain’s Spanish; written for Atlas):</p>
      ${listen(FUENTE1, { lang: M.LANG, label: "聽 Fuente 1", kind: 'report', plays: M.ESSAY.plays })}
      <p>Fuente 2, the article on the Valparaíso school, and Fuente 3, the survey chart (four pages back). In the figure each is tied to a claim (red ties).</p>
      <p>Three ways to bring a source in, and the citation each needs:</p>
      <ul>
        <li><b>Quote</b>: ${es("La directora afirma: «No queremos castigar la tecnología, sino aprender a usarla» (Fuente 2).")}</li>
        <li><b>Paraphrase</b>: ${es("Un profesor explica que los alumnos se concentran más cuando guardan el móvil (Fuente 1).")}</li>
        <li><b>Cite a number</b>: ${es(`Según la encuesta, el ${M.SURVEY.rows[2][1]} % usa el celular para buscar información (Fuente 3).`)}</li>
      </ul>
      <p>The CED allows citing by title, author or source number. Verbs that introduce a source: ${es("según, afirma, explica, señala, sostiene, muestra")}.</p>`,
    cam: { target: [ST.sources, 1.6, 0], az: 18, el: 22, dist: 34 }, lit: 'srcs', look: {}, scene: 'sources',
    fig: "每個資料來源都連到一項主張",
  },
  {
    kicker: '4.11 · organization', title: "組織作文", sub: "五個段落，一個立場",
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
    fig: "一段一段看這篇作文",
  },
  {
    kicker: '4.12 · cohesive devices', title: "連結想法", sub: "告訴讀者接下來是什麼的轉折語",
    body: `
      <p class="lede">Use a variety of cohesive devices (relative pronouns, pronoun referents, conjunctions, transitions) to connect ideas.</p>
      <p>The figure keeps one sentence, ${es(M.LINK.a)}, and changes the connector (red) after it. Each connector tells the reader what the next sentence (blue) will do:</p>
      ${table(M.LINK.pairs.map(p => [`${M.LINK.a} ${p.c} ${p.b}`, p.en, p.does]))}
      <p>A set to have ready:</p>
      ${table(M.CONNECTORS)}
      <p>Two notes. ${es("Aunque")} takes the indicative for a fact and the subjunctive for a concession you don’t vouch for: ${es("aunque el celular distrae")} (it does), ${es("aunque el celular distraiga")} (even if it does). And variety counts: the rubric’s top organization score names a ‘variety of cohesive devices’, so an essay that says ${es('también')} five times reads as limited.</p>`,
    cam: { target: [ST.cohesion, 0.6, 0.4], az: 0, el: 40, dist: 44 }, lit: 'connector', look: {}, scene: 'cohesion',
    fig: "一個連接詞，四個方向",
  },
  {
    kicker: "考試 · 議論文", title: "作文如何評分", sub: "五列，十分",
    body: `
      <p class="lede">第一部分第 3 題：${M.ESSAY.minutes} 分鐘，占考試的 ${M.ESSAY.weight}，依五項評分，共 ${M.ESSAY.points} 分。</p>
      ${table(M.ROWS.map(r => [`${r.row}: ${r.name}`, `0–${r.max}`, r.top]), ['row', 'points', "拿到最高分需要什麼"])}
      <p>圖中為一篇範例作文填滿評分板：${M.ESSAY.points} 分中得 ${M.SCORED.reduce((a, b) => a + b, 0)} 分。它明確表態、用了三份資料並解釋了主張，但組織和語言掌控還有分數沒拿到。</p>
      <p>考試當天這項任務如何進行：</p>
      <ul>
        <li>在音訊播放前，你在 ${M.ESSAY.countdown} 分鐘的倒數期間閱讀題目和兩份印刷資料。</li>
        <li>音訊資料播放 ${M.ESSAY.plays} 遍。第一遍記主旨，第二遍記細節和數字。</li>
        <li>CED 對 A 項的說明：附帶條件的立場（「看情況……」），只要回答了題目，仍能得分；用英語寫的作文一分也沒有。</li>
        <li>B 項計算用來支持立場的資料，所以你只是摘要的資料，幫助比你拿來辯論的資料小。</li>
      </ul>`,
    cam: { target: [ST.rubric - 1, 0, 0], az: 0, el: 56, dist: 28 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "評分標準，一列一列填滿",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  srcs: { text: "論證寫作的三份資料來源：播放兩次的音訊報導、一篇文章和一張圖表。B 列：用兩份得 1 分，三份都用得 2 分。", facts: s => [["連到一項主張", `${M.sourcesU(M.U(s, 'sources')).filter(v => v > 0.9).length} / 3`]] },
  position: { text: "立場：對題目的一個明確回答，由主張支撐（A 列，1 分）。", facts: () => [['here', M.POSITION]] },
  csentence: { text: "一個有生字的句子。它的鄰近詞就是線索：主題、文法、表示原因的詞。", facts: () => [["英文", M.CONTEXT.en]] },
  unknown: { text: `生字：riegan，出自 regar，澆水或灌溉。`, facts: () => [["推測自", M.CONTEXT.cues.map(k => M.CONTEXT.words[k]).join(', ')]] },
  ...Object.fromEntries(M.PARTS.map((p, i) => [`p${i}`, { text: `${p.word}: ${p.en}.`, facts: () => [['parts', p.bits.join(' + ')], ['', p.why]] }])),
  cog: { text: "西班牙語字詞連到它們在英語中長得相似的字。真同源詞（藍色）意思相同；假同源詞（紅色）則不同。", facts: () => M.COGNATES.map(c => [c.es, c.means]) },
  article: { text: "為 Atlas 撰寫的一篇文章；學校為假設。第 2 句就是圖表所測量的那一句。", facts: () => [["相連的句子", `${M.ARTICLE.link + 1}`]] },
  chart: { text: `一項調查（虛構）：${M.SURVEY.place}。可以複選。`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  link: { text: "關聯：文章中的「casi ocho de cada diez」就是圖表的第一根長條。", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  speakers: { text: "一位廣播主持人和一位工程師，為 Atlas 撰寫，阿根廷口音。", facts: () => [['turns', `${M.INTERVIEW.length}`]] },
  turns: { text: "訪談的輪流發言，依序排列：問題為藍色，回答為紙色。", facts: s => { const q = M.interviewU(M.U(s, 'interview')); return [[M.INTERVIEW[q.k][0] === 'A' ? 'question' : 'answer', M.INTERVIEW[q.k][1]]]; } },
  steps: { text: "指示化為依序排列的命令式。否定命令式（紅色）用虛擬式。", facts: () => M.STEPS.map((s, k) => [`${k + 1}`, s.verb]) },
  cmd: { text: "命令式：肯定的 tú 是現在式的 él 形；否定的 tú 和兩種 usted 形式是現在虛擬式。", facts: s => { const k = M.turn(s, 'commands', 4).k; return [[M.CMD_ROWS[k], M.CMDS[k].join(', ')]]; } },
  triggers: { text: "觸發詞：建議、願望和判斷使下一個子句用虛擬式；陳述事實則不用。", facts: s => { const t = M.TRIG[M.turn(s, 'subj', M.TRIG.length).k]; return [[t.es, t.subj ? 'subjunctive' : 'indicative']]; } },
  clause: { text: "觸發詞後面的子句。它的動詞改變語式；其餘不變。", facts: () => [['indicative', M.CLAUSE.ind], ['subjunctive', M.CLAUSE.subj]] },
  sesentence: { text: "被動的 se：動詞與後面的名詞一致。", facts: s => { const p = M.seU(M.U(s, 'se')); return [['now', M.SE[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  paras: { text: "一篇文章分成五個段落：含立場的引言、附資料來源的三個主體段落，以及結論。", facts: () => M.PARAS.map(p => [p.name, p.es]) },
  connector: { text: "連接詞告訴讀者下一個句子要做什麼：補充、對比、總結、舉例。", facts: s => { const p = M.LINK.pairs[M.turn(s, 'cohesion', M.LINK.pairs.length).k]; return [[p.c, p.does]]; } },
  rubric: { text: `論證寫作的評分標準：A 到 E 列，${M.ESSAY.points} 分。`, facts: () => M.ROWS.map((r, i) => [`${r.row} ${r.name}`, `${M.SCORED[i]} of ${r.max}`]) },
};
