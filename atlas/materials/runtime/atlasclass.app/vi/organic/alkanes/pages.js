// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const B = M.BUTANE, me = M.share(M.AVAL.Me), tb = M.share(M.AVAL.tBu);
const kj = kcal => (kcal * M.KCAL).toFixed(1);

export const PAGES = [
  {
    kicker: "Chương 3", title: "Ankan và xicloankan", sub: "mạch, vòng và dạng ghế",
    body: `
      <p class="lede">Ankan là cacbon và hiđro chỉ nối với nhau bằng liên kết đơn. Chúng hầu như không phản ứng với gì, nên là bộ khung để mọi nhóm chức bám vào. Tuy vậy, hình dạng của chúng quyết định rất nhiều điều.</p>
      <p>Liên kết đơn quay được, nên một mạch không bao giờ đứng yên; một vòng sáu cacbon gấp thành dạng <b>ghế</b> và đảo giữa hai dạng ghế khoảng một trăm nghìn lần mỗi giây ở nhiệt độ phòng. Hình cho thấy một lần đảo: mọi liên kết trục (đỏ) trở thành xích đạo, và mọi liên kết xanh trở thành trục.</p>
      <p>Chương này nói về cách gọi tên ankan, các cấu dạng của một mạch nhìn dọc theo một liên kết (hình chiếu Newman), năng lượng căng của các vòng nhỏ, dạng ghế của xiclohexan và vì sao các nhóm lớn nằm ở vị trí xích đạo.</p>`,
    cam: { target: [ST.chair, 0, 0], az: 20, el: 22, dist: 30 }, lit: 'axial', look: {}, scene: 'chair',
    fig: "Xiclohexan đảo giữa hai dạng ghế",
  },
  {
    kicker: '3.1', title: "Gọi tên ankan", sub: "các quy tắc IUPAC, trong bốn bước",
    body: `
      <p class="lede">Một tên hệ thống cho phép bất kì nhà hóa học nào vẽ được phân tử. Với một ankan, cần bốn bước.</p>
      <ol>
        <li><b>Tìm mạch chính</b>: mạch cacbon liên tục dài nhất. Độ dài của nó cho phần gốc tên: ${M.PREFIX.map((p, k) => `${p}- (${k + 1})`).join(', ')}, rồi đuôi -an. Nếu hai mạch bằng nhau, chọn mạch có nhiều nhánh hơn.</li>
        <li><b>Đánh số</b> từ đầu mạch cho nhánh đầu tiên số nhỏ hơn.</li>
        <li><b>Gọi tên các nhánh</b> (nhóm ankyl: metyl, etyl, propyl …), mỗi nhánh kèm số của cacbon mang nó. Hai nhánh giống nhau: đi-, ba nhánh: tri-.</li>
        <li><b>Ghép lại</b>: các nhánh theo thứ tự chữ cái (bỏ qua đi- và tri-), số với chữ cách nhau bằng dấu gạch nối, số với số cách nhau bằng dấu phẩy.</li>
      </ol>
      <p>Phân tử trong hình, ${M.NAMED.formula}: mạch dài nhất có sáu cacbon (hexan). Tính từ đầu bên trái, các nhánh ở vị trí 2 và 4; tính từ đầu bên phải, ở 3 và 5. Bộ số nhỏ hơn thắng: <b>${M.NAMED.name}</b>. Etyl đứng trước metyl, theo thứ tự chữ cái.</p>
      <p>Các nhóm nhánh thường gặp có tên riêng: isopropyl, (CH<sub>3</sub>)<sub>2</sub>CH–; <i>tert</i>-butyl, (CH<sub>3</sub>)<sub>3</sub>C–. Một vòng được gọi tên với tiền tố xiclo-: xiclohexan, metylxiclohexan.</p>`,
    cam: { target: [ST.name, 0.3, 0], az: 0, el: 10, dist: 34 }, lit: 'chain', look: {}, scene: 'name',
    fig: "4-Etyl-2-metylhexan",
  },
  {
    kicker: '3.2', title: "Cấu dạng", sub: "butan, nhìn dọc theo một liên kết",
    body: `
      <p class="lede">Quay quanh một liên kết đơn không tạo ra hợp chất mới, nhưng làm thay đổi năng lượng. Các hình dạng khác nhau đó là các <b>cấu dạng</b>.</p>
      <p>Một <b>hình chiếu Newman</b> nhìn thẳng dọc theo một liên kết C–C. Ba liên kết của cacbon phía trước gặp nhau ở tâm; cacbon phía sau là hình tròn, các liên kết của nó đi ra từ phía sau hình tròn.</p>
      <p>Trong etan, cấu dạng <b>xen kẽ</b> (các liên kết phía sau nằm giữa các liên kết phía trước) thấp hơn cấu dạng <b>che khuất</b> (các liên kết phía sau nằm sau các liên kết phía trước) ${M.ETHANE} kJ/mol: cái giá của việc che khuất ba cặp liên kết, tức sức căng xoắn.</p>
      <p>Butan, quay quanh C2–C3, có nhiều điều để nói hơn. φ là góc giữa hai nhóm metyl:</p>
      <table class="data">
        <tr><th>φ</th><th>cấu dạng</th><th>năng lượng (kJ/mol)</th></tr>
        <tr><td>180°</td><td>anti</td><td>${B.anti}</td></tr>
        <tr><td>60°, 300°</td><td>gauche: hai nhóm metyl cách nhau 60°</td><td>${B.gauche}</td></tr>
        <tr><td>120°, 240°</td><td>che khuất, CH<sub>3</sub> sau H</td><td>${B.eclH}</td></tr>
        <tr><td>0°</td><td>che khuất, CH<sub>3</sub> sau CH<sub>3</sub></td><td>${B.eclMe}</td></tr>
      </table>
      <p>Phần năng lượng cao hơn của dạng gauche là <b>sức căng không gian</b>: hai nhóm metyl quá gần nhau. Ở 25 °C, butan có khoảng ${(100 * M.antiShare()).toFixed(0)}% ở dạng anti và ${(100 * (1 - M.antiShare())).toFixed(0)}% ở dạng gauche, từ ${tex.inline(String.raw`e^{-\Delta E/RT}`)} với hai dạng gauche. Các rào năng lượng đủ thấp để sự quay không bao giờ dừng.</p>`,
    cam: { target: [ST.newman, 0, 0], az: 8, el: 8, dist: 30 }, lit: 'now', look: {}, scene: 'newman',
    fig: "Butan nhìn dọc C2–C3, và năng lượng của nó",
  },
  {
    kicker: '3.3', title: "Năng lượng căng của vòng", sub: "vì sao các vòng ba và bốn cạnh bị căng",
    body: `
      <p class="lede">Một cacbon sp³ muốn có góc 109.5° giữa các liên kết. Một vòng ba cạnh phẳng buộc góc phải là 60°, một vòng bốn cạnh là 90°.</p>
      <table class="data">
        <tr><th>vòng</th><th>góc của vòng phẳng</th><th>năng lượng căng (kJ/mol)</th></tr>
        ${M.RINGS.map(r => `<tr><td>${r.name}</td><td>${M.planarAngle(r.n)}°</td><td>${kj(r.kcal)}</td></tr>`).join('')}
      </table>
      <p>Năng lượng căng được đo bằng cách đốt cháy: mỗi CH<sub>2</sub> của một vòng bị căng tỏa ra nhiều nhiệt hơn một CH<sub>2</sub> trong mạch dài, và phần dư đó, cộng trên cả vòng, là năng lượng căng của nó.</p>
      <p>Ba nguồn cộng lại:</p>
      <ul>
        <li><b>Sức căng góc</b>, các góc liên kết bị ép khỏi 109.5°. Các liên kết của xiclopropan là những liên kết cong “hình quả chuối”.</li>
        <li><b>Sức căng xoắn</b>, các liên kết C–H che khuất nhau trên các cacbon kề nhau. Xiclopropan buộc phải phẳng, nên tất cả đều che khuất; xiclobutan và xiclopentan nhăn lại để giảm bớt phần nào.</li>
        <li><b>Sức căng không gian</b>, các nguyên tử bị ép quá gần nhau qua vòng.</li>
      </ul>
      <p>Xiclohexan tránh được cả ba bằng cách gấp thành dạng ghế (3.4). Vì lí do đó, các vòng sáu cạnh có mặt khắp nơi trong tự nhiên, từ glucozơ đến steroit.</p>`,
    cam: { target: [ST.rings, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'strain', look: {}, scene: 'rings',
    fig: "Năng lượng căng trong các vòng từ ba đến sáu cacbon",
  },
  {
    kicker: '3.4', title: "Dạng ghế", sub: "trục và xích đạo",
    body: `
      <p class="lede">Xiclohexan không phẳng. Các cacbon của nó lên xuống xen kẽ trong một dạng <b>ghế</b>, giữ mọi góc gần 109.5° và mọi liên kết C–H ở vị trí xen kẽ: gần như không bị căng.</p>
      <p>Mỗi cacbon có hai hiđro thuộc hai loại:</p>
      <ul>
        <li><b>Trục</b> (đỏ): thẳng lên hoặc thẳng xuống, song song với trục của vòng, xen kẽ lên và xuống quanh vòng;</li>
        <li><b>Xích đạo</b> (xanh): hướng ra quanh mép vòng, nghiêng nhẹ lên hoặc xuống.</li>
      </ul>
      <p>Vòng <b>đảo</b>: các cacbon ở trên đi xuống và các cacbon ở dưới đi lên, qua các hình dạng năng lượng cao hơn (nửa ghế và thuyền xoắn), vượt một rào khoảng ${M.FLIP.barrier} kJ/mol. Ở nhiệt độ phòng điều này xảy ra liên tục. Mọi vị trí trục trở thành xích đạo và mọi vị trí xích đạo trở thành trục, nhưng hướng lên vẫn là hướng lên: một hiđro hướng lên, ở vị trí trục, trở thành một hiđro hướng hơi lên, ở vị trí xích đạo.</p>
      <p><b>Vẽ dạng ghế.</b> Hai đường song song lệch nhau như một chiếc ghế dài, rồi đến phần đầu và phần chân. Các liên kết trục thẳng đứng, xen kẽ; mỗi liên kết xích đạo song song với các liên kết của vòng cách nó một liên kết.</p>`,
    cam: { target: [ST.chair, 0, 0], az: 12, el: 18, dist: 28 }, lit: 'axial', look: {}, scene: 'chair',
    fig: "Trục và xích đạo, đổi chỗ cho nhau khi đảo vòng",
  },
  {
    kicker: '3.5', title: "Các xiclohexan có nhóm thế", sub: "nhóm lớn nằm ở vị trí xích đạo",
    body: `
      <p class="lede">Gắn một nhóm metyl vào xiclohexan thì hai dạng ghế không còn bằng nhau. Ở vị trí trục, nhóm metyl nằm trên các hiđro trục ở cacbon 3 và 5, cùng một phía: hai <b>tương tác 1,3-trục</b>.</p>
      <p>Mỗi tương tác chen chúc giống như ở butan dạng gauche, khoảng ${B.gauche} kJ/mol, nên dạng ghế có metyl trục cao hơn khoảng ${M.DIAXIAL} × ${B.gauche} = ${(M.DIAXIAL * B.gauche).toFixed(1)} kJ/mol. Giá trị đo được: ${kj(M.AVAL.Me)} kJ/mol (${M.AVAL.Me} kcal/mol), là <b>giá trị A</b> của nhóm metyl.</p>
      <div class="eq">${tex(String.raw`K = \frac{[\text{equatorial}]}{[\text{axial}]} = e^{\Delta G/RT} = e^{${kj(M.AVAL.Me)}/(0.008314 \times 298)} = ${me.K.toFixed(0)}`)}</div>
      <p>Vậy ${(100 * me.eq).toFixed(0)}% metylxiclohexan có nhóm metyl ở vị trí xích đạo ở 25 °C. Nhóm <i>tert</i>-butyl (giá trị A khoảng ${M.AVAL.tBu} kcal/mol) ở vị trí xích đạo ${(100 * tb.eq).toFixed(2)}% thời gian: nó khóa chặt vòng.</p>
      <p><b>Hai nhóm thế.</b> <i>Cis</i> nghĩa là cùng một phía của vòng (cùng hướng lên), <i>trans</i> là hai phía đối diện. Với mỗi đồng phân, vẽ cả hai dạng ghế và chọn dạng có nhóm lớn hơn, hoặc nhiều nhóm hơn, ở vị trí xích đạo. <i>trans</i>-1,4-Đimetylxiclohexan có thể có cả hai nhóm ở xích đạo; đồng phân <i>cis</i> luôn có một nhóm ở vị trí trục.</p>`,
    cam: { target: [ST.methyl, 0, 0], az: 16, el: 18, dist: 30 }, lit: 'diaxial', look: {}, scene: 'methyl',
    fig: "Metylxiclohexan, xích đạo và trục",
  },
];

export const PLATES = {
  alkane: { text: "Một ankan phân nhánh, C₉H₂₀. Mọi cacbon đều sp³; chỉ có liên kết C–C và C–H.", facts: () => [['name', M.NAMED.name], ['formula', M.NAMED.formula]] },
  chain: { text: "Mạch cacbon liên tục dài nhất: sáu cacbon, nên mạch chính là hexan. Đánh số từ đầu gần nhánh đầu tiên hơn.", facts: () => [['parent', 'hexane'], ['locants', "2 (metyl), 4 (etyl)"], ["theo chiều ngược lại", "3, 5: cao hơn, nên sai"]] },
  subs: { text: "Các nhánh: một metyl ở C2 và một etyl ở C4, được xếp theo thứ tự chữ cái trong tên.", facts: () => [['methyl', 'C2'], ['ethyl', 'C4']] },
  front: { text: "Cacbon phía trước (C2) của butan: ba liên kết của nó gặp nhau ở tâm hình chiếu. Nhóm metyl của nó màu xanh.", facts: () => [['substituents', "CH₃, H, H"]] },
  back: { text: "Cacbon phía sau (C3), ẩn sau hình tròn; các liên kết của nó đi ra từ mép hình tròn. Nó quay, mang theo nhóm metyl đỏ.", facts: s => { const p = M.phiAt(M.tOf(s, 'newman')); return [['φ', `${p.toFixed(0)}°`], ['conformation', M.confName(p)]]; } },
  curve: { text: "Năng lượng theo φ: cực tiểu ở anti (180°) và gauche (60°, 300°), cực đại ở nơi các liên kết che khuất nhau.", facts: () => [['anti', `${B.anti}`], ['gauche', `${B.gauche} kJ/mol`], ["CH₃/H che khuất", `${B.eclH} kJ/mol`], ["CH₃/CH₃ che khuất", `${B.eclMe} kJ/mol`]] },
  now: { text: "Cấu dạng hiện tại trên đường cong.", facts: s => { const p = M.phiAt(M.tOf(s, 'newman')); return [['φ', `${p.toFixed(0)}°`], ['E', `${M.butaneE(p).toFixed(1)} kJ/mol`]]; } },
  strain: { text: "Năng lượng căng của mỗi vòng: nhiệt đốt cháy dư so với một mạch không bị căng có cùng số nhóm CH₂.", facts: () => M.RINGS.map(r => [r.name, `${kj(r.kcal)} kJ/mol`]) },
  ...Object.fromEntries(M.RINGS.map(r => [r.key, { text: `${r.name[0].toUpperCase() + r.name.slice(1)}, (CH₂)${String.fromCharCode(0x2080 + r.n)}.`, facts: () => [["góc của vòng phẳng", `${M.planarAngle(r.n)}°`], ['strain', `${kj(r.kcal)} kJ/mol`]] }])),
  ring: { text: "Xiclohexan dạng ghế: ba cacbon lên, ba cacbon xuống, xen kẽ. Mọi liên kết C–C đều xen kẽ.", facts: s => [['now', M.flipU(M.tOf(s, 'chair')) < 0.5 ? "dạng ghế thứ nhất" : "dạng ghế sau khi đảo"]] },
  axial: { text: "Sáu hiđro lúc đầu ở vị trí trục: ba lên, ba xuống, xen kẽ. Sau khi đảo chúng ở vị trí xích đạo, vẫn ở cùng một mặt.", facts: () => [['count', '6'], ['direction', "song song với trục của vòng"]] },
  equatorial: { text: "Sáu hiđro lúc đầu ở vị trí xích đạo, hướng ra quanh mép. Sau khi đảo chúng ở vị trí trục.", facts: () => [['count', '6']] },
  mecy: { text: "Metylxiclohexan đảo giữa hai dạng ghế: metyl ở xích đạo, rồi metyl ở trục.", facts: () => [["ΔG (giá trị A)", `${kj(M.AVAL.Me)} kJ/mol`], ["K ở 25 °C", `${me.K.toFixed(0)}`], ['equatorial', `${(100 * me.eq).toFixed(0)}%`]] },
  diaxial: { text: "Khi metyl ở vị trí trục, các hiđro trục ở C3 và C5, cùng một mặt, bị nó chen chúc: hai tương tác giống như của butan dạng gauche.", facts: () => [['interactions', `${M.DIAXIAL}`], ["mỗi tương tác khoảng", `${B.gauche} kJ/mol`]] },
};
