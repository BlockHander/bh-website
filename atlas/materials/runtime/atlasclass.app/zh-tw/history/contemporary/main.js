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
        if (lk.aid) { const y = M.aidYear(c); return `${M.monthOf(y)} · 已送達的馬歇爾援助：${n(M.aidAll(y))} 百萬美元
總計 ${n(M.AID_TOTAL)} 百萬美元（Schain，2001）`; }
        if (lk.fall) { const y = M.fallYear(c); return `${M.monthOf(y)} · ${M.latest(M.FALL_NOTES, y)}`; }
        if (lk.vote) { const y = M.voteYear(c); return `${Math.floor(y)} · ${M.voteNote(y)}
地圖上享有平等投票權的國家：${M.votedBy(y)} / ${M.VOTE.length}`; }
        if (lk.eu) { const y = M.euYear(c); return `${Math.floor(y)} · 成員：${M.members(y)}
${M.latest(M.EU_NOTES, y)}`; }
        if (lk.mig) return M.migEra(c) === 'boom' ? `1955–1973 · 經濟繁榮招募外籍工人
西德，1973 年：約 ${M.GUEST.workers} 百萬名外籍工人` : `${M.ASYLUM.y} · 巴爾幹路線
歐盟的首次庇護申請者：${n(M.ASYLUM.eu)}`;
        const y = M.blocYear(c); return `${Math.floor(y)} · ${M.blocNote(y)}`;
      }
      case 'globe': {
        if (lk.gbloc) { const y = M.globeYear(c); return `${Math.floor(y)} · ${M.globeNote(y)}`; }
        const y = M.decolYear(c); return `${Math.floor(y)} · ${M.latest(M.DECOL_NOTES, y)}
此圖上已獨立的前歐洲殖民地：${NOW.free}`;
      }
      case 'wall': { const y = M.wallYear(c); return `${Math.floor(y)} · ${M.latest(M.WALL_NOTES, y)}`; }
      case 'yugo': { const y = M.yuYear(c); return `${M.monthOf(y)} · ${M.latest(M.YU_NOTES, y)}`; }
      case 'growth': { const y = M.growYear(c); return `${Math.floor(y)} · 人均 GDP（2011 年美元）：西歐 ${n(M.gdpAt('west', y))} · 東歐 ${n(M.gdpAt('east', y))}`; }
      case 'life': { const y = M.lifeYear(c); return `${Math.floor(y)} · 出生時預期壽命：法國 ${M.lifeAt('fr', y).toFixed(1)} · 俄羅斯 ${M.lifeAt('ru', y).toFixed(1)} 歲`; }
      case 'births': { const y = M.birthYear(c); return `${Math.floor(y)} · 每名女性生育子女數：法國 ${M.tfrAt('fr', y).toFixed(2)} · 義大利 ${M.tfrAt('it', y).toFixed(2)} · 德國 ${M.tfrAt('de', y).toFixed(2)}`; }
      case 'tech': { const y = M.techYear(c), e = M.techAt(y); return `${Math.round(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      case 'time': { const y = M.timeYear(c), e = M.eventAt(y); return `${Math.round(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      default: return '';
    }
  },
});
