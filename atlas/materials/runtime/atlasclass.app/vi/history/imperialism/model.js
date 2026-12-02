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
  { pow: 'br', name: "Thuộc địa Cape, Natal, rồi các nước cộng hòa Boer", d0: 1806, d1: 1902, seed: [18.4, -33.9], where: C("Nam Phi") },
  { pow: 'br', name: "Basutoland (Lesotho)", d0: 1868, d1: 1868, seed: [27.5, -29.3], where: C("Lesotho") },
  { pow: 'br', name: "Swaziland", d0: 1903, d1: 1906, seed: [31.1, -26.3], where: C('eSwatini') },
  { pow: 'br', name: "Bechuanaland (Botswana)", d0: 1885, d1: 1895, seed: [25.9, -24.6], where: C("Botswana") },
  { pow: 'br', name: "Nam Rhodesia (Zimbabwe)", d0: 1890, d1: 1897, seed: [29, -21], where: C("Zimbabwe") },
  { pow: 'br', name: "Bắc Rhodesia (Zambia)", d0: 1891, d1: 1900, seed: [28, -15.4], where: C("Zambia") },
  { pow: 'br', name: "Nyasaland (Malawi)", d0: 1891, d1: 1895, seed: [35, -15.8], where: C("Malawi") },
  { pow: 'br', name: "Ai Cập", d0: 1882, d1: 1882.6, seed: [29.9, 31.2], where: C("Ai Cập") },
  { pow: 'br', name: "Sudan thuộc Anh–Ai Cập", d0: 1896, d1: 1899, seed: [31, 21.5], where: C("Sudan", "Nam Sudan") },
  { pow: 'br', name: "Uganda", d0: 1890, d1: 1896, seed: [32.6, 0.3], where: C("Uganda") },
  { pow: 'br', name: "Đông Phi thuộc Anh (Kenya)", d0: 1888, d1: 1900, seed: [39.7, -4], where: C("Kenya") },
  { pow: 'br', name: "Somaliland thuộc Anh", d0: 1884, d1: 1887, seed: [45, 10.4], where: C("Somaliland") },
  { pow: 'br', name: "Lagos, rồi Nigeria", d0: 1861, d1: 1903, seed: [3.4, 6.5], where: C('Nigeria') },
  { pow: 'br', name: "Bờ Biển Vàng và Asante (Ghana)", d0: 1874, d1: 1901, seed: [-1.25, 5.1], where: C("Ghana") },
  { pow: 'br', name: "Sierra Leone", d0: 1808, d1: 1896, seed: [-13.2, 8.5], where: C("Sierra Leone") },
  { pow: 'br', name: "Gambia", d0: 1816, d1: 1894, seed: [-16.6, 13.45], where: C("Gambia") },
  // France
  { pow: 'fr', name: "Algeria", d0: 1830, d1: 1900, seed: [3.06, 36.75], where: C("Algeria") },
  { pow: 'fr', name: "Tunisia", d0: 1881, d1: 1882, seed: [10.2, 36.8], where: C("Tunisia") },
  { pow: 'fr', name: 'Morocco', d0: 1907, d1: 1912, seed: [-7.6, 33.6], where: t => t.country === 'Morocco' && t.lat < 34.8 },
  { pow: 'fr', name: "Senegal", d0: 1854, d1: 1890, seed: [-16.5, 16], where: C("Senegal") },
  { pow: 'fr', name: "Mauritania", d0: 1902, d1: 1912, seed: [-16, 18], where: C("Mauritania") },
  { pow: 'fr', name: "Sudan thuộc Pháp (Mali)", d0: 1880, d1: 1898, seed: [-11.4, 14.4], where: C("Mali") },
  { pow: 'fr', name: "Guinea", d0: 1880, d1: 1898, seed: [-13.7, 9.5], where: C("Guinea") },
  { pow: 'fr', name: "Côte d’Ivoire", d0: 1886, d1: 1898, seed: [-3.7, 5.2], where: C("Côte d'Ivoire") },
  { pow: 'fr', name: "Thượng Volta (Burkina Faso)", d0: 1895, d1: 1898, seed: [-1.5, 12.4], where: C("Burkina Faso") },
  { pow: 'fr', name: "Dahomey (Benin)", d0: 1883, d1: 1894, seed: [2.6, 6.5], where: C("Benin") },
  { pow: 'fr', name: "Niger", d0: 1897, d1: 1912, seed: [2.1, 13.5], where: C("Niger") },
  { pow: 'fr', name: "Chad", d0: 1897, d1: 1912, seed: [15, 12.1], where: C("Chad") },
  { pow: 'fr', name: "Ubangi-Shari (Cộng hòa Trung Phi)", d0: 1889, d1: 1903, seed: [18.6, 4.4], where: C("Cộng hòa Trung Phi") },
  { pow: 'fr', name: "Congo thuộc Pháp và Gabon", d0: 1880, d1: 1890, seed: [9.45, 0.4], where: C("Congo", "Gabon") },
  { pow: 'fr', name: "Madagascar", d0: 1894, d1: 1897, seed: [46.3, -15.7], where: C("Madagascar") },
  { pow: 'fr', name: "Somaliland thuộc Pháp (Djibouti)", d0: 1884, d1: 1888, seed: [43.1, 11.6], where: C("Djibouti") },
  // the other powers
  { pow: 'ot', who: "Bỉ", name: "Nhà nước Tự do Congo (của Leopold II), Congo thuộc Bỉ từ năm 1908", d0: 1879, d1: 1895, seed: [13.05, -5.85], where: C("CHDC Congo") },
  { pow: 'ot', who: "Đức", name: "Togoland", d0: 1884, d1: 1899, seed: [1.2, 6.1], where: C("Togo") },
  { pow: 'ot', who: "Đức", name: "Kamerun", d0: 1884, d1: 1907, seed: [9.7, 4.05], where: C("Cameroon") },
  { pow: 'ot', who: "Đức", name: "Tây Nam Phi thuộc Đức", d0: 1884, d1: 1894, seed: [15.15, -26.65], where: C("Namibia") },
  { pow: 'ot', who: "Đức", name: "Đông Phi thuộc Đức", d0: 1885, d1: 1898, seed: [39.3, -6.8], where: C("Tanzania", "Rwanda", "Burundi") },
  { pow: 'ot', who: "Bồ Đào Nha", name: "Angola (vùng ven biển)", d0: 1575, d1: 1850, seed: [13.2, -8.8], where: t => t.country === 'Angola' && t.lon < 14.6 },
  { pow: 'ot', who: "Bồ Đào Nha", name: "Angola (vùng nội địa)", d0: 1880, d1: 1915, seed: [15, -11], where: C('Angola') },
  { pow: 'ot', who: "Bồ Đào Nha", name: "Mozambique", d0: 1880, d1: 1902, seed: [34.8, -19.8], where: C("Mozambique") },
  { pow: 'ot', who: "Bồ Đào Nha", name: "Guinea thuộc Bồ Đào Nha", d0: 1879, d1: 1915, seed: [-15.6, 11.85], where: C('Guinea-Bissau') },
  { pow: 'ot', who: "Ý", name: "Eritrea", d0: 1882, d1: 1890, seed: [42.7, 13], where: C("Eritrea") },
  { pow: 'ot', who: "Ý", name: "Somaliland thuộc Ý", d0: 1889, d1: 1905, seed: [45.3, 2.05], where: C("Somalia") },
  { pow: 'ot', who: "Ý", name: "Libya (lấy từ tay người Ottoman)", d0: 1911, d1: 1912.5, seed: [13.2, 32.9], where: C("Libya") },
  { pow: 'ot', who: "Tây Ban Nha", name: "Sahara thuộc Tây Ban Nha", d0: 1884, d1: 1912, seed: [-15.9, 23.7], where: C("Tây Sahara") },
  { pow: 'ot', who: "Tây Ban Nha", name: "bắc Morocco", d0: 1912, d1: 1913, seed: [-5.3, 35.6], where: t => t.country === 'Morocco' && t.lat >= 34.8 },
  { pow: 'ot', who: "Tây Ban Nha", name: "Guinea thuộc Tây Ban Nha", d0: 1858, d1: 1900, seed: [8.8, 3.75], where: C("Guinea Xích đạo") },
];
export const INDEPENDENT = ["Ethiopia", "Liberia"];   // the two African states still independent in 1914
// the African countries (the map also shows southern Europe and Arabia)
export const AFRICAN = ["Algeria", "Tunisia", 'Morocco', "Libya", "Ai Cập", "Tây Sahara", "Mauritania", "Mali", "Niger", "Chad", "Sudan", "Eritrea", "Senegal", "Burkina Faso", "Ethiopia", "Gambia", 'Nigeria',
  "Cameroon", 'Guinea-Bissau', "Guinea", "Djibouti", "Benin", "Nam Sudan", "Somalia", "Ghana", "Togo", "Somaliland", "Côte d'Ivoire", "Cộng hòa Trung Phi", "Sierra Leone", "Liberia", "Kenya",
  "CHDC Congo", "Uganda", "Congo", "Guinea Xích đạo", "Gabon", "São Tomé và Príncipe", "Rwanda", "Tanzania", "Burundi", 'Angola', "Zambia", "Malawi", "Mozambique", "Madagascar", "Zimbabwe",
  "Namibia", "Botswana", "Nam Phi", 'eSwatini', "Lesotho"];
