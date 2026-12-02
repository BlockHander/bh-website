// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 1) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);
const us = x => (x * 1e6).toFixed(2);
const fx = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Espaço-tempo", sub: "eventos, linhas de mundo e a transformação de Lorentz",
    body: `
      <p class="lede">Todo acontecimento tem um lugar e um instante: um <b>evento</b>. O capítulo 1 descobriu que observadores em movimento relativo discordam sobre os dois. Este capítulo encontra a regra exata que leva as coordenadas de um observador às de outro e a única coisa com que todos concordam.</p>
      <p>A figura é um <b>diagrama de espaço-tempo</b>: posição <i>x</i> na horizontal, tempo na vertical, medido como <i>ct</i> para que ambos estejam em quilômetros e a luz corra a 45°. O ponto vermelho é um evento. À medida que um segundo referencial acelera até ${M.EV.beta}<i>c</i>, seus eixos (azul) se inclinam em direção à linha de luz como uma tesoura se fechando, e o evento ganha novas coordenadas nele.</p>
      <p>Dessa única imagem vêm a transformação de Lorentz, o intervalo invariante, o modo como as velocidades se somam sem nunca passar de <i>c</i>, o deslocamento Doppler da luz e a solução do paradoxo dos gêmeos.</p>`,
    cam: { target: [ST.diagram + 0.2, -0.3, 0], az: 0, el: 4, dist: 30 }, lit: 'primed', look: {}, scene: 'diagram',
    fig: "Um evento em dois referenciais",
  },
  {
    kicker: '2.1', title: "A transformação de Lorentz", sub: "das coordenadas de um referencial para as de outro",
    body: `
      <p class="lede">O referencial S′ se move com velocidade <i>v</i> ao longo do eixo <i>x</i> do referencial S, e suas origens coincidem em <i>t</i> = <i>t</i>′ = 0. Um evento em (<i>x</i>, <i>t</i>) em S está em</p>
      <div class="eq">${tex(String.raw`\begin{aligned}x' &= \gamma\,(x - vt) \\ t' &= \gamma\left(t - \frac{vx}{c^2}\right)\end{aligned}`)}</div>
      <p>e <i>y</i>′ = <i>y</i>, <i>z</i>′ = <i>z</i>. Para voltar, troque as linhas e inverta o sinal de <i>v</i>. Em baixas velocidades, γ ≈ 1 e <i>vx</i>/<i>c</i><sup>2</sup> é minúsculo, restando <i>x</i>′ = <i>x</i> − <i>vt</i> e <i>t</i>′ = <i>t</i>, de Galileu.</p>
      <p>A dilatação do tempo, a contração do comprimento e a relatividade da simultaneidade saem dessas duas linhas. O termo <i>vx</i>/<i>c</i><sup>2</sup> é a simultaneidade: eventos no mesmo <i>t</i>, mas em <i>x</i> diferentes, recebem <i>t</i>′ diferentes.</p>
      <p><b>Exemplo.</b> Em S, um evento acontece em <i>x</i> = ${M.EV.x} m, <i>t</i> = ${f(M.EV.t * 1e6, 2)} μs. S′ se move a ${M.EV.beta}<i>c</i>, então γ = ${f(M.EV_G, 2)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}x' &= ${M.EV_G.toFixed(2)}\left[${M.EV.x} - (${M.EV.beta})(${(M.C / 1e8).toFixed(3)}\times 10^8)(${t(M.EV.t * 1e6, 2)}\times 10^{-6})\right] \\ &= ${M.EV_XP.toFixed(0)}\ \text{m} \\ t' &= ${M.EV_G.toFixed(2)}\left[${t(M.EV.t * 1e6, 2)}\times 10^{-6} - \frac{(${M.EV.beta})(${M.EV.x})}{${(M.C / 1e8).toFixed(3)}\times 10^8}\right] \\ &= ${us(M.EV_TP)}\ \mu\text{s}\end{aligned}`)}</div>
      <p>Na figura, as coordenadas do evento em S são lidas paralelamente à grade (cinza); as coordenadas em S′, paralelamente aos eixos inclinados (azul).</p>`,
    cam: { target: [ST.diagram + 0.2, -0.3, 0], az: 0, el: 4, dist: 30 }, lit: 'event', look: {}, scene: 'diagram',
    fig: "As coordenadas do evento em S e S′",
  },
  {
    kicker: '2.2', title: "Diagramas de espaço-tempo", sub: "linhas de mundo, linhas de luz e eixos inclinados",
    body: `
      <p class="lede">Em um diagrama de espaço-tempo, um corpo traça uma <b>linha de mundo</b>. Um corpo em repouso é uma reta vertical; um que se move com velocidade constante, uma reta inclinada em relação à vertical; a luz, uma reta a 45°. Como nada se move mais rápido que a luz, toda linha de mundo é mais íngreme que 45°.</p>
      <p>O eixo do tempo do referencial em movimento (<i>ct</i>′, onde <i>x</i>′ = 0) é a linha de mundo de sua origem: a reta <i>x</i> = <i>vt</i>, inclinada em relação à vertical por um ângulo cuja tangente é β = <i>v</i>/<i>c</i>. Seu eixo do espaço (<i>x</i>′, onde <i>t</i>′ = 0) é a reta <i>ct</i> = β<i>x</i>, inclinada em relação à horizontal pelo mesmo ângulo. Os dois se fecham sobre a linha de luz, que permanece a 45° em todo referencial: o segundo postulado, desenhado.</p>
      <p>As retas paralelas ao eixo <i>x</i>′ são as linhas de “agora” de S′. Elas não são horizontais, e isso é a relatividade da simultaneidade em imagem: eventos em uma mesma reta horizontal (simultâneos em S) ficam em linhas de “agora” diferentes em S′.</p>
      <p>As unidades dos eixos com linha são esticadas: as contas marcam <i>ct</i>′ e <i>x</i>′ de 0.5 e 1 km, em (<i>x</i>, <i>ct</i>) = (γβ, γ) × 0.5 km e assim por diante. Comprimentos na página não podem ser comparados diretamente entre os dois referenciais, apenas os eventos podem.</p>`,
    cam: { target: [ST.diagram + 0.2, -0.3, 0], az: 0, el: 4, dist: 30 }, lit: 'primed', look: {}, scene: 'diagram',
    fig: "Os eixos do referencial em movimento se fecham em direção à linha de luz",
  },
  {
    kicker: '2.3', title: "O intervalo de espaço-tempo", sub: "a única separação com que todo referencial concorda",
    body: `
      <p class="lede">Os observadores discordam sobre Δ<i>x</i> e Δ<i>t</i> entre dois eventos, mas todos concordam sobre o <b>intervalo de espaço-tempo</b>:</p>
      <div class="eq">${tex(String.raw`s^2 = (c\,\Delta t)^2 - (\Delta x)^2`)}</div>
      <p>(somando −Δ<i>y</i><sup>2</sup> − Δ<i>z</i><sup>2</sup> em três dimensões). Substitua a transformação de Lorentz e ele permanece inalterado.</p>
      <p><b>Exemplo.</b> Para a origem e o evento da seção 2.1:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{in S:}\quad s^2 &= ${M.EV_CT.toFixed(0)}^2 - ${M.EV.x}^2 = ${(M.S2 / 1e5).toFixed(2)}\times 10^{5}\ \text{m}^2 \\ \text{in S}':\quad s^2 &= ${M.EV_CTP.toFixed(0)}^2 - ${M.EV_XP.toFixed(0)}^2 = ${(M.S2P / 1e5).toFixed(2)}\times 10^{5}\ \text{m}^2\end{aligned}`)}</div>
      <p>O intervalo classifica pares de eventos em três tipos:</p>
      <ul>
        <li><b>Tipo tempo</b> (<i>s</i><sup>2</sup> &gt; 0): um evento está dentro do cone de luz do outro. Um corpo pode estar nos dois, então todos os referenciais concordam sobre a ordem deles, e um relógio levado entre eles marca o tempo próprio <i>s</i>/<i>c</i>: aqui ${us(M.TAU_EV)} μs, no referencial que se move a ${(M.REST_B).toFixed(3)}<i>c</i>, em que eles acontecem no mesmo lugar.</li>
        <li><b>Tipo luz</b> (<i>s</i><sup>2</sup> = 0): só a luz pode ligá-los.</li>
        <li><b>Tipo espaço</b> (<i>s</i><sup>2</sup> &lt; 0): distantes demais para qualquer sinal. Eventos separados por ${M.SP.x} m e ${f(M.SP.t * 1e6, 2)} μs são do tipo espaço, já que a luz percorre apenas ${(M.C * M.SP.t).toFixed(0)} m nesse tempo. Referenciais diferentes podem vê-los em qualquer ordem, então um não pode causar o outro.</li>
      </ul>
      <p>Na figura, conforme a velocidade do referencial varia de ${f(M.INT.lo)}<i>c</i> a ${M.INT.hi}<i>c</i>, o evento desliza ao longo de sua hipérbole (<i>ct</i>)<sup>2</sup> − <i>x</i><sup>2</sup> = <i>s</i><sup>2</sup>, sem nunca sair dela.</p>`,
    cam: { target: [ST.interval - 3.2, 0.2, 0], az: 0, el: 4, dist: 30 }, lit: 'hyper', look: {}, scene: 'interval',
    fig: "Todo referencial coloca o evento na mesma hipérbole",
  },
  {
    kicker: '2.4', title: "Soma de velocidades", sub: "nada ultrapassa a velocidade da luz",
    body: `
      <p class="lede">Um foguete se move a <i>v</i> em relação ao solo e dispara uma sonda para a frente a <i>u</i>′ em relação ao foguete. Galileu somaria: <i>u</i> = <i>u</i>′ + <i>v</i>. A transformação de Lorentz dá, em vez disso,</p>
      <div class="eq">${tex(String.raw`u = \frac{u' + v}{1 + u'v/c^2}`)}</div>
      <p><b>Exemplo.</b> <i>v</i> = <i>u</i>′ = ${M.ADD.v}<i>c</i>:</p>
      <div class="eq">${tex(String.raw`u = \frac{${M.ADD.u}c + ${M.ADD.v}c}{1 + (${M.ADD.u})(${M.ADD.v})} = \frac{1.2c}{1.36} = ${M.ADD_U.toFixed(3)}c`)}</div>
      <p>e não 1.2<i>c</i>. Mesmo com ${M.EX4.u}<i>c</i> mais ${M.EX4.v}<i>c</i>, a soma é ${M.EX4_U.toFixed(4)}<i>c</i>. Se a sonda é um pulso de luz, <i>u</i>′ = <i>c</i>, e</p>
      <div class="eq">${tex(String.raw`u = \frac{c + v}{1 + v/c} = c`)}</div>
      <p>para qualquer <i>v</i>: o segundo postulado de novo. Em velocidades cotidianas, o denominador fica tão próximo de 1 que a soma de Galileu está certa até muitas casas decimais.</p>
      <p>Na figura, a sonda (vermelho) sai do foguete a ${M.ADD_U.toFixed(3)}<i>c</i> em relação ao solo, um pouco atrás de um pulso de luz disparado junto com ela. Uma sonda a 1.2<i>c</i>, de Galileu (cinza), ultrapassaria a luz. O gráfico mostra a soma para todo <i>u</i>′: ela se curva e nunca cruza <i>c</i>.</p>`,
    cam: { target: [ST.addition - 0.4, -0.6, 0], az: 0, el: 4, dist: 31 }, lit: 'addcurve', look: {}, scene: 'addition',
    fig: "0.6c mais 0.6c é 0.882c",
  },
  {
    kicker: '2.5', title: "O efeito Doppler relativístico", sub: "a luz de uma fonte em movimento muda de frequência",
    body: `
      <p class="lede">Uma fonte se move em direção a um observador com velocidade <i>v</i>, emitindo luz de frequência <i>f</i><sub>s</sub> no seu próprio referencial. Dois efeitos se combinam: cada crista é emitida mais perto do observador que a anterior, o que aglomera as cristas, e o relógio da fonte anda mais devagar por γ. Juntos:</p>
      <div class="eq">${tex(String.raw`f_\text{obs} = f_s\sqrt{\frac{1 + \beta}{1 - \beta}} \qquad (\beta = v/c,\ \text{approaching})`)}</div>
      <p>Para uma fonte que se afasta, troque o sinal de β. Ao contrário do som, o resultado depende apenas da velocidade relativa: não há meio em que estar em repouso.</p>
      <p>Na figura, a fonte se move a ${M.DOP.beta}<i>c</i>. À frente, a frequência é multiplicada por √(1.5/0.5) = ${M.DOP_UP.toFixed(2)} (um <b>desvio para o azul</b>); atrás, por ${M.DOP_DN.toFixed(3)} (um <b>desvio para o vermelho</b>).</p>
      <p><b>Exemplo.</b> A linha vermelha do hidrogênio tem ${M.HA.lam} nm. Uma galáxia que se afasta a ${M.HA.beta.toFixed(3)}<i>c</i> a mostra em</p>
      <div class="eq">${tex(String.raw`\lambda_\text{obs} = \lambda_s\sqrt{\frac{1 + \beta}{1 - \beta}} = (${M.HA.lam})\sqrt{\frac{1.100}{0.900}} = ${M.HA_OBS.toFixed(1)}\ \text{nm}`)}</div>
      <p>(o comprimento de onda varia como 1/<i>f</i>, então o fator se inverte). Em baixas velocidades, o desvio é próximo de β: λ(1 + β) = ${M.HA_CLASS.toFixed(1)} nm. Os desvios para o vermelho medidos nas galáxias são como se descobriu a expansão do universo.</p>`,
    cam: { target: [ST.doppler, 0.2, 0], az: 0, el: 4, dist: 32 }, lit: 'crests', look: {}, scene: 'doppler',
    fig: "As cristas se aglomeram à frente de uma fonte em movimento",
  },
  {
    kicker: '2.6', title: "O paradoxo dos gêmeos", sub: "o viajante volta mais jovem",
    body: `
      <p class="lede">Uma gêmea fica na Terra. A outra voa até uma estrela a ${M.TW.d} anos-luz de distância, a ${M.TW.beta}<i>c</i> (γ = ${f(M.TW_G, 3)}), e volta em linha reta.</p>
      <p>Pelos relógios da Terra, a viagem dura 2 × ${M.TW.d}/${M.TW.beta} = ${f(M.TW_EARTH)} anos. O relógio da viajante anda mais devagar por γ, então ela envelhece ${f(M.TW_EARTH)}/${f(M.TW_G, 3)} = ${f(M.TW_TRIP)} anos. No referencial dela, a distância está contraída para ${f(M.TW_LC)} anos-luz em cada sentido, o que a ${M.TW.beta}<i>c</i> leva ${f(M.TW_TRIP / 2)} anos: a mesma resposta.</p>
      <p>O paradoxo: durante o voo, cada gêmea vê o relógio do outro andar devagar. Por que a situação não é simétrica? Porque a viajante dá meia-volta. A gêmea da Terra fica em um único referencial inercial; a viajante usa dois e passa de um para o outro. O diagrama mostra o efeito. Suas linhas de “agora” na ida encontram a linha de mundo da Terra em ${f(M.TW_OUT)} anos na meia-volta; na volta, em ${f(M.TW_IN)} anos. Os ${f(M.TW_IN - M.TW_OUT)} anos entre eles são os anos da Terra que ela pula ao trocar de referencial.</p>
      <p>Em um diagrama de espaço-tempo, o tempo próprio ao longo de uma linha de mundo é maior para a reta: o movimento sem aceleração entre dois eventos maximiza o envelhecimento. Relógios levados ao redor do mundo em aviões comerciais (Hafele e Keating, 1971) e os relógios dos satélites GPS confirmam o efeito.</p>`,
    cam: { target: [ST.twins, 0.4, 0], az: 0, el: 4, dist: 32 }, lit: 'traveler', look: {}, scene: 'twins',
    fig: "Dez anos para uma gêmea, seis para a outra",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  light: { text: "Linhas de mundo da luz: x = ±ct. Elas ficam a 45° no diagrama de todo referencial, porque a velocidade da luz é a mesma em todos eles.", facts: () => [['slope', '1 (45°)']] },
  primed: { text: "Os eixos do referencial S′, que se move a βc. Seu eixo do tempo é a linha de mundo de sua origem; seu eixo do espaço, sua linha de “agora” em t′ = 0. Os dois se inclinam em direção à linha de luz por um ângulo cuja tangente é β.", facts: s => { const b = M.diaBeta(s.c); return [['β', b.toFixed(2)], ['tilt', `${(Math.atan(b) * 180 / Math.PI).toFixed(1)}°`], ['γ', M.gamma(b).toFixed(3)]]; } },
  event: { text: "Um evento, com suas coordenadas em cada referencial.", facts: s => { const b = M.diaBeta(s.c), [x, ct] = M.boost(b, M.EV.x, M.EV_CT); return [["x, t em S", `${M.EV.x} m, ${us(M.EV.t)} μs`], ["β de S′", b.toFixed(2)], ['x′', `${x.toFixed(0)} m`], ['t′', `${us(ct / M.C)} μs`]]; } },
  cone: { text: "O cone de luz do evento na origem. Eventos dentro dele (tom vermelho) podem ser alcançados a partir da origem por algo mais lento que a luz; fora dele, por nada.", facts: () => [] },
  hyper: { text: "Todos os pontos com (ct)² − x² igual ao s² deste evento. Qualquer que seja o referencial usado, as coordenadas do evento estão sobre ela.", facts: () => [['s', `${M.S.toFixed(0)} m`], ["tempo próprio s/c", `${us(M.TAU_EV)} μs`]] },
  evframe: { text: "O evento marcado com suas coordenadas em um referencial que se move a β. Seu x e seu ct mudam com o referencial; seu intervalo em relação à origem, não.", facts: s => { const b = M.intBeta(s.c), [x, ct] = M.intAt(b); return [['β', fx(b)], ['x′', `${(x * 1000).toFixed(0)} m`], ['ct′', `${(ct * 1000).toFixed(0)} m`], ["(ct′)² − x′²", `${((ct * ct - x * x) * 1e6 / 1e5).toFixed(2)} × 10⁵ m²`]]; } },
  spacelike: { text: "Um evento fora do cone de luz da origem: Δx maior que cΔt. Os referenciais discordam sobre a ordem de tais eventos, então um não pode causar o outro.", facts: () => [["Δx", `${M.SP.x} m`], ['cΔt', `${(M.C * M.SP.t).toFixed(0)} m`], ['s²', `${(M.SP_S2 / 1e6).toFixed(2)} km² (negativo)`]] },
  rocket: { text: "Um foguete se movendo a 0.6c em relação ao solo.", facts: () => [['v', `${M.ADD.v}c`]] },
  probe: { text: "A sonda disparada para a frente a 0.6c em relação ao foguete. Em relação ao solo, ela se move a (0.6 + 0.6)/(1 + 0.36) de c.", facts: () => [['u′', `${M.ADD.u}c`], ['u', `${M.ADD_U.toFixed(3)}c`]] },
  galileo: { text: "Onde a sonda estaria se as velocidades simplesmente se somassem: 1.2c, à frente da luz. Nada faz isso.", facts: () => [["u′ + v", `${M.ADD_GAL.toFixed(1)}c`]] },
  lightp: { text: "Um pulso de luz disparado para a frente a partir do foguete. Ele se move a c em relação ao foguete e ao solo.", facts: () => [['u', 'c']] },
  addcurve: { text: "A velocidade u em relação ao solo para cada velocidade de lançamento u′ a partir de um foguete a 0.6c: a soma relativística (tinta) se curva e encontra c em u′ = c; a reta de Galileu (cinza) a ultrapassa.", facts: () => [["em u′ = 0.6c", `${M.ADD_U.toFixed(3)}c`], ["em u′ = c", 'c']] },
  source: { text: "Uma fonte de luz que se move a 0.5c, emitindo cristas em intervalos iguais do seu próprio tempo (dilatado).", facts: () => [['β', `${M.DOP.beta}`], ['γ', M.gamma(M.DOP.beta).toFixed(3)]] },
  crests: { text: "Cada crista se espalha a c a partir de onde a fonte estava quando ela saiu. À frente, elas se amontoam; atrás, se afastam.", facts: () => [['ahead', `f × ${M.DOP_UP.toFixed(2)}`], ['behind', `f × ${M.DOP_DN.toFixed(3)}`]] },
  observers: { text: "Um observador à frente vê uma frequência mais alta (desvio para o azul), um atrás vê uma mais baixa (desvio para o vermelho).", facts: () => [['√((1+β)/(1−β))', M.DOP_UP.toFixed(3)]] },
  earthtwin: { text: "A gêmea na Terra: um único referencial inercial o tempo todo, uma linha de mundo reta. Cada conta cinza é um ano no relógio dela.", facts: s => [["Anos na Terra", M.twT(s.c).toFixed(1)]] },
  traveler: { text: `A gêmea viajante: ida a ${M.TW.beta}c, meia-volta, retorno a ${M.TW.beta}c. Cada conta azul é um ano no relógio dela, espaçadas por γ = ${M.TW_G.toFixed(3)} anos da Terra.`, facts: s => [["seus anos", M.twTau(M.twT(s.c)).toFixed(1)], ['trip', `${M.TW_TRIP.toFixed(1)} yr`]] },
  nows: { text: "As linhas de simultaneidade da viajante, logo antes e logo depois de ela dar meia-volta. Trocar de referencial as faz girar, pulando os anos da Terra entre elas.", facts: () => [["“agora” de ida na Terra", `${M.TW_OUT.toFixed(1)} yr`], ['inbound', `${M.TW_IN.toFixed(1)} yr`]] },
};
