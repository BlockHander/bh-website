// Chapter 5, page by page: faster than sound. The Mach cone, the isentropic relations, the normal shock, the
// converging–diverging nozzle and the oblique shock. Every number from model.js (γ = 1.4; checked against NACA 1135).
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { ST } from './world.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const at = (k, dx = 0, dy = 0, dz = 0) => [ST[k] + dx, dy, dz];
const N = M.NORMAL, Z = M.NOZ, NS = M.NOSE;
const ob = m => M.oblique(m, M.WEDGE.theta);

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Mais rápido que o som", sub: "o cone de Mach",
    body: `
      <p class="lede">Cada porção de ar que um avião perturba emite uma onda de pressão à velocidade do som <i>a</i>. Abaixo de Mach 1, as ondas correm à frente e avisam o ar adiante, que começa a se afastar antes de a asa chegar.</p>
      <p>Acima de Mach 1, o avião ultrapassa suas próprias ondas. Elas se acumulam em um cone que se abre para trás a partir do nariz, o <b>cone de Mach</b>, e o ar à frente não recebe aviso nenhum. No tempo em que o avião voa <i>V t</i>, uma onda se espalha <i>a t</i>, então o semiângulo do cone é o <b>ângulo de Mach</b>:</p>
      <div class="eq">${tex(String.raw`\sin\mu = \frac{a}{V} = \frac{1}{M}`)}</div>
      <p>Em Mach 2, μ = ${f(M.machAngle(2) / M.DEG, 0)}°. O Capítulo 1 classificou os escoamentos por <i>M</i>; este capítulo trata da parte acima de cerca de 0.3, onde a densidade do ar muda enquanto ele se move.</p>
      <p class="hintline">Anéis azuis: as ondas, cada uma emitida meio segundo depois da anterior. O avião acelera de Mach ${f(M.CONE.lo, 1)} a ${f(M.CONE.hi, 1)} e volta.</p>`,
    cam: { target: at('cone', -1.6, 1.6, 0), az: 0, el: 12, dist: 27 }, lit: 'cone', scene: 'cone', look: {},
    fig: "Ondas de uma fonte em movimento",
  },
  {
    kicker: '5.1', title: "Estagnação e as relações isentrópicas", sub: "o quanto o ar é comprimido",
    body: `
      <p class="lede">Leve o ar em movimento ao repouso suavemente e sua energia cinética vira calor. A temperatura que ele atinge é a <b>temperatura de estagnação</b> <i>T</i><sub>0</sub>:</p>
      <div class="eq">${tex(String.raw`\frac{T_0}{T} = 1 + \frac{\gamma - 1}{2}M^2`)}</div>
      <p>Se não há perda de calor nem atrito (um processo <b>isentrópico</b>), a pressão e a densidade seguem como potências dessa razão, com γ = 1.4 para o ar:</p>
      <div class="eq">${tex(String.raw`\frac{p_0}{p} = \left(\frac{T_0}{T}\right)^{\gamma/(\gamma-1)}, \qquad \frac{\rho_0}{\rho} = \left(\frac{T_0}{T}\right)^{1/(\gamma-1)}`)}</div>
      <p>Em <i>M</i> = 0.3, a densidade está a ${f((1 - 1 / M.r0r(0.3)) * 100, 0)}% de seu valor de estagnação, e por isso o escoamento mais lento é tratado como incompressível. Em <i>M</i> = 1, <i>p</i>/<i>p</i><sub>0</sub> = ${f(1 / M.p0p(1), 3)}.</p>
      <p>Em Mach 2 a 11 km, onde o ar está a ${f(NS.T, 0)} K, o ar levado ao repouso no nariz está a ${f(NS.T0, 0)} K (${f(NS.T0 - 273.15, 0)} °C). Esse aquecimento é o motivo de o nariz do Concorde esquentar em cruzeiro.</p>`,
    cam: { target: at('isentropic', -0.2, 2.2), az: 0, el: 4, dist: 20 }, lit: 'isentropic', scene: 'isentropic', look: {},
    fig: "Estática sobre estagnação, em função do número de Mach",
  },
  {
    kicker: '5.2', title: "A onda de choque normal", sub: "de supersônico a subsônico em um só passo",
    body: `
      <p class="lede">Quando o ar supersônico precisa desacelerar e não tem aviso, ele o faz de uma vez, em uma <b>onda de choque</b> com a espessura de poucos livres caminhos médios moleculares (menos de um micrômetro ao nível do mar).</p>
      <p>Massa, momento e energia atravessam direto uma <b>onda de choque normal</b> (perpendicular ao escoamento). Resolver esses três balanços dá tudo o que há atrás dela só a partir de <i>M</i><sub>1</sub>:</p>
      <div class="eq">${tex(String.raw`M_2^2 = \frac{1 + \frac{\gamma-1}{2}M_1^2}{\gamma M_1^2 - \frac{\gamma-1}{2}}, \qquad \frac{p_2}{p_1} = 1 + \frac{2\gamma}{\gamma+1}\left(M_1^2 - 1\right)`)}</div>
      <table class="data">
        <tr><th><i>M</i><sub>1</sub></th><th><i>M</i><sub>2</sub></th><th><i>p</i><sub>2</sub>/<i>p</i><sub>1</sub></th><th><i>T</i><sub>2</sub>/<i>T</i><sub>1</sub></th><th><i>p</i><sub>02</sub>/<i>p</i><sub>01</sub></th></tr>
        ${M.SHOCK_TABLE.map(m => { const s = M.shock(m); return `<tr><td>${m}</td><td>${f(s.M2, 3)}</td><td>${f(s.p, 2)}</td><td>${f(s.T, 3)}</td><td>${f(s.p0, 3)}</td></tr>`; }).join('')}
      </table>
      <p>O escoamento atrás é sempre subsônico. A última coluna é o custo: perde-se pressão de estagnação, e um choque é fonte de <b>arrasto de onda</b>. Um choque fraco perde pouco; em Mach 3, mais de dois terços se perdem.</p>
      <p class="hintline">Pontos desenhados ${f(1 / N.k, 0)} vezes mais lentos que o ar: em Mach 2, ele chega a ${f(N.u1, 0)} m/s e sai a ${f(N.u2, 0)} m/s, ${f(N.s.r, 2)} vezes mais juntos.</p>`,
    cam: { target: at('normal', 0, 1.7), az: -12, el: 14, dist: 19 }, lit: 'normal', scene: 'normal', look: {},
    fig: "Uma onda de choque normal em Mach 2",
  },
  {
    kicker: '5.3', title: "O bocal convergente-divergente", sub: "como um foguete se torna supersônico",
    body: `
      <p class="lede">No escoamento subsônico, um duto que se estreita acelera o ar, como em <a href="/atlas/atlas/pt/physics/fluids/">Fluidos</a>. No supersônico é o contrário: o ar agora se expande tão depressa que um duto que se alarga o acelera.</p>
      <div class="eq">${tex(String.raw`\frac{dA}{A} = \left(M^2 - 1\right)\frac{du}{u}`)}</div>
      <p>Assim, para ficar supersônico, o ar precisa passar por um ponto mais estreito, a <b>garganta</b> <i>A</i>*, exatamente em Mach 1, e depois se alargar. O número de Mach em cada lugar depende só da área ali:</p>
      <div class="eq">${tex(String.raw`\frac{A}{A^*} = \frac{1}{M}\left[\frac{2}{\gamma+1}\left(1 + \frac{\gamma-1}{2}M^2\right)\right]^{\frac{\gamma+1}{2(\gamma-1)}}`)}</div>
      <p>Cada razão de áreas tem duas respostas, uma subsônica e uma supersônica. Este bocal se abre até ${f(Z.exit, 1)} <i>A</i>* na saída: o ar de um reservatório a ${Z.T0} K sai em Mach ${f(Z.Me, 2)} e ${f(Z.ue, 0)} m/s, resfriado a ${f(Z.Te, 0)} K, a ${f(Z.pe * 100, 1)}% da pressão do reservatório. Motores de foguete e túneis de vento supersônicos funcionam assim.</p>
      <p class="hintline">Os pontos são desacelerados 400 vezes. Azul: subsônico; vermelho: supersônico.</p>`,
    cam: { target: at('nozzle', 1.3, 2.0), az: 0, el: 8, dist: 25 }, lit: 'nozzle', scene: 'nozzle', look: {},
    fig: "Entra subsônico, sônico na garganta, sai supersônico",
  },
  {
    kicker: '5.4', title: "Choques oblíquos", sub: "desviando um escoamento supersônico",
    body: `
      <p class="lede">Uma corrente supersônica que encontra uma cunha é desviada do ângulo θ da cunha em um choque inclinado para trás no <b>ângulo de onda</b> β. Só a parte do escoamento perpendicular ao choque, <i>M</i><sub>1</sub> sen β, passa por um choque normal; a parte ao longo dele atravessa sem mudar.</p>
      <div class="eq">${tex(String.raw`\tan\theta = 2\cot\beta\,\frac{M_1^2\sin^2\beta - 1}{M_1^2\left(\gamma + \cos 2\beta\right) + 2}`)}</div>
      <table class="data">
        <tr><th><i>M</i><sub>1</sub>, θ = 10°</th><th>β</th><th><i>M</i><sub>2</sub></th><th><i>p</i><sub>2</sub>/<i>p</i><sub>1</sub></th></tr>
        ${[1.6, 2, 3].map(m => { const o = ob(m); return `<tr><td>${m}</td><td>${f(o.beta / M.DEG, 1)}°</td><td>${f(o.M2, 2)}</td><td>${f(o.p, 2)}</td></tr>`; }).join('')}
      </table>
      <p>O escoamento atrás continua supersônico e perde bem menos que em um choque normal. Um escoamento mais rápido dá um choque mais próximo do ângulo de Mach. Desvie o escoamento demais (mais de ${f(14.65, 1)}° em Mach 1.6) e nenhum choque colado se encaixa: ele fica afastado do nariz, como uma <b>onda de choque desprendida</b>, curva. Por isso aviões supersônicos têm narizes afiados e asas finas.</p>`,
    cam: { target: at('oblique', 0.3, 1.6), az: 0, el: 10, dist: 21 }, lit: 'oblique', scene: 'oblique', look: {},
    fig: "Um choque oblíquo em uma cunha de 10°",
  },
];

