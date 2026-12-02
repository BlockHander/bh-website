// The American Revolution, page by page: text on the left; for the figure the camera, the one lit thing and which
// scene's readout shows. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, mapPt } from './world.js';

const at = (which, lon, lat, y = 0) => { const [x, z] = mapPt(which, lon, lat); return [x, y, z]; };
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const ev = y => M.EVENTS.find(e => e[0] === y);

export const PAGES = [
  {
    kicker: "第 5 章", title: "美国独立战争", sub: "从一项茶税到一个新国家",
    body: `
      <p class="lede">${M.FROM} 年，13 个殖民地为身为英国人而自豪。到 ${M.TO} 年，它们成了一个新的独立国家：美利坚合众国。</p>
      <p><b>革命</b>是一场巨大的变化，常常是为了取代一个政府而进行的斗争。时间线一步接一步地展示了经过。</p>
      ${rows(['year', 'event'], M.EVENTS.map(([y, e]) => [y, e]))}`,
    cam: { target: [ST.line, 0.9, -0.4], az: 0, el: 30, dist: 56 }, lit: 'events', look: {}, scene: 'line',
    fig: "通往独立之路，1754–1783 年",
  },
  {
    kicker: "5.1 · 5年级", title: "法印战争", sub: "英国赢了，却需要钱",
    body: `
      <p class="lede">从 ${M.WAR.from} 年到 ${M.WAR.to} 年，英国和法国为争夺北美洲而交战。许多原住民民族也参战了，大多数站在法国一边。</p>
      <p>英国赢了。法国把加拿大和密西西比河以东的土地让给英国，把河以西的土地让给西班牙。</p>
      <p>这场战争花掉了英国很多钱。为了与原住民民族保持和平，国王还沿着阿巴拉契亚山脉划出了<b>1763 年公告线</b>，告诉殖民者不要在这条线以西定居。许多殖民者很生气。</p>`,
    cam: { target: at('war', -86, 39), az: 0, el: 58, dist: 76 }, lit: 'britain', look: {}, scene: 'war',
    fig: "战争前后的北美洲",
  },
  {
    kicker: "5.2 · 5年级", title: "税收和抗议", sub: "“无代表，不纳税”",
    body: `
      <p class="lede">为了偿还战争的花费，英国的立法机构议会向殖民地征税。</p>
      ${rows(['year', 'law', "征了什么税"], M.TAXES)}
      <p>殖民者在议会里没有代表。他们说，只有他们自己选出的议会才能向他们征税：“无代表，不纳税。”许多人<b>抵制</b>英国货，也就是拒绝购买。</p>
      <p>${M.MASSACRE.date}，英国士兵向波士顿的一群人开枪，打死了 ${M.MASSACRE.killed} 人：这就是<b>波士顿惨案</b>。${M.PARTY.date}，殖民者登上 3 艘船，把 ${M.PARTY.chests} 箱茶叶倒进波士顿港：这就是<b>波士顿倾茶事件</b>。英国则封锁了港口作为回应。</p>`,
    cam: { target: [ST.party, 0.6, 0.6], az: 0, el: 36, dist: 40 }, lit: 'tea', look: {}, scene: 'party',
    fig: "波士顿倾茶事件，1773 年",
  },
  {
    kicker: "5.3 · 5年级", title: "战争爆发", sub: "列克星敦和康科德",
    body: `
      <p class="lede">${M.BATTLE.date}，英国士兵从波士顿开往康科德，要没收殖民者的枪支和火药。</p>
      <p>包括保罗·里维尔在内的骑手前一天夜里向乡间报信。殖民地的<b>民兵</b>，也叫“一分钟人”，先后在列克星敦和康科德迎战英军。双方开了枪，英军一路挨打，退回了波士顿。</p>
      <p>美国独立战争开始了。第二次大陆会议，也就是各殖民地的领导人，选出<b>乔治·华盛顿</b>来领导新成立的大陆军。</p>`,
    cam: { target: [ST.march, 0.4, 0.2], az: 0, el: 36, dist: 42 }, lit: 'redcoats', look: {}, scene: 'march',
    fig: "开往康科德再退回来",
  },
  {
    kicker: "5.4 · 5年级", title: "《独立宣言》", sub: `${M.DECL.date}`,
    body: `
      <p class="lede">${M.DECL.date}，在${M.DECL.place}召开的大陆会议通过了<b>《独立宣言》</b>。它宣布，各殖民地现在是自由独立的州。</p>
      <p>其中大部分由${M.DECL.author}写成。它最著名的话是：</p>
      <blockquote>“${M.QUOTE}”</blockquote>
      <p>它列出了国王对殖民地做的种种错事。有 ${M.DECL.signers} 人在上面签了名。</p>
      <p>在当时，“所有人”并没有真正包括每一个人。被奴役的人、妇女和美洲原住民，并没有得到这些权利。从那以后，人们一直努力，让这个承诺对所有人都成真。</p>`,
    cam: { target: [ST.decl, 0, 0], az: 0, el: 62, dist: 36 }, lit: 'signers', look: {}, scene: 'decl',
    fig: "《独立宣言》和它的签名",
  },
  {
    kicker: "5.5 · 5年级", title: "赢得独立", sub: "萨拉托加、福吉谷和约克敦",
    body: `
      <p class="lede">战争打了 8 年。大陆军比英军人少、也更穷，但它没有放弃。</p>
      <ul class="rules">
        <li><b>萨拉托加，${M.WIN.saratoga} 年</b>：美国人获胜。这使法国在 ${M.WIN.france} 年决定参战，站在美国一边。</li>
        <li><b>福吉谷</b>：华盛顿的军队在 1777–78 年寒冷的冬天里待在那里，忍饥挨饿，同时训练得更会打仗。</li>
        <li><b>约克敦</b>：美法联军困住了一支英国军队，法国舰队又挡住了英国的船。这支英军在 ${M.WIN.yorktown} 投降。</li>
      </ul>
      <p>在 ${M.WIN.treaty} 签订的<b>《巴黎条约》</b>中，英国承认了美国。它的土地向西一直到密西西比河。</p>`,
    cam: { target: at('win', -84, 38), az: 0, el: 58, dist: 70 }, lit: 'us1783', look: {}, scene: 'win',
    fig: "1783 年的美国",
  },
];

