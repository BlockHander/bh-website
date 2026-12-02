// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every count, chance and amount comes from model.js (the toy blocks are mined there for real).
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const n0 = v => v.toLocaleString('en-US');
const pc = (v, d = 1) => `${(100 * v).toFixed(d)}%`;
const at = (s, k) => M.T(s, k);
const W = M.WINDOWS;

export const PAGES = [
  {
    kicker: "4장", title: "작업 증명", sub: "계산으로 사들인 합의",
    body: `
      <p class="lede">다음 블록은 누가 추가할까? “요청하는 사람 누구나”라면 공격자가 가짜 노드를 엄청나게 많이 만들어 모두를 표로 이길 수 있다(<b>시빌 공격</b>). 비트코인은 대신 가짜로 만들 수 없는 것, 곧 <b>계산</b>을 요구한다.</p>
      <p>블록을 만들려면 <b>채굴자</b>가 해시가 <b>목표값</b>보다 작은 헤더를 찾아야 한다. 해시는 무작위처럼 보이고(SHA-256은 퍼즐 친화적이다, 1.6) 방법은 시도뿐이다. <b>논스</b>를 바꾸고, 해시하고, 비교하고, 반복한다.</p>
      <p>그림에서 각 시도는 가능한 모든 해시의 띠 위 어딘가에 떨어진다. 목표값은 제로인 16진수 자리 ${M.ZEROS}개로 시작하는 해시만 허용하며, 시도당 확률은 1/16<sup>${M.ZEROS}</sup> = ${n0(M.EXPECT)}이다. 이 장난감 블록은 ${n0(M.MINED[0].tries)}번째 시도에서 발견되었다.</p>
      ${pre([`${M.MINED[0].data}${M.MINED[0].nonce}`, `→ ${M.MINED[0].hash}`], { r: [1] })}
      <p>논스를 찾는 데는 해시 ${n0(M.MINED[0].tries)}번이 들었지만, 확인하는 데는 한 번이면 된다. 이 비대칭이 핵심이다. 블록은 만들기는 비싸고 검증하기는 싸다. 이 장은 난이도(4.1), 시간(4.2), 재조정(4.3), 포크(4.4), 공격(4.5), 그리고 이 모든 것을 떠받치는 보상(4.6)을 다룬다.</p>`,
    cam: { target: [ST.pow - 4, 1.6, 0], az: -4, el: 22, dist: 90 }, lit: 'target', look: {}, scene: 'pow',
    fig: "모든 해시의 띠 위에 떨어지는 시도들",
  },
  {
    kicker: '4.1', title: "목표값과 난이도", sub: "블록 하나에 몇 번의 시도가 드는가",
    body: `
      <p class="lede">해시가 0부터 2<sup>256</sup> − 1까지의 무작위 수라면, 한 번의 시도가 목표값 <i>T</i> 아래에 떨어질 확률은 약 <i>T</i>/2<sup>256</sup>이다. 따라서 블록 하나에는 평균적으로 다음이 든다.</p>
      <div class="eq">${tex(String.raw`\text{expected tries} = \frac{2^{256}}{T}`)}</div>
      <p>요구되는 제로인 16진수 자리가 하나 늘 때마다 <i>T</i>는 16으로 나뉘고 작업량은 16배가 된다. 그림은 제로 ${M.ZEROS}개짜리 장난감 블록 ${M.NBLK}개를 채굴했다. 시도 횟수는 ${M.MINED.map(m => n0(m.tries)).join(', ')}이었고 평균 ${n0(Math.round(M.MEAN_TRIES))}로, 기대값 ${n0(M.EXPECT)}와 비교된다. 각 시도는 새로운 동전 던지기이므로 어떤 블록은 빠르고 어떤 블록은 평균의 몇 배가 걸린다.</p>
      <p>비트코인은 목표값을 헤더의 4바이트 <b>bits</b> 필드에 적는다. <b>난이도</b> <i>D</i>는 이것을 허용되는 가장 쉬운 목표값(난이도 1, bits 0x1d00ffff)과 비교한 값이며, 그것은 약 2<sup>32</sup> ≈ ${n0(Math.round(M.D1_TRIES / 1e6) * 1e6)}번의 시도가 든다. 난이도 <i>D</i>에서 블록 하나에는 약 <i>D</i> × 2<sup>32</sup>번의 해시가 든다.</p>
      <p>오늘날의 채굴은 이중 SHA-256만 계산하는 전용 칩(ASIC)이 하며, 구성원이 보여 준 작업량에 따라 보상을 나누는 <b>풀</b>로 조직된다.</p>`,
    cam: { target: [ST.tries, 3.8, -1], az: -2, el: 6, dist: 52 }, lit: 'triebars', look: {}, scene: 'tries',
    fig: "채굴한 장난감 블록 여섯 개: 블록당 시도 횟수",
  },
  {
    kicker: '4.2', title: "블록 시간은 무작위이다", sub: "지수적인 대기 시간",
    body: `
      <p class="lede">확률이 아주 작은 독립적인 시도가 초당 수백만 번 이어지면 <b>푸아송 과정</b>이 된다. 블록은 평균 비율로 무작위하게 도착한다. 다음 블록까지의 대기 시간은 <b>지수 분포</b>를 따른다.</p>
      <div class="eq">${tex(String.raw`P(\text{wait} > t) = e^{-t/${M.MEAN}}`)}</div>
      <p>평균이 ${M.MEAN}분일 때 30분보다 오래 기다릴 확률은 e<sup>−3</sup> ≈ ${pc(M.P30)}이므로, 하루에 여러 번 일어난다. 마지막 블록 뒤 1분 안에 블록이 나올 확률은 1 − e<sup>−0.1</sup> ≈ ${pc(M.P1)}이다. 대기 시간의 절반은 ${M.MEDIAN.toFixed(1)}분(${M.MEAN} ln 2)보다 짧으며, 이것이 중앙값이다.</p>
      <p>이 과정에는 기억이 없다. 블록이 20분째 나오지 않았어도 지금부터의 기대 대기 시간은 여전히 ${M.MEAN}분이다. 채굴자는 블록에 “가까워지는” 것이 아니다. 모든 시도는 새로 시작한다.</p>
      <p>이 무작위성이 복권을 공정하게 만든다. 해시 파워의 5%를 가진 채굴자는 누구의 차례인지 조율하는 사람 없이도 블록의 약 5%를 찾는다.</p>`,
    cam: { target: [ST.expo, 3.4, -1], az: -2, el: 6, dist: 50 }, lit: 'tail', look: {}, scene: 'expo',
    fig: "다음 블록까지의 분",
  },
  {
    kicker: '4.3', title: "재조정", sub: "블록 간격을 십 분으로 유지하기",
    body: `
      <p class="lede">채굴자가 많아지면 초당 해시가 늘어 블록이 더 빨리 나온다. ${n0(M.WINDOW)}개 블록마다 각 노드는 목표값을 다시 계산해, 다음 ${n0(M.WINDOW)}개 블록이 두 주가 걸리도록 한다(${n0(M.WINDOW)} × ${M.MEAN}분 = ${n0(M.WINDOW_MIN)}분).</p>
      <div class="eq">${tex(String.raw`D_\text{new} = D_\text{old} \times \frac{${M.WINDOW_MIN.toLocaleString('en-US').replace(',', '{,}')}\ \text{min}}{\text{actual minutes}}`)}</div>
      <p>실제 분은 마지막 ${n0(M.WINDOW)}개 블록이 걸린 시간이다. 변화는 어느 쪽으로든 ${M.CLAMP}배로 제한된다. 그림에서는 구간 3에서 해시 파워가 사분의 일 늘어 블록이 ${W[2].interval.toFixed(0)}분마다 나온다. 재조정으로 난이도가 ${W[3].d.toFixed(2)}로 올라가고 간격은 ${W[3].interval.toFixed(0)}으로 돌아온다. 구간 6에서 해시 파워가 처음의 ${M.POWER[5]}로 떨어지면 다음 재조정까지 블록이 ${W[5].interval.toFixed(1)}분으로 느려진다.</p>
      ${tbl(['window', "해시 파워", 'difficulty', "블록당 분"], W.map((w, i) => [i + 1, `×${w.h}`, w.d.toFixed(2), w.interval.toFixed(1)]))}
      <p>모든 노드가 체인에 있는 타임스탬프로 같은 새 목표값을 계산하므로, 누가 알려 줄 필요가 없다.</p>`,
    cam: { target: [ST.retarget, 3.4, -1], az: -2, el: 6, dist: 52 }, lit: 'interval', look: {}, scene: 'retarget',
    fig: "해시 파워를 따라잡는 난이도",
  },
  {
    kicker: '4.4', title: "포크와 가장 무거운 체인", sub: "동시에 나온 블록 두 개",
    body: `
      <p class="lede">가끔 두 채굴자가 같은 높이의 블록을 몇 초 안에 찾는다. 각 블록은 네트워크의 일부로 퍼지고, 노드들은 가장 새로운 블록이 무엇인지 의견이 갈린다. <b>포크</b>이다.</p>
      <p>이를 해결하는 규칙은 <b>누적 작업량이 가장 많은</b> 체인(비공식적으로는 가장 긴 체인)을 따르는 것이다. 채굴자는 먼저 본 블록 위에서 계속 채굴한다. 다음 블록이 A 위에서 발견되면 A의 가지에 작업량이 더 많아지고, 모든 노드가 그쪽으로 옮겨 간다.</p>
      <p>블록 B는 <b>스테일</b>(흔히 고아 블록이라 부른다)이 된다. 그 채굴자는 보상을 잃고, 그 트랜잭션은 멤풀로 돌아간다. 대부분은 A에도 들어 있어 이미 확정되어 있다.</p>
      <p>그래서 가장 새로운 블록은 아직 최종적이지 않다. 그 위에 블록이 쌓일 때마다 전환될 가능성이 줄어든다. 블록의 깊이가 그 블록의 <b>확인 수</b>이다.</p>
      <p>옛 노드도 받아들이는 규칙 변경은 <b>소프트 포크</b>(세그윗, 2017)이고, 거부하는 것은 체인을 가를 수 있는 <b>하드 포크</b>이다.</p>`,
    cam: { target: [ST.fork + 3, 0.6, 0], az: -4, el: 44, dist: 76 }, lit: 'blockB', look: {}, scene: 'fork',
    fig: "다음 블록으로 해결되는 포크",
  },
  {
    kicker: '4.5', title: "확인 수와 51% 공격", sub: "얼마나 깊어야 안전한가?",
    body: `
      <p class="lede">결제를 되돌리려면 공격자는 그 결제를 뺀 더 긴 체인을 그 이전부터 몰래 만들어 정직한 체인을 앞질러야 한다. 공격자의 해시 파워 비율이 <i>q</i>이고 정직한 쪽이 <i>p</i> = 1 − <i>q</i>일 때, 이 경주는 랜덤 워크이다.</p>
      <p><i>q</i> &lt; <i>p</i>이면 <i>z</i>개 블록 뒤처진 곳에서 언젠가 따라잡을 확률은 (<i>q</i>/<i>p</i>)<sup><i>z</i></sup>이다. 비트코인 백서는 상인이 기다리는 동안의 공격자의 진행까지 더해, <i>q</i> = 0.1에 대해 다음 표를 얻는다.</p>
      ${tbl(['z', 'P(attacker catches up)'], M.QTABLE.map(([z, p]) => [z, p.toFixed(7)]))}
      <p>확률은 확인이 하나 늘 때마다 지수적으로 떨어진다. 0.1% 아래로 낮추려면 상인은 해시 파워 10%의 공격자에 대해 <i>z</i> = ${M.Z01[0][1]}, 30%의 공격자에 대해 <i>z</i> = ${M.Z01[1][1]}가 필요하다. 흔한 경험칙은 확인 6번, 약 한 시간이다.</p>
      <p><i>q</i> ≥ ½이면 공격자는 결국 언제나 따라잡는다. <b>51% 공격</b>이다. 그래도 자신과 다른 사람의 최근 트랜잭션을 되돌리거나 검열할 수 있을 뿐이고, 다른 사람의 코인을 쓰기 위해 서명을 위조할 수는 없다.</p>`,
    cam: { target: [ST.race, 3.8, -1], az: -2, el: 6, dist: 50 }, lit: 'odds', look: {}, scene: 'race',
    fig: "깊이에 따른 공격자의 성공 확률",
  },
  {
    kicker: '4.6', title: "보상과 공급량", sub: "사람들이 채굴하는 이유",
    body: `
      <p class="lede">각 블록의 첫 트랜잭션인 <b>코인베이스</b>에는 입력이 없다. 채굴자에게 <b>블록 보상금</b>(새 코인)과 블록의 모든 수수료를 지급한다.</p>
      <p>보상금은 50코인에서 시작해 ${n0(M.HALVING)}개 블록마다, 약 ${M.YEARS_PER_ERA.toFixed(0)}년마다 반으로 줄어 ${M.HALVINGS.map(([y, s]) => `${s} in ${y}`).join(', ')}이 된다. 모든 시대를 정수 사토시로 합하면(반감할 때마다 내림한다) 앞으로 존재할 총량이 나온다.</p>
      ${pre([`${M.supplyStr} coins`], { b: [0] })}
      <p>21백만에 약간 못 미친다. 보상금은 ${M.ERAS.length - 1}번의 반감 뒤 2140년경에 영이 되며, 그 뒤 채굴자는 수수료만으로 보상받는다.</p>
      <p>보상이 정직한 채굴을 최선의 전략으로 만든다. 해시 파워 대부분을 가진 채굴자는 체인을 공격하는 것보다 이어 가는 편이 더 많이 번다. 공격은 자기 보상의 가치를 무너뜨리기 때문이다. 새 코인은 블록이 100개 더 쌓인 뒤에야 쓸 수 있으므로, 결국 스테일이 된 블록의 보상은 쓰이지 않는다.</p>`,
    cam: { target: [ST.supply - 0.5, 3.6, -1], az: -2, el: 6, dist: 70 }, lit: 'subsidy', look: {}, scene: 'supply',
    fig: "반감하는 보상금, 평평해지는 공급량",
  },
];

