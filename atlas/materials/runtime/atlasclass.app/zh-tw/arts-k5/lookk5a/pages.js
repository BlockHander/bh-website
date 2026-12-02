// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every list comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const shapes = unit => [...unit].map(k => M.SHAPE_OF[k]).join(', ');

export const PAGES = [
  {
    kicker: "第 4 章", title: "圖案、平衡與欣賞藝術", sub: "藝術家怎麼安排一幅畫,以及我們怎麼談論它",
    body: `
      <p class="lede">藝術家決定東西放在哪裡。他們重複某些東西、平衡另一些東西,並讓其中一個特別突出。</p>
      <p>這裡有一個<b>圖案</b>在成長:圓形、正方形、圓形、正方形。最新的那一個是紅色的。</p>
      <p>這一章先談圖案、平衡和強調,再談怎麼欣賞一件藝術作品並談論它。</p>`,
    cam: cam('open', 38, { el: 8 }), lit: 'row0', look: {}, scene: 'open',
    fig: "一個圖案,一個圖形接一個圖形",
  },
  {
    kicker: "4.1 · K–2 年級", title: "型態", sub: "會重複的東西",
    body: `
      <p class="lede"><b>圖案</b>是會重複的東西:一個形狀、一種顏色或一條線,一再出現。</p>
      <p>重複的那一部分是<b>單元</b>。藍色的括號把它標出來。</p>
      <ul class="rules">
        <li><b>AB:</b>${shapes('AB')},然後再重複。</li>
        <li><b>ABB:</b>${shapes('ABB')},然後再重複。</li>
        <li><b>ABC:</b>${shapes('ABC')},然後再重複。</li>
      </ul>
      <p>要找出下一個是什麼,先找出單元。單元一結束,就會重新開始。所以每一列接下來都是${M.SHAPE_OF.A}。</p>`,
    cam: cam('pattern', 31, { dx: -1.1 }), lit: 'next', look: {}, scene: 'pattern',
    fig: "三個圖案,以及下一個是什麼",
  },
  {
    kicker: "4.2 · 1–3 年級", title: "對稱", sub: "相合的兩半",
    body: `
      <p class="lede">當一半是另一半的鏡像時,這個東西就有<b>對稱</b>。</p>
      <p>沿著<b>對稱軸</b>對摺,兩半就會完全吻合。蝴蝶、臉和葉子都接近對稱。</p>
      <p>看看紅色的翅膀展開。它的形狀和斑點都和藍色的翅膀一樣,只是翻了過來。</p>
      <p>兩半相合的畫面有<b>對稱平衡</b>。它給人平靜、穩定的感覺。</p>`,
    cam: cam('sym', 26), lit: 'mirror', look: {}, scene: 'sym',
    fig: "一片翅膀展開,和另一片相合",
  },
  {
    kicker: "4.3 · 3–5 年級", title: "不對稱平衡與放射平衡", sub: "兩半不相合的平衡",
    body: `
      <p class="lede">就算兩半不一樣,畫面也能讓人感覺平衡。</p>
      <p><b>不對稱平衡</b>的原理像蹺蹺板。靠近中間的一個大東西,可以和遠處的一個小東西平衡。這裡大方塊重 ${M.BIG.w},離中間 ${M.BIG.d} 格。小方塊重 ${M.SMALL.w}。當它滑到 ${M.BALANCE_D} 格遠時,就平衡了。</p>
      <p><b>放射平衡</b>從一個中心向外展開,像輪子的輻條或花朵的花瓣。這裡有 ${M.PETALS} 片相同的花瓣繞著一個中心。</p>`,
    cam: cam('balance', 38, { dx: 0.2, dy: -0.6 }), lit: 'small', look: {}, scene: 'balance',
    fig: "一個蹺蹺板和一朵花",
  },
  {
    kicker: "4.4 · 3–5 年級", title: "強調", sub: "你的眼睛最先看到的地方",
    body: `
      <p class="lede"><b>強調</b>讓藝術作品的某一部分突出。那一部分就是<b>視覺焦點</b>。</p>
      <p>這裡有 ${M.GRID[0] * M.GRID[1]} 個圓盤都一樣。然後其中一個變了顏色,還變大了。你的眼睛會直接看向它。</p>
      <p>藝術家讓某樣東西<b>不一樣</b>,就做出視覺焦點:更亮的顏色、更大的尺寸、不同的形狀,或是線條指向的地方。</p>`,
    cam: cam('emph', 28), lit: 'focal', look: {}, scene: 'emph',
    fig: "那個不一樣的",
  },
  {
    kicker: "4.5 · K–5 年級", title: "欣賞藝術", sub: "描述、分析、詮釋、評斷",
    body: `
      <p class="lede">談論藝術要走 ${M.STEPS.length} 個步驟,一次一步。</p>
      <ol>
        ${M.STEPS.map(([k, q]) => `<li><b>${k[0].toUpperCase() + k.slice(1)}:</b> ${q}</li>`).join('\n        ')}
      </ol>
      <p><b>描述</b>只說任何人都看得到的:一個紅色圓形、兩座藍色的山丘、一間小房子。<b>分析</b>各個部分是怎麼安排的:太陽高高地在右邊,山丘互相重疊。<b>詮釋</b>它可能代表什麼,或給人什麼感覺:鄉間一個安靜的早晨。</p>
      <p>最後是<b>評斷</b>,並且從作品本身提出理由:「它給人平靜的感覺,因為形狀很簡單,線條大多是水平的。」</p>`,
    cam: cam('look', 32, { dy: -0.3 }), lit: 'steps', look: {}, scene: 'look',
    fig: "欣賞的四個步驟",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  row0: { text: "一個圖案:同一個單元一遍又一遍。", facts: s => [['pieces', `${M.openShown(s.c)}`], ['unit', "圓形、正方形"]] },
  units: { text: "每一列重複的單元。", facts: () => M.PATTERNS.map(u => [u, `${u.length} pieces`]) },
  next: { text: "單元一結束,就重新開始。", facts: () => M.PATTERNS.map(u => [u, M.SHAPE_OF[M.nextOf(u)]]) },
  ...Object.fromEntries(M.PATTERNS.map(u => [u.toLowerCase(), { text: `一個 ${u} 圖案,出現了 ${M.REPEATS} 次。`, facts: () => [['unit', shapes(u)]] }])),
  left: { text: "對稱形狀的一半。", facts: () => [['spots', '2']] },
  mirror: { text: "同一半,沿著線翻過來。", facts: () => [['spots', '2'], ['matches', 'yes']] },
  line: { text: "對稱軸:在這裡對摺。", facts: () => [['halves', '2']] },
  seesaw: { text: "兩邊平衡時,就是水平的。", facts: s => [['tilt', Math.abs(M.tilt(s.c)) < 0.01 ? 'level' : "向左傾斜"]] },
  big: { text: "重,靠近中間。", facts: () => [['weight', `${M.BIG.w}`], ["出發的步驟", `${M.BIG.d}`]] },
  small: { text: "輕,離得比較遠。", facts: s => [['weight', `${M.SMALL.w}`], ["出發的步驟", M.smallD(s.c).toFixed(1)]] },
  radial: { text: "圍繞著中心排列的各個部分。", facts: () => [['petals', `${M.PETALS}`]] },
  crowd: { text: "很多都一樣:沒有一個突出。", facts: () => [['discs', `${M.GRID[0] * M.GRID[1] - 1}`]] },
  focal: { text: "顏色和大小不一樣:視覺焦點。", facts: () => [["差異在於", "顏色、大小"]] },
  artwork: { text: "一幅可以欣賞的風景畫。", facts: () => [['parts', "山丘、房子、太陽"]] },
  steps: { text: "描述、分析、詮釋、評斷。", facts: s => [['now', M.STEPS[Math.max(M.stepNow(s.c), 0)][0]]] },
};
