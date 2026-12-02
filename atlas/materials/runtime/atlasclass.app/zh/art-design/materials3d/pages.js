// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the AP Art and Design CED's own words.
import * as M from './model.js';
import { ST } from './world.js';

const pc = M.pc;
// a quotation from the CED, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const fam = k => M.FAMILIES.find(f => f.key === k);
const famTable = `<table class="data"><tr><th>工艺</th><th>作用</th></tr>${M.FAMILIES.map(f => `<tr><td>${f.name}</td><td>${f.verb}: ${f.what}</td></tr>`).join('')}</table>`;
const jointTable = `<table class="data"><tr><th>接合方式</th><th>靠什么固定</th><th>能拆开吗？</th></tr>${M.JOINTS.map(j => `<tr><td>${j.name}</td><td>${j.holds}</td><td>${j.apart === null ? 'depends' : j.apart ? 'yes' : 'no'}</td></tr>`).join('')}</table>`;
const handTable = `<table class="data"><tr><th>方法</th><th>怎么做</th></tr>${M.HAND.map(h => `<tr><td>${h.name}</td><td>${h.how}</td></tr>`).join('')}</table>`;
const fireTable = `<table class="data"><tr><th>阶段</th><th>黏土的状态</th></tr>${M.FIRE_STAGES.map(s => `<tr><td>${s.name}</td><td>${s.what}</td></tr>`).join('')}</table>`;
const f1 = x => x.toFixed(1), f2 = x => x.toFixed(2);

