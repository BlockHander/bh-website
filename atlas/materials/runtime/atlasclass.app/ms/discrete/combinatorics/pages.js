// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const t = tex.inline;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (k, { dx = 0, dy = 0, az = -3, el = 6, dist = 46 } = {}) => ({ target: [ST[k] + dx, 5 + dy, 0], az, el, dist });
const n0 = x => x.toLocaleString('en-US');
const O = M.OUTFIT.map(([, xs]) => xs.length);

export const PAGES = [
  {
    kicker: "Bab 4", title: "Pembilangan", sub: "berapa banyak, tanpa menyenaraikan semuanya",
    body: `
      <p class="lede">Mangga empat digit mempunyai ${M.DIGITS} pilihan pada setiap ${M.WHEELS} rodanya. Berapakah bilangan kod? Bukan 10 + 10 + 10 + 10. Setiap pilihan mendarab kemungkinan: ${M.DIGITS} × ${M.DIGITS} × ${M.DIGITS} × ${M.DIGITS} = ${n0(M.CODES)}.</p>
      <p>Membilang tanpa menyenaraikan ialah <b>kombinatorik</b>. Ia menentukan sekuat mana sesuatu kata laluan, berapa banyak ujian yang diperlukan oleh sesebuah program, berapa besar kebarangkalian sesuatu tangan poker, dan berapa lama sesuatu algoritma berjalan, kerana masa larian selalunya ialah bilangan langkah.</p>
      <p>Bab ini membina kotak alatnya: petua tambah dan petua darab (4.1), pilih atur (4.2) dan gabungan (4.3), segi tiga Pascal dan teorem binomial (4.4), prinsip lubang merpati (4.5), rangkuman–pengecualian (4.6), dan hubungan jadi semula (4.7).</p>`,
    cam: cam('open'), lit: 'lock', look: {}, scene: 'open',
    fig: "Sepuluh ribu kod",
  },
  {
    kicker: '4.1', title: "Petua tambah dan petua darab", sub: "atau menambah, kemudian mendarab",
    body: `
      <p class="lede">Dua petua mendasari semua pembilangan.</p>
      <p><b>Petua darab.</b> Jika sesuatu tugas ialah urutan langkah, dengan <i>m</i> cara untuk melakukan yang pertama dan <i>n</i> cara untuk yang kedua (apa-apa pun yang pertama), terdapat ${t("m \\cdot n")} cara untuk melakukan kedua-duanya.</p>
      <p>Dalam rajah, satu pakaian ialah baju (${O[0]} pilihan), kemudian seluar (${O[1]}), kemudian kasut (${O[2]}). <b>Gambar rajah pokok</b> bercabang pada setiap langkah, dan setiap laluan daripada punca ke daun ialah satu pakaian: ${O.join(' × ')} = ${M.OUTFITS}.</p>
      <p><b>Petua tambah.</b> Jika sesuatu tugas boleh dilakukan dengan salah satu daripada dua cara yang <i>berasingan</i>, dengan <i>m</i> pilihan untuk yang pertama dan <i>n</i> untuk yang kedua dan tiada pertindihan, terdapat ${t("m + n")} cara. Memilih satu item daripada ${M.SUMRULE[0]} sup <i>atau</i> ${M.SUMRULE[1]} salad memberi ${M.SUMRULE[0]} + ${M.SUMRULE[1]} = ${M.SUMRULE[0] + M.SUMRULE[1]} pilihan; satu sup <i>dan</i> satu salad memberi ${M.SUMRULE[0]} × ${M.SUMRULE[1]} = ${M.SUMRULE[0] * M.SUMRULE[1]}.</p>
      <p>Bersama-sama, kedua-duanya membilang perkara seperti kata laluan. Dengan 26 huruf kecil dan 10 digit, kata laluan 6 aksara mempunyai ${t('36^6')} = ${n0(36 ** 6)} kemungkinan; bilangan yang mempunyai <i>sekurang-kurangnya satu digit</i> ialah semuanya ditolak yang tiada satu pun, ${t('36^6 - 26^6')} = ${n0(36 ** 6 - 26 ** 6)}. Membilang pelengkap selalunya cara mudah untuk bermula.</p>`,
    cam: cam('tree'), lit: 'outfitTree', look: {}, scene: 'tree',
    fig: "Pokok pakaian",
  },
  {
    kicker: '4.2', title: "Pilih atur", sub: "susunan, yang mementingkan tertib",
    body: `
      <p class="lede">Satu <b>pilih atur</b> ialah susunan bertertib. Berapakah cara emas, perak dan gangsa boleh diberikan kepada ${M.RUNNERS} pelari?</p>
      <p>Mengikut petua darab: ${M.RUNNERS} pilihan untuk emas, kemudian ${M.RUNNERS - 1} tinggal untuk perak, kemudian ${M.RUNNERS - 2} untuk gangsa: ${M.RUNNERS} × ${M.RUNNERS - 1} × ${M.RUNNERS - 2} = ${M.PODIUMS}.</p>
      <p>Bilangan susunan bertertib bagi <i>k</i> objek yang dipilih daripada <i>n</i> ialah</p>
      <div class="eq">${tex("P(n, k) = n(n-1)\\cdots(n-k+1) = \\frac{n!}{(n-k)!}")}</div>
      <p>dengan ${t("n! = n(n-1)\\cdots 2 \\cdot 1")} (“<i>n</i> faktorial”), dan 0! = 1. Menyusun kesemua <i>n</i> memberi ${t('n!')}: ${M.RUNNERS} pelari boleh tamat dalam ${n0(M.fact(M.RUNNERS))} tertib.</p>
      <p>Faktorial bertambah dengan pantas. Sepaket 52 kad boleh dikocok kepada ${t('52!')} ≈ ${(M.fact(52)).toExponential(1).replace('e+', ' × 10<sup>')}</sup> tertib, jadi sepaket kad yang dikocok dengan baik hampir pasti berada dalam tertib yang tidak pernah dialami oleh mana-mana paket kad sebelum ini.</p>
      <p><b>Dengan pengulangan</b>, bilangannya berbeza: jujukan sepanjang <i>k</i> daripada <i>n</i> simbol, pengulangan dibenarkan, mempunyai ${t('n^k')} kemungkinan (${M.DIGITS}<sup>${M.WHEELS}</sup> bagi mangga itu).</p>`,
    cam: cam('perm'), lit: 'podium', look: {}, scene: 'perm',
    fig: "Emas, perak, gangsa",
  },
  {
    kicker: '4.3', title: "Gabungan", sub: "pemilihan, yang tidak mementingkan tertib",
    body: `
      <p class="lede">Satu <b>gabungan</b> ialah pemilihan tanpa mengambil kira tertib. Apabila ${M.PEOPLE} orang semuanya berjabat tangan, setiap jabat tangan ialah satu <i>pasangan</i>, dan pasangan {Ann, Ben} sama dengan {Ben, Ann}.</p>
      <p>Bilang pasangan bertertib dahulu: ${M.PEOPLE} × ${M.PEOPLE - 1} = ${M.P(M.PEOPLE, 2)}. Setiap jabat tangan dibilang dua kali, sekali dalam setiap tertib, jadi terdapat ${M.P(M.PEOPLE, 2)} / 2 = ${M.SHAKES}. Dalam rajah, ia ialah ${M.SHAKES} tepi yang menyambungkan ${M.PEOPLE} titik.</p>
      <p>Secara amnya, setiap set <i>k</i> objek muncul dalam ${t('k!')} tertib, jadi bilangan subset <i>k</i> unsur bagi set <i>n</i> unsur ialah</p>
      <div class="eq">${tex("\\binom{n}{k} = C(n, k) = \\frac{P(n,k)}{k!} = \\frac{n!}{k!\\,(n-k)!}")}</div>
      <p>dibaca “<i>n</i> pilih <i>k</i>.” Satu tangan 5 kad daripada paket 52 kad: ${t('\\binom{52}{5}')} = ${n0(M.C(52, 5))}. Memilih <i>k</i> yang hendak diambil sama dengan memilih ${t("n - k")} yang hendak ditinggalkan, jadi ${t("\\binom{n}{k} = \\binom{n}{n-k}")}.</p>
      ${tbl(['', "tertib penting", "tertib tidak dipentingkan"], [["tanpa pengulangan", `<i>P</i>(<i>n</i>, <i>k</i>) = <i>n</i>!/(<i>n</i> − <i>k</i>)!`, `<i>C</i>(<i>n</i>, <i>k</i>) = <i>n</i>!/(<i>k</i>!(<i>n</i> − <i>k</i>)!)`], ["pengulangan dibenarkan", `<i>n</i><sup><i>k</i></sup>`, `<i>C</i>(<i>n</i> + <i>k</i> − 1, <i>k</i>)`]])}
      <p>Entri terakhir, “bintang dan palang,” membilang pemilihan dengan pengulangan: 3 senduk daripada 5 perisa, pengulangan dibenarkan, ialah ${t('\\binom{7}{3}')} = ${M.C(7, 3)}.</p>`,
    cam: cam('comb'), lit: 'shakes', look: {}, scene: 'comb',
    fig: "Lima belas jabat tangan",
  },
  {
    kicker: '4.4', title: "Segi tiga Pascal dan teorem binomial", sub: "setiap entri ialah hasil tambah dua entri di atasnya",
    body: `
      <p class="lede">Tulis nombor ${t('\\binom{n}{k}')} dalam baris, <i>n</i> = 0, 1, 2, … Setiap entri ialah hasil tambah dua entri di atasnya: <b>identiti Pascal</b>,</p>
      <div class="eq">${tex("\\binom{n}{k} = \\binom{n-1}{k-1} + \\binom{n-1}{k}.")}</div>
      <p>Mengapa: tetapkan satu unsur daripada <i>n</i> itu. Satu subset <i>k</i> sama ada mengandunginya (pilih ${t("k - 1")} yang lain daripada ${t("n - 1")}) atau tidak (pilih kesemua <i>k</i> daripada ${t("n - 1")}).</p>
      <p>Baris-baris itu ialah pekali bagi kuasa suatu hasil tambah. <b>Teorem binomial</b>:</p>
      <div class="eq">${tex("(x+y)^n = \\sum_{k=0}^{n} \\binom{n}{k} x^{n-k} y^{k}")}</div>
      <p>kerana setiap sebutan memilih <i>y</i> daripada <i>k</i> faktor antara <i>n</i> faktor. Contohnya ${t('(x+y)^4')} = ${M.binom(4)}.</p>
      <p>Menetapkan <i>x</i> = <i>y</i> = 1 memberi ${t("\\sum_k \\binom{n}{k} = 2^n")}: baris 6 berjumlah ${M.rowSum(6)} = 2<sup>6</sup>, iaitu bilangan subset bagi set 6 unsur, seperti dalam 3.1.</p>
      <p>Segi tiga ini dinamakan sempena risalah Blaise Pascal pada 1654, tetapi ia muncul berabad-abad lebih awal di China (Yang Hui, 1261), Parsi dan India.</p>`,
    cam: cam('pascal'), lit: 'triangle', look: {}, scene: 'pascal',
    fig: "Segi tiga Pascal",
  },
  {
    kicker: '4.5', title: "Prinsip lubang merpati", sub: "lebih banyak merpati daripada lubang",
    body: `
      <p class="lede">If more than <i>k</i> objects go into <i>k</i> boxes, some box gets at least two. Obvious, and surprisingly powerful.</p>
      <p>Among any ${M.PIGEONS} people, two share a birth month: ${M.HOLES} months are the boxes, and ${M.PIGEONS} &gt; ${M.HOLES}. The figure drops them in; the ${M.PIGEONS}th has nowhere new to go. The principle does not say <i>which</i> month, only that one must repeat.</p>
      <p><b>Generalized:</b> if <i>N</i> objects go into <i>k</i> boxes, some box holds at least ${t("\\lceil N/k \\rceil")}. Among 100 people, at least ${t("\\lceil 100/12 \\rceil")} = ${M.ceilDiv(100, 12)} share a birth month.</p>
      <p>Three more:</p>
      <ul>
        <li>Pick any 6 integers from 1 to 10: two of them sum to 11. (The boxes are the 5 pairs {1, 10}, {2, 9}, {3, 8}, {4, 7}, {5, 6}.)</li>
        <li>In any group of people, two have the same number of friends in the group. (With <i>n</i> people the counts run 0 to <i>n</i> − 1, but 0 and <i>n</i> − 1 cannot both occur.)</li>
        <li>A function from a larger finite set to a smaller one cannot be one-to-one (Chapter 3).</li>
      </ul>`,
    cam: cam('pigeon'), lit: 'people13', look: {}, scene: 'pigeon',
    fig: "Thirteen birthdays, twelve months",
  },
  {
    kicker: '4.6', title: "Inclusion–exclusion", sub: "tambah, tolak pertindihan, tambah semula",
    body: `
      <p class="lede">How many of the numbers 1 to ${M.N100} are divisible by 2 or by 3?</p>
      <p>${M.BY2} are divisible by 2 and ${M.BY3} by 3. But ${M.BY2} + ${M.BY3} counts the multiples of 6 twice, and there are ${M.BY6} of those (${t("\\lfloor 100/6 \\rfloor")}). Subtract them once:</p>
      <div class="eq">${tex(`|A \\cup B| = |A| + |B| - |A \\cap B| = ${M.BY2} + ${M.BY3} - ${M.BY6} = ${M.BY2OR3}.`)}</div>
      <p>In the figure the blue tiles are multiples of 2, the red ones multiples of 3, and the dark ones both. ${M.N100 - M.BY2OR3} numbers are neither.</p>
      <p>With three sets, add the singles, subtract the pairs, and add back the triple, which was added three times and subtracted three times:</p>
      <div class="eq">${tex("|A \\cup B \\cup C| = |A| + |B| + |C| - |A \\cap B| - |A \\cap C| - |B \\cap C| + |A \\cap B \\cap C|")}</div>
      <p>Divisible by 2, 3 or 5: ${M.by(2)} + ${M.by(3)} + ${M.by(5)} − ${M.by(6)} − ${M.by(10)} − ${M.by(15)} + ${M.by(30)} = ${M.BY235}. The pattern continues for any number of sets, alternating signs.</p>`,
    cam: cam('incl', { dx: 1 }), lit: 'hundred', look: {}, scene: 'incl',
    fig: "Divisible by 2 or 3",
  },
  {
    kicker: '4.7', title: "Recurrence relations", sub: "counting by building on smaller cases",
    body: `
      <p class="lede">Sometimes the count for <i>n</i> is easiest to describe through the counts for smaller <i>n</i>. That description is a <b>recurrence relation</b>.</p>
      <p><b>The Tower of Hanoi.</b> Move a stack of discs from peg A to peg C, one disc at a time, never putting a larger disc on a smaller one. To move <i>n</i> discs: move the top ${t("n - 1")} to B, move the largest to C, then move the ${t("n - 1")} onto it. So the number of moves satisfies</p>
      <div class="eq">${tex("T(n) = 2\\,T(n-1) + 1, \\qquad T(1) = 1.")}</div>
      <p>That gives 1, 3, 7, 15, …, and induction (Chapter 2) proves ${t("T(n) = 2^n - 1")}. The figure solves ${M.DISCS} discs in ${M.hanoiMoves(M.DISCS)} moves. The legend’s ${M.LEGEND} discs would take ${t('2^{64} - 1')} ≈ ${M.LEGEND_MOVES.toExponential(1).replace('e+', ' × 10<sup>')}</sup> moves: at one per second, about ${Math.round(M.LEGEND_YEARS / 1e9)} billion years.</p>
      <p><b>Fibonacci numbers</b> are defined by ${t("F_n = F_{n-1} + F_{n-2}")} with ${t("F_1 = F_2 = 1")}: ${M.FIB.join(', ')}, … They count, for example, the ways to climb <i>n</i> − 1 stairs taking 1 or 2 steps at a time: the last step is a 1 or a 2, which splits the count into the two smaller cases.</p>
      <p>Recurrences describe the running time of recursive algorithms: merge sort’s ${t("T(n) = 2T(n/2) + n")} solves to about ${t("n \\log_2 n")}.</p>`,
    cam: cam('hanoi'), lit: 'discs', look: {}, scene: 'hanoi',
    fig: "The Tower of Hanoi",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  lock: { text: `A four-wheel lock: ${M.DIGITS} choices on each wheel, chosen independently.`, facts: s => [['code', M.openAt(at(s, 'open')).code], ['codes', n0(M.CODES)]] },
  outfitTree: { text: "The tree of choices. Each level is one step; each path from the root to a leaf is one outfit.", facts: () => [['outfits', `${O.join(' × ')} = ${M.OUTFITS}`]] },
  runners: { text: `${M.RUNNERS} runners, any of whom can win.`, facts: () => [["all finishing orders", n0(M.fact(M.RUNNERS))]] },
  podium: { text: "Gold, silver, bronze: the order matters, and no runner takes two places.", facts: () => [['ways', `${M.RUNNERS}·${M.RUNNERS - 1}·${M.RUNNERS - 2} = ${M.PODIUMS}`]] },
  shakes: { text: "One handshake for each pair of people. A pair has no order.", facts: s => [['drawn', M.combAt(at(s, 'comb')).k], ['total', `C(${M.PEOPLE}, 2) = ${M.SHAKES}`]] },
  people: { text: `${M.PEOPLE} people, each shaking hands with the other ${M.PEOPLE - 1}.`, facts: () => [["ordered pairs", M.P(M.PEOPLE, 2)], ['handshakes', M.SHAKES]] },
  triangle: { text: "Pascal’s triangle: row n holds C(n, 0) … C(n, n), each the sum of the two above it.", facts: s => { const n = M.pascalAt(at(s, 'pascal')).n; return [['row', n], ['sum', `${M.rowSum(n)} = 2^${n}`]]; } },
  months: { text: "The twelve months: the boxes.", facts: () => [['boxes', M.HOLES]] },
  people13: { text: `${M.PIGEONS} people dropped into their birth months. The ${M.PIGEONS}th must share.`, facts: s => [['placed', Math.min(M.pigeonAt(at(s, 'pigeon')).k, M.PIGEONS)]] },
  hundred: { text: "The numbers 1 to 100 in rows of ten. Blue: divisible by 2. Red: by 3. Dark: by both, that is by 6.", facts: () => [["by 2", M.BY2], ["by 3", M.BY3], ["by 6", M.BY6], ["by 2 or 3", M.BY2OR3]] },
  pegs: { text: "Three pegs. Only the top disc of a peg can move, and never onto a smaller one.", facts: () => [['pegs', 3]] },
  discs: { text: `${M.DISCS} discs, moved in ${M.hanoiMoves(M.DISCS)} moves: T(n) = 2T(n − 1) + 1 = 2ⁿ − 1.`, facts: s => [['move', `${M.hanoiAt(at(s, 'hanoi')).k} of ${M.MOVES.length}`]] },
};
