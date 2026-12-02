// The Bill of Rights and citizenship (US History and Civics, chapter 5): every date, number and quotation the pages
// use and the figure draws. Texts are the National Archives transcript of the Bill of Rights (from the enrolled
// original) and of Amendments 11–27. Pure functions of the clock; every loop closes on its run.
import { frac, smooth } from '../lines.js';
export { frac, smooth };

// ---------- the ten amendments: [numeral, short name, group] ----------
export const TEN = [
  ['I', "agama, bersuara, akhbar, berhimpun, mengemukakan petisyen", 'first'],
  ['II', "hak untuk memiliki dan menyandang senjata", 'other'],
  ['III', "tiada askar ditempatkan di rumah rakyat", 'other'],
  ['IV', "tiada pemeriksaan dan rampasan yang tidak munasabah", 'accused'],
  ['V', "proses wajar undang-undang; tiada paksaan menyalahkan diri sendiri atau pembicaraan dua kali", 'accused'],
  ['VI', "perbicaraan yang segera dan terbuka oleh juri, dengan peguam", 'accused'],
  ['VII', "perbicaraan juri dalam kes sivil", 'other'],
  ['VIII', "tiada jaminan yang keterlaluan, tiada hukuman yang kejam dan luar biasa", 'accused'],
  ['IX', "hak yang tidak disenaraikan dikekalkan oleh rakyat", 'other'],
  ['X', "kuasa yang tidak diserahkan dikhaskan untuk negeri atau rakyat", 'other'],
];
export const BOR = { proposed: 12, passed: "25 September 1789", ratified: "15 Disember 1791", states: 14, kept: 10 };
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
export const LATER = [[13, 1865, "menamatkan perhambaan"], [14, 1868, "kewarganegaraan, proses wajar undang-undang dan perlindungan yang sama rata"], [15, 1870, "tiada penafian hak mengundi kerana bangsa"],
  [19, 1920, "hak wanita untuk mengundi"], [26, 1971, "mengundi pada umur 18 tahun"], [27, 1992, "kenaikan gaji Kongres menunggu sehingga selepas pilihan raya"]];
export const VOTE18 = "The right of citizens of the United States, who are eighteen years of age or older, to vote shall not be denied or abridged by the United States or by any State on account of age.";

// ---------- citizenship: by birth (the Fourteenth Amendment) or by naturalization (USCIS: 18 or older, usually a permanent
// resident for 5 years, or 3 if married to a citizen; English and civics tests; the Oath of Allegiance) ----------
export const NAT = { age: 18, years: 5, married: 3, run: 18 };
export const STEPS = ["kad hijau: penduduk tetap", `${NAT.years} tahun tinggal di AS`, "ujian bahasa Inggeris dan sivik", "Ikrar Taat Setia"];
export const natU = c => frac(c / NAT.run);
export const walker = c => smooth(0.04, 0.8, natU(c));                // 0 → 1 along the path
export const stepNow = c => Math.min(STEPS.length, Math.floor(walker(c) * STEPS.length + 0.15));
