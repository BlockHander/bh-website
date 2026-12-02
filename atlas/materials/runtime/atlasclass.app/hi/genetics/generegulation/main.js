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
      case 'lac': { const S = M.lacState(c); return `लैक्टोज़ ${S.lactose > 0.5 ? 'present' : 'absent'}   दमनकारी ${S.off > 0.5 ? 'off' : 'on'} संचालक
lacZYA ${S.tx ? 'transcribed' : 'off'}`; }
      case 'mero': { const i = M.induced(c); return `I⁺ Oᶜ Z⁻ / F′ I⁺ O⁺ Z⁺   प्रेरक ${i ? '+' : '−'}
β-गैलेक्टोसाइडेज़ ${M.betaGal(M.parse(M.FIG_MERO), i) ? 'made' : 'none'}`; }
      case 'cap': return "लैक्टोज़ और ग्लूकोज़ नहीं: उच्च\nग्लूकोज़ उपस्थित: निम्न या बंद";
      case 'trp': { const S = M.trpState(c); return `tryptophan ${S.mode === 'high' ? 'plenty' : 'scarce'}\n${S.h34 > 0.5 ? "3:4 समापक: रुकता है" : S.h23 > 0.5 ? "2:3: जारी रहता है" : "नेतृत्वक बन रहा है"}`; }
      case 'enh': { const S = M.enhState(c); return `सक्रियक ${S.bind > 0.5 ? 'bound' : 'absent'}   DNA ${S.loop > 0.5 ? 'looped' : 'straight'}
अनुलेखन ${S.tx ? 'on' : 'off'}`; }
      case 'xi': return `आवरण का ${Math.round(M.ORANGE_SHARE * 100)}% नारंगी
XX में बार काय: ${M.BARR(2)}`;
    }
    return '';
  },
});
