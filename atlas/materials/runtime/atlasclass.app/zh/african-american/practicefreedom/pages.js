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
    kicker: "第3单元", title: "自由的实践", sub: `${M.UNIT.from}–1940 年代`,
    body: `
      <p class="lede">1865 年带来了自由。自由意味着什么,在此后的八十年里一直被争夺:在国会和法院,在农场和课堂,在报纸、教会和俱乐部,在诗歌里和舞台上,也在数以百万计用脚投票、离开南方的人身上。</p>
      <p>这一单元从<b>重建修正案</b>开始,它们使非裔美国人成为公民,使黑人男性有了选举权;经过它们在<b>低谷期</b>(nadir)被推翻,即《吉姆·克罗法》、剥夺选举权和私刑的年代;一直讲到非裔美国人如何在这种境况下依然建立生活和机构:家庭团聚、学校和大学、银行和企业、黑人报刊、女性俱乐部,以及<b>新黑人运动</b>和<b>哈莱姆文艺复兴</b>的文化繁荣。最后讲到离开南方的<b>大迁徙</b>、来自加勒比的移民,以及马库斯·加维的<b>世界黑人进步协会</b>,它是非裔美国人历史上规模最大的泛非运动。</p>
      <p>一条线索贯穿其中:非裔美国人内部在争论如何前进。是工业教育还是文科教育;是经济上自助还是现在就争取政治权利;是留在南方还是离开;是在美国安家还是眼望非洲。</p>
      <p>图中是这场运动的地图:前邦联各州(灰色),黑人南方人(<span style="color:var(--red)">红色</span>)北上前往芝加哥、底特律、纽约和费城,这些城市的黑人社区随之壮大;来自加勒比的移民(<span style="color:var(--blue)">蓝色</span>)抵达纽约和佛罗里达。</p>
      <table class="data">
        <tr><th>主题</th><th></th></tr>
        <tr><td>3.1</td><td>重建修正案</td></tr>
        <tr><td>3.2–3.3</td><td>黑人家庭团聚与自由民局;《黑人法典》、土地与劳动</td></tr>
        <tr><td>3.4–3.6</td><td>重建的失败;剥夺选举权与《吉姆·克罗法》;白人至上主义暴力与红色夏天</td></tr>
        <tr><td>3.7–3.8</td><td>种族界线与双重意识;提升思想与黑人女性的领导</td></tr>
        <tr><td>3.9–3.10</td><td>黑人组织与机构;历史上的黑人院校与黑人希腊字母组织</td></tr>
        <tr><td>3.11–3.14</td><td>新黑人运动与哈莱姆文艺复兴;摄影;诗歌中的非洲;音乐、戏剧与电影</td></tr>
        <tr><td>3.15</td><td>黑人历史教育与非裔美国人研究</td></tr>
        <tr><td>3.16–3.17</td><td>大迁徙;非裔加勒比移民</td></tr>
        <tr><td>3.18</td><td>世界黑人进步协会</td></tr>
      </table>
      <p>第 3 单元占 AP 考试的 ${M.UNIT.weight}。</p>`,
    cam: { target: [US[0] + 1.2, 0, US[2] + 0.6], az: 0, el: 62, dist: 30 }, lit: 'migrants', look: { unia: 0 }, scene: 'migr',
    fig: "大迁徙",
  },
  {
    kicker: '3.1', title: "重建修正案", sub: "公民身份、平等保护与选举权",
    body: `
      <p class="lede">重建时期(1865–1877),联邦政府着手让邦联各州重回联邦,并确立和保护自由人及前被奴役的非裔美国人的权利。宪法的三条修正案对界定自由和公民身份意味着什么,作用最大。</p>
      <table class="data">
        <tr><th>修正案</th><th>作用</th></tr>
        <tr><td>${A('xiii').n}(${A('xiii').y})</td><td>废除奴隶制和强制劳役,<i>作为对犯罪的惩罚除外</i></td></tr>
        <tr><td>${A('xiv').n}(${A('xiv').y})</td><td>出生公民权和法律的平等保护;推翻了 <i>Dred Scott v. Sandford</i>(1857)</td></tr>
        <tr><td>${A('xv').n}(${A('xv').y})</td><td>不得“on account of race, color, or previous condition of servitude”而剥夺选举权:黑人男性有了选举权</td></tr>
      </table>
      <blockquote>“${A('xiv').text}”<br>— 第十四修正案,第 1 款</blockquote>
      <p>第十三修正案的例外立刻就起了作用:南方各州用流浪罪和轻微犯罪的逮捕,迫使黑人男性重新从事无偿劳动(3.3)。第十五修正案没有提到性别,所以只给了黑人男性选举权;一些女性选举权倡导者,无论白人还是黑人,曾主张把女性也包括进去。</p>
      <p><b>政坛上的黑人男性。</b>有了选举权,成千上万非裔美国人(许多是前被奴役者)参与南方政治,这是那个时代最重要的特点之一:近 ${n(M.CONGRESS.officeholders)} 人担任公职,从地方职位到美国参议院。密西西比州的<b>${LM('revels').name}</b>有非洲和原住民血统,${yr(LM('revels').a)} 年成为国会中的第一位非裔美国人;南卡罗来纳州的<b>${LM('rainey').name}</b>出生时是奴隶,是众议院的第一位。<b>${LM('bruce').name}</b>出生时是奴隶,是第一位当选完整参议员任期(${yr(LM('bruce').a)}–${yr(LM('bruce').b)})的人;<b>${LM('lynch').name}</b>曾是密西西比州众议院的第一位黑人议长;<b>${LM('rapier').name}</b>创办了亚拉巴马州第一家黑人经营的报纸。这五人一起出现在 1880 年代初为纪念他们而制作的一幅版画肖像中。</p>
      <p>这些权利没能保住。从 1870 年到 1901 年,有 ${M.CONGRESS.n1870_1901} 名非裔美国人在国会任职;北卡罗来纳州的${LM('white').name}于 ${M.CONGRESS.gap[0]} 年离任后,一直没有黑人议员,直到芝加哥的${LM('depriest').name}于 ${M.CONGRESS.gap[1]} 年就任,他是由被大迁徙填满的一个北方选区选出的。非裔美国人在 1960 年代还要再次争取他们在 1870 年代已经赢得的权利。</p>
      <p>图中是 ${M.AM.from} 到 ${M.AM.to - 1} 年的时间轴:修正案随年份到达而立起,每位议员的任期长成一根<span style="color:var(--red)">红色</span>条;灰色的厚板是漫长的空白。</p>`,
    cam: { target: [ST.amend - 0.9, 0.4, 1.2], az: 0, el: 52, dist: 46 }, lit: 'amendments', look: { unia: 0 }, scene: 'amend',
    fig: "赢得的权利,与漫长的空白",
  },
  {
    kicker: '3.2–3.3', title: "家庭、土地与劳动", sub: "自由民局、《黑人法典》、分成制",
    body: `
      <p class="lede">奴隶制拆散了家庭:亲人被卖走、被转移,名字被奴隶主改换。自由首先意味着找到彼此。</p>
      <p><b>家庭团聚。</b>前被奴役的人步行数百英里,四处口口相传地打听,并在黑人报刊上登启事,如非洲卫理圣公会的 <i>The Christian Recorder</i>,按姓名、奴隶主和被卖的地点描述走失的孩子、父母和配偶。奴隶制下的婚姻没有法律效力,尽管许多夫妇“jumped the broom”(举行了跳扫帚的仪式);如今成千上万的人合法结婚,许多人以自由人的身份取了新名字。家庭聚会这一至今仍在的传统,就起源于那场寻亲。</p>
      <p><b>自由民局</b>(难民、自由民和遗弃土地局)由国会于 ${M.BUREAU.act} 年设立,${M.BUREAU.closed} 年关闭,管理被遗弃和没收的土地,但主要工作是帮助前被奴役的人成为公民:提供食物和衣物、合法婚姻、协助寻亲、劳动合同,最重要的是学校。霍华德大学就是以它的负责人奥利弗·O·霍华德将军命名的。</p>
      <p><b>四十英亩。</b>${M.SHERMAN.y} 年 1 月,威廉·T·谢尔曼将军的<b>第 15 号特别战地命令</b>划出从南卡罗来纳到佛罗里达的约 ${n(M.SHERMAN.acres)} 英亩沿海土地给自由民家庭,每块 ${M.SHERMAN.plot} 英亩;约有 ${n(M.SHERMAN.settled)} 人在那里定居。安德鲁·约翰逊总统在同年撤销了这项命令;土地被归还原主或转给北方投资者,这些家庭被赶走,或被迫签订劳动合同。</p>
      <p><b>《黑人法典》。</b>${M.BLACKCODES[0]} 年和 ${M.BLACKCODES[1]} 年,在总统主导的重建之下,南方各州议会通过《黑人法典》,恢复了奴隶法典中的大部分控制:限制非裔美国人在哪里能拥有或租用财产,要求他们签订低薪的年度劳动合同,对没有合同的人以“流浪”为由罚款或监禁,并允许法院在未经父母同意的情况下,把黑人孩子“学徒”给人无偿劳动。</p>
      <p><b>分成制与作物留置权。</b>没有土地,大多数自由民只能耕种别人的地。地主提供土地、小屋和工具;佃农以很大一部分收成作为报酬,通常是一半。商人以即将到来的收获为抵押,赊账“供应”食物和用品(即<b>作物留置权</b>,crop lien),利息很高。当收成不够还账时,债务就带入下一年。在图中假设的一年里,${M.CROP.bales} 包棉花每包 $${M.CROP.price},共 $${M.cropValue};一半归地主,这家人的 $${M.cropperGets} 比 $${M.CROP.bill} 的账单少了 $${M.carried},于是他们带着债务进入下一年,再下一年。贫穷的白人农民也困在同一个体系里。</p>
      <p><b>囚犯租赁</b>封死了这个陷阱:南方各州把囚犯(大多是因债务、被诬告或轻罪入狱的黑人男性)租给种植园主、矿山和铁路,他们在类似奴隶制的条件下无偿劳动,这正是第十三修正案的例外所允许的用法。</p>`,
    cam: { target: [ST.labor + 0.4, 0.3, 0.2], az: 0, el: 44, dist: 31 }, lit: 'cycle', look: { unia: 0 }, scene: 'labor',
    fig: "四十英亩,与债务之环",
  },
  {
    kicker: '3.4–3.6', title: "低谷期", sub: "重建的失败、《吉姆·克罗法》、暴民",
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
    fig: "被从名册上划掉的选民",
  },
  {
    kicker: '3.7–3.8', title: "种族界线与攀登中提升", sub: "双重意识与关于提升的争论",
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
    fig: "面纱,与向上的两条路",
  },
  {
    kicker: '3.9–3.10', title: "黑人机构", sub: "教会、报刊、企业、历史上的黑人院校、希腊字母组织",
    body: `
      <p class="lede">被排除在美国生活的大部分领域之外,非裔美国人建立了自己的机构,这些机构服务社区,培养领袖,并成为后来各场运动的基础。</p>
      <p><b>教会。</b>非洲卫理圣公会成立于 ${M.INST[0].y} 年,是美国第一个黑人基督教宗派;重建之后,黑人教会数量急剧增长。教会是礼拜、组织和文化表达的安全空间,也是活动家、音乐家和政治领袖的学校。</p>
      <p><b>报刊。</b>从 <i>Freedom’s Journal</i>(1827)到 <i>Chicago Defender</i>(1905)和 <i>Pittsburgh Courier</i>(1907),黑人报纸报道本地和全国新闻,记录社区生活,抗议歧视。</p>
      <p><b>企业。</b>黑人经营的银行、保险公司和商店服务那些别人拒之门外的顾客。纳什维尔的一分钱储蓄银行(${M.INST[9].y} 年),后来的 Citizens Savings Bank and Trust,是美国持续经营时间最长的黑人银行。<b>C.J. 沃克夫人</b>(Madam C.J. Walker)出生于前奴隶家庭,创办了一家面向黑人女性的美发和美容产品企业,由数千名经过培训的代理人销售;她成为美国第一位白手起家的女百万富翁,并向黑人学校和事业捐款。</p>
      <p><b>历史上的黑人院校(HBCU)。</b>被白人大学拒之门外,非裔美国人及其盟友创办了自己的大学,大多在内战之后。第一所是有色人种青年学院(现为切尼大学),1837 年开办;<b>威尔伯福斯</b>(俄亥俄州,1856)由 AME 领袖创办,是第一所由非裔美国人拥有和管理的。许多早期的 HBCU 由白人慈善家和传教团体创办。<b>第二个《莫里尔法案》</b>(${M.MORRILL.y} 年)要求各州证明种族不是赠地学院招生的因素,或为黑人学生另设学院,结果建立了 ${M.MORRILL.hbcus} 所。HBCU 遵循两种模式:文科教育,如<b>费斯克</b>;职业与工业培训,如<b>塔斯基吉</b>。直到 1960 年代,它们培养了大多数黑人大学生;它们现在仍约占美国大学的 ${pct(M.HBCU_SHARE.colleges)},但黑人国会议员中约有 ${pct(M.HBCU_SHARE.congress)}、黑人法官中约有 ${pct(M.HBCU_SHARE.judges)} 是它们的毕业生。</p>
      <p>费斯克的学生合唱团<b>费斯克庆典歌手</b>(Fisk Jubilee Singers)从 1871 年起在美国和欧洲巡演,为学校筹款,并把灵歌带给世界。在塔斯基吉,植物学家<b>乔治·华盛顿·卡弗</b>教农民轮作,以及花生和红薯的新用途。</p>
      <p><b>黑人希腊字母组织</b>始于 1906 年康奈尔大学的 Alpha Phi Alpha,以及 1908 年霍华德大学的第一个女子联谊会 Alpha Kappa Alpha;它们在 HBCU 和白人大学中同样发展,誓言追求学业、领导力和终身的社区服务。</p>
      <p>图中是从 ${M.IN.from} 年到 ${M.IN.to} 年的时间轴:每个机构随它的年份到来而升起,有教会、学校、报刊、银行和俱乐部。</p>`,
    cam: { target: [ST.inst - 0.4, 0.4, -2.4], az: 0, el: 58, dist: 54 }, lit: 'schools', look: { unia: 0 }, scene: 'inst',
    fig: "建立机构",
  },
  {
    kicker: '3.11–3.14', title: "新黑人与哈莱姆文艺复兴", sub: "用文字、图像、音乐和舞台来自我定义",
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
    fig: "哈莱姆的四种艺术",
  },
  {
    kicker: '3.15', title: "黑人历史教育与非裔美国人研究", sub: "一个拒绝被告知自己没有过去的民族",
    body: `
      <p class="lede">American schools taught, by what they left out, that Black people had made no meaningful contribution to civilization. New Negro writers, artists and teachers set out to prove otherwise, and to teach Black students their own history.</p>
      <p>The Black intellectual tradition is two centuries older than African American Studies as a college field (the late 1960s). It grew from activists, teachers, writers and archivists who documented Black life: the <b>African Free School</b> of New York (${M.SHELF[0].y}), which educated the children of enslaved and free Black New Yorkers and trained early abolitionists; <b>W.E.B. Du Bois</b>, whose <i>The Philadelphia Negro</i> (${M.SHELF[1].y}) was among the first sociological studies of African Americans; the anthropologist <b>Zora Neale Hurston</b>, who recorded Black folklore and speech in <i>Mules and Men</i> (1935).</p>
      <p><b>Carter G. Woodson</b>, the son of formerly enslaved parents and a Harvard Ph.D., founded the Association for the Study of Negro Life and History in ${M.SHELF[2].y} (today the Association for the Study of African American Life and History) and the <i>Journal of Negro History</i> in ${M.SHELF[3].y}, and launched <b>Negro History Week</b> in February 1926, the week of Lincoln’s and Douglass’s birthdays. It grew into <b>Black History Month</b>, recognized nationally in ${M.SHELF[8].y}. In <i>The Mis-Education of the Negro</i> (1933) he argued that schooling that taught Black students to despise their own past served their oppression; one line is often quoted: “When you control a man’s thinking you do not have to worry about his actions.”</p>
      <p><b>Arturo Schomburg</b>, a Black Puerto Rican bibliophile, collected books, manuscripts and art of the African diaspora, among them letters of Toussaint Louverture, poems by Phillis Wheatley and newspapers published by Frederick Douglass. The New York Public Library acquired the collection in 1926; it became the Schomburg Center for Research in Black Culture. His essay in Locke’s <i>The New Negro</i> begins:</p>
      <!-- Arturo A. Schomburg, "The Negro Digs Up His Past," in Alain Locke, ed., The New Negro (1925): https://archive.org/details/the-new-negro -->
      <blockquote>“The American Negro must remake his past in order to make his future.”<br>— Arturo A. Schomburg, 1925</blockquote>
      <p>The figure is a shelf filling from ${M.SH.from} to ${M.SH.to}: the <span style="color:var(--red)">red</span> volumes are the landmarks on the strip below, the rest the many works of lesser-known teachers and scholars.</p>`,
    cam: { target: [ST.school, 0.6, 0.6], az: 0, el: 44, dist: 34 }, lit: 'shelf', look: { unia: 0 }, scene: 'school',
    fig: "被写回去的历史",
  },
  {
    kicker: '3.16–3.17', title: "大迁徙与非裔加勒比移民", sub: "从南方农村到城市;从岛屿到纽约",
    body: `
      <p class="lede">从 1910 年代到 1970 年代,约有 ${M.MIG.total / 1e6} 百万非裔美国人离开南方,前往北方、中西部和西部的城市,这是美国历史上最大的国内迁徙之一。</p>
      <p><b>为什么离开。</b><i>推力</i>:《吉姆·克罗法》、剥夺选举权和私刑;分成制下的贫困,又被洪水、歉收和啃食棉田的棉铃象鼻虫加重。<i>拉力</i>:两次世界大战期间劳动力短缺,欧洲移民中断而战争订单增加,打开了工厂工作;家人的安全。铁路使旅行成为可能,黑人报刊,尤其是 <i>Chicago Defender</i>,鼓励人们迁移,刊登列车时刻表和招工启事,报道北方的生活。南方雇主抵制低薪劳动力的流失,有时让人在车站逮捕迁徙者。</p>
      <table class="data">
        <tr><th>城市</th><th>黑人人口,1910 年</th><th>1930 年</th><th>增长</th></tr>
        ${M.CITIES.map(c => `<tr><td>${c.name}</td><td>${n(c.p1910)}</td><td>${n(c.p1930)}</td><td>×${grow(c)}</td></tr>`).join('')}
      </table>
      <p>(美国人口普查。)居住在南方的美国黑人的比例,从 ${M.SOUTH_SHARE[0][0]} 年的 ${M.SOUTH_SHARE[0][1]}% 降到 ${M.SOUTH_SHARE[4][0]} 年的 ${M.SOUTH_SHARE[4][1]}% 和 ${M.SOUTH_SHARE[7][0]} 年的 ${M.SOUTH_SHARE[7][1]}%(图表)。一个乡村民族变成了城市民族。</p>
      <p><b>它改变了什么。</b>迁徙者把南方的食物、音乐、礼拜和语言带到纽约、芝加哥、匹兹堡、底特律和洛杉矶,在全国创造了共同的黑人文化;布鲁斯电气化,爵士乐扩散。他们在就业和住房上遇到歧视,种族紧张加剧。1910 年在纽约成立的<b>全国城市联盟</b>是一个跨种族组织,帮助新来者找房子和工作;它支持 A. 菲利普·伦道夫 1941 年计划的华盛顿游行。北方的黑人选民开始选出自己的代表:${M.CONGRESS.gap[1]} 年的${LM('depriest').name}。雅各布·劳伦斯由 60 幅画组成的 <i>Migration Series</i>(1940–1941)用颜料讲述了这个故事。</p>
      <p><b>非裔加勒比移民。</b>${M.CARIB.from} 年到 ${M.CARIB.to} 年之间,有 ${n(M.CARIB.n)} 多名来自加勒比地区的黑人移民抵达,大多去了纽约和佛罗里达,他们被第一次世界大战期间加勒比经济的衰退所推动,又被美国在该地区扩张势力(巴拿马运河、占领海地和多米尼加共和国)带来的工作、教育和政治所吸引。许多人是天主教徒、英国国教徒或圣公会教徒,有些来自说西班牙语或法语的岛屿,增加了宗教和语言的多样性。他们的到来带来了与非裔美国人的紧张关系,也带来了黑人文化的新融合。加勒比知识分子,包括克劳德·麦凯(牙买加)、阿图罗·朔姆堡(波多黎各)和马库斯·加维(牙买加),帮助使黑人思想激进化;1924 年的《移民法》削减了这一人流。在“Restricted West Indian Immigration and the American Negro”(<i>Opportunity</i>,1924)中,W.A. 多明戈提出,西印度移民增强了美国的黑人社区。</p>`,
    cam: { target: [NE[0] - 1.0, 0.8, NE[2] - 1.6], az: 0, el: 46, dist: 44 }, lit: 'southshare', look: { unia: 0 }, scene: 'migr',
    fig: "乘火车北上",
  },
  {
    kicker: '3.18', title: "世界黑人进步协会", sub: "“Africa for the Africans”",
    body: `
      <p class="lede">马库斯·加维是牙买加的印刷工和组织者,于 ${M.UNIA.founded} 年在金斯敦创立世界黑人进步协会(UNIA),${M.UNIA.ny} 年迁往纽约。几年之内,它就成为非裔美国人历史上规模最大的泛非运动。</p>
      <p>UNIA 的目标是团结所有非洲裔人民。它在美国、加勒比、中美洲和南美洲以及非洲各地都有分部(图钉),它的报纸 <i>Negro World</i> 于 ${M.UNIA.negroWorld} 年创办,由加维的妻子艾米·阿什伍德·加维共同创办,读者遍及 ${M.UNIA.countries} 多个国家。对面对种族暴力和歧视的人们,加维宣扬对共同非洲传统的自豪,以及通过独立的黑人机构(工厂、商店、轮船公司)实现自决。<b>黑星航运公司</b>(Black Star Line,${M.UNIA.blackStar} 年)原本要运送贸易,并最终把非裔美国人“送回非洲”;它的船驶向加勒比和中美洲,但移居利比里亚的计划始终没有实现(灰色路线)。${M.UNIA.convention} 年,在麦迪逊广场花园举行的第一次国际大会上,UNIA 通过了《世界黑人权利宣言》以及它的红黑绿旗,这面旗至今仍在世界各地为黑人团结而升起。它的口号“Africa for the Africans”把黑人解放框定为整个侨民群体反对殖民主义的斗争,成为后来黑人民族主义运动的榜样。</p>
      <p><b>加维与他的批评者。</b>加维在非裔美国人领袖中有强烈的反对者。W.E.B. 杜波依斯和 NAACP 力主在美国实现融合和完全的公民权,并怀疑他的商业手段;<i>The Messenger</i> 的 A. 菲利普·伦道夫和钱德勒·欧文发起了“Garvey Must Go”运动;加维则攻击他们,还拉拢同样希望黑人离开美国的种族隔离主义者。黑星航运公司在财务上失败了;加维于 ${M.UNIA.convicted} 年被判邮件欺诈罪,${M.UNIA.prison} 年入狱,${M.UNIA.deported} 年被驱逐到牙买加。历史学家仍在权衡这场运动在实际上的失败与它持久的成就:它让数百万人有了尊严感,以及属于一个全球非洲人民的归属感。</p>`,
    cam: { target: [ATL[0], 0, ATL[2] + 1.0], az: 0, el: 64, dist: 72 }, lit: 'unia', look: { unia: 1 }, scene: 'unia',
    fig: "一场泛非运动",
  },
];

