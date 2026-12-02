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
        return m ? `anulación: Cámara ${h.yea} de ${M.OVR.house} necesarios   Senado ${t.yea} de ${M.OVR.senate} necesarios
${t.done && t.yea < M.OVR.senate ? "el veto se mantiene" : "se está pasando lista"}`
          : `Cámara ${h.yea}–${h.nay} (mayoría ${M.majority(M.HOUSE.seats)})   Senado ${t.yea}–${t.nay}
El cierre del debate en el Senado requiere ${M.SENATE.cloture}${t.done ? `: ${t.yea >= M.SENATE.cloture ? 'invoked' : 'fails'}` : ''}`;
      }
      case 'bill': return `118.º Congreso: ${M.BILLS.map(b => b.n.toLocaleString('en-US')).join(' → ')}
se convirtió en ley: ${pc(M.lawShare)} de los proyectos presentados`;
      case 'budget': return `gasto del año fiscal 2024: $${M.OUTLAYS.total} billones
obligatorio ${pc(M.share('mandatory'))} · discrecional ${pc(M.share('discretionary'))} · intereses ${pc(M.share('interest'))}`;
      case 'dist': {
        const set = page.look.legal ? 1 : 0, a = M.distAt(u(s, 'dist'), set), p = a.v < 0.5 ? a.p : a.q, D = M.DISTRICTS[p];
        return set ? `${M.PLANS[p].name}
votantes por escaño ${D.map(g => g.size).join(', ')}` : `${M.PLANS[p].name}
rojo ${M.seatsRed(p)} escaños, azul ${5 - M.seatsRed(p)}, con 40% de los votos para el rojo`;
      }
      case 'desk': { const d = M.deskAt(u(s, 'desk')); return `${M.CASES[d.k].name}
${M.DESK.days} días para actuar, sin contar los domingos`; }
      case 'routes': return `tratado: ${M.TREATY} de 100 senadores deben dar su consentimiento
acuerdo ejecutivo, orden ejecutiva: sin votación`;
      case 'pulpit': return "ir al público: el presidente al pueblo\nel pueblo al Congreso";
      case 'review': { const r = M.reviewAt(u(s, 'review')), L = M.LAWS[r.k]; return `${L.name}: ${L.fits ? "dentro de la Constitución" : "fuera de ella: nula"}
Marbury v. Madison, 1803`; }
      case 'courts': return `${M.COURTS.district} tribunales de distrito → ${M.COURTS.appeals} tribunales de apelaciones → 1 Corte Suprema
${M.COURTS.cert} de ${M.COURTS.justices} jueces aceptan revisar; decide la mayoría`;
      case 'tri': return "comité · agencia · grupo de interés\ncada uno aporta lo que necesitan los otros";
      case 'rules': return "ley → borrador → propuesta de regla → comentarios → regla final → tribunal\nLoper Bright (2024): los tribunales deciden el significado de la ley";
      case 'checks': return "Congreso · presidente · tribunales · burocracia\ncada flecha es un control";
    }
    return '';
  },
});
