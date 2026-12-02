// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, S = M.STAT, P = M.POP, R = M.RAMP, B = M.BODYMM;
const th = p => `${p}<sup>分位</sup>`;

export const PAGES = [
  {
    kicker: "第 1 章", title: "以人為本的設計", sub: "人機工程、調研與包容性設計",
    body: `
      <p class="lede">每件產品都由一個身體與一個頭腦來使用。為“平均”的人設計一道門、一把椅子或一把水壺，幾乎沒有人會覺得合適：人有各種大小、力量、能力與品味。</p>
      <p>圖中把來自一個假想人群的七位男士排成一列，身高從第 ${th(1)} 百分位到第 ${th(99)} 百分位：${r0(M.pct(1, S))} mm 到 ${r0(M.pct(99, S))} mm。紅線標出第 ${th(5)} 與第 ${th(95)} 百分位，這是大多數設計所要適合的範圍。</p>
      <p><b>人機工程學</b>（或人因工程）研究人如何與產品、系統與環境相互作用，並設計它們以適合人。它依據三類資料：<b>人體測量</b>（身體尺寸）、<b>生理</b>（身體如何工作：力量、疲勞、舒適）與<b>心理</b>（人如何感知、思考與感受）。</p>
      <p>本章講人機工程，然後是設計師如何了解使用者的需要（訪談、觀察、調查、使用者角色與共情圖）、以使用者為中心的設計過程、包容性設計，以及（HL 部分）是什麼使產品不只是好用，而且帶來愉悅。</p>`,
    cam: { target: [ST.crowd, 3.3, 0], az: 0, el: 6, dist: 44 }, lit: 'range', look: {}, scene: 'crowd',
    fig: "人的身材有大有小",
  },
  {
    kicker: "A1.1 · IB Design Technology", title: "人體測量學", sub: "靜態資料與動態資料",
    body: `
      <p class="lede"><b>人體測量學</b>是測量人體的尺寸與比例，使產品的大小能適合使用它們的人。</p>
      <p><b>靜態（結構）資料</b>是在身體靜止、保持標準姿勢時測量的：身高、眼高、肩高、肘高、坐高、膕窩高（地面到膝後大腿下側的高度）、手長、頭圍。<b>動態（功能）資料</b>是在身體運動或工作時測量的：夠取範圍、握力、關節的活動範圍、跪下或轉身所需的空間。</p>
      ${tbl(['dimension', 'kind', "第 50 百分位男性（mm）"], [['stature', 'static', r0(B.stature)], ["眼睛高度", 'static', r0(B.eye)], ["肩高", 'static', r0(B.shoulder)], ["肘高", 'static', r0(B.elbow)], ["垂直握持高度", 'dynamic', r0(B.reachUp)]])}
      <p>這些數值是根據身體的典型比例算出的（眼高約為身高的 0.936，肩高為 0.818），所以是估計值：真實的調查會直接測量每個尺寸。圖中的紅色弧線是<b>夠取範圍</b>：手臂伸直時手能到達的地方。在頭頂上方，握點能到肩高加上臂長，${r0(B.shoulder)} + ${r0(B.arm)} = ${r0(B.reachUp)} mm。</p>
      <p><b>原始資料</b>是設計師在真實使用者身上測量的；<b>二手資料</b>來自已發表的表格。無論哪種，資料都必須與<b>使用者人群</b>相匹配：年齡、性別、國籍，甚至年代都很重要（上個世紀人們長高了），衣服、鞋子與姿勢還要加上餘量。</p>`,
    cam: { target: [ST.measure + 0.6, 3.6, 0], az: 0, el: 6, dist: 38 }, lit: 'reach', look: {}, scene: 'measure',
    fig: "靜態資料與動態資料",
  },
  {
    kicker: "A1.1 · IB Design Technology", title: "百分位數", sub: "一個值在總體中的位置",
    body: `
      <p class="lede">大多數身體尺寸接近<b>常態分布</b>：許多人靠近平均值，越往兩端越少，形成對稱的鐘形曲線。</p>
      <p><b>第 <i>p</i> 百分位數</b>是人群中有 <i>p</i>% 的人低於它的那個值。第 ${th(50)} 百分位數是中位數，對常態分布來說就是平均值。任何百分位數都可以由平均值 μ 與標準差 σ 得出：</p>
      <div class="eq">${tex(String.raw`x_p = \mu + z\,\sigma`)}</div>
      <p>其中 <i>z</i> 從常態分布表讀出：第 ${th(5)} 百分位數的 <i>z</i> = −${f(M.Z95, 3)}，第 ${th(95)} 百分位數是 +${f(M.Z95, 3)}，所以第 ${th(5)} 到第 ${th(95)} 百分位數的範圍涵蓋中間 90% 的人。</p>
      <p><b>例子。</b>一個假想的成年男性人群的身高：μ = ${S.mu} mm,σ = ${S.sd} mm。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}x_{5} &= ${S.mu} - ${f(M.Z95, 3)}\times${S.sd} = ${f(M.P5, 0)}\ \text{mm}\\ x_{95} &= ${S.mu} + ${f(M.Z95, 3)}\times${S.sd} = ${f(M.P95, 0)}\ \text{mm}\end{aligned}`)}</div>
      <p>反過來：一道 ${M.DOOR} mm 高的門，能讓身高到 <i>z</i> = (${M.DOOR} − ${S.mu})/${S.sd} = ${f(M.DOOR_Z, 2)} 的男性通過，即第 ${f(M.DOOR_RANK, 1)} 百分位數，這還沒有考慮鞋子、帽子或走路時起伏的餘量。</p>
      <p>百分位數不能相加：身高處於第 ${th(95)} 百分位的男性，並不是每個尺寸都處於第 ${th(95)} 百分位，所以設計要逐個尺寸地檢查，絕不能依某一個“第 ${th(95)} 百分位的人”來造。</p>`,
    cam: { target: [ST.curve - 1.6, 1, 0], az: 0, el: 4, dist: 50 }, lit: 'band', look: {}, scene: 'curve',
    fig: "身高的一條常態曲線",
  },
  {
    kicker: "A1.1 · IB Design Technology", title: "為一個範圍而設計", sub: "間隙、夠取範圍與可調節性",
    body: `
      <p class="lede">設計師選哪個百分位，取決於在兩端會出什麼問題。</p>
      ${tbl(["設計必須……", "依……來設計", 'examples'], [["留出<b>間隙</b>", `取大的：${th(95)}（安全要緊時取 ${th(99)}）`, "門洞、床的長度、逃生艙口、爬行空間"], ["在<b>夠得著</b>的範圍內", `取小的：${th(5)}（或 ${th(1)}）`, "擱板高度、控制裝置、緊急停止按鈕"], ["<b>適合所有人</b>", `從 ${th(5)} 到 ${th(95)} 可調`, "辦公椅、汽車座椅、腳踏車車座、書桌"]])}
      <p>一件必須適合男女混合人群的產品，第 ${th(5)} 百分位取自較小的群體，第 ${th(95)} 百分位取自較大的群體，所以範圍比任何一個單獨的群體都寬。</p>
      <p><b>例子。</b>一把給成年人用的辦公椅，他們的膕窩高（假想）μ = ${P.mu} mm,σ = ${P.sd} mm。座面應當不高於膕窩高，再加上 ${M.SHOE} mm 的鞋子餘量：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{lowest} &= ${P.mu} - ${f(M.Z95, 3)}\times${P.sd} + ${M.SHOE} = ${f(M.SEAT_LO, 0)}\ \text{mm}\\ \text{highest} &= ${P.mu} + ${f(M.Z95, 3)}\times${P.sd} + ${M.SHOE} = ${f(M.SEAT_HI, 0)}\ \text{mm}\end{aligned}`)}</div>
      <p>氣壓桿需要約 ${f(M.SEAT_RANGE, 0)} mm 的行程。一個固定的 ${M.FIXED} mm 高的座面，會使膕窩高低於 ${M.FIXED - M.SHOE} mm 的那 ${f(M.FIXED_SHORT, 0)}% 的使用者雙腳離地，座面的前緣壓在他們的大腿上。</p>`,
    cam: { target: [ST.seat - 0.4, 3.3, 0], az: 12, el: 8, dist: 36 }, lit: 'seatpan', look: {}, scene: 'seat',
    fig: "適合第 5 到第 95 百分位的座椅",
  },
  {
    kicker: "A1.1 · IB Design Technology", title: "生理因素", sub: "舒適、疲勞與姿勢",
    body: `
      <p class="lede"><b>生理因素</b>關乎身體如何工作：它的力量、耐力、姿勢、體溫、感官，以及它如何疲勞。忽視它們的設計會造成不適、疲勞，幾個月下來還會造成損傷。</p>
      <p>保持一個姿勢不動的肌肉（<b>靜態</b>工作）比運動的肌肉（<b>動態</b>工作）更快疲勞，因為持續收縮的肌肉會壓迫它自己的血液供應。所以好的設計避免長時間的靜態負荷、別扭的關節角度與重複的動作，並使所需的力保持在較弱用連能發出的範圍之內。</p>
      <p><b>例子。</b>一位坐著的使用者，眼睛離地 ${r0(M.DESK.eye)} mm。看一塊正對著、高 ${M.SCREENS[0].c} mm、距離 ${M.SCREENS[0].d} mm 的筆記本螢幕，視線下降</p>
      <div class="eq">${tex(String.raw`\theta = \tan^{-1}\frac{${r0(M.DESK.eye)} - ${M.SCREENS[0].c}}{${M.SCREENS[0].d}} = ${f(M.GAZE.laptop, 1)}^\circ`)}</div>
      <p>眼睛舒適地向下看約 ${M.EYE_ROLL}°；頸部為剩下的 ${f(M.bow(M.GAZE.laptop), 1)}° 低頭。把 ${M.HEAD.m} kg 的頭看作繞一個支點傾倒，質心在支點上方 ${M.HEAD.d} m，頸部肌肉必須整天承受 <i>mgd</i> sin θ = ${M.HEAD.m} × ${M.HEAD.g} × ${M.HEAD.d} × sin ${f(M.bow(M.GAZE.laptop), 1)}° = ${f(M.neckMoment(M.bow(M.GAZE.laptop)), 2)} N m 的力矩。裝在支臂上的顯示器，正對著、高 ${M.SCREENS[1].c} mm、距離 ${M.SCREENS[1].d} mm，使視線降到 ${f(M.GAZE.monitor, 1)}°：完全不用低頭。</p>
      <p>環境同樣重要：一天 ${M.NOISE.hours} 小時長時間暴露在約 ${M.NOISE.limit} dB(A) 以上的噪聲中，聽力會受損，舒適度取決於溫度、濕度與光線。</p>`,
    cam: { target: [ST.posture + 1.6, 3.8, 0], az: 0, el: 6, dist: 38 }, lit: 'sight', look: {}, scene: 'posture',
    fig: "把螢幕抬高",
  },
  {
    kicker: "A1.1 · IB Design Technology", title: "心理因素與人的因素", sub: "感知、映射與錯誤",
    body: `
      <p class="lede"><b>心理因素</b>關乎人如何感知與反應：對光、聲音、氣味、味道、質感、溫度與顏色，以及對壓力、警覺與期望。</p>
      <p>不同的人與不同的情境，感知各不相同，所以心理資料常常是<b>定性</b>的，或者用量表收集：<b>名義</b>（類別：紅、綠）、<b>順序</b>（排序：更熱、更冷）、<b>間隔</b>（等距，沒有真正的零點：°C）與<b>比率</b>（有真正的零點：質量、以勒克斯為單位的照度）。報警聲必須蓋過背景噪聲才能聽到；暖色會讀成“熱”；雜亂的顯示會拖慢有壓力的使用者。</p>
      <p><b>人因</b>關乎整個交互。人會犯<b>失誤</b>（意圖正確，動作錯誤）與<b>錯誤</b>（意圖錯誤），好的設計使兩者都不太可能發生：清晰的<b>回饋</b>（咔嗒聲、指示燈）、<b>示能</b>（一個說“拉”的把手）、<b>約束</b>（只有一種插法的插頭）與自然的<b>映射</b>。</p>
      <p>圖中展示了映射。四個旋鈕排成一排，左邊兩個控制左邊的爐眼，但哪個管後面、哪個管前面？使用者必須讀標籤或猜，而在壓力下猜錯就會點燃錯的爐眼。如果像爐眼本身那樣布置，旋鈕就根本不需要標籤。</p>`,
    cam: { target: [ST.mapping, 0, 0.7], az: 0, el: 50, dist: 26 }, lit: 'knobs', look: {}, scene: 'mapping',
    fig: "爐台上的自然映射",
  },
  {
    kicker: "A2.1 · IB Design Technology", title: "使用者研究方法", sub: "訪談、觀察與調查",
    body: `
      <p class="lede">以使用者為中心的調究，在設計任何東西之前，先弄清使用者是誰、需要什麼，以及他們現在遇到什麼問題。</p>
      ${tbl(['method', 'data', 'strengths', 'limitations'], [["<b>訪談</b>：一位使用者，開放式或設定好的問題", "以定性為主", "有深度；可以追問答案", "使用者少；耗時；訪談者可能引導回答"], ["<b>觀察</b>：在情境中觀察使用者", "定性，有一些計數", "顯示人們做了什麼，而不是說了什麼", "被觀察會改變行為；給不出原因"], ["<b>調查</b>：向許多人發放的問卷", "以定量為主", "使用者多、成本低、易於分析", "封閉式問題會漏掉意外的發現；回覆率低"], ["<b>焦點小組</b>：有引導的討論", 'qualitative', "想法相互啟發", "聲音大的人佔主導"]])}
      <p>這些方法常常結合使用：先觀察與訪談少數使用者，找出問題，再調查許多使用者，看每個問題有多普遍。<b>倫理</b>適用於所有方法：知情同意、匿名、有權退出。</p>
      <p><b>例子。</b>${M.N} 位使用者對“這把水壺倒水很容易”從 1（非常不同意）到 5（非常同意）打分，這是<b>李克特量表</b>：${M.COUNTS.map((c, i) => `${c} chose ${i + 1}`).join(', ')}。平均數是 (${M.COUNTS.map((c, i) => `${c}×${i + 1}`).join(' + ')})/${M.N} = ${f(M.MEAN, 3)}；中位數與眾數都是 ${M.MEDIAN}；${r0(M.AGREE)}% 的人同意。李克特的回答是順序資料，所以用中位數來機括更穩妥：從 1 到 2 的差距不一定等於從 4 到 5 的差距。</p>`,
    cam: { target: [ST.survey - 0.6, 0.7, 0], az: 0, el: 4, dist: 38 }, lit: 'answers', look: {}, scene: 'survey',
    fig: "一份李克特量表調查",
  },
  {
    kicker: "A2.1 · IB Design Technology", title: "人物角色與共情圖", sub: "把研究變成一個具體的人",
    body: `
      <p class="lede">調研會產生一大堆引語、計數與筆記。<b>使用者角色</b>與<b>共情圖</b>把它們變成團隊可以據以設計的東西。</p>
      <p><b>使用者角色</b>是一個虛構的、但以調研為基礎的使用者，代表一個群體：有姓名、年齡、照片、情境、目標與煩擾。這裡是：${M.PERSONA.name},${M.PERSONA.age},${M.PERSONA.about}，目標是 ${M.PERSONA.goal}。團隊會問“${M.PERSONA.name} 能應付這個嗎？”，而不是為自己設計。不以資料為基礎的使用者角色只是一種刻板印象。</p>
      <p><b>共情圖</b>把關於一位使用者（或使用者角色）所了解到的內容，分到四個象限裡：</p>
      ${tbl(['quadrant', "裡面放什麼", "來自水壺研究"], M.QUADS.map(q => [q, { says: "訪談中的引語", thinks: "信念與擔憂，常常沒有說出口", does: "觀察中看到的行動", feels: 'emotions' }[q], M.NOTES.filter(n => n[0] === q).map(n => n[1]).join('; ')]))}
      <p>價值在於象限之間的差距：${M.PERSONA.name} 說她應付得來，但她是把水壺推過去而不是提起來，而且害怕燙傷。這個差距就是一個設計機會。</p>`,
    cam: { target: [ST.empathy, 0, 0], az: 0, el: 4, dist: 42 }, lit: 'persona', look: {}, scene: 'empathy',
    fig: "一張共情圖",
  },
  {
    kicker: "B1.1 · IB Design Technology", title: "以使用者為中心的設計", sub: "每一步都有使用者參與",
    body: `
      <p class="lede"><b>以使用者為中心的設計</b>（UCD）是這樣一種方法：使用者的需要、能力與情境驅動每一個決定，使用者從頭到尾都參與，而不是只在最後。</p>
      <p>它的國際標準（ISO 9241-210）列出了四項活動，循環往復：</p>
      ${tbl(['activity', "發生了什麼"], M.UCD.map(([a, b]) => [a, b]))}
      <p>它的原則：設計以對使用者、任務與環境的明確理解為基礎；使用者全程參與；設計由與使用者的評價來驅動與完善；過程是<b>迭代</b>的；它關注整個使用者體驗；團隊匯集多個學科。</p>
      <p>目的是<b>可用性</b>：指定的使用者使用產品達成指定目標的程度，體現在<b>有效性</b>（他們做得到嗎?）、<b>效率</b>（花多少力氣與時間?）與<b>滿意度</b>（他們感覺如何?）上。</p>
      <p>圖中，每轉一圈，評價都發現握力弱的使用者仍然吃力，於是水壺的握把變得更粗。迭代在達到要求時停止，而不是在設計師喜歡這個結果時。</p>`,
    cam: { target: [ST.ucd, 0, 0], az: 0, el: 4, dist: 54 }, lit: 'token', look: {}, scene: 'ucd',
    fig: "以使用者為中心的設計循環",
  },
  {
    kicker: "C1.2 · IB Design Technology", title: "包容性設計", sub: "讓儘可能多的人能夠使用",
    body: `
      <p class="lede"><b>包容性設計</b>使主流的產品與環境能被儘可能多的人合理地使用，無論他們的年齡、能力或處境如何，而不需要特別的改裝。</p>
      <p>它不同於<i>為</i>殘障而設計（為某一群體設計的專門產品，常常帶有醫療的外觀），也不同於事後再加上的<b>輔助技術</b>。殘障可以是永久的（一隻手臂）、暫時的（手臂骨折）或情境性的（抱著嬰兒的家長），所以為兩端的人設計會讓每個人受益。<b>通用設計的七項原則</b>（梅斯等人，1997）：</p>
      ${tbl(['principle', 'meaning'], M.UD.map(([a, b]) => [a, b]))}
      <p><b>無障礙</b>是可度量的部分：有特定損傷的人能不能使用這件產品，常由法律與標準規定。</p>
      <p><b>例子。</b>通向一個高 ${R.rise} mm 平臺的坡道，取通常的最大坡度 1 : ${R.slope}，需要水平長度 ${R.rise} × ${R.slope} = ${R.run} mm，坡度為 tan<sup>−1</sup>(1/${R.slope}) = ${f(R.angle, 2)}°，表面長 ${r0(R.length)} mm。旁邊的 ${R.steps} 級臺階更短，但把輪椅使用者排除在外，而坡道也方便嬰兒車、手推車與疲憊的雙腿。</p>`,
    cam: { target: [ST.ramp, 1.2, 0], az: 22, el: 20, dist: 56 }, lit: 'ramp', look: {}, scene: 'ramp',
    fig: "一個坡道與臺階",
  },
  {
    kicker: "C1.3 · IB Design Technology HL", title: "超越可用性", sub: "愉悅與情感",
    body: `
      <p class="lede">一件產品可以好用、容易使用，卻仍然不被喜愛。帕特里克·喬丹的<b>使用者需求層次</b>（2000）把<b>功能性</b>放在底層，<b>可用性</b>在它之上，<b>愉悅</b>在頂端：一旦產品能用、好用，人們就希望它帶來愉悅。</p>
      <p>喬丹描述了產品能給予的<b>四種愉悅</b>，這裡以水壺為例：</p>
      ${tbl(['pleasure', 'from', "一個能帶來愉悅的水壺"], M.PLEASURES.map(([a, b, c]) => [`<b>${a}愉悅</b>`, b, c]))}
      <p>唐納德·諾曼的<b>情感化設計</b>（2004）描述了人們做出反應的三個層次：<b>本能層</b>（對外觀、手感與聲音的即時反應）、<b>行為層</b>（使用的體驗）與<b>反思層</b>（意義、自我形象、記憶）。同一件產品可能在一個層次上令人欣喜，在另一個層次上令人擾火。</p>
      <p>愉悅是主觀的，取決於文化、年齡與個性，所以要與使用者一起研究：情感反應的評分量表、關於依戀的訪談，以及觀察人們保留、修理與炫耀什麼。人們依戀的產品會被用得更久，這就把愉悅與可持續性聯繫了起來。</p>`,
    cam: { target: [ST.pleasure, 3.0, 0], az: 0, el: 20, dist: 38 }, lit: 'pleasure', look: {}, scene: 'pleasure',
    fig: "喬丹的層次與四種愉悅",
  },
];

