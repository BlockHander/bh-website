// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const k = x => Math.round(x).toLocaleString('en-US');
const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const pc = (x, n = 0) => `${(100 * x).toFixed(n)}%`;
const S = Object.fromEntries(M.STORES.map(s => [s.key, s]));

export const PAGES = [
  {
    kicker: "第 6 章", title: "水、岩石与反馈", sub: "水如何塑造这颗行星,以及地球的各个系统如何反作用",
    body: `
      <p class="lede">地球的表面由四个相互作用的系统塑造:<b>岩石圈</b>的岩石、<b>水圈</b>的水、<b>大气圈</b>的空气和<b>生物圈</b>的生命。水把它们联系在一起。</p>
      <p>图中展示了一个小小的例子。水渗入岩石的裂缝。结冰时它膨胀,把裂缝撑得更宽;融化后,它渗得更深,再次结冰。经过许多个冬天,这种<b>冻裂作用</b>把巨石劈开,并在悬崖下堆成由碎岩石组成的斜坡。</p>
      <p>本章先讲使水如此特殊的性质,再跟随水去破碎岩石、搬运沉积物,并在海洋、空气、冰和地下之间循环,最后讲<b>反馈</b>:一个系统中的变化如何引发其他系统的变化,而这些变化又会放大或削弱最初的变化。</p>`,
    cam: { target: [ST.frost, 0.3, 0], az: 12, el: 12, dist: 33 }, lit: 'icewedge', look: {}, scene: 'frost',
    fig: "冻裂作用",
  },
  {
    kicker: '6.1', title: "水的特殊性质", sub: "为什么冰会浮起来,海洋又为何能稳定气候",
    body: `
      <p class="lede">水分子是弯曲的,氧端带微弱的负电,氢端带微弱的正电,所以水分子之间靠<b>氢键</b>相互吸引。水几乎所有特殊的表现都源于此。</p>
      <p><b>冰会浮起来。</b>大多数物质在固态时密度最大。水却在 4 °C 的液态时密度最大(见曲线)。结冰时,氢键把分子锁定成一种疏松的晶格,同样质量的水所占的空间多约 ${pc(M.EXPAND)}。冰(${M.ICE} g/cm³)漂浮时,在淡水中约有 ${pc(M.SUNK_FRESH)} 位于水面以下(在海水中约为 ${pc(M.SUNK_SEA)})。湖泊从上往下结冰,冰又使下面的水保温,所以生命能熬过冬天。</p>
      <p><b>水能储存热量。</b>它的比热容是 ${M.CP.water} J/(g·°C),约为花岗岩(${M.CP.granite})的 ${F(M.CP_RATIO)} 倍。同样的阳光使岩石升温的幅度是水的五倍,所以海洋升温和降温都很慢,沿海地区的气候比内陆温和。冰融化需要 ${M.LATENT.melt} J/g,水蒸发需要 ${k(M.LATENT.boil)} J/g;水汽在云中凝结时,这些热量又被释放出来,为风暴提供动力,并把热量从热带送向两极。</p>
      <p><b>水能溶解物质。</b>它带电的两端能把离子从矿物中拉出来,这就是河流把溶解的盐带到海里的原因,也是水能如此有效地风化岩石的原因(第 6.2 页)。</p>
      <p><b>水会流动,并有表面张力。</b>它通过毛细作用渗入土壤和裂缝,搬运沉积物,冻结成冰川后还会把山谷磨成 U 形。</p>`,
    cam: { target: [ST.water, -0.8, 0], az: 0, el: 4, dist: 39 }, lit: 'peak', look: {}, scene: 'water',
    fig: "水的密度与浮冰",
  },
  {
    kicker: '6.2', title: "水使岩石破碎", sub: "风化作用,物理的和化学的",
    body: `
      <p class="lede"><b>风化作用</b>使岩石就地破碎。其中大部分由水推动。</p>
      <p><b>物理风化</b>把岩石破碎成较小的碎块,而不改变它的组成。在<b>冻裂作用</b>(见图)中,水在裂缝里结冰并膨胀约 ${pc(M.EXPAND)};冰把裂缝壁向两边推开,每一次冻融循环都使裂缝再张开一点。在温度经常越过 0 °C 的地方,如山区和寒温带气候中,这种作用最快。水还通过搬运与岩石摩擦的颗粒来磨损岩石(磨蚀),植物的根也会楔开裂缝。</p>
      <p><b>化学风化</b>改变矿物本身。雨水吸收二氧化碳,变成一种弱酸,即碳酸,它能溶解石灰岩:</p>
      <div class="eq">${tex(String.raw`\text{CaCO}_3 + \text{H}_2\text{O} + \text{CO}_2 \rightarrow \text{Ca}^{2+} + 2\,\text{HCO}_3^{-}`)}</div>
      <p>经过数千年,这会掏空形成洞穴和落水洞。水还会把长石(花岗岩中最常见的矿物)变成黏土,而溶解在水中的氧会使含铁矿物生成红色的锈(氧化作用)。</p>
      <p>两者协同作用。物理风化把岩石破碎成表面积更大的小块,水就能在那里对它进行化学侵蚀。化学风化在温暖潮湿的地方最快,这就是热带土壤如此深厚的原因。</p>`,
    cam: { target: [ST.frost, 0.3, 0], az: 12, el: 12, dist: 33 }, lit: 'wedge', look: {}, scene: 'frost',
    fig: "冻裂作用",
  },
  {
    kicker: '6.3', title: "水搬运并分选沉积物", sub: "侵蚀、沉积与岩石循环",
    body: `
      <p class="lede"><b>侵蚀</b>通过水、风、冰和重力把风化的物质搬走。流水完成了其中的大部分,而它能搬运多少取决于流速有多快。</p>
      <table class="data">
        <tr><th>沉积物</th><th>粒径(mm)</th><th>手感</th></tr>
        ${M.GRAINS.map(([n, d, f]) => `<tr><td>${n}</td><td>${d}</td><td>${f}</td></tr>`).join('')}
      </table>
      <p><b>图中。</b>一条快速而陡峭的溪流能搬运各种大小的颗粒。它进入湖泊时变慢,并按顺序卸下所携带的物质:先是砾石,在靠近河口处;然后是沙;粉砂在更远处;最细的黏土只在水几乎静止的地方才沉下。这种<b>分选</b>形成三角洲,并使沉积物按粒径分层。洪水流得更快,能搬动平时一动不动的巨石。</p>
      <p><b>岩石循环。</b>沉积物被更多的层掩埋后,被压实并胶结成<b>沉积岩</b>:砾石形成砾岩,沙形成砂岩,泥形成页岩。地下深处的热和压力能把任何岩石变成<b>变质岩</b>(页岩变成板岩,石灰岩变成大理岩),而熔化后再冷却的岩石则成为<b>火成岩</b>,例如花岗岩或玄武岩。抬升又把这一切带回地表,再次风化。板块构造推动这个循环的深部一半,而水推动它的地表一半。</p>`,
    cam: { target: [ST.stream, 0.2, 0], az: 8, el: 14, dist: 42 }, lit: 'gravel', look: {}, scene: 'stream',
    fig: "一条溪流在分选它携带的物质",
  },
  {
    kicker: '6.4', title: "水循环", sub: "地球的水在哪里,又如何移动",
    body: `
      <p class="lede">地球上约有 ${k(M.TOTAL / 1e6)} 百万 km³ 的水。几乎全部在海洋里;只有约 ${pc(M.FRESH, 1)} 是淡水,而且其中大部分是冻结的或在地下。</p>
      <table class="data">
        <tr><th>水库</th><th>km³</th><th>占比</th></tr>
        ${M.STORES.map(s => `<tr><td>${s.name}</td><td>${s.km3.toLocaleString('en-US')}</td><td>${(100 * M.share(s.km3)).toPrecision(s.km3 > 1e7 ? 3 : 2)}%</td></tr>`).join('')}
      </table>
      <p><b>图中</b>把每个水库画成一个立方体,体积与其中的水量成比例,所以海洋使其他一切都显得微不足道。阳光使水蒸发,主要来自海洋;水汽上升、冷却并凝结成云,以雨和雪的形式落下,再通过河流和地下水回到海里。</p>
      <p><b>有多快?</b>每年约有 ${k(M.FLOWS.oceanEvap * 1000)} km³ 从海洋蒸发,${k(M.FLOWS.landEvap * 1000)} km³ 从陆地和植物蒸发,而空气在任何时刻只含有 ${k(S.air.km3)} km³。所以一个水分子在空气中停留约</p>
      <div class="eq">${tex(String.raw`\frac{${k(S.air.km3)}\ \text{km}^3}{${k((M.FLOWS.oceanEvap + M.FLOWS.landEvap) * 1000)}\ \text{km}^3/\text{yr}} \times 365\ \tfrac{\text{days}}{\text{yr}} \approx ${Math.round(M.AIR_DAYS)}\ \text{days}`)}</div>
      <p>用同样的推理,可得一个分子在海洋中的平均停留时间约为 ${k(Math.round(M.OCEAN_YEARS / 100) * 100)} 年。河流每年把约 ${k(M.FLOWS.runoff * 1000)} km³ 的水从陆地送回海里,与落在陆地上的额外降水相平衡。</p>`,
    cam: { target: [ST.cycle - 0.6, 0.4, 0], az: 0, el: 8, dist: 42 }, lit: 'flows', look: {}, scene: 'cycle',
    fig: "水循环,按体积成比例画出",
  },
  {
    kicker: '6.5', title: "地球各系统中的反馈", sub: "会放大或削弱自身的变化",
    body: `
      <p class="lede"><b>反馈</b>是一个回路:地球系统某一部分的变化引起其他地方的变化,而这些变化又回过头来影响最初的变化。<b>正反馈</b>会放大它;<b>负反馈</b>会使它减弱。</p>
      <p><b>冰–反照率反馈</b>(正反馈),见图。<b>反照率</b>是表面反射阳光的份额:新雪约为 ${pc(M.ALBEDO.snow)},海冰为 ${pc(M.ALBEDO.ice)},开阔海洋只有 ${pc(M.ALBEDO.ocean)}。在 ${M.SUN_EX} W/m² 的阳光下(假想的),</p>
      <div class="eq">${tex(String.raw`\text{ice: } ${M.SUN_EX}(1 - ${M.ALBEDO.ice}) = ${M.ICE_ABS}\ \text{W/m}^2`)}</div>
      <div class="eq">${tex(String.raw`\text{ocean: } ${M.SUN_EX}(1 - ${M.ALBEDO.ocean}) = ${M.SEA_ABS}\ \text{W/m}^2`)}</div>
      <p>所以开阔水面吸收的能量是它的 ${F(M.FEED_RATIO)} 倍。如果北极变暖,一些冰融化,颜色更深的水就吸收更多阳光,使自己更暖,并融化更多的冰。自 1979 年有卫星记录以来,北极 9 月的海冰每十年大约缩小 ${M.SEAICE_TREND}%,而北极变暖的速度是全球平均的数倍。</p>
      <p><b>其他反馈。</b>更暖的空气含有更多水汽,而水汽本身就是一种温室气体(正反馈)。永久冻土融化会释放二氧化碳和甲烷(正反馈)。在数十万年的时间里,化学风化起着恒温器的作用(负反馈):更暖、更湿润的气候使岩石风化得更快,把二氧化碳从空气中抽走,使地球变冷。</p>
      <p><b>系统的相互作用。</b>反馈会跨越不同的系统:干旱使植物消失(生物圈),使土壤裸露而遭受侵蚀(岩石圈),又使渗入地下的雨水减少(水圈)。修建水坝、砍伐森林或铺砌土地,也会引发这样的连锁反应。</p>`,
    cam: { target: [ST.feedback - 0.4, 0.8, 0], az: 10, el: 14, dist: 39 }, lit: 'absorbed', look: {}, scene: 'feedback',
    fig: "冰–反照率反馈",
  },
];

