// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${s}</code>`;
const big = n => n.toLocaleString('en-US');
// a diagram scene: its grid spans x0 .. x0 + cols × CW, with the instruction names to its left
const DCAM = (x, y = 0.6, dist = 52) => ({ target: [x - 2.2, y, 0], az: 0, el: 4, dist });

export const PAGES = [
  {
    kicker: "Chương 6", title: "Đường ống", sub: "các lệnh chồng lên nhau",
    body: `
      <p class="lede">Một tiệm giặt có một máy giặt, một máy sấy và một bàn gấp đồ. Làm từng mẻ một, từ đầu đến cuối, thì máy giặt nhàn rỗi trong lúc bạn sấy và gấp. Hãy bắt đầu giặt mẻ kế tiếp ngay khi mẻ đầu chuyển sang máy sấy, và máy nào cũng luôn bận.</p>
      <p>Bộ xử lý một chu kỳ ở Chương 5 thực hiện một lệnh mỗi lần. Trong lúc bộ nhớ dữ liệu xử lý một lệnh nạp, bộ nhớ lệnh, tệp thanh ghi và ALU đều nằm chờ.</p>
      <p>Một bộ xử lý <b>đường ống</b> cắt đường dữ liệu thành năm giai đoạn, với một thanh ghi giữa mỗi cặp, và bắt đầu một lệnh mới mỗi chu kỳ. Mỗi lệnh vẫn đi qua mọi giai đoạn, nhưng năm lệnh cùng chạy một lúc, mỗi giai đoạn một lệnh, như các mẻ đồ giặt.</p>
      <p>Mỗi lệnh vẫn mất thời gian như trước (thực ra lâu hơn một chút). Cái được cải thiện là <b>thông lượng</b>: số lệnh hoàn thành mỗi giây.</p>`,
    cam: { target: [ST.pipe0, -0.6, 0], az: 0, el: 6, dist: 56 }, lit: 'line', look: {}, scene: 'pipe0',
    fig: "Một dây chuyền lắp ráp cho các lệnh",
  },
  {
    kicker: '6.1', title: "Năm giai đoạn", sub: "và xung nhịp mà chúng cho phép",
    body: `
      <p class="lede">Đường ống RISC cổ điển chia mỗi lệnh thành năm bước, mỗi bước là một lát của đường dữ liệu ở Chương 5.</p>
      ${tbl(['stage', "tác dụng", 'delay'], M.STAGES.map(s => [s, M.SNAME[s], `${M.SD[s]} ps`]))}
      <p>Các độ trễ dùng cùng thời gian phần tử giả định như ở Chương 5. Các thanh ghi đường ống giữa các giai đoạn giữ giá trị của mỗi lệnh cho giai đoạn kế tiếp, và mỗi thanh ghi tốn thời gian clock-to-Q cộng thời gian thiết lập: ${M.DL.pcq} + ${M.DL.setup} = ${M.REG} ps.</p>
      <p>Xung nhịp phải vừa với <b>giai đoạn chậm nhất</b>: T<sub>c</sub> = ${Math.max(...M.STAGES.map(s => M.SD[s]))} + ${M.REG} = <b>${M.TC_P} ps</b>, so với ${M.TC_SC} ps của thiết kế một chu kỳ. Vì vậy đường ống hoàn thành lệnh nhanh gấp ${M.SPEED_IDEAL} lần, chứ không phải 5 lần: các giai đoạn không đều nhau (giai đoạn nhanh phải chờ), và các thanh ghi thêm chi phí.</p>
      <p>Một lệnh giờ mất 5 × ${M.TC_P} = ${M.LAT_P} ps từ lúc nạp đến lúc ghi lại, lâu hơn ${M.TC_SC} ps. Đường ống đánh đổi độ trễ lấy thông lượng.</p>`,
    cam: { target: [ST.stages - 2.0, 1.0, 0], az: 0, el: 4, dist: 52 }, lit: 'stagebars', look: {}, scene: 'stages',
    fig: "Năm chu kỳ ngắn hơn",
  },
  {
    kicker: '6.2', title: "Sơ đồ đường ống", sub: "k + n − 1 chu kỳ",
    body: `
      <p class="lede">Một <b>sơ đồ đường ống</b> vẽ mỗi lệnh một hàng và mỗi chu kỳ xung nhịp một cột. Mỗi lệnh vào chậm hơn lệnh trước một chu kỳ, nên hàng của nó dịch sang phải một cột.</p>
      <p>Đọc một cột để thấy bộ xử lý làm gì trong chu kỳ đó: ở chu kỳ 5, lệnh đầu ghi lại trong khi lệnh thứ năm đang được nạp. Lệnh đầu xong ở chu kỳ 5; sau đó, mỗi chu kỳ xong một lệnh.</p>
      <p>Với <i>k</i> giai đoạn, <i>n</i> lệnh mất <b><i>k</i> + <i>n</i> − 1</b> chu kỳ: <i>k</i> chu kỳ để lấp đầy đường ống, rồi mỗi lệnh còn lại một chu kỳ. Ở đây ${M.STAGES.length} + ${M.DIAG.length} − 1 = ${M.DIAG_CYCLES}.</p>
      <p>Với ${big(M.N_BIG)} lệnh: ${big(M.CYC_BIG)} chu kỳ × ${M.TC_P} ps = ${M.NS_P} ns, so với ${big(M.N_BIG)} × ${M.TC_SC} ps = ${M.NS_SC} ns của thiết kế một chu kỳ, tăng tốc ${M.SPEED_BIG} lần. Với chương trình dài, thời gian lấp đầy không còn quan trọng, và CPI tiến tới 1.</p>`,
    cam: DCAM(ST.diagram + 2.5, 0.0, 56), lit: 'd_diagram', look: {}, scene: 'diagram',
    fig: "Mỗi lệnh một hàng",
  },
  {
    kicker: '6.3', title: "Xung đột dữ liệu", sub: "một giá trị cần dùng trước khi được ghi",
    body: `
      <p class="lede">Sơ đồ giả định mọi lệnh độc lập với nhau. Mã thực tế thì không:</p>
      <p>${c(M.HAZ[0].asm)}<br>${c(M.HAZ[1].asm)}</p>
      <p>${c('sub')} cần ${c('x5')} do ${c('add')} tính ra. Nhưng ${c('add')} chỉ ghi ${c('x5')} vào tệp thanh ghi ở WB, chu kỳ 5, trong khi ${c('sub')} sẽ đọc nó ở ID, chu kỳ 3. Đọc lúc đó sẽ lấy phải giá trị cũ. Đây là một <b>xung đột đọc sau ghi (RAW)</b>.</p>
      <p>Cách sửa đơn giản nhất là <b>làm trễ</b>: giữ ${c('sub')} ở ID cho đến khi giá trị được ghi. Tệp thanh ghi được ghi ở nửa đầu của chu kỳ và đọc ở nửa sau, nên ${c('sub')} có thể đọc ở chu kỳ 5, cùng chu kỳ ${c('add')} ghi. Cách đó tốn ${M.HAZ_STALLS} chu kỳ lãng phí, mà các lệnh phụ thuộc thì đâu đâu cũng có.</p>`,
    cam: DCAM(ST.hazard + 0.5, 0.6, 50), lit: 'd_hazard', look: {}, scene: 'hazard',
    fig: "sub chờ add",
  },
  {
    kicker: '6.4', title: "Chuyển tiếp", sub: "dùng một kết quả trước khi nó được ghi lại",
    body: `
      <p class="lede">Giá trị ${c('sub')} cần đã tồn tại từ lâu trước WB: ALU tính ra nó ở cuối chu kỳ 3, và nó nằm trong thanh ghi đường ống sau EX.</p>
      <p><b>Chuyển tiếp</b> (hay đi vòng) thêm các dây từ thanh ghi đường ống sau EX và sau MEM quay về đầu vào của ALU, cùng các bộ chọn kênh để chọn. Một <b>khối xung đột</b> so sánh số thanh ghi: nếu một lệnh ở EX đọc một thanh ghi mà lệnh đứng trước nó một hoặc hai vị trí sắp ghi, nó chọn giá trị được chuyển tiếp thay vì giá trị cũ từ tệp thanh ghi.</p>
      <p>Trong hình, ${c('sub')} lấy ${c('x5')} thẳng từ giai đoạn EX của ${c('add')} (màu đỏ), còn ${c('or')}, đứng sau hai lệnh, lấy nó từ giai đoạn MEM (màu xanh). Không phải làm trễ: ba lệnh này vẫn xong mỗi chu kỳ một lệnh.</p>`,
    cam: DCAM(ST.forward + 0.5, 0.8, 50), lit: 'd_forward', look: {}, scene: 'forward',
    fig: "Các giá trị được gửi tiến lên",
  },
  {
    kicker: '6.5', title: "Xung đột nạp rồi dùng", sub: "một lần làm trễ mà chuyển tiếp không loại bỏ được",
    body: `
      <p class="lede">Lệnh nạp thì khác. Giá trị của nó ra khỏi bộ nhớ dữ liệu ở cuối MEM, không phải EX:</p>
      <p>${c(M.LU[0].asm)}<br>${c(M.LU[1].asm)}</p>
      <p>${c('add')} cần ${c('x5')} ở đầu EX của nó, chu kỳ 4, nhưng lệnh nạp chỉ có nó ở cuối chu kỳ 4. Không dây nào gửi giá trị ngược về kịp. Khối xung đột phải làm trễ ${c('add')} <b>một chu kỳ</b> (một <b>bong bóng</b> đi xuống đường ống thay chỗ nó), rồi mới chuyển tiếp từ giai đoạn MEM.</p>
      <p>Trình biên dịch giúp bằng cách <b>sắp xếp lệnh</b>: nó chuyển một lệnh độc lập vào giữa lệnh nạp và lệnh dùng nó, để ô đó làm việc có ích thay vì bị trễ.</p>`,
    cam: DCAM(ST.loaduse + 0.0, 0.6, 50), lit: 'd_loaduse', look: {}, scene: 'loaduse',
    fig: "Một bong bóng",
  },
  {
    kicker: '6.6', title: "Xung đột điều khiển", sub: "lệnh nào đến tiếp theo?",
    body: `
      <p class="lede">Đường ống nạp một lệnh mới mỗi chu kỳ, nhưng sau một lệnh rẽ nhánh nó không biết là lệnh nào: nhánh chỉ được quyết định ở EX.</p>
      <p>Chính sách đơn giản nhất là <b>dự đoán không rẽ</b>: cứ nạp tiếp các lệnh kế theo thứ tự. Nếu nhánh không được rẽ, không mất gì. Nếu nhánh được rẽ, hai lệnh đã nạp sau nó là sai; chúng bị <b>xả</b> (biến thành bong bóng trước khi ghi gì), và việc nạp bắt đầu lại tại đích.</p>
      <p>Vì vậy một nhánh được rẽ tốn ${M.BR_PENALTY} chu kỳ ở đây. Đưa quyết định rẽ nhánh lên sớm hơn (ở ID) giảm xuống còn 1, đổi lại thêm phần cứng ở ID. Đường ống sâu hơn quyết định muộn hơn và mất nhiều hơn: Pentium 4 của Intel có đường ống 20 giai đoạn, sau đó là 31.</p>
      <p>Khi lệnh rẽ nhánh chiếm khoảng một trong sáu hoặc bảy lệnh, các chu kỳ mất đi này cộng dồn lại, nên bộ xử lý cố đoán tốt hơn “không rẽ”.</p>`,
    cam: DCAM(ST.branch + 1.4, 1.2, 52), lit: 'd_branch', look: {}, scene: 'branch',
    fig: "Hai lệnh bị xả",
  },
  {
    kicker: '6.7', title: "Dự đoán rẽ nhánh", sub: "đoán từ lịch sử",
    body: `
      <p class="lede">Một <b>bộ dự đoán rẽ nhánh động</b> nhớ mỗi nhánh đã làm gì trước đó, trong một bảng nhỏ được đánh chỉ số theo địa chỉ của nhánh.</p>
      <p>Bộ dự đoán <b>1 bit</b> đoán theo điều nhánh làm lần trước. Lấy một vòng lặp chạy ${M.LOOP_N} lần: nhánh của nó được rẽ ${M.LOOP_N - 1} lần, rồi không rẽ một lần để thoát. Bộ dự đoán 1 bit sai ở lần thoát, rồi sai lại ở lần vòng lặp bắt đầu kế tiếp, vì lần cuối nó thấy “không rẽ”: sai ${M.MISS1} trên ${M.LOOP_N}, đúng ${M.ACC1 * 100}%.</p>
      <p>Bộ dự đoán <b>2 bit</b> là một bộ đếm bão hoà với bốn trạng thái. Rẽ thì đẩy nó lên, không rẽ thì xuống; nó dự đoán rẽ ở hai trạng thái trên. Cần hai lần đoán sai liên tiếp nó mới đổi ý, nên lần thoát duy nhất chỉ làm nó yếu đi: sai ${M.MISS2} trên ${M.LOOP_N}, đúng ${M.ACC2 * 100}%.</p>
      <p>Các bộ dự đoán hiện đại kết hợp lịch sử của nhiều nhánh và đúng hơn 95% số lần trên mã thông thường.</p>`,
    cam: { target: [ST.predict - 0.6, 0.2, 0], az: 0, el: 4, dist: 46 }, lit: 'counter', look: {}, scene: 'predict',
    fig: "Số lần sai: 1 bit so với 2 bit",
  },
  {
    kicker: '6.8', title: "CPI khi có làm trễ", sub: "mức tăng tốc thực",
    body: `
      <p class="lede">Mỗi lần làm trễ và xả đều thêm chu kỳ, nên CPI của một đường ống thực tế cao hơn 1 một chút. Lấy một chương trình giả định:</p>
      ${tbl(['', 'share', 'cost'], [["lệnh nạp theo sau bởi một lệnh dùng", `${M.MIX.loads * 100}% × ${M.MIX.loadUse * 100}%`, "1 chu kỳ"], ["nhánh bị đoán sai", `${M.MIX.branches * 100}% × ${M.MIX.mispredict * 100}%`, `${M.BR_PENALTY} cycles`]])}
      <p>CPI = 1 + ${M.MIX.loads} × ${M.MIX.loadUse} × 1 + ${M.MIX.branches} × ${M.MIX.mispredict} × ${M.BR_PENALTY} = 1 + ${M.CPI_LU} + ${M.CPI_BR} = <b>${M.CPI_P}</b>.</p>
      <p>Theo công thức hiệu năng (iron law), thời gian mỗi lệnh = CPI × T<sub>c</sub> = ${M.CPI_P} × ${M.TC_P} = ${M.PS_P} ps, so với ${M.TC_SC} ps của thiết kế một chu kỳ: nhanh hơn <b>${M.SPEED_REAL}×</b>. Các xung đột làm mất một phần của mức ${M.SPEED_IDEAL}× lý tưởng, nhưng đường ống vẫn thắng với khoảng cách lớn, và đó là lý do mọi bộ xử lý hiện đại đều dùng đường ống.</p>`,
    cam: { target: [ST.cpi - 1.0, 0.4, 0], az: 0, el: 4, dist: 46 }, lit: 'cpibar', look: {}, scene: 'cpi',
    fig: "Các chu kỳ đi đâu",
  },
  {
    kicker: '6.9', title: "Vượt ra ngoài đường ống đơn giản", sub: "siêu vô hướng và thực thi không theo thứ tự",
    body: `
      <p class="lede">Một đường ống hoàn thành nhiều nhất một lệnh mỗi chu kỳ. Để nhanh hơn, bộ xử lý bắt đầu nhiều lệnh cùng lúc.</p>
      <p>Một bộ xử lý <b>siêu vô hướng</b> có nhiều bản sao của đường dữ liệu. Bộ rộng hai trong hình nạp, giải mã và thực thi hai lệnh mỗi chu kỳ: ${M.WIDE_N} lệnh độc lập trong ${M.WIDE_CYCLES} chu kỳ, và ở trạng thái ổn định là ${M.WIDE_IPC} lệnh mỗi chu kỳ (IPC), tức CPI là 1/${M.WIDE_IPC}. Các lõi cao cấp ngày nay rộng từ bốn đến tám hoặc hơn.</p>
      <p>Độ rộng chỉ có ích khi có sẵn các lệnh độc lập. Một bộ xử lý <b>thực thi không theo thứ tự</b> nhìn trước qua một cửa sổ các lệnh sắp tới và bắt đầu bất kỳ lệnh nào đã sẵn đầu vào, thay vì chờ theo thứ tự chương trình. <b>Đổi tên thanh ghi</b> loại bỏ các phụ thuộc giả sinh ra do dùng lại tên thanh ghi, và một bộ đệm sắp xếp lại ghi nhận kết quả theo thứ tự chương trình, nên chương trình không nhận ra sự khác biệt.</p>
      <p>Cùng với dự đoán rẽ nhánh, điều này cho phép một lõi giữ hàng trăm lệnh đang chạy.</p>`,
    cam: DCAM(ST.wide + 1.5, 0.2, 56), lit: 'd_wide', look: {}, scene: 'wide',
    fig: "Hai lệnh mỗi chu kỳ",
  },
];

