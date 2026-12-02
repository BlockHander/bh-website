// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const g = x => +x.toFixed(2);                         // a number as short as it can be: 0.35, 4, 4.77
const usd = v => `$${g(v)}`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const W = M.WAGE, P = M.PRICE, H = M.HIRE, E0 = M.E0, SE = M.SHIFT_END, MO = M.MONO, CO = M.COMP, B = M.BEST;
const Ls = M.TP.map((_, L) => L);
// the hiring table: every page reads it
const hireTable = tbl(['workers', "tổng sản phẩm", 'MP', "tổng doanh thu", 'MRP'], Ls.map(L => [L, M.TP[L], L ? M.MP[L - 1] : '–', `$${M.TR[L]}`, L ? `$${M.MRP[L - 1]}` : '–']));
const mrTable = tbl(['workers', 'MP', "MR của những thùng đó", "MRP = MP × MR", "MP × P"], M.MP.map((m, i) => [i + 1, m, usd(M.MR[i]), `$${M.MRP_MR[i]}`, `$${M.MRP[i]}`]));
const costTable = tbl(['workers', "MP<sub>L</sub>", "MP<sub>L</sub>/<i>W</i>", '', 'machines', "MP<sub>K</sub>", "MP<sub>K</sub>/<i>r</i>"],
  M.MP.map((m, i) => [i + 1, m, g(M.perL[i]), '', i < M.MPK.length ? i + 1 : '', i < M.MPK.length ? M.MPK[i] : '', i < M.MPK.length ? g(M.perK[i]) : '']));
const profitTable = tbl(['workers', "MRP<sub>L</sub>", "MRP<sub>L</sub>/<i>W</i>", '', 'machines', "MRP<sub>K</sub>", "MRP<sub>K</sub>/<i>r</i>"],
  M.MP.map((m, i) => [i + 1, `$${M.MRP[i]}`, g(M.revL[i]), '', i < M.MPK.length ? i + 1 : '', i < M.MPK.length ? `$${M.MRPK[i]}` : '', i < M.MPK.length ? g(M.revK[i]) : '']));
const monoTable = tbl(['workers', "mức lương (cung)", "tổng chi phí", 'MRC', 'MRP'], M.MRC.map((c, i) => [i + 1, `$${M.sW(i + 1)}`, `$${M.TC[i + 1]}`, `$${c}`, `$${M.MRP[i]}`]));
const F1 = M.FLOOR_END[1], F2 = M.FLOOR_END[2];

