// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const pc = x => `${Math.round(x * 100)}%`;
const f1 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const f2 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(2);
const O = M.O2;
const hbL = M.thHb(O.lungs), hbT = M.thHb(O.tissue), hbE = M.thHb(O.exercise), mbL = M.thMb(O.lungs), mbT = M.thMb(O.tissue);
const p50low = M.p50pH(M.BOHR.pH1), hbTlow = M.thHb(O.tissue, p50low);
const fetT = M.thHb(O.tissue, M.FETAL), fetL = M.thHb(O.lungs, M.FETAL);
const K = M.KD.Kd, L4 = 4 * K;

export const PAGES = [
  {
    kicker: "Chương 2", title: "Chức năng của protein", sub: "gắn oxygen, từng tiểu đơn vị một",
    body: `
<p class="lede">Phần lớn những gì protein làm đều bắt đầu từ sự gắn kết: một phân tử khớp vào một vị trí, và protein giữ nó, di chuyển nó hoặc biến đổi nó. Sự vận chuyển oxygen cho thấy rõ nhất sự gắn kết này.</p>
<p>Hình vẽ biểu diễn mức độ đầy của hai protein gắn oxygen khi áp suất oxygen tăng. <b>Myoglobin</b> (xanh lam) dự trữ oxygen trong cơ; nó là một chuỗi với một heme. <b>Hemoglobin</b> (đỏ) vận chuyển oxygen trong hồng cầu; nó gồm bốn chuỗi, mỗi chuỗi có một heme, và các tiểu đơn vị của nó giao tiếp với nhau.</p>
<p>Sự giao tiếp đó tạo cho hemoglobin đường cong hình chữ S, và hình chữ S này giúp nó nhận oxygen ở phổi và nhả phần lớn oxygen ở mô.</p>
<p>Chương này xây dựng ý tưởng từng bước: một vị trí gắn và hằng số phân li của nó; vì sao một protein chỉ có một vị trí không thể vận chuyển hiệu quả; bốn tiểu đơn vị chuyển đổi thế nào giữa trạng thái ái lực thấp và ái lực cao; cách đo tính hợp tác; và acid, CO<sub>2</sub>, BPG, carbon monoxide và một amino acid bị thay đổi đều tác động qua công tắc đó như thế nào.</p>`,
    cam: { target: [ST.curves, 0, 0], az: 0, el: 4, dist: 44 }, lit: 'hb', look: {}, scene: 'curves',
    fig: "Hai cách gắn oxygen",
  },
  {
    kicker: '2.1', title: "Một vị trí gắn", sub: "hằng số phân li và đường hyperbol",
    body: `
<p class="lede">Một protein P gắn một phối tử L thuận nghịch: P + L ⇌ PL. Ở trạng thái cân bằng, hằng số phân li <i>K</i><sub>d</sub> liên hệ ba nồng độ.</p>
<div class="eq">${tex(String.raw`K_d = \frac{[\mathrm{P}][\mathrm{L}]}{[\mathrm{PL}]}, \qquad \theta = \frac{[\mathrm{PL}]}{[\mathrm{P}]+[\mathrm{PL}]} = \frac{[\mathrm{L}]}{[\mathrm{L}] + K_d}`)}</div>
<p><i>θ</i> (theta) là tỉ lệ các vị trí gắn đã được lấp đầy. Khi [L] = <i>K</i><sub>d</sub>, <i>θ</i> = ½: <b><i>K</i><sub>d</sub> là nồng độ phối tử làm đầy một nửa số vị trí</b>. <i>K</i><sub>d</sub> càng nhỏ thì liên kết càng chặt (ái lực càng cao).</p>
<p>Đường cong là một <b>hyperbol</b>. Nó tăng dốc lúc đầu, rồi phẳng dần khi các vị trí hết: đi từ nửa đầy đến đầy 90% cần nồng độ gấp 9 lần <i>K</i><sub>d</sub>, và những vị trí cuối cùng chỉ được lấp đầy ở [L] rất cao.</p>
<p><b>Ví dụ có lời giải.</b> Protein trong hình (giả định) có <i>K</i><sub>d</sub> = ${K} µM. Ở [L] = ${L4} µM, <i>θ</i> = ${L4}/(${L4} + ${K}) = ${f2(M.theta(L4, K))}: ${pc(M.theta(L4, K))} số vị trí đã được lấp đầy.</p>
<p>Với một chất khí như O<sub>2</sub>, nồng độ được đo bằng áp suất riêng phần, <i>p</i>O<sub>2</sub>, và áp suất bán bão hòa gọi là P<sub>50</sub>.</p>`,
    cam: { target: [ST.kd, 0, 0], az: 0, el: 4, dist: 42 }, lit: 'kd', look: {}, scene: 'kd',
    fig: "Lấp đầy một vị trí",
  },
  {
    kicker: '2.2', title: "Dự trữ oxygen và vận chuyển nó", sub: "vì sao một hyperbol không thể vận chuyển hiệu quả",
    body: `
<p class="lede">Một chất vận chuyển phải gắn oxygen ở nơi dồi dào và nhả nó ở nơi khan hiếm. Một vị trí đơn với đường cong hyperbol chỉ làm được một trong hai việc, không làm được cả hai.</p>
<p>Ở phổi, <i>p</i>O<sub>2</sub> khoảng ${O.lungs} torr (${f1(O.lungs * M.TORR_KPA)} kPa); ở mô khi nghỉ, khoảng ${O.tissue} torr; ở cơ đang hoạt động mạnh, nó có thể giảm xuống ${O.exercise}.</p>
<table class="data">
<tr><th></th><th>P<sub>50</sub> (torr)</th><th><i>θ</i> ở phổi</th><th><i>θ</i> ở mô</th><th>lượng chuyển giao</th></tr>
<tr><td>myoglobin</td><td>${O.mbP50}</td><td>${pc(mbL)}</td><td>${pc(mbT)}</td><td>${pc(mbL - mbT)}</td></tr>
<tr><td>hemoglobin</td><td>${O.hbP50}</td><td>${pc(hbL)}</td><td>${pc(hbT)}</td><td>${pc(hbL - hbT)}</td></tr>
</table>
<p>Myoglobin gắn chặt đến mức nó vẫn gần như đầy ở mô và gần như không chuyển giao được gì. Điều đó phù hợp với nhiệm vụ của nó: giữ một kho oxygen bên trong tế bào cơ, chỉ nhả ra khi cơ cạn oxygen nghiêm trọng.</p>
<p>Đường cong của hemoglobin có dạng <b>sigmoid</b> (hình chữ S), dốc nhất ngay trong khoảng giữa mô và phổi. Nó rời phổi với mức đầy ${pc(hbL)} và nhả ${pc(hbL - hbT)} lượng oxygen của nó ở mô khi nghỉ. Ở cơ đang làm việc, tại ${O.exercise} torr, nó chỉ đầy ${pc(hbE)}, nên nó chuyển giao ${pc(hbL - hbE)}: phần dốc của đường cong tự động đáp ứng nhu cầu.</p>`,
    cam: { target: [ST.curves, 0, 0], az: 0, el: 4, dist: 44 }, lit: 'delivered', look: {}, scene: 'curves',
    fig: "Myoglobin và hemoglobin",
  },
  {
    kicker: '2.3', title: "Tính hợp tác", sub: "bốn tiểu đơn vị, hai trạng thái",
    body: `
<p class="lede">Bốn tiểu đơn vị của hemoglobin chuyển đổi cùng nhau giữa hai hình dạng. Gắn oxygen ở một heme làm các heme khác gắn dễ hơn: <b>tính hợp tác dương</b>.</p>
<p>Hemoglobin là một tetramer gồm hai chuỗi α (${M.HB.alpha} gốc) và hai chuỗi β (${M.HB.beta}), sắp xếp thành hai dimer αβ. Mỗi chuỗi cuộn gấp giống myoglobin và chứa một heme: một ion Fe<sup>2+</sup> trong một vòng porphyrin, gắn một O<sub>2</sub>.</p>
<ul>
<li><b>Trạng thái T</b> (căng) có ái lực thấp. Nó được ổn định bởi các cầu muối giữa các tiểu đơn vị, và chiếm ưu thế khi chưa gắn oxygen.</li>
<li><b>Trạng thái R</b> (giãn) có ái lực cao. Khi O<sub>2</sub> gắn vào, ion sắt di chuyển vào mặt phẳng của vòng và kéo theo một histidine cùng đoạn xoắn của nó. Điều đó làm căng các cầu muối của trạng thái T; một dimer αβ xoay khoảng 15° so với dimer kia, và toàn bộ tetramer chuyển sang R.</li>
</ul>
<p>Trong hình, O<sub>2</sub> đầu tiên gắn vào một phân tử ở trạng thái T một cách khó khăn; khi O₂ thứ hai và thứ ba gắn vào, các dimer xoay và các heme còn lại, giờ ở trạng thái R, được lấp đầy nhanh. Khi oxygen rời đi, điều ngược lại xảy ra. Kết quả là một đường cong phẳng ở <i>p</i>O<sub>2</sub> thấp, dốc ở giữa, và lại phẳng gần mức đầy.</p>
<p>Hai mô hình mô tả điều này: mô hình <b>đồng bộ</b> (MWC), trong đó cả bốn tiểu đơn vị chuyển đổi cùng lúc, và mô hình <b>tuần tự</b>, trong đó mỗi tiểu đơn vị thay đổi khi nó gắn và đẩy nhẹ các tiểu đơn vị lân cận. Hemoglobin cư xử phần lớn, nhưng không hoàn toàn, như mô hình đồng bộ dự đoán.</p>`,
    cam: { target: [ST.tr, 0, 0], az: 0, el: 6, dist: 30 }, lit: 'dimer1', look: {}, scene: 'tr',
    fig: "T sang R khi oxygen gắn vào",
  },
  {
    kicker: '2.4', title: "Đo tính hợp tác", sub: "phương trình Hill",
    body: `
<p class="lede">Phương trình Hill khớp một đường cong gắn dạng sigmoid bằng thêm một con số, hệ số Hill <i>n</i><sub>H</sub>, và biến nó thành một đường thẳng.</p>
<div class="eq">${tex(String.raw`\theta = \frac{p\mathrm{O_2}^{\,n_H}}{p\mathrm{O_2}^{\,n_H} + \mathrm{P_{50}}^{\,n_H}} \quad\Longrightarrow\quad \log\frac{\theta}{1-\theta} = n_H \log p\mathrm{O_2} - n_H \log \mathrm{P_{50}}`)}</div>
<p>Vẽ theo cách này (một <b>đồ thị Hill</b>), sự gắn kết là một đường thẳng có hệ số góc <i>n</i><sub>H</sub> và cắt trục tại không ở log P<sub>50</sub>.</p>
<ul>
<li><i>n</i><sub>H</sub> = 1: không có tính hợp tác, một hyperbol. Myoglobin.</li>
<li><i>n</i><sub>H</sub> &gt; 1: tính hợp tác dương. Của hemoglobin khoảng ${O.n}.</li>
<li><i>n</i><sub>H</sub> &lt; 1: tính hợp tác âm, gắn một phối tử làm phối tử kế tiếp khó gắn hơn.</li>
</ul>
<p><i>n</i><sub>H</sub> không thể lớn hơn số vị trí gắn (4 với hemoglobin), và nó chỉ đạt giá trị đó nếu cả bốn vị trí gắn cùng lúc. ${O.n} nghĩa là tính hợp tác mạnh nhưng không hoàn toàn. Các đồ thị đo được của hemoglobin cong về hệ số góc 1 ở hai đầu mút, nơi protein hầu như nằm hoàn toàn ở trạng thái T hoặc R; hình vẽ đường Hill lí tưởng hóa.</p>
<p><b>Ví dụ có lời giải.</b> Tăng <i>p</i>O<sub>2</sub> lên 10 lần làm <i>θ</i>/(1 − <i>θ</i>) nhân lên 10<sup>${O.n}</sup> ≈ ${Math.round(10 ** O.n)} lần với hemoglobin, nhưng chỉ nhân lên 10 lần với myoglobin.</p>`,
    cam: { target: [ST.hill, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'hillHb', look: {}, scene: 'hill',
    fig: "Đồ thị Hill",
  },
  {
    kicker: '2.5', title: "Điều chỉnh đường cong", sub: "H⁺, CO₂ và BPG",
    body: `
<p class="lede">Các phân tử gắn vào nơi khác trên hemoglobin, không phải ở heme, làm dịch chuyển đường cong của nó. Chúng là các chất điều hòa <b>dị lập thể</b>, và tất cả đều ưu tiên trạng thái T.</p>
<p><b>Hiệu ứng Bohr.</b> Mô đang hoạt động tạo ra CO<sub>2</sub> và acid. H<sup>+</sup> gắn proton vào một vài histidine, sau đó chúng tạo các cầu muối của trạng thái T; CO<sub>2</sub> gắn vào đầu amino của các chuỗi dưới dạng carbamate, tạo thêm cầu muối. Cả hai làm giảm ái lực, dịch đường cong sang phải đúng nơi cần oxygen. Trong máu toàn phần, log P<sub>50</sub> tăng khoảng ${-M.BOHR.coef} với mỗi đơn vị pH giảm:</p>
<div class="eq">${tex(String.raw`\mathrm{P_{50}}(\mathrm{pH}\ ${M.BOHR.pH1}) = ${O.hbP50} \times 10^{${-M.BOHR.coef} \times ${f1(M.BOHR.pH0 - M.BOHR.pH1)}} = ${f1(p50low)}\ \text{torr}`)}</div>
<p>Ở ${O.tissue} torr, điều đó làm hemoglobin từ ${pc(hbT)} xuống ${pc(hbTlow)} đầy: giải phóng thêm ${pc(hbT - hbTlow)} lượng oxygen của nó, chỉ nhờ acid.</p>
<p><b>BPG.</b> 2,3-Bisphosphoglycerate gắn vào khoang trung tâm của hemoglobin trạng thái T, giữa các chuỗi β, và giữ nó ở đó. Không có BPG, P<sub>50</sub> của hemoglobin khoảng ${M.STRIPPED} torr, quá chặt để chuyển giao được gì. Hồng cầu tạo nhiều BPG hơn ở độ cao lớn, dịch đường cong sang phải thêm nữa.</p>
<p><b>Hemoglobin bào thai</b> có các chuỗi γ thay cho β. Chúng gắn BPG kém hơn, nên P<sub>50</sub> của máu bào thai khoảng ${M.FETAL} torr so với ${O.hbP50} của người mẹ: ở ${O.tissue} torr, hemoglobin bào thai sẽ đầy ${pc(fetT)} trong khi của mẹ đầy ${pc(hbT)}, và oxygen đi qua nhau thai từ mẹ sang thai nhi.</p>`,
    cam: { target: [ST.bohr, 0, 0], az: 0, el: 4, dist: 44 }, lit: 'shifted', look: {}, scene: 'bohr',
    fig: "Đường cong dịch sang phải",
  },
  {
    kicker: '2.6', title: "Khi sự gắn kết bị trục trặc", sub: "carbon monoxide và bệnh hồng cầu hình liềm",
    body: `
<p class="lede">Vì chức năng của hemoglobin dựa trên hai trạng thái và một heme, những thay đổi nhỏ ở một trong hai đều gây hại lớn.</p>
<p><b>Carbon monoxide</b> gắn vào sắt của heme chặt hơn O<sub>2</sub> khoảng ${M.CO_X} lần. Một heme đã gắn CO đẩy phần còn lại của tetramer về trạng thái R, nên các heme còn lại giữ chặt oxygen của chúng. Hemoglobin mang CO vừa chở ít oxygen hơn vừa nhả ít hơn phần nó chở: đường cong của nó dịch sang trái và mất hình chữ S.</p>
<p><b>Bệnh hồng cầu hình liềm</b> bắt nguồn từ một thay đổi ở chuỗi β: gốc ${M.HB.sickle}, glutamate (tích điện), trở thành valine (không phân cực). Trong deoxyhemoglobin, valine tạo một mảng kị nước dính khớp vào một túi trên phân tử lân cận. Các phân tử nối thành những sợi dài làm hồng cầu uốn thành hình liềm cứng, chặn các mạch nhỏ và bị phá hủy sớm.</p>
<p>Những người mang một bản sao của allele (tính trạng hồng cầu hình liềm) phần lớn khỏe mạnh và chống được sốt rét nặng, đó là lý do allele này phổ biến ở nơi có sốt rét.</p>
<p>Cả hai trường hợp cho thấy một chủ đề của chương này: chức năng của protein đến từ hình dạng của nó, và từ những cách hình dạng đó có thể thay đổi.</p>`,
    cam: { target: [ST.tr, 0, 0], az: 20, el: 10, dist: 30 }, lit: 'dimer2', look: {}, scene: 'tr',
    fig: "Hai dimer của hemoglobin",
  },
];

export const PLATES = {
  hyper: { text: "Tỉ lệ các vị trí được lấp đầy khi nồng độ phối tử tăng: một hyperbol không bao giờ hoàn toàn đạt tới 1.", facts: s => { const L = M.kdL(s.c); return [['[L]', `${f1(L)} µM`], ['θ', f2(M.theta(L, K))]]; } },
  kd: { text: "Kd: nơi đường cong cắt mức nửa đầy. Kd càng nhỏ, liên kết càng chặt.", facts: () => [["Kd (giả định)", `${K} µM`]] },
  proteins: { text: "10 phân tử protein. Tại mọi thời điểm, θ trong số đó có phối tử ở vị trí gắn.", facts: s => [['filled', `${Math.round(M.theta(M.kdL(s.c), K) * 10)} trên 10`]] },
  ligand: { text: "Phối tử, đến rồi đi. Sự gắn kết là thuận nghịch: cùng một phân tử không ở lại mãi.", facts: () => [] },
  mb: { text: "Myoglobin: ái lực cao, dạng hyperbol. Gần như đầy ở mọi áp suất oxygen trong cơ thể.", facts: () => [['P50', `${O.mbP50} torr`], ["θ ở 30 torr", pc(mbT)]] },
  hb: { text: "Hemoglobin: ái lực thấp hơn, dạng sigmoid. Đầy ở phổi, khoảng nửa đầy ở mô.", facts: () => [['P50', `${O.hbP50} torr`], ['nH', `${O.n}`], ["θ ở 30 torr", pc(hbT)]] },
  sites: { text: "Hai áp suất quan trọng: phổi giàu oxygen và mô nghèo oxygen.", facts: () => [['lungs', `${O.lungs} torr`], ["mô khi nghỉ", `${O.tissue} torr`], ["cơ đang hoạt động", `${O.exercise} torr`]] },
  delivered: { text: "Lượng oxygen hemoglobin nhả ra trong một chuyến: θ ở phổi trừ θ ở mô.", facts: () => [['hemoglobin', pc(hbL - hbT)], ['myoglobin', pc(mbL - mbT)]] },
  dimer1: { text: "Một dimer αβ. Khi chuyển từ T sang R, nó xoay khoảng 15° so với dimer kia.", facts: s => [["O₂ đã gắn", `${M.bound(s.c)} trên 4`], ['state', M.rState(s.c) > 0.5 ? 'R' : 'T']] },
  dimer2: { text: "Dimer αβ còn lại. Ở hemoglobin hồng cầu hình liềm, mỗi chuỗi β có valine thay cho glutamate ở vị trí 6.", facts: () => [["chuỗi α", `${M.HB.alpha} residues`], ["chuỗi β", `${M.HB.beta} residues`]] },
  oxygen: { text: "Mỗi O₂ gắn vào một ion sắt của heme, ion này vẫn là Fe²⁺. Mỗi O₂ gắn vào làm O₂ kế tiếp dễ gắn hơn.", facts: s => [["hiện đã gắn", `${M.bound(s.c)}`]] },
  hillMb: { text: "Myoglobin trên đồ thị Hill: hệ số góc 1.", facts: () => [['nH', '1']] },
  hillHb: { text: "Hemoglobin trên đồ thị Hill: hệ số góc nH, cắt trục tại không ở log P50.", facts: () => [['nH', `${O.n}`], ["log P50", Math.log10(O.hbP50).toFixed(2)]] },
  ph74: { text: "Hemoglobin trong máu động mạch, pH 7.4.", facts: () => [['P50', `${O.hbP50} torr`]] },
  shifted: { text: "Cùng hemoglobin đó khi pH giảm. H⁺ ổn định trạng thái T, nên đường cong trượt sang phải.", facts: s => { const pH = M.pHNow(s.c); return [['pH', f2(pH)], ['P50', `${f1(M.p50pH(pH))} torr`], ["θ ở 30 torr", pc(M.thHb(O.tissue, M.p50pH(pH)))]]; } },
  fetal: { text: "Hemoglobin bào thai (α₂γ₂): gắn BPG yếu, nên nó giữ oxygen chặt hơn hemoglobin của mẹ.", facts: () => [['P50', `khoảng ${M.FETAL} torr`]] },
  tissueLine: { text: "Mô khi nghỉ, nơi sự dịch chuyển quan trọng nhất.", facts: () => [['pO₂', `${O.tissue} torr`]] },
};
