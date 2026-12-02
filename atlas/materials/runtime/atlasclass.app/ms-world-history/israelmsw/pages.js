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
    kicker: 'Chapter 4', title: 'Ancient Israel and Judaism', sub: 'the Hebrews and the faith in one God',
    body: `
      <p class="lede">Between the great river valleys of Egypt and Mesopotamia lies a narrow strip of land by the Mediterranean Sea. In ancient times it was called ${red('Canaan')}.</p>
      <p>There lived a small people, the <b>Hebrews</b>, later called the <b>Israelites</b> and then the <b>Jews</b>. Their kingdoms were never large, and powerful empires conquered them again and again. But their religion, <b>Judaism</b>, the worship of one God, has lasted about 3,000 years. It shaped two other world religions, Christianity and Islam.</p>
      <p>Much of what we know comes from the <b>Hebrew Bible</b>, Judaism’s holy book. This chapter tells its stories as the Bible tells them, and the history as historians and archaeologists date it.</p>`,
    cam: { target: camAt('map', 38, 32), az: 0, el: 62, dist: 62 }, lit: 'canaan', look: L0, scene: 'map',
    fig: 'Canaan, between two river valleys',
  },
  {
    kicker: '4.1', title: 'Abraham and the Hebrews', sub: 'a journey and a promise',
    body: `
      <p class="lede">According to the Hebrew Bible, the story of the Hebrews begins with <b>Abraham</b>, a herder from the city of Ur in Mesopotamia.</p>
      <ul class="rules">
        <li>The book of Genesis says God told Abraham to leave his home and go to a new land, ${red('Canaan')}. Abraham traveled with his family and flocks, first north to Harran, then south.</li>
        <li>God made a <b>covenant</b>, a binding promise, with Abraham: if he and his descendants were faithful to God, God would give them the land and make them a great nation.</li>
        <li>Abraham’s grandson Jacob was also called <b>Israel</b>. His twelve sons, the Bible says, became the founders of the twelve tribes of Israel.</li>
      </ul>
      <p>No record of Abraham has been found outside the Bible, so historians cannot date him; tradition places him about 4,000 years ago. The oldest mention of a people called “Israel” is on an Egyptian stone, the Merneptah Stele, from about ${yr(M.STELE)}.</p>`,
    cam: { target: camAt('map', 40.5, 33.5), az: 0, el: 62, dist: 50 }, lit: 'abraham', look: { ...L0, abe: 1 }, scene: 'map',
    fig: 'Abraham’s journey, as Genesis tells it',
  },
  {
    kicker: '4.2', title: 'Moses and the Ten Commandments', sub: 'the Exodus from Egypt',
    body: `
      <p class="lede">The Hebrew Bible says that, in a time of famine, Jacob’s family moved to Egypt. Later the Israelites were enslaved there.</p>
      <ul class="rules">
        <li>The book of Exodus tells how God chose <b>Moses</b> to lead them out of Egypt. This journey to freedom is called the <b>Exodus</b>. Jews remember it every spring at the festival of <b>Passover</b>.</li>
        <li>On the way, at Mount Sinai, the Bible says God gave Moses the <b>Ten Commandments</b>, carved on two stone tablets. The Israelites wandered in the desert for 40 years before reaching Canaan.</li>
      </ul>
      <p>The figure shows them, shortened. The first commandments are about duties to God; the rest are about how to treat other people. (Jewish and Christian traditions number them a little differently.) Archaeologists have found no direct evidence of the Exodus, and historians debate how much of the story happened, but it is at the heart of Jewish faith.</p>`,
    cam: { target: [ST.tab, 2.2, 0], az: 0, el: 12, dist: 21 }, lit: 'law', look: L0, scene: 'tab',
    fig: 'The two tablets',
  },
  {
    kicker: '4.3', title: 'One God and the Torah', sub: 'the beliefs of Judaism',
    body: `
      <p class="lede">Most ancient peoples worshipped many gods. The Israelites came to worship only one. Belief in one God is called <b>monotheism</b>.</p>
      <ul class="rules">
        <li>Jews believe God is all-powerful, is everywhere, and cares how people act. God cannot be seen, so Judaism forbids making idols.</li>
        <li>The <b>Torah</b>, the five books of Moses, holds Judaism’s laws and its early history. Its books are ${M.BOOKS.join(', ')}. It is written by hand on a scroll and read aloud in the <b>synagogue</b>, the house of prayer and study.</li>
        <li>The Torah is the first of three parts of the Hebrew Bible, the <b>Tanakh</b>.</li>
      </ul>
      ${rows(['part', 'what it holds'], M.TANAKH)}
      <p>Judaism teaches <b>justice</b> and <b>righteousness</b>: to treat others fairly, help the poor and the stranger, and rest on the <b>Sabbath</b>, the seventh day. Prophets such as Isaiah and Jeremiah warned rulers who broke these laws.</p>`,
    cam: { target: [ST.scroll + 1, 1.6, 0], az: 0, el: 14, dist: 27 }, lit: 'book', look: L0, scene: 'scroll',
    fig: 'A Torah scroll',
  },
  {
    kicker: '4.4', title: 'The kingdoms of Israel and Judah', sub: 'David, Solomon and a kingdom split in two',
    body: `
      <p class="lede">The Bible says the twelve tribes asked for a king to unite them against their enemies. The first was Saul. The next, <b>David</b>, about ${yr(M.DAVID)}, made <b>Jerusalem</b> his capital.</p>
      <ul class="rules">
        <li>David’s son <b>Solomon</b>, known for his wisdom, built the first great <b>Temple</b> in Jerusalem, the center of Israelite worship, about ${yr(M.SOLOMON)}.</li>
        <li>After Solomon died, about ${yr(M.SPLIT)}, the kingdom split in two: ${blue('Israel')} in the north, with its capital at Samaria, and ${red('Judah')} in the south, with Jerusalem. The name “Jew” comes from Judah.</li>
        <li>About ${yr(M.ASSYRIA)}, the Assyrian Empire conquered Israel and carried many of its people away. They are remembered as the “ten lost tribes.”</li>
      </ul>
      <p>Historians and archaeologists still argue about how large and rich the kingdom of David and Solomon really was. Their dates come mostly from the Bible, checked against records of Egypt, Assyria and Babylon.</p>`,
    cam: { target: camAt('map', 36.2, 32), az: 0, el: 62, dist: 36 }, lit: 'judah', look: { ...L0, king: 1 }, scene: 'king',
    fig: 'One kingdom becomes two',
  },
  {
    kicker: '4.5', title: 'Exile and return', sub: 'Babylon and the Second Temple',
    body: `
      <p class="lede">Judah lasted more than a century longer than Israel. Then the Babylonians came.</p>
      <ul class="rules">
        <li>In ${yr(M.EXILE.fall)}, the Babylonian king Nebuchadnezzar II destroyed Jerusalem and the Temple and took thousands of Judeans to Babylon. This was the <b>Babylonian Exile</b>.</li>
        <li>Far from home and without the Temple, the exiles kept their faith by gathering to pray, studying their laws and keeping the Sabbath. Judaism became a religion that could be practiced anywhere.</li>
        <li>In ${yr(M.EXILE.cyrus)}, the Persian king <b>Cyrus the Great</b> conquered Babylon and let the exiles go home. Many returned and built a <b>Second Temple</b>, finished about ${yr(M.EXILE.temple2)}.</li>
      </ul>
      <p>Not everyone went back. Many Jews stayed in Babylon, where a large community lived for the next 2,500 years.</p>`,
    cam: { target: camAt('map', 40, 33.5), az: 0, el: 62, dist: 50 }, lit: 'exile', look: { ...L0, exile: 1 }, scene: 'exile',
    fig: 'To Babylon and back',
  },
  {
    kicker: '4.6', title: 'The diaspora', sub: 'Jewish communities far from home',
    body: `
      <p class="lede">By Roman times, Jews lived in cities all around the Mediterranean and in the east. Jews living outside their homeland are called the <b>diaspora</b>, a Greek word for “scattering.”</p>
      <ul class="rules">
        <li>Judea came under Roman rule. In 66 CE the Jews revolted. In ${M.TEMPLE_FALL} CE the Romans captured Jerusalem and destroyed the Second Temple. The Temple has never been rebuilt.</li>
        <li>After another revolt failed (${M.BAR_KOKHBA[0]}–${M.BAR_KOKHBA[1]} CE), the Romans barred Jews from Jerusalem, and more Jews left the land.</li>
        <li>Without the Temple, Jewish life centered on the synagogue, the family and the teachings of <b>rabbis</b>, scholars of Jewish law. Their discussions were written down in the <b>Talmud</b>.</li>
      </ul>
      <p>Wherever they lived, Jewish communities kept their faith, their laws and the Hebrew language of prayer for nearly 2,000 years.</p>`,
    cam: { target: camAt('dias', 24, 37), az: 0, el: 62, dist: 80 }, lit: 'diaspora', look: L0, scene: 'dias',
    fig: 'The diaspora',
  },
  {
    kicker: '4.7', title: 'Judaism’s influence', sub: 'on Christianity, Islam and the world',
    body: `
      <p class="lede">Judaism is the oldest of the three religions that worship the one God of Abraham. The other two grew from it.</p>
      ${rows(['faith', 'began', 'tie to Judaism'], M.FAITHS.map(f => [f.name, f.name === 'Judaism' ? 'more than 3,000 years ago' : `about ${yr(f.from)}`, f.what]))}
      <ul class="rules">
        <li><b>Christianity</b> began among Jews. Jesus was a Jewish teacher, and his first followers were Jews. Christians keep the Hebrew Bible as the <b>Old Testament</b> of their Bible.</li>
        <li><b>Islam</b> teaches that Abraham, Moses and other Hebrew prophets were messengers of the one God, and the Qur’an tells many of their stories.</li>
        <li>Ideas from the Hebrew Bible, such as that every person has worth, that laws apply even to kings, and a weekly day of rest, shaped laws and beliefs in much of the world.</li>
      </ul>`,
    cam: { target: [ST.roots, 0, -1.8], az: 0, el: 40, dist: 46 }, lit: 'judaism', look: L0, scene: 'roots',
    fig: 'Three faiths from one root',
  },
];

