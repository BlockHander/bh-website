// Chapter 6 of AP Spanish Literature and Culture: teatro y poesía del siglo XX (Unit 6), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'map': { const y = M.mapYear(M.U(s, 'map')), w = [...M.WORKS].reverse().find(x => x.year <= y); return `${Math.round(y)}\n${w ? `${w.who.split(' ').at(-1)}, ${w.year}` : "thế kỷ mở ra"}`; }
      case 'house': { const p = M.houseU(M.U(s, 'house')); return `${M.MOURNING_YEARS} năm để tang
Adela: ${p.go > 0.5 ? "ở cửa" : 'inside'}`; }
      case 'dog': { const f = M.dogU(M.U(s, 'dog')).fall; return `${M.ACTORS} diễn viên, mọi vai
người đàn ông: ${f > 0.8 ? "một con chó" : f > 0.3 ? "hóa thành chó" : "một người đàn ông"}`; }
      case 'road': { const p = M.roadU(M.U(s, 'road')); return p.led > 0.05 ? "“entre los cinco tricornios”\nvào tù" : p.guards > 0.3 ? "cây du\n“codo con codo”" : "“va a Sevilla a ver los toros”\ntự do"; }
      case 'meter': { const p = M.meterU(M.U(s, 'meter')); return `${Math.min(Math.floor(p.count), 8)} trên 8 âm tiết
vần nguyên âm ${M.ASSONANCE}${p.ties > 0.5 ? " ở mỗi dòng chẵn" : ''}`; }
      case 'city': return "thơ tự do, điệp ngữ đầu câu\n“Sucede que …”";
      case 'abuelos': { const p = M.abuelosU(M.U(s, 'abuelos')), k = Math.min(Math.floor(p.climb), M.STEPS.length - 1); return `Guillén ${M.WORKS[2].year}: hai ông nội
Morejón ${M.WORKS[7].year}: ${M.STEPS[k]}`; }
      case 'mirror': return "desdoblamiento\n“yo” đối với “tú”";
      case 'tear': { const p = M.tearU(M.U(s, 'tear')); return p.weigh > 0.3 ? "“Dolor de siglos”\n“Todo su peso”" : "11 · 11 · 11 · 5\nmột giọt lệ"; }
      case 'explain': { const p = M.explainU(M.U(s, 'explain')); return p.theme > 0.5 ? "manh mối → thời kỳ → chủ đề\nLorca, 1928" : `${Math.min(Math.floor(p.go), M.CLUES)} trên ${M.CLUES} manh mối`; }
    }
    return '';
  },
});
