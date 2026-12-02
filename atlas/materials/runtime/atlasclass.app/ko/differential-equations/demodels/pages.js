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
    kicker: "2장", title: "자율 방정식과 모형", sub: "양이 안정되는 곳",
    body: `
      <p class="lede">변화율이 양 자신에만 의존할 때, ${t(String.raw`y' = f(y)`)}, 그 방정식을 <b>자율 방정식</b>이라고 합니다. 풀지 않아도 장기적 거동을 읽어 낼 수 있습니다.</p>
      <div class="eq">${tex(String.raw`y' = -${M.KA}\,y\,(y - 2)(y - 6)`)}</div>
      <p><i>f</i>(<i>y</i>) = 0인 곳(<i>y</i> = 0, 2, 6)에서는 변화율이 0이며, 거기서 출발한 해는 그대로 머뭅니다. 그 사이에서는 <i>f</i>의 부호가 <i>y</i>가 오르는지 내리는지를 알려 줍니다. 왼쪽의 화살표 열, 즉 <b>위상선</b>이 이 모든 것을 담고 있습니다. 2보다 아래에서 출발하면 0에서 끝나고, 2보다 위에서 출발하면 6에서 끝납니다.</p>
      <p>이 단원에서는 변화율로 모형을 세우고(2.1), 위상선을 읽고(2.2), 안정성을 살피고(2.3), 매개변수가 바뀔 때 평형점이 사라지는 것을 지켜보고(2.4), 비선형 모형 하나를 정확히 풉니다(2.5).</p>`,
    cam: cam('cover', 24, { az: 18, el: 9, dx: -0.6 }), lit: 'coverSols', look: {}, scene: 'cover',
    fig: "해와 위상선",
  },
  {
    kicker: '2.1', title: "모형 세우기", sub: "들어오는 비율 빼기 나가는 비율",
    body: `
      <p class="lede">많은 모형은 하나의 균형에서 나옵니다. 양이 변하는 비율은 들어오는 비율에서 나가는 비율을 뺀 것과 같습니다.</p>
      <p>탱크에 물 ${M.VOL} L가 들어 있습니다. 리터당 소금 ${M.CIN} kg이 든 소금물이 ${M.FLOW} L/min으로 흘러 들어오고, 저어서 섞인 혼합물이 ${M.FLOW} L/min으로 빠져나갑니다. 탱크 속 소금이 <i>Q</i>(<i>t</i>) kg일 때:</p>
      <ul>
        <li>들어옴: ${M.FLOW} L/min × ${M.CIN} kg/L = ${M.RATE_IN} kg/min</li>
        <li>나감: ${M.FLOW} L/min × <i>Q</i>/${M.VOL} kg/L = <i>Q</i>/${M.TAU} kg/min</li>
      </ul>
      <div class="eq">${tex(String.raw`\frac{dQ}{dt} = ${M.RATE_IN} - \frac{Q}{${M.TAU}}, \qquad Q(0) = 0`)}</div>
      <p>이 방정식은 선형이면서 변수분리형이고, 해는 ${t(String.raw`Q = ${M.QMAX}\left(1 - e^{-t/${M.TAU}}\right)`)}입니다. ${M.T_CHECK} min 후 탱크에는 ${f(M.Q_CHECK)} kg이 있고, 한계값 ${M.QMAX} kg의 절반에 이르는 때는 ${t(String.raw`t = ${M.TAU}\ln 2`)} ≈ ${f(M.T_HALF)} min입니다.</p>
      <p>한계값은 풀지 않아도 알 수 있습니다. 들어오는 양과 나가는 양이 같아지면 소금은 더 이상 쌓이지 않습니다. ${t(String.raw`Q/${M.TAU} = ${M.RATE_IN}`)}. 이는 흘러 들어오는 농도 ${M.CIN} kg/L에 ${M.VOL} L를 곱한 값입니다.</p>`,
    cam: cam('tank', 29, { az: -6, dx: -2.6 }), lit: 'now', look: {}, scene: 'tank',
    fig: "Q′ = 1 − Q/20",
  },
  {
    kicker: '2.2', title: "평형점과 위상선", sub: "f의 부호가 방향을 알려 준다",
    body: `
      <p class="lede">${t(String.raw`y' = f(y)`)}에서 <i>f</i>를 <i>y</i>에 대해 그려 봅니다. 그 영점이 <b>평형해</b>이며, <i>f</i>(<i>y</i>*) = 0인 상수 <i>y</i>*입니다.</p>
      <p>축 위에서는 <i>f</i> &gt; 0이므로 <i>y</i>가 증가합니다. 축 위의 화살표는 오른쪽을 가리킵니다. 축 아래에서는 <i>y</i>가 감소하며 화살표는 왼쪽을 가리킵니다. 화살표와 평형점이 표시된 이 축이 위상선입니다.</p>
      <table class="data">
        <tr><th><i>y</i></th><td>&lt; 0</td><td>0 ~ 2</td><td>2 ~ 6</td><td>&gt; 6</td></tr>
        <tr><th><i>f</i>의 부호</th>${[-0.5, 1, 4, 7].map(y => `<td>${M.f(y) > 0 ? '+' : '−'}</td>`).join('')}</tr>
        <tr><th><i>y</i>의 움직임</th>${[-0.5, 1, 4, 7].map(y => `<td>${M.f(y) > 0 ? 'up' : 'down'}</td>`).join('')}</tr>
      </table>
      <p>해는 직선을 따라 움직이다가 평형점에 가까워지지만, 평형점에 닿거나 넘어서지는 않습니다. 평형점 자체가 하나의 해이므로 유일성이 이를 막습니다. 붉은 점은 2.05에서 출발해 6을 향해 올라가는 해입니다. |<i>f</i>|가 가장 큰 곳에서 가장 빠르게 움직입니다.</p>
      <p><i>f</i>에 <i>t</i>가 들어 있지 않으므로 해를 시간 방향으로 평행이동하면 또 다른 해가 됩니다. 그래서 방향장의 모든 열이 똑같습니다.</p>`,
    cam: cam('phase', 24), lit: 'phaseNow', look: { tan: 0 }, scene: 'phase',
    fig: "f(y)와 위상선",
  },
  {
    kicker: '2.3', title: "안정성", sub: "평형점에서 f의 기울기",
    body: `
      <p class="lede">평형점 근처에서 출발한 해가 그 근처에 머물며 다가가면 평형점은 <b>안정</b>이고, 멀어지면 <b>불안정</b>입니다.</p>
      <p><i>y</i>* 근처에서 <i>f</i>를 접선으로 바꿉니다. ${t(String.raw`f(y) \approx f'(y^*)(y - y^*)`)}. 그러면 평형점에서의 거리는 다음을 따릅니다.</p>
      <div class="eq">${tex(String.raw`(y - y^*)' \approx f'(y^*)\,(y - y^*) \;\Rightarrow\; y - y^* \approx Ce^{f'(y^*)\,t}`)}</div>
      <p>${t(String.raw`f'(y^*) < 0`)}이면 줄어들고 ${t(String.raw`f'(y^*) > 0`)}이면 커집니다. 여기서는 ${t(String.raw`f'(y) = -${M.KA}(3y^2 - 16y + 12)`)}입니다.</p>
      <table class="data">
        <tr><th><i>y</i>*</th>${M.EQ.map(y => `<td>${y}</td>`).join('')}</tr>
        <tr><th><i>f</i>′(<i>y</i>*)</th>${M.EQ.map(y => `<td>${f(M.df(y), 1)}</td>`).join('')}</tr>
        <tr><th></th>${M.STABLE.map(s => `<td>${s ? 'stable' : 'unstable'}</td>`).join('')}</tr>
      </table>
      <p>6 근처에서는 간격이 ${t('e^{-1.2t}')}처럼 줄어들어, ${f(Math.LN2 / 1.2)} 시간 단위마다 절반이 됩니다. 2 근처에서는 간격이 ${f(Math.LN2 / 0.4)}마다 두 배가 됩니다.</p>
      <p>${t(String.raw`f'(y^*) = 0`)}이면 이 판정법은 아무것도 알려 주지 못합니다. ${t(String.raw`y' = (y - 1)^2`)}에서는 <i>y</i>가 1의 양쪽에서 모두 올라갑니다. 이것이 <b>반안정</b>이며, 아래에서는 끌어당기고 위에서는 밀어냅니다.</p>`,
    cam: cam('phase', 24, { az: 5 }), lit: 'tangents', look: { tan: 1 }, scene: 'stab',
    fig: "기울기 f′(y*)",
  },
  {
    kicker: '2.4', title: "분기", sub: "개체군 수확하기",
    body: `
      <p class="lede">물고기 개체군이 로지스틱 증가를 하고, 어장이 해마다 <i>H</i>마리를 잡습니다.</p>
      <div class="eq">${tex(String.raw`P' = ${M.R_H}\,P\left(1 - \frac{P}{${M.K_H}}\right) - H`)}</div>
      <p>평형점은 ${t(String.raw`${M.R_H}P(1 - P/${M.K_H}) = H`)}의 해입니다. 근의 공식으로</p>
      <div class="eq">${tex(String.raw`P^* = 500\left(1 \pm \sqrt{1 - H/${M.HMAX}}\right)`)}</div>
      <p><i>H</i> = ${M.H_ROUND}이면 평형점은 ${f(M.EQ_ROUND[0], 0)}와 ${f(M.EQ_ROUND[1], 0)}입니다. 위쪽은 안정이고 어장의 정상 상태입니다. 아래쪽은 불안정하여, 그 아래로 밀린 개체군은 붕괴합니다.</p>
      <p><i>H</i>가 커지면 두 평형점은 서로 가까워지고, 증가율의 최댓값인 ${t(String.raw`H = rK/4 = ${M.HMAX}`)}에서 만나 사라집니다. 그보다 많이 수확하면 모든 <i>P</i>에서 <i>P</i>′ &lt; 0이 되어, 처음에 아무리 커도 개체군은 사라집니다.</p>
      <p>매개변수가 어떤 값을 지날 때 평형점이 갑자기 달라지는 것을 <b>분기</b>라고 합니다. 두 평형점이 합쳐져 사라지는 이런 종류를 안장-마디 분기라고 합니다. 그림은 <i>H</i>에 대한 평형점을 그리며, 안정한 가지는 실선, 불안정한 가지는 점선입니다.</p>`,
    cam: cam('harvest', 25, { az: -5 }), lit: 'harvestNow', look: {}, scene: 'harvest',
    fig: "수확량 H에 대한 평형점",
  },
  {
    kicker: '2.5', title: "비선형 모형", sub: "2차 저항을 받으며 떨어지기",
    body: `
      <p class="lede">스카이다이버의 속력에서는 공기 저항이 속력의 제곱에 따라 커집니다. 질량 <i>m</i> = ${M.MASS} kg, 저항 계수 <i>c</i> = ${M.CD} kg/m일 때:</p>
      <div class="eq">${tex(String.raw`\frac{dv}{dt} = g - \frac{c}{m}v^2 = ${M.G} - \frac{v^2}{320}`)}</div>
      <p>이 방정식은 자율 방정식이며, 위상선에는 <i>v</i> &gt; 0에서 평형점이 하나 있습니다. ${t(String.raw`v_T = \sqrt{mg/c} = \sqrt{3136} = ${M.VT}`)} m/s이고 안정합니다.</p>
      <p>변수분리형이기도 합니다. 부분분수로 ${t(String.raw`\int \frac{dv}{g - kv^2}`)}를 풀면</p>
      <div class="eq">${tex(String.raw`v(t) = v_T \tanh\!\left(\frac{g\,t}{v_T}\right) = ${M.VT}\tanh(${+(M.G / M.VT).toFixed(3)}\,t)`)}</div>
      <p><i>t</i>가 작을 때 tanh <i>x</i> ≈ <i>x</i>이므로 <i>v</i> ≈ <i>gt</i>입니다. 처음에는 자유 낙하입니다(점선). 스카이다이버는 ${t(String.raw`\tanh x = 0.9`)}일 때, 즉 <i>t</i> ≈ ${f(M.T90)} s에서 종단 속력의 90%에 이릅니다.</p>`,
    cam: cam('drag', 25, { az: 5 }), lit: 'dragNow', look: {}, scene: 'drag',
    fig: "v′ = g − (c/m)v²",
  },
];

const ff = (x, n = 2) => f(x, n);
export const PLATES = {
  coverField: { text: "기울기는 y에만 의존하므로 선분의 모든 열이 똑같습니다.", facts: () => [['f(y)', "−0.05y(y − 2)(y − 6)"]] },
  coverEq: { text: "기울기가 0인 상수 해 y = 0, 2, 6입니다.", facts: () => [['equilibria', M.EQ.join(', ')]] },
  coverSols: { text: "여섯 개의 해입니다. 2보다 아래에서 출발하면 0으로 가라앉고, 위에서 출발하면 6으로 오르거나 내립니다. 어느 것도 평형점을 넘지 않습니다.",
    facts: s => { const tc = M.grow(M.clk(s, 'cover'), M.T_END); return [['t', ff(tc, 1)], ...M.Y0S.map((y0, i) => [`from ${f(y0)}`, ff(M.sol(i, tc))])]; } },
  coverLine: { text: "위상선: f의 부호를 나타내는 화살표가 있는 y축이며, 채운 점은 안정 평형점, 빈 점은 불안정 평형점입니다.",
    facts: () => [['stable', '0, 6'], ['unstable', '2']] },
  tank: { text: `잘 저어 섞은 ${M.VOL} L의 탱크입니다. 들어오는 양과 나가는 양이 같으므로 부피는 변하지 않습니다.`, facts: () => [['volume', `${M.VOL} L`]] },
  flows: { text: `${M.CIN} kg/L의 소금물이 ${M.FLOW} L/min으로 들어오고, 혼합물은 탱크의 농도 Q/${M.VOL}로 ${M.FLOW} L/min으로 나갑니다.`,
    facts: () => [["들어오는 소금", `${M.RATE_IN} kg/min`], ["나가는 소금", `Q/${M.TAU} kg/min`]] },
  salt: { text: "탱크에 녹아 있는 소금이 들어오는 물의 농도를 향해 쌓입니다.",
    facts: s => { const Q = M.tank(M.grow(M.clk(s, 'tank'), M.TANK_T)); return [['Q', `${ff(Q)} kg`], ['concentration', `${ff(Q / M.VOL, 3)} kg/L`]]; } },
  amount: { text: `해 Q = ${M.QMAX}(1 − e^(−t/${M.TAU}))입니다.`, facts: () => [[`Q(${M.T_CHECK})`, `${ff(M.Q_CHECK)} kg`], ["한계값의 절반이 되는 때", `${ff(M.T_HALF)} min`]] },
  now: { text: "접선의 기울기는 방정식이 주는 변화율 1 − Q/20 kg/min이며, 탱크가 차오를수록 작아집니다.",
    facts: s => { const t = M.grow(M.clk(s, 'tank'), M.TANK_T), Q = M.tank(t); return [['t', `${ff(t, 1)} min`], ['Q', `${ff(Q)} kg`], ['Q′', `${ff(M.tankRate(Q), 3)} kg/min`]]; } },
  tankLimit: { text: `Q/${M.TAU} = ${M.RATE_IN}일 때, 즉 ${M.QMAX} kg에서 들어오는 양과 나가는 양이 같습니다.`, facts: () => [['limit', `${M.QMAX} kg`]] },
  fGraph: { text: "방정식의 우변 f(y) = −0.05y(y − 2)(y − 6)을 y의 함수로 나타낸 것입니다. 그 영점이 평형점입니다.",
    facts: () => [['zeros', '0, 2, 6']] },
  phaseLine: { text: "y축 위의 화살표: 그래프가 축 위에 있으면 오른쪽(y 증가), 아래에 있으면 왼쪽입니다.", facts: () => [["증가하는 구간", '(−∞, 0), (2, 6)'], ["감소하는 구간", '(0, 2), (6, ∞)']] },
  phaseEq: { text: "채움: 안정(양쪽에서 화살표가 들어옴). 빔: 불안정(화살표가 멀어짐).", facts: () => [['0', 'stable'], ['2', 'unstable'], ['6', 'stable']] },
  phaseNow: { text: "y = 2.05에서 출발하는 해: 축 위의 값과 그 위의 변화율 f(y)입니다.",
    facts: s => { const y = M.sol(M.PHASE_I, M.grow(M.clk(s, 'phase'), M.T_END)); return [['y', ff(y)], ['f(y)', ff(M.f(y), 3)]]; } },
  tangents: { text: "영점에서 f의 접선입니다. 내리막이면 안정, 오르막이면 불안정입니다.", facts: () => M.EQ.map(y => [`f′(${y})`, ff(M.df(y), 1)]) },
  upper: { text: "위쪽 평형점 500(1 + √(1 − H/125)): 안정이며 개체군이 머무는 곳입니다.", facts: s => { const H = M.harvestH(M.clk(s, 'harvest')), e = M.harvestEq(H); return [['H', ff(H, 0)], ['P*', e.length ? ff(e[1], 0) : 'none']]; } },
  lower: { text: "아래쪽 평형점 500(1 − √(1 − H/125)): 불안정이며 문턱입니다.", facts: s => { const H = M.harvestH(M.clk(s, 'harvest')), e = M.harvestEq(H); return [['H', ff(H, 0)], ['P*', e.length ? ff(e[0], 0) : 'none']]; } },
  fold: { text: `H = ${M.HMAX}에서 두 평형점이 P = ${M.K_H / 2}에서 만나고, 그 이후에는 평형점이 없습니다.`, facts: () => [['H', `${M.HMAX}`], ['P', `${M.K_H / 2}`]] },
  harvestNow: { text: "현재 수확량에서의 위상선을 세로로 그린 것: 평형점 사이에서는 위로, 바깥에서는 아래로 향합니다.",
    facts: s => { const H = M.harvestH(M.clk(s, 'harvest')), e = M.harvestEq(H); return [['H', ff(H, 0)], ['equilibria', e.length ? e.map(p => ff(p, 0)).join(', ') : "없음: 붕괴"]]; } },
  dragCurve: { text: `정지 상태에서 출발한 v = ${M.VT} tanh(gt/${M.VT})입니다.`, facts: s => { const t = M.grow(M.clk(s, 'drag'), M.DRAG_T); return [['t', `${ff(t, 1)} s`], ['v', `${ff(M.drag(t), 1)} m/s`]]; } },
  freeFall: { text: "공기가 없으면 v = gt입니다. 처음 1~2초 동안 스카이다이버는 이를 가깝게 따릅니다.", facts: () => [['slope', `${M.G} m/s²`]] },
  dragTerminal: { text: `무게와 저항은 v = √(mg/c)에서 균형을 이룹니다. 점은 그 90%인 ${ff(0.9 * M.VT, 1)} m/s입니다.`, facts: () => [['terminal', `${M.VT} m/s`], ["90%가 되는 때", `${ff(M.T90)} s`]] },
  dragNow: { text: "가속도 9.8 − v²/320은 곡선의 기울기입니다.", facts: s => { const v = M.drag(M.grow(M.clk(s, 'drag'), M.DRAG_T)); return [['v', `${ff(v, 1)} m/s`], ['v′', `${ff(M.dragRate(v))} m/s²`]]; } },
};
