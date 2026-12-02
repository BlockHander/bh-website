// Chapter 5: impact of computing, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 5, PAGES, PLATES, equations: false, clock0: 8.2,
  lookKeys: ['sym', 'ca'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'pk': { const p = M.pkAt(M.U(s, 'pk')), locked = p.shut > 0.5 && p.reveal < 0.5;
        return `${locked ? 'encrypted' : p.reveal >= 0.5 ? 'decrypted' : 'plaintext'}: ${locked ? M.MSG.cipher : M.MSG.plain}\n${page.look.sym ? "una llave compartida, o un par de llaves" : page.look.ca ? "llave pública certificada por una autoridad" : "candado: llave pública   apertura: llave privada"}`; }
      case 'fx': { const u = M.U(s, 'fx'), shown = M.EFFECTS.filter(e => M.fxAt(u, e.ring) > 0.5);
        return `efectos que alcanzaron ${shown.length} de ${M.EFFECTS.length}
beneficiosos ${shown.filter(e => e.kind === 'good').length}   dañinos ${shown.filter(e => e.kind === 'bad').length}   ambos ${shown.filter(e => e.kind === 'both').length}`; }
      case 'spread': return `usuarios ${M.sharedAt(M.U(s, 'spread'))} de ${M.USERS}
cada uno comparte con ${M.SHARE.fan}`;
      case 'divide': { const d = M.divideAt(M.U(s, 'divide')); return M.PLACES.map((p, i) => `${p.name} ${i === 2 ? d.valleyOn : p.on}/${p.homes}`).join('   ') + "\ncasas en línea"; }
      case 'bias': return `datos de entrenamiento: ${M.TRAIN.a} A, ${M.TRAIN.b} B
aciertos: A ${M.TEST.a}/${M.TEST.n}   B ${M.TEST.b}/${M.TEST.n}`;
      case 'crowd': return `reportes ${M.crowdCount(M.U(s, 'crowd'))} de ${M.CROWD_TOTAL}
${M.CROWD.devices} voluntarios × ${M.CROWD.each}`;
      case 'ip': return `copias ${M.COPIES}   citadas ${M.stripAt(M.U(s, 'ip')) > 0.5 ? M.COPIES - 1 : M.COPIES}
${M.stripAt(M.U(s, 'ip')) > 0.5 ? `copia ${M.PLAGIARIZED + 1}: plagiada` : "todas citadas"}`;
      case 'lic': return `sobre lo que se ha construido ${M.licAt(M.U(s, 'lic')).build} veces
compartir · modificar · leer libremente`;
      case 'mon': { const t = Math.min(M.MON.shown, Math.floor(M.U(s, 'mon') * M.RUN.mon / M.MON.every)); return `lecturas ${t}
${M.PER_HOUR.toLocaleString('en-US')} por hora`; }
      case 'pii': { const c = M.clueCount(M.U(s, 'pii')); return `datos ${c} de ${M.CLUES.length}
personas que coinciden ${M.LEFT[c]} de ${M.TOWN}`; }
      case 'auth': { const a = M.authAt(M.U(s, 'auth')); return a.ownOn ? `propietario: ${Math.min(M.LAYERS.length, Math.floor(a.own))} de ${M.LAYERS.length} capas superadas` : `atacante: ${a.att >= 1 ? 1 : 0} de ${M.LAYERS.length} capas superadas
solo la contraseña robada`; }
      case 'mal': { const n = M.infectedAt(M.U(s, 'mal')).filter(Boolean).length; return `programas infectados ${n} de ${M.PROGS.length}`; }
      case 'net': return `punto de acceso “${M.NET.name}”: falso
paquetes leídos y modificados`;
    }
    return '';
  },
});
export const PRACTICE = {};
