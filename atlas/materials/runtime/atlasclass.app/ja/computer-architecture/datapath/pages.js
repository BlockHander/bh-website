// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number and control value comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${s}</code>`;
const E = M.EX;
const CAM = x => ({ target: [x + 0.2, 1.6, 0], az: 0, el: 4, dist: 74 });
const big = n => n.toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "第5章", title: "単一サイクルプロセッサ", sub: "データパスとその制御",
    body: `
      <p class="lede">第2章と第3章で部品がそろいました。加算器、ALU、マルチプレクサ、レジスタ、メモリです。第4章で命令がそろいました。こんどは、部品を配線して、命令を実行させます。</p>
      <p>図は、${c('lw')}、${c('sw')}、${c('add')}のようなR形式の算術命令、${c('beq')}の、4種類の命令に対応した完全なRISC-Vプロセッサです。HarrisとHarrisの教科書で教えられている設計を、少しだけ単純にしたものです。</p>
      <p>これは<b>単一サイクル</b>です。各命令は、あるクロックエッジで始まり、次のエッジまでに終わります。エッジでPCが次のアドレスを読み込み、サイクルのあいだに、命令は組合せ論理回路の中を左から右へ流れ、次のエッジで結果がレジスタかメモリに書き込まれます。</p>
      <p>どのプロセッサにも2つの半分があり、ここではどちらも見えます。<b>データパス</b>は、データを動かして変換します。下に沿った幅の広いバスです。上にある<b>制御ユニット</b>は、命令のオペコードを読み、マルチプレクサとライトイネーブルを設定して、データパスが正しく動くようにします。4つの命令が、それぞれ別の経路を光らせるところを見てください。</p>`,
    cam: CAM(ST.dp0), lit: 'dpall', look: {}, scene: 'dp0',
    fig: "4つの命令、4つの経路",
  },
  {
    kicker: '5.1', title: "データパスの要素", sub: "各ブロックのはたらき",
    body: `
      <p class="lede">データパスの各ブロックは、前の章に出てきた回路のどれかです。</p>
      ${tbl(['element', "働き"], M.PARTS.map(([, n, d]) => [n, d]))}
      <p>状態が置かれる場所は、PC、レジスタファイル、データメモリの3か所だけです。どれもクロックエッジで書き込まれます（ライトイネーブルがオンのときだけです）。メモリの読み出しを含め、ほかはすべて組合せ論理として扱います。アドレスを与えると、遅延のあとにデータが出てきます。</p>
      <p>この設計では、命令とデータを別々のメモリに置くので、1サイクルで命令のフェッチとワードのロードができます。実際のプロセッサは主記憶を1つだけ持ちますが、命令用とデータ用の<b>キャッシュ</b>（第7章）を分けていて、同じ役目を果たします。</p>`,
    cam: CAM(ST.parts), lit: 'p_rf', look: {}, scene: 'parts',
    fig: "単体",
  },
  {
    kicker: '5.2', title: "ロードの実行", sub: E.lw.asm,
    body: `
      <p class="lede">ロードはほぼすべてのブロックを使うので、最初にたどるのにいちばん向いています。${c(E.lw.asm)}です。</p>
      <ol><li>PCがアドレスを命令メモリに送り、命令メモリが命令を出力します。</li>
      <li>そのrs1フィールド（${c('x9')}）が、レジスタファイルの1つめの読み出しポートに入ります。${c('x9')} = ${c(M.hex(E.lw.regs.x9))}です。同時に拡張器が定数8を取り出し、符号拡張します。</li>
      <li>ALUSrcのマルチプレクサが定数を選び、ALUが足します。${M.hex(E.lw.regs.x9)} + 8 = ${M.hex(E.lw.addr)}。</li>
      <li>データメモリがそのアドレスを読みます。${E.lw.val}です（内容は仮のもの）。</li>
      <li>結果のマルチプレクサがメモリの出力を選び、それがレジスタファイルの書き込みポートへ、rd（${c('x6')}）をアドレスとして入ります。クロックエッジで、${c('x6')}は${E.lw.val}になります。</li></ol>
      <p>そのあいだに、PC + 4の加算器（青）が次のアドレスを計算し、PCは同じエッジでそれを読み込みます。図は、信号が届くにつれて、各配線を光らせます。</p>`,
    cam: CAM(ST.lw), lit: 'dp_lw', look: {}, scene: 'lw',
    fig: "ロードの経路",
  },
  {
    kicker: '5.3', title: "ストアの実行", sub: E.sw.asm,
    body: `
      <p class="lede">ストアは、ロードとまったく同じようにアドレスを作り、そのあと、読むのではなく書きます。${c(E.sw.asm)}です。</p>
      <p>ALUは、${c('x9')}と符号拡張された定数から、${M.hex(E.sw.regs.x9)} + 4 = ${M.hex(E.sw.addr)}を計算します。2つめの読み出しポートがデータ、つまり${c('x7')} = ${E.sw.regs.x7}を出し、それはメモリの書き込みデータ入力へまっすぐ進みます。</p>
      <p>制御信号のうち、ロードと違うものが2つあります。<b>MemWrite</b>が1なので、メモリはクロックエッジで${M.hex(E.sw.addr)}に${E.sw.regs.x7}を格納します。<b>RegWrite</b>が0なので、レジスタファイルの書き込みポートに届いたものは無視されます。ストアはどのレジスタも変えません。</p>
      <p>即値拡張器の動きも違います。ストアの定数は2つのフィールドに分かれているので（第4章のS形式）、制御ユニットは<b>ImmSrc</b>を設定して、どのビットを集めるかを伝えます。</p>`,
    cam: CAM(ST.sw), lit: 'dp_sw', look: {}, scene: 'sw',
    fig: "ストアの経路",
  },
  {
    kicker: '5.4', title: "R形式の命令の実行", sub: E.rtype.asm,
    body: `
      <p class="lede">R形式の命令は、2つのレジスタを読み、ALUで演算し、結果を書き込みます。${c(E.rtype.asm)}です。</p>
      <p>読み出しポートは両方使われます。${c('x6')} = ${E.rtype.regs.x6}、${c('x7')} = ${E.rtype.regs.x7}です。<b>ALUSrc</b>は0なので、マルチプレクサは定数ではなく2つめのレジスタを通します。命令のfunct3とfunct7のフィールドから決まるALU制御が、加算を選びます。${E.rtype.regs.x6} + ${E.rtype.regs.x7} = ${E.rtype.val}。</p>
      <p>データメモリは必要ありません。<b>ResultSrc</b>は0なので、結果のマルチプレクサはALUの出力を取り、<b>RegWrite</b>がオンなので、クロックエッジで${c('x5')}は${E.rtype.val}になります。</p>
      <p>同じ配線が、${c('sub')}、${c('and')}、${c('or')}、${c('slt')}にも使えます。変わるのはALU制御だけです。${c('addi')}を加えるのも、ほとんど費用がかかりません。R形式の経路で、ALUSrcが定数になるだけです。メモリを使わないロードのようなものです。</p>`,
    cam: CAM(ST.rtype), lit: 'dp_rtype', look: {}, scene: 'rtype',
    fig: "addの経路",
  },
  {
    kicker: '5.5', title: "分岐の実行", sub: E.beq.asm,
    body: `
      <p class="lede">分岐は、次の命令をどこから取るかを決めます。${c(E.beq.asm)}は、${c('x5')}が${c('x6')}に等しければ、16バイト先へ跳びます。</p>
      <p>ALUは2つのレジスタを引き算し（${E.beq.regs.x5} − ${E.beq.regs.x6} = 0）、<b>ゼロ</b>フラグを立てます。並行して、分岐用の加算器が分岐先を計算します。PCの${M.hex(E.beq.pc)}に、符号拡張したオフセット16を足して、${M.hex(E.beq.target)}です。</p>
      <p>次に、PCのマルチプレクサが選びます。命令が分岐<i>かつ</i>ゼロが1なら分岐先、そうでなければPC + 4です。この選択信号が<b>PCSrc</b> = Branch AND Zeroです。ここではレジスタが等しいので、次のPCは${M.hex(E.beq.next)}です。</p>
      <p>オフセットは分岐命令自身のアドレスからの相対値なので、コードをメモリのどこに読み込んでも、分岐は正しく動きます。RISC-Vの分岐オフセットはいつも偶数です（命令は偶数アドレスにあるからです）。そのため、B形式は最下位ビットを保存せず、届く範囲が2倍の±4 KiBになります。</p>`,
    cam: CAM(ST.beq), lit: 'dp_beq', look: {}, scene: 'beq',
    fig: "成立した分岐の経路",
  },
  {
    kicker: '5.6', title: "制御ユニット", sub: "オペコードから制御信号へ",
    body: `
      <p class="lede">制御ユニットは、オペコードを入力、制御信号を出力とする組合せ論理回路です。仕事のすべては、真理値表です。</p>
      ${tbl(['instruction', 'opcode', ...M.SIGNALS], M.KINDS.map(k => [M.KNAME[k], c(M.CONTROL[k].op), ...M.SIGNALS.map(s => M.CONTROL[k][s])]))}
      <ul><li><b>RegWrite</b>：エッジでレジスタファイルに書き込む。<b>MemWrite</b>：データメモリに書き込む。</li><li><b>ALUSrc</b>：ALUの2つめのオペランドを、レジスタ（0）から取るか、定数（1）から取るか。</li><li><b>ResultSrc</b>：ALUの結果（0）を書き戻すか、ロードしたワード（1）を書き戻すか。</li><li><b>ImmSrc</b>：どの形式の定数を拡張するか。<b>Branch</b>：これは分岐命令である。</li><li><b>ALUOp</b>：加算（00）、減算（01）、またはfunct3とfunct7を見る（10）。もう1つの小さな復号器が、これを第2章のALU制御に変えます。</li></ul>
      <p>xは「ドントケア」です。その命令では、データパスのどの部分もその信号を使いません（ストアはレジスタに書かないので、結果の取得元は関係ありません）。ドントケアがあると、論理をさらに簡単にできます。</p>`,
    cam: { target: [ST.control, 4.0, 0], az: 0, el: 4, dist: 78 }, lit: 'ctltable', look: {}, scene: 'control',
    fig: "制御信号",
  },
  {
    kicker: '5.7', title: "性能", sub: "いちばん遅い命令がクロックを決める",
    body: `
      <p class="lede">プログラムにはどれくらい時間がかかるでしょうか。3つの要因があり、これがプロセッサの性能の<b>鉄則</b>です。</p>
      <p><b>CPU時間 = 命令数 × 1命令あたりのサイクル数（CPI） × クロック周期</b></p>
      <p>単一サイクルプロセッサでは、CPIはちょうど1ですが、クロック周期はいちばん遅い命令に合わせなければなりません。要素の遅延を仮に、${Object.entries(M.DL).map(([k, v]) => `${k} ${v} ps`).join(', ')}とすると、各命令のクリティカルパスは次のとおりです。</p>
      ${tbl(['instruction', 'path', 'delay'], M.KINDS.map(k => [M.KNAME[k], M.DELAYS[k].map(d => d[1]).join(' + '), `${M.pathPs(k)} ps`]))}
      <p>いちばん遅いのはロードです。2つのメモリを両方通るからです。したがってT<sub>c</sub> = ${M.TC} ps（${M.GHZ.toFixed(2)} GHz）で、${M.pathPs('rtype')} psしかかからないaddも含めて、すべての命令がこの時間を払います。${big(M.IC)}命令のプログラムは、${big(M.IC)} × ${M.CPI} × ${M.TC} ps = ${M.CPU_S} sかかります。</p>
      <p>この無駄が、単一サイクル設計の欠点です。実際のプロセッサは、各命令をいくつかのステップに分け、1ステップを短いサイクル1つで行い、別々の命令のステップを重ね合わせます。これがパイプライン処理で、第6章で扱います。</p>`,
    cam: { target: [ST.perf - 0.4, 0.6, 0], az: 0, el: 6, dist: 50 }, lit: 'paths', look: {}, scene: 'perf',
    fig: "各命令の経路",
  },
  {
    kicker: '5.8', title: "アムダールの法則", sub: "作業の一部を速くする",
    body: `
      <p class="lede">コンピュータの一部を速くしても、残りは遅いままなので、全体の速さは期待ほど上がりません。ジーン・アムダールは、1967年にこれを数式にしました。</p>
      <p>時間のうち割合<i>f</i>が、改善する部分で使われていて、その部分を<i>s</i>倍速くしたとき、全体の速度向上は次のとおりです。</p>
      <p><b>速度向上 = 1 / ((1 − <i>f</i>) + <i>f</i> / <i>s</i>)</b></p>
      <p>図では<i>f</i> = ${M.AM.f}とし、赤い部分を${M.AM.s}倍に速くします。全体では、1 / (${(1 - M.AM.f).toFixed(1)} + ${M.AM.f} / ${M.AM.s}) = <b>${M.AM_SPEEDUP}倍</b>で、${M.AM.s}倍にはなりません。無限に速い部分でも、取り除けるのは赤い棒だけです。上限は1 / (1 − <i>f</i>) = ${M.AM_LIMIT}倍です。</p>
      <p>設計者がどこでも使う教訓が2つあります。1つは<b>よくある場合を速くする</b>ことです。<i>f</i>が大きいときだけ、効果があるからです。もう1つは並列計算についてで、並列に実行できない部分が、プロセッサをいくら足しても速度向上の上限を決めてしまうことです。作業の95%が並列にできても、コアを非常に多く足して20倍に届きません。</p>`,
    cam: { target: [ST.amdahl + 0.4, 0, 0], az: 0, el: 6, dist: 44 }, lit: 'after', look: {}, scene: 'amdahl',
    fig: "作業の80%を速くする",
  },
];

