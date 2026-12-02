// Consequences of industrialization (AP World History Unit 6), c. 1750–1900: every date, number and name the pages,
// plates, readouts and questions use, and the clock of each scene. Pure functions; every loop closes on its scene's run.
// Sources are noted line by line; where historians disagree (deaths, migrant totals, output shares) the pages say
// "about" or "estimates vary". Regions of rule are drawn by modern country, spreading from a seed between two dates:
// a schematic of control, not a survey.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's year: holds at the start, runs forward, holds at the end, so the loop closes behind the fade
export const yearOf = (c, run, a, b, hold = 0.06) => a + (b - a) * smooth(hold, 0.86, frac(c / run));
const lerpSeries = (S, x) => { if (x <= S[0][0]) return S[0][1]; for (let i = 1; i < S.length; i++) if (x <= S[i][0]) { const [a, p] = S[i - 1], [b, q] = S[i]; return p + (q - p) * (x - a) / (b - a); } return S[S.length - 1][1]; };

export const UNIT = { n: 6, from: 1750, to: 1900, share: '12–15%' };
const C = (...names) => t => names.includes(t.country);

// ---------- the cover and 6.3: the scramble for Africa, 1870–1914 (Britannica, by country) ----------
// pow: br Britain, fr France, ot the other powers (Belgium's king, Germany, Portugal, Italy, Spain). The dates are the
// start of conquest or treaty and the year control was effective; a region's tiles fill from its seed between them.
export const AFR = { run: 30, from: 1870, to: 1914, resFrom: 1850, share1870: 10, share1914: 90 };   // about 10% of Africa under European rule in 1870, about 90% by 1914
export const afrYear = (c, res = 0) => yearOf(c, AFR.run, AFR.from + (AFR.resFrom - AFR.from) * res, AFR.to);
export const AFRICA = [
  // Britain
  { pow: 'br', name: "Tanah Jajahan Cape, Natal, kemudian republik Boer", d0: 1806, d1: 1902, seed: [18.4, -33.9], where: C("Afrika Selatan") },
  { pow: 'br', name: "Basutoland (Lesotho)", d0: 1868, d1: 1868, seed: [27.5, -29.3], where: C("Lesotho") },
  { pow: 'br', name: "Swaziland", d0: 1903, d1: 1906, seed: [31.1, -26.3], where: C('eSwatini') },
  { pow: 'br', name: "Bechuanaland (Botswana)", d0: 1885, d1: 1895, seed: [25.9, -24.6], where: C("Botswana") },
  { pow: 'br', name: "Rhodesia Selatan (Zimbabwe)", d0: 1890, d1: 1897, seed: [29, -21], where: C("Zimbabwe") },
  { pow: 'br', name: "Rhodesia Utara (Zambia)", d0: 1891, d1: 1900, seed: [28, -15.4], where: C("Zambia") },
  { pow: 'br', name: "Nyasaland (Malawi)", d0: 1891, d1: 1895, seed: [35, -15.8], where: C("Malawi") },
  { pow: 'br', name: "Mesir", d0: 1882, d1: 1882.6, seed: [29.9, 31.2], where: C("Mesir") },
  { pow: 'br', name: "Sudan Anglo-Mesir", d0: 1896, d1: 1899, seed: [31, 21.5], where: C("Sudan", "Sudan Selatan") },
  { pow: 'br', name: "Uganda", d0: 1890, d1: 1896, seed: [32.6, 0.3], where: C("Uganda") },
  { pow: 'br', name: "Afrika Timur British (Kenya)", d0: 1888, d1: 1900, seed: [39.7, -4], where: C("Kenya") },
  { pow: 'br', name: "Somaliland British", d0: 1884, d1: 1887, seed: [45, 10.4], where: C("Somaliland") },
  { pow: 'br', name: "Lagos, kemudian Nigeria", d0: 1861, d1: 1903, seed: [3.4, 6.5], where: C('Nigeria') },
  { pow: 'br', name: "Gold Coast dan Asante (Ghana)", d0: 1874, d1: 1901, seed: [-1.25, 5.1], where: C("Ghana") },
  { pow: 'br', name: "Sierra Leone", d0: 1808, d1: 1896, seed: [-13.2, 8.5], where: C("Sierra Leone") },
  { pow: 'br', name: "Gambia", d0: 1816, d1: 1894, seed: [-16.6, 13.45], where: C("Gambia") },
  // France
  { pow: 'fr', name: "Algeria", d0: 1830, d1: 1900, seed: [3.06, 36.75], where: C("Algeria") },
  { pow: 'fr', name: "Tunisia", d0: 1881, d1: 1882, seed: [10.2, 36.8], where: C("Tunisia") },
  { pow: 'fr', name: 'Morocco', d0: 1907, d1: 1912, seed: [-7.6, 33.6], where: t => t.country === 'Morocco' && t.lat < 34.8 },
  { pow: 'fr', name: "Senegal", d0: 1854, d1: 1890, seed: [-16.5, 16], where: C("Senegal") },
  { pow: 'fr', name: "Mauritania", d0: 1902, d1: 1912, seed: [-16, 18], where: C("Mauritania") },
  { pow: 'fr', name: "Sudan Perancis (Mali)", d0: 1880, d1: 1898, seed: [-11.4, 14.4], where: C("Mali") },
  { pow: 'fr', name: "Guinea", d0: 1880, d1: 1898, seed: [-13.7, 9.5], where: C("Guinea") },
  { pow: 'fr', name: "Côte d’Ivoire", d0: 1886, d1: 1898, seed: [-3.7, 5.2], where: C("Côte d'Ivoire") },
  { pow: 'fr', name: "Upper Volta (Burkina Faso)", d0: 1895, d1: 1898, seed: [-1.5, 12.4], where: C("Burkina Faso") },
  { pow: 'fr', name: "Dahomey (Benin)", d0: 1883, d1: 1894, seed: [2.6, 6.5], where: C("Benin") },
  { pow: 'fr', name: "Niger", d0: 1897, d1: 1912, seed: [2.1, 13.5], where: C("Niger") },
  { pow: 'fr', name: "Chad", d0: 1897, d1: 1912, seed: [15, 12.1], where: C("Chad") },
  { pow: 'fr', name: "Ubangi-Shari (Republik Afrika Tengah)", d0: 1889, d1: 1903, seed: [18.6, 4.4], where: C("Rep. Afrika Tengah") },
  { pow: 'fr', name: "Congo Perancis dan Gabon", d0: 1880, d1: 1890, seed: [9.45, 0.4], where: C("Congo", "Gabon") },
  { pow: 'fr', name: "Madagascar", d0: 1894, d1: 1897, seed: [46.3, -15.7], where: C("Madagascar") },
  { pow: 'fr', name: "Somaliland Perancis (Djibouti)", d0: 1884, d1: 1888, seed: [43.1, 11.6], where: C("Djibouti") },
  // the other powers
  { pow: 'ot', who: "Belgium", name: "Negeri Bebas Congo (milik Leopold II), Congo Belgium dari 1908", d0: 1879, d1: 1895, seed: [13.05, -5.85], where: C("Rep. Dem. Congo") },
  { pow: 'ot', who: "Jerman", name: "Togoland", d0: 1884, d1: 1899, seed: [1.2, 6.1], where: C("Togo") },
  { pow: 'ot', who: "Jerman", name: "Kamerun", d0: 1884, d1: 1907, seed: [9.7, 4.05], where: C("Cameroon") },
  { pow: 'ot', who: "Jerman", name: "Afrika Barat Daya Jerman", d0: 1884, d1: 1894, seed: [15.15, -26.65], where: C("Namibia") },
  { pow: 'ot', who: "Jerman", name: "Afrika Timur Jerman", d0: 1885, d1: 1898, seed: [39.3, -6.8], where: C("Tanzania", "Rwanda", "Burundi") },
  { pow: 'ot', who: "Portugal", name: "Angola (pantai)", d0: 1575, d1: 1850, seed: [13.2, -8.8], where: t => t.country === 'Angola' && t.lon < 14.6 },
  { pow: 'ot', who: "Portugal", name: "Angola (pedalaman)", d0: 1880, d1: 1915, seed: [15, -11], where: C('Angola') },
  { pow: 'ot', who: "Portugal", name: "Mozambique", d0: 1880, d1: 1902, seed: [34.8, -19.8], where: C("Mozambique") },
  { pow: 'ot', who: "Portugal", name: "Guinea Portugis", d0: 1879, d1: 1915, seed: [-15.6, 11.85], where: C('Guinea-Bissau') },
  { pow: 'ot', who: "Itali", name: "Eritrea", d0: 1882, d1: 1890, seed: [42.7, 13], where: C("Eritrea") },
  { pow: 'ot', who: "Itali", name: "Somaliland Itali", d0: 1889, d1: 1905, seed: [45.3, 2.05], where: C("Somalia") },
  { pow: 'ot', who: "Itali", name: "Libya (dirampas daripada Uthmaniyyah)", d0: 1911, d1: 1912.5, seed: [13.2, 32.9], where: C("Libya") },
  { pow: 'ot', who: "Sepanyol", name: "Sahara Sepanyol", d0: 1884, d1: 1912, seed: [-15.9, 23.7], where: C("Sahara Barat") },
  { pow: 'ot', who: "Sepanyol", name: "Maghribi utara", d0: 1912, d1: 1913, seed: [-5.3, 35.6], where: t => t.country === 'Morocco' && t.lat >= 34.8 },
  { pow: 'ot', who: "Sepanyol", name: "Guinea Sepanyol", d0: 1858, d1: 1900, seed: [8.8, 3.75], where: C("Guinea Khatulistiwa") },
];
export const INDEPENDENT = ["Ethiopia", "Liberia"];   // the two African states still independent in 1914
// the African countries (the map also shows southern Europe and Arabia)
export const AFRICAN = ["Algeria", "Tunisia", 'Morocco', "Libya", "Mesir", "Sahara Barat", "Mauritania", "Mali", "Niger", "Chad", "Sudan", "Eritrea", "Senegal", "Burkina Faso", "Ethiopia", "Gambia", 'Nigeria',
  "Cameroon", 'Guinea-Bissau', "Guinea", "Djibouti", "Benin", "Sudan Selatan", "Somalia", "Ghana", "Togo", "Somaliland", "Côte d'Ivoire", "Rep. Afrika Tengah", "Sierra Leone", "Liberia", "Kenya",
  "Rep. Dem. Congo", "Uganda", "Congo", "Guinea Khatulistiwa", "Gabon", "São Tomé dan Principe", "Rwanda", "Tanzania", "Burundi", 'Angola', "Zambia", "Malawi", "Mozambique", "Madagascar", "Zimbabwe",
  "Namibia", "Botswana", "Afrika Selatan", 'eSwatini', "Lesotho"];
