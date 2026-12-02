// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "1장", title: "힘과 자석", sub: "밀기, 당기기, 균형, 그리고 자석",
    body: `
      <p class="lede"><b>힘</b>은 미는 것이나 당기는 것입니다. 힘은 물체를 움직이게 하고, 멈추게 하고, 빠르게 하고, 느리게 하고, 방향을 바꿉니다.</p>
      <p>그림에서 두 팀이 줄을 당깁니다. 당기는 힘이 같으면 줄은 가만히 있습니다. 다섯 번째 아이가 한쪽에 들어오면 줄은 그쪽으로 움직입니다.</p>`,
    cam: { target: [ST.tug, 1.4, 0], az: -14, el: 12, dist: 34 }, lit: 'rope1', look: {}, scene: 'tug',
    fig: "줄다리기",
  },
  {
    kicker: "1.1 · 3학년", title: "밀기와 당기기", sub: "모든 힘에는 세기와 방향이 있다",
    body: `
      <p class="lede">모든 힘에는 <b>세기</b>와 <b>방향</b>이 있습니다. 우리는 힘을 화살표로 그립니다. 화살표는 힘의 방향을 가리키고, 화살표가 길수록 힘이 셉니다.</p>
      <p>공은 곧게 굴러갑니다. 옆에서 미는 힘이 오기 전까지 공을 꺾는 것은 아무것도 없습니다. 미는 힘이 공의 <b>방향</b>을 바꾸어서 공은 약 ${M.TURN}° 꺾여 굴러갑니다.</p>
      <p>공이 움직이는 방향과 같은 방향으로 밀면 공이 빨라집니다. 움직임과 반대로 밀면 공이 느려지거나 멈춥니다.</p>`,
    cam: { target: [ST.push, 0.6, -1], az: -18, el: 42, dist: 30 }, lit: 'push2', look: {}, scene: 'push',
    fig: "미는 힘이 구르는 공의 방향을 바꾼다",
  },
  {
    kicker: "1.2 · 3학년", title: "균형 잡힌 힘과 균형 잡히지 않은 힘", sub: "크기가 같은 당김은 서로 없애고, 크기가 다른 당김은 물체를 움직인다",
    body: `
      <p class="lede">물체에 작용하는 힘이 크기가 같고 방향이 반대이면 <b>균형</b>이 잡혔다고 합니다. 물체는 움직이기 시작하지 않습니다.</p>
      <p>여기서는 아이들이 모두 똑같은 세기로 당깁니다. 왼쪽으로 ${M.LEFT}, 오른쪽으로 ${M.RIGHT} 당기니 균형이 잡혀서 깃발은 가운데 선 위에 머뭅니다.</p>
      <p>그다음 다섯 번째 아이가 오른쪽 팀에 들어옵니다. 이제 오른쪽으로 ${M.RIGHT2}, 왼쪽으로 ${M.LEFT}만 당깁니다. 힘의 <b>균형이 깨져서</b> 줄이 오른쪽으로 움직입니다.</p>
      <p>탁자 위의 책도 힘의 균형이 잡혀 있습니다. 중력이 책을 아래로 당기고, 탁자가 똑같은 세기로 위로 밉니다.</p>`,
    cam: { target: [ST.tug, 1.6, 0], az: 0, el: 8, dist: 32 }, lit: 'forces1', look: {}, scene: 'tug',
    fig: "넷 대 넷, 그다음 넷 대 다섯",
  },
  {
    kicker: '1.3 · Grade 3', title: "되풀이되는 움직임", sub: "움직임이 되풀이되면 예측할 수 있다",
    body: `
      <p class="lede">어떤 움직임은 <b>규칙</b>을 따라 되풀이됩니다. 규칙을 볼 수 있으면 다음에 무슨 일이 일어날지 예측할 수 있습니다.</p>
      <p>길이가 약 ${M.LEN} m인 사슬에 달린 그네는 약 ${M.PERIOD}초에 한 번씩 갔다가 돌아옵니다. 양 끝에서 느려지고, 잠깐 멈췄다가 되돌아옵니다.</p>
      <p>그래서 이렇게 예측할 수 있습니다. 그네가 ${M.PREDICT_N}번 흔들리는 데 약 ${M.PREDICT_T}초가 걸립니다. 예측할 수 있는 다른 규칙으로는 경사로를 굴러 내려가는 공, 위아래로 움직이는 시소, 돌아가는 팽이가 있습니다.</p>`,
    cam: { target: [ST.swing, 2.4, 0], az: 10, el: 6, dist: 26 }, lit: 'bob3', look: {}, scene: 'swing',
    fig: "박자를 지키는 그네",
  },
  {
    kicker: '1.4 · Grade 3', title: "자석과 정전기", sub: "닿지 않고도 작용하는 힘",
    body: `
      <p class="lede"><b>자석</b>은 철과 강철을 닿지 않고도 끌어당깁니다. 나무, 플라스틱, 종이, 유리, 알루미늄은 끌어당기지 않습니다.</p>
      <p>모든 자석에는 <b>N극</b>과 <b>S극</b>이 있습니다. 다른 극끼리는 <b>끌어당깁니다</b>(서로 당겨져 붙습니다). 같은 극끼리는 <b>밀어냅니다</b>(서로 밀려납니다). 그림에서 자유롭게 움직이는 자석은 미끄러져 들어오고, 뒤집히고, 밀려납니다.</p>
      <p>자석이 가까울수록 힘이 더 셉니다. 한 학급이 쌓은 종이 더미 너머로 자석 하나를 실험했습니다(가상의 결과).</p>
        ${rows(['gap', "붙잡은 클립"], M.CLIPS.map(([cm, n]) => [`${cm} cm`, String(n)]))}
      <p><b>정전기</b>도 닿지 않고 작용합니다. 풍선을 머리카락에 문지르면 풍선이 머리카락을 끌어당깁니다.</p>`,
    cam: { target: [ST.magnets + 1.6, 1, 0], az: -8, el: 18, dist: 28 }, lit: 'magB4', look: {}, scene: 'magnets',
    fig: "막대자석 두 개",
  },
  {
    kicker: "1.5 · 3학년", title: "자석으로 문제 해결하기", sub: "기준, 제한 조건, 시험",
    body: `
      <p class="lede">공학자는 문제를 해결합니다. 먼저 <b>기준</b>(설계가 해야 할 일)과 <b>제한 조건</b>(비용이나 재료 같은 한계)을 정리합니다.</p>
      <p>문제: 찬장 문이 자꾸 열립니다. 한 학급이 자석 걸쇠를 계획합니다(가상의 수).</p>
      <ul class="rules">
        <li>기준: 문을 닫아 둘 만큼 세지만(클립을 적어도 ${M.NEED.min}개 붙잡음) 어린이가 쉽게 열 수 있어야 합니다(${M.NEED.max}개를 넘게 붙잡지 않음).</li>
        <li>제한 조건: 값이 $${M.NEED.cost}을 넘지 않습니다.</li>
      </ul>
        ${rows(['design', 'magnet', "붙잡은 클립", 'cost'], M.DESIGNS.map(([n, m, k, c]) => [n, m, String(k), `$${c}`]))}
      <p>모든 설계를 같은 방법으로 시험합니다. 설계 ${M.BEST}만 모든 기준과 제한 조건을 충족합니다.</p>`,
    cam: { target: [ST.latch + 0.6, 1.5, 0.8], az: 28, el: 18, dist: 24 }, lit: 'magnet5', look: {}, scene: 'latch',
    fig: "자석 걸쇠",
  },
];

