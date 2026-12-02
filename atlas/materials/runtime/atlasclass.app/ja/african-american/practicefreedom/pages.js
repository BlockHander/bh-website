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
    kicker: "第3部", title: "自由の実践", sub: `${M.UNIT.from}〜1940年代`,
    body: `
      <p class="lede">自由は1865年に訪れました。それが何を意味するのかは、その後の八十年にわたって争われました。議会と裁判所で、農場と教室で、新聞、教会、クラブで、詩の中と舞台の上で、そして、足で投票して南部を去った何百万もの人びとによって。</p>
      <p>この単元は、アフリカ系アメリカ人を市民にし、黒人男性に選挙権を与えた<b>再建期修正条項</b>から、ジム・クロウ法、選挙権のはく奪、リンチの<b>どん底の時代</b>にそれが覆されるまで、そしてそれでもなお、アフリカ系アメリカ人が暮らしと機関を築いた道のりへと進みます。再会した家族、学校と大学、銀行と事業、黒人の新聞、女性のクラブ、そして<b>ニューニグロ運動</b>と<b>ハーレム・ルネサンス</b>の文化の開花です。最後は、南部を離れる<b>大移動</b>、カリブ海からの移住者、そしてアフリカ系アメリカ人の歴史で最大のパン・アフリカ運動である、マーカス・ガーヴェイの<b>世界黒人地位向上協会</b>です。</p>
      <p>一本の糸が全体を貫いています。アフリカ系アメリカ人が、どう前進するかを自分たちのあいだで議論していたことです。産業教育かリベラルアーツか。経済的な自助か、今すぐの政治的権利か。南部にとどまるか、離れるか。アメリカに居場所を築くか、アフリカに目を向けるか。</p>
      <p>図はその動きの地図です。旧南部連合(灰色)と、シカゴ、デトロイト、ニューヨーク、フィラデルフィアへ北上する黒人の南部人(<span style="color:var(--red)">赤</span>)。人が増えるにつれて、これらの都市の黒人地区が立ち上がります。カリブ海からの移住者(<span style="color:var(--blue)">青</span>)は、ニューヨークとフロリダに着きます。</p>
      <table class="data">
        <tr><th>トピック</th><th></th></tr>
        <tr><td>3.1</td><td>再建期修正条項</td></tr>
        <tr><td>3.2–3.3</td><td>黒人の家族の再会と解放奴隷局;黒人取締法、土地と労働</td></tr>
        <tr><td>3.4–3.6</td><td>再建の敗北;選挙権のはく奪とジム・クロウ法;白人至上主義の暴力と赤い夏</td></tr>
        <tr><td>3.7–3.8</td><td>カラーラインと二重意識;向上のイデオロギーと黒人女性のリーダーシップ</td></tr>
        <tr><td>3.9–3.10</td><td>黒人の組織と機関;歴史的黒人大学と黒人のギリシャ文字組織</td></tr>
        <tr><td>3.11–3.14</td><td>ニューニグロ運動とハーレム・ルネサンス;写真;詩の中のアフリカ;音楽、演劇、映画</td></tr>
        <tr><td>3.15</td><td>黒人の歴史教育とアフリカ系アメリカ人研究</td></tr>
        <tr><td>3.16–3.17</td><td>大移動;アフロ・カリブの移住</td></tr>
        <tr><td>3.18</td><td>世界黒人地位向上協会</td></tr>
      </table>
      <p>単元3はAP試験の${M.UNIT.weight}です。</p>`,
    cam: { target: [US[0] + 1.2, 0, US[2] + 0.6], az: 0, el: 62, dist: 30 }, lit: 'migrants', look: { unia: 0 }, scene: 'migr',
    fig: "大移動",
  },
  {
    kicker: '3.1', title: "再建期修正条項", sub: "市民権、法の下の平等な保護、そして選挙権",
    body: `
      <p class="lede">再建期(1865〜1877年)に、連邦政府は、南部連合の州を連邦に戻し、自由な、また元奴隷だったアフリカ系アメリカ人の権利を確立して守ろうとしました。自由と市民権が何を意味するかを最も大きく定めたのは、憲法の3つの修正条項でした。</p>
      <table class="data">
        <tr><th>修正条項</th><th>内容</th></tr>
        <tr><td>${A('xiii').n}(${A('xiii').y})</td><td>奴隷制と、本人の意思に反する苦役を廃止した。<i>ただし犯罪に対する刑罰としての場合を除く</i></td></tr>
        <tr><td>${A('xiv').n}(${A('xiv').y})</td><td>出生による市民権と法の平等な保護。<i>ドレッド・スコット対サンドフォード裁判</i>(1857年)を覆した</td></tr>
        <tr><td>${A('xv').n}(${A('xv').y})</td><td>「人種、肌の色、または過去の隷属状態を理由として」投票権を否定してはならない:黒人男性の選挙権</td></tr>
      </table>
      <blockquote>“${A('xiv').text}”<br>— Fourteenth Amendment, section 1</blockquote>
      <p>修正第13条の例外は、すぐに大きな意味を持ちました。南部の州は、浮浪や軽微な犯罪での逮捕を使って、黒人男性を無給の労働に戻すことになります(3.3)。修正第15条は性別に触れなかったため、投票権は黒人男性だけに与えられました。白人も黒人も、女性参政権運動の一部の人びとは、女性を含めるよう主張しました。</p>
      <p><b>政治の中の黒人男性。</b>投票権を得て、元奴隷だった人も多い数千人のアフリカ系アメリカ人が南部の政治に加わりました。この時代の最も重要な特徴の一つです。地方の役職からアメリカ合衆国上院まで、${n(M.CONGRESS.officeholders)}人近くが公職に就きました。アフリカ系と先住民の血を引くミシシッピ州の<b>${LM('revels').name}</b>は、${yr(LM('revels').a)}年に連邦議会で最初のアフリカ系アメリカ人になり、奴隷として生まれたサウスカロライナ州の<b>${LM('rainey').name}</b>は、下院で最初の人になりました。奴隷として生まれた<b>${LM('bruce').name}</b>は、上院の任期を満了した最初の選出議員でした(${yr(LM('bruce').a)}〜${yr(LM('bruce').b)}年)。<b>${LM('lynch').name}</b>は、ミシシッピ州下院の初の黒人議長で、<b>${LM('rapier').name}</b>はアラバマ州で最初の黒人所有の新聞を創刊しました。この5人は、彼らをたたえて制作された、1880年代初めの版画の肖像に一緒に描かれています。</p>
      <p>これらの権利は守られませんでした。1870年から1901年のあいだに、${M.CONGRESS.n1870_1901}人のアフリカ系アメリカ人が連邦議会に務めました。${M.CONGRESS.gap[0]}年にノースカロライナ州の${LM('white').name}が去ったあと、${M.CONGRESS.gap[1]}年に、大移動で黒人が増えた北部の選挙区で選ばれたシカゴの${LM('depriest').name}が議席に就くまで、1人もいませんでした。アフリカ系アメリカ人は、1870年代に勝ち取った権利を取り戻すために、1960年代に闘うことになります。</p>
      <p>図は${M.AM.from}年から${M.AM.to - 1}年までの帯です。修正条項は、その年に達すると立ち上がり、議員一人ひとりの任期は<span style="color:var(--red)">赤</span>の棒として伸びます。灰色の厚板が、長い空白です。</p>`,
    cam: { target: [ST.amend - 0.9, 0.4, 1.2], az: 0, el: 52, dist: 46 }, lit: 'amendments', look: { unia: 0 }, scene: 'amend',
    fig: "獲得した権利と、長い空白",
  },
  {
    kicker: '3.2–3.3', title: "家族、土地、労働", sub: "解放奴隷局、黒人取締法、小作制",
    body: `
      <p class="lede">奴隷制は家族を引き裂きました。親族は売り飛ばされ、移され、名前を奴隷所有者に変えられました。自由はまず、互いを見つけることを意味しました。</p>
      <p><b>家族の再会。</b>元奴隷だった人びとは、何百マイルも歩き、口づてにたずね、アフリカン・メソジスト監督教会の<i>The Christian Recorder</i>のような黒人の新聞に、いなくなった子ども、親、配偶者を、名前、奴隷所有者、売られた場所で説明する広告を出しました。奴隷制のもとでの結婚には法的な効力はなく、多くの夫婦が「ほうきを飛び越えた」としても同じでした。数千人が今や法的に結婚し、多くが自由な人としての新しい名前を名乗りました。今も続く伝統の家族の再会は、この探索から生まれました。</p>
      <p><b>解放奴隷局</b>(難民・解放奴隷・放棄地局)は、${M.BUREAU.act}年に議会が設け、${M.BUREAU.closed}年に閉鎖され、放棄された土地や没収された土地を管理しましたが、その主な仕事は、元奴隷だった人びとが市民になるのを助けることでした。食べ物と衣類、法的な結婚、親族探しの手助け、労働契約、そして何よりも学校です。ハワード大学は、その長官オリバー・O・ハワード将軍にちなんで名づけられました。</p>
      <p><b>四十エーカー。</b>${M.SHERMAN.y}年1月、ウィリアム・T・シャーマン将軍の<b>特別野戦命令第15号</b>は、サウスカロライナからフロリダまでの沿岸の約${n(M.SHERMAN.acres)}エーカーの土地を、解放された家族のために${M.SHERMAN.plot}エーカーの区画で確保しました。約${n(M.SHERMAN.settled)}人がそこに入植しました。アンドリュー・ジョンソン大統領は同じ年にこの命令を取り消し、土地はもとの所有者か北部の投資家に戻り、家族は立ち退かされるか、労働契約に追い込まれました。</p>
      <p><b>黒人取締法。</b>${M.BLACKCODES[0]}年と${M.BLACKCODES[1]}年、大統領による再建のもとで、南部の議会は、奴隷法による支配の多くを取り戻す黒人取締法を可決しました。アフリカ系アメリカ人が財産を所有したり借りたりできる場所を制限し、低賃金の年間の労働契約に署名させ、契約のない人を「浮浪者」として罰金や投獄の対象とし、裁判所が親の同意なしに黒人の子どもを無給の「見習い」に縛りつけることを認めました。</p>
      <p><b>小作制と作物先取特権。</b>土地がなければ、解放された人びとの多くは他人の土地で耕作しました。地主が土地、小屋、道具を提供し、小作人は収穫の大きな割合、しばしば半分で支払いました。商人は、来たる収穫を担保に、食べ物と物資を掛けで「供給」しました(<b>作物先取特権</b>)。利子は高いものでした。作物が代金を賄えなければ、借金は翌年に持ち越されました。図の仮想の年では、${M.CROP.bales}俵を$${M.CROP.price}で売って$${M.cropValue}になり、半分は地主へ行きます。一家の$${M.cropperGets}は、$${M.CROP.bill}の請求書に$${M.carried}足りず、翌年は借金から始まり、その次の年もそうなります。貧しい白人の農民も、同じ仕組みに捕らえられていました。</p>
      <p><b>囚人貸し出し制度</b>はこの罠を完成させました。南部の州は、借金、虚偽の容疑、軽微な罪で投獄された、主に黒人男性の囚人を、農園主、鉱山、鉄道に貸し出しました。借りた側は、奴隷制に似た条件で無給で働かせました。修正第13条の例外が認めた使い道です。</p>`,
    cam: { target: [ST.labor + 0.4, 0.3, 0.2], az: 0, el: 44, dist: 31 }, lit: 'cycle', look: { unia: 0 }, scene: 'labor',
    fig: "四十エーカーと、借金の輪",
  },
  {
    kicker: '3.4–3.6', title: "どん底の時代", sub: "敗れた再建、ジム・クロウ法、暴徒",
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
    fig: "名簿から消された有権者",
  },
  {
    kicker: '3.7–3.8', title: "カラーラインと、のぼりながら引き上げる", sub: "二重意識と向上をめぐる論争",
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
    fig: "ベールと、のぼる2つの道",
  },
  {
    kicker: '3.9–3.10', title: "黒人の機関", sub: "教会、新聞、事業、歴史的黒人大学、ギリシャ文字組織",
    body: `
      <p class="lede">アメリカの暮らしの多くから締め出されたアフリカ系アメリカ人は、自分たちの機関を築きました。それは共同体に仕え、指導者を育て、のちの運動の土台になりました。</p>
      <p><b>教会。</b>${M.INST[0].y}年に設立されたアフリカン・メソジスト監督教会は、アメリカ合衆国で最初の黒人のキリスト教の教派で、再建のあと、黒人教会の数は急に増えました。教会は、礼拝、組織化、文化的な表現の安全な場であり、活動家、音楽家、政治指導者の学校でした。</p>
      <p><b>新聞。</b><i>Freedom’s Journal</i>(1827年)から<i>Chicago Defender</i>(1905年)と<i>Pittsburgh Courier</i>(1907年)まで、黒人の新聞は、地域と全国のニュースを伝え、共同体の暮らしを記録し、差別に抗議しました。</p>
      <p><b>事業。</b>黒人が所有する銀行、保険会社、店は、ほかが拒んだ客に応えました。ナッシュビルのワン・セント貯蓄銀行(${M.INST[9].y}年)は、のちのシチズンズ貯蓄信託銀行で、アメリカ合衆国で最も古くから営業を続ける黒人所有の銀行です。元奴隷だった両親のもとに生まれた<b>マダム・C・J・ウォーカー</b>は、黒人女性向けの髪と美容の製品の事業を築き、訓練を受けた数千人の販売員が売りました。彼女は、アメリカ合衆国で初めて自力で財を成した女性の百万長者になり、黒人の学校と活動に寄付しました。</p>
      <p><b>歴史的黒人大学(HBCU)。</b>白人の大学から締め出されたアフリカ系アメリカ人とその協力者は、自分たちの大学を設立し、その多くは南北戦争のあとのことでした。最初の、有色人種青年協会(現在のチェイニー大学)は1837年に開校し、AME教会の指導者が創設した<b>ウィルバーフォース</b>(オハイオ州、1856年)は、アフリカ系アメリカ人が所有し運営する最初の大学でした。初期の歴史的黒人大学の多くは、白人の慈善家と宣教団体が設立しました。<b>第二モリル法</b>(${M.MORRILL.y}年)は、州に、土地付与大学の入学で人種が要因でないことを示すか、黒人学生のための別個の大学を設けることを求め、${M.MORRILL.hbcus}校が設立されました。歴史的黒人大学には2つの型がありました。<b>フィスク</b>のようなリベラルアーツと、<b>タスキーギ</b>のような職業・産業の訓練です。1960年代まで、黒人の大学生の大半を教育し、今もアメリカの大学の約${pct(M.HBCU_SHARE.colleges)}にすぎませんが、黒人の連邦議会議員の約${pct(M.HBCU_SHARE.congress)}、黒人の裁判官の${pct(M.HBCU_SHARE.judges)}が卒業生です。</p>
      <p>フィスクの学生合唱団<b>フィスク・ジュビリー・シンガーズ</b>は、1871年から、アメリカとヨーロッパを巡り、学校のための資金を集め、スピリチュアルを世界に届けました。タスキーギでは、植物学者の<b>ジョージ・ワシントン・カーヴァー</b>が、農民に輪作と、ピーナッツとサツマイモの新しい使い道を教えました。</p>
      <p><b>黒人のギリシャ文字組織</b>は、1906年にコーネル大学のアルファ・ファイ・アルファに始まり、1908年にはハワード大学で最初の女子学生社交クラブ、アルファ・カッパ・アルファが生まれました。歴史的黒人大学にも白人の大学にも広がり、学問、リーダーシップ、生涯にわたる地域への奉仕を誓いました。</p>
      <p>図は${M.IN.from}年から${M.IN.to}年までの帯です。それぞれの機関が、その年が来ると立ち上がります。教会、学校、出版社、銀行、クラブです。</p>`,
    cam: { target: [ST.inst - 0.4, 0.4, -2.4], az: 0, el: 58, dist: 54 }, lit: 'schools', look: { unia: 0 }, scene: 'inst',
    fig: "機関を築く",
  },
  {
    kicker: '3.11–3.14', title: "ニューニグロとハーレム・ルネサンス", sub: "言葉、絵、音楽、舞台での自己定義",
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
    fig: "ハーレムの4つの芸術",
  },
  {
    kicker: '3.15', title: "黒人の歴史教育とアフリカ系アメリカ人研究", sub: "過去などないと言われることを拒んだ人びと",
    body: `
      <p class="lede">American schools taught, by what they left out, that Black people had made no meaningful contribution to civilization. New Negro writers, artists and teachers set out to prove otherwise, and to teach Black students their own history.</p>
      <p>The Black intellectual tradition is two centuries older than African American Studies as a college field (the late 1960s). It grew from activists, teachers, writers and archivists who documented Black life: the <b>African Free School</b> of New York (${M.SHELF[0].y}), which educated the children of enslaved and free Black New Yorkers and trained early abolitionists; <b>W.E.B. Du Bois</b>, whose <i>The Philadelphia Negro</i> (${M.SHELF[1].y}) was among the first sociological studies of African Americans; the anthropologist <b>Zora Neale Hurston</b>, who recorded Black folklore and speech in <i>Mules and Men</i> (1935).</p>
      <p><b>Carter G. Woodson</b>, the son of formerly enslaved parents and a Harvard Ph.D., founded the Association for the Study of Negro Life and History in ${M.SHELF[2].y} (today the Association for the Study of African American Life and History) and the <i>Journal of Negro History</i> in ${M.SHELF[3].y}, and launched <b>Negro History Week</b> in February 1926, the week of Lincoln’s and Douglass’s birthdays. It grew into <b>Black History Month</b>, recognized nationally in ${M.SHELF[8].y}. In <i>The Mis-Education of the Negro</i> (1933) he argued that schooling that taught Black students to despise their own past served their oppression; one line is often quoted: “When you control a man’s thinking you do not have to worry about his actions.”</p>
      <p><b>Arturo Schomburg</b>, a Black Puerto Rican bibliophile, collected books, manuscripts and art of the African diaspora, among them letters of Toussaint Louverture, poems by Phillis Wheatley and newspapers published by Frederick Douglass. The New York Public Library acquired the collection in 1926; it became the Schomburg Center for Research in Black Culture. His essay in Locke’s <i>The New Negro</i> begins:</p>
      <!-- Arturo A. Schomburg, "The Negro Digs Up His Past," in Alain Locke, ed., The New Negro (1925): https://archive.org/details/the-new-negro -->
      <blockquote>“The American Negro must remake his past in order to make his future.”<br>— Arturo A. Schomburg, 1925</blockquote>
      <p>The figure is a shelf filling from ${M.SH.from} to ${M.SH.to}: the <span style="color:var(--red)">red</span> volumes are the landmarks on the strip below, the rest the many works of lesser-known teachers and scholars.</p>`,
    cam: { target: [ST.school, 0.6, 0.6], az: 0, el: 44, dist: 34 }, lit: 'shelf', look: { unia: 0 }, scene: 'school',
    fig: "書き戻された歴史",
  },
  {
    kicker: '3.16–3.17', title: "大移動とアフロ・カリブの移住", sub: "南部の農村から都市へ、島々からニューヨークへ",
    body: `
      <p class="lede">1910年代から1970年代にかけて、約${M.MIG.total / 1e6}百万人のアフリカ系アメリカ人が、南部を離れて北部、中西部、西部の都市に向かいました。アメリカ史で最大規模の国内移住の一つです。</p>
      <p><b>なぜ去ったのか。</b><i>押し出す力</i>:ジム・クロウ法、選挙権のはく奪、リンチ。小作制の貧困は、洪水、不作、綿花畑を食い荒らすワタミハナゾウムシで悪化しました。<i>引き寄せる力</i>:2つの世界大戦のあいだ、ヨーロッパからの移民が止まり、戦時の注文が増えて、労働力不足で開いた工場の仕事。そして家族の安全。鉄道が旅を可能にし、黒人の新聞、とくに<i>Chicago Defender</i>が移住を促し、列車の時刻表と求人を載せ、北での暮らしを伝えました。南部の雇用主は、低賃金の労働力を失うことに抵抗し、ときには駅で移住者を逮捕させました。</p>
      <table class="data">
        <tr><th>都市</th><th>黒人人口、1910年</th><th>1930年</th><th>増加</th></tr>
        ${M.CITIES.map(c => `<tr><td>${c.name}</td><td>${n(c.p1910)}</td><td>${n(c.p1930)}</td><td>×${grow(c)}</td></tr>`).join('')}
      </table>
      <p>(米国国勢調査。)南部に住む黒人のアメリカ人の割合は、${M.SOUTH_SHARE[0][0]}年の${M.SOUTH_SHARE[0][1]}%から、${M.SOUTH_SHARE[4][0]}年に${M.SOUTH_SHARE[4][1]}%、${M.SOUTH_SHARE[7][0]}年に${M.SOUTH_SHARE[7][1]}%に下がりました(グラフ)。農村の民が、都市の民になりました。</p>
      <p><b>何が変わったか。</b>移住者は、南部の食べ物、音楽、礼拝、話し方を、ニューヨーク、シカゴ、ピッツバーグ、デトロイト、ロサンゼルスに持ち込み、全国に共通する黒人の文化をつくりました。ブルースは電気化され、ジャズは広がりました。彼らは仕事と住宅で差別に直面し、人種間の緊張が高まりました。1910年にニューヨークで人種を超える団体として設立された<b>全米都市同盟</b>は、新しく来た人が住宅と仕事を見つけるのを助け、1941年のA・フィリップ・ランドルフのワシントン大行進計画を支援することになります。北部の黒人の有権者は、自分たちの代表を選び始めました。${M.CONGRESS.gap[1]}年の${LM('depriest').name}です。ジェイコブ・ローレンスの60枚組の<i>Migration Series</i>(1940〜1941年)は、この物語を絵の具で語りました。</p>
      <p><b>アフロ・カリブの移住。</b>${M.CARIB.from}年から${M.CARIB.to}年のあいだに、カリブ海から${n(M.CARIB.n)}を超える黒人の移民が着き、ほとんどはニューヨークとフロリダに向かいました。第一次世界大戦中のカリブ海経済の衰えに押し出され、アメリカがこの地域に力を広げるなか(パナマ運河、ハイチとドミニカ共和国の占領)、仕事、学校、政治に引き寄せられたのです。多くはカトリック、聖公会、またはエピスコパル教会の信者で、スペイン語圏やフランス語圏の島から来た人もおり、宗教と言語の多様性を加えました。その到着は、アフリカ系アメリカ人との緊張と、黒人文化の新しい混ざり合いをもたらしました。クロード・マッケイ(ジャマイカ)、アルトゥーロ・ションバーグ(プエルトリコ)、マーカス・ガーヴェイ(ジャマイカ)をはじめとするカリブ海の知識人は、黒人の思想の急進化を助け、1924年の移民法は流入を減らしました。“Restricted West Indian Immigration and the American Negro”(<i>Opportunity</i>、1924年)で、W.A.ドミンゴは、西インド諸島からの移民がアメリカの黒人共同体を強くしたと論じました。</p>`,
    cam: { target: [NE[0] - 1.0, 0.8, NE[2] - 1.6], az: 0, el: 46, dist: 44 }, lit: 'southshare', look: { unia: 0 }, scene: 'migr',
    fig: "鉄道で北へ",
  },
  {
    kicker: '3.18', title: "世界黒人地位向上協会", sub: "“Africa for the Africans”",
    body: `
      <p class="lede">ジャマイカの印刷工で組織者のマーカス・ガーヴェイは、${M.UNIA.founded}年にキングストンで世界黒人地位向上協会(UNIA)を設立し、${M.UNIA.ny}年にニューヨークに移りました。数年のうちに、アフリカ系アメリカ人の歴史で最大のパン・アフリカ運動になりました。</p>
      <p>UNIAは、アフリカ系のすべての人びとを団結させることを目指しました。アメリカ合衆国、カリブ海、中南米、アフリカ全体に支部があり(ピン)、${M.UNIA.negroWorld}年に創刊され、ガーヴェイの妻エイミー・アッシュウッド・ガーヴェイが共同で設立した新聞<i>Negro World</i>は、${M.UNIA.countries}を超える国の読者に届きました。人種的な暴力と差別に直面する人びとに、ガーヴェイは、共有するアフリカの遺産への誇りと、工場、店、汽船会社といった、黒人だけの機関による自己決定を説きました。<b>ブラック・スター・ライン</b>(${M.UNIA.blackStar}年)は、交易を、そしていずれは、アフリカ系アメリカ人を“back to Africa”運ぶはずでした。船はカリブ海と中央アメリカに航海しましたが、リベリアに定住する計画は実行されませんでした(灰色の航路)。${M.UNIA.convention}年にマディソン・スクエア・ガーデンで開かれた最初の国際大会で、UNIAは Declaration of Rights of the Negro Peoples of the World と、赤、黒、緑の旗を採択しました。この旗は、今も世界中で黒人の連帯のために掲げられています。そのスローガン“Africa for the Africans”は、黒人の解放を、ディアスポラ全体の植民地主義との闘いと位置づけ、のちの黒人ナショナリズム運動の手本になりました。</p>
      <p><b>ガーヴェイとその批判者。</b>ガーヴェイには、アフリカ系アメリカ人の指導者のなかに激しい反対者がいました。W.E.B.デュボイスとNAACPは、アメリカ合衆国での統合と完全な市民権を求め、彼の事業のやり方を疑いました。<i>The Messenger</i>のA・フィリップ・ランドルフとチャンドラー・オーウェンは、“Garvey Must Go”キャンペーンを展開しました。ガーヴェイのほうも彼らを攻撃し、黒人のアメリカ人が去ることを同じく望んでいた人種隔離主義者に近づきました。ブラック・スター・ラインは経営破綻し、ガーヴェイは${M.UNIA.convicted}年に郵便詐欺で有罪となり、${M.UNIA.prison}年に収監され、${M.UNIA.deported}年にジャマイカに強制送還されました。歴史家は今も、この運動の実際上の失敗と、その長く続いた成果とを比べて考えます。何百万もの人びとに、尊厳の感覚と、世界のアフリカ系の民の一員だという感覚を与えたことです。</p>`,
    cam: { target: [ATL[0], 0, ATL[2] + 1.0], az: 0, el: 64, dist: 72 }, lit: 'unia', look: { unia: 1 }, scene: 'unia',
    fig: "パン・アフリカ運動",
  },
];

