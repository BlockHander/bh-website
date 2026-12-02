// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every color name and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const list = xs => xs.slice(0, -1).join(', ') + ' and ' + xs.at(-1);

export const PAGES = [
  {
    kicker: "Chương 2", title: "Màu sắc", sub: "màu cơ bản, màu thứ cấp, màu nóng và màu lạnh",
    body: `
      <p class="lede"><b>Vòng màu</b> xếp các màu thành một vòng tròn, theo thứ tự của cầu vồng.</p>
      <p>Vòng màu này có ${M.WHEEL.length} màu: ${list(M.WHEEL)}. Rồi nó quay lại màu đỏ.</p>
      <p>Vòng màu giúp họa sĩ trộn màu vẽ và chọn những màu hợp nhau. Ở đây, từng múi lần lượt tiến lên phía trước.</p>`,
    cam: cam('open', 26, { el: 8 }), lit: 'w_red', look: {}, scene: 'open',
    fig: "Vòng màu",
  },
  {
    kicker: "2.1 · Lớp K–2", title: "Màu cơ bản", sub: "đỏ, vàng và lam",
    body: `
      <p class="lede">Các <b>màu cơ bản</b> của màu vẽ là ${list(M.PRIMARY)}.</p>
      <p>Bạn không thể tạo ra chúng bằng cách trộn các màu vẽ khác. Bạn bắt đầu từ chúng.</p>
      <p>Từ ${M.PRIMARY.length} màu này, bạn có thể trộn ra nhiều màu khác. Vì thế họa sĩ gọi chúng là màu cơ bản: chúng đến đầu tiên.</p>`,
    cam: cam('primary', 26, { dy: 0.2, el: 16 }), lit: 'drop', look: {}, scene: 'primary',
    fig: "Ba lọ màu vẽ",
  },
  {
    kicker: "2.2 · Lớp K–2", title: "Trộn các màu thứ cấp", sub: "hai màu cơ bản tạo ra một màu mới",
    body: `
      <p class="lede">Trộn hai màu cơ bản và bạn được một <b>màu thứ cấp</b>.</p>
      <ul class="rules">
        ${M.MIXES.map(([a, b, s]) => `<li>${a} + ${b} = <b>${s}</b></li>`).join('\n        ')}
      </ul>
      <p>Trên vòng màu, mỗi màu thứ cấp nằm giữa hai màu cơ bản tạo ra nó.</p>
      <p>Hãy thử với màu vẽ: thêm một chút màu này sẽ làm hỗn hợp đổi màu. Thêm nhiều màu vàng hơn sẽ được màu vàng cam.</p>`,
    cam: cam('mix', 32), lit: 'mix_green', look: {}, scene: 'mix',
    fig: "Hai màu cơ bản tạo ra một màu thứ cấp",
  },
  {
    kicker: "2.3 · Lớp 1–3", title: "Màu nóng và màu lạnh", sub: "hai nửa của vòng màu",
    body: `
      <p class="lede">Vòng màu chia làm hai nửa.</p>
      <p><b>Màu nóng</b> là ${list(M.WARM)}. Chúng làm ta nhớ đến lửa và mặt trời.</p>
      <p><b>Màu lạnh</b> là ${list(M.COOL)}. Chúng làm ta nhớ đến nước, bầu trời và lá cây.</p>
      <p>Màu nóng có thể làm bức tranh có cảm giác nóng hoặc hào hứng. Màu lạnh có thể làm nó có cảm giác bình yên hoặc lạnh lẽo. Màu nóng cũng có vẻ như tiến lên phía trước, còn màu lạnh có vẻ như lùi ra sau.</p>`,
    cam: cam('temp', 28), lit: 'warm', look: {}, scene: 'temp',
    fig: "Ấm và lạnh",
  },
  {
    kicker: "2.4 · Lớp 3–5", title: "Sắc nhạt và sắc đậm", sub: "sáng hơn và tối hơn",
    body: `
      <p class="lede">Bạn có thể làm một màu sáng hơn hoặc tối hơn.</p>
      <p>Thêm <b>màu trắng</b> vào một màu và bạn được một <b>sắc nhạt</b>. Màu hồng là một sắc nhạt của màu đỏ.</p>
      <p>Thêm <b>màu đen</b> vào một màu và bạn được một <b>sắc đậm</b>. Màu đỏ sẫm là một sắc đậm của màu đỏ.</p>
      <p>Một màu sáng hay tối đến mức nào gọi là <b>độ sáng</b> của nó. Đây là ${M.STEPS} sắc nhạt và ${M.STEPS} sắc đậm của màu đỏ. Mỗi bước thêm một chút màu trắng hoặc màu đen.</p>`,
    cam: cam('value', 34), lit: 'pure', look: {}, scene: 'value',
    fig: "Sắc nhạt và sắc đậm của màu đỏ",
  },
  {
    kicker: "2.5 · Lớp 3–5", title: "Màu bổ sung", sub: "đối diện nhau trên vòng màu",
    body: `
      <p class="lede"><b>Màu bổ sung</b> nằm đối diện nhau, thẳng qua vòng màu.</p>
      <ul class="rules">
        ${M.PAIRS.map(([a, b]) => `<li>${a} và ${b}</li>`).join('\n        ')}
      </ul>
      <p>Đặt cạnh nhau, các màu bổ sung làm nhau trông tươi sáng hơn. Họa sĩ dùng chúng để làm một vật nổi bật lên, như một chú chim đỏ giữa lá xanh.</p>
      <p>Mỗi cặp gồm một màu cơ bản và màu thứ cấp được trộn từ hai màu cơ bản còn lại.</p>`,
    cam: cam('comp', 26), lit: 'pair', look: {}, scene: 'comp',
    fig: "Thẳng qua vòng màu",
  },
];

