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
      case 'lac': { const S = M.lacState(c); return `lactose ${S.lactose > 0.5 ? 'present' : 'absent'}   chất ức chế ${S.off > 0.5 ? 'off' : 'on'} operator
lacZYA ${S.tx ? 'transcribed' : 'off'}`; }
      case 'mero': { const i = M.induced(c); return `I⁺ Oᶜ Z⁻ / F′ I⁺ O⁺ Z⁺   chất cảm ứng ${i ? '+' : '−'}
β-galactosidase ${M.betaGal(M.parse(M.FIG_MERO), i) ? 'made' : 'none'}`; }
      case 'cap': return "có lactose và không có glucose: cao\ncó glucose: thấp hoặc tắt";
      case 'trp': { const S = M.trpState(c); return `tryptophan ${S.mode === 'high' ? 'plenty' : 'scarce'}\n${S.h34 > 0.5 ? "kết thúc 3:4: dừng" : S.h23 > 0.5 ? "2:3: tiếp tục" : "RNA dẫn đầu đang được tạo ra"}`; }
      case 'enh': { const S = M.enhState(c); return `chất hoạt hóa ${S.bind > 0.5 ? 'bound' : 'absent'}   DNA ${S.loop > 0.5 ? 'looped' : 'straight'}
phiên mã ${S.tx ? 'on' : 'off'}`; }
      case 'xi': return `màu cam chiếm ${Math.round(M.ORANGE_SHARE * 100)}% bộ lông
thể Barr ở XX: ${M.BARR(2)}`;
    }
    return '';
  },
});
