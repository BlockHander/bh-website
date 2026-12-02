// The chapter, page by page (engineering thermodynamics, chapter 2: pure substances): text on the left, and for the
// figure on the right the camera, the one lit thing and what is shown. Every number comes from model.js (and through
// it from props.js's IAPWS-95 steam data).
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const A = M.ATM, Q = M.Q2;

export const PAGES = [
  {
    kicker: "第2章", title: "純物質", sub: "水、蒸気、そして物性表",
    body: `
      <p class="lede">世界の電力の大部分は、水を沸かすことから生まれます。石炭、ガス、原子力、太陽熱のどの発電所でも、蒸気がタービンを回します。どれを設計するにも、水が通るあらゆる状態、つまり液体、沸騰、蒸気での水の性質を知っておく必要があります。</p>
      <p><b>純物質</b>とは、全体にわたって化学組成が同じ物質です。水、窒素、ヘリウム、二酸化炭素などがそうです。液体の水と蒸気の混合物も純物質であり、気体のままで組成が変わらない限り、空気もそうです。</p>
      <p>シリンダーの中で、${M.HEAT.T1} °C の水が、1 atm に保つピストンの下で加熱されます。水は温まり、${f(A.T, 2)} °C で沸騰し始め、すっかり蒸気になり、さらに過熱蒸気として ${M.HEAT.T5} °C まで加熱され続けます。線図の上では、状態はドームの左の縁を上り、一つの温度でドームを横切り、右側から出ていきます。</p>
      <p>この章は、その線図と、その背後にある表の読み方を扱います。相、飽和、蒸気ドーム、乾き度、そして気体を理想気体として扱える場合です。</p>`,
    cam: { target: [ST.heat - 1.6, -0.2, 0], az: 4, el: 6, dist: 44 }, lit: 'state', look: {}, scene: 'heat',
    fig: "1 atm で加熱される水",
  },
  {
    kicker: '2.1', title: "一定の圧力での相変化", sub: "1 atm での水の五つの状態",
    body: `
      <p class="lede">シリンダーの中の水を、すべて 101.325 kPa のまま、五つの状態にわたって追ってみましょう。</p>
      <ol><li><b>圧縮液（過冷却液）</b>、${M.HEAT.T1} °C。まだ沸騰しない状態です。加熱すると温度が上がり、体積はほとんど変わりません：<i>v</i> = ${f(M.V20, 6)} m³/kg。</li>
      <li><b>飽和液</b>、${f(A.T, 2)} °C。沸騰する直前です。これ以上熱を加えると蒸発が始まります。</li>
      <li><b>飽和した液体と蒸気の混合物。</b>沸騰しています。熱が液体を蒸気に変えるのに使われる間、温度は ${f(A.T, 2)} °C のままで、体積は大きく増えます。</li>
      <li><b>飽和蒸気</b>、${f(A.T, 2)} °C。最後の一滴がちょうど蒸発したところです：<i>v</i> = ${f(A.vg, 4)} m³/kg で、液体の体積の ${f(M.EXPAND, 0)} 倍です。熱を取り除くと凝縮が始まります。</li>
      <li><b>過熱蒸気</b>、${M.HEAT.T5} °C。まだ凝縮しない状態で、加熱すると再び温度が上がります（<i>v</i> = ${f(M.HOT.v, 4)} m³/kg）。</li></ol>
      <p>1 atm で 1 kg を沸騰させるには ${f(M.HFG_ATM, 1)} kJ が必要で、これが<b>蒸発エンタルピー</b> <i>h</i><sub>fg</sub>（潜熱）です。${M.HEAT.T1} °C から沸点まで温めるのに要した ${f(M.WARM, 1)} kJ の七倍近くになります（<i>h</i><sub>f</sub> は ${M.HF20} から ${A.hf} kJ/kg に上がります）。冷やせば、同じ経路を逆にたどります。蒸気は ${f(A.T, 2)} °C で凝縮し、そのエネルギーを返します。</p>
      <p>この線図では <i>v</i> を対数目盛りで描いています。線形目盛りだと、液体の領域全体は、左の軸に沿った髪の毛のように細い線になってしまいます。</p>`,
    cam: { target: [ST.heat + 1.0, -0.4, 0], az: 0, el: 4, dist: 29 }, lit: 'isobar', look: {}, scene: 'heat',
    fig: "一本の等圧線に沿った五つの状態",
  },
  {
    kicker: '2.2', title: "飽和温度と飽和圧力", sub: "水が沸騰する条件",
    body: `
      <p class="lede">与えられた圧力では、純物質はただ一つの温度で沸騰します。これが<b>飽和温度</b> <i>T</i><sub>sat</sub> です。与えられた温度では、ただ一つの圧力で沸騰します。これが<b>飽和圧力</b> <i>P</i><sub>sat</sub> です。この二つは、飽和曲線で結ばれています。</p>
      <p>圧力を下げると水はより低い温度で沸騰し、上げるとより高い温度で沸騰します。</p>
      <table class="data"><tr><th>場所</th><th><i>P</i> (kPa)</th><th><i>T</i><sub>sat</sub> (°C)</th></tr>
      ${M.PLACES.map(p => `<tr><td>${p.name}</td><td>${f(p.P, 1)}</td><td>${f(p.T, 2)}</td></tr>`).join('')}</table>
      <p>（山の圧力は、標準大気での 1609 m と 8849 m の値です。実際には天気によって数 kPa 動きます。）デンバーでパスタをゆでるのに時間がかかるのは、水が約 ${f(M.PLACES[1].T, 0)} °C より上がらないからです。圧力鍋は逆で、大気圧より約 100 kPa 高くするので、水は ${f(M.PLACES[3].T, 0)} °C に達します。</p>
      <p>技術者は、同じ物理をわざと利用します。蒸気動力プラントの復水器は数 kPa で運転されるので、蒸気は 40 から 50 °C で凝縮し、熱を川や冷却塔に捨てることができます。冷蔵庫の蒸発器は、冷媒を低い圧力で動かして、氷点下で沸騰させます（第7章）。</p>`,
    cam: { target: [ST.psat - 0.2, -0.3, 0], az: 0, el: 4, dist: 25 }, lit: 'boilNow', look: {}, scene: 'psat',
    fig: "飽和曲線",
  },
  {
    kicker: '2.3', title: "T–v 線図と蒸気ドーム", sub: "水のあらゆる状態を一枚の図に",
    body: `
      <p class="lede">もっと高い圧力で加熱を繰り返し、飽和状態を結んでみましょう。飽和液の状態が<b>ドーム</b>の左側を、飽和蒸気の状態が右側をつくります。</p>
      <ul><li>ドームの左は<b>圧縮液</b>、内側は<b>飽和した液体と蒸気の混合物</b>、右は<b>過熱蒸気</b>です。</li>
      <li>各<b>等圧線</b>は、その飽和温度で、水平にドームを横切ります：${M.ISOBARS.map(b => `${f(b.Ts, 2)} °C での ${b.name}`).join(', ')}。</li>
      <li>圧力が高いほど、その水平な部分は短くなります。ドームの頂上では一点に縮み、これが<b>臨界点</b>です。水では ${M.CRIT.T} °C、${f(M.CRIT.P / 1000, 3)} MPa です。これを超えると、はっきりした沸騰はなくなります。液体はなめらかに蒸気へ変わり、水平な部分も、相の間の境界面もありません。</li></ul>
      <p>同じドームは <i>P</i>–<i>v</i> 線図（等圧線の代わりに等温線）にも、第6章の <i>T</i>–<i>s</i> 線図にも現れます。どの物質にもあり、冷媒はそのドームの位置で選ばれます。</p>
      <p>三重点（水では 0.01 °C、0.6117 kPa）より下では、液体はまったく存在できません。氷は直接蒸気になります。寒く乾いた日に、霜が溶けずに消えていくのと同じです。</p>`,
    cam: { target: [ST.dome - 0.3, -0.2, 0], az: 0, el: 4, dist: 26 }, lit: 'isobars', look: {}, scene: 'dome',
    fig: "ドームを横切る三本の等圧線",
  },
  {
    kicker: '2.4', title: "乾き度と物性表", sub: "混合物のうち、蒸気が占める割合",
    body: `
      <p class="lede">ドームの内側では、温度と圧力は独立ではなく（一方が決まればもう一方も決まる）、それだけでは状態を決められません。追加の性質が<b>乾き度</b>で、蒸気である質量の割合です。</p>
      <div class="eq">${tex(String.raw`x = \frac{m_\text{vapor}}{m_\text{total}}`)}</div>
      <p><i>x</i> = 0 は飽和液、<i>x</i> = 1 は飽和蒸気です。混合物のどの比の量も、二つの飽和値の質量による加重平均です。表では、液体を添え字 f、蒸気を g、その差を fg で示します。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}v &= v_f + x\,v_{fg} \\ u &= u_f + x\,u_{fg} \\ h &= h_f + x\,h_{fg}\end{aligned}`)}</div>
      <p>変形すると <i>x</i> = (<i>v</i> − <i>v</i><sub>f</sub>)/<i>v</i><sub>fg</sub> となり、状態は <i>v</i><sub>f</sub> から <i>v</i><sub>g</sub> へ向かう割合 <i>x</i> の位置にあります。これが<b>てこの規則</b>です。</p>
      <p><b>例。</b>剛体のタンクに、200 kPa、乾き度 ${f(M.QUAL.x, 2)} の水が ${f(M.QUAL.m, 2)} kg 入っています。表から <i>T</i><sub>sat</sub> = ${Q.T} °C、<i>v</i><sub>f</sub> = ${Q.vf}、<i>v</i><sub>g</sub> = ${Q.vg} m³/kg、<i>h</i><sub>f</sub> = ${Q.hf}、<i>h</i><sub>fg</sub> = ${Q.hfg} kJ/kg です。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}v &= ${Q.vf} + ${M.QUAL.x}(${f(Q.vg - Q.vf, 5)}) \\ &= ${f(M.EX_v, 4)}\ \text{m}^3\text{/kg} \\ V &= mv = ${f(M.EX_V, 3)}\ \text{m}^3 \\ h &= ${Q.hf} + ${M.QUAL.x}(${Q.hfg}) \\ &= ${f(M.EX_h, 1)}\ \text{kJ/kg}\end{aligned}`)}</div>
      <p>逆向きの問題：200 kPa で ${f(M.INV.V, 3)} m³ のタンクに ${f(M.INV.m, 2)} kg が入っていると、<i>v</i> = ${f(M.INV_v, 4)} m³/kg で、<i>v</i><sub>f</sub> と <i>v</i><sub>g</sub> の間にあるので混合物で、<i>x</i> = (${f(M.INV_v, 4)} − ${Q.vf})/${f(Q.vg - Q.vf, 5)} = ${f(M.INV_x, 3)} です。</p>
      <p>ドームの外では、<i>T</i> と <i>P</i> の組で状態が決まり、<b>過熱蒸気</b>の表に、それぞれの組での <i>v</i>、<i>u</i>、<i>h</i>、<i>s</i> が載っています。値が表の項目の間に来るときは、線形補間をします。圧縮液は詳しい表が作られることは少なく、同じ温度の飽和液の値を使います（<i>v</i> ≈ <i>v</i><sub>f@T</sub>、<i>u</i> ≈ <i>u</i><sub>f@T</sub>）。</p>`,
    cam: { target: [ST.quality + 0.1, -0.4, 0], az: 0, el: 6, dist: 38 }, lit: 'lever', look: {}, scene: 'quality',
    fig: "混合物と、そのてこ",
  },
  {
    kicker: '2.5', title: "理想気体と圧縮係数", sub: "Pv = RT で十分な場合",
    body: `
      <p class="lede">ドームから遠く、密度が低いところでは、気体は<b>理想気体の状態方程式</b>に従います。</p>
      <div class="eq">${tex(String.raw`Pv = RT \qquad PV = mRT \\ R = \frac{R_u}{M}`)}</div>
      <p><i>R</i><sub>u</sub> = 8.314 kJ/(kmol·K) は一般気体定数、<i>M</i> はモル質量なので、気体ごとに固有の <i>R</i> があります。空気では ${M.TIRE.R} kJ/(kg·K)、水蒸気では ${f(M.R_WATER, 4)} です。<i>P</i> と <i>T</i> は絶対値です。</p>
      <p><b>例。</b>自動車のタイヤに、絶対圧 ${M.TIRE.P} kPa、${M.TIRE.T} °C で ${f(M.TIRE.V, 3)} m³ の空気が入っています。<i>m</i> = <i>PV</i>/(<i>RT</i>) = (${M.TIRE.P})(${M.TIRE.V})/((${M.TIRE.R})(${f(M.TIRE.T + 273.15, 2)})) = ${f(M.TIRE_M, 4)} kg です。</p>
      <p>実在気体が理想からどれだけ外れるかは、<b>圧縮係数</b>で測ります。</p>
      <div class="eq">${tex(String.raw`Z = \frac{Pv}{RT}`)}</div>
      <p>理想気体では <i>Z</i> = 1 です。室温の空気は、臨界温度よりはるかに高く、臨界圧力よりはるかに低いので、<i>Z</i> は 1 との差が百分の一にも満たない程度です。発電所の蒸気は話が別です。</p>
      <p><b>例。</b>${f(M.ZEX.P / 1000, 0)} MPa、${M.ZEX.T} °C の蒸気。理想気体の式では、<i>v</i> = <i>RT</i>/<i>P</i> = (${f(M.R_WATER, 4)})(${f(M.ZEX.T + 273.15, 2)})/${M.ZEX.P} = ${f(M.ZEX_IDEAL, 5)} m³/kg です。過熱蒸気表では ${f(M.ZEX_TABLE, 5)} m³/kg なので、理想気体の値は ${f(100 * M.ZEX_ERR, 1)}% 大きすぎ、<i>Z</i> = ${f(M.ZEX_Z, 3)} です。</p>
      <p>目安：気体の圧力が臨界圧力に比べて小さいか、温度が臨界温度よりずっと高い（約二倍以上）ときは、理想気体として扱います。蒸気や冷媒がドームの近くにあるときは、表を使います。</p>`,
    cam: { target: [ST.z - 0.2, -0.3, 0], az: 0, el: 4, dist: 24 }, lit: 'zcurve', look: {}, scene: 'z',
    fig: "蒸気はどれくらい理想的か",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const st = s => M.heatState(M.heatU(s.c));
export const PLATES = {
  water: { text: "圧力を 1 atm に保った一キログラムの水。熱は、温度か相のどちらかを変え、同時には変えません。", facts: s => { const q = st(s); return [['T', `${f(q.T, 2)} °C`], ['phase', q.phase], ['v', `${q.v < 0.01 ? q.v.toFixed(6) : q.v.toFixed(4)} m³/kg`], ...(q.x === null ? [] : [["乾き度 x", q.x.toFixed(2)]])]; } },
  piston: { text: "おもりが、水にかかる圧力を終始 101.325 kPa に保ちます。水が膨張するとピストンが上がります。蒸気は液体の約 1600 倍の体積を占めるので、対数目盛りで描いています。", facts: () => [['P', "101.325 kPa"]] },
  burner: { text: "水が温まり、沸騰し、過熱される間は熱が入り、冷えて凝縮する戻りの道では熱が出ます。", facts: s => [['now', M.heating(s.c) ? 'heating' : 'cooling']] },
  dome: { text: "飽和液線（左）と飽和蒸気線（右）は、臨界点で出会います。その間では、液体と蒸気が共存します。", facts: () => [["臨界点", `${M.CRIT.T} °C、${f(M.CRIT.P / 1000, 3)} MPa`]] },
  isobar: { text: "水が 1 atm で通るあらゆる状態：液体ではほぼ垂直、ドームの中では水平、過熱領域では上向き。", facts: () => [['T_sat', `${f(A.T, 2)} °C`], ['v_f', `${A.vf} m³/kg`], ['v_g', `${A.vg} m³/kg`]] },
  state: { text: "いまの水の状態。ドームの内側では温度は圧力で決まり、乾き度は、ドームをどこまで横切ったかを表します。", facts: s => { const q = st(s); return [['T', `${f(q.T, 2)} °C`], ['phase', q.phase]]; } },
  psat: { text: "温度に対する飽和圧力。曲線の上では液体と蒸気が共存し、その上側では水は液体、下側では蒸気です。", facts: () => [["100 °C で", `${f(M.psat(100), 1)} kPa`], ["120 °C のとき", `${f(M.psat(120), 1)} kPa`]] },
  places: { text: "四つの場所での水の沸点。気圧は高度とともに下がり、沸点も下がります。", facts: () => M.PLACES.map(p => [p.name, `${f(p.P, 1)} kPa → ${f(p.T, 2)} °C`]) },
  boilNow: { text: "圧力と、その圧力で水が沸騰する温度。飽和曲線から読み取ります。", facts: s => [['P', `${f(M.psatNow(s.c), 1)} kPa`], ['T_sat', `${f(M.tsat(M.psatNow(s.c)), 1)} °C`]] },
  dome2: { text: "T–v 線図上の蒸気ドーム。v は対数目盛り。その頂上が臨界点です。", facts: () => [['T_cr', `${M.CRIT.T} °C`], ['P_cr', `${f(M.CRIT.P / 1000, 3)} MPa`], ['v_cr', `${M.CRIT.v} m³/kg`]] },
  isobars: { text: "等圧線。どれもドームをその飽和温度で水平に横切り、圧力が上がるほど水平な部分は短くなります。", facts: () => M.ISOBARS.map(b => [b.name, `T_sat ${f(b.Ts, 2)} °C`]) },
  tour: { text: "一本の等圧線に沿って、冷たい液体からドームを抜けて過熱蒸気へ動く状態。", facts: s => { const i = M.domeIsobar(s.c), [v, T] = M.isobarAt(i, M.domeU(s.c)); return [['isobar', M.ISOBARS[i].name], ['T', `${f(T, 1)} °C`], ['v', `${v < 0.01 ? v.toFixed(5) : v.toFixed(4)} m³/kg`]]; } },
  tank: { text: "200 kPa の剛体タンクに入った飽和液と飽和蒸気。質量の大部分が液体でも、液体が占める体積はごくわずかです。", facts: s => { const x = M.qualX(s.c); return [['T', `${Q.T} °C`], ['x', x.toFixed(2)], ["体積に占める液体の割合", `${f(100 * (1 - x) * Q.vf / M.mix(x, Q.vf, Q.vg - Q.vf), 2)}%`]]; } },
  masses: { text: "混合物の質量を、液体と蒸気に分けたもの。乾き度は蒸気の割合です。", facts: s => [["m_f / m", f(1 - M.qualX(s.c), 2)], ["m_g / m", f(M.qualX(s.c), 2)]] },
  lever: { text: "混合物の v は、v_f から v_g への線上で、割合 x だけ進んだ所にあります。同じ規則が u、h、s にも成り立ちます。", facts: s => { const x = M.qualX(s.c); return [['x', x.toFixed(2)], ['v', `${M.mix(x, Q.vf, Q.vg - Q.vf).toFixed(4)} m³/kg`], ['h', `${f(M.mix(x, Q.hf, Q.hfg), 1)} kJ/kg`]]; } },
  zcurve: { text: "400 °C の水蒸気の圧縮係数。低圧では 1 に近く、圧力が臨界圧力に近づくとそれをはるかに下回ります。", facts: () => M.Z400.map(([P, Z]) => [`${P} MPa`, `Z = ${Z.toFixed(3)}`]) },
  ideal: { text: "理想気体は、どの圧力でも Z = 1 です。分子は場所をとらず、引き合いもしません。", facts: () => [['Z', '1']] },
  zNow: { text: "表示した圧力での Z：1 より小さいと、分子が引き合うので、蒸気は理想気体より密度が高くなります。", facts: s => [['P', `${f(M.zP(s.c), 1)} MPa`], ['Z', M.zAt(M.zP(s.c)).toFixed(3)]] },
};
