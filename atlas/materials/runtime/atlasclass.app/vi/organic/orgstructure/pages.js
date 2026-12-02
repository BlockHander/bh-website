// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const sgn = x => x > 0 ? `+${x}` : x < 0 ? `−${-x}` : '0';
const H = k => M.HYB.find(h => h.key === k);
const B = k => M.BP.find(b => b.key === k);

export const PAGES = [
  {
    kicker: "Chương 1", title: "Cấu trúc và liên kết", sub: "cacbon, vẽ theo bốn cách",
    body: `
      <p class="lede">Hóa học hữu cơ là hóa học của các hợp chất cacbon. Cacbon tạo bốn liên kết, với chính nó dễ như với bất kì nguyên tử nào khác, nên nó xây nên các mạch, nhánh và vòng với kích thước bất kì.</p>
      <p>Phần lớn một phân tử là bộ khung cacbon và hiđro hầu như không làm gì. Phần phản ứng là <b>nhóm chức</b>: một liên kết đôi, một nguyên tử oxi, nitơ, hay halogen. Các phân tử có cùng nhóm chức phản ứng theo cùng cách, nên môn học được sắp xếp theo nhóm chức.</p>
      <p>Hình đi qua ${M.GROUPS.length} phân tử nhỏ, mỗi phân tử có nhóm chức của nó trong đám mây đỏ.</p>
      <p>Chương này nói về cách vẽ các phân tử hữu cơ, vì sao các liên kết của cacbon hướng như vậy, điện tích hình thức và cộng hưởng (lần đầu dùng mũi tên cong), các nhóm chức, và các lực giữa các phân tử quyết định nhiệt độ sôi.</p>`,
    cam: { target: [ST.groups, 0.3, 0], az: 12, el: 8, dist: 22 }, lit: 'group', look: {}, scene: 'groups',
    fig: "Các nhóm chức, từng phân tử một",
  },
  {
    kicker: '1.1', title: "Vẽ các phân tử hữu cơ", sub: "Lewis, thu gọn và dạng khung",
    body: `
      <p class="lede">Các phân tử hữu cơ quá lớn để vẽ mọi nguyên tử mỗi lần. Các nhà hóa học vẽ bộ khung cacbon và để người đọc tự điền các hiđro.</p>
      <p>Phân tử là pentan-1-ol, ${M.PENTANOL.formula}. Ba cách vẽ nó:</p>
      <ul>
        <li><b>Cấu trúc Lewis</b>: mọi nguyên tử, mọi liên kết, mọi cặp electron tự do.</li>
        <li><b>Công thức thu gọn</b>: ${M.PENTANOL.condensed}. Mỗi cacbon được viết cùng các hiđro của nó, từ trái sang phải.</li>
        <li><b>Cấu trúc dạng khung (đường–liên kết)</b>: một đường zigzag. Mỗi góc và mỗi đầu mút là một cacbon. Các hiđro gắn trên cacbon không được vẽ; mỗi cacbon có bấy nhiêu hiđro cần thiết để đủ bốn liên kết. Các nguyên tử khác C và H, và H gắn trên chúng, luôn được vẽ.</li>
      </ul>
      <p>Đường zigzag không chỉ là một quy ước vẽ: nó là hình dạng thật. Mỗi cacbon có dạng tứ diện, 109.5°, nên một mạch duỗi ra chạy theo đường zigzag, như hình cho thấy khi các quả cầu mờ đi.</p>
      <p><b>Đọc một cấu trúc dạng khung.</b> Một góc có hai đường là một CH<sub>2</sub>, một đầu mút là một CH<sub>3</sub>, ba đường gặp nhau tại một CH, bốn đường tại một C không có hiđro.</p>`,
    cam: { target: [ST.draw, 0.2, 0], az: 0, el: 12, dist: 28 }, lit: 'chain', look: {}, scene: 'draw',
    fig: "Pentan-1-ol, dạng quả cầu và que, và dạng khung",
  },
  {
    kicker: '1.2', title: "Lai hóa và hình dạng", sub: "sp³, sp², sp",
    body: `
      <p class="lede">Cacbon có hai loại obitan hóa trị, 2s và 2p, vậy mà bốn liên kết của metan giống hệt nhau và hướng tới các đỉnh của một tứ diện. Các obitan trộn lẫn: chúng <b>lai hóa</b>.</p>
      <p>Một cacbon có bốn nhóm quanh nó dùng bốn obitan <b>sp³</b>, cách nhau 109.5°. Với ba nhóm, nó dùng ba obitan <b>sp²</b> trong một mặt phẳng, cách nhau 120°, và giữ lại một obitan p vuông góc với mặt phẳng. Với hai nhóm, hai obitan <b>sp</b>, cách nhau 180°, và hai obitan p.</p>
      <p>Các obitan lai hóa xen phủ trực diện để tạo <b>liên kết σ</b>. Các obitan p còn lại trên các nguyên tử kề nhau xen phủ bên để tạo <b>liên kết π</b> (các thùy xanh và đỏ). Một liên kết đôi gồm một σ và một π; một liên kết ba gồm một σ và hai π.</p>
      <table class="data">
        <tr><th>phân tử</th><th>cacbon</th><th>hình dạng, góc</th><th>liên kết C–C</th><th>độ dài (pm)</th><th>năng lượng (kJ/mol)</th></tr>
        ${M.HYB.map(h => `<tr><td>${h.name}</td><td>${h.hyb}</td><td>${h.shape}, ${h.angle}</td><td>${h.bond}</td><td>${h.len}</td><td>${h.E}</td></tr>`).join('')}
      </table>
      <p>Càng nhiều liên kết giữa cùng hai cacbon: càng ngắn và càng bền. Tuy vậy, một liên kết π yếu hơn một liên kết σ: ${H('ethene').E} − ${H('ethane').E} = ${H('ethene').E - H('ethane').E} kJ/mol, ít hơn mức một liên kết σ khác sẽ thêm vào. Các electron π lộ ra ngoài là thứ mà hầu hết các phản ứng của anken tấn công.</p>
      <p>Các cacbon của etan quay tự do quanh liên kết σ của chúng. Quay eten sẽ phá vỡ sự xen phủ π, nên liên kết đôi của nó giữ nó phẳng.</p>`,
    cam: { target: [ST.hyb, 0, 0], az: 14, el: 12, dist: 32 }, lit: 'pi1', look: {}, scene: 'hyb',
    fig: "Liên kết đơn, đôi và ba",
  },
  {
    kicker: '1.3', title: "Điện tích hình thức và cộng hưởng", sub: "những mũi tên cong đầu tiên",
    body: `
      <p class="lede">Một số phân tử không thể vẽ bằng một cấu trúc Lewis. Hai liên kết C–O của axetat dài bằng nhau, ${M.ACETATE_CO.real} pm, nằm giữa một liên kết đơn C–O (${M.ACETATE_CO.single} pm trong một ancol) và một liên kết đôi C=O (${M.ACETATE_CO.double} pm trong một xeton).</p>
      <p><b>Điện tích hình thức</b> kiểm kê các electron:</p>
      <div class="eq">${tex(String.raw`\text{FC} = \text{valence electrons} - \text{lone-pair electrons} - \text{bonds}`)}</div>
      <p>Oxi liên kết đơn trong axetat: 6 − 6 − 1 = ${sgn(M.FC.Osingle)}. Oxi liên kết đôi: 6 − 4 − 2 = ${sgn(M.FC.Odouble)}. Những mẫu đáng biết: cacbon có ba liên kết và không có cặp electron tự do là ${sgn(M.FC.Ccation)} (một cacbocation); nitơ có bốn liên kết là ${sgn(M.FC.Nammonium)}; oxi có một liên kết và ba cặp electron tự do là ${sgn(M.FC.Osingle)}.</p>
      <p><b>Các cấu trúc cộng hưởng</b> chỉ khác nhau ở chỗ các electron nằm đâu; các nguyên tử không di chuyển. Một <b>mũi tên cong</b> cho thấy một cặp electron di chuyển: nó bắt đầu từ một cặp electron tự do hoặc một liên kết và chỉ đến nơi cặp electron cuối cùng nằm. Trong hình, một cặp electron tự do trên oxi phía dưới trở thành một liên kết π, và liên kết π cũ trở thành một cặp electron tự do trên oxi phía trên.</p>
      <p>Ion thật không phải cấu trúc nào trong hai. Nó là <b>lai hóa cộng hưởng</b>: mỗi liên kết C–O là 1½ liên kết, và mỗi oxi mang một nửa điện tích. Trải một điện tích ra nhiều nguyên tử hơn làm giảm năng lượng: cộng hưởng làm bền, một chủ đề của mọi chương tiếp theo.</p>`,
    cam: { target: [ST.res, 0.3, 0], az: 0, el: 8, dist: 18 }, lit: 'arrows', look: {}, scene: 'res',
    fig: "Hai cấu trúc cộng hưởng của axetat",
  },
  {
    kicker: '1.4', title: "Nhóm chức", sub: "phân tử làm gì, và tên của nó",
    body: `
      <p class="lede">Một nhóm chức là một tập hợp nguyên tử hành xử theo cùng một cách dù bộ khung nào mang nó. Học các nhóm chức, và một phân tử bạn chưa từng thấy phần lớn sẽ quen thuộc.</p>
      <table class="data">
        <tr><th>nhóm</th><th>nguyên tử</th><th>ví dụ</th></tr>
        ${M.GROUPS.map(G => `<tr><td>${G.group}</td><td>${G.formula}</td><td>${G.name}</td></tr>`).join('')}
      </table>
      <p>Ba điều cần lưu ý:</p>
      <ul>
        <li><b>Cacbonyl</b>, C=O, có mặt trong năm nhóm: anđehit, xeton, axit cacboxylic, este và amit. Những gì khác gắn trên cacbon cacbonyl quyết định đó là nhóm nào.</li>
        <li>Một <b>ancol</b> có OH trên một cacbon sp³. OH trên vòng benzen là phenol; OH trên cacbon cacbonyl là axit cacboxylic. Mỗi loại hành xử khác nhau.</li>
        <li>Ancol và ankyl halogenua được phân loại theo cacbon của chúng: <b>bậc một</b> (1°, liên kết với một cacbon khác), <b>bậc hai</b> (2°, hai cacbon) hoặc <b>bậc ba</b> (3°, ba cacbon).</li>
      </ul>
      <p>Trong tên IUPAC, nhóm chức quyết định hậu tố: -ol, -al, -on, axit -oic, -oat, -amit, -nitrin, -amin. Etan<b>ol</b>, etan<b>al</b>, propan<b>on</b>.</p>`,
    cam: { target: [ST.groups, 0.3, 0], az: -10, el: 10, dist: 20 }, lit: 'molecule', look: {}, scene: 'groups',
    fig: "Mười hai nhóm chức",
  },
  {
    kicker: '1.5', title: "Lực giữa các phân tử", sub: "vì sao một ancol sôi cao như vậy",
    body: `
      <p class="lede">Năm phân tử này có khối lượng mol gần như bằng nhau, ${B('pentane').M} hoặc ${B('butanol').M} g/mol. Nhiệt độ sôi của chúng chênh nhau hơn ${Math.floor((B('butanol').bp - B('neopentane').bp) / 10) * 10} °C.</p>
      <ul>
        <li><b>Lực phân tán London</b> tác dụng giữa mọi phân tử và tăng theo diện tích tiếp xúc. Pentan (${B('pentane').bp} °C) dài và tiếp xúc với các phân tử bên cạnh dọc theo chiều dài của nó; 2,2-đimetylpropan (${B('neopentane').bp} °C), có cùng công thức, là một quả cầu gọn.</li>
        <li>Lực <b>lưỡng cực–lưỡng cực</b> cộng thêm vào chúng trong các phân tử phân cực. Các liên kết C–O của đietyl ete phân cực, nhưng nó sôi ở ${B('ether').bp} °C, gần pentan: nó không thể tạo liên kết hiđro với chính nó.</li>
        <li><b>Liên kết hiđro</b> hình thành giữa một H trên O, N hoặc F và một cặp electron tự do trên một O, N hoặc F khác. Butan-1-ol, đồng phân của một ete, sôi ở ${B('butanol').bp} °C: cao hơn ${(B('butanol').bp - B('ether').bp).toFixed(1)} °C, chỉ nhờ O–H của nó.</li>
      </ul>
      <p>Cùng các lực đó quyết định độ tan: “chất giống nhau hòa tan nhau.” Các ancol và axit nhỏ trộn lẫn với nước nhờ liên kết hiđro; một đuôi hiđrocacbon dài thì không. Trong một mạch thẳng, mỗi CH<sub>2</sub> thêm vào làm nhiệt độ sôi tăng khoảng 30 °C và làm giảm độ tan trong nước.</p>`,
    cam: { target: [ST.ims, 1.4, 0], az: 0, el: 6, dist: 34 }, lit: 'this', look: {}, scene: 'ims',
    fig: "Nhiệt độ sôi của năm đồng phân và gần đồng phân",
  },
];

