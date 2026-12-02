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
      case 'lac': { const S = M.lacState(c); return `lactosa ${S.lactose > 0.5 ? 'present' : 'absent'}   represor ${S.off > 0.5 ? 'off' : 'on'} el operador
lacZYA ${S.tx ? 'transcribed' : 'off'}`; }
      case 'mero': { const i = M.induced(c); return `I⁺ Oᶜ Z⁻ / F′ I⁺ O⁺ Z⁺   inductor ${i ? '+' : '−'}
β-galactosidasa ${M.betaGal(M.parse(M.FIG_MERO), i) ? 'made' : 'none'}`; }
      case 'cap': return "lactosa y sin glucosa: alto\nhay glucosa: bajo o apagado";
      case 'trp': { const S = M.trpState(c); return `tryptophan ${S.mode === 'high' ? 'plenty' : 'scarce'}\n${S.h34 > 0.5 ? "terminador 3:4: paro" : S.h23 > 0.5 ? "2:3: continúa" : "el líder se está fabricando"}`; }
      case 'enh': { const S = M.enhState(c); return `activador ${S.bind > 0.5 ? 'bound' : 'absent'}   ADN ${S.loop > 0.5 ? 'looped' : 'straight'}
transcripción ${S.tx ? 'on' : 'off'}`; }
      case 'xi': return `naranja ${Math.round(M.ORANGE_SHARE * 100)}% del pelaje
corpúsculos de Barr en XX: ${M.BARR(2)}`;
    }
    return '';
  },
});
