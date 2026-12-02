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
      case 'ec': { const t = M.ecTally(M.clk(s, 'ec')); return `elektor: R ${t.R}   D ${t.D}   daripada ${M.EV_TOTAL}
${M.EV_WIN} untuk menang${t.R >= M.EV_WIN ? "   majoriti dicapai" : ''}`; }
      case 'steps': { const k = Math.min(Math.floor(M.stepAt(M.clk(s, 'steps'))), M.STEPS.length - 1), p = M.STEPS[k]; return `${p.yr}   ${p.k}\n${p.who}`; }
      case 'models': { const m = M.MODELS[M.modAt(M.clk(s, 'models')).k]; return `mengundi ${m.k}
“${m.how}”`; }
      case 'turnout': {
        if (page.lit === 'agebars') return `mengundi pada 2024: 18–24 ${pc(M.AGE[0][1])}   65–74 ${pc(M.AGE[5][1])}
semua warganegara ${pc(M.CPS_ALL)}`;
        const e = M.VEP[Math.min(Math.floor(M.turnK(M.clk(s, 'turnout'))), M.VEP.length - 1)];
        return `${e.y} ${e.pres ? 'presidential' : 'midterm'}: ${pc(e.v)}
purata ${pc(M.VEP_PRES)} dan ${pc(M.VEP_MID)}`;
      }
      case 'link': return `${M.LINKS.join(' · ')}
naik: tuntutan dan undi   turun: maklumat`;
      case 'realign': { const a = M.realAt(M.clk(s, 'realign')), e = M.ERAS[a.e], sd = M.SIDES[a.e]; return `${e.yr}: sistem ${e.sys} parti
${e.a} ${sd.filter(v => v === 0).length}   ${e.b} ${sd.filter(v => v === 1).length}   bebas ${sd.filter(v => v === 2).length}`; }
      case 'smd': return `undi: ${M.SMD.parties.map((p, j) => `${p} ${(100 * M.SMD_SHARE[j]).toFixed(0)}%`).join('   ')}
kerusi mengikut daerah ${M.SMD_SEATS.join('–')}   secara berkadar ${M.PR_SEATS.join('–')}`;
      case 'groups': return page.lit === 'network' ? `rangkaian isu: ${M.NET.length} jenis pemain
terbuka, berubah-ubah, sering berpecah` : "segi tiga besi\njawatankuasa · agensi · kumpulan berkepentingan";
      case 'house': { const e = M.INC[Math.min(Math.floor(M.incK(M.clk(s, 'house'))), M.INC.length - 1)]; return `${e.y}: ${pc(e.v)} dipilih semula
purata ${pc(M.INC_AVG)}`; }
      case 'money': return `kepada calon ≤ $${M.LIM.toCand.toLocaleString('en-US')} setiap pilihan raya
kepada super PAC: tiada had`;
      case 'media': return page.lit === 'gate' ? `${M.MEDIA.events} peristiwa → ${M.MEDIA.through} berita
penetapan agenda` : "banyak sumber, khalayak yang dipilih\nruang gema";
    }
    return '';
  },
});
