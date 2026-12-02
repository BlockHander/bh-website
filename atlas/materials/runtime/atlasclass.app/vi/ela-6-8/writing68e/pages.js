// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. The essay plan, the story and every example come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;

export const PAGES = [
  {
    kicker: "Chương 7", title: "Viết thông tin và viết tự sự", sub: "giải thích rõ ràng, và kể chuyện hay",
    body: `
      <p class="lede">Văn thông tin giải thích một đề tài để người đọc hiểu. Văn tự sự kể một câu chuyện để người đọc sống cùng nó.</p>
      <p>Cả hai đều phụ thuộc vào thứ tự. Một bài văn thông tin xếp các sự thật vào các phần; một câu chuyện đặt các sự kiện vào một trình tự và quyết định những khoảnh khắc nào xứng đáng được dùng nhiều chữ nhất. Hình bắt đầu bằng việc xếp các sự thật về ${M.TOPIC.toLowerCase()} vào các phần của một bài văn.</p>`,
    cam: { target: [ST.organize, 0.4, 0], az: 0, el: 8, dist: 57 }, lit: 'topic', look: {}, scene: 'organize',
    fig: "Xếp sự thật vào các phần",
  },
  {
    kicker: "7.1 · Lớp 6", title: "Tổ chức một bài văn thông tin", sub: "phần mở bài, các phần, phần kết bài",
    body: `
      <p class="lede">Một bài văn thông tin giới thiệu đề tài, gom các thông tin liên quan thành các phần, và kết thúc bằng phần kết bài.</p>
      <p>Đề tài, ${M.TOPIC.toLowerCase()}, chia thành ba phần: ${M.SECTIONS.join(', ')}. ${M.SECTIONS.map((sct, i) => `Dưới ${sct}: ${M.FACTS.filter(f => f.sec === i).map(f => f.text).join('; ')}.`).join(' ')}</p>
      <p>Mỗi phần trở thành một đoạn văn, với một câu chủ đề cho người đọc biết nó nói về điều gì. Tiêu đề có thể giúp ích trong một bài báo cáo dài hơn. Phần kết bài gom các phần lại: những sự thật này quan trọng ở chỗ nào?</p>`,
    cam: { target: [ST.organize, 0.4, 0], az: -8, el: 10, dist: 52 }, lit: 'facts', look: {}, scene: 'organize',
    fig: "Ba phần",
  },
  {
    kicker: "7.2 · Lớp 7", title: "Phát triển đề tài", sub: "sự thật, định nghĩa, chi tiết, ví dụ, trích dẫn",
    body: `
      <p class="lede">Một đề tài được phát triển bằng sự hỗ trợ <b>liên quan</b> thuộc nhiều loại khác nhau.</p>
      <table class="data"><tr><th>loại</th><th>về rùa biển</th></tr>${M.SUPPORT.map(s => `<tr><td>${s.kind}</td><td>${s.ex}</td></tr>`).join('')}</table>
      <p>Hãy dùng <b>ngôn ngữ chính xác</b>: <i>hatchling</i>, chứ không phải “baby turtle thing.” Hãy định nghĩa một từ mà người đọc có thể chưa biết. Và giữ văn phong trang trọng: một bài văn thông tin giải thích; nó không trò chuyện phiếm.</p>`,
    cam: { target: [ST.support, -0.4, 0], az: 0, el: 6, dist: 52 }, lit: 'adding', look: {}, scene: 'support',
    fig: "Năm loại hỗ trợ",
  },
  {
    kicker: "7.3 · Lớp 6", title: "Kể một câu chuyện theo thứ tự", sub: "người kể, nhân vật, trình tự",
    body: `
      <p class="lede">Một truyện tự sự bắt đầu bằng việc dựng nên tình huống và người kể, rồi đi qua các sự kiện theo thứ tự rõ ràng.</p>
      <p>Câu chuyện: ${M.STORY.map((t, i) => `(${i + 1}) ${t}`).join('; ')}.</p>
      <p>Người kể là ${M.NARRATOR}. Mỗi sự kiện dẫn đến sự kiện tiếp theo: chiếc thẻ đưa Maya đến Alder Lane; số nhà bị thiếu đưa cô đến một người hàng xóm; người hàng xóm đưa cô đến Birch Street. Một câu chuyện có nguyên nhân rõ ràng khiến ta cảm thấy nó đang đi tới đâu đó.</p>`,
    cam: { target: [ST.sequence - 1, 0.6, 0], az: 0, el: 6, dist: 52 }, lit: 'narrator', look: {}, scene: 'sequence',
    fig: "Năm sự kiện, theo thứ tự",
  },
  {
    kicker: "7.4 · Lớp 7", title: "Nhịp độ, đối thoại và miêu tả", sub: "chậm lại ở chỗ quan trọng",
    body: `
      <p class="lede"><b>Nhịp độ</b> là tốc độ câu chuyện di chuyển. Người viết giỏi tóm tắt những điều bình thường và chậm lại ở những khoảnh khắc quan trọng.</p>
      <p>Cuộc tìm kiếm có thể kể trong vài câu. Khoảnh khắc ở cửa xứng đáng một trang: ${M.SLOW.join(', ')}. <b>Miêu tả</b> cụ thể (hình ảnh, âm thanh, cảm xúc) và <b>đối thoại</b> làm thời gian chậm lại, để người đọc cảm nhận khoảnh khắc như Maya.</p>
      ${q("“Scout?” the girl whispered. The dog’s whole body was shaking, and then he was in her arms, rain and all.")}
      <p>Hãy hỏi về mỗi cảnh: đây là khoảnh khắc để lướt nhanh, hay để sống cùng?</p>`,
    cam: { target: [ST.pacing, 0.4, 0], az: 0, el: 8, dist: 47 }, lit: 'moment', look: {}, scene: 'pacing',
    fig: "Khoảnh khắc then chốt, được kéo dài",
  },
  {
    kicker: "7.5 · Lớp 8", title: "Chuyển đổi thời gian và phần kết", sub: "các từ nối đưa người đọc đi",
    body: `
      <p class="lede">Khi một câu chuyện nhảy về thời gian hay địa điểm, một <b>từ nối</b> báo cho người đọc biết. Một bước nhảy ngược về quá khứ là <b>hồi tưởng</b> (flashback).</p>
      ${M.SHIFTS.map(s => q(s.words)).join('')}
      <p>“Four years earlier” thả người đọc vào quá khứ; “Now” đưa họ trở lại. Cảnh hồi tưởng giải thích vì sao chú chó đi lạc quan trọng với Maya đến vậy: chính cô đã từng mất một con vật cưng.</p>
      <p><b>Kết bài</b> của một truyện tự sự suy ngẫm về những gì đã xảy ra. Không chỉ là “and then I went home,” mà là điều Maya đã hiểu ra: “I never found Pepper. But I knew exactly what that girl felt, and I was glad I had knocked.”</p>`,
    cam: { target: [ST.shift, 0.2, 0], az: 0, el: 6, dist: 49 }, lit: 'bridges', look: {}, scene: 'shift',
    fig: "Vào quá khứ và trở lại",
  },
];

