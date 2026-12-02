// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, NP } from './world.js';

const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;
const AMC = { target: [ST.amend, 2.4, 0], az: 0, el: 12, dist: 40 };
const MAP = { target: NP(-89, 33), az: 0, el: 58, dist: 64 };
const [A13, A14, A15] = M.AMENDS;

export const PAGES = [
  {
    kicker: "10장", title: "재건", sub: '1865–1877',
    body: `
      <p class="lede">전쟁이 끝나고 나라는 어려운 질문에 답해야 했어요. 남부 주들은 어떻게 연방에 돌아올까요? 그리고 노예였던 4백만 명에게 자유는 무엇을 뜻할까요?</p>
      <p>1865년부터 1877년까지를 <b>재건 시대</b>라고 해요. 가장 큰 성과는 그림 속 석판인 헌법 수정 세 개였어요.</p>
      <table class="data"><tr><th>수정헌법</th><th>비준</th><th>내용</th></tr>${M.AMENDS.map(([n, , r, w]) => row(n, r, w)).join('')}</table>
      <p>가장 큰 실패는 1877년까지 이 약속들 대부분이 남부에서 더는 지켜지지 않았다는 점이에요.</p>`,
    cam: AMC, lit: 'a14', look: {}, scene: 'amend',
    fig: "재건 시대 수정헌법",
  },
  {
    kicker: '10.1', title: "수정헌법 제13조", sub: "노예제의 끝, 1865년",
    body: `
      <p class="lede">노예 해방 선언은 전쟁 중의 조치였고 경계주에는 적용되지 않았어요. 노예제를 완전히 끝내려면 헌법에 써 넣어야 했어요.</p>
      <p>의회는 ${A13[1]}에 수정헌법 제13조를 통과시켰고, ${A13[2]}에 비준되었어요.</p>
      <blockquote>“${A13[4]}”</blockquote>
      <p>이제 약 4백만 명이 자유로워졌어요. 많은 사람이 팔려 간 가족을 찾아 나섰고, 법적으로 결혼했고, 교회를 세웠고, 땅과 학교를 구했어요.</p>`,
    cam: AMC, lit: 'a13', look: { f13: 1 }, scene: 'amend',
    fig: "수정헌법 제13조",
  },
  {
    kicker: '10.2', title: "재건의 두 가지 계획", sub: "대통령 대 의회",
    body: `
      <p class="lede">링컨은 남부를 빠르고 부드럽게 되돌리고 싶어 했어요. 그가 암살된 뒤 남부 출신의 대통령 <b>앤드루 존슨</b>은 관대한 계획을 따랐어요.</p>
      <p>남부 주들은 예전 남부연합 지도자들을 많이 뽑았고, <b>흑인 단속법</b>을 통과시켰어요. 이 법은 해방된 사람들이 살고 일할 수 있는 곳을 제한하고 많은 사람을 다시 대농장으로 몰아넣었어요.</p>
      <p>의회의 <b>급진 공화파</b>인 새디어스 스티븐스 같은 사람들은 반란 지도자를 벌하고 해방된 사람들의 권리를 지키고 싶어 했어요. 의회는 이미 <b>해방 노예국</b>(${M.BUREAU})을 만들어 식량과 의료를 주고 학교를 세웠어요. ${M.ACTS}, 의회는 재건법을 통과시켰어요. 남부를 ${M.DISTRICTS}개의 군정 구역으로 나누고, 각 주는 의회로 돌아오기 전에 흑인 남성에게 투표권을 주고 수정헌법 제14조를 비준해야 했어요.</p>
      <p>존슨이 의회와 맞서자 하원은 ${M.IMPEACH.year}에 그를 <b>탄핵</b>했어요. 상원 표결은 ${M.IMPEACH.guilty} 대 ${M.IMPEACH.notGuilty}로, 대통령을 물러나게 하는 데 필요한 ${M.twoThirds(M.IMPEACH.guilty + M.IMPEACH.notGuilty)}표에서 한 표가 모자랐어요.</p>
      <p>지도는 주가 의회에 복귀할 때마다 솟아오르는 모습을 보여 줘요. 1866년 테네시에서 1870년 조지아까지예요.</p>`,
    cam: MAP, lit: 'readmitted', look: {}, scene: 'south',
    fig: "복귀한 남부 주들, 1866–1870년",
  },
  {
    kicker: '10.3', title: "수정헌법 제14조와 제15조", sub: "시민권과 투표권",
    body: `
      <p class="lede">수정헌법 두 개가 더 자유를 지키려고 했어요.</p>
      <p><b>제14조</b>(${A14[2]} 비준)는 드레드 스콧 판결을 뒤집었어요.</p>
      <blockquote>“${A14[4]}”</blockquote>
      <p>또 어떤 주도 누구에게서든 “due process of law”(적법 절차)나 “${M.EQUAL}”을(를) 거부할 수 없다고 해요. 이 말들은 학교 인종 분리 철폐부터 오늘날까지 미국인의 권리를 지키는 데 쓰여 왔어요.</p>
      <p><b>제15조</b>(${A15[2]} 비준)는 투표권을 지켰어요.</p>
      <blockquote>“${A15[4]}.”</blockquote>
      <p>성별은 언급하지 않았어요. 엘리자베스 케이디 스탠턴과 수전 B. 앤서니 같은 여성 권리 지도자들은 몹시 실망했고, 여성은 수정헌법 제19조(1920년)까지 기다렸어요.</p>`,
    cam: AMC, lit: 'a15', look: { f14: 1 }, scene: 'amend',
    fig: "수정헌법 제14조와 제15조",
  },
  {
    kicker: '10.4', title: "새로운 삶과 소작제", sub: "자유와 그 한계",
    body: `
      <p class="lede">처음으로 남부의 흑인이 투표하고 공직을 맡았어요. 수백 명이 주 의회에서 일했고, ${M.REVELS.date}에 ${M.REVELS.state} 출신의 <b>하이럼 리벨스</b>가 미국 최초의 흑인 상원의원이 되었어요.</p>
      <p>해방된 사람들은 학교와 교회를 세웠고, 하워드 대학과 피스크 대학 같은 대학이 세워졌어요. 하지만 대부분은 땅이 없었어요. 의회는 많은 사람이 바랐던 농장을 끝내 주지 않았고, 그래서 많은 사람이 <b>소작농</b>이 되었어요. 땅 주인의 땅에서 농사짓고 수확물의 한 몫으로 대가를 치렀어요.</p>
      <p>그림은 지어낸 예를 따라가요. 한 가족이 면화 ${M.SHARE.bales}포를 길러요. 땅 주인이 절반인 ${M.ownerBales()}포를 가져가요. 가족은 외상으로 산 식량과 물건 값으로 가게에 ${M.SHARE.store}포어치를 빚져요. 가족에게 남는 것은 ${M.kept()}포뿐이라 앞서 나가기에 부족하고, 다음 해에 또 빌려요. 많은 가족이 해마다 빚에 갇혔어요.</p>`,
    cam: { target: [ST.share, 1.2, 0], az: 0, el: 26, dist: 40 }, lit: 'family', look: {}, scene: 'share',
    fig: "소작농의 한 해(지어낸 예)",
  },
  {
    kicker: '10.5', title: "재건 시대의 끝", sub: `1877년과 그 뒤`,
    body: `
      <p class="lede">재건에 반대한 남부의 백인들은 흔히 폭력을 써서 재건에 맞섰어요.</p>
      <p><b>쿠 클럭스 클랜</b> 같은 집단은 흑인 유권자와 그들의 백인 동맹을 공포에 떨게 했어요. 의회는 클랜을 막는 법을 통과시켰지만, 시간이 지나면서 북부 사람들은 관심을 잃었고, 1873년에 경제 불황이 시작되었으며, 재건에 반대한 민주당이 주를 하나씩 되찾았어요. 주가 어두워지는 것을 보세요.</p>
      <p>${M.END.election}년 대통령 선거는 결과를 두고 다툼이 있었어요. <b>${M.END.compromise}년 타협</b>에서 민주당은 공화당의 러더퍼드 B. 헤이스가 대통령이 되도록 두었고, 연방군은 남부에서 철수했어요. 재건은 끝났어요.</p>
      <p>그 뒤 남부 주들은 흑인과 백인을 분리하는 <b>짐 크로 법</b>을 통과시켰고, 인두세, 글 읽기 시험, 폭력으로 흑인 남성이 투표하지 못하게 했어요. 1896년 Plessy v. Ferguson 사건에서 연방 대법원은 “separate but equal”(분리하되 평등한) 시설을 허용했어요. 수정헌법 제14조와 제15조의 약속은 1950년대와 1960년대의 민권 운동 때까지 남부에서 지켜지지 않았어요.</p>`,
    cam: MAP, lit: 'redeemed', look: { end: 1 }, scene: 'south',
    fig: "주마다 끝난 재건",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const am = ([n, p, r, w]) => [`a${n}`, { text: `수정헌법 제${n}조: ${w}.`, facts: () => [["의회 통과", p], ['ratified', r]] }];
export const PLATES = {
  ...Object.fromEntries(M.AMENDS.map(am)),
  land: { text: "예전 남부연합 주들.", facts: s => [['year', `${Math.floor(M.reYear(s.c))}`]] },
  readmitted: { text: "의회에 복귀한 주들.", facts: s => [["지금까지", `${M.readmitted(M.reYear(s.c))} of ${M.STATES.length}`]] },
  redeemed: { text: "재건에 반대한 민주당이 다시 주도권을 잡은 주들.", facts: s => [["지금까지", `${M.redeemed(M.reYear(s.c))} of ${M.STATES.length}`]] },
  owner: { text: "땅 주인의 몫: 수확물의 절반.", facts: () => [['bales', `${M.ownerBales()}`]] },
  store: { text: "가게의 몫: 한 해 동안 외상으로 산 식량과 물건.", facts: () => [['bales', `${M.SHARE.store}`]] },
  family: { text: "가족에게 남는 것.", facts: () => [['bales', `${M.kept()} of ${M.SHARE.bales}`]] },
  crop: { text: "지어낸 예에서 한 해의 면화 수확.", facts: () => [['bales', `${M.SHARE.bales}`]] },
};
