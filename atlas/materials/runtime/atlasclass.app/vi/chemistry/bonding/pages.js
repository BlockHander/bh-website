// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const sgn = x => x > 0 ? `+${x}` : x < 0 ? `−${-x}` : '0';
const L = k => M.LATTICE.find(x => x.f === k);
const NaF = L('NaF'), MgO = L('MgO'), RATIO = M.coulomb(MgO) / M.coulomb(NaF);
const sub = s => s.replace(/(\d+)/g, '<sub>$1</sub>');

export const PAGES = [
  {
    kicker: "Chương 2", title: "Cấu trúc và tính chất của hợp chất", sub: "liên kết và hình dạng chúng tạo ra",
    body: `
      <p class="lede">Các nguyên tử liên kết với nhau vì electron bị hút bởi hai hạt nhân cùng lúc có năng lượng thấp hơn electron chỉ bị một hạt nhân giữ. Cách các electron phân bố quyết định phần còn lại: loại liên kết, hình dạng phân tử và tính chất của chất.</p>
      <p>Electron có thể được dùng chung đều, dùng chung không đều, chuyển từ nguyên tử này sang nguyên tử khác, hoặc dùng chung trong cả khối kim loại. Đó là liên kết cộng hóa trị, cộng hóa trị phân cực, ion và kim loại.</p>
      <p>Trong một phân tử, các cặp electron quanh mỗi nguyên tử đẩy nhau ra xa nhất có thể. Điều đó quyết định hình dạng. Hình này cho một nguyên tử trung tâm qua ${M.SHAPES.length} phân tử: khi thêm hoặc đổi các liên kết và cặp electron tự do (đỏ), hình dạng thay đổi.</p>
      <p>Chương này nói về các loại liên kết, đường cong năng lượng quyết định độ dài liên kết, chất rắn ion và kim loại, sơ đồ Lewis, cộng hưởng và điện tích hình thức, cùng hình dạng, độ phân cực và sự lai hóa suy ra từ chúng.</p>`,
    cam: { target: [ST.vsepr, -0.6, 0], az: 18, el: 14, dist: 15 }, lit: 'lone', look: {}, scene: 'vsepr',
    fig: "Miền electron và hình dạng phân tử",
  },
  {
    kicker: '2.1', title: "Các loại liên kết hóa học", sub: "dùng chung, bị kéo lệch, bị chuyển hẳn",
    body: `
      <p class="lede">Liên kết là hai hạt nhân cùng hút các electron. Loại liên kết nào được tạo thành phụ thuộc vào lực hút của mỗi nguyên tử lên các electron đó.</p>
      <p><b>Độ âm điện</b> là khả năng hút electron liên kết của một nguyên tử. Nó tăng dần theo chu kì và giảm dần xuống nhóm; fluorine có độ âm điện cao nhất. Giá trị theo thang Pauling:</p>
      <table class="data">
        <tr>${['H', 'C', 'N', 'O', 'F', "Na", "Cl"].map(e => `<th>${e}</th>`).join('')}</tr>
        <tr>${['H', 'C', 'N', 'O', 'F', "Na", "Cl"].map(e => `<td>${M.EN[e].toFixed(2)}</td>`).join('')}</tr>
      </table>
      <p>Hai nguyên tử giống nhau dùng chung cặp electron đều nhau: liên kết <b>cộng hóa trị không phân cực</b>. Giữa hai phi kim khác nhau, cặp electron nằm gần nguyên tử có độ âm điện lớn hơn, nguyên tử này mang điện tích âm một phần, δ−; nguyên tử kia mang δ+. Đó là liên kết <b>cộng hóa trị phân cực</b>. Giữa kim loại và phi kim, electron coi như được chuyển hẳn, tạo cation và anion giữ nhau bằng lực hút: liên kết <b>ion</b>.</p>
      <table class="data">
        <tr><th>liên kết</th><th>ΔEN</th><th>loại</th></tr>
        ${M.BONDS.map(B => `<tr><td>${B.a}–${B.b}</td><td>${f(M.dEN(B.a, B.b))}</td><td>${B.kind}</td></tr>`).join('')}
      </table>
      <p>Hiệu độ âm điện càng lớn, liên kết càng phân cực; không có ranh giới rõ ràng giữa cộng hóa trị phân cực và ion. Theo quy tắc thực hành, kim loại với phi kim là ion và phi kim với phi kim là cộng hóa trị, nhưng bằng chứng tốt nhất là tính chất của chất. Các nguyên tử kim loại liên kết với nhau dùng chung electron hóa trị trong cả khối: liên kết <b>kim loại</b> (2.4).</p>`,
    cam: { target: [ST.types, -0.2, 0], az: 0, el: 6, dist: 22 }, lit: 'cloud', look: {}, scene: 'types',
    fig: "Vị trí của cặp electron liên kết",
  },
  {
    kicker: '2.2', title: "Lực nội phân tử và thế năng", sub: "vì sao liên kết có độ dài",
    body: `
      <p class="lede">Khi hai nguyên tử hydrogen lại gần nhau, mỗi electron bị hút về cả hai hạt nhân và năng lượng giảm. Đẩy lại gần hơn nữa, hai hạt nhân đẩy nhau và năng lượng tăng mạnh.</p>
      <p>Đồ thị biểu diễn thế năng theo khoảng cách <i>r</i> giữa hai hạt nhân; mức không ứng với hai nguyên tử ở rất xa nhau. Đáy của giếng thế là nơi lực hút và lực đẩy cân bằng:</p>
      <ul>
        <li>khoảng cách tại đó là <b>độ dài liên kết</b>, ${M.H2.re} pm đối với H<sub>2</sub>;</li>
        <li>độ sâu của giếng là <b>năng lượng liên kết</b>, ${M.H2.De} kJ/mol: năng lượng cần để tách hai nguyên tử ra.</li>
      </ul>
      <p>Các mũi tên đỏ trên nguyên tử chỉ lực tổng hợp: hướng vào trong khi xa hơn ${M.H2.re} pm, hướng ra ngoài khi gần hơn.</p>
      <p><b>Trên mỗi liên kết.</b> ${tex.inline(String.raw`\dfrac{${M.H2.De}\,000\ \text{J/mol}}{6.022\times10^{23}\ \text{mol}^{-1}} = ${(M.perBond(M.H2.De) * 1e19).toFixed(2)}\times10^{-19}\ \text{J}`)} cho một liên kết H–H.</p>
      <p>Cl<sub>2</sub> (xanh lam) có nguyên tử lớn hơn: giếng thế nằm xa hơn, ở ${M.CL2.re} pm, và nông hơn, ${M.CL2.De} kJ/mol. Nhiều cặp electron dùng chung hơn giữa cùng hai nguyên tử tạo liên kết ngắn hơn, bền hơn:</p>
      <table class="data">
        <tr><th>liên kết</th><th>bậc</th><th>độ dài (pm)</th><th>năng lượng (kJ/mol)</th></tr>
        ${M.ORDER.map(b => `<tr><td>${b.name}</td><td>${b.order}</td><td>${b.len}</td><td>${b.E}</td></tr>`).join('')}
      </table>
      <p>Giữa các ion, lực hút tuân theo định luật Coulomb, ${tex.inline(String.raw`F \propto \dfrac{q_1 q_2}{r^2}`)}: điện tích càng lớn và ion càng nhỏ thì hút càng mạnh.</p>`,
    cam: { target: [ST.pe + 0.3, 0.1, 0], az: 0, el: 3, dist: 37 }, lit: 'h2curve', look: {}, scene: 'pe',
    fig: "Năng lượng của hai nguyên tử H theo khoảng cách",
  },
  {
    kicker: '2.3', title: "Cấu trúc của chất rắn ion", sub: "mạng tinh thể gồm các điện tích xen kẽ",
    body: `
      <p class="lede">Chất rắn ion không có phân tử. Các cation và anion xếp chồng thành một <b>mạng tinh thể</b> ba chiều lặp lại, sao cho mỗi ion được bao quanh bởi các ion mang điện tích trái dấu.</p>
      <p>Trong sodium chloride, mỗi Na<sup>+</sup> có sáu ion Cl<sup>−</sup> lân cận và mỗi Cl<sup>−</sup> có sáu ion Na<sup>+</sup>, cách nhau ${M.NACL_D} pm. Cách sắp xếp này giữ lực hút cao nhất và lực đẩy thấp nhất có thể. Cl<sup>−</sup> (${M.ION['Cl−']} pm) lớn hơn nhiều so với Na<sup>+</sup> (${M.ION['Na+']} pm): thêm một electron làm anion lớn hơn nguyên tử, bớt một electron làm cation nhỏ hơn.</p>
      <p>Độ bền của mạng tinh thể tuân theo định luật Coulomb theo điện tích các ion và khoảng cách giữa các tâm ion:</p>
      <table class="data">
        <tr><th>chất rắn</th><th>điện tích</th><th><i>d</i> (pm)</th><th>năng lượng mạng tinh thể (kJ/mol)</th></tr>
        ${M.LATTICE.map(x => `<tr><td>${sub(x.f)}</td><td>±${x.q}</td><td>${M.dIon(x)}</td><td>${x.U}</td></tr>`).join('')}
      </table>
      <p><b>Ví dụ.</b> So sánh MgO với NaF: khoảng cách gần nhau (${M.dIon(MgO)} và ${M.dIon(NaF)} pm), nhưng điện tích gấp đôi:</p>
      <div class="eq">${tex(String.raw`\frac{F_\text{MgO}}{F_\text{NaF}} = \frac{2\cdot2/${M.dIon(MgO)}^2}{1\cdot1/${M.dIon(NaF)}^2} = ${RATIO.toFixed(1)}`)}</div>
      <p>Vì vậy MgO nóng chảy ở nhiệt độ cao hơn nhiều (${MgO.mp} °C so với ${NaF.mp} °C của NaF). Điện tích quan trọng hơn kích thước.</p>
      <p>Cùng bức tranh đó giải thích các tính chất. Chất rắn ion cứng, có nhiệt độ nóng chảy cao. Chúng <b>giòn</b>: trượt một lớp đi một ion thì các điện tích cùng dấu nằm đối diện nhau, đẩy nhau và tinh thể bị tách vỡ. Ở thể rắn chúng không dẫn điện vì các ion bị cố định; khi nóng chảy hoặc hòa tan, các ion chuyển động và tải dòng điện.</p>`,
    cam: { target: [ST.ionic, 0.3, 0], az: 24, el: 18, dist: 28 }, lit: 'cations', look: {}, scene: 'ionic',
    fig: "Natri clorua bị trượt lớp",
  },
  {
    kicker: '2.4', title: "Cấu trúc của kim loại và hợp kim", sub: "các cation trong biển electron",
    body: `      <p class="lede">Trong kim loại, các electron hóa trị rời khỏi nguyên tử của chúng và chuyển động trong toàn bộ khối rắn. Kim loại là một mạng lưới các cation được giữ với nhau bởi <b>biển electron tự do (không định xứ)</b> này.</p>
      <p>Điều đó giải thích các tính chất của kim loại. Kim loại <b>dẫn</b> điện và dẫn nhiệt, vì các electron có thể chuyển động tự do. Kim loại có tính <b>dẻo</b> và <b>dễ kéo dài</b>: một lớp cation có thể trượt qua lớp bên cạnh mà không phá vỡ gì, vì các electron đi theo cùng và không bao giờ có các điện tích cùng dấu bị đẩy đối diện nhau. So sánh với tinh thể ion ở mục 2.3.</p>
      <p><b>Hợp kim</b> là hỗn hợp của một kim loại với các nguyên tố khác, và vẫn giữ các tính chất kim loại.</p>
      <ul>
        <li>Trong <b>hợp kim thay thế</b>, các nguyên tử có kích thước tương đương, và nguyên tử này thay thế nguyên tử kia tại các vị trí nút mạng. Đồng thau: kẽm (${M.RAD.Zn} pm) trong đồng (${M.RAD.Cu} pm), bán kính chênh nhau ${(M.radiusDiff("Cu", "Zn") * 100).toFixed(1)}%. Khối lượng riêng của nó nằm giữa khối lượng riêng của hai kim loại.</li>
        <li>Trong <b>hợp kim xen kẽ</b>, các nguyên tử nhỏ hơn nhiều lấp vào các lỗ trống giữa các nguyên tử lớn hơn. Thép: carbon (${M.RAD.C} pm) trong sắt (${M.RAD.Fe} pm). Các nguyên tử nhỏ liên kết vào mạng và làm kẹt các lớp, nên thép cứng hơn, và kém dẻo, kém dễ kéo dài hơn sắt.</li>
      </ul>
      <p>Trong hình, các hàng trên cùng bị đẩy lệch sang một bên một nguyên tử: đồng và đồng thau trượt; thép bị kẹt.</p>`,
    cam: { target: [ST.metal, 0.2, 0], az: 0, el: 8, dist: 41 }, lit: 'sea', look: {}, scene: 'metal',
    fig: "Đồng, đồng thau và thép",
  },
  {
    kicker: '2.5', title: "Công thức Lewis", sub: "sắp xếp các electron hóa trị",
    body: `      <p class="lede"><b>Công thức Lewis</b> cho thấy mọi electron hóa trị trong một phân tử hoặc ion, dưới dạng các cặp liên kết (gạch) giữa các nguyên tử và các cặp electron tự do (chấm) trên một nguyên tử.</p>
      <p>Vẽ CO<sub>2</sub>, từng bước:</p>
      <ol>
        <li><b>Đếm</b> số electron hóa trị: ${tex.inline(String.raw`4 + 2\times6 = ${M.CO2_E}`)}. Cộng thêm một cho mỗi điện tích âm của ion; bớt đi một cho mỗi điện tích dương.</li>
        <li><b>Nối</b> các nguyên tử bằng liên kết đơn. Nguyên tử có độ âm điện nhỏ nhất đứng ở giữa; H không bao giờ là nguyên tử trung tâm. Đã dùng ${4} electron.</li>
        <li><b>Điền</b> cho các nguyên tử ngoài đủ tám electron bằng các cặp electron tự do. Đã dùng hết ${M.CO2_E}, nhưng carbon mới chỉ có bốn.</li>
        <li>Nếu nguyên tử trung tâm còn thiếu, hãy <b>chuyển</b> các cặp electron tự do từ các nguyên tử ngoài thành liên kết. Hai lần chuyển cho ra O=C=O, và mọi nguyên tử đều đủ octet.</li>
      </ol>
      <p>Khi tính octet, cặp liên kết được tính cho cả hai nguyên tử. Hydrogen chứa hai electron, không phải tám.</p>
      <p><b>Ví dụ.</b> NH<sub>3</sub> có ${tex.inline(String.raw`5 + 3\times1 = ${M.NH3_E}`)} electron hóa trị: ba liên kết N–H dùng sáu, và hai electron còn lại là một cặp electron tự do trên N.</p>
      <p>Không phải phân tử nào cũng tuân theo quy tắc octet. Boron trong BF<sub>3</sub> có sáu electron. NO có số lẻ electron, 11, nên một nguyên tử phải thiếu. Các nguyên tử ở chu kì 3 trở đi có thể chứa nhiều hơn tám, như S trong SF<sub>6</sub> (mười hai) và P trong PCl<sub>5</sub> (mười).</p>`,
    cam: { target: [ST.lewis, 0.1, 0], az: 0, el: 6, dist: 19 }, lit: 'moved', look: {}, scene: 'lewis',
    fig: "Vẽ công thức Lewis của CO₂",
  },
  {
    kicker: '2.6', title: "Cộng hưởng và điện tích hình thức", sub: "chọn và kết hợp các công thức Lewis",
    body: `      <p class="lede">Một số phân tử và ion có nhiều hơn một công thức Lewis hợp lệ. Điện tích hình thức chọn ra công thức tốt nhất; cộng hưởng kết hợp các công thức tương đương.</p>
      <p><b>Điện tích hình thức</b> là điện tích mà một nguyên tử sẽ mang nếu mọi cặp liên kết được chia đều hoàn toàn:</p>
      <div class="eq">${tex(String.raw`\text{FC} = V - L - \tfrac12 B`)}</div>
      <p>với <i>V</i> là số electron hóa trị của nguyên tử, <i>L</i> là số electron trong các cặp electron tự do của nó, <i>B</i> là số electron liên kết của nó. Tổng các điện tích hình thức bằng điện tích của tiểu phân. Công thức tốt nhất có các điện tích hình thức càng gần 0 càng tốt, và đặt điện tích hình thức âm (nếu có) lên nguyên tử có độ âm điện lớn hơn.</p>
      <table class="data">
        <tr><th>CO<sub>2</sub></th><th>O</th><th>C</th><th>O</th></tr>
        <tr><td>O=C=O</td>${M.CO2_FC.double.map(v => `<td>${sgn(v)}</td>`).join('')}</tr>
        <tr><td>O≡C–O</td>${M.CO2_FC.triple.map(v => `<td>${sgn(v)}</td>`).join('')}</tr>
      </table>
      <p>O=C=O thắng: toàn số 0.</p>
      <p><b>Cộng hưởng.</b> Nitrate, NO<sub>3</sub><sup>−</sup>, có ${M.NO3_E} electron hóa trị. Có ba công thức phù hợp, giống nhau trừ việc O nào giữ liên kết đôi. Trong mỗi công thức, N có điện tích hình thức ${sgn(M.FC_NO3.N)}, O liên kết đôi có ${sgn(M.FC_NO3.Od)}, các O liên kết đơn có ${sgn(M.FC_NO3.Os)}: tổng là −1.</p>
      <p>Ion không giống công thức nào trong số đó. Nó là <b>lai hóa cộng hưởng</b>, tức là trung bình: cặp π được <b>giải tỏa (không định xứ)</b> trên cả ba liên kết. Mỗi liên kết N–O có bậc liên kết (2 + 1 + 1)/3 = 4/3, cả ba có cùng độ dài, nằm giữa liên kết đơn và liên kết đôi, và mỗi O mang −⅔. Ion không chuyển đổi qua lại giữa các cấu trúc.</p>`,
    cam: { target: [ST.res, -0.1, 0], az: 0, el: 5, dist: 19 }, lit: 'pis', look: {}, scene: 'res',
    fig: "Nitrat: ba cấu trúc, một dạng lai hóa cộng hưởng",
  },
  {
    kicker: '2.7', title: "Thuyết VSEPR và hình dạng phân tử", sub: "các vùng electron đẩy nhau ra xa",
    body: `      <p class="lede">Các cặp electron quanh nguyên tử trung tâm đẩy nhau và dàn ra xa nhau nhất có thể. Đó là <b>thuyết đẩy giữa các cặp electron lớp hóa trị</b>, VSEPR.</p>
      <p>Đếm <b>miền electron</b> trên nguyên tử trung tâm: mỗi cặp electron tự do là một miền, và mỗi liên kết là một miền, dù là liên kết đơn, đôi hay ba. Số miền quyết định cách sắp xếp của chúng; <b>dạng hình học của phân tử</b> được gọi tên chỉ dựa vào các nguyên tử.</p>
      <table class="data">
        <tr><th></th><th>số miền</th><th>cặp electron tự do</th><th>dạng hình học</th><th>góc</th></tr>
        ${M.SHAPES.map(S => `<tr><td>${S.f}</td><td>${S.n}</td><td>${S.lone.length}</td><td>${S.shape}</td><td>${S.angle}</td></tr>`).join('')}
      </table>
      <p>Một cặp electron tự do chỉ bị một hạt nhân giữ và trải rộng hơn cặp liên kết, nên nó ép các liên kết lại gần nhau: CH<sub>4</sub>, NH<sub>3</sub> và H<sub>2</sub>O đều có bốn miền, nhưng góc của chúng giảm từ 109.5° xuống 107° rồi 104.5°.</p>
      <p>Với năm miền, các cặp electron tự do chiếm vị trí xích đạo, nơi chúng có nhiều chỗ nhất. Với sáu miền, hai cặp electron tự do nằm đối diện nhau.</p>`,
    cam: { target: [ST.vsepr, -0.3, 0], az: 10, el: 12, dist: 20 }, lit: 'bonded', look: {}, scene: 'vsepr',
    fig: "Các dạng hình học theo VSEPR",
  },
  {
    kicker: '2.7', title: "Độ phân cực của phân tử", sub: "các momen lưỡng cực liên kết cộng lại hoặc triệt tiêu",
    body: `      <p class="lede">Một phân tử <b>phân cực</b> nếu điện tích của nó lệch: một đầu δ+, đầu kia δ−. Điều đó cần có các liên kết phân cực và một dạng hình học mà chúng không triệt tiêu nhau.</p>
      <p>Mỗi liên kết phân cực có một <b>momen lưỡng cực liên kết</b>, vẽ bằng mũi tên hướng về nguyên tử có độ âm điện lớn hơn. <b>Momen lưỡng cực tổng</b> của phân tử là tổng vectơ của chúng.</p>
      <ul>
        <li>CO<sub>2</sub> có dạng thẳng. Hai momen lưỡng cực C=O bằng nhau và ngược chiều, nên nó <b>không phân cực</b>, dù cả hai liên kết đều phân cực. BF<sub>3</sub> (tam giác phẳng) cùng CH<sub>4</sub> và CCl<sub>4</sub> (tứ diện) triệt tiêu theo cách tương tự.</li>
        <li>H<sub>2</sub>O có dạng gấp khúc. Hai momen lưỡng cực O–H hướng một phần về cùng phía và cộng lại thành momen lưỡng cực tổng hướng về O: nó <b>phân cực</b>. NH<sub>3</sub> cũng vậy, dạng chóp với cặp electron tự do ở đỉnh.</li>
        <li>Thay bất kì nguyên tử nào trong một dạng đối xứng sẽ phá vỡ sự cân bằng: CH<sub>2</sub>Cl<sub>2</sub> phân cực.</li>
      </ul>
      <p>Giữa hai bản tích điện, một phân tử phân cực chịu một lực làm quay. Nước xoay sao cho đầu O hướng về bản dương và đầu H hướng về bản âm. CO<sub>2</sub> không chịu lực quay tổng và tiếp tục quay tự do.</p>
      <p>Một cặp electron tự do trên nguyên tử trung tâm thường có nghĩa là phân tử phân cực, trừ khi dạng hình học vẫn đối xứng, như trong XeF<sub>2</sub> (thẳng) và XeF<sub>4</sub> (vuông phẳng).</p>`,
    cam: { target: [ST.polar, 0, 0], az: 0, el: 6, dist: 22 }, lit: 'dipole', look: {}, scene: 'polar',
    fig: "Phân tử phân cực và không phân cực trong điện trường",
  },
  {
    kicker: '2.7', title: "Lai hóa, liên kết σ và π", sub: "liên kết đôi được tạo thành từ gì",
    body: `      <p class="lede">Liên kết đầu tiên giữa hai nguyên tử là <b>liên kết σ (sigma)</b>: các orbital xen phủ đầu với đầu, trên đường nối hai hạt nhân. Liên kết thứ hai hoặc thứ ba là <b>liên kết π (pi)</b>: các orbital p xen phủ bên, ở phía trên và phía dưới đường đó.</p>
      <table class="data">
        <tr><th></th><th>C–C</th><th>σ</th><th>π</th><th>mỗi C</th><th>góc</th></tr>
        ${M.SIGMA.map(m => `<tr><td>${m.f}</td><td>${m.cc}</td><td>${m.sigma}</td><td>${m.pi}</td><td>${m.hyb}</td><td>${m.angle}</td></tr>`).join('')}
      </table>
      <p>Liên kết đơn là một σ; liên kết đôi là một σ và một π; liên kết ba là một σ và hai π. Mọi liên kết C–H đều là σ.</p>
      <p>Liên kết σ đối xứng quanh trục của nó, nên hai đầu của ethane quay tự do. Liên kết π cần hai orbital p song song: xoắn một đầu sẽ làm đứt nó, nên ethene được giữ phẳng, đó là lí do liên kết C=C không quay được.</p>
      <p><b>Lai hóa</b> gán nhãn cho nguyên tử trung tâm theo số miền electron của nó: hai miền là <b>sp</b> (thẳng, 180°), ba miền là <b>sp²</b> (tam giác phẳng, 120°), bốn miền là <b>sp³</b> (tứ diện, 109.5°). Trong nitrate (2.6), N có ba miền: sp². Đề thi AP chỉ hỏi sp, sp² và sp³, không hỏi cách suy ra các orbital lai hóa.</p>`,
    cam: { target: [ST.sigma, 0, 0], az: 20, el: 12, dist: 27 }, lit: 'pi', look: {}, scene: 'sigma',
    fig: "liên kết σ cho phép xoay; liên kết π giữ cố định",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const now21 = s => M.typesNow(M.tOf(s, 'types'));
const nowS = s => M.vseprNow(M.tOf(s, 'vsepr'));
export const PLATES = {
  pair: { text: "Hai nguyên tử nối với nhau bằng một cặp liên kết. Nguyên tử bên trái có độ âm điện thấp hơn; cặp electron được vẽ lệch về phía nguyên tử bên phải.", facts: s => { const B = now21(s); return [['bond', `${B.a}–${B.b}`], [`Độ âm điện của ${B.a}`, M.EN[B.a].toFixed(2)], [`Độ âm điện của ${B.b}`, M.EN[B.b].toFixed(2)]]; } },
  cloud: { text: "Hai electron liên kết và vùng mà chúng có khả năng xuất hiện. Lực hút bằng nhau giữ vùng đó ở giữa; lực hút không bằng nhau làm nó lệch đi, tạo ra các điện tích riêng phần; khi hiệu độ âm điện giữa kim loại và phi kim lớn, nó chuyển hẳn sang một nguyên tử: tạo thành ion.", facts: s => { const B = now21(s); return [['ΔEN', f(M.dEN(B.a, B.b))], ['type', B.kind]]; } },
  scale: { text: "Hiệu độ âm điện, từ 0 (các nguyên tử giống hệt nhau) trở lên. Đây là một dải liên tục: liên kết cộng hóa trị phân cực chuyển dần sang liên kết ion mà không có ranh giới rõ ràng.", facts: s => [["liên kết này", f(M.dEN(now21(s).a, now21(s).b))]] },
  h2curve: { text: "Thế năng của hai nguyên tử hydrogen theo khoảng cách giữa hai hạt nhân. Khi ở xa nhau, bằng không; khi lại gần, thế năng giảm xuống vì cả hai hạt nhân đều hút cả hai electron; khi quá gần, thế năng tăng vọt vì các hạt nhân đẩy nhau.", facts: () => [["độ dài liên kết", `${M.H2.re} pm`], ["năng lượng liên kết", `${M.H2.De} kJ/mol`]] },
  cl2curve: { text: "Đường cong tương tự cho Cl₂. Nguyên tử lớn hơn: liên kết dài hơn và hố thế nông hơn.", facts: () => [["độ dài liên kết", `${M.CL2.re} pm`], ["năng lượng liên kết", `${M.CL2.De} kJ/mol`]] },
  well: { text: "Điểm cực tiểu: khoảng cách tại đó là độ dài liên kết, độ sâu dưới mức không là năng lượng liên kết, tức năng lượng cần để tách các nguyên tử ra.", facts: () => [["r tại cực tiểu", `${M.H2.re} pm`], ['depth', `${M.H2.De} kJ/mol`], ["mỗi liên kết", `${(M.perBond(M.H2.De) * 1e19).toFixed(2)} × 10⁻¹⁹ J`]] },
  ball: { text: "Năng lượng của cặp nguyên tử ở khoảng cách hiện tại.", facts: s => { const r = M.peR(M.tOf(s, 'pe')); return [['r', `${r.toFixed(0)} pm`], ['E', `${f(M.EH2(r), 0)} kJ/mol`]]; } },
  atoms: { text: "Hai nguyên tử H, mỗi nguyên tử gồm một hạt nhân (một proton) và một electron. Các mũi tên đỏ cho thấy lực tổng hợp tác dụng lên mỗi hạt nhân: hút lại gần nhau khi ở xa hơn độ dài liên kết, đẩy ra xa nhau khi ở trong độ dài liên kết.", facts: s => { const r = M.peR(M.tOf(s, 'pe')); return [['r', `${r.toFixed(0)} pm`], ["hợp lực", Math.abs(r - M.H2.re) < 3 ? "không có: cân bằng" : r > M.H2.re ? 'attraction' : 'repulsion']]; } },
  anions: { text: "Các ion chloride, Cl⁻. Mỗi ion được bao quanh bởi sáu ion Na⁺.", facts: () => [['radius', `${M.ION['Cl−']} pm`], ["các ion lân cận gần nhất", "6 Na⁺"], ["khoảng cách Na–Cl", `${M.NACL_D} pm`]] },
  cations: { text: "Các ion sodium, Na⁺. Nhỏ hơn nguyên tử Na (đã mất lớp ngoài cùng), mỗi ion được bao quanh bởi sáu ion Cl⁻.", facts: () => [['radius', `${M.ION['Na+']} pm`], ["các ion lân cận gần nhất", "6 Cl⁻"]] },
  slip: { text: "Trượt các lớp trên cùng đi một ion thì mỗi ion nằm ngay trên một ion cùng điện tích. Lực đẩy làm tinh thể tách ra: đó là lí do các chất rắn ion giòn.", facts: s => { const h = M.shearAt(M.tOf(s, 'ionic')); return [['slip', `${h.s.toFixed(2)} ion`], ["các điện tích cùng dấu đối diện nhau", h.s > 0.95 ? 'yes' : 'no']]; } },
  sea: { text: "Các electron hóa trị thuộc về toàn bộ kim loại, chuyển động giữa các cation. Chúng dẫn điện và dẫn nhiệt, đồng thời giữ các cation lại với nhau dù chúng sắp xếp theo cách nào.", facts: () => [['in', "đồng, đồng thau và thép đều như vậy"]] },
  cu: { text: "Đồng nguyên chất: chỉ có một loại cation với một kích thước. Một hàng bị đẩy lệch đi một nguyên tử vẫn tạo ra cách sắp xếp giống hệt, nên kim loại bị uốn cong chứ không gãy.", facts: () => [["bán kính Cu", `${M.RAD.Cu} pm`]] },
  brass: { text: "Đồng thau: các nguyên tử kẽm thay thế nguyên tử đồng tại các nút mạng. Kích thước gần nhau nên mạng tinh thể hầu như không thay đổi.", facts: () => [["bán kính Zn", `${M.RAD.Zn} pm`], ["chênh lệch so với Cu", `${(M.radiusDiff("Cu", "Zn") * 100).toFixed(1)}%`]] },
  steel: { text: "Thép: các nguyên tử carbon nằm trong các lỗ trống giữa các nguyên tử sắt. Chúng khóa các lớp lại nên hàng nguyên tử không trượt được: thép bền hơn và cứng hơn sắt, nhưng kém dễ dát mỏng hơn.", facts: () => [["bán kính C", `${M.RAD.C} pm`], ["bán kính Fe", `${M.RAD.Fe} pm`]] },
  atomsL: { text: "O, C, O. Carbon có độ âm điện nhỏ nhất nên nằm ở giữa.", facts: () => [["electron hóa trị", `4 + 6 + 6 = ${M.CO2_E}`]] },
  bondpairs: { text: "Cặp electron liên kết: mỗi cặp được tính vào octet của cả hai nguyên tử mà nó nối. Trong công thức Lewis, đó là một gạch nối.", facts: () => [["trong CO₂", "4 cặp: hai liên kết đôi"]] },
  lonepairs: { text: "Cặp electron tự do: các electron chỉ thuộc về một nguyên tử.", facts: () => [["cuối cùng, trên mỗi O", "2 cặp"]] },
  moved: { text: "Sau khi đặt các cặp electron tự do, carbon chỉ có bốn electron. Một cặp electron tự do của mỗi oxygen trở thành liên kết thứ hai, và mọi nguyên tử đều có tám electron.", facts: s => [['step', `${M.lewisAt(M.tOf(s, 'lewis')).i + 1} of ${M.LEWIS.steps}`]] },
  nitrogen: { text: "Nguyên tử nitrogen: trong mọi cấu trúc đều có một liên kết đôi và hai liên kết đơn, tám electron liên kết và không có cặp electron tự do.", facts: () => [["điện tích hình thức", `5 − 0 − 8/2 = ${sgn(M.FC_NO3.N)}`]] },
  oxygens: { text: "Ba nguyên tử oxygen. Điện tích hình thức là 0 khi tạo liên kết đôi, −1 khi tạo liên kết đơn; trong cấu trúc lai hóa, mỗi nguyên tử là −⅔.", facts: () => [["liên kết đôi", `6 − 4 − 4/2 = ${sgn(M.FC_NO3.Od)}`], ["liên kết đơn", `6 − 6 − 2/2 = ${sgn(M.FC_NO3.Os)}`]] },
  sigmas: { text: "Ba liên kết σ N–O, có mặt trong mọi cấu trúc cộng hưởng.", facts: () => [["liên kết σ", '3']] },
  pis: { text: "Một cặp π. Trong mỗi cấu trúc, nó nằm ở một liên kết N–O; trong ion thực, nó trải đều trên cả ba liên kết, mỗi liên kết một phần ba.", facts: s => { const c = M.tOf(s, 'res'); return [0, 1, 2].map(k => [`bậc liên kết ${k + 1}`, (1 + M.piWeight(c, k)).toFixed(2)]); } },
  centre: { text: "Nguyên tử trung tâm. Các miền electron của nó, cả liên kết lẫn cặp electron tự do, dàn ra xa nhau nhất có thể.", facts: s => { const S = nowS(s); return [['molecule', M.plain(S.f)], ['domains', `${S.n}`], ['hybridization', S.hyb || "vượt quá sp³: không thi"]]; } },
  bonded: { text: "Các nguyên tử liên kết với nguyên tử trung tâm. Tên dạng hình học được đặt theo vị trí của chúng; cặp electron tự do không xuất hiện trong tên.", facts: s => { const S = nowS(s); return [["các nguyên tử liên kết", `${S.n - S.lone.length}`], ['shape', S.shape], ['angle', S.angle]]; } },
  lone: { text: "Các cặp electron tự do trên nguyên tử trung tâm. Mỗi cặp chiếm một miền, và cần nhiều chỗ hơn cặp electron liên kết, ép các liên kết lại gần nhau hơn.", facts: s => { const S = nowS(s); return [["cặp electron tự do", `${S.lone.length}`], ['molecule', M.plain(S.f)]]; } },
  plates: { text: "Hai bản tích điện trái dấu: giữa chúng có điện trường, hướng từ + sang −.", facts: () => [] },
  water: { text: "Nước: dạng góc, 104.5°. Các momen lưỡng cực liên kết O–H cộng lại thành momen lưỡng cực tổng, nên điện trường làm phân tử quay cho đến khi O hướng về bản dương.", facts: s => [["độ lệch so với điện trường", `${(M.waterTilt(M.tOf(s, 'polar')) * 180 / Math.PI).toFixed(0)}°`]] },
  dipole: { text: "Momen lưỡng cực tổng của nước, hướng về nguyên tử oxygen δ−. Một phân tử phân cực sắp xếp ngược với chiều điện trường theo cách này.", facts: () => [['polar', 'yes']] },
  co2: { text: "Carbon dioxide: thẳng. Hai liên kết phân cực triệt tiêu nhau; không có momen lưỡng cực tổng nên điện trường không làm nó quay.", facts: () => [['polar', 'no']] },
  bonddip: { text: "Hai momen lưỡng cực liên kết của CO₂, mỗi momen hướng về O. Chúng bằng nhau và ngược chiều: tổng bằng không dù phân tử hướng theo hướng nào.", facts: () => [["momen lưỡng cực tổng", '0']] },
  pi: { text: "Liên kết π: hai orbital p xen phủ cạnh nhau, một thùy ở trên và một thùy ở dưới liên kết σ. Chúng chỉ xen phủ khi các orbital còn song song.", facts: s => { const tw = M.etheneTwist(M.tOf(s, 'sigma')); return [["sự xoắn của eten", `${(tw * 180 / Math.PI).toFixed(0)}°`], ["sự xen phủ π, cos θ", Math.cos(tw).toFixed(2)]]; } },
  ethane: { text: "Ethane: mọi liên kết đều là liên kết σ. Hai nhóm CH₃ ở hai đầu quay tự do quanh liên kết C–C.", facts: () => [['σ', '7'], ['π', '0'], ["mỗi nguyên tử C", 'sp³']] },
  ethene: { text: "Ethene: C=C, một liên kết σ và một liên kết π. Phẳng, góc 120° tại mỗi C; liên kết π cản trở sự xoắn.", facts: () => [['σ', '5'], ['π', '1'], ["mỗi nguyên tử C", 'sp²']] },
  ethyne: { text: "Ethyne: C≡C, một liên kết σ và hai liên kết π vuông góc với nhau. Thẳng.", facts: () => [['σ', '3'], ['π', '2'], ["mỗi nguyên tử C", 'sp']] },
};
