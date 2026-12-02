// The American Revolution, page by page: text on the left; for the figure the camera, the one lit thing and which
// scene's readout shows. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, mapPt } from './world.js';

const at = (which, lon, lat, y = 0) => { const [x, z] = mapPt(which, lon, lat); return [x, y, z]; };
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const ev = y => M.EVENTS.find(e => e[0] === y);

export const PAGES = [
  {
    kicker: "第 5 章", title: "美國革命", sub: "從茶稅到一個新國家",
    body: `
      <p class="lede">${M.FROM} 年，十三個殖民地還以身為英國人為榮。到了 ${M.TO} 年，它們成了一個新的獨立國家：美利堅合眾國。</p>
      <p><b>革命</b>是一場大改變，常常是一場要換掉政府的戰鬥。時間軸一步接著一步，顯示這些過程。</p>
      ${rows(['year', 'event'], M.EVENTS.map(([y, e]) => [y, e]))}`,
    cam: { target: [ST.line, 0.9, -0.4], az: 0, el: 30, dist: 56 }, lit: 'events', look: {}, scene: 'line',
    fig: "邁向獨立之路，1754–1783",
  },
  {
    kicker: "5.1 · 5 年級", title: "法國與印第安戰爭", sub: "英國獲勝，卻需要錢",
    body: `
      <p class="lede">從 ${M.WAR.from} 年到 ${M.WAR.to} 年，英國和法國為了北美洲打仗。許多原住民族也參戰，大多數站在法國那一邊。</p>
      <p>英國贏了。法國把加拿大，以及密西西比河以東的土地讓給英國，把河以西的土地讓給西班牙。</p>
      <p>這場戰爭花了英國很多錢。為了和原住民族保持和平，國王還沿著阿帕拉契山脈畫了<b>1763 年的皇家公告分界線</b>，叫殖民者不要到線的西邊定居。許多殖民者很生氣。</p>`,
    cam: { target: at('war', -86, 39), az: 0, el: 58, dist: 76 }, lit: 'britain', look: {}, scene: 'war',
    fig: "戰爭前後的北美洲",
  },
  {
    kicker: "5.2 · 5 年級", title: "稅與抗議", sub: "「無代表，不納稅」",
    body: `
      <p class="lede">為了支付戰爭的費用，英國的立法者，也就是國會，向殖民地課稅。</p>
      ${rows(['year', 'law', "它課了什麼稅"], M.TAXES)}
      <p>殖民者在英國國會裡沒有代表。他們說只有自己選出的議會才能向他們課稅：「無代表，不納稅」。許多人<b>抵制</b>，也就是拒絕購買英國的貨物。</p>
      <p>${M.MASSACRE.date}，英國士兵向波士頓的一群人開槍，打死了 ${M.MASSACRE.killed} 人：這是<b>波士頓大屠殺</b>。${M.PARTY.date}，殖民者登上三艘船，把 ${M.PARTY.chests} 箱茶葉倒進波士頓港：這是<b>波士頓傾茶事件</b>。英國則封閉了港口作為回應。</p>`,
    cam: { target: [ST.party, 0.6, 0.6], az: 0, el: 36, dist: 40 }, lit: 'tea', look: {}, scene: 'party',
    fig: "波士頓傾茶事件，1773 年",
  },
  {
    kicker: "5.3 · 5 年級", title: "戰爭開始", sub: "萊辛頓與康科德",
    body: `
      <p class="lede">${M.BATTLE.date}，英國士兵從波士頓行軍到康科德，想要沒收殖民者的槍枝和火藥。</p>
      <p>包括保羅·列維爾在內的騎士，在前一晚警告了鄉間的人。殖民地的<b>民兵</b>，也叫做「一分鐘人」，在列克星敦，接著在康科德迎戰士兵。雙方開了槍，英軍一路被攻擊著走回波士頓。</p>
      <p>美國獨立革命開始了。第二次大陸會議，也就是各殖民地的領袖，選了<b>喬治·華盛頓</b>來率領新的大陸軍。</p>`,
    cam: { target: [ST.march, 0.4, 0.2], az: 0, el: 36, dist: 42 }, lit: 'redcoats', look: {}, scene: 'march',
    fig: "行軍到康科德，再走回來",
  },
  {
    kicker: "5.4 · 5 年級", title: "《獨立宣言》", sub: `${M.DECL.date}`,
    body: `
      <p class="lede">${M.DECL.date}，在${M.DECL.place}的大陸會議通過了<b>獨立宣言</b>。它宣告殖民地現在是自由而獨立的州。</p>
      <p>大部分是${M.DECL.author}寫的。其中最有名的話是：</p>
      <blockquote>「${M.QUOTE}」</blockquote>
      <p>它列出了國王對殖民地的種種不當行為。共有 ${M.DECL.signers} 位男士簽名。</p>
      <p>在當時，「人人」並沒有真正包括每一個人。被奴役的人、女性和美洲原住民沒有得到這些權利。從那以後，人們一直努力，要讓這個承諾對所有人都成真。</p>`,
    cam: { target: [ST.decl, 0, 0], az: 0, el: 62, dist: 36 }, lit: 'signers', look: {}, scene: 'decl',
    fig: "獨立宣言與它的簽名",
  },
  {
    kicker: "5.5 · 5 年級", title: "贏得獨立", sub: "薩拉托加、福吉谷和約克鎮",
    body: `
      <p class="lede">戰爭持續了八年。大陸軍比英軍小，也比較窮，但是他們沒有放棄。</p>
      <ul class="rules">
        <li><b>薩拉托加，${M.WIN.saratoga}</b>：美國的勝利。這讓法國在 ${M.WIN.france} 年決定加入戰爭，站在美國這一邊。</li>
        <li><b>福吉谷</b>：華盛頓的軍隊在 1777–78 年寒冷的冬天待在那裡，餓著肚子，並且訓練得更會打仗。</li>
        <li><b>約克鎮</b>：美法聯軍困住了一支英軍，法國艦隊讓英國船艦無法靠近。英軍在${M.WIN.yorktown}投降。</li>
      </ul>
      <p>在${M.WIN.treaty}簽訂的<b>巴黎條約</b>中，英國承認美國。美國的土地向西延伸到密西西比河。</p>`,
    cam: { target: at('win', -84, 38), az: 0, el: 58, dist: 70 }, lit: 'us1783', look: {}, scene: 'win',
    fig: "1783 年的美國",
  },
];

