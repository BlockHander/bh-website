// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. The story and every line quoted come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;
const ev = M.EVENTS;

export const PAGES = [
  {
    kicker: "Bab 1", title: "Plot, konflik dan watak", sub: "bagaimana sebuah cerita dibina, dan apa yang menggerakkannya",
    body: `
      <p class="lede">Sebuah cerita ialah rantaian peristiwa. Sesuatu menekan seorang watak, tekanan itu bertambah, dan sesuatu mesti beralah.</p>
      <p>Bab ini mengikuti satu cerita pendek, “The Kite.” Nadia yang berumur dua belas tahun membina layang-layang daripada pelan arwah datuknya dan menerbangkannya pada pesta bandar. Rajah ini meletakkan setiap peristiwa ceritanya di atas kertas graf, setinggi ketegangan yang dibawanya.</p>`,
    cam: { target: [ST.arc, 0, 0], az: 0, el: 6, dist: 50 }, lit: 'climax', look: {}, scene: 'arc',
    fig: "Lengkung plot “The Kite”",
  },
  {
    kicker: "1.1 · Gred 6", title: "Lengkung plot", sub: "permulaan, pengembangan, klimaks, peleraian, penyudahan",
    body: `
      <p class="lede">Kebanyakan cerita melalui lima peringkat. Bersama-sama ia membentuk <b>lengkung plot</b>.</p>
      <p><b>Permulaan</b> memperkenalkan watak dan latar: ${ev[0].what}. Dalam <b>pengembangan</b>, kerumitan menambah ketegangan: ${ev[1].what}, kemudian ${ev[2].what}, kemudian ${ev[3].what}.</p>
      <p><b>Klimaks</b> ialah titik perubahan, saat ketegangan paling tinggi, apabila konflik utama diputuskan: ${ev[M.CLIMAX].what}. Dalam <b>peleraian</b>, cerita menangani apa yang disebabkan oleh klimaks: ${ev[5].what}. <b>Penyudahan</b> menamatkan cerita: ${ev[6].what}.</p>
      <p>Ketinggian dalam rajah ialah satu pembacaan, bukan ukuran. Pembaca boleh berbeza pendapat tentang betapa tegangnya sesuatu saat, tetapi klimaks ialah tempat hasilnya ditentukan.</p>`,
    cam: { target: [ST.arc, 0, 0], az: -12, el: 8, dist: 44 }, lit: 'climax', look: {}, scene: 'arc',
    fig: "Lima peringkat, tujuh peristiwa",
  },
  {
    kicker: "1.2 · Gred 6", title: "Konflik", sub: "pergelutan yang menggerakkan plot",
    body: `
      <p class="lede"><b>Konflik</b> ialah pergelutan antara kuasa yang bertentangan. Tanpanya, tiada apa yang berlaku.</p>
      <p>Konflik <b>luaran</b> meletakkan watak berhadapan dengan sesuatu di luar dirinya: orang lain (<b>watak lawan watak</b>), kuasa alam (<b>watak lawan alam</b>), atau undang-undang, adat atau kumpulan (<b>watak lawan masyarakat</b>). Konflik <b>dalaman</b> ialah pergelutan dalam fikiran watak itu sendiri (<b>watak lawan diri</b>).</p>
      <p>Nadia menghadapi keempat-empatnya. ${M.CONFLICTS.map(c => `Dalam ${c.kind}, ${c.what}.`).join(' ')} Kebanyakan cerita mempunyai satu konflik utama, yang diselesaikan oleh klimaks. Dalam “The Kite,” itulah Nadia menentang angin, dan menentang keraguannya sendiri.</p>`,
    cam: { target: [ST.conflict, 0.5, -1], az: 18, el: 14, dist: 40 }, lit: 'nadia', look: {}, scene: 'conflict',
    fig: "Empat jenis konflik",
  },
  {
    kicker: "1.3 · Gred 7", title: "Cara unsur cerita berinteraksi", sub: "latar, watak dan plot membentuk satu sama lain",
    body: `
      <p class="lede">Bahagian sesebuah cerita tidak terpisah. Latar boleh menyebabkan peristiwa, peristiwa boleh mengubah watak, dan pilihan watak mengemudi plot.</p>
      <p>Dalam “The Kite,” latarnya ialah ${M.ELEMENTS.setting}. ${M.LINKS.map(l => `${l.how[0].toUpperCase()}${l.how.slice(1)}.`).join(' ')}</p>
      <p>Untuk menerangkan satu interaksi, namakan kedua-dua unsur dan perubahannya: bukan sekadar “cerita itu berlatarkan sebuah bukit,” tetapi “angin bukit itu <i>menyebabkan</i> julam yang menguji Nadia.” Perkataan seperti <i>menyebabkan</i>, <i>memaksa</i>, <i>membawa kepada</i> dan <i>mengubah</i> menunjukkan kaitannya.</p>`,
    cam: { target: [ST.interact, 0.2, 0], az: 0, el: 6, dist: 42 }, lit: 'links', look: {}, scene: 'interact',
    fig: "Latar, watak, plot",
  },
  {
    kicker: "1.4 · Gred 6", title: "Cara watak berubah", sub: "watak dinamik dan watak statik, dan motif mereka",
    body: `
      <p class="lede">Watak <b>dinamik</b> berubah dengan cara yang penting semasa cerita. Watak <b>statik</b> kekal sama.</p>
      <p>Pada mulanya, Nadia meragui dirinya dan layang-layang kuno itu. Menjelang akhir, dia mempercayai pertimbangannya sendiri. Perubahan itu berlaku pada klimaks, apabila dia bertindak mengikut nasihat datuknya. Dia ialah watak dinamik.</p>
      <p>Mrs. Ortiz, hakim pesta yang tegas, sama tegasnya pada akhir seperti pada awal. Dia ialah watak statik. Watak statik bukan watak yang lebih lemah: piawaiannya yang tetap itulah yang menjadikan kemenangan Nadia bermakna.</p>
      <p>Untuk menjejaki satu perubahan, bandingkan apa yang dikatakan, dilakukan dan difikirkan oleh watak itu pada awal dengan perkara yang sama pada akhir, dan cari peristiwa yang menyebabkan perbezaan itu. Tanya juga apa yang diinginkan watak itu. <b>Motif</b> Nadia ialah menghormati datuknya, itulah sebabnya dia mengambil risiko dengan nasihat datuknya.</p>`,
    cam: { target: [ST.change - 1, -0.8, 0], az: -6, el: 10, dist: 44 }, lit: 'nadia2', look: {}, scene: 'change',
    fig: "Keyakinan dan ketegasan, dari awal hingga akhir",
  },
  {
    kicker: "1.5 · Gred 8", title: "Dialog dan insiden", sub: "baris yang menggerakkan cerita, mendedahkan watak, atau memaksa satu pilihan",
    body: `
      <p class="lede">Dialog yang baik melakukan kerja. Sebaris dialog boleh <b>menggerakkan tindakan</b>, <b>mendedahkan watak</b>, atau <b>mencetuskan keputusan</b>.</p>
      ${M.PARAS.map(ix => q(ix.map(i => M.DIALOGUE[i]).join(' '))).join('')}
      <p>${M.ROLES.map(r => `Satu baris ${r.role}: ${r.why}.`).join(' ')}</p>
      <p>Apabila anda menerangkan apa yang dilakukan oleh sebaris dialog, petik baris itu, kemudian nyatakan apa yang berubah kerananya: taruhan, apa yang kita tahu tentang watak, atau apa yang dilakukan watak itu seterusnya.</p>`,
    cam: { target: [ST.dialogue, 0, 0], az: 0, el: 5, dist: 46 }, lit: 'roles', look: {}, scene: 'dialogue',
    fig: "Tiga tugas bagi sebaris dialog",
  },
];

