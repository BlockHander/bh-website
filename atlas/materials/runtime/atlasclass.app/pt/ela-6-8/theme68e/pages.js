// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. The story and every line quoted come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;
const story = M.PARTS.map(p => q(p.lines.map(i => M.STORY[i]).join(' '))).join('');

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Tema e ponto de vista", sub: "o que uma história significa e quem a conta",
    body: `
      <p class="lede">Uma história trata de mais do que acontece nela. Por baixo dos acontecimentos há um <b>tema</b>, e toda história é contada de um <b>ponto de vista</b>.</p>
      <p>Este capítulo lê um conto muito curto, “The Seed Jars”:</p>
      ${story}`,
    cam: { target: [ST.theme + 0.5, 0.6, 0], az: 0, el: 6, dist: 60 }, lit: 'theme', look: {}, scene: 'theme',
    fig: "Os detalhes sobem até um tema",
  },
  {
    kicker: "2.1 · 6º ano", title: "Assunto e tema", sub: "uma palavra ou uma mensagem",
    body: `
      <p class="lede">O <b>assunto</b> é aquilo de que a história trata, em uma ou duas palavras. O <b>tema</b> é o que a história diz sobre esse assunto, em uma frase completa.</p>
      <p>O assunto de “The Seed Jars” é ${M.TOPIC}. O tema dela é uma afirmação sobre a generosidade: “${M.THEME}”</p>
      <p>As histórias raramente dizem o tema. Você o infere a partir dos detalhes, principalmente do que muda e de como o conflito termina. Aqui, ${M.DETAILS.filter(d => d.theme).map(d => d.text).join(', ')}. Que um detalhe como “${M.DETAILS.find(d => !d.theme).text}” fique abaixo do tema é justamente o ponto: nem todo detalhe o carrega.</p>
      <p>Um tema não é uma única palavra (“generosidade”) nem um resumo do enredo (“um homem empresta sementes”). Teste-o: ele vale para a vida além desta história?</p>`,
    cam: { target: [ST.theme + 0.5, 0.6, 0], az: -8, el: 8, dist: 54 }, lit: 'theme', look: {}, scene: 'theme',
    fig: "Quatro detalhes carregam o tema",
  },
  {
    kicker: "2.2 · 7º ano", title: "Como um tema se desenvolve", sub: "o começo, o meio e o fim contribuem com algo",
    body: `
      <p class="lede">Um tema é construído ao longo de todo o texto. Cada parte faz o seu trabalho.</p>
      <p>${M.DEVELOP.map(d => `O <b>${d.part}</b> ${d.adds}.`).join(' ')}</p>
      <p>Para analisar como um tema se desenvolve, veja onde a história começa, o que põe os personagens à prova e como o conflito se resolve. O final muitas vezes confirma ou vira do avesso o começo: os vizinhos que riram são os que trazem as sementes.</p>`,
    cam: { target: [ST.develop, 0.4, 0], az: 0, el: 6, dist: 52 }, lit: 'growth', look: {}, scene: 'develop',
    fig: "O tema, parte por parte",
  },
  {
    kicker: "2.3 · 6º ano", title: "Um resumo objetivo", sub: "acontecimentos-chave, em ordem, sem opiniões",
    body: `
      <p class="lede">Um <b>resumo</b> reconta os principais acontecimentos de forma breve, em ordem e com suas próprias palavras. Um resumo <b>objetivo</b> deixa de fora as suas opiniões.</p>
      <p>Na figura, cada afirmação é separada. Os acontecimentos-chave entram: ${M.SORT.filter(d => d.keep).map(d => d.text).join('; ')}. As opiniões (“${M.SORT.filter(d => d.why === 'an opinion').map(d => d.text).join('”, “')}”) e os detalhes menores (“${M.SORT.find(d => d.why === 'a minor detail').text}”) são cortados.</p>
      <p>O teste para uma opinião: alguém poderia discordar dela com razão? O teste para um detalhe menor: a história ainda faria sentido sem ele?</p>`,
    cam: { target: [ST.summary, 0.4, 0], az: 0, el: 8, dist: 52 }, lit: 'sumtray', look: {}, scene: 'summary',
    fig: "Separando um resumo",
  },
  {
    kicker: "2.4 · 6º ano", title: "Ponto de vista", sub: "quem conta a história e quanto sabe",
    body: `
      <p class="lede">O <b>ponto de vista</b> é a posição de onde a história é contada.</p>
      <p>Na <b>primeira pessoa</b>, um personagem conta a história usando “I” (eu): ${M.SAMPLES.first} Só sabemos o que esse personagem sabe e pensa.</p>
      <p>Na <b>terceira pessoa limitada</b>, um narrador de fora da história usa “he”, “she” e “they” (ele, ela, eles), mas acompanha os pensamentos de um só personagem: ${M.SAMPLES.limited}</p>
      <p>Na <b>terceira pessoa onisciente</b>, o narrador conhece os pensamentos de todos os personagens, e até o futuro: ${M.SAMPLES.omni}</p>
      <p>O ponto de vista decide o que o leitor pode aprender. Um narrador em primeira pessoa pode errar sobre as outras pessoas, porque só as vemos de fora.</p>`,
    cam: { target: [ST.pov - 1, 1.2, 0], az: 0, el: 10, dist: 50 }, lit: 'narrator', look: {}, scene: 'pov',
    fig: "Três pontos de vista",
  },
  {
    kicker: "2.5 · 8º ano", title: "Ironia dramática", sub: "quando o leitor sabe mais que um personagem",
    body: `
      <p class="lede">A <b>ironia dramática</b> é uma diferença entre o que um personagem sabe e o que o leitor sabe.</p>
      <p>Imagine “The Seed Jars” contado de outro jeito: no outono, o leitor fica sabendo que ${M.IRONY.secret}, enquanto ${M.IRONY.thinks}. Cada cena da preocupação dele agora é lida de outra forma, porque sabemos o que ele não sabe.</p>
      <p>A diferença pode criar <b>suspense</b> (ele vai descobrir a tempo?) ou <b>humor</b> (um personagem erra com toda a confiança). Quando você a perceber, pergunte o que o autor ganha ao deixar o leitor entrar no segredo.</p>`,
    cam: { target: [ST.irony, 0.6, 0], az: 24, el: 14, dist: 46 }, lit: 'secret', look: {}, scene: 'irony',
    fig: "Por cima do muro",
  },
];

