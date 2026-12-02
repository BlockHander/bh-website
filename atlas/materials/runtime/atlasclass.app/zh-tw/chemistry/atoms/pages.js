// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const sci = (x, n = 3) => { const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; return `${m.toFixed(n - 1)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const sciT = (x, n = 3) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n - 1)}\\times10^{${e}}`; };
const { MASS: A } = M;
const pctH = 100 - M.PCT_C;
const ion = (el, q) => `${el}<sup>${Math.abs(q) > 1 ? Math.abs(q) : ''}${q > 0 ? '+' : '−'}</sup>`;

export const PAGES = [
  {
    kicker: "第 1 章", title: "原子結構與性質", sub: "莫耳、電子層、光譜",
    body: `
      <p class="lede">原子太小,無法一個一個數。化學用秤重來計數,並以電子的位置來解釋原子的行為。</p>
      <p>這張圖是原子的<b>殼層模型</b>。原子核含有質子(紅色)和中子。電子因受原子核吸引,分布在核外的殼層中。圖中每次增加一個質子和一個電子,從氫(<i>Z</i> = 1)一路到鈣(<i>Z</i> = 20)。</p>
      <p>最外層的電子是<b>價電子</b>(紅色)。原子失去、獲得或共用的就是它們,因此它們決定元素的行為。</p>
      <p>本章用莫耳來計數原子,從質譜判讀同位素,並求出化合物與混合物的組成。接著用庫侖定律一層一層建構原子,以光電子能譜檢驗電子殼層,並解釋週期性趨勢與離子的電荷。</p>`,
    cam: { target: [ST.shell + 1.0, 0, 0], az: 16, el: 10, dist: 33 }, lit: 'valence', look: {}, scene: 'shell',
    fig: "一次加入一個電子,建構出原子",
  },
  {
    kicker: '1.1', title: "用秤重來數原子", sub: "莫耳與莫耳質量",
    body: `
      <p class="lede">每個秤盤放入相同數目的原子,左邊是碳,右邊是鎂。鎂那一盤的重量永遠是碳的 ${f(A.Mg / A.C)} 倍。</p>
      <p>原子的質量極小,所以用<b>原子質量單位</b>(amu)來表示:1 amu = ${sci(M.AMU_G, 5)} g。碳原子的平均質量為 ${A.C} amu,鎂原子的平均質量為 ${A.Mg} amu。</p>
      <p>1 <b>莫耳</b>是 ${sci(M.NA, 4)} 個粒子,即<b>亞佛加厥數</b> <i>N</i><sub>A</sub>。它的定義使得 1 莫耳原子的質量(以克計)在數值上等於一個原子的質量(以 amu 計)。這個質量就是<b>莫耳質量</b>:碳為 ${A.C} g/mol,鎂為 ${A.Mg} g/mol。</p>
      <div class="eq">${tex(String.raw`n = \frac{m}{M} \qquad N = n\,N_\text{A}`)}</div>
      <p>其中 <i>n</i> 是莫耳數,<i>m</i> 是質量,<i>M</i> 是莫耳質量,<i>N</i> 是粒子數。${f(M.EX1.g)} g 的鎂含有多少個原子?</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n &= \frac{${f(M.EX1.g)}\ \text{g}}{${A.Mg}\ \text{g/mol}} = ${M.EX1.mol.toFixed(4)}\ \text{mol} \\ N &= ${M.EX1.mol.toFixed(4)} \times ${sciT(M.NA, 4)} = ${sciT(M.EX1.atoms)}\end{aligned}`)}</div>
      <p>化合物的莫耳質量是各原子莫耳質量的總和:H<sub>2</sub>O 為 2(${A.H}) + ${f(A.O)} = ${f(M.molar({ H: 2, O: 1 }))} g/mol。</p>`,
    cam: { target: [ST.mole, -0.2, 0], az: 10, el: 14, dist: 25 }, lit: 'pileMg', look: {}, scene: 'mole',
    fig: "原子數相同,質量不同",
  },
  {
    kicker: '1.2', title: "同位素與平均質量", sub: "元素的質譜",
    body: `
      <p class="lede">同一種元素的原子質子數都相同,但中子數不一定相同。這些不同的版本稱為<b>同位素</b>,它們的質量不同。</p>
      <p>元素的<b>質譜</b>中,每種同位素各有一個峰。峰的位置是該同位素的質量;高度是該同位素的<b>相對豐度</b>,即原子中屬於該同位素的百分比。鎂有三種:</p>
      <table class="data">
        <tr><th>同位素</th>${M.MG_ISO.map(i => `<td><sup>${i.A}</sup>Mg</td>`).join('')}</tr>
        <tr><th>質量(amu)</th>${M.MG_ISO.map(i => `<td>${i.m.toFixed(3)}</td>`).join('')}</tr>
        <tr><th>豐度(%)</th>${M.MG_ISO.map(i => `<td>${i.pct.toFixed(2)}</td>`).join('')}</tr>
      </table>
      <p>週期表上的<b>平均原子量</b>是所有原子的平均值,因此每種同位素按其豐度計入:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&${M.MG_ISO.map(i => `${i.m.toFixed(3)}(${(i.pct / 100).toFixed(4)})`).join(' \\ &+ ')} \\ &= ${M.MG_AVG.toFixed(2)}\ \text{amu}\end{aligned}`)}</div>
      <p>圖中原子是一個一個計數的。一開始,各峰和紅色的平均值會上下跳動;隨著計數增加,它們會趨近真實的質譜以及 ${M.MG_AVG.toFixed(2)} amu。</p>
      <p>沒有任何一個鎂原子的質量是 ${M.MG_AVG.toFixed(2)} amu:那是平均值。平均值最接近豐度最高的同位素。氯有 ${M.CL_ISO[0].pct}% 是 <sup>35</sup>Cl,${M.CL_ISO[1].pct}% 是 <sup>37</sup>Cl,所以它的平均值 ${M.CL_AVG.toFixed(2)} amu 比較接近 35,而不是 37。</p>`,
    cam: { target: [ST.ms, 0.1, 0], az: -6, el: 4, dist: 25 }, lit: 'avg', look: {}, scene: 'ms',
    fig: "鎂的質譜",
  },
  {
    kicker: '1.3', title: "固定組成", sub: "質量百分率與實驗式",
    body: `
      <p class="lede">純化合物在每個樣品中的組成都相同:元素相同,質量比也相同。這就是<b>定比定律</b>。</p>
      <p>化合物中某元素的<b>質量百分比</b>,是 1 莫耳化合物中該元素的質量除以莫耳質量。以乙烯 C<sub>2</sub>H<sub>4</sub> 為例:</p>
      <div class="eq">${tex(String.raw`\%\,\text{C} = \frac{2(${A.C})}{${f(M.molar(M.ETHENE))}} \times 100 = ${M.PCT_C.toFixed(1)}\%`)}</div>
      <p><b>實驗式</b>給出原子數最簡單的整數比。乙烯和環丙烷 C<sub>3</sub>H<sub>6</sub> 都可拆成 CH<sub>2</sub> 單元,所以兩者的實驗式都是 CH<sub>2</sub>,質量百分比也相同:${M.PCT_C.toFixed(1)}% C 和 ${pctH.toFixed(1)}% H。只靠質量數據能求出實驗式,但求不出分子式。</p>
      <p>從質量百分比回推化學式:取 100 g,每個百分比就是幾克;換算成莫耳;再除以最小值。某化合物含 ${M.EX3.pct.C}% C、${M.EX3.pct.H}% H 和 ${M.EX3.pct.O}% O:</p>
      <table class="data">
        <tr><th></th><th>克數</th><th>莫耳數</th><th>÷ 最小值</th></tr>
        ${Object.entries(M.EX3.pct).map(([el, p]) => `<tr><th>${el}</th><td>${p}</td><td>${p} / ${A[el]} = ${M.EX3.mol[el].toFixed(3)}</td><td>${(M.EX3.mol[el] / M.EX3.min).toFixed(2)}</td></tr>`).join('')}
      </table>
      <p>比值為 1 : 2 : 1,所以實驗式是 CH<sub>2</sub>O。葡萄糖 C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> 就具有這個組成。</p>`,
    cam: { target: [ST.comp + 0.6, 0.3, 0], az: 8, el: 8, dist: 26 }, lit: 'massbar', look: {}, scene: 'comp',
    fig: "兩種化合物,同一個實驗式",
  },
  {
    kicker: '1.4', title: "混合物的組成會變", sub: "混合物的組成",
    body: `      <p class="lede"><b>混合物</b>是由兩種或兩種以上、彼此沒有化學結合的物質所組成。與純化合物不同,混合物的組成會因樣品而異。</p>
      <p>圖中的樣品是氯化鈉與氯化鉀的混合物。每一種純鹽中,氯的質量百分率都是固定的:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{NaCl:}\ \frac{${A.Cl}}{${f(M.NACL)}} &= ${M.CL_NACL.toFixed(2)}\%\ \text{Cl} \\ \text{KCl:}\ \frac{${A.Cl}}{${f(M.KCL)}} &= ${M.CL_KCL.toFixed(2)}\%\ \text{Cl}\end{aligned}`)}</div>
      <p>隨著混合比例改變,氯的百分率會沿著這兩個值之間的一條直線變化。若 <i>x</i> 為 NaCl 的質量分率:</p>
      <div class="eq">${tex(String.raw`\%\,\text{Cl} = ${M.CL_NACL.toFixed(2)}\,x + ${M.CL_KCL.toFixed(2)}\,(1 - x)`)}</div>
      <p>元素分析則是反過來推算。若測得樣品中 Cl 的質量百分率為 ${f(M.EX4.pctCl, 1)}%,則</p>
      <div class="eq">${tex(String.raw`x = \frac{${f(M.EX4.pctCl, 1)} - ${M.CL_KCL.toFixed(2)}}{${M.CL_NACL.toFixed(2)} - ${M.CL_KCL.toFixed(2)}} = ${M.EX4.x.toFixed(3)}`)}</div>
      <p>所以這個樣品中 NaCl 的質量百分率為 ${f(100 * M.EX4.x, 1)}%。同樣的推理也可以求出樣品的純度:如果雜質不含所測量的元素,雜質就會使該元素的質量百分率低於純化合物的值。</p>`,
    cam: { target: [ST.mix - 0.3, 0.2, 0], az: 0, el: 4, dist: 37 }, lit: 'clLine', look: {}, scene: 'mix',
    fig: "組成逐漸改變的混合物",
  },
  {
    kicker: '1.5', title: "殼層中的電子", sub: "庫侖定律與電子組態",
    body: `      <p class="lede">原子是一個小而緻密、帶正電的原子核,外圍環繞著帶負電的電子。原子序 <i>Z</i> 是質子數,在中性原子中,它也等於電子數。</p>
      <p>束縛電子的,是原子核對它的靜電吸引力。<b>庫侖定律</b>指出,兩電荷之間的作用力隨電荷量增大而增大,並隨距離的平方而減小:</p>
      <div class="eq">${tex(String.raw`F \propto \frac{q_1 q_2}{r^2}`)}</div>
      <p>因此,當原子核的質子較多,或電子離原子核較近時,電子被束縛得更緊,要移除它也需要更多能量。</p>
      <p>電子佔據距離逐漸增加的<b>電子層</b>(<i>n</i> = 1, 2, 3, …),每一層又有<b>次層</b>:s 可容納 2 個電子,p 可容納 6 個。電子先填入能量最低的次層(<b>構築原理</b>),順序為 1s、2s、2p、3s、3p、4s。右側的軌域圖把每個軌域畫成一個方框,最多容納兩個自旋相反的電子。結果就是<b>電子組態</b>:</p>
      <table class="data">
        ${[7, 11, 17, 20].map(z => `<tr><th>${M.SYM[z]} (<i>Z</i> = ${z})</th><td>${M.configText(z)}</td></tr>`).join('')}
      </table>
      <p>內層已填滿的電子層是<b>內層電子</b>。它們位於原子核與價電子之間,對價電子產生<b>屏蔽</b>作用:鈉的那一個 3s 電子感受到的 11 個質子的吸引力,被 10 個內層電子部分抵消,因此被束縛得很鬆。</p>
      <p>離子的組態由其電子數決定:Na<sup>+</sup> 有 10 個電子,為 1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup>;Cl<sup>−</sup> 有 18 個電子,與氬的組態相同。</p>`,
    cam: { target: [ST.shell + 1.1, 0, 0], az: 6, el: 6, dist: 33 }, lit: 'valence', look: {}, scene: 'shell',
    fig: "電子殼層與subshell的填入",
  },
  {
    kicker: '1.6', title: "測量電子殼層", sub: "光電子能譜法",
    body: `      <p class="lede">光電子能譜(PES)可以直接檢驗電子層模型。高能光子把電子從原子中撞出,再測量每個電子逃離所需的能量。</p>
      <p>這個能量就是電子的<b>束縛能</b>。光子的能量是已知的,所以由電子離開時的動能就能求得:束縛能 = 光子能量 − 動能。</p>
      <p>同一次層中的電子有相同的束縛能,所以每個次層形成一個峰。峰的<b>位置</b>就是它的束縛能,表示該次層被束縛得多緊;峰的<b>高度</b>則與該次層中的電子數成正比。以矽為例:</p>
      <table class="data">
        <tr><th>次層</th>${M.PES.Si.map(([l]) => `<td>${l}</td>`).join('')}</tr>
        <tr><th>束縛能 (MJ/mol)</th>${M.PES.Si.map(([, e]) => `<td>${e}</td>`).join('')}</tr>
        <tr><th>相對高度</th>${M.PES.Si.map(([, , k]) => `<td>${k}</td>`).join('')}</tr>
      </table>
      <p>束縛能向左遞增;圖中使用對數刻度,讓 178 與 0.79 能畫在同一個座標軸上。五個峰代表五個次層,即 1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup> 3s<sup>2</sup> 3p<sup>2</sup>;高度加總為 ${M.SI_ELECTRONS},正是矽的原子序。</p>
      <p>這個能譜符合庫侖定律。1s 電子最靠近原子核,又不受屏蔽,所以它的峰在最左邊。質子較多的元素,同一個次層的束縛能較高:1s 在鈉中是 ${M.PES.Na[0][1]} MJ/mol,在鎂中是 ${M.PES.Mg[0][1]} MJ/mol。</p>`,
    cam: { target: [ST.pes - 1.3, 0.1, 0], az: -4, el: 5, dist: 33 }, lit: 'spectrum', look: {}, scene: 'pes',
    fig: "矽的光電子能譜",
  },
  {
    kicker: '1.7', title: "週期性趨勢", sub: "大小、游離能與電負度",
    body: `
      <p class="lede">在同一週期中,原子由左到右變小,並更緊密地束縛電子。在同一族中,由上到下原子變大,對電子的束縛則較鬆。庫侖定律與殼層模型可以解釋這兩種趨勢。</p>
      <p><b>在同一週期中</b>,每個元素多一個質子,但新增的電子進入同一個殼層。內層核心不變,所以屏蔽效應幾乎不變,價電子被拉得更緊。<b>在同一族中由上往下</b>,每個元素多出一個殼層:價電子離核更遠,並被更多內層電子屏蔽。</p>
      <table class="data">
        <tr><th>第 3 週期</th>${M.ROWS[1].map(s => `<td>${s}</td>`).join('')}</tr>
        <tr><th>半徑 (pm)</th>${M.ROWS[1].map(s => `<td>${M.RADIUS[s]}</td>`).join('')}</tr>
        <tr><th><i>IE</i><sub>1</sub> (kJ/mol)</th>${M.ROWS[1].map(s => `<td>${M.IE1[M.zOf(s)]}</td>`).join('')}</tr>
      </table>
      <p><b>原子半徑</b>在同一週期中遞減,在同一族中由上往下遞增。<b>第一游離能</b>,即從氣態原子移去一個電子所需的能量,則剛好相反:鹼金屬最低,惰性氣體最高。第 2 週期中硼和氧(第 3 週期中鋁和硫)出現兩個小幅下降,這來自副殼層的結構;整體趨勢仍是庫侖作用所致。</p>
      <p><b>電負度</b>,即原子對所共用的鍵結電子的吸引力,與游離能的趨勢一致:在同一週期中遞增,在同一族中由上往下遞減,所以氟是電負度最大的元素。<b>電子親和力</b>,即原子獲得一個電子時的能量變化,在同一週期中也傾向於變得更有利。</p>
      <p>離子的大小與其原子不同:陽離子比其原子小,因為失去了外層電子;陰離子則比較大,因為多出的電子受到其餘電子的排斥。</p>`,
    cam: { target: [ST.trend, -0.5, 0], az: 0, el: 3, dist: 38 }, lit: 'radii', look: {}, scene: 'trend',
    fig: "原子半徑與第一游離能",
  },
  {
    kicker: '1.8', title: "價電子形成離子", sub: "離子化合物的電荷與化學式",
    body: `      <p class="lede">鈉有一個價電子,氯有七個。它們反應時,鈉失去電子,氯獲得電子,兩種離子互相吸引。</p>
      <p>對主族元素而言,價電子數由族別決定,離子的典型電荷也由此而來。金屬失去價電子;非金屬則獲得足夠的電子,以填滿價電子層。無論哪一種,離子都具有惰性氣體的電子組態。</p>
      <table class="data">
        <tr><th>族</th><td>1</td><td>2</td><td>13</td><td>15</td><td>16</td><td>17</td></tr>
        <tr><th>價電子數</th><td>1</td><td>2</td><td>3</td><td>5</td><td>6</td><td>7</td></tr>
        <tr><th>離子</th><td>${ion("Na", 1)}</td><td>${ion("Mg", 2)}</td><td>${ion("Al", 3)}</td><td>${ion('N', -3)}</td><td>${ion('O', -2)}</td><td>${ion("Cl", -1)}</td></tr>
      </table>
      <p>鈉停在 +1,是因為它的下一個電子是內層電子。它的第一游離能是 ${M.IE_NA[0]} kJ/mol,但第二游離能是 ${M.IE_NA[1]} kJ/mol:那個電子位在第二層,離原子核更近,也不再受到已離開的 3s 電子的屏蔽。</p>
      <p>離子之間的吸引力同樣是庫侖作用,而離子化合物不帶淨電荷,所以化學式要使電荷平衡:NaCl、MgCl<sub>2</sub>、Na<sub>2</sub>O、Al<sub>2</sub>O<sub>3</sub>。同一族的元素形成相同電荷的離子,因此化合物的形式也相同:Na<sub>2</sub>O 與 K<sub>2</sub>O,MgCl<sub>2</sub> 與 CaCl<sub>2</sub>。</p>
      <p>在固體中,電荷相反的離子在<b>晶格</b>中互相環繞:在氯化鈉中,每個 Na<sup>+</sup> 有六個 Cl<sup>−</sup> 鄰居,每個 Cl<sup>−</sup> 也有六個 Na<sup>+</sup> 鄰居。</p>`,
    cam: { target: [ST.ionic - 0.6, 0, 0], az: 4, el: 8, dist: 31 }, lit: 'transfer', look: {}, scene: 'ionic',
    fig: "一個電子移動;兩個離子相吸",
  },
];

const F = (x, n = 2) => f(x, n);
const shellFacts = (s, pick) => { const z = M.shellZ(s.c), sh = M.shells(z), nv = sh.findLastIndex(k => k > 0); return pick(z, sh, nv); };
export const PLATES = {
  scales: { text: "兩台秤。每個秤盤下沉的程度與盤中那堆物質的質量成正比,所以鎂的秤盤總是下沉約兩倍深。", facts: s => { const n = M.moleN(s.c); return [["每一堆", `${F(n, 3)} mol`], ['carbon', `${F(n * A.C)} g`], ['magnesium', `${F(n * A.Mg)} g`]]; } },
  pileC: { text: `碳原子,每個的平均質量為 ${A.C} amu。一莫耳的碳原子質量為 ${A.C} g。每個球代表 ${M.MOLE.per} mol。`, facts: s => { const n = M.moleN(s.c); return [['moles', F(n, 3)], ['atoms', n ? sci(n * M.NA) : '0'], ['mass', `${F(n * A.C)} g`]]; } },
  pileMg: { text: `鎂原子,每個的平均質量為 ${A.Mg} amu,所以每莫耳為 ${A.Mg} g。原子數與碳那一堆相同,質量是碳的 ${f(A.Mg / A.C)} 倍。`, facts: s => { const n = M.moleN(s.c); return [['moles', F(n, 3)], ['mass', `${F(n * A.Mg)} g`], ["質量比 Mg : C", f(A.Mg / A.C)]]; } },
  peaks: { text: "鎂的每一種同位素各有一個峰。隨著計數的原子越來越多,峰的高度會趨近各同位素的豐度。", facts: s => { const n = M.msCounts(s.c), t = n[0] + n[1] + n[2]; return M.MG_ISO.map((i, k) => [`${i.A}Mg (${i.m.toFixed(3)} amu)`, t ? `已計數 ${n[k]} / ${t}` : '—']); } },
  avg: { text: `紅線是目前已計數原子的平均質量;細藍線是平均原子量 ${M.MG_AVG.toFixed(2)} amu。這個平均值是依豐度加權的,所以它靠近 ²⁴Mg。`, facts: s => { const n = M.msCounts(s.c), t = n[0] + n[1] + n[2]; return [["已計數的離子", `${t}`], ["連續平均值", t ? `${M.msAvg(n).toFixed(3)} amu` : '—'], ["平均原子量", `${M.MG_AVG.toFixed(3)} amu`]]; } },
  ethene: { text: "乙烯,C₂H₄:兩個碳以雙鍵相連,每個碳上有兩個氫。它可以拆成兩個 CH₂ 單元。", facts: () => [["莫耳質量", `${f(M.molar(M.ETHENE))} g/mol`], ["實驗式", 'CH₂'], ["% C", M.PCT_C.toFixed(1)]] },
  cyclo: { text: "環丙烷,C₃H₆:由三個碳組成的環,每個碳上有兩個氫。三個 CH₂ 單元:組成與乙烯相同,卻是不同的分子。", facts: () => [["莫耳質量", `${f(M.molar(M.CYCLO))} g/mol`], ["實驗式", 'CH₂'], ["% C", M.PCT_C.toFixed(1)]] },
  massbar: { text: "CH₂ 化合物的質量,依元素分開表示。每一份乙烯樣品和每一份環丙烷樣品都有這樣的比例:定比定律。", facts: () => [['C', `${M.PCT_C.toFixed(1)} %`], ['H', `${pctH.toFixed(1)} %`], ['CH₂', `${f(M.molar({ C: 1, H: 2 }))} g/mol`]] },
  sample: { text: "NaCl(紅色 Na⁺)與 KCl(藍色 K⁺)化學式單位的混合物,每個都帶有各自的 Cl⁻。數字不斷變動:混合物沒有固定的組成。", facts: s => { const k = M.mixK(s.c); return [["NaCl 式量單位", `${k}`], ["KCl 式量單位", `${M.MIX.units - k}`], ["NaCl 的質量", `${F(100 * M.massFracNaCl(k), 1)} %`]]; } },
  clLine: { text: `Cl 的質量百分率對 NaCl 的質量百分率:從純 KCl(${M.CL_KCL.toFixed(2)} %)到純 NaCl(${M.CL_NACL.toFixed(2)} %)的一條直線。紅點是這份樣品。`, facts: s => { const x = M.massFracNaCl(M.mixK(s.c)); return [["NaCl 的質量", `${F(100 * x, 1)} %`], ["Cl 的質量", `${F(M.pctCl(x))} %`]]; } },
  nucleus: { text: "質子(紅色)與中子緊密排列在寬約 10⁻¹⁵ m 的原子核中,遠小於整個原子。質子所帶的電荷正是束縛電子的原因。", facts: s => { const z = M.shellZ(s.c); return [['element', M.SYM[z]], ['protons', `${z}`], ["中子(最常見的同位素)", `${M.NEUTRONS[z]}`]]; } },
  core: { text: "內層電子填滿內層電子殼層。它們位於原子核與價電子之間,遮蔽了一部分核電荷對價電子的吸引。", facts: s => shellFacts(s, (z, sh, nv) => [["內層電子", `${sh.slice(0, nv).reduce((a, b) => a + b, 0)}`], ["已填滿的殼層", `${nv}`]]) },
  valence: { text: "價電子位於最外層有電子的殼層。它們離原子核最遠,又受到內層電子的遮蔽,因此最容易被移除,並參與鍵結。", facts: s => shellFacts(s, (z, sh, nv) => [['element', `${M.SYM[z]}(Z = ${z})`], ["價殼層", `n = ${nv + 1}`], ["價電子", `${sh[nv]}`]]) },
  orbitals: { text: "每個方格代表一個軌域,可容納兩個自旋相反的電子。子殼層依能量高低依序填入;在 p 子殼層中,電子會先各占一格,之後才配對。", facts: s => { const z = M.shellZ(s.c); return [['electrons', `${z}`], ['configuration', M.configText(z).replace(/<sup>(\d+)<\/sup>/g, (_, d) => d.replace(/\d/g, x => '⁰¹²³⁴⁵⁶⁷⁸⁹'[x]))]]; } },
  siatom: { text: "矽原子:三個電子殼層共 14 個電子,組態為 1s² 2s² 2p⁶ 3s² 3p²。每個撞擊它的光子都會擊出一個電子。", facts: () => [['configuration', "1s² 2s² 2p⁶ 3s² 3p²"], ["價電子", '4']] },
  photo: { text: "已知能量的光子(紅色)射入,電子(藍色)被擊出。每個電子帶走的能量等於光子能量減去其束縛能,所以速度慢的電子原本被束縛得更緊。", facts: s => { const n = M.pesCounts(s.c); return [["偵測到的電子", `${n.reduce((a, b) => a + b, 0)} of ${M.PES_SEQ.length}`]]; } },
  spectrum: { text: "光電子能譜:每個子殼層對應一個峰。由左到右:1s、2s、2p、3s、3p。2p 峰是其他峰的三倍:六個電子對兩個電子。", facts: s => { const n = M.pesCounts(s.c); return M.PES.Si.map(([l, e], i) => [`${l}, ${e} MJ/mol`, F(n[i] / M.PES_RUN.atoms, 1)]); } },
  radii: { text: "依共價半徑按比例繪出的原子:上排為第 2、3 週期,下排為鉀與鈣。每個週期由左至右半徑縮小,每一族由上而下半徑增大。", facts: s => { const e = M.WALK[M.trendI(s.c)]; return [['element', e], ['radius', `${M.RADIUS[e]} pm`], ["價電子", `${M.valence(e)}`], ["價殼層", `n = ${M.ROW_OF(e)}`]]; } },
  ieplot: { text: "第一游離能對原子序的關係。在惰性氣體處出現峰值,在鹼金屬處出現谷底,每個週期呈上升的鋸齒狀。", facts: s => { const e = M.WALK[M.trendI(s.c)]; return [['element', e], ['IE₁', `${M.IE1[M.zOf(e)]} kJ/mol`]]; } },
  na: { text: `鈉,2、8、1。它失去唯一的 3s 電子(${M.IE_NA[0]} kJ/mol),變成 Na⁺,電子組態與氖相同,且少一個電子殼層,所以半徑較小。`, facts: () => [["原子半徑", `${M.RADIUS.Na} pm`], ["Na⁺ 半徑", `${M.ION_R.Na} pm`]] },
  cl: { text: "氯,2、8、7。它獲得一個電子以填滿第三層,變成 Cl⁻,電子組態與氬相同;多出的電子使它變大。", facts: () => [["原子半徑", `${M.RADIUS.Cl} pm`], ["Cl⁻ 半徑", `${M.ION_R.Cl} pm`]] },
  transfer: { text: "移動的電子:鈉的 3s 電子,束縛得很鬆。它最後進入氯的第三層,使該層湊滿八個電子。", facts: s => { const t = M.ionicT(s.c); return [['stage', t < 2 ? "在鈉上" : t < 4 ? 'crossing' : t < 5 ? "在氯上" : "相吸的離子"]]; } },
  lattice: { text: "固態氯化鈉:Na⁺(紅色)與 Cl⁻ 在三個方向上交替排列,每個離子都有六個電荷相反的鄰近離子。化學式 NaCl 表示比例 1 : 1。", facts: () => [['ratio', "Na⁺ : Cl⁻ = 1 : 1"], ["每個離子的鄰近離子", '6']] },
};
export const PRACTICE = {};   // the paid questions are in problems/atoms.mjs
