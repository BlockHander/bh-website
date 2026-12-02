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
    kicker: "3단원", title: "자유의 실천", sub: `${M.UNIT.from}–1940년대`,
    body: `
      <p class="lede">자유는 1865년에 왔다. 그것이 무엇을 뜻하는지를 두고 이후 팔십 년 동안 다툼이 이어졌다. 의회와 법원, 농장과 교실, 신문과 교회와 클럽, 시와 무대, 그리고 남부를 떠나 발로 투표한 수백만 명의 사람들 사이에서.</p>
      <p>이 단원은 아프리카계 미국인을 시민으로, 흑인 남성을 유권자로 만든 <b>재건 수정헌법</b>에서 시작해, 짐 크로, 투표권 박탈, 린치의 <b>밑바닥 시기</b>에 그것이 무너지는 과정을 지나, 그럼에도 아프리카계 미국인이 삶과 기관을 일구어 낸 방식으로 이어진다. 재결합한 가족, 학교와 대학, 은행과 기업, 흑인 언론, 여성 클럽, 그리고 <b>뉴 니그로 운동</b>과 <b>할렘 르네상스</b>의 문화적 개화다. 단원은 남부를 떠난 <b>대이동</b>, 카리브해 이민자, 그리고 아프리카계 미국인 역사에서 가장 큰 범아프리카 운동이었던 마커스 가비의 <b>만국흑인지위향상협회</b>로 끝난다.</p>
      <p>하나의 흐름이 이 모든 것을 관통한다. 아프리카계 미국인들이 어떻게 나아갈지를 서로 토론하는 것이다. 산업 교육이냐 교양 교육이냐, 경제적 자조냐 지금 당장의 정치적 권리냐, 남부에 머무느냐 떠나느냐, 미국에 집을 짓느냐 아프리카를 바라보느냐.</p>
      <p>그림은 그 이동의 지도다. 옛 남부 연합(회색)과 시카고, 디트로이트, 뉴욕, 필라델피아로 북행하는 남부의 흑인들(<span style="color:var(--red)">빨강</span>)이 있고, 이들이 늘어날수록 흑인 거주 지구가 커진다. 카리브해 이민자(<span style="color:var(--blue)">파랑</span>)는 뉴욕과 플로리다에 도착한다.</p>
      <table class="data">
        <tr><th>주제</th><th></th></tr>
        <tr><td>3.1</td><td>재건 수정헌법</td></tr>
        <tr><td>3.2–3.3</td><td>흑인 가족의 재결합과 해방노예국, 흑인법전, 토지와 노동</td></tr>
        <tr><td>3.4–3.6</td><td>재건의 패배, 투표권 박탈과 짐 크로, 백인 우월주의 폭력과 붉은 여름</td></tr>
        <tr><td>3.7–3.8</td><td>컬러 라인과 이중 의식, 향상 이데올로기와 흑인 여성의 리더십</td></tr>
        <tr><td>3.9–3.10</td><td>흑인 조직과 기관, HBCU와 흑인 그리스 문자 단체</td></tr>
        <tr><td>3.11–3.14</td><td>뉴 니그로 운동과 할렘 르네상스, 사진, 시 속의 아프리카, 음악, 연극, 영화</td></tr>
        <tr><td>3.15</td><td>흑인 역사 교육과 아프리카계 미국인학</td></tr>
        <tr><td>3.16–3.17</td><td>대이동, 아프리카계 카리브해 이민</td></tr>
        <tr><td>3.18</td><td>만국흑인지위향상협회</td></tr>
      </table>
      <p>3단원은 AP 시험의 ${M.UNIT.weight}를 차지한다.</p>`,
    cam: { target: [US[0] + 1.2, 0, US[2] + 0.6], az: 0, el: 62, dist: 30 }, lit: 'migrants', look: { unia: 0 }, scene: 'migr',
    fig: "대이주",
  },
  {
    kicker: '3.1', title: "재건 수정헌법", sub: "시민권, 법의 평등한 보호, 투표권",
    body: `
      <p class="lede">재건기(1865–1877년) 동안 연방 정부는 남부 연합 주들을 연방에 복귀시키고, 자유인과 해방된 아프리카계 미국인의 권리를 확립하고 보호하려 했다. 헌법 수정 조항 세 개가 자유와 시민권이 무엇을 뜻하는지를 가장 크게 규정했다.</p>
      <table class="data">
        <tr><th>수정 조항</th><th>한 일</th></tr>
        <tr><td>${A('xiii').n}(${A('xiii').y})</td><td>노예제와 비자발적 노역을 폐지했다. 단, <i>범죄에 대한 처벌은 예외</i></td></tr>
        <tr><td>${A('xiv').n}(${A('xiv').y})</td><td>출생에 따른 시민권과 법의 평등한 보호, <i>Dred Scott v. Sandford</i>(1857년) 판결을 뒤집었다</td></tr>
        <tr><td>${A('xv').n}(${A('xv').y})</td><td>“on account of race, color, or previous condition of servitude”(인종, 피부색, 또는 과거의 예속 상태를 이유로) 투표권을 거부할 수 없다: 흑인 남성의 투표권</td></tr>
      </table>
      <blockquote>“${A('xiv').text}”<br>— 수정헌법 제14조, 제1항</blockquote>
      <p>수정헌법 제13조의 예외는 곧바로 효력을 냈다. 남부 주들은 부랑죄와 경범죄 체포를 이용해 흑인 남성을 다시 무급 노동으로 몰아넣었다(3.3). 제15조는 성별을 언급하지 않아 투표권을 흑인 남성에게만 주었고, 일부 백인과 흑인 여성 참정권 운동가들은 여성도 포함해야 한다고 주장했다.</p>
      <p><b>정치 속의 흑인 남성.</b> 투표권을 얻은 수천 명의 아프리카계 미국인, 그중 다수는 이전에 노예였던 사람들이 남부 정치에 참여했는데, 이는 그 시대의 가장 중요한 특징 가운데 하나였다. 거의 ${n(M.CONGRESS.officeholders)}명이 지방 관직에서 미국 상원까지 공직에 올랐다. 아프리카계와 원주민 혈통인 미시시피의 <b>${LM('revels').name}</b>는 ${yr(LM('revels').a)}에 아프리카계 미국인 최초의 연방 의원이 되었고, 노예로 태어난 사우스캐롤라이나의 <b>${LM('rainey').name}</b>는 하원 최초의 흑인이었다. 역시 노예로 태어난 <b>${LM('bruce').name}</b>는 상원의원 임기를 온전히 채우도록 선출된 최초의 인물이었다(${yr(LM('bruce').a)}–${yr(LM('bruce').b)}). <b>${LM('lynch').name}</b>는 미시시피 주 하원의 첫 흑인 의장이었고, <b>${LM('rapier').name}</b>는 앨라배마 최초의 흑인 소유 신문을 창간했다. 이 다섯 명은 이들을 기리려고 만든 1880년대 초의 판화 초상에 함께 나온다.</p>
      <p>이 권리들은 유지되지 못했다. 1870년부터 1901년까지 ${M.CONGRESS.n1870_1901}명의 아프리카계 미국인이 연방 의회에서 일했고, 노스캐롤라이나의 ${LM('white').name}가 ${M.CONGRESS.gap[0]} 떠난 뒤로는, 대이동이 채운 북부 선거구에서 선출된 시카고의 ${LM('depriest').name}가 ${M.CONGRESS.gap[1]} 의석에 앉기 전까지 한 명도 없었다. 아프리카계 미국인은 1960년대에 1870년대에 얻은 권리를 되찾으려고 다시 싸워야 했다.</p>
      <p>그림은 ${M.AM.from}부터 ${M.AM.to - 1}까지의 띠다. 연도가 다다를 때마다 수정 조항이 일어서고, 각 의원의 임기는 <span style="color:var(--red)">빨강</span> 막대로 자라나며, 회색 판은 긴 공백이다.</p>`,
    cam: { target: [ST.amend - 0.9, 0.4, 1.2], az: 0, el: 52, dist: 46 }, lit: 'amendments', look: { unia: 0 }, scene: 'amend',
    fig: "얻은 권리와 긴 공백",
  },
  {
    kicker: '3.2–3.3', title: "가족, 토지, 노동", sub: "해방노예국, 흑인법전, 소작제",
    body: `
      <p class="lede">노예제는 가족을 갈라놓았다. 친척은 팔려 가고 옮겨졌으며, 이름은 노예 주인이 바꿨다. 자유는 무엇보다 먼저 서로를 찾는 것을 뜻했다.</p>
      <p><b>가족의 재결합.</b> 해방된 사람들은 수백 마일을 걸었고, 입소문으로 수소문했으며, 아프리카 감리교 감독교회의 <i>The Christian Recorder</i> 같은 흑인 신문에 잃어버린 자녀, 부모, 배우자를 이름과 노예 주인, 팔려 간 곳으로 설명하는 광고를 실었다. 노예제 아래의 결혼은 법적 효력이 없었지만 많은 부부가 “jumped the broom”(빗자루를 뛰어넘는 의식을 치름)했다. 이제 수천 명이 법적으로 결혼했고 많은 이가 자유인으로서 새 이름을 취했다. 지금도 이어지는 가족 모임의 전통은 이 찾기에서 자라났다.</p>
      <p><b>해방노예국</b>(난민, 해방노예, 버려진 토지국)은 ${M.BUREAU.act} 의회가 만들어 ${M.BUREAU.closed}에 폐쇄되었으며, 버려지거나 몰수된 토지를 관리했지만 주된 일은 해방된 사람들이 시민이 되도록 돕는 것이었다. 식량과 의복, 합법적인 결혼, 친족 찾기 지원, 노동 계약, 그리고 무엇보다 학교였다. 하워드 대학교는 그 국장 올리버 O. 하워드 장군의 이름을 땄다.</p>
      <p><b>사십 에이커.</b> ${M.SHERMAN.y} 1월 윌리엄 T. 셔먼 장군의 <b>특별 야전 명령 15호</b>는 사우스캐롤라이나에서 플로리다까지 해안 토지 약 ${n(M.SHERMAN.acres)}에이커를 ${M.SHERMAN.plot}에이커 구획으로 해방된 가족들에게 떼어 두었고, 약 ${n(M.SHERMAN.settled)}명이 그곳에 정착했다. 앤드루 존슨 대통령은 같은 해 이 명령을 철회했다. 땅은 옛 소유주나 북부 투자자에게 돌아갔고, 가족들은 쫓겨나거나 노동 계약으로 내몰렸다.</p>
      <p><b>흑인법전.</b> ${M.BLACKCODES[0]}과 ${M.BLACKCODES[1]}에 대통령 재건 시기에 남부 입법부들은 노예법의 통제를 상당 부분 되살린 흑인법전을 통과시켰다. 아프리카계 미국인이 재산을 소유하거나 임차할 수 있는 곳을 제한했고, 낮은 임금으로 연간 노동 계약에 서명하도록 요구했으며, 계약이 없는 이를 “vagrants”(부랑자)로 벌금을 매기거나 투옥했고, 법원이 부모의 동의 없이 흑인 아동을 무급 “apprenticeships”(견습)에 묶을 수 있게 했다.</p>
      <p><b>소작제와 작물 저당.</b> 땅이 없던 대부분의 해방민은 남의 땅을 경작했다. 지주는 땅, 오두막, 도구를 제공했고, 소작인은 흔히 절반에 이르는 수확물의 큰 몫으로 지불했다. 상인은 다가올 수확을 담보로 높은 이자에 식량과 물품을 외상으로 “furnished”(공급했다)(<b>작물 저당</b>). 수확이 청구서를 갚지 못하면 빚은 다음 해로 넘어갔다. 그림의 가상의 해에는 ${M.CROP.bales}포대를 $${M.CROP.price}에 팔아 $${M.cropValue}가 되고, 절반은 지주에게 가며, 가족의 몫 $${M.cropperGets}는 $${M.CROP.bill} 청구서에 $${M.carried} 모자라 이듬해를 빚으로 시작하고, 그다음 해도 마찬가지다. 가난한 백인 농민도 같은 제도에 붙들렸다.</p>
      <p><b>죄수 임대</b>가 덫을 닫았다. 남부 주들은 주로 빚이나 허위 혐의, 경범죄로 투옥된 흑인 남성인 죄수를 농장주, 광산, 철도에 임대했고, 이들은 수정헌법 제13조의 예외가 허용한 방식으로 노예제와 비슷한 조건에서 임금 없이 일했다.</p>`,
    cam: { target: [ST.labor + 0.4, 0.3, 0.2], az: 0, el: 44, dist: 31 }, lit: 'cycle', look: { unia: 0 }, scene: 'labor',
    fig: "사십 에이커와 빚의 고리",
  },
  {
    kicker: '3.4–3.6', title: "밑바닥 시기", sub: "패배한 재건, 짐 크로, 폭도",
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
    fig: "명부에서 지워진 유권자",
  },
  {
    kicker: '3.7–3.8', title: "컬러 라인과 오르면서 끌어올리기", sub: "이중 의식과 향상을 둘러싼 논쟁",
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
    fig: "베일과 올라가는 두 길",
  },
  {
    kicker: '3.9–3.10', title: "흑인 기관", sub: "교회, 언론, 사업, HBCU, 그리스 문자 단체",
    body: `
      <p class="lede">미국 생활의 많은 부문에서 배제된 아프리카계 미국인은 자신들의 공동체를 섬기고, 지도자를 길러 내고, 훗날 운동의 토대가 된 자신들의 기관을 세웠다.</p>
      <p><b>교회.</b> ${M.INST[0].y}에 세워진 아프리카 감리교 감독교회는 미국 최초의 흑인 기독교 교단이었고, 재건기 뒤 흑인 교회의 수는 급격히 늘었다. 교회는 예배, 조직 활동, 문화적 표현을 위한 안전한 공간이었고 활동가, 음악가, 정치 지도자를 길러 내는 학교였다.</p>
      <p><b>언론.</b> <i>Freedom’s Journal</i>(1827년)에서 <i>Chicago Defender</i>(1905년)와 <i>Pittsburgh Courier</i>(1907년)에 이르기까지 흑인 신문은 지역과 전국 소식을 전하고, 공동체의 삶을 기록하고, 차별에 항의했다.</p>
      <p><b>사업.</b> 흑인 소유의 은행, 보험 회사, 가게는 다른 곳에서 거절당한 고객을 받았다. 내슈빌의 원 센트 저축은행(${M.INST[9].y}, 나중에 시티즌스 저축신탁은행)은 미국에서 계속 운영 중인 가장 오래된 흑인 소유 은행이다. 해방된 부모에게서 태어난 <b>마담 C.J. 워커</b>는 흑인 여성을 위한 헤어 및 미용 제품 사업을 일으켜 훈련받은 수천 명의 판매원으로 팔았고, 미국 최초의 자수성가한 여성 백만장자가 되어 흑인 학교와 대의에 기부했다.</p>
      <p><b>HBCU.</b> 백인 대학에서 배제된 아프리카계 미국인과 동맹자들은 자신들의 대학을 세웠고, 대부분 남북전쟁 뒤였다. 최초의 대학인 유색인 청년 연구소(지금의 체이니 대학교)는 1837년에 문을 열었고, AME 지도자들이 세운 <b>윌버포스</b>(오하이오, 1856년)는 아프리카계 미국인이 소유하고 운영한 첫 대학이었다. 초기 HBCU 다수는 백인 자선가와 선교 단체가 세웠다. <b>제2차 모릴법</b>(${M.MORRILL.y})은 주들이 토지 불하 대학 입학에서 인종이 요인이 아님을 보이거나 흑인 학생을 위한 별도 대학을 세우도록 요구했고, ${M.MORRILL.hbcus}곳이 세워졌다. HBCU는 두 가지 모델을 따랐다. <b>피스크</b>처럼 교양 교육, <b>터스키기</b>처럼 직업 산업 훈련이다. 1960년대까지 흑인 대학생 대부분을 가르쳤고, 지금도 미국 대학의 약 ${pct(M.HBCU_SHARE.colleges)}에 불과하지만 흑인 연방 의원의 약 ${pct(M.HBCU_SHARE.congress)}와 흑인 판사의 ${pct(M.HBCU_SHARE.judges)}가 졸업생이다.</p>
      <p>피스크의 학생 합창단 <b>피스크 주빌리 싱어스</b>는 1871년부터 미국과 유럽을 순회하며 학교를 위한 기금을 모으고 영가를 세계에 알렸다. 터스키기에서는 식물학자 <b>조지 워싱턴 카버</b>가 농민들에게 윤작과 땅콩과 고구마의 새로운 쓰임새를 가르쳤다.</p>
      <p><b>흑인 그리스 문자 단체</b>는 1906년 코넬 대학교의 알파 파이 알파와 1908년 하워드 대학교의 최초 여학생 클럽 알파 카파 알파로 시작되었으며, HBCU와 백인 대학 모두에서 성장해 학문, 리더십, 평생의 지역 봉사를 서약했다.</p>
      <p>그림은 ${M.IN.from}부터 ${M.IN.to}까지의 띠다. 교회, 학교, 인쇄소, 은행, 클럽 등 각 기관은 해당 연도가 되면 솟아오른다.</p>`,
    cam: { target: [ST.inst - 0.4, 0.4, -2.4], az: 0, el: 58, dist: 54 }, lit: 'schools', look: { unia: 0 }, scene: 'inst',
    fig: "기관 세우기",
  },
  {
    kicker: '3.11–3.14', title: "뉴 니그로와 할렘 르네상스", sub: "글, 그림, 음악, 무대로 스스로를 규정하기",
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
    fig: "할렘의 네 가지 예술",
  },
  {
    kicker: '3.15', title: "흑인 역사 교육과 아프리카계 미국인학", sub: "자신에게 과거가 없다는 말을 거부한 사람들",
    body: `
      <p class="lede">American schools taught, by what they left out, that Black people had made no meaningful contribution to civilization. New Negro writers, artists and teachers set out to prove otherwise, and to teach Black students their own history.</p>
      <p>The Black intellectual tradition is two centuries older than African American Studies as a college field (the late 1960s). It grew from activists, teachers, writers and archivists who documented Black life: the <b>African Free School</b> of New York (${M.SHELF[0].y}), which educated the children of enslaved and free Black New Yorkers and trained early abolitionists; <b>W.E.B. Du Bois</b>, whose <i>The Philadelphia Negro</i> (${M.SHELF[1].y}) was among the first sociological studies of African Americans; the anthropologist <b>Zora Neale Hurston</b>, who recorded Black folklore and speech in <i>Mules and Men</i> (1935).</p>
      <p><b>Carter G. Woodson</b>, the son of formerly enslaved parents and a Harvard Ph.D., founded the Association for the Study of Negro Life and History in ${M.SHELF[2].y} (today the Association for the Study of African American Life and History) and the <i>Journal of Negro History</i> in ${M.SHELF[3].y}, and launched <b>Negro History Week</b> in February 1926, the week of Lincoln’s and Douglass’s birthdays. It grew into <b>Black History Month</b>, recognized nationally in ${M.SHELF[8].y}. In <i>The Mis-Education of the Negro</i> (1933) he argued that schooling that taught Black students to despise their own past served their oppression; one line is often quoted: “When you control a man’s thinking you do not have to worry about his actions.”</p>
      <p><b>Arturo Schomburg</b>, a Black Puerto Rican bibliophile, collected books, manuscripts and art of the African diaspora, among them letters of Toussaint Louverture, poems by Phillis Wheatley and newspapers published by Frederick Douglass. The New York Public Library acquired the collection in 1926; it became the Schomburg Center for Research in Black Culture. His essay in Locke’s <i>The New Negro</i> begins:</p>
      <!-- Arturo A. Schomburg, "The Negro Digs Up His Past," in Alain Locke, ed., The New Negro (1925): https://archive.org/details/the-new-negro -->
      <blockquote>“The American Negro must remake his past in order to make his future.”<br>— Arturo A. Schomburg, 1925</blockquote>
      <p>The figure is a shelf filling from ${M.SH.from} to ${M.SH.to}: the <span style="color:var(--red)">red</span> volumes are the landmarks on the strip below, the rest the many works of lesser-known teachers and scholars.</p>`,
    cam: { target: [ST.school, 0.6, 0.6], az: 0, el: 44, dist: 34 }, lit: 'shelf', look: { unia: 0 }, scene: 'school',
    fig: "다시 써 넣은 역사",
  },
  {
    kicker: '3.16–3.17', title: "대이동과 아프리카계 카리브해 이민", sub: "농촌 남부에서 도시로, 섬에서 뉴욕으로",
    body: `
      <p class="lede">1910년대부터 1970년대까지 약 ${M.MIG.total / 1e6}백만 명의 아프리카계 미국인이 남부를 떠나 북부, 중서부, 서부의 도시로 갔으며, 이는 미국 역사에서 가장 큰 국내 이주 가운데 하나였다.</p>
      <p><b>떠난 이유.</b> <i>밀어내는 힘</i>: 짐 크로, 투표권 박탈, 린치, 홍수와 상한 작물, 목화밭을 갉아먹은 목화바구미로 더 나빠진 소작의 가난. <i>끌어당기는 힘</i>: 두 번의 세계 대전 동안 유럽 이민이 끊기고 전쟁 주문이 늘면서 노동력이 부족해져 열린 공장 일자리, 가족의 안전. 철도가 이동을 가능하게 했고 흑인 언론, 특히 <i>Chicago Defender</i>는 이를 부추기며 열차 시간표와 일자리 공고를 싣고 북부의 생활을 보도했다. 남부의 고용주들은 저임금 노동력을 잃는 데 저항해 때로 역에서 이주민을 체포하게 했다.</p>
      <table class="data">
        <tr><th>도시</th><th>흑인 인구, 1910년</th><th>1930년</th><th>증가</th></tr>
        ${M.CITIES.map(c => `<tr><td>${c.name}</td><td>${n(c.p1910)}</td><td>${n(c.p1930)}</td><td>×${grow(c)}</td></tr>`).join('')}
      </table>
      <p>(미국 인구조사.) 남부에 사는 흑인 미국인의 비율은 ${M.SOUTH_SHARE[0][0]} ${M.SOUTH_SHARE[0][1]}%에서 ${M.SOUTH_SHARE[4][0]} ${M.SOUTH_SHARE[4][1]}%로, ${M.SOUTH_SHARE[7][0]} ${M.SOUTH_SHARE[7][1]}%로 줄었다(그래프). 농촌 민족이 도시 민족이 되었다.</p>
      <p><b>달라진 것.</b> 이주민들은 남부의 음식, 음악, 예배, 말씨를 뉴욕, 시카고, 피츠버그, 디트로이트, 로스앤젤레스로 가져가 전국에 걸친 공통의 흑인 문화를 만들었다. 블루스는 전기화되었고 재즈가 퍼졌다. 이들은 일자리와 주거에서 차별을 만났고 인종 긴장이 높아졌다. 1910년 뉴욕에서 인종 혼합 조직으로 세워진 <b>전미도시연맹</b>은 새로 온 사람들이 집과 일자리를 찾도록 도왔고, 1941년 A. 필립 랜돌프가 계획한 워싱턴 행진을 지지하게 된다. 북부의 흑인 유권자들은 자신들의 대표를 뽑기 시작했다. ${M.CONGRESS.gap[1]} ${LM('depriest').name}다. 제이컵 로런스의 60점 연작 <i>Migration Series</i>(1940–1941년)는 이 이야기를 그림으로 들려주었다.</p>
      <p><b>아프리카계 카리브해 이민.</b> ${M.CARIB.from}과 ${M.CARIB.to} 사이에 카리브해 출신 흑인 이민자 ${n(M.CARIB.n)}명이 넘게 도착했고, 대부분 뉴욕과 플로리다로 왔다. 제1차 세계대전 동안 카리브해 경제가 쇠퇴하며 밀려났고, 미국이 이 지역에서 힘을 넓히면서(파나마 운하, 아이티와 도미니카 공화국 점령) 일, 교육, 정치에 끌렸다. 많은 이는 가톨릭, 성공회, 감독교회 신자였고 일부는 스페인어권이나 프랑스어권 섬에서 와서 종교와 언어의 다양성을 더했다. 이들의 도착은 아프리카계 미국인과의 긴장과 새로운 흑인 문화의 혼합을 가져왔다. 클로드 매케이(자메이카), 아르투로 숀버그(푸에르토리코), 마커스 가비(자메이카) 같은 카리브해 지식인들은 흑인 사상을 급진화하는 데 이바지했다. 1924년 이민법은 이 흐름을 줄였다. “Restricted West Indian Immigration and the American Negro”(<i>Opportunity</i>, 1924년)에서 W.A. 도밍고는 서인도 제도 이민자들이 미국의 흑인 공동체를 강화했다고 주장했다.</p>`,
    cam: { target: [NE[0] - 1.0, 0.8, NE[2] - 1.6], az: 0, el: 46, dist: 44 }, lit: 'southshare', look: { unia: 0 }, scene: 'migr',
    fig: "철도를 타고 북쪽으로",
  },
  {
    kicker: '3.18', title: "만국흑인지위향상협회", sub: "“Africa for the Africans”",
    body: `
      <p class="lede">자메이카의 인쇄업자이자 조직가인 마커스 가비는 ${M.UNIA.founded} 킹스턴에서 만국흑인지위향상협회(UNIA)를 세웠고 ${M.UNIA.ny} 뉴욕으로 옮겼다. 몇 년 만에 이 단체는 아프리카계 미국인 역사에서 가장 큰 범아프리카 운동이 되었다.</p>
      <p>UNIA는 모든 아프리카계 사람들을 하나로 묶고자 했다. 미국, 카리브해, 중앙아메리카와 남아메리카, 아프리카 전역에 지부가 있었고(핀), ${M.UNIA.negroWorld}에 창간되어 가비의 아내 에이미 애시우드 가비가 공동 창간한 신문 <i>Negro World</i>는 ${M.UNIA.countries}개국이 넘는 곳의 독자에게 닿았다. 인종 폭력과 차별에 시달리는 사람들에게 가비는 공유된 아프리카 유산에 대한 자부심과, 공장, 상점, 증기선 회사 같은 분리된 흑인 기관을 통한 자결을 설파했다. <b>블랙 스타 라인</b>(${M.UNIA.blackStar})은 교역과, 때가 되면 아프리카계 미국인을 “back to Africa”(아프리카로 돌아가게) 실어 나르려는 것이었다. 배는 카리브해와 중앙아메리카로 항해했지만 라이베리아에 정착하려는 계획은 끝내 실행되지 않았다(회색 항로). ${M.UNIA.convention} 매디슨 스퀘어 가든에서 열린 첫 국제 대회에서 UNIA는 세계 흑인 민족의 권리 선언과 지금도 전 세계에서 흑인 연대를 위해 게양되는 빨강, 검정, 초록 깃발을 채택했다. 구호 “Africa for the Africans”(아프리카는 아프리카인에게)는 흑인 해방을 디아스포라 전역에 걸친 식민주의와의 싸움으로 규정했고, 훗날 흑인 민족주의 운동의 본보기가 되었다.</p>
      <p><b>가비와 그의 비판자들.</b> 가비에게는 아프리카계 미국인 지도자 가운데 격렬한 반대자들이 있었다. W.E.B. 듀보이스와 NAACP는 미국에서의 통합과 완전한 시민권을 요구했고 그의 사업 방식을 의심했다. <i>The Messenger</i>의 A. 필립 랜돌프와 챈들러 오언은 “Garvey Must Go” 캠페인을 벌였고, 가비는 그들을 공격하는 한편 흑인 미국인이 떠나기를 바라는 인종 분리주의자들에게 구애했다. 블랙 스타 라인은 재정적으로 실패했고, 가비는 ${M.UNIA.convicted} 우편 사기로 유죄 판결을 받아 ${M.UNIA.prison} 투옥되었으며 ${M.UNIA.deported} 자메이카로 추방되었다. 역사가들은 이 운동의 실질적 실패와 지속적 성취를 지금도 저울질한다. 이 운동은 수백만 명에게 존엄과 세계적 아프리카 민족의 일원이라는 소속감을 주었다.</p>`,
    cam: { target: [ATL[0], 0, ATL[2] + 1.0], az: 0, el: 64, dist: 72 }, lit: 'unia', look: { unia: 1 }, scene: 'unia',
    fig: "범아프리카 운동",
  },
];

