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
      case 'scale': { const S = M.SCALE, k = M.scaleAt(M.U(s, 'scale')).k; return `permintaan ${n0(S.demand[k])}/dtk
satu server besar ${n0(S.up[k])} · ${S.out[k]} server kecil`; }
      case 'doc': return `${M.DOCS.length} dokumen
medan: ${M.DOCS.fields.join(', ')}`;
      case 'kv': { const K = M.KV, i = Math.min(K.keys.length - 1, Math.floor(M.kvAt(M.U(s, 'kv')).k)); return `${K.keys[i]}
hash ${K.h[i]} mod ${K.buckets} = ${K.b[i]}`; }
      case 'graph': return `1 lompatan: ${M.G.h1.join(', ')}
2 lompatan: ${M.G.h2.join(', ')}`;
      case 'column': { const C = M.COL, h = M.colAt(M.U(s, 'column')).h; return `${h ? "penyimpanan kolom" : "penyimpanan baris"}
baca ${h ? C.mb(C.one) : C.mb(C.table)} MB`; }
      case 'spatial': return `diperiksa ${M.SP.checked} dari ${M.SP.n}
ditemukan ${M.SP.hits}`;
      case 'warehouse': { const a = M.whAt(M.U(s, 'warehouse')); return `malam ${Math.min(5, a.night + 1)}
${n0(M.WH.night)} baris per malam`; }
      case 'etl': return `${['extract', 'transform', 'load'][M.etlAt(M.U(s, 'etl')).stage]}
dimuat ${M.ETL.loaded.length} · ditolak ${M.ETL.rejected}`;
      case 'olap': { const k = M.olapAt(M.U(s, 'olap')).k; return ['cube', "irisan Q2", "rangkum per kuartal"][k] + `
total ${[M.CUBE.total, M.CUBE.sliceTotal, M.CUBE.total][k]} unit`; }
      case 'mining': return `${M.MINE.a} → ${M.MINE.b}
support ${pc(M.MINE.support)} · confidence ${pc(M.MINE.conf)}`;
      case 'shard': return `${M.SHARD.rows} baris · ${M.SHARD.nodes} server
masing-masing ${M.SHARD.rf} salinan`;
      case 'cap': { const a = M.capAt(M.U(s, 'cap')); return `${a.h ? "ketersediaan lebih dahulu" : "konsistensi lebih dahulu"}
A: x = ${a.a}   B: x = ${a.b}`; }
    }
    return '';
  },
});
