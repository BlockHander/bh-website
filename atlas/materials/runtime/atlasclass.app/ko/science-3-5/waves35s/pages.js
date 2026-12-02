// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const code = s => s.split('').join(' ').replace(/\./g, '•').replace(/-/g, '–');

export const PAGES = [
  {
    kicker: "5장", title: "파동과 정보", sub: "잔물결, 규칙, 부호",
    body: `
      <p class="lede"><b>파동</b>은 움직이는 규칙적인 모양이에요. 파동은 에너지를 이곳에서 저곳으로 옮기고, 그 모양에 메시지를 실을 수도 있어요.</p>
      <p>그림에서는 파동이 물 위를 왼쪽에서 오른쪽으로 달려요. 빨간 부표는 파동을 타고 마루에서는 위로 올랐다가 골에서는 아래로 내려가요.</p>`,
    cam: { target: [ST.wave, 0.2, 0], az: -18, el: 22, dist: 34 }, lit: 'water1', look: {}, scene: 'wave',
    fig: "물 위의 파동",
  },
  {
    kicker: "5.1 · 4학년", title: "파동의 부분", sub: "마루, 골, 진폭, 파장",
    body: `
      <p class="lede">물결 파동은 높은 곳과 낮은 곳이 규칙적으로 이어지는 모양이에요.</p>
      <ul class="rules">
        <li><b>마루</b>는 높은 곳이고, <b>골</b>은 낮은 곳이에요.</li>
        <li><b>진폭</b>은 잔잔한 수면 위로 마루가 얼마나 높이 올라오는지를 말해요. 여기서는 ${M.AMP} m예요(지어낸 크기).</li>
        <li><b>파장</b>은 마루에서 다음 마루까지의 거리예요. 여기서는 ${M.LAMBDA} m예요.</li>
      </ul>
      <p>부표에는 ${M.PERIOD}초마다 새 마루가 와요. ${M.RUN}초 동안 마루 ${M.CRESTS}개가 지나가요.</p>`,
    cam: { target: [ST.wave, 0.6, 0], az: 0, el: 10, dist: 32 }, lit: 'amp1', look: {}, scene: 'wave',
    fig: "진폭과 파장",
  },
  {
    kicker: "5.2 · 4학년", title: "파동은 물체를 움직여요", sub: "에너지는 이동하고, 물은 제자리에 있어요",
    body: `
      <p class="lede">빨간 부표를 보세요. 위아래로 오르내리지만 같은 자리에 있어요.</p>
      <p>파동은 물 위를 가로질러 움직이지만, 물 자체가 파동과 함께 이동하는 것은 아니에요. 파동이 나르는 것은 <b>에너지</b>예요. 그 에너지가 부표를 위로 들어 올렸다가 다시 내려오게 해요.</p>
      <p>해안에 닿은 파동은 모래를 움직이고 물건을 쓰러뜨릴 수 있어요. 멀리서 가져온 에너지 때문이에요.</p>`,
    cam: { target: [ST.wave, 0.4, 1], az: -30, el: 14, dist: 26 }, lit: 'float1', look: {}, scene: 'wave',
    fig: "제자리에서 오르내리는 부표",
  },
  {
    kicker: '5.3 · Grade 4', title: "더 큰 파동, 더 많은 에너지", sub: "진폭, 그리고 파동으로서의 소리",
    body: `
      <p class="lede">진폭이 더 큰 파동은 에너지를 더 많이 날라요.</p>
      <p>그림의 두 파동은 파장이 같아요. 큰 파동의 진폭은 ${M.BIG} m로, 작은 파동의 ${M.SMALL} m보다 ${M.TIMES}배 커요(지어낸 크기). 부표도 ${M.TIMES}배 높이 들어 올려요.</p>
      <p><b>소리</b>도 파동이에요. 북의 가죽은 앞뒤로 아주 빠르게 움직이며 <b>진동</b>해요. 그 진동이 공기를 밀고, 파동이 공기를 지나 여러분의 귀까지 와요. 북을 더 세게 치면 진동이 더 커져서 소리가 더 커져요.</p>`,
    cam: { target: [ST.compare + 1, 0, 0], az: -20, el: 26, dist: 32 }, lit: 'big3', look: {}, scene: 'compare',
    fig: "작은 파동과 큰 파동",
  },
  {
    kicker: '5.4 · Grade 4', title: "규칙이 메시지를 날라요", sub: "모스 부호",
    body: `
      <p class="lede">규칙적인 모양에 메시지를 실을 수 있어요. <b>모스 부호</b>에서는 글자마다 짧은 신호(점)와 긴 신호(선)의 규칙이 있어요.</p>
      ${rows(['letter', 'code'], ['S', 'O', 'E', 'T'].map(l => [l, code(M.MORSE[l])]))}
      <p>전등이 도움을 청하는 신호 <b>${M.WORD}</b>을 깜박여요: ${M.marks.map(code).join('  ')}. 선은 점보다 ${M.DASH}배 길고, 글자와 글자 사이에는 더 긴 쉼이 있어요.</p>
      <p>같은 규칙을 삐 소리나 북소리 같은 소리로도 보낼 수 있고, 배에서 깜박이는 불빛 같은 빛으로도 보낼 수 있어요.</p>`,
    cam: { target: [ST.morse, 1.1, 0], az: 0, el: 22, dist: 28 }, lit: 'code4', look: {}, scene: 'morse',
    fig: "깜박임으로 보내는 SOS",
  },
  {
    kicker: '5.5 · Grade 4', title: "1과 0으로 이루어진 부호", sub: "컴퓨터가 그림을 보내는 방법",
    body: `
      <p class="lede">컴퓨터와 휴대폰은 글, 소리, 그림을 켜짐과 꺼짐, 곧 <b>1</b>과 <b>0</b>이라는 두 가지 신호의 규칙으로 보내요. 이것을 <b>디지털</b> 부호라고 해요.</p>
      <p>그림은 가로 ${M.COLS}칸, 세로 ${M.ROWS}칸의 격자예요. 각 칸은 숫자 하나로 보내요. 1은 색칠한 칸, 0은 빈 칸이에요. 칸이 한 줄씩 차례로 도착하면 하트가 나타나요.</p>
      <p>부호에는 숫자가 ${M.CELLS}개 있고, 그중 ${M.ONES}개가 1이에요. 진짜 사진도 같은 방식인데, 칸이 수백만 개예요.</p>`,
    cam: { target: [ST.pixels + 0.8, 0, 0], az: 0, el: 58, dist: 26 }, lit: 'ones5', look: {}, scene: 'pixels',
    fig: "한 칸씩 나타나는 하트",
  },
];