// the scramble's turning points (Britannica)
export const AFR_EVENTS = [
  { y: 1869, text: "Terusan Suez dibuka" },
  { y: 1879, text: "Stanley menuntut Congo untuk Leopold II" },
  { y: 1882, text: "Britain menduduki Mesir" },
  { y: 1884, text: "Persidangan Berlin, 1884–1885" },
  { y: 1885, text: "Negeri Bebas Congo milik Leopold II diiktiraf" },
  { y: 1896, text: "Ethiopia mengalahkan Itali di Adwa (1 Mac)" },
  { y: 1898, text: "Omdurman; krisis Fashoda" },
  { y: 1899, text: "Perang Afrika Selatan (Boer), 1899–1902" },
  { y: 1908, text: "Belgium mengambil alih Congo daripada Leopold II" },
  { y: 1912, text: "Maghribi dibahagikan; Itali merampas Libya" },
];
export const afrEvent = y => AFR_EVENTS.filter(e => e.y <= y + 1e-6).pop() || null;
export const AFR_PLACES = [
  { name: "Terusan Suez", y: 1869, lon: 32.35, lat: 30.6 },
  { name: 'Adwa', y: 1896, lon: 38.9, lat: 14.17 },
  { name: "Fashoda", y: 1898, lon: 32.1, lat: 9.9 },
  { name: "Kimberley", y: 1871, lon: 24.77, lat: -28.74 },
];
export const BERLIN = { from: 1884, to: 1885, powers: 14 };   // 14 states sent delegates; no African ruler was invited
// 6.3: resistance in Africa, each rising in its year (Britannica)
export const RESIST = [
  { key: 'xhosa', name: "Pembunuhan lembu Xhosa", y: 1856, end: 1857, lon: 27.5, lat: -32.8, kind: 'millenarian', text: "Ramalan Nongqawuse: bunuh lembu, maka orang mati akan bangkit dan British akan disapu bersih. Puluhan ribu orang mati kebuluran." },
  { key: 'zulu', name: "Kerajaan Zulu, Isandlwana", y: 1879, lon: 30.65, lat: -28.36, kind: 'direct', text: "Tentera Zulu memusnahkan satu lajur British di Isandlwana (22 Januari 1879); Britain menang di Ulundi pada Julai tahun itu." },
  { key: 'mahdi', name: "negara Mahdi", y: 1881, end: 1898, lon: 32.48, lat: 15.65, kind: 'religious', text: "Muhammad Ahmad, sang Mahdi, menghalau orang Mesir dan British keluar dari Sudan (Khartoum, 1885); negaranya tumpas di Omdurman pada 1898." },
  { key: 'samori', name: "Samori Touré", y: 1882, end: 1898, lon: -8.9, lat: 10.6, kind: 'direct', text: "Empayar Wassoulou pimpinan Samori Touré memerangi Perancis selama enam belas tahun, sehingga beliau ditawan pada 1898." },
  { key: 'adwa', name: "Ethiopia, Adwa", y: 1896, lon: 38.9, lat: 14.17, kind: 'state', text: "Tentera Menelik II, yang bersenjatakan senapang moden, mengalahkan Itali di Adwa: Ethiopia kekal merdeka." },
  { key: 'asante', name: "Yaa Asantewaa", y: 1900, lon: -1.62, lat: 6.69, kind: 'direct', text: "Ibu permaisuri Asante, Yaa Asantewaa, memimpin Perang Takhta Emas menentang British (1900)." },
];
export const resistNow = y => RESIST.filter(r => r.y <= y + 1e-6).pop() || null;