export const PLATES = {
  cone: { text: `Cada anel é uma onda de pressão, que se espalha à velocidade do som e é levada para trás pelo ar que passa. Abaixo de Mach 1, os anéis ficam encaixados uns nos outros; acima, eles se sobrepõem ao longo de duas linhas, o cone, e fora dele o ar ainda não ouviu nada.`,
    facts: s => { const Mn = M.coneM(s.c); return [["Número de Mach", f(Mn, 2)], ["Ângulo de Mach μ = arcsen(1/M)", Mn > 1 ? `${f(M.machAngle(Mn) / M.DEG, 1)}°` : "nenhum (subsônico)"], ["em Mach 2", '30°']]; } },
  isentropic: { text: `Cada curva é estática sobre estagnação: o que o ar em movimento tem, como fração do que teria se fosse levado suavemente ao repouso. A temperatura cai menos, a densidade mais, a pressão mais ainda.`,
    facts: s => { const Mn = M.isenM(s.c); return [['M', f(Mn, 2)], ['T/T₀', f(1 / M.T0T(Mn), 3)], ['p/p₀', f(1 / M.p0p(Mn), 3)], ['ρ/ρ₀', f(1 / M.r0r(Mn), 3)]]; } },
  normal: { text: `O choque é um salto: o ar é comprimido, aquecido e freado em uma camada muito mais fina que a desenhada. A massa se conserva, então ρu é igual dos dois lados e os pontos se juntam na razão das densidades.`,
    facts: () => [["M₁ → M₂", `${N.M1} → ${f(N.s.M2, 3)}`], ['p₂/p₁', f(N.s.p, 2)], ["ρ₂/ρ₁ = u₁/u₂", f(N.s.r, 3)], ['T₂/T₁', f(N.s.T, 4)], ["pressão de estagnação mantida", `${f(N.s.p0 * 100, 1)}%`]] },
  nozzle: { text: `Só a área define o número de Mach em cada seção, uma vez que a garganta é sônica. O quadro mostra os dois ramos da relação área–Mach; o bocal segue o subsônico na entrada e o supersônico na saída.`,
    facts: () => [['inlet', `3 A*, M ${f(Z.Mi, 3)}`], ['throat', "A*, M 1"], ['exit', `${f(Z.exit, 1)} A*, M ${f(Z.Me, 3)}`], ["velocidade na saída", `${f(Z.ue, 0)} m/s`], ["temperatura na saída", `${f(Z.Te, 1)} K`]] },
  oblique: { text: `A montante do choque, o ar não sabe nada da cunha; no choque, ele é desviado de θ de uma vez e corre paralelo à superfície.`,
    facts: s => { const Mn = M.wedgeM(s.c), o = ob(Mn); return [['M₁', f(Mn, 2)], ['β', `${f(o.beta / M.DEG, 1)}°`], ["Ângulo de Mach", `${f(M.machAngle(Mn) / M.DEG, 1)}°`], ['M₂', f(o.M2, 2)], ['p₂/p₁', f(o.p, 2)]]; } },
};
