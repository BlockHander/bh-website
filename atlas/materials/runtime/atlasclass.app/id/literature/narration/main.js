// Chapter 4: narration, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: ['fp', 'lim', 'third', 'reader'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'cones': { const L = page.look, u = M.U(s, 'cones'), w = M.modeW(u, L.third ? M.CYCLE_3RD : M.CYCLE_ALL), k = L.fp ? 'fp' : L.lim ? 'lim' : Object.keys(w).reduce((a, b) => w[b] > w[a] ? b : a), m = M.MODES.find(x => x.key === k);
        return `${m.name}: ${m.who}
melihat ${m.sees}; mengetahui ${m.knows}`; }
      case 'voice': return "Poe menulis halamannya; narator mengucapkannya\nkepada sebuah “you” yang mengira ia gila";
      case 'speaker': { const a = M.manAt(M.U(s, 'speaker')); return `baris ${a.i + 1}: ${M.HARDY_MAN.lines[a.i]}
${M.MAN_BEATS[a.i]} ketukan${M.MAN_BEATS[a.i] > 1 ? 's' : ''} (${M.MAN_BEATS[a.i] - 1} tanda pisah${M.MAN_BEATS[a.i] === 2 ? '' : 'es'})`; }
      case 'distance': return page.look.reader ? "Jane, sepuluh tahun menikah, berpaling kepada pembaca" : `jarak: ${M.distName(M.distU(M.U(s, 'distance')))}
detail yang ditampilkan: ${Math.round(M.DETAILS * (1 - 0.85 * M.distU(M.U(s, 'distance'))))} dari ${M.DETAILS}`;
      case 'stream': return "satu aliran pikiran yang bersambung\nsekarang → Bourton → Peter Walsh → sekarang";
      case 'dial': { const k = M.dialStep(M.U(s, 'dial')); return `kata terbaca: ${k} dari ${M.TONE_WORDS.length}
nada: ${M.dialName(M.dialAt(M.U(s, 'dial')))}`; }
      case 'diction': { const u = M.U(s, 'diction'); return `kata-kata narator: ${M.tilesIn(u, M.DICTION.gilman.length)}
kata polos: ${M.tilesIn(u, M.DICTION.plain.length)}`; }
      case 'syntax': return `${M.SENTENCES} kalimat, ${M.CLAUSES.length} klausa, tanpa kata kerja utama
“fog” ${M.FOG_ALL} kali; ${M.FOG_OPEN} klausa dibuka dengannya`;
      case 'omit': { const a = M.dukeAt(M.U(s, 'omit')), d = M.DUKE[Math.max(a.k, 0)]; return `baris ${a.line} dari ${M.DUCHESS.lines.length}
tentang: ${d.name}`; }
      case 'gap': return `mengatakan: tenang
menunjukkan: ${M.agitIn(M.U(s, 'gap'))} dari ${M.AGIT_N} tanda gelisah`;
      case 'voices': { const i = M.ruinAt(M.U(s, 'voices')); return `baris ${i + 1}: ${M.RUINED_WHO[i] === 'friend' ? "sang teman" : '’Melia'}
teman ${M.RUIN_COUNT.friend} baris · ’Melia ${M.RUIN_COUNT.melia}`; }
      case 'shift': return "merah: sang anak lelaki, dahulu · biru: sang pria, sekarang\nilustrasi, bukan pengukuran";
    }
    return '';
  },
});
