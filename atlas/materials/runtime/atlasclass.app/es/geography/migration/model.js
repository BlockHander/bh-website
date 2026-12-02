// Population and migration (AP Human Geography, Unit 2): every number the pages, plates, readouts and questions use,
// and the clock of each scene. Pure functions; every loop closes on its scene's run.
// Sources (all read for 2023 unless noted; the country tables below were taken from Our World in Data's grapher
// downloads in November 2026, which republish the sources named):
//   UN World Population Prospects 2024 (WPP): density, crude birth and death rates, rate of natural increase, total
//     fertility, population by age and sex (the pyramids), the share aged 65 and over, working-age people per older person
//   UN IGME 2025: infant mortality.   FAO (via the World Bank): arable land, world cereal production.
//   ILO modelled estimates (via the World Bank): employment in agriculture, employment-to-population ratio.
//   UNHCR Refugee Data Finder (Global Trends 2024): refugees by origin and by country of asylum, conflict IDPs, end of 2024.
//   World Bank (IMF balance-of-payments data): personal remittances received, % of GDP, 2024.
//   UN DESA International Migrant Stock 2024: immigrants as % of population; the world's 304 million migrants.
//   UNDP Human Development Report 2025: mean years of schooling of women aged 25 and over.
// Country tables are keyed by the world map's Natural Earth names (USA, Dem. Rep. Congo …); Somaliland carries Somalia's
// figures. The model town (2.2), the transition curves (2.5), Malthus's ratios (2.6) and the migrants of 2.10 are
// hypothetical and say so.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
export const arc = (u, a = 0.04, b = 0.75, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));
// a series [[x, value], …] read anywhere, straight between its points and held at its ends
export const at = (S, x) => {
  if (x <= S[0][0]) return S[0][1];
  for (let i = 1; i < S.length; i++) if (x <= S[i][0]) { const [a, va] = S[i - 1], [b, vb] = S[i]; return va + (vb - va) * (x - a) / (b - a); }
  return S[S.length - 1][1];
};
export const val = (S, x) => S.find(r => r[0] === x)[1];
export const RUN = 24;                       // every scene's loop, seconds
export const runU = c => frac(c / RUN);
export const yearOf = (c, from, to) => from + (to - from) * arc(runU(c));
export const YEAR = 2023;                    // the year the country tables describe
export const NAME = { USA: 'United States', 'Dem. Rep. Congo': "R. D. del Congo", 'S. Sudan': "Sudán del Sur", 'Central African Rep.': "República Centroafricana", Turkey: "Turquía", 'United Arab Emirates': 'UAE' };
export const nm = c => NAME[c] || c;
export const rni = (cbr, cdr) => (cbr - cdr) / 10;       // %: crude rates are per 1,000
export const double70 = pct => 70 / pct;                 // the rule of 70: years to double at pct % a year

