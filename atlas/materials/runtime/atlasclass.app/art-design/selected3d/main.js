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
      case 'shelf': { const a = M.shotAt(s); return `${a.taken} of ${M.IMAGES} images\n${M.SW.works} works × ${M.SW.views} views, ${M.pc(M.SW.weight)} of the score`; }
      case 'choose': { const S = M.SETS[M.setAt(s).k], n = S.fam.reduce((a, b) => a + b); return `${S.name}: ${n} of ${M.SW.works} from one family\n${S.si.length} also in the Sustained Investigation`; }
      case 'views': { const d = M.view2(M.U(s, 'views')); return `view 2: ${Math.round(d)}° from view 1\nside seen at sin ${Math.round(d)}° = ${M.pc(M.sideShare(d))} of its depth`; }
      case 'photo': { const u = M.U(s, 'photo'); return `${M.photoStep(u)}\nthe work fills ${M.pc(M.fill(u))} of the frame’s width`; }
      case 'fields': { const f = M.FIELDS[Math.min(M.fieldAt(s).k, M.FIELDS.length - 1)], i = M.FIELDS.indexOf(f); return `${f.name}: ${Math.round(M.LEN[f.key] * M.typed(s, i))} of ${f.max} characters\n${M.PER_WORK} per work, ${M.ALL_WORKS} for all ${M.SW.works}`; }
      case 'twig': { const t = M.twigU(M.U(s, 'twig')).swap < 0.5 ? M.TWIG.plain : M.TWIG.specific; return `materials: ${t.materials} (${t.materials.length})\nprocesses: ${t.processes} (${t.processes.length})`; }
      case 'synth': { const t = M.SYN[M.synStage(M.U(s, 'synth'))]; return `${t.name}\nrubric C: ${t.c.toLowerCase()} (${t.pts})`; }
      case 'rubric': { const c = M.CASES[M.caseAt(s).k]; return `visual evidence: column ${c.level}\n${M.capped(c) ? `a decision rule caps it: at most ${M.CAP}` : 'eligible for all five'} → ${M.best(c)}`; }
      case 'integrity': { const p = M.integU(M.U(s, 'integrity')); return `source: ${p.cite > 0.5 && p.out < 0.5 ? 'cited' : 'not yet cited'}\ntransformed: ${Math.round(p.rise * M.LAYERS)} of ${M.LAYERS} layers`; }
      case 'submit': return `${M.uploaded(M.U(s, 'submit'))} of ${M.IMAGES} images uploaded\ndue ${M.SUBMIT.due}, ${M.SUBMIT.time}`;
    }
    return '';
  },
});