export const PLATES = {
  molecule: { text: "Một phân tử nhỏ mang một nhóm chức. Phần còn lại là bộ khung cacbon với các hiđro, hầu như chỉ đi theo.", facts: s => { const G = M.groupNow(M.tOf(s, 'groups')); return [['molecule', G.name], ['group', G.group]]; } },
  group: { text: "Nhóm chức: những nguyên tử có liên kết phân cực hoặc yếu (π), nên là nơi phản ứng xảy ra.", facts: s => { const G = M.groupNow(M.tOf(s, 'groups')); return [['group', G.group], ['atoms', G.formula]]; } },
  chain: { text: "Pentan-1-ol vẽ đầy đủ, rồi dạng khung: các cacbon trở thành các góc và các hiđro trên cacbon không được nói đến.", facts: () => [['formula', M.PENTANOL.formula], ['condensed', M.PENTANOL.condensed], ['carbons', `${M.PENTANOL.C}`]] },
  oh: { text: "Nhóm hiđroxyl. Các dị tố (không phải C hay H), và các hiđro trên chúng, luôn được viết ra.", facts: () => [['group', "ancol, −OH"], ["cacbon mà nó gắn vào", "bậc một (1°)"]] },
  ethane: { text: "Etan: hai cacbon sp³ nối với nhau bằng một liên kết σ. Nhóm metyl bên phải quay tự do quanh nó.", facts: () => [['C–C', `${H('ethane').len} pm, ${H('ethane').E} kJ/mol`], ['angle', H('ethane').angle]] },
  ethene: { text: "Eten: hai cacbon sp², cả sáu nguyên tử nằm trong một mặt phẳng.", facts: () => [['C=C', `${H('ethene').len} pm, ${H('ethene').E} kJ/mol`], ['angle', H('ethene').angle]] },
  ethyne: { text: "Etin: hai cacbon sp nằm trên một đường thẳng.", facts: () => [['C≡C', `${H('ethyne').len} pm, ${H('ethyne').E} kJ/mol`], ['angle', H('ethyne').angle]] },
  pi1: { text: "Liên kết π của eten: một obitan p trên mỗi cacbon, xen phủ bên ở phía trên và phía dưới mặt phẳng phân tử. Xoắn phân tử sẽ kéo chúng rời nhau.", facts: () => [["liên kết σ", '5'], ["Liên kết π", '1']] },
  pi2: { text: "Hai liên kết π của etin, vuông góc với nhau, bao quanh trục C–C trong một hình trụ mật độ electron.", facts: () => [["liên kết σ", '3'], ["Liên kết π", '2']] },
  acetate: { text: "Ion axetat, bazơ liên hợp của axit axetic. Hai oxi của nó tương đương nhau trong ion thật.", facts: s => { const o = M.coOrders(M.tOf(s, 'res')); return [["bậc liên kết C–O", o.map(x => x.toFixed(2)).join(' and ')], ["C–O đo được", `${M.ACETATE_CO.real} pm, cả hai`]]; } },
  charge: { text: "Điện tích −1. Trong mỗi cấu trúc cộng hưởng nó nằm trên oxi liên kết đơn; trong dạng lai hóa nó chia nửa trên mỗi oxi.", facts: () => [["O liên kết đơn", `6 − 6 − 1 = ${sgn(M.FC.Osingle)}`], ["O liên kết đôi", `6 − 4 − 2 = ${sgn(M.FC.Odouble)}`]] },
  arrows: { text: "Hai mũi tên cong: một cặp electron tự do trên oxi mang điện tích trở thành liên kết π C=O, và liên kết π cũ trở thành một cặp electron tự do trên oxi kia. Các nguyên tử đứng yên; chỉ có electron di chuyển.", facts: () => [['tail', "nơi cặp electron bắt đầu: một cặp electron tự do hoặc một liên kết"], ['head', "nơi cặp electron kết thúc"]] },
  bars: { text: "Nhiệt độ sôi thường ở 1 atm. Ba đồng phân C₅H₁₂ chỉ khác nhau về hình dạng; hai chất cuối là đồng phân, C₄H₁₀O.", facts: () => M.BP.map(b => [b.name, `${b.bp} °C`]) },
  this: { text: "Phân tử hiển thị phía trên đồ thị, và nhiệt độ sôi của nó.", facts: s => { const b = M.bpNow(M.tOf(s, 'ims')); return [['molecule', b.name], ["nhiệt độ sôi", `${b.bp} °C`], ['why', b.why]]; } },
  mols: { text: "Lần lượt từng phân tử: phân nhánh, mạch thẳng, phân cực không có O–H, và có O–H.", facts: s => { const b = M.bpNow(M.tOf(s, 'ims')); return [['formula', b.f], ["khối lượng mol", `${b.M} g/mol`]]; } },
};
