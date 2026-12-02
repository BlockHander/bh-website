// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Dates, cases and numbers come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`, y = v => Math.floor(v);
const R = M.RELIG, B = M.BROWN, S = M.SEATS;
const incTable = `<table class="data"><tr><th>權利</th><th>案件</th><th>年份</th></tr>${M.INC.filter(r => ['speech', 'press', "宗教自由實踐", 'establishment', "非法證據排除法則", 'counsel', 'self-incrimination', "持有與攜帶武器", "過重罰金"].includes(r.right)).map(r => `<tr><td>${r.right} (${r.am})</td><td><i>${r.kase}</i></td><td>${r.year}</td></tr>`).join('')}</table>`;
const caseList = list => `<table class="data"><tr><th>案件</th><th>政府的做法</th><th>判決</th></tr>${list.map(r => `<tr><td><i>${r.name}</i>, ${r.year}</td><td>${r.act}</td><td>${r.out}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第 3 章", title: "公民自由與公民權利", sub: "權利法案與平等保護",
    body: `
      <p class="lede">自由,是對政府能對你做什麼所設的限制。權利,是保證政府對待你如同對待其他所有人。</p>
      <p>圖中,聯邦政府一次一個動作地向人民推進。每一次推進,都被十塊石板之一擋下:這就是前十條修正案,即<b>權利法案</b>,於 ${M.RATIFIED} 批准。</p>
      <p><b>公民自由</b>是保護個人對抗政府的權利:發表言論、信仰宗教、出版、持有武器,以及被控犯罪時受到公平對待。<b>公民權利</b>是防止歧視的保護:主要出自第十四修正案的<b>平等保護條款</b>,保證法律平等對待人民,無論其種族、性別或其他群體身分。</p>
      <p>兩者都不是絕對的。最高法院逐案在每項自由與公共秩序和安全之間取得平衡,界線也會隨時間移動。本章先談第一與第二修正案、權利法案如何開始約束各州、被告的權利與隱私權,再談贏得公民權利的運動、它們爭取到的法律,以及平等保護與平權措施的案件。</p>
    `,
    cam: { target: [ST.bill, -1.2, 0.3], az: -10, el: 34, dist: 42 }, lit: 'a1', look: {}, scene: 'bill',
    fig: "政府的十項限制",
  },
  {
    kicker: '3.1', title: "權利法案", sub: "人民對抗政府所享有的自由",
    body: `
      <p class="lede">權利法案列出聯邦政府不得對個人做的事。</p>
      <p>反聯邦黨人拒絕接受沒有權利法案的憲法,聯邦黨人則承諾會加入。第一屆國會提出修正案;各州在 ${M.RATIFIED} 前批准了其中十條。點選一塊石板,閱讀它所保護的內容。</p>
      <ul>
        <li><b>I–IV</b>:表達與宗教、武器、住宅,以及人身(不受不合理的搜索與扣押)。</li>
        <li><b>V–VIII</b>:被告的權利:正當程序、禁止雙重追訴與被迫自證己罪、迅速的公開陪審審判並有律師協助、禁止殘酷且異常的刑罰。</li>
        <li><b>IX</b>:列舉某些權利,不代表否定人民保有的其他權利。<b>X</b>:未授予聯邦的權力,保留給各州或人民。</li>
      </ul>
      <p>依其條文,權利法案只限制聯邦政府:「<i>國會</i>不得制定任何法律……」。最高法院在 <i>Barron v. Baltimore</i>(1833)中即如此認定。直到第十四修正案(1868)之後,法院才開始逐項權利地要求各州遵守(3.7)。</p>
      <p>法院透過<b>司法審查</b>保護這些自由:侵害自由的法律會被宣告違憲。考試會要求你指出情境涉及哪一條修正案,並說明案例如何適用它。</p>
    `,
    cam: { target: [ST.bill, -1.0, 0.5], az: 12, el: 30, dist: 38 }, lit: 'people', look: {}, scene: 'bill',
    fig: "最初的十條修正案",
  },
  {
    kicker: '3.2', title: "宗教自由", sub: "禁止國教條款與自由行使條款",
    body: `
      <p class="lede">「國會不得制定任何法律,設立國教或禁止人民自由信教。」</p>
      <p>兩項條款,拉向相反的方向。<b>設立條款</b>禁止政府支持或偏袒宗教(Jefferson 所說的「隔離之牆」)。<b>自由行使條款</b>禁止政府懲罰宗教活動。政府必須走在兩者之間的通道上:圖中把每個案件帶到法院所定的位置。</p>
      ${caseList(R)}
      <p><b><i>Engel v. Vitale</i></b>(必讀):即使是自願參加、不分教派的禱詞,只要由州撰寫並在公立學校帶領,就違反設立條款。<b><i>Wisconsin v. Yoder</i></b>(必讀):威斯康辛州不能強迫阿米什父母讓孩子八年級後繼續上學;阿米什生活方式的分量,超過州對多一兩年學校教育的利益。</p>
      <p>法院長期以 <i>Lemon</i> 的三項標準檢驗是否設立國教(世俗目的、主要效果既不促進也不抑制宗教、無過度牽連)。在 <i>Kennedy v. Bremerton School District</i>(2022)中,法院表示它「早已放棄 <i>Lemon</i>」:現在是依「歷史慣例與理解」來解讀該條款。參考書可能仍會教 <i>Lemon</i>;要認識它,也要知道它已不再是檢驗標準。</p>
    `,
    cam: { target: [ST.relig, -0.9, 0], az: -6, el: 30, dist: 38 }, lit: 'estab', look: {}, scene: 'relig',
    fig: "兩道牆之間",
  },
  {
    kicker: '3.3', title: "言論自由", sub: "象徵性言論與校園中的言論",
    body: `
      <p class="lede">第一修正案保護的不只是言語,還包括各種表達:為了表明立場而穿戴、焚燒或展示某樣東西,就是<b>象徵性言論</b>。</p>
      <p>1965 年 12 月,愛荷華州狄蒙市有三名學生為了抗議越戰,戴著黑色臂章到學校,結果被停學。在<b><i>Tinker v. Des Moines Independent Community School District</i></b>(${M.TINKER.year}、${M.TINKER.vote},必讀)一案中,最高法院判決停學處分違憲:「很難主張學生或教師一進校門,就放棄了憲法所賦予的言論或表達自由。」</p>
      <p>圖中的學生戴著臂章走進校門,毫無改變。學校只有在學生的言論會造成<b>實質干擾</b>,或侵害他人權利時,才可以限制;沉默的臂章兩者皆非。</p>
      <p>後來的判例劃出了界線。學校可以懲處在集會上發表的猥褻言論(<i>Bethel v. Fraser</i>,1986),可以管控由學校出資的報紙(<i>Hazelwood v. Kuhlmeier</i>,1988),也可以懲處在校內活動中宣傳非法使用毒品的言論(<i>Morse v. Frederick</i>,2007)。在校外,學校的權力較弱(<i>Mahanoy Area School District v. B.L.</i>,2021)。</p>
      <p>在校外,以焚燒國旗表示抗議受到保護(<i>Texas v. Johnson</i>,1989,5–4),就連針對公共議題的仇恨式糾察也受到保護(<i>Snyder v. Phelps</i>,2011)。</p>
    `,
    cam: { target: [ST.gate, -0.4, 0], az: -22, el: 16, dist: 36 }, lit: 'students', look: {}, scene: 'gate',
    fig: "穿過校門",
  },
  {
    kicker: '3.3', title: "言論何時可以受罰", sub: "從「明顯而立即的危險」到「迫在眉睫的違法行動」",
    body: `
      <p class="lede">言論並非受到絕對保護。問題在於界線落在哪裡,而最高法院曾經移動過這條線。</p>
      <p>1917 年,查爾斯·申克(Charles Schenck)寄發傳單,呼籲男子抵制徵兵,並依 1917 年《間諜法》被定罪。在<b><i>Schenck v. United States</i></b>(1919,必讀)一案中,最高法院一致維持原判:「每個案件的問題在於,所用的言詞,其使用的情境與性質,是否會造成<b>明顯而立即的危險</b>,引發國會有權防止的實質性禍害。」又說:「即使對言論自由給予最嚴格的保護,也不會保護一個人在戲院裡謊稱失火而引起恐慌。」</p>
      <p>這項標準讓政府可以懲處一大片言論,即圖中的紅色區域。五十年後,<b><i>Brandenburg v. Ohio</i></b>(1969)縮小了範圍:鼓吹使用暴力或違法行為仍受保護,「除非這種鼓吹是意在煽動或造成<b>迫在眉睫的違法行動</b>,而且很可能煽動或造成這種行動」。Brandenburg 是現行標準;<i>Schenck</i> 的標準則是考試要你解釋的歷史。</p>
      <p>另有一些言論從未受到保護,或受到的保護較少:真正的威脅、猥褻、誹謗(書面為文字誹謗 libel,口頭為口頭誹謗 slander;對公職人員而言,只有帶有「實際惡意」的不實陳述才構成,<i>New York Times v. Sullivan</i>,1964),以及挑釁言詞(fighting words)。政府也可以制定與內容無關的<b>時間、地點與方式</b>規則,例如遊行要申請許可。</p>
    `,
    cam: { target: [ST.tests, -1.3, 0], az: -8, el: 38, dist: 31 }, lit: 'zone', look: {}, scene: 'tests',
    fig: "保護範圍縮小",
  },
  {
    kicker: '3.4', title: "新聞自由", sub: "禁止事前限制",
    body: `
      <p class="lede">政府可以在某些內容發表之後予以懲處。但在發表之前就加以禁止,也就是<b>事前限制</b>,幾乎從不被允許。</p>
      <p>${M.PRESS.dates[0]},《紐約時報》(<i>New York Times</i>)開始刊登<b>五角大廈文件</b>,那是國防部一份關於越戰的機密歷史紀錄。${M.PRESS.dates[1]},尼克森政府取得聯邦法院命令,禁止繼續刊登,理由是這會危害國家安全。《華盛頓郵報》(<i>Washington Post</i>)也被告上法院。</p>
      <p>在<b><i>New York Times Co. v. United States</i></b>(${M.PRESS.dates[2]},${M.PRESS.vote},必讀)一案中,最高法院以一份簡短的不具名意見書判決報社勝訴:「任何對言論的事前限制,送到本院時都帶有違憲的強力推定」,而政府並未盡到其沉重的舉證責任。在圖中,紅色的禁令落在報社與讀者之間,隨後被撤銷。</p>
      <p>此案建立在 <i>Near v. Minnesota</i>(1931)之上,該案首次認定州對新聞界的事前限制違憲。自由的新聞界讓選民獲得資訊,並制衡政府(<b>看門狗</b>),所以法院把阻止它的門檻設得很高;誹謗和其他損害可以事後處理。</p>`,
    cam: { target: [ST.press, -0.8, 0], az: -12, el: 18, dist: 42 }, lit: 'restraint', look: {}, scene: 'press',
    fig: "限制被撤銷",
  },
  {
    kicker: '3.5', title: "持有與攜帶武器的權利", sub: "Heller、McDonald、Bruen、Rahimi",
    body: `
      <p class="lede">「紀律良好的民兵是自由州的安全所必需,人民持有和攜帶武器的權利,不得侵犯。」</p>
      <p>在美國歷史的大部分時期,最高法院很少談到第二修正案。如今有四個判例界定了它;圖中每個方格會隨著對應判例出現而亮起。</p>
      <ul>
        <li><i>District of Columbia v. Heller</i>(2008,5–4):在家中持有手槍以自衛是<b>個人</b>權利,不只限於服民兵役。華盛頓特區屬於聯邦,因此這只約束聯邦政府。</li>
        <li><b><i>McDonald v. Chicago</i></b>(2010,5–4,必讀):這項權利透過第十四修正案被納入適用,約束各州與各市。芝加哥的手槍禁令因而失效。</li>
        <li><i>New York State Rifle &amp; Pistol Association v. Bruen</i>(2022,6–3):這項權利延伸到在公共場所攜帶手槍;紐約不能要求申請人說明「正當理由」才發給執照。槍枝法律必須符合國家歷史上管制槍枝的傳統。</li>
        <li><i>United States v. Rahimi</i>(2024,8–1):維持聯邦法律,即受家暴限制令約束者不得持有槍枝。這項權利並非沒有限制;有歷史類似前例的限制仍然成立(圖中藍色部分)。</li>
      </ul>
      <p>這場辯論正是本章主題的縮影:個人自由對上公共安全,由最高法院決定歷史把界線畫在哪裡。</p>
    `,
    cam: { target: [ST.guns, -1.4, 0], az: -8, el: 36, dist: 32 }, lit: 'gunright', look: {}, scene: 'guns',
    fig: "這項權利的範圍",
  },
  {
    kicker: '3.6', title: "自由與秩序", sub: "在自由與公共安全之間取得平衡",
    body: `
      <p class="lede">每一個涉及公民自由的案件,都是在衡量個人自由與政府維護秩序和安全的利益。</p>
      <p>圖中把案件一件一件放上天平,放在勝訴的那一邊:</p>
      <table class="data"><tr><th>案件</th><th>爭點</th><th>勝訴方</th></tr>${M.BAL.map(k => `<tr><td><i>${k.name}</i>, ${k.year}</td><td>${k.t}</td><td>${k.w}</td></tr>`).join('')}</table>
      <p>政府需要多大的分量,取決於涉及哪一項權利。依內容限制言論的法律,或涉及基本權利的法律,適用<b>嚴格審查</b>:必須以最窄的手段,達成迫切的利益。與內容無關的時間、地點與方式規則,審查較寬鬆。在第二修正案方面,<i>Bruen</i> 以歷史與傳統的標準取代了這類衡量。</p>
      <p>考試會點名兩項辯論:<b>第八修正案</b>與死刑(<i>Furman v. Georgia</i>,1972,判決當時的死刑適用方式違憲;<i>Gregg v. Georgia</i>,1976,依新法規再度允許),以及槍枝管制和政府蒐集<b>數位元資料</b>(涉及第二與第四修正案)究竟是增進公共安全,還是侵害個人權利。</p>
      <p>戰爭與緊急狀態曾使天平傾向秩序(<i>Schenck</i>;<i>Korematsu v. United States</i>,1944,維持對日裔美國人的拘禁)。在較平靜的時期,最高法院往往又回到偏向自由。考試會要你針對某個情境,解釋判決偏向哪一方的利益,以及原因。</p>
    `,
    cam: { target: [ST.balance, 0.4, 0], az: -4, el: 8, dist: 34 }, lit: 'balcase', look: {}, scene: 'balance',
    fig: "天平傾斜",
  },
  {
    kicker: '3.7', title: "選擇性納入", sub: "權利法案,適用於各州",
    body: `
      <p class="lede">第十四修正案(1868 年)規定,任何州都不得「未經正當法律程序,剝奪任何人的生命、自由或財產」。最高法院透過這項條款,把權利法案的大部分內容逐項適用於各州。</p>
      <p>這個過程稱為<b>選擇性納入</b>:之所以是「選擇性」,是因為最高法院在案件提出某項權利時,才逐項審查,並問它是否為美國司法制度的根本。圖中以一整年橫跨棋盤;每項權利會隨著對應判例出現而亮起。</p>
      ${incTable}
      <p><i>Gitlow v. New York</i>(1925)從言論自由開啟了這個過程。大部分刑事程序的權利,則在 1960 年代的華倫法院時期跟進。<b><i>McDonald v. Chicago</i></b>(2010)納入了持有武器的權利;<i>Timbs v. Indiana</i>(2019,9–0)納入了禁止過高罰金;<i>Ramos v. Louisiana</i>(2020)納入了重罪須由陪審團一致裁決。</p>
      <p>有少數權利從未被納入:第三修正案(從未出現相關案件)、第五修正案的大陪審團起訴(<i>Hurtado v. California</i>,1884),以及第七修正案的民事陪審團。各州可以不經大陪審團就提起訴訟,也可以不設陪審團審理民事案件。</p>
      <p>納入是聯邦制的一種轉變:它讓聯邦法院得以推翻侵害自由的州法律。</p>
    `,
    cam: { target: [ST.incorp + 0.4, -0.2, 0], az: 0, el: 2, dist: 44 }, lit: 'incorporated', look: {}, scene: 'incorp',
    fig: "逐項權利,適用於各州",
  },
  {
    kicker: '3.8', title: "被告的權利", sub: "從搜索到判刑的正當程序",
    body: `      <p class="lede">正當法律程序是指,政府在剝奪任何人的生命、自由或財產之前,必須遵循公平的程序。對於被控犯罪的人,有四條修正案明訂了這些程序。</p>
      <ul>
        <li><b>第四條</b>:禁止不合理的搜索與扣押。依據<b>排除法則</b>(exclusionary rule),非法取得的證據不得在審判中使用;<i>Mapp v. Ohio</i>(1961)將此法則適用於各州。圖中,證據隨之掉落。</li>
        <li><b>第五條</b>:任何人「不得在任何刑事案件中被迫成為不利於自己的證人」。<i>Miranda v. Arizona</i>(1966,5–4):在拘禁訊問之前,警方必須告知嫌疑人有保持緘默的權利,以及有權請律師(藍色卡片)。</li>
        <li><b>第六條</b>:「獲得律師協助」的權利。<b><i>Gideon v. Wainwright</i></b>(1963,9–0,必考):Clarence Gideon 窮得請不起律師,在佛羅里達州因重罪受審,卻沒有律師。最高法院判決,各州必須為請不起律師的重罪被告提供律師,並推翻了 <i>Betts v. Brady</i>(1942)。圖中,一位律師來到被告身旁出庭。</li>
        <li><b>第八條</b>:不得要求過高的保釋金或處以過重的罰金,也不得施以殘酷且異常的刑罰。</li>
      </ul>
      <p>考試也會考例外情形:最高法院對排除法則允許「善意」例外(<i>United States v. Leon</i>,1984),對 <i>Miranda</i> 則允許公共安全例外(<i>New York v. Quarles</i>,1984)。兩者都是在被告的權利與公共安全之間取得平衡。</p>
      <p>第四條修正案如今也延伸到數位生活:警方在逮捕時扣押的手機,一般需要搜索令才能搜查(<i>Riley v. California</i>,2014);《愛國者法案》(Patriot Act,2001)讓國家安全局(National Security Agency)得以大量蒐集電話通聯紀錄,之後《自由法案》(USA Freedom Act,2015)終止了這種大量蒐集。</p>`,
    cam: { target: [ST.accused, -0.6, 0], az: -10, el: 18, dist: 36 }, lit: 'accused', look: {}, scene: 'accused',
    fig: "搜索、訊問、審判、量刑",
  },
  {
    kicker: '3.9', title: "隱私權", sub: "Griswold、Roe、Casey 與 Dobbs",
    body: `      <p class="lede">「隱私」一詞並未出現在憲法中。隱私權是否存在於正當法律程序條款之中,是最高法院最具爭議的問題之一。</p>
      <p>在 <i>Griswold v. Connecticut</i>(1965)中,最高法院推翻了禁止已婚夫妻使用避孕用品的法律,認為隱私權存在於數條修正案(第一、三、四、五、九條)的「半影」(penumbras)之中。</p>
      <p>這類權利屬於<b>未列舉權利</b>。有些大法官認為,它們是由預設這些權利的修正案所隱含;也有人指向<b>第九條修正案</b>,該條說明列舉某些權利,並不否定人民保有的其他權利。用正當法律程序條款來保護這類權利、使其不受恣意法律侵害,稱為<b>實質正當程序</b>(substantive due process)。</p>
      <p><b><i>Roe v. Wade</i></b>(1973,7–2)判決,隱私權是第十四條修正案正當法律程序條款所保障的「自由」的一部分,涵蓋女性決定墮胎的權利,並建立了三孕期架構,規定各州何時可以管制。<i>Planned Parenthood v. Casey</i>(1992)保留了 Roe 案的核心,但以<b>不當負擔</b>(undue burden)標準取代了三孕期架構。</p>
      <p><b>現行法律</b>:<i>Dobbs v. Jackson Women’s Health Organization</i>(2022 年 6 月 24 日)推翻了 <i>Roe</i> 與 <i>Casey</i>,就此問題的票數為 5–4(維持密西西比州法律的票數為 6–3)。憲法並未賦予墮胎的權利;這個問題交還給人民及其民選代表。圖中,紅色的保護在 2022 年終止,五十個州各自處理這個問題。</p>
      <p>從 2026 年秋季起,<i>Roe</i> 不再列於必考案例清單,但課程仍會提到 <i>Griswold</i>、<i>Roe</i> 與 <i>Dobbs</i>:要知道各案的判決內容、理由(實質正當程序與隱私),以及 <i>Dobbs</i> 推翻了 <i>Roe</i>。</p>`,
    cam: { target: [ST.privacy, -1.0, 0], az: 0, el: 4, dist: 35 }, lit: 'ribbon', look: {}, scene: 'privacy',
    fig: "一項權利先被承認,後被推翻",
  },
  {
    kicker: '3.10', title: "平等保護", sub: "Brown v. Board of Education",
    body: `
      <p class="lede">第十四修正案禁止任何州「在其管轄範圍內,否定任何人享有法律的平等保護」。數十年來,最高法院對這項保障的解讀都很狹隘。</p>
      <p>在 <i>Plessy v. Ferguson</i>(${B.plessy},7–1)一案中,最高法院支持路易斯安那州一項在鐵路車廂實施種族隔離的法律:只要設施平等,隔離就合憲。「隔離但平等」成為種族隔離的法律根據,在圖中以紅色表示。</p>
      <p>全國有色人種協進會(NAACP)在法庭上挑戰這項原則數十年,由瑟古德·馬歇爾領軍。在<b><i>Brown v. Board of Education</i></b>(${B.year},${B.vote},必讀)一案中,首席大法官華倫代表一致的最高法院寫道:「隔離的教育設施本質上就是不平等的。」實施隔離的公立學校違反平等保護條款;<i>Plessy</i> 案在公共教育方面被推翻。</p>
      <p>牆倒了,但課桌椅挪動得很慢。一年後(<i>Brown II</i>,${B.ii}),最高法院命令「以審慎而迅速的步調」廢除隔離,但許多南方州抵抗了多年。落實這項判決,需要總統(1957 年在小岩城派出軍隊)、國會(1964 年《民權法》切斷對隔離學校的聯邦經費)以及更多訴訟。</p>
      <p>平等保護如今已不限於種族:以種族分類適用嚴格審查,以性別分類適用中度審查,其他大多數分類只需有合理基礎。</p>`,
    cam: { target: [ST.brown, -1.0, 0], az: -10, el: 34, dist: 35 }, lit: 'wall', look: {}, scene: 'brown',
    fig: "從隔離到同處一室",
  },
  {
    kicker: '3.10', title: "Letter from a Birmingham Jail", sub: "一場運動為直接行動提出的主張",
    body: `      <p class="lede">社會運動運用第一條修正案的自由(言論、集會、請願),要求平等保護。</p>
      <p>1963 年 4 月,Martin Luther King Jr. 因在阿拉巴馬州 Birmingham 違反法院命令而帶領遊行,被關進監獄。白人牧師們發表公開信,稱這些示威「不智且不合時宜」。King 以《<b>伯明罕獄中書簡</b>》(Letter from a Birmingham Jail)作答,日期為 1963 年 4 月 16 日(必考文件):</p>
      <ul>
        <li>「任何地方的不正義,都是對所有地方正義的威脅。」</li>
        <li>「非暴力直接行動旨在製造危機、催生緊張,使一個始終拒絕談判的社群不得不面對問題。」</li>
        <li>「我們從痛苦的經驗中得知,自由絕不會由壓迫者自願給予;必須由被壓迫者去爭取。」</li>
        <li>「人不僅有法律上的責任,更有道德上的責任去服從正義的法律。相反地,人也有道德上的責任去違抗不正義的法律。」</li>
      </ul>
      <p>論點是:隔離法律是不正義的,等待已經失敗,因此和平的<b>公民不服從</b>(civil disobedience),也就是公開接受處罰,是正當的。考試時,要把這封信與第十四條修正案的承諾、第一條修正案對抗議的保護,以及隨後的法律(3.11)連結起來。</p>
      <p>圖中追蹤了這條鏈:運動的訴求(紅色)傳到國會,成為法律(藍色),並在最高法院接受檢驗。其他運動也走了同樣的路:婦女運動(全國婦女組織(National Organization for Women),1966 年成立)、反墮胎與支持墮胎選擇權運動、身心障礙者權利運動、LGBTQ 權利運動。</p>`,
    cam: { target: [ST.chain - 2.5, -0.4, 0], az: -14, el: 14, dist: 33 }, lit: 'movement', look: {}, scene: 'chain',
    fig: "運動、法律、法院",
  },
  {
    kicker: '3.11', title: "政府的回應", sub: "民權法律與法院",
    body: `      <p class="lede">三個部門都回應了民權運動:國會以立法,總統以執法,法院以支持這些法律。</p>
      <ul>
        <li><b>《1964 年民權法案》</b>(1964 年 7 月 2 日簽署):禁止在公共場所(第二章)、接受聯邦經費的計畫,以及就業(第七章)中,因種族、膚色、宗教、性別或原國籍而歧視。國會運用的是<b>商業權</b>;最高法院在 <i>Heart of Atlanta Motel v. United States</i>(1964)中支持第二章。</li>
        <li><b>《1965 年投票權法》</b>(1965 年 8 月 6 日),在 Selma 遊行之後通過:暫停適用該法所涵蓋各州的讀寫能力測驗(1970 年擴及全國禁止,1975 年成為永久規定),並派遣聯邦審查員登記選民。第 5 條要求有歧視歷史的州在更改投票規則前,須先取得聯邦的<b>事前審查</b>(preclearance);第 4(b) 條則訂出哪些州適用的公式。此法在 <i>South Carolina v. Katzenbach</i>(1966)中獲得支持。</li>
        <li><b>第二十四條修正案</b>(1964):聯邦選舉中不得課徵人頭稅。</li>
        <li><b>《1972 年教育修正案》第九章</b>(Title IX):「在美國,任何人不得因性別而被排除參與、被拒絕享有,或遭受歧視,於任何接受聯邦財政援助的教育計畫或活動中。」</li>
      </ul>
      <p><b>現行法律</b>:在 <i>Shelby County v. Holder</i>(2013,5–4)中,最高法院認定第 4(b) 條的涵蓋公式已經過時而予以推翻。第 5 條仍然有效,但在國會制定新公式之前不適用於任何州,因此事前審查已經停止。</p>
      <p>總統也會採取行動:Eisenhower 派軍隊讓 Little Rock Central High 實施種族融合(1957),行政命令也禁止聯邦承包商有歧視行為。</p>`,
    cam: { target: [ST.chain + 2, -0.4, 0], az: 10, el: 14, dist: 36 }, lit: 'congress', look: {}, scene: 'chain',
    fig: "訴求化為法律",
  },
  {
    kicker: '3.12', title: "多數人與少數人的權利", sub: "《解放宣言》及其後",
    body: `
      <p class="lede">多數決是原則,但憲法與法院會保護少數群體,不被多數壓過。這項原則所面對最長久的考驗,就是種族問題。</p>
      <p>1863 年 1 月 1 日,南北戰爭期間,林肯總統發布《<b>解放奴隸宣言</b>》(Emancipation Proclamation,必讀文件)。他運用身為三軍統帥的戰爭權力,宣告當時叛亂各州中所有被奴役的人「現在以及今後都是自由的」。這項宣言只適用於仍在叛亂的地區,不適用於效忠聯邦的蓄奴州,也不適用於聯邦軍控制下的田納西,而且只有隨著聯邦軍隊推進才能執行。</p>
      <p>要讓自由在各地永久成立,靠的是<b>第十三條憲法修正案</b>(1865 年):「奴隸制度與非自願勞役,除作為對依法定罪之犯罪的懲罰外,不得存在於美國境內。」第十四條修正案(1868 年)保障公民身分、正當法律程序與平等保護;第十五條修正案(1870 年)保障不分種族的投票權。</p>
      <p>圖中呈現這段時間軸。這些保障之後,接著是 <i>Plessy</i>(1896 年)案,以及近一個世紀的種族隔離,然後才有 <i>Brown</i>(1954 年)案與 1964 年、1965 年的法律。寫在紙上的權利,需要運動、國會與法院來落實。</p>
      <p>多數決與少數權利之間的張力貫穿整個單元:<i>Brown</i> 案推翻了多數通過的種族隔離法律;<i>Yoder</i> 案保護了宗教少數;<i>Tinker</i> 案則讓少數幾名學生對抗學校董事會。</p>
    `,
    cam: { target: [ST.long, -1.2, 0], az: 0, el: 4, dist: 35 }, lit: 'emancipation', look: {}, scene: 'long',
    fig: "從解放奴隸到民權法律",
  },
  {
    kicker: '3.12', title: "種族與選區", sub: "Shaw v. Reno",
    body: `
      <p class="lede">劃分選區以幫助少數群體選出自己的候選人,可以保護少數權利,但依種族來分配選民,也會引發平等保護的問題。</p>
      <p>1990 年人口普查後,北卡羅來納州劃出第二個黑人占多數的選區,即第 12 選區:長約 160 英里,有些地方窄得不比它沿著的公路寬。白人選民提起訴訟。在 <b><i>Shaw v. Reno</i></b>(${M.SHAW.year},${M.SHAW.vote},必讀)案中,法院認定,若選區形狀怪異到只能用種族來解釋,就是<b>種族選區劃分不公</b>(racial gerrymander),須依平等保護條款接受嚴格審查。</p>
      <p>圖中是一個假設的州,有 ${M.GRID.w * M.GRID.h} 個投票區,其中 ${pc(M.SH_ALL)} 個主要是少數群體居住(藍色)。緊湊的選區藍色占 ${pc(M.SH_COMPACT)};沿著該群體居住帶劃出的選區則是 ${pc(M.SH_SNAKE)}。形狀與種族兩者合起來,正是 <i>Shaw</i> 案所要問的。</p>
      <p>矛盾在於:《投票權法》禁止稀釋少數群體的選票,這可能需要劃出這類選區,而平等保護條款卻限制以種族來劃分選區。<b>現行法律</b>:在 <i>Louisiana v. Callais</i>(${M.SHAW.callais} 年 4 月 29 日,6–3)案中,法院認定路易斯安那州第二個黑人占多數的選區是違憲的種族選區劃分不公,因為《投票權法》第 2 條並未要求這樣做,並對第 2 條何時要求此類選區設下了更嚴格的條件。</p>
    `,
    cam: { target: [ST.districts, -1.6, 0.6], az: -6, el: 50, dist: 31 }, lit: 'district', look: {}, scene: 'districts',
    fig: "依種族劃分的選區",
  },
  {
    kicker: '3.13', title: "優惠性差別待遇", sub: "從 Bakke 案到 Students for Fair Admissions 案",
    body: `
      <p class="lede"><b>平權行動</b>(affirmative action)是指把種族、族裔、性別或其他特徵納入考量的政策,目的在於補救過去的歧視或差距,或使學校或職場更多元。在平等保護之下,法院已縮限這類政策,並在大學招生方面終止了它。</p>
      <ul>
        <li><i>Regents of the University of California v. Bakke</i>(${S.bakke}):加州大學戴維斯分校醫學院在 ${S.n} 個名額中保留 ${S.reserved} 個給特殊招生計畫。僵化的種族<b>配額</b>違反平等保護;但種族可以是眾多考量因素之一(每個座位上的紅色小片)。</li>
        <li><i>Grutter v. Bollinger</i>(${S.grutter},5–4):支持密西根大學法學院的個別審查,把種族作為促進多元的「加分」。同一天,<i>Gratz v. Bollinger</i> 案則推翻了該校大學部依種族自動加分的做法。</li>
        <li><b>現行法律</b>:<i>Students for Fair Admissions v. Harvard</i> 與 <i>v. University of North Carolina</i>(${S.sffa} 年 6 月 29 日;6–2 與 6–3)認定,考量種族的招生計畫違反平等保護條款(以及《民權法》第六章)。大學仍可考慮申請人自己陳述種族如何影響其生活。</li>
      </ul>
      <p>圖中,保留的名額在 ${S.bakke} 中下沉,每個座位上的小片則在 ${S.sffa} 中消失。這場爭論的一方是機會平等、補救過去的歧視與多元,另一方則是政府不應依種族對人分類的原則。</p>
    `,
    cam: { target: [ST.seats, -1.4, 0.4], az: -10, el: 44, dist: 29 }, lit: 'quota', look: {}, scene: 'seats',
    fig: "一個 100 人的班級",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const relNow = s => R[M.relAt(M.clk(s, 'relig')).k];
const gunNow = s => M.gunYear(M.clk(s, 'guns'));
const balNow = s => M.BAL[M.balAt(M.clk(s, 'balance')).k];
export const PLATES = {
  ...Object.fromEntries(M.AMEND.map(([n, short, text], i) => [`a${i + 1}`, { text, facts: () => [['amendment', n], ['protects', short.toLowerCase()], ['ratified', M.RATIFIED]] }])),
  gov: { text: "聯邦政府。每一道藍色推力都是它的一項行動;每一項都會被它所侵害的修正案擋下。自由是對政府的限制。", facts: s => [["目前審理中", `第 ${M.AMEND[M.billAt(M.clk(s, 'bill')).k][0]} 條修正案`]] },
  people: { text: "《權利法案》所保護的個人。透過第十四條修正案,其大部分保障現在對各州也同樣有效。", facts: () => [['amendments', `${M.AMEND.length}`], ['ratified', M.RATIFIED]] },
  estab: { text: "政府不得贊助、資助或偏袒宗教。政府行為若越過這道牆,就會被判無效。", facts: () => [["在此被推翻的案件", R.filter(r => r.x === -1).map(r => r.name.split(' v. ')[0]).join(', ')], ["現行檢驗標準", "歷史與傳統(Kennedy,2022)"]] },
  freeex: { text: "政府不得禁止宗教活動。一項適用於所有人的中立法律通常是允許的(Smith 案);針對某一信仰的法律,或在沒有足夠強理由下加重其負擔的法律,則不被允許。", facts: () => [["在此被推翻的案件", R.filter(r => r.x === 1).map(r => r.name.split(' v. ')[0]).join(', ')]] },
  relcases: { text: "每個案件都放在法院所定的位置:被判無效就靠在牆上,行為被允許就放在通道中。", facts: s => { const r = relNow(s); return [['case', `${r.name}, ${r.year}`], ['action', r.act], ['ruling', r.out]]; } },
  gate: { text: "校門:學生通過校門時不會「放棄其憲法權利」,但在校內,學校可以限制會嚴重擾亂校園秩序的言論。", facts: () => [['case', `Tinker v. Des Moines,${M.TINKER.year}`], ['vote', M.TINKER.vote]] },
  students: { text: "學生們,其中有些人戴著黑色臂章抗議越戰。臂章是象徵性言論,沉默而和平:受到保護。", facts: () => [['armbands', `${M.TINKER.bands.length} of ${M.TINKER.n}`], ['test', "實質干擾"]] },
  allspeech: { text: "所有言論預設都受保護。在紅色區域之外,政府不得因言論的內容而處罰它,無論多麼冒犯。", facts: () => [["同樣不受保護", "真正的威脅、猥褻、誹謗、挑釁言詞"]] },
  zone: { text: "政府可以因其所造成的危險而處罰的言論。依 Schenck 案的明顯而立即危險標準,這個區域很寬;依 Brandenburg 案,則只涵蓋針對並可能引發立即違法行為的言論。", facts: s => { const v = M.testYear(M.clk(s, 'tests')); return [['year', `${y(v)}`], ['test', M.testName(v)]]; } },
  pegs: { text: "四種言論,依它們現在離違法行為有多近來排列。隨著這個區域縮小,其中三種變成受保護;現在只有煽動群眾攻擊仍留在區域內。", facts: s => { const r = M.testR(M.testYear(M.clk(s, 'tests'))); return M.PEGS.map(p => [p.t, p.r < r ? 'punishable' : 'protected']); } },
  track: { text: "出版:從報社到讀者。", facts: s => [['date', M.PRESS.dates[M.pressPhase(M.clk(s, 'press'))]]] },
  restraint: { text: "事前限制(prior restraint):在出版前禁止出版的命令。它在合憲性上受到強烈的反對推定,政府必須負擔沉重的舉證責任才能證明其正當。", facts: () => [['ordered', M.PRESS.dates[1]], ['lifted', M.PRESS.dates[2]]] },
  scotus: { text: "New York Times Co. v. United States:法院簡短的 per curiam 意見認為政府未能盡到舉證責任;出版恢復。", facts: () => [['decided', M.PRESS.dates[2]], ['vote', M.PRESS.vote]] },
  gungrid: { text: "權利約束誰(列)以及在哪裡(欄)。", facts: () => [['rows', "聯邦;州與地方"], ['columns', "在家中;在公共場所"]] },
  gunright: { text: "法院認定第二條修正案適用的範圍,每個方塊隨其案件的年份升起。", facts: s => { const v = gunNow(s), k = M.gunCase(v); return [['year', `${y(v)}`], ['latest', k ? `${k.name}, ${k.year}` : "尚無"]]; } },
  gunlimits: { text: "Rahimi(2024 年)案支持一項聯邦法律,對受家庭暴力限制令約束的人解除其武裝:有歷史類比的規範得以成立。", facts: () => [['case', "United States v. Rahimi,2024"], ['vote', '8–1']] },
  guntime: { text: "定義現代第二條修正案的四個案件。", facts: () => M.GUNCASES.map(k => [`${k.name}, ${k.year}`, k.vote]) },
  fulcrum: { text: "法院在自由與公共秩序和安全之間衡量。天平傾向哪一邊,取決於該權利、事實與時代。", facts: s => { const k = balNow(s); return [['case', `${k.name}, ${k.year}`], ['prevailed', k.w]]; } },
  libpan: { text: "個人的自由。", facts: () => [["在此勝訴的案件", M.BAL.filter(k => k.side === 1).map(k => k.name.split(' v. ')[0]).join(', ')]] },
  ordpan: { text: "公共秩序與安全。", facts: () => [["在此勝訴的案件", M.BAL.filter(k => k.side === -1).map(k => k.name.split(' v. ')[0]).join(', ')]] },
  balcase: { text: "現在放在天平上的案件,落在勝訴的一方。", facts: s => { const k = balNow(s); return [['case', `${k.name}, ${k.year}`], ["攸關的事項", k.t], ['prevailed', k.w]]; } },
  fourteenth: { text: "1868 年批准的第十四條修正案:「任何州,未經正當法律程序,不得剝奪任何人的生命、自由或財產。」《權利法案》就是透過這項條款適用於各州。", facts: () => [['ratified', `${M.FOURTEENTH}`]] },
  incorporated: { text: "每項權利從其案件認定它對各州有拘束力的那一年開始。選擇性:隨案件出現,一次一項權利。", facts: s => { const v = M.incYear(M.clk(s, 'incorp')), l = M.incLast(v); return [['year', `${y(v)}`], ["已納入(顯示中)", `${M.incCount(v)} of ${M.INC.length}`], ['latest', l ? `${l.right}: ${l.kase}, ${l.year}` : '—']]; } },
  notinc: { text: "從未被納入的權利:它們只約束聯邦政府。", facts: () => M.NOT_INC.map(r => [`${r.am}: ${r.right}`, r.why]) },
  path: { text: "一個刑事案件,從搜索到判刑。在每個階段,都有一條修正案保障正當法律程序。", facts: () => M.STAGES.map(st => [st.at, `第 ${st.am} 條修正案`]) },
  ...Object.fromEntries(M.STAGES.map((st, k) => [`st${k}`, { text: `${st.at[0].toUpperCase() + st.at.slice(1)}: ${st.what}.`, facts: () => [['amendment', st.am], ['case', st.kase]] }])),
  accused: { text: "被告,以及非法扣押的證據(丟下:排除法則)、Miranda 警告(藍色卡片),以及在審判時由國家提供的律師。", facts: s => { const st = M.STAGES[M.accStage(M.accAt(M.clk(s, 'accused')).s)]; return [['stage', st.at], ['amendment', st.am], ['case', st.kase]]; } },
  ribbon: { text: "憲法上的墮胎權,從 Roe(1973 年)案到 Dobbs(2022 年)案:在 Roe 案的三階段架構下較高,在 Casey 案的不當負擔標準下較低,後者允許更多規範。", facts: () => [['recognised', "Roe v. Wade,1973,7–2"], ['overruled', "Dobbs,2022 年 6 月 24 日"]] },
  griswold: { text: "Griswold v. Connecticut(1965 年):隱私權,保護已婚夫婦使用避孕用品。Dobbs 案並未推翻它。", facts: () => [['year', '1965']] },
  privcases: { text: "四個案件,依時間順序。", facts: () => M.PRIV.map(p => [`${p.name}, ${p.year}`, p.t]) },
  states: { text: "自 Dobbs 案以後,各州透過自己的法律與憲法來決定。", facts: () => [['states', '50']] },
  wall: { text: "「隔離但平等」:依法律進行的種族隔離,在 Plessy v. Ferguson(1896 年)案中獲得支持,並在 Brown(1954 年)案中就公立學校被推翻。", facts: s => { const b = M.brownAt(M.clk(s, 'brown')); return [['now', b.wall < 0.5 ? `Plessy, ${B.plessy}` : `Brown, ${B.year}`], ["Brown 案投票", B.vote]]; } },
  rooms: { text: "兩所學校,兩群學生;Brown 案之後,變成一所。廢除隔離進行得很慢:「以審慎的速度」(Brown II,1955 年)。", facts: () => [['pupils', '24'], ["Brown II", `${B.ii}`]] },
  movement: { text: "一場社會運動:遊行、抵制、靜坐與信件,運用第一條修正案來爭取平等保護。", facts: s => [['now', M.CHAIN[M.chainAt(M.clk(s, 'chain')).k].move]] },
  congress: { text: "國會把訴求轉為法律:《民權法》(1964 年)、《投票權法》(1965 年)、第九條款(Title IX,1972 年)。", facts: s => [['law', M.CHAIN[M.chainAt(M.clk(s, 'chain')).k].law]] },
  court: { text: "最高法院決定法律是否合憲,以及它的適用範圍有多廣。", facts: s => [['ruling', M.CHAIN[M.chainAt(M.clk(s, 'chain')).k].court]] },
  demand: { text: "訴求(紅色)前往國會,以法律(藍色)的形式離開,等待在法院接受檢驗。", facts: s => { const e = M.CHAIN[M.chainAt(M.clk(s, 'chain')).k]; return [['movement', e.move], ['law', e.law]]; } },
  events: { text: "從《權利法案》到民權法律的里程碑。灰色的 Plessy 案是一步倒退。", facts: () => M.LONG.map(e => [`${e.year}`, e.t]) },
  emancipation: { text: "《解放奴隸宣言》(1863 年 1 月 1 日)解放了叛亂各州中被奴役的人;第十三條修正案(1865 年 12 月 6 日批准)廢除了全美國的奴隸制度。", facts: () => [['proclamation', "1863 年 1 月 1 日"], ["第十三修正案", "1865 年 12 月 6 日"]] },
  voters: { text: `一個假設的州,共有 ${M.GRID.w * M.GRID.h} 個選區;藍色選區的居民主要屬於某一少數族群,沿著一條蜿蜒的帶狀地區居住。`, facts: () => [["藍色選區", `${M.MINOR.size} of ${M.GRID.w * M.GRID.h}`], ['share', pc(M.SH_ALL)]] },
  district: { text: "一個有 24 個選區的選舉區:先是形狀緊湊,再沿著這條帶狀地區劃分。若形狀只能用種族來解釋,依 Shaw v. Reno 案就是種族選區劃分不當(racial gerrymander)。", facts: () => [['compact', `${pc(M.SH_COMPACT)} blue`], ["依種族劃分", `${pc(M.SH_SNAKE)} blue`]] },
  seats: { text: "一所醫學院新生班的 100 個名額。", facts: s => [['year', `${M.seatsAt(M.clk(s, 'seats')).year}`]] },
  quota: { text: `加州大學戴維斯分校為特別招生計畫保留了 ${S.n} 個名額中的 ${S.reserved} 個。Bakke(1978)案推翻了這項配額制度。`, facts: () => [['reserved', `${S.reserved} of ${S.n}`], ["被宣告無效", `${S.bakke}`]] },
  plus: { text: "在每位申請者的審查中,把種族當作眾多因素之一,這是 Bakke 案與 Grutter 案所允許的做法;SFFA v. Harvard(2023)案終止了它在大學招生中的適用。", facts: () => [['allowed', `${S.bakke}–${S.sffa}`], ['ended', `6 月 29 日,${S.sffa}`]] },
};
