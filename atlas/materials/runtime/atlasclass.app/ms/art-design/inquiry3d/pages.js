// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the College Board's own words (AP Art and Design
// Course and Exam Description, effective Fall 2026). Students, works, questions and viewers are hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
// a quotation from the CED, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const P = M.PATH, Q = M.QS, T = M.QS[M.TOP];
const rankTable = `<table class="data"><tr><th>kedudukan</th><th>soalan</th><th>penilaian</th><th>jumlah</th></tr>${M.ORDER.map((i, r) => `<tr><td>${r + 1}</td><td>${Q[i].q}</td><td>${Q[i].r.join(' + ')}</td><td>${Q[i].pot}</td></tr>`).join('')}</table>`;
const pathTable = `<table class="data"><tr><th>karya</th><th>bukaan</th><th>soalan yang ditimbulkan</th></tr>${P.map((w, k) => `<tr><td>${k + 1}</td><td>${pc(M.removed(w.v))}</td><td>${w.q}</td></tr>`).join('')}</table>`;
const tradTable = `<table class="data"><tr><th>tradisi</th><th>cara ia dibuat</th><th>karya pelajar</th></tr>${M.TRAD.map(d => `<tr><td>${d.name}</td><td>${d.how}</td><td>${d.rel}: ${d.why}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Bab 4", title: "Inkuiri dan penyiasatan", sub: "soalan, dokumentasi, konteks dan tradisi",
    body: `
      <p class="lede">Setiap portfolio AP 3-D bermula dengan sesuatu yang dihairankan oleh pelajar. College Board menamakan kehairanan itu <b>inkuiri</b>, dan karya yang digerakkannya <b>sustained investigation</b>.</p>
      ${q(`Inquiry: ${M.TERMS.inquiry}`, "CED, Terminologi Rubrik AP Art and Design")}
      <p>Rajah menunjukkan satu garis inkuiri daripada seorang pelajar hipotetikal. Karya pertama ialah blok pejal dan satu soalan: bagaimana kalau ia dibuka? Setiap jawapan menimbulkan soalan baharu, dan setiap karya baharu membuka blok itu lebih luas, daripada ${pc(M.removed(P[0].v))} hingga ${pc(M.removed(P[P.length - 1].v))} mukanya. Benang merah ialah inkuiri: ia melalui setiap karya dan mengikatnya menjadi satu penyiasatan.</p>
      <p>Bab ini ialah Idea Besar 1, <b>Menyiasat bahan, proses dan idea</b>, dengan permulaan Idea Besar 2: bagaimana pengalaman menjadi soalan yang didokumentasikan; mengapa tema bukan inkuiri; bagaimana menjana dan menyusun soalan; bagaimana inkuiri membimbing latihan, eksperimen dan semakan semula; bagaimana konteks membentuk tafsiran; bagaimana mengaitkan karya dengan tradisi seni dan reka bentuk; bagaimana memilih bahan, proses dan idea; dan bagaimana menilai karya dengan maklum balas.</p>
      <p>Tiada satu pun daripada ini ialah peperiksaan bertulis. Ia ialah cara Sustained Investigation (${M.SI.images} imej) dihasilkan, dan baris A rubriknya, Inkuiri, memberinya markah.</p>`,
    cam: { target: [ST.path, 1.6, 0], az: -50, el: 16, dist: 54 }, lit: 'thread', look: {}, scene: 'path',
    fig: "Satu inkuiri melalui enam karya",
  },
  {
    kicker: '4.1', title: "Pengalaman mencetuskan soalan", sub: "apa yang mempengaruhi mengapa, bagaimana dan apa yang dibuat oleh seniman",
    body: `
      <p class="lede">Penyiasatan bermula sebelum sebarang penghasilan: dengan sesuatu yang berlaku kepada anda, diperhatikan dengan cukup teliti untuk ditanyakan.</p>
      ${q("Pengalaman ialah peristiwa atau kejadian. Pengalaman termasuk berinteraksi dengan persekitaran sebenar; membayangkan konsep abstrak dan fiksyen; komunikasi; dan penyelidikan. Merenung pengalaman sering mencetuskan soalan dan mengilhamkan penyiasatan.", 'CED')}
      <p>Dalam rajah, form merah ialah pengalaman itu: ${M.EXPERIENCE}. Memegangnya menimbulkan soalan yang boleh diusahakan oleh pengarca: mengapakah lubang menjadikan batu berat kelihatan lebih ringan? Bagaimana kalau blok sengaja dihausi sehingga terbuka? Soalan seperti inilah tempat garis inkuiri pada pembukaan bermula.</p>
      <ul>
        <li><b>Persekitaran sebenar</b>: berjalan kaki, bangunan yang anda lalui setiap hari, alat dapur, cara nenek anda melipat kain.</li>
        <li><b>Berimaginasi</b>: makhluk, tempat yang tidak mungkin wujud, idea abstrak seperti berat atau ketiadaan.</li>
        <li><b>Komunikasi</b>: perbualan, cerita, mesej, kritikan.</li>
        <li><b>Penyelidikan</b>: bacaan, lawatan ke muzium, berbual dengan pakar dalam bidang lain.</li>
      </ul>
      <p>CED jelas tentang sumbernya: pelajar ‘should formulate their inquiry based on their own experiences and ideas.’ Inkuiri yang dipinjam daripada senarai gesaan tidak mempunyai pengalaman di belakangnya, dan ia cenderung kelihatan begitu.</p>`,
    cam: { target: [ST.doc, 1.8, 0.4], az: -10, el: 16, dist: 38 }, lit: 'experience', look: {}, scene: 'doc',
    fig: "Satu pengalaman",
  },
  {
    kicker: '4.2', title: "Dokumentasi", sub: "merekod maklumat, supaya ia menjadi sumber",
    body: `
      <p class="lede">Pengalaman yang tidak anda rekod akan pudar. Mendokumentasikannya menjadikannya bahan yang boleh anda kembali kepadanya, bandingkan dan bina di atasnya.</p>
      ${q("Dokumentasi ialah merekod maklumat. Dokumentasi mempunyai banyak format, termasuk imej (cth. lukisan, foto, gambar rajah, video), sampel bahan, model, huraian lisan dan bunyi.", 'CED')}
      <p>Dalam rajah, batu didokumentasikan dalam ${M.FORMATS.length} cara, satu demi satu (biru): ${M.FORMATS.join(', ')}. Kemudian rekod berkumpul menjadi satu timbunan. CED mengulang satu baris untuk setiap jenis dokumentasi: ia ‘becomes a resource for the artist/designer’, dan ia ‘can be shared with viewers; it can be presented as a work and/or as part of a sustained investigation.’</p>
      <p>Bagi pelajar 3-D ini praktikal: model tanah liat yang pantas merekod form lebih baik daripada lakaran; foto batu dari tiga sisi merekod kedalamannya; sampel permukaan yang haus merekod teksturnya. Dokumentasi proses boleh termasuk dalam ${M.SI.images} imej Sustained Investigation.</p>
      <p>Tiga lagi istilah daripada objektif pembelajaran yang sama:</p>
      ${q("Penonton ialah orang yang melihat karya seni atau reka bentuk (seniman atau pereka yang membuat karya itu juga seorang penonton).", 'CED')}
      ${q("Tafsiran ialah kefahaman berdasarkan pengalaman dan perspektif peribadi.", 'CED')}
      ${q("Maklum balas ialah maklumat tentang bagaimana seseorang bertindak balas terhadap karya seni atau reka bentuk.", 'CED')}`,
    cam: { target: [ST.doc, 1.4, 0], az: 12, el: 24, dist: 46 }, lit: 'docs', look: {}, scene: 'doc',
    fig: "Enam cara merekodnya",
  },
  {
    kicker: "SI", title: "Inkuiri, bukan tema", sub: "peraturan keputusan pertama baris A",
    body: `
      <p class="lede">Cara paling biasa kehilangan markah baris A ialah menamakan subjek dan bukannya bertanya soalan yang mendorong penemuan.</p>
      ${q(`Does the written evidence identify an inquiry by describing discovery and exploration? (${M.NOT_INQUIRY})`, "Rubrik Sustained Investigation, baris A, peraturan keputusan")}
      <p>Jika jawapannya tidak, baris A bernilai 1 mata, walau bagaimana rupa karyanya. Istilah rubrik menjelaskan garis itu: <b>tema</b> ialah ‘${M.TERMS.theme}’; <b>penerokaan</b> ialah ‘${M.TERMS.exploration}’.</p>
      <p>Dalam rajah (kedua-dua baris hipotetikal), baris biru ialah tema, ‘${M.THEME.name}’: ${M.THEME.works.join(', ')}. Setiap satu tentang keseimbangan, tetapi tiada satu pun datang daripada yang sebelumnya; anda boleh mengocoknya. Baris merah ialah inkuiri: ‘${M.INQ.q}’ Setiap karya menjawabnya dengan berdiri pada tapak yang kurang, daripada ${pc(M.INQ.contact[0])} tapaknya kepada ${pc(M.INQ.contact[M.INQ.contact.length - 1])}, dan setiap satu condong lebih jauh daripada yang sebelumnya. Susunan itu penting, kerana setiap karya ialah apa yang dipelajari pelajar daripada yang sebelumnya.</p>
      <ul>
        <li>Tema: ‘Penyiasatan saya tentang alam semula jadi.’ Inkuiri: ‘Bagaimanakah form yang dibina daripada daun boleh mengekalkan bentuknya apabila daun mengering?’</li>
        <li>Tema: ‘Identiti.’ Inkuiri: ‘Bagaimana kalau potret dibuat hanya daripada benda yang dibawa seseorang setiap hari?’</li>
      </ul>
      <p>Gesaan pertama baris A, perkataan demi perkataan (maksimum ${M.SI.prompt} aksara, termasuk ruang):</p>
      ${q(M.PROMPT1, "Sustained Investigation, writing prompt 1")}`,
    cam: { target: [ST.theme, 1.6, 0], az: -6, el: 30, dist: 56 }, lit: 'inquiryrow', look: {}, scene: 'theme',
    fig: "Tema, dan inkuiri",
  },
  {
    kicker: '4.4', title: "Menjana dan menyusun soalan", sub: "apa kalau, bagaimana, mengapa: dan yang mana paling banyak untuk diterokai",
    body: `
      <p class="lede">A good inquiry is usually chosen, not found: write many questions, sort them, and keep the one with the most room to grow.</p>
      <p>The CED lists ways to identify an inquiry. Among them:</p>
      <ul>
        <li>‘Open-ended queries that begin with what if, how, why’</li>
        <li>‘Organizing questions by grouping similar ones together’</li>
        <li>‘Evaluating and ranking questions according to their potential for discovery’</li>
        <li>‘Exchanging constructive feedback about clarity and the potential for each other’s questions to inspire in-depth investigation over time’</li>
      </ul>
      <p>In the figure, a hypothetical student writes ${Q.length} questions about shelter. They are grouped by how they open (${M.STEMS.map(s => `‘${s}’`).join(', ')}), then three classmates rate each one’s potential, 1 to 5, and the totals rank them:</p>
      ${rankTable}
      <p>‘${T.q}’ ranks first with ${T.pot} of ${3 * 5}: it can be answered many ways, in many materials, and each answer suggests the next. ‘${Q[3].q}’ ranks last: it has one answer, a technique, and when it is solved the investigation is over.</p>`,
    cam: { target: [ST.rank, 2.2, 0], az: -4, el: 14, dist: 46 }, lit: 'chosen', look: {}, scene: 'rank',
    fig: "Soalan, dikumpulkan dan disusun",
  },
  {
    kicker: '4.5', title: "Bagaimana inkuiri membimbing penyiasatan", sub: "soalan, latihan, eksperimen, semak semula, belajar",
    body: `
      <p class="lede">An inquiry earns its place by steering the work: deciding what you try next, what you change, and what you ask after.</p>
      ${q("Sustained investigation melalui seni dan reka bentuk ialah kajian mendalam berasaskan inkuiri tentang bahan, proses dan idea yang dilakukan dari semasa ke semasa. … Soalan ialah perkataan yang digunakan untuk mencari maklumat. Soalan boleh semudah bertanya siapa, apa, bila, di mana, mengapa, bagaimana, apa kalau dan mengapa tidak.", 'CED')}
      ${q("Sustained investigation dibimbing oleh soalan atau inkuiri. Ia melibatkan penyelidikan: menemui atau mengesahkan maklumat.", 'CED')}
      <p>In the figure, the inquiry (red) travels round the stations: ${M.STATIONS.join(', ')}. Each time round the center work gains a course, and each station leaves a record (blue). The CED names what to record: ‘questions, lines of inquiry, investigative processes (e.g., practice, experimentation, revision), and outcomes (e.g., learning about materials, processes, and ideas and asking more questions).’</p>
      <p>Row A’s top score turns on exactly this: ‘The inquiry guides the development of the sustained investigation.’ The rubric defines <b>guides</b>: ‘${M.TERMS.guides}.’ Visible change is the test: a reader should see each work answer something.</p>
      <p>Research counts too, and it need not be about art. Research can be indirect (‘examining how a designer’s work shows evidence of inquiry’) or direct, ‘for example, talking with a physicist about questions they asked and how they investigated those questions.’</p>`,
    cam: { target: [ST.cycle, 1.4, 0], az: -8, el: 30, dist: 46 }, lit: 'token', look: {}, scene: 'cycle',
    fig: "Inkuiri memimpin, pusingan demi pusingan",
  },
  {
    kicker: '4.6', title: "Soalan diperhalusi", sub: "setiap karya menjawab satu soalan dan menimbulkan yang berikutnya",
    body: `
      <p class="lede">Inkuiri dirumuskan pada permulaan, tetapi ia tidak tetap: penyiasatan mengubahnya.</p>
      ${q("Soalan sentiasa dirumuskan, didokumentasikan (secara visual dan dengan tulisan), dibangunkan dan dinilai sepanjang sustained investigation. Penyiasatan dan penghasilan karya sering mengilhamkan lebih banyak soalan. Pembelajaran dan penemuan semasa penyiasatan boleh membawa kepada penghalusan soalan.", 'CED')}
      <p>Halaman portfolio CED mengatakan perkara yang sama: inkuiri ‘is typically formulated at the beginning of portfolio development’ dan harus ‘further developed by students throughout the sustained investigation.’</p>
      <p>Enam karya pada pembukaan (hipotetikal), dengan bahagian muka setiap blok yang dibuka dan soalan yang ditinggalkan oleh setiap satu:</p>
      ${pathTable}
      <p>Baca lajur terakhir ke bawah: soalan pertama tentang objek (blok), yang terakhir tentang hubungan (bingkai dan lompang). Peralihan itu ialah penemuan penyiasatan, dan itulah yang diminta oleh gesaan 1 untuk anda huraikan: bagaimana anda membangunkan dan memperhalusi inkuiri. Dalam rajah, soalan di atas karya berubah apabila setiap satu naik.</p>`,
    cam: { target: [ST.path + 1.0, 1.6, 0], az: 48, el: 14, dist: 54 }, lit: 'works', look: {}, scene: 'path',
    fig: "Soalan diperhalusi, karya demi karya",
  },
  {
    kicker: '4.7', title: "Konteks", sub: "bila, di mana, bagaimana, mengapa dan oleh siapa",
    body: `
      <p class="lede">Arca tidak pernah dilihat bersendirian. Tempat ia berdiri, betapa besarnya, dan siapa yang membuatnya untuk siapa semuanya mengubah maknanya.</p>
      ${q("Konteks ialah maklumat tentang bila, di mana, bagaimana, mengapa dan oleh siapa sesebuah karya dibuat dan dilihat. Konteks mempengaruhi cara karya ditafsir oleh pembuatnya dan oleh penonton.", 'CED')}
      <p>Dalam rajah (hipotetikal), gerbang yang sama (merah) dilihat dua kali. Di atas plinth dalam galeri, kecil, ia dibaca sebagai ‘${M.CTX[0].reads[0]}’ atau ‘${M.CTX[0].reads[1]}’. Di luar rumah pada saiz ${M.CTX[1].scale} kali ganda, ${M.CTX[1].where.replace(/^outdoors in a park, /, '')}, ia menjadi ‘${M.CTX[1].reads[0]}’: penonton berjalan melaluinya. Tiada apa pun tentang form yang berubah; konteks (biru) yang berubah.</p>
      <ul>
        <li><b>Bila</b> dan <b>di mana</b>: tahun, tempat ia dibuat dan tempat ia dipamerkan.</li>
        <li><b>Bagaimana</b>: bahan dan proses, serta skala dan latar yang dihasilkannya.</li>
        <li><b>Mengapa</b> dan <b>oleh siapa</b>: tujuan pembuat, dan untuk siapa ia dibuat.</li>
      </ul>
      <p>Bagi karya 3-D, konteks termasuk ruang di sekelilingnya: plinth mengasingkan karya untuk dilihat; lantai atau tanah meletakkannya di kalangan penonton.</p>`,
    cam: { target: [ST.context, 2.4, 0], az: -14, el: 14, dist: 50 }, lit: 'work', look: {}, scene: 'context',
    fig: "Satu karya, dua konteks",
  },
  {
    kicker: '4.8', title: "Penonton dan tafsiran", sub: "apa yang dibawa orang kepada sesebuah karya, dan cara mengetahuinya",
    body: `
      <p class="lede">Viewers do not read a work the way its maker intended. They read it through themselves.</p>
      ${q("Bahan, proses dan idea yang digunakan untuk membuat karya seni atau reka bentuk mempengaruhi seniman atau pereka yang membuat karya itu, dan komponen ini mempengaruhi tafsiran penonton. Orang mengaitkan apa yang mereka tanggapi dalam karya dengan pengalaman mereka sendiri, sekali gus menjejaskan tafsiran mereka.", 'CED')}
      <p>In the figure, each viewer (blue) brings a reading. None of them is wrong; each is evidence of what the work does.</p>
      ${q("Dengan menyiasat bagaimana penonton mentafsir seni dan reka bentuk berdasarkan bahan, proses dan idea, seniman dan pereka dapat membangunkan kefahaman tentang bagaimana orang bertindak balas terhadap karya, termasuk karya yang mereka buat.", 'CED')}
      <p>So ask. The CED’s example is a sculptor’s: ‘talking with viewers to learn how they interpret a specific material used in a sculpture’. Say a hypothetical student builds a nest of rusted wire and hears ‘abandoned’ from three viewers out of four, though she meant ‘protected’. She can keep the wire and change the form, or keep the form and change the material: either way the next work is guided by what she learned, and the conversation is documentation.</p>
      <p>Remember: the maker is a viewer too. Coming back to your own work after a week is one of the simplest ways to see it as others do.</p>`,
    cam: { target: [ST.context, 1.4, 1.2], az: 18, el: 20, dist: 40 }, lit: 'viewers', look: {}, scene: 'context',
    fig: "Apa yang dibawa penonton",
  },
  {
    kicker: '4.9', title: "Tradisi seni dan reka bentuk", sub: "membandingkan, kemudian menyelaras atau mencabar",
    body: `
      <p class="lede">Every way of making form has a history. Knowing it lets you choose your place in it.</p>
      ${q("Seniman dan pereka membuat karya dalam konteks tradisi seni dan reka bentuk yang ditubuhkan sepanjang sejarah oleh pelbagai budaya di seluruh dunia.", 'CED')}
      <p>Artists connect their work with traditions ‘by comparing materials, processes, and ideas they use with those used by artists and designers who work in different contexts, from the artist or designer working next to them to prehistoric cave painters.’</p>
      <p>In the figure, a hypothetical student’s open coils (red) are compared with four generic traditions, one at a time:</p>
      ${tradTable}
      ${q("Apabila seniman dan pereka mengaitkan karya mereka dengan tradisi seni dan reka bentuk, mereka boleh memutuskan sama ada hendak menyelaraskan atau mencabar tradisi itu. Mendokumentasikan pengaruh tradisi seni dan reka bentuk pada karya boleh menunjukkan integriti dengan mengakui rujukan dan pengaruh.", 'CED')}
      <p>The comparison is not a history report. Its use is decisions: the student keeps the coil’s ring-on-ring building, and rejects the vessel’s closed wall, because her inquiry is about the space inside.</p>`,
    cam: { target: [ST.trad, 1.6, 0.4], az: -6, el: 28, dist: 56 }, lit: 'compare', look: {}, scene: 'trad',
    fig: "Menyelaras, atau mencabar",
  },
  {
    kicker: '4.10', title: "Memilih bahan, proses dan idea", sub: "sedia ada dan ditafsirkan; satu pilihan membawa kepada yang berikutnya",
    body: `
      <p class="lede">Choosing a material is never only a practical choice: what it is, and what it means, come with it.</p>
      ${q("Pemilihan boleh bersifat spontan, terbuka kepada eksperimen dan penemuan, atau strategik, tertumpu pada soalan, hipotesis atau matlamat. Seniman dan pereka mempertimbangkan sifat sedia ada (boleh diperhatikan, fizikal) dan sifat tafsiran (ditentukan oleh konteks, termasuk perspektif peribadi dan budaya seniman/pereka dan penonton).", 'CED')}
      <p>In the figure, a material is picked (red) and its attributes appear: wire is <b>inherently</b> ${M.PICKS[0].inherent}; it is <b>interpreted</b> as ${M.PICKS[0].interpreted}. Then it raises questions about the other two rows (blue), as the CED describes: ‘selecting a material to investigate can lead to questions about processes: how can the material be used? and ideas: what concepts and connotations are associated with the material?’</p>
      <p>Even this small table of ${M.SEL.materials.length} materials, ${M.SEL.processes.length} processes and ${M.SEL.ideas.length} ideas gives ${M.SEL.materials.length} × ${M.SEL.processes.length} × ${M.SEL.ideas.length} = ${M.COMBOS} combinations. An inquiry is what narrows them: wire, bent, about tension; paper, folded, about shelter.</p>
      ${q("Menyiasat bahan, proses dan idea selain yang lazim digunakan untuk membuat seni dan reka bentuk boleh meluaskan kemungkinan untuk berfikir dan menghasilkan karya.", 'CED')}
      <p>Record the choices and the reasons: they are the raw material of the Materials (${M.SI.materials} characters) and Processes (${M.SI.processes} characters) fields for each Sustained Investigation image.</p>`,
    cam: { target: [ST.select, 0.8, 0], az: -4, el: 38, dist: 46 }, lit: 'pick', look: {}, scene: 'select',
    fig: "Satu pilihan, dan soalan yang ditimbulkannya",
  },
  {
    kicker: '4.11', title: "Penilaian, kritikan dan maklum balas", sub: "komponen, sambungan dan bukti visual",
    body: `
      <p class="lede">Evaluation is not ‘do I like it’. It is comparing the work with criteria, using what can be seen in it.</p>
      ${q("Karya seni dan reka bentuk boleh ditafsirkan melalui proses penilaian: menggunakan bukti untuk membandingkan karya dengan kriteria tertentu, seperti matlamat seniman atau pereka untuk membuat karya itu.", 'CED')}
      <p>The figure runs the CED’s method on a hypothetical work: ${M.EVAL.join(' → ')}.</p>
      <ul>
        <li>Identify the <b>${M.COMP.join(', ')}</b> individually (red), pointing to visual evidence for each.</li>
        <li>Look at their connections: ${M.COMP.length} components make ${M.LINKS} pairs. Are the relationships clear and strong? ‘Do additional viewers interpret the relationships similarly?’</li>
        <li>Consider ‘how connections among the components could be strengthened to show synthesis: integration or coalescence of materials, processes, and ideas.’</li>
      </ul>
      <p>In the critique, ${M.VIEWERS} classmates point to the same weak connection (blue): the ring floats apart from the rest. The revision brings it to rest on the upright, and the connection is strengthened.</p>
      ${q("Keputusan menilai tentang hubungan bahan, proses dan idea sesebuah karya, sama ada dibuat oleh seniman/pereka atau penonton, harus disokong oleh bukti visual dalam karya itu.", 'CED')}
      <p>Evaluation can be informal, as you work, or formal, ‘with feedback from peer reviews, group critique, a teacher, mentor, or client’. The portfolio rubric scores the same relationships: row C asks whether visual relationships among materials, processes and ideas are evident and demonstrate synthesis.</p>`,
    cam: { target: [ST.evaluate, 2.4, 0], az: -10, el: 18, dist: 40 }, lit: 'links', look: {}, scene: 'evaluate',
    fig: "Menilai sambungan",
  },
  {
    kicker: '4.12', title: "Inkuiri dan penyiasatan, secara ringkas", sub: "kajian mendalam berasaskan inkuiri dari semasa ke semasa",
    body: `
      <p class="lede">An investigation is a chain: experience, question, work, what you learned, the next question.</p>
      <ul>
        <li><b>Experiences</b>: events, surroundings, imagination, communication, research. Reflecting on them sparks questions.</li>
        <li><b>Documentation</b>: images, samples, models, verbal description, sound. It becomes a resource and can be part of the investigation.</li>
        <li><b>Inquiry, not theme</b> (row A): ‘${M.NOT_INQUIRY}’ An inquiry describes discovery and exploration.</li>
        <li><b>Questions</b>: open-ended (what if, how, why), grouped, ranked by potential for discovery, refined as you learn.</li>
        <li><b>Guiding</b> (row A at 3 points): the inquiry leads making and results in visible change.</li>
        <li><b>Context and interpretation</b>: when, where, how, why, by whom; viewers read through their own experiences, so ask them.</li>
        <li><b>Traditions</b>: compare materials, processes and ideas; align or challenge; acknowledge influences.</li>
        <li><b>Selection</b>: inherent and interpreted attributes; one choice raises questions about the others.</li>
        <li><b>Evaluation</b>: components, connections, synthesis, all supported by visual evidence.</li>
      </ul>
      <p>The figure returns to the opener’s six works. Next chapter: how the ${M.SI.images} images and two ${M.SI.prompt}-character prompts of the Sustained Investigation are scored.</p>`,
    cam: { target: [ST.path, 1.4, 0], az: -32, el: 28, dist: 60 }, lit: 'thread', look: {}, scene: 'path',
    fig: "Keseluruhan penyiasatan",
  },
];