// ---------- 6.1 rationales: Europe's share of the world's land, and the motives ----------
// Fieldhouse's figures, as quoted by Headrick (The Tools of Empire, 1981): land occupied or controlled by Europeans and
// their descendants (including former colonies such as the Americas), percent of the world's land surface
export const LANDSHARE = [[1800, 35], [1878, 67], [1914, 84]];
export const WHY = { run: 30 };
export const MOTIVES = [
  { key: 'econ', name: "ekonomi", what: "bahan mentah, pasaran dan pelaburan untuk industri" },
  { key: 'ideas', name: "ideologi", what: "“misi bertamadun,” mubaligh, Darwinisme Sosial" },
  { key: 'nation', name: "nasionalisme", what: "maruah, persaingan, pelabuhan dan stesen bekalan arang batu" },
  { key: 'tools', name: "kaedah", what: "kapal stim, kuinin, senapang isi dari belakang, mesingan Maxim" },
];
export const motiveU = (c, i) => { const u = frac(c / WHY.run); return smooth(0.03 + 0.14 * i, 0.13 + 0.14 * i, u) * (1 - smooth(0.93, 0.99, u)); };
export const motiveNow = c => { const u = frac(c / WHY.run); let k = 0; MOTIVES.forEach((m, i) => { if (u >= 0.03 + 0.14 * i) k = i; }); return MOTIVES[k]; };
export const barU = (c, i) => { const u = frac(c / WHY.run); return smooth(0.1 + 0.16 * i, 0.24 + 0.16 * i, u) * (1 - smooth(0.93, 0.99, u)); };
export const IDEAS = {
  spencer: { who: "Herbert Spencer", y: 1864, what: "“yang paling layak akan terus hidup”" },
  kipling: { who: "Rudyard Kipling", y: 1899, what: "“The White Man’s Burden”" },
  ferry: { y: 1885, who: "Jules Ferry" },          // his speech on colonial policy to the Chamber of Deputies, 28 July 1885
  maxim: 1884, quinine: 1820,                      // the Maxim gun demonstrated in 1884; quinine isolated in 1820 (Pelletier and Caventou)
};

