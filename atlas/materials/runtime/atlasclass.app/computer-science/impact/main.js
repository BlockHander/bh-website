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
        return `${locked ? 'encrypted' : p.reveal >= 0.5 ? 'decrypted' : 'plaintext'}: ${locked ? M.MSG.cipher : M.MSG.plain}\n${page.look.sym ? 'one shared key, or a key pair' : page.look.ca ? 'public key certified by an authority' : 'lock: public key   unlock: private key'}`; }
      case 'fx': { const u = M.U(s, 'fx'), shown = M.EFFECTS.filter(e => M.fxAt(u, e.ring) > 0.5);
        return `effects reached ${shown.length} of ${M.EFFECTS.length}\nbeneficial ${shown.filter(e => e.kind === 'good').length}   harmful ${shown.filter(e => e.kind === 'bad').length}   both ${shown.filter(e => e.kind === 'both').length}`; }
      case 'spread': return `users ${M.sharedAt(M.U(s, 'spread'))} of ${M.USERS}\neach shares with ${M.SHARE.fan}`;
      case 'divide': { const d = M.divideAt(M.U(s, 'divide')); return M.PLACES.map((p, i) => `${p.name} ${i === 2 ? d.valleyOn : p.on}/${p.homes}`).join('   ') + '\nhomes online'; }
      case 'bias': return `training data: ${M.TRAIN.a} A, ${M.TRAIN.b} B\nright: A ${M.TEST.a}/${M.TEST.n}   B ${M.TEST.b}/${M.TEST.n}`;
      case 'crowd': return `reports ${M.crowdCount(M.U(s, 'crowd'))} of ${M.CROWD_TOTAL}\n${M.CROWD.devices} volunteers × ${M.CROWD.each}`;
      case 'ip': return `copies ${M.COPIES}   cited ${M.stripAt(M.U(s, 'ip')) > 0.5 ? M.COPIES - 1 : M.COPIES}\n${M.stripAt(M.U(s, 'ip')) > 0.5 ? `copy ${M.PLAGIARIZED + 1}: plagiarized` : 'all cited'}`;
      case 'lic': return `built upon ${M.licAt(M.U(s, 'lic')).build} times\nshare · modify · read freely`;
      case 'mon': { const t = Math.min(M.MON.shown, Math.floor(M.U(s, 'mon') * M.RUN.mon / M.MON.every)); return `readings ${t}\n${M.PER_HOUR.toLocaleString('en-US')} an hour`; }
      case 'pii': { const c = M.clueCount(M.U(s, 'pii')); return `pieces of data ${c} of ${M.CLUES.length}\npeople matching ${M.LEFT[c]} of ${M.TOWN}`; }
      case 'auth': { const a = M.authAt(M.U(s, 'auth')); return a.ownOn ? `owner: ${Math.min(M.LAYERS.length, Math.floor(a.own))} of ${M.LAYERS.length} layers passed` : `attacker: ${a.att >= 1 ? 1 : 0} of ${M.LAYERS.length} layers passed\nstolen password only`; }
      case 'mal': { const n = M.infectedAt(M.U(s, 'mal')).filter(Boolean).length; return `programs infected ${n} of ${M.PROGS.length}`; }
      case 'net': return `access point “${M.NET.name}”: rogue\npackets read and changed`;
    }
    return '';
  },
});
export const PRACTICE = {};