// the scramble's turning points (Britannica)
export const AFR_EVENTS = [
  { y: 1869, text: "Kênh đào Suez khánh thành" },
  { y: 1879, text: "Stanley cắm mốc chiếm Congo cho Leopold II" },
  { y: 1882, text: "Anh chiếm đóng Ai Cập" },
  { y: 1884, text: "Hội nghị Berlin, 1884–1885" },
  { y: 1885, text: "Nhà nước Tự do Congo của Leopold II được công nhận" },
  { y: 1896, text: "Ethiopia đánh bại Ý ở Adwa (ngày 1 tháng 3)" },
  { y: 1898, text: "Omdurman; cuộc khủng hoảng Fashoda" },
  { y: 1899, text: "Chiến tranh Nam Phi (Chiến tranh Boer), 1899–1902" },
  { y: 1908, text: "Bỉ lấy Congo từ tay Leopold II" },
  { y: 1912, text: "Morocco bị chia cắt; Ý chiếm Libya" },
];
export const afrEvent = y => AFR_EVENTS.filter(e => e.y <= y + 1e-6).pop() || null;
export const AFR_PLACES = [
  { name: "Kênh đào Suez", y: 1869, lon: 32.35, lat: 30.6 },
  { name: 'Adwa', y: 1896, lon: 38.9, lat: 14.17 },
  { name: "Fashoda", y: 1898, lon: 32.1, lat: 9.9 },
  { name: "Kimberley", y: 1871, lon: 24.77, lat: -28.74 },
];
export const BERLIN = { from: 1884, to: 1885, powers: 14 };   // 14 states sent delegates; no African ruler was invited
// 6.3: resistance in Africa, each rising in its year (Britannica)
export const RESIST = [
  { key: 'xhosa', name: "Vụ giết gia súc của người Xhosa", y: 1856, end: 1857, lon: 27.5, lat: -32.8, kind: 'millenarian', text: "Lời tiên tri của Nongqawuse: hãy giết gia súc, người chết sẽ sống lại và người Anh sẽ bị quét sạch. Hàng chục nghìn người chết đói." },
  { key: 'zulu', name: "Vương quốc Zulu, Isandlwana", y: 1879, lon: 30.65, lat: -28.36, kind: 'direct', text: "Quân đội Zulu tiêu diệt một đội quân Anh ở Isandlwana (ngày 22 tháng 1 năm 1879); Anh thắng ở Ulundi vào tháng 7 năm đó." },
  { key: 'mahdi', name: "nhà nước Mahdi", y: 1881, end: 1898, lon: 32.48, lat: 15.65, kind: 'religious', text: "Muhammad Ahmad, tức Mahdi, đã đánh đuổi người Ai Cập và người Anh khỏi Sudan (Khartoum, 1885); nhà nước của ông sụp đổ ở Omdurman năm 1898." },
  { key: 'samori', name: "Samori Touré", y: 1882, end: 1898, lon: -8.9, lat: 10.6, kind: 'direct', text: "Đế quốc Wassoulou của Samori Touré đã chiến đấu chống người Pháp mười sáu năm, cho đến khi ông bị bắt năm 1898." },
  { key: 'adwa', name: "Ethiopia, Adwa", y: 1896, lon: 38.9, lat: 14.17, kind: 'state', text: "Quân đội của Menelik II, được trang bị súng trường hiện đại, đã đánh bại Ý ở Adwa: Ethiopia giữ được độc lập." },
  { key: 'asante', name: "Yaa Asantewaa", y: 1900, lon: -1.62, lat: 6.69, kind: 'direct', text: "Thái hậu Asante là Yaa Asantewaa lãnh đạo Chiến tranh Ghế Vàng chống lại người Anh (1900)." },
];
export const resistNow = y => RESIST.filter(r => r.y <= y + 1e-6).pop() || null;

