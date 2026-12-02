// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, note = () => '') => `<pre class="code">${lines.map((l, i) => esc(l) + (note(i) ? `   <span class="c"># ${esc(note(i))}</span>` : '')).join('\n')}</pre>`;
const C = s => `<code>${esc(String(s))}</code>`;
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const list = a => `[${a.join(', ')}]`;
const f2 = x => x.toFixed(2);
const chains = M.CH_TABLE.map((c, b) => c.length ? `${b}: ${c.join(' → ')}` : '').filter(Boolean).join('; ');
const costTable = `<table class="data"><tr><th>α</th>${M.COST.map(c => `<th>${c.name}</th>`).join('')}</tr>${M.COST_A.map(a => `<tr><td>${a}</td>${M.COST.map(c => `<td>${f2(c.f(a))}</td>`).join('')}</tr>`).join('')}</table>`;
const sumMod = M.ANAGRAMS[0].sum % M.STR_M;

export const PAGES = [
  {
    kicker: "Chương 3", title: "Bảng băm", sub: "tìm một khóa mà không phải đi tìm",
    body: `
      <p class="lede">Một <b>bảng băm</b> lưu các khóa (và, trong một map, một giá trị đi kèm mỗi khóa) trong một mảng gồm <b>m ngăn</b>. Một <b>hàm băm</b> h biến một khóa thành chỉ số ngăn, nên tìm một khóa nghĩa là tính h(key) và nhìn vào một chỗ: thời gian <b>O(1) kỳ vọng</b> cho chèn, tìm và xóa.</p>
      <p>Hình chèn ${list(M.CH_KEYS)} vào ${M.CH_M} ngăn với h(k) = k mod ${M.CH_M}. Các khóa khác nhau có thể rơi vào cùng một ngăn, một <b>va chạm</b>: ${M.CH_KEYS[0]}, ${M.CH_TABLE[1][1]} và ${M.CH_TABLE[1][2]} đều dư 1. Ở đây mỗi ngăn giữ một <b>chuỗi</b>, một danh sách liên kết các khóa của nó: ${chains}.</p>
      <p>dict và set của Python, HashMap và HashSet của Java đều là bảng băm. Chương này nói về hàm băm (3.1), hai cách xử lý va chạm, xích (3.2) và địa chỉ mở (3.3–3.4), đổi kích thước (3.5), điều mà hệ số tải quyết định (3.6), và vì sao va chạm đến sớm hơn bạn đoán (3.7).</p>`,
    cam: cam([ST.cover + 0.2, 0.2, 0], 24), lit: 'hvTable', look: { p: 0 }, scene: 'cover',
    fig: "Các khóa được băm vào các ngăn có xích",
  },
  {
    kicker: '3.1', title: "Hàm băm", sub: "mọi khóa thành một chỉ số ngăn",
    body: `
      <p class="lede">Một <b>hàm băm</b> ánh xạ mọi khóa tới một chỉ số trong 0 … m − 1. Nó phải <b>tất định</b> (cùng một khóa luôn cho cùng một chỉ số) và nên nhanh và <b>rải đều các khóa</b> qua các ngăn.</p>
      <p>Với số nguyên, <b>phương pháp chia</b> h(k) = k mod m hoạt động tốt khi m là một số nguyên tố không gần một lũy thừa của 2. Khi m là lũy thừa của 2, k mod m chỉ giữ các bit thấp nhất của k, và các khóa chỉ khác nhau ở bit cao thì đều va chạm.</p>
      <p>Một xâu trước hết được biến thành một số. Một <b>băm đa thức</b> coi các ký tự của nó như các chữ số trong cơ số 31, tính theo quy tắc Horner:</p>
      ${pre(M.HASH)}
      <p>Với ${C(`"${M.STR}"`)}: h = ${M.SH.steps.map(s => s.h).join(', then ')}, và ${M.SH.h} mod ${M.STR_M} = ${M.SH.bucket}. String.hashCode của Java dùng cùng cơ số 31 (trong số học 32 bit có quay vòng).</p>
      <p>Nếu cộng các mã lại thì mọi từ đảo chữ sẽ có cùng một giá trị băm: ${M.ANAGRAMS.map(a => C(`"${a.s}"`)).join(', ')} đều có tổng ${M.ANAGRAMS[0].sum}, ngăn ${sumMod}. Đa thức gán cho mỗi vị trí một trọng số khác nhau; nó đưa ${C('"cab"')} vào ngăn ${M.ANAGRAMS[0].bucket} còn ${C('"abc"')} và ${C('"bca"')} vào ${M.ANAGRAMS[1].bucket}. Hai khóa đó vẫn va chạm: với số khóa khả dĩ nhiều hơn số ngăn, một số va chạm là không tránh được.</p>
      <p>Các hàm băm <b>mật mã</b> (SHA-256) đòi hỏi thêm một điều, rằng việc cố ý tìm va chạm là bất khả thi. Bảng băm không cần điều đó, và dùng các hàm nhanh hơn.</p>`,
    cam: cam([ST.string + 0.4, -1.4, 0], 31), lit: 'shH', look: { p: 1 }, scene: 'string',
    fig: "Băm một xâu, từng ký tự một",
  },
  {
    kicker: '3.2', title: "Xích riêng biệt", sub: "mỗi ngăn là một danh sách",
    body: `
      <p class="lede">Với <b>xích riêng biệt</b>, ngăn i giữ một danh sách mọi khóa có h(key) = i. Chèn thêm vào danh sách đó; tìm và xóa duyệt qua nó.</p>
      ${pre(M.SEARCH)}
      <p>Tìm ${M.CH_PROBES[0].k} băm vào ngăn ${M.CH_PROBES[0].bucket} và so sánh ${M.CH_PROBES[0].probes} khóa. Tìm ${M.CH_PROBES[1].k}, vốn không có, cũng rơi vào ngăn ${M.CH_PROBES[1].bucket} và phải duyệt cả chuỗi, ${M.CH_PROBES[1].probes} khóa, mới chắc chắn.</p>
      <p><b>Hệ số tải</b> là <b>α = n/m</b>, số khóa mỗi ngăn: ở đây ${M.CH_KEYS.length}/${M.CH_M} = ${f2(M.CH_KEYS.length / M.CH_M)}. Nếu hàm băm rải các khóa đều và độc lập, chuỗi trung bình có độ dài α, nên một lần tìm không thành công tốn Θ(1 + α) và một lần thành công tốn khoảng 1 + α/2 lần so sánh. Giữ α bị chặn bởi một hằng số, và mọi thao tác đều <b>O(1) kỳ vọng</b>.</p>
      <p>Trường hợp xấu nhất vẫn là Θ(n): nếu mọi khóa băm vào một ngăn, bảng là một danh sách liên kết. Xích chịu được α lớn hơn 1; nó chỉ chậm đi tương ứng.</p>`,
    cam: cam([ST.chain - 0.2, -0.8, 0], 31), lit: 'chTable', look: { p: 2 }, scene: 'chain',
    fig: "Tìm trong một chuỗi: trúng, rồi trượt",
  },
  {
    kicker: '3.3', title: "Địa chỉ mở", sub: "dò tuyến tính, và hiện tượng dồn cụm",
    body: `
      <p class="lede">Với <b>địa chỉ mở</b>, mọi khóa nằm ngay trong mảng, mỗi ô một khóa. Khi va chạm, khóa <b>dò</b> các ô khác theo một dãy cố định cho đến khi gặp ô trống. Tìm đi theo cùng dãy đó và dừng ở khóa, hoặc ở một ô trống.</p>
      ${pre(M.PROBE)}
      <p><b>Dò tuyến tính</b> thử h(k), h(k) + 1, h(k) + 2, … (mod m). Chèn ${list(M.LP_KEYS)} với h(k) = k mod ${M.LP_M}: ${M.LP.probes.map(p => `${p.k} → ô ${p.at}${p.probes > 1 ? ` (${p.probes} lần dò)` : ''}`).join(', ')}.</p>
      <p>Các khóa tạo thành một đoạn liền mạch: 42, 12 và 32 đều băm vào ô 2 và lan sang 3 và 4, rồi 15 và 25 băm vào 5 và đoạn đó dài ra qua ô ${M.LP_CLUSTER[1]}. Mọi khóa mới băm vào bất cứ đâu từ ${M.LP_CLUSTER[0]} đến ${M.LP_CLUSTER[1]} giờ đều dò đến ô ${M.LP_CLUSTER[1] + 1}: tới ${M.LP_CLUSTER[1] - M.LP_CLUSTER[0] + 2} lần dò. Những đoạn ô bị chiếm như vậy, <b>cụm sơ cấp</b>, càng dài càng dễ bị trúng, nên chúng lớn lên và nhập lại, và đoạn dài nghĩa là dãy dò dài.</p>
      <p><b>Dò bậc hai</b> (h + 1², h + 2², …) và <b>băm kép</b> (h₁(k) + i·h₂(k)) thì nhảy cóc, làm vỡ các cụm. Dù vậy dò tuyến tính vẫn phổ biến: các ô liên tiếp thân thiện với bộ nhớ đệm, và khi giữ α thấp nó rất nhanh. Địa chỉ mở cần α &lt; 1: bảng không thể chứa nhiều khóa hơn số ô.</p>`,
    cam: cam([ST.probe, -0.6, 0], 27), lit: 'lpTable', look: { p: 3 }, scene: 'probe',
    fig: "Dò tuyến tính tạo nên một cụm",
  },
  {
    kicker: '3.4', title: "Xóa bằng dấu mộ", sub: "một ô trống kết thúc một lần tìm",
    body: `
      <p class="lede">Xóa khỏi một bảng địa chỉ mở không thể chỉ làm trống ô, vì ô trống chính là thứ báo cho một lần tìm dừng lại.</p>
      <p>Trong bảng ở 3.3, ${M.DEL_FIND} được đặt vào ô ${M.WITH_TOMB.at} sau khi dò ${M.WITH_TOMB.seen.slice(0, -1).join(' and ')}. Xóa ${M.DEL_KEY} (ô ${M.LP.T.indexOf(M.DEL_KEY)}) bằng cách làm trống ô của nó, và một lần tìm ${M.DEL_FIND} kiểm tra ô ${M.WITHOUT.seen[0]}, thấy ô ${M.LP.T.indexOf(M.DEL_KEY)} trống, và báo sai rằng ${M.DEL_FIND} không có.</p>
      <p>Thay vào đó ô nhận một <b>dấu mộ</b>, một dấu hiệu nghĩa là “đã xóa”. Các lần tìm coi nó là ô đã bị chiếm và tiếp tục dò (tìm thấy ${M.DEL_FIND} sau ${M.WITH_TOMB.probes} lần dò); các lần chèn có thể dùng lại nó.</p>
      <p>Dấu mộ tích tụ và làm các lần tìm dài ra, nên các bảng tính chúng vào tải và xóa sạch khi xây lại (3.5). Dò tuyến tính cũng cho phép xóa mà không cần dấu mộ, bằng cách dời các khóa sau của cụm lùi vào chỗ trống; và xích tránh được vấn đề, vì xóa khỏi một chuỗi chỉ là phép xóa danh sách thông thường.</p>`,
    cam: cam([ST.tomb - 0.3, -0.2, 0], 31), lit: 'tbTable', look: { p: 4 }, scene: 'tomb',
    fig: "Một dấu mộ giữ nguyên đường dò",
  },
  {
    kicker: '3.5', title: "Đổi kích thước", sub: "giữ α bị chặn bằng cách tăng m",
    body: `
      <p class="lede">Chi phí O(1) kỳ vọng chỉ đúng khi α còn dưới một hằng số. Khi các khóa được thêm vào, bảng <b>đổi kích thước</b>: nó cấp phát số ngăn gấp khoảng hai lần và <b>băm lại</b> mọi khóa, vì h(k) phụ thuộc vào m.</p>
      <p>Hình chèn ${list(M.RS_KEYS)} vào ${M.RS_M} ngăn, đổi kích thước trước khi α vượt ${M.RS_MAX}. Khóa thứ tư sẽ làm α = 4/${M.RS_M} = 1, nên bảng trước tiên nhân đôi lên ${M.RS.m}, và các khóa cũ chuyển chỗ: ${M.RS_KEYS.slice(0, 3).map(k => `${k} từ ngăn ${k % M.RS_M} sang ${k % M.RS.m}`).join(', ')}.</p>
      <p>Một lần đổi kích thước tốn Θ(n), nhưng nhân đôi làm nó hiếm, và lập luận như với mảng động (1.7) cho <b>O(1) khấu hao</b> mỗi lần chèn. HashMap của Java nhân đôi khi α vượt 0.75; dict của CPython đổi kích thước khi đầy hai phần ba. Bảng cũng có thể co lại khi nhiều khóa bị xóa.</p>
      <p>Vì các khóa chuyển chỗ, bảng băm không có thứ tự có ý nghĩa: duyệt qua nó thăm các khóa theo bất kỳ thứ tự nào mà các ngăn của chúng tình cờ rơi vào. (dict của Python giữ thứ tự chèn bằng một mảng riêng.)</p>`,
    cam: cam([ST.resize - 0.1, 0, 0], 28), lit: 'rsNew', look: { p: 5 }, scene: 'resize',
    fig: "Nhân đôi và băm lại",
  },
  {
    kicker: '3.6', title: "Đầy đến mức nào là quá đầy", sub: "số lần dò kỳ vọng theo α",
    body: `
      <p class="lede">Chi phí kỳ vọng của một thao tác phụ thuộc vào hệ số tải α, không phụ thuộc n. Giả sử hàm băm đều, số lần dò kỳ vọng là:</p>
      <table class="data"><tr><th></th><th>tìm thành công</th><th>tìm không thành công, chèn</th></tr>
        <tr><td>xích</td><td>1 + α/2</td><td>1 + α</td></tr>
        <tr><td>dò tuyến tính</td><td>½(1 + 1/(1 − α))</td><td>½(1 + 1/(1 − α)²)</td></tr></table>
      <p>(Các công thức dò tuyến tính là của Knuth, từ năm 1963.) Ở vài mức tải:</p>
      ${costTable}
      <p>Xích xấu đi nhẹ nhàng và tuyến tính. Dò tuyến tính rất tốt ở tải thấp và sụp đổ khi α gần 1: tại α = ${M.COST_A[2]} một lần trượt trung bình tốn ${f2(M.COST[2].f(M.COST_A[2]))} lần dò. Đó là lý do các bảng địa chỉ mở đổi kích thước ở α thấp hơn các bảng xích.</p>`,
    cam: cam([ST.cost + 0.4, 0.2, 0], 27), lit: 'cbBoard', look: { p: 6 }, scene: 'cost',
    fig: "Số lần dò theo hệ số tải",
  },
  {
    kicker: '3.7', title: "Va chạm đến sớm", sub: "bài toán sinh nhật",
    body: `
      <p class="lede">Cần bao nhiêu khóa để hai khóa va chạm? Khi băm n khóa đều vào m ngăn, xác suất tất cả rơi vào các ngăn khác nhau là</p>
      <p class="eq">P(no collision) = (m/m) · ((m − 1)/m) · … · ((m − n + 1)/m)</p>
      <p>Với m = ${M.BDAY_M} (các ngày sinh trong một năm), va chạm trở nên có khả năng hơn là không tại n = ${M.BDAY_HALF}: ${(100 * (1 - M.pNoCollision(M.BDAY_HALF))).toFixed(1)}%. Tại n = 50 là ${(100 * (1 - M.pNoCollision(50))).toFixed(1)}%. Va chạm đầu tiên đến, trung bình, sau khoảng √(πm/2) khóa: ${M.meanFirst(M.BDAY_M).toFixed(1)} với m = ${M.BDAY_M}.</p>
      <p>Vậy va chạm không phải dấu hiệu của một hàm băm tồi; với √m khóa chúng là điều được kỳ vọng. Một bảng phải xử lý chúng, bằng xích hoặc dò, ngay từ đầu.</p>
      <p>Bảng băm là lựa chọn mặc định cho <b>tập hợp</b> (x có mặt không?) và <b>map</b> (giá trị lưu dưới khóa x): đếm tần suất từ, lưu đệm kết quả, loại phần tử trùng, tra cứu bản ghi theo ID. Thứ chúng không làm được rẻ là mọi việc liên quan đến <b>thứ tự</b>: khóa nhỏ nhất, khóa kế tiếp sau x, mọi khóa trong một khoảng. Đó là việc của các cây tìm kiếm ở Chương 4.</p>`,
    cam: cam([ST.bday + 0.4, 0.2, 0], 22), lit: 'bdBoard', look: { p: 7 }, scene: 'bday',
    fig: "Bài toán ngày sinh",
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  hvTable: { text: `${M.CH_M} ngăn. Một khóa vào ngăn k mod ${M.CH_M}; các khóa va chạm dùng chung chuỗi của ngăn.`, facts: nowFacts('cover') },
  shChars: { text: "Các ký tự của xâu, mỗi ký tự được thay bằng mã của nó.", facts: nowFacts('string') },
  shH: { text: "Giá trị băm đang chạy: nhân với 31, cộng mã kế tiếp. Cuối cùng, mod m chọn ngăn.", facts: () => [['h', M.SH.h], ['bucket', M.SH.bucket]] },
  shTable: { text: `${M.STR_M} ngăn, một số nguyên tố.`, facts: () => [['m', M.STR_M]] },
  chTable: { text: "Các ngăn có xích. Một lần tìm tính ra ngăn, rồi chỉ duyệt chuỗi đó.", facts: nowFacts('chain') },
  chQ: { text: "Khóa đang được tìm.", facts: () => M.CH_PROBES.map(q => [`${q.k}`, q.found ? `tìm thấy sau ${q.probes} lần dò` : `không có, sau ${q.probes} lần dò`]) },
  lpTable: { text: `Dò tuyến tính trong ${M.LP_M} ô: một khóa thấy ô của mình đã bị chiếm sẽ thử ô kế tiếp.`, facts: nowFacts('probe') },
  tbTable: { text: "Ô của khóa đã xóa giữ một dấu mộ, nên các lần tìm có đường đi qua nó vẫn tiếp tục.", facts: nowFacts('tomb') },
  tbQ: { text: `${M.DEL_FIND}: ô gốc ${M.DEL_FIND % M.LP_M}, lưu tại ${M.WITH_TOMB.at}.`, facts: () => [["with a tombstone", `tìm thấy, ${M.WITH_TOMB.probes} lần dò`], ["khi ô bị làm trống", `bị báo sai là không có sau ${M.WITHOUT.seen.length} lần dò`]] },
  rsOld: { text: `Bảng với m = ${M.RS_M}. Thêm một khóa nữa sẽ đẩy α vượt ${M.RS_MAX}.`, facts: () => [['m', M.RS_M], ["α tối đa", M.RS_MAX]] },
  rsNew: { text: `Bảng với m = ${M.RS.m}: mỗi khóa được băm lại với m mới.`, facts: nowFacts('resize') },
  cbBoard: { text: "Số lần dò kỳ vọng mỗi lần tìm, theo α. Xanh: xích. Đỏ: dò tuyến tính. Đậm: không thành công; mảnh: thành công.", facts: s => { const a = M.costAlpha(s); return [['α', f2(a)], ...M.COST.map(C => [C.name, f2(C.f(a))])]; } },
  cbA: { text: "Hệ số tải: số khóa mỗi ô.", facts: s => [['α', f2(M.costAlpha(s))]] },
  bdBoard: { text: `Xác suất để n khóa trong ${M.BDAY_M} ngăn có ít nhất một va chạm. Nó vượt một nửa tại n = ${M.BDAY_HALF}.`, facts: () => [[`n = ${M.BDAY_HALF}`, (1 - M.pNoCollision(M.BDAY_HALF)).toFixed(3)], ["n = 50", (1 - M.pNoCollision(50)).toFixed(3)]] },
  bdN: { text: "Số khóa đã băm đến nay.", facts: s => { const n = Math.round(M.bdayN(s)); return [['n', n], ['P(collision)', (1 - M.pNoCollision(n)).toFixed(3)]]; } },
};
