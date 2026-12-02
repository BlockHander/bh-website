// Chapter 3, page by page: drag. Pressure drag and skin friction; the boundary layer; laminar and turbulent friction;
// separation; streamlining; the drag crisis. Every number from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { ST } from './world.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const e = (x, n = 2) => { const p = Math.floor(Math.log10(x)); return `${(x / 10 ** p).toFixed(n)} × 10<sup>${p}</sup>`; };
const at = (k, dx = 0, dy = 0, dz = 0) => [ST[k] + dx, dy, dz];
const P = M.PLATE;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Arrasto", sub: "arrasto de pressão e atrito superficial",
    body: `
      <p class="lede">O escoamento ideal, sem viscosidade, não dá nenhum arrasto a um corpo. O ar real é um pouco viscoso, e essa viscosidade causa arrasto de duas maneiras.</p>
      <p><b>Atrito superficial</b>: o ar roça ao longo da superfície. <b>Arrasto de pressão</b> (ou arrasto de forma): o escoamento se descola atrás do corpo e deixa uma esteira onde a pressão fica baixa, de modo que o empurrão na frente não é equilibrado pelo empurrão atrás.</p>
      <p>A mesma placa quadrada de 1 m em um vento de ${P.V} m/s ao nível do mar (<i>q</i> = ${f(P.q, 1)} Pa):</p>
      <table class="data">
        <tr><th></th><th>principalmente</th><th>arrasto</th></tr>
        <tr><td>de frente</td><td>pressão, <i>C<sub>D</sub></i> ≈ ${P.CD_NORMAL}</td><td>${f(P.Dn, 1)} N</td></tr>
        <tr><td>de perfil</td><td>atrito, nas duas faces</td><td>${f(P.Df, 3)} N</td></tr>
      </table>
      <p>Cerca de ${Math.round(P.ratio / 10) * 10} vezes menos de perfil. O arrasto se escreve como a sustentação, um coeficiente vezes a pressão dinâmica e uma área:</p>
      <div class="eq">${tex(String.raw`D = q_\infty S\, C_D`)}</div>
      <p class="hintline">Setas de arrasto: de frente, 8 cm por newton; de perfil, dez vezes mais compridas, para que se vejam.</p>`,
    cam: { target: at('kinds', 0.4, 1.5), az: -18, el: 12, dist: 16 }, lit: 'kinds', scene: 'kinds', look: {},
    fig: "A mesma placa, de frente e de perfil",
  },
  {
    kicker: '3.1', title: "A camada limite", sub: "onde mora a viscosidade",
    body: `
      <p class="lede">O ar que toca uma superfície gruda nela: sua velocidade ali é zero (a <b>condição de não deslizamento</b>). Um pouco mais longe, ele se move com a velocidade total da corrente. A camada fina entre os dois, onde a velocidade sobe a partir de zero, é a <b>camada limite</b>, e quase todo o atrito acontece nela.</p>
      <p>Em uma placa plana, ela começa com espessura nula no bordo de ataque e engrossa a jusante. Quando é laminar, sua espessura (até 99% da velocidade da corrente) é, segundo Blasius,</p>
      <div class="eq">${tex(String.raw`\delta \approx \frac{5.0\,x}{\sqrt{Re_x}}, \qquad Re_x = \frac{\rho V x}{\mu}`)}</div>
      <p>ou seja, cresce como √<i>x</i>. Ao longo da placa de 1 m, a ${P.V} m/s, ela chega a apenas ${f(M.deltaLam(1) * 1000, 1)} mm no bordo de fuga (<i>Re</i> = ${e(P.Re)}). A figura a desenha 40 vezes mais espessa.</p>
      <p>Fora da camada, o escoamento é quase ideal, e por isso a teoria não viscosa do capítulo anterior acertou a sustentação. Dentro dela, a tensão de cisalhamento na parede τ<sub><i>w</i></sub> = μ(∂<i>u</i>/∂<i>y</i>) é o atrito superficial.</p>
      <p class="hintline">Setas azuis: a velocidade em cada altura. A sonda vermelha desliza e mede δ.</p>`,
    cam: { target: at('layer', 0, 1.0), az: -10, el: 8, dist: 13.5 }, lit: 'layer', scene: 'layer', look: {},
    fig: "A camada limite ao longo de uma placa",
  },
  {
    kicker: '3.2', title: "Laminar e turbulenta", sub: "camadas lisas, depois turbilhões",
    body: `
      <p class="lede">Perto do bordo de ataque, a camada limite é <b>laminar</b>: lâminas lisas de ar deslizando umas sobre as outras. Mais adiante, pequenas perturbações crescem e ela se torna <b>turbulenta</b>, cheia de turbilhões. Em uma placa lisa, a mudança, a <b>transição</b>, ocorre em cerca de <i>Re<sub>x</sub></i> = ${e(M.RE_CRIT, 0)}; a rugosidade ou uma corrente perturbada a antecipam.</p>
      <p>Uma camada turbulenta é mais espessa, e seus turbilhões levam ar rápido para perto da parede, de modo que seu perfil é mais cheio ali e ela atrita mais. O coeficiente de atrito em uma placa inteira de comprimento <i>L</i>:</p>
      <div class="eq">${tex(String.raw`C_f = \frac{1.328}{\sqrt{Re_L}}\ \ \text{laminar}, \qquad C_f \approx \frac{0.074}{Re_L^{1/5}}\ \ \text{turbulent}`)}</div>
      <p>Em <i>Re<sub>L</sub></i> = 10⁶: ${f(M.cfLam(1e6) * 1000, 2)} × 10⁻³ laminar contra ${f(M.cfTurb(1e6) * 1000, 2)} × 10⁻³ turbulento, ${f(M.cfTurb(1e6) / M.cfLam(1e6), 1)} vezes mais. Uma placa lisa real é laminar até o ponto de transição e turbulenta depois dele (o ponto vermelho).</p>`,
    cam: { target: at('cf', 0.8, 2.0), az: -6, el: 5, dist: 21 }, lit: 'cf', scene: 'cf', look: {},
    fig: "Atrito em função do número de Reynolds",
  },
  {
    kicker: '3.3', title: "Separação", sub: "quando o escoamento se descola",
    body: `
      <p class="lede">Na parte de trás de um corpo, a pressão volta a subir: é o <b>gradiente adverso de pressão</b>. A corrente livre tem momento suficiente para vencê-lo; o ar lento, no fundo da camada limite, não tem. Ele para, inverte o sentido e o escoamento <b>se separa</b> da superfície, deixando uma esteira larga e turbulenta.</p>
      <p>No escoamento ideal (à esquerda), a pressão em torno de um cilindro é <i>C<sub>p</sub></i> = 1 − 4 sen²θ, igual na frente e atrás, então os empurrões se cancelam: <i>c<sub>d</sub></i> = 0.</p>
      <p>No escoamento real, com números de Reynolds comuns (à direita), a camada se separa perto de θ = ${f(M.CYL.sep / Math.PI * 180, 0)}° e toda a parte de trás fica na esteira, com <i>C<sub>p</sub></i> ≈ ${f(M.CYL.cpBase, 1)}. A frente ainda empurra e a parte de trás agora puxa. Integrar essa pressão simplificada dá <i>c<sub>d</sub></i> = ${f(M.CD_REAL, 2)}, perto dos ≈ ${M.CD_CYL_MEASURED} medidos para cilindros longos:</p>
      <div class="eq">${tex(String.raw`c_d = \tfrac12 \oint C_p \cos\theta\, d\theta`)}</div>
      <p>A separação também é o que faz uma asa estolar: além do ângulo de estol, a camada deixa a superfície superior.</p>`,
    cam: { target: at('separation', 0.6, 1.8), az: -4, el: 8, dist: 21 }, lit: 'separation', scene: 'separation', look: {},
    fig: "Escoamento ideal e separado em torno de um cilindro",
  },
  {
    kicker: '3.4', title: "Perfilamento", sub: "deixe a pressão se recuperar",
    body: `
      <p class="lede">A cura para o arrasto de pressão é uma cauda longa e suavemente afilada. A pressão pode então subir devagar o bastante para que a camada limite permaneça colada quase até o fim, e a parte de trás é empurrada para a frente quase tão forte quanto a frente é empurrada para trás.</p>
      <p>O preço é mais superfície, portanto mais atrito; mas o atrito é bem menor. Um suporte bem perfilado acaba com cerca do mesmo arrasto de um fio redondo com mais ou menos um décimo de sua espessura, e é por isso que suportes e fios dos primeiros aviões eram carenados, e por que os perfis de asa têm o formato que têm.</p>
      <p>Em uma seção de asa, os dois tipos são somados como <b>arrasto de perfil</b>, <i>c<sub>d</sub></i>: atrito mais o arrasto de pressão da separação. A sustentação traz mais um tipo em uma asa real, finita (Capítulo 4).</p>`,
    cam: { target: at('streamline', 0.4, 1.6), az: -6, el: 8, dist: 16 }, lit: 'streamline', scene: 'streamline', look: {},
    fig: "Um suporte e um fio, com cerca do mesmo arrasto",
  },
  {
    kicker: '3.5', title: "A crise de arrasto", sub: "por que bolas de golfe têm covinhas",
    body: `
      <p class="lede">O coeficiente de arrasto de uma esfera lisa fica perto de ${f(M.cdSmooth(1e5), 2)} em uma ampla faixa de números de Reynolds e então, em cerca de <i>Re</i> = 3 × 10⁵, cai para mais ou menos um quarto. Essa é a <b>crise de arrasto</b>.</p>
      <p>Abaixo dela, a camada limite laminar se separa cedo, antes do ponto mais largo da esfera, deixando uma esteira larga. Acima dela, a camada se torna turbulenta primeiro. Os turbilhões de uma camada turbulenta continuam levando momento à parede, e ela fica colada à superfície bem além do ponto mais largo; a esteira se estreita e o arrasto de pressão cai, mesmo que o atrito aumente.</p>
      <p>As covinhas fazem a camada virar turbulenta mais cedo. Uma bola de golfe (${f(M.GOLF.d * 1000, 1)} mm) lançada a ${M.GOLF.V} m/s tem <i>Re</i> = ${e(M.GOLF.Re)}, abaixo da crise de uma esfera lisa mas acima da de uma bola com covinhas, então as covinhas reduzem seu arrasto à metade, aproximadamente, e ela voa bem mais longe.</p>
      <p class="hintline">As curvas são esboços das tendências medidas, não dados. A esteira cinza se estreita depois da crise.</p>`,
    cam: { target: at('crisis', -0.4, 2.0), az: -6, el: 5, dist: 20 }, lit: 'crisis', scene: 'crisis', look: {},
    fig: "O arrasto de uma esfera em função do número de Reynolds",
  },
];

