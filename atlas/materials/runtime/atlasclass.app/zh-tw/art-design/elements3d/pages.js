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
const elTable = `<table class="data"><tr><th></th><th>元素</th><th>圖中</th></tr>${[
  "底座上的一顆球", "在空間中畫出的鐵絲", "平放的方形平面", "立起的薄板", "疊起的四塊板子",
  "一個立方體", "圍出透明空間的開放式框架", "沉重的深色塊體", "圍著洞的環", "摸得到的凸脊",
  "一個藍色立方體", "由亮到暗的四個階段", "遮住球的板子", "讓球看得見的透明板", "會轉動的風葉",
].map((d, i) => `<tr><td>${i + 1}</td><td>${EL[i]}</td><td>${d}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第 1 章", title: "3-D 設計的元素", sub: "點、線、平面、形體、體積、量感與空間",
    body: `
      <p class="lede">A drawing sits on a flat surface and is seen from one place. A sculpture stands in the same room as you: it has a back, it takes up space, and you have to move to see all of it.</p>
      <p>The CED names the parts of the visual language you are scored on in the 3-D portfolio:</p>
      ${q(`3-D 技能：運用三度空間的元素與原則——${M.CED_3D}`, 'CED')}
      <p>Before the semicolon are the <b>elements</b> (${EL.length} of them), the raw parts a work is made of. After it are the <b>principles</b> (${PR.length}), the ways those parts are arranged; they are Chapter 2. Set the list beside the 2-D portfolio's and three elements are new: <b>${M.ADDED.join('</b>, <b>')}</b>. They are what 3-D adds: a form holds space, has weight, and has space around and through it.</p>
      <ul>
        <li><b>In the round</b>: a freestanding work, finished on every side, meant to be walked around.</li>
        <li><b>Relief</b>: forms raised from a background plane, seen from the front. In <b>high relief</b> they stand far out (half a cylinder, half a ball); in <b>low relief</b> (bas-relief) they barely rise.</li>
      </ul>
      <p>In the figure, a viewer (blue) walks all the way round a form in the round, and it changes at every step: the red ring is a hole from the side and a thin edge from the front. The second viewer can only pace in front of the relief. One photograph cannot show a form in the round, which is why the Selected Works asks for two views of each work.</p>`,
    cam: { target: [ST.round - 0.6, 2.4, 0], az: -14, el: 14, dist: 50 }, lit: 'inround', look: {}, scene: 'round',
    fig: "圓雕與浮雕",
  },
  {
    kicker: '1.1', title: "點與線", sub: "實際的線、隱含的線與輪廓線；在空間中畫的鐵絲畫",
    body: `
<p class="lede"><b>點</b>是一個位置：線開始、結束、轉折，或與另一條線相遇的地方。<b>線</b>是移動過的點，在 3-D 中它是真實存在的東西：鐵絲、桿件、邊緣、細線。</p>
<ul>
<li><b>實際的線</b>：實體的線，例如彎折的鐵絲、木棍、繩子或焊接的細桿。它有長度而幾乎沒有粗細，所以能標出空間而不填滿空間。</li>
<li><b>隱含的線</b>：由觀者的眼睛補上的線，把排成一列的分離物件連起來（一排珠子、一道視線、一個手勢的指向）。</li>
<li><b>輪廓線</b>：形體轉離你視線的邊緣。它會隨著你走動而移動，因為從不同方向看到的邊緣，是表面上不同的部分。</li>
</ul>
<p>圖中，一條紅色鐵絲在空間中自行畫出線條，然後又收回；紅色的點標出它的兩端。前方有 ${M.LINE.beads} 顆立在小柱上的藍色珠子，彼此從未相碰，你卻把它們讀成一條向上的線：這就是隱含的線。</p>
<p>Alexander Calder 在 1920 與 1930 年代做的鐵絲人像，被形容為空間中的素描；1931 年，Marcel Duchamp 將他的動態作品命名為<i>動態雕塑</i>（mobile）。在自己的創作中，試著把一條鐵絲彎成一個形體而不剪斷它，並在素色牆面前拍照，讓線條清楚可讀。</p>`,
    cam: { target: [ST.line, 2.4, 0], az: -10, el: 12, dist: 30 }, lit: 'wire', look: {}, scene: 'line',
    fig: "穿過空間的一條線",
  },
  {
    kicker: '1.2', title: "形狀與平面", sub: "彎曲、摺疊與開槽的平板",
    body: `
<p class="lede"><b>形狀</b>是有輪廓的平面區域：正方形、葉子、剪紙。<b>平面</b>是空間中的平坦表面，是由某種材料（紙板、金屬板、合板、紙）做成的形狀，有正面、背面與邊緣。</p>
<p>單獨一片平放的平面幾乎還是一幅畫。你改變它之後，它才變成 3-D：</p>
<ul>
<li>把它<b>彎</b>成曲面，它就能自己站立，並在一側圍出空間。</li>
<li>沿著摺痕<b>摺</b>起來，兩半以一個角度相接；每一道摺都多出一條邊，讀起來像一條線。</li>
<li>把兩片平面<b>開槽</b>（各從相反側切到一半），它們就能不用膠水，滑合成一個站立的十字。</li>
</ul>
<p>圖中，左邊立著一片彎曲的板；中間，一片紅色板子沿摺痕摺到 ${M.FOLD.max}°，再攤平；右邊，藍色平面落到白色平面上，槽對著槽。平面習作（摺紙、開槽卡紙）是在放大製作前，又快又省地測試形體的方法。</p>`,
    cam: { target: [ST.plane, 1.8, 0], az: -20, el: 18, dist: 34 }, lit: 'fold', look: {}, scene: 'plane',
    fig: "彎曲、摺疊與開槽的平面",
  },
  {
    kicker: '1.3', title: "形體與體積", sub: "封閉與開放、幾何與有機",
    body: `
<p class="lede"><b>形體</b>是有高度、寬度與深度的三度空間物件。<b>體積</b>是形體佔據或圍出的空間大小。</p>
<ul>
<li><b>封閉形體</b>：外表面連續；眼睛看不進去也看不穿（立方體、石頭）。</li>
<li><b>開放形體</b>：空間可以進入並穿過它；由邊緣、桿件或縫隙構成（框架、籠子、鐵絲畫）。</li>
<li><b>幾何形體</b>：經過度量而規則：立方體、圓柱、圓錐、球體。</li>
<li><b>有機形體</b>：不規則而流動，像生長出來的東西：鵝卵石、骨頭、貝殼。</li>
</ul>
<p>圖中，三件作品在底座上轉動：封閉的幾何立方體、封閉的有機形體，以及由十二條邊構成的開放形體。三者都放得進同一個想像的盒子。紅色空間填滿了開放的那一件：一個 ${M.FORM.side} cm 的立方體，不論實心還是只有邊框，圍出的都是 ${M.FORM.side} × ${M.FORM.side} × ${M.FORM.side} = ${n0(M.FORM_VOL)} cm³。體積是被界定的空間；其中有多少是材料，就是量感，留到下一頁。</p>`,
    cam: { target: [ST.form, 2, 0], az: -8, el: 16, dist: 40 }, lit: 'volume', look: {}, scene: 'form',
    fig: "封閉、開放與圍出的體積",
  },
  {
    kicker: '1.4', title: "量感", sub: "體量、密度與感知的重量",
    body: `
<p class="lede"><b>量感</b>是一個形體有多少實心材料，以及它看起來多重：它的體量。兩件作品可以圍出相同的體積，量感卻差很多。</p>
<p>圖中，一個實心塊（紅色）和一個框架（藍色）外形相同：每邊 ${F.s} cm。一道切面從正面切入，再退回來，顯示每個深度的內部。實心塊從頭到尾都是材料。框架是十二根 ${F.t} cm 見方的桿件，材料共 ${n0(M.FRAME_VOL)} cm³，只有實心塊 ${n0(M.FORM_VOL)} cm³ 中的 ${pc(M.FRAME_SHARE)}。穿過它的面切開，看到的是一個環（佔方形的 ${pc(RING)}）；穿過中間切開，看到的是四個桿件斷面（${pc(BARS)}）。</p>
<ul>
<li><b>實際重量</b>取決於材料：同一個塊體，用泡棉、木頭或青銅做，重量各不相同。</li>
<li><b>感知的重量</b>是眼睛讀到的：深色、緻密、封閉、低矮的形體看起來重；淺色、開放、抬高或穿孔的形體看起來輕，不管實際多重。</li>
</ul>
<p>寫到一件作品時，要說出你想要的量感：「緻密而封閉、感覺很重的塊體」比「一個塊體」說得多。</p>`,
    cam: { target: [ST.mass - 0.4, 2, 0], az: -24, el: 18, dist: 30 }, lit: 'solid', look: {}, scene: 'mass',
    fig: "相同體積，不同量感",
  },
  {
    kicker: '1.5', title: "實體空間與虛空空間", sub: "正空間與負空間、空洞與開口",
    body: `
<p class="lede">3-D 作品有兩種空間。<b>實體空間</b>（正空間）是材料所在之處。<b>虛空空間</b>（負空間）是它周圍、之間與穿過它的空間，同樣也是作品的一部分。</p>
<ul>
<li><b>空洞</b>是貫穿形體的開口：眼睛能穿過它，看到後面的東西。</li>
<li>各部分<b>之間</b>的空間（兩個幾乎相碰的形體），以及作品<b>周圍</b>的空間（它在房間中的剪影），和實心的部分一樣，都是藝術家塑造出來的。</li>
</ul>
<p>圖中，一個 ${SP.side} cm 的方塊打開一個方形空洞，寬度增加到 ${SP.wMax} cm 再閉合。最寬時，開口是 ${SP.wMax} × ${SP.wMax} = ${SP.wMax * SP.wMax} cm²，佔 ${SP.side} × ${SP.side} = ${SP.side * SP.side} cm² 的正面：正面有 ${pc(SPACE_MAX)} 是虛空，${pc(1 - SPACE_MAX)} 是實體。</p>
<p>1931 年，Barbara Hepworth 在一件小型雕刻（<i>Pierced Form</i>）中鑿穿一個洞；穿孔形體成為她作品的核心，後來也成為 Henry Moore 的核心。拿一塊石膏或泡棉試試：只切一個開口，然後從空洞對準你視線的角度拍下作品。</p>`,
    cam: { target: [ST.space, 2.6, 0], az: -16, el: 10, dist: 26 }, lit: 'unoccupied', look: {}, scene: 'space',
    fig: "穿過量體的空洞",
  },
  {
    kicker: '1.6', title: "層", sub: "層疊的段落、重疊的部分",
    body: `
<p class="lede"><b>層</b>是以層次建構的作品中的一個層級：疊起的紙板切片、一排磚、蓋在另一張上的一張板。</p>
<ul>
<li><b>層疊的段落</b>：從平板材料上切下每片的輪廓，再疊起來；切片的邊緣像地圖上的等高線，一階一階地爬升形體。</li>
<li><b>重疊的層</b>：平面或板子一片放在另一片前面，讓觀者透過或越過一片看向下一片。</li>
<li>3-D 列印也用同樣的方式成形，一次一層薄薄的材料。</li>
</ul>
<p>圖中，${LY.n} 塊厚 ${LY.th} mm 的板子一次落下一塊（下落時為紅色），疊成高 ${LY.n} × ${LY.th} = ${M.LAYER_H} mm 的圓頂。它們的半徑從 ${M.LAYER_R[0]} cm 縮小到 ${M.LAYER_R[LY.n - 1]} cm，階梯狀的邊緣顯示了形體是怎麼做出來的：層既是結構，也是外觀。</p>`,
    cam: { target: [ST.layer, 2, 0], az: -10, el: 18, dist: 26 }, lit: 'layers', look: {}, scene: 'layer',
    fig: "層疊成形體",
  },
  {
    kicker: '1.7', title: "質感", sub: "實際與隱含",
    body: `
<p class="lede"><b>質感</b>是表面的性質：粗糙、光滑、有凸脊、柔軟、拋光。</p>
<ul>
<li><b>實際質感</b>是實際存在的：用指尖就能摸到（雕刻的溝槽、耙過的黏土、編織的纖維、鐵鏽）。</li>
<li><b>隱含質感</b>只能用看的：光滑的表面經過繪製、印刷或上釉，看起來有質感。</li>
</ul>
<p>圖中，一支觸針（紅色）滑過兩個同寬的表面，在 ${M.TEX_W} mm 內有 ${TX.ridges} 道凸脊。左邊是真實的 ${TX.r} mm 凸脊，把它抬高 ${TX.r} mm，再讓它落下；上方的軌跡（高度放大 ${TX.trace} 倍）記錄了每一個起伏。右邊同樣的凸脊只是畫上去的，軌跡是平的：眼睛讀到了手指摸不到的質感。</p>
<p>3-D 的質感也會隨光線改變：實際質感會投下微小的陰影，所以拍攝有質感的作品時，光要從側面來，不要從正面直射。</p>`,
    cam: { target: [ST.texture, 2, 0], az: -8, el: 24, dist: 28 }, lit: 'actual', look: {}, scene: 'texture',
    fig: "摸得到的質感與看得到的質感",
  },
  {
    kicker: '1.8', title: "色彩與明度", sub: "固有色，以及形體轉向光時的明度",
    body: `
<p class="lede"><b>色彩</b>是色相（紅、藍）及其強度。<b>明度</b>是色彩的明暗。在 3-D 形體上，明度不只是畫出來的：光會造出明度。</p>
<ul>
<li><b>固有色</b>：材料或顏料本身的顏色，紅陶土、白石膏、綠銅。</li>
<li>朝向光的面是亮的；背向光的面是暗的。形體轉動時，每個面都走過它全部的明度範圍，固有色卻維持不變。</li>
</ul>
<p>圖中，一個白色立方體與一個紅色立方體在固定光源（藍色箭頭）下轉一圈。A 面一開始正對你，與光源夾 ${M.faceOff(0)}°，是它最亮明度的 ${pc(M.faceValue(0))}；正對光源時最亮，背向光源時最暗。紅色立方體自始至終都是紅的：一種固有色，許多種明度。後方的明度尺分四階，由亮到暗。</p>
<p>所以 3-D 中的色彩選擇，包括材料本身的顏色、你加上去的任何表面處理（顏料、釉、銅綠），以及作品展出與拍攝時光會落在哪裡。</p>`,
    cam: { target: [ST.value, 1.8, 1], az: -6, el: 14, dist: 32 }, lit: 'redCube', look: {}, scene: 'value',
    fig: "一種固有色，許多種明度",
  },
  {
    kicker: '1.9', title: "不透明與透明", sub: "表面遮住什麼，又讓什麼看得見",
    body: `
<p class="lede"><b>不透明度</b>是材料擋住光線與視線的程度。<b>不透明</b>的材料（木頭、黏土、金屬）會遮住後面的東西；<b>半透明</b>的材料（霧面壓克力、薄紙、薄布）讓光穿過，卻使後面的東西模糊；<b>透明</b>的材料（透明玻璃、透明壓克力、水）則讓你直接看穿。</p>
<p>圖中，盒子的壁面從完全不透明漸變為 ${pc(M.OPA.lo)} 不透明，再變回來。裡面的紅色形體先是被藏住，接著隱約瞥見，最後看得一清二楚。形體本身沒有任何改變：改變的只是周圍的表面讓人看到什麼。</p>
<ul>
<li>透明與半透明的層，讓觀者同時看到好幾層深度，也讓光穿過並為空間染上顏色。</li>
<li>不透明的外皮可以把內部保密，而外皮上的單一開口（空洞、窗）決定了看得到什麼。</li>
</ul>
<p>拍攝半透明的作品時，從後方或側面打光，才能讓穿過它的光顯現出來。</p>`,
    cam: { target: [ST.opacity, 2, 0], az: -14, el: 14, dist: 26 }, lit: 'walls', look: {}, scene: 'opacity',
    fig: "從不透明到透明",
  },
  {
    kicker: '1.10', title: "時間", sub: "動態、短暫與表演性作品；觀者的行走",
    body: `
<p class="lede"><b>時間</b>是 3-D 作品最自然使用的元素，因為觀者是隨著時間與作品相遇。</p>
<ul>
<li><b>動態</b>作品會動：靠空氣、水、馬達或觸碰。圖中，一片紅色風葉每 ${M.TIME.vane} s 轉一圈。</li>
<li><b>短暫</b>作品被設計成會改變或消失：冰、沙、樹葉、食物、雨中的一道粉筆線。圖中，一塊冰融化，直到只剩下 ${pc(1 - M.TIME.melt)}。Andy Goldsworthy 在戶外用冰、樹葉與石頭創作，這些作品會融化、被吹散或腐朽；許多作品只留下他拍的照片。</li>
<li><b>表演與裝置</b>在觀者在場時展開，觀者穿過它們的路徑也是作品的一部分。</li>
<li>就連靜止的作品也需要時間來看：繞著圓雕走一圈（本章開頭），就是一連串的視角。</li>
</ul>
<p>CED 接受 3-D 作品使用影片的靜態畫面。對於會動或會融化的作品，選擇能顯示變化的圖像：一張前、一張後，或作品在運動中的兩個時間點。</p>`,
    cam: { target: [ST.time - 0.4, 2.6, 0], az: -8, el: 12, dist: 34 }, lit: 'vane', look: {}, scene: 'time',
    fig: "會動的作品，會融化的作品",
  },
  {
    kicker: '1.11', title: "十五個元素，以及它們在哪裡計分", sub: "3-D 技能的視覺佐證",
    body: `
      <p class="lede">The ${EL.length} elements the CED lists, each as a small work. In the figure each in turn steps up on a red plinth.</p>
      ${elTable}
      <p>The elements are not a checklist to tick in one work: they are the vocabulary for describing and making decisions. They are scored as visual evidence of 3-D skills, in row D of the Sustained Investigation and criterion B of the Selected Works:</p>
      ${q("基本與中等 2-D/3-D/Drawing 技能的視覺佐證。 · 中等與良好 2-D/3-D/Drawing 技能的視覺佐證。 · 良好與進階 2-D/3-D/Drawing 技能的視覺佐證。", "Sustained Investigation，D 列，分數 1 · 2 · 3")}
      <p>The CED lists what making skilled work includes: selecting specific skills to develop, developing them through practice, experimentation and revision, and identifying them in a work with visual evidence from the work. In practice: name the element you are working on (“the void”, “the layers”), make it visible, and show it in your images.</p>`,
    cam: { target: [ST.sampler, 0.6, 0.4], az: -4, el: 38, dist: 46 }, lit: 'elements', look: {}, scene: 'sampler',
    fig: "十五個元素",
  },
];

