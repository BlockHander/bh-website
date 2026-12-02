// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const D = k => M.DIRECT.find(d => d.key === k);

export const PAGES = [
  {
    kicker: "第 8 章", title: "共軛化合物與芳香化合物", sub: "苯及其反應",
    body: `
      <p class="lede">當 p 軌域沿著鏈或繞著環排成一列,它們的 π 電子會分散到所有軌域上。這種分散稱為<b>共軛</b>,會使能量降低。在苯中共軛進行得最徹底:六個 p 軌域排成封閉的環,六個 π 電子被平均共用。</p>
      <p>圖中是苯的六個 p 軌域,以及它們形成的 π 電子雲,也就是平面六邊形上方與下方的電子密度環。六個 C–C 鍵一樣長,都是 140 pm,介於單鍵與雙鍵之間。</p>
      <p>本章涵蓋共軛二烯與狄爾斯–阿爾德反應、苯為什麼特別穩定、判斷哪些環具芳香性的規則,以及苯如何反應:以取代而不是加成的方式反應,保住它的環。</p>`,
    cam: { target: [ST.benzene, -0.2, 0], az: 0, el: 6, dist: 22 }, lit: 'pi', look: {}, scene: 'benzene',
    fig: "苯的 π 系統",
  },
  {
    kicker: '8.1', title: "共軛二烯", sub: "與狄爾斯–阿爾德反應",
    body: `
      <p class="lede">在 1,3-丁二烯中,兩個 C=C 鍵之間隔著一個單鍵,所以四個 p 軌域全都重疊。這個二烯比兩個孤立的雙鍵更穩定,而且是整體一起反應。</p>
      <p><b>加成 HBr</b> 會得到烯丙基陽離子,它的 + 由兩個碳共享,所以溴離子可以與任一個碳鍵結:<b>1,2-加成</b>或<b>1,4-加成</b>。低溫時 1,2 產物生成得較快(動力學控制);溫度較高時,加成會逆向進行,較穩定、C=C 取代程度較高的 1,4 產物就會累積(熱力學控制)。</p>
      <p><b>狄爾斯–阿爾德反應</b>把一個二烯與一個烯(<b>親二烯體</b>)一步結合成環己烯:三個 π 鍵變成兩個新的 σ 鍵與一個新的 π 鍵。</p>
      <ul>
        <li>二烯必須是 <b>s-cis</b>,兩端在同一側,如圖所示。</li>
        <li>親二烯體缺電子時反應最快,例如帶有 C=O 或 C≡N 的。</li>
        <li>兩個新鍵都形成在雙方各自的同一面上,所以親二烯體上為 cis 的基團,在環中仍是 cis。</li>
      </ul>`,
    cam: { target: [ST.da, 0.4, 0], az: 0, el: 10, dist: 22 }, lit: 'dienes', look: {}, scene: 'da',
    fig: "一個狄爾斯–阿爾德反應",
  },
  {
    kicker: '8.2', title: "苯的穩定性", sub: "比三個雙鍵還要多",
    body: `
      <p class="lede">把環己烯氫化成環己烷會放出 ${M.HH.cyclohexene} kJ/mol。如果苯是環己-1,3,5-三烯,也就是三個孤立的 C=C,它會放出三倍:${M.expected()} kJ/mol。</p>
      <p>實際上它只放出 ${M.HH.benzene} kJ/mol。苯一開始就比預期低 ${M.resonance()} kJ/mol(紅色的差距):這就是它的<b>共振能</b>,或稱芳香穩定化能。</p>
      <div class="eq">${tex(String.raw`3 \times ${M.HH.cyclohexene} - ${M.HH.benzene} = ${M.resonance()}\ \text{kJ/mol}`)}</div>
      <p>兩個凱庫勒結構並不是兩種分子來回切換:真正的苯是單一結構,它的 π 電子均勻分散在整個環上。</p>
      <p>這種穩定性表現在它的化學性質上。溴會立刻加到烯上,卻不理會苯,除非有催化劑存在,即使如此,它也是取代一個 H 而不是加成,因為加成會破壞芳香環。</p>`,
    cam: { target: [ST.stab, 0.2, 0], az: 0, el: 6, dist: 42 }, lit: 'gap', look: {}, scene: 'stab',
    fig: "氫化熱",
  },
  {
    kicker: '8.3', title: "芳香性:休克爾規則", sub: "4n + 2 個 π 電子",
    body: `
      <p class="lede">一個環若是環狀、平面、整圈都共軛(環上每個原子都有一個 p 軌域),並且含有</p>
      <div class="eq">${tex(String.raw`4n + 2 \ \pi\ \text{electrons}`)}</div>
      <p>(<i>n</i> 為整數 0、1、2…,也就是 2、6、10、14…)個 π 電子,它就具有<b>芳香性</b>。若有 4<i>n</i> 個 π 電子(4、8…),平面環就是<b>反芳香</b>的,比開鏈更不穩定。</p>
      <p><b>為什麼。</b>弗羅斯特圓給出 π 能階:把環畫成多邊形放在圓內,一個頂點朝下;每個頂點就是一個能階。中間線以下是鍵結軌域,以上是反鍵結軌域。六員環的苯有一個低能階和兩組成對的能階:六個電子剛好填滿。環丁二烯的四個電子,則在一對非鍵結能階中留下兩個未配對電子。</p>
      <p><b>離子與雜環也算在內。</b>環戊二烯陰離子有 6 個 π 電子,具有芳香性,這就是為什麼環戊二烯的酸性特別強(pKa 約 16)。在吡啶中,N 的孤對電子指向環外,不計入;在吡咯中,N 的孤對電子是那六個電子的一部分。</p>`,
    cam: { target: [ST.huckel, 0.3, 0], az: 0, el: 6, dist: 36 }, lit: 'electrons', look: {}, scene: 'huckel',
    fig: "各種環與它們的弗羅斯特圓",
  },
  {
    kicker: '8.4', title: "親電芳香取代", sub: "先加上去,再把 H 還回來",
    body: `
      <p class="lede">苯的 π 電子攻擊強親電子劑 E<sup>+</sup>。環暫時失去芳香性,然後失去 H<sup>+</sup> 而恢復。淨結果:E 取代了 H。</p>
      <ol>
        <li><b>攻擊</b>(慢):一對 π 電子與 E<sup>+</sup> 鍵結。那個碳變成 sp³,+ 由其餘五個碳共享:這是 <b>σ 錯合物</b>(芳鎓離子)。</li>
        <li><b>失去 H<sup>+</sup></b>(快):鹼從 sp³ 碳上取走 H,芳香環恢復。</li>
      </ol>
      <p>親電子劑由試劑生成:</p>
      <ul>
        <li><b>硝化</b>:HNO<sub>3</sub> + H<sub>2</sub>SO<sub>4</sub> → NO<sub>2</sub><sup>+</sup>。</li>
        <li><b>鹵化</b>:Br<sub>2</sub> 配 FeBr<sub>3</sub>,或 Cl<sub>2</sub> 配 FeCl<sub>3</sub>。</li>
        <li><b>磺化</b>:SO<sub>3</sub> 在 H<sub>2</sub>SO<sub>4</sub> 中。</li>
        <li><b>傅-克烷基化</b>(RCl、AlCl<sub>3</sub>):碳陽離子可能重排,而且產物比苯更活潑,可能再反應一次。</li>
        <li><b>傅-克醯基化</b>(RCOCl、AlCl<sub>3</sub>):生成醯鎓離子,不會重排;生成的酮使環鈍化,所以反應停在一次。</li>
      </ul>`,
    cam: { target: [ST.eas, 0.2, 0], az: 0, el: 6, dist: 22 }, lit: 'sigma', look: {}, scene: 'eas',
    fig: "經由 σ 錯合物的硝化",
  },
  {
    kicker: '8.5', title: "取代基效應", sub: "更快或更慢,以及位置",
    body: `
      <p class="lede">環上已有的基團會改變兩件事:環反應的快慢,以及新基團的去向。</p>
      <p><b>活化,鄰位/對位</b>:藉由孤對電子(–OH、–NH<sub>2</sub>、–OR)或誘導效應(烷基)把電子供給環的基團。在鄰位或對位攻擊時,σ 錯合物有一種形式會把 + 放在緊鄰該基團的位置,在那裡得到穩定。苯酚的硝化:鄰位 ${D('phenol').o}%,對位 ${D('phenol').p}%。甲苯:鄰位 ${D('toluene').o}%,間位 ${D('toluene').m}%,對位 ${D('toluene').p}%。</p>
      <p><b>鈍化,間位</b>:把電子拉走的基團(–NO<sub>2</sub>、–CHO、–COR、–CN、–CO<sub>2</sub>H、–SO<sub>3</sub>H)。在鄰位或對位攻擊,會把 + 放在已經缺電子的基團旁邊,所以間位以淘汰法勝出。硝基苯:間位 ${D('nitrobenzene').m}%。</p>
      <p><b>鹵素</b>是例外:它們以誘導效應拉走電子,所以使環鈍化,但它們的孤對電子仍把新基團導向鄰位/對位。氯苯:鄰位 ${D('chlorobenzene').o}%,對位 ${D('chlorobenzene').p}%。</p>
      <p>規劃合成時,順序很重要:要製備間溴硝基苯,先硝化,再溴化。</p>`,
    cam: { target: [ST.direct, 0.2, 0], az: 0, el: 6, dist: 36 }, lit: 'split', look: {}, scene: 'direct',
    fig: "硝化發生的位置",
  },
];

