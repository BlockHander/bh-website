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
        return `${locked ? 'encrypted' : p.reveal >= 0.5 ? 'decrypted' : 'plaintext'}: ${locked ? M.MSG.cipher : M.MSG.plain}\n${page.look.sym ? "uma chave compartilhada, ou um par de chaves" : page.look.ca ? "chave pública certificada por uma autoridade" : "trancar: chave pública   destrancar: chave privada"}`; }
      case 'fx': { const u = M.U(s, 'fx'), shown = M.EFFECTS.filter(e => M.fxAt(u, e.ring) > 0.5);
        return `efeitos alcançaram ${shown.length} de ${M.EFFECTS.length}
benéficos ${shown.filter(e => e.kind === 'good').length}   prejudiciais ${shown.filter(e => e.kind === 'bad').length}   ambos ${shown.filter(e => e.kind === 'both').length}`; }
      case 'spread': return `usuários ${M.sharedAt(M.U(s, 'spread'))} de ${M.USERS}
cada um compartilha com ${M.SHARE.fan}`;
      case 'divide': { const d = M.divideAt(M.U(s, 'divide')); return M.PLACES.map((p, i) => `${p.name} ${i === 2 ? d.valleyOn : p.on}/${p.homes}`).join('   ') + "\ncasas conectadas"; }
      case 'bias': return `dados de treino: ${M.TRAIN.a} A, ${M.TRAIN.b} B
acertos: A ${M.TEST.a}/${M.TEST.n}   B ${M.TEST.b}/${M.TEST.n}`;
      case 'crowd': return `relatos ${M.crowdCount(M.U(s, 'crowd'))} de ${M.CROWD_TOTAL}
${M.CROWD.devices} voluntários × ${M.CROWD.each}`;
      case 'ip': return `cópias ${M.COPIES}   citadas ${M.stripAt(M.U(s, 'ip')) > 0.5 ? M.COPIES - 1 : M.COPIES}
${M.stripAt(M.U(s, 'ip')) > 0.5 ? `cópia ${M.PLAGIARIZED + 1}: plagiada` : "todas citadas"}`;
      case 'lic': return `usada como base ${M.licAt(M.U(s, 'lic')).build} vezes
compartilhar · modificar · ler livremente`;
      case 'mon': { const t = Math.min(M.MON.shown, Math.floor(M.U(s, 'mon') * M.RUN.mon / M.MON.every)); return `leituras ${t}
${M.PER_HOUR.toLocaleString('en-US')} por hora`; }
      case 'pii': { const c = M.clueCount(M.U(s, 'pii')); return `dados ${c} de ${M.CLUES.length}
pessoas que correspondem ${M.LEFT[c]} de ${M.TOWN}`; }
      case 'auth': { const a = M.authAt(M.U(s, 'auth')); return a.ownOn ? `titular: ${Math.min(M.LAYERS.length, Math.floor(a.own))} de ${M.LAYERS.length} camadas superadas` : `invasor: ${a.att >= 1 ? 1 : 0} de ${M.LAYERS.length} camadas superadas
só a senha roubada`; }
      case 'mal': { const n = M.infectedAt(M.U(s, 'mal')).filter(Boolean).length; return `programas infectados ${n} de ${M.PROGS.length}`; }
      case 'net': return `ponto de acesso “${M.NET.name}”: falso
pacotes lidos e alterados`;
    }
    return '';
  },
});
export const PRACTICE = {};
