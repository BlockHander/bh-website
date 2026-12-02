// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';
import { tex } from '../engine/tex.js';

const f = M.f;
const jump = s => M.jumpAt(M.U(s, 'third'));
const sprintT = s => M.sprintT(M.U(s, 'sprint'));
const SHOE_LABEL = `pemain ${M.SHOE.m} kg`;
const shotT = s => M.S_T * M.smooth(0.08, 0.74, M.U(s, 'flight'));

export const PAGES = [
  {
    kicker: "Bab 11", title: "Gaya dalam olahraga", sub: "skalar dan vektor; jarak dan perpindahan",
    body: `
      <p class="lede">Setiap gerakan dalam olahraga adalah tubuh atau benda yang didorong dan ditarik. Biomekanika menggambarkan gerak itu dengan beberapa besaran, dan hal pertama yang perlu diketahui tentang tiap besaran adalah apakah ia punya arah.</p>
      <ul>
        <li><b>Skalar</b> hanya punya besar: jarak, laju, massa, waktu, energi.</li>
        <li><b>Vektor</b> punya besar dan arah: perpindahan, kecepatan, percepatan, gaya, momentum. Ia digambar sebagai panah.</li>
      </ul>
      <p><b>Jarak</b> adalah panjang lintasan yang ditempuh. <b>Perpindahan</b> adalah perubahan posisi dalam garis lurus, dari awal sampai akhir, beserta arahnya.</p>
      <p>Pada gambar, seorang pemain sayap (dilihat dari atas, hipotetis) berlari ${M.LEGS[0][0]} m ke timur, ${M.LEGS[1][1]} m ke utara, dan ${-M.LEGS[2][0]} m ke barat dalam ${M.RUN_S} s. Jaraknya ${M.LEG_LEN.join(' + ')} = ${M.DIST} m, tetapi ruas timur dan barat saling meniadakan, jadi perpindahannya ${M.DISP} m ke utara.</p>
      <div class="eq">${tex(String.raw`\text{speed} = \frac{\text{distance}}{\text{time}} = \frac{${M.DIST}}{${M.RUN_S}} = ${f(M.SPEED_AVG, 1)}\ \text{m/s} \qquad \text{velocity} = \frac{\text{displacement}}{\text{time}} = \frac{${M.DISP}}{${M.RUN_S}} = ${f(M.VEL_AVG, 1)}\ \text{m/s north}`)}</div>
      <p>Satu putaran lintasan ${M.LAP} m adalah jarak ${M.LAP} m dan perpindahan nol, jadi kecepatan rata-rata selama putaran itu nol secepat apa pun ia dilari. Vektor dijumlahkan ujung ke pangkal: panah perpindahan merah adalah jumlah dari ketiga panah ruas.</p>`,
    cam: { target: [ST.vectors - 1.9, 4.2, 0], az: -6, el: 8, dist: 50 }, lit: 'displacement', look: {}, scene: 'vectors',
    fig: "Jarak dan perpindahan",
  },
  {
    kicker: "B.2.1 · IB SEHS", title: "Perpindahan, kecepatan, percepatan: lari 100 m", sub: "catatan antar-10 m, grafik kecepatan–waktu, dan kapan sprinter berhenti berakselerasi",
    body: `
      <p class="lede">Lomba 100 m adalah pelajaran lengkap tentang kinematika. Sprinter mulai dari diam, berakselerasi keras, dan menghabiskan separuh kedua lomba dengan laju hampir konstan.</p>
      <p><b>Kecepatan</b> adalah laju perubahan perpindahan; <b>percepatan</b> adalah laju perubahan kecepatan (m/s²). Pada grafik kecepatan–waktu, gradiennya adalah percepatan dan luas di bawah garisnya adalah perpindahan.</p>
      <p>Gambar memodelkan seorang sprinter elite hipotetis dengan kurva sprint eksponensial standar, laju maksimum ${M.SPRINT.vmax} m/s. Waktu untuk tiap 10 m, dihitung dari model itu:</p>
      ${tbl(['to', "waktu (s)", "waktu per 10 m (s)", "laju rata-rata (m/s)"], M.SPLITS.map(s => [`${s.x} m`, f(s.t, 2), f(s.split, 2), f(s.vbar, 2)]))}
      <p>10 m pertama memakan ${f(M.SPLITS[0].split, 2)} s; tiap 10 m berikutnya lebih singkat, sampai catatannya mantap di sekitar ${f(M.SPLITS[9].split, 2)} s. Tambahkan waktu reaksi ${M.SPRINT.react} s pada ${f(M.T100, 2)} s berlari dan waktu sejak tembakan adalah ${f(M.TIME100, 2)} s.</p>
      <p>Percepatan terbesar ada di awal (${f(M.A0, 1)} m/s² di sini), itulah sebabnya fase dorong dari balok start sangat penting; pada sekitar 50–60 m ia hampir nol. Sprinter sungguhan lalu sedikit <i>melambat</i> mendekati akhir, dan pemenangnya sering kali yang paling sedikit melambat.</p>`,
    cam: { target: [ST.sprint, 4.4, 0], az: -6, el: 8, dist: 62 }, lit: 'velocity', look: {}, scene: 'sprint',
    fig: "Sprint 100 m",
  },
  {
    kicker: "B.2.1 · IB SEHS", title: "Hukum pertama dan kedua Newton", sub: "inersia; F = ma di awal sprint",
    body: `
      <p class="lede">Hukum Newton menghubungkan gaya dan gerak. Dua hukum pertama menyatakan kapan kecepatan atlet berubah, dan seberapa besar.</p>
      <p><b>Hukum pertama (kelembaman).</b> Benda tetap diam, atau bergerak dengan kecepatan konstan dalam garis lurus, kecuali ada gaya tak seimbang (gaya total) yang bekerja padanya. Bola di titik penalti tetap di sana sampai ditendang; sprinter pada kecepatan puncak tidak butuh gaya total ke depan untuk terus melaju, hanya cukup untuk mengimbangi hambatan.</p>
      <p><b>Hukum kedua.</b> Percepatan suatu benda sebanding dengan gaya total padanya dan searah dengannya:</p>
      <div class="eq">${tex(String.raw`F_{\text{net}} = ma`)}</div>
      <p>Gambar adalah diagram benda bebas sprinter yang meninggalkan balok start. Berat (${f(M.W_SPRINT)} N) dan gaya normal dari lintasan saling mengimbangi secara vertikal, jadi tidak ada percepatan vertikal. Secara horizontal, gesekan dari lintasan pada sepatu pakunya tidak seimbang. Dengan massa ${M.SPRINT.m} kg dan percepatan awal model sebesar ${f(M.A0, 2)} m/s²:</p>
      <div class="eq">${tex(String.raw`F = ma = ${M.SPRINT.m} \times ${f(M.A0, 2)} = ${f(M.F_START)}\ \text{N}`)}</div>
      <p>Saat ia makin cepat, gaya total turun: ${f(M.F_1S)} N setelah ${M.T_1S} s, ${f(M.F_4S)} N setelah ${M.T_4S} s. Kecepatannya (biru) terus naik, tetapi makin lambat. Atlet yang lebih berat butuh gaya lebih besar untuk percepatan yang sama: itulah kelembaman, yang diukur dengan massa.</p>`,
    cam: { target: [ST.newton - 3.4, 3.4, 0], az: -6, el: 8, dist: 46 }, lit: 'netforce', look: {}, scene: 'newton',
    fig: "Diagram benda bebas pada start sprint",
  },
  {
    kicker: "B.2.1 · IB SEHS", title: "Hukum ketiga Newton dan gaya reaksi tanah", sub: "aksi dan reaksi dalam lompatan",
    body: `
      <p class="lede">Atlet hanya bisa berakselerasi dengan mendorong sesuatu yang mendorong balik. Yang mendorong balik biasanya tanah.</p>
      <p><b>Hukum ketiga.</b> Ketika benda A mengerjakan gaya pada benda B, B mengerjakan gaya yang sama besar dan berlawanan arah pada A. Kedua gaya bekerja pada benda yang <i>berbeda</i>, jadi keduanya tidak pernah saling meniadakan.</p>
      <p>Pada gambar, pelompat mendorong tanah ke bawah (biru); tanah mendorongnya ke atas dengan gaya yang sama, yaitu <b>gaya reaksi tanah (GRF)</b> (merah). Saat berdiri diam, GRF sama dengan beratnya, ${f(M.J_W)} N, dan gaya totalnya nol.</p>
      <p>Untuk melompat ia mendorong lebih keras. Dengan GRF rata-rata hipotetis ${M.JUMP.F} N selama ${M.JUMP.push} s:</p>
      <div class="eq">${tex(String.raw`F_{\text{net}} = ${M.JUMP.F} - ${f(M.J_W)} = ${f(M.J_NET)}\ \text{N} \qquad a = \frac{${f(M.J_NET)}}{${M.JUMP.m}} = ${f(M.J_A, 2)}\ \text{m/s}^2`)}</div>
      <div class="eq">${tex(String.raw`v = at = ${f(M.J_A, 2)} \times ${M.JUMP.push} = ${f(M.J_V, 2)}\ \text{m/s} \qquad h = \frac{v^2}{2g} = ${f(M.J_H, 2)}\ \text{m}`)}</div>
      <p>Bumi juga merasakan dorongannya, tetapi massanya begitu besar sehingga percepatannya terlalu kecil untuk diukur. Hukum yang sama menggerakkan perenang (mendorong air ke belakang), pendayung (dayung pada air), dan sprinter (mendorong lintasan ke belakang dan ke bawah, yang mendorongnya ke depan dan ke atas).</p>`,
    cam: { target: [ST.third - 0.4, 4.0, 0], az: -8, el: 8, dist: 40 }, lit: 'grf', look: {}, scene: 'third',
    fig: "Aksi dan reaksi dalam lompatan",
  },
  {
    kicker: "B.2.1 · IB SEHS", title: "Momentum dan impuls", sub: "pendaratan lunak, pendaratan kaku, dan tekel",
    body: `
      <p class="lede">Momentum adalah massa yang bergerak, dan mengubahnya membutuhkan gaya yang bekerja selama beberapa waktu. Lamanya waktu itu menentukan seberapa besar gaya yang diperlukan.</p>
      <div class="eq">${tex(String.raw`p = mv \qquad \text{impulse} = F\,\Delta t = \Delta p`)}</div>
      <p><b>Momentum</b> (kg m/s) adalah vektor. <b>Impuls</b> (N s) adalah luas di bawah grafik gaya–waktu dan sama dengan perubahan momentum.</p>
      <p><b>Mendarat.</b> Atlet ${M.DROP.m} kg melangkah turun dari kotak setinggi ${M.DROP.h} m dan mendarat dengan ${f(M.L_V, 2)} m/s, dengan momentum ${f(M.L_P)} kg m/s yang harus dihilangkan. Impulsnya sama bagaimanapun ia mendarat, tetapi gayanya tidak:</p>
      ${tbl(['landing', "waktu untuk berhenti", "gaya tambahan rata-rata"], [["kaku, kaki lurus", `${M.DROP.stiff} s`, `${f(M.F_STIFF)} N`], ["lunak, lutut dan pinggul menekuk", `${M.DROP.soft} s`, `${f(M.F_SOFT)} N`]])}
      <p>Pada gambar, kedua kurva gaya–waktu melingkupi luas yang sama; menekuk sendi menyebarkannya selama ${f(M.DROP.soft / M.DROP.stiff, 2)} kali lebih lama, sehingga gayanya ${f(M.DROP.soft / M.DROP.stiff, 2)} kali lebih kecil. Gagasan yang sama menjelaskan matras pendaratan, sarung tangan berbantalan, dan "mengalah" dengan tangan saat menangkap bola. (Gaya-gaya ini ditambahkan di atas berat badan.)</p>
      <p><b>Tekel.</b> Dalam tumbukan, momentum total kekal. Penyerang ${M.TACKLE.m1} kg yang berlari ${M.TACKLE.v1} m/s bertemu bek ${M.TACKLE.m2} kg yang berlari ${-M.TACKLE.v2} m/s dari arah berlawanan, dan keduanya bergerak bersama:</p>
      <div class="eq">${tex(String.raw`v = \frac{${M.TACKLE.m1}\times${M.TACKLE.v1} + ${M.TACKLE.m2}\times(${M.TACKLE.v2})}{${M.TACKLE.m1}+${M.TACKLE.m2}} = \frac{${M.T_P1} - ${-M.T_P2}}{${M.TACKLE.m1 + M.TACKLE.m2}} = ${f(M.T_V, 2)}\ \text{m/s}`)}</div>
      <p>Pasangan itu terus bergerak ke arah penyerang: pihak dengan momentum lebih besar memenangkan tumbukan.</p>`,
    cam: { target: [ST.landing, 5.6, 0], az: -6, el: 8, dist: 62 }, lit: 'soft', look: {}, scene: 'landing',
    fig: "Impuls yang sama, dua pendaratan",
  },
  {
    kicker: "B.2.1 · IB SEHS", title: "Gerak parabola", sub: "lintasan tolak peluru",
    body: `
      <p class="lede">Begitu peluru meninggalkan tangan, atlet tidak bisa lagi mengubah lintasannya. Gravitasi saja (hambatan udara kecil untuk peluru yang berat) yang menentukan di mana ia mendarat.</p>
      <p>Perlakukan kecepatan lepas sebagai dua bagian yang saling bebas:</p>
      <ul>
        <li><b>Horizontal</b>: tidak ada gaya horizontal, jadi kecepatan horizontal tetap konstan (hukum pertama). Titik-titik pada gambar, pada selang waktu yang sama, berjarak sama secara mendatar.</li>
        <li><b>Vertikal</b>: gravitasi mempercepat peluru ke bawah sebesar ${M.G} m/s² sepanjang lintasan (hukum kedua), jadi ia melambat saat naik, berhenti naik di puncak, dan makin cepat saat turun.</li>
      </ul>
      <p>Lemparan hipotetis dengan ${M.SHOT.v} m/s dan ${M.SHOT.deg}°, dilepas dari ketinggian ${M.SHOT.h} m:</p>
      <div class="eq">${tex(String.raw`v_x = ${M.SHOT.v}\cos${M.SHOT.deg}^\circ = ${f(M.S_VX, 2)}\ \text{m/s} \qquad v_y = ${M.SHOT.v}\sin${M.SHOT.deg}^\circ = ${f(M.S_VY, 2)}\ \text{m/s}`)}</div>
      <p>Peluru naik selama ${f(M.S_VY, 2)} / ${M.G} = ${f(M.S_TUP, 2)} s sampai puncak ${f(M.S_TOP, 2)} m, dan mendarat setelah ${f(M.S_T, 2)} s seluruhnya (menyelesaikan ${M.SHOT.h} + ${f(M.S_VY, 2)}<i>t</i> − ½ × ${M.G}<i>t</i>² = 0). Jangkauannya adalah laju horizontal dikali waktu terbang:</p>
      <div class="eq">${tex(String.raw`R = v_x\,t = ${f(M.S_VX, 2)} \times ${f(M.S_T, 2)} = ${f(M.S_R, 2)}\ \text{m}`)}</div>
      <p>Lintasannya berupa <b>parabola</b>. Pusat massa pelompat jauh, bola yang dilempar atau ditendang, dan penyelam semuanya mengikutinya, selama hambatan udara kecil.</p>`,
    cam: { target: [ST.flight, 3.0, 0], az: -6, el: 6, dist: 58 }, lit: 'gravity', look: {}, scene: 'flight',
    fig: "Lintasan sebuah peluru",
  },
  {
    kicker: "B.2.1 · IB SEHS", title: "Kecepatan, sudut, dan tinggi pelepasan", sub: "apa yang menentukan sejauh apa proyektil melaju",
    body: `
      <p class="lede">Tiga hal pada saat lepas menentukan jangkauan proyektil: lajunya, sudutnya, dan ketinggiannya. Laju paling berpengaruh.</p>
      <p>Mengubah satu faktor pada satu waktu dari lemparan di halaman sebelumnya (${M.SHOT.v} m/s, ${M.SHOT.deg}°, ${M.SHOT.h} m):</p>
      ${tbl(['release', "laju (m/s)", 'angle', "tinggi (m)", "jangkauan (m)"], M.CASES.map(c => [c.name, f(c.v, 1), `${c.deg}°`, f(c.h, 1), f(c.R, 2)]))}
      <ul>
        <li><b>Laju</b>: jangkauan bertambah kira-kira dengan kuadrat laju, jadi tambahan 1 m/s menambah ${f(M.CASES[1].R - M.CASES[0].R, 2)} m. Inilah sebabnya pelempar melatih daya.</li>
        <li><b>Sudut</b>: jika dilepas dan mendarat pada ketinggian yang sama, sudut terbaik adalah 45°. Jika dilepas di atas titik mendarat, sudut terbaik <i>kurang</i> dari 45°: untuk lemparan ini ${f(M.S_OPT, 1)}°, menghasilkan ${f(M.S_OPT_R, 2)} m. Dalam praktik, penolak peluru melepas di dekat 37°, karena mereka bisa mendorong lebih cepat pada sudut yang lebih landai.</li>
        <li><b>Ketinggian</b>: pelepasan yang lebih tinggi memperpanjang waktu terbang; pelempar yang tinggi mendapat sedikit keuntungan.</li>
      </ul>
      <p>Pelompat jauh tinggal landas sekitar 18–22°, jauh di bawah 45°: pada kecepatan tinggal landas (di sini hipotetis ${M.LONG.v} m/s) mereka tidak bisa menghasilkan banyak kecepatan vertikal dalam singkatnya kontak kaki, jadi mereka mempertahankan kecepatan horizontal. Dengan tinggal landas ${M.LONG.deg}° dan pendaratan datar, pusat massa menempuh ${f(M.LONG_R, 2)} m di udara; lompatan yang diukur menambahkan jarak di depan papan tumpu dan di belakang titik mendarat.</p>`,
    cam: { target: [ST.release, 4.0, 0], az: -6, el: 6, dist: 58 }, lit: 'angle', look: {}, scene: 'release',
    fig: "Jangkauan terhadap sudut pelepasan",
  },
  {
    kicker: "B.2.1 · IB SEHS", title: "Pusat massa", sub: "titik keseimbangan; Fosbury flop",
    body: `
      <p class="lede">Pusat massa adalah titik di mana seluruh massa suatu benda dapat dianggap terkonsentrasi. Gravitasi bekerja melaluinya, dan saat melayang ia mengikuti parabola apa pun yang dilakukan anggota badan.</p>
      <p>Saat berdiri tegak, pusat massa seseorang kira-kira setinggi pinggul, sekitar 55% dari tinggi badan, tepat di depan tulang kelangkang. Ia bergerak setiap kali bentuk tubuh berubah, dan bisa berada <i>di luar</i> tubuh, seperti pada posisi menekuk (pike) atau melengkung. Massa tiap segmen, sebagai bagian dari massa tubuh (perkiraan), adalah:</p>
      ${tbl(['segment', "bagian dari massa tubuh"], M.SEG.map(([n, x]) => [n, `${Math.round(100 * x)}%`]))}
      <p><b>Fosbury flop.</b> Pelompat tinggi melewati mistar dengan kepala lebih dulu, punggung menghadap mistar, lalu melengkung. Kepala, lengan, dan kaki menggantung di bawah mistar di kedua sisi, jadi pusat massa bisa lewat <i>di bawah</i> mistar sementara setiap bagian tubuh melewatinya. Pada gambar, dengan memodelkan tubuh yang melengkung sebagai busur, pusat massa berada ${f(M.COM_BELOW * 100)} cm di bawah mistar ${M.FLOP.bar} m saat melintas. Pelompat melewati mistar yang lebih tinggi daripada yang pernah dicapai pusat massanya.</p>
      <p><b>Kestabilan.</b> Benda lebih stabil ketika pusat massanya rendah dan berada di atas bidang tumpu yang lebar: pegulat berjongkok dan melebarkan kuda-kuda; sprinter pada posisi siap menaruh pusat massa jauh ke depan, dekat tepi bidang tumpu, agar jatuh ke depan menjadi lari.</p>`,
    cam: { target: [ST.com - 2, 3.4, 0], az: -14, el: 10, dist: 44 }, lit: 'center', look: {}, scene: 'com',
    fig: "Pusat massa di bawah mistar",
  },
  {
    kicker: "B.2.1 · IB SEHS HL", title: "Tumbukan dan koefisien restitusi", sub: "seberapa lenting sebuah bola, dan mengapa itu penting",
    body: `
      <p class="lede">Ketika bola mengenai tanah, raket, atau pemukul, sebagian energi kinetiknya hilang sebagai panas, bunyi, dan deformasi. Koefisien restitusi, <i>e</i>, mengukur seberapa banyak pantulan yang tersisa.</p>
      <div class="eq">${tex(String.raw`e = \frac{\text{relative speed of separation}}{\text{relative speed of approach}} \qquad \text{dropped on a fixed surface: } e = \sqrt{\frac{h_{\text{bounce}}}{h_{\text{drop}}}}`)}</div>
      <p><i>e</i> berkisar dari 0 (tak lenting sempurna: benda menempel, seperti pada tekel) sampai 1 (lenting sempurna: tidak ada energi hilang). Aturan tenis menguji bola dengan menjatuhkannya ${M.ITF.drop} cm ke beton; bola harus memantul antara ${M.ITF.lo} dan ${M.ITF.hi} cm, yaitu <i>e</i> antara ${f(M.E_LO, 2)} dan ${f(M.E_HI, 2)}. Bola pada gambar memantul ${M.BALL.bounce} cm:</p>
      <div class="eq">${tex(String.raw`e = \sqrt{\frac{${M.BALL.bounce}}{${M.BALL.drop}}} = ${f(M.E_BALL, 2)} \qquad v_{\text{in}} = ${f(M.V_IN, 2)}\ \text{m/s} \rightarrow v_{\text{out}} = ${f(M.V_OUT, 2)}\ \text{m/s}`)}</div>
      <p>Setiap pantulan mencapai <i>e</i>² = ${f(M.E_BALL ** 2, 2)} dari tinggi sebelumnya: ${M.BALL.drop}, lalu ${[1, 2, 3].map(n => f(M.heightN(n))).join(', ')} cm.</p>
      <p><i>e</i> bergantung pada kedua permukaan, kecepatan tumbukan, dan suhu. Bola skuas dihangatkan sebelum bermain karena bola yang dingin hampir tidak memantul; lapangan tanah liat memberi pantulan yang lebih lambat dan lebih tinggi daripada rumput; dan senar raket, "sweet spot" pemukul, serta inti bola golf semuanya dirancang berdasarkan seberapa banyak energi yang dikembalikan.</p>`,
    cam: { target: [ST.bounce - 0.5, 2.6, 0], az: -6, el: 6, dist: 58 }, lit: 'tennis', look: {}, scene: 'bounce',
    fig: "Pantulan bola tenis",
  },
  {
    kicker: "B.2.1 · IB SEHS HL", title: "Gaya gesek", sub: "statis dan kinetik; cengkeraman dan gelincir",
    body: `
      <p class="lede">Gesekan adalah gaya antara dua permukaan yang melawan gerak saling menggeser. Atlet membutuhkannya untuk bertolak, dan kadang menginginkannya sekecil mungkin.</p>
      <p>Gesekan statis menyamai gaya apa pun yang mencoba menggeser permukaan, sampai suatu batas; begitu keduanya meluncur, gesekan kinetik kira-kira konstan dan sedikit lebih kecil:</p>
      <div class="eq">${tex(String.raw`F_{\text{static}} \le \mu_s R \qquad F_{\text{kinetic}} = \mu_k R`)}</div>
      <p>dengan <i>R</i> adalah gaya normal dan μ koefisien gesekan untuk kedua permukaan. Pada gambar, seorang atlet mendorong kereta latihan ${M.SLED.m} kg (koefisien hipotetis μ<sub>s</sub> = ${M.SLED.us}, μ<sub>k</sub> = ${M.SLED.uk}). <i>R</i> = ${M.SLED.m} × ${M.G} = ${f(M.SLED_R)} N, jadi:</p>
      <ul>
        <li>Kereta tidak bergerak sampai dorongan mencapai μ<sub>s</sub><i>R</i> = ${f(M.F_SMAX)} N: gesekan statis naik bersama dorongan.</li>
        <li>Begitu meluncur, gesekan turun menjadi μ<sub>k</sub><i>R</i> = ${f(M.F_K)} N. Untuk menjaganya bergerak dengan kecepatan konstan ia hanya butuh dorongan sebesar itu (hukum pertama: tanpa gaya total, tanpa percepatan).</li>
      </ul>
      <p>Gesekan bergantung pada permukaan dan seberapa kuat keduanya ditekan, bukan pada luas kontak. Olahraga membentuknya ke dua arah: sepatu paku, stud, kapur, dan sol karet menaikkan μ untuk cengkeraman (${SHOE_LABEL} di lapangan kering dengan μ<sub>s</sub> = ${M.SHOE.us} bisa mendorong ke samping sampai ${f(M.SHOE_F)} N sebelum tergelincir), sedangkan ski diberi lilin, es curling disapu, dan seluncur bobsleigh dipoles untuk menurunkannya.</p>`,
    cam: { target: [ST.friction, 3.6, 0], az: -6, el: 8, dist: 56 }, lit: 'fric', look: {}, scene: 'friction',
    fig: "Gesekan pada kereta luncur",
  },
  {
    kicker: "B.2.1 · IB SEHS HL", title: "Usaha, energi, dan daya", sub: "dari mana energi lompatan berasal",
    body: `
      <p class="lede">Usaha dilakukan ketika gaya menggerakkan sesuatu searah dengannya; daya adalah seberapa cepat usaha dilakukan. Olahraga eksplosif adalah soal daya.</p>
      <div class="eq">${tex(String.raw`W = Fd \qquad E_k = \tfrac12 mv^2 \qquad E_p = mgh \qquad P = \frac{W}{t} = Fv`)}</div>
      <p>Ambil lompat jongkok dari halaman hukum ketiga: ${M.JUMP.m} kg, gaya reaksi tanah ${M.JUMP.F} N selama ${M.JUMP.push} s. Pinggul naik ${f(M.J_D, 3)} m selama dorongan, jadi:</p>
      <div class="eq">${tex(String.raw`W = ${M.JUMP.F} \times ${f(M.J_D, 3)} = ${f(M.W_PUSH)}\ \text{J} = \underbrace{${f(M.KE_TO)}\ \text{J}}_{E_k\ \text{at take-off}} + \underbrace{${f(M.PE_PUSH)}\ \text{J}}_{E_p\ \text{gained in the push}}`)}</div>
      <p>Di udara energi kinetik berubah menjadi energi potensial, menaikkannya ${f(M.J_H, 2)} m lagi. Daya rata-rata dorongan adalah ${f(M.W_PUSH)} J / ${M.JUMP.push} s = ${f(M.P_AVG)} W, dan saat tinggal landas (<i>Fv</i>) mencapai ${f(M.P_PEAK)} W. Usaha yang sama dalam separuh waktu akan menggandakan daya: inilah sebabnya latihan pliometrik dan angkat besi Olimpiade bertujuan menerapkan gaya dengan <i>cepat</i>.</p>
      <p>Energi kekal tetapi berubah bentuk. Pelompat galah berlari masuk dengan sekitar ${M.VAULT.v} m/s; jika semua energi kinetik itu menjadi ketinggian, ia akan mengangkat pusat massa ${f(M.VAULT_H, 1)} m (v²/2g). Tambahkan ketinggian pusat massa saat tinggal landas dan dorongan dari ujung atas galah, dan inilah sebabnya pelompat galah melewati sekitar 6 m.</p>`,
    cam: { target: [ST.work, 3.6, 0], az: -6, el: 8, dist: 46 }, lit: 'workdone', look: {}, scene: 'work',
    fig: "Energi dalam lompatan",
  },
  {
    kicker: "B.2.2 · IB SEHS", title: "Mekanika fluida: hambatan", sub: "udara dan air menghambat gerak, makin besar seiring kecepatan",
    body: `
      <p class="lede">Udara dan air adalah fluida, dan benda apa pun yang bergerak melaluinya akan dihambat. Hambatan itu, yaitu gaya hambat (drag), adalah gaya utama yang harus dilawan pesepeda, perenang, atau pemain ski saat melaju cepat.</p>
      <p>Gaya hambat bekerja berlawanan dengan arah gerak. Gaya ini muncul dalam tiga bentuk:</p>
      <ul>
        <li><b>Hambatan permukaan (kulit)</b>: fluida bergesekan sepanjang permukaan; dikurangi oleh pakaian yang licin, kulit yang dicukur, dan topi renang.</li>
        <li><b>Hambatan bentuk (tekanan)</b>: jejak bertekanan rendah di belakang tubuh; dikurangi oleh bentuk yang <b>aerodinamis</b> dan luas penampang depan yang kecil.</li>
        <li><b>Hambatan gelombang</b>: dalam renang, energi yang terpakai untuk membuat gelombang di permukaan; dikurangi dengan berenang lebih dalam setelah start atau putaran.</li>
      </ul>
      <div class="eq">${tex(String.raw`F_D = \tfrac12 \rho v^2 C_D A`)}</div>
      <p>ρ adalah massa jenis fluida (udara ${M.RHO} kg/m³; air sekitar 800 kali lebih besar), <i>v</i> kelajuan relatif terhadap fluida, <i>C</i><sub>D</sub> koefisien hambat (bentuk), dan <i>A</i> luas penampang depan. Gaya hambat tumbuh sebanding dengan <b>kuadrat</b> kelajuan. Untuk seorang pesepeda hipotetis pada ${M.V_RIDE} m/s:</p>
      ${tbl(['position', "C<sub>D</sub>A (m²)", "hambatan (N)", "daya terhadap hambatan (W)"], [['upright', M.CDA.upright, f(M.D_UP, 1), f(M.P_UP)], ['tucked', M.CDA.tuck, f(M.D_TUCK, 1), f(M.P_TUCK)]])}
      <p>Daya yang dibutuhkan adalah gaya hambat × kelajuan, sehingga tumbuh sebanding dengan <b>pangkat tiga</b> kelajuan. Posisi membungkuk menghemat ${f(M.P_UP - M.P_TUCK)} W di sini, itulah sebabnya pembalap membungkuk, memakai pakaian ketat khusus, dan berkelompok: <b>drafting</b> di belakang pembalap lain memotong gaya hambat secara tajam.</p>
`,
    cam: { target: [ST.drag + 0.5, 3.0, 0], az: -6, el: 8, dist: 66 }, lit: 'dragf', look: {}, scene: 'drag',
    fig: "Hambatan pada pesepeda",
  },
  {
    kicker: "B.2.2 · IB SEHS HL", title: "Daya apung, gaya angkat, dan efek Magnus", sub: "mengapung, terbang, dan membelokkan bola",
    body: `
      <p class="lede">Fluida juga bisa mendorong benda ke samping dan ke atas. Begitulah perenang mengapung, cakram meluncur, dan bola berputar membelok.</p>
      <p><b>Gaya apung.</b> Benda di dalam fluida didorong ke atas dengan gaya yang sama dengan berat fluida yang dipindahkannya (prinsip Archimedes). Paru-paru yang penuh udara membuat perenang mengapung lebih tinggi. Gaya apung bekerja melalui <b>pusat apung</b> (di dada), sedangkan berat bekerja melalui pusat massa (dekat pinggul), sehingga kaki cenderung tenggelam dan tubuh berputar: salah satu alasan perlunya tendangan kaki yang kuat.</p>
      <p><b>Gaya angkat</b> bekerja tegak lurus terhadap aliran. Cakram atau lembing yang dipegang pada <b>sudut serang</b> membelokkan udara ke bawah dan terdorong ke atas (hukum ketiga), sehingga lintasannya lebih panjang; pelompat ski membentangkan tubuh membentuk huruf V karena alasan yang sama. Gaya angkat memiliki bentuk yang sama dengan gaya hambat, ½ρ<i>v</i>²<i>C</i><sub>L</sub><i>A</i>.</p>
      <p><b>Efek Magnus.</b> Bola yang berputar menyeret udara di sekitarnya, sehingga aliran yang meninggalkan bola dibelokkan ke satu sisi dan bola terdorong ke sisi lainnya (hukum ketiga). Bola terdorong ke sisi tempat permukaannya bergerak searah dengan udara yang mengalir di dekatnya. Putaran ke depan (topspin) membuat bola tenis jatuh menukik; putaran ke belakang (backspin) membuat bola golf melambung; putaran ke samping (sidespin) membelokkan tendangan bebas.</p>
      <p>Pada gambar (dilihat dari atas, angka hipotetis) sebuah bola ${M.KICK.m} kg ditendang dengan kelajuan ${M.KICK.v} m/s dengan putaran samping. Dengan <i>C</i><sub>L</sub> = ${M.KICK.cl}:</p>
      <div class="eq">${tex(String.raw`F = \tfrac12 \rho C_L A v^2 = \tfrac12 \times ${M.RHO} \times ${M.KICK.cl} \times ${f(M.K_A, 4)} \times ${M.KICK.v}^2 = ${f(M.K_F, 2)}\ \text{N} \qquad a = \frac{F}{m} = ${f(M.K_ACC, 1)}\ \text{m/s}^2`)}</div>
      <p>Selama ${f(M.K_T, 1)} s yang dibutuhkan bola untuk menempuh ${M.KICK.dist} m, bola membelok sejauh ½<i>at</i>² = ${f(M.K_BEND, 1)} m: ditendang melebar dari pagar betis, bola melengkung kembali ke sasaran, padahal tanpa putaran bola itu akan meleset.</p>
`,
    cam: { target: [ST.magnus - 0.5, 4.4, 0], az: -4, el: 8, dist: 56 }, lit: 'magnusf', look: {}, scene: 'magnus',
    fig: "Efek Magnus pada tendangan bebas",
  },
  {
    kicker: "B.2.3 · IB SEHS", title: "Analisis gerak", sub: "fase, analisis video, dan pelat gaya",
    body: `
      <p class="lede">Ahli biomekanika membagi sebuah keterampilan menjadi beberapa fase, mengukur tiap fase, dan membandingkan atlet dengan model teknik yang baik. Dua alat melakukan sebagian besar pengukuran: video dan pelat gaya (force plate).</p>
      <p><b>Fase.</b> Sebagian besar keterampilan terbagi menjadi <b>persiapan</b> (ayunan ke belakang, awalan, tekukan sebelum lompatan), <b>pelaksanaan</b> (gerakan itu sendiri), dan <b>pemulihan</b> (gerak lanjut, pendaratan). Menganalisisnya secara terpisah menunjukkan di mana gaya dihasilkan dan di mana gaya hilang.</p>
      <p><b>Analisis video</b> merekam gerakan, sering kali dengan penanda pada sendi, dan mengukur sudut, perpindahan, dan kecepatan bingkai demi bingkai. Laju bingkai membatasinya: pada ${M.FPS[0]} bingkai per detik, seorang pelari cepat dengan kelajuan ${M.SPRINT.vmax} m/s bergerak ${f(100 * M.FRAME_MOVE[0])} cm di antara bingkai; pada ${M.FPS[1]} bingkai per detik, ${f(100 * M.FRAME_MOVE[1], 1)} cm. Satu kamera memberi data dua dimensi, pada satu bidang; beberapa kamera memberi tiga dimensi.</p>
      <p><b>Pelat gaya</b> mengukur gaya reaksi tanah berkali-kali dalam satu detik. Gambar ini menunjukkan lompatan countermovement oleh seorang atlet hipotetis ${M.CMJ.m} kg, dengan gaya dalam satuan berat badan:</p>
      ${tbl(['phase', "dari (s)", "sampai (s)"], M.PHASES.map(p => [p.name, f(p.from, 2), f(p.to, 2)]))}
      <p>Di bawah garis berat badan ia dipercepat ke bawah; di atasnya, ke atas. Menjumlahkan (F − W) × Δt sejak awal memberi impuls neto, dan membaginya dengan massa memberi kecepatan lepas landas: ${f(M.CMJ_V, 2)} m/s, sehingga tinggi lompatan adalah ${f(M.CMJ_V, 2)}² / (2 × ${M.G}) = ${f(100 * M.CMJ_H)} cm dan waktu melayangnya ${f(M.CMJ_FT, 2)} s. Gaya puncaknya adalah ${f(M.PEAK_BW, 1)} kali berat badan.</p>
      <p>Pelatih memakai data yang sama untuk menemukan ketidakseimbangan antara kedua kaki, memantau kelelahan, dan menilai kesiapan kembali setelah cedera.</p>
`,
    cam: { target: [ST.analysis + 1.5, 2.8, 0], az: -6, el: 8, dist: 60 }, lit: 'trace', look: {}, scene: 'analysis',
    fig: "Rekaman pelat gaya",
  },
];