// ---------- 6.2 state expansion in Asia and the Pacific, 1750–1914 ----------
// Each area's tiles take the date of the nearest of its seeds (Britannica): British India annexed piece by piece,
// French Indochina, the Dutch East Indies, Russia's Central Asia, Japan's Taiwan and Korea; the Philippines Spanish,
// then American from 1898. pow: br, fr, ot (Netherlands, Russia, Japan, the US), old (Spain and Portugal)
export const ASIA = { run: 30, from: 1750, to: 1914 };
export const asiaYear = c => yearOf(c, ASIA.run, ASIA.from, ASIA.to);
export const ASIA_RULE = [
  { pow: 'br', name: "India British", where: C("India", "Pakistan", "Bangladesh"), seeds: [
    [88.4, 22.6, 1757, "Bengal (Plassey)"], [85.5, 25.5, 1765, "Bihar"], [80.3, 13.1, 1792, "Carnatic"], [76.6, 12.3, 1799, "Mysore"], [78.5, 10.5, 1801, "selatan jauh"],
    [77.2, 28.6, 1803, "Delhi"], [72.9, 19.1, 1818, "tanah Maratha"], [78.2, 22.5, 1818, "India tengah"], [74, 26.5, 1818, "Rajputana"], [92, 26.2, 1826, "Assam"],
    [68.4, 25.4, 1843, "Sind"], [74.3, 31.5, 1849, "Punjab"], [75, 34, 1846, "Kashmir"], [81, 26.8, 1856, "Awadh"], [70, 31, 1849, "sempadan"]] },
  { pow: 'br', name: "Ceylon", where: C("Sri Lanka"), seeds: [[79.9, 6.9, 1796, "Ceylon"]] },
  { pow: 'br', name: "Burma", where: C("Myanmar"), seeds: [[93.5, 20.2, 1826, "Arakan"], [98.4, 14, 1826, "Tenasserim"], [96.2, 16.8, 1852, "Burma Hilir"], [96.1, 21.9, 1885, "Burma Hulu"], [97, 25.4, 1886, "utara"]] },
  { pow: 'br', name: "Tanah Melayu dan Borneo", where: t => ["Malaysia", "Singapura", "Brunei"].includes(t.country), seeds: [[100.3, 5.4, 1786, "Pulau Pinang"], [103.8, 1.35, 1819, "Singapura"], [101.7, 3.1, 1874, "Negeri-negeri Melayu"], [102.5, 5, 1909, "negeri-negeri utara"], [113, 3, 1888, "Sarawak, Brunei, Borneo Utara"]] },
  { pow: 'fr', name: "Indochina Perancis", where: C("Vietnam", "Kemboja", "Laos"), seeds: [[106.7, 10.8, 1859, "Saigon, Cochinchina"], [104.9, 11.6, 1863, "Kemboja"], [107.6, 16.5, 1883, "Annam"], [105.8, 21, 1884, "Tonkin"], [102.6, 18, 1893, "Laos"]] },
  { pow: 'ot', who: "Belanda", name: "Hindia Timur Belanda", where: C("Indonesia"), seeds: [[106.8, -6.2, 1750, "Batavia"], [110.4, -7.5, 1830, "Jawa (selepas Perang Jawa)"], [100.4, -0.9, 1838, "Sumatera barat"], [104, -3, 1860, "Sumatera selatan"],
    [113, -1, 1860, "Borneo"], [128, -3.5, 1750, "Maluku"], [120, -2, 1905, "Sulawesi"], [95.3, 5.4, 1904, "Acheh"], [115.2, -8.5, 1908, "Bali"], [138, -4, 1898, "New Guinea barat"], [121, -9.5, 1910, "Nusa Tenggara"]] },
  { pow: 'ot', who: "Jerman dan Britain", name: "New Guinea", where: C("Papua New Guinea"), seeds: [[147, -6, 1884, "New Guinea"]] },
  { pow: 'ot', who: 'Russia', name: "Asia Tengah Rusia", where: C("Kazakhstan", "Uzbekistan", "Kyrgyzstan", "Tajikistan", "Turkmenistan"), seeds: [[72, 50, 1822, "padang rumput Kazakh"], [76.9, 43.25, 1854, "Vernyi (Almaty)"],
    [69.3, 41.3, 1865, "Tashkent"], [67, 39.65, 1868, "Samarkand"], [71.8, 40.4, 1876, "Kokand"], [68.8, 38.6, 1868, "Bukhara (naungan)"], [61.8, 37.6, 1884, "Merv"], [74.6, 42.9, 1867, "tanah Kyrgyz"]] },
  { pow: 'ot', who: 'Russia', name: "Timur Jauh Rusia", where: t => t.country === 'Russia' && t.lon > 127 && t.lat < 54, seeds: [[132, 47, 1858, "Amur"], [131.9, 43.1, 1860, "Vladivostok"]] },
  { pow: 'ot', who: "Jepun", name: 'Taiwan', where: C('Taiwan'), seeds: [[121, 23.7, 1895, 'Taiwan']] },
  { pow: 'ot', who: "Jepun", name: "Korea", where: C("Korea Utara", "Korea Selatan"), seeds: [[126.98, 37.57, 1905, "Korea (naungan 1905, dilampirkan 1910)"]] },
  { pow: 'ot', who: "Amerika Syarikat", name: "Filipina", where: C("Filipina"), seeds: [[121, 14.6, 1898, "Filipina"]] },
  { pow: 'old', who: "Sepanyol", name: "Filipina Sepanyol", where: C("Filipina"), seeds: [[121, 14.6, 1571, "Manila"]], until: 1898 },
  { pow: 'old', who: "Portugal", name: "Timor Portugis", where: C('Timor-Leste'), seeds: [[125.6, -8.55, 1702, "Dili"]] },
];
export const RUSSIA_OLD = 1700;   // Siberia: Russian since the 1600s
export const ASIA_PLACES = [
  { key: 'plassey', name: "Plassey", y: 1757, lon: 88.25, lat: 23.8, pow: 'br' },
  { key: 'singapore', name: "Singapura", y: 1819, lon: 103.8, lat: 1.35, pow: 'br' },
  { key: 'hong-kong', name: "Hong Kong", y: 1842, lon: 114.17, lat: 22.3, pow: 'br' },
  { key: 'meerut-1857', name: "Meerut, 1857", y: 1857, lon: 77.7, lat: 29, pow: 'br' },
  { key: 'saigon', name: "Saigon", y: 1859, lon: 106.7, lat: 10.8, pow: 'fr' },
  { key: 'tashkent', name: "Tashkent", y: 1865, lon: 69.3, lat: 41.3, pow: 'ot' },
  { key: 'seoul', name: "Seoul", y: 1910, lon: 126.98, lat: 37.57, pow: 'ot' },
];
export const ASIA_EVENTS = [
  { y: 1757, text: "Syarikat Hindia Timur menang di Plassey" },
  { y: 1765, text: "Syarikat memperoleh hak mengutip cukai di Bengal" },
  { y: 1799, text: "Mysore jatuh (Tipu Sultan terbunuh)" },
  { y: 1818, text: "Kuasa Maratha dikalahkan" },
  { y: 1825, text: "Perang Jawa menentang pemerintahan Belanda (1825–1830)" },
  { y: 1830, text: "Sistem Tanaman Paksa di Jawa" },
  { y: 1849, text: "Britain melampirkan Punjab" },
  { y: 1857, text: "Pemberontakan India, 1857–1858" },
  { y: 1858, text: "Pemerintahan Mahkota di India: Raj" },
  { y: 1862, text: "Perancis merampas Cochinchina" },
  { y: 1865, text: "Rusia merampas Tashkent" },
  { y: 1876, text: "Victoria dilantik Maharani India" },
  { y: 1885, text: "Britain menakluk Burma Hulu" },
  { y: 1887, text: "Perancis membentuk Kesatuan Indochina" },
  { y: 1895, text: "Jepun merampas Taiwan" },
  { y: 1898, text: "AS merampas Hawaii dan Filipina" },
  { y: 1910, text: "Jepun menggabungkan Korea" },
];
export const asiaEvent = y => ASIA_EVENTS.filter(e => e.y <= y + 1e-6).pop() || null;
export const INDIA = { plassey: 1757, revolt: [1857, 1858], raj: 1858, empress: 1876, congress: 1885 };   // the Indian National Congress: 1885

