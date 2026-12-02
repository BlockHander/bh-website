// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const mv = v => `${v < 0 ? '−' : '+'}${Math.abs(v)} mV`;
const pt = k => M.PARTS.find(p => p.key === k);
const rg = k => M.REGIONS.find(r => r.key === k);
const region = s => M.REGIONS[M.cycle(s, 'brain', M.REGIONS.length).k];

export const PAGES = [
  {
    kicker: "Bab 4", title: "Sistem saraf dan deria", sub: "neuron, isyarat, otak dan saraf tunjang, refleks, sistem autonomi dan mata",
    body: `
      <p class="lede">Sistem saraf ialah sistem kawalan badan yang pantas. Ia mengesan perubahan, memutuskan maksudnya, dan mengarahkan tindak balas, selalunya dalam sepecahan saat.</p>
      <p>Ia mempunyai dua bahagian, yang diwarnakan oleh rajah:</p>
      <ul>
        <li><b>Sistem saraf pusat (SSP)</b> (merah): otak dan saraf tunjang. Ia mengintegrasikan: ia menerima maklumat, membandingkannya dengan apa yang sudah diketahui dan memutuskan apa yang perlu dilakukan.</li>
        <li><b>Sistem saraf periferi (SSPT)</b> (biru): setiap saraf di luar SSP, ${M.NERVES.cranial} pasang saraf kranium daripada otak dan ${M.NERVES.spinal} pasang saraf spina daripada saraf tunjang.</li>
      </ul>
      <p>Isyarat dalam SSPT berjalan dua arah. Isyarat <b>aferen</b> (deria) bergerak <i>masuk</i> ke SSP daripada reseptor; isyarat <b>eferen</b> (motor) bergerak <i>keluar</i> daripada SSP ke efektor, iaitu otot dan kelenjar. Bahagian eferen terbahagi lagi: sistem saraf <b>somatik</b> mengawal otot rangka (secara sedar), dan sistem saraf <b>autonomi</b> mengawal otot jantung, otot licin dan kelenjar (secara tidak sedar).</p>
      <p>Otak mempunyai kira-kira ${M.NEURONS} bilion neuron. Bab ini mengikuti isyarat daripada satu neuron hingga ke seluruh sistem: bagaimana neuron mencetus dan berhubung, bagaimana otak dan saraf tunjang tersusun, bagaimana refleks berfungsi, sistem autonomi, dan mata sebagai contoh deria khas.</p>`,
    cam: { target: [ST.divisions, 4.6, 0], az: -14, el: 8, dist: 30 }, lit: 'cns', look: {}, scene: 'divisions',
    fig: "Pusat dan periferi",
  },
  {
    kicker: '4.1', title: "Neuron dan glia", sub: "bahagian neuron; sel penyokong",
    body: `
      <p class="lede">Tisu saraf mempunyai dua jenis sel: <b>neuron</b>, yang membawa isyarat, dan <b>sel glia</b> (neuroglia), yang menyokong, melindungi dan menebatnya.</p>
      ${tbl(['part', 'does'], M.PARTS.map(p => [p.name, p.does]))}
      <p>Isyarat sentiasa berjalan satu arah: masuk ke dendrit dan badan sel, keluar sepanjang akson ke terminal. Apabila mielin menutupi akson, isyarat melompat dari satu celah dalam mielin (<b>nodus Ranvier</b>) ke yang seterusnya. <b>Konduksi saltatori</b> ini, yang ditunjukkan oleh rajah, jauh lebih laju daripada konduksi sepanjang akson tanpa mielin.</p>
      ${tbl(["sel glia", 'where', 'does'], M.GLIA)}
      <p>Neuron dikelaskan mengikut tugasnya: <b>neuron deria</b> membawa isyarat masuk daripada reseptor, <b>neuron motor</b> membawanya keluar ke efektor, dan <b>interneuron</b>, sepenuhnya dalam SSP, menghubungkan kedua-duanya. Neuron matang hidup lama tetapi jarang membahagi, sebab itulah kerosakan pada otak dan saraf tunjang pulih dengan teruk; dalam <b>sklerosis berbilang</b> sistem imun memusnahkan mielin SSP, melambatkan atau menyekat isyarat.</p>`,
    cam: { target: [ST.neuron - 0.6, 3.4, 0], az: -8, el: 10, dist: 50 }, lit: 'myelin', look: {}, scene: 'neuron',
    fig: "Bahagian-bahagian neuron",
  },
  {
    kicker: '4.2', title: "Potensi tindakan", sub: "potensial rehat, ambang, depolarisasi dan repolarisasi",
    body: `
      <p class="lede">Isyarat neuron bersifat elektrik: pembalikan voltan yang singkat merentasi membrannya, dibawa oleh ion yang mengalir melalui saluran.</p>
      <ul>
        <li><b>Potensial membran rehat</b>: semasa rehat bahagian dalam kira-kira ${mv(M.AP.rest)} berbanding bahagian luar. <b>Pam natrium–kalium</b> mengekalkannya di situ, menggunakan ATP untuk memindahkan ${M.PUMP.na} Na⁺ keluar bagi setiap ${M.PUMP.k} K⁺ masuk, jadi natrium tertumpu di luar dan kalium di dalam, dan kalium bocor keluar melalui saluran terbuka.</li>
        <li><b>Ambang</b>: rangsangan mendepolarisasikan membran. Jika ia mencapai kira-kira ${mv(M.AP.thresh)} (biru), saluran natrium berpintu voltan terbuka.</li>
        <li><b>Depolarisasi</b>: Na⁺ meluru masuk (merah) dan bahagian dalam berayun ke kira-kira ${mv(M.AP.peak)}.</li>
        <li><b>Repolarisasi</b>: saluran natrium tertutup dan saluran kalium berpintu voltan terbuka; K⁺ mengalir keluar (biru) dan voltan jatuh, melampaui ke <b>hiperpolarisasi</b> yang singkat sebelum membran kembali rehat.</li>
      </ul>
      <p>Potensial tindakan bersifat <b>semua-atau-tiada</b>: di bawah ambang tiada apa-apa berlaku; di atasnya, puncaknya sentiasa sama saiz. Rangsangan yang lebih kuat memberi puncak yang lebih kerap, bukan yang lebih besar. Semasa <b>tempoh refraktori</b> membran tidak dapat mencetus semula dengan serta-merta, yang memastikan isyarat bergerak ke hadapan sepanjang akson. Paksi masa dalam rajah ialah ilustrasi; puncak sebenar mengambil masa beberapa milisaat.</p>`,
    cam: { target: [ST.ap, 4.6, 0], az: -6, el: 6, dist: 40 }, lit: 'trace', look: {}, scene: 'ap',
    fig: "Potensial tindakan",
  },
  {
    kicker: '4.2', title: "Sinaps", sub: "kalsium, pembebasan neurotransmiter, reseptor",
    body: `
      <p class="lede">Pada kebanyakan sinaps, isyarat elektrik tidak dapat melompati celah antara sel. Ia ditukar menjadi isyarat kimia dan kembali semula.</p>
      <ol>
        <li>Potensial tindakan sampai ke <b>terminal akson</b>.</li>
        <li><b>Saluran kalsium</b> berpintu voltan terbuka dan Ca²⁺ mengalir masuk.</li>
        <li>Kalsium menyebabkan <b>vesikel sinaps</b> bercantum dengan membran dan melepaskan <b>neurotransmiter</b> ke dalam <b>celah sinaps</b>.</li>
        <li>Neurotransmiter meresap merentas dan mengikat <b>reseptor</b> pada sel pascasinaps, membuka saluran ion. Bergantung pada ion, sel seterusnya dirangsang (digerakkan ke arah ambang) atau direncat (digerakkan menjauhi ambang).</li>
        <li>Isyarat tamat apabila neurotransmiter dipecahkan oleh enzim (asetilkolinesterase memecahkan asetilkolina) atau diambil semula ke dalam terminal (pengambilan semula).</li>
      </ol>
      <p>Satu neuron mungkin menerima beribu-ribu sinaps. Sama ada ia mencetus bergantung pada jumlah semua input perangsang dan perencat yang tiba di bukit aksonnya.</p>
      <p>Neurotransmiter biasa: <b>asetilkolina</b> (pada otot rangka, dan di seluruh sistem parasimpatetik), <b>norepinefrina</b> (kebanyakan sasaran simpatetik), <b>glutamat</b> (perangsang utama dalam otak), <b>GABA</b> (perencat utama), <b>dopamina</b> dan <b>serotonin</b>. Banyak dadah bertindak di sini, meniru, menyekat atau memanjangkan sesuatu neurotransmiter.</p>`,
    cam: { target: [ST.synapse - 2, 3.8, 0], az: -10, el: 8, dist: 40 }, lit: 'nt', look: {}, scene: 'synapse',
    fig: "Merentasi sinaps",
  },
  {
    kicker: '4.3', title: "Otak dan saraf tunjang", sub: "serebrum, diensefalon, batang otak, serebelum; saraf tunjang",
    body: `
      <p class="lede">Otak dibahagikan kepada kawasan yang masing-masing mengetuai tugas tertentu, walaupun hampir semuanya menggunakan beberapa kawasan serentak. Rajah menyalakannya satu demi satu, dengan bahagian depan otak di sebelah kiri.</p>
      ${tbl(['region', 'leads'], M.REGIONS.map(r => [r.name, r.does]))}
      <ul>
        <li><b>Serebrum</b>, bahagian terbesar, terdiri daripada dua hemisfera yang dicantumkan oleh korpus kalosum. Permukaannya, <b>korteks serebrum</b>, ialah jirim kelabu (badan sel) yang berlipat menjadi bonjol (girus) dan alur (sulkus); di bawahnya ialah jirim putih (akson bermielin). Setiap hemisfera kebanyakannya mengesan dan mengawal sebelah badan yang bertentangan.</li>
        <li><b>Diensefalon</b>, di tengah, terdiri daripada talamus dan hipotalamus.</li>
        <li><b>Batang otak</b> (otak tengah, pons, medula) menjalankan fungsi penting; kerosakan di sini selalunya membawa maut.</li>
        <li><b>Serebelum</b> membandingkan gerakan yang dirancang dengan gerakan yang dibuat dan membetulkannya.</li>
      </ul>
      <p>Otak dan saraf tunjang dilindungi oleh tulang, oleh tiga selaput (<b>meninges</b>: dura mater, araknoid, pia mater), oleh <b>bendalir serebrospina</b> yang melindunginya daripada hentakan, dan oleh <b>sawar darah–otak</b>. <b>Saraf tunjang</b> membawa isyarat deria ke atas dan isyarat motor ke bawah, dan menjalankan refleks dengan sendirinya. Dalam saraf tunjang, jirim kelabu berada di dalam, berbentuk rama-rama, dengan jirim putih di sekelilingnya.</p>`,
    cam: { target: [ST.brain + 0.8, 4.6, 0], az: -8, el: 6, dist: 44 }, lit: 'frontal', look: {}, scene: 'brain',
    fig: "Kawasan otak",
  },
  {
    kicker: '4.4', title: "Arka refleks", sub: "reseptor, neuron deria, pusat integrasi, neuron motor, efektor",
    body: `
      <p class="lede"><b>Refleks</b> ialah tindak balas yang pantas, automatik dan tidak dipelajari terhadap sesuatu rangsangan. Banyak refleks dikendalikan oleh saraf tunjang sahaja, sebelum otak pun mengetahuinya.</p>
      <p>Setiap refleks berjalan di sepanjang laluan lima bahagian yang sama, iaitu <b>arka refleks</b>, dan rajah menjalankan sentakan lutut (refleks patela):</p>
      ${tbl(['', 'part', "dalam sentakan lutut"], M.ARC.map((a, i) => [`${i + 1}`, a, M.ARC_SAY[i]]))}
      <p>Sentakan lutut ialah refleks <b>monosinaps</b>: neuron deria bersinaps terus pada neuron motor dalam saraf tunjang, jadi ia salah satu tindak balas yang paling pantas yang dibuat oleh badan. Kebanyakan refleks ialah <b>polisinaps</b>, dengan interneuron di antaranya: menarik tangan daripada dapur yang panas menggunakan interneuron untuk mengecutkan otot fleksor dan, pada masa yang sama, mengendurkan otot ekstensor yang berlawanan.</p>
      <p>Doktor menguji refleks kerana setiap satu memeriksa satu litar yang lengkap: reseptor, saraf, aras tertentu saraf tunjang dan otot. Refleks yang tiada atau berlebihan membantu mengesan tempat kerosakan.</p>`,
    cam: { target: [ST.reflex - 1, 5.6, 0], az: -6, el: 6, dist: 42 }, lit: 'sensory', look: {}, scene: 'reflex',
    fig: "Sentakan lutut",
  },
  {
    kicker: '4.5', title: "Sistem saraf autonomi", sub: "simpatetik dan parasimpatetik",
    body: `
      <p class="lede">Sistem saraf autonomi mengawal organ tanpa kawalan sedar. Kedua-dua bahagiannya kebanyakannya sampai ke organ yang sama dan menolaknya ke arah yang bertentangan.</p>
      ${tbl(M.ANS[0], M.ANS.slice(1))}
      <p>Bahagian <b>simpatetik</b> (merah) menyediakan badan untuk bertindak, “lawan atau lari”: jantung berdenyut lebih laju dan mengepam lebih kuat, saluran udara melebar, darah beralih ke otot rangka, pencernaan diperlahankan, dan medula adrenal membebaskan epinefrina. Bahagian <b>parasimpatetik</b> (biru) memulihkan dan menjimatkan, “rehat dan cerna”: ia memperlahankan jantung melalui <b>saraf vagus</b> dan mempercepat pencernaan.</p>
      <p>Tidak seperti sistem somatik, yang sampai ke otot rangka dengan satu neuron, laluan autonomi menggunakan <b>dua</b>: neuron praganglion dari SSP ke ganglion, dan neuron pascaganglion dari ganglion ke organ. Rajah menukar-ganti kedua-dua bahagian pada jantung, dengan kadar ilustrasi.</p>`,
    cam: { target: [ST.ans, 5.0, 0], az: -6, el: 6, dist: 34 }, lit: 'symp', look: {}, scene: 'ans',
    fig: "Dua bahagian, satu jantung",
  },
  {
    kicker: '4.6', title: "Deria khas: mata", sub: "pemfokusan, retina, dan deria khas yang lain",
    body: `
      <p class="lede">Deria khas mempunyai reseptornya terkumpul dalam organ khas di kepala. Mata ialah contoh terbaik bagaimana organ deria menukar tenaga menjadi isyarat saraf.</p>
      ${tbl(['part', 'does'], M.EYE_PARTS)}
      <p>Cahaya dibengkokkan (dibiaskan) oleh kornea dan kemudian kanta untuk difokuskan pada retina. Imejnya terbalik dan bertukar sisi; otak memahaminya. Untuk memfokus pada objek yang <b>dekat</b>, otot silia mengecut, kanta membulat dan membengkokkan cahaya lebih banyak: <b>akomodasi</b>. Untuk objek yang <b>jauh</b>, kanta menjadi leper. Rajah menggerakkan objek dekat dan jauh.</p>
      <p>Masalah pemfokusan yang biasa: dalam <b>miopia</b> (rabun jauh) mata terlalu panjang dan objek jauh difokus di hadapan retina; dalam <b>hiperopia</b> (rabun dekat) mata terlalu pendek; apabila meningkat usia, kanta mengeras dan pemfokusan dekat gagal (<b>presbiopia</b>).</p>
      ${tbl(['sense', 'receptor', 'stimulus'], M.SENSES)}`,
    cam: { target: [ST.eye - 2, 3.4, 0], az: -10, el: 18, dist: 34 }, lit: 'lens', look: {}, scene: 'eye',
    fig: "Mata memfokus",
  },
];

