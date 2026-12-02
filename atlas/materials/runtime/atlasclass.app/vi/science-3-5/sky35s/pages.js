// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const k = n => n.toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "Chương 11", title: "Mặt Trời, các ngôi sao, trọng lực và bóng", sub: "chuyển động quay và quỹ đạo của Trái Đất cho ta thấy điều gì",
    body: `
      <p class="lede">Mỗi ngày Mặt Trời dường như đi qua bầu trời, và bóng xoay quanh rồi đổi độ dài. Ban đêm, các ngôi sao hiện ra.</p>
      <p>Mặt Trời không thật sự chuyển động trên bầu trời. Trái Đất đang quay. Chương này cho thấy chuyển động quay, chuyến đi quanh Mặt Trời và trọng lực của Trái Đất giải thích những gì chúng ta nhìn thấy.</p>`,
    cam: { target: [ST.shadow, 2.5, 0], az: 18, el: 22, dist: 58 }, lit: 'sun3', look: {}, scene: 'shadow',
    fig: "Bóng của một cái cột trong ngày",
  },
  {
    kicker: "11.1 · Lớp 5", title: "Trọng lực kéo xuống dưới", sub: "và xuống dưới nghĩa là về phía tâm Trái Đất",
    body: `
      <p class="lede"><b>Trọng lực</b> là lực kéo giữa các vật. Trọng lực của Trái Đất kéo mọi thứ về phía <b>tâm</b> Trái Đất.</p>
      <p>Trái Đất là một quả cầu, nên “xuống dưới” ở các nơi khác nhau thì khác nhau. Trong hình, những người đứng ở bốn phía của Trái Đất. Mỗi người thả một quả bóng, và mọi quả bóng đều rơi về phía tâm, xuống mặt đất dưới chân người đó.</p>
      <p>Đó là lý do những người ở phía bên kia thế giới không bị rơi ra ngoài. Với họ, xuống dưới cũng là về phía tâm Trái Đất.</p>`,
    cam: { target: [ST.gravity, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'pull1', look: {}, scene: 'gravity',
    fig: "Xuống dưới là về phía tâm Trái Đất",
  },
  {
    kicker: "11.2 · Lớp 5", title: "Mặt Trời là một ngôi sao", sub: "nó trông sáng hơn vì ở gần hơn",
    body: `
      <p class="lede">Mặt Trời là một <b>ngôi sao</b>, giống những ngôi sao chúng ta thấy ban đêm. Nó trông to hơn và sáng hơn nhiều vì ở gần chúng ta hơn nhiều.</p>
      <p>Mặt Trời cách chúng ta khoảng ${M.SUN_MKM} triệu km. Ánh sáng của nó mất khoảng ${M.SUN_LIGHT[0]} phút ${M.SUN_LIGHT[1]} giây để đến được chỗ chúng ta. Ngôi sao gần nhất tiếp theo, Proxima Centauri, cách khoảng ${M.PROXIMA_SHOW} năm ánh sáng: ánh sáng của nó mất hơn ${Math.floor(M.PROXIMA_SHOW)} năm để đến đây. Nó xa gấp khoảng ${k(M.TIMES_FARTHER)} lần Mặt Trời.</p>
      <p>Bạn có thể thấy cùng ý đó với hai cái đèn giống hệt nhau (ví dụ giả định). Một cái cách bạn ${M.LAMPS.near} m và một cái cách ${M.LAMPS.far} m. Cái ở gần trông sáng hơn nhiều.</p>
      <p class="small">Khoảng cách: đơn vị thiên văn (IAU) và các phép đo của Gaia về Proxima Centauri.</p>`,
    cam: { target: [ST.stars + 0.5, 1.6, 0], az: 0, el: 10, dist: 56 }, lit: 'sun2', look: {}, scene: 'stars',
    fig: "Hai ngôi sao, gần và xa",
  },
  {
    kicker: "11.3 · Lớp 5", title: "Bóng trong ngày", sub: "chúng đổi độ dài và hướng",
    body: `
      <p class="lede">Một <b>cái bóng</b> hình thành ở nơi một vật chắn ánh nắng. Nó luôn hướng ra xa Mặt Trời.</p>
      <p>Buổi sáng, Mặt Trời thấp ở phía đông, nên bóng của cái cột dài và hướng về phía tây. Vào giữa trưa, Mặt Trời cao nhất, nên bóng ngắn nhất. Buổi chiều, Mặt Trời thấp ở phía tây, và bóng lại dài, hướng về phía đông.</p>
      <p>Đây là một cái cột cao ${M.POST} m vào một ngày giả định:</p>
      ${rows(['time', "Độ cao của Mặt Trời", 'shadow', "bóng hướng về"], M.TABLE_H.map(h => [M.clock(h), `${Math.round(M.sunAlt(h))}°`, `${M.r2(M.shadowLen(h)).toFixed(2)} m`, M.way(M.sunAz(h) + 180)]))}`,
    cam: { target: [ST.shadow, 2.5, 0], az: -20, el: 30, dist: 48 }, lit: 'shadow3', look: {}, scene: 'shadow',
    fig: "Cái bóng xoay và ngắn lại",
  },
  {
    kicker: "11.4 · Lớp 5", title: "Ngày và đêm", sub: "Trái Đất quay một vòng mỗi ngày",
    body: `
      <p class="lede">Trái Đất quay quanh <b>trục</b> của nó một vòng mỗi ${M.DAY_H} giờ. Đó là một ngày.</p>
      <p>Mặt Trời chỉ chiếu sáng nửa Trái Đất quay về phía nó. Nửa đó là <b>ban ngày</b>. Nửa kia là <b>ban đêm</b>. Khi Trái Đất quay, mỗi nơi được đưa từ ban ngày sang ban đêm rồi quay lại.</p>
      <p>Trái Đất quay ${M.DEG_PER_H}° mỗi giờ. Vì nó quay về phía đông, nên Mặt Trời dường như mọc ở phía đông và lặn ở phía tây.</p>`,
    cam: { target: [ST.spin - 2.5, 0, 0], az: 16, el: 20, dist: 38 }, lit: 'person4', look: {}, scene: 'spin',
    fig: "Trái Đất quay trong ánh nắng",
  },
  {
    kicker: "11.5 · Lớp 5", title: "Các ngôi sao qua các mùa trong năm", sub: "quỹ đạo của Trái Đất làm bầu trời đêm thay đổi",
    body: `
      <p class="lede">Trái Đất cũng đi quanh Mặt Trời. Một chuyến đi, hay một <b>vòng quỹ đạo</b>, mất một năm: khoảng ${M.YEAR_D} ngày.</p>
      <p>Ban đêm chúng ta nhìn ra từ phía tối của Trái Đất, quay lưng lại Mặt Trời. Khi Trái Đất di chuyển trên quỹ đạo, phía đêm hướng về những ngôi sao khác nhau. Vì vậy một số nhóm sao, gọi là <b>chòm sao</b>, chỉ có thể thấy vào một số thời điểm trong năm.</p>
      <p>Ở Bắc Bán Cầu, ${M.SKY[0][0]} tỏa sáng trên bầu trời buổi tối vào ${M.SKY[0][1]}. ${M.SKY[1][0]} tỏa sáng trên bầu trời buổi tối vào ${M.SKY[1][1]}.</p>`,
    cam: { target: [ST.orbit, 0, 0], az: 0, el: 28, dist: 62 }, lit: 'earth5', look: {}, scene: 'orbit',
    fig: "Quỹ đạo của Trái Đất và hai chòm sao",
  },
];

export const PLATES = {
  ground3: { text: "Mặt đất phẳng, có đánh dấu bắc, nam, đông và tây.", facts: () => [] },
  post3: { text: `Một cái cột cao ${M.POST} m. Nó chắn ánh nắng phía sau.`, facts: () => [['height', `${M.POST} m`]] },
  shadow3: { text: "Bóng của cái cột. Nó hướng ra xa Mặt Trời và ngắn nhất khi Mặt Trời cao nhất.", facts: s => { const h = M.hourOf(s.c); return [['time', M.clock(h)], ['length', M.shadowText(h)], ['points', M.way(M.sunAz(h) + 180)]]; } },
  sun3: { text: "Mặt Trời vào một ngày giả định: lên ở phía đông, cao nhất vào giữa trưa ở phía nam, xuống ở phía tây.", facts: s => { const h = M.hourOf(s.c); return [['time', M.clock(h)], ['height', `${Math.round(M.sunAlt(h))}°`]]; } },
  path3: { text: "Đường đi của Mặt Trời qua bầu trời. Chuyển động quay của Trái Đất tạo ra nó.", facts: () => [['highest', `${M.NOON_ALT}° vào giữa trưa`]] },
  earth1: { text: "Trái Đất, một quả cầu. Trọng lực của nó kéo về phía tâm.", facts: () => [] },
  people1: { text: "Những người đứng ở bốn phía của Trái Đất. Với mỗi người, xuống dưới là về phía tâm.", facts: () => [] },
  balls1: { text: "Quả bóng mỗi người thả rơi về phía tâm Trái Đất.", facts: () => [] },
  pull1: { text: "Lực kéo của trọng lực: mọi mũi tên đều chỉ về tâm Trái Đất.", facts: () => [["một quả bóng rơi nhanh dần", `${M.G} m/s mỗi giây`]] },
  earth2: { text: "Trái Đất, nơi chúng ta nhìn các ngôi sao.", facts: () => [] },
  sun2: { text: "Mặt Trời: một ngôi sao, và là ngôi sao gần chúng ta nhất.", facts: () => [['distance', `khoảng ${M.SUN_MKM} triệu km`], ["ánh sáng đi mất", `${M.SUN_LIGHT[0]} phút ${M.SUN_LIGHT[1]} giây`]] },
  view2: { text: "Mỗi ngôi sao trông lớn đến đâu từ Trái Đất: kích thước của nó chia cho khoảng cách của nó.", facts: () => [] },
  star2: { text: "Một ngôi sao lớn bằng Mặt Trời, nhưng ở xa hơn nhiều, nên trông như một chấm mờ.", facts: () => [["Proxima Centauri", `${M.PROXIMA_SHOW} light-years`], ["lần xa hơn Mặt Trời", `about ${k(M.TIMES_FARTHER)}`]] },
  light2: { text: "Ánh sáng đi đến Trái Đất. Ánh sáng từ các ngôi sao xa mất nhiều năm mới đến.", facts: () => [] },
  earth4: { text: "Trái Đất, được Mặt Trời chiếu sáng một bên.", facts: () => [] },
  axis4: { text: "Trục của Trái Đất, đường mà nó quay quanh.", facts: () => [["một vòng", `${M.DAY_H} hours`]] },
  equator4: { text: "Đường xích đạo, quay cùng Trái Đất.", facts: () => [['turns', `${M.DEG_PER_H}° mỗi giờ`]] },
  person4: { text: "Một người được chuyển động quay của Trái Đất đưa từ ban ngày sang ban đêm.", facts: s => [["giờ địa phương", M.clock(M.hourAt(s.c))]] },
  sun5: { text: "Mặt Trời, ở giữa quỹ đạo của Trái Đất.", facts: () => [] },
  orbit5: { text: "Đường đi của Trái Đất quanh Mặt Trời. Một chuyến đi là một năm.", facts: () => [["một vòng", `${M.YEAR_D} days`]] },
  earth5: { text: "Trái Đất. Mũi tên cho thấy hướng phía đêm của nó nhìn ra.", facts: s => [["bầu trời đêm cho thấy", M.facing(s.c) < 0 ? "các ngôi sao khác" : M.SKY[M.facing(s.c)][0]]] },
  stars05: { text: `${M.SKY[0][0]}, một chòm sao trên bầu trời buổi tối mùa đông ở Bắc Bán Cầu.`, facts: () => [] },
  stars15: { text: `${M.SKY[1][0]}, một chòm sao trên bầu trời buổi tối mùa hè ở Bắc Bán Cầu.`, facts: () => [] },
};
