// Chapter 2: setting, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const hm = m => { const t = 210 + m; return `${Math.floor(t / 60) % 12 || 12}:${String(Math.round(t % 60)).padStart(2, '0')}`; };

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: ['walk'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'contrast': { const u = M.U(s, 'contrast'); return `Catherine:${u < 0.4 ? "荒野で" : u < 0.6 ? `Grange で${M.GRANGE_WEEKS}週間` : "家に戻って、変わった"}
嵐と荒々しさ · 避難所と作法`; }
      case 'nest': { const p = M.nestU(M.U(s, 'nest')), k = p.tier.filter(t => t > 0.6).length; return `どこ:${k ? M.PLACES[k - 1] : '…'}
いつ:${p.lamps > 0.5 ? M.TIMES[2] : M.TIMES[1]}`; }
      case 'slope': return page.look.walk ? "丘を下って、夕暮れに\nパーティーから死者の家へ" : "坂を上って:Sheridan 家\n下のほう:路地";
      case 'usher': { const k = Math.min(Math.floor(M.usherU(M.U(s, 'usher')).go), M.USHER_MARKS); return `はたらいている語句 ${M.USHER_MARKS} 個のうち ${k} 個
ムード:${k < M.USHER_MARKS ? 'gathering' : 'gloom'}`; }
      case 'heath': { const t = M.heathT(M.U(s, 'heath')); return `午後${hm(t)}時
空 ${Math.round(100 * M.skyB(t))}% · 荒野 ${Math.round(100 * M.heathB(t))}%`; }
      case 'room': { const k = Math.min(Math.floor(M.roomU(M.U(s, 'room')).go + 0.2), M.ROOM.length); return k ? `${M.ROOM[k - 1].what}\n→ ${M.ROOM[k - 1].says}` : "部屋\n→ そのなかの女性"; }
      case 'tree': { const p = M.treeU(M.U(s, 'tree')); return p.view > 0.5 ? "てっぺんで\n“a vast and awesome world”" : `登っている:${Math.round(100 * p.climb)}%
オーク、次に松`; }
      case 'city': return M.U(s, 'city') < 0.5 ? `Wordsworth、${M.POEM_YEARS.wordsworth}:夜明け、橋から
“A sight so touching in its majesty”` : `Blake、${M.POEM_YEARS.blake}:真夜中、通りで
“Marks of weakness, marks of woe”`;
      case 'fog': return M.fogU(M.U(s, 'fog')).sym > 0.5 ? "霧が表すもの\n裁判所の混乱" : "“Fog everywhere”\n裁判所で最も濃い";
      case 'woods': { const p = M.woodsU(M.U(s, 'woods')); return p.leave > 0.05 ? "“miles to go before I sleep”\n道:義務" : "“The darkest evening of the year”\n森:休息"; }
      case 'stage': return "Trifles(1916)、冒頭\n男たち:ストーブ · 女たち:ドア";
      case 'claim': { const p = M.claimU(M.U(s, 'claim')); return p.claim > 0.5 ? "細部 → はたらき → 主張\ndefensible な解釈" : `集めた細部 ${M.CLAIM_MARKS} 個のうち ${Math.min(Math.floor(p.go), M.CLAIM_MARKS)} 個`; }
    }
    return '';
  },
});