// ---------- 6.4 export economies: a raw material each, carried to the industrial core, finished goods back ----------
// (Britannica; the regions are the classic examples the course names: cotton, rubber, palm oil, sugar, wheat, meat,
// guano, metals and minerals)
export const ECON = { run: 30 };
export const EXPORTS = [
  { key: 'cotton', name: 'cotton', where: "Mesir, India, Selatan AS", at: [[31, 30.2], [77, 21], [-87, 33]], cty: ["Mesir", "India"], states: ['MS', 'AL', 'GA', 'SC', 'LA', 'TX', 'AR', 'TN'] },
  { key: 'rubber', name: 'rubber', where: "Congo, Amazon", at: [[23, -2], [-60, -3.1]], cty: ["Rep. Dem. Congo"], poly: [[-70, 1], [-50, 1], [-50, -9], [-70, -9]], polyCty: "Brazil" },
  { key: 'palm', name: "minyak kelapa sawit", where: "Afrika Barat", at: [[7, 6]], cty: ['Nigeria', "Ghana", "Benin", "Togo", "Côte d'Ivoire", "Sierra Leone"] },
  { key: 'sugar', name: 'sugar', where: "Cuba, Hawaii, Jawa", at: [[-79, 22], [110.4, -7.3]], cty: ["Cuba"], poly: [[105, -6], [115, -6], [115, -9], [105, -9]], polyCty: "Indonesia" },
  { key: 'wheat', name: "gandum dan daging lembu", where: "Argentina, Australia", at: [[-61, -34], [146, -33]], cty: ["Argentina", "Uruguay"], poly: [[138, -26], [154, -26], [154, -39], [138, -39]], polyCty: "Australia" },
  { key: 'guano', name: "guano dan nitrat", where: "Peru, Chile", at: [[-76.2, -13.6], [-69.9, -21]], cty: ["Peru", "Chile"] },
  { key: 'minerals', name: "emas, berlian dan tembaga", where: "Afrika Selatan, Chile, Zambia", at: [[28, -26.2], [24.77, -28.74]], cty: ["Afrika Selatan"] },
];
export const CORE = ['United Kingdom', "Perancis", "Jerman", "Belgium", "Belanda"];
export const CORE_US = ['NY', 'PA', 'NJ', 'MA', 'CT', 'RI', 'OH', 'MI', 'IL', 'IN', 'WI', 'MD', 'DE', 'NH', 'VT', 'ME'];
export const LONDON = [-0.1, 51.5];
export const EX_T = { first: 0.04, step: 0.1, fly: 0.12, back: 0.8 };   // each commodity's slot in the run; finished goods go back out at 0.8
export const exportU = (c, i) => { const s = EX_T.first + EX_T.step * i; return smooth(s, s + EX_T.fly, frac(c / ECON.run)); };
export const goodsU = c => smooth(EX_T.back, EX_T.back + 0.1, frac(c / ECON.run));
export const exportNow = c => { const u = frac(c / ECON.run); if (u >= EX_T.back) return null; let k = 0; EXPORTS.forEach((e, i) => { if (u >= EX_T.first + EX_T.step * i) k = i; }); return EXPORTS[k]; };
// shares of world manufacturing output, percent (Bairoch 1982, as tabulated by Paul Kennedy, The Rise and Fall of the
// Great Powers, 1987, table 6). Other historians think Asia's early shares too high, but the direction is not disputed.
export const MFG_YEARS = [1750, 1800, 1830, 1860, 1880, 1900];
export const MFG = {
  china: [32.8, 33.3, 29.8, 19.7, 12.5, 6.2],
  india: [24.5, 19.7, 17.6, 8.6, 2.8, 1.7],
  uk: [1.9, 4.3, 9.5, 19.9, 22.9, 18.5],
  us: [0.1, 0.8, 2.4, 7.2, 14.7, 23.6],
};
export const mfgAt = (k, y) => MFG[k][MFG_YEARS.indexOf(y)];
export const SUEZ = { opened: 1869, shares: 1875, egyptDebt: 1876 };   // Britain bought Egypt's canal shares in 1875; the Caisse de la Dette, 1876
export const KIMBERLEY = 1871, RAND = 1886, DEBEERS = 1888;

