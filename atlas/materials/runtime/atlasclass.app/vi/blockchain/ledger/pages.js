// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every amount, hash and count comes from model.js; the genesis header is rebuilt and hashed there.
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const n0 = v => v.toLocaleString('en-US');
const at = (s, k) => M.T(s, k);
const U = M.UTXO, G = M.GENESIS;

export const PAGES = [
  {
    kicker: "Chương 3", title: "Giao dịch và khối", sub: "một sổ cái mà ai cũng giữ",
    body: `
      <p class="lede">Một ngân hàng giữ một sổ cái và mọi người tin nó. Blockchain không có ngân hàng: <b>mỗi nút giữ một bản sao đầy đủ của riêng mình</b>, và các nút phải đồng ý về nội dung của nó.</p>
      <p>Phần khó là <b>chi tiêu kép</b>. Tiền số chỉ là dữ liệu, và dữ liệu thì sao chép được. Điều gì ngăn Alice gửi cùng một đồng coin cho cả Bob và Carol? Với một người giữ sổ cái, người đó từ chối khoản thanh toán thứ hai. Không có người đó, mọi nút phải đồng ý khoản thanh toán nào đến trước.</p>
      <p>Lời giải có hai nửa. Chương này là nửa đầu: cách các khoản thanh toán được viết ra (<b>giao dịch</b>, 3.1–3.3) và gói lại (<b>khối</b>, 3.4–3.5), và cách các nút giữ những khoản thanh toán chưa nằm trong khối (3.6). Chương 4 và 5 là nửa sau: cách các nút đồng ý khối nào được tính.</p>
      <p>Trong hình, một khoản thanh toán rời một nút và được chuyển tiếp ngang hàng cho đến khi cả ${M.NODES} nút đều có nó.</p>`,
    cam: { target: [ST.ledger, 0.8, 0], az: -4, el: 40, dist: 58 }, lit: 'payment', look: {}, scene: 'ledger',
    fig: "Một khoản thanh toán được chuyển tiếp đến mọi nút",
  },
  {
    kicker: '3.1', title: "Đầu ra chưa chi", sub: "Coin của Bitcoin là các đầu ra",
    body: `
      <p class="lede">Bitcoin không có số dư tài khoản. Một giao dịch <b>chi các đầu ra</b> của những giao dịch trước và <b>tạo các đầu ra mới</b>. Số coin bạn sở hữu là các <b>đầu ra giao dịch chưa chi</b> (UTXO) bị khóa bằng khóa của bạn.</p>
      <p>Một đầu ra được chi <b>trọn vẹn</b>, như một tờ tiền giấy. Để trả Bob ${M.coins(U.outs[0][1])}, Alice chi các đầu ra ${U.ins.map(([, v]) => M.coins(v)).join(' and ')} của mình (tổng cộng ${M.coins(M.IN_SUM)}), tạo một đầu ra ${M.coins(U.outs[0][1])} cho Bob, và một đầu ra ${M.coins(U.outs[1][1])} trả lại chính mình làm <b>tiền thối</b>.</p>
      ${pre([...U.ins.map(([w, v]) => `in    ${M.coins(v).padStart(6)}  ${w}`), ...U.outs.map(([w, v]) => `out   ${M.coins(v).padStart(6)}  ${w}`), `phí   ${M.coins(M.FEE).padStart(6)}  đầu vào − đầu ra`], { r: [0, 1], b: [2, 3] })}
      <p>Đầu vào trừ đầu ra, ở đây là ${M.coins(M.FEE)}, là <b>phí</b> cho người đưa giao dịch vào khối. Số tiền tính bằng <b>satoshi</b> nguyên (1 coin = ${n0(M.SAT)}).</p>
      <p>Một nút kiểm tra giao dịch dựa trên tập các đầu ra chưa chi: mỗi đầu vào phải nằm trong tập đó, và việc chi sẽ loại nó đi, nên lần chi thứ hai không hợp lệ.</p>`,
    cam: { target: [ST.utxo, 1.2, 0.4], az: -4, el: 30, dist: 58 }, lit: 'tx', look: {}, scene: 'utxo',
    fig: "Hai đầu ra được chi, hai đầu ra được tạo",
  },
  {
    kicker: '3.2', title: "Script khóa", sub: "ai được chi một đầu ra",
    body: `
      <p class="lede">Mỗi đầu ra mang một chương trình nhỏ, <b>script khóa</b> của nó. Để chi nó, người chi cung cấp một <b>script mở khóa</b>. Một nút chạy hai script cùng nhau trên một ngăn xếp; đầu ra chỉ được chi nếu lần chạy kết thúc bằng TRUE.</p>
      <p>Khóa “trả cho giá trị băm khóa công khai” (P2PKH) thông dụng nói rằng: <i>hãy đưa ra một khóa công khai có giá trị băm bằng giá trị này, cùng một chữ ký hợp lệ bằng khóa đó</i>.</p>
      ${pre(M.RUN_OK.trace.map(([op, st]) => `${op.padEnd(15)} [${st.join(', ')}]`), { b: [0, 1], r: [M.SCRIPT.length - 1] })}
      <p>OP_DUP sao chép khóa; OP_HASH160 băm nó (SHA-256 rồi RIPEMD-160); OP_EQUALVERIFY dừng script nếu nó khác giá trị băm của khóa; OP_CHECKSIG kiểm tra chữ ký, để lại TRUE.</p>
      <p>Với một khóa khác, các giá trị băm sẽ khác và script sẽ dừng tại OP_EQUALVERIFY (chạy ở đây: ${M.RUN_BAD.ok ? 'passes' : 'fails'}). Script không có vòng lặp, nên mọi script đều kết thúc nhanh.</p>`,
    cam: { target: [ST.script - 1.4, 2.6, -1], az: 0, el: 10, dist: 46 }, lit: 'stack', look: {}, scene: 'script',
    fig: "Một script P2PKH chạy trên ngăn xếp",
  },
  {
    kicker: '3.3', title: "Tài khoản và nonce", sub: "Ethereum giữ số dư",
    body: `
      <p class="lede">Ethereum dùng một <b>mô hình tài khoản</b>: trạng thái là một bảng các tài khoản, mỗi tài khoản có một <b>số dư</b> và một <b>nonce</b>, số giao dịch nó đã gửi.</p>
      <p>Một giao dịch nói “chuyển ${M.coins(M.ACCT.send)} từ Alice cho Bob”, mang nonce của Alice (${M.ACCT.nonce}), và được ký. Nó chỉ hợp lệ nếu số dư của Alice đủ và nonce của nó bằng nonce hiện tại của cô. Sau đó Alice có ${M.coins(M.AFTER.alice)} và nonce ${M.AFTER.nonce}; Bob có ${M.coins(M.AFTER.bob)}.</p>
      ${tbl(['', "UTXO (Bitcoin)", "tài khoản (Ethereum)"], [['state', "tập các đầu ra chưa chi", "một số dư và nonce cho mỗi tài khoản"], ["một khoản thanh toán", "chi trọn các đầu ra, tạo tiền thối", "trừ và cộng số dư"], ["ngăn việc phát lại", "một đầu ra chỉ chi được một lần", "mỗi nonce chỉ dùng được một lần"]])}
      <p>Nonce là thứ ngăn một <b>cuộc phát lại</b>: ai cũng có thể phát lại giao dịch đã ký của Alice, nhưng nonce của nó đã được dùng, nên nó bị từ chối.</p>`,
    cam: { target: [ST.account, 1.4, 0], az: -4, el: 20, dist: 54 }, lit: 'acctx', look: {}, scene: 'account',
    fig: "Một lần chuyển, và một lần phát lại bị từ chối",
  },
  {
    kicker: '3.4', title: "Tiêu đề khối", sub: "80 byte cam kết với mọi thứ",
    body: `
      <p class="lede">Một <b>khối</b> là một lô giao dịch cộng với một <b>tiêu đề</b>. Tiêu đề của Bitcoin dài ${M.HEADER_BYTES} byte và có sáu trường.</p>
      ${tbl(['field', 'bytes', "nó chứa gì"], M.FIELDS.map(([f, b], i) => [f, b, ["phiên bản quy tắc", "giá trị băm của tiêu đề trước", "gốc Merkle của các giao dịch", "số giây kể từ 1970", "mục tiêu (Chương 4)", "thứ mà thợ đào thay đổi"][i]]))}
      <p>Qua <b>gốc Merkle</b>, việc băm tiêu đề cam kết với mọi giao dịch; qua giá trị băm trước, cam kết với toàn bộ lịch sử trước nó.</p>
      <p>Hình dựng lại tiêu đề đầu tiên của Bitcoin, <b>khối genesis</b> (${M.GENESIS_DATE}), và băm nó hai lần bằng SHA-256:</p>
      ${pre([M.GENESIS_HASH], { r: [0] })}
      <p>Nó ${G.ok ? 'matches' : "không khớp"} giá trị băm đã công bố, và bắt đầu bằng ${M.ZEROS} chữ số hex không (Chương 4).</p>`,
    cam: { target: [ST.header, 1.6, -0.8], az: -4, el: 26, dist: 76 }, lit: 'header', look: {}, scene: 'header',
    fig: "Tiêu đề genesis, từng trường một",
  },
  {
    kicker: '3.5', title: "Một chuỗi các khối", sub: "đổi một khoản thanh toán, làm đứt mọi khối sau nó",
    body: `
      <p class="lede">Mỗi tiêu đề chứa giá trị băm của tiêu đề trước. Các con trỏ băm và cây Merkle của Chương 1 giờ kết hợp lại: một giao dịch được gốc Merkle của khối bao phủ, gốc đó được giá trị băm của tiêu đề bao phủ, và giá trị băm đó được tiêu đề kế tiếp bao phủ.</p>
      <p>Trong hình, có người đổi “${esc(M.BLOCKS[M.EDIT.b][M.EDIT.i])}” trong khối ${M.EDIT.b + 1} thành “${esc(M.EDIT.to)}”. Gốc Merkle của khối đổi, nên giá trị băm tiêu đề của nó đổi, nên con trỏ khối trước của khối ${M.EDIT.b + 2} không còn khớp. Sửa chỗ đó làm giá trị băm của khối ${M.EDIT.b + 2} đổi, và cứ thế đến khối mới nhất.</p>
      ${pre(M.HDR.map((h, i) => `khối ${i + 1}  gốc ${h.root.slice(0, 8)} → ${M.HDR_T[i].root.slice(0, 8)}   giá trị băm ${h.hash.slice(0, 8)} → ${M.HDR_T[i].hash.slice(0, 8)}`), { r: M.HDR.map((_, i) => i).filter(i => i >= M.EDIT.b) })}
      <p>Vì vậy một nút chỉ biết <b>giá trị băm khối mới nhất</b> cũng kiểm tra được toàn bộ lịch sử. Viết lại lịch sử nghĩa là làm lại mọi khối sau đó, và Chương 4 làm cho mỗi khối đều tốn kém để làm lại.</p>`,
    cam: { target: [ST.blocks, 0.6, 0], az: -4, el: 52, dist: 100 }, lit: 'edited', look: {}, scene: 'blocks',
    fig: "Một khoản thanh toán bị sửa làm đứt con trỏ kế tiếp",
  },
  {
    kicker: '3.6', title: "Mempool và chi tiêu kép", sub: "chờ một khối",
    body: `
      <p class="lede">Một giao dịch mới được mỗi nút kiểm tra và giữ trong <b>mempool</b> của nó, nơi chứa các giao dịch hợp lệ chưa nằm trong khối. Không gian khối có hạn, nên thợ đào chọn các giao dịch trả nhiều nhất <b>phí trên mỗi đơn vị kích thước</b>.</p>
      <p>Trong hình, khối có chỗ cho ${M.CAP} vB (byte ảo). Lấy các giao dịch từ mức phí cao nhất xuống, thợ đào nhét vừa ${M.BLOCK.inBlock.length}: ${M.BLOCK.inBlock.map(t => t[0]).join(', ')}, kiếm được ${n0(M.BLOCK.fees)} satoshi tiền phí. Một khối Bitcoin thật bị giới hạn ở ${n0(M.MAX_WEIGHT)} đơn vị trọng lượng (khoảng một triệu vB) kể từ bản nâng cấp SegWit năm 2017.</p>
      <p>${M.CONFLICT[0]} và ${M.CONFLICT[1]} cùng chi một đầu ra: một <b>chi tiêu kép</b>. Mỗi giao dịch riêng lẻ đều hợp lệ, nhưng chỉ một giao dịch được nằm trong chuỗi. Thợ đào lấy ${M.WINNER}, giao dịch trả nhiều hơn; khi khối được chấp nhận, ${M.LOSER} không còn hợp lệ và bị loại khỏi mọi mempool.</p>
      <p>Vì vậy người bán không nên tin một khoản thanh toán còn nằm trong mempool: người trả có thể chạy đua với nó bằng một giao dịch xung đột trả phí cao hơn. Sâu bao nhiêu là an toàn thì thuộc Chương 4.</p>`,
    cam: { target: [ST.mempool, 0.6, 0], az: -4, el: 50, dist: 62 }, lit: 'double', look: {}, scene: 'mempool',
    fig: "Các mức phí cao nhất lấp đầy khối",
  },
];

