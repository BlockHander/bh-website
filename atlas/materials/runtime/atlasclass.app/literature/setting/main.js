// Chapter 2: setting, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const hm = m => { const t = 210 + m; return `${Math.floor(t / 60) % 12 || 12}:${String(Math.round(t % 60)).padStart(2, '0')}`; };

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: ['walk'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'contrast': { const u = M.U(s, 'contrast'); return `Catherine: ${u < 0.4 ? 'out on the moor' : u < 0.6 ? `${M.GRANGE_WEEKS} weeks at the Grange` : 'home, changed'}\nstorm and wildness · shelter and manners`; }
      case 'nest': { const p = M.nestU(M.U(s, 'nest')), k = p.tier.filter(t => t > 0.6).length; return `where: ${k ? M.PLACES[k - 1] : '…'}\nwhen: ${p.lamps > 0.5 ? M.TIMES[2] : M.TIMES[1]}`; }
      case 'slope': return page.look.walk ? 'down the hill, at dusk\nfrom the party to the house of the dead man' : 'up the rise: the Sheridans\nat the bottom: the lane';
      case 'usher': { const k = Math.min(Math.floor(M.usherU(M.U(s, 'usher')).go), M.USHER_MARKS); return `${k} of ${M.USHER_MARKS} phrases at work\nmood: ${k < M.USHER_MARKS ? 'gathering' : 'gloom'}`; }
      case 'heath': { const t = M.heathT(M.U(s, 'heath')); return `${hm(t)} p.m.\nsky ${Math.round(100 * M.skyB(t))}% · heath ${Math.round(100 * M.heathB(t))}%`; }
      case 'room': { const k = Math.min(Math.floor(M.roomU(M.U(s, 'room')).go + 0.2), M.ROOM.length); return k ? `${M.ROOM[k - 1].what}\n→ ${M.ROOM[k - 1].says}` : 'the room\n→ the woman in it'; }
      case 'tree': { const p = M.treeU(M.U(s, 'tree')); return p.view > 0.5 ? 'at the top\n“a vast and awesome world”' : `climbing: ${Math.round(100 * p.climb)}%\nthe oak, then the pine`; }
      case 'city': return M.U(s, 'city') < 0.5 ? `Wordsworth, ${M.POEM_YEARS.wordsworth}: dawn, from the bridge\n“A sight so touching in its majesty”` : `Blake, ${M.POEM_YEARS.blake}: midnight, in the streets\n“Marks of weakness, marks of woe”`;
      case 'fog': return M.fogU(M.U(s, 'fog')).sym > 0.5 ? 'the fog stands for\nthe court’s confusion' : '“Fog everywhere”\ndensest at the court';
      case 'woods': { const p = M.woodsU(M.U(s, 'woods')); return p.leave > 0.05 ? '“miles to go before I sleep”\nthe road: duty' : '“The darkest evening of the year”\nthe woods: rest'; }
      case 'stage': return 'Trifles (1916), the opening\nthe men: the stove · the women: the door';
      case 'claim': { const p = M.claimU(M.U(s, 'claim')); return p.claim > 0.5 ? 'detail → function → claim\na defensible interpretation' : `${Math.min(Math.floor(p.go), M.CLAIM_MARKS)} of ${M.CLAIM_MARKS} details gathered`; }
    }
    return '';
  },
});
