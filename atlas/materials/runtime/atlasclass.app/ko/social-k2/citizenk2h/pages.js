// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every count and year comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0.9, dz = 0, az = 0, el = 26 } = {}) => ({ target: [ST[k] + dx, dy, dz], az, el, dist });
const [A, B] = M.CHOICES2;

export const PAGES = [
  {
    kicker: "6단원", title: "좋은 시민이 되기", sub: "투표, 지도자, 상징",
    body: `
      <p class="lede"><b>시민</b>은 마을이나 나라의 한 구성원입니다.</p>
      <p>좋은 시민은 규칙을 지키고, 다른 사람을 돕고, 우리 마을을 가꿉니다.</p>
      <p>많은 학교에서 아침마다 깃발을 올립니다.</p>`,
    cam: cam('open', 27, { dy: 1.8, dx: 0.8 }), lit: 'flag0', look: {}, scene: 'open',
    fig: "깃발이 올라갑니다",
  },
  {
    kicker: '6.1', title: "좋은 시민", sub: "정직하고, 공정하고, 친절하고, 도와주는 사람",
    body: `
      <p class="lede">좋은 시민은 다른 사람을 아낍니다.</p>
      <ul class="rules">
        <li><b>정직:</b> 진실을 말합니다.</li>
        <li><b>공정:</b> 차례를 지키고 나눕니다.</li>
        <li><b>친절:</b> 도움이 필요한 사람을 돕습니다.</li>
        <li><b>책임감:</b> 맡은 일을 하고 물건을 소중히 다룹니다.</li>
      </ul>
      <p>친구가 책 ${M.BOOKS1}권을 떨어뜨렸습니다. 도우미가 책을 주워서 돌려줍니다.</p>`,
    cam: cam('help', 17, { dy: 0.5, el: 30 }), lit: 'helper1', look: {}, scene: 'help',
    fig: "손을 보태기",
  },
  {
    kicker: '6.2', title: "투표", sub: "한 사람이 한 표",
    body: `
      <p class="lede">여러 사람이 무언가를 골라야 할 때 <b>투표</b>를 할 수 있습니다.</p>
      <p>사람마다 <b>한</b> 표를 가집니다. 모든 표는 똑같이 셉니다.</p>
      <p>이 반은 반 동물을 투표로 정합니다. ${A} 또는 ${B}. 어린이 ${M.VOTERS2}명이 투표합니다. ${A}: ${M.VOTES2[0]}표. ${B}: ${M.VOTES2[1]}표.</p>
      <p>표를 가장 많이 받은 쪽이 이깁니다. 이긴 쪽: ${M.CHOICES2[M.WINNER2]}.</p>`,
    cam: cam('vote', 22, { dy: 1.6 }), lit: 'hamster2', look: {}, scene: 'vote',
    fig: `${A} 아니면 ${B}?`,
  },
  {
    kicker: '6.3', title: "지도자와 정부", sub: "마을, 주, 나라",
    body: `
      <p class="lede"><b>정부</b>는 법을 만들고 마을, 주, 나라를 이끄는 사람들의 모임입니다.</p>
      <ul class="rules">${M.LEVELS3.map(([lvl, who, where]) => `<li><b>${who}</b>이(가) ${lvl}을(를) 이끕니다${lvl === 'country' ? '. The president works in the White House, in Washington, D.C.' : ''}${lvl === 'state' ? `. Our country has ${M.STATES3} states` : ''}.</li>`).join('')}</ul>
      <p>정부는 도로, 학교, 공원, 소방관 같은 일도 해 줍니다.</p>
      <p>어른 시민들은 투표해서 이 지도자들을 뽑습니다.</p>`,
    cam: cam('leaders', 31, { dy: 0.6, el: 30 }), lit: 'pin3', look: {}, scene: 'leaders',
    fig: "누가 어디를 이끌까",
  },
  {
    kicker: '6.4', title: "우리나라의 상징", sub: "깃발과 그 밖의 것들",
    body: `
      <p class="lede"><b>상징</b>은 다른 무언가를 나타내는 것입니다.</p>
      <p>미국 국기에는 줄무늬가 ${M.STRIPES4}개 있습니다. 빨간색 ${M.RED4}개와 흰색 ${M.WHITE4}개입니다. 이 줄무늬는 첫 주가 된 식민지 ${M.STRIPES4}곳을 뜻합니다.</p>
      <p>파란 바탕에 흰 별이 ${M.STARS4}개 있습니다. 주 ${M.STARS4}개마다 별이 하나씩입니다.</p>
      <p>다른 상징으로는 흰머리수리, 자유의 여신상, 자유의 종이 있습니다.</p>`,
    cam: cam('flag', 25, { dy: 2.7, el: 8 }), lit: 'flag4', look: {}, scene: 'flag',
    fig: `줄무늬 ${M.STRIPES4}개, 별 ${M.STARS4}개`,
  },
  {
    kicker: '6.5', title: "독립 기념일", sub: "우리나라의 생일",
    body: `
      <p class="lede">미국에는 생일이 있습니다. <b>7월 4일</b>입니다.</p>
      <p>${M.Y0}년 7월 4일에 식민지 ${M.STRIPES4}곳의 지도자들이 영국에서 벗어나 자유롭다고 말했습니다. 그들은 <b>독립 선언서</b>에 그 말을 썼습니다.</p>
      <p>${M.Y0}년에서 ${M.Y1}년까지는 ${M.YEARS5}년입니다. ${M.Y1}년에 나라는 ${M.YEARS5}살이 됩니다.</p>`,
    cam: cam('july', 29, { dx: -1, dy: 0.8, el: 8 }), lit: 'now5', look: {}, scene: 'july',
    fig: `${M.Y0}에서 ${M.Y1}까지`,
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  school0: { text: "우리 학교.", facts: () => [['flag', "날마다 펄럭입니다"]] },
  pole0: { text: "깃발이 깃대를 올라갑니다.", facts: s => [['flag', M.raise0(s.c) > 0.95 ? "최고점에서" : "올라가는 중"]] },
  flag0: { text: "미국 국기.", facts: () => [['stripes', `${M.STRIPES4}`], ['stars', `${M.STARS4}`]] },
  friend1: { text: "도움이 필요한 친구.", facts: () => [['dropped', `${M.BOOKS1} books`]] },
  books1: { text: "떨어진 책들.", facts: s => [['books', M.give1(s.c) > 0.99 || M.drop1(s.c) < 0.01 ? "손에 들고 있음" : "바닥에 있음"]] },
  helper1: { text: "좋은 시민은 돕습니다.", facts: () => [['is', "친절하고 도와줌"]] },
  votes2: { text: "한 사람이 한 표씩.", facts: s => [["던진 표", `${M.cast2(s.c)} of ${M.VOTERS2}`]] },
  fish2: { text: `${A}에 던진 표.`, facts: s => [['votes', `${M.tally2(M.cast2(s.c))[0]}`]] },
  hamster2: { text: `${B}에 던진 표.`, facts: s => [['votes', `${M.tally2(M.cast2(s.c))[1]}`]] },
  town3: { text: "시장은 마을이나 도시를 이끕니다.", facts: () => [["일하는 곳", M.LEVELS3[0][2]]] },
  state3: { text: "주지사는 주를 이끕니다.", facts: () => [["일하는 곳", M.LEVELS3[1][2]], ['states', `${M.STATES3}`]] },
  country3: { text: "대통령은 나라를 이끕니다.", facts: () => [["일하는 곳", "백악관"]] },
  pin3: { text: "지금 이름이 불린 지도자.", facts: s => [[M.LEVELS3[M.level3(s.c)][0], M.LEVELS3[M.level3(s.c)][1]]] },
  flag4: { text: "줄무늬는 13개 식민지, 별은 50개 주를 뜻합니다.", facts: s => [['stripes', `${M.stripes4(s.c)} of ${M.STRIPES4}`], ['stars', `${M.stars4(s.c)} of ${M.STARS4}`]] },
  line5: { text: `${M.Y0}부터 ${M.Y1}까지.`, facts: () => [['years', `${M.YEARS5}`]] },
  declaration5: { text: "독립 선언서.", facts: () => [['adopted', `${M.Y0}년 7월 4일`]] },
  now5: { text: "1776년 이후의 해.", facts: s => [['year', `${M.year5(s.c)}`], ["지나간 해", `${M.year5(s.c) - M.Y0}`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/citizenk2h.mjs
