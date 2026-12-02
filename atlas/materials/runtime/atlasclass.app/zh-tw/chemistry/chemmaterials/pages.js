// The chapter, page by page (IB Chemistry Structure 2.4, from models to materials): text on the left, and for the
// figure on the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const S = k => M.SUBS.find(s => s.a + s.b === k);
const NaCl = S('NaCl'), AlCl = S('AlCl'), CuZn = S('CuZn');
const sol = k => M.SOLIDS.find(s => s.key === k);
const yes = b => b ? 'yes' : 'no';

export const PAGES = [
  {
    kicker: "第 10 章", title: "從模型到材料", sub: "三角形上的鍵型，以及它造就什麼",
    body: `
      <p class="lede">離子鍵、共價鍵與金屬鍵是模型，是理想化的極限。真實的物質處在它們之間的某處，而一種物質所處的位置解釋了它作為材料的表現。</p>
      <p>圖是這個中間地帶的一張地圖：<b>鍵型三角形</b>。每種物質的位置由兩個數確定，即它各元素電負性的平均值與它們之間的差值。紅色標記從食鹽一直走到黃銅。</p>
      <p>本章面向 IB Chemistry，先讀懂這個三角形，把成鍵與性質聯繫起來，然後轉向兩類有意為之製造的材料：合金，即混合金屬；以及聚合物，即由小分子構成的長鏈，透過加成聚合，以及（HL）透過縮聚形成。</p>`,
    cam: { target: [ST.tri + 0.2, 1.0, 0], az: 0, el: 6, dist: 29 }, lit: 'marker', look: {}, scene: 'tri',
    fig: "鍵型三角形",
  },
  {
    kicker: "Structure 2.4 · IB Chemistry", title: "鍵型三角形", sub: "是一個連續體，而不是三個盒子",
    body: `
      <p class="lede">成鍵最好被描述為一個連續體。離子鍵、共價鍵與金屬鍵是它的三個極限，大多數物質處於它們之間。</p>
      <ul><li><b>離子：</b>電子發生轉移；離子晶格。元素的電負性差別很大：一個金屬與一個非金屬。</li>
      <li><b>共價：</b>電子在原子之間成對共享。非金屬，電負性高而相近。</li>
      <li><b>金屬：</b>電子在陽離子晶格上離域。金屬，電負性低而相近。</li></ul>
      <p><b>鍵型三角形</b>（範·阿克爾–克特拉爾三角形）用兩個座標給二元物質定位，兩個座標都來自它的兩種元素的電負性 χ:</p>
      <div class="eq">${tex(String.raw`\text{across: } \frac{\chi_a + \chi_b}{2} \qquad \text{up: } \Delta\chi = |\chi_a - \chi_b|`)}</div>
      <p>它的角是極端情形。左下角：銫，電負性最小的元素（${f(M.TRI.lo, 1)}），純金屬鍵。右下角：氟，電負性最大（${f(M.TRI.hi, 1)}），F<sub>2</sub> 中的純共價鍵。在頂部，氟化銫，差值最大（${f(M.TOP[1], 1)}），離子性最強。</p>
      <p>向上走，成鍵的離子性增強；沿底邊則從金屬鍵過渡到共價鍵。各區域是逐漸過渡的：極性共價鍵佔據中間一帶。圖中的線（Δχ ≈ ${f(M.ZONE.ionic, 1)} 以上為離子型）只是讀圖的輔助。</p>`,
    cam: { target: [ST.tri + 0.2, 1.0, 0], az: 0, el: 6, dist: 29 }, lit: 'triangle', look: {}, scene: 'tri',
    fig: "三個極端，一張圖",
  },
  {
    kicker: "Structure 2.4 · IB Chemistry", title: "給物質定位", sub: "兩個電負性，一個點",
    body: `
      <p class="lede">要給一種二元化合物定位，先查出每種元素的電負性（資料手冊給出一位小數），然後求它們的平均值與差值。</p>
      <p><b>例子。</b>氯化鈉：χ(Na) = ${f(M.EN.Na, 1)},χ(Cl) = ${f(M.EN.Cl, 1)}。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{average} &= \frac{${f(M.EN.Na, 1)} + ${f(M.EN.Cl, 1)}}{2} = ${f(NaCl.avg, 2)} \\ \Delta\chi &= ${f(M.EN.Cl, 1)} - ${f(M.EN.Na, 1)} = ${f(NaCl.d, 1)}\end{aligned}`)}</div>
      <p>在三角形中位置高：離子型。</p>
      <p><b>例子。</b>氯化鋁：平均值 (${f(M.EN.Al, 1)} + ${f(M.EN.Cl, 1)})/2 = ${f(AlCl.avg, 2)},Δχ = ${f(AlCl.d, 1)}。一個金屬與一個非金屬，卻位於極性共價帶中，事實上 AlCl<sub>3</sub> 在較低溫度下昇華，並形成 Al<sub>2</sub>Cl<sub>6</sub> 分子：它表現為共價物質，而不是離子物質。</p>
      <table class="data">
        <tr><th>物質</th><th>平均 χ</th><th>Δχ</th><th>區域</th></tr>
        ${M.SUBS.map(s => `<tr><td>${s.f}</td><td>${f(s.avg, 2)}</td><td>${f(s.d, 1)}</td><td>${s.zone}</td></tr>`).join('')}
      </table>
      <p>對於單質，差值為 0，它位於底邊上。像黃銅（${CuZn.f}）這樣的合金位於左下方：平均值 ${f(CuZn.avg, 2)}，Δχ ${f(CuZn.d, 1)}，金屬型。</p>`,
    cam: { target: [ST.tri + 0.6, 1.0, 0], az: 0, el: 4, dist: 27 }, lit: 'marker', look: {}, scene: 'tri',
    fig: "橫向為平均值，縱向為差值",
  },
  {
    kicker: "Structure 2.4 · IB Chemistry", title: "由成鍵決定的性質", sub: "鹽為何會熔化，銅為何能導電",
    body: `
      <p class="lede">材料的性質來自它的成鍵與結構：是什麼把它的粒子結合在一起，以及其中有沒有可以自由攜帶電荷的東西。</p>
      <table class="data">
        <tr><th>物質</th><th>成鍵與結構</th><th>熔點（°C）</th><th>固態導電</th><th>液態導電</th></tr>
        ${M.SOLIDS.map(s => `<tr><td>${s.f}</td><td>${s.type}</td><td>${s.mp}</td><td>${yes(s.solid)}</td><td>${yes(s.liquid)}</td></tr>`).join('')}
      </table>
      <ul><li><b>分子共價</b>（I<sub>2</sub>）：每個分子內部的鍵很強，分子之間的分子間作用力很弱。熔點低，易揮發；沒有離子或自由電子，所以不導電。</li>
      <li><b>離子</b>（NaCl）：整個晶格中有強靜電吸引。熔點高；脆。固態時離子不能移動，所以只有熔融或溶解時才導電。</li>
      <li><b>金屬</b>（Cu）：陽離子浸在離域電子的“海”中。固態與液態都導電；有延展性。</li>
      <li><b>共價網狀</b>（SiO<sub>2</sub>）：每個原子都被強共價鍵固定在一個巨型結構中。熔點很高，堅硬，不溶，不導電。</li></ul>
      <p>在圖中，四種物質一起加熱。碘最先在 ${sol('iodine').mp} °C 熔化，氯化鈉在 ${sol('salt').mp} °C 熔化（它的燈泡亮了：離子現在可以自由移動），銅在 ${sol('copper').mp} °C（它的燈泡一直亮著），二氧化矽則要到 ${sol('silica').mp} °C 才熔化。</p>
      <p>材料常常這樣選擇：在三角形中的位置預示了一項應用所需的性質。</p>`,
    cam: { target: [ST.props, 0.4, 0], az: 4, el: 10, dist: 38 }, lit: 'salt', look: {}, scene: 'props',
    fig: "四種固體一起加熱",
  },
  {
    kicker: "Structure 2.4 · IB Chemistry", title: "合金", sub: "混合金屬以改變它們的性質",
    body: `
      <p class="lede"><b>合金</b>是金屬與其他金屬或非金屬的混合物。金屬鍵把它結合在一起，離域電子依舊，所以它仍然導電；但它的性質與純金屬不同。</p>
      <p>在純金屬中，陽離子大小相同，排成規則的層。一個力能使一層滑過另一層而不破壞金屬鍵：金屬有延展性，但很軟。</p>
      <p>合金中不同大小的原子會扭曲這些層。一層不能再順暢地滑過下一層：同樣的推力只能使它移動一點點。所以合金通常比它的主要金屬<b>更硬、更強</b>。有些還更耐腐蝕，許多合金在一個溫度範圍內熔化，常常低於純金屬。</p>
      <table class="data">
        <tr><th>合金</th><th>組成</th><th>用途</th></tr>
        ${M.ALLOYS.map(a => `<tr><td>${a.name}</td><td>${a.of}</td><td>${a.use}</td></tr>`).join('')}
      </table>
      <p>加入的原子可以取代金屬自己的一些原子（黃銅中鋅的半徑 ${M.RAD.Zn} pm 取代銅的 ${M.RAD.Cu} pm），或者，如果小得多，就嵌在它們之間的空隙中（鋼中碳的 ${M.RAD.C} pm 嵌在鐵原子的 ${M.RAD.Fe} pm 之間）。無論哪種，層都失去了規則性。</p>`,
    cam: { target: [ST.alloy, 0, 0], az: 0, el: 6, dist: 31 }, lit: 'alloy', look: {}, scene: 'alloy',
    fig: "層滑動，層卡住",
  },
  {
    kicker: "Structure 2.4 · IB Chemistry", title: "聚合物", sub: "由重複單元組成的長鏈",
    body: `
      <p class="lede"><b>聚合物</b>是一種非常大的分子，即大分子，由許多稱為<b>單體</b>的小分子透過共價鍵連接而成。鏈中重複的部分是<b>重複單元</b>。</p>
      <p>天然聚合物包括蛋白質（由胺基酸構成）、澱粉與纖維素（由葡萄糖構成）以及 DNA。合成聚合物，即塑膠，包括聚乙烯、PVC、尼龍與聚酯。</p>
      <p>一份聚合物樣品是不同長度的鏈的混合物，所以它的相對分子質量是一個平均值。</p>
      <p><b>例子。</b>聚乙烯由乙烯 C<sub>2</sub>H<sub>4</sub> 製成，<i>M</i><sub>r</sub> = ${f(M.M_ETHENE, 2)}。一條 <i>M</i><sub>r</sub> = ${M.PE_MR.toLocaleString('en-US')} 的鏈含有約</p>
      <div class="eq">${tex(String.raw`n = \frac{${M.PE_MR}}{${f(M.M_ETHENE, 2)}} \approx ${(Math.round(M.PE_N / 100) * 100).toLocaleString('en-US').replace(',', '{,}')}\ \text{monomers}`)}</div>
      <p>由分子間作用力彼此結合的長而纏結的鏈，賦予塑膠有用的性質：密度低、強度高、柔韌、耐化學品與耐腐蝕，以及電絕緣。</p>
      <p>同樣的穩定性也成了問題：大多數合成聚合物不可生物降解。它們在垃圾填埋場與海洋中可存在數百年，焚燒還會釋放有毒氣體。減少使用、再利用與回收（依樹脂識別碼分類）都有幫助。</p>`,
    cam: { target: [ST.chain, 0, 0], az: 0, el: 8, dist: 26 }, lit: 'chainP', look: {}, scene: 'chain',
    fig: "單體連接成鏈",
  },
  {
    kicker: "Structure 2.4 · IB Chemistry", title: "加成聚合物", sub: "烯類打開它們的雙鍵",
    body: `
      <p class="lede">帶有碳–碳雙鍵的單體可以在不失去任何原子的情況下連接起來。每個 C=C 的 π 鍵打開，它的電子與相鄰的單體形成新的 σ 鍵：<b>加成聚合</b>。</p>
      <div class="eq">${tex(String.raw`n\,\text{CH}_2{=}\text{CH}_2 \longrightarrow \text{–}[\text{CH}_2\text{–CH}_2]_n\text{–}`)}</div>
      <p>聚合物中沒有 C=C 雙鍵：鏈由 C–C 單鍵維繫，單體的每個原子仍然都在。所以重複單元與單體有相同的原子，也有相同的 <i>M</i><sub>r</sub>。</p>
      <table class="data">
        <tr><th>單體</th><th>CH<sub>2</sub>=CHX 上的取代基 X</th><th>聚合物</th><th>用途</th></tr>
        ${M.MONOMERS.map(m => `<tr><td>${m.name}</td><td>${m.X}</td><td>${m.poly}</td><td>${m.use}</td></tr>`).join('')}
      </table>
      <p>在圖中，三個乙烯分子（上）與三個氯乙烯分子（下）發生聚合：每個 π 鍵（紅色）打開，C–C 鍵長從 ${f(1.34, 2)} Å 增大到 ${f(1.54, 2)} Å，新的鍵把單體連接起來。</p>`,
    cam: { target: [ST.add, 2.4, 0], az: 0, el: 6, dist: 19 }, lit: 'piBonds', look: {}, scene: 'add',
    fig: "乙烯聚合",
  },
  {
    kicker: "Structure 2.4 · IB Chemistry", title: "重複單元與單體", sub: "倒著讀一個聚合物",
    body: `
      <p class="lede">加成聚合物的重複單元有兩個碳原子長，就是單體中以雙鍵相連的那兩個，連同它們所有的取代基。它畫在括號裡，與鏈其餘部分相連的鍵穿過括號，並帶一個下標 <i>n</i>。</p>
      <p><b>從單體到聚合物。</b>把單體的 C=C 畫成水平，取代基在上方與下方。把雙鍵變成單鍵，在兩端各加一個向外的鍵，然後加上括號。</p>
      <div class="eq">${tex(String.raw`n\,\text{CH}_2{=}\text{CHCl} \longrightarrow \text{–}[\text{CH}_2\text{–CHCl}]_n\text{–}`)}</div>
      <p><b>從聚合物到單體。</b>在主鏈中找出一段重複的兩碳片段，連同它的取代基取出來，並把兩個碳之間的雙鍵放回去。鏈 –CH<sub>2</sub>–CH(CH<sub>3</sub>)–CH<sub>2</sub>–CH(CH<sub>3</sub>)– 來自丙烯 CH<sub>2</sub>=CHCH<sub>3</sub>。</p>
      <p><b>例子。</b>一份 PVC 樣品的平均 <i>M</i><sub>r</sub> 為 ${M.PVC_MR.toLocaleString('en-US')}。氯乙烯 C<sub>2</sub>H<sub>3</sub>Cl 的 <i>M</i><sub>r</sub> = ${f(M.M_VC, 2)}，所以每條鏈平均含有 ${M.PVC_MR.toLocaleString('en-US')}/${f(M.M_VC, 2)} = ${f(M.PVC_N, 0)} 個重複單元。</p>
      <p>不同的取代基帶來不同的性質：PVC 中的極性 C–Cl 鍵吸引相鄰鏈的力比聚乙烯的鏈彼此吸引的力更強，所以 PVC 更硬、更剛。</p>`,
    cam: { target: [ST.add, -2.6, 0], az: 0, el: 6, dist: 19 }, lit: 'repeat', look: {}, scene: 'add',
    fig: "氯乙烯聚合",
  },
  {
    kicker: "Structure 2.4 · IB Chemistry HL", title: "縮聚物：聚酯", sub: "每形成一個鏈節就放出一個小分子",
    body: `
      <p class="lede">在<b>縮聚</b>中，每個帶有兩個官能團的單體首尾相連，每形成一個新的鏈節就放出一個小分子，通常是水（或來自醯氯的 HCl）。</p>
      <p>每個單體必須在<i>兩端</i>都有官能團，這樣鏈才能向兩個方向繼續生長。</p>
      <p><b>聚酯</b>由<b>二元羧酸</b>與<b>二元醇</b>形成。酸的 –COOH 與醇的 –OH 發生反應：酸失去它的 OH，醇失去它的 H，它們一起作為水離去，同時一個<b>酯鍵</b> –COO– 把單體連接起來。</p>
      <div class="eq">${tex(String.raw`\text{HOOC–R–COOH} + \text{HO–R'–OH} \longrightarrow \text{–}[\text{OC–R–COO–R'–O}]_n\text{–} + 2n\,\text{H}_2\text{O}`)}</div>
      <p><b>例子。</b>用於飲料瓶與聚酯纖維的 PET，由苯-1,4-二甲酸（<i>M</i><sub>r</sub> ${f(M.TPA, 2)}）與乙烷-1,2-二醇（<i>M</i><sub>r</sub> ${f(M.DIOL, 2)}）製成。每個重複單元的形成要失去兩個水分子：</p>
      <div class="eq">${tex(String.raw`M_r(\text{unit}) = ${f(M.TPA, 2)} + ${f(M.DIOL, 2)} - 2(${f(M.M_WATER, 2)}) = ${f(M.PET_UNIT, 2)}`)}</div>
      <p>與加成聚合物不同，重複單元的原子數比形成它的單體少。</p>`,
    cam: { target: [ST.cond, 1.6, 0], az: 0, el: 6, dist: 22 }, lit: 'water', look: {}, scene: 'cond',
    fig: "一個酯鍵，以及水",
  },
  {
    kicker: "Structure 2.4 · IB Chemistry HL", title: "聚醯胺與水解", sub: "醯胺鍵的形成與斷裂",
    body: `
      <p class="lede"><b>聚醯胺</b>由二元羧酸與<b>二元胺</b>形成。–COOH 與 –NH<sub>2</sub> 發生反應，失去水，形成一個<b>醯胺鍵</b> –CONH–。</p>
      <div class="eq">${tex(String.raw`\text{HOOC–R–COOH} + \text{H}_2\text{N–R'–NH}_2 \longrightarrow \text{–}[\text{OC–R–CONH–R'–NH}]_n\text{–} + 2n\,\text{H}_2\text{O}`)}</div>
      <p><b>例子。</b>尼龍-6,6 由己二酸（<i>M</i><sub>r</sub> ${f(M.ADIPIC, 2)}）與己烷-1,6-二胺（<i>M</i><sub>r</sub> ${f(M.DIAMINE, 2)}）製成；兩者都有六個碳原子，因此得名。它的重複單元 <i>M</i><sub>r</sub> = ${f(M.ADIPIC, 2)} + ${f(M.DIAMINE, 2)} − 2(${f(M.M_WATER, 2)}) = ${f(M.NYLON_UNIT, 2)}，所以 <i>M</i><sub>r</sub> 為 ${M.NYLON_MR.toLocaleString('en-US')} 的鏈含有約 ${f(M.NYLON_N, 0)} 個這樣的單元。</p>
      <p>一條鏈的 N–H 與下一條鏈的 C=O 之間的氫鍵使聚醯胺很強韌：尼龍用於繩索與織物，凱夫拉（鏈中帶有苯環）用於防護背心。</p>
      <p>蛋白質是天然的聚醯胺：由醯胺（肽）鍵連接的胺基酸。澱粉與纖維素是葡萄糖的縮聚物。</p>
      <p>縮合可以逆轉。<b>水解</b>，即在每個鏈節上加水，通常借助酸、鹼或酵素，把聚酯或聚醯胺分解回單體。圖在每個循環的末尾演示了這一點。蛋白質就是這樣被消化的，這也是縮聚物比加成聚合物更容易被分解的原因。</p>`,
    cam: { target: [ST.cond, -3.2, 0], az: 0, el: 6, dist: 22 }, lit: 'links', look: {}, scene: 'cond',
    fig: "一個醯胺鍵的形成與水解",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const now = s => M.triNow(M.tOf(s, 'tri'));
export const PLATES = {
  triangle: { text: "範·阿克爾–克特拉爾鍵型三角形。橫向：兩種元素電負性的平均值。縱向：它們的差值。", facts: () => [["左下角", `Cs（χ ${f(M.TRI.lo, 1)}）：金屬型`], ["右下角", `F（χ ${f(M.TRI.hi, 1)}）：共價型`], ['top', `CsF（Δχ ${f(M.TOP[1], 1)}）：離子型`]] },
  ionicZone: { text: "電負性差很大：電子發生轉移，在晶格中形成離子。", facts: () => [['roughly', `Δχ 大於 ${f(M.ZONE.ionic, 1)}`]] },
  metalZone: { text: "平均值低、差值小：兩種金屬，或同一種金屬。電子在陽離子晶格上離域。", facts: () => [['roughly', `平均值低於 ${f(M.ZONE.split, 1)}，Δχ 小於 ${f(M.ZONE.cov, 1)}`]] },
  covZone: { text: "平均值高、差值小：非金屬共享電子對。", facts: () => [['roughly', `平均值高於 ${f(M.ZONE.split, 1)}，Δχ 小於 ${f(M.ZONE.cov, 1)}`]] },
  subs: { text: "七種物質，每種由它的兩種元素定位。", facts: () => M.SUBS.map(s => [M.plain(s.f), `(${f(s.avg, 2)}, ${f(s.d, 1)}) ${s.zone}`]) },
  marker: { text: "標記當前所在的物質。", facts: s => { const S = now(s); return [['substance', `${S.name}, ${M.plain(S.f)}`], ["平均 χ", f(S.avg, 2)], ["Δχ", f(S.d, 1)], ['region', S.zone]]; } },
  ionModel: { text: "離子極限：陽離子與陰離子組成晶格，在各個方向上由靜電吸引維繫。", facts: () => [['example', "CsF, NaCl"]] },
  metalModel: { text: "金屬極限：陽離子浸在不屬於任何一個原子的離域電子的“海”中。", facts: () => [['example', "Cs, Na"]] },
  covModel: { text: "共價極限：一對電子在兩個相同的原子之間平均共享。", facts: () => [['example', "F₂, Cl₂"]] },
  plate: { text: "四個樣品下面都有一塊電熱板，溫度時升時降。", facts: s => [['temperature', `${M.heatT(M.tOf(s, 'props')).toFixed(0)} °C`]] },
  ...Object.fromEntries(M.SOLIDS.map(S => [S.key, { text: `${S.name[0].toUpperCase()}${S.name.slice(1)}:${S.type}。導電時燈泡亮起。`, facts: s => { const T = M.heatT(M.tOf(s, 'props')); return [["熔點", `${S.mp} °C`], ['now', M.molten(S, T) > 0.5 ? 'liquid' : 'solid'], ["現在能導電", yes(M.conducts(S, T))]]; } }])),
  force: { text: "對兩個樣品的上層施加相同的力。", facts: () => [] },
  pure: { text: "純金屬：相同的陽離子排成規則的層。受到推動時，層相互滑過，金屬鍵重新形成：有延展性。", facts: s => [['slide', `${M.slideAt(M.tOf(s, 'alloy')).toFixed(2)} atom`]] },
  alloy: { text: "合金：另一種大小的原子（藍色）扭曲了層，所以它們不容易相互滑過。更硬、更強。", facts: s => [['slide', `${M.slideAt(M.tOf(s, 'alloy'), M.ALLOY.jam).toFixed(2)} atom`]] },
  chainP: { text: "一個聚合物：單體透過共價鍵連成一條長鏈。", facts: s => { const n = M.chainN(M.tOf(s, 'chain')); return [["已連接的單體", `${n}`], ["Mr（依聚乙烯計）", `${(n * M.M_ETHENE).toFixed(0)}`]]; } },
  pool: { text: "單體：等待連成鏈的小分子（這裡是乙烯 CH₂=CH₂）。", facts: () => [["乙烯的 Mr", f(M.M_ETHENE, 2)]] },
  piBonds: { text: "每個 C=C 雙鍵中的 π 鍵。在加成聚合中它斷開，它的電子形成單體之間的新鍵。", facts: s => [["剩餘的 π 鍵", `${(100 * M.piLeft(M.tOf(s, 'add'))).toFixed(0)}%`]] },
  newBonds: { text: "把每個單體與下一個連接起來的新的 C–C σ 鍵。", facts: () => [["C–C 鍵長", "1.54 Å"], ["C=C 鍵長", "1.34 Å"]] },
  repeat: { text: "重複單元：一個單體的兩個碳及其取代基，放在括號裡，與鏈相連的鍵穿過括號。", facts: () => [['poly(ethene)', '–[CH₂–CH₂]ₙ–'], ['PVC', '–[CH₂–CHCl]ₙ–']] },
  pe: { text: "乙烯聚合成聚乙烯。", facts: () => [["單體 Mr", f(M.M_ETHENE, 2)], ["重複單元 Mr", f(M.M_ETHENE, 2)]] },
  pvc: { text: "氯乙烯（vinyl chloride）聚合成 PVC。", facts: () => [["單體 Mr", f(M.M_VC, 2)], ["重複單元 Mr", f(M.M_VC, 2)]] },
  water: { text: "酸的 OH 與醇或胺的一個 H 一起作為一個水分子離去：一次縮合。", facts: s => [["放出的水", M.waterOut(M.tOf(s, 'cond')) > 0.3 ? 'yes' : "尚未"], ["水的 Mr", f(M.M_WATER, 2)]] },
  links: { text: "縮合形成的鏈節：聚酯中是酯鍵 –COO–，聚醯胺中是醯胺鍵 –CONH–。水解會再次把它們斷開。", facts: s => [['link', M.condU(M.tOf(s, 'cond')) > 0.95 ? 'formed' : "未形成"]] },
  ester: { text: "一個二元羧酸（灰色）與一個二元醇（白色）形成一個酯鍵。", facts: () => [["PET 重複單元 Mr", f(M.PET_UNIT, 2)]] },
  amide: { text: "一個二元羧酸（灰色）與一個二元胺（白色）形成一個醯胺鍵。", facts: () => [["尼龍-6,6 重複單元 Mr", f(M.NYLON_UNIT, 2)]] },
};
