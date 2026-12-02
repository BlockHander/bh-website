// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);           // true minus sign
// a × 10ⁿ, in HTML and in tex
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e}</sup>`; };
const sciT = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} \\times 10^{${e}}`; };
const nm = x => (x * 1e9).toFixed(0), mm = (x, n = 2) => (x * 1e3).toFixed(n);
const S = M.STRING;

export const PAGES = [
  {
    kicker: "Capítulo 18", title: "Ondas, som e óptica física", sub: "ondas, interferência e luz",
    body: `
      <p class="lede">Uma onda leva energia de um lugar a outro enquanto aquilo por onde ela viaja fica onde está. Uma corda tocada, o ar em um tubo e a própria luz fazem isso.</p>
      <p>Na figura, uma corda presa nas duas pontas vibra em três ventres. Duas ondas correm por ela em sentidos opostos e se somam de modo que alguns pontos nunca se movem. Abaixo, o ar em um tubo aberto e em um fechado faz a mesma coisa ao longo do tubo.</p>
      <p>Este capítulo começa com o que é uma onda e com que rapidez ela vai, depois segue as ondas até as fronteiras, através de polarizadores e por fontes em movimento. Em seguida soma ondas: batimentos, ondas estacionárias e as franjas claras e escuras que a luz forma em fendas e em películas finas, a prova de que a luz é uma onda.</p>`,
    cam: { target: [ST.stand, -0.3, 0], az: 0, el: 6, dist: 34 }, lit: 'standing', look: {}, scene: 'stand',
    fig: "Uma corda e dois tubos em ondas estacionárias",
  },
  {
    kicker: '18.1', title: "Propriedades de pulsos e ondas", sub: "a energia se move, o meio fica",
    body: `
      <p class="lede">Uma <b>onda</b> leva energia e momento linear de um lugar a outro sem levar matéria junto. Cada pedaço do meio se move um pouco e volta; o que viaja é a perturbação.</p>
      <p>As <b>ondas mecânicas</b>, como as ondas em uma corda ou o som, precisam de um meio para viajar. As <b>ondas eletromagnéticas</b> não precisam de nenhum: a luz atravessa o espaço vazio a <i>c</i> = ${sci(M.C_LIGHT)} m/s.</p>
      <p>Em uma onda <b>transversal</b>, o meio se move perpendicularmente à direção em que a onda viaja, como a corda da figura. Em uma onda <b>longitudinal</b>, ele se move para a frente e para trás ao longo dessa direção, formando <b>compressões</b>, onde o meio fica amontoado, e <b>rarefações</b>, onde fica mais espalhado. O som no ar é longitudinal.</p>
      <p>A velocidade de uma onda é determinada pelo meio, não pela força ou pela frequência com que ele é agitado. Em uma corda sob tração <i>F</i><sub>T</sub> com massa por comprimento <i>m</i>/ℓ:</p>
      <div class="eq">${tex(String.raw`v = \sqrt{\frac{F_T}{m/\ell}}`)}</div>
      <p><b>Exemplo.</b> Uma corda com <i>m</i>/ℓ = ${S.mu.toFixed(4)} kg/m é mantida a ${f(S.FT)} N:</p>
      <div class="eq">${tex(String.raw`v = \sqrt{\frac{${f(S.FT)}\ \text{N}}{${S.mu.toFixed(4)}\ \text{kg/m}}} = ${f(M.V_STRING)}\ \text{m/s}`)}</div>
      <p>Quatro vezes a tração dobra a velocidade, para ${f(M.V_STRING4, 0)} m/s. O som viaja a cerca de ${M.V_SOUND} m/s no ar a 20 °C, e mais rápido em ar mais quente.</p>
      <p>A <b>amplitude</b> é o maior deslocamento a partir do repouso. Uma amplitude maior leva mais energia. No som, a amplitude é o quanto a pressão oscila acima e abaixo do normal, e determina o volume.</p>`,
    cam: { target: [ST.pulse, 0, 0], az: 0, el: 6, dist: 30 }, lit: 'bit', look: {}, scene: 'pulse',
    fig: "Um pulso transversal e uma onda longitudinal",
  },
  {
    kicker: '18.2', title: "Ondas periódicas", sub: "λ = v/f",
    body: `
      <p class="lede">Uma fonte que repete seu movimento emite uma <b>onda periódica</b>. Cada ponto do meio passa pelo mesmo ciclo, repetidamente.</p>
      <p>O <b>período</b> <i>T</i> é o tempo de um ciclo, e a <b>frequência</b> <i>f</i> é o número de ciclos por segundo:</p>
      <div class="eq">${tex(String.raw`T = \frac{1}{f}`)}</div>
      <p>O <b>comprimento de onda</b> λ é o comprimento de um ciclo ao longo da onda, de crista a crista. Em um período a onda avança um comprimento de onda, então</p>
      <div class="eq">${tex(String.raw`v = \frac{\lambda}{T} = \lambda f \qquad \lambda = \frac{v}{f}`)}</div>
      <p><b>Exemplo.</b> A corda de 14.1 (<i>v</i> = ${f(M.V_STRING)} m/s) é agitada a ${f(M.PER.f)} Hz:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\lambda &= \frac{${f(M.V_STRING)}}{${f(M.PER.f)}} = ${M.PER_LAM.toFixed(2)}\ \text{m} \\ T &= \frac{1}{${f(M.PER.f)}} = ${M.PER_T.toFixed(4)}\ \text{s}\end{aligned}`)}</div>
      <p>Os dois gráficos se parecem, mas dizem coisas diferentes. O deslocamento contra a posição, uma foto da corda inteira, mostra λ: ${tex.inline(String.raw`y(x) = A\cos(2\pi x/\lambda)`)}. O deslocamento contra o tempo, para um ponto, mostra <i>T</i>: ${tex.inline(String.raw`y(t) = A\cos(2\pi f t)`)}.</p>
      <p>A fonte define a frequência; o meio define a velocidade. Assim, no som, uma <b>altura</b> maior é uma frequência maior e um comprimento de onda menor: um diapasão de ${M.SOUND.f} Hz produz ondas de ${M.SOUND_LAM.toFixed(3)} m no ar. A amplitude não depende da frequência, mas, com a mesma amplitude, uma onda de frequência maior leva mais energia.</p>`,
    cam: { target: [ST.per, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'point', look: {}, scene: 'per',
    fig: "Foto e histórico de uma onda de 40.0 Hz",
  },
  {
    kicker: '18.3', title: "Comportamento das ondas em fronteiras", sub: "refletida, transmitida, às vezes invertida",
    body: `
      <p class="lede">Quando uma onda chega à fronteira entre dois meios, parte dela é <b>refletida</b> de volta e parte é <b>transmitida</b> para o novo meio.</p>
      <p>Ao passar para um meio onde as ondas viajam <b>mais devagar</b> (uma corda mais pesada, por exemplo), o pulso refletido volta <b>invertido</b>. Ao passar para um onde viajam <b>mais depressa</b>, volta direito. O pulso transmitido é sempre direito.</p>
      <p>Uma corda amarrada a uma parede é o caso extremo do meio lento: a ponta não pode se mover, e o pulso inteiro se reflete invertido. Uma corda cuja ponta pode deslizar livremente o reflete direito.</p>
      <p>A <b>frequência</b> não muda na fronteira: o novo meio é agitado pelo antigo, ciclo por ciclo. A velocidade muda, então o comprimento de onda muda junto.</p>
      <p><b>Exemplo.</b> A onda de ${f(M.PER.f)} Hz de 14.2 passa para uma corda ${M.BND_MU} vezes mais pesada por metro, sob a mesma tração:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}v_2 &= \sqrt{\frac{${f(S.FT)}}{${M.BND_MU}(${S.mu.toFixed(4)})}} = ${f(M.V_HEAVY)}\ \text{m/s} \\ \lambda_2 &= \frac{${f(M.V_HEAVY)}}{${f(M.PER.f)}} = ${(M.V_HEAVY / M.PER.f).toFixed(2)}\ \text{m}\end{aligned}`)}</div>
      <p>Metade da velocidade, metade do comprimento de onda, os mesmos ${f(M.PER.f)} Hz. Na figura, o pulso transmitido é mais estreito na corda lenta e mais largo na rápida, pelo mesmo motivo.</p>`,
    cam: { target: [ST.bnd, 0, 0], az: 0, el: 5, dist: 28 }, lit: 'lightHeavy', look: {}, scene: 'bnd',
    fig: "Um pulso encontra uma corda mais pesada e uma mais leve",
  },
  {
    kicker: '18.4', title: "Polarização", sub: "só ondas transversais podem ser polarizadas",
    body: `
      <p class="lede">Em uma onda transversal, o meio, ou o campo, se move transversalmente à direção de propagação, e transversalmente pode ser para cima e para baixo, de lado a lado ou qualquer direção intermediária. Uma onda que se move em uma única direção é <b>polarizada</b>.</p>
      <p>A luz do Sol ou de uma lâmpada é <b>não polarizada</b>: seu campo elétrico aponta em todas as direções transversais ao feixe, mudando o tempo todo. Um <b>polarizador</b> deixa passar apenas a parte do campo ao longo do seu eixo, então o que sai é polarizado ao longo desse eixo e tem menor intensidade (potência por área).</p>
      <p>Um segundo polarizador, o <b>analisador</b>, girado para o mesmo eixo, deixa essa luz passar. Girado para longe, deixa passar menos, e cruzado a 90° não deixa passar nada.</p>
      <p>Só ondas transversais podem ser polarizadas. A luz pode, o que é uma evidência de que a luz é uma onda transversal. O som não pode: seu ar se move apenas ao longo da direção de propagação, então não há direção transversal para escolher.</p>
      <p>A luz refletida na água ou em uma estrada é parcialmente polarizada, principalmente de lado a lado. Óculos de sol polarizados têm eixo vertical, então bloqueiam grande parte desse brilho e deixam passar o resto da vista.</p>`,
    cam: { target: [ST.pol + 0.4, 0, 0], az: 30, el: 18, dist: 30 }, lit: 'analyzer', look: {}, scene: 'pol',
    fig: "Um polarizador e um analisador que gira",
  },
  {
    kicker: '18.5', title: "Ondas eletromagnéticas", sub: "campos que se carregam sozinhos",
    body: `
      <p class="lede">Uma <b>onda eletromagnética</b> é um campo elétrico e um campo magnético oscilando juntos. Cada campo variável produz o outro, então a onda não precisa de meio.</p>
      <p>Os dois campos são perpendiculares entre si e à direção de propagação: uma onda EM é transversal. Eles sobem e descem em fase. No vácuo toda onda EM viaja a <i>c</i> = ${sci(M.C_LIGHT)} m/s, então λ = <i>c</i>/<i>f</i>.</p>
      <p><b>Exemplos.</b> Uma estação de rádio FM transmitindo a ${f(M.FM.f / 1e6, 0)} MHz e luz verde de comprimento de onda ${nm(M.GREEN.lam)} nm:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\lambda &= \frac{${sciT(M.C_LIGHT)}}{${sciT(M.FM.f)}} = ${M.FM_LAM.toFixed(2)}\ \text{m} \\ f &= \frac{${sciT(M.C_LIGHT)}}{${sciT(M.GREEN.lam)}} = ${sciT(M.GREEN_F)}\ \text{Hz}\end{aligned}`)}</div>
      <p>O <b>espectro eletromagnético</b> é toda a faixa, em ordem decrescente de comprimento de onda (e crescente de frequência):</p>
      <p class="eq">${M.SPECTRUM.join(' → ')}</p>
      <p>A luz visível é uma faixa estreita no meio, do vermelho (o maior comprimento de onda) passando por laranja, amarelo, verde e azul até o violeta (o menor). O que importa é a ordem, não os limites exatos de cada faixa.</p>`,
    cam: { target: [ST.em, -0.5, 0], az: 16, el: 12, dist: 30 }, lit: 'efield', look: {}, scene: 'em',
    fig: "Uma onda eletromagnética e o espectro",
  },
  {
    kicker: '18.6', title: "O efeito Doppler", sub: "mais agudo à frente, mais grave atrás",
    body: `
      <p class="lede">A sirene de uma ambulância soa mais aguda quando se aproxima de você e fica mais grave quando passa e se afasta. Essa mudança é o <b>efeito Doppler</b>.</p>
      <p>A fonte emite uma crista por período, cada uma se espalhando com a velocidade da onda a partir de onde a fonte estava quando ela saiu. Uma fonte que se move em direção a um ouvinte coloca cada nova crista mais perto da anterior, então as cristas chegam amontoadas: um comprimento de onda menor e uma frequência observada <b>maior</b>. Atrás da fonte elas ficam mais espalhadas: um comprimento de onda maior e uma frequência <b>menor</b>.</p>
      <p>O mesmo acontece se for o ouvinte que se move: em direção à fonte, mais cristas chegam ao ouvinte a cada segundo. O que importa é o movimento relativo. Aproximando-se: mais agudo; afastando-se: mais grave. Quanto maior a velocidade relativa, maior a mudança.</p>
      <p>A própria fonte não muda sua frequência. Um ouvinte que se move junto com ela ouve o tom verdadeiro.</p>
      <p>A luz também mostra o efeito. Uma estrela ou galáxia que se afasta de nós tem sua luz deslocada para comprimentos de onda maiores (desvio para o vermelho); uma que se aproxima é deslocada para menores.</p>
      <p>Na figura, a fonte oscila para a frente e para trás a até ${f(M.DOP_RATIO, 2)} vezes a velocidade da onda.</p>`,
    cam: { target: [ST.dop, 0, 0], az: 0, el: 8, dist: 30 }, lit: 'crests', look: {}, scene: 'dop',
    fig: "Cristas de uma fonte em movimento",
  },
  {
    kicker: '18.7', title: "Interferência de ondas e batimentos", sub: "as ondas se somam onde se encontram",
    body: `
      <p class="lede">Quando duas ondas se encontram no mesmo meio, o deslocamento em cada ponto é a soma dos deslocamentos que cada onda causaria sozinha. Esse é o <b>princípio da superposição</b>.</p>
      <p>Dois pulsos se chocam, somam-se enquanto se sobrepõem e seguem adiante inalterados, como se o outro nunca tivesse estado ali. Onde duas cristas ou dois vales se encontram, os deslocamentos se somam: <b>interferência construtiva</b>. Onde uma crista encontra um vale, eles se cancelam: <b>interferência destrutiva</b>.</p>
      <p>Dois sons de frequências ligeiramente diferentes entram e saem de fase. Em fase, eles se somam e o som é forte; fora de fase, cancelam-se e o som é fraco. A intensidade sobe e desce na <b>frequência de batimento</b>:</p>
      <div class="eq">${tex(String.raw`|f_\text{beat}| = |f_1 - f_2|`)}</div>
      <p><b>Exemplo.</b> Diapasões de ${M.FORKS.f1} Hz e ${M.FORKS.f2} Hz soando juntos produzem ${M.FORKS_BEAT} batimentos por segundo. Na figura, ${M.BEAT.f1} Hz e ${M.BEAT.f2} Hz produzem ${M.BEAT_F} batimentos no segundo mostrado.</p>
      <p>Os músicos afinam assim: tocam a nota contra uma referência e ajustam até os batimentos desacelerarem e pararem. Os batimentos dão a diferença entre as frequências, não qual é a maior; para descobrir, mude uma um pouco e veja se os batimentos ficam mais rápidos ou mais lentos.</p>`,
    cam: { target: [ST.sup, 0, 0], az: 0, el: 4, dist: 34 }, lit: 'beats', look: {}, scene: 'sup',
    fig: "Pulsos que se atravessam, e batimentos",
  },
  {
    kicker: '18.8', title: "Ondas estacionárias", sub: "nós, ventres e harmônicos",
    body: `
      <p class="lede">Duas ondas idênticas que viajam em sentidos opostos, como uma onda em uma corda e sua reflexão na ponta, somam-se em uma <b>onda estacionária</b>: um padrão que oscila no lugar sem se propagar.</p>
      <p>Nos <b>nós</b>, as duas ondas sempre se cancelam e o meio nunca se move. No meio do caminho entre eles, nos <b>ventres</b>, ele se move ao máximo. Nós vizinhos estão a meio comprimento de onda um do outro.</p>
      <p>Só cabem certos comprimentos de onda. Uma corda presa nas duas pontas tem um nó em cada ponta, então comporta um número inteiro de meios comprimentos de onda, e seus <b>harmônicos</b> são</p>
      <div class="eq">${tex(String.raw`\begin{gathered}\lambda_n = \frac{2L}{n} \qquad f_n = \frac{nv}{2L} \\ n = 1, 2, 3, \dots\end{gathered}`)}</div>
      <p><b>Exemplo.</b> A corda de ${f(M.V_STRING)} m/s tem ${M.STAND.L.toFixed(2)} m de comprimento. Sua fundamental é ${f(M.STAND_F1)} Hz, e o terceiro harmônico na figura é ${f(M.standF(3), 0)} Hz, com λ = ${M.STAND_LAM.toFixed(3)} m.</p>
      <p>Em um tubo, o ar se move para a frente e para trás ao longo dele. Uma extremidade <b>aberta</b> é um ventre de deslocamento; uma extremidade <b>fechada</b> é um nó. Um tubo aberto nas duas pontas se comporta como a corda (e como uma corda livre nas duas pontas): todos os harmônicos, ${tex.inline(String.raw`f_n = nv/2L`)}. Um tubo fechado em uma ponta tem um nó em uma extremidade e um ventre na outra, então comporta um número ímpar de quartos de comprimento de onda: ${tex.inline(String.raw`f_n = nv/4L`)}, com <i>n</i> apenas ímpar. O mesmo vale para uma corda presa em uma ponta e livre na outra.</p>
      <table class="data">
        <tr><th>tubo de ${M.PIPE.L.toFixed(3)} m, <i>v</i> = ${M.V_SOUND} m/s</th><td><i>n</i> = 1</td><td>2</td><td>3</td></tr>
        <tr><th>aberto nas duas pontas (Hz)</th><td>${f(M.OPEN_F(1), 0)}</td><td>${f(M.OPEN_F(2), 0)}</td><td>${f(M.OPEN_F(3), 0)}</td></tr>
        <tr><th>fechado em uma ponta (Hz)</th><td>${f(M.CLOSED_F(1))}</td><td>nenhum</td><td>${f(M.CLOSED_F(3))}</td></tr>
      </table>`,
    cam: { target: [ST.stand, -0.3, 0], az: 0, el: 6, dist: 32 }, lit: 'nodes', look: {}, scene: 'stand',
    fig: "Ondas estacionárias em uma corda e em tubos",
  },
  {
    kicker: '18.9', title: "Difração", sub: "as ondas se espalham por aberturas e contornam bordas",
    body: `
      <p class="lede">Uma onda que passa por uma abertura, ou por uma borda, se espalha na região atrás dela. Isso é a <b>difração</b>. Ela é mais forte quando a abertura tem cerca do tamanho do comprimento de onda.</p>
      <p>O som, com comprimentos de onda de cerca de um metro, contorna portas, por isso você ouve atrás de esquinas. A luz, com comprimentos de onda perto de ${nm(M.SS.lam)} nm, precisa de uma fenda muito mais estreita para que o espalhamento seja fácil de ver.</p>
      <p>A luz através de uma fenda simples de largura <i>a</i> forma um centro claro e largo com faixas mais fracas ao lado. A luz das duas metades da fenda se cancela nos ângulos em que a diferença de caminho através da fenda, ${tex.inline(String.raw`\Delta D = a\sin\theta`)}, é um número inteiro de comprimentos de onda:</p>
      <div class="eq">${tex(String.raw`\begin{gathered}a\sin\theta = m\lambda \qquad a\frac{y_\text{min}}{L} \approx m\lambda \\ m = 1, 2, 3, \dots\end{gathered}`)}</div>
      <p>A segunda forma usa a aproximação de ângulos pequenos para uma tela a uma distância <i>L</i>.</p>
      <p><b>Exemplo.</b> Luz de ${nm(M.SS.lam)} nm passa por uma fenda de ${mm(M.SS.a, 4)} mm de largura até uma tela a ${f(M.SS.L, 2)} m. A primeira franja escura está em</p>
      <div class="eq">${tex(String.raw`\begin{aligned}y_1 &= \frac{\lambda L}{a} = \frac{(${sciT(M.SS.lam)})(${f(M.SS.L, 2)})}{${sciT(M.SS.a)}} \\ &= ${(M.SS_Y1 * 100).toFixed(2)}\ \text{cm}\end{aligned}`)}</div>
      <p>A faixa central clara vai de um primeiro mínimo ao outro, ${(2 * M.SS_Y1 * 100).toFixed(2)} cm, o dobro da largura das outras. Uma fenda mais estreita espalha mais o padrão. O padrão também depende do formato da abertura: um furo redondo produz um disco claro com anéis ao redor.</p>`,
    cam: { target: [ST.slit + 2.2, 0, 0], az: 0, el: 6, dist: 31 }, lit: 'slitScreen', look: {}, scene: 'slit',
    fig: "Uma fenda simples e suas franjas",
  },
  {
    kicker: '18.10', title: "Interferência em fenda dupla e redes de difração", sub: "d sen θ = mλ",
    body: `
      <p class="lede">A luz que atravessa duas fendas estreitas separadas por uma distância <i>d</i> se espalha a partir de cada uma e se sobrepõe. As duas fendas são iluminadas pela mesma onda, então agem como duas fontes em fase, e em uma tela formam <b>franjas</b> claras e escuras igualmente espaçadas.</p>
      <p>Para chegar a um ponto no ângulo θ, a luz de uma fenda percorre ${tex.inline(String.raw`\Delta D = d\sin\theta`)} a mais que a luz da outra. Onde isso é um número inteiro de comprimentos de onda, as ondas chegam em fase e a franja é clara:</p>
      <div class="eq">${tex(String.raw`\begin{gathered}d\sin\theta = m\lambda \qquad d\frac{y_\text{max}}{L} \approx m\lambda \\ m = 0, 1, 2, \dots\end{gathered}`)}</div>
      <p>No meio do caminho, onde Δ<i>D</i> é um número inteiro mais meio comprimento de onda, elas se cancelam. As franjas claras são igualmente espaçadas, Δ<i>y</i> = λ<i>L</i>/<i>d</i>, e enfraquecem nas laterais porque seguem o padrão de fenda simples de cada fenda.</p>
      <p><b>Exemplo.</b> Fendas separadas por ${mm(M.DS.d, 3)} mm, luz de ${nm(M.DS.lam)} nm, tela a ${f(M.DS.L, 2)} m:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta y &= \frac{(${sciT(M.DS.lam)})(${f(M.DS.L, 2)})}{${sciT(M.DS.d)}} \\ &= ${mm(M.DS_DY)}\ \text{mm}\end{aligned}`)}</div>
      <p>O experimento de dupla fenda de Young mostrou isso em 1801. Partículas formariam duas faixas claras; só ondas podem se cancelar e formar franjas escuras, então isso é evidência de que a luz é uma onda.</p>
      <p>Uma <b>rede de difração</b> tem muitas fendas igualmente espaçadas. Seus máximos claros ficam nos mesmos ângulos, d sen θ = mλ, mas são muito mais nítidos e brilhantes. Com luz branca o centro (<i>m</i> = 0) continua branco, e cada ordem superior se abre em um espectro com o violeta mais perto do centro e o vermelho mais longe. Para ${M.GRATING.lines} linhas por mm, o vermelho de primeira ordem (${nm(M.RED)} nm) está a ${f(M.gratingDeg(M.RED))}° e o violeta (${nm(M.VIOLET)} nm) a ${f(M.gratingDeg(M.VIOLET))}°.</p>`,
    cam: { target: [ST.dbl + 2.8, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'paths', look: {}, scene: 'dbl',
    fig: "Duas fendas e suas franjas",
  },
  {
    kicker: '18.11', title: "Interferência em películas finas", sub: "cores de duas reflexões",
    body: `
      <p class="lede">As cores de uma bolha de sabão ou de uma mancha de óleo vêm da luz refletida na superfície de cima da película interferindo com a luz refletida na superfície de baixo.</p>
      <p>Uma reflexão em um meio de índice de refração <b>maior</b> inverte a onda: uma mudança de fase de 180°, meio ciclo. Uma reflexão em um índice <b>menor</b> não a inverte, e a luz que passa para um novo meio nunca é invertida.</p>
      <p>Em incidência normal, a segunda reflexão percorre 2<i>t</i> a mais em uma película de espessura <i>t</i>, onde o comprimento de onda é λ/<i>n</i>. Conte as inversões e depois compare: se exatamente uma reflexão inverte, as duas chegam em fase quando 2<i>t</i> é um número inteiro mais meio de λ/<i>n</i>; se ambas ou nenhuma invertem, quando 2<i>t</i> é um número inteiro de λ/<i>n</i> (Δ<i>D</i> = <i>m</i>λ).</p>
      <p><b>Exemplo.</b> Uma película de sabão (<i>n</i> = ${M.SOAP.n}) tem ar dos dois lados, então só a reflexão de cima inverte. A película mais fina que reflete luz de ${nm(M.SOAP.lam)} nm com brilho tem 2<i>t</i> = ½(λ/<i>n</i>):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}t &= \frac{\lambda}{4n} = \frac{${nm(M.SOAP.lam)}\ \text{nm}}{4(${M.SOAP.n})} \\ &= ${(M.SOAP_T * 1e9).toFixed(1)}\ \text{nm}\end{aligned}`)}</div>
      <p>Cada espessura reforça um comprimento de onda diferente, então uma película de espessura variável mostra faixas de cor. Uma película bem mais fina que o comprimento de onda quase não reflete nada: a reflexão de cima, invertida, cancela a de baixo, e uma bolha escurece pouco antes de estourar.</p>
      <p>Um <b>revestimento antirreflexo</b> em uma lente funciona ao contrário. O fluoreto de magnésio (<i>n</i> = ${M.AR.n}) sobre o vidro (<i>n</i> = ${M.AR.glass}): as duas reflexões são em um índice maior, as duas invertem e se cancelam quando o revestimento tem um quarto de comprimento de onda de espessura dentro do revestimento, ${tex.inline(String.raw`t = \lambda/4n`)} = ${(M.AR_T * 1e9).toFixed(1)} nm para luz de ${nm(M.AR.lam)} nm.</p>`,
    cam: { target: [ST.film - 0.3, 0, 0], az: 0, el: 5, dist: 30 }, lit: 'sum', look: {}, scene: 'film',
    fig: "Duas reflexões em uma película de sabão",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cm = x => `${f(x)} cm`;
export const PLATES = {
  string: { text: "Uma corda longa com um único pulso correndo por ela. Cada pedaço da corda sobe e depois desce quando o pulso passa; o pulso em si avança.", facts: s => [["pulso em", `${f(M.pulseX(s.c))} (unidades do desenho)`], ["velocidade na corda real", `${f(M.V_STRING)} m/s`]] },
  bit: { text: "Um pedaço da corda. Ele sobe e desce em linha reta quando o pulso passa e termina onde começou: a onda leva energia, não matéria.", facts: s => [['height', `${f(M.pulseY(1.0, s.c), 2)} (unidades do desenho)`]] },
  speed: { text: `A velocidade da onda. Em uma corda, depende apenas da tração e da massa por comprimento: ${f(S.FT)} N e ${S.mu.toFixed(4)} kg/m dão ${f(M.V_STRING)} m/s.`, facts: () => [["v = √(F_T/(m/ℓ))", `${f(M.V_STRING)} m/s`]] },
  coils: { text: "Uma fileira de espiras, como uma mola esticada. Cada uma se move para a frente e para trás ao longo da fileira; lugares amontoados (compressões) e lugares espalhados (rarefações) viajam por ela. O som no ar é uma onda desse tipo.", facts: () => [['wavelength', "de compressão a compressão"]] },
  coil: { text: "Uma espira. Ela oscila em torno do próprio lugar e nunca viaja com a onda.", facts: s => [['displacement', `${f(M.longXi(1.0, s.c), 2)} (unidades do desenho)`]] },
  snapshot: { text: `A corda inteira em um instante: deslocamento contra a posição. De crista a crista é um comprimento de onda, ${M.PER_LAM.toFixed(2)} m.`, facts: () => [["λ = v/f", `${M.PER_LAM.toFixed(2)} m`], ['amplitude', cm(M.PER.A)]] },
  point: { text: `Um ponto da corda, a ${M.PER_X0} m. Ele sobe e desce; não se move ao longo da corda.`, facts: s => [['displacement', cm(M.perY(M.PER_X0, s.c))]] },
  lambda: { text: "O comprimento de onda: o comprimento de um ciclo completo da onda, aqui de uma crista à seguinte.", facts: () => [['λ', `${M.PER_LAM.toFixed(2)} m`]] },
  perV: { text: "A onda avança um comprimento de onda a cada período, então v = λ/T = λf.", facts: () => [['v', `${f(M.V_STRING)} m/s`]] },
  history: { text: "O deslocamento do ponto marcado contra o tempo. Um ciclo leva um período.", facts: s => [['t', `${(M.perTime(s.c) * 1000).toFixed(1)} ms`], ['displacement', cm(M.perY(M.PER_X0, s.c))]] },
  period: { text: "O período: o tempo de um ciclo, T = 1/f.", facts: () => [['T', `${(M.PER_T * 1000).toFixed(1)} ms`], ['f', `${f(M.PER.f)} Hz`]] },
  amp: { text: "A amplitude: o maior deslocamento a partir do repouso. Ela é definida pela força com que a corda é agitada, não pela frequência.", facts: () => [['A', cm(M.PER.A)]] },
  lightHeavy: { text: "Uma corda leve amarrada a uma pesada. O pulso desacelera na corda pesada, e a reflexão volta invertida.", facts: () => [['reflected', `${f(M.reflF(2, 1), 2)} da altura (invertido)`], ['transmitted', `${f(M.transF(2, 1), 2)} da altura`]] },
  heavyLight: { text: "Uma corda pesada amarrada a uma leve. O pulso acelera na corda leve, e a reflexão volta direita.", facts: () => [['reflected', `${f(M.reflF(1, 2), 2)} da altura (direito)`], ['transmitted', `${f(M.transF(1, 2), 2)} da altura`]] },
  polarizer: { text: "Um polarizador com eixo vertical. Ele deixa passar a parte do campo elétrico ao longo do seu eixo e absorve o resto, então a luz que sai é polarizada na vertical e menos intensa.", facts: () => [['axis', 'vertical']] },
  analyzer: { text: "Um segundo polarizador, girado de θ em relação ao primeiro. Quanto mais girado, menos luz passa; a 90° não passa nenhuma.", facts: s => [['θ', `${f(M.polAngle(s.c), 0)}°`], ["campo que passa", `${(100 * M.polPass(s.c)).toFixed(0)}%`]] },
  field: { text: "O campo elétrico da luz, desenhado como setas ao longo do feixe. Antes do polarizador ele aponta em todas as direções transversais ao feixe; depois, apenas ao longo do eixo.", facts: () => [['direction', "sempre perpendicular ao feixe"]] },
  efield: { text: "O campo elétrico: para cima e para baixo, transversal à direção de propagação.", facts: () => [["em fase com", "o campo magnético"]] },
  bfield: { text: "O campo magnético: perpendicular ao campo elétrico e à direção de propagação, subindo e descendo junto com ele.", facts: () => [] },
  cdir: { text: "Toda onda eletromagnética viaja com a mesma velocidade no vácuo.", facts: () => [['c', `${sci(M.C_LIGHT)} m/s`]] },
  spectrum: { text: "O espectro eletromagnético, dos maiores comprimentos de onda aos menores. A luz visível é a faixa estreita do vermelho ao violeta.", facts: () => [['order', M.SPECTRUM.join(', ')]] },
  source: { text: "Uma fonte sonora oscilando para a frente e para trás. Sua própria frequência nunca muda.", facts: s => [['velocity', `${f(M.dopV(s.c) / M.DOP.v, 2)} da velocidade da onda`]] },
  crests: { text: "Cada crista se espalha em círculo a partir de onde a fonte estava quando foi emitida. À frente da fonte em movimento elas se amontoam; atrás, se espalham.", facts: () => [["uma crista a cada", `${M.DOP.Te} s (desenhado)`]] },
  earR: { text: "Um ouvinte à direita. Enquanto a fonte se move em direção a ele, as cristas chegam mais próximas: um som mais agudo.", facts: s => [['hears', M.dopV(s.c) > 0.15 ? "mais agudo que a fonte" : M.dopV(s.c) < -0.15 ? "mais grave que a fonte" : "o tom da própria fonte"]] },
  earL: { text: "Um ouvinte à esquerda. Enquanto a fonte se afasta dele, as cristas chegam mais espaçadas: um som mais grave.", facts: s => [['hears', M.dopV(s.c) < -0.15 ? "mais agudo que a fonte" : M.dopV(s.c) > 0.15 ? "mais grave que a fonte" : "o tom da própria fonte"]] },
  constructive: { text: "Dois pulsos direitos se encontrando. Enquanto se sobrepõem, o deslocamento da corda é a soma deles, o dobro da altura; depois cada um segue inalterado.", facts: () => [["na sobreposição total", "2 × a altura"]] },
  destructive: { text: "Um pulso direito e um invertido. Na sobreposição total eles se cancelam e a corda fica momentaneamente reta; depois cada um segue inalterado.", facts: () => [["na sobreposição total", '0']] },
  twoWaves: { text: `Duas ondas de ${M.BEAT.f1} Hz e ${M.BEAT.f2} Hz ao longo de um segundo. Começam em fase, se afastam e voltam a ficar em fase.`, facts: () => [['f₁', `${M.BEAT.f1} Hz`], ['f₂', `${M.BEAT.f2} Hz`]] },
  beats: { text: "A soma delas. É forte onde as duas estão em fase e silenciosa onde se cancelam: batimentos.", facts: s => [["f_beat = |f₁ − f₂|", `${M.BEAT_F} Hz`], ['t', `${M.beatT(s.c).toFixed(2)} s`]] },
  standing: { text: `Uma corda de ${M.STAND.L.toFixed(2)} m, presa nas duas pontas, no terceiro harmônico: cabem três meios comprimentos de onda.`, facts: () => [['f₃', `${f(M.standF(3), 0)} Hz`], ["λ₃ = 2L/3", `${M.STAND_LAM.toFixed(3)} m`]] },
  nodes: { text: "Os nós, que nunca se movem, a meio comprimento de onda um do outro. Os ventres, no meio do caminho entre eles, oscilam ao máximo.", facts: () => [['nodes', `${M.STAND.n + 1}`], ['antinodes', `${M.STAND.n}`]] },
  openPipe: { text: "Um tubo aberto nas duas pontas, na fundamental. O ar se move ao máximo nas extremidades abertas (ventres) e não se move no meio (um nó): cabe meio comprimento de onda.", facts: () => [["f₁ = v/2L", `${f(M.OPEN_F(1), 0)} Hz`]] },
  closedPipe: { text: "Um tubo fechado em uma ponta, na fundamental. O ar não pode se mover na extremidade fechada (um nó) e se move ao máximo na aberta: cabe um quarto de comprimento de onda.", facts: () => [["f₁ = v/4L", `${f(M.CLOSED_F(1))} Hz`], ["próximo harmônico", `${f(M.CLOSED_F(3))} Hz (n = 3)`]] },
  slit: { text: "A fenda. Sua largura muda na figura: quanto mais estreita em relação ao comprimento de onda, mais as ondas se espalham.", facts: s => [['a', `${(M.slitA(s.c) / M.SLIT.lamD).toFixed(1)} λ`]] },
  slitWaves: { text: "Cristas retas chegam à fenda; depois dela se espalham em curvas, principalmente dentro da faixa clara central.", facts: () => [] },
  slitScreen: { text: "A tela e a intensidade nela: um centro claro e largo e franjas escuras onde a sen θ = mλ.", facts: s => [["primeira franja escura", `θ = ${f(Math.asin(M.SLIT.lamD / M.slitA(s.c)) * 180 / Math.PI)}°`]] },
  slits: { text: "Duas fendas estreitas iluminadas pela mesma onda, então emitem ondas em fase.", facts: () => [['d', `${(M.DBL.d / M.DBL.lamD).toFixed(0)} λ (desenhado)`]] },
  dblWaves: { text: "Cristas das duas fendas. Onde as cristas vermelhas e azuis se cruzam, as ondas se somam; entre elas, uma crista encontra um vale e elas se cancelam.", facts: () => [] },
  dblScreen: { text: "Franjas claras igualmente espaçadas, enfraquecendo em direção às bordas, onde seguem o padrão de fenda simples de cada fenda.", facts: () => [] },
  paths: { text: "Os caminhos de cada fenda até um ponto da tela. Claro onde diferem por um número inteiro de comprimentos de onda, escuro onde diferem por meio comprimento a mais.", facts: s => { const d = M.dblPath(M.dblProbe(s.c)) / M.DBL.lamD; return [['ΔD', `${d.toFixed(2)} λ`], ['here', Math.abs(d - Math.round(d)) < 0.12 ? 'bright' : Math.abs(d - Math.round(d)) > 0.38 ? 'dark' : 'between']]; } },
  film: { text: `Uma película de sabão, n = ${M.SOAP.n}, com ar dos dois lados. Sua espessura muda na figura.`, facts: s => [['t', `${f(M.filmT(s.c), 0)} nm`], ['2nt', `${f(2 * M.FILM.n * M.filmT(s.c), 0)} nm`]] },
  rays: { text: "A luz refletida na superfície de cima (vermelho) é invertida: ela se reflete em um índice maior. A luz refletida embaixo (azul) não é invertida, mas percorre 2t a mais dentro da película.", facts: () => [['flips', "1 (só a de cima)"]] },
  sum: { text: `As duas reflexões da luz de ${M.FILM.lam} nm e sua soma. Em fase, a película parece clara; defasadas em meio ciclo, escura.`, facts: s => { const t = M.filmT(s.c); return [['lag', `${(M.filmLag(t) % 1).toFixed(2)} cycle`], ["campo refletido", `${(100 * M.filmAmp(t)).toFixed(0)}% do máximo`]]; } },
};
