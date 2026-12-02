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
最新:${e[0]},${e[1]}` : ''}`; }
      case 'war': { const y = M.warYear(c); return `${Math.round(y)}\n${y < M.WAR.to ? "戰爭結束前：法國掌握內陸" : "1763 年之後：英國擁有到密西西比河為止的土地"}`; }
      case 'party': return `${M.PARTY.date}
被扔掉的茶葉箱：${M.PARTY.chests}`;
      case 'march': return `${M.BATTLE.date}
英軍 ${M.U(c) < 0.5 ? "行軍到康科德" : "返回波士頓"}`;
      case 'decl': return `${M.DECL.date}
已簽名：${M.signed(c)} / ${M.DECL.signers}`;
      case 'win': return `約克鎮：${M.WIN.yorktown}
巴黎條約：${M.WIN.treaty}`;
    }
    return '';
  },
});
