import { readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const catalogPath = resolve(projectRoot, "construct-design-library/catalog/catalog.json");
const catalog = JSON.parse(await readFile(catalogPath, "utf8"));

const index = await Promise.all(catalog.designs.map(async (design) => {
  const detailPath = resolve(projectRoot, "construct-design-library", design.detailsPath);
  const detail = JSON.parse(await readFile(detailPath, "utf8"));
  const summary = detail.instructions
    .replace(/^#[^\n]*\n+/, "")
    .split(/\n\n(?:Preview:|## Install|## Use it)/)[0]
    .trim();

  return {
    slug: design.slug,
    summary,
    tastes: detail.design.tastes ?? [],
    lessons: detail.design.lessons ?? [],
  };
}));

await writeFile(resolve(projectRoot, "src/search-index.json"), JSON.stringify(index, null, 2) + "\n");
console.log("Indexed " + index.length + " local design records.");
