// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const part = s => M.BONE[M.cycle(s, 'longbone', M.BONE.length).k];
const layer = s => M.LAYERS[M.cycle(s, 'skin', 3).k];
const nine = k => M.NINES.find(r => r.key === k);

export const PAGES = [
  {
    kicker: "第2章", title: "皮膚、骨骼與關節", sub: "外皮系統與骨骼系統",
    body: `
      <p class="lede">皮膚覆蓋身體,骨骼支撐身體。兩者都是活的器官:皮膚約每 ${M.SKIN_WEEKS} 週更新一次表面,而骨骼在一生中不斷被溶解、重建。</p>
<p>圖中是一根<b>長骨</b>,長度大於寬度,例如股骨或肱骨,畫成骨幹透明的樣子:</p>
${tbl(['part', "它是什麼"], M.BONE.map(b => [b.name, b.does]))}
<p>骨骼的功用不只是支撐身體。它們保護器官(顱骨、肋骨),作為肌肉的槓桿,儲存鈣和磷酸,在黃骨髓中儲存脂肪,並在紅骨髓中製造血球(造血作用),紅骨髓位於髖骨、胸骨、脊椎骨和長骨兩端的海綿骨中。</p>
<p>這一章先從皮膚和它的各層開始,接著是骨組織、骨如何生長與重塑、整個骨骼,以及骨與骨相接的關節。</p>`,
    cam: { target: [ST.longbone, 3.6, 0], az: -10, el: 14, dist: 42 }, lit: 'plate', look: {}, scene: 'longbone',
    fig: "一根長骨",
  },
  {
    kicker: '2.1', title: "皮膚的各層", sub: "表皮、真皮與皮下組織",
    body: `
      <p class="lede">皮膚連同毛髮、指甲和腺體,構成外皮系統,是身體最大的器官。它有 2 層,下面還有第 3 層把它固定住。</p>
<ul>
<li><b>表皮</b>是角質化的複層扁平上皮,沒有血管。它的細胞<b>角質細胞</b>在最深的一層由分裂產生,再被推向表面,充滿堅韌的蛋白質角蛋白,一路死去。圖中顯示它們上升並變扁。</li>
<li><b>真皮</b>是結締組織,富含膠原纖維和彈性纖維,容納血管、神經與觸覺受器、毛囊,以及汗腺和皮脂腺。</li>
<li><b>皮下組織</b>(皮下層)在皮膚本身之下,主要是脂肪:它保暖、儲存能量,並把皮膚固定在下面的肌肉上。</li>
</ul>
${tbl(["層(由上到下)", "裡面有什麼"], M.STRATA.map(x => [x.name, x.is]))}
<p>身體大部分地方是薄皮膚,有 4 層;手掌與腳底的厚皮膚有 5 層,多了透明層。角質層約每 ${M.SKIN_WEEKS} 週脫落並更新一次。</p>`,
    cam: { target: [ST.skin, 3.6, 0], az: -24, el: 16, dist: 30 }, lit: 'epidermis', look: {}, scene: 'skin',
    fig: "皮膚的切面",
  },
  {
    kicker: '2.1', title: "皮膚的功用,以及燒傷", sub: "保護、體溫、維生素 D;九分法",
    body: `
      <p class="lede">皮膚是阻擋水分流失、微生物和紫外線的屏障,是一個感覺器官,也是身體調節體溫的主要方式之一。</p>
<ul>
<li><b>體溫</b>:身體熱的時候,<b>外泌汗腺</b>分泌汗水,汗水蒸發時帶走熱量,真皮的血管也會變寬以散熱。冷的時候,血管則會變窄。</li>
<li><b>黑色素</b>由基底層的黑色素細胞製造,吸收紫外線,保護分裂中細胞的 DNA。膚色取決於它們製造多少黑色素,而不是黑色素細胞有多少個。</li>
<li><b>維生素 D</b>:UVB 紫外線會把皮膚中一種膽固醇類的分子轉變成維生素 D,身體需要它才能從食物中吸收鈣。</li>
</ul>
${tbl(['burn', 'reaches'], M.DEGREES.map(d => [d.name, d.reaches]))}
<p>燒傷有多嚴重,取決於它的深度,以及它占身體表面的多少,這決定了病人會流失多少體液。<b>九分法</b>用來估計成人的燒傷面積:頭頸部 9%,每隻手臂 9%,軀幹的前面和後面各 18%,每條腿 18%,會陰 1%,加起來是 ${M.NINES_TOTAL}%。</p>
<p>圖中一區一區地燒傷一位假設的病人:${M.CASE.map(k => `${nine(k).name.toLowerCase()} (${nine(k).pc}%)`).join(', ')},占身體的 ${M.casePc(M.CASE.length)}%。</p>`,
    cam: { target: [ST.burns, 4.6, 0], az: -16, el: 8, dist: 30 }, lit: 'burned', look: {}, scene: 'burns',
    fig: "九分法",
  },
  {
    kicker: '2.2', title: "骨組織", sub: "緻密骨與海綿骨;骨單位;骨細胞",
    body: `
      <p class="lede">骨是基質變硬的結締組織:膠原纖維使它有彈性,磷酸鈣(羥磷灰石)的結晶使它堅硬。</p>
<ul>
<li><b>緻密骨</b>很緻密,形成每塊骨的外殼。它的單位是<b>骨單位</b>(哈氏系統):基質形成的一圈圈<b>骨板</b>,圍繞著一條<b>中央管</b>,中央管內有血管和神經通過。圖中把一個骨單位切開來看。</li>
<li><b>海綿骨</b>填滿長骨的兩端和扁骨的內部:由沿著受力方向排列的細小支柱(骨小樑)組成的網格,比緻密骨輕,支柱之間是紅骨髓。</li>
</ul>
${tbl(['cell', 'does'], M.CELLS.map(c => [c.name, c.does]))}
<p>骨細胞位在骨板之間的小空間(骨陷窩)中,並透過稱為骨小管的細小通道,與彼此和中央管相連,所以養分能在堅硬的骨中從一個細胞傳到另一個細胞。</p>`,
    cam: { target: [ST.osteon, 3.0, 0], az: -14, el: 24, dist: 36 }, lit: 'osteon', look: {}, scene: 'osteon',
    fig: "切開的骨單位",
  },
  {
    kicker: '2.2', title: "骨的生長與重塑", sub: "骨骺板;破骨細胞與成骨細胞;鈣",
    body: `
      <p class="lede">骨永遠不會完成。破骨細胞溶解舊骨,成骨細胞造出新骨,一生都是如此,所以骨骼能自我修復,並順應所承受的負荷。</p>
<p>圖中演示一次<b>重塑</b>循環:破骨細胞(紅色)在表面溶出一個凹坑,把鈣釋放到血液中;接著成骨細胞(藍色)用新的基質把它填滿,基質再變硬。負重運動使平衡偏向造骨,所以骨會因使用而變粗,因臥床或在太空中而變薄。</p>
<p><b>長度的生長</b>發生在<b>骨骺板</b>,也就是骨幹與兩端之間的軟骨盤。軟骨在骨骺那一側生長,在骨幹那一側被骨取代。青春期過後,軟骨停止生長,骨骺板被骨取代(成為骨骺線),骨就不能再變長。骨的寬度則靠骨膜下的成骨細胞增加。</p>
<p>骨也是身體的鈣庫,約儲存了身體 ${M.CA_PC}% 的鈣,而 2 種激素利用這個鈣庫,以負回饋讓血鈣保持穩定:</p>
<ul>
<li>血鈣下降時,副甲狀腺釋放<b>副甲狀腺素(PTH)</b>:破骨細胞變得更活躍,鈣從骨移到血液中。</li>
<li>血鈣上升時,甲狀腺釋放<b>降鈣素</b>,使破骨細胞變慢,所以鈣留在骨中。</li>
</ul>`,
    cam: { target: [ST.remodel, 2.8, 0], az: -10, el: 14, dist: 36 }, lit: 'osteoclast', look: {}, scene: 'remodel',
    fig: "骨被吸收,又被重建",
  },
  {
    kicker: '2.3', title: "骨骼", sub: "中軸骨與附肢骨",
    body: `
      <p class="lede">成人的骨骼有 ${M.BONES.total} 塊骨,分成 2 個部分。</p>
<ul>
<li><b>中軸骨</b>(紅色),${M.BONES.axial} 塊骨,是身體的中心軸線:支撐頭部和軀幹,並保護腦、脊髓和胸腔的器官。</li>
<li><b>附肢骨</b>(藍色),${M.BONES.appendicular} 塊骨,是四肢以及把四肢連接上去的<b>帶</b>:連接手臂的肩帶(鎖骨和肩胛骨),連接腿的骨盆帶(2 塊髖骨)。</li>
</ul>
${tbl(['axial', 'bones'], M.AXIAL)}
${tbl(['appendicular', 'bones'], M.APPEND)}
<p>骨也依形狀分類:<b>長骨</b>(股骨、指骨與趾骨)、<b>短骨</b>(手腕的腕骨)、<b>扁骨</b>(胸骨、顱頂、肋骨)、<b>不規則骨</b>(椎骨),以及<b>籽骨</b>,即形成在肌腱內的骨(髕骨)。</p>
<p>新生兒的骨頭比成人多,分得更開;其中一些,例如顱骨和薦骨的那些,在生長過程中會癒合。</p>`,
    cam: { target: [ST.skeleton, 5.2, 0], az: -18, el: 8, dist: 26 }, lit: 'axial', look: {}, scene: 'skeleton',
    fig: "中軸骨與附肢骨",
  },
  {
    kicker: '2.4', title: "關節", sub: "纖維性、軟骨性與滑液性;各種滑液關節",
    body: `
      <p class="lede">關節是兩塊骨相接的地方。關節依據是什麼把骨連在一起來分類,這在很大程度上決定了它們能活動多少。</p>
${tbl(["結構類別", "骨由什麼連接", 'movement', 'example'], M.JOINTS.map(j => [j.name, j.bound, j.moves, j.ex]))}
<p>四肢的大多數關節是<b>滑液關節</b>,圖中讓其中一個彎曲,它是像膝蓋那樣的樞紐關節。骨的兩端覆蓋著光滑的<b>關節軟骨</b>;<b>關節囊</b>把它們包住,內襯滑液膜,滑液膜分泌<b>滑液</b>(藍色),潤滑關節並滋養軟骨;<b>韌帶</b>把骨與骨連起來,使關節穩定。</p>
${tbl(["滑液關節", "活動方向", 'example'], M.SYNOVIAL)}
<p>動作成對相反:<b>屈曲</b>使關節的角度變小,<b>伸展</b>使它變大;<b>外展</b>使肢體遠離身體中線,<b>內收</b>使它朝向中線;<b>旋轉</b>使骨繞著自己的軸轉動。</p>`,
    cam: { target: [ST.joints, 4.4, 0], az: -64, el: 10, dist: 26 }, lit: 'fluid', look: {}, scene: 'joints',
    fig: "彎曲的樞紐關節",
  },
];

