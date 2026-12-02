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
    kicker: "7장", title: "악기와 악기 소리", sub: "악기군, 음색, 셈여림",
    body: `
      <p class="lede">오케스트라에는 악기 <b>군</b>이 ${M.FAMILIES.length}개 있습니다.</p>
      <ul class="rules">${M.FAMILIES.map(f => `<li><b>${f.name[0].toUpperCase() + f.name.slice(1)}</b>: ${f.how}</li>`).join('')}</ul>
      <p>같은 악기군의 악기들은 소리를 내는 방법이 같습니다. 그중 3가지가 같은 곡을 연주하는 것을 들어 보세요.</p>
      <p>${listen(TUNE, { bpm: 100, timbre: 'strings', text: "줄" })} ${listen(up(TUNE, 1), { bpm: 100, timbre: 'flute', text: "플루트" })} ${listen(TUNE, { bpm: 100, timbre: 'trumpet', text: "트럼펫" })}</p>`,
    cam: cam('open', 40, { dy: -0.6, el: 8 }), lit: 'brass', look: {}, scene: 'open',
    fig: "4가지 악기군이 차례로 연주함",
  },
  {
    kicker: "7.1 · K–2학년", title: "소리는 떨림이다", sub: "모든 소리는 무언가가 떨리면서 시작됩니다",
    body: `
      <p class="lede">모든 소리는 무언가가 아주 빠르게 앞뒤로 떨리면서 시작됩니다. 이것을 <b>진동</b>이라고 합니다.</p>
      <p>줄을 튕기면 줄이 진동합니다. 북을 치면 북 가죽이 진동합니다.</p>
      <p>떨림이 공기를 밉니다. 그 밀림은 연못의 물결처럼 퍼져 나가 우리 귀에 닿습니다. 그러면 소리가 들립니다.</p>
      <p>떨림이 멈추면 소리도 멈춥니다. 북 위에 손을 납작하게 대면 울림이 멈춥니다.</p>`,
    cam: cam('vibrate', 40, { dx: -0.2, dy: -0.4 }), lit: 'string', look: {}, scene: 'vibrate',
    fig: "떨리는 줄과 북",
  },
  {
    kicker: "7.2 · 2–4학년", title: "현악기와 목관악기", sub: "더 큰 악기일수록 더 낮은 소리를 냄",
    body: `
      <p class="lede"><b>현악기</b>군: ${list(M.STRINGS.map(s => s.name))}. 연주자는 활로 줄을 문지르거나 줄을 튕깁니다.</p>
      <p>가장 작은 바이올린은 가장 높은 음을 냅니다. 가장 큰 더블베이스는 가장 낮은 음을 냅니다. 더 큰 악기일수록 줄이 더 길고 굵어서 소리가 더 낮습니다.</p>
      <p>${listen(up("G4q B4q D5q G5h", 0), { bpm: 90, timbre: 'strings', text: "바이올린처럼 높게" })} ${listen(up("G4q B4q D5q G5h", -2), { bpm: 90, timbre: 'strings', text: "더블베이스처럼 낮게" })}</p>
      <p><b>목관악기</b>는 관 속으로 공기를 불어 넣어 소리를 냅니다. 키를 누르거나 구멍을 막으면 음이 바뀝니다.</p>
      <ul class="rules">${M.WOODWINDS.map(w => `<li><b>${w.name[0].toUpperCase() + w.name.slice(1)}</b>: ${w.reed}</li>`).join('')}</ul>
      <p>리드는 공기가 지나갈 때 떨리는 얇은 갈대 조각입니다.</p>`,
    cam: cam('strings', 42, { dx: -0.4, dy: 0.2 }), lit: 'doublebass', look: {}, scene: 'strings',
    fig: "바이올린 계열, 가장 작은 것에서 가장 큰 것까지",
  },
  {
    kicker: "7.3 · 2–4학년", title: "금관악기와 타악기", sub: "입술을 떨어 소리 내기, 치기, 흔들기, 긁기",
    body: `
      <p class="lede"><b>금관악기</b> 연주자는 컵 모양 마우스피스에 입술을 떨어 소리를 냅니다. 그 떨림이 관 속의 공기를 떨게 합니다.</p>
      <p>금관악기군: ${list(M.BRASS)}. 밸브나 트롬본의 슬라이드로 관을 더 길게 또는 더 짧게 만듭니다. 관이 길수록 소리가 더 낮습니다.</p>
      <p>${listen('C4q E4q G4q C5h', { bpm: 100, timbre: 'trumpet', text: "트럼펫" })}</p>
      <p><b>타악기</b>는 치거나, 흔들거나, 긁어서 연주합니다: 북, 실로폰, 트라이앵글, 마라카스.</p>
      <p>실로폰처럼 음높이가 뚜렷한 소리를 내는 것도 있고, 스네어 드럼처럼 음높이가 뚜렷하지 않은 것도 있습니다. 타악기는 박을 지켜 줍니다.</p>
      <p>${listen('C5q D5q E5q F5q G5h', { bpm: 100, timbre: 'piano', text: "차례로 두드리는 실로폰의 음판" })}</p>`,
    cam: cam('brass', 40, { dx: -0.7 }), lit: 'mallets', look: {}, scene: 'brass',
    fig: "금관악기와 타악기",
  },
  {
    kicker: "7.4 · 3–5학년", title: "음색", sub: "음색: 플루트와 트럼펫의 소리가 다른 까닭",
    body: `
      <p class="lede"><b>음색</b>(영어 timbre, 발음은 ‘탬버’)은 소리의 빛깔입니다. 플루트 소리가 플루트답게 들리는 것은 음색 때문입니다.</p>
      <p>같은 음을 연주해 봅니다: ${M.TONE_NOTE}. 악기: ${list(M.TIMBRES.map(t => t.name))}. 음높이는 같습니다. 하지만 소리는 같지 않습니다.</p>
      <p>${M.TIMBRES.map(t => listen(`${M.TONE_NOTE}w`, { bpm: 80, timbre: t.name, text: t.name[0].toUpperCase() + t.name.slice(1) })).join(' ')}</p>
      <p>그림은 소리를 파형으로 그려 보여 줍니다. 세 악기 모두 1초에 같은 횟수로 공기를 떨게 합니다. 하지만 파형의 모양은 다릅니다. 플루트의 파형은 매끄럽습니다. 트럼펫의 파형은 울퉁불퉁합니다.</p>
      <p>사람의 목소리도 같은 방법으로 구별할 수 있습니다. 사람마다 목소리의 음색이 다릅니다.</p>`,
    cam: cam('timbre', 33, { dy: -0.2 }), lit: 'wave', look: {}, scene: 'timbre',
    fig: "같은 음, 3가지 음색",
  },
  {
    kicker: "7.5 · K–5학년", title: "셈여림", sub: "세게와 여리게: piano, forte, crescendo",
    body: `
      <p class="lede"><b>셈여림</b>은 얼마나 세게 또는 여리게 연주할지 알려 줍니다. 음악가들은 이탈리아어를 글자로 적어 씁니다.</p>
      <table class="data"><tr><th>기호</th><th>말</th><th>뜻</th></tr>${M.DYN.map(([s, w, m]) => `<tr><td><b><i>${s}</i></b></td><td>${w}</td><td>${m}</td></tr>`).join('')}</table>
      ${score({ clef: 'treble', time: '4/4', notes: "{p} C4q E4q G4h | {f} C4q E4q G4h", play: true, bpm: 90, label: "piano(여리게), 그다음 forte(세게)로 연주한 짧은 곡" })}
      <p><b>crescendo</b>는 조금씩 점점 세게 하라는 뜻입니다. <b>decrescendo</b>는 점점 여리게 하라는 뜻입니다. 둘은 쐐기 모양으로 그리며 헤어핀이라고 부릅니다: 하나는 벌어지고, 하나는 좁아집니다.</p>
      <p>${listen('{pp} C4q {p} E4q {mp} G4q {mf} C5q {f} E5q {ff} G5h', { bpm: 100, timbre: 'strings', text: "Crescendo" })} ${listen('{ff} G5q {f} E5q {mf} C5q {mp} G4q {p} E4q {pp} C4h', { bpm: 100, timbre: 'strings', text: "Decrescendo" })}</p>`,
    cam: cam('dynamics', 32, { dy: -0.3 }), lit: 'hairpins', look: {}, scene: 'dynamics',
    fig: "점점 커졌다가 작아짐",
  },
];

