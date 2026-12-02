// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every truth value comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const TV = M.TV;
// a truth table on p and q, its columns [heading, f]
const truth = cols => tbl(cols.map(c => c[0]), M.ROWS2.map(([p, q]) => cols.map(([, f]) => TV(f(p, q)))));
const cam = (k, { dx = 0, dy = 0, az = -3, el = 6, dist = 46 } = {}) => ({ target: [ST[k] + dx, 5 + dy, 0], az, el, dist });
const R = M.RULES;

export const PAGES = [
  {
    kicker: "Chương 1", title: "Logic", sub: "các mệnh đề đúng hoặc sai, và cách chúng kết hợp",
    body: `
      <p class="lede">Mọi chứng minh, mọi câu lệnh <code>if</code> của chương trình, mọi truy vấn cơ sở dữ liệu đều dựa trên cùng một cỗ máy nhỏ: các mệnh đề hoặc đúng hoặc sai, được nối bằng <i>và</i>, <i>hoặc</i> và <i>không</i>.</p>
      <p>Trong hình, <i>p</i> và <i>q</i> là hai mệnh đề. Mỗi mệnh đề có thể đúng (T) hoặc sai (F), nên có 2 × 2 = ${M.ROWS2.length} trường hợp. Đèn trên cùng cho biết <i>p</i> ∧ <i>q</i> (“<i>p</i> và <i>q</i>”), chỉ sáng khi cả hai đều đúng. Đèn dưới cùng cho biết <i>p</i> ∨ <i>q</i> (“<i>p</i> hoặc <i>q</i>”), sáng khi có ít nhất một mệnh đề đúng.</p>
      <p>Đây cũng là phép tính mà các mạch của máy tính thực hiện: hai công tắc mắc nối tiếp hoạt động như <i>và</i>, hai công tắc mắc song song hoạt động như <i>hoặc</i>. George Boole viết nó thành đại số vào năm 1854, và Claude Shannon chỉ ra trong luận văn thạc sĩ năm 1937 rằng các mạch rơ-le tuân theo nó.</p>
      <p>Chương này xây dựng ngôn ngữ của toán rời rạc: mệnh đề và các phép nối logic (1.1), phép kéo theo (1.2), các mệnh đề tương đương (1.3), vị từ và lượng từ (1.4), và các quy tắc làm cho một lập luận hợp lệ (1.5). Chương 2 dùng chúng để viết chứng minh.</p>`,
    cam: cam('open'), lit: 'lamps', look: {}, scene: 'open',
    fig: "Và và hoặc",
  },
  {
    kicker: '1.1', title: "Mệnh đề và các phép nối logic", sub: "phủ định, và, hoặc, hoặc loại trừ",
    body: `
      <p class="lede"><b>Mệnh đề</b> là một câu khẳng định hoặc đúng hoặc sai, nhưng không thể vừa đúng vừa sai.</p>
      ${tbl(['sentence', "có phải mệnh đề không?"], M.STATEMENTS)}
      <p><b>Các phép nối logic</b> tạo ra các mệnh đề phức hợp từ những mệnh đề đơn giản hơn. Mỗi phép được định nghĩa bằng <b>bảng chân trị</b> của nó, mỗi hàng ứng với một tổ hợp các chân trị:</p>
      <ul>
        <li><b>phủ định</b> ¬<i>p</i>, “không <i>p</i>”: đúng khi và chỉ khi <i>p</i> sai;</li>
        <li><b>hội</b> <i>p</i> ∧ <i>q</i>, “<i>p</i> và <i>q</i>”: chỉ đúng khi cả hai đều đúng;</li>
        <li><b>tuyển</b> <i>p</i> ∨ <i>q</i>, “<i>p</i> hoặc <i>q</i>”: đúng khi có ít nhất một mệnh đề đúng (“hoặc” <i>bao hàm</i>);</li>
        <li><b>hoặc loại trừ</b> <i>p</i> ⊕ <i>q</i>: đúng khi có đúng một mệnh đề đúng.</li>
      </ul>
      ${truth(M.COLS)}
      <p>Trong lời nói hằng ngày, “hoặc” thường mang nghĩa loại trừ (“canh hoặc salad”). Trong toán học và trong mã lệnh (<code>||</code>), “hoặc” là bao hàm trừ khi có nói khác.</p>`,
    cam: cam('table'), lit: 'tableTable', look: {}, scene: 'table',
    fig: "Một bảng chân trị, từng hàng một",
  },
  {
    kicker: '1.2', title: "Phép kéo theo", sub: "nếu p thì q",
    body: `
      <p class="lede"><b>Phép kéo theo</b> <i>p</i> → <i>q</i> (“nếu <i>p</i> thì <i>q</i>”) là một lời hứa. Nó chỉ bị phá vỡ khi <i>p</i> đúng và <i>q</i> sai.</p>
      <p>Lấy câu “Nếu trời mưa thì mặt đất ướt.” Trời mưa mà đất khô là phá vỡ lời hứa. Nếu trời không mưa thì lời hứa chưa hề bị thử, nên phép kéo theo được tính là đúng dù mặt đất thế nào: nó <b>đúng một cách hiển nhiên</b> (đúng rỗng). <i>p</i> là <b>giả thiết</b>, <i>q</i> là <b>kết luận</b>.</p>
      ${truth(M.COND)}
      <p>Ba mệnh đề liên quan có được từ việc đổi chỗ và phủ định:</p>
      <ul>
        <li><b>mệnh đề đảo</b> <i>q</i> → <i>p</i>: “nếu mặt đất ướt thì trời đã mưa”;</li>
        <li><b>mệnh đề phản</b> ¬<i>p</i> → ¬<i>q</i>: “nếu trời không mưa thì mặt đất không ướt”;</li>
        <li><b>mệnh đề phản đảo</b> ¬<i>q</i> → ¬<i>p</i>: “nếu mặt đất không ướt thì trời đã không mưa.”</li>
      </ul>
      <p>Bảng cho thấy mệnh đề phản đảo có cùng cột giá trị với phép kéo theo, nên chúng luôn trùng nhau. Mệnh đề đảo thì không: một chiếc vòi phun nước có thể làm ướt mặt đất. (Mệnh đề đảo và mệnh đề phản trùng nhau, vì cái này là phản đảo của cái kia.)</p>
      <p><b>Phép tương đương</b> <i>p</i> ↔ <i>q</i>, “<i>p</i> khi và chỉ khi <i>q</i>”, là (<i>p</i> → <i>q</i>) ∧ (<i>q</i> → <i>p</i>): đúng khi và chỉ khi <i>p</i> và <i>q</i> có cùng chân trị.</p>`,
    cam: cam('cond', { dy: -0.8 }), lit: 'condTable', look: {}, scene: 'cond',
    fig: "Phép kéo theo và mệnh đề phản đảo",
  },
  {
    kicker: '1.3', title: "Tương đương logic", sub: "lời khác nhau, cùng bảng chân trị",
    body: `
      <p class="lede">Hai mệnh đề phức hợp là <b>tương đương logic</b>, viết là ≡, khi chúng có cùng chân trị ở mọi hàng của bảng chân trị.</p>
      <p><b>Các định luật De Morgan</b> cho biết phủ định đi qua <i>và</i> và <i>hoặc</i> như thế nào: nó đổi từng phép sang phép kia.</p>
      ${truth(M.DEM)}
      <p>Vậy ¬(<i>p</i> ∧ <i>q</i>) ≡ ¬<i>p</i> ∨ ¬<i>q</i>, và ¬(<i>p</i> ∨ <i>q</i>) ≡ ¬<i>p</i> ∧ ¬<i>q</i>. “Không (đói và mệt)” nghĩa là “không đói, hoặc không mệt.” Trong mã lệnh, <code>!(a &amp;&amp; b)</code> là <code>!a || !b</code>.</p>
      <p>Một mệnh đề phức hợp đúng ở mọi hàng là <b>hằng đúng</b>; sai ở mọi hàng là <b>mâu thuẫn</b> (hằng sai); còn lại là <b>mệnh đề ngẫu nhiên</b>:</p>
      ${tbl(['proposition', 'kind'], M.TAUT)}
      <p>Bảng chân trị với <i>n</i> biến có 2<sup><i>n</i></sup> hàng, vì mỗi biến nhân đôi số trường hợp:</p>
      ${tbl(['variables', ...M.ROWCOUNT.map(r => r[0])], [['rows', ...M.ROWCOUNT.map(r => r[1])]])}
      <p>Việc nhân đôi đó là lý do các bảng nhanh chóng trở nên không thực tế, và vì sao người ta dùng các phép tương đương để viết lại các mệnh đề từng bước (giống như đại số viết lại các biểu thức). Thêm hai điều nữa: <b>luật phân phối</b> <i>p</i> ∧ (<i>q</i> ∨ <i>r</i>) ≡ (<i>p</i> ∧ <i>q</i>) ∨ (<i>p</i> ∧ <i>r</i>), và phép kéo theo viết dưới dạng <i>hoặc</i>, <i>p</i> → <i>q</i> ≡ ¬<i>p</i> ∨ <i>q</i>.</p>`,
    cam: cam('equiv', { dy: -0.4 }), lit: 'equivTable', look: {}, scene: 'equiv',
    fig: "Các định luật De Morgan",
  },
  {
    kicker: '1.4', title: "Vị từ và lượng từ", sub: "với mọi, tồn tại",
    body: `
      <p class="lede">“<i>x</i> là số nguyên tố” không phải là mệnh đề: tính đúng sai của nó phụ thuộc vào <i>x</i>. Nó là một <b>vị từ</b> <i>Q</i>(<i>x</i>), trở thành mệnh đề khi <i>x</i> được chọn từ một <b>miền</b>.</p>
      <p>Các lượng từ biến một vị từ thành một mệnh đề về cả miền:</p>
      <ul>
        <li><b>lượng từ với mọi</b> ∀<i>x</i> <i>P</i>(<i>x</i>), “với mọi <i>x</i>, <i>P</i>(<i>x</i>)”: đúng khi mọi phần tử đều thỏa mãn <i>P</i>;</li>
        <li><b>lượng từ tồn tại</b> ∃<i>x</i> <i>P</i>(<i>x</i>), “tồn tại một <i>x</i> sao cho <i>P</i>(<i>x</i>)”: đúng khi có ít nhất một phần tử thỏa mãn.</li>
      </ul>
      <p>Trong hình, miền là {${M.DOMAIN.join(', ')}}. Mọi phần tử đều thỏa mãn <i>x</i>² ≥ <i>x</i>, nên ∀<i>x</i> <i>P</i>(<i>x</i>) đúng. Các số nguyên tố trong miền là ${M.PRIMES_IN.join(', ')}, nên ∃<i>x</i> <i>Q</i>(<i>x</i>) đúng, với <b>phần tử minh chứng</b> ${M.witness(M.PREDS[1][1])}. Nhưng ∀<i>x</i> <i>Q</i>(<i>x</i>) sai: ${M.counter(M.PREDS[1][1])} không phải số nguyên tố, đó là một <b>phản ví dụ</b>.</p>
      <p>Một phản ví dụ bác bỏ một khẳng định với mọi. Một phần tử minh chứng chứng minh một khẳng định tồn tại. Để chứng minh một khẳng định với mọi trên một miền vô hạn thì cần một lập luận, không phải các ví dụ: đó là Chương 2.</p>
      <p><b>Phủ định một lượng từ</b> thì đổi lượng từ và đưa phủ định vào trong (các định luật De Morgan cho lượng từ):</p>
      ${tbl(['statement', "phủ định của nó"], [["∀<i>x</i> <i>P</i>(<i>x</i>)", "∃<i>x</i> ¬<i>P</i>(<i>x</i>)"], ["∃<i>x</i> <i>P</i>(<i>x</i>)", "∀<i>x</i> ¬<i>P</i>(<i>x</i>)"]])}
      <p>“Không phải học sinh nào cũng đỗ” nghĩa là “có học sinh không đỗ.” <b>Thứ tự quan trọng</b> khi có hai lượng từ: trên các số nguyên, ∀<i>x</i> ∃<i>y</i> (<i>y</i> &gt; <i>x</i>) đúng (mọi số đều có số lớn hơn), nhưng ∃<i>y</i> ∀<i>x</i> (<i>y</i> &gt; <i>x</i>) sai (không có số nào lớn hơn tất cả các số).</p>`,
    cam: cam('quant'), lit: 'domain', look: {}, scene: 'quant',
    fig: "Kiểm tra một vị từ trên một miền",
  },
  {
    kicker: '1.5', title: "Quy tắc suy luận", sub: "các lập luận hợp lệ, và một ngụy biện nổi tiếng",
    body: `
      <p class="lede"><b>Lập luận</b> là một danh sách các tiền đề và một kết luận. Nó <b>hợp lệ</b> khi kết luận phải đúng mỗi khi mọi tiền đề đều đúng, tức là khi không có hàng nào của bảng chân trị làm mọi tiền đề đúng mà kết luận sai.</p>
      <p>Các mẫu hợp lệ được gọi là <b>quy tắc suy luận</b>. Hình kiểm tra từng quy tắc với bảng chân trị của nó:</p>
      ${tbl(['rule', 'premises', 'conclusion', 'valid?'], R.map(r => [r[0], r[1].map(x => x.replace(/([pq])/g, '<i>$1</i>')).join(', '), r[2].replace(/([pq])/g, '<i>$1</i>'), M.valid(r) ? 'yes' : "<b>không</b>"]))}
      <p><b>Modus ponens</b>: “Nếu trời mưa thì mặt đất ướt. Trời mưa. Vậy mặt đất ướt.” <b>Modus tollens</b>: “Mặt đất không ướt, nên trời đã không mưa.” <b>Tam đoạn luận tuyển</b>: “<i>p</i> hoặc <i>q</i>, và không <i>p</i>, nên <i>q</i>.” Nối chuỗi các phép kéo theo cũng hợp lệ (<b>tam đoạn luận giả định</b>): từ <i>p</i> → <i>q</i> và <i>q</i> → <i>r</i>, kết luận <i>p</i> → <i>r</i>; cả 8 hàng của bảng của nó đều phù hợp.</p>
      <p><b>Khẳng định hệ quả</b> là ngụy biện kinh điển: “Nếu trời mưa thì mặt đất ướt. Mặt đất ướt. Vậy trời đã mưa.” Hàng <i>p</i> = ${TV(M.breaker(R[3])[0])}, <i>q</i> = ${TV(M.breaker(R[3])[1])} (có vòi phun nước, không mưa) làm cả hai tiền đề đúng và kết luận sai. Ngụy biện song sinh của nó, <b>phủ định tiền đề</b> (từ <i>p</i> → <i>q</i> và ¬<i>p</i>, kết luận ¬<i>q</i>), cũng sai ở đúng hàng đó.</p>
      <p>Tính hợp lệ là về hình thức, không phải nội dung. Một lập luận hợp lệ có tiền đề sai có thể đi đến kết luận sai; một lập luận hợp lệ <i>và</i> có các tiền đề đúng thì <b>vững chắc</b>.</p>`,
    cam: cam('infer'), lit: 'argument', look: {}, scene: 'infer',
    fig: "Kiểm tra một lập luận",
  },
];

