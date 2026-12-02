// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(x)); return `${(x / 10 ** e).toFixed(n - 1)} × 10<sup>${e}</sup>`; };
const pct = x => `${Math.round(x * 100)}%`;
const CG = M.chargaff(30);

export const PAGES = [
  {
    kicker: "3장", title: "DNA와 DNA 복제", sub: "이중 나선 복사하기",
    body: `
      <p class="lede">유전자는 DNA의 한 구간이며, DNA는 네 가지 염기의 배열 순서로 정보를 담는다. 그 구조를 보면 이 정보가 어떻게 복사되는지 한눈에 알 수 있다.</p>
      <p>이 단원은 유전자가 DNA로 이루어져 있음을 보여 준 실험에서 시작하여, 이중 나선, 그것이 어떻게 복사되는지 보여 준 실험, 복제 분기점의 효소 장치, 작업의 규모, 그리고 염색체 끝이 가진 특수한 문제를 차례로 다룬다.</p>`,
    cam: { target: [ST.helix, 0, 0], az: -14, el: 10, dist: 22 }, lit: 'pairs', look: {}, scene: 'helix',
    fig: "이중 나선",
  },
  {
    kicker: '3.1', title: "유전 물질", sub: "단백질일까, DNA일까?",
    body: `
      <p class="lede">염색체는 DNA와 단백질로 이루어져 있다. 1940년대까지 대부분의 생물학자는 단백질에 걸었다. 아미노산 20종이 염기 4종보다 더 풍부한 문자 체계로 보였기 때문이다.</p>
      <table class="data">
        <tr><th>연도</th><th>누가</th><th>발견</th></tr>
        ${M.HISTORY.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}
      </table>
      <p><b>그리피스</b>는 생쥐에 폐렴구균을 주사했다. 살아 있는 매끈한(S) 균은 생쥐를 죽였고, 살아 있는 거친(R) 균이나 열로 죽인 S균은 죽이지 못했다. 그러나 열로 죽인 S균을 살아 있는 R균과 섞으면 생쥐가 죽었고, 죽은 생쥐에서 살아 있는 S균이 다시 나왔다. 죽은 세포의 어떤 물질이 R 균주를 유전적으로 <b>형질 전환</b>시킨 것이다.</p>
      <p><b>에이버리, 매클라우드, 매카티</b>는 형질 전환 물질을 정제한 뒤 분자 종류를 하나씩 파괴했다. 단백질이나 RNA를 파괴하는 효소는 그 활성을 없애지 못했고, DNase는 없앴다.</p>
      <p><b>허시와 체이스</b>는 그림에서처럼 파지 T2를 두 가지 방법으로 표지했다. <sup>35</sup>S와 함께 기른 파지는 단백질이 표지된다(DNA에는 황이 없다). <sup>32</sup>P와 함께 기른 파지는 DNA가 표지된다(대부분의 단백질에는 인이 없다). 파지가 세균을 감염시킨 뒤 가정용 믹서로 껍질을 떼어 냈다. <sup>35</sup>S는 대부분 빈 껍질과 함께 액체에 남았고, <sup>32</sup>P는 세포 안으로 들어갔으며 이어서 새 파지가 만들어졌다. 세포 안으로 들어가 새 파지를 만들도록 지시하는 것은 DNA이다.</p>`,
    cam: { target: [ST.phage, -0.2, 0], az: 0, el: 3, dist: 22 }, lit: 'phageDNA', look: {}, scene: 'phage',
    fig: "DNA는 들어가고 껍질은 밖에 남는다",
  },
  {
    kicker: '3.2', title: "이중 나선", sub: "왓슨, 크릭, 프랭클린, 윌킨스",
    body: `
      <p class="lede">1953년 제임스 왓슨과 프랜시스 크릭은 로절린드 프랭클린과 모리스 윌킨스의 X선 회절 사진, 그리고 어윈 샤가프의 염기 분석 결과를 바탕으로 이 구조를 제안했다.</p>
      <p>각 가닥은 뉴클레오타이드의 사슬이다. 뉴클레오타이드는 디옥시리보스 당, 인산, 그리고 네 가지 염기 중 하나로 이루어진다. 염기는 퓨린인 아데닌(A)과 구아닌(G), 피리미딘인 티민(T)과 사이토신(C)이다. 인산 다이에스터 결합이 한 당의 3′ 탄소와 다음 당의 5′ 탄소를 연결하므로, 한 가닥에는 방향이 있다. 5′에서 3′ 방향이다.</p>
      <p>두 가닥은 염기를 안쪽에 두고 서로 감기며 <b>역평행</b>을 이룬다. A는 T와 수소 결합 두 개로, G는 C와 수소 결합 세 개로 짝을 이룬다. 퓨린은 언제나 피리미딘과 마주 보므로 나선의 지름은 항상 ${M.HELIX.diameter} nm이다. B-DNA는 한 바퀴에 염기쌍이 약 ${M.HELIX.turn}개 있고, 염기쌍 사이 간격은 ${M.HELIX.rise} nm, 한 바퀴의 길이는 ${f(M.PITCH)} nm이다.</p>
      <p>이러한 짝짓기로 <b>샤가프 법칙</b>이 설명된다. 이중 가닥 DNA에서는 A = T이고 G = C이다. 어떤 유전체에서 A가 ${CG.A}%이면 T는 ${CG.T}%, G는 ${CG.G}%, C는 ${CG.C}%이다. (단일 가닥 바이러스는 이 법칙을 따르지 않아도 된다.)</p>
      <p>그림의 가닥 5′-${M.HELIX.seq}-3′은 G + C가 ${pct(M.gc(M.HELIX.seq))}이며, 짝 가닥과 수소 결합 ${M.hbonds(M.HELIX.seq)}개로 붙어 있다. G + C가 많을수록 결합이 많아지고, 두 가닥을 분리하는 데 필요한 온도도 높아진다.</p>
      <p>사람 세포의 유전체 한 벌에는 염기쌍이 ${sci(M.HUMAN_BP)}개 있고, 염기쌍 하나의 간격이 ${M.HELIX.rise} nm이므로 길이는 약 ${f(M.HUMAN_M, 1)} m이다. 세포에는 유전체가 두 벌 있으므로 약 2 m가 되며, 이것이 지름 몇 마이크로미터의 핵 안에 들어 있다.</p>
      <p>왓슨과 크릭은 유명한 절제된 문장으로 논문을 끝맺었다. 이 짝짓기는 “유전 물질의 복제 방식을 곧바로 시사한다”는 것이다.</p>`,
    cam: { target: [ST.helix, 0, 0], az: 0, el: 4, dist: 20 }, lit: 'backbone', look: {}, scene: 'helix',
    fig: "역평행 가닥, 짝지은 염기",
  },
  {
    kicker: '3.3', title: "반보존적 복제", sub: "메셀슨과 스탈, 1958",
    body: `
      <p class="lede">각 가닥이 주형이라면, 새 이중 나선은 옛 가닥 하나를 간직하고 새 가닥 하나를 얻어야 한다. 매슈 메셀슨과 프랭클린 스탈은 질소 동위 원소로 이를 검증했다.</p>
      <p>이들은 <i>E. coli</i>를 <sup>15</sup>N에서 여러 세대 키워 DNA 전체를 무겁게 만든 뒤 <sup>14</sup>N 배지로 옮기고, 세대마다 시료를 얻었다. 염화 세슘 밀도 기울기에서 원심 분리하면 DNA는 자신의 밀도와 같은 위치에 가라앉는다. 무거운 DNA는 ${M.MS.rho.heavy} g/cm³, 가벼운 DNA는 ${M.MS.rho.light}에 위치한다.</p>
      <table class="data">
        <tr><th>세대</th><th>무거운 것</th><th>중간</th><th>가벼운 것</th></tr>
        ${[0, 1, 2, 3, 4].map(n => { const s = M.semi(n); return `<tr><td>${n}</td><td>${pct(s.heavy)}</td><td>${pct(s.hybrid)}</td><td>${pct(s.light)}</td></tr>`; }).join('')}
      </table>
      <p>한 세대 뒤에는 ${M.MS.rho.hybrid}의 중간 위치에 띠가 하나만 나타났다. 모든 분자가 절반은 옛 것, 절반은 새 것이었다. 두 세대 뒤에는 절반이 중간, 절반이 가벼운 DNA였다. <i>n</i> ≥ 1세대 뒤 중간 DNA의 비율은 2/2<sup><i>n</i></sup>이다. 처음의 두 가닥은 사라지지 않으며 다시 서로 짝을 이루는 일도 없기 때문이다.</p>
      <p>경쟁 가설은 맞지 않는다. <b>보존적</b> 복제(옛 나선이 그대로 유지됨)라면 한 세대 뒤에 중간 띠 없이 무거운 띠와 가벼운 띠가 나타날 것이다. <b>분산적</b> 복제(각 가닥에 옛 부분과 새 부분이 섞임)라면 세대마다 띠가 하나만 나타나며 그 위치가 점점 가벼운 쪽으로 옮겨 갈 뿐, 두 띠로 갈라지지 않을 것이다. 두 번째 세대가 이 가설을 배제한다.</p>`,
    cam: { target: [ST.ms, 0, 0], az: 0, el: 3, dist: 21 }, lit: 'bands', look: {}, scene: 'ms',
    fig: "무거운 것, 중간, 가벼운 것",
  },
  {
    kicker: '3.4', title: "복제 분기점", sub: "선도 가닥과 지연 가닥",
    body: `
      <p class="lede">DNA 중합효소는 3′ 끝에만 뉴클레오타이드를 더할 수 있으므로 새 가닥은 5′ → 3′ 방향으로 자라며, 아무것도 없는 상태에서 가닥을 시작할 수도 없다. 이 두 규칙 때문에 복제 분기점의 두 가닥은 서로 다른 방식으로 만들어진다.</p>
      <p><b>헬리케이스</b>가 부모 나선을 풀고, 단일 가닥 결합 단백질이 두 가닥이 떨어져 있게 하며, 분기점 앞쪽의 <b>토포아이소머레이스</b>는 DNA를 자르고 다시 이어 꼬임을 풀어 준다.</p>
      <p><b>프라이메이스</b>는 짧은 RNA <b>프라이머</b>를 만들어 중합효소에 3′ 끝을 제공한다. 그러면 <b>선도 가닥</b>은 프라이머 하나에서 시작하여 분기점 쪽을 향해 연속적으로 자란다.</p>
      <p>다른 주형은 반대 방향으로 놓여 있다. 이 주형에서 만들어지는 새 가닥인 <b>지연 가닥</b>은 조각으로 합성된다. 각 조각은 분기점 가까이에서 새 프라이머로 시작하여 분기점에서 멀어지는 방향으로 연장되며, 이 조각이 <b>오카자키 절편</b>이다. 길이는 세균에서 ${M.OKAZAKI.bacteria[0]}–${big(M.OKAZAKI.bacteria[1])}개 뉴클레오타이드, 진핵생물에서 ${M.OKAZAKI.eukaryotes[0]}–${M.OKAZAKI.eukaryotes[1]}개 뉴클레오타이드이다.</p>
      <p><i>E. coli</i>에서는 DNA 중합효소 III이 두 가닥을 모두 만들고, DNA 중합효소 I이 각 RNA 프라이머를 DNA로 바꾸며, <b>DNA 연결효소</b>가 절편 사이의 끊어진 곳을 이어 붙인다.</p>
      <table class="data">
        <tr><th>효소</th><th>역할</th></tr>
        <tr><td>헬리케이스</td><td>두 가닥을 분리한다</td></tr>
        <tr><td>토포아이소머레이스</td><td>분기점 앞쪽의 과도한 꼬임을 풀어 준다</td></tr>
        <tr><td>프라이메이스</td><td>RNA 프라이머를 만든다</td></tr>
        <tr><td>DNA 중합효소 III</td><td>프라이머를 5′ → 3′ 방향으로 연장하고 교정한다</td></tr>
        <tr><td>DNA 중합효소 I</td><td>프라이머를 제거하고 그 틈을 DNA로 메운다</td></tr>
        <tr><td>DNA 연결효소</td><td>오카자키 절편을 이어 붙인다</td></tr>
      </table>`,
    cam: { target: [ST.fork, -1.4, 0], az: 0, el: 3, dist: 29 }, lit: 'lagging', look: {}, scene: 'fork',
    fig: "연속적으로, 그리고 조각으로",
  },
  {
    kicker: '3.5', title: "복제 시작점과 속도", sub: "하나일 수도, 수만 개일 수도 있는 복제 시작점",
    body: `
      <p class="lede">복제는 <b>복제 시작점</b>에서 출발하여 양쪽 방향으로 진행하므로, 시작점 하나마다 복제 분기점이 두 개 생긴다.</p>
      <p><i>E. coli</i> 염색체는 염기쌍 ${big(M.ECOLI.bp)}개로 이루어진 원형이며 복제 시작점은 <i>oriC</i> 하나이다. 각각 초당 약 ${big(M.ECOLI.fork)}개 뉴클레오타이드를 합성하는 두 분기점이 그 반대편에서 만난다.</p>
      <div class="eq">${tex(String.raw`t = \frac{${(M.ECOLI.bp / 1e6).toFixed(2)} \times 10^{6}}{2 \times ${M.ECOLI.fork}\ \text{s}^{-1}} \approx ${Math.round(M.ECOLI_S / 60)}\ \text{min}`)}</div>
      <p>그런데도 영양이 풍부한 배지에서 <i>E. coli</i>는 20분 정도마다 분열한다. 앞선 복제가 끝나기 전에 <i>oriC</i>에서 새 복제를 시작하기 때문이다.</p>
      <p>사람의 2배체 세포에는 염기쌍이 약 ${sci(M.HUMAN.bp)}개 있고, 복제 분기점은 더 느려서 초당 최대 약 ${M.HUMAN.fork}개 뉴클레오타이드를 합성한다. 복제 시작점이 하나뿐이라면 복사에 걸리는 시간은 다음과 같다.</p>
      <div class="eq">${tex(String.raw`\frac{${(M.HUMAN.bp / 1e9).toFixed(1)} \times 10^{9}}{2 \times ${M.HUMAN.fork}\ \text{s}^{-1}} = ${(M.HUMAN_ONE / 1e7).toFixed(1)} \times 10^{7}\ \text{s}`)}</div>
      <p>즉 약 ${f(M.HUMAN_ONE / 3.156e7, 1)}년이다.</p>
      <p>S기는 약 8시간 걸린다. 모든 복제 시작점이 동시에 작동한다고 해도 ${big(Math.ceil(M.HUMAN_MIN_ORIGINS / 50) * 50)}개가 넘는 시작점이 필요하다. 사람 세포에는 수만 개가 있다. 그림처럼 복제 거품이 커지다가 서로 합쳐진다.</p>`,
    cam: { target: [ST.ori, 0, 0], az: 0, el: 3, dist: 23 }, lit: 'linear', look: {}, scene: 'ori',
    fig: "시작점이 하나인 원, 여러 개인 선",
  },
  {
    kicker: '3.6', title: "텔로미어", sub: "말단 복제 문제",
    body: `
      <p class="lede">선형 염색체의 맨 끝에서는 지연 가닥의 마지막 프라이머 뒤에 그것을 대체할 DNA가 없다. 복제가 한 번 일어날 때마다 새 가닥은 주형보다 조금씩 짧아진다.</p>
      <p>염색체 끝은 <b>텔로미어</b>로 덮여 있다. 텔로미어는 짧은 반복 서열이 수천 번 되풀이된 것으로, 사람에서는 5′-${M.TELO.repeat}-3′이며 길이는 약 ${M.TELO.kb[0]}–${M.TELO.kb[1]} kb이고 3′ 돌출 말단으로 끝난다. 텔로미어는 완충 역할을 하여 유전자 대신 줄어들며, 여기에 결합한 단백질은 염색체 끝이 끊어진 염색체로 오인되지 않게 한다.</p>
      <p>1984년 엘리자베스 블랙번과 캐럴 그라이더가 발견한 <b>텔로머레이스</b>는 텔로미어를 복원한다. 텔로머레이스는 자신의 RNA 주형을 지니고 있는 역전사효소로, 사람에서 이 주형은 3′-${M.TELO.template}-5′이다. 주형을 돌출 말단과 짝짓고 3′ 끝에 반복 서열 하나를 더한 뒤 미끄러져 이동하여 이를 되풀이한다. 그러면 프라이메이스와 중합효소가 반대쪽 가닥을 채울 수 있다.</p>
      <p>생식세포와 줄기세포는 텔로머레이스를 활성 상태로 유지하지만, 대부분의 체세포는 그렇지 않아 분열할 때마다 텔로미어가 짧아진다. 배양한 사람 세포는 약 ${M.TELO.hayflick[0]}–${M.TELO.hayflick[1]}번 분열한 뒤 분열을 멈춘다(헤이플릭 한계). 암의 약 85–90%에서는 텔로머레이스가 다시 켜지며, 이것이 종양이 이 한계를 벗어나는 한 가지 방법이다.</p>`,
    cam: { target: [ST.telo, 0.3, 0], az: 0, el: 3, dist: 22 }, lit: 'telomerase', look: {}, scene: 'telo',
    fig: "텔로머레이스가 TTAGGG를 더한다",
  },
];

