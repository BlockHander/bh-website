// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every count, bound and duration comes from model.js (the proposers are drawn there for real).
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const n0 = v => v.toLocaleString('en-US');
const pc = (v, d = 1) => `${(100 * v).toFixed(d)}%`;
const at = (s, k) => M.T(s, k);

export const PAGES = [
  {
    kicker: "5장", title: "지분 증명", sub: "예치금으로 사들인 합의",
    body: `
      <p class="lede">작업 증명은 투표에 전기를 쓰게 한다. <b>지분 증명</b>은 투표에 묶여 있다가 몰수될 수 있는 돈을 쓰게 한다. 검증자는 코인(자신의 <b>지분</b>)을 예치하고, 그 비율에 따라 블록 제안자로 뽑힌다.</p>
      <p>그림은 슬롯 ${M.SLOTS}개 각각의 제안자를, 슬롯 번호를 공유된 무작위 시드와 함께 해시해 그 결과가 누구의 지분 구간에 떨어지는지 보고 뽑는다. 검증자 6은 스테이킹된 ${M.TOTAL} ETH 중 ${M.STAKES[5]}(${pc(M.STAKES[5] / M.TOTAL, 2)})를 갖고 있으므로 공정한 몫은 슬롯 ${(M.SLOTS * M.STAKES[5] / M.TOTAL).toFixed(0)}개이고, 실제로는 ${M.COUNTS[5]}번 뽑혔다.</p>
      <p>모든 노드가 추첨을 되풀이할 수 있으므로, 다음 제안자가 누구인지 모두가 합의한다. 이더리움은 에폭마다 새 무작위성(RANDAO)을 섞어서 순서를 멀리 앞서서는 알 수 없게 한다.</p>
      <p>제안자를 고르는 것은 쉬운 부분이다. 이 장의 나머지는 일부가 정직하지 않을 수 있는 검증자 집합이 어떻게 하나의 체인에 합의하는가를 다룬다. 장애 허용(5.1), 정족수(5.2), 투표 라운드(5.3), 이더리움의 최종성(5.4), 슬래싱(5.5), 더 머지(5.6)이다.</p>`,
    cam: { target: [ST.select - 3, 3, 0], az: -4, el: 18, dist: 64 }, lit: 'counts', look: {}, scene: 'select',
    fig: "지분에 따라 뽑히는 제안자",
  },
  {
    kicker: '5.1', title: "비잔틴 장애 허용", sub: "일부 노드가 거짓말을 해도 합의하기",
    body: `
      <p class="lede">멈춘 노드는 그냥 조용해질 뿐이다. <b>비잔틴</b> 노드는 무엇이든 할 수 있다. 거짓말을 하고, 노드마다 다른 값을 보내고, 공모한다. 이 이름은 일부가 배신자인 상황에서 장군들이 계획에 합의해야 하는 문제를 다룬 램포트, 쇼스택, 피스의 1982년 논문에서 왔다.</p>
      <p>그들의 결과는 이렇다. 비잔틴 노드가 <i>f</i>개일 때 합의가 가능하려면 전체 노드가 적어도</p>
      <div class="eq">${tex(String.raw`n \ge 3f + 1`)}</div>
      <p>개는 있어야 한다. 그림에서는 노드 ${M.BFT_N}개가 거짓말쟁이 ${M.BFT_F}명을 견딘다. 거짓말쟁이는 어떤 노드에는 A를, 다른 노드에는 B를 보내지만, 각 정직한 노드는 다른 정직한 노드들에게서 A를 듣고 다수를 따른다.</p>
      ${tbl(["노드 n", "허용되는 거짓말쟁이 f", 'quorum'], M.NTABLE.slice(0, 3).map(([n, f, q]) => [n, f, q]))}
      <p><b>정족수</b>, 곧 행동하는 데 필요한 일치하는 표의 수는 2<i>f</i> + 1이다. 지분 증명 체인은 노드가 아니라 지분을 센다. 비잔틴 지분이 삼분의 일 미만이면 안전하다.</p>`,
    cam: { target: [ST.bft - 2, 1.6, 0], az: -4, el: 40, dist: 50 }, lit: 'traitor', look: {}, scene: 'bft',
    fig: "넷 중 거짓말쟁이 한 명",
  },
  {
    kicker: '5.2', title: "정족수는 겹친다", sub: "왜 삼분의 이가 마법의 숫자인가",
    body: `
      <p class="lede">왜 정족수가 2<i>f</i> + 1일까? 어떤 두 정족수든 정직한 노드를 하나 공유해야, 서로 충돌하는 두 블록을 승인할 수 없기 때문이다.</p>
      <p><i>n</i>명 중 크기가 <i>q</i>인 두 정족수는 적어도 2<i>q</i> − <i>n</i>명을 공유한다. <i>n</i> = ${M.QN}, <i>q</i> = ${M.QQ}이면 ${M.minOverlap(M.QN)} = <i>f</i> + 1이다. 그 가운데 비잔틴은 많아야 <i>f</i> = ${M.QF}명이므로 적어도 한 명의 정직한 검증자가 둘 다에 서명했는데, 정직한 검증자는 충돌하는 두 블록에 결코 서명하지 않는다.</p>
      <div class="eq">${tex(String.raw`2(2f+1) - (3f+1) = f + 1`)}</div>
      <p>정족수가 더 작으면 겹치는 부분이 전부 비잔틴일 수 있고, 네트워크의 두 절반이 서로 다른 블록을 각각 최종 확정할 수 있다. 그런 분열이 <b>안전성</b>의 실패이다.</p>
      <p>대가는 <b>활성</b>이다. <i>f</i>명보다 많은 검증자가 오프라인이 되면 정족수가 만들어지지 않고, 그들이 돌아올 때까지 체인은 최종 확정을 멈춘다. BFT 시스템은 포크하기보다 멈추기를 택한다.</p>`,
    cam: { target: [ST.overlap - 1.5, 1, 1], az: -4, el: 52, dist: 56 }, lit: 'both', look: {}, scene: 'overlap',
    fig: "정족수 두 개, 겹침 하나",
  },
  {
    kicker: '5.3', title: "투표 라운드", sub: "제안, 준비, 커밋",
    body: `
      <p class="lede">PBFT(카스트로와 리스코프, 1999)나 텐더민트(2014) 같은 고전적인 BFT 프로토콜은 투표 라운드로 블록마다 합의한다.</p>
      <p><b>리더</b>가 블록을 제안한다. <b>준비</b> 단계에서 각 검증자는 그 블록을 보았다고 다른 모두에게 알리고, 일치하는 메시지가 정족수만큼 모이면 정직한 검증자들이 같은 블록을 보았음을 안다. <b>커밋</b> 단계에서는 각자 준비되었다고 다른 모두에게 알리고, 그 정족수가 모이면 커밋한다. 그러면 블록은 <b>최종</b>이 되어 어떤 포크도 되돌릴 수 없다.</p>
      <p>그림은 검증자 ${M.RN}명의 메시지를 센다. ${M.PHASES.map(([p, k]) => `${k} to ${p}`).join(', ')}, 합계 ${M.MSGS}개이다. 모두가 모두에게 보내는 단계는 <i>n</i><sup>2</sup>으로 늘어나서, 검증자 100명이면 블록마다 메시지 ${n0(M.msgs(100))}개가 필요하다.</p>
      <p>리더가 결함이 있거나 침묵하면 제한 시간이 지나 다음 리더로 <b>뷰 변경</b>이 일어난다. 작업 증명에는 라운드도 최종 순간도 없고 늘어나는 확인 수만 있다. BFT의 최종성은 즉각적이지만 모든 블록에 투표할 수 있는 검증자의 수를 제한한다.</p>`,
    cam: { target: [ST.rounds, 0.2, 0.4], az: 0, el: 62, dist: 60 }, lit: 'prepare', look: {}, scene: 'rounds',
    fig: "한 라운드의 메시지",
  },
  {
    kicker: '5.4', title: "이더리움의 최종성", sub: "슬롯, 에폭, 체크포인트",
    body: `
      <p class="lede">이더리움에는 검증자가 너무 많아서 모두가 모든 블록에 투표할 수 없다. 그래서 시간을 나누고 투표를 분산한다.</p>
      <p>시간은 ${M.SLOT_S}초짜리 <b>슬롯</b>으로 흐르며, 각 슬롯에는 무작위로 뽑은 제안자가 한 명 있다. 슬롯 ${M.EPOCH_SLOTS}개가 ${M.EPOCH_S}초(${M.EPOCH_MIN}분)의 <b>에폭</b>을 이루고, 활성 검증자는 모두 에폭마다 한 번 투표한다.</p>
      <p>각 에폭의 첫 슬롯은 <b>체크포인트</b>이다. 지분의 삼분의 이를 가진 검증자들이 그것에 투표하면 <b>정당화</b>되고, 다음 체크포인트도 정당화되면 첫 번째가 <b>최종 확정</b>된다. 이는 약 ${M.FINAL_EPOCHS}에폭, ${M.FINAL_MIN}분이 걸린다.</p>
      <p>최종 확정된 체크포인트 사이에서는 포크 선택 규칙(LMD GHOST)이 최신 투표로 체인의 머리를 고르므로, 블록은 슬롯마다 계속 나온다. 가스퍼라 불리는 이 혼합은 가장 긴 체인 프로토콜의 꾸준한 블록과 BFT의 최종성을 모두 갖는다.</p>`,
    cam: { target: [ST.epochs + 1, 0.4, 0.4], az: 0, el: 54, dist: 70 }, lit: 'checkpoints', look: {}, scene: 'epochs',
    fig: "슬롯 32개의 에폭, 최종 확정된 체크포인트",
  },
  {
    kicker: '5.5', title: "슬래싱", sub: "몰수될 수 있는 지분",
    body: `
      <p class="lede">작업 증명에서 비잔틴 노드는 전기를 낭비한다. 지분 증명에서 충돌하는 두 메시지에 서명한 검증자는 <b>슬래싱</b>된다. 예치금 일부가 파기되고 강제로 퇴출된다.</p>
      <p>슬래싱 대상인 위반은 두 가지이다. 한 슬롯에 서로 다른 두 블록을 제안하는 것, 그리고 이전 투표와 모순되는 방식으로 증명하는 것(이중 투표, 또는 다른 투표를 감싸는 투표)이다. 둘 다 검증자 본인의 서명으로 증명되므로 누구나 증거를 제출할 수 있다.</p>
      <p>그림에서 충돌하는 체크포인트 A와 B는 각각 ${M.SN}표 중 ${M.SQ}표를 얻는다. 둘은 검증자 ${M.SBOTH.length}명, 곧 삼분의 일에서 겹치고, 그들 모두가 둘 다에 서명했다. 이것이 <b>책임 소재가 가려지는 안전성</b>이다. 충돌하는 두 체크포인트가 최종 확정되려면 적어도 지분의 삼분의 일이 증명 가능하게 규칙을 어겨야 한다.</p>
      <p>슬래싱된 검증자는 퇴출을 위해 ${n0(M.SLASH_EPOCHS)}에폭(약 ${M.SLASH_DAYS.toFixed(0)}일) 기다리고, 벌칙은 그 기간에 다른 몇 명이 슬래싱되었는지에 따라 커진다. ${M.MULT} × 그들이 차지한 전체 지분의 비율이다. 삼분의 일이 함께 슬래싱되면 거의 모든 것을 잃는다. 검증자를 활성화하는 데는 ${M.MIN_DEPOSIT} ETH가 들고, 2025년부터는 최대 ${n0(M.MAX_EFFECTIVE)}까지 보유할 수 있다.</p>`,
    cam: { target: [ST.slash, 1, 0], az: -4, el: 40, dist: 58 }, lit: 'slashed', look: {}, scene: 'slash',
    fig: "지분의 삼분의 일이 둘 다에 서명했다",
  },
  {
    kicker: '5.6', title: "더 머지", sub: "작업 증명에서 지분 증명으로",
    body: `
      <p class="lede">이더리움은 2015년에 작업 증명으로 시작했다. ${M.MERGE}에 멈춤 없이 지분 증명으로 전환했다. 전환 이후의 블록은 같은 체인에서 이어지며, 계정과 역사도 같다.</p>
      <p>지분 증명 비콘 체인은 2020년 12월부터 나란히 돌고 있었다. 더 머지에서 옛 체인의 블록은 채굴되지 않고 비콘 체인의 검증자들이 ${M.SLOT_S}초 슬롯마다 하나씩 제안하게 되었다.</p>
      <p>이더리움 재단은 전환으로 네트워크의 에너지 사용이 약 ${M.ENERGY_CUT}% 줄었다고 추정한다. 검증에는 채굴 장비로 가득한 창고가 아니라 평범한 컴퓨터면 된다.</p>
      <p>지분 증명에는 고유한 문제도 있다. 더는 스테이킹되지 않은 옛 키는 악용해도 비용이 들지 않으므로, 몇 달 동안 오프라인이던 노드는 신뢰하는 최근 체크포인트에서 시작해야 한다(<b>약한 주관성</b>). 또 지분은 큰 스테이킹 서비스에 몰리는 경향이 있어, 검증이 실제로 얼마나 분산되어 있는지 의문이 생긴다.</p>`,
    cam: { target: [ST.merge + 4, 0.8, 0], az: -4, el: 30, dist: 84 }, lit: 'merge', look: {}, scene: 'merge',
    fig: "채굴된 블록, 그다음 검증된 슬롯",
  },
];

