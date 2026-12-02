// Chapter 1, page by page: air in flight. Text on the left page; on the right, the camera, the lit scene and what is
// shown. Fluid basics (pressure, continuity, Bernoulli) are the Fluids book's; this chapter starts where air meets a
// wing. Every number from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { ST } from './world.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const g = (x, n = 0) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');   // 101 325
const at = (k, dx = 0, dy = 0, dz = 0) => [ST[k] + dx, dy, dz];
const A0 = M.isa(0), A11 = M.isa(11000);

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "O ar em voo", sub: "o vento relativo",
    body: `
      <p class="lede">A <b>aerodinâmica</b> estuda as forças que o ar exerce sobre um corpo que se move nele: a sustentação, que mantém um avião no ar, e o arrasto, que o freia.</p>
      <p>Só o movimento <i>relativo</i> importa. Uma asa voando a ${M.AIRSPEED} m/s em ar parado sente exatamente as forças de uma asa parada com o ar soprando por ela a ${M.AIRSPEED} m/s. Por isso, quem estuda aerodinâmica se senta na asa e vê o ar passar: o ar que chega é o <b>vento relativo</b>, ou <b>corrente livre</b>, com velocidade <i>V</i><sub>∞</sub>. Um túnel de vento é essa ideia construída em aço.</p>
      <p>As ferramentas são as de <a href="/atlas/atlas/pt/physics/fluids/">Fluidos</a>: pressão, continuidade e a equação de Bernoulli ao longo de uma linha de corrente. Este livro as aplica a asas e acrescenta o que o ar faz e a água quase não faz: sua densidade muda com a altitude e, perto da velocidade do som, ele se comprime.</p>
      <p>Um perfil de asa é desenhado com sua <b>corda</b>, do nariz à cauda; o ângulo entre a corda e o vento relativo é o <b>ângulo de ataque</b> α, aqui ${f(M.WIND.alpha * 180 / Math.PI, 0)}°.</p>
      <p class="hintline">Cada ponto azul é uma porção de ar, que se move ao longo de uma linha de corrente exata do escoamento. Clique no perfil para ver o que ele é.</p>`,
    cam: { target: at('wind', 0, 1.6), az: 0, el: 6, dist: 21 }, lit: 'wing', scene: 'wind', look: {},
    fig: "Um perfil de asa mantido no vento",
  },
  {
    kicker: '1.1', title: "A atmosfera padrão", sub: "mais rarefeita e mais fria com a altura",
    body: `
      <p class="lede">As forças em um avião são proporcionais à densidade do ar em que ele voa, e essa densidade cai mais da metade na subida até a altitude de cruzeiro. Os engenheiros projetam para uma média combinada: a <b>atmosfera padrão</b> (Atmosfera Padrão dos EUA, 1976).</p>
      <p>O ar é um gás ideal, e cada camada sustenta o peso do ar acima dela:</p>
      <div class="eq">${tex(String.raw`p = \rho R T, \qquad \frac{dp}{dh} = -\rho g`)}</div>
      <p>com <i>R</i> = ${f(M.R_AIR, 1)} J/(kg·K) para o ar. Na <b>troposfera</b>, a temperatura cai ${f(M.LAPSE * 1000, 1)} K por km até a tropopausa, a ${M.TROPO / 1000} km; acima dela, até 20 km, ela se mantém em ${f(M.T11, 2)} K.</p>
      <table class="data">
        <tr><th><i>h</i></th><th><i>T</i></th><th><i>p</i></th><th>ρ</th></tr>
        ${M.ALTS.map(h => { const a = M.isa(h); return `<tr><td>${h / 1000} km</td><td>${f(a.T, 2)} K</td><td>${g(a.p)} Pa</td><td>${f(a.rho, 4)} kg/m³</td></tr>`; }).join('')}
      </table>
      <p>A densidade cai pela metade em cerca de ${f(M.RHO_HALF / 1000, 1)} km. A 11 km, a asa de um avião de passageiros encontra ar com ${f(A11.rho / A0.rho * 100, 0)}% da densidade que há na pista, então precisa voar mais rápido para a mesma sustentação.</p>
      <p class="hintline">Esquerda: temperatura. Direita: densidade (azul) e pressão (cinza), como frações das do nível do mar.</p>`,
    cam: { target: at('isa', 0, 2.6), az: -8, el: 6, dist: 32 }, lit: 'isa', scene: 'isa', look: {},
    fig: "A atmosfera padrão até 20 km",
  },
  {
    kicker: '1.2', title: "Pressão dinâmica", sub: "o que um tubo de Pitot mede",
    body: `
      <p class="lede">Leve o ar ao repouso e sua pressão sobe ½ρ<i>V</i>². Essa quantidade tem nome, a <b>pressão dinâmica</b>, e quase toda força aerodinâmica é escrita como um coeficiente vezes ela:</p>
      <div class="eq">${tex(String.raw`q_\infty = \tfrac12 \rho_\infty V_\infty^2, \qquad p_0 = p + q`)}</div>
      <p>Um <b>tubo de Pitot estático</b> a lê diretamente. O orifício em seu nariz fica de frente para o vento: o ar ali para (o <b>ponto de estagnação</b>) e o orifício sente a <b>pressão total</b> <i>p</i><sub>0</sub>. Os orifícios laterais sentem a <b>pressão estática</b> <i>p</i>, sem perturbação. A diferença é <i>q</i>, então (a baixa velocidade)</p>
      <div class="eq">${tex(String.raw`V = \sqrt{\frac{2(p_0 - p)}{\rho}}`)}</div>
      <p>Ao nível do mar, ${M.PITOT.vMin} m/s dá <i>q</i> = ${g(M.qAt(M.PITOT.vMin))} Pa (${f(M.dhWater(M.qAt(M.PITOT.vMin)) * 100, 1)} cm de água); ${M.PITOT.vMax} m/s dá ${g(M.qAt(M.PITOT.vMax))} Pa (${f(M.dhWater(M.qAt(M.PITOT.vMax)) * 100, 1)} cm). Quatro vezes a velocidade, dezesseis vezes a pressão.</p>
      <p>Um velocímetro de avião converte <i>q</i> em velocidade usando a densidade do nível do mar. Em altitude, ele indica menos: ${M.EAS} m/s indicados a 10 km são ${f(M.tasFor(M.EAS, 10000), 0)} m/s reais. Mas é <i>q</i> o que a asa sente, e por isso os pilotos voam por ele.</p>
      <p class="hintline">O ramo da pressão total é empurrado para baixo, o da pressão estática sobe. Clique no tubo para ver as leituras.</p>`,
    cam: { target: at('pitot', -0.3, 1.25), az: -10, el: 10, dist: 12.5 }, lit: 'pitot', scene: 'pitot', look: {},
    fig: "Um tubo de Pitot estático e seu manômetro",
  },
  {
    kicker: '1.3', title: "Número de Mach", sub: "a velocidade comparada à do som",
    body: `
      <p class="lede">O ar pode ser comprimido, e quanto um escoamento o comprime depende de como sua velocidade se compara à velocidade com que a notícia da pressão viaja: a <b>velocidade do som</b>,</p>
      <div class="eq">${tex(String.raw`a = \sqrt{\gamma R T}, \qquad M = \frac{V}{a}`)}</div>
      <p>com γ = ${M.GAMMA} para o ar. Ela depende só da temperatura: ${f(A0.a, 1)} m/s ao nível do mar, ${f(A11.a, 1)} m/s no ar frio acima de 11 km.</p>
      <p>Assim, a mesma velocidade é um <b>número de Mach</b> maior em altitude. Um jato mantendo ${M.MACH.V} m/s sobe de <i>M</i> = ${f(M.machAt(M.MACH.V, 0), 3)} na pista para <i>M</i> = ${f(M.machAt(M.MACH.V, 11000), 3)} acima da tropopausa.</p>
      <table class="data">
        <tr><th>regime</th><th><i>M</i></th></tr>
        <tr><td>incompressível, quase</td><td>abaixo de 0.3</td></tr>
        <tr><td>subsônico</td><td>0.3 a cerca de 0.8</td></tr>
        <tr><td>transônico</td><td>cerca de 0.8 a 1.2</td></tr>
        <tr><td>supersônico</td><td>1.2 a 5</td></tr>
        <tr><td>hipersônico</td><td>acima de cerca de 5</td></tr>
      </table>
      <p>O Capítulo 5 trata do que acontece além de <i>M</i> = 1.</p>`,
    cam: { target: at('mach', 0.9, 2.3), az: -6, el: 5, dist: 19 }, lit: 'mach', scene: 'mach', look: {},
    fig: "A velocidade do som cai com a altitude",
  },
  {
    kicker: '1.4', title: "número de Reynolds", sub: "por que um modelo não é um avião pequeno",
    body: `
      <p class="lede">O ar também é um pouco viscoso. O quanto essa viscosidade importa é medido pelo <b>número de Reynolds</b>, a razão entre a inércia do ar e suas forças viscosas:</p>
      <div class="eq">${tex(String.raw`Re = \frac{\rho V L}{\mu}`)}</div>
      <p>Em uma asa, <i>L</i> é a corda. Ao nível do mar, a viscosidade é μ = ${f(M.MU0 * 1e5, 3)} × 10⁻⁵ Pa·s, então uma corda de ${M.RE.chord} m a ${M.RE.V} m/s tem <i>Re</i> = ${f(M.RE_FULL / 1e6, 2)} milhões. Dois escoamentos com a mesma forma, o mesmo <i>Re</i> e o mesmo <i>M</i> são o mesmo escoamento, em escala: é isso que faz os túneis de vento funcionarem.</p>
      <p>O problema: um modelo 1:10 à mesma velocidade tem <i>Re</i> = ${f(M.RE_MODEL / 1e6, 3)} milhões, dez vezes menor, e a fina camada de ar em sua superfície se comporta de outro modo (Capítulo 3). Igualar o <i>Re</i> pela velocidade exigiria ${M.V_MATCH} m/s, Mach ${f(M.M_MATCH, 2)}: o Mach errado. A saída é um ar mais denso: a ${M.P_MATCH} atmosferas (mesma temperatura), ρ é ${M.P_MATCH} vezes maior e o <i>Re</i> coincide. Grandes túneis de pesquisa pressurizam o ar ou o resfriam para aumentar sua densidade.</p>
      <p class="hintline">O ar do modelo (à direita) corre dez vezes mais rápido em torno de um corpo dez vezes menor: o mesmo padrão, mas não o mesmo escoamento viscoso.</p>`,
    cam: { target: at('re', 0.6, 1.5), az: -12, el: 8, dist: 18 }, lit: 're', scene: 're', look: {},
    fig: "Uma asa e seu modelo 1:10",
  },
];

