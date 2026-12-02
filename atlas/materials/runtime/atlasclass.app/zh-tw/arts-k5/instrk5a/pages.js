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
    kicker: "第 7 章", title: "樂器與它們的聲音", sub: "家族、音色與強弱",
    body: `
      <p class="lede">管弦樂團有 ${M.FAMILIES.length} 個樂器<b>家族</b>。</p>
      <ul class="rules">${M.FAMILIES.map(f => `<li><b>${f.name[0].toUpperCase() + f.name.slice(1)}</b>: ${f.how}</li>`).join('')}</ul>
      <p>同一個家族的樂器,發聲的方式都一樣。聽聽其中三種樂器演奏同一段旋律。</p>
      <p>${listen(TUNE, { bpm: 100, timbre: 'strings', text: "繩子" })} ${listen(up(TUNE, 1), { bpm: 100, timbre: 'flute', text: "長笛" })} ${listen(TUNE, { bpm: 100, timbre: 'trumpet', text: "小號" })}</p>`,
    cam: cam('open', 40, { dy: -0.6, el: 8 }), lit: 'brass', look: {}, scene: 'open',
    fig: "四個家族輪流演奏",
  },
  {
    kicker: "7.1 · K–2 年級", title: "聲音是一種顫動", sub: "每個聲音都從某個東西振動開始",
    body: `
      <p class="lede">每個聲音都從某個東西很快地來回顫動開始。這叫做<b>振動</b>。</p>
      <p>撥一根弦,它就振動。敲一面鼓,鼓皮就振動。</p>
      <p>顫動會推動空氣。這些推動像池塘裡的漣漪一樣散開,一直傳到你的耳朵。然後你就聽到聲音了。</p>
      <p>顫動一停,聲音就停了。把手平放在鼓上,就能讓它不再發出餘音。</p>`,
    cam: cam('vibrate', 40, { dx: -0.2, dy: -0.4 }), lit: 'string', look: {}, scene: 'vibrate',
    fig: "一根弦和一面鼓,正在顫動",
  },
  {
    kicker: "7.2 · 2–4 年級", title: "弦樂器與木管樂器", sub: "越大的樂器,音越低",
    body: `
      <p class="lede"><b>弦樂器</b>家族:${list(M.STRINGS.map(s => s.name))}。演奏者用弓摩擦琴弦,或用手指撥弦。</p>
      <p>最小的小提琴,演奏最高的音。最大的低音提琴,演奏最低的音。越大的樂器,琴弦越長、越粗,聲音就越低。</p>
      <p>${listen(up("G4q B4q D5q G5h", 0), { bpm: 90, timbre: 'strings', text: "高音,像小提琴" })} ${listen(up("G4q B4q D5q G5h", -2), { bpm: 90, timbre: 'strings', text: "低音,像低音提琴" })}</p>
      <p><b>木管樂器</b>靠把空氣吹進管子裡發聲。按下按鍵或蓋住孔洞,就能改變音高。</p>
      <ul class="rules">${M.WOODWINDS.map(w => `<li><b>${w.name[0].toUpperCase() + w.name.slice(1)}</b>: ${w.reed}</li>`).join('')}</ul>
      <p>簧片是一小片很薄的蘆葦,空氣經過時它會顫動。</p>`,
    cam: cam('strings', 42, { dx: -0.4, dy: 0.2 }), lit: 'doublebass', look: {}, scene: 'strings',
    fig: "提琴家族,從最小到最大",
  },
  {
    kicker: "7.3 · 2–4 年級", title: "銅管樂器與打擊樂器", sub: "嘴唇振動;敲、搖、刮",
    body: `
      <p class="lede"><b>銅管</b>演奏者讓嘴唇在杯狀的吹口裡振動。這個振動讓管子裡的空氣顫動。</p>
      <p>銅管家族:${list(M.BRASS)}。活塞鍵,或長號的伸縮管,可以讓管子變長或變短。管子越長,音越低。</p>
      <p>${listen('C4q E4q G4q C5h', { bpm: 100, timbre: 'trumpet', text: "小號" })}</p>
      <p><b>打擊樂器</b>是用敲、搖或刮來演奏的:鼓、木琴、三角鐵、沙鈴。</p>
      <p>有些能奏出音高清楚的音,像木琴。有些沒有清楚的音高,像小鼓。它們負責打出拍子。</p>
      <p>${listen('C5q D5q E5q F5q G5h', { bpm: 100, timbre: 'piano', text: "木琴的音條,依序被敲響" })}</p>`,
    cam: cam('brass', 40, { dx: -0.7 }), lit: 'mallets', look: {}, scene: 'brass',
    fig: "銅管樂器與打擊樂器",
  },
  {
    kicker: "7.4 · 3–5 年級", title: "音色", sub: "音色:為什麼長笛和小號聽起來不一樣",
    body: `
      <p class="lede"><b>音色</b>是聲音的色彩。它讓長笛聽起來像長笛。</p>
      <p>在${list(M.TIMBRES.map(t => t.name))}上演奏同一個音 ${M.TONE_NOTE}。音高是一樣的,聲音卻不一樣。</p>
      <p>${M.TIMBRES.map(t => listen(`${M.TONE_NOTE}w`, { bpm: 80, timbre: t.name, text: t.name[0].toUpperCase() + t.name.slice(1) })).join(' ')}</p>
      <p>圖把每個聲音畫成一條波。三種聲音每秒讓空氣顫動的次數都一樣,但它們的波形不同。長笛的波很平滑。小號的波則起伏不平。</p>
      <p>你也是這樣分辨不同人的聲音:每個人的聲音都有自己的音色。</p>`,
    cam: cam('timbre', 33, { dy: -0.2 }), lit: 'wave', look: {}, scene: 'timbre',
    fig: "一個音,三種音色",
  },
  {
    kicker: "7.5 · K–5 年級", title: "力度", sub: "大聲與小聲:piano、forte、漸強",
    body: `
      <p class="lede"><b>強弱</b>告訴我們要演奏得多大聲或多小聲。音樂家用義大利文,寫成字母。</p>
      <table class="data"><tr><th>記號</th><th>術語</th><th>意思</th></tr>${M.DYN.map(([s, w, m]) => `<tr><td><b><i>${s}</i></b></td><td>${w}</td><td>${m}</td></tr>`).join('')}</table>
      ${score({ clef: 'treble', time: '4/4', notes: "{p} C4q E4q G4h | {f} C4q E4q G4h", play: true, bpm: 90, label: "一段短曲先用 piano(小聲)演奏,再用 forte(大聲)演奏" })}
      <p><b>漸強</b>是要一點一點變大聲。<b>漸弱</b>是要變小聲。它們畫成楔形,叫做括號記號:一個張開,一個閉合。</p>
      <p>${listen('{pp} C4q {p} E4q {mp} G4q {mf} C5q {f} E5q {ff} G5h', { bpm: 100, timbre: 'strings', text: "漸強" })} ${listen('{ff} G5q {f} E5q {mf} C5q {mp} G4q {p} E4q {pp} C4h', { bpm: 100, timbre: 'strings', text: "漸弱" })}</p>`,
    cam: cam('dynamics', 32, { dy: -0.3 }), lit: 'hairpins', look: {}, scene: 'dynamics',
    fig: "先變大聲,再變小聲",
  },
];

