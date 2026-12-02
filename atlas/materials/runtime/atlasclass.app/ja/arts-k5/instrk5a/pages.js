// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Families, sizes, notes and dynamics come from model.js; every example plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const TUNE = "C4q C4q G4q G4q A4q A4q G4h";            // the opening of “Twinkle, Twinkle, Little Star” (traditional)
const up = (s, n) => s.replace(/([A-G])(\d)/g, (_, l, o) => l + (+o + n));   // the same tune n octaves higher or lower
const list = xs => xs.slice(0, -1).join(', ') + ' and ' + xs.at(-1);

export const PAGES = [
  {
    kicker: "第7章", title: "楽器とその音", sub: "グループ、音色、強弱",
    body: `
      <p class="lede">オーケストラには、楽器の<b>グループ</b>が${M.FAMILIES.length}つあります。</p>
      <ul class="rules">${M.FAMILIES.map(f => `<li><b>${f.name[0].toUpperCase() + f.name.slice(1)}</b>: ${f.how}</li>`).join('')}</ul>
      <p>同じグループの楽器は、同じやり方で音を出します。同じ曲を3つの楽器が演奏するのを聞いてみましょう。</p>
      <p>${listen(TUNE, { bpm: 100, timbre: 'strings', text: "糸" })} ${listen(up(TUNE, 1), { bpm: 100, timbre: 'flute', text: "フルート" })} ${listen(TUNE, { bpm: 100, timbre: 'trumpet', text: "トランペット" })}</p>`,
    cam: cam('open', 40, { dy: -0.6, el: 8 }), lit: 'brass', look: {}, scene: 'open',
    fig: "4つのグループが順番に",
  },
  {
    kicker: "7.1 · K〜2年生", title: "音は、ふるえ", sub: "どんな音も、何かがふるえることから始まる",
    body: `
      <p class="lede">どんな音も、何かが、とても速く行ったり来たりしてふるえることから始まります。これを<b>振動</b>といいます。</p>
      <p>弦をはじくと、弦が振動します。太鼓をたたくと、太鼓の皮が振動します。</p>
      <p>ふるえが空気をおします。おされた空気は、池の波紋のように広がって、耳にとどきます。すると、音が聞こえます。</p>
      <p>ふるえが止まると、音も止まります。太鼓の上に手を平らにのせると、ひびきが止まります。</p>`,
    cam: cam('vibrate', 40, { dx: -0.2, dy: -0.4 }), lit: 'string', look: {}, scene: 'vibrate',
    fig: "ふるえている弦と太鼓",
  },
  {
    kicker: "7.2 · 2〜4年生", title: "弦楽器と木管楽器", sub: "大きな楽器ほど、低い音が出る",
    body: `
      <p class="lede"><b>弦楽器</b>のグループ：${list(M.STRINGS.map(s => s.name))}。弓で弦をこすったり、指ではじいたりして演奏します。</p>
      <p>いちばん小さいバイオリンは、いちばん高い音を出します。いちばん大きいコントラバスは、いちばん低い音を出します。大きい楽器ほど、弦が長くて太く、低い音が出ます。</p>
      <p>${listen(up("G4q B4q D5q G5h", 0), { bpm: 90, timbre: 'strings', text: "バイオリンのような、高い音" })} ${listen(up("G4q B4q D5q G5h", -2), { bpm: 90, timbre: 'strings', text: "コントラバスのような、低い音" })}</p>
      <p><b>木管楽器</b>は、管に空気をふきこんで音を出します。キーをおしたり、穴をふさいだりして、音をかえます。</p>
      <ul class="rules">${M.WOODWINDS.map(w => `<li><b>${w.name[0].toUpperCase() + w.name.slice(1)}</b>: ${w.reed}</li>`).join('')}</ul>
      <p>リードは、竹のようなアシでできた薄い板で、空気が通りすぎるとふるえます。</p>`,
    cam: cam('strings', 42, { dx: -0.4, dy: 0.2 }), lit: 'doublebass', look: {}, scene: 'strings',
    fig: "バイオリンのなかま、小さいほうから大きいほうへ",
  },
  {
    kicker: "7.3 · 2〜4年生", title: "金管楽器と打楽器", sub: "くちびるをふるわせる、たたく、ふる、こする",
    body: `
      <p class="lede"><b>金管楽器</b>の奏者は、カップ形のマウスピースの中でくちびるをふるわせます。そのふるえで、管の中の空気がふるえます。</p>
      <p>金管楽器のグループ：${list(M.BRASS)}。バルブやトロンボーンのスライドで、管を長くしたり短くしたりします。管が長いほど、低い音が出ます。</p>
      <p>${listen('C4q E4q G4q C5h', { bpm: 100, timbre: 'trumpet', text: "トランペット" })}</p>
      <p><b>打楽器</b>は、たたく、ふる、こするなどして演奏します：太鼓、木琴、トライアングル、マラカス。</p>
      <p>木琴のように、はっきりした高さの音が出るものもあります。スネアドラムのように、はっきりした高さのないものもあります。それらは拍をきざみます。</p>
      <p>${listen('C5q D5q E5q F5q G5h', { bpm: 100, timbre: 'piano', text: "順番にたたかれる木琴の音板" })}</p>`,
    cam: cam('brass', 40, { dx: -0.7 }), lit: 'mallets', look: {}, scene: 'brass',
    fig: "金管楽器と打楽器",
  },
  {
    kicker: "7.4 · 3〜5年生", title: "音色", sub: "音色：フルートとトランペットで音がちがうわけ",
    body: `
      <p class="lede"><b>音色</b>（ねいろ）は、音の色あいです。フルートの音がフルートらしく聞こえるのは、音色のおかげです。</p>
      <p>同じ音、${M.TONE_NOTE}を、${list(M.TIMBRES.map(t => t.name))}で演奏します。音の高さは同じです。でも、音はちがいます。</p>
      <p>${M.TIMBRES.map(t => listen(`${M.TONE_NOTE}w`, { bpm: 80, timbre: t.name, text: t.name[0].toUpperCase() + t.name.slice(1) })).join(' ')}</p>
      <p>図は、それぞれの音を波としてえがいています。3つとも、1秒間に空気をふるわせる回数は同じです。でも、波の形がちがいます。フルートの波はなめらかです。トランペットの波はでこぼこしています。</p>
      <p>人の声も、同じようにききわけられます。だれの声にも、その人だけの音色があります。</p>`,
    cam: cam('timbre', 33, { dy: -0.2 }), lit: 'wave', look: {}, scene: 'timbre',
    fig: "1つの音、3つの音色",
  },
  {
    kicker: "7.5 · K〜5年生", title: "強弱", sub: "大きい音、小さい音：ピアノ、フォルテ、クレッシェンド",
    body: `
      <p class="lede"><b>強弱</b>は、どれくらい大きく、または小さく演奏するかをあらわします。音楽家は、イタリア語を、文字でかいて使います。</p>
      <table class="data"><tr><th>記号</th><th>ことば</th><th>意味</th></tr>${M.DYN.map(([s, w, m]) => `<tr><td><b><i>${s}</i></b></td><td>${w}</td><td>${m}</td></tr>`).join('')}</table>
      ${score({ clef: 'treble', time: '4/4', notes: "{p} C4q E4q G4h | {f} C4q E4q G4h", play: true, bpm: 90, label: "短い曲を、ピアノ（小さく）、そのあとフォルテ（大きく）で演奏する" })}
      <p><b>クレッシェンド</b>は、少しずつ大きくするという意味です。<b>デクレッシェンド</b>は、小さくするという意味です。ヘアピンとよばれるくさび形でかきます。1つは開き、1つは閉じます。</p>
      <p>${listen('{pp} C4q {p} E4q {mp} G4q {mf} C5q {f} E5q {ff} G5h', { bpm: 100, timbre: 'strings', text: "クレッシェンド" })} ${listen('{ff} G5q {f} E5q {mf} C5q {mp} G4q {p} E4q {pp} C4h', { bpm: 100, timbre: 'strings', text: "デクレッシェンド" })}</p>`,
    cam: cam('dynamics', 32, { dy: -0.3 }), lit: 'hairpins', look: {}, scene: 'dynamics',
    fig: "だんだん大きく、そしてだんだん小さく",
  },
];