// ---------- the country tables (generated from the sources above; don't edit by hand) ----------
export const DENS = {"Canada":4,"Greenland":0,"Norway":15,"Russia":9,"USA":38,"Finland":18,"Sweden":26,"Iceland":4,"Estonia":32,"United Kingdom":284,"Denmark":149,"Latvia":30,"Lithuania":46,"Belarus":45,"Kazakhstan":8,"Ireland":75,"Netherlands":537,"Germany":242,"Poland":127,"China":152,"Belgium":387,"Ukraine":65,"Mongolia":2,"France":121,"Austria":111,"Slovakia":115,"Switzerland":225,"Italy":201,"Hungary":106,"Romania":83,"Croatia":70,"Bosnia and Herz.":62,"Serbia":81,"Uzbekistan":81,"Japan":341,"Spain":96,"Montenegro":47,"Bulgaria":63,"Georgia":55,"Kyrgyzstan":37,"Portugal":114,"Albania":103,"Greece":79,"Turkey":113,"Armenia":103,"Azerbaijan":125,"Turkmenistan":16,"North Korea":219,"Iran":56,"Tajikistan":75,"Algeria":19,"Tunisia":79,"Syria":128,"Iraq":104,"Afghanistan":64,"Pakistan":321,"South Korea":530,"Morocco":85,"India":484,"Mexico":67,"Libya":4,"Jordan":129,"Egypt":115,"Saudi Arabia":15,"Nepal":207,"Myanmar":83,"W. Sahara":2,"Mauritania":5,"Qatar":259,"Bangladesh":1317,"Mali":19,"United Arab Emirates":150,"Taiwan":658,"Cuba":106,"Niger":21,"Chad":15,"Sudan":27,"Oman":16,"Vietnam":320,"Thailand":140,"Laos":33,"Guatemala":169,"Yemen":75,"Honduras":95,"Senegal":94,"Eritrea":29,"Philippines":385,"El Salvador":305,"Nicaragua":57,"Gambia":267,"Burkina Faso":84,"Nigeria":250,"Ethiopia":114,"Cambodia":99,"Venezuela":32,"Guinea":59,"Benin":125,"Djibouti":50,"Costa Rica":100,"Panama":60,"Colombia":47,"Sierra Leone":117,"Côte d'Ivoire":98,"Ghana":148,"Togo":151,"Cameroon":60,"Central African Rep.":8,"S. Sudan":18,"Somaliland":29,"Sri Lanka":371,"Guyana":4,"Liberia":57,"Suriname":4,"Kenya":97,"Somalia":29,"Indonesia":149,"Malaysia":107,"Brazil":25,"Congo":18,"Dem. Rep. Congo":47,"Uganda":243,"Ecuador":72,"Gabon":10,"Peru":26,"Burundi":533,"Tanzania":75,"Papua New Guinea":23,"Angola":29,"Solomon Is.":29,"Zambia":28,"Bolivia":11,"Mozambique":43,"Australia":3,"Malawi":224,"Madagascar":54,"Namibia":4,"Zimbabwe":42,"Paraguay":17,"Botswana":4,"Chile":26,"New Caledonia":16,"Argentina":17,"South Africa":52,"eSwatini":72,"Lesotho":76,"Uruguay":19,"New Zealand":20};
export const CBR = {"Canada":9.1,"Greenland":14.1,"Norway":9.3,"Russia":8.9,"USA":10.6,"Finland":7.8,"Sweden":9.3,"Iceland":11.2,"Estonia":8.1,"United Kingdom":10.0,"Denmark":9.7,"Latvia":7.6,"Lithuania":7.5,"Belarus":7.1,"Kazakhstan":20.1,"Ireland":10.2,"Netherlands":9.3,"Germany":8.5,"Poland":8.2,"China":6.3,"Belgium":8.7,"Ukraine":5.6,"Mongolia":18.9,"France":9.6,"Austria":8.4,"Slovakia":9.5,"Switzerland":9.4,"Italy":6.5,"Hungary":8.8,"Romania":9.6,"Croatia":8.1,"Bosnia and Herz.":7.7,"Serbia":8.8,"Uzbekistan":26.5,"Japan":6.0,"Spain":7.0,"Montenegro":11.0,"Bulgaria":9.2,"Georgia":11.5,"Kyrgyzstan":21.3,"Portugal":8.3,"Albania":10.2,"Greece":7.2,"Turkey":12.3,"Armenia":11.8,"Azerbaijan":12.1,"Turkmenistan":21.7,"North Korea":12.9,"Iran":13.0,"Tajikistan":26.1,"Algeria":19.6,"Tunisia":13.7,"Syria":22.1,"Iraq":25.7,"Afghanistan":35.4,"Pakistan":27.8,"South Korea":4.6,"Morocco":16.7,"India":16.1,"Mexico":15.7,"Libya":17.0,"Jordan":20.6,"Egypt":21.0,"Saudi Arabia":16.4,"Nepal":19.3,"Myanmar":16.7,"W. Sahara":15.5,"Mauritania":34.4,"Qatar":9.9,"Bangladesh":20.4,"Mali":40.0,"United Arab Emirates":9.8,"Taiwan":5.7,"Cuba":8.7,"Niger":41.9,"Chad":42.4,"Sudan":33.6,"Oman":16.8,"Vietnam":13.8,"Thailand":8.2,"Laos":21.3,"Guatemala":20.8,"Yemen":35.2,"Honduras":22.0,"Senegal":29.4,"Eritrea":28.5,"Philippines":16.0,"El Salvador":15.8,"Nicaragua":19.4,"Gambia":30.4,"Burkina Faso":31.6,"Nigeria":33.0,"Ethiopia":31.9,"Cambodia":20.8,"Venezuela":15.1,"Guinea":33.8,"Benin":33.9,"Djibouti":20.8,"Costa Rica":10.2,"Panama":16.0,"Colombia":13.5,"Sierra Leone":30.6,"Côte d'Ivoire":32.0,"Ghana":26.3,"Togo":32.6,"Cameroon":33.7,"Central African Rep.":46.4,"S. Sudan":28.6,"Somaliland":43.0,"Sri Lanka":14.1,"Guyana":20.3,"Liberia":31.0,"Suriname":17.3,"Kenya":27.1,"Somalia":43.0,"Indonesia":15.9,"Malaysia":12.4,"Brazil":12.3,"Congo":30.6,"Dem. Rep. Congo":41.3,"Uganda":35.2,"Ecuador":15.0,"Gabon":27.7,"Peru":15.9,"Burundi":33.7,"Tanzania":35.2,"Papua New Guinea":24.6,"Angola":37.6,"Solomon Is.":26.9,"Zambia":33.1,"Bolivia":21.2,"Mozambique":37.5,"Australia":11.5,"Malawi":31.4,"Madagascar":32.1,"Namibia":25.9,"Zimbabwe":30.4,"Paraguay":20.0,"Botswana":24.7,"Chile":9.0,"New Caledonia":14.3,"Argentina":11.1,"South Africa":18.8,"eSwatini":24.1,"Lesotho":24.1,"Uruguay":9.9,"New Zealand":11.5};
export const CDR = {"Canada":7.9,"Greenland":9.9,"Norway":8.0,"Russia":12.3,"USA":8.7,"Finland":10.7,"Sweden":8.9,"Iceland":6.7,"Estonia":12.2,"United Kingdom":9.5,"Denmark":9.6,"Latvia":14.7,"Lithuania":14.3,"Belarus":13.3,"Kazakhstan":6.7,"Ireland":6.8,"Netherlands":9.2,"Germany":12.2,"Poland":10.6,"China":8.2,"Belgium":9.7,"Ukraine":13.1,"Mongolia":5.9,"France":9.3,"Austria":10.2,"Slovakia":9.8,"Switzerland":8.3,"Italy":11.2,"Hungary":13.2,"Romania":13.4,"Croatia":14.1,"Bosnia and Herz.":13.5,"Serbia":13.9,"Uzbekistan":6.2,"Japan":12.3,"Spain":9.3,"Montenegro":11.4,"Bulgaria":15.2,"Georgia":11.8,"Kyrgyzstan":6.0,"Portugal":11.1,"Albania":8.3,"Greece":12.4,"Turkey":6.3,"Armenia":9.4,"Azerbaijan":6.6,"Turkmenistan":5.8,"North Korea":9.7,"Iran":4.7,"Tajikistan":4.6,"Algeria":4.6,"Tunisia":6.1,"Syria":5.0,"Iraq":4.1,"Afghanistan":5.8,"Pakistan":6.5,"South Korea":6.7,"Morocco":5.6,"India":6.6,"Mexico":6.2,"Libya":6.7,"Jordan":3.0,"Egypt":5.5,"Saudi Arabia":2.3,"Nepal":6.9,"Myanmar":9.2,"W. Sahara":6.3,"Mauritania":5.5,"Qatar":0.9,"Bangladesh":5.0,"Mali":8.6,"United Arab Emirates":0.9,"Taiwan":8.8,"Cuba":10.1,"Niger":8.9,"Chad":11.0,"Sudan":6.4,"Oman":1.9,"Vietnam":6.6,"Thailand":8.9,"Laos":6.2,"Guatemala":4.8,"Yemen":4.8,"Honduras":4.5,"Senegal":5.6,"Eritrea":6.0,"Philippines":6.2,"El Salvador":7.5,"Nicaragua":4.6,"Gambia":6.3,"Burkina Faso":8.0,"Nigeria":11.7,"Ethiopia":6.0,"Cambodia":6.4,"Venezuela":7.6,"Guinea":9.1,"Benin":8.8,"Djibouti":7.5,"Costa Rica":5.5,"Panama":4.8,"Colombia":5.4,"Sierra Leone":8.3,"Côte d'Ivoire":7.7,"Ghana":7.0,"Togo":8.7,"Cameroon":7.2,"Central African Rep.":9.4,"S. Sudan":9.6,"Somaliland":9.8,"Sri Lanka":7.1,"Guyana":7.3,"Liberia":8.1,"Suriname":6.6,"Kenya":7.2,"Somalia":9.8,"Indonesia":7.5,"Malaysia":5.2,"Brazil":7.1,"Congo":6.3,"Dem. Rep. Congo":8.5,"Uganda":4.8,"Ecuador":5.1,"Gabon":6.3,"Peru":5.5,"Burundi":6.7,"Tanzania":5.8,"Papua New Guinea":6.5,"Angola":6.9,"Solomon Is.":5.1,"Zambia":5.2,"Bolivia":7.2,"Mozambique":7.0,"Australia":7.0,"Malawi":5.4,"Madagascar":7.5,"Namibia":6.2,"Zimbabwe":7.6,"Paraguay":5.7,"Botswana":5.7,"Chile":6.5,"New Caledonia":6.3,"Argentina":7.7,"South Africa":9.2,"eSwatini":7.7,"Lesotho":10.6,"Uruguay":9.8,"New Zealand":7.3};
export const RNI = {"Canada":0.11,"Greenland":0.43,"Norway":0.13,"Russia":-0.34,"USA":0.2,"Finland":-0.29,"Sweden":0.04,"Iceland":0.45,"Estonia":-0.41,"United Kingdom":0.05,"Denmark":0.01,"Latvia":-0.71,"Lithuania":-0.68,"Belarus":-0.62,"Kazakhstan":1.34,"Ireland":0.34,"Netherlands":0.01,"Germany":-0.37,"Poland":-0.24,"China":-0.2,"Belgium":-0.1,"Ukraine":-0.75,"Mongolia":1.3,"France":0.03,"Austria":-0.18,"Slovakia":-0.03,"Switzerland":0.11,"Italy":-0.47,"Hungary":-0.44,"Romania":-0.38,"Croatia":-0.61,"Bosnia and Herz.":-0.57,"Serbia":-0.5,"Uzbekistan":2.03,"Japan":-0.62,"Spain":-0.23,"Montenegro":-0.04,"Bulgaria":-0.59,"Georgia":-0.03,"Kyrgyzstan":1.53,"Portugal":-0.28,"Albania":0.19,"Greece":-0.52,"Turkey":0.6,"Armenia":0.24,"Azerbaijan":0.56,"Turkmenistan":1.6,"North Korea":0.33,"Iran":0.83,"Tajikistan":2.15,"Algeria":1.5,"Tunisia":0.77,"Syria":1.71,"Iraq":2.16,"Afghanistan":2.96,"Pakistan":2.13,"South Korea":-0.21,"Morocco":1.11,"India":0.95,"Mexico":0.95,"Libya":1.04,"Jordan":1.76,"Egypt":1.55,"Saudi Arabia":1.41,"Nepal":1.24,"Myanmar":0.75,"W. Sahara":0.92,"Mauritania":2.89,"Qatar":0.9,"Bangladesh":1.53,"Mali":3.14,"United Arab Emirates":0.88,"Taiwan":-0.31,"Cuba":-0.14,"Niger":3.3,"Chad":3.14,"Sudan":2.72,"Oman":1.49,"Vietnam":0.73,"Thailand":-0.06,"Laos":1.5,"Guatemala":1.6,"Yemen":3.04,"Honduras":1.75,"Senegal":2.38,"Eritrea":2.25,"Philippines":0.98,"El Salvador":0.82,"Nicaragua":1.48,"Gambia":2.41,"Burkina Faso":2.37,"Nigeria":2.12,"Ethiopia":2.59,"Cambodia":1.44,"Venezuela":0.75,"Guinea":2.47,"Benin":2.51,"Djibouti":1.33,"Costa Rica":0.47,"Panama":1.13,"Colombia":0.81,"Sierra Leone":2.23,"Côte d'Ivoire":2.43,"Ghana":1.93,"Togo":2.39,"Cameroon":2.66,"Central African Rep.":3.69,"S. Sudan":1.9,"Somaliland":3.31,"Sri Lanka":0.7,"Guyana":1.3,"Liberia":2.29,"Suriname":1.06,"Kenya":1.99,"Somalia":3.31,"Indonesia":0.84,"Malaysia":0.73,"Brazil":0.52,"Congo":2.43,"Dem. Rep. Congo":3.28,"Uganda":3.04,"Ecuador":0.99,"Gabon":2.14,"Peru":1.05,"Burundi":2.69,"Tanzania":2.94,"Papua New Guinea":1.81,"Angola":3.07,"Solomon Is.":2.18,"Zambia":2.79,"Bolivia":1.41,"Mozambique":3.05,"Australia":0.46,"Malawi":2.6,"Madagascar":2.46,"Namibia":1.97,"Zimbabwe":2.28,"Paraguay":1.43,"Botswana":1.9,"Chile":0.25,"New Caledonia":0.8,"Argentina":0.34,"South Africa":0.95,"eSwatini":1.64,"Lesotho":1.35,"Uruguay":0.01,"New Zealand":0.42};
export const TFR = {"Canada":1.35,"Greenland":1.95,"Norway":1.41,"Russia":1.45,"USA":1.62,"Finland":1.28,"Sweden":1.43,"Iceland":1.54,"Estonia":1.35,"United Kingdom":1.56,"Denmark":1.51,"Latvia":1.34,"Lithuania":1.2,"Belarus":1.21,"Kazakhstan":3.01,"Ireland":1.6,"Netherlands":1.43,"Germany":1.44,"Poland":1.3,"China":1.0,"Belgium":1.38,"Ukraine":0.98,"Mongolia":2.69,"France":1.64,"Austria":1.32,"Slovakia":1.56,"Switzerland":1.43,"Italy":1.2,"Hungary":1.49,"Romania":1.71,"Croatia":1.47,"Bosnia and Herz.":1.49,"Serbia":1.5,"Uzbekistan":3.5,"Japan":1.21,"Spain":1.21,"Montenegro":1.8,"Bulgaria":1.75,"Georgia":1.81,"Kyrgyzstan":2.8,"Portugal":1.51,"Albania":1.35,"Greece":1.33,"Turkey":1.62,"Armenia":1.71,"Azerbaijan":1.67,"Turkmenistan":2.69,"North Korea":1.78,"Iran":1.7,"Tajikistan":3.07,"Algeria":2.77,"Tunisia":1.83,"Syria":2.71,"Iraq":3.25,"Afghanistan":4.84,"Pakistan":3.6,"South Korea":0.72,"Morocco":2.23,"India":1.98,"Mexico":1.91,"Libya":2.35,"Jordan":2.64,"Egypt":2.75,"Saudi Arabia":2.28,"Nepal":1.98,"Myanmar":2.12,"W. Sahara":2.16,"Mauritania":4.7,"Qatar":1.73,"Bangladesh":2.16,"Mali":5.61,"United Arab Emirates":1.2,"Taiwan":0.87,"Cuba":1.44,"Niger":6.06,"Chad":6.12,"Sudan":4.32,"Oman":2.52,"Vietnam":1.91,"Thailand":1.21,"Laos":2.42,"Guatemala":2.31,"Yemen":4.59,"Honduras":2.5,"Senegal":3.82,"Eritrea":3.71,"Philippines":1.92,"El Salvador":1.77,"Nicaragua":2.22,"Gambia":4.01,"Burkina Faso":4.19,"Nigeria":4.48,"Ethiopia":3.99,"Cambodia":2.58,"Venezuela":2.08,"Guinea":4.22,"Benin":4.56,"Djibouti":2.61,"Costa Rica":1.33,"Panama":2.12,"Colombia":1.65,"Sierra Leone":3.79,"Côte d'Ivoire":4.28,"Ghana":3.4,"Togo":4.19,"Cameroon":4.32,"Central African Rep.":6.01,"S. Sudan":3.86,"Somaliland":6.13,"Sri Lanka":1.97,"Guyana":2.41,"Liberia":3.95,"Suriname":2.25,"Kenya":3.21,"Somalia":6.13,"Indonesia":2.13,"Malaysia":1.55,"Brazil":1.62,"Congo":4.16,"Dem. Rep. Congo":6.05,"Uganda":4.28,"Ecuador":1.82,"Gabon":3.65,"Peru":1.98,"Burundi":4.88,"Tanzania":4.61,"Papua New Guinea":3.1,"Angola":5.12,"Solomon Is.":3.56,"Zambia":4.1,"Bolivia":2.55,"Mozambique":4.76,"Australia":1.64,"Malawi":3.65,"Madagascar":3.97,"Namibia":3.21,"Zimbabwe":3.72,"Paraguay":2.42,"Botswana":2.73,"Chile":1.17,"New Caledonia":1.98,"Argentina":1.5,"South Africa":2.22,"eSwatini":2.75,"Lesotho":2.69,"Uruguay":1.41,"New Zealand":1.67};
export const SCHOOL = {"Canada":13.9,"Norway":13.3,"Russia":12.5,"USA":14.0,"Finland":13.2,"Sweden":12.9,"Iceland":14.0,"Estonia":13.7,"United Kingdom":13.6,"Denmark":13.2,"Latvia":13.7,"Lithuania":13.7,"Belarus":12.4,"Kazakhstan":12.6,"Ireland":11.9,"Netherlands":12.5,"Germany":14.0,"Poland":13.4,"China":7.8,"Belgium":12.7,"Ukraine":11.4,"Mongolia":9.9,"France":11.6,"Austria":12.1,"Slovakia":13.1,"Switzerland":13.6,"Italy":10.7,"Hungary":12.2,"Romania":11.3,"Croatia":11.9,"Bosnia and Herz.":10.3,"Serbia":11.4,"Uzbekistan":11.8,"Japan":12.4,"Spain":10.7,"Montenegro":12.2,"Bulgaria":11.6,"Georgia":12.8,"Kyrgyzstan":12.0,"Portugal":9.7,"Albania":9.9,"Greece":11.2,"Turkey":8.3,"Armenia":11.4,"Azerbaijan":11.0,"Turkmenistan":10.9,"Iran":10.9,"Tajikistan":10.9,"Algeria":6.9,"Tunisia":7.0,"Syria":5.1,"Iraq":5.6,"Afghanistan":1.2,"Pakistan":4.0,"South Korea":12.1,"Morocco":5.3,"India":5.8,"Mexico":9.2,"Libya":8.4,"Jordan":9.7,"Egypt":10.7,"Saudi Arabia":11.0,"Nepal":3.5,"Myanmar":6.1,"Mauritania":4.2,"Qatar":12.7,"Bangladesh":6.2,"Mali":1.1,"United Arab Emirates":12.8,"Cuba":10.7,"Niger":1.0,"Chad":1.3,"Sudan":3.6,"Oman":12.3,"Vietnam":8.5,"Thailand":8.9,"Laos":5.1,"Guatemala":5.3,"Yemen":3.6,"Honduras":7.0,"Senegal":2.5,"Eritrea":4.0,"Philippines":10.2,"El Salvador":7.0,"Nicaragua":9.9,"Gambia":3.9,"Burkina Faso":1.6,"Nigeria":6.6,"Ethiopia":1.7,"Cambodia":4.4,"Venezuela":10.0,"Guinea":1.5,"Benin":2.0,"Djibouti":2.7,"Costa Rica":8.9,"Panama":11.1,"Colombia":9.2,"Sierra Leone":2.5,"Côte d'Ivoire":4.0,"Ghana":6.1,"Togo":4.5,"Cameroon":5.7,"Central African Rep.":2.7,"S. Sudan":4.8,"Somaliland":0.9,"Sri Lanka":10.7,"Guyana":8.8,"Liberia":4.7,"Suriname":8.6,"Kenya":8.0,"Somalia":0.9,"Indonesia":8.4,"Malaysia":11.0,"Brazil":8.6,"Congo":7.3,"Dem. Rep. Congo":6.1,"Uganda":5.2,"Ecuador":8.9,"Gabon":10.5,"Peru":9.6,"Burundi":2.8,"Tanzania":5.5,"Papua New Guinea":4.3,"Angola":4.5,"Solomon Is.":5.5,"Zambia":6.6,"Bolivia":9.4,"Mozambique":3.7,"Australia":12.9,"Malawi":4.3,"Madagascar":4.3,"Namibia":7.5,"Zimbabwe":8.3,"Paraguay":8.9,"Botswana":10.4,"Chile":11.2,"Argentina":11.5,"South Africa":11.5,"eSwatini":8.5,"Lesotho":8.4,"Uruguay":10.8,"New Zealand":12.9};
export const REF_FROM = {"Russia":0.1,"China":0.2,"Ukraine":5.1,"Turkey":0.1,"Azerbaijan":0.2,"Iran":0.2,"Syria":6.0,"Iraq":0.3,"Afghanistan":5.8,"Pakistan":0.1,"Myanmar":1.3,"W. Sahara":0.2,"Mali":0.4,"Sudan":2.1,"Yemen":0.1,"Honduras":0.1,"Eritrea":0.6,"El Salvador":0.1,"Burkina Faso":0.2,"Nigeria":0.5,"Ethiopia":0.2,"Venezuela":0.4,"Colombia":0.1,"Cameroon":0.1,"Central African Rep.":0.7,"S. Sudan":2.3,"Somaliland":0.9,"Sri Lanka":0.1,"Somalia":0.9,"Dem. Rep. Congo":1.1,"Burundi":0.3};
export const REF_IN = {"Canada":0.3,"Norway":0.1,"USA":0.4,"Finland":0.1,"Sweden":0.2,"United Kingdom":0.5,"Denmark":0.1,"Lithuania":0.1,"Kazakhstan":0.1,"Ireland":0.1,"Netherlands":0.3,"Germany":2.7,"Poland":1.0,"Belgium":0.2,"France":0.7,"Austria":0.3,"Slovakia":0.1,"Switzerland":0.2,"Italy":0.3,"Hungary":0.1,"Romania":0.2,"Spain":0.4,"Bulgaria":0.1,"Portugal":0.1,"Greece":0.1,"Turkey":2.9,"Armenia":0.1,"Iran":3.5,"Algeria":0.2,"Iraq":0.3,"Pakistan":1.6,"India":0.2,"Mexico":0.2,"Libya":0.2,"Jordan":0.6,"Egypt":0.2,"Mauritania":0.2,"Bangladesh":1.0,"Mali":0.1,"Niger":0.4,"Chad":1.3,"Sudan":0.8,"Thailand":0.1,"Nigeria":0.1,"Ethiopia":1.0,"Cameroon":0.4,"S. Sudan":0.5,"Kenya":0.6,"Malaysia":0.1,"Brazil":0.3,"Congo":0.1,"Dem. Rep. Congo":0.5,"Uganda":1.8,"Burundi":0.1,"Tanzania":0.2,"Zambia":0.1,"South Africa":0.1};
export const IDP = {"Ukraine":3.7,"Azerbaijan":0.7,"Syria":7.4,"Iraq":1.0,"Afghanistan":3.2,"Myanmar":3.5,"Niger":0.5,"Sudan":11.6,"Yemen":4.8,"Burkina Faso":2.1,"Nigeria":3.4,"Ethiopia":2.3,"Colombia":7.0,"Cameroon":1.0,"Central African Rep.":0.5,"S. Sudan":0.9,"Somaliland":3.9,"Somalia":3.9,"Dem. Rep. Congo":6.9,"Mozambique":0.6};
export const REMIT = {"Canada":0.0,"Norway":0.2,"Russia":0.1,"USA":0.0,"Finland":0.3,"Sweden":0.7,"Iceland":0.7,"Estonia":1.2,"United Kingdom":0.1,"Denmark":0.4,"Latvia":3.0,"Lithuania":1.2,"Belarus":2.3,"Kazakhstan":0.1,"Ireland":0.1,"Netherlands":0.4,"Germany":0.5,"Poland":0.9,"China":0.1,"Belgium":2.3,"Ukraine":6.3,"Mongolia":2.2,"France":1.2,"Austria":0.7,"Slovakia":2.1,"Switzerland":0.4,"Italy":0.5,"Hungary":2.5,"Romania":2.5,"Croatia":7.2,"Bosnia and Herz.":10.5,"Serbia":6.4,"Uzbekistan":13.7,"Japan":0.1,"Spain":0.4,"Montenegro":10.3,"Bulgaria":2.3,"Georgia":11.9,"Kyrgyzstan":17.6,"Portugal":0.6,"Albania":8.4,"Greece":0.2,"Turkey":0.1,"Armenia":4.9,"Azerbaijan":1.8,"Tajikistan":47.2,"Algeria":0.7,"Tunisia":6.3,"Iraq":0.2,"Pakistan":9.4,"South Korea":0.4,"Morocco":7.8,"India":3.7,"Mexico":3.7,"Jordan":7.6,"Egypt":7.6,"Saudi Arabia":0.0,"Nepal":26.0,"Mauritania":0.9,"Qatar":0.7,"Bangladesh":6.1,"Mali":4.0,"United Arab Emirates":0.3,"Niger":3.3,"Oman":0.0,"Thailand":1.8,"Laos":1.5,"Guatemala":19.1,"Honduras":25.7,"Philippines":8.7,"El Salvador":24.3,"Nicaragua":26.6,"Gambia":22.0,"Burkina Faso":2.6,"Nigeria":8.8,"Ethiopia":4.8,"Cambodia":6.1,"Guinea":2.5,"Djibouti":1.3,"Costa Rica":0.7,"Panama":0.6,"Colombia":2.8,"Sierra Leone":4.6,"Côte d'Ivoire":2.0,"Ghana":3.6,"Cameroon":1.3,"Sri Lanka":6.7,"Liberia":21.3,"Suriname":3.6,"Kenya":4.2,"Indonesia":1.1,"Malaysia":0.4,"Brazil":0.2,"Dem. Rep. Congo":2.6,"Uganda":2.7,"Ecuador":5.3,"Peru":1.7,"Burundi":7.8,"Tanzania":1.4,"Papua New Guinea":0.0,"Angola":0.0,"Solomon Is.":6.0,"Zambia":1.3,"Bolivia":2.3,"Mozambique":1.2,"Australia":0.1,"Malawi":1.7,"Madagascar":2.3,"Namibia":0.7,"Zimbabwe":8.5,"Paraguay":2.5,"Botswana":0.7,"Chile":0.0,"Argentina":0.2,"South Africa":0.2,"eSwatini":0.7,"Lesotho":19.9,"Uruguay":0.2};
export const MIGSHARE = {"Canada":22.2,"Greenland":10.4,"Norway":18.2,"Russia":5.3,"USA":15.2,"Finland":9.2,"Sweden":21.4,"Iceland":25.1,"Estonia":14.9,"United Kingdom":17.1,"Denmark":14.2,"Latvia":11.8,"Lithuania":6.1,"Belarus":11.6,"Kazakhstan":10.1,"Ireland":23.1,"Netherlands":16.2,"Germany":19.8,"Poland":4.5,"China":0.1,"Belgium":20.0,"Ukraine":13.4,"Mongolia":0.6,"France":13.8,"Austria":25.5,"Slovakia":5.9,"Switzerland":31.1,"Italy":11.0,"Hungary":7.1,"Romania":3.4,"Croatia":13.6,"Bosnia and Herz.":1.1,"Serbia":10.6,"Uzbekistan":3.2,"Japan":2.8,"Spain":18.5,"Montenegro":14.4,"Bulgaria":4.4,"Georgia":2.1,"Kyrgyzstan":2.7,"Portugal":10.8,"Albania":1.7,"Greece":14.2,"Turkey":8.1,"Armenia":9.2,"Azerbaijan":2.1,"Turkmenistan":2.6,"North Korea":0.2,"Iran":4.2,"Tajikistan":2.6,"Algeria":0.6,"Tunisia":0.5,"Syria":3.6,"Iraq":0.8,"Afghanistan":0.2,"Pakistan":1.7,"South Korea":3.5,"Morocco":0.3,"India":0.3,"Mexico":1.3,"Libya":12.2,"Jordan":45.7,"Egypt":1.0,"Saudi Arabia":40.3,"Nepal":1.6,"Myanmar":0.1,"W. Sahara":1.0,"Mauritania":3.8,"Qatar":76.7,"Bangladesh":1.7,"Mali":2.2,"United Arab Emirates":74.0,"Taiwan":4.9,"Cuba":0.0,"Niger":1.7,"Chad":6.3,"Sudan":4.8,"Oman":43.2,"Vietnam":0.3,"Thailand":4.4,"Laos":0.7,"Guatemala":0.5,"Yemen":1.0,"Honduras":0.4,"Senegal":1.5,"Eritrea":0.4,"Philippines":0.1,"El Salvador":0.7,"Nicaragua":0.6,"Gambia":8.6,"Burkina Faso":3.1,"Nigeria":0.6,"Ethiopia":0.9,"Cambodia":0.5,"Venezuela":4.4,"Guinea":0.8,"Benin":2.9,"Djibouti":10.8,"Costa Rica":12.2,"Panama":10.6,"Colombia":5.8,"Sierra Leone":0.6,"Côte d'Ivoire":9.0,"Ghana":1.5,"Togo":3.0,"Cameroon":2.2,"Central African Rep.":1.8,"S. Sudan":7.7,"Somaliland":0.4,"Sri Lanka":0.2,"Guyana":6.5,"Liberia":1.3,"Suriname":8.2,"Kenya":1.8,"Somalia":0.4,"Indonesia":0.2,"Malaysia":10.7,"Brazil":0.7,"Congo":6.1,"Dem. Rep. Congo":1.0,"Uganda":4.1,"Ecuador":4.1,"Gabon":17.7,"Peru":5.4,"Burundi":2.8,"Tanzania":0.7,"Papua New Guinea":0.3,"Angola":1.8,"Solomon Is.":0.3,"Zambia":1.2,"Bolivia":1.5,"Mozambique":1.0,"Australia":30.4,"Malawi":0.9,"Madagascar":0.1,"Namibia":3.8,"Zimbabwe":2.6,"Paraguay":2.6,"Botswana":4.6,"Chile":7.8,"New Caledonia":26.2,"Argentina":4.3,"South Africa":4.1,"eSwatini":2.7,"Lesotho":0.6,"Uruguay":4.7,"New Zealand":28.2};
export const CHINA_TFR = [[1950,5.81],[1951,5.7],[1952,6.47],[1953,6.04],[1954,6.28],[1955,6.26],[1956,5.85],[1957,6.42],[1958,5.7],[1959,4.72],[1960,4.45],[1961,3.86],[1962,6.08],[1963,7.51],[1964,6.67],[1965,6.61],[1966,6.31],[1967,5.81],[1968,6.51],[1969,6.17],[1970,6.08],[1971,5.52],[1972,5.11],[1973,4.73],[1974,4.17],[1975,3.57],[1976,3.23],[1977,2.84],[1978,2.72],[1979,2.75],[1980,2.74],[1981,2.79],[1982,2.97],[1983,2.56],[1984,2.61],[1985,2.63],[1986,2.72],[1987,2.76],[1988,2.54],[1989,2.52],[1990,2.51],[1991,1.93],[1992,1.78],[1993,1.69],[1994,1.63],[1995,1.59],[1996,1.55],[1997,1.53],[1998,1.52],[1999,1.53],[2000,1.63],[2001,1.56],[2002,1.57],[2003,1.57],[2004,1.6],[2005,1.62],[2006,1.64],[2007,1.67],[2008,1.7],[2009,1.71],[2010,1.69],[2011,1.67],[2012,1.8],[2013,1.71],[2014,1.77],[2015,1.67],[2016,1.77],[2017,1.79],[2018,1.54],[2019,1.5],[2020,1.24],[2021,1.12],[2022,1.03],[2023,1.0]];
export const POP_W = [[1961,3.065],[1965,3.335],[1970,3.695],[1975,4.071],[1980,4.448],[1985,4.869],[1990,5.328],[1995,5.759],[2000,6.172],[2005,6.587],[2010,7.022],[2015,7.47],[2020,7.887],[2023,8.092]];
export const CEREAL = [[1961,877],[1965,999],[1970,1193],[1975,1360],[1980,1550],[1985,1821],[1990,1953],[1995,1895],[2000,2058],[2005,2264],[2010,2471],[2015,2835],[2020,3026],[2023,3126]];
export const PYR = {"Niger":{"male":[2370,2073,1801,1503,1212,949,745,608,507,407,326,264,205,147,94,47,19,5],"female":[2297,2006,1739,1450,1166,912,713,580,481,388,317,261,208,154,103,66,29,9]},"United States":{"male":[9535,10426,11042,11652,11561,11758,12665,12187,11713,10562,10695,10638,10766,9338,7326,5296,3033,2395],"female":[9108,9903,10419,10958,10829,10968,11842,11432,11093,10086,10341,10501,10923,10007,8219,6222,4038,4000]},"Japan":{"male":[2123,2538,2780,2917,3112,3104,3136,3492,3867,4672,4874,4131,3790,3642,4173,3562,2602,2186],"female":[2020,2403,2626,2753,2960,2982,3015,3385,3790,4596,4775,4019,3745,3741,4572,4241,3539,4509]},"United Arab Emirates":{"male":[292,310,280,270,558,999,1131,957,707,504,346,236,121,47,31,12,7,3],"female":[281,303,273,236,369,437,477,462,334,210,160,135,71,35,25,11,6,3]}};
export const OLD = {"Japan":[[1950,4.9],[1955,5.3],[1960,5.7],[1965,6.3],[1970,7.1],[1975,7.9],[1980,9.1],[1985,10.3],[1990,12.2],[1995,14.7],[2000,17.4],[2005,20.3],[2010,23.1],[2015,26.9],[2020,28.8],[2023,29.5]],"Italy":[[1950,8.1],[1955,8.8],[1960,9.5],[1965,10.1],[1970,11.1],[1975,12.2],[1980,13.2],[1985,13.2],[1990,15.0],[1995,17.0],[2000,18.2],[2005,19.6],[2010,20.4],[2015,22.0],[2020,23.4],[2023,24.2]],"United States":[[1950,8.0],[1955,8.4],[1960,8.8],[1965,9.3],[1970,9.7],[1975,10.3],[1980,11.1],[1985,11.7],[1990,12.3],[1995,12.4],[2000,12.2],[2005,12.1],[2010,12.8],[2015,14.3],[2020,16.1],[2023,17.4]],"China":[[1950,5.0],[1955,4.4],[1960,4.0],[1965,3.6],[1970,3.7],[1975,4.0],[1980,4.4],[1985,4.8],[1990,5.3],[1995,6.1],[2000,7.0],[2005,7.9],[2010,8.7],[2015,10.1],[2020,12.6],[2023,14.3]],"Nigeria":[[1950,3.0],[1955,3.2],[1960,3.3],[1965,3.4],[1970,3.3],[1975,3.2],[1980,3.2],[1985,3.2],[1990,3.1],[1995,3.1],[2000,3.0],[2005,3.0],[2010,3.0],[2015,3.0],[2020,3.0],[2023,3.0]],"South Korea":[[1950,2.7],[1955,2.9],[1960,3.1],[1965,3.3],[1970,3.4],[1975,3.6],[1980,3.8],[1985,4.2],[1990,4.9],[1995,5.8],[2000,7.1],[2005,9.0],[2010,11.0],[2015,12.9],[2020,15.8],[2023,18.3]]};
export const WORKERS = {"Japan":[[1950,12.2],[1955,11.7],[1960,11.2],[1965,10.8],[1970,9.9],[1975,8.6],[1980,7.4],[1985,6.6],[1990,5.7],[1995,4.8],[2000,3.9],[2005,3.3],[2010,2.8],[2015,2.2],[2020,2.0],[2023,2.0]],"Italy":[[1950,8.1],[1955,7.5],[1960,6.9],[1965,6.4],[1970,5.8],[1975,5.2],[1980,4.9],[1985,5.1],[1990,4.6],[1995,4.0],[2000,3.7],[2005,3.4],[2010,3.2],[2015,2.9],[2020,2.7],[2023,2.6]],"United States":[[1950,8.1],[1955,7.4],[1960,6.8],[1965,6.5],[1970,6.4],[1975,6.3],[1980,6.0],[1985,5.7],[1990,5.4],[1995,5.3],[2000,5.5],[2005,5.6],[2010,5.3],[2015,4.7],[2020,4.1],[2023,3.7]],"China":[[1950,11.9],[1955,13.0],[1960,14.0],[1965,15.1],[1970,15.0],[1975,14.1],[1980,13.5],[1985,13.2],[1990,12.3],[1995,11.0],[2000,9.8],[2005,9.1],[2010,8.4],[2015,7.1],[2020,5.5],[2023,4.8]],"Nigeria":[[1950,18.5],[1955,17.4],[1960,16.7],[1965,16.3],[1970,16.6],[1975,16.6],[1980,16.5],[1985,16.3],[1990,16.4],[1995,17.0],[2000,17.5],[2005,17.6],[2010,17.4],[2015,17.7],[2020,18.2],[2023,18.3]],"South Korea":[[1950,19.8],[1955,19.2],[1960,17.8],[1965,16.3],[1970,16.2],[1975,16.0],[1980,16.2],[1985,15.4],[1990,14.2],[1995,12.3],[2000,10.1],[2005,8.0],[2010,6.6],[2015,5.7],[2020,4.6],[2023,3.9]]};