export const PLATES = {
  // 6.1
  density: { text: "液态水从 0 到 20 °C 的密度(CRC 手册)。它升到 4 °C 时达到峰值,然后下降。", facts: s => { const T = M.waterT(s.c); return [['temperature', `${F(T)} °C`], ['density', `${M.rhoAt(T).toFixed(5)} g/cm³`]]; } },
  peak: { text: "水在 4 °C 时密度最大。冬天,4 °C 的水沉到湖底,而更冷的水和冰留在上面。", facts: () => [['density', `${M.RHO[2][1]} g/cm³`]] },
  glass: { text: "接近 0 °C 的液态水。", facts: () => [['density', `${M.RHO[0][1]} g/cm³`]] },
  ice: { text: "冰会浮起来,因为它疏松的晶格使它的密度比液态水小。", facts: () => [['density', `${M.ICE} g/cm³`], ["在水面以下", pc(M.SUNK_FRESH)]] },
  // 6.2
  rock: { text: "沿裂缝裂开的岩石:每次结冰都使它裂得更开。", facts: () => [] },
  wedge: { text: "液态水渗入裂缝。", facts: s => [['stage', M.phaseOf(M.frostU(s.c))]] },
  icewedge: { text: "冰:同样的水所占空间多约 9%,并推挤裂缝壁。", facts: () => [['expansion', pc(M.EXPAND, 1)]] },
  // 6.3
  channel: { text: "一条陡峭的溪流。快速的水能抬起并滚动较大的颗粒。", facts: () => [] },
  lake: { text: "溪流进入静水处时变慢,并卸下所携带的物质。", facts: () => [] },
  ...Object.fromEntries(M.GRAINS.map(([n, d]) => [n, { text: `${n[0].toUpperCase() + n.slice(1)}:${d} mm。${n === 'gravel' ? "最重的颗粒最先沉下,靠近河口处。" : n === 'clay' ? "最细的颗粒最后沉降,在静水深处较远的地方。" : "沉降在较粗和较细的颗粒之间。"}`, facts: () => [['size', `${d} mm`]] }])),
  // 6.4
  ...Object.fromEntries(M.STORES.map(s => [s.key, { text: `${s.name}.`, facts: () => [['volume', `${s.km3.toLocaleString('en-US')} km³`], ['share', `${(100 * M.share(s.km3)).toPrecision(s.km3 > 1e7 ? 3 : 2)}%`]] }])),
  flows: { text: "水蒸发、凝结,以雨和雪的形式落下,再流回大海。", facts: () => [["海洋蒸发", `${k(M.FLOWS.oceanEvap * 1000)} km³/yr`], ['runoff', `${k(M.FLOWS.runoff * 1000)} km³/yr`], ["在空气中停留的时间", `约 ${Math.round(M.AIR_DAYS)} 天`]] },
  // 6.5
  ocean5: { text: "开阔的海洋颜色深:它吸收照到它的大部分阳光。", facts: () => [['albedo', `${M.ALBEDO.ocean}`], ['absorbed', `${M.SEA_ABS} W/m²`]] },
  seaice: { text: "海冰很明亮:它把大部分阳光反射回太空。", facts: s => [['albedo', `${M.ALBEDO.ice}`], ['cover', pc(M.iceFrac(s.c))]] },
  sunin: { text: "入射的阳光,以及每种表面反射的份额(返回的箭头)。", facts: () => [['sunlight', `${M.SUN_EX} W/m²`]] },
  absorbed: { text: "吸收的平均能量。随着冰的退缩它会增加,使水变暖并融化更多的冰:这是一种正反馈。", facts: s => [['absorbed', `${k(M.meanAbs(M.iceFrac(s.c)))} W/m²`]] },
};
