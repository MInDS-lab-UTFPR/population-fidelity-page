import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);
const exported = new URL("dist/client/", root);
const siteUrl = "https://minds-lab-utfpr.github.io/population-fidelity-page/";
const title =
  "Population Fidelity: Evaluating Population Representativeness in LLMs";
const authors = [
  "Neemias B. da Silva",
  "Martin Lukk",
  "Ali Sutani",
  "Abhishek Moturu",
  "Harris Yang",
  "Daniel Silver",
  "Matt Ratto",
  "Thiago H. Silva",
];

const html = await readFile(new URL("index.html", exported), "utf8");

function decode(text) {
  return text
    .replace(/<!-- -->/g, "")
    .replace(/<[^>]+>/g, "")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/\xa0/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function visibleText() {
  const body = html.match(/<body>(.*)<\/body>/s)[1];
  return decode(body.replace(/<script.*?<\/script>/gs, " "));
}

function meta(name) {
  return [
    ...html.matchAll(
      new RegExp(`<meta (?:name|property)="${name}" content="([^"]*)"`, "g"),
    ),
  ].map((match) => decode(match[1]));
}

function tableRows(label) {
  const region = html.match(
    new RegExp(`aria-label="${label}"[^>]*>(.*?)</table>`, "s"),
  )[1];
  return [...region.matchAll(/<tr[^>]*>(.*?)<\/tr>/gs)].map(([, row]) =>
    [...row.matchAll(/<t[hd][^>]*>(.*?)<\/t[hd]>/gs)].map(([, cell]) =>
      decode(cell),
    ),
  );
}

function imageSize(png) {
  assert.equal(png.subarray(1, 4).toString("ascii"), "PNG");
  return [png.readUInt32BE(16), png.readUInt32BE(20)];
}

test("names the paper, its authors and its venue", () => {
  assert.match(html, new RegExp(`<title>${title}</title>`));
  assert.equal(decode(html.match(/<h1>(.*?)<\/h1>/s)[1]), title);

  const byline = html.match(/<div class="paper-authors"[^>]*>(.*?)<\/div>/s)[1];
  assert.deepEqual(
    [...byline.matchAll(/<span>(.*?)<sup>/gs)].map(([, name]) => decode(name)),
    authors,
  );

  const status = html.match(/<p class="paper-status">(.*?)<\/p>/s)[1];
  assert.equal(decode(status), "ICLR 2027 Conference paper");
  assert.match(status, /<img src="iclr-mark\.svg"[^>]*alt=""/);
  assert.doesNotMatch(visibleText(), /under review|anonymous|TODO/i);
});

test("links every release of the paper", () => {
  for (const href of [
    "https://arxiv.org/pdf/2609.36253",
    "https://arxiv.org/abs/2609.36253",
    "https://github.com/CriticalMaking/LLM-population-fidelity",
    "https://github.com/neemiasbsilva/CultureFinetuneSteerMLLM",
    "https://github.com/neemiasbsilva/popfidelity",
    "https://huggingface.co/datasets/MInDS-lab-UTFPR/TowardsSociallyGroundedAISafety",
    "https://huggingface.co/MInDS-lab-UTFPR/Culture-Steering-MLLM-Collection",
  ]) {
    assert.ok(html.includes(`href="${href}"`), href);
  }
});

test("reports the components as the paper does", () => {
  const rows = tableRows("Population Fidelity components");
  assert.deepEqual(rows[0], ["Component", "Median score", "Limits PFS in"]);
  assert.deepEqual(
    rows.slice(1).map(([name, ...scores]) => [name.split(" ")[0], ...scores]),
    [
      ["Accuracy", "0.832", "0"],
      ["Adaptability", "0.497", "4"],
      ["Structure", "0.042", "160"],
    ],
  );
});

test("compares the proprietary models as the paper does", () => {
  const rows = tableRows("Proprietary models by question");
  assert.deepEqual(rows[0], ["Question", "GPT-3, archived", "GPT-5.6 Terra"]);
  assert.deepEqual(rows.slice(1), [
    ["Happiness", "0.245", "0.373"],
    ["Political ideology", "0.302", "0.270"],
    ["Religious attendance", "0.000", "0.726"],
    ["Social trust", "0.221", "0.416"],
  ]);
  assert.match(visibleText(), /descriptive, not controlled/);
});

test("reports the fine-tuning changes as the paper does", () => {
  const rows = tableRows("Change after fine-tuning").slice(1);
  assert.deepEqual(
    rows.map(([, center, fidelity]) => [center, fidelity]),
    [
      ["−0.084", "−0.054 rises in 12 of 48"],
      ["+0.038", "−0.020 rises in 12 of 48"],
      ["+0.051", "+0.070 rises in 33 of 48"],
      ["+0.047", "+0.013 rises in 24 of 48"],
      ["+0.067", "+0.397 rises in 698 of 798"],
    ],
  );
});

test("gives search engines and Google Scholar the same record", () => {
  assert.deepEqual(
    [...html.matchAll(/rel="canonical" href="([^"]+)"/g)].map(([, url]) => url),
    [siteUrl],
  );
  assert.match(html, /max-image-preview:large/);
  assert.deepEqual(meta("citation_title"), [title]);
  assert.deepEqual(meta("citation_author"), authors);
  assert.deepEqual(meta("citation_arxiv_id"), ["2609.36253"]);
  assert.deepEqual(meta("citation_conference_title"), [
    "The Fifteenth International Conference on Learning Representations (ICLR 2027)",
  ]);
  assert.deepEqual(meta("og:image"), [`${siteUrl}og.png`]);

  const article = JSON.parse(
    html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1],
  );
  assert.equal(article["@type"], "ScholarlyArticle");
  assert.deepEqual(
    article.author.map(({ name }) => name),
    authors,
  );
  assert.equal(
    decode(html.match(/<h2>Abstract<\/h2><p>(.*?)<\/p>/s)[1]),
    article.abstract,
  );
});

