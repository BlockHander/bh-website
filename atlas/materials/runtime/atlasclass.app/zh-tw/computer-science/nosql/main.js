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
      case 'scale': { const S = M.SCALE, k = M.scaleAt(M.U(s, 'scale')).k; return `需求 ${n0(S.demand[k])}/s
一台大伺服器 ${n0(S.up[k])} · ${S.out[k]} 台小伺服器`; }
      case 'doc': return `${M.DOCS.length} 個文件
欄位：${M.DOCS.fields.join(', ')}`;
      case 'kv': { const K = M.KV, i = Math.min(K.keys.length - 1, Math.floor(M.kvAt(M.U(s, 'kv')).k)); return `${K.keys[i]}
哈湊 ${K.h[i]} mod ${K.buckets} = ${K.b[i]}`; }
      case 'graph': return `1 跳：${M.G.h1.join(', ')}
2 跳：${M.G.h2.join(', ')}`;
      case 'column': { const C = M.COL, h = M.colAt(M.U(s, 'column')).h; return `${h ? "欄式儲存" : "列式儲存"}
讀取 ${h ? C.mb(C.one) : C.mb(C.table)} MB`; }
      case 'spatial': return `已檢查 ${M.SP.checked} / ${M.SP.n}
找到 ${M.SP.hits}`;
      case 'warehouse': { const a = M.whAt(M.U(s, 'warehouse')); return `第 ${Math.min(5, a.night + 1)} 夜
每夜 ${n0(M.WH.night)} 列`; }
      case 'etl': return `${['extract', 'transform', 'load'][M.etlAt(M.U(s, 'etl')).stage]}
已載入 ${M.ETL.loaded.length} · 已拒絕 ${M.ETL.rejected}`;
      case 'olap': { const k = M.olapAt(M.U(s, 'olap')).k; return ['cube', "切片 Q2", "依季度上卷"][k] + `
總計 ${[M.CUBE.total, M.CUBE.sliceTotal, M.CUBE.total][k]} 件`; }
      case 'mining': return `${M.MINE.a} → ${M.MINE.b}
支持度 ${pc(M.MINE.support)} · 信賴度 ${pc(M.MINE.conf)}`;
      case 'shard': return `${M.SHARD.rows} 列 · ${M.SHARD.nodes} 台伺服器
每列 ${M.SHARD.rf} 份副本`;
      case 'cap': { const a = M.capAt(M.U(s, 'cap')); return `${a.h ? "可用性優先" : "一致性優先"}
A:x = ${a.a}   B:x = ${a.b}`; }
    }
    return '';
  },
});