// ---------- 6.1 rationales: Europe's share of the world's land, and the motives ----------
// Fieldhouse's figures, as quoted by Headrick (The Tools of Empire, 1981): land occupied or controlled by Europeans and
// their descendants (including former colonies such as the Americas), percent of the world's land surface
export const LANDSHARE = [[1800, 35], [1878, 67], [1914, 84]];
export const WHY = { run: 30 };
export const MOTIVES = [
  { key: 'econ', name: "kinh tế", what: "nguyên liệu thô, thị trường và đầu tư cho công nghiệp" },
  { key: 'ideas', name: "tư tưởng", what: "“sứ mệnh khai hóa,” các nhà truyền giáo, thuyết Darwin xã hội" },
  { key: 'nation', name: "chủ nghĩa dân tộc", what: "uy tín, cạnh tranh, hải cảng và trạm tiếp than" },
  { key: 'tools', name: "phương tiện", what: "tàu hơi nước, quinine, súng trường nạp đạn từ khóa nòng, súng máy Maxim" },
];
export const motiveU = (c, i) => { const u = frac(c / WHY.run); return smooth(0.03 + 0.14 * i, 0.13 + 0.14 * i, u) * (1 - smooth(0.93, 0.99, u)); };
export const motiveNow = c => { const u = frac(c / WHY.run); let k = 0; MOTIVES.forEach((m, i) => { if (u >= 0.03 + 0.14 * i) k = i; }); return MOTIVES[k]; };
export const barU = (c, i) => { const u = frac(c / WHY.run); return smooth(0.1 + 0.16 * i, 0.24 + 0.16 * i, u) * (1 - smooth(0.93, 0.99, u)); };
export const IDEAS = {
  spencer: { who: "Herbert Spencer", y: 1864, what: "“kẻ thích nghi nhất sẽ sống sót”" },
  kipling: { who: "Rudyard Kipling", y: 1899, what: "“Gánh nặng của người da trắng”" },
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
  { pow: 'br', name: "Ấn Độ thuộc Anh", where: C("Ấn Độ", "Pakistan", "Bangladesh"), seeds: [
    [88.4, 22.6, 1757, "Bengal (Plassey)"], [85.5, 25.5, 1765, "Bihar"], [80.3, 13.1, 1792, "Carnatic"], [76.6, 12.3, 1799, "Mysore"], [78.5, 10.5, 1801, "cực nam"],
    [77.2, 28.6, 1803, "Delhi"], [72.9, 19.1, 1818, "vùng đất của người Maratha"], [78.2, 22.5, 1818, "miền trung Ấn Độ"], [74, 26.5, 1818, "Rajputana"], [92, 26.2, 1826, "Assam"],
    [68.4, 25.4, 1843, "Sind"], [74.3, 31.5, 1849, "Punjab"], [75, 34, 1846, "Kashmir"], [81, 26.8, 1856, "Awadh"], [70, 31, 1849, "vùng biên giới"]] },
  { pow: 'br', name: "Ceylon", where: C("Sri Lanka"), seeds: [[79.9, 6.9, 1796, "Ceylon"]] },
  { pow: 'br', name: "Miến Điện", where: C("Myanmar"), seeds: [[93.5, 20.2, 1826, "Arakan"], [98.4, 14, 1826, "Tenasserim"], [96.2, 16.8, 1852, "Hạ Miến Điện"], [96.1, 21.9, 1885, "Thượng Miến Điện"], [97, 25.4, 1886, "miền bắc"]] },
  { pow: 'br', name: "Malaya và Borneo", where: t => ["Malaysia", "Singapore", "Brunei"].includes(t.country), seeds: [[100.3, 5.4, 1786, "Penang"], [103.8, 1.35, 1819, "Singapore"], [101.7, 3.1, 1874, "các tiểu quốc Mã Lai"], [102.5, 5, 1909, "các bang phía bắc"], [113, 3, 1888, "Sarawak, Brunei, Bắc Borneo"]] },
  { pow: 'fr', name: "Đông Dương thuộc Pháp", where: C("Việt Nam", "Campuchia", "Lào"), seeds: [[106.7, 10.8, 1859, "Sài Gòn, Nam Kỳ"], [104.9, 11.6, 1863, "Campuchia"], [107.6, 16.5, 1883, "Trung Kỳ"], [105.8, 21, 1884, "Bắc Kỳ"], [102.6, 18, 1893, "Lào"]] },
  { pow: 'ot', who: "Hà Lan", name: "Đông Ấn Hà Lan", where: C("Indonesia"), seeds: [[106.8, -6.2, 1750, "Batavia"], [110.4, -7.5, 1830, "Java (sau Chiến tranh Java)"], [100.4, -0.9, 1838, "tây Sumatra"], [104, -3, 1860, "nam Sumatra"],
    [113, -1, 1860, "Borneo"], [128, -3.5, 1750, "quần đảo Moluccas"], [120, -2, 1905, "Sulawesi"], [95.3, 5.4, 1904, "Aceh"], [115.2, -8.5, 1908, "Bali"], [138, -4, 1898, "tây New Guinea"], [121, -9.5, 1910, "quần đảo Lesser Sunda"]] },
  { pow: 'ot', who: "Đức và Anh", name: "Tân Guinea", where: C("Papua New Guinea"), seeds: [[147, -6, 1884, "Tân Guinea"]] },
  { pow: 'ot', who: 'Russia', name: "Trung Á thuộc Nga", where: C("Kazakhstan", "Uzbekistan", "Kyrgyzstan", "Tajikistan", "Turkmenistan"), seeds: [[72, 50, 1822, "thảo nguyên Kazakh"], [76.9, 43.25, 1854, "Vernyi (Almaty)"],
    [69.3, 41.3, 1865, "Tashkent"], [67, 39.65, 1868, "Samarkand"], [71.8, 40.4, 1876, "Kokand"], [68.8, 38.6, 1868, "Bukhara (xứ bảo hộ)"], [61.8, 37.6, 1884, "Merv"], [74.6, 42.9, 1867, "các vùng đất của người Kyrgyz"]] },
  { pow: 'ot', who: 'Russia', name: "Viễn Đông thuộc Nga", where: t => t.country === 'Russia' && t.lon > 127 && t.lat < 54, seeds: [[132, 47, 1858, "sông Amur"], [131.9, 43.1, 1860, "Vladivostok"]] },
  { pow: 'ot', who: "Nhật Bản", name: 'Taiwan', where: C('Taiwan'), seeds: [[121, 23.7, 1895, 'Taiwan']] },
  { pow: 'ot', who: "Nhật Bản", name: "Triều Tiên", where: C("Triều Tiên", "Hàn Quốc"), seeds: [[126.98, 37.57, 1905, "Triều Tiên (xứ bảo hộ năm 1905, bị sáp nhập năm 1910)"]] },
  { pow: 'ot', who: "Hoa Kỳ", name: "Philippines", where: C("Philippines"), seeds: [[121, 14.6, 1898, "Philippines"]] },
  { pow: 'old', who: "Tây Ban Nha", name: "Philippines thuộc Tây Ban Nha", where: C("Philippines"), seeds: [[121, 14.6, 1571, "Manila"]], until: 1898 },
  { pow: 'old', who: "Bồ Đào Nha", name: "Timor thuộc Bồ Đào Nha", where: C('Timor-Leste'), seeds: [[125.6, -8.55, 1702, "Dili"]] },
];
export const RUSSIA_OLD = 1700;   // Siberia: Russian since the 1600s
export const ASIA_PLACES = [
  { key: 'plassey', name: "Plassey", y: 1757, lon: 88.25, lat: 23.8, pow: 'br' },
  { key: 'singapore', name: "Singapore", y: 1819, lon: 103.8, lat: 1.35, pow: 'br' },
  { key: 'hong-kong', name: "Hồng Kông", y: 1842, lon: 114.17, lat: 22.3, pow: 'br' },
  { key: 'meerut-1857', name: "Meerut, 1857", y: 1857, lon: 77.7, lat: 29, pow: 'br' },
  { key: 'saigon', name: "Sài Gòn", y: 1859, lon: 106.7, lat: 10.8, pow: 'fr' },
  { key: 'tashkent', name: "Tashkent", y: 1865, lon: 69.3, lat: 41.3, pow: 'ot' },
  { key: 'seoul', name: "Seoul", y: 1910, lon: 126.98, lat: 37.57, pow: 'ot' },
];
export const ASIA_EVENTS = [
  { y: 1757, text: "Công ty Đông Ấn thắng ở Plassey" },
  { y: 1765, text: "Công ty giành quyền thu thuế ở Bengal" },
  { y: 1799, text: "Mysore thất thủ (Tipu Sultan bị giết)" },
  { y: 1818, text: "Các thế lực Maratha bị đánh bại" },
  { y: 1825, text: "Chiến tranh Java chống ách thống trị của Hà Lan (1825–1830)" },
  { y: 1830, text: "Chế độ Trồng trọt (Cultivation System) ở Java" },
  { y: 1849, text: "Anh sáp nhập Punjab" },
  { y: 1857, text: "Cuộc nổi dậy Ấn Độ, 1857–1858" },
  { y: 1858, text: "Chế độ cai trị của Hoàng gia ở Ấn Độ: Raj" },
  { y: 1862, text: "Pháp chiếm Nam Kỳ" },
  { y: 1865, text: "Nga chiếm Tashkent" },
  { y: 1876, text: "Victoria được tôn làm Nữ hoàng Ấn Độ" },
  { y: 1885, text: "Anh chinh phục Thượng Miến Điện" },
  { y: 1887, text: "Pháp lập ra Liên bang Đông Dương" },
  { y: 1895, text: "Nhật Bản chiếm Đài Loan" },
  { y: 1898, text: "Mỹ chiếm Hawaii và Philippines" },
  { y: 1910, text: "Nhật sáp nhập Triều Tiên" },
];
export const asiaEvent = y => ASIA_EVENTS.filter(e => e.y <= y + 1e-6).pop() || null;
export const INDIA = { plassey: 1757, revolt: [1857, 1858], raj: 1858, empress: 1876, congress: 1885 };   // the Indian National Congress: 1885