const strip = (y, list) => list.filter(e => e.y <= y);
export const PLATES = {
  strip31: { text: "1863년부터 1930년까지, 한 해에 눈금 하나. 수정 조항은 띠 위에, 의원들의 임기는 띠 앞에.", facts: s => [['year', `${yr(M.amYear(s.c))}`]] },
  amendments: { text: "수정헌법 제13조(1865년), 제14조(1868년), 제15조(1870년): 자유(범죄 처벌은 예외), 출생에 따른 시민권과 법의 평등한 보호, 인종과 무관한 투표권.", facts: () => M.AMEND.map(a => [`${a.n} (${a.y})`, a.short]) },
  lawmakers: { text: `흑인 연방 의원 일곱 명, 막대 하나가 한 임기: CED의 판화 초상 속 다섯 명(리벨스, 레이니, 래피어, 린치, 브루스), 1929년까지 마지막이었던 조지 H. 화이트, 북부에서 처음 선출된 오스카 드 프리스트. ${M.CONGRESS.n1870_1901}명이 1870년부터 1901년까지 일했다.`, facts: s => { const y = M.amYear(s.c), on = M.sitting(y); return [['year', `${yr(y)}`], ['sitting', on.length ? on.map(l => l.name).join(', ') : '—']]; } },
  gap: { text: "1901년부터 1929년까지 연방 의회에 아프리카계 미국인은 한 명도 없었다. 투표권 박탈로 이들을 뽑던 남부 선거구가 텅 비었다.", facts: () => [['from', `${M.CONGRESS.gap[0]}`], ['to', `${M.CONGRESS.gap[1]}`]] },
  sherman: { text: "특별 야전 명령 15호(1865년 1월)는 사우스캐롤라이나에서 플로리다까지 해안 토지를 40에이커 구획으로 해방된 가족들에게 떼어 두었다. 존슨 대통령이 이를 철회했고, 땅은 옛 소유주에게 돌아갔다.", facts: () => [['acres', n(M.SHERMAN.acres)], ['plots', `${M.SHERMAN.plot} acres`], ['settled', `약 ${n(M.SHERMAN.settled)}명`]] },
  cycle: { text: "작물 저당이 붙은 소작제, 가상의 가족: 지주에게서 땅과 오두막, 상인에게서 외상으로 물품, 결산일에 수확의 절반은 지주에게, 나머지는 청구액에. 갚지 못한 몫은 다음 해로 넘어간다.", facts: s => [['crop', `$${M.cropValue}`], ["가족의 절반", `$${M.cropperGets}`], ['bill', `$${M.CROP.bill}`], ["지금 갚을 빚", `$${M.debtNow(s.c)}`]] },
  bureau: { text: "해방노예국(1865–1872년): 식량과 의복, 합법적인 결혼, 친족 찾기 지원, 노동 계약, 학교. 가족들은 걸어서, 그리고 흑인 신문의 광고로 서로를 찾았다.", facts: () => [['created', `${M.BUREAU.act}`], ['closed', `${M.BUREAU.closed}`]] },
  louisiana: { text: `${M.LA_CONST} 헌법 전후 루이지애나의 등록한 흑인 유권자. 이 헌법에는 문해력 및 재산 시험, 인두세, 조부 조항이 있었다(우드워드, 주 보고서 인용).`, facts: s => [...M.shown(s.c).map(([y, v]) => [`${y}`, n(v)]), ["감소, 1896–1904년", pct(M.laFall)]] },
  coach: { text: "법으로 나뉜 기차 객차. 루이지애나의 분리 객차법(1890년)은 Plessy v. Ferguson(1896년)에서 인정되었다. “separate but equal”(분리하되 평등), 실제로는 분리되고 불평등했다.", facts: () => [['decided', `${M.PLESSY.y}`], ["뒤집히기 시작함", `${M.PLESSY.brown}, Brown v. Board`]] },
  greenwood: { text: "털사의 번영하던 흑인 지구 그린우드는 1921년 5월 31일–6월 1일 백인 폭도에게 불탔고 주민들이 다시 세웠다. 여기서 건물 하나는 50채를 나타낸다.", facts: () => [['destroyed', `${n(M.TULSA.homes)}채가 넘는 주택과 사업체`]] },
  veil: { text: "베일: 아프리카계 미국인을 미국 생활에 온전히 참여하지 못하게 갈라놓은 컬러 라인에 대한, 그리고 스스로를 “through the eyes of others”(타인의 눈으로) 바라보는 이중 의식에 대한 듀보이스의 이미지.", facts: () => [["The Souls of Black Folk", `${M.SOULS}`], ["“We Wear the Mask”", `${M.MASK}`]] },
  washington: { text: "부커 T. 워싱턴: 산업 교육, 노동, 재산이 먼저, 정치적·사회적 평등은 그 뒤에. 1895년 애틀랜타 박람회 연설.", facts: () => [['base', "터스키기 대학"], ['strategy', M.UPLIFT[0].how]] },
  dubois: { text: "W.E.B. 듀보이스: 교양 교육과 “Talented Tenth”(재능 있는 10분의 1), 지금 당장의 투표권과 시민권. 1903년 The Souls of Black Folk, 1905년 나이아가라 운동.", facts: () => [['strategy', M.UPLIFT[1].how], ["나이아가라 운동", `${M.NIAGARA}`]] },
  clubs: { text: "전미유색인여성협회(1896년), “Lifting as We Climb”(오르면서 끌어올린다): 학교, 유치원, 가정을 세우고 투표권을 요구한 클럽 여성들.", facts: () => [['founded', `${M.NACW}`], ["초대 회장", "Mary Church Terrell"]] },
  strip39: { text: "1810년부터 1915년까지: 각 기관은 세워진 해에 솟아오른다.", facts: s => { const y = M.inYear(s.c), e = M.instNow(y); return [['year', `${yr(y)}`], ['latest', e ? `${e.short}, ${e.y}` : '—']]; } },
  churches: { text: "최초의 흑인 교단인 AME 교회(1816년)와 재건기 뒤 대거 세워진 교회들: 예배, 조직 활동, 리더십의 장소.", facts: () => [['founded', "1816년, 필라델피아"]] },
  schools: { text: "유색인 청년 연구소(1837년)와 윌버포스(1856년)에서 피스크, 하워드, 터스키기, 제2차 모릴법(1890년)의 토지 불하 대학에 이르는 HBCU.", facts: s => strip(M.inYear(s.c), M.INST.filter(e => e.kind === 'school')).map(e => [e.short, `${e.y}`]) },
  press: { text: "흑인 언론: Freedom’s Journal(1827년), Chicago Defender(1905년) 등 많은 신문, 흑인 독자를 위한 소식과 항의.", facts: () => M.INST.filter(e => e.kind === 'press').map(e => [e.short, `${e.y}`]) },
  business: { text: "흑인 사업: 원 센트 저축은행(1904년, 지금의 시티즌스 저축신탁은행), 계속 운영 중인 가장 오래된 흑인 소유 은행. 마담 C.J. 워커의 미용 제품.", facts: () => [['bank', "1904, Nashville"], ["걷는 사람", "1906년부터"]] },
  orgs: { text: "클럽과 단체: 전미유색인여성협회, 최초의 흑인 그리스 문자 단체, NAACP, 전미도시연맹.", facts: () => M.INST.filter(e => e.kind === 'club').map(e => [e.short, `${e.y}`]) },
  harlem: { text: "1920년대의 할렘: 남부와 카리브해에서 온 이주민으로 가득 찬 뉴 니그로 운동의 수도.", facts: () => [["뉴 니그로", `${M.HARLEM.locke}`]] },
  words: { text: "문학: 앨런 로크의 The New Negro(1925년), 랭스턴 휴스, 카운티 컬런, 그웬덜린 베넷, 클로드 매케이의 시, 조라 닐 허스턴의 소설과 민속.", facts: () => [["뉴 니그로", `${M.HARLEM.locke}`], ["“The Negro Speaks of Rivers”", `${M.HARLEM.rivers}`]] },
  photo: { text: "사진: 제임스 반 데르 지의 할렘 초상, 일상 속 흑인의 존엄과 세련됨, 짐 크로를 정당화하는 데 쓰인 희화화에 대한 응답.", facts: () => [["“Garveyite Family, Harlem”", '1924']] },
  music: { text: "음악: 노예제와 농촌 남부에서 나온 블루스, 뉴올리언스에서 나온 재즈. 둘 다 대이동으로 북쪽에, 음반과 라디오로 전국에 퍼졌다.", facts: () => [["“Crazy Blues”", `${M.HARLEM.crazy}`], ["코튼 클럽의 엘링턴", `from ${M.HARLEM.ellington}`]] },
  stage: { text: "무대와 영화: 카바레, 브로드웨이, 할리우드의 흑인 배우 뮤지컬, 캐서린 던햄의 무용단, 에설 워터스.", facts: () => [["Cabin in the Sky", `${M.HARLEM.cabin}(무대), ${M.HARLEM.cabinFilm}(영화)`]] },
  strip315: { text: "1780년부터 1980년까지: 흑인 역사 교육의 이정표.", facts: s => { const y = M.shYear(s.c), e = M.shelfNow(y); return [['year', `${yr(y)}`], ['latest', e ? `${e.short}, ${e.y}` : '—']]; } },
  shelf: { text: "두 세기에 걸쳐 채워지는 흑인 역사와 학문의 책장: 빨간 책은 이정표이고, 나머지는 덜 알려진 많은 교사와 학자의 작업이다.", facts: () => [["흑인 역사 주간", '1926'], ["흑인 역사의 달", `${M.SHELF[8].y}`]] },
  migrants: { text: `대이동: 약 ${M.MIG.total / 1e6}백만 명의 아프리카계 미국인이 1910년대–1970년대에 남부를 떠나 북부, 중서부, 서부의 도시로 갔고, 대부분 기차를 탔다. 각 도시의 흑인 거주 지구는 인구와 함께 커진다(미국 인구조사, 1910–1930년).`, facts: s => M.CITIES.map(c => [c.name, `${n(c.p1910)} → ${n(c.p1930)}`]) },
  south: { text: "옛 남부 연합: 짐 크로, 투표권 박탈, 소작제, 목화바구미, 폭도. 밀어내는 힘.", facts: () => [["남부에, 1910년", `${M.SOUTH_SHARE[1][1]}%`], ['1970', `${M.SOUTH_SHARE[7][1]}%`]] },
  caribbean: { text: `카리브해 출신 흑인 이민자: ${M.CARIB.from}–${M.CARIB.to} 사이에 ${n(M.CARIB.n)}명이 넘게 도착했고, 대부분 뉴욕과 플로리다로 왔다.`, facts: () => [['from', "자메이카, 바베이도스, 트리니다드, 쿠바, 푸에르토리코 등"], ['to', "뉴욕, 플로리다"]] },
  southshare: { text: "전체 흑인 미국인 가운데 남부에 사는 비율, 인구조사별(인구조사국). 1910년 이전에는 천천히, 제1차 세계대전과 1920년대에는 더 빠르게, 1940년 이후에는 가장 빠르게 줄었다.", facts: s => { const y = M.mgYear(s.c); return [['year', `${yr(y)}`], ["남부에", `${M.southShare(y).toFixed(1)}%`]]; } },
  unia: { text: "대서양 세계에 걸친 UNIA의 지부: 미국, 카리브해, 중앙아메리카, 캐나다, 영국, 서아프리카와 남아프리카.", facts: () => [['founded', `Kingston, ${M.UNIA.founded}`], ["Negro World", `${M.UNIA.countries}개국이 넘는 곳`]] },
  blackstar: { text: "블랙 스타 라인(1919년): 배는 뉴욕, 카리브해, 중앙아메리카 사이를 항해했다. 아프리카계 미국인을 라이베리아에 정착시키려는 계획은 끝내 실행되지 않았고 이 회사는 1922년까지 파산했다.", facts: () => [['founded', `${M.UNIA.blackStar}`], ["가비 추방", `${M.UNIA.deported}`]] },
};
