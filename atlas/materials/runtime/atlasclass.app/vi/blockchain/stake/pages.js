// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every count, bound and duration comes from model.js (the proposers are drawn there for real).
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const n0 = v => v.toLocaleString('en-US');
const pc = (v, d = 1) => `${(100 * v).toFixed(d)}%`;
const at = (s, k) => M.T(s, k);

export const PAGES = [
  {
    kicker: "Chương 5", title: "Bằng chứng cổ phần", sub: "sự đồng thuận được mua bằng một khoản đặt cọc",
    body: `
      <p class="lede">Bằng chứng công việc làm cho phiếu bầu tốn điện. <b>Bằng chứng cổ phần</b> làm cho chúng tốn tiền bị khóa lại và có thể bị lấy đi: một người xác thực đặt cọc coin (<b>cổ phần</b> của họ) và được chọn đề xuất khối theo tỉ lệ với nó.</p>
      <p>Hình chọn một người đề xuất cho mỗi trong ${M.SLOTS} slot bằng cách băm số hiệu slot với một seed ngẫu nhiên chung và xem kết quả rơi vào khoảng cổ phần của ai. Người xác thực 6 giữ ${M.STAKES[5]} trong ${M.TOTAL} ETH được stake (${pc(M.STAKES[5] / M.TOTAL, 2)}), nên phần công bằng của nó là ${(M.SLOTS * M.STAKES[5] / M.TOTAL).toFixed(0)} slot; nó được chọn ${M.COUNTS[5]} lần.</p>
      <p>Mọi nút đều lặp lại được phép chọn, nên mọi người đồng ý về người đề xuất kế tiếp. Ethereum trộn thêm tính ngẫu nhiên mới mỗi epoch (RANDAO) để thứ tự không thể biết trước từ xa.</p>
      <p>Chọn người đề xuất là phần dễ. Phần còn lại của chương là cách một tập người xác thực, trong đó có thể có người không trung thực, đồng ý về một chuỗi: khả năng chịu lỗi (5.1), nhóm biểu quyết (5.2), các vòng bỏ phiếu (5.3), tính chung cuộc của Ethereum (5.4), phạt cắt giảm (5.5) và The Merge (5.6).</p>`,
    cam: { target: [ST.select - 3, 3, 0], az: -4, el: 18, dist: 64 }, lit: 'counts', look: {}, scene: 'select',
    fig: "Người đề xuất được chọn theo cổ phần",
  },
  {
    kicker: '5.1', title: "Khả năng chịu lỗi Byzantine", sub: "đồng thuận khi một số nút nói dối",
    body: `
      <p class="lede">Một nút bị sập thì chỉ im lặng. Một nút <b>Byzantine</b> có thể làm bất cứ điều gì: nói dối, gửi giá trị khác nhau cho các nút khác nhau, hoặc thông đồng. Tên này lấy từ bài báo năm 1982 của Lamport, Shostak và Pease về các vị tướng phải đồng ý một kế hoạch khi có kẻ phản bội.</p>
      <p>Kết quả của họ: với <i>f</i> nút Byzantine, sự đồng thuận chỉ khả thi nếu có ít nhất</p>
      <div class="eq">${tex(String.raw`n \ge 3f + 1`)}</div>
      <p>nút tổng cộng. Trong hình, ${M.BFT_N} nút chịu được ${M.BFT_F} kẻ nói dối. Kẻ nói dối gửi A cho một số nút và B cho các nút khác, nhưng mỗi nút trung thực nghe A từ các nút trung thực còn lại và theo đa số.</p>
      ${tbl(["số nút n", "số kẻ nói dối chịu được f", 'quorum'], M.NTABLE.slice(0, 3).map(([n, f, q]) => [n, f, q]))}
      <p>Một <b>nhóm biểu quyết</b> (quorum), số phiếu khớp cần có để hành động, là 2<i>f</i> + 1. Các chuỗi bằng chứng cổ phần đếm cổ phần, không đếm nút: an toàn khi dưới một phần ba cổ phần là Byzantine.</p>`,
    cam: { target: [ST.bft - 2, 1.6, 0], az: -4, el: 40, dist: 50 }, lit: 'traitor', look: {}, scene: 'bft',
    fig: "Một kẻ nói dối trong bốn nút",
  },
  {
    kicker: '5.2', title: "Các nhóm biểu quyết chồng lên nhau", sub: "vì sao hai phần ba là con số kỳ diệu",
    body: `
      <p class="lede">Vì sao nhóm biểu quyết là 2<i>f</i> + 1? Vì hai nhóm bất kỳ phải có chung một nút trung thực, nên chúng không bao giờ phê chuẩn hai khối mâu thuẫn.</p>
      <p>Hai nhóm cỡ <i>q</i> trong <i>n</i> có chung ít nhất 2<i>q</i> − <i>n</i> thành viên. Với <i>n</i> = ${M.QN} và <i>q</i> = ${M.QQ}, con số đó là ${M.minOverlap(M.QN)} = <i>f</i> + 1. Nhiều nhất <i>f</i> = ${M.QF} trong số đó là Byzantine, nên ít nhất một người xác thực trung thực đã ký cả hai, và một người xác thực trung thực không bao giờ ký hai khối mâu thuẫn.</p>
      <div class="eq">${tex(String.raw`2(2f+1) - (3f+1) = f + 1`)}</div>
      <p>Với một nhóm biểu quyết nhỏ hơn, phần chung có thể toàn là Byzantine, và hai nửa của mạng có thể mỗi nửa chốt một khối khác nhau. Sự chia tách đó là một thất bại về <b>tính an toàn</b>.</p>
      <p>Cái giá là <b>tính sống còn</b>: nếu hơn <i>f</i> người xác thực ngoại tuyến, không nhóm nào hình thành và chuỗi ngừng chốt cho đến khi họ trở lại. Các hệ BFT chọn dừng lại thay vì phân nhánh.</p>`,
    cam: { target: [ST.overlap - 1.5, 1, 1], az: -4, el: 52, dist: 56 }, lit: 'both', look: {}, scene: 'overlap',
    fig: "Hai nhóm biểu quyết, một phần chung",
  },
  {
    kicker: '5.3', title: "Các vòng bỏ phiếu", sub: "đề xuất, chuẩn bị, cam kết",
    body: `
      <p class="lede">Các giao thức BFT cổ điển như PBFT (Castro và Liskov, 1999) và Tendermint (2014) đồng thuận cho từng khối qua các vòng bỏ phiếu.</p>
      <p>Một <b>người dẫn đầu</b> đề xuất một khối. Ở <b>chuẩn bị</b>, mỗi người xác thực báo cho tất cả những người khác rằng mình đã thấy khối đó; khi có một nhóm biểu quyết các thông điệp khớp nhau, nó biết các người xác thực trung thực đã thấy cùng một khối. Ở <b>cam kết</b>, mỗi người báo cho tất cả những người khác rằng mình sẵn sàng; khi có một nhóm biểu quyết các thông điệp đó, nó cam kết. Khối khi đó là <b>chung cuộc</b>: không phân nhánh nào hoàn tác được nó.</p>
      <p>Hình đếm các thông điệp cho ${M.RN} người xác thực: ${M.PHASES.map(([p, k]) => `${k} to ${p}`).join(', ')}, tổng cộng ${M.MSGS}. Các pha tất cả-đến-tất cả tăng theo <i>n</i><sup>2</sup>: 100 người xác thực sẽ cần ${n0(M.msgs(100))} thông điệp mỗi khối.</p>
      <p>Nếu người dẫn đầu bị lỗi hoặc im lặng, một lần hết thời gian chờ kích hoạt <b>đổi view</b> sang người dẫn đầu kế tiếp. Bằng chứng công việc không có vòng và không có thời điểm chung cuộc, chỉ có số xác nhận tăng dần; tính chung cuộc của BFT là tức thì nhưng giới hạn số người xác thực có thể bỏ phiếu cho mỗi khối.</p>`,
    cam: { target: [ST.rounds, 0.2, 0.4], az: 0, el: 62, dist: 60 }, lit: 'prepare', look: {}, scene: 'rounds',
    fig: "Các thông điệp trong một vòng",
  },
  {
    kicker: '5.4', title: "Tính chung cuộc của Ethereum", sub: "slot, epoch và checkpoint",
    body: `
      <p class="lede">Ethereum có quá nhiều người xác thực để tất cả đều bỏ phiếu cho mỗi khối. Vì vậy nó chia thời gian ra và rải các phiếu bầu.</p>
      <p>Thời gian chạy theo các <b>slot</b> dài ${M.SLOT_S} giây; mỗi slot có một người đề xuất được chọn ngẫu nhiên. ${M.EPOCH_SLOTS} slot tạo thành một <b>epoch</b> dài ${M.EPOCH_S} giây (${M.EPOCH_MIN} phút), và mỗi người xác thực đang hoạt động bỏ phiếu một lần mỗi epoch.</p>
      <p>Slot đầu tiên của mỗi epoch là một <b>checkpoint</b>. Khi các người xác thực nắm hai phần ba cổ phần bỏ phiếu cho nó, nó được <b>chứng thực</b>; khi checkpoint kế tiếp cũng được chứng thực, cái đầu được <b>chốt</b>. Việc đó mất khoảng ${M.FINAL_EPOCHS} epoch, ${M.FINAL_MIN} phút.</p>
      <p>Giữa các checkpoint đã chốt, một quy tắc chọn nhánh (LMD GHOST) chọn đầu chuỗi từ các phiếu mới nhất, nên các khối vẫn đến mỗi slot. Sự pha trộn này, gọi là Gasper, có các khối đều đặn của giao thức chuỗi dài nhất và tính chung cuộc của BFT.</p>`,
    cam: { target: [ST.epochs + 1, 0.4, 0.4], az: 0, el: 54, dist: 70 }, lit: 'checkpoints', look: {}, scene: 'epochs',
    fig: "Các epoch 32 slot, checkpoint đã chốt",
  },
  {
    kicker: '5.5', title: "Phạt cắt giảm", sub: "cổ phần có thể bị lấy đi",
    body: `
      <p class="lede">Một nút Byzantine trong bằng chứng công việc chỉ lãng phí điện. Trong bằng chứng cổ phần, một người xác thực ký hai thông điệp mâu thuẫn sẽ bị <b>phạt cắt giảm</b> (slash): một phần tiền đặt cọc của nó bị hủy và nó bị buộc rời đi.</p>
      <p>Hai hành vi bị phạt: đề xuất hai khối khác nhau cho một slot, và chứng thực theo cách mâu thuẫn với một phiếu trước đó (bỏ phiếu hai lần, hoặc một phiếu bao quanh một phiếu khác). Cả hai đều được chứng minh bằng chính chữ ký của người xác thực, nên ai cũng có thể nộp bằng chứng.</p>
      <p>Trong hình, các checkpoint mâu thuẫn A và B mỗi cái có ${M.SQ} trên ${M.SN} phiếu. Chúng chồng lên nhau ở ${M.SBOTH.length} người xác thực, một phần ba, và mỗi người trong số đó đã ký cả hai. Đây là <b>tính an toàn có thể truy trách nhiệm</b>: hai checkpoint đã chốt mâu thuẫn cần ít nhất một phần ba cổ phần vi phạm luật theo cách chứng minh được.</p>
      <p>Một người xác thực bị phạt chờ ${n0(M.SLASH_EPOCHS)} epoch (khoảng ${M.SLASH_DAYS.toFixed(0)} ngày) để thoát, và mức phạt tăng theo số người khác bị phạt trong giai đoạn đó: ${M.MULT} × tỉ lệ của họ trên tổng cổ phần. Nếu một phần ba bị phạt cùng nhau, họ mất gần như tất cả. Kích hoạt một người xác thực cần ${M.MIN_DEPOSIT} ETH; từ 2025 một người có thể giữ tới ${n0(M.MAX_EFFECTIVE)}.</p>`,
    cam: { target: [ST.slash, 1, 0], az: -4, el: 40, dist: 58 }, lit: 'slashed', look: {}, scene: 'slash',
    fig: "Một phần ba cổ phần đã ký cả hai",
  },
  {
    kicker: '5.6', title: "The Merge", sub: "từ bằng chứng công việc sang bằng chứng cổ phần",
    body: `
      <p class="lede">Ethereum ra mắt năm 2015 với bằng chứng công việc. Vào ${M.MERGE} nó chuyển sang bằng chứng cổ phần mà không dừng lại: các khối sau khi chuyển tiếp nối từ cùng một chuỗi, với cùng tài khoản và lịch sử.</p>
      <p>Một beacon chain bằng chứng cổ phần đã chạy song song từ tháng 12 năm 2020. Tại The Merge, các khối của chuỗi cũ ngừng được đào và bắt đầu được đề xuất bởi những người xác thực của beacon chain, mỗi slot ${M.SLOT_S} giây một khối.</p>
      <p>Ethereum Foundation ước tính việc chuyển đổi cắt giảm mức tiêu thụ năng lượng của mạng khoảng ${M.ENERGY_CUT}%: xác thực chỉ cần một máy tính thông thường, không cần cả kho phần cứng đào.</p>
      <p>Bằng chứng cổ phần có những vấn đề riêng. Các khóa cũ không còn được stake thì dùng sai chẳng tốn gì, nên một nút đã ngoại tuyến nhiều tháng nên bắt đầu từ một checkpoint gần đây mà nó tin cậy (<b>chủ quan yếu</b>). Và cổ phần có xu hướng dồn vào các dịch vụ staking lớn, làm dấy lên câu hỏi việc xác thực thực sự phi tập trung đến đâu.</p>`,
    cam: { target: [ST.merge + 4, 0.8, 0], az: -4, el: 30, dist: 84 }, lit: 'merge', look: {}, scene: 'merge',
    fig: "Các khối được đào, rồi các slot được xác thực",
  },
];

