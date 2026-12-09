export const FORMULA_GROUPS = [
  {
    id: "dc",
    title: "Egyenáramú hálózatok (képletek2)",
    items: [
      {
        name: "Áram, Ohm törvénye és vezetőképesség",
        formula: "I = \\frac{Q}{t}, \\quad R = \\frac{U}{I}, \\quad G = \\frac{I}{U} = \\frac{1}{R}",
        meaning: "Az $I$ áramerősség az egységnyi idő alatt átfolyó töltés ($\\text{C/s} = \\text{A}$). Az $R = U/I$ arány megmutatja, mekkora feszültség kell $1\\text{ A}$ áram átpréseléséhez.",
        formulaSheetUse: "Ha az áram $I = 0$ egy ellenálláson, a képlet szerint $U = I\\cdot R = 0\\text{ V}$! Párhuzamos ágaknál $R$ helyett $G = 1/R$ adódik össze ($G_e = G_1 + G_2$).",
        unitCheck: "$[I]=\\text{A},\\; [U]=\\text{V},\\; [R]=\\Omega=\\text{V/A},\\; [G]=\\text{S}=1/\\Omega$"
      },
      {
        name: "Eredő ellenállás (soros és párhuzamos)",
        formula: "\\text{Soros: } R_e = R_1 + R_2 \\qquad \\text{Párhuzamos: } R_e = \\frac{R_1 \\cdot R_2}{R_1 + R_2}",
        meaning: "Soros ágban ugyanaz az $I$ áram megy végig mindkét elemen, ezért a feszültségek (és így az $R$-ek) adódnak össze. Párhuzamosan az $U$ közös, az áramok (így az $1/R$ vezetőképességek) adódnak össze.",
        formulaSheetUse: "Mindig bontsd a hálózatot belülről kifelé! Két egyforma $R$ párhuzamosan pont $R/2$; ha két különböző $R$ párhuzamos, $R_e$ MINDIG kisebb a kisebbik ellenállásnál is.",
        unitCheck: "Csak azonos egységben (mind $\\Omega$ vagy mind $\\text{k}\\Omega$) helyettesíts!"
      },
      {
        name: "Elektromos teljesítmény és hatásfok",
        formula: "P = \\frac{W}{t} = U \\cdot I = I^2 R = \\frac{U^2}{R}, \\qquad \\eta = \\frac{P_{\\text{hasznos}}}{P_{\\text{összes}}}",
        meaning: "A $W = U\\cdot Q$ munkából és $Q = I\\cdot t$-ből adódik $P = U\\cdot I$. Ohm törvényét ($U = I\\cdot R$) behelyettesítve kapjuk az áramos $I^2 R$ és feszültséges $U^2/R$ alakokat.",
        formulaSheetUse: "Adott ellenálláson a disszipált teljesítmény $I^2$-tel arányos! Soros LED előtét-ellenállásnál $P_R = I^2 R$, hasznos teljesítmény $P_{\\text{LED}} = U_{\\text{LED}} I$, így $\\eta = U_{\\text{LED}}/U_{\\text{összes}}$.",
        unitCheck: "$[P] = \\text{W} = \\text{V}\\cdot\\text{A} = \\text{J/s}$; $\\eta$ dimenziótlan ($0\\text{–}100\\%$)"
      }
    ]
  },
  {
    id: "ac",
    title: "Váltakozó áram és RLC körök (képletek2)",
    items: [
      {
        name: "Ellenállás, kapacitás és induktivitás differenciális kapcsolata",
        formula: "u(t) = R\\,i(t), \\qquad i(t) = C\\,\\frac{du(t)}{dt}, \\qquad u(t) = L\\,\\frac{di(t)}{dt}",
        meaning: "Az ellenállás azonnali arányosságot ad; a kondenzátor árama a feszültség változási sebességével arányos; a tekercs feszültsége az áram változását akadályozza.",
        formulaSheetUse: "Szinuszos $u(t) = U_0 \\sin(\\omega t)$ behelyettesítésével a deriválás behozza az $\\omega = 2\\pi f$ szorzót és a $90^\\circ$-os fáziseltolódást!",
        unitCheck: "$[C] = \\text{F} = \\text{C/V},\\; [L] = \\text{H} = \\text{V}\\cdot\\text{s/A}$"
      },
      {
        name: "Kapacitív és induktív reaktancia",
        formula: "X_C = -\\frac{1}{\\omega C}, \\qquad X_L = \\omega L, \\qquad |Z| = \\sqrt{R^2 + (X_L - |X_C|)^2}",
        meaning: "A kondenzátor reaktanciája fordítottan arányos a frekvenciával (DC-n $\\omega=0 \\to$ szakadás, nagy $f$-en rövidzár). A tekercs reaktanciája egyenesen arányos $\\omega$-val. A mínusz jel a $-90^\\circ$-os fázistolást jelzi.",
        formulaSheetUse: "Fázisszög: $\\tan(\\varphi) = \\frac{X_L - |X_C|}{R}$, vagy $\\cos(\\varphi) = \\frac{R}{|Z|}$.",
        unitCheck: "$[X_C] = [X_L] = [Z] = \\Omega$"
      },
      {
        name: "Thomson-képlet (rezonancia)",
        formula: "\\omega_0 = \\frac{1}{\\sqrt{LC}}, \\qquad f_0 = \\frac{1}{2\\pi\\sqrt{LC}}",
        meaning: "Rezonancián a tekercs és a kondenzátor reaktanciája pont kiegyenlíti egymást ($\\omega_0 L = \\frac{1}{\\omega_0 C}$), így az imaginárius tag kiesik.",
        formulaSheetUse: "Rezonancián soros RLC körben az eredő impedancia NEM nulla, hanem minimális: $|Z|_{\\min} = R$!",
        unitCheck: "$\\omega_0$ egysége $\\text{rad/s}$; $f_0 = \\omega_0/(2\\pi)$ egysége $\\text{Hz}$"
      }
    ]
  },
  {
    id: "mag",
    title: "Mágneses tér és Lorentz-erő (képletek2)",
    items: [
      {
        name: "Egyenes vezető és áramhurok mágneses tere",
        formula: "\\text{Egyenes vezető: } B = \\frac{\\mu_0 I}{2\\pi r} \\qquad \\text{Áramhurok közepén: } B = \\frac{\\mu_0 I}{2R}",
        meaning: "Az Ampère-törvényből ($\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0 I$) szimmetria miatt a $2\\pi r$ kerület adja a $2\\pi r$ nevezőt. Körhurok középpontjában a $\\pi$ kiesik, csak $2R$ marad.",
        formulaSheetUse: "Ha egy $l$ hosszúságú drótból hajlítanak körhurkot, először $2\\pi R = l$-ből számold ki $R$-et, majd helyettesítsd be a $\\frac{\\mu_0 I}{2R}$ képletbe!",
        unitCheck: "$\\mu_0 = 4\\pi\\cdot 10^{-7}\\;\\text{N/A}^2$; $[B] = \\text{T}$"
      },
      {
        name: "Lorentz-erő töltésre és áramjárta vezetőre",
        formula: "\\vec{F} = q(\\vec{v} \\times \\vec{B}), \\quad F = q v B \\sin(\\alpha), \\qquad F_{\\text{vezető}} = B I l \\sin(\\alpha)",
        meaning: "A vektoriális szorzat miatt az erő merőleges a sebességre és a mágneses térre is; párhuzamos állásnál ($\\alpha = 0^\\circ$) az erő nulla.",
        formulaSheetUse: "Körpálya: $qvB = \\frac{mv^2}{r} \\implies r = \\frac{mv}{qB}$. Párhuzamos vezetők: $\\frac{F}{l} = \\frac{\\mu_0 I_1 I_2}{2\\pi d}$.",
        unitCheck: "$[F] = \\text{N}$; $\\alpha$ mindig a $\\vec{v}$ (vagy $l$) és $\\vec{B}$ közti szög!"
      }
    ]
  },
  {
    id: "opt",
    title: "Optika és fénytan (képletek2)",
    items: [
      {
        name: "Hullámhossz, törésmutató és Snellius–Descartes-törvény",
        formula: "\\lambda = \\frac{c}{f}, \\quad n = \\frac{c}{v} = \\frac{\\lambda_0}{\\lambda_1}, \\qquad \\frac{n_2}{n_1} = \\frac{\\lambda_1}{\\lambda_2} = \\frac{v_1}{v_2} = \\frac{\\sin\\alpha}{\\sin\\beta}",
        meaning: "Közegváltáskor a fény $f$ frekvenciája VÁLTOZATLAN! Sűrűbb közegben ($n>1$) $v = c/n$ és $\\lambda_1 = \\lambda_0/n$ csökken, a sugár a merőlegeshez törik.",
        formulaSheetUse: "Teljes visszaverődéshez ($n_1 > n_2$): $\\sin\\alpha_h = n_2/n_1$. Kék fényre $n$ nagyobb, ezért $f$ rövidebb.",
        unitCheck: "$c \\approx 3\\cdot 10^8\\;\\text{m/s}$"
      },
      {
        name: "Lencsekészítők képlete és leképezési törvény",
        formula: "\\frac{1}{f} = (n - 1)\\left(\\frac{1}{R_1} + \\frac{1}{R_2}\\right), \\qquad \\frac{1}{f} = \\frac{1}{t} + \\frac{1}{k}, \\qquad N = -\\frac{k}{t}",
        meaning: "A lencsekészítők képlete a lencse anyagából és görbületéből adja $f$-et (sík $R=\\infty \\implies 1/R=0$). A leképezési törvény összeköti $t$-t és $k$-t.",
        formulaSheetUse: "$k > 0$: valódi, fordított kép (ernyőn felfogható); $k < 0$: virtuális, egyenes kép (ernyőre NEM vetíthető, de szemmel látható!).",
        unitCheck: "Ha $t, k, R$ cm-ben van, $f$ is cm-ben adódik"
      },
      {
        name: "Két lencse, vastag lencse és fotonenergia",
        formula: "\\frac{1}{f} = \\frac{1}{f_1} + \\frac{1}{f_2} - \\frac{d}{f_1 f_2}, \\quad \\text{Vastag: } -\\frac{d}{n f_1 f_2}, \\qquad E_f = h f = \\frac{hc}{\\lambda}",
        meaning: "Két $d$ távolságra lévő vékony lencse vagy egy $d$ vastagságú lencse eredő fókusztávolsága. A fotonenergia közvetlenül kapcsolja az optikát a LED nyitófeszültségéhez.",
        formulaSheetUse: "Mivel $h = 4{,}1357\\cdot 10^{-15}\\;\\text{eV}\\cdot\\text{s}$ van a képletlapon, $E_f$ rögtön $\\text{eV}$-ban jön ki ($E_f\\,[\\text{eV}] \\approx 1240 / \\lambda\\,[\\text{nm}]$)!",
        unitCheck: "$1\\;\\text{eV} = 1{,}602\\cdot 10^{-19}\\;\\text{J}$"
      }
    ]
  },
  {
    id: "semi",
    title: "Félvezetők (képletek2)",
    items: [
      {
        name: "Ideális dióda egyenlete (Shockley)",
        formula: "I_d = I_0 \\left(e^{\\frac{q U_d}{k_B T}} - 1\\right)",
        meaning: "PN-átmeneten a nyitóirányú $U_d$ csökkenti a potenciálgátat, így $I_d$ exponenciálisan nő. Záróirányban ($U_d < 0$) marad $I_d \\approx -I_0$.",
        formulaSheetUse: "$U_d$ meghatározása: $U_d = \\frac{k_B T}{q} \\ln\\left(\\frac{I_d}{I_0} + 1\\right)$. Szobahőn ($300\\text{ K}$): $\\frac{k_B T}{q} \\approx 25{,}85\\text{ mV}$.",
        unitCheck: "$T$ mindig Kelvinben! $q = 1{,}602\\cdot 10^{-19}\\;\\text{C}$, $k_B = 1{,}380649\\cdot 10^{-23}\\;\\text{J/K}$"
      }
    ]
  },
  {
    id: "mech_es",
    title: "Alapozó képletek a képletlapról (Mechanika & Elektrosztatika)",
    items: [
      {
        name: "Kinematika, dinamika, körmozgás és energia",
        formula: "F = m a, \\quad a_{cp} = \\frac{v^2}{r} = \\omega^2 r, \\quad \\omega = 2\\pi f, \\quad W = F\\Delta s, \\quad E_{\\text{kin}} = \\frac{1}{2}mv^2",
        meaning: "A 2. ZH-n a körmozgás $a_{cp} = v^2/r$ tagja adja az elektron ciklotronpályáját ($q v B = m v^2 / r$), $\\omega = 2\\pi f$ pedig a váltakozó áram és forgó keret alapja.",
        formulaSheetUse: "Használd közvetlenül a körpálya sugaránál és a szinuszos körfrekvencia átszámításánál.",
        unitCheck: "$[F] = \\text{N},\\; [W] = \\text{J},\\; [\\omega] = \\text{rad/s}$"
      },
      {
        name: "Elektrosztatika és kondenzátor",
        formula: "F = k\\frac{Q_1 Q_2}{r^2}, \\quad C = \\frac{Q}{U} = \\varepsilon_r \\varepsilon_0 \\frac{A}{d}, \\quad E_C = \\frac{1}{2}QU = \\frac{1}{2}CU^2",
        meaning: "A síkkondenzátor kapacitása és tárolt energiája. Állandósult egyenáramon $C$ szakadásként viselkedik, soros $C_1, C_2$ esetén $Q$ közös, tehát $U_1/U_2 = C_2/C_1$.",
        formulaSheetUse: "DC hálózatban két soros kondenzátor osztójánál a kisebb kapacitásra jut a nagyobb feszültség.",
        unitCheck: "$\\varepsilon_0 = 8{,}854\\cdot 10^{-12}\\;\\text{F/m},\\; k = 8{,}988\\cdot 10^9\\;\\text{Nm}^2/\\text{C}^2$"
      }
    ]
  },
  {
    id: "const",
    title: "Fizikai állandók (képletek2 pontos értékei)",
    items: [
      { name: "Elemi töltés & Elektron tömeg", formula: "e = 1{,}602 \\cdot 10^{-19}\\;\\text{C}, \\qquad m_e = 9{,}109 \\cdot 10^{-31}\\;\\text{kg}", meaning: "Alaprészecske töltés és tömeg.", formulaSheetUse: "Shockley-egyenlet, ciklotron sugár", unitCheck: "C és kg" },
      { name: "Fénysebesség, Planck & Boltzmann állandó", formula: "c = 2{,}99792458 \\cdot 10^8\\;\\text{m/s}, \\quad h = 4{,}1357 \\cdot 10^{-15}\\;\\text{eV}\\cdot\\text{s}, \\quad k_B = 1{,}380649 \\cdot 10^{-23}\\;\\text{J/K}", meaning: "Optika, LED és termikus energia állandói.", formulaSheetUse: "$E_f = hc/\\lambda$ azonnal eV-ban", unitCheck: "m/s, eV·s, J/K" },
      { name: "Vákuum permittivitás, permeabilitás, Coulomb & Gravitációs állandó", formula: "\\varepsilon_0 = 8{,}854\\cdot 10^{-12}\\;\\frac{\\text{F}}{\\text{m}}, \\quad \\mu_0 = 4\\pi\\cdot 10^{-7}\\;\\frac{\\text{N}}{\\text{A}^2}, \\quad k = 8{,}988\\cdot 10^9\\;\\frac{\\text{Nm}^2}{\\text{C}^2}, \\quad \\gamma = 6{,}674\\cdot 10^{-11}\\;\\frac{\\text{m}^3}{\\text{kg}\\,\\text{s}^2}", meaning: "Elektromos, mágneses és gravitációs alapállandók.", formulaSheetUse: "$c = 1/\\sqrt{\\mu_0\\varepsilon_0}$", unitCheck: "SI egységek" }
    ]
  }
];
