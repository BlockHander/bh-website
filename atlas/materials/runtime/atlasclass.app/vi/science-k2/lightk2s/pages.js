// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });

export const PAGES = [
  {
    kicker: "Chương 4", title: "Ánh sáng và âm thanh", sub: "làm nó rung để nghe, chiếu sáng để thấy",
    body: `
      <p class="lede">Gõ vào một cái trống. Mặt trống rung lên. Bạn nghe thấy một âm thanh.</p>
      <p>Đặt ít gạo lên trên. Hạt gạo nhảy lên mỗi lần bạn gõ.</p>
      <p>Sự rung tạo ra âm thanh. Và âm thanh cũng có thể làm vật rung.</p>`,
    cam: cam('open', 22, { dy: 2.0, dx: 0.6 }), lit: 'grains0', look: {}, scene: 'open',
    fig: "Một cái trống và những hạt gạo nhảy",
  },
  {
    kicker: "4.1 · Lớp 1", title: "Rung để tạo ra âm thanh", sub: "một sợi dây được gảy",
    body: `
      <p class="lede">Gảy một sợi dây căng. Nó rung qua rung lại rất nhanh.</p>
      <p>Khi dây rung, bạn nghe thấy tiếng. Khi dây ngừng rung, tiếng cũng ngừng.</p>
      <p>Rung nhanh qua lại gọi là <b>rung động</b>. Âm thanh đến từ những vật rung động.</p>
      <p>Hãy chạm vào cổ họng và ngân nga. Bạn có cảm thấy nó rung không?</p>`,
    cam: cam('string', 22, { dy: 2.0 }), lit: 'string1', look: {}, scene: 'string',
    fig: "Một sợi dây được gảy",
  },
  {
    kicker: '4.2 · Grade 1', title: "Chúng ta nhìn thấy nhờ ánh sáng", sub: "một quả bóng trong hộp tối",
    body: `
      <p class="lede">Một quả bóng nằm trong một cái hộp đóng kín. Bên trong tối đen. Bạn không thấy quả bóng.</p>
      <p>Bật đèn pin lên. Ánh sáng chiếu vào quả bóng. Ánh sáng bật khỏi quả bóng và đi vào mắt bạn.</p>
      <p>Bây giờ bạn thấy nó. Chúng ta chỉ nhìn thấy vật khi có <b>ánh sáng</b>.</p>`,
    cam: cam('see', 22, { dy: 2.0, dx: -0.4 }), lit: 'light2', look: {}, scene: 'see',
    fig: "Tối, rồi sáng",
  },
  {
    kicker: "4.3 · Lớp 1", title: "Đi qua hoặc bị chắn", sub: "trong suốt, mờ đục và chắn sáng",
    body: `
      <p class="lede">Chiếu đèn vào một bức tường. Đặt một tấm chắn ở giữa.</p>
      <ul class="rules">${M.SHEETS3.map(s => `<li><b>${s.name}</b> là ${s.kind}: ${s.pass === 1 ? "gần như tất cả ánh sáng đi qua" : s.pass > 0 ? "một phần ánh sáng đi qua" : "không có ánh sáng nào đi qua"}.</li>`).join('')}</ul>
      <p>Khi ánh sáng bị chắn, một vùng tối nằm phía sau tấm chắn. Vùng tối đó là <b>cái bóng</b>.</p>`,
    cam: cam('block', 25, { dy: 1.8 }), lit: 'sheet3', look: {}, scene: 'block',
    fig: "Ba tấm trong chùm sáng",
  },
  {
    kicker: "4.4 · Lớp 1", title: "Gương", sub: "ánh sáng bật lại",
    body: `
      <p class="lede">Ánh sáng chạm vào gương và bật ra.</p>
      <p>Khi gương hướng thẳng vào ánh sáng, nó hắt ánh sáng thẳng trở lại. Xoay gương một chút. Ánh sáng đi theo hướng mới.</p>
      <p>Xoay đúng chỗ, ánh sáng sẽ rơi vào đích.</p>`,
    cam: cam('mirror', 25, { dy: 2.0, dx: -0.4 }), lit: 'mirror4', look: {}, scene: 'mirror',
    fig: "Gương làm ánh sáng đổi hướng",
  },
  {
    kicker: "4.5 · Lớp 1", title: "Nói chuyện từ xa", sub: "gửi tin nhắn bằng âm thanh hoặc ánh sáng",
    body: `
      <p class="lede">Nói vào một cái cốc. Giọng của bạn làm sợi dây rung. Sự rung chạy dọc sợi dây đến cái cốc kia.</p>
      <p>Bạn của bạn nghe thấy bạn, dù ở rất xa.</p>
      <p>Bạn cũng có thể gửi tin nhắn bằng ánh sáng. Nháy đèn pin ${M.BLINKS5} lần. Điều đó có thể có nghĩa là “Mình ở đây.”</p>
      <p>Con người đã làm ra nhiều dụng cụ để nói chuyện từ xa, như điện thoại và đèn trên tàu thuyền.</p>`,
    cam: cam('phone', 26, { dy: 1.1 }), lit: 'phone5', look: {}, scene: 'phone',
    fig: "Một chiếc điện thoại cốc và một tín hiệu đèn pin",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  drum0: { text: "Gõ vào, mặt trống sẽ rung.", facts: s => [['skin', M.shake0(s.c) > 0.1 ? 'shaking' : 'still']] },
  stick0: { text: "Cây dùi gõ vào trống.", facts: () => [["gõ một vòng", `${M.HITS0}`]] },
  grains0: { text: "Gạo trên mặt trống nhảy lên khi trống rung.", facts: s => [['rice', M.jump0(s.c) > 0.05 ? 'jumping' : 'resting']] },
  posts1: { text: "Hai cột giữ cho dây căng.", facts: () => [] },
  string1: { text: "Khi được gảy, dây rung và phát ra âm thanh.", facts: s => [['sound', M.sounding1(s.c) ? 'yes' : 'no']] },
  box2: { text: "Khi đóng kín, bên trong tối đen.", facts: s => [['inside', M.on2(s.c) > 0.5 ? 'lit' : 'dark']] },
  ball2: { text: "Bạn thấy nó khi ánh sáng bật khỏi nó vào mắt bạn.", facts: s => [["bạn có thấy nó không?", M.on2(s.c) > 0.5 ? 'yes' : 'no']] },
  light2: { text: "Đèn pin tạo ra ánh sáng.", facts: s => [['flashlight', M.on2(s.c) > 0.5 ? 'on' : 'off']] },
  torch3: { text: "Ánh sáng chiếu vào bức tường.", facts: () => [] },
  wall3: { text: "Sáng ở chỗ ánh sáng rơi vào; tối trong bóng.", facts: s => [['spot', M.passNow3(s.c) > 0.9 ? 'bright' : M.passNow3(s.c) > 0.2 ? 'dim' : 'shadow']] },
  sheet3: { text: "Một số tấm cho ánh sáng đi qua. Một số tấm chắn ánh sáng lại.", facts: s => [['sheet', M.SHEETS3[M.which3(s.c)].name], ["chính là", M.SHEETS3[M.which3(s.c)].kind]] },
  torch4: { text: "Ánh sáng chiếu vào gương.", facts: () => [] },
  mirror4: { text: "Ánh sáng bật ra khỏi gương. Hãy xoay gương để nhắm hướng.", facts: s => [['turned', `${Math.round(-M.TURN4(s.c))}°`]] },
  target4: { text: "Ánh sáng đến được đích khi gương được xoay đúng chỗ.", facts: s => [['hit?', M.onTarget4(s.c) ? 'yes' : 'no']] },
  phone5: { text: "Giọng của bạn làm dây rung. Bạn của bạn nghe thấy.", facts: s => [['string', M.talk5(s.c) > 0.1 ? 'shaking' : 'still']] },
  lamp5: { text: "Những lần nháy sáng mang theo một tin nhắn.", facts: s => [['blinks', `${M.blinksSeen5(s.c)} of ${M.BLINKS5}`]] },
};
