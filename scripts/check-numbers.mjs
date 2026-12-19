#!/usr/bin/env node

import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { summary } from "../content/paper.ts";
import {
  componentFindings,
  componentRows,
  fineTuningFindings,
  fineTuningRows,
  proprietaryFindings,
  proprietaryRows,
  studyNumbers,
} from "../content/results.ts";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const tables = join(
  resolve(process.argv[2] ?? join(root, "..", "TowardsSociallyGroundedAISafety")),
  "outputs",
  "culture",
);

function read(name) {
  const [header, ...lines] = readFileSync(join(tables, `${name}.csv`), "utf8")
    .trimEnd()
    .split("\n");
  const columns = header.split(",");
  return lines.map((line) => {
    const cells = line.split(",");
    return Object.fromEntries(columns.map((column, i) => [column, cells[i]]));
  });
}

const firstRun = (row) => Number(row.replicate) === 1;
const everyCell = (row) => row.group === "population";
const country = (level) => (row) => row.group === "country" && row.level === level;
const mixtral = (row) => row.series.startsWith("Mixtral");
const values = (rows, column) => rows.map((row) => Number(row[column]));
const count = (rows, test) => rows.filter(test).length;
const mean = (numbers) => numbers.reduce((sum, n) => sum + n, 0) / numbers.length;
const grouped = (n) => n.toLocaleString("en-US");

function median(numbers) {
  const sorted = numbers.toSorted((a, b) => a - b);
  const middle = sorted.length / 2;
  return (sorted[Math.ceil(middle - 1)] + sorted[Math.floor(middle)]) / 2;
}

function signed(n) {
  return `${n < 0 ? "−" : "+"}${Math.abs(n).toFixed(3)}`;
}

const groups = read("population_fidelity_groups").filter(firstRun);
const combinations = groups.filter(everyCell);
const levels = groups.filter((row) => !everyCell(row) && !mixtral(row));
const baseline = read("population_fidelity_baseline").filter(
  (row) => firstRun(row) && everyCell(row),
);
const asReleased = combinations.filter(
  (row) => row.arm === "base" && !mixtral(row),
);
const amplified = asReleased.filter((row) => Number(row.adaptability_ratio) > 1);
const tuned = read("population_fidelity_objectives_paired").filter(firstRun);
const tunedOn = (arm, cells) => tuned.filter((row) => row.arm === arm && cells(row));
const gss = read("population_fidelity_gss_paired");

const failures = [];
let checked = 0;

function expect(label, shown, computed) {
  checked += 1;
  if (shown !== computed) failures.push(`${label}: page ${shown}, tables ${computed}`);
}

function mentions(label, { claim, detail }, ...expected) {
  for (const text of expected) {
    checked += 1;
    if (!detail.includes(text)) failures.push(`${label}, "${claim}" lacks ${text}`);
  }
}

const components = [
  ["score_accuracy", "accuracy"],
  ["score_dispersion", "adaptability"],
  ["score_structure", "structure"],
];
components.forEach(([column, term], i) => {
  const { name, median: shown, limits } = componentRows[i];
  expect(`${name} median`, shown, median(values(combinations, column)).toFixed(3));
  expect(
    `${name} limits`,
    limits,
    String(count(combinations, (row) => row.binding_term === term)),
  );
});

const words = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine"];
mentions(
  "Results",
  componentFindings[0],
  `${count(baseline, (row) => Number(row.null_accuracy) >= Number(row.score_accuracy))} of ${baseline.length}`,
);
mentions(
  "Results",
  componentFindings[1],
  `${words[amplified.length]} of ${asReleased.length}`,
  `only ${words[count(amplified, (row) => Number(row.rho_structure) > 0.1)].toLowerCase()} of the`,
);
mentions(
  "Results",
  componentFindings[2],
  `${new Set(levels.map((row) => `${row.group} ${row.level}`)).size} demographic levels`,
  `${grouped(count(levels, (row) => row.binding_term === "structure"))} of ${grouped(levels.length)}`,
);

