// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. Quotations are verbatim from public-domain texts fetched for this
// chapter (the URL is beside each); the school-start-time argument and its evidence are written for Atlas.
import * as M from './model.js';
import { ST } from './world.js';

// a passage set off, with its source
const q = (t, who) => `<blockquote>${t}<cite>${who}</cite></blockquote>`;
const N = M.EVIDENCE.length;
const evTable = `<table class="data"><tr><th>類型</th><th>針對主張 ‘${M.TOPIC}’</th></tr>${M.EVIDENCE.map(e => `<tr><td>${e.name}</td><td>${e.eg}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第2章", title: "論點與證據", sub: "論點、證據與限定",
    body: `
      <p class="lede">An argument is a structure. It stands only if every part rests on something.</p>
      <p>The figure builds one from the ground up. Pieces of <b>evidence</b> go down first, each kind its own shape. On them stand <b>claims</b>, the reasons the writer gives. On the claims rests the <b>thesis</b> (red), the one main position the whole argument exists to defend.</p>
      <p>The College Board puts the idea in one sentence: writers make claims about subjects, rely on evidence that supports the reasoning that justifies the claim, and often acknowledge or respond to other, possibly opposing, arguments. This chapter takes each part of that sentence in turn:</p>
      <ul>
        <li>what a claim is, the ${N} kinds of evidence the course names, and when evidence is enough;</li>
        <li>the thesis, and how it can preview an argument’s structure;</li>
        <li>qualifying a claim with modifiers, counterarguments and alternative perspectives.</li>
      </ul>
      <p>These skills carry real weight. On the multiple-choice section, claims-and-evidence questions are ${M.WEIGHT.read} (reading) and ${M.WEIGHT.write} (writing). In all three essays, Row A of the rubric is the thesis point, and Row B, worth ${M.RUBRIC.rowB} of the ${M.RUBRIC.total} points, scores your evidence and commentary.</p>`,
    cam: { target: [ST.arch, 2.6, 0], az: -14, el: 14, dist: 46 }, lit: 'thesis', look: {}, scene: 'arch',
    fig: "一個從地面建起的論證",
  },
  {
    kicker: "3.A · 主張", title: "論點與證據", sub: "需要辯護的立場，以及用什麼來辯護",
    body: `
      <p class="lede">主張（claim）是讀者有理由懷疑的立場。證據（evidence）則是讓這份懷疑消失的東西。</p>
      <p>作者透過一個或多個需要辯護的主張來傳達自己的立場，並以證據和/或推理來為這些主張辯護。有兩項檢驗，可以把主張和文章裡的其他內容區分開來：</p>
      <ul>
        <li><b>主張是可以爭論的。</b>‘The first bell rings at 7:25’ 是事實：查一下課表，事情就結束了。‘The first bell rings too early’ 是主張：有人可能不同意，所以它需要支持。</li>
        <li><b>主張需要辯護。</b>有效的主張會引起興趣並需要辯護，而不是只陳述一個不需要辯護或證成的、顯而易見的已知事實。</li>
      </ul>
      <p>在圖中，紅色的支柱是一個底下什麼也沒有的主張：一個搖晃的意見。接著兩塊證據滑進來，它就站穩了。</p>
      <p>作者的主張有大有小。論點（thesis）最大：是主要、涵蓋全篇的主張。它底下是支持性的主張，常常就是主體段落的主題句。單獨一個句子也可以帶有自己的小主張。閱讀題會要求你找出這三種大小的主張，並把它們和用來支持它們的證據區分開來。</p>
      <p>還有一個區別：<b>推理</b>（reasoning）是把證據連到主張的思考（‘because the body clock shifts later in the teenage years, an earlier bell cuts sleep’）。只有證據而沒有推理，只是一堆事實；只有推理而沒有證據，只是有著邏輯外形的意見。</p>`,
    cam: { target: [ST.pillar, 2.6, 0], az: -12, el: 12, dist: 30 }, lit: 'claim1', look: {}, scene: 'pillar',
    fig: "一個主張，以及它所立足的東西",
  },
  {
    kicker: "3.A · 證據的類型", title: "證據的類型", sub: "事實、軼事、統計數字、證詞 ……",
    body: `
      <p class="lede">課程列出了 ${N} 種證據。在圖中，每一種都是不同的形狀，並依序升起。</p>
      <p>Types of evidence may include facts, anecdotes, analogies, statistics, examples, details, illustrations, expert opinions, personal observations, personal experiences, testimonies, or experiments. 以下針對同一個主張 ‘${M.TOPIC}’，各舉一例（全部由 Atlas 撰寫；人物與數字都是假設的）：</p>
      ${evTable}
      <p>有幾組很容易混淆：</p>
      <ul>
        <li><b>軼事</b>（anecdote）是有事件先後順序的故事；<b>例子</b>（example）是一般論點的一個個案，不一定有故事。</li>
        <li><b>個人觀察</b>是作者看到別人身上發生的事；<b>個人經驗</b>是作者自己身上發生的事。</li>
        <li><b>證詞</b>（testimony）是證人的陳述；<b>專家意見</b>是來自專業訓練的判斷。統計頭痛就診次數的護理師是在作證；解釋原因的睡眠研究者則是在提出意見。</li>
        <li><b>類比</b>（analogy）單獨無法證明任何事。它以比較來解釋，而它的價值只取決於它所主張的相似程度。</li>
      </ul>
      <p>考試時，你會被要求說出一段文章用了哪一種證據，而更常被問到的是，它在那裡發揮了什麼作用。</p>`,
    cam: { target: [ST.kinds, 0.4, 0.6], az: -6, el: 46, dist: 44 }, lit: 'ev_statistic', look: {}, scene: 'kinds',
    fig: "十二種證據",
  },
  {
    kicker: "3.A · 證據所做的工作", title: "有目的的證據", sub: "用來說明、釐清、營造氣氛、舉例、聯想或擴充",
    body: `
      <p class="lede">作者挑選證據是為了完成一項工作。對每一則證據都問：它在這裡做什麼？</p>
      <p>作者有策略、有目的地運用證據，來<b>說明</b>（illustrate）、<b>釐清</b>（clarify）、<b>營造氣氛</b>（set a mood）、<b>舉例</b>（exemplify）、<b>聯想</b>（associate）或<b>擴充</b>（amplify）一個論點。經過策略性選擇的證據同時做到三件事：它強化論證的效度與推理，它連結受眾的情感與價值觀，而且它提高作者的可信度。</p>
      <p>Jacob Riis 在 1890 年主張紐約的廉價公寓正在害死住戶，他在幾個句子裡用了三種證據：</p>
      ${q("In this block between Bayard, Park, Mulberry, and Baxter Streets, “the Bend” proper, the late Tenement House Commission counted 155 deaths of children in a specimen year (1882). Their per centage of the total mortality in the block was 68.28, while for the whole city the proportion was only 46.20. The infant mortality in any city or place as compared with the whole number of deaths is justly considered a good barometer of its general sanitary condition.", "Jacob Riis, <i>How the Other Half Lives</i> (1890), ch. 5 (a footnote marker omitted)")}
      ${''}
      <ul>
        <li><b>統計數字</b>擴充：68.28 對 46.20，把 ‘many children die here’ 變成一個經過測量、可以比較的超額死亡。</li>
        <li>資料來源是一個政府委員會，建立了可信度：這些數字不是作者的猜測。</li>
        <li>第三個句子是推理，不是證據：它告訴讀者，為什麼兒童死亡率能衡量一個街區的健康狀況。</li>
      </ul>
      ${q("These figures speak for themselves, when it is shown that in the model tenement across the way at Nos. 48 and 50, where the same class of people live in greater swarms (161, according to the record), but under good management, and in decent quarters, the hearse called that year only twice, once for a baby.", "Riis, ch. 5")}
      <p>這個比較是精心挑選的：‘the same class of people’，更擁擠，卻住在更好的建築裡。它回應了想把責任怪到住戶身上的讀者，並把原因釘在住宅本身。靈車‘only twice’才來過，這個細節營造的氣氛，是光靠統計數字做不到的。</p>`,
    cam: { target: [ST.kinds + 1.7, 0.8, 0], az: 16, el: 26, dist: 26 }, lit: 'ev_expert', look: {}, scene: 'kinds',
    fig: "每一種證據的用途",
  },
  {
    kicker: "4.A · 充分的證據", title: "足夠，而且切題", sub: "相關、具體、充分",
    body: `
      <p class="lede">有效的論證包含充分的證據；當證據的數量與品質能對論證提供恰當的支持時，證據就是充分的。</p>
      <p>數量與品質都重要。三則薄弱的證據加起來，也比不上一則有力的證據。用四個問題檢驗每一則證據：</p>
      <ul>
        <li><b>相關</b>：它和這個主張有關，還是只和旁邊的某件事有關？在圖中，主張 2 是 ‘${M.SAG.claim}’ 它的其中一個方塊（紅色）是 ‘${M.SAG.weak}’ 也許是真的，但談的是錢，不是道路。謹慎的讀者會把它擱到一邊，就像圖中把它抽出來一樣，於是主張只剩下太少的支撐：它下垂，論點也隨之傾斜。</li>
        <li><b>具體</b>：它是否點出時間、地點、數字、人物？‘Many students are tired’ 是籠統的；‘in a survey of our ${M.SURVEY.n.toLocaleString('en-US')} students, ${Math.round(100 * M.SURVEY.under7)}% sleep under seven hours’ 是具體的。</li>
        <li><b>準確且可信</b>：它是真的嗎？它的來源是否處在能夠知道的位置？</li>
        <li><b>具代表性</b>：它是典型的，還是把一個醒目的個案打扮成一種模式？一次車禍是軼事，不是趨勢。</li>
      </ul>
      <p>作文的評分標準（評分項 B）用的是同一把尺。證據 ‘mostly general’ 時，${M.RUBRIC.rowB} 分中只得 ${M.RUBRIC.general} 分；要得 ${M.RUBRIC.specific} 分或 ${M.RUBRIC.rowB} 分，則需要 ‘specific evidence to support all claims in a line of reasoning’。</p>
      <p>接著一個相關而具體的方塊滑進來（藍色），主張 2 又站平了。</p>`,
    cam: { target: [ST.sag + 1, 2.6, 0], az: -18, el: 14, dist: 40 }, lit: 'weak', look: {}, scene: 'sag',
    fig: "把不相關的方塊抽出來",
  },
  {
    kicker: "3.B · 論點", title: "論點", sub: "主要、涵蓋全篇的主張",
    body: `
      <p class="lede">論點是作者試圖以有證據支持的推理來辯護或證明的、主要且涵蓋全篇的主張。</p>
      <p>每個論證都有論點，但不是每個論證都會用一句話把它說出來。作者的論點不一定是單一句子，也不一定是明確的陳述，可能需要仔細閱讀全文才能找出；當它被直接表達出來時，就稱為<b>論點陳述</b>（thesis statement）。</p>
      <p>Henry David Thoreau 的 ‘Civil Disobedience’（1849）以一句著名的格言開頭，但這句格言並不完全是他的論點：</p>
      ${q("I heartily accept the motto,—“That government is best which governs least;” and I should like to see it acted up to more rapidly and systematically. Carried out, it finally amounts to this, which also I believe—“That government is best which governs not at all;” and when men are prepared for it, that will be the kind of government which they will have.", "Henry David Thoreau, ‘Civil Disobedience’ (1849)")}
      ${''}
      <p>幾段之後，他把它收窄為他真正要主張的東西：</p>
      ${q("But, to speak practically and as a citizen, unlike those who call themselves no-government men, I ask for, not at once no government, but <i>at once</i> a better government.", "Thoreau")}
      <p>要找出論點，就問：這篇文章裡的其他一切，都是為了證明什麼而存在？論點常在引言裡，但也可能出現得很晚、分散在兩個句子裡，或只是隱含的。論點也不是主題（政府），不是題目（我們需要多少政府）；它是作者對這些的立場。</p>`,
    cam: { target: [ST.arch, 4.0, 0], az: 10, el: 8, dist: 38 }, lit: 'thesis', look: {}, scene: 'arch',
    fig: "論點立在它的主張上",
  },
  {
    kicker: "3.B · 預告結構", title: "帶有預告的論點", sub: "依序預告接下來的主張",
    body: `
      <p class="lede">論點陳述可以預告論證的推理脈絡：接下來的主張，以及它們的順序。</p>
      <p>在圖中，論點在任何主張出現之前，就先帶著三根幽靈般的支柱：這是承諾。接著主張依序升起，進入其中：首先、然後、最後。</p>
      <p>Mary Wollstonecraft 告訴讀者她的書將如何搭建：</p>
      ${q("This discussion naturally divides the subject. I shall first consider women in the grand light of human creatures, who, in common with men, are placed on this earth to unfold their faculties; and afterwards I shall more particularly point out their peculiar designation.", "Mary Wollstonecraft, <i>A Vindication of the Rights of Woman</i> (1792), Introduction")}
      ${''}
      <p>John Stuart Mill 在一章的開頭做了同樣的事，並且一口氣說出他的立場：</p>
      ${q("It is necessary to consider separately these two hypotheses, each of which has a distinct branch of the argument corresponding to it. We can never be sure that the opinion we are endeavouring to stifle is a false opinion; and if we were sure, stifling it would be an evil still.", "John Stuart Mill, <i>On Liberty</i> (1859), ch. 2")}
      ${''}
      <p>這兩個假設是：被壓下的意見可能是真的，以及即使它是假的，壓制它也有害。每一個都成為這一章的一個分支。</p>
      <p>預告是允許的，但不是必須的。CED 說得很明確：這並不是說論點陳述必須列出論證的各點、要分析的面向，或要使用的具體證據。只列出清單的論點（‘This essay will discuss X, Y and Z’）雖有預告，卻沒有表明立場，什麼分數也拿不到。</p>`,
    cam: { target: [ST.preview, 3.0, 0], az: -10, el: 12, dist: 42 }, lit: 'pthesis', look: {}, scene: 'preview',
    fig: "論點承諾它的主張",
  },
  {
    kicker: "4.B · 站得住腳的論點", title: "需要辯護的論點", sub: "不是事實，不是題目，也不是兩面並陳",
    body: `
      <p class="lede">每一篇作文中，評分項 A 都是 1 分：針對題目，提出站得住腳立場的論點。</p>
      <p>這張圖針對同一個題目 ‘${M.PROMPT}’ 試了四個候選論點。只有一個底下需要主張：</p>
      <ul>
        ${M.THESES.map(t => `<li>‘${t.text}’ <i>${t.kind}</i>.</li>`).join('')}
      </ul>
      <p>評分標準的評分規則點出了拿不到這分的幾種情況：論點只是重述題目；沒有表明立場，或立場含糊、必須靠推測；陳述的是顯而易見的事實，而不是需要辯護的主張；或只是說有利有弊。</p>
      <p>要寫出能拿到這分的論點：</p>
      <ul>
        <li><b>回答題目所問的問題</b>，用你自己的話，並選邊站。</li>
        <li><b>讓它可以爭論</b>：一位講理的讀者可能不同意。</li>
        <li>如果可以，<b>加上理由</b>（‘because …’）。論點可以建立一條推理脈絡，但不必這麼做也能拿到這分。</li>
        <li><b>把它放在讀者找得到的地方</b>。它可以在任何位置，如果句子靠得很近，也可以多於一句，但引言的結尾最保險。</li>
      </ul>
      <p>論點可以很複雜，卻不是騎牆：‘Later start times help most students, but only if bus routes are redrawn to match’ 表明了立場，並加以限定。</p>`,
    cam: { target: [ST.defend, 4.2, 0], az: -10, el: 12, dist: 44 }, lit: 'candidate', look: {}, scene: 'defend',
    fig: "只有一個需要撐住",
  },
  {
    kicker: "4.A · 主張、證據、評述", title: "主體段落", sub: "主張、證據，以及把它們接起來的評述",
    body: `
      <p class="lede">有效地運用證據，是以評述來建立證據與其所支持的主張之間的邏輯關係。</p>
      <p>主體段落有三個運作的部分，圖中把它們疊起來：主張在最上面，證據在下面，中間是<b>評述</b>（紅色）。沒有評述，主張就飄在證據上方，沒有依附。把兩者綁在一起的，就是評述。</p>
      <ol class="passage">
        <li><b>主張。</b> ${M.PARA.claim}</li>
        <li><b>證據。</b> ${M.PARA.evidence}（一個假設的學區）</li>
        <li><b>評述。</b> ${M.PARA.commentary}</li>
      </ol>
      <p>評述不是證據的摘要（‘This shows that crashes went down’）。它回答的是 <i>so what</i>：為什麼這則證據能證明這個主張、它排除了什麼、讀者現在應該相信什麼。一個好用的檢驗方法：把證據遮起來；如果剩下的句子仍然解釋了證據本身沒說的東西，那就是評述。</p>
      <p>評分項 B 直接評這一點。回答若 ‘summarizes the evidence but does not explain how the evidence supports the argument’，得 ${M.RUBRIC.general} 分；若 ‘consistently explains how the evidence supports a line of reasoning’，得 ${M.RUBRIC.rowB} 分。</p>
      <p>主體段落的大致比例：一個主張、一到兩則證據，而評述至少要和證據一樣多。</p>`,
    cam: { target: [ST.para, 2.4, 0], az: -14, el: 12, dist: 30 }, lit: 'commentary', look: {}, scene: 'para',
    fig: "評述把證據接到主張上",
  },
  {
    kicker: "4.A · 運用資料", title: "嵌入並註明出處的資料", sub: "引述、改寫、摘要；每一則都要註明出處",
    body: `
      <p class="lede">作者把資料中的內容與自己的論證相關聯，做法是在句法上，把來自一份或多份資料的引述、改寫或摘要的資訊，嵌入自己的想法之中。</p>
      <p>在圖中，三份假設的資料各送出一條線（紅色）進入論證，每條線都終止於一個引註。引入資料有三種方式：</p>
      <ul>
        <li><b>引述</b>（quotation）：資料的原話，放在你的句子裡：Crash records show that the change ‘coincided with a decline’ (Source A).</li>
        <li><b>改寫</b>（paraphrase）：把一段文字用你自己的話重述，長度和原文差不多。</li>
        <li><b>摘要</b>（summary）：資料的要點，短得多。</li>
      </ul>
      <p>無論用哪一種，作者引入資料時，都要以評述把它妥善整合進自己的推理脈絡，而且必須透過<b>註明出處</b>（attribution）、引註或參照，承認他人的文字、想法、圖像、文本和其他智慧財產。</p>
      <p>如何在資料之間取捨（綜合作文，第 5 章，會完整地說明）：</p>
      <ul>
        <li>有些資料比其他的更可靠、更可信。要問：是誰寫的、他們知道什麼、他們能從中得到什麼。</li>
        <li><b>立場</b>（position）和<b>觀點</b>（perspective）不同。兩份資料可以從不同觀點出發，卻持相同立場：交通安全研究員和駕駛校車的家長，都可以為了不同的理由而贊成延後上課時間。</li>
        <li>最有力的論證會認清自己材料的偏見與侷限，並加以說明。一份資料考慮其他立場的程度，反映出它有多偏頗。</li>
        <li><b>綜合</b>（synthesis）需要考慮、解釋並整合他人的論證到自己的論證中：選出最相關的資訊，把恰當而具體的資料內容，作為你論證的一部分結合起來，而不是把資料逐一巡禮一遍。</li>
      </ul>`,
    cam: { target: [ST.sources, 1.6, 0], az: -8, el: 22, dist: 42 }, lit: 'cite', look: {}, scene: 'sources',
    fig: "每份資料都已穿線並加上標籤",
  },
  {
    kicker: "3.C · 限定主張", title: "以修飾語限定", sub: "把主張修剪到證據承受得住的大小",
    body: `
      <p class="lede">由於論證通常是持續進行的論述的一部分，有效的論證常常避免以絕對的措辭來表達主張、推理與證據。</p>
      <p>對某個主題或議題的複雜性缺乏理解，可能導致<b>過度簡化</b>（oversimplification）或<b>概括</b>（generalization）。在圖中，主張 ‘${M.QUALIFY.absolute}’ 兩側都伸出了它的支撐範圍，過度延伸的部分（紅色）下垂。修飾語把它修剪到支柱撐得住的大小：‘${M.QUALIFY.qualified}’</p>
      <p>作者可以有策略地使用字詞、片語與子句作為<b>修飾語</b>（modifier），來限定或限縮論證的範圍：</p>
      <table class="data">
        <tr><th>字詞</th><td>${M.MODIFIERS.words.join(', ')}</td></tr>
        <tr><th>片語</th><td>${M.MODIFIERS.phrases.join('; ')}</td></tr>
        <tr><th>子句</th><td>${M.MODIFIERS.clauses.join('; ')}</td></tr>
      </table>
      <p>Thoreau 在 ‘Civil Disobedience’ 開頭沒幾行，就精準地做了限定：</p>
      ${q("Government is at best but an expedient; but most governments are usually, and all governments are sometimes, inexpedient.", "Thoreau, ‘Civil Disobedience’ (1849)")}
      ${''}
      <p>‘At best’、‘most … usually’、‘all … sometimes’：每個修飾語都精確地設定了主張的大小。‘All governments are inexpedient’ 很容易被駁倒；‘all governments are sometimes inexpedient’ 則很難否認。</p>
      <p>限定不等於削弱。經過限定的主張，是作者能完全辯護的主張；絕對的主張，則會招來一個就能推翻它的反例。過度限定（‘it might perhaps sometimes be possible’）則是相反的失敗：主張小到無關緊要。</p>`,
    cam: { target: [ST.qualify, 3.6, 0], az: -10, el: 10, dist: 42 }, lit: 'overreach', look: {}, scene: 'qualify',
    fig: "修剪到與支撐相合",
  },
  {
    kicker: "3.C · 反方論點", title: "反方論點、讓步、反駁", sub: "回應另一方",
    body: `
      <p class="lede">作者在駁倒、反駁或讓步於對立的論證與矛盾的證據時，會提高自己的可信度。</p>
      <p><b>反方論點</b>（counterargument）是一個對立的主張，或是不利於你的證據。在圖中，它從側面推擠（紅色）。作者可以用三種方式回應，CED 對每一種都有定義：</p>
      <ul>
        <li><b>讓步</b>（concede）：承認對立的立場或主張的全部或一部分是正確的，同意它在不同的情況下是正確的，或承認自己論證的侷限。圖中放棄了一塊。</li>
        <li><b>反駁</b>（rebut）：針對一個論證及其證據，提出對比的觀點，或提供另一種證據，主張對立主張的全部或一部分不成立。圖中撐住了。</li>
        <li><b>駁倒</b>（refute）：使用證據證明對立的立場或主張的全部或一部分不成立。反駁是回應；駁倒是證明。</li>
      </ul>
      <p>Thomas Paine 在 1776 年主張美國獨立，在兩段文字裡三種做法都用上了：</p>
      ${q("I have heard it asserted by some, that as America hath flourished under her former connexion with Great-Britain, that the same connexion is necessary towards her future happiness, and will always have the same effect. Nothing can be more fallacious than this kind of argument. We may as well assert that because a child has thrived upon milk, that it is never to have meat, or that the first twenty years of our lives is to become a precedent for the next twenty.", "Thomas Paine, <i>Common Sense</i> (1776)")}
      ${q("But she has protected us, say some. That she has engrossed us is true, and defended the continent at our expence as well as her own is admitted, and she would have defended Turkey from the same motive, viz. the sake of trade and dominion.", "Paine")}
      ${''}
      <p>‘I have heard it asserted by some’ 和 ‘say some’ 引入反方論點；‘Nothing can be more fallacious’ 與牛奶和肉的類比，反駁了第一個。‘Is true … is admitted’ 讓步於受到保護這個事實，而那個轉折（‘from the same motive’）則反駁了這個事實被拿來證明的東西：英國保護的是自己的貿易，而不是美洲。</p>
      <p>轉承可以用來引入反方論點：<i>some argue</i>、<i>critics claim</i>、<i>admittedly</i>、<i>granted</i>、<i>of course</i>、<i>it is true that</i>，接著是轉折：<i>but</i>、<i>yet</i>、<i>however</i>、<i>even so</i>。並不是所有論證都會明確處理反方論點。</p>`,
    cam: { target: [ST.counter - 2.5, 3.0, 0], az: -12, el: 12, dist: 46 }, lit: 'push', look: {}, scene: 'counter',
    fig: "一次推擠、讓出一塊、一次撐住",
  },
  {
    kicker: "4.C · 限定你自己的主張", title: "在你自己的寫作中讓步", sub: "先承認一點，再轉折",
    body: `
      <p class="lede">The exam asks you to qualify a claim using modifiers, counterarguments, or alternative perspectives. The most useful sentence shape for it is the concession followed by a turn.</p>
      <p>Dwight Eisenhower’s farewell address (1961) concedes and turns in two short sentences, about a defense industry he had helped build:</p>
      ${q("We recognize the imperative need for this development. Yet we must not fail to comprehend its grave implications.", "Dwight D. Eisenhower, Farewell Address, January 17, 1961")}
      ${q("In the councils of government, we must guard against the acquisition of unwarranted influence, whether sought or unsought, by the military-industrial complex.", "艾森豪")}
      ${''}
      <p>The concession (‘imperative need’) costs him nothing he needs: he never argued against having a defense industry. The turn (‘Yet’) carries his real claim. And the modifiers in the second sentence set its size: not all influence, but ‘unwarranted influence’; not only influence someone seeks, but ‘whether sought or unsought’.</p>
      <p>Three moves for your own essays:</p>
      <ul>
        <li><b>Concede, then turn</b>: <i>Although</i> early start times let students work afternoon jobs, <i>the</i> lost sleep costs more than the extra hours earn.</li>
        <li><b>Set conditions</b>: Later start times help most, <i>provided</i> bus routes are redrawn.</li>
        <li><b>Name a perspective</b>: <i>For a student who drives to school</i>, the change is a matter of safety, not comfort.</li>
      </ul>
      <p>In the figure the rebuttal (blue) braces the structure after the concession has been given up. A concession you cannot answer is not a concession; it is the other side’s win. Concede only what you can afford, and always turn.</p>`,
    cam: { target: [ST.counter - 4, 2.8, 0], az: 18, el: 10, dist: 36 }, lit: 'brace', look: {}, scene: 'counter',
    fig: "讓步你付得起的部分，然後撐住",
  },
  {
    kicker: "3.C · 其他觀點", title: "一場持續進行的對話", sub: "支持、補充或反駁的證據",
    body: `
      <p class="lede">有效地加入一場關於某個主題的持續對話，意味著要與已經被考慮過、爭論過的立場交手。</p>
      <p>Mill 主張，了解對方的立場，比此後大多數作者都做得更好：</p>
      ${q("He who knows only his own side of the case, knows little of that. His reasons may be good, and no one may have been able to refute them. But if he is equally unable to refute the reasons on the opposite side; if he does not so much as know what they are, he has no ground for preferring either opinion.", "John Stuart Mill, <i>On Liberty</i> (1859), ch. 2")}
      ${''}
      <p>證據與資料對作者的論點，不是<b>支持</b>（support）、<b>補充</b>（complement），就是<b>反駁</b>（contradict）。在圖中有三個新的方塊到來：</p>
      <ul>
        ${M.NEWEV.map(e => `<li><b>${e.name}</b>: ${e.text}.</li>`).join('')}
      </ul>
      <p>支持，為已經提出的主張增添份量；補充，增添一個新的理由；反駁，則落在論點中主張得太多的那一部分之下（紅色），使它下垂。考慮並運用新的證據，可能需要修訂論點陳述，以及/或更動推理脈絡。於是 ‘${M.REVISED.before}’ 變成 ‘${M.REVISED.after}’</p>
      <p><b>其他觀點</b>（alternative perspective）是看待這個議題的另一種方式（公車司機的、教練的、上夜班的家長的），而不只是相反的立場。點出一種觀點，並說明你的主張在哪裡仍然成立、哪裡不成立，是限定主張的一種方式，也是精煉度那一分（評分項 C）所獎勵的做法之一：‘identifying and exploring complexities or tensions’。</p>`,
    cam: { target: [ST.revise + 1.5, 3.0, 0], az: -14, el: 14, dist: 44 }, lit: 'rcontradict', look: {}, scene: 'revise',
    fig: "新證據，與修訂後的論點",
  },
  {
    kicker: "3.A · 閱讀題", title: "關於主張的閱讀題", sub: "主張、證據，以及它所發揮的作用",
    body: `
      <p class="lede">第一部分大約有一半是針對兩篇文章的閱讀題。關於主張與證據的題目，有幾種容易辨認的形式。</p>
      <ul>
        <li><b>找出主張</b>：‘Which of the following best states the writer’s claim in lines 12–18?’ 或 ‘the writer’s position on …’。選出陳述了文章所辯護立場的選項，而不是某個細節或主題。</li>
        <li><b>證據的作用</b>：‘The example in the third paragraph serves primarily to …’。答案要說出這則證據對主張做了什麼（說明、支持、反駁、限定），而不只是它說了什麼。</li>
        <li><b>證據的類型</b>：‘In lines 20–24 the writer relies chiefly on …’（軼事、統計數字、專家證詞、類比）。</li>
        <li><b>論點與它的預告</b>：‘Which of the following best describes the overarching thesis?’ 或 ‘The first paragraph prepares the reader for …’。</li>
        <li><b>限定</b>：‘The writer qualifies the claim in line 9 by …’，或 ‘the phrase “at best” serves to …’（限制、讓步、承認）。</li>
        <li><b>反方論點</b>：‘In lines 30–35 the writer addresses the objection that …’;‘the writer concedes that … but argues …’。</li>
      </ul>
      <p>有幫助的習慣：</p>
      <ul>
        <li>在看選項之前，先用自己的話說出這幾行在論證中做什麼。</li>
        <li>一個選項可能對文章而言是真的，卻仍然不是這一題的答案：它描述的是另一個段落，或是證據說了什麼，而不是它做了什麼。</li>
        <li>注意動詞和強度。‘Proves’、‘always’、‘rejects entirely’ 通常比文章更強；‘suggests’、‘acknowledges’、‘qualifies’ 往往符合謹慎的作者。</li>
      </ul>`,
    cam: { target: [ST.arch, 2.4, 0], az: 24, el: 22, dist: 44 }, lit: 'claims', look: {}, scene: 'arch',
    fig: "找出每個部分，以及它承載的東西",
  },
  {
    kicker: "4.A · 寫作題", title: "關於證據的寫作題", sub: "哪一則證據最能支持這個主張",
    body: `
      <p class="lede">寫作題會給你一篇學生的草稿，句子有編號，要你依作者的意圖修改。與主張和證據有關的題目是其中最常見的。</p>
      <ul>
        <li><b>最能支持</b>：‘The writer wants to add evidence to support the claim in sentence 4. Which of the following best accomplishes this goal?’ 答案要具體，而且與那個主張相關，而不是與文章的整體主題相關。</li>
        <li><b>最能確立立場</b>：‘Which version of sentence 3 best establishes the writer’s position on the main argument?’ 先讀完整份草稿：正確的版本，陳述的是草稿其餘部分所辯護的那個主張。</li>
        <li><b>展開一個讓步</b>或<b>引入一個反方論點</b>：答案要公平地陳述對方在同一個議題上的主張。</li>
        <li><b>限定一個主張</b>：答案用修飾語限縮其範圍，而且草稿的證據能證成這個修飾語。</li>
      </ul>
      <p>圖中，針對主張（紅色）‘${M.SAG.claim}’ 底下的缺口，提供了三個選項：</p>
      <ul>
        ${M.CHOICES.map(c => `<li><b>${c.name}</b>: ‘${c.text}’</li>`).join('')}
      </ul>
      <p>太籠統的方塊與主題有關，卻碰不到主張：疲倦不等於不安全。偏離主張的方塊談的是另一種好處。只有第三個談的是青少年駕駛與安全，而且夠具體，算得上數。</p>
      <p>陷阱一再重複：選項是真的但偏離主張；相關卻含糊；生動卻不具代表性；支持相反的立場；或只是用新的說法重複主張。</p>`,
    cam: { target: [ST.choose + 3, 2.8, 0], az: -12, el: 14, dist: 36 }, lit: 'fit', look: {}, scene: 'choose',
    fig: "哪一個方塊符合這個主張？",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const kind = s => M.EVIDENCE[M.turn(s, 'kinds', N).k];
const evPlate = e => ({ text: `${e.name}: ${e.def}.`, facts: () => [["常用來", e.use], ["例如", e.eg]] });
export const PLATES = {
  evidence: { text: "證據：主張所立足的東西。這裡每種類型各有自己的形狀；在這三個主張底下，有六種類型的六則證據。", facts: () => [["這裡的類型", M.ARCH.flat().map(k => M.EV[k].name.toLowerCase()).join(', ')]] },
  claims: { text: "主張：論點成立的理由，每一個都是需要自己辯護的立場。在作文中，常常就是主體段落的主題句。", facts: () => [['claims', `${M.ARCH.length}`], ["各自立在", "2 則證據"]] },
  thesis: { text: "論點：整個論證為了辯護而存在的、主要且涵蓋全篇的主張。它立在各個主張上，而不是直接立在證據上。", facts: s => [['now', M.archStep(M.U(s, 'arch')) || "正在降下"]] },
  claim1: { text: "主張：讀者可能懷疑的立場。沒有證據，它只是意見。", facts: s => [['now', M.pillarStep(M.U(s, 'pillar'))]] },
  support: { text: "它的證據：這裡是統計數字和一位專家的意見。證據和/或推理，是為主張辯護的東西。", facts: () => [['kinds', "統計數字、專家意見"]] },
  kinds: { text: `CED 列出的 ${N} 種證據，每個方塊一種。每一種依序升起。`, facts: s => [['now', kind(s).name], ['', kind(s).def]] },
  ...Object.fromEntries(M.EVIDENCE.map(e => [`ev_${e.key}`, evPlate(e)])),
  held: { text: "相關的證據：它與所立足的主張有關。", facts: () => [['claim', M.SAG.claim]] },
  weak: { text: "不相關的證據：也許是真的，但談的是這個主張以外的事。把它拿走，主張所需要的東西絲毫不變，也顯示出真正撐住主張的是什麼。", facts: () => [["它說的是", M.SAG.weak], ["主張談的是", "道路安全，而不是金錢"]] },
  strong: { text: "相關而具體的證據：談的是這個主張，並帶有時間、地點或數字。這正是主張從頭到尾需要的。", facts: () => [['sufficient', "數量與品質並重"]] },
  sagclaim: { text: "論點的一部分底下有兩個主張。主張的水平只取決於它最弱的支撐，論點也隨之傾斜。", facts: s => [['now', M.sagStep(M.U(s, 'sag'))]] },
  pthesis: { text: "帶有預告的論點：它的幽靈支柱，就是它承諾的主張，依它點出的順序排列。", facts: () => [['order', M.PREVIEW.join(', ')], ['required?', "不：論點可以預告，但不是必須"]] },
  ppillars: { text: "各個主張，各自升進論點所承諾的位置。推理脈絡就跟著這份預告走。", facts: s => [["就定位", `${M.previewU(M.U(s, 'preview')).filter(v => v > 0.9).length} of ${M.PREVIEW.length}`]] },
  prompt: { text: "題目。論點必須回應它，而且要有自己的立場，而不是重述它。", facts: () => [['prompt', M.PROMPT]] },
  dpillars: { text: "主張與證據：只有站得住腳的論點才需要它們。事實本來就已經立在地面上。", facts: () => [["需要它的是", "有人可以爭論的立場"]] },
  candidate: { text: "一個候選論點，以評分項 A 來檢驗。", facts: s => { const t = M.THESES[M.turn(s, 'defend', M.THESES.length).k]; return [['thesis', t.text], ['verdict', t.kind]]; } },
  pclaim: { text: "主張：主題句，這個段落要證明的立場。", facts: () => [['', M.PARA.claim]] },
  pevidence: { text: "證據：具體而相關的支持（這裡是一個假設學區的車禍紀錄）。", facts: () => [['', M.PARA.evidence]] },
  commentary: { text: "評述：作者對證據如何、為何能證明主張所作的解釋。沒有它，主張就飄著。", facts: () => [['', M.PARA.commentary]] },
  essay: { text: "你的論證：資料是用在其中，而不是取代它。", facts: () => [["已引用的資料", `${M.SOURCES.length}`]] },
  ...Object.fromEntries(M.SOURCES.map(sr => [`src${sr.key}`, { text: `${sr.name}：${sr.what}（假設的）。`, facts: () => [["引入的方式", sr.mode], ['perspective', sr.perspective]] }])),
  cite: { text: "引註：每一則引述、改寫或摘要，都註明它的出處。在綜合作文中，用 (Source A) 或資料的說明。", facts: s => [['cited', `${Math.min(3, Math.floor(M.srcU(M.U(s, 'sources')).n + 0.05))} of ${M.SOURCES.length}`]] },
  gap: { text: "一個缺了一項支持的主張，朝缺口傾斜。", facts: () => [['claim', M.SAG.claim]] },
  ...Object.fromEntries(M.CHOICES.map(c => [c.key, { text: `${c.name}: ‘${c.text}’`, facts: () => [["合適嗎？", c.key === 'fit' ? "是：切合主張，而且具體" : c.key === 'general' ? "否：只與主題有關，太含糊，碰不到主張" : "否：談的是另一種好處"]] }])),
  qpillars: { text: "支持：兩個主張與它們的證據。主張可以寬到這個程度，但不能更寬。", facts: () => [['evidence', "4 則"]] },
  qslab: { text: "經過限定的主張，由修飾語修剪到證據撐得住的大小。", facts: () => [['qualified', M.QUALIFY.qualified]] },
  overreach: { text: "過度延伸：絕對的主張伸出了它的支撐範圍。一個反例就能讓它倒下。", facts: () => [['absolute', M.QUALIFY.absolute], ["用來修剪的是", M.MODIFIERS.words.slice(0, 5).join(', ')]] },
  cstruct: { text: "一個論證：論點底下的兩個主張。", facts: s => [['now', M.counterStep(M.U(s, 'counter'))]] },
  push: { text: "反方論點：一個對立的主張，或矛盾的證據，向論點施壓。", facts: () => [["引入的方式", "some argue, critics claim, it is said"]] },
  concede: { text: "讓步：承認對方的一部分是正確的，或在其他情況下是正確的，或承認自己論證的一項侷限。", facts: () => [['signals', "admittedly, granted, it is true that"]] },
  brace: { text: "反駁：一種對比的觀點或另一種證據，顯示對立的主張或其中一部分不成立。若有證據加以證明，就是駁倒。", facts: () => [['signals', "but, yet, however, even so"]] },
  rthesis: { text: "新證據出現前與出現後的論點。", facts: s => { const p = M.reviseU(M.U(s, 'revise')); return [['now', p.fix > 0.5 && p.back < 0.5 ? M.REVISED.after : M.REVISED.before]]; } },
  rcut: { text: "論點主張得太多的地方：“every” high school。矛盾的證據顯示它在哪裡不成立。", facts: () => [['before', M.REVISED.before], ['after', M.REVISED.after]] },
  ...Object.fromEntries(M.NEWEV.map(e => [`r${e.key}`, { text: `新證據${e.name.toLowerCase()}論點。`, facts: () => [['', e.text]] }])),
};
