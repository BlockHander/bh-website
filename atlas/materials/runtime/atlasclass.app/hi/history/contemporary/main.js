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
        if (lk.aid) { const y = M.aidYear(c); return `${M.monthOf(y)} · मार्शल सहायता पहुँचाई गई: $${n(M.aidAll(y))} million
कुल $${n(M.AID_TOTAL)} million में से (शेन, 2001)`; }
        if (lk.fall) { const y = M.fallYear(c); return `${M.monthOf(y)} · ${M.latest(M.FALL_NOTES, y)}`; }
        if (lk.vote) { const y = M.voteYear(c); return `${Math.floor(y)} · ${M.voteNote(y)}
मानचित्र पर समान मताधिकार वाले देश: ${M.VOTE.length} में से ${M.votedBy(y)}`; }
        if (lk.eu) { const y = M.euYear(c); return `${Math.floor(y)} · सदस्य: ${M.members(y)}
${M.latest(M.EU_NOTES, y)}`; }
        if (lk.mig) return M.migEra(c) === 'boom' ? `1955–1973 · तेज़ी का दौर श्रमिकों को बुलाता है
पश्चिम जर्मनी, 1973: लगभग ${M.GUEST.workers} million विदेशी श्रमिक` : `${M.ASYLUM.y} · बाल्कन मार्ग
यूरोपीय संघ में पहली बार शरण माँगने वाले: ${n(M.ASYLUM.eu)}`;
        const y = M.blocYear(c); return `${Math.floor(y)} · ${M.blocNote(y)}`;
      }
      case 'globe': {
        if (lk.gbloc) { const y = M.globeYear(c); return `${Math.floor(y)} · ${M.globeNote(y)}`; }
        const y = M.decolYear(c); return `${Math.floor(y)} · ${M.latest(M.DECOL_NOTES, y)}
इस मानचित्र पर स्वतंत्र हो चुके पूर्व यूरोपीय उपनिवेश: ${NOW.free}`;
      }
      case 'wall': { const y = M.wallYear(c); return `${Math.floor(y)} · ${M.latest(M.WALL_NOTES, y)}`; }
      case 'yugo': { const y = M.yuYear(c); return `${M.monthOf(y)} · ${M.latest(M.YU_NOTES, y)}`; }
      case 'growth': { const y = M.growYear(c); return `${Math.floor(y)} · प्रति व्यक्ति GDP (2011 $): पश्चिम ${n(M.gdpAt('west', y))} · पूर्व ${n(M.gdpAt('east', y))}`; }
      case 'life': { const y = M.lifeYear(c); return `${Math.floor(y)} · जन्म के समय जीवन प्रत्याशा: फ़्रांस ${M.lifeAt('fr', y).toFixed(1)} · रूस ${M.lifeAt('ru', y).toFixed(1)} वर्ष`; }
      case 'births': { const y = M.birthYear(c); return `${Math.floor(y)} · प्रति महिला बच्चे: फ़्रांस ${M.tfrAt('fr', y).toFixed(2)} · इटली ${M.tfrAt('it', y).toFixed(2)} · जर्मनी ${M.tfrAt('de', y).toFixed(2)}`; }
      case 'tech': { const y = M.techYear(c), e = M.techAt(y); return `${Math.round(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      case 'time': { const y = M.timeYear(c), e = M.eventAt(y); return `${Math.round(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      default: return '';
    }
  },
});
