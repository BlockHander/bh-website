// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
// a × 10ⁿ in HTML, and in TeX
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n - 1)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const sciT = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n - 1)}\\times10^{${e}}`; };
const V = M.VAC, F1 = M.FICK1, CB = M.CARB;
const TK = V.tC + M.K0, D950 = M.CARB_D;

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Imperfeições e difusão", sub: "nenhum cristal é perfeito, e os átomos se movem",
    body: `
      <p class="lede">Os cristais perfeitos do Capítulo 1 não existem. Todo cristal real tem átomos faltando, átomos extras, átomos estranhos e planos fora do lugar, e esses defeitos decidem boa parte do seu comportamento.</p>
      <p>A figura mostra dois deles em ação. À esquerda, um sítio da rede está vazio: uma <b>lacuna</b>. Uma vez após outra, um vizinho (vermelho) salta para dentro dela, e a lacuna vagueia no sentido oposto. À direita, um pequeno átomo (azul) fica nos interstícios entre átomos maiores e salta de um interstício a outro.</p>
      <p>Os dois são <b>difusão</b>: átomos se movendo dentro de um sólido. É assim que o aço é cementado, que as impurezas dopantes entram no silício e por que os metais quentes mudam lentamente.</p>
      <p>Este capítulo cataloga as imperfeições, pontuais, lineares e de contorno, e depois mede a difusão: as leis de Fick e o modo acentuado como a difusão acelera com a temperatura.</p>`,
    cam: { target: [ST.vac, 0.2, 0], az: 0, el: 10, dist: 46 }, lit: 'jumper', look: {}, scene: 'vac',
    fig: "Uma lacuna e um intersticial em movimento",
  },
  {
    kicker: '2.1', title: "Lacunas", sub: "quantos sítios estão vazios",
    body: `
      <p class="lede">Uma <b>lacuna</b> é um sítio da rede sem átomo. As lacunas não são erros de fabricação: todo cristal acima do zero absoluto precisa ter algumas, porque a desordem que elas acrescentam reduz sua energia livre. O número de lacunas em equilíbrio sobe muito com a temperatura:</p>
      <div class="eq">${tex(String.raw`N_v = N\exp\!\left(-\frac{Q_v}{kT}\right)`)}</div>
      <p><i>N</i> é o número de sítios atômicos, <i>Q<sub>v</sub></i> a energia para formar uma lacuna, <i>k</i> = ${(M.KB * 1e5).toFixed(2)} × 10<sup>−5</sup> eV/(átomo·K) é a constante de Boltzmann e <i>T</i> em kelvins.</p>
      <p><b>Exemplo: cobre a ${V.tC} °C.</b> <i>Q<sub>v</sub></i> = ${V.Qv} eV/átomo; nessa temperatura, ρ = ${V.rho} g/cm<sup>3</sup>, <i>A</i> = ${V.A} g/mol. O número de sítios por metro cúbico:</p>
      <div class="eq">${tex(String.raw`N = \frac{N_A\rho}{A} = \frac{(6.022\times10^{23})(${V.rho}\times10^{6}\ \text{g/m}^3)}{${V.A}\ \text{g/mol}} = ${sciT(M.VAC_N, 3)}\ \text{m}^{-3}`)}</div>
      <div class="eq">${tex(String.raw`N_v = (${sciT(M.VAC_N, 3)})\exp\!\left[-\frac{${V.Qv}}{(${(M.KB * 1e5).toFixed(2)}\times10^{-5})(${TK})}\right] = ${sciT(M.VAC_NV)}\ \text{m}^{-3}`)}</div>
      <p>Cerca de ${sci(M.VAC_FR)} dos sítios estão vazios, aproximadamente um em ${Math.round(1 / M.VAC_FR / 100) * 100}. Na temperatura ambiente, a fração de equilíbrio é próxima de ${sci(M.VAC_RT, 1)}. Um átomo também pode ser espremido em um interstício entre sítios: um <b>autointersticial</b>, bem mais raro nos metais porque distorce muito a rede.</p>`,
    cam: { target: [ST.vacT, 0, 0], az: 0, el: 4, dist: 36 }, lit: 'cu1000', look: {}, scene: 'vacT',
    fig: "Lacunas em função da temperatura",
  },
  {
    kicker: '2.2', title: "Impurezas nos sólidos", sub: "soluções sólidas e como se conta a composição",
    body: `
      <p class="lede">Metais puros são raros no uso; a maioria são <b>ligas</b>, com outros elementos dissolvidos de propósito. Quando os átomos adicionados se encaixam no cristal do hospedeiro sem formar uma nova estrutura, o resultado é uma <b>solução sólida</b>.</p>
      <p>Em uma solução sólida <b>substitucional</b>, os átomos do soluto (vermelho, à esquerda) tomam o lugar dos átomos do hospedeiro. As <b>regras de Hume-Rothery</b> dizem quando isso funciona em uma ampla faixa: raios atômicos dentro de cerca de ±${M.HR.size}%, a mesma estrutura cristalina, eletronegatividades parecidas e valências parecidas.</p>
      <table class="data">
        <tr><th>hospedeiro, soluto</th><th>diferença de raio</th><th>estruturas</th><th>eletroneg.</th><th>resultado</th></tr>
        ${M.PAIRS.map(([a, b, r1, r2, st, en, v]) => `<tr><td>${a}, ${b}</td><td>${f(M.sizeDiff(r1, r2), 0)}%</td><td>${st}</td><td>${en}</td><td>${v}</td></tr>`).join('')}
      </table>
      <p>Em uma solução sólida <b>intersticial</b>, átomos pequenos (vermelho, à direita) ficam nos interstícios entre os átomos do hospedeiro. O carbono no ferro é o caso-chave: ele tensiona a rede, então pouco se dissolve, e esse pouco é o que faz o aço.</p>
      <p>A composição é dada em <b>porcentagem em massa</b> ou <b>porcentagem atômica</b>. Para converter de porcentagem em massa para atômica,</p>
      <div class="eq">${tex(String.raw`C_1' = \frac{C_1A_2}{C_1A_2 + C_2A_1}\times100`)}</div>
      <p>Para ${M.ALCU.C}% em massa de cobre no alumínio: ${tex.inline(String.raw`C'_\text{Cu} = \frac{(${M.ALCU.C})(${M.ALCU.A_al})}{(${M.ALCU.C})(${M.ALCU.A_al}) + (${100 - M.ALCU.C})(${M.ALCU.A_cu})}\times100 = ${f(M.ALCU_AT)}`)} % at. de Cu: menos átomos do que a massa sugere, porque os átomos de cobre são mais pesados.</p>`,
    cam: { target: [ST.solutes, 0.4, 0], az: 0, el: 6, dist: 46 }, lit: 'subst', look: {}, scene: 'solutes',
    fig: "Soluções sólidas substitucionais e intersticiais",
  },
  {
    kicker: '2.3', title: "Discordâncias", sub: "defeitos lineares e como os metais se dobram",
    body: `
      <p class="lede">Uma <b>discordância</b> é um defeito linear: uma fileira de átomos em torno da qual a rede está fora de registro. Em uma <b>discordância em cunha</b>, um semiplano extra de átomos (vermelho) está encravado no cristal e termina na linha da discordância, marcada com ⊥.</p>
      <p>Empurre o topo do cristal para um lado e a base para o outro (azul). A discordância não precisa que toda a metade de cima deslize de uma vez. Em vez disso, as ligações junto ao semiplano extra trocam de parceiros uma fileira por vez, e a discordância desliza ao longo do <b>plano de deslizamento</b>. Quando ela sai do cristal, o topo se moveu um espaçamento atômico.</p>
      <p>Esse espaçamento é o <b>vetor de Burgers</b> <b><i>b</i></b>: o tamanho e a direção da distorção da rede. Em uma discordância em cunha, <b><i>b</i></b> é perpendicular à linha; em uma <b>discordância em hélice</b>, é paralelo, e os planos espiralam em torno da linha como uma rampa. A maioria das discordâncias reais é <b>mista</b>. No cobre CFC, <b><i>b</i></b> é metade de uma diagonal da face: <i>a</i>√2/2 = ${f(M.BURGERS, 4)} nm.</p>
      <p>Mover uma fileira por vez exige uma pequena fração da força necessária para deslizar planos inteiros, e é por isso que os metais reais escoam com tensões centenas a milhares de vezes menores do que um cristal perfeito exigiria. A deformação plástica <i>é</i> o movimento de discordâncias (Capítulo 4).</p>`,
    cam: { target: [ST.edge, 0, 0], az: 0, el: 2, dist: 30 }, lit: 'halfplane', look: {}, scene: 'edge',
    fig: "Uma discordância em cunha deslizando",
  },
  {
    kicker: '2.4', title: "Contornos de grão e tamanho de grão", sub: "defeitos de interface e como são vistos",
    body: `
      <p class="lede">As imperfeições planas são de vários tipos: a <b>superfície</b> livre, onde os átomos não têm vizinhos de um lado; os <b>contornos de grão</b>, onde dois grãos de orientações diferentes se encontram; e os <b>contornos de macla</b>, onde a rede de um lado espelha a do outro.</p>
      <p>Os átomos em um contorno de grão estão ligados com menos firmeza, então um contorno tem energia e é mais reativo do que o grão em seu interior. Polindo um metal e atacando-o com ácido, os contornos são atacados primeiro: ao microscópio, aparecem como linhas escuras (a figura), cada forma fechada sendo um grão.</p>
      <p>O tamanho de grão é dado como um <b>número de tamanho de grão ASTM</b> <i>G</i>: com ampliação de 100×, há <i>n</i> grãos por polegada quadrada da imagem, em que</p>
      <div class="eq">${tex(String.raw`n = 2^{G-1}`)}</div>
      <p>Um <i>G</i> maior significa grãos mais numerosos e menores. Para <i>G</i> = ${M.ASTM.G}, <i>n</i> = ${M.ASTM_N} grãos/pol<sup>2</sup> a 100×. Em outra ampliação <i>M</i>, multiplique por (100/<i>M</i>)<sup>2</sup>: a ${M.ASTM.mag}×, ${f(M.ASTM_NM, 1)} grãos/pol<sup>2</sup>.</p>`,
    cam: { target: [ST.bounds + 0.6, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'onegrain', look: {}, scene: 'bounds',
    fig: "Contornos de grão em uma micrografia",
  },
  {
    kicker: '2.5', title: "Mecanismos de difusão", sub: "como um átomo vai de um sítio ao seguinte",
    body: `
      <p class="lede">Um átomo vibra em torno de seu sítio bilhões de vezes por segundo. De vez em quando, ele ganha energia suficiente para romper suas ligações e saltar. Dois mecanismos respondem pela maior parte da difusão nos metais.</p>
      <p><b>Difusão por lacunas</b> (à esquerda): um átomo troca de lugar com uma lacuna vizinha. Átomos e lacunas fluem em sentidos opostos. É assim que os átomos do hospedeiro se movem (<b>autodifusão</b>) e que os solutos substitucionais se movem, então sua taxa depende de quantas lacunas existem, o que aumenta com a temperatura (2.1).</p>
      <p><b>Difusão intersticial</b> (à direita): um átomo pequeno (azul), como carbono, hidrogênio ou nitrogênio, salta de um interstício ao seguinte. Sempre há interstícios vazios para onde saltar, e átomos pequenos passam com mais facilidade, então a difusão intersticial costuma ser muito mais rápida que a difusão por lacunas.</p>
      <p>Ambas exigem uma <b>energia de ativação</b>: a energia para passar espremido entre os vizinhos no caminho. Esse fato único é o motivo de a difusão depender tanto da temperatura (2.8).</p>`,
    cam: { target: [ST.vac, 0.2, 0], az: 12, el: 18, dist: 42 }, lit: 'interstitial', look: {}, scene: 'vac',
    fig: "Difusão por lacunas e intersticial",
  },
  {
    kicker: '2.6', title: "Difusão em regime estacionário", sub: "A primeira lei de Fick",
    body: `
      <p class="lede">Os átomos saltam em todas as direções, mas onde há mais deles de um lado, mais saltam para longe desse lado do que em direção a ele. O fluxo líquido segue o gradiente de concentração, de cima para baixo.</p>
      <p>O <b>fluxo de difusão</b> <i>J</i> é a massa (ou o número de átomos) que atravessa uma unidade de área por unidade de tempo. Quando o perfil não muda com o tempo, em <b>regime estacionário</b>, vale a <b>primeira lei de Fick</b>:</p>
      <div class="eq">${tex(String.raw`J = -D\frac{dC}{dx}`)}</div>
      <p><i>D</i> é o <b>coeficiente de difusão</b> (m<sup>2</sup>/s). O sinal de menos: os átomos fluem para a concentração menor.</p>
      <p><b>Exemplo.</b> O carbono se difunde por uma chapa de aço a 700 °C, onde <i>D</i> = ${sci(F1.D, 1)} m<sup>2</sup>/s. A ${F1.x[0] * 1e3} e ${F1.x[1] * 1e3} mm abaixo da superfície rica em carbono, as concentrações são ${F1.C[0]} e ${F1.C[1]} kg/m<sup>3</sup>:</p>
      <div class="eq">${tex(String.raw`J = -(${sciT(F1.D, 1)})\,\frac{${F1.C[1]} - ${F1.C[0]}}{(${F1.x[1] * 1e3} - ${F1.x[0] * 1e3})\times10^{-3}} = ${sciT(M.J1)}\ \frac{\text{kg}}{\text{m}^2\cdot\text{s}}`)}</div>
      <p>A purificação de hidrogênio funciona assim: só o hidrogênio se difunde rapidamente por uma fina chapa de paládio, então o gás do outro lado é puro.</p>`,
    cam: { target: [ST.fick1, -1, 0], az: 0, el: 6, dist: 34 }, lit: 'carbon', look: {}, scene: 'fick1',
    fig: "Difusão em regime estacionário por uma chapa",
  },
  {
    kicker: '2.7', title: "Difusão em regime transiente", sub: "A segunda lei de Fick e a cementação",
    body: `
      <p class="lede">Na prática, a maior parte da difusão não é estacionária: o perfil muda com o tempo. Então ela é regida pela <b>segunda lei de Fick</b>,</p>
      <div class="eq">${tex(String.raw`\frac{\partial C}{\partial t} = D\,\frac{\partial^2 C}{\partial x^2}`)}</div>
      <p>Para um sólido espesso que começa com <i>C</i><sub>0</sub>, com a superfície mantida em <i>C<sub>s</sub></i>, a solução usa a <b>função erro</b>, erf:</p>
      <div class="eq">${tex(String.raw`\frac{C_x - C_0}{C_s - C_0} = 1 - \operatorname{erf}\!\left(\frac{x}{2\sqrt{Dt}}\right)`)}</div>
      <p>A <b>cementação</b> endurece a superfície de um aço mergulhando-o em um gás rico em carbono. <b>Exemplo.</b> Um aço com ${CB.C0}% em massa de C a ${CB.tC} °C, com a superfície mantida em ${CB.Cs}% em massa de C. Quanto tempo até chegar a ${CB.Cx}% em massa de C a ${CB.x * 1e3} mm? Com o carbono no ferro CFC a ${CB.tC} °C, <i>D</i> = ${sci(D950, 3)} m<sup>2</sup>/s (de 2.8):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\frac{${CB.Cx} - ${CB.C0}}{${CB.Cs} - ${CB.C0}} &= ${f(M.CARB_RATIO, 4)} = 1 - \operatorname{erf}(z)\\ \operatorname{erf}(z) &= ${f(1 - M.CARB_RATIO, 4)} \;\Rightarrow\; z = ${f(M.CARB_Z, 3)}\\ t &= \frac{x^2}{4Dz^2} = \frac{(${sciT(CB.x, 1)})^2}{4(${sciT(D950, 3)})(${f(M.CARB_Z, 3)})^2} = ${sciT(M.CARB_T, 3)}\ \text{s} \approx ${f(M.CARB_T / 3600, 1)}\ \text{h}\end{aligned}`)}</div>
      <p>A figura acelera o relógio: o perfil vermelho penetra e passa de ${CB.Cx}% em massa a ${CB.x * 1e3} mm (azul) em ${f(M.CARB_T / 3600, 1)} h. A profundidade cresce como √(<i>Dt</i>): o dobro da profundidade leva quatro vezes mais tempo.</p>`,
    cam: { target: [ST.fick2, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'carb', look: {}, scene: 'fick2',
    fig: "Carbono se difundindo no aço",
  },
  {
    kicker: '2.8', title: "Temperatura e o coeficiente de difusão", sub: "D = D₀ exp(−Q_d/RT)",
    body: `
      <p class="lede">Cada salto exige uma energia de ativação, então o coeficiente de difusão cresce exponencialmente com a temperatura:</p>
      <div class="eq">${tex(String.raw`D = D_0\exp\!\left(-\frac{Q_d}{RT}\right),\qquad \log D = \log D_0 - \frac{Q_d}{2.3R}\left(\frac1T\right)`)}</div>
      <p>Faça o gráfico de log <i>D</i> em função de 1/<i>T</i> e cada par dá uma reta cuja inclinação é −<i>Q<sub>d</sub></i>/2.3<i>R</i>: retas mais íngremes, energias de ativação maiores.</p>
      <table class="data">
        <tr><th>espécie</th><th>hospedeiro</th><th><i>D</i><sub>0</sub> (m<sup>2</sup>/s)</th><th><i>Q<sub>d</sub></i> (kJ/mol)</th><th><i>D</i> a 900 °C</th></tr>
        ${M.DIFF.map(d => `<tr><td>${d[0]}</td><td>${d[1]}</td><td>${sci(d[2], 2)}</td><td>${f(d[3] / 1000, 1)}</td><td>${sci(M.Dof(d, 900 + M.K0), 2)}</td></tr>`).join('')}
      </table>
      <p>O carbono, intersticial, se difunde muitas ordens de grandeza mais rápido do que o ferro na própria rede. E o carbono se move mais rápido pelo ferro CCC do que pelo CFC: a rede CCC é menos compacta. (A 900 °C o ferro é CFC; as linhas CCC nessa temperatura são extrapolações de suas retas.)</p>
      <p><b>Exemplo.</b> Carbono no ferro CFC a ${CB.tC} °C:</p>
      <div class="eq">${tex(String.raw`D = (2.3\times10^{-5})\exp\!\left[-\frac{148{,}000}{(8.314)(${CB.tC + M.K0})}\right] = ${sciT(D950, 3)}\ \text{m}^2/\text{s}`)}</div>`,
    cam: { target: [ST.arr, 0, 0], az: 0, el: 4, dist: 36 }, lit: 'd1', look: {}, scene: 'arr',
    fig: "Um gráfico de Arrhenius da difusão",
  },
];

