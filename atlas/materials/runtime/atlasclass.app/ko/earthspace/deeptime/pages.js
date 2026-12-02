// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const k = x => Math.round(x).toLocaleString('en-US');
const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const A = Object.fromEntries(M.AGES.map(a => [a.key, a]));
const EV = Object.fromEntries(M.EVENTS);

export const PAGES = [
  {
    kicker: "4장", title: "지구의 역사", sub: "암석의 나이를 읽는 법과 4.5십억 년의 변화",
    body: `
      <p class="lede">지구의 나이는 약 ${M.EARTH_AGE}십억 년입니다. 지구가 만들어지는 것을 본 사람은 없는데, 어떻게 알까요? 암석은 시간을 기록합니다. 암석 속에 갇힌 일부 원자가 모래시계에서 모래가 흘러내리듯 일정하고 알려진 속도로 붕괴하기 때문입니다.</p>
      <p>그림은 그 시계를 보여 줍니다. 쟁반에 방사성 "모" 원자(빨강) 100개가 있습니다. 각 원자는 임의의 순간에 "딸" 원자(파랑)로 붕괴하지만, 평균적으로 한 번의 <b>반감기</b>가 지나면 절반이 사라지고, 다음 반감기에는 남은 것의 절반이 사라지며, 이것이 계속됩니다. 암석 속의 모원자와 딸원자를 세면 그 암석이 얼마나 오래전에 만들어졌는지 읽을 수 있습니다.</p>
      <p>이 단원에서는 그 시계로 지구와 태양계의 나이를 측정하고, 해저는 젊은 반면 대륙의 일부는 아주 오래되었음을 보이며, 지질 시대를 정리하고, 생명과 행성이 서로를 어떻게 바꾸어 왔는지 따라갑니다.</p>`,
    cam: { target: [ST.decay - 0.6, -0.6, 0], az: 0, el: 22, dist: 36 }, lit: 'parent', look: {}, scene: 'decay',
    fig: "붕괴하는 원자",
  },
  {
    kicker: '4.1', title: "방사성 연대 측정", sub: "시계로서의 방사성 붕괴",
    body: `
      <p class="lede">방사성 <b>모</b> 동위 원소는 안정한 <b>딸</b> 동위 원소로 붕괴합니다. 원자 하나가 언제 붕괴할지는 아무도 말할 수 없지만, 많은 수의 원자는 <b>반감기</b>로 정해지는 일정하고 예측 가능한 속도로 붕괴합니다. 반감기는 모원자의 절반이 붕괴하는 데 걸리는 시간입니다. 열, 압력, 화학적 조건은 이를 바꾸지 못합니다.</p>
      <table class="data">
        <tr><th>모핵종</th><th>딸핵종</th><th>반감기</th></tr>
        ${M.ISOTOPES.map(([p, d, t, u]) => `<tr><td>${p}</td><td>${d}</td><td>${t.toLocaleString('en-US')} ${u}</td></tr>`).join('')}
      </table>
      <p><i>n</i>번의 반감기가 지나면 남은 모원자의 비율은 ${tex.inline(String.raw`(1/2)^n`)}입니다. 2분의 1, 4분의 1, 8분의 1로 줄어듭니다. <b>그림</b>은 원자 ${M.DECAY.n}개로 반감기 ${M.DECAY.halves}회를 실행합니다. 각 원자가 무작위로 붕괴하므로 개수는 매끄러운 곡선 주위에서 흔들립니다.</p>
      <p><b>시계 읽기.</b> 광물이 결정화될 때는 모원자를 가두지만 (적절한 광물에서는) 딸원자는 가두지 않습니다. 그 뒤로 광물 속의 모든 딸원자는 한때 모원자였습니다. 암석에 모원자 하나당 딸원자가 3개 있다면 처음 모원자의 4분의 1이 남은 것이므로 ${tex.inline(String.raw`(1/2)^2`)}이고, 반감기가 ${EX1n()}번 지난 것입니다. 일반적으로 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`t = T_{1/2} \times \log_2\!\left(1 + \frac{D}{P}\right)`)}</div>
      <p><b>예</b> (가상). 저콘에 우라늄-238 7개당 납-206이 1개 있습니다. ${tex.inline(String.raw`t = ${M.EX2.T} \times \log_2(8/7) \approx ${F(M.EX2_AGE, 2)}`)}십억 년입니다.</p>
      <p>동위 원소마다 알맞은 나이 범위가 있습니다. 가장 오래된 암석에는 우라늄, 화산층에는 칼륨–아르곤, 한때 살아 있던 것에는 약 50,000년 전까지 탄소-14를 씁니다. 지질학자들은 한 방법을 다른 방법 및 암석 층의 순서와 대조해 확인합니다.</p>`,
    cam: { target: [ST.decay - 0.6, -0.6, 0], az: 0, el: 22, dist: 36 }, lit: 'halving', look: {}, scene: 'decay',
    fig: "반감기",
  },
  {
    kicker: '4.2', title: "지구의 나이", sub: "운석, 달, 오래된 결정으로 연대를 측정",
    body: `
      <p class="lede">지구의 표면은 끊임없이 다시 만들어지므로, 지구가 탄생했을 때의 암석은 남아 있지 않습니다. 지구의 나이는 같은 시기에 만들어진 태양계의 다른 천체들과, 남아 있는 지구의 가장 오래된 조각에서 구합니다.</p>
      <p><b>그림</b>은 장소별로 연대를 측정한 가장 오래된 것을 보여 줍니다 (십억 년 단위).</p>
      <table class="data">
        ${M.AGES.map(a => `<tr><td>${a.what}</td><td>${a.age}</td></tr>`).join('')}
      </table>
      <p><b>운석</b>은 태양계가 탄생할 때 남은 파편으로, 녹거나 재순환된 적이 없습니다. 가장 오래된 알갱이는 ${A.cai.age}십억 년 되었고, 운석과 지구 암석의 납 동위 원소로 구한 지구의 나이는 ${M.EARTH_AGE} ± ${M.EARTH_ERR}십억 년입니다. 클레어 패터슨이 1956년에 이 수치를 처음 얻었습니다.</p>
      <p><b>달과 화성</b>에는 판 구조가 없고 달에는 날씨도 없어서, 그 표면에는 충돌이 훨씬 잦았던 초기 태양계의 오래된 암석과 크레이터가 남아 있습니다. 아폴로 시료는 ${A.moon.age}십억 년까지 거슬러 올라갑니다.</p>
      <p><b>지구에서</b> 가장 오래된 암석인 아카스타 편마암은 ${A.acasta.age}십억 년 되었지만, 오스트레일리아의 더 젊은 암석 속 작은 저콘 결정은 ${A.zircon.age}십억 년 되었습니다. 그 화학 조성은 그때 이미 액체 상태의 물이 있었음을 시사합니다.</p>
      <p><b>지구에 그렇게 오래된 것이 거의 없는 이유.</b> 판 구조가 해저를 맨틀 속으로 끌고 들어가고, 풍화와 침식이 암석을 깎아 내고 다시 만들기 때문에 지구 표면의 대부분은 행성보다 훨씬 젊습니다. 해저는 약 ${M.OLDEST_FLOOR}백만 년보다 오래된 적이 없습니다 (4.3쪽).</p>`,
    cam: { target: [ST.age, 0.4, 0], az: 0, el: 6, dist: 34 }, lit: 'earth', look: {}, scene: 'age',
    fig: "연대를 측정한 가장 오래된 것들",
  },
  {
    kicker: '4.3', title: "젊은 해저와 오래된 대륙", sub: "판 구조의 증거로서의 암석 나이",
    body: `
      <p class="lede">전 세계의 암석 연대를 측정하면 하나의 규칙이 보입니다. 해저는 중앙 해령에서 가장 젊고, 양쪽 모두 같은 방식으로 대륙을 향해 갈수록 꾸준히 나이가 많아집니다. 어디에서도 약 ${M.OLDEST_FLOOR}백만 년보다 오래되지 않았습니다. 반면 대륙에는 최대 4십억 년 된 암석이 있습니다.</p>
      <p><b>그림.</b> 새 지각이 해령(빨강)에서 만들어져 두 개의 컨베이어 벨트처럼 양쪽으로 운반됩니다. 시추 코어의 나이는 해령에서 멀어진 거리에 따라 늘어납니다. 양쪽으로 각각 해마다 ${M.FLOOR.halfRate} cm씩 확장된다면 (가상),</p>
      <div class="eq">${tex(String.raw`t = \frac{d}{v} = \frac{${k(M.EDGE_KM)}\ \text{km} \times 10^5\ \text{cm/km}}{${M.FLOOR.halfRate}\ \text{cm/yr}} \approx ${F(M.EDGE_AGE)}\ \text{million years}`)}</div>
      <p>해령에서 ${k(M.EDGE_KM)} km 떨어진 지각에 대해 위와 같습니다. 나이가 거리에 따라 고르게 늘어난다는 것은 해저가 일정한 속도로 확장되었다는 뜻입니다.</p>
      <p><b>왜 차이가 날까?</b> 해양 지각은 밀도가 높은 현무암입니다. 다른 판과 만나는 곳에서는 섭입대에서 맨틀 속으로 다시 가라앉으므로, 오래된 해저는 늘 파괴되고 있습니다. 대륙 지각은 더 두껍고 가벼워서 부력이 커 가라앉지 않고 살아남으며, 아주 오래된 지각 조각(순상지)이 대륙의 중심부에 자리 잡고 있습니다.</p>
      <p>해령 양쪽의 대칭적인 자기 줄무늬, 해령에서 멀어질수록 두꺼워지는 퇴적물과 함께, 이 나이들은 1960년대에 판 구조 이론의 핵심 증거였습니다 (5단원).</p>`,
    cam: { target: [ST.seafloor + 0.8, 0, 0], az: 14, el: 16, dist: 33 }, lit: 'drill', look: {}, scene: 'seafloor',
    fig: "해령에서 멀어지며 나이를 먹는 해저",
  },
  {
    kicker: '4.4', title: "지질 시대", sub: "24시간 시계로 본 지질 시대",
    body: `
      <p class="lede">지질학자들은 지구의 역사를 <b>누대</b>로 나누고, 그것을 다시 대, 기, 세로 나눕니다. 구분은 주로 암석과 그 속의 화석의 변화에 따르며, 방사성 연대 측정법으로 연대를 정합니다.</p>
      <table class="data">
        <tr><th>누대</th><th>몇십억 년 전</th></tr>
        ${M.EONS.map(e => `<tr><td>${e.name}</td><td>${e.from}–${e.to}</td></tr>`).join('')}
      </table>
      <p><b>그림</b>은 ${M.EARTH_AGE}십억 년 전체를 하루로 압축하므로 1시간은 약 ${k(M.MYR_PER_HOUR)}백만 년입니다.</p>
      <table class="data">
        <tr><th>사건</th><th>시계상의 시각</th></tr>
        ${M.EVENTS.slice(1).map(([n, ga]) => `<tr><td>${n}</td><td>${M.hm(M.clockH(ga))}</td></tr>`).join('')}
      </table>
      <p>하루의 대부분 동안 생명은 단세포였습니다. 동물은 오후 9시쯤에야 나타나고, 공룡은 자정 ${Math.round(60 * (24 - M.clockH(EV['dinosaurs die out'])))}분 전에 사라지며, 우리 종은 마지막 ${F(M.HUMAN_S)}초 안에 등장합니다.</p>
      <p>현생누대("눈에 보이는 생명")는 대멸종으로 나뉩니다. ${EV['end-Permian extinction'] * 1000}백만 년 전 페름기 말에는 바다의 대부분의 종이 사라졌고, ${EV['dinosaurs die out'] * 1000}백만 년 전에는 소행성 충돌로 공룡이 멸종했습니다.</p>`,
    cam: { target: [ST.clock, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'hand', look: {}, scene: 'clock',
    fig: "하루로 본 지구의 역사",
  },
  {
    kicker: '4.5', title: "생명과 지구는 함께 변한다", sub: "생물이 대기, 바다, 육지를 어떻게 바꾸어 놓았는가",
    body: `
      <p class="lede">생명은 지구에 적응하기만 한 것이 아니라 지구를 바꾸었고, 그 변화가 이후에 일어날 일을 결정했습니다. 지질학자들은 이를 지구 시스템과 생명의 <b>공진화</b>라고 부릅니다.</p>
      <p><b>산소.</b> 초기 지구의 대기에는 자유 산소가 거의 없었습니다. 광합성을 하는 단세포 생물인 남세균은 적어도 ${M.GOE[0]}십억 년 전에는 산소를 내놓고 있었고, 그들의 층층이 쌓인 매트는 <b>스트로마톨라이트</b>라는 화석을 남겼으며, 그중 일부는 약 ${M.STROMATOLITE}십억 년 되었습니다. 처음에는 산소가 물에 녹은 철을 녹슬게 하는 데 다 쓰였고, 이 철은 가라앉아 <b>호상 철광층</b>이 되었습니다. 약 ${M.GOE[0]}십억 년 전부터 ${M.GOE[1]}십억 년 전 사이에 대기 중에 산소가 쌓이기 시작했습니다. 이것이 <b>대산화 사건</b>입니다. <b>그림</b>은 그 증가를 따라갑니다 (개략도로, 정확한 수준은 논쟁 중입니다). 오늘날 공기의 ${M.O2_NOW}%가 산소입니다.</p>
      <p><b>그 뒤에 일어난 일.</b> 산소 덕분에 대기 높은 곳에 오존이 만들어져 지표를 자외선으로부터 지켜 주었습니다. 또 에너지를 많이 쓰는 동물 세포가 가능해졌고, 동물은 약 ${EV['Cambrian explosion'] * 1000}백만 년 전 캄브리아기 폭발 때 빠르게 다양해졌습니다.</p>
      <p><b>육상 식물</b>은 약 ${EV['plants on land'] * 1000}백만 년 전부터 땅 자체를 바꾸었습니다. 뿌리가 암석을 부수어 <b>토양</b>으로 만들고, 침식을 늦추고, 강이 흐르는 방식을 바꾸었으며, 숲이 퍼지면서 대기 중의 이산화 탄소가 줄어 기후가 서늘해졌습니다. 묻힌 식물의 잔해는 석탄이 되었습니다.</p>
      <p>되먹임은 오늘날에도 양방향으로 작용합니다. 산호가 만든 석회암 산호초, 토양에 저장된 탄소, 우리가 마시는 산소는 모두 생명이 만든 것이며, 기후와 해양 화학의 변화가 다시 어떤 생물이 번성할지를 결정합니다.</p>`,
    cam: { target: [ST.oxygen, -0.2, 0], az: 0, el: 4, dist: 28 }, lit: 'o2', look: {}, scene: 'oxygen',
    fig: "시간에 따른 대기 중 산소",
  },
];
function EX1n() { return Math.round(Math.log2(1 + M.EX1.dp)); }

export const PLATES = {
  // 4.1
  tray: { text: "방사성 동위 원소 원자 백 개. 그림은 네 번의 반감기를 지난 뒤 다시 시작합니다.", facts: s => { const n = M.halvesAt(s.c); return [['half-lives', F(n, 2)], ["남은 모원자", `${M.parentsAt(n)}`]]; } },
  parent: { text: "모원자: 붕괴할 불안정한 원자핵. 어느 순간에든 붕괴할 확률이 모두 같습니다.", facts: s => [['left', `${M.parentsAt(M.halvesAt(s.c))} of ${M.DECAY.n}`]] },
  daughter: { text: "딸원자: 안정한 생성물. 닫힌 암석에서는 모원자가 사라지는 만큼 쌓입니다.", facts: s => [['made', `${M.DECAY.n - M.parentsAt(M.halvesAt(s.c))}`]] },
  halving: { text: "남은 모원자의 비율은 반감기마다 절반으로 줄어듭니다: (1/2)ⁿ.", facts: () => [['1', '50%'], ['2', '25%'], ['3', '12.5%'], ['4', '6.25%']].map(([n, p]) => [`after ${n}`, p]) },
  // 4.2
  ...Object.fromEntries(M.AGES.map(a => [a.key, { text: `${a.what[0].toUpperCase() + a.what.slice(1)}.`, facts: () => [['age', `${a.age}십억 년`], ['from', a.where]] }])),
  // 4.3
  crust: { text: "해령에서 양쪽으로 멀어지는 해양 지각. 줄무늬는 나이가 같은 간격으로 늘어나는 단계입니다.", facts: () => [['spreading', `양쪽으로 각각 ${M.FLOOR.halfRate} cm/년`]] },
  ridge: { text: "새 지각이 만들어지는 중앙 해령: 가장 젊은 해저.", facts: () => [['age', '0']] },
  sea: { text: "위의 바다. 오래된 지각은 식고 줄어들어서 그 위의 바다가 더 깊습니다.", facts: () => [] },
  cont: { text: "대륙 지각: 높이 떠 있어 섭입에 잘 견디는 두껍고 가벼운 화강암.", facts: () => [["가장 오래된 암석", `${A.acasta.age}십억 년`]] },
  drill: { text: "해저에서 뽑은 시추 코어. 맨 아래의 현무암이 지각의 나이를 알려 줍니다.", facts: s => { const km = M.probeKm(s.c); return [["해령에서", `${k(km)} km`], ['age', `${F(M.ageAt(km))}백만 년`]]; } },
  // 4.4
  ...Object.fromEntries(M.EONS.map(e => [e.key, { text: `${e.name} 누대.`, facts: () => [['from', `${e.from}십억 년 전`], ['to', `${e.to || 'today'}${e.to ? " 십억 년 전" : ''}`], ["시계에서", `${M.hm(M.clockH(e.from))} to ${M.hm(M.clockH(e.to))}`]] }])),
  events: { text: "나이에 따라 배치한 지구 역사의 주요 사건.", facts: () => M.EVENTS.slice(1).map(([n, ga]) => [n, M.hm(M.clockH(ga))]) },
  hand: { text: "시곗바늘은 자정의 지구 탄생에서 다음 자정의 현재까지 움직입니다.", facts: s => { const h = M.clockNow(s.c); return [['time', M.hm(h)], ["몇십억 년 전", F(M.EARTH_AGE * (1 - h / 24), 2)]]; } },
  // 4.5
  o2: { text: "대기 중 산소를 오늘날의 20.95%에 대한 비율로 나타낸 것. 개략도입니다. 발표된 복원 결과는, 특히 2십억~0.6십억 년 전 사이에서 서로 다릅니다.", facts: s => { const g = M.oxyGa(s.c); return [["몇십억 년 전", F(g, 2)], ['oxygen', `오늘의 ${Math.round(100 * M.o2At(g))}%`]]; } },
  goe: { text: "대산화 사건: 남세균이 만든 산소가 마침내 암석과 녹아 있는 철이 흡수할 수 있는 양을 넘어섰습니다.", facts: () => [['when', `${M.GOE[0]}–${M.GOE[1]}십억 년 전`]] },
  life: { text: "행성을 바꾼 생명 역사의 주요 사건.", facts: () => [['stromatolites', `${M.STROMATOLITE}십억 년 전`], ['plants on land', `${EV['plants on land'] * 1000}백만 년 전`]] },
};
