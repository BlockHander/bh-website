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
    kicker: "Bab 11", title: "Daya dalam sukan", sub: "skalar dan vektor; jarak dan sesaran",
    body: `
      <p class="lede">Setiap pergerakan dalam sukan ialah badan atau objek yang ditolak dan ditarik. Biomekanik menerangkan gerakan itu dengan beberapa kuantiti, dan perkara pertama untuk diketahui tentang setiap satu ialah sama ada ia mempunyai arah.</p>
      <ul>
      <li><b>Skalar</b> hanya mempunyai magnitud: jarak, laju, jisim, masa, tenaga.</li>
      <li><b>Vektor</b> mempunyai magnitud dan arah: sesaran, halaju, pecutan, daya, momentum. Ia dilukis sebagai anak panah.</li>
      </ul>
      <p><b>Jarak</b> ialah panjang lintasan yang dilalui. <b>Sesaran</b> ialah perubahan kedudukan dalam garis lurus, dari mula hingga akhir, dengan arahnya.</p>
      <p>Dalam rajah, pemain sayap (dilihat dari atas, hipotetik) berlari ${M.LEGS[0][0]} m ke timur, ${M.LEGS[1][1]} m ke utara dan ${-M.LEGS[2][0]} m ke barat dalam ${M.RUN_S} s. Jaraknya ialah ${M.LEG_LEN.join(' + ')} = ${M.DIST} m, tetapi kaki timur dan barat saling membatalkan, jadi sesarannya ialah ${M.DISP} m ke utara.</p>
      <div class="eq">${tex(String.raw`\text{speed} = \frac{\text{distance}}{\text{time}} = \frac{${M.DIST}}{${M.RUN_S}} = ${f(M.SPEED_AVG, 1)}\ \text{m/s} \qquad \text{velocity} = \frac{\text{displacement}}{\text{time}} = \frac{${M.DISP}}{${M.RUN_S}} = ${f(M.VEL_AVG, 1)}\ \text{m/s north}`)}</div>
      <p>Satu pusingan trek ${M.LAP} m ialah jarak ${M.LAP} m dan sesaran sifar, jadi halaju purata sepanjang pusingan ialah sifar walau sepantas mana ia dilari. Vektor ditambah kepala ke ekor: anak panah sesaran merah ialah jumlah tiga anak panah kaki.</p>`,
    cam: { target: [ST.vectors - 1.9, 4.2, 0], az: -6, el: 8, dist: 50 }, lit: 'displacement', look: {}, scene: 'vectors',
    fig: "Jarak dan sesaran",
  },
  {
    kicker: "B.2.1 · IB SEHS", title: "Sesaran, halaju, pecutan: 100 m", sub: "masa pecahan, graf halaju–masa, dan apabila pelari pecut berhenti memecut",
    body: `
      <p class="lede">Perlumbaan 100 m ialah seluruh pelajaran kinematik. Pelari pecut bermula dari rehat, memecut dengan kuat, dan menghabiskan separuh kedua perlumbaan pada kelajuan yang hampir malar.</p>
      <p><b>Halaju</b> ialah kadar perubahan sesaran; <b>pecutan</b> ialah kadar perubahan halaju (m/s²). Pada graf halaju–masa, kecerunan ialah pecutan dan luas di bawah garis ialah sesaran.</p>
      <p>Rajah memodelkan pelari pecut elit hipotetik dengan lengkung pecutan eksponen piawai, kelajuan maksimum ${M.SPRINT.vmax} m/s. Masa bagi setiap 10 m, dikira daripada model itu:</p>
      ${tbl(['to', "masa (s)", "catatan 10 m (s)", "laju purata (m/s)"], M.SPLITS.map(s => [`${s.x} m`, f(s.t, 2), f(s.split, 2), f(s.vbar, 2)]))}
      <p>10 m pertama mengambil ${f(M.SPLITS[0].split, 2)} s; setiap 10 m seterusnya mengambil masa kurang, sehingga masa pecahan menetap berhampiran ${f(M.SPLITS[9].split, 2)} s. Tambah masa tindak balas ${M.SPRINT.react} s kepada ${f(M.T100, 2)} s berlari dan masa dari tembakan pistol ialah ${f(M.TIME100, 2)} s.</p>
      <p>Pecutan paling besar pada permulaan (${f(M.A0, 1)} m/s² di sini), itulah sebabnya fasa pacu dari blok sangat penting; menjelang kira-kira 50–60 m ia hampir sifar. Pelari pecut sebenar kemudian <i>menyahpecut</i> sedikit menjelang akhir, dan pemenang selalunya yang paling kurang memperlahankan kelajuan.</p>`,
    cam: { target: [ST.sprint, 4.4, 0], az: -6, el: 8, dist: 62 }, lit: 'velocity', look: {}, scene: 'sprint',
    fig: "Pecutan 100 m",
  },
  {
    kicker: "B.2.1 · IB SEHS", title: "Hukum pertama dan kedua Newton", sub: "inersia; F = ma pada permulaan pecutan",
    body: `
      <p class="lede">Hukum Newton menghubungkan daya dan gerakan. Dua yang pertama menyatakan bila halaju atlet berubah, dan sebanyak mana.</p>
      <p><b>Hukum pertama (inersia).</b> Jasad kekal dalam keadaan rehat, atau bergerak pada halaju malar dalam garis lurus, melainkan daya tak seimbang (bersih) bertindak ke atasnya. Bola di tempat penalti kekal di sana sehingga ia disepak; pelari pecut pada kelajuan maksimum tidak memerlukan daya bersih ke hadapan untuk terus bergerak, hanya cukup untuk mengimbangi rintangan.</p>
      <p><b>Hukum kedua.</b> Pecutan jasad berkadar dengan daya bersih padanya dan dalam arah yang sama:</p>
      <div class="eq">${tex(String.raw`F_{\text{net}} = ma`)}</div>
      <p>Rajah ialah gambar rajah jasad bebas pelari pecut yang meninggalkan blok. Berat (${f(M.W_SPRINT)} N) dan tindak balas normal trek mengimbangi secara menegak, jadi tiada pecutan menegak. Secara mengufuk, geseran daripada trek pada kasut berpakunya tidak seimbang. Dengan jisim ${M.SPRINT.m} kg dan pecutan permulaan model ${f(M.A0, 2)} m/s²:</p>
      <div class="eq">${tex(String.raw`F = ma = ${M.SPRINT.m} \times ${f(M.A0, 2)} = ${f(M.F_START)}\ \text{N}`)}</div>
      <p>Apabila dia bertambah laju, daya bersih jatuh: ${f(M.F_1S)} N selepas ${M.T_1S} s, ${f(M.F_4S)} N selepas ${M.T_4S} s. Halajunya (biru) terus meningkat, tetapi semakin perlahan. Atlet yang lebih berat memerlukan daya yang lebih besar untuk pecutan yang sama: itulah inersia, diukur oleh jisim.</p>`,
    cam: { target: [ST.newton - 3.4, 3.4, 0], az: -6, el: 8, dist: 46 }, lit: 'netforce', look: {}, scene: 'newton',
    fig: "Gambar rajah jasad bebas bagi permulaan pecutan",
  },
  {
    kicker: "B.2.1 · IB SEHS", title: "Hukum ketiga Newton dan daya tindak balas tanah", sub: "tindakan dan tindak balas dalam lompatan",
    body: `
      <p class="lede">Atlet hanya boleh memecut dengan menolak sesuatu yang menolak balik. Benda yang menolak balik biasanya ialah tanah.</p>
      <p><b>Hukum ketiga.</b> Apabila jasad A mengenakan daya pada jasad B, B mengenakan daya yang sama dan bertentangan pada A. Kedua-dua daya bertindak pada jasad yang <i>berbeza</i>, jadi ia tidak pernah membatalkan satu sama lain.</p>
      <p>Dalam rajah, pelompat menolak ke bawah pada tanah (biru); tanah menolak ke atas padanya dengan daya yang sama, <b>daya tindak balas tanah (GRF)</b> (merah). Berdiri diam, GRF sama dengan beratnya, ${f(M.J_W)} N, dan daya bersih ialah sifar.</p>
      <p>Untuk melompat dia menolak lebih kuat. Dengan GRF purata hipotetik ${M.JUMP.F} N selama ${M.JUMP.push} s:</p>
      <div class="eq">${tex(String.raw`F_{\text{net}} = ${M.JUMP.F} - ${f(M.J_W)} = ${f(M.J_NET)}\ \text{N} \qquad a = \frac{${f(M.J_NET)}}{${M.JUMP.m}} = ${f(M.J_A, 2)}\ \text{m/s}^2`)}</div>
      <div class="eq">${tex(String.raw`v = at = ${f(M.J_A, 2)} \times ${M.JUMP.push} = ${f(M.J_V, 2)}\ \text{m/s} \qquad h = \frac{v^2}{2g} = ${f(M.J_H, 2)}\ \text{m}`)}</div>
      <p>Bumi juga merasai tolakannya, tetapi jisimnya begitu besar sehingga pecutannya terlalu kecil untuk diukur. Hukum yang sama menggerakkan perenang (menolak air ke belakang), pendayung (bilah pada air) dan pelari pecut (menolak ke belakang dan ke bawah pada trek, yang menolaknya ke hadapan dan ke atas).</p>`,
    cam: { target: [ST.third - 0.4, 4.0, 0], az: -8, el: 8, dist: 40 }, lit: 'grf', look: {}, scene: 'third',
    fig: "Tindakan dan tindak balas dalam lompatan",
  },
  {
    kicker: "B.2.1 · IB SEHS", title: "Momentum dan impuls", sub: "pendaratan lembut, pendaratan keras, dan terjahan",
    body: `
      <p class="lede">Momentum ialah jisim dalam gerakan, dan mengubahnya memerlukan daya yang bertindak selama satu tempoh. Berapa lama tempoh itu menentukan seberapa besar daya mesti.</p>
      <div class="eq">${tex(String.raw`p = mv \qquad \text{impulse} = F\,\Delta t = \Delta p`)}</div>
      <p><b>Momentum</b> (kg m/s) ialah vektor. <b>Impuls</b> (N s) ialah luas di bawah graf daya–masa dan sama dengan perubahan momentum.</p>
      <p><b>Mendarat.</b> Atlet ${M.DROP.m} kg melangkah turun dari kotak ${M.DROP.h} m dan mendarat pada ${f(M.L_V, 2)} m/s, dengan momentum ${f(M.L_P)} kg m/s untuk dibuang. Impulsnya sama walau bagaimana dia mendarat, tetapi dayanya tidak:</p>
      ${tbl(['landing', "masa untuk berhenti", "daya tambahan purata"], [["kaku, kaki lurus", `${M.DROP.stiff} s`, `${f(M.F_STIFF)} N`], ["lembut, lutut dan pinggul membengkok", `${M.DROP.soft} s`, `${f(M.F_SOFT)} N`]])}
      <p>Dalam rajah, kedua-dua lengkung daya–masa melingkungi luas yang sama; membengkokkan sendi menyebarkannya pada tempoh ${f(M.DROP.soft / M.DROP.stiff, 2)} kali lebih lama, jadi daya ${f(M.DROP.soft / M.DROP.stiff, 2)} kali lebih kecil. Idea yang sama menerangkan tilam penahan, sarung tangan berlapik dan “mengalah” dengan tangan untuk menangkap bola. (Daya ini adalah tambahan kepada berat badan.)</p>
      <p><b>Terjahan.</b> Dalam perlanggaran, jumlah momentum adalah terabadi. Penyerang ${M.TACKLE.m1} kg yang berlari pada ${M.TACKLE.v1} m/s bertemu pemain belakang ${M.TACKLE.m2} kg yang berlari pada ${-M.TACKLE.v2} m/s ke arah bertentangan, dan mereka bergerak bersama:</p>
      <div class="eq">${tex(String.raw`v = \frac{${M.TACKLE.m1}\times${M.TACKLE.v1} + ${M.TACKLE.m2}\times(${M.TACKLE.v2})}{${M.TACKLE.m1}+${M.TACKLE.m2}} = \frac{${M.T_P1} - ${-M.T_P2}}{${M.TACKLE.m1 + M.TACKLE.m2}} = ${f(M.T_V, 2)}\ \text{m/s}`)}</div>
      <p>Pasangan itu terus bergerak ke arah penyerang: pihak yang mempunyai momentum lebih banyak memenangi perlanggaran.</p>`,
    cam: { target: [ST.landing, 5.6, 0], az: -6, el: 8, dist: 62 }, lit: 'soft', look: {}, scene: 'landing',
    fig: "Impuls yang sama, dua pendaratan",
  },
  {
    kicker: "B.2.1 · IB SEHS", title: "Gerakan proyektil", sub: "lintasan lontar peluru",
    body: `
      <p class="lede">Sebaik sahaja peluru meninggalkan tangan, atlet tidak lagi dapat mengubah lintasannya. Graviti sahaja (rintangan udara kecil bagi peluru yang berat) menentukan di mana ia mendarat.</p>
      <p>Anggap halaju lepasan sebagai dua bahagian bebas:</p>
      <ul>
      <li><b>Mengufuk</b>: tiada daya mengufuk, jadi halaju mengufuk kekal malar (hukum pertama). Titik dalam rajah, pada sela masa yang sama, berjarak sama merentas.</li>
      <li><b>Menegak</b>: graviti memecut peluru ke bawah pada ${M.G} m/s² sepanjang masa (hukum kedua), jadi ia melambat ketika naik, berhenti naik di puncak, dan bertambah laju ketika turun.</li>
      </ul>
      <p>Balingan hipotetik pada ${M.SHOT.v} m/s dan ${M.SHOT.deg}°, dilepaskan ${M.SHOT.h} m di atas:</p>
      <div class="eq">${tex(String.raw`v_x = ${M.SHOT.v}\cos${M.SHOT.deg}^\circ = ${f(M.S_VX, 2)}\ \text{m/s} \qquad v_y = ${M.SHOT.v}\sin${M.SHOT.deg}^\circ = ${f(M.S_VY, 2)}\ \text{m/s}`)}</div>
      <p>Ia naik selama ${f(M.S_VY, 2)} / ${M.G} = ${f(M.S_TUP, 2)} s ke puncak ${f(M.S_TOP, 2)} m, dan mendarat selepas ${f(M.S_T, 2)} s keseluruhannya (menyelesaikan ${M.SHOT.h} + ${f(M.S_VY, 2)}<i>t</i> − ½ × ${M.G}<i>t</i>² = 0). Julat ialah kelajuan mengufuk darab masa penerbangan:</p>
      <div class="eq">${tex(String.raw`R = v_x\,t = ${f(M.S_VX, 2)} \times ${f(M.S_T, 2)} = ${f(M.S_R, 2)}\ \text{m}`)}</div>
      <p>Lintasannya ialah <b>parabola</b>. Pusat jisim pelompat jauh, bola yang dibaling atau disepak, dan penyelam semuanya mengikuti satu, selagi rintangan udara kecil.</p>`,
    cam: { target: [ST.flight, 3.0, 0], az: -6, el: 6, dist: 58 }, lit: 'gravity', look: {}, scene: 'flight',
    fig: "Lintasan sebiji peluru",
  },
  {
    kicker: "B.2.1 · IB SEHS", title: "Laju pelepasan, sudut dan ketinggian", sub: "apa yang menentukan sejauh mana sesuatu proyektil pergi",
    body: `
      <p class="lede">Tiga perkara pada saat lepasan menentukan julat proyektil: kelajuannya, sudutnya dan ketinggiannya. Kelajuan paling penting.</p>
      <p>Mengubah satu faktor pada satu masa daripada balingan pada halaman terakhir (${M.SHOT.v} m/s, ${M.SHOT.deg}°, ${M.SHOT.h} m):</p>
      ${tbl(['release', "laju (m/s)", 'angle', "ketinggian (m)", "julat (m)"], M.CASES.map(c => [c.name, f(c.v, 1), `${c.deg}°`, f(c.h, 1), f(c.R, 2)]))}
      <ul>
      <li><b>Kelajuan</b>: julat bertambah kira-kira dengan kuasa dua kelajuan, jadi 1 m/s lebih menambah ${f(M.CASES[1].R - M.CASES[0].R, 2)} m. Inilah sebabnya pembaling berlatih untuk kuasa.</li>
      <li><b>Sudut</b>: dilepaskan dan mendarat pada ketinggian yang sama, sudut terbaik ialah 45°. Dilepaskan di atas titik pendaratan, sudut terbaik adalah <i>kurang</i> daripada 45°: bagi balingan ini ia ${f(M.S_OPT, 1)}°, memberi ${f(M.S_OPT_R, 2)} m. Dalam praktik pelontar peluru melepaskan lebih hampir 37°, kerana mereka boleh menolak lebih pantas pada sudut yang lebih rata.</li>
      <li><b>Ketinggian</b>: lepasan yang lebih tinggi memanjangkan penerbangan; pembaling yang tinggi mendapat sedikit kelebihan.</li>
      </ul>
      <p>Pelompat jauh berlepas pada kira-kira 18–22°, jauh di bawah 45°: pada kelajuan berlepas (di sini ${M.LONG.v} m/s hipotetik) mereka tidak dapat menjana banyak halaju menegak dalam sentuhan kaki yang singkat, jadi mereka mengekalkan kelajuan mengufuk. Dengan berlepas ${M.LONG.deg}° dan pendaratan sama aras, pusat jisim bergerak ${f(M.LONG_R, 2)} m di udara; lompatan yang diukur menambah jarak di hadapan papan dan di belakang pendaratan.</p>`,
    cam: { target: [ST.release, 4.0, 0], az: -6, el: 6, dist: 58 }, lit: 'angle', look: {}, scene: 'release',
    fig: "Julat melawan sudut pelepasan",
  },
  {
    kicker: "B.2.1 · IB SEHS", title: "Pusat jisim", sub: "titik keseimbangan; Fosbury flop",
    body: `
      <p class="lede">Pusat jisim ialah titik tempat seluruh jisim jasad boleh dianggap tertumpu. Graviti bertindak melaluinya, dan dalam penerbangan ia mengikuti parabola walau apa pun yang dilakukan oleh anggota badan.</p>
      <p>Berdiri tegak, pusat jisim seseorang kira-kira pada aras pinggul, kira-kira 55% daripada ketinggiannya, tepat di hadapan sakrum. Ia bergerak setiap kali badan mengubah bentuk, dan ia boleh terletak <i>di luar</i> badan, seperti dalam bongkok atau lengkung. Jisim segmen, sebagai bahagian jisim badan (anggaran), ialah:</p>
      ${tbl(['segment', "bahagian jisim badan"], M.SEG.map(([n, x]) => [n, `${Math.round(100 * x)}%`]))}
      <p><b>Fosbury flop.</b> Pelompat tinggi melintasi palang kepala dahulu, belakang ke arah palang, kemudian melengkung. Kepala, lengan dan kaki tergantung di bawah palang di kedua-dua sisi, jadi pusat jisim boleh melalui <i>di bawah</i> palang sementara setiap bahagian badan melaluinya di atas. Dalam rajah, memodelkan badan melengkung sebagai lengkok, pusat jisim berada ${f(M.COM_BELOW * 100)} cm di bawah palang ${M.FLOP.bar} m semasa melintas. Pelompat melepasi palang yang lebih tinggi daripada yang pernah dicapai oleh pusat jisimnya.</p>
      <p><b>Kestabilan.</b> Jasad lebih stabil apabila pusat jisimnya rendah dan berada di atas tapak sokongan yang luas: ahli gusti mencangkung dan melebarkan pendirian; pelari pecut dalam kedudukan sedia meletakkan pusat jisim jauh ke hadapan, hampir dengan tepi tapak, supaya jatuh ke hadapan ke dalam larian.</p>`,
    cam: { target: [ST.com - 2, 3.4, 0], az: -14, el: 10, dist: 44 }, lit: 'center', look: {}, scene: 'com',
    fig: "Pusat jisim di bawah palang",
  },
  {
    kicker: "B.2.1 · IB SEHS HL", title: "Perlanggaran dan pekali kekenyalan", sub: "seberapa lantun sesebuah bola, dan mengapa ia penting",
    body: `
      <p class="lede">Apabila bola mengenai tanah, raket atau pemukul, sebahagian tenaga kinetiknya hilang sebagai haba, bunyi dan ubah bentuk. Pekali kekenyalan, <i>e</i>, mengukur berapa banyak lantunan yang tinggal.</p>
      <div class="eq">${tex(String.raw`e = \frac{\text{relative speed of separation}}{\text{relative speed of approach}} \qquad \text{dropped on a fixed surface: } e = \sqrt{\frac{h_{\text{bounce}}}{h_{\text{drop}}}}`)}</div>
      <p><i>e</i> dari 0 (tidak kenyal sempurna: jasad melekat bersama, seperti dalam terjahan) hingga 1 (kenyal sempurna: tiada tenaga hilang). Peraturan tenis menguji bola dengan menjatuhkannya ${M.ITF.drop} cm ke atas konkrit; ia mesti melantun antara ${M.ITF.lo} dan ${M.ITF.hi} cm, iaitu <i>e</i> antara ${f(M.E_LO, 2)} dan ${f(M.E_HI, 2)}. Bola dalam rajah melantun ${M.BALL.bounce} cm:</p>
      <div class="eq">${tex(String.raw`e = \sqrt{\frac{${M.BALL.bounce}}{${M.BALL.drop}}} = ${f(M.E_BALL, 2)} \qquad v_{\text{in}} = ${f(M.V_IN, 2)}\ \text{m/s} \rightarrow v_{\text{out}} = ${f(M.V_OUT, 2)}\ \text{m/s}`)}</div>
      <p>Setiap lantunan mencapai <i>e</i>² = ${f(M.E_BALL ** 2, 2)} daripada ketinggian sebelumnya: ${M.BALL.drop}, kemudian ${[1, 2, 3].map(n => f(M.heightN(n))).join(', ')} cm.</p>
      <p><i>e</i> bergantung pada kedua-dua permukaan, kelajuan hentaman dan suhu. Bola skuasy dipanaskan sebelum bermain kerana bola yang sejuk hampir tidak melantun; gelanggang tanah liat memberi lantunan yang lebih perlahan dan lebih tinggi daripada rumput; dan tali raket, “titik manis” pemukul dan teras bola golf semuanya direka sekitar berapa banyak tenaga yang dikembalikannya.</p>`,
    cam: { target: [ST.bounce - 0.5, 2.6, 0], az: -6, el: 6, dist: 58 }, lit: 'tennis', look: {}, scene: 'bounce',
    fig: "Lantunan sebiji bola tenis",
  },
  {
    kicker: "B.2.1 · IB SEHS HL", title: "Geseran", sub: "statik dan kinetik; cengkaman dan gelongsor",
    body: `
      <p class="lede">Geseran ialah daya antara dua permukaan yang menentang gelongsor satu sama lain. Atlet memerlukannya untuk menolak, dan kadangkala mahu sesedikit mungkin.</p>
      <p>Geseran statik sepadan dengan apa-apa daya yang cuba menggelongsorkan permukaan, sehingga satu had; sebaik sahaja ia menggelongsor, geseran kinetik adalah kira-kira malar dan sedikit lebih kecil:</p>
      <div class="eq">${tex(String.raw`F_{\text{static}} \le \mu_s R \qquad F_{\text{kinetic}} = \mu_k R`)}</div>
      <p>dengan <i>R</i> ialah tindak balas normal dan μ pekali geseran bagi kedua-dua permukaan. Dalam rajah, atlet menolak kereta luncur latihan ${M.SLED.m} kg (pekali hipotetik μ<sub>s</sub> = ${M.SLED.us}, μ<sub>k</sub> = ${M.SLED.uk}). <i>R</i> = ${M.SLED.m} × ${M.G} = ${f(M.SLED_R)} N, jadi:</p>
      <ul>
      <li>Kereta luncur tidak bergerak sehingga tolakan mencapai μ<sub>s</sub><i>R</i> = ${f(M.F_SMAX)} N: geseran statik meningkat dengan tolakan.</li>
      <li>Sebaik sahaja ia menggelongsor, geseran jatuh kepada μ<sub>k</sub><i>R</i> = ${f(M.F_K)} N. Untuk mengekalkannya bergerak pada kelajuan malar dia hanya memerlukan sebanyak itu tolakan (hukum pertama: tiada daya bersih, tiada pecutan).</li>
      </ul>
      <p>Geseran bergantung pada permukaan dan seberapa kuat ia ditekan bersama, bukan pada luas sentuhan. Sukan membentuknya dalam kedua-dua cara: kasut berpaku, stud, kapur dan tapak getah menaikkan μ untuk cengkaman (${SHOE_LABEL} pada gelanggang kering dengan μ<sub>s</sub> = ${M.SHOE.us} boleh menolak ke sisi sehingga ${f(M.SHOE_F)} N sebelum tergelincir), manakala ski diwaks, ais curling disapu dan landasan bobsled digilap untuk merendahkannya.</p>`,
    cam: { target: [ST.friction, 3.6, 0], az: -6, el: 8, dist: 56 }, lit: 'fric', look: {}, scene: 'friction',
    fig: "Geseran pada sebuah kereta luncur",
  },
  {
    kicker: "B.2.1 · IB SEHS HL", title: "Kerja, tenaga dan kuasa", sub: "dari mana tenaga lompatan datang",
    body: `
      <p class="lede">Kerja dilakukan apabila daya menggerakkan sesuatu mengikut arahnya; kuasa ialah seberapa pantas kerja dilakukan. Sukan letupan berkaitan kuasa.</p>
      <div class="eq">${tex(String.raw`W = Fd \qquad E_k = \tfrac12 mv^2 \qquad E_p = mgh \qquad P = \frac{W}{t} = Fv`)}</div>
      <p>Ambil lompat tegak daripada halaman hukum ketiga: ${M.JUMP.m} kg, ${M.JUMP.F} N daya tindak balas tanah selama ${M.JUMP.push} s. Pinggul naik ${f(M.J_D, 3)} m semasa tolakan, jadi:</p>
      <div class="eq">${tex(String.raw`W = ${M.JUMP.F} \times ${f(M.J_D, 3)} = ${f(M.W_PUSH)}\ \text{J} = \underbrace{${f(M.KE_TO)}\ \text{J}}_{E_k\ \text{at take-off}} + \underbrace{${f(M.PE_PUSH)}\ \text{J}}_{E_p\ \text{gained in the push}}`)}</div>
      <p>Di udara tenaga kinetik bertukar menjadi tenaga keupayaan, menaikkannya lagi ${f(M.J_H, 2)} m. Kuasa purata tolakan ialah ${f(M.W_PUSH)} J / ${M.JUMP.push} s = ${f(M.P_AVG)} W, dan semasa berlepas (<i>Fv</i>) ia mencapai ${f(M.P_PEAK)} W. Kerja yang sama dilakukan dalam separuh masa akan menggandakan kuasa: inilah sebabnya latihan pliometrik dan angkat beban Olimpik bertujuan mengenakan daya dengan <i>pantas</i>.</p>
      <p>Tenaga adalah terabadi tetapi berubah bentuk. Pelompat bergalah berlari masuk pada kira-kira ${M.VAULT.v} m/s; jika semua tenaga kinetik itu menjadi ketinggian, ia akan mengangkat pusat jisim ${f(M.VAULT_H, 1)} m (v²/2g). Tambah ketinggian berlepas pusat jisim dan tolakan di puncak galah, dan inilah sebabnya pelompat melepasi kira-kira 6 m.</p>`,
    cam: { target: [ST.work, 3.6, 0], az: -6, el: 8, dist: 46 }, lit: 'workdone', look: {}, scene: 'work',
    fig: "Tenaga dalam lompatan",
  },
  {
    kicker: "B.2.2 · IB SEHS", title: "Mekanik bendalir: seretan", sub: "udara dan air menentang gerakan, semakin banyak dengan kelajuan",
    body: `
      <p class="lede">Udara dan air ialah bendalir, dan apa-apa yang bergerak melaluinya akan dirintangi. Rintangan itu, iaitu seretan, ialah daya utama yang ditentang oleh penunggang basikal, perenang atau pemain ski pada kelajuan tinggi.</p>
      <p>Seretan bertindak berlawanan dengan arah gerakan. Ia terdiri daripada tiga bentuk:</p>
      <ul>
        <li><b>Seretan permukaan (kulit)</b>: bendalir bergesel di sepanjang permukaan; dikurangkan oleh pakaian yang licin, kulit yang dicukur dan topi renang.</li>
        <li><b>Seretan bentuk (tekanan)</b>: legaran tekanan rendah di belakang badan; dikurangkan oleh bentuk <b>aerodinamik</b> dan luas muka hadapan yang kecil.</li>
        <li><b>Seretan ombak</b>: dalam renang, tenaga yang digunakan untuk menghasilkan ombak di permukaan; dikurangkan dengan berenang lebih dalam selepas tolakan permulaan atau selepas pusingan.</li>
      </ul>
      <div class="eq">${tex(String.raw`F_D = \tfrac12 \rho v^2 C_D A`)}</div>
      <p>ρ ialah ketumpatan bendalir (udara ${M.RHO} kg/m³; air kira-kira 800 kali ganda lebih tinggi), <i>v</i> ialah laju relatif kepada bendalir, <i>C</i><sub>D</sub> ialah pekali seretan (bentuk) dan <i>A</i> ialah luas muka hadapan. Seretan bertambah mengikut <b>kuasa dua</b> laju. Bagi seorang penunggang basikal andaian pada ${M.V_RIDE} m/s:</p>
      ${tbl(['position', "C<sub>D</sub>A (m²)", "daya seret (N)", "kuasa melawan seretan (W)"], [['upright', M.CDA.upright, f(M.D_UP, 1), f(M.P_UP)], ['tucked', M.CDA.tuck, f(M.D_TUCK, 1), f(M.P_TUCK)]])}
      <p>Kuasa yang diperlukan ialah seretan × laju, jadi ia bertambah mengikut <b>kuasa tiga</b> laju. Postur membongkok menjimatkan ${f(M.P_UP - M.P_TUCK)} W di sini, itulah sebabnya penunggang membongkok, memakai pakaian seluar-baju ketat dan berbasikal secara berkumpulan: <b>berlindung</b> di belakang penunggang lain di dalam legarannya mengurangkan seretan dengan banyak.</p>`,
    cam: { target: [ST.drag + 0.5, 3.0, 0], az: -6, el: 8, dist: 66 }, lit: 'dragf', look: {}, scene: 'drag',
    fig: "Seretan pada seorang penunggang basikal",
  },
  {
    kicker: "B.2.2 · IB SEHS HL", title: "Keapungan, daya angkat dan kesan Magnus", sub: "terapung, terbang dan membengkokkan bola",
    body: `
      <p class="lede">Bendalir juga boleh menolak jasad ke sisi dan ke atas. Begitulah perenang terapung, cakera melayang dan bola yang berputar menyimpang.</p>
      <p><b>Apungan.</b> Jasad di dalam bendalir ditolak ke atas dengan daya yang sama dengan berat bendalir yang disesarkannya (prinsip Archimedes). Paru-paru yang penuh udara membuatkan perenang terapung lebih tinggi. Daya apungan bertindak melalui <b>pusat apungan</b> (di dada), manakala berat bertindak melalui pusat jisim (berhampiran pinggul), jadi kaki cenderung tenggelam dan badan berputar: satu sebab untuk sepakan yang kuat.</p>
      <p><b>Daya angkat</b> bertindak serenjang dengan aliran. Cakera atau lembing yang dipegang pada <b>sudut serang</b> membelokkan udara ke bawah dan ditolak ke atas (hukum ketiga), lalu memanjangkan penerbangannya; pelompat ski membuka badan membentuk V atas sebab yang sama. Daya angkat mengikut bentuk yang sama dengan seretan, ½ρ<i>v</i>²<i>C</i><sub>L</sub><i>A</i>.</p>
      <p><b>Kesan Magnus.</b> Bola yang berputar menarik udara bersamanya, jadi aliran yang meninggalkan bola dibelokkan ke satu sisi dan bola ditolak ke sisi yang satu lagi (hukum ketiga). Bola ditolak ke arah sisi yang permukaannya bergerak dalam arah yang sama dengan udara yang mengalir melepasinya. Putaran atas membuatkan bola tenis menjunam; putaran bawah membuatkan bola golf naik; putaran sisi melengkungkan sepakan percuma.</p>
      <p>Dalam rajah (dilihat dari atas, nombor andaian) sebiji bola berjisim ${M.KICK.m} kg disepak pada ${M.KICK.v} m/s dengan putaran sisi. Dengan mengambil <i>C</i><sub>L</sub> = ${M.KICK.cl}:</p>
      <div class="eq">${tex(String.raw`F = \tfrac12 \rho C_L A v^2 = \tfrac12 \times ${M.RHO} \times ${M.KICK.cl} \times ${f(M.K_A, 4)} \times ${M.KICK.v}^2 = ${f(M.K_F, 2)}\ \text{N} \qquad a = \frac{F}{m} = ${f(M.K_ACC, 1)}\ \text{m/s}^2`)}</div>
      <p>Sepanjang ${f(M.K_T, 1)} s yang diambil bola untuk bergerak sejauh ${M.KICK.dist} m, ia dilengkungkan sejauh ½<i>at</i>² = ${f(M.K_BEND, 1)} m: disepak melebar ke luar tembok pemain, ia melengkung kembali ke arah sasaran, sedangkan tanpa putaran ia akan tersasar.</p>`,
    cam: { target: [ST.magnus - 0.5, 4.4, 0], az: -4, el: 8, dist: 56 }, lit: 'magnusf', look: {}, scene: 'magnus',
    fig: "Kesan Magnus pada sepakan percuma",
  },
  {
    kicker: "B.2.3 · IB SEHS", title: "Analisis pergerakan", sub: "fasa, analisis video dan plat daya",
    body: `
      <p class="lede">Ahli biomekanik memecahkan sesuatu kemahiran kepada beberapa fasa, mengukur setiap satu, dan membandingkan atlet dengan model teknik yang baik. Dua alat melakukan kebanyakan pengukuran: video dan plat daya.</p>
      <p><b>Fasa.</b> Kebanyakan kemahiran terbahagi kepada <b>persediaan</b> (ayunan ke belakang, larian awal, bongkokan sebelum lompatan), <b>pelaksanaan</b> (tindakan itu sendiri) dan <b>pemulihan</b> (gerak susul, pendaratan). Menganalisisnya secara berasingan menunjukkan di mana daya dihasilkan dan di mana ia hilang.</p>
      <p><b>Analisis video</b> merakam gerakan, selalunya dengan penanda pada sendi, dan mengukur sudut, sesaran dan halaju bingkai demi bingkai. Kadar bingkai mengehadkannya: pada ${M.FPS[0]} bingkai sesaat, pelari pecut pada ${M.SPRINT.vmax} m/s bergerak ${f(100 * M.FRAME_MOVE[0])} cm antara bingkai; pada ${M.FPS[1]} bingkai sesaat, ${f(100 * M.FRAME_MOVE[1], 1)} cm. Satu kamera memberikan data dua dimensi, dalam satu satah; beberapa kamera memberikan tiga dimensi.</p>
      <p><b>Plat daya</b> mengukur daya tindak balas tanah berkali-kali dalam satu saat. Rajah ialah lompatan gerak balas oleh seorang atlet andaian berjisim ${M.CMJ.m} kg, dengan daya dalam unit berat badan:</p>
      ${tbl(['phase', "dari (s)", "hingga (s)"], M.PHASES.map(p => [p.name, f(p.from, 2), f(p.to, 2)]))}
      <p>Di bawah garis berat badan dia memecut ke bawah; di atasnya, ke atas. Menjumlahkan (F − W) × Δt dari awal memberikan impuls bersih, dan membahagikannya dengan jisim memberikan halaju lepas landas: ${f(M.CMJ_V, 2)} m/s, jadi ketinggian lompatan ialah ${f(M.CMJ_V, 2)}² / (2 × ${M.G}) = ${f(100 * M.CMJ_H)} cm dan masa terbang ialah ${f(M.CMJ_FT, 2)} s. Daya puncak ialah ${f(M.PEAK_BW, 1)} kali berat badan.</p>
      <p>Jurulatih menggunakan data yang sama untuk mengesan ketidaksimetrian antara kedua-dua kaki, menjejak keletihan dan menilai kesediaan untuk kembali selepas kecederaan.</p>`,
    cam: { target: [ST.analysis + 1.5, 2.8, 0], az: -6, el: 8, dist: 60 }, lit: 'trace', look: {}, scene: 'analysis',
    fig: "Satu surihan plat daya",
  },
];

