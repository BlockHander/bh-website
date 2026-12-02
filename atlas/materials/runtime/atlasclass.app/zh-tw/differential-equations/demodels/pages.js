// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex.inline(s);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });

export const PAGES = [
  {
    kicker: "第2章", title: "自治方程式與模型", sub: "量最後穩定在哪裡",
    body: `
      <p class="lede">當變化率只取決於量本身,${t(String.raw`y' = f(y)`)},方程式就是<b>自治</b>的。不必解它,就能看出它的長期行為。</p>
      <div class="eq">${tex(String.raw`y' = -${M.KA}\,y\,(y - 2)(y - 6)`)}</div>
      <p>在 <i>f</i>(<i>y</i>) = 0 的地方(<i>y</i> = 0、2 和 6),變化率為零,從那裡出發的解會留在那裡。在它們之間,<i>f</i> 的正負號告訴你 <i>y</i> 上升還是下降。左邊那一排箭頭,也就是<b>相線</b>,涵蓋了這一切:從低於 2 的地方出發,最後會到 0;從高於 2 的地方出發,最後會到 6。</p>
      <p>本章從變化率建立模型(2.1),讀相線(2.2)與穩定性(2.3),觀察參數改變時平衡點如何消失(2.4),並精確求解一個非線性模型(2.5)。</p>`,
    cam: cam('cover', 24, { az: 18, el: 9, dx: -0.6 }), lit: 'coverSols', look: {}, scene: 'cover',
    fig: "解與它們的相線",
  },
  {
    kicker: '2.1', title: "建立模型", sub: "流入率減流出率",
    body: `
      <p class="lede">許多模型來自同一個平衡關係:一個量的變化率,等於它流入的速率減去流出的速率。</p>
      <p>一個水槽裝有 ${M.VOL} L 的水。每公升含 ${M.CIN} kg 鹽的鹽水以 ${M.FLOW} L/min 流入,攪拌後的混合液以 ${M.FLOW} L/min 排出。設水槽中有 <i>Q</i>(<i>t</i>) kg 的鹽:</p>
      <ul>
        <li>流入:${M.FLOW} L/min × ${M.CIN} kg/L = ${M.RATE_IN} kg/min;</li>
        <li>流出:${M.FLOW} L/min × <i>Q</i>/${M.VOL} kg/L = <i>Q</i>/${M.TAU} kg/min。</li>
      </ul>
      <div class="eq">${tex(String.raw`\frac{dQ}{dt} = ${M.RATE_IN} - \frac{Q}{${M.TAU}}, \qquad Q(0) = 0`)}</div>
      <p>這個方程式既是線性的,也是可分離的,它的解是 ${t(String.raw`Q = ${M.QMAX}\left(1 - e^{-t/${M.TAU}}\right)`)}。經過 ${M.T_CHECK} 分鐘後,水槽裡有 ${f(M.Q_CHECK)} kg;它在 ${t(String.raw`t = ${M.TAU}\ln 2`)} ≈ ${f(M.T_HALF)} 分鐘時達到 ${M.QMAX} kg 上限的一半。</p>
      <p>這個上限不必解方程式就能得到:當流入等於流出時,鹽就不再累積,${t(String.raw`Q/${M.TAU} = ${M.RATE_IN}`)}。那就是流入的濃度 ${M.CIN} kg/L,乘以 ${M.VOL} L。</p>`,
    cam: cam('tank', 29, { az: -6, dx: -2.6 }), lit: 'now', look: {}, scene: 'tank',
    fig: "Q′ = 1 − Q/20",
  },
  {
    kicker: '2.2', title: "平衡點與相線", sub: "f 的正負號告訴你往哪個方向",
    body: `
      <p class="lede">對於 ${t(String.raw`y' = f(y)`)},畫出 <i>f</i> 對 <i>y</i> 的圖。它的零點就是<b>平衡解</b>,也就是滿足 <i>f</i>(<i>y</i>*) = 0 的常數 <i>y</i>*。</p>
      <p>在軸的上方 <i>f</i> &gt; 0,所以 <i>y</i> 增加:軸上的箭頭指向右。在軸的下方 <i>y</i> 減少:箭頭指向左。這條軸連同它的箭頭與平衡點,就是相線。</p>
      <table class="data">
        <tr><th><i>y</i></th><td>&lt; 0</td><td>0 到 2</td><td>2 到 6</td><td>&gt; 6</td></tr>
        <tr><th><i>f</i> 的正負號</th>${[-0.5, 1, 4, 7].map(y => `<td>${M.f(y) > 0 ? '+' : '−'}</td>`).join('')}</tr>
        <tr><th><i>y</i> 的移動</th>${[-0.5, 1, 4, 7].map(y => `<td>${M.f(y) > 0 ? 'up' : 'down'}</td>`).join('')}</tr>
      </table>
      <p>解沿著這條線移動,直到接近某個平衡點,但永遠不會到達或穿過它:唯一性不允許,因為平衡點本身就是一個解。紅點是從 2.05 出發的解,向 6 攀升。在 |<i>f</i>| 最大的地方,它移動得最快。</p>
      <p>因為 <i>f</i> 不含 <i>t</i>,把一個解在時間上平移,會得到另一個解。這就是斜率場的每一欄都相同的原因。</p>`,
    cam: cam('phase', 24), lit: 'phaseNow', look: { tan: 0 }, scene: 'phase',
    fig: "f(y) 與相線",
  },
  {
    kicker: '2.3', title: "穩定性", sub: "平衡點處 f 的斜率",
    body: `
      <p class="lede">如果從平衡點附近出發的解會留在附近並逼近它,這個平衡點就是<b>穩定</b>的;如果它們遠離,就是<b>不穩定</b>的。</p>
      <p>在 <i>y</i>* 附近,用切線取代 <i>f</i>:${t(String.raw`f(y) \approx f'(y^*)(y - y^*)`)}。那麼與平衡點的距離滿足</p>
      <div class="eq">${tex(String.raw`(y - y^*)' \approx f'(y^*)\,(y - y^*) \;\Rightarrow\; y - y^* \approx Ce^{f'(y^*)\,t}`)}</div>
      <p>若 ${t(String.raw`f'(y^*) < 0`)} 它就縮小,若 ${t(String.raw`f'(y^*) > 0`)} 它就增大。這裡 ${t(String.raw`f'(y) = -${M.KA}(3y^2 - 16y + 12)`)}:</p>
      <table class="data">
        <tr><th><i>y</i>*</th>${M.EQ.map(y => `<td>${y}</td>`).join('')}</tr>
        <tr><th><i>f</i>′(<i>y</i>*)</th>${M.EQ.map(y => `<td>${f(M.df(y), 1)}</td>`).join('')}</tr>
        <tr><th></th>${M.STABLE.map(s => `<td>${s ? 'stable' : 'unstable'}</td>`).join('')}</tr>
      </table>
      <p>在 6 附近,間距像 ${t('e^{-1.2t}')} 那樣縮小:每經過 ${f(Math.LN2 / 1.2)} 個時間單位就減為一半。在 2 附近,間距每經過 ${f(Math.LN2 / 0.4)} 就加倍。</p>
      <p>如果 ${t(String.raw`f'(y^*) = 0`)},這個檢驗就沒有結論。對於 ${t(String.raw`y' = (y - 1)^2`)},<i>y</i> 在 1 的兩側都上升:這是<b>半穩定</b>,從下方被吸引,從上方被排斥。</p>`,
    cam: cam('phase', 24, { az: 5 }), lit: 'tangents', look: { tan: 1 }, scene: 'stab',
    fig: "斜率 f′(y*)",
  },
  {
    kicker: '2.4', title: "分岔", sub: "捕撈一個族群",
    body: `
      <p class="lede">一個魚群以邏輯斯蒂方式成長,而漁場每年捕撈 <i>H</i> 條魚:</p>
      <div class="eq">${tex(String.raw`P' = ${M.R_H}\,P\left(1 - \frac{P}{${M.K_H}}\right) - H`)}</div>
      <p>平衡點是 ${t(String.raw`${M.R_H}P(1 - P/${M.K_H}) = H`)} 的解。由二次公式,</p>
      <div class="eq">${tex(String.raw`P^* = 500\left(1 \pm \sqrt{1 - H/${M.HMAX}}\right)`)}</div>
      <p>當 <i>H</i> = ${M.H_ROUND} 時,它們是 ${f(M.EQ_ROUND[0], 0)} 與 ${f(M.EQ_ROUND[1], 0)}。上面那個是穩定的,是漁場的穩定狀態。下面那個是不穩定的:被推到它下方的族群會崩潰。</p>
      <p>隨著 <i>H</i> 增大,這兩個平衡點互相靠近,在 ${t(String.raw`H = rK/4 = ${M.HMAX}`)}(成長率的峰值)時相遇並消失。對於任何更大的捕撈量,在每個 <i>P</i> 處都有 <i>P</i>′ &lt; 0,不論起點多大,族群都會滅絕。</p>
      <p>當參數經過某個值時,平衡點突然改變,稱為<b>分岔</b>;這一種是兩個平衡點合併並消失,稱為鞍結分岔。圖中畫出平衡點對 <i>H</i> 的關係:穩定的分支用實線,不穩定的用虛線。</p>`,
    cam: cam('harvest', 25, { az: -5 }), lit: 'harvestNow', look: {}, scene: 'harvest',
    fig: "平衡點對捕撈量 H 的關係",
  },
  {
    kicker: '2.5', title: "非線性模型", sub: "在二次阻力下落下",
    body: `
      <p class="lede">在跳傘者的速度下,空氣阻力隨速度的平方增大。設質量 <i>m</i> = ${M.MASS} kg,阻力係數 <i>c</i> = ${M.CD} kg/m:</p>
      <div class="eq">${tex(String.raw`\frac{dv}{dt} = g - \frac{c}{m}v^2 = ${M.G} - \frac{v^2}{320}`)}</div>
      <p>它是自治的,它的相線在 <i>v</i> &gt; 0 上有一個平衡點:${t(String.raw`v_T = \sqrt{mg/c} = \sqrt{3136} = ${M.VT}`)} m/s,穩定。</p>
      <p>它也是可分離的。用部分分式法,${t(String.raw`\int \frac{dv}{g - kv^2}`)} 給出</p>
      <div class="eq">${tex(String.raw`v(t) = v_T \tanh\!\left(\frac{g\,t}{v_T}\right) = ${M.VT}\tanh(${+(M.G / M.VT).toFixed(3)}\,t)`)}</div>
      <p>當 <i>t</i> 很小時,tanh <i>x</i> ≈ <i>x</i>,所以 <i>v</i> ≈ <i>gt</i>:一開始是自由落體(虛線)。當 ${t(String.raw`\tanh x = 0.9`)} 時,跳傘者達到終端速度的 90%,時間約為 <i>t</i> ≈ ${f(M.T90)} 秒。</p>`,
    cam: cam('drag', 25, { az: 5 }), lit: 'dragNow', look: {}, scene: 'drag',
    fig: "v′ = g − (c/m)v²",
  },
];

const ff = (x, n = 2) => f(x, n);
export const PLATES = {
  coverField: { text: "斜率只取決於 y,所以每一欄線段都相同。", facts: () => [['f(y)', "−0.05y(y − 2)(y − 6)"]] },
  coverEq: { text: "常數解 y = 0、2、6,斜率在那裡為零。", facts: () => [['equilibria', M.EQ.join(', ')]] },
  coverSols: { text: "六個解。從 2 以下出發的下沉到 0,從 2 以上出發的上升或下降到 6。沒有一個會穿過平衡點。",
    facts: s => { const tc = M.grow(M.clk(s, 'cover'), M.T_END); return [['t', ff(tc, 1)], ...M.Y0S.map((y0, i) => [`from ${f(y0)}`, ff(M.sol(i, tc))])]; } },
  coverLine: { text: "相線:y 軸上以箭頭表示 f 的正負號,實心點表示穩定平衡點,空心點表示不穩定平衡點。",
    facts: () => [['stable', '0, 6'], ['unstable', '2']] },
  tank: { text: `一個充分攪拌的 ${M.VOL} L 水槽。流入與流出相等,所以體積永遠不變。`, facts: () => [['volume', `${M.VOL} L`]] },
  flows: { text: `濃度為 ${M.CIN} kg/L 的鹽水以 ${M.FLOW} L/min 流入;混合液以 ${M.FLOW} L/min 流出,濃度為水槽的濃度 Q/${M.VOL}。`,
    facts: () => [["流入的鹽", `${M.RATE_IN} kg/min`], ["流出的鹽", `Q/${M.TAU} kg/min`]] },
  salt: { text: "水槽中溶解的鹽,向流入液的濃度累積。",
    facts: s => { const Q = M.tank(M.grow(M.clk(s, 'tank'), M.TANK_T)); return [['Q', `${ff(Q)} kg`], ['concentration', `${ff(Q / M.VOL, 3)} kg/L`]]; } },
  amount: { text: `解 Q = ${M.QMAX}(1 − e^(−t/${M.TAU}))。`, facts: () => [[`Q(${M.T_CHECK})`, `${ff(M.Q_CHECK)} kg`], ["上限的一半在", `${ff(M.T_HALF)} min`]] },
  now: { text: "切線的斜率就是方程式給出的變化率:1 − Q/20 kg/min,水槽越滿越小。",
    facts: s => { const t = M.grow(M.clk(s, 'tank'), M.TANK_T), Q = M.tank(t); return [['t', `${ff(t, 1)} min`], ['Q', `${ff(Q)} kg`], ['Q′', `${ff(M.tankRate(Q), 3)} kg/min`]]; } },
  tankLimit: { text: `當 Q/${M.TAU} = ${M.RATE_IN} 時流入等於流出,此時是 ${M.QMAX} kg。`, facts: () => [['limit', `${M.QMAX} kg`]] },
  fGraph: { text: "方程式的右邊 f(y) = −0.05y(y − 2)(y − 6),作為 y 的函數。它的零點就是平衡點。",
    facts: () => [['zeros', '0, 2, 6']] },
  phaseLine: { text: "y 軸上的箭頭:圖在軸上方時向右(y 增加),在軸下方時向左。", facts: () => [["上升於", '(−∞, 0), (2, 6)'], ["下降於", '(0, 2), (6, ∞)']] },
  phaseEq: { text: "實心:穩定(兩側箭頭都指向它)。空心:不穩定(箭頭指離它)。", facts: () => [['0', 'stable'], ['2', 'unstable'], ['6', 'stable']] },
  phaseNow: { text: "從 y = 2.05 出發的解:它在軸上的值,以及它上方的變化率 f(y)。",
    facts: s => { const y = M.sol(M.PHASE_I, M.grow(M.clk(s, 'phase'), M.T_END)); return [['y', ff(y)], ['f(y)', ff(M.f(y), 3)]]; } },
  tangents: { text: "f 在其零點處的切線。向下傾斜表示穩定,向上傾斜表示不穩定。", facts: () => M.EQ.map(y => [`f′(${y})`, ff(M.df(y), 1)]) },
  upper: { text: "上方的平衡點 500(1 + √(1 − H/125)):穩定,族群在那裡穩定下來。", facts: s => { const H = M.harvestH(M.clk(s, 'harvest')), e = M.harvestEq(H); return [['H', ff(H, 0)], ['P*', e.length ? ff(e[1], 0) : 'none']]; } },
  lower: { text: "下方的平衡點 500(1 − √(1 − H/125)):不穩定,是一個門檻。", facts: s => { const H = M.harvestH(M.clk(s, 'harvest')), e = M.harvestEq(H); return [['H', ff(H, 0)], ['P*', e.length ? ff(e[0], 0) : 'none']]; } },
  fold: { text: `在 H = ${M.HMAX} 時兩個平衡點在 P = ${M.K_H / 2} 相遇,超過之後就沒有平衡點了。`, facts: () => [['H', `${M.HMAX}`], ['P', `${M.K_H / 2}`]] },
  harvestNow: { text: "目前捕撈量的相線,畫成鉛直方向:在平衡點之間向上,在外側向下。",
    facts: s => { const H = M.harvestH(M.clk(s, 'harvest')), e = M.harvestEq(H); return [['H', ff(H, 0)], ['equilibria', e.length ? e.map(p => ff(p, 0)).join(', ') : "無平衡點:崩潰"]]; } },
  dragCurve: { text: `v = ${M.VT} tanh(gt/${M.VT}),從靜止出發。`, facts: s => { const t = M.grow(M.clk(s, 'drag'), M.DRAG_T); return [['t', `${ff(t, 1)} s`], ['v', `${ff(M.drag(t), 1)} m/s`]]; } },
  freeFall: { text: "沒有空氣時,v = gt。在最初的一兩秒,跳傘者與它非常接近。", facts: () => [['slope', `${M.G} m/s²`]] },
  dragTerminal: { text: `重量與阻力在 v = √(mg/c) 時平衡。圓點是它的 90%,即 ${ff(0.9 * M.VT, 1)} m/s。`, facts: () => [['terminal', `${M.VT} m/s`], ["90% 在", `${ff(M.T90)} s`]] },
  dragNow: { text: "加速度 9.8 − v²/320,即曲線的斜率。", facts: s => { const v = M.drag(M.grow(M.clk(s, 'drag'), M.DRAG_T)); return [['v', `${ff(v, 1)} m/s`], ['v′', `${ff(M.dragRate(v))} m/s²`]]; } },
};
