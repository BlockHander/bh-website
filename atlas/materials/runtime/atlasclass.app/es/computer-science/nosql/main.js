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
      case 'scale': { const S = M.SCALE, k = M.scaleAt(M.U(s, 'scale')).k; return `demanda ${n0(S.demand[k])}/s
un servidor grande ${n0(S.up[k])} · ${S.out[k]} servidores pequeños`; }
      case 'doc': return `${M.DOCS.length} documentos
campos: ${M.DOCS.fields.join(', ')}`;
      case 'kv': { const K = M.KV, i = Math.min(K.keys.length - 1, Math.floor(M.kvAt(M.U(s, 'kv')).k)); return `${K.keys[i]}
hash ${K.h[i]} mod ${K.buckets} = ${K.b[i]}`; }
      case 'graph': return `1 salto: ${M.G.h1.join(', ')}
2 saltos: ${M.G.h2.join(', ')}`;
      case 'column': { const C = M.COL, h = M.colAt(M.U(s, 'column')).h; return `${h ? "almacén por columnas" : "almacén por filas"}
leídos ${h ? C.mb(C.one) : C.mb(C.table)} MB`; }
      case 'spatial': return `revisados ${M.SP.checked} de ${M.SP.n}
encontrados ${M.SP.hits}`;
      case 'warehouse': { const a = M.whAt(M.U(s, 'warehouse')); return `noche ${Math.min(5, a.night + 1)}
${n0(M.WH.night)} filas por noche`; }
      case 'etl': return `${['extract', 'transform', 'load'][M.etlAt(M.U(s, 'etl')).stage]}
cargadas ${M.ETL.loaded.length} · rechazadas ${M.ETL.rejected}`;
      case 'olap': { const k = M.olapAt(M.U(s, 'olap')).k; return ['cube', "rebanada del T2", "consolidar trimestres"][k] + `
total ${[M.CUBE.total, M.CUBE.sliceTotal, M.CUBE.total][k]} unidades`; }
      case 'mining': return `${M.MINE.a} → ${M.MINE.b}
soporte ${pc(M.MINE.support)} · confianza ${pc(M.MINE.conf)}`;
      case 'shard': return `${M.SHARD.rows} filas · ${M.SHARD.nodes} servidores
${M.SHARD.rf} copias cada una`;
      case 'cap': { const a = M.capAt(M.U(s, 'cap')); return `${a.h ? "primero la disponibilidad" : "primero la consistencia"}
A: x = ${a.a}   B: x = ${a.b}`; }
    }
    return '';
  },
});