// breakdowns, one per assembly in world.js
const fam = f => ({ text: `${f.name}：${f.how}。`, facts: () => [['family', f.name]] });
export const PLATES = {
  ...Object.fromEntries(M.FAMILIES.map(f => [f.key, fam(f)])),
  string: { text: "はじいた弦はふるえて、ゆっくり止まります。", facts: s => [['plucks', `${M.PLUCK} 秒ごと`], ["今のふれ", `${Math.round(Math.abs(M.swing(s.c)) * 100)}%`]] },
  drum: { text: "太鼓の皮は、たたかれるとふるえます。", facts: () => [["演奏のしかた", 'striking']] },
  waves: { text: "ふるえは、空気を通って耳にとどきます。", facts: () => [["伝わる先", 'air']] },
  ...Object.fromEntries(M.STRINGS.map(k => [k.name.replace(' ', ''), { text: `${k.name}。`, facts: () => [['length', `約${k.cm} cm`], ["最も低い弦", k.low]] }])),
  woodwinds2: { text: "木管楽器：管に空気をふきこむ。", facts: () => M.WOODWINDS.map(w => [w.name, w.reed])},
  brass2: { text: "金管楽器：くちびるをふるわせる、長い管、ベル。", facts: () => [['family', M.BRASS.join(', ')]] },
  lips: { text: "くちびるが、マウスピースの中でふるえます。", facts: () => [['makes', "管の中の空気をふるわせる"]] },
  perc2: { text: "打楽器：たたく、ふる、こする。", facts: () => M.PERC.map(p => [p.name, `${p.how}${p.pitched ? "、音の高さがはっきりしている" : ''}`]) },
  mallets: { text: "マレットでたたくと、音板や皮が鳴ります。", facts: () => [["たたく間かく", `${M.HIT} s`]] },
  board: { text: "空気がおされるようすを、時間に沿ってえがいたもの。", facts: () => [['shown', "2回のふるえ"]] },
  wave: { text: "同じ音でも、楽器ごとに波の形がちがいます。", facts: s => [['instrument', M.TIMBRES[M.turn(s.c, 3)].name], ['note', M.TONE_NOTE]] },
  ...Object.fromEntries(M.TIMBRES.map(t => [t.name, { text: `${t.name[0].toUpperCase() + t.name.slice(1)}：その楽器だけの音色。`, facts: () => [['note', M.TONE_NOTE]] }])),
  board5: { text: "音の大きさは、波の高さであらわします。", facts: () => [['taller', 'louder']] },
  ghost: { text: "曲の全体：小さく、大きく、いちばん大きく、小さく、小さく。", facts: () => [['from', 'pp'], ['to', 'ff']] },
  now: { text: "ここまでの音楽。", facts: s => [['now', `${M.dynAt(s.c)[1]} (${M.dynAt(s.c)[0]})`]] },
  hairpins: { text: "開いたくさび形：クレッシェンド。閉じたくさび形：デクレッシェンド。", facts: () => [['crescendo', "だんだん大きく"], ['decrescendo', "だんだん小さく"]] },
};
