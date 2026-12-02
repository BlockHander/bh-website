// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, EP, NP } from './world.js';

const k = n => n.toLocaleString('en-US');
const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;

export const PAGES = [
  {
    kicker: "第 3 章", title: "美国独立战争", sub: '1775–1783',
    body: `
      <p class="lede">1776 年,殖民地宣布自己是自由独立的州。要让这成为事实,还要再打七年仗。</p>
      <p>图里的就是<b>《独立宣言》</b>。红色的第一部分讲了关于政府的一些想法,美国人从那以后一直在争论它、引用它。蓝色的很长的中间部分,列出了殖民地居民对国王乔治三世的控诉。下面,签署者的名字一个个填上去。</p>
      <p>这一章从决定独立讲起,经过战争,一直讲到承认一个新国家的和平条约。</p>`,
    cam: { target: [ST.decl, 4.4, 0], az: 0, el: 6, dist: 44 }, lit: 'preamble', look: {}, scene: 'decl',
    fig: "《独立宣言》",
  },
  {
    kicker: '3.1', title: "《常识》和《独立宣言》", sub: "从抗议到独立,1776 年",
    body: `
      <p class="lede">列克星敦战役之后的一年里,大多数殖民地居民仍然希望和国王讲和。一本小册子帮助改变了他们的想法。</p>
      <p>托马斯·潘恩的<i>《常识》</i>在 ${M.DECL.cs} 出版。它用平实的话说,一个岛国去统治一块大陆,没有道理;国王只靠继承来统治,并没有统治的权利。人们在酒馆里把它大声朗读,到处都有卖。</p>
      <p>${M.DECL.lee},第二届大陆会议投票赞成独立。${M.DECL.adopted},会议通过了主要由<b>托马斯·杰斐逊</b>起草的《宣言》。其中最有名的一句话,说明了政府的目的:</p>
      <blockquote>“${M.TRUTHS}”</blockquote>
      <blockquote>“${M.CONSENT}”</blockquote>
      <p>这些想法来自启蒙运动,尤其是约翰·洛克:人有<b>天赋权利</b>;政府的存在是为了保护这些权利;政府的权力来自<b>被统治者的同意</b>;如果政府破坏人民的权利,人民可以改变它。有 ${M.DECL.signers} 名代表签了名,大多数在 ${M.DECL.signed} 签署。</p>
      <p>“all men are created equal”(人人生而平等)这句话当时还不适用于每个人。殖民地约五分之一的人是奴隶,妇女也没有选举权。但是后来的美国人,包括废奴主义者和争取妇女权利的改革者,用这同样的话来要求自己的权利。</p>`,
    cam: { target: [ST.decl, 5.2, 0], az: 0, el: 6, dist: 34 }, lit: 'preamble', look: {}, scene: 'decl',
    fig: "序言",
  },
  {
    kicker: '3.2', title: "爱国者和效忠派", sub: "一个分裂的民族",
    body: `
      <p class="lede">并不是每个殖民地居民都想要独立。这场革命也是美国人之间的一场内战。</p>
      <ul class="rules">
        <li><b>爱国者</b>支持独立。许多人是农民、工匠、商人和种植园主,他们不满英国的税收和控制。</li>
        <li><b>效忠派</b>仍然忠于国王。有些人是王室官员,或者和英国做生意的商人;也有人只是害怕战争和混乱。战争结束时,有数万人去了加拿大或英国。</li>
        <li>许多人保持<b>中立</b>,等着看谁会赢,有些人在军队来来去去时换了立场。</li>
      </ul>
      <p>其他美国人选择了看起来能给他们最多好处的一方。${M.SIDES.dunmore.split(', ')[1]},弗吉尼亚的王室总督邓莫尔勋爵答应,爱国者的奴隶如果加入英军,就能获得自由。战争期间,数以千计的奴隶逃到了英军防线。据估计,有 ${k(M.SIDES.blackPatriots)} 名黑人士兵,有自由人也有奴隶,在爱国者一方作战。大多数印第安人各民族站在英国一边,因为英国曾试图不让移民进入他们的土地。</p>
      <p>图只是一个示意,不是统计:没有人数过双方各有多少人。</p>`,
    cam: { target: [ST.people, 0.6, 0.4], az: 0, el: 30, dist: 46 }, lit: 'patriots', look: {}, scene: 'people',
    fig: "爱国者、效忠派和未决定的人",
  },
  {
    kicker: '3.3', title: "转动的点", sub: "特伦顿、萨拉托加、福吉谷和法国",
    body: `
      <p class="lede">英国的陆军和海军更强。爱国者必须避免输掉,一直撑到英国放弃。</p>
      <p>战争起初进行得不顺利。英国人在 1776 年占领了纽约,华盛顿的军队穿过新泽西撤退。然后,${M.TURN.trenton}的夜里,华盛顿渡过结冰的特拉华河,在<b>特伦顿</b>突袭了敌军,这是一次小小的胜利,让军队和它的希望都保住了。</p>
      <p>1777 年,一支从加拿大向南进军的英国军队在纽约州的<b>萨拉托加</b>被包围,在 ${M.TURN.saratoga} 投降。萨拉托加是<b>转折点</b>:它让法国相信美国人能赢。${M.TURN.france},法国和美国签订了同盟条约,派来了士兵、钱和海军。</p>
      <p>那年冬天,在宾夕法尼亚的<b>福吉谷</b>,约 ${k(M.TURN.valley.of)} 名士兵中有近 ${k(M.TURN.valley.died)} 人死于疾病和寒冷。普鲁士军官施托伊本男爵把幸存者训练成了一支训练更好的军队。</p>
      <p>红色图钉是爱国者的胜仗;蓝色图钉是英国的胜仗。</p>`,
    cam: { target: EP(-75.5, 40.5), az: 0, el: 58, dist: 46 }, lit: 'pwins', look: {}, scene: 'war',
    fig: "北方的战争,1775–1778 年",
  },
  {
    kicker: '3.4', title: "约克镇", sub: "南方的战争,以及爱国者为什么获胜",
    body: `
      <p class="lede">1778 年,英国把战争转向南方,希望那里的效忠派起来帮助它。</p>
      <p>英军占领了萨凡纳和查尔斯顿,在卡姆登获胜。但是爱国者的民兵在国王山获胜,大陆军在考彭斯获胜。英国将军康沃利斯进军弗吉尼亚,在海岸边的<b>约克敦</b>扎营,等待海军。</p>
      <p>法国舰队先到了,封锁了切萨皮克湾(深色的船)。华盛顿的军队和法国军队包围了约克敦。${M.YORK.date},康沃利斯带着约 ${k(M.YORK.surrendered)} 名士兵和水手投降。有些地方还在打仗,但是英国放弃了赢得这场战争的打算。</p>
      <table class="data"><tr><th>爱国者为什么获胜</th><th></th></tr>
        ${row("他们在家门口作战", "他们熟悉土地,而且每个地区都有民兵")}
        ${row('leadership', "华盛顿在失败中仍把军队团结在一起")}
        ${row("来自国外的帮助", "法国派来了军队、钱和海军;西班牙和荷兰也和英国作战")}
        ${row("有一个战斗的理由", "他们在保卫自己的家园和自己的理想")}
        ${row('distance', "英国得把士兵和物资运送 3,000 英里")}</table>`,
    cam: { target: EP(-79, 36), az: 0, el: 58, dist: 44 }, lit: 'fleet', look: {}, scene: 'war',
    fig: "南方的战争,1778–1781 年",
  },
  {
    kicker: '3.5', title: "《巴黎条约》,1783 年", sub: "地图上出现了一个新国家",
    body: `
      <p class="lede">和平条约在 ${M.PEACE.date} 于巴黎签订。</p>
      <p>英国承认美国是一个独立的国家。这个新国家西到<b>密西西比河</b>,北到英属加拿大,南到佛罗里达,佛罗里达被英国还给了西班牙。美国人赢得了在纽芬兰沿海捕鱼的权利,双方还答应偿还债务,并公平地对待效忠派。</p>
      <p>看地图:这个新国家比十三块殖民地大得多。看它从海岸向西一直填到河边。阿巴拉契亚山脉以西的大部分土地,仍然是印第安人各民族的家园,他们没有被邀请参加和谈。英国没有问过他们,就把他们的土地送了出去,移民很快涌向西部。</p>`,
    cam: { target: NP(-84, 39), az: 0, el: 58, dist: 74 }, lit: 'usa', look: {}, scene: 'treaty',
    fig: "1783 年之后的北美洲",
  },
  {
    kicker: '3.6', title: "谁得到了什么", sub: "妇女、非裔美国人和印第安各民族",
    body: `
      <p class="lede">这场革命是为了自由和平等而打的,但它并没有把这些带给每一个人。</p>
      <p>男人去打仗的时候,<b>妇女</b>经营农场和生意、筹款、制作物资,还跟着军队当厨师和护士;有几个人,比如黛博拉·桑普森,女扮男装去作战。1776 年,阿比盖尔·亚当斯给她丈夫、国会议员约翰写信说:</p>
      <blockquote>“${M.LADIES}”</blockquote>
      <p>新成立的各州没有给妇女选举权(新泽西曾让一些妇女投票,直到 1807 年)。</p>
      <p><b>非裔美国人</b>在双方都有人作战,希望得到自由。在北方,各州开始结束奴隶制:1777 年是佛蒙特,随后是宾夕法尼亚、马萨诸塞等州。在南方,奴隶制依然存在。</p>
      <p><b>印第安各民族</b>失去的最多。英国走了,他们面对的是一个渴望得到他们土地的新国家。</p>
      <p>尽管如此,革命的理念,即人人平等、政府的权力来自被统治者的同意,成了后来的美国人努力要让每个人都能享有的承诺。</p>`,
    cam: { target: [ST.people, 0.6, 0.4], az: 0, el: 30, dist: 46 }, lit: 'undecided', look: {}, scene: 'people',
    fig: "一个分裂的民族",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  decl: { text: "《独立宣言》:殖民地为什么和英国决裂。", facts: () => [['adopted', M.DECL.adopted], ["主要作者", "托马斯·杰斐逊"]] },
  preamble: { text: "序言:人人生而平等,拥有生命、自由和追求幸福的权利;政府的权力来自被统治者的同意。", facts: () => [["这些想法的来源", "启蒙运动,约翰·洛克"]] },
  grievances: { text: "控诉:国王的罪状清单,从未经同意的征税,到和平时期仍驻扎军队。", facts: () => [['charges', `${M.DECL.grievances}`]] },
  signers: { text: "签署者:第二届大陆会议上十三个州的代表。", facts: s => [["目前已签署", `${M.signed(s.c)} of ${M.DECL.signers}`], ["大多数人在这一天签署", M.DECL.signed]] },
  colonists: { text: "一个分裂的民族的示意图。没有人数过双方各有多少人。", facts: () => [] },
  patriots: { text: "爱国者:支持独立的殖民地居民。", facts: () => [["爱国者一方的黑人士兵", `about ${k(M.SIDES.blackPatriots)}`]] },
  undecided: { text: "中立者和未决定的人:许多人等着看谁会赢,有些人换了立场。", facts: () => [] },
  loyalists: { text: "效忠派:仍然忠于国王的殖民地居民。", facts: () => [["战后", "数万人离开"]] },
  seaboard: { text: "十三个州,大部分战斗发生的地方。", facts: s => [['date', M.monthOf(M.warYear(s.c))]] },
  pwins: { text: "爱国者(以及约克敦的法国人)的胜仗。", facts: s => [["到目前为止", `${M.wins(s.c, 'P')}`]] },
  bwins: { text: "英国的胜仗:英国占领了最大的城市,却守不住乡村。", facts: s => [["到目前为止", `${M.wins(s.c, 'B')}`]] },
  fleet: { text: "封锁切萨皮克湾、把康沃利斯困在约克敦的法国舰队。", facts: () => [['surrender', M.YORK.date]] },
  na: { text: "北美洲,做成纸质浮雕。", facts: () => [] },
  usa: { text: "1783 年的美国:从大西洋到密西西比河,从加拿大到佛罗里达。", facts: () => [["条约签订", M.PEACE.date]] },
  canada: { text: "英属北美:加拿大仍属英国,许多效忠派搬到了那里。", facts: () => [] },
  spainna: { text: "西属美洲:密西西比河以西的路易斯安那,以及被英国还给西班牙的佛罗里达。", facts: () => [] },
};