const fullText = (row) => row.mode === "fa";
const sameScope = (a) => (b) =>
  a.question === b.question && a.group === b.group && a.level === b.level;
const terra = groups.filter((row) => row.model_key === "terra" && fullText(row));
const archived = read("population_fidelity_archived").filter(
  (row) => row.series === "GPT-3 archived" && fullText(row),
);
const paired = terra.map((row) => [row, archived.find(sameScope(row))]);
const higher = (pairs, column) =>
  count(pairs, ([newer, older]) => Number(newer[column]) > Number(older[column]));
const overall = paired.filter(([row]) => everyCell(row));
const withinLevels = paired.filter(([row]) => !everyCell(row));

["d_happy", "d_polpos", "d_religiousp", "d_trust"].forEach((variable, i) => {
  const { question, archived: older, terra: newer } = proprietaryRows[i];
  const [scored, reference] = overall.find(([row]) => row.question === variable);
  expect(`${question}, GPT-3`, older, Number(reference.pfs).toFixed(3));
  expect(`${question}, GPT-5.6 Terra`, newer, Number(scored.pfs).toFixed(3));
});
mentions(
  "Proprietary models",
  proprietaryFindings[0],
  `${words[higher(overall, "pfs")].toLowerCase()} of the ${words[overall.length].toLowerCase()}`,
);
mentions(
  "Proprietary models",
  proprietaryFindings[1],
  `${new Set(withinLevels.map(([row]) => `${row.group} ${row.level}`)).size} demographic levels`,
  `structure in ${higher(withinLevels, "score_structure")} of the ${withinLevels.length}`,
  `PFS in ${higher(withinLevels, "pfs")}`,
);
mentions(
  "Proprietary models",
  proprietaryFindings[2],
  `${higher(withinLevels, "score_center")} of the ${withinLevels.length}`,
  `adaptability in ${higher(withinLevels, "score_dispersion")}`,
);

const comparisons = [
  tunedOn("german", country("Germany")),
  tunedOn("spanish-mx", country("Mexico")),
  tunedOn("global", everyCell),
  tunedOn("subpop", country("United States")),
  gss,
];
comparisons.forEach((rows, i) => {
  const { method, cells, center, fidelity, rises } = fineTuningRows[i];
  const label = `${method} on ${cells}`;
  const changes = values(rows, "delta_pfs_vs_base");
  expect(`${label}, center`, center, signed(mean(values(rows, "delta_score_center_vs_base"))));
  expect(`${label}, PFS`, fidelity, signed(mean(changes)));
  expect(`${label}, rises`, rises, `${changes.filter((n) => n > 0).length} of ${rows.length}`);
});

const structureLimits = (rows) => count(rows, (row) => row.binding_term === "structure");
const structureGain = (rows) =>
  mean(values(rows, "delta_score_structure_vs_base")).toFixed(3);
mentions("Fine-tuning", fineTuningFindings[1], structureGain(gss), structureGain(comparisons[3]));
mentions(
  "Fine-tuning",
  fineTuningFindings[2],
  `${structureLimits(gss)} of the ${gss.length}`,
  `${structureLimits(comparisons[2])} of ${comparisons[2].length}`,
);

expect("Cells", studyNumbers[0].value, String(Math.max(...values(combinations, "n_cells"))));
expect("Combinations", studyNumbers[1].value, String(combinations.length));
expect("GSS questions", studyNumbers[2].value, String(new Set(gss.map((row) => row.question)).size));

mentions(
  "Page description",
  { claim: "summary", detail: summary },
  `${structureLimits(combinations)} of ${combinations.length}`,
);

for (const failure of failures) console.error(`MISMATCH ${failure}`);
console.log(`Checked ${checked} numbers against ${tables}`);
if (failures.length) process.exit(1);
console.log("PASS: every number matches the tables");
