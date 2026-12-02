// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js. Quotations are from public-domain texts
// (published in the US before 1931), each with its source in a comment; later works are described, not quoted at length.
import * as M from './model.js';
import { ST, geo } from './world.js';

const n = x => x.toLocaleString('en-US');
const pct = x => `${Math.round(x * 100)}%`;
const A = k => M.AMEND.find(a => a.key === k);
const LM = k => M.LAWMAKERS.find(l => l.key === k);
const yr = x => Math.floor(x);
const US = geo(-95, 37), NE = geo(-82, 38), ATL = geo(-35, 22);
const [la96, la00, la04] = M.LA_VOTERS;
const city = nm => M.CITIES.find(c => c.name === nm);
const grow = c => (c.p1930 / c.p1910).toFixed(1);

export const PAGES = [
  {
    kicker: "第3單元", title: "自由的實踐", sub: `${M.UNIT.from}–1940 年代`,
    body: `
      <p class="lede">自由在 1865 年到來。此後八十年，它意味著什麼一直在爭奪之中：在國會與法院，在農場與教室，在報紙……</p>
      <p>這個單元從<b>重建修正案</b>開始，它們使非裔美國人成為公民、黑人男性成為選民，接著經過它們在吉姆·克勞法、剝奪投票權與私刑的<b>低谷</b>（nadir）中被破壞，一直到非裔美國人如何仍然建立起自己的生活與機構：重聚的家庭、學校與大學、銀行與企業、黑人報刊、婦女俱樂部，以及<b>新黑人運動</b>與<b>哈林文藝復興</b>的文化繁花。最後是離開南方的<b>大遷徙</b>、來自加勒比海的移民，以及馬庫斯·加維的<b>世界黑人進步協會</b>（UNIA），那是非裔美國人歷史上最大的泛非運動。</p>
      <p>有一條線貫穿其中：非裔美國人彼此之間爭論如何前進。是工業教育還是博雅教育；是經濟上自助還是現在就爭取政治權利；是留在南方還是離開；是在美國安家還是望向非洲。</p>
      <p>圖是那場遷徙的地圖：前南方邦聯（灰色），以及騎行北上芝加哥、底特律、紐約與費城的南方黑人（<span style="color:var(--red)">紅色</span>），隨著人數增加，這些城市的黑人社區也隨之升起；來自加勒比海的移民（<span style="color:var(--blue)">藍色</span>）抵達紐約與佛羅里達。</p>
      <table class="data">
        <tr><th>主題</th><th></th></tr>
        <tr><td>3.1</td><td>重建修正案</td></tr>
        <tr><td>3.2–3.3</td><td>黑人家庭重聚與解放黑奴事務局；《黑人法典》、土地與勞動</td></tr>
        <tr><td>3.4–3.6</td><td>重建的失敗；剝奪投票權與吉姆·克勞法；白人至上主義的暴力與紅色夏季</td></tr>
        <tr><td>3.7–3.8</td><td>膚色界線與雙重意識；提升的意識形態與黑人女性的領導</td></tr>
        <tr><td>3.9–3.10</td><td>黑人組織與機構；HBCU 與黑人希臘字母組織</td></tr>
        <tr><td>3.11–3.14</td><td>新黑人運動與哈林文藝復興；攝影；詩中的非洲；音樂、戲劇與電影</td></tr>
        <tr><td>3.15</td><td>黑人歷史教育與非裔美國人研究</td></tr>
        <tr><td>3.16–3.17</td><td>大遷徙；非洲加勒比移民</td></tr>
        <tr><td>3.18</td><td>世界黑人進步協會</td></tr>
      </table>
      <p>第 3 單元占 AP 考試的 ${M.UNIT.weight}。</p>`,
    cam: { target: [US[0] + 1.2, 0, US[2] + 0.6], az: 0, el: 62, dist: 30 }, lit: 'migrants', look: { unia: 0 }, scene: 'migr',
    fig: "大遷徙",
  },
  {
    kicker: '3.1', title: "重建修正案", sub: "公民身分、平等保護與投票權",
    body: `
      <p class="lede">在重建時期（1865–1877），聯邦政府著手讓邦聯各州回到聯邦，並確立與保護自由人與前被奴役的非裔美國人的權利。有三條憲法修正案對界定自由與公民身分的意義影響最大。</p>
      <table class="data">
        <tr><th>修正案</th><th>內容</th></tr>
        <tr><td>${A('xiii').n}（${A('xiii').y}）</td><td>廢除奴隸制與非自願勞役，<i>但作為犯罪的懲罰除外</i></td></tr>
        <tr><td>${A('xiv').n}（${A('xiv').y}）</td><td>出生公民權與法律的平等保護；推翻了 <i>Dred Scott v. Sandford</i>（1857）</td></tr>
        <tr><td>${A('xv').n}（${A('xv').y}）</td><td>不得「因種族、膚色或曾為奴隸」而否定投票權：黑人男性得以投票</td></tr>
      </table>
      <blockquote>“${A('xiv').text}”<br>—— 第十四修正案，第 1 款</blockquote>
      <p>第十三修正案的例外條款立即產生影響：南方各州會以流浪罪與輕微罪行的逮捕，迫使黑人男性重回無償勞動（3.3）。第十五修正案沒有提到性別，所以只給了黑人男性投票權；一些婦女參政運動者，無論白人或黑人，曾主張把女性包括在內。</p>
      <p><b>政治中的黑人男性。</b>有了投票權，數千名非裔美國人，其中許多是前奴隸，參與南方政治，這是那個時代最重要的特徵之一：近 ${n(M.CONGRESS.officeholders)} 人擔任公職，從地方職位到美國參議院。密西西比州的<b>${LM('revels').name}</b>，具有非洲與原住民血統，於 ${yr(LM('revels').a)} 年成為第一位進入國會的非裔美國人；南卡羅來納州的<b>${LM('rainey').name}</b>，生來是奴隸，是第一位進入眾議院的人。<b>${LM('bruce').name}</b>，生來是奴隸，是第一位當選完整任期參議員的人（${yr(LM('bruce').a)}–${yr(LM('bruce').b)}）；<b>${LM('lynch').name}</b>曾是第一位密西西比州眾議院的黑人議長；<b>${LM('rapier').name}</b>創辦了阿拉巴馬州第一份黑人經營的報紙。1880 年代初一幅為表彰他們而製作的版畫肖像，把這五人放在一起。</p>
      <p>這些權利沒能維持。從 1870 年到 1901 年，有 ${M.CONGRESS.n1870_1901} 位非裔美國人在國會任職；北卡羅來納州的 ${LM('white').name} 於 ${M.CONGRESS.gap[0]} 年離任後，一直沒有人，直到被大遷徙填滿的芝加哥北方選區所選出的${LM('depriest').name}，於 ${M.CONGRESS.gap[1]} 年就任。非裔美國人在 1960 年代必須為重新取回他們在 1870 年代已經贏得的權利而奮鬥。</p>
      <p>圖是 ${M.AM.from} 年到 ${M.AM.to - 1} 年的時間軸：隨著年份到來，各修正案一一立起，每位議員的任期長成一根<span style="color:var(--red)">紅色</span>長條；灰色的厚板是那段漫長的空缺。</p>`,
    cam: { target: [ST.amend - 0.9, 0.4, 1.2], az: 0, el: 52, dist: 46 }, lit: 'amendments', look: { unia: 0 }, scene: 'amend',
    fig: "贏得的權利，與漫長的空缺",
  },
  {
    kicker: '3.2–3.3', title: "家庭、土地與勞動", sub: "解放黑奴事務局、《黑人法典》、分成佃農制",
    body: `
      <p class="lede">奴隸制拆散了家庭：親人被賣走、被遷移，名字被奴隸主更改。自由首先意味著找到彼此。</p>
      <p><b>家庭重聚。</b>前被奴役的人走了數百英里，口耳相問，並在黑人報刊上刊登啟事，例如非洲衛理聖公會的《<i>The Christian Recorder</i>》，以名字、奴隸主與被賣出的地點，描述失散的孩子、父母與配偶。奴隸制下的婚姻沒有法律效力，儘管許多夫婦曾「跳過掃帚」（jumped the broom）；如今數千人合法結婚，許多人以自由人的身分取了新名字。家庭聚會至今仍是傳統，它就源自那場尋親。</p>
      <p><b>解放黑奴事務局</b>（難民、解放奴隸與廢棄土地事務局），由國會於 ${M.BUREAU.act} 年設立，${M.BUREAU.closed} 年關閉，管理被遺棄與沒收的土地，但它的主要工作是幫助前被奴役者成為公民：食物與衣物、合法婚姻、協助尋找親人、勞動契約，最重要的是學校。霍華德大學就是以它的首長奧利弗·O·霍華德將軍命名。</p>
      <p><b>四十英畝。</b>${M.SHERMAN.y} 年 1 月，威廉·T·雪曼將軍的<b>第 15 號特別野戰命令</b>，劃出從南卡羅來納州到佛羅里達州沿海約 ${n(M.SHERMAN.acres)} 英畝的土地給獲釋的家庭，每份 ${M.SHERMAN.plot} 英畝；約有 ${n(M.SHERMAN.settled)} 人在那裡定居。安德魯·強森總統當年就撤銷了這項命令；土地回到原來的主人或北方投資者手中，這些家庭被驅逐，或被迫簽下勞動契約。</p>
      <p><b>《黑人法典》。</b>${M.BLACKCODES[0]} 與 ${M.BLACKCODES[1]} 年，在總統主導的重建之下，南方各州議會通過了《黑人法典》，恢復了奴隸法典的大部分控制：它們限制非裔美國人在哪些地方可以擁有或租用財產，要求他們簽下低薪的年度勞動契約，把沒有契約的人以「流浪者」罪名罰款或監禁，並讓法院可以在未經父母同意下，把黑人孩子綁在無償的「學徒」關係上。</p>
      <p><b>分成佃農制與作物留置權。</b>沒有土地，大多數獲釋者耕種別人的土地。地主提供土地、小屋與工具；佃農以收成的一大部分，常是一半，來支付。商人以即將到來的收成作擔保，賒帳「供應」食物與用品（<b>作物留置權</b>，crop lien），利息很高。收成付不起帳單時，債務就延續到下一年。在圖的假設年度中，${M.CROP.bales} 包棉花每包 $${M.CROP.price}，共 $${M.cropValue}；一半給地主，這個家庭的 $${M.cropperGets} 比 $${M.CROP.bill} 的帳單少 $${M.carried}，所以下一年一開始就欠債，再下一年也是。貧窮的白人農民也困在同樣的體制裡。</p>
      <p><b>囚犯租賃</b>封住了這個陷阱：南方各州把囚犯，多半是因債務、假指控或輕微罪行入獄的黑人男性，租給種植園主、礦場與鐵路，讓他們在近乎奴隸制的條件下無償勞動，這正是第十三修正案的例外條款所容許的用途。</p>`,
    cam: { target: [ST.labor + 0.4, 0.3, 0.2], az: 0, el: 44, dist: 31 }, lit: 'cycle', look: { unia: 0 }, scene: 'labor',
    fig: "四十英畝與債務的圈",
  },
  {
    kicker: '3.4–3.6', title: "低谷", sub: "重建的失敗、吉姆·克勞法、暴民",
    body: `
      <p class="lede">The historian Rayford Logan called the years from the end of Reconstruction to the Second World War the “nadir,” the lowest point of American race relations.</p>
      <p><b>The defeat of Reconstruction.</b> After the disputed election of 1876, the <b>Compromise of ${M.COMPROMISE}</b> withdrew the last federal troops from Southern statehouses. Southern states rewrote their constitutions to segregate by law (<i>de jure</i>) and to keep Black men from voting with <b>poll taxes</b>, <b>literacy tests</b> judged by white registrars, and <b>grandfather clauses</b> that exempted men whose grandfathers could vote before 1867, that is, white men. Louisiana’s constitution of ${M.LA_CONST} shows the effect: ${n(la96[1])} Black voters were registered in ${la96[0]}, ${n(la00[1])} in ${la00[0]}, and ${n(la04[1])} in ${la04[0]}, a fall of ${pct(M.laFall)} (the bars).</p>
      <p><b>Jim Crow.</b> The name came from a minstrel act of the 1830s in which the white performer Thomas D. Rice, in blackface, caricatured African Americans. Jim Crow laws, local and state statutes mostly but not only in the South, segregated schools, hospitals, transportation and even cemeteries. In <i>Plessy v. Ferguson</i> (${M.PLESSY.y}) the Supreme Court upheld a Louisiana law requiring separate railroad coaches, the doctrine of “separate but equal” (the coach). In practice the facilities were separate and unequal, and the doctrine stood until <i>Brown v. Board of Education</i> (${M.PLESSY.brown}) began to dismantle it.</p>
      <p><b>Violence.</b> Lynching and mob violence enforced the order. The Tuskegee Institute counted ${n(M.LYNCH.black)} African Americans lynched from ${M.LYNCH.from} to ${M.LYNCH.to}. The journalist <b>Ida B. Wells-Barnett</b>, born enslaved, investigated lynchings and showed that the usual excuse, an accusation of assault on a white woman, was absent in most cases; lynching punished Black economic success and independence. She urged armed self-defense:</p>
      <!-- Ida B. Wells, Southern Horrors: Lynch Law in All Its Phases (1892), "Self-Help": https://www.gutenberg.org/ebooks/14975 -->
      <blockquote>“a Winchester rifle should have a place of honor in every black home, and it should be used for that protection which the law refuses to give.”<br>— Ida B. Wells, <i>Southern Horrors</i>, 1892</blockquote>
      <p>Activists answered with trolley boycotts and with a press that publicized every outrage.</p>
      <p><b>The Red Summer.</b> Between 1917 and 1921 white supremacist violence swelled. In ${M.RED.y}, with the influenza pandemic, competition for jobs and housing, and resentment of Black veterans home from the First World War, more than ${M.RED.riots} cities saw race riots, the summer James Weldon Johnson named the “Red Summer.” In Chicago ${M.RED.chicago.dead} people died (${M.RED.chicago.black} Black, ${M.RED.chicago.white} white). African Americans fought back, in print, in politics and with arms. The Jamaican-born poet Claude McKay wrote that summer:</p>
      <!-- Claude McKay, "If We Must Die," The Liberator, July 1919: https://en.wikisource.org/wiki/If_We_Must_Die -->
      <blockquote>“If we must die, let it not be like hogs<br>Hunted and penned in an inglorious spot, …<br>Like men we’ll face the murderous, cowardly pack,<br>Pressed to the wall, dying, but fighting back!”</blockquote>
      <p>In <b>Tulsa</b>, Oklahoma, in ${M.TULSA.y}, a white mob, joined by city officials, destroyed more than ${n(M.TULSA.homes)} homes and businesses in <b>Greenwood</b>, one of the most affluent Black communities in the country (“Black Wall Street”). Its residents rebuilt; but violence like it kept many Black families from passing down wealth and property, and pushed many to leave the South.</p>`,
    cam: { target: [ST.nadir + 0.6, 1.3, 0.2], az: 0, el: 22, dist: 38 }, lit: 'louisiana', look: { unia: 0 }, scene: 'nadir',
    fig: "被從名冊上除名的選民",
  },
  {
    kicker: '3.7–3.8', title: "膚色界線與「邊爬邊提升」", sub: "雙重意識與提升的辯論",
    body: `
      <p class="lede">Two texts at the turn of the century named what Jim Crow did to Black life inside: Paul Laurence Dunbar’s “mask” and W.E.B. Du Bois’s “Veil.”</p>
      <!-- Paul Laurence Dunbar, "We Wear the Mask," Lyrics of Lowly Life (1896; first in Majors and Minors, 1895); The Complete Poems: https://www.gutenberg.org/ebooks/18338 -->
      <blockquote>“We wear the mask that grins and lies,<br>It hides our cheeks and shades our eyes,—”<br>— Paul Laurence Dunbar, ${M.MASK}</blockquote>
      <p>In <i>The Souls of Black Folk</i> (${M.SOULS}) Du Bois wrote that “the problem of the Twentieth Century is the problem of the color-line”: the discrimination and legal segregation that outlived slavery. The <b>Veil</b> stands for the separation of African Americans from full part in American life; <b>double consciousness</b> for the inner conflict it produced:</p>
      <!-- W.E.B. Du Bois, The Souls of Black Folk (1903), "The Forethought" and "Of Our Spiritual Strivings": https://www.gutenberg.org/ebooks/408 -->
      <blockquote>“It is a peculiar sensation, this double-consciousness, this sense of always looking at one’s self through the eyes of others, of measuring one’s soul by the tape of a world that looks on in amused contempt and pity. One ever feels his twoness,—an American, a Negro; two souls, two thoughts, two unreconciled strivings; two warring ideals in one dark body, whose dogged strength alone keeps it from being torn asunder.”</blockquote>
      <p>Born of alienation, double consciousness also gave African Americans a vantage point on the unequal realities of American life, and fostered agency, adaptation and resistance. Each chapter of the book opens with bars of a spiritual, which Du Bois called the “Sorrow Songs.”</p>
      <p><b>Strategies of uplift.</b> How should a people advance under Jim Crow? <b>Booker T. Washington</b>, head of Tuskegee Institute, told a white audience at Atlanta’s Cotton States Exposition in ${M.ATLANTA} that African Americans should stay in the South and build economic strength through industrial education and work before pressing for political rights:</p>
      <!-- Booker T. Washington, Atlanta Exposition Address (1895), in Up from Slavery (1901), ch. 14: https://www.gutenberg.org/ebooks/2376 -->
      <blockquote>“In all things that are purely social we can be as separate as the fingers, yet one as the hand in all things essential to mutual progress.”</blockquote>
      <p><b>W.E.B. Du Bois</b> answered in <i>Souls</i> that Washington asked Black people to give up, for the time being, political power, insistence on civil rights, and the higher education of Black youth. He argued for a liberal arts education for the “Talented Tenth” and for rights now, and in ${M.NIAGARA} helped found the Niagara Movement, a forerunner of the NAACP. Each had a case: Washington built institutions and won patrons in a South where open protest was dangerous; Du Bois held that economic progress without the vote and civil rights could not be defended.</p>
      <p><b>Black women’s leadership.</b> <b>Anna Julia Cooper</b>, the daughter of an enslaved woman and her enslaver, argued in <i>A Voice from the South</i> (${M.COOPER}) that the race could rise only with its women:</p>
      <!-- Anna Julia Cooper, A Voice from the South (1892), "Womanhood: A Vital Element in the Regeneration and Progress of a Race": https://docsouth.unc.edu/church/cooper/cooper.html -->
      <blockquote>“Only the BLACK WOMAN can say ‘when and where I enter, in the quiet, undisputed dignity of my womanhood, without violence and without suing or special patronage, then and there the whole Negro race enters with me.’”</blockquote>
      <p>Club women organized the <b>National Association of Colored Women</b> in ${M.NACW}, Mary Church Terrell its first president, under the motto “Lifting as We Climb” (the stair). <b>Nannie Helen Burroughs</b>, an educator, suffragist and church leader, helped build it and in ${M.BURROUGHS} founded a school for women and girls in Washington, D.C. Black women worked for wages to support their families, organized unions, demanded the vote in the suffrage movement, and through clubs and churches countered stereotypes with the dignity and strength of Black womanhood. James Weldon and J. Rosamond Johnson’s “Lift Every Voice and Sing” (${M.LIFT}) became known as the Black National Anthem.</p>`,
    cam: { target: [ST.color + 0.2, 0.9, -0.8], az: 0, el: 36, dist: 32 }, lit: 'veil', look: { unia: 0 }, scene: 'color',
    fig: "面紗，與向上的兩條路",
  },
  {
    kicker: '3.9–3.10', title: "黑人機構", sub: "教會、報刊、企業、HBCU、希臘字母組織",
    body: `
      <p class="lede">被排除在美國生活的大部分之外，非裔美國人建立了自己的機構，這些機構服務社群、培養領袖，並成為後來各運動的基礎。</p>
      <p><b>教會。</b>${M.INST[0].y} 年成立的非洲衛理聖公會，是美國第一個黑人基督教教派；重建之後黑人教會的數量急遽成長。教會是禮拜、組織與文化表達的安全空間，也是行動者、音樂家與政治領袖的學校。</p>
      <p><b>報刊。</b>從《<i>Freedom’s Journal</i>》（1827）到《<i>Chicago Defender</i>》（1905）與《<i>Pittsburgh Courier</i>》（1907），黑人報紙報導地方與全國新聞，記錄社群生活，並抗議歧視。</p>
      <p><b>企業。</b>黑人經營的銀行、保險公司與商店，服務了別人拒絕的顧客。納許維爾的一分錢儲蓄銀行（${M.INST[9].y}），後來的公民儲蓄信託銀行，是美國持續營運最久的黑人銀行。<b>C.J. 沃克夫人</b>生於前被奴役的父母，為黑人女性建立了一門美髮與美容產品的事業，由數千名受過訓練的代理商銷售；她成為美國第一位白手起家的女百萬富翁，並捐助黑人學校與公益事業。</p>
      <p><b>HBCU。</b>被白人大學拒於門外，非裔美國人與其盟友創辦了自己的大學，大多在南北戰爭後。第一所有色人種青年學院（今日的切尼大學）於 1837 年開辦；由 AME 領袖創辦的<b>威爾伯福斯</b>（俄亥俄州，1856）是第一所由非裔美國人擁有並經營的學校。許多早期的 HBCU 由白人慈善家與傳教團體創辦。<b>第二莫里爾法</b>（${M.MORRILL.y}）要求各州證明贈地學院的入學不以種族為條件，或另設黑人學生專用的學院，結果成立了 ${M.MORRILL.hbcus} 所。HBCU 遵循兩種模式：博雅教育，如<b>費斯克</b>；以及職業與工業訓練，如<b>塔斯基吉</b>。直到 1960 年代，它們教育了大多數黑人大學生；它們至今仍約占美國大學的 ${pct(M.HBCU_SHARE.colleges)}，但畢業生中包括約 ${pct(M.HBCU_SHARE.congress)} 的黑人國會議員與 ${pct(M.HBCU_SHARE.judges)} 的黑人法官。</p>
      <p>費斯克的學生合唱團<b>費斯克禧年歌手</b>（Fisk Jubilee Singers）自 1871 年起在美國與歐洲巡迴演出，為學校募款，並把靈歌帶給世界。在塔斯基吉，植物學家<b>喬治·華盛頓·卡弗</b>教農民輪作，以及花生與甘薯的新用途。</p>
      <p><b>黑人希臘字母組織</b>始於 1906 年康乃爾大學的阿爾法·菲·阿爾法（Alpha Phi Alpha），以及 1908 年霍華德大學的第一個姊妹會阿爾法·卡帕·阿爾法（Alpha Kappa Alpha）；它們在 HBCU 與白人大學中同樣成長，致力於學術、領導與終身的社區服務。</p>
      <p>圖是 ${M.IN.from} 年到 ${M.IN.to} 年的時間軸：每個機構隨它的年份到來而升起，有教會、學校、報社、銀行與俱樂部。</p>`,
    cam: { target: [ST.inst - 0.4, 0.4, -2.4], az: 0, el: 58, dist: 54 }, lit: 'schools', look: { unia: 0 }, scene: 'inst',
    fig: "建立機構",
  },
  {
    kicker: '3.11–3.14', title: "新黑人與哈林文藝復興", sub: "以文字、圖像、音樂與舞台自我定義",
    body: `
      <p class="lede">The “New Negro” was an idea before it was a movement: a Black American who defined himself or herself, took pride in race and heritage, and advocated for themselves amid the nadir’s atrocities.</p>
      <p>The phrase took many forms, from Booker T. Washington’s to Marcus Garvey’s; in <i>The New Negro: An Interpretation</i> (${M.HARLEM.locke}) the philosopher <b>Alain Locke</b>, the first African American Rhodes Scholar, made it an aesthetic movement, urging artists toward a Black aesthetic and a new self-respect rather than the burden of speaking for the whole race. Its center was <b>Harlem</b>, filled by migrants from the South and the Caribbean; the <b>Harlem Renaissance</b> was a flowering of Black literature, art and thought in the 1920s and 1930s, and its music, art and writing were counternarratives to the stereotypes of minstrelsy.</p>
      <!-- Langston Hughes, "The Negro Artist and the Racial Mountain," The Nation, 23 June 1926 (public domain since 2022): https://www.poetryfoundation.org/articles/69395/the-negro-artist-and-the-racial-mountain -->
      <blockquote>“We younger Negro artists who create now intend to express our individual dark-skinned selves without fear or shame.”<br>— Langston Hughes, ${M.HARLEM.racial}</blockquote>
      <p><b>Photography.</b> African Americans turned the camera against the racist images used to justify Jim Crow. At the Paris Exposition of 1900, Du Bois’s Exhibit of American Negroes showed hundreds of photographs and hand-drawn charts of Black progress. In Harlem <b>James Van Der Zee</b> photographed its people, the middle class, Garveyites, swimmers and couples, with props and poses that showed their dignity, style and liberated spirit (his “Garveyite Family, Harlem,” 1924).</p>
      <p><b>Africa in poetry.</b> Poets explored their connection to, and distance from, an Africa they knew mostly through the legacies of slavery and colonialism. Some countered stereotypes of the continent with images of its beauty; some reflected on what it meant to them. Gwendolyn Bennett’s “Heritage” (1922) longs to see Africa’s palms and hear its songs; Countee Cullen’s “Heritage” (${M.HARLEM.cullen}) asks the question directly:</p>
      <!-- Countee Cullen, "Heritage," Color (1925): https://en.wikisource.org/wiki/Color_(Cullen)/Heritage -->
      <blockquote>“What is Africa to me:<br>Copper sun or scarlet sea,<br>Jungle star or jungle track, …”</blockquote>
      <!-- Langston Hughes, "The Negro Speaks of Rivers," The Crisis, June 1921: https://www.poetryfoundation.org/poems/44428/the-negro-speaks-of-rivers -->
      <p>Langston Hughes’s “The Negro Speaks of Rivers” (${M.HARLEM.rivers}) traces a Black self across the Euphrates, the Congo, the Nile and the Mississippi: “My soul has grown deep like the rivers.”</p>
      <p><b>Music, theater and film.</b> <b>Blues</b>, rooted in slavery and the rural South, uses repetition, call and response and vernacular speech to voice despair and hope, love and loss; Mamie Smith’s “Crazy Blues” (${M.HARLEM.crazy}) was the first blues record by a Black singer, and it sold hugely. The blues went electric in the cities of the Great Migration. <b>Jazz</b>, born in New Orleans, moved north and west with the migrants; Duke Ellington led his orchestra at Harlem’s Cotton Club from ${M.HARLEM.ellington}, and his short film <i>Symphony in Black</i>, produced in 1934, set scenes of Black work, love and worship to music. Radio carried blues, gospel and jazz nationwide. Black performers filled cabarets and Broadway; <b>Katherine Dunham</b> danced in <i>Cabin in the Sky</i> (${M.HARLEM.cabin}), and <b>Ethel Waters</b>, the first African American to star in her own television show (${M.HARLEM.waters}), starred in its all-Black film (${M.HARLEM.cabinFilm}).</p>`,
    cam: { target: [ST.harlem, 1.0, 0], az: 0, el: 20, dist: 30 }, lit: 'music', look: { unia: 0 }, scene: 'harlem',
    fig: "哈林區的四門藝術",
  },
  {
    kicker: '3.15', title: "黑人歷史教育與非裔美國人研究", sub: "拒絕被告知自己沒有過去的人民",
    body: `
      <p class="lede">American schools taught, by what they left out, that Black people had made no meaningful contribution to civilization. New Negro writers, artists and teachers set out to prove otherwise, and to teach Black students their own history.</p>
      <p>The Black intellectual tradition is two centuries older than African American Studies as a college field (the late 1960s). It grew from activists, teachers, writers and archivists who documented Black life: the <b>African Free School</b> of New York (${M.SHELF[0].y}), which educated the children of enslaved and free Black New Yorkers and trained early abolitionists; <b>W.E.B. Du Bois</b>, whose <i>The Philadelphia Negro</i> (${M.SHELF[1].y}) was among the first sociological studies of African Americans; the anthropologist <b>Zora Neale Hurston</b>, who recorded Black folklore and speech in <i>Mules and Men</i> (1935).</p>
      <p><b>Carter G. Woodson</b>, the son of formerly enslaved parents and a Harvard Ph.D., founded the Association for the Study of Negro Life and History in ${M.SHELF[2].y} (today the Association for the Study of African American Life and History) and the <i>Journal of Negro History</i> in ${M.SHELF[3].y}, and launched <b>Negro History Week</b> in February 1926, the week of Lincoln’s and Douglass’s birthdays. It grew into <b>Black History Month</b>, recognized nationally in ${M.SHELF[8].y}. In <i>The Mis-Education of the Negro</i> (1933) he argued that schooling that taught Black students to despise their own past served their oppression; one line is often quoted: “When you control a man’s thinking you do not have to worry about his actions.”</p>
      <p><b>Arturo Schomburg</b>, a Black Puerto Rican bibliophile, collected books, manuscripts and art of the African diaspora, among them letters of Toussaint Louverture, poems by Phillis Wheatley and newspapers published by Frederick Douglass. The New York Public Library acquired the collection in 1926; it became the Schomburg Center for Research in Black Culture. His essay in Locke’s <i>The New Negro</i> begins:</p>
      <!-- Arturo A. Schomburg, "The Negro Digs Up His Past," in Alain Locke, ed., The New Negro (1925): https://archive.org/details/the-new-negro -->
      <blockquote>“The American Negro must remake his past in order to make his future.”<br>— Arturo A. Schomburg, 1925</blockquote>
      <p>The figure is a shelf filling from ${M.SH.from} to ${M.SH.to}: the <span style="color:var(--red)">red</span> volumes are the landmarks on the strip below, the rest the many works of lesser-known teachers and scholars.</p>`,
    cam: { target: [ST.school, 0.6, 0.6], az: 0, el: 44, dist: 34 }, lit: 'shelf', look: { unia: 0 }, scene: 'school',
    fig: "被寫回去的歷史",
  },
  {
    kicker: '3.16–3.17', title: "大遷徙與非洲加勒比移民", sub: "從南方鄉間到城市；從島嶼到紐約",
    body: `
      <p class="lede">從 1910 年代到 1970 年代，約有 ${M.MIG.total / 1e6} 百萬非裔美國人離開南方，前往北方、中西部與西部的城市，這是美國史上規模最大的國內遷徙之一。</p>
      <p><b>他們為何離開。</b><i>推力</i>：吉姆·克勞法、剝奪投票權與私刑；分成佃農制下的貧困，因洪水、歉收，以及吃遍棉田的棉鈴象鼻蟲而更加惡化。<i>拉力</i>：兩次世界大戰期間，因勞力短缺、歐洲移民中斷與戰爭訂單增加而開出的工廠工作；家人的安全。鐵路使旅程成為可能，黑人報刊，尤其是《<i>Chicago Defender</i>》，鼓勵遷徙、刊登火車時刻表與工作啟事，並報導北方的生活。南方雇主抗拒失去低薪勞力，有時在車站逮捕移民。</p>
      <table class="data">
        <tr><th>城市</th><th>黑人人口，1910</th><th>1930</th><th>成長</th></tr>
        ${M.CITIES.map(c => `<tr><td>${c.name}</td><td>${n(c.p1910)}</td><td>${n(c.p1930)}</td><td>×${grow(c)}</td></tr>`).join('')}
      </table>
      <p>（美國人口普查。）住在南方的黑人美國人比例，從 ${M.SOUTH_SHARE[0][0]} 年的 ${M.SOUTH_SHARE[0][1]}% 降到 ${M.SOUTH_SHARE[4][0]} 年的 ${M.SOUTH_SHARE[4][1]}%，再降到 ${M.SOUTH_SHARE[7][0]} 年的 ${M.SOUTH_SHARE[7][1]}%（圖表）。一個鄉村的民族成了都市的民族。</p>
      <p><b>它改變了什麼。</b>移民把南方的食物、音樂、禮拜與語言帶到紐約、芝加哥、匹茲堡、底特律與洛杉磯，創造了遍及全國的共同黑人文化；藍調走向電氣化，爵士樂也傳播開來。他們在工作與住房上遭遇歧視，種族緊張也升高。1910 年在紐約成立的跨種族組織<b>全國城市聯盟</b>，協助新來者找到住房與工作；它會支持 A·菲利普·蘭道夫 1941 年計畫的華盛頓大遊行。北方的黑人選民開始選出自己人：${M.CONGRESS.gap[1]} 年的 ${LM('depriest').name}。雅各·勞倫斯 60 幅畫板的《<i>Migration Series</i>》（1940–1941）以顏料訴說了這段故事。</p>
      <p><b>非洲加勒比移民。</b>有超過 ${n(M.CARIB.n)} 名來自加勒比海的黑人移民，在 ${M.CARIB.from} 與 ${M.CARIB.to} 之間抵達，大多前往紐約與佛羅里達，受第一次世界大戰期間加勒比海經濟衰退的推動，也受美國在該地區擴張勢力（巴拿馬運河、占領海地與多明尼加共和國）時的工作、教育與政治所吸引。許多人是天主教徒、聖公會或主教制教徒，有些來自說西班牙語或法語的島嶼，增添了宗教與語言的多樣性。他們的到來帶來與非裔美國人之間的緊張，也帶來黑人文化的新融合。加勒比海的知識分子，包括克勞德·麥凱（牙買加）、阿圖羅·蕭姆伯格（波多黎各）與馬庫斯·加維（牙買加），協助使黑人思想激進化；1924 年的《移民法》削減了人流。在〈Restricted West Indian Immigration and the American Negro〉（《<i>Opportunity</i>》，1924）中，W.A. 多明哥主張，西印度移民強化了美國的黑人社群。</p>`,
    cam: { target: [NE[0] - 1.0, 0.8, NE[2] - 1.6], az: 0, el: 46, dist: 44 }, lit: 'southshare', look: { unia: 0 }, scene: 'migr',
    fig: "搭火車北上",
  },
  {
    kicker: '3.18', title: "世界黑人進步協會", sub: "「非洲屬於非洲人」",
    body: `
      <p class="lede">馬庫斯·加維是牙買加的印刷工與組織者，${M.UNIA.founded} 年在金斯敦創立世界黑人進步協會（UNIA），並於 ${M.UNIA.ny} 年搬到紐約。幾年之內，它就成為非裔美國人歷史上最大的泛非運動。</p>
      <p>UNIA 的目標是團結所有非洲裔人民。它在美國、加勒比海、中南美洲與非洲各地都有分部（圖釘），它的報紙《<i>Negro World</i>》創辦於 ${M.UNIA.negroWorld} 年，由加維的妻子艾美·阿什伍德·加維共同創辦，讀者遍及超過 ${M.UNIA.countries} 個國家。對面對種族暴力與歧視的人，加維宣揚對共同非洲傳承的自豪，以及透過獨立的黑人機構達成的自決：工廠、商店、一家輪船公司。<b>黑星航運公司</b>（Black Star Line，${M.UNIA.blackStar}）原定載運貿易，並最終把非裔美國人「送回非洲」；它的船隻航行到加勒比海與中美洲，但到賴比瑞亞定居的計畫從未實現（灰色路線）。${M.UNIA.convention} 年在麥迪遜廣場花園的第一屆國際大會上，UNIA 通過了《世界黑人民族權利宣言》與它的紅、黑、綠旗，這面旗至今仍在世界各地為黑人團結而飄揚。它的口號「非洲屬於非洲人」，把黑人解放視為整個離散族群對抗殖民主義的鬥爭，是後來黑人民族主義運動的範本。</p>
      <p><b>加維與他的批評者。</b>加維在非裔美國人領袖中有激烈的反對者。W.E.B. 杜波依斯與 NAACP 主張整合與美國的完整公民權，並質疑他的經營方式；《<i>The Messenger</i>》的 A·菲利普·蘭道夫與錢德勒·歐文發動了「加維必須走」運動；加維則反過來攻擊他們，並拉攏同樣希望黑人美國人離開的種族隔離主義者。黑星航運公司在財務上失敗；加維於 ${M.UNIA.convicted} 年被判郵件詐欺罪，${M.UNIA.prison} 年入獄，${M.UNIA.deported} 年被驅逐到牙買加。歷史學家仍在權衡這項運動在實務上的失敗與它持久的成就：它給了數百萬人尊嚴感與屬於全球非洲民族的歸屬感。</p>`,
    cam: { target: [ATL[0], 0, ATL[2] + 1.0], az: 0, el: 64, dist: 72 }, lit: 'unia', look: { unia: 1 }, scene: 'unia',
    fig: "一場泛非運動",
  },
];

