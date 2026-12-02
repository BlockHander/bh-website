// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const C = M.CELLS, [cu, al, fe, w] = M.METALS, X = M.XRD;
const aCu = M.edge('fcc', cu[2]), rhoCu = M.density('fcc', cu[2], cu[3]);

export const PAGES = [
  {
    kicker: "Chương 1", title: "Nguyên tử và tinh thể", sub: "nguyên tử liên kết với nhau thế nào, và xếp chồng ra sao",
    body: `
      <p class="lede">Một sợi dây đồng, một dầm thép và một chip silicon đều là tinh thể: các nguyên tử xếp chồng theo một mẫu lặp lại hàng tỉ lần theo mọi hướng. Cái mẫu đó, hơn là bản thân các nguyên tử, quyết định phần lớn cách vật liệu ứng xử.</p>
      <p>Hình là mảnh lặp lại nhỏ nhất của đồng, <b>ô mạng cơ sở</b> của nó: một hình lập phương có một nguyên tử ở mỗi đỉnh và một nguyên tử ở giữa mỗi mặt (đỏ). Thu nhỏ các nguyên tử thành các chấm thì thấy hình lập phương; cho chúng lớn lại đến kích thước thật thì chúng chạm nhau.</p>
      <p>Chương này bắt đầu với các liên kết giữ các nguyên tử lại với nhau, rồi dựng các cấu trúc tinh thể phổ biến của kim loại, đếm xem chúng xếp chặt đến mức nào, dự đoán khối lượng riêng của một kim loại chỉ từ ô mạng của nó, gọi tên các mặt phẳng và phương bên trong một tinh thể, và cho thấy tia X đo tất cả những điều đó ra sao. Chương kết thúc với các chất rắn thật: nhiều tinh thể mọc dính vào nhau, hoặc không có tinh thể nào.</p>`,
    cam: { target: [ST.fcc, 0, 0], az: 30, el: 20, dist: 30 }, lit: 'fcccell', look: {}, scene: 'fcc',
    fig: "Ô mạng cơ sở của đồng",
  },
  {
    kicker: '1.1', title: "Liên kết trong chất rắn", sub: "lực hút, lực đẩy, và đáy của giếng thế",
    body: `
      <p class="lede">Hai nguyên tử ở xa nhau hầu như không để ý đến nhau. Khi được đưa lại gần, chúng hút nhau; ép quá sát, các đám mây electron của chúng chồng lên nhau và chúng đẩy nhau. Khoảng cách mà hai lực cân bằng là độ dài liên kết.</p>
      <p>Hình là một cặp ion mẫu: Na<sup>+</sup> (xanh) cố định, Cl<sup>−</sup> (đỏ) chuyển động. Năng lượng của nó là một lực hút cộng với một lực đẩy,</p>
      <div class="eq">${tex(String.raw`E(r) = -\frac{A}{r} + \frac{B}{r^{n}},\qquad F = -\frac{dE}{dr}`)}</div>
      <p>với <i>A</i> = ${M.PAIR.A} eV·nm và <i>n</i> = ${M.PAIR.n}. Lực tổng hợp bằng không ở nơi đường cong nằm ngang: tại <i>r</i><sub>0</sub> = ${M.PAIR.r0} nm, đáy của giếng thế, tại <i>E</i><sub>0</sub> = ${f(M.E0)} eV. Độ sâu của giếng là <b>năng lượng liên kết</b>: giếng sâu nghĩa là nhiệt độ nóng chảy cao và vật liệu cứng; một giếng hẹp và dốc nghĩa là môđun đàn hồi cao.</p>
      <table class="data">
        <tr><th>liên kết</th><th>cách thức</th><th>ví dụ</th><th>năng lượng, tính định hướng</th></tr>
        ${M.BONDS.map(b => `<tr>${b.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}
      </table>
      <p>Mỗi loại vật liệu dựa vào một kiểu liên kết: kim loại dựa vào liên kết kim loại, gốm dựa vào liên kết ion và cộng hóa trị, polymer dựa vào liên kết cộng hóa trị dọc theo mỗi chuỗi và liên kết thứ cấp giữa các chuỗi.</p>`,
    cam: { target: [ST.bond, 1.6, 0], az: 0, el: 4, dist: 42 }, lit: 'pair', look: {}, scene: 'bond',
    fig: "Một cặp ion và năng lượng của nó",
  },
  {
    kicker: '1.2', title: "Ô mạng cơ sở", sub: "ba hình lập phương tạo nên hầu hết các kim loại",
    body: `
      <p class="lede">Một <b>tinh thể</b> là các nguyên tử trên một <b>mạng tinh thể</b>, một mẫu lặp lại trong ba chiều. <b>Ô mạng cơ sở</b> là chiếc hộp nhỏ nhất mà khi xếp chồng mặt kề mặt sẽ dựng lại toàn bộ tinh thể. Hầu hết kim loại có một trong ba cấu trúc đơn giản.</p>
      <table class="data">
        <tr><th>cấu trúc</th><th>số nguyên tử trong mỗi ô</th><th>số phối trí</th><th>ví dụ</th></tr>
        <tr><td>lập phương đơn giản (SC)</td><td>${C.sc.n}</td><td>${C.sc.cn}</td><td>chỉ có polonium</td></tr>
        <tr><td>lập phương tâm khối (BCC)</td><td>${C.bcc.n}</td><td>${C.bcc.cn}</td><td>sắt (α), crom, vonfram</td></tr>
        <tr><td>lập phương tâm mặt (FCC)</td><td>${C.fcc.n}</td><td>${C.fcc.cn}</td><td>đồng, nhôm, niken, vàng</td></tr>
      </table>
      <p>Đếm số nguyên tử trong mỗi ô: một nguyên tử ở đỉnh được 8 ô chia sẻ, nên nó được tính <sup>1</sup>⁄<sub>8</sub>; một nguyên tử ở mặt (đỏ) được 2 ô chia sẻ, nên tính <sup>1</sup>⁄<sub>2</sub>; một nguyên tử ở tâm khối (xanh) chỉ thuộc về một ô.</p>
      <div class="eq">${tex(String.raw`n_\text{BCC} = 8\cdot\tfrac18 + 1 = 2,\qquad n_\text{FCC} = 8\cdot\tfrac18 + 6\cdot\tfrac12 = 4`)}</div>
      <p><b>Số phối trí</b> là số nguyên tử lân cận gần nhất mà mỗi nguyên tử chạm vào. Nhiều lân cận hơn, xếp chặt hơn.</p>`,
    cam: { target: [ST.cells, 0, 0], az: 18, el: 18, dist: 44 }, lit: 'fcc', look: {}, scene: 'cells',
    fig: "Lập phương đơn giản, tâm khối và tâm mặt",
  },
  {
    kicker: '1.3', title: "Các nguyên tử xếp chặt đến mức nào", sub: "cạnh ô từ bán kính, và hệ số xếp chặt",
    body: `
      <p class="lede">Coi các nguyên tử là những quả cầu cứng bán kính <i>R</i>. Trong mỗi ô, chúng chạm nhau dọc theo một đường, và điều đó xác định cạnh ô <i>a</i>.</p>
      <p>Trong BCC, các nguyên tử chạm nhau dọc theo <b>đường chéo khối</b> (đỏ, bên trái), đi qua đỉnh, tâm, đỉnh: <span class="nowrap">√3 <i>a</i> = 4<i>R</i></span>. Trong FCC, chúng chạm nhau dọc theo <b>đường chéo mặt</b> (bên phải), đỉnh, tâm mặt, đỉnh: <span class="nowrap">√2 <i>a</i> = 4<i>R</i></span>.</p>
      <div class="eq">${tex(String.raw`a_\text{BCC} = \frac{4R}{\sqrt3},\qquad a_\text{FCC} = 2R\sqrt2`)}</div>
      <p><b>Hệ số xếp chặt nguyên tử</b> là phần của ô được các nguyên tử lấp đầy:</p>
      <div class="eq">${tex(String.raw`\text{APF} = \frac{n\cdot\frac43\pi R^3}{a^3}`)}</div>
      <p>Lập phương đơn giản cho ${f(M.APF('sc'))}, BCC ${f(M.APF('bcc'))}, FCC ${f(M.APF('fcc'))}. Không cách sắp xếp các quả cầu bằng nhau nào vượt được ${f(M.APF('fcc'))}: FCC là một cấu trúc <b>xếp chặt</b>. Cách xếp chặt có ý nghĩa vượt ra ngoài hình học: các mặt phẳng xếp chặt là những mặt trượt khi một kim loại bị uốn (Chương 4).</p>`,
    cam: { target: [ST.packing, 0, 0], az: 22, el: 16, dist: 38 }, lit: 'fccdiag', look: {}, scene: 'packing',
    fig: "Các quả cầu chạm nhau dọc theo các đường chéo",
  },
  {
    kicker: '1.4', title: "Khối lượng riêng từ ô mạng cơ sở", sub: "khối lượng của một ô chia cho thể tích của một ô",
    body: `
      <p class="lede">Một tinh thể là ô mạng cơ sở của nó lặp lại, nên khối lượng riêng của tinh thể chính là của ô: khối lượng các nguyên tử trong một ô chia cho thể tích của ô.</p>
      <div class="eq">${tex(String.raw`\rho = \frac{nA}{V_C N_A}`)}</div>
      <p><i>n</i> nguyên tử trong mỗi ô, <i>A</i> là khối lượng nguyên tử, <i>V<sub>C</sub></i> = <i>a</i><sup>3</sup>, <i>N<sub>A</sub></i> = ${M.NA.toExponential(3).replace('e+', ' × 10<sup>')}</sup> nguyên tử/mol.</p>
      <p><b>Ví dụ: đồng.</b> FCC, <i>R</i> = ${cu[2]} nm, <i>A</i> = ${cu[3]} g/mol. Khi đó <i>a</i> = 2<i>R</i>√2 = ${aCu.toFixed(4)} nm = ${(aCu * 1e-7).toExponential(3).replace('e-', ' × 10<sup>−')}</sup> cm, và</p>
      <div class="eq">${tex(String.raw`\rho = \frac{(4)(${cu[3]})}{(${(aCu * 1e-7).toExponential(3).replace('e-', '\\times10^{-')}})^3\,\text{cm}^3\,(6.022\times10^{23})} = ${f(rhoCu)}\ \text{g/cm}^3`)}</div>
      <p>Khối lượng riêng đo được là ${cu[4]} g/cm<sup>3</sup>.</p>
      <table class="data">
        <tr><th>kim loại</th><th>cấu trúc</th><th><i>R</i> (nm)</th><th>ρ dự đoán</th><th>ρ đo được</th></tr>
        ${M.METALS.map(([n, k, R, A, rho]) => `<tr><td>${n}</td><td>${k.toUpperCase()}</td><td>${R}</td><td>${f(M.density(k, R, A))}</td><td>${rho}</td></tr>`).join('')}
      </table>
      <p>Những chênh lệch nhỏ là có thật: một tinh thể thật có nút khuyết và tạp chất (Chương 2), và bán kính cầu cứng tự nó là một giá trị trung bình.</p>`,
    cam: { target: [ST.block, 0, 0], az: 28, el: 22, dist: 30 }, lit: 'onecell', look: {}, scene: 'block',
    fig: "Một tinh thể là một ô lặp lại",
  },
  {
    kicker: '1.5', title: "Xếp chồng các lớp xếp chặt", sub: "HCP và FCC từ cùng các lớp",
    body: `
      <p class="lede">Đặt các quả cầu bằng nhau lên mặt bàn sát nhất có thể thì mỗi quả chạm sáu quả khác: một <b>lớp xếp chặt</b>, A. Lớp kế tiếp, B (xanh), nằm trong một nửa số hõm của A. Lớp thứ ba có một lựa chọn.</p>
      <p>Lại nằm trên A: <b>A B A B …</b>, cấu trúc <b>lục phương xếp chặt</b> (HCP) (bên trái), với ${M.HCP.n} nguyên tử trong mỗi ô lục phương và tỉ số chiều cao trên chiều rộng lí tưởng <i>c</i>/<i>a</i> = ${M.HCP.ca.toFixed(3)}. Magie, titan, kẽm và cobalt là HCP.</p>
      <p>Nằm trên những hõm mà A chưa che: <b>A B C A B C …</b> (C màu đỏ, bên phải). Đó là FCC, nhìn dọc theo đường chéo khối của nó: các lớp xếp chặt của nó là các mặt phẳng {111}.</p>
      <p>Cả hai cách xếp chồng đều lấp đầy cùng một phần không gian, ${f(M.HCP_APF)}, và đều cho mỗi nguyên tử ${M.HCP.cn} lân cận. Chúng khác nhau ở số cách mà các lớp xếp chặt có thể trượt: FCC có bốn tập hợp mặt phẳng xếp chặt, HCP chỉ có một. Đó phần lớn là lí do đồng và nhôm FCC dễ uốn ở nhiệt độ phòng còn magie HCP khó tạo hình hơn.</p>`,
    cam: { target: [ST.stack, 1.6, 0], az: 16, el: 24, dist: 36 }, lit: 'fccstack', look: {}, scene: 'stack',
    fig: "Xếp chồng các lớp xếp chặt",
  },
  {
    kicker: '1.6', title: "Phương và mặt phẳng", sub: "Chỉ số Miller",
    body: `
      <p class="lede">Trượt, nhiễu xạ và sinh trưởng đều xảy ra dọc theo những phương nhất định và trên những mặt phẳng nhất định, nên tinh thể cần một “địa chỉ” cho mỗi thứ. Các địa chỉ đó là <b>chỉ số Miller</b>, đo bằng đơn vị cạnh ô.</p>
      <p><b>Một phương</b> [<i>uvw</i>] (xanh): lấy tọa độ của đầu trừ đi tọa độ của đuôi rồi quy đồng để bỏ phân số. Từ (1, 0, 0) đến (0, 1, ½) là (−1, 1, ½), nên phương đó là [2̄21]: dấu gạch trên đánh dấu một chỉ số âm.</p>
      <p><b>Một mặt phẳng</b> (<i>hkl</i>) (đỏ): đọc xem nó cắt ba trục ở đâu, lấy nghịch đảo, rồi quy đồng để bỏ phân số. Một mặt phẳng song song với một trục cắt nó ở ∞, cho chỉ số 0.</p>
      <table class="data">
        <tr><th>điểm cắt trục</th><th>nghịch đảo</th><th>mặt phẳng</th></tr>
        ${M.PLANES.map(([n, ic]) => `<tr><td>${ic.map(v => v === Infinity ? '∞' : v === 0.5 ? '½' : v).join(', ')}</td><td>${M.millerOf(ic).join(', ')}</td><td>${n}</td></tr>`).join('')}
      </table>
      <p>Nếu một mặt phẳng đi qua gốc tọa độ, hãy dời gốc sang một đỉnh lân cận trước. Các mặt phẳng song song có cùng chỉ số: (100) là mọi mặt phẳng cách nhau một cạnh ô. Một họ các mặt phẳng tương đương được viết trong ngoặc nhọn, {111}; các phương tương đương thì trong dấu ngoặc góc, ⟨110⟩.</p>`,
    cam: { target: [ST.miller, 0, 0], az: 34, el: 22, dist: 30 }, lit: 'plane', look: {}, scene: 'miller',
    fig: "Các mặt phẳng và phương trong một ô lập phương",
  },
  {
    kicker: '1.7', title: "Nhiễu xạ tia X", sub: "đo khoảng cách giữa các mặt phẳng",
    body: `
      <p class="lede">Tia X có bước sóng gần bằng khoảng cách giữa các mặt phẳng nguyên tử, một phần mười nanomet, nên một tinh thể tán xạ chúng như một cách tử. Các tia phản xạ từ các mặt phẳng liên tiếp chỉ ra cùng pha ở những góc nhất định.</p>
      <p>Tia dưới đi xa hơn, bằng các đoạn đỏ: 2<i>d</i> sin θ. Khi đó là một số nguyên lần bước sóng, các tia cộng lại và đầu dò thấy một đỉnh. Đó là <b>định luật Bragg</b>:</p>
      <div class="eq">${tex(String.raw`n\lambda = 2d_{hkl}\sin\theta,\qquad d_{hkl} = \frac{a}{\sqrt{h^2+k^2+l^2}}\ \text{(cubic)}`)}</div>
      <p><b>Ví dụ.</b> Sắt α (BCC, <i>a</i> = ${X.a} nm), tia X của cobalt λ = ${X.lambda} nm, các mặt phẳng (220), bậc nhất:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}d_{220} &= \frac{${X.a}}{\sqrt{8}} = ${M.D220.toFixed(4)}\ \text{nm}\\ \sin\theta &= \frac{${X.lambda}}{2(${M.D220.toFixed(4)})} = ${(X.lambda / (2 * M.D220)).toFixed(4)}\\ 2\theta &= ${(2 * M.THETA).toFixed(1)}^\circ\end{aligned}`)}</div>
      <p>Một nhiễu xạ kế quét 2θ và ghi lại các đỉnh; các góc của chúng cho khoảng cách giữa các mặt phẳng, và từ đó suy ra cấu trúc và cạnh ô. Không phải mặt phẳng nào cũng nhiễu xạ: trong BCC chỉ các mặt phẳng có <i>h</i> + <i>k</i> + <i>l</i> chẵn mới nhiễu xạ; trong FCC, chỉ những mặt phẳng có <i>h</i>, <i>k</i>, <i>l</i> cùng lẻ hoặc cùng chẵn.</p>`,
    cam: { target: [ST.bragg + 1.6, 0, 0], az: 0, el: 2, dist: 40 }, lit: 'extra', look: {}, scene: 'bragg',
    fig: "Phản xạ Bragg",
  },
  {
    kicker: '1.8', title: "Hạt tinh thể và thủy tinh", sub: "đa tinh thể và chất rắn không tinh thể",
    body: `
      <p class="lede">Một vật đúc kim loại không phải là một tinh thể. Khi nó đông đặc, các tinh thể bắt đầu ở nhiều điểm (<b>mầm</b>) và lớn lên, mỗi tinh thể có hướng riêng, cho đến khi chúng gặp nhau. Mỗi tinh thể hoàn chỉnh là một <b>hạt</b>; nơi hai hạt gặp nhau là một <b>biên hạt</b>.</p>
      <p>Hầu hết kim loại và gốm kĩ thuật là <b>đa tinh thể</b>. Các hạt thường có bề ngang từ micromet đến milimet, và kích thước của chúng quan trọng: hạt nhỏ hơn làm kim loại bền hơn (Chương 4). Một <b>đơn tinh thể</b>, được nuôi không có biên nào cả, được dùng ở nơi biên hạt gây hại: tấm silicon và cánh tuabin của động cơ phản lực.</p>
      <p>Một đa tinh thể gồm các hạt định hướng ngẫu nhiên là <b>đẳng hướng</b>: có cùng tính chất theo mọi hướng, dù từng hạt riêng lẻ là <b>dị hướng</b>.</p>
      <p>Một số chất rắn không bao giờ kết tinh. Được làm nguội đủ nhanh, hoặc gồm các phân tử quá cồng kềnh để sắp thành trật tự, chúng giữ sự mất trật tự của chất lỏng: hoàn toàn không có mẫu trật tự xa (bên phải). Đó là các chất rắn <b>không tinh thể</b> hay <b>vô định hình</b>: kính cửa sổ, một phần của hầu hết polymer, và thủy tinh kim loại.</p>`,
    cam: { target: [ST.grains + 0.6, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'grain', look: {}, scene: 'grains',
    fig: "Các hạt lớn lên, và thủy tinh",
  },
];

export const PLATES = {
  fcccell: { text: "Ô mạng cơ sở của đồng: lập phương tâm mặt. Tám nguyên tử ở đỉnh, mỗi nguyên tử được tám ô chia sẻ, và sáu nguyên tử ở mặt (đỏ), mỗi nguyên tử được hai ô chia sẻ: bốn nguyên tử trong mỗi ô.", facts: () => [['structure', 'FCC'], ["cạnh ô a", `${aCu.toFixed(4)} nm`], ["số nguyên tử trong mỗi ô", `${C.fcc.n}`]] },
  ecurve: { text: "Thế năng của cặp theo khoảng cách: lực hút (−A/r) thắng ở xa, lực đẩy (B/rⁿ) thắng ở gần. Lực bằng trừ độ dốc.", facts: () => [['A', `${M.PAIR.A} eV·nm`], ['n', `${M.PAIR.n}`]] },
  well: { text: "Cực tiểu: lực tổng hợp bằng không, khoảng cách cân bằng. Độ sâu của nó là năng lượng liên kết.", facts: () => [['r₀', `${M.PAIR.r0} nm`], ['E₀', `${f(M.E0)} eV`]] },
  pair: { text: "Na⁺ (xanh) cố định và Cl⁻ (đỏ) chuyển động. Mũi tên là lực tổng hợp lên Cl⁻: hướng vào trong khi lực hút thắng, hướng ra ngoài khi chúng bị ép lại.", facts: s => { const r = M.bondR(M.U(s, 'bond')); return [['r', `${r.toFixed(3)} nm`], ['E', `${f(M.Epair(r))} eV`], ['force', M.Fpair(r) > 0 ? 'repulsive' : 'attractive']]; } },
  sc: { text: "Lập phương đơn giản: chỉ có một nguyên tử ở mỗi đỉnh. Mỗi nguyên tử chạm 6 lân cận. Xếp lỏng lẻo; chỉ có polonium có cấu trúc này.", facts: () => [["số nguyên tử trong mỗi ô", `${C.sc.n}`], ['coordination', `${C.sc.cn}`], ['APF', f(M.APF('sc'))]] },
  bcc: { text: "Lập phương tâm khối: các đỉnh cộng một nguyên tử ở tâm (xanh), nguyên tử này chạm cả tám đỉnh.", facts: () => [["số nguyên tử trong mỗi ô", `${C.bcc.n}`], ['coordination', `${C.bcc.cn}`], ['APF', f(M.APF('bcc'))]] },
  fcc: { text: "Lập phương tâm mặt: các đỉnh cộng một nguyên tử ở mỗi mặt (đỏ). Mỗi nguyên tử chạm 12 nguyên tử khác: xếp chặt.", facts: () => [["số nguyên tử trong mỗi ô", `${C.fcc.n}`], ['coordination', `${C.fcc.cn}`], ['APF', f(M.APF('fcc'))]] },
  bcchard: { text: "BCC với các quả cầu kích thước thật: các nguyên tử ở đỉnh không chạm nhau, chỉ có nguyên tử ở tâm chạm chúng.", facts: () => [['a', '4R/√3'], ['APF', f(M.APF('bcc'))]] },
  bccdiag: { text: "Đường chéo khối chứa đỉnh, tâm, đỉnh: bốn bán kính, dài √3·a.", facts: () => [['√3·a', '4R']] },
  fcchard: { text: "FCC với các quả cầu kích thước thật: mọi nguyên tử ở mặt chạm bốn đỉnh của mặt đó.", facts: () => [['a', '2R√2'], ['APF', f(M.APF('fcc'))]] },
  fccdiag: { text: "Một đường chéo mặt chứa đỉnh, tâm mặt, đỉnh: bốn bán kính, dài √2·a.", facts: () => [['√2·a', '4R']] },
  block: { text: `Một tinh thể đồng nhỏ: ${4 ** 3} ô mạng cơ sở. Một tinh thể thật rộng một milimet có khoảng 10¹⁹ ô.`, facts: () => [["số ô được hiển thị", `${4 ** 3}`], ["ρ dự đoán", `${f(rhoCu)} g/cm³`]] },
  onecell: { text: "Một ô mạng cơ sở: khối lượng của bốn nguyên tử trong thể tích a³. Dịch chuyển theo các cạnh ô nguyên, nó rơi vào một vị trí giống hệt: đó là điều làm nên một tinh thể.", facts: () => [['n', '4'], ['a³', `${(aCu ** 3).toFixed(5)} nm³`]] },
  hcp: { text: "Lục phương xếp chặt: A B A B …, lớp thứ ba nằm ngay trên lớp thứ nhất.", facts: () => [['coordination', `${M.HCP.cn}`], ['APF', f(M.HCP_APF)], ["c/a lí tưởng", M.HCP.ca.toFixed(3)]] },
  fccstack: { text: "Cùng các lớp đó xếp chồng A B C (C màu đỏ): lập phương tâm mặt, nhìn dọc theo một đường chéo khối.", facts: () => [['coordination', `${C.fcc.cn}`], ['APF', f(M.APF('fcc'))], ['layers', '{111}']] },
  cube: { text: "Ô quy chiếu: gốc ở một đỉnh, các trục dọc theo các cạnh, mọi độ dài tính bằng đơn vị cạnh ô a.", facts: () => [['units', 'a']] },
  plane: { text: "Một mặt phẳng: điểm cắt trục → nghịch đảo → bỏ phân số. Song song với một trục nghĩa là điểm cắt ∞, chỉ số 0.", facts: s => { const k = M.planeAt(M.U(s, 'miller')).k; return [['plane', M.PLANES[k][0]], ['intercepts', M.PLANES[k][1].map(v => v === Infinity ? '∞' : v).join(', ')]]; } },
  dir: { text: "Một phương: đầu trừ đuôi, quy về các số nguyên nhỏ nhất, trong dấu ngoặc vuông.", facts: s => { const k = M.planeAt(M.U(s, 'miller')).k; return [['direction', k < 3 ? M.DIRS[k][0] : '[2̄21]']]; } },
  planes: { text: "Các mặt phẳng nguyên tử song song, cách nhau một khoảng d. Trong một tinh thể lập phương, d chỉ phụ thuộc vào a và các chỉ số.", facts: () => [["d (lập phương)", 'a/√(h²+k²+l²)']] },
  rays: { text: "Tia X đến ở góc θ và đi ra ở góc θ, như thể bị phản xạ. Mỗi mặt phẳng gửi trở lại một chút; chúng cùng nhau triệt tiêu trừ khi cùng pha.", facts: s => [['θ', `${M.braggTh(M.U(s, 'bragg')).toFixed(1)}°`]] },
  extra: { text: "Quãng đường đi thêm của tia dưới, 2d sin θ. Một số nguyên lần bước sóng: một đỉnh nhiễu xạ.", facts: s => { const th = M.braggTh(M.U(s, 'bragg')); return [["2d sin θ", `${M.pathDiff(th).toFixed(2)} λ`], ["Góc Bragg ở đây", `${M.BRAGG.theta.toFixed(0)}°`]]; } },
  intensity: { text: "Điều đầu dò ghi lại khi góc quét: gần như không có gì, rồi một đỉnh nhọn ở nơi định luật Bragg đúng.", facts: () => [["đỉnh tại", `θ = ${M.BRAGG.theta.toFixed(0)}°`]] },
  grains: { text: "Một đa tinh thể đang đông đặc: các tinh thể lớn lên từ các mầm riêng rẽ, mỗi mạng quay theo hướng riêng, cho đến khi chúng gặp nhau ở các biên hạt.", facts: () => [['grains', `${M.GRAINS}`]] },
  grain: { text: "Một hạt: một đơn tinh thể. Biên của nó là nơi mạng của nó gặp mạng của hạt lân cận với một sự lệch.", facts: () => [['inside', "một hướng"]] },
  glass: { text: "Một chất rắn vô định hình: các nguyên tử ở khoảng cách gần đúng với lân cận của chúng, nhưng không có mẫu lặp lại.", facts: () => [["trật tự xa", 'none']] },
};
