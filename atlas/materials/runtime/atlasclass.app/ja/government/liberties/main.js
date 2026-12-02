// Chapter 3: civil liberties and civil rights, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${Math.round(100 * x)}%`, y = v => Math.floor(v);

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'bill': { const b = M.billAt(M.clk(s, 'bill')), a = M.AMEND[b.k]; return `修正第${a[0]}条：${a[1].toLowerCase()}
${M.RATIFIED}年批准`; }
      case 'relig': { const r = M.RELIG[M.relAt(M.clk(s, 'relig')).k]; return `${r.name}, ${r.year}\n${r.out}`; }
      case 'gate': return `Tinker v. Des Moines、${M.TINKER.year}年、${M.TINKER.vote}
腕章 ${M.TINKER.n}人中${M.TINKER.bands.length}人：実質的な妨害なし`;
      case 'tests': { const v = M.testYear(M.clk(s, 'tests')), r = M.testR(v); return `${y(v)}：${M.testName(v)}
処罰可能：言論の${M.PEGS.length}種類中${M.PEGS.filter(p => p.r < r).length}種類`; }
      case 'press': { const p = M.pressPhase(M.clk(s, 'press')); return `${M.PRESS.dates[p]}\n${["the Times が掲載する", "裁判所が差し止めを命じる", `連邦最高裁、${M.PRESS.vote}年：出版が再開`][p]}`; }
      case 'guns': { const v = M.gunYear(M.clk(s, 'guns')), k = M.gunCase(v); return `${y(v)}${k ? `   ${k.name}, ${k.year}, ${k.vote}` : ''}\n${k ? k.what : "Heller 以前：個人の権利を認めた連邦最高裁の判断はない"}`; }
      case 'balance': { const b = M.balAt(M.clk(s, 'balance')), k = M.BAL[b.k]; return `${k.name}、${k.year}
${k.t}：${k.w}が優先`; }
      case 'incorp': { const v = M.incYear(M.clk(s, 'incorp')), l = M.incLast(v); return `${y(v)}   編入 ${M.INC.length}件中${M.incCount(v)}件を表示
${l ? `最新：${l.right}、${l.kase}（${l.year}）` : "権利章典が拘束するのは連邦政府だけ"}`; }
      case 'accused': { const st = M.STAGES[M.accStage(M.accAt(M.clk(s, 'accused')).s)]; return `${st.at}：修正第${st.am}条
${st.what}`; }
      case 'privacy': { const v = M.privYear(M.clk(s, 'privacy')), k = M.PRIV.filter(p => p.year <= v).at(-1); return `${y(v)}${k ? `   ${k.name}, ${k.year}` : ''}\n${k ? k.t : "Griswold 以前：プライバシーの権利は認められていなかった"}`; }
      case 'brown': { const b = M.brownAt(M.clk(s, 'brown')); return b.wall < 0.5 ? `Plessy v. Ferguson、${M.BROWN.plessy}年：「分離すれども平等」
人種隔離された学校を容認` : `Brown v. Board of Education、${M.BROWN.year}年、${M.BROWN.vote}
分離された学校は本質的に不平等`; }
      case 'chain': { const c = M.chainAt(M.clk(s, 'chain')), e = M.CHAIN[c.k]; return `${e.move} → ${e.law}\n${e.court}`; }
      case 'long': { const v = M.longYear(M.clk(s, 'long')), e = M.LONG.filter(q => q.year <= v).at(-1); return `${y(v)}\n${e ? `最新：${e.t}、${e.year}` : ''}`; }
      case 'districts': { const u = M.distU(M.clk(s, 'districts')); return `${u < 0.5 ? "まとまりのある選挙区" : "人種で区割りされた選挙区"}：青 ${pc(u < 0.5 ? M.SH_COMPACT : M.SH_SNAKE)}
州全体：青 ${pc(M.SH_ALL)}（仮想）`; }
      case 'seats': { const a = M.seatsAt(M.clk(s, 'seats')); return `${a.year}\n${M.seatEra(a.year)}`; }
    }
    return '';
  },
});
