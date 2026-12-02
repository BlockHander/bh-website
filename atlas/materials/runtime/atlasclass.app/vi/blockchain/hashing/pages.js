// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every digest and count comes from model.js (SHA-256 computed in ../crypto.js).
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const n0 = v => v.toLocaleString('en-US');
const at = (s, k) => M.T(s, k);
const FC = M.FIRST_COLLISION;

export const PAGES = [
  {
    kicker: "Chương 1", title: "Hàm băm", sub: "dấu vân tay cho mọi mẩu dữ liệu",
    body: `
      <p class="lede">Một <b>hàm băm mật mã</b> nhận đầu vào có độ dài bất kỳ và trả về một đầu ra ngắn, độ dài cố định, gọi là <b>giá trị băm</b> của nó. Mọi blockchain đều được xây trên một hàm như vậy.</p>
      <p>Bitcoin dùng <b>SHA-256</b>, do Viện Tiêu chuẩn và Công nghệ Quốc gia Hoa Kỳ (NIST) công bố năm 2001 và chuẩn hóa trong FIPS 180-2 năm 2002. Giá trị băm của nó luôn dài ${M.DIGEST_BITS} bit, viết thành ${M.HEX_DIGITS} chữ số thập lục phân (mỗi chữ số là 4 bit).</p>
      ${pre(M.INPUTS.slice(0, 2).map((x, i) => `SHA-256("${x}") = ${M.DIGESTS[i]}`), { r: [0, 1] })}
      <p>Hai đầu vào chỉ khác nhau một chữ cái viết hoa, vậy mà các giá trị băm chẳng có gì chung nhìn thấy được. Một từ năm byte và một ghi chú thanh toán ${M.bytesOf(M.INPUTS[2])} byte đều cho ra ${M.DIGEST_BITS} bit.</p>
      <p>Chương này nói về điều làm nên một hàm băm hữu ích: những gì nó phải làm cho khó (1.1), khó đến mức nào (1.2), SHA-256 hoạt động bên trong ra sao (1.3), và ba cấu trúc mà mọi blockchain xây từ nó: <b>con trỏ băm</b> (1.4), <b>cây Merkle</b> (1.5) và <b>cam kết</b> (1.6).</p>`,
    cam: { target: [ST.hash, 2.0, 0], az: -4, el: 16, dist: 78 }, lit: 'sha', look: {}, scene: 'hash',
    fig: "Một thông điệp vào SHA-256, một giá trị băm đi ra",
  },
  {
    kicker: '1.1', title: "Điều một hàm băm phải đảm bảo", sub: "xác định, nhanh, và khó chạy ngược",
    body: `
      <p class="lede">Một hàm băm là <b>xác định</b> (cùng đầu vào luôn cho cùng giá trị băm) và tính <b>nhanh</b>. Một hàm băm mật mã thêm ba điều bắt buộc phải khó.</p>
      ${tbl(['property', "khó tìm…"], [
        ["<b>kháng tiền ảnh</b>", "một đầu vào bất kỳ có giá trị băm <i>h</i> cho trước"],
        ["<b>kháng tiền ảnh thứ hai</b>", "một đầu vào khác có cùng giá trị băm với một đầu vào cho trước"],
        ["<b>kháng va chạm</b>", "hai đầu vào khác nhau bất kỳ có cùng giá trị băm"]])}
      <p>Va chạm chắc chắn tồn tại: có vô hạn đầu vào mà chỉ có 2<sup>${M.DIGEST_BITS}</sup> giá trị băm. Điều được đảm bảo là không ai có thể <i>tìm ra</i> một cặp.</p>
      <p>Một hàm băm tốt còn cho <b>hiệu ứng tuyết lở</b>: đổi một bit của đầu vào thì mỗi bit đầu ra bị đảo với xác suất một nửa. Trong hình, “${esc(M.AV[0])}” và “${esc(M.AV[1])}” khác nhau một ký tự, và <b>${M.AV_FLIP} trên ${M.DIGEST_BITS} bit</b> của giá trị băm khác nhau, gần với ${M.DIGEST_BITS / 2} mà bạn mong đợi.</p>
      <p>Vì thế giá trị băm dùng được như một dấu vân tay: nó không tiết lộ phần nào của đầu vào đã đổi, chỉ cho biết có điều gì đó đã đổi.</p>`,
    cam: { target: [ST.aval, 1.6, -1.6], az: -6, el: 38, dist: 42 }, lit: 'bits', look: {}, scene: 'aval',
    fig: "Đổi một ký tự, đảo một nửa số bit",
  },
  {
    kicker: '1.2', title: "Khó là khó đến mức nào?", sub: "vét cạn và cận ngày sinh",
    body: `
      <p class="lede">Với một hàm băm <i>n</i> bit lý tưởng, cách tấn công tốt nhất là thử đầu vào ngẫu nhiên.</p>
      <p>Để trúng một giá trị băm cho trước (một tiền ảnh) cần khoảng 2<sup><i>n</i></sup> lần thử: 2<sup>256</sup> ≈ 1.16 × 10<sup>77</sup> với SHA-256. Để tìm <i>hai</i> đầu vào bất kỳ va chạm nhau chỉ cần khoảng 2<sup><i>n</i>/2</sup>, vì mỗi giá trị băm mới có thể trùng với bất kỳ giá trị nào trước đó. Đó là <b>cận ngày sinh</b>:</p>
      <div class="eq">${tex(String.raw`P(\text{collision among } k) \approx 1 - e^{-k(k-1)/2N}`)}</div>
      <p>Với <i>N</i> = 365 ngày sinh, ${M.HALF_DAYS} người cho xác suất hơn một nửa là hai người trùng ngày sinh. Hình dùng một hàm băm đồ chơi, ${M.TOY_BITS} bit đầu của SHA-256 (<i>N</i> = ${n0(M.TOY_N)}). Xác suất vượt một nửa tại <i>k</i> = ${M.HALF_TOY}, khoảng 1.18√<i>N</i>. Băm “tx 0”, “tx 1”, … tìm được va chạm thật đầu tiên ở lần thử ${FC.tries}: “tx ${FC.a}” và “tx ${FC.b}” đều bắt đầu bằng <code>${FC.h}</code>.</p>
      <p>Với SHA-256, √<i>N</i> = 2<sup>128</sup> ≈ 3.4 × 10<sup>38</sup> lần thử, vượt xa mọi máy tính. Các hàm băm yếu hơn đã bị phá: va chạm SHA-1 đầu tiên được công bố năm 2017, và SHA-1 không còn được tin dùng cho chữ ký.</p>`,
    cam: { target: [ST.bday, 3.9, -1], az: -2, el: 6, dist: 58 }, lit: 'bcurve', look: {}, scene: 'bday',
    fig: "Xác suất va chạm khi các đầu ra tích lại",
  },
  {
    kicker: '1.3', title: "Bên trong SHA-256", sub: "đệm, khối và giá trị chuỗi",
    body: `
      <p class="lede">SHA-256 đọc đầu vào theo từng <b>khối ${M.BLOCK_BITS} bit</b>. Trước hết thông điệp được <b>đệm</b>: một bit 1, rồi các số không, rồi độ dài thông điệp dưới dạng số 64 bit, để tổng độ dài là một số nguyên các khối.</p>
      <p>Thông điệp trong hình dài ${M.LONG_BYTES} byte. Với phần đệm (${M.PAD_BYTES} byte), nó lấp đầy ${M.LONG_BLOCKS} khối 64 byte.</p>
      <p>Một <b>giá trị chuỗi</b> gồm tám từ 32 bit bắt đầu từ các hằng số cố định <i>H</i><sub>0</sub>. <b>Hàm nén</b> trộn một khối vào nó qua ${M.ROUNDS} vòng cộng, quay bit và logic theo bit, rồi chuyển kết quả đi tiếp. Giá trị chuỗi cuối cùng là giá trị băm.</p>
      ${pre(M.LONG_CHAIN.map((h, i) => `${i === 0 ? 'H0     ' : i === M.LONG_BLOCKS ? 'digest ' : `H${i}     `} ${h}`), { r: [M.LONG_BLOCKS], b: [0] })}
      <p>Thiết kế này (Merkle–Damgård) nghĩa là băm một tệp khổng lồ chỉ cần bộ nhớ cho một khối và một giá trị chuỗi tại mỗi thời điểm. Bitcoin băm hai lần, SHA-256 của SHA-256, cho tiêu đề khối và mã giao dịch.</p>`,
    cam: { target: [ST.rounds, 2.4, 0], az: -4, el: 14, dist: 64 }, lit: 'chainval', look: {}, scene: 'rounds',
    fig: "Các khối được gấp vào một giá trị chuỗi",
  },
  {
    kicker: '1.4', title: "Con trỏ băm", sub: "một chuỗi làm lộ mọi chỉnh sửa",
    body: `
      <p class="lede">Một <b>con trỏ băm</b> là một tham chiếu đến dữ liệu cùng với giá trị băm của dữ liệu đó. Đi theo nó, bạn kiểm tra được dữ liệu chưa đổi kể từ lúc con trỏ được tạo.</p>
      <p>Nối các bản ghi bằng con trỏ băm và bạn có một <b>chuỗi băm</b>: mỗi bản ghi lưu giá trị băm của bản ghi trước nó, và giá trị băm của chính nó cũng bao gồm giá trị đã lưu ấy. Hình nối ${M.RECORDS.length} bản ghi thành chuỗi.</p>
      ${pre(M.RECORDS.map((r, i) => `${String(i + 1)}  prev ${(i ? M.CHAIN[i - 1] : '0'.repeat(64)).slice(0, 8)}  ${r.padEnd(18)} hash ${M.CHAIN[i].slice(0, 8)}`))}
      <p>Giờ có người sửa bản ghi ${M.TAMPER.k + 1} thành “${esc(M.TAMPER.to)}”. Giá trị băm của nó đổi, nên con trỏ lưu trong bản ghi ${M.brokenLink + 1} không còn khớp. Để che giấu việc sửa, kẻ giả mạo phải viết lại mọi bản ghi sau đó, cho đến bản ghi mới nhất.</p>
      <p>Vì vậy ai chỉ nhớ <b>giá trị băm mới nhất</b> cũng phát hiện được thay đổi ở bất kỳ đâu trong lịch sử. Stuart Haber và W. Scott Stornetta đã dùng cách này để đóng dấu thời gian cho tài liệu năm 1991; blockchain là một chuỗi băm của các khối.</p>`,
    cam: { target: [ST.chain, 0.6, 0], az: -4, el: 44, dist: 96 }, lit: 'pointers', look: {}, scene: 'chain',
    fig: "Một lần sửa làm đứt con trỏ kế tiếp",
  },
  {
    kicker: '1.5', title: "Cây Merkle", sub: "một giá trị băm cho nhiều giao dịch, và các bằng chứng ngắn",
    body: `
      <p class="lede">Một <b>cây Merkle</b> (Ralph Merkle, 1979) băm nhiều mục thành một. Băm từng mục để có các lá, rồi băm các lá theo từng cặp, rồi băm các giá trị đó theo từng cặp, cho đến một <b>gốc Merkle</b> duy nhất.</p>
      <p>Cây trong hình chứa ${M.TXS.length} giao dịch trong ${M.DEPTH} tầng; gốc của nó bắt đầu bằng <code>${M.ROOT.slice(0, 12)}</code>. Đổi bất kỳ giao dịch nào thì gốc đổi theo. (Khi một tầng có số giá trị băm lẻ, Bitcoin ghép giá trị cuối với chính nó.)</p>
      <p>Để chứng minh “${esc(M.TXS[M.PROVE])}” nằm trong cây, bạn chỉ gửi <b>giá trị băm anh em ở mỗi tầng</b>: ${M.PROOF.length} giá trị băm. Bên kiểm tra băm giao dịch, lần lượt kết hợp với từng giá trị anh em, rồi so kết quả với gốc mà nó đã tin cậy. Ở đây chúng khớp.</p>
      ${tbl(['transactions', "giá trị băm trong một bằng chứng"], M.SCALE.map(([n, k]) => [n0(n), k]))}
      <p>Một bằng chứng tăng theo log<sub>2</sub> của số mục. Ví light wallet chỉ giữ các tiêu đề khối (mỗi tiêu đề có gốc Merkle) và xin các bằng chứng ngắn này: <b>xác minh thanh toán đơn giản hóa</b>, trong sách trắng Bitcoin.</p>`,
    cam: { target: [ST.merkle, 4.2, 0], az: -2, el: 10, dist: 70 }, lit: 'proof', look: {}, scene: 'merkle',
    fig: "Một cây Merkle và bằng chứng ba giá trị băm",
  },
  {
    kicker: '1.6', title: "Cam kết", sub: "niêm phong một giá trị bây giờ, mở ra sau",
    body: `
      <p class="lede">Một <b>cam kết</b> cho phép bạn cố định một giá trị ngay bây giờ mà không để lộ nó, và chứng minh sau này nó là gì. Công bố <i>c</i> = H(salt ‖ value); sau đó tiết lộ salt và giá trị, và ai cũng có thể băm lại rồi so sánh.</p>
      <p>Nó phải <b>che giấu</b> (<i>c</i> không tiết lộ gì về giá trị) và <b>ràng buộc</b> (bạn không thể mở nó thành một giá trị khác). Tính ràng buộc đến từ khả năng kháng va chạm. Tính che giấu cần <b>salt ngẫu nhiên</b>: nếu không, ai cũng có thể băm “heads” và “tails” rồi xem cái nào khớp.</p>
      ${pre([`H("heads")       = ${M.short(M.C_NOSALT[0], 16)}`, `H("tails")       = ${M.short(M.C_NOSALT[1], 16)}`, `H(salt+"heads")  = ${M.short(M.C_HASH, 16)}   đã công bố`, `H(salt+"tails")  = ${M.short(M.C_OTHER, 16)}`], { b: [2] })}
      <p>Trong hình, bên cam kết niêm phong “${M.COMMIT.guess}” với salt <code>${M.COMMIT.salt}</code>, công bố giá trị băm, rồi sau đó tiết lộ cả hai; việc băm lại của bên xác minh khớp.</p>
      <p>Một tính chất liên quan, <b>thân thiện với câu đố</b>, nói rằng không có đường tắt nào để tìm đầu vào có giá trị băm rơi vào một khoảng mục tiêu ngoài việc thử nhiều lần: đúng là điều bằng chứng công việc dựa vào (Chương 4).</p>`,
    cam: { target: [ST.commit, 2.2, 0], az: -4, el: 14, dist: 80 }, lit: 'commitment', look: {}, scene: 'commit',
    fig: "Một cam kết có salt, được công bố rồi mở ra",
  },
];

