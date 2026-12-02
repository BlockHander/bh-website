// Chapter 2: setting, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const hm = m => { const t = 210 + m; return `${Math.floor(t / 60) % 12 || 12}:${String(Math.round(t % 60)).padStart(2, '0')}`; };

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: ['walk'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'contrast': { const u = M.U(s, 'contrast'); return `Catherine: ${u < 0.4 ? "di luar sana di tanah berawa" : u < 0.6 ? `${M.GRANGE_WEEKS} minggu di Grange` : "pulang, telah berubah"}
badai dan keliaran · perlindungan dan tata krama`; }
      case 'nest': { const p = M.nestU(M.U(s, 'nest')), k = p.tier.filter(t => t > 0.6).length; return `di mana: ${k ? M.PLACES[k - 1] : '…'}
kapan: ${p.lamps > 0.5 ? M.TIMES[2] : M.TIMES[1]}`; }
      case 'slope': return page.look.walk ? "menuruni bukit, saat senja\ndari pesta ke rumah orang yang meninggal" : "di atas tanjakan: keluarga Sheridan\ndi bawah: gang";
      case 'usher': { const k = Math.min(Math.floor(M.usherU(M.U(s, 'usher')).go), M.USHER_MARKS); return `${k} dari ${M.USHER_MARKS} frasa bekerja
suasana: ${k < M.USHER_MARKS ? 'gathering' : 'gloom'}`; }
      case 'heath': { const t = M.heathT(M.U(s, 'heath')); return `pukul ${hm(t)} sore
langit ${Math.round(100 * M.skyB(t))}% · heath ${Math.round(100 * M.heathB(t))}%`; }
      case 'room': { const k = Math.min(Math.floor(M.roomU(M.U(s, 'room')).go + 0.2), M.ROOM.length); return k ? `${M.ROOM[k - 1].what}\n→ ${M.ROOM[k - 1].says}` : "ruangannya\n→ perempuan di dalamnya"; }
      case 'tree': { const p = M.treeU(M.U(s, 'tree')); return p.view > 0.5 ? "di puncak\n“a vast and awesome world”" : `mendaki: ${Math.round(100 * p.climb)}%
pohon ek, lalu pinus`; }
      case 'city': return M.U(s, 'city') < 0.5 ? `Wordsworth, ${M.POEM_YEARS.wordsworth}: fajar, dari jembatan
“A sight so touching in its majesty”` : `Blake, ${M.POEM_YEARS.blake}: tengah malam, di jalan-jalan
“Marks of weakness, marks of woe”`;
      case 'fog': return M.fogU(M.U(s, 'fog')).sym > 0.5 ? "kabut melambangkan\nkebingungan pengadilan" : "“Fog everywhere”\npaling pekat di pengadilan";
      case 'woods': { const p = M.woodsU(M.U(s, 'woods')); return p.leave > 0.05 ? "“miles to go before I sleep”\njalan: kewajiban" : "“The darkest evening of the year”\nhutan: istirahat"; }
      case 'stage': return "Trifles (1916), pembukaan\npara pria: kompor · para perempuan: pintu";
      case 'claim': { const p = M.claimU(M.U(s, 'claim')); return p.claim > 0.5 ? "detail → fungsi → klaim\nsebuah interpretasi yang dapat dipertahankan" : `${Math.min(Math.floor(p.go), M.CLAIM_MARKS)} dari ${M.CLAIM_MARKS} detail terkumpul`; }
    }
    return '';
  },
});
