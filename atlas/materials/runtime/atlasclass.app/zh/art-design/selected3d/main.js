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
      case 'shelf': { const a = M.shotAt(s); return `${a.taken} / ${M.IMAGES}张图像
${M.SW.works}件作品 × ${M.SW.views}个角度，占分数的${M.pc(M.SW.weight)}`; }
      case 'choose': { const S = M.SETS[M.setAt(s).k], n = S.fam.reduce((a, b) => a + b); return `${S.name}：${M.SW.works}件中有${n}件出自同一族
${S.si.length}也在Sustained Investigation中`; }
      case 'views': { const d = M.view2(M.U(s, 'views')); return `角度2：与角度1相差${Math.round(d)}°
侧面按sin ${Math.round(d)}° = ${M.pc(M.sideShare(d))}的深度看到`; }
      case 'photo': { const u = M.U(s, 'photo'); return `${M.photoStep(u)}
作品占取景框宽度的${M.pc(M.fill(u))}`; }
      case 'fields': { const f = M.FIELDS[Math.min(M.fieldAt(s).k, M.FIELDS.length - 1)], i = M.FIELDS.indexOf(f); return `${f.name}：${f.max}个字符中的${Math.round(M.LEN[f.key] * M.typed(s, i))}个
每件作品${M.PER_WORK}，全部${M.SW.works}件共${M.ALL_WORKS}`; }
      case 'twig': { const t = M.twigU(M.U(s, 'twig')).swap < 0.5 ? M.TWIG.plain : M.TWIG.specific; return `Materials：${t.materials}（${t.materials.length}）
Processes：${t.processes}（${t.processes.length}）`; }
      case 'synth': { const t = M.SYN[M.synStage(M.U(s, 'synth'))]; return `${t.name}
评分标准C：${t.c.toLowerCase()}（${t.pts}）`; }
      case 'rubric': { const c = M.CASES[M.caseAt(s).k]; return `视觉佐证：第${c.level}列
${M.capped(c) ? `一条判定规则限制了它：最多${M.CAP}` : "五分都有资格"} → ${M.best(c)}`; }
      case 'integrity': { const p = M.integU(M.U(s, 'integrity')); return `来源：${p.cite > 0.5 && p.out < 0.5 ? 'cited' : "尚未注明出处"}
已转化：${M.LAYERS}层中的${Math.round(p.rise * M.LAYERS)}层`; }
      case 'submit': return `已上传${M.uploaded(M.U(s, 'submit'))} / ${M.IMAGES}张图像
截止${M.SUBMIT.due}，${M.SUBMIT.time}`;
    }
    return '';
  },
});
