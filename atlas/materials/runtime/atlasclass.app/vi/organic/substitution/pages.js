// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const n = x => x.toLocaleString('en-US');
const ho = M.NUC.find(x => x.name === 'HO⁻').rate, iod = M.NUC.find(x => x.name === 'I⁻').rate, cl = M.NUC.find(x => x.name === 'Cl⁻').rate;

export const PAGES = [
  {
    kicker: "Chương 5", title: "Thế và tách", sub: "điều gì xảy ra ở một cacbon mang nhóm rời đi",
    body: `
      <p class="lede">Một cacbon liên kết với một halogen mang điện dương nhẹ, và ion halogenua có thể rời đi cùng các electron của liên kết. Hai điều có thể xảy ra tiếp theo: một <b>tác nhân nucleophin</b> thế chỗ halogenua (phản ứng thế), hoặc một <b>bazơ</b> kéo một H bên cạnh ra và một liên kết đôi hình thành (phản ứng tách).</p>
      <p>Hình cho thấy trường hợp đơn giản nhất: hiđroxit thay thế bromua trên brommetan, trong một bước êm ái.</p>
      <p>Mỗi loại có hai cơ chế, được đặt tên theo điều bước chậm liên quan: <b>SN2</b> và <b>E2</b> (hai tiểu phân, một bước), <b>SN1</b> và <b>E1</b> (một tiểu phân, qua một cacbocation). Chương này nói về từng cơ chế, điều gì quyết định tốc độ của nó, và cách biết một chất nền và thuốc thử cho trước sẽ đi theo cơ chế nào.</p>`,
    cam: { target: [ST.sn2, 0, 0], az: 0, el: 8, dist: 30 }, lit: 'nu', look: {}, scene: 'sn2',
    fig: "Một phản ứng SN2",
  },
  {
    kicker: '5.1', title: "Phản ứng SN2", sub: "một bước, từ phía sau",
    body: `
      <p class="lede"><b>SN2</b> nghĩa là thế, nucleophin, lưỡng phân tử. Cặp electron tự do của tác nhân nucleophin tấn công cacbon khi nhóm rời đi tách ra, tất cả trong một bước.</p>
      <div class="eq">${tex(String.raw`\text{HO}^- + \text{CH}_3\text{Br} \longrightarrow \text{CH}_3\text{OH} + \text{Br}^-`)}</div>
      <p><b>Tấn công từ phía sau.</b> Tác nhân nucleophin đi vào ở phía đối diện với nhóm rời đi, vào obitan phản liên kết C–Br. Trong <b>trạng thái chuyển tiếp</b>, cacbon liên kết một phần với cả hai, ba nhóm còn lại nằm phẳng giữa chúng.</p>
      <p><b>Nghịch đảo.</b> Ba nhóm lật như một chiếc ô trong gió. Ở một tâm lập thể, cấu hình bị đảo ngược (<b>sự nghịch đảo Walden</b>): (R)-2-brombutan và hiđroxit cho (S)-butan-2-ol.</p>
      <p><b>Động học.</b> Cả hai tiểu phân đều có mặt trong một trạng thái chuyển tiếp, nên tốc độ phụ thuộc vào cả hai:</p>
      <div class="eq">${tex(String.raw`\text{rate} = k\,[\text{RX}]\,[\text{Nu}^-]`)}</div>
      <p>Tăng gấp đôi nồng độ của một trong hai và tốc độ tăng gấp đôi. Giản đồ năng lượng có một đỉnh và không có chất trung gian.</p>`,
    cam: { target: [ST.sn2, -0.4, 0], az: 0, el: 6, dist: 30 }, lit: 'substrate', look: {}, scene: 'sn2',
    fig: "SN2: tấn công từ phía sau và nghịch đảo",
  },
  {
    kicker: '5.2', title: "Điều gì làm SN2 nhanh", sub: "chất nền, tác nhân nucleophin, nhóm rời đi, dung môi",
    body: `
      <p class="lede">Bốn yếu tố quyết định tốc độ SN2.</p>
      <p><b>Chất nền.</b> Tác nhân nucleophin phải tiếp cận được phía sau của cacbon. Mỗi nhóm ankyl ở đó đều cản đường: metyl &gt; bậc một &gt; bậc hai, và các halogenua bậc ba hoàn toàn không phản ứng theo SN2. Vinyl và aryl halogenua cũng không.</p>
      <p><b>Tác nhân nucleophin.</b> Với CH<sub>3</sub>Br, so với nước (các cột, thang logarit): hiđroxit ${n(ho)}, clorua ${n(cl)}, iođua ${n(iod)}. Một anion mạnh hơn axit liên hợp trung hòa của nó (HO<sup>−</sup> hơn H<sub>2</sub>O), và trong nước hoặc ancol, các nguyên tử lớn hơn, dễ phân cực hơn thắng (I<sup>−</sup> hơn Cl<sup>−</sup>).</p>
      <p><b>Nhóm rời đi.</b> Nhóm rời đi tốt là các bazơ yếu, tự bền: TsO<sup>−</sup> (tosylat) &gt; I<sup>−</sup> &gt; Br<sup>−</sup> &gt; Cl<sup>−</sup>. F<sup>−</sup>, HO<sup>−</sup>, RO<sup>−</sup> và NH<sub>2</sub><sup>−</sup> có tính bazơ quá mạnh nên không rời đi được; một ancol chỉ phản ứng khi OH của nó đã được proton hóa hoặc chuyển thành tosylat.</p>
      <p><b>Dung môi.</b> Nước và ancol tạo liên kết hiđro với tác nhân nucleophin anion và làm nó chậm lại. Các dung môi phân cực không proton (DMSO, DMF, axetonitrin) hòa tan muối mà không nhốt anion: azit với 1-brombutan chạy nhanh hơn ${n(M.SOLVENT.aprotic)} lần trong HMPA so với trong metanol.</p>`,
    cam: { target: [ST.steric, -0.6, 0], az: 0, el: 6, dist: 44 }, lit: 'tbu', look: {}, scene: 'steric',
    fig: "Sự chen chúc và tác nhân nucleophin",
  },
  {
    kicker: '5.3', title: "Phản ứng SN1", sub: "hai bước, qua một cacbocation",
    body: `
      <p class="lede"><b>SN1</b>: thế, nucleophin, đơn phân tử. Nhóm rời đi rời đi trước, tự nó; sau đó tác nhân nucleophin cộng vào cacbocation.</p>
      <ol>
        <li><b>Ion hóa</b> (chậm): (CH<sub>3</sub>)<sub>3</sub>C–Br → (CH<sub>3</sub>)<sub>3</sub>C<sup>+</sup> + Br<sup>−</sup>.</li>
        <li><b>Bắt giữ</b> (nhanh): nước cộng vào cacbocation, rồi mất một proton để cho ancol.</li>
      </ol>
      <p>Chỉ có chất nền ở bước chậm, nên</p>
      <div class="eq">${tex(String.raw`\text{rate} = k\,[\text{RX}]`)}</div>
      <p>và nồng độ của tác nhân nucleophin không quan trọng. Giản đồ có hai đỉnh với cacbocation nằm trong thung lũng giữa chúng.</p>
      <p><b>Lập thể.</b> Cacbocation phẳng, nên tác nhân nucleophin có thể cộng vào một trong hai mặt: một tâm lập thể cho hỗn hợp của cả hai cấu hình, gần với raxemic, thường có hơi dư sản phẩm nghịch đảo vì halogenua đang rời đi vẫn che mặt trước.</p>
      <p><b>Những gì ưu tiên SN1</b> ngược với SN2: chất nền bậc ba (với nước, tert-butyl bromua phản ứng nhanh hơn CH<sub>3</sub>Br hơn ${n(M.SN1_FACTOR.vsMethyl)} lần), các tác nhân nucleophin yếu như nước và ancol, và các dung môi phân cực có proton làm bền các ion: tert-butyl clorua ion hóa trong nước nhanh hơn ${n(M.SN1_FACTOR.solvent)} lần so với trong etanol.</p>`,
    cam: { target: [ST.sn1, -0.6, 0], az: 0, el: 8, dist: 32 }, lit: 'cation', look: {}, scene: 'sn1',
    fig: "SN1: ion hóa, rồi bắt giữ",
  },
  {
    kicker: '5.4', title: "Cacbocation", sub: "độ bền và sự chuyển vị",
    body: `
      <p class="lede">Cacbon của cacbocation là sp², phẳng, với một <b>obitan p trống</b>. Bất cứ thứ gì cung cấp mật độ electron cho nó đều làm cation bền hơn:</p>
      <div class="eq">${tex(String.raw`3^\circ > 2^\circ > 1^\circ > \text{methyl}`)}</div>
      <p><b>Siêu liên hợp.</b> Một liên kết C–H trên cacbon bên cạnh, thẳng hàng với obitan trống, chia sẻ một chút cặp electron của nó với obitan đó. Mỗi nhóm metyl cung cấp ba liên kết như vậy: cacbocation bậc ba có ${M.neighborCH(3)}, cation metyl không có (các cột). Các nhóm ankyl cũng đẩy mật độ electron vào qua các liên kết σ (hiệu ứng cảm ứng).</p>
      <p><b>Cộng hưởng</b> giúp nhiều nhất. Một cation allyl hoặc benzyl trải điện tích trên nhiều cacbon: một cation allyl bậc một bền xấp xỉ một cation ankyl bậc hai.</p>
      <p><b>Định đề Hammond.</b> Trạng thái chuyển tiếp của một bước đi lên giống sản phẩm năng lượng cao. Vì vậy điều làm bền cacbocation cũng hạ thấp rào năng lượng tạo ra nó: cation càng bền thì SN1 và E1 càng nhanh.</p>
      <p><b>Sự chuyển vị.</b> Một cacbocation cạnh một cacbon có thể mang điện tích tốt hơn có thể chuyển một hiđro (cùng cặp electron của nó, một <b>sự chuyển hiđrua</b>) hoặc một metyl sang: một cation bậc hai cạnh một C–H bậc ba trở thành cation bậc ba. Sản phẩm của SN1 và E1 thường đến từ cation đã chuyển vị.</p>`,
    cam: { target: [ST.cation, -0.6, 0], az: 0, el: 8, dist: 44 }, lit: 'p', look: {}, scene: 'cation',
    fig: "Cacbocation từ metyl đến bậc ba",
  },
  {
    kicker: '5.5', title: "Phản ứng E2", sub: "một bước, và quy tắc Zaitsev",
    body: `
      <p class="lede">Trong <b>E2</b> (tách, lưỡng phân tử), một bazơ lấy một proton từ cacbon cạnh nhóm rời đi trong khi C=C hình thành và nhóm rời đi tách ra, tất cả cùng lúc.</p>
      <div class="eq">${tex(String.raw`\text{rate} = k\,[\text{RX}]\,[\text{base}]`)}</div>
      <p><b>Anti-periplanar.</b> H và nhóm rời đi nằm trong một mặt phẳng ở hai phía đối diện của liên kết C–C. Khi đó obitan C–H thẳng hàng để chảy vào obitan phản liên kết C–Br, và hai obitan còn lại trở thành liên kết π. Trong xiclohexan, cả hai phải ở vị trí trục.</p>
      <p><b>Liên kết C–H đứt ở bước chậm.</b> Thay H đó bằng đơteri làm phản ứng chậm đi ${M.E2.kie} lần (hiệu ứng đồng vị đơteri).</p>
      <p><b>Quy tắc Zaitsev.</b> Khi bazơ có thể lấy một H từ nhiều hơn một cacbon, anken có nhiều nhóm thế hơn (bền hơn) thường thắng. 2-Brom-2-metylbutan với natri etoxit cho ${M.ZAITSEV.ethoxide.more}% 2-metylbut-2-en và ${M.ZAITSEV.ethoxide.less}% 2-metylbut-1-en.</p>
      <p>Một bazơ cồng kềnh, kali tert-butoxit, tiếp cận CH<sub>3</sub> lộ ra nhiều hơn dễ hơn và đảo ngược kết quả: ${M.ZAITSEV.tbutoxide.less}% là anken có ít nhóm thế hơn (sản phẩm Hofmann).</p>`,
    cam: { target: [ST.e2, -1.2, 0], az: 0, el: 8, dist: 32 }, lit: 'anti', look: {}, scene: 'e2',
    fig: "E2: tách anti-periplanar",
  },
  {
    kicker: '5.6', title: "E1, và chọn con đường", sub: "điều mà chất nền và thuốc thử quyết định",
    body: `
      <p class="lede"><b>E1</b> bắt đầu như SN1: nhóm rời đi ion hóa ở bước chậm (tốc độ = <i>k</i>[RX]). Sau đó một bazơ yếu, thường là dung môi, lấy một proton cạnh cacbocation và liên kết π hình thành. Nó tuân theo quy tắc Zaitsev, và cạnh tranh với SN1, chiếm ưu thế ở nhiệt độ cao hơn.</p>
      <p><b>Cơ chế nào?</b> Bắt đầu từ chất nền, rồi đến thuốc thử:</p>
      <table class="data">
        <tr><th>chất nền</th><th>bazơ mạnh (HO<sup>−</sup>, RO<sup>−</sup>)</th><th>tác nhân nucleophin tốt, bazơ yếu (I<sup>−</sup>, CN<sup>−</sup>, RS<sup>−</sup>)</th><th>yếu (H<sub>2</sub>O, ROH)</th></tr>
        <tr><td>metyl</td><td>SN2</td><td>SN2</td><td>chậm hoặc không có</td></tr>
        <tr><td>bậc một</td><td>SN2 (E2 với bazơ cồng kềnh)</td><td>SN2</td><td>chậm hoặc không có</td></tr>
        <tr><td>bậc hai</td><td>chủ yếu E2</td><td>SN2</td><td>SN1 và E1, chậm</td></tr>
        <tr><td>bậc ba</td><td>E2</td><td>SN1 và E1</td><td>SN1 và E1</td></tr>
      </table>
      <p>Nhiệt ưu tiên phản ứng tách hơn phản ứng thế, vì phản ứng tách tạo ra nhiều phân tử hơn số phân tử nó dùng.</p>`,
    cam: { target: [ST.e1, 0.2, 0], az: 30, el: 22, dist: 26 }, lit: 'proton', look: {}, scene: 'e1',
    fig: "E1: một proton rời khỏi cacbocation",
  },
];

