// Chapter 3: El siglo XVII, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const upto = (x, n) => Math.min(Math.floor(x), n);

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'map': { const p = M.mapU(M.U(s, 'map')), k = upto(p.works * M.WORKS.length, M.WORKS.length); return `${M.SPAN[0]}–${M.SPAN[1]}：バロック
${k ? `${M.WORKS[k - 1].y}: ${M.WORKS[k - 1].who}` : "スペインとヌエバ・エスパーニャ"}`; }
      case 'sonnets': return M.sonnetsU(M.U(s, 'sonnets')).end > 0.5 ? "Garcilaso：自然の循環\nGóngora：“en nada”" : "2つのソネット、ABBA ABBA\n同じ carpe diem";
      case 'gongora': { const p = M.gongoraU(M.U(s, 'gongora')), k = upto(p.fall, M.NADA.length); return k ? `gradación：en ${M.NADA[k - 1]}
${M.NADA.length} 語中 ${k}` : `${M.PAIRS.length} の勝負のうち ${upto(p.pairs, M.PAIRS.length)} に勝つ
mientras … mientras …`; }
      case 'quevedo': { const p = M.quevedoU(M.U(s, 'quevedo')), k = upto(p.walk + 0.3, M.STATIONS.length); return p.death > 0.5 ? "“que no fuese recuerdo\nde la muerte”" : `${k ? M.STATIONS[k - 1].where : '…'}
${M.STATIONS.length} か所中 ${k}`; }
      case 'sorjuana': { const p = M.sorU(M.U(s, 'sorjuana')); return p.back > 0.5 ? "責めが返される\n“o el que paga por pecar?”" : p.tip > 0.5 ? "どちらでも彼女は責められる\n“ingrata” か “liviana”" : `octosílabo：${M.LINE1_SYL.length} 中 ${upto(p.count, M.LINE1_SYL.length)}
7音 + 1（aguda）`; }
      case 'books': { const p = M.booksU(M.U(s, 'books')); return p.mad > 0.5 ? "don Quijote de la Mancha\n自分の宣言による遍歴の騎士" : `読んだ本：${upto(p.read, M.BOOKS)}
“del poco dormir y del mucho leer”`; }
      case 'molinos': return M.molinosU(M.U(s, 'molinos')).excuse > 0.5 ? "言い訳：魔法使い Frestón\n現実が本に合わせて曲げられる" : "don Quijote：巨人\nSancho：風車";
      case 'marcos': { const k = upto(M.marcosU(M.U(s, 'marcos')).open, M.FRAMES.length - 1); return `あなたと物語の間にある枠：${k}
${k ? M.FRAMES[k].who : "el lector"}`; }
      case 'muerte': return M.muerteU(M.U(s, 'muerte')).fade > 0.5 ? "“yo fui loco, y ya soy cuerdo”\nAlonso Quijano el Bueno" : "don Quijote de la Mancha\n臨終の床で";
      case 'burlador': { const p = M.burladorU(M.U(s, 'burlador')), k = upto(p.burlas, M.BURLAS.length); return p.sink > 0.5 ? "“quien tal hace, que tal pague”\n神の正義" : p.dinner > 0.5 ? "石の客との晩餐\n“¡qué largo me lo fiáis!”" : `burlas：${M.BURLAS.length} 中 ${k}
${k ? `${M.BURLAS[k - 1].where}: ${M.BURLAS[k - 1].whom}` : "Don Juan Tenorio"}`; }
      case 'ensayo': { const p = M.ensayoU(M.U(s, 'ensayo')); return p.thesis > 0.5 ? "特徴 + 背景 + 技法\n→ 主張（内容 5 点中 5 点）" : `テキストから集めたもの：${M.ESSAY.length} 中 ${upto(p.go, M.ESSAY.length)}`; }
    }
    return '';
  },
});