const at = (s, k) => M.T(s, k);
const cyc = (s, key, n) => M.cycleAt(at(s, key), key, n);
export const PLATES = {
  line: { text: "Đường ống năm giai đoạn: mỗi chu kỳ một lệnh đi vào.", facts: () => M.STAGES.map(s => [s, M.SNAME[s]]) },
  single: { text: "Một chu kỳ: mọi lệnh phải trả giá cho lệnh chậm nhất.", facts: () => [['cycle', `${M.TC_SC} ps`], ['CPI', 1]] },
  stagebars: { text: "Mỗi giai đoạn được một chu kỳ xung nhịp; giai đoạn nhanh phải chờ.", facts: () => [...M.STAGES.map(s => [s, `${M.SD[s]} ps`]), ['register', `${M.REG} ps`], ["Tc", `${M.TC_P} ps`]] },
  d_diagram: { text: "Năm lệnh trong đường ống năm giai đoạn.", facts: s => [['cycle', cyc(s, 'diagram', M.DIAG_CYCLES)], ['total', `${M.DIAG_CYCLES} cycles`]] },
  d_hazard: { text: "Không chuyển tiếp, sub chờ ở ID cho đến khi add ghi x5.", facts: () => [['stalls', M.HAZ_STALLS], ["x5 được ghi", "chu kỳ 5"]] },
  d_forward: { text: "Chuyển tiếp: kết quả đi từ thanh ghi đường ống thẳng tới ALU.", facts: () => [['stalls', 0], ["tới sub", "từ EX"], ["tới or", "từ MEM"]] },
  d_loaduse: { text: "Giá trị của lệnh nạp chỉ sẵn sau MEM: một bong bóng.", facts: () => [['stalls', 1]] },
  d_branch: { text: "Một nhánh được rẽ xả các lệnh đã nạp sau nó.", facts: () => [["được quyết định ở", 'EX'], ['penalty', `${M.BR_PENALTY} cycles`]] },
  trace: { text: "Kết quả của nhánh vòng lặp và các lần sai của mỗi bộ dự đoán (màu đỏ).", facts: () => [['1-bit', `đúng ${M.ACC1 * 100}%`], ['2-bit', `đúng ${M.ACC2 * 100}%`]] },
  counter: { text: "Bộ đếm bão hoà 2 bit.", facts: s => { const k = M.predictAt(at(s, 'predict')).k, x = M.P2[k]; return [['branch', k + 1], ['state', M.STATE2[x.st]], ['predicts', x.p ? 'taken' : "không rẽ"], ['actual', x.y ? 'taken' : "không rẽ"]]; } },
  cpibar: { text: "CPI: mỗi lệnh một chu kỳ, cộng các lần làm trễ và xả.", facts: () => [['load-use', M.CPI_LU], ['branches', M.CPI_BR], ['CPI', M.CPI_P]] },
  timebar: { text: "Thời gian mỗi lệnh, theo công thức hiệu năng.", facts: () => [['single-cycle', `${M.TC_SC} ps`], ['pipelined', `${M.PS_P} ps`], ['speedup', `${M.SPEED_REAL}×`]] },
  d_wide: { text: "Siêu vô hướng rộng hai: hai lệnh mỗi giai đoạn.", facts: s => [['cycle', cyc(s, 'wide', M.WIDE_CYCLES)], ['IPC', M.WIDE_IPC]] },
};
