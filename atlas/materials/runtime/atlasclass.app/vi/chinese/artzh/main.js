// Chapter 3: art and creativity, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import { pinyin } from '../hant.js';
import * as M from './model.js';

const R = M.VISITS.rows;
startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'map': { const k = M.siteNow(M.U(s, 'map')); return `${M.SITES.length} di sản thế giới
${k < 0 ? "các địa điểm sáng lên lần lượt" : `${M.SITES[k].en}: ${M.SITES[k].year}`}`; }
      case 'ppp': { const p = M.pppU(M.U(s, 'ppp')); return p.back > 0.5 || p.a < 0.5 ? "sản phẩm · thực hành · quan điểm" : p.c > 0.5 ? "quan điểm: 福到了, phúc đã đến" : p.b > 0.5 ? "thực hành: dán ngược" : "sản phẩm: 福 và hình cắt giấy"; }
      case 'bars': return `ít nhất: ${R[M.LOW][0]}, ${R[M.LOW][1]} ${M.VISITS.unit}
nhiều nhất: ${R[M.HIGH][0]}, ×${M.TIMES}`;
      case 'trend': return `${M.TREND.rows[0][1]}% → ${M.TREND.rows.at(-1)[1]}%
×${M.DOUBLE}: 翻了一番`;
      case 'talk': { const g = M.talkU(M.U(s, 'talk')); let k = -1; g.forEach((v, i) => { if (v > 0.5) k = i; }); return `${M.PARTS.length} parts\n${k < 0 ? "bài nói bắt đầu" : `${M.PARTS[k][0]}: ${M.PARTS[k][1]}`}`; }
      case 'link': { const l = M.LINKS[M.turn(s, 'link', M.LINKS.length).k]; return `${pinyin(l.py)}\n${l.en}`; }
      case 'measure': { const m = M.MEASURE[M.turn(s, 'measure', M.MEASURE.length).k]; return `${pinyin(m.py)}\n${m.en}`; }
      case 'shide': { const e = M.SHIDE[M.turn(s, 'shide', M.SHIDE.length).k]; return `是 + ${e.focus} + động từ + 的
${e.en}`; }
      case 'poem': return "vần: dòng 1, 2, 4\nđối: dòng 3 và 4";
      case 'voice': { const u = M.voiceU(M.U(s, 'voice')), k = Math.min(Math.floor(u * 5), 4); return `${pinyin(M.POEM.py[0].split(' ')[k])}: thanh ${M.LINE.tones[k]}
hai nhịp, rồi ba`; }
      case 'idiom': { const k = M.turn(s, 'idiom', 4).k; return `${pinyin(M.IDIOM.py[k])}: ${M.IDIOM.en[k]}\n${M.IDIOM.means}`; }
      case 'research': return `${M.RESEARCH.claims.length} luận điểm, ${M.RESEARCH.sources.length} nguồn
mỗi luận điểm đều có nguồn`;
      case 'rubric': { const r = M.ROWS[M.rubricU(M.U(s, 'rubric')).k]; return `${r[0]}: ${r[1]} trong ${M.POINTS}
${M.PREP} phút chuẩn bị · ${M.SPEAK} để nói`; }
      case 'frq': return `${M.FRQ.length} nhiệm vụ · 50% điểm
nói ${M.FRQ[0].weight + M.FRQ[1].weight}% · viết ${M.FRQ[2].weight + M.FRQ[3].weight}%`;
    }
    return '';
  },
});
