// Economics, page by page: text on the left; for the figure the camera, the one lit thing and which scene's readout
// shows. Every number comes from model.js; the people and prices are made up.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (k, dist = 40, el = 36) => ({ target: [ST[k], 0.7, 0.2], az: 0, el, dist: dist * 0.72 });

export const PAGES = [
  {
    kicker: "Chương 7", title: "Kinh tế học", sub: "người sản xuất, người tiêu dùng, lựa chọn và trao đổi",
    body: `
      <p class="lede"><b>Kinh tế học</b> nói về cách con người dùng những gì họ có để có được những gì họ cần và muốn.</p>
      <p>Trên con phố này, một người thợ làm bánh làm bánh mì và bán với giá $${M.PRICE} một ổ. Khách xếp hàng, trả tiền và mang một ổ bánh về nhà. Ở cửa bên cạnh, một thợ cắt tóc cắt tóc.</p>
      <p>Mỗi ngày, mọi người quyết định làm gì, mua gì và dành dụm gì. Chương này xem xét những lựa chọn đó.</p>`,
    cam: cam('market', 44), lit: 'bakery', look: {}, scene: 'market',
    fig: "Một con phố chợ",
  },
  {
    kicker: "7.1 · Lớp 3", title: "Hàng hóa và dịch vụ", sub: "người sản xuất làm ra chúng; người tiêu dùng sử dụng chúng",
    body: `
      <p class="lede">Một <b>hàng hóa</b> là một thứ bạn có thể chạm vào, như một ổ bánh mì. Một <b>dịch vụ</b> là công việc ai đó làm cho bạn, như cắt tóc.</p>
      <ul class="rules">
        <li>Một <b>người sản xuất</b> làm ra hàng hóa hoặc cung cấp dịch vụ: người thợ làm bánh, người thợ cắt tóc.</li>
        <li>Một <b>người tiêu dùng</b> mua và sử dụng chúng: các khách hàng.</li>
      </ul>
      <p>Hầu hết mọi người là cả hai. Người thợ làm bánh là người sản xuất khi làm việc, và là người tiêu dùng ở tiệm cắt tóc.</p>`,
    cam: cam('market', 44), lit: 'barber', look: {}, scene: 'market',
    fig: "Một hàng hóa và một dịch vụ",
  },
  {
    kicker: "7.2 · Lớp 3", title: "Tài nguyên", sub: "những gì cần để làm ra một thứ",
    body: `
      <p class="lede">Để làm ra một hàng hóa hoặc cung cấp một dịch vụ, người sản xuất dùng <b>tài nguyên</b>. Có ba loại:</p>
      ${rows(['kind', "nó là gì", "làm một cái bàn"], M.RESOURCES)}
      <p>Hình đi theo một khúc gỗ từ khu rừng, qua xưởng, đến một cái bàn hoàn chỉnh.</p>`,
    cam: cam('res', 42), lit: 'human', look: {}, scene: 'res',
    fig: "Từ cây đến bàn",
  },
  {
    kicker: "7.3 · Lớp 3", title: "Sự khan hiếm và những lựa chọn", sub: "bạn không thể có tất cả mọi thứ",
    body: `
      <p class="lede">Con người muốn nhiều thứ hơn những gì họ có thể có. Tiền, thời gian và tài nguyên đều có hạn. Điều này gọi là <b>sự khan hiếm</b>.</p>
      <p>Vì vậy con người phải đưa ra <b>lựa chọn</b>. Maya có $${M.MONEY}. Một quyển sách giá $${M.BOOK} và một con diều giá $${M.KITE}. Bạn ấy mua được một thứ, không phải cả hai.</p>
      <p>Bạn ấy chọn quyển sách. Con diều là thứ bạn ấy từ bỏ: đó là <b>chi phí cơ hội</b> của bạn ấy, thứ tốt nhất tiếp theo mà bạn từ bỏ khi bạn chọn.</p>`,
    cam: cam('choice', 34, 34), lit: 'kite', look: {}, scene: 'choice',
    fig: "Một lựa chọn, và thứ bị từ bỏ",
  },
  {
    kicker: "7.4 · Lớp 4", title: "Chuyên môn hóa và trao đổi", sub: "làm việc bạn giỏi nhất, rồi đổi cho nhau",
    body: `
      <p class="lede">Ana và Ben làm vòng tay và thiệp. Mỗi bạn làm nhanh hơn ở một việc:</p>
      ${rows(["trong một giờ", 'bracelets', 'cards'], [["Ana", M.ANA.bracelets, M.ANA.cards], ["Ben", M.BEN.bracelets, M.BEN.cards]])}
      <p>Nếu mỗi bạn dành nửa giờ cho mỗi việc, cả hai cùng làm được ${M.HALF.bracelets} vòng tay và ${M.HALF.cards} thiệp.</p>
      <p>Nếu mỗi bạn dành cả giờ cho việc mình giỏi nhất, họ làm được ${M.SPEC.bracelets} vòng tay và ${M.SPEC.cards} thiệp. Rồi họ <b>trao đổi</b>: ${M.TRADE} vòng tay lấy ${M.TRADE} thiệp. Cả hai đều có nhiều hơn.</p>
      <p>Làm tốt một công việc gọi là <b>chuyên môn hóa</b>. Các vùng và các quốc gia cũng chuyên môn hóa và trao đổi.</p>`,
    cam: cam('trade', 38), lit: 'bracelets', look: {}, scene: 'trade',
    fig: "Chuyên môn hóa, rồi trao đổi",
  },
  {
    kicker: "7.5 · Lớp 4", title: "Tiền và tiết kiệm", sub: "trao đổi dễ hơn, và để dành cho sau này",
    body: `
      <p class="lede">Ngày xưa, con người <b>đổi chác</b>: họ đổi hàng hóa lấy hàng hóa. Nhưng một người thợ làm bánh muốn có giày phải tìm một người thợ giày muốn có bánh mì.</p>
      <p><b>Tiền</b> làm việc trao đổi dễ hơn. Ai cũng chấp nhận nó, nên bạn có thể bán cho người này và mua từ người khác.</p>
      <p>Tiền bạn chưa tiêu bây giờ là <b>tiền tiết kiệm</b>. Nếu bạn để dành $${M.WEEKLY} mỗi tuần trong ${M.WEEKS} tuần, bạn có ${M.WEEKS} × $${M.WEEKLY} = $${M.SAVED}.</p>
      <p>Một <b>ngân hàng</b> giữ tiền tiết kiệm an toàn. Nó trả thêm một ít, gọi là <b>lãi suất</b>, và cho người dân và doanh nghiệp vay tiền.</p>`,
    cam: cam('money', 32, 30), lit: 'saved', look: {}, scene: 'money',
    fig: "Tiết kiệm từng tuần",
  },
];

