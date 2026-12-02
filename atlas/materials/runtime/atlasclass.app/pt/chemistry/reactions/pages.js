// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const { ch } = M;
const sf = (x, n = 3) => +x.toPrecision(n) === Math.round(+x.toPrecision(n)) && Math.abs(x) >= 10 ** (n - 1) ? x.toFixed(0) : x.toPrecision(n);   // n significant figures
const m = f => M.molar(f).toFixed(2);
const S = M.STO, T = M.TITR, G = M.GAS;

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Reações químicas", sub: "equações e estequiometria",
    body: `
      <p class="lede">Em uma reação química, ligações se rompem e novas ligações se formam, de modo que os átomos acabam em novas substâncias. Nenhum átomo é criado ou destruído: os mesmos átomos apenas se reagrupam.</p>
      <p>Na caixa, moléculas de nitrogênio e hidrogênio se tornam amônia. A equação balanceada, ${ch("N2 + 3H2 -> 2NH3")}, diz que um N<sub>2</sub> reage com três H<sub>2</sub> para formar dois NH<sub>3</sub>. A caixa começa com ${M.LIMIT.n2} N<sub>2</sub> e ${M.LIMIT.h2} H<sub>2</sub>. O hidrogênio acaba depois que ${M.LIMIT_NH3} NH<sub>3</sub> se formam, e sobram ${M.LIMIT_N2_LEFT} N<sub>2</sub> sem nada com que reagir.</p>
      <p>Este capítulo distingue mudanças químicas de físicas, escreve as reações como os íons que de fato reagem e interpreta diagramas de partículas. Usa os coeficientes de uma equação para calcular quantidades, em gramas, em litros de gás e em titulações. Termina com os três tipos de reação do exame AP: precipitação, ácido-base (um próton se move) e redox (elétrons se movem).</p>`,
    cam: { target: [ST.limit, 0.2, 0], az: 22, el: 12, dist: 27 }, lit: 'excess', look: {}, scene: 'limit',
    fig: "Nitrogênio e hidrogênio formam amônia",
  },
  {
    kicker: '4.1', title: "Evidências de uma reação", sub: "uma nova substância, ou a mesma alterada",
    body: `
      <p class="lede">Uma <b>mudança física</b> altera a forma de uma substância, como o estado, o formato ou o tamanho, mas não a sua identidade. Uma <b>mudança química</b> produz novas substâncias com novas propriedades.</p>
      <p>No béquer da esquerda, o gelo derrete. A água líquida ainda é H<sub>2</sub>O, e congelá-la devolve o gelo. No béquer da direita, a fita de magnésio borbulha no ácido clorídrico e vai desaparecendo aos poucos. As bolhas são de hidrogênio, um gás que não estava lá antes: ${ch('Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)')}.</p>
      <p>Sinais de que uma reação pode ter acontecido são um gás, um sólido se formando a partir de duas soluções (um <b>precipitado</b>), mudança de cor, luz ou mudança de temperatura. Cada sinal também tem um semelhante físico, então nenhuma observação isolada prova uma reação. A prova é uma nova substância.</p>
      <table class="data">
        <tr><th>observação</th><th>uma mudança química</th><th>um semelhante físico</th></tr>
        <tr><td>forma-se um gás</td><td>Mg em ácido produz H<sub>2</sub></td><td>a água ferve</td></tr>
        <tr><td>forma-se um sólido</td><td>Ag<sup>+</sup> + Cl<sup>−</sup> produzem AgCl</td><td>o sal cristaliza quando a água evapora</td></tr>
        <tr><td>a temperatura muda</td><td>o metano queima</td><td>o vapor condensa e aquece o ambiente ao redor</td></tr>
        <tr><td>a cor muda</td><td>o Cu<sup>2+</sup> azul desbota quando o zinco reage com ele</td><td>o iodo sólido cinza sublima em vapor violeta</td></tr>
      </table>`,
    cam: { target: [ST.evid, 0.2, 0], az: 14, el: 10, dist: 19 }, lit: 'mg', look: {}, scene: 'evid',
    fig: "Fusão e efervescência",
  },
  {
    kicker: '4.2', title: "Equações iônicas líquidas", sub: "apenas os íons que reagem",
    body: `
      <p class="lede">Muitas reações acontecem entre íons na água. Uma equação iônica simplificada mostra apenas os íons que mudam.</p>
      <p>Misturar soluções de nitrato de prata e cloreto de sódio produz um sólido branco. A <b>equação molecular</b> escreve cada composto por inteiro:</p>
      <div class="eq">${ch("AgNO3(aq) + NaCl(aq) -> AgCl(s) + NaNO3(aq)")}</div>
      <p>Compostos iônicos solúveis, ácidos fortes e bases fortes são <b>eletrólitos fortes</b>: na água, existem como íons separados. A <b>equação iônica completa</b> os escreve assim:</p>
      <div class="eq">${ch("Ag^+(aq) + NO3^-(aq) + Na^+(aq) + Cl^-(aq) -> AgCl(s) + Na^+(aq) + NO3^-(aq)")}</div>
      <p>Na<sup>+</sup> e NO<sub>3</sub><sup>−</sup> aparecem sem alteração dos dois lados. Esses <b>íons espectadores</b> se cancelam, o que deixa a <b>equação iônica simplificada</b>:</p>
      <div class="eq">${ch("Ag^+(aq) + Cl^-(aq) -> AgCl(s)")}</div>
      <p>Na figura, o Ag<sup>+</sup> vermelho e o Cl<sup>−</sup> cor de tinta se juntam e se depositam como uma rede cristalina. O Na<sup>+</sup> azul e o NO<sub>3</sub><sup>−</sup> cor de papel continuam à deriva.</p>
      <p>Mantenha como fórmulas inteiras tudo o que não é eletrólito forte em solução: sólidos, líquidos, gases e ácidos e bases fracos. Para o ácido acético com hidróxido de sódio, a equação iônica simplificada é ${ch("CH3COOH(aq) + OH^-(aq) -> CH3COO^-(aq) + H2O(l)")}. Todos os sais de Na<sup>+</sup>, K<sup>+</sup>, NH<sub>4</sub><sup>+</sup> e NO<sub>3</sub><sup>−</sup> são solúveis; a prova fornece qualquer outra solubilidade de que você precisar. Uma equação iônica simplificada deve estar balanceada em átomos e em carga.</p>`,
    cam: { target: [ST.ionic, 0.1, 0], az: 12, el: 12, dist: 20 }, lit: 'precip', look: {}, scene: 'ionic',
    fig: "Forma-se um precipitado; os íons espectadores ficam à deriva",
  },
  {
    kicker: '4.3', title: "Representações de reações", sub: "diagramas de partículas e equações balanceadas",
    body: `
      <p class="lede">Uma equação balanceada e um diagrama de partículas mostram a mesma coisa: quais partículas reagem, em que proporção, e que todos os átomos continuam lá depois.</p>
      <p>O monóxido de carbono queima: ${ch("2CO(g) + O2(g) -> 2CO2(g)")}. Os coeficientes são uma proporção de partículas, 2 : 1 : 2, então a caixa contém ${M.MIX.co} CO e ${M.MIX.o2} O<sub>2</sub> e produz ${M.MIX_CO2} CO<sub>2</sub>. Cada O<sub>2</sub> se divide, e seus dois átomos vão para duas moléculas diferentes de CO<sub>2</sub>.</p>
      <table class="data">
        <tr><th></th><th>átomos de C</th><th>átomos de O</th></tr>
        <tr><td>antes: ${M.MIX.co} CO + ${M.MIX.o2} O<sub>2</sub></td><td>${M.MIX.co}</td><td>${M.MIX.co + 2 * M.MIX.o2}</td></tr>
        <tr><td>depois: ${M.MIX_CO2} CO<sub>2</sub></td><td>${M.MIX_CO2}</td><td>${2 * M.MIX_CO2}</td></tr>
      </table>
      <p>Como os átomos se conservam, a massa também se conserva. ${M.MIX.co} mol de CO e ${M.MIX.o2} mol de O<sub>2</sub> têm massa ${M.MIX.co} × ${m('CO')} + ${M.MIX.o2} × ${m('O2')} = ${M.MIX_MASS.before.toFixed(2)} g. ${M.MIX_CO2} mol de CO<sub>2</sub> tem massa ${M.MIX_CO2} × ${m('CO2')} = ${M.MIX_MASS.after.toFixed(2)} g.</p>
      <p>Para balancear uma equação, mude apenas os coeficientes e use os menores números inteiros possíveis. Mudar um índice muda a substância: CO<sub>2</sub> não é CO. Em um diagrama de partículas, desenhe os produtos com os mesmos átomos e inclua qualquer reagente que sobrar.</p>`,
    cam: { target: [ST.mix, 0.2, 0], az: 18, el: 12, dist: 22 }, lit: 'o2', look: {}, scene: 'mix',
    fig: "2CO + O₂ → 2CO₂, átomo por átomo",
  },
  {
    kicker: '4.4', title: "Transformações físicas e químicas", sub: "atrações entre partículas ou ligações dentro delas",
    body: `
      <p class="lede">No nível das partículas, um <b>processo químico</b> rompe e forma ligações químicas. Um <b>processo físico</b>, como uma mudança de fase, muda apenas as atrações entre as partículas.</p>
      <p>À esquerda, a água ferve. Cada molécula de H<sub>2</sub>O sai do líquido inteira: as ligações de hidrogênio entre as moléculas são vencidas, e todas as ligações O–H permanecem. À direita, a água se decompõe, ${ch("2H2O -> 2H2 + O2")}. As ligações O–H se rompem, e se formam ligações H–H e O=O.</p>
      <p>As energias mostram a diferença. Vaporizar um mol de água exige ${M.PHASE_E.vap} kJ. Romper as duas ligações O–H em um mol de moléculas de água exige cerca de 2 × ${M.PHASE_E.OH} = ${2 * M.PHASE_E.OH} kJ, mais de vinte vezes mais. As ligações dentro de uma molécula são muito mais fortes que as atrações entre moléculas.</p>
      <p>Alguns processos não são tão claros. Quando o NaCl se dissolve, as ligações iônicas entre Na<sup>+</sup> e Cl<sup>−</sup> se rompem e se formam novas atrações íon–dipolo com a água. Você poderia argumentar que é uma mudança física, porque evaporar a água devolve o NaCl, ou química, porque ligações se rompem. Uma boa resposta apresenta o argumento, não só o rótulo.</p>`,
    cam: { target: [ST.phase, 0.2, 0], az: 6, el: 10, dist: 31 }, lit: 'split', look: {}, scene: 'phase',
    fig: "Ebulição e decomposição da água",
  },
  {
    kicker: '4.5', title: "Estequiometria", sub: "quantidades a partir das proporções em mols",
    body: `
      <p class="lede">Os coeficientes de uma equação balanceada são razões molares. Para achar uma quantidade a partir de outra, passe pelos mols: massa → mols → razão → mols → massa.</p>
      <p><b>Reagente limitante.</b> ${S.mN2.toFixed(1)} g de N<sub>2</sub> e ${S.mH2.toFixed(2)} g de H<sub>2</sub> reagem: ${ch("N2 + 3H2 -> 2NH3")}.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n_{\text{N}_2} &= \frac{${S.mN2.toFixed(1)}\ \text{g}}{${m('N2')}\ \text{g/mol}} = ${M.STO_n.N2.toFixed(3)}\ \text{mol} \\ n_{\text{H}_2} &= \frac{${S.mH2.toFixed(2)}\ \text{g}}{${m('H2')}\ \text{g/mol}} = ${M.STO_n.H2.toFixed(3)}\ \text{mol}\end{aligned}`)}</div>
      <p>O N<sub>2</sub> precisaria de 3 × ${M.STO_n.N2.toFixed(3)} = ${M.STO_need.toFixed(3)} mol de H<sub>2</sub>, e há apenas ${M.STO_n.H2.toFixed(3)} mol. O H<sub>2</sub> é o <b>reagente limitante</b>: acaba primeiro e define quanto produto se forma. O N<sub>2</sub> está em <b>excesso</b>, como a molécula que sobra na caixa.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n_{\text{NH}_3} &= ${M.STO_n.H2.toFixed(3)} \times \tfrac{2}{3} = ${M.STO_nNH3.toFixed(3)}\ \text{mol} \\ m_{\text{NH}_3} &= ${M.STO_nNH3.toFixed(3)} \times ${m('NH3')} = ${M.STO_mNH3.toFixed(1)}\ \text{g}\end{aligned}`)}</div>
      <p>${M.STO_mNH3.toFixed(1)} g é o <b>rendimento teórico</b>. Se ${S.actual.toFixed(1)} g são realmente coletados, o <b>rendimento percentual</b> é ${S.actual.toFixed(1)}/${M.STO_mNH3.toFixed(1)} × 100 = ${M.STO_pct.toFixed(1)}%. Sobra: ${M.STO_left.toFixed(1)} g de N<sub>2</sub>.</p>
      <p><b>Com um gás.</b> Os ${G.mMg} g de Mg da página 4.1 correspondem a ${M.GAS_nH2.toFixed(4)} mol e produzem ${M.GAS_nH2.toFixed(4)} mol de H<sub>2</sub> (1 : 1). A ${G.T} K e ${G.P.toFixed(2)} atm, ${tex.inline(String.raw`V = nRT/P = ${sf(M.GAS_V)}\ \text{L}`)}. Para soluções, mols = molaridade × volume em litros.</p>`,
    cam: { target: [ST.limit, 0.2, 0], az: -12, el: 8, dist: 22 }, lit: 'excess', look: {}, scene: 'limit',
    fig: "O hidrogênio acaba primeiro",
  },
  {
    kicker: '4.6', title: "Introdução à titulação", sub: "determinando uma concentração",
    body: `
      <p class="lede">Uma <b>titulação</b> determina a quantidade de uma substância, o <b>analito</b>, adicionando uma solução de concentração conhecida, o <b>titulante</b>, até que ela tenha reagido exatamente.</p>
      <p>A bureta contém NaOH ${T.cB.toFixed(3)} M. O frasco contém ${T.Va.toFixed(2)} mL de HCl de concentração desconhecida, com algumas gotas do indicador fenolftaleína. Cada gota de base neutraliza um pouco de ácido: ${ch("H^+(aq) + OH^-(aq) -> H2O(l)")}.</p>
      <p>O <b>ponto de equivalência</b> é atingido quando os mols de OH<sup>−</sup> adicionados igualam os mols de H<sup>+</sup> que estavam no frasco. O indicador fica rosa no <b>ponto final</b>, que um bom indicador coloca bem perto do ponto de equivalência. Aqui, o ponto final ocorreu em ${T.Veq.toFixed(2)} mL:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n_{\text{OH}^-} &= ${T.cB.toFixed(3)}\ \text{M} \times ${(T.Veq / 1000).toFixed(5)}\ \text{L} \\ &= ${(M.TITR_n / 1000).toFixed(5)}\ \text{mol} \\ [\text{HCl}] &= \frac{${(M.TITR_n / 1000).toFixed(5)}\ \text{mol}}{${(T.Va / 1000).toFixed(5)}\ \text{L}} = ${M.TITR_cA.toFixed(4)}\ \text{M}\end{aligned}`)}</div>
      <p>O gráfico mostra os mols. O ácido restante (cor de tinta) cai em linha reta até zero em ${T.Veq.toFixed(2)} mL. Depois disso, o OH<sup>−</sup> em excesso (azul) se acumula sem nada com que reagir.</p>
      <p>Atenção à proporção. Um ácido diprótico como o H<sub>2</sub>SO<sub>4</sub> precisa de dois OH<sup>−</sup> para cada molécula de ácido.</p>`,
    cam: { target: [ST.titr - 0.1, 1.4, 0], az: 6, el: 6, dist: 32 }, lit: 'flask', look: {}, scene: 'titr',
    fig: "NaOH em HCl, até o ponto final",
  },
  {
    kicker: '4.7', title: "Tipos de reações químicas", sub: "precipitação, ácido–base, oxirredução",
    body: `
      <p class="lede">O AP Chemistry classifica as reações pelo que é transferido ou formado: um sólido insolúvel, um próton ou elétrons.</p>
      <table class="data">
        <tr><th>tipo</th><th>o que acontece</th><th>exemplo</th></tr>
        <tr><td>precipitação</td><td>íons em solução se combinam em um sólido insolúvel</td><td>${ch("Ag^+ + Cl^- -> AgCl(s)")}</td></tr>
        <tr><td>ácido–base</td><td>um próton, H<sup>+</sup>, passa de um ácido para uma base</td><td>${ch("HCl + NH3 -> NH4^+ + Cl^-")}</td></tr>
        <tr><td>oxirredução</td><td>elétrons se movem; os números de oxidação mudam</td><td>${ch("Zn + Cu^2+ -> Zn^2+ + Cu")}</td></tr>
      </table>
      <p>A figura queima metano: ${ch("CH4 + 2O2 -> CO2 + 2H2O")}. A <b>combustão</b> é uma reação de oxirredução. O carbono vai de −4 no CH<sub>4</sub> a +4 no CO<sub>2</sub>, então é oxidado. O oxigênio vai de 0 no O<sub>2</sub> a −2, então é reduzido.</p>
      <p>Alguns testes rápidos ajudam. Se um elemento aparece livre de um lado e em um composto do outro, a reação é de oxirredução. Se um sólido se forma a partir de duas soluções e nenhum número de oxidação muda, é uma precipitação. Se o H<sup>+</sup> se move, como quando um ácido encontra um hidróxido, um carbonato ou a amônia, é ácido–base.</p>`,
    cam: { target: [ST.types, 0.2, 0], az: 20, el: 12, dist: 22 }, lit: 'oxy', look: {}, scene: 'types',
    fig: "O metano queima: uma reação de oxirredução",
  },
  {
    kicker: '4.8', title: "Introdução às reações ácido–base", sub: "Brønsted–Lowry: um próton muda de mãos",
    body: `
      <p class="lede">Um <b>ácido de Brønsted–Lowry</b> doa um próton (H<sup>+</sup>). Uma <b>base de Brønsted–Lowry</b> aceita um próton, usando um par de elétrons isolado.</p>
      <p>Amônia em água:</p>
      <div class="eq">${ch("NH3(aq) + H2O(l) <=> NH4^+(aq) + OH^-(aq)")}</div>
      <p>A água doa um próton à amônia, então a água é o ácido e a amônia é a base. O par isolado do nitrogênio (o lóbulo azul) se torna a nova ligação N–H. A reação inversa também é uma transferência de próton: NH<sub>4</sub><sup>+</sup> devolve o próton ao OH<sup>−</sup>. A seta de dupla via mostra que os dois sentidos ocorrem e, de fato, a maior parte da amônia permanece como NH<sub>3</sub>.</p>
      <p>Um ácido e a base em que ele se transforma ao perder H<sup>+</sup> formam um <b>par ácido–base conjugado</b>; eles diferem exatamente por um H<sup>+</sup>. Aqui, os pares são H<sub>2</sub>O/OH<sup>−</sup> e NH<sub>4</sub><sup>+</sup>/NH<sub>3</sub>.</p>
      <p>A água também pode atuar como base. Com HCl, a água aceita o próton: ${ch('HCl(aq) + H2O(l) -> H3O^+(aq) + Cl^-(aq)')}. Uma espécie que pode doar ou aceitar um próton, como H<sub>2</sub>O ou HCO<sub>3</sub><sup>−</sup>, é <b>anfótera</b>. Na água, “H<sup>+</sup>” significa H<sub>3</sub>O<sup>+</sup>.</p>`,
    cam: { target: [ST.proton - 0.2, 0.2, 0], az: 10, el: 10, dist: 17 }, lit: 'proton', look: {}, scene: 'proton',
    fig: "Um próton muda de mãos",
  },
  {
    kicker: '4.9', title: "Reações de oxirredução (redox)", sub: "elétrons mudam de mãos",
    body: `
      <p class="lede">A <b>oxidação</b> é a perda de elétrons. A <b>redução</b> é o ganho de elétrons. Elas sempre ocorrem juntas, e cada elétron perdido por uma espécie é ganho por outra.</p>
      <p>Uma lâmina de zinco em solução azul de sulfato de cobre(II). Cada átomo de zinco na superfície cede dois elétrons a um íon Cu<sup>2+</sup>. O zinco sai como Zn<sup>2+</sup>, e o cobre metálico (tinta na figura) fica na lâmina:</p>
      <div class="eq">${ch("Zn(s) -> Zn^2+(aq) + 2e^-")}&emsp;oxidação<br>${ch("Cu^2+(aq) + 2e^- -> Cu(s)")}&emsp;redução</div>
      <p>Cu<sup>2+</sup> é o <b>agente oxidante</b>: ele recebe os elétrons e é reduzido. Zn é o <b>agente redutor</b>: ele doa os elétrons e é oxidado.</p>
      <p>Os <b>números de oxidação</b> acompanham os elétrons. São uma contabilidade, não cargas reais. Um elemento não combinado tem 0, e um íon monoatômico tem o valor da sua carga. Nos compostos, F é −1, H é +1 com ametais e O geralmente é −2. Os números somam a carga da espécie. Em MnO<sub>4</sub><sup>−</sup>: Mn + 4(−2) = −1, então Mn é +7. A oxidação aumenta o número de oxidação; a redução o diminui.</p>
      <p><b>Balanceamento em meio ácido.</b> Balanceie cada semirreação quanto aos átomos; depois adicione H<sub>2</sub>O para balancear O, H<sup>+</sup> para balancear H e elétrons para balancear a carga. Em seguida, multiplique as semirreações para que os elétrons se cancelem. O Mn vai de +7 a +2 e recebe ${M.MNO4.e} e<sup>−</sup>; cada Fe<sup>2+</sup> doa um, então são necessários ${M.MNO4.Fe}:</p>
      <div class="eq">${ch(`MnO4^- + ${M.MNO4.H}H^+ + ${M.MNO4.Fe}Fe^2+ -> Mn^2+ + ${M.MNO4.Fe}Fe^3+ + ${M.MNO4.W}H2O`)}</div>`,
    cam: { target: [ST.redox + 0.6, 0.0, 0], az: 16, el: 10, dist: 23 }, lit: 'electrons', look: {}, scene: 'redox',
    fig: "O zinco doa elétrons ao cobre(II)",
  },
];

const P = x => `${Math.round(100 * x)}%`;
export const PLATES = {
  ice: { text: "Um cubo de gelo derretendo na água. As moléculas continuam sendo H₂O; só o arranjo muda, de uma rede rígida para um líquido. O congelamento inverte o processo: uma transformação física.", facts: s => [['melted', P(M.evid(s.c))], ['substance', "H₂O antes e depois"]] },
  mg: { text: "Uma fita de magnésio em ácido clorídrico. O metal desaparece porque os átomos de Mg se tornam íons Mg²⁺ em solução, uma nova substância: uma transformação química (e uma reação redox).", facts: s => [['reacted', P(M.evid(s.c))], ["H₂ liberado", `${(1000 * M.GAS_nH2 * M.evid(s.c)).toFixed(1)} mmol de ${(1000 * M.GAS_nH2).toFixed(1)}`]] },
  bubbles: { text: "Gás hidrogênio, produzido pela reação. A formação de um gás é indício de reação, mas não prova: a água fervendo também borbulha. Aqui, o gás é uma nova substância, H₂.", facts: () => [['gas', 'H₂'], ['from', `${M.GAS.mMg} g de Mg`], ["volume a 298 K, 1 atm", `${M.GAS_V.toFixed(3)} L`]] },
  precip: { text: "Ag⁺ e Cl⁻, os íons que reagem. Eles se encontram e se unem no sólido AgCl, que se deposita. A equação iônica líquida é Ag⁺(aq) + Cl⁻(aq) → AgCl(s).", facts: s => [["unidades de AgCl formadas", `${M.paired(s.c)} of ${M.IONIC.pairs}`]] },
  spect: { text: "Na⁺ e NO₃⁻ são íons espectadores. Estão em solução antes e depois da reação, sem mudar, e por isso se cancelam na equação iônica líquida.", facts: () => [['Na⁺', `${M.IONIC.pairs}, livre o tempo todo`], ['NO₃⁻', `${M.IONIC.pairs}, livre o tempo todo`]] },
  co: { text: "Moléculas de monóxido de carbono. Cada uma mantém seu C e seu O e ganha mais um átomo de O de um O₂.", facts: s => [["CO₂ formado", `${M.formed(s.c, M.MIX_CO2)} of ${M.MIX_CO2}`], ["átomos de C", `${M.MIX.co} antes e depois`]] },
  o2: { text: "Moléculas de oxigênio. Cada O₂ se divide; seus dois átomos se ligam a duas moléculas de CO diferentes. Por isso um O₂ acompanha dois CO na equação.", facts: () => [["átomos de O", `${M.MIX.co + 2 * M.MIX.o2} antes, ${2 * M.MIX_CO2} depois`], ["proporção CO : O₂ : CO₂", '2 : 1 : 2']] },
  boil: { text: "Água fervendo. Moléculas inteiras de H₂O saem do líquido; as ligações de hidrogênio entre elas são vencidas e nenhuma ligação covalente se rompe. Uma transformação física.", facts: s => [["no vapor", `${M.formed(s.c, M.PHASE.boil)} of ${M.PHASE.boil}`], ["ΔH de vaporização", `${M.PHASE_E.vap} kJ/mol`]] },
  split: { text: "Água se decompondo (como na eletrólise). As ligações O–H se rompem e se formam ligações H–H e O=O: novas substâncias, uma transformação química.", facts: s => [["produtos formados", `${M.formed(s.c, 6)} de 6 (4 H₂, 2 O₂)`], ["entalpia de ligação O–H", `${M.PHASE_E.OH} kJ/mol`]] },
  n2: { text: "Nitrogênio que reage. Cada N₂ fornece o N para dois NH₃.", facts: s => { const k = M.formed(s.c, M.LIMIT_NH3); return [["NH₃ formado", `${k} of ${M.LIMIT_NH3}`], ["N₂ consumido", `${k / 2}`]]; } },
  h2: { text: "Hidrogênio, o reagente limitante. Três H₂ para cada N₂ significa que os nove H₂ bastam para apenas três N₂.", facts: s => { const k = M.formed(s.c, M.LIMIT_NH3); return [["H₂ consumido", `${1.5 * k} of ${M.LIMIT.h2}`], ["necessário para todo o N₂", `${3 * M.LIMIT.n2}`]]; } },
  excess: { text: "O reagente em excesso: sobra um N₂ quando o hidrogênio acaba. A quantidade de produto é definida pelo reagente limitante, não por este.", facts: () => [["que sobra", `${M.LIMIT_N2_LEFT} N₂`], ["no exemplo em gramas", `${M.STO_left.toFixed(1)} g de N₂`]] },
  burette: { text: `A bureta fornece o titulante, NaOH a ${M.TITR.cB.toFixed(3)} M, e é lida com precisão de 0.01 mL. O volume usado é a leitura final menos a inicial.`, facts: s => { const v = M.titrV(s.c); return [["NaOH adicionado", `${v.toFixed(2)} mL`], ["OH⁻ adicionado", `${(M.TITR.cB * v).toFixed(3)} mmol`]]; } },
  flask: { text: `O analito: ${M.TITR.Va.toFixed(2)} mL de HCl com fenolftaleína, que é incolor em meio ácido e rosa em meio básico. Ela muda de cor no ponto final.`, facts: s => { const v = M.titrV(s.c); return [["H⁺ restante", `${M.acidLeft(v).toFixed(3)} mmol`], ['colour', v >= M.TITR.Veq ? 'pink' : 'colourless'], ['[HCl]', `${M.TITR_cA.toFixed(4)} M`]]; } },
  titgraph: { text: "Quantidade de matéria em função do volume de base. O ácido diminui 0.100 mmol por mL adicionado e chega a zero no ponto de equivalência; depois dele, o OH⁻ se acumula.", facts: s => { const v = M.titrV(s.c); return [['V', `${v.toFixed(2)} mL`], ["ácido restante", `${M.acidLeft(v).toFixed(3)} mmol`], ["OH⁻ em excesso", `${M.baseXs(v).toFixed(3)} mmol`]]; } },
  ch4: { text: "Metano, o combustível. Seu carbono é oxidado, de −4 a +4; seu hidrogênio continua +1 e acaba na água.", facts: s => [["produtos formados", `${M.formed(s.c, M.TYPES_N)} of ${M.TYPES_N}`], ['C', '−4 → +4']] },
  oxy: { text: "Oxigênio, o agente oxidante. Cada átomo de O vai de 0 no O₂ a −2 no CO₂ ou na H₂O: é reduzido.", facts: () => [['O', '0 → −2'], ["O₂ por CH₄", '2']] },
  water: { text: "A água como ácido: ela doa H⁺ à amônia e se torna sua base conjugada, OH⁻.", facts: s => [['now', M.hop(s.c) < 0.5 ? 'H₂O' : 'OH⁻'], ['pair', "H₂O / OH⁻"]] },
  ammonia: { text: "A amônia como base: o par isolado do N aceita H⁺, formando o ácido conjugado NH₄⁺.", facts: s => [['now', M.hop(s.c) < 0.5 ? 'NH₃' : 'NH₄⁺'], ['pair', "NH₄⁺ / NH₃"]] },
  proton: { text: "O próton, H⁺: um átomo de hidrogênio sem seu elétron. As reações ácido–base de Brønsted–Lowry são a sua transferência de uma espécie para outra, em qualquer sentido.", facts: s => [['on', M.hop(s.c) < 0.5 ? 'H₂O' : 'NH₃']] },
  zinc: { text: "Zinco metálico, o agente redutor. Cada átomo da superfície perde dois elétrons e sai como Zn²⁺(aq): oxidado, 0 → +2.", facts: s => [["Zn²⁺ formado", `${M.redoxDone(s.c)}`]] },
  copper: { text: "Íons cobre(II), o agente oxidante (eles deixam a solução azul). Cada um ganha dois elétrons e vira cobre metálico: reduzido, +2 → 0.", facts: s => [["Cu depositado", `${M.redoxDone(s.c)}`]] },
  electrons: { text: "Os elétrons passam direto do Zn para o Cu²⁺ onde eles se tocam: dois perdidos por cada Zn, dois ganhos por cada Cu²⁺, então os totais sempre coincidem.", facts: s => [["elétrons transferidos", `${2 * M.redoxDone(s.c)}`]] },
};