export const PLATES = {
  story: { text: "“The Seed Jars”, verso a verso. Os detalhes vêm daqui.", facts: () => [['lines', `${M.STORY.length}`]] },
  theme: { text: "O tema: o que a história diz sobre o seu assunto, em uma frase.", facts: () => [['topic', M.TOPIC], ['theme', M.THEME]] },
  details: { text: "Detalhes da história. Quatro carregam o tema; um não.", facts: () => [["o carregam", `${M.DETAILS.filter(d => d.theme).length} of ${M.DETAILS.length}`]] },
  parts: { text: "O começo, o meio e o fim da história.", facts: () => [['parts', M.PARTS.map(p => p.name).join(', ')]] },
  growth: { text: "O quanto o tema está formado depois de cada parte (uma leitura).", facts: s => { const p = M.developAt(M.U(s, 'develop')); const d = M.DEVELOP[Math.min(2, Math.floor(p))]; return [['part', d.part], ['adds', d.adds]]; } },
  sumtray: { text: "O resumo: só os acontecimentos-chave, em ordem.", facts: () => [['kept', `${M.SORT.filter(d => d.keep).length}`]] },
  cutbin: { text: "O que um resumo objetivo deixa de fora.", facts: () => [['cut', `${M.SORT.filter(d => !d.keep).length}`]] },
  items: { text: "Afirmações sobre a história, separadas uma a uma.", facts: s => { const d = M.SORT[M.sortAt(M.U(s, 'summary'))]; return [["esta", d.text], ['is', d.why]]; } },
  cast: { text: "Os personagens da história.", facts: () => [['characters', M.CAST.join(', ')]] },
  narrator: { text: "O narrador: a voz que conta a história.", facts: s => [["ponto de vista", M.POVS[M.povAt(M.U(s, 'pov'))].name]] },
  view: { text: "O que o narrador pode ver: as mentes em que a narração pode entrar.", facts: s => { const P = M.POVS[M.povAt(M.U(s, 'pov'))]; return [["mentes alcançadas", P.sees.map(i => M.CAST[i]).join(', ')]]; } },
  wall: { text: "O que está entre o personagem e a verdade.", facts: () => [] },
  secret: { text: "O que o leitor sabe e o personagem não.", facts: () => [['secret', M.IRONY.secret]] },
  character: { text: "Mr. Abara, do lado de cá do muro.", facts: () => [['thinks', M.IRONY.thinks.replace('Mr. Abara thinks ', '')]] },
  reader: { text: "O leitor, que pode ver por cima do muro.", facts: () => [] },
};
