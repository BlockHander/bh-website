// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const cap = s => s[0].toUpperCase() + s.slice(1);
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Chương 10", title: "Các quyển của Trái Đất và nước", sub: "đất, nước, không khí và sự sống cùng nhau",
    body: `
      <p class="lede">Trái Đất có bốn phần lớn, gọi là các <b>quyển</b>: đất liền, nước, không khí và sinh vật.</p>
      <p>Chúng không tách rời nhau. Mưa rơi từ không khí xuống đất liền. Cây mọc trong đất và uống nước. Cá bơi trong đại dương. Mỗi quyển luôn làm thay đổi các quyển khác.</p>`,
    cam: { target: [ST.spheres, 1.2, 0], az: -10, el: 12, dist: 46 }, lit: 'hydro1', look: {}, scene: 'spheres',
    fig: "Một lát cắt của Trái Đất",
  },
  {
    kicker: "10.1 · Lớp 5", title: "Bốn quyển của Trái Đất", sub: "đá, nước, không khí và sự sống",
    body: `
      <p class="lede">Các nhà khoa học chia Trái Đất thành bốn quyển:</p>
      ${rows(['sphere', "nó là gì"], M.SPHERES.map(([n, d]) => [`<b>${cap(n)}</b>`, d]))}
      <p>Một đám mây là một phần của thủy quyển, vì nó được tạo nên từ những giọt nước nhỏ li ti. Một cái cây là một phần của sinh quyển. Đất nơi nó mọc là một phần của địa quyển.</p>`,
    cam: { target: [ST.spheres, 1.2, 0], az: 14, el: 14, dist: 44 }, lit: 'geo1', look: {}, scene: 'spheres',
    fig: "Bốn quyển",
  },
  {
    kicker: "10.2 · Lớp 5", title: "Các quyển cùng hoạt động với nhau", sub: "mỗi quyển làm thay đổi các quyển khác",
    body: `
      <p class="lede">Các quyển tác động lên nhau. Đây là một số cách:</p>
      <ul class="rules">${M.LINKS.map(([a, b, d]) => `<li><b>${cap(a)} và ${b}:</b> ${d}.</li>`).join('')}</ul>
      <p>Trong hình, mưa chảy xuống đồi và cuốn cát (màu đỏ) xuống chân đồi, nơi nó chất thành đống. Rễ của một cái cây mọc vào một khe nứt và từ từ làm một hòn đá vỡ làm đôi.</p>`,
    cam: { target: [ST.interact - 1, 2, 0], az: 8, el: 12, dist: 42 }, lit: 'sand2', look: {}, scene: 'interact',
    fig: "Mưa, cát và một cái rễ",
  },
  {
    kicker: "10.3 · Lớp 5", title: "Nước của Trái Đất ở đâu", sub: "hầu như tất cả đều mặn",
    body: `
      <p class="lede">Khoảng ${M.SALTY_PCT}% nước của Trái Đất là nước mặn. Chỉ ${M.ALL[2][1]}% là nước ngọt, và phần lớn số đó bị đóng băng.</p>
      ${rows(["toàn bộ nước của Trái Đất", 'share'], M.ALL.map(([n, p]) => [cap(n), `${p}%`]))}
      ${rows(["nước ngọt", 'share'], M.FRESH.map(([n, p]) => [cap(n), `${p}%`]))}
      <p>Hãy tưởng tượng toàn bộ nước của Trái Đất trong một chai ${M.BOTTLE / 1000} lít (${M.BOTTLE} mL). Chỉ ${M.FRESH_ML} mL là nước ngọt, và khoảng ${M.ICE_ML} mL trong số đó là băng. Hồ, sông, đầm lầy, đất ẩm, không khí và đất đóng băng cộng lại chỉ khoảng ${M.SURFACE_ML} mL: vài giọt.</p>
      <p class="small">Tỉ lệ lấy từ USGS Water Science School, theo Gleick (1996).</p>`,
    cam: { target: [ST.water, 0.4, 0], az: 0, el: 6, dist: 44 }, lit: 'fresh3', look: {}, scene: 'water',
    fig: "Toàn bộ nước, rồi đến phần nước ngọt",
  },
  {
    kicker: "10.4 · Lớp 5", title: "Bảo vệ tài nguyên của Trái Đất", sub: "con người và các thị trấn có thể làm gì",
    body: `
      <p class="lede">Con người dùng đất, nước và không khí mỗi ngày. Các cộng đồng dùng khoa học để bảo vệ chúng.</p>
      <ul class="rules">${M.ACTIONS.map(([a, d]) => `<li><b>${cap(a)}:</b> ${d}.</li>`).join('')}</ul>
      <p>Những thay đổi nhỏ cộng lại thành lớn. Giả sử một lần tắm dùng ${M.SHOWER.perMin} lít nước mỗi phút (số liệu giả định). Tắm ${M.SHOWER.long} phút dùng ${M.LONG_L} lít. Tắm ${M.SHOWER.short} phút dùng ${M.SHORT_L} lít, tiết kiệm ${M.SAVED_L} lít. Mỗi ngày trong một tuần, đó là ${M.SAVED_WEEK} lít.</p>`,
    cam: { target: [ST.protect + 1, 2, 0], az: -10, el: 12, dist: 38 }, lit: 'short4', look: {}, scene: 'protect',
    fig: "Nước của hai lần tắm",
  },
];

