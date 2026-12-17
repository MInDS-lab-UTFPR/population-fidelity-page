#!/usr/bin/env node

import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

const artwork = [
  {
    source: "artwork/favicon.svg",
    output: "public/favicon.png",
    width: 512,
    height: 512,
  },
  {
    source: "artwork/og-social-card.svg",
    output: "public/og.png",
    width: 1200,
    height: 630,
  },
];

function inlineImages(svg) {
  return svg.replace(/href="(public\/[^"]+\.svg)"/g, (_, file) => {
    const image = readFileSync(join(root, file)).toString("base64");
    return `href="data:image/svg+xml;base64,${image}"`;
  });
}

for (const { source, output, width, height } of artwork) {
  execFileSync(
    "rsvg-convert",
    ["-w", String(width), "-h", String(height), "-o", join(root, output)],
    { input: inlineImages(readFileSync(join(root, source), "utf8")) },
  );
  console.log(`${output}: ${width} x ${height} from ${source}`);
}
