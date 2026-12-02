// Chapter 5's programs, as the pages quote them; run in real Python by tools/pytrace.mjs (→ traces.js), so the pages
// and figures never type an output by hand. After changing one: node tools/pytrace.mjs pydicts
const P = lines => lines.join('\n') + '\n';

export const PROGRAMS = {
  // opener: counting words with a dictionary
  count: { code: P(["words = \"the cat saw the hat\".split()", "counts = {}", "for w in words:", "    counts[w] = counts.get(w, 0) + 1", 'print(counts)']) },
  // 5.1 hashing: the figure's simplified table (quoted for what hash gives small ints)
  hashtab: { code: P(["colors = {}", "colors[12] = \"red\"", "colors[20] = \"blue\"", "colors[5] = \"tan\"", "colors[9] = \"gray\"", 'print(colors[5])']), plain: true },
  hashes: { code: P(['print(hash(12), hash(20), hash(-3))', 'print(12 % 8, 20 % 8, 5 % 8, 9 % 8)']), plain: true },
  // 5.2 looking up, adding, changing and removing
  ops: { code: P(["ages = {\"Ann\": 17, \"Bo\": 16}", "ages[\"Cy\"] = 18", "ages[\"Bo\"] = 17", "del ages[\"Ann\"]", 'print(ages.get("Dee"), "Cy" in ages, len(ages))', 'print(ages["Dee"])']) },
  // 5.3 looping over a dictionary
  items: { code: P(["stock = {\"pens\": 12, \"pads\": 0, \"ink\": 5}", "empty = []", "for item, n in stock.items():", "    if n == 0:", '        empty.append(item)', 'print(empty, sum(stock.values()))']) },
  // 5.4 sets
  sets: { code: P(["a = {1, 2, 3}", "b = {2, 3, 4}", "both = a & b", "either = a | b", "only_a = a - b", 'print(both, either, only_a)', 'print(set([3, 1, 3, 2]), 4 in b)']) },
  // 5.5 what can be a key
  keys: { code: P(["grid = {(0, 0): \"start\", (2, 1): \"goal\"}", 'print(grid[(2, 1)])', "bad = {[0, 0]: \"start\"}"]) },
  // 5.6 nested data: a list of records
  records: { code: P(["ada = {\"name\": \"Ada\", \"born\": 1815}", "people = [ada, {\"name\": \"Alan\", \"born\": 1912}]", "people.append({\"name\": \"Grace\", \"born\": 1906})", "total = 0", "for p in people:", "    total += p[\"born\"]", 'print(people[0]["name"], total // len(people))']) },
  // 5.7 reading a file
  files: {
    code: P(["total = 0", "with open(\"scores.txt\") as f:", "    for line in f:", "        name, score = line.strip().split(\",\")", "        total += int(score)", 'print(total)']),
    files: { 'scores.txt': "Ada,91\nAlan,78\nGrace,85\n" },
  },
  // quoted in the text
  keyerr: { code: P(["ages = {\"Ann\": 17}", 'print(ages.get("Bo", 0), ages.setdefault("Bo", 16), ages)']) },
  order: { code: P(["d = {\"b\": 1, \"a\": 2}", "d[\"c\"] = 3", 'print(list(d), list(d.values()), sorted(d))']) },
  unhash: { code: P(['print(hash((1, 2)) == hash((1, 2)))', 'print(hash([1, 2]))']), plain: true },
  setops: { code: P(["seen = set()", "for ch in \"banana\":", '    seen.add(ch)', 'print(len(seen), sorted(seen))', 'print({1, 2} <= {1, 2, 3}, len({}), type({}))']) },
  write: {
    code: P(["with open(\"out.txt\", \"w\") as f:", "    f.write(\"line one\\n\")", "    f.write(\"line two\\n\")", "with open(\"out.txt\") as f:", '    print(f.read().splitlines())']),
    plain: true,
  },
  missing: { code: P(["with open(\"nope.txt\") as f:", '    print(f.read())']), plain: true },
};
