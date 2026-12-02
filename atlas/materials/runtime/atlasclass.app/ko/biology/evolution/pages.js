// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. Topic numbers follow the 2025 AP Biology framework (Unit 7).
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f2 = x => x.toFixed(2), f3 = x => x.toFixed(3), pc = x => `${Math.round(x * 100)}%`;
const Mo = M.MOTH, Dr = M.DRUG, A = M.ART;
const smallFix = M.DRIFT_SMALL.map(M.fixedAt), smallEnd = M.DRIFT_SMALL.map(l => l[M.DRIFT.gens]);
const largeEnd = M.DRIFT_LARGE.map(l => l[M.DRIFT.gens]);
const hx = M.hw(M.HWX_P), hc = M.hw(M.HWC_P);

export const PAGES = [
  {
    kicker: "7장", title: "자연선택", sub: "세대에 따라 개체군이 변하는 방식",
    body: `
      <p class="lede">개체군의 유전적 구성이 한 세대에서 다음 세대로 바뀔 때 그 개체군은 진화한다. 자연선택은 어떤 유전되는 형질이 다른 형질보다 더 많은 자손을 남기면서 일어나는 변화이다.</p>
      <p>그림에서 나방은 그을음으로 어두워진 나무껍질 위에 앉아 있습니다. 새는 밝은색 나방을 쉽게 찾아 먹고, 어두운색 나방은 눈에 잘 띄지 않습니다. 살아남은 나방이 번식하고, 자손은 부모를 닮습니다. 세대를 거듭할수록 어두운 형질이 퍼집니다. 처음에는 나방 ${Mo.n}마리 중 ${M.MOTHS[0].n}마리였고, ${Mo.gens}세대 뒤에는 ${M.MOTHS[Mo.gens].n}입니다.</p>
      <p>색이 바뀐 나방은 없습니다. 선택은 개체에 작용하지만, 진화하는 것은 <b>개체군</b>입니다.</p>
      <p>이 단원에서는 선택이 작용하는 방식과 대상, 대립유전자 빈도를 바꾸는 다른 요인(유전적 부동, 유전자 흐름, 돌연변이), 진화하지 않는 개체군을 나타내는 하디–바인베르크 모형, 진화와 공통 조상의 증거, 계통수를 읽는 방법, 새로운 종이 생기는 과정, 그리고 생명이 어떻게 시작되었을지를 다룹니다.</p>
`,
    cam: { target: [ST.moths + 0.5, 0.3, 0], az: 10, el: 6, dist: 32 }, lit: 'moths', look: {}, scene: 'moths',
    fig: "어두운 나무껍질 위의 나방",
  },
  {
    kicker: '7.1', title: "자연선택 입문", sub: "변이, 유전, 과잉 생산, 차등적 성공",
    body: `
      <p class="lede">자연선택은 모든 개체군에 대한 네 가지 관찰에서 도출된다.</p>
      <table class="data">
        <tr><th>1</th><td>개체들은 형질이 서로 <b>다르다</b>.</td></tr>
        <tr><th>2</th><td>그 변이의 일부는 <b>유전된다</b>. 즉 유전자를 통해 부모에게서 자손에게 전달된다.</td></tr>
        <tr><th>3</th><td>살아남을 수 있는 수보다 더 많은 자손이 태어나므로, 개체들은 한정된 자원을 두고 <b>경쟁한다</b>.</td></tr>
        <tr><th>4</th><td>유전되는 형질이 환경에 더 잘 맞는 개체가 더 많이 살아남고 번식한다.</td></tr>
      </table>
      <p>그래서 유리한 유전 형질은 다음 세대에서 더 흔해진다. 어떤 형질이 유리한지는 <b>환경</b>이 정하며, 환경이 바뀌면 선택의 방향도 바뀐다.</p>
      <p><b>후추나방.</b> 산업혁명기 영국에서는 그을음 때문에 나무줄기가 어두워졌고 어두운 형질이 흔해졌다. 대기 오염이 줄어 줄기가 다시 밝아지자 밝은 형질이 돌아왔다.</p>
      <p><b>모형.</b> 새가 매 세대 밝은색 나방의 ${pc(Mo.s)}를 먹고 어두운색 나방은 먹지 않는다고 하자. 어두운 나방의 비율이 <i>f</i>일 때, 살아남은 개체 중 어두운 나방의 비율은 다음과 같다.</p>
      <div class="eq">${tex(String.raw`f' = \frac{f}{f + (1-f)(1-${Mo.s})}`)}</div>
      <table class="data">
        <tr><th>세대</th>${[0, 2, 4, 6, 8].map(g => `<td>${g}</td>`).join('')}</tr>
        <tr><th>어두운 나방, 기댓값</th>${[0, 2, 4, 6, 8].map(g => `<td>${f2(M.MOTH_F[g])}</td>`).join('')}</tr>
        <tr><th>어두운 나방, 그림</th>${[0, 2, 4, 6, 8].map(g => `<td>${M.MOTHS[g].n}/${Mo.n}</td>`).join('')}</tr>
      </table>
      <p>선택은 무작위가 아니지만, 선택이 가려내는 변이는 무작위 돌연변이로 생긴다. 나방은 어두운색이 도움이 된다는 이유로 어두워질 수 없다.</p>
`,
    cam: { target: [ST.moths + 0.6, 0.3, 0], az: -12, el: 4, dist: 31 }, lit: 'freq', look: {}, scene: 'moths',
    fig: "어두운 형이 퍼진다",
  },
  {
    kicker: '7.2', title: "자연선택은 표현형에 작용한다", sub: "방향성 선택, 안정화 선택, 분단 선택",
    body: `
      <p class="lede">선택은 생물이 나타내는 형질인 <b>표현형</b>에 작용하고, 이를 통해 그 형질을 만드는 유전자에 작용한다. 선택압은 환경에서 오며, 포식자, 기후, 먹이, 질병, 경쟁자 등이 그 예이다.</p>
      <p>각 그래프에서 회색은 선택 전 형질의 분포, 파란색은 각 형질 값이 얼마나 잘 생존하고 번식하는지, 빨간색은 ${M.SEL.gens}세대 뒤의 개체군을 나타냅니다.</p>
      <table class="data">
        <tr><th>선택</th><th>유리한 형질</th><th>개체군</th></tr>
        <tr><td><b>방향성</b></td><td>한쪽 극단</td><td>평균이 그쪽으로 이동</td></tr>
        <tr><td><b>안정화</b></td><td>중간</td><td>변이가 줄어듦</td></tr>
        <tr><td><b>분단</b></td><td>양쪽 극단</td><td>두 형태로 갈라짐</td></tr>
      </table>
      <p><b>방향성 선택.</b> 가뭄 뒤 갈라파고스에 크고 단단한 씨앗이 주로 남자, 부리가 더 깊은 땅핀치가 더 잘 살아남았고, 다음 세대의 평균 부리 깊이는 더 커졌다.</p>
      <p><b>안정화 선택.</b> 출생 체중이 아주 낮거나 아주 높은 사람 아기는 중간 체중인 아기보다 역사적으로 생존율이 낮았다.</p>
      <p><b>분단 선택.</b> 아프리카의 한 핀치에서는 부리가 작은 새는 부드러운 씨앗을, 부리가 큰 새는 단단한 씨앗을 깨 먹으며, 중간 크기 부리는 어느 쪽도 잘 먹지 못한다.</p>
      <p><b>성선택</b>은 생존을 더 어렵게 하더라도, 공작의 꼬리처럼 짝을 얻는 데 유리한 형질을 선호한다.</p>
`,
    cam: { target: [ST.sel + 0.1, 0.65, 0], az: -6, el: 3, dist: 30 }, lit: 'directional', look: {}, scene: 'sel',
    fig: "개체군을 바꾸는 세 가지 방식",
  },
  {
    kicker: '7.3', title: "인위선택", sub: "사람이 번식시킬 개체를 고른다",
    body: `
      <p class="lede"><b>인위선택</b>에서는 사람이 원하는 형질을 기준으로 어떤 개체를 번식시킬지 정한다. 원리는 자연선택과 같고, 선택하는 주체가 사람일 뿐이다.</p>
      <p>재배자가 매 세대 작물 중 키가 가장 큰 ${pc(A.keep)}를 부모로 남긴다. 0세대에서 작물의 평균은 ${A.m0} cm이고, 남긴 식물은 모두 ${M.artCut(0).toFixed(1)} cm 이상이며 평균은 ${(A.m0 + M.ART_GAIN).toFixed(1)} cm이다. 이들의 자손은 평균 ${M.ART_MEAN[1].toFixed(1)} cm로, 더 크지만 부모만큼 크지는 않다. 키 차이의 일부가 유전자가 아니라 토양과 물에서 왔기 때문이다.</p>
      <table class="data">
        <tr><th>세대</th>${M.ART_MEAN.map((_, g) => `<td>${g}</td>`).join('')}</tr>
        <tr><th>평균 키 (cm)</th>${M.ART_MEAN.map(m => `<td>${m.toFixed(1)}</td>`).join('')}</tr>
      </table>
      <p>선택은 이미 존재하고 유전되는 변이를 가려낼 뿐이다.</p>
      <p><b>야생종 하나, 여러 작물.</b> 야생 겨자인 <i>Brassica oleracea</i>는 다음 작물들로 개량되었다.</p>
      <table class="data">
        <tr><th>선택된 부위</th><th>작물</th></tr>
        <tr><td>잎</td><td>케일</td></tr>
        <tr><td>끝눈</td><td>양배추</td></tr>
        <tr><td>곁눈</td><td>방울양배추</td></tr>
        <tr><td>꽃과 줄기</td><td>브로콜리</td></tr>
        <tr><td>줄기</td><td>콜라비</td></tr>
      </table>
      <p>모두 늑대의 후손인 개 품종도 또 다른 예이다. 이들의 큰 차이는 몇천 년 만에 생겼다.</p>
`,
    cam: { target: [ST.art + 0.3, 0.45, 0], az: -8, el: 4, dist: 26 }, lit: 'chosen', look: {}, scene: 'art',
    fig: "키가 가장 큰 상위 5분의 1로 번식시키기",
  },
  {
    kicker: '7.4', title: "집단유전학", sub: "유전적 부동, 병목 효과, 창시자 효과, 유전자 흐름",
    body: `
      <p class="lede">진화는 집단의 <b>대립유전자 빈도</b>가 변하는 것입니다. 자연선택은 그 원인 중 하나이고, 우연, 이주, 돌연변이도 원인이 됩니다.</p>
      <p><b>돌연변이</b>는 새로운 대립유전자의 근원이며, 다른 모든 요인의 원재료입니다.</p>
      <p><b>유전적 부동</b>은 한 세대에서 다음 세대로 넘어갈 때 대립유전자 빈도가 무작위로 변하는 현상입니다. 어떤 개체가 번식하는지가 어느 정도 우연에 달려 있기 때문입니다. 작은 집단에서 가장 강하게 나타납니다. 그림에서 모든 집단은 <i>p</i> = ${M.DRIFT.p0}에서 시작합니다.</p>
      <table class="data">
        <tr><th></th><th><i>N</i> = ${M.DRIFT.small}</th><th><i>N</i> = ${M.DRIFT.large}</th></tr>
        <tr><td>${M.DRIFT.gens}세대까지 대립유전자가 사라지거나 고정됨</td><td>${M.DRIFT.lines}개 중 ${M.nFixed(M.DRIFT_SMALL, M.DRIFT.gens)}개</td><td>${M.DRIFT.lines}개 중 ${M.nFixed(M.DRIFT_LARGE, M.DRIFT.gens)}개</td></tr>
        <tr><td>${M.DRIFT.gens}세대의 <i>p</i></td><td>${smallEnd.join(', ')}</td><td>${f2(Math.min(...largeEnd))}~${f2(Math.max(...largeEnd))}</td></tr>
      </table>
      <p>부동은 적응도를 무시합니다. 해로운 대립유전자가 고정될 수도 있고, 유익한 대립유전자가 사라질 수도 있습니다. 부동은 집단 내 유전적 변이를 줄입니다.</p>
      <p>부동의 두 사례입니다. <b>병목 효과</b>: 재해나 남획으로 집단이 소수의 생존자만 남게 되면, 이들의 대립유전자는 원래 집단을 대표하지 못할 수 있습니다. <b>창시자 효과</b>: 소수의 개체가 새로운 곳에 정착하면, 새 집단은 이들의 대립유전자만 가집니다.</p>
      <p><b>유전자 흐름</b>은 이주하는 개체나 배우자를 통해 집단 사이에서 대립유전자가 이동하는 것입니다. 집단들을 서로 더 비슷하게 만듭니다.</p>`,
    cam: { target: [ST.drift + 0.3, 0.3, 0], az: -6, el: 3, dist: 25 }, lit: 'small', look: {}, scene: 'drift',
    fig: "작은 개체군과 큰 개체군에서의 유전적 부동",
  },
  {
    kicker: '7.5', title: "하디-바인베르크 평형", sub: "진화하지 않는 개체군",
    body: `
      <p class="lede">대립유전자가 두 개인 유전자에서 <i>A</i>의 빈도를 <i>p</i>, <i>a</i>의 빈도를 <i>q</i>라 합시다. 그러면</p>
      <div class="eq">${tex(String.raw`\begin{gathered}p + q = 1 \\ p^2 + 2pq + q^2 = 1\end{gathered}`)}</div>
      <p>배우자가 무작위로 결합하면, <i>AA</i> 자손은 양쪽 부모에게서 <i>A</i>를 받아야 하므로 확률이 <i>p</i>²이고, <i>aa</i>는 <i>q</i>²이며, <i>Aa</i>는 <i>pq</i>가 두 가지 경우이므로 2<i>pq</i>입니다. 이것이 그림의 정사각형입니다. 다섯 가지 조건이 성립하면 대립유전자 빈도는 세대가 지나도 변하지 않습니다.</p>
      <table class="data">
        <tr><td>큰 집단</td><td>유전적 부동 없음</td></tr>
        <tr><td>이주 없음</td><td>유전자 흐름 없음</td></tr>
        <tr><td>돌연변이 없음</td><td>새로운 대립유전자 없음</td></tr>
        <tr><td>무작위 교배</td><td>짝 선택 없음</td></tr>
        <tr><td>자연선택 없음</td><td>적응도 동일</td></tr>
      </table>
      <p>실제 집단은 다섯 가지를 모두 만족하는 경우가 드뭅니다. 이 식은 귀무 모형입니다. 이 식에서 벗어나는 집단은 진화하고 있는 것입니다.</p>
      <p><b>예.</b> 흰 꽃은 열성입니다. 평형 상태의 집단에서 식물 ${M.HWX.n}그루 중 ${M.HWX.white}그루가 흰 꽃입니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}q^2 &= ${M.HWX.white / M.HWX.n} \;\Rightarrow\; q = ${f2(M.HWX_Q)} \\ p &= 1 - q = ${f2(M.HWX_P)} \\ 2pq &= 2(${f2(M.HWX_P)})(${f2(M.HWX_Q)}) = ${f2(hx.Aa)}\end{aligned}`)}</div>
      <p>따라서 식물 ${M.HWX.n}그루 중 약 ${Math.round(hx.Aa * M.HWX.n)}그루는 보라색이지만 흰색 대립유전자를 가지고 있고, ${Math.round(hx.AA * M.HWX.n)}그루는 <i>AA</i>입니다. 항상 <i>q</i>²에서 시작하세요. 열성 표현형은 직접 관찰되는 유일한 유전자형입니다.</p>
      <p><b>검정.</b> 개체 수를 세었더니 <i>AA</i>가 ${M.HWC.AA}, <i>Aa</i>가 ${M.HWC.Aa}, <i>aa</i>가 ${M.HWC.aa}입니다. 그러면 <i>p</i> = (2·${M.HWC.AA} + ${M.HWC.Aa})/${2 * M.HWC_N} = ${f2(M.HWC_P)}이고, 평형 상태에서는 ${Math.round(hc.AA * M.HWC_N)}, ${Math.round(hc.Aa * M.HWC_N)}, ${Math.round(hc.aa * M.HWC_N)}이 예측됩니다. 이형접합체가 너무 적습니다. 비무작위 교배 같은 무언가가 작용하고 있습니다. 카이제곱 검정은 그 차이가 우연보다 큰지 알려 줍니다.</p>
    `,
    cam: { target: [ST.hw + 0.1, -0.05, 0], az: 16, el: 8, dist: 23 }, lit: 'Aa', look: {}, scene: 'hw',
    fig: "p² + 2pq + q² = 1",
  },
  {
    kicker: '7.6', title: "진화의 증거", sub: "화석, 해부학, 분자, 지리",
    body: `
      <p class="lede">진화는 서로 일치하는, 독립적인 여러 종류의 증거로 뒷받침됩니다.</p>
      <p><b>상동 구조</b>는 기원이 같지만 기능은 다를 수 있습니다. 그림에서 사람, 고양이, 고래, 박쥐의 앞다리는 같은 뼈로 같은 순서로 이루어져 있습니다. 위팔뼈 하나, 아래팔뼈 둘, 손목뼈, 다섯 개의 손가락뼈입니다. 이 구조들이 비슷한 것은 공통 조상에게서 물려받았기 때문이지, 하는 일이 비슷해서가 아닙니다.</p>
      <p><b>상사 구조</b>는 비슷한 일을 하지만 독립적으로 진화했습니다. 새의 날개와 곤충의 날개가 그 예입니다. 이것이 <b>수렴 진화</b>이며, 가까운 유연관계의 증거가 아닙니다.</p>
      <p><b>흔적 구조</b>는 조상에게서는 기능을 했던 구조가 축소되어 남은 것으로, 고래의 작은 골반뼈가 그 예입니다.</p>
      <p><b>화석.</b> 깊은 지층일수록 대체로 오래되었고, 그 화석은 시간에 따른 변화를 보여 줍니다. <b>방사성 연대 측정</b>은 절대 연대를 알려 줍니다. 칼륨-40의 반감기는 ${M.K40.half}십억 년입니다. 칼륨-40이 ${pc(M.K40.left)} 남은 암석은 ${Math.log2(1 / M.K40.left)}번의 반감기를 거쳤으므로 약 ${M.K40_AGE}십억 년 된 것입니다.</p>
      <p><b>분자 증거.</b> 두 종의 DNA와 단백질 서열이 더 비슷할수록 공통 조상을 더 최근에 공유한 것입니다. 전자 수송계의 단백질인 사람과 침팬지의 사이토크롬 c는 아미노산 서열이 같습니다.</p>
      <p><b>생물지리학.</b> 섬의 종은 갈라파고스처럼 가장 가까운 대륙의 종과 가장 닮습니다.</p>`,
    cam: { target: [ST.limb + 0.6, 0.4, 0], az: -4, el: 3, dist: 31 }, lit: 'humerus', look: {}, scene: 'limb',
    fig: "같은 뼈대, 네 가지 용도",
  },
  {
    kicker: '7.7', title: "공통 조상", sub: "모든 생물 세포가 공유하는 것",
    body: `
      <p class="lede">모든 생물이 공유하는 특징은 공통 조상에서 유래했다고 보는 것이 가장 잘 설명됩니다.</p>
      <p><b>세 도메인 모두</b>(세균, 고세균, 진핵생물)가 공유하는 것:</p>
      <table class="data">
        <tr><td>DNA와 RNA</td><td>유전 정보를 운반함</td></tr>
        <tr><td>유전 암호</td><td>예외는 적지만, 같은 코돈이 같은 아미노산을 지정함</td></tr>
        <tr><td>리보솜</td><td>mRNA를 단백질로 번역함</td></tr>
        <tr><td>핵심 대사 경로</td><td>예: 해당 과정</td></tr>
        <tr><td>원형질막</td><td>인지질 이중층</td></tr>
      </table>
      <p>그래서 세균에 넣은 사람의 유전자가 사람의 단백질로 번역될 수 있습니다.</p>
      <p><b>모든 진핵생물</b>은 세균에는 없는 특징도 공유하며, 이는 하나의 진핵생물 조상에서 유래했다는 증거입니다.</p>
      <table class="data">
        <tr><td>막으로 싸인 세포소기관</td><td>핵, 미토콘드리아</td></tr>
        <tr><td>선형 염색체</td><td>세균은 원형 염색체 하나를 가짐</td></tr>
        <tr><td>인트론을 포함한 유전자</td><td>번역 전에 RNA에서 제거됨</td></tr>
      </table>
      <p>그림에서 붉은 펄스는 하나의 조상에서 각 세포로 이어집니다. 리보솜과 그것이 읽는 암호는 세 번 따로 발명된 것이 아니라 물려받은 것입니다.</p>`,
    cam: { target: [ST.cells - 0.05, 0.35, 0], az: -4, el: 8, dist: 29 }, lit: 'ribo', look: {}, scene: 'cells',
    fig: "세 가지 세포, 하나의 조상",
  },
  {
    kicker: '7.8', title: "계속되는 진화", sub: "눈앞에서 진화하는 내성",
    body: `
      <p class="lede">모든 종은 계속 진화합니다. 세대가 짧고 선택이 강한 경우에는 몇 년 안에 관찰할 수 있습니다.</p>
      <p><b>항생제 내성.</b> 배양액에 세포 ${Dr.n}개 중 ${M.BUGS[0].n}개가 내성 세포입니다. 처리할 때마다 감수성 세포의 ${pc(Dr.kill)}가 죽고 내성 세포는 죽지 않으며, 살아남은 세포가 분열하여 접시를 다시 채웁니다.</p>
      <table class="data">
        <tr><th>회차</th>${M.DRUG_F.map((_, k) => `<td>${k}</td>`).join('')}</tr>
        <tr><th>내성 세포, 예상</th>${M.DRUG_F.map(r => `<td>${pc(r)}</td>`).join('')}</tr>
        <tr><th>내성 세포, 그림</th>${M.BUGS.map(b => `<td>${b.n}</td>`).join('')}</tr>
      </table>
      <p>항생제가 내성을 만드는 것은 아닙니다. 내성 대립유전자는 그 이전에 무작위 돌연변이로 생겼고, 약물은 나머지를 모두 죽여 그것을 선택합니다.</p>
      <p>곤충과 살충제, 잡초와 제초제, 종양 세포와 화학 요법, HIV와 항바이러스제에서도 같은 일이 일어납니다. 인플루엔자는 매우 빠르게 변하므로 백신을 해마다 새로 만듭니다. 새로운 숙주를 감염시키도록 진화한 병원체는 <b>신종 질병</b>을 일으킵니다.</p>
      <p>화석 기록과 유전체에는 더 긴 시간에 걸쳐 계속된 같은 변화가 기록되어 있습니다.</p>`,
    cam: { target: [ST.dish, -0.35, 0.5], az: 0, el: 46, dist: 23 }, lit: 'colony', look: {}, scene: 'dish',
    fig: "항생제 투여 횟수",
  },
  {
    kicker: '7.9', title: "계통발생", sub: "계통수 읽기와 그리기",
    body: `
      <p class="lede"><b>계통수</b> 또는 <b>분기도</b>는 집단들이 유래로 어떻게 관련되는지에 대한 가설입니다.</p>
      <p>각 <b>마디</b>는 그 너머에 있는 모든 것의 가장 최근 공통 조상입니다. 공유하는 마디가 최근일수록 두 집단은 더 가까운 관계입니다. 마디를 중심으로 가지를 돌려도 달라지는 것은 없습니다.</p>
      <p><b>분기군</b>은 하나의 조상과 그 모든 후손입니다. 분기군은 <b>공유 파생 형질</b>, 즉 공통 조상에서 생긴 형질로 정의됩니다. 여기서 붉은 막대는 형질이 생긴 위치를 나타냅니다.</p>
      <table class="data">
        <tr><th></th>${M.TAXA.map(t => `<th>${t}</th>`).join('')}</tr>
        ${M.TRAITS.map((tr, t) => `<tr><td>${tr}</td>${M.HAS[t].map(h => `<td>${h ? '+' : '–'}</td>`).join('')}</tr>`).join('')}
      </table>
      <p><b>외집단</b>인 창고기는 이 형질을 하나도 공유하지 않으며, 어느 상태가 조상형인지 보여 줍니다. 변화가 가장 적은 가장 단순한 나무가 선호됩니다(<b>최대 절약법</b>).</p>
      <p>계통수는 형태를 바탕으로, 그리고 더 신뢰할 수 있게는 DNA와 단백질 서열을 바탕으로 만듭니다. 분기도는 가지가 갈라지는 순서만 보여 주고, 계통수는 가지 길이를 시간이나 변화량에 맞춰 나타낼 수 있습니다. <b>분자 시계</b>는 일정한 돌연변이 속도를 이용해 계통이 갈라진 시기를 추정합니다.</p>
      <p>나무는 사다리가 아닙니다. 표범이 참치보다 더 진화한 것은 아닙니다. 현존하는 모든 집단은 똑같이 오랫동안 진화해 왔습니다.</p>`,
    cam: { target: [ST.tree - 0.4, 0.3, 0], az: -4, el: 3, dist: 29 }, lit: 'traits', look: {}, scene: 'tree',
    fig: "척추동물의 분기도",
  },
  {
    kicker: '7.10', title: "종 분화", sub: "한 종이 두 종이 된다",
    body: `      <p class="lede"><b>생물학적 종 개념</b>에 따르면, 종이란 자연 상태에서 구성원끼리 교배하여 생존 가능하고 생식 능력이 있는 자손을 낳을 수 있지만, 다른 집단과는 그렇게 할 수 없는 집단이다.</p>
      <p>개체군들이 <b>생식적으로 격리</b>되면 새로운 종이 생긴다. 격리 장벽은 다음과 같다.</p>
      <table class="data">
        <tr><th>접합 전</th><td>서식지, 시기, 구애 행동, 생식기의 구조적 불일치, 융합하지 않는 배우자</td></tr>
        <tr><th>접합 후</th><td>생존하지 못하는 잡종, 생식 능력이 없는 잡종(말과 당나귀 사이에서 태어난 노새), 자손이 번식에 실패하는 잡종</td></tr>
      </table>
      <p><b>이소적 종분화</b>, 그림 참조: 지리적 장벽이 한 개체군을 나눈다. 유전자 흐름이 없으므로 두 집단은 돌연변이, 부동, 선택에 의해 갈라진다. 장벽이 사라졌을 때 더 이상 교배하지 않으면 두 집단은 서로 다른 종이다.</p>
      <p><b>동소적 종분화</b>는 장벽 없이 일어난다. 식물에서는 감수 분열의 오류로 <b>배수체</b> 자손이 생길 수 있는데, 이 자손은 부모 종과 생식 능력이 있는 잡종을 만들 수 없어 한 세대 만에 새로운 종이 된다.</p>
      <p><b>진화의 속도.</b> <b>점진설</b>에서는 종이 느리고 꾸준하게 변한다. <b>단속 평형설</b>에서는 오랜 정체기가 급격한 변화로 깨진다. <b>적응 방산</b>은 새로운 서식지나 자원이 생길 때 하나의 조상에서 많은 종이 빠르게 나타나는 현상으로, 갈라파고스 핀치가 그 예이다.</p>`,
    cam: { target: [ST.spec, -0.9, 0.5], az: 4, el: 40, dist: 26.5 }, lit: 'barrier', look: {}, scene: 'spec',
    fig: "장벽이 개체군을 나눈다",
  },
  {
    kicker: '7.11', title: "개체군의 변이와 적응도", sub: "다양성은 개체군의 보험이다",
    body: `      <p class="lede">개체군의 유전적 변이는 환경 변화에서 얼마나 잘 살아남을 수 있는지를 결정한다. 선택은 이미 존재하는 대립유전자에만 유리하게 작용할 수 있다.</p>
      <p>그림에서는 마름병이 두 밭을 지나간다. 클론 밭에서는 모든 식물의 유전자형이 같아서 하나도 살아남지 못한다. 다양한 밭에서는 ${M.PLOT_N}그루 중 ${M.RESIST_N}그루가 저항성을 지니고 살아남아 밭을 다시 채운다.</p>
      <p>1840년대 아일랜드에서 이런 일이 일어났다. 재배된 감자는 클론으로 번식시킨 것이었고, 감자 마름병이 거의 모두를 죽여 기근이 발생했다.</p>
      <p><b>적합도</b>는 번식 성공도이다. 다른 개체와 비교하여, 살아남아 번식하는 자손을 몇 개체 남기는가를 뜻한다. 힘이나 수명이 아니다. <b>상대 적합도</b>는 각 유전자형의 성공도를 가장 높은 값으로 나눈 것이다.</p>
      <table class="data">
        <tr><th>유전자형</th>${Object.keys(M.FITX).map(g => `<td><i>${g}</i></td>`).join('')}</tr>
        <tr><th>자손 수</th>${Object.values(M.FITX).map(n => `<td>${n}</td>`).join('')}</tr>
        <tr><th>상대 적합도</th>${Object.values(M.FITX_W).map(w => `<td>${f2(w)}</td>`).join('')}</tr>
      </table>
      <p>적합도는 환경에 따라 달라진다. 말라리아가 흔한 곳에서는 낫 모양 적혈구 대립유전자에 대해 이형 접합인 사람이 말라리아에 저항성을 가져 적합도가 가장 높다. 말라리아가 없는 곳에서는 같은 대립유전자가 손해만 끼친다. 이러한 <b>이형 접합 우세</b>가 두 대립유전자를 개체군에 유지시킨다.</p>`,
    cam: { target: [ST.blight, -0.55, 0.5], az: 0, el: 30, dist: 25 }, lit: 'diverse', look: {}, scene: 'blight',
    fig: "클론 밭과 다양한 밭에 퍼지는 마름병",
  },
  {
    kicker: '7.12', title: "지구 생명의 기원", sub: "단순한 분자에서 세포로",
    body: `      <p class="lede">지구는 약 ${M.ORIGIN.earth}십억 년 전에 형성되었다. 지표면은 약 ${M.ORIGIN.hostile}십억 년 전까지 생명이 살기에 너무 가혹했고, 생명의 가장 오래된 화석 증거는 약 ${M.ORIGIN.fossil}십억 년 전의 것이다.</p>
      <p><b>생명 없이 생긴 유기 분자.</b> ${M.ORIGIN.year}년에 스탠리 밀러와 해럴드 유리는 메테인(CH<sub>4</sub>), 암모니아(NH<sub>3</sub>), 수소(H<sub>2</sub>)가 든 플라스크에 물을 끓여 보내고, 번개처럼 방전시킨 뒤 생성물을 냉각했다. 일주일 만에 아미노산이 생겼다. 이런 실험은 에너지가 주어지면 무기 분자로부터 유기 단위체가 생길 수 있음을 보여 준다.</p>
      <p>유기 분자는 심해 열수 분출구 근처에서 생겼거나 운석을 타고 왔을 수도 있다.</p>
      <p>단계를 나타낸 모형:</p>
      <table class="data">
        <tr><th>1</th><td>단위체의 비생물적 합성: 아미노산, 뉴클레오타이드</td></tr>
        <tr><th>2</th><td>단위체가 중합체로 결합함, 예를 들어 뜨거운 암석이나 점토 위에서</td></tr>
        <tr><th>3</th><td>중합체가 막에 둘러싸임: 내부 화학 반응을 가진 <b>원시 세포</b></td></tr>
        <tr><th>4</th><td>자기 복제하는 분자가 유전을 가능하게 함</td></tr>
      </table>
      <p><b>RNA 세계.</b> RNA는 정보를 저장하는 동시에 반응을 촉매할 수 있으므로(리보자임), DNA와 단백질이 그 역할을 넘겨받기 전에 최초의 유전 물질이었을 수 있다.</p>`,
    cam: { target: [ST.origin, 0.15, 0], az: -4, el: 3, dist: 28 }, lit: 'molecules', look: {}, scene: 'origin',
    fig: "밀러-유리 실험",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const mothNow = s => { const { k, u, held } = M.mothAt(s.c); return held || u >= 0.72 ? k + 1 : k; };
const drugNow = s => { const { k, u, held } = M.drugAt(s.c); return held || u >= 0.72 ? k + 1 : k; };
const selFacts = k => s => { const u = M.selU(s.c); return [['generation', `${M.selGen(s.c)}`], ...(k === 'directional' ? [["평균 이동", `${f2(M.SEL.shift * u)} SD`]] : k === 'stabilizing' ? [['spread', `처음의 ${f2(1 - (1 - M.SEL.narrow) * u)}배`]] : [["최댓값 위치", `±${f2(M.SEL.split * u)} SD`]])]; };
const hwFacts = s => { const G = M.hw(M.hwP(s.c)); return [['p', f2(G.p)], ['q', f2(G.q)], ['p²', f3(G.AA)], ['2pq', f3(G.Aa)], ['q²', f3(G.aa)]]; };
export const PLATES = {
  trunk: { text: "그을음으로 어두워진 나무껍질. 그 위에서는 밝은 나방은 새의 눈에 띄고 어두운 나방은 띄지 않는다. 어떤 색이 유리한지는 환경이 결정한다.", facts: () => [["세대마다 잡아먹힘", `밝은 나방 ${pc(Mo.s)}, 어두운 나방 없음`]] },
  moths: { text: "개체군. 색은 유전되며, 자손은 부모의 색을 물려받는다. 붉게 변하는 나방은 새에게 발견된 밝은 나방이고, 빈자리는 살아남은 나방의 자손이 채운다.", facts: s => { const g = mothNow(s); return [['generation', `${g}`], ['dark', `${M.MOTHS[g].n} of ${Mo.n}`], ['light', `${Mo.n - M.MOTHS[g].n}`]]; } },
  freq: { text: "세대별 어두운 나방의 비율. 회색: 모형이 예상한 값. 빨강: 이 나방들의 실제 값. 두 형태가 모두 흔할 때 증가가 가장 빠르다.", facts: s => { const g = mothNow(s); return [['generation', `${g}`], ["어두운 나방, 이곳", f2(M.MOTHS[g].n / Mo.n)], ["어두운 나방, 기댓값", f2(M.MOTH_F[g])]]; } },
  fitness: { text: "형질 값별 상대 적합도: 그 값을 가진 개체가 이 환경에서 얼마나 잘 살아남고 번식하는가. 선택은 개체군을 높은 부분 쪽으로 변화시킨다.", facts: () => [['scale', "판의 위쪽 = 가장 높은 적응도"]] },
  before: { text: "처음 형질의 분포: 대부분의 개체는 중간 근처에 있고, 양 극단에는 소수만 있다.", facts: () => [['shape', "종형 곡선"]] },
  directional: { text: "방향성 선택: 한쪽 극단이 유리하므로 분포 전체가 그쪽으로 이동한다.", facts: selFacts('directional') },
  stabilizing: { text: "안정화 선택: 중간값이 유리하고 양 극단은 불리하므로, 평균은 그대로인 채 변이가 줄어든다.", facts: selFacts('stabilizing') },
  disruptive: { text: "분열성 선택: 중간보다 양 극단이 유리하므로 개체군이 두 형태로 갈라진다.", facts: selFacts('disruptive') },
  crop: { text: "현재 세대 작물의 키 분포. 회색 선은 작물이 처음 시작한 지점이다.", facts: s => { const { k } = M.artAt(s.c); return [['generation', `${k}`], ['mean', `${M.ART_MEAN[k].toFixed(1)} cm`], ["퍼짐(표준편차)", `${A.sd} cm`]]; } },
  chosen: { text: `가장 큰 ${pc(A.keep)}를 부모로 남긴다. 이들만 번식하고 나머지는 제외된다.`, facts: s => { const { k } = M.artAt(s.c); return [['cut-off', `${M.artCut(k).toFixed(1)} cm`], ["부모 평균", `${(M.ART_MEAN[k] + M.ART_GAIN).toFixed(1)} cm`], ["자손 평균", `${M.ART_MEAN[Math.min(k + 1, A.gens)].toFixed(1)} cm`]]; } },
  mean: { text: "작물의 평균 키. 세대마다 부모가 가진 이점의 절반, 즉 유전되는 절반만큼 증가한다.", facts: s => { const { k } = M.artAt(s.c); return [['mean', `${M.ART_MEAN[k].toFixed(1)} cm`], ["세대당 증가량", `${(A.pass * M.ART_GAIN).toFixed(1)} cm`]]; } },
  small: { text: `${M.DRIFT.small}개체로 이루어진 여섯 개체군(${2 * M.DRIFT.small}개의 유전자 사본). 우연만으로 p가 오르내리다가 대립유전자가 고정(p = 1)되거나 사라진다(p = 0).`, facts: s => { const g = Math.floor(M.driftGen(s.c)); return [['generation', `${g}`], ["고정 또는 소실", `${M.nFixed(M.DRIFT_SMALL, g)} of ${M.DRIFT.lines}`], ["처음 도달한 세대", `${Math.min(...smallFix)}`]]; } },
  large: { text: `${M.DRIFT.large}개체로 이루어진 여섯 개체군. 같은 우연이라도 훨씬 많은 개체에 걸쳐 평균되면 p는 조금만 움직인다.`, facts: s => { const g = Math.floor(M.driftGen(s.c)); return [['generation', `${g}`], ["p의 범위", `${f2(Math.min(...M.DRIFT_LARGE.map(l => l[g])))} to ${f2(Math.max(...M.DRIFT_LARGE.map(l => l[g])))}`]]; } },
  pool: { text: "유전자풀: 배우자 속 대립유전자 빈도. 빨강은 A(p), 파랑은 a(q)이고 p + q = 1이다. 위쪽은 정자, 옆쪽은 난자이다.", facts: hwFacts },
  AA: { text: "동형 접합 우성: A 정자가 A 난자를 만난다, p × p.", facts: hwFacts },
  Aa: { text: "이형 접합: A 정자와 a 난자, 또는 a 정자와 A 난자. 각각 pq인 두 직사각형: 2pq.", facts: hwFacts },
  aa: { text: "동형 접합 열성: q × q. a가 열성일 때 눈으로 셀 수 있는 유일한 유전자형이므로 문제는 여기서 시작한다.", facts: hwFacts },
  humerus: { text: "상완골: 이 포유류들의 앞다리에 모두 있는 뼈 하나로, 팔다리의 기능과 상관없이 존재한다.", facts: s => { const L = M.limbAt(s.c); return [['now', L.name], ['use', (L.u < 0.5 ? L.from : L.to).use]]; } },
  forearm: { text: "요골과 척골: 두 개의 아래팔뼈로, 박쥐의 날개에서는 길고 고래의 지느러미에서는 짧고 넓다.", facts: s => [['now', M.limbAt(s.c).name]] },
  wrist: { text: "손목뼈인 수근골은 모든 팔다리에서 같은 위치에 있다.", facts: s => [['now', M.limbAt(s.c).name]] },
  digits: { text: "중수골과 지골: 다섯 개의 손가락뼈. 박쥐에서는 길게 퍼져 날개를 지탱하고, 고양이 발에서는 짧다.", facts: s => [['now', M.limbAt(s.c).name]] },
  membrane: { text: "인지질 이중층인 원형질막이 모든 세포를 둘러싼다. 식물 세포와 세균에는 서로 다른 물질로 이루어진 세포벽도 있다.", facts: () => [['in', "셋 모두"]] },
  dna: { text: "DNA는 세 가지 모두의 유전 물질이다. 세균의 염색체는 하나이고 고리 모양이며 세포질에 있다. 진핵생물의 염색체는 선형이고 핵 안에 있다.", facts: () => [['DNA', "셋 모두"], ['nucleus', "진핵생물만"]] },
  organelles: { text: "미토콘드리아, 막으로 둘러싸인 세포 소기관. 진핵생물에는 있고 세균에는 없다. 모든 진핵생물이 하나의 조상을 공유한다는 증거이다.", facts: () => [['in', "식물 세포와 동물 세포"]] },
  ribo: { text: "리보솜은 모든 살아 있는 세포에서 같은 유전 암호를 읽어 mRNA를 단백질로 번역한다.", facts: () => [['bacterium', `${M.CELLS.ribo[0]} shown`], ['plant', `${M.CELLS.ribo[1]} shown`], ['animal', `${M.CELLS.ribo[2]} shown`]] },
  ancestor: { text: "공통 조상과 거기서 갈라진 계통들. 진핵생물끼리는 세균과보다 더 최근의 공통 조상을 공유한다.", facts: () => [["모두에게 유전됨", "DNA, 유전 암호, 리보솜, 막"]] },
  dish: { text: "한천 배양 접시. 매 회차마다 항생제를 넣었다가 씻어 내면 살아남은 세균이 다시 자란다.", facts: () => [['cells', `${Dr.n}`]] },
  colony: { text: "세균. 회색 세포는 감수성이고, 빨간 세포는 앞서 돌연변이로 생긴 저항성 대립유전자를 지닌다. 분열하는 세포는 자신의 유형을 물려준다.", facts: s => { const k = drugNow(s); return [['round', `${k}`], ['resistant', `${M.BUGS[k].n} of ${Dr.n}`], ['expected', pc(M.DRUG_F[k])]]; } },
  drug: { text: `항생제는 매 회차 감수성 세포의 ${pc(Dr.kill)}를 죽이고 저항성 세포는 죽이지 않는다. 항생제는 선택할 뿐 돌연변이를 일으키지 않는다.`, facts: () => [['kills', `감수성 세포의 ${pc(Dr.kill)}`]] },
  stem: { text: "표범으로 이어지는 계통과 다른 계통이 갈라져 나온 마디. 각 마디는 공통 조상이다.", facts: s => [["도달 시간", `${f2(M.treeS(s.c) / M.TREE.top)} 지점`]] },
  outgroup: { text: "창고기: 척추가 없는 척삭동물. 외집단으로서 파생 형질이 하나도 없으므로 각 형질의 조상 상태를 보여 준다.", facts: () => [["파생 형질", "5개 중 0개"]] },
  branches: { text: "가지 끝의 분류군은 모두 현존하는 집단이다. 참치와 표범은 똑같이 현대적이다. 계통수는 계통이 얼마나 오래전에 갈라졌는지를 나타내며, 어느 쪽이 더 고등한지를 나타내지 않는다.", facts: () => M.TAXA.slice(1).map((t, i) => [t, `5개 형질 중 ${i + 1}개`]) },
  traits: { text: "공유 파생 형질. 각각은 그것을 가진 분기군 아래의 가지에서 한 번 얻어졌다.", facts: () => M.TRAITS.map((t, i) => [t, M.TAXA.slice(i + 1).join(', ')]) },
  popA: { text: "서쪽 절반. 동쪽으로부터 유전자 흐름이 없으므로 자체 돌연변이, 부동, 선택에 의해 한 방향으로 변한다(빨강).", facts: s => [['now', M.specAt(s.c).phase]] },
  popB: { text: "동쪽 절반. 자기 나름의 방식으로 변한다(파랑).", facts: s => [['now', M.specAt(s.c).phase]] },
  barrier: { text: "동물이 건널 수 없는 강: 유전자 흐름이 없다. 강이 사라지면 두 집단은 만나도 더 이상 교배하지 않는다. 두 종이 된 것이다.", facts: s => [['barrier', `${pc(M.specAt(s.c).wall)} up`], ['divergence', pc(M.specAt(s.c).div)]] },
  mono: { text: "클론 밭: 모든 식물의 유전자형이 같으므로 하나를 죽이는 병원체는 모두를 죽인다.", facts: () => [['resistant', `${M.PLOT_N} 중 0`]] },
  diverse: { text: "다양한 밭: 유전자형이 서로 다르다. 일부(파랑)는 저항성을 지니므로 개체군은 마름병에서 살아남는다.", facts: () => [['resistant', `${M.RESIST_N} of ${M.PLOT_N}`]] },
  blight: { text: "병원체의 전선. 저항성 대립유전자가 없는 식물만 죽인다.", facts: s => [["들판 전체에 걸쳐", pc(M.clamp01(M.blightAt(s.c).front))]] },
  ocean: { text: "끓이는 플라스크는 초기 바다를 나타냈다. 가열하면 수증기가 기체 플라스크로 들어갔다.", facts: () => [['contents', 'water']] },
  atmosphere: { text: "기체 플라스크: 메테인, 암모니아, 수소와 수증기가 든 환원성 대기. 전극 사이의 불꽃이 번개처럼 에너지를 공급했다.", facts: () => [['gases', "CH₄, NH₃, H₂, H₂O"], ['energy', "전기 불꽃"]] },
  condenser: { text: "응축기는 기체를 식혀 물과 새로 생긴 분자가 비처럼 액체로 다시 떨어지게 했다.", facts: () => [['role', 'cooling']] },
  trap: { text: "여기에서 시료를 채취했다. 시료에는 처음에는 없던 아미노산과 그 밖의 유기 화합물이 들어 있었다.", facts: () => [['found', "아미노산"]] },
  molecules: { text: "분자가 순환하는 모습. 회색: 처음의 기체와 물. 빨강: 방전에서 만들어져 물속으로 내려온 유기 분자.", facts: () => [['experiment', `${M.ORIGIN.year}`]] },
};