export const PLATES = {
  nodes: { text: "Mỗi nút đầy đủ giữ toàn bộ chuỗi và tự kiểm tra mọi khối và giao dịch.", facts: () => [['nodes', M.NODES]] },
  payment: { text: "Một khoản thanh toán, được chuyển tiếp từ nút này sang nút khác cho đến khi tất cả đều có.", facts: s => [['spread', `${Math.round(100 * M.ledgerAt(at(s, 'ledger')).spread)}%`]] },
  inputs: { text: "Các đầu ra chưa chi do Alice sở hữu, mỗi đầu ra được chi trọn vẹn.", facts: () => U.ins.map(([w, v], i) => [`input ${i + 1}`, M.coins(v)]) },
  tx: { text: "Giao dịch: các tham chiếu đến những đầu ra nó chi, các chữ ký của Alice, và các đầu ra mới.", facts: () => [['in', M.coins(M.IN_SUM)], ['out', M.coins(M.OUT_SUM)], ['fee', M.coins(M.FEE)]] },
  outputs: { text: "Các đầu ra mới: một khoản trả cho Bob, và tiền thối trả lại Alice.", facts: () => U.outs.map(([w, v]) => [esc(w), M.coins(v)]) },
  fee: { text: "Phí: đầu vào trừ đầu ra, do thợ đào đưa giao dịch vào khối thu về.", facts: () => [['fee', `${M.coins(M.FEE)} (${n0(M.FEE)} satoshi)`]] },
  code: { text: "Script mở khóa (màu xanh: chữ ký và khóa công khai) theo sau là script khóa.", facts: () => [['items', M.SCRIPT.length]] },
  stack: { text: "Ngăn xếp. Script thành công nếu kết thúc với TRUE ở trên cùng.", facts: s => { const k = M.scriptAt(at(s, 'script')).step; return [['step', `${k} of ${M.SCRIPT.length}`], ['op', k ? esc(M.SCRIPT[k - 1]) : '—']]; } },
  accounts: { text: "Hai tài khoản, mỗi tài khoản có một số dư và một nonce.", facts: s => { const a = M.accountAt(at(s, 'account')).applied; return [["Alice", `${M.coins(a ? M.AFTER.alice : M.ACCT.alice)}, nonce ${a ? M.AFTER.nonce : M.ACCT.nonce}`], ["Quả nặng", M.coins(a ? M.AFTER.bob : M.ACCT.bob)]]; } },
  acctx: { text: "Một lần chuyển đã ký, mang nonce của người gửi.", facts: () => [['amount', M.coins(M.ACCT.send)], ['nonce', M.ACCT.nonce]] },
  replay: { text: "Cùng giao dịch đã ký, được người khác gửi lại. Nonce của nó đã dùng, nên nó bị từ chối.", facts: () => [['nonce', `${M.ACCT.nonce} (đã dùng)`]] },
  header: { text: "Tiêu đề khối của Bitcoin: sáu trường, 80 byte.", facts: () => M.FIELDS.map(([f, b]) => [f, `${b} bytes`]) },
  hdrhash: { text: "Giá trị băm của khối: SHA-256 áp dụng hai lần lên 80 byte của tiêu đề.", facts: () => [["giá trị băm genesis", `${M.GENESIS_HASH.slice(0, 16)}…`], ["khớp với giá trị đã công bố", G.ok ? 'yes' : 'no']] },
  chain: { text: "Bốn khối. Mỗi tiêu đề chứa giá trị băm của tiêu đề trước và gốc Merkle của các giao dịch của nó.", facts: () => [["giá trị băm mới nhất", M.HDR.at(-1).hash.slice(0, 16)]] },
  prevs: { text: "Giá trị băm khối trước: các con trỏ băm tạo nên chuỗi.", facts: () => M.HDR.slice(1).map((h, i) => [`block ${i + 2}`, h.prev.slice(0, 12)]) },
  edited: { text: "Một giao dịch bị đổi sau đó: gốc và giá trị băm của khối đổi theo, và con trỏ kế tiếp đứt.", facts: () => [['was', esc(M.BLOCKS[M.EDIT.b][M.EDIT.i])], ['now', esc(M.EDIT.to)]] },
  pool: { text: "Mempool: các giao dịch hợp lệ chờ được đưa vào, mỗi giao dịch trả một mức phí tính bằng satoshi trên mỗi vB.", facts: () => [['waiting', M.POOL.length]] },
  newblock: { text: `Khối kế tiếp: được lấp theo thứ tự mức phí cho đến khi không nhét thêm được.`, facts: () => [['space', `${M.BLOCK.size} trên ${M.CAP} vB`], ['fees', `${n0(M.BLOCK.fees)} sat`]] },
  double: { text: "Hai giao dịch chi cùng một đầu ra. Thợ đào giữ giao dịch phí cao hơn; giao dịch kia trở nên không hợp lệ.", facts: () => [['kept', M.WINNER], ['dropped', M.LOSER]] },
};
