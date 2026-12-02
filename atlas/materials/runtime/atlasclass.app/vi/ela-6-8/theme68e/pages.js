// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. The story and every line quoted come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;
const story = M.PARTS.map(p => q(p.lines.map(i => M.STORY[i]).join(' '))).join('');

export const PAGES = [
  {
    kicker: "Chương 2", title: "Chủ đề và điểm nhìn", sub: "một câu chuyện có ý nghĩa gì, và ai đang kể nó",
    body: `
      <p class="lede">Một câu chuyện không chỉ có những điều xảy ra. Bên dưới các sự kiện là một <b>chủ đề</b>, và mỗi câu chuyện đều được kể từ một <b>điểm nhìn</b>.</p>
      <p>Chương này đọc một truyện rất ngắn, “The Seed Jars”:</p>
      ${story}`,
    cam: { target: [ST.theme + 0.5, 0.6, 0], az: 0, el: 6, dist: 60 }, lit: 'theme', look: {}, scene: 'theme',
    fig: "Các chi tiết nâng lên thành một chủ đề",
  },
  {
    kicker: "2.1 · Lớp 6", title: "Đề tài và chủ đề", sub: "một từ, hoặc một thông điệp",
    body: `
      <p class="lede"><b>Đề tài</b> là điều câu chuyện nói tới, trong một hai từ. <b>Chủ đề</b> là điều câu chuyện nói về đề tài đó, trong một câu đầy đủ.</p>
      <p>Đề tài của “The Seed Jars” là ${M.TOPIC}. Chủ đề của nó là một nhận định về lòng hào phóng: “${M.THEME}”</p>
      <p>Truyện hiếm khi nói thẳng chủ đề. Bạn suy ra nó từ các chi tiết, nhất là từ điều thay đổi và cách xung đột kết thúc. Ở đây, ${M.DETAILS.filter(d => d.theme).map(d => d.text).join(', ')}. Một chi tiết như “${M.DETAILS.find(d => !d.theme).text}” nằm dưới chủ đề chính là điểm quan trọng: không phải chi tiết nào cũng mang chủ đề.</p>
      <p>Chủ đề không phải một từ đơn lẻ (“generosity”) và không phải tóm tắt cốt truyện (“a man lends seeds”). Hãy kiểm tra: nó có áp dụng cho cuộc sống ngoài câu chuyện này không?</p>`,
    cam: { target: [ST.theme + 0.5, 0.6, 0], az: -8, el: 8, dist: 54 }, lit: 'theme', look: {}, scene: 'theme',
    fig: "Bốn chi tiết mang chủ đề",
  },
  {
    kicker: "2.2 · Lớp 7", title: "Chủ đề phát triển như thế nào", sub: "phần đầu, phần giữa và phần cuối đều bổ sung cho nó",
    body: `
      <p class="lede">Chủ đề được xây dựng qua toàn bộ văn bản. Mỗi phần có nhiệm vụ riêng.</p>
      <p>${M.DEVELOP.map(d => `<b>${d.part}</b> ${d.adds}.`).join(' ')}</p>
      <p>Để phân tích chủ đề phát triển ra sao, hãy nhìn câu chuyện bắt đầu từ đâu, điều gì thử thách các nhân vật, và xung đột được giải quyết thế nào. Phần kết thường xác nhận hoặc đảo ngược phần đầu: những người hàng xóm từng cười chính là những người mang hạt giống đến.</p>`,
    cam: { target: [ST.develop, 0.4, 0], az: 0, el: 6, dist: 52 }, lit: 'growth', look: {}, scene: 'develop',
    fig: "Chủ đề, từng phần một",
  },
  {
    kicker: "2.3 · Lớp 6", title: "Một bản tóm tắt khách quan", sub: "các sự kiện chính, theo thứ tự, không có ý kiến",
    body: `
      <p class="lede"><b>Bản tóm tắt</b> kể lại ngắn gọn các sự kiện chính, theo thứ tự và bằng lời của bạn. Bản tóm tắt <b>khách quan</b> bỏ đi ý kiến của bạn.</p>
      <p>Trong hình, mỗi nhận xét được phân loại. Các sự kiện chính được giữ lại: ${M.SORT.filter(d => d.keep).map(d => d.text).join('; ')}. Ý kiến (“${M.SORT.filter(d => d.why === 'an opinion').map(d => d.text).join('”, “')}”) và chi tiết phụ (“${M.SORT.find(d => d.why === 'a minor detail').text}”) bị cắt bỏ.</p>
      <p>Cách kiểm tra một ý kiến: có ai đó hợp lí không đồng ý với nó không? Cách kiểm tra một chi tiết phụ: bỏ nó đi thì câu chuyện còn dễ hiểu không?</p>`,
    cam: { target: [ST.summary, 0.4, 0], az: 0, el: 8, dist: 52 }, lit: 'sumtray', look: {}, scene: 'summary',
    fig: "Phân loại để tóm tắt",
  },
  {
    kicker: "2.4 · Lớp 6", title: "Điểm nhìn", sub: "ai kể câu chuyện, và họ biết bao nhiêu",
    body: `
      <p class="lede"><b>Điểm nhìn</b> là vị trí mà câu chuyện được kể từ đó.</p>
      <p>Ở <b>ngôi thứ nhất</b>, một nhân vật kể chuyện bằng “I”: ${M.SAMPLES.first} Ta chỉ biết những gì nhân vật đó biết và nghĩ.</p>
      <p>Ở <b>ngôi thứ ba giới hạn</b>, người kể ở ngoài truyện dùng “he,” “she” và “they,” nhưng đi theo suy nghĩ của một nhân vật: ${M.SAMPLES.limited}</p>
      <p>Ở <b>ngôi thứ ba toàn tri</b>, người kể biết suy nghĩ của mọi nhân vật, thậm chí cả tương lai: ${M.SAMPLES.omni}</p>
      <p>Điểm nhìn quyết định người đọc có thể biết được gì. Người kể ngôi thứ nhất có thể nhầm về người khác, vì ta chỉ thấy họ từ bên ngoài.</p>`,
    cam: { target: [ST.pov - 1, 1.2, 0], az: 0, el: 10, dist: 50 }, lit: 'narrator', look: {}, scene: 'pov',
    fig: "Ba điểm nhìn",
  },
  {
    kicker: "2.5 · Lớp 8", title: "Mỉa mai kịch tính", sub: "khi người đọc biết nhiều hơn một nhân vật",
    body: `
      <p class="lede"><b>Mỉa mai kịch tính</b> (dramatic irony) là khoảng cách giữa điều nhân vật biết và điều người đọc biết.</p>
      <p>Hãy hình dung “The Seed Jars” được kể theo cách khác: vào mùa thu, người đọc được cho biết rằng ${M.IRONY.secret}, trong khi ${M.IRONY.thinks}. Mọi cảnh ông lo lắng giờ đọc khác đi, vì ta biết điều ông không biết.</p>
      <p>Khoảng cách này có thể tạo ra <b>sự hồi hộp</b> (liệu ông có biết kịp không?) hoặc <b>sự hài hước</b> (một nhân vật tự tin mà lại sai). Khi thấy nó, hãy hỏi tác giả được gì khi để người đọc biết bí mật.</p>`,
    cam: { target: [ST.irony, 0.6, 0], az: 24, el: 14, dist: 46 }, lit: 'secret', look: {}, scene: 'irony',
    fig: "Qua bức tường",
  },
];

