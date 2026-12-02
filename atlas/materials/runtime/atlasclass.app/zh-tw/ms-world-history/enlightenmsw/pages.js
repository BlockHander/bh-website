// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date, number and quotation comes from model.js (sources there).
import * as M from './model.js';
import { ST, camAt } from './world.js';

const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
const L = M.THINKERS;

export const PAGES = [
  {
    kicker: "第 13 章", title: "科學革命與啟蒙運動", sub: "新的求知方式,新的政府觀念",
    body: `
      <p class="lede">幾百年來,歐洲人遇到大問題,都去請教古代作家和教會。大約從 ${M.COPERNICUS} 到 ${M.DOCS.at(-1).y},越來越多人開始用新的方式回答這些問題:自己去觀察、檢驗和思考。</p>
      <p>先是<b>科學革命</b>,改變了人們看宇宙的方式。接著是<b>啟蒙運動</b>,思想家用理性來問人民應該如何被治理。他們的想法幫助塑造了《獨立宣言》和美國憲法。</p>
      <p>隨著年份推移,圖中以 ${red('red')} 顯示這個時代一些名著寫成的城市。</p>`,
    cam: { target: camAt(8, 49), az: 0, el: 62, dist: 46 }, lit: 'places', look: {}, scene: 'eu',
    fig: "新思想從哪裡開始",
  },
  {
    kicker: '13.1', title: "太陽在中心", sub: "哥白尼、克卜勒和伽利略",
    body: `
      <p class="lede">從古希臘時代起,大多數歐洲人相信地球靜止不動,位在宇宙的中心,太陽、月球、行星和恆星都繞著它轉。教會也教導這種看法。</p>
      <ul class="rules">
        <li>${M.COPERNICUS} 時,波蘭天文學家<b>尼古拉·哥白尼</b>出版了一本書,主張 ${red("太陽")} 在中心,而 ${blue('Earth')} 是繞著它轉的一顆行星。</li>
        <li>${M.KEPLER} 時,<b>約翰尼斯·克卜勒</b>用仔細的測量證明,行星是沿著橢圓(拉長的圓)運行,不是完美的圓。</li>
        <li>從 ${M.GALILEO.scope} 起,<b>伽利略·伽利萊</b>把望遠鏡對準天空。他看見月球上的山,又在 ${M.GALILEO.moons} 看見繞著木星轉的衛星:這證明不是所有東西都繞著地球轉。</li>
      </ul>
      <p>伽利略支持哥白尼,給他惹上了麻煩。${M.GALILEO.trial} 時,教會法庭逼他收回自己的主張,他後半輩子都被軟禁在家。</p>`,
    cam: { target: [ST.sky, 0, 0.4], az: 0, el: 48, dist: 25 }, lit: 'center', look: {}, scene: 'sky',
    fig: "從地球在中心到太陽在中心",
  },
  {
    kicker: '13.2', title: "艾薩克·牛頓", sub: "天上和地上共用同一套定律",
    body: `
      <p class="lede">${M.NEWTON.principia} 時,英國科學家<b>艾薩克·牛頓</b>出版了《<i>原理</i>》,這是史上最重要的科學書籍之一。</p>
      ${rows(["牛頓的想法", "它說了什麼"], M.LAWS)}
      <p>一套萬有引力定律,同時解釋了掉落的蘋果和行星的運動。牛頓想像在一座非常高的山上有一門大砲,就像圖中那樣。慢慢的一發砲彈會落回地面。快一點的會落得更遠。如果發射得夠快,它就會一直繞著地球落下去,卻永遠不會落地:這就是<b>軌道</b>。</p>`,
    cam: { target: [ST.cannon, 0.8, 0], az: 0, el: 6, dist: 30 }, lit: 'ball', look: {}, scene: 'cannon',
    fig: "牛頓的大砲",
  },
  {
    kicker: '13.3', title: "科學方法", sub: "培根與笛卡兒",
    body: `
      <p class="lede">新的科學家需要一個可靠的方法,來找出什麼是真的。兩位思想家幫忙塑造了這個方法。</p>
      <ul class="rules">
        <li><b>法蘭西斯·培根</b>是英國作家,他在 ${M.BACON} 主張,人應該靠觀察和實驗來認識自然,而不是只相信古書。</li>
        <li><b>勒內·笛卡兒</b>是法國思想家,他在 ${M.DESCARTES} 寫道,我們應該懷疑一切,直到理性證明它為止。他唯一無法懷疑的,就是自己正在思考:「我思故我在。」</li>
      </ul>
      <p>他們的想法合起來,發展成<b>科學方法</b>,就是圖中的循環:提出問題、形成假說、檢驗、觀察與測量,最後得出別人也能驗證的結論。新的儀器也有幫助,例如顯微鏡、望遠鏡和氣壓計(${M.TORRICELLI})。</p>
      <p>這些科學家有許多人信仰宗教。他們相信自己是在發現上帝運行世界所依循的定律。</p>`,
    cam: { target: [ST.method, -0.3, 0], az: 0, el: 6, dist: 40 }, lit: 'step', look: {}, scene: 'method',
    fig: "科學方法",
  },
  {
    kicker: '13.4', title: "啟蒙運動", sub: "把理性用在政府和社會上",
    body: `
      <p class="lede">思想家問:如果理性可以解釋自然,那它能不能也告訴我們人應該怎麼生活、怎麼被治理?這個運動稱為<b>啟蒙運動</b>。</p>
      ${rows(['thinker', "核心觀念"], L.map(t => [`${t.name}<br><small>${t.book}, ${t.y}</small>`, t.idea]))}
      <p>最關鍵的想法是<b>天賦權利</b>,每個人生來就有,任何政府都不可以奪走;用洛克的話來說,就是「生命、自由和財產」。盧梭在書的開頭寫道:「人生而自由,卻無往不在枷鎖之中。」</p>`,
    cam: { target: camAt(4, 49), az: 0, el: 62, dist: 34 }, lit: 'places', look: {}, scene: 'eu',
    fig: "思想家在哪裡寫作",
  },
  {
    kicker: '13.5', title: "三權分立", sub: "孟德斯鳩的三個部門",
    body: `
      <p class="lede">${L[1].y} 時,法國作家<b>孟德斯鳩</b>主張,只有把政府的權力分開,讓任何一個人或團體都無法掌握全部權力,自由才有保障。</p>
      ${rows(['branch', "它的職責", "在美國"], M.BRANCHES)}
      <p>每個部門都能限制,也就是<b>制衡</b>其他部門,使三個部門保持<b>平衡</b>。圖中一次顯示一項制衡。</p>
      <p>美國憲法的起草者仔細研究過孟德斯鳩。詹姆斯·麥迪遜在 ${M.FED47} 寫道:「談到這個問題,人們總是請教、引用的那位聖賢,就是著名的孟德斯鳩。」</p>`,
    cam: { target: [ST.branches, 1.4, 0], az: 0, el: 16, dist: 37 }, lit: 'check', look: {}, scene: 'branches',
    fig: "制衡",
  },
  {
    kicker: '13.6', title: "建立政府的思想", sub: "從啟蒙運動到憲法",
    body: `
      <p class="lede">啟蒙運動的思想沒有只留在書裡。它們被寫進新政府的法律中。</p>
      <ul class="rules">
        <li><b>《獨立宣言》</b>(${M.DOCS[1].y})呼應了洛克:「人人生而平等,造物主賦予他們若干不可剝奪的權利,其中包括生命權、自由權和追求幸福的權利。」宣言說,政府的權力來自「被統治者的同意」。</li>
        <li><b>美國憲法</b>(${M.DOCS[2].y})依循孟德斯鳩的想法,把權力分給三個部門。<b>權利法案</b>(${M.DOCS[4].y})保障伏爾泰所捍衛的自由,例如言論自由和宗教自由。</li>
        <li>${M.DOCS[3].y} 時,法國大革命的<b>人權宣言</b>宣告,所有人生來自由,在權利上平等。</li>
      </ul>
      <p>這些承諾起初並沒有兌現給每個人:被奴役的人和女性都被排除在外。但天賦權利和平等的思想,後來給了他們要求這些權利的語言。</p>`,
    cam: { target: [ST.time, 0.8, 0], az: 0, el: 30, dist: 42 }, lit: 'docs', look: {}, scene: 'time',
    fig: "從書本到建國文件",
  },
];