// the breakdown for each assembly: what it is, and live facts
const rk = s => M.rankStep(M.U(s, 'rank')), pk = s => M.PICKS[M.turn(s, 'select', M.PICKS.length).k], tr = s => M.TRAD[M.turn(s, 'trad', M.TRAD.length).k];
export const PLATES = {
  floor: { text: "Enam plinth berderet: susunan karya ialah susunan penyiasatan.", facts: () => [['works', `${P.length}`]] },
  works: { text: "Enam karya hipotetikal, masing-masing blok dengan bukaan segi empat sama; setiap bukaan lebih lebar daripada yang sebelumnya.", facts: s => { const k = M.pathK(M.U(s, 'path')); return [['work', `${k + 1} of ${P.length}`], ['opened', pc(M.removed(P[k].v))], ["soalannya", P[k].q]]; } },
  thread: { text: "Inkuiri: proses menyoal yang disengajakan yang membimbing penerokaan dan penemuan dari semasa ke semasa. Ia melalui setiap karya.", facts: s => [["sedang bertanya", P[M.pathK(M.U(s, 'path'))].q]] },
  table: { text: "Meja kerja: tempat rekod pengalaman disimpan dan dirujuk semula.", facts: () => [['records', `${M.FORMATS.length}`]] },
  experience: { text: 'An experience: an event or occurrence. Here, a stone worn through by water, found on a walk; hypothetical.', facts: () => [['kinds', "persekitaran, imaginasi, komunikasi, penyelidikan"]] },
  docs: { text: 'Documentation: recording information. It becomes a resource and can be shared with viewers.', facts: s => { const n = Math.min(Math.floor(M.docAt(M.U(s, 'doc')).n), M.FORMATS.length); return [['recorded', `${n} of ${M.FORMATS.length}`], ['formats', M.FORMATS.join(', ')]]; } },
  plinths: { text: "Dua baris empat plinth: tema di belakang, inkuiri di hadapan.", facts: () => [["karya setiap baris", '4']] },
  themerow: { text: `Tema: ‘${M.THEME.name}’. Empat karya tentang satu subjek, tanpa susunan yang perlu. Tema sahaja bukan inkuiri.`, facts: () => [['works', M.THEME.works.join(', ')], ["baris A", "1 mata jika tiada inkuiri dikenal pasti"]] },
  inquiryrow: { text: `Inkuiri: ‘${M.INQ.q}’ Setiap karya menjawabnya dengan kurang tapak yang bersentuhan, dan condong lebih jauh.`, facts: () => [["tapak bersentuhan", M.INQ.contact.map(pc).join(' → ')]] },
  rankfloor: { text: "Tempat soalan disusun.", facts: () => [['questions', `${Q.length}`]] },
  cards: { text: 'Six questions from a hypothetical student, about shelter, each beginning with what if, how or why.', facts: s => [['now', rk(s)]] },
  chosen: { text: "Soalan dengan kedudukan tertinggi untuk potensi penemuannya: ia membimbing penyiasatan.", facts: () => [['question', T.q], ['ratings', `${T.r.join(' + ')} = ${T.pot}`]] },
  ranks: { text: "Setiap lajur ialah penilaian tiga rakan sekelas yang ditambah: potensi penemuan soalan itu.", facts: () => M.ORDER.map((i, r) => [`${r + 1}`, `${Q[i].pot}: ${Q[i].short}`]) },
  ring: { text: 'The stations of an investigation: questions, practice, experimentation, revision, and outcomes that raise more questions.', facts: s => { const c = M.cycleAt(s); return [['station', M.STATIONS[c.k]], ["pusingan", `${c.lap + 1} of ${M.LAPS}`]]; } },
  growing: { text: "Karya, berubah setiap pusingan: perubahan yang kelihatan ialah cara rubrik melihat inkuiri membimbing.", facts: s => { const c = M.cycleAt(s); return [['courses', `${Math.min(c.lap + (c.x >= 3.6 ? 1 : 0), M.LAPS)}`]]; } },
  token: { text: "Inkuiri, memimpin penyiasatan dari stesen ke stesen.", facts: s => [['at', M.STATIONS[M.cycleAt(s).k]]] },
  record: { text: "Rekod yang ditinggalkan di setiap stesen: dokumentasi menjadi sumber bagi seniman.", facts: () => [["setiap pusingan", `${M.STATIONS.length}`]] },
  context: { text: "Konteks: bila, di mana, bagaimana, mengapa dan oleh siapa sesebuah karya dibuat dan dilihat.", facts: s => [['now', M.CTX[M.ctxW(M.U(s, 'context')) < 0.5 ? 0 : 1].where]] },
  work: { text: "Satu gerbang hipotetikal, tidak berubah: hanya latar dan saiznya berbeza.", facts: s => { const c = M.CTX[M.ctxW(M.U(s, 'context')) < 0.5 ? 0 : 1]; return [['scale', `×${c.scale}`], ['viewed', c.where]]; } },
  viewers: { text: 'Viewers associate what they perceive with their own experiences. Their readings are evidence of what the work does.', facts: s => { const c = M.CTX[M.ctxW(M.U(s, 'context')) < 0.5 ? 0 : 1]; return [['readings', c.reads.map(r => `‘${r}’`).join(', ')]]; } },
  traditions: { text: "Empat tradisi umum membuat form, masing-masing diamalkan oleh banyak budaya dan zaman.", facts: () => M.TRAD.map(d => [d.name, d.how]) },
  mine: { text: "Karya pelajar hipotetikal: gelung terbuka dipegang berjauhan pada tiga rod, supaya ruang di dalam menjadi sebahagian daripada form.", facts: () => [['built', "gelang demi gelang, tiada apa dibuang"]] },
  compare: { text: 'A comparison of materials, processes and ideas, which lets the student decide to align with or challenge a tradition.', facts: s => { const d = tr(s); return [['with', d.name], ['decision', d.rel], ['why', d.why]]; } },
  studiotable: { text: "Meja studio disusun dalam tiga baris: bahan, proses dan idea.", facts: () => [['combinations', `${M.COMBOS}`]] },
  samples: { text: "Sampel bahan. Setiap satu mempunyai sifat sedia ada (boleh diperhatikan, fizikal) dan sifat tafsiran (ditentukan oleh konteks).", facts: () => [['materials', M.SEL.materials.join(', ')]] },
  processes: { text: "Proses: tindakan dan keputusan yang digunakan untuk membuat karya.", facts: () => [['processes', M.SEL.processes.join(', ')]] },
  ideas: { text: "Idea: konsep yang digunakan untuk membuat karya, jelas secara visual atau dalam tulisan.", facts: () => [['ideas', M.SEL.ideas.join(', ')]] },
  pick: { text: 'A selection. Choosing one component leads to questions about the others.', facts: s => { const p = pk(s); return [['material', M.SEL.materials[p.m]], ['inherent', p.inherent], ['interpreted', p.interpreted]]; } },
  asks: { text: "Soalan yang ditimbulkan oleh bahan: bagaimana ia boleh digunakan (proses)? apa yang ia maksudkan (idea)?", facts: s => { const p = pk(s); return [['process', M.SEL.processes[p.p]], ['idea', M.SEL.ideas[p.i]]]; } },
  critique: { text: `A group critique: ${M.VIEWERS} classmates give feedback, one formal kind of evaluation.`, facts: s => [['step', M.evalStep(M.U(s, 'evaluate'))]] },
  piece: { text: "Karya hipotetikal: papak, tiang tegak, dan gelang yang pada mulanya terapung terpisah daripadanya.", facts: s => [['ring', M.evalAt(M.U(s, 'evaluate')).rev > 0.5 ? "bersandar pada tiang tegak" : "terapung terpisah"]] },
  parts3: { text: 'Components, identified individually with visual evidence for each.', facts: () => [['components', M.COMP.join(', ')]] },
  links: { text: "Hubungan antara komponen. Memperkukuh yang lemah menggerakkan karya ke arah sintesis.", facts: s => [['pairs', `${M.LINKS}`], ["yang lemah", M.evalAt(M.U(s, 'evaluate')).rev > 0.5 ? 'strengthened' : "idea dan bahan"]] },
};
