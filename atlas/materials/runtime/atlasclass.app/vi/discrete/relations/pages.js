// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every set, map and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const t = tex.inline;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (k, { dx = 0, dy = 0, az = -3, el = 6, dist = 46 } = {}) => ({ target: [ST[k] + dx, 5 + dy, 0], az, el, dist });
const set = xs => `{${xs.join(', ')}}`;
const yes = b => (b ? 'yes' : 'no');

export const PAGES = [
  {
    kicker: "Chương 3", title: "Tập hợp, hàm số và quan hệ", sub: "các danh từ của toán học",
    body: `
      <p class="lede"><b>Tập hợp</b> là một bộ sưu tập các đối tượng phân biệt, gọi là các <b>phần tử</b> của nó. Hầu như mọi đối tượng trong toán học, từ một hệ thống số đến một đồ thị hay một bảng cơ sở dữ liệu, đều được xây dựng từ các tập hợp.</p>
      <p>Trong hình, <b>tập vũ trụ</b> là <i>U</i> = ${set([1, 2, '…', 12])}. Tập <i>A</i> chứa các bội của 2 và tập <i>B</i> chứa các bội của 3:</p>
      <div class="eq">${tex(`A = \\{${M.A.join(', ')}\\}, \\quad B = \\{${M.B.join(', ')}\\}`)}</div>
      <p>Mỗi số rơi vào vùng của nó. ${M.INTER.join(' and ')} nằm trong cả hai, vì chúng là bội của 6. Bốn số, ${set(M.members(M.OPS[3][2]))}, không thuộc tập nào. Một hình vẽ như thế này là một <b>biểu đồ Venn</b>.</p>
      <p>Ký hiệu: ${t("x \\in A")} nghĩa là <i>x</i> là một phần tử của <i>A</i>; ${t("A \\subseteq B")} nghĩa là mọi phần tử của <i>A</i> đều thuộc <i>B</i>; ${t('|A|')} là số phần tử (ở đây là ${t(`|A| = ${M.A.length}`)}); ∅ là <b>tập rỗng</b>. Thứ tự và sự lặp lại không quan trọng: {1, 2} = {2, 1, 1}.</p>
      <p>Chương này gồm các phép toán trên tập hợp (3.1), hàm số (3.2), kích thước của các tập vô hạn (3.3), và quan hệ, gồm quan hệ tương đương (3.4) và quan hệ thứ tự bộ phận (3.5).</p>`,
    cam: cam('open'), lit: 'elements', look: {}, scene: 'open',
    fig: "Các bội của 2 và của 3",
  },
  {
    kicker: '3.1', title: "Các phép toán trên tập hợp", sub: "hợp, giao, hiệu, phần bù",
    body: `
      <p class="lede">Các tập hợp kết hợp với nhau gần giống các mệnh đề (Chương 1), với <i>hoặc</i>, <i>và</i> và <i>không</i> trở thành hợp, giao và phần bù.</p>
      ${tbl(['operation', 'members', 'here'], [
        ["hợp <i>A</i> ∪ <i>B</i>", "thuộc <i>A</i> hoặc <i>B</i> (hoặc cả hai)", set(M.UNION)],
        ["giao <i>A</i> ∩ <i>B</i>", "trong cả hai", set(M.INTER)],
        ["hiệu <i>A</i> − <i>B</i>", "thuộc <i>A</i> nhưng không thuộc <i>B</i>", set(M.members(M.OPS[2][2]))],
        ["phần bù <i>A</i>ᶜ", "thuộc <i>U</i> nhưng không thuộc <i>A</i>", set(M.U.filter(x => !M.inA(x)))],
      ])}
      <p><b>Đếm một hợp.</b> Cộng |<i>A</i>| và |<i>B</i>| đếm giao hai lần, nên trừ nó đi một lần:</p>
      <div class="eq">${tex("|A \\cup B| = |A| + |B| - |A \\cap B|")}</div>
      <p>Ở đây ${M.A.length} + ${M.B.length} − ${M.INTER.length} = ${M.UNION.length}. Đây là trường hợp đơn giản nhất của <b>nguyên lý bao hàm–loại trừ</b> (Chương 4).</p>
      <p>Các định luật De Morgan cũng đúng cho tập hợp: ${t("(A \\cup B)^c = A^c \\cap B^c")}. Trong hình, phần bù của hợp là ${set(M.members(M.OPS[3][2]))}: các số vừa không chẵn vừa không phải bội của 3.</p>
      <p>Thêm hai cách xây dựng. <b>Tập lũy thừa</b> 𝒫(<i>S</i>) là tập mọi tập con của <i>S</i>; một tập có <i>n</i> phần tử có ${t('2^n')} tập con, vì mỗi phần tử hoặc có mặt hoặc không (với {<i>a</i>, <i>b</i>, <i>c</i>}: ${M.POW}). <b>Tích Descartes</b> ${t("A \\times B")} là tập các cặp có thứ tự (<i>a</i>, <i>b</i>), và ${t("|A \\times B| = |A| \\cdot |B|")}: ở đây ${M.A.length} · ${M.B.length} = ${M.A.length * M.B.length} cặp.</p>`,
    cam: cam('ops'), lit: 'result', look: {}, scene: 'ops',
    fig: "Bốn phép toán",
  },
  {
    kicker: '3.2', title: "Hàm số", sub: "đơn ánh, toàn ánh, và song ánh",
    body: `
      <p class="lede"><b>Hàm số</b> ${t("f: X \\to Y")} gán cho mỗi phần tử của <b>tập xác định</b> <i>X</i> đúng một phần tử của <b>tập đích</b> <i>Y</i>. Mỗi phần tử của <i>X</i> có một mũi tên đi ra; một phần tử của <i>Y</i> có thể nhận số mũi tên đi vào tùy ý.</p>
      <ul>
        <li><b>Đơn ánh</b> (một-một): không có hai phần tử của <i>X</i> nào đi đến cùng một nơi. ${t("f(a) = f(b) \\Rightarrow a = b")}.</li>
        <li><b>Toàn ánh</b> (lên): mọi phần tử của <i>Y</i> đều được chạm tới. Tập các giá trị được chạm tới là <b>tập giá trị</b>.</li>
        <li><b>Song ánh</b> là cả hai: một phép ghép cặp hoàn hảo. Chỉ song ánh mới có <b>hàm ngược</b> ${t('f^{-1}')}, chạy các mũi tên theo chiều ngược lại.</li>
      </ul>
      ${tbl(['function', 'one-to-one', 'onto'], M.FUNCS.map(f => [f[0], yes(M.injective(f)), yes(M.surjective(f))]))}
      <p>Hình lần lượt chạy qua bốn hàm. Màu đỏ đánh dấu một phần tử của tập đích được chạm tới hai lần (không đơn ánh) hoặc không bao giờ (không toàn ánh).</p>
      <p>Trên các tập hữu hạn, phép đếm quyết định rất nhiều: một hàm đơn ánh cần ${t("|X| \\le |Y|")}, một hàm toàn ánh cần ${t("|X| \\ge |Y|")}, và một song ánh cần ${t("|X| = |Y|")}. Sự thật đầu tiên, khi đảo lại, là nguyên lý chuồng bồ câu (Chương 4).</p>
      <p><b>Hợp thành</b> ${t("g \\circ f")} áp dụng <i>f</i> trước, rồi <i>g</i>: ${t("(g \\circ f)(x) = g(f(x))")}.</p>`,
    cam: cam('funcs'), lit: 'arrows', look: {}, scene: 'funcs',
    fig: "Bốn hàm số",
  },
  {
    kicker: '3.3', title: "Lực lượng và vô hạn", sub: "một số tập vô hạn lớn hơn những tập khác",
    body: `
      <p class="lede">Hai tập hợp có cùng <b>lực lượng</b> khi có một song ánh giữa chúng. Với các tập hữu hạn, điều đó chỉ có nghĩa là cùng số phần tử. Với các tập vô hạn, nó dẫn đến một điều bất ngờ.</p>
      <p>Một tập là <b>đếm được</b> nếu nó hữu hạn hoặc có lực lượng bằng tập các số tự nhiên ℕ = {0, 1, 2, …}: các phần tử của nó có thể được liệt kê thành phần tử thứ nhất, thứ hai, thứ ba, …</p>
      <p>Tập các số nguyên ℤ là đếm được, dù có vẻ nhiều gấp đôi: liệt kê chúng là ${[0, 1, 2, 3, 4, 5, 6].map(M.toZ).map(x => (x < 0 ? `−${-x}` : x)).join(', ')}, … Mỗi số nguyên xuất hiện đúng một lần, nên đây là một song ánh ℕ → ℤ. Tập các số hữu tỉ dương cũng đếm được (liệt kê các phân số theo tổng của tử số và mẫu số).</p>
      <p><b>Lập luận đường chéo của Cantor</b> (1891) cho thấy các dãy nhị phân vô hạn <b>không</b> đếm được. Giả sử một danh sách chứa tất cả chúng. Xây dựng một dãy mới bằng cách đảo đường chéo: chữ số thứ <i>i</i> của nó ngược với chữ số thứ <i>i</i> của dãy thứ <i>i</i>. Trong hình, đường chéo đọc là ${M.DIAG.join('')}…, nên dãy mới bắt đầu bằng ${M.FLIP}…</p>
      <p>Dãy mới khác dãy 1 ở chữ số 1, khác dãy 2 ở chữ số 2, và cứ thế: nó không nằm ở hàng nào của danh sách. Vậy không danh sách nào chứa tất cả chúng.</p>
      <p>Các dãy nhị phân hoạt động như các số thực giữa 0 và 1 (khai triển nhị phân của chúng), nên <b>các số thực là không đếm được</b>: một mức vô hạn lớn hơn hẳn ℕ.</p>`,
    cam: cam('diag'), lit: 'flipped', look: {}, scene: 'diag',
    fig: "Đường chéo, được đảo",
  },
  {
    kicker: '3.4', title: "Quan hệ và tương đương", sub: "phản xạ, đối xứng, bắc cầu",
    body: `
      <p class="lede"><b>Quan hệ</b> <i>R</i> trên một tập <i>A</i> là một tập các cặp có thứ tự thuộc ${t("A \\times A")}; viết ${t("a \\mathrel{R} b")} khi (<i>a</i>, <i>b</i>) thuộc nó. “Nhỏ hơn”, “chia hết” và “có cùng ngày sinh với” là các quan hệ.</p>
      ${tbl(['property', 'meaning'], [
        ['reflexive', "<i>a R a</i> với mọi <i>a</i>"],
        ['symmetric', "nếu <i>a R b</i> thì <i>b R a</i>"],
        ['antisymmetric', "nếu <i>a R b</i> và <i>b R a</i> thì <i>a</i> = <i>b</i>"],
        ['transitive', "nếu <i>a R b</i> và <i>b R c</i> thì <i>a R c</i>"],
      ])}
      <p><b>Quan hệ tương đương</b> là quan hệ có tính phản xạ, đối xứng và bắc cầu: nó hoạt động như “giống nhau, về một phương diện nào đó.” Các <b>lớp tương đương</b> của nó chia tập hợp thành những mảnh không chồng nhau, một <b>phân hoạch</b>.</p>
      <p>Trong hình, <i>a</i> ~ <i>b</i> khi <i>a</i> − <i>b</i> là bội của ${M.MOD} (các số có cùng số dư khi chia cho ${M.MOD}). Kiểm tra trên {0, …, 11}: phản xạ ${yes(M.REFLEXIVE)}, đối xứng ${yes(M.SYMMETRIC)}, bắc cầu ${yes(M.TRANSITIVE)}. ${M.MOD} lớp là</p>
      ${tbl(['class', 'members'], M.CLASSES.map((c, r) => [`[${r}]`, `${set(c)}, …`]))}
      <p>Mỗi số rơi vào đúng một lớp. Quan hệ này, đồng dư mod <i>n</i>, là nền tảng của Chương 5.</p>`,
    cam: cam('equiv'), lit: 'classes', look: {}, scene: 'equiv',
    fig: "Các lớp mod 3",
  },
  {
    kicker: '3.5', title: "Thứ tự bộ phận", sub: "tính chia hết, và biểu đồ Hasse",
    body: `
      <p class="lede"><b>Thứ tự bộ phận</b> là một quan hệ có tính phản xạ, <b>phản đối xứng</b> và bắc cầu. Nó sắp thứ tự các đối tượng, nhưng không nhất thiết tất cả.</p>
      <p>“Chia hết” trên các số nguyên dương là một thứ tự như vậy: <i>a</i> | <i>a</i>; nếu <i>a</i> | <i>b</i> và <i>b</i> | <i>a</i> thì <i>a</i> = <i>b</i>; và nếu <i>a</i> | <i>b</i> và <i>b</i> | <i>c</i> thì <i>a</i> | <i>c</i>.</p>
      <p><b>Biểu đồ Hasse</b> vẽ một thứ tự bộ phận một cách gọn: mỗi phần tử là một chấm, và một cạnh đi lên từ <i>a</i> đến <i>b</i> khi <i>a</i> nằm dưới <i>b</i> và không có gì ở giữa. Các khuyên (tính phản xạ) và các đường tắt (tính bắc cầu) được bỏ đi, vì chúng có thể đọc ra được. Hình cho thấy các ước của ${M.TOP}, ${set(M.DIVS)}, với ${M.COVERS.length} cạnh: ${M.COVERS.map(([a, b]) => `${a}–${b}`).join(', ')}.</p>
      <p>Hai phần tử là <b>so sánh được</b> nếu một phần tử nằm dưới phần tử kia. Ở đây ${M.INCOMPARABLE.map(([a, b]) => `${a} and ${b}`).join(', ')} thì không: không số nào chia hết số kia. Đó là điều làm cho thứ tự này là <i>bộ phận</i>. Một <b>xích</b> là một tập các phần tử so sánh được với nhau từng đôi một, như ${M.CHAINS[0].join(' | ')} và ${M.CHAINS[1].join(' | ')}, được leo lên trong hình.</p>
      <p><b>Thứ tự toàn phần</b> làm cho mọi cặp đều so sánh được, như ≤ trên các số nguyên. Các thứ tự bộ phận mô hình hóa các điều kiện tiên quyết: một công việc có thể bắt đầu khi mọi thứ bên dưới nó đã xong, và <b>sắp xếp tô-pô</b> liệt kê các phần tử theo một thứ tự tôn trọng tất cả.</p>`,
    cam: cam('poset'), lit: 'chain', look: {}, scene: 'poset',
    fig: "Các ước của 12",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  openA: { text: `Tập A: các bội của 2 trong U.`, facts: () => [['A', set(M.A)], ['|A|', M.A.length]] },
  openB: { text: `Tập B: các bội của 3 trong U.`, facts: () => [['B', set(M.B)], ['|B|', M.B.length]] },
  elements: { text: "Mười hai phần tử của U, mỗi phần tử được đặt vào vùng của nó: chỉ A, cả hai, chỉ B, hoặc không tập nào.", facts: () => [["trong cả hai", set(M.INTER)], ["không thuộc tập nào", set(M.members(M.OPS[3][2]))]] },
  opsA: { text: "Tập A: các bội của 2.", facts: () => [['|A|', M.A.length]] },
  opsB: { text: "Tập B: các bội của 3.", facts: () => [['|B|', M.B.length]] },
  result: { text: "Các thành viên của phép toán được hiển thị, nổi lên và sáng.", facts: s => { const o = M.OPS[M.opsAt(at(s, 'ops')).k]; return [[o[1], `${o[0]} = ${set(M.members(o[2]))}`], ['size', M.members(o[2]).length]]; } },
  domain: { text: "Tập xác định: mỗi phần tử có đúng một mũi tên đi ra.", facts: s => [['size', M.FUNCS[M.funcsAt(at(s, 'funcs')).k][1].length]] },
  codomain: { text: "Tập đích. Màu đỏ: được chạm tới nhiều hơn một lần, hoặc không lần nào.", facts: s => [['size', M.FUNCS[M.funcsAt(at(s, 'funcs')).k][2].length]] },
  arrows: { text: "Các mũi tên của hàm số.", facts: s => { const f = M.FUNCS[M.funcsAt(at(s, 'funcs')).k]; return [['kind', f[0]], ['one-to-one', yes(M.injective(f))], ['onto', yes(M.surjective(f))]]; } },
  list: { text: "Một danh sách được giả sử là chứa mọi dãy nhị phân vô hạn (hiển thị sáu chữ số đầu của sáu dãy đầu). Đường chéo sáng màu đỏ.", facts: () => [['diagonal', M.DIAG.join('') + '…']] },
  flipped: { text: "Đường chéo với mọi chữ số được đảo: nó khác dãy i ở chữ số i, nên không nằm trong danh sách.", facts: () => [["dãy mới", M.FLIP + '…']] },
  classes: { text: `Các lớp tương đương của đồng dư mod ${M.MOD}: các số có số dư 0, 1 và 2.`, facts: () => M.CLASSES.map((c, r) => [`[${r}]`, `${set(c)}, …`]) },
  numbers: { text: "Các số từ 0 đến 11, mỗi số rơi vào lớp duy nhất của nó.", facts: s => { const k = Math.min(M.equivAt(at(s, 'equiv')).k, M.EQ_SET.length - 1); return [['now', `${k} → [${k % M.MOD}]`]]; } },
  hasse: { text: `Biểu đồ Hasse của các ước của ${M.TOP} theo tính chia hết: đi lên theo một cạnh nghĩa là “chia hết”.`, facts: () => [['elements', M.DIVS.length], ['edges', M.COVERS.length]] },
  chain: { text: "Một xích: một tập các phần tử mà hai phần tử bất kỳ đều so sánh được.", facts: s => [['chain', M.CHAINS[M.posetAt(at(s, 'poset')).c].join(' | ')]] },
};
