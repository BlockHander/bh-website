// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const k = M.k, yr = M.yr, span = M.span;
const D = Object.fromEntries(M.DYN.map(d => [d.key, d]));

export const PAGES = [
  {
    kicker: "6단원", title: "고대 중국", sub: "황허에서 한 제국까지",
    body: `
      <p class="lede">중국 문명은 3,000년도 더 전에 황허를 따라 자라났고, 변하면서도 끊기지 않고 오늘날까지 이어졌습니다.</p>
      <p>중국은 역사의 대부분 동안 부모에게서 자식에게 권력을 물려주는 집안인 <b>왕조</b>가 다스렸습니다. 이 단원은 처음 네 왕조, 곧 상, 주, 진, 한을 따라갑니다. 이 왕조들 아래에서 중국은 문자, 위대한 스승들, 첫 황제, 로마만큼 큰 제국을 얻었습니다.</p>
      <p>그림은 각 왕조가 가진 땅을 <span style="color:var(--red)">빨간색</span>으로 보여 주며, 약 ${yr(D.shang.a)}부터 ${yr(D.han.b)}까지 세월이 흐릅니다. 주가 싸우는 나라들로 갈라지고, 진과 한이 그 나라들을 하나의 제국으로 묶는 것을 지켜보세요.</p>`,
    cam: { target: camAt(104, 33), az: 0, el: 62, dist: 72 }, lit: 'dyn', look: { silk: 0 }, scene: 'map',
    fig: "고대 중국의 왕조들",
  },
  {
    kicker: '6.1', title: "토지", sub: "두 개의 강, 그리고 산과 사막의 벽",
    body: `
      <p class="lede">중국 최초의 문명은 화북 평원, 길이가 약 ${k(M.RIVERS.huang.km)} km인 <b>황허</b>(황하)를 따라 자라났습니다.</p>
      <ul class="rules">
        <li>강은 사막에서 바람에 실려 온 <b>황토</b>라는 누런 침전토를 나릅니다. 홍수로 퍼진 황토는 기장과 밀을 기르기 좋게 땅을 기름지게 했습니다.</li>
        <li>홍수는 많은 사람을 죽이고 마을을 휩쓸어 가기도 해서 “중국의 슬픔”이라고 불렸습니다. 이를 다스리려고 제방과 운하를 쌓는 일에는 통치자가 이끄는 많은 사람의 노동이 필요했습니다.</li>
        <li>남쪽에서는 길이가 약 ${k(M.RIVERS.yangtze.km)} km로 아시아에서 가장 긴 강인 <b>양쯔강</b>(창장)이 논을 적셨습니다.</li>
      </ul>
      <p>히말라야산맥, 높은 티베트 고원, 타클라마칸 사막과 고비 사막, 태평양이 중국을 다른 초기 문명과 떼어 놓았습니다. 고립된 중국인은 자기들만의 방식을 발전시켰고, 자기 땅을 세계의 중심인 <b>중화</b>라고 생각하게 되었습니다.</p>`,
    cam: { target: camAt(102, 33), az: 0, el: 62, dist: 72 }, lit: 'rivers', look: { silk: 0 }, scene: 'map',
    fig: "장벽에 둘러싸인 두 개의 강",
  },
  {
    kicker: '6.2', title: "상과 주", sub: "갑골과 천명",
    body: `
      <p class="lede"><b>상</b> 왕조는 약 ${span(D.shang.a, D.shang.b)}부터 황허 유역을 다스렸습니다. 왕은 사제이기도 했습니다.</p>
      <ul class="rules">
        <li>상나라 사제들은 조상에게 미래를 물으려고 거북 껍데기와 소의 어깨뼈에 질문을 새기고, 금이 갈 때까지 달군 뒤 갈라진 금을 읽었습니다. 이 <b>갑골</b>에는 알려진 가장 오래된 중국 글자가 있고, 그중 많은 글자는 지금도 쓰입니다.</li>
        <li>상나라 장인들은 제사에 쓸 아름다운 <b>청동</b> 그릇을 만들었습니다.</li>
      </ul>
      <p>약 ${yr(D.zhou.a)}에 <b>주</b>가 상을 무너뜨렸습니다. 그 까닭을 설명하려고 주는 하늘이 좋은 통치자에게 다스릴 권리인 <b>천명</b>을 주고, 나쁜 통치자에게서는 거두어 간다고 가르쳤습니다. 홍수, 기근, 반란은 천명을 잃었다는 신호였습니다.</p>
      <p>이 생각은 그림에 나오는 <b>왕조 순환</b>을 설명하며, 중국 역사에서 되풀이되었습니다. 주는 어느 왕조보다 오래 ${yr(D.zhou.end)}까지 다스렸지만, 마지막 몇 세기에는 제후들이 <b>전국 시대</b>(${span(...M.WARRING)})에 서로 싸웠습니다.</p>`,
    cam: { target: [ST.cycle, -0.3, 0], az: 0, el: 6, dist: 46 }, lit: 'now', look: { silk: 0 }, scene: 'cycle',
    fig: "왕조 순환",
  },
  {
    kicker: '6.3', title: "공자와 다른 사상가들", sub: "질서를 되찾는 방법",
    body: `
      <p class="lede">어지럽던 주나라 후기에 사상가들은 평화를 되찾는 방법을 물었습니다. 가장 중요한 사람은 <b>공자</b>(${span(...M.CONFUCIUS)})로, 그의 말을 제자들이 나중에 모아 <i>논어</i>로 엮었습니다.</p>
      <ul class="rules">
        <li><b>유교</b>: 그림에 나오는 다섯 가지 관계에서 모두가 자기 의무를 다하면 사회에 질서가 선다고 봅니다. 위에 있는 사람은 어질고 좋은 본보기가 되어야 하고, 아래에 있는 사람은 충직하고 공손해야 합니다. 자식은 부모에게 깊이 존경하고 따르는 <b>효</b>를 다해야 합니다. 통치자는 힘이 아니라 좋은 본보기로 다스려야 합니다.</li>
        <li><b>도교</b>는 전설일 수도 있는 스승 노자에게서 나왔다고 합니다. 소박하게 살고 자연과 “길”이라는 뜻의 <b>도</b>와 조화를 이루라고 합니다. 바꿀 수 없는 것과 싸우지 말라고 합니다.</li>
        <li><b>법가</b>: 사람은 이기적이므로 나라에는 엄한 법, 가혹한 형벌, 강한 통치자가 필요합니다. 진나라가 이렇게 다스렸습니다.</li>
      </ul>
      <p>유교 사상은 2,000년이 넘게 중국의 정치, 가정생활, 학교에 영향을 주었습니다.</p>`,
    cam: { target: [ST.five, 0.6, 0], az: 0, el: 18, dist: 56 }, lit: 'upward', look: { silk: 0 }, scene: 'five',
    fig: "다섯 가지 관계",
  },
  {
    kicker: '6.4', title: "첫 황제", sub: "진나라가 중국을 통일함",
    body: `
      <p class="lede">${yr(M.QIN.unify)}에 진나라의 통치자는 마지막 경쟁자를 정복하고 중국을 통일했습니다. 그는 “첫 황제”라는 뜻의 새 칭호 <b>시황제</b>를 썼습니다. 중국(China)이라는 이름은 아마 진(Qin)에서 왔을 것입니다.</p>
      <ul class="rules">
        <li>그는 엄한 법, 가혹한 형벌, 마음에 들지 않는 책을 불태우는 일 같은 법가 사상으로 다스렸습니다.</li>
        <li>제국 전체를 하나로 맞추었습니다. 한 가지 <b>글자</b>, 한 가지 <b>동전</b>(둥글고 네모난 구멍), 한 가지 <b>도량형</b>입니다.</li>
        <li>수많은 강제 노동자가 북쪽 유목민을 막으려고 이전의 성벽들을 이어 긴 장성으로 만들었습니다. 오늘날의 벽돌 만리장성은 훨씬 나중에 지어졌지만 같은 생각을 따랐습니다.</li>
        <li>그의 무덤 곁에는 저마다 다른 얼굴을 한 실물 크기의 흙 병사 군대가 함께 묻혔는데, 추정으로는 약 ${k(M.QIN.army)}명입니다. 농부들이 우물을 파다가 ${M.QIN.found}에 발견했습니다.</li>
      </ul>
      <p>많은 사람이 그의 가혹한 통치를 미워했습니다. 그가 ${yr(M.QIN.emperor[1])}에 죽은 직후 반란이 일어났고, 진나라는 ${yr(M.QIN.end)}에 무너졌습니다.</p>`,
    cam: { target: [ST.qin, 0, -0.5], az: 0, el: 40, dist: 44 }, lit: 'wall', look: { silk: 0 }, scene: 'qin',
    fig: "장성, 병마용, 동전",
  },
  {
    kicker: '6.5', title: "한나라와 비단길", sub: span(M.HAN.from, M.HAN.to),
    body: `
      <p class="lede"><b>한</b>은 진이 통일한 제국을 이어받았지만 더 너그럽게 다스렸고 4세기가 넘게 이어졌습니다. 오늘날 대부분의 중국 사람은 지금도 자신을 한족이라고 부릅니다.</p>
      <ul class="rules">
        <li>황제 <b>무제</b>(${span(...M.HAN.wudi)} 재위)는 유교를 정부의 가르침으로 삼고 ${yr(M.HAN.academy)}에 관리를 기르는 학교를 세웠습니다. 관리는 갈수록 집안이 아니라 유교 책으로 시험한 학식에 따라 뽑혔습니다.</li>
        <li>한나라의 발명에는 <b>종이</b>(관리 채륜이 ${yr(M.HAN.paper)}에 만드는 방법을 보고했습니다), 손수레, 지진을 알아내는 지진계가 있습니다.</li>
        <li>${yr(M.HAN.census)}의 인구 조사에는 약 ${M.HAN.people}백만 명이 기록되었습니다.</li>
      </ul>
      <p>${yr(M.HAN.zhang)}부터 사신 <b>장건</b>이 중앙아시아로 갔습니다. 그의 보고로 나중에 <b>비단길</b>이라 불린 교역로가 열렸습니다. 비단은 서쪽으로 갔고, 말, 유리, 금, 새로운 음식은 동쪽으로 왔으며, 나중에는 불교도 같은 길을 따라 왔습니다.</p>`,
    cam: { target: camAt(92, 36), az: 0, el: 62, dist: 66 }, lit: 'silk', look: { silk: 1 }, scene: 'silk',
    fig: "한나라와 비단길",
  },
];