// ---------- the cover: the world's people as relief, and the largest migration corridor ----------
export const WORLD = { pop: 8.09, year: YEAR, migrants: 304.0, migShare: 3.7, migYear: 2024 };   // billions; millions and % (UN DESA 2024)
export const GIANTS = { India: 1438.1, China: 1422.6 };                          // millions, 2023 (WPP)
export const giantShare = (GIANTS.India + GIANTS.China) / (1000 * WORLD.pop);    // about 35%
// Mexico to the United States: the largest country-to-country corridor, nearly 11 million (IOM World Migration Report 2024)
export const CORRIDOR = { from: 'Mexico', to: 'USA', n: 11, pts: [[-99.1, 19.4], [-103, 25], [-106.5, 31.7], [-104, 36], [-96, 39]] };
// relief height: log10 of density, 1 at 2,000 people per km²
export const relief = d => clamp01(Math.log10(Math.max(d, 1)) / Math.log10(2000));
export const coverU = c => runU(c);

// ---------- 2.1 distribution: Egypt's three densities ----------
// Egypt 2023: population and arithmetic density (WPP); land area is their quotient; arable land 3.12% of land (FAO);
// farmers: people 15+ (WPP) × employment-to-population ratio 41.65% × agriculture's 18.29% of employment (ILO).
export const EGYPT = { pop: 114535772, dens: 115.06, arable: 3.117, pop15: 77385843, empRatio: 41.653, agShare: 18.288 };
EGYPT.land = EGYPT.pop / EGYPT.dens;                              // km², about 995,000
EGYPT.arableKm = EGYPT.land * EGYPT.arable / 100;                 // km², about 31,000
EGYPT.farmers = EGYPT.pop15 * EGYPT.empRatio / 100 * EGYPT.agShare / 100;
export const DENSITY = [
  { key: 'arith', name: "Densidad aritmética", short: 'arithmetic', def: "personas por km² de toda la superficie", of: "toda la tierra", v: EGYPT.dens },
  { key: 'agri', name: "Densidad agrícola", short: 'agricultural', def: "agricultores por km² de tierra cultivable", of: "tierra cultivable", v: EGYPT.farmers / EGYPT.arableKm },
  { key: 'phys', name: "Densidad fisiológica", short: 'physiological', def: "personas por km² de tierra cultivable", of: "tierra cultivable", v: EGYPT.pop / EGYPT.arableKm },
];
export const NILE_SHARE = 95;   // % of Egyptians living in the Nile valley and delta (the usual estimate; CIA World Factbook)
// the valley and the delta, [lon, lat], drawn by hand for the map's 0.6° tiles
export const NILE = [[32.3, 23.6], [33.4, 24.0], [33.3, 25.9], [31.9, 27.4], [31.7, 28.9], [31.8, 29.9], [32.7, 30.5], [32.5, 31.5], [31.9, 31.8], [29.8, 31.5], [29.5, 30.9], [30.4, 29.7], [30.2, 28.4], [30.4, 27.0], [32.0, 25.4], [32.3, 23.6]];
export const DIST = { run: RUN };
// staged: the valley rises, then the three bars one after another
export const distStage = c => { const u = runU(c); return { nile: arc(u, 0.02, 0.15), bars: DENSITY.map((_, i) => arc(u, 0.16 + 0.14 * i, 0.3 + 0.14 * i)) }; };

