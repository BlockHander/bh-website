// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const k = x => Math.round(x).toLocaleString('en-US');
const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const pct = x => `${Math.round(100 * x)}%`;

export const PAGES = [
  {
    kicker: "Chương 2", title: "Vụ Nổ Lớn", sub: "bằng chứng cho thấy vũ trụ khởi đầu nóng, đặc và đang giãn nở",
    body: `
      <p class="lede">Khoảng ${M.AGE} tỉ năm trước, vũ trụ cực kỳ nóng và đặc, và nó đã giãn nở và nguội đi kể từ đó. Đó là <b>thuyết Vụ Nổ Lớn</b>, và nó dựa trên ba nhóm bằng chứng chính.</p>
      <p>Thứ nhất, ánh sáng từ các thiên hà xa bị kéo giãn về phía đỏ, và thiên hà càng xa thì càng bị kéo giãn nhiều: các thiên hà đang rời xa nhau, và không gian đang giãn nở. Thứ hai, cả bầu trời phát sáng mờ nhạt bằng vi sóng, phần còn lại đã nguội của nhiệt từ vũ trụ sơ khai. Thứ ba, các ngôi sao và khí cổ xưa nhất hầu như toàn là hydro và heli, đúng theo tỉ lệ mà vũ trụ sơ khai nóng đáng lẽ tạo ra.</p>
      <p>Hình vẽ cho thấy điều thứ nhất: một tấm các thiên hà giãn ra xa nhau. Chọn bất kỳ thiên hà nào làm nhà (màu đỏ), và mọi thiên hà khác đều rời xa nó, càng xa thì càng nhanh.</p>`,
    cam: { target: [ST.expand, 0, 0], az: 0, el: 52, dist: 30 }, lit: 'home', look: {}, scene: 'expand',
    fig: "Một vũ trụ đang giãn nở",
  },
  {
    kicker: '2.1', title: "Ánh sáng từ các thiên hà xa", sub: "quang phổ, và các vạch của chúng bị dịch chuyển bao nhiêu",
    body: `
      <p class="lede">Tán ánh sáng sao thành quang phổ và nó bị cắt ngang bởi các vạch tối, nơi các nguyên tử hấp thụ những bước sóng nhất định. Mỗi nguyên tố có mẫu vạch riêng, như mã vạch, nên các vạch cho biết một ngôi sao hay thiên hà được tạo nên từ gì.</p>
      <p><b>Hình vẽ.</b> Dải trên cùng là hydro trong phòng thí nghiệm, các vạch của nó ở bước sóng nghỉ: Hα tại ${M.LINES[0][1]} nm, Hβ tại ${M.LINES[1][1]} nm, v.v. Dải dưới cùng là một thiên hà. Mẫu vạch của nó giống hệt, nên đó cũng là hydro, nhưng mọi vạch đều nằm ở bước sóng dài hơn. Ánh sáng đã bị kéo giãn về phía đầu đỏ: đó là <b>dịch chuyển đỏ</b>.</p>
      <p>Độ dịch chuyển được đo bằng</p>
      <div class="eq">${tex(String.raw`z = \frac{\lambda_{\text{seen}} - \lambda_{\text{rest}}}{\lambda_{\text{rest}}}`)}</div>
      <p>và mọi vạch của một thiên hà đều có cùng giá trị <i>z</i>. Với những thiên hà không quá xa, tốc độ mà thiên hà chuyển động rời xa chúng ta xấp xỉ ${tex.inline(String.raw`v \approx cz`)}.</p>
      <p><b>Ví dụ</b> (một thiên hà giả định). Hα, tại ${M.EX.rest} nm trong phòng thí nghiệm, được thấy tại ${M.EX.seen} nm:</p>
      <div class="eq">${tex(String.raw`z = \frac{${M.EX.seen} - ${M.EX.rest}}{${M.EX.rest}} = ${M.EX_Z.toFixed(4)}`)}</div>
      <div class="eq">${tex(String.raw`v \approx ${M.EX_Z.toFixed(4)} \times ${k(M.C_KMS)}\ \text{km/s} \approx ${k(M.EX_V)}\ \text{km/s}`)}</div>
      <p>Một vài thiên hà gần, như Tiên Nữ (Andromeda), bị dịch chuyển xanh: chúng đang chuyển động lại gần chúng ta. Nhưng hầu hết mọi thiên hà ngoài Nhóm Địa phương của chúng ta đều bị dịch chuyển đỏ.</p>`,
    cam: { target: [ST.spectra - 1.6, 0, 0], az: 0, el: 4, dist: 34 }, lit: 'shift', look: {}, scene: 'spectra',
    fig: "Một quang phổ bị dịch chuyển về phía đỏ",
  },
  {
    kicker: '2.2', title: "Định luật Hubble", sub: "thiên hà càng xa thì lùi xa càng nhanh",
    body: `
      <p class="lede">Năm 1929, Edwin Hubble, dựa trên các độ dịch chuyển đỏ do Vesto Slipher đo và các khoảng cách từ phương pháp của Henrietta Leavitt dùng sao biến quang, đã vẽ đồ thị tốc độ của các thiên hà theo khoảng cách của chúng. Chúng nằm dọc theo một đường thẳng đi qua gốc tọa độ.</p>
      <div class="eq">${tex(String.raw`v = H_0\, d`)}</div>
      <p>Hệ số góc <i>H</i><sub>0</sub> là <b>hằng số Hubble</b>. Khoảng cách tới các thiên hà được đo bằng megaparsec (1 Mpc ≈ ${(M.MPC_LY / 1e6).toFixed(2)} triệu năm ánh sáng), và các phép đo ngày nay cho <i>H</i><sub>0</sub> trong khoảng từ ${M.H0_LO} đến ${M.H0_HI} km/s trên mỗi Mpc; chương này dùng ${M.H0}. (Giá trị của chính Hubble gần ${M.H_1929}: khoảng cách của ông quá nhỏ.)</p>
      <p><b>Ví dụ.</b> Thiên hà ở trang 2.1, lùi xa khoảng ${k(M.EX_V)} km/s, ở cách khoảng ${k(M.EX_V)} ÷ ${M.H0} ≈ ${k(M.EX_D)} Mpc, tức khoảng ${k(M.EX_D * M.MPC_LY / 1e6)} triệu năm ánh sáng.</p>
      <p><b>Chạy ngược lại.</b> Nếu mọi thiên hà luôn chuyển động với tốc độ của mình, thì thời gian kể từ khi chúng ở cùng một chỗ là khoảng cách chia cho tốc độ, <i>d</i>/<i>v</i> = 1/<i>H</i><sub>0</sub>, như nhau cho tất cả:</p>
      <div class="eq">${tex(String.raw`\frac{1}{H_0} = \frac{${(M.MPC_KM / 1e19).toFixed(3)} \times 10^{19}\ \text{km}}{${M.H0}\ \text{km/s}} \approx ${F(M.AGE_H)}\ \text{Gyr}`)}</div>
      <p>Sự giãn nở không đều (lực hấp dẫn đã làm nó chậm lại, và năng lượng tối đã làm nó nhanh lên trong vài tỉ năm gần đây), nhưng phép tính cẩn thận cho kết quả gần: khoảng ${M.AGE} tỉ năm.</p>`,
    cam: { target: [ST.hubble, 0, 0], az: 0, el: 4, dist: 33 }, lit: 'fit', look: {}, scene: 'hubble',
    fig: "Định luật Hubble",
  },
  {
    kicker: '2.3', title: "Một vũ trụ đang giãn nở", sub: "không có tâm, không có biên: chính không gian giãn ra",
    body: `
      <p class="lede">Định luật Hubble không có nghĩa là chúng ta ở trung tâm. Đó chính xác là điều bạn sẽ thấy từ <i>bất kỳ</i> thiên hà nào nếu chính không gian đang giãn nở đều.</p>
      <p><b>Hình vẽ.</b> Một lưới các thiên hà trên một tấm giãn ra cho đến khi mọi khoảng cách tăng gấp đôi. Một thiên hà từng cách nhà một bước thì cuối cùng cách hai bước: nó đã dời một bước. Một thiên hà cách hai bước thì cuối cùng cách bốn bước: nó đã dời hai bước trong cùng khoảng thời gian, nên nó đi nhanh gấp đôi. Tốc độ tỉ lệ với khoảng cách, đó chính là định luật Hubble. Chọn bất kỳ thiên hà nào khác làm nhà và các mũi tên trông vẫn như vậy.</p>
      <p>Hãy nghĩ đến những hạt nho khô trong bột bánh mì đang nở, hay các chấm trên quả bóng bay đang được thổi: không hạt nho nào là tâm, và mỗi hạt thấy tất cả các hạt khác rời xa nó.</p>
      <p>Dịch chuyển đỏ đến từ sự giãn này. Ánh sáng truyền qua không gian đang giãn nở cũng bị kéo giãn theo, nên nó đi càng lâu thì bước sóng càng tăng. Bản thân các thiên hà, cùng các ngôi sao và hành tinh trong đó, được giữ lại với nhau bởi lực hấp dẫn và không giãn ra.</p>
      <p><b>Vụ Nổ Lớn</b> không phải là một vụ nổ tại một điểm trong không gian. Đó là trạng thái nóng và đặc của toàn bộ không gian, ở mọi nơi cùng một lúc, cách đây khoảng ${M.AGE} tỉ năm.</p>`,
    cam: { target: [ST.expand, 0, 0], az: 0, el: 52, dist: 30 }, lit: 'gals', look: {}, scene: 'expand',
    fig: "Mọi thiên hà đang rời xa mọi thiên hà khác",
  },
  {
    kicker: '2.4', title: "Bức xạ nền vi sóng vũ trụ", sub: "ánh sáng còn lại của vũ trụ sơ khai nóng",
    body: `
      <p class="lede">Năm 1965, Arno Penzias và Robert Wilson phát hiện một tiếng rì rầm vi sóng mờ nhạt đến đều từ mọi hướng trên bầu trời. Đó là nhiệt còn sót lại của Vụ Nổ Lớn, đã được dự đoán từ nhiều năm trước: <b>bức xạ nền vi sóng vũ trụ</b> (CMB).</p>
      <p><b>Nó đến từ đâu.</b> Trong khoảng ${k(M.REC_YR)} năm đầu tiên, vũ trụ là một màn sương phát sáng gồm các hạt mang điện làm tán xạ ánh sáng. Khi nguội xuống khoảng ${k(M.T_REC)} K, các electron và hạt nhân kết hợp thành nguyên tử, màn sương tan đi và ánh sáng được tự do. Từ đó vũ trụ đã giãn ra khoảng ${k(Math.round(M.STRETCH / 100) * 100)} lần, và ánh sáng ấy bị kéo giãn theo:</p>
      <div class="eq">${tex(String.raw`T_{\text{today}} = \frac{${k(M.T_REC)}\ \text{K}}{${k(Math.round(M.STRETCH / 100) * 100)}} \approx ${M.T_CMB}\ \text{K}`)}</div>
      <p><b>Hình vẽ</b> cho thấy quang phổ của một vật phát sáng ở mỗi nhiệt độ (một <b>vật đen</b>). Khi vũ trụ nguội đi, đường cong trượt sang bước sóng dài hơn, theo định luật Wien ${tex.inline(String.raw`\lambda_{\text{peak}} = b/T`)}, từ hồng ngoại gần ở ${k(M.T_REC)} K đến vi sóng ngày nay, với đỉnh gần ${M.peakMM(M.T_CMB).toFixed(2)} mm. Năm 1990, vệ tinh COBE đã đo quang phổ của CMB và thấy nó khớp gần như hoàn hảo với một vật đen ở ${M.T_CMB} K.</p>
      <p>CMB giống nhau ở mọi hướng đến khoảng 1 phần trong ${k(M.RIPPLE)}. Những gợn sóng nhỏ xíu đó là hạt giống của các thiên hà và cụm thiên hà mà lực hấp dẫn xây dựng nên sau này.</p>`,
    cam: { target: [ST.cmb, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'today', look: {}, scene: 'cmb',
    fig: "Bức xạ nền nguội đi",
  },
  {
    kicker: '2.5', title: "Các nguyên tố đầu tiên", sub: "ba phần tư là hydro, một phần tư là heli",
    body: `
      <p class="lede">Trong vài phút đầu tiên, vũ trụ đủ nóng để proton và nơtron kết hợp, nhưng nguội nhanh đến mức phản ứng nhiệt hạch dừng lại sau khoảng ${M.BBN.end} phút. Hầu như không có gì nặng hơn heli kịp hình thành.</p>
      <p>Đến khoảng ${M.BBN.minutes} phút, khi các hạt nhân có thể tồn tại, cứ bảy proton thì có khoảng một nơtron. Gần như mọi nơtron khi đó đều bị khóa vào heli-4 (2 proton và 2 nơtron). <b>Hình vẽ</b> lấy ${M.NP.n} nơtron và ${M.NP.p} proton: ${M.NP.n} nơtron kết hợp với ${M.NP.n} proton thành một hạt nhân heli, và ${M.NP.p - M.NP.n} proton còn lại là hydro. Theo khối lượng,</p>
      <div class="eq">${tex(String.raw`\text{helium} = \frac{4}{${M.NP.n + M.NP.p}} = ${pct(M.HE_MASS).replace('%', '\\%')}, \qquad \text{hydrogen} = ${pct(1 - M.HE_MASS).replace('%', '\\%')}`)}</div>
      <p>Nếu đếm theo số nguyên tử thay vì khối lượng, thì cứ khoảng 1 heli có ${Math.round(1 / M.HE_NUM)} hydro, vì một hạt nhân heli nặng gấp bốn lần.</p>
      <p><b>Bằng chứng.</b> Các đám mây khí và những ngôi sao cổ xưa nhất, hình thành trước khi nhiều ngôi sao kịp thêm các nguyên tố của riêng chúng, có khoảng ${pct(1 - M.OBS_HE)} hydro và ${pct(M.OBS_HE)} heli theo khối lượng, cùng một lượng vết liti, đúng như thuyết Vụ Nổ Lớn dự đoán. Mọi thứ nặng hơn được tạo ra sau đó, trong các ngôi sao (chương 1).</p>
      <p>Cùng nhau, độ dịch chuyển đỏ của các thiên hà, bức xạ nền vi sóng vũ trụ và lượng các nguyên tố nhẹ nhất đều chỉ về cùng một lịch sử: một vũ trụ khởi đầu nóng và đặc cách đây khoảng ${M.AGE} tỉ năm và đã giãn nở, nguội đi kể từ đó.</p>`,
    cam: { target: [ST.abund + 0.2, 0, 0], az: 0, el: 6, dist: 36 }, lit: 'helium', look: {}, scene: 'abund',
    fig: "Những phút đầu tiên",
  },
];

export const PLATES = {
  // 2.1
  lab: { text: "Các vạch nhìn thấy của hydro đo trong phòng thí nghiệm, nơi khí không chuyển động: các bước sóng nghỉ của nó.", facts: () => M.LINES.map(([n, l]) => [n, `${l} nm`]) },
  galaxy: { text: "Cũng các vạch đó trong ánh sáng của một thiên hà xa, tất cả đều dịch về phía bước sóng dài hơn, đỏ hơn.", facts: s => [["Hα được thấy tại", `${F(M.shifted(M.LINES[0][1], M.zAt(s.c)))} nm`]] },
  shift: { text: "Độ dịch chuyển đỏ z: độ thay đổi bước sóng của mỗi vạch chia cho bước sóng nghỉ của nó. Mọi vạch của một thiên hà cho cùng một z.", facts: s => { const z = M.zAt(s.c); return [['z', z.toFixed(3)], ["tốc độ lùi xa ≈ cz", `${k(z * M.C_KMS)} km/s`]]; } },
  far: { text: "Một thiên hà đang rời xa chúng ta: ánh sáng của nó đến chúng ta bị kéo giãn sang bước sóng dài hơn.", facts: () => [] },
  // 2.2
  data: { text: "Mỗi điểm là một thiên hà: khoảng cách của nó (từ độ sáng của các ngôi sao hoặc siêu tân tinh có công suất đã biết) và tốc độ của nó (từ độ dịch chuyển đỏ). Dữ liệu giả định.", facts: () => [['galaxies', `${M.SURVEY.length}`]] },
  fit: { text: "Đường thẳng phù hợp nhất đi qua gốc tọa độ. Hệ số góc của nó là hằng số Hubble.", facts: () => [['H₀', `${M.H0} km/s trên mỗi Mpc`], ['1/H₀', `${F(M.AGE_H)} tỉ năm`]] },
  probe: { text: "Một thiên hà trên đường thẳng: tốc độ của nó bằng H₀ nhân với khoảng cách.", facts: s => { const d = M.hubD(s.c); return [['distance', `${k(d)} Mpc`], ['speed', `${k(M.H0 * d)} km/s`]]; } },
  // 2.3
  space: { text: "Một lát cắt hai chiều của không gian, giãn ra đều ở mọi nơi.", facts: s => [["khoảng cách ×", F(M.scale(s.c), 2)]] },
  gals: { text: "Các thiên hà bị đưa ra xa nhau khi không gian giãn ra. Mỗi mũi tên tỉ lệ với khoảng cách của thiên hà tới nhà.", facts: () => [] },
  home: { text: "Nhà: một thiên hà bất kỳ. Từ mỗi thiên hà, tất cả các thiên hà khác đều lùi xa, càng xa càng nhanh.", facts: () => [] },
  // 2.4
  spectrum: { text: "Quang phổ của một vật đen ở nhiệt độ mà vũ trụ có khi đó. Nóng hơn nghĩa là đỉnh ở bước sóng ngắn hơn.", facts: s => { const T = M.tempAt(s.c); return [['temperature', `${T >= 10 ? k(T) : T.toFixed(2)} K`], ['peak', `${M.peakMM(T) < 0.01 ? `${F(M.peakMM(T) * 1000, 2)} μm` : `${F(M.peakMM(T), 2)} mm`}`]]; } },
  today: { text: "Bức xạ nền vi sóng vũ trụ đo được ngày nay: một vật đen gần như hoàn hảo.", facts: () => [['temperature', `${M.T_CMB} K`], ['peak', `${M.peakMM(M.T_CMB).toFixed(2)} mm`]] },
  // 2.5
  particles: { text: "Proton và nơtron tự do trong những phút đầu tiên. Một nơtron tự do phân rã sau khoảng 15 phút, nên những nơtron còn lại nhanh chóng bị khóa vào heli.", facts: () => [["nơtron : proton", `${M.NP.n} : ${M.NP.p}`]] },
  helium: { text: "Một hạt nhân heli-4: hai proton và hai nơtron, liên kết đủ chặt để tồn tại.", facts: () => [["tỉ lệ theo khối lượng", pct(M.HE_MASS)]] },
  share: { text: "Hỗn hợp thu được theo khối lượng, khớp với những gì quan sát được trong khí và các ngôi sao cổ xưa nhất.", facts: () => [['hydrogen', pct(1 - M.HE_MASS)], ['helium', pct(M.HE_MASS)]] },
};
