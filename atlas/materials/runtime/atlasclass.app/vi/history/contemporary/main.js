// Chapter 9 of AP European History: Cold War and contemporary Europe, c. 1914–present, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld, NOW } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const n = x => Math.round(x).toLocaleString('en-US');

startBook({
  no: 9, PAGES, PLATES, equations: false, clock0: 18,   // open mid-run: NATO and the Warsaw Pact both standing
  lookKeys: ['war', 'aid', 'fall', 'vote', 'eu', 'mig', 'gbloc'],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 22 : clock }),   // every run is 30 s; at 22 s each scene's clock is near its end, all drawn
  readout({ c }, page) {
    const lk = page.look || {};
    switch (page.scene) {
      case 'eu': {
        if (lk.war) { const y = M.warYear(c); return `${M.monthOf(y)} · ${M.latest(M.WAR_NOTES, y)}`; }
        if (lk.aid) { const y = M.aidYear(c); return `${M.monthOf(y)} · Viện trợ Marshall đã giao: $${n(M.aidAll(y))} triệu
trên tổng số $${n(M.AID_TOTAL)} triệu (Schain, 2001)`; }
        if (lk.fall) { const y = M.fallYear(c); return `${M.monthOf(y)} · ${M.latest(M.FALL_NOTES, y)}`; }
        if (lk.vote) { const y = M.voteYear(c); return `${Math.floor(y)} · ${M.voteNote(y)}
các nước trên bản đồ có quyền bầu cử bình đẳng: ${M.votedBy(y)} trên ${M.VOTE.length}`; }
        if (lk.eu) { const y = M.euYear(c); return `${Math.floor(y)} · số thành viên: ${M.members(y)}
${M.latest(M.EU_NOTES, y)}`; }
        if (lk.mig) return M.migEra(c) === 'boom' ? `1955–1973 · thời kỳ bùng nổ kinh tế tuyển dụng lao động
Tây Đức, 1973: khoảng ${M.GUEST.workers} triệu lao động nước ngoài` : `${M.ASYLUM.y} · tuyến đường Balkan
số người xin tị nạn lần đầu vào EU: ${n(M.ASYLUM.eu)}`;
        const y = M.blocYear(c); return `${Math.floor(y)} · ${M.blocNote(y)}`;
      }
      case 'globe': {
        if (lk.gbloc) { const y = M.globeYear(c); return `${Math.floor(y)} · ${M.globeNote(y)}`; }
        const y = M.decolYear(c); return `${Math.floor(y)} · ${M.latest(M.DECOL_NOTES, y)}
các thuộc địa cũ của châu Âu trên bản đồ này đã độc lập: ${NOW.free}`;
      }
      case 'wall': { const y = M.wallYear(c); return `${Math.floor(y)} · ${M.latest(M.WALL_NOTES, y)}`; }
      case 'yugo': { const y = M.yuYear(c); return `${M.monthOf(y)} · ${M.latest(M.YU_NOTES, y)}`; }
      case 'growth': { const y = M.growYear(c); return `${Math.floor(y)} · GDP bình quân đầu người (đô la năm 2011): Tây ${n(M.gdpAt('west', y))} · Đông ${n(M.gdpAt('east', y))}`; }
      case 'life': { const y = M.lifeYear(c); return `${Math.floor(y)} · tuổi thọ lúc sinh: Pháp ${M.lifeAt('fr', y).toFixed(1)} · Nga ${M.lifeAt('ru', y).toFixed(1)} năm`; }
      case 'births': { const y = M.birthYear(c); return `${Math.floor(y)} · số con trên mỗi phụ nữ: Pháp ${M.tfrAt('fr', y).toFixed(2)} · Ý ${M.tfrAt('it', y).toFixed(2)} · Đức ${M.tfrAt('de', y).toFixed(2)}`; }
      case 'tech': { const y = M.techYear(c), e = M.techAt(y); return `${Math.round(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      case 'time': { const y = M.timeYear(c), e = M.eventAt(y); return `${Math.round(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      default: return '';
    }
  },
});
