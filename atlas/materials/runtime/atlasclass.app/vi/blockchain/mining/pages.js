// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every count, chance and amount comes from model.js (the toy blocks are mined there for real).
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const n0 = v => v.toLocaleString('en-US');
const pc = (v, d = 1) => `${(100 * v).toFixed(d)}%`;
const at = (s, k) => M.T(s, k);
const W = M.WINDOWS;

export const PAGES = [
  {
    kicker: "Chương 4", title: "Bằng chứng công việc", sub: "sự đồng thuận được mua bằng tính toán",
    body: `
      <p class="lede">Ai được thêm khối kế tiếp? Nếu là “bất kỳ ai xin”, kẻ tấn công có thể tạo một triệu nút giả và thắng phiếu của mọi người (một <b>tấn công Sybil</b>). Bitcoin thay vào đó đòi một thứ không thể làm giả: <b>tính toán</b>.</p>
      <p>Để tạo một khối, một <b>thợ đào</b> phải tìm một tiêu đề có giá trị băm nhỏ hơn một <b>mục tiêu</b>. Vì các giá trị băm trông ngẫu nhiên (và SHA-256 thân thiện với câu đố, 1.6), cách duy nhất là thử: đổi <b>nonce</b>, băm, so sánh, lặp lại.</p>
      <p>Trong hình mỗi lượt thử rơi vào đâu đó trên dải mọi giá trị băm có thể có. Mục tiêu chỉ nhận các giá trị băm bắt đầu bằng ${M.ZEROS} chữ số hex không, xác suất 1 trên 16<sup>${M.ZEROS}</sup> = ${n0(M.EXPECT)} mỗi lượt thử. Khối đồ chơi này được tìm thấy ở lượt thử ${n0(M.MINED[0].tries)}:</p>
      ${pre([`${M.MINED[0].data}${M.MINED[0].nonce}`, `→ ${M.MINED[0].hash}`], { r: [1] })}
      <p>Tìm nonce tốn ${n0(M.MINED[0].tries)} lần băm; kiểm tra nó tốn một lần. Sự bất đối xứng đó là mấu chốt: một khối thì tốn kém để tạo và rẻ để xác minh. Chương này nói về độ khó (4.1), thời gian (4.2), điều chỉnh độ khó (4.3), phân nhánh (4.4), tấn công (4.5) và phần thưởng trả cho tất cả (4.6).</p>`,
    cam: { target: [ST.pow - 4, 1.6, 0], az: -4, el: 22, dist: 90 }, lit: 'target', look: {}, scene: 'pow',
    fig: "Các lượt thử rơi lên dải mọi giá trị băm",
  },
  {
    kicker: '4.1', title: "Mục tiêu và độ khó", sub: "một khối cần bao nhiêu lượt thử",
    body: `
      <p class="lede">Nếu một giá trị băm là số ngẫu nhiên từ 0 đến 2<sup>256</sup> − 1, xác suất một lượt thử rơi xuống dưới mục tiêu <i>T</i> là khoảng <i>T</i>/2<sup>256</sup>. Vậy một khối trung bình cần</p>
      <div class="eq">${tex(String.raw`\text{expected tries} = \frac{2^{256}}{T}`)}</div>
      <p>Mỗi chữ số hex không yêu cầu thêm chia <i>T</i> cho 16 và nhân công việc lên 16. Hình đã đào ${M.NBLK} khối đồ chơi với ${M.ZEROS} số không: số lượt thử là ${M.MINED.map(m => n0(m.tries)).join(', ')}, trung bình ${n0(Math.round(M.MEAN_TRIES))} so với kỳ vọng ${n0(M.EXPECT)}. Mỗi lượt thử là một lần tung đồng xu mới, nên có khối nhanh và có khối mất gấp nhiều lần mức trung bình.</p>
      <p>Bitcoin ghi mục tiêu trong trường <b>bits</b> 4 byte của tiêu đề. <b>Độ khó</b> <i>D</i> so nó với mục tiêu dễ nhất được phép (độ khó 1, bits 0x1d00ffff), cần khoảng 2<sup>32</sup> ≈ ${n0(Math.round(M.D1_TRIES / 1e6) * 1e6)} lượt thử. Ở độ khó <i>D</i>, một khối cần khoảng <i>D</i> × 2<sup>32</sup> lần băm.</p>
      <p>Ngày nay việc đào được làm bằng các chip chuyên dụng (ASIC) chỉ tính SHA-256 kép, tổ chức thành các <b>pool</b> chia phần thưởng theo công việc mà mỗi thành viên chứng minh.</p>`,
    cam: { target: [ST.tries, 3.8, -1], az: -2, el: 6, dist: 52 }, lit: 'triebars', look: {}, scene: 'tries',
    fig: "Sáu khối đồ chơi, đã đào: số lượt thử mỗi khối",
  },
  {
    kicker: '4.2', title: "Thời gian giữa các khối là ngẫu nhiên", sub: "một thời gian chờ theo phân phối mũ",
    body: `
      <p class="lede">Hàng triệu lượt thử độc lập mỗi giây, mỗi lượt có xác suất rất nhỏ, tạo nên một <b>quá trình Poisson</b>: các khối đến ngẫu nhiên với một tốc độ trung bình. Thời gian chờ khối kế tiếp có <b>phân phối mũ</b>.</p>
      <div class="eq">${tex(String.raw`P(\text{wait} > t) = e^{-t/${M.MEAN}}`)}</div>
      <p>Với trung bình ${M.MEAN} phút, xác suất phải chờ hơn 30 phút là e<sup>−3</sup> ≈ ${pc(M.P30)}, nên nó xảy ra vài lần mỗi ngày. Một khối đến trong vòng một phút sau khối trước có xác suất 1 − e<sup>−0.1</sup> ≈ ${pc(M.P1)}. Một nửa số lần chờ ngắn hơn ${M.MEDIAN.toFixed(1)} phút (${M.MEAN} ln 2), tức trung vị.</p>
      <p>Quá trình này không có trí nhớ: nếu 20 phút chưa có khối nào, thời gian chờ kỳ vọng kể từ bây giờ vẫn là ${M.MEAN} phút. Thợ đào không “gần” tới một khối; mỗi lượt thử bắt đầu lại từ đầu.</p>
      <p>Tính ngẫu nhiên đó làm cho cuộc xổ số công bằng: một thợ đào có 5% sức băm tìm được khoảng 5% số khối, mà không ai cần điều phối đến lượt ai.</p>`,
    cam: { target: [ST.expo, 3.4, -1], az: -2, el: 6, dist: 50 }, lit: 'tail', look: {}, scene: 'expo',
    fig: "Số phút đến khối kế tiếp",
  },
  {
    kicker: '4.3', title: "Điều chỉnh độ khó", sub: "giữ các khối cách nhau mười phút",
    body: `
      <p class="lede">Nhiều thợ đào hơn nghĩa là nhiều lần băm mỗi giây hơn, nên các khối đến nhanh hơn. Cứ mỗi ${n0(M.WINDOW)} khối, mỗi nút tính lại mục tiêu để ${n0(M.WINDOW)} khối kế tiếp mất hai tuần (${n0(M.WINDOW)} × ${M.MEAN} phút = ${n0(M.WINDOW_MIN)} phút).</p>
      <div class="eq">${tex(String.raw`D_\text{new} = D_\text{old} \times \frac{${M.WINDOW_MIN.toLocaleString('en-US').replace(',', '{,}')}\ \text{min}}{\text{actual minutes}}`)}</div>
      <p>Số phút thực tế là số phút ${n0(M.WINDOW)} khối vừa rồi đã mất. Thay đổi bị chặn ở hệ số ${M.CLAMP} theo cả hai chiều. Trong hình, sức băm tăng một phần tư ở cửa sổ 3: các khối đến cứ ${W[2].interval.toFixed(0)} phút. Lần điều chỉnh nâng độ khó lên ${W[3].d.toFixed(2)} và khoảng cách trở lại ${W[3].interval.toFixed(0)}. Khi sức băm giảm xuống ${M.POWER[5]} so với lúc đầu ở cửa sổ 6, các khối chậm lại ${W[5].interval.toFixed(1)} phút cho đến lần điều chỉnh kế tiếp.</p>
      ${tbl(['window', "sức băm", 'difficulty', "phút mỗi khối"], W.map((w, i) => [i + 1, `×${w.h}`, w.d.toFixed(2), w.interval.toFixed(1)]))}
      <p>Mọi nút tính cùng một mục tiêu mới từ các dấu thời gian trong chuỗi, nên không ai phải thông báo nó.</p>`,
    cam: { target: [ST.retarget, 3.4, -1], az: -2, el: 6, dist: 52 }, lit: 'interval', look: {}, scene: 'retarget',
    fig: "Độ khó bắt kịp sức băm",
  },
  {
    kicker: '4.4', title: "Phân nhánh và chuỗi nặng nhất", sub: "hai khối cùng lúc",
    body: `
      <p class="lede">Đôi khi hai thợ đào tìm được một khối ở cùng độ cao trong vòng vài giây. Mỗi khối lan qua một phần mạng, và các nút bất đồng về khối mới nhất: một <b>nhánh</b> (fork).</p>
      <p>Quy tắc giải quyết: đi theo chuỗi có <b>công việc tích lũy nhiều nhất</b> (nói thông thường là chuỗi dài nhất). Thợ đào tiếp tục đào trên khối họ thấy trước. Khi khối kế tiếp được tìm thấy trên A, nhánh của A có nhiều công việc hơn, và mọi nút chuyển sang nó.</p>
      <p>Khối B trở thành <b>khối cũ</b> (stale, thường gọi là khối mồ côi). Thợ đào của nó mất phần thưởng, và các giao dịch của nó quay lại mempool; hầu hết cũng nằm trong A và đã được xác nhận.</p>
      <p>Vì vậy khối mới nhất chưa phải là cuối cùng. Mỗi khối xây lên trên làm việc chuyển nhánh ít xảy ra hơn; độ sâu của một khối là số <b>xác nhận</b> của nó.</p>
      <p>Một thay đổi quy tắc mà các nút cũ vẫn chấp nhận là một <b>soft fork</b> (SegWit, 2017); một thay đổi mà họ bác bỏ là một <b>hard fork</b>, có thể chia đôi một chuỗi.</p>`,
    cam: { target: [ST.fork + 3, 0.6, 0], az: -4, el: 44, dist: 76 }, lit: 'blockB', look: {}, scene: 'fork',
    fig: "Một nhánh được khối kế tiếp giải quyết",
  },
  {
    kicker: '4.5', title: "Xác nhận và tấn công 51%", sub: "sâu bao nhiêu thì an toàn?",
    body: `
      <p class="lede">Để đảo ngược một khoản thanh toán, kẻ tấn công phải bí mật dựng một chuỗi dài hơn không chứa nó, bắt đầu từ trước nó, và vượt chuỗi trung thực. Với tỉ lệ sức băm <i>q</i> chống lại phần trung thực <i>p</i> = 1 − <i>q</i>, cuộc đua là một bước đi ngẫu nhiên.</p>
      <p>Nếu <i>q</i> &lt; <i>p</i>, xác suất từng bắt kịp từ <i>z</i> khối phía sau là (<i>q</i>/<i>p</i>)<sup><i>z</i></sup>; sách trắng Bitcoin cộng thêm tiến độ của kẻ tấn công trong lúc người bán chờ và được bảng này cho <i>q</i> = 0.1:</p>
      ${tbl(['z', 'P(attacker catches up)'], M.QTABLE.map(([z, p]) => [z, p.toFixed(7)]))}
      <p>Xác suất giảm theo hàm mũ với mỗi xác nhận. Để xuống dưới 0.1%, người bán cần <i>z</i> = ${M.Z01[0][1]} trước 10% sức băm và <i>z</i> = ${M.Z01[1][1]} trước 30%. Quy tắc ngón tay cái thông dụng là 6 xác nhận, khoảng một giờ.</p>
      <p>Nếu <i>q</i> ≥ ½, kẻ tấn công cuối cùng luôn bắt kịp: một <b>tấn công 51%</b>. Ngay cả khi đó, nó chỉ có thể đảo ngược hoặc kiểm duyệt các giao dịch gần đây của chính nó và của người khác; nó không thể làm giả chữ ký để chi coin của người khác.</p>`,
    cam: { target: [ST.race, 3.8, -1], az: -2, el: 6, dist: 50 }, lit: 'odds', look: {}, scene: 'race',
    fig: "Xác suất của kẻ tấn công theo độ sâu",
  },
  {
    kicker: '4.6', title: "Phần thưởng và tổng cung", sub: "vì sao có người đào",
    body: `
      <p class="lede">Giao dịch đầu tiên trong mỗi khối, <b>coinbase</b>, không có đầu vào: nó trả cho thợ đào <b>phần thưởng khối</b> (coin mới) cộng toàn bộ phí của khối.</p>
      <p>Phần thưởng bắt đầu ở 50 coin và giảm một nửa sau mỗi ${n0(M.HALVING)} khối, khoảng mỗi ${M.YEARS_PER_ERA.toFixed(0)} năm: xuống ${M.HALVINGS.map(([y, s]) => `${s} in ${y}`).join(', ')}. Cộng mọi kỷ nguyên theo satoshi nguyên (mỗi lần giảm đều làm tròn xuống) cho tổng số sẽ từng tồn tại:</p>
      ${pre([`${M.supplyStr} coins`], { b: [0] })}
      <p>chỉ dưới 21 triệu. Phần thưởng về không sau ${M.ERAS.length - 1} lần giảm một nửa, vào khoảng năm 2140; sau đó, thợ đào chỉ được trả bằng phí.</p>
      <p>Phần thưởng làm cho việc đào trung thực là chiến lược tốt nhất: một thợ đào nắm phần lớn sức băm kiếm được nhiều hơn khi nối dài chuỗi so với khi tấn công nó, vì một cuộc tấn công sẽ làm giảm giá trị phần thưởng của chính nó. Coin mới chỉ chi được sau 100 khối nữa, nên phần thưởng từ một khối rốt cuộc thành khối cũ sẽ không bao giờ được chi.</p>`,
    cam: { target: [ST.supply - 0.5, 3.6, -1], az: -2, el: 6, dist: 70 }, lit: 'subsidy', look: {}, scene: 'supply',
    fig: "Phần thưởng giảm một nửa, tổng cung dần phẳng lại",
  },
];

