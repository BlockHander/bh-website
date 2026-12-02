// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, D = M.DIV, L = M.LDR, N = M.NTC, Tr = M.TR, A = M.ADC, P = M.PWM, Le = M.LED, Pk = M.PACK, Fa = M.FAN;
const cap = s => s[0].toUpperCase() + s.slice(1);
const tt = (fn, two = true) => (two ? M.INPUTS : [[0], [1]]).map(r => [...r.map(String), String(fn(...r))]);

export const PAGES = [
  {
    kicker: "Chương 7", title: "Hệ thống điện tử", sub: "cảm nhận, quyết định, hành động",
    body: `
      <p class="lede">Một đèn ngủ, một bộ điều nhiệt, một chiếc điện thoại và một robot hút bụi đều làm cùng ba việc: chúng cảm nhận một điều gì đó, quyết định phải làm gì, và hành động.</p>
      <p>Chương này xem các sản phẩm điện tử như những <b>hệ thống</b> gồm đầu vào, xử lí và đầu ra, có hoặc không có <b>hồi tiếp</b>. Nó dựng các đầu vào từ các <b>cảm biến</b> trong các <b>bộ chia thế</b>, đóng ngắt các tải bằng <b>transistor</b>, đưa ra quyết định bằng các <b>cổng logic</b> và <b>vi điều khiển</b> (với các đầu vào <b>ADC</b> và đầu ra <b>PWM</b> của chúng), điều khiển các <b>cơ cấu chấp hành</b> (cùng điện trở mà đèn LED nào cũng cần), và cấp điện cho tất cả bằng <b>pin</b>.</p>
      <p>Chương kết thúc bằng việc thiết kế một bộ điều khiển vòng kín cho quạt nhà kính.</p>
    `,
    cam: { target: [ST.ipo, 2.4, 0], az: 10, el: 12, dist: 58 }, lit: 'b_process', look: {}, scene: 'ipo',
    fig: "Đầu vào, xử lí, đầu ra",
  },
  {
    kicker: "A3.4 · IB Công nghệ thiết kế HL", title: "Hệ thống và điều khiển", sub: "đầu vào, xử lí, đầu ra; vòng hở và vòng kín",
    body: `
      <p class="lede">Một <b>hệ thống</b> được vẽ thành các khối: một <b>đầu vào</b> (cảm biến hoặc công tắc) biến một thay đổi của thế giới thành tín hiệu điện; một <b>khối xử lí</b> quyết định phải làm gì; một <b>đầu ra</b> (cơ cấu chấp hành) tác động lên thế giới.</p>
      ${tbl(['control', "cách hoạt động", 'examples'], M.LOOPS.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
      <p>Một máy nướng bánh mì <b>vòng hở</b> làm nóng trong một khoảng thời gian định sẵn bất kể bánh đang thế nào: đơn giản và rẻ, nhưng không thể tự hiệu chỉnh. Một bộ điều nhiệt <b>vòng kín</b> đo căn phòng và đóng ngắt lò sưởi để giữ nhiệt độ đã đặt: đầu ra được <b>hồi tiếp</b> về đầu vào.</p>
      <p>Vòng kín tốn kém hơn (một cảm biến, thêm xử lí) nhưng đối phó được với các nhiễu loạn như một cánh cửa bị mở. Trong hình, tín hiệu trước tiên chạy một lần qua các khối (vòng hở), rồi chạy lại qua đường hồi tiếp (vòng kín).</p>
    `,
    cam: { target: [ST.ipo, 2.2, 0], az: 0, el: 8, dist: 56 }, lit: 'feedback', look: {}, scene: 'ipo',
    fig: "Vòng hở, rồi vòng kín",
  },
  {
    kicker: "A3.4 · IB Công nghệ thiết kế HL", title: "Bộ chia thế", sub: "biến một điện trở thành một điện áp",
    body: `
      <p class="lede">Hầu hết các cảm biến thay đổi <b>điện trở</b> của chúng, nhưng một mạch xử lí cần một <b>điện áp</b> thay đổi. Hai điện trở mắc nối tiếp qua một nguồn chia điện áp của nguồn theo tỉ lệ các điện trở của chúng: một <b>bộ chia thế</b>.</p>
      <div class="eq">${tex(String.raw`V_\text{out} = V_\text{in}\times\frac{R_2}{R_1 + R_2}`)}</div>
      <p>trong đó <i>V</i><sub>out</sub> được lấy trên <i>R</i><sub>2</sub>, điện trở phía dưới. Với nguồn ${D.vin} V, <i>R</i><sub>1</sub> = ${D.r1} kΩ và <i>R</i><sub>2</sub> = ${D.r2} kΩ:</p>
      <div class="eq">${tex(String.raw`V_\text{out} = ${D.vin}\times\frac{${D.r2}}{${D.r1} + ${D.r2}} = ${f(D.vout, 2)}\ \text{V}`)}</div>
      <p>Trong hình, <i>R</i><sub>2</sub> là một biến trở được quét từ ${M.DIV_R2[0]} đến ${M.DIV_R2[1]} kΩ. Nó càng lớn so với <i>R</i><sub>1</sub> thì phần của nó trong điện áp nguồn càng lớn: <i>V</i><sub>out</sub> tăng từ ${f(M.vdiv(D.vin, D.r1, M.DIV_R2[0]), 2)} V lên ${f(M.vdiv(D.vin, D.r1, M.DIV_R2[1]), 2)} V. Khi hai điện trở bằng nhau, <i>V</i><sub>out</sub> bằng một nửa điện áp nguồn.</p>
    `,
    cam: { target: [ST.divider - 0.5, 3.8, 0], az: 0, el: 6, dist: 42 }, lit: 'meter', look: {}, scene: 'divider',
    fig: "Một bộ chia thế và đầu ra của nó",
  },
  {
    kicker: "A3.4 · IB Công nghệ thiết kế HL", title: "Cảm biến", sub: "LDR, nhiệt điện trở và công tắc",
    body: `
      <p class="lede">Đặt một cảm biến vào bộ chia thế thì điện áp đầu ra của nó đi theo thế giới bên ngoài.</p>
      <p>Một <b>quang điện trở</b> (LDR) giảm từ khoảng ${L.dark} kΩ trong bóng tối xuống khoảng ${L.bright} kΩ dưới ánh sáng mạnh. Với LDR ở dưới một điện trở ${L.rf} kΩ, trên nguồn ${L.vin} V:</p>
      <div class="eq">${tex(String.raw`\text{bright: } ${L.vin}\times\frac{${L.bright}}{${L.rf}+${L.bright}} = ${f(L.vBright, 2)}\ \text{V}, \qquad \text{dark: } ${L.vin}\times\frac{${L.dark}}{${L.rf}+${L.dark}} = ${f(L.vDark, 2)}\ \text{V}`)}</div>
      <p>nên <i>V</i><sub>out</sub> cao trong bóng tối: đầu vào của một đèn ngủ. Đổi chỗ hai điện trở thì nó cao khi có ánh sáng.</p>
      <p>Điện trở của một <b>nhiệt điện trở NTC</b> giảm khi nó ấm lên: ${N.r25} kΩ ở 25 °C, ${f(M.ntcR(50), 2)} kΩ ở 50 °C. Đặt ở phía trên một điện trở ${N.rf} kΩ, <i>V</i><sub>out</sub> tăng theo nhiệt độ, từ ${f(M.ntcV(25), 2)} V đến ${f(M.ntcV(50), 2)} V: đầu vào của một thiết bị báo cháy hoặc bộ điều khiển quạt.</p>
      ${tbl(['switch', "cách nó được vận hành"], M.SWITCHES.map(([n, d]) => [`<b>${n}</b>`, d]))}
      <p>Công tắc chỉ cho hai trạng thái, bật và tắt: đầu vào số. Các bộ chia cho một dải giá trị: đầu vào tương tự.</p>
    `,
    cam: { target: [ST.sensors + 0.3, 3.8, 0], az: 0, el: 6, dist: 46 }, lit: 'ldr', look: {}, scene: 'sensors',
    fig: "Một LDR trong bộ chia thế",
  },
  {
    kicker: "A3.4 · IB Công nghệ thiết kế HL", title: "Transistor như công tắc", sub: "một dòng điện nhỏ đóng ngắt một dòng điện lớn",
    body: `
      <p class="lede">Bộ chia của một cảm biến chỉ cấp được một dòng điện rất nhỏ, quá ít để thắp một bóng đèn hay quay một động cơ. Một <b>transistor</b> dùng dòng điện nhỏ đó để đóng ngắt một dòng lớn hơn.</p>
      <p>Trong một <b>transistor lưỡng cực NPN</b>, dòng điện chạy vào <b>cực gốc</b> (B) cho phép một dòng điện lớn gấp tối đa <i>h</i><sub>FE</sub> lần chạy từ <b>cực góp</b> (C) sang <b>cực phát</b> (E). Dưới khoảng ${Tr.vbe} V ở cực gốc, không có dòng gốc nào chạy và transistor tắt.</p>
      <p>Ở đây một nguồn ${Tr.vs} V điều khiển một đèn LED đỏ (${Tr.vf} V) qua một điện trở ${Tr.rl} Ω. Khi bật hoàn toàn (còn khoảng ${Tr.vce} V trên transistor), đèn LED nhận</p>
      <div class="eq">${tex(String.raw`I_C = \frac{${Tr.vs} - ${Tr.vf} - ${Tr.vce}}{${Tr.rl}} = ${f(Tr.isat, 1)}\ \text{mA}`)}</div>
      <p>Với <i>h</i><sub>FE</sub> = ${Tr.hfe}, cần một dòng gốc ${f(Tr.ibNeed, 3)} mA, mà qua một điện trở gốc ${Tr.rb} kΩ thì cần</p>
      <div class="eq">${tex(String.raw`V_\text{in} = ${Tr.vbe} + ${f(Tr.ibNeed, 3)}\ \text{mA}\times${Tr.rb}\ \text{k}\Omega = ${f(Tr.vinNeed, 2)}\ \text{V}`)}</div>
      <p>Trên mức đó transistor <b>bão hòa</b>: một công tắc đóng. ${f(L.vDark, 2)} V của bộ chia LDR trong bóng tối là quá đủ. Một <b>MOSFET</b> làm cùng việc đó chỉ nhờ điện áp, hầu như không cần dòng đầu vào, và phù hợp với các tải lớn như động cơ.</p>
    `,
    cam: { target: [ST.transistor - 2, 3.8, 0], az: 0, el: 6, dist: 48 }, lit: 'npn', look: {}, scene: 'transistor',
    fig: "Một transistor đóng ngắt một LED",
  },
  {
    kicker: "A3.4 · IB Công nghệ thiết kế HL", title: "Cổng logic", sub: "các quyết định từ số 1 và số 0",
    body: `
      <p class="lede">Tín hiệu số có hai trạng thái: <b>1</b> (cao, bật) và <b>0</b> (thấp, tắt). Các <b>cổng logic</b> kết hợp chúng. Một <b>bảng chân trị</b> liệt kê đầu ra cho mọi tổ hợp đầu vào.</p>
      ${tbl(['A', 'B', 'AND', 'OR', 'NAND', 'NOR', 'XOR'], M.INPUTS.map(([a, b]) => [a, b, M.GATES.AND(a, b), M.GATES.OR(a, b), M.GATES.NAND(a, b), M.GATES.NOR(a, b), M.GATES.XOR(a, b)].map(String)))}
      ${tbl(['A', 'NOT'], tt(M.GATES.NOT, false))}
      <p><b>AND</b> bằng 1 chỉ khi cả hai đầu vào đều bằng 1; <b>OR</b> khi một trong hai bằng 1; <b>NOT</b> đảo ngược. <b>NAND</b> và <b>NOR</b> là AND và OR rồi đến NOT; <b>XOR</b> bằng 1 nếu các đầu vào khác nhau.</p>
      <p>Các cổng được kết hợp để đưa ra một quyết định. Đèn trong xe bật nếu cửa người lái HOẶC cửa hành khách đang mở; một máy ép chỉ hoạt động nếu tấm chắn đóng VÀ nút được nhấn; một chuông báo động kêu nếu (cửa mở HOẶC một cửa sổ bị vỡ) VÀ chuông đã được bật. Mọi logic đều có thể xây từ riêng các cổng NAND, và đó là cách chip được chế tạo.</p>
    `,
    cam: { target: [ST.logic + 0.4, 2.4, 0], az: 0, el: 6, dist: 40 }, lit: 'g_AND', look: {}, scene: 'logic',
    fig: "Các cổng AND, OR và NOT",
  },
  {
    kicker: "B3.4 · IB Công nghệ thiết kế HL", title: "Vi điều khiển", sub: "các quy trình lập trình được; ADC và PWM",
    body: `
      <p class="lede">Một <b>vi điều khiển</b> là một máy tính nhỏ trên một con chip, có bộ xử lí, bộ nhớ và các chân vào/ra. Hành vi của nó là một chương trình, nên một con chip rẻ thay thế cả một bảng mạch cổng, và một thiết kế được thay đổi bằng cách viết lại mã.</p>
      <p>Một <b>bộ chuyển đổi tương tự–số</b> (ADC) đọc một điện áp thành một con số. Một ADC ${A.bits} bit với điện áp tham chiếu ${A.vref} V chia khoảng từ 0 đến ${A.vref} V thành 2<sup>${A.bits}</sup> = ${A.levels} mức, mỗi mức khoảng ${f(A.step, 2)} mV. ${f(A.vin, 2)} V của bộ chia được đọc là</p>
      <div class="eq">${tex(String.raw`\frac{${f(A.vin, 2)}}{${A.vref}}\times${A.levels - 1} \approx ${A.read}`)}</div>
      <p>Các đầu ra của một vi điều khiển là số, bật hoặc tắt. Để làm mờ một đèn LED hay làm chậm một động cơ, nó dùng <b>điều chế độ rộng xung</b> (PWM): nó đóng ngắt đầu ra rất nhanh và thay đổi <b>chu kì làm việc</b>, tức phần của mỗi chu kì mà nó bật. Ở ${P.f} Hz, mỗi chu kì kéo dài ${P.period} ms; chu kì làm việc ${r0(P.duty * 100)}% nghĩa là bật ${P.on} ms trong mỗi chu kì, một giá trị trung bình là</p>
      <div class="eq">${tex(String.raw`V_\text{avg} = ${r0(P.duty * 100)}\%\times${P.v}\ \text{V} = ${f(P.avg, 2)}\ \text{V}`)}</div>
      <p>Đèn LED nhấp nháy nhanh hơn nhiều so với mắt có thể thấy, nên trông nó mờ hơn; quán tính của động cơ làm mượt các xung thành một tốc độ thấp hơn. Ít năng lượng bị lãng phí, vì công tắc luôn bật hoàn toàn hoặc tắt hoàn toàn.</p>
    `,
    cam: { target: [ST.micro + 0.2, 3.6, 0], az: 0, el: 6, dist: 50 }, lit: 'pwm', look: {}, scene: 'micro',
    fig: "PWM: chu kì làm việc và điện áp trung bình",
  },
  {
    kicker: "B3.4 · IB Công nghệ thiết kế HL", title: "Bộ chấp hành", sub: "động cơ, servo và LED",
    body: `
      ${tbl(['actuator', "tác dụng"], M.ACTUATORS.map(([n, d]) => [`<b>${n}</b>`, d]))}
      <p>Một <b>đèn LED</b> cần một <b>điện trở mắc nối tiếp</b>: khi đạt đến điện áp thuận của nó, dòng điện qua nó tăng vọt và nó cháy. Điện trở nhận phần còn lại của điện áp nguồn và đặt dòng điện. Để một đèn LED đỏ (${Le.vf} V) chạy ở ${Le.i} mA từ nguồn ${Le.vs} V:</p>
      <div class="eq">${tex(String.raw`R = \frac{V_s - V_f}{I} = \frac{${Le.vs} - ${Le.vf}}{${Le.i / 1000}} = ${r0(Le.r)}\ \Omega`)}</div>
      <p>Điện trở có các giá trị ưu tiên (dãy E12), nên chọn giá trị lớn hơn kế tiếp, ${Le.e12} Ω, giữ dòng điện an toàn dưới mức tối đa: ${f(Le.i2, 1)} mA, và điện trở tỏa công suất <i>I</i>²<i>R</i> = ${f(Le.p, 3)} W, ổn với một điện trở ¼ W.</p>
      <p>Một <b>servo</b> sở thích giữ góc do một xung gửi mỗi 20 ms đặt ra: trong hình, xung ${M.SERVO.min} ms ứng với 0° và ${M.SERVO.max} ms ứng với ${M.SERVO.deg}°, nên ${f((M.SERVO.min + M.SERVO.max) / 2, 1)} ms đưa nó về giữa ở ${r0(M.servoDeg((M.SERVO.min + M.SERVO.max) / 2))}°. Động cơ, solenoid và rơle lấy dòng điện lớn và tạo ra các xung điện áp khi ngắt, nên chúng được điều khiển qua một transistor có một diode bảo vệ.</p>
    `,
    cam: { target: [ST.actuators - 1, 3.2, 0], az: 0, el: 6, dist: 48 }, lit: 'rseries', look: {}, scene: 'actuators',
    fig: "Một LED cùng điện trở của nó; một servo",
  },
  {
    kicker: "B3.4 · IB Công nghệ thiết kế HL", title: "Nguồn điện", sub: "pin, dung lượng và tuổi thọ",
    body: `
      <p class="lede">Các sản phẩm di động chạy bằng <b>pin đơn</b> (cell); một <b>bộ pin</b> (battery) là vài cell ghép với nhau. Các cell mắc <b>nối tiếp</b> cộng điện áp của chúng; các cell mắc <b>song song</b> giữ nguyên điện áp và cộng dung lượng.</p>
      ${tbl(['cell', 'voltage', 'type', "dung lượng thông thường (mAh)"], M.CELLS.map(([n, v, t, c]) => [n, `${v} V`, t, `${c}`]))}
      <p>Bốn cell AA ${Pk.v} V mắc nối tiếp cho ${Pk.n} × ${Pk.v} = ${Pk.V} V, vẫn ở ${Pk.mah} mAh. <b>Dung lượng</b> tính bằng mAh là dòng điện × thời gian, nên một thiết bị lấy ${Pk.i} mA chạy được</p>
      <div class="eq">${tex(String.raw`t = \frac{\text{capacity}}{\text{current}} = \frac{${Pk.mah}\ \text{mAh}}{${Pk.i}\ \text{mA}} = ${Pk.hours}\ \text{h}`)}</div>
      <p>(thực tế thì ít hơn: dung lượng giảm ở dòng điện lớn và khi trời lạnh). Năng lượng dự trữ là ${Pk.V} V × ${Pk.mah / 1000} Ah = ${Pk.wh} Wh.</p>
      <p>Chọn một nguồn điện là cân nhắc điện áp, dung lượng, kích thước và khối lượng, giá thành, có sạc lại được không, an toàn (cell Li-ion cần mạch bảo vệ) và việc thải bỏ. Điện lưới qua một bộ chuyển đổi phù hợp với các sản phẩm cố định; pin mặt trời với một bộ pin sạc phù hợp với các sản phẩm ngoài trời.</p>
    `,
    cam: { target: [ST.power + 2.5, 4, 0], az: 0, el: 6, dist: 50 }, lit: 'packv', look: {}, scene: 'power',
    fig: "Các pin mắc nối tiếp, và một bộ pin đang cạn",
  },
  {
    kicker: "B3.4 · IB Công nghệ thiết kế HL", title: "Chọn một hệ thống điện tử", sub: "một bộ điều khiển quạt nhà kính",
    body: `
      <p class="lede">Một nhà kính không được quá nóng. Một bộ điều khiển vòng kín bật quạt khi quá nóng và tắt lại khi đã mát.</p>
      <ul>
        <li><b>Đầu vào</b>: một nhiệt điện trở NTC trên một điện trở ${N.rf} kΩ, ở ${N.vin} V. Ở ${Fa.on} °C, nhiệt điện trở là ${f(Fa.r, 2)} kΩ và <i>V</i><sub>out</sub> = ${N.vin} × ${N.rf} ÷ (${f(Fa.r, 2)} + ${N.rf}) = ${f(Fa.v, 2)} V.</li>
        <li><b>Xử lí</b>: một vi điều khiển đọc nó bằng ADC ${A.bits} bit thành ${Fa.adc}, và ở ${Fa.off} °C thành ${Fa.adcOff}.</li>
        <li><b>Đầu ra</b>: một MOSFET (hoặc một rơle, với quạt dùng điện lưới) đóng ngắt quạt.</li>
      </ul>
      <p>Nếu quạt bật và tắt tại cùng một nhiệt độ, nó sẽ liên tục bật tắt mỗi khi không khí ở gần mức đó. Vì vậy chương trình dùng hai ngưỡng, <b>bật ở ${Fa.on} °C, tắt ở ${Fa.off} °C</b>, một khoảng cách gọi là <b>độ trễ</b> (hysteresis). Hình vẽ nhiệt độ tăng khi quạt tắt và giảm khi quạt bật, giữa hai đường.</p>
      <p>Người ta chọn vi điều khiển thay vì một mạch cố định gồm một bộ so sánh và một transistor vì các ngưỡng có thể thay đổi bằng mã, nó có thể ghi dữ liệu hoặc thêm màn hình, và nó rẻ. Một mạch thuần tương tự sẽ dễ chế tạo và chứng nhận hơn. Dù theo cách nào, người thiết kế cũng kiểm tra dải đo của cảm biến, dòng điện của cơ cấu chấp hành, nguồn điện và môi trường của sản phẩm (ẩm, nóng).</p>
    `,
    cam: { target: [ST.choose, 4.4, 0], az: 0, el: 6, dist: 52 }, lit: 'temp', look: {}, scene: 'choose',
    fig: "Nhiệt độ nhà kính được giữ giữa hai ngưỡng",
  },
];