const strip = (y, list) => list.filter(e => e.y <= y);
export const PLATES = {
  strip31: { text: "1863 年到 1930 年，每年一格：修正案在時間軸上方，議員的任期在它前面。", facts: s => [['year', `${yr(M.amYear(s.c))}`]] },
  amendments: { text: "第十三（1865）、第十四（1868）與第十五（1870）修正案：自由（但對犯罪的懲罰例外）、出生公民權與平等保護，以及不分種族的投票權。", facts: () => M.AMEND.map(a => [`${a.n} (${a.y})`, a.short]) },
  lawmakers: { text: `七位黑人國會議員，每根長條是一個任期：CED 版畫肖像中的五位（雷維爾斯、雷尼、拉皮耶、林奇、布魯斯）、直到 1929 年前的最後一位喬治·H·懷特，以及第一位來自北方的奧斯卡·德·普里斯特。1870 年到 1901 年間有 ${M.CONGRESS.n1870_1901} 人任職。`, facts: s => { const y = M.amYear(s.c), on = M.sitting(y); return [['year', `${yr(y)}`], ['sitting', on.length ? on.map(l => l.name).join(', ') : '—']]; } },
  gap: { text: "從 1901 年到 1929 年，沒有非裔美國人進入國會：剝奪投票權使原本選出他們的南方選區空無一人。", facts: () => [['from', `${M.CONGRESS.gap[0]}`], ['to', `${M.CONGRESS.gap[1]}`]] },
  sherman: { text: "第 15 號特別野戰命令（1865 年 1 月）劃出從南卡羅來納州到佛羅里達州沿海的土地，以 40 英畝的小塊分給獲釋的家庭。強森總統撤銷了它；土地回到原來的主人手中。", facts: () => [['acres', n(M.SHERMAN.acres)], ['plots', `${M.SHERMAN.plot} acres`], ['settled', `約 ${n(M.SHERMAN.settled)} 人`]] },
  cycle: { text: "附帶作物留置權的分成佃農制，一個假設的家庭：地主提供土地與小屋，商人賒帳供應用品，結算日時一半收成歸地主，其餘抵帳單。沒還清的部分延續到下一年。", facts: s => [['crop', `$${M.cropValue}`], ["家庭的一半", `$${M.cropperGets}`], ['bill', `$${M.CROP.bill}`], ["目前欠款", `$${M.debtNow(s.c)}`]] },
  bureau: { text: "解放黑奴事務局（1865–1872）：食物與衣物、合法婚姻、協助尋找親人、勞動契約與學校。家庭靠步行與黑人報刊上的啟事互相尋找。", facts: () => [['created', `${M.BUREAU.act}`], ['closed', `${M.BUREAU.closed}`]] },
  louisiana: { text: `路易斯安那州登記的黑人選民，在 ${M.LA_CONST} 年憲法與它的識字與財產測驗、人頭稅與祖父條款前後（伍德沃德，取自該州的報告）。`, facts: s => [...M.shown(s.c).map(([y, v]) => [`${y}`, n(v)]), ["下降，1896–1904", pct(M.laFall)]] },
  coach: { text: "被法律分隔的火車車廂。路易斯安那州的《隔離車廂法》（1890）在 Plessy v. Ferguson（1896）中被維持：「隔離但平等」，實際上是隔離而不平等。", facts: () => [['decided', `${M.PLESSY.y}`], ["開始被推翻", `${M.PLESSY.brown}，Brown v. Board`]] },
  greenwood: { text: "格林伍德，圖爾薩繁榮的黑人區，於 1921 年 5 月 31 日至 6 月 1 日被白人暴民燒毀，並由居民重建。這裡每棟建築代表 50 棟。", facts: () => [['destroyed', `超過 ${n(M.TULSA.homes)} 間住家與商店`]] },
  veil: { text: "面紗：杜波依斯對膚色界線的意象，它把非裔美國人與美國生活的完整參與隔開，也指雙重意識，即「透過他人的眼睛」看自己。", facts: () => [["《The Souls of Black Folk》", `${M.SOULS}`], ["〈We Wear the Mask〉", `${M.MASK}`]] },
  washington: { text: "布克·T·華盛頓：先有工業教育、工作與財產；政治與社會平等隨後而來。亞特蘭大博覽會演說，1895。", facts: () => [['base', "塔斯基吉學院"], ['strategy', M.UPLIFT[0].how]] },
  dubois: { text: "W.E.B. 杜波依斯：博雅教育與「天才十分之一」，現在就要投票權與民權。《The Souls of Black Folk》，1903；尼加拉運動，1905。", facts: () => [['strategy', M.UPLIFT[1].how], ["尼加拉運動", `${M.NIAGARA}`]] },
  clubs: { text: "全國有色人種婦女協會（1896），「邊爬邊提升」：創辦學校、幼兒園與家園並要求投票權的俱樂部女性。", facts: () => [['founded', `${M.NACW}`], ["第一任會長", "瑪麗·丘奇·特雷爾"]] },
  strip39: { text: "1810 年到 1915 年：每個機構在創立的那一年升起。", facts: s => { const y = M.inYear(s.c), e = M.instNow(y); return [['year', `${yr(y)}`], ['latest', e ? `${e.short}, ${e.y}` : '—']]; } },
  churches: { text: "AME 教會（1816），第一個黑人教派，以及重建後大量成立的教會：禮拜、組織與領導之處。", facts: () => [['founded', "1816，費城"]] },
  schools: { text: "HBCU，從有色人種青年學院（1837）與威爾伯福斯（1856），到費斯克、霍華德、塔斯基吉，以及第二莫里爾法（1890）的贈地學院。", facts: s => strip(M.inYear(s.c), M.INST.filter(e => e.kind === 'school')).map(e => [e.short, `${e.y}`]) },
  press: { text: "黑人報刊：《Freedom’s Journal》（1827）、《Chicago Defender》（1905）與許多其他報刊，為黑人讀者提供新聞與抗議。", facts: () => M.INST.filter(e => e.kind === 'press').map(e => [e.short, `${e.y}`]) },
  business: { text: "黑人企業：一分錢儲蓄銀行（1904），今日的公民儲蓄信託銀行，是持續營運最久的黑人銀行；C.J. 沃克夫人的美容產品。", facts: () => [['bank', "1904，納許維爾"], ["行人", "自 1906"]] },
  orgs: { text: "俱樂部與組織：全國有色人種婦女協會、第一批黑人希臘字母組織、NAACP 與全國城市聯盟。", facts: () => M.INST.filter(e => e.kind === 'club').map(e => [e.short, `${e.y}`]) },
  harlem: { text: "1920 年代的哈林區：擠滿來自南方與加勒比海的移民，新黑人運動的首都。", facts: () => [["新黑人", `${M.HARLEM.locke}`]] },
  words: { text: "文學：阿蘭·洛克的《The New Negro》（1925）；蘭斯頓·休斯、康蒂·卡倫、關朵琳·班奈特與克勞德·麥凱的詩；柔拉·尼爾·賀絲頓的小說與民間故事。", facts: () => [["新黑人", `${M.HARLEM.locke}`], ["〈The Negro Speaks of Rivers〉", `${M.HARLEM.rivers}`]] },
  photo: { text: "攝影：詹姆斯·范德齊的哈林區肖像，日常黑人生活的尊嚴與風格，回應用來為吉姆·克勞法辯護的諷刺漫畫。", facts: () => [["〈Garveyite Family, Harlem〉", '1924']] },
  music: { text: "音樂：藍調，源自奴隸制與南方鄉間；爵士樂，源自紐奧良；兩者都由大遷徙帶到北方，並藉由唱片與廣播傳遍全國。", facts: () => [["〈Crazy Blues〉", `${M.HARLEM.crazy}`], ["艾靈頓在棉花俱樂部", `from ${M.HARLEM.ellington}`]] },
  stage: { text: "舞台與電影：夜總會、百老匯與好萊塢的全黑人音樂劇、凱薩琳·鄧漢的舞者、艾瑟爾·華特斯。", facts: () => [["《Cabin in the Sky》", `${M.HARLEM.cabin}（舞台）、${M.HARLEM.cabinFilm}（電影）`]] },
  strip315: { text: "1780 年到 1980 年：黑人歷史教育的里程碑。", facts: s => { const y = M.shYear(s.c), e = M.shelfNow(y); return [['year', `${yr(y)}`], ['latest', e ? `${e.short}, ${e.y}` : '—']]; } },
  shelf: { text: "一座黑人歷史與學術的書架，在兩個多世紀裡逐漸填滿：紅色的書卷是里程碑，其餘是許多較不知名的教師與學者的作品。", facts: () => [["黑人歷史週", '1926'], ["黑人歷史月", `${M.SHELF[8].y}`]] },
  migrants: { text: `大遷徙：約有 ${M.MIG.total / 1e6} 百萬非裔美國人離開南方前往北方、中西部與西部的城市，1910 年代–1970 年代，大多搭火車。每座城市的黑人社區隨人口增加而升起（美國人口普查，1910–1930）。`, facts: s => M.CITIES.map(c => [c.name, `${n(c.p1910)} → ${n(c.p1930)}`]) },
  south: { text: "前南方邦聯：吉姆·克勞法、剝奪投票權、分成佃農制、棉鈴象鼻蟲、暴民。這是推力。", facts: () => [["在南方，1910", `${M.SOUTH_SHARE[1][1]}%`], ['1970', `${M.SOUTH_SHARE[7][1]}%`]] },
  caribbean: { text: `來自加勒比海的黑人移民：超過 ${n(M.CARIB.n)} 人抵達，${M.CARIB.from}–${M.CARIB.to}，大多前往紐約與佛羅里達。`, facts: () => [['from', "牙買加、巴貝多、特立尼達、古巴、波多黎各等"], ['to', "紐約、佛羅里達"]] },
  southshare: { text: "住在南方的黑人美國人占全體黑人美國人的比例，歷次人口普查（人口普查局）。1910 年前下降緩慢，第一次世界大戰與 1920 年代加快，1940 年後最快。", facts: s => { const y = M.mgYear(s.c); return [['year', `${yr(y)}`], ["在南方", `${M.southShare(y).toFixed(1)}%`]]; } },
  unia: { text: "UNIA 在大西洋世界的分部：美國、加勒比海、中美洲、加拿大、英國、西非與南非。", facts: () => [['founded', `Kingston, ${M.UNIA.founded}`], ["Negro World", `超過 ${M.UNIA.countries} 個國家`]] },
  blackstar: { text: "黑星航運公司（1919）：它的船隻往返於紐約、加勒比海與中美洲之間；把非裔美國人安置到賴比瑞亞的計畫從未實現，公司在 1922 年前失敗。", facts: () => [['founded', `${M.UNIA.blackStar}`], ["加維被驅逐", `${M.UNIA.deported}`]] },
};
