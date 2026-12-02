// Unit 6 of AP Art History: Africa, 1100–1980 CE, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import { work } from '../works.js';
import * as M from './model.js';

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.U(s, page.scene);
    switch (page.scene) {
      case 'map': { const y = M.mapYear(u); return `${y} SCN
${Object.keys(M.SITE).filter(n => work(+n).y[0] <= y).length} trên ${M.UNIT.works} tác phẩm`; }
      case 'djenne': return `${M.monthOf(u)}
bệ cao ${M.DJENNE.plat} m so với quảng trường chợ`;
      case 'benin': return `thủ lĩnh ${Math.round(M.RANKS[0].h * 100)}%, chiến binh ${Math.round(M.RANKS[1].h * 100)}%
người hầu ${Math.round(M.RANKS[2].h * 100)}% chiều cao`;
      case 'stool': return `${M.tipU(u) > 0.5 ? "nằm nghiêng, trên chiếc ghế của chính nó" : "từ trên trời hạ xuống"}
không ai ngồi lên, không bao giờ chạm đất`;
      case 'ndop': return `${M.NDOP.cm} cm
đầu khoảng một phần ba cơ thể`;
      case 'nkisi': return `mỗi lời thề một chiếc đinh
${M.NKISI.cm} cm`;
      case 'pwo': return "khuôn mặt phụ nữ\ndo một người đàn ông nhảy múa";
      case 'ikenga': return "sừng: động lực\ndao: tay phải";
      case 'aka': return "hạt cườm: sự giàu có\nvoi và báo: nhà vua";
      case 'olowe': return `${work(180).artist}\n${work(180).date}`;
      case 'mblo': return "mặt nạ và người mẫu\nmột bức chân dung trong trình diễn";
      case 'sowei': return "do phụ nữ đeo\nnghi lễ kết nạp Sande";
      case 'lukasa': return `hạt cườm ${Math.min(Math.floor(M.readU(u) * (M.LUKASA.stops - 1)) + 1, M.LUKASA.stops)} trên ${M.LUKASA.stops}
đọc thành tiếng, không bao giờ giống nhau hai lần`;
      case 'byeri': return `${M.byeriState(u)}\n${work(179).date}`;
      case 'zimbabwe': { const r = M.readingAt(u); return u < 0.5 ? `tường cao ${M.ZIMB.h} m, dài ${M.ZIMB.len} m
tháp ${M.ZIMB.tower} m` : `${r.y}\n${r.who}`; }
    }
    return '';
  },
});