// ---------- 2.2 consequences: a model city outgrows its services (hypothetical) ----------
// population (thousands) grows 3% a year for 40 years; each service serves up to `cap` thousand people
export const TOWN = { p0: 100, r: 0.03, years: 40, services: [
  { key: 'clinic', name: "Clínicas", cap: 180 }, { key: 'school', name: "Escuelas", cap: 220 }, { key: 'housing', name: "Vivienda", cap: 250 }, { key: 'water', name: "Agua", cap: 290 }] };
export const townPop = t => TOWN.p0 * Math.exp(TOWN.r * t);
export const overAt = cap => Math.log(cap / TOWN.p0) / TOWN.r;           // the year demand passes a service's capacity
export const townT = c => TOWN.years * arc(runU(c), 0.04, 0.8, 0.9);

// ---------- 2.3 composition: three pyramids (WPP 2024, 2023; thousands; 5-year bands 0–4 … 80–84, then 85+) ----------
export const BANDS = ['0–4', '5–9', '10–14', '15–19', '20–24', '25–29', '30–34', '35–39', '40–44', '45–49', '50–54', '55–59', '60–64', '65–69', '70–74', '75–79', '80–84', '85+'];
export const PYRS = [{ key: 'niger', c: 'Niger', name: 'Niger' }, { key: 'usa', c: 'United States', name: 'United States' }, { key: 'japan', c: 'Japan', name: 'Japan' }];
const sum = (a, i, j) => a.slice(i, j).reduce((s, v) => s + v, 0);
// composition of a pyramid: shares, dependency ratios (per 100 people aged 15–64) and the sex ratio (men per 100 women)
export function comp(c) {
  const { male: m, female: f } = PYR[c], tot = sum(m, 0, 18) + sum(f, 0, 18);
  const young = sum(m, 0, 3) + sum(f, 0, 3), old = sum(m, 13, 18) + sum(f, 13, 18), work = tot - young - old;
  return { tot, young, old, work, youngShare: 100 * young / tot, oldShare: 100 * old / tot, ydr: 100 * young / work, odr: 100 * old / work,
    dr: 100 * (young + old) / work, sexRatio: 100 * sum(m, 0, 18) / sum(f, 0, 18), maxShare: Math.max(...m, ...f) / tot };
}
export const COMP = Object.fromEntries([...PYRS.map(p => p.c), 'United Arab Emirates'].map(c => [c, comp(c)]));
// the band the cursor marks: it climbs the pyramid and comes back down once a run
export const pyrLit = c => Math.min(17, Math.floor(18 * sweep(c, 0, 1, RUN)));