export const PLATES = {
  miner: { text: "Một thợ đào: dựng một tiêu đề, rồi băm nó với hết nonce này đến nonce khác.", facts: s => [['nonce', M.TRIES[M.powAt(at(s, 'pow')).k].nonce]] },
  hashes: { text: "Mọi giá trị băm có thể có, từ nhỏ nhất đến lớn nhất. Mỗi lượt thử rơi ngẫu nhiên vào đâu đó.", facts: s => [["lần thử này", `${M.TRIES[M.powAt(at(s, 'pow')).k].hash.slice(0, 12)}…`]] },
  target: { text: `Mục tiêu: chỉ các giá trị băm dưới nó mới tính. Ở đây, 1 trên ${n0(M.EXPECT)} lượt thử.`, facts: () => [["số không cần có", M.ZEROS], ["xác suất mỗi lượt thử", `1 trên ${n0(M.EXPECT)}`]] },
  triebars: { text: "Mỗi khối đồ chơi mất bao nhiêu nonce. Mỗi lượt thử độc lập, nên các số đếm chênh lệch rất nhiều.", facts: () => M.MINED.map((m, i) => [`block ${i + 1}`, n0(m.tries)]) },
  expect: { text: "Số lượt thử kỳ vọng: 16 cho mỗi chữ số hex không yêu cầu.", facts: () => [['expected', n0(M.EXPECT)], ["trung bình ở đây", n0(Math.round(M.MEAN_TRIES))]] },
  density: { text: `Mật độ mũ của thời gian chờ khối kế tiếp, trung bình ${M.MEAN} phút.`, facts: () => [['median', `${M.MEDIAN.toFixed(1)} min`]] },
  tail: { text: "Vùng tô bóng: xác suất phải chờ lâu hơn t.", facts: s => { const x = M.expoAt(at(s, 'expo')).x; return [['t', `${x.toFixed(0)} min`], ['chance', pc(M.pLonger(x))]]; } },
  interval: { text: "Số phút mỗi khối trong mỗi cửa sổ 2016 khối.", facts: () => W.map((w, i) => [`window ${i + 1}`, `${w.interval.toFixed(1)} min`]) },
  power: { text: "Tổng sức băm, tương đối so với cửa sổ đầu tiên.", facts: () => M.POWER.map((h, i) => [`window ${i + 1}`, `×${h}`]) },
  mainchain: { text: "Chuỗi được đồng thuận đến chỗ phân nhánh.", facts: () => [['height', M.FORK_H]] },
  blockA: { text: "Khối A: nhánh nhận được khối kế tiếp, và vì vậy thắng.", facts: () => [['status', "trong chuỗi"]] },
  blockB: { text: "Khối B: hợp lệ, nhưng nằm trên nhánh có ít công việc hơn. Các giao dịch của nó quay lại mempool.", facts: () => [['status', 'stale']] },
  next: { text: "Khối kế tiếp, xây trên A: nhánh của A giờ có nhiều công việc tích lũy hơn.", facts: () => [['height', M.FORK_H + 2]] },
  odds: { text: "Công thức của Nakamoto: xác suất kẻ tấn công có tỉ lệ q từng vượt lên từ z khối phía sau.", facts: s => { const z = Math.round(M.raceAt(at(s, 'race')).z); return M.QS.map(q => [`q = ${q}, z = ${z}`, M.catchUp(q, z).toFixed(6)]); } },
  zdot: { text: "Độ sâu người bán chọn: bao nhiêu khối nằm trên khoản thanh toán.", facts: s => [['z', Math.round(M.raceAt(at(s, 'race')).z)]] },
  subsidy: { text: "Coin mới mỗi khối: 50, giảm một nửa sau mỗi 210,000 khối.", facts: () => M.ERAS.slice(0, 6).map((e, i) => [`era ${i + 1}`, e.sub / M.SAT]) },
  total: { text: "Tất cả coin từng được phát hành, cộng theo satoshi nguyên.", facts: () => [['limit', M.supplyStr]] },
};
