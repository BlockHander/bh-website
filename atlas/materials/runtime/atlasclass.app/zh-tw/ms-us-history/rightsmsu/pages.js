// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;
const TEN = { target: [ST.ten, 2.0, 0.4], az: 0, el: 12, dist: 56 };
const group = g => M.TEN.filter(t => t[2] === g);

export const PAGES = [
  {
    kicker: "第 5 章", title: "權利法案與公民身份", sub: "權利,以及如何守住權利",
    body: `
      <p class="lede">憲法的前十條修正案稱為<b>權利法案</b>(Bill of Rights)。它們列出政府不得剝奪的自由。</p>
      <p>圖中的每一塊紙板是一條修正案,依序宣讀。憲法說明政府如何運作;權利法案則說明政府不可以對人民做什麼。</p>
      <p>這一章會讀這十條修正案,說明修正案如何增添,並探討身為公民的意義,包括權利與責任。</p>`,
    cam: TEN, lit: 'first', look: { first: 1, accused: 1, other: 1 }, scene: 'ten',
    fig: "十條修正案",
  },
  {
    kicker: '5.1', title: "增添權利法案", sub: '1789–1791',
    body: `
      <p class="lede">反聯邦黨人曾要求制定權利法案。聯邦黨人為了讓憲法獲得批准而承諾制定,後來也兌現了承諾。</p>
      <p>1789 年,在第一屆國會中,<b>詹姆斯·麥迪遜</b>(James Madison)參考各州憲法與維吉尼亞權利宣言,起草了這些修正案。${M.BOR.passed},國會把 ${M.BOR.proposed} 條修正案送交各州。</p>
      <p>當時共有 ${M.BOR.states} 個州,所以需要四分之三,也就是 ${M.needOf(M.BOR.states, 3 / 4)} 個州批准。${M.BOR.ratified},成為權利法案的那 ${M.BOR.kept} 條獲得批准。(另外兩條中,有一條終於在 1992 年獲得批准,成為第 27 條修正案。)</p>
      <p>權利法案起初只限制聯邦政府。南北戰爭之後,第十四修正案規定,任何州都不得「未經正當法律程序」(without due process of law)就剝奪人的生命、自由或財產,法院後來也把權利法案的大部分內容適用於各州。</p>`,
    cam: TEN, lit: 'other', look: { first: 1, accused: 1, other: 1 }, scene: 'ten',
    fig: "權利法案,1791 年批准",
  },
  {
    kicker: '5.2', title: "第一修正案", sub: "五項自由",
    body: `
      <p class="lede">第一修正案用一句話保障五項自由:</p>
      <blockquote>“${M.FIRST}”</blockquote>
      <table class="data"><tr><th>自由</th><th>保障什麼</th></tr>
        ${row('religion', "政府不得設立官方教會,也不得阻止人民奉行自己的信仰")}
        ${row('speech', "說出自己的想法,即使是批評政府")}
        ${row('press', "報紙和其他媒體不需經政府批准就能出版報導")}
        ${row('assembly', "和平聚集,例如開會或遊行抗議")}
        ${row('petition', "要求政府解決問題")}</table>
      <p>這些權利是有限度的。例如法院曾裁定,政府可以懲罰威脅暴力的言論,散布謊言損害他人名譽的人也可能被告。但政府不能只因為人們的想法不受歡迎就加以懲罰。</p>`,
    cam: { target: [ST.five, 2.2, 0], az: 0, el: 12, dist: 46 }, lit: 'freedoms', look: {}, scene: 'five',
    fig: "五項自由",
  },
  {
    kicker: '5.3', title: "被控犯罪者的權利", sub: "第四、第五、第六與第八修正案",
    body: `
      <p class="lede">十條中有四條保護被政府懷疑或指控犯罪的人。殖民地居民還記得英軍搜查民宅,以及沒有陪審團的審判。</p>
      <ul class="rules">${group('accused').map(([n, w]) => `<li><b>${n}:</b> ${w}.</li>`).join('')}</ul>
      <p>第五修正案規定,任何人都不得「未經正當法律程序而被剝奪生命、自由或財產」(deprived of life, liberty, or property, without due process of law):政府必須遵守公平且固定的程序。第八修正案寫道:</p>
      <blockquote>“${M.EIGHTH}”</blockquote>
      <p>這些權利屬於每一位被告,不論有罪或無罪。審判才能決定有沒有罪;在那之前,被告都被推定為無罪。</p>`,
    cam: TEN, lit: 'accused', look: { accused: 1 }, scene: 'ten',
    fig: "被告的權利",
  },
  {
    kicker: '5.4', title: "其他權利", sub: "第二、第三、第七、第九與第十修正案",
    body: `
      <ul class="rules">${group('other').map(([n, w]) => `<li><b>${n}:</b> ${w}.</li>`).join('')}</ul>
      <p>第九修正案回應了麥迪遜的一項擔憂:列出某些權利,可能讓人以為人民沒有其他權利。它說明這份清單並不完整。</p>
      <p>第十修正案總結了聯邦制:</p>
      <blockquote>“${M.TENTH}”</blockquote>`,
    cam: TEN, lit: 'other', look: { other: 1 }, scene: 'ten',
    fig: "其他權利",
  },
  {
    kicker: '5.5', title: "修改憲法", sub: "第五條",
    body: `
      <p class="lede">制憲者知道憲法會需要修改,所以第五條規定了修憲的方式。他們把門檻訂得很高,讓只有獲得廣泛支持的修改才能通過。</p>
      <ol>
        <li><b>提出:</b>國會兩院各以三分之二票數贊成(或三分之二的州要求召開全國制憲會議,但這從未發生過)。</li>
        <li><b>批准:</b>四分之三的州同意。</li>
      </ol>
      <p>放到今天,就是眾議員 ${M.AMEND.house} 位中要有 ${M.NEED.house} 位、參議員 ${M.AMEND.senate} 位中要有 ${M.NEED.senate} 位,以及 ${M.AMEND.states} 個州中要有 ${M.NEED.states} 個州。自 1789 年以來,只增添了 ${M.AMEND.total} 條修正案。以下是後來的一些修正案:</p>
      <table class="data"><tr><th>修正案</th><th>批准時間</th><th>內容</th></tr>${M.LATER.map(([n, y, w]) => row(n, y, w)).join('')}</table>`,
    cam: { target: [ST.amend - 2.5, 3.2, 0], az: 0, el: 14, dist: 54 }, lit: 'states50', look: {}, scene: 'amend',
    fig: "三分之二,再四分之三",
  },
  {
    kicker: '5.6', title: "公民:權利與責任", sub: "出生取得或歸化取得",
    body: `
      <p class="lede">任何在美國出生的人都是公民(第十四修正案)。移民可以透過<b>歸化</b>(naturalization)成為公民。</p>
      <p>要歸化,通常必須年滿 ${M.NAT.age} 歲,以永久居民身分在美國居住 ${M.NAT.years} 年(若與公民結婚則為 ${M.NAT.married} 年),通過英語和公民知識測驗,並進行效忠宣誓。圖中會帶你走完這條路。</p>
      <table class="data"><tr><th>公民必須</th><th>好公民還會</th></tr>
        ${row("遵守法律", "參加選舉投票")}
        ${row("繳納稅款", "關心時事議題")}
        ${row("被徵召時擔任陪審員", "幫助社區,並勇於發聲")}
        ${row("登記兵役(18–25 歲男性)", "尊重他人的權利與意見")}</table>
      <p>憲法的承諾,要靠使用自己的權利、盡自己本分的公民來實現。投票就是最清楚的例子:自從第 26 條修正案(1971 年)通過,公民年滿 18 歲就可以投票。</p>`,
    cam: { target: [ST.citizen + 1, 1.4, 0], az: 0, el: 20, dist: 46 }, lit: 'newcitizen', look: {}, scene: 'citizen',
    fig: "成為公民",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  first: { text: "第一修正案:宗教、言論、新聞、集會與請願。", facts: () => [['ratified', M.BOR.ratified]] },
  accused: { text: "被控犯罪者的權利:第四、第五、第六與第八修正案。", facts: () => group('accused').map(([n, w]) => [n, w]) },
  other: { text: "其他權利:第二、第三、第七、第九與第十修正案。", facts: () => group('other').map(([n, w]) => [n, w]) },
  beam: { text: "第一修正案:一句話,五項自由。", facts: () => [] },
  freedoms: { text: "第一修正案的五項自由。", facts: s => [['now', M.FIVE[M.fiveAt(s.c)]]] },
  congress: { text: "國會以兩院各三分之二的票數提出修正案。", facts: () => [["眾議院", `${M.NEED.house} of ${M.AMEND.house}`], ["參議院", `${M.NEED.senate} of ${M.AMEND.senate}`]] },
  states50: { text: "修正案必須獲得四分之三的州批准。", facts: s => [["已批准", `${M.statesN(s.c)}`], ['needed', `${M.NEED.states} of ${M.AMEND.states}`]] },
  path: { text: "歸化:移民成為公民所走的步驟。", facts: () => M.STEPS.map((t, i) => [`step ${i + 1}`, t]) },
  newcitizen: { text: "移民成為公民。", facts: s => [["已完成的步驟", `${Math.min(M.stepNow(s.c), M.STEPS.length)} of ${M.STEPS.length}`]] },
  born: { text: "出生取得公民身分:所有在美國出生的人(第十四修正案)。", facts: () => [] },
};
