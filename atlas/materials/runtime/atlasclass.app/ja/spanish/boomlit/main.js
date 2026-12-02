// Chapter 7: El Boom latinoamericano, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'boom': { const w = M.WORKS[M.boomK(M.U(s, 'boom'))]; return `${w.author}, “${w.title}”\n${w.book}, ${w.year} · ${w.country}`; }
      case 'borges': { const k = Math.min(Math.floor(M.borgesU(M.U(s, 'borges')).go), M.TASTES.length); return `${k} / ${M.TASTES.length} の好みがすでにボルヘスのもの
技法:desdoblamiento`; }
      case 'sur': { const p = M.surU(M.U(s, 'sur')); return p.dream > 0.5 ? "あるいは:サナトリウムでの夢\nあいまいな結末" : `ダールマン:${M.SUR.stops[Math.min(Math.floor(p.walk * M.SUR.stops.length), M.SUR.stops.length - 1)]}
civilización → barbarie`; }
      case 'perros': return M.perrosU(M.U(s, 'perros')).bark > 0.5 ? "トナヤ:犬が吠える\nイグナシオはもう答えない" : "夜の道\n“¿No oyes ladrar los perros?”";
      case 'chac': { const p = M.chacU(M.U(s, 'chac')); return `水 ${Math.round(100 * p.water)}% · ${p.flesh > 0.5 ? 'flesh' : 'stone'}
過去が現在に戻ってくる`; }
      case 'noche': { const p = M.nocheU(M.U(s, 'noche')); return p.swap > 0.5 ? "逆転:ジャングルが現実で\n都市が夢だった" : `場面 ${p.ep + 1} / ${M.EPISODES.length}:${M.EPISODES[p.ep]}
${M.PLANE[p.ep] ? "都市" : "ジャングル"}`; }
      case 'siesta': return `シエスタの時間の町
見ている人:${Math.floor(M.siestaU(M.U(s, 'siesta')).gaze * (M.WINDOWS + 6))}`;
      case 'ahogado': return `${Math.round(M.HOUSES * M.ahogadoU(M.U(s, 'ahogado')).paint)} / ${M.HOUSES} 軒の家が塗り直された
hipérbole · realismo mágico`;
      case 'palabras': return M.palabrasU(M.U(s, 'palabras')).two > 0.3 ? "彼だけに向けた二つの秘密の言葉\n読者には聞こえない" : "群衆に向けた演説\n公の言葉、公の力";
      case 'compara': return `Q4:2つのテキスト、一つの主題
内容 1–5 · 言語 1–5`;
    }
    return '';
  },
});
