// Chapter 1: families and communities, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'map': { const k = M.regionNow(M.U(s, 'map')); return `Jepang: sekitar ${M.PEOPLE} juta orang
${k < 0 ? "wilayah menyala bergantian" : `${M.REGIONS[k].name}: ${M.REGIONS[k].ja}`}`; }
      case 'ppp': { const p = M.pppU(M.U(s, 'ppp')); return p.back > 0.5 || p.a < 0.5 ? "produk · praktik · perspektif" : p.c > 0.5 ? "perspektif: mengapa mereka melakukannya" : p.b > 0.5 ? "praktik: apa yang mereka lakukan" : "produk: apa yang mereka buat"; }
      case 'scripts': { const k = M.turn(s, 'scripts', M.SCRIPTS.length).k; return `${M.SCRIPTS[k].name}: ${M.SCRIPTS[k].ja}\n${M.SCRIPT.filter(w => w.s === M.SCRIPTS[k].key).map(w => w.w).join(' · ')}`; }
      case 'read': { const p = M.readU(M.U(s, 'read')); return `tujuan: kalimat ${M.LETTER.main + 1}
${p.det > 0.5 && p.back < 0.5 ? `rincian: kalimat ${M.LETTER.details[0] + 1}–${M.LETTER.details.at(-1) + 1}` : "rincian: apa yang disampaikannya"}`; }
      case 'gomi': { const d = Math.min(Math.floor(7 * M.smooth(0.02, 0.88, M.U(s, 'gomi'))), 6), g = M.GOMI.find(x => x.day === d); return `${M.DAYS_EN[d]} (${M.DAYS[d]})\n${g ? `${g.en}: dikeluarkan sebelum pukul ${M.BY}:00` : "tidak ada pengumpulan"}`; }
      case 'chart': return `${M.SURVEY.n.toLocaleString('en-US')} siswa (hipotetis)
${M.SURVEY.rows[M.CHART_KEY][1]}: ${M.SURVEY.rows[M.CHART_KEY][2]}%`;
      case 'order': { const k = M.turn(s, 'order', M.ORDERS.length).k; return `${M.ORDERS[k].map(c => M.SENT[c].w + (M.SENT[c].p || '')).join('')}
verba tetap di akhir`; }
      case 'waga': { const w = M.WAGA[M.wagaU(M.U(s, 'waga')).k]; return `${w.q} → ${w.a.join('')}\n${w.en}`; }
      case 'family': return M.familyU(M.U(s, 'family')).soto > 0.5 ? "keluarga orang lain (soto)\nお母さん, お父さん …" : "keluargaku (uchi)\n母, 父 …";
      case 'suki': { const p = M.sukiU(M.U(s, 'suki')), g = M.SUKI[p.swap > 0.5 && p.back < 0.5 ? 1 : 0]; return `${g.words.join('')}\n${g.en}`; }
      case 'gap': { const p = M.gapU(M.U(s, 'gap')); return p.fill > 0.5 && p.back < 0.5 ? `${M.GAP.missing} → ${M.GAP.fill.join('')}
kalimat berlanjut` : `tidak ada kata untuk “${M.GAP.missing}”
jelaskan saja`; }
      case 'mora': { const m = M.MORA[M.turn(s, 'mora', M.MORA.length).k]; return `${m.a.join('')} ${m.a.length} ketukan · ${m.b.join('')} ${m.b.length}
${m.why}`; }
      case 'qa': return `soal ${M.qaU(M.U(s, 'qa')).k + 1} dari ${M.QA.qs.length}
didengar ${M.QA.plays} kali · ${M.QA.seconds} detik untuk menjawab`;
      case 'sets': return `${M.EXAM.sets} set × ${M.EXAM.per} soal
menyimak ${M.EXAM.listening.n} · membaca ${M.EXAM.reading.n}`;
    }
    return '';
  },
});