export const PLATES = {
  geo1: { text: "Địa quyển: đá, đất và cát, xuống đến tâm nóng của Trái Đất.", facts: () => [] },
  hydro1: { text: "Thủy quyển: đại dương, cùng mọi con sông, hồ, đám mây, sông băng và giọt nước ngầm.", facts: () => [['salty', `${M.SALTY_PCT}%`], ['fresh', `${M.ALL[2][1]}%`]] },
  atmo1: { text: "Khí quyển: không khí bao quanh Trái Đất, nơi có thời tiết và mây.", facts: () => [] },
  bio1: { text: "Sinh quyển: mọi sinh vật, từ cây cối và con người đến cá dưới biển.", facts: () => [] },
  hill2: { text: "Một ngọn đồi bằng đá và đất, mòn đi một chút sau mỗi trận mưa.", facts: () => [] },
  rain2: { text: "Mưa từ không khí chảy xuống dốc thành một dòng suối. Nước tạo hình cho đất.", facts: s => [['raining', M.raining(s.c) > 0.3 ? 'yes' : 'no']] },
  sand2: { text: "Cát được nước mang đi. Nó được thả xuống nơi nước chậm lại, và chất thành đống.", facts: () => [] },
  rock2: { text: "Một hòn đá bị vỡ vì một cái rễ đang lớn. Sinh vật cũng làm thay đổi đất.", facts: s => [['split', `Đã đi được ${Math.round(M.crack(s.c) * 100)}% quãng đường`]] },
  tree2: { text: "Một cái cây có rễ mọc vào khe nứt của hòn đá.", facts: () => [] },
  ocean3: { text: "Các đại dương: nước mặn, nên chúng ta không thể uống nước này.", facts: () => [['share', `${M.ALL[0][1]}%`]] },
  salty3: { text: "Nước ngầm mặn và các hồ nước mặn.", facts: () => [['share', `${M.ALL[1][1]}%`]] },
  fresh3: { text: "Toàn bộ nước ngọt trên Trái Đất: một phần mỏng của tổng lượng.", facts: () => [['share', `${M.ALL[2][1]}%`], ["trong một chai 1 lít", `${M.FRESH_ML} mL`]] },
  ice3: { text: "Chỏm băng và sông băng: nước ngọt, nhưng bị đóng băng.", facts: () => [["tỉ lệ nước ngọt", `${M.FRESH[0][1]}%`], ["trong chai", `khoảng ${M.ICE_ML} mL`]] },
  ground3: { text: "Nước ngầm ngọt, ở dưới lòng đất. Giếng đào đến được nó.", facts: () => [["tỉ lệ nước ngọt", `${M.FRESH[1][1]}%`]] },
  surface3: { text: "Hồ, sông, đầm lầy, đất ẩm, không khí và đất đóng băng: nước ngọt không phải là băng hay nước ngầm.", facts: () => [["tỉ lệ nước ngọt", `${M.FRESH[2][1]}%`], ["trong chai", `khoảng ${M.SURFACE_ML} mL`]] },
  zoom3: { text: 'The right column is the fresh-water sliver, stretched to full height.', facts: () => [] },
  floor4: { text: "Một ngôi nhà, nơi một gia đình chọn dùng bao nhiêu nước.", facts: () => [] },
  long4: { text: `Một lần tắm ${M.SHOWER.long} phút (số liệu giả định).`, facts: () => [["nước đã dùng", `${M.LONG_L} L`]] },
  short4: { text: `Một lần tắm ${M.SHOWER.short} phút: cùng lần tắm đó, nhưng chỉ bằng một nửa thời gian.`, facts: () => [["nước đã dùng", `${M.SHORT_L} L`]] },
  saved4: { text: "Lượng nước tiết kiệm được nhờ tắm ngắn hơn.", facts: () => [["mỗi lần tắm", `${M.SAVED_L} L`], ["trong một tuần", `${M.SAVED_WEEK} L`]] },
  more4: { text: "Tái chế và bảo vệ công viên cũng giúp ích: ít rác hơn, và có nơi ở cho thực vật và động vật.", facts: () => [] },
};
