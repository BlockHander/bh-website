// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every fact and date comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const W = M.WORK;
const wave = { text: "파도: 이 판화의 구도를 단순화해 만든 종이 모형.", facts: () => [['color', "프러시안 블루"], ['shape', "갈퀴 같은 거품이 있는 말려 올라가는 파도 마루"]] };
const boats = { text: `파도 속에서 힘껏 노를 젓는 길고 좁은 배 ${M.BOATS}척.`, facts: () => [['boats', `${M.BOATS}`]] };
const fuji = { text: "후지산: 연작 전체의 주제이면서, 그림에서 가장 작은 것.", facts: () => [["그림 속 크기", 'small'], ['place', "가운데, 말려 올라간 파도 아래"]] };

export const PAGES = [
  {
    kicker: "4장", title: "문화와 시대를 넘나드는 미술", sub: "어떤 미술 작품이든 보고, 말하고, 판단하는 방법",
    body: `
      <p class="lede">모든 문화와 모든 시대의 사람들이 미술을 만들었습니다. 미술을 자세히 보고, 본 것을 말로 옮기는 것은 배울 수 있는 기술입니다.</p>
      <p>미술 비평가들은 흔히 네 단계로 작업하며, 항상 이 순서입니다.</p>
      ${tbl(['step', "질문", "하는 일"], M.STEPS.map(([k, q, d], i) => [`${i + 1}. ${k}`, q, d]))}
      <p>순서가 중요합니다. 먼저 판단하면(“마음에 안 들어”) 더 이상 보지 않게 됩니다. 먼저 묘사하고 분석하면 증거가 생기므로, 판단이 기분 이상의 것이 됩니다.</p>
      <p>이 단원은 일본의 유명한 판화 한 점으로 네 단계를 모두 거친 뒤, 다른 곳과 다른 시대의 미술과 나란히 놓아 봅니다.</p>`,
    cam: cam('steps', 46, { dy: 4, el: 8 }), lit: 'step_describe', look: {}, scene: 'steps',
    fig: "네 단계",
  },
  {
    kicker: '4.1', title: "묘사", sub: "있는 것, 그리고 그것뿐",
    body: `
      <p class="lede">작품: <b>${W.title}</b>, 흔한 이름은 <b>${W.nick}</b>, 작가는 ${W.artist}, ${W.date}.</p>
      <p><b>묘사</b>하려면 누구나 볼 수 있는 것만 적습니다. 아직 의견은 넣지 않습니다.</p>
      ${tbl(["보이는 것", 'details'], M.SEE)}
      <p>크기를 보세요. 약 ${W.cm[0]} × ${W.cm[1]} cm로, 공책 한 장보다 큽니다. 여러 번 찍어 싸게 팔려고 만든 것이지, 박물관에 홀로 걸리려고 만든 것이 아닙니다.</p>
      <p>그림은 판화의 구도를 단순화한 종이 모형이며, 판화 자체가 아닙니다.</p>`,
    cam: cam('wave', 40, { dy: 3, el: 6 }), lit: 'wave1', look: {}, scene: 'wave',
    fig: "종이 모형으로 만든 거대한 파도",
  },
  {
    kicker: '4.2', title: "분석", sub: "요소와 원리가 쓰이는 방식",
    body: `
      <p class="lede"><b>분석</b>하려면 1장의 용어를 써서 작품이 어떻게 짜여 있는지 설명합니다.</p>
      <ul class="rules"><li><b>움직임:</b> 시선은 파도를 타고 올라가 갈퀴 같은 말림을 돌아 후지산으로 떨어집니다.</li><li><b>크기와 대비:</b> 거대한 파도와 작디작은 배와 작은 산의 대비입니다.</li><li><b>강조:</b> 후지산은 작지만 가운데 가까이에 있고, 말려 올라간 파도 아래 움푹한 곳에 틀 지어져 있습니다.</li><li><b>반복:</b> 앞쪽의 작은 파도는 후지산을 닮은 봉우리를 갖고 있어서, 이 메아리가 둘을 하나로 묶습니다.</li><li><b>색:</b> 제한된 파랑 팔레트가 그림을 통일시킵니다.</li></ul>
      <p>각 항목은 요소나 원리의 이름을 말하고, 그것이 어디에 있는지 말합니다. 그래서 단순히 좋다 싫다가 아니라 분석이 됩니다.</p>`,
    cam: cam('path', 40, { dy: 3, el: 6 }), lit: 'eyepath', look: {}, scene: 'path',
    fig: "시선이 따라가는 길",
  },
  {
    kicker: '4.3', title: "해석", sub: "의미와 그것을 설명해 주는 배경",
    body: `
      <p class="lede"><b>해석</b>하려면 작품이 무엇을 뜻하는지, 어떤 느낌인지 말하고, 앞의 두 단계에서 얻은 증거로 뒷받침합니다.</p>
      <p>한 가지 해석: 바다는 거대하고 위험하며, 배 안의 사람들은 작고 힘겹게 싸우고, 후지산은 그 모든 것 너머에서 고요하게 가만히 있습니다. 자연의 힘과 오래 이어지는 것의 대비입니다.</p>
      <p><b>배경</b>, 곧 언제, 어디서, 왜 만들어졌는지에 대한 사실은 해석을 더 단단하게 해 줍니다. 하지만 <b>관련 있는</b> 사실만 그렇습니다.</p>
      ${tbl(['fact', "설명에 도움이 되는가?"], M.CONTEXT.map(([t, r]) => [t, r ? 'yes' : 'no']))}
      <p>호쿠사이는 이 작품을 만들 때 약 ${M.AGE[0]}살이었고 ${W.place}에 살았습니다.</p>`,
    cam: cam('context', 48, { dy: 3, el: 10 }), lit: 'cards', look: {}, scene: 'context',
    fig: "관련 있는 배경 분류하기",
  },
  {
    kicker: '4.4', title: "판단", sub: "기준으로 뒷받침한 판단",
    body: `
      <p class="lede"><b>판단</b>하려면 작품이 성공했는지 결정하고, 그 이유를 말합니다. 좋은 판단은 <b>기준</b>, 곧 견주어 보는 잣대를 씁니다.</p>
      ${tbl(['criterion', "질문"], [['composition', "부분들이 함께 작용해 시선을 이끄는가?"], ['craftsmanship', "솜씨와 정성으로 만들어졌는가?"], ['expression', "무언가를 느끼게 하거나 생각하게 하는가?"], ['originality', "새로운 생각이거나 새로운 표현 방식인가?"]])}
      <p>막대는 한 감상자의 평가를 ${M.MAXR}점 만점으로 예로 보여 줍니다. 다른 감상자는 다르게 저울질할 수 있습니다. 판단을 강하게 만드는 것은 점수가 아니라, 각 평가가 증거를 가리킨다는 점입니다.</p>
      <p>자기 작품도 같은 방식으로 판단할 수 있습니다. 예술가들이 작품을 고치는 방법입니다.</p>`,
    cam: cam('judge', 36, { dy: 2.6 }), lit: 'ratings', look: {}, scene: 'judge',
    fig: "네 가지 기준과 평가",
  },
  {
    kicker: '4.5', title: "문화와 시대를 넘나들며", sub: "미술이 만든 사람들에 대해 알려 주는 것",
    body: `
      <p class="lede">미술은 사람들이 어떻게 살았고 무엇을 소중히 여겼는지 보여 줍니다. 같은 네 단계가 어느 곳, 어느 시대의 미술에도 통합니다.</p>
      ${tbl(['work', 'where', 'when'], M.TIMELINE.map(([, n, p, d]) => [n, p, d]))}
      <p>연표는 가장 오래된 것부터 순서대로 놓습니다. 축척은 맞지 않습니다. 라스코에서 피라미드까지의 간격만 해도 12,000년이 넘습니다.</p>
      <p>작품마다 충족하는 필요가 다릅니다. 통치자의 무덤, 여신의 신전, 누구나 살 수 있는 판화. “누가, 누구를 위해 만들었을까?”라고 묻는 것도 해석의 일부입니다. 미술은 여행하기도 합니다. ${W.nick} 같은 일본 판화는 1800년대 후반 유럽의 화가들이 모았고, 빈센트 반 고흐도 그중 몇 점을 모사했습니다.</p>`,
    cam: cam('time', 70, { dy: 2.6, el: 8 }), lit: 'works', look: {}, scene: 'time',
    fig: "작품들의 연표",
  },
];

