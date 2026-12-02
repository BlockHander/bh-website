// The chapter, page by page (AP Physics 2, Unit 9: thermodynamics): text on the left, and for the figure on the
// right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);           // true minus sign
const t = (x, n = 1) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);           // the same, for inside tex
const sg = (x, n = 0) => (x > 1e-9 ? '+' : '') + f(x, n);                           // with its sign either way
const exp10 = x => Math.floor(Math.log10(Math.abs(x)));
// 5.74 × 10⁻²³ as HTML, and as tex
const sci = (x, n = 2) => { const e = exp10(x); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const tsci = (x, n = 2) => { const e = exp10(x); return String.raw`${(x / 10 ** e).toFixed(n)} \times 10^{${e}}`; };
const L = x => `${x.toFixed(1)} L`;
const P = M.PIST, PR = Object.fromEntries(M.PROC.map(p => [p.key, p]));

export const PAGES = [
  {
    kicker: "第 16 章", title: "熱力學", sub: "氣體、熱與熵",
    body: `
      <p class="lede">氣體是一群沿直線飛行的原子,它們彼此碰撞,也撞擊容器壁。氣體所做的一切,從它對活塞的推力,到它如何變熱與變冷,都來自這種運動。</p>
      <p>在圓筒中,熱流入帶砝碼的活塞下方的氣體。它的原子加速,氣體膨脹並把砝碼舉起,在圖上它的狀態沿著等壓線移動。一部分熱進入原子的運動;其餘的以舉起活塞所做的功的形式離開。</p>
      <p>本章從原子開始建立熱力學:壓力與溫度從何而來、理想氣體定律、熱如何流動、第一定律對熱與功的記帳、比熱與熱傳導,以及為什麼熱只會朝一個方向流動。</p>`,
    cam: { target: [ST.piston - 0.6, 0.3, 0], az: 10, el: 9, dist: 42 }, lit: 'pvPath', look: {}, scene: 'piston',
    fig: "熱進入,功輸出",
  },
  {
    kicker: '16.1', title: "壓力的動力論", sub: "每一次彈跳都是一次推力",
    body: `
      <p class="lede">氣體的原子同時朝各個方向運動。每當一個原子撞到壁上,就會彈開,壁會感受到一個微小的推力。氣體的壓力就是每一瞬間數十億個這樣的推力。</p>
      <p>取一個質量為 <i>m</i> 的原子,以速率 <i>v</i><sub><i>x</i></sub> 正面撞擊壁並直接彈回,這是彈性碰撞。它垂直於壁的動量反向,從 +<i>mv</i><sub><i>x</i></sub> 變成 −<i>mv</i><sub><i>x</i></sub>。動量守恆,所以壁得到原子失去的動量:</p>
      <div class="eq">${tex(String.raw`\Delta p_\text{wall} = 2mv_x`)}</div>
      <p>壁受到的力,就是它單位時間內得到的動量,對所有撞擊它的原子求和。分攤在壁的面積上,就是壓力:</p>
      <div class="eq">${tex(String.raw`P = \frac{F_\perp}{A}`)}</div>
      <p>較快的原子使每次推力帶有更多動量,<i>而且</i>撞擊得更頻繁,所以壓力隨速率上升。盒子裡的原子愈多,撞擊就愈多,壓力也愈大。</p>
      <p>壓力不只存在於壁上。放在氣體中任何位置的表面,兩側都受到撞擊,所以氣體各處都有壓力。</p>
      <p><b>例題。</b>一個氬原子(<i>m</i> = ${sci(M.M_AR)} kg),以 ${f(M.V_KIN, 0)} m/s 正面撞擊壁。它給壁的動量是</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta p &= 2(${tsci(M.M_AR)})(${f(M.V_KIN, 0)}) \\ &= ${tsci(M.DP_KIN)}\ \text{kg}\cdot\text{m/s}\end{aligned}`)}</div>
      <p>圖中被追蹤的原子每繞一圈撞擊右側壁 ${M.KIN_HITS} 次;其他原子加上它們各自的推力,較慢的原子推力較小。</p>`,
    cam: { target: [ST.kin - 1.0, -0.1, 0], az: 18, el: 12, dist: 25 }, lit: 'wall', look: {}, scene: 'kin',
    fig: "原子撞擊壁",
  },
  {
    kicker: '16.2', title: "溫度的動力論", sub: "原子的平均動能",
    body: `
      <p class="lede">溫度是氣體原子運動快慢的量度。更精確地說,絕對溫度 <i>T</i> 與原子的平均動能成正比:</p>
      <div class="eq">${tex(String.raw`K_\text{avg} = \tfrac{3}{2}k_BT = \tfrac{1}{2}mv_\text{rms}^2`)}</div>
      <p><i>k</i><sub>B</sub> = ${sci(M.KB)} J/K 是波茲曼常數,<i>T</i> 的單位是克耳文。<i>v</i><sub>rms</sub> 是<b>方均根速率</b>,即 <i>v</i><sup>2</sup> 平均值的平方根:具有平均動能的原子所擁有的速率。</p>
      <p><b>例題。</b>${M.MB.T1} K 的氬:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}K_\text{avg} &= \tfrac{3}{2}(${tsci(M.KB)})(${M.MB.T1}) \\ &= ${tsci(M.kAvg(M.MB.T1))}\ \text{J} \\ v_\text{rms} &= \sqrt{\frac{2K_\text{avg}}{m}} \\ &= \sqrt{\frac{2(${tsci(M.kAvg(M.MB.T1))})}{${tsci(M.M_AR)}}} \\ &= ${f(M.vrms(M.MB.T1), 0)}\ \text{m/s}\end{aligned}`)}</div>
      <p>沒有哪個原子能長時間保持同一速率:碰撞不斷在它們之間交換能量。在任何一個瞬間,速率都分布在<b>馬克士威–波茲曼分布</b>中:少數原子幾乎靜止,大多數接近中間,還有一條長長的快速原子尾巴。</p>
      <p>加熱氣體,整條曲線就移向較高的速率。它的峰值右移並降低,而且變寬。曲線下的面積,也就是原子數,保持不變。在 ${M.MB.hi} K(是 ${M.MB.T1} K 的三倍)時,<i>v</i><sub>rms</sub> 是原來的 √3 倍:${f(M.vrms(M.MB.hi), 0)} m/s。</p>
      <p>在同一溫度下,每種氣體的 <i>K</i><sub>avg</sub> 都相同,所以較輕的原子運動得較快:氦的 <i>v</i><sub>rms</sub> 是氬的 ${f(M.RMS_HE, 2)} 倍,因為氬原子的質量是氦的十倍。</p>`,
    cam: { target: [ST.mb - 0.5, -0.3, 0], az: 0, el: 4, dist: 29 }, lit: 'mbHot', look: {}, scene: 'mb',
    fig: "速率的分布",
  },
  {
    kicker: '16.3', title: "理想氣體方程式", sub: "PV = nRT",
    body: `
      <p class="lede"><b>理想氣體</b>是最簡單的氣體模型,除非密度很高或冷到接近凝結,真實氣體都很貼近它。它假設</p>
      <ul><li>原子朝隨機的方向運動,速率有一個分布;</li><li>原子本身的體積相對於氣體的體積可以忽略;</li><li>碰撞(原子之間以及與壁之間)都是彈性的;</li><li>原子只在碰撞的時候才彼此施力。</li></ul>
      <p>對這樣的氣體,壓力、體積與溫度由<b>理想氣體定律</b>連在一起:</p>
      <div class="eq">${tex(String.raw`PV = nRT = Nk_BT`)}</div>
      <p><i>n</i> 是莫耳數,<i>R</i> = ${M.R} J/(mol·K);或者 <i>N</i> 是原子數,<i>k</i><sub>B</sub> 是波茲曼常數。(<i>N</i> = <i>nN</i><sub>A</sub>,而且 <i>R</i> = <i>N</i><sub>A</sub><i>k</i><sub>B</sub>。)<i>P</i> 的單位是帕斯卡,<i>V</i> 的單位是 m³,<i>T</i> 的單位是克耳文。</p>
      <p><b>例題。</b>${f(M.LAW.n, 3)} mol 的氣體在 0 °C = ${M.K0} K 時充滿一個剛性的 ${L(M.LAW.V)} 盒子(${f(M.LAW.V / 1000, 4)} m³):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P &= \frac{nRT}{V} = \frac{(${f(M.LAW.n, 3)})(${M.R})(${M.K0})}{${f(M.LAW.V / 1000, 4)}} \\ &= ${tsci(M.lawP(0))}\ \text{Pa}\end{aligned}`)}</div>
      <p>保持體積不變並加熱氣體:壓力與絕對溫度成正比上升,0 °C 時為 ${f(M.lawP(0) / 1000)} kPa,100 °C 時為 ${f(M.lawP(100) / 1000)} kPa。若把這些點畫在以 °C 為單位的 <i>T</i> 上,它們落在一條直線上。把它延長到較低的溫度,它在 −${M.K0} °C 處壓力為零,其他任何量的任何氣體的直線也是如此。那個溫度就是<b>絕對零度</b>,0 K,此時原子的動能會是零。</p>`,
    cam: { target: [ST.law - 2.0, -0.3, 0], az: 6, el: 6, dist: 39 }, lit: 'zero', look: {}, scene: 'law',
    fig: "壓力對溫度",
  },
  {
    kicker: '16.4', title: "熱能傳遞與平衡", sub: "從較熱處流向較冷處,直到溫度相同",
    body: `
      <p class="lede">兩個溫度不同的物體熱接觸時,能量從較熱的傳到較冷的。因溫度差而這樣傳遞的能量就是<b>熱</b> <i>Q</i>。</p>
      <p>它有三種方式:</p>
      <ul><li><b>傳導:</b>相接觸的原子互相碰撞,平均而言較快的把能量給較慢的。發生在固體的接觸表面。</li><li><b>對流:</b>溫熱的流體流動,把它的能量一起帶走,例如暖空氣從暖氣機上方升起。</li><li><b>輻射:</b>電磁波攜帶能量,中間不需要任何物質。例如陽光使地球變暖。</li></ul>
      <p>熱會自發地從熱處流向冷處,而不會自己反向流動。原子之間一直在兩個方向交換能量;但是能量均勻分攤的方式,遠比能量集中在較熱物體裡的方式多得多,所以均勻分攤是壓倒性最可能的狀態。</p>
      <p>當兩個溫度相等時,兩個物體處於<b>熱平衡</b>。能量仍然在碰撞中來回傳遞,但兩個方向相等:沒有<i>淨</i>傳遞,兩個溫度都保持不變。</p>
      <p><b>例題。</b>兩塊同樣金屬、同樣質量的物塊,溫度分別為 ${M.EQ.TA} °C 與 ${M.EQ.TB} °C,被壓在一起。一個每失去一度,另一個就得到一度,所以它們在中間相遇,在 ${M.T_EQ} °C。一開始溫差最大時,熱流最快,隨著溫度靠近而減慢。</p>`,
    cam: { target: [ST.equil + 0.4, -0.5, 0], az: 8, el: 8, dist: 34 }, lit: 'flow', look: {}, scene: 'equil',
    fig: "兩個物塊達到同一溫度",
  },
  {
    kicker: '16.5', title: "熱力學第一定律", sub: "ΔU = Q + W",
    body: `
      <p class="lede">系統的<b>內能</b> <i>U</i> 是它的原子與分子的動能和位能的總和。理想氣體的原子在兩次碰撞之間不施加力,所以它沒有內部位能;對單原子理想氣體,</p>
      <div class="eq">${tex(String.raw`U = \tfrac{3}{2}nRT = \tfrac{3}{2}Nk_BT`)}</div>
      <p>改變氣體內能的方法有兩種:加熱它,或對它做功。這就是<b>熱力學第一定律</b>,即能量守恆:</p>
      <div class="eq">${tex(String.raw`\Delta U = Q + W`)}</div>
      <p><i>Q</i> 是以加熱方式傳<i>入</i>氣體的能量(離開時為負)。<i>W</i> 是<i>對</i>氣體所做的功。在定壓(或平均壓力)下,</p>
      <div class="eq">${tex(String.raw`W = -P\,\Delta V`)}</div>
      <p>當氣體膨脹時,它把活塞推出去,對周圍做功,所以對它所做的功為負。壓縮它,<i>W</i> 就為正。</p>
      <p><b>例題。</b>${f(P.n, 3)} mol 的氣體在帶砝碼的活塞下,從 ${L(P.VA)} 加熱到 ${L(P.VB)} 的過程中保持在 ${f(P.P / 1000, 0)} kPa:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}W &= -(${tsci(P.P, 2)})(${f((P.VB - P.VA) / 1000, 4)}) = ${t(M.W_AB, 0)}\ \text{J} \\ \Delta U &= \tfrac{3}{2}nR\Delta T = \tfrac{3}{2}P\Delta V \\ &= ${t(M.DU_AB, 0)}\ \text{J} \\ Q &= \Delta U - W = ${t(M.DU_AB, 0)} + ${t(-M.W_AB, 0)} \\ &= ${t(M.Q_AB, 0)}\ \text{J}\end{aligned}`)}</div>
      <p>在 ${f(M.Q_AB, 0)} J 的熱中,${f(M.DU_AB, 0)} J 以更快的原子的形式留在氣體中(它的溫度從 ${f(M.T_A, 0)} K 升高到 ${f(M.T_B, 0)} K),${f(-M.W_AB, 0)} J 則以舉起砝碼的功的形式離開。把它冷卻回到 A,每一項的正負號都會改變。</p>`,
    cam: { target: [ST.piston - 3.7, -0.6, 0], az: 12, el: 8, dist: 25 }, lit: 'bars', look: {}, scene: 'piston',
    fig: "熱、功與內能",
  },
  {
    kicker: '16.6', title: "PV 圖上的過程", sub: "路徑下方的面積就是功",
    body: `
      <p class="lede">氣體的狀態是壓力對體積的圖上的一個點;過程是從一點到另一點的路徑。功的大小是路徑下方的面積:</p>
      <div class="eq">${tex(String.raw`|W| = \text{area under the } P\text{–}V \text{ curve}`)}</div>
      <p>向右移動(膨脹)時,對氣體所做的功為負;向左移動(壓縮)時為正。溫度不變的曲線稱為<b>等溫線</b>,是雙曲線,<i>PV</i> = 常數;離原點愈遠的等溫線溫度愈高。因為單原子氣體的 <i>U</i> = (3/2)<i>PV</i>,所以 ΔU 可以從端點讀出。</p>
      <p>從狀態 A(${f(M.PV.PA, 0)} kPa,${L(M.PV.VA)})出發的四種過程:</p>
      <table class="data">
        <tr><th>過程</th><th>保持不變的量</th><th><i>W</i> (J)</th><th>Δ<i>U</i> (J)</th><th><i>Q</i> (J)</th></tr>
        ${M.PROC.map(p => `<tr><td>${p.name}</td><td>${{ isobaric: "<i>P</i>", isothermal: "<i>T</i>", adiabatic: "<i>Q</i> = 0", isochoric: "<i>V</i>" }[p.key]}</td><td>${f(p.W, 0)}</td><td>${f(p.dU, 0)}</td><td>${f(p.Q, 0)}</td></tr>`).join('')}
      </table>
      <ul><li><b>等壓</b>(壓力不變):一條水平的路徑;<i>W</i> = −<i>P</i>Δ<i>V</i> = −(${f(M.PV.PA, 0)} kPa)(${f((M.PV.VB - M.PV.VA) / 1000, 3)} m³)。</li>
      <li><b>等體積</b>(體積不變):一條垂直的路徑,沒有面積,所以 <i>W</i> = 0,Δ<i>U</i> = <i>Q</i>。</li>
      <li><b>等溫</b>(溫度不變):沿著一條等溫線,所以 Δ<i>U</i> = 0,<i>Q</i> = −<i>W</i>:所做的每一焦耳功都以熱的形式進來。</li>
      <li><b>絕熱</b>(沒有熱,<i>Q</i> = 0):Δ<i>U</i> = <i>W</i>。膨脹時,氣體用自己的內能做功而變冷,所以它的路徑比等溫線下降得更陡。</li></ul>
      <p>相同的起點與終點狀態可以用不同的路徑連接,有不同的 <i>W</i> 與 <i>Q</i>;Δ<i>U</i> 只取決於端點狀態。</p>`,
    cam: { target: [ST.pv - 0.3, -0.2, 0], az: 0, el: 4, dist: 31 }, lit: 'pvNow', look: {}, scene: 'pv',
    fig: "從同一狀態出發的四種過程",
  },
  {
    kicker: '16.7', title: "比熱與熱傳導率", sub: "需要多少熱才能使它變熱,熱通過的速度有多快",
    body: `
      <p class="lede">改變物體的溫度所需的熱,與它的質量以及溫度的變化成正比:</p>
      <div class="eq">${tex(String.raw`Q = mc\,\Delta T`)}</div>
      <p><i>c</i> 是<b>比熱</b>,即使 1 kg 升溫 1 K(或 1 °C)所需的能量。它是材料的性質,同一種材料的任何樣品都相同;這裡假設它不隨溫度改變。</p>
      <table class="data">
        <tr><th>材料</th>${Object.keys(M.C_SP).map(k => `<td>${k}</td>`).join('')}</tr>
        <tr><th><i>c</i> (J/(kg·K))</th>${Object.values(M.C_SP).map(v => `<td>${v}</td>`).join('')}</tr>
      </table>
      <p><b>例題。</b>${f(M.HEAT.Q / 1000, 1)} kJ 分別加入各 ${f(M.HEAT.m, 3)} kg 的水與鋁:水升高 Δ<i>T</i> = ${f(M.HEAT.Q, 0)}/((${f(M.HEAT.m, 3)})(${M.C_SP.water})) = ${f(M.heatDT(M.HEAT.Q, 'water'))} K,鋁升高 ${f(M.heatDT(M.HEAT.Q, 'aluminum'))} K。水的比熱很大,所以它升溫與降溫都很慢。</p>
      <p>熱通過一塊平板或一根棒子傳導的速率,由材料與形狀決定:</p>
      <div class="eq">${tex(String.raw`\frac{Q}{\Delta t} = \frac{kA\,\Delta T}{L}`)}</div>
      <p><i>A</i> 是截面積,<i>L</i> 是熱所經過的長度,Δ<i>T</i> 是兩端的溫度差,<i>k</i> 是材料的<b>熱傳導率</b>:銅 ${M.K_TH.copper}、鋁 ${M.K_TH.aluminum}、玻璃 ${f(M.K_TH.glass, 2)}、木頭 ${f(M.K_TH.wood, 2)} W/(m·K)。</p>
      <p><b>例題。</b>一根銅棒,<i>A</i> = ${sci(M.ROD.A, 1)} m²,<i>L</i> = ${f(M.ROD.L, 2)} m,連接 ${M.ROD.TH} °C 與 ${M.ROD.TC} °C:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\frac{Q}{\Delta t} &= \frac{(${M.ROD.k})(${tsci(M.ROD.A, 1)})(${M.ROD.TH - M.ROD.TC})}{${f(M.ROD.L, 2)}} \\ &= ${f(M.ROD_RATE)}\ \text{W}\end{aligned}`)}</div>
      <p>同樣的棒子如果是玻璃,只會傳導 ${f(M.ROD_GLASS, 4)} W。面積加倍,速率加倍;長度加倍,速率減半。</p>`,
    cam: { target: [ST.cond - 1.3, -0.4, 0], az: 6, el: 8, dist: 34 }, lit: 'rod', look: {}, scene: 'cond',
    fig: "同樣的熱,升溫不同;熱沿棒傳導",
  },
  {
    kicker: '16.8', title: "熵與熱力學第二定律", sub: "能量散開,並且保持散開",
    body: `
      <p class="lede">抽走隔板,氣體就散布到盒子空著的那一半。沒有什麼推它過去:原子只是在運動,而 ${M.ENT.n} 個原子散布在整個盒子裡的方式,遠比聚集在一半裡的方式多得多。同時發現全部 ${M.ENT.n} 個都回到左半邊的機率是 (½)<sup>${M.ENT.n}</sup>,約為 ${sci(M.ALL_LEFT, 0)}。</p>
      <p><b>熵</b>衡量系統的能量在原子之間與空間中散開的程度。它是狀態函數:只取決於系統的狀態,與它如何到達那裡無關。放著不管的系統會朝向熵最大的狀態移動,也就是平衡。</p>
      <p><b>熱力學第二定律</b>:孤立系統的總熵永遠不會減少。在不可逆過程中,例如氣體散開、熱從熱處流向冷處或摩擦,熵會增加。只有在理想的可逆過程中,它才保持不變。</p>
      <p>這就是熱會自行從熱處流向冷處的原因。能量散布在兩個物體上,比集中在熱的那個物體裡有更高的熵。</p>
      <p><i>不</i>孤立的系統,熵可以減少,只要它周圍環境的熵至少增加同樣多。水在冰箱裡結冰,熵減少;冰箱把熱釋放到廚房,使廚房的熵增加得更多。</p>`,
    cam: { target: [ST.entropy - 1.5, -0.2, 0], az: 10, el: 10, dist: 27 }, lit: 'sbar', look: {}, scene: 'entropy',
    fig: "氣體散布到真空中",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const K = x => `${x.toFixed(0)} K`, J = x => `${f(x, 0)} J`;
export const PLATES = {
  gasbox: { text: `${M.KIN.T} K 的氬。每個原子沿直線運動,直到撞上壁(在真實氣體中,則是撞上另一個原子),並彈性地彈開。`, facts: () => [['temperature', K(M.KIN.T)], ['v_rms', `${f(M.V_KIN, 0)} m/s`], ['K_avg', `${sci(M.kAvg(M.KIN.T))} J`]] },
  tracer: { text: "一個被追蹤的原子。在兩次彈跳之間它的速度(藍色)不變;在壁上,垂直於壁的分量反向,其他分量不變。", facts: s => { const g = M.KIN_GAS[0], l = M.kinLaps(s.c); return [["沿 x 運動", M.going(g, l) > 0 ? "朝向右壁" : "朝向左壁"], ["每繞一圈撞擊右壁的次數", `${M.KIN_HITS}`]]; } },
  wall: { text: "每次彈跳都使原子垂直於壁的動量反向,所以壁得到 2mvₓ。力就是所有彈跳每秒得到的動量;壓力就是這個力除以單位面積。", facts: () => [["一次正面彈跳的推力", `${sci(M.DP_KIN)} kg·m/s`], ['P', 'F⊥/A']] },
  mbCold: { text: `${M.MB.T1} K 的氬原子的速率。曲線的高度是具有各個速率的原子數;曲線下的面積是原子的總數。`, facts: () => [["最可能的速率", `${f(M.vPeak(M.MB.T1), 0)} m/s`], ['v_rms', `${f(M.vrms(M.MB.T1), 0)} m/s`]] },
  mbHot: { text: "同一種氣體,溫度在上升和下降。愈熱:峰值移向較高的速率並降低,曲線變寬。面積,也就是原子數,不變。", facts: s => [['T', K(M.mbT(s.c))], ['v_rms', `${f(M.vrms(M.mbT(s.c)), 0)} m/s`], ['K_avg', `${sci(M.kAvg(M.mbT(s.c)))} J`]] },
  vrms: { text: "方均根速率:具有平均動能的原子的速率。它與 √T 成正比,所以溫度變為四倍,它就加倍。", facts: s => [["目前的 v_rms", `${f(M.vrms(M.mbT(s.c)), 0)} m/s`], ["在 300 K 時", `${f(M.vrms(M.MB.T1), 0)} m/s`]] },
  rigid: { text: `${M.LAW.n.toFixed(3)} mol 的氣體,${f(M.LAW_N / 1e23, 2)} × 10²³ 個原子,在一個無法改變大小的盒子裡。加熱它會使原子加速,它們撞擊壁更用力也更頻繁。`, facts: s => [['T', `${M.lawT(s.c).toFixed(0)} °C = ${(M.lawT(s.c) + M.K0).toFixed(0)} K`], ['P', `${f(M.lawP(M.lawT(s.c)) / 1000)} kPa`]] },
  pushes: { text: "氣體對每一面壁的力,每平方公尺在每個方向上都相同。體積不變時,它與絕對溫度成正比。", facts: s => [['P', `${f(M.lawP(M.lawT(s.c)) / 1000)} kPa`]] },
  ptLine: { text: `${M.LAW.n.toFixed(3)} mol 在 ${L(M.LAW.V)} 中的壓力對溫度,在 0 °C 到 100 °C 之間測量。一條直線。`, facts: () => [["在 0 °C", `${f(M.lawP(0) / 1000)} kPa`], ["在 100 °C", `${f(M.lawP(100) / 1000)} kPa`]] },
  ptLine2: { text: `同一個盒子裡只有一半的氣體:在每個溫度下壓力都是一半。斜率不同,零點相同。`, facts: () => [["在 0 °C", `${f(M.lawP(0, M.LAW.n2) / 1000)} kPa`], ["在 100 °C", `${f(M.lawP(100, M.LAW.n2) / 1000)} kPa`]] },
  zero: { text: "兩條線延長後,在同一個溫度 −273 °C 的壓力都為零。任何氣體都是如此。那就是絕對零度,0 K,克耳文溫標的零點。", facts: () => [["絕對零度", `−${M.K0} °C = 0 K`]] },
  blockA: { text: `較熱的物塊。它的原子在固定的位置附近振動,比物塊 B 的更劇烈;在接觸處,它們把能量傳給 B 的原子。`, facts: s => [['temperature', `${f(M.tA(s.c))} °C`]] },
  blockB: { text: "較冷的物塊,與 A 是同樣的金屬、同樣的質量。它得到的能量恰好等於 A 失去的。", facts: s => [['temperature', `${f(M.tB(s.c))} °C`]] },
  flow: { text: "能量的淨流動,從較熱處流向較冷處。溫度差最大時它最大,溫度相等時停止:熱平衡。", facts: s => [["A − B", `${f(M.tA(s.c) - M.tB(s.c))} °C`], ["淨流動", M.tA(s.c) - M.tB(s.c) > 0.5 ? "A → B" : "沒有:平衡"]] },
  tgraph: { text: "兩個溫度對時間。它們一開始很快靠近,然後變慢,趨近同一個最終溫度。", facts: s => [['A', `${f(M.tA(s.c))} °C`], ['B', `${f(M.tB(s.c))} °C`], ['final', `${M.T_EQ} °C`]] },
  cylinder: { text: `${P.n.toFixed(3)} mol 的單原子理想氣體。它的內能只是原子的動能,U = (3/2)nRT,所以它隨溫度上升和下降。`, facts: s => [['V', L(M.pistV(s.c))], ['T', K(M.pistT(s.c))], ['U', J(1.5 * P.n * M.R * M.pistT(s.c))]] },
  piston: { text: `一個承受砝碼的自由活塞。不論氣體做什麼,砝碼都讓它的壓力保持在 ${f(P.P / 1000, 0)} kPa:這個過程是等壓的。`, facts: s => [['P', `${f(P.P / 1000, 0)} kPa`], ['V', L(M.pistV(s.c))]] },
  heatQ: { text: "氣體從 A 膨脹到 B 時有熱進入;被壓縮回去時有熱離開。", facts: s => [["來自 A 的 Q", J(M.pistQ(M.pistV(s.c)))]] },
  bars: { text: "從狀態 A 開始的第一定律:進入的熱(Q)加上對氣體所做的功(W),就是它的內能變化(ΔU)。膨脹時 W 為負:氣體做功舉起砝碼。", facts: s => { const v = M.pistV(s.c); return [['Q', J(M.pistQ(v))], ['W', J(M.pistW(v))], ["ΔU = Q + W", J(M.pistDU(v))]]; } },
  pvPath: { text: "氣體的狀態,在壓力對體積的圖上。壓力不變時,它沿著一條水平線移動,膨脹時越過愈來愈熱的等溫線。", facts: s => [['P', `${f(P.P / 1000, 0)} kPa`], ['V', L(M.pistV(s.c))], ['T', K(M.pistT(s.c))]] },
  work: { text: "路徑下方的面積:功的大小 PΔV。膨脹時,對氣體所做的功為負。", facts: s => [['W', J(M.pistW(M.pistV(s.c)))]] },
  isobaric: { text: "壓力不變。氣體膨脹並變熱:進入的熱等於 U 的增加量加上氣體所做的功。", facts: () => [['W', J(PR.isobaric.W)], ['ΔU', J(PR.isobaric.dU)], ['Q', J(PR.isobaric.Q)]] },
  isothermal: { text: "溫度不變,沿著等溫線 PV = 常數。U 不變,所以進入的熱等於氣體所做的功。", facts: () => [['W', J(PR.isothermal.W)], ['ΔU', "0 J"], ['Q', J(PR.isothermal.Q)]] },
  adiabatic: { text: "沒有熱進出。氣體用自己的內能做功,所以它變冷:路徑落在等溫線的下方。", facts: () => [['W', J(PR.adiabatic.W)], ['ΔU', J(PR.adiabatic.dU)], ['Q', "0 J"]] },
  isochoric: { text: "體積不變:一條垂直的路徑,沒有面積,沒有功。每一焦耳的熱都進入或離開 U。", facts: () => [['W', "0 J"], ["ΔU = Q", J(PR.isochoric.dU)]] },
  pvNow: { text: "現在進行的過程,以及它路徑下方的面積:功的大小。它從 A 出發,再沿著同一條路徑回來,也就是逆過程,每個正負號都改變。", facts: s => { const p = M.PROC[M.pvStage(s.c)], u = M.pvU(s.c); return [['process', p.name], ["目前的 W", J(M.pvWork(p, u))], ["全部的 W", J(p.W)]]; } },
  water: { text: `${M.HEAT.m.toFixed(3)} kg 的水。它的比熱很大,所以同樣的熱使它升溫最少。`, facts: s => [["進入的 Q", `${f(M.heatQ(s.c) / 1000, 2)} kJ`], ['ΔT', `${f(M.heatDT(M.heatQ(s.c), 'water'))} K`], ['c', `${M.C_SP.water} J/(kg·K)`]] },
  alum: { text: `${M.HEAT.m.toFixed(3)} kg 的鋁。與水相同的熱,使它升溫為水的 ${f(M.C_SP.water / M.C_SP.aluminum, 2)} 倍。`, facts: s => [["進入的 Q", `${f(M.heatQ(s.c) / 1000, 2)} kJ`], ['ΔT', `${f(M.heatDT(M.heatQ(s.c), 'aluminum'))} K`], ['c', `${M.C_SP.aluminum} J/(kg·K)`]] },
  hot: { text: `保持在 ${M.ROD.TH} °C 的熱庫:它供應熱而不變冷。`, facts: () => [['T', `${M.ROD.TH} °C`]] },
  cold: { text: `保持在 ${M.ROD.TC} °C 的熱庫:它吸收熱而不變熱。`, facts: () => [['T', `${M.ROD.TC} °C`]] },
  rod: { text: "熱沿著棒子一個原子接一個原子地傳導,從熱端到冷端。在穩定狀態下,每一秒通過每個截面的能量都相同。", facts: () => [["Q/Δt = kAΔT/L", `${f(M.ROD_RATE)} W`], ["k(銅)", `${M.ROD.k} W/(m·K)`], ["改成玻璃", `${f(M.ROD_GLASS, 4)} W`]] },
  gradient: { text: "棒子上的溫度沿著一條直線從熱端降到冷端。降得愈陡(ΔT 愈大、L 愈短),熱流得愈快。", facts: () => [['ΔT/L', `${f((M.ROD.TH - M.ROD.TC) / M.ROD.L, 0)} K/m`]] },
  expand: { text: `${M.ENT.n} 個原子。隔板一旦移走,就沒有東西能阻止它們穿過;它們散布到整個盒子,並保持散開。`, facts: s => [["在左半邊", `${M.entLeft(s.c)}`], ["在右半邊", `${M.ENT.n - M.entLeft(s.c)}`]] },
  partition: { text: "抽走隔板不對氣體做功,也不加入熱。散開是自發發生的:這是不可逆過程。", facts: () => [] },
  sbar: { text: "氣體的熵在散開時上升,並停在最大值,也就是平衡。盒子是孤立的,所以它永遠不會掉回去。", facts: s => [['spread', `${(100 * M.entSpread(s.c)).toFixed(0)}%`], ["全部回到左邊的機率", `${sci(M.ALL_LEFT, 0)}`]] },
};
