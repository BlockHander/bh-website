// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const code = s => s.split('').join(' ').replace(/\./g, '•').replace(/-/g, '–');

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Ondas e informação", sub: "ondulações, padrões e códigos",
    body: `
      <p class="lede">Uma <b>onda</b> é um padrão que se move. As ondas levam energia de um lugar para outro, e os padrões podem levar mensagens.</p>
      <p>Na figura, ondas correm pela água, da esquerda para a direita. A boia vermelha anda nelas: sobe em cada crista e desce em cada vale.</p>`,
    cam: { target: [ST.wave, 0.2, 0], az: -18, el: 22, dist: 34 }, lit: 'water1', look: {}, scene: 'wave',
    fig: "Ondas na água",
  },
  {
    kicker: "5.1 · 4º ano", title: "As partes de uma onda", sub: "crista, vale, amplitude e comprimento de onda",
    body: `
      <p class="lede">As ondas da água têm um padrão regular de lugares altos e baixos.</p>
      <ul class="rules">
        <li>Uma <b>crista</b> é um ponto alto. Um <b>vale</b> é um ponto baixo.</li>
        <li>A <b>amplitude</b> é a altura que uma crista alcança acima do nível da água parada. Aqui ela é de ${M.AMP} m (tamanhos inventados).</li>
        <li>O <b>comprimento de onda</b> é a distância de uma crista até a seguinte. Aqui ele é de ${M.LAMBDA} m.</li>
      </ul>
      <p>Uma crista nova chega à boia a cada ${M.PERIOD} segundos. Em ${M.RUN} segundos, passam ${M.CRESTS} cristas.</p>`,
    cam: { target: [ST.wave, 0.6, 0], az: 0, el: 10, dist: 32 }, lit: 'amp1', look: {}, scene: 'wave',
    fig: "Amplitude e comprimento de onda",
  },
  {
    kicker: "5.2 · 4º ano", title: "As ondas movem as coisas", sub: "a energia viaja; a água fica",
    body: `
      <p class="lede">Observe a boia vermelha. Ela sobe e desce, mas fica no mesmo lugar.</p>
      <p>A onda se move pela água, mas a própria água não viaja junto com ela. O que a onda leva é <b>energia</b>. Essa energia levanta a boia e a deixa cair de volta.</p>
      <p>Uma onda que chega à praia pode mover areia e derrubar coisas. Essa é a energia que ela trouxe de longe.</p>`,
    cam: { target: [ST.wave, 0.4, 1], az: -30, el: 14, dist: 26 }, lit: 'float1', look: {}, scene: 'wave',
    fig: "Uma boia balançando no mesmo lugar",
  },
  {
    kicker: '5.3 · Grade 4', title: "Ondas maiores, mais energia", sub: "amplitude, e o som como onda",
    body: `
      <p class="lede">Uma onda com amplitude maior leva mais energia.</p>
      <p>As duas ondas da figura têm o mesmo comprimento de onda. A amplitude da onda grande é de ${M.BIG} m, ${M.TIMES} vezes a da pequena, de ${M.SMALL} m (tamanhos inventados). Ela levanta a boia dela ${M.TIMES} vezes mais alto.</p>
      <p>O <b>som</b> também é uma onda. A pele de um tambor <b>vibra</b>, indo e voltando muito rápido. Ela empurra o ar, e a onda viaja pelo ar até os seus ouvidos. Bata mais forte no tambor, e as vibrações maiores fazem um som mais alto.</p>`,
    cam: { target: [ST.compare + 1, 0, 0], az: -20, el: 26, dist: 32 }, lit: 'big3', look: {}, scene: 'compare',
    fig: "Uma onda pequena e uma onda grande",
  },
  {
    kicker: '5.4 · Grade 4', title: "Padrões levam mensagens", sub: "Código Morse",
    body: `
      <p class="lede">Um padrão pode levar uma mensagem. No <b>código Morse</b>, cada letra é um padrão de sinais curtos (pontos) e longos (traços).</p>
      ${rows(['letter', 'code'], ['S', 'O', 'E', 'T'].map(l => [l, code(M.MORSE[l])]))}
      <p>A lâmpada pisca <b>${M.WORD}</b>, o pedido de socorro: ${M.marks.map(code).join('  ')}. Um traço dura ${M.DASH} vezes mais que um ponto, e uma pausa maior vem entre as letras.</p>
      <p>O mesmo padrão pode ser enviado com som, como apitos ou batidas de tambor, ou com luz, como os piscares de um navio.</p>`,
    cam: { target: [ST.morse, 1.1, 0], az: 0, el: 22, dist: 28 }, lit: 'code4', look: {}, scene: 'morse',
    fig: "SOS em piscadas",
  },
  {
    kicker: '5.5 · Grade 4', title: "Códigos de 1s e 0s", sub: "como os computadores enviam imagens",
    body: `
      <p class="lede">Computadores e celulares enviam palavras, sons e imagens como padrões de apenas dois sinais: ligado e desligado, escritos <b>1</b> e <b>0</b>. Isso é um código <b>digital</b>.</p>
      <p>A imagem é uma grade de ${M.COLS} por ${M.ROWS} quadradinhos. Cada quadradinho é enviado como um número: 1 quer dizer colorido, 0 quer dizer em branco. Os quadradinhos chegam um por um, linha por linha, e o coração aparece.</p>
      <p>O código tem ${M.CELLS} números, e ${M.ONES} deles são 1s. Uma foto de verdade funciona do mesmo jeito, com milhões de quadradinhos.</p>`,
    cam: { target: [ST.pixels + 0.8, 0, 0], az: 0, el: 58, dist: 26 }, lit: 'ones5', look: {}, scene: 'pixels',
    fig: "Um coração, quadradinho por quadradinho",
  },
];

