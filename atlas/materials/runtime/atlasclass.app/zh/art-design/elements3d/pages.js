// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the CED's own words (AP Art and Design Course and
// Exam Description, effective Fall 2026), with the spaces its text extraction lost put back.
import * as M from './model.js';
import { ST } from './world.js';

const { pc } = M;
const n0 = n => n.toLocaleString('en-US');
// a quotation from the CED, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const EL = M.ELEMENTS, PR = M.PRINCIPLES, F = M.FRAME, SP = M.SPACE, LY = M.LAYER, TX = M.TEX;
const SPACE_MAX = M.voidShare(SP.wMax), RING = M.frameSection(0), BARS = M.frameSection(F.s / 2);
const elTable = `<table class="data"><tr><th></th><th>要素</th><th>图中所见</th></tr>${[
  "底座上的一个球", "空间中画出的一根金属丝", "平放的一个方形", "立着的一张薄板", "叠起的四块板",
  "一个立方体", "围着空白空间的开放框架", "一个沉重的深色方块", "围着孔洞的一个环", "摸得到的凸脊",
  "一个蓝色立方体", "由浅到深的四个层级", "遮住球的一张板", "露出球的一张透明板", "转动的叶片",
].map((d, i) => `<tr><td>${i + 1}</td><td>${EL[i]}</td><td>${d}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第1章", title: "3D设计要素", sub: "点、线、面、形体、体积、质量感与空间",
    body: `
      <p class="lede">A drawing sits on a flat surface and is seen from one place. A sculpture stands in the same room as you: it has a back, it takes up space, and you have to move to see all of it.</p>
      <p>The CED names the parts of the visual language you are scored on in the 3-D portfolio:</p>
      ${q(`3D技能：运用三维要素和原则——${M.CED_3D}`, 'CED')}
      <p>Before the semicolon are the <b>elements</b> (${EL.length} of them), the raw parts a work is made of. After it are the <b>principles</b> (${PR.length}), the ways those parts are arranged; they are Chapter 2. Set the list beside the 2-D portfolio's and three elements are new: <b>${M.ADDED.join('</b>, <b>')}</b>. They are what 3-D adds: a form holds space, has weight, and has space around and through it.</p>
      <ul>
        <li><b>In the round</b>: a freestanding work, finished on every side, meant to be walked around.</li>
        <li><b>Relief</b>: forms raised from a background plane, seen from the front. In <b>high relief</b> they stand far out (half a cylinder, half a ball); in <b>low relief</b> (bas-relief) they barely rise.</li>
      </ul>
      <p>In the figure, a viewer (blue) walks all the way round a form in the round, and it changes at every step: the red ring is a hole from the side and a thin edge from the front. The second viewer can only pace in front of the relief. One photograph cannot show a form in the round, which is why the Selected Works asks for two views of each work.</p>`,
    cam: { target: [ST.round - 0.6, 2.4, 0], az: -14, el: 14, dist: 50 }, lit: 'inround', look: {}, scene: 'round',
    fig: "圆雕与浮雕",
  },
  {
    kicker: '1.1', title: "点与线", sub: "实际线、暗示线和轮廓线；空间中的金属丝绘画",
    body: `
      <p class="lede"><b>点</b>是一个位置：线开始、停止、转折或与另一条线相遇的地方。<b>线</b>是移动的点，在3D中它是实实在在的东西：一根金属丝、一根杆、一条边、一根线。</p>
      <ul>
        <li><b>实际线</b>：真实存在的线，比如弯曲的金属丝、木棍、细绳或焊接的杆。它有长度，几乎没有厚度，所以标出空间却不填满空间。</li>
        <li><b>暗示线</b>：由观者的眼睛补出的线，把排成一列的分开的东西连起来（一排小珠、一道目光、一个指向的手势）。</li>
        <li><b>轮廓线</b>：形体转向远离你的那条边。它随你走动而移动，因为从不同侧面看到的边是表面的不同部分。</li>
      </ul>
      <p>图中，一根红色金属丝在空间中自行画出线条，随后又被收回；红点标出它的两端。前方的${M.LINE.beads}颗蓝色小珠立在钉子上，彼此并不相碰，你却把它们读成一条上升的线：这就是暗示线。</p>
      <p>亚历山大·考尔德在1920年代和1930年代做的金属丝人像被称为空间中的绘画；1931年，马塞尔·杜尚把他的活动作品命名为<i>活动雕塑</i>（mobile）。在自己的创作中，试着把一根金属丝弯成一个形体而不剪断，并在素色墙前拍照，让线清晰可读。</p>`,
    cam: { target: [ST.line, 2.4, 0], az: -10, el: 12, dist: 30 }, lit: 'wire', look: {}, scene: 'line',
    fig: "穿过空间画出的线",
  },
  {
    kicker: '1.2', title: "形状与面", sub: "一张平板被弯曲、折叠和开槽",
    body: `
      <p class="lede"><b>形状</b>是有轮廓的平面区域：一个方形、一片叶子、一个剪影。<b>面</b>是空间中的平整表面，是用某种材料（纸板、金属板、胶合板、纸）做成的形状，有正面、背面和边缘。</p>
      <p>单独平放的一个面几乎还是一幅画。改变它，它才变成3D：</p>
      <ul>
        <li>把它<b>弯</b>成曲线，它就能自己立住，并在一侧围出空间。</li>
        <li>沿折痕<b>折</b>，两半以一定角度相接；每一道折都增加一条读作线的边。</li>
        <li>给两个面<b>开槽</b>（各从相反的一侧切开一半），它们就能滑合成一个十字，不用胶也能立住。</li>
      </ul>
      <p>图中，左边立着一张弯曲的板；中间，一张红色的板沿折痕折到${M.FOLD.max}°，又展平；右边，蓝色的面落到白色的面上，槽对槽插合。做面的研究（折纸、开槽卡纸）是在大尺寸制作之前，快速又便宜的形体试验方法。</p>`,
    cam: { target: [ST.plane, 1.8, 0], az: -20, el: 18, dist: 34 }, lit: 'fold', look: {}, scene: 'plane',
    fig: "弯曲、折叠和开槽的面",
  },
  {
    kicker: '1.3', title: "形体与体积", sub: "封闭与开放形体，几何与有机形体",
    body: `
      <p class="lede"><b>形体</b>是具有高度、宽度和深度的三维物体。<b>体积</b>是形体占据或围合的空间大小。</p>
      <ul>
        <li><b>封闭形体</b>：外表面连续；视线看不进也看不穿（立方体、石头）。</li>
        <li><b>开放形体</b>：空间进出并穿过它；由边、杆或缝隙构成（框架、笼子、金属丝绘画）。</li>
        <li><b>几何形体</b>：可度量、规则：立方体、圆柱、圆锥、球。</li>
        <li><b>有机形体</b>：不规则、流动，像生长出来的东西：卵石、骨头、贝壳。</li>
      </ul>
      <p>图中，三件作品在各自的底座上转动：一个封闭的几何立方体，一个封闭的有机形体，以及一个由十二条边构成的开放形体。三者都装得进同一个想象的盒子。红色的空间填满开放形体：边长${M.FORM.side} cm的立方体围合${M.FORM.side} × ${M.FORM.side} × ${M.FORM.side} = ${n0(M.FORM_VOL)} cm³，不论它是实心的还是只有棱边。体积是被界定的空间；其中有多少是材料，则是质量感，见下一页。</p>`,
    cam: { target: [ST.form, 2, 0], az: -8, el: 16, dist: 40 }, lit: 'volume', look: {}, scene: 'form',
    fig: "封闭、开放与围合的体积",
  },
  {
    kicker: '1.4', title: "质量感", sub: "体量、密度与视觉重量",
    body: `
      <p class="lede"><b>质量感</b>是一个形体含有多少实体材料、看上去有多重：即它的体量。两件作品可以围合相同的体积，却有非常不同的质量感。</p>
      <p>图中，一个实心方块（红色）和一个框架（蓝色）外形相同：每边${F.s} cm。一个剖切面从正面切入，再退回，显示每个深度处里面是什么。实心体从头到尾都是材料。框架由十二根边长${F.t} cm的方杆构成，材料共${n0(M.FRAME_VOL)} cm³，只有实心体${n0(M.FORM_VOL)} cm³的${pc(M.FRAME_SHARE)}。切过它的面得到一个环（占正方形的${pc(RING)}）；切过中间得到四个杆端（${pc(BARS)}）。</p>
      <ul>
        <li><b>实际重量</b>取决于材料：同样的方块，用泡沫、木头或青铜做都不同。</li>
        <li><b>视觉重量</b>是眼睛读到的：深色、致密、封闭、低矮的形体看上去重；浅色、开放、抬高或镂空的看上去轻，不论实际多重。</li>
      </ul>
      <p>写作品时，要说明你想要的质量感：“一个致密、封闭、感觉沉重的方块”比“一个方块”说得更多。</p>`,
    cam: { target: [ST.mass - 0.4, 2, 0], az: -24, el: 18, dist: 30 }, lit: 'solid', look: {}, scene: 'mass',
    fig: "体积相同，质量感不同",
  },
  {
    kicker: '1.5', title: "实空间与虚空间", sub: "正空间与负空间，空洞与开口",
    body: `
      <p class="lede">3D作品有两种空间。<b>实空间</b>（正空间）是材料所在之处。<b>虚空间</b>（负空间）是它周围、之间和穿过它的空间，它同样是作品的一部分。</p>
      <ul>
        <li><b>空洞</b>是直接穿过形体的开口：视线穿过它，看到后面的东西。</li>
        <li>各部分<b>之间</b>的空间（两个几乎相碰的形体）和作品<b>周围</b>的空间（它在房间里的剪影），和实体部分一样，都由艺术家塑造。</li>
      </ul>
      <p>图中，一个${SP.side} cm的方块打开一个方形空洞，空洞扩大到边长${SP.wMax} cm，再合上。最宽时，开口面积为${SP.wMax} × ${SP.wMax} = ${SP.wMax * SP.wMax} cm²，正面面积为${SP.side} × ${SP.side} = ${SP.side * SP.side} cm²：正面${pc(SPACE_MAX)}是虚空间，${pc(1 - SPACE_MAX)}是实空间。</p>
      <p>1931年，芭芭拉·赫普沃斯在一件小型雕刻上凿穿一个洞（<i>Pierced Form</i>，《镂空形体》）；镂空形体成为她创作的核心，后来也成为亨利·摩尔创作的核心。用一块石膏或泡沫试一试：只开一个口，然后从空洞与你的视线对齐的角度拍照。</p>`,
    cam: { target: [ST.space, 2.6, 0], az: -16, el: 10, dist: 26 }, lit: 'unoccupied', look: {}, scene: 'space',
    fig: "穿过体块的空洞",
  },
  {
    kicker: '1.6', title: "层", sub: "叠起的片层，重叠的部分",
    body: `
      <p class="lede"><b>层</b>是分层构成的作品中的一级：一叠纸板中的一片、一层砖、盖在另一张上的一张板。</p>
      <ul>
        <li><b>叠加的片层</b>：从平板材料上切出每一片的轮廓再叠起来；片层的边缘一级一级爬上形体，像地图上的等高线。</li>
        <li><b>重叠的层</b>：面或板一块立在另一块前面，观者透过或越过一层看到下一层。</li>
        <li>3D打印也是这样造形：一次一层薄层。</li>
      </ul>
      <p>图中，${LY.n}块厚${LY.th} mm的板一块一块落下（落下时为红色），叠成高${LY.n} × ${LY.th} = ${M.LAYER_H} mm的穹顶。它们的半径从${M.LAYER_R[0]} cm缩小到${M.LAYER_R[LY.n - 1]} cm，台阶状的边缘显示了形体是怎么做出来的：层既是结构，也是外观。</p>`,
    cam: { target: [ST.layer, 2, 0], az: -10, el: 18, dist: 26 }, lit: 'layers', look: {}, scene: 'layer',
    fig: "叠成形体的层",
  },
  {
    kicker: '1.7', title: "肌理", sub: "实际肌理与暗示肌理",
    body: `
      <p class="lede"><b>肌理</b>是表面的质感：粗糙、光滑、有凸脊、柔软、抛光。</p>
      <ul>
        <li><b>实际肌理</b>真实存在：指尖摸得到（刻出的凹槽、刮过的黏土、编织的纤维、铁锈）。</li>
        <li><b>暗示肌理</b>只是看上去：光滑的表面经绘制、印刷或上釉而显得有肌理。</li>
      </ul>
      <p>图中，一支触针（红色）划过两个同样宽的表面，每个表面${M.TEX_W} mm内有${TX.ridges}条凸脊。左边是真实的${TX.r} mm凸脊，把触针抬高${TX.r} mm又放下；上方的曲线（放大${TX.trace}×）记录每一处起伏。右边同样的凸脊只是画上去的，曲线是平的：眼睛读出了手指摸不到的肌理。</p>
      <p>3D中的肌理也随光线而变：实际肌理会投下细小的阴影，所以拍摄有肌理的作品时要用侧光，不要正面打光。</p>`,
    cam: { target: [ST.texture, 2, 0], az: -8, el: 24, dist: 28 }, lit: 'actual', look: {}, scene: 'texture',
    fig: "摸到的肌理与看到的肌理",
  },
  {
    kicker: '1.8', title: "色彩与明度", sub: "固有色，以及形体转向光时的明度",
    body: `
      <p class="lede"><b>色彩</b>是色相（红、蓝）及其纯度。<b>明度</b>是色彩的明暗程度。在3D形体上，明度不只是涂上去的：光线造就了它。</p>
      <ul>
        <li><b>固有色</b>：材料或颜料本身的颜色，红陶土、白石膏、绿铜。</li>
        <li>朝向光的面亮，背离光的面暗。形体转动时，每个面经历完整的明度范围，而固有色保持不变。</li>
      </ul>
      <p>图中，一个白色立方体和一个红色立方体在固定光源（蓝色箭头）下转一圈。A面起初正对你，与光相距${M.faceOff(0)}°，明度为最亮的${pc(M.faceValue(0))}；正对光时最亮，背离光时最暗。红色立方体始终是红的：一种固有色，多种明度。后面的明度色阶从浅到深分四级。</p>
      <p>所以3D中的色彩选择包括材料本身的颜色、你加上去的任何表面处理（颜料、釉、铜锈），以及作品展示和拍摄时光线落在哪里。</p>`,
    cam: { target: [ST.value, 1.8, 1], az: -6, el: 14, dist: 32 }, lit: 'redCube', look: {}, scene: 'value',
    fig: "一种固有色，多种明度",
  },
  {
    kicker: '1.9', title: "不透明度与透明度", sub: "表面遮住什么，露出什么",
    body: `
      <p class="lede"><b>不透明度</b>是材料遮挡光线和视线的程度。<b>不透明</b>的材料（木头、黏土、金属）遮住后面的东西；<b>半透明</b>的材料（磨砂亚克力、薄纸、薄布）让光透过，但使后面的东西模糊；<b>透明</b>的材料（透明玻璃、透明亚克力、水）让你直接看穿。</p>
      <p>图中，一个盒子的壁从完全不透明渐变到${pc(M.OPA.lo)}不透明，再变回来。里面的红色形体先被遮住，再隐约可见，然后一览无余。形体本身没有任何变化：变的只是周围表面透出什么。</p>
      <ul>
        <li>透明和半透明的层让观者同时看到多个深度，还让光穿过并给空间染色。</li>
        <li>不透明的外皮能把内部保密，其上的一个开口（空洞、窗口）决定了看见什么。</li>
      </ul>
      <p>拍摄半透明的作品时，从背后或侧面打光，让透过的光显现出来。</p>`,
    cam: { target: [ST.opacity, 2, 0], az: -14, el: 14, dist: 26 }, lit: 'walls', look: {}, scene: 'opacity',
    fig: "从不透明到透明",
  },
  {
    kicker: '1.10', title: "时间", sub: "动态、短暂和表演性的作品；观者的行走",
    body: `
      <p class="lede"><b>时间</b>是3D作品最自然运用的要素，因为观者是随时间与作品相遇的。</p>
      <ul>
        <li><b>动态</b>作品会动：靠空气、水、马达或一次触碰。图中，一片红色叶片每${M.TIME.vane} s转一圈。</li>
        <li><b>短暂</b>作品被做成会变化或消失：冰、沙、树叶、食物、雨中的粉笔线。图中，一块冰融化，直到只剩${pc(1 - M.TIME.melt)}。安迪·戈兹沃西在户外用冰、树叶和石头做作品，它们会融化、被风吹散或腐烂；许多只以他的照片留存。</li>
        <li><b>表演与装置</b>在观者在场时展开，观者穿行其中的路径也是作品的一部分。</li>
        <li>即使是静止的作品，观看也需要时间：绕圆雕走一圈（开篇的图）就是一连串视角。</li>
      </ul>
      <p>CED接受3D作品使用视频或影片的静帧。对于会动或会融化的作品，选择能显示变化的图像：前后各一张，或作品运动中的两个时刻。</p>`,
    cam: { target: [ST.time - 0.4, 2.6, 0], az: -8, el: 12, dist: 34 }, lit: 'vane', look: {}, scene: 'time',
    fig: "会动的作品，会融化的作品",
  },
  {
    kicker: '1.11', title: "十五个要素，以及它们在哪里评分", sub: "3D技能的视觉佐证",
    body: `
      <p class="lede">The ${EL.length} elements the CED lists, each as a small work. In the figure each in turn steps up on a red plinth.</p>
      ${elTable}
      <p>The elements are not a checklist to tick in one work: they are the vocabulary for describing and making decisions. They are scored as visual evidence of 3-D skills, in row D of the Sustained Investigation and criterion B of the Selected Works:</p>
      ${q("粗浅和中等的2D/3D/绘画技能的视觉佐证。· 中等和良好的2D/3D/绘画技能的视觉佐证。· 良好和出色的2D/3D/绘画技能的视觉佐证。", "Sustained Investigation，D行，得分1 · 2 · 3")}
      <p>The CED lists what making skilled work includes: selecting specific skills to develop, developing them through practice, experimentation and revision, and identifying them in a work with visual evidence from the work. In practice: name the element you are working on (“the void”, “the layers”), make it visible, and show it in your images.</p>`,
    cam: { target: [ST.sampler, 0.6, 0.4], az: -4, el: 38, dist: 46 }, lit: 'elements', look: {}, scene: 'sampler',
    fig: "十五个要素",
  },
];

