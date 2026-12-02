// Chapter 6: gene expression and regulation, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const G = M.GENE, C = M.codons(G.mrna);
startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 4.6 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'dna': return `${M.HELIX.turn} bp प्रति घुमाव   ${M.HELIX.rise} nm प्रति bp
${Math.round(M.mod(M.helixTurn(c) * 180 / Math.PI, 360))}° घुमाया गया`;
      case 'fork': { const o = M.okazaki(Math.floor(c / M.FORK.T), c); return `अग्रगामी शृंखला: सतत
नवीनतम ओकाज़ाकी खंड ${Math.round(100 * (o.right - o.left) / M.FORK.frag)}% बना`; }
      case 'tx': { const t = M.txState(c), k = Math.round(t.u * G.mrna.length); return `RNA बना ${G.mrna.length} में से ${k} nt
पूर्व-mRNA ${M.PRE_NT} nt → mRNA ${M.EXON_NT} nt + कैप + पूँछ`; }
      case 'tl': { const S = M.tlState(c), a = S.stage === 'init' ? "AUG (P स्थल)" : `${C[S.p + 1]} → ${M.CODE[C[S.p + 1]]}`; return `A स्थल: ${a}
पॉलीपेप्टाइड: ${G.protein.slice(0, S.chain).join('-')}`; }
      case 'lac': { const L = M.lacState(c); return `लैक्टोज़ ${L.lact > 0.5 ? 'present' : 'absent'}   दमनकारी ${L.off > 0.5 ? 'off' : 'on'} संचालक
lacZYA ${L.txOn ? 'transcribed' : 'off'}`; }
      case 'spec': { const S = M.specState(c); return `हिस्टोन ${S.open > 0.5 ? 'acetylated' : "ऐसिटिलित नहीं"}   सक्रियकर्ता ${S.loop > 0.5 ? 'bound' : 'absent'}
अनुलेखन ${S.tx && S.loop > 0.9 ? 'on' : 'off'}`; }
      case 'mut': { const { m } = M.mutState(c); return `${m.name}\n${m.protein.join('-')}`; }
      case 'bio': { const n = Math.min(Math.floor(M.pcrCycle(c)), M.PCR.cycles); return `जेल चला ${Math.round(100 * M.gelU(c))}%
PCR: ${n} चक्र, ${M.copies(n)} प्रतियाँ`; }
      default: return '';
    }
  },
});
