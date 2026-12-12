import { readFile, readdir } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const candidates = JSON.parse(
  await readFile(new URL("src/data/library/candidates.json", root), "utf8"),
);
async function files(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(
    entries.map((entry) =>
      entry.isDirectory()
        ? files(new URL(`${entry.name}/`, directory))
        : [new URL(entry.name, directory)],
    ),
  );
  return nested.flat();
}
const output = await files(new URL("dist/", root));
const source = (
  await Promise.all(
    output
      .filter((url) => /\.(?:js|html|map)$/.test(url.pathname))
      .map((url) => readFile(url, "utf8")),
  )
).join("\n");
const leaked = candidates.filter(
  (resource) => resource.description && source.includes(resource.description),
);
if (
  leaked.length ||
  output.some((url) => /candidates/i.test(url.pathname)) ||
  source.includes("Candidates await human approval")
) {
  throw new Error(
    `Editorial preview leaked into production: ${leaked.map((r) => r.id).join(", ") || "preview code or candidate asset"}`,
  );
}
console.log(
  `Library publication check passed: ${candidates.length} pending candidates excluded from production assets.`,
);