export const PLATES = {
  land: { text: "동아시아. 중국의 중심지는 두 개의 큰 강 사이에 있고 산, 사막, 바다로 막혀 있습니다.", facts: () => M.BARRIERS.map(([n]) => [n, 'barrier']) },
  dyn: { text: "다스리는 왕조가 가진 땅. 윤곽은 단순하게 그렸습니다.", facts: s => { const y = M.yearOf(s.c); return [['year', yr(y)], ['ruling', M.dynName(y)]]; } },
  rivers: { text: "황허(Huang He)와 양쯔강(창장).", facts: () => Object.values(M.RIVERS).map(r => [r.name, `약 ${k(r.km)} km`]) },
  cities: { text: "초기 왕조들의 수도와 비단길의 기착지.", facts: () => M.CITIES.map(([n]) => [n, '']) },
  silk: { text: "비단길: 한나라 수도에서 중앙아시아를 가로질러 서쪽으로 뻗은 교역로의 그물.", facts: () => [["서쪽으로", M.SILK.west.join(', ')], ["동쪽으로", M.SILK.east.join(', ')]] },
  ring: { text: "왕조 순환: 왕조가 일어나고, 잘 다스리고, 쇠퇴하고, 무너지며, 새 왕조가 천명을 받습니다.", facts: () => M.CYCLE.map((t, i) => [`${i + 1}`, t]) },
  now: { text: "지금 보이는 순환의 단계.", facts: s => [['stage', M.CYCLE[M.cycStep(s.c)]]] },
  mandate: { text: "천명: 하늘이 좋은 통치자에게 다스리게 하고 나쁜 통치자에게서는 그 권리를 거둔다는 믿음.", facts: () => [["처음 사용한 왕조", "주, 상을 무너뜨린 일을 설명하려고"]] },
  above: { text: "모든 관계에서 위에 있는 사람은 어질고 좋은 본보기가 되어야 합니다.", facts: () => M.FIVE.slice(0, 4).map(([a, b]) => [a, `${b}을 넘어서`]) },
  below: { text: "아래에 있는 사람은 충직하고 공손해야 합니다. 친구는 서로 동등하게 믿음을 주어야 합니다.", facts: () => [] },
  upward: { text: "아래 사람이 위 사람에게 해야 할 일.", facts: () => M.FIVE.map(([a, b, , u]) => [`${b} to ${a}`, u]) },
  downward: { text: "위 사람이 아래 사람에게 해야 할 일.", facts: () => M.FIVE.map(([a, b, d]) => [`${a} to ${b}`, d]) },
  hills: { text: "농경지가 유목민의 초원과 만나는 북쪽 국경.", facts: () => [] },
  wall: { text: "진나라는 북쪽 유목민을 막으려고 이전의 성벽들을 대부분 다진 흙으로 된 하나의 긴 장성으로 이었습니다.", facts: s => [["쌓은 구간", `${M.WALL_N}개 중 ${M.secsUp(s.c)}개(그림)`]] },
  army: { text: "병마용: 첫 황제의 무덤을 지키는 실물 크기의 흙 병사들.", facts: () => [["병사(추정)", `about ${k(M.QIN.army)}`], ['found', `${M.QIN.found}`]] },
  oldcoins: { text: "진나라 이전에는 나라마다 삽, 칼, 조개, 고리 모양의 자기 화폐가 있었습니다.", facts: () => [["보이는 종류", M.COINS.join(', ')]] },
  coin: { text: "진나라의 동전: 네모난 구멍이 있는 둥근 청동 동전 하나로, 제국 전체에서 쓰였습니다.", facts: () => [['from', yr(M.QIN.unify)]] },
};
