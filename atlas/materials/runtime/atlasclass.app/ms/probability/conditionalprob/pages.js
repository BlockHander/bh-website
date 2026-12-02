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
    kicker: "Bab 2", title: "Kebarangkalian bersyarat", sub: "mengemas kini apabila kita belajar sesuatu",
    body: `
      <p class="lede">Sebuah kereta berada di sebalik satu daripada tiga pintu dan kambing di sebalik dua yang lain. Anda memilih satu pintu. Hos, yang tahu di mana kereta itu, membuka pintu lain dan menunjukkan seekor kambing. Patutkah anda bertukar?</p>
      <p>Kebanyakan orang berkata ia tidak penting: dua pintu tinggal, jadi mestilah 50–50. Apabila Marilyn vos Savant menjawab dalam ruangan majalah pada 1990 bahawa bertukar menang 2/3 daripada masa, beribu-ribu pembaca menulis untuk mengatakan dia salah. Dia betul.</p>
      <p>Rajah itu memainkan permainan ini berulang kali. Kekal hanya menang apabila pilihan pertama betul, yang berlaku 1/3 daripada masa. Dalam ${MG} permainan ini, kekal menang ${M.winsSoFar(MG - 1, 'stayWins')} dan bertukar menang ${M.winsSoFar(MG - 1, 'switchWins')}.</p>
      <p>Pilihan hos membawa maklumat, dan <b>kebarangkalian bersyarat</b> ialah cara maklumat mengubah kebarangkalian. Bab ini mentakrifkannya, kemudian membina dua alat utamanya, <b>hukum kebarangkalian penuh</b> dan <b>petua Bayes</b>, lalu menggunakannya pada ujian saringan, maksud kebebasan, dan peluang seorang penjudi menjadi muflis.</p>`,
    cam: { target: [ST.monty - 0.6, 2.6, 0], az: -6, el: 5, dist: 39 }, lit: 'tally', look: {}, scene: 'monty',
    fig: "Kekal atau bertukar?",
  },
  {
    kicker: '2.1', title: "Takrifan", sub: "kebarangkalian A, diberi B",
    body: `
      <p class="lede">Jika P(B) > 0, <b>kebarangkalian bersyarat</b> bagi A diberi B ialah</p>
      <div class="eq">${tex(String.raw`P(A \mid B) = \frac{P(A \cap B)}{P(B)}`)}</div>
      <p>Mengetahui bahawa B telah berlaku menyingkirkan setiap kesudahan di luar B. Apa yang tinggal daripada A ialah A ∩ B, dan membahagi dengan P(B) menjadikan kebarangkalian dalam B berjumlah 1 semula. P(· | B) ialah satu fungsi kebarangkalian dengan sendirinya: ia memenuhi ketiga-tiga aksiom.</p>
      <p><b>Dua anak.</b> Sebuah keluarga mempunyai dua anak, masing-masing perempuan atau lelaki dengan kebarangkalian 1/2, secara bebas. Empat kesudahan (sulung, bongsu) BB, BG, GB, GG adalah sama kemungkinan.</p>
      <p>Diberi bahawa <i>sekurang-kurangnya seorang</i> ialah perempuan, tinggal tiga kesudahan (BG, GB, GG), dan</p>
      <div class="eq">${tex(String.raw`P(\text{both girls} \mid \text{at least one girl}) = \frac{1/4}{3/4} = \frac{1}{3}`)}</div>
      <p>Diberi bahawa anak <i>sulung</i> ialah perempuan, hanya GB dan GG yang tinggal, dan jawapannya 1/2. Kedua-dua berita itu kedengaran serupa tetapi ia bersyarat pada peristiwa yang berbeza. Rajah itu melukis keluarga secara rawak dan menyimpan kedua-dua bahagian; ia menetap hampir 1/3 dan 1/2.</p>
      <p><b>Petua pendaraban.</b> Apabila disusun semula, takrifan itu menyatakan P(A ∩ B) = P(B) P(A | B). Bagi lebih banyak peristiwa, P(A<sub>1</sub> ∩ A<sub>2</sub> ∩ A<sub>3</sub>) = P(A<sub>1</sub>) P(A<sub>2</sub> | A<sub>1</sub>) P(A<sub>3</sub> | A<sub>1</sub> ∩ A<sub>2</sub>). Mengambil dua daun as daripada satu pek daun terup: (4/52)(3/51) = 1/221.</p>`,
    cam: { target: [ST.kids, 3.0, 0], az: 0, el: 3, dist: 31 }, lit: 'gg', look: {}, scene: 'kids',
    fig: "Diberi apa?",
  },
  {
    kicker: '2.2', title: "Hukum kebarangkalian penuh", sub: "pecahkan masalah kepada beberapa kes",
    body: `
      <p class="lede">Jika B<sub>1</sub>, …, B<sub><i>n</i></sub> menyekat S (ia saling eksklusif dan salah satunya mesti berlaku), maka sebarang kebarangkalian boleh dicari kes demi kes:</p>
      <div class="eq">${tex(String.raw`P(A) = \sum_{i=1}^n P(A \mid B_i)\, P(B_i)`)}</div>
      <p>Setiap sebutan ialah P(A ∩ B<sub><i>i</i></sub>), bahagian A dalam kes ke-<i>i</i>, dan kes-kes itu tidak bertindih.</p>
      <p><b>Contoh.</b> Pada pagi seorang penumpang, cuaca cerah, hujan atau salji dengan kebarangkalian ${W.p.join(', ')}. Dia lewat dengan kebarangkalian ${W.late.join(', ')} dalam setiap satu.</p>
      ${tbl(['weather', ...W.names], [['P(weather)', ...W.p], ['P(late | weather)', ...W.late], ['P(late ∩ weather)', ...M.JOINT.map(j => f(j, 3))]])}
      <div class="eq">${tex(String.raw`\begin{aligned}P(\text{late}) &= ${W.p.map((p, i) => `(${p})(${W.late[i]})`).join(' + ')} \\ &= ${M.JOINT.map(j => f(j, 3)).join(' + ')} = ${f(M.P_LATE, 3)}\end{aligned}`)}</div>
      <p>Dalam rajah, petak unit dibahagi kepada jalur selebar setiap P(cuaca), dan setiap blok merah setinggi P(lewat | cuaca). Luasnya ialah hasil darabnya, jadi jumlah luas merah ialah P(lewat). Hari-hari jatuh dalam petak secara rawak; bahagian yang jatuh dalam warna merah menghampiri ${f(M.P_LATE, 3)}.</p>
      <p>Pensyaratan ialah cara utama kebarangkalian yang sukar dikira: cari perkara yang tepat untuk disyaratkan, dan setiap kes menjadi mudah.</p>`,
    cam: { target: [ST.mosaic + 0.4, 3.4, 0], az: 0, el: 3, dist: 37 }, lit: 'late', look: {}, scene: 'mosaic',
    fig: "Kes demi kes",
  },
  {
    kicker: '2.3', title: "Petua Bayes", sub: "menukar P(B | A) kepada P(A | B)",
    body: `
      <p class="lede">P(A | B) dan P(B | A) ialah nombor yang berbeza. <b>Petua Bayes</b> menukar satu kepada yang lain:</p>
      <div class="eq">${tex(String.raw`P(A \mid B) = \frac{P(B \mid A)\,P(A)}{P(B)}`)}</div>
      <p>Penyebut biasanya datang daripada hukum kebarangkalian penuh. Pada pagi penumpang yang lewat itu, P(salji | lewat) = ${f(M.JOINT[2], 3)}/${f(M.P_LATE, 3)} = ${f(M.POST[2], 3)}: salji turun hanya pada ${f(100 * W.p[2], 0)}% pagi tetapi pada ${f(100 * M.POST[2], 0)}% pagi yang lewat.</p>
      <p><b>Ujian saringan.</b> ${f(100 * T.prev, 0)}% orang mempunyai sesuatu penyakit. Satu ujian mengesan ${f(100 * T.sens, 0)}% kes (kepekaannya) dan mengesahkan dengan betul ${f(100 * T.spec, 0)}% orang yang sihat (kekhususannya). Seseorang mendapat keputusan positif. Berapakah kemungkinan dia sakit?</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(D \mid +) &= \frac{(${T.sens})(${T.prev})}{(${T.sens})(${T.prev}) + (${f(1 - T.spec)})(${f(1 - T.prev)})} \\ &= \frac{${f(T.sens * T.prev, 4)}}{${f(M.P_POS, 4)}} \approx ${f(M.PPV, 3)}\end{aligned}`)}</div>
      <p>Hanya kira-kira 1 daripada 6. Dalam ${T.people.toLocaleString('en-US')} orang dalam rajah, ${M.SICK} orang sakit dan ${M.TP} daripada mereka positif; tetapi ${M.FP} daripada ${T.people - M.SICK} orang yang sihat pun positif. Yang positif dan sakit: ${M.TP}/${M.TP + M.FP}. Apabila sesuatu keadaan jarang berlaku, positif palsu melebihi positif benar. Mengelirukan P(+ | D) = ${T.sens} dengan P(D | +) dipanggil <b>kekeliruan pendakwa</b> apabila ia berlaku di mahkamah.</p>
      <p><b>Bentuk kebarangkalian relatif.</b> Kebarangkalian relatif posterior = kebarangkalian relatif prior × nisbah kebolehjadian. Kebarangkalian relatif prior ialah 1 : ${Math.round(1 / M.PRIOR_ODDS)}; keputusan positif mempunyai nisbah kebolehjadian ${T.sens}/${f(1 - T.spec)} = ${Math.round(M.LR)}, jadi kebarangkalian relatif menjadi ${Math.round(M.LR)} : ${Math.round(1 / M.PRIOR_ODDS)}, iaitu ${f(M.PPV, 3)}. Keputusan positif kedua pada ujian yang bebas mendarab dengan ${Math.round(M.LR)} sekali lagi: P(D) meningkat kepada ${f(M.PPV2, 3)}.</p>`,
    cam: { target: [ST.screen + 1.6, 1.3, 0], az: 0, el: 3, dist: 48 }, lit: 'tp', look: {}, scene: 'screen',
    fig: "Dua ribu orang",
  },
  {
    kicker: '2.4', title: "Kemerdekaan", sub: "apabila mengetahui B tidak memberitahu apa-apa tentang A",
    body: `
      <p class="lede">Peristiwa A dan B adalah <b>bebas</b> jika P(A ∩ B) = P(A) P(B). Apabila P(B) > 0 ini sama dengan P(A | B) = P(A): mengetahui B tidak mengubah peluang A.</p>
      <p>Kebebasan tidak sama dengan saling eksklusif. Peristiwa saling eksklusif dengan kebarangkalian positif adalah sebergantung yang mungkin: jika satu berlaku, yang lain tidak boleh.</p>
      <p>Jika A dan B bebas, begitu juga A dan B<sup>c</sup>, A<sup>c</sup> dan B, serta A<sup>c</sup> dan B<sup>c</sup>.</p>
      <p><b>Tiga peristiwa</b> bebas hanya jika setiap pasangan bebas <i>dan</i> P(A ∩ B ∩ C) = P(A) P(B) P(C). Pasangan sahaja tidak mencukupi. Lambung syiling adil dua kali. Biar A ialah “yang pertama kepala”, B “yang kedua kepala” dan C “kedua-dua lambungan sama”. Setiap satu mempunyai kebarangkalian 1/2, dan setiap pasangan bertemu hanya dalam HH, dengan kebarangkalian 1/4 = (1/2)(1/2). Jadi peristiwa itu bebas secara berpasangan. Tetapi kesemua tiga berlaku hanya dalam HH:</p>
      <div class="eq">${tex(String.raw`P(A \cap B \cap C) = \tfrac14 \neq \tfrac18 = P(A)\,P(B)\,P(C)`)}</div>
      <p>Mengetahui A dan B bersama-sama menentukan C. Rajah itu menyalakan setiap peristiwa secara bergilir.</p>
      <p><b>Kebebasan bersyarat.</b> A dan B boleh bebas diberi C tetapi tidak secara tak bersyarat, atau sebaliknya. Dua ujian saringan pada orang yang sama sering dimodelkan sebagai bebas <i>diberi</i> sama ada orang itu sakit (itulah keputusan positif kedua dalam 2.3). Tanpa syarat itu ia bersandar: keputusan positif pada satu menjadikan keputusan positif pada yang lain lebih mungkin, kerana ia menjadikan sakit lebih mungkin.</p>`,
    cam: { target: [ST.indep + 1.6, 3.4, 0], az: 0, el: 3, dist: 31 }, lit: 'evC', look: {}, scene: 'indep',
    fig: "Berpasangan tidak mencukupi",
  },
  {
    kicker: '2.5', title: "Masalah Monty Hall", sub: "apa yang pilihan hos beritahu anda",
    body: `
      <p class="lede">Tiga pintu, satu kereta. Anda memilih pintu 1. Hos, yang tahu di mana kereta itu, sentiasa membuka pintu yang tidak anda pilih dengan seekor kambing di sebaliknya, memilih secara rawak jika dia boleh membuka kedua-duanya. Patutkah anda bertukar?</p>
      <p><b>Dengan hukum kebarangkalian penuh,</b> bersyarat pada kedudukan kereta (setiap pintu 1/3):</p>
      ${tbl(["kereta di sebalik", "hos membuka", 'staying', 'switching'], [["pintu 1 (pilihan anda)", "2 atau 3", 'wins', 'loses'], ["pintu 2", '3', 'loses', 'wins'], ["pintu 3", '2', 'loses', 'wins']])}
      <div class="eq">${tex(String.raw`P(\text{win by switching}) = 0 \cdot \tfrac13 + 1 \cdot \tfrac13 + 1 \cdot \tfrac13 = \tfrac23`)}</div>
      <p><b>Dengan petua Bayes,</b> katakan hos membuka pintu 3. Jika kereta di sebalik pintu 1, dia membuka 3 dengan kebarangkalian 1/2; jika di sebalik pintu 2, dia mesti membuka 3. Jadi P(hos membuka 3) = (1/2)(1/3) + (1)(1/3) + 0 = 1/2, dan</p>
      <div class="eq">${tex(String.raw`P(\text{car behind 2} \mid \text{opens 3}) = \frac{1 \cdot \frac13}{\frac12} = \frac23`)}</div>
      <p>Pilihan pertama anda betul dengan kebarangkalian 1/3, dan tiada apa yang hos lakukan mengubahnya, kerana dia sentiasa boleh membuka pintu kambing. Baki 2/3 tertumpu pada satu pintu yang dia biarkan tertutup.</p>
      <p>Jawapannya bergantung pada peraturan. Jika hos membuka pintu secara rawak dan kebetulan menunjukkan kambing, bertukar hanya menang 1/2 daripada masa. Dalam ${MG} permainan dalam rajah, bertukar menang ${M.winsSoFar(MG - 1, 'switchWins')} (${f(M.winsSoFar(MG - 1, 'switchWins') / MG, 3)}).</p>`,
    cam: { target: [ST.monty - 0.6, 2.6, 0], az: 0, el: 3, dist: 38 }, lit: 'pick', look: {}, scene: 'monty',
    fig: "Tiga pintu",
  },
  {
    kicker: '2.6', title: "Analisis langkah pertama: kemuflisan penjudi", sub: "bersyarat pada apa yang berlaku dahulu",
    body: `
      <p class="lede">Seorang penjudi dengan $<i>i</i> bertaruh $1 pada satu masa, menang setiap pertaruhan dengan kebarangkalian <i>p</i>, dan berhenti apabila mencapai $<i>N</i> atau $0. Apakah peluang mencapai $<i>N</i>?</p>
      <p>Namakan ia <i>p</i><sub><i>i</i></sub>. Bersyarat pada pertaruhan pertama: ia dimenangi (kebarangkalian <i>p</i>) atau kalah (<i>q</i> = 1 − <i>p</i>), dan selepas itu permainan bermula semula daripada $<i>i</i> + 1 atau $<i>i</i> − 1:</p>
      <div class="eq">${tex(String.raw`p_i = p\,p_{i+1} + q\,p_{i-1}, \qquad p_0 = 0,\; p_N = 1`)}</div>
      <p>Ini ialah persamaan beza, dan penyelesaiannya ialah</p>
      <div class="eq">${tex(String.raw`p_i = \begin{cases} \dfrac{i}{N} & p = \tfrac12 \\[2ex] \dfrac{1 - (q/p)^i}{1 - (q/p)^N} & p \neq \tfrac12 \end{cases}`)}</div>
      <p><b>Rolet.</b> Pertaruhan pada merah menang dengan kebarangkalian 18/38 pada roda Amerika (18 poket merah daripada 38). Bermula dengan $${R.i} dan menyasarkan $${R.N}, peluang mencapai sasaran ialah ${f(M.P_RED, 3)}, berbanding ${f(M.P_FAIR, 2)} bagi syiling adil. Kelebihan kecil bagi setiap pertaruhan menjadi besar selepas banyak pertaruhan. Dalam rajah, ${M.WALKS.filter(w => w.at(-1) === R.N).length} daripada ${R.paths} penjudi mencapai $${R.N}.</p>
      <p>Malah permainan adil mengambil masa: bilangan pertaruhan yang dijangka ialah <i>i</i>(<i>N</i> − <i>i</i>) = ${M.DUR_FAIR}. Dan terhadap lawan yang mempunyai wang tanpa had (<i>N</i> → ∞), seorang penjudi dalam permainan adil muflis dengan kebarangkalian 1.</p>`,
    cam: { target: [ST.ruin - 1.3, 3.4, 0], az: 0, el: 3, dist: 41 }, lit: 'walks', look: {}, scene: 'ruin',
    fig: "Merah pada rolet",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const kn = s => M.kidsN(M.clk(s, 'kids'));
export const PLATES = {
  // kids
  gg: { text: "Kedua-dua anak perempuan: satu daripada empat keluarga yang sama kemungkinan.", facts: () => [['P(GG)', '1/4'], ['P(GG | at least one G)', '1/3'], ['P(GG | elder G)', '1/2']] },
  given1: { text: "Diberi sekurang-kurangnya seorang perempuan: BB disingkirkan, tiga keluarga tinggal, GG ialah salah satunya.", facts: s => { const [a, b] = M.share(kn(s), M.atLeastOne); return [["keluarga yang memenuhinya", `${b}`], ["GG di antaranya", `${a}`], ['exact', '1/3']]; } },
  given2: { text: "Diberi bahawa anak sulung perempuan: hanya GB dan GG yang tinggal.", facts: s => { const [a, b] = M.share(kn(s), M.elderGirl); return [["keluarga yang memenuhinya", `${b}`], ["GG di antaranya", `${a}`], ['exact', '1/2']]; } },
  family: { text: "Satu keluarga dipilih secara rawak, ditandakan dalam kedua-dua panel.", facts: s => [['family', `${kn(s)}`], ['children', M.famWord(M.FAM[M.FAMS[kn(s) - 1]])]] },
  // mosaic
  strips: { text: "Cuaca menyekat pagi-pagi itu: tepat satu daripada cerah, hujan dan salji berlaku.", facts: () => W.names.map((n, i) => [`P(${n})`, `${W.p[i]}`]) },
  late: { text: "Setiap blok merah setinggi P(lewat | cuaca) dan selebar P(cuaca); luasnya ialah P(lewat ∩ cuaca).", facts: () => [...W.names.map((n, i) => [`lewat ∩ ${n}`, f(M.JOINT[i], 3)]), ['P(late)', f(M.P_LATE, 3)]] },
  days: { text: "Pagi sebagai titik rawak dalam petak. Bahagian yang jatuh dalam warna merah menganggar P(lewat).", facts: s => { const n = M.daysN(M.clk(s, 'mosaic')); return [['mornings', `${n}`], ['late', `${M.lateSoFar(n)}`], ["lewat dan salji", `${M.snowLateSoFar(n)}`]]; } },
  // screen
  tp: { text: "Orang sakit yang positif ujian: positif benar.", facts: () => [['count', `${M.TP}`], ['P(+ | D)', `${T.sens}`]] },
  fn: { text: "Orang sakit yang terlepas oleh ujian: negatif palsu.", facts: () => [['count', `${M.FN}`]] },
  fp: { text: "Orang sihat yang positif ujian. Jarang bagi setiap orang, tetapi orang sihat sangat ramai.", facts: () => [['count', `${M.FP}`], ['P(+ | healthy)', f(1 - T.spec)]] },
  tn: { text: "Orang sihat yang negatif ujian.", facts: () => [['count', `${M.TN}`]] },
  // indep
  outcomesTwo: { text: "Dua lambungan syiling adil: HH, HT, TH, TT, masing-masing 1/4.", facts: () => [['outcomes', '4']] },
  evA: { text: "A: lambungan pertama kepala.", facts: () => [['P(A)', '1/2'], ['P(A ∩ B)', '1/4'], ['P(A ∩ C)', '1/4']] },
  evB: { text: "B: lambungan kedua kepala.", facts: () => [['P(B)', '1/2'], ['P(B ∩ C)', '1/4']] },
  evC: { text: "C: kedua-dua lambungan sama (HH atau TT). Bebas daripada A, dan daripada B, tetapi tidak daripada kedua-duanya bersama.", facts: () => [['P(C)', '1/2'], ['P(C | A ∩ B)', '1']] },
  // monty
  doors: { text: "Tiga pintu; di sebalik satu ada kereta, di sebalik yang lain ada kambing.", facts: s => { const k = M.gameIdx(M.clk(s, 'monty')), g = M.GAMES[k]; return [['game', `${k + 1}`], ["hos membuka", `door ${g.open + 1}`]]; } },
  car: { text: "Kereta diletakkan secara rawak: setiap pintu 1/3.", facts: s => [["kereta di sebalik", `door ${M.GAMES[M.gameIdx(M.clk(s, 'monty'))].car + 1}`]] },
  pick: { text: "Pilihan pertama betul dengan kebarangkalian 1/3. Pintu kambing hos tidak mengubahnya.", facts: s => { const g = M.GAMES[M.gameIdx(M.clk(s, 'monty'))]; return [['pick', `door ${g.pick + 1}`], ["bertukar kepada", `door ${g.other + 1}`]]; } },
  tally: { text: "Bahagian permainan yang dimenangi dengan kekal dan dengan bertukar, setakat ini.", facts: s => { const k = M.gameIdx(M.clk(s, 'monty')); return [['games', `${k + 1}`], ["kekal menang", `${M.winsSoFar(k, 'stayWins')}`], ["bertukar menang", `${M.winsSoFar(k, 'switchWins')}`]]; } },
  // ruin
  bounds: { text: `Permainan tamat pada $0 (muflis) atau pada $${R.N} (sasaran).`, facts: () => [['start', `$${R.i}`], ['goal', `$${R.N}`]] },
  walks: { text: "Kekayaan setiap penjudi, pertaruhan demi pertaruhan: naik $1 dengan kebarangkalian 18/38, turun $1 jika tidak.", facts: () => [["P(sasaran), merah", f(M.P_RED, 4)], ["P(sasaran), adil", f(M.P_FAIR, 2)], ["mencapai sasaran", `${M.WALKS.filter(w => w.at(-1) === R.N).length} of ${R.paths}`]] },
};
