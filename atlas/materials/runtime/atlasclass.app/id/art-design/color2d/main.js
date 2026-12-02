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
      case 'dims': { const d = M.dimsAt(M.U(s, 'dims')); return `rona ${d.sat < 0.02 ? "tidak ada (abu-abu)" : d.name} · tingkat nilai ${d.step.toFixed(1)} (${L(d.L)}) · saturasi ${pc(d.sat)}
yang sedang berubah: ${d.phase}`; }
      case 'wheel': { const k = M.cycle(s, 'wheel', 3).k, h = M.ofOrder(k).map(M.hue); return k === 2 ? `tersier: ${h.slice(0, 3).join(', ')},
${h.slice(3).join(', ')}` : `${M.ORDERS[k]}: ${h.join(', ')}\n${k ? "masing-masing dicampur dari dua warna primer di sampingnya" : "tidak dicampur dari rona lain (dalam model ini)"}`; }
      case 'scheme': { const x = M.schemeOf(s, (page.look.near || 0) > 0.5); return `${x.name}: ${x.at.map(M.hue).join(', ')}\n${x.at.length > 1 ? `paling jauh ${Math.max(...x.at.slice(1).map(i => M.steps(x.at[0], i)))} langkah (${Math.max(...x.at.slice(1).map(i => M.steps(x.at[0], i))) * M.DEG}°) dari merah` : "satu posisi: nilai gelap-terang dan saturasi yang bekerja"}`; }
      case 'tts': { const t = M.ttsAt(s), m = M.MIXES[t.row]; return `merah + ${pc(M.AMOUNTS[t.j])} ${m.adds}: ${L(M.MIX_L[t.row][t.j])}
${m.name.toLowerCase()}: ${m.does}`; }
      case 'mix': { const d = M.mixD(M.U(s, 'mix')); return `cahaya menambah: ${M.ADD.names.join(' + ')} = ${M.ADD.all}
tinta mengurangi: ${M.SUB.names.join(' + ')} = ${M.SUB.all}${M.allOn(d) ? '' : "   (cakram terpisah)"}`; }
      case 'temp': return "rona hangat maju · rona dingin mundur\nsetiap contoh warna sebenarnya ada di bidang gambar";
      case 'albers': { const two = (page.look.two || 0) > 0.5, g = M.ALB_L[two ? 1 : 0]; return `${two ? `dua abu-abu: ${L(g[0])} di atas hitam, ${L(g[1])} di atas putih` : `satu abu-abu: ${L(g[0])} di atas hitam dan di atas putih`}\n${M.bridgeU(M.U(s, 'albers')) > 0.5 ? "jembatan tersambung" : "jembatan terpisah"}`; }
      case 'grey': return `sebelum: ${M.BEFORE.map(p => Math.round(p.L)).join(', ')} (sebaran ${Math.round(M.spread(M.BEFORE))})
sesudah: ${M.AFTER.map(p => Math.round(p.L)).join(', ')} (sebaran ${Math.round(M.spread(M.AFTER))})`;
      case 'emph': return (page.look.uni || 0) > 0.5 ? "satu keluarga rona diulang: kesatuan\nsatu aksen hangat: penekanan" : "delapan warna netral, satu merah jenuh\nmerah itu titik fokusnya";
      case 'gamut': { const p = M.gamutDot(M.U(s, 'gamut')); return M.inside(M.CMYK, p) ? "di dalam RGB dan CMYK\ndicetak sama seperti terlihat" : "di dalam RGB, di luar CMYK\ndicetak sebagai warna terdekat yang bisa dicetak"; }
    }
    return '';
  },
});
