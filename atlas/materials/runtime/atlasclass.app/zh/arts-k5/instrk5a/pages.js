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
    kicker: "第 7 章", title: "乐器和它们的声音", sub: "乐器家族、音色和力度",
    body: `
      <p class="lede">管弦乐队有 ${M.FAMILIES.length} 个乐器<b>家族</b>。</p>
      <ul class="rules">${M.FAMILIES.map(f => `<li><b>${f.name[0].toUpperCase() + f.name.slice(1)}</b>: ${f.how}</li>`).join('')}</ul>
      <p>同一个家族的乐器，发声的方式相同。听其中三种乐器演奏同一支曲子。</p>
      <p>${listen(TUNE, { bpm: 100, timbre: 'strings', text: "绳" })} ${listen(up(TUNE, 1), { bpm: 100, timbre: 'flute', text: "长笛" })} ${listen(TUNE, { bpm: 100, timbre: 'trumpet', text: "小号" })}</p>`,
    cam: cam('open', 40, { dy: -0.6, el: 8 }), lit: 'brass', look: {}, scene: 'open',
    fig: "四个家族轮流登场",
  },
  {
    kicker: "7.1 · K–2年级", title: "声音是一种振动", sub: "每个声音都从某个东西的振动开始",
    body: `
      <p class="lede">每个声音都从某个东西很快地来回晃动开始。这叫<b>振动</b>。</p>
      <p>拨一下弦，它就振动。敲一下鼓，鼓面就振动。</p>
      <p>这种晃动推动空气。推动一层层传开，像池塘里的波纹，一直传到你的耳朵。这时你就听到了声音。</p>
      <p>晃动一停，声音就停了。把手平放在鼓上，就能让它不再响。</p>`,
    cam: cam('vibrate', 40, { dx: -0.2, dy: -0.4 }), lit: 'string', look: {}, scene: 'vibrate',
    fig: "一根弦和一面鼓，在振动",
  },
  {
    kicker: "7.2 · 2–4年级", title: "弦乐器和木管乐器", sub: "越大的乐器，音越低",
    body: `
      <p class="lede"><b>弦乐器</b>家族：${list(M.STRINGS.map(s => s.name))}。演奏者用弓擦弦，或者用手拨弦。</p>
      <p>最小的小提琴，奏出最高的音。最大的低音提琴，奏出最低的音。越大的乐器，弦越长、越粗，声音越低。</p>
      <p>${listen(up("G4q B4q D5q G5h", 0), { bpm: 90, timbre: 'strings', text: "高音，像小提琴" })} ${listen(up("G4q B4q D5q G5h", -2), { bpm: 90, timbre: 'strings', text: "低音，像低音提琴" })}</p>
      <p><b>木管乐器</b>靠把空气吹进管子里发声。按键或按住音孔，就能改变音。</p>
      <ul class="rules">${M.WOODWINDS.map(w => `<li><b>${w.name[0].toUpperCase() + w.name.slice(1)}</b>: ${w.reed}</li>`).join('')}</ul>
      <p>簧片是一小条芦苇做的薄片，空气从它旁边流过时会振动。</p>`,
    cam: cam('strings', 42, { dx: -0.4, dy: 0.2 }), lit: 'doublebass', look: {}, scene: 'strings',
    fig: "提琴家族，从最小到最大",
  },
  {
    kicker: "7.3 · 2–4年级", title: "铜管乐器和打击乐器", sub: "嘴唇振动；敲击、摇动、刮擦",
    body: `
      <p class="lede"><b>铜管乐器</b>的演奏者把嘴唇振动着贴在杯状吹口里。这种嗡嗡声让管子里的空气振动。</p>
      <p>铜管乐器家族：${list(M.BRASS)}。按下活塞键，或者拉动长号的伸缩管，管子就变长或变短。管子越长，音越低。</p>
      <p>${listen('C4q E4q G4q C5h', { bpm: 100, timbre: 'trumpet', text: "小号" })}</p>
      <p><b>打击乐器</b>靠敲击、摇动或刮擦来演奏：鼓、木琴、三角铁、沙锤。</p>
      <p>有些乐器奏出音高清楚的音，比如木琴。有些没有清楚的音高，比如小军鼓。它们用来打拍子。</p>
      <p>${listen('C5q D5q E5q F5q G5h', { bpm: 100, timbre: 'piano', text: "木琴的音条，依次被敲响" })}</p>`,
    cam: cam('brass', 40, { dx: -0.7 }), lit: 'mallets', look: {}, scene: 'brass',
    fig: "铜管乐器和打击乐器",
  },
  {
    kicker: "7.4 · 3–5年级", title: "音色", sub: "音色：为什么长笛和小号听起来不一样",
    body: `
      <p class="lede"><b>音色</b>（英语 timbre，读作 TAM-ber）是声音的颜色。正是它让长笛听起来像长笛。</p>
      <p>在${list(M.TIMBRES.map(t => t.name))}上演奏同一个音，${M.TONE_NOTE}。音高是一样的。声音却不一样。</p>
      <p>${M.TIMBRES.map(t => listen(`${M.TONE_NOTE}w`, { bpm: 80, timbre: t.name, text: t.name[0].toUpperCase() + t.name.slice(1) })).join(' ')}</p>
      <p>图把每个声音画成一道波。三种乐器每秒让空气振动的次数相同。但它们的波形不同。长笛的波很平滑。小号的波有起伏。</p>
      <p>你分辨不同人的声音，也是同样的办法：每个人的声音都有自己的音色。</p>`,
    cam: cam('timbre', 33, { dy: -0.2 }), lit: 'wave', look: {}, scene: 'timbre',
    fig: "一个音，三种音色",
  },
  {
    kicker: "7.5 · K–5年级", title: "力度", sub: "响和轻：piano、forte、渐强",
    body: `
      <p class="lede"><b>力度</b>告诉我们演奏得多响或多轻。音乐家用意大利语的词，用字母写出来。</p>
      <table class="data"><tr><th>记号</th><th>术语</th><th>意思</th></tr>${M.DYN.map(([s, w, m]) => `<tr><td><b><i>${s}</i></b></td><td>${w}</td><td>${m}</td></tr>`).join('')}</table>
      ${score({ clef: 'treble', time: '4/4', notes: "{p} C4q E4q G4h | {f} C4q E4q G4h", play: true, bpm: 90, label: "一段短曲，先用 piano（弱）演奏，再用 forte（强）演奏" })}
      <p><b>渐强</b>（crescendo）的意思是一点一点地变响。<b>渐弱</b>（decrescendo）的意思是变轻。它们画成楔形，叫作“发夹”记号：一个张开，一个收拢。</p>
      <p>${listen('{pp} C4q {p} E4q {mp} G4q {mf} C5q {f} E5q {ff} G5h', { bpm: 100, timbre: 'strings', text: "渐强" })} ${listen('{ff} G5q {f} E5q {mf} C5q {mp} G4q {p} E4q {pp} C4h', { bpm: 100, timbre: 'strings', text: "渐弱" })}</p>`,
    cam: cam('dynamics', 32, { dy: -0.3 }), lit: 'hairpins', look: {}, scene: 'dynamics',
    fig: "先变响，再变轻",
  },
];