export const PLATES = {
  wing: { text: `O perfil é um aerofólio de Joukowski, uma forma cujo escoamento ideal pode ser escrito exatamente; seu ar é desenhado a partir dessa solução exata. Bem à frente, o ar se move a <i>V</i><sub>∞</sub> em linhas retas; perto do perfil, as linhas de corrente se curvam e se juntam. As forças vêm de como a pressão muda onde elas mudam.`,
    facts: () => [["velocidade da corrente livre", `${M.AIRSPEED} m/s`], ["ângulo de ataque", `${f(M.WIND.alpha * 180 / Math.PI, 0)}°`], ['frame', "a da asa: o ar se move, a asa fica parada"]] },
  isa: { text: `A temperatura cai linearmente na troposfera e fica constante acima de 11 km. A pressão cai porque cada camada sustenta o peso do ar acima dela; a densidade vem de <i>p</i> = ρ<i>RT</i>.`,
    facts: s => { const a = M.isa(M.climbH(s.c)); return [['altitude', `${f(a.h / 1000, 2)} km`], ['T', `${f(a.T, 2)} K`], ['p', `${g(a.p)} Pa`], ['ρ', `${f(a.rho, 4)} kg/m³ = ${f(a.rho / M.SL.rho * 100, 1)}% do nível do mar`]]; } },
  pitot: { text: `O orifício do nariz vê o ar levado ao repouso: pressão total. Os orifícios laterais veem a pressão da própria corrente. O manômetro entre eles tem uma coluna de água cujo peso equilibra a diferença, ½ρ<i>V</i>².`,
    facts: s => { const v = M.pitotV(s.c), qq = M.qAt(v); return [["velocidade do ar V", `${f(v, 1)} m/s`], ["q = ½ρV²", `${g(qq)} Pa`], ["coluna de água Δh = q/(ρ_w g)", `${f(M.dhWater(qq) * 100, 2)} cm`], ["de volta à velocidade √(2q/ρ)", `${f(M.vFromQ(qq), 1)} m/s`]]; } },
  mach: { text: `A velocidade do som acompanha a temperatura: cai com ela na troposfera e fica constante acima. A velocidade do jato é fixa, então seu número de Mach sobe com a altitude.`,
    facts: s => { const h = M.machH(s.c), a = M.isa(h); return [['altitude', `${f(h / 1000, 2)} km`], ['T', `${f(a.T, 2)} K`], ["a = √(γRT)", `${f(a.a, 1)} m/s`], ["M = V/a", f(M.MACH.V / a.a, 3)]]; } },
  re: { text: `Mesma forma, mesmo ar, mesma velocidade; só o tamanho difere, então o <i>Re</i> difere dez vezes. Para que o escoamento do modelo seja de fato o da asa, aumente ρ (ou reduza μ) dez vezes, não a velocidade, que mudaria o número de Mach.`,
    facts: () => [["tamanho real: ρVc/μ", `${f(M.RE_FULL / 1e6, 2)} × 10⁶`], ["modelo: ρVc/μ", `${f(M.RE_MODEL / 1e6, 3)} × 10⁶`], ["velocidade para igualar", `${M.V_MATCH} m/s (M ${f(M.M_MATCH, 2)})`], ["densidade para igualar", `${M.P_MATCH} × o nível do mar`]] },
};
