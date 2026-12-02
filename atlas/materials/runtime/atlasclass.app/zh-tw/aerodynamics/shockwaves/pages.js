// Chapter 5, page by page: faster than sound. The Mach cone, the isentropic relations, the normal shock, the
// converging–diverging nozzle and the oblique shock. Every number from model.js (γ = 1.4; checked against NACA 1135).
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { ST } from './world.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const at = (k, dx = 0, dy = 0, dz = 0) => [ST[k] + dx, dy, dz];
const N = M.NORMAL, Z = M.NOZ, NS = M.NOSE;
const ob = m => M.oblique(m, M.WEDGE.theta);

export const PAGES = [
  {
    kicker: "第 5 章", title: "比音速更快", sub: "馬赫錐",
    body: `
      <p class="lede">飛機擾動的每一小團空氣，都會以音速 <i>a</i> 送出一個壓力波。低於馬赫 1 時，波跑在前面，預先通知前方的空氣，空氣在機翼到達之前就開始向旁邊避開。</p>
      <p>高於馬赫 1 時，飛機跑得比自己的波還快。這些波堆積在一個從機頭向後拖的錐面上，也就是<b>馬赫錐</b>，前方的空氣完全沒有預警。飛機飛行 <i>V t</i> 的時間內，波擴散 <i>a t</i>，所以錐的半頂角就是<b>馬赫角</b>：</p>
      <div class="eq">${tex(String.raw`\sin\mu = \frac{a}{V} = \frac{1}{M}`)}</div>
      <p>在馬赫 2 時，μ = ${f(M.machAngle(2) / M.DEG, 0)}°。第 1 章依 <i>M</i> 把流動分類；本章討論的是大約 0.3 以上的部分，在那裡空氣的密度會隨流動而改變。</p>
      <p class="hintline">藍色圓環：聲波，每個都比前一個晚半秒送出。飛機從馬赫 ${f(M.CONE.lo, 1)} 加速到 ${f(M.CONE.hi, 1)}，再減速回來。</p>`,
    cam: { target: at('cone', -1.6, 1.6, 0), az: 0, el: 12, dist: 27 }, lit: 'cone', scene: 'cone', look: {},
    fig: "移動音源發出的波",
  },
  {
    kicker: '5.1', title: "滯止與等熵關係", sub: "空氣被壓縮多少",
    body: `
      <p class="lede">讓流動的空氣平順地停下來，它的動能就變成熱。它達到的溫度是<b>滯止溫度</b> <i>T</i><sub>0</sub>：</p>
      <div class="eq">${tex(String.raw`\frac{T_0}{T} = 1 + \frac{\gamma - 1}{2}M^2`)}</div>
      <p>如果沒有熱量損失、也沒有摩擦（<b>等熵</b>過程），壓力與密度就依這個比值的次方變化，空氣的 γ = 1.4：</p>
      <div class="eq">${tex(String.raw`\frac{p_0}{p} = \left(\frac{T_0}{T}\right)^{\gamma/(\gamma-1)}, \qquad \frac{\rho_0}{\rho} = \left(\frac{T_0}{T}\right)^{1/(\gamma-1)}`)}</div>
      <p>在 <i>M</i> = 0.3 時，密度與它的滯止值相差在 ${f((1 - 1 / M.r0r(0.3)) * 100, 0)}% 以內，所以比這更慢的流動被當作不可壓縮處理。在 <i>M</i> = 1 時，<i>p</i>/<i>p</i><sub>0</sub> = ${f(1 / M.p0p(1), 3)}。</p>
      <p>在 11 km、馬赫 2 時，空氣是 ${f(NS.T, 0)} K，在機頭被停住的空氣是 ${f(NS.T0, 0)} K（${f(NS.T0 - 273.15, 0)} °C）。這種加熱就是協和號的機頭在巡航時會變熱的原因。</p>`,
    cam: { target: at('isentropic', -0.2, 2.2), az: 0, el: 4, dist: 20 }, lit: 'isentropic', scene: 'isentropic', look: {},
    fig: "靜值對滯止值，對馬赫數的關係",
  },
  {
    kicker: '5.2', title: "正震波", sub: "一步就從超音速變成亞音速",
    body: `
      <p class="lede">超音速的空氣必須減速、卻沒有預警時，它會一次完成，這就是<b>震波</b>，厚度只有幾個分子平均自由徑（在海平面不到一微米）。</p>
      <p>質量、動量與能量直接穿過<b>正震波</b>（垂直於流動）。解這三個平衡式，只需 <i>M</i><sub>1</sub>，就能得到它後方的一切：</p>
      <div class="eq">${tex(String.raw`M_2^2 = \frac{1 + \frac{\gamma-1}{2}M_1^2}{\gamma M_1^2 - \frac{\gamma-1}{2}}, \qquad \frac{p_2}{p_1} = 1 + \frac{2\gamma}{\gamma+1}\left(M_1^2 - 1\right)`)}</div>
      <table class="data">
        <tr><th><i>M</i><sub>1</sub></th><th><i>M</i><sub>2</sub></th><th><i>p</i><sub>2</sub>/<i>p</i><sub>1</sub></th><th><i>T</i><sub>2</sub>/<i>T</i><sub>1</sub></th><th><i>p</i><sub>02</sub>/<i>p</i><sub>01</sub></th></tr>
        ${M.SHOCK_TABLE.map(m => { const s = M.shock(m); return `<tr><td>${m}</td><td>${f(s.M2, 3)}</td><td>${f(s.p, 2)}</td><td>${f(s.T, 3)}</td><td>${f(s.p0, 3)}</td></tr>`; }).join('')}
      </table>
      <p>後方的流動永遠是亞音速。最後一欄就是代價：滯止壓力會損失，震波是<b>波阻</b>的來源。弱震波損失很小；在馬赫 3 時，超過三分之二都沒了。</p>
      <p class="hintline">圖中的點比空氣慢 ${f(1 / N.k, 0)} 倍：在馬赫 2 時它以 ${f(N.u1, 0)} m/s 到達，以 ${f(N.u2, 0)} m/s 離開，擠得近了 ${f(N.s.r, 2)} 倍。</p>`,
    cam: { target: at('normal', 0, 1.7), az: -12, el: 14, dist: 19 }, lit: 'normal', scene: 'normal', look: {},
    fig: "馬赫 2 的正震波",
  },
  {
    kicker: '5.3', title: "漸縮漸擴噴嘴", sub: "火箭如何達到超音速",
    body: `
      <p class="lede">在亞音速流中，變窄的管道使空氣加速，就像<a href="/atlas/atlas/zh-tw/physics/fluids/">流體</a>一章那樣。在超音速流中情況相反：空氣膨脹得太快，變寬的管道反而使它加速。</p>
      <div class="eq">${tex(String.raw`\frac{dA}{A} = \left(M^2 - 1\right)\frac{du}{u}`)}</div>
      <p>所以要達到超音速，空氣必須擠過最窄的一點，也就是<b>喉部</b> <i>A</i>*，剛好是馬赫 1，然後再變寬。每個位置的馬赫數只取決於那裡的面積：</p>
      <div class="eq">${tex(String.raw`\frac{A}{A^*} = \frac{1}{M}\left[\frac{2}{\gamma+1}\left(1 + \frac{\gamma-1}{2}M^2\right)\right]^{\frac{\gamma+1}{2(\gamma-1)}}`)}</div>
      <p>每個面積比有兩個解，一個亞音速，一個超音速。這個噴嘴在出口擴大到 ${f(Z.exit, 1)} <i>A</i>*：來自 ${Z.T0} K 儲氣室的空氣，以馬赫 ${f(Z.Me, 2)}、${f(Z.ue, 0)} m/s 離開，冷卻到 ${f(Z.Te, 0)} K，壓力為儲氣室壓力的 ${f(Z.pe * 100, 1)}%。火箭引擎與超音速風洞就是這樣運作的。</p>
      <p class="hintline">圖中的點放慢 400 倍。藍色：亞音速；紅色：超音速。</p>`,
    cam: { target: at('nozzle', 1.3, 2.0), az: 0, el: 8, dist: 25 }, lit: 'nozzle', scene: 'nozzle', look: {},
    fig: "亞音速進入，喉部達音速，超音速離開",
  },
  {
    kicker: '5.4', title: "斜震波", sub: "使超音速流轉向",
    body: `
      <p class="lede">超音速氣流遇到楔形體時，會在向後傾斜、與流向夾<b>波角</b> β 的震波處，轉過楔角 θ。只有垂直於震波的那部分流動 <i>M</i><sub>1</sub> sin β，會通過一道正震波；沿著震波的那部分則原封不動地通過。</p>
      <div class="eq">${tex(String.raw`\tan\theta = 2\cot\beta\,\frac{M_1^2\sin^2\beta - 1}{M_1^2\left(\gamma + \cos 2\beta\right) + 2}`)}</div>
      <table class="data">
        <tr><th><i>M</i><sub>1</sub>，θ = 10°</th><th>β</th><th><i>M</i><sub>2</sub></th><th><i>p</i><sub>2</sub>/<i>p</i><sub>1</sub></th></tr>
        ${[1.6, 2, 3].map(m => { const o = ob(m); return `<tr><td>${m}</td><td>${f(o.beta / M.DEG, 1)}°</td><td>${f(o.M2, 2)}</td><td>${f(o.p, 2)}</td></tr>`; }).join('')}
      </table>
      <p>後方的流動仍是超音速，損失遠比通過正震波時少。流速越快，震波越貼近馬赫角。如果把氣流轉得太大（在馬赫 1.6 時超過 ${f(14.65, 1)}°），就沒有附著的震波可以成立：它會離開機頭，成為彎曲的<b>弓形震波</b>。這就是超音速飛機有尖銳的機頭和薄機翼的原因。</p>`,
    cam: { target: at('oblique', 0.3, 1.6), az: 0, el: 10, dist: 21 }, lit: 'oblique', scene: 'oblique', look: {},
    fig: "10° 楔形體上的斜震波",
  },
];

