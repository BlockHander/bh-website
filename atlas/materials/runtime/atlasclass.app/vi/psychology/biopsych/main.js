// Chapter 1: biological bases of behavior, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const mv = v => `${v < 0 ? '−' : v > 0 ? '+' : ''}${Math.abs(Math.round(v))} mV`;
const pc = x => `${Math.round(100 * x)}%`;

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: ['cut'], clock0: 1.2,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'neuron': { const t = Math.min(Math.max(M.tmsAt(M.U(s, 'neuron')), 0), M.T.span); return `${t.toFixed(1)} ms: ${mv(M.vAt(t))}
ngưỡng ${mv(M.AP.thresh)} · nghỉ ${mv(M.AP.rest)}`; }
      case 'twins': return `gene chung: sinh đôi cùng trứng 100%, sinh đôi khác trứng 50%, con nuôi 0%
tương quan giả định`;
      case 'select': { const k = Math.max(M.selShown(M.U(s, 'select')), 1); return `thế hệ ${k - 1}: ${M.SELN[k - 1]} trên ${M.SEL.row} mang đặc điểm này (${pc(M.SELP[k - 1])})
giả định: người mang đặc điểm này sinh nhiều gấp đôi con cái`; }
      case 'tree': { const l = M.LEAVES[M.cycle(s, 'tree', M.LEAVES.length).k]; return M.pathTo(l).map(k => M.NS[k].name).join(' → '); }
      case 'heart': { const u = M.U(s, 'heart'); return `${Math.round(M.hrAt(u))} nhịp mỗi phút
${M.hrPhase(u)} (giả định)`; }
      case 'synapse': return M.synStep(M.U(s, 'synapse'));
      case 'drugs': return "chất chủ vận: bắt chước · chất đối kháng: chặn\nchất ức chế tái hấp thu: giữ nó lại trong khe";
      case 'hormones': { const g = M.GLANDS[M.cycle(s, 'hormones', M.GLANDS.length).k]; return `${g.name} → ${g.hormone}
hormone: chậm, lan rộng, kéo dài`; }
      case 'brain': { const cut = (page.look.cut || 0) > 0.5, a = cut ? M.INNER[M.cycle(s, 'brainIn', M.INNER.length).k] : M.CORTEX[M.cycle(s, 'brainCx', M.CORTEX.length).k]; return `${a.name}\n${a.does}`; }
      case 'split': { const p = M.splitU(M.U(s, 'split')); return `thể chai ${p.cut ? 'cut' : 'intact'}
${p.cut ? `không nói được gì; tay trái tìm thấy ${M.WORD}` : `nói “${M.WORD}”`}`; }
      case 'circadian': { const h = M.hourAt(M.U(s, 'circadian')); return `${M.clockStr(h)}
độ tỉnh táo ${pc(M.alertAt(h))} · melatonin ${pc(M.melAt(h))} (minh họa)`; }
      case 'hypno': { const h = M.nightH(M.U(s, 'hypno')), k = M.stageAt(h); return `${Math.floor(h)} giờ ${String(Math.floor((h % 1) * 60)).padStart(2, '0')} phút: ${M.EEG[k].name}
${M.EEG[k].wave}`; }
      case 'thresh': { const u = M.U(s, 'thresh'), x = M.threshX(u), w = M.weberW(u); return `cường độ ${x.toFixed(1)}: phát hiện được trong ${Math.round(M.detect(x))}% số lần thử
đang giữ ${Math.round(w)} g: nhận ra thay đổi ${M.jnd(w).toFixed(1)} g`; }
      case 'eye': { const nm = M.nmAt(M.U(s, 'eye')); return `${Math.round(nm)} nm   ${M.CONES.map(c => `${c.key} ${pc(M.coneAt(c, nm))}`).join('  ')}
não đọc tỉ lệ của cả ba`; }
      case 'cochlea': { const f = M.TONES[M.cycle(s, 'cochlea', M.TONES.length).k]; return `${f.toLocaleString('en-US')} Hz đạt đỉnh tại ${pc(M.placeOf(f))} quãng đường từ đỉnh đến đáy
dải nghe ${M.HEAR[0]}–${M.HEAR[1].toLocaleString('en-US')} Hz`; }
      case 'gate': return M.gateU(M.U(s, 'gate')) < 0.5 ? "cổng mở\ntín hiệu đau đến được não" : "sợi cảm giác chạm hoạt động: cổng đóng\nít tín hiệu đau đi qua hơn";
    }
    return '';
  },
});
