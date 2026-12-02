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
      case 'shelf': { const a = M.shotAt(s); return `${a.taken} dari ${M.IMAGES} gambar
${M.SW.works} karya × ${M.SW.views} sudut pandang, ${M.pc(M.SW.weight)} dari skor`; }
      case 'choose': { const S = M.SETS[M.setAt(s).k], n = S.fam.reduce((a, b) => a + b); return `${S.name}: ${n} dari ${M.SW.works} dari satu keluarga
${S.si.length} juga ada dalam Sustained Investigation`; }
      case 'views': { const d = M.view2(M.U(s, 'views')); return `sudut pandang 2: ${Math.round(d)}° dari sudut pandang 1
sisi terlihat pada sin ${Math.round(d)}° = ${M.pc(M.sideShare(d))} dari kedalamannya`; }
      case 'photo': { const u = M.U(s, 'photo'); return `${M.photoStep(u)}
karya mengisi ${M.pc(M.fill(u))} dari lebar bingkai`; }
      case 'fields': { const f = M.FIELDS[Math.min(M.fieldAt(s).k, M.FIELDS.length - 1)], i = M.FIELDS.indexOf(f); return `${f.name}: ${Math.round(M.LEN[f.key] * M.typed(s, i))} dari ${f.max} karakter
${M.PER_WORK} per karya, ${M.ALL_WORKS} untuk seluruh ${M.SW.works}`; }
      case 'twig': { const t = M.twigU(M.U(s, 'twig')).swap < 0.5 ? M.TWIG.plain : M.TWIG.specific; return `bahan: ${t.materials} (${t.materials.length})
proses: ${t.processes} (${t.processes.length})`; }
      case 'synth': { const t = M.SYN[M.synStage(M.U(s, 'synth'))]; return `${t.name}
rubrik C: ${t.c.toLowerCase()} (${t.pts})`; }
      case 'rubric': { const c = M.CASES[M.caseAt(s).k]; return `bukti visual: kolom ${c.level}
${M.capped(c) ? `sebuah aturan keputusan membatasinya: paling tinggi ${M.CAP}` : "layak untuk kelima poin"} → ${M.best(c)}`; }
      case 'integrity': { const p = M.integU(M.U(s, 'integrity')); return `sumber: ${p.cite > 0.5 && p.out < 0.5 ? 'cited' : "belum dikutip"}
diubah: ${Math.round(p.rise * M.LAYERS)} dari ${M.LAYERS} lapisan`; }
      case 'submit': return `${M.uploaded(M.U(s, 'submit'))} dari ${M.IMAGES} gambar terunggah
tenggat ${M.SUBMIT.due}, ${M.SUBMIT.time}`;
    }
    return '';
  },
});
