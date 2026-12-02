// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every sequence and number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const sci = x => { const e = Math.floor(Math.log10(x)), m = x / 10 ** e; return `${m.toFixed(1)} × 10<sup>${e}</sup>`; };
const codons = s => s.match(/.{1,3}/g).join(' ');

export const PAGES = [
  {
    kicker: "Bab 6", title: "Mutasi dan pembaikan", sub: "bagaimana DNA berubah, dan bagaimana sel membetulkannya",
    body: `
      <p class="lede">DNA disalin dengan sangat sedikit ralat, tetapi bukan tanpa ralat, dan ia rosak setiap hari oleh bahan kimia, sinaran dan ketidakstabilannya sendiri. Perubahan dalam jujukan yang diwarisi ialah <b>mutasi</b>.</p>
      <p>Mutasi ialah bahan mentah evolusi dan punca penyakit genetik dan kanser. Bab ini mengelaskannya mengikut saiz, daripada satu bes hingga seluruh set kromosom, menunjukkan bagaimana ahli genetik membuktikan bahawa ia berlaku secara rawak dan bagaimana mereka menguji bahan kimia yang menyebabkannya, dan mengikuti sistem pembaikan yang mengekalkan kadar ralat hampir satu dalam satu bilion.</p>`,
    cam: { target: [ST.subst, 0.2, 0], az: -10, el: 8, dist: 27 }, lit: 'mrnaMut', look: {}, scene: 'subst',
    fig: "Satu kodon, empat mutasi",
  },
  {
    kicker: '6.1', title: "Mutasi titik", sub: "satu bes berubah, bertambah atau hilang",
    body: `
      <p class="lede">Rajah menunjukkan permulaan mRNA β-globin manusia, ${codons(M.HBB)}, dan protein yang dikodkannya. Metionin pertama dikeluarkan, jadi asid amino keenam ialah glutamat yang dikodkan oleh GAG.</p>
      <table class="data">
        <tr><th>mutasi</th><th>kodon 6</th><th>protein bermula dari situ</th></tr>
        ${M.MUTS.map(m => `<tr><td>${m.name}</td><td>${m.seq.slice(M.AT6, M.AT6 + 3)}</td><td>${m.protein.slice(6).join('-')}</td></tr>`).join('')}
      </table>
      <p>Mutasi <b>senyap</b> (sinonim) menukar sesuatu kodon kepada kodon lain untuk asid amino yang sama, selalunya pada bes ketiga. Mutasi <b>salah erti</b> menukar asid amino. GAG → GUG, glutamat kepada valina, ialah mutasi sel sabit: valina menyebabkan hemoglobin tanpa oksigen melekat bersama dalam gentian panjang yang membengkokkan sel darah merah menjadi bentuk sabit. Mutasi <b>tak bermakna</b> menghasilkan kodon henti dan memendekkan protein. Menyisipkan atau menghapuskan bilangan bes yang bukan gandaan tiga ialah <b>anjakan bingkai</b>: setiap kodon selepasnya dibaca dalam bingkai yang salah, biasanya sehingga kodon henti muncul.</p>
      <p>Penggantian bes ada dua jenis. <b>Transisi</b> menukar purin dengan purin (A ↔ G) atau pirimidin dengan pirimidin (C ↔ T). <b>Transversi</b> menukar purin dengan pirimidin atau sebaliknya. Daripada ${M.SUBS.length} perubahan yang mungkin, ${M.N_TRANSITIONS} ialah transisi dan ${M.N_TRANSVERSIONS} transversi, namun transisi lebih lazim dalam genom sebenar: pasangan salah yang menyebabkannya lebih sesuai dengan heliks.</p>
      <p>Mutasi <b>ke hadapan</b> mengubah jenis liar; mutasi <b>balikan</b> (pembalikan) memulihkannya. Mutasi <b>penindas</b> di tempat lain menyembunyikan kesan mutasi pertama tanpa membatalkannya.</p>`,
    cam: { target: [ST.subst, 0.2, 0], az: 0, el: 3, dist: 26 }, lit: 'protein', look: {}, scene: 'subst',
    fig: "Senyap, salah erti, tak bermakna, anjakan bingkai",
  },
  {
    kicker: '6.2', title: "Mutasi berlaku secara rawak", sub: "ujian fluktuasi",
    body: `
      <p class="lede">Bakteria yang terdedah kepada virus tidak lama kemudian mengandungi sel rintang. Adakah virus yang menyebabkan kerintangan, atau mutan rintang sudah ada? Pada 1943, Salvador Luria dan Max Delbrück menjawabnya dengan ujian varians.</p>
      <p>Jika virus mengaruh kerintangan, setiap kultur yang sama saiz sepatutnya memberi bilangan koloni rintang yang hampir sama, berbeza hanya secara kebetulan, jadi varians hampir sama dengan min. Jika mutasi berlaku secara rawak semasa pertumbuhan, kultur tempat satu mutasi timbul awal penuh dengan keturunan rintang (suatu <b>jackpot</b>), dan kebanyakan kultur tiada: varians jauh melebihi min.</p>
      <p>Rajah menggunakan kiraan hipotesis mengikut corak yang mereka temui. Dua puluh kultur berasingan, masing-masing dicetak dengan fag: min ${M.mean(M.CULTURES)}, varians ${Math.round(M.variance(M.CULTURES))}. Dua puluh sampel daripada satu kultur besar: min ${M.mean(M.SAMPLES)}, varians ${M.variance(M.SAMPLES).toFixed(1)}, seperti yang dijangka daripada pensampelan sahaja. Mutasi itu sudah ada sebelum virus. Joshua dan Esther Lederberg menunjukkan perkara yang sama pada 1952 melalui pemplatan replika: koloni rintang berada di tempat yang sama pada salinan plat yang tidak pernah bertemu pemilihan itu.</p>
      <p>Kultur-kultur itu juga memberikan <b>kadar mutasi</b>. Mutasi timbul secara rawak, jadi bilangan setiap kultur mengikut taburan Poisson, dan bahagian kultur yang tiada mutasi ialah P₀ = e<sup>−m</sup>. Di sini P₀ = ${M.CULTURES.filter(x => x === 0).length}/${M.CULTURES.length}, jadi m = −ln ${M.P0} = ${M.M_MUT.toFixed(2)} mutasi setiap kultur. Dibahagi dengan ${sci(M.FLUCT.cells)} sel yang dicapai setiap kultur, kadarnya kira-kira ${sci(M.MU)} setiap pembahagian sel.</p>`,
    cam: { target: [ST.fluct - 0.4, -0.6, 0], az: 0, el: 3, dist: 27 }, lit: 'cultures', look: {}, scene: 'fluct',
    fig: "Jackpot berbanding hingar pensampelan",
  },
  {
    kicker: '6.3', title: "Mutagen", sub: "dan ujian Ames",
    body: `
      <p class="lede">Mutasi yang timbul tanpa punca luar ialah <b>spontan</b>: ralat dalam replikasi, bentuk bes yang jarang, dan kerosakan seperti kehilangan satu bes atau pendeaminaan C kepada U. <b>Mutagen</b> menaikkan kadarnya.</p>
      <table class="data">
        <tr><th>jenis</th><th>contoh</th><th>apa yang dilakukannya</th></tr>
        ${M.MUTAGENS.map(([k, e, w]) => `<tr><td>${k}</td><td>${e}</td><td>${w}</td></tr>`).join('')}
      </table>
      <p>Kebanyakan karsinogen ialah mutagen, jadi Bruce Ames membina ujian pantas berdasarkannya. Strain <i>Salmonella</i> dengan mutasi dalam gen <i>his</i> tidak boleh menghasilkan histidina dan tidak tumbuh tanpanya. Apabila dicetak pada medium yang mengandungi histidina sedikit sahaja, ia membentuk koloni hanya jika sel bermutasi kembali kepada <i>his</i><sup>+</sup>. Sesetengah strain berbalik melalui penggantian bes, yang lain melalui anjakan bingkai, jadi ujian ini menunjukkan jenis yang disebabkan oleh sesuatu bahan kimia.</p>
      <p>Banyak bahan kimia menjadi mutagen hanya selepas enzim hati memprosesnya, jadi ekstrak hati tikus (S9) ditambah. Dalam plat hipotesis rajah, kawalan mempunyai ${M.AMES.control} koloni revertan dan bahan kimia ujian ${M.AMES.test}, iaitu ${M.FOLD.toFixed(2)} kali ganda. Petua lazim menganggap keputusan positif pada ${M.AMES.rule} kali kawalan atau lebih, meningkat dengan dos.</p>`,
    cam: { target: [ST.ames, 0, 0], az: 0, el: 3, dist: 25 }, lit: 'testPlate', look: {}, scene: 'ames',
    fig: "Revertan: kawalan dan ujian",
  },
  {
    kicker: '6.4', title: "Pembaikan DNA", sub: "penyemakan baca, pembaikan ketakpadanan, eksisi",
    body: `
      <p class="lede">Polimerase memilih bes yang betul pada kebanyakan masa; beberapa sistem kemudian menangkap sebahagian besar apa yang terlepas.</p>
      <table class="data">
        <tr><th>langkah</th><th>ralat setiap bes</th></tr>
        ${M.FIDELITY.map(([s, r]) => `<tr><td>${s}</td><td>kira-kira 10<sup>${Math.log10(r)}</sup></td></tr>`).join('')}
      </table>
      <p><b>Penyemakan baca:</b> eksonuklease 3′→5′ polimerase membuang bes salah yang baru ditambah. <b>Pembaikan ketakpadanan</b> membetulkan ketakpadanan yang tinggal selepas replikasi. Dalam <i>E. coli</i>, MutS menemui ketakpadanan itu dan untai baharu dikenal pasti kerana belum dimetilkan pada tapak GATC, jadi bes untai lama dikekalkan.</p>
      <p><b>Pembalikan langsung</b> membatalkan kerosakan di tempatnya: fotoliase memecahkan dimer timin menggunakan cahaya, dan metiltransferase mengeluarkan kumpulan alkil daripada O⁶-metilguanina. <b>Pembaikan eksisi bes</b> bermula dengan glikosilase yang mengeluarkan satu bes rosak, seperti urasil. <b>Pembaikan eksisi nukleotida</b>, dalam rajah, menangani kerosakan besar yang mengherotkan heliks, seperti <b>dimer timin</b> yang dihasilkan cahaya UV. Dalam <i>E. coli</i>, protein UvrABC memotong untai rosak di kedua-dua belah, berjarak ${M.NER.cut[1] - M.NER.cut[0]} nukleotida; helikase mengeluarkan cebisan itu, DNA polimerase I mengisi jurang menggunakan untai yang satu lagi, dan ligase menutupnya. Manusia memotong 24 hingga 32 nukleotida dengan protein lain; orang yang kekurangan salah satu daripadanya menghidap <b>xeroderma pigmentosum</b>, dengan kepekaan melampau terhadap cahaya matahari dan kanser kulit.</p>
      <p>Pemutusan dalam kedua-dua untai dicantumkan melalui <b>percantuman hujung tak homolog</b>, yang boleh kehilangan beberapa bes, atau melalui <b>rekombinasi homolog</b>, yang menyalin kromatid kembar. Kecacatan diwarisi dalam pembaikan ketakpadanan menyebabkan sindrom Lynch; dalam rekombinasi (BRCA1, BRCA2), kanser payudara dan ovari.</p>`,
    cam: { target: [ST.repair, 0.6, 0], az: 0, el: 3, dist: 26 }, lit: 'patch', look: {}, scene: 'repair',
    fig: "Pembaikan eksisi nukleotida",
  },
  {
    kicker: '6.5', title: "Penyusunan semula kromosom", sub: "delesi, duplikasi, songsangan, translokasi",
    body: `
      <p class="lede">Mutasi yang lebih besar mengubah struktur kromosom. Rajah melabelkan segmennya A hingga G, dengan sentromer di antara D dan E.</p>
      <table class="data">
        <tr><th>penyusunan semula</th><th>susunan baharu</th></tr>
        ${M.MODES.map(m => `<tr><td>${m.name}</td><td>${m.order.replace('|', '•').replace(/[a-z]/g, c => `<b>${c.toUpperCase()}</b>`)}</td></tr>`).join('')}
      </table>
      <p><b>Delesi</b> menghilangkan satu segmen; yang besar biasanya memudaratkan walaupun dalam heterozigot, kerana dos satu salinan tidak mencukupi bagi sesetengah gen. Sindrom cri-du-chat ialah delesi pada lengan pendek kromosom 5. <b>Duplikasi</b> mengulang satu segmen. Gen yang diduplikasi bebas berubah, dan keluarga gen seperti globin timbul dengan cara itu.</p>
      <p><b>Songsangan</b> memutarkan satu segmen (tebal dalam jadual). Songsangan <b>parasentrik</b> terletak dalam satu lengan; songsangan <b>perisentrik</b> merangkumi sentromer dan boleh mengubah panjang lengan. Songsangan tidak kehilangan apa-apa, tetapi dalam heterozigot, pindah silang di dalam gelung menghasilkan gamet dengan cebisan yang hilang atau berlebihan, jadi zuriat rekombinan hilang dan gen dalam songsangan itu diwarisi bersama.</p>
      <p><b>Translokasi</b> memindahkan satu segmen ke kromosom lain. Dalam translokasi salingan, dua kromosom bertukar hujung. Kromosom Philadelphia, pertukaran antara 9 dan 22, menggabungkan <i>BCR</i> dengan <i>ABL</i> dan menyebabkan leukemia mieloid kronik. Translokasi Robertson menggabungkan dua kromosom akrosentrik pada sentromernya; ia menjadi punca sebilangan kecil sindrom Down.</p>`,
    cam: { target: [ST.rearr, 0.3, 0], az: 0, el: 3, dist: 26 }, lit: 'moved', look: {}, scene: 'rearr',
    fig: "Lima susunan satu kromosom",
  },
  {
    kicker: '6.6', title: "Aneuploidi dan poliploidi", sub: "perubahan dalam bilangan kromosom",
    body: `
      <p class="lede">Organisma dalam rajah mempunyai ${M.PLOIDY.n} jenis kromosom. Diploid normal mempunyai dua bagi setiap satu, 2<i>n</i> = ${M.count(0)}.</p>
      <table class="data">
        <tr><th>kariotip</th><th>kromosom</th><th>bilangan</th></tr>
        ${M.KARYO.map((k, i) => `<tr><td>${k.name}</td><td>${k.label}</td><td>${M.count(i)}</td></tr>`).join('')}
      </table>
      <p><b>Aneuploidi</b> ialah pertambahan atau kehilangan kromosom tunggal, biasanya daripada <b>tak disjungsi</b>, apabila homolog atau kromatid kembar gagal berpisah dalam meiosis. Pada manusia, kebanyakannya maut sebelum lahir. Sindrom Down ialah trisomi 21 (${M.HUMAN.trisomy21} kromosom), dan risikonya meningkat dengan mendadak mengikut umur ibu. Sindrom Turner ialah 45,X (${M.HUMAN.turner}), satu-satunya monosomi manusia yang boleh hidup. Sindrom Klinefelter ialah 47,XXY (${M.HUMAN.klinefelter}). Kromosom X yang berlebihan atau hilang lebih diterima berbanding autosom kerana semua kecuali satu X dinyahaktifkan.</p>
      <p><b>Poliploidi</b> menambah set yang lengkap. Ia jarang pada haiwan tetapi lazim pada tumbuhan: <b>autopoliploid</b> menggandakan setnya sendiri; <b>alopoliploid</b> menggabungkan set dua spesies. Gandum roti ialah aloheksaploid daripada tiga spesies nenek moyang, 2<i>n</i> = ${M.WHEAT.ploidy}<i>x</i> = ${M.WHEAT.ploidy * M.WHEAT.x}. Triploid biasanya mandul, kerana tiga set tidak boleh dibahagikan sama rata dalam meiosis: itulah sebabnya pisang biasa (3<i>x</i> = ${M.BANANA.ploidy * M.BANANA.x}) dan tembikai tanpa biji tidak mempunyai biji.</p>`,
    cam: { target: [ST.ploidy, 0.3, 0], az: 0, el: 3, dist: 25 }, lit: 'karyotype', look: {}, scene: 'ploidy',
    fig: "Euploid, aneuploid, poliploid",
  },
];

