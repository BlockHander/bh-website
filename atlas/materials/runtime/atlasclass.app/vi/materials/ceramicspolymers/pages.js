// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { SC } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const r0 = x => f(x, 0);
const C = M.CMP, Bd = M.BEND, I = M.ION;
const neg = x => (x < 0 ? '−' + -x : '' + x);

export const PAGES = [
  {
    kicker: "Chương 6", title: "Gốm, polymer và vật liệu composite", sub: "ngoài kim loại",
    body: `
      <p class="lede">Một chiếc cần câu làm bằng thủy tinh, nhưng nó uốn cong gập đôi mà không gãy. Bí quyết là một vật liệu composite: các sợi thủy tinh (đỏ) trong một lớp nhựa.</p>
      <p>Kim loại chỉ là một trong những loại vật liệu chính. <b>Gốm</b> (oxide, nitride, carbide, thủy tinh) là hợp chất của kim loại và phi kim, được giữ bằng liên kết ion và liên kết cộng hóa trị: cứng, có độ cứng vững cao, chịu nhiệt và giòn. <b>Polymer</b> (nhựa và cao su) là những chuỗi dài nguyên tử carbon: nhẹ, dễ tạo hình, và mềm so với kim loại. <b>Composite</b> kết hợp hai vật liệu để có những tính chất mà không vật liệu nào có riêng.</p>
      <p>Chương này lần lượt xét từng loại: các ion xếp chặt trong tinh thể gốm như thế nào và vì sao gốm vỡ theo cách đó; chuỗi polymer là gì, cấu trúc của nó quyết định việc nó có nóng chảy hay không ra sao, và polymer ứng xử thế nào dưới tải; và độ cứng của một composite sợi suy ra từ các thành phần của nó như thế nào.</p>`,
    cam: { target: [SC.fibers - 0.7, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'fiber', look: {}, scene: 'fibers',
    fig: "Một composite sợi thủy tinh",
  },
  {
    kicker: '6.1', title: "Cấu trúc tinh thể gốm", sub: "cân bằng điện tích và tỉ số bán kính",
    body: `
      <p class="lede">Một tinh thể gốm được dựng từ các ion: <b>cation</b> mang điện dương (thường là kim loại, và nhỏ hơn) và <b>anion</b> mang điện âm. Hai điều quyết định cách chúng xếp chặt.</p>
      <p>Thứ nhất, tinh thể phải trung hòa về điện: NaCl có một Na<sup>+</sup> cho mỗi Cl<sup>−</sup>, CaF<sub>2</sub> có một Ca<sup>2+</sup> cho hai F<sup>−</sup>. Thứ hai, kích thước. Một cation bền khi nó chạm tất cả các anion xung quanh, nên số anion có thể bao quanh nó, tức <b>số phối trí</b> của nó, phụ thuộc vào tỉ số bán kính <i>r</i><sub>C</sub>/<i>r</i><sub>A</sub>:</p>
      <table class="data"><tr><th><i>r</i><sub>C</sub>/<i>r</i><sub>A</sub></th><th>số phối trí</th><th>hình học</th></tr>
        ${M.CN_RULES.map(([a, b, n, g]) => `<tr><td>${a === 0 ? '< ' + b.toFixed(3) : a.toFixed(3) + '–' + b.toFixed(3)}</td><td>${n}</td><td>${g}</td></tr>`).join('')}</table>
      <p>Với sodium chloride, ${I['Na⁺']}/${I['Cl⁻']} = ${f(M.R_NACL, 3)}: mỗi Na<sup>+</sup> nằm trong một bát diện gồm sáu Cl<sup>−</sup>, đó là cấu trúc <b>muối ăn (rock salt)</b> (bên trái trong hình; MgO và FeO có cùng cấu trúc). Cesium lớn hơn: ${I['Cs⁺']}/${I['Cl⁻']} = ${f(M.R_CSCL, 3)}, số phối trí 8, và CsCl có cách sắp xếp lập phương đơn giản của Cl<sup>−</sup> với Cs<sup>+</sup> ở tâm (bên phải).</p>
      <p>Khối lượng riêng suy ra từ ô mạng. Trong muối ăn, các ion chạm nhau dọc cạnh hình lập phương, nên <i>a</i> = 2(<i>r</i><sub>Na</sub> + <i>r</i><sub>Cl</sub>) = ${f(M.NACL_A, 3)} nm, và mỗi ô chứa bốn đơn vị NaCl:</p>
      <div class="eq">${tex(String.raw`\rho = \frac{n'(A_C + A_A)}{V_C N_A} = \frac{4(${M.A_NA} + ${M.A_CL})}{(${f(M.NACL_A, 3)}\times10^{-7}\ \text{cm})^3(6.022\times10^{23})} = ${f(M.NACL_RHO)}\ \text{g/cm}^3`)}</div>
      <p>Giá trị đo được là ${M.NACL_RHO_MEAS} g/cm<sup>3</sup>.</p>`,
    cam: { target: [SC.ionic + 0.4, 0, 0], az: 24, el: 14, dist: 34 }, lit: 'naclcation', look: {}, scene: 'ionic',
    fig: "Muối ăn (rock salt) và cesium chloride",
  },
  {
    kicker: '6.2', title: "Ứng xử cơ học của gốm", sub: "bền, cứng và giòn",
    body: `
      <p class="lede">Ở nhiệt độ phòng, gốm hầu như luôn vỡ trước khi biến dạng dẻo. Trong tinh thể ion, ít hệ trượt hoạt động, vì trượt sẽ đẩy các ion cùng dấu điện tích sát cạnh nhau.</p>
      <p>Thí nghiệm kéo trên gốm khó thực hiện (chúng gãy ở chỗ kẹp, và bất kì sự lệch trục nào cũng làm chúng uốn), nên độ bền được đo bằng <b>uốn</b>. Một thanh tiết diện chữ nhật đặt trên hai gối đỡ và chịu tải ở giữa cho đến khi gãy. Mặt dưới bị kéo giãn (đỏ), và vết nứt bắt đầu ở đó, tại một khuyết tật. <b>Độ bền uốn</b> là</p>
      <div class="eq">${tex(String.raw`\sigma_{fs} = \frac{3F_fL}{2bd^2}`)}</div>
      <p><b>Ví dụ.</b> Một thanh alumina giả định, rộng <i>b</i> = ${Bd.b} mm và dày <i>d</i> = ${Bd.d} mm, đặt trên các gối đỡ cách nhau ${Bd.L} mm, gãy ở ${Bd.F} N:</p>
      <div class="eq">${tex(String.raw`\sigma_{fs} = \frac{3(${Bd.F})(${Bd.L})}{2(${Bd.b})(${Bd.d})^2} = ${r0(M.BEND_S)}\ \text{MPa}`)}</div>
      <p>Các độ bền đo được phân tán rất rộng, vì mỗi mẫu gãy ở khuyết tật tồi nhất của chính nó. Gốm chịu nén bền hơn chịu kéo khoảng mười lần: nén làm các vết nứt khép lại thay vì mở ra.</p>
      <p>Lỗ rỗng cũng là khuyết tật, và chúng làm giảm độ cứng. Với alumina (<i>E</i><sub>0</sub> = ${M.POR.E0} GPa) có phần lỗ rỗng <i>P</i> = ${M.POR.P}, <i>E</i> = <i>E</i><sub>0</sub>(1 − 1.9<i>P</i> + 0.9<i>P</i><sup>2</sup>) = ${r0(M.POR_E)} GPa.</p>`,
    cam: { target: [SC.flex, 0.6, 0], az: 14, el: 12, dist: 30 }, lit: 'tensionface', look: {}, scene: 'flex',
    fig: "Một thí nghiệm uốn ba điểm",
  },
  {
    kicker: '6.3', title: "Phân tử polymer", sub: "mắt xích lặp lại và khối lượng phân tử",
    body: `
      <p class="lede">Polymer là một phân tử gồm hàng nghìn đơn vị nhỏ giống hệt nhau nối thành chuỗi. Polyethylene, loại nhựa phổ biến nhất, là ethylene, C<sub>2</sub>H<sub>4</sub>, nối đầu với đuôi.</p>
      <p>Mỗi carbon liên kết cộng hóa trị với hai carbon trong chuỗi và hai hydrogen. Phần lặp lại nhỏ nhất của chuỗi là <b>mắt xích lặp lại</b> (đỏ), —CH<sub>2</sub>—CH<sub>2</sub>— với polyethylene. Thay một hydrogen bằng chlorine thì chuỗi là poly(vinyl chloride), PVC; thay cả bốn bằng fluorine thì là Teflon, PTFE.</p>
      <p>Các chuỗi trong một mẫu không dài bằng nhau, nên khối lượng phân tử là một giá trị trung bình. <b>Trung bình theo số lượng</b> tính trọng số cho mỗi khoảng kích thước theo số chuỗi trong đó; <b>trung bình theo khối lượng</b> theo khối lượng trong đó:</p>
      <div class="eq">${tex(String.raw`\bar M_n = \sum x_i M_i,\qquad \bar M_w = \sum w_i M_i`)}</div>
      <p>Với phân bố của một mẫu trong bảy khoảng, chúng cho ${r0(M.MN)} và ${r0(M.MWW)} g/mol. <b>Độ polymer hóa</b> là số mắt xích lặp lại trung bình trong một chuỗi:</p>
      <div class="eq">${tex(String.raw`DP = \frac{\bar M_n}{m}`)}</div>
      <p><b>Ví dụ.</b> Một polyethylene giả định có <i>M̄<sub>n</sub></i> = ${M.PE_MN.toLocaleString('en-US')} g/mol. Mắt xích lặp lại là 2(${M.AW.C}) + 4(${M.AW.H}) = ${f(M.MER.polyethylene)} g/mol, nên <i>DP</i> = ${r0(M.PE_DP)}. Chuỗi dài hơn rối nhiều hơn, làm tăng nhiệt độ nóng chảy và độ bền.</p>`,
    cam: { target: [SC.chain - 0.4, 0, 0], az: 0, el: 18, dist: 32 }, lit: 'mer', look: {}, scene: 'chain',
    fig: "Một chuỗi polyethylene",
  },
  {
    kicker: '6.4', title: "Cấu trúc phân tử", sub: "nhựa nhiệt dẻo và nhựa nhiệt rắn",
    body: `
      <p class="lede">Điều mà các chuỗi nối vào quan trọng không kém điều chúng được làm từ.</p>
      <ul><li>Các chuỗi <b>mạch thẳng</b> chỉ nối đầu với đuôi. Các chuỗi lân cận được giữ bằng lực van der Waals yếu và liên kết hydrogen, nên chúng có thể trượt (hình làm chúng xô đẩy nhau).</li>
        <li>Các chuỗi <b>phân nhánh</b> có các nhánh bên giữ chúng cách xa nhau, làm giảm khối lượng riêng: polyethylene tỉ trọng thấp là phân nhánh, tỉ trọng cao thì gần như mạch thẳng.</li>
        <li>Các chuỗi <b>khâu mạng</b> được nối với các chuỗi lân cận bằng liên kết cộng hóa trị (đỏ). Cao su được khâu mạng bằng lưu huỳnh khi được <b>lưu hóa</b>.</li>
        <li>Polymer <b>mạng lưới</b> có các đơn vị với ba liên kết hoạt động trở lên và tạo thành một mạng 3D duy nhất, như epoxy và phenol-formaldehyde.</li></ul>
      <p>Điều này chia polymer theo cách chúng phản ứng với nhiệt. <b>Nhựa nhiệt dẻo</b> (mạch thẳng hoặc phân nhánh) mềm đi khi nung và cứng lại khi làm nguội, lặp đi lặp lại, nên chúng có thể được đúc khuôn và tái chế. <b>Nhựa nhiệt rắn</b> (khâu mạng dày hoặc mạng lưới) được định hình vĩnh viễn khi đóng rắn: nung chúng không làm chúng mềm đi, và nhiệt quá cao làm đứt các liên kết và làm chúng cháy thành than. Nhựa nhiệt rắn nói chung cứng hơn, bền hơn và ổn định hơn ở nhiệt độ cao.</p>`,
    cam: { target: [SC.structures, 0, 0], az: 0, el: 8, dist: 44 }, lit: 'crosslinked', look: {}, scene: 'structures',
    fig: "Mạch thẳng, phân nhánh, khâu mạng và mạng lưới",
  },
  {
    kicker: '6.5', title: "Độ kết tinh, nóng chảy và chuyển pha thủy tinh", sub: "T_g and T_m",
    body: `
      <p class="lede">Các chuỗi polymer có thể xếp thẳng hàng và gấp lại thành các tinh thể có trật tự, nhưng một chuỗi dài, rối hiếm khi làm được điều đó ở mọi nơi. Phần lớn polymer là <b>bán tinh thể</b>: các vùng tinh thể nằm trong một vùng vô định hình.</p>
      <p>Các chuỗi mạch thẳng có nhóm bên nhỏ, đều đặn kết tinh dễ nhất; các chuỗi phân nhánh, khâu mạng hoặc không đều đặn kết tinh khó nhất. Độ kết tinh cao hơn nghĩa là khối lượng riêng, độ cứng và độ bền cao hơn.</p>
      <p>Hãy nung một polymer và quan sát <b>thể tích riêng</b> của nó (thể tích trên mỗi gam). Một tinh thể nóng chảy ở <b>nhiệt độ nóng chảy</b> <i>T<sub>m</sub></i>, với một bước nhảy. Một polymer vô định hình không có bước nhảy; ở <b>nhiệt độ chuyển pha thủy tinh</b> <i>T<sub>g</sub></i> của nó, độ dốc thay đổi khi nó chuyển từ thủy tinh cứng sang chất rắn như cao su. Một polymer bán tinh thể (đỏ) cho thấy cả hai. (Các đường cong chỉ là giả định.)</p>
      <table class="data"><tr><th>polymer</th><th><i>T<sub>g</sub></i> (°C)</th><th><i>T<sub>m</sub></i> (°C)</th></tr>
        ${M.TGM.map(([n, g, m]) => `<tr><td>${n}</td><td>${neg(g)}</td><td>${m}</td></tr>`).join('')}</table>
      <p>Đó là lí do polyethylene dẻo ở nhiệt độ phòng (trên <i>T<sub>g</sub></i> của nó) còn polystyrene thì như thủy tinh và giòn (dưới mức đó). Các chuỗi cứng, nhóm bên cồng kềnh và nhóm phân cực làm tăng cả hai nhiệt độ.</p>`,
    cam: { target: [SC.polyT, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'semi', look: {}, scene: 'polyT',
    fig: "Thể tích riêng theo nhiệt độ",
  },
  {
    kicker: '6.6', title: "Ứng xử cơ học của polymer", sub: "giòn, dẻo và đàn hồi",
    body: `
      <p class="lede">Polymer được thử như kim loại, nhưng các đường cong của chúng có ba dạng, và tất cả đều thay đổi mạnh theo nhiệt độ và tốc độ kéo.</p>
      <ul><li>Polymer <b>giòn</b> (xanh) ứng xử như gốm: gần như tuyến tính cho đến khi đứt gãy.</li>
        <li>Polymer <b>dẻo</b> (đỏ) chảy, rồi tạo thành cổ thắt. Trong kim loại, cổ thắt tiếp tục hẹp lại; trong polymer, các chuỗi ở cổ thắt xếp thẳng hàng và bền hơn, nên cổ thắt lan dọc theo mẫu, và ứng suất tăng trở lại trước khi đứt gãy.</li>
        <li><b>Chất đàn hồi</b> (đen) là các chuỗi khâu mạng nhẹ ở trên <i>T<sub>g</sub></i> của chúng. Kéo làm các chuỗi duỗi ra; các mối khâu kéo chúng trở lại. Chúng giãn ra nhiều lần chiều dài của mình và hồi phục.</li></ul>
      <p>Môđun của polymer nằm trong khoảng từ 7 MPa đến 4 GPa (kim loại: 48 đến 410 GPa) và độ bền kéo từ khoảng 10 đến 100 MPa. Làm ấm một polymer, hoặc kéo nó chậm hơn, làm giảm môđun và độ bền của nó và tăng độ dẻo. (Ba đường cong chỉ là giả định.)</p>`,
    cam: { target: [SC.pss, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'plastic', look: {}, scene: 'pss',
    fig: "Ba loại đường cong ứng suất–biến dạng của polymer",
  },
  {
    kicker: '6.7', title: "Composite gia cường bằng sợi", sub: "quy tắc hỗn hợp",
    body: `
      <p class="lede"><b>Composite</b> là hai hay nhiều vật liệu kết hợp với nhau: một <b>nền</b> liên tục và một <b>pha phân tán</b> nằm trong đó. Bê tông là sỏi trong xi măng; sợi thủy tinh là các sợi thủy tinh trong một polymer.</p>
      <p>Kéo một composite dọc theo các sợi liên tục được xếp thẳng hàng thì sợi và nền cùng giãn (<b>đẳng biến dạng</b>). Mỗi thành phần chịu ứng suất tỉ lệ với môđun của nó, và môđun của composite là trung bình có trọng số theo thể tích, gọi là <b>quy tắc hỗn hợp</b>:</p>
      <div class="eq">${tex(String.raw`E_{cl} = E_mV_m + E_fV_f`)}</div>
      <p><b>Ví dụ.</b> Sợi thủy tinh (<i>E<sub>f</sub></i> = ${C.Ef} GPa) chiếm ${C.Vf * 100}% thể tích trong polyester (<i>E<sub>m</sub></i> = ${C.Em} GPa):</p>
      <div class="eq">${tex(String.raw`E_{cl} = (${C.Em})(${C.Vm.toFixed(1)}) + (${C.Ef})(${C.Vf}) = ${f(M.E_CL, 1)}\ \text{GPa},\qquad \frac{F_f}{F_m} = \frac{E_fV_f}{E_mV_m} = ${f(M.LOAD_RATIO, 1)}`)}</div>
      <p>Các sợi chịu tải gấp ${f(M.LOAD_RATIO, 1)} lần nền. Kéo ngang qua các sợi, cả hai chịu cùng một ứng suất (<b>đẳng ứng suất</b>) và môđun thấp hơn nhiều:</p>
      <div class="eq">${tex(String.raw`E_{ct} = \frac{E_mE_f}{V_mE_f + V_fE_m} = ${f(M.E_CT)}\ \text{GPa}`)}</div>
      <p>Hai đường trên đồ thị chặn môđun cho mọi hướng chịu tải. Các composite sợi xếp thẳng hàng rất cứng theo một hướng và yếu theo hướng kia, nên các chi tiết được làm từ các lớp đặt theo các góc khác nhau.</p>`,
    cam: { target: [SC.fibers - 0.7, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'upper', look: {}, scene: 'fibers',
    fig: "Môđun dọc và môđun ngang",
  },
  {
    kicker: '6.8', title: "Chiều dài sợi và nền", sub: "vì sao sợi phải đủ dài",
    body: `
      <p class="lede">Tải đi vào sợi qua nền, bằng ứng suất cắt dọc theo bề mặt sợi. Gần mỗi đầu của sợi, không đủ chiều dài để tích tụ ứng suất đầy đủ.</p>
      <p>Một sợi chỉ đạt độ bền tối đa nếu nó dài hơn một <b>chiều dài tới hạn</b>:</p>
      <div class="eq">${tex(String.raw`l_c = \frac{\sigma_f^*d}{2\tau_c}`)}</div>
      <p>σ<sub><i>f</i></sub>* là độ bền của sợi, <i>d</i> là đường kính của nó và τ<sub><i>c</i></sub> là độ bền cắt của liên kết giữa sợi và nền (hoặc của nền, nếu thấp hơn). Với một sợi thủy tinh giả định có σ<sub><i>f</i></sub>* = ${M.LC.sf} MPa và <i>d</i> = ${M.LC.d * 1000} µm trong một nền có τ<sub><i>c</i></sub> = ${M.LC.tau} MPa,</p>
      <div class="eq">${tex(String.raw`l_c = \frac{(${M.LC.sf})(${M.LC.d})}{2(${M.LC.tau})} = ${f(M.LC_L, 3)}\ \text{mm}`)}</div>
      <p>Các sợi dài hơn nhiều so với <i>l<sub>c</sub></i> (hơn khoảng 15 lần) được coi là <b>liên tục</b> và chịu gần như đủ phần của mình; những sợi ngắn hơn nhiều hầu như không gia cường gì cả. Trong một composite, nền còn kết dính các sợi, che chắn bề mặt của chúng khỏi các vết xước có thể khởi đầu vết nứt, và ngăn một vết nứt ở sợi này lan sang sợi kế bên.</p>
      <p>Chọn giữa tất cả các loại này là một sự đánh đổi: kim loại cho độ dai, gốm cho độ cứng và khả năng chịu nhiệt, polymer cho sự nhẹ và dễ tạo hình, và composite để có được nhiều hơn một ưu điểm.</p>`,
    cam: { target: [SC.fibers - 5.2, 0, 0], az: 30, el: 18, dist: 20 }, lit: 'matrix', look: {}, scene: 'fibers',
    fig: "Nền truyền tải vào các sợi",
  },
];

export const PLATES = {
  nacl: { text: "Muối ăn (rock salt): các anion Cl⁻ (màu giấy) trên mạng lập phương tâm mặt, Na⁺ nằm trong các lỗ hổng bát diện giữa chúng.", facts: () => [['a', `${f(M.NACL_A, 3)} nm`], ["NaCl trong mỗi ô", '4'], ['ρ', `${f(M.NACL_RHO)} g/cm³`]] },
  naclcation: { text: "Các ion sodium: mỗi ion chạm sáu ion chloride, ở các đỉnh của một bát diện.", facts: () => [['r_Na⁺', `${I['Na⁺']} nm`], ['r_C/r_A', f(M.R_NACL, 3)], ['coordination', '6']] },
  cscl: { text: "Cesium chloride: Cl⁻ ở các đỉnh của một hình lập phương, Cs⁺ ở tâm của nó. Đây không phải là BCC: hai vị trí chứa các ion khác nhau.", facts: () => [['a', `${f(M.CSCL_A, 3)} nm`]] },
  csclcation: { text: "Ion cesium: đủ lớn để chạm tám ion chloride.", facts: () => [['r_Cs⁺', `${I['Cs⁺']} nm`], ['r_C/r_A', f(M.R_CSCL, 3)], ['coordination', '8']] },
  bar: { text: "Một thanh gốm hình chữ nhật, chịu tải trong thí nghiệm uốn ba điểm.", facts: () => [['b', `${Bd.b} mm`], ['d', `${Bd.d} mm`]] },
  supports: { text: "Hai con lăn dưới thanh, cách nhau một khoảng L.", facts: () => [['L', `${Bd.L} mm`]] },
  bendload: { text: "Tải, ấn xuống ở giữa khoảng cách giữa hai gối đỡ.", facts: () => [["F lúc đứt gãy", `${Bd.F} N`]] },
  tensionface: { text: "Mặt dưới, chịu kéo. Ứng suất cao nhất ở đây, tại giữa nhịp, và vết nứt bắt đầu ở một khuyết tật trên mặt này.", facts: () => [['σ_fs', `${r0(M.BEND_S)} MPa`]] },
  carbons: { text: "Mạch chính carbon, hình zigzag: góc C–C–C khoảng 109°.", facts: () => [['C', `${M.AW.C} g/mol`]] },
  hydrogens: { text: "Hai nguyên tử hydrogen trên mỗi carbon.", facts: () => [['H', `${M.AW.H} g/mol`]] },
  mer: { text: "Một mắt xích lặp lại của polyethylene: hai carbon và bốn hydrogen.", facts: () => [['m', `${f(M.MER.polyethylene)} g/mol`], ["DP ở 100 000 g/mol", r0(M.PE_DP)]] },
  linear: { text: "Các chuỗi mạch thẳng: giữa chúng chỉ có các lực yếu.", facts: () => [['examples', "HDPE, PVC, nylon"]] },
  branched: { text: "Các chuỗi phân nhánh: các nhánh bên làm chúng không xếp chặt được.", facts: () => [['example', 'LDPE']] },
  crosslinked: { text: "Các chuỗi khâu mạng: các mối nối cộng hóa trị (đỏ) giữa các chuỗi lân cận ngăn chúng trượt.", facts: () => [['example', "cao su lưu hóa"]] },
  network: { text: "Một mạng lưới: mọi đơn vị đều liên kết trong ba chiều.", facts: () => [['examples', "epoxy, nhựa phenolic"]] },
  amorphous: { text: "Một polymer vô định hình: không có bước nhảy nóng chảy, chỉ có sự đổi độ dốc ở điểm chuyển pha thủy tinh.", facts: () => [['T_g', `${M.SV.tg} °C`]] },
  semi: { text: "Một polymer bán tinh thể: một chỗ gấp khúc ở T_g, rồi một bước nhảy dần dần quanh T_m khi các tinh thể của nó nóng chảy. Giả định.", facts: s => { const t = M.polyTAt(M.U(s, 'polyT')); return [['T', `${r0(t)} °C`], ['v', `${f(M.vSemi(t), 3)} cm³/g`], ['state', t < M.SV.tg ? 'glassy' : t < M.SV.tm - 15 ? "như cao su, một phần kết tinh" : t < M.SV.tm + 15 ? 'melting' : 'liquid']]; } },
  crystalline: { text: "Một polymer kết tinh hoàn toàn lí tưởng hóa: một bước nhảy dốc đứng ở điểm nóng chảy.", facts: () => [['T_m', `${M.SV.tm} °C`]] },
  brittle: { text: "Một polymer giòn: cứng, gần như tuyến tính, đứt ở biến dạng vài phần trăm. Giả định.", facts: () => [['fracture', `${M.PSS.brittle.at(-1)[1]} MPa ở ${M.PSS.brittle.at(-1)[0] * 100}%`]] },
  plastic: { text: "Một polymer dẻo: chảy, thắt cổ, cổ thắt lan ra khi các chuỗi xếp thẳng hàng, rồi nó đứt. Giả định.", facts: () => [['yield', `${M.PSS.plastic[2][1]} MPa`], ["biến dạng khi đứt gãy", `${M.PSS.plastic.at(-1)[0] * 100}%`]] },
  elastomer: { text: "Một chất đàn hồi: mềm và co giãn, hồi phục khi thả ra. Giả định.", facts: () => [["biến dạng khi đứt gãy", `${M.PSS.elastomer.at(-1)[0] * 100}%`]] },
  matrix: { text: "Nền: nó giữ các sợi tại chỗ, truyền tải vào chúng bằng ứng suất cắt, và bảo vệ chúng.", facts: () => [['E_m', `${C.Em} GPa`], ['V_m', C.Vm.toFixed(1)]] },
  fiber: { text: "Các sợi thủy tinh liên tục, xếp thẳng hàng: cứng hơn và bền hơn nền nhiều.", facts: () => [['E_f', `${C.Ef} GPa`], ['V_f', `${C.Vf}`], ["l_c (6.8)", `${f(M.LC_L, 3)} mm`]] },
  fload: { text: "Tải, dọc theo các sợi rồi ngang qua chúng.", facts: s => [['now', M.fiberAt(M.U(s, 'fibers')).trans > 0.5 ? 'transverse' : 'longitudinal']] },
  upper: { text: "Môđun dọc: quy tắc hỗn hợp. Sợi và nền chia nhau biến dạng.", facts: () => [["E_cl ở V_f = 0.4", `${f(M.E_CL, 1)} GPa`], ['F_f/F_m', f(M.LOAD_RATIO, 1)]] },
  lower: { text: "Môđun ngang: sợi và nền chia nhau ứng suất, và nền mềm chiếm ưu thế.", facts: () => [["E_ct ở V_f = 0.4", `${f(M.E_CT)} GPa`]] },
};
