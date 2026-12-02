// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js. Religious tradition is told as tradition ("according to
// the Hebrew Bible"); dates are historians' and marked "about" where they are approximate.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const yr = M.yr;
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
const L0 = { abe: 0, king: 0, exile: 0 };

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Antigo Israel e o judaísmo", sub: "os hebreus e a fé em um só Deus",
    body: `
      <p class="lede">Entre os grandes vales fluviais do Egito e da Mesopotâmia fica uma estreita faixa de terra junto ao mar Mediterrâneo. Na Antiguidade, ela se chamava ${red("Canaã")}.</p>
      <p>Ali vivia um pequeno povo, os <b>hebreus</b>, mais tarde chamados de <b>israelitas</b> e depois de <b>judeus</b>. Seus reinos nunca foram grandes, e impérios poderosos os conquistaram vez após vez. Mas a religião deles, o <b>judaísmo</b>, a adoração de um só Deus, dura cerca de 3,000 anos. Ela moldou duas outras religiões mundiais, o cristianismo e o islamismo.</p>
      <p>Muito do que sabemos vem da <b>Bíblia Hebraica</b>, o livro sagrado do judaísmo. Este capítulo conta suas histórias como a Bíblia as conta, e a história como os historiadores e arqueólogos a datam.</p>`,
    cam: { target: camAt('map', 38, 32), az: 0, el: 62, dist: 62 }, lit: 'canaan', look: L0, scene: 'map',
    fig: "Canaã, entre dois vales fluviais",
  },
  {
    kicker: '4.1', title: "Abraão e os hebreus", sub: "uma viagem e uma promessa",
    body: `
      <p class="lede">Segundo a Bíblia Hebraica, a história dos hebreus começa com <b>Abraão</b>, um pastor da cidade de Ur, na Mesopotâmia.</p>
      <ul class="rules">
        <li>O livro do Gênesis diz que Deus mandou Abraão deixar sua casa e ir para uma nova terra, ${red("Canaã")}. Abraão viajou com a família e os rebanhos, primeiro para o norte, até Harã, e depois para o sul.</li>
        <li>Deus fez uma <b>aliança</b>, uma promessa que obriga, com Abraão: se ele e seus descendentes fossem fiéis a Deus, Deus lhes daria a terra e faria deles uma grande nação.</li>
        <li>Jacó, neto de Abraão, também era chamado de <b>Israel</b>. Seus doze filhos, diz a Bíblia, tornaram-se os fundadores das doze tribos de Israel.</li>
      </ul>
      <p>Nenhum registro de Abraão foi encontrado fora da Bíblia, então os historiadores não podem datá-lo; a tradição o situa há cerca de 4,000 anos. A menção mais antiga a um povo chamado “Israel” está numa pedra egípcia, a Estela de Merneptah, de cerca de ${yr(M.STELE)}.</p>`,
    cam: { target: camAt('map', 40.5, 33.5), az: 0, el: 62, dist: 50 }, lit: 'abraham', look: { ...L0, abe: 1 }, scene: 'map',
    fig: "A viagem de Abraão, como conta o Gênesis",
  },
  {
    kicker: '4.2', title: "Moisés e os Dez Mandamentos", sub: "o Êxodo do Egito",
    body: `
      <p class="lede">A Bíblia Hebraica diz que, numa época de fome, a família de Jacó se mudou para o Egito. Mais tarde, os israelitas foram escravizados lá.</p>
      <ul class="rules">
        <li>O livro do Êxodo conta como Deus escolheu <b>Moisés</b> para conduzi-los para fora do Egito. Essa jornada rumo à liberdade se chama <b>Êxodo</b>. Os judeus a lembram todas as primaveras na festa de <b>Pessach</b>, a Páscoa judaica.</li>
        <li>No caminho, no monte Sinai, diz a Bíblia, Deus deu a Moisés os <b>Dez Mandamentos</b>, gravados em duas tábuas de pedra. Os israelitas vagaram no deserto por 40 anos antes de chegar a Canaã.</li>
      </ul>
      <p>A figura os mostra, resumidos. Os primeiros mandamentos tratam dos deveres para com Deus; os demais, de como tratar as outras pessoas. (As tradições judaica e cristã os numeram de modo um pouco diferente.) Os arqueólogos não encontraram provas diretas do Êxodo, e os historiadores discutem quanto da história aconteceu, mas ele está no centro da fé judaica.</p>`,
    cam: { target: [ST.tab, 2.2, 0], az: 0, el: 12, dist: 21 }, lit: 'law', look: L0, scene: 'tab',
    fig: "As duas tábuas",
  },
  {
    kicker: '4.3', title: "Um só Deus e a Torá", sub: "as crenças do judaísmo",
    body: `
      <p class="lede">A maioria dos povos antigos adorava muitos deuses. Os israelitas passaram a adorar apenas um. A crença em um só Deus se chama <b>monoteísmo</b>.</p>
      <ul class="rules">
        <li>Os judeus acreditam que Deus é todo-poderoso, está em toda parte e se importa com o modo como as pessoas agem. Deus não pode ser visto, e por isso o judaísmo proíbe fazer ídolos.</li>
        <li>A <b>Torá</b>, os cinco livros de Moisés, contém as leis do judaísmo e sua história antiga. Seus livros são ${M.BOOKS.join(', ')}. É escrita à mão num rolo e lida em voz alta na <b>sinagoga</b>, a casa de oração e estudo.</li>
        <li>A Torá é a primeira das três partes da Bíblia Hebraica, o <b>Tanakh</b>.</li>
      </ul>
      ${rows(['part', "o que contém"], M.TANAKH)}
      <p>O judaísmo ensina a <b>justiça</b> e a <b>retidão</b>: tratar os outros com equidade, ajudar os pobres e os estrangeiros e descansar no <b>sábado</b>, o sétimo dia. Profetas como Isaías e Jeremias advertiam os governantes que quebravam essas leis.</p>`,
    cam: { target: [ST.scroll + 1, 1.6, 0], az: 0, el: 14, dist: 27 }, lit: 'book', look: L0, scene: 'scroll',
    fig: "Um rolo da Torá",
  },
  {
    kicker: '4.4', title: "Os reinos de Israel e Judá", sub: "Davi, Salomão e um reino dividido em dois",
    body: `
      <p class="lede">A Bíblia diz que as doze tribos pediram um rei para uni-las contra seus inimigos. O primeiro foi Saul. O seguinte, <b>Davi</b>, por volta de ${yr(M.DAVID)}, fez de <b>Jerusalém</b> sua capital.</p>
      <ul class="rules">
        <li>O filho de Davi, <b>Salomão</b>, conhecido por sua sabedoria, construiu o primeiro grande <b>Templo</b> em Jerusalém, o centro do culto israelita, por volta de ${yr(M.SOLOMON)}.</li>
        <li>Depois da morte de Salomão, por volta de ${yr(M.SPLIT)}, o reino se dividiu em dois: ${blue("Israel")} ao norte, com capital em Samaria, e ${red("Judá")} ao sul, com Jerusalém. O nome “judeu” vem de Judá.</li>
        <li>Por volta de ${yr(M.ASSYRIA)}, o Império Assírio conquistou Israel e levou muitos de seus habitantes embora. Eles são lembrados como as “dez tribos perdidas”.</li>
      </ul>
      <p>Historiadores e arqueólogos ainda discutem o quanto o reino de Davi e Salomão era realmente grande e rico. As datas vêm sobretudo da Bíblia, conferidas com registros do Egito, da Assíria e da Babilônia.</p>`,
    cam: { target: camAt('map', 36.2, 32), az: 0, el: 62, dist: 36 }, lit: 'judah', look: { ...L0, king: 1 }, scene: 'king',
    fig: "Um reino vira dois",
  },
  {
    kicker: '4.5', title: "Exílio e retorno", sub: "A Babilônia e o Segundo Templo",
    body: `
      <p class="lede">Judá durou mais de um século além de Israel. Então os babilônios chegaram.</p>
      <ul class="rules">
        <li>Em ${yr(M.EXILE.fall)}, o rei babilônio Nabucodonosor II destruiu Jerusalém e o Templo e levou milhares de judaítas para a Babilônia. Esse foi o <b>Exílio Babilônico</b>.</li>
        <li>Longe de casa e sem o Templo, os exilados mantiveram sua fé reunindo-se para rezar, estudando suas leis e guardando o sábado. O judaísmo tornou-se uma religião que podia ser praticada em qualquer lugar.</li>
        <li>Em ${yr(M.EXILE.cyrus)}, o rei persa <b>Ciro, o Grande</b>, conquistou a Babilônia e deixou os exilados voltarem para casa. Muitos voltaram e construíram um <b>Segundo Templo</b>, concluído por volta de ${yr(M.EXILE.temple2)}.</li>
      </ul>
      <p>Nem todos voltaram. Muitos judeus ficaram na Babilônia, onde uma grande comunidade viveu pelos 2,500 anos seguintes.</p>`,
    cam: { target: camAt('map', 40, 33.5), az: 0, el: 62, dist: 50 }, lit: 'exile', look: { ...L0, exile: 1 }, scene: 'exile',
    fig: "Para a Babilônia e de volta",
  },
  {
    kicker: '4.6', title: "A diáspora", sub: "Comunidades judaicas longe de casa",
    body: `
      <p class="lede">Na época romana, os judeus viviam em cidades por todo o Mediterrâneo e no leste. Os judeus que vivem fora de sua terra natal formam a <b>diáspora</b>, palavra grega que significa “dispersão”.</p>
      <ul class="rules">
        <li>A Judeia passou ao domínio romano. Em 66 d.C., os judeus se revoltaram. Em ${M.TEMPLE_FALL} d.C., os romanos tomaram Jerusalém e destruíram o Segundo Templo. O Templo nunca foi reconstruído.</li>
        <li>Depois que outra revolta fracassou (${M.BAR_KOKHBA[0]}–${M.BAR_KOKHBA[1]} d.C.), os romanos proibiram os judeus de entrar em Jerusalém, e mais judeus deixaram a terra.</li>
        <li>Sem o Templo, a vida judaica passou a girar em torno da sinagoga, da família e dos ensinamentos dos <b>rabinos</b>, estudiosos da lei judaica. Suas discussões foram escritas no <b>Talmude</b>.</li>
      </ul>
      <p>Onde quer que vivessem, as comunidades judaicas mantiveram sua fé, suas leis e o hebraico como língua de oração por quase 2,000 anos.</p>`,
    cam: { target: camAt('dias', 24, 37), az: 0, el: 62, dist: 80 }, lit: 'diaspora', look: L0, scene: 'dias',
    fig: "A diáspora",
  },
  {
    kicker: '4.7', title: "A influência do judaísmo", sub: "sobre o cristianismo, o islamismo e o mundo",
    body: `
      <p class="lede">O judaísmo é a mais antiga das três religiões que adoram o único Deus de Abraão. As outras duas nasceram dele.</p>
      ${rows(['faith', 'began', "ligação com o judaísmo"], M.FAITHS.map(f => [f.name, f.name === 'Judaism' ? "há mais de 3,000 anos" : `about ${yr(f.from)}`, f.what]))}
      <ul class="rules">
        <li>O <b>cristianismo</b> começou entre judeus. Jesus era um mestre judeu, e seus primeiros seguidores eram judeus. Os cristãos mantêm a Bíblia Hebraica como o <b>Antigo Testamento</b> de sua Bíblia.</li>
        <li>O <b>islamismo</b> ensina que Abraão, Moisés e outros profetas hebreus foram mensageiros do Deus único, e o Alcorão conta muitas de suas histórias.</li>
        <li>Ideias da Bíblia Hebraica, como a de que toda pessoa tem valor, a de que as leis valem até para os reis e a de um dia de descanso por semana, moldaram leis e crenças em grande parte do mundo.</li>
      </ul>`,
    cam: { target: [ST.roots, 0, -1.8], az: 0, el: 40, dist: 46 }, lit: 'judaism', look: L0, scene: 'roots',
    fig: "Três fés de uma só raiz",
  },
];

