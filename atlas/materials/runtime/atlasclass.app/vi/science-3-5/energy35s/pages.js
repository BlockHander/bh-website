// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const best = M.DESIGNS.find(d => d[0] === M.BEST);

export const PAGES = [
  {
    kicker: "Chương 4", title: "Năng lượng", sub: "chuyển động, va chạm, mạch điện và nguồn tài nguyên",
    body: `
      <p class="lede"><b>Năng lượng</b> là thứ làm cho vật chuyển động, phát sáng, nóng lên và phát ra âm thanh. Nó không bao giờ mất đi: nó chuyển từ nơi này sang nơi khác và đổi dạng.</p>
      <p>Trong hình, hai quả bóng lăn xuống hai cái dốc và đập vào hai chiếc cốc giấy. Quả bóng được thả từ cao hơn chuyển động nhanh hơn ở chân dốc, nên nó đẩy cốc của mình đi xa hơn.</p>`,
    cam: { target: [ST.ramp - 3, 1.2, 0], az: -22, el: 18, dist: 34 }, lit: 'high1', look: {}, scene: 'ramp',
    fig: "Hai quả bóng, hai cái dốc",
  },
  {
    kicker: "4.1 · Lớp 4", title: "Tốc độ và năng lượng", sub: "chuyển động càng nhanh thì có càng nhiều năng lượng",
    body: `
      <p class="lede">Một vật đang chuyển động có <b>động năng</b>. Vật chuyển động càng nhanh thì có càng nhiều năng lượng.</p>
      <p>Một quả bóng thả từ cao hơn trên dốc chuyển động nhanh hơn khi xuống đến chân dốc. Nó có nhiều năng lượng hơn để truyền đi, nên nó đẩy cốc đi xa hơn. Một lớp học đã thử nghiệm điều này (kết quả tự đặt):</p>
      ${rows(["thả từ", "cốc trượt"], M.RAMP_TEST.map(([h, d]) => [`cao ${h} cm`, `${d} cm`]))}
      <p>Hãy xem quy luật: cứ cao hơn ${M.RAMP_TEST[1][0] - M.RAMP_TEST[0][0]} cm thì cốc trượt xa hơn ${M.PER10} cm.</p>`,
    cam: { target: [ST.ramp - 3, 1, 0], az: 0, el: 26, dist: 32 }, lit: 'cupHigh1', look: {}, scene: 'ramp',
    fig: "Thả từ 30 cm và từ 10 cm",
  },
  {
    kicker: "4.2 · Lớp 4", title: "Năng lượng trong một vụ va chạm", sub: "khi các vật va vào nhau, năng lượng chuyển đi và đổi dạng",
    body: `
      <p class="lede">Khi hai vật <b>va chạm</b>, năng lượng chuyển từ vật này sang vật kia.</p>
      <p>Quả bóng đỏ lăn tới và đập vào quả bóng xanh. Quả bóng đỏ dừng lại. Quả bóng xanh lăn đi: năng lượng đã chuyển sang nó.</p>
      <p>Bạn cũng nghe thấy một tiếng cạch. Một phần năng lượng đã biến thành <b>âm thanh</b>, và một ít thành <b>nhiệt</b>. Các thanh đếm năng lượng bằng đơn vị tự đặt: quả bóng đỏ có ${M.E_BEFORE}. Sau cú va, quả bóng xanh có ${M.E_AFTER}, và ${M.E_LOST} đã thành âm thanh và nhiệt. Không có phần nào biến mất.</p>`,
    cam: { target: [ST.crash - 1, 1, -1.2], az: -10, el: 22, dist: 30 }, lit: 'sound2', look: {}, scene: 'crash',
    fig: "Một quả bóng đập vào quả bóng đứng yên",
  },
  {
    kicker: "4.3 · Lớp 4", title: "Năng lượng di chuyển", sub: "âm thanh, ánh sáng, nhiệt và dòng điện",
    body: `
      <p class="lede">Năng lượng di chuyển từ nơi này sang nơi khác. Nó có thể đi dưới dạng <b>âm thanh</b>, <b>ánh sáng</b>, <b>nhiệt</b> và <b>dòng điện</b>.</p>
      <p>Hình là một <b>mạch điện</b>: một cục pin, dây dẫn, một công tắc và một bóng đèn trong một vòng kín. Khi công tắc đóng, vòng mạch kín. Dòng điện mang năng lượng từ pin đến bóng đèn, và bóng đèn tỏa ra ánh sáng và nhiệt.</p>
      <p>Khi công tắc mở, vòng mạch bị hở. Dòng điện dừng lại, và bóng đèn tối đi.</p>
      <p>Dây dẫn mang năng lượng từ các nhà máy điện đến các ngôi nhà theo cách tương tự.</p>`,
    cam: { target: [ST.circuit, 0.6, 0], az: -14, el: 46, dist: 22 }, lit: 'current3', look: {}, scene: 'circuit',
    fig: "Một cục pin, một công tắc và một bóng đèn",
  },
  {
    kicker: "4.4 · Lớp 4", title: "Biến đổi năng lượng", sub: "thiết kế một thiết bị biến đổi năng lượng",
    body: `
      <p class="lede">Nhiều thiết bị biến đổi năng lượng từ dạng này sang dạng khác. Cái quạt biến điện năng thành chuyển động. Cái đèn biến nó thành ánh sáng.</p>
      <p>Một lớp học thiết kế một cái quạt chạy bằng ánh sáng Mặt Trời. <b>Tấm pin mặt trời</b> biến ánh sáng thành điện năng, và <b>động cơ</b> biến điện năng đó thành chuyển động. Tiêu chí và ràng buộc của họ (số liệu tự đặt):</p>
      <ul class="rules">
        <li>Tiêu chí: quạt quay ít nhất ${M.NEED.turns} vòng mỗi phút dưới ánh nắng.</li>
        <li>Ràng buộc: tấm pin có giá không quá $${M.NEED.cost}.</li>
      </ul>
      ${rows(['design', 'panel', "vòng quay mỗi phút", 'cost'], M.DESIGNS.map(([n, p, t, c]) => [n, p, String(t), `$${c}`]))}
      <p>Chỉ có thiết kế ${M.BEST} đáp ứng cả tiêu chí và ràng buộc.</p>`,
    cam: { target: [ST.device - 1, 2, 0], az: -12, el: 12, dist: 24 }, lit: 'fan4', look: {}, scene: 'device',
    fig: "Một tấm pin mặt trời làm quay một cái quạt",
  },
  {
    kicker: '4.5 · Grade 4', title: "Các nguồn năng lượng", sub: "tái tạo và không tái tạo",
    body: `
      <p class="lede">Năng lượng chúng ta dùng đến từ các <b>tài nguyên thiên nhiên</b>.</p>
      <ul class="rules">
        <li>Tài nguyên <b>không tái tạo</b> sẽ cạn kiệt. Dầu mỏ, khí tự nhiên và than đá là <b>nhiên liệu hóa thạch</b>: chúng được hình thành từ thực vật và động vật cổ xưa qua hàng triệu năm. Nhiên liệu cho các nhà máy điện hạt nhân được khai thác từ đá.</li>
        <li>Tài nguyên <b>tái tạo</b> được bù đắp một cách tự nhiên: ánh sáng Mặt Trời, gió, nước chảy, và gỗ cùng các loại cây khác.</li>
      </ul>
      ${rows(['source', "tỉ lệ năng lượng của Hoa Kỳ, 2023"], M.SOURCES.map(S => [S.name, `${S.pct}%`]))}
      <p>Nhiên liệu hóa thạch cung cấp khoảng ${M.FOSSIL}% năng lượng mà cả nước đã dùng. Đốt chúng thải khói và khí vào không khí, và đào chúng lên làm thay đổi đất đai. Năng lượng tái tạo gây ít ô nhiễm hơn, nhưng cũng làm thay đổi vùng đất nơi nó được xây dựng.</p>
      <p class="small">Tỉ lệ lấy từ Cục Thông tin Năng lượng Hoa Kỳ, đã làm tròn, nên cộng lại không đúng bằng 100%.</p>`,
    cam: { target: [ST.sources, 3, 0], az: 0, el: 8, dist: 32 }, lit: 'renew5', look: {}, scene: 'sources',
    fig: "Năng lượng của Hoa Kỳ đến từ đâu, 2023",
  },
];

