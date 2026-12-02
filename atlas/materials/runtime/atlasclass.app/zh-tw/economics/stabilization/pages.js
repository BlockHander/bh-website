// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; the economy is hypothetical throughout.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const n0 = v => (v < -1e-9 ? '−' : '') + Math.round(Math.abs(v)).toLocaleString('en-US');
const d = v => `$${n0(v)} billion`;
const pc = (v, n = 0) => `${v.toFixed(n)}%`;
const EC = M.EC, CH = M.CH, R = M.RECESS, B = M.BOOM, P = M.PTS, LF0 = M.LF0, LF1 = M.LF1;
const TAXM = CH.mpc / (1 - CH.mpc);                      // the tax multiplier, in size
const DG = M.AD_SHIFT / M.MULT, DT = M.AD_SHIFT / TAXM;  // the spending rise, or tax cut, that moves AD far enough
const ph = M.philAt(0.25), pl = M.philAt(0.75);           // the swing's two ends
const Q = M.QT, QS = M.qtmAt(0.4);
const D = M.DEBT, SUR = D.def.findIndex(v => v < 0);
const G1 = M.growthOf(0), G2 = M.growthOf(M.LF.bMax), Y20a = M.pathY(0, M.LF.years), Y20b = M.pathY(M.LF.bMax, M.LF.years);
const KMAX = 1 + M.GR.each * M.GR.steps.length;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第 5 章", title: "穩定政策的長期影響", sub: "政策當下做了什麼,又留下了什麼",
    body: `
      <p class="lede">財政政策與貨幣政策能讓經濟走出衰退,或為過熱的景氣降溫。本章追蹤每一項政策在短期之後的影響:對通貨膨脹、國債與長期成長的作用。</p>
      <p>這張圖把一項政策呈現為一條相連的圖表鏈:上方是貨幣市場與投資,下方是總合需求與總合供給。一個假設的經濟體正處於衰退:實質 GDP 為 ${d(R.y)},低於充分就業產出 ${d(EC.yf)}。中央銀行買進債券,於是貨幣供給增加(紅色),利率下降(藍色)。借款變便宜使投資增加,總合需求右移,直到缺口消失。</p>
      <p>本單元的每一道考題都是像這樣的一條鏈:一個原因、一條移動的曲線,以及它對下一張圖的影響。請畫出每張圖,標示座標軸與曲線,並標明每個變動的方向。</p>
      <p>接著看長期。<b>菲利浦曲線</b>只在預期趕上之前,才讓通膨與失業互相取捨。長期而言,貨幣成長只會推高物價。赤字會增加<b>國債</b>,並可能<b>排擠</b>用來累積資本的民間投資,連帶影響未來的成長。最後幾頁探討是什麼讓經濟成長,以及政策能做些什麼。</p>
    `,
    cam: { target: [ST.chain - 0.6, 0.5, 0], az: -8, el: 5, dist: 47 }, lit: 'ad', look: {}, scene: 'chain',
    fig: "一項政策,三張圖",
  },
  {
    kicker: '5.1', title: "短期的政策行動", sub: "從政策工具到產出與物價水準",
    body: `
      <p class="lede">短期內,財政政策與貨幣政策都是透過移動<b>總合需求</b>來發揮作用。</p>
      <p>圖中<b>擴張性貨幣政策</b>的步驟如下:</p>
      <ol>
        <li>中央銀行買進政府債券(<b>公開市場買進</b>)。銀行準備金增加,貨幣供給從 ${d(CH.m0)} 增加到 ${d(CH.m1)}:<i>MS</i> 右移。</li>
        <li>在貨幣市場中,名目利率從 ${pc(CH.i0)} 降到 ${pc(M.I1)}。</li>
        <li>對利率敏感的投資,從 ${d(CH.inv0)} 增加到 ${d(M.INV1)}。</li>
        <li>邊際消費傾向為 ${CH.mpc},支出乘數為 1/(1 − ${CH.mpc}) = ${M.MULT},所以 AD 右移 ${M.DINV} × ${M.MULT} = ${d(M.AD_SHIFT)}。</li>
        <li>實質 GDP 從 ${d(R.y)} 增加到 ${d(EC.yf)},失業率下降,物價水準從 ${R.p} 上升到 ${EC.p0}。</li>
      </ol>
      <p>產出的增加小於 AD 的移動幅度(${n0(EC.yf - R.y)},而不是 ${n0(M.AD_SHIFT)}),因為 SRAS 向右上方傾斜:額外的支出有一部分變成了物價上漲。</p>
      <p>其他工具也產生相同的鏈:較低的<b>貼現率</b>,或較低的<b>準備金利率</b>。聯邦準備理事會自 2008 年起對準備金支付利息,並自 2019 年起採用<b>充足準備金</b>架構:主要透過自己設定的利率(主要是準備金餘額利率)來引導短期利率,而不是改變準備金的數量。<b>法定準備率</b>自 2020 年 3 月 26 日起為 0%。<b>緊縮性</b>政策(賣出債券、調高這些利率)則讓每個箭頭反向而行。</p>
      <p><b>財政政策</b>直接移動 AD:增加政府購買(<i>G</i>)、減稅或增加移轉支付會使 AD 上升;反之則使其下降。</p>
    `,
    cam: { target: [ST.chain - 0.7, 4.4, 0], az: -3, el: 3, dist: 33 }, lit: 'ms', look: {}, scene: 'chain',
    fig: "貨幣、利率、投資、產出",
  },
  {
    kicker: '5.1', title: "縮小缺口", sub: "採用哪種政策、力道多大、多快見效",
    body: `
      <p class="lede">政策依缺口而定:衰退缺口用擴張性政策,通膨缺口用緊縮性政策。</p>
      <p>左圖中,產出為 ${d(R.y)},低於充分就業的 ${d(EC.yf)}:有 ${d(EC.yf - R.y)} 的<b>衰退缺口</b>,失業率高於自然失業率。要消除缺口,AD 需要移動 ${d(M.AD_SHIFT)},比缺口還大,因為過程中物價水準會上升。在 MPC 為 ${CH.mpc} 時,這相當於增加 ${d(DG)} 的政府購買(× ${M.MULT}),或減稅 ${d(DT)}(× ${TAXM},即稅收乘數,較小是因為減稅的一部分會被儲蓄)。</p>
      <p>右圖中,產出為 ${d(B.y)}:這是<b>通膨缺口</b>。緊縮性政策(減少 <i>G</i>、提高稅收、公開市場賣出)使 AD 左移,物價水準從 ${B.p} 下降到 ${EC.p0}。</p>
      <p><b>政策組合。</b>兩種政策可以合併使用。兩者都擴張:AD 必定上升,但利率不確定(擴張性財政使貨幣需求與利率上升;擴張性貨幣則使利率下降)。擴張性財政搭配緊縮性貨幣:利率必定上升,AD 的變化則不確定。</p>
      <p><b>時間落後。</b>政策的作用較遲。從資料中發現問題需要時間(<b>認知落後</b>),決定並通過政策也需要時間(國會動作慢;聯邦公開市場委員會每年開會八次),支出作出反應也需要時間。若刺激措施在經濟已經復甦後才到來,反而會把經濟推入通膨缺口。<b>自動穩定機制</b>(所得稅、失業保險)的作用則沒有決策落後。</p>
    `,
    cam: { target: [ST.gap - 0.4, 0.3, 0], az: -2, el: 3, dist: 46 }, lit: 'gapL', look: {}, scene: 'gap',
    fig: "把 AD 移到充分就業",
  },
  {
    kicker: '5.2', title: "菲利普曲線", sub: "通貨膨脹與失業之間的短期取捨",
    body: `
      <p class="lede"><b>短期菲利普曲線</b>(SRPC)顯示通貨膨脹率與失業率之間的負向關係。</p>
      <p>這是從另一個角度看 AD–AS 模型。左側,AD 沿著不動的 SRAS 向右、向左移動。右側,同一個經濟體被畫成失業率對通貨膨脹率。</p>
      <ul>
        <li>AD 右移:實質 GDP 上升到 ${d(ph.y)},廠商僱用更多人,失業率下降到 ${pc(ph.u, 1)},物價上漲得更快:通貨膨脹 ${pc(ph.pi, 1)}。這是沿著 SRPC <b>向左上方移動</b>。</li>
        <li>AD 左移:產出 ${d(pl.y)},失業率 ${pc(pl.u, 1)},通貨膨脹 ${pc(pl.pi, 1)}。這是沿著 SRPC <b>向右下方移動</b>。</li>
      </ul>
      <p>所以,<b>AD 的變動是沿著 SRPC 的移動</b>。擴張性政策在短期內以較高的通貨膨脹換取較低的失業率。</p>
      <p><b>長期菲利普曲線</b>(LRPC)在<b>自然失業率</b>處是垂直的,此處為 ${pc(EC.un)}:即摩擦性失業加結構性失業,也就是充分就業產出時的失業率。它相當於這張圖中的 LRAS。SRPC 與它相交之處,通貨膨脹等於人們預期的通貨膨脹(此處為 ${pc(EC.pe)})。</p>
      <p>考試時,要標出座標軸(失業率、通貨膨脹率)、曲線(SRPC、LRPC),以及橫軸上的自然失業率。</p>`,
    cam: { target: [ST.phil - 0.2, 0.3, 0], az: -2, el: 3, dist: 46 }, lit: 'philSRPC', look: {}, scene: 'phil',
    fig: "AD 移動,經濟沿著 SRPC 滑動",
  },
  {
    kicker: '5.2', title: "預期與長期", sub: "為什麼取捨關係無法持久",
    body: `
      <p class="lede">當<b>預期通貨膨脹</b>改變,或總供給受到衝擊時,SRPC 會移動。長期而言,經濟會回到自然失業率,通貨膨脹則停在人們已經預期的水準。</p>
      <p>這張圖依序播放四個步驟,兩張圖的步驟相同:</p>
      ${tbl(['', "實質 GDP", "物價水準", 'unemployment', 'inflation'], Object.entries(P).map(([k, q]) => [k, d(q.y).replace(' billion', ' bn'), q.p, pc(q.u), pc(q.pi)]))}
      <ul>
        <li><b>A → B</b>:擴張性政策使 AD 右移。沿著 SRPC<sub>1</sub>,失業率下降到 ${pc(P.B.u)},通貨膨脹率上升到 ${pc(P.B.pi)}。</li>
        <li><b>B → C</b>:勞工開始預期 ${pc(M.EXP.pe1)} 的通貨膨脹,並爭取到較高的名目工資。SRAS 左移,在較高的物價水準上回到充分就業;SRPC 上移(右移)到 SRPC<sub>2</sub>。失業率回到 ${pc(EC.un)},通貨膨脹率仍維持 ${pc(P.C.pi)}。</li>
        <li><b>C → D</b>:緊縮性政策使 AD 移回。沿著 SRPC<sub>2</sub>,失業率上升到 ${pc(P.D.u)},通貨膨脹率下降到 ${pc(P.D.pi)}:<b>通貨緊縮(降低通膨)</b>要付出衰退的代價。</li>
        <li><b>D → A</b>:預期下降,SRAS 右移,SRPC 移回下方。</li>
      </ul>
      <p>所以 LRPC 是垂直的:長期而言,改變 AD 的政策只會改變通貨膨脹,不會改變失業率。</p>
      <p><b>負向供給衝擊</b>(例如油價暴漲)使 SRAS 左移、SRPC 右移:通貨膨脹與失業同時升高,這就是<b>停滯性通貨膨脹</b>,如 1973–74 年與 1978–79 年的石油危機。自然失業率本身改變(例如工作媒合變好)時,LRPC 會移動。</p>`,
    cam: { target: [ST.expect - 0.2, 0.3, 0], az: -2, el: 3, dist: 46 }, lit: 'expectSRPC', look: {}, scene: 'expect',
    fig: "A → B → C → D → A",
  },
  {
    kicker: '5.3', title: "貨幣成長與通貨膨脹", sub: "貨幣數量學說",
    body: `
      <p class="lede">長期而言,通貨膨脹來自貨幣供給成長快於實質產出。</p>
      <div class="eq">${tex(String.raw`M \times V = P \times Q`)}</div>
      <p><i>M</i> 是貨幣供給;<i>V</i> 是<b>貨幣流通速度</b>,指每一塊錢一年內用來購買最終財貨的次數;<i>P</i> 是物價水準;<i>Q</i> 是實質產出,所以 <i>P</i> × <i>Q</i> 就是名目 GDP。這個等式依定義成立:流通速度就是以名目 GDP ÷ <i>M</i> 來衡量。在一個假設的經濟中,貨幣 ${d(Q.m0)}、名目 GDP ${d(Q.m0 * Q.v)},得出 <i>V</i> = ${Q.v}。</p>
      <p><b>貨幣數量學說</b>另外加上兩個假設:流通速度穩定,而且長期而言實質產出由實質因素(勞動、資本、技術)在充分就業下決定,而不是由貨幣決定。於是 <i>P</i> 必定隨 <i>M</i> 變動。</p>
      <p>圖中貨幣供給增為兩倍,達 ${d(2 * Q.m0)}。藍色板塊(<i>M</i> × <i>V</i>)面積加倍,所以紅色板塊(<i>P</i> × <i>Q</i>)也必須加倍。一段時間內產出高於潛在產出(${d(QS.q)},物價水準 ${QS.p.toFixed(2)}):短期內貨幣不是中性的。之後產出回到 ${d(Q.q0)},只有物價水準改變了:從 ${Q.p0.toFixed(2)} 變為 ${(2 * Q.p0).toFixed(2)}。</p>
      <p>這就是<b>長期貨幣中立性</b>:貨幣供給的變動只會改變名目變數(物價、名目工資、名目 GDP),不會改變實質變數(實質 GDP、失業率、實質利率)。</p>`,
    cam: { target: [ST.qtm - 2.0, 0.6, 0], az: -8, el: 7, dist: 40 }, lit: 'pq', look: {}, scene: 'qtm',
    fig: "M 加倍,長期而言 P 也加倍",
  },
  {
    kicker: '5.3', title: "以成長率表示的貨幣成長", sub: "從貨幣數量學說到通貨膨脹率",
    body: `
      <p class="lede">以成長率來寫,貨幣數量方程式就能說明:某個貨幣成長率會帶來多高的通貨膨脹。</p>
      <div class="eq">${tex(String.raw`\%\Delta M + \%\Delta V \approx \%\Delta P + \%\Delta Y`)}</div>
      <p>右側的長條:若貨幣供給每年成長 ${pc(M.RATES.m)},流通速度不變(${pc(M.RATES.v)}),實質 GDP 成長 ${pc(M.RATES.y)},則通貨膨脹率約為 ${M.RATES.m} + ${M.RATES.v} − ${M.RATES.y} = ${pc(M.RATES.p)}。貨幣成長與實質成長一致,物價大致穩定;貨幣成長超過實質成長,就是通貨膨脹。</p>
      <p><b>惡性通貨膨脹</b>,即每年數百或數千個百分點的通膨,總是伴隨著政府在稅收與借款都不足時,靠印鈔票支應支出。</p>
      <p>預期通貨膨脹也會影響利率:名目利率約等於實質利率加上預期通貨膨脹。長期而言,貨幣成長越快,名目利率越高,而不是越低;短期內利率下降的現象(5.1)並不持久。</p>
      <p>兩點提醒。實際上流通速度並不固定;它會隨金融科技與利率而變,所以貨幣與物價之間的關係逐年看來並不緊密。這個理論談的是長期。</p>`,
    cam: { target: [ST.qtm + 3.0, 0.4, 0], az: 3, el: 4, dist: 44 }, lit: 'rates', look: {}, scene: 'qtm',
    fig: "貨幣成長率減產出成長率",
  },
  {
    kicker: '5.4', title: "政府赤字與國債", sub: "流量,以及它所填滿的存量",
    body: `
      <p class="lede"><b>預算赤字</b>是政府一年內支出超過稅收的金額。<b>國債</b>是政府欠下的總額:所有過去的赤字,減去任何盈餘。</p>
      ${tbl(['', "一年", "隨時間累積"], [["赤字或盈餘", "<b>流量</b>:每年", "使債務增加或減少"], ["國債", "<b>存量</b>:某一時點", "借款的累積"]])}
      <p>圖中一個假設的政府一開始的債務為 ${d(D.d0)}。每年的赤字是倒入水槽的紅色方塊;第 ${SUR + 1} 年出現 ${d(-D.def[SUR])} 的<b>盈餘</b>(藍色),債務因而減少。經過 ${D.def.length} 年後,債務為 ${d(M.DEBT_END)}:即 ${d(D.d0)} 加上各年赤字之和,再減去盈餘。</p>
      <p>赤字以借款來融通:財政部向大眾、銀行與外國買家出售債券(公債)。債務就是這些尚未償還的債券,而且要付<b>利息</b>,利息本身也是政府支出。注意:美國聯邦政府上一次出現盈餘是在 2001 年,此後每年都是赤字。</p>
      <p>衰退時赤字會擴大,而不需要任何新法律:稅收減少、移轉支付增加(自動穩定機制)。<b>結構性</b>赤字,也就是在充分就業時仍然存在的赤字,會使債務成長快過經濟成長。真正決定負擔的,是債務相對於承載它的經濟規模,也就是債務占 GDP 比率,以及借來的錢用在什麼地方。</p>`,
    cam: { target: [ST.debt - 1.8, 0.6, 0], az: -4, el: 5, dist: 38 }, lit: 'stock', look: {}, scene: 'debt',
    fig: "赤字堆成債務",
  },
  {
    kicker: '5.5', title: "排擠效果", sub: "政府借款與實質利率",
    body: `
      <p class="lede"><b>排擠效果</b>:政府借款使實質利率上升,民間投資減少。</p>
      <p>政府在<b>可貸資金市場</b>為赤字融通。圖中政府借入 ${d(M.LF.bMax)}:</p>
      <ol>
        <li>可貸資金的需求右移 ${d(M.LF.bMax)}(左上)。</li>
        <li>實質利率從 ${pc(LF0.r, 1)} 上升到 ${pc(LF1.r, 1)}(藍色)。</li>
        <li>貸出的資金量從 ${d(LF0.q)} 增加到 ${d(LF1.q)}:較高的利率吸引出更多儲蓄。</li>
        <li>但民間借款人面對較高的利率而縮減借款:民間投資從 ${d(LF0.inv)} 下降到 ${d(LF1.inv)}(右上)。投資被排擠掉 ${d(LF0.inv - LF1.inv)}。</li>
      </ol>
      <p>同樣的結果也常用另一種方式畫出:赤字是負的公共儲蓄,因此國民儲蓄減少,可貸資金的<b>供給</b>左移。兩種圖都顯示實質利率較高、民間投資較少;題目怎麼描述就怎麼畫,並且前後一致。</p>
      <p>實質利率上升也會吸引外國資金流入,使貨幣升值、淨出口減少(第 6 章)。</p>
      <p>排擠效果會部分抵銷擴張性財政政策:AD 的移動幅度會小於單靠乘數所得出的結果。在深度衰退時排擠效果很小,因為民間借款疲弱、儲蓄閒置;在接近充分就業時最大。</p>`,
    cam: { target: [ST.crowd - 0.7, 4.4, 0], az: -3, el: 3, dist: 33 }, lit: 'lf', look: {}, scene: 'crowd',
    fig: "借款推高實質利率",
  },
  {
    kicker: '5.5', title: "排擠效應的長期代價", sub: "資本減少,成長變慢",
    body: `
      <p class="lede">投資是累積資本存量的方式。今天的排擠效果,代表未來較少的資本,以及較少的產出。</p>
      <p>把這條因果鏈追到底:赤字 → 實質利率上升 → 民間投資減少 → 實體資本存量變小 → 潛在產出成長變慢:LRAS 右移的速度比原本更慢。</p>
      <p>下方的圖僅供說明。沒有赤字時,潛在產出每年成長 ${pc(G1, 1)},經過 ${M.LF.years} 年後達到 ${d(Y20a)}。若被排擠的 ${d(LF0.inv - LF1.inv)} 投資使成長減緩為 ${pc(G2, 1)},則只會達到 ${d(Y20b)}:少了 ${d(Y20a - Y20b)},而且此後每一年都是如此。成長率的小差異會不斷複利累積(5.6)。</p>
      <p>有三件事可能改變這個結論:</p>
      <ul>
        <li><b>借來的錢買了什麼。</b>用於公共資本(道路、研究)或人力資本(教育)的支出,可能大幅提高生產力,足以抵銷損失的民間資本。</li>
        <li><b>經濟的狀態。</b>資源閒置時,排擠效果很小;借款可以提高產出,而不會排擠太多投資。</li>
        <li><b>利息負擔。</b>債務越大,利息支出越多,這要由未來的納稅人負擔,也使未來預算的空間變小。</li>
      </ul>`,
    cam: { target: [ST.crowd - 0.6, 0.4, 0], az: 3, el: 3, dist: 47 }, lit: 'paths', look: {}, scene: 'crowd',
    fig: "投資減少,路徑偏低",
  },
  {
    kicker: '5.6', title: "經濟成長", sub: "產能增加:PPC 與 LRAS 向外移動",
    body: `
      <p class="lede"><b>經濟成長</b>是指每人實質 GDP 持續上升,因為經濟的生產能力不斷提高。</p>
      <p>成長的來源是經濟中的資源,以及這些資源被運用得多好:</p>
      <ul>
        <li><b>實體資本</b>:機器、建築、道路,以及工人使用的工具。</li>
        <li><b>人力資本</b>:工人的知識與技能,來自教育與訓練。</li>
        <li><b>技術</b>:組合投入的更好方法,來自研究與發明。</li>
        <li>還有自然資源,以及勞動力的規模。</li>
      </ul>
      <p><b>生產力</b>,即每位工人(或每工作小時)的產出,是關鍵:每位工人擁有更多資本、更高技能和更好技術,都能提高生產力,也讓每人實質 GDP 得以成長。</p>
      <p>成長會表現在兩張圖上。<b>生產可能曲線</b>向外移動。<b>LRAS 向右移動</b>:在圖中,三種來源各增加 ${pc(100 * M.GR.each)} 的產能,潛在產出從 ${d(EC.yf)} 增加到 ${d(EC.yf * KMAX)}。</p>
      <p>要把成長和景氣循環分開來看。從衰退中復甦,是讓經濟從 PPC 內部回到 PPC 邊緣,也回到 LRAS 附近;成長則是讓 PPC 和 LRAS 本身移動。</p>
      <p>現在的選擇會推動成長:一個經濟體今天生產更多資本財(在 PPC 上的點較高),就要放棄現在的消費,但日後的 PPC 會更往外。</p>`,
    cam: { target: [ST.growth - 0.6, -0.9, 0], az: -3, el: 4, dist: 44 }, lit: 'ppc', look: {}, scene: 'growth',
    fig: "PPC 與 LRAS 向外移動",
  },
  {
    kicker: '5.6', title: "成長率會複利累積", sub: "70 法則",
    body: `
      <p class="lede">成長會產生複利效果:每年的成長都建立在更大的基數上。成長率的小差異,會變成生活水準的大差距。</p>
      <p>每人實質 GDP 的<b>成長率</b>,是它從一年到下一年的百分比變化。每人實質 GDP 的成長率,大約等於實質 GDP 成長率減去人口成長率。</p>
      <p><b>70 法則</b>可以估計某個量需要多久才會成長一倍:</p>
      <div class="eq">${tex(String.raw`\text{years to double} \approx \frac{70}{\text{annual growth rate (\%)}}`)}</div>
      ${tbl(["每年成長", "70 法則", 'exactly', `經過 ${M.R70.years} 年`], M.R70.g.map(g => [pc(g, g % 1 ? 1 : 0), `${M.rule70(g).toFixed(0)} years`, `${M.doubling(g).toFixed(1)} years`, `× ${((1 + g / 100) ** M.R70.years).toFixed(1)}`]))}
      <p>圖中畫出這三種情形,時間長達 ${M.R70.years} 年,每次加倍就出現一顆球。在 ${pc(M.R70.g[0])} 時,每人實質 GDP 一生中只會加倍一次;在 ${pc(M.R70.g[2], 1)} 時,則會加倍三次以上。</p>
      <p>這個法則也適用於其他以穩定速率成長的事物:以穩定通膨率上漲的物價(通膨率 7% 時,物價水準約在 ${M.rule70(7).toFixed(0)} 年內加倍),或以穩定利率成長的儲蓄。</p>`,
    cam: { target: [ST.rule70 - 0.4, 0.2, 0], az: -2, el: 3, dist: 29 }, lit: 'fast', look: {}, scene: 'rule70',
    fig: "加倍,再加倍",
  },
  {
    kicker: '5.7', title: "公共政策與經濟成長", sub: "提高產能的政策",
    body: `
      <p class="lede">能提高生產力,或提高工作、儲蓄與投資誘因的政策,會使 LRAS 向右移動。這類政策常稱為<b>供給面</b>政策。</p>
      <ul>
        <li><b>人力資本投資</b>:公共教育、職業訓練、學生補助。</li>
        <li><b>基礎建設</b>:道路、港口、寬頻、電網:這些公共資本能讓民間資本更有生產力。</li>
        <li><b>研究與發展</b>:公共研究,以及對民間研究的補貼或租稅抵減。</li>
        <li><b>儲蓄與投資的誘因</b>:降低儲蓄或投資的稅負、<b>投資租稅抵減</b>;降低所得的邊際稅率,以提高工作的報酬(這些效果有多大仍有爭議)。</li>
        <li><b>制度</b>:有保障的財產權、可執行的契約和穩定的規則,使長期投資值得進行。</li>
      </ul>
      <p>這類政策對模型的兩側都有作用。在圖中,支出本身會先使 AD 上升(藍色):產出增加到 ${d(M.POL1.y)},物價水準升到 ${M.POL1.p},高於充分就業水準。隨著新的資本、技能和技術投入使用,LRAS 與 SRAS 向右移動 ${d(M.POL.dyf)},經濟穩定在 ${d(M.POL2.y)},物價水準回到 ${M.POL2.p}。</p>
      <p>這就是它和需求面政策的差別:只移動 AD,短期內只會提高產出,長期內只會提高物價。移動 LRAS 則能使產出永久提高,而且可以不引發通膨。</p>
      <p>政策是有成本的:現在要課稅來支應,或是借款,而借款可能排擠民間投資(5.5)。一項政策整體上是否提高成長,要看它所支應的項目有多大的生產力。</p>`,
    cam: { target: [ST.policy - 0.3, 0.3, 0], az: -3, el: 3, dist: 34 }, lit: 'polAS', look: {}, scene: 'policy',
    fig: "先管需求,再談產能",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const ch = s => M.chainAt(M.uOf(s, 'chain'));
const ex = s => M.expectAt(M.uOf(s, 'expect'));
const pp = s => M.philAt(M.uOf(s, 'phil'));
const cr = s => M.crowdAt(M.uOf(s, 'crowd'));
const qt = s => M.qtmAt(M.uOf(s, 'qtm'));
const db = s => M.debtAt(M.uOf(s, 'debt'));
const gr = s => M.growthAt(M.uOf(s, 'growth'));
const po = s => M.policyAt(M.uOf(s, 'policy'));
const gp = s => M.gapAt(M.uOf(s, 'gap'));
const eqFacts = q => [["實質 GDP", d(q.y)], ["物價水準", q.p.toFixed(1)], ["產出缺口", d(q.y - EC.yf)]];
const ppFacts = p => [['unemployment', pc(p.u, 1)], ['inflation', pc(p.pi, 1)], ["預期通貨膨脹率", pc(p.pe, 1)]];
const asText = "SRAS 向右上傾斜:名目工資在一段時間內固定,物價上升使生產更多產出有利可圖。LRAS 在充分就業產出處是垂直的:長期而言,產出由資源與技術決定。";
export const PLATES = {
  ms: { text: "貨幣供給,由中央銀行決定。公開市場買進債券會使銀行的準備金增加,貨幣供給上升:MS 向右移動。", facts: s => { const c = ch(s); return [["貨幣供給", d(c.m)], ["利率", pc(c.i, 2)]]; } },
  md: { text: "貨幣需求:人們想持有的貨幣量。名目利率越高,持有貨幣的成本越高,因此持有的貨幣越少。", facts: () => [['at ' + d(CH.m0), pc(CH.i0)], ['at ' + d(CH.m1), pc(M.I1)]] },
  inv: { text: "投資需求:廠商會投資報酬高於利率的專案。利率越低,值得投資的專案越多。", facts: s => { const c = ch(s); return [["所面對的利率", pc(c.ib, 2)], ['investment', d(c.inv)], ['change', d(c.inv - CH.inv0)]]; } },
  rate: { text: "貨幣市場決定的利率,就是廠商借錢投資時面對的利率:它把貨幣政策傳遞到支出上。", facts: s => [["利率", pc(ch(s).i, 2)]] },
  ad: { text: "總合需求。投資增加,再經由消費產生乘數效果,使 AD 向右移動的幅度等於支出變動乘以乘數。", facts: s => { const c = ch(s); return [['multiplier', `${M.MULT}`], ["完全移動", d(M.AD_SHIFT)], ...eqFacts(c)]; } },
  as1: { text: asText, facts: () => [["充分就業產出", d(EC.yf)]] },
  gapL: { text: "衰退缺口:產出低於充分就業水準。擴張性財政或貨幣政策使 AD 向右移動。", facts: s => eqFacts(gp(s).left) },
  gapLS: { text: asText, facts: () => [["充分就業產出", d(EC.yf)]] },
  gapR: { text: "通膨缺口:產出高於充分就業水準,物價上漲。緊縮性政策使 AD 向左移動。", facts: s => eqFacts(gp(s).right) },
  gapRS: { text: asText, facts: () => [["充分就業產出", d(EC.yf)]] },
  philAD: { text: "AD 左右移動:這就是擴張性與緊縮性政策在短期內的作用。", facts: s => eqFacts(pp(s)) },
  philAS: { text: asText, facts: () => [["充分就業產出", d(EC.yf)]] },
  philSRPC: { text: "短期菲利浦曲線,在預期通膨率固定時成立。AD 的變動使經濟沿著這條曲線移動。", facts: s => ppFacts(pp(s)) },
  philLRPC: { text: "長期菲利浦曲線:在自然失業率處是垂直的,此時經濟處於充分就業產出。", facts: () => [["自然失業率", pc(EC.un)]] },
  expectAD: { text: "AD:從 A 向右移到 B,從 C 向左移回 D。", facts: s => [['point', ex(s).at], ...eqFacts(ex(s))] },
  expectAS: { text: "當工人與廠商預期物價會上升時,SRAS 向左移動(B → C);當預期下降時,SRAS 再向右移回(D → A)。灰線是起始位置。", facts: s => [['point', ex(s).at], ["物價水準", ex(s).p.toFixed(1)]] },
  expectSRPC: { text: "預期通膨率上升時,SRPC 向上移動;下降時,向下移動。它在預期通膨率處與 LRPC 相交。", facts: s => [['point', ex(s).at], ...ppFacts(ex(s))] },
  expectLRPC: { text: "在自然失業率處垂直:長期而言,無論通膨率為何,失業率都會回到這裡。", facts: () => [["自然失業率", pc(EC.un)]] },
  mv: { text: "貨幣量乘以流通速度:一年中花在最終財貨上的總額。寬為 M,高為 V。", facts: s => { const q = qt(s); return [['M', d(q.m)], ['V', `${q.v}`], ["M × V", d(q.m * q.v)]]; } },
  pq: { text: "物價水準乘以實質產出:名目 GDP。寬為 Q,高為 P。它的面積永遠等於 M × V。", facts: s => { const q = qt(s); return [['P', q.p.toFixed(3)], ['Q', d(q.q)], ["P × Q", d(q.p * q.q)]]; } },
  rates: { text: "以成長率表示的貨幣數量方程式:%ΔM + %ΔV ≈ %ΔP + %ΔY。", facts: () => [["貨幣成長率", pc(M.RATES.m)], ['velocity', pc(M.RATES.v)], ["實質成長率", pc(M.RATES.y)], ['inflation', pc(M.RATES.p)]] },
  flow: { text: "每年的預算餘額:赤字(支出大於收入),或在某一年出現的盈餘。這是流量,以每年來衡量。", facts: s => { const a = db(s); return a.k < D.def.length ? [['year', `${a.k + 1}`], [D.def[a.k] > 0 ? 'deficit' : 'surplus', d(Math.abs(D.def[a.k]))]] : [["赤字,所有年份", d(D.def.filter(v => v > 0).reduce((x, y) => x + y, 0))], ['surplus', d(-D.def[SUR])]]; } },
  stock: { text: "國債:尚未償還的政府債券存量,等於過去赤字減去盈餘的總和。", facts: s => [["目前的債務", d(db(s).debt)], ["一開始", d(D.d0)], ["8 年後", d(M.DEBT_END)]] },
  year: { text: "今年的借款,會加到債務中。盈餘則會償還其中一部分。", facts: s => { const a = db(s); return a.k < D.def.length ? [['year', `${a.k + 1}`], ['balance', d(-D.def[a.k])]] : [['', "包含所有年份"]]; } },
  lf: { text: "可貸資金需求:民間借款人,加上出現赤字時的政府。政府借款使需求向右移動。", facts: s => { const c = cr(s); return [["政府借款", d(c.b)], ["實質利率", pc(c.r, 2)], ["貸出的資金", d(c.q)]]; } },
  lfS: { text: "可貸資金供給:儲蓄。實質利率越高,儲蓄並貸出的越多。", facts: s => [['saving', d(cr(s).saving)]] },
  pinv: { text: "民間投資需求。在較高的實質利率下,廠商借得較少:投資被排擠了。", facts: s => { const c = cr(s); return [["民間投資", d(c.inv)], ["被排擠", d(LF0.inv - c.inv)]]; } },
  rrate: { text: "實質利率,對市場上的每位借款人都相同。", facts: s => [["實質利率", pc(cr(s).r, 2)]] },
  paths: { text: "20 年間的潛在產出(示意):灰色是沒有赤字的情況,紅色是有被排擠的投資的情況。", facts: s => { const c = cr(s); return [['growth', pc(M.growthOf(c.b), 2)], [`經過 ${M.LF.years} 年`, d(M.pathY(c.b, M.LF.years))], ["沒有赤字時", d(Y20a)]]; } },
  ppc: { text: "生產可能曲線:經濟體最多能生產的資本財與消費財組合。成長使它向外推移。", facts: s => [['capacity', `× ${gr(s).k.toFixed(2)}`]] },
  sources: { text: "三種成長來源,依序加入:實體資本、人力資本、技術。", facts: s => M.GR.steps.map((n, i) => [n, `+${(100 * M.GR.each * gr(s).st[i]).toFixed(0)}%`]) },
  lras: { text: "長期總合供給,在潛在產出處垂直。成長使它向右移動。", facts: s => [["潛在產出", d(EC.yf * gr(s).k)]] },
  slow: { text: `每年成長 ${M.R70.g[0]}%:約 ${M.rule70(M.R70.g[0]).toFixed(0)} 年後加倍。`, facts: () => [['exactly', `${M.doubling(M.R70.g[0]).toFixed(1)} years`], [`after ${M.R70.years}`, `× ${((1 + M.R70.g[0] / 100) ** M.R70.years).toFixed(2)}`]] },
  mid: { text: `每年成長 ${M.R70.g[1]}%:約 ${M.rule70(M.R70.g[1]).toFixed(0)} 年後加倍。`, facts: () => [['exactly', `${M.doubling(M.R70.g[1]).toFixed(1)} years`], [`after ${M.R70.years}`, `× ${((1 + M.R70.g[1] / 100) ** M.R70.years).toFixed(2)}`]] },
  fast: { text: `每年成長 ${M.R70.g[2]}%:約 ${M.rule70(M.R70.g[2]).toFixed(0)} 年後加倍。`, facts: () => [['exactly', `${M.doubling(M.R70.g[2]).toFixed(1)} years`], [`after ${M.R70.years}`, `× ${((1 + M.R70.g[2] / 100) ** M.R70.years).toFixed(2)}`]] },
  cursor: { text: "到目前為止的年份:每條曲線是每人實質 GDP,以起始值的倍數表示。", facts: s => { const t = M.r70At(M.uOf(s, 'rule70')); return [['year', t.toFixed(0)], ...M.R70.g.map(g => [`${g}%`, `× ${((1 + g / 100) ** t).toFixed(2)}`])]; } },
  polAD: { text: "AD,先因道路、學校與研究上的支出而上升。", facts: s => eqFacts(po(s)) },
  polAS: { text: "LRAS 與 SRAS,隨著新的資本、技能和技術提高產能而向右移動。灰線是起始位置。", facts: s => { const p = po(s); return [["潛在產出", d(p.yf)], ["實質 GDP", d(p.y)], ["物價水準", p.p.toFixed(1)]]; } },
};
