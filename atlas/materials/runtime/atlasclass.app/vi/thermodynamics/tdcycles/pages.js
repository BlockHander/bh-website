// The chapter, page by page (engineering thermodynamics, chapter 7: power and refrigeration cycles): text on the left,
// and for the figure on the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const A = M.AIR, O = M.OT_S, D = M.DI_S, K0 = M.K0;
const RK_CARNOT = 1 - (M.RK_T1 + K0) / (M.RK.T3 + K0);
const VC_CARNOT = 1 / ((M.VC_T3 + K0) / (M.VC_T1 + K0) - 1);
const OT_MEP = M.OT_W / (O[0].v - O[1].v);

export const PAGES = [
  {
    kicker: "Chương 7", title: "Chu trình công suất và làm lạnh", sub: "những cỗ máy vận hành thế giới",
    body: `
      <p class="lede">Gần như toàn bộ điện năng của thế giới đến từ một môi chất làm việc được đưa đi quanh một chu trình: nước và hơi nước trong các nhà máy nhiệt điện than, điện hạt nhân và nhiệt điện mặt trời, không khí và khí cháy trong tuabin khí. Động cơ ô tô chạy một chu trình trong mỗi xi-lanh hàng nghìn lần mỗi phút. Tủ lạnh và máy điều hòa chạy chu trình đó theo chiều ngược lại.</p>
      <p>Các chương trước cung cấp mọi công cụ: bảng thuộc tính, định luật thứ nhất cho từng thiết bị, và các giới hạn của định luật thứ hai. Chương này ghép chúng lại cho các <b>chu trình lí tưởng</b> kinh điển, mỗi chu trình là một mô hình đã loại bỏ tính bất thuận nghịch để phép phân tích đơn giản và bài học rõ ràng:</p>
      <ul><li>các chu trình <b>Otto</b> và <b>Diesel</b> của động cơ pit-tông;</li><li>chu trình <b>Brayton</b> của tuabin khí;</li><li>chu trình <b>Rankine</b> của nhà máy điện hơi nước, vẽ trong hình;</li><li>chu trình <b>làm lạnh nén hơi</b>.</li></ul>
      <p>Với mỗi chu trình, ta hỏi cùng những câu: bao nhiêu nhiệt đi vào, bao nhiêu công đưa ra, và điều gì quyết định hiệu suất.</p>`,
    cam: { target: [ST.rankine - 6.8, 0, 0], az: 0, el: 5, dist: 30 }, lit: 'plant', look: {}, scene: 'rankine',
    fig: "Một nhà máy điện hơi nước",
  },
  {
    kicker: '7.1', title: "Chu trình Otto", sub: "động cơ đánh lửa lí tưởng",
    body: `
      <p class="lede">Động cơ thật đốt nhiên liệu trong không khí rồi thải sản phẩm cháy; <b>các giả thiết không khí tiêu chuẩn</b> thay điều đó bằng một khối lượng không khí cố định, là khí lí tưởng, đi quanh một chu trình kín gồm các quá trình thuận nghịch bên trong, với sự cháy được mô hình hóa là nhiệt vào và khí thải là nhiệt ra. Ở đây nhiệt dung riêng là hằng số, ở nhiệt độ phòng (<i>c</i><sub>v</sub> = ${A.cv}, <i>k</i> = ${A.k}).</p>
      <p>Trong động cơ xăng, tia lửa phát ra nhanh đến mức nhiệt đi vào gần như ở thể tích không đổi. <b>Chu trình Otto</b>:</p>
      <ol><li><b>1→2</b> nén đẳng entropy;</li><li><b>2→3</b> nhiệt vào ở thể tích không đổi;</li><li><b>3→4</b> giãn nở đẳng entropy, kì sinh công;</li><li><b>4→1</b> nhiệt ra ở thể tích không đổi.</li></ol>
      <p>Hiệu suất của nó chỉ phụ thuộc vào <b>tỉ số nén</b> <i>r</i> = <i>v</i><sub>1</sub>/<i>v</i><sub>2</sub>:</p>
      <div class="eq">${tex(String.raw`\eta_\text{Otto} = 1 - \frac{1}{r^{\,k-1}}`)}</div>
      <p><b>Ví dụ.</b> <i>r</i> = ${M.OT.r}, không khí ở ${M.OT.P1} kPa và ${M.OT.T1} K lúc bắt đầu nén, được cấp thêm ${M.OT.qin} kJ/kg.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T_2 &= ${M.OT.T1}(${M.OT.r})^{0.4} = ${f(O[1].T, 1)}\ \text{K} \\ T_3 &= T_2 + \frac{${M.OT.qin}}{${A.cv}} = ${f(O[2].T, 0)}\ \text{K} \\ T_4 &= T_3 / ${M.OT.r}^{0.4} = ${f(O[3].T, 1)}\ \text{K} \\ q_\text{out} &= c_v(T_4 - T_1) = ${f(M.OT_QOUT, 1)}\ \text{kJ/kg} \\ \eta &= 1 - \frac{${f(M.OT_QOUT, 1)}}{${M.OT.qin}} = ${f(100 * M.OT_ETA, 1)}\%\end{aligned}`)}</div>
      <p>đúng như 1 − 1/${M.OT.r}<sup>0.4</sup> dự đoán. Áp suất cực đại là ${f(O[2].P / 1000, 2)} MPa. <b>Áp suất có ích trung bình</b>, áp suất không đổi sẽ cho cùng công trong một hành trình, là <i>w</i>/(<i>v</i><sub>1</sub> − <i>v</i><sub>2</sub>) = ${f(OT_MEP, 0)} kPa.</p>
      <p><i>r</i> càng cao thì hiệu suất càng cao, nhưng khi đó hỗn hợp nhiên liệu–không khí tự bốc cháy trước khi có tia lửa (<b>kích nổ</b>), điều này giới hạn động cơ xăng ở khoảng 8 đến 12.</p>`,
    cam: { target: [ST.otto - 2.25, -0.3, 0], az: 0, el: 5, dist: 38 }, lit: 'otLoop', look: {}, scene: 'otto',
    fig: "Chu trình Otto",
  },
  {
    kicker: '7.2', title: "Chu trình Diesel", sub: "đánh lửa bằng nén",
    body: `
      <p class="lede">Động cơ diesel chỉ nén không khí, nóng đến mức nhiên liệu phun vào ở cuối hành trình tự bốc cháy. Nhiên liệu cháy khi pit-tông bắt đầu đi xuống, nên trong <b>chu trình Diesel</b> lí tưởng nhiệt đi vào ở <b>áp suất không đổi</b>; ba đoạn còn lại giống chu trình Otto.</p>
      <p>Với <b>tỉ số cắt nhiên liệu</b> <i>r</i><sub>c</sub> = <i>v</i><sub>3</sub>/<i>v</i><sub>2</sub>, cho biết pit-tông dịch chuyển bao xa trong lúc nhiên liệu cháy:</p>
      <div class="eq">${tex(String.raw`\eta_\text{Diesel} = 1 - \frac{r_c^{\,k} - 1}{k\,(r_c - 1)\,r^{\,k-1}}`)}</div>
      <p>Thừa số cuối luôn lớn hơn 1, nên với cùng <i>r</i> thì chu trình Diesel kém hiệu quả hơn chu trình Otto. Nhưng vì không phải lo kích nổ, động cơ diesel chạy ở <i>r</i> = 12 đến 24, và rốt cuộc hiệu quả hơn.</p>
      <p><b>Ví dụ.</b> <i>r</i> = ${M.DI.r}, <i>r</i><sub>c</sub> = ${M.DI.rc}, bắt đầu ở ${M.DI.P1} kPa và ${M.DI.T1} K.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T_2 &= ${M.DI.T1}(${M.DI.r})^{0.4} = ${f(D[1].T, 1)}\ \text{K} \\ T_3 &= r_c T_2 = ${f(D[2].T, 1)}\ \text{K} \\ q_\text{in} &= c_p(T_3 - T_2) = ${f(M.DI_QIN, 1)}\ \text{kJ/kg} \\ T_4 &= T_3 (r_c/r)^{0.4} = ${f(D[3].T, 1)}\ \text{K} \\ q_\text{out} &= c_v(T_4 - T_1) = ${f(M.DI_QOUT, 1)}\ \text{kJ/kg} \\ \eta &= 1 - \frac{${f(M.DI_QOUT, 1)}}{${f(M.DI_QIN, 1)}} = ${f(100 * M.DI_ETA, 1)}\%\end{aligned}`)}</div>
      <p>Công thức cho cùng ${f(100 * M.etaDiesel(M.DI.r, M.DI.rc), 1)}%. Áp suất ở đỉnh là ${f(D[1].P / 1000, 2)} MPa, và giữ nguyên như vậy trong lúc nhiên liệu cháy.</p>`,
    cam: { target: [ST.diesel - 2.25, -0.3, 0], az: 0, el: 5, dist: 38 }, lit: 'diLoop', look: {}, scene: 'diesel',
    fig: "Chu trình Diesel",
  },
  {
    kicker: '7.3', title: "Chu trình Brayton", sub: "tuabin khí và động cơ phản lực",
    body: `
      <p class="lede">Tuabin khí là một máy dòng ổn định: máy nén ép không khí, nhiên liệu cháy trong đó ở buồng đốt, và khí nóng giãn nở qua một tuabin dẫn động cả máy nén lẫn, qua cùng một trục, một máy phát điện hoặc một cánh quạt. Mô hình hóa vòng hở thành vòng kín thì ta có <b>chu trình Brayton</b> lí tưởng:</p>
      <ol><li><b>1→2</b> nén đẳng entropy;</li><li><b>2→3</b> nhiệt vào ở áp suất không đổi;</li><li><b>3→4</b> giãn nở đẳng entropy;</li><li><b>4→1</b> nhiệt ra ở áp suất không đổi.</li></ol>
      <p>Với <b>tỉ số áp suất</b> <i>r</i><sub>p</sub> = <i>P</i><sub>2</sub>/<i>P</i><sub>1</sub>:</p>
      <div class="eq">${tex(String.raw`\eta_\text{Brayton} = 1 - \frac{1}{r_p^{\,(k-1)/k}}`)}</div>
      <p><b>Ví dụ.</b> <i>r</i><sub>p</sub> = ${M.BR.rp}, không khí vào ở ${M.BR.T1} K, nhiệt độ vào tuabin ${M.BR.T3} K. Mỗi thiết bị là một thiết bị dòng ổn định từ chương 4 với <i>w</i> = Δ<i>h</i> = <i>c</i><sub>p</sub>Δ<i>T</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T_2 &= ${M.BR.T1}(${M.BR.rp})^{0.4/1.4} = ${f(M.BR_T2, 1)}\ \text{K} \\ T_4 &= ${M.BR.T3}/(${M.BR.rp})^{0.4/1.4} = ${f(M.BR_T4, 1)}\ \text{K} \\ w_C &= c_p(T_2 - T_1) = ${f(M.BR_WC, 1)}\ \text{kJ/kg} \\ w_T &= c_p(T_3 - T_4) = ${f(M.BR_WT, 1)}\ \text{kJ/kg} \\ w_\text{net} &= w_T - w_C = ${f(M.BR_W, 1)}\ \text{kJ/kg} \\ q_\text{in} &= c_p(T_3 - T_2) = ${f(M.BR_QIN, 1)}\ \text{kJ/kg} \\ \eta &= ${f(M.BR_W, 1)}/${f(M.BR_QIN, 1)} = ${f(100 * M.BR_ETA, 1)}\%\end{aligned}`)}</div>
      <p>Với ${M.BR.m} kg/s không khí, nhà máy cho ra ${f(M.BR_POWER, 2)} MW. Hãy chú ý <b>tỉ số công ngược</b>, <i>w</i><sub>C</sub>/<i>w</i><sub>T</sub> = ${f(100 * M.BR_BWR, 1)}%: gần một nửa công tuabin sinh ra quay thẳng về máy nén. Bơm của nhà máy hơi nước chỉ lấy một phần nhỏ của một phần trăm. Đó là lí do tuabin khí cần máy nén và tuabin có hiệu suất rất cao, và vì sao chúng không khả thi cho đến khi các máy đó ra đời.</p>`,
    cam: { target: [ST.brayton - 1.5, 0, 0], az: 0, el: 8, dist: 42 }, lit: 'bwork', look: {}, scene: 'brayton',
    fig: "Một tuabin khí",
  },
  {
    kicker: '7.4', title: "Chu trình Rankine", sub: "nhà máy điện hơi nước lí tưởng",
    body: `
      <p class="lede">Nhà máy hơi nước bơm nước lỏng lên áp suất cao, đun sôi và làm quá nhiệt nó, cho hơi giãn nở qua tuabin rồi ngưng tụ trở lại thành lỏng. Bơm một chất lỏng gần như không tốn công, đó là ưu điểm lớn của chu trình hơi. <b>Chu trình Rankine</b> lí tưởng:</p>
      <ol><li><b>1→2</b> bơm đẳng entropy;</li><li><b>2→3</b> nhiệt vào ở áp suất không đổi trong lò hơi;</li><li><b>3→4</b> giãn nở đẳng entropy trong tuabin;</li><li><b>4→1</b> nhiệt ra ở áp suất không đổi trong bình ngưng.</li></ol>
      <p><b>Ví dụ.</b> Hơi nước vào tuabin ở ${M.RK.PH / 1000} MPa và ${M.RK.T3} °C; bình ngưng ở ${M.RK.PL} kPa. Từ các bảng: <i>h</i><sub>1</sub> = ${f(M.RK_H1, 2)}, <i>h</i><sub>3</sub> = ${f(M.RK_H3, 1)} kJ/kg, <i>s</i><sub>3</sub> = ${M.RK_S3} kJ/(kg·K).</p>
      <div class="eq">${tex(String.raw`\begin{aligned}w_P &= v_1(P_2 - P_1) \\ &= (0.00101)(${M.RK.PH} - ${M.RK.PL}) \\ &= ${f(M.RK_WP, 2)}\ \text{kJ/kg} \\ x_4 &= \frac{s_3 - s_f}{s_{fg}} \\ &= \frac{${M.RK_S3} - 0.6492}{7.4996} = ${f(M.RK_X4, 4)} \\ h_4 &= 191.81 + (${f(M.RK_X4, 4)})(2392.1) \\ &= ${f(M.RK_H4, 1)}\ \text{kJ/kg} \\ q_\text{in} &= h_3 - h_2 = ${f(M.RK_QIN, 1)}\ \text{kJ/kg} \\ w_T &= h_3 - h_4 = ${f(M.RK_WT, 1)}\ \text{kJ/kg} \\ \eta &= \frac{w_T - w_P}{q_\text{in}} = \frac{${f(M.RK_W, 1)}}{${f(M.RK_QIN, 1)}} = ${f(100 * M.RK_ETA, 1)}\%\end{aligned}`)}</div>
      <p>Với ${M.RK.m} kg/s, đó là ${f(M.RK_POWER, 1)} MW. Một động cơ Carnot giữa cùng nhiệt độ trên và dưới sẽ đạt ${f(100 * RK_CARNOT, 1)}%: phần lớn nhiệt đi vào khi nước còn thấp hơn ${M.RK.T3} °C rất nhiều.</p>
      <p>Các nhà máy thật nâng hiệu suất bằng cách <b>hạ áp suất bình ngưng</b>, <b>tăng áp suất lò hơi và nhiệt độ quá nhiệt</b>, <b>quá nhiệt trung gian</b> hơi nước giữa chừng trong tuabin, và <b>hồi nhiệt</b>: gia nhiệt sơ bộ cho nước cấp bằng hơi trích từ tuabin. Độ khô ở cửa ra cũng quan trọng: dưới khoảng 90%, các giọt nước bào mòn những cánh tuabin cuối cùng.</p>`,
    cam: { target: [ST.rankine - 3.6, -0.2, 0], az: 0, el: 5, dist: 47 }, lit: 'rcycle', look: {}, scene: 'rankine',
    fig: "Chu trình Rankine",
  },
  {
    kicker: '7.5', title: "Làm lạnh nén hơi", sub: "chu trình trong mọi tủ lạnh",
    body: `
      <p class="lede">Đảo ngược một chu trình công suất hơi và thay tuabin bằng một van rẻ tiền, ta có <b>chu trình làm lạnh nén hơi lí tưởng</b>, chu trình có trong hầu hết mọi tủ lạnh, máy điều hòa và bơm nhiệt:</p>
      <ol><li><b>1→2</b> hơi bão hòa được nén đẳng entropy và ra ở trạng thái quá nhiệt;</li><li><b>2→3</b> nó ngưng tụ ở áp suất không đổi, thải nhiệt ra phòng;</li><li><b>3→4</b> chất lỏng được <b>tiết lưu</b> qua van giãn nở, <i>h</i><sub>4</sub> = <i>h</i><sub>3</sub>, giảm xuống hỗn hợp lỏng–hơi lạnh;</li><li><b>4→1</b> nó bay hơi ở áp suất không đổi, lấy nhiệt từ không gian lạnh.</li></ol>
      <p><b>Ví dụ.</b> R-134a giữa ${M.VC.PL / 1000} và ${M.VC.PH / 1000} MPa với ${M.VC.m} kg/s. Từ các bảng R-134a: <i>h</i><sub>1</sub> = <i>h</i><sub>g</sub> ở ${M.VC.PL / 1000} MPa = ${M.VC_H1} kJ/kg; ở ${M.VC.PH / 1000} MPa với <i>s</i><sub>2</sub> = <i>s</i><sub>1</sub>, <i>h</i><sub>2</sub> = ${M.VC_H2} kJ/kg; <i>h</i><sub>3</sub> = <i>h</i><sub>f</sub> ở ${M.VC.PH / 1000} MPa = ${M.VC_H3} kJ/kg = <i>h</i><sub>4</sub>.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\dot Q_L &= \dot m (h_1 - h_4) \\ &= ${M.VC.m}(${f(M.VC_H1 - M.VC_H4, 2)}) = ${f(M.VC_QL, 2)}\ \text{kW} \\ \dot W_\text{in} &= \dot m (h_2 - h_1) \\ &= ${M.VC.m}(${f(M.VC_H2 - M.VC_H1, 2)}) = ${f(M.VC_W, 2)}\ \text{kW} \\ \dot Q_H &= \dot m (h_2 - h_3) = ${f(M.VC_QH, 2)}\ \text{kW} \\ \text{COP}_R &= \frac{${f(M.VC_QL, 2)}}{${f(M.VC_W, 2)}} = ${f(M.VC_COP, 2)}\end{aligned}`)}</div>
      <p>Một tủ lạnh thuận nghịch giữa chính các nhiệt độ của môi chất lạnh, ${f(M.VC_T1, 1)} °C và ${f(M.VC_T3, 1)} °C, sẽ đạt ${f(VC_CARNOT, 2)}. Van tiết lưu và hơi quá nhiệt rời máy nén là những chỗ chu trình lí tưởng thua Carnot; van tiết lưu vẫn được giữ vì một tuabin để thu lại chút công ấy sẽ tốn kém hơn nhiều so với lượng nó tiết kiệm.</p>
      <p>Các entanpi ở đây dùng chuẩn IIR (<i>h</i> = 200 kJ/kg cho lỏng bão hòa ở 0 °C). Các bảng theo chuẩn khác dịch mọi <i>h</i> đi cùng một hằng số, nên mọi hiệu số ở trên không đổi.</p>`,
    cam: { target: [ST.vcr - 3.1, -0.2, 0], az: 0, el: 6, dist: 40 }, lit: 'vbars', look: {}, scene: 'vcr',
    fig: "Chu trình của một tủ lạnh",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const pvPlates = (key, S, legs, run, extra) => ({
  [`${key}Gas`]: { text: "Một kilôgam không khí thay cho hỗn hợp nhiên liệu–không khí và khí thải: mô hình không khí tiêu chuẩn.", facts: s => { const st = M.cycleAt(legs, s.c, run); return [['T', `${st.T.toFixed(0)} K`], ['P', `${st.P.toFixed(0)} kPa`], ['v', `${f(st.v, 3)} m³/kg`]]; } },
  [`${key}Piston`]: { text: "Pit-tông chuyển động giữa điểm chết dưới (thể tích lớn nhất) và điểm chết trên (nhỏ nhất).", facts: () => [["v₁ / v₂", f(S[0].v / S[1].v, 0)]] },
  [`${key}Heat`]: { text: "Nhiệt vào, thay cho sự cháy; nhiệt ra, thay cho khí thải.", facts: s => [['now', ['compressing', "nhiệt cấp vào", 'expanding', "nhiệt thải ra"][M.cycleAt(legs, s.c, run).i]]] },
  [`${key}Work`]: { text: "Diện tích bao bởi vòng kín trên giản đồ P–v là công thực của một chu trình.", facts: () => extra.work },
  [`${key}Now`]: { text: "Trạng thái hiện tại, đi theo chiều kim đồng hồ.", facts: s => { const st = M.cycleAt(legs, s.c, run); return [['T', `${st.T.toFixed(0)} K`], ['P', `${st.P.toFixed(0)} kPa`]]; } },
  [`${key}Loop`]: { text: extra.loop, facts: () => S.map((st, i) => [`state ${i + 1}`, `${st.T.toFixed(0)} K, ${st.P.toFixed(0)} kPa`]) },
});