export const PLATES = {
  validators: { text: "검증자: 각자 예치금을 잠가 두었다. 여기서 코인 하나는 32 ETH이다.", facts: () => M.STAKES.map((s, i) => [`validator ${i + 1}`, `${s} ETH`]) },
  counts: { text: "각 검증자가 제안자로 뽑힌 슬롯의 수.", facts: s => { const c = M.countTo(M.selectAt(at(s, 'select')).n); return c.map((k, i) => [`validator ${i + 1}`, k]); } },
  fair: { text: "공정한 몫: 슬롯 수 × 지분 ÷ 전체 지분.", facts: s => { const n = M.selectAt(at(s, 'select')).n; return M.STAKES.map((sk, i) => [`validator ${i + 1}`, (n * sk / M.TOTAL).toFixed(1)]); } },
  proposer: { text: "이 슬롯의 제안자: 시드와 슬롯 번호의 SHA-256을 전체 지분으로 나눈 나머지.", facts: s => { const n = M.selectAt(at(s, 'select')).n; return [['slot', n], ['validator', M.PICKS[n - 1] + 1]]; } },
  honest: { text: "정직한 노드는 모두에게 같은 값을 보내고, 들은 것의 다수를 따른다.", facts: () => [['nodes', M.BFT_N], ["허용되는 거짓말쟁이", M.BFT_F]] },
  traitor: { text: "비잔틴 노드: 여기서는 어떤 노드에는 A를, 다른 노드에는 B를 알린다.", facts: () => [['bound', "n ≥ 3f + 1"]] },
  messages: { text: "각 노드는 자기 값을 나머지 셋에게 보낸다.", facts: () => [['messages', M.BFT_N * (M.BFT_N - 1)]] },
  ring: { text: `검증자 ${M.QN}명, 그중 비잔틴은 많아야 ${M.QF}명.`, facts: () => [['n', M.QN], ['f', M.QF], ['quorum', M.QQ]] },
  quorumA: { text: "블록 A에 서명하는 정족수.", facts: () => [['size', M.QQ]] },
  quorumB: { text: "충돌하는 블록 B에 서명하는 정족수.", facts: () => [['size', M.QQ]] },
  both: { text: "두 정족수에 모두 든 검증자: 적어도 f + 1명이므로 적어도 한 명은 정직하다.", facts: () => [['overlap', M.QBOTH.length], ["비잔틴은 많아야", M.QF]] },
  lines: { text: "줄마다 검증자 한 명, 시간은 왼쪽에서 오른쪽으로 흐른다. 이번 라운드는 검증자 1이 이끈다.", facts: () => [['validators', M.RN]] },
  propose: { text: "리더가 모두에게 자기 블록을 보낸다.", facts: () => [['messages', M.PHASES[0][1]]] },
  prepare: { text: "모두가 모두에게 자신이 본 블록을 알린다.", facts: () => [['messages', M.PHASES[1][1]]] },
  commit: { text: "모두가 모두에게 커밋할 준비가 되었다고 알린다. 이것의 정족수가 모이면 블록이 최종이 된다.", facts: () => [['messages', M.PHASES[2][1]], ["라운드 합계", M.MSGS]] },
  slots: { text: `${M.SLOT_S}초짜리 슬롯, 에폭당 ${M.EPOCH_SLOTS}개.`, facts: s => { const k = Math.floor(M.epochsAt(at(s, 'epochs')).slot); return [['slot', k], ['epoch', Math.floor(k / M.EPOCH_SLOTS) + 1]]; } },
  checkpoints: { text: "체크포인트: 지분의 삼분의 이로 정당화되고, 다음 것이 정당화되면 최종 확정된다.", facts: s => { const k = M.epochsAt(at(s, 'epochs')).slot; return Array.from({ length: M.NEP }, (_, e) => [`epoch ${e + 1}`, M.status(e, k)]); } },
  stakers: { text: "지분이 같은 검증자들.", facts: () => [['validators', M.SN], ['two-thirds', M.SQ]] },
  checkA: { text: "체크포인트 A, 표의 삼분의 이를 얻음.", facts: () => [['votes', M.SQ]] },
  checkB: { text: "A와 충돌하는 체크포인트 B, 역시 삼분의 이를 얻음.", facts: () => [['votes', M.SQ]] },
  slashed: { text: "둘 다에 서명한 검증자: 정직하지 않음이 증명되어 슬래싱된다.", facts: () => [['slashed', `${M.SBOTH.length} of ${M.SN}`], ["상관 벌칙", pc(M.corr(M.SBOTH.length / M.SN), 0)]] },
  powchain: { text: "작업 증명으로 채굴된 블록, 이더리움이 2015년부터 운영된 방식.", facts: () => [['until', M.MERGE]] },
  poschain: { text: "검증자가 슬롯당 하나씩 제안한 블록.", facts: () => [['slot', `${M.SLOT_S} s`]] },
  merge: { text: `더 머지, ${M.MERGE}: 같은 체인이지만 이제 지분으로 합의한다.`, facts: () => [["절감된 에너지", `약 ${M.ENERGY_CUT}%`]] },
};
