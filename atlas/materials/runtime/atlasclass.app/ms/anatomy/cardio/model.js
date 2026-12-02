// Blood, heart and vessels: every number the pages quote and the figure draws. Physiology is the textbook's
// (OpenStax Anatomy and Physiology 2e, ch. 18–21): hematocrit about 45%, plasma about 55%, buffy coat under 1%;
// erythrocytes live up to 120 days; about 5.4 million per µL (men), 4.8 million (women); leukocytes 5000–10,000 per µL;
// the ABO and Rh groups; the SA node alone fires 80–100 times a minute, the AV node delays the signal about 100 ms;
// a 75-beat cycle of 800 ms (atrial systole 100, ventricular systole 270, diastole 430); stroke volume about 70 mL,
// end-diastolic volume about 130 mL; blood pressure 120/80 mm Hg and MAP = diastolic + (systolic − diastolic)/3.
// The ECG and pressure traces are illustrations of the textbook shapes, and the text says so.
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;
const bump = (x, c, w) => Math.exp(-(((x - c) / w) ** 2));
export const RUN = { blood: 6, rbc: 8, abo: 16, flow: 12, ecg: 3.2, cycle: 3.2, bp: 8, lymph: 12 };
export const STILL = { blood: 5, rbc: 5, abo: 2, flow: 4.5, ecg: 0.9, cycle: 0.9, bp: 2, lymph: 6 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- the blood, spun down ----------
export const SPUN = { plasma: 55, buffy: 1, rbc: 45 };       // percent of the tube (buffy coat under 1%)
export const PLASMA = [["Air", "kira-kira 92%", "membawa semua yang lain; menyimpan haba"], ["Protein", "albumin, globulin (antibodi), fibrinogen", "tekanan osmosis, pertahanan, pembekuan"], ["Zat terlarut lain", "ion, nutrien, bahan buangan, hormon, gas", 'transport']];
export const CELLS = [["Eritrosit (sel darah merah)", "kira-kira 5.4 juta per µL (lelaki), 4.8 juta (wanita)", "membawa O₂ dan sebahagian CO₂"], ["Leukosit (sel darah putih)", "5000–10,000 per µL", 'defense'], ["Platelet", "serpihan sel besar", 'clotting']];

// ---------- 6.1 the red cell and hemoglobin ----------
export const RBC = { life: 120, hemes: 4 };   // days; heme groups (O₂ each) per hemoglobin
export const loadAt = u => smooth(0.05, 0.4, u) * (1 - smooth(0.6, 0.95, u));    // 0 in tissues, 1 in the lungs

// ---------- 6.2 the ABO groups ----------
export const ABO = [
  { type: 'A', antigens: ['A'], antibodies: 'anti-B' }, { type: 'B', antigens: ['B'], antibodies: 'anti-A' },
  { type: 'AB', antigens: ['A', 'B'], antibodies: 'neither' }, { type: 'O', antigens: [], antibodies: "anti-A dan anti-B" },
];
// can a recipient take a donor's red cells? only if the donor's cells carry no antigen the recipient lacks
export const canGive = (donor, recipient) => donor.antigens.every(a => recipient.antigens.includes(a));

// ---------- 6.3 the path through the heart ----------
export const PATH = [
  { key: 'ra', name: "Atrium kanan", say: "darah rendah O₂ kembali dari badan (vena kava)" },
  { key: 'rv', name: "Ventrikel kanan", say: "melalui injap trikuspid; dipam keluar melalui batang pulmonari" },
  { key: 'lungs', name: "Peparu", say: "litar pulmonari: CO₂ keluar, O₂ masuk" },
  { key: 'la', name: "Atrium kiri", say: "darah kaya O₂ kembali (vena pulmonari)" },
  { key: 'lv', name: "Ventrikel kiri", say: "melalui injap mitral; dipam keluar melalui aorta ke badan" },
  { key: 'bodyH', name: "Badan", say: "litar sistemik: O₂ ke tisu, CO₂ kembali" },
];

// ---------- 6.4 the conduction system and the ECG (illustrative shape, mV against s) ----------
export const COND = [
  { key: 'sa', name: "Nodus SA", say: "perentak: mencetus sendiri, 80–100 kali seminit jika bersendirian" },
  { key: 'av', name: "Nodus AV", say: "melengahkan isyarat kira-kira 100 ms supaya atrium selesai dikosongkan" },
  { key: 'his', name: "Berkas AV dan cabang berkas", say: "membawa isyarat menuruni septum" },
  { key: 'purk', name: "Gentian Purkinje", say: "menyebarkannya melalui dinding ventrikel, dari apeks ke atas" },
];
export const SA = [80, 100], AV_MS = 100, HR = 75;
export const BEAT = 60 / HR;                      // s per beat: 0.8
export const ecgAt = t => { const x = t % BEAT; return 0.15 * bump(x, 0.08, 0.035) - 0.12 * bump(x, 0.215, 0.012) + 1.0 * bump(x, 0.235, 0.014) - 0.25 * bump(x, 0.255, 0.012) + 0.3 * bump(x, 0.45, 0.05); };
export const ecgSay = t => { const x = t % BEAT; return x < 0.13 ? "Gelombang P: atrium mengalami depolarisasi" : x < 0.19 ? "Segmen PR: kelengahan nodus AV" : x < 0.29 ? "Kompleks QRS: ventrikel mengalami depolarisasi" : x < 0.55 ? "Gelombang T: ventrikel mengalami repolarisasi" : "rehat antara denyutan"; };
export const condAt = t => { const x = t % BEAT; return x < 0.09 ? 0 : x < 0.19 ? 1 : x < 0.225 ? 2 : x < 0.3 ? 3 : -1; };

// ---------- 6.5 the cardiac cycle (ms) and cardiac output ----------
export const CC = { atrial: 100, vsys: 270, diast: 430 };
export const CC_MS = CC.atrial + CC.vsys + CC.diast;    // 800
export const SV = 70, EDV = 130, ESV = EDV - SV;         // mL
export const CO = HR * SV / 1000;                        // L/min: 5.25
export const volAt = ms => { const x = ms % CC_MS; return x < CC.atrial ? lerp(EDV - 20, EDV, smooth(0, CC.atrial, x)) : x < CC.atrial + CC.vsys ? lerp(EDV, ESV, smooth(CC.atrial + 40, CC.atrial + CC.vsys, x)) : lerp(ESV, EDV - 20, smooth(CC.atrial + CC.vsys + 60, CC_MS - 60, x)); };
export const ccSay = ms => { const x = ms % CC_MS; return x < CC.atrial ? "sistol atrium: atrium mengisi penuh ventrikel" : x < CC.atrial + CC.vsys ? "sistol ventrikel: ventrikel menolak keluar isi padu strok" : "diastol: jantung mengendur dan terisi"; };

// ---------- 6.6 vessels and blood pressure ----------
export const BP = { sys: 120, dia: 80 };
export const MAP = BP.dia + (BP.sys - BP.dia) / 3;       // 93.3 mm Hg
export const VESSELS = [["Arteri", "dinding tebal, berotot, kenyal", "tekanan tinggi, menjauhi jantung"], ["Kapilari", "setebal satu sel (endotelium)", "pertukaran dengan tisu"], ["Vena", "dinding nipis, ruang lebar; injap", "tekanan rendah, kembali ke jantung"]];
// pressure along the circuit (illustrative): x from 0 (aorta) to 1 (right atrium)
export const SEGS = [['aorta', 0], ['arteries', 0.18], ['arterioles', 0.38], ['capillaries', 0.56], ['venules', 0.72], ['veins', 0.84]];
export const pAt = (x, ph) => { const pulse = (1 - smooth(0.3, 0.5, x)), mean = x < 0.3 ? lerp(MAP, MAP - 8, x / 0.3) : x < 0.5 ? lerp(MAP - 8, 35, smooth(0.3, 0.5, x)) : x < 0.7 ? lerp(35, 18, (x - 0.5) / 0.2) : lerp(18, 2, smooth(0.7, 1, x));
  return mean + pulse * ((BP.sys - BP.dia) * (ph - 1 / 3)); };   // ph in [0, 1]: 0 diastole, 1 systole
export const phAt = u => { const x = frac(u * 4); return x < 0.3 ? smooth(0, 0.3, x) : 1 - smooth(0.3, 1, x); };

// ---------- 6.7 lymph and immunity ----------
export const DEFENSE = [
  ["Penghalang (semula jadi)", "kulit, mukus, asid perut", "menghalang patogen"], ["Gerak balas semula jadi", "fagosit, keradangan, demam, sel pembunuh semula jadi", "pantas, sama terhadap setiap penceroboh"],
  ["Adaptif: sel B", "menghasilkan antibodi", "khusus; diingati (sel memori)"], ["Adaptif: sel T", "sel T pembantu menyelaras; sel T sitotoksik membunuh sel yang dijangkiti", "khusus; diingati"],
];