export const PLATES = {
  ...pvPlates('ot', O, M.OT_LEGS, M.OT.run, { loop: "Chu trình Otto: nén, nhiệt vào ở thể tích không đổi, giãn nở, nhiệt ra ở thể tích không đổi.", work: [['w_net', `${f(M.OT_W, 1)} kJ/kg`], ['η', `${f(100 * M.OT_ETA, 1)}%`]] }),
  ...pvPlates('di', D, M.DI_LEGS, M.DI.run, { loop: "Chu trình Diesel: giống chu trình Otto, nhưng nhiệt đi vào ở áp suất không đổi.", work: [['w_net', `${f(M.DI_W, 1)} kJ/kg`], ['η', `${f(100 * M.DI_ETA, 1)}%`]] }),
  compressor: { text: "Một máy nén hướng trục tăng áp suất lên gấp mười lần. Lí tưởng là đẳng entropy.", facts: () => [['T₂', `${f(M.BR_T2, 1)} K`], ['w_C', `${f(M.BR_WC, 1)} kJ/kg`]] },
  combustor: { text: "Nhiên liệu cháy trong không khí đã nén ở áp suất gần như không đổi.", facts: () => [['q_in', `${f(M.BR_QIN, 1)} kJ/kg`], ['T₃', `${M.BR.T3} K`]] },
  turbine: { text: "Khí nóng giãn nở qua tuabin về áp suất khí quyển.", facts: () => [['T₄', `${f(M.BR_T4, 1)} K`], ['w_T', `${f(M.BR_WT, 1)} kJ/kg`]] },
  shaft: { text: "Một trục: tuabin dẫn động máy nén, và phần còn lại dẫn động máy phát.", facts: () => [["tỉ số công ngược", `${f(100 * M.BR_BWR, 1)}%`], ["công suất thực", `${f(M.BR_POWER, 2)} MW`]] },
  airflow: { text: "Không khí được hút vào, nén, đốt nóng và thải ra. Chu trình lí tưởng khép vòng bằng sự thải nhiệt ở áp suất không đổi.", facts: () => [['ṁ', `${M.BR.m} kg/s`]] },
  bwork: { text: "Công tuabin, công máy nén (lấy lại từ tuabin) và công thực còn dư.", facts: () => [['w_T', `${f(M.BR_WT, 1)}`], ['w_C', `${f(M.BR_WC, 1)}`], ['w_net', `${f(M.BR_W, 1)} kJ/kg`]] },
  plant: { text: "Một nhà máy điện hơi nước như một vòng kín: cùng một lượng nước đi vòng quanh mãi.", facts: () => [['ṁ', `${M.RK.m} kg/s`], ["công suất thực", `${f(M.RK_POWER, 1)} MW`]] },
  boiler: { text: "Lò hơi đun nóng chất lỏng nén, làm sôi nó và quá nhiệt hơi, tất cả ở 3 MPa.", facts: () => [['q_in', `${f(M.RK_QIN, 1)} kJ/kg`], ["sôi ở", `${M.RK_TB} °C`]] },
  rturbine: { text: "Tuabin cho hơi giãn nở đến áp suất bình ngưng, lí tưởng là ở entropy không đổi.", facts: () => [['w_T', `${f(M.RK_WT, 1)} kJ/kg`], ["độ khô ở cửa ra", f(M.RK_X4, 4)]] },
  condenser: { text: "Bình ngưng biến khí thải ẩm trở lại thành lỏng, thải nhiệt cho nước làm mát.", facts: () => [['q_out', `${f(M.RK_QOUT, 1)} kJ/kg`], ['T', `${f(M.RK_T1, 2)} °C`]] },
  pump: { text: "Bơm nâng chất lỏng lên áp suất lò hơi. Thể tích nhỏ của chất lỏng khiến việc này rẻ.", facts: () => [['w_P', `${f(M.RK_WP, 2)} kJ/kg`]] },
  rflows: { text: "Nhiệt vào ở lò hơi, công ra ở tuabin, nhiệt ra ở bình ngưng, một chút công vào ở bơm.", facts: () => [['η', `${f(100 * M.RK_ETA, 1)}%`]] },
  rdome: { text: "Giản đồ T–s của nước, với nhiệt độ tính bằng kelvin.", facts: () => [["điểm tới hạn", "647.1 K"]] },
  rcycle: { text: "Chu trình Rankine lí tưởng trên giản đồ T–s. Đoạn bơm quá ngắn để thấy; đun nóng đi theo đường lỏng, sôi chạy ngang qua vòm, quá nhiệt leo lên đường đẳng áp 3 MPa, và tuabin đi thẳng xuống.", facts: () => [['η', `${f(100 * M.RK_ETA, 1)}%`], ["Carnot, cùng khoảng T", `${f(100 * RK_CARNOT, 1)}%`]] },
  rnow: { text: "Nước lúc này, đi một vòng quanh chu trình.", facts: () => [['loop', "bơm → lò hơi → tuabin → bình ngưng"]] },
  vloop: { text: "R-134a tuần hoàn qua bốn bộ phận.", facts: () => [['ṁ', `${M.VC.m} kg/s`]] },
  vcomp: { text: "Máy nén nhận hơi bão hòa và cho ra hơi quá nhiệt ở áp suất bình ngưng.", facts: () => [["h₁ → h₂", `${M.VC_H1} → ${M.VC_H2} kJ/kg`], ['Ẇ', `${f(M.VC_W, 2)} kW`]] },
  vcond: { text: "Các ống xoắn của bình ngưng, thường ở sau tủ lạnh, thải nhiệt vào nhà bếp.", facts: () => [['Q̇_H', `${f(M.VC_QH, 2)} kW`]] },
  valve: { text: "Van giãn nở hoặc ống mao dẫn: một chỗ tiết lưu, nên entanpi không đổi trong khi áp suất và nhiệt độ giảm.", facts: () => [['h', `${M.VC_H3} kJ/kg`], ["độ khô sau van", f(M.VC_X4, 3)]] },
  vevap: { text: "Dàn bay hơi, bên trong không gian lạnh: môi chất lạnh sôi, hấp thụ nhiệt.", facts: () => [['Q̇_L', `${f(M.VC_QL, 2)} kW`], ['T', `${f(M.VC_T1, 2)} °C`]] },
  vbars: { text: "Nhiệt lấy đi cộng công suất máy nén bằng nhiệt thải ra.", facts: () => [['COP_R', f(M.VC_COP, 2)], ["Giới hạn Carnot", f(VC_CARNOT, 2)]] },
};
