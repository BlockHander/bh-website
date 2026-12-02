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
      case 'scale': { const S = M.SCALE, k = M.scaleAt(M.U(s, 'scale')).k; return `需要 ${n0(S.demand[k])}/秒
大きなサーバー 1 台 ${n0(S.up[k])} · 小さなサーバー ${S.out[k]} 台`; }
      case 'doc': return `ドキュメント ${M.DOCS.length} 件
フィールド：${M.DOCS.fields.join(', ')}`;
      case 'kv': { const K = M.KV, i = Math.min(K.keys.length - 1, Math.floor(M.kvAt(M.U(s, 'kv')).k)); return `${K.keys[i]}
ハッシュ ${K.h[i]} mod ${K.buckets} = ${K.b[i]}`; }
      case 'graph': return `1 ホップ：${M.G.h1.join(', ')}
2 ホップ：${M.G.h2.join(', ')}`;
      case 'column': { const C = M.COL, h = M.colAt(M.U(s, 'column')).h; return `${h ? "列指向ストア" : "行指向ストア"}
読み取り ${h ? C.mb(C.one) : C.mb(C.table)} MB`; }
      case 'spatial': return `${M.SP.n} 件中 ${M.SP.checked} 件を確認
見つかった数 ${M.SP.hits}`;
      case 'warehouse': { const a = M.whAt(M.U(s, 'warehouse')); return `${Math.min(5, a.night + 1)} 夜目
1 晩に ${n0(M.WH.night)} 行`; }
      case 'etl': return `${['extract', 'transform', 'load'][M.etlAt(M.U(s, 'etl')).stage]}
ロード ${M.ETL.loaded.length} · 却下 ${M.ETL.rejected}`;
      case 'olap': { const k = M.olapAt(M.U(s, 'olap')).k; return ['cube', "Q2 を切り出す", "四半期に集約する"][k] + `
合計 ${[M.CUBE.total, M.CUBE.sliceTotal, M.CUBE.total][k]} 個`; }
      case 'mining': return `${M.MINE.a} → ${M.MINE.b}
支持度 ${pc(M.MINE.support)} · 確信度 ${pc(M.MINE.conf)}`;
      case 'shard': return `${M.SHARD.rows} 行 · サーバー ${M.SHARD.nodes} 台
各 ${M.SHARD.rf} 部のコピー`;
      case 'cap': { const a = M.capAt(M.U(s, 'cap')); return `${a.h ? "可用性を優先" : "一貫性を優先"}
A: x = ${a.a}   B: x = ${a.b}`; }
    }
    return '';
  },
});
