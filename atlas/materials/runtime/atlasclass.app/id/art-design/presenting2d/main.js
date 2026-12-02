// Chapter 7: selected works and presenting, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${Math.round(100 * x)}%`;

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: ['rel', 'ctx'], clock0: 1.2,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'wall': { const k = M.cycle(s, 'wall', M.SW.works).k; return `karya ${k + 1} dari ${M.SW.works}${(page.look.rel || 0) > 0.5 ? (k < 3 ? ": berhubungan (lingkaran merah)" : ": tak berhubungan") : ''}
Selected Works: ${M.SW.weight}% dari skor`; }
      case 'synth': return `${M.STAGES[M.synthStage(M.U(s, 'synth'))]}
bahan · proses · gagasan`;
      case 'rubric': { const c = M.caseAt(s); return `tulisan: ${M.WRITTEN_SHORT[c.written]}
bukti pada ${c.level} → skor ${c.score}${c.capped ? ' (capped)' : ''}`; }
      case 'fields': { const p = M.fieldsAt(M.U(s, 'fields')), e = p.strong ? M.STRONG : M.WEAK; return `${p.strong ? 'strong' : 'weak'} isian (hipotetis)
${M.SW_FIELDS.slice(0, 3).map(f => `${f.key} ${M.LEN(e[f.key])}/${f.max}`).join(' · ')}`; }
      case 'source': return `kutip, dan transformasikan
sitasi gambar: hingga ${M.limit('citation')} karakter`;
      case 'critique': return (page.look.ctx || 0) > 0.5 ? `konteks: ${M.CONTEXT.join(', ')}
sebuah karya dibuat, dan dilihat` : `${M.STEPS[M.cycle(s, 'critique', M.STEPS.length).k].name}
deskripsikan → analisis → tafsirkan → evaluasi`;
      case 'photo': { const p = M.photoU(M.U(s, 'photo')); return `${M.photoStep(M.U(s, 'photo'))}\n${p.two > 0.5 ? `dua lampu: tepi ${pc(M.TWO_LAMP)} dari tengah` : `satu lampu: tepi jauh ${pc(M.ONE_LAMP)} dari tepi dekat`}`; }
      case 'score': return `Selected Works ${M.SW.weight}% · Sustained Investigation ${M.SI.weight}%
2025: ${M.PASS}% mendapat skor 3 atau lebih tinggi`;
      case 'choose': return `terpilih: karya ${M.CHOSEN.map(i => i + 1).join(', ')}
keterampilan + sintesis, gagasan terlihat`;
    }
    return '';
  },
});
