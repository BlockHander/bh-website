// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Every chord and numeral comes from model.js (and ../theory.js); every four-part example is one model.js
// progression (checked with T.vlErrors), drawn by ../score.js on a grand staff and played.
import * as M from './model.js';
import { ST, rnHtml } from './world.js';
import { score, listen } from '../score.js';
import { tex } from '../engine/tex.js';

const { T } = M;
const deg = n => tex.inline(`\\hat{${n}}`);                          // scale degree: 1̂
const sh = n => T.show(n, false);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const KEY = k => T.keyName(k);
const spell = (k, rn) => T.roman(k, rn).names.map(n => sh(n + '4')).join('–');
const R = rnHtml;
const prog = p => p.chords.map(c => R(c.rn)).join(' – ');
// a progression on a grand staff (S and A in the treble, T and B in the bass), each chord one value of `durs`,
// barlines where the meter's measures end
function satb(p, { durs = p.chords.map(() => 'w'), time = null, under = p.chords.map(c => c.rn), label, bpm = 72 } = {}) {
  const bar = time ? T.meter(time).bar : 4, len = d => T.DUR[d[0]] * (d.endsWith('.') ? 1.5 : 1);
  const line = v => { let t = 0; return p.chords.map((c, i) => { t += len(durs[i]); const end = i < p.chords.length - 1 && Math.abs(t % bar) < 1e-6; return `${c.n[v]}${durs[i]}${end ? ' |' : ''}`; }).join(' '); };
  return score({ key: p.key, time, staves: [{ clef: 'treble', voices: [{ notes: line(0), stem: 'up' }, { notes: line(1), stem: 'down' }] }, { clef: 'bass', voices: [{ notes: line(2), stem: 'up' }, { notes: line(3), stem: 'down' }] }],
    under, play: true, bpm, label: label ?? `${KEY(p.key)}：${p.chords.map(c => c.rn).join(', ')}、四声で` });
}
const fnOf = rn => ({ I: 'tonic', i: 'tonic', vi: "トニックまたはプレドミナント", VI: "トニックまたはプレドミナント", iii: "トニック（まれ）", III: "平行長調", IV: 'predominant', iv: 'predominant', ii: 'predominant', iio: 'predominant', V: 'dominant', viio: 'dominant' })[rn];
// the triads that hold a scale degree (major key): for harmonizing a soprano note
const HARM_KEY = 'C', TRIADS = ['I', 'ii', 'iii', 'IV', 'V', 'vi'];
const holders = d => { const n = T.name(T.keyScale(HARM_KEY)[d - 1]); return TRIADS.filter(rn => M.holds(HARM_KEY, rn).includes(n)); };
const Q7 = (k, rn) => T.QUALITY_NAMES[T.roman(k, rn).quality];

