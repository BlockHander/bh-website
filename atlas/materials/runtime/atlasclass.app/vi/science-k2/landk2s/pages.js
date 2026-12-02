// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const [lo, hi] = M.CANYON_MYR;

export const PAGES = [
  {
    kicker: "Chương 9", title: "Đất và nước", sub: "Trái Đất luôn thay đổi",
    body: `
      <p class="lede">Mưa rơi trên một ngọn đồi. Nước chảy xuống.</p>
      <p>Nó mang theo những hạt cát và đất nhỏ xíu. Chúng đi xuống cái hồ ở chân đồi.</p>
      <p>Gió và nước làm đất di chuyển, từng chút một. Một số thay đổi của đất xảy ra nhanh. Một số rất chậm.</p>`,
    cam: cam('open', 28, { dy: 2.0 }), lit: 'sand0', look: {}, scene: 'open',
    fig: "Mưa cuốn cát vào một cái hồ",
  },
  {
    kicker: "9.1 · Lớp 2", title: "Nhanh và chậm", sub: "vài phút, hoặc hàng triệu năm",
    body: `
      <p class="lede">Một số thay đổi xảy ra nhanh. Một vụ sạt lở đất có thể xảy ra trong vài phút. Một ngọn núi lửa có thể phun trào trong vài giờ.</p>
      <p>Một số thay đổi rất, rất chậm. Một dòng sông làm mòn đá, từng chút một.</p>
      <p>Sông Colorado đã tạo ra Grand Canyon theo cách này. Nó mất khoảng ${lo} đến ${hi} triệu năm.</p>`,
    cam: cam('speed', 32, { dy: 1.8, dx: 0.2 }), lit: 'canyon1', look: {}, scene: 'speed',
    fig: "Một vụ sạt lở đất và một hẻm núi",
  },
  {
    kicker: "9.2 · Lớp 2", title: "Nước làm đất di chuyển", sub: "một đồi cát trong khay",
    body: `
      <p class="lede">Hãy đắp một đồi cát trong khay. Đổ ${M.POUR2} cốc nước lên trên.</p>
      <p>Nước chảy xuống. Nó mang cát theo và trải ra ở phía dưới.</p>
      <p>Nước chảy, gió và băng mang đất đi. Điều này gọi là <b>xói mòn</b>.</p>`,
    cam: cam('sand', 26, { dy: 1.8 }), lit: 'grains2', look: {}, scene: 'sand',
    fig: "Nước cuốn trôi một đồi cát",
  },
  {
    kicker: "9.3 · Lớp 2", title: "Làm nó chậm lại", sub: "cây cối, tường và hàng rào",
    body: `
      <p class="lede">Một lớp học làm hai ngọn đồi. Một ngọn trọc. Một ngọn có cây. Cả hai cùng nhận một cơn mưa như nhau.</p>
      <p>Ngọn đồi trọc mất ${M.BARE3} cốc cát. Ngọn đồi có cây chỉ mất ${M.PLANTED3}.</p>
      <p>Rễ giữ đất ở yên một chỗ. Con người cũng xây tường, hàng rào và đập để làm gió và nước chậm lại.</p>`,
    cam: cam('slow', 28, { dy: 1.8 }), lit: 'planted3', look: {}, scene: 'slow',
    fig: "Một ngọn đồi trọc và một ngọn đồi có cây",
  },
  {
    kicker: "9.4 · Lớp 2", title: "Bản đồ của đất và nước", sub: "nhìn xuống từ trên cao",
    body: `
      <p class="lede">Một <b>bản đồ</b> là bức tranh về một nơi nhìn từ trên cao.</p>
      <p>Nó cho thấy hình dạng của đất và nước: ${M.FEATURES4.join(', ')}.</p>
      <p>Đất thì cao hoặc phẳng. Một dòng sông dài và hẹp. Một cái hồ có đất bao quanh. Đại dương thì rất rộng.</p>`,
    cam: cam('map', 26, { dy: 0.4, el: 58 }), lit: 'water4', look: {}, scene: 'map',
    fig: "Đất và nước nhìn từ trên cao",
  },
  {
    kicker: "9.5 · Lớp 2", title: "Nước ở đâu", sub: "mặn, ngọt, rắn, lỏng",
    body: `
      <p class="lede">Hãy nghĩ toàn bộ nước trên Trái Đất là ${M.DROPS5} giọt.</p>
      <p>Khoảng ${M.OCEAN_PCT} giọt ở <b>đại dương</b>. Nước đại dương là nước mặn.</p>
      <p>Phần còn lại phần lớn là băng, và nước ở dưới lòng đất. Chỉ một chút xíu ở sông và hồ. Đó là nước ngọt.</p>
      <p>Nước có thể ở thể rắn, như băng và tuyết. Nó có thể ở thể lỏng, như mưa. Băng gặp nóng sẽ tan thành nước.</p>`,
    cam: cam('water', 29, { dy: 2.0, dx: -0.4 }), lit: 'drops5', look: {}, scene: 'water',
    fig: "Nước của Trái Đất ở đâu",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  hill0: { text: "Mưa chảy xuống nó.", facts: () => [] },
  lake0: { text: "Cát lắng xuống ở phía dưới.", facts: () => [] },
  sand0: { text: "Nước chảy mang nó xuống.", facts: () => [["số hạt đã vẽ", `${M.GRAINS0}`]] },
  slide1: { text: "Nhanh: xong trong vài phút.", facts: () => [["nhanh đến đâu", 'minutes']] },
  canyon1: { text: "Chậm: một dòng sông làm mòn đá.", facts: s => [["Grand Canyon", `khoảng ${lo} đến ${hi} triệu năm`], ['shown', `${M.years1(s.c).toFixed(1)} triệu năm`]] },
  tray2: { text: "Một đồi cát ở một đầu.", facts: () => [] },
  water2: { text: "Được đổ lên đỉnh đồi.", facts: () => [['cups', `${M.POUR2}`]] },
  grains2: { text: "Được mang xuống và trải ra: xói mòn.", facts: s => [['moved', `${Math.round(100 * M.flow2(s.c))}%`]] },
  bare3: { text: "Không có rễ để giữ đất.", facts: () => [["cát bị cuốn xuống", `${M.BARE3} cups`]] },
  planted3: { text: "Rễ giữ đất ở yên một chỗ.", facts: () => [["cát bị cuốn xuống", `${M.PLANTED3} cups`]] },
  washed3: { text: "Một hạt cát cho mỗi cốc.", facts: () => [['bare', `${M.BARE3}`], ['planted', `${M.PLANTED3}`]] },
  land4: { text: "Đất cao và đất bằng.", facts: () => [['shapes', "núi, đồi, đất bằng"]] },
  water4: { text: "Một con sông, một cái hồ và đại dương.", facts: s => [["đã gọi tên", M.FEATURES4[M.named4(s.c)]]] },
  drops5: { text: "Phần lớn nước trên Trái Đất nằm ở đại dương mặn.", facts: () => [['ocean', `khoảng ${M.OCEAN_PCT} trên ${M.DROPS5}`], ["mọi thứ khác", `khoảng ${M.DROPS5 - M.OCEAN_PCT} trên ${M.DROPS5}`]] },
  ice5: { text: "Nước ở thể rắn. Nó tan ra khi trời ấm.", facts: s => [['now', M.melt5(s.c) > 0.5 ? 'liquid' : 'solid']] },
};