// ---------- 2.4 dynamics: the rate of natural increase on the map, five countries in turn ----------
export const FEATURE = ['Niger', 'Nigeria', 'India', 'USA', 'Japan'];
// infant deaths per 1,000 live births (UN IGME), 2023
export const IMR = { Niger: 66.9, Nigeria: 70.1, India: 24.5, USA: 5.5, Japan: 1.8, Egypt: 21.3, China: 4.4 };
export const featureAt = c => Math.floor(FEATURE.length * runU(c)) % FEATURE.length;
export const featureU = c => frac(FEATURE.length * runU(c));
export const dynRise = c => arc(runU(c), 0.0, 0.1, 0.95);
export const WORLD_RATES = { cbr: 16.3, cdr: 7.6, tfr: 2.25, imr: 28.4 };      // the world, 2023 (WPP; UN IGME)

// ---------- 2.5 the demographic transition (a model country; hypothetical curves) ----------
// x: 0 … 5 across the five stages; crude rates per 1,000 a year. Deaths fall first (food, water, medicine), births a
// stage later (cities, schooling, women's work, contraception); in stage 5 deaths exceed births.
export const STAGES = [
  { name: "Estacionaria alta", et: "pestes y hambrunas", ets: "hambruna, peste" }, { name: "Expansiva temprana", et: "retroceso de las pandemias", ets: "retroceso de las pandemias" },
  { name: "Expansiva tardía", et: "enfermedades degenerativas", ets: 'degenerative' }, { name: "Estacionaria baja", et: "enfermedades degenerativas tardías", ets: "degenerativas tardías" },
  { name: "En descenso", et: "reaparición de enfermedades infecciosas", ets: 'reemergence' }];
