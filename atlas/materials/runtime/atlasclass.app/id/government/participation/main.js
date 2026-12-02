// Chapter 5: political participation, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = v => `${v.toFixed(1)}%`;

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'ec': { const t = M.ecTally(M.clk(s, 'ec')); return `elektor: R ${t.R}   D ${t.D}   dari ${M.EV_TOTAL}
${M.EV_WIN} untuk menang${t.R >= M.EV_WIN ? "   mayoritas tercapai" : ''}`; }
      case 'steps': { const k = Math.min(Math.floor(M.stepAt(M.clk(s, 'steps'))), M.STEPS.length - 1), p = M.STEPS[k]; return `${p.yr}   ${p.k}\n${p.who}`; }
      case 'models': { const m = M.MODELS[M.modAt(M.clk(s, 'models')).k]; return `memilih ${m.k}
“${m.how}”`; }
      case 'turnout': {
        if (page.lit === 'agebars') return `memilih pada 2024: 18–24 ${pc(M.AGE[0][1])}   65–74 ${pc(M.AGE[5][1])}
seluruh warga negara ${pc(M.CPS_ALL)}`;
        const e = M.VEP[Math.min(Math.floor(M.turnK(M.clk(s, 'turnout'))), M.VEP.length - 1)];
        return `${e.y} ${e.pres ? 'presidential' : 'midterm'}: ${pc(e.v)}
rata-rata ${pc(M.VEP_PRES)} dan ${pc(M.VEP_MID)}`;
      }
      case 'link': return `${M.LINKS.join(' · ')}
ke atas: tuntutan dan suara   ke bawah: informasi`;
      case 'realign': { const a = M.realAt(M.clk(s, 'realign')), e = M.ERAS[a.e], sd = M.SIDES[a.e]; return `${e.yr}: sistem ${e.sys} partai
${e.a} ${sd.filter(v => v === 0).length}   ${e.b} ${sd.filter(v => v === 1).length}   independen ${sd.filter(v => v === 2).length}`; }
      case 'smd': return `suara: ${M.SMD.parties.map((p, j) => `${p} ${(100 * M.SMD_SHARE[j]).toFixed(0)}%`).join('   ')}
kursi menurut distrik ${M.SMD_SEATS.join('–')}   secara proporsional ${M.PR_SEATS.join('–')}`;
      case 'groups': return page.lit === 'network' ? `jaringan isu: ${M.NET.length} jenis pelaku
terbuka, berubah-ubah, sering terpecah` : "segitiga besi\ncomite · badan · kelompok kepentingan";
      case 'house': { const e = M.INC[Math.min(Math.floor(M.incK(M.clk(s, 'house'))), M.INC.length - 1)]; return `${e.y}: ${pc(e.v)} terpilih kembali
rata-rata ${pc(M.INC_AVG)}`; }
      case 'money': return `kepada kandidat ≤ $${M.LIM.toCand.toLocaleString('en-US')} per pemilu
kepada super PAC: tanpa batas`;
      case 'media': return page.lit === 'gate' ? `${M.MEDIA.events} peristiwa → ${M.MEDIA.through} berita
penentuan agenda` : "banyak sumber, audiens pilihan\nruang gema";
    }
    return '';
  },
});