export const PLATES = {
  validators: { text: "Người xác thực: mỗi người đã khóa một khoản đặt cọc. Mỗi đồng coin ở đây là 32 ETH.", facts: () => M.STAKES.map((s, i) => [`validator ${i + 1}`, `${s} ETH`]) },
  counts: { text: "Mỗi người xác thực được chọn đề xuất bao nhiêu slot.", facts: s => { const c = M.countTo(M.selectAt(at(s, 'select')).n); return c.map((k, i) => [`validator ${i + 1}`, k]); } },
  fair: { text: "Phần công bằng: số slot × cổ phần ÷ tổng cổ phần.", facts: s => { const n = M.selectAt(at(s, 'select')).n; return M.STAKES.map((sk, i) => [`validator ${i + 1}`, (n * sk / M.TOTAL).toFixed(1)]); } },
  proposer: { text: "Người đề xuất của slot này: SHA-256 của seed và số hiệu slot, theo modulo tổng cổ phần.", facts: s => { const n = M.selectAt(at(s, 'select')).n; return [['slot', n], ['validator', M.PICKS[n - 1] + 1]]; } },
  honest: { text: "Các nút trung thực gửi cùng một giá trị cho mọi người và theo đa số những gì chúng nghe được.", facts: () => [['nodes', M.BFT_N], ["số kẻ nói dối chịu được", M.BFT_F]] },
  traitor: { text: "Một nút Byzantine: ở đây nó báo A cho một số nút và B cho các nút khác.", facts: () => [['bound', "n ≥ 3f + 1"]] },
  messages: { text: "Mỗi nút gửi giá trị của mình cho ba nút còn lại.", facts: () => [['messages', M.BFT_N * (M.BFT_N - 1)]] },
  ring: { text: `${M.QN} người xác thực, nhiều nhất ${M.QF} người là Byzantine.`, facts: () => [['n', M.QN], ['f', M.QF], ['quorum', M.QQ]] },
  quorumA: { text: "Một nhóm biểu quyết ký khối A.", facts: () => [['size', M.QQ]] },
  quorumB: { text: "Một nhóm biểu quyết ký một khối B mâu thuẫn.", facts: () => [['size', M.QQ]] },
  both: { text: "Những người xác thực có trong cả hai nhóm: ít nhất f + 1, nên ít nhất một người trung thực.", facts: () => [['overlap', M.QBOTH.length], ["Byzantine nhiều nhất", M.QF]] },
  lines: { text: "Mỗi người xác thực một dòng; thời gian chạy từ trái sang phải. Người xác thực 1 dẫn đầu vòng này.", facts: () => [['validators', M.RN]] },
  propose: { text: "Người dẫn đầu gửi khối của mình cho mọi người.", facts: () => [['messages', M.PHASES[0][1]]] },
  prepare: { text: "Mọi người báo cho mọi người biết mình đã thấy khối nào.", facts: () => [['messages', M.PHASES[1][1]]] },
  commit: { text: "Mọi người báo cho mọi người biết mình sẵn sàng cam kết. Một nhóm biểu quyết các thông điệp này làm khối trở thành chung cuộc.", facts: () => [['messages', M.PHASES[2][1]], ["tổng của vòng", M.MSGS]] },
  slots: { text: `Các slot ${M.SLOT_S} giây, ${M.EPOCH_SLOTS} slot mỗi epoch.`, facts: s => { const k = Math.floor(M.epochsAt(at(s, 'epochs')).slot); return [['slot', k], ['epoch', Math.floor(k / M.EPOCH_SLOTS) + 1]]; } },
  checkpoints: { text: "Checkpoint: được chứng thực với hai phần ba cổ phần, được chốt khi cái kế tiếp được chứng thực.", facts: s => { const k = M.epochsAt(at(s, 'epochs')).slot; return Array.from({ length: M.NEP }, (_, e) => [`epoch ${e + 1}`, M.status(e, k)]); } },
  stakers: { text: "Người xác thực có cổ phần bằng nhau.", facts: () => [['validators', M.SN], ['two-thirds', M.SQ]] },
  checkA: { text: "Checkpoint A, với hai phần ba số phiếu.", facts: () => [['votes', M.SQ]] },
  checkB: { text: "Checkpoint B, mâu thuẫn với A, cũng với hai phần ba.", facts: () => [['votes', M.SQ]] },
  slashed: { text: "Những người xác thực đã ký cả hai: chắc chắn không trung thực, bị phạt cắt giảm.", facts: () => [['slashed', `${M.SBOTH.length} of ${M.SN}`], ["phạt theo tương quan", pc(M.corr(M.SBOTH.length / M.SN), 0)]] },
  powchain: { text: "Các khối được đào bằng bằng chứng công việc, như Ethereum chạy từ 2015.", facts: () => [['until', M.MERGE]] },
  poschain: { text: "Các khối do người xác thực đề xuất, mỗi slot một khối.", facts: () => [['slot', `${M.SLOT_S} s`]] },
  merge: { text: `The Merge, ${M.MERGE}: cùng một chuỗi, nay được đồng thuận bằng cổ phần.`, facts: () => [["năng lượng tiết kiệm", `khoảng ${M.ENERGY_CUT}%`]] },
};
