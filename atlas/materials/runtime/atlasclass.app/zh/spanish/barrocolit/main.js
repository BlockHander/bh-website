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
      case 'map': { const p = M.mapU(M.U(s, 'map')), k = upto(p.works * M.WORKS.length, M.WORKS.length); return `${M.SPAN[0]}–${M.SPAN[1]}：巴洛克
${k ? `${M.WORKS[k - 1].y}: ${M.WORKS[k - 1].who}` : "西班牙与新西班牙"}`; }
      case 'sonnets': return M.sonnetsU(M.U(s, 'sonnets')).end > 0.5 ? "加西拉索：自然的循环\n贡戈拉：“en nada”" : "两首十四行诗，ABBA ABBA\n同一个 carpe diem";
      case 'gongora': { const p = M.gongoraU(M.U(s, 'gongora')), k = upto(p.fall, M.NADA.length); return k ? `gradación：en ${M.NADA[k - 1]}
${k}/${M.NADA.length}` : `赢下 ${M.PAIRS.length} 场比赛中的 ${upto(p.pairs, M.PAIRS.length)} 场
mientras … mientras …`; }
      case 'quevedo': { const p = M.quevedoU(M.U(s, 'quevedo')), k = upto(p.walk + 0.3, M.STATIONS.length); return p.death > 0.5 ? "“que no fuese recuerdo\nde la muerte”" : `${k ? M.STATIONS[k - 1].where : '…'}
${M.STATIONS.length} 处中的第 ${k} 处`; }
      case 'sorjuana': { const p = M.sorU(M.U(s, 'sorjuana')); return p.back > 0.5 ? "责任被反转回去\n“o el que paga por pecar?”" : p.tip > 0.5 ? "无论怎样她都被责备\n“ingrata”或“liviana”" : `octosílabo：${M.LINE1_SYL.length} 个中的第 ${upto(p.count, M.LINE1_SYL.length)} 个
7 个音 + 1（aguda）`; }
      case 'books': { const p = M.booksU(M.U(s, 'books')); return p.mad > 0.5 ? "don Quijote de la Mancha\n依自己的命令成为游侠骑士" : `读过的书：${upto(p.read, M.BOOKS)}
“del poco dormir y del mucho leer”`; }
      case 'molinos': return M.molinosU(M.U(s, 'molinos')).excuse > 0.5 ? "借口：魔法师弗雷斯通\n现实被弯曲，以适应那本书" : "堂吉诃德：巨人\n桑丘：风车";
      case 'marcos': { const k = upto(M.marcosU(M.U(s, 'marcos')).open, M.FRAMES.length - 1); return `你与故事之间的框架：${k}
${k ? M.FRAMES[k].who : "读者"}`; }
      case 'muerte': return M.muerteU(M.U(s, 'muerte')).fade > 0.5 ? "“yo fui loco, y ya soy cuerdo”\nAlonso Quijano el Bueno" : "don Quijote de la Mancha\n在临终的床上";
      case 'burlador': { const p = M.burladorU(M.U(s, 'burlador')), k = upto(p.burlas, M.BURLAS.length); return p.sink > 0.5 ? "“quien tal hace, que tal pague”\n神的正义" : p.dinner > 0.5 ? "与石客人共进晚餐\n“¡qué largo me lo fiáis!”" : `burlas：${M.BURLAS.length} 次中的第 ${k} 次
${k ? `${M.BURLAS[k - 1].where}: ${M.BURLAS[k - 1].whom}` : "Don Juan Tenorio"}`; }
      case 'ensayo': { const p = M.ensayoU(M.U(s, 'ensayo')); return p.thesis > 0.5 ? "特征 + 背景 + 手法\n→ 一个论点（内容 5 分满分 5 分）" : `从文本中收集了 ${M.ESSAY.length} 项中的 ${upto(p.go, M.ESSAY.length)} 项`; }
    }
    return '';
  },
});
