// Chapter 5: political participation, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = v => `${v.toFixed(1)}%`;

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'ec': { const t = M.ecTally(M.clk(s, 'ec')); return `electors: R ${t.R}   D ${t.D}   of ${M.EV_TOTAL}\n${M.EV_WIN} to win${t.R >= M.EV_WIN ? '   majority reached' : ''}`; }
      case 'steps': { const k = Math.min(Math.floor(M.stepAt(M.clk(s, 'steps'))), M.STEPS.length - 1), p = M.STEPS[k]; return `${p.yr}   ${p.k}\n${p.who}`; }
      case 'models': { const m = M.MODELS[M.modAt(M.clk(s, 'models')).k]; return `${m.k} voting\n“${m.how}”`; }
      case 'turnout': {
        if (page.lit === 'agebars') return `voted in 2024: 18–24 ${pc(M.AGE[0][1])}   65–74 ${pc(M.AGE[5][1])}\nall citizens ${pc(M.CPS_ALL)}`;
        const e = M.VEP[Math.min(Math.floor(M.turnK(M.clk(s, 'turnout'))), M.VEP.length - 1)];
        return `${e.y} ${e.pres ? 'presidential' : 'midterm'}: ${pc(e.v)}\naverages ${pc(M.VEP_PRES)} and ${pc(M.VEP_MID)}`;
      }
      case 'link': return `${M.LINKS.join(' · ')}\nup: demands and votes   down: information`;
      case 'realign': { const a = M.realAt(M.clk(s, 'realign')), e = M.ERAS[a.e], sd = M.SIDES[a.e]; return `${e.yr}: ${e.sys} party system\n${e.a} ${sd.filter(v => v === 0).length}   ${e.b} ${sd.filter(v => v === 1).length}   independent ${sd.filter(v => v === 2).length}`; }
      case 'smd': return `votes: ${M.SMD.parties.map((p, j) => `${p} ${(100 * M.SMD_SHARE[j]).toFixed(0)}%`).join('   ')}\nseats by district ${M.SMD_SEATS.join('–')}   in proportion ${M.PR_SEATS.join('–')}`;
      case 'groups': return page.lit === 'network' ? `issue network: ${M.NET.length} kinds of players\nopen, shifting, often divided` : 'iron triangle\ncommittee · agency · interest group';
      case 'house': { const e = M.INC[Math.min(Math.floor(M.incK(M.clk(s, 'house'))), M.INC.length - 1)]; return `${e.y}: ${pc(e.v)} re-elected\naverage ${pc(M.INC_AVG)}`; }
      case 'money': return `to a candidate ≤ $${M.LIM.toCand.toLocaleString('en-US')} per election\nto a super PAC: no limit`;
      case 'media': return page.lit === 'gate' ? `${M.MEDIA.events} events → ${M.MEDIA.through} stories\nagenda setting` : 'many sources, chosen audiences\necho chambers';
    }
    return '';
  },
});
