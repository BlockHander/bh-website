# /prog visual and validation notes

## Final design pass

- The first screen identifies the exam and uses the exact CSV example as the subject; the overlapping total price demonstrates the core calculation.
- The reading path is a five-chapter article, not a component-card landing page. A/B solutions use their actual input predicates, grouping keys, and supplied answer values.
- The field panel, dataset schema, and answer panels each have their own visual treatment. Colour stays concentrated in petrol blue and lime.
- Search and progress work locally; all instructional content is present in HTML before JavaScript runs.

## Tool checks

- Content validator: passed (`python3 prog/check-content.py`). Hungarian document language, unique IDs, five chapters, required supplied-data answers, and local assets checked.
- Web Designer Pro shoot: final mechanical scan has no failures. Latest rendered screens: `shots/r9/`.
- Matrix: `shots/r9/matrix/` has no failures. Windows 125%/150% and High Contrast, Linux, Android, short phones, Safari desktop/iPhone, 320px reflow, reduced motion, and translated-length passes are clean. Firefox was skipped because the script did not detect the optional engine. Linux and Android report longer fallback-font headline wrapping.
- Performance: `shots/r9/perf/perf.json` is clean; simulated slow phone largest paint 0.6s, 58KB transferred, 5KB scripts, 0KB images/fonts, 0.6s load. No canvas or video motion.

## Limits

The results are simulated browser measurements. They do not verify screen readers, real device latency, real-phone performance, or glyph rendering/ClearType on physical Windows hardware.
