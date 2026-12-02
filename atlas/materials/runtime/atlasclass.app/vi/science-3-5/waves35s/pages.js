// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const code = s => s.split('').join(' ').replace(/\./g, '•').replace(/-/g, '–');

export const PAGES = [
  {
    kicker: "Chương 5", title: "Sóng và thông tin", sub: "gợn sóng, quy luật và mã",
    body: `
      <p class="lede">Một <b>sóng</b> là một quy luật chuyển động. Sóng mang năng lượng từ nơi này đến nơi khác, và các quy luật có thể mang thông điệp.</p>
      <p>Trong hình, sóng chạy trên mặt nước từ trái sang phải. Chiếc phao màu đỏ cưỡi trên chúng: lên qua mỗi đỉnh sóng, xuống vào mỗi hõm sóng.</p>`,
    cam: { target: [ST.wave, 0.2, 0], az: -18, el: 22, dist: 34 }, lit: 'water1', look: {}, scene: 'wave',
    fig: "Sóng trên mặt nước",
  },
  {
    kicker: "5.1 · Lớp 4", title: "Các phần của một sóng", sub: "đỉnh sóng, hõm sóng, biên độ và bước sóng",
    body: `
      <p class="lede">Sóng nước có quy luật đều đặn gồm những chỗ cao và chỗ thấp.</p>
      <ul class="rules">
        <li>Một <b>đỉnh sóng</b> là điểm cao. Một <b>hõm sóng</b> là điểm thấp.</li>
        <li><b>Biên độ</b> là độ cao của một đỉnh sóng so với mực nước yên lặng. Ở đây nó là ${M.AMP} m (kích thước giả định).</li>
        <li><b>Bước sóng</b> là khoảng cách từ một đỉnh sóng đến đỉnh sóng kế tiếp. Ở đây nó là ${M.LAMBDA} m.</li>
      </ul>
      <p>Cứ ${M.PERIOD} giây lại có một đỉnh sóng mới đến chỗ chiếc phao. Trong ${M.RUN} giây, có ${M.CRESTS} đỉnh sóng đi qua.</p>`,
    cam: { target: [ST.wave, 0.6, 0], az: 0, el: 10, dist: 32 }, lit: 'amp1', look: {}, scene: 'wave',
    fig: "Biên độ và bước sóng",
  },
  {
    kicker: "5.2 · Lớp 4", title: "Sóng làm vật chuyển động", sub: "năng lượng truyền đi; nước thì ở yên",
    body: `
      <p class="lede">Hãy nhìn chiếc phao màu đỏ. Nó nhấp nhô lên xuống, nhưng vẫn ở yên một chỗ.</p>
      <p>Sóng chuyển động trên mặt nước, nhưng bản thân nước không đi theo nó. Thứ sóng mang đi là <b>năng lượng</b>. Năng lượng đó nâng chiếc phao lên và để nó rơi xuống.</p>
      <p>Một cơn sóng vào đến bờ có thể làm cát dịch chuyển và xô đổ đồ vật. Đó là năng lượng nó mang đến từ rất xa.</p>`,
    cam: { target: [ST.wave, 0.4, 1], az: -30, el: 14, dist: 26 }, lit: 'float1', look: {}, scene: 'wave',
    fig: "Một chiếc phao nhấp nhô tại chỗ",
  },
  {
    kicker: '5.3 · Grade 4', title: "Sóng lớn hơn, năng lượng nhiều hơn", sub: "biên độ, và âm thanh là một sóng",
    body: `
      <p class="lede">Một sóng có biên độ lớn hơn mang nhiều năng lượng hơn.</p>
      <p>Hai sóng trong hình có cùng bước sóng. Biên độ của sóng lớn là ${M.BIG} m, gấp ${M.TIMES} lần ${M.SMALL} m của sóng nhỏ (kích thước giả định). Nó nâng chiếc phao của nó lên cao gấp ${M.TIMES} lần.</p>
      <p><b>Âm thanh</b> cũng là một sóng. Mặt trống <b>rung</b>, chuyển động qua lại rất nhanh. Nó đẩy vào không khí, và sóng truyền qua không khí đến tai bạn. Đánh trống mạnh hơn, các rung động lớn hơn tạo ra âm thanh to hơn.</p>`,
    cam: { target: [ST.compare + 1, 0, 0], az: -20, el: 26, dist: 32 }, lit: 'big3', look: {}, scene: 'compare',
    fig: "Một sóng nhỏ và một sóng lớn",
  },
  {
    kicker: '5.4 · Grade 4', title: "Các quy luật mang thông điệp", sub: "Mã Morse",
    body: `
      <p class="lede">Một quy luật có thể mang một thông điệp. Trong <b>mã Morse</b>, mỗi chữ cái là một quy luật gồm các tín hiệu ngắn (chấm) và dài (gạch).</p>
      ${rows(['letter', 'code'], ['S', 'O', 'E', 'T'].map(l => [l, code(M.MORSE[l])]))}
      <p>Cái đèn nhấp nháy <b>${M.WORD}</b>, tín hiệu kêu cứu: ${M.marks.map(code).join('  ')}. Một gạch kéo dài gấp ${M.DASH} lần một chấm, và giữa các chữ cái có quãng nghỉ dài hơn.</p>
      <p>Cùng quy luật đó có thể được gửi bằng âm thanh, như tiếng bíp hay tiếng trống, hoặc bằng ánh sáng, như các lần nháy đèn từ một con tàu.</p>`,
    cam: { target: [ST.morse, 1.1, 0], az: 0, el: 22, dist: 28 }, lit: 'code4', look: {}, scene: 'morse',
    fig: "SOS bằng các lần nháy đèn",
  },
  {
    kicker: '5.5 · Grade 4', title: "Mã gồm các số 1 và 0", sub: "cách máy tính gửi hình ảnh",
    body: `
      <p class="lede">Máy tính và điện thoại gửi chữ, âm thanh và hình ảnh dưới dạng các quy luật chỉ có hai tín hiệu: bật và tắt, viết là <b>1</b> và <b>0</b>. Đây là một mã <b>kĩ thuật số</b>.</p>
      <p>Bức tranh là một lưới gồm ${M.COLS} nhân ${M.ROWS} ô. Mỗi ô được gửi đi dưới dạng một số: 1 nghĩa là có tô màu, 0 nghĩa là để trống. Các ô đến từng cái một, từng hàng một, và hình trái tim hiện ra.</p>
      <p>Mã có ${M.CELLS} số, và ${M.ONES} số trong đó là số 1. Một bức ảnh thật hoạt động theo cách giống như vậy, với hàng triệu ô.</p>`,
    cam: { target: [ST.pixels + 0.8, 0, 0], az: 0, el: 58, dist: 26 }, lit: 'ones5', look: {}, scene: 'pixels',
    fig: "Một hình trái tim, từng ô một",
  },
];