export const PLATES = {
  ring: { text: "苯:六個 sp² 碳,各接一個 H,排成平面六邊形。", facts: () => [['C–C', "140 pm,六個都是"], ["π 電子", '6']] },
  porb: { text: "六個 p 軌域,每個碳一個,全部互相平行。", facts: () => [] },
  pi: { text: "π 電子雲:六個電子,在平面上下形成密度環。", facts: () => [] },
  dienes: { text: "1,3-丁二烯(兩端為紅色)與乙烯(藍色)閉合成環己烯。", facts: s => [['now', M.DA.states[Math.round(M.daAt(M.tOf(s, 'da')).u)]], ["新的 σ 鍵", '2']] },
  heats: { text: "各自加上 H₂ 生成環己烷時放出的熱,並附上三個孤立 C=C 預期放出的熱。", facts: () => M.STAB.map(b => [b.name, `${b.dH} kJ/mol`]) },
  benzenebar: { text: `苯的氫化熱:${M.HH.benzene} kJ/mol。`, facts: () => [['expected', `${M.expected()} kJ/mol`]] },
  gap: { text: "預期與實測的熱之間的差距:苯的芳香穩定化能。", facts: () => [["共振能", `${M.resonance()} kJ/mol`]] },
  m0: { text: "環己烯:一個 C=C。", facts: () => [['ΔH', `${M.HH.cyclohexene} kJ/mol`]] },
  m1: { text: "環己-1,3-二烯:兩個共軛的 C=C。", facts: () => [['ΔH', `${M.HH.diene} kJ/mol`]] },
  m3: { text: "苯。", facts: () => [['ΔH', `${M.HH.benzene} kJ/mol`]] },
  hring: { text: "苯:六個 p 軌域,六個 π 電子。具芳香性。", facts: () => [["4n + 2", "n = 1"]] },
  cyclobutadiene: { text: "環丁二烯:四個 π 電子。反芳香,太不穩定而無法保存。", facts: () => [["π 電子", '4']] },
  cp: { text: "環戊二烯陰離子:五個 p 軌域,六個 π 電子。具芳香性。", facts: () => [["π 電子", '6']] },
  pyridine: { text: "吡啶:像苯,只是一個 CH 換成 N。它的孤對電子位於環的平面內,在 π 系統之外。", facts: () => [["π 電子", '6']] },
  pyrrole: { text: "吡咯:N 的孤對電子是那六個 π 電子的一部分。", facts: () => [["π 電子", '6']] },
  frost: { text: "弗羅斯特圓:把環畫成頂點朝下放在圓內;每個頂點是一個 π 能階。", facts: () => [] },
  electrons: { text: "這些能階中的 π 電子,每個能階兩個,由最低的開始填。", facts: s => { const r = M.RINGS[M.hkAt(M.tOf(s, 'huckel')).i]; return [['ring', r.name], ["π 電子", `${r.pi}`], ['verdict', M.huckel(r.pi)]]; } },
  arene: { text: "苯與硝鎓離子(N 為紅色)。離開的 H 是藍色。", facts: s => [['now', M.EAS.states[Math.round(M.easAt(M.tOf(s, 'eas')).u)]]] },
  sigma: { text: "σ 錯合物:+ 分散在五個碳上(紅色),第六個碳是 sp³,同時接有 H 與 NO₂。", facts: () => [['aromatic', "否,暫時如此"], ['step', 'slow']] },
  ...Object.fromEntries(M.DIRECT.map(d => [d.key === 'nitrobenzene' ? 'nitro' : d.key, { text: `${d.name[0].toUpperCase() + d.name.slice(1)}:${d.kind}。NO₂ 主要去的環碳為紅色。`, facts: () => [['ortho', `${d.o}%`], ['meta', `${d.m}%`], ['para', `${d.p}%`]] }])),
  split: { text: "各個硝化產物所占的比例,取自 OpenStax Table 16.1。", facts: s => { const d = M.DIRECT[M.drAt(M.tOf(s, 'direct')).i]; return [['compound', d.name], ["鄰 / 間 / 對", `${d.o} / ${d.m} / ${d.p}`]]; } },
};
