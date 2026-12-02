// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every tune and note comes from model.js; every example plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';

const { T } = M;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const sh = n => T.show(n, false);
// a tune as score tokens, with a bar line every 4 beats
const bars = tn => tn.map(o => o.n + o.d + ((o.t + o.len) % 4 === 0 && o.t + o.len < 16 ? ' |' : '')).join(' ');
const q = ns => ns.map(n => n + 'q').join(' ');

export const PAGES = [
  {
    kicker: "Chương 6", title: "Cao độ và giai điệu", sub: "cao và thấp, lên và xuống, bước liền bậc và quãng nhảy",
    body: `
      <p class="lede">Mọi âm thanh âm nhạc đều có một <b>cao độ</b>: nó cao hay thấp.</p>
      <p><b>Giai điệu</b> là một dãy các cao độ nối tiếp nhau: phần của bài hát mà bạn hát hoặc ngân nga.</p>
      <p>Hình vẽ bài “Twinkle, Twinkle, Little Star” thành các chấm. Chấm càng cao thì nốt càng cao. Đường đỏ nối chúng lại.</p>
      ${score({ clef: 'treble', time: '4/4', notes: bars(M.TWINKLE), under: M.TWINKLE_WORDS, play: true, bpm: 100, label: "Twinkle, Twinkle, Little Star: C C G G A A G, F F E E D D C" })}`,
    cam: cam('open', 32, { dy: -0.2, el: 8 }), lit: 'tuneLine', look: {}, scene: 'open',
    fig: "Một giai điệu, vẽ thành các chấm",
  },
  {
    kicker: "6.1 · Lớp K–1", title: "Cao và thấp", sub: 'pitch',
    body: `
      <p class="lede"><b>Cao độ</b> là một âm thanh cao hay thấp.</p>
      <p>Tiếng chim hót thì cao. Tiếng trống lớn thì trầm.</p>
      <p>Trên đàn xylophone, các thanh <b>ngắn</b> phát ra âm <b>cao</b> và các thanh <b>dài</b> phát ra âm <b>thấp</b>. Đây là ${M.BARS.length} thanh, từ ${sh(M.BARS[0])} lên đến ${sh(M.BARS.at(-1))} kế tiếp.</p>
      ${listen(q(M.STRIKES), { bpm: 120, text: "Lên các thanh rồi xuống lại" })}
      <p>Nhạc cụ lớn thường có âm thấp hơn nhạc cụ nhỏ: kèn tuba thấp hơn kèn trumpet, đàn cello thấp hơn đàn violin.</p>`,
    cam: cam('high', 30, { dy: 0.2, el: 10 }), lit: 'xylo', look: {}, scene: 'high',
    fig: "Thanh càng ngắn, âm càng cao",
  },
  {
    kicker: "6.2 · Lớp 1–2", title: "Giai điệu chuyển động", sub: "lên, xuống, hoặc giữ nguyên",
    body: `
      <p class="lede">Từ nốt này sang nốt kia, giai điệu đi <b>lên</b>, đi <b>xuống</b>, hoặc giữ <b>nguyên</b>.</p>
      <p>Hãy hát bài “Mary Had a Little Lamb.” Nó bắt đầu bằng cách đi xuống: ${M.MARY.slice(0, 3).map(o => sh(o.n)).join(', ')}. Rồi nó đi lên lại. Rồi nó lặp lại một nốt: ${M.MARY.slice(4, 7).map(o => sh(o.n)).join(', ')}.</p>
      ${score({ clef: 'treble', time: '4/4', notes: bars(M.MARY), under: M.MARY_WORDS, play: true, bpm: 100, label: "Mary Had a Little Lamb: E D C D E E E, D D D, E G G" })}
      <p>Hình dạng mà các nốt tạo ra, lên và xuống, là <b>đường nét</b> của giai điệu. Đường đỏ vẽ nó ra.</p>
      <p>Bạn có thể thể hiện đường nét bằng tay: giơ cao cho nốt cao, hạ thấp cho nốt thấp.</p>`,
    cam: cam('contour', 34, { dy: 0.2 }), lit: 'contour', look: {}, scene: 'contour',
    fig: "Đường nét của một giai điệu",
  },
  {
    kicker: "6.3 · Lớp 2–3", title: "Khuông nhạc", sub: "năm dòng, bốn khe",
    body: `
      <p class="lede">Nhạc được viết trên một <b>khuông nhạc</b>: ${M.LINES.length} dòng và ${M.SPACES.length} khe.</p>
      <p>Một nốt có thể nằm <b>trên một dòng</b> (dòng kẻ đi xuyên qua nó) hoặc <b>trong một khe</b> (giữa hai dòng). Càng cao trên khuông nhạc thì cao độ càng cao.</p>
      <p><b>Khóa Sol</b> ở đầu cho ta biết tên các nốt. Tính từ dưới lên:</p>
      <ul class="rules">
        <li>Các dòng: <b>${M.LINES.map(sh).join(' ')}</b>, “Every Good Boy Does Fine.”</li>
        <li>Các khe: <b>${M.SPACES.map(sh).join(' ')}</b>, ghép thành chữ FACE.</li>
      </ul>
      ${score({ clef: 'treble', notes: q(M.LINES) + ' | ' + q(M.SPACES), under: M.WALK.map(sh), play: true, bpm: 90, label: "Các nốt trên dòng E G B D F, rồi các nốt trong khe F A C E" })}
      <p>Âm nhạc dùng bảy chữ cái, từ A đến G, rồi bắt đầu lại.</p>`,
    cam: cam('staff', 30, { dy: 0.2 }), lit: 'walker', look: {}, scene: 'staff',
    fig: "Các dòng và các khe",
  },
  {
    kicker: "6.4 · Lớp 2–4", title: "Bước liền bậc, bước nhảy cách và quãng nhảy", sub: "giai điệu di chuyển xa đến đâu",
    body: `
      <p class="lede">Một giai điệu có thể di chuyển ít hoặc nhiều.</p>
      <ul class="rules">
        <li><b>Bước liền bậc</b> đi đến nốt kế tiếp ngay sau: từ dòng sang khe, hoặc từ khe sang dòng. ${sh(M.MOVES[0][1])} đến ${sh(M.MOVES[0][2])} là một bước liền bậc.</li>
        <li><b>Bước nhảy cách</b> nhảy qua một nốt: từ dòng sang dòng, hoặc từ khe sang khe. ${sh(M.MOVES[1][1])} đến ${sh(M.MOVES[1][2])} là một bước nhảy cách.</li>
        <li><b>Quãng nhảy</b> nhảy xa hơn. ${sh(M.MOVES[2][1])} lên ${sh(M.MOVES[2][2])} là một quãng nhảy.</li>
      </ul>
      ${score({ clef: 'treble', notes: M.MOVES.map(([, a, b]) => `${a}h ${b}h`).join(' | '), under: M.MOVES.flatMap(([k]) => [k, '']), play: true, bpm: 90, label: "Một bước liền bậc E đến F, một bước nhảy cách E đến G, một quãng nhảy E đến C" })}
      <p>Nhiều giai điệu chủ yếu đi bằng bước liền bậc, thêm vài bước nhảy cách và quãng nhảy để tạo bất ngờ.</p>`,
    cam: cam('steps', 32, { dy: 0.2 }), lit: 'skip', look: {}, scene: 'steps',
    fig: "Một bước liền bậc, một bước nhảy cách, một quãng nhảy",
  },
  {
    kicker: "6.5 · Lớp 3–5", title: "Cái thang", sub: "do, re, mi",
    body: `
      <p class="lede"><b>Gam</b> là một tập hợp các nốt theo thứ tự, như một chiếc cầu thang.</p>
      <p>Đây là gam Đô trưởng: ${M.SCALE.map(sh).join(' ')}. Người hát gọi tên các bậc của nó là <b>${M.SOLFA.join(' ')}</b>.</p>
      ${score({ clef: 'treble', notes: q(M.SCALE), under: M.SOLFA, play: true, bpm: 100, label: "Gam Đô trưởng với do re mi fa sol la ti do" })}
      <p>Nốt đầu tiên, <b>do</b>, cho cảm giác như về nhà. Nhiều giai điệu kết thúc ở đó. Hát trọn vẹn, cả “Twinkle” và “Mary Had a Little Lamb” đều kết thúc ở ${sh(M.SCALE[0])}, tức là do.</p>
      <p>Nốt cuối của gam lại là do, cao hơn ${M.SOLFA.length - 1} bậc: cùng một chữ cái, cao hơn một <b>quãng tám</b>.</p>`,
    cam: cam('scale', 26, { dy: -0.4, el: 14 }), lit: 'climber', look: {}, scene: 'scale',
    fig: "Từ do đến do",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  melody: { text: "Một giai điệu: nốt này nối tiếp nốt kia.", facts: () => [['notes', `${M.TWINKLE.length}`], ['lowest', sh('C4')], ['highest', sh('A4')]] },
  tuneLine: { text: "Đường nối các nốt: lên, xuống, lên.", facts: s => { const k = M.at(M.TWINKLE, s.c); return [['now', sh(M.TWINKLE[Math.max(k, 0)].n)]]; } },
  xylo: { text: "Thanh ngắn phát ra âm cao; thanh dài phát ra âm thấp.", facts: () => [['bars', `${M.BARS.length}`], ['from', sh(M.BARS[0])], ['to', sh(M.BARS.at(-1))]] },
  mallet: { text: "Một cú gõ trên mỗi phách.", facts: s => [['struck', sh(M.STRIKES[M.strikeAt(s.c)])]] },
  staff62: { text: "Càng cao trên khuông nhạc thì cao độ càng cao.", facts: () => [['lines', '5'], ['spaces', '4']] },
  mary: { text: "“Mary Had a Little Lamb”: xuống, lên, rồi giữ nguyên.", facts: () => [['notes', `${M.MARY.length}`], ['beats', '16']] },
  contour: { text: "Đường nét: hình dạng mà giai điệu tạo ra.", facts: s => { const k = M.at(M.MARY, s.c); return [['now', sh(M.MARY[Math.max(k, 0)].n)], ['move', k > 0 ? M.way(M.move(M.MARY[k - 1].n, M.MARY[k].n)) : 'start']]; } },
  staff63: { text: "Năm dòng và bốn khe.", facts: () => [['lines', M.LINES.map(sh).join(' ')], ['spaces', M.SPACES.map(sh).join(' ')]] },
  walker: { text: "Một nốt, đi lên các dòng, rồi các khe.", facts: s => { const n = M.WALK[M.walkAt(s.c)]; return [['note', sh(n)], ['on', M.LINES.includes(n) ? "một đường" : "một khe"]]; } },
  staff64: { text: "Mỗi bước di chuyển đều bắt đầu từ nốt E, dòng dưới cùng.", facts: () => [['start', sh('E4')]] },
  ...Object.fromEntries(M.MOVES.map(([k, a, b]) => [k, { text: `Một ${k}: ${sh(a)} đến ${sh(b)}.`, facts: () => [["số chữ cái đã đi", `${M.move(a, b)}`]] }])),
  keys: { text: "Các phím trắng từ C đến C.", facts: () => [['keys', `${M.SCALE.length}`]] },
  stairs: { text: "Gam: một chiếc cầu thang các nốt.", facts: () => [["bậc đi lên", `${M.SCALE.length - 1}`]] },
  climber: { text: "Đi lên từ do đến do, rồi về nhà.", facts: s => { const k = M.climbAt(s.c); return [['now', `${M.SOLFA[k]} (${sh(M.SCALE[k])})`]]; } },
};
