// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. The Latin is ../texts.js (The Latin Library, Ovid, Metamorphoses 8); every English translation is
// written for Atlas, literal enough to check word by word, and says so. The project's facts and points are the CED's
// (Course Project, pp. 171-175; scoring guideline for FRQs 4 and 5; Exam Overview, p. 225), through model.js.
import * as M from './model.js';
import { ST, geoAt, ROW_Y } from './world.js';

const src = t => `<p style="font: 12px var(--mono); color: var(--muted)">${t}</p>`;
const AT = "譯文為 Atlas 所撰。";
const poem = (a, b, en) => `<ol class="passage" start="${a}" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${M.OV(a, b).map(l => `<li>${l.text}</li>`).join('')}</ol>${en ? `<p style="font: italic 15px/1.45 var(--serif); color: var(--muted); margin: 4px 0 2px">${en}</p>` : ''}${src(`奧維德，<i>變形記</i> 8.${a}${b > a ? `–${b}` : ''}（The Latin Library）。${AT}`)}`;
const la = t => `<span class="la"><i>${t}</i></span>`;
const scanned = k => { const r = M.SCAN[k]; return `<p style="font: 15px/1.6 var(--mono); color: var(--strong)">${r.feet.map(f => f.map(i => r.syl[i].t).join('·')).join(' | ')}<br>${r.feet.map(f => f.map((i, j) => (f.length === 3 && j > 0) ? '˘' : '¯').join(' ')).join(' | ')}</p>`; };
const P = M.PROJECT;