// ---------- 6.5 economic imperialism in China: opium in, silver out, the treaty ports, the spheres ----------
export const CHINA = { run: 30, from: 1800, to: 1900 };
export const chinaYear = c => yearOf(c, CHINA.run, CHINA.from, CHINA.to);
// opium chests imported a year: about 4,500 in 1800, about 10,000 in the 1820s, about 40,000 by 1838 (Britannica;
// estimates vary). Drawn one chest per thousand.
export const OPIUM = [[1800, 4500], [1825, 10000], [1838, 40000]];
export const opiumAt = y => y > 1839 ? null : Math.exp(lerpSeries(OPIUM.map(([a, b]) => [a, Math.log(b)]), y));
export const LIN = { y: 1839, chests: 20283, place: "Humen" };   // Lin Zexu destroyed 20,283 chests at Humen, June 1839
export const OPIUM_WARS = [{ n: "Pertama", from: 1839, to: 1842, treaty: "Perjanjian Nanjing (1842)" }, { n: "Kedua", from: 1856, to: 1860, treaty: "Perjanjian Tianjin (1858), Konvensyen Beijing (1860)" }];
export const NANJING = { y: 1842, indemnity: 21, ports: 5, cede: "Hong Kong" };   // 21 million silver dollars; five ports; Hong Kong ceded
export const PORTS = [
  { name: "Guangzhou (Kanton)", y: 1842, lon: 113.26, lat: 23.13 }, { name: "Xiamen (Amoy)", y: 1842, lon: 118.08, lat: 24.48 }, { name: "Fuzhou", y: 1842, lon: 119.3, lat: 26.08 },
  { name: "Ningbo", y: 1842, lon: 121.55, lat: 29.87 }, { name: "Shanghai", y: 1842, lon: 121.47, lat: 31.23 },
  { name: "Tianjin", y: 1860, lon: 117.2, lat: 39.13 }, { name: "Hankou", y: 1861, lon: 114.3, lat: 30.6 }, { name: "Yingkou (Niuzhuang)", y: 1861, lon: 122.2, lat: 40.7 },
];
// spheres of influence, about 1898 (Britannica): rough polygons over the provinces, [lon, lat]
export const SPHERES = [
  { pow: 'br', name: "Britain: lembah Yangtze", y: 1898, poly: [[102, 33.5], [112, 33.5], [118.5, 34.5], [122.5, 32.5], [122.5, 28.5], [117, 28], [113, 25.3], [108, 26], [102, 26.5], [97.5, 28.5], [99, 32]] },
  { pow: 'fr', name: "Perancis: Yunnan, Guangxi dan Guangzhouwan", y: 1897, poly: [[97.5, 28.5], [102, 26.5], [108, 26], [111.5, 24], [111.5, 21], [106, 21.5], [101, 21], [97.5, 24]] },
  { pow: 'ot', who: "Jerman", name: "Jerman: Shandong", y: 1898, poly: [[114.8, 36.2], [115.5, 38.3], [118.5, 38.4], [122.8, 37.6], [121, 35.4], [118.5, 34.4], [116, 34.6]] },
  { pow: 'ot', who: 'Russia', name: "Rusia: Manchuria", y: 1898, poly: [[119, 40.5], [121, 38.7], [123, 39.6], [125, 40.2], [131, 42.5], [135, 48.5], [127, 53.6], [119, 53.4], [117, 47]] },
  { pow: 'ot', who: "Jepun", name: "Jepun: Fujian", y: 1898, poly: [[115.8, 24.6], [117, 23.5], [120.5, 26.5], [120.5, 28], [118.2, 28.3], [116.4, 26.5]] },
];
export const CHINA_EVENTS = [
  { y: 1800, text: "Candu India ke Kanton, dibayar dengan perak" },
  { y: 1839, text: "Lin Zexu memusnahkan 20,283 peti" },
  { y: 1840, text: "Perang Candu Pertama (1839–1842)" },
  { y: 1842, text: "Perjanjian Nanjing: Hong Kong, lima pelabuhan" },
  { y: 1850, text: "Pemberontakan Taiping (1850–1864)" },
  { y: 1856, text: "Perang Candu Kedua (1856–1860)" },
  { y: 1860, text: "Konvensyen Beijing: lebih banyak pelabuhan" },
  { y: 1895, text: "Jepun mengalahkan China; Taiwan diserahkan" },
  { y: 1898, text: "Kuasa-kuasa besar membahagikan lingkungan pengaruh" },
  { y: 1899, text: "Nota “Pintu Terbuka” AS" },
];
export const chinaEvent = y => CHINA_EVENTS.filter(e => e.y <= y + 1e-6).pop() || null;
export const OPIUM_ROUTE = [[88.3, 22.5], [89, 19.5], [92, 14], [95, 8.5], [98.3, 5.8], [100.8, 3], [103.9, 1.2], [106, 4.5], [109.3, 11], [111.5, 17], [113.6, 22.2]];
export const CANTON = [113.26, 23.13], CALCUTTA = [88.35, 22.55];
export const LATAM = { britishInvest: "kereta api, pelabuhan, lombong dan pinjaman", bananas: 1899 };   // United Fruit: 1899

