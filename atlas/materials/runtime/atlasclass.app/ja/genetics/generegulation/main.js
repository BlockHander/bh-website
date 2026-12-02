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
      case 'lac': { const S = M.lacState(c); return `ラクトース ${S.lactose > 0.5 ? 'present' : 'absent'}   リプレッサー ${S.off > 0.5 ? 'off' : 'on'} オペレーター
lacZYA ${S.tx ? 'transcribed' : 'off'}`; }
      case 'mero': { const i = M.induced(c); return `I⁺ Oᶜ Z⁻ / F′ I⁺ O⁺ Z⁺   誘導物質 ${i ? '+' : '−'}
β-ガラクトシダーゼ ${M.betaGal(M.parse(M.FIG_MERO), i) ? 'made' : 'none'}`; }
      case 'cap': return "ラクトースあり・グルコースなし：高い\nグルコースあり：低い、またはオフ";
      case 'trp': { const S = M.trpState(c); return `tryptophan ${S.mode === 'high' ? 'plenty' : 'scarce'}\n${S.h34 > 0.5 ? "3:4 ターミネーター：停止" : S.h23 > 0.5 ? "2:3：継続" : "リーダーを合成中"}`; }
      case 'enh': { const S = M.enhState(c); return `活性化因子 ${S.bind > 0.5 ? 'bound' : 'absent'}   DNA ${S.loop > 0.5 ? 'looped' : 'straight'}
転写 ${S.tx ? 'on' : 'off'}`; }
      case 'xi': return `オレンジ色が毛色の ${Math.round(M.ORANGE_SHARE * 100)}%
XXでのバー小体：${M.BARR(2)}`;
    }
    return '';
  },
});
