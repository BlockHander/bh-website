// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const dH = k => M.HYDRO.find(h => h.key === k).dH;

export const PAGES = [
  {
    kicker: "Chương 6", title: "Anken và ankin", sub: "cộng vào liên kết π",
    body: `
      <p class="lede">Liên kết đôi C=C gồm một liên kết σ và một liên kết π, và các electron π nằm phía trên và phía dưới mặt phẳng, để lộ ra ngoài. Các tác nhân electrophin, tức những thứ cần electron, tấn công chúng. Liên kết π bị phá vỡ và hai liên kết σ mới hình thành: đó là phản ứng <b>cộng</b>.</p>
      <p>Hình cho thấy HBr cộng vào propen. H đi vào một cacbon, Br đi vào cacbon kia, và H, Br đi vào đâu không phải là chuyện may rủi.</p>
      <p>Chương này nói về độ bền của anken, cộng HX và nước (và vì sao H đi vào vị trí như vậy), cộng halogen, cộng vào một mặt, cắt đứt liên kết đôi, và liên kết ba của ankin.</p>`,
    cam: { target: [ST.hbr, -0.6, 0], az: 0, el: 24, dist: 34 }, lit: 'arrows', look: {}, scene: 'hbr',
    fig: "HBr cộng vào propen",
  },
  {
    kicker: '6.1', title: "Độ bền của anken", sub: "nhiệt hiđro hóa",
    body: `
      <p class="lede">Cộng H<sub>2</sub> vào C=C tỏa nhiệt. Mọi anken hiđro hóa thành cùng một ankan đều kết thúc ở cùng mức năng lượng, nên nhiệt tỏa ra cho biết các anken bền đến đâu: <b>tỏa ít nhiệt hơn, bền hơn</b>.</p>
      <p>Các cột, tính bằng kJ/mol: etilen ${dH('ethene')}, propen ${dH('propene')}, cis-but-2-en ${dH('cisbutene')}, trans-but-2-en ${dH('transbutene')}, một anken thế ba lần ${dH('trisub')}, một anken thế bốn lần ${dH('tetrasub')}.</p>
      <p><b>C=C càng có nhiều nhóm ankyl thì càng bền.</b> Các nhóm ankyl đẩy mật độ electron vào các cacbon sp² (siêu liên hợp), và liên kết sp²–sp³ bền hơn liên kết sp³–sp³.</p>
      <p><b>Trans bền hơn cis</b> khoảng ${M.cisTrans()} kJ/mol đối với but-2-en: ở đồng phân cis, hai nhóm metyl chen chúc nhau ở cùng một phía.</p>
      <p>Đếm số nhóm ankyl trên liên kết đôi, thứ tự là</p>
      <div class="eq">${tex(String.raw`\text{tetra} > \text{tri} > \text{di} > \text{mono} > \text{unsubstituted}`)}</div>`,
    cam: { target: [ST.heat, -0.4, 0], az: 0, el: 6, dist: 34 }, lit: 'this', look: {}, scene: 'heat',
    fig: "Nhiệt hiđro hóa",
  },
  {
    kicker: '6.2', title: "Cộng HX", sub: "Quy tắc Markovnikov",
    body: `
      <p class="lede">HBr, HCl và HI cộng vào theo hai bước. Các electron π nhận H<sup>+</sup>, để lại một cacbocation; sau đó ion halogenua liên kết với nó.</p>
      <p><b>Quy tắc Markovnikov.</b> H đi vào cacbon của anken đã có nhiều H hơn, nên halogen nằm trên cacbon có nhiều nhóm thế hơn. Propen cho 2-brompropan, không phải 1-brompropan.</p>
      <p><b>Vì sao.</b> Cộng H vào đầu CH<sub>2</sub> để lại một cacbocation <b>bậc hai</b>; cộng nó vào cacbon giữa sẽ để lại một cacbocation <b>bậc một</b>. Cation bậc hai bền hơn, và theo định đề Hammond, bước tạo ra nó có rào năng lượng thấp hơn (giản đồ năng lượng: màu mực, so với màu xanh).</p>
      <p>Phát biểu hiện đại: tác nhân electrophin cộng vào sao cho tạo ra cacbocation bền hơn.</p>
      <p><b>Sự chuyển vị</b> xảy ra ở đây như trong SN1: nếu sự chuyển hiđrua hoặc chuyển metyl biến cation đầu tiên thành một cation bền hơn, một phần sản phẩm đến từ cation đã chuyển vị.</p>
      <p><b>Ngoại lệ.</b> HBr với peoxit cộng theo chiều ngược lại (trái Markovnikov) qua một chuỗi gốc, vì ở đó nguyên tử Br cộng vào trước.</p>`,
    cam: { target: [ST.hbr, -0.8, 0], az: 0, el: 24, dist: 34 }, lit: 'paths', look: {}, scene: 'hbr',
    fig: "HBr cộng theo Markovnikov",
  },
  {
    kicker: '6.3', title: "Cộng nước", sub: "ba con đường tạo ancol",
    body: `
      <p class="lede">Anken cộng nước tạo ra ancol, theo ba con đường chuẩn khác nhau ở chỗ OH nằm ở đâu và khung cacbon có thể chuyển vị hay không.</p>
      <ul>
        <li><b>Hiđrat hóa có xúc tác axit</b> (H<sub>2</sub>O, H<sub>2</sub>SO<sub>4</sub>): qua một cacbocation, nên theo Markovnikov, và có thể xảy ra chuyển vị.</li>
        <li><b>Oxi thủy ngân hóa–khử thủy ngân</b> (Hg(OAc)<sub>2</sub>, H<sub>2</sub>O, rồi NaBH<sub>4</sub>): một ion mercurini cầu nối thay cho cacbocation tự do. Theo Markovnikov, không chuyển vị.</li>
        <li><b>Hiđrobo hóa–oxi hóa</b> (BH<sub>3</sub>, rồi H<sub>2</sub>O<sub>2</sub>, NaOH): B và H cộng vào cùng nhau, từ một mặt (<b>syn</b>), B vào cacbon ít bị cản trở hơn. Oxi hóa đặt OH vào chỗ của B, giữ nguyên hình học: <b>trái Markovnikov</b>.</li>
      </ul>
      <p>Từ propen, hai con đường đầu cho propan-2-ol còn hiđrobo hóa cho propan-1-ol.</p>`,
    cam: { target: [ST.hyd, 0, 0], az: 0, el: 6, dist: 37 }, lit: 'routes', look: {}, scene: 'hyd',
    fig: "Theo Markovnikov hay không",
  },
  {
    kicker: '6.4', title: "Cộng halogen", sub: "một ion bromoni, và cộng anti",
    body: `
      <p class="lede">Br<sub>2</sub> và Cl<sub>2</sub> cộng vào C=C cho các 1,2-đihalogenua. Khi Br<sub>2</sub> đến gần, các electron π đẩy vào nó, một Br liên kết còn Br kia rời đi dưới dạng Br<sup>−</sup>.</p>
      <p>Nguyên tử brom liên kết bắc cầu qua cả hai cacbon: một <b>ion bromoni</b> vòng ba cạnh, không phải cacbocation hở. Nó phủ một mặt của liên kết đôi cũ.</p>
      <p>Sau đó bromua tấn công một cacbon từ <b>mặt bên kia</b>, như trong SN2, mở vòng ra. Hai Br nằm ở hai mặt đối diện: <b>cộng anti</b>. Xiclohexen chỉ cho trans-1,2-đibromxiclohexan.</p>
      <p><b>Trong nước</b>, dung môi có mặt với lượng dư rất lớn sẽ mở ion bromoni thay cho bromua: tạo một <b>halohiđrin</b>, Br và OH ở vị trí anti, với OH nằm trên cacbon có nhiều nhóm thế hơn (cacbon đó mang nhiều điện tích dương hơn).</p>`,
    cam: { target: [ST.br2, 1.0, 0], az: 24, el: 14, dist: 31 }, lit: 'ethylene', look: {}, scene: 'br2',
    fig: "Br₂ cộng anti",
  },
  {
    kicker: '6.5', title: "Cộng syn và cắt mạch", sub: "hiđro hóa, epoxit, điol, ozon phân",
    body: `
      <p class="lede">Một số tác nhân đưa cả hai nhóm mới vào từ cùng một mặt: <b>cộng syn</b>.</p>
      <ul>
        <li><b>Hiđro hóa</b> (H<sub>2</sub> với Pd, Pt hoặc Ni). Kim loại tách H<sub>2</sub> thành các nguyên tử H trên bề mặt của nó; anken nằm phẳng trên đó và nhận cả hai H từ phía dưới.</li>
        <li><b>Epoxi hóa</b> (một peoxiaxit như mCPBA): một O cộng vào C=C, tạo vòng ba cạnh. Mở epoxit bằng nước và axit cho một điol anti.</li>
        <li><b>Đihiđroxi hóa</b> (OsO<sub>4</sub>, rồi NaHSO<sub>3</sub>): hai OH, syn, qua một osmat vòng.</li>
      </ul>
      <p><b>Ozon phân</b> cắt đứt hoàn toàn liên kết đôi. O<sub>3</sub>, rồi một chất khử nhẹ (Zn hoặc (CH<sub>3</sub>)<sub>2</sub>S), biến mỗi cacbon của anken thành một C=O: 2-metylbut-2-en cho axeton và anđehit axetic. Đọc ngược các mảnh cacbonyl cho biết liên kết đôi đã ở đâu.</p>`,
    cam: { target: [ST.h2, 0.6, 0], az: 20, el: 16, dist: 28 }, lit: 'metal', look: {}, scene: 'h2',
    fig: "Hiđro hóa trên bề mặt kim loại",
  },
  {
    kicker: '6.6', title: "Ankin", sub: "hai liên kết π, và một H có tính axit",
    body: `
      <p class="lede">Liên kết ba C≡C gồm một liên kết σ và hai liên kết π, cả hai cacbon đều ở trạng thái sp và thẳng hàng. Ankin cộng hầu hết những gì anken cộng, thường là hai lần.</p>
      <p><b>Khử, dừng ở nửa chừng.</b> H<sub>2</sub> trên <b>xúc tác Lindlar</b> (Pd bị đầu độc bằng chì và quinolin) cộng một H<sub>2</sub>, syn: cho anken <b>cis</b>. <b>Natri trong amoniac lỏng</b> cộng một electron, một proton, một electron, một proton; chất trung gian ổn định với các nhóm nằm xa nhau: cho anken <b>trans</b>. Pd thường với H<sub>2</sub> đi đến cùng, tạo ankan.</p>
      <p><b>Hiđrat hóa</b> (H<sub>2</sub>O, H<sub>2</sub>SO<sub>4</sub>, HgSO<sub>4</sub>) cho một enol, rồi thành xeton; ankin đầu mạch cho một metyl xeton.</p>
      <p><b>Ankin đầu mạch là axit.</b> Một ≡C–H có pKa khoảng ${M.ALKYNE.pKa.ethyne}, so với ${M.ALKYNE.pKa.ethene} của C–H trong anken: obitan sp chứa cặp electron có một nửa là s, gần hạt nhân. NaNH<sub>2</sub> (pKa của amoniac là ${M.ALKYNE.pKa.ammonia}) tách nó ra, và anion axetilua là một tác nhân nucleophin tạo liên kết C–C mới với ankyl halogenua bậc một qua SN2.</p>`,
    cam: { target: [ST.alkyne, 0, 0], az: 0, el: 6, dist: 37 }, lit: 'reduce', look: {}, scene: 'alkyne',
    fig: "Từ ankin đến anken cis hoặc trans",
  },
];

