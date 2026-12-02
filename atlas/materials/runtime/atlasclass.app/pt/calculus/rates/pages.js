// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const T10 = M.COFFEE.at, TAB = M.TAB;
const vAt = [0, 1, 2, 3, 4];

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Derivadas em contexto", sub: "taxas que têm significado",
    body: `
      <p class="lede">Uma derivada é uma taxa: a rapidez com que uma grandeza varia quando outra varia. Em um contexto real, ela tem unidades e sinal, e responde a perguntas.</p>
      <p>A água entra neste cone a uma taxa constante de ${f(M.CONE.q, 1)} m³ por minuto, mas o nível sobe cada vez mais devagar. Em uma profundidade de ${M.CONE.at} m ele sobe ${f(M.CONE_DH, 3)} m por minuto; a derivada diz exatamente com que rapidez e por que ele desacelera.</p>
      <p>Este capítulo interpreta derivadas como a velocidade de uma partícula em movimento e como taxas de resfriamento, crescimento e enchimento. Ele relaciona taxas que variam juntas (<b>taxas relacionadas</b>), usa a reta tangente para estimar valores (<b>linearização</b>) e usa derivadas para achar limites das formas 0/0 e ∞/∞ (<b>regra de L’Hôpital</b>).</p>`,
    cam: { target: [180, 3.2, 0], az: 24, el: 18, dist: 25 }, lit: 'water', look: {}, scene: 'cone',
    fig: "Enchendo um tanque cônico",
  },
  {
    kicker: '4.1', title: "A derivada em contexto", sub: "unidades e sinal",
    body: `
      <p class="lede">Se <i>y</i> = <i>f</i>(<i>x</i>), então <i>f</i> ′(<i>x</i>) é a taxa de variação de <i>y</i> em relação a <i>x</i>. Suas unidades são unidades de <i>y</i> por unidade de <i>x</i>; seu sinal diz se <i>y</i> está crescendo ou decrescendo.</p>
      <p>Um café servido a ${M.COFFEE.T0} °C esfria em uma sala a ${M.COFFEE.room} °C: ${tex.inline(String.raw`T(t) = 20 + 70e^{-0.08t}`)}, com <i>t</i> em minutos. A inclinação da reta tangente vermelha é</p>
      <div class="eq">${tex(String.raw`T'(t) = -5.6e^{-0.08t}`)}</div>
      <div class="eq">${tex(String.raw`T'(${T10}) = ${f(M.DT_AT)}\ {}^\circ\text{C/min}`)}</div>
      <p><b>Significado:</b> em <i>t</i> = ${T10} minutos, a temperatura do café está <i>diminuindo</i> a ${f(-M.DT_AT)} °C por minuto. Uma resposta completa nomeia a grandeza, o instante, o sentido e as unidades.</p>
      <p>Isso não quer dizer que o café perdeu ${f(-M.DT_AT)} °C nos primeiros ${T10} minutos: essa taxa média é (${f(M.T_AT)} − ${M.COFFEE.T0})/${T10} = ${f(M.AVG10)} °C/min. E como ${tex.inline(String.raw`T''(${T10}) = ${f(M.d2temp(T10), 3)}\ {}^\circ\text{C/min}^2 > 0`)}, o próprio resfriamento está desacelerando.</p>`,
    cam: { target: [0.4, 3.1, 0], az: -8, el: 6, dist: 27 }, lit: 'tangent', look: {}, scene: 'coffee',
    fig: "Uma xícara de café esfriando",
  },
  {
    kicker: '4.2', title: "Posição, velocidade, aceleração", sub: "movimento em linha reta",
    body: `
      <p class="lede">Para uma partícula que se move ao longo de uma reta com posição <i>x</i>(<i>t</i>), a velocidade é <i>v</i> = <i>x</i>′ e a aceleração é <i>a</i> = <i>v</i>′ = <i>x</i>″.</p>
      <div class="eq">${tex(String.raw`x(t) = t^3 - 6t^2 + 9t`)}</div>
      <p>então <i>v</i> = 3<i>t</i>² − 12<i>t</i> + 9 = 3(<i>t</i> − 1)(<i>t</i> − 3) e <i>a</i> = 6<i>t</i> − 12. A partícula está <b>em repouso</b> quando <i>v</i> = 0: em <i>t</i> = 1 e <i>t</i> = 3. Ela <b>muda de sentido</b> apenas onde <i>v</i> muda de sinal, o que acontece nos dois. Ela se move para a direita (<i>v</i> &gt; 0) em 0 &lt; <i>t</i> &lt; 1 e <i>t</i> &gt; 3, e para a esquerda em 1 &lt; <i>t</i> &lt; 3. O rastro ao lado da reta mostra cada trecho em sua própria faixa.</p>
      <table class="data">
        <tr><th><i>t</i> (s)</th>${vAt.map(t => `<td>${t}</td>`).join('')}</tr>
        <tr><th><i>x</i> (m)</th>${vAt.map(t => `<td>${f(M.px(t), 0)}</td>`).join('')}</tr>
        <tr><th><i>v</i> (m/s)</th>${vAt.map(t => `<td>${f(M.pv(t), 0)}</td>`).join('')}</tr>
        <tr><th><i>a</i> (m/s²)</th>${vAt.map(t => `<td>${f(M.pa(t), 0)}</td>`).join('')}</tr>
      </table>
      <p>De 0 a 4 s seu deslocamento é ${f(M.px(4), 0)} m, mas ela percorre ${f(M.pdist(4), 0)} m: vai, volta, vai de novo.</p>`,
    cam: { target: [28.2, 3.5, 0], az: -4, el: 11, dist: 29 }, lit: 'vGraph', look: { rest: 1 }, scene: 'part',
    fig: "Uma partícula e seus gráficos",
  },
  {
    kicker: '4.3', title: "Acelerando ou desacelerando", sub: "compare os sinais de v e a",
    body: `
      <p class="lede">A rapidez é |<i>v</i>|. Uma partícula está <b>acelerando</b> (aumentando a rapidez) quando <i>v</i> e <i>a</i> têm o mesmo sinal, e <b>desacelerando</b> quando seus sinais são opostos.</p>
      <p>Uma aceleração negativa, por si só, não significa desacelerar: em 1 &lt; <i>t</i> &lt; 2 ambas são negativas, então a partícula se move para a esquerda cada vez mais rápido. As faixas sombreadas marcam onde ela aumenta a rapidez.</p>
      <table class="data">
        <tr><th>intervalo</th><th><i>v</i></th><th><i>a</i></th><th>rapidez</th></tr>
        <tr><td>0 &lt; <i>t</i> &lt; 1</td><td>+</td><td>−</td><td>diminui</td></tr>
        <tr><td>1 &lt; <i>t</i> &lt; 2</td><td>−</td><td>−</td><td>aumenta</td></tr>
        <tr><td>2 &lt; <i>t</i> &lt; 3</td><td>−</td><td>+</td><td>diminui</td></tr>
        <tr><td>3 &lt; <i>t</i> &lt; 4</td><td>+</td><td>+</td><td>aumenta</td></tr>
      </table>
      <p>Em <i>t</i> = 2, <i>a</i> = 0 e a rapidez para a esquerda atinge o máximo de ${f(-M.pv(2), 0)} m/s. No gráfico da velocidade, a regra se lê num relance: a partícula aumenta a rapidez onde o gráfico se afasta do eixo <i>t</i>.</p>`,
    cam: { target: [34, 3.5, 0], az: 4, el: 11, dist: 30 }, lit: 'aGraph', look: { speed: 1 }, scene: 'part',
    fig: "Mesmos sinais ou opostos",
  },
  {
    kicker: '4.4', title: "Taxas em outros contextos", sub: "em relação a qualquer coisa",
    body: `
      <p class="lede">Uma taxa de variação não precisa ser em relação ao tempo. A derivada de qualquer grandeza em relação a outra tem as unidades da primeira por unidade da segunda.</p>
      <p>O volume de um balão depende do seu raio: ${tex.inline(String.raw`V = \tfrac43\pi r^3`)}, em cm³ com <i>r</i> em cm.</p>
      <div class="eq">${tex(String.raw`\frac{dV}{dr} = 4\pi r^2 = 4\pi(${M.BAL.at})^2 = 36\pi \approx ${f(M.DV_AT, 1)}`)}</div>
      <p><b>Significado:</b> quando o raio é ${M.BAL.at} cm, o volume está aumentando cerca de ${f(M.DV_AT, 1)} cm³ por centímetro de raio.</p>
      <p>4π<i>r</i>² é a área da superfície do balão, e a casca vermelha mostra por quê: uma camada fina de espessura Δ<i>r</i> contém cerca de (área)·Δ<i>r</i>. Para Δ<i>r</i> = ${M.BAL.dr} isso dá ${f(M.bdvol(3) * M.BAL.dr)} cm³; o ganho real é ${f(M.SHELL)} cm³.</p>
      <p>A economia lê da mesma forma: se <i>C</i>(<i>x</i>) é o custo em dólares de produzir <i>x</i> itens, <i>C</i>′(<i>x</i>) em dólares por item é aproximadamente o custo de mais um.</p>`,
    cam: { target: [61.4, 3.0, 0], az: -6, el: 7, dist: 29 }, lit: 'volTangent', look: {}, scene: 'balloon',
    fig: "Volume e raio de um balão",
  },
  {
    kicker: '4.5', title: "Taxas a partir de uma tabela", sub: "estimando uma derivada a partir de dados",
    body: `
      <p class="lede">Quando uma grandeza é conhecida apenas em alguns instantes, estime sua derivada com um quociente de diferenças sobre o menor intervalo que contém o ponto.</p>
      <table class="data">
        <tr><th><i>t</i> (horas)</th>${TAB.t.map(t => `<td>${t}</td>`).join('')}</tr>
        <tr><th><i>W</i>(<i>t</i>) (galões)</th>${TAB.W.map(w => `<td>${w}</td>`).join('')}</tr>
      </table>
      <p>Para estimar <i>W</i> ′(${TAB.at}), use <i>t</i> = 5 e <i>t</i> = 9, que o delimitam:</p>
      <div class="eq">${tex(String.raw`W'(${TAB.at}) \approx \frac{W(9) - W(5)}{9 - 5} = \frac{31}{4}`)}</div>
      <p>ou seja, ${f(M.TAB_EST)} gal/h.</p>
      <p><b>Significado:</b> em <i>t</i> = ${TAB.at} horas, a quantidade de água aumenta cerca de ${f(M.TAB_EST)} galões por hora. A inclinação da secante é a taxa <b>média</b> em [5, 9], nossa melhor aproximação da taxa instantânea.</p>
      <p>Em todas as 12 horas, a taxa média é (248 − 120)/12 = ${f(M.TAB_AVG)} gal/h. As inclinações diminuem a cada intervalo (20, 15, 7.75, 4), então o tanque enche cada vez mais devagar.</p>`,
    cam: { target: [90.3, 3.1, 0], az: -6, el: 6, dist: 30 }, lit: 'secant', look: {}, scene: 'table',
    fig: "Secantes pelos dados",
  },
  {
    kicker: '4.6', title: "Taxas relacionadas", sub: "grandezas que variam juntas",
    body: `
      <p class="lede">Quando duas grandezas estão ligadas por uma equação e ambas variam com o tempo, derivar a equação em relação a <i>t</i> liga as taxas de variação delas.</p>
      <p>Uma pedra cai em um lago e o raio da ondulação cresce a ${M.POND.drdt} m/s. A área interna é <i>A</i> = π<i>r</i>². Tanto <i>A</i> quanto <i>r</i> são funções de <i>t</i>, então a regra da cadeia dá</p>
      <div class="eq">${tex(String.raw`\frac{dA}{dt} = 2\pi r\,\frac{dr}{dt}`)}</div>
      <p>Quando <i>r</i> = ${M.POND.at} m, ${tex.inline(String.raw`\frac{dA}{dt} = 2\pi(${M.POND.at})(${M.POND.drdt}) = 4\pi \approx ${f(M.DA_AT)}\ \text{m}^2/\text{s}`)}.</p>
      <p>O raio cresce de forma constante, mas a área cresce cada vez mais rápido: a cada instante ela ganha uma faixa tão longa quanto a circunferência, 2π<i>r</i> (o anel vermelho-escuro).</p>
      <p>Substitua <i>r</i> = ${M.POND.at} somente <b>depois</b> de derivar. Se substituir antes, <i>A</i> = 16π é constante, e sua derivada é 0.</p>`,
    cam: { target: [120.3, 0, 0.4], az: 0, el: 42, dist: 31 }, lit: 'ripple', look: {}, scene: 'pond',
    fig: "Uma ondulação se espalhando",
  },
  {
    kicker: '4.7', title: "A escada deslizando", sub: "resolvendo um problema de taxas relacionadas",
    body: `
      <p class="lede">O método: faça um desenho, nomeie as grandezas que variam, escreva a equação que as relaciona, derive em relação a <i>t</i> e só então substitua os valores do instante.</p>
      <p>Uma escada de ${M.LAD.L} m está apoiada em uma parede. Seu pé é puxado a ${M.LAD.dxdt} m/s. Com que rapidez o topo desliza para baixo quando o pé está a ${M.LAD.at} m da parede?</p>
      <div class="eq">${tex(String.raw`x^2 + y^2 = 25`)}</div>
      <div class="eq">${tex(String.raw`2x\frac{dx}{dt} + 2y\frac{dy}{dt} = 0`)}</div>
      <p>logo d<i>y</i>/d<i>t</i> = −(<i>x</i>/<i>y</i>)(d<i>x</i>/d<i>t</i>). Em <i>x</i> = ${M.LAD.at}, <i>y</i> = √(25 − 9) = ${f(M.LAD_Y, 0)}:</p>
      <div class="eq">${tex(String.raw`\frac{dy}{dt} = -\frac{3}{4}(${M.LAD.dxdt}) = ${f(M.LAD_DY, 1)}\ \text{m/s}`)}</div>
      <p>O topo desce a ${f(-M.LAD_DY, 1)} m/s; o sinal de menos indica o “para baixo”. O pé se move com velocidade constante, mas o topo acelera ao cair, porque <i>x</i>/<i>y</i> aumenta: em <i>x</i> = ${M.LAD.x1} já são ${f(-M.ladDY(M.LAD.x1))} m/s.</p>`,
    cam: { target: [150.2, 2.7, 0], az: 28, el: 12, dist: 25 }, lit: 'topRate', look: {}, scene: 'ladder',
    fig: "Uma escada deslizando por uma parede",
  },
  {
    kicker: '4.8', title: "O cone que enche", sub: "elimine a variável extra",
    body: `
      <p class="lede">Quando a equação tem uma variável a mais, encontre outra relação (muitas vezes triângulos semelhantes) e use-a para eliminar a variável cuja taxa você não conhece.</p>
      <p>Um cone invertido com ${M.CONE.R} m de raio e ${M.CONE.H} m de profundidade é enchido a ${M.CONE.q} m³/min. Com que rapidez o nível sobe quando a água tem ${M.CONE.at} m de profundidade?</p>
      <p>A água também forma um cone: ${tex.inline(String.raw`V = \tfrac13\pi r^2h`)}. Por triângulos semelhantes, <i>r</i>/<i>h</i> = 2/4, então <i>r</i> = <i>h</i>/2 e</p>
      <div class="eq">${tex(String.raw`V = \frac{\pi h^3}{12} \;\Rightarrow\; \frac{dV}{dt} = \frac{\pi h^2}{4}\frac{dh}{dt}`)}</div>
      <p>Em <i>h</i> = ${M.CONE.at}: ${tex.inline(String.raw`${M.CONE.q} = \frac{9\pi}{4}\frac{dh}{dt}`)}, então</p>
      <div class="eq">${tex(String.raw`\frac{dh}{dt} = \frac{6}{9\pi} \approx ${f(M.CONE_DH, 3)}\ \text{m/min}`)}</div>
      <p>π<i>h</i>²/4 é a área da superfície da água, π<i>r</i>². A mesma vazão de entrada se espalha por uma superfície cada vez maior, então o nível sobe cada vez mais devagar.</p>`,
    cam: { target: [180, 3.0, 0], az: 14, el: 12, dist: 23 }, lit: 'rise', look: {}, scene: 'cone',
    fig: "Um cone invertido sendo enchido",
  },
  {
    kicker: '4.9', title: "A sombra que cresce", sub: "triângulos semelhantes de novo",
    body: `
      <p class="lede">A luz viaja em linha reta, então uma lâmpada, uma pessoa e a ponta da sombra formam triângulos semelhantes.</p>
      <p>Uma pessoa de ${M.SHA.tall} m se afasta de um poste de ${M.SHA.lamp} m a ${M.SHA.v} m/s. Seja <i>x</i> a distância dela até o poste e <i>s</i> o comprimento da sombra. O triângulo grande (lâmpada) e o pequeno (pessoa) compartilham o ângulo na ponta:</p>
      <div class="eq">${tex(String.raw`\frac{s}{1.8} = \frac{x+s}{6}`)}</div>
      <p>logo 6<i>s</i> = 1.8<i>x</i> + 1.8<i>s</i>, 4.2<i>s</i> = 1.8<i>x</i> e <i>s</i> = (3/7)<i>x</i>. Derivando:</p>
      <div class="eq">${tex(String.raw`\frac{ds}{dt} = \tfrac37\frac{dx}{dt} = \tfrac37(${M.SHA.v}) \approx ${f(M.SHA_DS, 3)}\ \text{m/s}`)}</div>
      <p>A sombra aumenta a ${f(M.SHA_DS, 3)} m/s, onde quer que a pessoa esteja: a taxa não depende de <i>x</i>. A ponta se move a ${tex.inline(String.raw`\frac{d(x+s)}{dt} = \tfrac{10}{7}(${M.SHA.v}) \approx ${f(M.SHA_TIP, 3)}`)} m/s, mais rápido que a pessoa. Leia a pergunta com atenção: “o comprimento da sombra” e “a ponta da sombra” são taxas diferentes.</p>`,
    cam: { target: [208.6, 2.8, 0], az: 12, el: 9, dist: 31 }, lit: 'shadowLen', look: {}, scene: 'shadow',
    fig: "Afastando-se de um poste de luz",
  },
  {
    kicker: '4.10', title: "Linearidade local", sub: "a reta tangente como estimativa",
    body: `
      <p class="lede">Dê zoom o bastante em uma função derivável e seu gráfico parece uma reta: ela é quase a sua própria reta tangente.</p>
      <p>Assim, perto de <i>x</i> = <i>a</i>, a reta tangente, ou <b>linearização</b>, aproxima a função:</p>
      <div class="eq">${tex(String.raw`L(x) = f(a) + f'(a)(x - a)`)}</div>
      <p>Para ${tex.inline(String.raw`f(x) = \sqrt{x}`)} em <i>a</i> = 4: <i>f</i>(4) = 2 e ${tex.inline(String.raw`f'(x) = \frac{1}{2\sqrt x}`)}, então <i>f</i> ′(4) = 1/4 e</p>
      <div class="eq">${tex(String.raw`\sqrt{${M.LIN.x}} \approx L(${M.LIN.x}) = 2 + \tfrac14(0.2) = ${f(M.LIN_EST)}`)}</div>
      <p>O valor verdadeiro é ${f(M.LIN_TRUE, 5)}: erro de ${f(M.LIN_EST - M.LIN_TRUE, 5)}. A figura amplia cem vezes a janela em torno de (4, 2); a curva se acomoda sobre a reta vermelha. Longe de <i>a</i> a estimativa piora, então use um ponto conhecido próximo do que você quer.</p>`,
    cam: { target: [240, 3.8, 0], az: -5, el: 4, dist: 25 }, lit: 'zoom', look: {}, scene: 'lin',
    fig: "Ampliando √x",
  },
  {
    kicker: '4.11', title: "Acima ou abaixo?", sub: "a concavidade decide",
    body: `
      <p class="lede">Se a estimativa pela reta tangente é grande ou pequena demais depende de qual lado da curva a reta tangente fica, e isso é a concavidade.</p>
      <p>Se <i>f</i> ″ &lt; 0 perto de <i>a</i> (concavidade para baixo), a curva fica abaixo da tangente: <i>L</i>(<i>x</i>) é uma <b>superestimativa</b>. Se <i>f</i> ″ &gt; 0 (concavidade para cima), a curva fica acima: uma <b>subestimativa</b>.</p>
      <p>Para √<i>x</i>, ${tex.inline(String.raw`f''(x) = -\tfrac14 x^{-3/2} < 0`)}, então ${tex.inline(String.raw`\sqrt{${M.LIN.x}} \approx ${f(M.LIN_EST)}`)} é uma superestimativa (a folga vermelha).</p>
      <p>Para e<sup><i>x</i></sup> em 0, a reta tangente é <i>L</i>(<i>x</i>) = 1 + <i>x</i>, e ${tex.inline(String.raw`(e^x)'' = e^x > 0`)}, então</p>
      <div class="eq">${tex(String.raw`e^{${M.EX_AT}} \approx 1 + (${M.EX_AT}) = ${f(M.EX_EST, 1)}`)}</div>
      <p>é uma subestimativa: o valor verdadeiro é ${f(M.EX_TRUE, 4)} (a folga azul). Na prova AP, justifique com o sinal de <i>f</i> ″ no intervalo entre <i>a</i> e <i>x</i>.</p>`,
    cam: { target: [272, 3.9, 0], az: -5, el: 4, dist: 25 }, lit: 'gapDown', look: {}, scene: 'over',
    fig: "Tangente acima, tangente abaixo",
  },
  {
    kicker: '4.12', title: "Regra de L’Hôpital", sub: "a forma 0/0",
    body: `
      <p class="lede">Se <i>f</i>(<i>x</i>) e <i>g</i>(<i>x</i>) tendem ambas a 0 (ou ambas a ±∞) quando <i>x</i> → <i>a</i>, então o limite de <i>f</i>/<i>g</i> é igual ao limite de <i>f</i> ′/<i>g</i> ′, se este existir.</p>
      <div class="eq">${tex(String.raw`\lim_{x\to a}\frac{f(x)}{g(x)} = \lim_{x\to a}\frac{f'(x)}{g'(x)}`)}</div>
      <p>Em <i>x</i> = 1, ln <i>x</i>/(<i>x</i>² − 1) é 0/0. Derive o numerador e o denominador <b>separadamente</b> (isso não é a regra do quociente):</p>
      <div class="eq">${tex(String.raw`\lim_{x\to1}\frac{\ln x}{x^2-1} = \lim_{x\to1}\frac{1/x}{2x} = \frac12`)}</div>
      <p>Por que funciona: perto de <i>a</i>, as duas funções são quase suas retas tangentes, <i>f</i> ≈ <i>f</i> ′(<i>a</i>)(<i>x</i> − <i>a</i>) e <i>g</i> ≈ <i>g</i> ′(<i>a</i>)(<i>x</i> − <i>a</i>), e o fator (<i>x</i> − <i>a</i>) se cancela. Na figura, as duas alturas diminuem até 0 enquanto a razão entre elas se estabiliza na razão das inclinações, 1 para 2.</p>
      <p>Verifique a forma primeiro: se não for 0/0 nem ∞/∞, a regra não se aplica.</p>`,
    cam: { target: [303.6, 3.3, 0], az: -6, el: 4, dist: 25 }, lit: 'heights', look: {}, scene: 'lh',
    fig: "Duas funções que se anulam juntas",
  },
  {
    kicker: '4.13', title: "L’Hôpital no infinito", sub: "a forma ∞/∞, usada duas vezes",
    body: `
      <p class="lede">A regra funciona do mesmo modo para ∞/∞ e pode ser usada de novo enquanto o resultado ainda for indeterminado.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\lim_{x\to\infty}\frac{x^2}{e^x} &= \lim_{x\to\infty}\frac{2x}{e^x} \\ &= \lim_{x\to\infty}\frac{2}{e^x} = 0\end{aligned}`)}</div>
      <p>Os dois passos partem de ∞/∞. Cada um muda a função, mas não o limite: as três curvas são diferentes, mas todas caem juntas até 0.</p>
      <table class="data">
        <tr><th><i>x</i></th><th><i>x</i>²/e<sup><i>x</i></sup></th><th>2<i>x</i>/e<sup><i>x</i></sup></th><th>2/e<sup><i>x</i></sup></th></tr>
        ${[5, 10].map(x => `<tr><td>${x}</td><td>${M.r0(x).toPrecision(3)}</td><td>${M.r1(x).toPrecision(3)}</td><td>${M.r2(x).toPrecision(3)}</td></tr>`).join('')}
      </table>
      <p>Pare quando a forma deixar de ser indeterminada: 2/e<sup><i>x</i></sup> é 2/∞, claramente 0. Repetidos, os mesmos passos mostram que e<sup><i>x</i></sup> cresce mais rápido que qualquer potência de <i>x</i>.</p>`,
    cam: { target: [334, 3.2, 0], az: -6, el: 4, dist: 23 }, lit: 'ratio0', look: {}, scene: 'inf',
    fig: "Três razões, um limite",
  },
];

