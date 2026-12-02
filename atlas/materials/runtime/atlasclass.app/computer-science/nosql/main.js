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
      case 'scale': { const S = M.SCALE, k = M.scaleAt(M.U(s, 'scale')).k; return `demand ${n0(S.demand[k])}/s\none big server ${n0(S.up[k])} · ${S.out[k]} small servers`; }
      case 'doc': return `${M.DOCS.length} documents\nfields: ${M.DOCS.fields.join(', ')}`;
      case 'kv': { const K = M.KV, i = Math.min(K.keys.length - 1, Math.floor(M.kvAt(M.U(s, 'kv')).k)); return `${K.keys[i]}\nhash ${K.h[i]} mod ${K.buckets} = ${K.b[i]}`; }
      case 'graph': return `1 hop: ${M.G.h1.join(', ')}\n2 hops: ${M.G.h2.join(', ')}`;
      case 'column': { const C = M.COL, h = M.colAt(M.U(s, 'column')).h; return `${h ? 'column store' : 'row store'}\nread ${h ? C.mb(C.one) : C.mb(C.table)} MB`; }
      case 'spatial': return `checked ${M.SP.checked} of ${M.SP.n}\nfound ${M.SP.hits}`;
      case 'warehouse': { const a = M.whAt(M.U(s, 'warehouse')); return `night ${Math.min(5, a.night + 1)}\n${n0(M.WH.night)} rows a night`; }
      case 'etl': return `${['extract', 'transform', 'load'][M.etlAt(M.U(s, 'etl')).stage]}\nloaded ${M.ETL.loaded.length} · rejected ${M.ETL.rejected}`;
      case 'olap': { const k = M.olapAt(M.U(s, 'olap')).k; return ['cube', 'slice Q2', 'roll up quarters'][k] + `\ntotal ${[M.CUBE.total, M.CUBE.sliceTotal, M.CUBE.total][k]} units`; }
      case 'mining': return `${M.MINE.a} → ${M.MINE.b}\nsupport ${pc(M.MINE.support)} · confidence ${pc(M.MINE.conf)}`;
      case 'shard': return `${M.SHARD.rows} rows · ${M.SHARD.nodes} servers\n${M.SHARD.rf} copies each`;
      case 'cap': { const a = M.capAt(M.U(s, 'cap')); return `${a.h ? 'availability first' : 'consistency first'}\nA: x = ${a.a}   B: x = ${a.b}`; }
    }
    return '';
  },
});
