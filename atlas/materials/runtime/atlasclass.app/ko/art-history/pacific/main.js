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
도식 해도`;
      case 'cape': return `묶은 줄: ${M.CAPE.rows}줄 중 ${Math.floor(M.capeFill(u) * M.CAPE.rows)}줄
올로나 그물, ʻiʻiwi와 ʻōʻō 깃털`;
      case 'deity': return `나무
인물상 높이 ${M.DEITY.cmMin}~${M.DEITY.cmMax} cm`;
      case 'hiapo': return M.paintU(u) > 0.01 ? "맨손으로 그리는 중" : `두드리기: ${Math.round(100 * M.beatU(u))}%`;
      case 'staff': return `감싸기: ${Math.round(100 * M.wrapU(u))}%
존 윌리엄스가 봄, ${M.STAFF.year}`;
      case 'buk': return `바다거북 등딱지, 높이 약 ${M.BUK.inch} 인치
마부이악섬`;
      case 'nene': return `채색 ${M.NENE.painted}
네네가 죽은 지 ${M.NENE.painted - M.NENE.died}년 뒤`;
      case 'chart': return "섬을 휘돌아 꺾이는 너울\n외워 두고, 가져가지 않는다";
      case 'fiji': return `${M.FIJI.day}
매트 깔림: 5 중 ${Math.round(5 * M.layU(u))}`;
      case 'madol': return `${Math.min(Math.ceil(M.buildU(u) * M.MADOL.courses), M.MADOL.courses)}단 / ${M.MADOL.courses}단
벽 높이 약 ${M.MADOL.wallM} m까지`;
      case 'moai': return `${M.MOAI.crew}명, ${M.MOAI.min}분 동안 ${M.MOAI.m} m
${M.MOAI.replicaT} t 복제품(2013)`;
      case 'malagan': return M.malStage(u);
    }
    return '';
  },
});
