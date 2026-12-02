// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { code, pre, outPre, tbl, outLines, memPlates, valueOf } from '../run.js';

const cam = (scene, dx = 0, dy = 0.5, dist = 29, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T;
const val = (t, n) => valueOf(t.steps.at(-1), n);
// counts after each pass of the word loop
const countRows = T.count.steps.filter(s => s.line === 3).map(s => [code(valueOf(s, 'w')), code(valueOf(s, 'counts'))]);
const [h12, h20, hm3] = outLines(T.hashes)[0].split(' '), mods = outLines(T.hashes)[1].split(' ');
const opsAfter = i => valueOf(T.ops.steps[i], 'ages');
const [fileTotal] = outLines(T.files);
const totals = [...new Set(T.files.steps.map(s => valueOf(s, 'total')))];
const so = outLines(T.setops);
const [, recAvg] = outLines(T.records)[0].split(' ');

export const PAGES = [
  {
    kicker: "Chương 5", title: "Từ điển, tập hợp và tệp", sub: "tra cứu theo khóa",
    body: `
      <p class="lede">Một <b>từ điển</b> (<code>dict</code>) lưu các <b>cặp khóa–giá trị</b>: đưa cho nó một khóa và nó trả về giá trị. Trong khi danh sách được đánh chỉ số theo vị trí, từ điển được đánh chỉ số bằng bất cứ thứ gì có thể làm khóa, chẳng hạn một từ.</p>
      ${pre(T.count.code)}
      ${outPre(T.count)}
      <p>Đếm từ là cách dùng kinh điển. <code>counts.get(w, 0)</code> tra <code>w</code>, trả về 0 nếu nó chưa có, và <code>counts[w] = … + 1</code> lưu số đếm mới dưới khóa đó. Hình làm từ điển lớn dần qua từng lượt:</p>
      ${tbl(['w', "counts sau đó"], countRows)}
      <p><code>"the"</code> thứ hai thấy khóa của nó đã có sẵn, nên số đếm tăng lên 2 thay vì tạo một cặp mới. Các khóa của từ điển là duy nhất.</p>
      <p>Từ điển tìm một khóa trong thời gian gần như nhau dù nó chứa bao nhiêu cặp, trong khi tìm trong danh sách chậm dần khi danh sách lớn lên. Trang kế tiếp cho thấy bằng cách nào.</p>`,
    cam: cam('count'), lit: 'countH', look: {}, scene: 'count',
    fig: "Đếm từ",
  },
  {
    kicker: '5.1', title: "Băm", sub: "từ điển tìm một khóa thế nào",
    body: `
      <p class="lede">Một từ điển giữ các cặp của nó trong một <b>bảng băm</b>, một dãy các ô. Để lưu hay tìm một khóa, Python tính <b>giá trị băm</b> của khóa, một con số, và dùng nó để chọn một ô, nên có thể đi thẳng tới đó thay vì tìm kiếm.</p>
      ${pre(T.hashtab.code)}
      ${outPre(T.hashtab)}
      <p>Hình dùng một bảng gồm ${M.SLOTS} ô và quy tắc đơn giản nhất: ô = hash % ${M.SLOTS}. Với một số nguyên nhỏ, giá trị băm chính là số đó (<code>hash(12)</code> là ${h12}, <code>hash(-3)</code> là ${hm3}), nên 12 vào ô ${mods[0]}. Nhưng 20 % ${M.SLOTS} cũng là ${mods[1]}: một <b>va chạm</b>. Hình chuyển 20 sang ô trống kế tiếp, ${M.PLACED[1].slot}, rồi 5 thấy ô ${mods[2]} của nó đã bị chiếm và chuyển sang ${M.PLACED[2].slot}.</p>
      <p>Tra <code>colors[${M.LOOK}]</code> đi lại đúng con đường đó: băm, đến ô ${M.PLACED[2].home}, thấy một khóa khác ở đó, bước tiếp, và tìm thấy ${M.LOOK}. Với ít va chạm, đó chỉ là một hai bước dù bảng lớn cỡ nào.</p>
      <p>Đây là bức tranh đã đơn giản hóa. Bảng thật của Python nhảy theo một dãy ô được xáo trộn chứ không phải ô kế tiếp, và nở ra (băm lại mọi khóa) khi đầy hai phần ba, để va chạm vẫn hiếm. Chuỗi cũng có giá trị băm, được tính từ các ký tự của chúng.</p>`,
    cam: cam('hash', -0.4, 0.8), lit: 'table', look: {}, scene: 'hash',
    fig: "Các khóa tìm ô của mình",
  },
  {
    kicker: '5.2', title: "Dùng một từ điển", sub: "tra cứu, thêm, đổi, xóa",
    body: `
      <p class="lede"><code>d[key]</code> lấy một giá trị; <code>d[key] = value</code> thêm một cặp, hoặc thay giá trị nếu khóa đã có; <code>del d[key]</code> xóa một cặp.</p>
      ${pre(T.ops.code)}
      ${outPre(T.ops)}
      ${tbl(['line', "ages sau đó"], T.ops.code.slice(1, 4).map((l, i) => [code(l), code(opsAfter(i + 1))]))}
      <p><code>ages["Bo"] = 17</code> đổi giá trị của Bo; nó không thêm một <code>"Bo"</code> thứ hai. Hỏi một khóa không có bằng dấu ngoặc vuông sẽ phát sinh một <code>KeyError</code>, như dòng cuối cùng.</p>
      ${pre(T.keyerr.code)}
      ${outPre(T.keyerr)}
      <p><code>get(key, default)</code> trả về giá trị mặc định thay vì lỗi, còn <code>get(key)</code> trần trả về None. <code>setdefault</code> chỉ thêm cặp nếu khóa còn thiếu. <code>key in d</code> kiểm tra một khóa, không phải một giá trị.</p>`,
    cam: cam('ops'), lit: 'opsH', look: {}, scene: 'ops',
    fig: "Các cặp được thêm, đổi, xóa",
  },
  {
    kicker: '5.3', title: "Lặp qua một từ điển", sub: "khóa, giá trị và các cặp",
    body: `
      <p class="lede">Vòng lặp <code>for</code> qua một từ điển cho ra các khóa của nó. <code>d.values()</code> cho các giá trị, và <code>d.items()</code> cho mỗi cặp dưới dạng một tuple, mà vòng lặp có thể giải nén.</p>
      ${pre(T.items.code)}
      ${outPre(T.items)}
      <p>Vòng lặp giải nén mỗi cặp vào <code>item</code> và <code>n</code>, và thu thập các item không còn sót cái nào. <code>sum(stock.values())</code> cộng các giá trị: ${outLines(T.items)[0].split(' ').at(-1)}.</p>
      ${pre(T.order.code)}
      ${outPre(T.order)}
      <p>Từ Python 3.7, một từ điển giữ các khóa theo thứ tự chúng được thêm vào, nên “b” đứng trước “a”. <code>sorted(d)</code> cho các khóa đã sắp xếp. Đừng thêm hay xóa khóa trong lúc lặp qua một từ điển: Python phát sinh một <code>RuntimeError</code>. Hãy lặp qua <code>list(d)</code> thay thế.</p>`,
    cam: cam('items'), lit: 'itemsF', look: {}, scene: 'items',
    fig: "Từng cặp, đã giải nén",
  },
  {
    kicker: '5.4', title: "Bộ", sub: "các phần tử duy nhất, không có thứ tự",
    body: `
      <p class="lede">Một <b>tập hợp</b> chứa các phần tử không lặp lại và không có thứ tự: một từ điển chỉ gồm khóa, không có giá trị. Kiểm tra <code>x in s</code> nhanh, nhờ băm, như với các khóa của từ điển.</p>
      ${pre(T.sets.code)}
      ${outPre(T.sets)}
      ${tbl(['operation', 'gives'], [["<code>a &amp; b</code>", "các phần tử có ở cả hai (giao)"], ["<code>a | b</code>", "các phần tử có ở ít nhất một trong hai (hợp)"], ["<code>a - b</code>", "các phần tử có trong a nhưng không có trong b (hiệu)"], ["<code>a &lt;= b</code>", "True nếu mọi phần tử của a đều nằm trong b (tập con)"]])}
      <p><code>set([3, 1, 3, 2])</code> bỏ số 3 lặp lại. Hình vẽ mỗi tập hợp thành một hàng phần tử không có chỉ số, vì tập hợp không có vị trí: <code>a[0]</code> là một <code>TypeError</code>.</p>
      ${pre(T.setops.code)}
      ${outPre(T.setops)}
      <p>Tập hợp là cách nhanh để tìm các phần tử khác nhau: “banana” có ${so[0].split(' ')[0]} chữ cái khác nhau. Một tập hợp rỗng là <code>set()</code>, vì <code>{}</code> là một từ điển rỗng.</p>`,
    cam: cam('sets'), lit: 'setsH', look: {}, scene: 'sets',
    fig: "Cả hai, một trong hai, chỉ một",
  },
  {
    kicker: '5.5', title: "Cái gì có thể làm khóa", sub: "các giá trị băm được",
    body: `
      <p class="lede">Một khóa phải <b>băm được</b>: giá trị băm của nó không bao giờ được đổi, nếu không từ điển sẽ tìm nhầm ô. Các giá trị không thể thay đổi, như số nguyên, chuỗi và tuple của chúng, đều băm được. Danh sách, từ điển và tập hợp thì không.</p>
      ${pre(T.keys.code)}
      ${outPre(T.keys)}
      <p>Một tuple tọa độ làm khóa tốt cho một ô lưới. Một danh sách thế chỗ nó sẽ phát sinh một <code>TypeError</code>: danh sách có thể thay đổi sau khi được lưu, và giá trị băm của nó cũng đổi theo.</p>
      ${pre(T.unhash.code)}
      ${outPre(T.unhash)}
      <p>Các giá trị bằng nhau có giá trị băm bằng nhau, nên có thể tra một khóa bằng bất kỳ giá trị nào bằng nó, không nhất thiết là cùng một đối tượng. Giá trị thì không có quy tắc như vậy: giá trị của từ điển có thể là bất cứ thứ gì, kể cả danh sách.</p>`,
    cam: cam('keys'), lit: 'keysH', look: {}, scene: 'keys',
    fig: "Tuple làm khóa",
  },
  {
    kicker: '5.6', title: "Dữ liệu lồng nhau", sub: "danh sách các từ điển",
    body: `
      <p class="lede">Dữ liệu thực tế thường lồng nhau: một danh sách các bản ghi, mỗi bản ghi là một từ điển các trường. Hãy truy cập từng bước, từ ngoài vào trong.</p>
      ${pre(T.records.code)}
      ${outPre(T.records)}
      <p><code>ada</code> và <code>people[0]</code> tham chiếu tới cùng một từ điển, bản ghi đầu tiên, và <code>people[0]["name"]</code> là tên của nó. Vòng lặp lần lượt lấy từng bản ghi và cộng trường <code>"born"</code> của nó, còn <code>//</code> cho trung bình làm tròn xuống thành số nguyên, ${recAvg}.</p>
      <p>Hình vẽ danh sách, tham chiếu tới ${val(T.records, 'people').split('{').length - 1} từ điển, mỗi từ điển lại tham chiếu tới các giá trị của nó: vẫn bức tranh khung và mũi tên như mọi khi, sâu hơn một tầng. JSON, định dạng mà phần lớn dữ liệu web sử dụng, ánh xạ thẳng vào các danh sách và từ điển như thế này (mô-đun <code>json</code> của Python đọc và ghi nó).</p>`,
    cam: cam('records', 0, 0.6, 30), lit: 'recordsH', look: {}, scene: 'records',
    fig: "Một danh sách các bản ghi",
  },
  {
    kicker: '5.7', title: "Đọc và ghi tệp", sub: "with open",
    body: `
      <p class="lede"><code>open(name)</code> mở một tệp văn bản, và vòng lặp <code>for</code> qua tệp cho ra từng dòng một, mỗi dòng kết thúc bằng một ký tự xuống dòng. <code>with</code> đóng tệp khi khối của nó kết thúc, kể cả sau một lỗi.</p>
      ${pre(T.files.code)}
      ${outPre(T.files)}
      <p>Tệp <code>scores.txt</code> chứa ${M.FILE.length} dòng, mỗi dòng gồm một tên và một điểm. Mỗi dòng được cắt bỏ ký tự xuống dòng, tách tại dấu phẩy và giải nén; <code>int</code> biến văn bản điểm thành một con số. Tổng chạy như sau ${totals.join(', ')}.</p>
      ${pre(T.write.code)}
      ${outPre(T.write)}
      <p>Chế độ <code>"w"</code> mở tệp để ghi, thay thế những gì đang có trong đó (<code>"a"</code> thêm vào cuối). <code>write</code> không tự thêm ký tự xuống dòng, nên hãy tự viết <code>\\n</code>. <code>read()</code> cho cả tệp dưới dạng một chuỗi.</p>
      ${pre(T.missing.code)}
      ${outPre(T.missing)}
      <p>Mở một tệp không tồn tại phát sinh một <code>FileNotFoundError</code> (Chương 6 chỉ cách bắt nó). Một tên tương đối như <code>"scores.txt"</code> được tìm trong thư mục mà chương trình chạy từ đó.</p>`,
    cam: cam('files', 0.4, 0.4, 30), lit: 'file', look: {}, scene: 'files',
    fig: "Một tệp, từng dòng một",
  },
];

const ha = s => M.hashAt(M.U(s, 'hash'));
export const PLATES = {
  ...M.MEM.reduce((o, k) => ({ ...o, ...memPlates(k, T[k], M.U) }), {}),
  table: { text: `Một bảng băm gồm ${M.SLOTS} ô. Một khóa đi vào ô hash(key) % ${M.SLOTS}; nếu ô đó chứa khóa khác, nó đi tiếp (ở đây, sang ô kế tiếp). Tìm một khóa đi lại đúng con đường đó.`,
    facts: s => M.PLACED.filter((_, j) => j < ha(s).done).map(P => [`key ${P.key}`, `slot ${P.slot}${P.tried.length ? ` (ô ${P.home} đã bị chiếm)` : ''}`]).concat([['slots', M.SLOTS]]).slice(0, 6) },
  key: { text: "Khóa đang được lưu hoặc tra cứu. Giá trị băm của nó, một con số tính từ giá trị của khóa, quyết định nơi tìm đầu tiên.", facts: s => [['key', ha(s).P.key], ["hash % 8", ha(s).P.home], ["rơi vào", `slot ${ha(s).P.slot}`]] },
  file: { text: `Tệp mà chương trình đọc, ${M.FILE.length} dòng văn bản. Vòng lặp for qua một tệp đang mở lấy một dòng mỗi lượt.`, facts: () => M.FILE.map((l, i) => [`line ${i + 1}`, l]) },
};