export const PAGES = [
  {
    kicker: "第5章", title: "和音進行", sub: "プレドミナント機能、vi と iii、終止、そして 6–4 の和音",
    body: `
      <p class="lede">調の中の和音にはそれぞれ役割があります。トニックは家で、ドミナントはそこへ引き戻す力をもち、<b>プレドミナント</b>はドミナントへ導きます。フレーズはこの順に進みます。トニック、プレドミナント、ドミナント、トニック（T–PD–D–T）です。</p>
      <p>図は${KEY(M.MAP_KEY)}の和音を機能ごとに四つの列に並べ、その上を四つのフレーズが進みます：${M.PHRASES.map(p => p.path.map(([, rn]) => R(rn)).join(' – ')).join('; ')}。どの動きも右へ進むか、同じ列の中にとどまります。18世紀様式の進行では、ドミナントからプレドミナントへ戻ることはほとんどありません。</p>
      ${tbl(['function', "和音（長調）", "和音（短調）"], [["トニック（T）", `${R('I')}；代わりに${R('vi')}；${R('iii')}（まれ）`, `${R('i')}; ${R('VI')}; ${R('III')}`], ["プレドミナント（PD）", `${R('IV')}、${R('ii')}（とその7の和音）；${R('vi')}（弱い）`, `${R('iv')}, ${R('iio6')}`], ["ドミナント（D）", `${R('V')}, ${R('V7')}, ${R('viio')}`, `${R('V')}, ${R('V7')}, ${R('viio')}`]])}
      ${listen(M.PHRASES.map(ph => ph.path.map(([, rn]) => `[${M.tileNotes(rn).map(n => T.transpose(n, '-P8')).join(' ')}]q`).join(' ') + ' rq').join(' '), { bpm: 84, text: "4つのフレーズを再生" })}
      <p>この章では、前の章のトニックとドミナントのフレーズにプレドミナントの和音を加えます。IV と ii、その7の和音、下中音と中音の和音、プレドミナントを使う終止、そして第2転回形の三和音、つまり <b>6–4 の和音</b>が現れる4つの方法です。</p>`,
    cam: { target: [ST.map, -0.6, 0], az: -4, el: 10, dist: 66 }, lit: 'map', look: {}, scene: 'map',
    fig: "トニック、プレドミナント、ドミナント、トニック",
  },
  {
    kicker: '5.1', title: "プレドミナント機能", sub: "IV と ii はドミナントへ導く",
    body: `
      <p class="lede">フレーズは、トニックからドミナントへまっすぐ進んで戻ることができます（T–D–T）。ドミナントの前に<b>プレドミナント</b>を挟む（T–PD–D–T）と、まずトニックからさらに離れるので、ドミナントを通っての帰還が調をいっそう強く確立します。</p>
      <p>二つのプレドミナントの和音は、<b>下属和音</b> ${R('IV')}（C 長調では ${spell('C', 'IV')}）と、<b>上主和音</b> ${R('ii')}（${spell('C', 'ii')}）です。この二つは ${deg(4)} と ${deg(6)} を共有し、どちらもたいてい ${deg(4)} を低音に置きます。その低音はドミナントの下で ${deg(5)} へ上がります：根音位置の ${R('IV')}、または第1転回形の ${R('ii')}（${R('ii6')}）です。</p>
      ${satb(M.PREDOM, { label: "C 長調：I、IV、ii6、V、I を四声で" })}
      <p>ここではプレドミナントの区間に二つの和音があります。${R('IV')} は同じ低音 F の上で ${R('ii6')} へ動き、変わるのはソプラノだけ（C から D）です。作曲家はこうして書きます。T–PD–D–T という<b>背景</b>を、<b>表層</b>（前景）でさらに多くの和音によって肉づけし、各区間を調性音楽の慣習に従ったさまざまな組み合わせで拡張するのです。</p>
      <ul>
        <li>${R('IV')}–${R('V')} には共通音がありません。平行5度や平行8度を避けるため、上の声部を、上がる低音とは反対に下げます。</li>
        <li>${R('ii6')} では低音（${deg(4)}）、つまりその和音の第3音を重複します。</li>
        <li>順序が要点です。ドミナントは通常プレドミナントに戻りません（${R('V')}–${R('IV')} は<b>逆行</b>で、18世紀様式では避けられます）。</li>
      </ul>`,
    cam: { target: [ST.predom, 6.0, 0], az: -4, el: 6, dist: 44 }, lit: 'pdMajor', look: {}, scene: 'predom',
    fig: "C 長調のプレドミナント",
  },
  {
    kicker: '5.1', title: "短調のプレドミナント、そして旋律の下で", sub: "iv と ii°⁶、ソプラノの音に合わせたプレドミナントの選び方",
    body: `
      <p class="lede">短調のプレドミナントは、短三和音の <b>${R('iv')}</b> と、減三和音の <b>${R('iio')}</b> です。${R('iio')} はほとんどいつも第1転回形の ${R('iio6')} で使い、減5度が低音に来ないようにします。</p>
      ${satb(M.IV_MINOR, { label: "A 短調：i、iv、V、i を四声で" })}
      ${satb(M.PREDOM_MINOR, { label: "A 短調：i、ii°6、V、i を四声で" })}
      <p>${KEY('a')}では、${R('iv')} は ${spell('a', 'iv')}、${R('iio6')} は D の上の ${spell('a', 'iio')} です。どちらも ${deg(6)}、つまり F を保ち、ドミナントで半音下の ${deg(5)}、つまり E へ下がります（図の青）。${deg(6)} を上げた導音 G♯ へ上げてはいけません。その旋律的な増2度は声部進行の誤りです。</p>
      <p><b>旋律に和声をつける。</b>ソプラノの音を含むプレドミナントを選びます。長調では次のとおりです。</p>
      ${tbl(['soprano', "それを保持するプレドミナント", "ほかの三和音"], [4, 6, 2, 1].map(d => [deg(d), holders(d).filter(r => ['IV', 'ii'].includes(r)).map(R).join(', ') || '–', holders(d).filter(r => !['IV', 'ii'].includes(r)).map(R).join(', ')]))}
      <p>ドミナントの前のソプラノ ${deg(4)} または ${deg(6)} には ${R('IV')} または ${R('ii')} が自然に合い、${deg(2)} には ${R('ii')}、${deg(1)} には ${R('IV')} が合います。そして低音は、たいてい ${deg(4)} から V の ${deg(5)} へ上がります。</p>`,
    cam: { target: [ST.predom, -5.4, 0], az: -4, el: 6, dist: 44 }, lit: 'pdMinor', look: {}, scene: 'predom',
    fig: "A 短調の ii°⁶",
  },
  {
    kicker: '5.2', title: "下中音", sub: "vi：トニックの代理、または弱いプレドミナント",
    body: `
      <p class="lede">下中音の三和音 ${R('vi')}（短調では ${R('VI')}）は、トニックと二つの音を、下属和音とも二つの音を共有します。トニックの代わりになることも、それ自体が弱いプレドミナントとして別のプレドミナントへ進むこともできます。</p>
      ${tbl(['chord', `in ${KEY('G')}`, "vi と共有"], ['I', 'vi', 'IV'].map(rn => [R(rn), spell('G', rn), rn === 'vi' ? '–' : M.holds('G', rn).filter(n => M.holds('G', 'vi').includes(n)).map(n => sh(n + '4')).join(', ')]))}
      <p>ふつうの位置は、トニックとプレドミナントの間で、低音が3度ずつ下がります。${deg(1)}–${deg(6)}–${deg(4)}：${prog(M.VI)}。</p>
      ${satb(M.VI, { label: "G 長調：I、vi、IV、V、I を四声で" })}
      <p>${R('I')}から${R('vi')}へは、二つの上声部が共通音を保ち、一つが順次上行します。${R('vi')}から${R('IV')}へも、やはり二つが保持されます。短調の${R('VI')}は、下げた${deg(6)}の上の長三和音（A 短調では ${spell('a', 'VI')}）で、同じように働きます。</p>
      <p>${R('vi')}はトニックとして聞こえることがあるため、ドミナントが${R('I')}ではなくそこへ進むと、意表をつく響きになります。それが次のページです。</p>`,
    cam: { target: [ST.vi, 1.8, 0], az: -4, el: 6, dist: 40 }, lit: 'viProg', look: {}, scene: 'vi',
    fig: "I – vi – IV – V – I",
  },
  {
    kicker: '5.2', title: "偽進行", sub: "V から I ではなく V から vi へ",
    body: `
      <p class="lede">進行のなかには、名前がつくほど特徴的なものがあります。<b>偽進行</b>では、ドミナントがトニック以外の和音へ進み、ほとんどの場合は下中音です。長調では ${R('V')}–${R('vi')}、短調では ${R('V')}–${R('VI')} です。</p>
      ${satb(M.DECEPTIVE, { label: "D 長調：I、IV、V、vi を四声で" })}
      <p>低音は本来 ${deg(5)} から ${deg(1)} へ下がるはずですが、${deg(6)} へ順次上行します（図の赤）。ゴーストの和音は、耳が期待した ${R('I')} です。上声部は、まるでトニックが来たかのように動きます。</p>
      <ul>
        <li>導音は ${deg(1)} へ上行し（青）、${deg(2)} は ${deg(1)} へ下行します。</li>
        <li>残りの声部は下行するので、${R('vi')} の<b>第3音</b>（トニックの音）が重複されます。</li>
        <li>上声部は上行する低音とは反対に動くので、平行5度や平行8度を避けられます。</li>
      </ul>
      <p>短調では重複する第3音がいっそう大切です。導音をトニックへの上行以外に動かすと、増2度ができてしまいます。</p>
      ${satb(M.DECEPTIVE_MINOR, { label: "A 短調：i、iv、V、VI を四声で" })}`,
    cam: { target: [ST.deceptive + 0.6, 1.8, 0], az: -4, el: 6, dist: 42 }, lit: 'decProg', look: {}, scene: 'deceptive',
    fig: "V – vi、そして来なかった I",
  },
  {
    kicker: '5.3', title: "プレドミナントの7の和音", sub: "ii⁷ と IV⁷：準備され、下行する7度",
    body: `
      <p class="lede">プレドミナントの三和音に7度を加えても、機能は変わりません。${R('ii7')}と、その第1転回形 ${R('ii65')}（${R('IV')}や${R('ii6')}のように ${deg(4)} が低音）が最もよく使われ、${R('IV7')} も現れます。</p>
      ${tbl(['chord', "長調で", "短調で"], [['ii7', 'iiø7'], ['IV7', 'iv7']].map(([maj, min]) => [`${R(maj)} / ${R(min.replace('ø7', 'ø7'))}`, `${Q7('F', maj)}：F 長調の ${spell('F', maj)}`, `${Q7('a', min)}：A 短調の ${spell('a', min)}`]))}
      <p>ほとんどの7の和音と同じく、<b>和音の7度は順次下行して解決</b>します。たいていは<b>準備</b>もされます。直前の和音で同じ声部に同じ音が鳴っているということです。この例では、テノールの F が ${R('I')} から保持され、${R('V')} で E へ下がります。</p>
      ${satb(M.SEVENTH, { label: "F 長調：I、ii65、V、I を四声で。テノールの F は保持され、そのあと E へ下がる" })}
      <p>7度は<b>保持</b>されることもあります。解決する前に、同じ声部のまま次の和音へ保持されるのです。${R('ii7')}や${R('ii65')}がカデンツの 6–4 へ動くときにこうなり、7度は低音の上の4度になってから下行します（5.6）。</p>
      ${satb(M.RETAINED, { durs: ['h', 'h', 'h', 'h', 'w'], time: '4/4', under: ['I', 'ii65', 'V64', '5/3', 'I'], label: "C 長調：I、ii65、V の 6–4 から 5–3、I。ソプラノの C は保持され、そのあと B へ下がる" })}`,
    cam: { target: [ST.seventh, 1.8, 0], az: -4, el: 6, dist: 38 }, lit: 'sevProg', look: {}, scene: 'seventh',
    fig: "ii⁶₅：7度が保持され、そして下行する",
  },
  {
    kicker: '5.4', title: "中音", sub: "iii は長調ではまれ。III は短調の平行長調",
    body: `
      <p class="lede">中音の三和音は、18世紀の進行ではほとんど使われません。長調の ${R('iii')}（C では ${spell('C', 'iii')}）は、トニックと二つの音を、ドミナントとも二つの音を共有するので、はっきり家を離れることも、そちらへ強く向かうこともありません。</p>
      <p>${R('iii')}が現れるときは、ソプラノが ${deg(1)} から ${deg(6)} へ下がる途中で ${deg(7)} に和声をつけ、${R('IV')} または ${R('vi')} へ進むのがふつうです（図の青）。</p>
      ${satb(M.MEDIANT, { label: "C 長調：I、iii、IV、V、I を四声で" })}
      <p>短調では中音のほうがよく使われます。${R('III')}は、下げた${deg(3)}の上の長三和音で、自然的な${deg(7)}（A 短調では ${spell('a', 'III')}、G♯ ではなく G ナチュラル）で作られ、<b>平行長調</b>のトニックの三和音です。短調のフレーズが ${R('III')} へ進むと、その調のほうへ傾きます。</p>
      ${satb(M.MEDIANT_MINOR, { label: "A 短調：i、III、iv、V、i を四声で" })}`,
    cam: { target: [ST.mediant, -0.6, 0], az: -4, el: 6, dist: 68 }, lit: 'iiiMajor', look: {}, scene: 'mediant',
    fig: "C 長調の iii、A 短調の III",
  },
  {
    kicker: '5.5', title: "終止とプレドミナント機能", sub: "変格終止、フリギア半終止、偽終止",
    body: `
      <p class="lede">正格終止（${R('V')}–${R('I')}）と半終止（${R('V')} で終わる）は、ドミナントでフレーズを閉じます。ほかに、プレドミナントを含む、あるいはトニックの代わりをする終止が三つあります。</p>
      <ul>
        <li><b>変格終止</b>：${R('IV')}–${R('I')}（短調では ${R('iv')}–${R('i')}）。プレドミナントがそのままトニックへ進みます。正格終止のあとに短い拡張としてつくことがよくあります。</li>
        <li><b>フリギア半終止</b>：${R('iv6')}–${R('V')}、<b>短調のみ</b>。低音が半音下がり、${deg(6)} から ${deg(5)} へ。ソプラノはしばしば ${deg(5)} へ上がり、外声部は6度からオクターブへ広がります。低音の半音下行がフリギア旋法を思わせるので、この名があります。</li>
        <li><b>偽終止</b>：フレーズの終わりでの ${R('V')}–${R('vi')}（${R('V')}–${R('VI')}）。トニックがあるべき場所にトニック以外の和音を置いて、正格終止の ${R('V')}–${R('I')} を避けるので、フレーズは続かなければなりません。</li>
      </ul>
      ${M.CADENCES.map(c => satb(c.p, { label: `${KEY(c.p.key)}の${c.name}終止：${c.p.chords.map(x => x.rn).join(', ')}` })).join(' ')}
      <p>試験では、最後の二つの和音から終止の名前を答えます。低音を聞きましょう。トニックへ5度下行（または4度上行）なら正格、${deg(4)}から${deg(1)}なら変格、短調で${deg(5)}へ半音下行ならフリギア、${deg(5)}から${deg(6)}へ全音上行なら偽です。</p>`,
    cam: { target: [ST.cadences, 1.8, 0], az: -4, el: 6, dist: 44 }, lit: 'cadences', look: {}, scene: 'cadences',
    fig: "変格、フリギア半、偽",
  },
  {
    kicker: '5.6', title: "カデンツの 6–4", sub: "V⁶₄–⁵₃：ドミナントの上の二重掛留",
    body: `
      <p class="lede">第2転回形の三和音、<b>6–4 の和音</b>は、5度の音が低音にあり、その上に4度があります。その4度が低音に対して不協和なので、6–4 の和音が現れる場面は四つしかありません。<b>カデンツ</b>、<b>ペダル</b>（刺繍）、<b>経過</b>、そして<b>アルペジオ</b>です。</p>
      <p><b>カデンツの 6–4</b> は、ドミナントの直前、たいていは終止で現れます。音はトニックの三和音と同じですが、トニックとしては働きません。ドミナント自身の低音の上で、その6度と4度が順次下行して${R('V')}の5度と3度になります。ドミナントの装飾、つまり二重掛留です。</p>
      ${satb(M.CAD64, { durs: ['h', 'h', 'h', 'h', 'w'], time: '4/4', under: ['I', 'IV', 'V64', '5/3', 'I'], label: "G 長調：I、IV、V の 6–4 から 5–3、I。低音 D は保持され、B は A へ、G は F♯ へ下がる" })}
      <p>${KEY('G')}では、保持される低音 D の上で、6度の ${sh(M.SUSP[0].from)} が ${sh(M.SUSP[0].to)} へ、4度の ${sh(M.SUSP[1].from)} が ${sh(M.SUSP[1].to)} へ下がります。そのため、${R('V')} の数字は <sup>6</sup><sub>4</sub>–<sup>5</sup><sub>3</sub> となり、上声部が動く一つのドミナントです。</p>
      <p>これは、解決先の${R('V')}より<b>強い拍</b>に置かれます。ここでは第1拍で、${R('V')} は第3拍です。</p>`,
    cam: { target: [ST.cad64, 6.0, 0], az: -4, el: 6, dist: 44 }, lit: 'susp', look: {}, scene: 'cad64',
    fig: "6度から5度へ、4度から3度へ",
  },
  {
    kicker: '5.6', title: "カデンツの 6–4 を書く", sub: "準備、重複、解決、数字付き低音",
    body: `
      <p class="lede">カデンツの 6–4 はプレドミナント（${R('IV')}、${R('ii6')}、${R('ii65')}）に続き、同じ低音の上で ${R('V')} または ${R('V7')} へ解決します。</p>
      <ul>
        <li><b>低音を重複</b>します。${deg(5)} は、${R('V')} へ保持される音です。</li>
        <li><b>低音の上の6度と4度は必ず順次下行して解決</b>し、5度と3度になります。低音を重複している声部はたいてい保持されます。</li>
        <li>${R('V')}より強い拍に置きます。</li>
        <li><b>数字付き低音</b>では、一つの低音の下の <sup>6</sup><sub>4</sub>–<sup>5</sup><sub>3</sub> がまさにこのことを表します。6は5へ、4は3へ動きます。</li>
      </ul>
      ${satb(M.RETAINED, { durs: ['h', 'h', 'h', 'h', 'w'], time: '4/4', under: ['I', 'ii65', 'V64', '5/3', 'I'], label: "C 長調：I、ii65、V の 6–4 から 5–3、I を四声で" })}
      <p>${R('ii65')}からは、和音の7度の C を 6–4 へ保持でき、そこでは G の上の4度になり、残りの解決とともに B へ下がります（図の赤）。7度はやはり順次下行して解決し、遅れるだけです。</p>
      <p>よくある誤りは次のとおりです。弱い拍に置いた 6–4 のあとに強い拍で ${R('V')} が来ること。4度が下行ではなく上行すること。そして 6–4 をトニックとして扱い、${R('V')} ではなく ${R('IV')} や ${R('vi')} へ進むことです。</p>`,
    cam: { target: [ST.cad64, -5.4, 0], az: -4, el: 6, dist: 44 }, lit: 'retained', look: {}, scene: 'cad64',
    fig: "ii⁶₅ から V⁶₄–⁵₃ へ",
  },
  {
    kicker: '5.7', title: "経過の 6–4", sub: "低音の経過音に和声をつける",
    body: `
      <p class="lede"><b>経過の 6–4</b> は、低音の3音からなる音階の断片（上行でも下行でも）の中央の音に和声をつけます。低音の音が経過音で、6–4 の和音はその上に作られます。</p>
      ${satb(M.PASSING, { durs: ['h', 'q', 'h.'], time: '3/4', label: "C 長調：I、V の 6–4、I6。低音は C、D、E と上行する" })}
      <p>${prog(M.PASSING)}では、転回形が変わるトニックの下で低音が${M.PASSING.chords.map(c => sh(c.n[3])).join('–')}と上がり、${R('V64')}（${spell('C', 'V')}）がその間を埋めます。逆の${R('I6')}–${R('V64')}–${R('I')}は下行します。</p>
      <ul>
        <li><b>弱い拍</b>に置かれます。</li>
        <li>和音の<b>5度の音を重複</b>します。つまり低音です。</li>
        <li><b>すべての声部が順次進行</b>します（または共通音を保ちます）。</li>
      </ul>
      <p>同じ低音の経過音には、代わりに ${R('viio6')} で和声をつけることもできます：${R('I')}–${R('viio6')}–${R('I6')}。</p>`,
    cam: { target: [ST.passing, 1.8, 0], az: -4, el: 6, dist: 32 }, lit: 'passing', look: {}, scene: 'passing',
    fig: "経過する低音の上の 6–4",
  },
  {
    kicker: '5.7', title: "ペダルの 6–4", sub: "保持される低音の上での刺繍音の動き",
    body: `
      <p class="lede"><b>ペダル</b>（または<b>刺繍</b>）の <b>6–4</b> では、低音は動かず、根音位置の三和音の第3音と第5音が、それぞれ上の隣接音へ上がって戻ります。</p>
      ${satb(M.PEDAL, { durs: ['q', 'q', 'h'], time: '4/4', label: "C 長調：保持される C の上での I、IV の 6–4、I" })}
      <p>トニックの C の上で、E が F へ、G が A へ上がって ${R('IV64')}（C が低音の ${spell('C', 'IV')}）になり、そのあと両方が元へ戻ります。ドミナントの低音の上でも、同じ動きが ${R('V')}–${R('I64')}–${R('V')} になります。</p>
      <ul>
        <li>6–4 はたいてい<b>弱い拍</b>に置かれ、同じ和音の二つの提示の間にあります。</li>
        <li>低音は保持され（ペダル・ポイント）、6–4 でも重複されます。</li>
        <li>動くのは二つの刺繍音の声部だけで、もう一つの上声部は保持されます。</li>
      </ul>`,
    cam: { target: [ST.pedal, 1.8, 0], az: -4, el: 6, dist: 32 }, lit: 'pedal', look: {}, scene: 'pedal',
    fig: "ペダルの上の刺繍音",
  },
  {
    kicker: '5.7', title: "アルペジオの 6–4", sub: "低音が一つの和音をアルペジオにする",
    body: `
      <p class="lede"><b>アルペジオの 6–4</b> は、上声部が保持されるあいだに低音が三和音を分散させるときの副産物です。低音が5度の音に達した瞬間、和音は第2転回形になりますが、新しい和声が来たわけではありません。</p>
      ${satb(M.ARPEG, { durs: ['q', 'q', 'q', 'q'], time: '4/4', label: "C 長調：I、I6、I の 6–4、I。低音が C、E、G とアルペジオになる" })}
      <p>低音は、上のように三和音全体を分散することも、ワルツや行進曲の伴奏のように根音と5度の音を交互に弾くこともあります。</p>
      ${score({ key: 'C', time: '3/4', staves: [{ clef: 'treble', voices: [{ notes: "rq [E4 G4 C5]q [E4 G4 C5]q | rq [E4 G4 C5]q [E4 G4 C5]q | rq [F4 G4 B4]q [F4 G4 B4]q | rq [E4 G4 C5]h" }] }, { clef: 'bass', voices: [{ notes: "C3q rq rq | G2q rq rq | G2q rq rq | C3q rh" }] }], under: ['I', '', '', 'I64', '', '', 'V7', '', '', 'I'], play: true, bpm: 132, label: "ワルツ：C 長調の和音の下で低音が C と G を交互に弾き、そのあと V7 から I へ" })}
      <p>四つの 6–4 の和音を、並べて見てみましょう。</p>
      ${tbl(['type', 'bass', 'beat', "上声部"], [['cadential', "V（5̂）へ保持", 'strong', "6度と4度が5度と3度へ下がる"], ['passing', "経過音（順次、順次）", 'weak', "順次進行。5度の音を重複"], ["ペダル（刺繍）", 'held', 'weak', "上の隣接音へ上がって戻る"], ['arpeggiated', "一つの和音の中での跳躍", 'any', 'hold']].map(r => [`<b>${r[0]}</b>`, r[1].replace('5̂', deg(5)), r[2], r[3]]))}`,
    cam: { target: [ST.arpeggiated, 1.8, 0], az: -4, el: 6, dist: 34 }, lit: 'arpeggiated', look: {}, scene: 'arpeggiated',
    fig: "一つの和音、その低音のアルペジオ",
  },
];

