// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 2) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);          // the same, for inside tex
const num = x => +x.toFixed(4);
const pct = x => `${Math.round(x * 100)}%`;
const { R, TK } = M;

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Estrutura e função da célula", sub: "compartimentos e membranas",
    body: `
      <p class="lede">Todo ser vivo é feito de células, e toda célula é um saco de água e substâncias químicas separado do mundo por uma membrana.</p>
      <p>A figura mostra uma célula animal, aberta. Dentro da <b>membrana plasmática</b> está o <b>citoplasma</b> e, em uma célula eucariótica como esta, as <b>organelas</b>: compartimentos com membranas próprias, cada um com uma função.</p>
      <p>As vesículas azuis levam proteínas recém-produzidas do retículo endoplasmático ao complexo de Golgi e depois à membrana, onde saem da célula.</p>
      <p>Este capítulo nomeia as organelas e suas funções, explica por que as células são pequenas e depois segue a membrana: de que ela é feita, o que a atravessa e como, como a água se move e de onde vieram as próprias organelas.</p>`,
    cam: { target: [ST.cell + 0.2, 0, 0], az: 20, el: 14, dist: 36 }, lit: 'vesicles', look: {}, scene: 'cell',
    fig: "Uma célula animal, em corte",
  },
  {
    kicker: '2.1', title: "As partes de uma célula", sub: "ribossomos e o sistema de endomembranas",
    body: `
      <p class="lede">As organelas dividem o trabalho de uma célula eucariótica. Os procariontes, as bactérias e arqueias, não têm núcleo nem organelas membranosas, mas toda célula tem membrana plasmática, citoplasma, DNA e ribossomos.</p>
      <p>Os <b>ribossomos</b> produzem proteínas. Cada um é feito de rRNA e proteína, sem membrana. Estão presentes em todas as formas de vida, sinal de ancestralidade comum. Os <b>ribossomos livres</b> produzem proteínas para o citosol; os ribossomos ligados ao RE produzem proteínas para membranas, para organelas e para exportação.</p>
      <p>O <b>sistema de endomembranas</b> é um conjunto de membranas ligadas por vesículas: o envoltório nuclear, o RE, o Golgi, os lisossomos, os vacúolos e a membrana plasmática.</p>
      <table class="data">
        <tr><th>organela</th><th>função</th></tr>
        <tr><td>núcleo</td><td>contém o DNA; membrana dupla, o envoltório nuclear</td></tr>
        <tr><td>RE rugoso</td><td>membranas com ribossomos ligados: síntese, dobramento e transporte de proteínas</td></tr>
        <tr><td>RE liso</td><td>sem ribossomos: síntese de lipídios, desintoxicação</td></tr>
        <tr><td>complexo de Golgi</td><td>modifica quimicamente as proteínas (por exemplo, adiciona carboidratos), seleciona e empacota</td></tr>
      </table>
      <p>Assim, uma proteína para exportação percorre ${M.ROUTE.join(' → ')}, transportada entre eles em vesículas.</p>
      <table class="data">
        <tr><th></th><th>tamanho típico</th><th></th></tr>
        ${M.SIZES.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}
      </table>`,
    cam: { target: [ST.cell + 0.5, 0.2, 0], az: 24, el: 12, dist: 27 }, lit: 'golgi', look: {}, scene: 'cell',
    fig: "A rota das endomembranas",
  },
  {
    kicker: '2.1', title: "Mitocôndrias, cloroplastos, lisossomos e vacúolos", sub: "energia, armazenamento e reciclagem",
    body: `
      <p class="lede">Uma célula vegetal tem todas as organelas de uma célula animal, exceto os lisossomos (na maioria), e acrescenta cloroplastos, um grande vacúolo central e uma parede celular.</p>
      <p>As <b>mitocôndrias</b> têm membrana dupla: uma externa lisa e uma interna dobrada, cujas dobras são as <b>cristas</b>. Produzem a maior parte do ATP da célula por respiração celular (capítulo 3).</p>
      <p>Os <b>cloroplastos</b>, em plantas e algas, também têm membrana dupla. Dentro há pilhas de sacos membranosos, os <b>tilacoides</b>, em um fluido chamado <b>estroma</b>. Eles captam energia luminosa na fotossíntese.</p>
      <p>Os <b>lisossomos</b> são sacos membranosos de enzimas hidrolíticas. Digerem o que a célula absorve, reciclam partes desgastadas e participam da <b>apoptose</b>, a morte celular programada.</p>
      <p>Os <b>vacúolos</b> armazenam e liberam água, íons, macromoléculas e resíduos.</p>
      <table class="data">
        <tr><th></th><th>célula vegetal</th><th>célula animal</th></tr>
        <tr><td>número</td><td>geralmente um, central</td><td>vários, pequenos</td></tr>
        <tr><td>tamanho</td><td>grande: muitas vezes a maior parte da célula</td><td>pequeno</td></tr>
        <tr><td>função principal</td><td>retém água: a pressão mantém a célula firme (turgor)</td><td>armazenamento, transporte, digestão</td></tr>
      </table>
      <p>Na figura, o vacúolo ocupa ${pct(M.VAC_SHARE)} da célula, e os cloroplastos e as mitocôndrias circulam em torno dele com o citoplasma em movimento: a <b>corrente citoplasmática</b>.</p>`,
    cam: { target: [ST.plant, 0, 0], az: 14, el: 12, dist: 31 }, lit: 'vacuole', look: {}, scene: 'plant',
    fig: "Uma célula vegetal",
  },
  {
    kicker: '2.2', title: "Por que as células são pequenas", sub: "razão entre superfície e volume",
    body: `
      <p class="lede">Uma célula troca alimento, oxigênio, resíduos e calor pela superfície, mas sua necessidade deles cresce com o volume. Quando a célula cresce, o volume ultrapassa a superfície.</p>
      <p>Para um cubo de lado <i>s</i>:</p>
      <div class="eq">${tex(String.raw`\frac{SA}{V} = \frac{6s^2}{s^3} = \frac{6}{s}`)}</div>
      <table class="data">
        <tr><th>lado (µm)</th>${M.SIZE.sides.map(s => `<td>${s}</td>`).join('')}</tr>
        <tr><th>superfície (µm²)</th>${M.SIZE.sides.map(s => `<td>${M.sa(s)}</td>`).join('')}</tr>
        <tr><th>volume (µm³)</th>${M.SIZE.sides.map(s => `<td>${M.vol(s)}</td>`).join('')}</tr>
        <tr><th>SA:V (µm⁻¹)</th>${M.SIZE.sides.map(s => `<td>${num(M.ratio(s))}</td>`).join('')}</tr>
      </table>
      <p>Dobrar o lado multiplica a superfície por 4, mas o volume por 8, e assim reduz a razão pela metade.</p>
      <p><b>Uma esfera.</b> ${tex.inline(String.raw`SA/V = 4\pi r^2 / \tfrac43\pi r^3 = 3/r`)}. Uma célula de raio ${M.SPH.r1} µm tem SA:V = ${num(M.sphRatio(M.SPH.r1))} µm⁻¹; com ${M.SPH.r2} µm, ${num(M.sphRatio(M.SPH.r2))} µm⁻¹, metade da superfície para cada unidade de volume.</p>
      <p>Divida um cubo de lado ${M.SPLIT.big} em ${M.SPLIT_N} cubos de lado ${M.SPLIT.small}: o mesmo volume, ${M.SPLIT_GAIN} vezes a superfície. As células se dividem, se achatam ou dobram suas membranas (microvilosidades, pelos radiculares) para manter a razão alta; os organismos grandes constroem superfícies de troca, como alvéolos e vilosidades.</p>
      <p>A razão também determina a perda de calor. Um animal pequeno tem mais superfície por grama, perde calor mais rápido e, por isso, tem taxa metabólica por grama maior que a de um animal grande.</p>`,
    cam: { target: [ST.size - 0.8, 0.4, 0], az: -6, el: 8, dist: 31 }, lit: 'ratio', look: {}, scene: 'size',
    fig: "Superfície contra volume",
  },
  {
    kicker: '2.3', title: "O mosaico fluido", sub: "uma lâmina de lipídios com proteínas flutuando",
    body: `
      <p class="lede">A membrana plasmática é uma <b>bicamada de fosfolipídios</b> com proteínas inseridas nela e carboidratos ligados à sua face externa.</p>
      <p>Um fosfolipídio é <b>anfipático</b>: tem uma cabeça de fosfato hidrofílica e duas caudas de ácidos graxos hidrofóbicas. Na água, eles formam duas camadas, com as cabeças voltadas para a água de cada lado e as caudas escondidas no meio.</p>
      <p>As proteínas de membrana seguem a mesma regra. As <b>proteínas integrais</b> atravessam a bicamada: seus aminoácidos apolares (hidrofóbicos) ficam voltados para as caudas lipídicas, e os polares e carregados (hidrofílicos) ficam voltados para a água. As <b>proteínas periféricas</b> ficam presas de forma frouxa a uma superfície.</p>
      <p>A membrana é <b>fluida</b>: os lipídios e a maioria das proteínas se deslocam lateralmente, como mostra a figura. Um lipídio passar de uma camada para a outra é raro. As proteínas espalhadas entre os lipídios formam o <b>mosaico</b>.</p>
      <p>O <b>colesterol</b>, presente entre os lipídios das células de animais vertebrados, regula a fluidez: estabiliza a membrana quando está quente e impede que ela se compacte e endureça quando está frio.</p>
      <p>As <b>glicoproteínas</b> e os <b>glicolipídios</b> carregam cadeias curtas de carboidratos na face externa, usadas no reconhecimento celular.</p>
    `,
    cam: { target: [ST.fluid, 0, 0], az: 18, el: 30, dist: 30 }, lit: 'proteins', look: {}, scene: 'fluid',
    fig: "O mosaico fluido",
  },
  {
    kicker: '2.4', title: "Permeabilidade seletiva", sub: "o núcleo hidrofóbico decide",
    body: `
      <p class="lede">Uma membrana deixa passar algumas substâncias e outras não. A barreira é o meio hidrofóbico da bicamada.</p>
      <table class="data">
        <tr><th>molécula</th><th>tipo</th><th>atravessa a bicamada</th></tr>
        ${M.PERM.map(p => `<tr><td>${p.name}</td><td>${p.kind}</td><td>${p.crosses}</td></tr>`).join('')}
      </table>
      <p>Pequenas moléculas apolares (O<sub>2</sub>, CO<sub>2</sub>, N<sub>2</sub>) se dissolvem nas caudas e passam direto. A água é pequena o bastante para passar aos poucos, mas a maior parte dela atravessa por canais proteicos. Moléculas polares grandes e íons, que ficam envoltos por camadas de água, não conseguem entrar no núcleo apolar: precisam de <b>proteínas transportadoras</b>.</p>
      <p>Assim, a célula controla o que atravessa pelas proteínas que coloca na membrana e pode manter seu interior diferente do exterior.</p>
      <p><b>Paredes celulares.</b> Plantas, fungos e a maioria dos procariontes têm uma parede fora da membrana plasmática: celulose nas plantas, quitina nos fungos, peptidoglicano nas bactérias. Ela dá forma e sustentação, é uma barreira adicional para algumas substâncias e resiste à pressão da água que entra, para que a célula não estoure (lise osmótica).</p>
    `,
    cam: { target: [ST.perm, 0.3, 0], az: 0, el: 6, dist: 31 }, lit: 'nonpolar', look: {}, scene: 'perm',
    fig: "O que atravessa uma bicamada pura",
  },
  {
    kicker: '2.5', title: "Movimento através da membrana", sub: "passivo, ativo e em massa",
    body: `
      <p class="lede">Uma substância atravessa a membrana a favor do seu gradiente de concentração, sem custo, ou contra ele, com custo.</p>
      <p>O <b>transporte passivo</b> é o movimento líquido de moléculas da concentração alta para a baixa, sem gasto de energia metabólica. As moléculas atravessam nos dois sentidos (em vermelho, à esquerda), mas mais moléculas passam do lado mais cheio, então o fluxo líquido segue o gradiente até as concentrações se igualarem. A difusão pela bicamada e a difusão facilitada por proteínas (2.6) são passivas.</p>
      <p>O <b>transporte ativo</b> move moléculas da concentração baixa para a alta. Precisa de energia fornecida diretamente, geralmente do ATP, e de uma proteína transportadora: a bomba (em azul, no centro). A bomba de sódio e potássio (2.8) é o exemplo que você precisa conhecer.</p>
      <p>A permeabilidade seletiva somada ao transporte ativo é o modo como a célula constrói e mantém <b>gradientes de concentração</b> através de suas membranas.</p>
      <p>Moléculas e partículas grandes são transportadas em bloco, em vesículas, e isso também gasta energia. Na <b>exocitose</b>, uma vesícula se funde com a membrana plasmática e libera seu conteúdo para fora: é como as células secretam proteínas, como os hormônios. Na <b>endocitose</b>, a membrana se dobra para dentro ao redor do material e se destaca como uma vesícula: <b>fagocitose</b> (partículas, células inteiras), <b>pinocitose</b> (líquido), <b>endocitose mediada por receptor</b> (moléculas específicas ligadas a receptores).</p>
    `,
    cam: { target: [ST.trans + 0.3, 0, 0], az: 0, el: 6, dist: 41 }, lit: 'diffuse', look: {}, scene: 'trans',
    fig: "A favor, contra e em massa",
  },
  {
    kicker: '2.6', title: "Difusão facilitada", sub: "a favor do gradiente, através de proteínas",
    body: `
      <p class="lede">Íons e moléculas polares grandes precisam de uma proteína de membrana para atravessar. Quando se movem a favor do gradiente por uma delas, é a <b>difusão facilitada</b>: passiva, sem ATP.</p>
      <p>As <b>proteínas de canal</b> formam poros. Íons carregados, incluindo Na<sup>+</sup> e K<sup>+</sup>, precisam de canais para atravessar. Muitos canais deixam passar só um tipo de íon: na figura, o canal de K<sup>+</sup> deixa o K<sup>+</sup> (azul) sair, a favor do gradiente, mas não o Na<sup>+</sup> (vermelho). Muitos canais são <b>controlados</b> (com comporta) e só se abrem em resposta a um sinal.</p>
      <p>As <b>aquaporinas</b> são canais para a água. Grandes quantidades de água atravessam a membrana por elas, em fila única, por osmose.</p>
      <p>As <b>proteínas carreadoras</b> ligam uma molécula, como a glicose, de um lado, mudam de forma e a liberam do outro. Mover-se a favor do gradiente desse modo continua sendo passivo.</p>
      <p>Como os íons têm carga, seu movimento pelos canais pode deixar um lado da membrana mais positivo que o outro: a membrana fica <b>polarizada</b>.</p>
    `,
    cam: { target: [ST.facil, 0.1, 0], az: 0, el: 7, dist: 30 }, lit: 'channel', look: {}, scene: 'facil',
    fig: "Um canal de K⁺ e uma aquaporina",
  },
  {
    kicker: '2.7', title: "Tonicidade e potencial hídrico", sub: "para onde a água se move",
    body: `
      <p class="lede">A <b>osmose</b> é a difusão da água através de uma membrana seletivamente permeável. A água se move em direção ao lado com mais soluto dissolvido.</p>
      <p>Em comparação com uma célula, uma solução é <b>hipotônica</b> (menos soluto: a água entra), <b>isotônica</b> (igual: sem movimento líquido) ou <b>hipertônica</b> (mais soluto: a água sai). Na figura, o banho varia de ${M.TON.lo} M a ${M.TON.hi} M em torno dos ${M.TON.C0} M das células.</p>
      <p>O <b>potencial hídrico</b>, Ψ, expressa isso em números. A água se move do Ψ maior para o Ψ menor.</p>
      <div class="eq">${tex(String.raw`\Psi = \Psi_s + \Psi_p, \qquad \Psi_s = -iCRT`)}</div>
      <p><i>i</i> é a constante de ionização (1 para a sacarose, 2 para o NaCl), <i>C</i> é a concentração molar, <i>R</i> = ${R} L·bar/(mol·K), <i>T</i> em kelvins. A água pura em um béquer aberto tem Ψ = 0; o soluto torna Ψ<sub>s</sub> negativo; a pressão Ψ<sub>p</sub> aumenta Ψ.</p>
      <p><b>Exemplo.</b> Uma solução de sacarose de ${M.BATH.C} M, aberta ao ar, a ${TK - 273} °C:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Psi_s &= -(${M.BATH.i})(${M.BATH.C})(${R})(${TK}) \\ &= ${t(M.BATH_PSI)}\ \text{bar} = \Psi\end{aligned}`)}</div>
      <p>Uma célula vegetal com Ψ<sub>s</sub> = ${f(M.PCELL.psiS, 1)} bar e Ψ<sub>p</sub> = +${f(M.PCELL.psiP, 1)} bar tem Ψ = ${f(M.PCELL_PSI, 1)} bar. Colocada nesta solução, ela perde água: ${f(M.PCELL_PSI, 1)} é maior que ${f(M.BATH_PSI)}.</p>
      <p>Uma célula animal não tem parede: em uma solução hipotônica, incha e pode estourar; em uma hipertônica, murcha. Uma célula vegetal em uma solução hipotônica pressiona a membrana contra a parede e fica <b>túrgida</b>, seu estado saudável; em uma hipertônica, o citoplasma se afasta da parede: a <b>plasmólise</b>.</p>
      <p>A <b>osmorregulação</b> mantém em equilíbrio a água e os solutos: protistas de água doce bombeiam água para fora com vacúolos contráteis; os animais regulam os solutos no sangue.</p>
    `,
    cam: { target: [ST.tonic, 0.2, 0], az: 8, el: 12, dist: 33 }, lit: 'acell', look: {}, scene: 'tonic',
    fig: "Células em uma solução que muda",
  },
  {
    kicker: '2.8', title: "A bomba de sódio-potássio", sub: "transporte ativo, um ATP de cada vez",
    body: `
      <p class="lede">A ATPase de Na<sup>+</sup>/K<sup>+</sup> move ${M.PUMP.na} Na<sup>+</sup> para fora da célula e ${M.PUMP.k} K<sup>+</sup> para dentro para cada ATP que usa, ambos contra seus gradientes.</p>
      <table class="data">
        <tr><th>etapa</th><th></th></tr>
        ${M.PUMP_STEPS.map(([, s], k) => `<tr><td>${k + 1}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p>A energia vai para a forma da bomba: o ATP transfere seu último fosfato à bomba, que muda de forma e se abre para o exterior; quando o fosfato sai, ela volta à forma anterior.</p>
      <table class="data">
        <tr><th>típico</th><th>fora</th><th>dentro</th></tr>
        <tr><td>Na<sup>+</sup> (mM)</td><td>${M.PUMP.naOut}</td><td>${M.PUMP.naIn}</td></tr>
        <tr><td>K<sup>+</sup> (mM)</td><td>${M.PUMP.kOut}</td><td>${M.PUMP.kIn}</td></tr>
      </table>
      <p>Cada ciclo move ${M.NET_CHARGE} de carga positiva a mais para fora do que para dentro. Com o K<sup>+</sup> vazando para fora pelos canais, isso mantém o interior da célula negativo: um <b>potencial de membrana</b>, de cerca de ${M.PUMP.rest} mV em um neurônio em repouso.</p>
      <p>Sem ATP, a bomba para e os gradientes se dissipam por difusão.</p>
    `,
    cam: { target: [ST.pump, 0, 0], az: 0, el: 6, dist: 26 }, lit: 'pump', look: {}, scene: 'pump',
    fig: "A bomba de Na⁺/K⁺",
  },
  {
    kicker: '2.9', title: "Compartimentos", sub: "as membranas mantêm as reações separadas",
    body: `
      <p class="lede">As membranas internas dividem uma célula eucariótica em compartimentos, cada um com suas próprias condições e enzimas.</p>
      <p><b>Menos reações concorrentes.</b> Um lisossomo mantém suas enzimas hidrolíticas, que digeririam a célula, atrás de uma membrana, a pH ${M.LYSO.pH}, contra ${M.LYSO.cyto} do citosol. Isso é ${tex.inline(String.raw`10^{${M.LYSO.cyto} - ${M.LYSO.pH}} \approx ${Math.round(M.H_RATIO)}`)} vezes a concentração de H<sup>+</sup>. As enzimas funcionam melhor em pH ácido, então as que vazam para o citosol causam pouco dano.</p>
      <p><b>Mais superfície.</b> Muitas reações ocorrem em membranas, então a área da membrana as limita. A membrana interna da mitocôndria é dobrada em cristas; na figura, as dobras dão a ela ${f(M.FOLD_GAIN, 1)} vezes a área da membrana externa lisa. Os cloroplastos empilham tilacoides da mesma forma.</p>
      <p>Duas membranas também criam dois espaços: a mitocôndria tem um <b>espaço intermembranas</b> e uma <b>matriz</b> interna, e o capítulo 3 usa a diferença entre eles.</p>
    `,
    cam: { target: [ST.comp, 0.1, 0], az: 10, el: 10, dist: 26 }, lit: 'cristae', look: {}, scene: 'comp',
    fig: "Dobras e compartimentos",
  },
  {
    kicker: '2.10', title: "De onde vieram as organelas", sub: "endossimbiose",
    body: `      <p class="lede">As mitocôndrias e os cloroplastos já foram procariontes de vida livre, incorporados por uma célula hospedeira ancestral e mantidos: a <b>endossimbiose</b>.</p>
      <p>Na figura, uma célula hospedeira engloba uma bactéria aeróbica. Ela não é digerida; vive dentro de uma membrana da hospedeira e se divide. Seus descendentes são as mitocôndrias. Mais tarde, na linhagem que levou às plantas e às algas, uma célula que já tinha mitocôndrias incorporou uma bactéria fotossintetizante (uma cianobactéria): o ancestral dos cloroplastos.</p>
      <table class="data">
        <tr><th>evidência</th><th>mitocôndrias e cloroplastos</th></tr>
        <tr><td>membranas</td><td>duas: a interna vem da bactéria, a externa vem da hospedeira</td></tr>
        <tr><td>DNA</td><td>próprio, circular, como o de uma bactéria</td></tr>
        <tr><td>ribossomos</td><td>próprios, semelhantes aos ribossomos bacterianos</td></tr>
        <tr><td>reprodução</td><td>dividem-se por fissão, como as bactérias, separadamente da divisão da célula</td></tr>
        <tr><td>tamanho</td><td>parecido com o de uma bactéria</td></tr>
      </table>
      <p>Os procariontes não têm organelas internas delimitadas por membrana, mas têm regiões internas com estruturas e funções especiais, como o nucleoide, onde fica o DNA. As células eucarióticas guardam o DNA em um núcleo e realizam suas reações em organelas delimitadas por membrana.</p>`,
    cam: { target: [ST.endo + 0.6, 0.1, 0], az: 30, el: 16, dist: 30 }, lit: 'bact', look: {}, scene: 'endo',
    fig: "Endossimbiose",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const stageName = u => M.ROUTE[M.vesStage(u)];
export const PLATES = {
  membrane: { text: "A membrana plasmática: uma bicamada de fosfolipídios com proteínas, envolvendo o citoplasma. Ela decide o que entra e o que sai.", facts: () => [["feito de", "fosfolipídios, proteínas, colesterol, carboidratos"], ['in', "todas as células"]] },
  nucleus: { text: "O núcleo contém o DNA da célula. Seu envoltório é uma membrana dupla com poros; o nucléolo, escuro, é onde os ribossomos são montados.", facts: () => [['membranes', '2'], ["em procariontes", "nenhum: DNA em um nucleoide"]] },
  rer: { text: "RE rugoso: lâminas de membrana contínuas com o envoltório nuclear, cobertas de ribossomos. As proteínas produzidas aqui entram no RE, para serem dobradas e enviadas adiante em vesículas.", facts: () => [['ribosomes', 'bound'], ['makes', "proteínas secretadas e de membrana"]] },
  ser: { text: "RE liso: túbulos sem ribossomos. Produz lipídios e desintoxica drogas e venenos.", facts: () => [['ribosomes', 'none']] },
  golgi: { text: "O complexo de Golgi: uma pilha de sacos achatados. As vesículas do RE chegam à face cis; as proteínas são modificadas ao passar e saem pela face trans em novas vesículas.", facts: s => [["vesícula 1", stageName(M.vesU(s.c, 0))], ["vesícula 2", stageName(M.vesU(s.c, 1))], ["vesícula 3", stageName(M.vesU(s.c, 2))]] },
  vesicles: { text: "As vesículas de transporte brotam de uma membrana e se fundem com a seguinte, levando proteínas pelo sistema de endomembranas. Na membrana plasmática, elas se esvaziam para fora: exocitose.", facts: s => [0, 1, 2].map(k => [`vesicle ${k + 1}`, stageName(M.vesU(s.c, k))]) },
  mito: { text: "Mitocôndrias: uma membrana externa lisa e uma interna dobrada. Produzem a maior parte do ATP da célula.", facts: () => [['membranes', '2'], ["DNA próprio", "sim, circular"]] },
  lyso: { text: "Lisossomos: sacos de membrana com enzimas hidrolíticas que digerem alimento, reciclam organelas velhas e ajudam na apoptose.", facts: () => [['inside', `pH ${M.LYSO.pH}`]] },
  ribo: { text: "Ribossomos livres, no citosol: rRNA e proteína, sem membrana. Produzem proteínas que permanecem no citosol.", facts: () => [['size', "25 nm"], ['in', "todas as células"]] },
  wall: { text: "A parede celular, fora da membrana plasmática: de celulose nas plantas. Dá forma à célula e resiste à pressão da água em seu interior.", facts: () => [['plants', 'cellulose'], ['fungi', 'chitin'], ['bacteria', 'peptidoglycan']] },
  vacuole: { text: "O vacúolo central, delimitado por uma membrana chamada tonoplasto. Armazena água, íons e resíduos; a água que o pressiona para fora dá turgor à célula.", facts: () => [["fração da célula (figura)", pct(M.VAC_SHARE)], ["em células animais", "pequenos, vários"]] },
  pnucleus: { text: "O núcleo de uma célula vegetal, empurrado para a borda pelo vacúolo.", facts: () => [] },
  chloro: { text: "Cloroplastos: membrana dupla, com tilacoides empilhados no interior. A fotossíntese acontece aqui. Eles são levados pelo citoplasma em movimento ao redor do vacúolo.", facts: s => [["uma volta", `${M.PLANT.stream} s`], ['membranes', "2 (mais tilacoides)"]] },
  pmito: { text: "As células vegetais têm mitocôndrias além de cloroplastos: elas também respiram.", facts: () => [] },
  cube: { text: "Uma célula cúbica de lado s. Sua superfície cresce como s², seu volume como s³.", facts: s => { const x = M.sizeS(s.c); return [['side', `${f(x)} µm`], ["superfície 6s²", `${f(M.sa(x), 1)} µm²`], ["volume s³", `${f(M.vol(x), 1)} µm³`]]; } },
  ratio: { text: "SA:V = 6/s para um cubo: cada vez que o lado dobra, a razão cai pela metade.", facts: s => { const x = M.sizeS(s.c); return [['side', `${f(x)} µm`], ['SA:V', `${f(M.ratio(x))} µm⁻¹`]]; } },
  lipids: { text: "Fosfolipídios: as cabeças hidrofílicas ficam voltadas para a água dos dois lados; as caudas hidrofóbicas se encontram no meio. Elas se deslocam lateralmente em sua própria camada.", facts: () => [['heads', "hidrofílica (fosfato)"], ['tails', "hidrofóbica (ácidos graxos)"]] },
  proteins: { text: "As proteínas integrais atravessam a bicamada: aminoácidos hidrofóbicos onde tocam as caudas, hidrofílicos onde tocam a água. Elas se deslocam pelo lipídio.", facts: () => [['jobs', "transporte, receptores, enzimas, fixação"]] },
  glyco: { text: "Glicoproteínas: proteínas com cadeias de carboidratos, sempre na face externa. As células se reconhecem por elas.", facts: () => [] },
  peripheral: { text: "As proteínas periféricas ficam sobre uma superfície da membrana, ligadas às cabeças dos lipídios ou a proteínas integrais, não no núcleo hidrofóbico.", facts: () => [] },
  pbilayer: { text: "O núcleo apolar da bicamada é a barreira: deixa passar pequenas moléculas apolares e barra íons e grandes moléculas polares.", facts: () => M.PERM.map(p => [p.name.replace(/<[^>]+>/g, ''), p.crosses]) },
  nonpolar: { text: "O₂ e CO₂: pequenos e apolares, dissolvem-se nas caudas lipídicas e se difundem diretamente através da membrana.", facts: () => [['crosses', 'freely']] },
  water: { text: "A água é pequena, mas polar. Um pouco atravessa a própria bicamada (uma das três aqui); a maior parte passa por aquaporinas.", facts: () => [['crosses', 'slowly']] },
  polar: { text: "A glicose é grande e polar: o núcleo hidrofóbico a barra. Ela atravessa por proteínas transportadoras.", facts: () => [['crosses', "somente com uma proteína"]] },
  ions: { text: "Os íons têm carga e uma camada de água; não conseguem entrar no núcleo apolar. Atravessam por canais e bombas.", facts: () => [['crosses', "somente com uma proteína"]] },
  diffuse: { text: "Difusão: as moléculas vagam ao acaso e cruzam nos dois sentidos, mas mais delas cruzam do lado mais concentrado, então o movimento líquido é a favor do gradiente.", facts: () => [["fora (mostrado)", `${M.TRANS.top}`], ["dentro (mostrado)", `${M.TRANS.bottom}`], ['energy', 'none']] },
  active: { text: "Uma bomba leva moléculas de baixa para alta concentração, contra o gradiente. Precisa de ATP.", facts: () => [['outside', `${M.TRANS.pumpedTop}`], ['inside', `${M.TRANS.pumpedBottom}`], ['energy', 'ATP']] },
  exocyt: { text: "Exocitose: uma vesícula se funde com a membrana plasmática e libera seu conteúdo para fora. As células secretam proteínas assim.", facts: () => [["precisa de energia", 'yes']] },
  endocyt: { text: "Endocitose: a membrana se dobra ao redor do material e se destaca como uma vesícula. Fagocitose, pinocitose e endocitose mediada por receptor são tipos dela.", facts: () => [["precisa de energia", 'yes']] },
  channel: { text: "Um canal de K⁺: um poro revestido de proteína. O K⁺, em alta concentração dentro, sai por ele em fila única. Ele é seletivo: o Na⁺ não passa.", facts: s => [["K⁺ que passou (desde o início)", `${M.kThrough(s.c)}`], ['energy', "nenhum: passivo"]] },
  aqua: { text: "Uma aquaporina: um canal para a água. Aqui a célula está em uma solução hipotônica, então a água entra.", facts: () => [["por ciclo (mostrado)", `${M.FACIL.wPer} H₂O`]] },
  kions: { text: "Íons K⁺: muitos dentro, poucos fora. Por um canal aberto, eles saem, a favor do gradiente.", facts: () => [] },
  naions: { text: "Íons Na⁺: muitos fora, poucos dentro. Este canal não os deixa passar.", facts: () => [] },
  wfile: { text: "Moléculas de água passando pela aquaporina em fila única, do maior potencial hídrico (fora) para o menor (dentro).", facts: () => [] },
  bath: { text: "O banho: sua concentração de solutos oscila acima e abaixo da concentração das próprias células.", facts: s => { const C = M.cOut(s.c); return [['concentration', `${f(C)} M`], ["Ψ = −CRT", `${f(M.psiOut(s.c))} bar`], ["para a célula animal agora", M.tonicity(C, M.cIn(s.c))]]; } },
  acell: { text: "Uma célula animal não tem parede. A água entra quando o banho é hipotônico (a célula incha) e sai quando é hipertônico (a célula murcha). Seus solutos permanecem, então sua concentração acompanha seu volume.", facts: s => [["concentração na célula", `${f(M.cIn(s.c))} M`], ["Ψ da célula", `${f(M.psiCell(s.c))} bar`], ["Ψ do banho", `${f(M.psiOut(s.c))} bar`], ['volume', `${f(M.volFactor(s.c))} × o normal`]] },
  pcell: { text: "Uma célula vegetal. Em um banho hipotônico, ela enche a parede e a pressão aumenta (túrgida); em um hipertônico, o protoplasto se afasta da parede (plasmólise).", facts: s => [["Ψp (pressão)", `${f(M.plantPsiP(s.c))} bar`], ["volume do protoplasto", `${f(M.plantVol(s.c))} × cheia`]] },
  pump: { text: "A bomba de Na⁺/K⁺: uma proteína que se abre alternadamente para o citoplasma e para o exterior, movida pela fosforilação a partir do ATP.", facts: s => [['now', M.pumpStep(s.c)], ['cycles', `${M.pumpCycles(s.c)}`]] },
  na: { text: "Na⁺: 3 bombeados para fora por ciclo, contra o gradiente (mais fora).", facts: s => [["bombeado para fora", `${M.PUMP.na * M.pumpCycles(s.c)}`], ["fora / dentro", `${M.PUMP.naOut} / ${M.PUMP.naIn} mM`]] },
  k: { text: "K⁺: 2 bombeados para dentro por ciclo, contra o gradiente (mais dentro).", facts: s => [["bombeado para dentro", `${M.PUMP.k * M.pumpCycles(s.c)}`], ["dentro / fora", `${M.PUMP.kIn} / ${M.PUMP.kOut} mM`]] },
  atp: { text: "O ATP cede seu último fosfato à bomba; o ADP sai. Um ATP por ciclo.", facts: s => [["ATP usado", `${M.pumpCycles(s.c)}`]] },
  mitoc: { text: "Uma mitocôndria, em corte: a membrana externa, a membrana interna dobrada e seu próprio DNA circular na matriz.", facts: () => [["área externa (figura)", `${f(M.OUTER_AREA, 1)}`], ["área interna (figura)", `${f(M.INNER_AREA, 1)}`]] },
  cristae: { text: "As cristas: dobras da membrana interna. As enzimas que produzem ATP ficam nelas, então mais dobras significam mais enzimas.", facts: () => [["dobras (figura)", `${M.MITO.n}`], ["área interna ÷ externa", `${f(M.FOLD_GAIN, 2)}`]] },
  lysoc: { text: "Um lisossomo: enzimas hidrolíticas (em vermelho) em um compartimento ácido, isolado do resto da célula.", facts: () => [["pH interno", `${M.LYSO.pH}`], ["pH do citosol", `${M.LYSO.cyto}`], ["razão de H⁺", `≈ ${Math.round(M.H_RATIO)}×`]] },
  cargo: { text: "Um vacúolo alimentar se funde com o lisossomo; seu polímero é hidrolisado em monômeros que a célula pode usar.", facts: () => [] },
  host: { text: "A hospedeira: uma célula ancestral, maior que a bactéria, que a incorporou por englobamento.", facts: () => [] },
  bact: { text: "A bactéria aeróbica: mantida, não digerida. Ela fica dentro de duas membranas, a sua e uma da hospedeira, e conserva seu próprio DNA e seu modo de se dividir.", facts: s => [['now', M.endoStep(s.c)]] },
  mitos: { text: "Mitocôndrias: descendentes de bactérias englobadas. Duas membranas, DNA circular e ribossomos próprios; dividem-se por fissão.", facts: () => [] },
};