const r = (x, n = 2) => f(x, n);
export const PLATES = {
  // 4.1
  tempGraph: { text: "A temperatura do café, T(t) = 20 + 70e^(−0.08t). Ela cai rápido no início e depois se estabiliza em direção aos 20 °C do ambiente.", facts: s => [['t', `${r(s.coffee.t, 1)} min`], ['T(t)', `${r(M.temp(s.coffee.t))} °C`]] },
  tangent: { text: "A inclinação da reta tangente é a taxa de variação instantânea, T′(t). Suas unidades são as unidades da subida do gráfico sobre as da corrida: °C por minuto.", facts: s => [['T′(t)', `${r(M.dtemp(s.coffee.t))} °C/min`], ['T″(t)', `${r(M.d2temp(s.coffee.t), 3)} °C/min²`], ['meaning', M.dtemp(s.coffee.t) < 0 ? 'cooling' : 'warming']] },
  cup: { text: "O termômetro está desenhado na escala de altura do gráfico: sua coluna vermelha fica no mesmo nível do ponto em movimento.", facts: s => [['temperature', `${r(M.temp(s.coffee.t), 1)} °C`], ['room', `${M.COFFEE.room} °C`]] },
  // 4.2–4.3
  xGraph: { text: "Posição em função do tempo. Sua inclinação é a velocidade: onde a tangente é horizontal (t = 1 e t = 3), a partícula está momentaneamente em repouso.", facts: s => [['x(t)', `${r(M.px(s.part.t))} m`], ["inclinação = v", `${r(M.pv(s.part.t))} m/s`]] },
  vGraph: { text: "Velocidade em função do tempo. Seu sinal é o sentido; sua inclinação é a aceleração; sua distância ao eixo é a rapidez.", facts: s => [['v(t)', `${r(M.pv(s.part.t))} m/s`], ['speed', `${r(Math.abs(M.pv(s.part.t)))} m/s`], ["inclinação = a", `${r(M.pa(s.part.t))} m/s²`]] },
  aGraph: { text: "Aceleração em função do tempo: a = 6t − 12, nula em t = 2. Compare seu sinal com o da velocidade para distinguir aceleração de desaceleração.", facts: s => [['a(t)', `${r(M.pa(s.part.t))} m/s²`], ['v·a', M.speedingUp(s.part.t) ? "> 0: acelerando" : "< 0: desacelerando"]] },
  line: { text: "A reta numérica sobre a qual a partícula se move. O rastro é dividido em faixas, uma por trecho: para a direita até t = 1, para a esquerda até t = 3 e depois para a direita de novo.", facts: s => [['position', `${r(M.px(s.part.t))} m`], ["distância percorrida até agora", `${r(M.pdist(s.part.t))} m`]] },
  particle: { text: "A seta preta é a velocidade, a vermelha é a aceleração. Quando apontam no mesmo sentido, a partícula acelera.", facts: s => [['t', `${r(s.part.t)} s`], ['v', `${r(M.pv(s.part.t))} m/s`], ['a', `${r(M.pa(s.part.t))} m/s²`]] },
  // 4.4
  volGraph: { text: "Volume em função do raio, V = (4/3)πr³. Nenhum dos eixos é o tempo: a inclinação é uma taxa de volume por unidade de raio.", facts: s => [['r', `${r(M.balR(s.balloon.t))} cm`], ['V', `${r(M.bvol(M.balR(s.balloon.t)), 1)} cm³`]] },
  volTangent: { text: "A inclinação dV/dr = 4πr² é a área da superfície. Ela cresce com r: cada centímetro extra de raio acrescenta mais volume que o anterior.", facts: s => [['dV/dr', `${r(M.bdvol(M.balR(s.balloon.t)), 1)} cm³/cm`]] },
  balloon: { text: "Uma esfera de raio r, crescendo.", facts: s => [['r', `${r(M.balR(s.balloon.t))} cm`], ['V', `${r(M.bvol(M.balR(s.balloon.t)), 1)} cm³`]] },
  shell: { text: `Uma casca de ${M.BAL.dr} cm de espessura. Seu volume é aproximadamente a área da superfície vezes a espessura: ΔV ≈ 4πr²·Δr.`, facts: s => { const q = M.balR(s.balloon.t); return [['estimate', `${r(M.bdvol(q) * M.BAL.dr, 1)} cm³`], ['exact', `${r(M.bvol(q + M.BAL.dr) - M.bvol(q), 1)} cm³`]]; } },
  // 4.5
  data: { text: "Cinco leituras de W(t). Entre as leituras não sabemos nada com certeza; os segmentos cinza apenas ligam os pontos.", facts: () => M.TAB.t.map((t, i) => [`W(${t})`, `${M.TAB.W[i]} gal`]) },
  secant: { text: "A secante por duas leituras vizinhas. Sua inclinação, ΔW/Δt, é a taxa média nesse intervalo e estima W′ dentro dele.", facts: s => { let i = 0; while (i < 3 && s.table.t > M.TAB.t[i + 1]) i++; return [['interval', `[${M.TAB.t[i]}, ${M.TAB.t[i + 1]}] h`], ['slope', `${r(M.tabSlope(i))} gal/h`]]; } },
  waterTank: { text: "O tanque de onde vêm as leituras, enchendo cada vez mais devagar com o passar do tempo.", facts: s => [['t', `${r(s.table.t, 1)} h`], ["W (unido)", `${r(M.tabW(s.table.t), 0)} gal`]] },
  // 4.6
  pond: { text: "Água parada. A pedra acabou de cair no centro.", facts: () => [['dr/dt', `${M.POND.drdt} m/s`]] },
  ripple: { text: "A ondulação e a área dentro dela. O anel escuro é a área que ela ganha no próximo quarto de segundo: cerca de a circunferência vezes o crescimento do raio.", facts: s => { const q = M.pondR(s.pond.t); return [['r', `${r(q)} m`], ['A', `${r(M.pondA(q))} m²`], ["dA/dt = 2πr·dr/dt", `${r(M.pondDA(q))} m²/s`]]; } },
  radius: { text: "O raio cresce a uma taxa constante de 0.5 m/s. Sua taxa é dada; a taxa da área é o que vamos encontrar.", facts: s => [['r', `${r(M.pondR(s.pond.t))} m`], ['dr/dt', `${M.POND.drdt} m/s`]] },
  // 4.7
  wall: { text: "A parede encontra o chão em ângulo reto, então x² + y² = 5² em todo instante.", facts: () => [['ladder', `${M.LAD.L} m`]] },
  ladder: { text: "As duas pontas se movem; o comprimento não. Esse comprimento fixo é o que liga dx/dt a dy/dt.", facts: s => { const x = M.ladX(s.ladder.t); return [['x', `${r(x)} m`], ['y', `${r(M.ladY(x))} m`], ["x² + y²", `${r(x * x + M.ladY(x) ** 2)} m²`]]; } },
  footRate: { text: "O pé é puxado para fora com taxa constante.", facts: () => [['dx/dt', `+${r(M.LAD.dxdt)} m/s`]] },
  topRate: { text: "A velocidade do topo, dy/dt = −(x/y)·dx/dt. Conforme a escada se deita, x/y cresce e o topo desce mais rápido.", facts: s => { const x = M.ladX(s.ladder.t); return [['x/y', `${r(x / M.ladY(x))}`], ['dy/dt', `${r(M.ladDY(x))} m/s`], ['dθ/dt', `${r(M.ladDTH(x), 3)} rad/s`]]; } },
  // 4.8
  tank: { text: `Um cone invertido, com ${M.CONE.R} m no topo (raio) e ${M.CONE.H} m de profundidade. Cada fatia horizontal é um círculo cujo raio é metade da sua altura acima da ponta.`, facts: () => [["volume quando cheio", `${r(M.coneV(M.CONE.H))} m³`]] },
  water: { text: "A água é um cone semelhante ao tanque: r = h/2, então V = πh³/12 depende só de h.", facts: s => { const h = M.coneHt(s.cone.t); return [['h', `${r(h)} m`], ['r', `${r(h / 2)} m`], ['V', `${r(M.coneV(h))} m³`]]; } },
  rise: { text: "A taxa do nível, dh/dt = 1.5 / (πr²): a vazão de entrada dividida pela área da superfície.", facts: s => { const h = M.coneHt(s.cone.t); return [["área da superfície", `${r(Math.PI * (h / 2) ** 2)} m²`], ['dh/dt', `${r(M.coneDH(h), 3)} m/min`]]; } },
  // 4.9
  lamp: { text: "A luz, a 6 m de altura. O raio vermelho que sai dela passa rente à cabeça da pessoa e chega à ponta da sombra.", facts: () => [['height', `${M.SHA.lamp} m`]] },
  person: { text: "A pessoa, afastando-se do poste em ritmo constante.", facts: s => [['x', `${r(M.shaX(s.shadow.t))} m`], ['dx/dt', `${r(M.SHA.v, 1)} m/s`]] },
  shadowLen: { text: "A sombra, s = (3/7)x. Seu comprimento cresce a (3/7)(1.2) m/s, constante; sua ponta se move a (10/7)(1.2) m/s.", facts: s => { const x = M.shaX(s.shadow.t); return [['s', `${r(M.shaS(x))} m`], ['ds/dt', `${r(M.SHA_DS, 3)} m/s`], ["velocidade da ponta", `${r(M.SHA_TIP, 3)} m/s`]]; } },
  // 4.10
  overview: { text: "O gráfico inteiro de √x. A moldura vermelha é a janela mostrada ampliada à direita, aproximando-se de (4, 2).", facts: s => { const k = M.zoomK(s.lin.t); return [['window', `${r(4 - 2 * k)} ≤ x ≤ ${r(4 + 2 * k)}`]]; } },
  zoom: { text: "A janela em torno de (4, 2), ampliada para sempre preencher o mesmo quadrado. Conforme ela diminui, a curva fica indistinguível da sua reta tangente.", facts: s => { const k = M.zoomK(s.lin.t); return [['magnification', `×${Math.round(M.ZOOM0 / k)}`], ["√x na borda da janela", `${r(M.sq(4 + 2 * k), 4)}`], ["L(x) ali", `${r(M.sqL(4 + 2 * k), 4)}`]]; } },
  tangentLine: { text: "A reta tangente em x = 4, L(x) = 2 + (x − 4)/4.", facts: () => [['L(4.2)', r(M.LIN_EST, 4)], ['√4.2', r(M.LIN_TRUE, 4)]] },
  // 4.11
  concDown: { text: "√x é côncava para baixo: f″(x) = −x^(−3/2)/4 < 0. Ela se curva para longe, abaixo da reta tangente.", facts: s => [['x', r(M.ovrX(s.over.t))], ['f″(x)', r(-0.25 * M.ovrX(s.over.t) ** -1.5, 4)]] },
  concUp: { text: "eˣ é côncava para cima: sua derivada segunda é eˣ > 0. Ela se curva para longe, acima da reta tangente.", facts: s => [['x', r(M.ovrU(s.over.t))], ['f″(x)', r(Math.exp(M.ovrU(s.over.t)), 4)]] },
  gapDown: { text: "O erro L(x) − √x, positivo: a estimativa pela reta tangente é grande demais.", facts: s => { const x = M.ovrX(s.over.t); return [['L(x)', r(M.sqL(x), 4)], ['√x', r(M.sq(x), 4)], ["L − f", r(M.sqL(x) - M.sq(x), 4)]]; } },
  gapUp: { text: "O erro L(x) − eˣ, negativo: a estimativa pela reta tangente é pequena demais.", facts: s => { const u = M.ovrU(s.over.t); return [['L(x)', r(M.exL(u), 4)], ['eˣ', r(Math.exp(u), 4)], ["L − f", r(M.exL(u) - Math.exp(u), 4)]]; } },
  // 4.12
  numer: { text: "A de cima, ln x. Ela passa por (1, 0) com inclinação 1.", facts: s => [['f(x)', r(M.lhF(M.lhX(s.lh.t)), 4)], ["f′(x) = 1/x", r(M.lhDF(M.lhX(s.lh.t)), 4)]] },
  denom: { text: "A de baixo, x² − 1. Ela passa por (1, 0) com inclinação 2.", facts: s => [['g(x)', r(M.lhG(M.lhX(s.lh.t)), 4)], ["g′(x) = 2x", r(M.lhDG(M.lhX(s.lh.t)), 4)]] },
  tangents: { text: "As duas retas tangentes em x = 1, y = x − 1 e y = 2(x − 1). Perto de 1 as curvas as acompanham, então f/g ≈ (x − 1)/(2(x − 1)) = 1/2.", facts: () => [['f′(1)/g′(1)', '1/2']] },
  heights: { text: "f(x) e g(x) no x em movimento, desenhadas como alturas. Ambas tendem a 0, mas uma continua com cerca de metade da outra.", facts: s => { const x = M.lhX(s.lh.t); return [['x', r(x, 4)], ['f/g', r(M.lhF(x) / M.lhG(x), 4)], ['f′/g′', r(M.lhDF(x) / M.lhDG(x), 4)]]; } },
  // 4.13
  ratio0: { text: "x²/eˣ: numerador e denominador crescem sem limite, a forma ∞/∞.", facts: s => { const x = M.infX(s.inf.t); return [['x', r(x)], ['x²/eˣ', M.r0(x).toPrecision(3)]]; } },
  ratio1: { text: "Depois de um passo, 2x/eˣ. Ainda ∞/∞, então aplique a regra de novo.", facts: s => { const x = M.infX(s.inf.t); return [['x', r(x)], ['2x/eˣ', M.r1(x).toPrecision(3)]]; } },
  ratio2: { text: "Depois de dois passos, 2/eˣ: o numerador é constante, o denominador cresce sem limite, então o limite é 0.", facts: s => { const x = M.infX(s.inf.t); return [['x', r(x)], ['2/eˣ', M.r2(x).toPrecision(3)]]; } },
};