const jf = s => [['phase', jump(s).name], ['force', `${f(jump(s).F)} N`]];
export const PLATES = {
  legs: { text: "Setiap bagian lintasan lari adalah sebuah vektor: punya besar dan arah. Dijumlahkan dengan metode ujung ke pangkal, hasilnya adalah perpindahan.", facts: () => M.LEGS.map(([x, y], i) => [`leg ${i + 1}`, `${Math.abs(x || y)} m ${x > 0 ? 'east' : x < 0 ? 'west' : 'north'}`]) },
  distance: { text: "Jarak: panjang lintasan, sebuah skalar.", facts: () => [["seluruh lintasan", `${M.DIST} m`], ["kecepatan rata-rata", `${f(M.SPEED_AVG, 1)} m/s`]] },
  displacement: { text: "Perpindahan: dari awal ke akhir dalam garis lurus, sebuah vektor.", facts: () => [["seluruh lintasan", `${M.DISP} m ke utara`], ["kecepatan rata-rata", `${f(M.VEL_AVG, 1)} m/s ke utara`]] },
  runner: { text: "Pemain sayap, dilihat dari atas (hipotetis).", facts: () => [['time', `${M.RUN_S} s`]] },
  lane: { text: "Lintasan lari 100 m, ditandai setiap 10 m; waktu antara muncul saat tiap tanda dilewati.", facts: () => [["10 m pertama", `${f(M.SPLITS[0].split, 2)} s`], ["10 m terakhir", `${f(M.SPLITS[9].split, 2)} s`]] },
  sprinter: { text: "Seorang pelari cepat elite hipotetis: v = vmax(1 − e^(−t/τ)).", facts: s => [['time', `${f(Math.min(sprintT(s), M.T100), 2)} s`], ['position', `${f(Math.min(M.xAt(sprintT(s)), 100), 1)} m`]] },
  velocity: { text: "Kecepatan terhadap waktu: gradiennya adalah percepatan, luasnya adalah jarak yang ditempuh.", facts: s => [['velocity', `${f(M.vAt(sprintT(s)), 2)} m/s`], ['acceleration', `${f(M.aAt(sprintT(s)), 2)} m/s²`]] },
  ground: { text: "Lintasan mendorong ke atas (gaya normal) dan ke depan (gesekan pada sepatu paku).", facts: () => [["gaya normal", `${f(M.W_SPRINT)} N`]] },
  athlete: { text: `Pelari cepat, ${M.SPRINT.m} kg.`, facts: () => [['weight', `${f(M.W_SPRINT)} N`], ['inertia', "ditentukan oleh massanya"]] },
  netforce: { text: "Gaya maju yang tidak seimbang. F = ma: gaya ini mengecil saat ia mendekati kelajuan puncak.", facts: () => [["di awal", `${f(M.F_START)} N`], [`setelah ${M.T_1S} detik`, `${f(M.F_1S)} N`], [`setelah ${M.T_4S} detik`, `${f(M.F_4S)} N`]] },
  weightreaction: { text: "Berat dan gaya normal: seimbang, sehingga tidak ada percepatan vertikal.", facts: () => [['each', `${f(M.W_SPRINT)} N`]] },
  vel: { text: "Kecepatannya, yang bertambah selama gaya neto bekerja.", facts: () => [["kecepatan tertinggi", `${M.SPRINT.vmax} m/s`]] },
  floor: { text: "Tanah: mendorong balik atlet sama kuat dengan dorongan atlet padanya.", facts: jf },
  jumper: { text: `Seorang atlet ${M.JUMP.m} kg melakukan squat jump (angka hipotetis).`, facts: () => [['weight', `${f(M.J_W)} N`], ["tinggi lompatan", `${f(M.J_H, 2)} m`]] },
  grf: { text: "Gaya reaksi tanah: tanah pada atlet. Di atas berat badan, ia dipercepat ke atas.", facts: s => [['now', `${f(jump(s).F)} N`], ['net', `${f(jump(s).F - (jump(s).F > 0 ? M.J_W : 0))} N`]] },
  onground: { text: "Dorongan atlet pada tanah: sama besar dan berlawanan arah dengan gaya reaksi tanah, bekerja pada tanah.", facts: s => [['now', `${f(jump(s).F)} N, ke bawah`]] },
  jweight: { text: "Berat: tarikan Bumi pada atlet, konstan.", facts: () => [['weight', `${f(M.J_W)} N`]] },
  stiff: { text: "Pendaratan kaku menghentikan tubuh dalam waktu singkat, sehingga gayanya besar.", facts: () => [['time', `${M.DROP.stiff} s`], ["gaya tambahan rata-rata", `${f(M.F_STIFF)} N`], ['impulse', `${f(M.L_P)} N s`]] },
  soft: { text: "Pendaratan lunak menekuk sendi, menyebarkan impuls yang sama dalam waktu yang lebih lama.", facts: () => [['time', `${M.DROP.soft} s`], ["gaya tambahan rata-rata", `${f(M.F_SOFT)} N`], ['impulse', `${f(M.L_P)} N s`]] },
  thrower: { text: "Pelempar: seluruh lintasan peluru ditentukan saat dilepaskan.", facts: () => [['speed', `${M.SHOT.v} m/s`], ['angle', `${M.SHOT.deg}°`], ['height', `${M.SHOT.h} m`]] },
  path: { text: "Lintasan terbang, sebuah parabola. Titik-titik pada selang waktu yang sama berjarak sama secara mendatar.", facts: () => [['range', `${f(M.S_R, 2)} m`], ["waktu terbang", `${f(M.S_T, 2)} s`], ['peak', `${f(M.S_TOP, 2)} m`]] },
  shot: { text: `Peluru ${M.SHOT.m} kg.`, facts: s => { const p = M.shotAt(shotT(s)); return [['time', `${f(shotT(s), 2)} s`], ['position', `${f(p.x, 1)} m mendatar, ${f(Math.max(p.y, 0), 1)} m ke atas`]]; } },
  svel: { text: "Kecepatan beserta komponen mendatar dan vertikalnya.", facts: s => { const p = M.shotAt(shotT(s)); return [['horizontal', `${f(p.vx, 2)} m/s (konstan)`], ['vertical', `${f(p.vy, 2)} m/s`]]; } },
  gravity: { text: "Berat, satu-satunya gaya saat di udara: mengubah kecepatan vertikal sebesar 9.81 m/s setiap detik.", facts: () => [['weight', `${f(M.SHOT.m * M.G, 1)} N`], ['acceleration', `${M.G} m/s² ke bawah`]] },
  ghosts: { text: "Lemparan yang sama dilepaskan pada 30° dan pada 45°.", facts: () => [['30°', `${f(M.rangeOf(M.SHOT.v, 30, M.SHOT.h), 2)} m`], ['45°', `${f(M.rangeOf(M.SHOT.v, 45, M.SHOT.h), 2)} m`]] },
  optimum: { text: "Jika dilepaskan di atas tanah, sudut terbaiknya di bawah 45°.", facts: () => [['optimum', `${f(M.S_OPT, 1)}°`], ['range', `${f(M.S_OPT_R, 2)} m`]] },
  angle: { text: "Sudut lepas yang disapu; kelajuan dan ketinggian dijaga tetap.", facts: s => { const d = M.sweepDeg(M.U(s, 'release')); return [['angle', `${f(d)}°`], ['range', `${f(M.rangeOf(M.SHOT.v, d, M.SHOT.h), 2)} m`]]; } },
  bar: { text: "Mistar, dilihat dari ujung.", facts: () => [['height', `${M.FLOP.bar} m`]] },
  arch: { text: "Tubuh yang melengkung: kepala dan kaki menggantung di bawah mistar pada kedua sisi.", facts: () => [["dimodelkan sebagai", "sebuah busur"]] },
  center: { text: "Pusat massa: mengikuti parabola di udara, dan di sini melewati bagian bawah mistar.", facts: () => [["saat melintas", `${f(M.COM_Y, 2)} m ke atas `], ["di bawah mistar sebesar", `${f(M.COM_BELOW * 100)} cm`]] },
  stander: { text: "Saat berdiri tegak, pusat massa berada dekat pinggul.", facts: () => [['about', "55% dari tinggi badan"]] },
  ruler: { text: "Uji pantulan untuk bola tenis: dijatuhkan ke beton, diukur sampai dasar bola.", facts: () => [['drop', `${M.ITF.drop} cm`], ["pantulan yang diizinkan", `${M.ITF.lo}–${M.ITF.hi} cm`]] },
  tennis: { text: "Bola: setiap pantulan hanya mengembalikan sebagian kelajuannya.", facts: () => [['e', f(M.E_BALL, 2)], ["laju masuk, keluar", `${f(M.V_IN, 2)}, ${f(M.V_OUT, 2)} m/s`]] },
  heights: { text: "Ketinggian terhadap waktu: setiap pantulan mencapai e² dari pantulan sebelumnya.", facts: () => [1, 2, 3].map(n => [`bounce ${n}`, `${f(M.heightN(n))} cm`]) },
  turf: { text: "Permukaan; bersama dasar kereta luncur, ia menentukan μ.", facts: () => [['μs', `${M.SLED.us}`], ['μk', `${M.SLED.uk}`]] },
  sled: { text: `Kereta luncur ${M.SLED.m} kg.`, facts: () => [["gaya normal", `${f(M.SLED_R)} N`]] },
  push: { text: "Dorongan atlet.", facts: s => [['now', `${f(M.pushAt(M.U(s, 'friction')))} N`]] },
  fric: { text: "Gesekan: sama dengan dorongan selama statis, lalu bernilai kinetik saat meluncur.", facts: s => [['now', `${f(M.frictionAt(M.U(s, 'friction')))} N`], ['state', M.slipAt(M.U(s, 'friction')) ? 'kinetic' : 'static']] },
  limits: { text: "Batas statis dan gesekan kinetik.", facts: () => [["μs R", `${f(M.F_SMAX)} N`], ["μk R", `${f(M.F_K)} N`]] },
  wjumper: { text: "Lompat squat dari halaman hukum ketiga.", facts: () => [["kecepatan lepas landas", `${f(M.J_V, 2)} m/s`], ["jarak dorong", `${f(M.J_D, 3)} m`]] },
  workdone: { text: "Usaha oleh gaya reaksi tanah: gaya × jarak.", facts: () => [['work', `${f(M.W_PUSH)} J`], ["daya rata-rata", `${f(M.P_AVG)} W`]] },
  ke: { text: "Energi kinetik: ½mv².", facts: () => [["saat lepas landas", `${f(M.KE_TO)} J`]] },
  pe: { text: "Energi potensial yang diperoleh sejak dasar squat: mgh.", facts: () => [["saat lepas landas", `${f(M.PE_PUSH)} J`], ["di puncak", `${f(M.PE_PUSH + M.PE_TOP)} J`]] },
  cyclist: { text: "Pesepeda membungkuk rendah: luas penampang depan lebih kecil, C<sub>D</sub>A lebih rendah.", facts: () => [["C<sub>D</sub>A", `${M.CDA.tuck} m²`]] },
  bike: { text: "Sepeda; roda dan engkolnya berputar sesuai kelajuan.", facts: s => [['speed', `${f(M.rideV(M.U(s, 'drag')), 1)} m/s`]] },
  dragf: { text: "Gaya hambat, membungkuk: ½ρv²C<sub>D</sub>A. Kelajuan dua kali lipat membuatnya empat kali lipat.", facts: s => { const v = M.rideV(M.U(s, 'drag')); return [['speed', `${f(v, 1)} m/s`], ['drag', `${f(M.dragOf(M.CDA.tuck, v), 1)} N`], ['power', `${f(M.dragOf(M.CDA.tuck, v) * v)} W`]]; } },
  upright: { text: "Pengendara yang sama dengan duduk tegak.", facts: s => { const v = M.rideV(M.U(s, 'drag')); return [['drag', `${f(M.dragOf(M.CDA.upright, v), 1)} N`]]; } },
  speed: { text: "Kecepatan: laju melalui udara diam.", facts: s => [['speed', `${f(M.rideV(M.U(s, 'drag')), 1)} m/s`]] },
  wall: { text: "Pagar pemain bertahan.", facts: () => [['distance', `${M.WALL} m`], ["bola melewatinya", `${f(-M.K_WALL_Y, 1)} m ke samping`]] },
  goal: { text: "Mulut gawang.", facts: () => [['width', `${2 * M.GOAL_HALF} m`]] },
  straight: { text: "Tanpa putaran, bola akan terbang lurus mengikuti arah peluncurannya.", facts: () => [["meleset sebesar", `${f(M.K_BEND, 1)} m dari tengah`]] },
  kick: { text: "Bola yang berputar dan lintasan melengkungnya.", facts: () => [['speed', `${M.KICK.v} m/s`], ['bend', `${f(M.K_BEND, 1)} m`]] },
  magnusf: { text: "Gaya Magnus, tegak lurus terhadap lintasan, menuju sisi yang permukaannya bergerak searah dengan udara yang lewat.", facts: () => [['force', `${f(M.K_F, 2)} N`], ["percepatan menyamping", `${f(M.K_ACC, 1)} m/s²`]] },
  kvel: { text: "Kecepatan bola.", facts: () => [['speed', `${M.KICK.v} m/s`]] },
  plate: { text: "Pelat gaya: pengukur regangan atau sensor piezoelektrik di bawah pelat yang kaku.", facts: () => [['measures', "gaya reaksi tanah"]] },
  cmjumper: { text: `Seorang atlet ${M.CMJ.m} kg, lompatan countermovement (rekaman hipotetis).`, facts: () => [["tinggi lompatan", `${f(100 * M.CMJ_H)} cm`]] },
  trace: { text: "Gaya terhadap waktu. Luas di atas berat badan, dikurangi luas di bawahnya, adalah impuls neto.", facts: () => [["kecepatan lepas landas", `${f(M.CMJ_V, 2)} m/s`], ["waktu terbang", `${f(M.CMJ_FT, 2)} s`], ['peak', `${f(M.PEAK_BW, 1)} × berat badan`]] },
  bodyweight: { text: "Garis berat badan.", facts: () => [["berat badan", `${f(M.CMJ_W)} N`]] },
};
