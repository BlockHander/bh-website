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
      case 'ec': { const t = M.ecTally(M.clk(s, 'ec')); return `electores: R ${t.R}   D ${t.D}   de ${M.EV_TOTAL}
${M.EV_WIN} para ganar${t.R >= M.EV_WIN ? "   mayoría alcanzada" : ''}`; }
      case 'steps': { const k = Math.min(Math.floor(M.stepAt(M.clk(s, 'steps'))), M.STEPS.length - 1), p = M.STEPS[k]; return `${p.yr}   ${p.k}\n${p.who}`; }
      case 'models': { const m = M.MODELS[M.modAt(M.clk(s, 'models')).k]; return `voto ${m.k}
“${m.how}”`; }
      case 'turnout': {
        if (page.lit === 'agebars') return `votaron en 2024: 18–24 ${pc(M.AGE[0][1])}   65–74 ${pc(M.AGE[5][1])}
todos los ciudadanos ${pc(M.CPS_ALL)}`;
        const e = M.VEP[Math.min(Math.floor(M.turnK(M.clk(s, 'turnout'))), M.VEP.length - 1)];
        return `${e.y} ${e.pres ? 'presidential' : 'midterm'}: ${pc(e.v)}
promedios ${pc(M.VEP_PRES)} y ${pc(M.VEP_MID)}`;
      }
      case 'link': return `${M.LINKS.join(' · ')}
arriba: demandas y votos   abajo: información`;
      case 'realign': { const a = M.realAt(M.clk(s, 'realign')), e = M.ERAS[a.e], sd = M.SIDES[a.e]; return `${e.yr}: sistema de ${e.sys} partidos
${e.a} ${sd.filter(v => v === 0).length}   ${e.b} ${sd.filter(v => v === 1).length}   independiente ${sd.filter(v => v === 2).length}`; }
      case 'smd': return `votos: ${M.SMD.parties.map((p, j) => `${p} ${(100 * M.SMD_SHARE[j]).toFixed(0)}%`).join('   ')}
escaños por distrito ${M.SMD_SEATS.join('–')}   en proporción ${M.PR_SEATS.join('–')}`;
      case 'groups': return page.lit === 'network' ? `red de temas: ${M.NET.length} tipos de actores
abierta, cambiante, a menudo dividida` : "triángulo de hierro\ncomité · agencia · grupo de interés";
      case 'house': { const e = M.INC[Math.min(Math.floor(M.incK(M.clk(s, 'house'))), M.INC.length - 1)]; return `${e.y}: ${pc(e.v)} reelectos
promedio ${pc(M.INC_AVG)}`; }
      case 'money': return `a un candidato ≤ $${M.LIM.toCand.toLocaleString('en-US')} por elección
a un super PAC: sin límite`;
      case 'media': return page.lit === 'gate' ? `${M.MEDIA.events} sucesos → ${M.MEDIA.through} noticias
establecimiento de la agenda` : "muchas fuentes, audiencias elegidas\ncámaras de eco";
    }
    return '';
  },
});