export const PLATES = {
  floor1: { text: "Một sàn phẳng. Các cốc trượt dọc theo nó sau khi bị đập vào.", facts: () => [] },
  high1: { text: `Quả bóng được thả từ độ cao ${M.HIGH[0]} cm. Nó chuyển động nhanh hơn ở chân dốc.`, facts: s => [["tốc độ lúc này", `${M.lane(s.c, M.HIGH[0] / 10, M.HIGH[1] / 5).v.toFixed(1)} (đơn vị trong hình)`]] },
  low1: { text: `Quả bóng được thả từ độ cao ${M.LOW[0]} cm. Nó chuyển động chậm hơn ở chân dốc.`, facts: s => [["tốc độ lúc này", `${M.lane(s.c, M.LOW[0] / 10, M.LOW[1] / 5).v.toFixed(1)} (đơn vị trong hình)`]] },
  cupHigh1: { text: "Chiếc cốc bị quả bóng nhanh hơn đập vào. Nhiều năng lượng hơn đẩy nó đi xa hơn.", facts: () => [['slid', `${M.HIGH[1]} cm`]] },
  cupLow1: { text: "Chiếc cốc bị quả bóng chậm hơn đập vào. Nó trượt một quãng ngắn hơn.", facts: () => [['slid', `${M.LOW[1]} cm`]] },
  floor2: { text: "Một sàn nhẵn. Các quả bóng lăn theo đường thẳng.", facts: () => [] },
  ballA2: { text: "Quả bóng đang lăn. Nó có động năng cho đến khi va chạm.", facts: s => [['energy', `${M.bars2(s.c)[0]} units`]] },
  ballB2: { text: "Quả bóng bị đập vào. Năng lượng chuyển sang nó, và nó lăn đi.", facts: s => [['energy', `${M.bars2(s.c)[1]} units`]] },
  sound2: { text: "Tiếng cạch. Một phần năng lượng thành âm thanh, và một ít thành nhiệt.", facts: () => [["âm thanh và nhiệt", `${M.E_LOST} unit`]] },
  bars2: { text: "Năng lượng theo đơn vị tự đặt. Tổng không đổi trước và sau.", facts: s => { const [a, b, l] = M.bars2(s.c); return [["bóng đang lăn", String(a)], ["bóng bị đập", String(b)], ["âm thanh và nhiệt", String(l)], ['total', String(a + b + l)]]; } },
  board3: { text: "Một tấm bảng giữ mạch điện.", facts: () => [] },
  battery3: { text: "Pin tích trữ năng lượng và đẩy dòng điện đi quanh vòng mạch.", facts: () => [] },
  wires3: { text: "Các dây dẫn: đường đi cho dòng điện, vòng quanh suốt.", facts: () => [] },
  switch3: { text: "Công tắc đóng kín vòng mạch hoặc làm nó hở.", facts: s => [['switch', M.isOn(s.c) ? 'closed' : 'open']] },
  bulb3: { text: "Bóng đèn. Dòng điện làm nóng sợi dây mảnh của nó cho đến khi nó phát sáng.", facts: s => [['bulb', M.isOn(s.c) ? 'on' : 'off']] },
  light3: { text: "Ánh sáng và nhiệt: năng lượng rời khỏi bóng đèn.", facts: () => [] },
  current3: { text: "Dòng điện chỉ chạy khi vòng mạch kín.", facts: s => [['current', M.isOn(s.c) ? 'flowing' : 'stopped']] },
  table4: { text: "Cái bàn nơi lớp học thử cái quạt của mình.", facts: () => [] },
  sun4: { text: "Mặt Trời, nguồn của năng lượng ánh sáng.", facts: () => [] },
  rays4: { text: "Ánh sáng Mặt Trời mang năng lượng đến tấm pin.", facts: () => [] },
  panel4: { text: "Tấm pin mặt trời biến năng lượng ánh sáng thành điện năng.", facts: () => [['design', `${M.BEST}, ${best[1]}`]] },
  wire4: { text: "Dây dẫn mang dòng điện đến động cơ.", facts: () => [] },
  motor4: { text: "Động cơ biến điện năng thành chuyển động.", facts: () => [] },
  fan4: { text: `Cái quạt đang quay. Thiết kế ${M.BEST} quay ${best[2]} vòng mỗi phút.`, facts: () => [["vòng quay mỗi phút", String(best[2])], ['cost', `$${best[3]}`]] },
  base5: { text: "Mỗi thanh là phần của một nguồn trong toàn bộ năng lượng mà Hoa Kỳ đã dùng năm 2023.", facts: () => [["từ nhiên liệu hóa thạch", `${M.FOSSIL}%`]] },
  ...Object.fromEntries(M.SOURCES.map(S => [`${S.key}5`, { text: `${S.name[0].toUpperCase() + S.name.slice(1)}: ${S.kind}.`, facts: () => [['share', `${S.pct}%`]] }])),
};
