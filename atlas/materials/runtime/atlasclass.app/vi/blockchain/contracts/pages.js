// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every count, fee and balance comes from model.js (the EVM trace and the drain are run there).
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const n0 = v => v.toLocaleString('en-US');
const at = (s, k) => M.T(s, k);
const pct = (a, b) => `${((b / a - 1) * 100).toFixed(1)}%`;

export const PAGES = [
  {
    kicker: "Chương 6", title: "Hợp đồng thông minh", sub: "những chương trình sống trên chuỗi",
    body: `
      <p class="lede">Script của Bitcoin chỉ quyết định ai được chi một đồng coin. Ethereum (2015) cho phép bất kỳ ai triển khai một <b>hợp đồng thông minh</b>: một chương trình có địa chỉ riêng, số dư riêng và bộ lưu trữ riêng, được mọi nút chạy theo đúng một cách.</p>
      <p>Hợp đồng không tự làm gì cả. Nó chạy khi một giao dịch gọi một trong các hàm của nó, và bộ lưu trữ giữ kết quả cho lần gọi tiếp theo. Hợp đồng này, viết bằng Solidity, đếm số lần được gọi:</p>
      ${pre(["contract Counter {", "    uint256 public count;", "    function increment() public {", "        count = count + 1;", '    }', '}'], { r: [3] })}
      <p>Mọi nút chạy mọi lần gọi và phải đạt cùng một bộ lưu trữ mới, nên hợp đồng không thể tự đọc đồng hồ, tung đồng xu hay tải một trang web: mọi thứ nằm ngoài chuỗi phải được đưa vào bằng một giao dịch.</p>
      <p>Chương này nói về cỗ máy chạy chúng (6.1), việc trả phí cho nó (6.2), một lỗi kinh điển (6.3), token (6.4), và hai cách làm nhiều hơn những gì chuỗi cơ sở chứa được (6.5, 6.6).</p>`,
    cam: { target: [ST.counter - 3, 1.6, 0], az: -6, el: 26, dist: 52 }, lit: 'storage', look: {}, scene: 'counter',
    fig: "Ba lần gọi increment()",
  },
  {
    kicker: '6.1', title: "EVM", sub: "một máy ngăn xếp, mỗi bước đều phải trả phí",
    body: `
      <p class="lede">Hợp đồng được biên dịch thành bytecode cho <b>Máy ảo Ethereum</b>: một máy ngăn xếp với các từ 256 bit, giống Bitcoin Script nhưng có vòng lặp, bộ lưu trữ và lời gọi sang hợp đồng khác.</p>
      <p>Mỗi opcode lấy đầu vào ra khỏi ngăn xếp rồi đẩy kết quả vào. Hình chạy một chương trình tính (2 + 3) × 4:</p>
      ${tbl(['opcode', "ngăn xếp sau bước", "gas đã dùng"], M.TRACE.map(r => [r.op, r.stack.join(', '), r.gas]))}
      <p>Mỗi opcode có một chi phí <b>gas</b> cố định: ${Object.entries(M.GAS).map(([k, v]) => `${k} ${v}`).join(', ')}. Ghi vào bộ lưu trữ tốn nhiều hơn hẳn (hàng nghìn gas), vì mọi nút phải giữ nó mãi mãi.</p>
      <p>Vòng lặp được phép, nên một chương trình có thể không bao giờ dừng. Gas giải quyết việc đó: giao dịch đặt một giới hạn gas, và nếu chương trình dùng hết, nó bị dừng, các thay đổi bị hoàn tác, còn lượng gas đã dùng vẫn phải trả.</p>`,
    cam: { target: [ST.evm - 1, 2.4, 0], az: -4, el: 14, dist: 50 }, lit: 'stack', look: {}, scene: 'evm',
    fig: "Bytecode, ngăn xếp và gas",
  },
  {
    kicker: '6.2', title: "Phí gas", sub: "một phí cơ sở bị đốt",
    body: `
      <p class="lede">Phí của một giao dịch là gas đã dùng × giá mỗi gas. Một lần chuyển ether thông thường dùng ${n0(M.TRANSFER_GAS)} gas. Từ bản nâng cấp London (tháng 8 năm 2021, EIP-1559), giá gồm hai phần:</p>
      <div class="eq">${tex(String.raw`\text{fee} = \text{gas} \times (\text{base fee} + \text{tip})`)}</div>
      <p><b>Phí cơ sở</b> do giao thức đặt và bị <b>đốt</b>, tức là bị hủy chứ không trả cho ai. <b>Tiền boa</b> thuộc về người đề xuất khối. Mỗi khối có một mục tiêu gas, bằng một nửa giới hạn; phí cơ sở của khối kế tiếp tăng khi một khối đầy hơn mục tiêu và giảm khi trống hơn, nhiều nhất là 12.5%:</p>
      <div class="eq">${tex(String.raw`b_{n+1} = b_n\left(1 + \frac{1}{8}\cdot\frac{\text{used} - \text{target}}{\text{target}}\right)`)}</div>
      <p>Trong hình, bốn khối đầy nâng ${M.BASE0} gwei lên ${M.BASES[4].toFixed(2)} gwei (×1.125 mỗi khối); hai khối trống giảm nó 12.5% mỗi khối. Với giới hạn ${n0(M.LIMIT)} gas, một khối chứa tối đa ${n0(M.MAX_TRANSFERS)} lần chuyển thông thường, khoảng ${Math.round(M.MAX_TRANSFERS / M.BLOCK_S)} mỗi giây.</p>`,
    cam: { target: [ST.fee - 2, 3.2, -1], az: -2, el: 6, dist: 50 }, lit: 'basefee', look: {}, scene: 'fee',
    fig: "Phí cơ sở theo sát nhu cầu",
  },
  {
    kicker: '6.3', title: "Tấn công tái nhập", sub: "lỗi đã chia đôi Ethereum",
    body: `
      <p class="lede">Một hợp đồng gửi ether sẽ trao quyền điều khiển cho bên nhận, có thể là một hợp đồng khác chạy mã khi nhận. Nếu bên gửi chưa cập nhật xong trạng thái của mình, đoạn mã đó có thể gọi ngược trở lại.</p>
      ${pre(["function withdraw() public {", "    uint256 amount = balance[msg.sender];", "    (bool ok, ) = msg.sender.call{value: amount}(\"\");", '    require(ok);', "    balance[msg.sender] = 0;", '}'], { r: [2], b: [4] })}
      <p>Kho chứa gửi trước (màu đỏ) và đặt số dư về không sau (màu xanh). Hợp đồng của kẻ tấn công gọi lại withdraw() từ bên trong lần gửi; số dư của nó vẫn là ${M.DEPOSIT} ETH mỗi lần, và trong hình ${M.DRAIN.length} lần gọi lấy hết ${M.VAULT} ETH.</p>
      <p>Cách sửa: cập nhật trạng thái trước khi gọi ra ngoài (“kiểm tra, tác động, tương tác”).</p>
      <p>Vào ${M.DAO.date}, lỗi này đã rút khoảng ${M.DAO.eth} ETH khỏi The DAO, một quỹ đầu tư mạo hiểm gọi vốn cộng đồng do một hợp đồng điều hành. Vào ${M.DAO.fork}, Ethereum đã hard fork để trả lại số tiền. Những ai phản đối bản fork giữ lại chuỗi gốc, nay là Ethereum Classic.</p>`,
    cam: { target: [ST.reenter - 1, 1.6, 0], az: -4, el: 22, dist: 48 }, lit: 'attacker', look: {}, scene: 'reenter',
    fig: "Rút tiền hết lần này đến lần khác",
  },
  {
    kicker: '6.4', title: "Token", sub: "một sổ cái bên trong hợp đồng",
    body: `
      <p class="lede">Một <b>token</b> không phải là đồng coin của chuỗi. Nó là một hợp đồng giữ một bảng từ địa chỉ đến số lượng và thay đổi bảng đó khi được gọi.</p>
      ${pre(["mapping(address => uint256) public balanceOf;", '', "function transfer(address to, uint256 amount) public {", "    require(balanceOf[msg.sender] >= amount);", "    balanceOf[msg.sender] -= amount;", "    balanceOf[to] += amount;", '}'], { r: [4, 5] })}
      <p>Chuẩn <b>ERC-20</b> (đề xuất năm 2015) cố định các tên hàm, transfer, balanceOf, approve và một vài hàm khác, để ví và sàn giao dịch xử lý mọi token theo cùng một cách. Trong hình, ${M.SENDS.length} lần chuyển dịch chuyển token giữa ba người nắm giữ; tổng vẫn là ${M.SUPPLY}.</p>
      <p>Token <b>ERC-721</b> là không thể thay thế: mỗi token có id riêng và một chủ sở hữu, nên bảng ánh xạ id đến chủ sở hữu thay vì chủ sở hữu đến số lượng.</p>
      <p>Vì token chỉ là một cái bảng, người viết hợp đồng quyết định luật của nó: có token có thể phát hành thêm hoặc đóng băng tài khoản. Đọc mã mới cho biết một token thật sự là gì.</p>`,
    cam: { target: [ST.token - 1, 3.6, -1], az: -2, el: 6, dist: 48 }, lit: 'changed', look: {}, scene: 'token',
    fig: "Số dư trong một hợp đồng",
  },
  {
    kicker: '6.5', title: "Rollup", sub: "thực thi ở nơi khác, quyết toán ở đây",
    body: `
      <p class="lede">Mọi nút chạy mọi giao dịch, nên chuỗi cơ sở chậm và không gian của nó khan hiếm. Một <b>rollup</b> chạy giao dịch trên một chuỗi riêng và đăng chúng lên chuỗi cơ sở thành các lô nén, kèm một cam kết về trạng thái kết quả.</p>
      <p>Vì dữ liệu nằm trên chuỗi cơ sở, ai cũng có thể dựng lại trạng thái của rollup, và người dùng luôn có thể rút tiền. Câu hỏi là làm sao chuỗi cơ sở biết trạng thái mới của một lô là đúng:</p>
      ${tbl(['', "rollup lạc quan", "rollup ZK"], [['assumes', "hợp lệ trừ khi bị thách thức", 'nothing'], ['proof', "một bằng chứng gian lận, nếu có người phản đối", "một bằng chứng hợp lệ đi kèm mỗi lô"], ['withdrawal', `chờ một cửa sổ thách thức (khoảng ${M.CHALLENGE_DAYS} ngày)`, "ngay khi bằng chứng được xác minh"]])}
      <p>Trong hình, ${M.BATCH * M.BATCHES} giao dịch rollup trở thành ${M.BATCHES} lần đăng. Từ bản nâng cấp Dencun (${M.BLOBS}, EIP-4844), rollup đăng dữ liệu dưới dạng <b>blob</b> rẻ hơn mà các nút giữ khoảng 18 ngày.</p>`,
    cam: { target: [ST.rollup + 1.5, 0.8, 0.5], az: -4, el: 40, dist: 64 }, lit: 'batch', look: {}, scene: 'rollup',
    fig: "Nhiều giao dịch, một lô",
  },
  {
    kicker: '6.6', title: "Kênh thanh toán", sub: "hai giao dịch, nhiều khoản thanh toán",
    body: `
      <p class="lede">Hai bên thường xuyên trả tiền cho nhau có thể khóa vốn trong một <b>kênh</b>: một giao dịch trên chuỗi đặt các đồng coin dưới một hợp đồng (hoặc một multisig 2-của-2) cần cả hai chữ ký.</p>
      <p>Mỗi khoản thanh toán khi đó chỉ là một cách chia mới của số vốn ấy, được cả hai ký và cả hai giữ, nhưng không phát lên mạng. Trong hình Alice trả Bob ${M.PAY} ETH, ${M.NPAY} lần; cách chia đi từ ${M.CHAN[0].join(' | ')} đến ${M.CHAN[M.NPAY].join(' | ')}. Chỉ cách chia cuối cùng được đăng, trong giao dịch đóng kênh.</p>
      <p>Nếu một bên đăng một cách chia cũ có lợi cho mình, bên kia có một khoảng thời gian để đăng cách chia mới hơn đã ký, và trong <b>Lightning Network</b> của Bitcoin kẻ gian lận mất toàn bộ số tiền trong kênh. Vì vậy mỗi bên phải theo dõi chuỗi, hoặc trả tiền cho một watchtower làm việc đó.</p>
      <p>Các kênh nối thành mạng: Alice có thể trả Carol qua Bob mà không cần kênh tới Carol, bằng các khoản thanh toán khóa băm được quyết toán dọc toàn bộ lộ trình hoặc không gì cả.</p>`,
    cam: { target: [ST.channel - 1, 1, 1.5], az: -4, el: 30, dist: 56 }, lit: 'split', look: {}, scene: 'channel',
    fig: "Các khoản thanh toán trong một kênh",
  },
];

