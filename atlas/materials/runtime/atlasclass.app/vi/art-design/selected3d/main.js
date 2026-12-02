// Chapter 6: Selected Works and presenting, on the shared book.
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
      case 'shelf': { const a = M.shotAt(s); return `${a.taken} trên ${M.IMAGES} hình ảnh
${M.SW.works} tác phẩm × ${M.SW.views} góc nhìn, ${M.pc(M.SW.weight)} của điểm`; }
      case 'choose': { const S = M.SETS[M.setAt(s).k], n = S.fam.reduce((a, b) => a + b); return `${S.name}: ${n} trên ${M.SW.works} từ một họ
${S.si.length} cũng thuộc Sustained Investigation`; }
      case 'views': { const d = M.view2(M.U(s, 'views')); return `góc nhìn 2: lệch ${Math.round(d)}° so với góc nhìn 1
thấy mặt bên ở sin ${Math.round(d)}° = ${M.pc(M.sideShare(d))} chiều sâu của nó`; }
      case 'photo': { const u = M.U(s, 'photo'); return `${M.photoStep(u)}
tác phẩm chiếm ${M.pc(M.fill(u))} chiều rộng khung hình`; }
      case 'fields': { const f = M.FIELDS[Math.min(M.fieldAt(s).k, M.FIELDS.length - 1)], i = M.FIELDS.indexOf(f); return `${f.name}: ${Math.round(M.LEN[f.key] * M.typed(s, i))} trên ${f.max} ký tự
${M.PER_WORK} mỗi tác phẩm, ${M.ALL_WORKS} cho cả ${M.SW.works}`; }
      case 'twig': { const t = M.twigU(M.U(s, 'twig')).swap < 0.5 ? M.TWIG.plain : M.TWIG.specific; return `materials: ${t.materials} (${t.materials.length})
processes: ${t.processes} (${t.processes.length})`; }
      case 'synth': { const t = M.SYN[M.synStage(M.U(s, 'synth'))]; return `${t.name}
tiêu chí C: ${t.c.toLowerCase()} (${t.pts})`; }
      case 'rubric': { const c = M.CASES[M.caseAt(s).k]; return `minh chứng trực quan: cột ${c.level}
${M.capped(c) ? `một quy tắc quyết định giới hạn nó: tối đa ${M.CAP}` : "đủ điều kiện cho cả năm mức"} → ${M.best(c)}`; }
      case 'integrity': { const p = M.integU(M.U(s, 'integrity')); return `nguồn: ${p.cite > 0.5 && p.out < 0.5 ? 'cited' : "chưa được trích dẫn"}
đã biến đổi: ${Math.round(p.rise * M.LAYERS)} trên ${M.LAYERS} lớp`; }
      case 'submit': return `đã tải lên ${M.uploaded(M.U(s, 'submit'))} trên ${M.IMAGES} hình ảnh
hạn ${M.SUBMIT.due}, ${M.SUBMIT.time}`;
    }
    return '';
  },
});
