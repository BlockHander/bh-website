// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every passage is quoted verbatim from a public-domain text fetched for this chapter (URL beside it);
// sentences without a source were written for Atlas and the page says so. Figure words and weights come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

// a passage, set off, with its source on the line below
const q = (t, who) => `<blockquote>${t}<span class="who">${who}</span></blockquote>`;
const E = M.EXAM, J = M.JOINTS, C = M.COMPARE;
const PAINE = "Thomas Paine, <i>The American Crisis</i>, No. I, December 1776";   // https://www.gutenberg.org/cache/epub/3741/pg3741.txt
const DOUG = "Frederick Douglass, <i>Narrative of the Life of Frederick Douglass</i>, 1845, chapter VI";   // https://www.gutenberg.org/cache/epub/23/pg23.txt
const FDR33 = "富蘭克林·D·羅斯福，第一次就職演說，1933 年 3 月 4 日";   // https://www.presidency.ucsb.edu/documents/inaugural-address-8
const FDR41 = "Franklin D. Roosevelt, 對國會的演說, December 8, 1941";   // https://www.presidency.ucsb.edu/documents/address-congress-requesting-declaration-war-with-japan
const JFK = "約翰·F·甘迺迪，就職演說，1961 年 1 月 20 日";   // https://www.presidency.ucsb.edu/documents/inaugural-address-2
const EMER = "Ralph Waldo Emerson, “Self-Reliance,” 1841";   // https://www.gutenberg.org/cache/epub/2944/pg2944.txt
const WALDEN = "Henry David Thoreau, <i>Walden</i>, 1854";   // https://www.gutenberg.org/cache/epub/205/pg205.txt
const SWIFT = "Jonathan Swift, <i>A Modest Proposal</i>, 1729";   // https://www.gutenberg.org/cache/epub/1080/pg1080.txt
const scaleTable = `<table class="data"><tr><th>字詞</th><th>隱含義</th></tr>${M.SCALE.map(s => `<tr><td>${s.w}</td><td>${M.feel(s.c)}</td></tr>`).join('')}</table>`;
const jointTable = `<table class="data"><tr><th>標點</th><th>它對兩個部分的關係說了什麼</th></tr>${J.map(j => `<tr><td>${j.mark} (${j.sign.trim()})</td><td>${j.job}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第 4 章", title: 'Style', sub: "用字、比喻、句法與標點",
    body: `
      <p class="lede">Two writers can make the same claim and sound nothing alike. The difference is <b>style</b>: the mix of word choice, syntax and conventions a writer uses.</p>
      <p>The figure runs one sentence, written for Atlas, through all three. A single word changes, “approved” to “forced through”, and the council goes from doing its job to bullying. The dependent clause moves from the front to the back. The comma marks where the opening clause ends, and goes when the clause moves.</p>
      <p>The course frames every one of these as a choice. Its enduring understanding for style: the rhetorical situation informs the strategic stylistic choices that writers make. A writer picks a word, a comparison or a sentence shape because of the audience, the purpose and the moment. Your job, reading, is to explain the choice by its effect on that audience; writing, it is to make choices that serve your own purpose.</p>
      <p>This chapter covers the four style skills in order: word choice and comparisons, clauses and how they combine, and grammar and punctuation.</p>
      <p>On the exam, style is two of the eight skill categories in the multiple-choice section: ${E.stlRead} of it reading style, ${E.stlWrite} writing style. In the essays, analysis of style is part of row B, and row C (sophistication) can be earned by “employing a style that is consistently vivid and persuasive.”</p>`,
    cam: { target: [ST.row, 1.4, 0], az: -8, el: 18, dist: 46 }, lit: 'word', look: {}, scene: 'row',
    fig: "一個句子,三種選擇",
  },
  {
    kicker: "7.A · 字面義與隱含義", title: "用字(diction):一個字的意思,以及它暗示的東西", sub: "字面義、隱含義,以及讀者對作者的觀感",
    body: `
      <p class="lede">字詞同時具有<b>字面義</b>(denotation),即字典上的意思,以及<b>隱含義</b>(connotation),即伴隨而來的感受與聯想。</p>
      <p>圖中把五個字面義相同的字(${M.DENOTE})放在一個刻度上。說某人 thrifty 是稱讚他;說他 stingy 則是指責他有同樣的習慣。一個字落在刻度的哪裡是讀者的判斷,但順序是毫無疑問的:</p>
      ${scaleTable}
      <p><b>用字</b>(diction)就是作者的字詞選擇。Paine 在華盛頓的軍隊撤退穿越紐澤西時寫下第一篇 <i>Crisis</i> 文章,開頭就用了兩個有名的片語:</p>
      ${q("THESE are the times that try men’s souls. The summer soldier and the sunshine patriot will, in this crisis, shrink from the service of their country; but he that stands it now, deserves the love and thanks of man and woman.", PAINE)}
      <p>summer soldier 就字面義而言,是夏天服役的人。真正起作用的是隱含義:只在輕鬆時才服役的人。“Sunshine patriot” 對愛國心說的是同樣的事,而 “shrink” 讓撤退顯得渺小又怯懦。</p>
      <p>修改的過程最能顯示用字。國家檔案館保存著 Roosevelt 戰爭咨文的打字稿:第一句原本是 “a date which will live in world history.” 他親手改了它。他實際發表的演說是:</p>
      ${q("Yesterday, December 7, 1941—a date which will live in infamy—the United States of America was suddenly and deliberately attacked by naval and air forces of the Empire of Japan.", FDR41)}
      <p>兩個版本的字面義都是這個日期會被記住。只有 “infamy” 表示它會因恥辱而被記住,並把恥辱歸給日本。</p>
`,
    cam: { target: [ST.scale, 1.2, 0], az: -6, el: 18, dist: 50 }, lit: 'pointer', look: {}, scene: 'scale',
    fig: "一個意思,五種感受",
  },
  {
    kicker: "7.A · 描述性與精確的字詞", title: "描述性與精確的字詞", sub: "表明立場的修飾語;只留下一種解讀的字詞",
    body: `
      <p class="lede">描述性的字詞,例如形容詞與副詞,同時做兩件事:限定或修飾所描述的對象,並傳達作者對它的觀點。</p>
      <p>Roosevelt 本可以只說珍珠港遭到攻擊。他說它是 “suddenly and deliberately” 遭到攻擊。“Suddenly” 是描述;“deliberately” 是指控。在同一場演說後面,他請國會宣戰,理由是 “since the unprovoked and dastardly attack by Japan.” 在國會投票之前,兩個形容詞就決定了這個事件的是非。</p>
      <p><b>精確的</b>字詞選擇能減少混淆,也可能幫助受眾察覺作者的觀點。含糊的字讓讀者在幾種意思中自己選;精確的字則替他們選好。圖中在一個為 Atlas 寫的句子裡試用三個動詞:“The school ___ phones in class.”</p>
      <ul>${M.PRECISE.verbs.map(v => `<li>“${v.w}”: ${v.n.length === 1 ? "一種解讀" : `${v.n.length} readings`} (${v.n.map(i => M.PRECISE.readings[i]).join('; ')})</li>`).join('')}</ul>
      <p>一位就這項規定提出論證的作者,需要讓讀者知道是哪一種規定。“Changed” 把它藏起來;“banned” 把它說明白,也說明了作者站在哪一邊。</p>
      <p>分析用字時,要引用那個字,說明它在字面義之外暗示了什麼,並說明這對論證有什麼作用:“deliberately” 把一次攻擊變成一樁罪行,使戰爭成為一種回應,而不是一種選擇。</p>
`,
    cam: { target: [ST.precise - 0.3, 2.6, 0], az: -8, el: 16, dist: 58 }, lit: 'verb', look: {}, scene: 'precise',
    fig: "一個含糊的動詞,一個精確的動詞",
  },
  {
    kicker: "7.A · 語氣", title: "語氣:作者的態度", sub: "從用字及其隱含義解讀",
    body: `
      <p class="lede">作者的<b>語氣</b>(tone)是作者對一個主題的態度或感受,透過字詞選擇和寫作風格傳達。</p>
      <p>讀者從字詞選擇推斷語氣,尤其是從字詞的正面、負面或其他隱含義。Roosevelt 在 1933 年 3 月上任,當時全國的銀行都在倒閉:</p>
      ${q(M.FDR33, FDR33)}
      <p>圖中在天平上秤量它的九個字詞與片語:${M.TONE_POS} 個帶有正面隱含義(truth、boldness、endurance、revival),${M.TONE_NEG} 個帶有負面隱含義(shrinking、terror、paralysis)。天平傾向有自信的一側。這就是語氣:坦率而堅決。他點出恐懼,然後以 “nameless, unreasoning, unjustified” 把它打發掉。</p>
      <p>要像考試那樣,用精確的詞來稱呼語氣。不要說 “positive”,而要說 <i>resolute</i>、<i>reverent</i>、<i>admiring</i>、<i>urgent</i>;不要說 “negative”,而要說 <i>indignant</i>、<i>contemptuous</i>、<i>sardonic</i>、<i>grave</i>、<i>wry</i>。還要說明針對什麼:Roosevelt 對國家有信心,對恐懼則很不屑。</p>
      <p>圖中的重量是讀者的判斷,不是測量值。讓語氣主張站得住腳的是證據:所引用的字詞,以及它們暗示了什麼。</p>
`,
    cam: { target: [ST.tone, 5.0, 0], az: -6, el: 10, dist: 56 }, lit: 'positive', look: {}, scene: 'tone',
    fig: "秤量成語氣的字詞",
  },
  {
    kicker: "7.A · 語氣的轉變", title: "語氣的轉變與反諷", sub: "態度轉向的時候,以及說出相反意思的時候",
    body: `
      <p class="lede">作者的語氣在文本的某一部分到另一部分之間發生轉變,可能意味著作者對某個主題的觀點有所限定、精煉或重新考慮。</p>
      <p>Douglass 描寫他在巴爾的摩的新女主人 Sophia Auld,以他初識她時的樣子(省略了部分句子):</p>
      ${q(`${M.SHIFT.slice(0, M.HINGE).map(s => s.t).join(' … ')}<br><br>${M.SHIFT.slice(M.HINGE).map(s => s.t).join(' ')}`, DOUG)}
      <p>圖中把語氣畫成七個句子上方的一條線。它一開始溫暖,然後在轉折點 “But, alas!” 處轉向並下墜。這個轉變就是論證:奴隸制腐蝕了她。同樣的臉、聲音和眼睛在最後一句再度出現,每一樣都變了(“that cheerful eye … that voice … that angelic face”),讀者因此看見變化發生在同一個人身上。</p>
      <p>要留意 <i>but</i>、<i>yet</i>、<i>still</i>、<i>however</i> 這類字詞、新的段落,以及用字的語域改變之處,那裡常有轉變。</p>
      <p><b>反諷</b>(irony):作者可以透過風格上的選擇,顯示複雜或反諷的觀點。反諷可能來自論證與讀者的期待或價值觀之間的差異。Swift 以一位冷靜、熱心公益的規劃者的口吻,提議愛爾蘭的窮人把孩子賣來當食物:</p>
      ${q("I shall now therefore humbly propose my own thoughts, which I hope will not be liable to the least objection.", SWIFT)}
      <p>“Humbly” 和 “not … the least objection” 是一位通情達理的人的用字。但這項提議是駭人的。客氣的語氣與恐怖內容之間的落差就是攻擊:攻擊的是一個早已把窮人當成商品的社會。</p>
`,
    cam: { target: [ST.shift - 0.8, 2.2, 0], az: -6, el: 14, dist: 58 }, lit: 'hinge', look: {}, scene: 'shift',
    fig: "語氣在 “But, alas!” 處轉向",
  },
  {
    kicker: "7.A · 比喻", title: "比喻:明喻、隱喻、類比", sub: "把受眾熟悉的事物帶向他們不熟悉的事物",
    body: `
      <p class="lede">比喻把作者的主題放在受眾已經熟悉的事物旁邊,使受眾對熟悉事物的感受轉移過來。</p>
      <ul>
        <li><b>明喻</b>(simile)${C[0].how}:“${C[0].text}”(${C[0].who})。圖中從地獄到暴政架了一塊木板,被帶過去的特質,就是 Paine 要讀者對這場戰爭產生的感受:這是對抗邪惡的戰鬥,而且會很漫長。</li>
        <li><b>隱喻</b>(metaphor)${C[1].how}:“${C[1].text}, in which the members agree, for the better securing of his bread to each shareholder, to surrender the liberty and culture of the eater”(${C[1].who})。社會不再是一個共同體,而成了一家拿你的自由去換你的午餐的公司。</li>
        <li><b>類比</b>(analogy)${C[2].how}:“${C[2].text} …”(${C[2].who})。圖中把兩者拆解成同樣的模式:由不肯靜止的小部分組成。</li>
      </ul>
      <p>課程也把軼事列為比喻之一:一則代表更大情況的短故事。</p>
      <p>有效的比喻必須為受眾所共有並理解,才能推進作者的目的。1854 年 Thoreau 的讀者認識德意志邦聯,那是一個由數十個邦組成、邊界不斷變動的鬆散聯盟;現在的多數讀者得去查資料,類比也就失去力量。1933 年的 Roosevelt 可以對一群知道耶穌把他們趕出聖殿這則福音故事的聽眾說 “the money changers have fled from their high seats in the temple of our civilization”。</p>
      <p>分析一個比喻時:說出這兩樣事物,說出被帶過去的特質,並說明這個特質為什麼對那群受眾有助於達成目的。</p>
`,
    cam: { target: [ST.compare, 2.6, 0], az: -8, el: 14, dist: 54 }, lit: 'bridge', look: {}, scene: 'compare',
    fig: "什麼跨過了橋",
  },
  {
    kicker: "7.A · 句法", title: "句法:長度、模式與順序", sub: "平行結構、重複、對偶、短句、問句",
    body: `
      <p class="lede"><b>句法</b>(syntax)是把字詞編排成片語、子句和句子。和用字一樣,它也承載語氣。</p>
      <ul>
        <li><b>平行結構</b>讓分量相等的想法有相同的文法形式。Kennedy:“we shall pay any price, bear any burden, meet any hardship, support any friend, oppose any foe to assure the survival and the success of liberty”(${JFK})。圖中五個片語是同一形狀的五列。這個模式使承諾聽起來是全面的,而重複出現的 “any” 使它沒有上限。</li>
        <li>在連續句子的開頭<b>重複</b>(首語重複,anaphora)會累積壓力。珍珠港事件的隔天,Roosevelt 說:“Last night Japanese forces attacked Hong Kong. Last night Japanese forces attacked Guam. Last night Japanese forces attacked the Philippine Islands.” 每個句子是一次新的攻擊;重複使它們成為同一場戰役。</li>
        <li><b>對偶</b>(antithesis)把對立的想法放在平行的形式中。Douglass:“What he most dreaded, that I most desired. What he most loved, that I most hated.” <b>交錯配列</b>(chiasmus)在第二次反轉順序:“ask not what your country can do for you—ask what you can do for your country.” 圖中把對應的字交叉起來。</li>
        <li><b>句子長度</b>。在長句之後,一個短句的衝擊很大。Roosevelt:“Hostilities exist.”</li>
        <li><b>修辭問句</b>讓讀者自己回答。Emerson:“Is it so bad then to be misunderstood?” 他以一份被誤解者的名單作答:Pythagoras, Socrates, Jesus, Luther, Copernicus, Galileo, Newton。</li>
        <li><b>倒裝順序</b>把重量放在出人意料的地方。Roosevelt:“But always will our whole Nation remember the character of the onslaught against us.”</li>
      </ul>
      <p>在考試中,不要只停在說出修辭手法的名稱。要說明這個模式的作用:分量相等、層層累積、對比或強調。</p>
`,
    cam: { target: [ST.parallel + 0.2, 2.4, 0], az: -6, el: 14, dist: 62 }, lit: 'repeat', look: {}, scene: 'parallel',
    fig: "五個片語,同一個形狀",
  },
  {
    kicker: "7.B · 獨立子句與附屬子句", title: "獨立子句與附屬子句", sub: "什麼能獨立存在,什麼必須依附於它",
    body: `
      <p class="lede">作者以句子表達想法。句子由子句組成,其中至少有一個必須是獨立子句。</p>
      <p><b>子句</b>是含有主詞和動詞的一組字。<b>獨立子句</b>(independent clause)可以單獨成為一個句子。<b>附屬子句</b>(dependent clause)也有主詞和動詞,但它以某個字開頭,使它必須依靠另一個子句:從屬連接詞(<i>although</i>、<i>because</i>、<i>when</i>、<i>if</i>、<i>since</i>、<i>whilst</i>)或關係代名詞(<i>who</i>、<i>which</i>、<i>that</i>)。把附屬子句單獨當成句子加上標點,就成了<b>片段</b>(fragment)。</p>
      ${q(M.CLAUSE.full, DOUG)}
      <p>圖中,“I was gladdened” 憑著它的主詞和動詞自己站得住。“Whilst I was saddened” 也有主詞和動詞,但 “whilst” 把它鉤在主要子句上;一旦切開,它就倒下。這個句子的主旨在獨立子句裡:Douglass 得到了什麼,而不是失去了什麼。</p>
      <p>接著是四種句型:</p>
      <table class="data"><tr><th>句型</th><th>子句</th></tr><tr><td>簡單句(simple)</td><td>一個獨立子句</td></tr><tr><td>並列句(compound)</td><td>兩個或更多獨立子句</td></tr><tr><td>複合句(complex)</td><td>一個獨立子句,加一個或更多附屬子句</td></tr><tr><td>並列複合句(compound-complex)</td><td>兩個或更多獨立子句,加一個或更多附屬子句</td></tr></table>
      <p>課程要求你閱讀並分析複雜的子句結構;不期待你在限時寫作中自己寫出來。清楚的句子能得分;華麗的句子不能,除非它們使分析更好。</p>
`,
    cam: { target: [ST.clauses, 1.8, 0], az: -10, el: 14, dist: 46 }, lit: 'dependent', look: {}, scene: 'clauses',
    fig: "一個站著,一個掛著",
  },
  {
    kicker: "7.B · 並列與從屬", title: "並列與從屬", sub: "地位相等的想法,以及一個主旨和它的條件",
    body: `
      <p class="lede">從屬與並列用來表達句子中各想法之間想要表達的關係。</p>
      <p><b>並列</b>(coordination)以對等連接詞(<i>for, and, nor, but, or, yet, so</i>)或分號,連接地位相等的子句。作者常用它來表現想法之間的平衡或對等。<b>從屬</b>(subordination)使一個子句依附於另一個。作者常用它來表現不平衡或不對等:獨立子句承載主旨,附屬子句承載它的條件、原因、時間或讓步。</p>
      <p>圖中把兩個為 Atlas 寫的子句放在基座上,並給主旨一頂紅色的帽子:</p>
      <ul>${M.BAL_STATES.map(b => `<li>“${b.text}” 主旨:${b.main}。</li>`).join('')}</ul>
      <p>同樣的事實,三種論證。第一個對雙方都公平。第二個令人安心。第三個提出警告。哪一個子句是主要子句,告訴讀者作者想讓人相信什麼。</p>
      <p>Paine 用並列取得平衡:“Tyranny, like hell, is not easily conquered; yet we have this consolation with us, that the harder the conflict, the more glorious the triumph.” 兩半都沒有勝出;艱難與安慰被放在一起,這正是他需要從士兵身上得到的心情。Douglass 用從屬:失去老師放在 “whilst” 子句裡,而他從中學到的功課放在主要子句裡。</p>
`,
    cam: { target: [ST.balance, 3.0, 0], az: -8, el: 12, dist: 46 }, lit: 'main', look: {}, scene: 'balance',
    fig: "哪個子句站得更高",
  },
  {
    kicker: "7.B · 為強調而安排", title: "位置:掉尾句與鬆散句", sub: "主要子句放在哪裡,以及句子在哪裡落地",
    body: `
      <p class="lede">子句、片語和字詞在句子中的安排可以強調想法,句子在文本中的安排也可以。</p>
      <p>句子的結尾是它的重音位置:最後出現的,就是讀者帶走的。圖中把同樣的幾塊(為 Atlas 寫的)在兩種順序之間移動:</p>
      <ul>
        <li><b>掉尾句</b>(periodic sentence)把主要子句留到最後:“Through three days of rain, against every forecast, while the town slept, the dam held.” 細節累積懸念;主要子句把它釋放。</li>
        <li><b>鬆散句</b>(cumulative sentence,又稱 loose sentence)先說主要子句,再讓細節堆在後面:“The dam held through three days of rain, against every forecast, while the town slept.”</li>
      </ul>
      <p>Roosevelt 的戰爭咨文用掉尾句的順序,讓勝利成為最後一個字:</p>
      ${q("No matter how long it may take us to overcome this premeditated invasion, the American people in their righteous might will win through to absolute victory.", FDR41)}
      <p>Kennedy 的就職演說用鬆散句的順序,一個片語一個片語地描述一個世代:</p>
      ${q("Let the word go forth from this time and place, to friend and foe alike, that the torch has been passed to a new generation of Americans—born in this century, tempered by war, disciplined by a hard and bitter peace, proud of our ancient heritage …", JFK)}
      <p>同樣的邏輯也適用於句子之間。Emerson 以一個段落中最短、最適合引用的句子作結:“To be great is to be misunderstood.” 把你想讓人記住的想法放在句子的結尾,也放在段落的結尾。</p>
`,
    cam: { target: [ST.order + 0.4, 1.4, 0], az: -6, el: 18, dist: 62 }, lit: 'mainclause', look: {}, scene: 'order',
    fig: "主要子句,放在最後或最前",
  },
  {
    kicker: "7.C · 連接的標點", title: "顯示關係的標點", sub: "分號、冒號、破折號、逗號",
    body: `
      <p class="lede">作者策略性地使用標點,來顯示句中各想法之間的關係。在兩個子句之間,這個標點本身就是對它們如何相關的一項主張。</p>
      ${jointTable}
      <p>圖中連接了四組真實的子句,每組用一個標點:</p>
      <ul>${J.map(j => `<li><b>${j.mark}</b>: “${j.a}${j.sign === '—' ? '—' : `${j.sign} `}${j.b} …” (${j.who})</li>`).join('')}</ul>
      <p>Paine 的冒號是一個兌現的承諾:它後面的子句解釋了為什麼我們輕易得到的東西就會看得太輕。Roosevelt 的破折號把重量丟在後面的三個形容詞上。分號表示兩個子句是對等的夥伴;Paine 的 “yet” 接著讓第二個子句反過來對抗第一個。</p>
      <p>冒號也可以引出一個列表或一個系列,而 Paine 為了力量把它們疊起來:</p>
      ${q("I call not upon a few, but upon all: not on this state or that state, but on every state: up and help us; lay your shoulders to the wheel …", PAINE)}
      <p>在你自己的寫作中要避免兩種錯誤:<b>逗號連接句</b>(comma splice),即只用逗號連接兩個獨立子句(“The bridge is old, it is safe”);以及在附屬子句前用分號(“The bridge is safe; although it is old”)。第一種可以改用分號、句號,或逗號加連接詞來修正;第二種改用逗號。</p>
`,
    cam: { target: [ST.joints - 0.5, 4.2, 0], az: -6, el: 10, dist: 54 }, lit: 'colon', look: {}, scene: 'joints',
    fig: "子句之間的四種接合",
  },
  {
    kicker: "7.C · 插入語與強調", title: "括號、破折號與其他標點", sub: "插話、引號、斜體與大寫",
    body: `
      <p class="lede">標點(逗號、冒號、分號、破折號、連字號、括號、引號或句末標點)透過釐清、組織、強調、指出目的、補充資訊或影響語氣,來推進作者的目的。</p>
      <p><b>插入成分</b>雖然對理解它所描述的對象不是必要的,卻打斷句子來提供額外資訊,這些資訊可能回應受眾的需要或推進作者的目的。檢驗方法:把這段插話拿掉,句子仍然成立。圖中用一個為 Atlas 寫的句子示範,然後用三種方式把插話放回去:</p>
      <ul>${M.PAREN.marks.map(m => `<li><b>${m.name}</b>: ${m.loud}</li>`).join('')}</ul>
      <p>“The new law, passed without a hearing, takes effect today” 是陳述資訊。“The new law—passed without a hearing—takes effect today” 則是指控。</p>
      <p>Paine 在一個句子裡用上了幾乎所有工具:</p>
      ${q("Britain, with an army to enforce her tyranny, has declared that she has a right (not only to TAX) but “to BIND us in ALL CASES WHATSOEVER,” and if being bound in that manner, is not slavery, then is there not such a thing as slavery upon earth.", PAINE)}
      <p>逗號把軍隊隔開;括號把稅隔開,彷彿那是較小的暴行;引號顯示 “to bind us in all cases whatsoever” 是議會自己的語言(1766 年的《宣示法案》,Declaratory Act),因此這項指控用的是英國自己的話;大寫字母則是在高喊。</p>
      <p>有些版面設計特徵,例如斜體或粗體,會產生強調。Thoreau 把兩個字用斜體,讓一個懷疑聽起來溫和,意思卻相反:大多數人 “have <i>somewhat hastily</i> concluded that it is the chief end of man here to ‘glorify God and enjoy him forever.’” 句末標點也承載語氣:“Simplicity, simplicity, simplicity!”</p>
`,
    cam: { target: [ST.paren, 1.8, 0], az: -8, el: 16, dist: 46 }, lit: 'aside', look: {}, scene: 'paren',
    fig: "一段插話,拿出來再放回去",
  },
  {
    kicker: "8.C · 文法與書寫規則", title: "為了清楚而講究文法與書寫規則", sub: "修飾語、一致性、指代與平行形式",
    body: `
      <p class="lede">Grammar and mechanics that follow established conventions of language enable clear communication. An error is a place where the reader has to stop and guess.</p>
      <p><b>Modifiers</b>, whether words, phrases or clauses, qualify, clarify or specify information about the thing with which they are associated. To reduce ambiguity, modifiers should be placed closest to the word, phrase or clause they are meant to modify. The figure shows a sentence written for Atlas:</p>
      <ul>
        <li><b>Dangling</b>: “Rushing to class, my phone fell out of my bag.” The opening phrase attaches to the first noun after it, so the phone was rushing.</li>
        <li><b>Fixed</b>: “Rushing to class, I dropped my phone.” The person who rushed comes right after the phrase.</li>
        <li><b>Misplaced</b>: “The council only approved the park on Tuesday” could mean it did nothing else, or approved nothing else, or did so on no other day. Put <i>only</i> beside what it limits: “approved only the park.”</li>
      </ul>
      <p>The other conventions the exam tests:</p>
      <ul>
        <li><b>Subject–verb agreement</b>, across words in between: “The list of demands <i>was</i> long,” not “were” (the subject is <i>list</i>).</li>
        <li><b>Pronoun reference</b>: “When the mayor met the senator, she agreed” leaves two candidates for <i>she</i>. Name the person.</li>
        <li><b>Parallel form</b>: items in a series take the same grammatical form. “The plan saves money, cuts traffic, and it would be popular” breaks the pattern; “saves money, cuts traffic, and wins votes” keeps it.</li>
        <li><b>Sentence boundaries</b>: no fragments, no comma splices (see the page on punctuation that shows relationships).</li>
      </ul>`,
    cam: { target: [ST.modifier, 2.4, 0], az: -6, el: 16, dist: 46 }, lit: 'modifier', look: {}, scene: 'modifier',
    fig: "修飾語找到它的名詞",
  },
  {
    kicker: "8.A · 你自己的風格", title: "以風格寫作", sub: "適合你的論證的字詞、比喻與句子",
    body: `
      <p class="lede">The writing skills turn the reading skills around: strategically use words, comparisons and syntax to convey a specific tone or style in an argument, and write sentences that clearly convey ideas and arguments.</p>
      <p><b>Words.</b> Choose for denotation first, then connotation, then effect on this audience. A student draft, written for Atlas, arguing for a later school start to the school board: “The board’s ridiculous schedule is torturing students.” The connotations are strong and the audience is the board: it will stop listening. “The current schedule costs students sleep they need” makes the same claim in words the board can accept. Precise words also do the arguing: “costs sleep” is a claim you can support; “torturing” is one you cannot.</p>
      <p><b>Comparisons.</b> Use one the audience already shares, and only when it carries a quality your argument needs. Comparing a first-period class to “a meeting at 3 a.m.” works for a board of adults who work days.</p>
      <p><b>Sentences.</b> Put each main idea in an independent clause. Subordinate what is background or concession (“Although later start times cost money to schedule buses, …”). Use coordination when two ideas really are equal. End sentences and paragraphs on the point you want remembered.</p>
      <p><b>In your essays.</b> When you analyze a writer’s style (Question 2, rhetorical analysis), every observation needs three parts: the choice (quoted), its effect, and how that effect serves the writer’s purpose with that audience. “Douglass shifts from warm to bitter diction at ‘But, alas!’ so that his readers watch slavery corrupt a kind woman, and see that it harms the enslaver too.” Naming a device without the purpose earns little.</p>`,
    cam: { target: [ST.precise + 1, 2.6, 0], az: 12, el: 22, dist: 52 }, lit: 'readings', look: {}, scene: 'precise',
    fig: "選出說得出來的那個字",
  },
  {
    kicker: "7.A · 閱讀題", title: "風格的閱讀題", sub: "“the shift in tone”, “the parallel structure emphasizes”",
    body: `
      <p class="lede">第一部分共有 ${E.mcq} 題,限時 ${E.minutes} 分鐘,其中 ${E.reading} 題是閱讀文章題。風格題會指向某個字、某個句子或某個模式,並問它的作用。</p>
      <p>常見的題幹:</p>
      <ul>
        <li>“The writer’s use of the word ‘___’ (line 12) primarily serves to …”</li>
        <li>“The shift in tone in the third paragraph reflects …”</li>
        <li>“The parallel structure of lines 20–23 emphasizes …”</li>
        <li>“In context, lines 30–34 (‘…’) could be used to support which claim about the writer’s tone?”</li>
        <li>“The writer places the dependent clause at the beginning of the sentence most likely to …”</li>
      </ul>
      <p>一個方法:</p>
      <ol>
        <li><b>找到它,並重讀它周圍的句子。</b>字詞的隱含義和轉變的意義取決於上下文。</li>
        <li><b>在看選項之前,自己先說出這個選擇是什麼</b>:“warm diction turning dark”、“three parallel clauses”、“a concession first”。</li>
        <li><b>把它連到目的。</b>正確答案指出它在這篇文章中的功能:強調、對比、讓步、指控。</li>
      </ol>
      <p>錯誤答案的構成方式:描述屬實但功能錯誤;語氣詞對證據而言太極端(文本是 <i>disappointed</i>,卻選了 <i>furious</i>);只對一半(轉變的前半而非後半);或是文章從未提出的主張。</p>
`,
    cam: { target: [ST.shift - 0.4, 2.2, 0], az: 10, el: 20, dist: 58 }, lit: 'toneline', look: {}, scene: 'shift',
    fig: "態度轉向之處",
  },
  {
    kicker: "8.A · 寫作題", title: "風格的寫作題", sub: "“which version best”, “which punctuation”",
    body: `
      <p class="lede">第一部分的另外 ${E.writing} 題會給你一份附有編號句子的學生草稿,要你像作者那樣修改它。</p>
      <p>常見的題幹:</p>
      <ul>
        <li>“In sentence 4 (reproduced below), which of the following versions of the underlined text best conveys the writer’s concern … ?” 其中選項 (A) 是 “(as it is now)”。</li>
        <li>“The writer wants to combine sentences 6 and 7. Which version best shows that the second idea is a result of the first?”</li>
        <li>“Which choice most effectively maintains the formal tone of the passage?”</li>
        <li>“The writer wants to emphasize the final example. Which punctuation …?”</li>
      </ul>
      <p>一個方法,如同圖中把每個版本放進空格嘗試:</p>
      <ol>
        <li><b>先讀題幹中的目標。</b>每一題都會說明一個:語氣、關係、強調或目的。它是唯一重要的檢驗標準;四個版本在文法上可能都正確。</li>
        <li><b>用目標檢驗每個版本。</b>說得太多(多加了一項主張)或太少(失去了關係)的版本會被淘汰,即使讀起來很順。</li>
        <li><b>把 “(as it is now)” 留在考慮之內。</b>它是一個真正的選項,有時原文就是最好的版本。</li>
        <li><b>配合草稿。</b>正確的版本要符合作者的受眾、語域和推理脈絡。</li>
      </ol>
`,
    cam: { target: [ST.slot, 1.2, 1.4], az: -6, el: 30, dist: 44 }, lit: 'versions', look: {}, scene: 'slot',
    fig: "合適的版本",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cyc = (s, k, n) => M.cycle(s, k, n).k;
export const PLATES = {
  sentence: { text: "一個為 Atlas 寫的句子:一個附屬子句、一個逗號和一個獨立子句。", facts: s => [['now', M.rowStep(M.U(s, 'row'))]] },
  depclause: { text: "附屬子句:有主詞和動詞(“the debate ended”),但 “after” 使它依附於主要子句。它可以放在前面或後面。", facts: () => [['words', M.ROW.dep.join(' ')]] },
  word: { text: "字詞選擇:同一個行為,兩種態度。“Approved” 是中性的;“forced through” 是指控。", facts: s => [['now', M.rowU(M.U(s, 'row')).flip > 0.5 ? M.ROW.swap : M.ROW.main[M.ROW.at]]] },
  rowcomma: { text: "開頭附屬子句後面的逗號,標出它在哪裡結束、主要子句從哪裡開始。", facts: s => [['shown', M.rowU(M.U(s, 'row')).comma > 0.5 ? "是:子句放在前面" : "否:子句放在後面"]] },
  scale: { text: "一個隱含義的刻度,從負面經過中性到正面。位置是讀者的判斷;重點在於順序。", facts: () => M.SCALE.map(w => [w.w, M.feel(w.c)]) },
  denotation: { text: "字面義:這五個字共有的字典意思。", facts: () => [['meaning', M.DENOTE]] },
  cards: { text: "五個字,一個字面義。每個字對所描述的人帶有不同的態度。", facts: () => [['words', M.SCALE.map(w => w.w).join(', ')]] },
  pointer: { text: "正在衡量的字,以及它的隱含義落在哪裡。", facts: s => { const w = M.SCALE[cyc(s, 'scale', M.SCALE.length)]; return [['word', w.w], ['connotation', M.feel(w.c)]]; } },
  psentence: { text: "一個為 Atlas 寫的句子,動詞空著。", facts: () => [['frame', `${M.PRECISE.before} ___ ${M.PRECISE.after}`]] },
  verb: { text: "動詞。含糊的動詞讓讀者在幾種解讀中自己選;精確的動詞替他們選好。", facts: s => { const v = M.PRECISE.verbs[cyc(s, 'precise', M.PRECISE.verbs.length)]; return [['verb', v.w], ['readings', `${v.n.length} of ${M.PRECISE.readings.length}`]]; } },
  readings: { text: "讀者可能認為這個句子的意思。", facts: () => M.PRECISE.readings.map((r, i) => [`${i + 1}`, r]) },
  balance: { text: "衡量語氣的天平:一側是正面的隱含義,另一側是負面的。傾斜的方向就是讀者所判斷的態度。", facts: s => { const n = M.toneN(M.U(s, 'tone')); return [['weighed', `${n} of ${M.TONE_W.length}`], ['net', `${M.toneNet(n)}`]]; } },
  positive: { text: "Roosevelt 第一次就職演說中帶有正面隱含義的字詞:truth、boldness、endurance、revival。", facts: () => M.TONE_W.filter(t => t.v > 0).map(t => ['', t.w]) },
  negative: { text: "帶有負面隱含義的字詞:Roosevelt 點出來是為了把它們打發掉。", facts: () => M.TONE_W.filter(t => t.v < 0).map(t => ['', t.w]) },
  passage: { text: "Douglass 《Narrative》第六章的七個句子,每個方塊的長度與它的句子一樣(中間省略了一些句子)。", facts: s => { const k = Math.min(M.SHIFT.length - 1, Math.floor(M.shiftU(M.U(s, 'shift')) * M.SHIFT.length)); return [['reading', `sentence ${k + 1}`], ['', M.SHIFT[k].t]]; } },
  hinge: { text: "“But, alas!”:語氣從欽佩轉為悲痛與指控的那個句子。", facts: () => [['sentence', `${M.HINGE + 1} of ${M.SHIFT.length}`], ['', M.SHIFT[M.HINGE].t]] },
  toneline: { text: "讀者聽到的語氣,線上方溫暖,線下方陰暗。這是讀者的判斷,畫了出來。", facts: () => [["轉折之前", "欽佩、溫暖"], ['after', "苦澀、悲痛"]] },
  cmpbase: { text: "並排的兩樣事物:作者的主題,以及受眾已經知道的事物。", facts: s => { const c = C[cyc(s, 'compare', C.length)]; return [['subject', c.a], ['familiar', c.b]]; } },
  subject: { text: "主題:作者希望受眾用不同眼光看待的東西。", facts: s => [['now', C[cyc(s, 'compare', C.length)].a]] },
  image: { text: "熟悉的事物:它的特質,以及受眾對它的感受,就是被帶過去的東西。", facts: s => [['now', C[cyc(s, 'compare', C.length)].b]] },
  bridge: { text: "比喻本身:明喻說 like,隱喻說 is,類比則把整個關係帶過去。", facts: s => { const c = C[cyc(s, 'compare', C.length)]; return [['kind', c.name], ['', `“${c.text}”`], ['source', c.who]]; } },
  parallel: { text: "平行結構:五個片語採用同一種文法形式,動詞 + “any” + 名詞。", facts: () => M.PAR.map((g, i) => [`${i + 1}`, g.join(' ')]) },
  repeat: { text: "重複的字 “any”:它使承諾沒有上限。", facts: () => [['times', `${M.PAR.length}`]] },
  chiasmus: { text: "順序顛倒的對偶(交錯配列):“your country” 和 “you” 互換位置。", facts: () => [['first', M.CHI.a.join(' ')], ['second', M.CHI.b.join(' ')]] },
  ground: { text: "獨自站立:一個句子必須能做到的事。", facts: () => [['needs', "至少一個獨立子句"]] },
  independent: { text: "獨立子句:有主詞和動詞,沒有任何使它依附於另一個子句的東西。它可以單獨成為一個句子。", facts: () => [['clause', M.CLAUSE.main.join(' ')]] },
  dependent: { text: "附屬子句:有主詞和動詞,但 “whilst” 使它依附於主要子句。單獨存在時,它是片段。", facts: s => { const p = M.clauseU(M.U(s, 'clauses')); return [['clause', M.CLAUSE.dep.join(' ')], ['now', p.drop > 0.5 && p.back < 0.5 ? "切開後:一個片段" : 'attached']]; } },
  pedestals: { text: "每個子句在句子中的分量:並列時相等,從屬時不相等。", facts: s => [['now', M.BAL_STATES[cyc(s, 'balance', M.BAL_STATES.length)].text]] },
  clausepair: { text: "兩個獨立的想法,為 Atlas 而寫。", facts: () => [['first', M.BAL.a], ['second', M.BAL.b]] },
  main: { text: "主旨:句子最主要斷言的子句。在從屬關係下,它是獨立子句。", facts: s => [["主旨", M.BAL_STATES[cyc(s, 'balance', M.BAL_STATES.length)].main]] },
  conj: { text: "連接詞:對等連接詞使子句保持對等;從屬連接詞則為它們排出高低。", facts: () => [['coordinating', "for, and, nor, but, or, yet, so"], ['subordinating', "although, because, when, if, since, while"]] },
  orderline: { text: "從第一個字到最後一個字的句子。句尾是重音位置。", facts: s => [['order', M.orderW(M.U(s, 'order')) < 0.5 ? 'periodic' : 'cumulative']] },
  mainclause: { text: "主要子句,一個獨立子句。放在最後,是釋放;放在最前,是為後面內容搭起的框架。", facts: () => [['clause', M.ORDER.main]] },
  modifiers: { text: "修飾語:兩個片語和一個附屬子句,增添細節。", facts: () => M.ORDER.mods.map((m, i) => [`${i + 1}`, m]) },
  jbase: { text: "四個句子,每個由兩個部分以不同的標點連接。", facts: () => J.map(j => [j.mark, j.who]) },
  ...Object.fromEntries(J.map(j => [j.key, { text: `${j.mark}:${j.job}。`, facts: () => [['before', j.a], ['after', j.b], ['writer', j.who]] }])),
  host: { text: "拿掉插話的句子,為 Atlas 而寫:仍然完整。", facts: () => [['sentence', [...M.PAREN.before, ...M.PAREN.after].join(' ')]] },
  aside: { text: "插入成分:打斷句子的額外資訊。它不是必要的,但可以回應受眾的需要或推進目的。", facts: () => [['aside', M.PAREN.aside.join(' ')]] },
  pmarks: { text: "把插話隔開的標點。同樣的字,不同的音量。", facts: s => { const m = M.PAREN.marks[M.parenU(M.U(s, 'paren')).k]; return [['now', m.name], ['effect', m.loud]]; } },
  modifier: { text: "修飾語:開頭的片語描述它後面的第一個名詞。要把它所描述的對象緊接在它後面。", facts: s => [['phrase', M.MOD.mod], ["依附於", M.modU(M.U(s, 'modifier')).fix < 0.5 ? M.MOD.bad[0] : M.MOD.good[0]]] },
  dangling: { text: "懸垂的版本:片語落在手機上。", facts: () => [['sentence', `Rushing to class, ${M.MOD.bad.join(' ')}.`]] },
  fixed: { text: "已修正的版本:趕著上課的人緊接在片語後面。", facts: () => [['sentence', `Rushing to class, ${M.MOD.good.join(' ')}.`]] },
  slotsentence: { text: "學生草稿中的一個句子,底線部分開放修改。", facts: () => [['test', "題目所陳述的目標"]] },
  versions: { text: "四個版本。只有一個做到題目所要求的;其他的說得太多或太少。", facts: s => { const i = [0, 1, 3, 2][M.slotAt(s).k]; return [['trying', `(${'ABCD'[i]})`], ['fits', i === M.SLOT.key ? 'yes' : 'no']]; } },
};
