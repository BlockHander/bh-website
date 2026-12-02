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
最新：${e[0]}，${e[1]}` : ''}`; }
      case 'war': { const y = M.warYear(c); return `${Math.round(y)}\n${y < M.WAR.to ? "战争结束前：法国控制内陆" : "1763 年之后：英国控制到密西西比河"}`; }
      case 'party': return `${M.PARTY.date}
已倒掉的茶箱：${M.PARTY.chests}`;
      case 'march': return `${M.BATTLE.date}
英军 ${M.U(c) < 0.5 ? "向康科德进军" : "返回波士顿"}`;
      case 'decl': return `${M.DECL.date}
已签名：${M.DECL.signers} 人中的 ${M.signed(c)} 人`;
      case 'win': return `约克敦：${M.WIN.yorktown}
《巴黎条约》：${M.WIN.treaty}`;
    }
    return '';
  },
});
