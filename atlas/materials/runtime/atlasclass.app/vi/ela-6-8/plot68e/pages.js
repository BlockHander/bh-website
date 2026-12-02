// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. The story and every line quoted come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;
const ev = M.EVENTS;

export const PAGES = [
  {
    kicker: "Chương 1", title: "Cốt truyện, xung đột và nhân vật", sub: "cách một câu chuyện được xây dựng và điều gì thúc đẩy nó",
    body: `
      <p class="lede">Một câu chuyện là một chuỗi sự kiện. Có điều gì đó chống lại một nhân vật, áp lực dâng lên, và một điều gì đó phải nhường bước.</p>
      <p>Chương này theo dõi một truyện ngắn, “The Kite.” Nadia mười hai tuổi làm một con diều theo bản vẽ của người ông đã mất và thả nó trong lễ hội của thị trấn. Hình đặt từng sự kiện trong câu chuyện của cô lên giấy kẻ ô, cao bằng độ căng thẳng mà nó mang theo.</p>`,
    cam: { target: [ST.arc, 0, 0], az: 0, el: 6, dist: 50 }, lit: 'climax', look: {}, scene: 'arc',
    fig: "Đường cong cốt truyện của “The Kite”",
  },
  {
    kicker: "1.1 · Lớp 6", title: "Đường cong cốt truyện", sub: "phần mở đầu, diễn biến, cao trào, hạ nhiệt, kết thúc",
    body: `
      <p class="lede">Hầu hết các câu chuyện đi qua năm giai đoạn. Cùng nhau, chúng tạo thành <b>đường cong cốt truyện</b>.</p>
      <p><b>Phần mở đầu</b> giới thiệu nhân vật và bối cảnh: ${ev[0].what}. Trong <b>phần diễn biến</b>, các rắc rối làm tăng độ căng thẳng: ${ev[1].what}, rồi ${ev[2].what}, rồi ${ev[3].what}.</p>
      <p><b>Cao trào</b> là bước ngoặt, thời điểm căng thẳng nhất, khi xung đột chính được định đoạt: ${ev[M.CLIMAX].what}. Trong <b>phần hạ nhiệt</b>, câu chuyện xử lý những gì cao trào gây ra: ${ev[5].what}. <b>Phần kết</b> khép lại mọi chuyện: ${ev[6].what}.</p>
      <p>Độ cao trong hình là một cách đọc, không phải một phép đo. Người đọc có thể không đồng ý về việc một khoảnh khắc căng thẳng đến mức nào, nhưng cao trào là nơi kết quả được định đoạt.</p>`,
    cam: { target: [ST.arc, 0, 0], az: -12, el: 8, dist: 44 }, lit: 'climax', look: {}, scene: 'arc',
    fig: "Năm giai đoạn, bảy sự kiện",
  },
  {
    kicker: "1.2 · Lớp 6", title: "Xung đột", sub: "cuộc đấu tranh thúc đẩy cốt truyện",
    body: `
      <p class="lede"><b>Xung đột</b> là cuộc đấu tranh giữa các lực đối lập. Không có xung đột thì không có gì xảy ra.</p>
      <p>Xung đột <b>bên ngoài</b> đặt nhân vật đối đầu với điều gì đó ngoài bản thân: một người khác (<b>nhân vật với nhân vật</b>), một lực của tự nhiên (<b>nhân vật với thiên nhiên</b>), hoặc một luật lệ, tập quán hay nhóm người (<b>nhân vật với xã hội</b>). Xung đột <b>bên trong</b> là cuộc đấu tranh trong chính tâm trí nhân vật (<b>nhân vật với chính mình</b>).</p>
      <p>Nadia gặp cả bốn loại. ${M.CONFLICTS.map(c => `Trong ${c.kind}, ${c.what}.`).join(' ')} Hầu hết các câu chuyện có một xung đột chính, xung đột mà cao trào giải quyết. Trong “The Kite,” đó là Nadia chống lại cơn gió, và chống lại chính sự nghi ngờ của mình.</p>`,
    cam: { target: [ST.conflict, 0.5, -1], az: 18, el: 14, dist: 40 }, lit: 'nadia', look: {}, scene: 'conflict',
    fig: "Bốn loại xung đột",
  },
  {
    kicker: "1.3 · Lớp 7", title: "Các yếu tố của truyện tác động lẫn nhau như thế nào", sub: "bối cảnh, nhân vật và cốt truyện định hình lẫn nhau",
    body: `
      <p class="lede">Các phần của một câu chuyện không tách rời nhau. Bối cảnh có thể gây ra sự kiện, sự kiện có thể làm nhân vật thay đổi, và lựa chọn của nhân vật dẫn dắt cốt truyện.</p>
      <p>Trong “The Kite,” bối cảnh là ${M.ELEMENTS.setting}. ${M.LINKS.map(l => `${l.how[0].toUpperCase()}${l.how.slice(1)}.`).join(' ')}</p>
      <p>Để giải thích một sự tác động, hãy gọi tên cả hai yếu tố và sự thay đổi: không chỉ nói “truyện diễn ra trên một ngọn đồi,” mà nói “gió trên đồi <i>gây ra</i> cú lao xuống thử thách Nadia.” Những từ như <i>gây ra</i>, <i>buộc</i>, <i>dẫn đến</i> và <i>làm thay đổi</i> cho thấy mối liên hệ.</p>`,
    cam: { target: [ST.interact, 0.2, 0], az: 0, el: 6, dist: 42 }, lit: 'links', look: {}, scene: 'interact',
    fig: "Bối cảnh, nhân vật, cốt truyện",
  },
  {
    kicker: "1.4 · Lớp 6", title: "Nhân vật thay đổi như thế nào", sub: "nhân vật thay đổi và không đổi, cùng động cơ của họ",
    body: `
      <p class="lede">Nhân vật <b>thay đổi</b> (nhân vật động) đổi khác một cách quan trọng trong câu chuyện. Nhân vật <b>không đổi</b> (nhân vật tĩnh) vẫn như cũ.</p>
      <p>Lúc đầu, Nadia nghi ngờ bản thân và con diều kiểu cũ. Đến cuối, cô tin vào phán đoán của chính mình. Sự thay đổi đến ở cao trào, khi cô làm theo lời khuyên của ông. Cô là nhân vật thay đổi.</p>
      <p>Cô Ortiz, giám khảo nghiêm khắc của lễ hội, cuối truyện vẫn nghiêm khắc như lúc đầu. Cô là nhân vật không đổi. Nhân vật không đổi không phải là nhân vật yếu hơn: tiêu chuẩn cố định của cô khiến chiến thắng của Nadia có ý nghĩa.</p>
      <p>Để theo dõi một sự thay đổi, hãy so sánh những gì nhân vật nói, làm và nghĩ lúc đầu với cùng những điều đó lúc cuối, rồi tìm sự kiện gây ra sự khác biệt. Cũng hãy hỏi nhân vật muốn gì. <b>Động cơ</b> của Nadia là tôn vinh ông của mình, vì thế cô dám làm theo lời khuyên của ông.</p>`,
    cam: { target: [ST.change - 1, -0.8, 0], az: -6, el: 10, dist: 44 }, lit: 'nadia2', look: {}, scene: 'change',
    fig: "Sự tự tin và sự nghiêm khắc, từ đầu đến cuối",
  },
  {
    kicker: "1.5 · Lớp 8", title: "Đối thoại và các tình tiết", sub: "những dòng thúc đẩy câu chuyện, bộc lộ nhân vật hoặc buộc phải lựa chọn",
    body: `
      <p class="lede">Đối thoại hay thì có tác dụng. Một dòng có thể <b>thúc đẩy hành động</b>, <b>bộc lộ nhân vật</b> hoặc <b>dẫn đến một quyết định</b>.</p>
      ${M.PARAS.map(ix => q(ix.map(i => M.DIALOGUE[i]).join(' '))).join('')}
      <p>${M.ROLES.map(r => `Một dòng ${r.role}: ${r.why}.`).join(' ')}</p>
      <p>Khi giải thích một dòng đối thoại làm gì, hãy trích dẫn nó, rồi nói điều gì thay đổi nhờ nó: mức độ nguy hiểm, những gì ta biết về nhân vật, hoặc điều nhân vật làm tiếp theo.</p>`,
    cam: { target: [ST.dialogue, 0, 0], az: 0, el: 5, dist: 46 }, lit: 'roles', look: {}, scene: 'dialogue',
    fig: "Ba nhiệm vụ của một dòng đối thoại",
  },
];

