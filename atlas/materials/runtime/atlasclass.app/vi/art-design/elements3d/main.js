// Chapter 1: the elements of 3-D design, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const { pc } = M;

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'round': return `người xem ở ${Math.round(M.viewAz(M.U(s, 'round')))}° quanh khối
tấm phù điêu: chỉ nhìn được từ phía trước`;
      case 'line': { const l = M.lineU(M.U(s, 'line')); return `nét thật: đã vẽ ${pc(l.head - l.tail)} của sợi dây
nét ngầm: ${M.LINE.beads} hạt mà mắt nối lại`; }
      case 'plane': { const u = M.U(s, 'plane'); return `nếp gấp: ${Math.round(M.foldDeg(u))}° dọc theo nếp
rãnh: ${pc(M.slotU(u))} đã khớp`; }
      case 'form': return `thể tích được bao: ${Math.round(M.FORM_VOL * M.formFill(M.U(s, 'form'))).toLocaleString('en-US')} trên ${M.FORM_VOL.toLocaleString('en-US')} cm³`;
      case 'mass': { const z = M.cutZ(M.clk(s, 'mass')); return `cắt vào ${Math.round(z)} cm: đặc 100%, khung ${pc(M.frameSection(z))} vật liệu
tổng khung: ${M.FRAME_VOL} cm³, bằng ${pc(M.FRAME_SHARE)} của khối đặc`; }
      case 'space': { const w = M.voidW(M.U(s, 'space')); return `khoảng rỗng vuông ${w.toFixed(1)} cm trong khối ${M.SPACE.side} cm
chiếm chỗ ${pc(1 - M.voidShare(w))} · không chiếm chỗ ${pc(M.voidShare(w))} của mặt trước`; }
      case 'layer': { const k = M.layersDown(M.U(s, 'layer')); return `${k} trên ${M.LAYER.n} lớp · cao ${k * M.LAYER.th} mm`; }
      case 'texture': { const x = M.stylusX(M.clk(s, 'texture')); return `kim dò đi được ${Math.round(x)} mm: cao ${M.texH(x).toFixed(1)} mm
${x < M.TEX_W ? "chất cảm thật: sờ thấy được" : "chất cảm ngầm: chỉ nhìn thấy"}`; }
      case 'value': { const a = Math.round(M.faceAz(M.clk(s, 'value'))); return `mặt A lệch ${M.faceOff(a)}° so với ánh sáng: sắc độ ${pc(M.faceValue(a))}
màu cục bộ không đổi`; }
      case 'opacity': { const o = M.wallOpacity(M.clk(s, 'opacity')); return `các thành đục ${pc(o)}
${M.opaWord(o)}`; }
      case 'time': return `cánh quạt: ${M.TIME.vane} s một vòng
băng: còn lại ${pc(M.iceLeft(M.U(s, 'time')))}`;
      case 'sampler': { const k = M.sampleAt(s); return `${k + 1} trên ${M.ELEMENTS.length}: ${M.ELEMENTS[k]}`; }
    }
    return '';
  },
});
