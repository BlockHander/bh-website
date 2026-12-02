// Chapter 3: color, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${Math.round(100 * x)}%`, L = x => `L* ${Math.round(x)}`;

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: ['near', 'two', 'uni'], clock0: 0.6,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'dims': { const d = M.dimsAt(M.U(s, 'dims')); return `rona ${d.sat < 0.02 ? "tiada (kelabu)" : d.name} · langkah nilai ${d.step.toFixed(1)} (${L(d.L)}) · ketepuan ${pc(d.sat)}
sedang berubah: ${d.phase}`; }
      case 'wheel': { const k = M.cycle(s, 'wheel', 3).k, h = M.ofOrder(k).map(M.hue); return k === 2 ? `tertier: ${h.slice(0, 3).join(', ')},
${h.slice(3).join(', ')}` : `${M.ORDERS[k]}: ${h.join(', ')}\n${k ? "setiap satu dicampur daripada dua warna primer di sebelahnya" : "tidak dicampur daripada rona lain (dalam model ini)"}`; }
      case 'scheme': { const x = M.schemeOf(s, (page.look.near || 0) > 0.5); return `${x.name}: ${x.at.map(M.hue).join(', ')}\n${x.at.length > 1 ? `paling jauh ${Math.max(...x.at.slice(1).map(i => M.steps(x.at[0], i)))} langkah (${Math.max(...x.at.slice(1).map(i => M.steps(x.at[0], i))) * M.DEG}°) dari merah` : "satu kedudukan: nilai dan ketepuan yang melakukan kerja"}`; }
      case 'tts': { const t = M.ttsAt(s), m = M.MIXES[t.row]; return `merah + ${pc(M.AMOUNTS[t.j])} ${m.adds}: ${L(M.MIX_L[t.row][t.j])}
${m.name.toLowerCase()}: ${m.does}`; }
      case 'mix': { const d = M.mixD(M.U(s, 'mix')); return `cahaya menambah: ${M.ADD.names.join(' + ')} = ${M.ADD.all}
dakwat menolak: ${M.SUB.names.join(' + ')} = ${M.SUB.all}${M.allOn(d) ? '' : "   (cakera dipisahkan)"}`; }
      case 'temp': return "rona panas maju · rona sejuk undur\nsetiap petak warna sebenarnya berada pada satah gambar";
      case 'albers': { const two = (page.look.two || 0) > 0.5, g = M.ALB_L[two ? 1 : 0]; return `${two ? `dua kelabu: ${L(g[0])} pada hitam, ${L(g[1])} pada putih` : `satu kelabu: ${L(g[0])} pada hitam dan pada putih`}\n${M.bridgeU(M.U(s, 'albers')) > 0.5 ? "jambatan bercantum" : "jambatan terpisah"}`; }
      case 'grey': return `sebelum: ${M.BEFORE.map(p => Math.round(p.L)).join(', ')} (sebaran ${Math.round(M.spread(M.BEFORE))})
selepas: ${M.AFTER.map(p => Math.round(p.L)).join(', ')} (sebaran ${Math.round(M.spread(M.AFTER))})`;
      case 'emph': return (page.look.uni || 0) > 0.5 ? "satu keluarga rona diulang: kesatuan\nsatu aksen panas: penekanan" : "lapan warna neutral, satu merah tepu\nmerah ialah titik fokus";
      case 'gamut': { const p = M.gamutDot(M.U(s, 'gamut')); return M.inside(M.CMYK, p) ? "dalam RGB dan CMYK\ntercetak seperti yang dilihat" : "dalam RGB, di luar CMYK\ntercetak sebagai warna terdekat yang boleh dicetak"; }
    }
    return '';
  },
});
