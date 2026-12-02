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
      case 'scale': { const S = M.SCALE, k = M.scaleAt(M.U(s, 'scale')).k; return `माँग ${n0(S.demand[k])}/s
एक बड़ा सर्वर ${n0(S.up[k])} · ${S.out[k]} छोटे सर्वर`; }
      case 'doc': return `${M.DOCS.length} दस्तावेज़
फ़ील्ड: ${M.DOCS.fields.join(', ')}`;
      case 'kv': { const K = M.KV, i = Math.min(K.keys.length - 1, Math.floor(M.kvAt(M.U(s, 'kv')).k)); return `${K.keys[i]}
हैश ${K.h[i]} mod ${K.buckets} = ${K.b[i]}`; }
      case 'graph': return `1 हॉप: ${M.G.h1.join(', ')}
2 हॉप: ${M.G.h2.join(', ')}`;
      case 'column': { const C = M.COL, h = M.colAt(M.U(s, 'column')).h; return `${h ? "स्तंभ संग्रह" : "पंक्ति संग्रह"}
पढ़ा ${h ? C.mb(C.one) : C.mb(C.table)} MB`; }
      case 'spatial': return `${M.SP.n} में से ${M.SP.checked} जाँचे
मिले ${M.SP.hits}`;
      case 'warehouse': { const a = M.whAt(M.U(s, 'warehouse')); return `रात ${Math.min(5, a.night + 1)}
प्रति रात ${n0(M.WH.night)} पंक्तियाँ`; }
      case 'etl': return `${['extract', 'transform', 'load'][M.etlAt(M.U(s, 'etl')).stage]}
लोड ${M.ETL.loaded.length} · अस्वीकृत ${M.ETL.rejected}`;
      case 'olap': { const k = M.olapAt(M.U(s, 'olap')).k; return ['cube', "टुकड़ा Q2", "तिमाहियों का सार"][k] + `
कुल ${[M.CUBE.total, M.CUBE.sliceTotal, M.CUBE.total][k]} इकाइयाँ`; }
      case 'mining': return `${M.MINE.a} → ${M.MINE.b}
समर्थन ${pc(M.MINE.support)} · विश्वास ${pc(M.MINE.conf)}`;
      case 'shard': return `${M.SHARD.rows} पंक्तियाँ · ${M.SHARD.nodes} सर्वर
हर एक की ${M.SHARD.rf} प्रतियाँ`;
      case 'cap': { const a = M.capAt(M.U(s, 'cap')); return `${a.h ? "उपलब्धता पहले" : "संगतता पहले"}
A: x = ${a.a}   B: x = ${a.b}`; }
    }
    return '';
  },
});
