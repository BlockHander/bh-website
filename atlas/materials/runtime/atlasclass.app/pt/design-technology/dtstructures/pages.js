// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, S = M.SHELF, R = M.ROD, Fo = M.FOS, Tr = M.TRUSS, St = M.STOOL, B = M.BEAM;
const cap = s => s[0].toUpperCase() + s.slice(1);
const [FLAT, EDGE, IB] = M.SECTIONS;
const thDeg = Tr.th * 180 / Math.PI;

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Estruturas", sub: "como os produtos suportam carga",
    body: `
<p class="lede">Uma prateleira, uma cadeira, o quadro de uma bicicleta e uma garrafa são todos estruturas: levam cargas até o chão sem quebrar nem se deformar demais.</p>
<p>Este capítulo acompanha uma carga por uma estrutura. Ele classifica as <b>cargas</b> em estáticas e dinâmicas, permanentes e variáveis, e dá nome às cinco <b>forças</b> que elas criam dentro dos elementos. Mede o que essas forças fazem com a <b>tensão</b>, a <b>deformação</b> e o <b>módulo de Young</b>, e incorpora um <b>coeficiente de segurança</b>.</p>
<p>Depois examina a forma: estruturas <b>de quadro</b>, <b>de casca</b> e <b>maciças</b>, por que os <b>triângulos</b> tornam os quadros rígidos, como encontrar as forças em uma <b>treliça</b> simples, por que uma viga em <b>perfil I</b> é mais rígida que uma prancha do mesmo peso e como um designer escolhe uma estrutura para um produto.</p>`,
    cam: { target: [ST.loads, 3, 0], az: 16, el: 16, dist: 46 }, lit: 'books', look: {}, scene: 'loads',
    fig: "Uma prateleira sob carga",
  },
  {
    kicker: "A3.2 · IB Design Technology HL", title: "Cargas", sub: "estáticas e dinâmicas, permanentes e acidentais",
    body: `
<p class="lede">Uma <b>carga</b> é uma força que uma estrutura precisa suportar. As cargas são classificadas de duas maneiras: se mudam ou não e de onde vêm.</p>
${tbl(['load', "o que é", "nesta prateleira"], [
        ["<b>estática</b>", "constante, ou variando tão devagar que pode ser tratada como constante", "a tábua e os livros em pé sobre ela"],
        ["<b>dinâmica</b>", "muda depressa: impactos, vibração, rajadas de vento, cargas em movimento", "uma caixa que cai sobre ela"],
        ["<b>permanente</b>", "o peso próprio da estrutura e tudo o que está fixo a ela: sempre presente", `a tábua, ${S.m} kg`],
        ["<b>variável</b>", "cargas que vêm e vão: pessoas, conteúdo, neve, veículos", `livros, ${S.books} kg`],
      ])}
<p>A prateleira de ${S.L} m pesa ${S.m} kg, uma carga permanente de ${S.m} × ${M.G} = ${f(S.Wd, 1)} N. ${S.books} kg de livros acrescentam uma carga variável de ${f(S.Wl, 1)} N. Com os livros no centro, cada suporte empurra para cima com metade do total:</p>
<div class="eq">${tex(String.raw`R = \frac{W_\text{dead} + W_\text{live}}{2} = \frac{${f(S.Wd, 1)} + ${f(S.Wl, 1)}}{2} = ${f(S.R, 1)}\ \text{N}`)}</div>
<p>Uma carga aplicada de repente é dinâmica: uma caixa de ${S.box} kg (${f(S.Wb, 1)} N) solta no instante em que toca a prateleira a dobra <b>o dobro</b> no início do que a mesma caixa baixada com cuidado, como se pesasse ${f(S.peak, 1)} N, antes de oscilar até o valor estático. Largada de uma altura, ela bate ainda mais forte. Por isso os projetistas multiplicam as cargas variáveis por um fator dinâmico.</p>`,
    cam: { target: [ST.loads, 3.2, 0], az: 0, el: 10, dist: 40 }, lit: 'dropbox', look: {}, scene: 'loads',
    fig: "Cargas permanentes, acidentais e dinâmicas em uma prateleira",
  },
  {
    kicker: "A3.2 · IB Design Technology HL", title: "Forças nos elementos", sub: "tração, compressão, cisalhamento, torção, flexão",
    body: `
<p class="lede">Dentro de uma estrutura, as cargas criam forças internas em cada <b>elemento</b>. Há cinco tipos.</p>
${tbl(['force', "o que faz", 'examples'], M.FORCES.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
<p>Os elementos costumam receber o nome da força que carregam: um <b>tirante</b> está em tração, uma <b>escora</b> em compressão. Os tirantes podem ser finos, até cabos, porque um elemento tracionado não flamba; as escoras precisam ser robustas ou travadas, porque um elemento esbelto em compressão se curva para o lado e <b>flamba</b> muito antes de o próprio material esmagar.</p>
<p>A <b>flexão</b> combina os dois primeiros. Na viga da figura, a face de cima encurta em compressão e a de baixo se estica em tração; a meio caminho entre as duas, ao longo da <b>linha neutra</b>, não há nem uma nem outra. É por isso que o material longe da linha neutra faz a maior parte do trabalho, um fato que o perfil I aproveita mais adiante no capítulo.</p>`,
    cam: { target: [ST.forces, 2.8, 0], az: 6, el: 10, dist: 52 }, lit: 'bending', look: {}, scene: 'forces',
    fig: "As cinco forças",
  },
  {
    kicker: "A3.2 · IB Design Technology HL", title: "Tensão, deformação e rigidez", sub: "σ = F/A, ε = ΔL/L, E = σ/ε",
    body: `
<p class="lede">Duas hastes do mesmo material, uma grossa e uma fina, suportam a mesma carga de modos muito diferentes. A <b>tensão</b> elimina o tamanho: é a força sobre cada milímetro quadrado da seção.</p>
<p>Uma haste de suspensão de alumínio de ${R.d} mm, com ${R.L / 1000} m de comprimento, carrega ${R.F} N:</p>
<div class="eq">${tex(String.raw`A = \frac{\pi d^2}{4} = \frac{\pi (${R.d})^2}{4} = ${f(R.A, 1)}\ \text{mm}^2, \qquad \sigma = \frac{F}{A} = \frac{${R.F}}{${f(R.A, 1)}} = ${f(R.sigma, 1)}\ \text{MPa}`)}</div>
<p>A <b>deformação</b> é o alongamento como fração do comprimento, ε = Δ<i>L</i>/<i>L</i>. Enquanto o material é elástico, tensão e deformação são proporcionais, e a razão entre elas é o <b>módulo de Young</b> <i>E</i>, a rigidez do material. Para o alumínio, <i>E</i> ≈ ${R.E} GPa = ${R.E * 1000} MPa:</p>
<div class="eq">${tex(String.raw`\varepsilon = \frac{\sigma}{E} = \frac{${f(R.sigma, 1)}}{${R.E * 1000}} = ${f(R.eps * 1000, 3)}\times10^{-3}, \qquad \Delta L = \varepsilon L = ${f(R.eps * 1000, 3)}\times10^{-3}\times${R.L} = ${f(R.dL, 2)}\ \text{mm}`)}</div>
<p>No gráfico, a haste sobe por uma reta de inclinação <i>E</i>. O seu <b>limite de escoamento</b>, cerca de ${R.sy} MPa, é onde a reta termina: carregada além dele, a haste continuaria esticada quando a carga saísse.</p>`,
    cam: { target: [ST.stress - 1.4, 4.2, 0], az: 0, el: 6, dist: 44 }, lit: 'rod', look: {}, scene: 'stress',
    fig: "Um tirante e sua reta de tensão–deformação",
  },
  {
    kicker: "A3.2 · IB Design Technology HL", title: "Coeficiente de segurança", sub: "projetar bem abaixo da ruptura",
    body: `
<p class="lede">As cargas reais são maiores que o esperado, os materiais têm defeitos e os cálculos simplificam. Por isso uma estrutura é projetada para falhar só com várias vezes a sua carga de trabalho. A razão é o <b>coeficiente de segurança</b>:</p>
<div class="eq">${tex(String.raw`\text{FoS} = \frac{\text{failure stress}}{\text{working stress}} = \frac{\text{failure load}}{\text{working load}}`)}</div>
<p>Para a haste de suspensão de ${R.d} mm, CS = ${R.sy} ÷ ${f(R.sigma, 1)} = <b>${f(Fo.now, 2)}</b>. Se o briefing pede um coeficiente de ${Fo.need}, a tensão de trabalho pode ser no máximo ${R.sy} ÷ ${Fo.need} = ${f(R.sy / Fo.need, 1)} MPa, então a haste precisa de</p>
<div class="eq">${tex(String.raw`A \ge \frac{F \times \text{FoS}}{\sigma_y} = \frac{${R.F}\times${Fo.need}}{${R.sy}} = ${f(Fo.Areq, 1)}\ \text{mm}^2 \;\Rightarrow\; d \ge ${f(Fo.dreq, 2)}\ \text{mm}`)}</div>
<p>O próximo tamanho comercial acima é ${Fo.d2} mm: tensão ${f(Fo.s2, 1)} MPa, CS ${f(Fo.fos2, 2)}.</p>
${tbl(['use', "coeficiente de segurança típico"], M.FOS_TYPICAL)}
<p>Um coeficiente maior custa material, massa e dinheiro; um menor exige dados melhores, ensaios e controle de qualidade. Os aviões podem usar coeficientes baixos porque as suas cargas e materiais são conhecidos com precisão e inspecionados.</p>`,
    cam: { target: [ST.fos - 1, 3.6, 0], az: 0, el: 6, dist: 40 }, lit: 'margin', look: {}, scene: 'fos',
    fig: "Tensão de trabalho em relação ao limite de escoamento",
  },
  {
    kicker: "B3.2 · IB Design Technology HL", title: "Estrutura, casca e massa", sub: "três maneiras de suportar uma carga",
    body: `
<p class="lede">As estruturas, naturais e feitas pelo ser humano, carregam as cargas de uma de três maneiras, e muitos produtos combinam as três.</p>
${tbl(['structure', "como suporta a carga", 'examples'], M.KINDS.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
<ul>
<li>As <b>estruturas de quadro</b> usam pouco material: as cargas correm por elementos esbeltos até as juntas. São leves e fáceis de fazer com tubos, barras e perfis comerciais, mas cada junta precisa ser projetada.</li>
<li>As <b>cascas</b> são finas e curvas; a curva espalha a carga por toda a superfície, então uma chapa fina fica rígida. Servem a produtos moldados e prensados (garrafas, capacetes, carrocerias), mas são fracas diante de uma carga pontual aguda e podem flambar ou amassar.</li>
<li>As estruturas <b>maciças</b> dependem do próprio peso para resistir ao tombamento e ao deslizamento. São simples e duráveis, mas pesadas, e usam muito material.</li>
</ul>
<p>Um carro combina uma carroceria em casca com um quadro de longarinas e colunas; o suporte de um monitor é uma base maciça sob um braço em quadro.</p>`,
    cam: { target: [ST.kinds, 2.4, 0], az: 10, el: 16, dist: 56 }, lit: 'frame', look: {}, scene: 'kinds',
    fig: "Uma estrutura, uma casca e uma massa",
  },
  {
    kicker: "A3.2 · IB Design Technology HL", title: "Triangulação", sub: "por que as estruturas são feitas de triângulos",
    body: `
<p class="lede">Um retângulo de elementos unidos por pinos não é uma estrutura, e sim um <b>mecanismo</b>: empurrado de lado, ele se inclina até virar um paralelogramo (<b>deforma-se</b>, ou racking), porque os seus ângulos podem mudar enquanto cada elemento mantém o seu comprimento.</p>
<p>Um <b>triângulo</b> não consegue isso. Três lados de comprimento fixo fixam os três ângulos, então um triângulo de elementos articulados é rígido. Acrescentar um contraventamento <b>diagonal</b> transforma o quadrado em dois triângulos, e a carga lateral passa a ser carregada ao longo da diagonal, como um empurrão ou um puxão, em vez de dobrar as juntas.</p>
<p>Na figura, os dois quadros recebem a mesma carga lateral. O quadrado se inclina até ${M.RACK}°; o quadro contraventado não se move.</p>
<p>A triangulação está por toda parte: o diamante do quadro de uma bicicleta (dois triângulos), o contraventamento em X de uma estante ou de um andaime, as travas de um portão, as treliças de telhado, a treliça de um guindaste. Uma junta rígida (soldada ou colada) também pode impedir a deformação, mas então precisa resistir à flexão, e por isso exige mais material que um contraventamento.</p>`,
    cam: { target: [ST.triang + 0.6, 2.8, 0], az: 0, el: 8, dist: 40 }, lit: 'diagonal', look: {}, scene: 'triang',
    fig: "Um quadrado que se deforma e um contraventado que não se deforma",
  },
  {
    kicker: "A3.2 · IB Design Technology HL", title: "Uma treliça simples", sub: "encontrando as forças nos seus elementos",
    body: `
<p class="lede">Uma <b>treliça</b> é um quadro triangulado cujos elementos carregam apenas tração ou compressão. As forças em uma treliça simples decorrem do equilíbrio das forças em cada junta.</p>
<p>Duas pernas de ${f(Tr.raft, 1)} m se encontram a ${Tr.h} m acima de um tirante de ${Tr.L} m, então cada perna sobe com um ângulo θ tal que tg θ = ${Tr.h} ÷ ${Tr.L / 2} (θ = ${f(thDeg, 1)}°, sen θ = ${f(Math.sin(Tr.th), 2)}, cos θ = ${f(Math.cos(Tr.th), 2)}). Uma carga <i>P</i> = ${Tr.P} kN pende do vértice.</p>
<p>Por simetria, cada apoio empurra para cima com <i>P</i>/2 = ${f(Tr.R, 1)} kN. Em uma junta de apoio, a parte vertical da força da perna precisa equilibrar essa reação:</p>
<div class="eq">${tex(String.raw`F_\text{rafter}\sin\theta = \frac{P}{2} \;\Rightarrow\; F_\text{rafter} = \frac{${f(Tr.R, 1)}}{${f(Math.sin(Tr.th), 2)}} = ${f(Tr.Fr, 1)}\ \text{kN (compression)}`)}</div>
<p>e a sua parte horizontal é equilibrada pelo tirante:</p>
<div class="eq">${tex(String.raw`F_\text{tie} = F_\text{rafter}\cos\theta = ${f(Tr.Fr, 1)}\times${f(Math.cos(Tr.th), 2)} = ${f(Tr.Ft, 1)}\ \text{kN (tension)}`)}</div>
<p>As pernas empurram as juntas (setas em direção a elas); o tirante puxa (setas para longe). Cada força nos elementos é maior que a parte da carga, aqui ${f(Tr.Fr / Tr.R, 2)} vezes: quanto mais plano o telhado, menor o sen θ e maiores as forças. O tirante poderia ser uma barra de aço; as pernas, em compressão, precisam resistir à flambagem e são feitas mais altas.</p>`,
    cam: { target: [ST.truss, 3, 0], az: 0, el: 6, dist: 34 }, lit: 'rafters', look: {}, scene: 'truss',
    fig: "Uma treliça de duas pernas sob carga",
  },
  {
    kicker: "B3.2 · IB Design Technology HL", title: "Vigas e perfis em I", sub: "o mesmo material, moldado para ser rígido",
    body: `
<p class="lede">Uma viga leva cargas por um vão fletindo. Quanto ela se dobra depende do seu material (<i>E</i>), do seu vão e da <b>forma da sua seção</b>, medida pelo <b>momento de inércia</b> <i>I</i> (segundo momento de área).</p>
<p>O <i>I</i> cresce com o quadrado da distância de cada porção de material até a linha neutra. O material perto das faces de cima e de baixo, onde a tensão de flexão é maior, conta mais; o material perto do meio quase não ajuda. Para um retângulo de largura <i>b</i> e altura <i>h</i>, <i>I</i> = <i>bh</i>³/12, então dobrar a altura torna a viga oito vezes mais rígida.</p>
<p>A figura dobra três vigas de alumínio, cada uma com os mesmos ${FLAT.area} mm² de seção (portanto a mesma massa), em um vão de ${B.L} mm sob ${B.F} N:</p>
${tbl(['section', "<i>I</i> (mm⁴)", "mais rígida que a plana", "deflexão (mm)"], M.SECTIONS.map(s => [s.n, s.I.toLocaleString('en-US'), `${r0(s.ratio)}×`, f(s.d, 2)]))}
<p>usando δ = <i>FL</i>³/(48<i>EI</i>). Pôr a prancha em pé a torna ${r0(EDGE.ratio)} vezes mais rígida; o perfil I coloca a maior parte da sua área em duas <b>mesas</b> longe do eixo, unidas por uma <b>alma</b> fina, e é ${r0(IB.ratio)} vezes mais rígido ainda, sem material extra. As seções em caixão e os tubos funcionam da mesma forma e também resistem à torção, e é por isso que os quadros usam tubos.</p>`,
    cam: { target: [ST.beams - 1, 3.3, 0], az: 20, el: 14, dist: 42 }, lit: 'ibeam', look: {}, scene: 'beams',
    fig: "Três vigas de mesma área",
  },
  {
    kicker: "B3.2 · IB Design Technology HL", title: "Escolhendo uma estrutura", sub: "um banquinho de camping",
    body: `
<p class="lede">Escolher uma estrutura é combinar a forma como ela carrega as cargas com o que o produto precisa fazer: as cargas (e como variam), a massa, o tamanho, o custo, os materiais e processos disponíveis e como o usuário o manuseia.</p>
<p>Um banquinho de camping precisa sustentar um adulto, ser leve de carregar e ocupar pouco espaço guardado. Um <b>quadro</b> serve: três pernas de tubo de alumínio, trianguladas pelo assento, com um assento <b>têxtil</b> que só carrega tração. Três pernas sempre ficam firmes em terreno irregular.</p>
<p>Confira as pernas para um usuário de ${St.m} kg que se senta com força, dobrando a carga por um instante (um fator dinâmico de ${St.dyn}). Cada perna se inclina ${St.ang}° em relação à vertical:</p>
<div class="eq">${tex(String.raw`F_\text{leg} = \frac{${St.dyn}\times${St.m}\times${M.G}}{${St.legs}\cos ${St.ang}^\circ} = ${r0(St.leg)}\ \text{N}, \qquad \sigma = \frac{${r0(St.leg)}}{${f(St.A, 1)}\ \text{mm}^2} = ${f(St.sigma, 1)}\ \text{MPa}`)}</div>
<p>para um tubo de ${St.D} mm com parede de ${St.t} mm. Em relação aos ${R.sy} MPa do alumínio, isso dá um coeficiente de segurança de cerca de ${r0(St.fos)} ao esmagamento; o limite real é a flambagem das pernas esbeltas e a resistência das juntas, que um protótipo seria testado para verificar.</p>
<ul>
<li><b>Quadro</b>: leve, ocupa pouco espaço, barato com tubos comerciais; as juntas precisam de projeto.</li>
<li><b>Casca</b>: um banquinho de plástico moldado, empilhável e de uma só peça, mas volumoso de carregar.</li>
<li><b>Maciça</b>: um assento de tronco maciço: estável e simples, pesado demais para carregar.</li>
</ul>`,
    cam: { target: [ST.choose, 3.6, 0], az: 24, el: 16, dist: 30 }, lit: 'legs', look: {}, scene: 'choose',
    fig: "Um banquinho de três pés sob uma pessoa sentada",
  },
];

