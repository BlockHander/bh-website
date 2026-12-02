// Chapter 4: the nervous system and senses, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [], clock0: 1.2,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'divisions': return `SNC: encéfalo y médula espinal
SNP: ${M.NERVES.cranial} pares de nervios craneales y ${M.NERVES.spinal} pares de nervios raquídeos`;
      case 'neuron': { const p = M.PARTS[M.cycle(s, 'neuron', M.PARTS.length).k]; return `${p.name}\n${p.does}`; }
      case 'ap': { const t = M.tAt(M.U(s, 'ap')), v = M.vAt(Math.min(Math.max(t, 0), M.T.span)); return `${v < 0 ? '−' : '+'}${Math.abs(Math.round(v))} mV\n${M.phaseAt(t)}`; }
      case 'synapse': return `${M.synStep(M.U(s, 'synapse'))}
eléctrica → química → eléctrica`;
      case 'brain': { const r = M.REGIONS[M.cycle(s, 'brain', M.REGIONS.length).k]; return `${r.name}\n${r.does}`; }
      case 'reflex': { const k = M.arcAt(M.U(s, 'reflex')); return `${k + 1}. ${M.ARC[k]}\n${M.ARC_SAY[k]}`; }
      case 'ans': return M.cycle(s, 'ans', 2).k ? "parasimpático: nervio vago, acetilcolina\nel corazón se hace más lento (ritmo ilustrativo)" : "simpático: ganglio de la cadena, norepinefrina\nel corazón se acelera (ritmo ilustrativo)";
      case 'eye': return M.focusAt(M.U(s, 'eye')) > 0.5 ? "objeto cercano\nel músculo ciliar se contrae y el cristalino se redondea: acomodación" : "objeto lejano\nel músculo ciliar se relaja y el cristalino se aplana";
    }
    return '';
  },
});