test("keeps every copy of the citation in step", async () => {
  const [bib, ris, cff, readme] = await Promise.all(
    ["public/citation.bib", "public/citation.ris", "CITATION.cff", "README.md"].map(
      (file) => readFile(new URL(file, root), "utf8"),
    ),
  );
  const onPage = html
    .match(/aria-label="BibTeX citation"[^>]*><code>(.*?)<\/code>/s)[1]
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&");

  assert.equal(`${onPage}\n`, bib);
  assert.ok(readme.includes(bib.trim()));
  for (const record of [ris, cff]) {
    assert.ok(record.includes(title));
    for (const author of authors) {
      assert.ok(record.includes(author.split(" ").at(-1)), author);
    }
  }
});

test("ships each figure with a phone layout and alternative text", async () => {
  const figures = [...html.matchAll(/<picture>(.*?)<\/picture>/gs)];
  assert.equal(figures.length, 4);

  for (const [, figure] of figures) {
    const alt = figure.match(/alt="([^"]+)"/)[1];
    assert.ok(alt.length > 120, alt);

    const sources = [
      figure.match(/<source[^>]*>/)[0],
      figure.match(/<img[^>]*>/)[0],
    ];
    for (const tag of sources) {
      const file = tag.match(/src(?:set)?="([^"]+\.svg)"/i)[1];
      const svg = await readFile(new URL(file, exported), "utf8");
      const [, width, height] = svg.match(/<svg[^>]* width="([\d.]+)" height="([\d.]+)"/);
      assert.equal(tag.match(/ width="([\d.]+)"/)[1], width, file);
      assert.equal(tag.match(/ height="([\d.]+)"/)[1], height, file);
    }
  }
});

test("ships the preview card, the icon and the crawl files", async () => {
  const [card, icon, sitemap, robots] = await Promise.all([
    readFile(new URL("og.png", exported)),
    readFile(new URL("favicon.png", exported)),
    readFile(new URL("sitemap.xml", exported), "utf8"),
    readFile(new URL("robots.txt", exported), "utf8"),
  ]);
  assert.deepEqual(imageSize(card), [1200, 630]);
  assert.deepEqual(imageSize(icon), [512, 512]);
  assert.match(html, /<link rel="icon" href="[^"]*favicon\.png"/);
  assert.ok(sitemap.includes(`<loc>${siteUrl}</loc>`));
  assert.ok(robots.includes(`Sitemap: ${siteUrl}sitemap.xml`));
});
