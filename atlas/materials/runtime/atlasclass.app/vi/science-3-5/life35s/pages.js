// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const arrowList = l => l.join(' → ');

export const PAGES = [
  {
    kicker: "Chương 2", title: "Vòng đời và các đặc điểm", sub: "sinh vật lớn lên, di truyền và sống sót như thế nào",
    body: `
      <p class="lede">Mọi sinh vật đều được sinh ra, lớn lên, sinh con và chết đi. Vòng đó gọi là <b>vòng đời</b> của nó.</p>
      <p>Sinh vật cũng nhận các <b>đặc điểm</b> từ bố mẹ, và một số đặc điểm giúp chúng sống sót ở nơi chúng sống. Chương này bắt đầu với một con bướm đi hết vòng đời của nó.</p>`,
    cam: { target: [ST.cycle, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'now1', look: {}, scene: 'cycle',
    fig: "Vòng đời của bướm",
  },
  {
    kicker: "2.1 · Lớp 3", title: "Vòng đời", sub: "sinh ra, lớn lên, sinh sản, chết đi",
    body: `
      <p class="lede">Đời của một con bướm có ${M.BUTTERFLY.length} giai đoạn: ${arrowList(M.BUTTERFLY)}.</p>
      <ul class="rules">
        <li><b>Trứng:</b> bướm trưởng thành đẻ trứng trên một chiếc lá.</li>
        <li><b>Sâu bướm</b> (ấu trùng): nó nở ra, ăn lá và lớn rất nhanh.</li>
        <li><b>Nhộng</b>: bên trong, cơ thể nó biến đổi thành một con bướm.</li>
        <li><b>Bướm trưởng thành:</b> bướm bay, kết đôi và đẻ trứng. Vòng đời lại bắt đầu.</li>
      </ul>
      <p>Các sinh vật khác có những giai đoạn khác, nhưng vòng đời nào cũng có sinh ra, lớn lên, sinh sản và chết đi.</p>
      ${rows(['frog', "cây đậu"], M.FROG.map((f, i) => [f, M.BEAN[i]]))}`,
    cam: { target: [ST.cycle, 0, 0], az: 14, el: 10, dist: 36 }, lit: 'pupa1', look: {}, scene: 'cycle',
    fig: "Bốn giai đoạn, cứ thế lặp lại",
  },
  {
    kicker: "2.2 · Lớp 3", title: "Đặc điểm từ bố mẹ", sub: "giống nhau, nhưng không y hệt",
    body: `
      <p class="lede">Một <b>đặc điểm</b> là điều gì đó về một sinh vật, như màu lông, màu mắt hay hình dạng của chiếc lá.</p>
      <p>Nhiều đặc điểm được <b>di truyền</b>: chúng truyền từ bố mẹ sang con. Trong hình, một mèo mẹ lông xám và một mèo bố lông trắng có ${M.KITTENS} mèo con. Một số mèo con có lông xám như mẹ, và một số có lông trắng như bố.</p>
      <p>Con trông giống bố mẹ, nhưng không giống hệt. Anh chị em với nhau cũng khác nhau. Những điểm khác nhau này gọi là <b>biến dị</b>.</p>
      <p>Có những điều là do học mà biết, không phải do di truyền. Mèo học được chỗ để bát ăn; người học đi xe đạp.</p>`,
    cam: { target: [ST.traits, 1.2, 0], az: -10, el: 16, dist: 26 }, lit: 'lines2', look: {}, scene: 'traits',
    fig: "Một gia đình mèo",
  },
  {
    kicker: "2.3 · Lớp 3", title: "Đặc điểm và môi trường", sub: "nơi bạn sống cũng làm bạn thay đổi",
    body: `
      <p class="lede"><b>Môi trường</b> có thể làm thay đổi các đặc điểm của một sinh vật.</p>
      <p>Hai hạt đậu lấy từ cùng một gói. Cả hai đặt ở cùng một cửa sổ nhiều nắng, trong cùng loại đất. Một hạt được tưới nước mỗi ngày; hạt kia gần như không được tưới. Sau ${M.WEEKS} tuần (kết quả giả định):</p>
      ${rows(['plant', 'height'], [["tưới nước mỗi ngày", `${M.WET_CM} cm`], ["gần như không được tưới", `${M.DRY_CM} cm`]])}
      <p>Cây được tưới nước cao hơn ${M.GAP_CM} cm. Chỉ có nước là khác nhau, nên nước đã tạo ra sự khác biệt.</p>
      <p>Động vật cũng thay đổi. Một chú chó ăn quá nhiều và không chạy nhảy sẽ béo lên. Một cây thiếu ánh sáng sẽ mọc gầy và nhợt nhạt.</p>`,
    cam: { target: [ST.plants, 3.6, 0], az: 8, el: 8, dist: 28 }, lit: 'wet3', look: {}, scene: 'plants',
    fig: "Hai cây đậu, một cây được tưới nước",
  },
  {
    kicker: "2.4 · Lớp 3", title: "Sống theo đàn", sub: "ở cùng nhau thì an toàn và mạnh hơn",
    body: `
      <p class="lede">Một số động vật sống theo <b>đàn</b>. Ở trong đàn giúp chúng sống sót.</p>
      <ul class="rules">
        <li><b>Giữ an toàn:</b> một đàn cá bơi cùng nhau. Kẻ săn mồi khó chọn ra riêng một con cá, và nhiều đôi mắt cùng canh chừng nguy hiểm.</li>
        <li><b>Tìm thức ăn:</b> chó sói đi săn theo bầy, nên chúng bắt được những con vật to hơn một con sói có thể bắt.</li>
        <li><b>Chia sẻ công việc:</b> trong một tổ kiến hay một tổ ong, mỗi con côn trùng có một việc riêng.</li>
        <li><b>Giữ ấm:</b> chim cánh cụt túm tụm sát nhau trong cái lạnh.</li>
      </ul>`,
    cam: { target: [ST.school + 1.5, 0.6, 0], az: 0, el: 34, dist: 34 }, lit: 'school4', look: {}, scene: 'school',
    fig: "Một đàn cá và một kẻ săn mồi",
  },
  {
    kicker: "2.5 · Lớp 3", title: "Những điểm khác biệt giúp sống sót", sub: "biến dị có thể là một lợi thế",
    body: `
      <p class="lede">Các sinh vật cùng loài không giống hệt nhau. Đôi khi một điểm khác biệt giúp một con sống sót.</p>
      <p>Bướm đêm đậu trên một cái cây có vỏ sẫm màu. Chim ăn những con bướm đêm mà chúng nhìn thấy. Đầu một mùa hè có ${M.MOTHS.dark} bướm đêm sẫm màu và ${M.MOTHS.light} bướm đêm sáng màu (số liệu giả định). Đến cuối mùa:</p>
      ${rows(['moths', 'start', 'end'], [['dark', M.MOTHS.dark, M.LEFT.dark], ['light', M.MOTHS.light, M.LEFT.light]])}
      <p>Bướm đêm sẫm màu hòa lẫn vào vỏ cây. Đây là <b>sự ngụy trang</b>, nên nhiều con trong số chúng sống sót hơn và đẻ trứng.</p>
      <p>Những điểm khác biệt có lợi khác: một cây có gai dài hơn ít bị ăn hơn; một con thỏ chạy nhanh hơn trốn thoát thường xuyên hơn.</p>`,
    cam: { target: [ST.moths, 4.2, 0], az: 12, el: 8, dist: 38 }, lit: 'count5', look: {}, scene: 'moths',
    fig: "Bướm đêm trên vỏ cây sẫm màu",
  },
  {
    kicker: "2.6 · Lớp 3", title: "Hóa thạch và môi trường sống thay đổi", sub: "manh mối về quá khứ, và điều xảy ra khi một nơi thay đổi",
    body: `
      <p class="lede">Một <b>hóa thạch</b> là phần còn lại của một sinh vật từ rất xa xưa, được giữ lại trong đá.</p>
      <p>Hóa thạch cho ta biết các nơi đã từng như thế nào. Vỏ sò trong đá của một ngọn đồi khô cho thấy ngày xưa biển đã phủ lên nó. Cây hóa thạch tìm thấy ở Nam Cực cho thấy nơi đó từng đủ ấm để có rừng.</p>
      <p>Trong bất kì môi trường sống nào, một số sinh vật sống tốt, một số sống kém hơn, và một số không thể sống sót. Ở một sa mạc nóng và khô:</p>
      ${rows(["sinh vật", "ở sa mạc"], M.DESERT.map(([a, b]) => [a, b]))}
      <p>Khi một môi trường sống thay đổi, như một cái ao cạn nước, một số sinh vật bỏ đi, một số chết, và những loài mới đến sống.</p>`,
    cam: { target: [ST.fossils, 2.4, 0], az: -14, el: 12, dist: 34 }, lit: 'shells6', look: {}, scene: 'fossils',
    fig: "Vỏ sò trong một ngọn đồi khô",
  },
];

export const PLATES = {
  ring1: { text: "Vòng đời: bốn giai đoạn, rồi lại bắt đầu từ đầu.", facts: () => [['stages', String(M.BUTTERFLY.length)]] },
  egg1: { text: "Một quả trứng, được đẻ trên chiếc lá mà sâu bướm con có thể ăn.", facts: () => [['stage', "1 trên 4"]] },
  larva1: { text: "Sâu bướm, hay ấu trùng: nó ăn và lớn lên.", facts: () => [['stage', "2 trên 4"]] },
  pupa1: { text: "Nhộng: bên trong, cơ thể được tạo lại thành một con bướm.", facts: () => [['stage', "3 trên 4"]] },
  adult1: { text: "Bướm trưởng thành: nó kết đôi và đẻ trứng.", facts: () => [['stage', "4 trên 4"]] },
  now1: { text: "Chấm đỏ đi quanh vòng đời, từng giai đoạn một.", facts: s => [["giai đoạn hiện tại", M.BUTTERFLY[M.stageAt(s.c)]]] },
  floor2: { text: "Sàn nhà nơi gia đình mèo ngồi.", facts: () => [] },
  parents2: { text: "Bố mẹ: một mèo mẹ lông xám và một mèo bố lông trắng.", facts: () => [] },
  kittens2: { text: `${M.KITTENS} mèo con. Mỗi con giống một trong hai bố mẹ về màu lông, và mỗi con hơi khác nhau về kích thước.`, facts: s => [["số mèo con tính đến nay", String(M.kitShown(s.c))]] },
  lines2: { text: "Các đường màu đỏ cho thấy mỗi mèo con nhận màu lông từ bố hay mẹ.", facts: () => [["mèo con lông xám", String(M.KIT_FUR.filter(p => p === 'dark').length)], ["mèo con lông trắng", String(M.KIT_FUR.filter(p => p === 'paper').length)]] },
  table3: { text: "Một bệ cửa sổ nhiều nắng: cả hai cây nhận cùng một lượng ánh sáng.", facts: () => [] },
  wet3: { text: "Cây được tưới nước mỗi ngày (kết quả giả định).", facts: s => [['week', String(M.weekAt(s.c))], ['height', `${Math.round(M.grow(s.c) * M.WET_CM)} cm`]] },
  dry3: { text: "Cây gần như không được tưới (kết quả giả định).", facts: s => [['week', String(M.weekAt(s.c))], ['height', `${Math.round(M.grow(s.c) * M.DRY_CM)} cm`]] },
  water3: { text: "Nước: điều duy nhất khác nhau.", facts: () => [] },
  sea4: { text: "Mặt nước rộng, không có chỗ nào để trốn.", facts: () => [] },
  school4: { text: "Một đàn cá bơi như một. Kẻ săn mồi không thể chọn ra riêng một con cá.", facts: () => [['fish', String(M.FISH)]] },
  hunter4: { text: "Một con cá lớn đang săn mồi. Nó đến gần, rồi bỏ cuộc.", facts: () => [] },
  tree5: { text: "Một cái cây có vỏ sẫm màu, nơi bướm đêm đậu.", facts: () => [] },
  dark5: { text: "Bướm đêm sẫm màu: chim khó nhìn thấy trên vỏ cây sẫm màu.", facts: s => [['left', `${M.alive('dark', s.c)} of ${M.MOTHS.dark}`]] },
  light5: { text: "Bướm đêm sáng màu: chim dễ phát hiện.", facts: s => [['left', `${M.alive('light', s.c)} of ${M.MOTHS.light}`]] },
  count5: { text: "Số bướm đêm còn lại khi mùa hè trôi qua (số liệu giả định).", facts: s => [['dark', String(M.alive('dark', s.c))], ['light', String(M.alive('light', s.c))]] },
  rock6: { text: "Các lớp đá. Các lớp thấp nhất là già nhất.", facts: () => [] },
  shells6: { text: "Vỏ sò hóa thạch. Chúng cho thấy nơi này từng ở dưới biển.", facts: () => [] },
  sea6: { text: "Biển đã phủ lên nơi này từ rất xa xưa.", facts: () => [] },
  land6: { text: "Ngày nay nơi này là đất liền khô ráo, có cỏ mọc trên mặt.", facts: () => [] },
};