const c = s => s.c;
export const PLATES = {
  timeline: { text: "時間軸把事件依發生的順序排好。", facts: () => [['from', String(M.FROM)], ['to', String(M.TO)]] },
  events: { text: "每根柱子是邁向獨立之路上的一件事。", facts: s => { const e = M.eventAt(M.lineYear(c(s))); return e ? [['year', String(e[0])], ['event', e[1]]] : [['year', "1754 年以前"]]; } },
  namap: { text: "北美洲，戰爭改變了誰擁有它。", facts: () => [['war', `${M.WAR.from}–${M.WAR.to}`]] },
  britain: { text: "英國的土地：殖民地，後來加上加拿大和密西西比河以東的土地。", facts: () => [['won', String(M.WAR.to)]] },
  france: { text: "法國的土地，1763 年全部讓出。", facts: () => [['lost', String(M.WAR.to)]] },
  spain: { text: "西班牙得到密西西比河以西的路易斯安那。", facts: () => [['from', String(M.WAR.to)]] },
  proclamation: { text: "1763 年的皇家公告分界線：殖民者不可住在阿帕拉契山脈以西。", facts: () => [['drawn', '1763']] },
  harbor: { text: "波士頓港，茶船停靠的地方。", facts: () => [['date', M.PARTY.date]] },
  teaship: { text: "那晚被登上的三艘茶船之一。", facts: () => [['ships', '3']] },
  tea: { text: `被扔下船的茶葉箱，這些要課稅：共 ${M.PARTY.chests} 箱。`, facts: s => [["顯示在船邊", `${Math.floor(M.dumped(c(s)))} of ${M.CRATES}`], ["總共", String(M.PARTY.chests)]] },
  patriots: { text: "自由之子，抗議英國課稅的殖民者。", facts: () => [['protest', "茶稅法"]] },
  road: { text: "從波士頓向西通往列克星敦與康科德的道路。", facts: () => [['date', M.BATTLE.date]] },
  redcoats: { text: "英國士兵，因為制服的顏色，被叫做紅衫軍。", facts: s => [['marching', M.U(c(s)) < 0.5 ? "前往康科德" : "回到波士頓"]] },
  militia: { text: "殖民地民兵：受過戰鬥訓練的農夫和鎮民。", facts: () => [['towns', "萊辛頓、康科德"]] },
  declaration: { text: "獨立宣言：殖民地是自由而獨立的州。", facts: () => [['adopted', M.DECL.date], ["主要由誰撰寫", M.DECL.author]] },
  signers: { text: `簽名逐一出現，共 ${M.DECL.signers} 個。`, facts: s => [['signed', `${M.signed(c(s))} of ${M.DECL.signers}`]] },
  quill: { text: "文件是用羽毛筆和墨水寫的。", facts: () => [['place', M.DECL.place]] },
  usmap: { text: "戰爭之後的北美洲。", facts: () => [['treaty', M.WIN.treaty]] },
  us1783: { text: "1783 年的美國：從大西洋到密西西比河。", facts: () => [["西邊界", "密西西比河"], ['states', '13']] },
  yorktown: { text: "約克鎮，最後一場大戰役結束的地方。", facts: () => [['surrender', M.WIN.yorktown]] },
  fleet: { text: "法國戰艦讓英國海軍無法救出被困的軍隊。", facts: () => [['ally', `法國，從 ${M.WIN.france} 起`]] },
};
