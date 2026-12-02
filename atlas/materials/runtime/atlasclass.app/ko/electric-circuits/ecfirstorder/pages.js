// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const { CAP, IND, RC, RL, ST, SQ } = M;
const [PA, PB] = M.PAIR;

export const PAGES = [
  {
    kicker: "6단원", title: "일차 회로", sub: "축전기, 인덕터, 지수 함수",
    body: `
      <p class="lede">저항은 즉시 반응합니다. 전압을 바꾸면 전류가 곧바로 바뀝니다. 축전기와 인덕터는 그렇지 않습니다. 축전기는 에너지를 전기장에, 인덕터는 자기장에 저장하는데, 저장된 에너지는 시간이 전혀 걸리지 않고는 바뀔 수 없습니다. 그래서 스위치를 넣으면 이 소자가 든 회로는 안정되기까지 시간이 걸리고, 안정되는 모습은 언제나 같은 곡선, 곧 지수 함수입니다.</p>
<p>그림에서는 스위치를 닫아 ${ST.Vs} V를 ${ST.R / 1e3} kΩ을 통해, ${ST.V0} V가 충전된 ${ST.C * 1e6} µF 축전기에 연결합니다. 축전기 전압은 ${ST.Vs} V를 향해 오르는데, 처음엔 빠르고 점점 느려지며, ${g(3 * M.TAU_ST)} ms 뒤에는 최종값의 5% 이내에 들어옵니다.</p>
<p>축전기나 인덕터가 하나뿐인 회로(합칠 수 있는 것은 합친 뒤)는 일차 미분방정식으로 기술되며, 이것이 <b>일차 회로</b>입니다. 이 단원에서 다루는 내용은 다음과 같습니다.</p>
<ul class="rules">
<li><b>축전기</b>와 <b>인덕터</b>, 그리고 직렬 및 병렬 연결</li>
<li>RC 회로와 RL 회로의 <b>자연 응답</b>과 <b>시상수</b></li>
<li><b>계단 응답</b>과, 어떤 일차 회로든 푸는 지름길</li>
<li><b>구형파</b>를 받는 축전기</li>
</ul>`,
    cam: cam('open', 25, { az: -6, el: 4, dx: -0.2 }), lit: 'opCurve', look: {}, scene: 'open',
    fig: "저항을 통해 충전되는 축전기",
  },
  {
    kicker: '6.1', title: "축전기", sub: "i = C dv/dt",
    body: `
      <p class="lede">축전기는 절연체로 떨어진 두 도체입니다. 양단에 전압 <i>v</i>를 걸면 한 극판에 전하 +<i>q</i>, 다른 극판에 −<i>q</i>가 비례하여 쌓입니다. <i>q</i> = <i>Cv</i>. 상수 <i>C</i>는 <b>전기 용량</b>이며 단위는 패럿(F)이고, 실용적인 값은 피코패럿에서 밀리패럿까지입니다.</p>
<p>전류는 전하가 도착하는 비율이므로 <i>q</i> = <i>Cv</i>를 미분하면 다음과 같습니다.</p>
<div class="eq">${tex(String.raw`i = C\,\frac{dv}{dt}`)}</div>
<p>그림에서는 전원이 ${CAP.C * 1e6} µF에 0에서 ${CAP.Vp} V까지 ${CAP.T / 2} ms 동안 올라갔다 내려오는 전압을 가합니다. 올라가는 동안 <i>dv</i>/<i>dt</i> = ${CAP.Vp} V / ${CAP.T / 2} ms = ${g(CAP.Vp / (CAP.T / 2 / 1000))} V/s이므로 <i>i</i> = ${tex.inline(String.raw`10^{-6}`)} × ${g(CAP.Vp / (CAP.T / 2 / 1000))} = ${g(M.CAP_I)} mA이고, 내려오는 동안에는 −${g(M.CAP_I)} mA입니다. 전류는 전압 자체가 아니라 전압이 <i>얼마나 빨리 변하는지</i>에 달려 있습니다.</p>
<p>세 가지 결론이 나옵니다.</p>
<ul class="rules">
<li>일정한 전압은 전류가 없다는 뜻입니다. <b>정상 상태 직류에서 축전기는 개방 회로입니다</b>.</li>
<li>전압이 갑자기 뛰려면 무한대의 전류가 필요하므로 <b>축전기의 전압은 순간적으로 변할 수 없습니다</b>.</li>
<li>저장된 에너지는 ${tex.inline(String.raw`w = \tfrac12 Cv^2`)}입니다. ${CAP.Vp} V에서 ${g(M.CAP_W)} µJ입니다. 이상적인 축전기는 에너지를 저장했다가 돌려주며, 소비하는 일은 없습니다.</li>
</ul>`,
    cam: cam('capacitor', 25, { az: 6, dx: -0.2 }), lit: 'caWaves', look: {}, scene: 'capacitor',
    fig: "램프 전압을 받는 축전기",
  },
  {
    kicker: '6.2', title: "인덕터", sub: "v = L di/dt",
    body: `
      <p class="lede">인덕터는 도선을 감은 코일입니다. 전류가 흐르면 자기장이 생기고, 변하는 자기장은 코일 양단에 그 변화를 거스르는 전압을 유도합니다(패러데이 법칙).</p>
<div class="eq">${tex(String.raw`v = L\,\frac{di}{dt}`)}</div>
<p>상수 <i>L</i>은 <b>인덕턴스</b>이며 단위는 헨리(H)이고, 실용적인 값은 나노헨리에서 헨리까지입니다. 인덕터의 모든 것은 전압과 전류를 맞바꾼 축전기의 거울상입니다.</p>
<p>그림에서는 전원이 ${IND.L * 1e3} mH에 0에서 ${IND.Ip} A까지 ${IND.T / 2} ms 동안 올라갔다 내려오는 전류를 흘립니다. 올라가는 동안 <i>v</i> = ${IND.L} H × (${IND.Ip} A / ${IND.T / 2} ms) = ${g(M.IND_V)} V이고, 내려오는 동안에는 −${g(M.IND_V)} V입니다.</p>
<ul class="rules">
<li>일정한 전류는 전압이 없다는 뜻입니다. <b>정상 상태 직류에서 인덕터는 단락 회로입니다</b>.</li>
<li><b>인덕터의 전류는 순간적으로 변할 수 없습니다.</b> 변하려면 무한대의 전압이 필요하기 때문입니다. 인덕터가 든 회로를 갑자기 끊으면 어딘가에서 불꽃이 튈 때까지 전압이 치솟습니다. 자동차 점화 코일의 불꽃, 그리고 릴레이 코일에 다이오드를 달아 두는 이유가 이것입니다.</li>
<li>저장된 에너지는 ${tex.inline(String.raw`w = \tfrac12 Li^2`)}입니다. ${IND.Ip} A에서 ${g(M.IND_W)} mJ입니다.</li>
</ul>
${rows(['', 'capacitor', 'inductor'], [['law', "<i>i</i> = <i>C</i> d<i>v</i>/d<i>t</i>", "<i>v</i> = <i>L</i> d<i>i</i>/d<i>t</i>"], ['energy', "½<i>Cv</i>²", "½<i>Li</i>²"], ["정상 상태 직류에서", "개방 회로", "단락 회로"], ["갑자기 변할 수 없음", 'voltage', 'current']])}`,
    cam: cam('inductor', 25, { az: -6, dx: -0.2 }), lit: 'inWaves', look: {}, scene: 'inductor',
    fig: "램프 전류를 받는 인덕터",
  },
  {
    kicker: '6.3', title: "직렬과 병렬", sub: "축전기에서는 규칙이 뒤집힙니다",
    body: `
      <p class="lede"><b>병렬</b>로 연결된 축전기는 같은 전압을 공유하므로 전하가 더해집니다. <i>q</i> = (<i>C</i><sub>1</sub> + <i>C</i><sub>2</sub>)<i>v</i>. 병렬 전기 용량은 직렬 저항처럼 더해집니다.</p>
<div class="eq">${tex(String.raw`C_{eq} = C_1 + C_2 = ${PA} + ${PB} = ${M.SUMP}\ \mu\text{F}`)}</div>
<p><b>직렬</b>로 연결된 축전기에는 같은 전류가 흐르므로 같은 전하가 쌓이고 전압이 더해집니다. <i>v</i> = <i>q</i>/<i>C</i><sub>1</sub> + <i>q</i>/<i>C</i><sub>2</sub>. 병렬 저항처럼 역수가 더해집니다.</p>
<div class="eq">${tex(String.raw`\frac{1}{C_{eq}} = \frac{1}{C_1} + \frac{1}{C_2}, \qquad C_{eq} = \frac{${PA}\times${PB}}{${PA}+${PB}} = ${g(M.RECIP)}\ \mu\text{F}`)}</div>
<p>축전기 두 개를 직렬로 연결하면 언제나 둘 중 작은 쪽보다 작아집니다. 인덕터는 저항처럼 결합합니다. <i>v</i> = <i>Ri</i>가 <i>R</i>에 비례하듯이 <i>v</i> = <i>L</i> d<i>i</i>/d<i>t</i>도 <i>L</i>에 비례하기 때문입니다.</p>
${rows(['', 'series', 'parallel'], [["저항, 인덕터", 'add', "역수가 더해짐"], ['capacitors', "역수가 더해짐", 'add'], [`${PA}과 ${PB} µF`, `${g(M.RECIP)} µF`, `${M.SUMP} µF`], [`${PA}과 ${PB} mH`, `${M.SUMP} mH`, `${g(M.RECIP)} mH`]])}
<p>모든 축전기(또는 인덕터)를 하나로 합치고 나면, 저항과 전원과 그 소자 하나로 이루어진 회로는 일차 회로입니다.</p>`,
    cam: cam('combine', 21, { az: 4 }), lit: 'coSeries', look: {}, scene: 'combine',
    fig: "병렬과 직렬로 연결한 축전기",
  },
  {
    kicker: '6.4', title: "RC 자연 응답", sub: "v = V₀e^(−t/τ)",
    body: `
      <p class="lede">${RC.V0} V로 충전된 축전기를 <i>t</i> = 0에 저항에 연결합니다. 전원이 없으므로 회로는 저장된 에너지로 움직이며, 그 움직임이 <b>자연 응답</b>입니다.</p>
<p>윗 노드에서 KCL: 축전기의 전류와 저항의 전류를 더하면 영입니다.</p>
<div class="eq">${tex(String.raw`C\frac{dv}{dt} + \frac{v}{R} = 0 \quad\Rightarrow\quad v(t) = V_0\,e^{-t/\tau}, \qquad \tau = RC`)}</div>
<p>여기서 <b>시상수</b>는 τ = ${RC.R / 1e3} kΩ × ${RC.C * 1e6} µF = ${g(M.TAU_RC)} ms입니다. 뜻은 분명합니다. τ가 지날 때마다 전압에 1/<i>e</i> ≈ 0.368이 곱해집니다. 처음 기울기가 계속된다면 정확히 τ 뒤에 영에 이를 것입니다(파랑).</p>
${rows(["<i>t</i>", 'τ', '2τ', '3τ', '4τ', '5τ'], [["<i>v</i>/<i>V</i><sub>0</sub>", ...M.FRACS.map(x => g(x, 4))], ["<i>v</i> (V)", ...M.FRACS.map(x => g(RC.V0 * x, 2))]])}
<p>지수 함수는 영에 이르지 않지만, 5τ(${g(M.T4)} ms)가 지나면 처음 값의 1% 아래가 되어 공학자들은 과도 현상이 끝났다고 봅니다.</p>
<p>전류는 <i>v</i>/<i>R</i>입니다. 처음에는 ${g(M.iRC(0))} mA이고 같은 τ로 줄어듭니다. 축전기에 저장돼 있던 ${g(M.W_RC)} mJ(½<i>CV</i><sub>0</sub>²) 전부가 저항에서 열이 됩니다. <i>R</i>이나 <i>C</i>가 클수록 천천히 줄어듭니다.</p>`,
    cam: cam('rcnat', 25, { az: 6, dx: -0.2 }), lit: 'rnTau', look: {}, scene: 'rcnat',
    fig: "저항을 통해 방전되는 축전기",
  },
  {
    kicker: '6.5', title: "RL 자연 응답", sub: "i = I₀e^(−t/τ), τ = L/R",
    body: `
      <p class="lede">${RL.I0} A가 흐르는 인덕터를 <i>t</i> = 0에 ${RL.R} Ω 저항으로 전류를 흘리도록 둡니다. 전류는 갑자기 변할 수 없으므로 ${RL.I0} A에서 시작해 점점 줄어듭니다.</p>
<p>루프를 따라 KVL: 인덕터의 전압과 저항의 전압을 더하면 영입니다.</p>
<div class="eq">${tex(String.raw`L\frac{di}{dt} + Ri = 0 \quad\Rightarrow\quad i(t) = I_0\,e^{-t/\tau}, \qquad \tau = \frac{L}{R}`)}</div>
<p>여기서 τ = ${RL.L * 1e3} mH / ${RL.R} Ω = ${g(M.TAU_RL)} ms입니다. RC와 다른 점에 주목하세요. 저항이 <b>클수록</b> RL의 감소는 <b>빨라집니다</b>. 같은 전류에서 인덕터의 에너지를 더 빨리 빼내기 때문입니다.</p>
<p>저항의 전압 <i>Ri</i>는 ${g(RL.R * RL.I0)} V에서 시작합니다. 인덕터의 전압은 그 부호를 바꾼 값입니다. 인덕터는 자기장이 붕괴하는 동안 전류를 계속 밀어내는 전원처럼 동작합니다. 저장된 ${g(M.W_RL)} mJ(½<i>LI</i><sub>0</sub>²)은 모두 저항에서 소비됩니다.</p>
<p>일차 회로의 모든 자연 응답은 같은 꼴인 ${tex.inline(String.raw`x(t) = x(0)\,e^{-t/\tau}`)}이며, τ = <i>RC</i> 또는 <i>L</i>/<i>R</i>입니다. 여기서 <i>R</i>은 축전기나 인덕터가 보는 테브난 저항입니다.</p>`,
    cam: cam('rlnat', 25, { az: -6, dx: -0.2 }), lit: 'lnCurve', look: {}, scene: 'rlnat',
    fig: "저항을 통해 줄어드는 인덕터 전류",
  },
  {
    kicker: '6.6', title: "계단 응답", sub: "시작값, 최종값, τ",
    body: `
      <p class="lede"><i>t</i> = 0에 스위치가 ${ST.Vs} V 전원을 ${ST.R / 1e3} kΩ을 통해, 이미 ${ST.V0} V가 충전된 ${ST.C * 1e6} µF 축전기에 연결합니다. 직류 전원을 갑자기 가하는 것을 <b>계단</b>이라 하고, 그 결과가 <b>계단 응답</b>입니다.</p>
<p>직류 전원이 있는 모든 일차 회로는 해가 같은 꼴입니다. 세 가지 값을 구합니다.</p>
<ol class="rules">
<li><b>시작값</b> <i>v</i>(0). 축전기 전압은 갑자기 변할 수 없으므로 <i>v</i>(0) = ${ST.V0} V.</li>
<li><b>최종값</b> <i>v</i>(∞). 한참 뒤에는 축전기가 개방 회로이므로 전류가 흐르지 않고 <i>v</i>(∞) = ${ST.Vs} V.</li>
<li><b>시상수</b>. 전원을 끈 상태에서 τ = <i>RC</i> = ${g(M.TAU_ST)} ms.</li>
</ol>
<div class="eq">${tex(String.raw`v(t) = v(\infty) + \big[v(0) - v(\infty)\big]\,e^{-t/\tau} = ${ST.Vs} - ${ST.Vs - ST.V0}\,e^{-t/${g(M.TAU_ST)}\,\text{ms}}\ \text{V}`)}</div>
<p>응답은 시작값에서 최종값으로 가며, τ마다 차이의 63.2%를 메웁니다. 전류는 (${ST.Vs} − <i>v</i>)/<i>R</i>이며, 처음에는 ${g(M.iST(0))} mA이고 영으로 줄어듭니다.</p>
<p><i>v</i>가 6 V가 되는 때는 언제일까요? ${ST.Vs} − ${ST.Vs - ST.V0}e<sup>−<i>t</i>/τ</sup> = 6을 풀면 e<sup>−<i>t</i>/τ</sup> = ½이므로 <i>t</i> = τ ln 2 = ${g(M.T_HALF, 1)} ms입니다.</p>
<p>같은 방법이 인덕터 전류(시작값은 갑자기 변할 수 없고 최종값에서는 단락 회로)와, 회로의 모든 전압과 전류에도 통합니다. 모두 같은 τ를 공유하기 때문입니다.</p>`,
    cam: cam('step', 25, { az: 6, dx: -0.2 }), lit: 'stCurve', look: {}, scene: 'step',
    fig: "RC 회로의 계단 응답",
  },
  {
    kicker: '6.7', title: "RC에 넣은 구형파", sub: "계단에 이은 계단",
    body: `
      <p class="lede">구형파는 계단이 이어진 것입니다. 한동안 ${SQ.V} V, 그다음 0 V, 다시 ${SQ.V} V. 이를 RC 회로에 넣으면 각 반주기가 계단 응답이 되며, 앞 반주기가 끝난 값에서 시작합니다.</p>
<p>여기서 각 반주기는 ${SQ.half}τ 동안 지속됩니다. 이는 끝까지 가기에는 짧아서(2τ 뒤에는 차이의 ${g((1 - Math.exp(-2)) * 100, 1)}%만 메워집니다) 축전기는 0 V나 ${SQ.V} V에 이르지 못합니다. 처음 몇 주기가 지나면 낮은 값 <i>V<sub>L</sub></i>과 높은 값 <i>V<sub>H</sub></i> 사이를 오가는 정상 진동에 자리 잡습니다. 각 반주기는 한쪽이 다른 쪽으로 이어지게 해야 합니다.</p>
<div class="eq">${tex(String.raw`V_H = ${SQ.V} + (V_L - ${SQ.V})\,e^{-2}, \qquad V_L = V_H\,e^{-2}`)}</div>
<div class="eq">${tex(String.raw`V_H = \frac{${SQ.V}}{1 + e^{-2}} = ${f(M.SQ_HI)}\ \text{V}, \qquad V_L = ${f(M.SQ_LO)}\ \text{V}`)}</div>
<p>반주기를 τ와 비교하면 파형의 모양을 알 수 있습니다.</p>
<ul class="rules">
<li><b>반주기가 τ보다 훨씬 길 때:</b> 축전기가 각 준위에 이릅니다. 출력은 모서리가 둥근 구형파입니다.</li>
<li><b>반주기가 τ보다 훨씬 짧을 때:</b> 입력이 뒤집히기 전에 축전기가 거의 움직이지 못합니다. 출력은 입력의 평균 ${SQ.V / 2} V 둘레의 작은 삼각파입니다. 회로가 입력을 매끄럽게 만든 것이며, 9장에서 다루는 <b>저역 통과 필터</b>입니다.</li>
</ul>
<p>시상수와 입력의 타이밍을 견주는 같은 아이디어가 채터링 방지 스위치, 카메라 플래시의 충전, 회로 기판 위 모든 디지털 신호의 가장자리를 좌우합니다.</p>`,
    cam: cam('square', 25, { az: -6, dx: -0.2 }), lit: 'sqOut', look: {}, scene: 'square',
    fig: "구형파를 받는 RC 회로",
  },
];

