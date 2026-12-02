// Unit 4 of AP Art History: Later Europe and Americas, 1750–1980 CE, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import { work } from '../works.js';
import * as M from './model.js';

const N = Object.fromEntries(Object.entries(M.SCENE).map(([n, k]) => [k, +n]));
// one or two short lines per scene; a scene not listed shows its work's date and medium
const READ = {
  cover: u => `${Math.round(M.tlYear(u))}
작품 ${M.UNIT.works}점 중 ${M.ORDER.filter(n => work(n).y[0] <= M.tlYear(u)).length}점`,
  monticello: u => u < 0.25 ? `begun ${M.MONTICELLO.begun}` : u < 0.5 ? "포르티코" : `돔(개조 ${M.MONTICELLO.remodel}–${M.MONTICELLO.done})`,
  washington: () => `막대 ${M.HOUDON.rods}개의 파스케스
대리석, ${work(104).date}`,
  odalisque: () => `${M.ODALISQUE.salon}년 살롱
“척추뼈가 두세 개 더 많다”`,
  liberty: () => `7월 ${M.JULY.year}일: ${M.JULY.days}일간의 전투`,
  westminster: () => `화재 ${M.WESTMINSTER.fire} · 설계안 당선 ${M.WESTMINSTER.won}
건립 ${M.WESTMINSTER.built.join('–')}`,
  stonebreakers: () => `실물 크기, ${M.STONE.lost}에 파괴됨`,
  lazare: () => `역을 그린 캔버스 약 ${M.LAZARE.canvases}점, ${M.LAZARE.show}`,
  starry: () => `별 ${M.STARRY.stars}개와 초승달
생레미, 1889년 6월`,
  coiffure: u => u < 0.35 ? "드라이포인트: 선" : "아쿠아틴트: 색조",
  gauguin: () => `약 ${M.GAUGUIN.h} × ${M.GAUGUIN.w} cm
오른쪽에서 왼쪽으로 읽음`,
  victoire: () => `${M.CEZANNE.times}번이 넘게 그림`,
  demoiselles: () => `${M.DEMOISELLES.h} × ${M.DEMOISELLES.w} cm
${M.DEMOISELLES.shown}에 첫 전시`,
  klimt: () => `${M.KLIMT.cm} × ${M.KLIMT.cm} cm, 금박`,
  goldfish: () => `금붕어 ${M.GOLDFISH.fish}마리
초록에 대비된 빨강`,
  goya: () => `${M.GOYA.published}에 출간
고야 사후 ${M.GOYA.published - M.GOYA.died}년`,
  slaveship: () => `종호, ${M.ZONG.year}: 약 ${M.ZONG.dead}명 사망
왕립 아카데미, ${M.ZONG.ra}`,
  olympia: () => `${M.OLYMPIA.salon}년 살롱
티치아노를 따라, ${M.OLYMPIA.titian}`,
  burghers: u => { const hi = M.smooth(0.35, 0.5, u) * (1 - M.smooth(0.8, 0.95, u)); return `${M.BURGHERS.men} burghers, ${M.BURGHERS.siege}\n${hi > 0.5 ? `${M.BURGHERS.unveiled}의 대좌 위에서` : "거리 높이에서"}`; },
  savoye: u => `5개 중 ${Math.min(4, Math.floor(u / 0.18)) + 1}번째 요점: ${M.FIVE[Math.min(4, Math.floor(u / 0.18))]}`,
  migration: u => `${M.MIGRATION.colors}색 중 ${Math.min(M.MIGRATION.colors, 1 + Math.floor(u * M.MIGRATION.colors))}번째 색 (도식)
패널 ${M.MIGRATION.panels}개`,
  alameda: () => `약 ${M.ALAMEDA.h} × ${M.ALAMEDA.w} m, 프레스코`,
  fountain: () => `${M.FOUNTAIN.first}에 제출
이 판은 ${M.FOUNTAIN.second}`,
  lipstick: () => `약 ${M.LIPSTICK.ft} ft · ${M.LIPSTICK.installed}
${M.LIPSTICK.remade}에 강철로 다시 제작`,
  daguerre: () => "노출: 수 분\n판 한 장, 음화 없음",
  nadar: () => `항공 사진 ${M.NADAR.aerial}
석판화 ${work(114).date}`,
  muybridge: u => `${M.MUYBRIDGE.cameras}컷 중 ${Math.min(M.MUYBRIDGE.cameras, Math.floor(u * M.MUYBRIDGE.cameras) + 1)}번째 프레임`,
  carson: u => `${M.CARSON.floors}층 중 ${Math.max(1, Math.round(M.stage(u, 0.05, 0.55) * M.CARSON.floors))}층`,
  seagram: () => `${M.SEAGRAM.floors}층, 약 ${M.SEAGRAM.m} m
약 ${M.SEAGRAM.back} m 후퇴`,
  marilyn: () => `이미지 ${2 * M.MARILYN.per}개: ${M.MARILYN.per} + ${M.MARILYN.per}`,
  narcissus: () => `거울 공 ${M.NARCISSUS.balls.toLocaleString('en-US')}개
개당 ${M.NARCISSUS.lire.toLocaleString('en-US')}리라`,
  jetty: u => `약 ${M.JETTY.ft.toLocaleString('en-US')} ft × ${M.JETTY.wide} ft
호수 ${M.lakeLevel(u) > 0.6 ? "수위 높음: 물에 잠김" : M.lakeLevel(u) < 0.25 ? "수위 낮음: 모습이 드러남" : 'changing'}`,
};

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const k = page.scene, u = M.U(s, k);
    if (READ[k]) return READ[k](u);
    const w = work(N[k]); return `${w.date}\n${w.medium}`;
  },
});
