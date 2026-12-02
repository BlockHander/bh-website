// Chapter 2: language and culture, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import { pinyin } from '../hant.js';
import * as M from './model.js';

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'map': { const k = M.placeNow(M.U(s, 'map')); return `satu bahasa, dua tulisan
${k < 0 ? "tempat-tempat menyala bergilir-gilir" : `${M.SCRIPTS[k].name}: ${M.SCRIPTS[k].script}`}`; }
      case 'build': { const c = M.IDEO[M.turn(s, 'build', M.IDEO.length).k]; return `${c.glosses.join(' + ')}\n= ${pinyin(c.py)}, ${c.en}`; }
      case 'sound': { const r = M.QING.rows[M.turn(s, 'sound', M.QING.rows.length).k]; return `${r.radEn} + qing
= ${pinyin(r.py)}, ${r.en}`; }
      case 'simp': { const r = M.SIMP[M.simpU(M.U(s, 'simp')).k]; return `${r.en}: ${r.trad} → ${r.simp}\n${r.eg.map(e => `${e[0]} → ${e[1]}`).join(' · ')}`; }
      case 'read': return page.lit === 'ad' ? `khalayak: baris ${M.AD.audience.map(i => i + 1).join(' and ')}
umur ${M.AD.ages[0]}–${M.AD.ages[1]}` : `pandangan lain: ayat ${M.COLUMN.other[0] + 1}
pandangan penulis: ${M.COLUMN.own[0] + 1}–${M.COLUMN.own.at(-1) + 1}`;
      case 'door': return M.doorU(M.U(s, 'door')).fu > 0.5 ? "福倒了 → 福到了\ndào = dào" : "puisi kuplet di kedua-dua belah\nsepanduk di atas";
      case 'input': return `ditaip: ${M.INPUT.py}
dipilih: ${M.INPUT.cands[M.INPUT.want]} (${M.INPUT.word})`;
      case 'register': { const r = M.REG[M.turn(s, 'register', M.REG.length).k]; return `to ${r.to}\n${r.formal ? "您: hormat" : "你: biasa"}`; }
      case 'idiom': { const i = M.IDIOMS[M.turn(s, 'idiom', M.IDIOMS.length).k]; return `${pinyin(i.py)}\n${i.en}`; }
      case 'punct': { const m = M.PUNCT.marks[M.PUNCT.order[M.turn(s, 'punct', M.PUNCT.order.length).k]]; return `${pinyin(m[1])}\n${m[2]}`; }
      case 'email': return `${M.EMAIL.length} parts\n${M.EMAIL.map(e => e.part).join(' · ')}`;
      case 'write': return `${M.WRITING.minutes} minit untuk kedua-duanya
${M.WRITING.story.points} + ${M.WRITING.email.points} mata`;
    }
    return '';
  },
});
