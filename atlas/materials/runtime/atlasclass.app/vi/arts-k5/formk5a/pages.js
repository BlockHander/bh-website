// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every list comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const list = xs => xs.slice(0, -1).join(', ') + ' and ' + xs.at(-1);

export const PAGES = [
  {
    kicker: "Chương 3", title: "Hình khối, không gian và chất liệu bề mặt", sub: "những hình chiếm chỗ trong không gian, và cảm giác khi chạm vào",
    body: `
      <p class="lede">Một hình thì phẳng. Một <b>khối</b> thì chiếm chỗ trong không gian.</p>
      <p>Hãy xem hình tròn. Nó dày lên, tròn lên và trở thành <b>hình cầu</b>, như một quả bóng. Hình vuông lớn lên thành <b>hình lập phương</b>, như một khối gỗ.</p>
      <p>Trong chương này: các khối, điêu khắc, không gian xung quanh các vật, cách thể hiện gần và xa trên giấy phẳng, và kết cấu, tức là cảm giác của một bề mặt.</p>`,
    cam: cam('open', 30, { el: 8 }), lit: 'sphere0', look: {}, scene: 'open',
    fig: "Từ hình đến khối",
  },
  {
    kicker: "3.1 · Lớp K–2", title: "Hình và khối", sub: "phẳng, hoặc chiếm chỗ trong không gian",
    body: `
      <p class="lede">Một <b>hình</b> có ${M.SHAPE_DIMS} chiều: cao và rộng. Một <b>khối</b> có ${M.FORM_DIMS}: cao, rộng và <b>sâu</b>.</p>
      <p>Bạn có thể vẽ một hình trên giấy. Bạn có thể cầm một khối trong tay và xoay nó.</p>
      <p>Mỗi hình phẳng ở trên cùng ứng với một khối ở bên dưới: ${list(M.PAIRS.map(([s, f]) => `${s} and ${f}`))}.</p>
      <p>Nhìn một hình nón từ bên cạnh, bạn thấy một hình tam giác. Nhìn một cái lon từ bên cạnh, bạn thấy một hình chữ nhật.</p>`,
    cam: cam('pairs', 34, { dy: 0.2 }), lit: 'cube', look: {}, scene: 'pairs',
    fig: "Các hình và khối của chúng",
  },
  {
    kicker: "3.2 · Lớp 1–3", title: "Điêu khắc", sub: "nghệ thuật làm từ các khối",
    body: `
      <p class="lede"><b>Điêu khắc</b> là nghệ thuật làm từ các khối. Nó có thể được đẽo, được dựng, hoặc được nặn từ đất sét.</p>
      <p>Một bức tượng <b>tròn</b> đứng tự do. Bạn có thể đi vòng quanh nó, và nó trông khác nhau ở mỗi phía. Bức này xếp chồng ${list(M.ROUND)}.</p>
      <p><b>Phù điêu</b> nổi lên từ một nền phẳng, như hình trên một đồng xu. Bạn chủ yếu nhìn nó từ phía trước.</p>`,
    cam: cam('sculpt', 32, { dy: -0.3 }), lit: 'round', look: {}, scene: 'sculpt',
    fig: "Tượng tròn và phù điêu",
  },
  {
    kicker: "3.3 · Lớp 2–4", title: "Không gian dương và không gian âm", sub: "hình, và không gian xung quanh nó",
    body: `
      <p class="lede"><b>Không gian dương</b> là chính hình hoặc vật đó. <b>Không gian âm</b> là khoảng không gian xung quanh nó và giữa các phần của nó.</p>
      <p>Ở đây một ngôi sao được cắt ra từ một tấm bìa. Ngôi sao là không gian dương. Cái lỗ nó để lại, cùng với tấm bìa xung quanh, là không gian âm.</p>
      <p>Họa sĩ nhìn cả hai. Đôi khi khoảng trống giữa các vật tự tạo thành một hình riêng, như khoảng hở giữa cái cốc và quai cốc.</p>`,
    cam: cam('space', 30, { dx: 0.4 }), lit: 'positive', look: {}, scene: 'space',
    fig: "Một ngôi sao và cái lỗ nó để lại",
  },
  {
    kicker: "3.4 · Lớp 3–5", title: "Thể hiện không gian trên giấy phẳng", sub: "chồng lên nhau, kích thước và vị trí",
    body: `
      <p class="lede">Giấy thì phẳng, nhưng một bức tranh có thể trông có chiều sâu. Họa sĩ dùng ${M.CUES.length} mẹo.</p>
      <ul class="rules">
        <li><b>Chồng lên nhau:</b> vật ở phía trước che một phần vật ở phía sau.</li>
        <li><b>Kích thước:</b> vật ở xa được vẽ nhỏ hơn.</li>
        <li><b>Vị trí:</b> vật ở xa được vẽ cao hơn trên trang giấy, gần đường chân trời hơn.</li>
      </ul>
      <p>Hãy xem cái cây đỏ lùi ra xa. Nó nhỏ đi và cao lên, và cái cây ở xa chồng lên nó.</p>`,
    cam: cam('depth', 32), lit: 'moving', look: {}, scene: 'depth',
    fig: "Một cái cây lùi ra xa",
  },
  {
    kicker: "3.5 · Lớp K–5", title: "Kết cấu", sub: "bề mặt cho cảm giác thế nào, hoặc trông như cho cảm giác thế nào",
    body: `
      <p class="lede"><b>Kết cấu</b> là cảm giác của một bề mặt: gồ ghề, nhẵn, sần sùi, mềm.</p>
      <p><b>Kết cấu thật</b> là có thật. Bạn có thể sờ thấy bằng ngón tay, như vỏ cây, miếng bọt biển hay những chỗ gồ ghề của một bức tượng.</p>
      <p><b>Kết cấu gợi tả</b> là được vẽ ra. Nó chỉ trông có vẻ sần sùi hay xù lông. Chạm vào, thì giấy vẫn nhẵn.</p>
      <p>Ở đây hai miếng có kết cấu thật. Miếng thứ ba có các đường kẻ vẽ trên đó: kết cấu gợi tả.</p>`,
    cam: cam('texture', 33, { dy: -0.2, el: 14 }), lit: 'touch', look: {}, scene: 'texture',
    fig: "Kết cấu thật và kết cấu gợi tả",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  sphere0: { text: "Một hình tròn thêm chiều sâu: hình cầu.", facts: s => [['depth', M.depth(s.c) < 0.5 ? 'little' : 'full'], ['dimensions', M.depth(s.c) < 0.5 ? `${M.SHAPE_DIMS}` : `${M.FORM_DIMS}`]] },
  cube0: { text: "Một hình vuông thêm chiều sâu: hình lập phương.", facts: () => [['faces', '6']] },
  ...Object.fromEntries(M.PAIRS.flatMap(([s, f]) => [
    [s, { text: `Một ${s}: phẳng.`, facts: () => [['dimensions', `${M.SHAPE_DIMS}`], ['form', f]] }],
    [f, { text: `Một ${f}: chiếm chỗ trong không gian.`, facts: () => [['dimensions', `${M.FORM_DIMS}`], ['shape', s]] }]])),
  round: { text: "Đứng tự do: đi vòng quanh được.", facts: () => [['forms', M.ROUND.join(', ')]] },
  relief: { text: "Các khối nổi lên từ một tấm nền phẳng.", facts: () => [["nhìn từ", "phía trước"]] },
  positive: { text: "Chính ngôi sao.", facts: () => [['space', 'positive']] },
  negative: { text: "Cái lỗ và tấm bìa xung quanh.", facts: () => [['space', 'negative']] },
  picture: { text: "Một tờ giấy phẳng cho thấy gần và xa.", facts: () => [['tricks', M.CUES.join(', ')]] },
  trees: { text: "Gần thì to và thấp; xa thì nhỏ và cao.", facts: () => [["kích thước khi ở xa", `${Math.round(M.FAR_SCALE * 100)}% so với khi ở gần`]] },
  moving: { text: "Vẫn cái cây đó, đang lùi ra xa.", facts: s => [['now', M.away(s.c) > 0.5 ? 'far' : 'near']] },
  bumpy: { text: "Những chỗ gồ ghề bạn có thể sờ thấy.", facts: () => [['texture', 'actual'], ["số chỗ gồ ghề theo chiều ngang", `${M.BUMPS}`]] },
  ridged: { text: "Những đường gờ bạn có thể sờ thấy.", facts: () => [['texture', 'actual']] },
  drawn: { text: "Những đường kẻ chỉ trông có vẻ sần sùi.", facts: () => [['texture', 'implied']] },
  touch: { text: "Một đầu ngón tay lướt trên các chỗ gồ ghề.", facts: () => [['feels', 'bumpy']] },
};
