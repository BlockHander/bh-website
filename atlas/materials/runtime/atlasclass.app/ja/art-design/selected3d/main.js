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
      case 'shelf': { const a = M.shotAt(s); return `${a.taken}/${M.IMAGES}枚の画像
${M.SW.works}作品 × ${M.SW.views}視点、得点の${M.pc(M.SW.weight)}`; }
      case 'choose': { const S = M.SETS[M.setAt(s).k], n = S.fam.reduce((a, b) => a + b); return `${S.name}：${M.SW.works}のうち${n}が同じまとまり
${S.si.length}はSustained Investigationにも入っている`; }
      case 'views': { const d = M.view2(M.U(s, 'views')); return `視点2：視点1から${Math.round(d)}°
奥行きのsin ${Math.round(d)}° = ${M.pc(M.sideShare(d))}だけ側面が見える`; }
      case 'photo': { const u = M.U(s, 'photo'); return `${M.photoStep(u)}
作品はフレームの幅の${M.pc(M.fill(u))}を占める`; }
      case 'fields': { const f = M.FIELDS[Math.min(M.fieldAt(s).k, M.FIELDS.length - 1)], i = M.FIELDS.indexOf(f); return `${f.name}：${f.max}字のうち${Math.round(M.LEN[f.key] * M.typed(s, i))}字
作品ごとに${M.PER_WORK}、${M.SW.works}作品全体で${M.ALL_WORKS}`; }
      case 'twig': { const t = M.twigU(M.U(s, 'twig')).swap < 0.5 ? M.TWIG.plain : M.TWIG.specific; return `素材：${t.materials}（${t.materials.length}）
技法：${t.processes}（${t.processes.length}）`; }
      case 'synth': { const t = M.SYN[M.synStage(M.U(s, 'synth'))]; return `${t.name}
ルーブリックC：${t.c.toLowerCase()}（${t.pts}）`; }
      case 'rubric': { const c = M.CASES[M.caseAt(s).k]; return `視覚的な証拠：列${c.level}
${M.capped(c) ? `判定ルールにより上限あり：最大${M.CAP}` : "5つすべてに該当しうる"} → ${M.best(c)}`; }
      case 'integrity': { const p = M.integU(M.U(s, 'integrity')); return `出典：${p.cite > 0.5 && p.out < 0.5 ? 'cited' : "まだ引用していない"}
変換：${M.LAYERS}層のうち${Math.round(p.rise * M.LAYERS)}層`; }
      case 'submit': return `${M.IMAGES}枚のうち${M.uploaded(M.U(s, 'submit'))}枚をアップロード済み
期限${M.SUBMIT.due}、${M.SUBMIT.time}`;
    }
    return '';
  },
});
