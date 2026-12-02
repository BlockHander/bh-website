// Chapter 2: securing spaces, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);
const k$ = v => `$${(v / 1000).toFixed(0)}k`;

startBook({
  no: 2, PAGES, PLATES, equations: false, clock0: 7.0,
  lookKeys: ['risk', 'detect', 'quant'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'plan': { const c = t(s, 'plan'); return `t ${c.toFixed(1)} s
${M.planPhase(c)}`; }
      case 'planrisk': return M.PRISK.map(([lvl, room]) => `${room}: ${lvl}`).join('\n');
      case 'plandetect': { const c = t(s, 'plandetect'), p = M.kf(M.ADV, c), cams = M.CAMS.filter(k => M.inCam(k, p)).map(k => k[0]); return `${c >= M.T_MOTION && c < M.PLAN_FADE[1] ? "गति अलार्म: सर्वर रूम" : "गति सेंसर शांत"}\n${cams.length ? `कैमरे पर: ${cams.join(', ')}` : "किसी कैमरे पर नहीं"}`; }
      case 'pressure': { const p = M.pressureAt(t(s, 'pressure')); return `चाल ${M.CUES.length} में से ${p.k + 1}
${M.PRESSURE[p.line][0]}`; }
      case 'foes': { const f = M.FOES[M.foesAt(t(s, 'foes')).k]; return `${f[0]}\nmotive: ${f[1]}`; }
      case 'phases': { const p = M.phasesAt(t(s, 'phases')); return `चरण ${M.PHASES.length} में से ${p.k + 1}
${M.PHASES[p.k][0]}`; }
      case 'triple': { const r = M.tripleAt(t(s, 'triple')); return `${r.open ? "दरवाज़ा: ताला नहीं" : "दरवाज़ा: ताला बंद"}\n${r.hit ? "संपत्ति से समझौता हुआ" : r.open ? "ख़तरा रास्ते में" : "यहाँ अंदर आने का रास्ता नहीं"}`; }
      case 'matrix': { if ((page.look.quant || 0) > 0.5) return `सबसे बड़ा: प्रति वर्ष ${k$(M.RISKS_BY_LOSS[0].loss)}
सबसे छोटा: प्रति वर्ष ${k$(M.RISKS_BY_LOSS[M.RISKS.length - 1].loss)}`; const r = M.RISKS[M.matrixAt(t(s, 'matrix')).lit]; return `जोखिम ${r.n}: ${M.LIKE[r.l]}, ${M.SEV[r.s]} गंभीरता
रेटिंग: ${r.rate}`; }
      case 'respond': { const r = M.respondAt(t(s, 'respond')); return `${M.RESPONSES[r.station]}
बचा जोखिम प्रति वर्ष ${k$(Math.round(r.left / 1000) * 1000)}`; }
      case 'cia': { const c = M.CIA[M.ciaAt(t(s, 'cia')).k]; return `${c[0]}
इसके बिना: ${c[2]}`; }
      case 'grid': { const c = M.CONTROLS[M.gridAt(t(s, 'grid')).k]; return `${c[2]}\n${M.TYPES[c[0]]}, ${M.FUNCS[c[1]]}`; }
      case 'rings': { const r = M.ringsAt(t(s, 'rings')); return `पार की गई परतें ${M.LAYERS.length} में से ${Math.min(r.crossed, M.STOP)}
${r.halted ? `${M.LAYERS[M.STOP]} परत पर रोका गया` : "भीतर की ओर बढ़ता"}`; }
      case 'door': { const d = M.doorAt(t(s, 'door')); return `${d.piggy ? 'piggybacking' : 'tailgating'}\ndoor ${d.door > 0.05 ? 'open' : 'shut'}`; }
      case 'snoop': return M.SNOOP[M.snoopAt(t(s, 'snoop')).k][0];
      case 'ports': return `threat: ${M.PORTS[M.portsAt(t(s, 'ports')).k][0]}`;
      case 'desk': { const d = M.deskAt(t(s, 'desk')); return `नीति के नियम पूरे: ${M.POLICY.length} में से ${d.fix.filter(x => x > 0.5).length}`; }
      case 'site': { const v = M.vestAt(t(s, 'site')); return `${v.two ? "वेस्टिब्यूल के भीतर दो लोग" : "वेस्टिब्यूल: एक बार में एक"}
भीतरी दरवाज़ा ${v.inn > 0.05 ? 'open' : 'locked'}`; }
      case 'doorlog': { const d = M.doorlogAt(t(s, 'doorlog')); return `खुलना ${M.DOORLOG.length} में से ${d.n}
${M.OPEN_LIMIT} s में: ${M.FLAGGED.filter(i => i < d.n).length}`; }
    }
    return '';
  },
});