export const PLATES = {
  ...Object.fromEntries(M.STEPS.map(([k, q, d], i) => [`step_${k}`, { text: `${i + 1}단계, ${k}: ${q}`, facts: () => [['you', d]] }])),
  wave1: wave, wave2: wave, boats1: boats, boats2: boats, fuji1: fuji, fuji2: fuji,
  eyepath: { text: "파도의 곡선이 정한, 시선이 따라가는 길.", facts: () => [['from', "파도의 왼쪽 아래"], ['to', "후지산"]] },
  frame: { text: "말려 올라간 파도 아래의 움푹한 곳이 후지산을 둘러싼 틀 구실을 합니다.", facts: () => [['frames', "후지산"]] },
  trays: { text: "두 개의 쟁반: 의미를 설명하는 데 도움이 되는 배경과 도움이 되지 않는 배경.", facts: () => [['relevant', `${M.CONTEXT.filter(x => x[1]).length}`], ["관련 없음", `${M.CONTEXT.filter(x => !x[1]).length}`]] },
  cards: { text: "작품에 대한 사실을 하나씩 분류합니다.", facts: s => { const [t, r] = M.CONTEXT[M.contextAt(s).k]; return [['fact', t], ['relevant', r ? 'yes' : 'no']]; } },
  criteria: { text: `네 가지 기준, 각각 ${M.MAXR}점 만점의 눈금.`, facts: () => M.CRITERIA.map(([n]) => [n, `${M.MAXR}점 만점`]) },
  ratings: { text: "한 감상자의 평가, 기준을 쓴 판단의 예.", facts: () => M.CRITERIA.map(([n, v]) => [n, `${v}`]) },
  timeline: { text: "약 17,000년 전부터 1889년까지의 연표, 순서대로이지만 축척은 맞지 않음.", facts: () => [['works', `${M.TIMELINE.length}`]] },
  works: { text: "여섯 문화에서 나온 작품 여섯 점.", facts: s => { const [, n, p, d] = M.TIMELINE[M.timeAt(s).k]; return [['work', n], ['where', p], ['when', d]]; } },
};