export const PLATES = {
  water1: { text: "A superfície da água. O padrão de cristas e vales se move para a direita.", facts: () => [['wavelength', `${M.LAMBDA} m`], ['amplitude', `${M.AMP} m`]] },
  calm1: { text: "O nível da água parada: onde a água fica quando não há ondas.", facts: () => [] },
  float1: { text: "Uma boia. Ela sobe e desce no mesmo lugar enquanto as ondas passam.", facts: s => [["altura agora", `${M.height(0, s.c).toFixed(1)} m`], ["cristas que passaram", String(M.passed(s.c))]] },
  amp1: { text: "Amplitude: do nível da água parada até uma crista.", facts: () => [['amplitude', `${M.AMP} m`]] },
  wl1: { text: "Comprimento de onda: de uma crista até a seguinte.", facts: () => [['wavelength', `${M.LAMBDA} m`], ["uma crista passa a cada", `${M.PERIOD} s`]] },
  small3: { text: "Uma onda pequena. Ela levanta a boia só um pouquinho.", facts: () => [['amplitude', `${M.SMALL} m`]] },
  big3: { text: "Uma onda grande, com o mesmo comprimento de onda. Ela leva mais energia.", facts: () => [['amplitude', `${M.BIG} m`], ["vezes a pequena", String(M.TIMES)]] },
  lamp4: { text: "Uma lâmpada de sinais. Piscadas curtas são pontos e piscadas longas são traços.", facts: s => [['lamp', M.flashAt(s.c) >= 0 ? 'on' : 'off']] },
  code4: { text: `A mensagem ${M.WORD}, uma marca para cada piscada. A marca vermelha é a que está sendo enviada.`, facts: () => M.marks.map((m, i) => [M.WORD[i], code(m)]) },
  grid5: { text: "A imagem: uma grade de quadradinhos, enviados um de cada vez.", facts: s => [["quadradinhos recebidos", `${M.sent(s.c)} of ${M.CELLS}`]] },
  ones5: { text: "Os 1s: os quadradinhos coloridos que formam o coração.", facts: () => [['1s', String(M.ONES)]] },
  zeros5: { text: "Os 0s: os quadradinhos em branco em volta do coração.", facts: () => [['0s', String(M.CELLS - M.ONES)]] },
};