export const PLATES = {
  input: { text: "Bất kỳ dữ liệu nào: văn bản, một tệp, một giao dịch. Hàm băm đọc nó dưới dạng byte.", facts: s => [['now', `${M.bytesOf(M.INPUTS[M.hashAt(at(s, 'hash')).k])} bytes`]] },
  sha: { text: "SHA-256: xác định, nhanh, và được xây để đầu ra trông như ngẫu nhiên.", facts: () => [["kích thước khối", `${M.BLOCK_BITS} bits`], ['rounds', M.ROUNDS], ['output', `${M.DIGEST_BITS} bits`]] },
  digest: { text: "Giá trị băm, dấu vân tay của đầu vào. Bất kỳ thay đổi nào ở đầu vào đều làm nó đổi hoàn toàn.", facts: s => [["giá trị băm bắt đầu bằng", M.DIGESTS[M.hashAt(at(s, 'hash')).k].slice(0, 16)]] },
  bits: { text: "256 bit của hai giá trị băm, so từng bit một. Bit đỏ là bit khác nhau.", facts: s => { const r = M.avAt(at(s, 'aval')).rows; return [['compared', `${r * M.AV_GRID} bits`], ['differ', M.flippedIn(r)], ["cả 256", `${M.AV_FLIP} differ`]]; } },
  pair: { text: "Hai thông điệp khác nhau đúng một ký tự.", facts: () => [['first', esc(M.AV[0])], ['second', esc(M.AV[1])]] },
  bcurve: { text: `Xác suất trong n đầu ra của một hàm băm ${M.TOY_BITS} bit có ít nhất hai đầu ra bằng nhau.`, facts: s => { const n = M.bdayAt(at(s, 'bday')).n; return [['n', n], ['chance', `${(100 * M.pApprox(n)).toFixed(1)}%`]]; } },
  half: { text: "Nơi xác suất vượt một nửa: khoảng 1.18 lần căn bậc hai của số đầu ra có thể có.", facts: () => [['N', n0(M.TOY_N)], ["n cho ½", M.HALF_TOY]] },
  first: { text: "Một va chạm thật, tìm được bằng cách băm “tx 0”, “tx 1”, … và giữ 16 bit đầu.", facts: () => [['inputs', `tx ${FC.a}, tx ${FC.b}`], ["16 bit chung", FC.h], ['tries', FC.tries]] },
  blocks: { text: "Thông điệp sau khi đệm: một bit 1, các số không, và độ dài dưới dạng số 64 bit.", facts: () => [['message', `${M.LONG_BYTES} bytes`], ['padding', `${M.PAD_BYTES} bytes`], ['blocks', M.LONG_BLOCKS]] },
  compress: { text: `Hàm nén: ${M.ROUNDS} vòng trộn một khối ${M.BLOCK_BITS} bit vào giá trị chuỗi.`, facts: s => [['round', M.roundsAt(at(s, 'rounds')).round]] },
  chainval: { text: "Tám từ 32 bit được chuyển từ khối này sang khối khác. Nó bắt đầu từ các hằng số cố định H₀; giá trị cuối cùng là giá trị băm.", facts: () => [["H₀ bắt đầu bằng", M.LONG_CHAIN[0].slice(0, 16)], ["giá trị băm bắt đầu bằng", M.LONG_CHAIN.at(-1).slice(0, 16)]] },
  records: { text: "Mỗi bản ghi chứa dữ liệu của nó và giá trị băm của bản ghi trước; giá trị băm của chính nó bao gồm cả hai.", facts: () => [['records', M.RECORDS.length]] },
  pointers: { text: "Một con trỏ băm: bản ghi trước ở đâu, và giá trị băm của nó từng là gì.", facts: () => [["giá trị băm mới nhất", M.CHAIN.at(-1).slice(0, 16)]] },
  tamper: { text: "Một lần sửa sau đó. Nó đổi giá trị băm của bản ghi này, và vì vậy làm đứt con trỏ của bản ghi kế tiếp.", facts: () => [["bị sửa thành", esc(M.TAMPER.to)], ["giá trị băm mới bắt đầu bằng", M.CHAIN_T[M.TAMPER.k].slice(0, 8)]] },
  leaves: { text: "Các giao dịch, mỗi giao dịch được băm: các lá của cây.", facts: () => [['leaves', M.TXS.length]] },
  nodes: { text: "Mỗi nút là giá trị băm của hai nút con ghép lại.", facts: () => [['levels', M.DEPTH]] },
  root: { text: "Gốc Merkle: một giá trị băm thay đổi nếu bất kỳ giao dịch nào thay đổi. Bitcoin đặt nó vào tiêu đề khối.", facts: () => [["gốc bắt đầu bằng", M.ROOT.slice(0, 16)]] },
  proof: { text: "Bằng chứng cho một giao dịch: một giá trị băm anh em ở mỗi tầng. Băm lại đi lên và so với gốc.", facts: () => [['proving', esc(M.TXS[M.PROVE])], ["giá trị băm đã gửi", M.PROOF.length], ['result', M.PROOF_OK ? "khớp với gốc" : "không khớp"]] },
  committer: { text: "Bên cam kết giữ bí mật phỏng đoán và một salt ngẫu nhiên cho đến lúc tiết lộ.", facts: () => [['guess', M.COMMIT.guess], ['salt', M.COMMIT.salt]] },
  commitment: { text: "Cam kết: H(salt + guess). Che giấu (nhờ salt) và ràng buộc (nhờ kháng va chạm).", facts: () => [['published', M.C_HASH.slice(0, 16)]] },
  verifier: { text: "Bên xác minh giữ cam kết, và sau khi tiết lộ thì băm lại salt + guess để kiểm tra.", facts: s => [['status', M.commitAt(at(s, 'commit')).check >= 1 ? 'matches' : "đang chờ tiết lộ"]] },
};