const step = (hi, lo, mid, w) => x => lo + (hi - lo) / (1 + Math.exp((x - mid) / w));
const cbr0 = step(42, 9, 2.5, 0.25), cdr0 = step(40, 9, 1.4, 0.22);
export const dtmCbr = x => cbr0(x) - 2 * smooth(4, 4.8, x);
export const dtmCdr = x => cdr0(x) + 4 * smooth(4, 4.8, x);
// population relative to stage 1, growing at the rate of natural increase, a stage read as 100 years
export const DTM_POP = (() => { const n = 500, out = [1]; for (let i = 0; i < n; i++) { const x = 5 * (i + 0.5) / n; out.push(out[i] * Math.exp(rni(dtmCbr(x), dtmCdr(x)) / 100 * 500 / n)); } return out; })();
export const dtmPop = x => { const k = Math.min(Math.max(x, 0), 5) / 5 * 500, i = Math.min(499, Math.floor(k)), u = k - i; return DTM_POP[i] + (DTM_POP[i + 1] - DTM_POP[i]) * u; };
export const dtmX = c => 5 * arc(runU(c), 0.04, 0.8, 0.9);
export const stageOf = x => Math.min(4, Math.floor(x));
// real countries set in their stages by their 2023 rates (WPP); x is where each stands on the model's time axis
export const DTM_REAL = [{ c: 'Niger', x: 1.75 }, { c: 'India', x: 2.75 }, { c: 'USA', x: 3.5 }, { c: 'Japan', x: 4.6 }];