// breakdowns, one per assembly in world.js
const fam = f => ({ text: `${f.name}:${f.how}。`, facts: () => [['family', f.name]] });
export const PLATES = {
  ...Object.fromEntries(M.FAMILIES.map(f => [f.key, fam(f)])),
  string: { text: "被撥的弦顫動,然後慢慢停下來。", facts: s => [['plucks', `每 ${M.PLUCK} 秒`], ["現在的擺動", `${Math.round(Math.abs(M.swing(s.c)) * 100)}%`]] },
  drum: { text: "鼓皮被敲時會顫動。", facts: () => [["演奏的方式", 'striking']] },
  waves: { text: "顫動透過空氣傳到你的耳朵。", facts: () => [["傳播於", 'air']] },
  ...Object.fromEntries(M.STRINGS.map(k => [k.name.replace(' ', ''), { text: `${k.name}。`, facts: () => [['length', `約 ${k.cm} cm`], ["最低的弦", k.low]] }])),
  woodwinds2: { text: "木管樂器:把空氣吹進管子裡。", facts: () => M.WOODWINDS.map(w => [w.name, w.reed])},
  brass2: { text: "銅管樂器:嘴唇振動、長長的管子、喇叭口。", facts: () => [['family', M.BRASS.join(', ')]] },
  lips: { text: "嘴唇在吹口裡振動。", facts: () => [['makes', "管子裡的空氣顫動"]] },
  perc2: { text: "打擊樂器:被敲、搖或刮。", facts: () => M.PERC.map(p => [p.name, `${p.how}${p.pitched ? ",音高清楚" : ''}`]) },
  mallets: { text: "槌子一敲,音條或鼓皮就響起來。", facts: () => [["每隔多久敲一下", `${M.HIT} s`]] },
  board: { text: "空氣被推動的情形,隨時間畫出來。", facts: () => [['shown', "兩次顫動"]] },
  wave: { text: "同一個音,在每種樂器上的波形都不一樣。", facts: s => [['instrument', M.TIMBRES[M.turn(s.c, 3)].name], ['note', M.TONE_NOTE]] },
  ...Object.fromEntries(M.TIMBRES.map(t => [t.name, { text: `${t.name[0].toUpperCase() + t.name.slice(1)}:它自己的音色。`, facts: () => [['note', M.TONE_NOTE]] }])),
  board5: { text: "音量,以波有多高來畫出。", facts: () => [['taller', 'louder']] },
  ghost: { text: "整段樂句:小聲、更大聲、最大聲、變小聲、小聲。", facts: () => [['from', 'pp'], ['to', 'ff']] },
  now: { text: "到目前為止的音樂。", facts: s => [['now', `${M.dynAt(s.c)[1]} (${M.dynAt(s.c)[0]})`]] },
  hairpins: { text: "張開的楔形:漸強。閉合的楔形:漸弱。", facts: () => [['crescendo', "變得越來越大聲"], ['decrescendo', "變得越來越小聲"]] },
};
