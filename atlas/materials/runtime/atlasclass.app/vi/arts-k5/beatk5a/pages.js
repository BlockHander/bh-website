// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every beat, value and tempo comes from model.js; every example plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const beats = n => `${n} beat${n === 1 ? '' : ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '')}`;
const BUNS_SCORE = "E4q D4q C4h | E4q D4q C4h | C4e C4e C4e C4e D4e D4e D4e D4e | E4q D4q C4h";
const BUNS_WORDS = ["Nóng", 'cross', 'buns,', 'hot', 'cross', 'buns,', "Một", 'a', 'pen-', 'ny,', 'two', 'a', 'pen-', 'ny,', 'hot', 'cross', 'buns'];

export const PAGES = [
  {
    kicker: "Chương 5", title: "Nhịp và tiết tấu", sub: "phách đều đặn, và những âm dài ngắn đặt trên nó",
    body: `
      <p class="lede">Âm nhạc chuyển động theo thời gian. Dưới hầu hết các bài hát đều có một <b>phách</b> đều đặn.</p>
      <p>Hãy nghe. Trống gõ một tiếng cho mỗi phách: ${M.BPM} tiếng trong một phút. Hãy vỗ đầu gối theo nhịp đó.</p>
      ${listen(Array(8).fill('C5q').join(' '), { bpm: M.BPM, text: "Chơi phách" })}
      <p>Trong chương này: phách, tiết tấu, cách đọc nốt và dấu lặng, các phách xếp thành nhóm, và nhanh chậm.</p>`,
    cam: cam('open', 34, { dx: 0.6, dy: 0.2, el: 8 }), lit: 'beats', look: {}, scene: 'open',
    fig: "Một phách đều đặn",
  },
  {
    kicker: "5.1 · Lớp K–2", title: "Nhịp phách", sub: "đều đặn như nhịp tim",
    body: `
      <p class="lede"><b>Phách</b> là nhịp đập đều đặn mà bạn cảm nhận được trong âm nhạc.</p>
      <p>Nó cứ tiếp diễn, các phách cách đều nhau, như nhịp tim của bạn hay tiếng tích tắc của đồng hồ. Bạn có thể vỗ tay, gõ hoặc bước đi theo nó.</p>
      <p><b>Máy gõ nhịp</b> giữ cho phách đều đặn. Nó đung đưa một lần cho mỗi phách. Ở đây nó được đặt ở ${M.BPM} phách mỗi phút.</p>
      <p>Ta thường đếm phách theo bốn: 1, 2, 3, 4, 1, 2, 3, 4.</p>`,
    cam: cam('beat', 32, { dx: -0.4, dy: 0.2 }), lit: 'steady', look: {}, scene: 'beat',
    fig: "Máy gõ nhịp và phách",
  },
  {
    kicker: "5.2 · Lớp K–2", title: "Nhịp điệu", sub: "những âm dài và ngắn đặt trên phách",
    body: `
      <p class="lede"><b>Tiết tấu</b> là mẫu hình các âm dài và ngắn trong âm nhạc.</p>
      <p>Hãy đọc “Hot cross buns” theo phách. “Hot” và “cross” mỗi từ chiếm một phách. “Buns” dài hơn: nó kéo dài ${beats(M.VAL.h)}.</p>
      <p>Phách vẫn đều (màu xanh). Tiết tấu thì thay đổi (màu đỏ). Cả câu chiếm ${M.total(M.BUNS)} phách.</p>
      ${score({ clef: 'treble', time: '4/4', notes: BUNS_SCORE, under: BUNS_WORDS, play: true, bpm: 100, label: "Hot Cross Buns: E D C, E D C, rồi tám nốt nhanh, rồi E D C" })}
      <p>Lời của một bài hát thường theo tiết tấu của nó. Khi bạn vỗ tay theo lời, bạn đang vỗ tiết tấu.</p>`,
    cam: cam('rhythm', 30, { dy: 0.2 }), lit: 'words', look: {}, scene: 'rhythm',
    fig: "Hot cross buns, trên phách",
  },
  {
    kicker: "5.3 · Lớp 1–3", title: "Nốt nhạc và dấu lặng", sub: "mỗi âm kéo dài bao lâu",
    body: `
      <p class="lede">Hình dạng của nốt nhạc cho biết nó kéo dài bao lâu.</p>
      <ul class="rules">
        <li><b>Nốt đen</b> kéo dài ${beats(M.VAL.q)}. Đọc là “ta.”</li>
        <li>Hai <b>nốt móc đơn</b> chia nhau một phách: mỗi nốt kéo dài nửa phách. Đọc là “ti-ti.”</li>
        <li><b>Nốt trắng</b> kéo dài ${beats(M.VAL.h)}.</li>
        <li><b>Nốt tròn</b> kéo dài ${beats(M.VAL.w)}.</li>
        <li><b>Dấu lặng đen</b> là ${beats(1)} im lặng.</li>
      </ul>
      ${score({ clef: 'treble', time: '4/4', notes: "C5q C5e C5e C5h | C5q rq C5h | C5w", play: true, bpm: M.BPM, label: "Nốt đen, hai nốt móc đơn, nốt trắng; nốt đen, dấu lặng đen, nốt trắng; nốt tròn" })}
      <p>Dấu lặng cũng là một phần của tiết tấu: phách vẫn tiếp tục dù không ai chơi.</p>`,
    cam: cam('notes', 30, { dy: 0.4 }), lit: 'eighths', look: {}, scene: 'notes',
    fig: "Năm giá trị, mỗi giá trị đặt trên số phách của nó",
  },
  {
    kicker: "5.4 · Lớp 2–4", title: "Các phách theo nhóm", sub: "ô nhịp, vạch nhịp và số chỉ nhịp",
    body: `
      <p class="lede">Các phách đi theo nhóm. Phách đầu tiên của mỗi nhóm là phách <b>mạnh</b>.</p>
      <p>Trên giấy, các <b>vạch nhịp</b> chia bản nhạc thành các <b>ô nhịp</b>. Mỗi ô nhịp chứa một nhóm.</p>
      <p>Ở nhịp <b>4/4</b> có ${M.METERS[0][0]} phách trong một ô nhịp: MẠNH, nhẹ, nhẹ, nhẹ. Các bản hành khúc thường theo nhịp 4.</p>
      <p>Ở nhịp <b>3/4</b> có ${M.METERS[1][0]}: MẠNH, nhẹ, nhẹ. Điệu valse theo nhịp 3.</p>
      ${listen(Array.from({ length: 8 }, (_, i) => i % 4 ? 'C5q' : "C5q>").join(' '), { bpm: 120, text: "Chơi nhịp 4/4" })}
      ${listen(Array.from({ length: 9 }, (_, i) => i % 3 ? 'C5q' : "C5q>").join(' '), { bpm: 120, text: "Chơi nhịp 3/4" })}
      <p>Số ở trên của số chỉ nhịp cho biết mỗi ô nhịp có bao nhiêu phách.</p>`,
    cam: cam('meter', 32, { dy: -0.4 }), lit: 'three', look: {}, scene: 'meter',
    fig: "Nhóm 4 và nhóm 3",
  },
  {
    kicker: "5.5 · Lớp K–3", title: "Nhanh và chậm", sub: 'tempo',
    body: `
      <p class="lede"><b>Tốc độ</b> là phách đi nhanh hay chậm.</p>
      <p>Các nhạc sĩ đếm tốc độ bằng số phách mỗi phút. Số càng lớn thì phách càng nhanh.</p>
      <ul class="rules">${M.TEMPI.map(([t, m, b]) => `<li><b><i>${t[0].toUpperCase() + t.slice(1)}</i></b>: ${m}, khoảng ${b} phách mỗi phút</li>`).join('')}</ul>
      <p>Trong ${M.RUN} giây, máy gõ nhịp chậm đung đưa ${M.beatsIn(M.TEMPI[0][2], M.RUN)} lần còn máy gõ nhịp nhanh đung đưa ${M.beatsIn(M.TEMPI[2][2], M.RUN)} lần.</p>
      ${listen(BUNS_SCORE.replace(/\|/g, ''), { bpm: 60, text: "Hot cross buns, chậm" })}
      ${listen(BUNS_SCORE.replace(/\|/g, ''), { bpm: 160, text: "Hot cross buns, nhanh" })}
      <p>Cùng một bài hát có thể nhanh hoặc chậm. Tốc độ nhanh có thể gợi cảm giác vui hoặc bận rộn; tốc độ chậm thì gợi cảm giác bình yên hoặc buồn.</p>`,
    cam: cam('tempo', 30, { dy: -0.6 }), lit: 'allegro', look: {}, scene: 'tempo',
    fig: "Largo, andante, allegro",
  },
];

