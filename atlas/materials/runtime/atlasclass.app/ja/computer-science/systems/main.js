// Chapter 4: computer systems and networks, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 1) => x.toFixed(n);
const t = (s, k) => M.T(s, k);

startBook({
  no: 4, PAGES, PLATES, equations: false, clock0: 8.2,
  lookKeys: ['grow'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'packets': { const c = t(s, 'packets'), got = M.ORDER.filter(i => M.ARRIVE[i] <= c).map(i => i + 1); return `送信 ${M.SENT.filter(x => x <= c).length} / ${M.CHUNKS.length}
到着 ${got.length ? got.join(' ') : '—'}`; }
      case 'devices': { const d = M.devicesAt(t(s, 'devices')); return d.plate > 0.5 ? "ネットワーク：コンピューティングシステムの一種" : d.links > 0.5 ? `デバイス${M.DEVICES.length}台、リンク${M.DEV_LINKS.length}本` : `コンピューティングデバイス${M.DEVICES.length}台`; }
      case 'routing': { const r = M.routingAt(t(s, 'routing')); return `経路 ${r.k + 1} / ${M.PATHS1.length}：${M.pathText(r.p)}
${r.p.length - 1}ホップ`; }
      case 'bw': { const c = t(s, 'bw'); return `${M.BW.wide} Mbps：${M.received(M.BW.wide, c)} / ${M.BW.file} Mb   ${M.BW.narrow} Mbps：${M.received(M.BW.narrow, c)} / ${M.BW.file} Mb
時間 ${f(c)} s`; }
      case 'internet': { const g = (page.look.grow || 0) > 0.5, r = g ? M.ROUTE2N : M.ROUTE2; return `デバイス${M.DEVICES2(g ? M.NET2 : M.NET2_OLD)}台
スマートフォンから${g ? "新しいネットワークのセンサー" : "学校のサーバ"}：${r.length - 1}ホップ`; }
      case 'packet': { const p = M.packetAt(t(s, 'packet')); return `パケット ${Math.min(p.k, M.CHUNKS.length)} / ${M.CHUNKS.length} 作成
ヘッダ：宛先、送信元、番号`; }
      case 'tcp': { const c = t(s, 'tcp'); return `TCP：${c >= M.TCP_DONE ? `${f(M.TCP_DONE)} s で全${M.TU.n}個が順番どおりに到着` : "すべてのパケットを待っている"}
UDP：${c >= M.UDP_DONE ? `${f(M.UDP_DONE)} s で ${M.TU.n - 1} / ${M.TU.n}` : "届いた順に渡している"}`; }
      case 'web': { const w = M.webAt(t(s, 'web')); return w.page2 > 0.5 ? "HTTPレスポンスが到着：ページ2" : w.res > 0 ? "HTTPレスポンス：ページ" : w.req > 0 ? "ページ2へのHTTPリクエスト" : "ページ1を表示中"; }
      case 'fault': { const c = t(s, 'fault'), down = M.failed(c); return `${down ? `リンク${M.FAIL.link.replace('-', '–')}が故障` : "すべてのリンクが正常"}\nroute ${M.pathText(down ? M.ROUTE4F : M.ROUTE4)}`; }
      case 'redund': { const r = M.redundAt(t(s, 'redund')), G = r.side ? M.NETR : M.NETL; return `リンク${r.side ? 'more' : 'fewer'}本：${r.link.replace('-', '–')}本が停止
AからB ${M.connected(G, 'A', 'B', [r.link]) ? "接続されたまま" : "切断"}`; }
      case 'par': { const x = Math.min(M.parAt(t(s, 'par')).x, M.SEQ_TIME); return `時間 ${Math.round(x)} s
逐次 ${M.SEQ_TIME} s   並列 ${M.PAR3} s   高速化率 ${f(M.speedup(M.SEQ_TIME, M.PAR3), 2)}`; }
      case 'speed': { const k = M.spAt(t(s, 'speed')).n; const sp = `高速化率 ${M.SP_ONE} ÷ ${M.spTime(k)} = ${f(M.SP_ONE / M.spTime(k), 2)}`; return k > 1 ? `${k} 個のプロセッサ: ${M.spTime(k)} 秒
${sp}` : `1 個のプロセッサ: ${M.spTime(k)} 秒
${sp}`; }
      case 'dist': return `コンピュータ1台 ${M.DIST.one} 時間
コンピュータ${M.DIST.parts}台 ${M.DIST.each} 時間 + 結果の統合 ${M.DIST.combine} 時間 = ${M.DIST.total} 時間`;
    }
    return '';
  },
});
export const PRACTICE = {};