const strip = (y, list) => list.filter(e => e.y <= y);
export const PLATES = {
  strip31: { text: "1863 年到 1930 年,每年一个刻度:修正案在时间轴之上,议员的任期在它前面。", facts: s => [['year', `${yr(M.amYear(s.c))}`]] },
  amendments: { text: "第十三(1865)、第十四(1868)和第十五(1870)修正案:自由(对犯罪的惩罚除外)、出生公民权与平等保护,以及不分种族的选举权。", facts: () => M.AMEND.map(a => [`${a.n} (${a.y})`, a.short]) },
  lawmakers: { text: `七位黑人国会议员,每根条形是一个任期:CED 版画肖像中的五人(雷维尔斯、雷尼、拉皮尔、林奇、布鲁斯)、直到 1929 年之前的最后一位乔治·H·怀特,以及第一位来自北方的奥斯卡·德普里斯特。${M.CONGRESS.n1870_1901} 人在 1870 年到 1901 年任职。`, facts: s => { const y = M.amYear(s.c), on = M.sitting(y); return [['year', `${yr(y)}`], ['sitting', on.length ? on.map(l => l.name).join(', ') : '—']]; } },
  gap: { text: "从 1901 年到 1929 年,国会中没有一位非裔美国人:剥夺选举权使选出他们的南方选区空了。", facts: () => [['from', `${M.CONGRESS.gap[0]}`], ['to', `${M.CONGRESS.gap[1]}`]] },
  sherman: { text: "第 15 号特别战地命令(1865 年 1 月)划出从南卡罗来纳到佛罗里达的沿海土地,以每块 40 英亩分给自由民家庭。约翰逊总统撤销了它;土地回到了原主手中。", facts: () => [['acres', n(M.SHERMAN.acres)], ['plots', `${M.SHERMAN.plot} acres`], ['settled', `约${n(M.SHERMAN.settled)}人`]] },
  cycle: { text: "带作物留置权的分成制,一个假设的家庭:地主提供土地和小屋,商人赊账提供用品,结账日一半收成归地主,其余抵账。没付清的部分带入下一年。", facts: s => [['crop', `$${M.cropValue}`], ["这家人的一半", `$${M.cropperGets}`], ['bill', `$${M.CROP.bill}`], ["现在所欠", `$${M.debtNow(s.c)}`]] },
  bureau: { text: "自由民局(1865–1872):食物和衣物、合法婚姻、协助寻亲、劳动合同和学校。家人们步行,并通过黑人报刊上的启事互相寻找。", facts: () => [['created', `${M.BUREAU.act}`], ['closed', `${M.BUREAU.closed}`]] },
  louisiana: { text: `路易斯安那州登记的黑人选民,${M.LA_CONST} 年宪法及其识字和财产测试、人头税和祖父条款之前与之后(伍德沃德,取自该州的报告)。`, facts: s => [...M.shown(s.c).map(([y, v]) => [`${y}`, n(v)]), ["下降,1896–1904", pct(M.laFall)]] },
  coach: { text: "一节被法律隔开的火车车厢。路易斯安那州的《分车厢法》(1890)在 Plessy v. Ferguson(1896)中被维持:“separate but equal”,实际上是隔离而不平等。", facts: () => [['decided', `${M.PLESSY.y}`], ["开始被推翻", `${M.PLESSY.brown},Brown v. Board`]] },
  greenwood: { text: "格林伍德,塔尔萨繁荣的黑人区,1921 年 5 月 31 日至 6 月 1 日被白人暴民烧毁,又被居民重建。这里每座建筑代表 50 座。", facts: () => [['destroyed', `${n(M.TULSA.homes)} 多座房屋和商铺`]] },
  veil: { text: "面纱:杜波依斯用来比喻把非裔美国人隔绝于美国生活之外的种族界线,也比喻双重意识,即“through the eyes of others”看自己。", facts: () => [["The Souls of Black Folk", `${M.SOULS}`], ["“We Wear the Mask”", `${M.MASK}`]] },
  washington: { text: "布克·T·华盛顿:先搞工业教育、工作和财产;政治和社会平等随后而来。亚特兰大博览会演讲,1895 年。", facts: () => [['base', "塔斯基吉学院"], ['strategy', M.UPLIFT[0].how]] },
  dubois: { text: "W.E.B. 杜波依斯:文科教育和“Talented Tenth”,现在就要选举权和民权。The Souls of Black Folk,1903 年;尼亚加拉运动,1905 年。", facts: () => [['strategy', M.UPLIFT[1].how], ["尼亚加拉运动", `${M.NIAGARA}`]] },
  clubs: { text: "全国有色人种妇女协会(1896),“Lifting as We Climb”:俱乐部女性建立学校、幼儿园和住所,并要求选举权。", facts: () => [['founded', `${M.NACW}`], ["第一任会长", "玛丽·丘奇·特雷尔"]] },
  strip39: { text: "1810 年到 1915 年:每个机构在它创办的那一年升起。", facts: s => { const y = M.inYear(s.c), e = M.instNow(y); return [['year', `${yr(y)}`], ['latest', e ? `${e.short}, ${e.y}` : '—']]; } },
  churches: { text: "AME 教会(1816),第一个黑人宗派,以及重建之后大量创办的教会:礼拜、组织和领导的场所。", facts: () => [['founded', "1816 年,费城"]] },
  schools: { text: "HBCU,从有色人种青年学院(1837)和威尔伯福斯(1856),到费斯克、霍华德、塔斯基吉,以及第二个《莫里尔法案》(1890)的赠地学院。", facts: s => strip(M.inYear(s.c), M.INST.filter(e => e.kind === 'school')).map(e => [e.short, `${e.y}`]) },
  press: { text: "黑人报刊:Freedom’s Journal(1827)、Chicago Defender(1905)以及更多,为黑人读者提供新闻和抗议之声。", facts: () => M.INST.filter(e => e.kind === 'press').map(e => [e.short, `${e.y}`]) },
  business: { text: "黑人企业:一分钱储蓄银行(1904),现为 Citizens Savings Bank and Trust,是持续经营时间最长的黑人银行;C.J. 沃克夫人的美容产品。", facts: () => [['bank', "1904 年,纳什维尔"], ["行人", "自 1906 年起"]] },
  orgs: { text: "俱乐部和组织:全国有色人种妇女协会、第一批黑人希腊字母组织、NAACP 和全国城市联盟。", facts: () => M.INST.filter(e => e.kind === 'club').map(e => [e.short, `${e.y}`]) },
  harlem: { text: "1920 年代的哈莱姆:挤满了来自南方和加勒比的移民,是新黑人运动的首都。", facts: () => [["新黑人", `${M.HARLEM.locke}`]] },
  words: { text: "文学:阿兰·洛克的 The New Negro(1925);兰斯顿·休斯、康提·卡伦、格温德琳·班尼特和克劳德·麦凯的诗;佐拉·尼尔·赫斯顿的小说和民间传说。", facts: () => [["新黑人", `${M.HARLEM.locke}`], ["“The Negro Speaks of Rivers”", `${M.HARLEM.rivers}`]] },
  photo: { text: "摄影:詹姆斯·范德泽的哈莱姆肖像,日常黑人生活的尊严与风格,回应用来为《吉姆·克罗法》辩护的丑化形象。", facts: () => [["“Garveyite Family, Harlem”", '1924']] },
  music: { text: "音乐:源自奴隶制和南方农村的布鲁斯;源自新奥尔良的爵士乐;两者都随大迁徙向北传播,又借助唱片和广播传遍全国。", facts: () => [["“Crazy Blues”", `${M.HARLEM.crazy}`], ["艾灵顿在棉花俱乐部", `from ${M.HARLEM.ellington}`]] },
  stage: { text: "舞台与电影:歌舞厅、百老汇和好莱坞的全黑人音乐剧,凯瑟琳·邓纳姆的舞者,埃塞尔·沃特斯。", facts: () => [["《Cabin in the Sky》", `${M.HARLEM.cabin}(舞台),${M.HARLEM.cabinFilm}(电影)`]] },
  strip315: { text: "1780 年到 1980 年:黑人历史教育的里程碑。", facts: s => { const y = M.shYear(s.c), e = M.shelfNow(y); return [['year', `${yr(y)}`], ['latest', e ? `${e.short}, ${e.y}` : '—']]; } },
  shelf: { text: "一个在两个多世纪里逐渐被填满的黑人历史和学术书架:红色的书是里程碑,其余是许多不那么知名的教师和学者的作品。", facts: () => [["黑人历史周", '1926'], ["黑人历史月", `${M.SHELF[8].y}`]] },
  migrants: { text: `大迁徙:约有 ${M.MIG.total / 1e6} 百万非裔美国人离开南方,前往北方、中西部和西部的城市,1910 年代–1970 年代,大多乘火车。每座城市的黑人社区随人口增长而升起(美国人口普查,1910–1930)。`, facts: s => M.CITIES.map(c => [c.name, `${n(c.p1910)} → ${n(c.p1930)}`]) },
  south: { text: "前邦联:《吉姆·克罗法》、剥夺选举权、分成制、棉铃象鼻虫、暴民。推力。", facts: () => [["南方,1910 年", `${M.SOUTH_SHARE[1][1]}%`], ['1970', `${M.SOUTH_SHARE[7][1]}%`]] },
  caribbean: { text: `来自加勒比的黑人移民:${M.CARIB.from}–${M.CARIB.to} 年间有 ${n(M.CARIB.n)} 多人抵达,大多去了纽约和佛罗里达。`, facts: () => [['from', "牙买加、巴巴多斯、特立尼达、古巴、波多黎各等"], ['to', "纽约、佛罗里达"]] },
  southshare: { text: "逐次人口普查中,居住在南方的所有美国黑人的比例(人口普查局)。1910 年之前缓慢下降,第一次世界大战和 1920 年代更快,1940 年之后最快。", facts: s => { const y = M.mgYear(s.c); return [['year', `${yr(y)}`], ["在南方", `${M.southShare(y).toFixed(1)}%`]]; } },
  unia: { text: "UNIA 在大西洋世界的分部:美国、加勒比、中美洲、加拿大、英国、西非和南非。", facts: () => [['founded', `Kingston, ${M.UNIA.founded}`], ["Negro World", `${M.UNIA.countries} 多个国家`]] },
  blackstar: { text: "黑星航运公司(1919):它的船往返于纽约、加勒比和中美洲;把非裔美国人安置到利比里亚的计划始终没有实现,公司在 1922 年前破产。", facts: () => [['founded', `${M.UNIA.blackStar}`], ["加维被驱逐", `${M.UNIA.deported}`]] },
};
