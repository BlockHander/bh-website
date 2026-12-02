// The Bill of Rights and citizenship (US History and Civics, chapter 5): every date, number and quotation the pages
// use and the figure draws. Texts are the National Archives transcript of the Bill of Rights (from the enrolled
// original) and of Amendments 11–27. Pure functions of the clock; every loop closes on its run.
import { frac, smooth } from '../lines.js';
export { frac, smooth };

// ---------- the ten amendments: [numeral, short name, group] ----------
export const TEN = [
  ['I', "agama, berbicara, pers, berkumpul, mengajukan petisi", 'first'],
  ['II', "hak untuk memiliki dan membawa senjata", 'other'],
  ['III', "tidak ada tentara yang menginap paksa di rumah warga", 'other'],
  ['IV', "tidak ada penggeledahan dan penyitaan yang sewenang-wenang", 'accused'],
  ['V', "proses hukum yang adil; tidak ada keharusan memberatkan diri sendiri atau diadili dua kali untuk perkara yang sama", 'accused'],
  ['VI', "pengadilan yang cepat dan terbuka dengan juri, didampingi pengacara", 'accused'],
  ['VII', "pengadilan dengan juri dalam perkara perdata", 'other'],
  ['VIII', "tidak ada uang jaminan yang berlebihan, tidak ada hukuman yang kejam dan tidak biasa", 'accused'],
  ['IX', "hak yang tidak tercantum tetap dimiliki rakyat", 'other'],
  ['X', "kekuasaan yang tidak diserahkan menjadi milik negara bagian atau rakyat", 'other'],
];
export const BOR = { proposed: 12, passed: "25 September 1789", ratified: "15 Desember 1791", states: 14, kept: 10 };
export const needOf = (n, f) => Math.ceil(n * f - 1e-9);           // the smallest count that reaches a fraction
export const READ = { run: 30 };
export const readU = c => frac(c / READ.run);
export const readAt = c => Math.min(9, Math.floor(readU(c) * 10));
export const readW = c => frac(readU(c) * 10);

export const FIRST = "Congress shall make no law respecting an establishment of religion, or prohibiting the free exercise thereof; or abridging the freedom of speech, or of the press; or the right of the people peaceably to assemble, and to petition the Government for a redress of grievances.";
export const EIGHTH = "Excessive bail shall not be required, nor excessive fines imposed, nor cruel and unusual punishments inflicted.";
export const TENTH = "The powers not delegated to the United States by the Constitution, nor prohibited by it to the States, are reserved to the States respectively, or to the people.";
export const FIVE = ['religion', 'speech', 'press', 'assembly', 'petition'];
export const FIVE_RUN = 15;
export const fiveAt = c => Math.min(4, Math.floor(frac(c / FIVE_RUN) * 5));

// ---------- amending the Constitution (Article V): two-thirds of each house proposes, three-fourths of the states ratify ----------
export const AMEND = { house: 435, senate: 100, states: 50, propose: 2 / 3, ratify: 3 / 4, total: 27, run: 20 };
export const NEED = { house: needOf(AMEND.house, AMEND.propose), senate: needOf(AMEND.senate, AMEND.propose), states: needOf(AMEND.states, AMEND.ratify) };   // 290, 67, 38
export const amendU = c => frac(c / AMEND.run);
export const congressK = c => smooth(0.05, 0.3, amendU(c)) * (1 - smooth(0.94, 1, amendU(c)));                 // 0 → 1: the votes rise to two-thirds
export const statesN = c => Math.floor(NEED.states * smooth(0.36, 0.84, amendU(c)) * (1 - smooth(0.94, 1, amendU(c))) + 1e-6);
// a few later amendments: [number, ratified, what it did]
export const LATER = [[13, 1865, "mengakhiri perbudakan"], [14, 1868, "kewarganegaraan, proses hukum yang adil, dan perlindungan yang setara"], [15, 1870, "hak pilih tidak boleh ditolak karena ras"],
  [19, 1920, "hak pilih perempuan"], [26, 1971, "hak pilih pada usia 18"], [27, 1992, "kenaikan gaji anggota Kongres menunggu sampai sesudah pemilu"]];
export const VOTE18 = "The right of citizens of the United States, who are eighteen years of age or older, to vote shall not be denied or abridged by the United States or by any State on account of age.";

// ---------- citizenship: by birth (the Fourteenth Amendment) or by naturalization (USCIS: 18 or older, usually a permanent
// resident for 5 years, or 3 if married to a citizen; English and civics tests; the Oath of Allegiance) ----------
export const NAT = { age: 18, years: 5, married: 3, run: 18 };
export const STEPS = ["green card: penduduk tetap", `${NAT.years} tahun tinggal di AS`, "tes bahasa Inggris dan kewarganegaraan", "Sumpah Setia"];
export const natU = c => frac(c / NAT.run);
export const walker = c => smooth(0.04, 0.8, natU(c));                // 0 → 1 along the path
export const stepNow = c => Math.min(STEPS.length, Math.floor(walker(c) * STEPS.length + 0.15));