export const PLATES = {
  land: { text: "歐洲,科學革命和啟蒙運動開始的地方。", facts: () => [] },
  places: { text: "這個時代一些名著寫成的城市。", facts: () => M.PLACES.map(p => [`${p.name}, ${p.y}`, p.who]) },
  orbits: { text: "繞著中心的軌道。大小、距離和速度都不是按比例畫的。", facts: () => [["克卜勒", `${M.KEPLER}:是橢圓,不是圓`]] },
  center: { text: "中心是什麼:舊的看法是地球,哥白尼的看法是太陽。", facts: s => [['now', M.helio(s.c) > 0.5 ? "太陽在中心" : "地球在中心"], ["哥白尼", `${M.COPERNICUS}`]] },
  earth: { text: "地球:一顆行星,每天自轉一圈,每年繞太陽一圈。", facts: () => [] },
  planets: { text: "離太陽最近的幾顆行星。", facts: () => M.ORBITS.map(([n]) => [n, '']) },
  globe: { text: "地球,把一切都拉向它的中心。", facts: () => [] },
  mountain: { text: "牛頓想像的山,高到山頂在大氣層之上。", facts: () => [] },
  paths: { text: "前面幾發砲彈的路徑:每一發更快的,繞著地球落得更遠。", facts: () => [] },
  ball: { text: "飛行中的砲彈:它一直朝地球落下,但橫向移動得非常快,所以地面在它下方彎了開去。", facts: s => [['shot', `${M.shotOf(s.c) + 1} of ${M.CANNON.shots.length}`], ['speed', `軌道速度的 ${Math.round(100 * M.CANNON.shots[M.shotOf(s.c)])}%`]] },
  cycle: { text: "科學方法:一個由問題和檢驗組成的循環。", facts: () => M.METHOD.map((t, i) => [`${i + 1}`, t]) },
  step: { text: "循環目前走到的步驟。", facts: s => [['step', M.METHOD[M.cycStep(s.c)]]] },
  reason: { text: "理性與證據:培根強調實驗,笛卡兒強調推理。", facts: () => [["培根", `${M.BACON}`], ["笛卡兒", `${M.DESCARTES}`]] },
  branches: { text: "政府的三個部門,各有自己的職責。", facts: () => M.BRANCHES.map(([n, w, who]) => [n, `${w} (${who})`]) },
  check: { text: "制衡:一個部門限制另一個部門。", facts: s => [['now', M.CHECKS[M.chkI(s.c)][2]]] },
  timeline: { text: "從哥白尼到權利法案的這些年。", facts: s => [['year', `${Math.round(M.tlYear(s.c))}`]] },
  ideas: { text: "科學與思想的名著。", facts: () => M.EVENTS.filter(([y]) => !M.DOCS.some(d => d.y === y)).map(([y, t]) => [`${y}`, t]) },
  docs: { text: "把啟蒙思想寫成法律的建國文件。", facts: () => M.DOCS.map(d => [`${d.y}`, `${d.name}: ${d.what}`]) },
  cursor: { text: "時間軸目前走到的年份。", facts: s => [['year', `${Math.round(M.tlYear(s.c))}`]] },
};
