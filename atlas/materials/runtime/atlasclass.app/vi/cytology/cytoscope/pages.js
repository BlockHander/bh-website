// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');
const nm = m => f(m * 1e9, 0);

export const PAGES = [
  {
    kicker: "Chương 1", title: "Quan sát tế bào", sub: "kính hiển vi, độ phân giải và phân đoạn",
    body: `
      <p class="lede">Hầu như mọi việc tế bào làm đều diễn ra ở quy mô quá nhỏ để thấy được. Trước hết, sinh học tế bào là lịch sử của những dụng cụ giúp con người nhìn thấy.</p>
      <p>Robert Hooke đặt tên “tế bào” cho các ô của lát bần vào năm 1665. Vài năm sau, Antonie van Leeuwenhoek nhìn thấy vi khuẩn sống bằng một thấu kính đơn. Đến năm 1839, Matthias Schleiden và Theodor Schwann kết luận rằng mọi thực vật và động vật đều cấu tạo từ tế bào, và năm 1855 Rudolf Virchow bổ sung rằng mọi tế bào đều đến từ một tế bào khác.</p>
      <p>Chương này nói về cách tế bào được nhìn thấy và được tách ra: các thành phần trong tế bào lớn đến đâu, vì sao kính hiển vi quang học không thể cho thấy thứ gì nhỏ hơn nhiều so với một phần năm micromet, cách các thẻ huỳnh quang làm sáng lên từng loại protein riêng, cách electron vượt qua giới hạn đó, và cách một máy ly tâm phân loại các bộ phận của tế bào bị vỡ theo kích thước.</p>`,
    cam: { target: [ST.scale, 0.3, 0], az: -8, el: 8, dist: 31 }, lit: 'things', look: {}, scene: 'scale',
    fig: "Từ một lớp màng đến một quả trứng",
  },
  {
    kicker: '1.1', title: "Thang kích thước của tế bào", sub: "từ nanomet đến micromet",
    body: `
      <p class="lede">Tế bào và những gì trong nó trải qua năm bậc lũy thừa của mười. Một chiếc thước cho mỗi bậc lũy thừa của mười cùng một độ rộng, tức <b>thang log</b>, là cách duy nhất để đặt chúng cạnh nhau.</p>
      <table class="data">
        <tr><th>vật</th><th>kích thước điển hình</th><th></th></tr>
        ${M.THINGS.map(t => `<tr><td>${t.name}</td><td>${M.fmtSize(t.size)}</td><td>${t.note}</td></tr>`).join('')}
      </table>
      <p>Các đơn vị: 1 milimet (mm) = 1,000 micromet (µm), và 1 µm = 1,000 nanomet (nm). Khoảng ${big(M.RBC_PER_MM)} hồng cầu xếp nối nhau thì dài bằng một milimet.</p>
      <p>Mỗi dụng cụ có một chi tiết nhỏ nhất mà nó phân biệt được, gọi là <b>độ phân giải</b> của nó. Các thanh bên dưới thước cho thấy điều này: mắt thường khoảng ${M.fmtSize(M.LIMITS[0][1])}, kính hiển vi quang học khoảng ${M.fmtSize(M.LIMITS[1][1])}, kính hiển vi điện tử khoảng ${M.fmtSize(M.LIMITS[2][1])} trên một lát cắt sinh học. Vì vậy kính hiển vi quang học cho thấy tế bào, nhân và các bào quan lớn hơn, còn ribosome, màng và virus cần đến electron.</p>
      <p>Hầu hết tế bào nhỏ là có lí do: mọi thứ tế bào lấy vào hoặc thải ra đều đi qua bề mặt của nó, mà thể tích của nó tăng nhanh hơn bề mặt. Vi khuẩn dài vài micromet; hầu hết tế bào động vật rộng từ 10 đến 30 µm.</p>`,
    cam: { target: [ST.scale, 0.3, 0], az: 0, el: 3, dist: 29 }, lit: 'things', look: {}, scene: 'scale',
    fig: "Một thước log của các tế bào",
  },
  {
    kicker: '1.2', title: "Giới hạn của kính hiển vi quang học", sub: "nhiễu xạ và độ phân giải",
    body: `
      <p class="lede">Một thấu kính không thể hội tụ ánh sáng thành một điểm. Ánh sáng đi qua khe tròn của thấu kính bị lan ra do nhiễu xạ, nên mỗi điểm của mẫu vật cho ảnh là một đĩa sáng nhỏ có những vòng mờ bao quanh, một <b>vân Airy</b>.</p>
      <p>Hai điểm chỉ phân biệt được khi các đĩa của chúng không chồng lên nhau quá nhiều. Quy tắc thường dùng, <b>tiêu chuẩn Rayleigh</b>, lấy giới hạn là khi tâm của đĩa này rơi vào vòng tối thứ nhất của đĩa kia:</p>
      <div class="eq">${tex(String.raw`d = \frac{0.61\,\lambda}{\mathrm{NA}}, \qquad \mathrm{NA} = n \sin\theta`)}</div>
      <p>trong đó λ là bước sóng và NA là <b>khẩu độ số</b> của thấu kính: chiết suất <i>n</i> giữa thấu kính và mẫu vật nhân với sin của nửa góc θ của chùm sáng mà thấu kính thu được. Một vật kính ngâm dầu tốt (dầu, <i>n</i> = ${M.RES.oil}) đạt NA = ${M.RES.NA}. Với ánh sáng lục có bước sóng ${nm(M.RES.lambda)} nm:</p>
      <div class="eq">${tex(String.raw`d = \frac{0.61 \times ${nm(M.RES.lambda)}\ \text{nm}}{${M.RES.NA}} \approx ${nm(M.D_LIMIT)}\ \text{nm}`)}</div>
      <p>Một thấu kính khô (không khí, NA ${0.95}) cho ${nm(M.D_DRY)} nm. Trong hình, hai điểm trượt lại gần nhau: tại khoảng cách Rayleigh, ảnh tổng (đỏ) vẫn trũng xuống ${f(M.DIP_RAYLEIGH * 100, 0)}% giữa hai đỉnh của nó; gần hơn nữa, chỗ trũng biến mất và hai điểm được nhìn như một.</p>
      <p>Phóng đại không sửa được điều này. Một hình ảnh lớn hơn của một vết nhòe chỉ là một vết nhòe lớn hơn: “phóng đại rỗng”. Chỉ có bước sóng ngắn hơn hoặc khẩu độ lớn hơn mới làm <i>d</i> nhỏ đi. Các phương pháp siêu phân giải (STED, PALM, STORM, được trao giải Nobel Hóa học năm 2014) vượt qua giới hạn bằng cách bật và tắt các phân tử huỳnh quang để các điểm lân cận không bao giờ sáng cùng lúc.</p>`,
    cam: { target: [ST.res, 0, 0], az: 0, el: 3, dist: 27 }, lit: 'airySum', look: {}, scene: 'res',
    fig: "Hai điểm, phân giải được và không",
  },
  {
    kicker: '1.3', title: "Huỳnh quang", sub: "làm sáng lên một loại phân tử",
    body: `
      <p class="lede">Một phân tử huỳnh quang hấp thụ ánh sáng một màu và, vài nano giây sau, phát ra ánh sáng có bước sóng dài hơn. Chỉ nhìn màu phát ra sẽ cho thấy phân tử đó ở đâu, trên nền tối.</p>
      <p>Protein huỳnh quang lục (GFP), từ loài sứa <i>Aequorea victoria</i>, đã khiến việc này trở nên thông dụng. Gen của nó có thể được ghép vào gen của bất kì protein nào, nên một tế bào sống tự tạo ra bản sao có gắn thẻ của mình. Dạng phổ biến, EGFP, hấp thụ tốt nhất ở ${M.FLUOR.ex} nm (xanh lam) và phát xạ tốt nhất ở ${M.FLUOR.em} nm (lục). Osamu Shimomura, Martin Chalfie và Roger Tsien cùng nhận giải Nobel Hóa học năm 2008 nhờ nó.</p>
      <p>Photon phát ra có năng lượng nhỏ hơn photon hấp thụ, vì một phần bị mất đi khi phân tử hồi phục ở khoảng giữa. Với <i>E</i> = <i>hc</i>/λ và <i>hc</i> = ${M.HC} eV·nm:</p>
      <div class="eq">${tex(String.raw`E_{${M.FLUOR.ex}} = \frac{${M.HC}}{${M.FLUOR.ex}} = ${f(M.eV(M.FLUOR.ex))}\ \text{eV}, \qquad E_{${M.FLUOR.em}} = ${f(M.eV(M.FLUOR.em))}\ \text{eV}`)}</div>
      <p>Khoảng cách ${M.STOKES} nm giữa hai đỉnh là <b>độ dịch chuyển Stokes</b>. Chính nó cho phép kính hiển vi tách hai loại ánh sáng: một khối lọc cho ${M.FILTER.ex.join('–')} nm đi tới mẫu vật và chỉ cho ${M.FILTER.em.join('–')} nm quay về mắt hoặc máy ảnh, qua một gương phản xạ ánh sáng dưới ${M.FILTER.mirror} nm và cho ánh sáng trên đó đi qua.</p>
      <p>Một kính hiển vi <b>đồng tiêu</b> thêm một lỗ kim chặn ánh sáng từ phía trên và phía dưới mặt phẳng tiêu, nên nó có thể chụp các lát cắt quang học qua một tế bào dày và xếp chồng chúng thành ảnh 3D. Các kháng thể mang thuốc nhuộm huỳnh quang (miễn dịch huỳnh quang) đánh dấu protein trong tế bào đã cố định theo cùng cách.</p>`,
    cam: { target: [ST.fluor, 0, 0], az: 0, el: 3, dist: 26 }, lit: 'emit', look: {}, scene: 'fluor',
    fig: "Phổ của GFP và khối lọc",
  },
  {
    kicker: '1.4', title: "Kính hiển vi điện tử", sub: "một bước sóng ngắn hơn",
    body: `
      <p class="lede">Electron cư xử như sóng, với bước sóng de Broglie λ = <i>h</i>/<i>p</i>. Khi được gia tốc qua một hiệu điện thế lớn, bước sóng của chúng ngắn hơn bước sóng ánh sáng hàng nghìn lần.</p>
      <p>Một electron được gia tốc qua hiệu điện thế <i>V</i> có động lượng tính từ động năng <i>eV</i> của nó; ở 100 kV nó chuyển động với tốc độ bằng khoảng một nửa tốc độ ánh sáng, nên phải thêm một số hạng tương đối tính nhỏ:</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{h}{\sqrt{2 m_e e V\left(1 + \frac{eV}{2 m_e c^2}\right)}} = ${f(M.L100 * 1e12)}\ \text{pm at } ${M.EM.kV}\ \text{kV}`)}</div>
      <p>(Nếu không hiệu chỉnh, ${f(M.L100C * 1e12)} pm.) Con số đó ngắn hơn ánh sáng ${nm(M.RES.lambda)} nm khoảng ${big(M.RATIO / 1000)},000 lần. Thấu kính điện tử là các cuộn dây có từ trường làm lệch chùm tia, và chúng kém hoàn hảo hơn thủy tinh nhiều, nên khẩu độ của chúng rất nhỏ. Một kính hiển vi điện tử truyền qua thực tế phân giải được khoảng ${f(M.EM_RES * 1e9, 1)} nm trên một lát cắt sinh học: tốt hơn ánh sáng một nghìn lần, chứ không phải một trăm nghìn lần.</p>
      <table class="data">
        <tr><th>phương pháp</th><th>cho thấy gì</th></tr>
        <tr><td>EM truyền qua (TEM)</td><td>electron đi qua một lát cắt mỏng, dày 50–100 nm, được nhuộm bằng kim loại nặng (osmium, uranium, chì)</td></tr>
        <tr><td>EM quét (SEM)</td><td>electron tán xạ từ một bề mặt phủ kim loại: các bề mặt trông như 3D</td></tr>
        <tr><td>cryo-EM</td><td>các phân tử không nhuộm được đóng băng trong lớp băng mỏng; hàng nghìn ảnh được lấy trung bình thành một bản đồ 3D (giải Nobel 2017)</td></tr>
      </table>
      <p>Cột được giữ trong chân không, vì không khí sẽ làm tán xạ chùm tia, nên mẫu vật phải được cố định hoặc đóng băng: kính hiển vi điện tử không nhìn thấy tế bào sống. Các bản đồ cryo-EM tốt nhất hiện nay đạt khoảng ${f(M.CRYO_RES * 1e10, 1)} Å, đủ để xác định vị trí từng nguyên tử.</p>`,
    cam: { target: [ST.em, 0, 0], az: -14, el: 6, dist: 24 }, lit: 'beam', look: {}, scene: 'em',
    fig: "Một kính hiển vi điện tử truyền qua",
  },
  {
    kicker: '1.5', title: "Tách tế bào ra từng phần", sub: "ly tâm phân đoạn",
    body: `
      <p class="lede">Để biết một bào quan làm gì, hãy tinh sạch nó. Tế bào được phá vỡ (đồng nhất hóa) trong một dung dịch đường có đệm, và một máy ly tâm phân loại các mảnh theo tốc độ chìm của chúng.</p>
      <p>Một rôto quay đẩy chất trong ống ra phía ngoài như thể trọng lực mạnh hơn hàng nghìn lần. <b>Lực ly tâm tương đối</b> là ω²<i>r</i>/<i>g</i>. Với <i>r</i> tính bằng centimet và tốc độ tính bằng vòng mỗi phút:</p>
      <div class="eq">${tex(String.raw`\text{RCF} = 1.118 \times 10^{-5}\; r\,(\text{rpm})^2 = 1.118\times10^{-5} \times ${M.SPIN.r} \times ${big(M.SPIN.rpm)}^2 = ${big(M.RCF)} \times g`)}</div>
      <p>Các hạt lớn, đặc đến đáy trước. <b>Ly tâm phân đoạn</b> quay dịch đồng nhất, rót phần chất lỏng bên trên cặn (dịch nổi) ra, rồi quay phần đó mạnh hơn và lâu hơn:</p>
      <table class="data">
        <tr><th>lần quay</th><th>thời gian</th><th>cặn</th></tr>
        ${M.STEPS.map(s => `<tr><td>${big(s.g)} × <i>g</i></td><td>${s.time}</td><td>${s.pellet}</td></tr>`).join('')}
      </table>
      <p>Mỗi cặn chỉ được làm giàu, chưa tinh khiết. Một bước tiếp theo, <b>ly tâm građien mật độ</b>, đặt mẫu thành lớp trên một građien sucrose và quay cho đến khi mỗi hạt lắng ở chỗ dung dịch có mật độ bằng mật độ của nó. Albert Claude, Christian de Duve và George Palade cùng nhận giải Nobel năm 1974 vì phân đoạn tế bào theo cách này và bằng kính hiển vi điện tử; de Duve tìm ra lysosome và peroxisome, Palade tìm ra con đường của các protein tiết.</p>
      <p>Tốc độ chìm của một hạt, chia cho gia tốc, là <b>hệ số lắng</b> của nó tính bằng svedberg (S, 10<sup>−13</sup> s): một ribosome nhân thực là 80S, các tiểu đơn vị của nó là 60S và 40S. Các giá trị S không cộng được, vì tốc độ chìm phụ thuộc cả hình dạng lẫn khối lượng.</p>`,
    cam: { target: [ST.spin, 0, 0], az: 0, el: 3, dist: 29 }, lit: 'tubes', look: {}, scene: 'spin',
    fig: "Bốn lần quay, bốn cặn",
  },
];

export const PLATES = {
  ruler: { text: "Một thang log: mỗi bước được ghi nhãn gấp mười lần bước trước, nên một nanomet và một milimet vừa trên cùng một thước.", facts: () => [["đầu bên trái", "1 nm"], ["đầu bên phải", "1 mm "], ['span', "một triệu lần"]] },
  things: { text: "Mỗi vật nằm ở kích thước điển hình của nó; mũi tên đi qua chúng theo thứ tự, nhỏ nhất trước.", facts: s => { const t = M.THINGS[M.thingAt(s.c)]; return [["trong tầm nhìn", t.name.replace(/<[^>]+>/g, '')], ['size', M.fmtSize(t.size)], ['note', t.note]]; } },
  limits: { text: "Mỗi thanh chạy từ chi tiết nhỏ nhất mà một dụng cụ phân biệt được cho đến một milimet: những gì nó có thể cho thấy.", facts: () => M.LIMITS.map(([n, m]) => [n, M.fmtSize(m)]) },
  airyA: { text: "Mỗi điểm cho ảnh là một vân Airy: một đĩa ở giữa và các vòng mờ. Vòng tối thứ nhất của nó cách một khoảng Rayleigh.", facts: s => [['separation', `${f(M.sepAt(s.c))} khoảng Rayleigh`], ["Khoảng cách Rayleigh", `${nm(M.D_LIMIT)} nm (λ ${nm(M.RES.lambda)} nm, NA ${M.RES.NA})`]] },
  airySum: { text: "Hai ảnh cộng lại. Khi còn chỗ trũng giữa hai đỉnh thì hai điểm phân giải được; gần hơn khoảng Rayleigh thì chỗ trũng bị lấp đầy.", facts: s => [['dip', `${f(M.dip(M.sepAt(s.c)) * 100, 0)}%`], ["độ trũng tại giới hạn", `${f(M.DIP_RAYLEIGH * 100, 0)}%`]] },
  excite: { text: "EGFP hấp thụ mạnh đến mức nào ở mỗi bước sóng, cực đại ở vùng xanh lam.", facts: () => [['peak', `${M.FLUOR.ex} nm`], ["năng lượng photon", `${f(M.eV(M.FLUOR.ex))} eV`]] },
  emit: { text: "Ánh sáng EGFP phát lại, ở bước sóng dài hơn và năng lượng thấp hơn.", facts: () => [['peak', `${M.FLUOR.em} nm`], ["năng lượng photon", `${f(M.eV(M.FLUOR.em))} eV`], ["Độ dịch chuyển Stokes", `${M.STOKES} nm`]] },
  filters: { text: "Bộ lọc kích thích cho dải xanh lam đến tế bào; bộ lọc phát xạ chỉ cho dải lục đến máy ảnh.", facts: () => [['in', `${M.FILTER.ex.join('–')} nm`], ['out', `${M.FILTER.em.join('–')} nm`]] },
  gfp: { text: "GFP: một cái lon gồm mười một sợi β với nhóm mang màu phát sáng của nó, hình thành từ ba amino acid của chính nó, ở bên trong.", facts: () => [['from', "Aequorea victoria"], ['size', "238 amino acid"]] },
  gun: { text: "Một cathode được nung nóng hoặc phát xạ trường giải phóng electron; anode gia tốc chúng qua 100 kV.", facts: () => [['wavelength', `${f(M.L100 * 1e12)} pm`], ["so với ánh sáng lục", `ngắn hơn ${big(M.RATIO)} ×`]] },
  lenses: { text: "Các cuộn dây có từ trường hội tụ chùm tia: thấu kính tụ quang lên mẫu vật, vật kính và thấu kính chiếu thành ảnh phóng đại.", facts: () => [['resolution', `≈ ${f(M.EM_RES * 1e9, 1)} nm trên một lát cắt`]] },
  specimen: { text: "Một lát cắt đã cố định, được đúc, đủ mỏng để electron đi qua, nhuộm bằng kim loại nặng làm chúng tán xạ.", facts: () => [['thickness', "50–100 nm"], ['stains', "osmium, uranium, chì"]] },
  screen: { text: "Chỗ nào thiếu các electron tán xạ thì ảnh tối: ảnh âm bản của chất nhuộm.", facts: () => [['detector', "màn huỳnh quang hoặc máy ảnh"]] },
  beam: { text: "Các electron đang bay, được mỗi thấu kính hội tụ; cột ở trong chân không để không khí không làm chúng tán xạ.", facts: () => [['voltage', `${M.EM.kV} kV`], ['speed', "khoảng một nửa tốc độ ánh sáng"]] },
  rotor: { text: "Rôto văng các ống ra ngoài; chất trong ống chịu ω²r/g lần trọng lực, và cặn dồn lại ở đầu ngoài.", facts: () => [['radius', `${M.SPIN.r} cm`], ['speed', `${big(M.SPIN.rpm)} rpm`], ['RCF', `${big(M.RCF)} × g`]] },
  tubes: { text: "Dịch nổi của mỗi lần quay chuyển sang lần quay mạnh hơn, lâu hơn; mỗi cặn chứa các hạt nhỏ hơn cặn trước.", facts: s => { const st = M.STEPS[M.stepAt(s.c)]; return [['spin', `${big(st.g)} × g, ${st.time}`], ['pellet', st.pellet]]; } },
};