const strip = (y, list) => list.filter(e => e.y <= y);
export const PLATES = {
  strip31: { text: "1863年から1930年まで、1年に目盛り1つ:帯の上に修正条項、手前に議員の任期。", facts: s => [['year', `${yr(M.amYear(s.c))}`]] },
  amendments: { text: "修正第13条(1865年)、第14条(1868年)、第15条(1870年):自由(犯罪に対する刑罰の例外つき)、出生による市民権と平等な保護、そして人種を問わない投票権。", facts: () => M.AMEND.map(a => [`${a.n} (${a.y})`, a.short]) },
  lawmakers: { text: `黒人連邦議会議員のうち7人。棒は1つの任期で、CEDの版画の肖像の5人(レヴェルズ、レイニー、レイピア、リンチ、ブルース)、1929年まで最後だったジョージ・H・ホワイト、そして北部から最初のオスカー・デ・プリースト。1870年から1901年まで${M.CONGRESS.n1870_1901}人が務めた。`, facts: s => { const y = M.amYear(s.c), on = M.sitting(y); return [['year', `${yr(y)}`], ['sitting', on.length ? on.map(l => l.name).join(', ') : '—']]; } },
  gap: { text: "1901年から1929年まで、連邦議会にアフリカ系アメリカ人は一人もいませんでした。選挙権のはく奪が、彼らを選んでいた南部の選挙区を空にしたのです。", facts: () => [['from', `${M.CONGRESS.gap[0]}`], ['to', `${M.CONGRESS.gap[1]}`]] },
  sherman: { text: "特別野戦命令第15号(1865年1月)は、サウスカロライナからフロリダまでの沿岸の土地を、解放された家族のために40エーカーの区画で確保しました。ジョンソン大統領はこれを取り消し、土地はもとの所有者に戻りました。", facts: () => [['acres', n(M.SHERMAN.acres)], ['plots', `${M.SHERMAN.plot} acres`], ['settled', `約 ${n(M.SHERMAN.settled)} 人`]] },
  cycle: { text: "作物先取特権つきの小作制、仮想の一家:地主から土地と小屋、商人から掛けで物資、精算の日に収穫の半分は地主へ、残りは請求書の支払いに。払えない分は翌年に持ち越されます。", facts: s => [['crop', `$${M.cropValue}`], ["一家の半分", `$${M.cropperGets}`], ['bill', `$${M.CROP.bill}`], ["今の借金", `$${M.debtNow(s.c)}`]] },
  bureau: { text: "解放奴隷局(1865〜1872年):食べ物と衣類、法的な結婚、親族探しの手助け、労働契約、学校。家族は歩いて、また黒人の新聞の広告を通じて、互いを探しました。", facts: () => [['created', `${M.BUREAU.act}`], ['closed', `${M.BUREAU.closed}`]] },
  louisiana: { text: `ルイジアナの登録された黒人有権者、${M.LA_CONST}年の憲法、識字・財産テスト、人頭税、祖父条項の前と後(ウッドワード、州の報告より)。`, facts: s => [...M.shown(s.c).map(([y, v]) => [`${y}`, n(v)]), ["減少、1896〜1904年", pct(M.laFall)]] },
  coach: { text: "法律で分けられた鉄道客車。ルイジアナ州の別車両法(1890年)は、プレッシー対ファーガソン裁判(1896年)で支持されました。“separate but equal”、実際には分離され不平等。", facts: () => [['decided', `${M.PLESSY.y}`], ["覆され始めた", `${M.PLESSY.brown}, Brown v. Board`]] },
  greenwood: { text: "タルサの豊かな黒人地区グリーンウッドは、1921年5月31日〜6月1日に白人の暴徒に焼かれ、住民によって再建されました。ここでは建物1つが50を表します。", facts: () => [['destroyed', `${n(M.TULSA.homes)}を超える家と事業所`]] },
  veil: { text: "ベール:アフリカ系アメリカ人をアメリカの暮らしへの完全な参加から隔てたカラーラインと、“through the eyes of others”自分を見る二重意識を表す、デュボイスのイメージ。", facts: () => [["The Souls of Black Folk", `${M.SOULS}`], ["“We Wear the Mask”", `${M.MASK}`]] },
  washington: { text: "ブッカー・T・ワシントン:まず産業教育、労働、財産。政治的・社会的な平等はそのあとで。アトランタ博覧会演説、1895年。", facts: () => [['base', "タスキーギ学院"], ['strategy', M.UPLIFT[0].how]] },
  dubois: { text: "W.E.B.デュボイス:リベラルアーツと“Talented Tenth”、今すぐの投票権と公民権。The Souls of Black Folk、1903年;ナイアガラ運動、1905年。", facts: () => [['strategy', M.UPLIFT[1].how], ["ナイアガラ運動", `${M.NIAGARA}`]] },
  clubs: { text: "全米有色人女性協会(1896年)、“Lifting as We Climb”:学校、幼稚園、家を築き、投票権を求めたクラブの女性たち。", facts: () => [['founded', `${M.NACW}`], ["初代会長", "Mary Church Terrell"]] },
  strip39: { text: "1810年から1915年まで:それぞれの機関が、設立された年に立ち上がります。", facts: s => { const y = M.inYear(s.c), e = M.instNow(y); return [['year', `${yr(y)}`], ['latest', e ? `${e.short}, ${e.y}` : '—']]; } },
  churches: { text: "最初の黒人の教派であるAME教会(1816年)と、再建のあと数多く設立された教会:礼拝、組織化、リーダーシップの場。", facts: () => [['founded', "1816年、フィラデルフィア"]] },
  schools: { text: "有色人種青年協会(1837年)とウィルバーフォース(1856年)から、フィスク、ハワード、タスキーギ、そして第二モリル法(1890年)の土地付与大学までの、歴史的黒人大学。", facts: s => strip(M.inYear(s.c), M.INST.filter(e => e.kind === 'school')).map(e => [e.short, `${e.y}`]) },
  press: { text: "黒人の新聞:Freedom’s Journal(1827年)、Chicago Defender(1905年)、そのほか多数。黒人の読者のためのニュースと抗議。", facts: () => M.INST.filter(e => e.kind === 'press').map(e => [e.short, `${e.y}`]) },
  business: { text: "黒人の事業:ワン・セント貯蓄銀行(1904年)、現在のシチズンズ貯蓄信託銀行で、最も古くから営業を続ける黒人所有の銀行。マダム・C・J・ウォーカーの美容製品。", facts: () => [['bank', "1904, Nashville"], ["歩く人", "1906年から"]] },
  orgs: { text: "クラブと組織:全米有色人女性協会、最初の黒人のギリシャ文字組織、NAACP、全米都市同盟。", facts: () => M.INST.filter(e => e.kind === 'club').map(e => [e.short, `${e.y}`]) },
  harlem: { text: "1920年代のハーレム:南部とカリブ海からの移住者で満ちた、ニューニグロ運動の首都。", facts: () => [["ニューニグロ", `${M.HARLEM.locke}`]] },
  words: { text: "文学:アレイン・ロックのThe New Negro(1925年);ラングストン・ヒューズ、カウンティ・カレン、グウェンドリン・ベネット、クロード・マッケイの詩;ゾラ・ニール・ハーストンの小説と民間伝承。", facts: () => [["ニューニグロ", `${M.HARLEM.locke}`], ["“The Negro Speaks of Rivers”", `${M.HARLEM.rivers}`]] },
  photo: { text: "写真:ジェームズ・ヴァン・ダー・ジーのハーレムの肖像。ジム・クロウ法を正当化するために使われた戯画に答える、日常の黒人の暮らしの品位とスタイル。", facts: () => [["“Garveyite Family, Harlem”", '1924']] },
  music: { text: "音楽:奴隷制と南部の農村から生まれたブルース、ニューオーリンズから生まれたジャズ。どちらも大移動によって北へ、レコードとラジオによって全国へ運ばれました。", facts: () => [["“Crazy Blues”", `${M.HARLEM.crazy}`], ["コットン・クラブのエリントン", `from ${M.HARLEM.ellington}`]] },
  stage: { text: "舞台と映画:キャバレー、ブロードウェイ、ハリウッドの黒人だけのミュージカル、キャサリン・ダナムの踊り手たち、エセル・ウォーターズ。", facts: () => [["Cabin in the Sky", `${M.HARLEM.cabin}年(舞台)、${M.HARLEM.cabinFilm}年(映画)`]] },
  strip315: { text: "1780年から1980年まで:黒人の歴史教育のランドマーク。", facts: s => { const y = M.shYear(s.c), e = M.shelfNow(y); return [['year', `${yr(y)}`], ['latest', e ? `${e.short}, ${e.y}` : '—']]; } },
  shelf: { text: "二世紀以上にわたって埋まっていく、黒人の歴史と学問の棚:赤い本はランドマークで、それ以外はあまり知られていない多くの教師や学者の仕事です。", facts: () => [["黒人歴史週間", '1926'], ["黒人歴史月間", `${M.SHELF[8].y}`]] },
  migrants: { text: `大移動:1910年代から1970年代にかけて、約${M.MIG.total / 1e6}百万人のアフリカ系アメリカ人が、南部から北部、中西部、西部の都市へ向かい、ほとんどは鉄道でした。それぞれの都市の黒人地区は、人口とともに立ち上がります(米国国勢調査、1910〜1930年)。`, facts: s => M.CITIES.map(c => [c.name, `${n(c.p1910)} → ${n(c.p1930)}`]) },
  south: { text: "旧南部連合:ジム・クロウ法、選挙権のはく奪、小作制、ワタミハナゾウムシ、暴徒。押し出す力。", facts: () => [["南部で、1910年", `${M.SOUTH_SHARE[1][1]}%`], ['1970', `${M.SOUTH_SHARE[7][1]}%`]] },
  caribbean: { text: `カリブ海からの黒人の移民:${n(M.CARIB.n)}を超える人が${M.CARIB.from}〜${M.CARIB.to}年に着き、ほとんどはニューヨークとフロリダへ。`, facts: () => [['from', "ジャマイカ、バルバドス、トリニダード、キューバ、プエルトリコなど"], ['to', "ニューヨーク、フロリダ"]] },
  southshare: { text: "南部に住む黒人のアメリカ人全体の割合、国勢調査ごと(国勢調査局)。1910年より前はゆるやかに、第一次世界大戦と1920年代に速く、1940年以降に最も速く下がりました。", facts: s => { const y = M.mgYear(s.c); return [['year', `${yr(y)}`], ["南部で", `${M.southShare(y).toFixed(1)}%`]]; } },
  unia: { text: "UNIAの支部は大西洋世界にまたがる:アメリカ合衆国、カリブ海、中央アメリカ、カナダ、イギリス、西アフリカと南アフリカ。", facts: () => [['founded', `Kingston, ${M.UNIA.founded}`], ["Negro World", `${M.UNIA.countries}を超える国`]] },
  blackstar: { text: "ブラック・スター・ライン(1919年):船はニューヨーク、カリブ海、中央アメリカのあいだを航海しました。アフリカ系アメリカ人をリベリアに定住させる計画は実行されず、会社は1922年までに破綻しました。", facts: () => [['founded', `${M.UNIA.blackStar}`], ["ガーヴェイが強制送還される", `${M.UNIA.deported}`]] },
};