export const PLATES = {
  backbone: { text: "서로 반대 방향으로 달리는 두 당-인산 뼈대: 하나는 왼쪽에서 오른쪽으로 5′→3′, 다른 하나는 3′→5′이다.", facts: () => [["한 바퀴당 염기쌍 수", `${M.HELIX.turn}`], ['rise', `염기쌍당 ${M.HELIX.rise} nm`], ['diameter', `${M.HELIX.diameter} nm`]] },
  pairs: { text: "염기쌍: A(빨강)와 T(파랑), G(검정)와 C(회색). 퓨린은 언제나 피리미딘과 마주 본다.", facts: () => [["G + C", pct(M.gc(M.HELIX.seq))], ["수소 결합", `${M.hbonds(M.HELIX.seq)}`], ["A–T, G–C", "결합 2개와 3개"]] },
  bacterium: { text: "파지 T2의 공격을 받는 E. coli 세포.", facts: () => [["감염 후 안쪽", '³²P'], ["믹서 처리 후 바깥쪽", "대부분의 ³⁵S"]] },
  coat: { text: "파지의 단백질 껍질. 한 실험에서 ³⁵S로 표지했다. DNA를 주입한 뒤 밖에 남으며, 믹서가 이를 떼어 낸다.", facts: () => [["표지 물질", "³⁵S(메싸이오닌, 시스테인의 황)"]] },
  phageDNA: { text: "파지 DNA. 다른 실험에서 ³²P로 표지했다. 세포 안으로 들어가 새 파지를 만들도록 지시한다.", facts: () => [["표지 물질", "³²P(인산 뼈대)"]] },
  tube: { text: "염화 세슘이 든 원심 분리관. 고속으로 회전시키면 밀도 기울기가 생기고, DNA는 자신의 밀도와 같은 위치에 가라앉는다.", facts: () => Object.entries(M.MS.rho).map(([k, v]) => [k, `${v} g/cm³`]) },
  bands: { text: "각 DNA 띠와 그 속의 이중 가닥: ¹⁵N 가닥은 파랑, ¹⁴N 가닥은 빨강. 띠의 두께는 DNA의 비율이다.", facts: s => { const n = M.genAt(s.c), r = M.semi(n); return [['generation', `${n}`], ['heavy', pct(r.heavy)], ['hybrid', pct(r.hybrid)], ['light', pct(r.light)]]; } },
  templates: { text: "복제 분기점에서 풀린 두 부모 가닥. 각각이 복사되며, 3′ 끝과 5′ 끝은 서로 반대 방향을 향한다.", facts: () => [["새 가닥이 자라는 방향", "5′ → 3′ 방향만"]] },
  leading: { text: "선도 가닥. 프라이머 하나에서 시작하여 분기점 쪽으로 연속적으로 만들어진다.", facts: s => [['made', `${Math.round(100 * (M.leadTip(M.phase(s.c, M.FORK.run)) - M.FORK.left) / (M.FORK.knee - 0.2 - M.FORK.left))}%`]] },
  lagging: { text: "지연 가닥. 분기점에서 멀어지는 방향으로 오카자키 절편으로 만들어지며, 각 절편은 자기 프라이머에서 시작하고 나중에 연결효소가 이어 붙인다.", facts: () => [['bacteria', `${M.OKAZAKI.bacteria.join('–')} nt`], ['eukaryotes', `${M.OKAZAKI.eukaryotes.join('–')} nt`]] },
  primers: { text: "RNA 프라이머(파랑). 프라이메이스가 만든 몇 개의 RNA 뉴클레오타이드이다. 나중에 DNA 중합효소 I이 이를 DNA로 바꾼다.", facts: () => [["만드는 곳:", 'primase'], ["제거하는 효소", "DNA 중합효소 I"]] },
  enzymes: { text: "헬리케이스(분기점의 고리), 토포아이소머레이스(그 앞쪽), 연결효소(절편을 잇는 검은 점).", facts: () => [['helicase', 'unwinds'], ['topoisomerase', "꼬임을 풀어 줌"], ['ligase', "끊어진 곳을 이음"]] },
  circle: { text: "세균의 염색체: 원 하나, 복제 시작점 하나. 두 분기점이 원을 따라 돌아 종결 부위에서 만난다.", facts: () => [["E. coli", `${big(M.ECOLI.bp)} bp`], ['time', `≈ ${Math.round(M.ECOLI_S / 60)}분`]] },
  linear: { text: "진핵생물 염색체의 한 구간. 복제 시작점 네 개가 서로 다른 때에 작동하며, 복제 거품이 커지다가 합쳐진다.", facts: () => [["시작점 하나, 사람", `≈ ${f(M.HUMAN_ONE / 3.156e7, 1)}년`], ["필요한 복제 시작점 수", `> ${big(Math.ceil(M.HUMAN_MIN_ORIGINS / 50) * 50)}`]] },
  chromEnd: { text: "염색체의 끝: 3′로 끝나는 가닥이 돌출되어 있고, 다른 가닥은 마지막 프라이머가 제거되면 완성할 수 없다.", facts: () => [["사람의 반복 서열", `5′-${M.TELO.repeat}-3′`], ['length', `${M.TELO.kb.join('–')} kb`]] },
  telomerase: { text: "텔로머레이스: 단백질(역전사효소)과 RNA. RNA는 돌출 말단과 짝을 이루며 새 반복 서열의 주형이 된다.", facts: () => [["RNA 주형", `3′-${M.TELO.template}-5′`]] },
  newRepeats: { text: "텔로머레이스가 한 번에 뉴클레오타이드 하나씩 더한 반복 서열, TTAGGG가 계속 되풀이된다.", facts: s => [["추가된 반복 서열", `${Math.floor(M.teloAdded(M.phase(s.c, M.TELO.run)))}`]] },
};