// breakdowns, one per assembly in world.js
const val = (v, more) => ({ text: more, facts: () => [['lasts', v === 'e' ? "mỗi nốt nửa phách" : v === 'r' ? "1 phách im lặng" : beats(M.VAL[v])]] });
export const PLATES = {
  drum: { text: "Một tiếng gõ cho mỗi phách.", facts: () => [["phách mỗi phút", `${M.BPM}`]] },
  beats: { text: "Mỗi khối là một phách. Khối màu đỏ là phách đang diễn ra.", facts: s => [['beat', `${M.beatAt(s.c).b % 8 + 1} trên 8`]] },
  metronome: { text: "Nó đung đưa một lần cho mỗi phách.", facts: () => [["phách mỗi phút", `${M.BPM}`], ["một phách", `${M.BEAT} s`]] },
  steady: { text: "Đều đặn: các phách cách đều nhau.", facts: s => [['count', `${M.beatAt(s.c).b % 4 + 1}`]] },
  beatRow: { text: "Phách vẫn tiếp tục đều đặn bên dưới lời hát.", facts: () => [['beats', `${M.total(M.BUNS)}`]] },
  words: { text: "Những âm dài và ngắn: tiết tấu của lời hát.", facts: () => [["ngắn (1 phách)", `${M.BUNS.filter(b => b[1] === 'q').length}`], ["dài (2 phách)", `${M.BUNS.filter(b => b[1] === 'h').length}`]] },
  playhead: { text: "Vị trí hiện tại của bài hát.", facts: s => [['beat', `${M.beatAt(s.c).b % M.total(M.BUNS) + 1}`]] },
  quarter: val('q', "Nốt đen: “ta.”"),
  eighths: val('e', "Hai nốt móc đơn trong một phách: “ti-ti.”"),
  half: val('h', "Nốt trắng: ngân hai phách."),
  rest: val('r', "Dấu lặng đen: một phách im lặng."),
  whole: val('w', "Nốt tròn: ngân bốn phách."),
  playhead2: { text: "Đếm theo, từng phách một.", facts: () => [["phách tất cả", `${M.READ_BEATS}`]] },
  four: { text: "4/4: bốn phách trong một ô nhịp.", facts: () => [['strong', "phách 1"], ['weak', "phách 2, 3, 4"]] },
  three: { text: "3/4: ba phách trong một ô nhịp.", facts: () => [['strong', "phách 1"], ['weak', "phách 2, 3"]] },
  ...Object.fromEntries(M.TEMPI.map(([t, m, b]) => [t, { text: `${t[0].toUpperCase() + t.slice(1)}: ${m}.`, facts: () => [["phách mỗi phút", `${b}`], [`phách trong ${M.RUN} giây`, `${M.beatsIn(b, M.RUN)}`]] }])),
};
