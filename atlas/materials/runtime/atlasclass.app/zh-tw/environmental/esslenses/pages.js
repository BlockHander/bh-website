// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = M.f, k = M.k, r0 = M.r0;
const D = M.DETER, K = M.MKT, Fi = M.FISH, Fm = M.FIRMS, C = M.CBA, W = M.WTP, Da = M.DAM, Fu = M.FUT, R = M.RAMSEY;
const [cites, montreal, paris] = M.TREATIES;
const pct = x => `${f(100 * x, 1)}%`;

export const PAGES = [
  {
    kicker: "第 11 章", title: "法律、經濟與倫理", sub: "看待環境問題的三種視角",
    body: `
      <p class="lede">科學可以說明環境正在發生什麼。要決定怎麼辦，還需要另外三個視角：<b>法律</b>，它制定規則並強制執行；<b>經濟學</b>，它解釋市場為什麼過度使用自然，以及價格如何能糾正這一點；以及<b>倫理學</b>，它追問我們對自然、對彼此、對尚未出生的人虧欠什麼。</p>
      <p>圖中從每一個視角各展示一種工具：一個統一的碳價，無論由稅收還是許可證市場設定，都讓兩家成本不同的企業以最低的總成本，共同削減 ${Fm.cut} 千噸二氧化碳。</p>
      <p>HL.a 講環境法律，從條約到地方規則，以及監督它們的非政府組織；HL.b 講環境經濟學：外部性、公地、碳定價、給自然估價與貼現；HL.c 講環境倫理：價值的種類、倫理框架、公正與後代。</p>
      <p>本章是為 IB 環境系統與社會課程（ESS）的高階（HL）視角而寫。</p>`,
    cam: { target: [ST.tax + 0.2, 2.8, 0], az: 10, el: 8, dist: 36 }, lit: 'price', look: {}, scene: 'tax',
    fig: "一個碳價，兩家企業",
  },
  {
    kicker: "HL.a · IB ESS HL", title: "國際協定", sub: "國家之間的條約",
    body: `
      <p class="lede">污染與野生動物不受國界限制，所以許多環境問題需要<b>國際法</b>：各國簽署並隨後<b>批准</b>的條約（公約、議定書、協定），使自己受其約束。沒有世界政府來強制執行條約；它靠報告、同儕壓力、貿易措施與各國自己的法院來發揮作用。</p>
      <ul>
        <li><b>${cites.name}</b>（${cites.year}）管控${cites.what}。附錄 I 禁止對最瀕危物種（老虎、大多數犀牛）的商業貿易；附錄 II 要求許可證。有 180 多個締約方，列入的物種超過 40,000 種。</li>
        <li><b>${montreal.name}</b>(${montreal.year})${montreal.what}。它是第一個被每個聯合國會員國批准的條約，破壞臭氧的化學品的使用量下降了約 99%（藍色曲線，示意繪製），臭氧層預計將在約 2040 年到 2066 年之間恢復（南極最晚）。它 2016 年的《基加利修正案》逐步削減氫氟碳化物（HFC），這類物質是強溫室氣體。</li>
        <li><b>${paris.name}</b>(${paris.year})${paris.what}：<b>國家自主貢獻</b>（NDC），每五年更新一次，並在全球盤點中核查。它沒有設定有約束力的減排目標，而目前的承諾達不到 1.5 °C 的目標。</li>
      </ul>
      <p><b>《蒙特利爾議定書》為什麼比氣候條約更成功：</b>氯氟類有替代品，生產它們的公司很少，危害（皮膚癌、臭氧空洞）清楚，而且它包含貿易限制與一筆幫助發展中國家的基金。削減二氧化碳則觸及每個經濟體的每個部分。</p>`,
    cam: { target: [ST.treaties, 3.6, 0], az: 0, el: 6, dist: 32 }, lit: 'montreal', look: {}, scene: 'treaties',
    fig: "三項條約與破壞臭氧的化學品的下降",
  },
  {
    kicker: "HL.a · IB ESS HL", title: "國家與地方法律", sub: "非政府組織與執法",
    body: `
      <p class="lede">條約通過<b>國內法</b>生效：議會或國會的法案，以及美國環境保護署等機構的規章。<b>地方法規</b>在當地落實它們：分區規劃、建築規範、工廠排放的許可證。</p>
      <p>常見的法律工具：排放限值與許可證、新項目開工前的環境影響評價、保護區、禁令（禁止滴滴滴、禁止汽油中含鉛），以及責任，即讓污染者為損害付費。有些國家賦予了自然本身法律權利：厄瓜多在 2008 年的憲法中，紐西蘭的萬格努伊河則自 2017 年起成為法人。</p>
      <p><b>非政府組織</b>（NGO，如世界自然基金會、綠色與平組織與地方的河流團體）進行監測、發布證據、遊說、開展運動，並把政府與公司告上法庭。它們不是選舉產生的，也不能立法，但常常把問題揭露出來。</p>
      <p><b>執法</b>決定法律是否有效。一家公司在權衡是否違規時，會把它的收益與<b>預期罰款</b>，即被抓到的機率乘以罰款，作比較。</p>
      <p><b>圖中</b>（假想）。傾倒使一家工廠節省 $${k(D.gain)}；檢查能抓到 ${D.p * 100}% 的違規。要產生威阻，預期罰款必須超過收利：</p>
      <div class="eq">${tex(String.raw`${D.p} \times F > ${D.gain} \;\Rightarrow\; F > \$${D.fmin}`)}</div>
      <p>需要 $${k(D.fmin)} 的罰款，是收益的四倍；把檢查次數加倍，罰款就可以減半。處罰輕、檢查員少與腐敗，都會讓污染有利可圖。</p>`,
    cam: { target: [ST.enforce - 0.2, 2.2, 0], az: 8, el: 14, dist: 42 }, lit: 'deter', look: {}, scene: 'enforce',
    fig: "法律、一個非政府組織與一名檢查員",
  },
  {
    kicker: "HL.b · IB ESS HL", title: "外部性與市場失靈", sub: "落在他人身上的成本",
    body: `
      <p class="lede"><b>外部性</b>是一項活動的成本（或收益）落在交易之外的人身上。工廠的煙害及鄰居，而他們既沒有生產也沒有購買它的產品。因為企業不付這筆成本，它就生產過多：這是<b>市場失靈</b>。</p>
      <p><b>圖中</b>（假想，Q 以千件計）。需求是 P = ${K.a} − Q；企業的私人成本是 P = ${K.c} + Q；每件還造成 $${K.e} 的污染損害，所以社會成本是 P = ${K.c + K.e} + Q。</p>
      <ul>
        <li>市場讓需求等於私人成本：Q = ${K.q},P = $${K.p}。</li>
        <li>社會在需求與社會成本相交處最好：Q = ${K.qs},P = $${K.ps}。</li>
        <li>多出來的 ${K.q - K.qs} 千件，每一件讓社會付出的成本都比它的價值高；塗色的三角形是<b>福利損失</b>：½ × ${K.q - K.qs} × ${K.e} = $${K.dwl} 千。</li>
      </ul>
      <p>與損害相等的<b>皮古稅</b>，每件 $${K.e}，把企業的成本線抬到社會成本線上，市場自己就會移到 Q = ${K.qs}：這就是<b>誰污染誰付費</b>。監管（對產量或排放設限）與對更清潔方法的補貼是替代辦法。</p>
      <p>其他的市場失靈：公共物品（清潔的空氣，沒有人能被排除在外）、缺失的市場（沒有人出售穩定的氣候）與資訊失靈（買家看不到產品的環境成本）。</p>`,
    cam: { target: [ST.extern, 2.8, 0], az: 0, el: 4, dist: 30 }, lit: 'dwl', look: {}, scene: 'extern',
    fig: "一個有污染的市場",
  },
  {
    kicker: "HL.b · IB ESS HL", title: "公有地悲劇", sub: "開放取用及其解決辦法",
    body: `
      <p class="lede">像海洋漁場這樣的<b>公共池塘資源</b>是共享的：很難把任何人排除在外，而一位使用者拿走的，別人就拿不到了。在<b>開放準入</b>下，每位使用者多捕魚得到全部的好處，卻只承擔魚群減少的那一份成本，所以資源被過度使用（加勒特·哈丁，1968）。</p>
      <p><b>圖中</b>（一個假想的漁場，單位為每年 $ 千）。有 <i>E</i> 條船時，船隊的收入是 ${Fi.a}<i>E</i> − ${Fi.b}<i>E</i><sup>2</sup>：起初船越多捕得越多，然後把魚群捕光。每條船每年的成本是 $${Fi.c} 千。</p>
      <ul>
        <li>漁獲量最大，即<b>最大可持續產量</b>，在 ${Fi.msy} 條船時。</li>
        <li>整個漁場的利潤在 ${Fi.best} 條船時最大，此時多一條船增加的收入等於它的成本：每年 $${Fi.rent} 千的租金。</li>
        <li>在開放準入下，只要還有利潤，船就不斷加入，直到收入等於成本，在 ${Fi.open} 條船時：利潤沒有了，魚群被捕到低於它最有生產力的水平。</li>
      </ul>
      <p><b>解決辦法：</b>政府限制（許可證、配額、禁漁期）、<b>個人可轉讓配額</b>（讓每位漁民分到固定漁獲量的一份）、私人或社區所有權，以及像埃莉諾·奧斯特羅姆所表明的，社區自己制定並監督規則，有清晰的邊界、監測與分級的制裁。</p>`,
    cam: { target: [ST.commons, 3.0, 0], az: 0, el: 10, dist: 30 }, lit: 'fleet', look: {}, scene: 'commons',
    fig: "一個開放取用的漁場",
  },
  {
    kicker: "HL.b · IB ESS HL", title: "碳稅與總量控制與交易", sub: "給碳定價的兩種方式",
    body: `
      <p class="lede">二氧化碳是最大的外部性。給<b>碳定價</b>，使排放者支付它的一部分成本，並讓各自決定削減多少。</p>
      <p><b>碳稅</b>確定價格；削減的量隨之而定。<b>總量管制與交易</b>確定數量（總排放量的上限，分成企業可以買賣的許可證）；價格則由交易形成。歐盟排放交易體系自 2005 年起實行，是最大的總量管制與交易計劃。</p>
      <p><b>圖中</b>（假想）。企業 A 多削減一噸的成本，每多削減一千噸上升 $${Fm.sa}；企業 B 上升 $${Fm.sb}。兩者合計必須削減 ${Fm.cut} 千噸。面對價格 <i>p</i>，每家都削減到下一噸的成本超過 <i>p</i> 為止：</p>
      <div class="eq">${tex(String.raw`\frac{p}{${Fm.sa}} + \frac{p}{${Fm.sb}} = ${Fm.cut} \;\Rightarrow\; p = \$${Fm.tax}\ \text{a tonne}`)}</div>
      <p>企業 A 削減 ${Fm.qa}，企業 B 削減 ${Fm.qb} 千噸，總成本為 ½ × ${Fm.sa} × ${Fm.qa}² + ½ × ${Fm.sb} × ${Fm.qb}² = $${k(Fm.cost)} 千。如果命令每家各削減 ${Fm.cut / 2}，成本是 $${k(Fm.even)} 千：價格讓成本較低的企業多削減，因而省錢。$${Fm.tax} 的稅，或者許可證以 $${Fm.tax} 交易的總量上限，結果相同。</p>
      <p><b>稅：</b>價格確定，簡單，能增加收入；但削減的量不確定。<b>總量管制與交易：</b>數量確定；但價格可能波動，大方的免費許可證或抵消額度會削弱它。除非把收入回還，否則兩者都可能對較貧窮的家庭不公平，而且兩者都有<b>碳洩漏</b>到沒有碳價的國家的風險。</p>`,
    cam: { target: [ST.tax + 0.2, 2.8, 0], az: 0, el: 6, dist: 34 }, lit: 'firmA', look: {}, scene: 'tax',
    fig: "一個碳價，兩家企業",
  },
  {
    kicker: "HL.b · IB ESS HL", title: "評估生態系統服務的價值", sub: "總經濟價值",
    body: `
      <p class="lede">自然的服務是免費的，所以市場認為它們毫無價值，決策也忽視了它們。用貨幣給它們<b>估價</b>，就能把它們與開發帶來的收益放在一起權衡。</p>
      <p><b>總經濟價值</b>由下列各項相加：</p>
      <ul>
        ${M.TEV.map(t => `<li><b>${t.name}</b>（${t.eg}）：這裡每年 $${t.v} 百萬，依 ${t.how}。</li>`).join('')}
      </ul>
      <p>前三項是<b>使用價值</b>；存在價值與遺贈價值是<b>非使用價值</b>（紅色），由那些也許永遠不會去那裡的人持有。</p>
      <p><b>方法。</b>已出售商品的市場價格；<b>重置成本</b>（建一座污水處理廠來淨化濕地所淨化的水要花多少）；<b>旅行成本</b>（游客到那裡花多少）；<b>條件價值評估</b>，即對<b>支付意願</b>的調查。圖中的調查發現，在 ${W.households} 百萬戶家庭中，平均每戶每年 $${W.mean}:$${W.total} 百萬，即非使用價值。總共每年 $${M.TEV.total} 百萬（假想）。</p>
      <p><b>局限。</b>調查取決於問題怎麼問，也取決於人們的收入；有些價值（一個物種的存在、神聖之地）也許根本無法用貨幣衡量；而一個價格可能暗示，任何願意付錢的人都可以毀掉自然。</p>`,
    cam: { target: [ST.value + 0.6, 2.4, 0], az: 10, el: 10, dist: 32 }, lit: 'existence', look: {}, scene: 'value',
    fig: "一塊濕地的總經濟價值",
  },
  {
    kicker: "HL.b · IB ESS HL", title: "成本–效益分析", sub: "以及對未來打折",
    body: `
      <p class="lede"><b>成本-效益分析</b>（CBA）把一個項目的每項成本與效益都用貨幣列出來，如果效益超過成本就去做。因為效益常常來得更晚，所以要<b>貼現</b>：在貼現率為 <i>r</i> 時，<i>t</i> 年後的一美元，在今天值 1/(1 + <i>r</i>)<sup><i>t</i></sup>。</p>
      <p><b>圖中</b>（假想）。修復一塊濕地，現在要花 $${C.cost} 百萬，此後 ${C.n} 年裡每年帶來 $${C.b * 1000} 千的防洪效益。每根藍色柱條是一年的效益，折算成今天的錢；它們的總和就是效益的現值。</p>
      <div class="eq">${tex(String.raw`\text{NPV} = \sum_{t=1}^{${C.n}} \frac{${C.b}}{(1+r)^t} - ${C.cost}`)}</div>
      <p>在 ${pct(C.lo)} 時淨現值為 $${f(C.at3, 2)} 百萬：修復它。在 ${pct(C.hi)} 時為 −$${f(-C.at7, 2)} 百萬：否決它。答案在 ${pct(C.irr)} 處翻轉。貼現率的選擇可以決定一個項目的命運。</p>
      <p>時間一長，影響就很大：50 年後的 $1，在 ${pct(C.lo)} 時今天只值 ${f(C.far, 2)}。高的貼現率使遙遠的損害，如氣候損害或枯竭的意水層，看起來幾乎不花錢。</p>
      <p><b>CBA 的局限：</b>它需要為一切都給出貨幣價值（見上一頁），它把得失加在一起，而不問誰得誰失，而且它可能把不可逆轉的損失，如物種滅絕，隱藏在一個為正的總數裡。</p>`,
    cam: { target: [ST.cba, 2.2, 0], az: 0, el: 6, dist: 30 }, lit: 'benefits', look: {}, scene: 'cba',
    fig: "逐年折現的收益",
  },
  {
    kicker: "HL.c · IB ESS HL", title: "內在價值與工具價值", sub: "自然值多少，對誰而言？",
    body: `
      <p class="lede">如果某物作為達到目的的手段而有價值，它就有<b>工具性價值</b>：森林因其木材、清潔的水、碳儲存或旅游而有價值。如果某物本身就有價值，不管對任何人有沒有用，它就有<b>內在價值</b>。</p>
      <p>人類中心主義的觀點主要賦予自然工具性價值；前幾頁的經濟估價就是在度量它。生態中心主義的觀點認為物種與生態系統有內在價值：奧爾多·利奧波德的<b>大地倫理</b>（1949）稱一件事是對的，“當它傾向於保持生物共同體的完整、穩定與美麗時”。</p>
      <p>這種差別在實踐中很重要。如果一塊濕地只有工具性價值，當一個購物中心更值錢時，它就可能被排乾。如果它有內在價值，有些損失無論賺多少錢都是錯的。前幾頁的<b>自然權利</b>法律，以及許多把人看作自然的一部分而不是它的主人的原住民世界觀，都以內在價值為基礎。</p>
      <p>圖中天平在擺動：哪一邊更重不是一個可以測量的事實，而取決於稱重的人的價值體系。</p>`,
    cam: { target: [ST.intrinsic, 2.6, 0], az: 0, el: 8, dist: 24 }, lit: 'intrinsic', look: {}, scene: 'intrinsic',
    fig: "工具價值與內在價值",
  },
  {
    kicker: "HL.c · IB ESS HL", title: "倫理框架", sub: "功利主義、權利論與美德倫理",
    body: `
      <p class="lede">倫理學提供了不同的方式來評判同一個決定。圖中通過三種方式看一座擬建的大壩。</p>
      <ul>
        <li><b>功利主義</b>（後果）：選擇帶來最大總體好處的。大壩使 ${k(Da.gainers)} 個人各得 ${Da.gain} 個單位的收益，使 ${k(Da.losers)} 位村民各損失 ${Da.loss}：淨值 ${k(Da.gainers * Da.gain)} − ${k(Da.losers * Da.loss)} = +${k(Da.net)}。建它。</li>
        <li><b>權利論</b>（義務）：有些行為無論總體如何都是錯的。未經人們同意就淹沒他們的家園侵犯了他們的權利；別人得到的好處不能為此辯護。依原計劃不行。</li>
        <li><b>美德倫理</b>（品格）：問一個公正、關懷、審慎的人會怎麼做。也許只有在得到村民同意、給予公平補償並縮小水庫的情況下才建。視情況而定。</li>
      </ul>
      <p>每種都有弱點。功利主義可能為了多數而犧牲少數，而且需要把一切放在同一尺度上度量；權利之間可能衝突（用水與用電的權利對居住的權利）；美德倫理給出的答案不那麼精確。大多數真實的決定會同時借鑑這三者。</p>
      <p>這些框架可以擴展，把動物、物種與生態系統也納入進來，視為其福祉、權利或繁榮值得考慮的存在。</p>`,
    cam: { target: [ST.frames, 2.4, 0.6], az: 8, el: 12, dist: 30 }, lit: 'rights', look: {}, scene: 'frames',
    fig: "一座水壩，三種視角",
  },
  {
    kicker: "HL.c · IB ESS HL", title: "環境正義", sub: "誰承擔負擔",
    body: `
      <p class="lede"><b>環境正義</b>是環境好處與負擔的公平分享，以及對造成這些的決策的公平參與，不論種族、收入或國籍。</p>
      <p>負擔很少被公平分擔。垃圾場、焚化爐與污染工廠更常建在貧困與少數族裔社區附近，北卡羅來納州沃倫郡的抗議（1982）就說明了這一點；路易斯安那州石化工廠密集的“癌症走廊”是另一個例子。在全球範圍內，電子垃圾與塑膠垃圾被運往較窮的國家。</p>
      <p><b>圖中</b>（示意，據樂施會 2015 年的資料）。世界上最富有的十分之一人口造成約 ${M.RICH_TENTH}% 的消費排放；最窮的一半人口，約 ${M.POOR_HALF}%。然而最窮的人最容易受到危害：作物歉收、洪水、高溫與海平面上升，而適應所用的錢最少。</p>
      <p><b>氣候正義</b>隨之而來：氣候條約中的<b>共同但有區別的責任</b>原則；2022 年關於為脆弱國家設立損失與損害基金的協議；以及為化石燃料行業的工人實現公正轉型的呼籲。</p>`,
    cam: { target: [ST.justice, 2.2, 0], az: 0, el: 8, dist: 26 }, lit: 'richtenth', look: {}, scene: 'justice',
    fig: "誰在排放",
  },
  {
    kicker: "HL.c · IB ESS HL", title: "代代公平", sub: "我們對未來負有什麼責任",
    body: `
      <p class="lede"><b>代代公平</b>是幾代人之間的公平：現在的人不應該給後來的人留下一個更貧窮的星球。它是布倫特蘭對可持續發展定義的核心。</p>
      <p>未來的人不能投票、購買或抗議。他們的利益只通過法律、制度與貼現率進入今天的決策。有些國家給了他們發聲的渠道：威爾士的後代專員（2015），以及判定政府軟弱的氣候政策侵犯了年輕人權利的法院。</p>
      <p><b>圖中。</b>一個世紀之後的 $${k(Fu.damage)} 十億的損害，在今天值：</p>
      <div class="eq">${tex(String.raw`\frac{${Fu.damage}}{1.014^{100}} = ${r0(Fu.atStern)} \qquad \frac{${Fu.damage}}{1.045^{100}} = ${f(Fu.atNord, 1)}\ \ (\$\text{billion})`)}</div>
      <p>在 ${pct(Fu.stern)}（斯特恩報告，2006，採用的貼現率）時，它算 $${r0(Fu.atStern)} 十億；在 ${pct(Fu.nordhaus)}（接近威廉·諾德豪斯基於市場的貼現率）時，只有 $${f(Fu.atNord, 1)} 十億：少到二十分之一。一個數字的選擇，決定了今天的人應該付出多少努力。</p>
      <p>這個貼現率分成兩部分（<b>拉姆齊規則</b>）：<i>r</i> = δ + η<i>g</i>。未來的人很可能更富有（增長 <i>g</i>），這是貼現的一個合理理由。但 δ，即<b>純時間偏好</b>，僅僅因為人們活在更晚的時候就更少地看重他們。斯特恩把 δ 定為 ${pct(R.delta)}，主張一個人出生的日期並不會使他的生命更不值錢；取 η = ${R.eta} 與增長 ${pct(R.g)}，<i>r</i> = ${pct(R.r)}。</p>`,
    cam: { target: [ST.future, 2.4, 0], az: 0, el: 8, dist: 30 }, lit: 'pvnow', look: {}, scene: 'future',
    fig: "一個世紀的損害，折算到今天",
  },
];

