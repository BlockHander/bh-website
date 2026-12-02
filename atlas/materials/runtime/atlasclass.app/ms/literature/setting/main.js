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
      case 'contrast': { const u = M.U(s, 'contrast'); return `Catherine: ${u < 0.4 ? "di luar di tanah lapang" : u < 0.6 ? `${M.GRANGE_WEEKS} minggu di Grange` : "pulang, berubah"}
ribut dan liar · tempat berlindung dan adab`; }
      case 'nest': { const p = M.nestU(M.U(s, 'nest')), k = p.tier.filter(t => t > 0.6).length; return `di mana: ${k ? M.PLACES[k - 1] : '…'}
bila: ${p.lamps > 0.5 ? M.TIMES[2] : M.TIMES[1]}`; }
      case 'slope': return page.look.walk ? "menuruni bukit, pada waktu senja\ndari majlis ke rumah orang yang meninggal" : "di atas bukit kecil: keluarga Sheridan\ndi bawah: lorong";
      case 'usher': { const k = Math.min(Math.floor(M.usherU(M.U(s, 'usher')).go), M.USHER_MARKS); return `${k} daripada ${M.USHER_MARKS} frasa berfungsi
suasana: ${k < M.USHER_MARKS ? 'gathering' : 'gloom'}`; }
      case 'heath': { const t = M.heathT(M.U(s, 'heath')); return `${hm(t)} petang
langit ${Math.round(100 * M.skyB(t))}% · heath ${Math.round(100 * M.heathB(t))}%`; }
      case 'room': { const k = Math.min(Math.floor(M.roomU(M.U(s, 'room')).go + 0.2), M.ROOM.length); return k ? `${M.ROOM[k - 1].what}\n→ ${M.ROOM[k - 1].says}` : "bilik\n→ wanita di dalamnya"; }
      case 'tree': { const p = M.treeU(M.U(s, 'tree')); return p.view > 0.5 ? "di puncak\n“a vast and awesome world”" : `mendaki: ${Math.round(100 * p.climb)}%
okak, kemudian pain`; }
      case 'city': return M.U(s, 'city') < 0.5 ? `Wordsworth, ${M.POEM_YEARS.wordsworth}: fajar, dari jambatan
“A sight so touching in its majesty”` : `Blake, ${M.POEM_YEARS.blake}: tengah malam, di jalan
“Marks of weakness, marks of woe”`;
      case 'fog': return M.fogU(M.U(s, 'fog')).sym > 0.5 ? "kabus melambangkan\nkekeliruan mahkamah" : "“Fog everywhere”\npaling tebal di mahkamah";
      case 'woods': { const p = M.woodsU(M.U(s, 'woods')); return p.leave > 0.05 ? "“miles to go before I sleep”\njalan: tugas" : "“The darkest evening of the year”\nhutan: rehat"; }
      case 'stage': return "Trifles (1916), pembukaan\nlelaki: dapur api · wanita: pintu";
      case 'claim': { const p = M.claimU(M.U(s, 'claim')); return p.claim > 0.5 ? "butiran → fungsi → tuntutan\ntafsiran yang boleh dipertahankan" : `${Math.min(Math.floor(p.go), M.CLAIM_MARKS)} daripada ${M.CLAIM_MARKS} butiran dikumpulkan`; }
    }
    return '';
  },
});
