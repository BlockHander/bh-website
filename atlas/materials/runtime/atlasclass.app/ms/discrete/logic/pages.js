// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every truth value comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const TV = M.TV;
// a truth table on p and q, its columns [heading, f]
const truth = cols => tbl(cols.map(c => c[0]), M.ROWS2.map(([p, q]) => cols.map(([, f]) => TV(f(p, q)))));
const cam = (k, { dx = 0, dy = 0, az = -3, el = 6, dist = 46 } = {}) => ({ target: [ST[k] + dx, 5 + dy, 0], az, el, dist });
const R = M.RULES;

export const PAGES = [
  {
    kicker: "Bab 1", title: "Logik", sub: "pernyataan yang benar atau palsu, dan cara ia digabungkan",
    body: `
      <p class="lede">Setiap pembuktian, setiap <code>if</code> dalam atur cara, setiap pertanyaan pangkalan data bergantung pada mesin kecil yang sama: pernyataan yang sama ada benar atau palsu, disambungkan oleh <i>dan</i>, <i>atau</i> dan <i>bukan</i>.</p>
      <p>Dalam rajah, <i>p</i> dan <i>q</i> ialah dua pernyataan. Setiap satu boleh benar (T) atau palsu (F), jadi terdapat 2 × 2 = ${M.ROWS2.length} kes. Lampu atas menunjukkan <i>p</i> ∧ <i>q</i> (“<i>p</i> dan <i>q</i>”), menyala hanya apabila kedua-duanya benar. Lampu bawah menunjukkan <i>p</i> ∨ <i>q</i> (“<i>p</i> atau <i>q</i>”), menyala apabila sekurang-kurangnya satu benar.</p>
      <p>Ini ialah aritmetik yang sama yang dilakukan oleh litar komputer: dua suis bersiri berkelakuan seperti <i>dan</i>, dua suis selari seperti <i>atau</i>. George Boole menuliskannya sebagai aljabar pada 1854, dan Claude Shannon menunjukkan dalam tesis sarjananya pada 1937 bahawa litar geganti mematuhinya.</p>
      <p>Bab ini membina bahasa matematik diskret: pernyataan dan penghubung (1.1), kondisional (1.2), pernyataan setara (1.3), predikat dan pengkuantiti (1.4), dan petua yang menjadikan sesuatu hujah sah (1.5). Bab 2 menggunakannya untuk menulis pembuktian.</p>`,
    cam: cam('open'), lit: 'lamps', look: {}, scene: 'open',
    fig: "Dan serta atau",
  },
  {
    kicker: '1.1', title: "Pernyataan dan penghubung", sub: "bukan, dan, atau, atau eksklusif",
    body: `
      <p class="lede">Satu <b>pernyataan</b> ialah ayat deklaratif yang sama ada benar atau palsu, tetapi bukan kedua-duanya.</p>
      ${tbl(['sentence', "satu pernyataan?"], M.STATEMENTS)}
      <p><b>Penghubung</b> membina pernyataan majmuk daripada yang lebih ringkas. Setiap satu ditakrifkan oleh <b>jadual kebenarannya</b>, satu baris bagi setiap gabungan nilai kebenaran:</p>
      <ul>
        <li><b>nafi</b> ¬<i>p</i>, “bukan <i>p</i>”: benar tepat apabila <i>p</i> palsu;</li>
        <li><b>konjungsi</b> <i>p</i> ∧ <i>q</i>, “<i>p</i> dan <i>q</i>”: benar hanya apabila kedua-duanya benar;</li>
        <li><b>disjungsi</b> <i>p</i> ∨ <i>q</i>, “<i>p</i> atau <i>q</i>”: benar apabila sekurang-kurangnya satu benar (<i>atau</i> inklusif);</li>
        <li><b>atau eksklusif</b> <i>p</i> ⊕ <i>q</i>: benar apabila tepat satu benar.</li>
      </ul>
      ${truth(M.COLS)}
      <p>Dalam percakapan harian, “atau” sering bersifat eksklusif (“sup atau salad”). Dalam matematik dan dalam kod (<code>||</code>), “atau” bersifat inklusif kecuali dinyatakan sebaliknya.</p>`,
    cam: cam('table'), lit: 'tableTable', look: {}, scene: 'table',
    fig: "Jadual kebenaran, baris demi baris",
  },
  {
    kicker: '1.2', title: "Kondisional", sub: "jika p, maka q",
    body: `
      <p class="lede"><b>Kondisional</b> <i>p</i> → <i>q</i> (“jika <i>p</i>, maka <i>q</i>”) ialah satu janji. Ia dimungkiri hanya apabila <i>p</i> benar dan <i>q</i> palsu.</p>
      <p>Ambil “Jika hujan, maka tanah basah.” Hujan dan tanah kering memungkiri janji itu. Jika tidak hujan, janji itu tidak pernah diuji, jadi kondisional dikira benar walau apa pun keadaan tanah: ia <b>benar secara vakum</b>. <i>p</i> ialah <b>hipotesis</b>, <i>q</i> ialah <b>kesimpulan</b>.</p>
      ${truth(M.COND)}
      <p>Tiga saudaranya datang daripada menukar tempat dan menafikan:</p>
      <ul>
        <li><b>akas</b> <i>q</i> → <i>p</i>: “jika tanah basah, hujan telah turun”;</li>
        <li><b>songsangan</b> ¬<i>p</i> → ¬<i>q</i>: “jika tidak hujan, tanah tidak basah”;</li>
        <li><b>kontrapositif</b> ¬<i>q</i> → ¬<i>p</i>: “jika tanah tidak basah, hujan tidak turun.”</li>
      </ul>
      <p>Jadual menunjukkan kontrapositif mempunyai lajur yang sama dengan kondisional, jadi keduanya sentiasa sepakat. Akas tidak: pemercik air boleh membasahkan tanah. (Akas dan songsangan sepakat antara satu sama lain, kerana masing-masing ialah kontrapositif yang lain.)</p>
      <p><b>Bikondisional</b> <i>p</i> ↔ <i>q</i>, “<i>p</i> jika dan hanya jika <i>q</i>”, ialah (<i>p</i> → <i>q</i>) ∧ (<i>q</i> → <i>p</i>): benar tepat apabila <i>p</i> dan <i>q</i> mempunyai nilai kebenaran yang sama.</p>`,
    cam: cam('cond', { dy: -0.8 }), lit: 'condTable', look: {}, scene: 'cond',
    fig: "Kondisional dan kontrapositif",
  },
  {
    kicker: '1.3', title: "Kesetaraan logik", sub: "perkataan berbeza, jadual kebenaran sama",
    body: `
      <p class="lede">Dua pernyataan majmuk <b>setara secara logik</b>, ditulis ≡, apabila keduanya mempunyai nilai kebenaran yang sama dalam setiap baris jadual kebenaran.</p>
      <p><b>Hukum De Morgan</b> menyatakan bagaimana nafi melalui <i>dan</i> dan <i>atau</i>: ia menukar setiap satunya.</p>
      ${truth(M.DEM)}
      <p>Jadi ¬(<i>p</i> ∧ <i>q</i>) ≡ ¬<i>p</i> ∨ ¬<i>q</i>, dan ¬(<i>p</i> ∨ <i>q</i>) ≡ ¬<i>p</i> ∧ ¬<i>q</i>. “Bukan (lapar dan penat)” bermaksud “tidak lapar, atau tidak penat.” Dalam kod, <code>!(a &amp;&amp; b)</code> ialah <code>!a || !b</code>.</p>
      <p>Pernyataan majmuk yang benar dalam setiap baris ialah <b>tautologi</b>; palsu dalam setiap baris, <b>percanggahan</b>; selain itu, <b>kontingensi</b>:</p>
      ${tbl(['proposition', 'kind'], M.TAUT)}
      <p>Jadual kebenaran pada <i>n</i> pemboleh ubah mempunyai 2<sup><i>n</i></sup> baris, kerana setiap pemboleh ubah menggandakan kes:</p>
      ${tbl(['variables', ...M.ROWCOUNT.map(r => r[0])], [['rows', ...M.ROWCOUNT.map(r => r[1])]])}
      <p>Penggandaan itulah sebabnya jadual tidak lagi praktikal dengan cepat, dan sebabnya kesetaraan digunakan untuk menulis semula pernyataan langkah demi langkah (seperti aljabar menulis semula ungkapan). Dua lagi: <b>hukum kebolehtukaran</b> <i>p</i> ∧ (<i>q</i> ∨ <i>r</i>) ≡ (<i>p</i> ∧ <i>q</i>) ∨ (<i>p</i> ∧ <i>r</i>), dan kondisional sebagai <i>atau</i>, <i>p</i> → <i>q</i> ≡ ¬<i>p</i> ∨ <i>q</i>.</p>`,
    cam: cam('equiv', { dy: -0.4 }), lit: 'equivTable', look: {}, scene: 'equiv',
    fig: "Hukum De Morgan",
  },
  {
    kicker: '1.4', title: "Predikat dan pengkuantiti", sub: "untuk semua, wujud",
    body: `
      <p class="lede">“<i>x</i> ialah nombor perdana” bukan pernyataan: kebenarannya bergantung pada <i>x</i>. Ia ialah satu <b>predikat</b> <i>Q</i>(<i>x</i>), yang menjadi pernyataan apabila <i>x</i> dipilih daripada satu <b>domain</b>.</p>
      <p>Pengkuantiti menukar predikat menjadi pernyataan tentang seluruh domain:</p>
      <ul>
        <li><b>pengkuantiti universal</b> ∀<i>x</i> <i>P</i>(<i>x</i>), “untuk semua <i>x</i>, <i>P</i>(<i>x</i>)”: benar apabila setiap unsur memenuhi <i>P</i>;</li>
        <li><b>pengkuantiti kewujudan</b> ∃<i>x</i> <i>P</i>(<i>x</i>), “wujud suatu <i>x</i> dengan <i>P</i>(<i>x</i>)”: benar apabila sekurang-kurangnya satu unsur memenuhinya.</li>
      </ul>
      <p>Dalam rajah, domainnya ialah {${M.DOMAIN.join(', ')}}. Setiap unsur memenuhi <i>x</i>² ≥ <i>x</i>, jadi ∀<i>x</i> <i>P</i>(<i>x</i>) benar. Nombor perdana dalam domain ialah ${M.PRIMES_IN.join(', ')}, jadi ∃<i>x</i> <i>Q</i>(<i>x</i>) benar, dengan <b>saksi</b> ${M.witness(M.PREDS[1][1])}. Tetapi ∀<i>x</i> <i>Q</i>(<i>x</i>) palsu: ${M.counter(M.PREDS[1][1])} bukan nombor perdana, satu <b>contoh penyangkal</b>.</p>
      <p>Satu contoh penyangkal menyangkal tuntutan universal. Satu saksi membuktikan tuntutan kewujudan. Untuk membuktikan tuntutan universal pada domain tak terhingga, anda memerlukan hujah, bukan contoh: itulah Bab 2.</p>
      <p><b>Menafikan pengkuantiti</b> menukarnya dan menolak nafi ke dalam (hukum De Morgan bagi pengkuantiti):</p>
      ${tbl(['statement', "nafinya"], [["∀<i>x</i> <i>P</i>(<i>x</i>)", "∃<i>x</i> ¬<i>P</i>(<i>x</i>)"], ["∃<i>x</i> <i>P</i>(<i>x</i>)", "∀<i>x</i> ¬<i>P</i>(<i>x</i>)"]])}
      <p>“Bukan semua pelajar lulus” bermaksud “ada pelajar yang tidak lulus.” <b>Tertib dipentingkan</b> dengan dua pengkuantiti: bagi integer, ∀<i>x</i> ∃<i>y</i> (<i>y</i> &gt; <i>x</i>) benar (setiap nombor mempunyai yang lebih besar), tetapi ∃<i>y</i> ∀<i>x</i> (<i>y</i> &gt; <i>x</i>) palsu (tiada nombor yang lebih besar daripada semuanya).</p>`,
    cam: cam('quant'), lit: 'domain', look: {}, scene: 'quant',
    fig: "Menguji predikat pada satu domain",
  },
  {
    kicker: '1.5', title: "Petua pentaabiran", sub: "hujah yang sah, dan satu lompang logik yang terkenal",
    body: `
      <p class="lede">Satu <b>hujah</b> ialah senarai premis dan satu kesimpulan. Ia <b>sah</b> apabila kesimpulan mesti benar setiap kali semua premis benar, iaitu apabila tiada baris jadual kebenaran yang menjadikan setiap premis benar dan kesimpulan palsu.</p>
      <p>Corak yang sah dipanggil <b>petua pentaabiran</b>. Rajah menyemak setiap satu terhadap jadual kebenarannya:</p>
      ${tbl(['rule', 'premises', 'conclusion', 'valid?'], R.map(r => [r[0], r[1].map(x => x.replace(/([pq])/g, '<i>$1</i>')).join(', '), r[2].replace(/([pq])/g, '<i>$1</i>'), M.valid(r) ? 'yes' : "<b>tidak</b>"]))}
      <p><b>Modus ponens</b>: “Jika hujan, tanah basah. Hujan turun. Jadi tanah basah.” <b>Modus tollens</b>: “Tanah tidak basah, jadi hujan tidak turun.” <b>Silogisme disjungtif</b>: “Sama ada <i>p</i> atau <i>q</i>, dan bukan <i>p</i>, jadi <i>q</i>.” Merantai kondisional juga sah (<b>silogisme hipotetikal</b>): daripada <i>p</i> → <i>q</i> dan <i>q</i> → <i>r</i>, simpulkan <i>p</i> → <i>r</i>; kesemua 8 baris jadualnya sepakat.</p>
      <p><b>Mengiyakan akibat</b> ialah lompang logik yang klasik: “Jika hujan, tanah basah. Tanah basah. Jadi hujan telah turun.” Baris <i>p</i> = ${TV(M.breaker(R[3])[0])}, <i>q</i> = ${TV(M.breaker(R[3])[1])} (pemercik air, tiada hujan) menjadikan kedua-dua premis benar dan kesimpulan palsu. Kembarnya, <b>menafikan anteseden</b> (daripada <i>p</i> → <i>q</i> dan ¬<i>p</i>, menyimpulkan ¬<i>q</i>), gagal pada baris yang sama.</p>
      <p>Kesahan berkaitan bentuk, bukan kandungan. Hujah yang sah dengan premis palsu boleh sampai kepada kesimpulan palsu; hujah yang sah <i>dan</i> mempunyai premis benar ialah hujah <b>teguh</b>.</p>`,
    cam: cam('infer'), lit: 'argument', look: {}, scene: 'infer',
    fig: "Menyemak satu hujah",
  },
];