// breakdowns, one per assembly in world.js
const hue = h => M.PRIMARY.includes(h)
  ? { text: `${h[0].toUpperCase() + h.slice(1)}: một màu cơ bản.`, facts: () => [['kind', 'primary'], ['complement', M.complement(h)], ['family', M.WARM.includes(h) ? 'warm' : 'cool']] }
  : { text: `${h[0].toUpperCase() + h.slice(1)}: một màu thứ cấp.`, facts: () => [["được trộn từ", M.MIXES.find(m => m[2] === h).slice(0, 2).join(' + ')], ['complement', M.complement(h)], ['family', M.WARM.includes(h) ? 'warm' : 'cool']] };
export const PLATES = {
  ...Object.fromEntries(M.WHEEL.flatMap(h => [[`w_${h}`, hue(h)], [`c_${h}`, hue(h)]])),
  jars: { text: "Ba màu cơ bản của màu vẽ.", facts: () => [['primaries', M.PRIMARY.join(', ')]] },
  drop: { text: "Một màu cơ bản không thể trộn từ các màu vẽ khác.", facts: () => [["bao nhiêu", `${M.PRIMARY.length}`]] },
  mixpage: { text: "Mỗi hàng trộn hai màu cơ bản.", facts: () => [['mixes', `${M.MIXES.length}`]] },
  ...Object.fromEntries(M.MIXES.map(([a, b, s]) => [`mix_${s}`, { text: `${a} + ${b} = ${s}.`, facts: () => [['mix', `${a} + ${b}`], ['makes', s]] }])),
  warm: { text: "Nửa nóng của vòng màu.", facts: () => [['warm', M.WARM.join(', ')]] },
  cool: { text: "Nửa lạnh của vòng màu.", facts: () => [['cool', M.COOL.join(', ')]] },
  tints: { text: "Màu đỏ thêm màu trắng.", facts: () => [['tints', `${M.STEPS}`], ["tạo ra", 'lighter']] },
  shades: { text: "Màu đỏ thêm màu đen.", facts: () => [['shades', `${M.STEPS}`], ["tạo ra", 'darker']] },
  pure: { text: "Màu đỏ, không thêm gì.", facts: () => [['hue', 'red']] },
  ring: { text: "Từng bước một.", facts: s => { const v = M.valueAt(s.c); return [['step', v > 0 ? `tint ${v}` : v < 0 ? `shade ${-v}` : 'red']]; } },
  pair: { text: "Các màu bổ sung nằm đối diện nhau, thẳng qua vòng màu.", facts: s => [['pair', M.PAIRS[M.compAt(s.c).k].join(' and ')]] },
};