const deg = s => Math.round(M.faceAz(M.clk(s, 'value')));
export const PLATES = {
  gallery: { text: "房间的地面：作品与观者共用它。", facts: () => [['viewers', '2']] },
  relief: { text: "浮雕：从背景面上凸起的形体，供从正面观看。高浮雕凸出很多；低浮雕几乎不凸起。", facts: () => [["观看角度", "正面"], ['back', "附着于平面"]] },
  inround: { text: "圆雕：独立站立，各面都完成。从侧面看，环是一个洞；从正面看，是一条细边。", facts: s => [["观众在", `${Math.round(M.viewAz(M.U(s, 'round')))}°`]] },
  viewer: { text: "观众：一位绕圆雕走完一整圈；另一位只能在浮雕前来回走动。", facts: s => [['walk', `${Math.round(M.viewAz(M.U(s, 'round')))}° / 360°`], ["一圈", `${M.RUN.round} s`]] },
  wire: { text: "实际线：一根有长度、几乎没有厚度的金属丝，标出空间却不填满空间。", facts: s => { const l = M.lineU(M.U(s, 'line')); return [['drawn', pc(l.head - l.tail)]]; } },
  points: { text: "点：线开始的地方，以及线端现在所在的地方。", facts: () => [['points', '2']] },
  beads: { text: "暗示线：分开的小珠排成一列，由眼睛连起来。", facts: () => [['beads', `${M.LINE.beads}`], ['touching', 'none']] },
  bent: { text: "弯曲的面：呈曲线时能自己立住，并在内侧围住空间。", facts: () => [['joins', 'none']] },
  fold: { text: "折叠的面：一道折痕，两半以一定角度相接。折痕读作一条线。", facts: s => [['fold', `${Math.round(M.foldDeg(M.U(s, 'plane')))}°`], ['most', `${M.FOLD.max}°`]] },
  slot: { text: "开槽的面：各从相反的边切开一半，所以不用胶就能滑合成十字。", facts: s => [['engaged', pc(M.slotU(M.U(s, 'plane')))]] },
  closed: { text: "封闭形体：外表面连续。立方体是几何形体；卵石般的形体是有机形体。", facts: () => [['size', `${M.FORM.side} cm`]] },
  frame: { text: "开放形体：十二条边，没有面；空间从中穿过。", facts: () => [['edges', '12']] },
  volume: { text: "体积：开放形体围合的空间，和实心立方体的一样。", facts: s => [['filled', `${n0(Math.round(M.FORM_VOL * M.formFill(M.U(s, 'form'))))} cm³`], ['whole', `${n0(M.FORM_VOL)} cm³`]] },
  section: { text: "剖切面：从正面切入，显示该深度处每个方块里面是什么。", facts: s => { const z = M.cutZ(M.clk(s, 'mass')); return [['depth', `${Math.round(z)} cm`], ['solid', "100%材料"], ['frame', pc(M.frameSection(z))]]; } },
  solid: { text: "实心方块：从头到尾都是材料。全是质量。", facts: () => [['material', `${n0(M.FORM_VOL)} cm³`]] },
  lattice: { text: "方杆框架：外形尺寸相同，质量只有十分之一。", facts: () => [['bars', `12根，每根${F.t} cm见方`], ['material', `${n0(M.FRAME_VOL)} cm³`], ["占实心的", pc(M.FRAME_SHARE)]] },
  occupied: { text: "实空间：方块的材料所在之处。", facts: s => [['occupied', pc(1 - M.voidShare(M.voidW(M.U(s, 'space'))))]] },
  unoccupied: { text: "虚空间：穿过方块的空洞，虽然那里什么也没有，却是形体的一部分。", facts: s => { const w = M.voidW(M.U(s, 'space')); return [['opening', `${w.toFixed(1)} cm见方`], ["占正面的", pc(M.voidShare(w))]]; } },
  layers: { text: "层：板被切成逐渐变小的圆再叠起；台阶状的边缘显示形体是怎么做出来的。", facts: s => { const k = M.layersDown(M.U(s, 'layer')); return [['placed', `${k} of ${LY.n}`], ['height', `${k * LY.th} mm`]]; } },
  stylus: { text: "触针像指尖：只有表面真的凸起时它才抬高。上方的曲线记录它的高度。", facts: s => { const x = M.stylusX(M.clk(s, 'texture')); return [['along', `${Math.round(x)} mm`], ['height', `${M.texH(x).toFixed(1)} mm`]]; } },
  actual: { text: "实际肌理：真实的凸脊，摸得到。", facts: () => [['ridges', `${TX.ridges}`], ['each', `高${TX.r} mm`]] },
  implied: { text: "暗示肌理：同样的凸脊只是画上去的。表面是光滑的。", facts: () => [['height', "0 mm"]] },
  scale: { text: "明度色阶：由浅到深，分四级。", facts: () => [['steps', '4']] },
  whiteCube: { text: "白色立方体：没有色相，所以转动时只有明度在变。", facts: s => [['turned', `${deg(s)}°`], ["A面", pc(M.faceValue(deg(s)))]] },
  redCube: { text: "红色立方体：每个面的固有色都是红色；转向和转离光时，每个面的明度在变化。", facts: s => [['turned', `${deg(s)}°`], ["A面距光源", `${M.faceOff(deg(s))}°`], ["A面明度", pc(M.faceValue(deg(s)))]] },
  light: { text: "光源：固定，来自左前方。每个面被照亮的程度取决于它正对光的程度。", facts: () => [['moves', 'never']] },
  inner: { text: "里面的形体：它从不改变。变的只是周围的壁。", facts: () => [['parts', "一个圆鼓和一个球"]] },
  walls: { text: "壁：同一种材料，不透明度在变，从不透明经半透明到近乎透明。", facts: s => { const o = M.wallOpacity(M.clk(s, 'opacity')); return [['opacity', pc(o)], ['', M.opaWord(o)]]; } },
  vane: { text: "动态作品：枢轴上的一片叶片，在转动。", facts: () => [["转一圈", `${M.TIME.vane} s`]] },
  ice: { text: "短暂作品：一块冰融化在托盘里。", facts: s => [['left', pc(M.iceLeft(M.U(s, 'time')))]] },
  elements: { text: 'The fifteen elements, in the CED’s order, each as a small work.', facts: s => [['now', `${M.sampleAt(s) + 1}. ${EL[M.sampleAt(s)]}`]] },
};