export const PLATES = {
  story: { text: "“The Seed Jars,” từng dòng một. Các chi tiết đến từ đây.", facts: () => [['lines', `${M.STORY.length}`]] },
  theme: { text: "Chủ đề: điều câu chuyện nói về đề tài của nó, dưới dạng một câu.", facts: () => [['topic', M.TOPIC], ['theme', M.THEME]] },
  details: { text: "Các chi tiết trong truyện. Bốn chi tiết mang chủ đề; một chi tiết thì không.", facts: () => [["mang chủ đề", `${M.DETAILS.filter(d => d.theme).length} of ${M.DETAILS.length}`]] },
  parts: { text: "Phần đầu, phần giữa và phần cuối của truyện.", facts: () => [['parts', M.PARTS.map(p => p.name).join(', ')]] },
  growth: { text: "Chủ đề được hình thành đầy đủ đến mức nào sau mỗi phần (một cách đọc).", facts: s => { const p = M.developAt(M.U(s, 'develop')); const d = M.DEVELOP[Math.min(2, Math.floor(p))]; return [['part', d.part], ['adds', d.adds]]; } },
  sumtray: { text: "Bản tóm tắt: chỉ các sự kiện chính, theo thứ tự.", facts: () => [['kept', `${M.SORT.filter(d => d.keep).length}`]] },
  cutbin: { text: "Những gì một bản tóm tắt khách quan bỏ đi.", facts: () => [['cut', `${M.SORT.filter(d => !d.keep).length}`]] },
  items: { text: "Các nhận xét về câu chuyện, được phân loại từng cái một.", facts: s => { const d = M.SORT[M.sortAt(M.U(s, 'summary'))]; return [["cái này", d.text], ['is', d.why]]; } },
  cast: { text: "Các nhân vật của câu chuyện.", facts: () => [['characters', M.CAST.join(', ')]] },
  narrator: { text: "Người kể: giọng đang kể câu chuyện.", facts: s => [["điểm nhìn", M.POVS[M.povAt(M.U(s, 'pov'))].name]] },
  view: { text: "Những gì người kể thấy được: các tâm trí mà lời kể có thể đi vào.", facts: s => { const P = M.POVS[M.povAt(M.U(s, 'pov'))]; return [["số tâm trí được đi vào", P.sees.map(i => M.CAST[i]).join(', ')]]; } },
  wall: { text: "Thứ đứng giữa nhân vật và sự thật.", facts: () => [] },
  secret: { text: "Điều người đọc biết còn nhân vật thì không.", facts: () => [['secret', M.IRONY.secret]] },
  character: { text: "Ông Abara, ở phía gần của bức tường.", facts: () => [['thinks', M.IRONY.thinks.replace('Mr. Abara thinks ', '')]] },
  reader: { text: "Người đọc, người có thể nhìn qua bức tường.", facts: () => [] },
};
