// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const dl = xs => `<ul class="rules">${xs.map(([k, v]) => `<li><b>${k[0].toUpperCase() + k.slice(1)}:</b> ${v}.</li>`).join('')}</ul>`;

export const PAGES = [
  {
    kicker: "Chương 1", title: "Các yếu tố và nguyên lí của thiết kế", sub: "các phần của một tác phẩm nghệ thuật, và cách chúng được sắp xếp",
    body: `
      <p class="lede">Mọi tác phẩm nghệ thuật, từ một bức tranh hang động đến một tấm áp phích trò chơi điện tử, đều được xây dựng từ vài phần giống nhau. Các nghệ sĩ gọi chúng là <b>các yếu tố của mĩ thuật</b>.</p>
      ${dl(M.ELEMENTS)}
      <p><b>Các nguyên lí thiết kế</b> là những cách nghệ sĩ sắp xếp các yếu tố đó: làm cho điều gì nổi bật, lặp lại điều gì, đặt trọng lượng ở đâu. Chương này lần lượt xét năm nguyên lí: nhấn mạnh, thống nhất và đa dạng, tương phản, cân bằng, và tỉ lệ.</p>
      <p>Biết các từ này làm được hai việc. Khi bạn làm nghệ thuật, bạn có thể lên kế hoạch có chủ đích. Khi bạn xem nghệ thuật, bạn có thể giải thích điều mình thấy và vì sao nó hiệu quả.</p>`,
    cam: cam('open', 44, { dy: 1.6, el: 10 }), lit: 'e_color', look: {}, scene: 'open',
    fig: "Bảy yếu tố",
  },
  {
    kicker: '1.1', title: "Nhấn mạnh", sub: "điểm nhấn: điều mắt nhìn thấy đầu tiên",
    body: `
      <p class="lede"><b>Nhấn mạnh</b> làm một phần của tác phẩm nổi bật lên. Phần đó là <b>điểm nhấn</b>.</p>
      <p>Mắt đi trước hết đến thứ <b>khác biệt</b>. Trong hình, ${M.CELLS - 1} đĩa giống nhau, và một đĩa thì không. Nó được làm khác đi theo ba cách, lần lượt:</p>
      ${dl(M.WAYS.map(([k, v]) => [`by ${k}`, v]))}
      <p>Các họa sĩ cũng làm như vậy với ánh sáng, màu sắc và vị trí. Điểm nhấn thường được đặt hơi lệch tâm, cách khoảng một phần ba, nơi nó trông bớt cứng nhắc hơn so với đặt chính giữa.</p>
      <p>Một điểm nhấn thì rõ ràng. Năm thứ cùng giành sự chú ý nghĩa là không thứ nào thắng.</p>`,
    cam: cam('emph', 46, { dy: 3.2 }), lit: 'focal', look: {}, scene: 'emph',
    fig: "Một đĩa được làm thành điểm nhấn",
  },
  {
    kicker: '1.2', title: "Thống nhất và đa dạng", sub: "thuộc về nhau, và vẫn thú vị",
    body: `
      <p class="lede"><b>Thống nhất</b> là cảm giác rằng mọi phần của một tác phẩm thuộc về nhau. <b>Đa dạng</b> là việc dùng những khác biệt để giữ cho nó thú vị.</p>
      <p>Hình này lặp lại một họa tiết, một hình vuông, ${M.MOTIFS} lần. Khi giống hệt nhau, nó thống nhất nhưng nhàm. Sau đó các hình vuông đổi kích thước, xoay, và một hình đổi màu. Chúng vẫn được nhìn như một họ, vì chúng chung một hình dạng.</p>
      <p>Cách tạo sự thống nhất: lặp lại một hình, một màu hoặc một nét; giữ một bảng màu giới hạn; căn các thứ thẳng hàng. Cách thêm sự đa dạng: đổi kích thước, hướng, màu sắc hoặc chất liệu bề mặt.</p>
      <p>Quá thống nhất thì nhàm chán; quá đa dạng thì hỗn loạn. Hầu hết các tác phẩm mạnh nằm ở giữa.</p>`,
    cam: cam('unity', 50, { dy: 2.6 }), lit: 'variant', look: {}, scene: 'unity',
    fig: "Một họa tiết, giống hệt rồi đa dạng",
  },
  {
    kicker: '1.3', title: "Đối lập", sub: "những khác biệt mạnh, đặt cạnh nhau",
    body: `
      <p class="lede"><b>Tương phản</b> là một sự khác biệt mạnh giữa hai thứ đặt cạnh nhau: sáng và tối, to và nhỏ, thô và mịn, nóng và lạnh.</p>
      <p>Tương phản độ sáng là loại mạnh nhất. Một <b>thang độ sáng</b> chạy từ trắng đến đen theo từng bậc; thang này có ${M.STEPS}. Hình vuông đen trong hình vẫn giữ màu đen trong khi nền phía sau nó chuyển bậc từ trắng sang đen.</p>
      <p>Trên nền trắng, hình vuông cách ${M.contrastOf(0, M.FIG_STEP)} bậc và nổi bật lên. Trên nền đen, nó cách ${M.contrastOf(M.FIG_STEP, M.FIG_STEP)} bậc và biến mất.</p>
      <p>Đó là lí do các nghệ sĩ kiểm tra độ sáng trước tiên: hãy nheo mắt nhìn một bức tranh, và những phần có độ tương phản nhất là nơi mắt dừng lại.</p>`,
    cam: cam('contrast', 44, { dy: 3.2 }), lit: 'figure', look: {}, scene: 'contrast',
    fig: "Một hình vuông đen trên một nền thay đổi",
  },
  {
    kicker: '1.4', title: "Cân", sub: "đối xứng và bất đối xứng",
    body: `
      <p class="lede"><b>Cân bằng</b> là cách trọng lượng thị giác được phân bố khắp một tác phẩm, để không bên nào có cảm giác sắp đổ.</p>
      <p>Cân bằng <b>đối xứng</b> phản chiếu bên này sang bên kia, như một con bướm: hai hình có cùng trọng lượng, cách giữa một khoảng như nhau. Nó gợi cảm giác êm dịu và trang trọng.</p>
      <p>Cân bằng <b>bất đối xứng</b> dùng những thứ khác nhau nhưng vẫn cho cảm giác đều, như một chiếc bập bênh. Một hình nhỏ, tối có trọng lượng thị giác lớn hơn kích thước của nó gợi ra, nên nó có thể cân bằng với một hình lớn, sáng nếu nó nằm xa hơn. Trong hình, ${M.ASYM.big.w} × ${M.ASYM.big.d} ở một bên và ${M.ASYM.small.w} × ${M.ASYM.small.d} ở bên kia đều cho ${M.torque(M.ASYM.big)}.</p>
      <p>Giá trị tối, màu rực, chi tiết và sự tách biệt đều làm tăng trọng lượng thị giác. Cân bằng bất đối xứng thường cho cảm giác sinh động hơn.</p>`,
    cam: cam('balance', 46, { dy: 3 }), lit: 'right', look: {}, scene: 'balance',
    fig: "Một chiếc bập bênh của trọng lượng thị giác",
  },
  {
    kicker: '1.5', title: "Tỉ lệ và quy mô", sub: "phần này so với phần kia, và kích thước so với thế giới",
    body: `
      <p class="lede"><b>Tỉ lệ</b> là kích thước của một phần so với phần khác, hoặc so với toàn thể. <b>Quy mô</b> là kích thước của một vật so với điều ta mong đợi, hoặc so với cơ thể người.</p>
      <p>Các nghệ sĩ đo cơ thể bằng chính cái đầu của nó. Một hình người trưởng thành cao khoảng <b>${M.HEADS} đầu</b> (người thật thay đổi từ khoảng 7 đến 8). Đôi mắt nằm khoảng <b>giữa</b> chiều cao của đầu, thấp hơn hầu hết người mới học vẽ.</p>
      <p>Cố ý phá vỡ tỉ lệ cũng là một công cụ. Phim hoạt hình cho một nhân vật cái đầu to để trông nhỏ tuổi hoặc ngộ nghĩnh. Một tác phẩm điêu khắc khổng lồ của một đồ vật hằng ngày, như chiếc thìa to bằng một cây cầu, làm ta ngạc nhiên vì quy mô của nó.</p>`,
    cam: cam('prop', 34, { dy: 3.8 }), lit: 'heads', look: {}, scene: 'prop',
    fig: "Một hình người cao 7½ đầu",
  },
];

