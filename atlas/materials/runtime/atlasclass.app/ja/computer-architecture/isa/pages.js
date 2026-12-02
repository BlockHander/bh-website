// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every encoding, address and register value comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${s}</code>`;
const pre = lines => `<pre class="code">${lines.map(l => l.replace(/&/g, '&amp;').replace(/</g, '&lt;')).join('\n')}</pre>`;
const h4 = x => M.hex(x, 4);
const fieldRow = fs => fs.map(([n, w, v]) => `${n} ${c(M.bits(v, w))}`).join(' · ');

export const PAGES = [
  {
    kicker: "第4章", title: "命令セット", sub: "プロセッサのことば、RISC-V",
    body: `
      <p class="lede">プロセッサが理解するのは、短い命令の一覧です。これらのレジスタを足す、このワードをロードする、あそこへジャンプする、といったものです。この一覧と、各命令をビットで書き表す規則を合わせて、<b>命令セットアーキテクチャ</b>（ISA）といいます。</p>
      <p>ISA は、ソフトウェアとハードウェアの間の約束です。コンパイラは ${c(M.C_LINE)} を命令に変換し、アセンブラは各命令を32ビットの数に変換します。ISA を実装したプロセッサなら、速くても遅くても、その数を同じように実行します。</p>
      <p>図は1つの文を順にたどります。${c('b')} がレジスタ ${c('x6')} に、${c('c')} が ${c('x7')} に、${c('a')} が ${c('x5')} に入っているとき、コンパイラは ${c(M.ASM_LINE)} を出力し、アセンブラはそれを ${c(M.hex(M.ADD_W))} に符号化します。</p>
      <p>この本では <b>RISC-V</b>（「リスクファイブ」）を使います。2010年に UC Berkeley で始まったオープンな ISA で、いまではマイコンからデータセンター向けのチップまで使われています。誰でもライセンスなしで作ることができ、基本命令セットは全体を学べるほど小さいです。この章では、32ビットの基本整数命令セット RV32I の大部分を扱います。考え方は Arm や x86 にも通用します。</p>`,
    cam: { target: [ST.compile, 0.6, 0], az: 0, el: 6, dist: 34 }, lit: 'asmline', look: {}, scene: 'compile',
    fig: "1つの文をコンパイルする",
  },
  {
    kicker: '4.1', title: "プログラム内蔵方式", sub: "命令はメモリ上のデータ",
    body: `
      <p class="lede">現代のコンピュータの土台にある考え方は、プログラムをデータと同じメモリに、数として入れておくことです。別のプログラムを動かすには、別の数を読み込みます。</p>
      <p>特別なレジスタである<b>プログラムカウンタ</b>（PC）が、次の命令のアドレスを保持します。プロセッサは、次の1サイクルを永遠に繰り返します。</p>
      <ol><li>PC のアドレスにある32ビットのワードを<b>フェッチ</b>（取り出し）する。</li><li>それを<b>デコード</b>（解読）する。どの演算か、どのレジスタか。</li><li>それを<b>実行</b>する。</li><li>PC に4を足す（1命令は4バイト）。ただし、命令が分岐やジャンプで PC を自分で設定した場合は除く。</li></ol>
      <p>図の4つの命令は、連続したワードアドレスに並んでいます。</p>
      ${tbl(['address', 'instruction', "機械語"], M.FETCH.map(([a, i], k) => [c(a), c(i), c(M.hex(M.FETCH_W[k]))]))}
      <p>これらのワードがコードであることを示すものは、何もありません。PC がプログラムのデータを指せば、プロセッサはそのデータを命令としてデコードしてしまいます。攻撃者がこれを悪用するのを防ぐため、オペレーティングシステムはメモリのページに、実行できるかどうかの印をつけます。</p>`,
    cam: { target: [ST.fetch, 1.4, 0], az: 0, el: 6, dist: 38 }, lit: 'pc', look: {}, scene: 'fetch',
    fig: "メモリからフェッチする",
  },
  {
    kicker: '4.2', title: "レジスタ", sub: "32個と、その使い方の約束",
    body: `
      <p class="lede">RISC-V の算術演算は、レジスタどうしでしか行いません。レジスタは32個あり、${c('x0')} から ${c('x31')} までで、RV32I ではそれぞれ32ビット幅です。</p>
      <p>なぜこんなに少ないのでしょうか。レジスタは毎サイクル読まれるので、小さくて速くなければなりません。また、1つの命令は32ビットの中に最大3つのレジスタを指定します。レジスタが32個なら、1つの指定は5ビットです。入りきらない値はメモリに置きます。</p>
      <p>${c('x0')} は常に0を読み出し、書き込みは無視されます。このレジスタがあるおかげで、多くの命令が手間なくできます。コピーは ${c("addi x5, x6, 0")}、小さな定数のロードは ${c("addi x5, x0, 42")} です。</p>
      <p>ほかの31個は、ハードウェアにとって区別がありません。ただしソフトウェアの間で役割を決めておきます。これが<b>呼び出し規約</b>で、別々にコンパイルされた関数どうしが呼び合えるようにするためです。アセンブリコードでは役割の名前を使います。</p>
      ${tbl(['name', 'registers', 'role'], M.ROLE.map(([n, r, idx]) => [c(n), idx.map(i => `x${i}`).join(', ').replace(/x10, x11, x12, x13, x14, x15, x16, x17/, 'x10–x17').replace('x5, x6, x7, x28, x29, x30, x31', 'x5–x7, x28–x31').replace('x8, x9, x18, x19, x20, x21, x22, x23, x24, x25, x26, x27', 'x8, x9, x18–x27'), r]))}`,
    cam: { target: [ST.regs, 0.6, 0], az: 0, el: 6, dist: 54 }, lit: 'rf32', look: {}, scene: 'regs',
    fig: "レジスタの一覧",
  },
  {
    kicker: '4.3', title: "算術命令", sub: "レジスタ3つ、またはレジスタ2つと定数",
    body: `
      <p class="lede">算術命令は、行き先と2つの入力元を指定します。${c("add rd, rs1, rs2")} は rd = rs1 + rs2 を意味します。</p>
      <p>図は3つの命令を実行します。初めは ${c('x6')} = ${M.ARITH0.t1}、${c('x7')} = ${M.ARITH0.t2} です。</p>
      ${tbl(['instruction', 'effect', 'result'], [[c(M.ARITH[0].line), "x5 = x6 + x7", `x5 = ${M.ARITH_RUN.trace[0].R[5]}`], [c(M.ARITH[1].line), "x28 = x6 − x7", `x28 = ${M.ARITH_RUN.trace[1].R[28]}`], [c(M.ARITH[2].line.replace('-', '−')), "x5 = x5 + (−2)", `x5 = ${M.ARITH_RUN.trace[2].R[5]}`]])}
      <p>最後の1つは<b>即値</b>命令です。2つめのオペランドが、命令の中に書かれた定数です。定数は12ビットなので、${M.IMM_RANGE[0]} から ${M.IMM_RANGE[1]} までの範囲です。${c('subi')} という命令はありません。負の定数を使った ${c('addi')} で同じことができます。もっと大きい定数は2段階でつくります。${c('lui')}（上位20ビットをロード）のあとに ${c('addi')} を使います。アセンブラの ${c('li')} がこれを代わりにやってくれます。</p>
      <p>論理演算とシフト演算も同じ形です。${c('and')}、${c('or')}、${c('xor')}、${c('sll')}、${c('srl')}、${c('sra')}、${c('slt')} で、それぞれに即値の形（${c('andi')}、${c('slli')}、…）があります。乗算と除算は M 拡張（${c('mul')}、${c('div')}）にあり、ほとんどすべての RISC-V プロセッサが備えています。</p>`,
    cam: { target: [ST.arith - 0.6, 1.0, 0], az: 0, el: 6, dist: 38 }, lit: 'aralu', look: {}, scene: 'arith',
    fig: "オペランドを入れて、結果を戻す",
  },
  {
    kicker: '4.4', title: "メモリ：ロードとストア", sub: "メモリにさわる唯一の命令",
    body: `
      <p class="lede">RISC-V は<b>ロード・ストア</b>アーキテクチャです。算術演算はレジスタだけで行い、レジスタとメモリの間でデータを動かすのはロードとストアだけです。</p>
      <p>メモリは、バイトが並んだ巨大な配列で、各バイトにアドレスがあります。32ビットのワードは連続する4バイトを使うので、${c('int')} 配列の要素は4アドレスずつ離れています。A[<i>i</i>] は base + 4<i>i</i> にあります。</p>
      <p>ロードは、ベースレジスタと定数のオフセットを指定します。${c(`lw x9, ${M.LW.imm}(x10)`)} は、アドレス x10 + ${M.LW.imm} のワードをロードします。配列が x10 の ${c(h4(M.BASE))} にあるとき、それは ${c(h4(M.LW_ADDR))} で、要素 A[${M.LW_INDEX}] にあたり、x9 は ${M.LW_VAL} になります。ストアはその逆です。${c("addi x9, x9, 1")} のあと、${c(`sw x9, ${M.SW.imm}(x10)`)} は ${M.STORE_VAL} を A[3] に書き込みます。</p>
      <p>ワードのどのバイトが先に来るでしょうか。RISC-V は<b>リトルエンディアン</b>で、最下位バイトが最も低いアドレスに置かれます。${c(h4(M.ENDIAN.at))} に保存されたワード ${c(M.hex(M.ENDIAN.word))} は、${M.BYTES_LE.map(b => c(b.toString(16).toUpperCase().padStart(2, '0'))).join(' ')} のように並びます。x86 とほとんどの Arm システムもリトルエンディアンです。ネットワークのプロトコルはビッグエンディアンで送ります。</p>
      <p>ほかのサイズにも専用のロードがあります。${c('lb')} と ${c('lbu')}（1バイト。符号拡張またはゼロ拡張）、${c('lh')} と ${c('lhu')}（2バイト）があり、ストアは ${c('sb')}、${c('sh')} です。</p>`,
    cam: { target: [ST.memory, 0, 0], az: 0, el: 6, dist: 48 }, lit: 'addr', look: {}, scene: 'memory',
    fig: "ロードとストア",
  },
  {
    kicker: '4.5', title: "分岐とループ", sub: "プログラムカウンタを変える",
    body: `
      <p class="lede">判断とループは<b>分岐</b>から生まれます。分岐は、2つのレジスタを比べ、条件が成り立てば PC を PC + 4 ではなく別のアドレスにする命令です。</p>
      ${tbl(['branch', "ジャンプする条件"], [[c("beq rs1, rs2, L"), "rs1 = rs2"], [c("bne rs1, rs2, L"), "rs1 ≠ rs2"], [c("blt rs1, rs2, L"), "rs1 &lt; rs2（符号付き）"], [c("bge rs1, rs2, L"), "rs1 ≥ rs2（符号付き）"], [c("bltu, bgeu"), "同じ（符号なし）"]])}
      <p>${c("j L")} は常にジャンプします（${c("jal x0, L")} のことです）。「より大きければ分岐」という命令はありません。${c('blt')} のオペランドを入れ替えます。</p>
      <p>図は、${c(h4(M.BASE))} にある ${M.N_ARR} 要素の配列の合計を求めるループを実行します（アドレスは ${c('a0')} に入っています）。</p>
      ${pre(M.LOOP.map(l => l.line))}
      <p>${M.LOOP_STEPS} 命令を実行して、${c('t1')} に sum = ${M.LOOP_SUM} が残ります。1回の繰り返しに7命令かかりますが、コンパイラならもっと減らせます。たとえば ${c("i × 4")} を毎回計算せず、ポインタを進める方法です。先頭の判定は ${M.N_ARR + 1} 回実行され、最後の1回でループから抜けます。</p>`,
    cam: { target: [ST.loop - 2.6, 0.8, 0], az: 0, el: 6, dist: 58 }, lit: 'loopregs', look: {}, scene: 'loop',
    fig: "配列の合計を求めるループ",
  },
  {
    kicker: '4.6', title: "機械語", sub: "命令形式",
    body: `
      <p class="lede">RISC-V の命令はどれも32ビットで、いくつかのフィールドに区切られています。決まった数種類の配置、つまり<b>形式</b>（フォーマット）で、すべての命令を表します。</p>
      <ul><li><b>R形式</b>（レジスタ3つ）：${fieldRow(M.fieldsR(M.ADD_W))}。これが ${c("add x5, x6, x7")} = ${c(M.hex(M.ADD_W))} です。</li>
      <li><b>I形式</b>（レジスタ1つと12ビットの定数。ロードも含む）：${fieldRow(M.fieldsI(M.ADDI.w))}。これは ${c("addi x5, x6, −12")} = ${c(M.hex(M.ADDI.w))} です。定数は2の補数で表します。</li>
      <li><b>S形式</b>（ストア）：rs1 と rs2 が R形式と同じ位置に残るように、定数を rs2 の前後に分けて入れます。${c(`sw x9, ${M.SW.imm}(x10)`)} = ${c(M.hex(M.SW.w))}。</li></ul>
      <p><b>opcode</b>（下位7ビット）が形式と命令の種類を決め、<b>funct3</b> と <b>funct7</b> がその中の演算を選びます。${c('add')} と ${c('sub')} は funct7 の1ビットだけが違います。B形式（分岐）、U形式（${c('lui')}）、J形式（${c('jal')}）も、定数を同じようにばらして入れます。</p>
      <p>なぜここまで気を配るのでしょうか。レジスタのフィールドがどの形式でも同じ位置にあれば、ハードウェアは命令の種類がわかる前にレジスタを読み始められます。また、どの定数も符号ビットは常にビット31です。規則的であることは、速さにつながります。</p>`,
    cam: { target: [ST.encode + 0.2, 0.4, 0], az: 0, el: 6, dist: 48 }, lit: 'rtype', look: {}, scene: 'encode',
    fig: "3つの形式",
  },
  {
    kicker: '4.7', title: "関数呼び出しとスタック", sub: "jal、ret、レジスタの退避",
    body: `
      <p class="lede">関数を呼ぶときは、その関数へジャンプし、あとで戻ってこなければなりません。${c("jal ra, square")} は前半を行います。次の命令のアドレス（PC + 4）を ${c('ra')} に保存してジャンプします。</p>
      <p>関数は ${c("jalr x0, 0(ra)")}、つまり ${c('ret')} で戻ります。これは ${c('ra')} のアドレスへジャンプする命令です。引数は ${c('a0')}〜${c('a7')} に入れ、結果は ${c('a0')} で返します。図は ${M.ARG} を2乗します。${c('a0')} は ${M.ARG} で入り、${M.RET} になって戻ります。</p>
      <p>別の関数を呼ぶ関数は ${c('ra')} を上書きしてしまうので、先にメモリ上の<b>スタック</b>へ退避しなければなりません。スタックは高いアドレスから低いほうへ伸び、${c('sp')} がその先頭を指します。関数は ${c('sp')} から引いて<b>フレーム</b>をつくり（${M.FRAME} バイト。${c('sp')} は16の倍数にします）、残したいものを保存し、戻る前にすべて元に戻します。</p>
      ${pre(M.CALL.map(c0 => c0[0]))}
      <p>（この ${c('square')} は何も呼ばないので、ここでは ${c('ra')} を保存する必要はありません。ほかの関数を呼ぶ関数では必ず必要なので、示してあります。）同じフレームに、保存した ${c('s')} レジスタや局所変数も入ります。呼び出しごとに自分のフレームができるので、再帰もそのまま動きます。</p>`,
    cam: { target: [ST.call - 1.8, 0.6, 0], az: 0, el: 6, dist: 58 }, lit: 'stack', look: {}, scene: 'call',
    fig: "呼び出し、フレーム、復帰",
  },
  {
    kicker: '4.8', title: "RISC と CISC", sub: "命令セットの2つの設計方針",
    body: `
      <p class="lede">RISC-V は <b>RISC</b>（reduced instruction set computer、縮小命令セットコンピュータ）です。命令は単純で長さが一定、演算はレジスタ間だけで行います。多くのパソコンで使われる x86 は <b>CISC</b>（complex instruction set computer、複合命令セットコンピュータ）です。</p>
      ${tbl(['', "RISC (RISC-V, Arm)", "CISC (x86)"], [["命令の長さ", `固定：${M.RV_LEN} バイト`, `1〜${M.X86_MAX} バイト`], ["メモリオペランド", "ロードとストアだけ", "多くの命令がメモリを使える"], ['registers', "汎用31個＋ゼロ", "汎用16個（x86-64）"], ['decoding', "単純で並列にできる", "各命令の終わりを見つける必要がある"]])}
      <p>図は、x86 の4つの命令を端から並べたものです。各命令の長さ（バイト）は次のとおりです：${M.X86.map(([a, h]) => `${c(a)}: ${h.split(' ').length} (${c(h)})`).join(', ')}。デコーダは、この命令の長さがわかるまで、次の命令がどこから始まるかわかりません。RISC-V のワードは、いつも4バイトごとに始まります。</p>
      <p>CISC は、メモリが貴重でコードを手で書いていた時代には意味がありました。コードを小さくでき、命令も強力だからです。今日の x86 プロセッサは、命令を内部で単純な RISC のような操作に変換しており、違いの大半はデコーダにあります。RISC-V には、コードを小さくするための2バイト命令の圧縮拡張（オプション）もありますが、それでも長さは2種類だけです。</p>`,
    cam: { target: [ST.cisc, 0.6, 0], az: 0, el: 6, dist: 46 }, lit: 'x86bytes', look: {}, scene: 'cisc',
    fig: "固定長と可変長",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  csrc: { text: "高水準言語の文。", facts: () => [['C', M.C_LINE]] },
  asmline: { text: "コンパイラの出力：RISC-V 命令1つ。", facts: () => [['assembly', M.ASM_LINE]] },
  mcode: { text: "アセンブラの出力：32ビットのワード。", facts: () => [['hex', M.hex(M.ADD_W)]] },
  imem: { text: "命令はメモリ上のワードで、4バイトずつ離れています。", facts: s => { const k = M.fetchAt(at(s, 'fetch')).k; return [['address', M.FETCH[k][0]], ['word', M.hex(M.FETCH_W[k])]]; } },
  pc: { text: "PC は、いまフェッチしている命令のアドレスを保持します。ふつうは4ずつ進みます。", facts: s => [['PC', M.FETCH[M.fetchAt(at(s, 'fetch')).k][0]]] },
  cpu: { text: "フェッチ、デコード、実行、PC の更新。これを永遠に繰り返します。", facts: s => [['executing', M.FETCH[M.fetchAt(at(s, 'fetch')).k][1]]] },
  rf32: { text: "レジスタは32個で、x0 は常に0です。名前は呼び出し規約によるものです。", facts: s => { const r = M.ROLE[M.regsAt(at(s, 'regs')).k]; return [['group', r[0]], ['role', r[1]]]; } },
  arregs: { text: "命令が読み書きするレジスタ。", facts: s => { const k = M.arithAt(at(s, 'arith')).k, R = M.ARITH_RUN.trace[k].R; return [['x5', R[5]], ['x6', R[6]], ['x7', R[7]], ['x28', R[28]]]; } },
  aralu: { text: "ALU が演算を行います。", facts: s => [['instruction', M.ARITH[M.arithAt(at(s, 'arith')).k].line]] },
  dmem: { text: "配列のワード。4バイトずつ離れています（仮の値）。", facts: () => M.ARR.map((v, i) => [`${h4(M.BASE + 4 * i)} にある A[${i}]`, v]) },
  base: { text: "ロードやストアは、ベースレジスタに定数のオフセットを足します。", facts: () => [["ベース x10", h4(M.BASE)], ["ロードのオフセット", M.LW.imm], ["ストアのオフセット", M.SW.imm]] },
  addr: { text: "実効アドレス：base + offset。", facts: () => [['load', `${h4(M.BASE)} + ${M.LW.imm} = ${h4(M.LW_ADDR)}`], ['store', `${h4(M.BASE)} + ${M.SW.imm} = ${h4(M.BASE + M.SW.imm)}`]] },
  endian: { text: "リトルエンディアン：最下位バイトが先。", facts: () => M.BYTES_LE.map((b, i) => [h4(M.ENDIAN.at + i), b.toString(16).toUpperCase().padStart(2, '0')]) },
  loopregs: { text: "各命令のあとのループのレジスタ。", facts: s => { const R = M.loopAt(at(s, 'loop')).step.R; return [["i (t0)", R[5]], ["sum (t1)", R[6]]]; } },
  array4: { text: "合計を求める配列（仮の値）。", facts: () => [['values', M.ARR.join(', ')], ['sum', M.LOOP_SUM]] },
  rtype: { text: "R形式：funct7、rs2、rs1、funct3、rd、opcode。", facts: () => M.fieldsR(M.ADD_W).map(([n, w, v]) => [n, M.bits(v, w)]) },
  itype: { text: "I形式：12ビットの2の補数の定数が、funct7 と rs2 の代わりに入ります。", facts: () => M.fieldsI(M.ADDI.w).map(([n, w, v]) => [n, M.bits(v, w)]) },
  stype: { text: "S形式：定数を分けて入れ、rs1 と rs2 は元の位置に残します。", facts: () => M.fieldsS(M.SW.w).map(([n, w, v]) => [n, M.bits(v, w)]) },
  stack: { text: "スタックは下向きに伸びます。フレームには、退避したレジスタと局所変数が入ります。", facts: s => { const c0 = M.callAt(at(s, 'call')); return [['sp', M.hex(c0.sp)], ["ra を退避", c0.saved ? 'yes' : 'no']]; } },
  sp: { text: `sp は ${M.FRAME} バイト下がってフレームをつくり、上がってフレームを解放します。`, facts: s => [['sp', M.hex(M.callAt(at(s, 'call')).sp)]] },
  callregs: { text: "ra は戻り先アドレスを保持し、a0 は引数、そのあと結果を保持します。", facts: s => [['ra', M.hex(M.RA)], ['a0', M.callAt(at(s, 'call')).a0]] },
  rvbytes: { text: "RISC-V：どの命令も4バイトで、アラインされています。", facts: () => [['length', `${M.RV_LEN} bytes`]] },
  x86bytes: { text: `x86：命令の長さは1〜${M.X86_MAX} バイトです。`, facts: () => M.X86.map(([a, h]) => [a, `${h.split(' ').length} B: ${h}`]) },
};