export const PLATES = {
  floor1: { text: "가운데를 표시한 선이 있는 땅.", facts: () => [] },
  rope1: { text: "줄. 빨간 깃발이 줄이 움직이는 방향을 알려 준다.", facts: s => [['moved', `오른쪽으로 ${M.shift(s.c).toFixed(1)} m`]] },
  left1: { text: `왼쪽으로 당기는 아이 ${M.LEFT}명, 모두 똑같은 세기로.`, facts: () => [['pullers', String(M.LEFT)]] },
  right1: { text: "오른쪽 팀. 빨간 옷의 아이가 중간에 들어온다.", facts: s => [['pullers', String(M.pullsAt(s.c)[1])]] },
  forces1: { text: "두 당김을 화살표로 나타냈다. 화살표가 같으면 균형이다. 한쪽이 더 세면 빨간 화살표가 나타난다.", facts: s => { const [l, r] = M.pullsAt(s.c); return [['left', String(l)], ['right', String(r)], ['forces', l === r ? 'balanced' : 'unbalanced']]; } },
  floor2: { text: "평평한 바닥. 공을 꺾는 것은 아무것도 없다.", facts: () => [] },
  ball2: { text: "공은 힘이 움직임을 바꿀 때까지 곧게 구른다.", facts: () => [["미는 힘에 꺾임", `${M.TURN}°`]] },
  path2: { text: "공의 경로: 곧은 선, 미는 힘이 온 곳에서 꺾임, 다시 곧은 선.", facts: () => [] },
  push2: { text: "옆에서 미는 힘. 그 방향이 공이 꺾이는 쪽을 정한다.", facts: () => [] },
  motion2: { text: "파란 화살표는 공이 움직이는 방향을 나타낸다.", facts: () => [] },
  frame3: { text: "그네 틀이 사슬의 윗부분을 고정한다.", facts: () => [] },
  bob3: { text: `${M.LEN} m 사슬에 달린 그네. 매번 같은 박자를 지킨다.`, facts: s => [["그네 한 번", `약 ${M.PERIOD}초`], ["지금까지의 왕복 횟수", String(M.swingsDone(s.c))]] },
  ends3: { text: "그네의 양 끝. 끝마다 잠깐 멈춘다.", facts: () => [["똑바로 아래에서 벗어난 정도", `${M.AMP}°`]] },
  table4: { text: "자석이 미끄러질 수 있는 매끄러운 탁자.", facts: () => [] },
  magA4: { text: "가만히 잡아 둔 막대자석. N극(빨강)이 오른쪽을 향한다.", facts: () => [] },
  magB4: { text: "자유롭게 미끄러지는 자석. S극이 N극을 향하면 끌려 들어온다. 뒤집어서 N극이 N극을 향하면 밀려난다.", facts: s => [["마주 본 극", M.attracts(s.c) ? "S극과 N극" : "N극과 N극"], ['force', M.attracts(s.c) ? 'attract' : 'repel']] },
  force4: { text: "자유로운 자석에 작용하는 자기력. 자석이 가까울수록 더 세다.", facts: () => M.CLIPS.map(([cm, n]) => [`틈 ${cm} cm`, `${n} clips`]) },
  cabinet5: { text: "문이 닫혀 있지 않는 찬장.", facts: () => [] },
  magnet5: { text: `걸쇠 자석, 설계 ${M.BEST}: 문을 붙잡을 만큼 세고 열기는 쉽다.`, facts: () => { const d = M.DESIGNS.find(x => x[0] === M.BEST); return [["붙잡은 클립", String(d[2])], ['cost', `$${d[3]}`]]; } },
  door5: { text: "문. 문 가장자리의 강철판이 자석에 끌린다.", facts: s => [['door', M.doorOpen(s.c) < 0.02 ? 'shut' : 'open']] },
};
