// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const f = (x, n = 1) => x.toFixed(n);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const glass = { text: "나와 세상 사이에 있는 유리 한 장. 그 위에 보이는 것을 따라 그리면 원근법으로 그린 그림이 됩니다.", facts: () => [["눈에서 유리까지", `${M.D} ft`], ["눈높이", `${M.EYE} ft`]] };
const eye = { text: "한쪽 눈을 가만히 고정합니다. 원근법 그림은 한 고정된 지점에서 본다고 가정합니다.", facts: () => [['height', `${M.EYE} ft`]] };

export const PAGES = [
  {
    kicker: "3장", title: "공간 그리기", sub: "평평한 종이를 깊어 보이게 하기",
    body: `
      <p class="lede">그림은 평평하지만 세상은 깊습니다. 예술가들은 눈이 공간을 믿게 하는 몇 가지 요령을 씁니다.</p>
      <p>그 원리를 보는 가장 오래된 방법: 가만히 서서 창문 너머로 상자를 봅니다. 상자를 유리에 따라 그립니다. 각 모서리는 그 모서리에서 눈까지 잇는 선이 유리와 만나는 곳에 놓입니다. 이 유리를 <b>화면</b>이라고 합니다.</p>
      <p>그림에서 상자는 유리 뒤 ${M.NEAR}피트에서 ${M.FAR}피트까지 미끄러집니다. 따라 그린 그림의 폭은 ${f(M.BOX * M.scaleAt(-M.NEAR), 2)}피트에서 ${f(M.BOX * M.scaleAt(-M.FAR), 2)}피트로 줄어드는데, 상자의 크기는 전혀 바뀌지 않았습니다.</p>
      <p>1400년대 이탈리아 예술가들이 이 규칙을 알아냈고, 이를 <b>선 원근법</b>이라고 합니다. 이 단원은 더 단순한 단서를 먼저 다루고, 그다음 1점 투시와 2점 투시, 그다음 공기의 효과를 다룹니다.</p>`,
    cam: cam('open', 46, { dy: 3.6, az: 38, el: 14 }), lit: 'drawing', look: {}, scene: 'open',
    fig: "화면 위에 상자를 따라 그리기",
  },
  {
    kicker: '3.1', title: "겹침, 크기, 위치", sub: "자가 필요 없는 세 가지 단서",
    body: `
      <p class="lede">높이가 각각 ${M.POST}피트인 기둥 세 개가 유리 뒤 ${M.POSTS.join(', ')}피트에 서 있습니다. 유리 위에서는 아주 다르게 나옵니다.</p>
      ${tbl(['distance', "그려진 높이"], M.POSTS.map(d => [`${d} ft`, `${f(M.drawnHeight(d), 2)} ft`]))}
      <ul class="rules"><li><b>크기:</b> 멀리 있는 것은 더 작게 그립니다.</li><li><b>위치:</b> 멀리 있는 것(눈높이 아래)은 종이 위에서 더 높게, 지평선에 더 가깝게 그립니다.</li><li><b>겹침:</b> 가까이 있는 것이 멀리 있는 것의 일부를 가립니다. 모든 단서 중 가장 강력합니다.</li></ul>
      <p>셋을 함께 쓰면 군중이나 숲을 빠르게 스케치한 것도 깊어 보입니다. <b>규모</b>도 여기에서 나옵니다. 아주 작은 집 옆에 그린 사람은 거인처럼 보이지만, 집을 멀리 놓으면 그렇지 않습니다.</p>`,
    cam: cam('cues', 46, { dy: 3.6, az: 40, el: 12 }), lit: 'drawn', look: {}, scene: 'cues',
    fig: "유리에 따라 그린 기둥 세 개",
  },
  {
    kicker: '3.2', title: "1점 투시", sub: "지평선 위의 소실점 하나",
    body: `
      <p class="lede"><b>지평선</b>은 그림을 가로질러 그린 나의 눈높이입니다. 그 위의 <b>소실점</b>은 철로처럼 나에게서 곧장 멀어지는 평행선들이 만나는 것처럼 보이는 곳입니다.</p>
      <p><b>1점 투시</b>에서는 상자의 앞면이 정면을 향하므로 정사각형 그대로 그립니다. 깊이를 나타내는 모서리, 곧 <b>소실선</b>은 모두 하나의 소실점으로 향합니다.</p>
      <ul class="rules"><li>지평선 아래에서는 상자의 윗면이 보입니다.</li><li>지평선 위에서는 상자의 아랫면이 보입니다.</li><li>지평선과 겹치면 어느 쪽도 보이지 않습니다.</li></ul>
      <p>복도, 길, 방처럼 정면에서 바라본 장면에 쓰세요.</p>`,
    cam: cam('one', 46, { dy: 3 }), lit: 'vp1', look: {}, scene: 'one',
    fig: "1점 투시의 상자",
  },
  {
    kicker: '3.3', title: "2점 투시", sub: "나를 향한 모서리, 소실점 두 개",
    body: `
      <p class="lede">상자를 돌려서 한 모서리가 나를 향하게 하면, 양쪽 옆 모서리 두 묶음이 모두 멀어져 갑니다. 이제 <b>소실점이 두 개</b>이고, 둘 다 지평선 위에 있습니다.</p>
      <p>가장 가까운 수직 모서리부터 시작합니다. 그 위쪽 끝과 아래쪽 끝에서 각 소실점으로 안내선을 그립니다. 두 옆면이 끝나는 곳을 고르고, 그곳의 수직 모서리를 그린 다음, 뒤쪽 모서리를 반대쪽 소실점과 잇습니다.</p>
      <p>수직 모서리는 수직으로 남습니다. 그림에서 상자가 올라가면, 눈높이보다 아래에 있을 때는 윗면이 보이고, 위로 올라가면 아랫면이 보입니다.</p>
      <p>길모퉁이의 건물에 쓰세요. 소실점은 멀리 떨어뜨려 두세요. 그렇지 않으면 상자가 늘어나 보입니다.</p>`,
    cam: cam('two', 54, { dy: 3 }), lit: 'vp2', look: {}, scene: 'two',
    fig: "2점 투시의 상자",
  },
  {
    kicker: '3.4', title: "대기 원근법", sub: "공기가 먼 것을 옅고 푸르게 만듭니다",
    body: `
      <p class="lede">공기는 완벽하게 맑지 않습니다. 나와 어떤 것 사이에 공기가 많을수록, 그것이 보이는 모습이 더 많이 바뀝니다.</p>
      <ul class="rules"><li>먼 것은 명도가 <b>더 밝고</b> <b>대비가 더 약합니다</b>.</li><li>먼 것은 <b>더 푸르게</b> 보입니다.</li><li>먼 것은 <b>세부가 덜 보이고</b> 가장자리가 더 부드럽습니다.</li></ul>
      <p>그림은 능선 ${M.RIDGES}개를 그리며, 가장 가까운 능선부터 가장 먼 능선까지 농도는 ${M.INK.map(x => `${Math.round(x * 100)}%`).join(', ')}입니다. 같은 나무가 뒤로 물러날수록 옅어집니다.</p>
      <p>화가들은 이것을 <b>공기 원근법</b>이라고도 부릅니다. 산 사진을 아무거나 보세요. 먼 산줄기는 하늘색 쪽으로 옅어집니다.</p>`,
    cam: cam('air', 56, { dy: 4, el: 8 }), lit: 'tree', look: {}, scene: 'air',
    fig: "멀어질수록 옅어지는 능선",
  },
];

