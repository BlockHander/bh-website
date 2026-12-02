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
        if (lk.aid) { const y = M.aidYear(c); return `${M.monthOf(y)} · Bantuan Marshall disalurkan: $${n(M.aidAll(y))} juta
daripada $${n(M.AID_TOTAL)} juta keseluruhannya (Schain, 2001)`; }
        if (lk.fall) { const y = M.fallYear(c); return `${M.monthOf(y)} · ${M.latest(M.FALL_NOTES, y)}`; }
        if (lk.vote) { const y = M.voteYear(c); return `${Math.floor(y)} · ${M.voteNote(y)}
negara pada peta dengan hak mengundi sama rata: ${M.votedBy(y)} daripada ${M.VOTE.length}`; }
        if (lk.eu) { const y = M.euYear(c); return `${Math.floor(y)} · ahli: ${M.members(y)}
${M.latest(M.EU_NOTES, y)}`; }
        if (lk.mig) return M.migEra(c) === 'boom' ? `1955–1973 · ledakan ekonomi mengambil pekerja
Jerman Barat, 1973: kira-kira ${M.GUEST.workers} juta pekerja asing` : `${M.ASYLUM.y} · laluan Balkan
pemohon suaka kali pertama di EU: ${n(M.ASYLUM.eu)}`;
        const y = M.blocYear(c); return `${Math.floor(y)} · ${M.blocNote(y)}`;
      }
      case 'globe': {
        if (lk.gbloc) { const y = M.globeYear(c); return `${Math.floor(y)} · ${M.globeNote(y)}`; }
        const y = M.decolYear(c); return `${Math.floor(y)} · ${M.latest(M.DECOL_NOTES, y)}
bekas tanah jajahan Eropah pada peta ini yang merdeka: ${NOW.free}`;
      }
      case 'wall': { const y = M.wallYear(c); return `${Math.floor(y)} · ${M.latest(M.WALL_NOTES, y)}`; }
      case 'yugo': { const y = M.yuYear(c); return `${M.monthOf(y)} · ${M.latest(M.YU_NOTES, y)}`; }
      case 'growth': { const y = M.growYear(c); return `${Math.floor(y)} · KDNK per kapita (dolar 2011): Barat ${n(M.gdpAt('west', y))} · Timur ${n(M.gdpAt('east', y))}`; }
      case 'life': { const y = M.lifeYear(c); return `${Math.floor(y)} · jangka hayat semasa lahir: Perancis ${M.lifeAt('fr', y).toFixed(1)} · Rusia ${M.lifeAt('ru', y).toFixed(1)} tahun`; }
      case 'births': { const y = M.birthYear(c); return `${Math.floor(y)} · bilangan anak bagi setiap wanita: Perancis ${M.tfrAt('fr', y).toFixed(2)} · Itali ${M.tfrAt('it', y).toFixed(2)} · Jerman ${M.tfrAt('de', y).toFixed(2)}`; }
      case 'tech': { const y = M.techYear(c), e = M.techAt(y); return `${Math.round(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      case 'time': { const y = M.timeYear(c), e = M.eventAt(y); return `${Math.round(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      default: return '';
    }
  },
});