// ---------- 2.6 Malthus: the model's ratios, and what happened ----------
// An Essay on the Principle of Population (1798): population, unchecked, doubles every 25 years (1, 2, 4, 8 …); food
// at best grows by the same amount each period (1, 2, 3, 4 …).
export const MALTHUS = { essay: 1798, period: 25, n: 6 };
export const mPop = n => 2 ** n, mFood = n => 1 + n;
export const malN = c => MALTHUS.n * arc(runU(c), 0.04, 0.6, 0.9);
// the real world: population (WPP) and cereal production (FAO), 1961–2023, as an index with 1961 = 100
export const REAL = { from: 1961, to: YEAR };
export const popIdx = y => 100 * at(POP_W, y) / POP_W[0][1];
export const cerIdx = y => 100 * at(CEREAL, y) / CEREAL[0][1];
export const perHead = y => at(CEREAL, y) / at(POP_W, y);             // kg per person (million t / billion people)
export const malYear = c => yearOf(c, REAL.from, REAL.to);

// ---------- 2.7 population policies ----------
// China's rules (State Council; the 1980 open letter): later-longer-fewer from 1971, one child 1980–2015, two from
// 2016, three from 2021. CHINA_TFR above is WPP 2024.
export const CHINA = { wan: 1971, one: 1980, two: 2016, three: 2021 };
// kind: anti (antinatalist), pro (pronatalist), imm (immigration). [lon, lat] where the pin stands.
export const POLICIES = [
  { kind: 'pro', c: 'France', y: 1939, at: [2.3, 46.6], what: "el Código de la Familia: subsidios que aumentan con cada hijo" },
  { kind: 'anti', c: 'India', y: 1952, at: [79, 22], what: "el primer programa nacional de planificación familiar; esterilizaciones forzadas durante la Emergencia, 1975–77" },
  { kind: 'imm', c: 'USA', y: 1965, at: [-98, 39], what: "la Ley de Inmigración y Nacionalidad pone fin a las cuotas por origen nacional de 1924" },
  { kind: 'pro', c: 'Romania', y: 1966, at: [25, 45.9], what: "el Decreto 770 prohíbe casi todos los abortos" },
  { kind: 'imm', c: 'Canada', y: 1967, at: [-106, 56], what: "el sistema de puntos: se elige a los inmigrantes por sus habilidades, no por su origen" },
  { kind: 'anti', c: "Singapur", y: 1972, at: [103.8, 1.35], what: "“Detente en dos”; revertida en 1987: “Ten tres, o más si puedes mantenerlos”" },
  { kind: 'imm', c: 'Australia', y: 1973, at: [134, -25], what: "el fin de la política de la Australia Blanca" },
  { kind: 'anti', c: 'China', y: 1980, at: [104, 34], what: "la política del hijo único, hasta 2015" },
  { kind: 'anti', c: 'Iran', y: 1989, at: [53, 32.5], what: "un programa nacional de planificación familiar; revertido hacia más nacimientos desde 2012" },
  { kind: 'pro', c: 'South Korea', y: 2006, at: [127.8, 36.4], what: "el primer plan quinquenal ante la baja fecundidad y una sociedad que envejece" },
  { kind: 'pro', c: 'Russia', y: 2007, at: [60, 57], what: "“capital de maternidad”: un pago por el segundo hijo" },
  { kind: 'pro', c: 'Hungary', y: 2019, at: [19.5, 47.2], what: "las madres de cuatro o más hijos no pagan impuesto sobre la renta de por vida" },
];
export const POL = { from: 1935, to: YEAR };
export const polYear = c => yearOf(c, POL.from, POL.to);

