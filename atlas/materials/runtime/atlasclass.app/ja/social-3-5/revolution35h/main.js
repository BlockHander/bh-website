// Chapter 5: the American Revolution, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 5, PAGES, PLATES, equations: false, clock0: 6,   // open with most of the timeline drawn
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'line': { const y = M.lineYear(c), e = M.eventAt(y); return `${Math.round(y)}${e ? `
最新：${e[0]}、${e[1]}` : ''}`; }
      case 'war': { const y = M.warYear(c); return `${Math.round(y)}\n${y < M.WAR.to ? "戦争が終わる前：フランスが内陸部をもっている" : "1763年より後：イギリスがミシシッピ川まで"}`; }
      case 'party': return `${M.PARTY.date}
投げ込まれた箱：${M.PARTY.chests}`;
      case 'march': return `${M.BATTLE.date}
イギリス軍 ${M.U(c) < 0.5 ? "コンコードへ行進" : "ボストンへ戻る"}`;
      case 'decl': return `${M.DECL.date}
署名：${M.DECL.signers}人のうち${M.signed(c)}人`;
      case 'win': return `ヨークタウン：${M.WIN.yorktown}
パリ条約：${M.WIN.treaty}`;
    }
    return '';
  },
});