const sn2u = s => M.sn2At(M.tOf(s, 'sn2')).u, sn1u = s => M.sn1At(M.tOf(s, 'sn1')).u;
export const PLATES = {
  substrate: { text: "Brommetan (C với ba H và Br, xanh) với hiđroxit (O, đỏ) tiến vào từ phía sau.", facts: s => [['now', M.SN2.states[Math.round(sn2u(s))]], ["định luật tốc độ", 'k[RX][Nu⁻]']] },
  nu: { text: "Các mũi tên cong: cặp electron tự do của O tạo liên kết C–O; cặp electron của liên kết C–Br rời đi cùng bromua.", facts: () => [['arrows', '2'], ['steps', '1']] },
  sn2e: { text: "Năng lượng dọc theo phản ứng: một trạng thái chuyển tiếp, không có chất trung gian.", facts: s => [['progress', `${(50 * sn2u(s)).toFixed(0)}%`]] },
  sub0: { text: "Brommetan: không có gì chặn phía sau của cacbon.", facts: () => [['SN2', 'fastest']] },
  sub1: { text: "Brometan, một halogenua bậc một: một nhóm metyl gần phía sau, vẫn nhanh.", facts: () => [['SN2', 'fast']] },
  sub2: { text: "2-Brompropan, một halogenua bậc hai: hai nhóm metyl chen chúc phía sau.", facts: () => [['SN2', 'slow']] },
  tbu: { text: "tert-Butyl bromua: ba nhóm metyl chắn phía sau của cacbon. Không có SN2.", facts: () => [['SN2', 'none'], ['SN1', 'fast']] },
  nucleophiles: { text: "Mỗi tác nhân nucleophin đẩy bromua ra khỏi CH₃Br nhanh đến đâu, so với nước, trên thang logarit.", facts: () => M.NUC.filter((_, k) => k % 2 === 0).map(x => [x.name, n(x.rate)]) },
  hydroxide: { text: "Hiđroxit: một anion, là tác nhân nucleophin mạnh hơn nước nhiều.", facts: () => [["tốc độ tương đối", n(ho)]] },
  tbubr: { text: "tert-Butyl bromua trong nước. Trước hết liên kết C–Br tự đứt; sau đó một phân tử nước cộng vào cation.", facts: s => [['now', M.SN1.states[Math.round(sn1u(s))]], ["định luật tốc độ", 'k[RX]']] },
  cation: { text: "Cation tert-butyl: phẳng, sp², với một obitan p trống mở ở phía trên và phía dưới.", facts: () => [['charge', "+1 trên C"], ['faces', "2, mở như nhau"]] },
  sn1e: { text: "Năng lượng dọc theo phản ứng: đỉnh thứ nhất, sự ion hóa, là cao nhất; cacbocation nằm trong thung lũng.", facts: () => [["bước chậm", 'ionization']] },
  methyl: { text: "Cation metyl: không có liên kết C–H lân cận nào giúp. Quá kém bền để hình thành trong dung dịch.", facts: () => [["C–H cạnh C⁺", '0']] },
  primary: { text: "Cation etyl, bậc một: một nhóm metyl, ba liên kết C–H ở bên cạnh.", facts: () => [["C–H cạnh C⁺", '3']] },
  secondary: { text: "Cation isopropyl, bậc hai: sáu liên kết C–H lân cận.", facts: () => [["C–H cạnh C⁺", '6']] },
  tertiary: { text: "Cation tert-butyl, bậc ba: chín liên kết C–H lân cận, bền nhất trong bốn cation.", facts: () => [["C–H cạnh C⁺", '9']] },
  p0: { text: "Obitan p trống của cation metyl.", facts: () => [] },
  p1: { text: "Obitan p trống của cation etyl.", facts: () => [] },
  p2: { text: "Obitan p trống của cation isopropyl.", facts: () => [] },
  p: { text: "Obitan p trống của cation tert-butyl: các liên kết C–H trên ba nhóm metyl đẩy mật độ electron vào nó.", facts: () => [] },
  count: { text: "Các liên kết C–H trên các cacbon cạnh cacbon mang điện dương, ba liên kết cho mỗi nhóm ankyl.", facts: () => M.CATIONS.map(c => [c.name, `${M.neighborCH(c.alkyls)}`]) },
  bromoethane: { text: "Brometan với hiđroxit. H mà bazơ lấy (xanh) ở vị trí anti-periplanar với Br.", facts: () => [["góc nhị diện H–C–C–Br", '180°'], ["định luật tốc độ", 'k[RX][base]']] },
  anti: { text: "Ba mũi tên trong một bước: bazơ lấy H, cặp electron C–H trở thành liên kết π, cặp electron C–Br rời đi cùng Br.", facts: () => [["hiệu ứng đồng vị", `${M.E2.kie}`]] },
  e2e: { text: "Năng lượng dọc theo phản ứng: một bước, như SN2.", facts: () => [] },
  tbucation: { text: "Cation tert-butyl và một phân tử nước đóng vai trò bazơ.", facts: () => [['product', '2-methylpropene']] },
  proton: { text: "Obitan p trống. Liên kết C–H thẳng hàng với nó nhường cặp electron để tạo liên kết π.", facts: () => [] },
  arrows: { text: "Hai mũi tên: cặp electron tự do của nước nhận proton; cặp electron C–H tạo C=C.", facts: () => [["định luật tốc độ", "k[RX]: sự ion hóa trước đó là chậm"]] },
};