export const PLATES = {
  board: { text: "Giấy kẻ ô cho câu chuyện: mỗi sự kiện nằm ở đâu và căng thẳng đến mức nào (một cách đọc).", facts: () => [['stages', M.PARTS.join(', ')]] },
  events: { text: "Các sự kiện của “The Kite,” mỗi sự kiện cao bằng độ căng thẳng của nó.", facts: () => [['events', `${ev.length}`]] },
  climax: { text: "Cao trào: bước ngoặt, nơi xung đột chính được định đoạt.", facts: () => [['event', ev[M.CLIMAX].what]] },
  reader: { text: "Nơi người đọc đã đọc tới trong câu chuyện.", facts: s => { const k = M.eventAt(M.readAt(M.U(s, 'arc'))); return [['stage', k < 0 ? "phần mở đầu" : ev[k].part]]; } },
  nadia: { text: "Nadia, nhân vật chính: mọi xung đột đều đè lên cô.", facts: s => [['now', M.CONFLICTS[M.conflictAt(M.U(s, 'conflict'))].kind]] },
  cc: { text: "Theo, đối thủ của cô: xung đột với người khác.", facts: () => [['type', 'external']] },
  cs: { text: "Sự nghi ngờ của cô: xung đột trong chính tâm trí cô.", facts: () => [['type', 'internal']] },
  cn: { text: "Cơn gió: xung đột với thiên nhiên.", facts: () => [['type', 'external']] },
  cy: { text: "Quy định của lễ hội và đám đông đứng sau nó: xung đột với xã hội.", facts: () => [['type', 'external']] },
  elements: { text: "Bối cảnh và cốt truyện, hai yếu tố của câu chuyện.", facts: () => [['setting', M.ELEMENTS.setting], ['plot', M.ELEMENTS.plot]] },
  who: { text: "Nhân vật, được bối cảnh và cốt truyện định hình, và đến lượt mình định hình cốt truyện.", facts: () => [['character', M.ELEMENTS.character]] },
  links: { text: "Một yếu tố làm thay đổi yếu tố khác.", facts: s => { const L = M.LINKS[M.linkAt(M.U(s, 'interact'))]; return [['link', `${L.from} → ${L.to}`]]; } },
  timeline: { text: "Câu chuyện từ đầu đến cuối, mỗi sự kiện một điểm dừng.", facts: () => [['events', `${ev.length}`]] },
  nadia2: { text: "Sự tự tin của Nadia (một cách đọc): thấp cho đến cao trào, cao sau đó.", facts: s => [['now', M.level(M.NADIA, M.changeAt(M.U(s, 'change'))).toFixed(1)], ["đầu → cuối", `${M.NADIA[0]} → ${M.NADIA.at(-1)}`]] },
  ortiz: { text: "Sự nghiêm khắc của cô Ortiz: như nhau ở mọi điểm dừng.", facts: () => [["đầu → cuối", `${M.ORTIZ[0]} → ${M.ORTIZ.at(-1)}`]] },
  passage: { text: "Cú lao xuống trong “The Kite,” được kể gần như hoàn toàn bằng đối thoại.", facts: () => [['lines', `${M.DIALOGUE.length}`]] },
  roles: { text: "Ba nhiệm vụ mà một dòng đối thoại có thể làm.", facts: s => { const r = M.ROLES[M.roleAt(M.U(s, 'dialogue'))]; return [["dòng này", r.role]]; } },
};