// the chord sounding in a scene's progression, for the plates
const nowIn = (s, key, p, from = 0, span = 0.75) => { const k = M.colAt(s, key, p.chords.length, from, span).k; return k >= 0 ? p.chords[k] : null; };
const nowFacts = (s, key, p, from, span) => { const c = nowIn(s, key, p, from, span); return c ? [['now', R(c.rn)], ["音（S A T B）", c.n.map(sh).join(' ')], ['function', /64$/.test(c.rn) ? "6–4：装飾の和音" : fnOf(c.rn.replace(/\d+$/, '')) ?? '–']] : [['now', 'rest']]; };
const progFacts = p => [['key', KEY(p.key)], ['progression', prog(p)], ["声部進行の誤り", `${M.errors(p).length}`]];
export const PLATES = {
  map: { text: "C 長調の和音を機能ごとに示したもの。トニックの和音は家、プレドミナントの和音は離れてドミナントへ向かい、ドミナントの和音はトニックへ戻ります。vi はトニックの列にありますが、弱いプレドミナントとして先へ進めます。iii はほとんど使われません。フレーズは左から右へ進み、I か、偽進行では vi で終わります。", facts: s => { const a = M.phraseAt(s); return [['phrase', a.p.name], ['now', a.j >= 0 ? R(a.p.path[a.j][1]) : 'rest'], ['notes', a.j >= 0 ? T.roman(M.MAP_KEY, a.p.path[a.j][1]).names.map(n => sh(n + '4')).join(' ') : '–']]; } },
  flow: { text: "機能のふつうの順序：トニック、プレドミナント、ドミナント、トニック。同じ列の中で動くのは問題ありません。ドミナントからプレドミナントへ戻る動き（逆行）は、18世紀様式では避けられます。", facts: () => [['order', "T → PD → D → T"], ['avoided', "D → PD"]] },
  pdMajor: { text: "プレドミナントが二つ続く場合：IV、次に同じ低音 F の上の ii⁶（動くのはソプラノだけで、C から D）、そして V と I。ii⁶ では低音、つまりその和音の第3音が重複されます。", facts: s => [...nowFacts(s, 'predom', M.PREDOM, 0, 0.375), ...progFacts(M.PREDOM)] },
  pdMinor: { text: "A 短調の ii°⁶：D の上の B D F で、第3音が重複されています。アルトの F（6̂）は V で半音下がって E になります。", facts: s => [...nowFacts(s, 'predom', M.PREDOM_MINOR, 0.5, 0.375), ...progFacts(M.PREDOM_MINOR)] },
  viProg: { text: "G 長調の I – vi – IV – V – I。低音は G から E、C へと3度ずつ下がり、どの一歩でも二つの上声部が共通音を保ちます。", facts: s => [...nowFacts(s, 'vi', M.VI), ...progFacts(M.VI)] },
  decProg: { text: "偽進行。V が vi へ進みます。低音は5度下がる代わりに順次上がり、導音は依然としてトニックへ上がり、vi の第3音 D が重複されます。ゴーストは、期待された I です。", facts: s => [...nowFacts(s, 'deceptive', M.DECEPTIVE), ["vi で重複", sh(M.DECEPTIVE.chords[3].n[0]) + "（第3音）"]] },
  sevProg: { text: "F 長調の ii⁶₅：B♭ の上の G B♭ D F。7度の F はテノールで準備され（I から保持）、V で順次下行して E に解決します。", facts: s => [...nowFacts(s, 'seventh', M.SEVENTH), ['seventh', `${sh(M.SEVENTH.chords[1].n[M.SEV_VOICE])} → ${sh(M.SEVENTH.chords[2].n[M.SEV_VOICE])}`], ['quality', Q7('F', 'ii7')]] },
  iiiMajor: { text: "iii は、ソプラノが C、B、A と下がるときに導音に和声をつけ、IV へ進みます。18世紀様式ではまれです。", facts: s => [...nowFacts(s, 'mediant', M.MEDIANT, 0, 0.375), ['iii', spell('C', 'iii')]] },
  iiiMinor: { text: "A 短調の III は C 長調の和音です。平行長調のトニックで、自然的な 7̂（G♯ ではなく G）で作られます。", facts: s => [...nowFacts(s, 'mediant', M.MEDIANT_MINOR, 0.5, 0.375), ['III', spell('a', 'III')], ["平行長調", KEY(T.relative('a'))]] },
  cadences: { text: "三つの終止：C 長調の変格終止 IV–I。A 短調のフリギア半終止 iv⁶–V（低音は F から E へ半音、赤）。C 長調の偽終止 V–vi（低音は G から A へ上行、青）。", facts: s => { const all = M.CADENCES.flatMap(c => c.p.chords.map(x => ({ ...x, name: c.name }))), k = M.colAt(s, 'cadences', all.length).k; return [['now', k >= 0 ? `${R(all[k].rn)} (${all[k].name})` : 'rest'], ...M.CADENCES.map(c => [c.name, prog(c.p)])]; } },
  cad64: { text: "G 長調の I – IV – V⁶₄–⁵₃ – I。6–4 の音は G、B、D でトニックの三和音ですが、D の上ではドミナントの装飾として働きます。", facts: s => [...nowFacts(s, 'cad64', M.CAD64, 0, 0.375), ...progFacts(M.CAD64)] },
  susp: { text: "二重掛留：保持される低音 D の上で、6度の B が5度の A へ、4度の G が3度の F♯ へ下がります。どちらも順次下行して解決します。", facts: () => [...M.SUSP.map(x => [`${x.fig} → ${x.res}`, `${sh(x.from)} → ${sh(x.to)}`]), ['bass', `${sh(M.CAD64.chords[M.CAD].n[3])}、保持され重複`]] },
  retained: { text: "C 長調で ii⁶₅ からカデンツの 6–4 へ：ソプラノの C は ii⁶₅ の7度で、G の上の4度として保持され、そのあと B へ下がります。", facts: s => [...nowFacts(s, 'cad64', M.RETAINED, 0.5, 0.375), ...progFacts(M.RETAINED)] },
  passing: { text: "経過の 6–4：I – V⁶₄ – I⁶。低音は C–D–E と経過します。6–4 は経過音の上にあり、その5度の D が重複され、すべての声部が順次進行するか保持されます。", facts: s => [...nowFacts(s, 'passing', M.PASSING), ['bass', M.PASSING.chords.map(c => sh(c.n[3])).join(' – ')]] },
  pedal: { text: "ペダルの 6–4：保持される C の上での I – IV⁶₄ – I。E と G が F と A へ上がって戻ります。", facts: s => [...nowFacts(s, 'pedal', M.PEDAL), ['bass', `${sh(M.PEDAL.chords[0].n[3])}、保持`]] },
  arpeggiated: { text: "アルペジオの 6–4：一つのトニックの和音で、上声部が保持されるあいだ低音が C–E–G と跳躍します。6–4 は、低音が G に達した瞬間にすぎません。", facts: s => [...nowFacts(s, 'arpeggiated', M.ARPEG), ['bass', M.ARPEG.chords.map(c => sh(c.n[3])).join(' – ')]] },
};
