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
      case 'lac': { const S = M.lacState(c); return `lactose ${S.lactose > 0.5 ? 'present' : 'absent'}   repressor ${S.off > 0.5 ? 'off' : 'on'} o operador
lacZYA ${S.tx ? 'transcribed' : 'off'}`; }
      case 'mero': { const i = M.induced(c); return `I⁺ Oᶜ Z⁻ / F′ I⁺ O⁺ Z⁺   indutor ${i ? '+' : '−'}
β-galactosidase ${M.betaGal(M.parse(M.FIG_MERO), i) ? 'made' : 'none'}`; }
      case 'cap': return "lactose e sem glicose: alto\nglicose presente: baixo ou desligado";
      case 'trp': { const S = M.trpState(c); return `tryptophan ${S.mode === 'high' ? 'plenty' : 'scarce'}\n${S.h34 > 0.5 ? "terminador 3:4: parada" : S.h23 > 0.5 ? "2:3: continua" : "líder sendo produzido"}`; }
      case 'enh': { const S = M.enhState(c); return `ativador ${S.bind > 0.5 ? 'bound' : 'absent'}   DNA ${S.loop > 0.5 ? 'looped' : 'straight'}
transcrição ${S.tx ? 'on' : 'off'}`; }
      case 'xi': return `laranja ${Math.round(M.ORANGE_SHARE * 100)}% da pelagem
corpúsculos de Barr em XX: ${M.BARR(2)}`;
    }
    return '';
  },
});
