// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the French (examples, the article, the interview, the instructions, the essay)
// is written for Atlas, set inside lang="fr" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/zh-tw/js/speech.js';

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
    kicker: "第 4 章", title: "科學與科技", sub: "上下文中的字詞、相互連結的資料來源，以及文章寫作",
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
    fig: "三個資料來源，一個立場",
  },
  {
    kicker: '4.1 · words in context', title: "從上下文推測字義", sub: "從鄰近的字讀懂不認識的字",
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
    fig: "鄰近的字會告訴你這個字的意思",
  },
  {
    kicker: '4.2 · word formation', title: "把字拆開來看", sub: "字首、字根和字尾",
    body: `
      <p class="lede">科技法語由一些零件組成，學一次，到處都讀得懂。</p>
      <p>圖中拆開三個字，字首為紅色，字根為藍色：</p>
      ${table(M.PARTS.map(p => [p.bits.join(' + '), p.en, p.why]))}
      <p>在本單元的閱讀材料中，最常用到的部分：</p>
      ${table(M.AFFIX, ['part', 'means', "例如"])}
      <p>兩點說明。副詞字尾 ${fr('-ment')} 加在陰性形容詞上（${fr('lente')} → ${fr('lentement')}），但 ${fr('-ment')} 加在動詞詞幹上則構成名詞（${fr('développer')} → ${fr("le développement")}）。而像 ${fr('réutilisable')} 這種你從沒見過的字，可以拆成 ${fr('ré-')}（再次）+ ${fr('utilis-')}（使用）+ ${fr('-able')}：可重複使用的。再加上上一頁的上下文線索，大部分新字都藏不住意思。</p>`,
    cam: { target: [ST.parts, 0.5, 0.8], az: 0, el: 50, dist: 34 }, lit: 'p0', look: {}, scene: 'parts',
    fig: "字首、字根、字尾",
  },
  {
    kicker: '4.3 · cognates', title: "同源字與假朋友（faux amis）", sub: "英文相似字何時有幫助，何時會騙人",
    body: `
      <p class="lede">法語和英語共用數千個字，大多來自拉丁語，以及 1066 年後在英格蘭使用的法語。多數同源字很有幫助；${fr("faux amis")}（假朋友）則會誤導你。</p>
      <p>圖中每個法語字都連到它的英文相似字。真同源字變藍；假的變紅，並標出它真正的意思：</p>
      ${table(M.COGNATES.map(c => [c.fr, c.looks, c.means]), ["法國", "看起來像", 'means'])}
      <p>一再出現的假朋友（faux amis）：</p>
      ${table(M.FALSE)}
      <p>考試中，干擾選項常常就是假朋友：把 ${fr('actuellement')} 讀成「actually」的選項，而文章的意思其實是「目前」。當同源字讓句子變得奇怪時，試試另一個意思。</p>`,
    cam: { target: [ST.cognates, 2, 0], az: -6, el: 16, dist: 38 }, lit: 'cog', look: {}, scene: 'cognates',
    fig: "真假相似字",
  },
  {
    kicker: '4.4 · article and chart', title: "連結文章與圖表", sub: "同一個事實，用文字和用數字呈現",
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
    fig: "一個句子連到它的長條",
  },
  {
    kicker: '4.5 · the interview', title: "聆聽訪談", sub: "問與答的相互連結",
    body: `
      <p class="lede">Interview is a listening task type: a host asks, a guest answers, and the questions test whether you followed the thread from one answer to the next.</p>
      <p>An interview written for Atlas, in Belgian voices (the engineer and her network are hypothetical; the floods of July 2021 in the Vesdre valley are real):</p>
      ${listen(M.INTERVIEW, { lang: M.INTERVIEW_LANG, label: "聆聽訪談", kind: 'interview' })}
      <p>The turns rise in order in the figure: question (blue), answer, question, answer. Each answer connects to the one before it:</p>
      <ul>
        <li>The problem (people warned too late, ${fr("quand l’eau était déjà dans la rue")}) explains the invention.</li>
        <li>The invention (${fr("des capteurs qui mesurent le niveau de l’eau")}) answers the problem.</li>
        <li>The cost question leads to the solution for small towns: ${fr("les communes les partagent")}.</li>
      </ul>
      <p>Belgian French you will hear: ${fr('septante')} (70) and ${fr('nonante')} (90) where France says ${fr('soixante-dix')} and ${fr('quatre-vingt-dix')}, and ${fr("un GSM")} for a cell phone (${fr("un portable")} in France, ${fr("un cellulaire")} in Québec, ${fr("un natel")} in Switzerland). The exam draws its audio from across the French-speaking world.</p>
      <p>Questions to expect: ${fr("Pourquoi l’ingénieure a-t-elle créé ce réseau ?")} (cause), ${fr("Comment résout-elle le problème du coût ?")} (connection), and one that goes beyond: ${fr("Quelle question serait appropriée pour continuer l’interview ?")}</p>`,
    cam: { target: [ST.interview, 1.8, 0], az: -6, el: 14, dist: 24 }, lit: 'turns', look: {}, scene: 'interview',
    fig: "問題、回答、問題、回答",
  },
  {
    kicker: '4.6 · instructional guidance', title: "指示與建議", sub: "聽懂步驟，也能說出步驟",
    body: `
      <p class="lede">Instructional Guidance is a listening task type: a recording that tells you how to do something. The exam asks you to give advice and information the same way.</p>
      <p>A recording written for Atlas, in a Québec voice:</p>
      ${listen(M.STEPS.map(s => ['A', s.fr]), { lang: M.STEPS_LANG, label: "聆聽操作指示", kind: 'announcement' })}
      <p>The figure deals the steps out in order; the one negative command is red:</p>
      ${passage(M.STEPS.map(s => s.fr))}
      <p>Instructions are almost all commands (the next page), and order matters: questions ask ${fr("Que faut-il faire en premier ?")} or ${fr("Qu’est-ce que l’enregistrement conseille de NE PAS faire ?")} Listen for sequence words: ${fr('d’abord')}, ${fr('ensuite')}, ${fr('puis')}, ${fr('enfin')}, ${fr("avant de")}, ${fr("dès que")} (as soon as).</p>
      <p>To give advice yourself, soften the command: ${fr("Je te conseille de…")}, ${fr("Il vaut mieux que…")} (+ subjunctive), ${fr("Tu devrais…")} (you should), ${fr("Si j’étais toi, …")}.</p>`,
    cam: { target: [ST.steps, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'steps', look: {}, scene: 'steps',
    fig: "五個步驟，依序進行",
  },
  {
    kicker: '4.7 · the imperative', title: "命令式", sub: "tu、nous 和 vous，肯定與否定",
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
    fig: "四列命令句",
  },
  {
    kicker: '4.8 · the subjunctive', title: "il faut que 之後的虛擬式", sub: "一個觸發詞翻轉整個子句",
    body: `
      <p class="lede">有些動詞和表達方式像開關：它們後面的子句，動詞要改成虛擬式。</p>
      <p>圖中有四根桿子。三根被扳下，子句的動詞從 ${fr(M.CLAUSE.ind)} 變成 ${fr(M.CLAUSE.subj)}（紅色）；第四根維持關閉，動詞維持直陳式（藍色）：</p>
      ${table(M.TRIG.map(t => [`${t.fr} ${t.subj ? M.CLAUSE.subj : M.CLAUSE.ind} ${M.CLAUSE.rest}`, t.en, t.why]))}
      <ul>
        <li>本單元的<b>觸發詞</b>：必要性（${fr("il faut que, il est nécessaire que")}）、建議與請求（${fr("recommander, conseiller, demander que")}）、願望（${fr("vouloir, souhaiter, préférer que")}）和判斷（${fr("il est important, il vaut mieux que")}）。</li>
        <li><b>兩個主詞。</b>只有子句有新的主詞時，開關才會作用：${fr("Je veux que tu éteignes ton portable")}，但 ${fr("Je veux éteindre mon portable")}。</li>
        <li><b>事實維持直陳式</b>：${fr("il est vrai que")}、${fr("je sais que")}。${fr("espérer que")} 也是如此：${fr("J’espère que tu viens")}，對懂西班牙語的人是個陷阱。</li>
      </ul>
      <p>構成方式：取現在式的 ${fr('ils')} 形式，去掉 <i>-ent</i>，再加上 ${fr("-e, -es, -e, -ions, -iez, -ent")}。桿子旁的表格以 ${fr('éteindre')} 示範，一次一個人稱：詞幹 ${fr('éteign-')} 出現在每個人稱中，而 -er 動詞只有 ${fr('nous')} 和 ${fr('vous')} 聽起來不同（${fr("que nous parlions")}）。</p>
      ${table(M.SUBJ_FORMS, ['infinitive', "ils，現在式", 'subjunctive'])}
      <p>要背熟的七個不規則動詞：${M.SUBJ_IRREG.map(([a, b]) => `${fr(a)} → ${fr(b)}`).join(', ')}。</p>`,
    cam: { target: [ST.subj + 4, 0.6, -0.2], az: 0, el: 40, dist: 70 }, lit: 'triggers', look: {}, scene: 'subj',
    fig: "扳下開關，改變語式",
  },
  {
    kicker: '4.9 · on and the passive', title: "on 與代動詞被動式", sub: "沒有特定的人",
    body: `
      <p class="lede">科學與技術性的法語常常省略動作的執行者。${fr("On")} 和代動詞被動式就是做到這點的方式。</p>
      <p>用 ${fr('se')} 時，動詞要與它後面的名詞一致。圖中名詞（藍色）變成複數，動詞（紅色）跟著變：${M.SE.map(g => `${fr(g.words.join(' '))} (${g.en})`).join('; ')}。</p>
      ${table(M.SE_MORE)}
      <ul>
        <li><b>${fr("On")}</b> + 第三人稱單數：泛指一般人、某個人，或（口語中）我們：${fr("on dit que…")}（人們說……）、${fr("on a découvert…")}。</li>
        <li><b>代動詞被動式</b>：${fr('se')} + 動詞，表示事情通常怎麼做：${fr("ça ne se fait pas")}（那是不做的）、${fr("ce mot s’écrit avec deux l")}。</li>
        <li><b>用 être 的被動式</b> + 過去分詞，過去分詞要一致：${fr("Le radium a été découvert par Marie et Pierre Curie.")}</li>
      </ul>
      <p>閱讀提示：在文章中，${fr("on a découvert")}、${fr("on estime que")}、${fr("il a été démontré que")} 報導發現或相信了什麼，卻不點名是誰。問誰做了這件事的題目，答案可能不在文中，而正確的選項會這麼說。</p>`,
    cam: { target: [ST.se, 0.6, 0.4], az: 0, el: 42, dist: 32 }, lit: 'sesentence', look: {}, scene: 'se',
    fig: "動詞跟在名詞後面",
  },
  {
    kicker: '4.10 · integrating sources', title: "運用全部三個資料來源", sub: "為你的立場引用證據",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. On the essay it is Row B: two sources can earn 1 point, only all three earn 2.</p>
      <p>A practice prompt, with the exam’s stable wording: ${fr(`${M.ESSAY.stem} ${M.ESSAY.prompt}`)}</p>
      <p>Source 1, an audio report (Senegalese voices; written for Atlas):</p>
      ${listen(SOURCE1, { lang: 'fr-SN', label: "聽來源 1", kind: 'report', plays: M.ESSAY.plays })}
      <p>Source 2 is the article on the market in Thiès, and Source 3 the survey chart (both six pages back). In the figure each is tied to a claim (red ties).</p>
      <p>Three ways to bring a source in, and the citation each needs:</p>
      <ul>
        <li><b>Quote</b>: ${fr("La vendeuse affirme : « Le téléphone ne remplace pas la confiance, il l’accompagne » (Source 2).")}</li>
        <li><b>Paraphrase</b>: ${fr("Le reportage explique qu’une panne de réseau peut empêcher les commerçants de vendre (Source 1).")}</li>
        <li><b>Cite a number</b>: ${fr(`Selon l’enquête, ${pct(1)} % des clients paient encore en espèces (Source 3).`)}</li>
      </ul>
      <p>The CED allows citing by title, author or source number. Verbs that bring a source in: ${fr("selon, d’après, affirme, explique, souligne, montre")}. French quotation marks are ${fr('« … »')}, with spaces inside.</p>`,
    cam: { target: [ST.sources, 1.6, 0], az: 18, el: 22, dist: 34 }, lit: 'srcs', look: {}, scene: 'sources',
    fig: "每個資料來源都連到一項主張",
  },
  {
    kicker: '4.11 · organization', title: "組織作文", sub: "五個段落，一個立場",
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
    fig: "一段一段看這篇作文",
  },
  {
    kicker: '4.12 · cohesive devices', title: "連結想法", sub: "告訴讀者接下來是什麼的轉折語",
    body: `
      <p class="lede">Use a variety of cohesive devices (relative pronouns, pronoun referents, conjunctions, transitions) to connect ideas.</p>
      <p>The figure keeps one sentence, ${fr(M.LINK.a)}, and changes the connector (red) after it. Each connector tells the reader what the next sentence (blue) will do:</p>
      ${table(M.LINK.pairs.map(p => [`${M.LINK.a} ${p.c} ${p.b}`, p.en, p.does]))}
      <p>A set to have ready:</p>
      ${table(M.CONNECTORS)}
      <p>Three notes. ${fr("Bien que")} always takes the subjunctive: ${fr("bien que le réseau soit lent")}; ${fr("même si")} never does: ${fr("même si le réseau est lent")}. The relative pronoun ${fr('dont')} replaces ${fr('de')} + a noun and joins two sentences into one: ${fr("C’est une application dont tout le monde parle")}. And variety counts: the rubric’s top organization score ‘effectively uses a variety of cohesive devices’, so an essay that says ${fr('aussi')} five times reads as limited.</p>`,
    cam: { target: [ST.cohesion, 0.6, 0.4], az: 0, el: 40, dist: 48 }, lit: 'connector', look: {}, scene: 'cohesion',
    fig: "一個連接詞，四個方向",
  },
  {
    kicker: "考試 · 議論文", title: "作文如何評分", sub: "五列，十分",
    body: `
      <p class="lede">第一部分第 3 題：${M.ESSAY.minutes} 分鐘，占考試的 ${M.ESSAY.weight}，依五列評分，共 ${M.ESSAY.points} 分。</p>
      ${table(M.ROWS.map(r => [`${r.row}: ${r.name}`, `0–${r.max}`, r.top]), ['row', 'points', "拿到最高分需要什麼"])}
      <p>圖為一篇範例文章填滿評分表：${M.ESSAY.points} 分中得 ${M.SCORED.reduce((a, b) => a + b, 0)} 分。它有明確的立場、用了全部三個資料來源，也說明了它的主張，但組織和語言掌控讓它丟了一些分數。</p>
      <p>考試當天這項題型的進行方式：</p>
      <ul>
        <li>題目總是用同樣的方式開頭：${fr(M.ESSAY.stem)} 資料來源標示為 ${fr("Source 1 : audio")}、${fr("Source 2 : article")} 和 ${fr("Source 3 : infographie")}。</li>
        <li>音訊播放前，有 ${M.ESSAY.countdown} 分鐘的倒數計時，讓你閱讀題目和兩個印刷的資料來源。</li>
        <li>音訊資料來源播放 ${M.ESSAY.plays} 次。第一次記下重點，第二次記下細節和數字。</li>
        <li>CED 對 A 列的說明：有保留的立場（「視情況而定……」）只要回答了題目，仍然得分；用英文寫的文章得 0 分。</li>
        <li>C 列獎勵說明證據如何支持主張；只摘要各資料來源的文章，只能停在 1 分。</li>
      </ul>`,
    cam: { target: [ST.rubric - 1, 0, 0], az: 0, el: 56, dist: 28 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "評分標準，一列一列填滿",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  srcs: { text: "論證寫作的三個資料來源：一段聽兩次的音訊報導、一篇文章和一張資訊圖表。B 列：用兩個資料來源最多得 1 分，三個全用得 2 分。", facts: s => [["連到一項主張", `${M.sourcesU(M.U(s, 'sources')).filter(v => v > 0.9).length} / 3`]] },
  position: { text: "立場：對題目的一個明確回答，由主張支撐（A 列，1 分）。", facts: () => [['here', M.POSITION]] },
  csentence: { text: "一個含有一個不認識的字的句子。它鄰近的字就是線索：主題、文法、度量。", facts: () => [["英文", M.CONTEXT.en]] },
  unknown: { text: `不認識的字：la houle，${M.CONTEXT.gloss}。`, facts: () => [["推測自", M.CONTEXT.cues.map(k => M.CONTEXT.words[k]).join(', ')]] },
  ...Object.fromEntries(M.PARTS.map((p, i) => [`p${i}`, { text: `${p.word}: ${p.en}.`, facts: () => [['parts', p.bits.join(' + ')], ['', p.why]] }])),
  cog: { text: "法語字與其英文相似字相連。真同源字（藍色）意思相同；假朋友（faux amis，紅色）則不同。", facts: () => M.COGNATES.map(c => [c.fr, c.means]) },
  article: { text: "一篇為 Atlas 撰寫的文章；這位攤販是虛構的。第 2 句就是圖表所衡量的那一句。", facts: () => [["相連的句子", `${M.ARTICLE.link + 1}`]] },
  chart: { text: `一項調查（虛構）：${M.SURVEY.place}。可以複選。`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  link: { text: `連結：文章中的“plus de deux clients sur trois”就是圖表的第一個長條，${pct(M.CHART_KEY)}%。`, facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${pct(M.CHART_KEY)}%`]] },
  speakers: { text: "一位電台主持人與一位工程師，為 Atlas 撰寫，由比利時人的聲音錄製。", facts: () => [['turns', `${M.INTERVIEW.length}`]] },
  turns: { text: "訪談的輪流發言，依序排列：問題為藍色，回答為紙色。", facts: s => { const q = M.interviewU(M.U(s, 'interview')); return [[M.INTERVIEW[q.k][0] === 'A' ? 'question' : 'answer', M.INTERVIEW[q.k][1]]]; } },
  steps: { text: "以 tu 命令句寫成的指示，依序排列。否定命令句（紅色）用 ne … jamais 把同樣的形式包起來。", facts: () => M.STEPS.map((s, k) => [`${k + 1}`, s.verb]) },
  cmd: { text: "命令式：現在式的 tu、nous 和 vous 形式去掉代名詞；-er 動詞去掉 tu 形式的 s。", facts: s => { const k = M.turn(s, 'commands', 4).k; return [[M.CMD_ROWS[k], M.CMDS[k].join(', ')]]; } },
  triggers: { text: "觸發詞：必要性、建議和願望會讓下一個子句用虛擬式；陳述事實則不會。", facts: s => { const t = M.TRIG[M.turn(s, 'subj', M.TRIG.length).k]; return [[t.fr, t.subj ? 'subjunctive' : 'indicative']]; } },
  clause: { text: "觸發詞後面的子句。它的動詞改變語式；其餘不變。", facts: () => [['indicative', M.CLAUSE.ind], ['subjunctive', M.CLAUSE.subj]] },
  forms: { text: "Éteindre 的現在式直陳式與虛擬式。虛擬式的詞幹取自 ils 形式（éteign-）。", facts: s => { const k = M.turn(s, 'subj', 6).k; return [[M.PERSONS[k], `${M.IND[k]} · que … ${M.SUBJ[k]}`]]; } },
  sesentence: { text: "代動詞被動式：動詞與 se 前面的名詞一致。", facts: s => { const p = M.seU(M.U(s, 'se')); return [['now', M.SE[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  paras: { text: "一篇文章分成五個段落：含立場的引言、附資料來源的三個主體段落，以及結論。", facts: () => M.PARAS.map(p => [p.name, p.fr]) },
  connector: { text: "連接詞告訴讀者下一個句子要做什麼：補充、對比、總結、舉例。", facts: s => { const p = M.LINK.pairs[M.turn(s, 'cohesion', M.LINK.pairs.length).k]; return [[p.c, p.does]]; } },
  rubric: { text: `論證寫作的評分標準：A 到 E 列，${M.ESSAY.points} 分。`, facts: () => M.ROWS.map((r, i) => [`${r.row} ${r.name}`, `${M.SCORED[i]} of ${r.max}`]) },
};
