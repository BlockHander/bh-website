// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const list = xs => `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`;

export const PAGES = [
  {
    kicker: "Chương 3", title: "Sinh vật sống cần gì", sub: "để sống và lớn lên",
    body: `
      <p class="lede">Cây cối và động vật là <b>sinh vật sống</b>. Chúng cần có những thứ để sống.</p>
      <p>Một cái cây cần ${list(M.PLANT_NEEDS)}.</p>
      <p>Một con vật cần ${list(M.ANIMAL_NEEDS)}.</p>
      <p>Ở đây chú thỏ đi đến cái ao để uống nước.</p>`,
    cam: cam('open', 24, { dy: 1.2 }), lit: 'plant0', look: {}, scene: 'open',
    fig: "Một cái cây và một chú thỏ",
  },
  {
    kicker: "3.1 · Mẫu giáo", title: "Cây cối cần gì", sub: "nước và ánh sáng",
    body: `
      <p class="lede">Một lớp học thử hai cái cây trong ${M.DAYS1} ngày.</p>
      <p>Cả hai đều có ánh sáng. Cả hai bắt đầu cao ${M.START1} cm. Chỉ một cây được tưới nước.</p>
      <table class="data"><tr><th>cây</th><td>có nước</td><td>không có nước</td></tr><tr><th>sau ${M.DAYS1} ngày</th><td>${M.TALL1} cm</td><td>${M.SHORT1} cm, bị rũ xuống</td></tr></table>
      <p>Cây cối cần <b>nước</b> và <b>ánh sáng</b> để lớn. Chúng không ăn thức ăn như chúng ta. Chúng dùng ánh sáng để tự làm ra thức ăn.</p>`,
    cam: cam('plants', 20, { dy: 2.0 }), lit: 'wet1', look: {}, scene: 'plants',
    fig: "Được tưới nước và không được tưới",
  },
  {
    kicker: "3.2 · Mẫu giáo", title: "Động vật cần gì", sub: "thức ăn, nước, không khí và nơi trú ẩn",
    body: `
      <p class="lede">Động vật cần <b>thức ăn</b>. Có con ăn cây cỏ. Có con ăn các con vật khác.</p>
      <p>Chúng cần <b>nước</b> để uống và <b>không khí</b> để thở.</p>
      <p>Nhiều con cần <b>nơi trú ẩn</b>, một chỗ an toàn để nghỉ. Chú thỏ này nghỉ trong một cái hang.</p>`,
    cam: cam('animals', 25, { dy: 0.9 }), lit: 'rabbit2', look: {}, scene: 'animals',
    fig: "Thức ăn, nước và nơi trú ẩn",
  },
  {
    kicker: "3.3 · Mẫu giáo", title: "Sinh vật sống làm đổi thay nơi chúng ở", sub: "rễ đẩy, động vật đào",
    body: `
      <p class="lede">Cây cối và động vật có thể làm thay đổi vùng đất quanh chúng.</p>
      <p>Rễ của một cái cây lớn dần và to ra dưới vỉa hè. Rễ đẩy vỉa hè lên và làm nó nứt.</p>
      <p>Một chú sóc đào hố để giấu hạt. Hải ly gặm cây và xây đập chắn ngang suối.</p>`,
    cam: cam('change', 25, { dy: 1.2, dx: -0.6 }), lit: 'roots3', look: {}, scene: 'change',
    fig: "Rễ cây và một chú sóc đang đào",
  },
  {
    kicker: "3.4 · Mẫu giáo", title: "Một nơi để sống", sub: "nơi các nhu cầu được đáp ứng",
    body: `
      <p class="lede">Động vật sống ở nơi chúng tìm được thứ chúng cần.</p>
      <p>Ở đây Mặt Trời cho cỏ ánh sáng. Cái ao cho nước. Cỏ là thức ăn của chú thỏ.</p>
      <ul class="rules">${M.LINKS4.map(([a, b, w]) => `<li>${a} cho ${b} ${w}</li>`).join('')}</ul>
      <p>Cây cối, động vật và nơi chốn gắn bó với nhau.</p>`,
    cam: cam('system', 28, { dy: 2.0 }), lit: 'links4', look: {}, scene: 'system',
    fig: "Mặt Trời, cỏ, cái ao và chú thỏ",
  },
  {
    kicker: "3.5 · Mẫu giáo", title: "Con người có thể giúp đỡ", sub: "chăm sóc đất, nước và không khí",
    body: `
      <p class="lede">Con người cũng làm thay đổi đất đai. Chúng ta có thể tạo ra những thay đổi có ích.</p>
      <p><b>Tái chế</b> lon, chai và hộp. Chúng được làm thành những thứ mới.</p>
      <p>Hãy trồng cây. Một lớp học trồng ${M.TREES5}. Cây cho động vật nhà ở và thức ăn.</p>
      <p>Hãy dùng ít đi. Tắt nước khi bạn đánh răng.</p>`,
    cam: cam('help', 26, { dy: 1.2, dx: 0.4 }), lit: 'trees5', look: {}, scene: 'help',
    fig: "Tái chế và trồng cây",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  sun0: { text: "Ánh sáng cho cái cây.", facts: () => [['gives', 'light']] },
  plant0: { text: "Một cái cây cần nước, ánh sáng, không khí và chỗ để lớn.", facts: () => M.PLANT_NEEDS.map(n => ['needs', n]) },
  pond0: { text: "Nước cho sinh vật sống.", facts: () => [['gives', 'water']] },
  rabbit0: { text: "Một chú thỏ cần thức ăn, nước, không khí và nơi trú ẩn.", facts: () => M.ANIMAL_NEEDS.map(n => ['needs', n]) },
  sun1: { text: "Cả hai cái cây nhận cùng một lượng ánh sáng.", facts: () => [['light', 'both']] },
  wet1: { text: "Cái cây này được nước và ánh sáng.", facts: s => [['day', `${M.day1(s.c)}`], ['tall', `${M.wet1(s.c)} cm`]] },
  dry1: { text: "Cái cây này có ánh sáng nhưng không có nước.", facts: s => [['day', `${M.day1(s.c)}`], ['tall', `${M.dry1(s.c)} cm`]] },
  grass2: { text: "Cỏ là thức ăn của thỏ.", facts: () => [['need', 'food']] },
  pond2: { text: "Chú thỏ uống nước ở đây.", facts: () => [['need', 'water']] },
  burrow2: { text: "Một chỗ an toàn để nghỉ.", facts: () => [['need', 'shelter']] },
  rabbit2: { text: "Chú thỏ đi đến nơi có thứ nó cần.", facts: s => [['now', M.where2(s.c)]] },
  tree3: { text: "Cái cây mọc cạnh vỉa hè.", facts: () => [['changes', "vỉa hè"]] },
  roots3: { text: "Rễ lớn dần đẩy vỉa hè lên.", facts: s => [['lifted', M.lift3(s.c) > 0.5 ? 'yes' : "một chút"]] },
  squirrel3: { text: "Chú sóc đào để giấu hạt.", facts: () => [['changes', "mặt đất"]] },
  sun4: { text: "Mặt Trời cho cỏ ánh sáng.", facts: () => [['gives', 'light']] },
  grass4: { text: "Cỏ cần ánh sáng và nước. Cỏ là thức ăn.", facts: () => [['gets', "ánh sáng, nước"], ['gives', 'food']] },
  pond4: { text: "Nước cho cỏ và chú thỏ.", facts: () => [['gives', 'water']] },
  rabbit4: { text: "Chú thỏ sống ở nơi nó tìm được thứ nó cần.", facts: () => [['gets', "thức ăn, nước"]] },
  links4: { text: "Mỗi mũi tên cho thấy cái gì đi đến đâu.", facts: s => { const [a, b, w] = M.LINKS4[M.link4(s.c)]; return [['now', `${w}: ${a} đến ${b}`]]; } },
  bin5: { text: "Lon, chai và hộp được làm thành những thứ mới.", facts: s => [["trong thùng", `${M.inBin5(s.c)}`]] },
  trees5: { text: "Cây mới: nhà ở và thức ăn cho động vật.", facts: () => [['planted', `${M.TREES5}`]] },
};