// ---------- 6.4 export economies: a raw material each, carried to the industrial core, finished goods back ----------
// (Britannica; the regions are the classic examples the course names: cotton, rubber, palm oil, sugar, wheat, meat,
// guano, metals and minerals)
export const ECON = { run: 30 };
export const EXPORTS = [
  { key: 'cotton', name: 'cotton', where: "Ai Cập, Ấn Độ, miền Nam nước Mỹ", at: [[31, 30.2], [77, 21], [-87, 33]], cty: ["Ai Cập", "Ấn Độ"], states: ['MS', 'AL', 'GA', 'SC', 'LA', 'TX', 'AR', 'TN'] },
  { key: 'rubber', name: 'rubber', where: "Congo, Amazon", at: [[23, -2], [-60, -3.1]], cty: ["CHDC Congo"], poly: [[-70, 1], [-50, 1], [-50, -9], [-70, -9]], polyCty: "Brazil" },
  { key: 'palm', name: "dầu cọ", where: "Tây Phi", at: [[7, 6]], cty: ['Nigeria', "Ghana", "Benin", "Togo", "Côte d'Ivoire", "Sierra Leone"] },
  { key: 'sugar', name: 'sugar', where: "Cuba, Hawaii, Java", at: [[-79, 22], [110.4, -7.3]], cty: ["Cuba"], poly: [[105, -6], [115, -6], [115, -9], [105, -9]], polyCty: "Indonesia" },
  { key: 'wheat', name: "lúa mì và thịt bò", where: "Argentina, Úc", at: [[-61, -34], [146, -33]], cty: ["Argentina", "Uruguay"], poly: [[138, -26], [154, -26], [154, -39], [138, -39]], polyCty: "Úc" },
  { key: 'guano', name: "phân chim và nitrat", where: "Peru, Chile", at: [[-76.2, -13.6], [-69.9, -21]], cty: ["Peru", "Chile"] },
  { key: 'minerals', name: "vàng, kim cương và đồng", where: "Nam Phi, Chile, Zambia", at: [[28, -26.2], [24.77, -28.74]], cty: ["Nam Phi"] },
];
export const CORE = ['United Kingdom', "Pháp", "Đức", "Bỉ", "Hà Lan"];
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
export const LIN = { y: 1839, chests: 20283, place: "Hổ Môn" };   // Lin Zexu destroyed 20,283 chests at Humen, June 1839
export const OPIUM_WARS = [{ n: "Thứ nhất", from: 1839, to: 1842, treaty: "Hiệp ước Nam Kinh (1842)" }, { n: "Thứ hai", from: 1856, to: 1860, treaty: "Hiệp ước Thiên Tân (1858), Công ước Bắc Kinh (1860)" }];
export const NANJING = { y: 1842, indemnity: 21, ports: 5, cede: "Hồng Kông" };   // 21 million silver dollars; five ports; Hong Kong ceded
export const PORTS = [
  { name: "Quảng Châu (Canton)", y: 1842, lon: 113.26, lat: 23.13 }, { name: "Hạ Môn (Amoy)", y: 1842, lon: 118.08, lat: 24.48 }, { name: "Phúc Châu", y: 1842, lon: 119.3, lat: 26.08 },
  { name: "Ninh Ba", y: 1842, lon: 121.55, lat: 29.87 }, { name: "Thượng Hải", y: 1842, lon: 121.47, lat: 31.23 },
  { name: "Thiên Tân", y: 1860, lon: 117.2, lat: 39.13 }, { name: "Hán Khẩu", y: 1861, lon: 114.3, lat: 30.6 }, { name: "Doanh Khẩu (Ngưu Trang)", y: 1861, lon: 122.2, lat: 40.7 },
];
// spheres of influence, about 1898 (Britannica): rough polygons over the provinces, [lon, lat]
export const SPHERES = [
  { pow: 'br', name: "Anh: thung lũng Trường Giang", y: 1898, poly: [[102, 33.5], [112, 33.5], [118.5, 34.5], [122.5, 32.5], [122.5, 28.5], [117, 28], [113, 25.3], [108, 26], [102, 26.5], [97.5, 28.5], [99, 32]] },
  { pow: 'fr', name: "Pháp: Vân Nam, Quảng Tây và Quảng Châu Loan", y: 1897, poly: [[97.5, 28.5], [102, 26.5], [108, 26], [111.5, 24], [111.5, 21], [106, 21.5], [101, 21], [97.5, 24]] },
  { pow: 'ot', who: "Đức", name: "Đức: Sơn Đông", y: 1898, poly: [[114.8, 36.2], [115.5, 38.3], [118.5, 38.4], [122.8, 37.6], [121, 35.4], [118.5, 34.4], [116, 34.6]] },
  { pow: 'ot', who: 'Russia', name: "Nga: Mãn Châu", y: 1898, poly: [[119, 40.5], [121, 38.7], [123, 39.6], [125, 40.2], [131, 42.5], [135, 48.5], [127, 53.6], [119, 53.4], [117, 47]] },
  { pow: 'ot', who: "Nhật Bản", name: "Nhật Bản: Phúc Kiến", y: 1898, poly: [[115.8, 24.6], [117, 23.5], [120.5, 26.5], [120.5, 28], [118.2, 28.3], [116.4, 26.5]] },
];
export const CHINA_EVENTS = [
  { y: 1800, text: "Thuốc phiện Ấn Độ đến Quảng Châu, trả bằng bạc" },
  { y: 1839, text: "Lâm Tắc Từ tiêu hủy 20,283 thùng" },
  { y: 1840, text: "Chiến tranh Nha phiến lần thứ nhất (1839–1842)" },
  { y: 1842, text: "Hiệp ước Nam Kinh: Hồng Kông, năm cảng" },
  { y: 1850, text: "Khởi nghĩa Thái Bình Thiên Quốc (1850–1864)" },
  { y: 1856, text: "Chiến tranh Nha phiến lần thứ hai (1856–1860)" },
  { y: 1860, text: "Công ước Bắc Kinh: thêm nhiều cảng" },
  { y: 1895, text: "Nhật Bản đánh bại Trung Quốc; Đài Loan bị nhượng" },
  { y: 1898, text: "Các cường quốc chia nhau các phạm vi ảnh hưởng" },
  { y: 1899, text: "Các công hàm “Mở cửa” (Open Door) của Mỹ" },
];
export const chinaEvent = y => CHINA_EVENTS.filter(e => e.y <= y + 1e-6).pop() || null;
export const OPIUM_ROUTE = [[88.3, 22.5], [89, 19.5], [92, 14], [95, 8.5], [98.3, 5.8], [100.8, 3], [103.9, 1.2], [106, 4.5], [109.3, 11], [111.5, 17], [113.6, 22.2]];
export const CANTON = [113.26, 23.13], CALCUTTA = [88.35, 22.55];
export const LATAM = { britishInvest: "đường sắt, cảng, mỏ và các khoản vay", bananas: 1899 };   // United Fruit: 1899

