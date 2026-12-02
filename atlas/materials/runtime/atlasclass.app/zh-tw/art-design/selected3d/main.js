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
      case 'shelf': { const a = M.shotAt(s); return `${M.IMAGES} 張中的 ${a.taken} 張圖像
${M.SW.works} 件作品 × ${M.SW.views} 個視角，佔分數的 ${M.pc(M.SW.weight)}`; }
      case 'choose': { const S = M.SETS[M.setAt(s).k], n = S.fam.reduce((a, b) => a + b); return `${S.name}：${M.SW.works} 件中有 ${n} 件來自同一個系列
${S.si.length} 也出現在 Sustained Investigation 中`; }
      case 'views': { const d = M.view2(M.U(s, 'views')); return `視角 2：與視角 1 相隔 ${Math.round(d)}°
側面看到 sin ${Math.round(d)}° = 其深度的 ${M.pc(M.sideShare(d))}`; }
      case 'photo': { const u = M.U(s, 'photo'); return `${M.photoStep(u)}
作品佔取景框寬度的 ${M.pc(M.fill(u))}`; }
      case 'fields': { const f = M.FIELDS[Math.min(M.fieldAt(s).k, M.FIELDS.length - 1)], i = M.FIELDS.indexOf(f); return `${f.name}：${f.max} 個字元中的 ${Math.round(M.LEN[f.key] * M.typed(s, i))} 個
每件作品 ${M.PER_WORK}，全部 ${M.SW.works} 件共 ${M.ALL_WORKS}`; }
      case 'twig': { const t = M.twigU(M.U(s, 'twig')).swap < 0.5 ? M.TWIG.plain : M.TWIG.specific; return `材料：${t.materials}（${t.materials.length}）
過程：${t.processes}（${t.processes.length}）`; }
      case 'synth': { const t = M.SYN[M.synStage(M.U(s, 'synth'))]; return `${t.name}
評分標準 C：${t.c.toLowerCase()}（${t.pts}）`; }
      case 'rubric': { const c = M.CASES[M.caseAt(s).k]; return `視覺佐證：第 ${c.level} 欄
${M.capped(c) ? `一條判斷規則設下上限：最多 ${M.CAP}` : "五個分數都有資格"} → ${M.best(c)}`; }
      case 'integrity': { const p = M.integU(M.U(s, 'integrity')); return `來源：${p.cite > 0.5 && p.out < 0.5 ? 'cited' : "尚未標明出處"}
已轉化：${M.LAYERS} 層中的 ${Math.round(p.rise * M.LAYERS)} 層`; }
      case 'submit': return `${M.IMAGES} 張圖像中的 ${M.uploaded(M.U(s, 'submit'))} 張已上傳
截止 ${M.SUBMIT.due}，${M.SUBMIT.time}`;
    }
    return '';
  },
});