// breakdowns, one per assembly in world.js
const fam = f => ({ text: `${f.name}:${f.how}。`, facts: () => [['family', f.name]] });
export const PLATES = {
  ...Object.fromEntries(M.FAMILIES.map(f => [f.key, fam(f)])),
  string: { text: "被拨动的弦振动，然后慢慢停下来。", facts: s => [['plucks', `每 ${M.PLUCK} 秒`], ["现在的摆动", `${Math.round(Math.abs(M.swing(s.c)) * 100)}%`]] },
  drum: { text: "鼓面被敲时会振动。", facts: () => [["演奏方式", 'striking']] },
  waves: { text: "振动通过空气传到你的耳朵。", facts: () => [["传播于", 'air']] },
  ...Object.fromEntries(M.STRINGS.map(k => [k.name.replace(' ', ''), { text: `${k.name}。`, facts: () => [['length', `约 ${k.cm} cm`], ["最低的弦", k.low]] }])),
  woodwinds2: { text: "木管乐器：把空气吹进管子里。", facts: () => M.WOODWINDS.map(w => [w.name, w.reed])},
  brass2: { text: "铜管乐器：嘴唇振动、长长的管子、喇叭口。", facts: () => [['family', M.BRASS.join(', ')]] },
  lips: { text: "嘴唇在吹口里振动。", facts: () => [['makes', "让管子里的空气振动"]] },
  perc2: { text: "打击乐器：被敲击、摇动或刮擦。", facts: () => M.PERC.map(p => [p.name, `${p.how}${p.pitched ? "，音高清楚" : ''}`]) },
  mallets: { text: "琴槌一敲，音条或鼓面就响了。", facts: () => [["每隔", `${M.HIT} s`]] },
  board: { text: "空气怎样被推动，随时间画出来。", facts: () => [['shown', "两次振动"]] },
  wave: { text: "同一个音，在每种乐器上的波形都不同。", facts: s => [['instrument', M.TIMBRES[M.turn(s.c, 3)].name], ['note', M.TONE_NOTE]] },
  ...Object.fromEntries(M.TIMBRES.map(t => [t.name, { text: `${t.name[0].toUpperCase() + t.name.slice(1)}：它自己的音色。`, facts: () => [['note', M.TONE_NOTE]] }])),
  board5: { text: "响度，用波有多高来画。", facts: () => [['taller', 'louder']] },
  ghost: { text: "整个乐段：轻、变响、最响、变轻、轻。", facts: () => [['from', 'pp'], ['to', 'ff']] },
  now: { text: "到现在为止的音乐。", facts: s => [['now', `${M.dynAt(s.c)[1]} (${M.dynAt(s.c)[0]})`]] },
  hairpins: { text: "张开的楔形：渐强。收拢的楔形：渐弱。", facts: () => [['crescendo', "越来越响"], ['decrescendo', "越来越轻"]] },
};