const jf = s => [['phase', jump(s).name], ['force', `${f(jump(s).F)} N`]];
export const PLATES = {
  legs: { text: "Setiap bahagian larian ialah satu vektor: magnitud dan arah. Apabila ditambah kepala ke ekor, ia memberikan sesaran.", facts: () => M.LEGS.map(([x, y], i) => [`leg ${i + 1}`, `${Math.abs(x || y)} m ${x > 0 ? 'east' : x < 0 ? 'west' : 'north'}`]) },
  distance: { text: "Jarak: panjang lintasan, satu skalar.", facts: () => [["keseluruhan larian", `${M.DIST} m`], ["laju purata", `${f(M.SPEED_AVG, 1)} m/s`]] },
  displacement: { text: "Sesaran: dari permulaan hingga penamat dalam garis lurus, satu vektor.", facts: () => [["keseluruhan larian", `${M.DISP} m ke utara`], ["halaju purata", `${f(M.VEL_AVG, 1)} m/s ke utara`]] },
  runner: { text: "Pemain sayap, dilihat dari atas (andaian).", facts: () => [['time', `${M.RUN_S} s`]] },
  lane: { text: "Lorong 100 m, ditanda setiap 10 m; masa pecahan muncul apabila setiap tanda dilepasi.", facts: () => [["10 m pertama", `${f(M.SPLITS[0].split, 2)} s`], ["10 m terakhir", `${f(M.SPLITS[9].split, 2)} s`]] },
  sprinter: { text: "Seorang pelari pecut elit andaian: v = vmax(1 − e^(−t/τ)).", facts: s => [['time', `${f(Math.min(sprintT(s), M.T100), 2)} s`], ['position', `${f(Math.min(M.xAt(sprintT(s)), 100), 1)} m`]] },
  velocity: { text: "Halaju melawan masa: kecerunan ialah pecutan, luas ialah jarak yang dilari.", facts: s => [['velocity', `${f(M.vAt(sprintT(s)), 2)} m/s`], ['acceleration', `${f(M.aAt(sprintT(s)), 2)} m/s²`]] },
  ground: { text: "Trek menolak ke atas (tindak balas normal) dan ke hadapan (geseran pada kasut berpaku).", facts: () => [["tindak balas normal", `${f(M.W_SPRINT)} N`]] },
  athlete: { text: `Pelari pecut itu, ${M.SPRINT.m} kg.`, facts: () => [['weight', `${f(M.W_SPRINT)} N`], ['inertia', "ditentukan oleh jisimnya"]] },
  netforce: { text: "Daya hadapan tak seimbang. F = ma: ia mengecil apabila dia menghampiri laju maksimum.", facts: () => [["pada permulaan", `${f(M.F_START)} N`], [`selepas ${M.T_1S} s`, `${f(M.F_1S)} N`], [`selepas ${M.T_4S} s`, `${f(M.F_4S)} N`]] },
  weightreaction: { text: "Berat dan tindak balas normal: seimbang, jadi tiada pecutan menegak.", facts: () => [['each', `${f(M.W_SPRINT)} N`]] },
  vel: { text: "Halajunya, bertambah semasa daya bersih bertindak.", facts: () => [["laju maksimum", `${M.SPRINT.vmax} m/s`]] },
  floor: { text: "Tanah: ia menolak kembali atlet itu sekuat dia menolaknya.", facts: jf },
  jumper: { text: `Seorang atlet ${M.JUMP.m} kg melakukan lompat mencangkung (nombor andaian).`, facts: () => [['weight', `${f(M.J_W)} N`], ["ketinggian lompatan", `${f(M.J_H, 2)} m`]] },
  grf: { text: "Daya tindak balas tanah: tanah ke atas atlet. Apabila melebihi berat badan, dia memecut ke atas.", facts: s => [['now', `${f(jump(s).F)} N`], ['net', `${f(jump(s).F - (jump(s).F > 0 ? M.J_W : 0))} N`]] },
  onground: { text: "Tolakan atlet ke atas tanah: sama besar dan bertentangan arah dengan daya tindak balas tanah, bertindak ke atas tanah.", facts: s => [['now', `${f(jump(s).F)} N, ke bawah`]] },
  jweight: { text: "Berat: tarikan Bumi ke atas atlet, malar.", facts: () => [['weight', `${f(M.J_W)} N`]] },
  stiff: { text: "Pendaratan yang kaku menghentikan badan dalam masa yang singkat, jadi dayanya besar.", facts: () => [['time', `${M.DROP.stiff} s`], ["daya tambahan purata", `${f(M.F_STIFF)} N`], ['impulse', `${f(M.L_P)} N s`]] },
  soft: { text: "Pendaratan yang lembut membengkokkan sendi, menyebarkan impuls yang sama dalam masa yang lebih panjang.", facts: () => [['time', `${M.DROP.soft} s`], ["daya tambahan purata", `${f(M.F_SOFT)} N`], ['impulse', `${f(M.L_P)} N s`]] },
  thrower: { text: "Pelempar: seluruh penerbangan peluru ditentukan semasa dilepaskan.", facts: () => [['speed', `${M.SHOT.v} m/s`], ['angle', `${M.SHOT.deg}°`], ['height', `${M.SHOT.h} m`]] },
  path: { text: "Lintasan penerbangan, sebuah parabola. Titik pada masa yang sama jaraknya sama secara mengufuk.", facts: () => [['range', `${f(M.S_R, 2)} m`], ["masa penerbangan", `${f(M.S_T, 2)} s`], ['peak', `${f(M.S_TOP, 2)} m`]] },
  shot: { text: `Peluru ${M.SHOT.m} kg.`, facts: s => { const p = M.shotAt(shotT(s)); return [['time', `${f(shotT(s), 2)} s`], ['position', `${f(p.x, 1)} m melintang, ${f(Math.max(p.y, 0), 1)} m ke atas`]]; } },
  svel: { text: "Halaju dan komponen mengufuk serta menegaknya.", facts: s => { const p = M.shotAt(shotT(s)); return [['horizontal', `${f(p.vx, 2)} m/s (malar)`], ['vertical', `${f(p.vy, 2)} m/s`]]; } },
  gravity: { text: "Berat, satu-satunya daya semasa terbang: ia mengubah halaju menegak sebanyak 9.81 m/s setiap saat.", facts: () => [['weight', `${f(M.SHOT.m * M.G, 1)} N`], ['acceleration', `${M.G} m/s² ke bawah`]] },
  ghosts: { text: "Lontaran yang sama dilepaskan pada 30° dan pada 45°.", facts: () => [['30°', `${f(M.rangeOf(M.SHOT.v, 30, M.SHOT.h), 2)} m`], ['45°', `${f(M.rangeOf(M.SHOT.v, 45, M.SHOT.h), 2)} m`]] },
  optimum: { text: "Apabila dilepaskan di atas tanah, sudut terbaik kurang daripada 45°.", facts: () => [['optimum', `${f(M.S_OPT, 1)}°`], ['range', `${f(M.S_OPT_R, 2)} m`]] },
  angle: { text: "Sudut lepas disapu; laju dan ketinggian dikekalkan.", facts: s => { const d = M.sweepDeg(M.U(s, 'release')); return [['angle', `${f(d)}°`], ['range', `${f(M.rangeOf(M.SHOT.v, d, M.SHOT.h), 2)} m`]]; } },
  bar: { text: "Palang, dilihat dari hujung.", facts: () => [['height', `${M.FLOP.bar} m`]] },
  arch: { text: "Badan melengkung: kepala dan kaki tergantung di bawah palang pada kedua-dua sisi.", facts: () => [["dimodelkan sebagai", "satu lengkok"]] },
  center: { text: "Pusat jisim: ia mengikut parabola semasa terbang, dan di sini melepasi di bawah palang.", facts: () => [["pada ketika melintas", `${f(M.COM_Y, 2)} m ke atas`], ["di bawah palang sebanyak", `${f(M.COM_BELOW * 100)} cm`]] },
  stander: { text: "Apabila berdiri tegak, pusat jisim berhampiran pinggul.", facts: () => [['about', "55% daripada ketinggian"]] },
  ruler: { text: "Ujian lantunan untuk bola tenis: dijatuhkan ke atas konkrit, diukur hingga ke bahagian bawah bola.", facts: () => [['drop', `${M.ITF.drop} cm`], ["lantunan yang dibenarkan", `${M.ITF.lo}–${M.ITF.hi} cm`]] },
  tennis: { text: "Bola: setiap lantunan hanya mengembalikan sebahagian daripada lajunya.", facts: () => [['e', f(M.E_BALL, 2)], ["laju masuk, keluar", `${f(M.V_IN, 2)}, ${f(M.V_OUT, 2)} m/s`]] },
  heights: { text: "Ketinggian melawan masa: setiap lantunan mencapai e² daripada lantunan sebelumnya.", facts: () => [1, 2, 3].map(n => [`bounce ${n}`, `${f(M.heightN(n))} cm`]) },
  turf: { text: "Permukaan; bersama tapak kereta luncur, ia menentukan μ.", facts: () => [['μs', `${M.SLED.us}`], ['μk', `${M.SLED.uk}`]] },
  sled: { text: `Sebuah kereta luncur ${M.SLED.m} kg.`, facts: () => [["tindak balas normal", `${f(M.SLED_R)} N`]] },
  push: { text: "Tolakan atlet.", facts: s => [['now', `${f(M.pushAt(M.U(s, 'friction')))} N`]] },
  fric: { text: "Geseran: sama dengan tolakan semasa pegun, kemudian nilai kinetik semasa menggelongsor.", facts: s => [['now', `${f(M.frictionAt(M.U(s, 'friction')))} N`], ['state', M.slipAt(M.U(s, 'friction')) ? 'kinetic' : 'static']] },
  limits: { text: "Had pegun dan geseran kinetik.", facts: () => [["μs R", `${f(M.F_SMAX)} N`], ["μk R", `${f(M.F_K)} N`]] },
  wjumper: { text: "Lompatan skuat daripada halaman hukum ketiga.", facts: () => [["laju lepas landas", `${f(M.J_V, 2)} m/s`], ["jarak tolakan", `${f(M.J_D, 3)} m`]] },
  workdone: { text: "Kerja yang dilakukan oleh daya tindak balas tanah: daya × jarak.", facts: () => [['work', `${f(M.W_PUSH)} J`], ["kuasa purata", `${f(M.P_AVG)} W`]] },
  ke: { text: "Tenaga kinetik: ½mv².", facts: () => [["semasa lepas landas", `${f(M.KE_TO)} J`]] },
  pe: { text: "Tenaga keupayaan yang diperoleh sejak bahagian bawah mencangkung: mgh.", facts: () => [["semasa lepas landas", `${f(M.PE_PUSH)} J`], ["di titik tertinggi", `${f(M.PE_PUSH + M.PE_TOP)} J`]] },
  cyclist: { text: "Penunggang membongkok rendah: luas muka hadapan lebih kecil, C<sub>D</sub>A lebih rendah.", facts: () => [["C<sub>D</sub>A", `${M.CDA.tuck} m²`]] },
  bike: { text: "Basikal; roda dan engkolnya berputar mengikut laju.", facts: s => [['speed', `${f(M.rideV(M.U(s, 'drag')), 1)} m/s`]] },
  dragf: { text: "Seretan, semasa membongkok: ½ρv²C<sub>D</sub>A. Menggandakan laju menjadikannya empat kali ganda.", facts: s => { const v = M.rideV(M.U(s, 'drag')); return [['speed', `${f(v, 1)} m/s`], ['drag', `${f(M.dragOf(M.CDA.tuck, v), 1)} N`], ['power', `${f(M.dragOf(M.CDA.tuck, v) * v)} W`]]; } },
  upright: { text: "Penunggang yang sama duduk tegak.", facts: s => { const v = M.rideV(M.U(s, 'drag')); return [['drag', `${f(M.dragOf(M.CDA.upright, v), 1)} N`]]; } },
  speed: { text: "Halaju: laju melalui udara yang tenang.", facts: s => [['speed', `${f(M.rideV(M.U(s, 'drag')), 1)} m/s`]] },
  wall: { text: "Tembok pertahanan.", facts: () => [['distance', `${M.WALL} m`], ["bola melepasinya", `${f(-M.K_WALL_Y, 1)} m ke sisi`]] },
  goal: { text: "Mulut gol.", facts: () => [['width', `${2 * M.GOAL_HALF} m`]] },
  straight: { text: "Tanpa putaran, bola akan terbang lurus mengikut arah lancarannya.", facts: () => [["tersasar sebanyak", `${f(M.K_BEND, 1)} m dari pusat`]] },
  kick: { text: "Bola yang berputar dan lintasannya yang bengkok.", facts: () => [['speed', `${M.KICK.v} m/s`], ['bend', `${f(M.K_BEND, 1)} m`]] },
  magnusf: { text: "Daya Magnus, serenjang dengan lintasan, ke arah sisi yang permukaannya bergerak bersama udara yang melepasinya.", facts: () => [['force', `${f(M.K_F, 2)} N`], ["pecutan ke sisi", `${f(M.K_ACC, 1)} m/s²`]] },
  kvel: { text: "Halaju bola.", facts: () => [['speed', `${M.KICK.v} m/s`]] },
  plate: { text: "Plat daya: tolok terikan atau penderia piezoelektrik di bawah plat yang tegar.", facts: () => [['measures', "daya tindak balas tanah"]] },
  cmjumper: { text: `Seorang atlet ${M.CMJ.m} kg, lompatan gerak balas (jejak andaian).`, facts: () => [["ketinggian lompatan", `${f(100 * M.CMJ_H)} cm`]] },
  trace: { text: "Daya melawan masa. Luas di atas berat badan, tolak luas di bawahnya, ialah impuls bersih.", facts: () => [["halaju lepas landas", `${f(M.CMJ_V, 2)} m/s`], ["masa penerbangan", `${f(M.CMJ_FT, 2)} s`], ['peak', `${f(M.PEAK_BW, 1)} × berat badan`]] },
  bodyweight: { text: "Garis berat badan.", facts: () => [["berat badan", `${f(M.CMJ_W)} N`]] },
};