export const PLATES = {
  cone: { text: `每個圓環是一個壓力波，以音速擴散，並被流過的空氣往後帶。低於馬赫 1 時，圓環彼此套在一起；高於馬赫 1 時，它們沿兩條線重疊，也就是錐面，錐外的空氣什麼都還沒聽到。`,
    facts: s => { const Mn = M.coneM(s.c); return [["馬赫數", f(Mn, 2)], ["馬赫角 μ = asin(1/M)", Mn > 1 ? `${f(M.machAngle(Mn) / M.DEG, 1)}°` : "沒有（亞音速）"], ["馬赫 2 時", '30°']]; } },
  isentropic: { text: `每條曲線是靜值對滯止值：流動的空氣所具有的量，佔它平順停下來時會有的量的比例。溫度降得最少，密度較多，壓力最多。`,
    facts: s => { const Mn = M.isenM(s.c); return [['M', f(Mn, 2)], ['T/T₀', f(1 / M.T0T(Mn), 3)], ['p/p₀', f(1 / M.p0p(Mn), 3)], ['ρ/ρ₀', f(1 / M.r0r(Mn), 3)]]; } },
  normal: { text: `震波是一個跳躍：空氣在遠比圖中所畫更薄的一層中被壓縮、加熱並減速。質量守恆，所以兩側的 ρu 相同，點依密度比而擠在一起。`,
    facts: () => [["M₁ → M₂", `${N.M1} → ${f(N.s.M2, 3)}`], ['p₂/p₁', f(N.s.p, 2)], ["ρ₂/ρ₁ = u₁/u₂", f(N.s.r, 3)], ['T₂/T₁', f(N.s.T, 4)], ["滯止壓力保留", `${f(N.s.p0 * 100, 1)}%`]] },
  nozzle: { text: `只要喉部達到音速，面積就單獨決定每一站的馬赫數。圖板顯示面積–馬赫數關係的兩個分支；噴嘴進口走亞音速那一支，出口走超音速那一支。`,
    facts: () => [['inlet', `3 A*，M ${f(Z.Mi, 3)}`], ['throat', "A*，M 1"], ['exit', `${f(Z.exit, 1)} A*，M ${f(Z.Me, 3)}`], ["出口速度", `${f(Z.ue, 0)} m/s`], ["出口溫度", `${f(Z.Te, 1)} K`]] },
  oblique: { text: `在震波上游，空氣對楔形體一無所知；到了震波處，它一下子轉過 θ，並與表面平行流動。`,
    facts: s => { const Mn = M.wedgeM(s.c), o = ob(Mn); return [['M₁', f(Mn, 2)], ['β', `${f(o.beta / M.DEG, 1)}°`], ["馬赫角", `${f(M.machAngle(Mn) / M.DEG, 1)}°`], ['M₂', f(o.M2, 2)], ['p₂/p₁', f(o.p, 2)]]; } },
};