const c = s => s.c;
export const PLATES = {
  timeline: { text: "时间线把事件按发生的先后顺序排好。", facts: () => [['from', String(M.FROM)], ['to', String(M.TO)]] },
  events: { text: "每根立柱是通往独立之路上的一个事件。", facts: s => { const e = M.eventAt(M.lineYear(c(s))); return e ? [['year', String(e[0])], ['event', e[1]]] : [['year', "1754 年以前"]]; } },
  namap: { text: "北美洲，战争改变了谁在这里拥有土地。", facts: () => [['war', `${M.WAR.from}–${M.WAR.to}`]] },
  britain: { text: "英国的土地：殖民地，然后是加拿大和密西西比河以东的土地。", facts: () => [['won', String(M.WAR.to)]] },
  france: { text: "法国的土地，在 1763 年全部让出。", facts: () => [['lost', String(M.WAR.to)]] },
  spain: { text: "西班牙得到了密西西比河以西的路易斯安那。", facts: () => [['from', String(M.WAR.to)]] },
  proclamation: { text: "1763 年公告线：殖民者不得越过阿巴拉契亚山脉向西。", facts: () => [['drawn', '1763']] },
  harbor: { text: "波士顿港，运茶的船停靠在这里。", facts: () => [['date', M.PARTY.date]] },
  teaship: { text: "那天夜里被登上的 3 艘茶船之一。", facts: () => [['ships', '3']] },
  tea: { text: `被扔下船的应税茶叶箱：一共 ${M.PARTY.chests} 箱。`, facts: s => [["已显示在船舷外", `${Math.floor(M.dumped(c(s)))} of ${M.CRATES}`], ["总共", String(M.PARTY.chests)]] },
  patriots: { text: "自由之子，抗议英国征税的殖民者。", facts: () => [['protest', "《茶税法》"]] },
  road: { text: "从波士顿向西通往列克星敦和康科德的道路。", facts: () => [['date', M.BATTLE.date]] },
  redcoats: { text: "英国士兵，因为军服颜色被称为红衫军。", facts: s => [['marching', M.U(c(s)) < 0.5 ? "前往康科德" : "返回波士顿"]] },
  militia: { text: "殖民地民兵：受过作战训练的农民和镇上居民。", facts: () => [['towns', "列克星敦、康科德"]] },
  declaration: { text: "《独立宣言》：各殖民地是自由独立的州。", facts: () => [['adopted', M.DECL.date], ["主要由他写成：", M.DECL.author]] },
  signers: { text: `签名一个个填满，一共 ${M.DECL.signers} 个。`, facts: s => [['signed', `${M.signed(c(s))} of ${M.DECL.signers}`]] },
  quill: { text: "文件是用羽毛笔和墨水写的。", facts: () => [['place', M.DECL.place]] },
  usmap: { text: "战争之后的北美洲。", facts: () => [['treaty', M.WIN.treaty]] },
  us1783: { text: "1783 年的美国：从大西洋到密西西比河。", facts: () => [["西部边界", "密西西比河"], ['states', '13']] },
  yorktown: { text: "约克敦，最后一场大战役在这里结束。", facts: () => [['surrender', M.WIN.yorktown]] },
  fleet: { text: "法国军舰使英国海军无法救出自己的军队。", facts: () => [['ally', `法国，从 ${M.WIN.france} 年起`]] },
};