export const PLATES = {
  contract: { text: "Một hợp đồng: mã tại một địa chỉ, được mọi nút chạy mỗi khi nó được gọi.", facts: () => [['functions', 'increment()']] },
  storage: { text: "Bộ lưu trữ của hợp đồng: một con số, giữ trên chuỗi giữa các lần gọi.", facts: s => [['count', M.counterAt(at(s, 'counter')).count]] },
  callers: { text: "Ba giao dịch, mỗi giao dịch gọi increment().", facts: () => M.CALLS.map(c => [c, 'increment()']) },
  call: { text: "Một lời gọi đang diễn ra: count = count + 1.", facts: () => [['function', 'increment()']] },
  program: { text: "Bytecode, mỗi bước một opcode.", facts: () => M.PROG.map(([op, a], i) => [`step ${i + 1}`, a === undefined ? op : `${op} ${a}`]) },
  stack: { text: "Ngăn xếp: từ trên cùng màu đỏ.", facts: s => { const r = M.TRACE[M.evmAt(at(s, 'evm')).k]; return [['after', r.op], ['stack', r.stack.join(', ')]]; } },
  gas: { text: "Gas đã dùng đến lúc này: mỗi opcode có một chi phí cố định.", facts: s => [['gas', M.TRACE[M.evmAt(at(s, 'evm')).k].gas], ["toàn bộ chương trình", M.GAS_TOTAL]] },
  basefee: { text: "Phí cơ sở trong mỗi khối, tính bằng gwei mỗi gas. Nó bị đốt.", facts: () => M.BASES.slice(0, 6).map((b, i) => [`block ${i + 1}`, b.toFixed(2)]) },
  fullness: { text: "Gas mà mỗi khối dùng, theo tỉ lệ so với giới hạn; mục tiêu là 50%.", facts: () => M.FULL.slice(0, 6).map((f, i) => [`block ${i + 1}`, `${Math.round(f * 100)}%`]) },
  vault: { text: "Kho chứa: gửi trước khi đặt số dư về không.", facts: s => { const k = M.reenterAt(at(s, 'reenter')).k; return [['left', `${k ? M.DRAIN[k - 1] : M.VAULT} ETH`]]; } },
  attacker: { text: "Hợp đồng của kẻ tấn công: khi nhận ether, nó gọi lại withdraw().", facts: s => [['taken', `${M.reenterAt(at(s, 'reenter')).k * M.DEPOSIT} ETH`], ['deposited', `${M.DEPOSIT} ETH`]] },
  coins: { text: "Ether của kho chứa: một đồng là tiền gửi của kẻ tấn công, số còn lại thuộc về người khác.", facts: () => [['total', `${M.VAULT} ETH`]] },
  loop: { text: "withdraw → gửi → nhận → withdraw, trước khi số dư kịp đặt về không.", facts: () => [["lần gọi để rút cạn", M.DRAIN.length]] },
  balances: { text: "balanceOf: bảng người nắm giữ và số lượng của token.", facts: s => { const k = M.tokenAt(at(s, 'token')).k; return M.HOLDERS.map(([h], i) => [h, M.BALS[k][i]]); } },
  changed: { text: "Hai số dư mà lần chuyển cuối cùng đã thay đổi.", facts: s => { const k = M.tokenAt(at(s, 'token')).k; return k ? [['from', M.HOLDERS[M.SENDS[k - 1][0]][0]], ['to', M.HOLDERS[M.SENDS[k - 1][1]][0]], ['amount', M.SENDS[k - 1][2]]] : [['transfers', 0]]; } },
  l2: { text: "Rollup: một chuỗi riêng nơi các giao dịch chạy.", facts: () => [["kích thước lô", M.BATCH]] },
  txs: { text: "Các giao dịch rollup đang chờ lô kế tiếp.", facts: s => [["cho đến lúc này", Math.floor(M.rollupAt(at(s, 'rollup')).n)]] },
  l1: { text: "Chuỗi cơ sở, giữ dữ liệu và cam kết trạng thái của mỗi lô.", facts: () => [["dữ liệu từ 2024", 'blobs']] },
  batch: { text: "Một lô: nhiều giao dịch rollup trong một lần đăng lên chuỗi cơ sở.", facts: s => [['posted', Math.floor(M.rollupAt(at(s, 'rollup')).n / M.BATCH)]] },
  parties: { text: "Alice và Bob: cả hai ký mỗi cách chia mới.", facts: () => [['locked', `${M.CH.alice + M.CH.bob} ETH`]] },
  split: { text: "Vốn của kênh, chia giữa Alice (xanh) và Bob (đỏ).", facts: s => { const k = M.channelAt(at(s, 'channel')).k; return [["Alice", M.CHAN[k][0]], ["Quả nặng", M.CHAN[k][1]], ['payments', k]]; } },
  onchain: { text: "Hai giao dịch duy nhất mà chuỗi thấy: mở và đóng.", facts: () => [["trên chuỗi", 2], ['payments', M.NPAY]] },
};
