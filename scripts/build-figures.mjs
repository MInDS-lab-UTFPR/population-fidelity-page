#!/usr/bin/env node

import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const evaluationRepo = resolve(
  process.argv[2] ?? join(root, "..", "TowardsSociallyGroundedAISafety"),
);
const outputDir = join(root, "public", "paper");

function scorePanels({
  first,
  pitch,
  width,
  labels: [labelsLeft, labelsWidth],
  rows: [rowsTop, rowsHeight],
  ticks,
  columns,
  rowHeight,
  top = 0,
}) {
  return [0, 1, 2, 3, 4].flatMap((score) => {
    const column = score % 2;
    const x = first + pitch * score;
    const left = columns[column];
    const y = top + rowHeight * Math.floor(score / 2);
    return [
      { from: [x, 0, width, 50], to: [left, y] },
      { from: [x, rowsTop, width, rowsHeight], to: [left, y + 50] },
      { from: [x, ticks, width, 18], to: [left, y + 50 + rowsHeight] },
      ...(column === 0
        ? [
            {
              from: [labelsLeft, rowsTop, labelsWidth, rowsHeight],
              to: [0, y + 50],
            },
          ]
        : []),
    ];
  });
}

const figures = [
  {
    name: "figure-1-stylized-example",
    source: "figures/stylized_example/fig_pfs_toy_m4.pdf",
    phone: {
      width: 166,
      height: 336,
      crops: [
        { from: [2, 0, 86, 92], to: [41, 0] },
        { from: [87, 0, 78, 115.2], to: [4, 98] },
        { from: [164.95, 0, 78, 115.2], to: [85, 98] },
        { from: [242.9, 0, 78, 115.2], to: [4, 220] },
        { from: [320.85, 0, 78, 115.2], to: [85, 220] },
      ],
    },
  },
  {
    name: "world-values-survey-happiness",
    source:
      "figures/fidelity/objectives/models/fig_fidelity_components_scoped_happiness_fa.pdf",
    phone: {
      width: 480,
      height: 852,
      crops: [
        { from: [38, 52, 120, 20], to: [0, 30] },
        ...scorePanels({
          first: 163.6,
          pitch: 180.9,
          width: 166,
          labels: [38, 120],
          rows: [72, 196],
          ticks: 747,
          columns: [124, 308],
          rowHeight: 282,
        }),
        { from: [168, 786, 172, 66], to: [295, 566] },
        { from: [354, 786, 172, 66], to: [295, 630] },
        { from: [541, 786, 186, 66], to: [295, 694] },
        { from: [745, 786, 152, 66], to: [295, 758] },
        { from: [510, 766, 197, 18], to: [109, 832] },
      ],
    },
  },
  {
    name: "general-social-survey",
    source: "figures/fidelity/gss/fig_fidelity_components_gss_ntp.pdf",
    phone: {
      width: 414,
      height: 566,
      crops: [
        { from: [4, 50, 208, 24], to: [0, 0] },
        ...scorePanels({
          first: 218,
          pitch: 169.95,
          width: 156,
          labels: [140, 72],
          rows: [72, 84],
          ticks: 526,
          columns: [76, 254],
          rowHeight: 170,
          top: 30,
        }),
        { from: [217, 565, 130, 42], to: [246, 372] },
        { from: [363, 565, 170, 42], to: [246, 414] },
        { from: [549, 565, 146, 42], to: [246, 456] },
        { from: [710, 565, 138, 42], to: [246, 498] },
        { from: [537, 545, 198, 18], to: [56, 546] },
      ],
    },
  },
  {
    name: "proprietary-models",
    source: "figures/fidelity/fig_fidelity_subgroups_proprietary_questions.pdf",
    phone: {
      width: 526,
      height: 722,
      crops: [
        { from: [0, 0, 526, 250], to: [0, 0] },
        { from: [0, 964, 526, 82], to: [0, 250] },
        { from: [0, 0, 86, 250], to: [0, 344] },
        { from: [526, 0, 310.4, 250], to: [86, 344] },
        { from: [526, 964, 310.4, 82], to: [86, 594] },
        { from: [112, 1048, 378, 24], to: [74, 686] },
      ],
    },
  },
];

function convert(source) {
  const svg = execFileSync("pdftocairo", ["-svg", source, "-"], {
    encoding: "utf8",
    maxBuffer: 64 * 1024 * 1024,
  });
  const [, width, height, body] = svg.match(
    /<svg[^>]*?viewBox="0 0 ([\d.]+) ([\d.]+)"[^>]*>([\s\S]*)<\/svg>/,
  );
  return { width: round(width), height: round(height), body: compact(body) };
}

function round(value) {
  return Number(Number(value).toFixed(2));
}

function compact(body) {
  return body
    .trim()
    .replace(/ (d|x|y|width|height)="([^"]*)"/g, (_, name, value) =>
      ` ${name}="${value.trim().replace(/-?\d+\.\d+/g, round)}"`,
    );
}

function open(width, height) {
  return (
    '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"' +
    ` width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">`
  );
}

function wide({ width, height, body }) {
  return `${open(width, height)}\n${body}\n</svg>\n`;
}

function stacked({ body }, { width, height, crops }) {
  const panels = crops.map(
    ({ from: [x, y, w, h], to: [left, top] }) =>
      `<svg x="${left}" y="${top}" width="${w}" height="${h}" viewBox="${x} ${y} ${w} ${h}">` +
      '<use xlink:href="#figure"/></svg>',
  );
  return (
    `${open(width, height)}\n<defs><g id="figure">\n${body}\n</g></defs>\n` +
    `${panels.join("\n")}\n</svg>\n`
  );
}

mkdirSync(outputDir, { recursive: true });

for (const { name, source, phone } of figures) {
  const figure = convert(join(evaluationRepo, source));
  writeFileSync(join(outputDir, `${name}.svg`), wide(figure));
  writeFileSync(join(outputDir, `${name}-phone.svg`), stacked(figure, phone));
  console.log(`${name}: ${figure.width} x ${figure.height} from ${source}`);
}
