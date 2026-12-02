// World History 6–7, chapter 8: ancient Rome, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 8, PAGES, PLATES, equations: false,
  lookKeys: ['hannibal', 'paul', 'emp'],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 22 : clock }),   // 22 s: the empire near its height, the arch locked, the West falling
  readout({ c }, page) {
    switch (page.scene) {
      case 'map': { const y = M.growYear(c); return `${M.yr(y)}\nRome: ${M.eraOf(y) === 'kings' ? "do các vị vua cai trị" : `the ${M.eraOf(y)}`}`; }
      case 'hannibal': return `${M.span(M.HANNIBAL.from, M.HANNIBAL.to)}
Hannibal: Tây Ban Nha, dãy Alps, Cannae`;
      case 'gov': return `${M.GOV.consuls} viên chấp chính, được bầu trong ${M.GOV.term} năm
Luật Mười hai Bảng: bảng ${M.TABLET(c) + 1}`;
      case 'emp': return `${M.yr(M.GOV.augustus[0])}: Augustus
Viện Nguyên lão vẫn còn; hoàng đế cai trị`;
      case 'eng': return `vòm cuốn: ${M.archStep(c)}
nước chảy xuống dốc nhờ trọng lực`;
      case 'paul': return `khoảng ${M.span(...M.PAUL.years)}
Phao-lô, từ Jerusalem đến Roma`;
      case 'fall': { const y = M.fallYear(c); return `${M.yr(y)}\n${M.fallEvent(y)}`; }
      default: return '';
    }
  },
});