export const PLATES = {
  glass_0: glass, eye_0: eye, glass_40: glass, eye_40: eye,
  box0: { text: `한 변이 ${M.BOX}피트인 상자. 크기는 절대 바뀌지 않습니다.`, facts: s => [["유리 뒤", `${f(M.boxDepth(s))} ft`]] },
  rays: { text: "상자의 각 모서리에서 눈까지 잇는 선.", facts: () => [['rays', "8개, 모서리마다 하나"]] },
  drawing: { text: "따라 그린 상자: 각 선이 유리와 만나는 곳.", facts: s => [["그려진 폭", `${f(M.BOX * M.scaleAt(-M.boxDepth(s)), 2)} ft`]] },
  posts: { text: `높이가 각각 ${M.POST}피트인 기둥 두 개.`, facts: () => M.POSTS.slice(0, 2).map(d => [`${d} ft 뒤`, `그려진 크기 ${f(M.drawnHeight(d), 2)} ft`]) },
  walkerPost: { text: "같은 기둥이 유리에서 멀어졌다가 돌아옵니다.", facts: s => [['distance', `${f(M.walker(s))} ft`], ["그려진 높이", `${f(M.drawnHeight(M.walker(s)), 2)} ft`]] },
  rays1: { text: "움직이는 기둥의 꼭대기와 아래쪽 끝에서 눈까지 잇는 선. 기둥이 멀어질수록 두 선이 가까워집니다.", facts: () => [['to', "눈"]] },
  drawn: { text: "유리 위에 그려진 기둥: 멀리 있는 것은 더 작고, 더 높고, 가까운 것에 가려집니다.", facts: () => M.POSTS.map(d => [`${d} ft 뒤`, `높이 ${f(M.drawnHeight(d), 2)} ft`]) },
  horizon1: { text: "지평선: 눈높이.", facts: () => [['always', "보는 사람의 눈높이에"]] },
  vp1: { text: "하나뿐인 소실점.", facts: () => [['on', "수평선"]] },
  box1: { text: "앞면이 보는 사람을 향한 상자.", facts: s => { const y = M.box1(s).y; return [["보이는 면", y + 3.2 < 0 ? 'top' : y > 0 ? 'bottom' : "앞면만"]]; } },
  orth1: { text: "소실선: 앞쪽 모서리에서 소실점으로 향하는 안내선.", facts: () => [["만나는 곳", "소실점"]] },
  horizon2: { text: "지평선, 그 위에 있는 두 소실점.", facts: () => [["소실점", '2']] },
  vp2: { text: "지평선의 양 끝에 하나씩 있는 두 소실점.", facts: () => [["왼쪽 모서리가 향하는 곳", "왼쪽 소실점"], ["오른쪽 모서리가 향하는 곳", "오른쪽 소실점"]] },
  box2: { text: "가장 가까운 모서리가 보는 사람을 향한 상자.", facts: s => [["보이는 면", M.seen(M.box2y(s))]] },
  guides2: { text: "가장 가까운 모서리에서 소실점으로 향하는 안내선.", facts: () => [['lines', '4']] },
  ridges: { text: "능선 네 개, 각각 앞의 것보다 더 멀리 있음.", facts: () => M.INK.map((x, i) => [`ridge ${i + 1}`, `${Math.round(x * 100)}%`]) },
  tree: { text: "나무 한 그루, 뒤로 갈수록 옅어짐.", facts: s => [['strength', `${Math.round(100 * M.inkAt(M.walkerAir(s)))}%`]] },
};
