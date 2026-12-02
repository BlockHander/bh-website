// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const n = x => x.toLocaleString('en-US');
const MB = x => x / M.KB / M.KB;
const { vpn, off } = M.split(M.VA), pfn = M.PTABLE[M.split(M.VA).vpn];
const levelsBits = Array(M.X64.levels).fill(M.X64.bits).join(' + ');

export const PAGES = [
  {
    kicker: "第4章", title: "仮想メモリ", sub: "すべてのプロセスが自分だけのアドレスを持つ",
    body: `
      <p class="lede">2つのプログラムが、どちらもアドレス 1000 に何かを保存します。2つは衝突しません。どちらのアドレスも本物ではなく、アクセスのたびに、それぞれ物理メモリの別の場所に変換されるからです。</p>
      <p>プログラムが使うアドレスが<b>仮想アドレス</b>です。ハードウェアの<b>メモリ管理ユニット</b>（MMU）が、命令の実行のたびにそれを<b>物理アドレス</b>に変えます。変換の設定はカーネルが行いますが、変換自体はハードウェアが行います。すべてのアクセスをソフトウェアで変換していたのでは、遅すぎるからです。</p>
      <p>いちばん単純な変換が<b>ベースとバウンド</b>で、プロセスごとに2つのレジスタを使います。図（仮の例）では、${M.BOUNDS / M.KB} KB のプロセスが、${M.PHYS_KB} KB のメモリの ${M.BASE / M.KB} KB の位置に置かれています。</p>
      ${tbl(["仮想アドレス", 'check', "物理アドレス"], [[n(M.GOOD_VA), `${n(M.GOOD_VA)} &lt; ${n(M.BOUNDS)}`, `${n(M.GOOD_VA)} + ${n(M.BASE)} = ${n(M.GOOD.pa)}`], [n(M.BAD_VA), `${n(M.BAD_VA)} ≥ ${n(M.BOUNDS)}`, "なし：フォールト、カーネルが呼ばれる"]])}
      <p>これで、仮想記憶の目的である3つが得られます。<b>隔離</b>（プロセスはほかのプロセスのメモリを指定できない）、<b>透過性</b>（プログラムは自分が実際にどこにいるかを知らなくてよい）、<b>効率</b>（仕事はハードウェアが行う）です。</p>
      <p>しかしベースとバウンドは、ヒープとスタックの間の使われていない空間も含めて、アドレス空間全体を1つの連続した塊として置きます。この章の残りでは、これをページに置き換えます。</p>`,
    cam: { target: [ST.bounds - 0.4, 3.0, 0], az: -6, el: 12, dist: 36 }, lit: 'p_mmu', look: {}, scene: 'sc_bounds',
    fig: "ベースとバウンド",
  },
  {
    kicker: "4.1 · ページング", title: "ページング", sub: "固定サイズのページと、それを見つけるテーブル",
    body: `
      <p class="lede">仮想アドレス空間を固定サイズの<b>ページ</b>に、物理メモリを同じサイズの<b>フレーム</b>に区切ります。どのページも、どのフレームにも入れられます。</p>
      <p>すると、仮想アドレスは2つの部分を持ちます。上位ビットが<b>仮想ページ番号</b>（VPN）、下位ビットがページ内の<b>オフセット</b>です。変換されるのは VPN だけで、プロセスの<b>ページテーブル</b>を通って<b>物理フレーム番号</b>（PFN）になります。オフセットはそのまま残ります。</p>
      <p>図の簡単なマシンは、${2 ** M.VA_BITS} バイトのアドレス空間（${M.VA_BITS} ビットのアドレス）と ${M.PAGE_B} バイトのページを持つので、オフセットは ${M.OFF_BITS} ビット、VPN は ${M.VPN_BITS} ビットです。</p>
      ${tbl(['step', 'value'], [["仮想アドレス", `${M.VA} = <code>${M.bits(M.VA, M.VA_BITS)}</code>`], ["VPN（上位 " + M.VPN_BITS + ' bits)', `<code>${M.bits(vpn, M.VPN_BITS)}</code> = ${vpn}`], ["オフセット（下位 " + M.OFF_BITS + ' bits)', `<code>${M.bits(off, M.OFF_BITS)}</code> = ${off}`], ["ページテーブル：VPN " + vpn, `PFN ${pfn}`], ["物理アドレス", `${pfn} × ${M.PAGE_B} + ${off} = ${M.pa(M.VA)}`]])}
      <p>ページテーブルの各エントリには、ハードウェアが調べるビットもあります。<b>valid</b>（このページはそもそもアドレス空間に含まれるか）、<b>present</b>（今メモリにあるか）、<b>protection</b>（書き込める？ 実行できる？）、そしてページが使われたり書かれたりしたときにハードウェアが立てる <b>referenced</b> ビットと <b>dirty</b> ビットです。</p>
      <p>ページングは外部断片化をなくします。空きメモリは同じ大きさのフレームの一覧なので、どの空きフレームでも足ります。</p>`,
    cam: { target: [ST.paging - 1.4, 2.8, 0], az: -4, el: 10, dist: 40 }, lit: 'p_ptable', look: {}, scene: 'sc_paging',
    fig: "ページテーブルによる変換",
  },
  {
    kicker: "4.2 · ページテーブル", title: "ページテーブルはどれくらい大きいか", sub: "大きすぎる。木にするまでは",
    body: `
      <p class="lede">実際のアドレス空間は 64 バイトではありません。${M.PAGE4K / M.KB} KB ページの32ビットマシンでは、オフセットに ${M.OFF32} ビットが必要で、VPN は ${M.VPN32} ビット残ります。</p>
      <p><b>線形</b>ページテーブルには、あり得るすべての仮想ページに1つずつエントリが必要です。2<sup>${M.VPN32}</sup> = ${n(M.ENTRIES)} エントリです。1エントリ ${M.PTE} バイトなら ${MB(M.LINEAR)} MB で、これがプロセスごとにかかります。プロセスが ${M.PROCS} 個あれば、${MB(M.LINEAR) * M.PROCS} MB のメモリがページテーブルだけで埋まり、そのエントリのほとんどは「無効」を示します。典型的なプロセスは、少しのコードとヒープとスタックを使い、その間には広大な未使用の隙間があるからです。</p>
      <p><b>多段ページテーブル</b>は、空の部分を飛ばします。${M.VPN32} ビットの VPN を、<b>ページディレクトリ</b>を引く ${M.DIR_BITS} ビットと、ページテーブルを引く ${M.VPN32 - M.DIR_BITS} ビットに分けます。すると各ページテーブルがカバーするアドレス空間は ${MB(M.REGION)} MB で、その領域で何かが使われるときにだけ作られます。</p>
      <p>図では、小さなプロセスが ${M.USED_REGIONS} 個の領域（コード、ヒープ、スタック）を使います。ディレクトリのページ1つとテーブルのページ ${M.USED_REGIONS} 個で、${MB(M.LINEAR)} MB の代わりに ${M.TWO_LEVEL / M.KB} KB です。</p>
      <p>代償は時間です。変換のたびに、まずディレクトリを、次にテーブルを読みます。64 ビットの x86 はさらに進み、${M.X64.va} ビットの仮想アドレスを ${levelsBits} + ${M.X64.off} に分けます。2<sup>${M.X64.bits}</sup> = ${2 ** M.X64.bits} エントリのテーブルが ${M.X64.levels} 段あり、完全な変換には ${M.X64.levels} 回のメモリ読み出しがかかることがあります。次のページでは、それをほぼいつも避ける方法を見ます。</p>`,
    cam: { target: [ST.size, 3.0, 0], az: -8, el: 12, dist: 34 }, lit: 'p_linear', look: {}, scene: 'sc_size',
    fig: "線形テーブルと木",
  },
  {
    kicker: "4.3 · TLB", title: "TLB", sub: "最近の変換を覚えておく",
    body: `
      <p class="lede">すべてのアクセスで、まずメモリ上のページテーブルを読まなければならないとしたら、ロードやストアのたびに最低2回のメモリアクセスがかかります。<b>変換ルックアサイドバッファ</b>（TLB）は、それを避けます。</p>
      <p>TLB は MMU 内にある小さく高速なキャッシュで、最近の VPN → PFN の変換を保持します。アクセスのたびに、ハードウェアはまずそこを見ます。<b>ヒット</b>ならページテーブルを読む必要がありません。<b>ミス</b>ならページテーブルをたどり（x86 や Arm ではハードウェアが行います）、その変換を TLB に追加します。</p>
      <p>図では、アドレス ${M.ARR.at} から始まる4バイトの int ${M.ARR.n} 個の配列を、簡単なマシンの ${M.PAGE_B} バイトのページでたどります。配列はページ ${M.PAGES_TOUCHED.join(', ')} にまたがります。</p>
      ${tbl(['element', ...M.WALK.map(w => w.i)], [['address', ...M.WALK.map(w => w.va)], ['VPN', ...M.WALK.map(w => w.vpn)], ['TLB', ...M.WALK.map(w => (w.hit ? 'hit' : "<b>ミス</b>"))]])}
      <p>${M.ARR.n} 回中 ${M.HITS} 回がヒットで、ヒット率は ${M.HIT_RATE * 100}% です。ミスするのは、各ページに最初に触れたときだけです。これが<b>空間的局所性</b>です。この配列をすぐにもう一度たどれば、すべてのアクセスがヒットします。これが<b>時間的局所性</b>です。実際のページは 4,096 バイトなので、このようなループのヒット率はずっと高くなります。</p>
      <p>1段のページテーブルで、メモリが ${M.MEM_NS} ns かかり、アクセスの ${M.TLB_HIT * 100}% がヒットするときの平均コストは、${M.TLB_HIT} × ${M.MEM_NS} + ${(1 - M.TLB_HIT).toFixed(2)} × ${2 * M.MEM_NS} = ${M.EAT} ns で、変換がまったくない場合の ${M.MEM_NS} ns に近い値です。</p>
      <p>コンテキストスイッチの時点では、TLB の変換は古いプロセスのものです。そこで、変換を破棄（フラッシュ）するか、各エントリにアドレス空間識別子のタグをつけて両方を残すかのどちらかにします。</p>`,
    cam: { target: [ST.tlb - 1.2, 2.2, 0], az: -4, el: 14, dist: 40 }, lit: 'p_tlb', look: {}, scene: 'sc_tlb',
    fig: "TLB を通した配列のたどり方",
  },
  {
    kicker: "4.4 · ページフォールト", title: "ページフォールト", sub: "ディスクが裏づけるメモリ",
    body: `
      <p class="lede">ページは、アドレス空間の一部であるために、メモリにある必要はありません。ページテーブルのエントリが「存在しない」と示し、ページはディスクで待つことができます。</p>
      <p>プログラムがそのようなページに触れると、次のことが起こります。</p>
      <ol>${M.FAULT_STEPS.map(s => `<li>${s[0].toUpperCase() + s.slice(1)}.</li>`).join('')}</ol>
      <p>プログラムは、時間のほかは何も気づきません。メモリがいっぱいなら、3の手順の前に、場所を空けるためにどれかのページを<b>追い出す</b>必要があります（dirty ならまずディスクに書き出します）。どれを追い出すかが、次のページの問いです。</p>
      <p>これによって、プログラムはすべてが読み込まれる前に始まり（<b>デマンドページング</b>：ページは最初に触れたときに入ってきます）、合計サイズがメモリを超えるプログラムも動かせます。</p>
      <p>コストはとても大きくなります。メモリアクセスが ${M.MEM_NS} ns、ディスク読み出しが ${M.DISK_NS / 1e6} ms（ハードディスク。切りのよい仮の数字）とします。アクセスの割合 <i>p</i> がフォールトするなら、平均のアクセスコストは (1 − <i>p</i>) × ${M.MEM_NS} + <i>p</i> × ${n(M.DISK_NS)} ns です。${M.MEM_NS} ns の 10% 以内に収めるには、<i>p</i> は約 ${M.P10.toExponential(1).replace('e-', ' × 10^−').replace(/\^−(\d+)/, (_, d) => `<sup>−${d}</sup>`)} より小さくなければなりません。つまり、アクセス1メガ回に1回のフォールトです。それよりずっと頻繁にフォールトするマシンは<b>スラッシング</b>を起こしています。ページの移動に追われ、ほとんど仕事が進みません。</p>`,
    cam: { target: [ST.fault + 0.2, 2.0, 0], az: -4, el: 16, dist: 42 }, lit: 'p_present', look: {}, scene: 'sc_fault',
    fig: "ページフォールト",
  },
  {
    kicker: "4.5 · 置き換え", title: "どのページを追い出すか", sub: "FIFO、LRU、そして最適",
    body: `
      <p class="lede">メモリがいっぱいで、ページを1つ入れなければなりません。すぐにまた必要になるページを追い出すと、もう一度フォールトします。</p>
      <p>同じ ${M.REFS.length} 回の参照と ${M.NF} 個のフレームで、3つの方式を比べます（図には最初の2つを示し、赤いセルがミスです）。</p>
      <p><code>${M.REFS.join(' ')}</code></p>
      ${tbl(['policy', 'evicts', 'misses', 'hits'], [['FIFO', "最も前に読み込まれたページ", M.RES.fifo.misses, M.REFS.length - M.RES.fifo.misses], ['LRU', "最も長く使われていないページ", M.RES.lru.misses, M.REFS.length - M.RES.lru.misses], ["最適（OPT）", "最も遠い未来に必要になるページ", M.RES.opt.misses, M.REFS.length - M.RES.opt.misses]])}
      <p>最初の ${M.NF} 回のミスは、どの方式でも起こります。メモリが空の状態から始まるからです（<b>コールドスタート</b>ミス）。</p>
      <p><b>OPT</b>（Bélády、1966年）は最良の方式ですが、未来を知る必要があるので、方式ではなく物差しです。<b>LRU</b> は過去を未来の推測に使い、局所性のあるプログラムではその推測がよく当たります。ここでは OPT と同じ結果です。<b>FIFO</b> は使われ方を無視します。6番目の参照でページ 0 を追い出しましたが、その直後にページ 0 が再び必要になりました。</p>
      <p>FIFO には、もっと奇妙な欠陥があります。<b>Bélády の異常</b>です。メモリを増やすと、かえってフォールトが増えることがあります。<code>${M.BELADY.join(' ')}</code> では、FIFO は 3 フレームで ${M.B3} 回、4 フレームで ${M.B4} 回ミスします。LRU はこうはなりません。フレームが多いときのメモリは、少ないときに持っていたものを必ずすべて持っているからです。</p>
      <p>正確な LRU は、アクセスのたびにタイムスタンプを更新することになるので、実際のカーネルは、ハードウェアの参照ビットで近似します。たとえば<b>クロックアルゴリズム</b>では、フレームを円状に走査し、立っているビットを下ろしながら進み、ビットがすでに下りている最初のページを追い出します。</p>`,
    cam: { target: [ST.replace - 1.4, 3.0, 0], az: -3, el: 8, dist: 44 }, lit: 'p_fifo', look: {}, scene: 'sc_replace',
    fig: "FIFO と LRU の比較",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  p_vspace: { text: "プロセスから見たアドレス：0 からそのサイズまで。実際にどこにあるかは見えない。", facts: () => [['size', `${M.BOUNDS / M.KB} KB`]] },
  p_phys: { text: "物理メモリ。プロセスはベースアドレスに置かれる。", facts: () => [['size', `${M.PHYS_KB} KB`], ["プロセスの位置", `${M.BASE / M.KB} KB`]] },
  p_mmu: { text: "ベースとバウンドのレジスタ：ハードウェアが va < バウンドを調べ、ベースを足す。変更できるのはカーネルだけ。", facts: () => [['base', n(M.BASE)], ['bounds', n(M.BOUNDS)]] },
  p_vabits: { text: "仮想アドレス：上位ビットがページを、下位ビットがページ内のバイトを指す。", facts: () => [['address', `${M.VA} = ${M.bits(M.VA, M.VA_BITS)}`], ['VPN', vpn], ['offset', off]] },
  p_ptable: { text: "ページテーブル：エントリ VPN が、そのページの物理フレームと、valid、present、protection のビットを持つ。", facts: () => M.PTABLE.map((p, i) => [`VPN ${i}`, `PFN ${p}`]) },
  p_frames: { text: "物理フレーム。ページと同じ大きさ。どのページも、どの空きフレームにも入れられる。", facts: () => [['frames', M.FRAMES], ["フレームのサイズ", `${M.PAGE_B} B`]] },
  p_linear: { text: "線形テーブル：使われているかどうかにかかわらず、あり得るすべてのページにエントリがある。", facts: () => [['entries', n(M.ENTRIES)], ['size', `プロセスごとに ${MB(M.LINEAR)} MB`]] },
  p_twolevel: { text: "2段：ディレクトリと、使われている領域だけのページテーブル。", facts: () => [['directory', `${M.PAGE4K / M.KB} KB`], ['tables', `${M.USED_REGIONS} × ${M.PAGE4K / M.KB} KB`], ['total', `${M.TWO_LEVEL / M.KB} KB`]] },
  p_array: { text: "順にたどる配列：隣り合う要素は同じページにあるので、各ページに最初に触れたときだけミスする。", facts: s => { const t = M.tlbAt(at(s, 'k_tlb')); const d = M.WALK.slice(0, t.done); return [['accesses', d.length], ['hits', d.filter(w => w.hit).length]]; } },
  p_pages: { text: "配列がまたがるページ。", facts: () => [['VPNs', M.PAGES_TOUCHED.join(', ')]] },
  p_tlb: { text: "TLB は最近の変換をキャッシュする。ヒットならページテーブルを完全に飛ばせる。", facts: () => [["ここでのヒット率", `${M.HIT_RATE * 100}%`], ["平均アクセス", `ヒット率 ${M.TLB_HIT * 100}% で ${M.EAT} ns`]] },
  p_fmem: { text: "物理メモリ。空きフレームがフォールトしたページを受け取る。", facts: s => [['step', M.faultAt(at(s, 'k_fault')).k + 1]] },
  p_swap: { text: "ディスクは、メモリにないページを保持している。", facts: () => [["読み出し時間", `${M.DISK_NS / 1e6} ms（仮の値）`]] },
  p_present: { text: "present ビット：0 ならアクセスはページフォールトとしてカーネルに送られ、読み込み後は 1 になる。", facts: s => [['present', M.faultAt(at(s, 'k_fault')).k >= 3 ? 1 : 0]] },
  p_fifo: { text: "FIFO は、最近どれだけ使われたかにかかわらず、いちばん古いページを追い出す。", facts: () => [['misses', M.RES.fifo.misses]] },
  p_lru: { text: "LRU は、最も長く使われていないページを追い出す。ここでは最適と同じ結果。", facts: () => [['misses', M.RES.lru.misses], ['optimum', M.RES.opt.misses]] },
  p_refs: { text: "参照列：プログラムが触れるページを、順に並べたもの。", facts: () => [['references', M.REFS.length], ['frames', M.NF]] },
};