export const PAGES = [
  {
    kicker: "第 3 章", title: "材料与工艺", sub: "塑造、雕刻、翻模与构造",
    body: `
      <p class="lede">每件3D作品都由某种东西做成，以某种方式做成，并且关于某种东西。CED给这三个组成部分命名，并把它们用在作品集的每一页上。</p>
      ${q(`${M.EK.materials} ${M.EK.processes} ${M.EK.ideas}`, 'CED')}
      <p>图中，四张工作台用四种不同的方式做出一个形体。几乎所有雕塑工艺都属于这几类之一，或是它们的组合：</p>
      ${famTable}
      <p>作品集几乎接受任何材料：“Figurative or nonfigurative sculpture, architectural models, metal work, ceramics, glasswork, installation, performance, assemblage, and 3-D fabric/fiber arts are among the possibilities for submission.”本章一张工作台一张工作台地讲：每种工艺对材料做了什么，让形体能做什么，以及如何在书面字段中准确地称呼它；Selected Works的每张图像都要填<b>Materials</b>（${M.SW.materials}个字符）和<b>Processes</b>（${M.SW.processes}个）。</p>`,
    cam: { target: [ST.joints / 2 - 1, 1.6, 0], az: -50, el: 24, dist: 96 }, lit: 'cast', look: {}, scene: 'four',
    fig: "做出形体的四种方式",
  },
  {
    kicker: '3.1', title: "加法：塑造", sub: "用柔软的材料把形体堆起来",
    body: `
      <p class="lede"><b>加法</b>工艺通过添加材料做出形体：按压黏土、堆蜡、叠放、堆积。</p>
      <p>图中，${M.ADD.n}块黏土从脚部往上一圈一圈地逐块按上去，每块在与泥体接合时被压得更扁一点。这就是<b>塑造</b>：用手和工具（线圈刀、肋骨刮片、木制塑形工具）加工柔软、可塑的材料。</p>
      <ul>
        <li><b>塑造用的材料</b>：水性黏土、永远不会变干的油性黏土（橡皮泥）、蜡、纸浆、在骨架上堆起的石膏。</li>
        <li><b>为什么选它</b>：你总能再加一点，拿掉一点，改变主意。塑造适合试验和修改：形体可以被反复推压、切开、重建。</li>
        <li><b>它留下什么</b>：工具痕迹和指纹是实际肌理。可以保留，也可以有意抹平。</li>
      </ul>
      <p>塑造常常是另一种工艺的第一步：泥塑可以成为翻模的<b>原型</b>（见下文的翻模），或是用另一种材料做大型作品的小样（maquette，小型的研究稿）。</p>`,
    cam: { target: [ST.add, 1.6, 0], az: -14, el: 16, dist: 24 }, lit: 'lumps', look: {}, scene: 'add',
    fig: "一块一块堆起来",
  },
  {
    kicker: '3.2', title: "减法：雕刻", sub: "去掉材料，留下形体",
    body: `
      <p class="lede"><b>减法</b>工艺通过拿掉材料做出形体：雕石头或木头、切泡沫、锉、磨、砂磨。</p>
      <p>图中，一个由${M.BLOCK_N}个立方体组成的方块代表石料。雕刻者由外向内工作，每一片碎屑（红色）落下。形体是剩下的：${M.KEPT}个立方体。${M.BLOCK_N}个中的${M.REMOVED}个，即方块的${pc(M.REMOVED_SHARE)}，最后落在地上。</p>
      <ul>
        <li><b>雕刻用的材料</b>：皂石、雪花石膏、石灰岩、大理石；木头；石膏块；泡沫；致密的蜡。</li>
        <li><b>无法撤销。</b>一刀切下去就是永久的，所以雕刻者要做规划：在石料每个面上画图，做一个模型作参照，在雕细节之前先粗凿出大体块。</li>
        <li><b>石料限制形体。</b>形体不能比石料大，凸出的细部容易折断，所以雕刻作品倾向于紧凑的体块。</li>
        <li><b>机器也能雕刻</b>：CNC雕刻机或铣床沿计算机路径去除材料。这仍然是减法。</li>
      </ul>
      <p>比较这两张工作台：塑造适合修改，雕刻奖励规划。两者都可以在Sustained Investigation中展示练习、试验和修改；雕刻则通过在废料块上的测试和切之前的草图来展示。</p>`,
    cam: { target: [ST.carve, 1.6, 0], az: -14, el: 16, dist: 26 }, lit: 'chips', look: {}, scene: 'carve',
    fig: "所有不属于形体的部分",
  },
  {
    kicker: '3.3', title: "构造与组装", sub: "接合部件：插槽、榫舌、搭接、销接、粘接、焊接",
    body: `
      <p class="lede"><b>Construction</b> makes a form from separate parts joined together: cardboard planes, wood, wire, sheet metal, found things. How the parts join is part of the work: <b>connection</b> is one of the 3-D principles the CED lists.</p>
      <p>In the figure, six joints close and open on one bench. Red marks what does the joining.</p>
      ${jointTable}
      <ul>
        <li><b>Interlocking joints</b> (slot, tab) need no fasteners or glue, so planes can be assembled flat and taken apart again. Cardboard and laser-cut sheets often use them.</li>
        <li><b>Fastened joints</b> (pins, dowels, rivets, screws, bolts) can hold moving parts: in the figure, the upper bar can still swing on its pin.</li>
        <li><b>Bonded joints</b> (glue, welding, soldering) are permanent. Welding melts metal so the two parts fuse into one; it needs training and supervision.</li>
      </ul>
      <p>A joint can be hidden or shown. Exposed bolts, stitched seams or a visible weld bead are choices a viewer reads, and worth naming in the processes field.</p>`,
    cam: { target: [ST.joints, 0.9, 0], az: -10, el: 30, dist: 40 }, lit: 'slot', look: {}, scene: 'joints',
    fig: "接合两个部件的六种方式",
  },
  {
    kicker: '3.4', title: "翻模与模具", sub: "正形、负形、浇注、翻制件",
    body: `
      <p class="lede"><b>翻模</b>用新材料复制一个形体：围着原型做出模具，倒入的液体凝固后就是原型的形状。</p>
      <p>图中，一个泥塑的<b>正形</b>（原型）立在桌上。两瓣模具（蓝色）在它周围成形：模具是<b>负形</b>，一个与形体形状相同的空腔。模具打开，原型取出放在一边，模具又在空空的腔上合拢。液态材料被倒入（红色），凝固，模具打开，露出<b>翻制件</b>。</p>
      <ul>
        <li><b>模具材料</b>：石膏、硅橡胶、海藻酸盐；翻铸金属则用耐热的铸造砂或型砂。</li>
        <li><b>翻制材料</b>：石膏、混凝土、树脂、蜡、泥浆（液态黏土），以及青铜和铝等金属，在铸造厂中熔化后浇注。</li>
        <li><b>两瓣模具</b>能让带曲面的形体取出而不破坏模具；有深凹处的形体需要更多瓣，或使用柔性模具。</li>
        <li><b>一个模具，多个翻制件</b>：可重复使用的模具能做出一批复制品，或一组重复的单元用来组装。</li>
        <li><b>失蜡铸造</b>：蜡的正形外面包上铸型材料，蜡被熔去，熔融的金属填满它留下的空间。</li>
      </ul>
      <p>翻模把一种材料变成另一种：想法可以就在这个变化里（把软的东西翻成硬的，在冰中翻制、会融化的物体）。</p>`,
    cam: { target: [ST.cast - 1.6, 2.2, 0.6], az: -8, el: 14, dist: 40 }, lit: 'cast', look: {}, scene: 'cast',
    fig: "正形、负形、翻制件",
  },
  {
    kicker: '3.5', title: "骨架与结构", sub: "托起体块的是什么",
    body: `
      <p class="lede"><b>骨架</b>是内部的骨骼，通常是立在底座上的金属丝、杆或木头，在你塑造时托住柔软的材料。</p>
      <p>图中，金属丝（红色）从底座升起，在形体将要伸出的地方分叉，黏土（画成透明的）压在上面，直到金属丝被埋住。没有金属丝，那些伸出的臂会因自重而下垂或折断。</p>
      <ul>
        <li><b>体块需要支撑。</b>柔软的材料自己只能撑住很短的悬伸；骨架让形体能伸出、倾斜，或在窄小的支点上保持平衡。</li>
        <li><b>骨架材料</b>：铝制骨架丝（软，易弯）、钢条、木头、鸡笼铁丝网，以及揉皱的报纸或锡纸，用来填充内部、节省材料。</li>
        <li><b>要烧制的黏土</b>里面不能留金属骨架：做成空心的，或做在可拆卸的骨架上，在黏土变干前取出。</li>
        <li><b>不用骨架的结构</b>：形体可以靠自身的形状立住：折叠和肋条使面变硬，宽大的底座降低重心，三角形防止框架歪斜。</li>
      </ul>
      <p>结构本身就是一种3D技能：CED的要素包括<b>质量感</b>和<b>实空间/虚空间</b>，而伸向空间的形体就是一个需要你解决的结构问题。</p>`,
    cam: { target: [ST.armature, 2.2, 0], az: -16, el: 12, dist: 26 }, lit: 'armature', look: {}, scene: 'armature',
    fig: "黏土的骨架",
  },
  {
    kicker: '3.6', title: "陶艺：用黏土成型", sub: "捏塑、泥条盘筑、泥板成型和拉坯",
    body: `
      <p class="lede">陶艺先塑造黏土，再烧制使其定型。成型形体的四种方法：</p>
      ${handTable}
      <p>图中，${M.COIL.n}圈泥条叠在转台上，先变宽再变窄，塑出罐子的形状，然后里外抹平成一面壁。泥条壁也可以不抹平，让泥条显露出来，成为肌理和节奏。</p>
      <ul>
        <li><b>泥与泥的接合</b>：把两个表面都划出刻痕，再抹上泥浆（用水调稀的黏土），然后压在一起。没有划痕、没有抹泥浆的接合处，黏土干燥时往往会开裂。</li>
        <li><b>半干（皮革硬度）</b>：部分干燥的黏土，硬到能保持形状，仍可雕刻、修坯和接合。</li>
        <li><b>揉泥</b>把黏土揉到均匀，并在成型前排出气泡。</li>
        <li><b>壁厚均匀</b>：厚的和薄的部分干燥和烧制的速度不同，所以实心的泥块在烧制前要掏空到厚度均匀。</li>
      </ul>
      <p>陶艺会结合多种工艺：拉坯的形体可以被切开、改变、雕刻、在上面加泥板，或与其他形体组装。</p>`,
    cam: { target: [ST.coil, 2.3, 0], az: -12, el: 20, dist: 26 }, lit: 'coils', look: {}, scene: 'coil',
    fig: "一只泥条盘筑的罐子",
  },
  {
    kicker: '3.7', title: "陶艺：干燥、烧制与收缩", sub: "素坯、素烧坯、釉；每个长度都会收缩",
    body: `
      <p class="lede">黏土在干燥时收缩，烧制时再收缩一次，所以作品出窑时比你做的时候小。</p>
      ${fireTable}
      <p>图中，一只罐子经历全部四个阶段，旁边是它成型时大小的淡淡轮廓。它在每个方向上收缩<b>${pc(M.SHRINK)}</b>。${pc(M.SHRINK)}是炻器土典型的总收缩率：每种泥料都有自己的数值，供应商会列出，并随泥料和烧成温度而变。</p>
      <ul>
        <li><b>每个长度</b>都乘以1 − ${M.SHRINK} = ${M.LIN}：做成${M.POT.h} in高的罐子，出来是${f1(M.POT_FIRED)} in。</li>
        <li><b>体积</b>按立方变化：${M.LIN}<sup>3</sup> = ${f2(M.VOL)}，所以罐子的容量约少${pc(M.VOL_LOSS)}。</li>
        <li><b>要得到某个尺寸</b>，用除法：要烧成${M.TARGET} in，湿坯要做成${M.TARGET} ÷ ${M.LIN} = ${f2(M.MAKE_AT)} in高。（不是${M.TARGET} × ${1 + M.SHRINK}，那样湿坯是${f1(M.TARGET * (1 + M.SHRINK))} in，烧成后的罐子不到${M.TARGET} in。）</li>
      </ul>
      <p>作品集中的尺寸（高 × 宽 × 深，单位英寸）是烧制后成品的尺寸。</p>`,
    cam: { target: [ST.fire, 2.0, 0], az: -10, el: 12, dist: 26 }, lit: 'pot', look: {}, scene: 'fire',
    fig: "每个长度都会收缩",
  },
  {
    kicker: '3.8', title: "纤维与软雕塑", sub: "编织、打结、缝纫、填充",
    body: `
      <p class="lede">纤维工艺用线、纱、布、绳、纸或毛毡构成形体，这些材料柔软，可以悬挂、垂坠、折叠和拉伸。</p>
      <p>图中，一个框式织机绷紧了${M.WEAVE.warp}根<b>经线</b>（蓝色）。<b>纬线</b>（红色）一行一行地穿过它们，压一根挑一根，每新一行在上一行压过的地方穿到下面，这样布就锁在一起。${M.WEAVE.rows}行织成一条织片。</p>
      <ul>
        <li><b>纤维工艺</b>：编织、打结和麻绳结（macramé）、针织和钩织、毡化、盘绕和编篮、缝纫、绗缝、染色。</li>
        <li><b>软雕塑</b>把布缝成形体并填充（填充物、泡沫、沙）。它的形态随悬挂、堆放或摆弄的方式而变。</li>
        <li><b>纤维让人看见的要素</b>：实际<b>肌理</b>、<b>层</b>、<b>不透明度与透明度</b>（疏松的编织让光透过）、空间中的<b>线</b>（一根线就是一条线），以及它在晃动或下垂时的<b>时间</b>。</li>
      </ul>
      <p>CED在可提交作品中列出“3-D fabric/fiber arts”。重力是纤维艺术家的骨架：软形体怎么挂是一个决定，所以要照你打算让它挂的样子拍摄。</p>`,
    cam: { target: [ST.fiber, 2.9, 0], az: -10, el: 8, dist: 30 }, lit: 'weft', look: {}, scene: 'fiber',
    fig: "压过，挑起",
  },
  {
    kicker: '3.9', title: "现成物与集合艺术", sub: "把日常的东西做成作品",
    body: `
      <p class="lede"><b>集合艺术</b>（assemblage）是用现成物构成的3D作品：这些东西并非作为艺术品制作，被收集起来，接合成新的形体。</p>
      ${q("Investigating materials, processes, and ideas beyond those traditionally used to make art and design can expand possibilities for thinking and making. Researching materials, processes, and ideas that diverse thinkers and makers use can inform artists’ and designers’ selections.", 'CED')}
      <p>图中，${M.FOUND.length}件物品散落在地上（一块木箱板条、一个铁皮罐、一个盖子、一个球、一截管子、一个漏斗、一个橡胶圈）。它们一件一件升到底座上，叠成一个形体，红色金属丝把接合处绑住。</p>
      <ul>
        <li><b>现成物自带意义</b>：它原本做什么用、从哪里来、磨损得如何。这段历史成为想法的一部分。</li>
        <li><b>转化才是关键。</b>挑选、切割、组合、接合、上色和摆放把物品变成作品；Processes字段应该写明你对它们做了什么。</li>
        <li><b>别人的作品不是现成物。</b>任何对已有照片、图像或作品的使用都必须注明出处，并“[e]xtend beyond mere duplication and demonstrate your observable transformation of materials, processes, and ideas through practice, experimentation, and revision.”</li>
      </ul>`,
    cam: { target: [ST.found, 1.8, 0], az: -10, el: 16, dist: 38 }, lit: 'objects', look: {}, scene: 'found',
    fig: "先找到，再组装",
  },
  {
    kicker: '3.10', title: "数字制造", sub: "3D打印、激光切割，以及Digital Tools字段",
    body: `
      <p class="lede">数字制造根据计算机文件做出实体形体。它可以是加法（3D打印机），也可以是减法（激光切割机、CNC雕刻机）。</p>
      <p>图中，打印机的喷嘴（蓝色）用熔化的塑料描出每一层的轮廓，形体一层一层升起。在常用的层高${M.PRINT.layer} mm下，高${M.PRINT.h} mm的打印件需要${M.PRINT.h} ÷ ${M.PRINT.layer} = ${M.LAYERS}层；在${M.PRINT.fine} mm下是${M.LAYERS_FINE}层：层越细，台阶感越弱，但打印耗时更长。图中画出${M.PRINT.drawn}个切片，每个代表${M.PER_DRAWN}层。</p>
      <ul>
        <li><b>3D打印</b>（这里指熔丝打印）熔化PLA等塑料并逐层堆叠；层纹是一种肌理，你可以保留、砂掉或涂盖。</li>
        <li><b>激光切割</b>沿画好的线切割平板（纸板、胶合板、亚克力）；然后组装各部件，常用插槽和榫舌接合。</li>
        <li><b>文件不是作品。</b>作品集评分的是你制作并拍摄的东西：建模的决定、测试、组装、表面处理。</li>
      </ul>
      <p>每张图像都有一个<b>Digital Tools</b>字段（两个部分中都是${M.SW.digital}个字符）：写明软件和机器，以及你用它们做了什么（“modeled in CAD software; printed in PLA at ${M.PRINT.layer} mm layers; sanded and painted by hand”）。按评分标准的术语，AI不是材料：“AI tools may support ideation or research, but are not considered materials or processes for scoring purposes.”</p>`,
    cam: { target: [ST.print, 1.8, 0], az: -12, el: 18, dist: 24 }, lit: 'layers', look: {}, scene: 'print',
    fig: "一层一层",
  },
  {
    kicker: '3.11', title: "固有属性与解读属性", sub: "材料是什么，以及它意味着什么",
    body: `
      <p class="lede">选择一种材料，同时也是选择两样东西：它的物理性质和它引起的联想。</p>
      ${q("Selecting materials, processes, and ideas to investigate may be intentional, based on experiences, interests, and availability of materials and tools. Selection can be spontaneous, open to experimentation and discovery, or strategic, focused on a question, hypothesis, or goal. Artists and designers consider inherent (observable, physical) and interpreted (determined by context, including personal and cultural perspectives of the artist/designer and viewers) attributes.", 'CED')}
      <p>图中，一根风化的梁（红色）从一堆木材移到带标签卡的底座上。它的<b>固有</b>属性始终伴随着它：${M.INHERENT.join(', ')}。变的是它被怎样解读（蓝色）：在堆里是木料，在底座上是雕塑。语境改变了<b>解读</b>属性。</p>
      <ul>
        <li><b>固有</b>（可观察的、物理的）：重量、硬度、柔韧性、透明度、颜色、表面、切割或焊接时的表现。</li>
        <li><b>解读</b>（由语境决定）：材料联想到什么、它的历史、它的价格、它在某种文化中或对观者意味着什么。钢可以读作工业，金读作财富，孩子的毯子读作慰藉。</li>
      </ul>
      ${q("Selecting one component to investigate can lead to questions about other components. For example, selecting a material to investigate can lead to questions about processes: how can the material be used? and ideas: what concepts and connotations are associated with the material?", 'CED')}`,
    cam: { target: [ST.attr, 1.8, 0], az: -8, el: 12, dist: 38 }, lit: 'beam', look: {}, scene: 'attr',
    fig: "同一根梁，两种解读",
  },
  {
    kicker: '3.12', title: "无关、有关、综合", sub: "材料、工艺和想法如何结合在一起",
    body: `
      <p class="lede">作品集两个部分的目标都是<b>综合</b>（synthesis）：材料、工艺和想法成为同一个决定的作品。</p>
      ${q("Materials, processes, and ideas used to make a work of art or design may be visually unrelated or disconnected within a work. They may be related or connected; or they may be synthesized. Synthesis of materials, processes, and ideas of works of art and design is demonstrated by visual evidence of integration or coalescence of these components.", 'CED')}
      <p>图中，三个组成部分起初分开地放在同一个底座上：一种材料（立方体）、一种工艺（蓝色的柱）、一个想法（红色的球）。无关时，它们只是并排放着。有关时，有线把它们连起来。综合时，它们融成一个形体，拿走任何一个都会改变其他两个。</p>
      <p>评分标准的术语把综合定义为“the integration of materials, processes, and ideas as demonstrated through intentional student decisions and manipulation into a unified result.”在Selected Works评分标准中，标准C如下：</p>
      <table class="data"><tr><th>分数</th><th>材料、工艺和想法之间的视觉关系</th></tr>${M.RUBRIC_C.map((t, i) => `<tr><td>${i + 1}</td><td>${t}</td></tr>`).join('')}</table>
      <p>一个假设的例子：一件关于干旱的作品，用不烧制的黏土做成，任其干燥开裂。材料（生泥）、工艺（不烧而干）和想法（干旱）是一回事。同样的想法如果用泡沫雕出再涂成褐色，就只是有关。</p>`,
    cam: { target: [ST.synth, 1.4, 0], az: -10, el: 14, dist: 30 }, lit: 'links', look: {}, scene: 'synth',
    fig: "三个组成部分，一个形体",
  },
  {
    kicker: '3.13', title: "为材料和工艺命名", sub: "具体的词，在字符限制内；小结",
    body: `
      <p class="lede">The written fields are scored with the images, so the words have to match what the work shows.</p>
      <p>The CED: “When identifying materials, processes, and ideas of a work of art or design in writing, it is important to:”</p>
      <ul><li>“Begin by carefully and methodically observing the work of art or design”</li><li>“Consider which components are used, as well as why and how they are used”</li><li>“Use clear, concise words to provide essential information about materials, processes, and ideas”</li></ul>
      <table class="data"><tr><th>field (characters, with spaces)</th><th>Selected Works</th><th>Sustained Investigation</th></tr>
        <tr><td>Materials</td><td>${M.SW.materials}</td><td>${M.SI.materials}</td></tr><tr><td>Processes</td><td>${M.SW.processes}</td><td>${M.SI.processes}</td></tr>
        <tr><td>Digital Tools</td><td>${M.SW.digital}</td><td>${M.SI.digital}</td></tr><tr><td>Ideas visually evident</td><td>${M.SW.ideas}</td><td>(in the two prompts)</td></tr></table>
      <ul>
        <li><b>Specific beats general</b>: “reclaimed cedar fence boards, steel wire” says more than “wood”; “coil-built, scored and slipped, pit-fired” says more than “ceramics”.</li>
        <li><b>Name the family and the step</b>: modeled, carved, cast (and in what mold), constructed (with what joint), fired (how).</li>
      </ul>
      <p>The chapter in one line each: modeling <b>adds</b>, carving <b>removes</b>, casting <b>replaces</b>, construction <b>joins</b>. Armatures hold mass up; clay shrinks (${pc(M.SHRINK)} is a typical total); fiber hangs; found objects bring their history; digital tools go in their own field. Choose for inherent and interpreted attributes, and aim for a work where material, process and idea are synthesized.</p>`,
    cam: { target: [ST.joints / 2 - 1, 1.6, 0], az: -50, el: 26, dist: 98 }, lit: 'form', look: {}, scene: 'four',
    fig: "增加、去掉、替换、接合",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const J = k => M.JOINTS.find(j => j.key === k);
const jf = k => () => [["靠什么固定", J(k).holds], ["能拆开", J(k).apart === null ? "取决于固定方式" : J(k).apart ? 'yes' : 'no']];
export const PLATES = {
  addbase: { text: "塑造台：一个转台，让形体能从每一面加工。", facts: () => [['process', fam('add').name]] },
  lumps: { text: "塑造，一种加法工艺：把柔软的材料按上去，用手加工。", facts: s => [["已按上的泥块", `${M.addCount(M.U(s, 'add'))} of ${M.ADD.n}`], ["可以修改", "可以：添加、去除、重塑"]] },
  carvebase: { text: "雕刻台。", facts: () => [['process', fam('carve').name]] },
  form: { text: "形体：雕刻者保留的部分。它一直就在石料里面。", facts: () => [['kept', `${M.KEPT} / ${M.BLOCK_N}个立方体`]] },
  block: { text: "雕刻前的石料：形体最大也不能超过它。", facts: () => [['cubes', `${M.BLOCK_N} (${M.CARVE.nx} × ${M.CARVE.ny} × ${M.CARVE.nz})`]] },
  chips: { text: "减法：材料由外向内被去掉。一刀切下去无法撤销。", facts: s => [['removed', `${M.carvedNow(M.U(s, 'carve'))} of ${M.REMOVED}`], ["占石料的比例", pc(M.REMOVED_SHARE)]] },
  castbase: { text: "翻模台。", facts: () => [['process', fam('cast').name]] },
  positive: { text: "正形：原始形体，这里是用黏土塑的。模具围着它做。", facts: () => [["又称", "原型、样板"]] },
  mold: { text: "模具，即阴模：一个与正形形状相同的空腔，分成两瓣以便打开。", facts: () => [["模具材料", "石膏、硅橡胶、海藻酸盐"]] },
  cast: { text: "翻制件：又是那个正形，但用了新材料。", facts: s => [['now', M.castStep(M.U(s, 'cast'))], ["翻制材料", "石膏、树脂、混凝土、蜡、泥浆、金属"]] },
  jointbase: { text: "一张工作台上的六种接合；红色标出起接合作用的部分。", facts: () => [['joints', M.JOINTS.map(j => j.name.toLowerCase()).join(', ')]] },
  slot: { text: "插槽接合：两道缝咬合，不用胶。", facts: jf('slot') },
  tab: { text: "榫舌接合：舌片穿过缝再折平。", facts: jf('tab') },
  lap: { text: "搭接：两个部件重叠，重叠处被固定。", facts: jf('lap') },
  pin: { text: "销接：木销、铆钉或螺栓穿过两个部件；可以让它们转动。", facts: jf('pin') },
  glue: { text: "粘接：一层胶把两个面粘合。", facts: jf('glue') },
  weld: { text: "焊接：金属在接缝处熔化，使部件融合。", facts: jf('weld') },
  armbase: { text: "骨架固定的底座。", facts: () => [['often', "带管子或立柱的胶合板"]] },
  armature: { text: "骨架：一副金属丝骨骼，在黏土伸出的地方托住它。", facts: s => [['now', M.armStep(M.U(s, 'armature'))], ['materials', "骨架丝、杆、木头、锡纸、鸡笼铁丝网"]] },
  clay: { text: "黏土，画成透明的以显出金属丝。它的质量是骨架所承载的。", facts: () => [['lumps', `${M.ARM.lumps}`]] },
  bat: { text: "转台：用手转动，以便围着罐子加工。", facts: () => [['not', "陶轮；它不拉坯"]] },
  coils: { text: "泥条：叠起、划痕、抹泥浆并接合的泥绳。", facts: s => [['coils', `${M.coilCount(M.U(s, 'coil'))} of ${M.COIL.n}`]] },
  wall: { text: "泥条里外抹平成一面壁。", facts: () => [['methods', M.HAND.map(h => h.name.toLowerCase()).join(', ')]] },
  shelf: { text: "窑架。", facts: () => [['firings', "先素烧，再上釉"]] },
  pot: { text: "一只罐子经历四个阶段。每个长度都会收缩；这里的总收缩率是典型值，不是定律。", facts: s => { const st = M.FIRE_STAGES[M.fireStage(M.U(s, 'fire'))]; return [['stage', st.name], ['', st.what], ['made', `${M.POT.h} in`], ['fired', `${f1(M.POT_FIRED)} in（缩小${pc(M.SHRINK)}）`]]; } },
  ghost: { text: "罐子成型时的轮廓，用于对照。", facts: () => [["烧制后的体积", `原来的${pc(M.VOL)}`]] },
  kiln: { text: "窑，用于素烧和釉烧。", facts: () => [['bisque', "坚硬，多孔"], ['glaze', "玻璃质的外层，最终尺寸"]] },
  loom: { text: "框式织机：织纬线时把经线绷紧。", facts: () => [["经线", `${M.WEAVE.warp}`]] },
  warp: { text: "经线：沿织机纵向拉紧的线。", facts: () => [['threads', `${M.WEAVE.warp}`]] },
  weft: { text: "纬线：横穿经线，压一根挑一根，每行交替。", facts: s => [['rows', `${M.rowsNow(M.U(s, 'fiber'))} of ${M.WEAVE.rows}`]] },
  foundfloor: { text: "工作室地面，物品收集到这里。", facts: () => [['objects', `${M.FOUND.length}`]] },
  foundplinth: { text: "集合艺术作品所立的底座。", facts: () => [['', "底座让物品与周围分开以供观看"]] },
  objects: { text: "现成物：为其他用途制作的日常物品，因其形状和历史而被选中。", facts: () => [['objects', M.FOUND.map(f => f.name.slice(2).toLowerCase()).join(', ')]] },
  binding: { text: "金属丝绑住接合处：在集合艺术中，物品怎样接合是你所做的一部分。", facts: () => [['joins', "金属丝、螺栓、胶、焊接"]] },
  bed: { text: "打印台：第一层粘在上面。", facts: () => [["层高", `${M.PRINT.layer} mm`]] },
  layers: { text: "打印出的层，每层是喷嘴描出的形体的一个薄切片。", facts: s => [['layer', `${M.printLayer(M.U(s, 'print'))} of ${M.LAYERS}`], ["每个画出的切片", `${M.PER_DRAWN} layers`], ["在0.1 mm时", `${M.LAYERS_FINE} layers`]] },
  nozzle: { text: "喷嘴：沿每层的路径铺上熔化的塑料。", facts: () => [['material', "塑料丝，例如PLA"]] },
  attrfloor: { text: "地面：左边是木材堆场，右边是画廊。", facts: () => [['context', 'changes'], ["这根梁", "没有"]] },
  pile: { text: "一堆木材：这里梁被读作建筑材料。", facts: () => [["读作", 'lumber']] },
  attrplinth: { text: "底座和标签卡：一个告诉观者要去看的语境。", facts: () => [["读作", "一件雕塑"]] },
  beam: { text: "一根梁。它的固有属性处处相同；它的解读属性随语境而变。", facts: s => [['inherent', M.INHERENT.join(', ')], ['now', M.attrPlace(M.U(s, 'attr'))]] },
  synthbase: { text: "一件作品，及其三个组成部分。", facts: () => [['components', "材料、工艺、想法"]] },
  material: { text: "材料：“physical substances that artists and designers use”。", facts: s => [['now', M.SYN[M.synStage(M.U(s, 'synth'))].name]] },
  process: { text: "工艺：“physical and conceptual activities … involved with making”。", facts: s => [['now', M.SYN[M.synStage(M.U(s, 'synth'))].name]] },
  idea: { text: "想法：“concepts used to make works of art and design”。", facts: s => [['now', M.SYN[M.synStage(M.U(s, 'synth'))].name]] },
  links: { text: "各组成部分之间可见的关系；综合把它们整合为一个结果。", facts: s => { const k = M.synStage(M.U(s, 'synth')); return [['now', M.SYN[k].name], ['CED', M.SYN[k].text]]; } },
};
