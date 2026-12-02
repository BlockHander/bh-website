// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const H = M.HEIGHTS5;

export const PAGES = [
  {
    kicker: "Chương 1", title: "Đẩy và kéo", sub: "điều gì làm mọi vật chuyển động",
    body: `
      <p class="lede">Một chiếc xe đẩy nằm yên. Nó sẽ không tự di chuyển.</p>
      <p>Hãy <b>đẩy</b> nó. Nó chuyển động ra xa bạn.</p>
      <p>Hãy <b>kéo</b> nó. Nó chuyển động lại gần bạn.</p>
      <p>Đẩy và kéo làm vật chuyển động. Chúng cũng có thể làm vật dừng lại và quay hướng.</p>`,
    cam: cam('open', 29, { dy: 1.4, dx: -0.8 }), lit: 'force0', look: {}, scene: 'open',
    fig: "Một cú đẩy và một cú kéo",
  },
  {
    kicker: "1.1 · Mẫu giáo", title: "Start và stop", sub: "một cú đẩy có thể làm cả hai việc",
    body: `
      <p class="lede">Quả bóng nằm yên. Không có gì làm nó chuyển động.</p>
      <p>Một cú đẩy làm nó bắt đầu lăn. Nó lăn theo hướng của cú đẩy.</p>
      <p>Sau đó một cú đẩy theo hướng ngược lại làm nó dừng.</p>
      <p>Một vật nằm yên sẽ vẫn nằm yên cho đến khi có một cú đẩy hoặc một cú kéo làm nó chuyển động.</p>`,
    cam: cam('startstop', 25, { dy: 1.2, dx: 0.3 }), lit: 'push1', look: {}, scene: 'startstop',
    fig: "Làm quả bóng bắt đầu lăn và dừng lại",
  },
  {
    kicker: "1.2 · Mẫu giáo", title: "Nhẹ và mạnh", sub: "cú đẩy mạnh đến mức nào?",
    body: `
      <p class="lede">Hai quả bóng nhận hai cú đẩy.</p>
      <p>Quả bóng ở trên nhận một cú đẩy nhẹ. Nó lăn ${M.SOFT2} bước.</p>
      <p>Quả bóng ở dưới nhận một cú đẩy mạnh. Nó lăn ${M.HARD2} bước.</p>
      <p>Cú đẩy mạnh hơn làm vật đi <b>nhanh hơn</b> và <b>xa hơn</b>.</p>`,
    cam: cam('strength', 32, { dy: 1.2, dx: -0.2 }), lit: 'hard2', look: {}, scene: 'strength',
    fig: "Một cú đẩy nhẹ và một cú đẩy mạnh",
  },
  {
    kicker: "1.3 · Mẫu giáo", title: "Quay đầu lại", sub: "một cú đẩy có thể làm đổi hướng đi",
    body: `
      <p class="lede">Quả bóng lăn về phía một bức tường.</p>
      <p>Nó đập vào tường. Bức tường đẩy lại. Bây giờ quả bóng lăn theo hướng ngược lại.</p>
      <p>Một cú đẩy có thể làm đổi <b>hướng</b> chuyển động của vật.</p>`,
    cam: cam('direction', 23, { dy: 1.2, dx: -0.2 }), lit: 'wall3', look: {}, scene: 'direction',
    fig: "Một quả bóng bị bức tường làm quay lại",
  },
  {
    kicker: "1.4 · Mẫu giáo", title: "Bụp!", sub: "khi hai vật chạm vào nhau",
    body: `
      <p class="lede">Một quả bóng đang lăn đụng vào một khối đang nằm yên.</p>
      <p>Quả bóng đẩy khối. Khối chuyển động ${M.SLIDE4} bước.</p>
      <p>Khối cũng đẩy quả bóng. Quả bóng dừng lại.</p>
      <p>Khi hai vật đụng nhau, chúng đẩy lẫn nhau.</p>`,
    cam: cam('bump', 24, { dy: 1.2, dx: -0.2 }), lit: 'block4', look: {}, scene: 'bump',
    fig: "Một quả bóng đụng vào một khối",
  },
  {
    kicker: "1.5 · Mẫu giáo đến lớp 2", title: "Thử ý tưởng của bạn", sub: "cái dốc nào đến được đích?",
    body: `
      <p class="lede">Quả bóng phải lăn qua vạch đích. Vạch đích cách ${M.GOAL5} bước.</p>
      <p>Một lớp học thử một cái dốc ${H.length} lần: cao ${H.join(', ')} khối. Các bạn đếm số bước mỗi lần.</p>
      <table class="data"><tr><th>độ cao (khối)</th>${H.map(h => `<td>${h}</td>`).join('')}</tr><tr><th>số bước đã lăn</th>${H.map(h => `<td>${M.dist5(h)}</td>`).join('')}</tr></table>
      <p>Dốc càng cao thì quả bóng đi càng nhanh và càng xa. Chỉ có dốc ${H.find(M.reaches5)} khối đi qua được vạch đích.</p>
      <p>Hãy thử. Hãy đếm. Rồi chọn ý tưởng <b>có tác dụng</b>.</p>`,
    cam: cam('ramp', 33, { dy: 1.6, dx: -1.6 }), lit: 'goal5', look: {}, scene: 'ramp',
    fig: "Một cái dốc được thử ở ba độ cao",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  you0: { text: "Bạn là người đẩy và kéo.", facts: s => [['now', M.phase0(s.c)]] },
  cart0: { text: "Chiếc xe chỉ chuyển động khi bị đẩy hoặc bị kéo.", facts: s => [["bước từ chỗ xuất phát", `${Math.round(M.cart0(s.c))}`]] },
  force0: { text: "Đẩy thì nó đi ra xa. Kéo thì nó đi lại gần bạn.", facts: s => [['now', M.phase0(s.c)]] },
  ball1: { text: "Nằm yên cho đến khi bị đẩy. Lăn cho đến khi bị đẩy lần nữa.", facts: s => [['ball', M.moving1(s.c) ? 'rolling' : 'still']] },
  push1: { text: "Cú đẩy này làm quả bóng bắt đầu lăn.", facts: () => [['push', "hướng nó lăn"]] },
  stop1: { text: "Cú đẩy này ngược với hướng lăn. Nó làm quả bóng dừng lại.", facts: () => [['push', "theo chiều ngược lại"], ['rolled', `${M.STOP1} steps`]] },
  soft2: { text: "Một cú đẩy nhẹ: chậm và không xa.", facts: () => [['steps', `${M.SOFT2}`]] },
  hard2: { text: "Một cú đẩy mạnh: nhanh và xa.", facts: () => [['steps', `${M.HARD2}`]] },
  ball3: { text: "Cùng một quả bóng, lăn đi rồi lăn về.", facts: s => [['going', M.goingOut3(s.c) ? "về phía bức tường" : 'back']] },
  wall3: { text: "Bức tường đẩy lại và làm quả bóng quay đầu.", facts: () => [["bước đến bức tường", `${M.WALL3}`]] },
  ball4: { text: "Quả bóng đang lăn đẩy khối, rồi dừng lại.", facts: () => [['rolled', `${M.GAP4} steps`]] },
  block4: { text: "Cú đụng đẩy khối đang nằm yên. Nó chuyển động.", facts: () => [['slid', `${M.SLIDE4} steps`]] },
  ramp5: { text: "Dốc càng cao, quả bóng càng nhanh.", facts: s => [["khối cao", `${H[M.trial5(s.c)]}`], ["số bước đã lăn", `${M.dist5(H[M.trial5(s.c)])}`]] },
  ball5: { text: "Mỗi lần đều thả từ trên đỉnh. Không đẩy.", facts: s => [["số bước đã lăn", `${M.dist5(H[M.trial5(s.c)])}`]] },
  goal5: { text: `Quả bóng phải lăn qua ${M.GOAL5} bước.`, facts: () => H.map(h => [`${h} block${h > 1 ? ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '') : ''}`, M.reaches5(h) ? "vượt qua giờ tròn" : 'short']) },
};
