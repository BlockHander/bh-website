// Unit 9 of AP Art History: the Pacific, 700–1980 CE, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 9, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.U(s, page.scene);
    switch (page.scene) {
      case 'map': return `${M.fmtYear(M.mapYear(u))}
模式図`;
      case 'cape': return `結んだ段：${M.CAPE.rows}段のうち${Math.floor(M.capeFill(u) * M.CAPE.rows)}段
オロナの網、ʻiʻiwi と ʻōʻō の羽`;
      case 'deity': return `木
像の高さ ${M.DEITY.cmMin}～${M.DEITY.cmMax} cm`;
      case 'hiapo': return M.paintU(u) > 0.01 ? "フリーハンドで描く" : `打ち叩き：${Math.round(100 * M.beatU(u))}%`;
      case 'staff': return `巻き付け：${Math.round(100 * M.wrapU(u))}%
ジョン・ウィリアムズが目撃、${M.STAFF.year}年`;
      case 'buk': return `カメの甲羅、高さ約 ${M.BUK.inch} in
マブイアグ島`;
      case 'nene': return `描かれた年：${M.NENE.painted}
ネネの死から${M.NENE.painted - M.NENE.died}年後`;
      case 'chart': return "うねりは島をまわりこんで曲がる\n運ばれるのではなく、記憶される";
      case 'fiji': return `${M.FIJI.day}
敷かれたマット：5枚のうち${Math.round(5 * M.layU(u))}枚`;
      case 'madol': return `積み段 ${M.MADOL.courses}段のうち${Math.min(Math.ceil(M.buildU(u) * M.MADOL.courses), M.MADOL.courses)}段目
壁は高さ最大約 ${M.MADOL.wallM} m`;
      case 'moai': return `${M.MOAI.crew}人、${M.MOAI.m} m を${M.MOAI.min}分で
${M.MOAI.replicaT} t のレプリカ（2013年）`;
      case 'malagan': return M.malStage(u);
    }
    return '';
  },
});
