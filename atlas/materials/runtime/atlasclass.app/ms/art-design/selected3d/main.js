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
      case 'shelf': { const a = M.shotAt(s); return `${a.taken} daripada ${M.IMAGES} imej
${M.SW.works} karya × ${M.SW.views} pandangan, ${M.pc(M.SW.weight)} daripada markah`; }
      case 'choose': { const S = M.SETS[M.setAt(s).k], n = S.fam.reduce((a, b) => a + b); return `${S.name}: ${n} daripada ${M.SW.works} dari satu keluarga
${S.si.length} juga dalam Sustained Investigation`; }
      case 'views': { const d = M.view2(M.U(s, 'views')); return `pandangan 2: ${Math.round(d)}° daripada pandangan 1
sisi dilihat pada sin ${Math.round(d)}° = ${M.pc(M.sideShare(d))} daripada kedalamannya`; }
      case 'photo': { const u = M.U(s, 'photo'); return `${M.photoStep(u)}
karya memenuhi ${M.pc(M.fill(u))} daripada lebar bingkai`; }
      case 'fields': { const f = M.FIELDS[Math.min(M.fieldAt(s).k, M.FIELDS.length - 1)], i = M.FIELDS.indexOf(f); return `${f.name}: ${Math.round(M.LEN[f.key] * M.typed(s, i))} daripada ${f.max} aksara
${M.PER_WORK} setiap karya, ${M.ALL_WORKS} untuk kesemua ${M.SW.works}`; }
      case 'twig': { const t = M.twigU(M.U(s, 'twig')).swap < 0.5 ? M.TWIG.plain : M.TWIG.specific; return `bahan: ${t.materials} (${t.materials.length})
proses: ${t.processes} (${t.processes.length})`; }
      case 'synth': { const t = M.SYN[M.synStage(M.U(s, 'synth'))]; return `${t.name}
rubrik C: ${t.c.toLowerCase()} (${t.pts})`; }
      case 'rubric': { const c = M.CASES[M.caseAt(s).k]; return `bukti visual: lajur ${c.level}
${M.capped(c) ? `peraturan keputusan menghadkannya: paling banyak ${M.CAP}` : "layak untuk kesemua lima"} → ${M.best(c)}`; }
      case 'integrity': { const p = M.integU(M.U(s, 'integrity')); return `sumber: ${p.cite > 0.5 && p.out < 0.5 ? 'cited' : "belum dipetik"}
diubah: ${Math.round(p.rise * M.LAYERS)} daripada ${M.LAYERS} lapisan`; }
      case 'submit': return `${M.uploaded(M.U(s, 'submit'))} daripada ${M.IMAGES} imej dimuat naik
tarikh akhir ${M.SUBMIT.due}, ${M.SUBMIT.time}`;
    }
    return '';
  },
});
