// Chapter 4 of AP Networking: managing our global connections, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);

startBook({
  no: 4, PAGES, PLATES, equations: false, clock0: 5.2,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'open': { const o = M.openAt(t(s, 'open')); return `${o.back > 0 ? "承認が戻ってくる" : o.out > 0 ? "決済リクエストが出ていく" : "レジで"}
片道 ${M.ROUTE0.length - 1} ホップ`; }
      case 'cia': { const c = M.ciaAt(t(s, 'cia')); return c.on > 0.5 ? (c.k === 3 ? "C、I、Aすべてが侵害された" : `${M.CIA[c.k].name} compromised`) : "C、I、Aは無事"; }
      case 'outage': { const o = M.outageAt(t(s, 'outage')); return `障害 ${M.clock(o.start)}～${M.clock(o.start + M.OUT.len)}
${M.TX_DAY} 件中 ${M.missed(o.start)} 件の決済が失敗`; }
      case 'address': { const a = M.addressAt(t(s, 'address')); return `${M.ADDR_STEPS[a.k][0]}: ${M.ADDR_STEPS[a.k][1].replace('; ', ';\n')}`; }
      case 'proto': { const c = t(s, 'proto'); return `TCP：${c >= M.TCP_DONE ? `${M.TU.n} 件すべて到達` : c >= M.TCP_RESEND ? `resending ${M.TU.lost + 1}` : "送信し、確認応答を追跡している"}
UDP：${c >= M.UDP_DONE ? `${M.TU.n} 個中 ${M.TU.n - 1} 個が到達` : "送信のみで、確認応答なし"}`; }
      case 'osi': { const o = M.osiAt(t(s, 'osi')); return `OSI参照モデル 第${o.layer}層 · ${M.OSI[o.layer - 1][1]}：${M.OSI[o.layer - 1][2]}
TCP/IP：${M.tcpipOf(o.layer)}`; }
      case 'trouble': { const r = M.troubleAt(t(s, 'trouble')); return `${M.APPROACH[r.k][0]}：${M.TLAYERS[r.seen[r.i]][0].toLowerCase()} を確認中
${r.found ? `${r.seen.length} 回の確認で障害を発見` : `check ${r.i + 1}`}`; }
      case 'cli': { const c = M.cliAt(t(s, 'cli')), S = M.SESSION[c.k]; return `$ ${S.c}
作業ディレクトリ ${c.move > 0.5 ? S.after : S.before}`; }
      case 'sftp': { const f = M.sftpAt(t(s, 'sftp')); return `${M.SFTP.host} へSSH、ポート ${M.SFTP.port}
${f.put > 0 ? `put ${M.SFTP.put}：アップロード` : f.get > 0 ? `get ${M.SFTP.get}：ダウンロード` : 'connecting'}`; }
      case 'nat': { const n = M.natAt(t(s, 'nat')); return n.back > 0 ? `${M.NAT.pub} への応答
${M.NAT.priv} に変換` : `${M.NAT.priv} から
${M.NAT.pub} に書き換え`; }
      case 'rtable': { const r = M.rtableAt(t(s, 'rtable')), b = r.jam ? M.BEST_JAM : M.BEST; return `${r.jam ? "R3～R5が混雑" : "すべてのリンクが空いている"}
経路 ${b.p.join(' → ')}、メトリック ${b.cost}`; }
      case 'trace': { const r = M.traceAt(t(s, 'trace')); return `${r.failed ? `ホップ ${M.TRACE.fail} のあとでリンクがダウン` : "すべてのリンクが稼働中"}
${M.HOPS.length} ホップ中 ${r.shown} ホップを表示`; }
      case 'threat': { const c = t(s, 'threat'); return `フラット：${M.LAT.n} 台中 ${M.infected(c, false)} 台が侵害
セグメント分割：${M.LAT.n} 台中 ${M.infected(c, true)} 台`; }
      case 'ids': { const d = M.idsAt(t(s, 'ids')); return `ログ ${M.LOG.length} 行中 ${d.lines} 行
IDSの警告 · IPSのブロック`; }
      case 'vlan': { const v = M.vlanAt(t(s, 'vlan')), id = M.vlanOf(v.from); return `ポート ${v.from}、VLAN ${id} からのブロードキャスト
到達するポート ${M.VLANS.find(x => x[0] === id)[2].join(', ')}`; }
      case 'ipv6': { const v = M.ipv6At(t(s, 'ipv6')); return `${M.V6.hextets} ヘクステット × ${M.V6.per} ビット = ${M.V6.bits} ビット
${v.run > 0.5 ? "連続するゼロを :: と表記" : v.lead > 0.5 ? "先頭のゼロを省略" : "省略せずに表記"}`; }
      case 'redund': { const r = M.redundAt(t(s, 'redund')); return `${M.FAILS[r.k][0]}\nroute ${M.RED_ROUTES[r.k].join(' → ')}`; }
    }
    return '';
  },
});