export const PAGES = [
  {
    kicker: "Chương 5", title: "Thị trường các yếu tố sản xuất", sub: "tiền lương và cầu về lao động",
    body: `
      <p class="lede">Doanh nghiệp bán hàng hóa, nhưng cũng mua: công nhân, máy móc, đất đai. Những giao dịch mua đó diễn ra trên <b>thị trường yếu tố sản xuất</b>, và giá của chúng là tiền lương, lãi suất và tiền thuê.</p>
      <p>Hình là một thị trường giả định cho những người hái dâu tây và một trong ${M.FIRMS} trang trại thuê người trong đó. Bên trái, cầu và cung lao động xác định mức lương, ${usd(E0.W)} một ngày. Bên phải, trang trại coi mức lương đó là cho trước: với nó, lao động được cung ở mức ${usd(E0.W)}, bao nhiêu công nhân tùy ý. Nó thuê cho đến khi công nhân kế tiếp mang lại ít hơn mức lương: ${H} công nhân. Khi nhiều người muốn làm việc ở trang trại hơn, cung thị trường dịch sang phải, mức lương giảm, và trang trại thuê nhiều hơn.</p>
      <p>Cặp đồ thị đó chính là nội dung chương này. Một công nhân đáng giá bằng <b>sản phẩm doanh thu biên</b> của anh ta: sản lượng tăng thêm anh ta làm ra, nhân với giá bán. Doanh nghiệp thuê cho đến khi con số đó bằng chi phí của người công nhân, tức <b>chi phí nguồn lực biên</b>. Trong thị trường lao động cạnh tranh, chi phí đó là mức lương; khi chỉ có một doanh nghiệp là người thuê duy nhất, tức <b>độc quyền mua</b>, nó cao hơn mức lương, và doanh nghiệp thuê ít công nhân hơn và trả họ ít hơn.</p>
      <p>Đây là Phần 5 của AP Microeconomics, chiếm 10–13% phần trắc nghiệm. Nó dựa trên các đường chi phí và tư duy biên của Phần 3, với một thay đổi: doanh nghiệp giờ là người mua.</p>`,
    cam: { target: [ST.side, 0.2, 0], az: -8, el: 6, dist: 42 }, lit: 'firmwage', look: {}, scene: 'side',
    fig: "Thị trường xác định mức lương; trang trại chấp nhận nó",
  },
  {
    kicker: '5.1', title: "Thị trường các yếu tố sản xuất", sub: "cầu phái sinh, và ai trả cho ai",
    body: `
      <p class="lede">Trên thị trường yếu tố sản xuất, vai trò của thị trường hàng hóa đảo ngược: <b>hộ gia đình bán</b> các yếu tố sản xuất và <b>doanh nghiệp mua</b> chúng.</p>
      <p>Mỗi yếu tố có giá riêng: <b>lao động</b> được trả <b>tiền lương</b>, <b>tư bản</b> được trả <b>lãi suất</b>, và <b>đất đai</b> được trả <b>tiền thuê</b>. Những mức giá đó là tín hiệu. Lương cao cho y tá bảo học sinh theo học ngành y tá; tiền thuê cao bảo chủ đất đưa đất vào mục đích đó.</p>
      <p>Một doanh nghiệp muốn có một công nhân không phải vì bản thân anh ta mà vì những gì anh ta làm ra. Cầu lao động của doanh nghiệp là <b>cầu phái sinh</b>: phái sinh từ cầu về sản phẩm của nó. Không ai muốn có người hái dâu tây trừ khi người ta muốn dâu tây. Quyết định thuê của doanh nghiệp phụ thuộc vào ba điều: năng suất của công nhân, giá của thứ anh ta làm ra, và chi phí của anh ta.</p>
      <p>Như ở mọi thị trường, các yếu tố khác không đổi:</p>
      <ul>
        <li>lượng lao động <b>được cầu</b> giảm khi mức lương tăng: mỗi công nhân giờ phải mang lại cho doanh nghiệp nhiều hơn mới đáng thuê;</li>
        <li>lượng lao động <b>được cung</b> tăng theo mức lương: mức lương cao hơn thu hút người từ các công việc khác và từ thời gian nghỉ ngơi.</li>
      </ul>
      <p>Hình giữ mức lương lệch khỏi điểm cân bằng, ${usd(E0.W)}. Trên mức đó, nhiều người muốn làm việc hơn số mà các trang trại muốn thuê: dư thừa lao động, tức thất nghiệp. Dưới mức đó, các trang trại thiếu công nhân. Dù thế nào, khoảng chênh lệch cũng đẩy mức lương trở lại.</p>`,
    cam: { target: [ST.labor + 0.4, 0.2, 0], az: -3, el: 3, dist: 28 }, lit: 'lgap', look: {}, scene: 'labor',
    fig: "Lao động được cầu và được cung",
  },
  {
    kicker: '5.1', title: "Tổng sản phẩm và sản phẩm biên", sub: "phần mỗi công nhân thêm vào",
    body: `
      <p class="lede"><b>Sản phẩm biên của lao động</b> (MP) là sự thay đổi của tổng sản phẩm khi thuê thêm một công nhân, với mọi đầu vào khác cố định.</p>
      <p>Trang trại có một cánh đồng cố định và thiết bị cố định. Bảng thuê người của nó:</p>
      ${hireTable}
      <p>Công nhân đầu tiên hái ${M.MP[0]} thùng mỗi ngày. Người thứ hai thêm ${M.MP[1]}: tổng sản phẩm tăng từ ${M.TP[1]} lên ${M.TP[2]}. Mỗi công nhân sau thêm ít hơn, ${M.MP.join(', ')}. Đó là <b>năng suất biên giảm dần</b> (Phần 3): với cánh đồng cố định, mỗi người hái mới có ít chỗ hơn và ít cây hơn để làm.</p>
      <p>Hình đi dọc theo tổng sản phẩm từng công nhân một. Màu xanh: thêm một công nhân. Màu đỏ: số thùng người đó thêm vào, mỗi bước ngắn hơn bước trước. Bên phải, các bước đó đứng thành các cột: sản phẩm biên giảm, và sự giảm đó là điều sẽ làm đường cầu lao động dốc xuống.</p>
      <p>Hai cột cuối gắn giá vào đó, chủ đề của trang tiếp theo.</p>`,
    cam: { target: [ST.tp, 0.3, 0], az: -4, el: 3, dist: 42 }, lit: 'tpsteps', look: {}, scene: 'tp',
    fig: "Mỗi công nhân thêm ít hơn",
  },
  {
    kicker: '5.1', title: "Sản phẩm doanh thu biên", sub: "MRP = MP × P",
    body: `
      <p class="lede"><b>Sản phẩm doanh thu biên</b> (MRP) của một công nhân là sự thay đổi của tổng doanh thu khi thuê anh ta: MRP = ΔTR ÷ ΔL. Nó bằng sản phẩm biên của anh ta nhân với doanh thu biên, MRP = MP × MR.</p>
      <p>Trang trại bán trong một thị trường cạnh tranh hoàn hảo, với giá ${usd(P)} một thùng dù bán bao nhiêu, nên doanh thu biên của nó là giá, và MRP = MP × P. (Đại lượng này còn gọi là <b>giá trị của sản phẩm biên</b>, VMP<sub>L</sub> = MP<sub>L</sub> × P.)</p>
      <p>Công nhân thứ hai thêm ${M.MP[1]} thùng: ${M.MP[1]} × ${usd(P)} = ${usd(M.MRP[1])}. Theo bảng, tổng doanh thu tăng từ ${usd(M.TR[1])} lên ${usd(M.TR[2])}: cũng là ${usd(M.MRP[1])}. MRP của mỗi công nhân: ${M.MRP.map(v => usd(v)).join(', ')}.</p>
      <p>Hình biến các cột xanh sản phẩm biên (thùng) thành các cột đỏ MRP (đô la) bằng cách nhân với giá. Cùng hình dạng, đơn vị mới: MRP giảm vì MP giảm.</p>
      <p>Đường MRP là <b>đường cầu lao động</b> của doanh nghiệp: nó cho biết mỗi công nhân đáng giá bao nhiêu với doanh nghiệp, nên doanh nghiệp sẽ thuê bao nhiêu người ở mỗi mức lương. Giá dâu tây cao hơn, hoặc công nhân năng suất hơn, làm tăng mọi cột.</p>`,
    cam: { target: [ST.mrp, 0.3, 0], az: -4, el: 3, dist: 42 }, lit: 'mrpb', look: { mr: 0 }, scene: 'mrp',
    fig: "MP nhân với giá",
  },
  {
    kicker: '5.1', title: "Chi phí nguồn lực biên", sub: "chi phí của thêm một công nhân",
    body: `
      <p class="lede"><b>Chi phí nguồn lực biên</b> (MRC, còn gọi là chi phí yếu tố biên, MFC) là sự thay đổi của tổng chi phí khi thuê thêm một đơn vị của một yếu tố sản xuất: MRC = ΔTC ÷ ΔL.</p>
      <p>Trang trại là một trong ${M.FIRMS} nơi thuê người hái. Nó quá nhỏ để làm thay đổi mức lương: nó có thể thuê một công nhân hay bảy công nhân với ${usd(W)} một ngày. Vì vậy mỗi công nhân thêm đúng ${usd(W)} vào chi phí của nó: MRC = <i>W</i>.</p>
      <p>Hãy so sánh, từng công nhân một. Hình chỉ vào từng công nhân lần lượt:</p>
      <ul>
        <li>công nhân 1: MRP ${usd(M.MRP[0])}, MRC ${usd(W)}. Anh ta thêm ${usd(M.MRP[0] - W)} vào lợi nhuận: thuê;</li>
        <li>công nhân ${H}: MRP ${usd(M.MRP[H - 1])} = MRC. Thuê anh ta không làm lợi nhuận thay đổi; theo quy ước doanh nghiệp thuê anh ta, công nhân cuối cùng mà MRP ≥ MRC;</li>
        <li>công nhân ${H + 1}: MRP ${usd(M.MRP[H])} &lt; ${usd(W)}. Anh ta sẽ làm trang trại mất ${usd(W - M.MRP[H])}: dừng lại.</li>
      </ul>
      <p>Mỗi cột được thuê chia làm hai. Màu xanh, đến mức lương: phần công nhân được trả. Màu đỏ, phía trên: phần anh ta thêm vào lợi nhuận ngoài tiền lương, ${M.MRP.slice(0, H).map(v => usd(v - W)).join(' + ')} = ${usd(M.GAIN)} một ngày tổng cộng.</p>`,
    cam: { target: [ST.hire + 0.6, 0.6, 0], az: -3, el: 3, dist: 29 }, lit: 'hcheck', look: { sweep: 0 }, scene: 'hire',
    fig: "MRP so với MRC, từng công nhân một",
  },
  {
    kicker: '5.2', title: "Dịch chuyển của cầu lao động", sub: "giá sản phẩm và năng suất",
    body: `
      <p class="lede">Thay đổi mức lương di chuyển doanh nghiệp <b>dọc theo</b> đường cầu lao động của nó. Thay đổi ở bất cứ điều gì làm thay đổi MRP tại mọi mức lương sẽ <b>dịch chuyển</b> đường cầu.</p>
      <p>MRP = MP × P, nên cầu lao động dịch chuyển khi một trong hai phần thay đổi:</p>
      <ul>
        <li><b>Giá của sản phẩm.</b> Cầu lao động là cầu phái sinh từ cầu về sản phẩm. Nếu dâu tây bán được giá cao hơn, MRP của mọi người hái tăng: cầu về người hái dịch sang phải. Nếu bán giá thấp hơn, nó dịch sang trái.</li>
        <li><b>Năng suất.</b> Công cụ tốt hơn, nhiều tư bản hơn để làm việc cùng, đào tạo nhiều hơn: mỗi công nhân làm ra nhiều hơn, nên MP và MRP tăng và cầu dịch sang phải.</li>
        <li><b>Giá của các đầu vào khác.</b> Nếu một chiếc máy thay thế người hái trở nên rẻ hơn, các trang trại dùng nhiều máy hơn và ít người hái hơn (hàng thay thế). Nếu một chiếc máy mà người hái làm việc cùng trở nên rẻ hơn, các trang trại dùng nhiều cả hai (hàng bổ sung).</li>
        <li><b>Số lượng doanh nghiệp</b> thuê người trên thị trường.</li>
      </ul>
      <p>Trong hình, cầu dịch chuyển ${M.SH * 100} công nhân tại mọi mức lương. Sang phải: mức lương tăng lên ${usd(SE.dUp.W)} và việc làm lên ${SE.dUp.L * 100}. Sang trái: mức lương giảm xuống ${usd(SE.dDown.W)} và việc làm xuống ${SE.dDown.L * 100}. Khi cầu dịch chuyển, mức lương và việc làm di chuyển <b>cùng</b> chiều.</p>`,
    cam: { target: [ST.ld + 0.4, 0.2, 0], az: -3, el: 3, dist: 28 }, lit: 'ld1', look: {}, scene: 'ld',
    fig: "Cầu lao động dịch chuyển",
  },
  {
    kicker: '5.2', title: "Dịch chuyển của cung lao động", sub: "ai muốn công việc này",
    body: `
      <p class="lede">Cung lao động <b>dịch chuyển</b> khi số người sẵn lòng làm một công việc ở mỗi mức lương thay đổi. Các nhân tố quyết định:</p>
      <ul>
        <li><b>Nhập cư</b> và quy mô dân số trong độ tuổi lao động; <b>cơ cấu độ tuổi</b> của nó (một làn sóng nghỉ hưu làm cung dịch sang trái).</li>
        <li><b>Giáo dục và đào tạo</b>: đào tạo thêm y tá làm cung y tá dịch sang phải.</li>
        <li><b>Điều kiện làm việc</b>: một công việc an toàn hay dễ chịu hơn thu hút nhiều người hơn ở cùng mức lương.</li>
        <li><b>Lựa chọn thay thế</b>: nếu lương ở các công việc khác mà người lao động có thể làm tăng, cung cho công việc này dịch sang trái.</li>
        <li><b>Sở thích về thời gian nghỉ ngơi</b>, và <b>kỳ vọng văn hóa</b> về việc ai làm việc và làm gì.</li>
      </ul>
      <p>Trong hình, cung dịch chuyển ${M.SH * 100} công nhân tại mọi mức lương. Sang phải, như khi nhiều người muốn làm việc ở trang trại hơn: mức lương giảm xuống ${usd(SE.sUp.W)} và việc làm tăng lên ${SE.sUp.L * 100}. Sang trái: mức lương tăng lên ${usd(SE.sDown.W)} và việc làm giảm xuống ${SE.sDown.L * 100}. Khi cung dịch chuyển, mức lương và việc làm di chuyển <b>ngược</b> chiều.</p>
      <p>Thay đổi của chính mức lương không gây ra điều nào: đó là sự di chuyển dọc theo cung, một thay đổi trong lượng lao động được cung.</p>`,
    cam: { target: [ST.ls + 0.4, 0.2, 0], az: -3, el: 3, dist: 28 }, lit: 'ls1', look: {}, scene: 'ls',
    fig: "Cung lao động dịch chuyển",
  },
  {
    kicker: '5.3', title: "Thị trường lao động cạnh tranh hoàn hảo", sub: "thị trường xác định mức lương; doanh nghiệp chấp nhận nó",
    body: `
      <p class="lede">Trong một <b>thị trường lao động cạnh tranh hoàn hảo</b>, nhiều doanh nghiệp thuê cùng một loại công nhân và nhiều công nhân cung cấp loại đó. Không doanh nghiệp nào làm thay đổi được mức lương: mỗi doanh nghiệp là một <b>người chấp nhận mức lương</b>.</p>
      <p>Đề thi AP vẽ nó thành hai đồ thị cạnh nhau. Bên trái, thị trường: cầu dốc xuống <i>D</i><sub>L</sub>, cung dốc lên <i>S</i><sub>L</sub>, cắt nhau tại mức lương <i>W</i>* = ${usd(E0.W)} và ${E0.L * 100} công nhân. Bên phải, một doanh nghiệp: tại mức lương đó nó có thể thuê bao nhiêu tùy ý, nên cung lao động cho doanh nghiệp là <b>nằm ngang</b> tại <i>W</i>*, và đó cũng là MRC của doanh nghiệp. Nhãn là <i>S</i> = MRC = <i>W</i>.</p>
      <p>Doanh nghiệp thuê tại nơi cầu của nó, MRP, gặp đường đó: <b>MRP = MRC = <i>W</i></b>. Đó là ${H} công nhân; ${M.FIRMS} trang trại cộng lại thuê ${M.FIRMS * H}, lượng của thị trường.</p>
      <p>Trong hình, cung thị trường dịch sang phải: mức lương giảm xuống ${usd(SE.sUp.W)}, đường đỏ của trang trại hạ xuống theo, và trang trại thuê ${M.lOf(SE.sUp.W)}. Khi dịch sang trái, mức lương tăng lên ${usd(SE.sDown.W)} và nó thuê ${M.lOf(SE.sDown.W)}. Thị trường thay đổi mức lương; doanh nghiệp thay đổi số lượng thuê.</p>
      <p>Một doanh nghiệp có thể chấp nhận mức lương trên thị trường lao động của mình ngay cả khi nó tự định giá trên thị trường sản phẩm: một nhà độc quyền địa phương vẫn có thể thuê thu ngân với mức lương hiện hành.</p>`,
    cam: { target: [ST.side, 0.2, 0], az: -3, el: 3, dist: 42 }, lit: 'market', look: {}, scene: 'side',
    fig: "Thị trường và doanh nghiệp cạnh nhau",
  },
  {
    kicker: '5.3', title: "Thuê bao nhiêu", sub: "MRP là cầu lao động của doanh nghiệp",
    body: `
      <p class="lede">Một doanh nghiệp trong thị trường lao động cạnh tranh hoàn hảo thuê công nhân chừng nào sản phẩm doanh thu biên của lao động còn ít nhất bằng mức lương thị trường, và dừng tại MRP = <i>W</i>.</p>
      <p>Hình thay đổi mức lương và để trang trại chọn:</p>
      ${tbl(['wage', ...M.HIRE_STOPS.map(w => usd(w))], [["công nhân được thuê", ...M.HIRE_STOPS.map(w => M.hires(w))]])}
      <p>Ở mỗi mức lương, trang trại thuê xuống dọc các cột MRP đến cột cuối cùng bằng hoặc cao hơn mức lương. Vì vậy số người được thuê ở mỗi mức lương được đọc từ đường MRP: <b>MRP là đường cầu lao động của doanh nghiệp</b>, và nó dốc xuống vì sản phẩm biên giảm.</p>
      <p>Thuê ít hơn một công nhân so với mức này là bỏ một công nhân có MRP vượt mức lương: mất lợi nhuận. Thuê thêm một người cộng thêm một công nhân có MRP thấp hơn mức lương: lại mất lợi nhuận. Quy tắc tối đa hóa lợi nhuận trên thị trường yếu tố cũng chính là quy tắc biên như MR = MC trên thị trường sản phẩm (Phần 3), nhìn từ phía đầu vào.</p>
      <p>Trong bài thi: tìm công nhân cuối cùng có MRP ít nhất bằng mức lương. Với mức lương ${usd(W)} đó là công nhân ${H}, có MRP là ${usd(M.MRP[H - 1])}; của công nhân ${H + 1} là ${usd(M.MRP[H])}.</p>`,
    cam: { target: [ST.hire + 0.6, 0.6, 0], az: -4, el: 4, dist: 29 }, lit: 'hgain', look: { sweep: 1 }, scene: 'hire',
    fig: "Lương giảm; trang trại thuê nhiều hơn",
  },
  {
    kicker: '5.3', title: "Khi doanh nghiệp tự định giá", sub: "MRP = MP × MR",
    body: `
      <p class="lede">Nếu một doanh nghiệp phải giảm giá để bán được nhiều hơn, doanh thu biên của nó thấp hơn giá, và MRP của nó là MP × MR: thấp hơn, và giảm nhanh hơn, MP × P.</p>
      <p>Giả sử (theo giả định) trang trại là người bán duy nhất loại quả mọng này, và phải giảm giá để bán thêm thùng. Công nhân của nó vẫn hái được bấy nhiêu, nhưng mỗi thùng thêm vào mang lại ít hơn:</p>
      ${mrTable}
      <p>Các cột đỏ là MP × MR; các cột xám mờ là MP × P như trước. Tại mức lương thị trường ${usd(W)}, trang trại giờ chỉ thuê ${M.HIRE_MR} công nhân (MRP ${usd(M.MRP_MR[M.HIRE_MR - 1])}) thay vì ${H}. Giá nó nhận được trên toàn bộ số bán ra giảm khi thuê nhiều hơn, từ ${usd(M.TR_MR[1] / M.TP[1])} xuống ${usd(M.TR_MR[M.HIRE_MR] / M.TP[M.HIRE_MR])} một thùng tại ${M.HIRE_MR} công nhân.</p>
      <p>Quy tắc không thay đổi: thuê tại nơi MRP = MRC. Chỉ có MRP được tính với MR. Doanh nghiệp này vẫn là người chấp nhận mức lương: nó cạnh tranh không hoàn hảo trên thị trường <b>sản phẩm</b> của mình và cạnh tranh hoàn hảo trên thị trường <b>lao động</b>, và hai điều này là hai câu hỏi riêng biệt.</p>`,
    cam: { target: [ST.mrp + 4.2, 0.3, 0], az: -3, el: 3, dist: 29 }, lit: 'mrb', look: { mr: 1 }, scene: 'mrp',
    fig: "MP nhân với MR",
  },
  {
    kicker: '5.3', title: "Tổ hợp chi phí thấp nhất", sub: "MP<sub>L</sub>/<i>W</i> = MP<sub>K</sub>/<i>r</i>",
    body: `
      <p class="lede">Để sản xuất với chi phí thấp nhất, doanh nghiệp dùng các đầu vào sao cho đô la cuối cùng chi cho mỗi đầu vào mang lại cùng một sản phẩm biên: MP<sub>L</sub>/<i>W</i> = MP<sub>K</sub>/<i>r</i>.</p>
      <p>Giờ trang trại cũng có thể thuê máy hái, với <i>r</i> = ${usd(M.RENT)} một ngày. Sản phẩm biên của mỗi đầu vào, và sản phẩm biên trên mỗi đô la của nó (như các bảng AP liệt kê, mỗi cột riêng):</p>
      ${costTable}
      <p>Vì sao phải bằng nhau? Giả sử MP<sub>L</sub>/<i>W</i> là ${g(M.perL[0])} và MP<sub>K</sub>/<i>r</i> là ${g(M.perK[2])}. Một đô la chuyển từ máy sang công nhân sẽ được nhiều thùng hơn số mất đi: cùng sản lượng, chi phí thấp hơn. Chỉ khi đô la cuối cùng ở mỗi đầu vào mua được cùng một sản lượng thì mới không còn gì để lợi thêm khi chuyển đổi.</p>
      <p>Hình hạ một mức ngang qua cả hai đầu vào, và dùng mỗi đầu vào xuống đến mức đó. Tại ${g(M.COST_STOPS[0])} thùng mỗi đô la: ${M.useAt(M.perL, M.COST_STOPS[0])} công nhân và ${M.useAt(M.perK, M.COST_STOPS[0])} máy. Tại ${g(M.COST_STOPS[1])}: ${M.useAt(M.perL, M.COST_STOPS[1])} và ${M.useAt(M.perK, M.COST_STOPS[1])}. Tại ${g(M.COST_STOPS[2])}: ${M.useAt(M.perL, M.COST_STOPS[2])} và ${M.useAt(M.perK, M.COST_STOPS[2])}. Mỗi tổ hợp là cách chi phí thấp nhất để làm ra sản lượng của nó. Tổ hợp nào tốt nhất phụ thuộc vào giá của thùng: trang tiếp theo.</p>`,
    cam: { target: [ST.cost - 1, 0.5, 0], az: -4, el: 3, dist: 38 }, lit: 'costline', look: {}, scene: 'cost',
    fig: "Đô la cuối cùng cho mỗi đầu vào",
  },
  {
    kicker: '5.3', title: "Tổ hợp tối đa hóa lợi nhuận", sub: "MRP<sub>L</sub>/<i>W</i> = MRP<sub>K</sub>/<i>r</i> = 1",
    body: `
      <p class="lede">Để tối đa hóa lợi nhuận, doanh nghiệp dùng mỗi đầu vào cho đến khi MRP của nó bằng giá của nó: MRP<sub>L</sub> = <i>W</i> và MRP<sub>K</sub> = <i>r</i>. Chia ra, MRP<sub>L</sub>/<i>W</i> = MRP<sub>K</sub>/<i>r</i> = 1.</p>
      <p>Nhân mỗi sản phẩm biên với giá một thùng, ${usd(P)}:</p>
      ${profitTable}
      <p>Tỷ số trên 1 nghĩa là đô la cuối cùng chi cho đầu vào đó mang lại hơn một đô la: hãy dùng nhiều hơn. Dưới 1, dùng ít hơn. Trang trại dừng ở 1 cho cả hai: <b>${B.L} công nhân</b> (MRP ${usd(M.MRP[B.L - 1])} = mức lương) và <b>${B.K} máy</b> (MRP ${usd(M.MRPK[B.K - 1])} = tiền thuê).</p>
      <p>Mọi tổ hợp tối đa hóa lợi nhuận đều có chi phí thấp nhất: tại ${B.L} công nhân và ${B.K} máy, MP<sub>L</sub>/<i>W</i> = ${M.MP[B.L - 1]}/${W} = ${g(M.perL[B.L - 1])} và MP<sub>K</sub>/<i>r</i> = ${M.MPK[B.K - 1]}/${M.RENT} = ${g(M.perK[B.K - 1])}. Nhưng không phải tổ hợp chi phí thấp nhất nào cũng tối đa hóa lợi nhuận. Tại ${M.useAt(M.perL, M.COST_STOPS[0])} công nhân và ${M.useAt(M.perK, M.COST_STOPS[0])} máy, các tỷ số bằng nhau, ở mức ${g(M.PROFIT_STOPS[0])}: mỗi đầu vào vẫn mang lại nhiều hơn chi phí của nó, nên trang trại nên mở rộng.</p>`,
    cam: { target: [ST.profit - 1, 0.5, 0], az: -4, el: 3, dist: 38 }, lit: 'profitline', look: {}, scene: 'profit',
    fig: "Mọi đầu vào về tỷ số 1",
  },
  {
    kicker: '5.4', title: "Độc quyền mua", sub: "chỉ một người mua lao động",
    body: `
      <p class="lede"><b>Độc quyền mua</b> là thị trường chỉ có một người mua: ở đây là nhà tuyển dụng duy nhất trong một thị trấn. Nó đối mặt với toàn bộ cung lao động dốc lên, nên để thuê thêm một công nhân nó phải tăng lương, cho tất cả mọi người.</p>
      <p>Cung lao động của thị trấn, theo giả định: để thu hút <i>L</i> công nhân, nhà tuyển dụng phải trả ${usd(M.SUP.a)} + ${usd(M.SUP.b)} × <i>L</i> một ngày, cho tất cả họ.</p>
      ${monoTable}
      <p>Công nhân thứ tư cần ${usd(M.sW(4))}, và ba người đã có cũng phải được tăng từ ${usd(M.sW(3))} lên ${usd(M.sW(4))}. Tổng chi phí tăng từ ${usd(M.TC[3])} lên ${usd(M.TC[4])}: MRC của công nhân thứ tư là ${usd(M.MRC[3])}, tiền lương của anh ta cộng 3 × ${usd(M.SUP.b)} tiền tăng lương.</p>
      <p>Hình dựng mỗi cột theo cách đó: màu xanh, lương của công nhân mới theo đường cung; màu đỏ phía trên, khoản tăng lương cho mọi người khác. Các đỉnh cột vẽ ra <b>đường MRC</b>, nằm <b>trên</b> đường cung và tăng nhanh gấp đôi. Với độc quyền mua, chi phí nguồn lực biên của một công nhân lớn hơn mức lương của anh ta.</p>
      <p>(Với công nhân đầu tiên thì hai giá trị bằng nhau: không có ai khác để tăng lương.)</p>`,
    cam: { target: [ST.mono + 0.4, 0.4, 0], az: -3, el: 3, dist: 28 }, lit: 'mraise', look: {}, scene: 'mono',
    fig: "Tiền lương, cộng khoản tăng cho mọi người",
  },
  {
    kicker: '5.4', title: "Ít công nhân hơn, lương thấp hơn", sub: "kết quả của độc quyền mua",
    body: `
      <p class="lede">Nhà độc quyền mua thuê tại <b>MRP = MRC</b>, rồi trả mức lương thấp nhất thu hút được từng ấy công nhân, đọc xuống <b>đường cung</b>.</p>
      <p>Từ bảng ở trang trước (MRP là của trang trại như trước):</p>
      <ul>
        <li>thuê chừng nào MRP ≥ MRC: công nhân ${MO.L} có MRP ${usd(M.MRP[MO.L - 1])} và MRC ${usd(MO.mrc)}; công nhân ${MO.L + 1}, MRP ${usd(M.MRP[MO.L])} nhưng MRC ${usd(M.MRC[MO.L])}. Vậy <i>Q</i><sub>m</sub> = ${MO.L};</li>
        <li>mức lương: ${MO.L} công nhân đến làm với ${usd(MO.W)}, nên <i>W</i><sub>m</sub> = ${usd(MO.W)}, không phải ${usd(MO.mrc)}.</li>
      </ul>
      <p>Một thị trường lao động cạnh tranh đối mặt với cùng cung đó sẽ cân bằng tại nơi MRP gặp cung: ${CO.L} công nhân với ${usd(CO.W)}. Độc quyền mua thuê <b>ít công nhân hơn</b> (${MO.L} so với ${CO.L}) với <b>mức lương thấp hơn</b> (${usd(MO.W)} so với ${usd(CO.W)}). Công nhân thứ ${MO.L} mang lại ${usd(M.MRP[MO.L - 1])} và được trả ${usd(MO.W)}.</p>
      <p>Cách vẽ: MRP dốc xuống; cung dốc lên; MRC bắt đầu cùng với cung rồi tăng lên trên nó. Đánh dấu <i>Q</i><sub>m</sub> dưới điểm MRP = MRC, rồi thả thẳng xuống cung để có <i>W</i><sub>m</sub>. Lỗi phổ biến nhất là đọc mức lương từ MRC hoặc MRP.</p>`,
    cam: { target: [ST.monoeq + 0.4, 0.4, 0], az: -3, el: 3, dist: 28 }, lit: 'qmono', look: {}, scene: 'monoeq',
    fig: "MRP = MRC, mức lương đọc từ cung",
  },
  {
    kicker: '5.4', title: "Mức lương tối thiểu", sub: "trong độc quyền mua, và trong thị trường cạnh tranh",
    body: `
      <p class="lede">Mức lương tối thiểu cao hơn mức lương độc quyền mua làm thay đổi MRC của nhà độc quyền mua: đến số người sẵn lòng làm việc ở mức tối thiểu, mỗi công nhân chỉ tốn đúng mức tối thiểu. Đặt hợp lý, nó làm tăng cả mức lương <b>và</b> việc làm.</p>
      <p>Với mức tối thiểu ${usd(M.FLOORS[1])}, nhà tuyển dụng có thể thuê tới ${F1.willing} công nhân mà không phải tăng lương cho ai: MRC nằm ngang ở ${usd(M.FLOORS[1])} đến đó. Nó thuê tại nơi MRP gặp đường đó: <b>${F1.L} công nhân với ${usd(F1.W)}</b>, nhiều hơn ${MO.L} với ${usd(MO.W)} khi không có nó. Đó là kết quả cạnh tranh.</p>
      <p>Đặt quá cao, mức sàn làm mất việc làm. Tại ${usd(M.FLOORS[2])}, ${F2.willing} người muốn làm việc nhưng MRP giảm xuống dưới ${usd(M.FLOORS[2])} sau công nhân ${F2.L}: ${F2.L} người được thuê và ${F2.willing - F2.L} người không có việc. Không ai được thuê nhiều hơn so với khi không có mức sàn, dù được trả cao hơn; mức tối thiểu cao hơn nữa sẽ có ít việc làm hơn so với độc quyền mua. Việc làm lớn nhất khi mức tối thiểu bằng mức lương tại nơi MRP gặp cung, ${usd(CO.W)}.</p>
      <p>Trong thị trường lao động <b>cạnh tranh hoàn hảo</b> không có khoảng như vậy. Mức lương tối thiểu có hiệu lực, cao hơn điểm cân bằng (5.1), làm tăng lượng lao động được cung và giảm lượng lao động được cầu: ít việc làm hơn, và dư thừa lao động, tức thất nghiệp.</p>`,
    cam: { target: [ST.minw + 0.4, 0.4, 0], az: -3, el: 3, dist: 28 }, lit: 'ffloor', look: {}, scene: 'minw',
    fig: "Mức sàn cho tiền lương",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const side = s => M.sideAt(M.U(s, 'side'));
const shiftFacts = (key, isD) => s => { const sh = M.shiftAt(M.U(s, key)), a = M.SH * sh.g * sh.sgn, e = isD ? M.mkt(a, 0) : M.mkt(0, a); return [['wage', usd(e.W)], ['employed', `${g(e.L * 100)}`], ["dịch chuyển một đoạn", `${g(a * 100)} workers`]]; };
const hireW = (s, sweep) => sweep ? M.stepThrough(M.U(s, 'hire'), M.HIRE_STOPS).x : W;
const lv = (s, key, stops) => M.stepThrough(M.U(s, key), stops).x;
export const PLATES = {
  market: { text: "Thị trường người hái dâu tây: cầu là tổng các đường MRP của các trang trại; cung là những người sẵn lòng hái ở mỗi mức lương. Nơi chúng cắt nhau xác định mức lương mà mọi trang trại trả.", facts: s => { const e = side(s); return [['wage', usd(e.W)], ['employed', `${g(e.L * 100)}`], ["cung dịch chuyển bởi", `${g(e.b * 100)} workers`]]; } },
  firmwage: { text: "Mức lương trang trại chấp nhận: nằm ngang, vì trang trại có thể thuê bao nhiêu tùy ý ở mức lương thị trường. Đó là cung lao động đến trang trại và là chi phí nguồn lực biên của nó.", facts: s => [["S = MRC = W", usd(side(s).W)]] },
  firmmrp: { text: "Cầu lao động của trang trại: sản phẩm doanh thu biên của từng công nhân, MP × P. Nó dốc xuống vì sản phẩm biên giảm.", facts: () => M.MRP.map((v, i) => [`worker ${i + 1}`, usd(v)]) },
  firmhire: { text: "Trang trại thuê tại nơi MRP = MRC = W.", facts: s => [['wage', usd(side(s).W)], ["công nhân được thuê", g(side(s).l)]] },
  lmkt: { text: "Cầu lao động dốc xuống: mức lương cao hơn phải được bù lại bằng MRP của từng công nhân. Cung dốc lên: mức lương cao hơn thu hút nhiều người hơn đến với công việc.", facts: () => [["mức lương cân bằng", usd(E0.W)], ['employed', `${E0.L * 100}`]] },
  lgap: { text: "Tại mức lương giữ trên điểm cân bằng, nhiều người muốn làm việc hơn số được thuê: dư thừa lao động (thất nghiệp). Dưới điểm cân bằng, các doanh nghiệp thiếu công nhân. Mũi tên là áp lực lên mức lương.", facts: s => { const w = M.heldW(M.U(s, 'labor')); return [['wage', usd(w)], ["cầu lao động", `${g(M.qD(w) * 100)}`], ["cung lao động", `${g(M.qS(w) * 100)}`]]; } },
  lwage: { text: "Mức lương, giữ lệch khỏi cân bằng, và nơi nó gặp mỗi đường.", facts: s => [['wage', usd(M.heldW(M.U(s, 'labor')))]] },
  tpcurve: { text: "Tổng sản phẩm: số thùng hái được mỗi ngày với mỗi số công nhân trên một cánh đồng cố định. Nó tăng, ngày càng chậm hơn.", facts: () => M.TP.map((q, L) => [`${L} workers`, `${q} crates`]) },
  tpsteps: { text: "Giữa mỗi cặp điểm: thêm một công nhân (màu xanh) và số thùng người đó thêm vào (màu đỏ), sản phẩm biên của anh ta. Các bậc đỏ ngắn dần: năng suất biên giảm dần.", facts: () => M.MP.map((m, i) => [`worker ${i + 1}`, `+${m} thùng`]) },
  tpwalker: { text: "Lực lượng lao động và sản lượng của trang trại, từng công nhân một.", facts: s => { const x = M.tpX(M.U(s, 'tp')); return [['workers', g(x)], ["thùng mỗi ngày", g(M.tpOf(x))]]; } },
  mpbars: { text: "Sản phẩm biên của từng công nhân, tính bằng thùng mỗi ngày: giảm dần.", facts: () => M.MP.map((m, i) => [`worker ${i + 1}`, `${m} crates`]) },
  mpb: { text: "Sản phẩm biên: số thùng mỗi công nhân thêm vào.", facts: () => M.MP.map((m, i) => [`worker ${i + 1}`, `${m} crates`]) },
  mrpb: { text: `Sản phẩm doanh thu biên: sản phẩm biên của từng công nhân nhân với giá một thùng, $${P}. Sự thay đổi của tổng doanh thu khi thuê anh ta.`, facts: () => M.MRP.map((v, i) => [`worker ${i + 1}`, `${M.MP[i]} × $${P} = ${usd(v)}`]) },
  mrpghost: { text: "MP × P, như khi trang trại bán ở mức giá không bao giờ giảm.", facts: () => M.MRP.map((v, i) => [`worker ${i + 1}`, usd(v)]) },
  mrb: { text: "MRP khi trang trại phải giảm giá để bán nhiều hơn: MP × MR, thấp hơn MP × P.", facts: () => M.MRP_MR.map((v, i) => [`worker ${i + 1}`, `${M.MP[i]} × ${usd(M.MR[i])} = ${usd(v)}`]) },
  mrwage: { text: "Mức lương thị trường: thuê chừng nào MRP còn ít nhất bằng mức này.", facts: () => [['wage', usd(W)], ["được thuê, MP × P", `${H}`], ["được thuê, MP × MR", `${M.HIRE_MR}`]] },
  hmrp: { text: "Đường MRP: mức tối đa trang trại sẵn lòng trả cho từng công nhân, tức đường cầu lao động của nó.", facts: () => M.MRP.map((v, i) => [`worker ${i + 1}`, usd(v)]) },
  hgain: { text: "Với mỗi công nhân được thuê, phần MRP của anh ta vượt trên mức lương: phần anh ta thêm vào lợi nhuận của trang trại.", facts: s => { const w = hireW(s, true), n = M.hires(w); return [['wage', usd(w)], ['hired', `${n}`], ["thêm ngoài tiền lương", usd(M.MRP.slice(0, n).reduce((a, v) => a + v - w, 0))]]; } },
  hpaid: { text: "Với mỗi công nhân được thuê, phần MRP của anh ta được trả cho anh ta dưới dạng tiền lương.", facts: () => [["MRC = W", "mức lương thị trường, cho mọi công nhân"]] },
  hghost: { text: "Công nhân không được thuê: MRP của họ thấp hơn mức lương.", facts: () => M.MRP.map((v, i) => [`worker ${i + 1}`, usd(v)]) },
  hwage: { text: "Mức lương: trong thị trường lao động cạnh tranh, là chi phí nguồn lực biên của mọi công nhân.", facts: () => [['MRC', "= W"]] },
  hcheck: { text: "Công nhân đang được cân nhắc: thuê anh ta nếu MRP của anh ta ít nhất bằng MRC.", facts: () => M.MRP.map((v, i) => [`worker ${i + 1}`, `${usd(v)} ${v >= W ? '≥' : '<'} ${usd(W)}`]) },
  ld0: { text: "Cầu, cung và cân bằng trước khi dịch chuyển.", facts: () => [['wage', usd(E0.W)], ['employed', `${E0.L * 100}`]] },
  ld1: { text: "Cầu lao động: dịch chuyển theo giá sản phẩm, năng suất, giá của các đầu vào khác và số lượng doanh nghiệp.", facts: shiftFacts('ld', true) },
  ldeq: { text: "Điểm cân bằng mới: sau khi cầu dịch chuyển, mức lương và việc làm di chuyển cùng chiều.", facts: shiftFacts('ld', true) },
  ls0: { text: "Cầu, cung và cân bằng trước khi dịch chuyển.", facts: () => [['wage', usd(E0.W)], ['employed', `${E0.L * 100}`]] },
  ls1: { text: "Cung lao động: dịch chuyển theo nhập cư, giáo dục, điều kiện làm việc, cơ cấu độ tuổi, các lựa chọn khác, sở thích về thời gian nghỉ ngơi và kỳ vọng văn hóa.", facts: shiftFacts('ls', false) },
  lseq: { text: "Điểm cân bằng mới: sau khi cung dịch chuyển, mức lương và việc làm di chuyển ngược chiều.", facts: shiftFacts('ls', false) },
  costL: { text: `Sản phẩm biên của từng công nhân trên mỗi đô la tiền lương ($${W}). Màu đỏ: công nhân được dùng ở mức này.`, facts: () => M.perL.map((v, i) => [`worker ${i + 1}`, `${M.MP[i]}/${W} = ${g(v)}`]) },
  costK: { text: `Sản phẩm biên của từng máy trên mỗi đô la tiền thuê ($${M.RENT}). Màu xanh: máy được dùng ở mức này.`, facts: () => M.perK.map((v, i) => [`machine ${i + 1}`, `${M.MPK[i]}/${M.RENT} = ${g(v)}`]) },
  costline: { text: "Sản phẩm biên của đô la cuối cùng, như nhau cho cả hai đầu vào: quy tắc chi phí thấp nhất.", facts: s => { const l = lv(s, 'cost', M.COST_STOPS); return [['level', g(l)], ['workers', `${M.useAt(M.perL, l)}`], ['machines', `${M.useAt(M.perK, l)}`]]; } },
  profitL: { text: `MRP của từng công nhân trên mỗi đô la tiền lương ($${W}). Trên 1, anh ta thu lại nhiều hơn chi phí của mình.`, facts: () => M.revL.map((v, i) => [`worker ${i + 1}`, `${M.MRP[i]}/${W} = ${g(v)}`]) },
  profitK: { text: `MRP của từng máy trên mỗi đô la tiền thuê ($${M.RENT}).`, facts: () => M.revK.map((v, i) => [`machine ${i + 1}`, `${M.MRPK[i]}/${M.RENT} = ${g(v)}`]) },
  profitline: { text: "Doanh thu từ đô la cuối cùng chi cho mỗi đầu vào. Lợi nhuận lớn nhất tại nơi con số này bằng 1 cho cả hai.", facts: s => { const l = lv(s, 'profit', M.PROFIT_STOPS); return [['level', g(l)], ['workers', `${M.useAt(M.revL, l)}`], ['machines', `${M.useAt(M.revK, l)}`]]; } },
  msup: { text: `Cung lao động cho nhà tuyển dụng duy nhất của thị trấn: để thu hút L công nhân, nó phải trả $${M.SUP.a} + $${M.SUP.b}L một ngày, cho tất cả họ.`, facts: () => M.MRC.map((_, i) => [`${i + 1} workers`, usd(M.sW(i + 1))]) },
  mmrc: { text: "Chi phí nguồn lực biên: sự thay đổi của quỹ lương khi thuê thêm một công nhân. Nằm trên cung, vì mỗi lần thuê đều làm tăng lương của mọi người.", facts: () => M.MRC.map((c, i) => [`worker ${i + 1}`, usd(c)]) },
  mwage: { text: "Mức lương của công nhân mới, đọc từ đường cung.", facts: s => { const n = M.monoN(M.U(s, 'mono')); return [['worker', `${n}`], ["tiền lương của anh ta", usd(M.sW(n))]]; } },
  mraise: { text: "Khoản tăng lương trả cho mọi người đang làm việc khi thuê thêm một người. Tiền lương cộng các khoản này là MRC.", facts: s => { const n = M.monoN(M.U(s, 'mono')); return [['worker', `${n}`], ['raises', `${n - 1} × $${M.SUP.b} = ${usd((n - 1) * M.SUP.b)}`], ['MRC', usd(M.MRC[n - 1])]]; } },
  qcurves: { text: "MRP của trang trại (cầu lao động của nó) và cung lao động của thị trấn.", facts: () => [["MRP gặp cung", `${CO.L} workers, ${usd(CO.W)}`]] },
  qmrc: { text: "MRC: nằm trên cung. Nhà độc quyền mua thuê tại nơi nó gặp MRP.", facts: () => [["MRP = MRC", `${MO.L} workers, ${usd(MO.mrc)}`]] },
  qmono: { text: "Độc quyền mua thuê tại nơi MRP = MRC và trả mức lương theo đường cung.", facts: () => [['workers', `${MO.L}`], ['wage', usd(MO.W)], ["MRP của người cuối", usd(M.MRP[MO.L - 1])]] },
  qcomp: { text: "Kết quả cạnh tranh với cùng cung: tại nơi MRP gặp cung.", facts: () => [['workers', `${CO.L}`], ['wage', usd(CO.W)]] },
  qmove: { text: "Từ kết quả cạnh tranh sang độc quyền mua: ít công nhân hơn với mức lương thấp hơn.", facts: () => [['workers', `${CO.L} → ${MO.L}`], ['wage', `${usd(CO.W)} → ${usd(MO.W)}`]] },
  fcurves: { text: "MRP của nhà độc quyền mua, cung lao động và, khi không có mức sàn, MRC.", facts: () => [["không có mức sàn", `${MO.L} công nhân với ${usd(MO.W)}`]] },
  ffloor: { text: "Mức lương tối thiểu. Đến nơi nó gặp cung, mỗi công nhân chỉ tốn đúng mức tối thiểu: MRC mới.", facts: () => M.FLOORS.slice(1).map((w, i) => [`minimum ${usd(w)}`, `${g(M.FLOOR_END[i + 1].L)} hired`]) },
  fgap: { text: "Những người sẵn lòng làm việc với mức lương tối thiểu mà nhà tuyển dụng sẽ không thuê: MRP thấp hơn mức tối thiểu với họ.", facts: () => [[`at ${usd(M.FLOORS[2])}`, `${g(F2.willing - F2.L)} không có việc`]] },
  fpt: { text: "Việc làm và mức lương được trả, tại nơi MRP gặp MRC mới.", facts: s => { const o = M.floorOut(M.stepThrough(M.U(s, 'minw'), M.FLOORS).x); return [['hired', g(o.L)], ['wage', usd(o.W)]]; } },
};
