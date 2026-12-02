// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);

export const PAGES = [
  {
    kicker: "Chương 7", title: "Hạt và vũ trụ", sub: "những thứ nhỏ nhất, và lớn nhất",
    body: `
      <p class="lede">Đến những năm 1930, vật chất trông thật đơn giản: proton, neutron, electron, photon. Rồi tia vũ trụ và các máy gia tốc phát hiện hàng trăm hạt mới. Trật tự đằng sau chúng, được hoàn thiện giữa năm 1960 và 1975, là <b>Mô hình Chuẩn</b>: mười hai hạt vật chất, bốn loại hạt truyền lực và boson Higgs.</p>
      <p>Hình này bày nó ra như một bảng. Các quark (trên cùng) liên kết thành proton và neutron; các lepton (bên dưới) gồm electron và các neutrino; các hạt truyền lực (bên phải) làm việc đẩy và kéo. Mỗi cột là một <b>thế hệ</b>, những bản sao nặng hơn của cột đầu. Mọi thứ quanh bạn đều được tạo nên từ cột đầu tiên.</p>
      <p>Chương kết thúc ở thái cực kia: hấp dẫn, thứ mà Mô hình Chuẩn bỏ ra ngoài và thuyết tương đối rộng của Einstein mô tả, và vũ trụ giãn nở mà nó chi phối.</p>`,
    cam: { target: [ST.model - 1.0, -0.6, 0], az: 0, el: 4, dist: 32 }, lit: 'quarks', look: {}, scene: 'model',
    fig: "Mô hình Chuẩn",
  },
  {
    kicker: '7.1', title: "Mô hình Chuẩn", sub: "quark, lepton và hạt truyền lực",
    body: `
      <p class="lede">Vật chất được tạo nên từ hai họ hạt. <b>Quark</b> có sáu vị, với điện tích +2/3 <i>e</i> (up, charm, top) hoặc −1/3 <i>e</i> (down, strange, bottom). Chúng không bao giờ được thấy đơn độc: chúng được giữ với nhau theo bộ ba (proton, neutron) hoặc dưới dạng quark và phản quark (pion). <b>Lepton</b> là electron, muon và tau nặng hơn, và ba neutrino gần như không có khối lượng. Mỗi hạt đều có một phản hạt.</p>
      <p>Các lực tác dụng bằng cách trao đổi <b>boson</b>: photon cho điện từ, gluon cho lực mạnh liên kết các quark, và W và Z cho lực yếu đằng sau phân rã beta. <b>Boson Higgs</b>, được tìm thấy tại CERN năm 2012, là dấu hiệu của trường truyền khối lượng cho W, Z, các quark và các lepton mang điện.</p>
      <p><b>Ví dụ.</b> Một proton là uud: điện tích 2/3 + 2/3 − 1/3 = +1. Một neutron là udd: 2/3 − 1/3 − 1/3 = 0. Khối lượng của ba quark cộng lại chỉ khoảng ${f(M.P_QUARKS, 0)} MeV, ${f(M.P_FRAC * 100, 0)}% của 938 MeV của proton. Phần còn lại là năng lượng của trường gluon và chuyển động của các quark: phần lớn khối lượng của bạn là <i>E</i>/<i>c</i><sup>2</sup> của năng lượng bị giam trong các proton và neutron.</p>`,
    cam: { target: [ST.model - 1.0, -0.6, 0], az: 0, el: 4, dist: 32 }, lit: 'proton', look: {}, scene: 'model',
    fig: "Một proton là uud",
  },
  {
    kicker: '7.2', title: "Các định luật bảo toàn", sub: "những gì mọi phản ứng phải cân bằng",
    body: `
      <p class="lede">Những phản ứng nào xảy ra phần lớn được quyết định bởi những gì chúng phải bảo toàn. Ngoài năng lượng, động lượng và điện tích, những đại lượng sau đây đúng trong mọi phản ứng từng được quan sát:</p>
      <p><b>Số baryon</b>: +1 cho mỗi proton, neutron và hạt ba quark khác, −1 cho mỗi phản baryon. <b>Số lepton</b>: +1 cho mỗi lepton, −1 cho mỗi phản lepton (và trên thực tế được đếm riêng cho các loại electron, muon và tau, trừ khi các neutrino dao động).</p>
      <p><b>Ví dụ.</b> Một neutron tự do sống khoảng ${M.N_LIFE} s, rồi phân rã:</p>
      <div class="eq">${tex(String.raw`n \to p + e^- + \bar\nu_e, \qquad Q = (939.565 - 938.272 - 0.511)\ \text{MeV} = ${M.N_Q.toFixed(3)}\ \text{MeV}`)}</div>
      <p>Điện tích: 0 → +1 − 1 + 0. Số baryon: 1 → 1. Số lepton: 0 → 0 + 1 − 1, đó là lí do neutrino phải là một <i>phản</i>neutrino.</p>
      <p>Một proton có thể giải phóng năng lượng bằng cách trở thành một positron và một pion, bảo toàn điện tích và năng lượng. Điều đó sẽ phá vỡ số baryon, và nó chưa bao giờ được thấy: các bể nước được theo dõi nhiều năm cho thấy proton tồn tại hơn ${f(M.P_LIFE / 1e34, 1)} × 10<sup>34</sup> năm.</p>`,
    cam: { target: [ST.conserve + 0.2, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'ledger', look: {}, scene: 'conserve',
    fig: "Một neutron phân rã, và mọi số đếm đều cân bằng",
  },
  {
    kicker: '7.3', title: "Lực yếu", sub: "một quark đổi vị như thế nào",
    body: `
      <p class="lede">Phân rã beta là lực yếu đang hoạt động. Bên trong một neutron, một quark down biến thành một quark up bằng cách phát ra một boson W<sup>−</sup>, boson này lập tức trở thành một electron và một phản neutrino:</p>
      <div class="eq">${tex(String.raw`d \to u + W^-, \qquad W^- \to e^- + \bar\nu_e`)}</div>
      <p>Neutron (udd) đã trở thành một proton (uud). Chỉ lực yếu mới có thể đổi vị của một quark.</p>
      <p>Vì sao “yếu”? W có khối lượng lớn, ${f(M.MW / 1000, 1)} GeV/<i>c</i><sup>2</sup>, khoảng 86 lần khối lượng proton. Một lực được truyền bởi một hạt có khối lượng <i>m</i> chỉ vươn tới khoảng ħ/<i>mc</i>, vì việc mượn năng lượng <i>mc</i><sup>2</sup> chỉ được phép trong thời gian ngắn. Với W:</p>
      <div class="eq">${tex(String.raw`r \approx \frac{\hbar c}{mc^2} = \frac{197.3\ \text{MeV}\cdot\text{fm}}{${M.MW}\ \text{MeV}} = ${M.RANGE_W.toFixed(4)}\ \text{fm}`)}</div>
      <p>bằng một phần nghìn bề rộng của một proton. Hai hạt phải gần như chạm nhau, khiến các quá trình yếu hiếm và chậm: vì thế neutron sống 15 phút. Năm 1935, Yukawa dùng cùng lập luận để dự đoán pion từ tầm của lực hạt nhân khoảng 1.4 fm: ħ<i>c</i>/1.4 fm ≈ 140 MeV, khối lượng của pion.</p>`,
    cam: { target: [ST.weak - 0.4, 0.2, 0], az: 0, el: 4, dist: 31 }, lit: 'wboson', look: {}, scene: 'weak',
    fig: "Một quark down trở thành một quark up",
  },
  {
    kicker: '7.4', title: "Hấp dẫn và thời gian", sub: "thuyết tương đối rộng, được đo đạc",
    body: `
      <p class="lede"><b>Nguyên lí tương đương</b> của Einstein: trong một căn phòng kín nhỏ, bạn không thể phân biệt mình đang đứng yên trong trường hấp dẫn hay đang tăng tốc trong không gian trống. Vì vậy bất cứ điều gì một tên lửa đang tăng tốc làm với ánh sáng, hấp dẫn cũng phải làm. Ánh sáng phải bị bẻ cong gần một khối lượng (1.75 giây cung ở rìa Mặt Trời, được thấy trong nhật thực năm 1919), và đồng hồ ở thấp hơn trong trường hấp dẫn phải chạy chậm hơn.</p>
      <p>Gần bề mặt Trái Đất, một đồng hồ ở cao hơn một độ cao <i>h</i> chạy nhanh hơn một lượng</p>
      <div class="eq">${tex(String.raw`\frac{\Delta f}{f} = \frac{gh}{c^2}`)}</div>
      <p><b>Ví dụ.</b> Năm 1959, Pound và Rebka gửi các tia gamma lên tháp Harvard cao ${M.PR.h} m: <i>gh</i>/<i>c</i><sup>2</sup> = (9.81)(${M.PR.h})/(${(M.C / 1e8).toFixed(3)} × 10<sup>8</sup>)<sup>2</sup> = ${f(M.PR_SHIFT * 1e15, 2)} × 10<sup>−15</sup>. Họ đã đo được nó, với sai số trong vòng 10%.</p>
      <p>GPS cần cả hai thuyết tương đối mỗi ngày. Đồng hồ của các vệ tinh, ở độ cao 20,200 km, chạy nhanh ${f(M.GPS_GR, 1)} μs mỗi ngày vì hấp dẫn ở đó yếu hơn, và chậm ${f(-M.GPS_SR, 1)} μs vì chúng chuyển động với ${f(M.GPS_V / 1000, 2)} km/s (chương 1). Tổng cộng: +${f(M.GPS_NET, 1)} μs mỗi ngày. Nếu không hiệu chỉnh, vị trí sẽ lệch thêm khoảng ${f(M.GPS_KM, 0)} km mỗi ngày; các đồng hồ được chế tạo để chạy chậm nhằm bù lại.</p>`,
    cam: { target: [ST.gravity - 0.4, -0.2, 0], az: 0, el: 4, dist: 32 }, lit: 'clocks', look: {}, scene: 'gravity',
    fig: "Đồng hồ ở cao hơn chạy nhanh hơn",
  },
  {
    kicker: '7.5', title: "Vũ trụ giãn nở", sub: "Định luật Hubble và bức xạ nền vũ trụ",
    body: `
      <p class="lede">Năm 1929, Edwin Hubble phát hiện rằng các thiên hà ở xa đều đang chuyển động ra xa, càng xa càng nhanh:</p>
      <div class="eq">${tex(String.raw`v = H_0\,d, \qquad H_0 \approx ${M.H0}\ \text{km/s per Mpc}`)}</div>
      <p>(1 megaparsec = 3.26 triệu năm ánh sáng.) Chính không gian đang giãn nở: mọi khoảng cách tăng theo cùng một hệ số, nên mọi thiên hà đều thấy các thiên hà khác lùi xa, và không có tâm.</p>
      <p><b>Ví dụ.</b> Một thiên hà cách ${M.EX5.d} Mpc lùi xa với (${M.H0})(${M.EX5.d}) = ${M.EX5_V.toLocaleString('en-US')} km/s, độ dịch chuyển đỏ <i>z</i> ≈ <i>v</i>/<i>c</i> = ${f(M.EX5_Z, 3)}. Chạy ngược sự giãn nở với tốc độ này thì mọi thứ ở cùng nhau cách đây 1/<i>H</i><sub>0</sub> = ${f(M.HUBBLE_T, 1)} tỉ năm, gần với tuổi đo được là 13.8 tỉ năm: <b>Vụ Nổ Lớn</b>.</p>
      <p>Vũ trụ sơ khai nóng để lại một ánh sáng. Khoảng 380,000 năm sau Vụ Nổ Lớn, ở khoảng 3000 K, nó trở nên trong suốt, và ánh sáng đó từ đó đã bị kéo giãn khoảng ${(Math.round((M.CMB_Z + 1) / 100) * 100).toLocaleString("en-US")} lần. Ngày nay nó đến dưới dạng <b>bức xạ nền vi sóng vũ trụ</b>, một vật đen gần hoàn hảo ở ${M.CMB_T} K có đỉnh ở ${f(M.CMB_PEAK, 2)} mm (định luật Wien của chương 4), được phát hiện năm 1965.</p>
      <p>Điều mà sự giãn nở tiết lộ thật khiêm tốn cho con người: vật chất thông thường chỉ chiếm khoảng 5% năng lượng của vũ trụ; vật chất tối khoảng 27%; và khoảng 68% là “năng lượng tối”, thứ đang làm sự giãn nở nhanh dần. Chúng là gì thì vẫn chưa biết.</p>`,
    cam: { target: [ST.cosmos - 0.3, -0.2, 0], az: 0, el: 4, dist: 33 }, lit: 'hubble', look: {}, scene: 'cosmos',
    fig: "Xa gấp đôi, nhanh gấp đôi",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  quarks: { text: "Sáu quark: up và down (thế hệ thứ nhất), charm và strange, top và bottom.", facts: s => { const k = M.smIndex(s.c); return [['now', M.QUARKS[k][1]], ['mass', M.QUARKS[k][2]], ['charge', M.QUARKS[k][3]]]; } },
  leptons: { text: "Sáu lepton: electron, muon, tau và các neutrino của chúng.", facts: s => { const k = M.smIndex(s.c); return [['now', M.LEPTONS[k][1].replace(/<[^>]+>/g, '')], ['mass', M.LEPTONS[k][2]], ['charge', M.LEPTONS[k][3]]]; } },
  bosons: { text: "Các hạt truyền lực và boson Higgs.", facts: () => M.BOSONS.map(b => [b[1], b[2]]) },
  proton: { text: "Một proton: hai quark up và một quark down, trao đổi gluon (màu đỏ). Quark không bao giờ được tìm thấy đơn độc.", facts: () => [['charge', '+1'], ["khối lượng các quark", `≈ ${M.P_QUARKS.toFixed(0)} MeV`], ['proton', "938.3 MeV"]] },
  neutron: { text: "Một neutron tự do. Bên trong một hạt nhân bền nó có thể sống mãi; đứng một mình, nó phân rã.", facts: () => [["thời gian sống trung bình", `${M.N_LIFE} s`]] },
  products: { text: "Proton, electron và phản neutrino mà neutron trở thành.", facts: () => [['Q', `${M.N_Q.toFixed(3)} MeV`]] },
  ledger: { text: "Điện tích, số baryon và số lepton, trước và sau: tất cả đều cân bằng.", facts: () => [] },
  forbidden: { text: "Proton phân rã thành một positron và một pion: được phép theo điện tích và năng lượng, bị cấm bởi số baryon, chưa bao giờ được quan sát thấy.", facts: () => [["thời gian sống của proton", `> ${(M.P_LIFE / 1e34).toFixed(1)} × 10³⁴ năm`]] },
  hadron: { text: "Ba quark của neutron. Một quark down (sáng lên khi nó đổi) trở thành một quark up.", facts: s => [['now', M.wkU(s.c) > M.WK.hit ? "uud: proton" : "udd: neutron"]] },
  diagram: { text: "Giản đồ Feynman của phân rã. Thời gian chạy lên trên; mỗi đỉnh bảo toàn điện tích.", facts: () => [] },
  wboson: { text: "Boson W⁻, mang điện tích −1 từ quark sang electron và phản neutrino.", facts: () => [['mass', `${(M.MW / 1000).toFixed(1)} GeV`], ['range', `${M.RANGE_W.toFixed(4)} fm`]] },
  tower: { text: "Các tia gamma gửi lên tháp đến nơi với tần số thấp hơn, một lượng gh/c². Độ dãn được vẽ lớn hơn 10¹⁴ lần.", facts: () => [['h', `${M.PR.h} m`], ['Δf/f', `${(M.PR_SHIFT * 1e15).toFixed(2)} × 10⁻¹⁵`]] },
  earth: { text: "Trái Đất, theo tỉ lệ với quỹ đạo GPS.", facts: () => [['radius', "6371 km"]] },
  orbit: { text: "Quỹ đạo của một vệ tinh GPS, cách tâm Trái Đất 26,560 km.", facts: () => [['speed', `${(M.GPS_V / 1000).toFixed(2)} km/s`], ['period', `${M.GPS_T.toFixed(2)} h`]] },
  clocks: { text: "Đồng hồ GPS chạy nhanh hơn đồng hồ trên mặt đất bao nhiêu mỗi ngày.", facts: () => [["hấp dẫn (GR)", `+${M.GPS_GR.toFixed(1)} μs`], ["tốc độ (SR)", `${M.GPS_SR.toFixed(1)} μs`], ['net', `+${M.GPS_NET.toFixed(1)} μs`]] },
  galaxies: { text: "Các thiên hà, tất cả đang tản ra xa nhau khi không gian giãn nở. Mỗi thiên hà đều thấy cùng một hình mẫu.", facts: s => [["hệ số tỉ lệ", M.csA(s.c).toFixed(2)]] },
  arrowsv: { text: "Các vận tốc ra xa chúng ta, mỗi vận tốc tỉ lệ với khoảng cách.", facts: () => [] },
  hubble: { text: "Định luật Hubble: vận tốc lùi xa theo khoảng cách, một đường thẳng có hệ số góc H₀.", facts: () => [['H₀', `${M.H0} km/s/Mpc`], ['1/H₀', `${M.HUBBLE_T.toFixed(1)} Gyr`], ["ở 100 Mpc", `${M.EX5_V} km/s`]] },
};