export const PLATES = {
  miner: { text: "채굴자: 헤더를 만들고, 논스를 바꿔 가며 해시한다.", facts: s => [['nonce', M.TRIES[M.powAt(at(s, 'pow')).k].nonce]] },
  hashes: { text: "가능한 모든 해시, 가장 작은 것부터 가장 큰 것까지. 각 시도는 무작위로 어딘가에 떨어진다.", facts: s => [["이번 시도", `${M.TRIES[M.powAt(at(s, 'pow')).k].hash.slice(0, 12)}…`]] },
  target: { text: `목표값: 그 아래의 해시만 인정된다. 여기서는 ${n0(M.EXPECT)}번 중 1번의 시도.`, facts: () => [["필요한 제로의 수", M.ZEROS], ["시도당 확률", `${n0(M.EXPECT)}분의 1`]] },
  triebars: { text: "장난감 블록마다 든 논스의 수. 각 시도는 독립적이므로 횟수가 크게 다르다.", facts: () => M.MINED.map((m, i) => [`block ${i + 1}`, n0(m.tries)]) },
  expect: { text: "기대 시도 횟수: 필요한 제로 16진수 자리 하나당 16.", facts: () => [['expected', n0(M.EXPECT)], ["여기서의 평균", n0(Math.round(M.MEAN_TRIES))]] },
  density: { text: `다음 블록까지 대기 시간의 지수 밀도, 평균 ${M.MEAN}분.`, facts: () => [['median', `${M.MEDIAN.toFixed(1)} min`]] },
  tail: { text: "색칠한 넓이: t보다 오래 기다릴 확률.", facts: s => { const x = M.expoAt(at(s, 'expo')).x; return [['t', `${x.toFixed(0)} min`], ['chance', pc(M.pLonger(x))]]; } },
  interval: { text: "블록 2016개로 이루어진 각 구간의 블록당 분.", facts: () => W.map((w, i) => [`window ${i + 1}`, `${w.interval.toFixed(1)} min`]) },
  power: { text: "첫 구간에 대한 전체 해시 파워.", facts: () => M.POWER.map((h, i) => [`window ${i + 1}`, `×${h}`]) },
  mainchain: { text: "포크까지 합의된 체인.", facts: () => [['height', M.FORK_H]] },
  blockA: { text: "블록 A: 다음 블록을 얻어 이기는 가지.", facts: () => [['status', "사슬 속"]] },
  blockB: { text: "블록 B: 유효하지만 작업량이 적은 가지에 있다. 그 트랜잭션은 멤풀로 돌아간다.", facts: () => [['status', 'stale']] },
  next: { text: "A 위에 쌓인 다음 블록: 이제 A의 가지에 누적 작업량이 더 많다.", facts: () => [['height', M.FORK_H + 2]] },
  odds: { text: "나카모토의 공식: 비율 q를 가진 공격자가 z개 블록 뒤처진 곳에서 언젠가 앞지를 확률.", facts: s => { const z = Math.round(M.raceAt(at(s, 'race')).z); return M.QS.map(q => [`q = ${q}, z = ${z}`, M.catchUp(q, z).toFixed(6)]); } },
  zdot: { text: "상인이 정한 깊이: 결제 위에 쌓인 블록의 수.", facts: s => [['z', Math.round(M.raceAt(at(s, 'race')).z)]] },
  subsidy: { text: "블록당 새 코인: 50, 210,000개 블록마다 반감.", facts: () => M.ERAS.slice(0, 6).map((e, i) => [`era ${i + 1}`, e.sub / M.SAT]) },
  total: { text: "지금까지 발행된 모든 코인, 정수 사토시로 합한 값.", facts: () => [['limit', M.supplyStr]] },
};