// breakdowns, one per assembly in world.js
const fam = f => ({ text: `${f.name}: ${f.how}.`, facts: () => [['family', f.name]] });
export const PLATES = {
  ...Object.fromEntries(M.FAMILIES.map(f => [f.key, fam(f)])),
  string: { text: "튕긴 줄이 떨리다가 서서히 멈춥니다.", facts: s => [['plucks', `${M.PLUCK}초마다`], ["지금의 흔들림", `${Math.round(Math.abs(M.swing(s.c)) * 100)}%`]] },
  drum: { text: "북 가죽은 칠 때 떨립니다.", facts: () => [["연주 방법", 'striking']] },
  waves: { text: "떨림이 공기를 타고 퍼져 우리 귀에 닿습니다.", facts: () => [["퍼져 나가는 곳", 'air']] },
  ...Object.fromEntries(M.STRINGS.map(k => [k.name.replace(' ', ''), { text: `${k.name}.`, facts: () => [['length', `약 ${k.cm} cm`], ["가장 낮은 현", k.low]] }])),
  woodwinds2: { text: "목관악기: 관 속으로 공기를 불어 넣음.", facts: () => M.WOODWINDS.map(w => [w.name, w.reed])},
  brass2: { text: "금관악기: 입술을 떨어 소리 내고, 긴 관과 나팔 모양 끝이 있음.", facts: () => [['family', M.BRASS.join(', ')]] },
  lips: { text: "입술이 마우스피스 안에서 떨립니다.", facts: () => [['makes', "관 속의 공기를 떨게 함"]] },
  perc2: { text: "타악기: 치거나, 흔들거나, 긁음.", facts: () => M.PERC.map(p => [p.name, `${p.how}${p.pitched ? ", 음높이가 뚜렷함" : ''}`]) },
  mallets: { text: "말렛이 치면 음판이나 북 가죽이 울립니다.", facts: () => [["치는 간격", `${M.HIT} s`]] },
  board: { text: "공기가 밀리는 모양을 시간에 따라 그린 것.", facts: () => [['shown', "2번의 떨림"]] },
  wave: { text: "같은 음도 악기마다 파형의 모양이 다릅니다.", facts: s => [['instrument', M.TIMBRES[M.turn(s.c, 3)].name], ['note', M.TONE_NOTE]] },
  ...Object.fromEntries(M.TIMBRES.map(t => [t.name, { text: `${t.name[0].toUpperCase() + t.name.slice(1)}: 고유한 음색.`, facts: () => [['note', M.TONE_NOTE]] }])),
  board5: { text: "소리의 크기를 파형의 높이로 그린 것.", facts: () => [['taller', 'louder']] },
  ghost: { text: "전체 악구: 여리게, 더 세게, 가장 세게, 다시 여리게, 여리게.", facts: () => [['from', 'pp'], ['to', 'ff']] },
  now: { text: "지금까지의 음악.", facts: s => [['now', `${M.dynAt(s.c)[1]} (${M.dynAt(s.c)[0]})`]] },
  hairpins: { text: "벌어지는 쐐기: crescendo. 좁아지는 쐐기: decrescendo.", facts: () => [['crescendo', "점점 커짐"], ['decrescendo', "점점 작아짐"]] },
};
