// Chapter 5: gene regulation, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still moment: the lac operon induced and transcribing
  state: (clock, reduced) => ({ c: reduced ? 9.2 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'lac': { const S = M.lacState(c); return `laktosa ${S.lactose > 0.5 ? 'present' : 'absent'}   represor ${S.off > 0.5 ? 'off' : 'on'} operator
lacZYA ${S.tx ? 'transcribed' : 'off'}`; }
      case 'mero': { const i = M.induced(c); return `I⁺ Oᶜ Z⁻ / F′ I⁺ O⁺ Z⁺   penginduksi ${i ? '+' : '−'}
β-galaktosidase ${M.betaGal(M.parse(M.FIG_MERO), i) ? 'made' : 'none'}`; }
      case 'cap': return "laktosa dan tanpa glukosa: tinggi\nglukosa ada: rendah atau mati";
      case 'trp': { const S = M.trpState(c); return `tryptophan ${S.mode === 'high' ? 'plenty' : 'scarce'}\n${S.h34 > 0.5 ? "terminator 3:4: berhenti" : S.h23 > 0.5 ? "2:3: berlanjut" : "pemimpin sedang dibuat"}`; }
      case 'enh': { const S = M.enhState(c); return `aktivator ${S.bind > 0.5 ? 'bound' : 'absent'}   DNA ${S.loop > 0.5 ? 'looped' : 'straight'}
transkripsi ${S.tx ? 'on' : 'off'}`; }
      case 'xi': return `oranye ${Math.round(M.ORANGE_SHARE * 100)}% dari bulu
badan Barr pada XX: ${M.BARR(2)}`;
    }
    return '';
  },
});