export const PLATES = {
  kinds: { text: `De frente, o ar se acumula na frente (alta pressão) e rodopia em uma esteira atrás (baixa pressão). De perfil, ele só roça as duas faces. Mesma placa, mesmo vento, arrastos centenas de vezes diferentes.`,
    facts: () => [["q a 5 m/s", `${f(P.q, 2)} Pa`], ["de frente: C_D q S", `${P.CD_NORMAL} × ${f(P.q, 2)} × 1 = ${f(P.Dn, 1)} N`], ["de perfil: 2 C_f q S", `2 × ${f(M.cfLam(P.Re), 5)} × ${f(P.q, 2)} = ${f(P.Df, 3)} N`], ['Re_L', e(P.Re)]] },
  layer: { text: `Cada conjunto de setas é o perfil de velocidade em um ponto: zero na parede, os 5 m/s completos na borda vermelha. A camada engrossa ao avançar porque o arrasto da parede se espalha para fora por cada vez mais ar.`,
    facts: s => { const x = M.probeX(s.c); return [["sonda em x", `${f(x, 2)} m`], ['Re_x', e(M.reOf(M.PLATE.V, x))], ["δ = 5.0x/√Re_x", `${f(M.deltaLam(x) * 1000, 2)} mm`], ["cisalhamento na parede τ_w", `${f(M.tauW(x), 4)} Pa`]]; } },
  cf: { text: `A curva azul é uma placa laminar, a de tinta é uma placa turbulenta desde o bordo de ataque. Uma placa lisa real começa laminar; depois da transição, passa um pouco abaixo da curva turbulenta, por 1700/Re.`,
    facts: s => { const Re = M.cfRe(s.c); return [['Re_L', e(Re)], ["C_f laminar", `${f(M.cfLam(Re) * 1000, 3)} × 10⁻³`], ["C_f turbulento", `${f(M.cfTurb(Re) * 1000, 3)} × 10⁻³`], ["uma placa lisa", `${f(M.cfPlate(Re) * 1000, 3)} × 10⁻³`]]; } },
  separation: { text: `As setas mostram C_p em torno de cada cilindro, em vermelho onde há sucção. À esquerda, o padrão é simétrico como um espelho, da frente para trás: sem arrasto. À direita, a metade de trás fica na esteira, com sucção quase uniforme, e o cilindro é puxado a jusante.`,
    facts: () => [["c_d ideal", f(Math.abs(M.CD_IDEAL), 3)], ["ângulo de separação", `${f(M.CYL.sep / Math.PI * 180, 0)}°`], ["pressão de base C_p", f(M.CYL.cpBase, 1)], ["c_d simplificado", f(M.CD_REAL, 2)], ["medido, cilindro longo", `≈ ${M.CD_CYL_MEASURED}`]] },
  streamline: { text: `O ar do suporte deixa a cauda suavemente e quase sem perturbação; o fio, embora pequeno, deixa uma esteira tão larga quanto ele. Setas vermelhas iguais: mais ou menos o mesmo arrasto.`,
    facts: () => [['strut', "colado quase até a cauda; principalmente atrito"], ['wire', "separado; principalmente arrasto de pressão"], ["razão de espessuras para arrasto igual", `cerca de ${M.STRUT.ratio} : 1`]] },
  crisis: { text: `A seta de arrasto e a esteira seguem a curva da esfera lisa. Depois da crise, a camada turbulenta se mantém colada na parte de trás, a esteira diminui e o arrasto cai cerca de três quartos.`,
    facts: s => { const Re = M.crisisRe(s.c); return [["Re", e(Re)], ["C_D liso (esboço)", f(M.cdSmooth(Re), 2)], ["C_D com covinhas (esboço)", f(M.cdDimpled(Re), 2)], ["Re de uma tacada de golfe", e(M.GOLF.Re)]]; } },
};