export const PLATES = {
  water1: { text: "Mặt nước. Quy luật của các đỉnh sóng và hõm sóng di chuyển sang phải.", facts: () => [['wavelength', `${M.LAMBDA} m`], ['amplitude', `${M.AMP} m`]] },
  calm1: { text: "Mực nước yên lặng: nơi nước nằm khi không có sóng.", facts: () => [] },
  float1: { text: "Một chiếc phao. Nó nhấp nhô lên xuống tại một chỗ khi sóng đi qua.", facts: s => [["độ cao lúc này", `${M.height(0, s.c).toFixed(1)} m`], ["số đỉnh sóng đã qua", String(M.passed(s.c))]] },
  amp1: { text: "Biên độ: từ mực nước yên lặng lên đến một đỉnh sóng.", facts: () => [['amplitude', `${M.AMP} m`]] },
  wl1: { text: "Bước sóng: từ một đỉnh sóng đến đỉnh sóng kế tiếp.", facts: () => [['wavelength', `${M.LAMBDA} m`], ["một đỉnh sóng đi qua mỗi", `${M.PERIOD} s`]] },
  small3: { text: "Một sóng nhỏ. Nó chỉ nâng chiếc phao của nó lên một chút.", facts: () => [['amplitude', `${M.SMALL} m`]] },
  big3: { text: "Một sóng lớn, cùng bước sóng. Nó mang nhiều năng lượng hơn.", facts: () => [['amplitude', `${M.BIG} m`], ["lần sóng nhỏ", String(M.TIMES)]] },
  lamp4: { text: "Một cái đèn tín hiệu. Các lần nháy ngắn là chấm và các lần nháy dài là gạch.", facts: s => [['lamp', M.flashAt(s.c) >= 0 ? 'on' : 'off']] },
  code4: { text: `Thông điệp ${M.WORD}, mỗi lần nháy là một dấu. Dấu màu đỏ là dấu đang được gửi.`, facts: () => M.marks.map((m, i) => [M.WORD[i], code(m)]) },
  grid5: { text: "Bức tranh: một lưới các ô, được gửi từng ô một.", facts: s => [["số ô đã nhận", `${M.sent(s.c)} of ${M.CELLS}`]] },
  ones5: { text: "Các số 1: những ô có tô màu tạo nên trái tim.", facts: () => [['1s', String(M.ONES)]] },
  zeros5: { text: "Các số 0: những ô trống xung quanh trái tim.", facts: () => [['0s', String(M.CELLS - M.ONES)]] },
};
