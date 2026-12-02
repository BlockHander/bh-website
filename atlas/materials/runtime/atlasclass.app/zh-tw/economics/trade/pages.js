// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; Home and all its numbers are hypothetical.
import * as M from './model.js';
import { ST, NOW } from './world.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const sg = v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(Math.round(v));
const b = v => `$${Math.abs(v)} billion`;
const pc = (x, n = 0) => `${(100 * Math.abs(x)).toFixed(n)}%`;
const V = M.BOPV, E0 = M.E0, ED = M.ED, ES = M.ES;
const eu = e => `€${e.toFixed(2)}`, us = v => `$${v.toFixed(2)}`;
// the ledger as a table
const bopTable = `<table class="data"><tr><th>本國,一年(十億美元)</th><th>貸方 +</th><th>借方 −</th></tr>
  ${M.BOP.map(e => `<tr><td>${e.name}</td><td>${e.v > 0 ? e.v : ''}</td><td>${e.v < 0 ? -e.v : ''}</td></tr>`).join('')}
  <tr><th>經常帳(CA)</th><td colspan="2">${sg(M.CA)}</td></tr><tr><th>資本與金融帳(CFA)</th><td colspan="2">${sg(M.CFA)}</td></tr></table>`;
const Qs1 = M.Qs(M.DISEQ.hi), Qd1 = M.Qd(M.DISEQ.hi), Qs2 = M.Qs(M.DISEQ.lo), Qd2 = M.Qd(M.DISEQ.lo);
const xa = M.exportsAt, ma = M.importsAt, nx = M.nxAt;
const AD_DOWN = M.adEq(M.MULT * nx(ED.e));