// ---------- 2.8 women: schooling and fertility ----------
// UNDP mean years of schooling, women 25+ (SCHOOL above) against WPP total fertility; and two countries' paths
// [year, years of schooling, TFR]
export const PATHS = {
  Bangladesh: [[1990, 2.2, 4.51], [1995, 3.0, 3.59], [2000, 3.7, 3.28], [2005, 4.0, 2.85], [2010, 4.3, 2.38], [2015, 5.3, 2.23], [2020, 6.5, 2.17], [2023, 6.2, 2.16]],
  Iran: [[1990, 4.6, 4.93], [1995, 6.1, 2.85], [2000, 7.9, 2.0], [2005, 9.1, 1.76], [2010, 9.6, 1.75], [2015, 10.1, 2.02], [2020, 10.7, 1.7], [2023, 10.9, 1.7]],
};
export const SCATTER = Object.keys(SCHOOL).filter(c => c in TFR && c !== 'Somaliland' && c !== 'W. Sahara').map(c => ({ c, s: SCHOOL[c], f: TFR[c] }));
export const WOMEN = { from: 1990, to: YEAR };
export const womYear = c => yearOf(c, WOMEN.from, WOMEN.to);
// a path read at a year: [schooling, TFR]
export const pathAt = (P, y) => { return [at(P.map(r => [r[0], r[1]]), y), at(P.map(r => [r[0], r[2]]), y)]; };
// the correlation across the scatter (Pearson's r)
export const CORR = (() => { const n = SCATTER.length, mx = SCATTER.reduce((a, p) => a + p.s, 0) / n, my = SCATTER.reduce((a, p) => a + p.f, 0) / n;
  let sxy = 0, sxx = 0, syy = 0; for (const p of SCATTER) { sxy += (p.s - mx) * (p.f - my); sxx += (p.s - mx) ** 2; syy += (p.f - my) ** 2; } return sxy / Math.sqrt(sxx * syy); })();

// ---------- 2.9 aging: the share aged 65 and over; Japan's working-age people per older person (WPP) ----------
export const AGING = ['Japan', 'Italy', 'United States', 'China', 'Nigeria'];
export const AGE = { from: 1950, to: YEAR };
export const ageYear = c => yearOf(c, AGE.from, AGE.to);
export const oldAt = (k, y) => at(OLD[k], y);

// ---------- 2.10 causes: a model of migrants by distance (hypothetical) ----------
// of 24 migrants leaving the village, most go a short way (Ravenstein); some stop at the town between (an intervening
// opportunity); a few cross the ridge (an intervening obstacle) to the far city. dest: 0 near town, 1 the town between, 2 the city.
export const MOVERS = Array.from({ length: 24 }, (_, j) => ({ j, dest: j < 12 ? 0 : j < 19 ? 1 : 2, t0: frac(j * 0.618) * 0.55 + 0.05 }));
export const MOVE_COUNT = [0, 1, 2].map(d => MOVERS.filter(m => m.dest === d).length);
export const moveU = (c, m) => clamp01((runU(c) - m.t0) / 0.32);   // 0 leaving … 1 arrived
// Zelinsky's mobility transition, by stage of the demographic transition
export const ZELINSKY = ["poca migración; movimientos estacionales", "del campo a la ciudad y emigración al extranjero", "el movimiento del campo a la ciudad se frena; crecen los movimientos entre ciudades", "de ciudad a ciudad y de la ciudad a los suburbios; llegan inmigrantes", "de ciudad a ciudad y dentro de las ciudades; inmigración de trabajadores"];
export const RAVENSTEIN = ["la mayoría de los migrantes se mueve una distancia corta", "los migrantes de larga distancia van a las grandes ciudades", "la migración avanza paso a paso", "cada corriente migratoria tiene una contracorriente", "la mayoría de los migrantes son adultos; es menos probable que las familias crucen fronteras", "la gente del campo migra más que la de las ciudades", "las mujeres migran más dentro de su país, los hombres más al extranjero", "la mayor parte de la migración es por razones económicas"];

// ---------- 2.11 forced migration: refugees from and in each country, conflict IDPs (UNHCR, end of 2024; millions) ----------
// flows the map draws: well-documented origin → asylum pairs (UNHCR), [lon, lat]
export const FLOWS = [
  { from: 'Syria', to: 'Turkey', pts: [[38.5, 35.0], [36.5, 37.3], [33, 39]] },
  { from: 'Syria', to: 'Germany', pts: [[38.5, 35.0], [28, 41], [17, 47], [10.4, 51.2]] },
  { from: 'Afghanistan', to: 'Iran', pts: [[66, 34], [60, 33.5], [54, 33]] },
  { from: 'Afghanistan', to: 'Pakistan', pts: [[67, 34.5], [70, 32], [71.5, 30]] },
  { from: 'Ukraine', to: 'Poland', pts: [[31, 49], [25, 50.5], [19.5, 52]] },
  { from: 'Ukraine', to: 'Germany', pts: [[31, 49], [20, 51.5], [10.4, 51.2]] },
  { from: 'S. Sudan', to: 'Uganda', pts: [[30.5, 7.5], [31.5, 4.5], [32.4, 1.8]] },
  { from: 'Sudan', to: 'Chad', pts: [[27, 13.5], [22.5, 13.5], [19, 14]] },
  { from: 'Myanmar', to: 'Bangladesh', pts: [[94.5, 20.5], [92.5, 22], [90.3, 23.7]] },
];
export const REF_MIN = 0.3;   // millions: the map raises only countries with at least this many refugees from or in them
export const REF_TOP = Object.entries(REF_FROM).filter(([c]) => c !== 'Somaliland').sort((a, b) => b[1] - a[1]);
export const HOST_TOP = Object.entries(REF_IN).sort((a, b) => b[1] - a[1]);
export const IDP_TOP = Object.entries(IDP).filter(([c]) => c !== 'Somaliland').sort((a, b) => b[1] - a[1]);
export const DISPLACED = { total: 120, year: 2024 };   // forcibly displaced worldwide, millions: more than this (UNHCR)
export const flowU = (c, k) => arc(frac(runU(c) - 0.04 * k), 0.02, 0.35, 0.92);

// ---------- 2.12 effects: remittances (% of GDP, 2024) and migrant labor (UN DESA 2024; the UAE's pyramid, WPP) ----------
export const REMIT_MIN = 5;   // % of GDP: the map raises only countries at or above it
export const REMIT_TOP = Object.entries(REMIT).sort((a, b) => b[1] - a[1]);
export const GULF = ['Qatar', 'United Arab Emirates', 'Oman', 'Saudi Arabia'];
// money home along documented corridors (World Bank Migration and Development Briefs): [lon, lat]
export const SENDS = [
  { from: 'USA', to: 'Mexico', pts: [[-97, 37], [-101, 28], [-100, 22]] },
  { from: 'USA', to: 'Honduras', pts: [[-90, 34], [-88, 22], [-87, 14.8]] },
  { from: 'Russia', to: 'Tajikistan', pts: [[50, 55], [62, 46], [70.5, 38.8]] },
  { from: 'United Arab Emirates', to: 'Nepal', pts: [[54.4, 24.4], [70, 30], [84, 28.3]] },
  { from: 'Saudi Arabia', to: 'India', pts: [[45, 24], [62, 22], [77, 21]] },
];
export const sendU = (c, k) => frac(2 * runU(c) + k / SENDS.length);
export const effRise = c => arc(runU(c), 0.0, 0.12, 0.95);