const hbrU = s => M.hbrAt(M.tOf(s, 'hbr')).u;
export const PLATES = {
  bars: { text: "Nhiệt tỏa ra khi H₂ cộng vào mỗi anken. Tất cả đều kết thúc là ankan, nên tỏa ít nhiệt hơn nghĩa là anken ban đầu ở mức thấp hơn: bền hơn.", facts: () => M.HYDRO.filter((_, k) => k % 2 === 0).map(h => [h.name, `${h.dH} kJ/mol`]) },
  this: { text: "Anken hiển thị ở trên, và nhiệt hiđro hóa của nó.", facts: s => { const k = M.heatAt(M.tOf(s, 'heat')).i; return [['alkene', M.HYDRO[k].name], ['ΔH', `${M.HYDRO[k].dH} kJ/mol`]]; } },
  ...Object.fromEntries(M.HYDRO.map(h => [h.key, { text: `${h.name[0].toUpperCase() + h.name.slice(1)}, số nhóm alkyl trên liên kết đôi (carbon màu đỏ): ${h.subs}.`, facts: () => [["nhiệt hiđro hóa", `${h.dH} kJ/mol`]] }])),
  hbr: { text: "Propen và HBr. H (đỏ) cộng vào đầu CH₂; Br (xanh) nằm trên cacbon giữa.", facts: s => [['now', M.HBR.states[Math.round(hbrU(s))]], ['product', '2-bromopropane']] },
  cation: { text: "Cacbocation bậc hai và obitan p trống của nó. Hai nhóm ankyl làm nó bền hơn.", facts: () => [['type', "bậc hai (2°)"]] },
  arrows: { text: "Mũi tên thứ nhất: cặp electron π nhận proton từ HBr. Mũi tên thứ hai: cặp electron của bromua liên kết với cation.", facts: () => [['steps', '2']] },
  paths: { text: "Năng lượng của hai con đường có thể xảy ra: qua cation bậc hai (màu mực) hoặc cation bậc một (màu xanh). Con đường thấp hơn thắng.", facts: () => [["con đường nhanh hơn", "qua cation bậc 2°"]] },
  alkene: { text: "Propen: liên kết đôi (xanh) là nơi nước cộng vào.", facts: () => [] },
  markov: { text: "Propan-2-ol: OH ở cacbon có nhiều nhóm thế hơn. Từ hiđrat hóa có xúc tác axit hoặc oxi thủy ngân hóa.", facts: () => [['rule', "Markovnikov"]] },
  boron: { text: "Propan-1-ol: OH ở cacbon đầu mạch. Từ hiđrobo hóa–oxi hóa.", facts: () => [['rule', 'non-Markovnikov'], ['stereo', 'syn']] },
  routes: { text: "Con đường nào tạo ancol nào. Mũi tên chỉ con đường được nêu ở trên.", facts: s => { const k = M.hydAt(M.tOf(s, 'hyd')).i, h = M.HYDRATION[k]; return [['route', h.name], ['reagents', h.reagent], ['rearranges', h.rearranges ? 'can' : 'no']]; } },
  ethylene: { text: "Etilen và Br₂. Br thứ nhất (đỏ) bắc cầu qua cả hai cacbon; Br thứ hai rời đi dưới dạng bromua (xanh) và quay lại từ phía dưới.", facts: s => [['now', M.BR2.states[Math.round(M.br2At(M.tOf(s, 'br2')).u)]]] },
  attack: { text: "Bromua tấn công một cacbon từ mặt đối diện với Br bắc cầu, mở vòng ra.", facts: () => [['addition', 'anti']] },
  metal: { text: "Bề mặt của chất xúc tác, giữ các nguyên tử H được tách ra từ H₂.", facts: () => [['metals', "Pd, Pt, Ni"]] },
  ethane: { text: "Etilen nằm phẳng xuống, nhận hai H (đỏ) từ phía kim loại, và rời đi dưới dạng etan.", facts: s => [['now', M.H2.states[Math.round(M.h2At(M.tOf(s, 'h2')).u)]], ['addition', 'syn']] },
  yne: { text: "But-2-in. Hai cacbon sp (đỏ) và các nguyên tử bên cạnh nằm trên một đường thẳng.", facts: () => [['bonds', "1 σ + 2 π"]] },
  lindlar: { text: "cis-But-2-en, từ H₂ trên xúc tác Lindlar: cả hai H cộng vào từ một mặt.", facts: () => [['E/Z', 'Z']] },
  dissolving: { text: "trans-But-2-en, từ natri trong amoniac lỏng.", facts: () => [['E/Z', 'E']] },
  reduce: { text: "Hai cách khử cùng một ankin, thành anken cis và anken trans.", facts: () => [] },
};
