// Chapter 12: beyond relational databases (IB Computer Science A3.4, HL), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const n0 = M.N0, f2 = v => v.toFixed(2), pc = v => `${Math.round(v * 100)}%`;
startBook({
  no: 12, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'title': return `shape: ${M.SHAPES[M.titleAt(M.U(s, 'title')).k]}`;
      case 'scale': { const S = M.SCALE, k = M.scaleAt(M.U(s, 'scale')).k; return `nhu cầu ${n0(S.demand[k])}/s
một máy chủ lớn ${n0(S.up[k])} · ${S.out[k]} máy chủ nhỏ`; }
      case 'doc': return `${M.DOCS.length} tài liệu
trường: ${M.DOCS.fields.join(', ')}`;
      case 'kv': { const K = M.KV, i = Math.min(K.keys.length - 1, Math.floor(M.kvAt(M.U(s, 'kv')).k)); return `${K.keys[i]}
hash ${K.h[i]} mod ${K.buckets} = ${K.b[i]}`; }
      case 'graph': return `1 bước nhảy: ${M.G.h1.join(', ')}
2 bước nhảy: ${M.G.h2.join(', ')}`;
      case 'column': { const C = M.COL, h = M.colAt(M.U(s, 'column')).h; return `${h ? "lưu trữ theo cột" : "lưu trữ theo hàng"}
đọc ${h ? C.mb(C.one) : C.mb(C.table)} MB`; }
      case 'spatial': return `đã kiểm tra ${M.SP.checked} trên ${M.SP.n}
tìm thấy ${M.SP.hits}`;
      case 'warehouse': { const a = M.whAt(M.U(s, 'warehouse')); return `đêm ${Math.min(5, a.night + 1)}
${n0(M.WH.night)} hàng mỗi đêm`; }
      case 'etl': return `${['extract', 'transform', 'load'][M.etlAt(M.U(s, 'etl')).stage]}
đã nạp ${M.ETL.loaded.length} · bị từ chối ${M.ETL.rejected}`;
      case 'olap': { const k = M.olapAt(M.U(s, 'olap')).k; return ['cube', "cắt lát Q2", "gộp các quý"][k] + `
tổng ${[M.CUBE.total, M.CUBE.sliceTotal, M.CUBE.total][k]} đơn vị`; }
      case 'mining': return `${M.MINE.a} → ${M.MINE.b}
độ hỗ trợ ${pc(M.MINE.support)} · độ tin cậy ${pc(M.MINE.conf)}`;
      case 'shard': return `${M.SHARD.rows} hàng · ${M.SHARD.nodes} máy chủ
mỗi hàng ${M.SHARD.rf} bản sao`;
      case 'cap': { const a = M.capAt(M.U(s, 'cap')); return `${a.h ? "ưu tiên tính sẵn sàng" : "ưu tiên tính nhất quán"}
A: x = ${a.a}   B: x = ${a.b}`; }
    }
    return '';
  },
});
