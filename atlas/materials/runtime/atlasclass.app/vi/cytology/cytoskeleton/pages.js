// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "Chương 5", title: "Bộ khung tế bào", sub: "sợi, bất ổn định động và động cơ phân tử",
    body: `
      <p class="lede">Tế bào có một bộ xương, nhưng không cố định. Ba loại sợi protein liên tục được lắp ráp và tháo rời, giúp tế bào giữ hình dạng, thay đổi hình dạng, bò, phân chia, và vận chuyển các thứ từ nơi này đến nơi khác.</p>
      <p>Hai trong số đó, sợi actin và vi ống, có phân cực và năng động, và các protein động cơ bước dọc theo chúng. Loại thứ ba, sợi trung gian, là những sợi dây chịu lực căng. Chương này dựng từng loại từ các tiểu đơn vị của nó, rồi đặt các động cơ lên chúng.</p>`,
    cam: { target: [ST.fil, 0.2, 0], az: -18, el: 10, dist: 26 }, lit: 'mt', look: {}, scene: 'fil',
    fig: "Ba loại sợi, theo đúng tỉ lệ",
  },
  {
    kicker: '5.1', title: "Ba loại sợi", sub: "actin, sợi trung gian, vi ống",
    body: `
      <p class="lede">Mỗi loại sợi là một polymer của một loại tiểu đơn vị protein, được giữ bằng nhiều liên kết yếu, nên các tiểu đơn vị có thể được thêm vào và mất đi ở các đầu mà không làm đứt sợi ở giữa.</p>
      <table class="data">
        <tr><th>sợi</th><th>bề rộng</th><th>tiểu đơn vị</th><th>phân cực</th><th>động cơ</th></tr>
        ${M.FILAMENTS.map(x => `<tr><td>${x.name}</td><td>${x.d} nm</td><td>${x.sub}</td><td>${x.polar}</td><td>${x.motor}</td></tr>`).join('')}
      </table>
      <p><b>Sợi actin</b> là hai chuỗi actin hình cầu xoắn quanh nhau, ${M.ACTIN_RISE} nm mỗi tiểu đơn vị dọc theo sợi: khoảng ${big(M.ACTIN_PER_UM)} tiểu đơn vị trong một micromet. Chúng tạo thành vỏ tế bào dưới màng sinh chất, vi nhung mao, mép trước của một tế bào đang bò, và vòng co thắt chia tế bào.</p>
      <p><b>Vi ống</b> là những ống rỗng gồm ${M.MT.pf} sợi nguyên (protofilament), mỗi sợi là một hàng các dimer αβ-tubulin dài ${M.MT.dimer} nm. Một micromet chứa ${M.MT.pf} × 1,000/${M.MT.dimer} = ${big(M.MT_PER_UM)} dimer. Mọi dimer đều hướng cùng một phía, β-tubulin về phía <b>đầu cộng</b>, nên ống có phân cực. Chúng tỏa ra từ trung thể, tạo thành thoi phân bào, và là đường ray cho sự vận chuyển đường dài.</p>
      <p><b>Sợi trung gian</b> là những sợi dây gồm các protein xoắn cuộn dài, so le nhau nên sợi không có phân cực và không có động cơ. Chúng là loại bền nhất: keratin ở da và tóc, neurofilament ở sợi trục, và lamin của nhân ở dưới màng nhân. Đột biến ở keratin 5 hoặc 14 làm da của người bệnh bóng nước biểu bì đơn thuần (epidermolysis bullosa simplex) phồng rộp khi chạm nhẹ; đột biến ở lamin A gây ra hội chứng lão hóa sớm (progeria).</p>`,
    cam: { target: [ST.fil, 0.2, 0], az: -10, el: 8, dist: 25 }, lit: 'mt', look: {}, scene: 'fil',
    fig: "Actin, một sợi trung gian, một vi ống",
  },
  {
    kicker: '5.2', title: "Sự lắp ráp actin", sub: "nồng độ tới hạn và chạy băng chuyền",
    body: `
      <p class="lede">Một đầu của sợi nhận thêm tiểu đơn vị với tốc độ tỉ lệ với nồng độ monomer tự do <i>c</i>, và mất chúng với tốc độ không đổi. Hiệu số đó là tốc độ nó lớn lên:</p>
      <div class="eq">${tex(String.raw`\frac{dn}{dt} = k_{\text{on}}\,c - k_{\text{off}}, \qquad C_c = \frac{k_{\text{off}}}{k_{\text{on}}}`)}</div>
      <p>Trên <b>nồng độ tới hạn</b> <i>C</i><sub>c</sub> thì đầu lớn lên; dưới nó thì co ngắn. Với ATP-actin (Pollard, 1986):</p>
      <table class="data">
        <tr><th>đầu</th><th><i>k</i><sub>on</sub> (µM⁻¹ s⁻¹)</th><th><i>k</i><sub>off</sub> (s⁻¹)</th><th><i>C</i><sub>c</sub></th></tr>
        <tr><td>cộng (có gai)</td><td>${M.ENDS.plus.kon}</td><td>${M.ENDS.plus.koff}</td><td>${f(M.CC_PLUS, 2)} µM</td></tr>
        <tr><td>trừ (nhọn)</td><td>${M.ENDS.minus.kon}</td><td>${M.ENDS.minus.koff}</td><td>${f(M.CC_MINUS, 2)} µM</td></tr>
      </table>
      <p>Hai đầu khác nhau vì một tiểu đơn vị thủy phân ATP của nó ngay sau khi gắn vào. Giữa hai nồng độ tới hạn, đầu cộng lớn lên trong khi đầu trừ co ngắn. Ở một nồng độ nằm giữa, lượng thêm vào đúng bằng lượng mất đi, và sợi giữ nguyên chiều dài trong khi các tiểu đơn vị chảy qua nó: <b>chạy băng chuyền</b> (treadmilling).</p>
      <div class="eq">${tex(String.raw`k^+_{\text{on}}c - k^+_{\text{off}} = k^-_{\text{off}} - k^-_{\text{on}}c \;\Rightarrow\; c = \frac{${M.ENDS.plus.koff} + ${M.ENDS.minus.koff}}{${M.ENDS.plus.kon} + ${M.ENDS.minus.kon}} = ${f(M.C_TREAD, 2)}\ \mu\text{M}`)}</div>
      <p>trong đó mỗi đầu thay mới ${f(M.FLUX, 2)} tiểu đơn vị mỗi giây. Trong tế bào, các protein điều khiển quá trình này: profilin đưa monomer đến các đầu cộng, phức hợp Arp2/3 khởi đầu các nhánh ở góc 70°, formin dựng các bó dài không phân nhánh, cofilin cắt các sợi ADP già, và protein bịt đầu chặn các đầu cộng. Ở mặt trước của một tế bào đang bò, một mạng phân nhánh trùng hợp ép vào màng đẩy nó tiến lên.</p>`,
    cam: { target: [ST.tread, 0.4, 0], az: 0, el: 3, dist: 26 }, lit: 'treadmill', look: {}, scene: 'tread',
    fig: "Tốc độ của mỗi đầu, và chạy băng chuyền",
  },
  {
    kicker: '5.3', title: "Bất ổn định động", sub: "vi ống lớn lên rồi sụp đổ",
    body: `
      <p class="lede">Một vi ống không đạt đến một chiều dài ổn định. Nó lớn lên đều đặn một lúc, rồi đột ngột co ngắn nhanh, và có thể được cứu vãn rồi lớn lên lần nữa. Tim Mitchison và Marc Kirschner đặt tên cho hiện tượng này là <b>bất ổn định động</b> vào năm 1984.</p>
      <p>Công tắc là GTP. Các dimer tubulin gắn vào mang theo GTP và thủy phân nó ngay sau đó. Khi sự lớn lên nhanh hơn sự thủy phân, đầu giữ một <b>mũ GTP</b> và còn thẳng. Nếu mất mũ, GDP-tubulin bên dưới, vốn ưa cong lại, bong ra ngoài và vi ống tan rã: một <b>sự sụp đổ</b> (catastrophe). Lấy lại được mũ là một <b>sự cứu vãn</b> (rescue).</p>
      <p>Tốc độ điển hình trong một tế bào gian kì vào cỡ ${M.DYN.grow} µm/phút khi lớn lên và ${M.DYN.shrink} µm/phút khi co ngắn (bản ghi trong hình dùng các giá trị này, được đặt ra ở chi tiết). Lớn lên ở ${M.DYN.grow} µm/phút thì thêm được</p>
      <div class="eq">${tex(String.raw`\frac{${M.DYN.grow}\,000\ \text{nm/min}}{60\ \text{s/min} \times ${M.MT.dimer}\ \text{nm}} \times ${M.MT.pf} = ${big(M.DIMERS_S)}\ \text{dimers per second}`)}</div>
      <p>Tính ngẫu nhiên chính là điểm mấu chốt: các vi ống từ một trung thể thăm dò tế bào theo mọi hướng và chỉ tồn tại ở nơi có thứ gì đó làm ổn định đầu của chúng, chẳng hạn một kinetochore trong nguyên phân. Một số thuốc chống ung thư hoạt động bằng cách làm đóng băng hoặc chặn quá trình này:</p>
      <table class="data">
        <tr><th>thuốc</th><th>tác dụng</th><th>công dụng</th></tr>
        ${M.DRUGS.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}
      </table>
      <p>Các tế bào đang phân chia bị ảnh hưởng nặng nhất, vì một thoi phân bào không thể thay đổi chiều dài thì không thể kéo các nhiễm sắc thể tách ra.</p>`,
    cam: { target: [ST.dyn, 0, 0], az: 0, el: 3, dist: 26 }, lit: 'lengthRecord', look: {}, scene: 'dyn',
    fig: "Cuộc đời của một vi ống",
  },
  {
    kicker: '5.4', title: "Protein động cơ", sub: "kinesin, dynein và myosin",
    body: `
      <p class="lede">Protein động cơ biến ATP thành các bước đi dọc theo một sợi. Mỗi protein gắn vào đường ray của nó, đổi hình dạng khi thủy phân ATP, rồi buông ra, lặp đi lặp lại, luôn theo một hướng.</p>
      <table class="data">
        <tr><th>động cơ</th><th>đường ray</th><th>hướng</th><th>nhiệm vụ</th></tr>
        <tr><td>kinesin (hầu hết)</td><td>vi ống</td><td>về đầu cộng</td><td>đi ra dọc sợi trục; thoi phân bào</td></tr>
        <tr><td>dynein</td><td>vi ống</td><td>về đầu trừ</td><td>quay về thân tế bào; lông chuyển</td></tr>
        <tr><td>myosin</td><td>actin</td><td>(phần lớn) về đầu cộng</td><td>co cơ; mang túi màng</td></tr>
      </table>
      <p><b>Kinesin-1</b> bước từng chân một. Hai đầu của nó thay phiên nhau: đầu sau vung ra trước qua đầu đang gắn, 16 nm, trong khi hàng hóa tiến ${M.KIN.step} nm, đúng một dimer tubulin, cho mỗi ATP. Ở khoảng ${M.KIN.speed} µm/s thì đó là</p>
      <div class="eq">${tex(String.raw`\frac{${M.KIN.speed * 1000}\ \text{nm/s}}{${M.KIN.step}\ \text{nm per step}} = ${M.STEPS_S}\ \text{steps (and ATP) per second}`)}</div>
      <p>Động cơ quan trọng nhất ở những tế bào dài. Sợi trục của một nơron vận động ở chân có thể dài ${M.AXON.length / 1000} m, và gần như mọi protein của nó được tạo ra ở thân tế bào. Sự vận chuyển nhanh dọc sợi trục nhờ kinesin mang các túi màng khoảng ${M.AXON.fast} mm mỗi ngày: ${f(M.FAST_DAYS)} ngày cho toàn bộ chiều dài. Sự vận chuyển chậm các protein bộ khung tế bào, khoảng ${M.AXON.slow} mm mỗi ngày, mất khoảng ${f(M.SLOW_YEARS)} năm.</p>
      <p>Một phân tử kinesin đơn lẻ có thể bước khoảng một trăm bước trước khi rơi ra, nên một động cơ có thể mang một túi màng đi vài micromet dọc theo một vi ống. Dynein, lớn hơn và kém đều đặn hơn, thường làm việc theo nhóm.</p>`,
    cam: { target: [ST.kin, 0.6, 0], az: -10, el: 8, dist: 25 }, lit: 'kinesin', look: {}, scene: 'kin',
    fig: "Kinesin bước về đầu cộng",
  },
  {
    kicker: '5.5', title: "Lông chuyển", sub: "trục sợi 9 + 2",
    body: `
      <p class="lede">Lông chuyển và roi là những chiếc roi làm bằng vi ống. Lõi của chúng, <b>trục sợi</b> (axoneme), giống nhau ở sinh vật nguyên sinh, tinh trùng và đường thở: ${M.CIL.doublets} vi ống đôi quanh một cặp trung tâm, cấu trúc “9 + 2”.</p>
      <p>Mỗi vi ống đôi mang các hàng cánh tay <b>dynein trục sợi</b> bước trên vi ống đôi kế bên về phía đầu trừ của nó. Nếu các vi ống đôi tự do thì chúng sẽ trượt qua nhau; nhưng được nối bằng nexin và neo ở gốc, chúng không thể, nên sự trượt biến thành sự uốn cong. Các chỗ uốn ở hai phía xen kẽ tạo nên nhịp đập: một nhịp đẩy cứng và một nhịp hồi phục cong.</p>
      <p>Một tế bào lót đường thở có khoảng ${M.CILIA_PER_CELL} lông chuyển đập khoảng ${M.CIL.beat} lần mỗi giây, theo từng đợt sóng, quét một lớp chất nhầy cùng bụi và vi khuẩn bị mắc kẹt lên đến họng.</p>
      <p>Trong <b>rối loạn vận động lông chuyển nguyên phát</b> (hội chứng Kartagener), các cánh tay dynein bị khiếm khuyết. Bệnh nhân bị nhiễm trùng xoang và phổi mãn tính, nam giới thường vô sinh vì tinh trùng không bơi được, và khoảng một nửa có các cơ quan nằm ở phía đối xứng gương (đảo ngược phủ tạng, situs inversus), vì các lông chuyển ở phôi sớm xác định bên nào là bên trái.</p>
      <p>Hầu như mọi tế bào người cũng có một <b>lông chuyển sơ cấp</b> (9 + 0, không có cặp trung tâm, không có động cơ) không đập mà cảm nhận: nó tập hợp các thụ thể cho những tín hiệu như Hedgehog, và ở các ống thận nó cảm nhận dòng chảy. Khiếm khuyết ở nó gây ra bệnh thận đa nang.</p>`,
    cam: { target: [ST.cil, 0, 0], az: 0, el: 4, dist: 25 }, lit: 'axoneme', look: {}, scene: 'cil',
    fig: "Trục sợi và một nhịp đập",
  },
];