const load = s => { const a = M.shelfAt(M.U(s, 'loads')); return S.Wd + S.Wl * a.books + S.Wb * a.ring; };
export const PLATES = {
  shelf: { text: `A tábua da prateleira: ${S.L} m de comprimento, ${S.m} kg. O seu peso é uma carga permanente, distribuída ao longo do comprimento.`, facts: s => [["carga permanente", `${f(S.Wd, 1)} N`], ["total agora", `${r0(load(s))} N`]] },
  brackets: { text: "Dois suportes levam a prateleira à parede e ao chão.", facts: s => [['each', `${r0(load(s) / 2)} N`]] },
  deadload: { text: "Carga permanente: o peso próprio da estrutura. Nunca muda.", facts: () => [['board', `${f(S.Wd, 1)} N`]] },
  books: { text: "Carga variável: os livros. São postos e tirados.", facts: () => [['books', `${f(S.Wl, 1)} N`]] },
  dropbox: { text: "Uma caixa largada sobre ela é uma carga dinâmica: a prateleira passa de longe até o dobro da flexão estática e depois oscila até se acomodar.", facts: s => [['box', `${f(S.Wb, 1)} N`], ['peak', `${f(S.peak, 1)} N`], ['now', `${r0(S.Wb * M.shelfAt(M.U(s, 'loads')).ring)} N`]] },
  reactions: { text: "Os suportes empurram para cima com metade da carga total cada um.", facts: s => [['each', `${r0(load(s) / 2)} N`]] },
  ...Object.fromEntries(M.FORCES.map(([n, d, e]) => [n, { text: `${cap(n)} ${d}.`, facts: () => [['examples', e]] }])),
  rod: { text: `Uma haste de suspensão de alumínio, de ${R.d} mm de diâmetro. O seu alongamento está desenhado 200 vezes maior.`, facts: s => { const F = R.F * M.sweep(M.U(s, 'stress'), 0, 1), sg = F / R.A; return [['F', `${r0(F)} N`], ['σ', `${f(sg, 1)} MPa`], ['ΔL', `${f(sg / (R.E * 1000) * R.L, 2)} mm`]]; } },
  beamtop: { text: "A viga de onde o tirante pende.", facts: () => [] },
  weight: { text: "A carga sobre o tirante.", facts: () => [['maximum', `${R.F} N`]] },
  ssline: { text: "Tensão contra deformação: uma reta de inclinação E até o limite de escoamento.", facts: () => [['E', `${R.E} GPa`], ['yield', `${R.sy} MPa`]] },
  working: { text: "Tensão de trabalho, F/A, em cada haste sob a mesma carga.", facts: () => [[`${R.d} mm`, `${f(R.sigma, 1)} MPa`], [`${Fo.d2} mm`, `${f(Fo.s2, 1)} MPa`]] },
  margin: { text: "A margem entre a tensão de trabalho e o escoamento. CS = escoamento ÷ trabalho.", facts: () => [[`${R.d} mm`, `FoS ${f(Fo.now, 2)}`], [`${Fo.d2} mm`, `FoS ${f(Fo.fos2, 2)}`]] },
  yieldline: { text: "O limite de escoamento do alumínio 6061-T6 (típico).", facts: () => [['σ_y', `${R.sy} MPa`]] },
  need: { text: `A maior tensão de trabalho que mantém um coeficiente de segurança de ${Fo.need}.`, facts: () => [['limit', `${f(R.sy / Fo.need, 1)} MPa`], ["menor tirante", `${f(Fo.dreq, 2)} mm`]] },
  sections: { text: "As duas hastes vistas de frente. A área cresce com o quadrado do diâmetro.", facts: () => [[`${R.d} mm`, `${f(R.A, 1)} mm²`], [`${Fo.d2} mm`, `${f(Fo.A2, 1)} mm²`]] },
  ...Object.fromEntries(M.KINDS.map(([n, d, e]) => [n, { text: `Uma estrutura ${n}: ${d}.`, facts: () => [['examples', e]] }])),
  kload: { text: "Uma carga pressionada sobre cada estrutura, uma de cada vez.", facts: s => [['on', M.KINDS[M.cycle(s, 'kinds', 3).k][0]]] },
  square: { text: "Quatro elementos e quatro juntas articuladas: ela pode mudar de forma sem que nenhum elemento mude de comprimento.", facts: s => [['lean', `${r0(M.RACK * M.sweep(M.U(s, 'triang'), 0, 1))}°`]] },
  braced: { text: "O mesmo quadrado dividido em dois triângulos. Ele mantém a forma.", facts: () => [['lean', '0°']] },
  diagonal: { text: "O contraventamento diagonal: um só elemento torna o quadro rígido. Empurrado neste sentido, é uma escora; empurrado no outro, um tirante.", facts: () => [] },
  push: { text: "A mesma carga lateral nas duas estruturas.", facts: () => [] },
  rafters: { text: "As pernas levam a carga até os apoios em compressão.", facts: s => [['force', `${f(Tr.Fr * M.sweep(M.U(s, 'truss'), 0, 1), 1)} kN C`], ["com carga total", `${f(Tr.Fr, 1)} kN`]] },
  tie: { text: "O tirante mantém unidos os pés das pernas, em tração.", facts: s => [['force', `${f(Tr.Ft * M.sweep(M.U(s, 'truss'), 0, 1), 1)} kN T`], ["com carga total", `${f(Tr.Ft, 1)} kN`]] },
  supports: { text: "Um pino em uma ponta e um rolete na outra, para que a treliça possa se dilatar livremente.", facts: s => [['each', `${f(Tr.R * M.sweep(M.U(s, 'truss'), 0, 1), 1)} kN`]] },
  apexload: { text: "A carga no ápice.", facts: s => [['P', `${f(Tr.P * M.sweep(M.U(s, 'truss'), 0, 1), 1)} kN`]] },
  ...Object.fromEntries(M.SECTIONS.map(x => [x.k, { text: `${cap(x.n)}: ${x.area} mm² de seção.`, facts: () => [['I', `${x.I.toLocaleString('en-US')} mm⁴`], ['deflection', `${f(x.d, 2)} mm`]] }])),
  bsupports: { text: "Apoios sob cada extremidade de cada viga.", facts: () => [['span', `${B.L} mm`]] },
  bload: { text: "A mesma carga no meio de cada viga.", facts: () => [['F', `${B.F} N`]] },
  legs: { text: `Três pernas de tubo de alumínio, de ${St.D} mm × ${St.t} mm, em compressão.`, facts: s => [["por perna agora", `${r0(St.W * M.sitAt(M.U(s, 'choose')) / St.legs / Math.cos(St.ang * Math.PI / 180))} N`], ['design', `${r0(St.leg)} N`]] },
  seat: { text: "Um assento têxtil em tração entre as pernas.", facts: () => [] },
  sitter: { text: `Uma pessoa de ${St.m} kg. Sentar com força dobra a carga por um instante.`, facts: s => [["carga agora", `${r0(St.W * M.sitAt(M.U(s, 'choose')))} N`]] },
};
