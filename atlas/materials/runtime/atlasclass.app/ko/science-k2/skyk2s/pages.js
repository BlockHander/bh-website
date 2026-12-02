// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const winter = M.HOURS5[11], summer = M.HOURS5[5];

export const PAGES = [
  {
    kicker: "6단원", title: "하늘의 규칙", sub: "해, 달, 별",
    body: `
      <p class="lede">아침마다 해가 떠요. 저녁마다 해가 져요.</p>
      <p>해는 <b>동쪽</b>에서 떠요. 한낮에는 하늘 높이 있어요. <b>서쪽</b>으로 져요.</p>
      <p>하늘에는 규칙이 있어요. 같은 일이 되풀이되어서 다음에 무슨 일이 일어날지 알 수 있어요.</p>
      <p class="note">해를 똑바로 쳐다보지 마세요. 눈이 다칠 수 있어요.</p>`,
    cam: cam('open', 34, { dy: 2.6 }), lit: 'sun0', look: {}, scene: 'open',
    fig: "하루 동안 해가 지나가는 길",
  },
  {
    kicker: "6.1 · 1학년", title: "하루 동안의 그림자", sub: "길고, 짧고, 길어요",
    body: `
      <p class="lede">막대가 햇빛 속에 서 있어요. 그림자는 해의 반대쪽을 가리켜요.</p>
      <p>아침에는 해가 낮게 있어요. 그림자가 길어요.</p>
      <p>한낮에는 해가 높이 있어요. 그림자가 짧아요.</p>
      <p>저녁에는 해가 다시 낮아져요. 그림자가 다시 길어지는데, 이번에는 반대쪽을 가리켜요.</p>`,
    cam: cam('shadow', 31, { dy: 2.4 }), lit: 'shadow1', look: {}, scene: 'shadow',
    fig: "하루 동안 막대의 그림자",
  },
  {
    kicker: '6.2 · Grade 1', title: "낮과 밤", sub: "지구가 돌아요",
    body: `
      <p class="lede">해는 지구의 절반을 비춰요. 그쪽은 낮이에요. 반대쪽은 밤이에요.</p>
      <p>지구는 ${M.HOURS}시간마다 한 바퀴를 돌아요. 지구가 돌면서 내가 사는 곳이 빛 속으로 들어갔다가 빛 밖으로 나와요.</p>
      <p>그래서 해가 뜨고 지는 것처럼 보여요. 사실은 지구가 도는 거예요.</p>`,
    cam: cam('spin', 32, { dy: 0.8, dx: -1.6, el: 14 }), lit: 'you2', look: {}, scene: 'spin',
    fig: "지구가 돌면서 낮에서 밤으로 바뀌어요",
  },
  {
    kicker: "6.3 · 1학년", title: "달의 모양", sub: "한 달마다 되풀이되는 규칙",
    body: `
      <p class="lede">달은 모양이 바뀌는 것처럼 보여요. 하지만 정말로 바뀌는 건 아니에요.</p>
      <p>해는 언제나 달의 절반을 비춰요. 달이 지구 둘레를 돌면서 우리는 빛나는 쪽을 더 많이 보거나 더 적게 봐요.</p>
      <p>달은 가느다란 <b>초승달</b>에서 <b>반달</b>, 둥근 <b>보름달</b>로 바뀌었다가 다시 돌아와요. 약 ${M.MONTH}일이 걸려요. 그러면 처음부터 다시 시작해요.</p>`,
    cam: cam('moon', 30, { dy: 1.6 }), lit: 'moon3', look: {}, scene: 'moon',
    fig: "한 달 동안 달의 모양",
  },
  {
    kicker: "6.4 · 1학년", title: "별", sub: "언제나 떠 있어요",
    body: `
      <p class="lede">밤에는 별이 많이 보여요. 낮에는 보이지 않아요.</p>
      <p>낮에도 별은 그 자리에 있어요. 해의 빛이 너무 밝아서 별이 가려질 뿐이에요.</p>
      <p>해도 별이에요. 우리와 가장 가까운 별이에요.</p>`,
    cam: cam('stars', 31, { dy: 3.0 }), lit: 'stars4', look: {}, scene: 'stars',
    fig: "별은 밤에 나타나요",
  },
  {
    kicker: "6.5 · 1학년", title: "긴 낮, 짧은 낮", sub: "일 년 동안의 낮 시간",
    body: `
      <p class="lede">어떤 날은 다른 날보다 낮이 더 길어요.</p>
      <p>막대는 시카고에서 달마다 하루를 골라 낮 시간이 몇 시간인지 보여 줘요.</p>
      <p>한겨울에는 낮이 약 ${winter}시간밖에 안 돼요. 한여름에는 약 ${summer}시간이에요.</p>
      <p>겨울에는 낮이 짧고, 여름에는 낮이 길어요. 이 규칙은 해마다 되풀이돼요.</p>`,
    cam: cam('year', 32, { dy: 2.8, dx: -0.3 }), lit: 'chart5', look: {}, scene: 'year',
    fig: "시카고의 낮 시간",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  land0: { text: "우리는 남쪽을 보고 있어요. 동쪽은 왼쪽, 서쪽은 오른쪽이에요.", facts: () => [['sunrise', 'east'], ['sunset', 'west']] },
  sun0: { text: "동쪽에서 올라가고 서쪽에서 내려가요.", facts: s => [['time', M.clockText(s.c)], ["하루의 한 부분", M.part(s.c)]] },
  post1: { text: "햇빛을 막아서 그림자를 만들어요.", facts: () => [['height', `${M.POST} m`]] },
  sun1: { text: "아침과 저녁에는 낮게, 한낮에는 높게 있어요.", facts: s => [["하늘에서의 높이", M.night(s.c) ? 'down' : `${Math.round(M.alt(s.c))}°`]] },
  shadow1: { text: "해가 낮으면 길고, 해가 높으면 짧아요.", facts: s => [['time', M.clockText(s.c)], ['shadow', M.night(s.c) || !isFinite(M.shadow(s.c)) ? '—' : `${M.shadow(s.c).toFixed(1)} m`]] },
  sun2: { text: "지구에서 해를 향한 절반을 비춰요.", facts: () => [['lights', "지구의 절반"]] },
  earth2: { text: "하루에 한 바퀴 돌아요.", facts: () => [["한 바퀴", `${M.HOURS} hours`]] },
  you2: { text: "내가 사는 곳이 낮으로 들어갔다가 밤으로 들어가요.", facts: s => [['now', M.facing2(s.c) ? 'day' : 'night']] },
  row3: { text: "모양은 순서대로 바뀌다가 다시 처음부터 시작해요.", facts: () => [["모든 모양", `약 ${M.MONTH}일`]] },
  moon3: { text: "빛나는 쪽을 더 많이 보거나 더 적게 봐요.", facts: s => [['shape', M.PHASES[M.phase3(s.c)]], ["삭 이후 지난 날수", `${M.day3(s.c)}`]] },
  sky4: { text: "낮에는 밝아요. 밤에는 어두워요.", facts: s => [['now', M.dark4(s.c) > 0.6 ? 'night' : 'day']] },
  stars4: { text: "언제나 거기 있어요. 낮에는 햇빛에 가려져요.", facts: () => [["그린 별", `${M.STARS}`]] },
  sun4: { text: "가장 가까운 별이에요. 그 빛이 다른 별을 가려요.", facts: () => [] },
  chart5: { text: "여름에는 낮이 길고, 겨울에는 낮이 짧아요.", facts: s => [[M.MONTHS[M.month5(s.c)], `약 ${M.HOURS5[M.month5(s.c)]}시간`], ["12월", `약 ${winter}시간`], ["6월", `약 ${summer}시간`]] },
};