const at = (s, k) => M.T(s, k);
const sig = k => M.SIGNALS.map(s => [s, M.CONTROL[k][s]]);
export const PLATES = {
  dpall: { text: "単一サイクルのデータパス：すべての命令が1クロックサイクルで済む。", facts: s => [['instruction', M.EX[M.KINDS[M.dp0At(at(s, 'dp0')).k]].asm]] },
  ...Object.fromEntries(M.PARTS.map(([k, n, d]) => [`p_${k}`, { text: `${n}: ${d}.`, facts: () => [['element', n]] }])),
  p_wires: { text: "バス：どれも32本の配線で、1本の線として描いてある。", facts: () => [['width', "32ビット"]] },
  dp_lw: { text: "ロード：レジスタ + 定数 → アドレス → メモリ → レジスタ。", facts: () => [...sig('lw').slice(0, 5), ['loads', `${M.EX.lw.val}をx6へ`]] },
  dp_sw: { text: "ストア：レジスタ + 定数 → アドレス。2つめのレジスタがメモリに書かれる。", facts: () => [...sig('sw').slice(0, 5), ['stores', `${M.EX.sw.regs.x7} at ${M.hex(M.EX.sw.addr)}`]] },
  dp_rtype: { text: "R形式：2つのレジスタがALUを通り、レジスタに戻る。", facts: () => [...sig('rtype').slice(0, 5), ['x5', M.EX.rtype.val]] },
  dp_beq: { text: "分岐：引き算して比べる。ゼロならPC + オフセット。", facts: () => [["枝", 1], ['zero', +M.EX.beq.taken], ["次のPC", M.hex(M.EX.beq.next)]] },
  dpctl: { text: "制御ユニットが設定するデータパス。", facts: s => [['instruction', M.KNAME[M.KINDS[M.controlAt(at(s, 'control')).k]]]] },
  ctltable: { text: "主復号器の真理値表。", facts: s => sig(M.KINDS[M.controlAt(at(s, 'control')).k]) },
  paths: { text: "各命令のクリティカルパス。要素の遅延の合計（仮の値）。", facts: () => M.KINDS.map(k => [M.KNAME[k], `${M.pathPs(k)} ps`]) },
  clockline: { text: "クロック周期は、いちばん遅い命令に合わせなければならない。", facts: () => [["Tc", `${M.TC} ps`], ['frequency', `${M.GHZ.toFixed(2)} GHz`]] },
  before: { text: "改善前：改善する部分と、残りの部分。", facts: () => [['f', M.AM.f], ['rest', +(1 - M.AM.f).toFixed(2)]] },
  after: { text: "改善後：縮むのは改善した部分だけ。", facts: s => { const sp = M.amdahlAt(at(s, 'amdahl')).s; return [["高速化した部分", `${sp.toFixed(2)}×`], ['overall', `${M.amdahl(M.AM.f, sp).toFixed(2)}×`], ['limit', `${M.AM_LIMIT}×`]]; } },
};