export const PLATES = {
  water1: { text: "물의 표면이에요. 마루와 골의 모양이 오른쪽으로 움직여요.", facts: () => [['wavelength', `${M.LAMBDA} m`], ['amplitude', `${M.AMP} m`]] },
  calm1: { text: "잔잔한 수면: 파동이 없을 때 물이 있는 높이예요.", facts: () => [] },
  float1: { text: "부표예요. 파동이 지나가는 동안 한자리에서 위아래로 오르내려요.", facts: s => [["현재 높이", `${M.height(0, s.c).toFixed(1)} m`], ["지나간 마루", String(M.passed(s.c))]] },
  amp1: { text: "진폭: 잔잔한 수면에서 마루까지예요.", facts: () => [['amplitude', `${M.AMP} m`]] },
  wl1: { text: "파장: 마루에서 다음 마루까지예요.", facts: () => [['wavelength', `${M.LAMBDA} m`], ["마루가 지나가는 간격", `${M.PERIOD} s`]] },
  small3: { text: "작은 파동이에요. 부표를 조금만 들어 올려요.", facts: () => [['amplitude', `${M.SMALL} m`]] },
  big3: { text: "파장이 같은 큰 파동이에요. 에너지를 더 많이 날라요.", facts: () => [['amplitude', `${M.BIG} m`], ["작은 파동의 몇 배", String(M.TIMES)]] },
  lamp4: { text: "신호등이에요. 짧은 깜박임은 점, 긴 깜박임은 선이에요.", facts: s => [['lamp', M.flashAt(s.c) >= 0 ? 'on' : 'off']] },
  code4: { text: `메시지 ${M.WORD}예요. 깜박임 하나에 표시 하나가 있어요. 빨간 표시를 지금 보내고 있어요.`, facts: () => M.marks.map((m, i) => [M.WORD[i], code(m)]) },
  grid5: { text: "그림: 한 번에 한 칸씩 보내는 칸들의 격자예요.", facts: s => [["받은 칸", `${M.sent(s.c)} of ${M.CELLS}`]] },
  ones5: { text: "1: 하트를 이루는 색칠한 칸이에요.", facts: () => [['1s', String(M.ONES)]] },
  zeros5: { text: "0: 하트 둘레의 빈 칸이에요.", facts: () => [['0s', String(M.CELLS - M.ONES)]] },
};