// ---------- 6.6 and 6.7 migration: McKeown's three great circuits, the coerced routes, the enclaves ----------
// Adam McKeown, "Global Migration, 1846–1940," Journal of World History 15 (2004): long-distance migrants, millions
export const CIRCUITS = [
  { key: 'atl', name: "Orang Eropah ke benua Amerika", lo: 55, hi: 58, pal: 'red', routes: [
    [[-8, 53.3], [-30, 50], [-55, 44], [-71.06, 42.36]], [[10, 53.5], [0, 50.5], [-30, 45], [-74, 40.7]], [[24, 57], [0, 57.5], [-40, 52], [-71.2, 46.8]],
    [[14.3, 40.8], [-6, 36], [-18, 30], [-30, 18], [-46.3, -23.9]], [[14.3, 40.8], [-6, 36], [-18, 30], [-30, 8], [-58.4, -34.6]]] },
  { key: 'south', name: "Orang India dan China selatan ke Asia Tenggara, pinggir Lautan Hindi dan Pasifik Selatan", short: "Orang India dan China selatan ke Asia Tenggara", lo: 48, hi: 52, pal: 'blue', routes: [
    [[88.3, 22.5], [92, 17], [96.2, 16.8]], [[80.3, 13.1], [90, 6], [100.3, 5.4], [101.7, 3.1]], [[113.3, 23.1], [110, 12], [103.8, 1.35]],
    [[118.1, 24.5], [120, 18], [120.97, 14.6]], [[113.3, 23.1], [109, 5], [106.8, -6.2]], [[80.3, 13.1], [70, -5], [57.5, -20.2]]] },
  { key: 'north', name: "Orang Asia timur laut dan Rusia ke Manchuria, Siberia dan Asia Tengah", short: "ke Manchuria, Siberia, Asia Tengah", lo: 46, hi: 51, pal: 'dark', routes: [
    [[117, 36.5], [121, 40], [123.4, 41.8], [126.6, 45.8]], [[37.6, 55.75], [60, 56], [82.9, 55]], [[30.5, 50.4], [50, 48], [69.3, 41.3]], [[37.6, 55.75], [70, 54], [104.3, 52.3]]] },
];
export const MCKEOWN = { from: 1846, to: 1940 };
// coerced and contract labor (Northrup, Indentured Labor in the Age of Imperialism, 1995; Britannica)
export const BOUND = [
  { key: 'india', name: "orang India yang dikontrakkan", to: "Mauritius, Caribbean, Natal, Fiji", y0: 1834, y1: 1917, routes: [
    [[80.3, 13.1], [60, -15], [20, -37], [-10, -15], [-40, 0], [-61.2, 10.6]], [[80.3, 13.1], [55, -15], [31, -29.9]], [[80.3, 13.1], [100, -15], [120, -37], [155, -35], [178.4, -18.1]]] },
  { key: 'china', name: "buruh kontrak China", to: "Cuba dan Peru", y0: 1847, y1: 1874, routes: [
    [[113.3, 23.1], [106, -7], [60, -32], [20, -37], [-20, -5], [-60, 15], [-82.4, 23.1]]] },
  { key: 'convict', name: "banduan British", to: "Australia", y0: 1788, y1: 1868, routes: [
    [[-0.1, 51.5], [-20, 20], [0, -30], [20, -38], [80, -40], [115, -35], [151.2, -33.9]]] },
];
export const CONVICTS = 162000;   // transported to Australia, 1788–1868 (about)
export const CUBA_CHINESE = 125000, PERU_CHINESE = 100000;   // about, 1847–1874
export const INDIAN_INDENTURED = 1.3;   // millions, about (Northrup)
export const MIG = { run: 30 };
export const IRELAND = { c1841: 8175124, c1851: 6552385, died: 1, left: 1 };   // census of Ireland; the famine, 1845–1852: about a million died, a million or more emigrated
export const WORLDPOP = [[1800, 1.0], [1900, 1.6]];   // billions, about (UN estimates)
// 6.7: enclaves (red) and receiving societies' restrictions (blue), each rising in its year
export const ENCLAVES = [
  { key: 'chinatown-san-francisco', name: "Chinatown, San Francisco", y: 1850, lon: -122.4, lat: 37.8 },
  { key: 'irish-boston-and-new-york', name: "Boston dan New York orang Ireland", y: 1847, lon: -71.06, lat: 42.36 },
  { key: 'italians-in-buenos-aires', name: "Orang Itali di Buenos Aires", y: 1880, lon: -58.4, lat: -34.6 },
  { key: 'indians-in-natal-and-trinidad', name: "Orang India di Natal dan Trinidad", y: 1860, lon: 31, lat: -29.9 },
  { key: 'chinese-in-singapore-and-malaya', name: "Orang China di Singapura dan Tanah Melayu", y: 1850, lon: 103.8, lat: 1.35 },
  { key: 'japanese-in-hawaii', name: "Orang Jepun di Hawaii", y: 1885, lon: -157.8, lat: 21.3 },
];
export const LIMITS = [
  { name: "Akta Pengecualian China, AS", y: 1882, lon: -77, lat: 38.9 },
  { name: "Australia Putih (Akta Sekatan Imigresen)", y: 1901, lon: 145, lat: -37.8 },
];
export const migU = (c, i) => { const u = frac(c / MIG.run); return smooth(0.04 + 0.12 * i, 0.2 + 0.12 * i, u) * (1 - smooth(0.92, 0.99, u)); };
export const EFF = { run: 30, from: 1840, to: 1910 };
export const effYear = c => yearOf(c, EFF.run, EFF.from, EFF.to);