const pf = s => M.pct(M.seatP(M.U(s, 'seat')), P);
export const PLATES = {
  row: { text: "一個假想人群中的七位男士，身高處於第 1、5、25、50、75、95 與 99 百分位。淡色的兩位在第 5–95 百分位範圍之外。", facts: () => M.ROW.map(p => [`${p}th`, `${r0(M.pct(p, S))} mm`]) },
  range: { text: "第 5 到第 95 百分位：人群的中間 90%，是大多數產品設計所要適合的範圍。", facts: () => [['5th', `${r0(M.P5)} mm`], ['95th', `${r0(M.P95)} mm`]] },
  stature: { text: "身高：赤腳、直立時，從地面到頭頂的垂直距離。", facts: s => { const p = M.ROW[M.cycle(s, 'crowd', M.ROW.length).k]; return [['percentile', `${p}th`], ['stature', `${r0(M.pct(p, S))} mm`]]; } },
  body: { text: "同一人群中第 50 百分位的男士，他的比例取自人體測量學的教材。", facts: () => [['stature', `${r0(B.stature)} mm`]] },
  static: { text: "靜態資料：在身體靜止、保持標準姿勢時測量。", facts: () => [["眼睛高度", `${r0(B.eye)} mm`], ["肩高", `${r0(B.shoulder)} mm`], ["肘高", `${r0(B.elbow)} mm`]] },
  reach: { text: "動態資料：伸直的手臂從肩部向前向上擺動的夠取範圍。", facts: s => [["當前握持高度", `${r0(M.gripAt(M.armAngle(M.U(s, 'measure'))))} mm`], ["垂直握持高度", `${r0(B.reachUp)} mm`]] },
  normal: { text: "人群身高的常態曲線：曲線的高度表示每個 10 mm 區間內的男性所佔的比例。", facts: () => [['mean', `${S.mu} mm`], ["標準差", `${S.sd} mm`]] },
  band: { text: "第 5 到第 95 百分位，塗色：曲線下面積的 90%。", facts: () => [['5th', `${r0(M.P5)} mm`], ['95th', `${r0(M.P95)} mm`], ['z', `±${f(M.Z95, 3)}`]] },
  marker: { text: "一個掃過人群的百分位：p% 的男性比這個身高矮。", facts: s => { const p = M.sweep(M.U(s, 'curve'), 1.5, 98.5), x = M.pct(p, S); return [['percentile', `${f(p, 0)}th`], ['stature', `${r0(x)} mm`], ['z', f((x - S.mu) / S.sd, 2)]]; } },
  man: { text: "一位與標記等高的男士，大部分時間處於第 5 與第 95 百分位線之間。", facts: s => [['stature', `${r0(M.pct(M.sweep(M.U(s, 'curve'), 1.5, 98.5), S))} mm`]] },
  chair: { text: "底座與外層氣柱，固定不動。", facts: () => [] },
  seatpan: { text: "座板與靠背，透過氣壓桿升降，以適合使用者。", facts: s => [["座椅高度", `${r0(pf(s) + M.SHOE)} mm（穿鞋）`], ['range', `${r0(M.SEAT_LO)}–${r0(M.SEAT_HI)} mm`]] },
  user: { text: "膕窩高從第 5 到第 95 百分位的使用者依次坐下。", facts: s => [['percentile', `${f(M.seatP(M.U(s, 'seat')), 0)}th`], ["膕窩高度", `${r0(pf(s))} mm`]] },
  limits: { text: "第 5 與第 95 百分位的膕窩高：調節範圍的兩端，尚未加鞋子餘量。", facts: () => [['5th', `${r0(M.POP5)} mm`], ['95th', `${r0(M.POP95)} mm`], ['travel', `${r0(M.SEAT_RANGE)} mm`]] },
  workstation: { text: "常見高度的桌子與椅子。", facts: () => [['seat', `${M.DESK.seat} mm`], ['desk', `${M.DESK.desk} mm`]] },
  sitter: { text: "一位坐著的第 50 百分位男士。當螢幕太低、僅靠眼睛夠不著時，他會低頭。", facts: () => [["坐姿眼高", `${r0(M.DESK.eye)} mm`]] },
  screen: { text: "螢幕：先是桌上的筆記型電腦，然後是用支臂抬高的顯示器。", facts: () => M.SCREENS.map(s => [s.name, `高 ${s.c} mm，距離 ${s.d} mm`]) },
  sight: { text: "視線，以及測量視線所依據的水平線。", facts: () => [['laptop', `低於水平 ${f(M.GAZE.laptop, 1)}°`], ['monitor', `低於水平 ${f(M.GAZE.monitor, 1)}°`], ["頸部力矩，筆記型電腦", `${f(M.neckMoment(M.bow(M.GAZE.laptop)), 2)} N m`]] },
  hob: { text: "一個有四個爐眼、呈正方形排列的爐台。", facts: () => [] },
  knobs: { text: "四個旋鈕：先排成一排，然後擺成與爐眼匹配的方形（自然映射）。", facts: s => [['layout', M.U(s, 'mapping') < 0.46 || M.U(s, 'mapping') > 0.96 ? "一排：需要標籤" : "映射：一目了然"]] },
  link: { text: "旋鈕控制哪個爐眼。", facts: () => [] },
  answers: { text: `對一個李克特題目的回答，逐個到來（假想的 ${M.N} 位使用者的調查）。`, facts: s => { const c = M.countsAt(M.arrived(M.U(s, 'survey'))); return c.map((n, i) => [`${i + 1}: ${M.LIKERT[i]}`, `${n}`]); } },
  mean: { text: "到目前為止回答的平均值。對順序資料，中位數更穩妥。", facts: () => [['mean', f(M.MEAN, 3)], ['median', `${M.MEDIAN}`], ['mode', `${M.MODE}`]] },
  map: { text: "一張共情圖：圍繞使用者的“說”“想”“做”和“感受”。", facts: () => [] },
  persona: { text: `${M.PERSONA.name}，使用者角色：虛構的，但由調研構建。`, facts: () => [['age', `${M.PERSONA.age}`], ['about', M.PERSONA.about], ['goal', M.PERSONA.goal]] },
  notes: { text: "來自訪談與觀察的筆記，每條分到一個象限。", facts: () => M.QUADS.map(q => [q, `${M.NOTES.filter(n => n[0] === q).length} notes`]) },
  loop: { text: "以使用者為中心的設計的四項活動（ISO 9241-210），構成一個循環。", facts: () => M.UCD.map(([a], i) => [`${i + 1}`, a]) },
  token: { text: "設計團隊在循環中所處的位置。", facts: s => { const { k, u } = M.cycle(s, 'ucd', M.LAPS); return [['iteration', `${k + 1} of ${M.LAPS}`], ['activity', M.UCD[Math.min(3, Math.floor(u * 4))][0]]]; } },
  product: { text: "正在設計的水壺。每次評價之後，它的手柄就加粗（誇張繪製）。", facts: () => [] },
  ground: { text: "地面與它上方的平臺。", facts: () => [['rise', `${R.rise} mm`]] },
  ramp: { text: `1 ： ${R.slope} 的坡道，輪椅使用者通常的最大坡度。`, facts: () => [['run', `${R.run} mm`], ['angle', `${f(R.angle, 2)}°`], ['length', `${r0(R.length)} mm`]] },
  steps: { text: "通向同一平臺的臺階：更短，但把輪椅使用者排除在外。", facts: () => [['risers', `${R.steps} × ${R.step} mm`]] },
  wheelchair: { text: "一位輪椅使用者，上坡道再下來。", facts: () => [] },
  need0: { text: "功能性：產品做它該做的事。", facts: () => [] },
  need1: { text: "可用性：使用有效、高效、令人滿意。", facts: () => [] },
  pleasure: { text: "愉悅：喬丹層次的頂端，只有在下面兩層都滿足之後才能達到。", facts: () => [] },
  four: { text: "依次介紹喬丹的四種愉悅。", facts: s => { const p = M.PLEASURES[M.cycle(s, 'pleasure', 4).k]; return [[`${p[0]}-pleasure`, p[1]], ['example', p[2]]]; } },
};
