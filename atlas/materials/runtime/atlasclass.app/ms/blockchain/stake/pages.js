// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every count, bound and duration comes from model.js (the proposers are drawn there for real).
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const n0 = v => v.toLocaleString('en-US');
const pc = (v, d = 1) => `${(100 * v).toFixed(d)}%`;
const at = (s, k) => M.T(s, k);

export const PAGES = [
  {
    kicker: "Bab 5", title: "Bukti pertaruhan", sub: "persetujuan yang dibeli dengan deposit",
    body: `
      <p class="lede">Bukti kerja menjadikan undi menelan belanja elektrik. <b>Bukti pertaruhan</b> menjadikannya menelan belanja wang yang dikunci dan boleh dirampas: pengesah mendepositkan syiling (<b>pertaruhan</b>nya) dan dipilih untuk mencadangkan blok mengikut kadar pertaruhan itu.</p>
      <p>Rajah ini memilih pencadang bagi setiap satu daripada ${M.SLOTS} slot dengan meng-hash nombor slot bersama benih rawak yang dikongsi dan melihat julat pertaruhan siapa yang dijatuhi hasilnya. Pengesah 6 memegang ${M.STAKES[5]} daripada ${M.TOTAL} ETH yang dipertaruhkan (${pc(M.STAKES[5] / M.TOTAL, 2)}), jadi bahagian saksamanya ialah ${(M.SLOTS * M.STAKES[5] / M.TOTAL).toFixed(0)} slot; ia dipilih ${M.COUNTS[5]} kali.</p>
      <p>Setiap nod boleh mengulang pemilihan itu, jadi semua orang bersetuju tentang siapa yang mencadangkan seterusnya. Ethereum mencampurkan kerawakan segar setiap epoch (RANDAO) supaya susunan tidak dapat diketahui jauh lebih awal.</p>
      <p>Memilih pencadang ialah bahagian yang mudah. Selebihnya bab ini tentang bagaimana sekumpulan pengesah, sebahagiannya mungkin tidak jujur, bersetuju tentang satu rantaian: toleransi kesalahan (5.1), kuorum (5.2), pusingan undi (5.3), kemuktamadan Ethereum (5.4), slashing (5.5) dan Merge (5.6).</p>`,
    cam: { target: [ST.select - 3, 3, 0], az: -4, el: 18, dist: 64 }, lit: 'counts', look: {}, scene: 'select',
    fig: "Pencadang dipilih mengikut pertaruhan",
  },
  {
    kicker: '5.1', title: "Toleransi kesalahan Byzantine", sub: "bersetuju apabila sesetengah nod berbohong",
    body: `
      <p class="lede">Nod yang ranap hanya menjadi senyap. Nod <b>Byzantine</b> boleh melakukan apa sahaja: berbohong, menghantar nilai berbeza kepada nod berbeza, atau bersekongkol. Namanya datang daripada kertas kerja Lamport, Shostak dan Pease pada 1982 tentang jeneral yang mesti bersetuju tentang satu rancangan apabila sebahagiannya pengkhianat.</p>
      <p>Keputusan mereka: dengan <i>f</i> nod Byzantine, persetujuan hanya mungkin jika terdapat sekurang-kurangnya</p>
      <div class="eq">${tex(String.raw`n \ge 3f + 1`)}</div>
      <p>nod kesemuanya. Dalam rajah, ${M.BFT_N} nod bertoleransi terhadap ${M.BFT_F} pembohong. Pembohong menghantar A kepada sesetengah nod dan B kepada yang lain, tetapi setiap nod jujur mendengar A daripada nod jujur yang lain dan mengikut majoriti.</p>
      ${tbl(["nod n", "pembohong yang boleh diterima f", 'quorum'], M.NTABLE.slice(0, 3).map(([n, f, q]) => [n, f, q]))}
      <p><b>Kuorum</b>, undi sepadan yang diperlukan untuk bertindak, ialah 2<i>f</i> + 1. Rantaian bukti pertaruhan mengira pertaruhan, bukan nod: selamat selagi kurang daripada satu pertiganya ialah Byzantine.</p>`,
    cam: { target: [ST.bft - 2, 1.6, 0], az: -4, el: 40, dist: 50 }, lit: 'traitor', look: {}, scene: 'bft',
    fig: "Seorang pembohong antara empat",
  },
  {
    kicker: '5.2', title: "Kuorum bertindih", sub: "mengapa dua pertiga ialah nombor ajaib",
    body: `
      <p class="lede">Mengapa kuorum 2<i>f</i> + 1? Kerana mana-mana dua kuorum mesti berkongsi satu nod jujur, jadi mereka tidak boleh meluluskan dua blok yang bercanggah.</p>
      <p>Dua kuorum bersaiz <i>q</i> daripada <i>n</i> berkongsi sekurang-kurangnya 2<i>q</i> − <i>n</i> ahli. Dengan <i>n</i> = ${M.QN} dan <i>q</i> = ${M.QQ}, itu ialah ${M.minOverlap(M.QN)} = <i>f</i> + 1. Paling banyak <i>f</i> = ${M.QF} daripadanya ialah Byzantine, jadi sekurang-kurangnya seorang pengesah jujur menandatangani kedua-duanya, dan pengesah jujur tidak sekali-kali menandatangani dua blok yang bercanggah.</p>
      <div class="eq">${tex(String.raw`2(2f+1) - (3f+1) = f + 1`)}</div>
      <p>Dengan kuorum yang lebih kecil, pertindihan itu boleh terdiri daripada Byzantine sepenuhnya, dan dua separuh rangkaian masing-masing boleh memuktamadkan blok yang berbeza. Perpecahan itu ialah kegagalan <b>keselamatan</b>.</p>
      <p>Harganya ialah <b>kebolehhidupan</b>: jika lebih daripada <i>f</i> pengesah luar talian, tiada kuorum terbentuk dan rantaian berhenti memuktamadkan sehingga mereka kembali. Sistem BFT memilih untuk berhenti dan bukannya membuat fork.</p>`,
    cam: { target: [ST.overlap - 1.5, 1, 1], az: -4, el: 52, dist: 56 }, lit: 'both', look: {}, scene: 'overlap',
    fig: "Dua kuorum, satu pertindihan",
  },
  {
    kicker: '5.3', title: "Pusingan undi", sub: "propose, prepare, commit",
    body: `
      <p class="lede">Protokol BFT klasik seperti PBFT (Castro dan Liskov, 1999) dan Tendermint (2014) bersetuju tentang setiap blok dalam pusingan undi.</p>
      <p><b>Ketua</b> mencadangkan blok. Dalam <b>prepare</b>, setiap pengesah memberitahu semua yang lain bahawa ia melihat blok itu; dengan kuorum mesej sepadan, ia tahu pengesah jujur melihat blok yang sama. Dalam <b>commit</b>, setiap satu memberitahu semua yang lain bahawa ia sedia; dengan kuorum mesej itu, ia membuat komit. Blok itu kemudian <b>muktamad</b>: tiada fork boleh membatalkannya.</p>
      <p>Rajah ini mengira mesej bagi ${M.RN} pengesah: ${M.PHASES.map(([p, k]) => `${k} to ${p}`).join(', ')}, ${M.MSGS} semuanya. Fasa semua-kepada-semua bertambah sebagai <i>n</i><sup>2</sup>: 100 pengesah akan memerlukan ${n0(M.msgs(100))} mesej setiap blok.</p>
      <p>Jika ketua rosak atau senyap, tamat masa mencetuskan <b>pertukaran pandangan</b> kepada ketua seterusnya. Bukti kerja tiada pusingan dan tiada saat muktamad, hanya bilangan pengesahan yang bertambah; kemuktamadan BFT adalah serta-merta tetapi mengehadkan bilangan pengesah yang boleh mengundi pada setiap blok.</p>`,
    cam: { target: [ST.rounds, 0.2, 0.4], az: 0, el: 62, dist: 60 }, lit: 'prepare', look: {}, scene: 'rounds',
    fig: "Mesej dalam satu pusingan",
  },
  {
    kicker: '5.4', title: "Kemuktamadan Ethereum", sub: "slot, epoch dan pusat semakan",
    body: `
      <p class="lede">Ethereum mempunyai terlalu banyak pengesah untuk kesemuanya mengundi pada setiap blok. Jadi ia membahagikan masa dan menyebarkan undi.</p>
      <p>Masa berjalan dalam <b>slot</b> ${M.SLOT_S} saat; setiap satu mempunyai seorang pencadang yang dipilih secara rawak. ${M.EPOCH_SLOTS} slot membentuk satu <b>epoch</b> selama ${M.EPOCH_S} saat (${M.EPOCH_MIN} minit), dan setiap pengesah aktif mengundi sekali setiap epoch.</p>
      <p>Slot pertama setiap epoch ialah <b>pusat semakan</b>. Apabila pengesah yang memegang dua pertiga pertaruhan mengundinya, ia <b>dibenarkan</b>; apabila pusat semakan seterusnya juga dibenarkan, yang pertama <b>dimuktamadkan</b>. Itu mengambil kira-kira ${M.FINAL_EPOCHS} epoch, ${M.FINAL_MIN} minit.</p>
      <p>Antara pusat semakan yang dimuktamadkan, peraturan pemilihan fork (LMD GHOST) memilih kepala rantaian daripada undi terkini, jadi blok terus tiba setiap slot. Campuran ini, yang dipanggil Gasper, mempunyai blok yang stabil seperti protokol rantaian terpanjang dan kemuktamadan BFT.</p>`,
    cam: { target: [ST.epochs + 1, 0.4, 0.4], az: 0, el: 54, dist: 70 }, lit: 'checkpoints', look: {}, scene: 'epochs',
    fig: "Epoch 32 slot, pusat semakan dimuktamadkan",
  },
  {
    kicker: '5.5', title: "Slashing", sub: "pertaruhan yang boleh dirampas",
    body: `
      <p class="lede">Nod Byzantine dalam bukti kerja membazirkan elektrik. Dalam bukti pertaruhan, pengesah yang menandatangani dua mesej yang bercanggah akan dikenakan <b>slashing</b>: sebahagian depositnya dimusnahkan dan ia dipaksa keluar.</p>
      <p>Dua kesalahan boleh dikenakan slashing: mencadangkan dua blok berbeza untuk satu slot, dan membuat pengesahan yang bercanggah dengan undi terdahulu (undi berganda, atau undi yang mengelilingi undi lain). Kedua-duanya dibuktikan oleh tandatangan pengesah itu sendiri, jadi sesiapa sahaja boleh mengemukakan bukti.</p>
      <p>Dalam rajah, pusat semakan A dan B yang bercanggah masing-masing mempunyai ${M.SQ} daripada ${M.SN} undi. Mereka bertindih pada ${M.SBOTH.length} pengesah, satu pertiga, dan setiap daripada mereka menandatangani kedua-duanya. Ini ialah <b>keselamatan bertanggungjawab</b>: dua pusat semakan muktamad yang bercanggah memerlukan sekurang-kurangnya satu pertiga pertaruhan untuk melanggar peraturan secara terbukti.</p>
      <p>Pengesah yang dikenakan slashing menunggu ${n0(M.SLASH_EPOCHS)} epoch (kira-kira ${M.SLASH_DAYS.toFixed(0)} hari) untuk keluar, dan penaltinya meningkat mengikut berapa ramai yang lain dikenakan slashing dalam tempoh itu: ${M.MULT} × bahagian mereka daripada semua pertaruhan. Jika satu pertiga dikenakan slashing bersama, mereka kehilangan hampir segala-galanya. Mengaktifkan pengesah memerlukan ${M.MIN_DEPOSIT} ETH; sejak 2025 seorang boleh memegang sehingga ${n0(M.MAX_EFFECTIVE)}.</p>`,
    cam: { target: [ST.slash, 1, 0], az: -4, el: 40, dist: 58 }, lit: 'slashed', look: {}, scene: 'slash',
    fig: "Satu pertiga pertaruhan menandatangani kedua-duanya",
  },
  {
    kicker: '5.6', title: "Merge", sub: "daripada bukti kerja kepada bukti pertaruhan",
    body: `
      <p class="lede">Ethereum dilancarkan pada 2015 dengan bukti kerja. Pada ${M.MERGE} ia bertukar kepada bukti pertaruhan tanpa berhenti: blok selepas pertukaran menyambung daripada rantaian yang sama, dengan akaun dan sejarah yang sama.</p>
      <p>Rantaian beacon bukti pertaruhan telah berjalan bersama sejak Disember 2020. Pada Merge, blok rantaian lama berhenti dilombong dan mula dicadangkan oleh pengesah rantaian beacon, satu bagi setiap slot ${M.SLOT_S} saat.</p>
      <p>Yayasan Ethereum menganggarkan pertukaran itu mengurangkan penggunaan tenaga rangkaian sebanyak kira-kira ${M.ENERGY_CUT}%: mengesah memerlukan komputer biasa, bukan gudang perkakasan perlombongan.</p>
      <p>Bukti pertaruhan mempunyai masalahnya sendiri. Kunci lama yang tidak lagi dipertaruhkan tidak memerlukan kos untuk disalahgunakan, jadi nod yang telah luar talian selama berbulan-bulan patut bermula daripada pusat semakan terkini yang dipercayainya (<b>subjektiviti lemah</b>). Dan pertaruhan cenderung berkumpul dalam perkhidmatan pertaruhan besar, yang menimbulkan persoalan tentang betapa terpencarnya pengesahan sebenarnya.</p>`,
    cam: { target: [ST.merge + 4, 0.8, 0], az: -4, el: 30, dist: 84 }, lit: 'merge', look: {}, scene: 'merge',
    fig: "Blok dilombong, kemudian slot disahkan",
  },
];

