// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);

export const PAGES = [
  {
    kicker: "第 7 章", title: "粒子與宇宙", sub: "最小的東西,與最大的東西",
    body: `
      <p class="lede">到了 1930 年代,物質看起來很簡單:質子、中子、電子、光子。後來宇宙射線和加速器發現了數百種新粒子。它們背後的秩序,在 1960 到 1975 年間被整理出來,就是<b>標準模型</b>:十二種物質粒子、四種力的傳遞粒子,以及希格斯玻色子。</p>
      <p>圖把它排成一張表。夸克(上排)結合成質子和中子;輕子(下排)包括電子與微中子;力的傳遞粒子(右側)負責推與拉。每一欄是一個<b>世代</b>,是第一欄的較重複本。你周遭的一切都由第一欄組成。</p>
      <p>這一章在另一個極端結束:重力,標準模型沒有納入它,而是由愛因斯坦的廣義相對論描述;以及重力所支配的膨脹宇宙。</p>`,
    cam: { target: [ST.model - 1.0, -0.6, 0], az: 0, el: 4, dist: 32 }, lit: 'quarks', look: {}, scene: 'model',
    fig: "標準模型",
  },
  {
    kicker: '7.1', title: "標準模型", sub: "夸克、輕子與力的傳遞粒子",
    body: `
      <p class="lede">物質由兩大類粒子組成。<b>夸克</b>有六種味,電荷為 +2/3 <i>e</i>(上、魅、頂)或 −1/3 <i>e</i>(下、奇、底)。它們從不單獨出現:三個一組被束縛在一起(質子、中子),或以夸克與反夸克成對出現(π 介子)。<b>輕子</b>包括電子、較重的緲子與濤子,以及三種質量幾乎為零的微中子。每種粒子都有反粒子。</p>
      <p>力是靠交換<b>玻色子</b>來作用:光子負責電磁力,膠子負責束縛夸克的強力,W 與 Z 負責 β 衰變背後的弱力。2012 年在 CERN 發現的<b>希格斯玻色子</b>,是那個賦予 W、Z、夸克與帶電輕子質量的場存在的徵兆。</p>
      <p><b>例題。</b>質子是 uud:電荷 2/3 + 2/3 − 1/3 = +1。中子是 udd:2/3 − 1/3 − 1/3 = 0。三個夸克的質量加起來只有約 ${f(M.P_QUARKS, 0)} MeV,是質子 938 MeV 的 ${f(M.P_FRAC * 100, 0)}%。其餘的是膠子場的能量與夸克運動的能量:你身體大部分的質量,是束縛在質子與中子內部的能量 <i>E</i>/<i>c</i><sup>2</sup>。</p>`,
    cam: { target: [ST.model - 1.0, -0.6, 0], az: 0, el: 4, dist: 32 }, lit: 'proton', look: {}, scene: 'model',
    fig: "質子是 uud",
  },
  {
    kicker: '7.2', title: "守恆定律", sub: "每個反應都必須平衡的量",
    body: `
      <p class="lede">哪些反應會發生,很大程度上取決於它們必須守恆什麼。除了能量、動量與電荷之外,以下這些在每一個觀察到的反應中都成立:</p>
      <p><b>重子數</b>:每個質子、中子與其他三夸克粒子為 +1,每個反重子為 −1。<b>輕子數</b>:每個輕子為 +1,每個反輕子為 −1(實際上電子型、緲子型與濤子型分開計算,除非微中子發生振盪)。</p>
      <p><b>例題。</b>自由中子的壽命約為 ${M.N_LIFE} s,然後衰變:</p>
      <div class="eq">${tex(String.raw`n \to p + e^- + \bar\nu_e, \qquad Q = (939.565 - 938.272 - 0.511)\ \text{MeV} = ${M.N_Q.toFixed(3)}\ \text{MeV}`)}</div>
      <p>電荷:0 → +1 − 1 + 0。重子數:1 → 1。輕子數:0 → 0 + 1 − 1,這就是為什麼微中子必須是<i>反</i>微中子。</p>
      <p>質子若變成一個正電子和一個 π 介子,可以釋放能量,同時電荷與能量也守恆。但這會違反重子數守恆,而且從未被觀測到:水槽觀察了多年,顯示質子的壽命超過 ${f(M.P_LIFE / 1e34, 1)} × 10<sup>34</sup> 年。</p>`,
    cam: { target: [ST.conserve + 0.2, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'ledger', look: {}, scene: 'conserve',
    fig: "一個中子衰變,每項計數都平衡",
  },
  {
    kicker: '7.3', title: "弱力", sub: "夸克如何改變味",
    body: `
      <p class="lede">β 衰變是弱力在作用。在中子內部,一個下夸克放出一個 W<sup>−</sup> 玻色子,變成上夸克,而它立刻變成一個電子和一個反微中子:</p>
      <div class="eq">${tex(String.raw`d \to u + W^-, \qquad W^- \to e^- + \bar\nu_e`)}</div>
      <p>中子(udd)變成了質子(uud)。只有弱力能改變夸克的味。</p>
      <p>為什麼叫「弱」?W 的質量很大,${f(M.MW / 1000, 1)} GeV/<i>c</i><sup>2</sup>,約為 86 個質子質量。由質量為 <i>m</i> 的粒子傳遞的力,作用範圍只有約 ħ/<i>mc</i>,因為借用能量 <i>mc</i><sup>2</sup> 只允許極短的時間。對 W 來說:</p>
      <div class="eq">${tex(String.raw`r \approx \frac{\hbar c}{mc^2} = \frac{197.3\ \text{MeV}\cdot\text{fm}}{${M.MW}\ \text{MeV}} = ${M.RANGE_W.toFixed(4)}\ \text{fm}`)}</div>
      <p>只有質子寬度的千分之一。兩個粒子必須幾乎接觸,這使弱作用過程稀少又緩慢:所以中子的壽命約 15 分鐘。湯川秀樹在 1935 年用同樣的推理,從核力約 1.4 fm 的作用範圍預測了 π 介子:ħ<i>c</i>/1.4 fm ≈ 140 MeV,正是 π 介子的質量。</p>`,
    cam: { target: [ST.weak - 0.4, 0.2, 0], az: 0, el: 4, dist: 31 }, lit: 'wboson', look: {}, scene: 'weak',
    fig: "下夸克變成上夸克",
  },
  {
    kicker: '7.4', title: "重力與時間", sub: "廣義相對論,經過實測",
    body: `
      <p class="lede">愛因斯坦的<b>等效原理</b>:在一個小小的封閉房間裡,你分辨不出自己是在重力中靜止,還是在真空中加速。所以,加速中的火箭對光做了什麼,重力也必須對光做同樣的事。光在質量附近必須彎曲(在太陽邊緣為 1.75 角秒,1919 年日食時觀測到),而位置較低的時鐘在重力中必須走得較慢。</p>
      <p>在地球表面附近,高度高 <i>h</i> 的時鐘走得較快,快的比例為</p>
      <div class="eq">${tex(String.raw`\frac{\Delta f}{f} = \frac{gh}{c^2}`)}</div>
      <p><b>例題。</b>1959 年,龐德與雷布卡把伽瑪射線沿著 ${M.PR.h} m 高的哈佛塔向上發射:<i>gh</i>/<i>c</i><sup>2</sup> = (9.81)(${M.PR.h})/(${(M.C / 1e8).toFixed(3)} × 10<sup>8</sup>)<sup>2</sup> = ${f(M.PR_SHIFT * 1e15, 2)} × 10<sup>−15</sup>。他們量到了它,誤差在 10% 以內。</p>
      <p>GPS 每天都需要兩種相對論。衛星上的時鐘在 20,200 km 的高空,因為那裡重力較弱而每天快 ${f(M.GPS_GR, 1)} μs,又因為以 ${f(M.GPS_V / 1000, 2)} km/s 運動而每天慢 ${f(-M.GPS_SR, 1)} μs(第 1 章)。淨值:每天 +${f(M.GPS_NET, 1)} μs。若不修正,定位每天會多出約 ${f(M.GPS_KM, 0)} km 的誤差;時鐘在製造時就調得走慢一點來補償。</p>`,
    cam: { target: [ST.gravity - 0.4, -0.2, 0], az: 0, el: 4, dist: 32 }, lit: 'clocks', look: {}, scene: 'gravity',
    fig: "位置較高的時鐘走得較快",
  },
  {
    kicker: '7.5', title: "膨脹的宇宙", sub: "哈伯定律與宇宙背景",
    body: `
      <p class="lede">1929 年,哈伯發現遙遠的星系都在遠離,而且越遠退得越快:</p>
      <div class="eq">${tex(String.raw`v = H_0\,d, \qquad H_0 \approx ${M.H0}\ \text{km/s per Mpc}`)}</div>
      <p>(1 百萬秒差距 = 3.26 百萬光年。)空間本身在膨脹:每段距離都以相同的倍數增長,所以每個星系看到其他星系都在遠離,而且沒有中心。</p>
      <p><b>例題。</b>距離 ${M.EX5.d} Mpc 的星系以 (${M.H0})(${M.EX5.d}) = ${M.EX5_V.toLocaleString('en-US')} km/s 遠離,紅移 <i>z</i> ≈ <i>v</i>/<i>c</i> = ${f(M.EX5_Z, 3)}。把膨脹以這個速率倒推回去,在 1/<i>H</i><sub>0</sub> = ${f(M.HUBBLE_T, 1)} 十億年前,一切都在一起,很接近測得的年齡 13.8 十億年:這就是<b>大霹靂</b>。</p>
      <p>炙熱的早期宇宙留下了餘暉。大霹靂後約 380,000 年,溫度約 3000 K 時,宇宙變得透明,那道光此後被拉長了約 ${(Math.round((M.CMB_Z + 1) / 100) * 100).toLocaleString("en-US")} 倍。它今天以<b>宇宙微波背景</b>的形式到達,是一個近乎完美的 ${M.CMB_T} K 黑體,峰值在 ${f(M.CMB_PEAK, 2)} mm(第 4 章的維因定律),於 1965 年被發現。</p>
      <p>膨脹揭示的事實令人謙卑:普通物質只占宇宙能量的約 5%;暗物質約 27%;約 68% 是「暗能量」,它正在使膨脹加速。它們究竟是什麼,至今仍不清楚。</p>`,
    cam: { target: [ST.cosmos - 0.3, -0.2, 0], az: 0, el: 4, dist: 33 }, lit: 'hubble', look: {}, scene: 'cosmos',
    fig: "距離兩倍,速度兩倍",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  quarks: { text: "六種夸克:上與下(第一世代)、魅與奇、頂與底。", facts: s => { const k = M.smIndex(s.c); return [['now', M.QUARKS[k][1]], ['mass', M.QUARKS[k][2]], ['charge', M.QUARKS[k][3]]]; } },
  leptons: { text: "六種輕子:電子、緲子、濤子與它們的微中子。", facts: s => { const k = M.smIndex(s.c); return [['now', M.LEPTONS[k][1].replace(/<[^>]+>/g, '')], ['mass', M.LEPTONS[k][2]], ['charge', M.LEPTONS[k][3]]]; } },
  bosons: { text: "力的傳遞粒子與希格斯玻色子。", facts: () => M.BOSONS.map(b => [b[1], b[2]]) },
  proton: { text: "質子:兩個上夸克與一個下夸克,互相交換膠子(紅色)。夸克從不單獨出現。", facts: () => [['charge', '+1'], ["夸克質量", `≈ ${M.P_QUARKS.toFixed(0)} MeV`], ['proton', "938.3 MeV"]] },
  neutron: { text: "自由中子。在穩定的原子核內它可以永遠存在;單獨存在時就會衰變。", facts: () => [["平均壽命", `${M.N_LIFE} s`]] },
  products: { text: "中子衰變後變成的質子、電子與反微中子。", facts: () => [['Q', `${M.N_Q.toFixed(3)} MeV`]] },
  ledger: { text: "電荷、重子數與輕子數,衰變前後:全都平衡。", facts: () => [] },
  forbidden: { text: "質子衰變成正電子與 π 介子:電荷與能量允許,重子數禁止,從未被觀測到。", facts: () => [["質子壽命", `> ${(M.P_LIFE / 1e34).toFixed(1)} × 10³⁴ y`]] },
  hadron: { text: "中子的三個夸克。一個下夸克(在改變時亮起)變成上夸克。", facts: s => [['now', M.wkU(s.c) > M.WK.hit ? "uud:質子" : "udd:中子"]] },
  diagram: { text: "這個衰變的費曼圖。時間往上流動;每個頂點都遵守電荷守恆。", facts: () => [] },
  wboson: { text: "W⁻ 玻色子,把電荷 −1 從夸克帶給電子與反微中子。", facts: () => [['mass', `${(M.MW / 1000).toFixed(1)} GeV`], ['range', `${M.RANGE_W.toFixed(4)} fm`]] },
  tower: { text: "沿塔往上發射的伽瑪射線,到達時頻率較低,差了 gh/c²。圖中把這個伸展放大了 10¹⁴ 倍。", facts: () => [['h', `${M.PR.h} m`], ['Δf/f', `${(M.PR_SHIFT * 1e15).toFixed(2)} × 10⁻¹⁵`]] },
  earth: { text: "地球,與 GPS 軌道按相同比例。", facts: () => [['radius', "6371 km"]] },
  orbit: { text: "GPS 衛星的軌道,距地心 26,560 km。", facts: () => [['speed', `${(M.GPS_V / 1000).toFixed(2)} km/s`], ['period', `${M.GPS_T.toFixed(2)} h`]] },
  clocks: { text: "GPS 時鐘每天比地面時鐘多走的時間。", facts: () => [["重力(廣義相對論)", `+${M.GPS_GR.toFixed(1)} μs`], ["速率(狹義相對論)", `${M.GPS_SR.toFixed(1)} μs`], ['net', `+${M.GPS_NET.toFixed(1)} μs`]] },
  galaxies: { text: "空間膨脹時,星系全都彼此遠離。每一個看到的圖樣都相同。", facts: s => [["尺度因子", M.csA(s.c).toFixed(2)]] },
  arrowsv: { text: "遠離我們的速度,各自與距離成正比。", facts: () => [] },
  hubble: { text: "哈伯定律:退行速度對距離,斜率為 H₀ 的直線。", facts: () => [['H₀', `${M.H0} km/s/Mpc`], ['1/H₀', `${M.HUBBLE_T.toFixed(1)} Gyr`], ["在 100 Mpc 處", `${M.EX5_V} km/s`]] },
};
