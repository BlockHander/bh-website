// Unit 8 of AP Art History: South, East, and Southeast Asia, 300 BCE–1980 CE, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';
import { work } from '../works.js';

startBook({
  no: 8, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.U(s, page.scene);
    switch (page.scene) {
      case 'map': { const y = M.mapYear(u); return `${M.fmtYear(y)}
작품 ${M.UNIT.works}점 중 ${Object.keys(M.SITE).filter(n => y >= work(+n).y[0]).length}점`; }
      case 'crown': return `금판과 옥, 높이 ${M.CROWN.cm} cm
서기 5–6세기`;
      case 'vases': return `백자, 각각 약 ${M.VASES.cm} cm
연대 표기 ${M.VASES.year}`;
      case 'sukju': return "비단에 먹과 채색\n아마 1455년";
      case 'korin': return `병풍 한 틀 ${M.KORIN.h} × ${M.KORIN.w} cm
${Math.round(100 * M.foldU(u))}% 펼쳐짐`;
      case 'wave': return `${M.WAVE.h} × ${M.WAVE.w} cm
수입 안료 프러시안 블루`;
      case 'sanchi': return `지름 ${M.SANCHI.d} m, 높이 ${M.SANCHI.h} m
한 바퀴 중 ${Math.round(Math.min(Math.max((M.walkBearing(u) - 90) / 360, 0), 1) * 100)}% 걸음`;
      case 'warriors': { const b = M.buildU(u); return `부품 ${M.PARTS.length}개 중 ${b.filter(x => x > 0.99).length}개 조립됨
전체 ${M.n0(M.ARMY.figures)}점 이상`; }
      case 'dai': return `채색 비단, 길이 ${M.DAI.cm} cm
지하 세계 · 지상 · 천상`;
      case 'todaiji': return `불전 너비 약 ${M.TODAI.wide} m (처음 것: ${M.TODAI.wideOld} m)
불상 약 ${M.TODAI.buddha} m`;
      case 'lakshmana': { const r = M.riseU(u), i = r.filter(x => x > 0.5).length; return `서기 ${M.LAK.year}년 봉헌
${i ? M.LAK.roofs[i - 1] : "기단"}`; }
      case 'fankuan': return `${M.FAN.h} × ${M.FAN.w} cm
비단에 먹과 채색`;
      case 'nataraja': return "청동 주조, 밀랍 주조법\n촐라 왕조, 타밀나두";
      case 'sanjo': return `${M.SANJO.h} × ${M.SANJO.w} cm
${Math.round(100 * M.scrollU(u))}% 읽음, 오른쪽에서 왼쪽으로`;
      case 'forbidden': { const p = M.placeOn(M.walkZ(u)); return `${p.name}
${M.FORB.long} × ${M.FORB.wide} m`; }
      case 'mao': return `${M.n0(Math.round(M.copiesU(u) * M.MAO.copies / 1e6))}백만 부
약 ${M.MAO.copies / 1e6}백만 부 중`;
      case 'longmen': return `비로자나불 ${M.LONG.vairocana} m
석굴과 감실 ${M.n0(M.LONG.caves)}개`;
      case 'borobudur': { const v = M.climb(u); return `9단 중 ${v.lvl + 2}단
${M.REALM3[M.realmOf(v.lvl)]}`; }
      case 'angkor': { const r = M.stageU(u), i = r.filter(x => x > 0.5).length; return `${i ? M.STAGES[i - 1] : "평지"}
중앙 탑 약 ${M.ANGKOR.tower} m`; }
      case 'jahangir': return `${M.JAH.h} × ${M.JAH.w} cm
종이에 수채, 금, 먹`;
      case 'taj': return `${M.TAJ.from}–${M.TAJ.to}년 건립
꼭대기 장식까지 약 ${M.TAJ.h} m`;
      case 'ryoanji': { const h = M.hiddenFrom(M.viewX(u)).length; return `바위 ${M.RYO.rocks}개 중 ${M.RYO.rocks - h}개가 보임
이 자리에서 ${h}개는 보이지 않음`; }
    }
    return '';
  },
});
