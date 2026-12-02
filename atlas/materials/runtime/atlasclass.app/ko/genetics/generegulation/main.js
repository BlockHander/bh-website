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
      case 'lac': { const S = M.lacState(c); return `젖당 ${S.lactose > 0.5 ? 'present' : 'absent'}   억제 단백질 ${S.off > 0.5 ? 'off' : 'on'} 작동자
lacZYA ${S.tx ? 'transcribed' : 'off'}`; }
      case 'mero': { const i = M.induced(c); return `I⁺ Oᶜ Z⁻ / F′ I⁺ O⁺ Z⁺   유도 물질 ${i ? '+' : '−'}
β-갈락토시데이스 ${M.betaGal(M.parse(M.FIG_MERO), i) ? 'made' : 'none'}`; }
      case 'cap': return "젖당이 있고 포도당이 없음: 높음\n포도당이 있음: 낮음 또는 꺼짐";
      case 'trp': { const S = M.trpState(c); return `tryptophan ${S.mode === 'high' ? 'plenty' : 'scarce'}\n${S.h34 > 0.5 ? "3:4 종결자: 멈춤" : S.h23 > 0.5 ? "2:3: 계속" : "선도 RNA가 만들어지는 중"}`; }
      case 'enh': { const S = M.enhState(c); return `활성자 ${S.bind > 0.5 ? 'bound' : 'absent'}   DNA ${S.loop > 0.5 ? 'looped' : 'straight'}
전사 ${S.tx ? 'on' : 'off'}`; }
      case 'xi': return `털의 ${Math.round(M.ORANGE_SHARE * 100)}%가 주황색
XX의 바소체: ${M.BARR(2)}`;
    }
    return '';
  },
});