const at = (s, k) => M.T(s, k);
const rowTxt = (s, k) => { const [p, q] = M.ROWS2[M.rowAt(at(s, k), k)]; return `p ${TV(p)}, q ${TV(q)}`; };
export const PLATES = {
  inputs: { text: "Dua pernyataan, p dan q. Setiap satu sama ada benar atau palsu, jadi bersama-sama ia mempunyai empat kes.", facts: s => [['now', rowTxt(s, 'open')]] },
  gates: { text: "Dan (∧) benar hanya apabila kedua-dua input benar; atau (∨) apabila sekurang-kurangnya satu benar. Dalam litar: suis bersiri dan selari.", facts: () => [["∧ benar dalam", "1 baris daripada 4"], ["∨ benar dalam", "3 baris daripada 4"]] },
  lamps: { text: "Pernyataan majmuk p ∧ q dan p ∨ q, menyala merah apabila benar.", facts: s => { const [p, q] = M.ROWS2[M.rowAt(at(s, 'open'), 'open')]; return [["p ∧ q", TV(M.AND(p, q))], ["p ∨ q", TV(M.OR(p, q))]]; } },
  tableTable: { text: "Jadual kebenaran: satu baris bagi setiap gabungan nilai kebenaran p dan q, satu lajur bagi setiap pernyataan majmuk.", facts: () => [['rows', M.ROWS2.length], ["⊕ benar apabila", "tepat satu benar"]] },
  tableRow: { text: "Baris yang sedang dibaca: satu penetapan nilai kebenaran kepada p dan q.", facts: s => [['row', rowTxt(s, 'table')]] },
  condTable: { text: "Kondisional p → q palsu hanya apabila p benar dan q palsu. Kontrapositifnya ¬q → ¬p mempunyai lajur yang sama; akasnya tidak.", facts: () => [["baris palsu", `p ${TV(M.ROWS2[M.FALSE_ROW][0])}, q ${TV(M.ROWS2[M.FALSE_ROW][1])}`], ["≡ kontrapositif", M.same(M.COND[2][1], M.COND[5][1]) ? 'yes' : 'no'], ["≡ akas", M.same(M.COND[2][1], M.COND[3][1]) ? 'yes' : 'no']] },
  condRow: { text: "Baris yang sedang dibaca.", facts: s => [['row', rowTxt(s, 'cond')]] },
  equivTable: { text: "Hukum De Morgan: nafi menukar dan kepada atau, dan atau kepada dan. Lajur yang sepadan bermakna pernyataan setara.", facts: () => [["¬(p ∧ q)", "≡ ¬p ∨ ¬q"], ["¬(p ∨ q)", "≡ ¬p ∧ ¬q"]] },
  equivRow: { text: "Baris yang sedang dibaca.", facts: s => { const [p, q] = M.ROWS2[M.equivAt(at(s, 'equiv')).row]; return [['row', `p ${TV(p)}, q ${TV(q)}`]]; } },
  domain: { text: `Domain {${M.DOMAIN.join(', ')}}, diuji terhadap dua predikat. Biru memenuhi predikat; merah ialah contoh penyangkal pertama.`, facts: () => [["∀x P(x)", TV(M.forall(M.PREDS[0][1]))], ["∃x Q(x)", TV(M.exists(M.PREDS[1][1]))], ["∀x Q(x)", TV(M.forall(M.PREDS[1][1]))]] },
  quantPtr: { text: "Setiap unsur diuji secara bergilir. Tuntutan universal memerlukan kesemuanya; satu kegagalan menyangkalnya.", facts: s => { const q = M.quantAt(at(s, 'quant')); return [['testing', q.at >= 0 ? String(M.DOMAIN[q.at]) : '—']]; } },
  argument: { text: "Premis di atas garis, kesimpulan di bawah. Biru: petua itu sah. Merah: lompang logik.", facts: s => { const r = M.RULES[M.inferAt(at(s, 'infer')).k]; return [['rule', r[0]], ['valid', M.valid(r) ? 'yes' : 'no']]; } },
  ruleTable: { text: "Semakan kesahan: lihat setiap baris yang semua premisnya benar. Jika kesimpulan benar dalam setiap satu, hujah itu sah.", facts: () => [["petua disemak", M.RULES.length]] },
};
