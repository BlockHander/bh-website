// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const E = M.E, YF = E.YF, P0 = E.P0;
const n0 = v => Math.abs(v) < 1e-9 ? '0' : (v < 0 ? '−' : '') + Math.abs(v).toFixed(0);
const n1 = v => (v < 0 ? '−' : '') + (+Math.abs(v).toFixed(1)).toString();
const LO = M.LOW, HI = M.HIGH, ST2 = M.STAG, BOON = M.BOON, LR2 = M.LR2, B2 = M.BOOM2;
const KS = M.KS.toFixed(0), KT = n0(M.KT), MPC = M.MPC.toFixed(1), MPS = M.MPS.toFixed(1);
const D = p => M.demand(p);
// real GDP demanded at three price levels, part by part
const demandTable = `<table class="data"><tr><th>物價水準</th><th>C</th><th>I</th><th>G</th><th>NX</th><th>需求的實質 GDP</th></tr>
  ${[M.WHY.lo, P0, M.WHY.hi].map(p => `<tr><td>${p}</td><td>${D(p).C.toFixed(0)}</td><td>${D(p).I.toFixed(0)}</td><td>${D(p).G}</td><td>${D(p).NX.toFixed(1)}</td><td>${M.yOf(p).toFixed(0)}</td></tr>`).join('')}</table>`;
const rounds = (r, k) => Array.from({ length: k }, (_, i) => n1(r(i))).join(' + ');

