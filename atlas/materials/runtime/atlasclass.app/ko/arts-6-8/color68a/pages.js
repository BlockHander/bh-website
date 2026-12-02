// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every hue and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const names = is => is.map(i => M.HUES[i]).join(', ');
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "2장", title: "색채 이론", sub: "색상환, 명도, 배색, 색의 온도",
    body: `
      <p class="lede"><b>색상환</b>은 색상을 무지개 순서로 원 안에 놓아서, 서로 어떤 관계인지 볼 수 있게 합니다.</p>
      <p>이것은 ${M.N}가지 색상으로 이루어진 화가의 색상환입니다. 세 <b>원색</b>은 ${names(M.PRIMARY)}입니다. 다른 물감으로는 섞어 만들 수 없지만, 거의 모든 다른 색상을 이 원색들로 섞어 만들 수 있습니다.</p>
      <p>색채 이론은 색을 의도를 가지고 고르는 도구 모음입니다. 어떤 색끼리 섞이는지, 어떤 색끼리 부딪치는지, 어떤 색이 차분하게 느껴지는지, 어떤 색이 앞으로 튀어나오는지를 알려 줍니다.</p>`,
    cam: cam('open', 42, { dy: 2.6, el: 8 }), lit: 'primaries', look: {}, scene: 'open',
    fig: "열두 색상의 색상환",
  },
  {
    kicker: '2.1', title: "원색, 2차색, 3차색", sub: "무엇과 무엇이 섞이는가",
    body: `
      <p class="lede">두 원색을 섞으면 색상환에서 둘의 한가운데에 있는 <b>2차색</b>이 됩니다.</p>
      ${tbl(['mix', 'makes'], M.MIXES.map(([a, b, c]) => [`${M.HUES[a]} + ${M.HUES[b]}`, M.HUES[c]]))}
      <p>원색 하나와 그 옆의 2차색을 섞으면 <b>3차색</b>이 됩니다. 이름에서는 원색이 앞에 옵니다. ${names(M.TERTIARY)}.</p>
      <p>그러면 원색 ${M.PRIMARY.length}개, 2차색 ${M.SECONDARY.length}개, 3차색 ${M.TERTIARY.length}개로 모두 ${M.N}가지 색상이 됩니다.</p>
      <p>물감은 빛과 다르게 섞입니다. 화면은 빨강, 초록, 파랑의 빛을 섞고, 인쇄는 청록, 자홍, 노랑 잉크를 씁니다. 빨강, 노랑, 파랑의 화가 색상환은 미술실에서 물감을 섞을 때 쓰는 것입니다.</p>`,
    cam: cam('mix', 40, { dy: 0.8 }), lit: 'mixed', look: {}, scene: 'mix',
    fig: "두 원색이 2차색을 만듭니다",
  },
  {
    kicker: '2.2', title: "명도: 밝은 색, 어두운 색, 탁한 색", sub: "더 밝게, 더 어둡게, 더 탁하게",
    body: `
      <p class="lede">모든 색에는 <b>명도</b>도 있습니다. 얼마나 밝거나 어두운가입니다.</p>
      <ul class="rules"><li><b>밝은 색:</b> 색상에 흰색을 더한 색. 분홍은 빨강의 밝은 색입니다.</li><li><b>어두운 색:</b> 색상에 검은색을 더한 색. 밤색은 빨강의 어두운 색입니다.</li><li><b>탁한 색:</b> 색상에 회색을 더한 색. 더 칙칙하고 조용합니다.</li></ul>
      <p>그림은 빨강에 흰색, 검은색, 회색을 ${M.LEVELS.map(x => `${x * 100}%`).join(', ')}씩 더합니다.</p>
      <p>순수한 색상도 명도가 저마다 다릅니다. 색상환에서 가장 밝은 색은 ${M.HUES[M.LIGHTEST]}, 가장 어두운 색은 ${M.HUES[M.DARKEST]}입니다. 그림을 흑백으로 사진을 찍으면 그 그림의 명도만 보입니다.</p>`,
    cam: cam('value', 44, { dy: 2.4 }), lit: 'tints', look: {}, scene: 'value',
    fig: "빨강의 밝은 색, 어두운 색, 탁한 색",
  },
  {
    kicker: '2.3', title: "배색", sub: "어떤 색끼리 어울리는지에 대한 계획",
    body: `
      <p class="lede"><b>배색</b>은 색상환에서 색을 고르는 계획입니다. 그림은 매번 ${M.HUES[M.BASE]}에서 시작합니다.</p>
      ${tbl(['scheme', "고르는 색", `from ${M.HUES[M.BASE]}`], M.SCHEMES.map(([n, d, f]) => [n, d, names(f(M.BASE))]))}
      <p><b>보색</b>은 서로 반대편에 있습니다. 나란히 놓으면 서로를 더 선명하게 보이게 해서, 운동 팀과 표지판이 이 색을 씁니다. 함께 섞으면 서로 상쇄되어 칙칙한 갈색이나 회색이 됩니다.</p>
      <p><b>유사색</b>은 노을이나 숲처럼 차분하고 자연스럽게 느껴집니다. <b>단색</b> 배색은 모든 배색 중 가장 통일감이 있습니다.</p>`,
    cam: cam('schemes', 42, { dy: 2.2, el: 8 }), lit: 'picked', look: {}, scene: 'schemes',
    fig: "빨강에서 시작한 다섯 가지 배색",
  },
  {
    kicker: '2.4', title: "따뜻한 색과 차가운 색", sub: "색의 온도, 분위기, 깊이",
    body: `
      <p class="lede">색상환의 절반은 불과 해처럼 <b>따뜻하게</b> 느껴집니다. ${names(M.WARM)}입니다. 나머지 절반은 물과 그늘처럼 <b>차갑게</b> 느껴집니다. ${names(M.COOL)}입니다.</p>
      <p>따뜻한 색은 <b>앞으로</b> 나와 보이고, 차가운 색은 <b>뒤로</b> 가라앉아 보입니다. 풍경화가들은 이것을 이용합니다. 먼 언덕은 더 푸르게 칠하고, 따뜻한 빨간 헛간은 초록 들판에서 툭 튀어나옵니다.</p>
      <p>온도는 분위기도 정합니다. 따뜻한 색은 힘차거나 화난 느낌을 주고, 차가운 색은 차분하거나 슬픈 느낌을 줍니다. 그 중간에 있는 색(${M.HUES[5][0].toUpperCase() + M.HUES[5].slice(1)}, ${M.HUES[11]})은 어느 쪽으로도 기울 수 있습니다.</p>`,
    cam: cam('temp', 42, { dy: 2.4, az: 28, el: 10 }), lit: 'warm', look: {}, scene: 'temp',
    fig: "따뜻한 색은 앞으로, 차가운 색은 뒤로",
  },
];