export const PLATES = {
  // HL.a
  ods: { text: "全世界破壞臭氧的化學品的使用量，以指數表示（1987 = 100），示意繪製。", facts: s => { const y = M.yearAt(M.U(s, 'treaties')); return [['year', r0(y)], ['index', r0(M.odsIndex(y))]]; } },
  ...Object.fromEntries(M.TREATIES.map(t => [t.key, { text: `${t.name} (${t.year}): ${t.what}.`, facts: () => [['signed', `${t.year}`]] }])),
  tiers: { text: "國際、國家與地方法律。", facts: () => [] },
  factory: { text: "一家正在決定是否遵守規則的工廠。", facts: () => [["傾倒帶來的收益", `$${k(D.gain)}`]] },
  ngo: { text: "一個非政府組織：它監測、發布、遊說與起訴，但不能立法。", facts: () => [] },
  inspector: { text: "執法：檢查、取樣與罰款。", facts: () => [["被抓到的機率", `${D.p * 100}%`]] },
  deter: { text: "威阻：預期罰款對比收益。", facts: s => { const F = M.fineAt(M.U(s, 'enforce')); return [['fine', `$${k(F)}`], ["預期罰款", `$${k(D.p * F)}`], ["罰款高於此值時才有威阻力", `$${k(D.fmin)}`]]; } },
  // HL.b
  demand: { text: "需求：買家為每多一個單位願意付的錢。", facts: () => [['market', `Q = ${K.q},P = $${K.p}`]] },
  mpc: { text: "企業每多生產一個單位的私人成本。", facts: () => [] },
  msc: { text: "社會成本：私人成本加上對別人造成的損害。", facts: () => [["每單位的損害", `$${K.e}`], ['optimum', `Q = ${K.qs},P = $${K.ps}`]] },
  dwl: { text: "生產過剩造成的福利損失。", facts: () => [['loss', `$${K.dwl} 千`]] },
  ptax: { text: "皮古稅，升到每單位的損害值。", facts: s => { const t = M.taxAt(M.U(s, 'extern')); return [['tax', `$${r0(t)}`], ['quantity', f(M.qWithTax(t), 1)]]; } },
  revenue: { text: "船隊從漁獲中得到的總收入。", facts: s => [['now', `$${r0(M.revenue(M.boatsAt(M.U(s, 'commons'))))} 千`], ["最大可持續產量", `${Fi.msy} boats`]] },
  cost: { text: "船隊的總成本。", facts: s => [['now', `$${r0(M.cost(M.boatsAt(M.U(s, 'commons'))))} 千`]] },
  fleet: { text: "開放取用下的船隊。", facts: s => { const E = M.boatsAt(M.U(s, 'commons')); return [['boats', r0(E)], ['profit', `$${r0(M.revenue(E) - M.cost(E))} 千`]]; } },
  firmA: { text: "企業 A：清理成本低。", facts: s => [["在這個價格下減排", `${r0(M.priceAt(M.U(s, 'tax')) / Fm.sa)} kt`]] },
  firmB: { text: "企業 B：清理成本較高。", facts: s => [["在這個價格下減排", `${r0(M.priceAt(M.U(s, 'tax')) / Fm.sb)} kt`]] },
  price: { text: "碳價：一種稅，或者許可證的價格。", facts: s => { const p = M.priceAt(M.U(s, 'tax')); return [['price', `每公噸 $${r0(p)}`], ["總減排量", `${r0(p / Fm.sa + p / Fm.sb)} kt`]]; } },
  wetland: { text: "一塊濕地及其服務。", facts: () => [["總價值", `每年 $${M.TEV.total} 百萬`]] },
  ...Object.fromEntries(M.TEV.map(t => [t.key, { text: `${t.name}: ${t.eg}.`, facts: () => [['value', `每年 $${t.v} 百萬`], ['method', t.how]] }])),
  benefits: { text: "每年的收益，依今天的貨幣計算。", facts: s => { const r = M.rateAt(M.U(s, 'cba')); return [["折現率", pct(r)], ["第 30 年的收益折算到今天", `$${r0(1000 * M.pv(C.b, r, 30))} 千`]]; } },
  upfront: { text: "成本，現在支付。", facts: () => [['cost', `$${C.cost} million`]] },
  pvsum: { text: "所有收益的現值。", facts: s => { const r = M.rateAt(M.U(s, 'cba')); return [["折現率", pct(r)], ['NPV', `$${f(M.npv(r), 2)} million`]]; } },
  // HL.c
  balance: { text: "權衡各種價值。", facts: () => [] },
  instrumental: { text: "工具價值：對人有用。", facts: () => M.INSTR.map(([n]) => [n, "一種用途"]) },
  intrinsic: { text: "內在價值：本身就有價值。", facts: () => [] },
  dam: { text: "擬建的水壩。", facts: () => [['gainers', k(Da.gainers)], ['displaced', k(Da.losers)]] },
  ...Object.fromEntries(M.FRAMES.map(fr => [fr.key, { text: `${fr.name}: ${fr.q}`, facts: () => [['verdict', fr.verdict === true ? "建造它" : fr.verdict === false ? "不依原計劃" : "視情況而定"]] }])),
  poorhalf: { text: "世界上較貧窮的一半人口。", facts: () => [["排放份額", `約 ${M.POOR_HALF}%`]] },
  middle: { text: "中間的十分之四。", facts: () => [["排放份額", `約 ${100 - M.POOR_HALF - M.RICH_TENTH}%`]] },
  richtenth: { text: "最富有的十分之一。", facts: () => [["排放份額", `約 ${M.RICH_TENTH}%`]] },
  generations: { text: "跨越一個世紀的五代人。", facts: () => [] },
  damage: { text: "一個世紀後的損害，依它自己那一年的錢計。", facts: () => [['damage', `$${k(Fu.damage)} billion`]] },
  pvnow: { text: "損害的現值。", facts: s => { const r = M.futRateAt(M.U(s, 'future')); return [['rate', pct(r)], ["今天的價值", `$${k(M.pv(Fu.damage, r, Fu.years))} billion`]]; } },
};