export const PAGES = [
  {
    kicker: "第 6 章", title: "拉丁語詩歌與課程項目", sub: "即看即讀的詩、奧維德筆下的代達羅斯，以及專題論述",
    body: `
      <p class="lede">最後一個單元有兩個部分：由你的老師挑選、即看即讀的更多拉丁詩，以及課程專題，也就是四篇你要仔細研讀、並在考試中寫作的新選文。</p>
      <p>選擇題部分有一半是<b>即看即讀</b>：52 題中有 26 題考的是你沒看過的選文，作者有普林尼、維吉爾和其他人，有些是為考試而寫的。其中的詩最常是長短短格六音步。所以本章用考試要求你的方式讀詩：一行一行讀，不看註解，從詞尾與格律開始。</p>
      <p>它的詩是 CED 建議的教師選讀之一：奧維德筆下<b>代達羅斯與伊卡洛斯</b>的故事（<i>變形記</i> 8.183–235）。奧維德（西元前 43 年–西元 17 年）比維吉爾晚一個世代；他的<i>變形記</i>約於西元 8 年完成，是一部關於變形的史詩，格律與<i>埃涅阿斯紀</i>相同，卻更輕快、更機智，也更關心感情而不是帝國。圖中跟隨這趟飛行：從克里特島向北，提洛島與帕羅斯島在身後，薩摩斯在左，勒賓托斯與卡呂姆內在右，直到伊卡洛斯爬得太高，墜入以他為名的海。</p>
      <p>然後是<b>課程專題</b>（CED 第 6 單元）：${P.passages} 篇大綱以外的選文，${P.prose} 篇散文、${P.poetry} 篇詩，每年夏天公布；兩次課堂查核點；以及考試中的自由作答題 4 和 5。合計 ${M.PROJECT_PTS} 分，占你 AP 成績的 ${M.PROJECT_WEIGHT}%。</p>`,
    cam: { target: geoAt(25.8, 37.0, 0), az: 0, el: 62, dist: 44 }, lit: 'flight', look: {}, scene: 'map',
    fig: "從克里特島起飛",
  },
  {
    kicker: '6.1', title: "即看即讀詩", sub: "先找動詞，再看詞尾，最後看格律",
    body: `
      <p class="lede">即看即讀時，一行詩要分幾遍讀：找出動詞，然後對上每個詞尾，再讓格律來決定詞尾留下的空缺。</p>
      ${poem(188, 189, "他說完，把心思投向未知的技藝，使自然煥然一新。因為他把羽毛按順序排好……")}
      <ol>
        <li><b>動詞</b>（紅色）：${la('dixit')}、${la('dimittit')}。它們的詞尾指出主語：他，代達羅斯。</li>
        <li><b>詞尾</b>：${la('animum')}是受格，是${la('dimittit')}的受詞；${la('ignotas')}和${la('artes')}（藍色）都是陰性複數受格，所以搭在一起，「未知的技藝」，而${la('in')}接受格是「進入」的意思。這組配對框住這一行的後半，是奧維德和維吉爾都喜愛的模式。</li>
        <li><b>格律</b>：當一個詞尾可能有兩種意思時，就劃分格律。結尾的 -a 在主格是短音，在單數奪格是長音；格律會告訴你是哪一個。</li>
      </ol>
      <p>其他有用的習慣：<b>分詞</b>屬於一個名詞，往往藏著整個子句（${la("motaque pependit in aura")}，「他懸在被他搧動的空氣中」）；<b>-que</b>把它所在的詞連到前面的內容；沒有介系詞的<b>奪格</b>通常是工具、方式或獨立奪格；詩會省略${la('esse')}並使用縮短的形式（${la('maduere')} = ${la('maduerunt')}）。</p>
      <p><i>考試時：</i>即看即讀的題目會問某個詞在上下文中的意思、名詞的格與用法、代名詞指的是什麼，以及一個片語最好的翻譯。回答任何問題之前，先把整篇讀一遍。</p>`,
    cam: { target: [ST.sight, 1.6, 0], az: 0, el: 34, dist: 26 }, lit: 'pair188', look: {}, scene: 'sight',
    fig: "即看即讀的一行奧維德",
  },
  {
    kicker: '6.1', title: "代達羅斯製作翅膀", sub: "《變形記》8.183–195",
    body: `
      <p class="lede">被米諾斯國王困在克里特島上，發明家代達羅斯決定，如果陸地和海都被封鎖，天空仍是敞開的。</p>
      ${poem(183, 187, "同時，代達羅斯厭惡克里特島和他漫長的流亡，又被對故鄉的愛觸動，被大海困住。「雖然他封鎖了陸地與波浪，」他說，「天空至少是敞開的；我們就走那條路：米諾斯可以擁有一切，卻不擁有空氣。」")}
      <p>請注意這個帶轉折的重複：${la("possideat … non possidet")}，「讓他擁有……他卻不擁有」，以及留到最後的詞${la('aera')}，空氣。然後是製作：</p>
      ${poem(189, 195, "……因為他把羽毛按順序排好，從最小的開始，一根長的接在一根較短的後面，讓你以為它們是在斜坡上長出來的：就像從前牧人的笛子，由長度不一的蘆葦一點一點升高；然後他用線綁住中間，用蠟黏住底部，這樣排好後，再把它們彎成小小的弧度，以模仿真正的鳥。男孩伊卡洛斯站在他身旁……")}
      <p>圖中像奧維德一樣打造翅膀：羽毛（紅色）從最小的開始排起，每一根都比前一根長（${la("longam breviore sequenti")}，獨立奪格：「一根長的，一根較短的跟在後面」），線綁在中間，蠟黏在底部（藍色），然後是柔和的弧度。牧人的笛子（${la('fistula')}）這個<b>明喻</b>給出形狀：長度逐漸增加的蘆葦。</p>
      <p>奧維德的<b>詞序</b>值得細讀：${la("lino medias et ceris alligat imas")}把兩組配對並列（線—中間，蠟—底部），動詞夾在中間。也請注意這首詩給代達羅斯的稱號：他使自然煥然一新（${la("naturamque novat")}）。這個故事的問題是，他該不該這麼做。</p>`,
    cam: { target: [ST.wings + 1, 2, 0], az: 0, el: 12, dist: 22 }, lit: 'feathers', look: {}, scene: 'wings',
    fig: "從最小開始排列的羽毛",
  },
  {
    kicker: '6.1', title: "劃分奧維德的格律", sub: "同樣的六音步，更輕巧的筆觸",
    body: `
      <p class="lede">Ovid writes the same dactylic hexameter as Vergil, with the same rules. His lines tend to be quicker: more dactyls, fewer elisions.</p>
      <p>The three rows of the figure are lines 187–189:</p>
      ${poem(187, 187, "米諾斯可以擁有一切，卻不擁有空氣。")}
      ${scanned('8.187')}
      <p>Two things to note. First, ${la('aera')} here is the Greek accusative of ${la('aer')}, “air,” and it has three syllables, ${la('ā-ĕ-ră')}: the a and e are not a diphthong. (The same letters in ${la('aera')} from ${la('aes')}, “bronzes,” as in <i>Aeneid</i> 6.847, make two: ${la('ae-ra')}.) The meter decides: only three syllables fit. Second, the line has ${M.nDactyls('8.187')} dactyls in its first five feet, so it has ${12 + M.nDactyls('8.187')} syllables.</p>
      ${scanned('8.188')}
      ${scanned('8.189')}
      <p>Line 189 opens with a spondee, ${la('nātū-')}, both vowels long by nature (from ${la('nātūra')}), then ${la("-ramque no-")}: the ${la('-ram')} is long because m and q follow. When you scan, mark these first: diphthongs, vowels before two consonants, and any vowel you know is long (endings like the ablative ${la('-ā')}, ${la('-ō')}, or ${la('-īs')}). Then fill the feet from both ends: the line always ends ¯ ˘ ˘ | ¯ ×.</p>
      <p><i>On the exam:</i> a sight poetry set may include a scansion question: “Which is the correct scansion of the first four feet of line 3?” Count syllables after elision first: 12 plus the number of dactyls.</p>`,
    cam: { target: [ST.meter - 0.4, 2.4, 0], az: 0, el: 8, dist: 42 }, lit: 'ovidMeter', look: {}, scene: 'meter',
    fig: "第 8.187–189 行的格律劃分",
  },
  {
    kicker: '6.2', title: "中道", sub: "《變形記》8.200–216",
    body: `
      <p class="lede">翅膀完成了。代達羅斯試用它們，然後對兒子說出整個故事轉折的警告。</p>
      ${poem(203, 208, "他也教導他的兒子：「伊卡洛斯，」他說，「我警告你要走中間的路，這樣，如果你飛得太低，水不會壓重你的羽毛，如果太高，火不會燒焦它們：在兩者之間飛行。我也不要你去看牧夫座、大熊座或俄里翁拔出的劍：把我當作嚮導上路吧！」")}
      <p>警告的文法：${la("moneo, ne … unda gravet … ignis adurat")}，用虛擬式的<b>否定目的</b>（或恐懼）子句；兩個條件，${la("si demissior ibis … si celsior")}，帶比較級（「太低」、「太高」）。命令式放在最後，而且很短：${la("inter utrumque vola")}；${la("me duce carpe viam")}，附帶獨立奪格${la("me duce")}，「以我為領路人」。</p>
      <p>圖中，代達羅斯（藍色）保持在淡色的中間帶；伊卡洛斯（紅色）跟隨，向太陽升起，然後墜落。奧維德用感情預備這次墜落：幫兒子裝上翅膀時，老人的臉頰濕了，雙手顫抖（${la("genae maduere seniles, et patriae tremuere manus")}），並親吻兒子，${la("non iterum repetenda")}，「不會再有第二次的吻」。接著是一個<b>明喻</b>：他像一隻帶著幼鳥從高高的巢飛入空中的鳥，飛在前頭。</p>
      <p>一位漁夫、一位牧羊人和一位農夫抬頭望著，把他們當成神（8.217–220）：奧維德在災難之前，先從地面上呈現這份驚奇。</p>`,
    cam: { target: [ST.middle, 4.4, 0], az: 0, el: 6, dist: 30 }, lit: 'middle', look: {}, scene: 'middle',
    fig: "在海與太陽之間",
  },
  {
    kicker: '6.2', title: "伊卡洛斯的墜落", sub: "《變形記》8.220–235",
    body: `
      <p class="lede">越過諸島之後，男孩開始享受大膽的飛行，離開他的引路人，向上攀升。太陽使蠟變軟。</p>
      ${poem(223, 230, "當男孩開始為大膽的飛行而歡喜，離棄了他的引路人，受對天空的渴望牽引，把航線推得更高。灼熱太陽的靠近，使芬芳的蠟，也就是羽毛的束縛，變軟；蠟已經融化：他揮動裸露的手臂，缺少船槳般的羽翼，什麼空氣也抓不住，而他喊著父親名字的嘴，被深藍色的水吞沒，那片水從他得名。")}
      ${poem(231, 235, "但不幸的父親，已不再是父親，說：「伊卡洛斯，」他說，「伊卡洛斯，你在哪裡？我該在哪個地方找你？」「伊卡洛斯」他不停地說：他看見波浪上的羽毛，咒罵自己的技藝，把屍體安放在墳墓中，那塊土地以埋葬在那裡的人得名。")}
      <p>找出讓結尾動人的地方：<b>重複</b>三次的${la("Icare")}，每次搭配不同的動詞（${la("dixit, dixit, dicebat")}）；矛盾修辭${la("pater infelix, nec iam pater")}，「已不再是父親的父親」；<b>隱喻</b>${la("remigio … carens")}，「缺少船槳」，他的手臂現在是沒有槳葉的槳；以及<b>起源解釋</b>（aetiology），在兩個結尾中解釋一個名稱：伊卡洛斯海（${la("quae nomen traxit ab illo")}），以及以埋葬在那裡的男孩為名的土地，伊卡里亞島。</p>
      <p>還有反諷：那位「使自然煥然一新」的發明家，咒罵起自己的技藝（${la("devovitque suas artes")}）。作為論述，這是一個有力的論點：奧維德把人類的發明同時呈現為奇妙而危險。</p>`,
    cam: { target: geoAt(26.1, 37.4, 0), az: 0, el: 58, dist: 22 }, lit: 'isles', look: {}, scene: 'map',
    fig: "墜入伊卡洛斯海",
  },
  {
    kicker: "專題", title: "課程專題", sub: "四篇選文，兩個查核點",
    body: `
      <p class="lede">課程專題是 2025 年 CED 新增的。每年夏天，AP 拉丁語課程公布 ${P.passages} 篇真實的拉丁語選文，供學生在這一年中研讀。</p>
      <ul>
        <li><b>選文：</b>${P.prose} 篇散文、${P.poetry} 篇詩，每篇 ${P.words[0]}–${P.words[1]} 字，來自不同的作者、主題與時期。每篇附有標題、出處、簡短導讀、拉丁語原文、必讀詞彙表以外的詞彙表，以及簡短註解。它們透過 AP 數位作品集提供給教師。</li>
        <li><b>查核點 1</b>（${P.cp1} 分）：一篇選文的書面摘要草稿。</li>
        <li><b>查核點 2</b>（${P.cp2} 分）：詮釋一篇選文的作品或簡報，並以文本中的證據支持。</li>
        <li>你的老師用 CED 的評分標準為兩個查核點評分；兩者合計占你 AP 成績的 ${M.WEIGHT.checkpoints}%。</li>
      </ul>
      <p>考試中，自由作答題 4 和 5 各印出其中一篇選文，一篇散文、一篇詩，與課堂上所給的相同，但沒有標題、出處、導讀、詞彙表或註解。你不會事先知道是哪兩篇，所以四篇都要準備。</p>
      <p>如何準備一篇選文：逐字翻譯並檢查每個詞形；用 4–5 句寫摘要，涵蓋它的開頭、中間與結尾；列出它的主要想法、觀點，以及修辭手法，並附上各自的拉丁語；並學習導讀提供的背景。你可以閱讀選文所出自的較長作品，不論拉丁語或英語，但不是必須的，而且考試不會因此加分。</p>
      <p>Atlas 不能印出當年的選文（它們是發給各班級的），所以它的練習自由作答題使用相同長度、相同類型的公有領域選文。</p>`,
    cam: { target: [ST.project, 2, 0], az: 0, el: 14, dist: 30 }, lit: 'passages', look: {}, scene: 'project',
    fig: "兩篇散文，兩篇詩",
  },
  {
    kicker: "專題", title: "寫作自由作答題 4 和 5", sub: "摘要與短論述",
    body: `
      <p class="lede">Each project FRQ is worth ${M.FRQ_PTS} points, ${M.WEIGHT.frq4}% of the score, with about 30 minutes to write: Part A, a summary, ${P.partA} points; Part B, a short essay, ${P.partB} points.</p>
      <p><b>Part A</b> (blue): “In your own words, summarize the passage in 4 to 5 complete sentences.” The four points are the CED’s rows:</p>
      <ul>${M.PART_A.map(([t, n]) => `<li>${t}：${n} 分</li>`).join('')}</ul>
      <p>Start with one sentence that says what the whole passage is about; then cover the beginning, the middle and the end. A summary that skips the last third loses a point however good the rest is.</p>
      <p><b>Part B</b> (red): a short essay that makes a specific interpretation and supports it with Latin. The prompt is unique to the passage but always draws on one of three kinds of interpretation: a main idea or meaning; an intended effect or purpose; or the points of view in the text. The seven points:</p>
      <ul>${M.PART_B.map(([t, n]) => (n > 1 ? `<li>${t}：${n} 分</li>` : `<li>${t}：${n} 分</li>`)).join('')}</ul>
      <p>Each example needs both a Latin citation (quoted from the passage) and an explanation of how it supports your interpretation: a quotation with no explanation, or an explanation with no Latin, does not earn the full two points. The last two points ask for something about the text’s <b>context</b> (its author, period, genre) or its <b>style</b> (a device, word order, meter), explained in relation to your claim.</p>
      <p>A model of the shape, on Ovid: “Ovid presents Daedalus’s invention as both a triumph and a curse. ${la("naturamque novat")} (189) … ${la("devovitque suas artes")} (234) … The repetition of ${la("Icare")} (231–233) …” Claim, Latin, why it matters; then do it again.</p>`,
    cam: { target: [ST.essay - 1, 1.6, 0], az: 0, el: 22, dist: 30 }, lit: 'partB', look: {}, scene: 'essay',
    fig: "十一分",
  },
];

