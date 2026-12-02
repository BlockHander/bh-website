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
        if (lk.aid) { const y = M.aidYear(c); return `${M.monthOf(y)} · 供与されたマーシャル援助:${n(M.aidAll(y))}百万ドル
(総額${n(M.AID_TOTAL)}百万ドル、Schain, 2001)`; }
        if (lk.fall) { const y = M.fallYear(c); return `${M.monthOf(y)} · ${M.latest(M.FALL_NOTES, y)}`; }
        if (lk.vote) { const y = M.voteYear(c); return `${Math.floor(y)} · ${M.voteNote(y)}
地図上で平等な選挙権をもつ国:${M.VOTE.length}か国中${M.votedBy(y)}か国`; }
        if (lk.eu) { const y = M.euYear(c); return `${Math.floor(y)} · 加盟国:${M.members(y)}
${M.latest(M.EU_NOTES, y)}`; }
        if (lk.mig) return M.migEra(c) === 'boom' ? `1955〜1973年 · 好況が労働者を呼び込む
西ドイツ、1973年:外国人労働者およそ${M.GUEST.workers}百万人` : `${M.ASYLUM.y} · バルカン・ルート
EUでの初回の庇護申請者:${n(M.ASYLUM.eu)}`;
        const y = M.blocYear(c); return `${Math.floor(y)} · ${M.blocNote(y)}`;
      }
      case 'globe': {
        if (lk.gbloc) { const y = M.globeYear(c); return `${Math.floor(y)} · ${M.globeNote(y)}`; }
        const y = M.decolYear(c); return `${Math.floor(y)} · ${M.latest(M.DECOL_NOTES, y)}
この地図で独立したヨーロッパの旧植民地:${NOW.free}`;
      }
      case 'wall': { const y = M.wallYear(c); return `${Math.floor(y)} · ${M.latest(M.WALL_NOTES, y)}`; }
      case 'yugo': { const y = M.yuYear(c); return `${M.monthOf(y)} · ${M.latest(M.YU_NOTES, y)}`; }
      case 'growth': { const y = M.growYear(c); return `${Math.floor(y)} · 1人当たりGDP(2011年ドル):西${n(M.gdpAt('west', y))} · 東${n(M.gdpAt('east', y))}`; }
      case 'life': { const y = M.lifeYear(c); return `${Math.floor(y)} · 出生時の平均寿命:フランス${M.lifeAt('fr', y).toFixed(1)}歳 · ロシア${M.lifeAt('ru', y).toFixed(1)}歳`; }
      case 'births': { const y = M.birthYear(c); return `${Math.floor(y)} · 女性1人当たりの子ども数:フランス${M.tfrAt('fr', y).toFixed(2)} · イタリア${M.tfrAt('it', y).toFixed(2)} · ドイツ${M.tfrAt('de', y).toFixed(2)}`; }
      case 'tech': { const y = M.techYear(c), e = M.techAt(y); return `${Math.round(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      case 'time': { const y = M.timeYear(c), e = M.eventAt(y); return `${Math.round(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      default: return '';
    }
  },
});