export const PLATES = {
  ...Object.fromEntries(M.ELEMENTS.map(([k, v]) => [`e_${k}`, { text: `${k[0].toUpperCase() + k.slice(1)}: ${v}.`, facts: () => [['kind', "yếu tố của mĩ thuật"]] }])),
  grid: { text: `${M.CELLS - 1} đĩa, giống hệt nhau. Chính việc giống nhau cho phép một đĩa khác biệt nổi bật.`, facts: () => [['discs', `${M.CELLS - 1}`], ['size', "như nhau"], ['value', 'dark']] },
  focal: { text: "Điểm nhấn: chiếc đĩa khác biệt.", facts: s => [["được làm khác đi bởi", M.WAYS[M.emphAt(s).k][0]], ['place', "lệch tâm"]] },
  motif: { text: `Một hình vuông lặp lại ${M.MOTIFS} lần. Lặp lại là cách đơn giản nhất để tạo sự thống nhất.`, facts: () => [['shape', 'square'], ['repeats', `${M.MOTIFS}`]] },
  variant: { text: "Một ô đổi màu nhưng vẫn giữ hình dạng: sự đa dạng bên trong một họ thống nhất.", facts: () => [['changes', 'color'], ['keeps', 'shape']] },
  scale7: { text: `Một thang độ sáng gồm ${M.STEPS} bậc, từ trắng đến đen.`, facts: () => [['steps', `${M.STEPS}`], ['ends', "trắng và đen"]] },
  ground: { text: "Nền (hậu cảnh) chuyển bậc từ trắng sang đen rồi quay lại.", facts: s => [["bậc nền", `${M.groundAt(s)} of ${M.STEPS - 1}`]] },
  figure: { text: "Một hình vuông đen. Mức độ nổi bật của nó phụ thuộc vào nền phía sau.", facts: s => [["bậc của nó", `${M.FIG_STEP}`], ["bậc cách nhau", `${M.contrastOf(M.groundAt(s), M.FIG_STEP)}`]] },
  beam: { text: "Giữa bức tranh, được vẽ như điểm tựa của một chiếc bập bênh.", facts: () => [["thăng bằng khi", "trọng lượng × khoảng cách bằng nhau"]] },
  left: { text: "Bên trái: trong bố cục bất đối xứng, một hình lớn, sáng gần giữa.", facts: () => [["trọng lượng × khoảng cách", `${M.ASYM.big.w} × ${M.ASYM.big.d} = ${M.torque(M.ASYM.big)}`]] },
  right: { text: "Bên phải: một hình nhỏ, tối xa giữa.", facts: () => [["trọng lượng × khoảng cách", `${M.ASYM.small.w} × ${M.ASYM.small.d} = ${M.torque(M.ASYM.small)}`]] },
  figure7: { text: `Một hình người trưởng thành đang đứng, cao khoảng ${M.HEADS} đầu.`, facts: () => [['height', `${M.HEADS} heads`], ['eyes', "giữa chiều cao của đầu"]] },
  heads: { text: "Cái đầu dùng làm thước: xếp các đầu cạnh hình người để kiểm tra tỉ lệ.", facts: s => [['counted', `${M.headsAt(s)} heads`]] },
};