const deg = s => Math.round(M.faceAz(M.clk(s, 'value')));
export const PLATES = {
  gallery: { text: "房間的地板：作品與觀者共用這片地板。", facts: () => [['viewers', '2']] },
  relief: { text: "浮雕：形體從背景平面凸起，設計成從正面觀看。高浮雕凸出很多；低浮雕幾乎不凸起。", facts: () => [["觀看位置", "正面"], ['back', "附著於平面"]] },
  inround: { text: "圓雕：可自由站立、各面都完成。從側面看，環是一個洞；從正面看，是一道細邊。", facts: s => [["觀者在", `${Math.round(M.viewAz(M.U(s, 'round')))}°`]] },
  viewer: { text: "觀者：一位繞著圓雕走了一整圈；另一位只能在浮雕前踱步。", facts: s => [['walk', `${Math.round(M.viewAz(M.U(s, 'round')))}°／360°`], ["一圈", `${M.RUN.round} s`]] },
  wire: { text: "實際的線：有長度而幾乎沒有粗細的鐵絲，標出空間而不填滿空間。", facts: s => { const l = M.lineU(M.U(s, 'line')); return [['drawn', pc(l.head - l.tail)]]; } },
  points: { text: "點：線開始的地方，以及它的尖端現在的位置。", facts: () => [['points', '2']] },
  beads: { text: "隱含的線：分離的珠子排成一列，由眼睛連起來。", facts: () => [['beads', `${M.LINE.beads}`], ['touching', 'none']] },
  bent: { text: "彎曲的平面：彎成曲面後可自己站立，並在內側圍出空間。", facts: () => [['joins', 'none']] },
  fold: { text: "摺疊的平面：一道摺痕，兩半以一個角度相接。摺痕讀起來像一條線。", facts: s => [['fold', `${Math.round(M.foldDeg(M.U(s, 'plane')))}°`], ['most', `${M.FOLD.max}°`]] },
  slot: { text: "開槽的平面：各從相反的邊切到一半，所以不用膠水，就能滑合成一個十字。", facts: s => [['engaged', pc(M.slotU(M.U(s, 'plane')))]] },
  closed: { text: "封閉形體：連續的外表面。立方體是幾何形體；像鵝卵石的形體是有機形體。", facts: () => [['size', `${M.FORM.side} cm`]] },
  frame: { text: "開放形體：十二條邊，沒有面；空間可以穿過它。", facts: () => [['edges', '12']] },
  volume: { text: "體積：開放形體圍出的空間，與實心立方體相同。", facts: s => [['filled', `${n0(Math.round(M.FORM_VOL * M.formFill(M.U(s, 'form'))))} cm³`], ['whole', `${n0(M.FORM_VOL)} cm³`]] },
  section: { text: "切面：從正面切入，顯示每個塊體在該深度的內部。", facts: s => { const z = M.cutZ(M.clk(s, 'mass')); return [['depth', `${Math.round(z)} cm`], ['solid', "100% 材料"], ['frame', pc(M.frameSection(z))]]; } },
  solid: { text: "實心塊：從頭到尾都是材料。全是量感。", facts: () => [['material', `${n0(M.FORM_VOL)} cm³`]] },
  lattice: { text: "方形桿件構成的框架：外形大小相同，量感是十分之一。", facts: () => [['bars', `12 根，每根 ${F.t} cm 見方`], ['material', `${n0(M.FRAME_VOL)} cm³`], ["佔實心的", pc(M.FRAME_SHARE)]] },
  occupied: { text: "實體空間：塊體材料所在之處。", facts: s => [['occupied', pc(1 - M.voidShare(M.voidW(M.U(s, 'space'))))]] },
  unoccupied: { text: "虛空空間：貫穿塊體的空洞，雖然什麼都沒有，卻是形體的一部分。", facts: s => { const w = M.voidW(M.U(s, 'space')); return [['opening', `${w.toFixed(1)} cm 見方`], ["佔正面的", pc(M.voidShare(w))]]; } },
  layers: { text: "層：板子切成逐漸縮小的圓並疊起；階梯狀的邊緣顯示形體是怎麼做出來的。", facts: s => { const k = M.layersDown(M.U(s, 'layer')); return [['placed', `${k} of ${LY.n}`], ['height', `${k * LY.th} mm`]]; } },
  stylus: { text: "觸針像指尖一樣：只有在表面真的隆起時才會升高。上方的軌跡記錄它的高度。", facts: s => { const x = M.stylusX(M.clk(s, 'texture')); return [['along', `${Math.round(x)} mm`], ['height', `${M.texH(x).toFixed(1)} mm`]]; } },
  actual: { text: "實際質感：摸得到的真實凸脊。", facts: () => [['ridges', `${TX.ridges}`], ['each', `高 ${TX.r} mm`]] },
  implied: { text: "隱含質感：同樣的凸脊只是畫上去的。表面是光滑的。", facts: () => [['height', "0 mm"]] },
  scale: { text: "明度尺：由亮到暗的四個階段。", facts: () => [['steps', '4']] },
  whiteCube: { text: "白色立方體：沒有色相，所以轉動時只有明度改變。", facts: s => [['turned', `${deg(s)}°`], ["A 面", pc(M.faceValue(deg(s)))]] },
  redCube: { text: "紅色立方體：每個面的固有色都是紅色；每個面的明度，隨它轉向或轉離光源而改變。", facts: s => [['turned', `${deg(s)}°`], ["A 面與光源的夾角", `${M.faceOff(deg(s))}°`], ["A 面明度", pc(M.faceValue(deg(s)))]] },
  light: { text: "光源：固定，來自左前方。每個面被照亮的程度，取決於它正對光源的程度。", facts: () => [['moves', 'never']] },
  inner: { text: "裡面的形體：它從不改變。改變的只是周圍的壁面。", facts: () => [['parts', "一個鼓和一顆球"]] },
  walls: { text: "壁面：同一種材料，不透明度從不透明、半透明變到近乎透明。", facts: s => { const o = M.wallOpacity(M.clk(s, 'opacity')); return [['opacity', pc(o)], ['', M.opaWord(o)]]; } },
  vane: { text: "動態作品：裝在轉軸上不斷轉動的風葉。", facts: () => [["轉一圈", `${M.TIME.vane} s`]] },
  ice: { text: "短暫作品：一塊冰融化到盤子裡。", facts: s => [['left', pc(M.iceLeft(M.U(s, 'time')))]] },
  elements: { text: 'The fifteen elements, in the CED’s order, each as a small work.', facts: s => [['now', `${M.sampleAt(s) + 1}. ${EL[M.sampleAt(s)]}`]] },
};