export const PLATES = {
  topic: { text: "Đề tài của bài văn.", facts: () => [['topic', M.TOPIC]] },
  sections: { text: "Các phần: mỗi phần cho một bộ phận của đề tài.", facts: () => M.SECTIONS.map((s, i) => [`section ${i + 1}`, s]) },
  facts: { text: "Các sự thật, mỗi sự thật được đặt vào phần của nó.", facts: () => [['facts', `${M.FACTS.length}`]] },
  subject: { text: "Đề tài, ở trung tâm của sự hỗ trợ cho nó.", facts: () => [['topic', M.TOPIC]] },
  kinds: { text: "Năm loại hỗ trợ.", facts: () => M.SUPPORT.map(s => [s.kind, s.ex]) },
  adding: { text: "Sự hỗ trợ đang được thêm vào.", facts: s => { const k = M.SUPPORT[M.supportAt(M.U(s, 'support'))]; return [['kind', k.kind], ['example', k.ex]]; } },
  line: { text: "Các sự kiện của câu chuyện, theo thứ tự.", facts: () => [['events', `${M.STORY.length}`]] },
  events: { text: "Mỗi sự kiện dẫn đến sự kiện tiếp theo.", facts: () => M.STORY.map((t, i) => [`${i + 1}`, t]) },
  narrator: { text: "Maya, người kể chuyện.", facts: () => [["điểm nhìn", M.NARRATOR]] },
  summarized: { text: "Các sự kiện được kể nhanh, dưới dạng tóm tắt.", facts: () => [] },
  moment: { text: "Khoảnh khắc then chốt, được làm chậm lại.", facts: () => M.SLOW.map((t, i) => [`detail ${i + 1}`, t]) },
  now: { text: "Hiện tại của câu chuyện.", facts: () => M.SHIFTS.filter(s => s.when === 'now').map(s => [s.at, s.words]) },
  past: { text: "Quá khứ: một cảnh hồi tưởng.", facts: () => M.SHIFTS.filter(s => s.when === 'past').map(s => [s.at, s.words]) },
  bridges: { text: "Các từ nối đưa người đọc giữa các thời điểm.", facts: () => [['back', "“Four years earlier”"], ['forward', '“Now”']] },
  reader: { text: "Câu chuyện đang ở đâu, từng khoảnh khắc một.", facts: s => [["hiện đang ở", M.SHIFTS[Math.min(2, Math.floor(M.shiftU(M.U(s, 'shift'))))].at]] },
};
