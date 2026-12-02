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
      case 'ec': { const t = M.ecTally(M.clk(s, 'ec')); return `delegados: R ${t.R}   D ${t.D}   de ${M.EV_TOTAL}
${M.EV_WIN} para vencer${t.R >= M.EV_WIN ? "   maioria alcançada" : ''}`; }
      case 'steps': { const k = Math.min(Math.floor(M.stepAt(M.clk(s, 'steps'))), M.STEPS.length - 1), p = M.STEPS[k]; return `${p.yr}   ${p.k}\n${p.who}`; }
      case 'models': { const m = M.MODELS[M.modAt(M.clk(s, 'models')).k]; return `voto ${m.k}
“${m.how}”`; }
      case 'turnout': {
        if (page.lit === 'agebars') return `votaram em 2024: 18–24 ${pc(M.AGE[0][1])}   65–74 ${pc(M.AGE[5][1])}
todos os cidadãos ${pc(M.CPS_ALL)}`;
        const e = M.VEP[Math.min(Math.floor(M.turnK(M.clk(s, 'turnout'))), M.VEP.length - 1)];
        return `${e.y} ${e.pres ? 'presidential' : 'midterm'}: ${pc(e.v)}
médias ${pc(M.VEP_PRES)} e ${pc(M.VEP_MID)}`;
      }
      case 'link': return `${M.LINKS.join(' · ')}
para cima: demandas e votos   para baixo: informação`;
      case 'realign': { const a = M.realAt(M.clk(s, 'realign')), e = M.ERAS[a.e], sd = M.SIDES[a.e]; return `${e.yr}: sistema de ${e.sys} partidos
${e.a} ${sd.filter(v => v === 0).length}   ${e.b} ${sd.filter(v => v === 1).length}   independente ${sd.filter(v => v === 2).length}`; }
      case 'smd': return `votos: ${M.SMD.parties.map((p, j) => `${p} ${(100 * M.SMD_SHARE[j]).toFixed(0)}%`).join('   ')}
cadeiras por distrito ${M.SMD_SEATS.join('–')}   proporcional ${M.PR_SEATS.join('–')}`;
      case 'groups': return page.lit === 'network' ? `rede de questões: ${M.NET.length} tipos de atores
aberta, mutável, muitas vezes dividida` : "triângulo de ferro\ncomissão · agência · grupo de interesse";
      case 'house': { const e = M.INC[Math.min(Math.floor(M.incK(M.clk(s, 'house'))), M.INC.length - 1)]; return `${e.y}: ${pc(e.v)} reeleitos
média ${pc(M.INC_AVG)}`; }
      case 'money': return `para um candidato ≤ $${M.LIM.toCand.toLocaleString('en-US')} por eleição
para um super PAC: sem limite`;
      case 'media': return page.lit === 'gate' ? `${M.MEDIA.events} eventos → ${M.MEDIA.through} reportagens
definição da agenda` : "muitas fontes, públicos escolhidos\ncâmaras de eco";
    }
    return '';
  },
});
