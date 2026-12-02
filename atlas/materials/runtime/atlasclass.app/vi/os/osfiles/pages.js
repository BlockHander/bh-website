// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const code = lines => `<pre class="code">${lines.map(l => l.replace(/&/g, '&amp;').replace(/</g, '&lt;')).join('\n')}</pre>`;
const n = x => x.toLocaleString('en-US');
const ms = (x, d = 2) => x.toFixed(d);
const size = b => (b >= M.TB ? `${b / M.TB} TB` : b >= M.GB ? `${b / M.GB} GB` : b >= M.MB ? `${b / M.MB} MB` : `${b / M.KB} KB`);

export const PAGES = [
  {
    kicker: "Chương 6", title: "Hệ thống tệp", sub: "bộ lưu trữ tồn tại lâu hơn chương trình và cả máy",
    body: `
      <p class="lede">Bộ nhớ quên hết mọi thứ khi mất điện. Một <b>hệ thống tệp</b> giữ dữ liệu trên đĩa, được tổ chức thành các tệp có tên trong các thư mục, để dữ liệu sống sót qua sự cố và các lần khởi động lại.</p>
      <p>Vấn đề chính của nó là đĩa chậm, và đĩa cứng quay chậm theo một cách đặc biệt. Để đọc một khối, cần đọc phải <b>dịch chuyển</b> tới đúng rãnh, rồi chờ đĩa từ <b>quay</b> khối đó tới dưới đầu đọc, rồi <b>truyền</b> nó.</p>
      <p>Ở ${n(M.RPM)} RPM, một vòng quay mất 60,000 ÷ ${n(M.RPM)} = ${ms(M.ROT)} ms, nên trung bình thời gian chờ là nửa vòng, ${ms(M.HALF)} ms. Với một ổ đĩa điển hình (dịch chuyển ${M.SEEK} ms, ${M.RATE} MB/s khi đã đang đọc):</p>
      ${tbl(['', 'seek', 'rotation', 'transfer', 'total', 'rate'], [[`một khối ${M.BLOCK / M.KB} KB ngẫu nhiên`, `${M.SEEK} ms`, `${ms(M.HALF)} ms`, `${ms(M.XFER, 3)} ms`, `${ms(M.RAND)} ms`, `${ms(M.RAND_RATE)} MB/s`], [`${M.SEQ} MB trong một lần đọc liền`, `${M.SEEK} ms`, `${ms(M.HALF)} ms`, `${M.SEQ / M.RATE * 1000} ms`, `${ms(M.SEQ_MS, 1)} ms`, `${ms(M.SEQ_RATE, 0)} MB/s`]])}
      <p>Đọc các khối nhỏ nằm rải rác chậm hơn đọc một dải dài liền nhau khoảng ${Math.round(M.SEQ_RATE / M.RAND_RATE)} lần. Gần như mọi lựa chọn thiết kế trong chương này đều nhằm giữ dữ liệu liên quan ở gần nhau và ghi thành những khối lớn.</p>
      <p>Ổ đĩa thể rắn (SSD) không có bộ phận chuyển động, nên một lần đọc ngẫu nhiên mất vài chục micro giây thay vì mili giây. Truy cập tuần tự ở đó vẫn nhanh hơn, và các thiết kế hệ thống tệp dưới đây được dùng trên cả hai loại.</p>
    `,
    cam: { target: [ST.disk + 1.4, 1.2, 0], az: -14, el: 30, dist: 30 }, lit: 'p_platter', look: {}, scene: 'sc_disk',
    fig: "Một lần đọc đĩa cứng",
  },
  {
    kicker: "6.1 · Tệp và thư mục", title: "Tệp, thư mục và đường dẫn", sub: "tên cho các con số",
    body: `
      <p class="lede">Bên trong hệ thống tệp, một tệp không có tên. Nó là một <b>inode</b> (index node, nút chỉ mục), được biết qua số của nó: một bản ghi về kích thước, chủ sở hữu, quyền, thời gian của tệp và vị trí các khối của nó trên đĩa.</p>
      <p>Một <b>thư mục</b> là một tệp mà nội dung là danh sách các cặp (tên, số inode). Các thư mục lồng nhau, bắt đầu từ <b>gốc</b>, <code>/</code>, là inode ${M.INUM[0]} trên các hệ thống tệp ext của Linux. Đây là ba thư mục trong số đó:</p>
      ${M.DIRS.map((d, i) => `<p><code>${M.PATH.slice(0, i + 1).join('/').replace('//', '/')}</code> (inode ${M.INUM[i]})</p>${tbl(["tên tệp", 'inode'], d)}`).join('')}
      <p>Để mở <code>/home/ana/notes.txt</code>, nhân đi theo đường dẫn từng tên một: đọc inode của gốc để tìm dữ liệu của nó, đọc dữ liệu đó để tìm <code>home</code>, và cứ thế. Trước khi tới byte đầu tiên của tệp, đó là ${M.READS.length} lần đọc đĩa:</p>
      ${tbl(['read', 'what'], M.READS.map(([k, num, p], i) => [i + 1, `${['inode', "dữ liệu thư mục"][k]} ${num} (<code>${p}</code>)`]))}
      <p>Vì thế <code>open()</code> trả về một <b>bộ mô tả tệp</b> (file descriptor), một số nhỏ cho inode đã tìm được, để các lần gọi <code>read()</code> sau đó bỏ qua bước tra cứu, và vì thế nhân lưu đệm các mục thư mục dùng gần đây.</p>
      <p>Vì tên chỉ là một mục, một tệp có thể có nhiều tên: <code>ln old new</code> thêm một <b>liên kết cứng</b> thứ hai tới cùng inode. Inode đếm số liên kết của nó, và tệp chỉ bị xóa khi bộ đếm về 0 (đó là lý do lời gọi hệ thống xóa một tên là <code>unlink</code>).</p>
    `,
    cam: { target: [ST.path - 0.4, 2.8, 0], az: -4, el: 12, dist: 50 }, lit: 'p_dirs', look: {}, scene: 'sc_path',
    fig: "Tra cứu một đường dẫn",
  },
  {
    kicker: "6.2 · Inode", title: "Các khối của tệp nằm ở đâu", sub: "con trỏ trực tiếp và gián tiếp",
    body: `
      <p class="lede">Một tệp được lưu trong các khối có kích thước cố định, ở đây là ${M.BLOCK / M.KB} KB, rải ở bất cứ chỗ nào còn trống. Inode phải cho biết mỗi khối nằm ở đâu, cho các tệp từ vài byte đến hàng terabyte.</p>
      <p>Hệ thống tệp ext2 (và ext3) dùng 15 con trỏ trong mỗi inode, mỗi con trỏ ${M.PTR} byte:</p>
      <ul>
        <li><b>${M.DIRECT} con trỏ trực tiếp</b>, tới ${M.DIRECT} khối đầu tiên của tệp;</li>
        <li>một con trỏ <b>gián tiếp đơn</b>, tới một khối chỉ chứa toàn con trỏ: ${n(M.BLOCK)} ÷ ${M.PTR} = ${n(M.PER)} con trỏ;</li>
        <li>một con trỏ <b>gián tiếp kép</b>, tới một khối gồm các con trỏ trỏ tới những khối con trỏ;</li>
        <li>một con trỏ <b>gián tiếp ba</b>, sâu thêm một cấp nữa.</li>
      </ul>
      ${tbl(["con trỏ nào", "số khối tới được", 'bytes'], [['direct', M.DIRECT, size(M.REACH[0])], ["gián tiếp đơn", n(M.PER), size(M.REACH[1])], ["gián tiếp đôi", `${n(M.PER)}² = ${n(M.PER ** 2)}`, size(M.REACH[2])], ["gián tiếp ba", `${n(M.PER)}³`, size(M.REACH[3])]])}
      <p>(Ở đây 1 KB = 1,024 byte.) Các tệp nhỏ, tức phần lớn tệp, chỉ cần con trỏ trực tiếp; tệp khổng lồ hiếm gặp phải trả giá bằng các cấp phụ. Riêng các con trỏ có thể tới được khoảng ${size(M.REACH[3])}; ext2 giới hạn một tệp ở 2 TB vì những lý do khác.</p>
      <p>Để tìm byte <i>x</i>, chia cho kích thước khối để được số khối của tệp, rồi đi theo:</p>
      ${tbl(['byte', "khối của tệp", "con trỏ nào", 'index', "lần đọc đĩa"], M.OFFS.map((o, i) => [n(o), n(M.LOCS[i].block), M.LOCS[i].label, M.LOCS[i].idx.join(', '), M.LOCS[i].reads]))}
      <p>Ví dụ ${n(M.OFFS[2])} ÷ ${n(M.BLOCK)} = ${n(M.LOCS[2].block)} (làm tròn xuống). Trừ đi ${M.DIRECT} khối trực tiếp và ${n(M.PER)} khối gián tiếp đơn: ${n(M.LOCS[2].block - M.DIRECT - M.PER)}, mục ${M.LOCS[2].idx[0]} của khối gián tiếp kép, rồi mục ${M.LOCS[2].idx[1]} của khối mà nó trỏ tới. (ext4 mới hơn thay vào đó ghi các <b>extent</b>: “khối ${M.BLOCK / M.KB} KB từ 5,000 đến 5,999”, một mục cho cả một dải liền nhau.)</p>
    `,
    cam: { target: [ST.inode + 0.4, 3.0, 0], az: -4, el: 12, dist: 48 }, lit: 'p_ptrs', look: {}, scene: 'sc_inode',
    fig: "Các con trỏ của một inode",
  },
  {
    kicker: "6.3 · Bố cục trên đĩa", title: "Một hệ thống tệp trên đĩa", sub: "siêu khối, bitmap, inode, dữ liệu",
    body: `
      <p class="lede">Đây là cả một hệ thống tệp (nhỏ): một đĩa gồm ${M.NBLK} khối ${M.BLOCK / M.KB} KB, bố trí theo cách của hầu hết các hệ thống tệp Unix.</p>
      ${tbl(['blocks', 'region', 'holds'], M.REGIONS.map(([, name, a, b]) => [b - a > 1 ? `${a}–${b - 1}` : a, name, { superblock: "kích thước hệ thống tệp và vị trí của mọi thứ khác", 'inode bitmap': "một bit cho mỗi inode: đã dùng hay còn trống", 'data bitmap': "một bit cho mỗi khối dữ liệu: đã dùng hay còn trống", 'inode table': `chính các inode: inode ${M.ISIZE} byte, ${M.BLOCK / M.ISIZE} inode mỗi khối, tổng cộng ${M.NINODES}`, 'data region': `${M.NDATA} khối nội dung tệp và thư mục` }[name]]))}
      <p>Số của inode cho biết nó ở đâu: inode <i>n</i> nằm ở byte <i>n</i> × ${M.ISIZE} của bảng. Inode ${M.FILE_INUM} bắt đầu ở byte ${n(M.FILE_INUM * M.ISIZE)}, thuộc khối ${Math.floor(M.FILE_INUM * M.ISIZE / M.BLOCK)} của bảng, tức khối đĩa ${M.inodeBlock(M.FILE_INUM)}.</p>
      <p>Hình nối thêm một khối vào tệp đó. Việc này cần ba lần ghi vào ba nơi trên đĩa:</p>
      ${tbl(['write', "vào khối", 'why'], M.APPEND.map(([w, b], i) => [w, b, ["đánh dấu khối dữ liệu " + M.NEW_BLOCK + ' used', "thêm con trỏ tới khối mới; tăng kích thước", "chính dữ liệu mới"][i]]))}
      <p>Các hệ thống tệp thật chia đĩa thành nhiều nhóm như vậy (<b>nhóm khối</b> của ext4), mỗi nhóm có bitmap và inode riêng, và cố giữ inode của tệp cùng dữ liệu của nó trong cùng một nhóm, gần nhau, để việc dịch chuyển đầu đọc ngắn lại.</p>
    `,
    cam: { target: [ST.layout, 2.2, 0], az: -4, el: 14, dist: 50 }, lit: 'p_regions', look: {}, scene: 'sc_layout',
    fig: "Sáu mươi bốn khối",
  },
  {
    kicker: "6.4 · Nhất quán khi sự cố", title: "Sự cố và nhật ký", sub: "ghi trước, rồi ghi tại chỗ",
    body: `
      <p class="lede">Thao tác nối thêm ở trang trước ghi ba khối. Đĩa ghi từng khối một, và điện có thể mất giữa hai lần ghi bất kỳ.</p>
      ${tbl(["chỉ những khối này đã tới đĩa", "còn lại gì"], M.PARTIAL.map(([w, r]) => [w.join(' + '), r]))}
      <p>Unix thời đầu chạy <code>fsck</code> sau sự cố: quét mọi inode, bitmap và thư mục rồi sửa những chỗ không khớp. Cách này hiệu quả, nhưng nó đọc cả đĩa, mất hàng giờ với đĩa lớn.</p>
      <p>Các hệ thống tệp hiện đại (ext3, ext4, NTFS, XFS) thay vào đó dùng <b>nhật ký</b> (journal), cùng ý tưởng với nhật ký ghi trước của cơ sở dữ liệu. Trước khi động tới các khối thật, hãy ghi một ghi chú về việc sắp làm vào một vùng dành riêng, tức nhật ký:</p>
      <ol>
        <li><b>Ghi nhật ký:</b> một khối bắt đầu giao dịch, rồi các bản sao của inode mới, bitmap và dữ liệu: ${M.TX.slice(0, 4).join(', ')}.</li>
        <li><b>Commit nhật ký:</b> khi những khối đó đã nằm an toàn trên đĩa, ghi khối kết thúc giao dịch, ${M.TX[4]}. Nó chỉ là một sector, nên đĩa ghi toàn bộ hoặc không ghi gì.</li>
        <li><b>Checkpoint:</b> ghi các khối vào vị trí thật của chúng.</li>
        <li><b>Giải phóng:</b> đánh dấu giao dịch đã xong, để vùng nhật ký của nó dùng lại được.</li>
      </ol>
      <p>Sau sự cố, quá trình khôi phục phát lại mọi giao dịch đã commit trong nhật ký (redo logging) và bỏ qua những giao dịch thiếu ${M.TX[4]}. Chỉ phần đuôi của nhật ký được đọc, nên khôi phục mất vài giây.</p>
      <p>Chép mỗi khối dữ liệu hai lần thì tốn kém, nên mặc định ext3 và ext4 chỉ ghi nhật ký siêu dữ liệu, ở chế độ <b>có thứ tự</b> (ordered): ghi khối dữ liệu vào chỗ của nó trước, rồi mới ghi nhật ký inode và bitmap. Nhờ vậy một con trỏ không bao giờ được commit trước dữ liệu mà nó trỏ tới.</p>
    `,
    cam: { target: [ST.journal + 0.2, 2.4, 0], az: -4, el: 18, dist: 38 }, lit: 'p_journal', look: {}, scene: 'sc_journal',
    fig: "Một lần ghi có nhật ký",
  },
  {
    kicker: "6.5 · RAID", title: "RAID", sub: "nhiều đĩa như một, nhanh hơn và an toàn hơn",
    body: `
      <p class="lede">Đĩa có thể hỏng. Một <b>RAID</b> (redundant array of inexpensive disks, mảng đĩa rẻ dư thừa; Patterson, Gibson và Katz, 1988) gộp nhiều đĩa thành một đĩa lớn hơn, nhanh hơn hoặc đáng tin cậy hơn. Với ${M.NDISK} đĩa, mỗi đĩa ${M.DISKTB} TB:</p>
      ${tbl(['level', 'how', 'usable', "số đĩa có thể mất"], M.RAID.map(([l, h, c, f]) => [l, h, `${c} TB`, f === 1 && l === 'RAID 1' ? "1 (một trong mỗi cặp)" : f]))}
      <ul>
        <li><b>RAID 0</b> rải các khối liên tiếp qua các đĩa, nên một lần đọc lớn dùng cả ${M.NDISK} đĩa cùng lúc. Không có bản sao: mất bất kỳ đĩa nào là mất cả mảng.</li>
        <li><b>RAID 1</b> ghi mỗi khối lên hai đĩa. Một nửa dung lượng dùng cho bản sao.</li>
        <li><b>RAID 5</b> giữ một khối <b>chẵn lẻ</b> (parity) cho mỗi dải, là XOR theo bit của các khối còn lại. Dung lượng của một đĩa mua được sự bảo vệ trước hỏng một đĩa bất kỳ.</li>
      </ul>
      <p>XOR là thứ làm nó hoạt động. Với một dải gồm ba khối dữ liệu (mỗi khối 4 bit cho gọn):</p>
      ${tbl(['', "đĩa 0", "đĩa 1", "đĩa 2", 'parity'], [['bits', ...M.PBYTES.map(M.bits), M.bits(M.PARITY)]])}
      <p>Nếu đĩa 1 chết, XOR các đĩa còn lại: ${M.bits(M.PBYTES[0])} ⊕ ${M.bits(M.PBYTES[2])} ⊕ ${M.bits(M.PARITY)} = ${M.bits(M.PBYTES[0] ^ M.PBYTES[2] ^ M.PARITY)}, chính là khối bị mất. Khối chẵn lẻ chuyển từ đĩa này sang đĩa khác theo từng dải (trong hình) để không đĩa nào phải chịu mọi lần ghi chẵn lẻ.</p>
      <p>Cái giá là các lần ghi nhỏ: đổi một khối nghĩa là đọc giá trị cũ của nó và chẵn lẻ cũ, rồi ghi cả hai, 4 thao tác đĩa cho 1 lần ghi. Và RAID không phải bản sao lưu: một tệp bị xóa là bị xóa trên mọi đĩa cùng lúc.</p>
    `,
    cam: { target: [ST.raid + 0.4, 2.4, 0], az: -6, el: 16, dist: 34 }, lit: 'p_disks', look: {}, scene: 'sc_raid',
    fig: "RAID 5 mất một đĩa",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  p_platter: { text: "Đĩa từ quay với tốc độ không đổi; cung từ cần đọc (màu đỏ) phải quay tới dưới đầu đọc.", facts: () => [['speed', `${n(M.RPM)} RPM`], ["một vòng", `${ms(M.ROT)} ms`], ["thời gian chờ trung bình", `${ms(M.HALF)} ms`]] },
  p_arm: { text: "Một lần đọc ngẫu nhiên: dịch chuyển, chờ quay, rồi truyền, bước này rất nhỏ so với hai bước kia.", facts: s => [['now', M.diskAt(at(s, 'k_disk')).phase], ["dịch chuyển điển hình", `${M.SEEK} ms`]] },
  p_dirs: { text: "Mỗi thư mục là một bảng các tên và số inode.", facts: () => M.DIRS.map((d, i) => [M.PATH[i], `inode ${M.INUM[i]}`]) },
  p_inodes: { text: "Một inode: kích thước, chủ sở hữu, thời gian và các con trỏ khối của tệp, nhưng không có tên.", facts: s => { const k = M.pathAt(at(s, 'k_path')).k; return [["số lần đọc đến giờ", k], ["để tới được tệp", M.READS.length]]; } },
  p_ptrs: { text: "15 con trỏ của inode: 12 trực tiếp, rồi gián tiếp đơn, kép và ba.", facts: () => [['direct', M.DIRECT], ["con trỏ mỗi khối", n(M.PER)]] },
  p_iblocks: { text: "Khối gián tiếp: các khối đầy con trỏ.", facts: s => { const l = M.LOCS[M.inodeAt(at(s, 'k_inode')).i]; return [['byte', n(M.OFFS[M.inodeAt(at(s, 'k_inode')).i])], ["con trỏ nào", l.label], ['reads', l.reads]]; } },
  p_regions: { text: "64 khối của đĩa: siêu khối, hai bitmap, bảng inode, rồi dữ liệu.", facts: () => M.REGIONS.map(([, nm, a, b]) => [nm, b - a]) },
  p_writes: { text: "Một lần nối thêm chạm tới ba nơi: bitmap dữ liệu, inode và khối dữ liệu mới.", facts: () => M.APPEND.map(([w, b]) => [w, `block ${b}`]) },
  p_journal: { text: "Nhật ký: giao dịch được ghi vào đây trước, và được commit bằng TxE.", facts: s => [['step', M.journalAt(at(s, 'k_journal')).step]] },
  p_home: { text: "Vị trí thật của các khối, chỉ được ghi sau khi commit (checkpoint).", facts: s => [['checkpointed', `${M.journalAt(at(s, 'k_journal')).cp} trên 3`]] },
  p_disks: { text: "Bốn đĩa trong RAID 5: dữ liệu chia dải qua các đĩa, một khối chẵn lẻ cho mỗi dải.", facts: () => [['usable', `${(M.NDISK - 1) * M.DISKTB} TB trên ${M.NDISK * M.DISKTB} TB`], ["có thể mất", "1 đĩa"]] },
  p_parity: { text: "Chẵn lẻ: XOR của các khối dữ liệu trong dải. XOR các đĩa còn lại để dựng lại khối bị mất.", facts: () => [['data', M.PBYTES.map(M.bits).join(' ⊕ ')], ['parity', M.bits(M.PARITY)]] },
};