export const PLATES = {
  b_input: { text: "Đầu vào: một cảm biến hoặc công tắc biến một thay đổi của thế giới thành tín hiệu.", facts: () => [['examples', "LDR, nhiệt điện trở, công tắc, micro"]] },
  b_process: { text: "Khối xử lí: quyết định đầu ra cần làm gì.", facts: () => [['examples', "một transistor, các cổng logic, một vi điều khiển"]] },
  b_output: { text: "Đầu ra: một cơ cấu chấp hành tác động lên thế giới.", facts: () => [['examples', "động cơ, LED, còi, bộ sưởi"]] },
  signal: { text: "Tín hiệu truyền từ khối này sang khối khác.", facts: s => [['loop', M.U(s, 'ipo') < 0.5 ? 'open' : 'closed']] },
  feedback: { text: "Hồi tiếp: đầu ra được đo và đưa ngược về, nên hệ thống có thể tự hiệu chỉnh.", facts: s => [['loop', M.U(s, 'ipo') < 0.5 ? "hở: không có" : 'closed']] },
  battery: { text: "Nguồn cấp.", facts: () => [['V_in', `${D.vin} V`]] },
  dwires: { text: "Một mạch nối tiếp: cùng một dòng điện chạy qua cả hai điện trở.", facts: s => [['current', `${f(D.vin / (D.r1 + M.r2At(M.U(s, 'divider'))), 3)} mA`]] },
  r1: { text: "R1, điện trở cố định ở phía trên.", facts: () => [['R1', `${D.r1} kΩ`]] },
  r2: { text: "R2, một biến trở ở phía dưới.", facts: s => [['R2', `${f(M.r2At(M.U(s, 'divider')), 1)} kΩ`]] },
  meter: { text: "V_out, trên R2: V_in × R2 ÷ (R1 + R2).", facts: s => [['V_out', `${f(M.vdiv(D.vin, D.r1, M.r2At(M.U(s, 'divider'))), 2)} V`]] },
  supply5: { text: "Nguồn cấp.", facts: () => [['V_in', `${L.vin} V`]] },
  rfixed: { text: "Một điện trở cố định ở phía trên của bộ chia.", facts: () => [['R', `${L.rf} kΩ`]] },
  ldr: { text: "Một quang điện trở: điện trở của nó giảm khi ánh sáng tăng.", facts: s => [["R hiện tại", `${f(M.ldrR(M.lightAt(M.U(s, 'sensors'))), 1)} kΩ`], ['range', `${L.bright}–${L.dark} kΩ`]] },
  lamp: { text: "Ánh sáng chiếu vào LDR.", facts: s => [['light', `${r0(100 * M.lightAt(M.U(s, 'sensors')))}%`]] },
  vldr: { text: "V_out trên LDR: cao trong bóng tối, thấp khi có ánh sáng.", facts: s => [['V_out', `${f(M.vdiv(L.vin, L.rf, M.ldrR(M.lightAt(M.U(s, 'sensors')))), 2)} V`]] },
  npn: { text: "Một transistor NPN: dòng gốc đóng ngắt dòng cực góp.", facts: s => { const v = M.vinAt(M.U(s, 'transistor')), { ib, ic } = M.trAt(v); return [['V_in', `${f(v, 2)} V`], ['I_B', `${f(ib, 3)} mA`], ['I_C', `${f(ic, 1)} mA`]]; } },
  twires: { text: "Mạch cực góp: nguồn, điện trở, LED, transistor.", facts: () => [['supply', `${Tr.vs} V`], ['resistor', `${Tr.rl} Ω`]] },
  tled: { text: "LED, được thắp sáng bởi dòng collector.", facts: () => [["bật hoàn toàn", `${f(Tr.isat, 1)} mA`]] },
  tin: { text: "Điện áp đầu vào và điện trở gốc.", facts: () => [['R_B', `${Tr.rb} kΩ`], ["bật hoàn toàn khi trên", `${f(Tr.vinNeed, 2)} V`]] },
  ...Object.fromEntries(['AND', 'OR', 'NOT'].map(n => [`g_${n}`, { text: `Cổng ${n}.`, facts: s => { const [a, b] = M.logicAt(M.U(s, 'logic')); return n === 'NOT' ? [['A', `${a}`], ['Q', `${M.GATES.NOT(a)}`]] : [['A', `${a}`], ['B', `${b}`], ['Q', `${M.GATES[n](a, b)}`]]; } }])),
  mcu: { text: "Một vi điều khiển: bộ xử lí, bộ nhớ và các chân vào/ra trên một con chip.", facts: () => [['ADC', `${A.bits} bit, ${A.levels} mức`]] },
  pled: { text: "Một đèn LED được điều khiển bằng PWM: độ sáng của nó đi theo chu kì làm việc.", facts: s => [['duty', `${r0(100 * M.dutyAt(M.U(s, 'micro')))}%`]] },
  pwm: { text: "Tín hiệu PWM: tần số cố định, chu kì làm việc thay đổi.", facts: s => [['frequency', `${P.f} Hz`], ['period', `${P.period} ms`], ['duty', `${r0(100 * M.dutyAt(M.U(s, 'micro')))}%`]] },
  avg: { text: "Điện áp trung bình: chu kì làm việc × 5 V.", facts: s => [['average', `${f(P.v * M.dutyAt(M.U(s, 'micro')), 2)} V`]] },
  ledckt: { text: "Một mạch LED: nguồn, điện trở nối tiếp, LED.", facts: () => [['supply', `${Le.vs} V`]] },
  rseries: { text: "Điện trở nối tiếp đặt dòng điện của LED.", facts: () => [['calculated', `${r0(Le.r)} Ω`], ["đã chọn (E12)", `${Le.e12} Ω`], ['power', `${f(Le.p, 3)} W`]] },
  red_led: { text: "Một LED đỏ.", facts: () => [['V_f', `${Le.vf} V`], ['I', `${f(Le.i2, 1)} mA`]] },
  servo: { text: "Một servo: góc của nó được đặt bằng độ rộng xung điều khiển.", facts: s => { const ms = M.pulseAt(M.U(s, 'actuators')); return [['pulse', `${f(ms, 2)} ms`], ['angle', `${r0(M.servoDeg(ms))}°`]]; } },
  dial: { text: "Khoảng góc của servo.", facts: () => [['range', `0–${M.SERVO.deg}°`]] },
  cells: { text: "Các pin AA mắc nối tiếp: các điện áp cộng lại.", facts: s => [['cells', `${M.cellsAt(M.U(s, 'power'))}`]] },
  packv: { text: "Điện áp của bộ pin.", facts: s => [['V', `${f(Pk.v * M.cellsAt(M.U(s, 'power')), 1)} V`], ['capacity', `${Pk.mah} mAh`]] },
  drain: { text: "Điện tích còn lại khi thiết bị lấy một dòng điện không đổi.", facts: () => [['current', `${Pk.i} mA`], ['life', `${Pk.hours} h`]] },
  temp: { text: "Nhiệt độ nhà kính: tăng khi quạt tắt, giảm khi quạt bật.", facts: s => [['now', `${f(M.tempAt(M.U(s, 'choose')), 1)} °C`], ['fan', M.fanOn(M.U(s, 'choose')) ? 'on' : 'off']] },
  ontemp: { text: `Quạt bật ở ${Fa.on} °C.`, facts: () => [['V_out', `${f(Fa.v, 2)} V`], ['ADC', `${Fa.adc}`]] },
  offtemp: { text: `Quạt tắt ở ${Fa.off} °C.`, facts: () => [['V_out', `${f(Fa.voff, 2)} V`], ['ADC', `${Fa.adcOff}`]] },
  fan: { text: "Quạt, đầu ra của hệ thống.", facts: s => [['state', M.fanOn(M.U(s, 'choose')) ? 'on' : 'off']] },
  bead: { text: "Một hạt nhiệt điện trở NTC: cảm biến của hệ thống.", facts: s => [['R', `${f(M.ntcR(M.tempAt(M.U(s, 'choose'))), 2)} kΩ`]] },
};
