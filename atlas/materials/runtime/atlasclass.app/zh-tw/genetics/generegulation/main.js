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
      case 'lac': { const S = M.lacState(c); return `乳糖 ${S.lactose > 0.5 ? 'present' : 'absent'}   抑制蛋白 ${S.off > 0.5 ? 'off' : 'on'} 操縱子
lacZYA ${S.tx ? 'transcribed' : 'off'}`; }
      case 'mero': { const i = M.induced(c); return `I⁺ Oᶜ Z⁻ / F′ I⁺ O⁺ Z⁺   誘導物 ${i ? '+' : '−'}
β-半乳糖苷酶 ${M.betaGal(M.parse(M.FIG_MERO), i) ? 'made' : 'none'}`; }
      case 'cap': return "有乳糖、沒有葡萄糖:高\n有葡萄糖:低或關閉";
      case 'trp': { const S = M.trpState(c); return `tryptophan ${S.mode === 'high' ? 'plenty' : 'scarce'}\n${S.h34 > 0.5 ? "3:4 終止子:停止" : S.h23 > 0.5 ? "2:3:繼續" : "前導序列正在合成"}`; }
      case 'enh': { const S = M.enhState(c); return `活化蛋白 ${S.bind > 0.5 ? 'bound' : 'absent'}   DNA ${S.loop > 0.5 ? 'looped' : 'straight'}
轉錄 ${S.tx ? 'on' : 'off'}`; }
      case 'xi': return `橘色占毛色的 ${Math.round(M.ORANGE_SHARE * 100)}%
XX 中的巴爾小體:${M.BARR(2)}`;
    }
    return '';
  },
});