export const PLATES = {
  validators: { text: "Pengesah: setiap satu telah mengunci deposit. Setiap syiling di sini ialah 32 ETH.", facts: () => M.STAKES.map((s, i) => [`validator ${i + 1}`, `${s} ETH`]) },
  counts: { text: "Berapa kali setiap pengesah dipilih untuk mencadangkan slot.", facts: s => { const c = M.countTo(M.selectAt(at(s, 'select')).n); return c.map((k, i) => [`validator ${i + 1}`, k]); } },
  fair: { text: "Bahagian saksama: slot × pertaruhan ÷ jumlah pertaruhan.", facts: s => { const n = M.selectAt(at(s, 'select')).n; return M.STAKES.map((sk, i) => [`validator ${i + 1}`, (n * sk / M.TOTAL).toFixed(1)]); } },
  proposer: { text: "Pencadang slot ini: SHA-256 bagi benih dan nombor slot, modulo jumlah pertaruhan.", facts: s => { const n = M.selectAt(at(s, 'select')).n; return [['slot', n], ['validator', M.PICKS[n - 1] + 1]]; } },
  honest: { text: "Nod jujur menghantar nilai yang sama kepada semua orang dan mengikut majoriti apa yang didengarinya.", facts: () => [['nodes', M.BFT_N], ["pembohong yang boleh diterima", M.BFT_F]] },
  traitor: { text: "Nod Byzantine: di sini ia memberitahu sesetengah nod A dan yang lain B.", facts: () => [['bound', "n ≥ 3f + 1"]] },
  messages: { text: "Setiap nod menghantar nilainya kepada tiga yang lain.", facts: () => [['messages', M.BFT_N * (M.BFT_N - 1)]] },
  ring: { text: `${M.QN} pengesah, paling banyak ${M.QF} daripadanya Byzantine.`, facts: () => [['n', M.QN], ['f', M.QF], ['quorum', M.QQ]] },
  quorumA: { text: "Kuorum yang menandatangani blok A.", facts: () => [['size', M.QQ]] },
  quorumB: { text: "Kuorum yang menandatangani blok B yang bercanggah.", facts: () => [['size', M.QQ]] },
  both: { text: "Pengesah dalam kedua-dua kuorum: sekurang-kurangnya f + 1, jadi sekurang-kurangnya satu jujur.", facts: () => [['overlap', M.QBOTH.length], ["Byzantine paling banyak", M.QF]] },
  lines: { text: "Satu pengesah setiap baris; masa berjalan dari kiri ke kanan. Pengesah 1 mengetuai pusingan ini.", facts: () => [['validators', M.RN]] },
  propose: { text: "Ketua menghantar bloknya kepada semua orang.", facts: () => [['messages', M.PHASES[0][1]]] },
  prepare: { text: "Semua orang memberitahu semua orang blok mana yang dilihatnya.", facts: () => [['messages', M.PHASES[1][1]]] },
  commit: { text: "Semua orang memberitahu semua orang bahawa ia sedia untuk komit. Kuorum mesej ini menjadikan blok itu muktamad.", facts: () => [['messages', M.PHASES[2][1]], ["jumlah pusingan", M.MSGS]] },
  slots: { text: `Slot ${M.SLOT_S} saat, ${M.EPOCH_SLOTS} setiap epoch.`, facts: s => { const k = Math.floor(M.epochsAt(at(s, 'epochs')).slot); return [['slot', k], ['epoch', Math.floor(k / M.EPOCH_SLOTS) + 1]]; } },
  checkpoints: { text: "Pusat semakan: dibenarkan dengan dua pertiga pertaruhan, dimuktamadkan apabila yang seterusnya dibenarkan.", facts: s => { const k = M.epochsAt(at(s, 'epochs')).slot; return Array.from({ length: M.NEP }, (_, e) => [`epoch ${e + 1}`, M.status(e, k)]); } },
  stakers: { text: "Pengesah dengan pertaruhan yang sama.", facts: () => [['validators', M.SN], ['two-thirds', M.SQ]] },
  checkA: { text: "Pusat semakan A, dengan dua pertiga undi.", facts: () => [['votes', M.SQ]] },
  checkB: { text: "Pusat semakan B, bercanggah dengan A, juga dengan dua pertiga.", facts: () => [['votes', M.SQ]] },
  slashed: { text: "Pengesah yang menandatangani kedua-duanya: terbukti tidak jujur, dikenakan slashing.", facts: () => [['slashed', `${M.SBOTH.length} of ${M.SN}`], ["penalti korelasi", pc(M.corr(M.SBOTH.length / M.SN), 0)]] },
  powchain: { text: "Blok yang dilombong dengan bukti kerja, ketika Ethereum berjalan dari 2015.", facts: () => [['until', M.MERGE]] },
  poschain: { text: "Blok yang dicadangkan oleh pengesah, satu setiap slot.", facts: () => [['slot', `${M.SLOT_S} s`]] },
  merge: { text: `Merge, ${M.MERGE}: rantaian yang sama, kini dipersetujui melalui pertaruhan.`, facts: () => [["tenaga dijimatkan", `kira-kira ${M.ENERGY_CUT}%`]] },
};
