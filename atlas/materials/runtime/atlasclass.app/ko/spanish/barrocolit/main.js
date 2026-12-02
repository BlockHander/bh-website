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
      case 'map': { const p = M.mapU(M.U(s, 'map')), k = upto(p.works * M.WORKS.length, M.WORKS.length); return `${M.SPAN[0]}–${M.SPAN[1]}: 바로크
${k ? `${M.WORKS[k - 1].y}: ${M.WORKS[k - 1].who}` : "스페인과 누에바에스파냐"}`; }
      case 'sonnets': return M.sonnetsU(M.U(s, 'sonnets')).end > 0.5 ? "가르실라소: 자연의 순환\n공고라: “en nada”" : "두 편의 소네트, ABBA ABBA\n같은 carpe diem";
      case 'gongora': { const p = M.gongoraU(M.U(s, 'gongora')), k = upto(p.fall, M.NADA.length); return k ? `gradación: en ${M.NADA[k - 1]}
${k} / ${M.NADA.length}` : `겨루기 ${upto(p.pairs, M.PAIRS.length)} / ${M.PAIRS.length} 승리
mientras … mientras …`; }
      case 'quevedo': { const p = M.quevedoU(M.U(s, 'quevedo')), k = upto(p.walk + 0.3, M.STATIONS.length); return p.death > 0.5 ? "“que no fuese recuerdo\nde la muerte”" : `${k ? M.STATIONS[k - 1].where : '…'}
${k} / ${M.STATIONS.length} 곳`; }
      case 'sorjuana': { const p = M.sorU(M.U(s, 'sorjuana')); return p.back > 0.5 ? "되돌려진 비난\n“o el que paga por pecar?”" : p.tip > 0.5 ? "어느 쪽이든 그녀가 비난받음\n“ingrata” 또는 “liviana”" : `octosílabo: ${upto(p.count, M.LINE1_SYL.length)} / ${M.LINE1_SYL.length}
7개의 소리 + 1 (aguda)`; }
      case 'books': { const p = M.booksU(M.U(s, 'books')); return p.mad > 0.5 ? "don Quijote de la Mancha\n스스로의 선언으로 편력 기사" : `읽은 책: ${upto(p.read, M.BOOKS)}
“del poco dormir y del mucho leer”`; }
      case 'molinos': return M.molinosU(M.U(s, 'molinos')).excuse > 0.5 ? "변명: 마법사 Frestón\n책에 맞게 휘어진 현실" : "돈 키호테: 거인\n산초: 풍차";
      case 'marcos': { const k = upto(M.marcosU(M.U(s, 'marcos')).open, M.FRAMES.length - 1); return `당신과 이야기 사이의 틀: ${k}
${k ? M.FRAMES[k].who : "el lector"}`; }
      case 'muerte': return M.muerteU(M.U(s, 'muerte')).fade > 0.5 ? "“yo fui loco, y ya soy cuerdo”\nAlonso Quijano el Bueno" : "don Quijote de la Mancha\n임종 자리에서";
      case 'burlador': { const p = M.burladorU(M.U(s, 'burlador')), k = upto(p.burlas, M.BURLAS.length); return p.sink > 0.5 ? "“quien tal hace, que tal pague”\n신의 정의" : p.dinner > 0.5 ? "석상 손님과의 만찬\n“¡qué largo me lo fiáis!”" : `burlas: ${k} / ${M.BURLAS.length}
${k ? `${M.BURLAS[k - 1].where}: ${M.BURLAS[k - 1].whom}` : "Don Juan Tenorio"}`; }
      case 'ensayo': { const p = M.ensayoU(M.U(s, 'ensayo')); return p.thesis > 0.5 ? "특징 + 맥락 + 기법\n→ 주제문 (내용 5점 만점에 5점)" : `본문에서 모은 것 ${upto(p.go, M.ESSAY.length)} / ${M.ESSAY.length}`; }
    }
    return '';
  },
});
