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
    kicker: "Chương 7", title: "Nhạc cụ và âm thanh của chúng", sub: "các họ nhạc cụ, âm sắc và cường độ",
    body: `
      <p class="lede">Một dàn nhạc có ${M.FAMILIES.length} <b>họ</b> nhạc cụ.</p>
      <ul class="rules">${M.FAMILIES.map(f => `<li><b>${f.name[0].toUpperCase() + f.name.slice(1)}</b>: ${f.how}</li>`).join('')}</ul>
      <p>Các nhạc cụ trong cùng một họ tạo ra âm thanh theo cùng một cách. Hãy nghe ba nhạc cụ chơi cùng một giai điệu.</p>
      <p>${listen(TUNE, { bpm: 100, timbre: 'strings', text: "Dây" })} ${listen(up(TUNE, 1), { bpm: 100, timbre: 'flute', text: "Sáo flute" })} ${listen(TUNE, { bpm: 100, timbre: 'trumpet', text: "Trumpet" })}</p>`,
    cam: cam('open', 40, { dy: -0.6, el: 8 }), lit: 'brass', look: {}, scene: 'open',
    fig: "Bốn họ thay phiên nhau",
  },
  {
    kicker: "7.1 · Lớp K–2", title: "Âm thanh là một sự rung", sub: "mọi âm thanh đều bắt đầu từ một vật đang rung",
    body: `
      <p class="lede">Mọi âm thanh đều bắt đầu từ một vật lắc qua lắc lại rất nhanh. Điều này gọi là <b>rung</b>.</p>
      <p>Gảy một sợi dây và nó rung. Đánh vào một chiếc trống và mặt trống rung.</p>
      <p>Sự rung đẩy không khí. Các cú đẩy lan ra, như gợn sóng trên mặt ao, cho đến khi chạm tai bạn. Rồi bạn nghe thấy âm thanh.</p>
      <p>Khi sự rung dừng lại, âm thanh cũng dừng. Đặt bàn tay phẳng lên trống để làm nó ngừng ngân.</p>`,
    cam: cam('vibrate', 40, { dx: -0.2, dy: -0.4 }), lit: 'string', look: {}, scene: 'vibrate',
    fig: "Một sợi dây và một chiếc trống, đang rung",
  },
  {
    kicker: "7.2 · Lớp 2–4", title: "Nhạc cụ dây và nhạc cụ hơi gỗ", sub: "nhạc cụ càng to thì âm càng trầm",
    body: `
      <p class="lede">Họ <b>dây</b>: ${list(M.STRINGS.map(s => s.name))}. Người chơi cọ dây bằng một cây cung, hoặc gảy chúng.</p>
      <p>Nhạc cụ nhỏ nhất, violin, chơi các nốt cao nhất. Nhạc cụ to nhất, double bass, chơi các nốt thấp nhất. Nhạc cụ to hơn có dây dài hơn, dày hơn, và âm của chúng trầm hơn.</p>
      <p>${listen(up("G4q B4q D5q G5h", 0), { bpm: 90, timbre: 'strings', text: "Cao, như đàn violin" })} ${listen(up("G4q B4q D5q G5h", -2), { bpm: 90, timbre: 'strings', text: "Thấp, như đàn double bass" })}</p>
      <p><b>Nhạc cụ hơi gỗ</b> tạo ra âm thanh bằng không khí thổi vào một ống. Bấm phím hoặc che các lỗ sẽ đổi nốt.</p>
      <ul class="rules">${M.WOODWINDS.map(w => `<li><b>${w.name[0].toUpperCase() + w.name.slice(1)}</b>: ${w.reed}</li>`).join('')}</ul>
      <p>Lưỡi gà là một dải mỏng làm từ cây sậy, nó rung khi không khí đi qua.</p>`,
    cam: cam('strings', 42, { dx: -0.4, dy: 0.2 }), lit: 'doublebass', look: {}, scene: 'strings',
    fig: "Họ đàn violin, từ nhỏ nhất đến to nhất",
  },
  {
    kicker: "7.3 · Lớp 2–4", title: "Kèn đồng và nhạc cụ gõ", sub: "môi rung; gõ, lắc, cạo",
    body: `
      <p class="lede">Người chơi <b>kèn đồng</b> rung môi vào một ống thổi hình chiếc cốc. Tiếng rung làm không khí trong ống rung theo.</p>
      <p>Họ kèn đồng: ${list(M.BRASS)}. Các van, hoặc ống trượt của kèn trombone, làm ống dài hơn hoặc ngắn hơn. Ống càng dài thì âm càng trầm.</p>
      <p>${listen('C4q E4q G4q C5h', { bpm: 100, timbre: 'trumpet', text: "Trumpet" })}</p>
      <p>Các nhạc cụ <b>gõ</b> được chơi bằng cách gõ, lắc hoặc cạo: trống, xylophone, triangle, maracas.</p>
      <p>Một số chơi được các nốt có cao độ rõ, như xylophone. Một số không có cao độ rõ, như trống snare. Chúng giữ phách.</p>
      <p>${listen('C5q D5q E5q F5q G5h', { bpm: 100, timbre: 'piano', text: "Các thanh của đàn xylophone, được gõ lần lượt" })}</p>`,
    cam: cam('brass', 40, { dx: -0.7 }), lit: 'mallets', look: {}, scene: 'brass',
    fig: "Kèn đồng và nhạc cụ gõ",
  },
  {
    kicker: "7.4 · Lớp 3–5", title: "Âm sắc", sub: "màu âm: vì sao tiếng sáo và tiếng kèn trumpet nghe khác nhau",
    body: `
      <p class="lede"><b>Âm sắc</b> (tiếng Anh: timbre) là màu của một âm thanh. Nhờ nó mà tiếng sáo flute nghe ra tiếng sáo flute.</p>
      <p>Hãy chơi cùng một nốt, ${M.TONE_NOTE}, trên ${list(M.TIMBRES.map(t => t.name))}. Cao độ giống nhau. Âm thanh thì không.</p>
      <p>${M.TIMBRES.map(t => listen(`${M.TONE_NOTE}w`, { bpm: 80, timbre: t.name, text: t.name[0].toUpperCase() + t.name.slice(1) })).join(' ')}</p>
      <p>Hình vẽ mỗi âm thanh thành một sóng. Cả ba làm không khí rung cùng số lần trong một giây. Nhưng sóng của chúng có hình dạng khác nhau. Sóng của sáo flute thì trơn. Sóng của kèn trumpet thì gồ ghề.</p>
      <p>Bạn cũng phân biệt được các giọng nói theo cách đó: giọng của mỗi người đều có âm sắc riêng.</p>`,
    cam: cam('timbre', 33, { dy: -0.2 }), lit: 'wave', look: {}, scene: 'timbre',
    fig: "Một nốt, ba màu âm",
  },
  {
    kicker: "7.5 · Lớp K–5", title: "Cường độ", sub: "to và nhỏ: piano, forte, crescendo",
    body: `
      <p class="lede"><b>Cường độ</b> cho biết chơi to hay nhỏ. Các nhạc sĩ dùng từ tiếng Ý, viết bằng chữ cái.</p>
      <table class="data"><tr><th>ký hiệu</th><th>từ</th><th>nghĩa là</th></tr>${M.DYN.map(([s, w, m]) => `<tr><td><b><i>${s}</i></b></td><td>${w}</td><td>${m}</td></tr>`).join('')}</table>
      ${score({ clef: 'treble', time: '4/4', notes: "{p} C4q E4q G4h | {f} C4q E4q G4h", play: true, bpm: 90, label: "Một giai điệu ngắn chơi piano (nhỏ), rồi forte (to)" })}
      <p><b>Crescendo</b> nghĩa là to dần từng chút một. <b>Decrescendo</b> nghĩa là nhỏ dần. Chúng được vẽ thành hình nêm, gọi là dấu hình chữ V: một dấu mở ra, một dấu khép lại.</p>
      <p>${listen('{pp} C4q {p} E4q {mp} G4q {mf} C5q {f} E5q {ff} G5h', { bpm: 100, timbre: 'strings', text: "Crescendo" })} ${listen('{ff} G5q {f} E5q {mf} C5q {mp} G4q {p} E4q {pp} C4h', { bpm: 100, timbre: 'strings', text: "Decrescendo" })}</p>`,
    cam: cam('dynamics', 32, { dy: -0.3 }), lit: 'hairpins', look: {}, scene: 'dynamics',
    fig: "To dần, rồi nhỏ dần",
  },
];

