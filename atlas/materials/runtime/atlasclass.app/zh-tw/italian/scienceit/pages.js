// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Italian (examples, the article, the interview, the instructions, the
// essay) is written for Atlas, set inside lang="it" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
// Volta's pile (described in his letter to the Royal Society of 20 March 1800), Marconi's Nobel Prize in Physics (1909,
// shared with Ferdinand Braun) and Olivetti's Programma 101 (shown in New York in 1965) are as their institutions record.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/zh-tw/js/speech.js';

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
    kicker: "第 4 章", title: "科學與科技", sub: "上下文中的字詞、相互連結的資料來源，以及文章寫作",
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
    fig: "三個資料來源，一個立場",
  },
  {
    kicker: '4.1 · words in context', title: "從上下文推測字義", sub: "從鄰近的字讀懂不認識的字",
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
    fig: "鄰近的字會告訴你這個字的意思",
  },
  {
    kicker: '4.2 · word formation', title: "把字拆開來看", sub: "字首、字根和字尾",
    body: `
      <p class="lede">技術義大利語是由一些零件組成的，這些零件只要學一次，就能到處閱讀。</p>
      <p>圖中拆解了三個字，前綴用紅色、字根用藍色：</p>
      ${table(M.PARTS.map(p => [p.bits.join(' + '), p.en, p.why]))}
      <p>在本單元的閱讀中最常派上用場的部分：</p>
      ${table(M.AFFIX, ['part', 'means', "例如"])}
      <p>你從沒見過的字，例如 ${it('riutilizzabile')}，可以拆成 ${it('ri-')}（再次）+ ${it('utilizz-')}（使用）+ ${it('-abile')}：可重複使用。義大利語也很喜歡用詞尾改變大小和感情色彩：${it("il telefonino")}（行動電話，字面上是小電話）、${it("il portone")}（大大的前門）、${it("una casetta")}。把這個與上一頁的語境線索結合，大多數新字都會自己露出意思。</p>
`,
    cam: { target: [ST.parts, 0.5, 0.8], az: 0, el: 50, dist: 34 }, lit: 'p0', look: {}, scene: 'parts',
    fig: "字首、字根、字尾",
  },
  {
    kicker: '4.3 · cognates', title: "同源詞與假朋友", sub: "英文相似字何時有幫助，何時會騙人",
    body: `
      <p class="lede">科學與技術裡有很多同源詞，也就是看起來像英文單字的義大利語單字，因為兩者都源自拉丁文或希臘文。大多數有幫助；少數會誤導（${it("偽同源詞")}）。</p>
      <p>圖中每個義大利語單字都連到它在英文中的相似字。真同源詞會變成藍色；假的會變成紅色，並顯示它們真正的意思：</p>
      ${table(M.COGNATES.map(c => [c.it, c.looks, c.means]), ["義大利文", "看起來像", 'means'])}
      <p>一再出現的偽同源詞：</p>
      ${table(M.FALSE)}
      <p>在考試中，干擾選項常常就是偽同源詞：這個選項把 ${it('attuale')} 讀成「實際的」，但文本的意思是「目前的」。如果某個同源詞讓句子變得奇怪，就試試另一個意思。</p>
`,
    cam: { target: [ST.cognates, 2, 0], az: -6, el: 16, dist: 38 }, lit: 'cog', look: {}, scene: 'cognates',
    fig: "真假相似字",
  },
  {
    kicker: '4.4 · article and chart', title: "連結文章與圖表", sub: "同一個事實，用文字和用數字呈現",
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
    fig: "一個句子連到它的長條",
  },
  {
    kicker: '4.5 · the interview', title: "聆聽訪談", sub: "問與答的相互連結",
    body: `
      <p class="lede">Interview is a listening task type: a host asks, a guest answers, and the questions test whether you followed the thread from one answer to the next.</p>
      <p>An interview written for Atlas, in Swiss Italian voices from Ticino (the engineer and her app are hypothetical):</p>
      ${listen(M.INTERVIEW, { lang: M.INTERVIEW_LANG, label: "聆聽訪談", kind: 'interview' })}
      <p>The turns rise in order in the figure: question (blue), answer, question, answer. Each answer connects to the one before it:</p>
      <ul>
        <li>The problem (her grandfather ${it("irrigava a occhio")}, watered by eye, and wasted water in dry years) explains the invention.</li>
        <li>The invention (${it("alcuni sensori misurano l’umidità del terreno")}) answers the problem.</li>
        <li>The cost question leads to the solution for small growers: ${it("le cooperative")} share the sensors.</li>
      </ul>
      <p>A regional note: the Mendrisiotto is the southern tip of Ticino, and Ticino’s vineyards are mostly Merlot. Swiss Italian sounds close to the Italian of nearby Lombardy; the vocabulary is where it differs (Chapter 2).</p>
      <p>Questions to expect: ${it("Perché l’ingegnera ha deciso di creare l’app?")} (cause), ${it("Come risolve il problema dei costi?")} (connection), and one that goes beyond: ${it("Quale domanda sarebbe adatta per continuare l’intervista?")}</p>`,
    cam: { target: [ST.interview, 1.8, 0], az: -6, el: 14, dist: 24 }, lit: 'turns', look: {}, scene: 'interview',
    fig: "問題、回答、問題、回答",
  },
  {
    kicker: '4.6 · instructional guidance', title: "指示與建議", sub: "聽懂步驟，也能說出步驟",
    body: `
      <p class="lede">Instructional Guidance is a listening task type: a recording that tells you how to do something. The exam asks you to give advice and information the same way.</p>
      <p>A recording written for Atlas:</p>
      ${listen(M.STEPS.map(s => ['A', s.it]), { lang: M.STEPS_LANG, label: "聆聽操作指示", kind: 'announcement' })}
      <p>The figure deals the steps out in order; the one negative command is red:</p>
      ${passage(M.STEPS.map(s => s.it))}
      <p>Instructions are almost all commands (the next page), and order matters: questions ask ${it("Che cosa bisogna fare per prima cosa?")} or ${it("Che cosa consiglia di NON fare la registrazione?")} Listen for sequence words: ${it('prima')}, ${it('poi')}, ${it('dopo')}, ${it('infine')}, ${it("prima di")}, ${it('appena')} (as soon as).</p>
      <p>To give advice yourself, soften the command: ${it("Ti consiglio di…")}, ${it("È meglio che…")}, ${it('Dovresti…')} (you should), ${it("Se fossi in te, …")}.</p>`,
    cam: { target: [ST.steps, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'steps', look: {}, scene: 'steps',
    fig: "五個步驟，依序進行",
  },
  {
    kicker: '4.7 · the imperative', title: "命令式", sub: "tu 與 Lei，肯定與否定",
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
    fig: "四列命令句",
  },
  {
    kicker: '4.8 · the subjunctive', title: "建議之後的虛擬式", sub: "一個觸發詞翻轉整個子句",
    body: `
      <p class="lede">有些動詞和表達方式像是一個開關：後面子句中的動詞要改用虛擬式（${it("il congiuntivo")}）。</p>
      <p>圖中有四根操縱桿。三根被扳下，子句的動詞從 ${it(M.CLAUSE.ind)} 變成 ${it(M.CLAUSE.subj)}（紅色）；第四根保持關閉，動詞維持直陳式（藍色）：</p>
      ${table(M.TRIG.map(t => [`${t.it} ${t.subj ? M.CLAUSE.subj : M.CLAUSE.ind} ${M.CLAUSE.rest}`, t.en, t.why]))}
      <ul>
        <li><b>本單元的觸發詞</b>：建議與請求（${it("consigliare, chiedere, suggerire che")}）、願望（${it("volere, sperare, preferire che")}），以及無人稱判斷（${it("è importante, è necessario, è meglio, bisogna che")}）。</li>
        <li><b>兩個主詞。</b>只有子句有新的主詞時，開關才會作用：${it("Voglio che tu spenga il cellulare")}，但 ${it("Voglio spegnere il cellulare")}。</li>
        <li><b>事實仍用直陳式</b>：${it("so che")}、${it("è vero che")}、${it("è chiaro che")}。</li>
        <li>單數的三個形式相同（${it("che io parli, che tu parli, che lui parli")}），所以義大利語常保留主詞代名詞：${it("che tu")}。</li>
      </ul>
      <p>構成方式：取現在式的 io 形式，去掉 <i>-o</i>，再換母音（-are 動詞用 <i>i</i>，-ere 與 -ire 動詞用 <i>a</i>）：</p>
      ${table(M.SUBJ_FORMS.map(([a, b, c]) => [a, b, c]), ['infinitive', "io，現在式", 'congiuntivo'])}
      <p>不規則形式：${M.SUBJ_IRREG.map(([a, b]) => `${it(a)} → ${it(b)}`).join(', ')}。</p>
`,
    cam: { target: [ST.subj, 0.8, -0.4], az: 0, el: 34, dist: 36 }, lit: 'triggers', look: {}, scene: 'subj',
    fig: "扳下開關，改變語式",
  },
  {
    kicker: '4.9 · si', title: "Si：不指明是誰", sub: "無人稱與被動的 si",
    body: `
      <p class="lede">科學與技術義大利語常省略動作的執行者。${it("Si")} 就是做法。</p>
      <p>如果後面接名詞，動詞要與名詞一致，就像 ${it('piacere')} 那樣。圖中名詞（藍色）變成複數，動詞（紅色）跟著變：${M.SE.map(g => `${it(g.words.join(' '))} (${g.en})`).join('; ')}。</p>
      ${table(M.SE_MORE)}
      <ul>
        <li><b>被動 si</b>（${it("si passivante")}）：${it("si + 動詞 + 名詞")}，動詞用單數或複數，與名詞一致：${it("si cercano volontari")}。廣告會把它壓縮成一個字：${it("Vendesi")}、${it("Affittasi")}、${it("Cercasi")}。</li>
        <li><b>無人稱 si</b>：沒有名詞，動詞用單數：${it("si lavora molto")}、${it("si dice che…")}（人們說……）。</li>
      </ul>
      <p>閱讀小提示：在文章中，${it("si è scoperto")}、${it("si prevede")}、${it("si stima")} 會報導被發現、被預期或被估計的事，卻不指明是誰。如果題目問是誰做的，文中可能沒有答案，正確的選項就會這樣說。</p>
`,
    cam: { target: [ST.se, 0.6, 0.4], az: 0, el: 42, dist: 32 }, lit: 'sesentence', look: {}, scene: 'se',
    fig: "動詞跟在名詞後面",
  },
  {
    kicker: '4.10 · integrating sources', title: "運用全部三個資料來源", sub: "為你的立場引用證據",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. On the essay it is Row B: two sources earn 1 point, all three earn 2.</p>
      <p>A practice prompt, with the stable wording of the exam (CED p. 100): ${it(`${M.ESSAY.stable} ${M.ESSAY.prompt}`)}</p>
      <p>Its three sources are this chapter’s. Fonte 1, an audio report (written for Atlas):</p>
      ${listen(FONTE1, { lang: M.LANG, label: "聆聽 Fonte 1", kind: 'report', plays: M.ESSAY.plays })}
      <p>Fonte 2, the article on the Bari school, and Fonte 3, the survey chart (six pages back). In the figure each is tied to a claim (red ties).</p>
      <p>Three ways to bring a source in, and the citation each needs:</p>
      <ul>
        <li><b>Quote</b>: ${it("La preside afferma: «Non vogliamo punire la tecnologia, ma imparare a usarla» (Fonte 2).")}</li>
        <li><b>Paraphrase</b>: ${it("Un’insegnante spiega che i ragazzi si concentrano di più quando mettono via il telefono (Fonte 1).")}</li>
        <li><b>Cite a number</b>: ${it(`Secondo il sondaggio, il ${M.SURVEY.rows[2][1]}% usa il cellulare per cercare informazioni (Fonte 3).`)}</li>
      </ul>
      <p>The prompt itself says sources may be cited by title, author or number (${it("ad es. Fonte 1")}). Verbs that introduce a source: ${it("secondo, afferma, spiega, sottolinea, sostiene, mostra")}.</p>`,
    cam: { target: [ST.sources, 1.6, 0], az: 18, el: 22, dist: 34 }, lit: 'srcs', look: {}, scene: 'sources',
    fig: "每個資料來源都連到一項主張",
  },
  {
    kicker: '4.11 · organization', title: "組織作文", sub: "五個段落，一個立場",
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
    fig: "一段一段看這篇作文",
  },
  {
    kicker: '4.12 · cohesive devices', title: "連結想法", sub: "告訴讀者接下來是什麼的轉折語",
    body: `
      <p class="lede">Use a variety of cohesive devices (relative pronouns, pronoun referents, conjunctions, transitions) to connect ideas.</p>
      <p>The figure keeps one sentence, ${it(M.LINK.a)}, and changes the connector (red) after it. Each connector tells the reader what the next sentence (blue) will do:</p>
      ${table(M.LINK.pairs.map(p => [`${M.LINK.a} ${p.c} ${p.b}`, p.en, p.does]))}
      <p>A set to have ready:</p>
      ${table(M.CONNECTORS)}
      <p>Two notes. ${it("Sebbene")} and ${it('benché')} (although) always take the subjunctive: ${it("sebbene il cellulare distragga")}; ${it("anche se")} takes the indicative: ${it("anche se il cellulare distrae")}. And variety counts: the rubric’s top organization score names a ‘variety of cohesive devices’, so an essay that says ${it('inoltre')} five times reads as limited.</p>`,
    cam: { target: [ST.cohesion, 0.6, 0.4], az: 0, el: 40, dist: 44 }, lit: 'connector', look: {}, scene: 'cohesion',
    fig: "一個連接詞，四個方向",
  },
  {
    kicker: "考試 · 議論文", title: "作文如何評分", sub: "五列，十分",
    body: `
      <p class="lede">第一部分第 3 題：${M.ESSAY.minutes} 分鐘，占考試的 ${M.ESSAY.weight}，依五個列評分，共 ${M.ESSAY.points} 分。</p>
      ${table(M.ROWS.map(r => [`${r.row}: ${r.name}`, `0–${r.max}`, r.top]), ['row', 'points', "拿到最高分需要什麼"])}
      <p>圖中表格填入一篇範例文章的得分：${M.ESSAY.points} 分中得 ${M.SCORED.reduce((a, b) => a + b, 0)} 分。它提出了清楚的立場，用了三份資料來源並解釋了論點，但組織與語言掌控讓它丟了分。</p>
      <p>這個題型在考試當天如何進行：</p>
      <ul>
        <li>在音訊播放前有 ${M.ESSAY.countdown} 分鐘倒數，你要在這段時間閱讀題目和兩份印刷資料（CED 第 100 頁）。</li>
        <li>音訊資料會播放 ${M.ESSAY.plays} 次。第一次記下重點，第二次記下細節與數字。</li>
        <li>只要回答了題目，有保留的立場（${it('dipende…')}）仍然可以拿到立場分；用英文寫的文章則得不到分。</li>
        <li>B 列計算的是用來支持立場的資料來源，所以只是摘要的資料來源，幫助比你拿來論證的資料來源小。</li>
      </ul>
`,
    cam: { target: [ST.rubric - 1, 0, 0], az: 0, el: 56, dist: 28 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "評分標準，一列一列填滿",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  srcs: { text: "論證寫作的三份資料來源：播放兩次的音訊報導、一篇文章和一張圖表。B 列：用兩份得 1 分，三份都用得 2 分。", facts: s => [["連到一項主張", `${M.sourcesU(M.U(s, 'sources')).filter(v => v > 0.9).length} / 3`]] },
  position: { text: "立場：對題目的一個明確回答，由主張支撐（A 列，1 分）。", facts: () => [['here', M.POSITION]] },
  csentence: { text: "一個有生字的句子。它的鄰近詞就是線索：主題、文法、表示原因的詞。", facts: () => [["英文", M.CONTEXT.en]] },
  unknown: { text: "不認識的單字：irrigano，來自 irrigare，意思是澆水或灌溉。", facts: () => [["推測自", M.CONTEXT.cues.map(k => M.CONTEXT.words[k]).join(', ')]] },
  ...Object.fromEntries(M.PARTS.map((p, i) => [`p${i}`, { text: `${p.word}: ${p.en}.`, facts: () => [['parts', p.bits.join(' + ')], ['', p.why]] }])),
  cog: { text: "義大利語單字連到它們的英文相似字。真同源詞（藍色）意思相同；偽同源詞（紅色）則不同。", facts: () => M.COGNATES.map(c => [c.it, c.means]) },
  article: { text: "為 Atlas 撰寫的一篇文章；學校為假設。第 2 句就是圖表所測量的那一句。", facts: () => [["相連的句子", `${M.ARTICLE.link + 1}`]] },
  chart: { text: `一項調查（虛構）：${M.SURVEY.place}。可以複選。`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  link: { text: "關聯：文章中的「quasi otto su dieci」就是圖表的第一根長條。", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  speakers: { text: "一位電台主持人與一位工程師，為 Atlas 撰寫，用瑞士義大利語聲音錄製。", facts: () => [['turns', `${M.INTERVIEW.length}`]] },
  turns: { text: "訪談的輪流發言，依序排列：問題為藍色，回答為紙色。", facts: s => { const q = M.interviewU(M.U(s, 'interview')); return [[M.INTERVIEW[q.k][0] === 'A' ? 'question' : 'answer', M.INTERVIEW[q.k][1]]]; } },
  steps: { text: "依序排列的命令式指示。否定的 tu 命令式（紅色）是 non + 不定式。", facts: () => M.STEPS.map((s, k) => [`${k + 1}`, s.verb]) },
  cmd: { text: "命令式：tu 肯定式接近現在式；tu 否定式是 non + 不定式；Lei 使用現在虛擬式。", facts: s => { const k = M.turn(s, 'commands', 4).k; return [[M.CMD_ROWS[k], M.CMDS[k].join(', ')]]; } },
  triggers: { text: "觸發詞：建議、願望與判斷會使後面的子句用虛擬式；陳述事實則不會。", facts: s => { const t = M.TRIG[M.turn(s, 'subj', M.TRIG.length).k]; return [[t.it, t.subj ? 'congiuntivo' : 'indicativo']]; } },
  clause: { text: "觸發詞後面的子句。它的動詞改變語式；其餘不變。", facts: () => [['indicative', M.CLAUSE.ind], ['subjunctive', M.CLAUSE.subj]] },
  sesentence: { text: "被動 si：動詞與後面的名詞一致。", facts: s => { const p = M.seU(M.U(s, 'se')); return [['now', M.SE[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  paras: { text: "一篇文章分成五個段落：含立場的引言、附資料來源的三個主體段落，以及結論。", facts: () => M.PARAS.map(p => [p.name, p.it]) },
  connector: { text: "連接詞告訴讀者下一個句子要做什麼：補充、對比、總結、舉例。", facts: s => { const p = M.LINK.pairs[M.turn(s, 'cohesion', M.LINK.pairs.length).k]; return [[p.c, p.does]]; } },
  rubric: { text: `論證寫作的評分標準：A 到 E 列，${M.ESSAY.points} 分。`, facts: () => M.ROWS.map((r, i) => [`${r.row} ${r.name}`, `${M.SCORED[i]} of ${r.max}`]) },
};
