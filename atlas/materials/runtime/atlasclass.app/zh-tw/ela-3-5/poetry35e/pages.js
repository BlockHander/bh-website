// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The texts come from model.js; “My Shadow” is quoted exactly from its 1885 edition
// (source in model.js). Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const PS = 'font: 16px/1.5 var(--serif); color: var(--strong)';
const src = s => `<p style="font: 12px var(--mono); color: var(--muted)">${s}</p>`;
const poem = (lines, from) => { let gap = false; return `<ol class="passage" style="${PS}; padding-left: 2.6em; margin: 8px 0 6px">${lines.map(l => { if (!l) { gap = true; return ''; } const s = gap ? ' style="margin-top: .9em"' : ''; gap = false; return `<li${s}>${l}</li>`; }).join('')}</ol>${src(from)}`; };
const quote = (t, from) => `<blockquote style="${PS}; border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${t}</blockquote>${from ? src(from) : ''}`;
const script = M.SCRIPT.map(([k, t]) => k === 'title' ? `<b>${t}</b>` : k === 'direction' ? `<i>${t}</i>` : t.replace(/\(([^)]*)\)/g, '<i>($1)</i>')).join('<br>');
const S = M.SIMILE;

export const PAGES = [
  {
    kicker: "第 3 章", title: "詩、戲劇與修辭語言", sub: "詩節、明喻、隱喻和劇本",
    body: `
      <p class="lede">詩和戲劇的寫法和故事不一樣。而且不論哪一種文體,作者都會用出人意料的方式使用文字,幫助你「看見」。</p>
      ${poem(M.SHADOW.slice(0, 4), M.SRC.replace('stanzas 1–2', 'stanza 1'))}
      <p>圖裡把這首詩畫成一頁一行一行的詩句。注意看紅色的連線:它們把押韻的詩行連在一起。</p>`,
    cam: cam('stanza', 10, { az: -8, el: 6, dx: -1.2, dy: 0.2 }), lit: 'stRhymes', look: {}, scene: 'stanza',
    fig: "一首詩,韻腳連起來",
  },
  {
    kicker: "3.1 · 3–4 年級", title: "一首詩的各個部分", sub: "詩行、詩節、韻腳和節奏",
    body: `
      <p class="lede">詩是寫成一行一行(<b>lines</b>)的,不是一直寫到頁面邊緣的句子。詩行會分成一組一組的<b>詩節(stanzas)</b>,就像故事裡的段落。</p>
      ${poem(M.SHADOW, M.SRC)}
      <ul class="rules">
        <li>這首詩有 ${M.LINES} 行,分成 ${M.STANZAS} 個詩節(這首詩後面還有兩個詩節)。</li>
        <li><b>Rhyme</b>(韻腳):結尾聲音相同的字。這裡的詩行兩兩押韻:${M.RHYMES.map(r => `<i>${r[2]}</i>`).join(', ')}。</li>
        <li><b>Rhythm</b>(節奏):大聲朗讀時聽到的拍子。拍拍看:“I <b>have</b> a <b>lit</b>tle <b>sha</b>dow.” 穩定的拍子叫做 <b>meter</b>(格律)。</li>
      </ul>
      <p>寫到一首詩時,要說 <b>stanza</b>(詩節)和 <b>line</b>(詩行),不要說段落和句子:“In stanza 2, line 3, the shadow shoots up.”</p>`,
    cam: cam('stanza', 10, { az: 6, el: 4, dx: -1.2, dy: 0.2 }), lit: 'stPoem', look: {}, scene: 'stanza',
    fig: "兩個詩節,四組韻腳",
  },
  {
    kicker: "3.2 · 4–5 年級", title: "明喻和隱喻", sub: "說一樣東西像另一樣東西",
    body: `
      <p class="lede"><b>Simile</b>(明喻)用 <b>like</b> 或 <b>as</b> 來比較兩個不同的東西。<b>Metaphor</b>(隱喻)不用這些字,直接說一樣東西<i>就是</i>另一樣東西。</p>
      ${quote(S.line, "Stevenson, “My Shadow,” stanza 2, line 3")}
      <p>影子被拿來比成 ${S.comp}。球的特徵並不是每一個都適合影子,只有說得通的才會被帶過去:</p>
      ${rows(["球的特徵", "適合影子嗎?"], S.traits.map(([t, f]) => [t, f ? 'yes' : 'no']))}
      ${quote(M.METAPHOR.line, "一個隱喻,為 Atlas 而寫")}
      <p>走廊其實不是一條河。它只是 ${M.METAPHOR.carries}。</p>`,
    cam: cam('simile', 10.5, { az: 6, el: 6, dy: 0.2 }), lit: 'smTraits', look: {}, scene: 'simile',
    fig: "明喻裡帶過去的是什麼",
  },
  {
    kicker: "3.3 · 4–5 年級", title: "擬人和誇飾", sub: "讓東西有了生命,以及把事實說得更誇張",
    body: `
      <p class="lede"><b>Personification</b>(擬人)是把人的動作或感受,給了一個不是人的東西。</p>
      ${quote(M.PERS.line, "為 Atlas 編寫")}
      <p>車子其實不會咳嗽、呻吟或拒絕。這些人的動作,讓你聽到一輛老車吃力的聲音,也想像出它在爬坡時掙扎的樣子。</p>
      <p><b>Hyperbole</b>(誇飾)是一種誇大到沒有人會當真的說法。“${M.HYPER.line}”的意思是${M.HYPER.means}。</p>
      <p>這兩種都是 <b>figurative language</b>(比喻語言):字詞表達的意思,比字面上說的更多,或是和字面上不同。</p>`,
    cam: cam('pers', 9, { az: -8, el: 6, dx: 0.4, dy: 0 }), lit: 'psHuman', look: {}, scene: 'pers',
    fig: "一輛像人一樣行動的車",
  },
  {
    kicker: "3.4 · 4–5 年級", title: "慣用語、格言和諺語", sub: "說的和意思不一樣的話",
    body: `
      <p class="lede"><b>Idiom</b>(慣用語)是一句話,它的意思和字面不同。Adages(格言)和 proverbs(諺語)是流傳很久、給人建議的話。</p>
      ${rows(['saying', 'kind', "字面上說的是", "意義"], M.IDIOMS.map(i => [i.say, i.kind, i.literal, i.means]))}
      <p>在圖裡,指針會從這些字組成的畫面,擺盪到這句話真正的意思。一個詞組如果一個字一個字讀都說不通,就問問自己:它是不是慣用語?</p>`,
    cam: cam('idiom', 12.5, { az: 6, el: 4, dx: 0.6 }), lit: 'idMeaning', look: {}, scene: 'idiom',
    fig: "從字面到意思",
  },
  {
    kicker: "3.5 · 4 年級", title: "戲劇", sub: "為了演出而寫的故事",
    body: `
      <p class="lede"><b>Drama</b>(戲劇),也叫 play,是由演員在舞台上演出的故事。它寫成一份<b>劇本(script)</b>。</p>
      ${quote(script, "“The Lost Mitten”,為 Atlas 而寫")}
      <ul class="rules">
        <li><b>Cast</b>(角色表)列出戲裡有哪些人物。</li>
        <li><b>Setting</b>(場景)說明事情發生在哪裡、什麼時候。</li>
        <li><b>Dialogue</b>(對話)是人物說的話。每一行都以說話者的名字開頭。</li>
        <li><b>Stage directions</b>(舞台指示)放在括號裡,用斜體字寫,告訴演員怎麼動作、怎麼說話。這些不用唸出來。</li>
      </ul>
      <p>戲劇分成 <b>acts</b>(幕)和 <b>scenes</b>(場),而不是章節。</p>`,
    cam: cam('stage', 12.5, { az: 8, el: 8, dx: -1.6, dy: -0.4 }), lit: 'drScript', look: {}, scene: 'stage',
    fig: "一份劇本和它的舞台",
  },
  {
    kicker: "3.6 · 3–5 年級", title: "聲音和意象", sub: "你能聽見、看見和感覺到的字詞",
    body: `
      <p class="lede">作者挑選字詞,是因為它們的聲音,也因為它們在你腦海中畫出的畫面。</p>
      <ul class="rules">
        <li><b>Onomatopoeia</b>(擬聲詞):聽起來就像它所說的東西的字:${M.SOUNDS.map(s => `<i>${s}</i>`).join(', ')}。</li>
        <li><b>Alliteration</b>(頭韻):靠得很近、開頭聲音相同的字:“${M.ALLIT}”</li>
        <li><b>Imagery</b>(意象):能讓人用感官去感受的字詞。</li>
      </ul>
      ${rows(['sense', 'words'], M.IMAGERY)}
      <p>問問自己,每個選擇帶來了什麼。“Thunder grumbled” 同時有聲音,也有心情:一場聽起來不高興的暴風雨。</p>`,
    cam: cam('sound', 13, { az: -6, el: 4, dx: 3.4 }), lit: 'snWord', look: {}, scene: 'sound',
    fig: "一個聲音詞向外擴散",
  },
];

