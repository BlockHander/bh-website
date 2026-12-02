// Chapter 4, page by page: finite wings. Tip vortices, downwash and induced drag, the spanwise lift, aspect ratio and
// the finite-wing lift slope. Every number from model.js (Prandtl's lifting-line theory, solved there).
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { ST } from './world.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const at = (k, dx = 0, dy = 0, dz = 0) => [ST[k] + dx, dy, dz];
const F = M.FLIGHT;

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Asas finitas", sub: "o que acontece nas pontas",
    body: `
      <p class="lede">O perfil do Capítulo 2 era uma fatia de uma asa sem pontas. Uma asa real termina, e nas pontas a pressão mais alta embaixo da asa escapa para o lado de cima, de pressão mais baixa.</p>
      <p>Esse escape, levado para jusante, se enrola em um par de <b>vórtices de ponta</b>: o ar gira para cima por fora de cada ponta e para baixo por dentro. Eles ficam atrás de todo avião por quilômetros, tão fortes que o controle de tráfego aéreo separa os aviões que vêm atrás de outros mais pesados para dar tempo de se dissiparem.</p>
      <p>A circulação que dá sustentação a um perfil de asa não pode simplesmente acabar na ponta: uma linha de vórtice não pode terminar no ar (teorema de Helmholtz). A teoria da linha sustentadora imagina a asa como um <b>vórtice ligado</b> ao longo da envergadura, que se dobra para trás em cada ponta e vira os vórtices de esteira, uma ferradura.</p>
      <p class="hintline">Os pontos azuis acompanham os dois vórtices para jusante. Clique na asa para ver seus números.</p>`,
    cam: { target: at('vortex', 2.4, 1.0, 0), az: -38, el: 22, dist: 23 }, lit: 'vortex', scene: 'vortex', look: {},
    fig: "Uma asa deixando seus vórtices de ponta",
  },
  {
    kicker: '4.1', title: "Downwash e arrasto induzido", sub: "o preço da sustentação em uma asa finita",
    body: `
      <p class="lede">Os vórtices de esteira empurram para baixo o ar na asa: é o <b>downwash</b> <i>w</i>. Cada seção encontra então um <b>vento relativo local</b> inclinado para baixo pelo <b>ângulo induzido</b> α<sub><i>i</i></sub> ≈ <i>w</i>/<i>V</i><sub>∞</sub>, e vê um ângulo de ataque efetivo menor:</p>
      <div class="eq">${tex(String.raw`\alpha_\text{eff} = \alpha - \alpha_i`)}</div>
      <p>Sua sustentação é perpendicular a esse vento local, então se inclina para trás de α<sub><i>i</i></sub>. Medida em relação à corrente livre, ela tem uma parte para trás: o <b>arrasto induzido</b>, arrasto que só existe porque a asa produz sustentação com envergadura finita.</p>
      <div class="eq">${tex(String.raw`D_i \approx L\,\alpha_i, \qquad C_{D,i} = \frac{C_L^2}{\pi e\, AR}`)}</div>
      <p>Um avião de ${f(F.W / 1000, 0)} kN, com asa de ${M.RECT.b} m por ${M.RECT.c} m, a ${F.V} m/s (nível do mar), voa com <i>C<sub>L</sub></i> = ${f(F.CL, 3)}. O ângulo induzido é de cerca de ${f(F.ai / M.DEG, 2)}°, o downwash de cerca de ${f(F.w, 1)} m/s e o arrasto induzido de ${f(F.Di, 0)} N.</p>
      <p class="hintline">Vista lateral de uma seção. Os ângulos estão desenhados cinco vezes maiores do que são.</p>`,
    cam: { target: at('downwash', -1.0, 1.9), az: 0, el: 4, dist: 14 }, lit: 'downwash', scene: 'downwash', look: {},
    fig: "Sustentação inclinada para trás pelo downwash",
  },
  {
    kicker: '4.2', title: "Sustentação ao longo da envergadura", sub: "o ideal elíptico",
    body: `
      <p class="lede">A sustentação cai a zero em cada ponta e tem o pico no meio. Como ela se distribui ao longo da envergadura define o downwash, e o downwash define o arrasto induzido.</p>
      <p>Prandtl mostrou que, para uma dada envergadura e uma dada sustentação, o arrasto induzido é mínimo quando a sustentação se distribui <b>elipticamente</b>. Então o downwash é o mesmo em toda a envergadura, e</p>
      <div class="eq">${tex(String.raw`\alpha_i = \frac{C_L}{\pi AR}, \qquad C_{D,i} = \frac{C_L^2}{\pi AR}\quad (e = 1)`)}</div>
      <p>Uma asa sem torção e com forma em planta elíptica faz isso. Qualquer outra forma tem uma <b>eficiência de envergadura</b> <i>e</i> &lt; 1. A teoria da linha sustentadora, resolvida para estas duas asas de mesma envergadura e área, dá:</p>
      <table class="data">
        <tr><th>forma em planta</th><th><i>e</i></th><th><i>C<sub>L</sub></i> em α − α<sub>L0</sub> = ${f(M.ALPHA / M.DEG, 0)}°</th></tr>
        <tr><td>elíptica</td><td>${f(M.ell.e, 3)}</td><td>${f(M.ell.CL, 3)}</td></tr>
        <tr><td>retangular, <i>AR</i> ${f(M.rect.AR, 2)}</td><td>${f(M.rect.e, 3)}</td><td>${f(M.rect.CL, 3)}</td></tr>
      </table>
      <p>O retângulo perde pouco. Afilar uma asa traz quase todo o benefício da elipse e é muito mais fácil de construir.</p>
      <p class="hintline">Barras vermelhas: sustentação por unidade de envergadura. Setas azuis: downwash, uniforme sob a elipse e mais forte nas pontas do retângulo.</p>`,
    cam: { target: at('distribution', 0, 1.9), az: -10, el: 24, dist: 18 }, lit: 'distribution', scene: 'distribution', look: {},
    fig: "Asas elíptica e retangular",
  },
  {
    kicker: '4.3', title: "Alongamento", sub: "asas longas e esbeltas",
    body: `
      <p class="lede">O <b>alongamento</b> (razão de aspecto) mede quão longa e esbelta é uma asa: envergadura ao quadrado sobre a área.</p>
      <div class="eq">${tex(String.raw`AR = \frac{b^2}{S}`)}</div>
      <p>O arrasto induzido varia com 1/<i>AR</i>: espalhar a mesma sustentação por uma envergadura maior empurra mais ar para baixo, e com mais suavidade. Duas asas retangulares com a mesma área de ${f(M.rect.S, 0)} m²:</p>
      <table class="data">
        <tr><th></th><th><i>AR</i></th><th><i>e</i></th><th><i>D<sub>i</sub></i> a ${F.V} m/s, ${f(F.W / 1000, 0)} kN</th></tr>
        <tr><td>${M.RECT.b} m × ${M.RECT.c} m</td><td>${f(M.rect.AR, 2)}</td><td>${f(M.rect.e, 3)}</td><td>${f(F.Di, 0)} N</td></tr>
        <tr><td>${M.GLIDER.b} m × ${M.GLIDER.c} m</td><td>${f(M.glider.AR, 0)}</td><td>${f(M.glider.e, 3)}</td><td>${f(F.DiG, 0)} N</td></tr>
      </table>
      <p>Por isso planadores de alto desempenho têm alongamentos de 20 ou mais, e por isso o arrasto induzido importa mais em baixa velocidade, onde <i>C<sub>L</sub></i> é alto. Winglets recuperam parte do mesmo benefício sem a envergadura extra.</p>`,
    cam: { target: at('aspect', 0.5, 2.3), az: -4, el: 5, dist: 22 }, lit: 'aspect', scene: 'aspect', look: {},
    fig: "Mesma área, alongamento diferente",
  },
  {
    kicker: '4.4', title: "A inclinação da curva de sustentação da asa finita", sub: "uma asa sustenta menos que seu perfil",
    body: `
      <p class="lede">Como o downwash consome parte do ângulo de ataque, uma asa finita precisa de um ângulo maior que o de seu perfil para a mesma sustentação. Sua inclinação <i>a</i> é menor que a do perfil, <i>a</i><sub>0</sub>:</p>
      <div class="eq">${tex(String.raw`a = \frac{a_0}{1 + \dfrac{a_0}{\pi e\, AR}}`)}</div>
      <p>Para uma asa elíptica de <i>AR</i> ${f(M.RECT.b / M.RECT.c, 2)}, isso dá ${f(M.slopeFormula(6.25), 2)} por radiano, contra 2π = ${f(M.A0, 2)}. A teoria da linha sustentadora para asas retangulares dá:</p>
      <table class="data">
        <tr><th><i>AR</i></th><th><i>a</i> (por radiano)</th><th>por grau</th></tr>
        ${M.SLOPES.map(s => `<tr><td>${s.AR}</td><td>${f(s.ll, 2)}</td><td>${f(s.ll * M.DEG, 4)}</td></tr>`).join('')}
        <tr><td>∞ (o perfil)</td><td>${f(M.A0, 2)}</td><td>${f(M.A0 * M.DEG, 4)}</td></tr>
      </table>
      <p>Asas de baixo alongamento (caças, asas voadoras) precisam de ângulos altos para sustentar; aviões de passageiros e planadores ficam perto da inclinação de seus perfis.</p>`,
    cam: { target: at('slope', 0.35, 2.3), az: -4, el: 4, dist: 14.5 }, lit: 'slope', scene: 'slope', look: {},
    fig: "Inclinações da sustentação de asas finitas",
  },
];

