// Chapter 3: development and learning, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f0 = x => `${Math.floor(x)}`;

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'stairs': { const a = M.stairAge(M.U(s, 'stairs')); return `年齢 ${f0(a)}
段階：${M.PIAGET[M.piagetAt(a)].name.toLowerCase()}`; }
      case 'methods': { const p = M.methU(M.U(s, 'methods')); return p.long > 0.02 ? `縦断的：${M.METH.born}年生まれ
${M.METH.tests.join(', ')}に検査` : `横断的：${M.METH.year}に検査
年齢 ${M.METH.ages.join(', ')}`; }
      case 'prenatal': { const w = M.preWeek(M.U(s, 'prenatal')), p = M.PRENATAL[M.preStage(w)]; return `${f0(w)}週：${p.name.toLowerCase()}
${p.text}`; }
      case 'motor': { const m = M.motorMonth(M.U(s, 'motor')); return `${m.toFixed(1)}か月
開いた時間枠：${M.MOTOR.length}のうち${M.MOTOR.filter(x => x.from <= m).length}`; }
      case 'brain': return `年齢 ${f0(M.brainAge(M.U(s, 'brain')))}
模式図であり、実測値ではない`;
      case 'gender': return "生物学 · 社会的学習 · ジェンダー・スキーマ\n→ 性自認";
      case 'piaget': { const k = Math.min(3, Math.floor(4 * M.smooth(0.04, 0.86, M.U(s, 'piaget')))), p = M.PIAGET[k]; return `${p.name}、${p.to ? `${p.from}–${p.to}` : `${p.from}+`}歳
${p.text}`; }
      case 'conserve': { const p = M.consU(M.U(s, 'conserve')); return p.pour < 0.02 ? "同じ量の水が入った2つのコップ" : p.pour < 0.98 ? 'pouring' : `同じ水で、高さは${M.CONS_RATIO}倍`; }
      case 'zpd': return "ひとりで · 助けがあれば（ZPD） · まだできない\n力がつくにつれて足場かけは減っていく";
      case 'fluid': return `年齢 ${f0(M.fluidAge(M.U(s, 'fluid')))}
模式図であり、実測値ではない`;
      case 'language': { const m = M.langMonth(M.U(s, 'language')), k = M.langAt(m); return `${f0(m)} months\n${k < 0 ? "クーイング、泣き声" : M.LANG[k].name.toLowerCase()}`; }
      case 'eco': return "親の仕事（外システム）\n→ 家族（マイクロシステム）→ 子ども";
      case 'attach': { const p = M.harlowU(M.U(s, 'attach')), t = p.go * (1 - p.back); return t > 0.5 ? "針金の母親から授乳される" : p.fright > 0.3 ? "怖がって布の母親にしがみつく" : "布の母親といっしょにいる"; }
      case 'erikson': { const e = M.ERIKSON[M.eriksonAt(s).k]; return `${e.name}\n${e.age}`; }
      case 'pavlov': return M.trialText(M.TRIALS[M.pavAt(s).k]);
      case 'acq': return `${M.acqPhase(M.acqT(M.U(s, 'acq')))}\nillustrative`;
      case 'quad': return "刺激を加える（＋）か取り除く（−）\n行動が増える：強化 · 減る：罰";
      case 'sched': { const t = M.schedT(M.U(s, 'sched')); return `${f0(t)} 秒 · ${Object.entries(M.SCH).map(([k, c]) => `${k} ${f0(c.y(t))}`).join(' · ')}
累積反応数（例示）`; }
      case 'bandura': return M.banU(M.U(s, 'bandura')).walk > 0.5 ? "子どもがモデルをまねる" : "子どもがモデルを見ている";
      case 'latent': { const d = M.latDay(M.U(s, 'latent')); return `${f0(d)}日目 · 誤り：毎日${M.latRewarded(d).toFixed(1)}、なし${M.latNever(d).toFixed(1)}
${M.LAT.rewardDay}日目から${M.latDelayed(d).toFixed(1)}（例示）`; }
    }
    return '';
  },
});