export const PAGES = [
  {
    kicker: "第 3 章", title: "國民所得與物價決定", sub: "總合需求與總合供給",
    body: `
      <p class="lede">是什麼決定了經濟的總產出與物價水準?又是什麼讓它們偏離應有的位置?</p>
      <p><b>AD–AS 模型</b>用同一張圖上的三條曲線來回答:縱軸是<b>物價水準</b>,橫軸是<b>實質 GDP</b>。<b>總合需求</b>(AD)是所有人在每個物價水準下想購買的總量;<b>短期總合供給</b>(SRAS)是在工資固定時,廠商在每個物價水準下的產出;<b>長期總合供給</b>(LRAS)則立在<b>充分就業產出</b>處。</p>
      <p>圖中是一個假設的經濟體,充分就業產出為 $${YF} 十億。支出下降,AD 左移:均衡沿著 SRAS 下滑到 $${LO.y} 十億,紅色區段就是 $${n0(-LO.gap)} 十億的<b>衰退缺口</b>。支出回升後又過頭:產出越過充分就業,升到 $${HI.y} 十億,形成<b>通膨缺口</b>。</p>
      <p>本章先建立各條曲線(3.1–3.4),再把它們合在一起(3.5–3.6),說明經濟如何在長期自行填補缺口(3.7),以及政府支出與稅收如何更快填補缺口(3.8–3.9)。在考試中,你畫這張圖的次數會比其他任何圖都多。</p>
    `,
    cam: { target: [ST.open + 0.4, 0.1, 0], az: -16, el: 9, dist: 34 }, lit: 'gap', look: {}, scene: 'open',
    fig: "總合需求與總合供給",
  },
  {
    kicker: '3.1', title: "總合需求", sub: "為什麼曲線向右下傾斜",
    body: `
      <p class="lede"><b>總合需求</b>是家庭、廠商、政府與外國人在每個物價水準下想購買的實質 GDP 總量:<i>C</i> + <i>I</i> + <i>G</i> + <i>NX</i>。</p>
      <p>AD 向右下傾斜,但原因與單一商品的需求不同:<i>所有東西</i>都沒有更便宜的替代品。有三種效果使整體物價水準上升時支出下降:</p>
      <ul>
        <li><b>實質財富效果。</b>物價水準上升,人們的貨幣與儲蓄能買到的東西變少,因此減少消費(<i>C</i> 下降)。</li>
        <li><b>利率效果。</b>物價較高時,人們買同樣的東西需要更多貨幣;他們多借少貸,利率因此上升,對利率敏感的支出下降(主要是 <i>I</i>)。</li>
        <li><b>匯率效果</b>(外國購買效果)。本國商品相對於外國商品變貴,出口下降,進口上升(<i>NX</i> 下降)。</li>
      </ul>
      <p>在這個假設的經濟體中(單位:十億美元):</p>
      ${demandTable}
      <p>紅點沿著 AD 滑動:物價水準的變動是<b>沿著</b> AD 的移動,絕不是 AD 的移位。</p>
    `,
    cam: { target: [ST.why + 0.2, -0.6, 0], az: -8, el: 6, dist: 40 }, lit: 'spend', look: {}, scene: 'why',
    fig: "支出隨物價水準而變",
  },
  {
    kicker: '3.1', title: "什麼會使總合需求移動", sub: "每個物價水準下的支出變動",
    body: `
      <p class="lede">當 <i>C</i>、<i>I</i>、<i>G</i> 或 <i>NX</i> 因物價水準以外的任何原因改變時,AD 就會<b>移位</b>。</p>
      <ul>
        <li><b>消費</b>:家庭財富(股價與房價)、消費者信心與預期、家庭負債、個人所得稅與移轉支付。</li>
        <li><b>投資</b>:利率(由貨幣市場決定,見第 4 章)、企業信心與預期利潤、企業稅、新技術、廠商閒置產能的多寡。</li>
        <li><b>政府購買</b>:各級政府對商品與勞務的支出。</li>
        <li><b>淨出口</b>:國外所得(貿易夥伴愈富有,買我們的出口品愈多)、匯率(美元走強會降低 <i>NX</i>)、偏好。</li>
      </ul>
      <p>每個物價水準下支出增加,AD 就向<b>右</b>移;減少則向<b>左</b>移。圖中 AD 向兩邊各移動 $${M.SHIFT} 十億:向左,如信心下滑使消費與投資減少;向右,如支出熱潮。</p>
      <p>注意方向用語:美元走強是 AD <i>減少</i>;利率降低是 AD <i>增加</i>。</p>
    `,
    cam: { target: [ST.open + 0.6, 0.1, 0], az: -4, el: 4, dist: 30 }, lit: 'ad', look: {}, scene: 'open',
    fig: "AD 向左移,也向右移",
  },
  {
    kicker: '3.2', title: "支出乘數", sub: "一美元的新支出,會變成好幾美元的所得",
    body: `
      <p class="lede">新的支出就是某人的所得。他們會花掉其中一部分,那又是別人的所得,如此一輪輪下去:總支出的增加是最初變動的數倍。</p>
      <p><b>邊際消費傾向</b>,MPC = Δ<i>C</i>/Δ<i>DI</i>,是每多一美元可支配所得中被花掉的比例;<b>邊際儲蓄傾向</b>,MPS,則是被儲蓄的比例。每多一美元不是花掉就是存起來,所以 MPC + MPS = 1。</p>
      <p>當 MPC = ${MPC},政府多購買 $${M.DG} 十億。圖中以長條呈現各輪支出:</p>
      <p class="data">${rounds(M.roundG, 5)} + …</p>
      <p>每一輪是上一輪的 ${MPC}。疊起來後,總和趨近於</p>
      <div class="eq">Δ 實質 GDP = Δ<i>G</i> × 1/(1 − MPC) = ${M.DG} × ${KS} = ${M.DY_G.toFixed(0)}</div>
      <p><b>支出乘數</b>是 1/(1 − MPC) = 1/MPS = ${KS}。它適用於任何最初的支出變動:投資、消費或淨出口,和 <i>G</i> 一樣。MPC 愈大,後面各輪愈大,乘數也愈大。</p>
      <p>乘數給出 AD 的移動幅度:也就是物價水準不變時實質 GDP 的變動。它是實質 GDP 變動的<i>最大值</i>(3.8)。</p>
    `,
    cam: { target: [ST.mult - 7.2, 0.2, 0], az: -6, el: 6, dist: 30 }, lit: 'gspend', look: {}, scene: 'mult',
    fig: "每一輪都是上一輪乘以 MPC",
  },
  {
    kicker: '3.2', title: "租稅乘數與平衡預算乘數", sub: "稅收變動從少一輪開始",
    body: `
      <p class="lede">減稅增加的是可支配所得,而不是支出。家庭在第一輪開始之前就會先儲蓄一部分,所以租稅乘數比較小。</p>
      <p>減稅 $${M.DT} 億,MPC = ${MPC}:家庭花費 ${MPC} × ${M.DT} = $${(M.MPC * M.DT).toFixed(0)} 億,儲蓄 $${(M.MPS * M.DT).toFixed(0)} 億(灰色)。接下來各輪與前面相同,所以總額是 ${(M.MPC * M.DT).toFixed(0)} × ${KS} = $${M.DY_T.toFixed(0)} 億。</p>
      <div class="eq">租稅乘數 = −MPC/(1 − MPC) = −MPC/MPS = −${MPC}/${MPS} = ${KT}</div>
      <p>它是負的:<i>增稅</i>會使實質 GDP 下降。它的絕對值永遠比支出乘數小 1(${KS} 對 ${n0(-M.KT)})。<b>移轉支付</b>(失業給付、社會安全福利)的變動,就像符號相反的稅收變動:移轉支付增加 $${M.DT} 億,實質 GDP 增加 $${M.DY_T.toFixed(0)} 億。</p>
      <p><b>平衡預算。</b>把 <i>G</i> 和稅收同時增加相同的 $${M.DG} 億:支出帶來 +${M.DY_G.toFixed(0)},稅收帶來 −${M.DY_T.toFixed(0)},所以實質 GDP 增加 $${M.DY_BB.toFixed(0)} 億,恰好等於 <i>G</i> 的變動。<b>平衡預算乘數</b>為 1。</p>`,
    cam: { target: [ST.mult + 5.6, 0.2, 0], az: 3, el: 6, dist: 44 }, lit: 'taxcut', look: {}, scene: 'mult',
    fig: "減稅,其中一部分被儲蓄",
  },
  {
    kicker: '3.3', title: "短期總合供給", sub: "工資僵固使曲線向右上傾斜",
    body: `
      <p class="lede"><b>短期總供給</b>是在某些投入價格(尤其是名目工資)固定的期間內,廠商在每一個物價水準下所生產的實質 GDP 數量。</p>
      <p>工資由合約決定,調整緩慢:這叫<b>僵固</b>。當物價水準從 ${P0} 上升到 ${M.SR.hi},廠商賣得更貴,名目工資卻仍是 ${M.W0}。每單位產出的利潤更高,相對於產出,勞動也變便宜了(<b>實質工資</b>降到 ${M.realW(M.SR.hi).toFixed(1)}),所以廠商雇用更多人、生產更多:$${M.srY(M.SR.hi).toFixed(0)} 億,而不是 $${YF} 億。物價下跌時則相反。</p>
      <p>當生產每一種產出水準的成本改變時,SRAS 會<b>移動</b>:</p>
      <ul>
        <li><b>投入價格</b>:名目工資、能源、原物料。成本上升,SRAS 左移。</li>
        <li><b>生產力</b>:每位工人產出更多,每單位成本降低;SRAS 右移。</li>
        <li><b>通膨預期</b>:如果工人預期物價上漲,就會要求更高工資;SRAS 左移。</li>
        <li><b>政府對生產者的作為</b>:營業稅與管制(左移)、補貼(右移)。</li>
      </ul>
      <p>突然的移動稱為<b>供給衝擊</b>(3.6)。向左移動是 SRAS 的<i>減少</i>,儘管曲線看起來更高。</p>`,
    cam: { target: [ST.sras + 0.2, 0.1, 0], az: -6, el: 6, dist: 42 }, lit: 'wages', look: {}, scene: 'sras',
    fig: "物價會變動;工資卻固定不動",
  },
  {
    kicker: '3.4', title: "長期總合供給", sub: "在充分就業產出處呈垂直",
    body: `
      <p class="lede">在長期,所有價格(包括工資)都有時間調整。這時物價水準不再影響產量:<b>LRAS</b> 是垂直的。</p>
      <p>它的位置就是<b>充分就業產出</b>(潛在產出,<i>Y</i><sub>F</sub>):當失業率處於<b>自然失業率</b>時,經濟憑藉其資源與技術所能生產的產出。這裡是 $${YF} 億。把每個價格和每個工資都加倍,廠商也沒有理由多生產。</p>
      <p>LRAS 與<b>生產可能曲線</b>(第 1 章)說的是同一件事。PPC 上的一點代表所有資源都被充分利用:產出在 LRAS 上。PPC 內部的一點表示有資源閒置:產出在 LRAS 左邊,即緊縮缺口。</p>
      <p>使 PPC 向外移動的因素也使 LRAS 右移:更多或更好的<b>勞動</b>(人口、教育與訓練:人力資本)、更多<b>實體資本</b>、更好的<b>技術</b>、更多<b>自然資源</b>。在圖中,潛在產出成長 ${(100 * M.GROW).toFixed(0)}%,從 $${YF} 增加到 $${M.YF2.toFixed(0)} 億。這就是<b>經濟成長</b>;第 5 章會再討論其成因。</p>
      <p>AD 或 SRAS 的變動會改變短期產出;只有經濟生產能力的變動才會移動 LRAS。</p>`,
    cam: { target: [ST.lras - 0.2, 0.2, 0], az: -4, el: 5, dist: 50 }, lit: 'growth', look: {}, scene: 'lras',
    fig: "成長:PPC 向外,LRAS 向右",
  },
  {
    kicker: '3.5', title: "AD–AS 模型中的均衡", sub: "短期與長期,以及產出缺口",
    body: `
      <p class="lede"><b>短期均衡</b>在 AD 與 SRAS 的交點:它決定物價水準與實質 GDP。當這一點同時也在 LRAS 上,經濟就處於<b>長期均衡</b>。</p>
      <p>經濟一開始在那裡:物價水準 ${P0},實質 GDP $${YF} 億,失業率在自然失業率。接著:</p>
      <ul>
        <li>均衡產出<b>低於</b> <i>Y</i><sub>F</sub>:<b>緊縮</b>(負的)<b>產出缺口</b>。在 $${LO.y} 億時,缺口為 ${LO.y} − ${YF} = −$${n0(-LO.gap)} 億,佔潛在產出的 ${n0(-100 * LO.gap / YF)}%。失業率高於自然失業率。</li>
        <li>均衡產出<b>高於</b> <i>Y</i><sub>F</sub>:<b>膨脹</b>(正的)缺口。在 $${HI.y} 億時為 +$${n0(HI.gap)} 億。失業率低於自然失業率,物價面臨上漲壓力。</li>
      </ul>
      <p><b>考試時怎麼畫。</b>標出座標軸(物價水準;實質 GDP 或實質產出)、曲線 AD、SRAS 和 LRAS,並在座標軸上標出均衡物價水準與產出(PL<sub>1</sub>、<i>Y</i><sub>1</sub>),<i>Y</i><sub>F</sub> 標在 LRAS 下方。緊縮缺口是 <i>Y</i><sub>1</sub> 在 <i>Y</i><sub>F</sub> 左邊;膨脹缺口則在右邊。</p>`,
    cam: { target: [ST.open - 0.2, -0.4, 0], az: 8, el: 12, dist: 32 }, lit: 'gap', look: {}, scene: 'open',
    fig: "與充分就業的缺口",
  },
  {
    kicker: '3.6', title: "需求衝擊", sub: "AD 移動;物價與產出同向變動",
    body: `
      <p class="lede">當 AD 移動時,均衡點沿著 SRAS 滑動:物價水準與實質 GDP 朝<b>相同</b>方向變動。</p>
      <table class="data"><tr><th></th><th>物價水準</th><th>實質 GDP</th><th>失業</th></tr>
        <tr><td>AD 左移(支出減少)</td><td>${P0} → ${LO.p}</td><td>${YF} → ${LO.y}</td><td>上升</td></tr>
        <tr><td>AD 右移(支出增加)</td><td>${P0} → ${HI.p}</td><td>${YF} → ${HI.y}</td><td>下降</td></tr></table>
      <p>推高物價的 AD 增加稱為<b>需求拉動型通膨</b>。請注意,AD 移動了 $${M.SHIFT} 億,但實質 GDP 只增加 $${n0(HI.gap)} 億:因為 SRAS 向右上傾斜,多出來的支出有一部分變成了更高的物價。</p>
      <p>回答 AD–AS 問題要寫成一條因果鏈:事件 → 哪條曲線、往哪個方向 → 新的物價水準、實質 GDP 與失業。股市崩盤:財富減少 → 消費減少 → AD 左移 → 物價水準下降、實質 GDP 下降、失業上升。</p>
      <p>在需求衝擊之後,短期內通膨與失業朝相反方向變動;第 5 章會把這畫成短期菲利普curve。</p>`,
    cam: { target: [ST.open + 0.2, 0, 0], az: -10, el: 5, dist: 31 }, lit: 'ad', look: {}, scene: 'open',
    fig: "物價與產出,一起來看",
  },
  {
    kicker: '3.6', title: "供給衝擊", sub: "SRAS 移動;物價與產出反向變動",
    body: `
      <p class="lede">當 SRAS 移動時,均衡點沿著 AD 滑動:物價水準與實質 GDP 朝<b>相反</b>方向變動。</p>
      <p><b>負向供給衝擊</b>,例如油價暴漲,會使每一種產出水準的成本上升:SRAS 左移。在圖中,物價水準從 ${P0} 上升到 ${ST2.p},實質 GDP 則降到 $${ST2.y} 億。物價上升同時產出下降,就是<b>停滯性通膨</b>;這種通膨是<b>成本推動型</b>。</p>
      <p>最有名的例子:阿拉伯國家對美國的石油禁運始於 1973 年 10 月,到 1974 年 1 月,油價已接近原來的四倍。經濟衰退從 1973 年 11 月持續到 1975 年 3 月,1974 年通膨達到兩位數;失業率在 1975 年 5 月升到 9.0%。</p>
      <p><b>正向供給衝擊</b>(能源變便宜、生產力大幅提升)使 SRAS 右移:物價下降<i>而且</i>產出增加,這裡分別是 ${BOON.p} 和 $${BOON.y} 億。</p>
      <p><b>兩條曲線同時移動。</b>如果 AD 右移而 SRAS 左移,物價水準一定上升,但實質 GDP 可能上升也可能下降:要看哪一個移動幅度較大。當兩種效果對同一個變數相互衝突時,在沒有更多資訊的情況下,變動方向是<b>不確定的</b>。</p>`,
    cam: { target: [ST.shock + 0.3, 0.1, 0], az: -12, el: 7, dist: 33 }, lit: 'shsras', look: {}, scene: 'shock',
    fig: "停滯性通貨膨脹",
  },
  {
    kicker: '3.7', title: "長期自我調整", sub: "工資調整,經濟回到 LRAS",
    body: `
      <p class="lede">放著不管,處於缺口中的經濟會回到充分就業產出,因為在長期,名目工資與其他投入價格會調整。</p>
      <p><b>緊縮缺口。</b>AD 下降;產出為 $${LO.y} 億,失業很高。許多工人在找工作,名目工資最終會下降。成本降低使 SRAS 右移,直到均衡點回到 LRAS:實質 GDP 又回到 $${LR2.y} 億,但物價水準較低,為 ${LR2.p}。</p>
      <p><b>膨脹缺口。</b>接著 AD 回升:從新的 SRAS 出發,產出超過潛在水準,達到 $${B2.y} 億。勞動力稀缺,名目工資上升;SRAS 左移,直到產出回到 $${YF} 億,物價水準為 ${P0}。</p>
      <p>無論哪種情況,長期都會回到 LRAS。需求衝擊會永久改變物價水準,但不會改變實質產出。</p>
      <p>問題在於時間。工資下降得很慢:工人抗拒減薪,合約又長達數年,所以衰退可能持續很久才會自行結束。這種延遲正是政策介入的理由(3.8)。</p>`,
    cam: { target: [ST.adj + 0.3, 0.1, 0], az: -8, el: 6, dist: 33 }, lit: 'adjsras', look: {}, scene: 'adj',
    fig: "SRAS 回移到 LRAS",
  },
  {
    kicker: '3.8', title: "財政政策", sub: "針對缺口的政府支出與租稅",
    body: `      <p class="lede"><b>財政政策</b>是運用政府購買、稅收與移轉性支出來移動 AD。<b>權衡性</b>財政政策是經由新法律所做的刻意調整:在美國,由國會與總統決定。</p>
      <ul>
        <li><b>擴張性</b>,用於衰退缺口:增加 <i>G</i>、減稅、增加移轉性支出。AD 右移:實質 GDP 上升、失業率下降、物價水準上升。</li>
        <li><b>緊縮性</b>,用於膨脹缺口:減少 <i>G</i>、增稅、減少移轉性支出。AD 左移:物價水準下降(或通貨膨脹率降低)、實質 GDP 下降。</li>
      </ul>
      <p>圖中的經濟一開始處於衰退缺口,產出為 $${LO.y} 十億。政府購買增加 $${M.POLICY_G.toFixed(0)} 十億;乘數為 ${KS},AD 右移 ${KS} × ${M.POLICY_G.toFixed(0)} = $${M.SHIFT} 十億,回到充分就業。之後景氣熱絡,出現膨脹缺口,而同樣幅度的 <i>G</i> 減少會將其消除。</p>
      <p>擴張性政策通常會使政府的<b>預算赤字</b>(支出減稅收)增加,或使盈餘減少;緊縮性政策則相反。</p>`,
    cam: { target: [ST.fis - 0.8, 0.1, 0], az: -8, el: 6, dist: 40 }, lit: 'fisad', look: {}, scene: 'fis',
    fig: "政策將 AD 移到 LRAS",
  },
  {
    kicker: '3.8', title: "需要多大的變動?", sub: "缺口除以乘數",
    body: `      <p class="lede">要消除缺口,支出或稅收的變動量等於缺口除以適當的乘數。</p>
      <p>衰退缺口為 $${n0(-LO.gap)} 十億,MPC = ${MPC}:</p>
      <ul>
        <li><b>用 <i>G</i></b>:${n0(-LO.gap)} ÷ ${KS} = 增加 $${M.GAP_MIN.toFixed(0)} 十億。</li>
        <li><b>用稅收</b>:${n0(-LO.gap)} ÷ ${n0(-M.KT)} = 減稅 $${(-LO.gap / -M.KT).toFixed(0)} 十億。需要更大的變動,因為減稅的一部分會被儲蓄。</li>
      </ul>
      <p>這些是 AP 考試期待的答案,而且題目常問<b>最小</b>變動量。這個字很重要:乘數假設物價水準不變。在向上傾斜的 SRAS 上,AD 移動的一部分會推高物價而非產出,所以圖中的 AD 必須移動 $${M.SHIFT} 十億(Δ<i>G</i> = $${M.POLICY_G.toFixed(0)} 十億),才能使實質 GDP 增加 $${n0(-LO.gap)} 十億。同理,乘數給出的是支出變動所造成實質 GDP 變動的<b>最大值</b>。</p>
      <p><b>時間落後</b>會削弱權衡性政策:要看出缺口、通過法律,以及支出實際發生,都需要時間。到那時缺口可能已經改變。</p>`,
    cam: { target: [ST.fis - 0.6, 0.1, 0], az: 6, el: 6, dist: 42 }, lit: 'gcol', look: {}, scene: 'fis',
    fig: "ΔG 與它帶來的移動",
  },
  {
    kicker: '3.9', title: "自動穩定機制", sub: "不需要新立法的財政政策",
    body: `      <p class="lede"><b>自動穩定機制</b>是指依現行法律,會自行逆著景氣循環方向變動的稅收與移轉性支出。</p>
      <ul>
        <li><b>累進所得稅。</b>所得增加時,每多賺的一塊錢被課稅的比例更高,因此稅收在景氣熱絡時比所得增加得更快,在衰退時也減少得更快。</li>
        <li><b>移轉性支出</b>,例如失業保險與食物補助(SNAP):衰退時符合資格的人變多,景氣熱絡時則變少。</li>
      </ul>
      <p>衰退時稅收減少、移轉性支出增加,所以可支配所得以及隨之而來的支出,下降幅度小於產出。景氣熱絡時則相反,使支出受到抑制。乘數的每一輪都會流失到稅收中,或以移轉性支出的形式回流,所以乘數較小,每次波動也較緩和。</p>
      <p>圖中是一個假設的景氣循環:灰色表示沒有穩定機制時實質 GDP 的波動幅度,黑色表示有穩定機制時的波動幅度。當經濟降到 <i>Y</i><sub>F</sub> 以下,徵收的稅收(紅色)下降,移轉性支出(藍色)上升。</p>
      <p>它們的作用沒有決策落後,但只能<b>緩和</b>缺口,無法消除缺口。它們也會使預算赤字在衰退時擴大、在景氣熱絡時縮小,而不需要任何投票。</p>`,
    cam: { target: [ST.stab - 4.0, -0.4, 0], az: -6, el: 5, dist: 40 }, lit: 'stabilizers', look: {}, scene: 'stab',
    fig: "逆著景氣循環操作",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const eqFacts = q => [["實質 GDP", `$${q.y.toFixed(0)} 十億`], ["物價水準", q.p.toFixed(1)], ["產出缺口", `${n0(q.gap)}(十億美元)`]];
const at = (s, key, a, b) => M.eq(a(M.clk(s, key)), b(M.clk(s, key)));
const open = s => at(s, 'open', M.openA, () => 0), shock = s => at(s, 'shock', () => 0, M.shockS), adj = s => at(s, 'adj', M.adjA, M.adjS), fis = s => at(s, 'fis', M.fisA, () => 0);
const lrasPlate = { text: `長期總合供給:在充分就業產出處呈垂直。長期下工資與物價完全調整,所以產出由資源與技術決定,而非物價水準。`, facts: () => [['Y_F', `$${YF} 十億`], ['unemployment', "位於自然率"]] };
const adPlate = sA => [["AD 的移動", `${n0(sA / E.b)}(十億美元)`]];
const srPlate = sS => [["SRAS 的移動", `${n0(-sS / E.d)}(十億美元)`]];
export const PLATES = {
  lras: lrasPlate, shlras: lrasPlate, adjlras: lrasPlate, fislras: lrasPlate,
  ad: { text: "總合需求。當各物價水準下的支出減少(財富或信心下降、美元走強)時左移,支出增加時右移。", facts: s => adPlate(M.openA(M.clk(s, 'open'))) },
  sras: { text: "短期總合供給,在這一頁沒有改變:這裡的衝擊來自需求面。", facts: () => [['slope', `每 $ 十億 ${E.d}`]] },
  gap: { text: "短期均衡(藍色)在 AD 與 SRAS 的交點;紅色是它與充分就業產出的距離:產出缺口。物價軸上的藍色區間是物價水準相對於 100 的變動。", facts: s => eqFacts(open(s)) },
  adcurve: { text: "總合需求:各物價水準下所需求的實質 GDP。它向下傾斜,是因為財富效果、利率效果與匯率效果。", facts: () => [["在物價水準 100 時", `$${M.yOf(100).toFixed(0)} 十億`], ["物價水準每變動一點", `−$${(1 / E.b).toFixed(0)} 十億`]] },
  slide: { text: "沿著 AD 的移動:只有物價水準改變。AD 的移動則需要各物價水準下的支出發生變化。", facts: s => { const p = M.whyP(M.clk(s, 'why')); return [["物價水準", p.toFixed(1)], ["需求的實質 GDP", `$${M.yOf(p).toFixed(0)} 十億`]]; } },
  spend: { text: "所需求的實質 GDP,逐項拆開來看。G 固定;C 透過財富效果隨物價水準下降,I 透過利率效果,NX 透過匯率效果。", facts: s => { const d = D(M.whyP(M.clk(s, 'why'))); return [['C', d.C.toFixed(0)], ['I', d.I.toFixed(0)], ['G', `${d.G}`], ['NX', d.NX.toFixed(1)]]; } },
  gspend: { text: `政府多買 $${M.DG} 十億(紅色)。這對某人而言是所得,他會花掉其中的 ${MPC};依此類推,每一輪是上一輪的 ${MPC}。累積的總量趨近 ${M.DG}/(1 − ${MPC}) = ${M.DY_G.toFixed(0)}。`, facts: s => { const n = Math.min(Math.ceil(M.multN(M.clk(s, 'mult')) - 0.4), M.ROUNDS); return [['rounds', `${Math.max(n, 0)}`], ["目前累計", `$${M.sumG(Math.max(n, 0)).toFixed(1)} 十億`], ['multiplier', KS]]; } },
  taxcut: { text: `減稅 $${M.DT} 十億。家庭儲蓄其中的 ${MPS}(灰色),花掉 ${(M.MPC * M.DT).toFixed(0)};接著各輪的進行與支出相同。累積的總量趨近 ${M.DY_T.toFixed(0)}。`, facts: s => { const n = Math.min(Math.ceil(M.multN(M.clk(s, 'mult')) - 0.4), M.ROUNDS); return [['rounds', `${Math.max(n, 0)}`], ["目前累計", `$${M.sumT(Math.max(n, 0)).toFixed(1)} 十億`], ["租稅乘數", KT]]; } },
  balanced: { text: `G 與稅收都增加 $${M.DG} 十億:支出使產出增加 ${M.DY_G.toFixed(0)},稅收使產出減少 ${M.DY_T.toFixed(0)}。實質 GDP 增加的量等於 G 的變動:平衡預算乘數為 1。`, facts: () => [["來自 G", `+${M.DY_G.toFixed(0)}`], ["來自稅收", `−${M.DY_T.toFixed(0)}`], ['net', `+${M.DY_BB.toFixed(0)}`]] },
  srcurve: { text: "短期總合供給:向上傾斜,因為名目工資與某些其他投入價格在一段時間內是固定的。", facts: () => [['slope', `每 $ 十億 ${E.d}`], ["在物價水準 100 時", `$${YF} 十億`]] },
  srlras: lrasPlate,
  srpoint: { text: "沿著 SRAS 的移動:物價水準改變而名目工資不變,所以產出改變。", facts: s => { const p = M.srP(M.clk(s, 'sras')); return [["物價水準", p.toFixed(1)], ["供給的實質 GDP", `$${M.srY(p).toFixed(0)} 十億`]]; } },
  wages: { text: "廠商的售價(藍色)與付給員工的工資(灰色)。短期內工資是僵固的,所以實質工資 W/P 與物價水準反向變動。", facts: s => { const p = M.srP(M.clk(s, 'sras')); return [["物價水準", p.toFixed(1)], ["名目工資", `${M.W0}`], ["實質工資", M.realW(p).toFixed(1)]]; } },
  ppc: { text: "生產可能曲線。曲線上的點代表所有資源都充分運用,這是 PPC 對應 LRAS 上的產出。", facts: () => [["在曲線上", "充分就業"], ["在曲線內側", "衰退缺口"]] },
  growth: { text: "成長:更多勞動、資本、人力資本、自然資源或更好的技術,會使 PPC 向外擴張,同時使 LRAS 右移。", facts: s => { const u = M.lrU(M.clk(s, 'lras')); return [["潛在產出", `$${(YF + (M.YF2 - YF) * u).toFixed(0)} 十億`], ['growth', `${(100 * M.GROW * u).toFixed(1)}%`]]; } },
  lrcurve: lrasPlate,
  shad: { text: "總合需求,沒有改變:供給衝擊使均衡沿著它移動。", facts: () => [["在物價水準 100 時", `$${YF} 十億`]] },
  shsras: { text: "SRAS 因供給衝擊而移動:成本上升(油價大漲)時左移,成本下降時右移。", facts: s => srPlate(M.shockS(M.clk(s, 'shock'))) },
  sheq: { text: "負向供給衝擊:物價水準上升、產出下降,即停滯性通貨膨脹。正向供給衝擊:物價水準下降、產出增加。", facts: s => eqFacts(shock(s)) },
  adjad: { text: "總合需求:下降而出現衰退缺口;之後回升,出現膨脹缺口。", facts: s => adPlate(M.adjA(M.clk(s, 'adj'))) },
  adjsras: { text: "SRAS 隨名目工資調整而移動:失業率高、工資下降時右移,勞動稀少、工資上升時左移。當產出回到充分就業時便停止。", facts: s => srPlate(M.adjS(M.clk(s, 'adj'))) },
  adjeq: { text: "均衡。每一種調整都會在 LRAS 上結束;只剩物價水準改變了。", facts: s => eqFacts(adj(s)) },
  fisad: { text: `總合需求,因政策而移動:每 $1 的 G 使它移動 $${KS}。政策的目標是讓均衡落在 LRAS 上。`, facts: s => adPlate(M.fisA(M.clk(s, 'fis'))) },
  fissras: { text: "短期總合供給,在這裡不受財政政策影響。", facts: () => [['slope', `每 $ 十億 ${E.d}`]] },
  fiseq: { text: "均衡與其缺口:財政政策移動 AD,直到缺口消除。", facts: s => eqFacts(fis(s)) },
  gcol: { text: `政府購買的變動。+${M.POLICY_G.toFixed(0)} 是擴張性,−${M.POLICY_G.toFixed(0)} 是緊縮性。`, facts: s => [['ΔG', `${n0(M.fisG(M.clk(s, 'fis')))}(十億美元)`], ['now', M.fisPhase(M.clk(s, 'fis'))]] },
  cycle: { text: "假設的景氣循環中的實質 GDP。灰色:沒有自動穩定機制時的波動。黑色:有自動穩定機制時,較為緩和。", facts: () => [["沒有穩定機制時的波動", `±$${M.STAB.amp} 十億`], ["有穩定機制時的波動", `±$${(M.STAB.amp * M.STAB.damp).toFixed(0)} 十億`]] },
  now: { text: "經濟目前在循環中的位置:它的產出缺口決定稅收與移轉性支出。", facts: s => [["產出缺口", `${n0(M.gapAt(M.stabT(M.clk(s, 'stab'))))}(十億美元)`]] },
  stabilizers: { text: "徵收的稅收(紅色)與支付的移轉性支出(藍色),以相對於充分就業的變動量表示。衰退時稅收減少、移轉性支出增加;景氣熱絡時則相反。不需要新的法律。", facts: s => { const g = M.gapAt(M.stabT(M.clk(s, 'stab'))); return [['taxes', `${n1(M.taxes(g) - M.taxes(0))}(十億美元)`], ['transfers', `${n1(M.transfers(g) - M.transfers(0))}(十億美元)`]]; } },
};