const prt = k => ({ text: `${pt(k).name}: ${pt(k).does}.`, facts: s => [["diterangi sekarang", M.PARTS[M.cycle(s, 'neuron', M.PARTS.length).k].name]] });
const reg = k => ({ text: `${rg(k).name}: ${rg(k).does}.`, facts: s => [["diterangi sekarang", region(s).name]] });
export const PLATES = {
  bodyN: { text: "Badan yang lut sinar, untuk menunjukkan sistem saraf.", facts: () => [["saraf kranium", `${M.NERVES.cranial} pairs`], ["saraf spina", `${M.NERVES.spinal} pairs`]] },
  cns: { text: "Sistem saraf pusat: otak dan saraf tunjang.", facts: () => [["neuron dalam otak", `kira-kira ${M.NEURONS} bilion`]] },
  pns: { text: "Sistem saraf periferi: saraf dan ganglion di luar SSP.", facts: () => [['divisions', "somatik dan autonomi"]] },
  signalsN: { text: "Isyarat dalam SSPT: aferen (biru) masuk daripada deria, eferen (merah) keluar ke otot dan kelenjar.", facts: () => [['afferent', 'sensory'], ['efferent', 'motor']] },
  dendrites: prt('dendrites'), soma: prt('soma'), hillock: prt('hillock'), axon: prt('axon'), myelin: prt('myelin'), terminals: prt('terminals'),
  impulse: { text: "Potensial tindakan melompat dari nodus ke nodus sepanjang akson bermielin: konduksi saltatori.", facts: () => [["lebih laju daripada", "konduksi sepanjang akson tanpa mielin"]] },
  trace: { text: "Potensial membran pada satu tempat di akson apabila potensial tindakan melaluinya (pemasaan ilustrasi).", facts: s => { const t = M.tAt(M.U(s, 'ap')); return [['now', `${Math.round(M.vAt(Math.min(Math.max(t, 0), M.T.span)))} mV`], ['phase', M.phaseAt(t)]]; } },
  threshold: { text: "Ambang: voltan apabila saluran natrium berpintu voltan terbuka dan puncak pasti berlaku.", facts: () => [['about', mv(M.AP.thresh)]] },
  membrane: { text: "Satu petak membran dengan saluran Na⁺ berpintu voltan dan saluran K⁺.", facts: () => [['pump', `${M.PUMP.na} Na⁺ keluar, ${M.PUMP.k} K⁺ masuk, bagi setiap ATP`]] },
  ionsAP: { text: "Na⁺ mengalir masuk semasa depolarisasi; K⁺ mengalir keluar semasa repolarisasi.", facts: s => [['now', M.phaseAt(M.tAt(M.U(s, 'ap')))]] },
  pre: { text: "Terminal akson prasinaps.", facts: s => [['now', M.synStep(M.U(s, 'synapse'))]] },
  post: { text: "Sel pascasinaps: neuron lain, gentian otot atau sel kelenjar.", facts: () => [['response', "dirangsang atau direncat"]] },
  receptors: { text: "Reseptor: saluran ion berpintu ligan yang terbuka apabila neurotransmiter mengikat.", facts: () => [['specific', "masing-masing mengikat satu neurotransmiter"]] },
  nt: { text: "Molekul neurotransmiter merentasi celah.", facts: s => [['now', M.synStep(M.U(s, 'synapse'))]] },
  caS: { text: "Ion kalsium memasuki terminal: pencetus pembebasan.", facts: () => [['through', "saluran Ca²⁺ berpintu voltan"]] },
  frontal: reg('frontal'), parietal: reg('parietal'), temporal: reg('temporal'), occipital: reg('occipital'), cerebellum: reg('cerebellum'),
  thalamus: reg('thalamus'), hypothalamus: reg('hypothalamus'), midbrain: reg('midbrain'), pons: reg('pons'), medulla: reg('medulla'),
  cordB: { text: "Saraf tunjang keluar dari tengkorak melalui foramen magnum.", facts: () => [["saraf spina", `${M.NERVES.spinal} pairs`]] },
  legR: { text: "Kaki, diketuk di bawah tempurung lutut.", facts: () => [['reflex', "patela (sentakan lutut)"]] },
  quad: { text: "Kuadrisep: diregang oleh ketukan, ia mengecut sebagai tindak balas.", facts: () => [['role', 'effector']] },
  cordR: { text: "Saraf tunjang dalam keratan rentas: jirim kelabu di dalam, jirim putih di luar.", facts: () => [["sentakan lutut", "satu sinaps (monosinaps)"]] },
  sensory: { text: "Neuron deria: badan selnya terletak dalam ganglion akar dorsal di sebelah saraf tunjang.", facts: () => [["memasuki saraf tunjang", "melalui akar dorsal"]] },
  motor: { text: "Neuron motor: badan selnya berada dalam jirim kelabu saraf tunjang.", facts: () => [["meninggalkan saraf tunjang", "melalui akar ventral"]] },
  tap: { text: "Ketukan meregangkan tendon patela dan kuadrisep.", facts: () => [['stimulus', 'stretch']] },
  cnsA: { text: "Tempat laluan autonomi bermula: batang otak dan saraf tunjang sakral (parasimpatetik), saraf tunjang torasik dan lumbar (simpatetik).", facts: () => [['parasympathetic', 'craniosacral'], ['sympathetic', 'thoracolumbar']] },
  heartA: { text: "Jantung, dilajukan oleh isyarat simpatetik dan diperlahankan oleh isyarat parasimpatetik (kadar ilustrasi).", facts: s => [['now', M.cycle(s, 'ans', 2).k ? "parasimpatetik: lebih perlahan" : "simpatetik: lebih laju"]] },
  symp: { text: "Laluan simpatetik: gentian praganglion pendek ke ganglion rantai di sebelah saraf tunjang, gentian pascaganglion panjang ke jantung.", facts: () => [["pascaganglion membebaskan", 'norepinephrine']] },
  para: { text: "Laluan parasimpatetik: gentian praganglion panjang dalam saraf vagus ke ganglion di jantung, gentian pascaganglion pendek.", facts: () => [["kedua-dua gentian membebaskan", 'acetylcholine']] },
  eyeball: { text: "Mata dalam keratan mengufuk.", facts: () => M.EYE_PARTS.slice(0, 3) },
  retina: { text: "Retina, dengan saraf optik keluar daripadanya.", facts: () => [['rods', "cahaya malap, tiada warna"], ['cones', "warna dan perincian"]] },
  lens: { text: "Kanta mengubah bentuk untuk memfokus: lebih bulat untuk dekat, lebih leper untuk jauh.", facts: s => [['now', M.focusAt(M.U(s, 'eye')) > 0.5 ? "dekat: bulat" : "jauh: leper"]] },
  objectE: { text: "Objek bergerak lebih dekat dan lebih jauh.", facts: () => [["imej pada retina", "terbalik"]] },
  rays: { text: "Sinar cahaya dari bahagian atas objek, dibengkokkan oleh kanta untuk bertemu pada retina di bawah bahagian tengah.", facts: () => [['image', 'inverted']] },
};