const c = s => s.c;
export const PLATES = {
  street: { text: "Một con phố có nhiều cửa hàng: người sản xuất bán cho người tiêu dùng.", facts: () => [['shops', '2']] },
  bakery: { text: "Tiệm bánh làm ra một hàng hóa: bánh mì.", facts: s => [['price', `$${M.PRICE} một ổ`], ['sold', `${M.sold(c(s))} of ${M.BUYERS}`], ["tiền thu vào", `$${M.PRICE * M.sold(c(s))}`]] },
  barber: { text: "Thợ cắt tóc cung cấp một dịch vụ: cắt tóc.", facts: () => [['kind', 'service']] },
  workshop: { text: "Một xưởng nơi những cái bàn được làm ra.", facts: () => [["các loại tài nguyên", String(M.RESOURCES.length)]] },
  natural: { text: "Tài nguyên thiên nhiên đến từ thiên nhiên: cây, nước, đất.", facts: () => [['here', "những cái cây"]] },
  human: { text: "Tài nguyên con người là công sức và kỹ năng của con người.", facts: () => [['here', "người thợ mộc"]] },
  capital: { text: "Tài nguyên vốn là những thứ được làm ra để làm ra những thứ khác: công cụ, máy móc, nhà xưởng.", facts: () => [['here', "cái cưa và xưởng"]] },
  table: { text: "Hàng hóa do các tài nguyên làm ra.", facts: s => [['made', `${Math.round(100 * M.made(c(s)))}%`]] },
  wallet: { text: `Tiền của Maya: $${M.MONEY}.`, facts: () => [['money', `$${M.MONEY}`]] },
  book: { text: "Quyển sách: thứ bạn ấy đã chọn.", facts: () => [['price', `$${M.BOOK}`]] },
  kite: { text: "Con diều: lựa chọn tốt nhất tiếp theo, bị từ bỏ. Đó là chi phí cơ hội.", facts: () => [['price', `$${M.KITE}`]] },
  tables: { text: "Ana và Ben, mỗi bạn làm thứ mình làm giỏi nhất.", facts: () => [["Ana, một giờ", `${M.ANA.bracelets} vòng tay hoặc ${M.ANA.cards} thiệp`], ["Ben, một giờ", `${M.BEN.bracelets} vòng tay hoặc ${M.BEN.cards} thiệp`]] },
  bracelets: { text: `Ana dành một giờ làm vòng tay: ${M.SPEC.bracelets}. Bạn ấy đổi ${M.TRADE} cho Ben.`, facts: () => [['made', String(M.SPEC.bracelets)], ['traded', String(M.TRADE)]] },
  cards: { text: `Ben dành một giờ làm thiệp: ${M.SPEC.cards}. Bạn ấy đổi ${M.TRADE} cho Ana.`, facts: () => [['made', String(M.SPEC.cards)], ['traded', String(M.TRADE)]] },
  jar: { text: "Một lọ tiết kiệm.", facts: () => [["mỗi tuần", `$${M.WEEKLY}`]] },
  saved: { text: "Số tiền đã tiết kiệm được đến nay.", facts: s => [['week', String(M.week(c(s)))], ['saved', `$${M.week(c(s)) * M.WEEKLY}`]] },
  bank: { text: "Ngân hàng giữ tiền an toàn, trả lãi cho tiền tiết kiệm và cho vay.", facts: () => [['pays', 'interest']] },
};