export const PLATES = {
  board: { text: "Kertas graf untuk cerita: di mana setiap peristiwa berlaku, dan betapa tegangnya (satu pembacaan).", facts: () => [['stages', M.PARTS.join(', ')]] },
  events: { text: "Peristiwa dalam “The Kite,” masing-masing setinggi ketegangannya.", facts: () => [['events', `${ev.length}`]] },
  climax: { text: "Klimaks: titik perubahan, tempat konflik utama diputuskan.", facts: () => [['event', ev[M.CLIMAX].what]] },
  reader: { text: "Tempat pembaca telah sampai dalam cerita.", facts: s => { const k = M.eventAt(M.readAt(M.U(s, 'arc'))); return [['stage', k < 0 ? "permulaan" : ev[k].part]]; } },
  nadia: { text: "Nadia, protagonis: setiap konflik menekannya.", facts: s => [['now', M.CONFLICTS[M.conflictAt(M.U(s, 'conflict'))].kind]] },
  cc: { text: "Theo, saingannya: konflik dengan orang lain.", facts: () => [['type', 'external']] },
  cs: { text: "Keraguannya: konflik dalam fikirannya sendiri.", facts: () => [['type', 'internal']] },
  cn: { text: "Angin: konflik dengan alam.", facts: () => [['type', 'external']] },
  cy: { text: "Peraturan pesta dan orang ramai di belakangnya: konflik dengan masyarakat.", facts: () => [['type', 'external']] },
  elements: { text: "Latar dan plot, dua unsur cerita.", facts: () => [['setting', M.ELEMENTS.setting], ['plot', M.ELEMENTS.plot]] },
  who: { text: "Watak, dibentuk oleh latar dan plot, dan seterusnya membentuk plot.", facts: () => [['character', M.ELEMENTS.character]] },
  links: { text: "Satu unsur mengubah unsur lain.", facts: s => { const L = M.LINKS[M.linkAt(M.U(s, 'interact'))]; return [['link', `${L.from} → ${L.to}`]]; } },
  timeline: { text: "Cerita dari awal hingga akhir, satu perhentian bagi setiap peristiwa.", facts: () => [['events', `${ev.length}`]] },
  nadia2: { text: "Keyakinan Nadia (satu pembacaan): rendah hingga klimaks, tinggi selepasnya.", facts: s => [['now', M.level(M.NADIA, M.changeAt(M.U(s, 'change'))).toFixed(1)], ["mula → akhir", `${M.NADIA[0]} → ${M.NADIA.at(-1)}`]] },
  ortiz: { text: "Ketegasan Mrs. Ortiz: sama pada setiap perhentian.", facts: () => [["mula → akhir", `${M.ORTIZ[0]} → ${M.ORTIZ.at(-1)}`]] },
  passage: { text: "Julam dalam “The Kite,” diceritakan hampir seluruhnya melalui dialog.", facts: () => [['lines', `${M.DIALOGUE.length}`]] },
  roles: { text: "Tiga tugas yang boleh dilakukan oleh sebaris dialog.", facts: s => { const r = M.ROLES[M.roleAt(M.U(s, 'dialogue'))]; return [["baris ini", r.role]]; } },
};