const at = (s, k) => M.T(s, k);
const rowTxt = (s, k) => { const [p, q] = M.ROWS2[M.rowAt(at(s, k), k)]; return `p ${TV(p)}, q ${TV(q)}`; };
export const PLATES = {
  inputs: { text: "Hai mệnh đề, p và q. Mỗi mệnh đề hoặc đúng hoặc sai, nên cùng nhau chúng có bốn trường hợp.", facts: s => [['now', rowTxt(s, 'open')]] },
  gates: { text: "Và (∧) chỉ đúng khi cả hai đầu vào đúng; hoặc (∨) đúng khi có ít nhất một đầu vào đúng. Trong mạch điện: các công tắc mắc nối tiếp và song song.", facts: () => [["∧ đúng ở", "1 hàng trong 4"], ["∨ đúng ở", "3 hàng trong 4"]] },
  lamps: { text: "Các mệnh đề phức hợp p ∧ q và p ∨ q, sáng đỏ khi đúng.", facts: s => { const [p, q] = M.ROWS2[M.rowAt(at(s, 'open'), 'open')]; return [["p ∧ q", TV(M.AND(p, q))], ["p ∨ q", TV(M.OR(p, q))]]; } },
  tableTable: { text: "Một bảng chân trị: mỗi tổ hợp chân trị của p và q là một hàng, mỗi mệnh đề phức hợp là một cột.", facts: () => [['rows', M.ROWS2.length], ["⊕ đúng khi", "có đúng một mệnh đề đúng"]] },
  tableRow: { text: "Hàng đang được đọc: một phép gán chân trị cho p và q.", facts: s => [['row', rowTxt(s, 'table')]] },
  condTable: { text: "Phép kéo theo p → q chỉ sai khi p đúng và q sai. Mệnh đề phản đảo ¬q → ¬p có cùng cột; mệnh đề đảo của nó thì không.", facts: () => [["hàng sai", `p ${TV(M.ROWS2[M.FALSE_ROW][0])}, q ${TV(M.ROWS2[M.FALSE_ROW][1])}`], ["≡ phản đảo", M.same(M.COND[2][1], M.COND[5][1]) ? 'yes' : 'no'], ["≡ đảo", M.same(M.COND[2][1], M.COND[3][1]) ? 'yes' : 'no']] },
  condRow: { text: "Hàng đang được đọc.", facts: s => [['row', rowTxt(s, 'cond')]] },
  equivTable: { text: "Các định luật De Morgan: phủ định đổi và thành hoặc, và hoặc thành và. Các cột trùng nhau nghĩa là các mệnh đề tương đương.", facts: () => [["¬(p ∧ q)", "≡ ¬p ∨ ¬q"], ["¬(p ∨ q)", "≡ ¬p ∧ ¬q"]] },
  equivRow: { text: "Hàng đang được đọc.", facts: s => { const [p, q] = M.ROWS2[M.equivAt(at(s, 'equiv')).row]; return [['row', `p ${TV(p)}, q ${TV(q)}`]]; } },
  domain: { text: `Miền {${M.DOMAIN.join(', ')}}, được kiểm tra với hai vị từ. Màu xanh lam thỏa mãn vị từ; màu đỏ là phản ví dụ đầu tiên.`, facts: () => [["∀x P(x)", TV(M.forall(M.PREDS[0][1]))], ["∃x Q(x)", TV(M.exists(M.PREDS[1][1]))], ["∀x Q(x)", TV(M.forall(M.PREDS[1][1]))]] },
  quantPtr: { text: "Từng phần tử được kiểm tra lần lượt. Một khẳng định với mọi cần tất cả; chỉ một phản ví dụ là bác bỏ nó.", facts: s => { const q = M.quantAt(at(s, 'quant')); return [['testing', q.at >= 0 ? String(M.DOMAIN[q.at]) : '—']]; } },
  argument: { text: "Các tiền đề ở trên vạch, kết luận ở dưới. Xanh lam: quy tắc hợp lệ. Đỏ: một ngụy biện.", facts: s => { const r = M.RULES[M.inferAt(at(s, 'infer')).k]; return [['rule', r[0]], ['valid', M.valid(r) ? 'yes' : 'no']]; } },
  ruleTable: { text: "Phép kiểm tra tính hợp lệ: xét mọi hàng mà tất cả các tiền đề đều đúng. Nếu kết luận đúng ở mỗi hàng đó thì lập luận hợp lệ.", facts: () => [["quy tắc đã kiểm tra", M.RULES.length]] },
};
