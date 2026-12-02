// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, NP } from './world.js';

const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;
const BAL = { target: [ST.balance, 3.2, 0], az: 0, el: 10, dist: 44 };
const MAP = { target: NP(-92, 37), az: 0, el: 58, dist: 70 };

export const PAGES = [
  {
    kicker: "第 8 章", title: "地區對立與奴隸制", sub: '1820–1861',
    body: `
      <p class="lede">到了 1820 年代,北方與南方越來越疏遠。<b>地方主義</b>(sectionalism)指的是忠於自己所在地區,勝過忠於整個國家。</p>
      <p>最深的差異是奴隸制。每增加一個新的州,都會引出同一個問題:它會是自由州,還是蓄奴州?這張圖是一座天平:每有一個自由州,左邊托盤就加一塊藍色方塊;每有一個蓄奴州,右邊托盤就加一塊紅色方塊。在參議院,每個州各有兩票,保持天平平衡,就表示任何一方都無法壓過另一方。</p>
      <p>這一章要追蹤讓這個平衡維持四十年的各項妥協,以及它們最後為什麼失敗。</p>`,
    cam: BAL, lit: 'scales', look: {}, scene: 'balance',
    fig: "自由州與蓄奴州,1789–1861 年",
  },
  {
    kicker: '8.1', title: "兩種經濟", sub: "北方有工廠,南方有棉花",
    body: `
      <p class="lede">北方與南方謀生的方式不同,這也決定了雙方各自希望政府怎麼做。</p>
      <table class="data"><tr><th></th><th>北方</th><th>南方</th></tr>
        ${row('work', "農場、工廠、商店、貿易", "農場與種植園")}
        ${row('labor', "自由工人,許多是移民", "到 1860 年有近 4 百萬被奴役的人")}
        ${row("城市與鐵路", 'many', 'few')}
        ${row("希望國會做的事", "用關稅保護自己的工廠", "低關稅;保護奴隸制")}</table>
      <p>${M.GIN},伊萊·惠特尼(Eli Whitney)發明的<b>軋棉機</b>(cotton gin),讓棉花去籽變得很快。種棉花變得非常賺錢,種植園主向西遷入阿拉巴馬、密西西比、路易斯安那和德克薩斯。奴隸制非但沒有消失,反而擴大了。長條圖顯示每次人口普查時被奴役的人口:從 ${M.ENSLAVED[0][0]} 年的約 ${M.ENSLAVED[0][1]} 百萬人,增加到 ${M.ENSLAVED.at(-1)[0]} 年的約 ${M.ENSLAVED.at(-1)[1]} 百萬人,成長為 ${Math.floor(M.growth())} 倍以上。數十萬人被賣掉,與家人分離,送往新的棉花產區。</p>
      <p>被奴役的人們起而反抗:他們逃跑、怠工、守護家人與信仰,有時也起義,像 1831 年納特·特納(Nat Turner)在維吉尼亞所做的那樣。</p>`,
    cam: { target: [ST.census, 3.2, 0], az: 0, el: 12, dist: 40 }, lit: 'census', look: {}, scene: 'census',
    fig: "各次人口普查的被奴役人口",
  },
  {
    kicker: '8.2', title: "密蘇里妥協案", sub: `${M.MISSOURI.year}`,
    body: `
      <p class="lede">1819 年時有 ${M.MISSOURI.before} 個自由州和 ${M.MISSOURI.before} 個蓄奴州。密蘇里要求以蓄奴州的身分加入,這會打破平衡。</p>
      <p>肯塔基的亨利·克雷(Henry Clay)協助安排了<b>密蘇里妥協案</b>(Missouri Compromise,${M.MISSOURI.year}):</p>
      <ul class="rules">
        <li>密蘇里以蓄奴州的身分加入。</li>
        <li>從麻薩諸塞分出來的緬因,以自由州的身分加入,維持平衡:${M.MISSOURI.before + 1} 比 ${M.MISSOURI.before + 1}。</li>
        <li>在路易斯安那購地的其餘部分,北緯 36°30′ 以北禁止奴隸制。</li>
      </ul>
      <p>年邁的湯瑪斯·傑佛遜把這場危機稱為“a fire bell in the night”:他擔心這預告了更深的分裂即將到來。</p>`,
    cam: BAL, lit: 'slave', look: {}, scene: 'balance',
    fig: "1820 年的平衡",
  },
  {
    kicker: '8.3', title: "1850 年妥協案", sub: "加利福尼亞與逃亡奴隸法",
    body: `
      <p class="lede">從墨西哥取得的土地重新引發了這個問題。1850 年,加利福尼亞要求以自由州的身分加入,這會讓自由州變成 ${M.countBy(1850, 'F')} 個,蓄奴州是 ${M.countBy(1850, 'S')} 個。</p>
      <p>如今年紀已大的克雷又提出一項交易,就是<b>1850 年妥協案</b>:</p>
      <table class="data"><tr><th>給北方的</th><th>給南方的</th></tr>
        ${row("加利福尼亞以自由州身分加入", "嚴格的<b>逃亡奴隸法</b>(Fugitive Slave Act)")}
        ${row("華盛頓特區停止奴隸買賣", "新墨西哥與猶他準州自行決定是否實行奴隸制(<b>人民主權</b>,popular sovereignty)")}</table>
      <p>逃亡奴隸法要求北方人協助追捕逃離奴隸制的人,而且不讓被指控者接受陪審團審判。它激怒了許多原本不太在意奴隸制的北方人。${M.C1850.tom},哈里特·比徹·斯托的小說《<i>湯姆叔叔的小屋</i>》讓數十萬名讀者看見奴隸制的殘酷。</p>`,
    cam: BAL, lit: 'free', look: {}, scene: 'balance',
    fig: "天平傾斜",
  },
  {
    kicker: '8.4', title: "流血的堪薩斯與德雷德·斯科特案", sub: '1854–1859',
    body: `
      <p class="lede">1850 年代,妥協破裂了。</p>
      <p><b>堪薩斯—內布拉斯加法案</b>(Kansas-Nebraska Act,${M.KN})讓堪薩斯與內布拉斯加的居民投票決定是否實行奴隸制,也廢除了密蘇里妥協線。支持奴隸制與反對奴隸制的居民湧入堪薩斯並爆發衝突:稱為「流血的堪薩斯」(Bleeding Kansas)。反對奴隸制擴張的北方人組成了<b>共和黨</b>。</p>
      <p>被奴役的男子<b>德雷德·斯科特</b>(Dred Scott)因為曾住在自由領地,而提起訴訟爭取自由。${M.DRED.date},最高法院以 ${M.DRED.vote} 的票數判他敗訴:黑人不能成為公民,國會也不能禁止領地實行奴隸制。</p>
      <p>${M.DEBATES},亞伯拉罕·林肯在伊利諾競選參議員,他警告說:“${M.HOUSE_DIVIDED}”他輸給了史蒂芬·道格拉斯,但這些辯論讓他聲名大噪。${M.BROWN},廢奴主義者<b>約翰·布朗</b>(John Brown)突襲維吉尼亞哈潑斯渡口的聯邦軍火庫,希望引發被奴役者的起義。他被處以絞刑;許多北方人稱他為殉道者,南方人則驚恐不已。</p>`,
    cam: MAP, lit: 'kansas', look: { kansas: 1 }, scene: 'map',
    fig: "自由州、蓄奴州與堪薩斯",
  },
  {
    kicker: '8.5', title: "林肯當選與脫離聯邦", sub: '1860–1861',
    body: `
      <p class="lede">${M.ELECTION},共和黨的亞伯拉罕·林肯當選總統。他沒有拿到南方任何一張選舉人票就獲勝。</p>
      <p>林肯承諾不會廢除已存在地區的奴隸制,但要阻止它擴散。許多南方白人認為,奴隸制和他們的生活方式無法延續。${M.SECEDE[0][1]},南卡羅來納<b>脫離</b>(seceded)聯邦,宣布已離開聯邦。到 ${M.SECEDE[6][1]} 時,已有 ${M.seceded(M.SECEDE[6][2])} 個州脫離。它們組成<b>美利堅聯盟國</b>(Confederate States of America),由傑佛遜·戴維斯擔任總統。</p>
      <p>林肯說脫離是非法的:聯邦不可分裂。戰爭爆發後,1861 年春天又有四個州離開。四個位於邊界的蓄奴州,${M.BORDER.join(', ')},留在聯邦內。看著脫離的各州依離開的順序升起。</p>`,
    cam: MAP, lit: 'confederacy', look: { secede: 1 }, scene: 'map',
    fig: "脫離聯邦,1860 年 12 月至 1861 年 6 月",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  scales: { text: "自由州與蓄奴州的平衡。在參議院,每個州各有兩票。", facts: s => { const y = M.balYear(s.c); return [['year', `${Math.floor(y)}`], ['free', `${M.countBy(y, 'F')}`], ['slave', `${M.countBy(y, 'S')}`]]; } },
  free: { text: "自由州,奴隸制在這些州已被禁止或正在廢除。", facts: s => [['now', `${M.countBy(M.balYear(s.c), 'F')}`], ["1861 年", `${M.countBy(1862, 'F')}`]] },
  slave: { text: "蓄奴州,奴隸制在這些州合法。", facts: s => [['now', `${M.countBy(M.balYear(s.c), 'S')}`], ["1861 年", `${M.countBy(1862, 'S')}`]] },
  census: { text: "美國各次人口普查中被奴役的人口(百萬,四捨五入)。", facts: () => M.ENSLAVED.map(([y, v]) => [`${y}`, `${v} million`]) },
  gin: { text: "伊萊·惠特尼的軋棉機(1793 年)讓棉花與奴隸制的利潤大增。", facts: () => [] },
  land: { text: "北美洲,做成紙的浮雕地形。", facts: () => [] },
  freestates: { text: "1861 年的自由州。", facts: () => [] },
  slavestates: { text: "留在聯邦內的蓄奴州:邊界州。", facts: () => [["邊境州", M.BORDER.join(', ')]] },
  kansas: { text: "堪薩斯,自由州居民與支持奴隸制的居民在此交戰。1861 年 1 月以自由州的身分加入。", facts: () => [["開啟者", `堪薩斯—內布拉斯加法案,${M.KN}`]] },
  confederacy: { text: "脫離聯邦並組成美利堅聯盟國的十一個州。", facts: s => [["目前已脫離", `${M.seceded(M.secYear(s.c))} of ${M.SECEDE.length}`], ['first', `南卡羅來納,${M.SECEDE[0][1]}`]] },
  line: { text: "密蘇里妥協線,北緯 36°30′,位於路易斯安那購地內。", facts: () => [['drawn', `${M.MISSOURI.year}`], ['repealed', `${M.KN}`]] },
};