export const PLATES = {
  stPoem: { text: "每一條長條是詩的一行,長度和那一行一樣長。空隙把詩節分開。", facts: () => [['lines', String(M.LINES)], ['stanzas', String(M.STANZAS)]] },
  stRhymes: { text: "每條連線連起兩個押韻的詩行。", facts: () => M.RHYMES.map(r => [`第 ${r[0] + 1} 行和第 ${r[1] + 1} 行`, r[2]]) },
  smComp: { text: `${S.comp}:影子被拿來比成的東西。`, facts: () => [['comparison', S.comp]] },
  smMain: { text: `${S.main}:這個明喻在說的對象。`, facts: () => [["主要對象", S.main]] },
  smTraits: { text: "適合的特徵會被帶過去;其他的留在原處。", facts: () => S.traits.map(([t, f]) => [t, f ? "被帶過去" : 'stays']) },
  psCar: { text: "這輛車:不是人。", facts: () => [['thing', M.PERS.thing]] },
  psHuman: { text: "作者給它的人的動作。", facts: () => M.PERS.human.map((w, i) => [`action ${i + 1}`, w]) },
  idSaying: { text: "這句話,一個字一個字看。", facts: () => [['saying', M.IDIOMS[0].say]] },
  idLiteral: { text: "這些字字面上說的意思。", facts: () => [['literal', M.IDIOMS[0].literal]] },
  idMeaning: { text: "這句話真正的意思。", facts: () => [['meaning', M.IDIOMS[0].means]] },
  drScript: { text: "劇本,一行一行讀。紅色的那一行是正在讀的。", facts: s => [['now', M.SCRIPT[M.line5(s.c)][0]]] },
  drStage: { text: "演員演出劇本的地方。", facts: () => [['setting', "一座下雪的遊樂場"]] },
  snWord: { text: "聽起來就像它所說的東西的字。", facts: s => [['word', M.word6(s.c)]] },
  snRipples: { text: "聲音,向外擴散。", facts: () => [['kind', 'onomatopoeia']] },
};
