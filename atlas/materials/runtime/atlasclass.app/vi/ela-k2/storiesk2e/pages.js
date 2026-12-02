// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The story and every part of it come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const story = `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0"><p><b>${M.TITLE}</b></p><p>${M.STORY.join(' ')}</p></blockquote>`;

export const PAGES = [
  {
    kicker: "Chương 4", title: "Đọc truyện", sub: "ai, ở đâu, chuyện gì xảy ra và vì sao điều đó quan trọng",
    body: `
      <p class="lede">Một câu chuyện có người hoặc con vật trong đó. Có những chuyện xảy ra với họ.</p>
      ${story}
      <p>Chương này đọc câu chuyện này theo năm cách.</p>`,
    cam: cam('open', 28, { dy: 0.2, el: 8 }), lit: 'pip0', look: {}, scene: 'open',
    fig: "Bản đồ câu chuyện",
  },
  {
    kicker: "4.1 · Mẫu giáo", title: "Ai và ở đâu", sub: "nhân vật và bối cảnh",
    body: `
      <p class="lede"><b>Nhân vật</b> là những ai mà câu chuyện kể về.</p>
      <p>Trong ${M.TITLE}, các nhân vật là ${M.CHARACTERS.map(([n, w]) => `${n}, ${w}`).join(', and ')}.</p>
      <p><b>Bối cảnh</b> là nơi và lúc câu chuyện xảy ra. Ở đây là ${M.SETTING.where}, vào ${M.SETTING.when}.</p>`,
    cam: cam('who', 25, { dy: 0.8 }), lit: 'pip1', look: {}, scene: 'who',
    fig: "Câu chuyện được diễn lại",
  },
  {
    kicker: "4.2 · Mẫu giáo và lớp 1", title: "Mở đầu, giữa truyện, kết thúc", sub: "kể lại câu chuyện",
    body: `
      <p class="lede">Để <b>kể lại</b> một câu chuyện, hãy kể những gì xảy ra theo thứ tự.</p>
      <ul class="rules">${M.PARTS.map(p => `<li><b>${p.name[0].toUpperCase() + p.name.slice(1)}:</b> ${p.says}</li>`).join('')}</ul>
      <p>Hãy dùng các sự việc lớn. Bỏ qua các sự việc nhỏ.</p>`,
    cam: cam('bme', 29, { dy: 0.2 }), lit: 'now2', look: {}, scene: 'bme',
    fig: "Ba thẻ truyện",
  },
  {
    kicker: "4.3 · Lớp 1 và lớp 2", title: "Nhân vật cảm thấy thế nào", sub: "cảm xúc thay đổi khi có chuyện xảy ra",
    body: `
      <p class="lede">Nhân vật có cảm xúc, giống như bạn.</p>
      <p>Pip vui khi con diều của bạn ấy bay. Bạn ấy buồn khi nó bị mắc kẹt. Câu chuyện nói: “She felt sad.”</p>
      <p>Khi Bo giúp, mọi việc tốt lên. Đến cuối truyện, Pip lại vui.</p>`,
    cam: cam('feel', 29, { dy: -0.2 }), lit: 'now3', look: {}, scene: 'feel',
    fig: "Cảm xúc của Pip",
  },
  {
    kicker: "4.4 · Lớp 2", title: "Vấn đề và cách giải quyết", sub: "ngọn núi cốt truyện",
    body: `
      <p class="lede">Nhiều câu chuyện có một <b>vấn đề</b>. Câu chuyện leo dần lên tới vấn đề đó.</p>
      <p><b>Vấn đề:</b> ${M.PROBLEM}</p>
      <p><b>Cách giải quyết:</b> ${M.SOLUTION}</p>
      <p>Phần mở đầu bắt đầu câu chuyện. Phần kết khép lại câu chuyện.</p>`,
    cam: cam('mountain', 26, { dy: 0.3 }), lit: 'stops4', look: {}, scene: 'mountain',
    fig: "Ngọn núi cốt truyện",
  },
  {
    kicker: "4.5 · Lớp 2", title: "Bài học", sub: "câu chuyện dạy ta điều gì",
    body: `
      <p class="lede">Nhiều câu chuyện dạy một <b>bài học</b>.</p>
      <p>Hãy nhìn xem các nhân vật làm gì. Pip cần giúp đỡ. Bo giúp bạn ấy. Pip nói cảm ơn.</p>
      <p>Vậy bài học là: <b>${M.LESSON}</b></p>
      <p><b>Truyện ngụ ngôn</b> là một câu chuyện ngắn dạy một bài học. Nhân vật thường là các con vật biết nói.</p>`,
    cam: cam('lesson', 28, { dy: 0.2 }), lit: 'lesson5', look: {}, scene: 'lesson',
    fig: "Các sự việc và bài học",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  map0: { text: "Câu chuyện nào cũng có phần mở đầu, phần giữa và phần kết.", facts: () => [['parts', `${M.PARTS.length}`]] },
  pip0: { text: "Pip, nhân vật chính.", facts: () => [['character', "Chuột Pip"]] },
  setting1: { text: "Nơi và lúc câu chuyện xảy ra.", facts: () => [['where', M.SETTING.where], ['when', M.SETTING.when]] },
  pip1: { text: "Pip là nhân vật chính.", facts: () => [['who', "một chú chuột"]] },
  bo1: { text: "Bo là bạn của Pip.", facts: () => [['who', "một con chim"]] },
  kite1: { text: "Con diều là điều mà câu chuyện nói tới.", facts: s => [['now', M.PARTS[M.part1(s.c)].says]] },
  begin2: { text: M.PARTS[0].says, facts: () => [['part', 'beginning']] },
  middle2: { text: M.PARTS[1].says, facts: () => [['part', 'middle']] },
  end2: { text: M.PARTS[2].says, facts: () => [['part', 'end']] },
  links2: { text: "Các phần, theo thứ tự.", facts: () => [['order', M.PARTS.map(p => p.name).join(', ')]] },
  now2: { text: "Phần mà ta đang kể lại.", facts: s => [['part', M.PARTS[Math.max(M.p2(s.c), 1) - 1].name]] },
  scale3: { text: "Lên là vui. Xuống là buồn.", facts: () => [['top', 'happy'], ['bottom', 'sad']] },
  line3: { text: "Pip cảm thấy thế nào từ đầu đến cuối.", facts: () => M.FEEL3.map(([e, v]) => [e, M.word3(v)]) },
  now3: { text: "Pip cảm thấy thế nào lúc này.", facts: s => { const [e, v] = M.FEEL3[Math.max(M.e3(s.c), 1) - 1]; return [['when', e], ['feels', M.word3(v)]]; } },
  mountain4: { text: "Vấn đề nằm ở trên đỉnh.", facts: () => [['top', "vấn đề"]] },
  stops4: { text: "Bốn điểm dừng trên ngọn núi.", facts: s => { const [n, t] = M.CLIMB4[Math.max(M.c4(s.c), 1) - 1]; return [[n, t]]; } },
  pip4: { text: "Pip, đi qua câu chuyện.", facts: s => [['at', M.CLIMB4[Math.max(M.c4(s.c), 1) - 1][0]]] },
  events5: { text: "Chuyện gì xảy ra trong câu chuyện.", facts: () => M.EVENTS5.map((e, i) => [`${i + 1}`, e]) },
  lesson5: { text: "Câu chuyện dạy ta điều gì.", facts: () => [['lesson', M.LESSON]] },
  arrows5: { text: "Các sự việc cho thấy bài học.", facts: () => [['events', `${M.EVENTS5.length}`]] },
};
