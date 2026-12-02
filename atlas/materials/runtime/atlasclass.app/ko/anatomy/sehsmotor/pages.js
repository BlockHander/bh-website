// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';
import { tex } from '../engine/tex.js';

const f = M.f;
const hickN = s => Math.round(M.hickN(M.U(s, 'hick')));
const sessions = s => M.SESSIONS * 0.999 * M.smooth(0.04, 0.88, M.U(s, 'stages'));

export const PAGES = [
  {
    kicker: "13장", title: "운동 학습", sub: "기술과 능력",
    body: `
      <p class="lede">운동 학습은 연습과 경험으로 생기는, 기능을 수행하는 능력의 비교적 영속적인 변화입니다. 기능과, 그 바탕이 되는 능력을 구별하는 데서 시작합니다.</p>
      <ul>
        <li><b>능력</b>은 물려받는 비교적 안정된 특성으로 수행의 바탕이 됩니다. 협응력, 균형, 반응 시간, 파워, 유연성, 손 기민성이 그 예입니다. 능력은 대체로 청소년기에 정해집니다.</li>
        <li><b>기능</b>은 배우는 것입니다. 목표를 가지고 가장 효율적으로, 가장 적은 시간과 에너지로 하는 움직임입니다. 숙련된 수행은 일관되고, 매끄럽고, 통제되며, 적응력이 있습니다.</li>
      </ul>
      <p>각 기능은 여러 능력을 바탕으로 합니다. 그림에서는 기능마다 필요한 능력이 켜집니다.</p>
      ${tbl(['skill', "기술이 바탕으로 삼는 능력"], M.SKILLS.map(s => [s.name, s.uses.map(k => M.ABILITIES[k].toLowerCase()).join(', ')]))}
      <p>같은 연습을 한 두 사람도 능력이 다르면 다른 수준에 이를 수 있습니다. 또 능력이 높은 사람도 기능은 배워야 합니다. 재능 발굴 프로그램은 어린 선수의 능력을 검사해 어떤 종목이 맞는지 가늠합니다.</p>
      <p>기능에는 <b>운동</b>(움직임), <b>지각</b>(경기 읽기), <b>인지</b>(전술 결정)가 있고, 스포츠에서 가장 흔한 것은 셋이 한꺼번에 쓰이는 <b>지각-운동</b> 기능입니다.</p>`,
    cam: { target: [ST.ability - 1, 4.8, 0], az: -6, el: 8, dist: 54 }, lit: 'skill0', look: {}, scene: 'ability',
    fig: "능력이 기술의 바탕이 됩니다",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "기술 분류하기", sub: "네 가지 연속체",
    body: `
      <p class="lede">기능은 상자가 아니라 두 극단 사이의 선인 연속선으로 분류합니다. 대부분의 기능이 그 중간 어딘가에 놓이기 때문입니다. 기능이 어디에 놓이는지에 따라 코치가 가르치는 방법이 달라집니다.</p>
      ${tbl(['continuum', "…에서 …까지", "측정하는 것"], M.CONTINUA.map(c => [c.name, `${c.ends[0]}${c.mid ? ` – ${c.mid}` : ''} – ${c.ends[1]}`, c.is]))}
      <ul>
        <li><b>개방-폐쇄</b>: 개방 기능은 변하는 환경에서 하며 적응해야 합니다(경기 중 패스). 폐쇄 기능은 안정된 환경에서 매번 같게 합니다(자유투).</li>
        <li><b>단속-순차-연속</b>: 단속 기능은 시작과 끝이 분명합니다(킥). 순차 기능은 단속 기능이 사슬처럼 이어진 것입니다(세단뛰기, 체조 루틴). 연속 기능은 시작과 끝이 분명하지 않습니다(달리기, 수영).</li>
        <li><b>대근-소근</b>: 큰 근육군을 쓰는 것(전력 질주) 또는 작고 정밀한 움직임(다트 던지기).</li>
        <li><b>외적 조절-자기 조절</b>: 환경이 타이밍을 정하는 것(서브 받아치기) 또는 수행자가 정하는 것(서브 넣기).</li>
      </ul>
      <p>그림은 여섯 가지 기능을 차례로 네 연속선 모두에 놓아 보여 줍니다. 개방적이고 외적으로 조절되는 기능에는 변화를 준 연습과 판단 훈련이, 폐쇄적이고 자기 조절적인 기능에는 정해진 기술을 반복하는 연습이 알맞습니다.</p>`,
    cam: { target: [ST.classify, 5.0, 0], az: -6, el: 8, dist: 56 }, lit: 'marker', look: {}, scene: 'classify',
    fig: "네 연속체 위의 기술",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "정보 처리 모형", sub: "입력, 결정, 출력, 피드백",
    body: `
      <p class="lede">정보 처리 모형은 수행자를 컴퓨터처럼 다룹니다. 정보가 들어오고, 처리되고, 움직임이 나갑니다. 이 모형은 결정에 왜 시간이 걸리는지, 실수가 어떻게 생기는지 설명합니다.</p>
      ${tbl(['stage', "일어나는 일"], M.IPM.map(x => [x.name, x.is]))}
      <p><b>표시 정보(디스플레이)</b>는 수행자가 느낄 수 있는 모든 것입니다. <b>지각</b>은 세 단계로 이루어집니다. 탐지, 기억 속 과거 경험과의 비교, 인식(DCR)입니다. <b>선택적 주의</b>는 관련 없는 것을 걸러 내어 단기 기억의 한정된 용량이 넘치지 않게 합니다.</p>
      <p><b>의사 결정</b>에서 수행자는 반응을 고르고, 장기 기억에서 그 반응의 <b>운동 프로그램</b>, 즉 저장된 일련의 움직임 지시를 불러옵니다. <b>출력</b>은 그 프로그램을 근육으로 보냅니다. 그러면 <b>피드백</b>이 움직임에 대한 정보를 돌려주고, 이 정보는 다음 시도를 고치는 데 쓰입니다.</p>
      <p>이 모형은 단순화한 것입니다. 처리를 서로 떨어진 단계들의 연속으로 보지만, 숙련된 수행자는 예측하고, 단계를 겹치며, 자극이 나타나기 전에 일부 결정을 내리기도 합니다.</p>`,
    cam: { target: [ST.ipm, 5.6, 0], az: -6, el: 8, dist: 62 }, lit: 'decision', look: {}, scene: 'ipm',
    fig: "정보 처리",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "반응 시간과 힉의 법칙", sub: "단순 반응 시간과 선택 반응 시간",
    body: `
      <p class="lede">반응 시간은 자극이 시작된 때부터 반응이 시작될 때까지의 시간입니다. 의사 결정 단계를 측정할 수 있게 한 것입니다.</p>
      <ul>
        <li><b>단순 반응 시간</b>: 자극 하나에 반응 하나(출발 총성에 반응하는 단거리 선수).</li>
        <li><b>선택 반응 시간</b>: 가능한 자극이 여럿이고 자극마다 다른 반응이 있는 경우(페널티킥을 맞는 골키퍼).</li>
        <li><b>응답 시간</b> = 반응 시간 + 움직임 시간. 반응 시간이 ${f(M.rt(1), 2)} s이고 움직임 시간이 ${M.MOVE} s이면 응답 시간은 ${f(M.rt(1) + M.MOVE, 2)} s입니다.</li>
      </ul>
      <p><b>힉의 법칙</b>: 선택 반응 시간은 선택지의 수 <i>N</i>의 로그에 따라 늘어납니다. 선택지가 두 배가 될 때마다 처리할 정보가 1 "비트"씩 늘기 때문입니다.</p>
      <div class="eq">${tex(String.raw`\text{RT} = a + b \log_2 N \qquad (a = ${M.HICK.a}\ \text{s},\ b = ${M.HICK.b}\ \text{s per bit, hypothetical})`)}</div>
      ${tbl(["선택지 수 N", "log₂N(비트)", "반응 시간(s)"], M.NS.map(n => [n, Math.log2(n), f(M.rt(n), 2)]))}
      <p><i>N</i>에 대해 그리면 곡선이 완만해지고, log₂<i>N</i>에 대해 그리면 직선입니다. 선택지가 많은 선수는 어느 것이 올지 숨기므로 상대의 반응이 느려집니다. 간단한 현장 검사로 <b>자 떨어뜨리기</b>가 있습니다. 잡히기까지 ${f(100 * M.RULER.d)} cm 떨어진 자는 √(2 × ${M.RULER.d} / ${M.RULER.g}) = ${f(M.RULER_T, 3)} s 걸린 것입니다.</p>
      <p>첫 자극 직후에 두 번째 자극이 오면(페이크, 더미) 첫 자극의 처리가 끝나야 처리됩니다. 이것이 <b>심리적 불응기</b>이며, 성공적인 속임 동작의 바탕입니다.</p>`,
    cam: { target: [ST.hick, 4.0, 0], az: -6, el: 8, dist: 58 }, lit: 'hick', look: {}, scene: 'hick',
    fig: "힉의 법칙",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "메모리", sub: "감각 저장소, 단기 기억, 장기 기억",
    body: `
      <p class="lede">기억은 표시 정보를 해석하고 운동 프로그램을 보관하는 곳입니다. 다중 저장소 모형은 이를 주의와 되뇌기로 이어진 세 저장소로 나눕니다.</p>
      ${tbl(['store', 'capacity', 'duration'], M.STORES.map(x => [x.name, x.holds, x.lasts]))}
      <ul>
        <li><b>감각 저장소</b>는 감각이 받아들인 모든 것을 잠깐 붙잡고 있으며, 대부분은 거의 곧바로 사라집니다.</li>
        <li><b>선택적 주의</b>는 관련된 몇 개만 <b>단기 기억</b>으로 넘깁니다. 결정이 이루어지는 "작업 기억"입니다. 약 20–30초 동안 ${M.STM_ITEMS} ± 2개를 담으며, <b>청킹</b>(세트 플레이처럼 여러 항목을 하나로 묶기)으로 이 용량을 늘릴 수 있습니다.</li>
        <li><b>되뇌기</b>(연습)는 정보를 <b>장기 기억</b>으로 옮깁니다. 장기 기억은 배운 운동 프로그램과 과거 경험을 담고 있습니다. 잘 배운 기능은 잊기 어렵습니다. 몇 년이 지나도 자전거를 탈 수 있습니다.</li>
      </ul>
      <p>그림에서 대부분의 항목은 감각 저장소에서 사라지고, 몇 개가 주의의 걸러짐을 통과하며, 일부는 되뇌어지다 잃어버리고, 몇 개만 장기 기억에 닿아 필요할 때 인출됩니다(파란색). 코치는 지시를 짧게 하고, 새 기능을 이미 아는 기능과 연결하고, 연습이 의미 있게 하고, 성공을 칭찬하여 저장을 돕습니다.</p>`,
    cam: { target: [ST.memory, 5.0, 0], az: -6, el: 8, dist: 58 }, lit: 'stm', look: {}, scene: 'memory',
    fig: "세 가지 기억 저장고",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "학습 단계", sub: "인지, 연합, 자동화",
    body: `
      <p class="lede">핏츠와 포스너는 학습자가 거치는 세 단계를 설명했습니다. 연속선 위의 국면이며, 경계가 분명한 계단이 아닙니다.</p>
      ${tbl(['stage', "겉으로 보이는 모습"], M.STAGES.map(x => [x.name, x.is]))}
      <p>그림은 가상의 다트 선수를 따라갑니다. 연습이 계속될수록 다트가 흩어지는 정도가 줄고(예시 수치 ${M.STAGES.map(x => `${f(x.sd, 1)} cm`).join(', then ')}), 수행은 처음에는 가파르고 나중에는 완만해지는 학습 곡선을 따라 올라갑니다.</p>
      <ul>
        <li><b>인지 단계</b>: 학습자가 과제를 이해하려고 합니다. 코치는 시범, 쉬운 지시, 긍정적이고 외재적인 피드백을 많이 줍니다.</li>
        <li><b>연합 단계</b>: 운동 프로그램이 만들어집니다. 학습자는 연습하며 실수를 느끼고(내재적 피드백) 고치기 시작합니다. 많은 사람이 이 단계를 벗어나지 못합니다.</li>
        <li><b>자동화 단계</b>: 기능이 자동으로 이루어집니다. 주의를 전술과 환경에 쓸 수 있고, 압박 속에서도 수행이 유지됩니다. 피드백은 수행에 대한 지식, 즉 세밀한 부분이 됩니다.</li>
      </ul>
      <p>기술을 바꾼 자동화 단계의 수행자는 새 패턴을 배우는 동안 앞 단계로 되돌아갈 수 있습니다.</p>`,
    cam: { target: [ST.stages - 1, 4.4, 0], az: -6, el: 8, dist: 54 }, lit: 'darts', look: {}, scene: 'stages',
    fig: "학습 단계",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "연습의 종류", sub: "집중과 분산, 고정과 변화, 전체와 부분",
    body: `
      <p class="lede">연습을 어떻게 짜느냐에 따라 기능이 얼마나 잘 학습되는지가 달라집니다. 알맞은 방식은 기능, 학습자, 학습 단계에 따라 다릅니다.</p>
      ${tbl(['practice', "정의", "가장 알맞은 경우"], M.PRACTICE.map(p => [p.name, p.is, p.when]))}
      <p>그림은 한 세션의 세 가지 계획을 보여 줍니다. 집중 연습은 ${M.MASSED.work}분을 쉬지 않고 합니다. 분산 연습은 ${M.DIST.work}분씩 ${M.DIST.blocks}번, 사이에 ${M.DIST.rest}분 휴식(운동:휴식 ${f(M.WORK_REST)}:1)을 두어, 같은 ${M.DIST.blocks * M.DIST.work}분의 연습을 ${M.total(M.DIST)}분에 걸쳐 합니다. 휴식 동안 회복하고 마음속으로 연습할 수 있으며 피로도 덜하므로, 분산 연습은 대개 초보자와 힘든 기능에 알맞습니다.</p>
      <p><b>전체-부분-전체</b>: 학습자가 기능 전체를 해 보고, 약한 부분(여기서는 테니스 서브의 토스)만 따로 연습한 뒤, 다시 전체로 합칩니다. <b>점진적 부분</b> 연습(연쇄)은 부분을 하나씩 더해 갑니다.</p>
      <p><b>변화를 준 연습</b>은 <b>스키마</b>, 즉 수행자가 새로운 상황에 움직임을 맞출 수 있게 하는 일반 규칙을 만듭니다. 개방 기능에 꼭 필요합니다. 심상 훈련 같은 정신 연습은 신체 연습에 더해져 효과를 내며, 경험 많은 수행자에게 특히 그렇습니다.</p>`,
    cam: { target: [ST.practice, 5.0, 0], az: -6, el: 8, dist: 54 }, lit: 'distributed', look: {}, scene: 'practice',
    fig: "세 가지 연습 계획",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "전송", sub: "한 기술을 배우는 것이 다른 기술에 미치는 영향",
    body: `
      <p class="lede">전이는 한 기능을 배우거나 수행하는 것이 다른 기능에 미치는 영향입니다. 코치는 이를 활용해 학습을 빠르게 하고 방해가 되는 습관을 피합니다.</p>
      ${tbl(['transfer', 'example'], M.TRANSFER.map(t => [t.name, t.is]))}
      <p>예시 곡선은 새 기능 B를 배우는 과정을 보여 줍니다. 정적 전이에서는 학습자가 더 높은 곳에서 시작하고 더 빨리 늘며, 부적 전이에서는 옛 습관이 처음에 수행을 끌어내리지만 연습하면 극복됩니다.</p>
      <p>그 밖의 종류는 다음과 같습니다.</p>
      <ul>
        <li><b>양측성</b>: 한쪽 팔다리에서 다른 쪽으로(약한 손으로 드리블하는 것은 센 손을 익힌 뒤에 더 빨리 배웁니다).</li>
        <li><b>순행성</b>(앞서 배운 기능이 나중 기능에 영향)과 <b>역행성</b>(새 기능이 먼저 배운 기능에 영향).</li>
        <li><b>단계 간</b>: 연습 훈련에서 실제 경기로. 훈련은 되도록 경기와 비슷해야 합니다.</li>
      </ul>
      <p>정적 전이는 기능들이 요소(비슷한 움직임, 단서, 결정)를 공유할 때, 그리고 코치가 그 유사성을 짚어 줄 때 가장 잘 일어납니다. 부적 전이는 자극은 비슷하지만 반응이 다를 때 가장 잘 일어납니다.</p>`,
    cam: { target: [ST.transfer, 4.4, 0], az: -6, el: 8, dist: 50 }, lit: 'tpos', look: {}, scene: 'transfer',
    fig: "새로운 기술로의 전이",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "피드백", sub: "내재적 피드백과 외재적 피드백, 결과에 대한 지식과 수행에 대한 지식",
    body: `
      <p class="lede">피드백은 수행자가 다음 움직임을 바꾸는 데 쓰는, 움직임에 대한 정보입니다. 연습을 학습으로 바꾸는 것이 피드백입니다.</p>
      ${tbl(['type', "정의"], M.FEEDBACK.map(x => [x.name, x.is]))}
      <p>그림에서 골퍼가 ${M.PUTT.dist} m 거리에서 퍼팅했는데 공이 ${f(100 * M.PUTT.short)} cm 모자라게 멈춥니다. "${f(100 * M.PUTT.short)} cm 짧았다"는 <b>결과에 대한 지식</b>(KR)으로, 무슨 일이 있었는지는 알려 주지만 왜 그랬는지는 알려 주지 않습니다. "임팩트 때 페이스가 ${M.PUTT.face}° 열려 있었다"는 <b>수행에 대한 지식</b>(KP)으로, 움직임의 무엇을 바꿔야 하는지 알려 줍니다.</p>
      <ul>
        <li>초보자(인지 단계)는 쉽고 긍정적이며 외재적인 피드백과 KR이 필요합니다. 한꺼번에 정보가 많으면 부담이 됩니다.</li>
        <li>숙련자는 내재적 피드백(운동 감각: 실수를 <i>느낍니다</i>)과 대개 영상에서 얻는 상세한 KP를 씁니다.</li>
        <li>매 시도 뒤에 주는 피드백은 의존을 낳을 수 있습니다. 점차 줄이는 것(페이딩 피드백)은 학습자가 자신의 감각에 의지하도록 돕습니다.</li>
      </ul>
      <p>좋은 피드백은 정확하고, 구체적이며, 움직임 직후에 주어지고, 한두 가지에 한정됩니다.</p>`,
    cam: { target: [ST.feedback, 3.0, 0], az: -8, el: 12, dist: 48 }, lit: 'kp', look: {}, scene: 'feedback',
    fig: "퍼팅에 대한 피드백",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "학습 곡선", sub: "향상의 모양과 정체기",
    body: `
      <p class="lede">학습 곡선은 연습량에 따른 수행을 나타냅니다. 곡선의 모양은 기능, 학습자, 연습에 대해 무언가를 알려 줍니다.</p>
      ${tbl(['curve', "보여 주는 것"], M.CURVES.map(c => [c.name, c.is]))}
      <p>그림은 각 모양을 차례로 밝혀 줍니다(예시). 실제 학습자의 곡선은 울퉁불퉁하며, 여기 곡선은 매끄럽게 다듬은 것입니다.</p>
      <p><b>고원</b>은 향상이 없는 기간입니다. 원인에는 피로, 지루함, 동기 부족, 능력의 한계 도달, 서투른 지도, 새 기술이 굳어지는 중인 경우 등이 있습니다. 코치는 연습에 변화를 주고, 새 목표를 세우고, 쉬게 하고, 새로운 피드백을 주어 고원을 넘깁니다.</p>
      <p>수행은 학습과 같지 않습니다. 곡선은 그날의 수행을 보여 주며, 학습이 계속되는 중에도 피로나 불안으로 떨어질 수 있습니다. 학습은 (쉰 뒤의) <b>파지</b>와 새로운 상황으로의 <b>전이</b>로 판단합니다.</p>`,
    cam: { target: [ST.curves, 4.2, 0], az: -6, el: 8, dist: 48 }, lit: 'neg', look: {}, scene: 'curves',
    fig: "학습 곡선",
  },
  {
    kicker: "C.2.2 · IB SEHS", title: "선택적 주의", sub: "표시된 정보 걸러 내기",
    body: `
      <p class="lede">표시 정보에는 수행자가 처리할 수 있는 양보다 훨씬 많은 것이 있습니다. 선택적 주의는 관련된 단서를 골라내고 나머지는 무시해서, 단기 기억의 한정된 용량을 중요한 것에 씁니다.</p>
      <p>그림에서 서브를 받는 테니스 선수는 ${M.CUES.filter(c => c.on).map(c => c.name).join(', ')}(빨간색)은 통과시키고 ${M.CUES.filter(c => !c.on).map(c => c.name).join(', ')}은 걸러 냅니다.</p>
      <ul>
        <li>선택적 주의가 좋으면 처리를 두고 다투는 자극이 적어 반응 시간이 빨라지고 주의가 흐트러질 가능성도 낮아집니다.</li>
        <li>숙련자는 <i>어떤</i> 단서가 일어날 일을 예측하는지 압니다(서버의 토스, 페널티 키커의 엉덩이). 그래서 더 적고 더 이른 단서에 주의를 기울이며 예측할 수 있습니다.</li>
        <li>주의는 연습으로, 단서를 눈에 띄게 하여(밝은 색 공), 코치가 볼 단서를 알려 줌으로써, 알맞은 각성 수준을 유지함으로써 좋아집니다. 각성이 너무 높으면 주의가 너무 좁아져 관련 단서를 놓칩니다.</li>
      </ul>`,
    cam: { target: [ST.selective, 5.6, 0], az: -6, el: 8, dist: 56 }, lit: 'filter', look: {}, scene: 'selective',
    fig: "선택적 주의",
  },
  {
    kicker: "C.2.2 · IB SEHS", title: "주의 유형: 니데퍼", sub: "넓거나 좁고, 내부이거나 외부",
    body: `
      <p class="lede">니데퍼는 주의를 두 차원으로 설명했습니다. <b>너비</b>(넓음은 많은 단서를 받아들이고, 좁음은 한두 개)와 <b>방향</b>(외적은 환경에, 내적은 자신의 생각과 감정에 향함)입니다. 둘을 합치면 네 가지 유형이 됩니다.</p>
      ${tbl(['style', 'example'], M.NIDEFFER.map(n => [n.name, n.ex]))}
      <p>가장 좋은 유형은 없습니다. 수행자는 상황에 따라 유형 사이를 <b>전환</b>해야 합니다. 골퍼는 바람과 그린을 읽을 때는 넓은 외적 주의로, 샷을 계획할 때는 넓은 내적 주의로, 연습 스윙하며 마음을 가라앉힐 때는 좁은 내적 주의로, 공을 칠 때는 좁은 외적 주의로 바뀝니다. 그림의 스포트라이트도 그런 순서로 네 유형을 돕니다.</p>
      <p>실수는 알맞지 않은 유형에 있거나 한 유형에 갇혀 있을 때 생깁니다. 각성이 높으면 주의가 좁아지고 안으로 향하는 경향이 있어서, 압박을 받는 선수가 열려 있는 동료를 놓칠 수 있습니다. 훈련에는 주의 전환 훈련, 각 유형을 불러내는 루틴, 심리학 단원의 이완과 심상 기술이 있습니다.</p>`,
    cam: { target: [ST.nideffer, 5.4, 0], az: -6, el: 8, dist: 50 }, lit: 'spot', look: {}, scene: 'nideffer',
    fig: "니데퍼의 주의 유형",
  },
];

