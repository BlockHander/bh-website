// Unit 2 of AP Art History: the Ancient Mediterranean, 3500 BCE–300 CE, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import { work } from '../works.js';
import * as M from './model.js';

const pct = x => `${Math.round(100 * x)}%`;
startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.U(s, page.scene);
    switch (page.scene) {
      case 'map': { const y = M.mapYear(u); return `${M.fmtYear(y)}
작품 ${M.UNIT.works}점 중 ${Object.keys(M.SITE).filter(n => work(+n).y[0] <= y).length}점`; }
      case 'zig': return `지구라트 높이 약 ${M.ZIG.m} m
진흙 벽돌, ${M.ZIG.god}`;
      case 'narmer': return `그레이와케, 약 ${M.NARMER.cm} cm
${work(13).date}`;
      case 'votive': return `저장 유물 속 인물 ${M.VOTIVE.n}점
가장 큰 것은 약 ${M.VOTIVE.tallest} cm`;
      case 'scribe': return `채색 석회암, ${M.SCRIBE.cm} cm
${work(15).date}`;
      case 'ur': return `${M.urSide(u + 0.07)} 면
${M.UR.h} × ${M.UR.l} cm`;
      case 'giza': return M.PYR.map((p, i) => `${p.name}: ${p.h} m 중 ${Math.round(p.h * M.pyrRise(u, i))}`).join('\n');
      case 'menkaura': return `그레이와케, ${M.MENK.cm} cm
왼발을 앞으로`;
      case 'karnak': return `기둥 ${M.KARNAK.cols}개: ${M.KARNAK.tall} m와 ${M.KARNAK.short} m
태양 고도 ${Math.round(M.sunEl(u))}°`;
      case 'amarna': return `석회암, ${M.AMARNA.h} × ${M.AMARNA.w} cm
광선 ${pct(M.rayU(u))}`;
      case 'hunefer': return `저울대 ${(M.beam(u) * 180 / Math.PI).toFixed(1)}°
수평: 심장이 가볍다`;
      case 'lamassu': return `${M.lamView(u)}
다리 ${M.LAMASSU.legs}개, 약 ${M.LAMASSU.m} m`;
      case 'agora': return `건물 ${M.AGORA_PERIODS[M.agoraPhase(u)]}채
기원전 ${-M.AGORA_SPAN[0]}년~기원후 ${M.AGORA_SPAN[1]}년 사용`;
      case 'kore': return `대리석, 약 ${M.KORE.m} m
채색 ${pct(M.paintU(u))} 표시`;
      case 'spouses': return `테라코타, ${M.SPOUSES.h} × ${M.SPOUSES.l} m
${work(29).date}`;
      case 'triclinium': return `응회암과 프레스코, 타르퀴니아
${work(32).date}`;
      case 'krater': return `적색상, ${M.KRATER.cm} cm
바닥선 ${M.KRATER.grounds}개`;
      case 'hegeso': return `대리석, 약 ${M.HEGESO.m} m
${work(36).date}`;
      case 'pergamon': return `프리즈 길이 약 ${M.PERG.frieze} m
높이 ${M.PERG.fh} m`;
      case 'mosaic': return `테세라 ${pct(M.tileU(u))} 놓음
전체 ${M.MOSAIC.tesserae}`;
      case 'boxer': return `청동, ${M.BOXER.m} m
${work(41).date}`;
      case 'pantheon': return `돔 지름 ${M.PAN.d} m = 높이 ${M.PAN.d} m
오쿨루스 약 ${M.PAN.oculus} m`;
      case 'ludovisi': return `대리석, ${M.LUDO.m} m
${work(47).date}`;
      case 'kouros': return `대리석, 약 ${M.KOUROS.m} m
${work(27).date}`;
      case 'doryphoros': return `엉덩이 ${(M.HIP * M.contra(u) * 180 / Math.PI).toFixed(1)}°, 어깨 ${(-M.HIP * M.contra(u) * 180 / Math.PI).toFixed(1)}°
머리 = 키의 1/${M.DORY.heads}`;
      case 'augustus': return `대리석, ${M.AUG.m} m
도리포로스 ${pct(M.ghostU(u))} 표시`;
      case 'colosseum': return `${M.COL.a} × ${M.COL.b} m, 높이 ${M.COL.h} m
한 층에 아치 ${M.COL.arches}개`;
      case 'hatshepsut': return `${M.HAT.terraces} terraces\n${work(21).date}`;
      case 'tut': return `순금, ${M.TUT.kg} kg
${pct(M.opened(u))} 열림`;
      case 'apadana': return `기둥 ${M.APA.total}개, 약 ${M.APA.m} m
사절단 ${M.APA.delegations}팀`;
      case 'acropolis': return `파르테논 ${M.PARTH.ends} × ${M.PARTH.sides}개 기둥
${M.PARTH.l} × ${M.PARTH.w} m`;
      case 'vettii': return `파우케스 → 아트리움 → 페리스타일
기원후 ${M.VETTII.rebuilt[0]}~${M.VETTII.rebuilt[1]}년 재건`;
      case 'patrician': return `대리석, 약 ${M.PATR.cm} cm
${work(42).date}`;
      case 'trajan': return `${M.TRAJ.turns}바퀴 중 ${Math.floor(M.frieze(u) * M.TRAJ.turns + 1e-6)}바퀴
프리즈 약 ${M.TRAJ.frieze} m`;
      case 'hammurabi': return `현무암, ${M.CODE.m} m
법조문 ${pct(M.write(u))} 기록됨`;
      case 'veii': return `아폴로: 테라코타, 약 ${M.VEII.m} m
내실 ${M.VEII.cellas}개`;
      case 'nike': return `대리석, 약 ${M.NIKE.m} m
${work(37).date}`;
    }
    return '';
  },
});