// ---------- 6.6 and 6.7 migration: McKeown's three great circuits, the coerced routes, the enclaves ----------
// Adam McKeown, "Global Migration, 1846–1940," Journal of World History 15 (2004): long-distance migrants, millions
export const CIRCUITS = [
  { key: 'atl', name: "Người châu Âu đến châu Mỹ", lo: 55, hi: 58, pal: 'red', routes: [
    [[-8, 53.3], [-30, 50], [-55, 44], [-71.06, 42.36]], [[10, 53.5], [0, 50.5], [-30, 45], [-74, 40.7]], [[24, 57], [0, 57.5], [-40, 52], [-71.2, 46.8]],
    [[14.3, 40.8], [-6, 36], [-18, 30], [-30, 18], [-46.3, -23.9]], [[14.3, 40.8], [-6, 36], [-18, 30], [-30, 8], [-58.4, -34.6]]] },
  { key: 'south', name: "Người Ấn Độ và người Hoa miền nam đến Đông Nam Á, vành đai Ấn Độ Dương và Nam Thái Bình Dương", short: "Người Ấn Độ và người Hoa miền nam đến Đông Nam Á", lo: 48, hi: 52, pal: 'blue', routes: [
    [[88.3, 22.5], [92, 17], [96.2, 16.8]], [[80.3, 13.1], [90, 6], [100.3, 5.4], [101.7, 3.1]], [[113.3, 23.1], [110, 12], [103.8, 1.35]],
    [[118.1, 24.5], [120, 18], [120.97, 14.6]], [[113.3, 23.1], [109, 5], [106.8, -6.2]], [[80.3, 13.1], [70, -5], [57.5, -20.2]]] },
  { key: 'north', name: "Người Đông Bắc Á và người Nga đến Mãn Châu, Siberia và Trung Á", short: "đến Mãn Châu, Siberia, Trung Á", lo: 46, hi: 51, pal: 'dark', routes: [
    [[117, 36.5], [121, 40], [123.4, 41.8], [126.6, 45.8]], [[37.6, 55.75], [60, 56], [82.9, 55]], [[30.5, 50.4], [50, 48], [69.3, 41.3]], [[37.6, 55.75], [70, 54], [104.3, 52.3]]] },
];
export const MCKEOWN = { from: 1846, to: 1940 };
// coerced and contract labor (Northrup, Indentured Labor in the Age of Imperialism, 1995; Britannica)
export const BOUND = [
  { key: 'india', name: "người Ấn Độ lao động theo hợp đồng", to: "Mauritius, Caribbean, Natal, Fiji", y0: 1834, y1: 1917, routes: [
    [[80.3, 13.1], [60, -15], [20, -37], [-10, -15], [-40, 0], [-61.2, 10.6]], [[80.3, 13.1], [55, -15], [31, -29.9]], [[80.3, 13.1], [100, -15], [120, -37], [155, -35], [178.4, -18.1]]] },
  { key: 'china', name: "lao động Trung Quốc theo hợp đồng", to: "Cuba và Peru", y0: 1847, y1: 1874, routes: [
    [[113.3, 23.1], [106, -7], [60, -32], [20, -37], [-20, -5], [-60, 15], [-82.4, 23.1]]] },
  { key: 'convict', name: "tù nhân người Anh", to: "Úc", y0: 1788, y1: 1868, routes: [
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
  { key: 'chinatown-san-francisco', name: "Khu phố Tàu, San Francisco", y: 1850, lon: -122.4, lat: 37.8 },
  { key: 'irish-boston-and-new-york', name: "Người Ireland ở Boston và New York", y: 1847, lon: -71.06, lat: 42.36 },
  { key: 'italians-in-buenos-aires', name: "Người Ý ở Buenos Aires", y: 1880, lon: -58.4, lat: -34.6 },
  { key: 'indians-in-natal-and-trinidad', name: "Người Ấn Độ ở Natal và Trinidad", y: 1860, lon: 31, lat: -29.9 },
  { key: 'chinese-in-singapore-and-malaya', name: "Người Hoa ở Singapore và Malaya", y: 1850, lon: 103.8, lat: 1.35 },
  { key: 'japanese-in-hawaii', name: "Người Nhật ở Hawaii", y: 1885, lon: -157.8, lat: 21.3 },
];
export const LIMITS = [
  { name: "Đạo luật Loại trừ Người Hoa, Hoa Kỳ", y: 1882, lon: -77, lat: 38.9 },
  { name: "Nước Úc Da trắng (Đạo luật Hạn chế Nhập cư)", y: 1901, lon: 145, lat: -37.8 },
];
export const migU = (c, i) => { const u = frac(c / MIG.run); return smooth(0.04 + 0.12 * i, 0.2 + 0.12 * i, u) * (1 - smooth(0.92, 0.99, u)); };
export const EFF = { run: 30, from: 1840, to: 1910 };
export const effYear = c => yearOf(c, EFF.run, EFF.from, EFF.to);

// ---------- 6.8 causation: the age on one line, causes joined to their effects ----------
// [year, short name, row (0 industry and trade, 1 empire and resistance, 2 people on the move), its cause (index) or −1]
export const EVENTS = [
  [1757, "Plassey", 1, -1],
  [1769, "Động cơ của Watt", 0, -1],
  [1780, "Túpac Amaru II", 1, -1],
  [1788, "tù nhân bị đày sang Úc", 2, -1],
  [1830, "Chế độ Trồng trọt ở Java", 0, -1],
  [1834, "Lao động hợp đồng Ấn Độ", 2, -1],
  [1839, "Chiến tranh Nha phiến", 1, 0],
  [1842, "các thương cảng theo hiệp ước", 0, 6],
  [1845, "Nạn đói Ireland", 2, -1],
  [1857, "Cuộc nổi dậy Ấn Độ", 1, 0],
  [1858, "Raj", 1, 9],
  [1869, "Kênh đào Suez", 0, 1],
  [1876, "tàu đông lạnh", 0, 1],
  [1882, "Đạo luật Loại trừ Người Hoa", 2, -1],
  [1884, "Hội nghị Berlin", 1, 11],
  [1896, 'Adwa', 1, 14],
  [1898, "các phạm vi ảnh hưởng ở Trung Quốc", 0, 7],
].map(([y, name, row, cause]) => ({ y, name, row, cause }));
export const CAUSE = { run: 30, from: 1750, to: 1902 };
export const causeYear = c => yearOf(c, CAUSE.run, CAUSE.from, CAUSE.to);
// the region a power last began to take by year y (for the plates)
export const afrLatest = (pow, y) => { let best = null; for (const r of AFRICA) if (r.pow === pow && r.d0 <= y && r.d0 >= 1860 && (!best || r.d0 >= best.d0)) best = r; return best; };