export const PLATES = {
  vacancy: { text: "Uma rede de átomos idênticos com um sítio vazio. O sítio vazio se move a cada vez que um vizinho salta para dentro dele.", facts: () => [["fração de lacunas, Cu a 1000 °C", sci(M.VAC_FR)]] },
  jumper: { text: "O átomo que está saltando agora: ele rompe suas ligações, passa espremido entre dois vizinhos e cai na lacuna.", facts: () => [['mechanism', "difusão por lacunas"]] },
  interstitial: { text: "Um pequeno átomo nos interstícios de uma rede de átomos maiores, saltando de interstício em interstício. Não é preciso nenhuma lacuna.", facts: () => [['mechanism', "difusão intersticial"], ['examples', "C, H, N em metais"]] },
  vcurve: { text: "A fração de lacunas em equilíbrio, exp(−Q_v/kT), para o cobre (Q_v = 0.9 eV), em escala logarítmica.", facts: s => { const tc = M.vacTC(M.U(s, 'vacT')); return [['T', `${tc.toFixed(0)} °C`], ['N_v/N', sci(M.vacFrac(V.Qv, tc + M.K0))]]; } },
  cu1000: { text: "O exemplo resolvido: cobre a 1000 °C.", facts: () => [['N', `${sci(M.VAC_N, 3)} m⁻³`], ['N_v', `${sci(M.VAC_NV)} m⁻³`]] },
  subst: { text: "Níquel no cobre: tamanho parecido, ambos CFC, eletronegatividade e valência parecidas. Eles se misturam em qualquer proporção.", facts: () => [["diferença de raio", `${f(M.sizeDiff(0.1278, 0.1246), 1)}%`]] },
  inter: { text: "Carbono no ferro CCC: átomos de carbono nos interstícios. Os interstícios são menores que um átomo de carbono, então muito pouco se dissolve.", facts: () => [["solubilidade máxima", "0.022% em massa de C"]] },
  crystal: { text: "Um cristal visto de frente ao longo da linha da discordância: cada ponto é uma coluna de átomos.", facts: () => [] },
  halfplane: { text: "O semiplano extra de átomos. Onde ele termina está a linha da discordância; a rede ao redor está comprimida acima e esticada abaixo.", facts: () => [["Vetor de Burgers", "⊥ à linha (cunha)"], ["b, cobre", `${f(M.BURGERS, 4)} nm`]] },
  shear: { text: "Uma tensão de cisalhamento sobre o cristal. Ela leva a discordância ao longo do plano de deslizamento, uma fileira de ligações por vez.", facts: () => [] },
  micro: { text: "Uma superfície de metal atacada quimicamente, vista ao microscópio. Os contornos são atacados mais rápido, então aparecem como linhas escuras.", facts: () => [["ASTM G", "n = 2^(G−1) por pol² a 100×"]] },
  onegrain: { text: "Um grão: um monocristal, cercado em todos os lados por grãos de outras orientações.", facts: () => [] },
  plate: { text: "Uma chapa de aço com um gás rico em carbono de um lado e um gás pobre em carbono do outro, mantidos assim até o perfil parar de mudar.", facts: () => [['T', "700 °C"], ['D', `${sci(F1.D, 1)} m²/s`]] },
  carbon: { text: "Átomos de carbono na chapa, mais à esquerda. Cada um se move ao acaso; o fluxo líquido é para a direita.", facts: () => [] },
  profile: { text: "Em regime estacionário, a concentração cai em linha reta ao longo da chapa. Os dois pontos são os valores medidos.", facts: () => [['dC/dx', `${f((F1.C[1] - F1.C[0]) / ((F1.x[1] - F1.x[0]) * 1e3), 2)} kg/m³ por mm`]] },
  flux: { text: "O fluxo: o mesmo em todas as profundidades em regime estacionário.", facts: () => [['J', `${sci(M.J1)} kg/(m²·s)`]] },
  carb: { text: "Carbono entrando no aço a partir de uma superfície mantida em 1.20% em massa de C. O perfil é uma função erro que se alarga como √(Dt).", facts: s => { const t = M.carbT(M.U(s, 'fick2')); return [['t', `${(t / 3600).toFixed(1)} h`], ["C a 0.5 mm", `${f(M.conc(CB.x, t))} wt%`]]; } },
  target: { text: "A meta: 0.80% em massa de C a 0.5 mm. A curva azul é o perfil no momento em que ela é atingida.", facts: () => [['t', `${f(M.CARB_T / 3600, 1)} h`], ["D a 950 °C", `${sci(D950, 3)} m²/s`]] },
  ...Object.fromEntries(M.DIFF.map((d, k) => [`d${k}`, { text: `${d[0]} se difundindo em ${d[1]}: ${d[4] ? 'interstitial' : "por lacunas"}.`, facts: () => [['D₀', `${sci(d[2], 2)} m²/s`], ['Q_d', `${f(d[3] / 1000, 1)} kJ/mol`], ["D a 900 °C", `${sci(M.Dof(d, 900 + M.K0), 2)} m²/s`]] }])),
};