export const PLATES = {
  mrnaMut: { text: "Sembilan kodon pertama mRNA β-globin. Bes yang berubah dilukis lebih tebal.", facts: s => { const m = M.MUTS[M.mutAt(s.c)]; return [['mutation', m.name], ["kodon 6", m.seq.slice(M.AT6, M.AT6 + 3)]]; } },
  protein: { text: "Asid amino yang dikodkan mRNA, satu manik setiap satu; merah di tempat mutasi mengubahnya.", facts: s => { const m = M.MUTS[M.mutAt(s.c)]; return [['protein', m.protein.join('-')]]; } },
  cultures: { text: "Koloni rintang daripada 20 kultur berasingan (hipotesis): kebanyakannya tiada, beberapa jackpot.", facts: () => [['mean', `${M.mean(M.CULTURES)}`], ['variance', `${Math.round(M.variance(M.CULTURES))}`], ["kultur tanpa koloni", `${M.CULTURES.filter(x => x === 0).length} of ${M.CULTURES.length}`]] },
  samples: { text: "Koloni rintang daripada 20 sampel satu kultur (hipotesis): hanya hingar pensampelan.", facts: () => [['mean', `${M.mean(M.SAMPLES)}`], ['variance', M.variance(M.SAMPLES).toFixed(1)]] },
  control: { text: "Plat kawalan: Salmonella his⁻ tanpa bahan kimia tambahan. Setiap koloni ialah revertan spontan.", facts: () => [['colonies', `${M.AMES.control}`]] },
  testPlate: { text: "Plat dengan bahan kimia ujian dan ekstrak hati.", facts: () => [['colonies', `${M.AMES.test}`], ["kali kawalan", M.FOLD.toFixed(2)]] },
  dnaRepair: { text: "DNA yang dibaiki: untai rosak di atas, templat utuh di bawah.", facts: s => [['stage', M.NER_STAGES[M.nerStage(s.c)][1]]] },
  dimer: { text: "Dua timin bersebelahan disambung oleh cahaya UV menjadi dimer siklobutana. Ia membengkokkan heliks dan menyekat replikasi.", facts: () => [["dihasilkan oleh", "cahaya UV"]] },
  excised: { text: "Cebisan yang dipotong keluar di sekeliling dimer dan dibuang oleh helikase.", facts: () => [['length', `${M.NER.cut[1] - M.NER.cut[0]} nukleotida (E. coli)`]] },
  patch: { text: "DNA baharu (merah) dibuat oleh DNA polimerase I daripada untai utuh, kemudian ditutup oleh ligase.", facts: s => [['stage', M.NER_STAGES[M.nerStage(s.c)][1]]] },
  segments: { text: "Segmen kromosom, A hingga G, dengan sentromer (dakwat) di antara D dan E.", facts: s => [['arrangement', M.MODES[M.rearrAt(s.c)].name]] },
  moved: { text: "Segmen yang diubah oleh penyusunan semula: digandakan, diputar, atau di sebelah jurang.", facts: s => { const m = M.MODES[M.rearrAt(s.c)]; return [['order', m.order.replace('|', '•')], ["termasuk sentromer", M.pericentric(m.order) ? 'yes' : 'no']]; } },
  karyotype: { text: "Kromosom sel, disusun mengikut jenis: tiga jenis, dan berapa salinan setiap satu.", facts: s => { const k = M.karyoAt(s.c); return [['karyotype', `${M.KARYO[k].name}, ${M.KARYO[k].label}`], ['chromosomes', `${M.count(k)}`]]; } },
  extra: { text: "Kromosom tambahan trisomi: tiga salinan kromosom 2, daripada tak disjungsi.", facts: () => [["contoh manusia", `trisomi 21, ${M.HUMAN.trisomy21} kromosom`]] },
};
