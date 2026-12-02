// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${s}</code>`;
const pct = x => `${+(x * 100).toFixed(1)}%`;
const sh = a => '0x' + a.toString(16).toUpperCase().padStart(2, '0');
const kinds = sim => sim.steps.map(s => (s.kind === 'hit' ? 'hit' : s.kind === 'compulsory' ? "miss bắt buộc" : "miss xung đột"));

export const PAGES = [
  {
    kicker: "Chương 7", title: "Bộ nhớ đệm và bộ nhớ", sub: "hệ thống phân cấp bộ nhớ",
    body: `
      <p class="lede">Đường ống ở Chương 6 muốn có một lệnh mới và có thể một từ dữ liệu mới mỗi chu kỳ, ít hơn nhiều so với một nano giây. Bộ nhớ chính mất khoảng một trăm lần thời gian đó để trả lời.</p>
      <p>Không có công nghệ nào vừa lớn vừa nhanh. Các bộ nhớ nhỏ xây ngay trên chip bộ xử lý (SRAM) thì nhanh; các bộ nhớ lớn (DRAM, flash) thì chậm và rẻ trên mỗi byte. Vì vậy máy tính dùng một <b>hệ thống phân cấp</b>: vài thanh ghi, rồi nhiều mức <b>bộ nhớ đệm</b>, rồi bộ nhớ chính, rồi bộ lưu trữ.</p>
      ${tbl(['level', 'latency', 'size'], M.LEVELS.map(([n, l, s]) => [n, l, s]))}
      <p>Đây là các con số tròn điển hình cho một bộ xử lý máy tính để bàn hiện nay; các linh kiện thật có khác nhau. Mục tiêu là làm cho bộ nhớ trông lớn như tầng dưới cùng và gần nhanh như tầng trên cùng. Cách này hiệu quả vì chương trình không truy cập bộ nhớ một cách ngẫu nhiên.</p>`,
    cam: { target: [ST.hier, 0.8, 0], az: 0, el: 4, dist: 54 }, lit: 'levels', look: {}, scene: 'hier',
    fig: "Từ nhỏ và nhanh đến lớn và chậm",
  },
  {
    kicker: '7.1', title: "Tính cục bộ", sub: "vì sao bộ nhớ đệm hiệu quả",
    body: `
      <p class="lede">Chương trình thể hiện hai loại <b>tính cục bộ</b>:</p>
      <ul><li><b>Theo thời gian</b>: thứ vừa dùng bây giờ có khả năng sẽ được dùng lại sớm (các lệnh của một vòng lặp, một tổng đang chạy).</li>
      <li><b>Theo không gian</b>: thứ nằm gần nó có khả năng sẽ được dùng sớm (lệnh kế tiếp, phần tử kế tiếp của một mảng).</li></ul>
      <p>Bộ nhớ đệm khai thác cả hai. Nó giữ dữ liệu vừa dùng (theo thời gian), và khi miss nó lấy về cả một <b>khối</b> (hay dòng) các byte lân cận, không chỉ một từ (theo không gian).</p>
      <p>Hình cộng một mảng ${M.ARR_N} từ qua một bộ nhớ đệm có khối ${M.WORDS_PER_BLOCK} từ. Đọc ${c('a[0]')} bị miss và nạp ${c('a[0..3]')}; ba lần đọc tiếp theo là hit. Tổng cộng, ${M.LOC_MISSES} lần miss trong ${M.ARR_N} lần đọc, tỉ lệ hit ${pct(M.LOC_HIT)}, dù chương trình không bao giờ đọc một từ nào hai lần. Bộ nhớ đệm thật dùng khối 64 byte, tức 16 từ.</p>`,
    cam: { target: [ST.locality, 0.0, 0], az: 0, el: 4, dist: 56 }, lit: 'array', look: {}, scene: 'locality',
    fig: "Một lần miss cho mỗi khối",
  },
  {
    kicker: '7.2', title: "Tìm dữ liệu trong bộ nhớ đệm", sub: "tag, index, offset",
    body: `
      <p class="lede">Một bộ nhớ đệm chứa bản sao của vài khối bộ nhớ. Cho một địa chỉ, nó biết tìm ở đâu và có dữ liệu hay không bằng cách nào?</p>
      <p>Bộ nhớ đệm <b>ánh xạ trực tiếp</b> cho mỗi khối đúng một chỗ, gọi là <b>tập</b> của nó. Địa chỉ được cắt thành ba trường:</p>
      <ul><li><b>offset</b>: byte nào trong khối. Khối ${M.BLOCK} byte cần log<sub>2</sub> ${M.BLOCK} = ${M.OFF_BITS} bit.</li>
      <li><b>index</b>: tập nào. ${M.SETS} tập cần ${M.IDX_BITS} bit.</li>
      <li><b>tag</b>: ${M.TAG_BITS} bit còn lại, được lưu cùng khối, để phân biệt mọi địa chỉ dùng chung một tập.</li></ul>
      <p>Với ${c(M.hex(M.ADDR))}: offset ${M.SPLIT.off}, index ${M.SPLIT.idx}, tag ${M.SPLIT.tag}. Bộ nhớ đệm đọc tập ${M.SPLIT.idx}; nếu <b>bit hợp lệ</b> của nó là 1 và tag đã lưu bằng ${M.SPLIT.tag}, đó là một lần <b>hit</b> và byte ${M.SPLIT.off} của khối là dữ liệu cần tìm. Nếu không, đó là một lần <b>miss</b>: lấy khối từ mức kế tiếp, lưu nó cùng tag mới, rồi tiếp tục.</p>
      <p>Bộ nhớ đệm này chứa ${M.SETS} × ${M.BLOCK} = ${M.CAP} byte. Bộ nhớ đệm L1 thật lớn hơn hàng trăm lần, nhưng tìm dữ liệu theo cùng cách.</p>`,
    cam: { target: [ST.split, 1.6, 0], az: 0, el: 4, dist: 48 }, lit: 'addr', look: {}, scene: 'split',
    fig: "Địa chỉ trỏ đến đâu",
  },
  {
    kicker: '7.3', title: "Hit và miss", sub: "một bộ nhớ đệm ánh xạ trực tiếp đang hoạt động",
    body: `
      <p class="lede">Hãy theo dõi một bộ nhớ đệm ánh xạ trực tiếp nhỏ xíu với bốn khối một từ qua tám lệnh load. Với khối 4 byte và 4 tập, tập là (địa chỉ ÷ 4) mod 4.</p>
      ${tbl(['load', 'set', 'result'], M.DM.steps.map((s, i) => [sh(s.a), s.set, kinds(M.DM)[i]]))}
      <p>Miss có nhiều loại. Miss <b>bắt buộc</b> là lần chạm đầu tiên vào một khối: không thể tránh. Miss <b>xung đột</b> xảy ra vì hai khối tranh một tập: ${c('0x00')} và ${c('0x10')} đều ánh xạ vào tập 0 và liên tục đẩy nhau ra, dù tập 2 và 3 gần như trống. (Loại thứ ba, miss <b>dung lượng</b>, đến từ một tập làm việc lớn hơn cả bộ nhớ đệm.)</p>
      <p>Kết quả: ${M.DM.hits} lần hit trong ${M.TRACE.length}, với ${M.DM.conflicts} lần miss xung đột.</p>`,
    cam: { target: [ST.dm - 2.2, 0.4, 0], az: 0, el: 4, dist: 46 }, lit: 'c_dm', look: {}, scene: 'dm',
    fig: "Tám lệnh load, bốn tập",
  },
  {
    kicker: '7.4', title: "Tính kết hợp", sub: "nhiều hơn một chỗ cho một khối",
    body: `
      <p class="lede">Bộ nhớ đệm <b>kết hợp theo tập</b> cho một khối vào bất kỳ <b>đường</b> nào trong tập của nó. Cũng bốn khối đó nhưng chia thành hai tập, mỗi tập hai đường: tập bây giờ là (địa chỉ ÷ 4) mod 2.</p>
      <p>Khi một tập đầy, bộ nhớ đệm phải chọn một khối để loại. <b>LRU</b> (ít được dùng gần đây nhất) loại khối không được chạm đến lâu nhất, dựa vào tính cục bộ theo thời gian.</p>
      ${tbl(['load', 'set', 'result'], M.SA.steps.map((s, i) => [sh(s.a), s.set, kinds(M.SA)[i]]))}
      <p>Bây giờ ${c('0x00')} và ${c('0x10')} chung tập 0 một cách yên ổn: ${M.SA.hits} lần hit thay vì ${M.DM.hits}, và không có miss xung đột. Chỉ lệnh load cuối cùng, đến một khối thứ tư trong tập 0, mới loại một khối nào đó.</p>
      <p>Cái giá: mỗi lần tra cứu so sánh tag với mọi đường song song, tốn thêm phần cứng và một chút thời gian. Bộ nhớ đệm <b>kết hợp đầy đủ</b>, một tập chứa tất cả, không có miss xung đột nào nhưng chỉ thực tế khi nhỏ. Bộ nhớ đệm L1 thường là 4 đến 12 đường.</p>`,
    cam: { target: [ST.assoc - 1.6, 0.4, 0], az: 0, el: 4, dist: 46 }, lit: 'c_assoc', look: {}, scene: 'assoc',
    fig: "Cùng các lệnh load, hai đường",
  },
  {
    kicker: '7.5', title: "Thời gian truy cập bộ nhớ trung bình", sub: "cái giá của các lần miss",
    body: `
      <p class="lede">Bộ nhớ trông nhanh đến đâu qua một bộ nhớ đệm? Mọi lần truy cập đều trả thời gian hit, còn các lần miss trả thêm <b>phạt miss</b>:</p>
      <p><b>AMAT = thời gian hit + tỉ lệ miss × phạt miss</b></p>
      <p>Với các con số giả định, một L1 1 chu kỳ, tỉ lệ miss ${pct(M.A1.miss)} và chuyến đến bộ nhớ chính mất ${M.A1.penalty} chu kỳ: AMAT = ${M.A1.hit} + ${M.A1.miss} × ${M.A1.penalty} = <b>${M.AMAT1} chu kỳ</b>. Tỉ lệ hit 95% vẫn khiến bộ nhớ chậm hơn bộ nhớ đệm sáu lần.</p>
      <p>Cách khắc phục là thêm một mức nữa. Thêm một L2 có thời gian hit ${M.A2.l2hit} chu kỳ và miss ${pct(M.A2.l2miss)} số truy cập đến nó. Phạt miss của L1 trở thành AMAT của chính L2: ${M.A2.l2hit} + ${M.A2.l2miss} × ${M.A1.penalty} = ${M.L2_TIME} chu kỳ. Vậy</p>
      <p>AMAT = ${M.A1.hit} + ${M.A1.miss} × ${M.L2_TIME} = <b>${M.AMAT2} chu kỳ</b>.</p>
      <p>Mỗi mức bắt được phần lớn những gì mức trên bỏ lỡ, đó là lý do bộ xử lý có ba mức.</p>`,
    cam: { target: [ST.amat + 1.2, 0.2, 0], az: 0, el: 4, dist: 46 }, lit: 'amat1', look: {}, scene: 'amat',
    fig: "Một mức so với hai mức",
  },
  {
    kicker: '7.6', title: "Ghi", sub: "ghi xuyên và ghi lùi",
    body: `
      <p class="lede">Một lệnh store thay đổi bản sao của khối trong bộ nhớ đệm. Khi nào bộ nhớ chính biết?</p>
      <p><b>Ghi xuyên</b>: mỗi lệnh store cũng ghi vào bộ nhớ. Đơn giản, và bộ nhớ luôn được cập nhật, nhưng ${M.STORES} lệnh store vào một khối nghĩa là ${M.WT_WRITES} lần ghi bộ nhớ chậm. Một <b>bộ đệm ghi</b> nhỏ cho phép bộ xử lý tiếp tục trong khi chúng được xả dần.</p>
      <p><b>Ghi lùi</b>: lệnh store chỉ thay đổi bộ nhớ đệm và đặt <b>bit bẩn</b> của khối. Bộ nhớ được ghi một lần, khi khối bẩn bị loại: ${M.WB_WRITES} lần ghi cho cả ${M.STORES} lệnh store. Hầu hết bộ nhớ đệm hiện đại là ghi lùi.</p>
      <p>Với nhiều lõi, mỗi lõi có bộ nhớ đệm riêng, bộ nhớ đệm ghi lùi gây ra một vấn đề mới: một lõi khác có thể giữ bản sao đã cũ. Các giao thức <b>nhất quán bộ nhớ đệm</b> (như MESI) theo dõi bộ nhớ đệm nào giữ từng khối và vô hiệu hóa bản sao của các bộ nhớ khác trước khi ghi.</p>`,
    cam: { target: [ST.writes, 0.8, 0], az: 0, el: 4, dist: 44 }, lit: 'wb', look: {}, scene: 'writes',
    fig: "Mười lệnh store",
  },
  {
    kicker: '7.7', title: "Bộ nhớ ảo", sub: "mỗi chương trình một không gian địa chỉ riêng",
    body: `
      <p class="lede">Mỗi chương trình được biên dịch như thể nó có toàn bộ bộ nhớ cho riêng mình. <b>Bộ nhớ ảo</b> biến điều đó thành sự thật: các địa chỉ <b>ảo</b> của mỗi chương trình được dịch thành các địa chỉ <b>vật lý</b> trong bộ nhớ chính.</p>
      <p>Bộ nhớ được chia thành các <b>trang</b>, mỗi trang ${M.PAGE / 1024} KiB trong lược đồ Sv32 của RISC-V. ${M.PO_BITS} bit thấp của một địa chỉ (2<sup>${M.PO_BITS}</sup> = ${M.PAGE}) là offset trong trang và đi qua không đổi; ${M.VPN_BITS} bit cao là <b>số trang ảo</b>, được <b>bảng trang</b> ánh xạ thành số trang vật lý.</p>
      <p>${c(M.hex(M.VA))}: trang ${c(M.hex(M.VPN, 5))}, offset ${c(M.hex(M.PO, 3))}. Bảng ánh xạ trang đó thành ${c(M.hex(M.PPN, 5))} (giả định), cho ra ${c(M.hex(M.PA))}.</p>
      <p>Hệ điều hành điền các bảng, nên các chương trình được cô lập: một chương trình thậm chí không thể gọi tên bộ nhớ của chương trình khác. Một trang không có trong bộ nhớ gây ra một <b>lỗi trang</b>, và hệ điều hành nạp nó từ bộ lưu trữ. Một bảng phẳng cần 2<sup>${M.VPN_BITS}</sup> mục × ${M.PTE_BYTES} byte = ${M.FLAT_BYTES / 2 ** 20} MiB cho mỗi chương trình, nên Sv32 dùng ${M.PT_LEVELS} mức bảng ${M.PT_ENTRIES} mục, chỉ được xây ở nơi cần.</p>`,
    cam: { target: [ST.vm, 1.0, 0], az: 0, el: 4, dist: 46 }, lit: 'ptable', look: {}, scene: 'vm',
    fig: "Từ ảo sang vật lý",
  },
  {
    kicker: '7.8', title: "TLB", sub: "một bộ nhớ đệm cho các phép dịch",
    body: `
      <p class="lede">Bảng trang nằm trong bộ nhớ chính, nên dịch mọi địa chỉ sẽ thêm ${M.PT_LEVELS} lần đọc bộ nhớ cho mỗi lệnh load, store và nạp lệnh. Điều đó làm bộ nhớ đệm trở nên vô nghĩa.</p>
      <p>Cách khắc phục là thêm một bộ nhớ đệm nữa. <b>Bộ đệm tra cứu dịch địa chỉ</b> (TLB) giữ các phép dịch gần đây, từ số trang sang số trang. Nó nhỏ (từ hàng chục đến vài nghìn mục) và được kiểm tra ở mỗi lần truy cập, song song với bộ nhớ đệm L1.</p>
      <p>Vì một trang là ${M.PAGE} byte, tính cục bộ còn mạnh hơn với trang so với khối của bộ nhớ đệm: một vòng lặp qua một mảng chạm vào cùng một trang hàng nghìn lần. Trong hình, một TLB ${M.TLB_N} mục phục vụ một chuỗi ${M.PAGES_TRACE.length} lần truy cập vào bốn trang: ${M.TLB.hits} lần hit, và ${M.PAGES_TRACE.length - M.TLB.hits} lần miss là lần dùng đầu tiên của mỗi trang. Các chương trình thật có tỉ lệ hit TLB trên 99%.</p>
      <p>Khi TLB miss, phần cứng (hoặc hệ điều hành) duyệt bảng trang và nạp lại TLB. Các ý tưởng của chương này, lưu đệm và dịch địa chỉ, là điều giúp một bộ xử lý đường ống chạy hết tốc độ trước một bộ nhớ chậm hơn một trăm lần.</p>`,
    cam: { target: [ST.tlb, 0.4, 0], az: 0, el: 4, dist: 46 }, lit: 'tlbt', look: {}, scene: 'tlb',
    fig: "Bốn mục, mười hai lần truy cập",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  levels: { text: "Hệ thống phân cấp bộ nhớ (các con số điển hình).", facts: s => { const l = M.LEVELS[M.hierAt(at(s, 'hier')).k]; return [['level', l[0]], ['latency', l[1]], ['size', l[2]]]; } },
  array: { text: "Một mảng được cộng từng từ một.", facts: () => [['reads', M.ARR_N], ['misses', M.LOC_MISSES], ["tỉ lệ hit", pct(M.LOC_HIT)]] },
  blocks: { text: "Mỗi lần miss nạp cả một khối vào bộ nhớ đệm.", facts: () => [['block', `${M.WORDS_PER_BLOCK} words`]] },
  addr: { text: "Một địa chỉ được tách cho bộ nhớ đệm.", facts: () => [['tag', `${M.TAG_BITS} bit = ${M.SPLIT.tag}`], ['index', `${M.IDX_BITS} bit = ${M.SPLIT.idx}`], ['offset', `${M.OFF_BITS} bit = ${M.SPLIT.off}`]] },
  dmcache: { text: "Bộ nhớ đệm ánh xạ trực tiếp: bit hợp lệ, tag và dữ liệu trong mỗi tập.", facts: () => [['sets', M.SETS], ['block', `${M.BLOCK} bytes`], ['capacity', `${M.CAP} bytes`]] },
  c_dm: { text: "Ánh xạ trực tiếp: một chỗ cho mỗi khối.", facts: s => { const st = M.DM.steps[M.traceAt(at(s, 'dm'), 'dm').k]; return [['load', sh(st.a)], ['set', st.set], ['result', st.kind]]; } },
  c_assoc: { text: "Kết hợp theo tập hai đường với LRU.", facts: s => { const st = M.SA.steps[M.traceAt(at(s, 'assoc'), 'assoc').k]; return [['load', sh(st.a)], ['set', st.set], ['result', st.kind]]; } },
  amat1: { text: "Một mức bộ nhớ đệm.", facts: () => [["thời gian hit", M.A1.hit], ["tỉ lệ miss", M.A1.miss], ['penalty', M.A1.penalty], ['AMAT', M.AMAT1]] },
  amat2: { text: "Hai mức: phạt của L1 là thời gian truy cập của L2.", facts: () => [["thời gian L2", M.L2_TIME], ['AMAT', M.AMAT2]] },
  wt: { text: "Ghi xuyên: bộ nhớ được ghi ở mỗi lệnh store.", facts: () => [['stores', M.STORES], ["lần ghi bộ nhớ", M.WT_WRITES]] },
  wb: { text: "Ghi lùi: bộ nhớ được ghi khi một khối bẩn rời đi.", facts: () => [['stores', M.STORES], ["lần ghi bộ nhớ", M.WB_WRITES]] },
  va: { text: "Một địa chỉ ảo: số trang và offset.", facts: () => [['page', M.hex(M.VPN, 5)], ['offset', M.hex(M.PO, 3)]] },
  ptable: { text: "Bảng trang ánh xạ các trang ảo thành các trang vật lý.", facts: () => [["trang ảo", M.hex(M.VPN, 5)], ["trang vật lý", M.hex(M.PPN, 5)]] },
  pa: { text: "Địa chỉ vật lý: số trang mới, cùng offset.", facts: () => [['address', M.hex(M.PA)]] },
  vpns: { text: "Các số trang mà một chương trình dùng, theo thứ tự.", facts: () => [['accesses', M.PAGES_TRACE.length]] },
  tlbt: { text: "TLB: các phép dịch gần đây.", facts: s => { const st = M.TLB.steps[M.tlbAt(at(s, 'tlb')).k]; return [['page', M.hex(st.v, 3)], ['result', st.hit ? 'hit' : 'miss']]; } },
};