export const PLATES = {
  land: { text: "Sudoeste da Ásia e Egito: o Nilo a oeste, o Tigre e o Eufrates a leste, o deserto da Arábia entre eles.", facts: () => [] },
  rivers: { text: "O Nilo e o Eufrates e o Tigre: os vales fluviais das primeiras civilizações, de cada lado de Canaã.", facts: () => [] },
  canaan: { text: "Canaã: a terra entre o rio Jordão e o Mediterrâneo, na encruzilhada do Egito e da Mesopotâmia.", facts: () => [] },
  kingdom: { text: "O reino unido de Saul, Davi e Salomão, como a Bíblia o descreve (o contorno é simplificado).", facts: () => [["Davi", `about ${yr(M.DAVID)}`], ["o Primeiro Templo", `about ${yr(M.SOLOMON)}`]] },
  israel: { text: "O reino de Israel, no norte, depois da divisão.", facts: s => [['capital', "Samaria"], ['now', M.kingStage(M.kingYear(s.c))], ["caiu para a Assíria", `about ${yr(M.ASSYRIA)}`]] },
  judah: { text: "O reino de Judá, no sul, com Jerusalém e o Templo.", facts: s => [['capital', "Jerusalém"], ['year', `about ${yr(Math.round(M.kingYear(s.c) / 10) * 10)}`], ["caiu para a Babilônia", yr(M.EXILE.fall)]] },
  abraham: { text: "A viagem de Abraão de Ur a Canaã, como o livro do Gênesis a conta. Os historiadores não têm nenhum registro dela fora da Bíblia.", facts: () => [['from', "Ur, na Mesopotâmia"], ["passando por", "Harã"], ['to', "Canaã"]] },
  exile: { text: "O caminho do exílio: de Jerusalém, contornando o deserto pelo Crescente Fértil, até a Babilônia.", facts: s => { const y = M.exYear(s.c); return [['year', `about ${yr(Math.round(y))}`], ['now', M.exStage(y)]]; } },
  places: { text: "Lugares das histórias e da história.", facts: () => [["Ur", "a cidade natal de Abraão, segundo o Gênesis"], ["Jerusalém", "capital de Davi e de Judá"], ["Samaria", "capital de Israel"], ["Babilônia", "para onde os exilados foram levados"], ["Nínive", "capital da Assíria"]] },
  sinai: { text: "Monte Sinai, onde a Bíblia diz que Moisés recebeu os mandamentos. Não se sabe ao certo onde ficava.", facts: () => [] },
  tablets: { text: "Os Dez Mandamentos em duas tábuas de pedra.", facts: () => M.TEN.map((t, i) => [`${i + 1}`, t]) },
  law: { text: "O mandamento que está sendo lido.", facts: s => [['number', `${M.tabStep(s.c) + 1} of ${M.TEN.length}`], ['commandment', M.TEN[M.tabStep(s.c)]]] },
  scroll: { text: "Um rolo da Torá: os cinco livros de Moisés, escritos à mão em hebraico sobre pergaminho.", facts: () => M.BOOKS.map((b, i) => [`book ${i + 1}`, b]) },
  book: { text: "O livro em que o rolo está aberto.", facts: s => [['book', M.BOOKS[M.bookAt(s.c)]]] },
  tanakh: { text: "A Bíblia Hebraica, o Tanakh: seu nome é formado pelas primeiras letras de suas três partes.", facts: () => M.TANAKH },
  diasland: { text: "O mundo mediterrâneo sob Roma.", facts: () => [] },
  jerusalem: { text: "Jerusalém, onde o Segundo Templo ficou até os romanos o destruírem.", facts: () => [["Templo destruído", `${M.TEMPLE_FALL} CE`], ["revolta esmagada", `${M.BAR_KOKHBA[1]} CE`]] },
  diaspora: { text: "A diáspora: judeus que vivem fora de sua terra natal, palavra grega que significa “dispersão”.", facts: () => [] },
  communities: { text: "Algumas das comunidades judaicas da época romana e depois.", facts: () => M.COMMUNITIES.map(([n]) => [n, '']) },
  timeline: { text: "As três fés do único Deus de Abraão, numa só linha do tempo.", facts: s => [['year', yr(Math.round(M.rootsYear(s.c) / 10) * 10)]] },
  judaism: { text: "Judaísmo: o mais antigo dos três.", facts: () => [['begins', "há mais de 3,000 anos"]] },
  daughters: { text: "O cristianismo e o islamismo nasceram da crença do judaísmo em um só Deus.", facts: () => M.FAITHS.slice(1).map(f => [f.name, `desde cerca de ${yr(f.from)}`]) },
};