export const PLATES = {
  actin: { text: "Hai chuỗi tiểu đơn vị actin xoắn quanh nhau, đầu cộng (có gai) ở bên phải.", facts: () => [['width', "7 nm"], ["mỗi µm", `≈ ${big(M.ACTIN_PER_UM)} tiểu đơn vị`]] },
  ifil: { text: "Tám tetramer xoắn cuộn quấn thành một sợi dây: không phân cực, không động cơ, độ bền kéo rất lớn.", facts: () => [['width', "10 nm"], ['examples', "keratin, vimentin, lamin"]] },
  mt: { text: "Mười ba sợi nguyên của αβ-tubulin (α xám, β trắng) quanh một lõi rỗng, đầu cộng ở bên phải.", facts: () => [['width', "25 nm"], ['protofilaments', `${M.MT.pf}`], ["dimer mỗi µm", big(M.MT_PER_UM)]] },
  plusEnd: { text: "Tốc độ lớn lên của đầu có gai theo ATP-actin tự do: gắn vào và rời ra nhanh, nồng độ tới hạn thấp.", facts: () => [['k_on', `${M.ENDS.plus.kon} µM⁻¹s⁻¹`], ['k_off', `${M.ENDS.plus.koff} s⁻¹`], ["Cc", `${f(M.CC_PLUS, 2)} µM`]] },
  minusEnd: { text: "Đầu nhọn: gắn vào chậm hơn, nồng độ tới hạn cao hơn.", facts: () => [['k_on', `${M.ENDS.minus.kon} µM⁻¹s⁻¹`], ['k_off', `${M.ENDS.minus.koff} s⁻¹`], ["Cc", `${f(M.CC_MINUS, 2)} µM`]] },
  treadmill: { text: "Ở nồng độ chạy băng chuyền, một tiểu đơn vị (đỏ, ATP-actin) gắn vào đầu cộng mỗi lần có một tiểu đơn vị rời khỏi đầu trừ: sợi giữ nguyên chiều dài và dịch chuyển.", facts: () => [['concentration', `${f(M.C_TREAD, 2)} µM`], ['flux', `${f(M.FLUX, 2)} subunits/s`]] },
  centrosome: { text: "Trung thể: một cặp trung tử trong một đám mây các phức hợp vòng γ-tubulin khởi đầu các vi ống và giữ các đầu trừ của chúng.", facts: () => [['nucleator', "phức hợp vòng γ-tubulin"]] },
  dynMT: { text: "Một vi ống đang lớn lên với mũ GTP (đỏ); khi mất mũ, các sợi nguyên cong ra và nó co ngắn nhanh.", facts: s => { const u = M.phase(s.c, M.DYN.run); return [['state', M.growing(u) ? 'growing' : M.lengthAt(u) > 0 ? 'shrinking' : 'gone'], ['length', `${f(M.lengthAt(u), 2)} µm`]]; } },
  lengthRecord: { text: "Chiều dài của nó trong một lượt: lớn lên, một sự sụp đổ, co ngắn nhanh, một sự cứu vãn, lớn lên, và một lần sụp đổ cuối cùng.", facts: () => [['growth', `${M.DYN.grow} µm/min`], ['shrinkage', `${M.DYN.shrink} µm/min`]] },
  track: { text: "Một đường ray vi ống, các vạch đánh dấu mỗi dimer tubulin 8 nm.", facts: () => [["đầu cộng", 'right']] },
  kinesin: { text: "Kinesin-1: hai đầu nối bằng một cuống xoắn cuộn; mỗi ATP đưa đầu sau đi 16 nm và hàng hóa đi 8 nm.", facts: s => [["số bước đã đi", `${M.kinStepAt(s.c) % 8}`], ['speed', `${M.KIN.speed} µm/s`], ["bước mỗi giây", `${M.STEPS_S}`]] },
  cargoVes: { text: "Một túi màng được mang về phía đầu cộng, như trong vận chuyển nhanh dọc sợi trục.", facts: () => [["vận chuyển nhanh", `${M.AXON.fast} mm/day`], ["dọc một sợi trục dài 1 m", `${f(M.FAST_DAYS)} days`]] },
  axoneme: { text: "Chín vi ống đôi (một ống A và một ống B) quanh hai vi ống trung tâm, bên trong màng lông chuyển.", facts: () => [['pattern', '9 + 2'], ["lông chuyển sơ cấp", '9 + 0']] },
  dyneinArms: { text: "Các cánh tay dynein ngoài và trong trên mỗi vi ống đôi bước trên vi ống đôi kế bên; các vi ống đôi được nối nên uốn cong thay vì trượt.", facts: () => [['direction', "về đầu trừ"]] },
  beat: { text: "Một lông chuyển vận động: một nhịp đẩy thẳng, rồi một nhịp hồi phục cong, đưa chất nhầy đi.", facts: () => [["nhịp mỗi giây", `≈ ${M.CIL.beat}`], ["lông chuyển mỗi tế bào đường thở", `≈ ${M.CILIA_PER_CELL}`]] },
};
