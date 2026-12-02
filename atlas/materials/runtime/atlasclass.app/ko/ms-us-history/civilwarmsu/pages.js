// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, NP } from './world.js';

const k = n => n.toLocaleString('en-US');
const MAP = { target: NP(-86, 36), az: 0, el: 58, dist: 68 };

export const PAGES = [
  {
    kicker: "9장", title: "남북 전쟁", sub: '1861–1865',
    body: `
      <p class="lede">1861년부터 1865년까지 미국인들은 나라 역사상 가장 많은 사람이 죽은 전쟁에서 서로 싸웠어요.</p>
      <p>지도는 양쪽 편을 보여 줘요. <b>북부(연방)</b>는 파란색, <b>남부연합</b>은 빨간색이에요. 남부연합은 연방에서 탈퇴한 11개 주예요. 핀은 이 단원의 전투와 장소를 나타내요. 파란색은 북부의 승리, 빨간색은 남부연합의 승리예요.</p>
      <p>전쟁은 연방을 지키려는 싸움으로 시작했어요. 곧 노예제를 끝내려는 전쟁이 되기도 했고, 연방이 회복되고 4백만 명이 자유를 얻으며 끝났어요.</p>`,
    cam: MAP, lit: 'confederacy', look: {}, scene: 'map',
    fig: "북부와 남부연합",
  },
  {
    kicker: '9.1', title: "포트 섬터와 양쪽 편", sub: "1861년 4월",
    body: `
      <p class="lede">${M.SUMTER}, 남부연합의 대포가 사우스캐롤라이나주 찰스턴 항구에 있던 북부의 요새 포트 섬터를 쏘았어요. 전쟁이 시작되었어요.</p>
      <p>링컨은 반란을 진압할 지원병을 불렀어요. 그러자 버지니아, 아칸소, 노스캐롤라이나, 테네시, 이렇게 4개 주가 더 남부연합에 들어갔어요.</p>
      <p>북부는 군대에 필요한 거의 모든 것이 더 많았어요. 인구는 약 ${M.SIDES.unionPop}백만 명으로, 남부의 약 ${M.SIDES.csaPop}백만 명보다 많았어요. 남부 인구 중 약 ${M.SIDES.enslaved}백만 명은 노예였고 싸우는 것이 허락되지 않았어요. 북부는 나라 공장 생산품의 약 ${M.SIDES.unionMfg}%를 만들었고 철도 대부분을 가지고 있었어요.</p>
      <p>남부에게도 유리한 점이 있었어요. 정복하지 않고 자기 땅만 지키면 되었고, 병사들은 자기 집을 위해 싸웠어요. <b>로버트 E. 리</b> 같은 뛰어난 장군도 있었어요. 또 면화를 사 가는 영국이 도와주기를 바랐어요.</p>`,
    cam: { target: [ST.sides, 2.8, 0], az: 0, el: 12, dist: 36 }, lit: 'unionres', look: {}, scene: 'sides',
    fig: "양쪽 편, 1861년",
  },
  {
    kicker: '9.2', title: "전략과 초기 전투", sub: '1861–1862',
    body: `
      <p class="lede">북부의 계획은 커다란 뱀처럼 남부를 죄는 것이었어요. 바로 <b>아나콘다 계획</b>이에요.</p>
      <ul class="rules">
        <li>남부 항구를 해군으로 <b>봉쇄</b>해서 면화가 나가고 무기가 들어오지 못하게 해요(파란 배).</li>
        <li><b>미시시피강</b>을 차지해서 남부연합을 둘로 갈라요(파란 선).</li>
        <li>남부연합의 수도인 버지니아주 리치먼드를 점령해요.</li>
      </ul>
      <p>전쟁은 금방 끝나지 않았어요. 1861년 7월 첫 번째 불런 전투에서 북부 병사들은 워싱턴으로 도망쳤어요. 메릴랜드주 <b>앤티텀</b>에서는 ${M.PLACES[2][1]}, 약 ${k(M.ANTIETAM.casualties)}명이 죽거나 다치거나 행방불명이 되었어요. 미국 역사에서 하루에 가장 많은 피해가 난 날이었어요. 리의 군대는 버지니아로 물러났고, 링컨은 기다리던 기회를 얻었어요.</p>`,
    cam: MAP, lit: 'blockade', look: { anaconda: 1 }, scene: 'map',
    fig: "아나콘다 계획",
  },
  {
    kicker: '9.3', title: "노예 해방 선언", sub: M.EP.date,
    body: `
      <p class="lede">앤티텀 전투 뒤에 링컨은 ${M.EP.date}에 아직 반란 중인 주들의 노예를 해방하겠다고 발표했어요.</p>
      <p>선언문에는 이렇게 쓰여 있었어요.</p>
      <blockquote>“${M.FREE}.”</blockquote>
      <p>이 선언은 남부연합의 주(빨간색)에만 적용되었어요. 연방에 남은 경계주(어두운 색)의 노예는 해방하지 않았어요. 링컨이 그 주들을 잃을 수는 없었기 때문이에요. 처음에는 북부가 남부를 차지하지 못해서 해방된 사람이 적었어요. 하지만 북군이 나아갈 때마다 자유가 따라왔고, 전쟁은 노예제에 맞선 싸움이 되었어요.</p>
      <p>또 흑인 남성이 북부의 육군과 해군에 들어갈 수 있게 되었어요. 육군에서 복무한 흑인 병사는 약 ${k(M.EP.soldiers)}명으로, 육군의 약 ${M.EP.share}%였어요. 매사추세츠 제54연대가 그 예예요.</p>`,
    cam: MAP, lit: 'confederacy', look: { emancip: 1 }, scene: 'map',
    fig: "선언이 적용된 곳",
  },
  {
    kicker: '9.4', title: "게티즈버그와 빅스버그", sub: "전환점, 1863년 7월",
    body: `
      <p class="lede">1863년 7월에 북부는 하루 간격으로 두 번의 큰 승리를 거두었어요.</p>
      <p>펜실베이니아주 <b>게티즈버그</b>(${M.PLACES[3][1]})에서 리의 북부 침공이 막혔고, 리는 다시는 침공하지 못했어요. 미시시피주 <b>빅스버그</b>에서는 율리시스 S. 그랜트의 오랜 포위가 ${M.PLACES[4][1]}에 끝났고, 북부가 미시시피강 전체를 차지했어요. 남부연합은 둘로 갈라졌어요.</p>
      <p>${M.GA.date}, 링컨은 게티즈버그의 새 묘지에서 연설했어요. 연설은 약 2분 걸렸어요. 연설은 이렇게 시작했어요.</p>
      <blockquote>“${M.SCORE}”</blockquote>
      <p>“Four score and seven years”는 87년이에요. ${1863} − 87 = ${M.scoreYear()}, 바로 독립 선언서가 나온 해예요. 링컨은 미국인들에게 이렇게 결의하자고 하며 연설을 마쳤어요.</p>
      <blockquote>“${M.PEOPLE}”</blockquote>`,
    cam: { target: NP(-84, 37), az: 0, el: 58, dist: 54 }, lit: 'battles', look: {}, scene: 'map',
    fig: "게티즈버그와 빅스버그, 1863년 7월",
  },
  {
    kicker: '9.5', title: "전쟁의 끝", sub: '1864–1865',
    body: `
      <p class="lede">링컨은 그랜트를 북군 전체의 총사령관으로 삼았어요. 그랜트는 버지니아에서 쉬지 않고 리와 싸웠고, 윌리엄 테컴세 셔먼 장군은 조지아를 가로질러 행진했어요.</p>
      <p>셔먼은 1864년 9월에 애틀랜타를 차지했고, 덕분에 링컨은 ${M.END.reelected} 재선에서 이겼어요. 그 뒤 셔먼의 군대는 서배나의 바다까지 행진하며 철도, 농장, 보급품을 파괴했어요. 군대뿐 아니라 남부가 싸울 수 있는 힘 자체를 노린 <b>총력전</b>이었어요(파란 선).</p>
      <p>${M.END.appomattox}, 리는 버지니아주 <b>애퍼매톡스 청사</b>에서 그랜트에게 항복했어요. 5일 뒤인 ${M.END.shot}, 링컨은 포드 극장에서 존 윌크스 부스의 총에 맞았고 다음 날 아침 세상을 떠났어요.</p>
      <p>전쟁은 연방을 지켰고 노예제를 끝냈어요. 하지만 대가는 끔찍했어요. 오래 쓰인 계산으로는 약 ${k(M.END.deaths)}명의 병사가 죽었고, 2011년 연구는 약 ${k(M.END.newer)}명으로 추정했어요. 남부 대부분이 폐허가 되었어요.</p>`,
    cam: { target: NP(-81, 35), az: 0, el: 58, dist: 46 }, lit: 'march', look: { end: 1 }, scene: 'map',
    fig: "셔먼의 행진과 애퍼매톡스",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "종이 부조로 만든 북아메리카.", facts: () => [] },
  confederacy: { text: "남부연합: 탈퇴한 11개 주.", facts: () => [['states', `${M.SIDES.csaStates}`], ['capital', "버지니아주 리치먼드"], ['president', "제퍼슨 데이비스"]] },
  union: { text: "북부: 연방에 남은 주들과 서부 준주.", facts: () => [['states', `${M.SIDES.unionStates}`], ['president', "에이브러햄 링컨"]] },
  border: { text: "경계주: 연방에 남은 노예주. 노예 해방 선언은 이곳에 적용되지 않았어요.", facts: () => [] },
  blockade: { text: "아나콘다 계획: 해안을 봉쇄하고 미시시피강을 차지해요.", facts: () => [["북부가 차지한 미시시피강", M.PLACES[4][1]]] },
  battles: { text: "전쟁의 전투와 장소.", facts: () => M.PLACES.map(([n, d]) => [n, d]) },
  march: { text: "애틀랜타에서 바다까지, 그리고 캐롤라이나를 지나 북쪽으로 이어진 셔먼의 행진.", facts: () => [['began', "1864년 11월"]] },
  resources: { text: "1861년 양쪽의 인구와 공장 생산품.", facts: () => [] },
  unionres: { text: "북부.", facts: () => [['people', `약 ${M.SIDES.unionPop} million`], ["공장 생산품", `약 ${M.SIDES.unionMfg}%`]] },
  csares: { text: "남부연합. 막대의 어두운 부분은 노예예요.", facts: () => [['people', `약 ${M.SIDES.csaPop} million`], ['enslaved', `약 ${M.SIDES.enslaved} million`], ["공장 생산품", `약 ${100 - M.SIDES.unionMfg}%`]] },
};