const store = x => ({ text: `${x.name}: ${x.holds}을 담고 ${x.lasts} 지속됨.`, facts: () => [['capacity', x.holds], ['duration', x.lasts]] });
export const PLATES = {
  abilities: { text: "능력: 기능의 바탕이 되는, 물려받은 안정된 특성.", facts: () => [['examples', `${M.ABILITIES.length} shown`]] },
  ...Object.fromEntries(M.SKILLS.map((sk, i) => [`skill${i}`, { text: `${sk.name}: 배운 기능.`, facts: () => [["활용하는 역량", sk.uses.map(k => M.ABILITIES[k].toLowerCase()).join(', ')]] }])),
  rails: { text: "네 연속선: 환경, 연속성, 근육, 페이스 조절.", facts: () => M.CONTINUA.map(c => [c.name.toLowerCase(), `${c.ends[0]} to ${c.ends[1]}`]) },
  marker: { text: "각 연속체에서 기술이 놓이는 위치.", facts: s => { const sk = M.CSKILLS[M.cycle(s, 'classify', M.CSKILLS.length).k]; return M.CONTINUA.map((c, i) => [c.name.toLowerCase(), sk.at[i] < 0.5 ? c.ends[0] : c.ends[1]]); } },
  ...Object.fromEntries(M.IPM.slice(0, 5).map(x => [x.key, { text: `${x.name}: ${x.is}.`, facts: () => [['stage', x.name]] }])),
  memorybox: { text: "기억: 지각과 의사 결정 중에 장기 기억을 탐색합니다.", facts: () => [['holds', "운동 프로그램, 과거 경험"]] },
  flow: { text: "단계를 거쳐 이동하는 정보.", facts: () => [['order', "입력 → 지각 → 결정 → 출력 → 피드백"]] },
  lamps: { text: "선택 반응 검사: N개의 불빛 중 하나가 켜집니다.", facts: s => [["현재 선택지 수", hickN(s)]] },
  hick: { text: "힉의 법칙: RT = a + b log₂N.", facts: s => [['N', hickN(s)], ["반응 시간", `${f(M.rt(hickN(s)), 2)} s`]] },
  bits: { text: "정보 비트 수에 따른 반응 시간: 직선.", facts: () => [['slope', `비트당 ${M.HICK.b} s`], ['intercept', `${M.HICK.a} s`]] },
  sensory: store(M.STORES[0]), stm: store(M.STORES[1]), ltm: store(M.STORES[2]),
  attention: { text: "선택적 주의: 감각 저장소와 단기 기억 사이의 필터.", facts: () => [['passes', "관련된 소수의 항목"]] },
  rehearsal: { text: "되뇌기(연습)는 정보를 장기 기억에 저장하고, 인출은 그것을 되살려 옵니다.", facts: () => [["도움이 되는 것", "반복, 의미, 청킹"]] },
  dartboard: { text: "다트 판.", facts: () => [["표시된 다트 수", M.DARTS]] },
  darts: { text: "마지막 다트 열두 개: 연습할수록 흩어짐이 줄어듭니다(예시).", facts: s => [['stage', M.STAGES[M.stageOf(sessions(s))].name]] },
  stage: { text: "세 단계를 색으로 나눈 학습 곡선.", facts: s => [['sessions', f(sessions(s))], ['performance', `최대의 ${f(100 * M.perfAt(sessions(s)))}%`]] },
  massed: { text: "집중 연습: 휴식 없음.", facts: () => [['plan', `${M.MASSED.work} min`]] },
  distributed: { text: "분산 연습: 운동을 휴식으로 나눔.", facts: () => [['plan', `${M.DIST.blocks} × ${M.DIST.work}분, 휴식 ${M.DIST.rest}분`], ['work:rest', `${f(M.WORK_REST)}:1`]] },
  wholepart: { text: "전체-부분-전체: 약한 부분만 따로 연습한 뒤 다시 합침.", facts: () => [['example', "테니스 서브의 토스"]] },
  now: { text: "연습 시작 후 시간.", facts: () => [['session', `${M.total(M.DIST)} min`]] },
  ...Object.fromEntries(M.TRANSFER.map(t => [`t${t.key}`, { text: `${t.name} 전이: ${t.is}.`, facts: () => [["처음의 효과", t.shift > 0 ? 'higher' : t.shift < 0 ? 'lower' : 'none']] }])),
  green: { text: "그린.", facts: () => [['putt', `${M.PUTT.dist} m`]] },
  putter: { text: "퍼터: 임팩트 때의 페이스 각도가 방향을 정합니다.", facts: () => [['face', `${M.PUTT.face}° 열림`]] },
  golfball: { text: "공이 못 미쳐 멈춥니다.", facts: () => [["부족한 길이:", `${f(100 * M.PUTT.short)} cm`]] },
  kr: { text: "결과에 대한 지식: 결과.", facts: () => [['here', `${f(100 * M.PUTT.short)} cm 짧음`]] },
  kp: { text: "수행에 대한 지식: 그 결과를 낳은 움직임.", facts: () => [['here', `페이스 ${M.PUTT.face}° 열림`]] },
  ...Object.fromEntries(M.CURVES.map(c => [c.key, { text: `${c.name} 학습 곡선: ${c.is}.`, facts: () => [["연습 중간", `최종 수준의 ${f(100 * c.fn(0.5))}%`]] }])),
  learner: { text: "곡선을 따라 나아가는 학습자", facts: s => [['curve', M.CURVES[M.cycle(s, 'curves', M.CURVES.length).k].name]] },
  filter: { text: "선택적 주의: 관련된 단서는 통과하고 나머지는 걸러집니다.", facts: () => [['relevant', `${M.CUES.filter(c => c.on).length} cues`], ['ignored', `${M.CUES.filter(c => !c.on).length} cues`]] },
  cues: { text: "표시 정보: 리시버가 알아챌 수 있는 모든 단서.", facts: () => [['cues', M.CUES.length]] },
  ...Object.fromEntries(M.NIDEFFER.map(n => [n.key, { text: `${n.name}: ${n.ex}.`, facts: () => [['width', n.width], ['direction', n.dir]] }])),
  spot: { text: "주의의 초점: 유형 사이를 오감.", facts: s => [['now', M.NIDEFFER[M.cycle(s, 'nideffer', 4).k].name]] },
};