export const PLATES = {
  primaries: { text: "물감의 세 원색. 색상환에서 고르게 떨어져 있습니다.", facts: () => [['hues', names(M.PRIMARY)], ['spacing', `${M.N / 3}개 색상마다`]] },
  secondaries: { text: "각 2차색은 두 원색의 한가운데에 있으며, 그 두 원색을 섞어 만듭니다.", facts: () => M.MIXES.map(([a, b, c]) => [M.HUES[c], `${M.HUES[a]} + ${M.HUES[b]}`]) },
  tertiaries: { text: "여섯 가지 3차색: 원색 하나와 그 옆의 2차색을 섞은 색, 이름은 원색이 먼저 옵니다.", facts: () => [['count', `${M.TERTIARY.length}`], ['example', M.HUES[1]]] },
  paints: { text: "곧 섞일 두 원색 물감.", facts: s => { const [a, b] = M.MIXES[M.mixAt(s).k]; return [['paints', `${M.HUES[a]} and ${M.HUES[b]}`]]; } },
  mixed: { text: "섞은 색: 색상환에서 두 원색 사이에 있는 2차색.", facts: s => { const [, , c] = M.MIXES[M.mixAt(s).k]; return [['makes', M.HUES[c]], ['kind', 'secondary']]; } },
  pure: { text: "튜브에서 갓 짜낸 빨강.", facts: () => [['added', 'nothing']] },
  tints: { text: "밝은 색: 빨강에 흰색을 더한 색. 명도가 더 높습니다.", facts: () => M.LEVELS.map(o => [`흰색 ${o * 100}%`, 'tint']) },
  shades: { text: "어두운 색: 빨강에 검은색을 더한 색. 명도가 더 낮습니다.", facts: () => M.LEVELS.map(o => [`검은색 ${o * 100}%`, 'shade']) },
  tones: { text: "탁한 색: 빨강에 회색을 더한 색. 더 칙칙하고 명도는 덜 바뀝니다.", facts: () => M.LEVELS.map(o => [`회색 ${o * 100}%`, 'tone']) },
  wheel2: { text: "배색을 고르는 데 쓰는 열두 색상의 색상환.", facts: () => [['hues', `${M.N}`], ["시작하는 색", M.HUES[M.BASE]]] },
  picked: { text: "배색이 고르는 색상.", facts: s => { const [n, , f] = M.SCHEMES[M.schemeAt(s).k]; return [['scheme', n], ['hues', names(f(M.BASE))]]; } },
  warm: { text: "색상환의 따뜻한 절반: 다가오는 것처럼 보입니다.", facts: () => [['hues', names(M.WARM)]] },
  cool: { text: "차가운 절반: 가라앉아 멀어지는 것처럼 보입니다.", facts: () => [['hues', names(M.COOL)]] },
  between: { text: "따뜻함과 차가움의 경계에 있는 두 색상.", facts: () => [['hues', `${M.HUES[5]}, ${M.HUES[11]}`]] },
};
