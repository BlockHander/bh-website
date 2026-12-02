// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every song and section comes from model.js; every example plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
// a melody written as measures of four beats: barlines put back between the model's notes
const bars = src => { const out = []; let t = 0; for (const tok of src.split(' ')) { if (t && t % 4 === 0) out.push('|'); out.push(tok); t += { w: 4, h: 2, q: 1, e: 0.5 }[tok.at(-1)]; } return out.join(' '); };
const TW = M.PHRASES.map(p => p.play).join(' ');

export const PAGES = [
  {
    kicker: "Chương 8", title: "Hình thức âm nhạc", sub: "giống và khác: lặp lại, AB, ABA, bài đuổi",
    body: `
      <p class="lede"><b>Hình thức</b> là kế hoạch của một bản nhạc: những phần nào giống nhau, và những phần nào khác nhau.</p>
      <p>Ta gọi tên các phần bằng chữ cái. Phần đầu tiên là <b>A</b>. Một phần mới là <b>B</b>. Khi phần đầu quay lại, nó lại là <b>A</b>.</p>
      <p>Hãy lắng nghe điều gì quay trở lại. Nghe lại một phần bạn đã biết giống như gặp lại một người bạn.</p>
      <p>${listen(TW, { bpm: 140, text: "“Twinkle, Twinkle, Little Star”: A, B, A" })}</p>`,
    cam: cam('open', 32, { dy: 0.2, el: 8 }), lit: 'openA2', look: {}, scene: 'open',
    fig: "A, B, A",
  },
  {
    kicker: "8.1 · Lớp K–2", title: "Giống và khác", sub: "câu nhạc: những câu văn của âm nhạc",
    body: `
      <p class="lede"><b>Câu nhạc</b> là một câu văn của âm nhạc. Nó kết thúc ở chỗ bạn sẽ lấy hơi.</p>
      <p>“Twinkle, Twinkle, Little Star” có ${M.PHRASES.length} câu nhạc. Một số câu thì <b>giống nhau</b>. Một số câu thì <b>khác nhau</b>.</p>
      ${[0, 2, 4].map(i => score({ clef: 'treble', time: i ? null : '4/4', notes: bars(M.PHRASES[i].play + ' ' + M.PHRASES[i + 1].play), under: [M.PHRASES[i].kind, ...Array(6).fill(null), M.PHRASES[i + 1].kind, ...Array(6).fill(null)], play: true, bpm: 140, label: `Câu ${i + 1} và câu ${i + 2}, mang chữ ${M.PHRASES[i].kind} và ${M.PHRASES[i + 1].kind}` })).join('')}
      <p>Câu ${M.PHRASES.findIndex(p => p.kind === 'c') + 1} và câu ${M.PHRASES.findLastIndex(p => p.kind === 'c') + 1} giống nhau. Hai câu cuối giống hai câu đầu.</p>
      <p>Trong hình, những câu giống nhau có các hạt cùng màu. Hạt càng cao thì nốt càng cao.</p>`,
    cam: cam('same', 36, { dy: -0.3 }), lit: 'phrase4', look: {}, scene: 'same',
    fig: "Sáu câu nhạc của “Twinkle, Twinkle”",
  },
  {
    kicker: "8.2 · Lớp 2–3", title: "Dấu lặp", sub: "chơi lại lần nữa",
    body: `
      <p class="lede"><b>Dấu lặp</b> bảo bạn chơi lại một phần.</p>
      <p>Nó gồm một vạch nhịp dày và một vạch nhịp mỏng với hai chấm. Hai chấm hướng về phần nhạc cần lặp lại. Chơi đến dấu lặp kết thúc, quay về dấu lặp bắt đầu, và chơi phần đó thêm một lần nữa.</p>
      <p>Trong hình, ô nhịp đầu tiên của bài “Hot Cross Buns” nằm giữa các dấu lặp. Ba ô nhịp được viết ra, nhưng bốn ô nhịp được chơi.</p>
      ${score({ clef: 'treble', time: '4/4', notes: `${M.HOT.m1} | ${M.HOT.m1} | ${M.HOT.m2} | ${M.HOT.m3}`, play: true, bpm: 110, label: "Hot Cross Buns viết ra đầy đủ: ô nhịp đầu hai lần, rồi thêm hai ô nữa" })}
      <p>Dấu lặp giúp khỏi phải viết cùng một đoạn nhạc hai lần.</p>`,
    cam: cam('repeat', 44, { dy: 0.4 }), lit: 'repeats', look: {}, scene: 'repeat',
    fig: "Ô nhịp 1, hai lần",
  },
  {
    kicker: "8.3 · Lớp 2–4", title: "Hình thức AB", sub: "hai phần khác nhau",
    body: `
      <p class="lede">Một bản nhạc có <b>hình thức AB</b> gồm hai phần, và chúng khác nhau. Nó còn gọi là hình thức <b>hai đoạn</b>, từ chữ “hai”.</p>
      <p>Đây là một giai điệu ngắn được viết cho trang này.</p>
      <p>${listen(M.AB.A, { bpm: 110, text: 'A' })} ${listen(M.AB.B, { bpm: 110, text: 'B' })} ${listen(`${M.AB.A} ${M.AB.B}`, { bpm: 110, text: "A rồi B" })}</p>
      <p>Phần A đi mượt mà theo các phách đều, lên xuống quanh ba nốt giống nhau. Phần B thì khác: các nốt nhanh hơn, leo cao hơn.</p>
      <p>Hãy lắng nghe sự thay đổi. Một phần mới có thể có nốt mới, tiết tấu mới hoặc cảm xúc mới.</p>`,
    cam: cam('ab', 30), lit: 'sectionB', look: {}, scene: 'ab',
    fig: "A, rồi B",
  },
  {
    kicker: "8.4 · Lớp 2–4", title: "Hình thức ABA", sub: "đi xa, rồi về nhà",
    body: `
      <p class="lede">Trong <b>hình thức ABA</b>, phần đầu quay lại ở cuối. Nó còn gọi là hình thức <b>ba đoạn</b>, từ chữ “ba”.</p>
      <p>“Twinkle, Twinkle, Little Star” có hình thức ABA.</p>
      <ul class="rules">
        <li><b>A</b>: “Twinkle, twinkle, little star, how I wonder what you are!”</li>
        <li><b>B</b>: “Up above the world so high, like a diamond in the sky.”</li>
        <li><b>A</b>: “Twinkle, twinkle, little star, how I wonder what you are!”</li>
      </ul>
      <p>${M.SECTIONS.map(([L, s], i) => listen(s, { bpm: 140, text: `${i + 1}: ${L}` })).join(' ')}</p>
      <p>ABA giống như một chuyến đi: rời nhà, đến một nơi mới, rồi trở về nhà.</p>`,
    cam: cam('aba', 32, { dy: -0.5 }), lit: 'home', look: {}, scene: 'aba',
    fig: "Twinkle, Twinkle: A, B, A",
  },
  {
    kicker: "8.5 · Lớp 3–5", title: "Bài đuổi", sub: "một giai điệu, bắt đầu vào những lúc khác nhau",
    body: `
      <p class="lede">Trong một <b>bài đuổi</b>, mọi người hát cùng một giai điệu, nhưng bắt đầu vào những lúc khác nhau.</p>
      <p>Trong “Frère Jacques” (“Are You Sleeping?”), cứ ${M.ENTRY} ô nhịp lại có một bè mới bắt đầu. Khi một nhóm hát “Brother John,” thì nhóm tiếp theo bắt đầu hát “Are you sleeping?”</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.FRERE.slice(0, 4).join(' | ') }] }, { clef: 'treble', voices: [{ notes: `rw | rw | ${M.FRERE.slice(0, 2).join(' | ')}` }] }], time: '4/4', label: "Bốn ô nhịp đầu của Frère Jacques như một bài đuổi: bè thứ hai nghỉ hai ô nhịp, rồi bắt đầu" })}
      <p>${listen(M.FRERE.join(' '), { bpm: 120, text: "Một giọng" })} ${listen([`${M.FRERE.join(' ')} rw rw`, `rw rw ${M.FRERE.join(' ')}`], { bpm: 120, text: "Hai bè, như một bài đuổi" })}</p>
      <p>Giai điệu được viết sao cho các phần của nó khớp với nhau khi chồng lên nhau. Với ${M.VOICES} bè, bài hát kéo dài ${M.MEASURES} ô nhịp thay vì ${M.FRERE.length}.</p>
      <p>“Row, Row, Row Your Boat” cũng là một bài đuổi.</p>`,
    cam: cam('round', 38, { dx: -0.6, dy: 0.3 }), lit: 'roundhead', look: {}, scene: 'round',
    fig: "“Frère Jacques” ba bè",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  openA: { text: "Phần đầu tiên.", facts: () => [['letter', 'A']] },
  openB: { text: "Một phần mới.", facts: () => [['letter', 'B']] },
  openA2: { text: "Phần đầu tiên quay lại.", facts: () => [['letter', 'A'], ['form', 'ABA']] },
  ...Object.fromEntries(M.PHRASES.map((p, i) => [`phrase${i + 1}`, { text: `“${p.words}”`, facts: () => [['phrase', `${i + 1} of ${M.PHRASES.length}`], ["giống như", M.PHRASES.map((q, j) => j !== i && q.kind === p.kind ? `${j + 1}` : null).filter(Boolean).join(', ') || 'none']] }])),
  staff: { text: "“Hot Cross Buns”, với ô nhịp đầu nằm trong các dấu lặp.", facts: () => [['written', "3 ô nhịp"], ['played', "4 ô nhịp"]] },
  notes: { text: "Mỗi nốt chuyển sang màu đỏ khi nó vang lên.", facts: s => [['beat', `${Math.min(Math.floor(M.beatNow(s.c)) + 1, M.PLAYED_BEATS)} of ${M.PLAYED_BEATS}`]] },
  repeats: { text: "Dấu lặp bắt đầu và kết thúc: hai chấm hướng về phần nhạc cần lặp lại.", facts: () => [['repeat', "ô nhịp 1"]] },
  playhead: { text: "Vị trí hiện tại của người chơi.", facts: s => { const w = M.whereHot(M.beatNow(s.c)); return [['measure', `${w.m}`], ["lần chơi", `${w.pass}`]]; } },
  sectionA: { text: "Ý tưởng đầu tiên.", facts: () => [['beats', `${M.beats(M.AB.A)}`]] },
  sectionB: { text: "Một ý tưởng khác.", facts: () => [['beats', `${M.beats(M.AB.B)}`]] },
  playhead3: { text: "Vị trí hiện tại của bản nhạc.", facts: s => [['in', M.abAt(s.c) * (M.beats(M.AB.A) + M.beats(M.AB.B)) < M.beats(M.AB.A) ? 'A' : 'B']] },
  abaA: { text: "A: phần đầu tiên.", facts: () => [['phrases', "1 và 2"]] },
  abaB: { text: "B: phần giữa, khác với phần đầu.", facts: () => [['phrases', "3 và 4"]] },
  abaA2: { text: "A lần nữa: giống phần đầu tiên.", facts: () => [['phrases', "5 và 6"]] },
  home: { text: "Phần đầu tiên quay lại ở cuối.", facts: () => [['form', 'ABA'], ["còn gọi là", 'ternary']] },
  ...Object.fromEntries(Array.from({ length: M.VOICES }, (_, v) => [`voice${v + 1}`, { text: `Bè ${v + 1}.`, facts: s => { const m = M.voiceMeasure(v, M.roundAt(s.c)); return [["bắt đầu ở ô nhịp", `${M.ENTRY * v + 1}`], ['singing', m < 0 ? "chưa" : m >= M.FRERE.length ? 'done' : `measure ${m + 1}`]]; } }])),
  roundhead: { text: "Những lời khác nhau cùng lúc, và chúng khớp với nhau.", facts: s => [['measure', `${Math.min(Math.floor(M.roundAt(s.c)) + 1, M.MEASURES)} of ${M.MEASURES}`]] },
};