export const PLATES = {
  vortex: { text: `Abaixo da asa, a pressão é maior que acima. Em cada ponta, o ar escapa de baixo para cima; atrás da asa, esse escape se enrola em dois vórtices contrarrotativos que afundam devagar enquanto se afastam.`,
    facts: () => [["rotação, vista por trás", "para cima por fora de cada ponta, para baixo por dentro"], ["o que eles carregam", "a circulação da asa, para a esteira"], ["o que eles custam", "arrasto induzido"]] },
  downwash: { text: `A corrente livre mais o downwash é o vento que cada seção realmente encontra. A sustentação é perpendicular a ele, então se inclina para trás; sua parte para trás é o arrasto induzido.`,
    facts: () => [['C_L', f(F.CL, 3)], ["α_i ≈ C_L/(π AR)", `${f(F.ai / M.DEG, 2)}°`], ["downwash w", `${f(F.w, 2)} m/s`], ['C_D,i', f(F.CDi, 5)], ['D_i', `${f(F.Di, 0)} N`]] },
  distribution: { text: `A teoria da linha sustentadora substitui a asa por um vórtice cuja intensidade Γ varia ao longo da envergadura; cada variação de Γ libera um vórtice de esteira, e juntos eles formam o downwash. Uma Γ elíptica dá o mesmo downwash em toda parte.`,
    facts: () => [["elíptica: e", f(M.ell.e, 4)], ["retangular: e", f(M.rect.e, 4)], ["retangular: downwash na ponta / no centro", f(M.rect.w(M.RECT.b / 2 * 0.98) / M.rect.w(0), 2)], ["mesma envergadura, mesma área", `${M.RECT.b} m, ${f(M.rect.S, 0)} m²`]] },
  aspect: { text: `As duas curvas são parábolas, C_L²/(π e AR); a da asa longa é cerca de quatro vezes menos inclinada. O avião leve voa com C_L ≈ ${f(F.CL, 2)}; reduza a velocidade ou faça uma curva e C_L, e com ele o arrasto induzido, sobe depressa.`,
    facts: s => { const CL = M.arCL(s.c); return [['C_L', f(CL, 3)], [`C_D,i, AR ${f(M.rect.AR, 2)}`, f(M.cdi(CL, M.rect.e, M.rect.AR), 5)], [`C_D,i, AR ${f(M.glider.AR, 0)}`, f(M.cdi(CL, M.glider.e, M.glider.AR), 5)]]; } },
  slope: { text: `Cada reta é o C_L de uma asa retangular em função do seu ângulo, pela teoria da linha sustentadora. O ponto vermelho percorre a reta de AR 6.25; a reta cinza é o próprio perfil.`,
    facts: s => { const a = M.slopeA(s.c), ll = M.SLOPES.find(x => x.AR === 6.25).ll; return [["α − α_L0", `${f(a / M.DEG, 1)}°`], ["C_L da asa (AR 6.25)", f(ll * a, 3)], ["c_l do perfil", f(M.A0 * a, 3)]]; } },
};
