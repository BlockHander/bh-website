// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, EP } from './world.js';

const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;
const BR = { target: [ST.branches, 2.4, 0], az: 0, el: 14, dist: 74 };

export const PAGES = [
  {
    kicker: "第 4 章", title: "憲法", sub: '1781–1790',
    body: `
      <p class="lede">1787 年寫成的憲法,到現在仍然治理著美國。它是今天仍在使用的最古老的成文國家憲法。</p>
      <blockquote>“${M.PREAMBLE}”</blockquote>
      <p>它的開頭幾個字“We the People”(我們人民)說明政府的權力來自哪裡。其餘的部分則分配這些權力:分給三個互相制衡的部門(殿堂和紅色箭頭),也分給聯邦政府和各州。</p>
      <p>這一章先從在它之前的政府計畫,以及它為什麼失敗開始。</p>`,
    cam: BR, lit: 'checks', look: {}, scene: 'branches',
    fig: "三個部門,以及它們之間的制衡",
  },
  {
    kicker: '4.1', title: "《邦聯條例》", sub: "軟弱的聯邦政府,1781–1789 年",
    body: `
      <p class="lede">第一個聯邦政府是由《<b>邦聯條例</b>》建立的,從 ${M.ART.inForce} 開始生效。</p>
      <p>美國人剛剛打完一場對抗強大中央政府的戰爭,所以故意把新政府設計得很弱。國會只有一院,每個州不論大小都只有<b>一票</b>。沒有總統來執行法律,也沒有聯邦法院。</p>
      <p>圖中顯示兩次投票。一項重要法律需要 ${M.ART.states} 個州中的 ${M.ART.pass} 個同意,所以少數幾個州就能擋下它。修改《條例》需要全部 ${M.ART.amend} 個州同意:羅德島對聯邦進口稅說不,修改就失敗了。</p>
      <table class="data"><tr><th>在《條例》之下,國會不能</th><th>結果</th></tr>
        ${row("徵稅", "只能向各州要錢,而各州常常付得很少")}
        ${row("管理各州之間的貿易", "各州互相對對方的貨物徵稅")}
        ${row("強迫各州遵守它的法律", "它的法律常常被忽視")}</table>
      <p>《條例》有一件大事做得很好:《<b>西北法令</b>》(${M.ART.nwo})訂出一個辦法,讓西部準州能成為平等的州,並且在那裡禁止奴隸制。</p>
      <p>在 ${M.ART.shays},麻薩諸塞欠了一身債的農民關閉法院,不讓人奪走他們的農場:這就是<b>謝斯叛亂</b>。國會沒有軍隊可以幫忙。喬治·華盛頓和詹姆斯·麥迪遜等領袖認為,聯邦政府必須更強。</p>`,
    cam: { target: [ST.articles, 1.2, -1.2], az: 0, el: 30, dist: 54 }, lit: 'states', look: {}, scene: 'articles',
    fig: "十三州,每州一票",
  },
  {
    kicker: '4.2', title: "制憲會議", sub: "大妥協,1787 年",
    body: `
      <p class="lede">從 ${M.CONV.opened} 起,${M.CONV.delegates} 位代表在費城開會。他們原本是被派來修改《條例》的,結果卻寫出了一部新憲法。</p>
      <p>喬治·華盛頓擔任主席。維吉尼亞的詹姆斯·麥迪遜為它規劃了很大一部分,所以被稱為“憲法之父”。最困難的問題是,各州在國會要怎麼有代表:</p>
      <ul class="rules">
        <li><b>維吉尼亞方案</b>:兩院,都以人口為基礎。大州喜歡這個方案。</li>
        <li><b>紐澤西方案</b>:一院,每州一票,就像《條例》之下一樣。小州喜歡這個方案。</li>
        <li><b>大妥協</b>(也叫康乃狄克妥協):兩院。在<b>眾議院</b>,席位依人口決定。在<b>參議院</b>,每個州都有兩位參議員。</li>
      </ul>
      <p>圖中依序顯示每個方案,使用憲法在第一次人口普查之前給各州的眾議院席位:眾議院 ${M.HOUSE} 席,參議院 ${M.SENATE} 席。維吉尼亞有 ${M.STATES[9][2]} 位眾議員;德拉瓦有 ${M.STATES[7][2]} 位。在參議院,各有 2 位。</p>
      <p>在 ${M.CONV.signed},${M.CONV.signers} 位代表簽署了憲法。</p>`,
    cam: { target: [ST.congress, 1.8, 0], az: 0, el: 18, dist: 52 }, lit: 'senate', look: {}, scene: 'congress',
    fig: "三個方案下的國會",
  },
  {
    kicker: '4.3', title: "關於奴隸制的妥協", sub: "五分之三、奴隸貿易,和逃亡者",
    body: `
      <p class="lede">代表們也就奴隸制討價還價。原始的憲法裡沒有“slavery”這個字,但是它影響了其中三條規定。</p>
      <ul class="rules">
        <li><b>五分之三妥協。</b>南方各州希望分配眾議院席位時把奴隸算進人口,好得到更多席位;北方各州不同意。他們同意每 ${M.FIFTHS.of} 名奴隸中算 ${M.FIFTHS.counted} 名。被奴役的人沒有投票權,但是這樣計算讓蓄奴州在國會得到更多權力。</li>
        <li><b>奴隸貿易。</b>在 ${M.FIFTHS.tradeUntil} 之前,國會不能禁止把奴隸帶進這個國家。(國會一有機會就禁止了這項貿易,從 1808 年 1 月 1 日起。)</li>
        <li><b>逃亡者。</b>逃到另一個州的奴隸必須被送回。</li>
      </ul>
      <p>許多代表不喜歡奴隸制,有些人希望它會慢慢消失。但是他們擔心,如果聯邦威脅到奴隸制,南方各州會拒絕加入。這些妥協讓各州維持在一起,卻把奴隸制的問題留給後來的美國人去爭鬥。</p>`,
    cam: { target: [ST.congress + 2.5, 1.8, 0.8], az: 0, el: 18, dist: 40 }, lit: 'house', look: {}, scene: 'congress',
    fig: "眾議院席位",
  },
  {
    kicker: '4.4', title: "三權分立", sub: "三個部門",
    body: `
      <p class="lede">憲法把聯邦政府的權力分給三個部門,所以沒有任何一個人或團體握有全部的權力。</p>
      <table class="data"><tr><th>部門</th><th>由誰組成</th><th>職責</th><th>條款</th></tr>
        ${row('legislative', "國會:眾議院和參議院", "制定法律", 'I')}
        ${row('executive', "總統", "執行並落實法律", 'II')}
        ${row('judicial', "最高法院和下級法院", "判斷法律的意思並解決爭議", 'III')}</table>
      <p>這個想法來自法國作家孟德斯鳩,他主張,政府的權力分開時,自由最安全。制憲者見過一個統治者掌握所有權力會做什麼:他們才剛打完一場對抗國王的戰爭。</p>
      <p>每個部門的產生方式都不同:眾議員由選民每兩年選一次,參議員每六年選一次(1913 年以前由州議會選出),總統每四年透過選舉人團選出,法官則由總統提名、參議院同意,在品行良好期間任職。</p>`,
    cam: BR, lit: 'executive', look: {}, scene: 'branches',
    fig: "三個部門",
  },
  {
    kicker: '4.5', title: "制衡", sub: "每個部門都能限制其他部門",
    body: `
      <p class="lede">只把權力分開還不夠。制憲者還讓每個部門都有辦法<b>制衡</b>(限制)其他部門,讓它們的權力保持<b>平衡</b>。</p>
      <p>看紅色箭頭從一個部門傳到另一個部門:</p>
      <ul class="rules">${M.CHECKS.map(([f, t, x]) => `<li>${x}.</li>`).join('')}</ul>
      <p>推翻否決是故意設計得很困難的。今天眾議院有 ${M.OVERRIDE.house} 名議員,參議院有 ${M.OVERRIDE.senate} 名,所以要推翻否決,眾議院需要 ${M.need(M.OVERRIDE.house)} 票,參議院需要 ${M.need(M.OVERRIDE.senate)} 票(如果每位議員都投票的話)。</p>
      <p>法院裁定一項法律違憲的權力,叫做<b>司法審查</b>,並沒有寫在憲法裡。最高法院在 1803 年的<i>Marbury v. Madison</i> 案中主張了這項權力(第 6 章)。</p>`,
    cam: BR, lit: 'checks', look: {}, scene: 'branches',
    fig: "制衡",
  },
  {
    kicker: '4.6', title: "聯邦制", sub: "權力由聯邦和各州共享",
    body: `
      <p class="lede">憲法也把權力分給聯邦政府和各州政府。這叫做<b>聯邦制</b>。</p>
      <ul class="rules">
        <li><b>授予的權力</b>屬於聯邦政府:${M.POWERS.national.join(', ')}。</li>
        <li><b>保留的權力</b>屬於各州:${M.POWERS.state.join(', ')}。憲法第十修正案說,沒有授予聯邦的權力,保留給各州或人民。</li>
        <li><b>共有的權力</b>由兩者共享:${M.POWERS.shared.join(', ')}。</li>
      </ul>
      <p>當州法律和憲法或聯邦法律衝突時,聯邦法律優先。第六條稱憲法和聯邦法律是“the supreme Law of the Land”(國家的最高法律)。這就是<b>最高條款</b>。</p>`,
    cam: { target: [ST.federal, 0, 0.6], az: 0, el: 64, dist: 50 }, lit: 'shared', look: {}, scene: 'federal',
    fig: "聯邦權力、共有權力和各州權力",
  },
  {
    kicker: '4.7', title: "批准", sub: "聯邦黨人和反聯邦黨人,1787–1790 年",
    body: `
      <p class="lede">13 個州中有 ${M.NEEDED} 個州各自在特別會議中批准(同意)憲法,憲法就會生效。</p>
      <p>美國人為這件事爭論了好幾個月。<b>聯邦黨人</b>支持憲法:國家需要更強的政府才能存續。亞歷山大·漢密爾頓、詹姆斯·麥迪遜和約翰·傑伊寫了 ${M.FEDERALIST} 篇報紙文章來為它辯護,現在稱為《<i>聯邦論</i>》(The Federalist Papers)。<b>反聯邦黨人</b>,例如派屈克·亨利,擔心強大的聯邦政府會壓垮各州和人民的自由。最重要的是,他們反對憲法沒有<b>權利法案</b>。</p>
      <p>德拉瓦最先批准,在 ${M.RATIFY[0][1]}。新罕布夏是第九個,在 ${M.RATIFY[8][1]},憲法因此生效。但是又大又有影響力的維吉尼亞和紐約還在考慮;聯邦黨人答應要加入權利法案之後,它們才批准。羅德島最後一個批准,在 ${M.RATIFY[12][1]}。</p>
      <p>看各州在批准時一個一個變成紅色。</p>`,
    cam: { target: EP(-76.5, 39), az: 0, el: 60, dist: 68 }, lit: 'ratified', look: {}, scene: 'ratify',
    fig: "批准,逐州進行",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  legislative: { text: "國會,立法部門(第一條):眾議院和參議院制定法律。", facts: () => [["今天的眾議院", `${M.OVERRIDE.house} members`], ["今天的參議院", `${M.OVERRIDE.senate} members`]] },
  executive: { text: "總統,行政部門(第二條):執行法律並統帥軍隊。", facts: () => [['term', "4 年"]] },
  judicial: { text: "最高法院,司法部門(第三條):審理案件,決定法律和憲法的意思。", facts: () => [["法官任職", "在品行良好期間"]] },
  checks: { text: "制衡:每個部門都能限制另外兩個部門。", facts: s => [['now', M.CHECKS[M.checkAt(s.c)][2]]] },
  confed: { text: "邦聯國會:一院,每州一票。", facts: () => [["重要法律需要", `${M.ART.pass} of ${M.ART.states}`], ["修改需要", `${M.ART.amend} of ${M.ART.states}`]] },
  states: { text: "十三個州,在《條例》之下不論大小一律平等。", facts: s => { const v = M.vote(s.c); return [["正在投票表決", v.half ? "一項修正案" : "一項重要法律"], ['yes', `需要 ${v.need} 中的 ${v.yes}`]]; } },
  chamber: { text: "十三個州,依憲法列出的順序,由北到南。", facts: s => [["顯示的方案", M.stepOfPlan(s.c).split(':')[0]]] },
  house: { text: "眾議院:席位依人口決定。", facts: () => [["第一屆眾議院", `${M.HOUSE} seats`], ["維吉尼亞", `${M.STATES[9][2]}`], ["德拉瓦", `${M.STATES[7][2]}`]] },
  senate: { text: "參議院:每個州有兩位參議員。", facts: () => [["第一屆參議院", `${M.SENATE} seats`]] },
  national: { text: "授予的權力,由聯邦政府擁有。", facts: () => M.POWERS.national.slice(0, 3).map(p => ['', p]) },
  statepw: { text: "保留的權力,由各州擁有。", facts: () => M.POWERS.state.slice(0, 3).map(p => ['', p]) },
  shared: { text: "共有的權力,由兩者共同擁有。", facts: () => M.POWERS.shared.map(p => ['', p]) },
  land: { text: "十三個州。每個州都召開特別會議,投票表決憲法。", facts: s => [['date', M.monthOf(M.ratYear(s.c))]] },
  ratified: { text: "已經批准憲法的州。", facts: s => [["至目前為止", `13 個中的 ${M.ratifiedBy(M.ratYear(s.c))} 個`], ['needed', `${M.NEEDED}`]] },
  notyet: { text: "還在考慮的州。", facts: s => [['left', `${13 - M.ratifiedBy(M.ratYear(s.c))}`]] },
};
