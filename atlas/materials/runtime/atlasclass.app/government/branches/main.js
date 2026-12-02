// Chapter 2: interactions among the branches of government, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${(100 * x).toFixed(1)}%`;
const u = (s, k) => M.uOf(s, k);

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: ['ovr', 'legal', 'chk'],
  buildWorld, clock0: 9,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'ch': {
        const m = page.look.ovr ? 1 : 0, h = M.tally(0, m, u(s, 'ch')), t = M.tally(1, m, u(s, 'ch'));
        return m ? `override: House ${h.yea} of ${M.OVR.house} needed   Senate ${t.yea} of ${M.OVR.senate} needed\n${t.done && t.yea < M.OVR.senate ? 'the veto stands' : 'the roll is being called'}`
          : `House ${h.yea}–${h.nay} (majority ${M.majority(M.HOUSE.seats)})   Senate ${t.yea}–${t.nay}\nSenate cloture needs ${M.SENATE.cloture}${t.done ? `: ${t.yea >= M.SENATE.cloture ? 'invoked' : 'fails'}` : ''}`;
      }
      case 'bill': return `118th Congress: ${M.BILLS.map(b => b.n.toLocaleString('en-US')).join(' → ')}\nbecame law: ${pc(M.lawShare)} of bills introduced`;
      case 'budget': return `fiscal 2024 outlays $${M.OUTLAYS.total} trillion\nmandatory ${pc(M.share('mandatory'))} · discretionary ${pc(M.share('discretionary'))} · interest ${pc(M.share('interest'))}`;
      case 'dist': {
        const set = page.look.legal ? 1 : 0, a = M.distAt(u(s, 'dist'), set), p = a.v < 0.5 ? a.p : a.q, D = M.DISTRICTS[p];
        return set ? `${M.PLANS[p].name}\nvoters per seat ${D.map(g => g.size).join(', ')}` : `${M.PLANS[p].name}\nred ${M.seatsRed(p)} seats, blue ${5 - M.seatsRed(p)}, with 40% of the votes red`;
      }
      case 'desk': { const d = M.deskAt(u(s, 'desk')); return `${M.CASES[d.k].name}\n${M.DESK.days} days to act, Sundays excepted`; }
      case 'routes': return `treaty: ${M.TREATY} of 100 senators must consent\nexecutive agreement, executive order: no vote`;
      case 'pulpit': return 'going public: the president to the people\nthe people to Congress';
      case 'review': { const r = M.reviewAt(u(s, 'review')), L = M.LAWS[r.k]; return `${L.name}: ${L.fits ? 'within the Constitution' : 'beyond it: void'}\nMarbury v. Madison, 1803`; }
      case 'courts': return `${M.COURTS.district} district courts → ${M.COURTS.appeals} courts of appeals → 1 Supreme Court\n${M.COURTS.cert} of ${M.COURTS.justices} justices grant review; a majority decides`;
      case 'tri': return 'committee · agency · interest group\neach supplies what the others need';
      case 'rules': return 'statute → draft → proposed rule → comment → final rule → court\nLoper Bright (2024): courts decide the statute’s meaning';
      case 'checks': return 'Congress · president · courts · bureaucracy\neach arrow a check';
    }
    return '';
  },
});
