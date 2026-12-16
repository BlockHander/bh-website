#!/usr/bin/env python3
"""Quick structural/content checks for the static Hungarian tutorial."""
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).parent
HTML = (ROOT / 'index.html').read_text(encoding='utf-8')

class DocumentCheck(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = []
        self.lang = None
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == 'html':
            self.lang = attrs.get('lang')
        if attrs.get('id'):
            self.ids.append(attrs['id'])

parser = DocumentCheck()
parser.feed(HTML)
assert parser.lang == 'hu', f'Expected lang=hu, got {parser.lang!r}'
assert len(parser.ids) == len(set(parser.ids)), 'Duplicate HTML id found'
for section in ('elofeltetelek', 'beugro', 'adatok', 'a-csoport', 'b-csoport', 'vizsgakalauz', 'ellenorzes'):
    assert f'id="{section}"' in HTML, f'Missing section: {section}'
assert HTML.count('href="#elofeltetelek"') >= 3, 'Syllabus is not linked from desktop, mobile, and contents navigation'
assert HTML.count('href="#vizsgakalauz"') >= 3, 'Exam guide is not linked from desktop, mobile, and contents navigation'
syllabus = HTML.split('<section class="article-section syllabus-section" id="elofeltetelek"', 1)[1].split('</section>', 1)[0]
assert syllabus.count('<article class="lesson">') == 18, 'Expected 18 prerequisite syllabus items'
for marker in ('<b>Tudd:</b>', '<b>Miért kell:</b>', '<b>Próba:</b>', '<pre><code>'):
    assert syllabus.count(marker) == 18, f'Every syllabus item must include {marker}'
for topic in ('rand()', 'ifstream', 'stringstream', 'stoi', 'stod', 'sort', 'map&lt;', 'set&lt;',
              'count_if', 'min_element', 'tuple&lt;', 'ellenoriz', 'top három'):
    assert topic.lower() in syllabus.lower(), f'Missing prerequisite topic: {topic}'
for phrase in ('211', '306 786 mérföld', 'Sedan 262', 'Jeep 124', 'Hatchback 111',
               'HYUNDAI 3 026', 'TOYOTA 2 934', 'MERCEDES-BENZ 1 688',
               'TOYOTA Camry', 'GlobalisNovelo', '15 388'):
    assert phrase in HTML, f'Missing verified content: {phrase}'
guide = HTML.split('<section class="article-section" id="vizsgakalauz"', 1)[1].split('</section>', 1)[0]
for phrase in ('Megfigyelés és tanács', 'Felismerés', 'Megoldás', 'Nehézség', 'Ellenőrizd',
               'Beugró', 'Szűrés', 'top lista', 'elválasztók', 'mozgóablakok', 'Koordináták',
               'C++ nyelv és könyvtárak', 'Időbeosztás', 'hiányzó adat', 'mértékegység'):
    assert phrase.lower() in guide.lower(), f'Missing exam guide topic: {phrase}'
assert guide.count('<article class="lesson">') >= 9, 'Expected recurring task-family guidance'
for check_id in ('guide-prompt', 'guide-beugro', 'guide-filter', 'guide-ranking', 'guide-parse',
                 'guide-time', 'guide-geo', 'guide-text', 'guide-cpp', 'guide-output'):
    assert f'id="{check_id}"' in guide, f'Missing saved progress checkpoint: {check_id}'
assert 'id="check-final-8"' in HTML, 'Missing the final submission checklist'
assert len(parser.ids) >= 30, f'Unexpectedly few unique controls/anchors: {len(parser.ids)}'
for filename in ('styles.css', 'app.js', 'favicon.svg'):
    assert (ROOT / filename).is_file(), f'Missing asset: {filename}'
print(f'Content checks passed: Hungarian document, {len(parser.ids)} unique IDs, seven chapters, 18 complete syllabus items, exam guide and supplied-data answer checkpoints.')