export const PLATES = {
  land: { text: 'Southwest Asia and Egypt: the Nile in the west, the Tigris and Euphrates in the east, the Arabian Desert between.', facts: () => [] },
  rivers: { text: 'The Nile, and the Euphrates and Tigris: the river valleys of the first civilizations, on either side of Canaan.', facts: () => [] },
  canaan: { text: 'Canaan: the land between the Jordan River and the Mediterranean, at the crossroads of Egypt and Mesopotamia.', facts: () => [] },
  kingdom: { text: 'The united kingdom of Saul, David and Solomon, as the Bible describes it (the outline is simplified).', facts: () => [['David', `about ${yr(M.DAVID)}`], ['the First Temple', `about ${yr(M.SOLOMON)}`]] },
  israel: { text: 'The kingdom of Israel, in the north, after the split.', facts: s => [['capital', 'Samaria'], ['now', M.kingStage(M.kingYear(s.c))], ['fell to Assyria', `about ${yr(M.ASSYRIA)}`]] },
  judah: { text: 'The kingdom of Judah, in the south, with Jerusalem and the Temple.', facts: s => [['capital', 'Jerusalem'], ['year', `about ${yr(Math.round(M.kingYear(s.c) / 10) * 10)}`], ['fell to Babylon', yr(M.EXILE.fall)]] },
  abraham: { text: 'Abraham’s journey from Ur to Canaan, as the book of Genesis tells it. Historians have no record of it outside the Bible.', facts: () => [['from', 'Ur, in Mesopotamia'], ['by way of', 'Harran'], ['to', 'Canaan']] },
  exile: { text: 'The road to exile: from Jerusalem, around the desert along the Fertile Crescent, to Babylon.', facts: s => { const y = M.exYear(s.c); return [['year', `about ${yr(Math.round(y))}`], ['now', M.exStage(y)]]; } },
  places: { text: 'Places in the stories and the history.', facts: () => [['Ur', 'Abraham’s home city, says Genesis'], ['Jerusalem', 'capital of David and of Judah'], ['Samaria', 'capital of Israel'], ['Babylon', 'where the exiles were taken'], ['Nineveh', 'capital of Assyria']] },
  sinai: { text: 'Mount Sinai, where the Bible says Moses received the commandments. Where it was is not known for certain.', facts: () => [] },
  tablets: { text: 'The Ten Commandments on two tablets of stone.', facts: () => M.TEN.map((t, i) => [`${i + 1}`, t]) },
  law: { text: 'The commandment being read.', facts: s => [['number', `${M.tabStep(s.c) + 1} of ${M.TEN.length}`], ['commandment', M.TEN[M.tabStep(s.c)]]] },
  scroll: { text: 'A Torah scroll: the five books of Moses, written by hand in Hebrew on parchment.', facts: () => M.BOOKS.map((b, i) => [`book ${i + 1}`, b]) },
  book: { text: 'The book the scroll is open at.', facts: s => [['book', M.BOOKS[M.bookAt(s.c)]]] },
  tanakh: { text: 'The Hebrew Bible, the Tanakh: its name is made from the first letters of its three parts.', facts: () => M.TANAKH },
  diasland: { text: 'The Mediterranean world under Rome.', facts: () => [] },
  jerusalem: { text: 'Jerusalem, where the Second Temple stood until the Romans destroyed it.', facts: () => [['Temple destroyed', `${M.TEMPLE_FALL} CE`], ['revolt crushed', `${M.BAR_KOKHBA[1]} CE`]] },
  diaspora: { text: 'The diaspora: Jews living outside their homeland, a Greek word for “scattering.”', facts: () => [] },
  communities: { text: 'Some of the Jewish communities of Roman times and after.', facts: () => M.COMMUNITIES.map(([n]) => [n, '']) },
  timeline: { text: 'The three faiths of the one God of Abraham, on one timeline.', facts: s => [['year', yr(Math.round(M.rootsYear(s.c) / 10) * 10)]] },
  judaism: { text: 'Judaism: the oldest of the three.', facts: () => [['begins', 'more than 3,000 years ago']] },
  daughters: { text: 'Christianity and Islam both grew from Judaism’s belief in one God.', facts: () => M.FAITHS.slice(1).map(f => [f.name, `from about ${yr(f.from)}`]) },
};
