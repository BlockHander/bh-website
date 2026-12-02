// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const f1 = x => x.toFixed(1), pc = x => `${x.toFixed(1)}%`;
const T = M.TRUE_P, E = M.MOE, PS = M.PHAT.sample, PB = M.PHAT.bias;
const miss = PS.findIndex(p => Math.abs(p - T) > E);
const trust = y => M.TRUST.find(([x]) => Math.floor(x) === y)[1];
const W = M.WORD, R = M.ROUNDS;
const moeRow = `<table class="data"><tr><th>樣本數 <i>n</i></th>${M.MOEN.marks.map(n => `<td>${n.toLocaleString('en-US')}</td>`).join('')}</tr><tr><th>誤差範圍</th>${M.MOEN.marks.map(n => `<td>±${f1(M.moe(n))}</td>`).join('')}</tr></table>`;
const splitTable = `<table class="data"><tr><th></th>${['national', 'states', 'private'].map(h => `<th>${h}</th>`).join('')}</tr>${M.SPLIT.map(s => `<tr><th>${s.name}</th>${s.n.map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}</table>`;
// Adam Smith, The Wealth of Nations (1776), quoted from the Project Gutenberg text (ebook 3300)
const SMITH1 = "我們期待有晚餐吃,靠的不是屠夫、釀酒師或麵包師的仁慈,而是他們對自身利益的考量。";
const SMITH2 = "他只想著自己的利益;在這件事上,就像在許多其他情況下一樣,他被一隻看不見的手引導,去促成一個並非出自他本意的目的。";

export const PAGES = [
  {
    kicker: "第 4 章", title: "美國的政治意識形態與信念", sub: "美國人相信什麼、如何形成這些信念,以及我們如何得知",
    body: `
      <p class="lede">民意是大眾對政府與政治的看法。政治意識形態是一套關於政府該做什麼的一致信念。</p>
      <p>沒有人能詢問每一位選民,所以民意是透過詢問少數人來測量的。圖中是一個假設的選民群體,共 ${M.N_POP.toLocaleString('en-US')} 位選民,每人一顆球;紅色的球表示贊成總統的工作表現,共 ${pc(T)} 顆。民調人員隨機抽出其中 ${M.POLL.n} 位,把他們分類放進托盤,並報告贊成者所占的比例。</p>
      <p>每個樣本都會因為純粹的機率而與真實值有些偏差。反覆抽樣後,這些估計值會聚集在 ${pc(T)} 附近,其中 ${M.POLL.k} 個裡有 ${M.HITS.sample} 個落在距離它 ±${f1(E)} 個百分點的範圍內,即藍色陰影帶。這個 ±${f1(E)} 就是民調的<b>誤差範圍</b>。</p>
      <p>本章從大多數美國人共有的價值觀(4.1)以及其中一項價值背後亞當·斯密的經濟思想開始。接著探討人們如何形成自己的信念(4.2 至 4.4)、民調如何測量民意以及如何評斷民調(4.5、4.6),以及自由派、保守派和自由意志主義的意識形態如何塑造政黨及其經濟與社會政策(4.7 至 4.10)。</p>`,
    cam: { target: [ST.sample - 1.5, -0.4, 0], az: -6, el: 20, dist: 41 }, lit: 'estimates', look: {}, scene: 'sample',
    fig: "隨機樣本及其誤差範圍",
  },
  {
    kicker: '4.1', title: "美國人對政府的態度", sub: "共同的核心價值,有不同的解讀",
    body: `
      <p class="lede">大多數美國人共有一組<b>核心價值</b>。但對於這些價值要求政府做什麼,他們意見不一。</p>
      <p>AP 課程架構列出四項:</p>
      <ul>
        <li><b>個人主義</b>:每個人都能透過自己的選擇來塑造自己的人生與命運。</li>
        <li><b>機會平等</b>:所有人都有平等的競爭機會。這不是<i>結果</i>的平等:比賽的起點公平,但不必以平手收場。</li>
        <li><b>自由企業</b>:追求自利、競爭、資源的有效配置,以及政府對市場的有限管制,正如亞當·斯密在《國富論》(<i>The Wealth of Nations</i>)中所主張的(見下一頁)。</li>
        <li><b>法治</b>:每個人,即使是掌權者,都必須遵守同樣的法律,也要對同樣的法律負責。在 <i>United States v. Nixon</i>(1974)一案中,最高法院一致裁定總統必須交出水門案錄音帶。</li>
      </ul>
      <p>這些價值建立在憲法所內含的<b>有限政府</b>理念之上(第 1 章):政府的權力是列舉的、分立的,也受到制衡。</p>
      <p>對同一項價值的不同<b>詮釋</b>,會導致對政府的不同看法。對一位公民來說,機會平等意味著政府應該資助學校和職業訓練,讓每個人站在同樣的起跑線上;對另一位公民來說,則意味著政府只應移除法律上的障礙,然後退到一旁。兩人主張的是同一項價值。考題常常描述這樣的情境,並問它反映的是哪一項價值。</p>`,
    cam: { target: [ST.values, 0.2, 0], az: -10, el: 10, dist: 37 }, lit: 'free', look: {}, scene: 'values',
    fig: "四大核心價值",
  },
  {
    kicker: '4.1', title: "亞當·斯密與自由企業", sub: "自利與競爭,由一隻看不見的手引導",
    body: `
      <p class="lede">在《國富論》(<i>The Wealth of Nations</i>,1776)中,蘇格蘭哲學家亞當·斯密主張,讓一個國家富裕的是自由市場,而不是政府的指揮。</p>
      <p>交易靠<b>自利</b>運作。出自第一篇第二章:</p>
      <blockquote>「${SMITH1}」</blockquote>
      <p><b>競爭</b>讓自利不致失控。在圖中(價格為假設),麵包店 A 開價每條 $${M.MKT.pHigh.toFixed(2)},而麵包店 B 只收 $${M.MKT.pB.toFixed(2)}。顧客都去 B。為了把顧客搶回來,A 必須把價格降到 $${M.MKT.pB.toFixed(2)}。沒有任何官員訂定價格:每位麵包師為了獲利,最後都把顧客服務得很好。勞力、麵粉和烤爐流向最能善用它們的人:這就是<b>資源的有效配置</b>。</p>
      <p>出自第四篇第二章,談一位商人投資他的資本:「${SMITH2}」</p>
      <p>斯密並不是主張沒有政府。在第四篇第九章,他給君主三項職責:抵禦其他國家、「嚴正的司法管理」(法院與法治),以及興辦某些私人不會建造的公共工程與機構。除此之外,他主張<b>政府對市場的有限管制</b>。</p>
      <p>斯密的原則界定了<b>自由企業</b>,這是核心價值之一。保守派和自由意志主義者最倚重這些原則;自由派接受市場,但主張更多管制來矯正市場失靈(4.9)。</p>`,
    cam: { target: [ST.market, -0.4, 0], az: -6, el: 18, dist: 38 }, lit: 'bakeryA', look: {}, scene: 'market',
    fig: "由競爭決定價格",
  },
  {
    kicker: '4.2', title: "政治社會化", sub: "人們如何形成自己的政治信念",
    body: `
      <p class="lede"><b>政治社會化</b>是個人形成政治信念、價值觀、意見與行為的過程。</p>
      <p>沒有人一出生就有意識形態。它是從一個人周圍的<b>社會化媒介</b>學來的,也就是圖中的各個圓環:</p>
      <ul>
        <li><b>家庭</b>:最早,通常也最強,尤其是對政黨認同。孩子長大後,往往與父母支持同一個政黨。</li>
        <li><b>學校</b>:公民課、效忠誓詞、學生自治,以及養成遵守規則與參與選舉的習慣。</li>
        <li><b>同儕</b>:朋友與同事,在青少年期與成年期更重要。</li>
        <li><b>媒體</b>:新聞、娛樂與社群媒體;人們愈來愈會選擇與自己看法相符的來源。</li>
        <li><b>社會環境</b>,包括公民團體與宗教組織:教會、童軍團、工會、社團。</li>
      </ul>
      <p>這張圖追蹤一個人從 ${M.SOC.a0} 歲到 ${M.SOC.a1} 歲。每個藍色訊息的大小,代表該媒介在那個年齡發聲的強度:家庭在早期最響亮,同儕與媒體在後期,而在 20 歲時,一場重大<b>事件</b>(4.4)帶來一陣高峰。</p>
      <p>社會化也在國家的尺度上運作。美國的政治文化由其民主理想、原則與核心價值所界定,並透過<b>全球化</b>(貿易、旅行、移民、網際網路),既影響了其他國家的價值觀,也受其影響。</p>`,
    cam: { target: [ST.social, -1.4, 0], az: -4, el: 34, dist: 38 }, lit: 'person', look: {}, scene: 'social',
    fig: "社會化的媒介",
  },
  {
    kicker: '4.3', title: "意識形態的變化", sub: "世代效應與生命週期效應",
    body: `
      <p class="lede">兩個社會因素會影響一個人的意識形態如何發展:他們何時出生,以及他們處於人生的哪個階段。</p>
      <ul>
        <li><b>世代效應</b>:同一年齡層的人共同的經歷。年輕時遇上的事件,可能使整個世代終生帶有印記。在經濟大蕭條與新政時期成年的美國人,之後數十年都偏向民主黨。</li>
        <li><b>生命週期效應</b>:一個人在人生不同階段遇到的經歷:第一份工作、繳稅、買房、養育子女、靠社會安全與聯邦醫療保險退休。不論哪個世代,關心的事都會隨階段而改變。</li>
      </ul>
      <p>這張圖是假設性的。自稱保守派的比例,對所有人來說都隨年齡緩慢上升:這是生命週期效應。在 ${M.COH.event} 年發生一場重大事件。對於 ${M.COH.A} 年出生、當時 ${M.COH.event - M.COH.A} 歲的人,這只是短暫的下降,他們的看法隨後恢復。對於 ${M.COH.B} 年出生、當時 ${M.COH.event - M.COH.B} 歲的人,紅色曲線在他們餘生都低了 ${M.COH.shift} 個百分點:這是世代效應。</p>
      <p>要分辨兩者,就比較<i>相同年齡</i>的各個世代群體。如果一個群體只在年輕時不同,之後趨於一致,那是生命週期效應。如果某個世代在每個年齡都維持不同,那就是世代效應。考試的資料題常出現這類圖:先描述趨勢,再說明它顯示的是哪一種效應。</p>`,
    cam: { target: [ST.cohort, 0, 0], az: -4, el: 4, dist: 29 }, lit: 'cohortB', look: {}, scene: 'cohort',
    fig: "兩個世代群體逐漸變老",
  },
  {
    kicker: '4.4', title: "政治事件與意識形態", sub: "戰爭、醜聞、攻擊與危機",
    body: `
      <p class="lede">重大政治事件會影響個人的政治態度,這就是政治社會化的作用;而社會化反過來又塑造意識形態。</p>
      <p>這張圖是真實的。自 1958 年起,調查就一直詢問美國人,他們多常信任華盛頓的政府會做正確的事。紅線是回答「幾乎總是」或「大部分時候」的比例。</p>
      <ul>
        <li>${trust(1958)}% 在 ${M.TRUST_FIRST.year} 年,${M.TRUST_PEAK.v}% 在 ${M.TRUST_PEAK.year} 年。接著是越戰、都市動亂與<b>水門案</b>:1974 年為 ${trust(1974)}%,1980 年為 ${trust(1980)}%。</li>
        <li>部分回升:1984 年為 ${trust(1984)}%,2000 年為 ${trust(2000)}%。</li>
        <li><b>九月 11 日事件</b>後出現了團結在國旗之下的現象:蓋洛普測得 ${M.GALLUP_2001.v}%(${M.GALLUP_2001.when} 年),2002 年選舉調查為 ${trust(2002)}%。</li>
        <li>隨著伊拉克戰爭與 2008 年<b>金融危機</b>一路下滑:2008 年為 ${trust(2008)}%。2012 年以來一直停留在 20% 左右;${M.TRUST_LAST.v}% 在 ${M.TRUST_LAST.when} 年。</li>
      </ul>
      <p>事件對人們的影響並不均等。在水門案期間成年的一代,很早就學會了不信任(世代效應,4.3)。醜聞或戰爭也可能撼動整個政黨:越戰在 1968 年使民主黨分裂。</p>
      <p>留意資料的限制。這些數值來自不同的機構:到 2012 年為止是美國全國選舉研究,之後是皮尤研究中心,該中心自 2020 年起採用網路調查。資料來源:皮尤研究中心,〈Public Trust in Government: 1958–2025〉(2025 年 12 月)。</p>`,
    cam: { target: [ST.trust, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'trustline', look: {}, scene: 'trust',
    fig: "1958 年以來對政府的信任",
  },
  {
    kicker: '4.5', title: "衡量民意", sub: "科學民調",
    body: `
      <p class="lede"><b>科學民調</b>是向精心挑選的樣本提出措辭謹慎的問題,並只報告資料所能支持的結論。</p>
      <p>AP 課程架構列出四種類型:</p>
      <ul>
        <li><b>意見民調</b>測量對各項議題的意見:對總統的支持度、對某項法案的支持。</li>
        <li><b>基準民調</b>建立對某位候選人的基準看法,通常在競選開始時進行。</li>
        <li><b>追蹤民調</b>追蹤競選期間人們對候選人看法的變化,每隔幾天就詢問一組新的樣本。</li>
        <li><b>出口民調</b>在選民離開投票所時訪問他們,以了解他們為什麼這樣投票。(入口民調則是在選民抵達時做同樣的事,例如愛荷華州的黨團會議。)</li>
      </ul>
      <p>核心是<b>隨機樣本</b>:母體中的每個成員被選中的機會均等,因此樣本具有<b>代表性</b>。一項隨機抽取約 1,000 名成年人的<b>大規模調查</b>,就能描述擁有超過 250 million 名成年人的全國。<b>焦點團體</b>是十幾個人與主持人交談,能顯示人們為什麼這樣想,但規模太小、也太過人為挑選,無法衡量有多少人這樣想。</p>
      <p>即使是完美的隨機樣本也會有一點誤差:<b>抽樣誤差</b>。圖中抽取了 ${M.POLL.k} 個大小為 ${M.POLL.n} 的隨機樣本;它們的範圍從 ${pc(Math.min(...PS))} 到 ${pc(Math.max(...PS))},圍繞著真實的 ${pc(T)}。第 ${miss + 1} 個樣本(${pc(PS[miss])})落在區間之外:大約每 20 個樣本就有 1 個如此。</p>`,
    cam: { target: [ST.sample - 1.4, -0.4, 0], az: 14, el: 16, dist: 46 }, lit: 'draw', look: {}, scene: 'sample',
    fig: "每個樣本都略有偏差",
  },
  {
    kicker: '4.5', title: "誤差範圍", sub: "隨機樣本可能偏差多遠",
    body: `
      <p class="lede"><b>誤差範圍</b>說明,僅因抽樣而造成的民調結果,可能與真實情況相差多遠。</p>
      <p>民調機構報告的是 95% 的誤差範圍:每 100 個樣本中,有 95 個的結果會落在其內。對於來自 <i>n</i> 個人的隨機樣本所得的百分比,它最大可能是</p>
      <div class="eq">誤差範圍 = ±1.96 × √(0.25 / <i>n</i>) ≈ ±1 / √<i>n</i></div>
      ${moeRow}
      <p>一項 1,000 人的全國民調,誤差為 ±${f1(M.moe(1000))} 個百分點。樣本越大越有幫助,但效果很慢:要讓誤差範圍減半,樣本得增為四倍。圖中,當樣本塔從 ${M.MOEN.lo} 增加到 ${M.MOEN.hi.toLocaleString('en-US')} 位受訪者時,${M.MOEN.phat}% 結果周圍的區間從 ±${f1(M.moe(M.MOEN.lo))} 縮小到 ±${f1(M.moe(M.MOEN.hi))}。母體大小幾乎沒有影響:1,000 個人描述一座城市或一個國家,效果大致相同。</p>
      <p>要連同誤差範圍一起解讀結果。如果 1,000 人的民調中,候選人 A 為 48%,B 為 46%,那 2 個百分點的領先比誤差範圍還小:這場選戰是<b>統計上的平手</b>,勝負難料。(兩位候選人之間<i>差距</i>的誤差範圍,比任何一方的支持率誤差都更大。)</p>
      <p>誤差範圍只涵蓋抽樣誤差。對於有偏誤的樣本、帶有傾向的問題或不誠實的回答,它完全沒有說明:見接下來的兩頁。</p>`,
    cam: { target: [ST.moe - 1.4, 0, 0], az: -6, el: 6, dist: 43 }, lit: 'interval', look: {}, scene: 'moe',
    fig: "樣本增為四倍,誤差範圍減半",
  },
  {
    kicker: '4.6', title: "評估民調資料:誰被問到", sub: "偏誤樣本",
    body: `
      <p class="lede">民調的好壞取決於樣本。一個系統性地遺漏某些人的樣本是<b>有偏的</b>,再大的樣本數也無法補救。</p>
      <p>這張圖是同一個假設的選民群體,用便宜的方式做民調:只有部分人看得到並回答的<b>自願參加</b>線上民調,即藍色長條。這些選民的支持度較低:${pc(M.OPTIN_P)},而整體為 ${pc(T)}。二十個大小為 ${M.POLL.n} 的自願參加樣本緊密聚集在 ${pc(M.OPTIN_P)} 附近。全部 ${M.POLL.k} 個都與真實值相差遠超過誤差範圍,而落在區間內的有 ${M.HITS.bias} 個。很精確,但是錯的。</p>
      <p>經典案例是 1936 年。《<i>Literary Digest</i>》寄出約 10 million 張選票,名單大多取自有車者、電話用戶和自己的讀者,回收約 2.4 million 張。它預測阿爾夫·蘭登會擊敗富蘭克林·羅斯福。結果羅斯福贏得 60.8% 的普選票和 48 州中的 46 州。樣本雖然龐大,但名單偏向大蕭條時期較富裕的美國人,而且選擇回覆的人也不具代表性。</p>
      <p>要留意:</p>
      <ul>
        <li><b>自我選擇的樣本</b>:電話叩應、網站和社群媒體民調只聽得到選擇回答的人,通常是動機最強的人。</li>
        <li><b>無回應</b>:如果拒絕回答的人與回答的人不同,隨機樣本就會變成有偏的樣本。優良的民調機構會對結果加權,使其符合母體已知的組成。</li>
        <li><b>母體是誰?</b>所有成年人、登記選民和可能投票的選民,可能給出不同的答案。</li>
      </ul>`,
    cam: { target: [ST.bias - 2.0, -0.6, 0], az: 4, el: 22, dist: 39 }, lit: 'reach', look: {}, scene: 'bias',
    fig: "自願參與的民調會漏掉一些人",
  },
  {
    kicker: '4.5–4.6', title: "評估民調資料:問了什麼,又宣稱了什麼", sub: "措辭、信度與真實性",
    body: `
      <p class="lede">採用<b>中立的措辭</b>,也就是具體而不帶偏見的用語,民調會更精確。字詞的小小改變,就能讓大量的答案轉向。</p>
      <p>General Social Survey 長期以來,對一半的樣本詢問「福利」支出,對另一半詢問「對窮人的援助」。認為對窮人的援助花得太少的人多得多。圖中(假設的人數),${W.n} 人中有 ${W.yesA} 人對第一種措辭回答太少,對第二種措辭則有 ${W.yesB} 人,是同一批人在兩座塔之間移動。<b>誘導式問題</b>(「你不同意……嗎?」)或片面的資訊會刻意造成同樣的效果;<b>推銷式民調</b>則是偽裝成民調的競選廣告。</p>
      <p>可以從以下幾點判斷民調的說法:</p>
      <ul>
        <li><b>信度</b>:同樣的方法會得到一致的結果嗎?查看對同一問題的其他民調。</li>
        <li><b>真實性</b>:受訪者說的是實話嗎?人們會誇大報告投票等受社會認可的行為。</li>
        <li><b>準確報導</b>:標題是否符合資料,並註明誤差範圍與樣本?</li>
      </ul>
      <p>民調之所以重要,是因為民意是政治影響力的來源:候選人用它來規劃策略,國會議員用它來判斷某項議題的支持度。民調也可能誤導。1980 年的民調顯示選情接近;Ronald Reagan 卻以約 10 個百分點擊敗 Jimmy Carter。2016 年全國民調接近 Hillary Clinton 以 2 個百分點贏得的普選票結果,但 Michigan、Pennsylvania 和 Wisconsin 的州民調,沒有料到 Donald Trump 在當地的險勝,也因此錯失了選舉人團的結果。</p>`,
    cam: { target: [ST.wording, 0, 0], az: -6, el: 12, dist: 28 }, lit: 'card', look: {}, scene: 'wording',
    fig: "同一群人,不同的措辭",
  },
  {
    kicker: '4.7', title: "政黨的意識形態", sub: "自由派、保守派與自由意志主義",
    body: `
      <p class="lede"><b>政治意識形態</b>一再回答同一個問題:政府應該做多少,又該做在哪裡?</p>
      <p>兩個面向就能將大多數美國人分類。橫向是政府在<b>經濟</b>上的角色;前後向是政府在<b>個人與社會生活</b>中的角色。</p>
      <ul>
        <li><b>自由派</b>主張政府在經濟上多採取行動(管制、社會福利方案、對高所得者課稅)以促進平等,並主張政府少管制個人行為。</li>
        <li><b>保守派</b>主張政府少介入經濟(較低稅率、較少管制、自由市場),並更支持傳統價值與社會秩序。</li>
        <li><b>自由意志主義者</b>主張在兩方面政府都應少介入:自由市場與最大的個人自由,政府僅限於保護財產與個人權利。</li>
      </ul>
      <p><b>民主黨</b>的政綱大致更接近自由派的立場,<b>共和黨</b>的政綱則更接近保守派的立場。自由意志主義者有自己的小黨,不過許多人投給共和黨。政黨政綱會影響政策辯論:它們列出各黨要推動的議題與解決方案。</p>
      <p>在圖中,每個議題都會抬高回答「是」的選民。「${M.ISSUES[0].q}」抬高左側,「${M.ISSUES[1].q}」抬高後方,「${M.ISSUES[2].q}」抬高右側。自由派與自由意志主義者在一些社會議題上看法一致,保守派與自由意志主義者則在許多經濟議題上一致。這張圖是簡化的示意;真實的選民沒有這麼整齊,許多人是沒有一貫意識形態的中間派。</p>`,
    cam: { target: [ST.ideo - 0.4, -1.0, 0.3], az: -8, el: 38, dist: 34 }, lit: 'dem', look: {}, scene: 'ideo',
    fig: "意識形態的兩個維度",
  },
  {
    kicker: '4.8', title: "意識形態與政策制定", sub: "誰參與,以及自由與秩序的拉鋸",
    body: `
      <p class="lede">由於美國是民主國家,社會多元,公共政策在任何時候都反映<b>選擇參與</b>的公民的態度與信念。</p>
      <p>在這張圖(假設性的)中,較年輕的公民偏自由派,較年長的偏保守派。年長的美國人投票率高出許多,所以選民群體(上層的架子)比全體公民更保守。政策(紅色指針)跟隨投票的人。隨著青年投票率在 ${Math.round(100 * M.TO.youngLo)}% 與 ${Math.round(100 * M.TO.youngHi)}% 之間擺動,指針也跟著移動。會投票的群體得到政策;像社會安全這類針對年長美國人的方案很難削減,部分原因就在這裡。</p>
      <p>美國政策中還有第二條脈絡:在<b>個人自由</b>與政府促進<b>穩定與秩序</b>的努力之間取得平衡。</p>
      <ul>
        <li>九月 11 日事件後,《<b>愛國者法案</b>》(2001 年)以安全之名擴大了政府的監控權力。《<b>美國自由法案</b>》(2015 年)終結了國家安全局大量蒐集美國人通話紀錄的做法,使天平回頭偏向自由。</li>
        <li>《<b>個人責任與就業機會調和法案</b>》(1996 年)以給各州的整筆補助款與工作要求取代了福利的法定權利:由共和黨國會通過,民主黨總統簽署。</li>
        <li>關於《夢想法案》、官方國語,以及多元文化主義對同化的辯論,都環繞著一個問題:是什麼讓多元的社會凝聚在一起。</li>
      </ul>
      <p>隨著這些價值被賦予不同的權重,也隨著參與的公民不同,政策會隨時間改變。</p>`,
    cam: { target: [ST.turnout - 1.2, 0.4, 0], az: -6, el: 12, dist: 42 }, lit: 'policy', look: {}, scene: 'turnout',
    fig: "政策跟隨選民",
  },
  {
    kicker: '4.9', title: "意識形態與經濟政策", sub: "管制,以及凱因斯式與供給面財政政策之爭",
    body: `
      <p class="lede">各種意識形態對政府在<b>管制市場</b>中的角色看法不同:自由派主張更多管制,保守派主張較少,自由意志主義者則認為除了保護財產權與自願交易之外,幾乎不該有管制。</p>
      <p>最低工資是常見的例子。自由派傾向主張提高最低工資,以改善低薪勞工的處境;保守派與自由意志主義者則傾向反對,認為這會增加成本,使雇主少雇用人。遺產稅(繼承稅)也是如此:自由派為它辯護,認為它能限制繼承造成的不平等;保守派則稱它是對儲蓄與家族企業課徵的「死亡稅」。</p>
      <p><b>財政政策</b>,也就是課稅與支出,由國會與總統制定。有兩種主張:</p>
      <ul>
        <li><b>凱因斯學派</b>(源自約翰·梅納德·凱因斯):在不景氣時,政府應增加支出或減稅來提振需求,即使必須舉債。花出去的每一塊錢都會成為某人的所得,其中一部分又會被花掉。在圖中(假設情境),${f1(R[0])} 的支出變成 ${R.slice(1).map(f1).join(', then ')}:每一輪都在縮小,但加總起來,趨近於 ${M.FIS.inject} × ${M.MULT} = ${M.FIS.inject * M.MULT}。2009 年的《美國復甦與再投資法》(American Recovery and Reinvestment Act)就是凱因斯式的做法,通過時估計支出與減稅共 $787 billion(國會預算辦公室後來估計約為 $830 billion)。自由派通常支持這種做法。</li>
        <li><b>供給面</b>:降低稅率(尤其是所得與投資的稅率)並減少管制,讓人們更願意工作、儲蓄與投資;經濟的產能因而成長(紅色堆疊)。支持者認為,成長能彌補大部分流失的稅收。隆納·雷根的 1981 年《經濟復甦租稅法》(Economic Recovery Tax Act)把最高所得稅率從 70% 降到 50%。保守派通常支持這種做法。</li>
      </ul>
      <p>兩者都是財政政策:差別在於是透過<i>需求</i>,還是透過<i>生產誘因</i>來運作。</p>`,
    cam: { target: [ST.fiscal, -1.0, 0.3], az: -4, el: 28, dist: 50 }, lit: 'supply', look: {}, scene: 'fiscal',
    fig: "兩種財政政策理論",
  },
  {
    kicker: '4.9', title: "貨幣政策與聯準會", sub: "利率,由獨立機構制定",
    body: `
      <p class="lede"><b>貨幣政策</b>是聯準會為影響利率而採取的行動,利率又會影響整體經濟狀況。</p>
      <p><b>聯準會</b>(Federal Reserve,簡稱 Fed)是美國的中央銀行,由國會在 1913 年的《聯邦準備法》(Federal Reserve Act)中設立。它是<b>獨立機構</b>:七位理事由總統任命、經參議院同意,任期 14 年,其決策不需要國會或總統批准。依法它追求<b>最大就業</b>與<b>物價穩定</b>(法規另加上適度的長期利率)。</p>
      <p>其聯邦公開市場委員會(Federal Open Market Committee)設定<b>聯邦資金利率</b>的目標,也就是銀行之間隔夜拆借的利率;其他利率會隨之變動。</p>
      <ul>
        <li><b>調降目標</b>(在衰退時):房屋、汽車與機器的貸款變便宜,借貸與支出增加,就業也隨之增加。在圖中(假設情境),目標從 ${M.FED.hi}% 降到 ${M.FED.lo}%,貸款流動得更快。</li>
        <li><b>調升目標</b>(通膨過高時):借貸放緩,支出與物價也隨之放緩。</li>
      </ul>
      <p>如今聯準會主要透過支付給銀行準備金的利息來引導利率,並輔以公開市場操作(買賣政府公債)與貼現率。準備金要求是舊版教科書中的工具,自 2020 年 3 月起已為 0%。</p>
      <p>考試時要把兩者分清楚:<b>財政</b>政策屬於國會與總統,內容是課稅與支出;<b>貨幣</b>政策屬於聯準會,內容是利率。讓聯準會不受選舉影響,使它能做出不受歡迎的決定,例如在選舉前升息,但批評者質疑,未經選舉產生的官員是否應該握有這麼大的權力。</p>`,
    cam: { target: [ST.fed, -0.6, 0], az: -4, el: 12, dist: 38 }, lit: 'rate', look: {}, scene: 'fed',
    fig: "聯準會調整利率,借貸隨之變動",
  },
  {
    kicker: '4.10', title: "意識形態與社會政策", sub: "該由哪一級政府出面,或都不該?",
    body: `
      <p class="lede">在教育與公共衛生等社會議題上,各意識形態對政府該做多少,以及該由<i>哪一級</i>政府來做,看法不同。</p>
      <ul>
        <li><b>自由派</b>意識形態通常主張聯邦政府更多介入,留給各州的較少:全國性標準與全國性經費。</li>
        <li><b>保守派</b>意識形態通常主張聯邦政府少介入,多留給各州,因為各州更貼近人民,也能嘗試不同的做法。</li>
        <li><b>自由意志主義</b>意識形態通常主張聯邦與州政府都少介入,除非是為了保護私有財產或個人自由。</li>
      </ul>
      <p>圖中將教育與公共衛生責任的 ${M.LV.tokens} 份額分配給這三種觀點(簡化的劃分):</p>
      ${splitTable}
      <p>政策趨勢反映哪一種觀點在各政黨中占上風。《有教無類法》(No Child Left Behind Act,2002 年)以全國性測驗規定擴大了聯邦在學校的角色;《每個學生都成功法》(Every Student Succeeds Act,2015 年)把大部分權限交還給各州。《平價醫療法》(Affordable Care Act,2010 年)則擴大了聯邦在健康保險上的角色。</p>
      <p>法院常決定由哪一級政府行動。<i>Zelman v. Simmons-Harris</i>(2002 年)支持克里夫蘭可用於宗教學校的學券制度。<i>Obergefell v. Hodges</i>(2015 年)以同性婚姻的全國性權利取代了各州不一的婚姻法。<b>隱私與個人自由</b>:<i>Roe v. Wade</i>(1973 年)從《憲法第十四修正案》的自由中解讀出隱私權,以保障墮胎,<i>Planned Parenthood v. Casey</i>(1992 年)則保留了其核心。兩案後來都被 <i>Dobbs v. Jackson Women’s Health Organization</i>(2022 年)推翻,該案把墮胎政策交還給各州及其民選代表。</p>`,
    cam: { target: [ST.levels, -0.8, 0.4], az: -4, el: 18, dist: 38 }, lit: 'tokens', look: {}, scene: 'levels',
    fig: "聯邦、州,或都不是",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const pollFacts = key => s => { const { k } = M.pollAt(M.clk(s, key)), p = M.PHAT[key][k]; return [['sample', `${k + 1} of ${M.POLL.k}`], ['n', `${M.POLL.n}`], ['p̂', pc(p)], ['interval', `${f1(p - E)} 至 ${f1(p + E)}%`], ["真實比例", pc(T)]]; };
const mkt = s => M.mktAt(M.clk(s, 'market'));
const socW = (key) => s => { const age = M.socAge(M.clk(s, 'social')); return [['age', `${Math.round(age)}`], ["目前影響力", `${Math.round(100 * M.weight(key, age))}%`]]; };
const yr = s => M.cohYear(M.clk(s, 'cohort'));
const ideoFacts = g => () => { const v = M.VOTERS.filter(x => x.g === g || (g === 'mod' && x.g === 'com')); return [['voters', `${v.length}`], ...M.ISSUES.map((I, k) => [I.q, `${Math.round(100 * v.filter(x => M.yes(x, k)).length / v.length)}% 回答是`])]; };
const fis = s => M.fisAt(M.clk(s, 'fiscal'));
const rate = s => M.fedRate(M.clk(s, 'fed'));
const lv = s => M.SPLIT[M.lvAt(M.clk(s, 'levels')).k];
export const PLATES = {
  electorate: { text: `假設的選民共有 ${M.N_POP.toLocaleString('en-US')} 人,每人以一顆球表示(在真實的民調中,每顆球代表好幾萬人)。紅色表示贊成。左派的贊成率比右派高。`, facts: () => [['voters', M.N_POP.toLocaleString('en-US')], ['approve', pc(T)]] },
  draw: { text: `簡單隨機抽樣:${M.POLL.n} 位選民,每次抽取時每位選民被抽中的機率都相同。在托盤中依序排列,贊成者在前,所以紅色部分的寬度就是樣本中的比例。`, facts: pollFacts('sample') },
  estimates: { text: `每個樣本的估計值,每個樣本一個點。藍色帶是真實比例 ± 誤差界限;約 95% 的隨機樣本會落在其中。`, facts: () => [['samples', `${M.POLL.k}`], ["在範圍內", `${M.HITS.sample}`], ['margin', `±${f1(E)} 個百分點`]] },
  optin_pop: { text: "同一批選民。右派選民的贊成率較低,而他們正是自願參與的網路民調會聽到的人。", facts: () => [["贊成,全部", pc(T)], ["贊成,已聯絡到的", pc(M.OPTIN_P)]] },
  reach: { text: `自願參與的網路民調能接觸到的選民:右邊 ${M.POP.reach} 欄。其他人完全沒有被詢問的機會。`, facts: () => [['reached', `${M.POP.reach * M.POP.rows} of ${M.N_POP}`], ["他們的支持率", pc(M.OPTIN_P)]] },
  optin_draw: { text: `${M.POLL.n} 份回答,全都來自被接觸到的欄。樣本很大,但來源不對。`, facts: pollFacts('bias') },
  optin_est: { text: "自願參與民調的估計值緊密聚集,卻離真實值很遠:這是偏誤。它們的離散程度很小,所以誤差界限看起來令人安心,但它只衡量機遇造成的誤差,不會反映被排除在外的人。", facts: () => [["平均估計值", pc(PB.reduce((a, b) => a + b) / PB.length)], ['truth', pc(T)], ["在範圍內", `${M.HITS.bias} of ${M.POLL.k}`]] },
  roof: { text: "對政府角色的看法建立在共同的核心價值上;對相同價值的不同解讀,會形成不同的看法。", facts: () => [["核心價值", M.VALUES.map(v => v.name).join(', ')]] },
  ...Object.fromEntries(M.VALUES.map(v => [v.key, { text: `${v.name}: ${v.def}.`, facts: () => [] }])),
  bakeryA: { text: "麵包店 A 為了自身利益,試著提高價格。顧客轉向 B,於是 A 降價跟上:決定價格的是競爭,而不是政府的命令。", facts: s => [["A 的價格", `$${mkt(s).pA.toFixed(2)}`], ["A 的買家", `${Math.round(mkt(s).nA)}`]] },
  bakeryB: { text: "麵包店 B 以現行價格販售。它所面對的競爭,正是約束 A 的力量。", facts: s => [["B 的價格", `$${mkt(s).pB.toFixed(2)}`], ["B 的買家", `${M.MKT.buyers - Math.round(mkt(s).nA)}`]] },
  buyers: { text: "每位買家為了自身利益,會去麵包較便宜的地方。合起來,他們比一條規定更能有效地左右麵包店。", facts: s => [["在 A", `${Math.round(mkt(s).nA)}`], ["在 B", `${M.MKT.buyers - Math.round(mkt(s).nA)}`]] },
  person: { text: "一個人的成長過程。傳到他身上的各種訊息,是他政治信念的原料。", facts: s => [['age', `${Math.round(M.socAge(M.clk(s, 'social')))}`]] },
  family: { text: "家庭:社會化的第一個媒介,通常也是影響最強的,尤其是對政黨認同。", facts: socW('family') },
  school: { text: "學校:公民課、向國旗宣誓、班級幹部選舉;在求學階段影響最強。", facts: socW('school') },
  peers: { text: "同儕:朋友與同事,影響在青少年期與成年期增強。", facts: socW('peers') },
  civic: { text: "社會環境,包括公民團體與宗教組織:教會會眾、童軍、工會、社團。", facts: socW('civic') },
  media: { text: "媒體:新聞、娛樂與社群媒體,人們越來越常挑選符合自己觀點的內容。", facts: socW('media') },
  events: { text: "重大事件與更廣闊的世界:戰爭、攻擊事件、醜聞;以及透過全球化而來的其他國家的價值觀。", facts: socW('events') },
  cohortA: { text: `出生於 ${M.COH.A} 年的世代(假設)。事件發生在他們 ${M.COH.event - M.COH.A} 歲時:他們的看法先下滑,隨後恢復。隨年齡緩慢上升,是生命週期效應。`, facts: s => { const a = Math.min(yr(s) - M.COH.A, 80); return [['age', `${Math.round(a)}`], ['conservative', pc(M.cohA(a))]]; } },
  cohortB: { text: `出生於 ${M.COH.B} 年的世代(假設)。事件發生在他們 ${M.COH.event - M.COH.B} 歲時,使他們終身降低 ${M.COH.shift} 個百分點:這是世代效應。`, facts: s => { const a = yr(s) - M.COH.B; return a < 18 ? [['age', `${Math.round(a)}`]] : [['age', `${Math.round(a)}`], ['conservative', pc(M.cohB(a))], ['born ' + M.COH.A + " 在該年齡", pc(M.cohA(a))]]; } },
  trustline: { text: "信任華盛頓的聯邦政府「幾乎總是」或「大多數時候」會做對的事的比例。資料來源:American National Election Studies 1958–2012;Pew Research Center 2013–2025。", facts: s => { const x = M.trustX(M.clk(s, 'trust')); return [['year', `${Math.floor(x)}`], ['trust', `${Math.round(M.trustAt(x))}%`], ['peak', `${M.TRUST_PEAK.year} 年為 ${M.TRUST_PEAK.v}%`], ['latest', `${M.TRUST_LAST.v}%, ${M.TRUST_LAST.when}`]]; } },
  flags: { text: "動搖信任的事件:越戰、水門案、九月 11 日事件、2008 年金融危機。", facts: () => M.EVENTS.map(e => [e.name, `${Math.floor(e.x)}`]) },
  gallup: { text: "團結在國旗之下:九月 11 日事件後數週,信任度躍升到數十年來的最高點。", facts: () => [["蓋洛普", `${M.GALLUP_2001.v}%, ${M.GALLUP_2001.when}`], ["NES,2000", `${trust(2000)}%`], ["NES,2002", `${trust(2002)}%`]] },
  moecurve: { text: "隨機樣本中百分比的 95% 誤差範圍,在最大時(50–50 的分布):1.96·√(0.25/n),接近 1/√n。", facts: s => { const n = M.moeN(M.clk(s, 'moe')); return [['n', n.toLocaleString('en-US')], ['margin', `±${f1(M.moe(n))} 個百分點`]]; } },
  tower: { text: "樣本,每 100 位受訪者一塊板。", facts: s => [['respondents', M.moeN(M.clk(s, 'moe')).toLocaleString('en-US')]] },
  interval: { text: `假設的結果為 ${M.MOEN.phat}%,加減誤差界限:真實值很可能落在的範圍。`, facts: s => { const e = M.moe(M.moeN(M.clk(s, 'moe'))); return [['interval', `${f1(M.MOEN.phat - e)}% 到 ${f1(M.MOEN.phat + e)}%`]]; } },
  card: { text: "同一個支出問題的兩種措辭。具體、中立的措辭讓民調更精確;帶有傾向的用詞會改變答案。", facts: s => [["目前詢問中", M.wordAt(M.clk(s, 'wording')) < 0.5 ? "「對貧困者的援助」" : '“welfare”']] },
  toolittle: { text: "認為花費太少的人。", facts: s => [["太少", `${M.wordAt(M.clk(s, 'wording')) < 0.5 ? W.yesA : W.yesB} of ${W.n}`]] },
  other: { text: "認為差不多或太多的人。", facts: s => [['other', `${W.n - (M.wordAt(M.clk(s, 'wording')) < 0.5 ? W.yesA : W.yesB)} of ${W.n}`]] },
  liberal: { text: "自由派:主張政府在經濟上介入較多,在個人生活上介入較少。", facts: ideoFacts('lib') },
  conservative: { text: "保守派:主張政府在經濟上介入較少,並更支持傳統價值與秩序。", facts: ideoFacts('con') },
  libertarian: { text: "自由意志主義者:主張政府在經濟與個人生活上都介入很少。", facts: ideoFacts('lbt') },
  moderate: { text: "中間派,在兩方面都接近中間;以及希望政府在兩方面都介入較多的人(有時稱為社群主義者或民粹主義者)。", facts: ideoFacts('mod') },
  dem: { text: "民主黨的政綱通常與自由派立場較為一致。", facts: () => [] },
  rep: { text: "共和黨的政綱通常與保守派立場較為一致。", facts: () => [] },
  young: { text: "30 歲以下的公民(假設),傾向自由派。他們的投票率起伏不定;當他們不去投票時,政策就會偏離他們。", facts: s => [['turnout', `${Math.round(100 * M.youngTurnout(M.clk(s, 'turnout')))}%`]] },
  old: { text: "65 歲以上的公民(假設),傾向保守派,投票率穩定且偏高。", facts: () => [['turnout', `${Math.round(100 * M.TO.old)}%`]] },
  policy: { text: "政策跟隨的是投票者的平均立場,而不是全體公民的平均立場。", facts: s => [['policy', M.policyAt(M.youngTurnout(M.clk(s, 'turnout'))).toFixed(2)], ["全體公民", M.ALL_MEAN.toFixed(2)], ['scale', "−1 自由派 … 1 保守派"]] },
  keynes: { text: `凱因斯學派財政政策:政府支出(或對消費者減稅)引發一輪輪的支出。每一輪有 ${M.FIS.mpc * 100}% 被再度花掉時,各輪加總起來是第一輪的 ${M.MULT} 倍。`, facts: s => { const a = fis(s); return [['round', `${a.lap + 1}`], ["本輪", f1(R[a.lap])], ["目前累計", f1(M.spentBy(a.t))], ["最終", `${M.FIS.inject * M.MULT}`]]; } },
  supply: { text: "供給面財政政策:較低的稅率讓人有更多錢可儲蓄與投資;新增的資本提高經濟的產出能力。", facts: s => [["投資輪數", `${Math.min(Math.floor(fis(s).t + 0.001), M.FIS.laps)}`]] },
  fomc: { text: "聯邦準備系統(Federal Reserve)是一個獨立機構。其聯邦公開市場委員會(Federal Open Market Committee)設定聯邦資金利率的目標,以追求充分就業與物價穩定。", facts: () => [['created', "聯邦準備法,1913"], ['governors', "7 人,任期 14 年"]] },
  rate: { text: "目標利率(假設數值)。為對抗衰退而調降,為對抗通貨膨脹而調升。", facts: s => [['target', `${rate(s).toFixed(2)}%`]] },
  bank: { text: "銀行的借貸利率會跟隨聯準會的目標利率。", facts: s => [['target', `${rate(s).toFixed(2)}%`]] },
  economy: { text: "家庭與企業借款購買房屋、汽車與設備。信用越便宜,借貸與支出就越多。", facts: s => [['borrowing', `為其最快速度的 ${Math.round(100 * M.flow(rate(s)))}%`]] },
  loans: { text: "流出的貸款:利率低時多,利率高時少。", facts: s => [['borrowing', `為其最快速度的 ${Math.round(100 * M.flow(rate(s)))}%`]] },
  national: { text: "中央政府:國會、總統、聯邦機構,例如教育部(Department of Education)。", facts: s => [["目前占比", `${lv(s).n[0]} of ${M.LV.tokens}`]] },
  states: { text: "50 個州,負責管理大多數學校與公共衛生部門。", facts: s => [["目前占比", `${lv(s).n[1]} of ${M.LV.tokens}`]] },
  private: { text: "個人、家庭與市場:交由私人自行選擇,政府只負責保護財產與自由。", facts: s => [["目前占比", `${lv(s).n[2]} of ${M.LV.tokens}`]] },
  tokens: { text: "教育與公共衛生的責任分配,隨觀點改變而移動(簡化的劃分)。", facts: s => [['view', lv(s).name], ["全國 · 各州 · 民間", lv(s).n.join(' · ')]] },
};