export const PAGES = [
  {
    kicker: "第 6 章", title: "開放經濟:國際貿易與金融", sub: "國際收支、匯率與資本流動",
    body: `
      <p class="lede">沒有任何經濟體是封閉的。它向世界其他地區出售商品、購買商品、借入資金,也貸出資金,而每一筆付款都要從一種貨幣換成另一種貨幣。</p>
      <p>這張圖記錄了<b>本國</b>一年的這些付款。本國是一個假設的經濟體,貨幣是美元。流入的錢是貸方,在右側;流出的錢是借方,在左側。本國在國外花在商品、服務與移轉支付上的錢,多於在那裡賺到的錢:經常帳赤字為 ${b(M.CA)},以紅色表示。它靠把資產賣給外國人來填補這個缺口:資本與金融帳盈餘為 ${b(M.CFA)},以藍色表示。兩者相加為零,每年如此,每個國家皆然。</p>
      <p>本章沿著金錢的流向展開:<b>國際收支</b>(6.1)、以一種貨幣標示另一種貨幣價格的<b>匯率</b>(6.2)、決定匯率的市場(6.3)、使這個市場變動的因素(6.4)、貨幣升值或貶值對淨出口與總合需求的影響(6.5),以及實質利率變動如何讓金融資本跨國流動,並帶動整條連鎖反應(6.6)。</p>
      <p>本單元占 AP Macroeconomics 考試的 10–13%。它的圖形,也就是外匯市場圖,是你必須會畫的。</p>`,
    cam: { target: [ST.bop + 0.4, 0, 0], az: -8, el: 6, dist: 46 }, lit: 'cabar', look: {}, scene: 'bop',
    fig: "每一筆收付,進與出",
  },
  {
    kicker: '6.1', title: "經常帳", sub: "貿易、所得與移轉",
    body: `
      <p class="lede"><b>國際收支</b>(BOP)記錄一國在一段期間(通常是一年)內與世界其他地區的所有交易。它分成兩個部分:經常帳與資本與金融帳。</p>
      <p>任何使資金流入國內的交易是<b>貸方</b>(+);任何使資金流出的交易是<b>借方</b>(−)。</p>
      <p><b>經常帳</b>(CA)記錄三項:</p>
      <ul>
        <li>商品與服務的<b>淨出口</b>,即<b>貿易收支</b>:出口(貸方)減進口(借方)。本國:${V.x} − ${-V.m} = ${sg(M.NX0)},為貿易赤字。</li>
        <li><b>來自國外的淨所得</b>:本國居民在國外賺得的利息、股利與工資,減去外國人在本國賺得的部分。本國:${sg(V.inc)}。</li>
        <li><b>淨單向移轉</b>:沒有換得任何物品的單向付款,例如工人寄給國外家人的錢、贈與和外國援助。本國:${sg(V.tr)}。</li>
      </ul>
      <p>所以本國的經常帳是 ${sg(M.NX0)} ${V.inc >= 0 ? '+' : '−'} ${Math.abs(V.inc)} ${V.tr >= 0 ? '+' : '−'} ${Math.abs(V.tr)} = <b>${sg(M.CA)}</b>,為赤字。貿易收支只是經常帳的一部分,兩者都可能是盈餘或赤字。</p>
      <p>依錢流向哪裡來分類。法國商店購買本國的牛仔褲:經常帳貸方(出口)。本國一個家庭購買德國汽車:經常帳借方(進口)。本國一位工人寄錢給在墨西哥的父母:經常帳借方(移轉支付)。</p>`,
    cam: { target: [ST.bop - 0.2, 1.6, 0], az: -8, el: 6, dist: 38 }, lit: 'caentries', look: {}, scene: 'bop',
    fig: "貿易、所得、移轉",
  },
  {
    kicker: '6.1', title: "資本與金融帳", sub: "跨越國界買賣的資產",
    body: `
      <p class="lede"><b>資本與金融帳</b>(CFA)記錄金融資本的移轉,以及國與國之間資產的買賣。</p>
      <p>這些資產包括股票、債券、銀行存款、不動產與整間企業(外國公司興建工廠就是<b>外國直接投資</b>)。沒有商品越過國界,但資金會,所以適用同樣的規則:</p>
      <ul>
        <li>外國人購買本國資產:資金流入,是<b>貸方</b>,是<b>金融資本流入</b>。日本銀行購買本國政府公債就是一例。</li>
        <li>本國居民購買外國資產:資金流出,是<b>借方</b>,是<b>金融資本流出</b>。本國公司在墨西哥買下工廠就是一例。</li>
      </ul>
      <p>本國向外國人出售了 ${b(V.in)} 的資產,並購買了 ${b(V.out)} 的外國資產:它的資本與金融帳為 ${V.in} − ${-V.out} = <b>${sg(M.CFA)}</b>,是盈餘,即淨資本流入。資本與金融帳赤字則是淨流出。</p>
      <p>要把資產和它的收益分開。購買外國債券是資本與金融帳借方;之後每年它支付的利息則是經常帳貸方(來自國外的所得)。</p>
      <p>中央銀行買賣外幣(官方準備)也是資產交易:美國經濟分析局(BEA)把它們記在金融帳中;而在 AP 課程裡,國際收支只有經常帳與資本與金融帳,所以它們屬於資本與金融帳。BEA 另外報告一個小的資本帳和一個金融帳;AP 課程將兩者合併為一個帳。</p>`,
    cam: { target: [ST.bop - 0.2, -1.6, 0], az: -8, el: 6, dist: 38 }, lit: 'cfaentries', look: {}, scene: 'bop',
    fig: "賣出的資產,買入的資產",
  },
  {
    kicker: '6.1', title: "為什麼各帳會平衡", sub: "CA + CFA = 0",
    body: `
      <p class="lede">所有貸方的總和等於所有借方的總和。經常帳赤字必定被同等大小的資本與金融帳盈餘抵銷,反之亦然。</p>
      ${bopTable}
      <p>本國的貸方合計 ${M.CREDITS},借方合計 ${M.DEBITS}:CA + CFA = ${sg(M.CA)} + ${M.CFA} = 0。在圖中,逐列往下累計的總和,最後回到起點,也就是零。</p>
      <p>為什麼必然如此:本國為進口付出了 ${b(V.m)}。收到這些美元的外國人必須拿它們去做些什麼。他們可以購買本國的出口品(經常帳貸方),或購買本國的資產(資本與金融帳貸方)。花在本國資產上的美元,就不會花在本國商品上,所以本國在國外借得越多、賣出的資產越多,進口就能超出出口越多。</p>
      <p>計算方式:CA = 淨出口 + 來自國外的淨所得 + 淨移轉。由於 CA + CFA = 0,如果題目給了 CA,CFA 就是它的相反數。實際量測的資料不會剛好加總為零:BEA 會以統計誤差來報告它漏掉的部分。</p>
      <p>實例:美國自 ${M.US.lastSurplus + 1} 年以來,每年都有經常帳赤字;2024 年約為 $${(M.US.deficit2024 / 1000).toFixed(1)} 兆(BEA)。它被淨金融流入所抵銷:外國人淨買入美國資產,例如美國公債與股票。</p>`,
    cam: { target: [ST.bop + 0.4, -0.2, 0], az: -5, el: 5, dist: 45 }, lit: 'sum', look: {}, scene: 'bop',
    fig: "回到零",
  },
  {
    kicker: '6.2', title: "匯率", sub: "一種貨幣以另一種貨幣表示的價格",
    body: `
      <p class="lede">在外匯市場上,一種貨幣被換成另一種貨幣。以一種貨幣表示另一種貨幣的價格,就是<b>匯率</b>。</p>
      <p>如果 1 美元可換 ${eu(M.EX.e1)},匯率就是每美元 ${M.EX.e1.toFixed(2)} <b>歐元</b>:也就是一美元以歐元表示的價格。把同一個匯率倒過來,就是一歐元以美元表示的價格:1 ÷ ${M.EX.e1.toFixed(2)} = 每歐元 ${us(1 / M.EX.e1)}。要看清單位:<i>每</i>後面的貨幣,就是被標價的那一個。</p>
      <p>一種貨幣變得更值錢時就是<b>升值</b>:它能換到更多另一種貨幣。它換到的變少時就是<b>貶值</b>。</p>
      <p>這張圖追蹤一個假設的年度。上方,美元的價格從 ${eu(M.eAtMonth(0))} 升到 ${eu(M.eAtMonth(6))},然後回落:上升期間,美元升值。下方,歐元以美元表示的價格朝相反方向移動:美元升值時,歐元貶值。一種貨幣不可能對另一種貨幣升值,而另一種貨幣卻不對它貶值。</p>
      <p>在兩種貨幣都浮動的情況下,例如美元與歐元,這些價格由外匯市場的需求與供給決定(6.3),並且每分鐘都在變動。</p>`,
    cam: { target: [ST.rate - 0.6, -0.2, 0], az: -4, el: 4, dist: 38 }, lit: 'eur', look: {}, scene: 'rate',
    fig: "以歐元表示的美元,以美元表示的歐元",
  },
  {
    kicker: '6.2', title: "用匯率計算", sub: "跨越國界的價格,以及一種貨幣變動了多少",
    body: `
      <p class="lede">要用另一種貨幣為商品定價,就乘以或除以匯率,依單位決定。</p>
      <p>本國的牛仔褲售價 $${M.TAGS.usGood}。對歐洲人來說,匯率為每美元 ${eu(M.EX.e1)},價格是 $${M.TAGS.usGood} × ${M.EX.e1.toFixed(2)} €/$ = ${eu(M.inEuros(M.TAGS.usGood, M.EX.e1))}。若美元升值到 ${eu(M.EX.e2)},同樣的牛仔褲要價 ${eu(M.inEuros(M.TAGS.usGood, M.EX.e2))}。</p>
      <p>一塊歐洲起司售價 €${M.TAGS.euGood}。對本國買家來說,匯率為每美元 ${eu(M.EX.e1)},價格是 €${M.TAGS.euGood} ÷ ${M.EX.e1.toFixed(2)} €/$ = ${us(M.inDollars(M.TAGS.euGood, M.EX.e1))};美元升值後,則是 ${us(M.inDollars(M.TAGS.euGood, M.EX.e2))}。</p>
      <p>所以美元升值,會讓本國商品在國外變貴,外國商品在本國變便宜:紅色標籤上升,藍色標籤下降。這就是 6.5 的全部重點。</p>
      <p><b>變動了多少?</b>美元從 ${eu(M.EX.e1)} 變為 ${eu(M.EX.e2)}:升值了 (${M.EX.e2.toFixed(2)} − ${M.EX.e1.toFixed(2)}) ÷ ${M.EX.e1.toFixed(2)} = ${pc(M.pctChange(M.EX.e1, M.EX.e2))}。歐元從 ${us(1 / M.EX.e1)} 變為 ${us(1 / M.EX.e2)}:貶值了 ${pc(M.pctChange(1 / M.EX.e1, 1 / M.EX.e2))}。兩個百分比不同,因為各自是以自己的起始價格為基準計算。</p>`,
    cam: { target: [ST.rate + 0.8, -0.6, 0], az: 6, el: 5, dist: 40 }, lit: 'tags', look: {}, scene: 'rate',
    fig: "兩種標價",
  },
  {
    kicker: '6.3', title: "外匯市場", sub: "貨幣的需求與供給",
    body: `
      <p class="lede"><b>外匯市場</b>是交易貨幣的地方。畫出一種貨幣的市場時,和其他市場一樣,縱軸是它以另一種貨幣表示的價格。</p>
      <p>美元市場:縱軸是美元的價格,即<b>每美元兌多少歐元</b>;橫軸是<b>美元數量</b>。</p>
      <ul>
        <li><b>美元需求</b>來自對本國商品、服務與金融資產的需求。歐洲人要買本國的牛仔褲或債券,必須先買美元。需求線向下傾斜:美元越便宜,本國商品與資產對歐洲人就越便宜,他們想要的美元也越多。</li>
        <li><b>美元供給</b>來自本國居民以其他貨幣付款。要買歐洲的起司或債券,本國買家得賣出美元換取歐元。供給線向上傾斜:美元越貴,歐洲商品對本國就越便宜,提供的美元也越多。</li>
      </ul>
      <p>對本國而言,兩線相交於 <i>e</i>* = 每美元 ${eu(E0.e)},成交量為 ${b(E0.q)}。</p>
      <p>考試時,每個項目都要標示:兩個座標軸(寫出兩種貨幣)、<i>D</i><sub>$</sub> 與 <i>S</i><sub>$</sub>,以及均衡匯率與均衡數量 <i>e</i><sub>1</sub> 和 <i>Q</i><sub>1</sub>。College Board 自己的範例畫的是歐元市場:縱軸為每歐元兌多少美元,橫軸為歐元數量。</p>`,
    cam: { target: [ST.fx, 0, 0], az: -4, el: 4, dist: 31 }, lit: 'dd', look: {}, scene: 'fx',
    fig: "美元市場",
  },
  {
    kicker: '6.3', title: "外匯市場的均衡", sub: "貨幣的剩餘與短缺",
    body: `
      <p class="lede">在<b>均衡匯率</b>下,一種貨幣的需求量等於供給量。在其他匯率下會出現過剩或短缺,匯率會一直變動,直到差額消失。</p>
      <p>假設美元的匯率為 ${eu(M.DISEQ.hi)}。本國居民會供給 ${b(Qs1)} 去換歐元,但歐洲人只想要 ${b(Qd1)}:出現 ${b(Qs1 - Qd1)} 的<b>過剩</b>,即紅色缺口。賣出美元的人願意每美元收下較少的歐元,匯率因而下跌到 ${eu(E0.e)}。</p>
      <p>在 ${eu(M.DISEQ.lo)} 時,歐洲人想要 ${b(Qd2)},但只有 ${b(Qs2)} 被供給:出現 ${b(Qd2 - Qs2)} 的<b>短缺</b>。買家抬高美元價格,回到 ${eu(E0.e)}。</p>
      <p>這是<b>浮動</b>匯率:和任何市場一樣,市場力量會把匯率推向均衡。若政府想把本國貨幣維持在另一個匯率,就必須自己動用外匯存底買進或賣出該貨幣來填補差額。</p>`,
    cam: { target: [ST.fx + 0.6, 0, 0], az: 3, el: 4, dist: 31 }, lit: 'gap', look: {}, scene: 'fx',
    fig: "太貴,太便宜",
  },
  {
    kicker: '6.4', title: "貨幣需求的變動", sub: "以及它在另一種貨幣市場中的對應",
    body: `
      <p class="lede">任何改變外國人對一國商品、服務或資產需求量的因素,都會使該國貨幣的需求移動,並改變均衡匯率。</p>
      <p>在下列情況下,美元需求<b>增加</b>(向右移動):</p>
      <ul>
        <li>歐洲人的<b>偏好</b>轉向本國商品;</li>
        <li>歐洲的<b>所得</b>上升,使歐洲人購買更多進口品,包括本國商品;</li>
        <li>本國的<b>物價水準</b>上漲得比歐洲慢,使本國商品相對變便宜;</li>
        <li>本國的<b>實質利率</b>相對歐洲上升,使本國債券的報酬相對較高(6.6);</li>
        <li>交易者<b>預期</b>美元會升值,因此現在就買進。</li>
      </ul>
      <p>圖中,在每個匯率下美元需求都增加 ${b(M.FX.shift)}。美元<b>升值</b>,從 ${eu(E0.e)} 變為 ${eu(ED.e)},成交量從 ${b(E0.q)} 增加到 ${b(ED.q)}。</p>
      <p>下方的歐元市場從另一面說明同一件事。為了買美元,歐洲人賣出歐元:<b>歐元供給</b>增加,歐元<b>貶值</b>,從 ${us(1 / E0.e)} 變為 ${us(1 / ED.e)}。當題目問到兩個市場時,兩個都要畫:一種貨幣需求增加,就是另一種貨幣供給增加。</p>`,
    cam: { target: [ST.shift - 0.2, -0.2, 0], az: -4, el: 4, dist: 41 }, lit: 'dmove', look: { supply: 0 }, scene: 'shift',
    fig: "美元需求增加",
  },
  {
    kicker: '6.4', title: "貨幣供給的變動", sub: "當本國想從國外買更多東西時",
    body: `
      <p class="lede">任何改變一國居民對他國商品、服務或資產需求量的因素,都會使該國貨幣的供給移動。</p>
      <p>當本國居民想從歐洲買更多東西時,美元供給<b>增加</b>(向右移動):</p>
      <ul>
        <li>本國的<b>所得</b>上升,使本國購買更多進口品;</li>
        <li>本國的偏好轉向歐洲商品;</li>
        <li>本國的物價水準上漲得比歐洲快,使歐洲商品相對變便宜(美元需求也會下降);</li>
        <li>歐洲的實質利率相對本國上升,使本國儲蓄者購買歐洲債券。</li>
      </ul>
      <p>圖中,美元供給增加 ${b(M.FX.shift)}:美元<b>貶值</b>,從 ${eu(E0.e)} 變為 ${eu(ES.e)}。在對應的歐元市場中,本國買家需要更多歐元:歐元需求增加,歐元升值,從 ${us(1 / E0.e)} 變為 ${us(1 / ES.e)}。</p>
      <p><b>關稅與配額。</b>若本國對歐洲商品課徵關稅或實施配額,本國會減少購買這些商品,因此供給的美元減少:美元供給<b>減少</b>(向左移動),美元升值。</p>
      <p>分兩步判斷每種情況:現在誰想買進或賣出哪一種貨幣,再判斷那是哪一條曲線。</p>`,
    cam: { target: [ST.shift - 0.2, -0.2, 0], az: -4, el: 4, dist: 41 }, lit: 'dmove', look: { supply: 1 }, scene: 'shift',
    fig: "美元供給增加",
  },
  {
    kicker: '6.4', title: "政策與匯率", sub: "貨幣政策與財政政策也會推動貨幣變動",
    body: `
      <p class="lede">財政政策與貨幣政策會改變總合需求、產出、物價水準與利率,並透過這些影響匯率。</p>
      <p><b>貨幣政策。</b>緊縮政策(中央銀行調高政策利率,或賣出債券)在短期內會使利率上升。本國資產的報酬變高,外國人買進更多:美元需求增加(同時本國儲蓄者匯出國外的資金減少,使美元供給減少)。美元升值。寬鬆政策則降低利率,美元貶值。</p>
      <p><b>財政政策。</b>以借款支應的擴張性財政政策,會提高可貸資金的需求與實質利率:外國儲蓄者買進本國債券,美元需求增加,美元升值(6.6 會接著探討)。緊縮性財政政策的作用則相反。</p>
      <table class="data"><tr><th>在本國</th><th>美元</th><th>美元匯率</th></tr>
        <tr><td>實質利率上升</td><td>需求 ↑(供給 ↓)</td><td>升值</td></tr>
        <tr><td>物價水準上漲得比國外快</td><td>需求 ↓,供給 ↑</td><td>貶值</td></tr>
        <tr><td>所得上升</td><td>供給 ↑</td><td>貶值</td></tr>
        <tr><td>對進口品課徵關稅</td><td>供給 ↓</td><td>升值</td></tr>
        <tr><td>外國所得上升</td><td>需求 ↑</td><td>升值</td></tr></table>
      <p>經濟擴張也會提高本國所得,進而增加進口,形成反方向的拉力。除非題目指向這個管道,否則請依利率來判斷。</p>`,
    cam: { target: [ST.shift + 0.2, -3.7, 0], az: -4, el: 4, dist: 28 }, lit: 'emkt', look: { supply: 0 }, scene: 'shift',
    fig: "同樣的變動,以歐元來看",
  },
  {
    kicker: '6.5', title: "匯率與淨出口", sub: "貨幣愈貴,在國外愈難賣",
    body: `
      <p class="lede">當一國貨幣升值,該國的出口會減少、進口會增加,因此淨出口下降。貨幣貶值時,淨出口上升。</p>
      <p>美元變貴,使本國商品對歐洲人變貴(6.2 的牛仔褲),也使歐洲商品對本國買家變便宜。歐洲人買的本國商品變少;本國買的歐洲商品變多。</p>
      <table class="data"><tr><th>每美元兌歐元</th><th>出口</th><th>進口</th><th>淨出口</th></tr>
        ${[M.NXRANGE.lo, M.TRADE.e0, M.NXRANGE.hi].map(e => `<tr><td>${e.toFixed(2)}</td><td>${xa(e)}</td><td>${ma(e)}</td><td>${sg(nx(e))}</td></tr>`).join('')}</table>
      <p>(單位為十億美元每年,為假設數值。)圖中匯率在 ${eu(M.NXRANGE.lo)} 與 ${eu(M.NXRANGE.hi)} 之間變動時,本國的淨出口在 ${sg(nx(M.NXRANGE.lo))} 與 ${sg(nx(M.NXRANGE.hi))} 之間變動。</p>
      <p>與 6.4 合在一起看:任何使貨幣升值的因素都會降低淨出口,任何使貨幣貶值的因素都會提高淨出口。要留意一個例外:外國所得上升會直接提高對本國出口的需求,即使美元同時升值。</p>`,
    cam: { target: [ST.nx - 1.6, 0, 0], az: -4, el: 5, dist: 36 }, lit: 'nxbar', look: {}, scene: 'nx',
    fig: "美元升值,賣得較少",
  },
  {
    kicker: '6.5', title: "淨出口與總合需求", sub: "匯率如何影響產出與物價",
    body: `
      <p class="lede">淨出口是總合需求的一部分(<i>C</i> + <i>I</i> + <i>G</i> + <i>X</i><sub>n</sub>)。淨出口減少,AD 左移;淨出口增加,AD 右移。</p>
      <p>AD 的移動幅度比淨出口的變動更大:損失的出口銷售就是損失的所得,而這些又會進一步減少支出。邊際消費傾向為 ${M.MPC} 時,支出乘數為 1 ÷ (1 − ${M.MPC}) = ${M.MULT}。</p>
      <p>當美元升值到 ${eu(M.NXRANGE.hi)} 時,本國的淨出口減少 ${b(nx(M.NXRANGE.hi))},AD 在每個物價水準下都左移 ${M.MULT} × ${Math.abs(nx(M.NXRANGE.hi))} = ${b(M.MULT * nx(M.NXRANGE.hi))}。短期內實質 GDP 下降(圖中從 ${M.ADAS.yf} 降到 ${AD_DOWN.y.toFixed(0)}),物價水準下降(從 ${M.ADAS.p0} 降到 ${AD_DOWN.p.toFixed(1)}),失業率上升。</p>
      <p>貶值則相反:淨出口增加,AD 右移,產出與物價水準上升。處於衰退中的國家能從較弱的貨幣得到幫助;接近充分就業的國家則會面臨通貨膨脹壓力。</p>
      <p>考試時,請把因果鏈寫到題目要求的終點:貨幣 → 淨出口 → AD → 實質產出、物價水準與失業。</p>
    `,
    cam: { target: [ST.nx + 0.2, 0, 0], az: 3, el: 4, dist: 38 }, lit: 'adshift', look: {}, scene: 'nx',
    fig: "淨出口使 AD 移動",
  },
  {
    kicker: '6.6', title: "實質利率與資本流動", sub: "儲蓄流向報酬較高之處",
    body: `
      <p class="lede">金融資本會流向實質利率相對較高的國家。</p>
      <p>在開放經濟中,儲蓄者可以在任何地方購買資產。各國實質利率的差異,會改變國內外資產的相對價值:當本國的實質利率從 ${M.R0.r}% 升到 ${M.R1.r}%,而歐洲維持不變時,本國債券就成為較好的選擇。</p>
      <p>歐洲儲蓄者購買這些債券,就是流入本國的<b>金融資本流入</b>:記為本國資本與金融帳的貸方。為了付款,他們必須先買美元,因此<b>美元需求增加</b>,美元<b>升值</b>,在此從 ${eu(E0.e)} 升到 ${eu(ED.e)}。(本國儲蓄者也會把更多儲蓄留在國內,所以美元供給減少,方向相同。)</p>
      <p>本國相對實質利率下降則相反:資本流出,美元需求減少,美元貶值。</p>
      <p>中央銀行短期內能影響國內利率,進而影響淨資本流入。當聯準會(Fed)調升政策利率時,美國利率相對於其他國家上升,美元傾向升值。</p>
    `,
    cam: { target: [ST.chain + 0.8, 0.6, 0], az: -3, el: 5, dist: 56 }, lit: 'inflow', look: {}, scene: 'chain',
    fig: "資本流入",
  },
  {
    kicker: '6.6', title: "開放經濟中的可貸資金", sub: "資金流入會增加資金的供給",
    body: `
      <p class="lede">資本流入是外國儲蓄在本國放貸:它使本國可貸資金的供給增加。資本流出則使其減少。</p>
      <p>在可貸資金圖(實質利率對可貸資金數量)上,本國政府多借 ${b(M.LF.borrow)}:可貸資金需求右移,實質利率從 ${M.R0.r}% 升到 ${M.R1.r}%。</p>
      <p>較高的利率吸引了 ${b(M.LF.inflow)} 的外國儲蓄:可貸資金供給右移(藍色)。利率最後落在 ${M.R2.r}%,比封閉經濟時低,而放貸的資金量從 ${b(M.R0.q)} 增加到 ${b(M.R2.q)}。</p>
      <p>資本來自國外,所以歐洲的可貸資金供給減少,實質利率略為上升。資金流動會持續,直到引發流動的利差縮小。</p>
      <p>題目可能要你畫出其中任何一項:可貸資金市場(利率)、外匯市場(貨幣),或兩者。每個市場都要說出移動的因素:此處政府借款使可貸資金需求移動;資本流入使可貸資金供給與美元需求移動。</p>
    `,
    cam: { target: [ST.chain - 4.0, 2.8, 0], az: -4, el: 5, dist: 23 }, lit: 'lf', look: {}, scene: 'chain',
    fig: "外國儲蓄貸放到本國",
  },
  {
    kicker: '6.6', title: "整條因果鏈", sub: "從利率到總合需求",
    body: `
      <p class="lede">一項變動,四張圖。AP 題目常要求你一路追蹤到底。</p>
      <ol>
        <li><b>可貸資金。</b>本國政府多支出 ${b(M.SPEND)},並以借款支應:可貸資金需求上升,實質利率從 ${M.R0.r}% 上升(外國儲蓄進來後為 ${M.R2.r}%)。</li>
        <li><b>美元市場。</b>金融資本流入;外國人為了購買本國債券而買進美元。美元需求上升,美元從 ${eu(E0.e)} 升值到 ${eu(ED.e)}。</li>
        <li><b>淨出口。</b>出口從 ${xa(E0.e)} 降到 ${xa(ED.e)},進口從 ${ma(E0.e)} 升到 ${ma(ED.e)}:淨出口減少 ${b(M.NXC)}。</li>
        <li><b>總合需求。</b>支出使 AD 右移 ${M.MULT} × ${M.SPEND} = ${b(M.PUSH)};淨出口的減少又使它拉回 ${M.MULT} × ${Math.abs(M.NXC)} = ${b(M.DROP)}。AD 最後比起點右移 ${b(M.PUSH + M.DROP)}。</li>
      </ol>
      <p>財政擴張的一部分會透過較強的美元流失:淨出口被擠出,就像私人投資被較高的利率擠出一樣(圖中為了單獨呈現淨出口,省略了利率的影響)。</p>
      <p>擴張性貨幣政策則以相反方向走完這條因果鏈,並自我強化:利率降低、資本流出、美元走弱、淨出口增加,AD 進一步右移。</p>
    `,
    cam: { target: [ST.chain + 0.6, -0.2, 0], az: -3, el: 4, dist: 55 }, lit: 'adc', look: {}, scene: 'chain',
    fig: "利率、資本、貨幣、貿易、產出",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const bopA = s => M.bopAt(M.uOf(s, 'bop'));
const fxE = s => M.fxRate(M.uOf(s, 'fx'));
const shiftNow = s => { const u = M.shiftU(M.uOf(s, 'shift')), w = NOW.supply; return M.fxEq(u * (1 - w), u * w); };
const chain = s => M.chainVals(M.chainAt(M.uOf(s, 'chain')));
export const PLATES = {
  caentries: { text: "經常帳的各項目,依序加入:出口(貸方)、進口(借方)、國外淨所得、淨單向移轉。每一項從前一項結束的地方開始:即累計總額。", facts: () => [['exports', `+${V.x}`], ['imports', `${sg(V.m)}`], ["淨所得", sg(V.inc)], ["淨移轉", sg(V.tr)]] },
  cfaentries: { text: "出售給外國人的資產帶來資金流入,記為貸方(流入);在國外購買資產使資金流出,記為借方(流出)。", facts: () => [["外國對本國資產的購買", `+${V.in}`], ["本國對外國資產的購買", sg(V.out)]] },
  cabar: { text: "經常帳餘額:淨出口 + 國外淨所得 + 淨移轉。低於零,就是赤字。", facts: () => [["貿易差額", sg(M.NX0)], ["經常帳", sg(M.CA)]] },
  cfabar: { text: "資本與金融帳餘額:順差,即金融資本淨流入,與經常帳赤字剛好一樣大。", facts: () => [['CFA', sg(M.CFA)], ['CA', sg(M.CA)]] },
  sum: { text: "國際收支:每一筆貸方都有一筆借方與之對應,所以 CA + CFA = 0。累計總額回到零。", facts: s => { const a = bopA(s); return [["記入項目於", `${M.bopShown(M.uOf(s, 'bop'))} of ${M.BOP.length}`], ['credits', `${M.CREDITS}`], ['debits', `${M.DEBITS}`], ["CA + CFA", a.sum > 0.5 ? '0' : '…']]; } },
  eur: { text: "假設一年中,1 美元以歐元表示的價格。上升:美元升值。下降:美元貶值。", facts: s => { const e = M.eAtMonth(M.monthAt(s)); return [["每美元兌歐元", e.toFixed(3)]]; } },
  usd: { text: "1 歐元以美元表示的價格:是每美元可換歐元數的倒數。它的變動方向總是相反。", facts: s => { const e = M.eAtMonth(M.monthAt(s)); return [["每歐元兌美元", (1 / e).toFixed(3)], ["兩者的乘積", '1']]; } },
  tags: { text: `本國 $${M.TAGS.usGood} 的牛仔褲以歐元標價(× 每美元可換歐元數),歐洲 €${M.TAGS.euGood} 的起司以美元標價(÷ 每美元可換歐元數)。`, facts: s => { const e = M.eAtMonth(M.monthAt(s)); return [["牛仔褲(以歐元計價)", eu(M.inEuros(M.TAGS.usGood, e))], ["起司(以美元計價)", us(M.inDollars(M.TAGS.euGood, e))]]; } },
  dd: { text: "美元需求:想購買本國商品、服務與資產的歐洲人必須買進美元。需求線向右下傾斜:美元變便宜,這些東西對他們都變便宜。", facts: () => [["Qd", `${M.FX.d0} − ${M.FX.ds}e`], ["在 e*", `${E0.q}`]] },
  ss: { text: "美元供給:本國居民賣出美元換成歐元,以購買歐洲的商品、服務與資產。供給線向右上傾斜:美元變貴,歐洲的東西對他們就變便宜。", facts: () => [["Qs", `${M.FX.s0} + ${M.FX.ss}e`], ["在 e*", `${E0.q}`]] },
  gap: { text: "匯率高於均衡時,供給的美元多於需求,形成過剩,匯率下跌;低於均衡時,形成短缺,匯率上升。", facts: s => { const e = fxE(s); return [["目前匯率", eu(e)], ["需求量", M.Qd(e).toFixed(0)], ["供給量", M.Qs(e).toFixed(0)], ['gap', f(M.Qs(e) - M.Qd(e), 0)]]; } },
  eq: { text: "需求與供給相交之處:均衡匯率與美元的交易量。", facts: () => [['e*', eu(E0.e)], ['Q*', b(E0.q)]] },
  dmkt: { text: "變動前的美元市場:需求 D$1 與供給 S$1 相交於 e1。", facts: () => [['e1', eu(E0.e)], ['Q1', `${E0.q}`]] },
  dmove: { text: "移動的曲線,紅色。美元需求增加使其價格上升:美元升值。供給增加使其下降:美元貶值。", facts: s => { const q = shiftNow(s); return [["每美元兌歐元", q.e.toFixed(3)], ["美元數量", q.q.toFixed(0)]]; } },
  apprec: { text: "價格軸上的箭頭:美元以歐元表示的價格變動了多少。", facts: s => { const q = shiftNow(s); return [['from', eu(E0.e)], ['to', eu(q.e)], ['change', `${q.e >= E0.e ? '+' : '−'}${pc(M.pctChange(E0.e, q.e), 1)}`]]; } },
  emkt: { text: "以每歐元可換美元數標價的歐元市場:是美元市場的鏡像。歐洲人買美元就是供給歐元;本國居民買歐元就是需求歐元。其價格永遠是 1 ÷ (每美元可換歐元數)。", facts: s => { const q = shiftNow(s); return [["每歐元兌美元", (1 / q.e).toFixed(3)], ['before', (1 / E0.e).toFixed(3)]]; } },
  gauge: { text: "匯率在美元弱勢與強勢之間擺動。", facts: s => [["每美元兌歐元", M.nxRate(s).toFixed(3)]] },
  trade: { text: "美元變貴時,本國出口減少,進口增加。", facts: s => { const e = M.nxRate(s); return [['exports', xa(e).toFixed(0)], ['imports', ma(e).toFixed(0)]]; } },
  nxbar: { text: "淨出口:出口減進口。美元升值時減少,貶值時增加。", facts: s => [["淨出口", sg(nx(M.nxRate(s)))]] },
  adas: { text: "本國的總合需求與總合供給。AD1 是淨出口為零時 AD 所在的位置。", facts: () => [["充分就業產出", `${M.ADAS.yf}`], ["AD1 時的物價水準", `${M.ADAS.p0}`]] },
  adshift: { text: "現在的 AD:移動了淨出口變動量乘以支出乘數。", facts: s => { const n = nx(M.nxRate(s)), q = M.adEq(M.MULT * n); return [["淨出口的變動", sg(n)], ["AD 的移動", sg(M.MULT * n)], ["實質 GDP", q.y.toFixed(0)], ["物價水準", q.p.toFixed(1)]]; } },
  lf: { text: "本國的可貸資金。政府借款使需求右移(紅色);資本流入使供給右移(藍色)。", facts: s => { const v = chain(s); return [["實質利率", `${v.r.toFixed(2)}%`], ["貸出的資金", v.q.toFixed(0)]]; } },
  inflow: { text: "被本國較高實質利率吸引的外國儲蓄:金融資本流入,記為本國 CFA 的貸方。", facts: () => [['inflow', b(M.LF.inflow)], ["本國匯率", `${M.R0.r}% → ${M.R1.r}%`]] },
  fxc: { text: "外國人購買本國債券必須買進美元:美元需求上升,美元升值。", facts: s => [["每美元兌歐元", chain(s).e.toFixed(3)]] },
  nxc: { text: "美元變貴:出口減少,進口增加,淨出口減少。", facts: s => { const v = chain(s); return [['exports', v.x.toFixed(0)], ['imports', v.m.toFixed(0)], ["淨出口", sg(v.nx)]]; } },
  adc: { text: "AD 被支出推向右方,又被淨出口的減少拉回一部分。", facts: s => { const v = chain(s), q = M.adEq(v.shift); return [["AD 的移動", sg(v.shift)], ["實質 GDP", q.y.toFixed(0)], ["物價水準", q.p.toFixed(1)]]; } },
};
