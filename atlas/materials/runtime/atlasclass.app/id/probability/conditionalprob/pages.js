// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const W = M.WX, T = M.TEST, R = M.RUIN;
const MG = M.GAMES.length;

export const PAGES = [
  {
    kicker: "Bab 2", title: "Peluang bersyarat", sub: "memperbarui keyakinan dari apa yang kamu pelajari",
    body: `
      <p class="lede">Sebuah mobil ada di balik satu dari tiga pintu, dan kambing ada di balik dua pintu lainnya. Kamu memilih satu pintu. Pembawa acara, yang tahu di mana mobilnya, membuka pintu lain dan menunjukkan seekor kambing. Haruskah kamu berganti pilihan?</p>
      <p>Kebanyakan orang bilang itu tidak berpengaruh: tersisa dua pintu, jadi pasti 50–50. Ketika Marilyn vos Savant menjawab di kolom majalah pada 1990 bahwa berganti menang 2/3 kali, ribuan pembaca menulis surat untuk mengatakan dia salah. Dia benar.</p>
      <p>Gambar ini memainkan permainan itu berulang kali. Bertahan hanya menang jika pilihan pertama benar, yang terjadi 1/3 dari waktu. Dalam ${MG} permainan ini, bertahan menang ${M.winsSoFar(MG - 1, 'stayWins')} kali dan berganti menang ${M.winsSoFar(MG - 1, 'switchWins')} kali.</p>
      <p>Pilihan pembawa acara membawa informasi, dan <b>peluang bersyarat</b> adalah cara informasi mengubah peluang. Bab ini mendefinisikannya, lalu membangun dua alat andalannya, <b>hukum peluang total</b> dan <b>aturan Bayes</b>, dan memakainya pada tes skrining, arti kebebasan, dan peluang seorang penjudi bangkrut.</p>`,
    cam: { target: [ST.monty - 0.6, 2.6, 0], az: -6, el: 5, dist: 39 }, lit: 'tally', look: {}, scene: 'monty',
    fig: "Bertahan atau berganti?",
  },
  {
    kicker: '2.1', title: "Definisinya", sub: "peluang A, jika diketahui B",
    body: `
      <p class="lede">Jika P(B) > 0, <b>peluang bersyarat</b> A diberikan B adalah</p>
      <div class="eq">${tex(String.raw`P(A \mid B) = \frac{P(A \cap B)}{P(B)}`)}</div>
      <p>Mengetahui bahwa B terjadi menyingkirkan setiap hasil di luar B. Yang tersisa dari A adalah A ∩ B, dan membaginya dengan P(B) membuat peluang di dalam B berjumlah 1 lagi. P(· | B) adalah fungsi peluang tersendiri: ia memenuhi ketiga aksioma.</p>
      <p><b>Dua anak.</b> Sebuah keluarga punya dua anak, masing-masing perempuan atau laki-laki dengan peluang 1/2, secara saling bebas. Empat hasil (kakak, adik) BB, BG, GB, GG sama mungkin.</p>
      <p>Jika diketahui <i>setidaknya satu</i> adalah perempuan, tersisa tiga hasil (BG, GB, GG), dan</p>
      <div class="eq">${tex(String.raw`P(\text{both girls} \mid \text{at least one girl}) = \frac{1/4}{3/4} = \frac{1}{3}`)}</div>
      <p>Jika diketahui <i>kakaknya</i> perempuan, hanya GB dan GG yang tersisa, dan jawabannya 1/2. Kedua kabar itu terdengar mirip tetapi mensyaratkan kejadian yang berbeda. Gambar ini mengundi keluarga secara acak dan mencatat kedua porsi; keduanya menetap mendekati 1/3 dan 1/2.</p>
      <p><b>Aturan perkalian.</b> Ditulis ulang, definisi itu menyatakan P(A ∩ B) = P(B) P(A | B). Untuk lebih banyak kejadian, P(A<sub>1</sub> ∩ A<sub>2</sub> ∩ A<sub>3</sub>) = P(A<sub>1</sub>) P(A<sub>2</sub> | A<sub>1</sub>) P(A<sub>3</sub> | A<sub>1</sub> ∩ A<sub>2</sub>). Mengambil dua kartu as dari satu dek: (4/52)(3/51) = 1/221.</p>`,
    cam: { target: [ST.kids, 3.0, 0], az: 0, el: 3, dist: 31 }, lit: 'gg', look: {}, scene: 'kids',
    fig: "Diberikan apa?",
  },
  {
    kicker: '2.2', title: "Hukum peluang total", sub: "pecah masalah menjadi kasus-kasus",
    body: `
      <p class="lede">Jika B<sub>1</sub>, …, B<sub><i>n</i></sub> mempartisi S (saling lepas dan salah satunya pasti terjadi), maka setiap peluang dapat dicari kasus demi kasus:</p>
      <div class="eq">${tex(String.raw`P(A) = \sum_{i=1}^n P(A \mid B_i)\, P(B_i)`)}</div>
      <p>Setiap suku adalah P(A ∩ B<sub><i>i</i></sub>), bagian A pada kasus ke-<i>i</i>, dan kasus-kasusnya tidak saling tumpang tindih.</p>
      <p><b>Contoh.</b> Pada pagi hari seorang komuter, cuaca cerah, hujan, atau salju dengan peluang ${W.p.join(', ')}. Dia terlambat dengan peluang ${W.late.join(', ')} pada tiap cuaca.</p>
      ${tbl(['weather', ...W.names], [['P(weather)', ...W.p], ['P(late | weather)', ...W.late], ['P(late ∩ weather)', ...M.JOINT.map(j => f(j, 3))]])}
      <div class="eq">${tex(String.raw`\begin{aligned}P(\text{late}) &= ${W.p.map((p, i) => `(${p})(${W.late[i]})`).join(' + ')} \\ &= ${M.JOINT.map(j => f(j, 3)).join(' + ')} = ${f(M.P_LATE, 3)}\end{aligned}`)}</div>
      <p>Pada gambar, persegi satuan dibagi menjadi lajur selebar P(cuaca), dan setiap blok merah setinggi P(terlambat | cuaca). Luasnya adalah hasil kalinya, sehingga total luas merah adalah P(terlambat). Hari-hari jatuh di dalam persegi secara acak; porsi yang jatuh di merah mendekati ${f(M.P_LATE, 3)}.</p>
      <p>Pensyaratan adalah cara utama peluang yang sulit dihitung: temukan hal yang tepat untuk disyaratkan, dan setiap kasus menjadi mudah.</p>`,
    cam: { target: [ST.mosaic + 0.4, 3.4, 0], az: 0, el: 3, dist: 37 }, lit: 'late', look: {}, scene: 'mosaic',
    fig: "Kasus demi kasus",
  },
  {
    kicker: '2.3', title: "Aturan Bayes", sub: "mengubah P(B | A) menjadi P(A | B)",
    body: `
      <p class="lede">P(A | B) dan P(B | A) adalah bilangan yang berbeda. <b>Aturan Bayes</b> mengubah yang satu menjadi yang lain:</p>
      <div class="eq">${tex(String.raw`P(A \mid B) = \frac{P(B \mid A)\,P(A)}{P(B)}`)}</div>
      <p>Penyebutnya biasanya berasal dari hukum peluang total. Pada pagi hari sang komuter yang terlambat, P(salju | terlambat) = ${f(M.JOINT[2], 3)}/${f(M.P_LATE, 3)} = ${f(M.POST[2], 3)}: salju hanya datang pada ${f(100 * W.p[2], 0)}% pagi tetapi pada ${f(100 * M.POST[2], 0)}% pagi yang terlambat.</p>
      <p><b>Tes skrining.</b> ${f(100 * T.prev, 0)}% orang mengidap suatu penyakit. Sebuah tes menemukan ${f(100 * T.sens, 0)}% kasus (sensitivitasnya) dan dengan benar menyatakan ${f(100 * T.spec, 0)}% orang sehat bebas penyakit (spesifisitasnya). Seseorang dites positif. Seberapa besar kemungkinan dia sakit?</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(D \mid +) &= \frac{(${T.sens})(${T.prev})}{(${T.sens})(${T.prev}) + (${f(1 - T.spec)})(${f(1 - T.prev)})} \\ &= \frac{${f(T.sens * T.prev, 4)}}{${f(M.P_POS, 4)}} \approx ${f(M.PPV, 3)}\end{aligned}`)}</div>
      <p>Hanya sekitar 1 dari 6. Pada ${T.people.toLocaleString('en-US')} orang dalam gambar, ${M.SICK} sakit dan ${M.TP} di antaranya dites positif; tetapi ${M.FP} dari ${T.people - M.SICK} orang sehat juga positif. Yang positif dan benar-benar sakit: ${M.TP}/${M.TP + M.FP}. Ketika suatu kondisi langka, positif palsu lebih banyak daripada positif benar. Menukar P(+ | D) = ${T.sens} dengan P(D | +) disebut <b>kekeliruan jaksa</b> (prosecutor’s fallacy) bila terjadi di pengadilan.</p>
      <p><b>Bentuk odds.</b> Odds posterior = odds prior × rasio kemungkinan. Odds prior adalah 1 : ${Math.round(1 / M.PRIOR_ODDS)}; hasil positif memiliki rasio kemungkinan ${T.sens}/${f(1 - T.spec)} = ${Math.round(M.LR)}, sehingga odds menjadi ${Math.round(M.LR)} : ${Math.round(1 / M.PRIOR_ODDS)}, yaitu ${f(M.PPV, 3)}. Hasil positif kedua pada tes yang saling bebas mengalikannya dengan ${Math.round(M.LR)} lagi: P(D) naik menjadi ${f(M.PPV2, 3)}.</p>`,
    cam: { target: [ST.screen + 1.6, 1.3, 0], az: 0, el: 3, dist: 48 }, lit: 'tp', look: {}, scene: 'screen',
    fig: "Dua ribu orang",
  },
  {
    kicker: '2.4', title: "Kemerdekaan", sub: "ketika mengetahui B tidak memberitahumu apa pun tentang A",
    body: `
      <p class="lede">Kejadian A dan B <b>saling bebas</b> jika P(A ∩ B) = P(A) P(B). Bila P(B) > 0 ini sama dengan P(A | B) = P(A): mengetahui B tidak mengubah peluang A.</p>
      <p>Saling bebas tidak sama dengan saling lepas. Kejadian saling lepas dengan peluang positif justru sangat bergantung: jika satu terjadi, yang lain tidak mungkin terjadi.</p>
      <p>Jika A dan B saling bebas, maka A dan B<sup>c</sup>, A<sup>c</sup> dan B, serta A<sup>c</sup> dan B<sup>c</sup> juga saling bebas.</p>
      <p><b>Tiga kejadian</b> saling bebas hanya jika setiap pasangan saling bebas <i>dan</i> P(A ∩ B ∩ C) = P(A) P(B) P(C). Pasangan saja tidak cukup. Lempar koin adil dua kali. Misalkan A adalah “lemparan pertama muncul kepala”, B “lemparan kedua muncul kepala”, dan C “kedua lemparan sama”. Masing-masing berpeluang 1/2, dan setiap pasangan hanya beririsan di HH, dengan peluang 1/4 = (1/2)(1/2). Jadi kejadian-kejadian itu saling bebas berpasangan. Tetapi ketiganya hanya terjadi di HH:</p>
      <div class="eq">${tex(String.raw`P(A \cap B \cap C) = \tfrac14 \neq \tfrac18 = P(A)\,P(B)\,P(C)`)}</div>
      <p>Mengetahui A dan B bersama-sama menentukan C. Gambar ini menyorot tiap kejadian bergiliran.</p>
      <p><b>Kebebasan bersyarat.</b> A dan B bisa saling bebas jika diberikan C tetapi tidak secara tak bersyarat, atau sebaliknya. Dua tes skrining pada orang yang sama sering dimodelkan saling bebas <i>jika diketahui</i> apakah orang itu sakit (itulah hasil positif kedua di 2.3). Tanpa syarat itu keduanya bergantung: hasil positif pada satu tes membuat hasil positif pada tes lain lebih mungkin, karena membuat sakit lebih mungkin.</p>`,
    cam: { target: [ST.indep + 1.6, 3.4, 0], az: 0, el: 3, dist: 31 }, lit: 'evC', look: {}, scene: 'indep',
    fig: "Berpasangan saja tidak cukup",
  },
  {
    kicker: '2.5', title: "Masalah Monty Hall", sub: "apa yang dikatakan pilihan pembawa acara kepadamu",
    body: `
      <p class="lede">Tiga pintu, satu mobil. Kamu memilih pintu 1. Pembawa acara, yang tahu di mana mobilnya, selalu membuka pintu yang tidak kamu pilih dengan kambing di baliknya, memilih secara acak jika bisa membuka keduanya. Haruskah kamu berganti?</p>
      <p><b>Dengan hukum peluang total,</b> bersyarat pada letak mobil (tiap pintu 1/3):</p>
      ${tbl(["mobil di balik", "pembawa acara membuka", 'staying', 'switching'], [["pintu 1 (pilihanmu)", "2 atau 3", 'wins', 'loses'], ["pintu 2", '3', 'loses', 'wins'], ["pintu 3", '2', 'loses', 'wins']])}
      <div class="eq">${tex(String.raw`P(\text{win by switching}) = 0 \cdot \tfrac13 + 1 \cdot \tfrac13 + 1 \cdot \tfrac13 = \tfrac23`)}</div>
      <p><b>Dengan aturan Bayes,</b> misalkan pembawa acara membuka pintu 3. Jika mobil di balik pintu 1, dia membuka pintu 3 dengan peluang 1/2; jika di balik pintu 2, dia harus membuka pintu 3. Jadi P(pembawa acara membuka 3) = (1/2)(1/3) + (1)(1/3) + 0 = 1/2, dan</p>
      <div class="eq">${tex(String.raw`P(\text{car behind 2} \mid \text{opens 3}) = \frac{1 \cdot \frac13}{\frac12} = \frac23`)}</div>
      <p>Pilihan pertamamu benar dengan peluang 1/3, dan tidak ada yang dilakukan pembawa acara yang mengubahnya, karena dia selalu bisa membuka pintu kambing. Sisa 2/3 terkonsentrasi pada satu pintu yang dia biarkan tertutup.</p>
      <p>Jawabannya bergantung pada aturannya. Jika pembawa acara membuka pintu secara acak dan kebetulan menunjukkan kambing, berganti hanya menang 1/2 kali. Dalam ${MG} permainan pada gambar, berganti menang ${M.winsSoFar(MG - 1, 'switchWins')} kali (${f(M.winsSoFar(MG - 1, 'switchWins') / MG, 3)}).</p>`,
    cam: { target: [ST.monty - 0.6, 2.6, 0], az: 0, el: 3, dist: 38 }, lit: 'pick', look: {}, scene: 'monty',
    fig: "Tiga pintu",
  },
  {
    kicker: '2.6', title: "Analisis langkah pertama: kebangkrutan penjudi", sub: "bersyarat pada apa yang terjadi lebih dulu",
    body: `
      <p class="lede">Seorang penjudi dengan $<i>i</i> bertaruh $1 setiap kali, menang tiap taruhan dengan peluang <i>p</i>, dan berhenti saat mencapai $<i>N</i> atau $0. Berapa peluang mencapai $<i>N</i>?</p>
      <p>Sebut saja <i>p</i><sub><i>i</i></sub>. Syaratkan pada taruhan pertama: menang (peluang <i>p</i>) atau kalah (<i>q</i> = 1 − <i>p</i>), dan setelahnya permainan dimulai lagi dari $<i>i</i> + 1 atau $<i>i</i> − 1:</p>
      <div class="eq">${tex(String.raw`p_i = p\,p_{i+1} + q\,p_{i-1}, \qquad p_0 = 0,\; p_N = 1`)}</div>
      <p>Ini adalah persamaan beda, dan solusinya adalah</p>
      <div class="eq">${tex(String.raw`p_i = \begin{cases} \dfrac{i}{N} & p = \tfrac12 \\[2ex] \dfrac{1 - (q/p)^i}{1 - (q/p)^N} & p \neq \tfrac12 \end{cases}`)}</div>
      <p><b>Roulette.</b> Taruhan pada merah menang dengan peluang 18/38 pada roda Amerika (18 kantong merah dari 38). Mulai dengan $${R.i} dan menargetkan $${R.N}, peluang mencapai target adalah ${f(M.P_RED, 3)}, dibandingkan ${f(M.P_FAIR, 2)} untuk koin adil. Keunggulan kecil per taruhan menjadi besar setelah banyak taruhan. Pada gambar, ${M.WALKS.filter(w => w.at(-1) === R.N).length} dari ${R.paths} penjudi mencapai $${R.N}.</p>
      <p>Bahkan permainan adil pun butuh waktu: banyaknya taruhan yang diharapkan adalah <i>i</i>(<i>N</i> − <i>i</i>) = ${M.DUR_FAIR}. Dan melawan lawan dengan uang tak terbatas (<i>N</i> → ∞), penjudi dalam permainan adil bangkrut dengan peluang 1.</p>`,
    cam: { target: [ST.ruin - 1.3, 3.4, 0], az: 0, el: 3, dist: 41 }, lit: 'walks', look: {}, scene: 'ruin',
    fig: "Merah di roulette",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const kn = s => M.kidsN(M.clk(s, 'kids'));
export const PLATES = {
  // kids
  gg: { text: "Kedua anak perempuan: satu dari empat keluarga yang sama mungkin.", facts: () => [['P(GG)', '1/4'], ['P(GG | at least one G)', '1/3'], ['P(GG | elder G)', '1/2']] },
  given1: { text: "Diketahui setidaknya satu perempuan: BB tersingkir, tiga keluarga tersisa, GG salah satunya.", facts: s => { const [a, b] = M.share(kn(s), M.atLeastOne); return [["keluarga yang memenuhinya", `${b}`], ["GG di antaranya", `${a}`], ['exact', '1/3']]; } },
  given2: { text: "Diketahui kakaknya perempuan: hanya GB dan GG yang tersisa.", facts: s => { const [a, b] = M.share(kn(s), M.elderGirl); return [["keluarga yang memenuhinya", `${b}`], ["GG di antaranya", `${a}`], ['exact', '1/2']]; } },
  family: { text: "Satu keluarga yang diundi secara acak, ditandai di kedua panel.", facts: s => [['family', `${kn(s)}`], ['children', M.famWord(M.FAM[M.FAMS[kn(s) - 1]])]] },
  // mosaic
  strips: { text: "Cuaca mempartisi pagi hari: tepat satu dari cerah, hujan, dan salju terjadi.", facts: () => W.names.map((n, i) => [`P(${n})`, `${W.p[i]}`]) },
  late: { text: "Setiap blok merah setinggi P(terlambat | cuaca) dan selebar P(cuaca); luasnya adalah P(terlambat ∩ cuaca).", facts: () => [...W.names.map((n, i) => [`terlambat ∩ ${n}`, f(M.JOINT[i], 3)]), ['P(late)', f(M.P_LATE, 3)]] },
  days: { text: "Pagi hari sebagai titik acak di dalam persegi. Porsi yang jatuh di merah menaksir P(terlambat).", facts: s => { const n = M.daysN(M.clk(s, 'mosaic')); return [['mornings', `${n}`], ['late', `${M.lateSoFar(n)}`], ["terlambat dan salju", `${M.snowLateSoFar(n)}`]]; } },
  // screen
  tp: { text: "Orang sakit yang dites positif: positif benar.", facts: () => [['count', `${M.TP}`], ['P(+ | D)', `${T.sens}`]] },
  fn: { text: "Orang sakit yang terlewat oleh tes: negatif palsu.", facts: () => [['count', `${M.FN}`]] },
  fp: { text: "Orang sehat yang dites positif. Jarang per orang, tetapi orang sehat jumlahnya banyak.", facts: () => [['count', `${M.FP}`], ['P(+ | healthy)', f(1 - T.spec)]] },
  tn: { text: "Orang sehat yang dites negatif.", facts: () => [['count', `${M.TN}`]] },
  // indep
  outcomesTwo: { text: "Dua lemparan koin adil: HH, HT, TH, TT, masing-masing 1/4.", facts: () => [['outcomes', '4']] },
  evA: { text: "A: lemparan pertama muncul kepala.", facts: () => [['P(A)', '1/2'], ['P(A ∩ B)', '1/4'], ['P(A ∩ C)', '1/4']] },
  evB: { text: "B: lemparan kedua muncul kepala.", facts: () => [['P(B)', '1/2'], ['P(B ∩ C)', '1/4']] },
  evC: { text: "C: kedua lemparan sama (HH atau TT). Saling bebas dengan A, dan dengan B, tetapi tidak dengan keduanya sekaligus.", facts: () => [['P(C)', '1/2'], ['P(C | A ∩ B)', '1']] },
  // monty
  doors: { text: "Tiga pintu; di balik satu ada mobil, di balik yang lain ada kambing.", facts: s => { const k = M.gameIdx(M.clk(s, 'monty')), g = M.GAMES[k]; return [['game', `${k + 1}`], ["pembawa acara membuka", `door ${g.open + 1}`]]; } },
  car: { text: "Mobil ditempatkan secara acak: tiap pintu 1/3.", facts: s => [["mobil di balik", `door ${M.GAMES[M.gameIdx(M.clk(s, 'monty'))].car + 1}`]] },
  pick: { text: "Pilihan pertama benar dengan peluang 1/3. Pintu kambing yang dibuka pembawa acara tidak mengubahnya.", facts: s => { const g = M.GAMES[M.gameIdx(M.clk(s, 'monty'))]; return [['pick', `door ${g.pick + 1}`], ["berganti ke", `door ${g.other + 1}`]]; } },
  tally: { text: "Porsi permainan yang dimenangkan dengan bertahan dan dengan berganti, sejauh ini.", facts: s => { const k = M.gameIdx(M.clk(s, 'monty')); return [['games', `${k + 1}`], ["bertahan menang", `${M.winsSoFar(k, 'stayWins')}`], ["berganti menang", `${M.winsSoFar(k, 'switchWins')}`]]; } },
  // ruin
  bounds: { text: `Permainan berakhir di $0 (bangkrut) atau di $${R.N} (target).`, facts: () => [['start', `$${R.i}`], ['goal', `$${R.N}`]] },
  walks: { text: "Kekayaan tiap penjudi, taruhan demi taruhan: naik $1 dengan peluang 18/38, turun $1 jika tidak.", facts: () => [["P(target), merah", f(M.P_RED, 4)], ["P(target), adil", f(M.P_FAIR, 2)], ["mencapai target", `${M.WALKS.filter(w => w.at(-1) === R.N).length} of ${R.paths}`]] },
};