export const PLATES = {
  flight: { text: "從克里特島向北，在群島之間飛行；伊卡洛斯墜落在後來稱為伊卡里亞島的島嶼附近（8.220-235）。", facts: () => [['from', "克里特島"], ['falls', "伊卡洛斯海"]] },
  isles: { text: "奧維德提到的島嶼：提洛島與帕羅斯島被留在身後，薩摩斯在左，勒賓托斯與卡呂姆內在右。", facts: () => M.ISLES.filter(p => p.side).map(p => [p.name, p.side]) },
  line188: { text: "《變形記》8.188 化為詞語方塊：動詞為紅色，一致的詞對為藍色。", facts: () => [['translation', M.SIGHT_EN]] },
  pair188: { text: "ignotas … artes：陰性複數受格，是 in 的受詞。", facts: () => [] },
  feathers: { text: "羽毛按順序排好，從最小的開始，每一根都比前一根長（8.189-190）。", facts: () => [['shown', String(M.FEATHERS)]] },
  thread: { text: "線把羽毛綁在中間（8.193）。", facts: () => [] },
  wax: { text: "蠟把它們黏在底部（8.193）；太陽將使它融化（8.226-227）。", facts: () => [] },
  panpipe: { text: "明喻：由長度不一的蘆葦做成的牧人笛子（8.191-192）。", facts: () => [] },
  ovidMeter: { text: "第 8.187-189 行的格律劃分：每個方塊是一個音節，長音是短音寬度的兩倍。", facts: () => M.ROWS.map(k => [k, M.PATTERN[k] + ' + ¯ ×']) },
  beatOvid: { text: "讀者的節拍，一次一個音節。", facts: () => [] },
  sea: { text: "飛得太低，浪花會壓重羽毛（8.205）。", facts: () => [] },
  sun: { text: "飛得太高，太陽會燒焦它們（8.205）。", facts: () => [] },
  middle: { text: "中道：“medio … limite curras … inter utrumque vola”（8.203-206）。", facts: () => [] },
  daedalus: { text: "代達羅斯飛在前面，像一隻帶著幼鳥離巢的鳥（8.213-215）。", facts: () => [] },
  icarus: { text: "伊卡洛斯離開他的引路人，向上爬升，在蠟融化時墜落（8.223-230）。", facts: () => [] },
  passages: { text: "四篇專題選文：兩篇散文、兩篇詩，每篇 100-150 字，每年夏天公布。", facts: () => [['prose', String(P.prose)], ['poetry', String(P.poetry)]] },
  checkpoints: { text: "兩次課堂查核點，由老師評分。", facts: () => [["查核點 1", `${P.cp1} points`], ["查核點 2", `${P.cp2} points`], ['weight', `${M.WEIGHT.checkpoints}%`]] },
  partA: { text: "A 部分：摘要，4 分（CED 的各列）。", facts: () => M.PART_A.map(([t, n]) => [t, String(n)]) },
  partB: { text: "B 部分：短論述，7 分（CED 的各列）。", facts: () => M.PART_B.map(([t, n]) => [t, String(n)]) },
};