const bonePart = k => ({ text: `${M.BONE.find(b => b.key === k).name}: ${M.BONE.find(b => b.key === k).does}.`, facts: s => [["目前亮起", part(s).name]] });
const lay = k => ({ text: `${M.LAYERS.find(l => l.key === k).name}: ${M.LAYERS.find(l => l.key === k).is}.`, facts: s => [["目前亮起", layer(s).name]] });
const cell = k => ({ text: `${M.CELLS.find(c => c.key === k).name}: ${M.CELLS.find(c => c.key === k).does}.`, facts: s => [['now', M.remStep(M.U(s, 'remodel'))]] });
export const PLATES = {
  diaphysis: bonePart('diaphysis'), epiphysis: bonePart('epiphysis'), plate: bonePart('plate'), cavity: bonePart('cavity'), cartilage: bonePart('cartilage'), periosteum: bonePart('periosteum'),
  epidermis: lay('epidermis'), dermis: lay('dermis'), hypodermis: lay('hypodermis'),
  appendages: { text: "真皮含有毛囊、使毛髮豎起的豎毛肌、血管和觸覺受器。", facts: () => [["皮脂腺", "皮脂腺,開口在毛囊中"]] },
  sweat: { text: "外泌汗腺:真皮中的一團盤繞,以及通到表面的導管。汗水蒸發使皮膚降溫。", facts: () => [["受控於", "下視丘,經由交感神經"]] },
  body9: { text: "依九分法劃分的成人。", facts: () => M.NINES.map(r => [r.name.toLowerCase(), `${r.pc}%`]) },
  burned: { text: "一位假設病人的燒傷區域,加總起來。", facts: () => [...M.CASE.map(k => [nine(k).name.toLowerCase(), `${nine(k).pc}%`]), ['total', `${M.casePc(M.CASE.length)}%`]] },
  osteon: { text: "一個骨單位:圍繞中央管的同心骨板,切開來顯示一圈圈的環。", facts: () => [["畫出的骨板", M.LAMELLAE], ["用於", "緻密骨"]] },
  canal: { text: "中央管:血管與神經沿著骨單位的長度延伸。", facts: () => [["連接詞：", "穿通管,橫向"]] },
  osteocyte: cell('osteocyte'), osteoclast: cell('osteoclast'), osteoblast: cell('osteoblast'),
  flow: { text: "血液流過中央管。", facts: () => [["到達骨細胞", "經由骨小管"]] },
  surface: { text: "正在重塑的骨表面:舊骨被溶解,新骨(藍色)被造出。", facts: s => [['now', M.remStep(M.U(s, 'remodel'))]] },
  calcium: { text: "骨質吸收釋出的鈣離子進入血液。血鈣偏低時,PTH 會加速這個過程。", facts: () => [["骨儲存了", `身體約 ${M.CA_PC}% 的鈣`]] },
  axial: { text: `中軸骨:${M.BONES.axial} 塊骨。`, facts: () => M.AXIAL.map(([a, b]) => [a, b]) },
  appendicular: { text: `附肢骨:${M.BONES.appendicular} 塊骨。`, facts: () => M.APPEND.map(([a, b]) => [a, b]) },
  femurJ: { text: "關節的上方那塊骨。", facts: () => [["末端是", "覆有軟骨的髁"]] },
  tibiaJ: { text: "下方那塊骨,在樞紐上擺動。", facts: s => [['flexion', `${Math.round(M.flexAt(M.U(s, 'joints')))}°`]] },
  cartilageJ: { text: "關節軟骨:光滑、沒有血管的透明軟骨,由滑液滋養。", facts: () => [["磨損於", 'osteoarthritis']] },
  capsule: { text: "關節囊:外層是纖維層,內側是滑液膜。", facts: () => [['encloses', "關節腔"]] },
  fluid: { text: "滑液:一層薄而滑的液膜,讓軟骨表面能夠滑動。", facts: () => [["製造者:", "滑液膜"]] },
  ligament: { text: "韌帶把骨與骨連起來,防止關節往錯的方向活動。", facts: () => [["相對地,肌腱", "把肌肉連到骨"]] },
};
