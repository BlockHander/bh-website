// Unit 3 of AP Art History: Early Europe and Colonial Americas, 200–1750 CE, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import { work } from '../works.js';
import * as M from './model.js';

// the work on each scene's page, for the readouts that just name its date and medium
const WORK_OF = Object.fromEntries(PAGES.filter(p => p.work).map(p => [p.scene, p.work]));
const dm = n => `${work(n).date.split(/; |\. (?=[A-Z])/)[0]}\n${work(n).medium.split(/[;,(]/)[0].trim().toLowerCase()}`;

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.U(s, page.scene);
    switch (page.scene) {
      case 'map': { const y = M.mapYear(u); return `${M.fmtYear(y)}
작품 ${Object.keys(M.SITE).length}점 중 ${Object.keys(M.SITE).filter(n => work(+n).y[0] <= y).length}점`; }
      case 'chartres': return `궁륭 높이 약 ${M.CHARTRES.vault} m
${M.CHARTRES.fire}–${M.CHARTRES.done}년 재건`;
      case 'alhambra': return `기둥 ${M.LIONS.columns}개
사자 ${M.LIONS.lions}마리, 수로 ${M.LIONS.channels}개`;
      case 'sistine': return `창세기 장면 ${M.SISTINE.scenes}개
예언자 ${M.SISTINE.prophets}명, 시빌라 ${M.SISTINE.sibyls}명`;
      case 'sabina': return `재사용한 기둥 ${M.SABINA.columns}개
서기 422–432년경`;
      case 'hagia': return `돔 지름 약 ${M.HAGIA.d} m
밑부분에 창 ${M.HAGIA.windows}개`;
      case 'cordoba': return `${M.CORDOBA.begun}년 착공
현재 기둥 ${M.CORDOBA.columns}개`;
      case 'david': return `청동, ${M.DAVID.cm} cm
무게가 오른쪽 다리에 실림`;
      case 'selim': return `돔 지름 ${M.SELIM.d} m
미너렛 약 ${M.SELIM.mh} m`;
      case 'bayeux': return `${M.BAYEUX.m} m × ${M.BAYEUX.cm} cm
길이가 높이의 약 ${Math.round(M.BAYEUX.m * 100 / M.BAYEUX.cm)}배`;
      case 'rottgen': return `채색 목조, 약 ${M.ROTTGEN.cm} cm
서기 1300–1325년경`;
      case 'supper': return `약 ${M.SUPPER.h} × ${M.SUPPER.w} cm
${M.SUPPER.restored}년 복원`;
      case 'versailles': return `거울의 방: 약 ${M.MIRRORS.m} m
아치 ${M.MIRRORS.arches}개, 거울 ${M.MIRRORS.mirrors}개`;
      case 'mendoza': return `연도 기호 ${M.MENDOZA.years}개 중 ${M.mendozaYears(u)}개
${M.MENDOZA.founded}년 건설`;
    }
    return WORK_OF[page.scene] ? dm(WORK_OF[page.scene]) : '';
  },
});