const r = (x, n = 2) => f(x, n);
const tRC = c => M.cursor(c, 50), tRL = c => M.cursor(c, 25), tST = c => M.cursor(c, 500);
export const PLATES = {
  opCircuit: { text: "전원, 스위치, 저항, 축전기가 한 루프에 있습니다.", facts: () => [['τ', `${g(M.TAU_ST)} ms`]] },
  opCurve: { text: "스위치를 닫은 뒤 축전기 전압: 전원 전압에 지수적으로 다가갑니다.", facts: s => { const t = tST(s.c); return [['t', `${r(t, 0)} ms`], ['v_C', `${r(M.vST(t))} V`]]; } },
  caCircuit: { text: "축전기를 구동하는 전압원. 빨간 점은 극판에 드나드는 전하입니다.", facts: () => [['C', `${CAP.C * 1e6} µF`]] },
  caWaves: { text: "파랑: 전압, 삼각파. 빨강: 전류, 구형파. i는 v의 기울기를 따릅니다.", facts: s => { const t = M.scroll1(s.c); return [['v', `${r(M.triV(t))} V`], ['i', `${r(M.capI(t))} mA`]]; } },
  inCircuit: { text: "인덕터를 구동하는 전류원.", facts: () => [['L', `${IND.L * 1e3} mH`]] },
  inWaves: { text: "파랑: 전류, 삼각파. 빨강: 전압, 구형파. v는 i의 기울기를 따릅니다.", facts: s => { const t = M.scroll2(s.c); return [['i', `${r(M.triI(t))} A`], ['v', `${r(M.indV(t))} V`]]; } },
  coParallel: { text: "병렬 축전기: 전기 용량이 더해집니다.", facts: () => [['C_eq', `${M.SUMP} µF`]] },
  coSeries: { text: "직렬 축전기: 역수가 더해집니다.", facts: () => [['C_eq', `${g(M.RECIP)} µF`]] },
  rnCircuit: { text: "저항에 연결된 충전된 축전기. 전류가 줄어들면 점이 느려집니다.", facts: () => [['V₀', `${RC.V0} V`], ["τ = RC", `${g(M.TAU_RC)} ms`]] },
  rnCurve: { text: "줄어드는 축전기 전압.", facts: s => { const t = tRC(s.c); return [['t', `${r(t, 1)} ms`], ['v', `${r(M.vRC(t))} V`], ['i', `${r(M.iRC(t))} mA`]]; } },
  rnTau: { text: "시상수 하나: 전압이 처음의 1/e로 떨어지며, 처음 기울기였다면 이때 영에 이릅니다.", facts: () => [['τ', `${g(M.TAU_RC)} ms`], ['v(τ)', `${r(M.vRC(M.TAU_RC))} V`]] },
  lnCircuit: { text: "저항으로 강제로 흐르는 인덕터 전류.", facts: () => [['I₀', `${RL.I0} A`], ["τ = L/R", `${g(M.TAU_RL)} ms`]] },
  lnCurve: { text: "줄어드는 인덕터 전류.", facts: s => { const t = tRL(s.c); return [['t', `${r(t, 1)} ms`], ['i', `${r(M.iRL(t))} A`], ['v_L', `${r(M.vRL(t), 1)} V`]]; } },
  stCircuit: { text: "RC 회로에 연결한 직류 전원.", facts: () => [['τ', `${g(M.TAU_ST)} ms`]] },
  stEnds: { text: "시작값(직전의 축전기 전압)과 최종값(축전기가 개방 회로).", facts: () => [['v(0)', `${ST.V0} V`], ['v(∞)', `${ST.Vs} V`]] },
  stCurve: { text: "계단 응답: 시작값에서 최종값으로, τ마다 남은 차이의 63%.", facts: s => { const t = tST(s.c); return [['t', `${r(t, 0)} ms`], ['v', `${r(M.vST(t))} V`], ['i', `${r(M.iST(t))} mA`]]; } },
  sqCircuit: { text: "구형파로 구동되는 RC 회로.", facts: () => [["반주기", `${SQ.half}τ`]] },
  sqIn: { text: "입력: 10 V와 0 V가 번갈아 나옵니다.", facts: s => [['v_in', `${M.sqIn(M.scroll7(s.c) + 1e-9)} V`]] },
  sqOut: { text: "축전기 전압: 안정되는 두 준위 사이의 지수 곡선.", facts: () => [['V_H', `${r(M.SQ_HI)} V`], ['V_L', `${r(M.SQ_LO)} V`]] },
};
