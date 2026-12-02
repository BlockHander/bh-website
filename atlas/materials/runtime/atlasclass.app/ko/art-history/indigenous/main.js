// Unit 5 of AP Art History: the Indigenous Americas, 1000 BCE–1980 CE, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';
import { work } from '../works.js';

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.U(s, page.scene);
    switch (page.scene) {
      case 'map': return `${M.fmtYear(M.mapYear(u))}
${Object.keys(M.SITE).filter(n => M.mapYear(u) >= work(+n).y[0]).length} / ${M.UNIT.works} 작품 제작됨`;
      case 'mesa': return `${M.monthOf(u)}: 정오의 해 높이 ${Math.round(M.noonAlt(u))}°
${M.sunlit(u) ? "방에 닿는다" : "튀어나온 바위에 가로막힌다"}`;
      case 'yax': return `상인방 ${M.YAX.lintels.join(', ')}
${M.YAX.dedicated} CE에 봉헌`;
      case 'machu': return `약 ${M.MACHU.alt.toLocaleString('en-US')} m 높이
작품의 최대 ${M.MACHU.under}%가 지하에`;
      case 'bag': return `구슬 ${Math.round(M.beadU(u) * M.BAG.beads)} / ${M.BAG.beads} 꿰맴
가죽 위 구슬 공예`;
      case 'hide': return `중앙에 태양춤
가장자리에 사냥`;
      case 'head': return `약 ${M.HEAD.h} × ${M.HEAD.w} cm
수백 개의 케찰 깃털`;
      case 'cusco': { const y = M.cuscoYear(u); return `${M.fmtYear(y)}\n${M.shake(y) > 0.05 ? "지진: 잉카 벽은 서 있다" : y >= M.CUSCO.convent[0] ? "잉카 벽 위의 수도원" : "잉카 신전"}`; }
      case 'maize': return `낟알 ${Math.round(M.raiseU(u) * M.MAIZE.rows * M.MAIZE.per)}개 도드라짐
리푸세: 뒤에서`;
      case 'tunic': return `${M.TUNIC.h} × ${M.TUNIC.w} cm
전부 토코푸`;
      case 'pot': return M.stageOf(u).name;
      case 'templo': return `${M.TEMPLO.phases}단계 중 ${M.phaseU(u)}단계
앞 단계 위에 덧지음`;
      case 'mask': return `${M.openU(u) > 0.5 ? "열림: 안쪽 얼굴" : "닫힘: 바깥쪽 존재"}`;
      case 'chavin': return `란손 약 ${M.CHAVIN.lanzon} m
약 ${M.CHAVIN.alt.toLocaleString('en-US')} m 높이`;
      case 'serpent': return `길이 약 ${M.SERPENT.ft.toLocaleString('en-US')} ft
머리가 ${Math.round(M.sunsetAz)}° 쪽`;
    }
    return '';
  },
});