// ---------- 6.8 causation: the age on one line, causes joined to their effects ----------
// [year, short name, row (0 industry and trade, 1 empire and resistance, 2 people on the move), its cause (index) or −1]
export const EVENTS = [
  [1757, "Plassey", 1, -1],
  [1769, "Enjin Watt", 0, -1],
  [1780, "Túpac Amaru II", 1, -1],
  [1788, "banduan ke Australia", 2, -1],
  [1830, "Sistem Tanaman Paksa Jawa", 0, -1],
  [1834, "buruh kontrak India", 2, -1],
  [1839, "Perang Candu", 1, 0],
  [1842, "pelabuhan perjanjian", 0, 6],
  [1845, "Kebuluran Ireland", 2, -1],
  [1857, "Pemberontakan India", 1, 0],
  [1858, "Raj", 1, 9],
  [1869, "Terusan Suez", 0, 1],
  [1876, "kapal berpendingin", 0, 1],
  [1882, "Akta Pengecualian Cina", 2, -1],
  [1884, "Persidangan Berlin", 1, 11],
  [1896, 'Adwa', 1, 14],
  [1898, "lingkungan pengaruh di China", 0, 7],
].map(([y, name, row, cause]) => ({ y, name, row, cause }));
export const CAUSE = { run: 30, from: 1750, to: 1902 };
export const causeYear = c => yearOf(c, CAUSE.run, CAUSE.from, CAUSE.to);
// the region a power last began to take by year y (for the plates)
export const afrLatest = (pow, y) => { let best = null; for (const r of AFRICA) if (r.pow === pow && r.d0 <= y && r.d0 >= 1860 && (!best || r.d0 >= best.d0)) best = r; return best; };