// breakdowns, one per assembly in world.js
const fam = f => ({ text: `${f.name}: ${f.how}.`, facts: () => [['family', f.name]] });
export const PLATES = {
  ...Object.fromEntries(M.FAMILIES.map(f => [f.key, fam(f)])),
  string: { text: "Một sợi dây được gảy rung lên, rồi dần dần ngừng.", facts: s => [['plucks', `cứ ${M.PLUCK} giây`], ["đang đung đưa", `${Math.round(Math.abs(M.swing(s.c)) * 100)}%`]] },
  drum: { text: "Mặt trống rung khi bị đánh.", facts: () => [["được chơi bởi", 'striking']] },
  waves: { text: "Sự rung lan qua không khí đến tai bạn.", facts: () => [["truyền trong", 'air']] },
  ...Object.fromEntries(M.STRINGS.map(k => [k.name.replace(' ', ''), { text: `${k.name}.`, facts: () => [['length', `khoảng ${k.cm} cm`], ["dây thấp nhất", k.low]] }])),
  woodwinds2: { text: "Nhạc cụ hơi gỗ: hơi thổi vào một ống.", facts: () => M.WOODWINDS.map(w => [w.name, w.reed])},
  brass2: { text: "Kèn đồng: môi rung, một ống dài, một loa kèn.", facts: () => [['family', M.BRASS.join(', ')]] },
  lips: { text: "Môi rung vào ống thổi.", facts: () => [['makes', "làm không khí trong ống rung"]] },
  perc2: { text: "Nhạc cụ gõ: được gõ, lắc hoặc cạo.", facts: () => M.PERC.map(p => [p.name, `${p.how}${p.pitched ? ", cao độ rõ" : ''}`]) },
  mallets: { text: "Một cây dùi gõ xuống, và thanh hoặc mặt trống ngân vang.", facts: () => [["một lần gõ cứ sau", `${M.HIT} s`]] },
  board: { text: "Không khí bị đẩy như thế nào, được vẽ theo thời gian.", facts: () => [['shown', "hai lần rung"]] },
  wave: { text: "Cùng một nốt có dạng sóng khác nhau trên mỗi nhạc cụ.", facts: s => [['instrument', M.TIMBRES[M.turn(s.c, 3)].name], ['note', M.TONE_NOTE]] },
  ...Object.fromEntries(M.TIMBRES.map(t => [t.name, { text: `${t.name[0].toUpperCase() + t.name.slice(1)}: màu âm riêng của nó.`, facts: () => [['note', M.TONE_NOTE]] }])),
  board5: { text: "Độ to, được vẽ bằng chiều cao của sóng.", facts: () => [['taller', 'louder']] },
  ghost: { text: "Cả đoạn: nhỏ, to hơn, to nhất, nhỏ hơn, nhỏ.", facts: () => [['from', 'pp'], ['to', 'ff']] },
  now: { text: "Phần nhạc từ đầu đến giờ.", facts: s => [['now', `${M.dynAt(s.c)[1]} (${M.dynAt(s.c)[0]})`]] },
  hairpins: { text: "Hình nêm mở ra: crescendo. Hình nêm khép lại: decrescendo.", facts: () => [['crescendo', "to dần"], ['decrescendo', "nhỏ dần"]] },
};
