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
      case 'scale': { const S = M.SCALE, k = M.scaleAt(M.U(s, 'scale')).k; return `수요 ${n0(S.demand[k])}/s
큰 서버 한 대 ${n0(S.up[k])} · 작은 서버 ${S.out[k]}대`; }
      case 'doc': return `문서 ${M.DOCS.length}개
필드: ${M.DOCS.fields.join(', ')}`;
      case 'kv': { const K = M.KV, i = Math.min(K.keys.length - 1, Math.floor(M.kvAt(M.U(s, 'kv')).k)); return `${K.keys[i]}
해시 ${K.h[i]} mod ${K.buckets} = ${K.b[i]}`; }
      case 'graph': return `1홉: ${M.G.h1.join(', ')}
2홉: ${M.G.h2.join(', ')}`;
      case 'column': { const C = M.COL, h = M.colAt(M.U(s, 'column')).h; return `${h ? "열 저장소" : "행 저장소"}
${h ? C.mb(C.one) : C.mb(C.table)} MB 읽음`; }
      case 'spatial': return `${M.SP.n}개 중 ${M.SP.checked}개 확인
찾은 것 ${M.SP.hits}`;
      case 'warehouse': { const a = M.whAt(M.U(s, 'warehouse')); return `${Math.min(5, a.night + 1)}일째 밤
하룻밤 ${n0(M.WH.night)}행`; }
      case 'etl': return `${['extract', 'transform', 'load'][M.etlAt(M.U(s, 'etl')).stage]}
적재 ${M.ETL.loaded.length} · 거부 ${M.ETL.rejected}`;
      case 'olap': { const k = M.olapAt(M.U(s, 'olap')).k; return ['cube', "2분기 슬라이스", "분기를 합쳐 올리기"][k] + `
합계 ${[M.CUBE.total, M.CUBE.sliceTotal, M.CUBE.total][k]}개`; }
      case 'mining': return `${M.MINE.a} → ${M.MINE.b}
지지도 ${pc(M.MINE.support)} · 신뢰도 ${pc(M.MINE.conf)}`;
      case 'shard': return `${M.SHARD.rows}행 · 서버 ${M.SHARD.nodes}대
각각 ${M.SHARD.rf}개 복사본`;
      case 'cap': { const a = M.capAt(M.U(s, 'cap')); return `${a.h ? "가용성 우선" : "일관성 우선"}
A: x = ${a.a}   B: x = ${a.b}`; }
    }
    return '';
  },
});
