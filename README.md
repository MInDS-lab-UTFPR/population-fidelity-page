# Population Fidelity: Evaluating Population Representativeness in LLMs

Project website for **“Population Fidelity: Evaluating Population
Representativeness in LLMs,”** accepted at
[ICLR 2027](https://iclr.cc/Conferences/2027).

- Website: <https://minds-lab-utfpr.github.io/population-fidelity-page/>
- Paper: <https://arxiv.org/abs/2609.36253>
- PDF: <https://arxiv.org/pdf/2609.36253>
- Evaluation code: <https://github.com/CriticalMaking/LLM-population-fidelity>
- Fine-tuning code: <https://github.com/neemiasbsilva/CultureFinetuneSteerMLLM>
- Package: <https://github.com/neemiasbsilva/popfidelity>
- Dataset: <https://huggingface.co/datasets/MInDS-lab-UTFPR/TowardsSociallyGroundedAISafety>
- Fine-tuned LLM weights: <https://huggingface.co/MInDS-lab-UTFPR/Culture-Steering-MLLM-Collection>

## Project layout

| Path | What lives there |
| --- | --- |
| `app/` | The page, its figure and citation components, and the stylesheet |
| `content/` | The paper's words and numbers, free of markup |
| `public/` | Figures, icons, citation files and crawl files, served as they are |
| `artwork/` | Sources of the favicon and the social card |
| `scripts/` | Builders for the figures and the artwork, and the export checker |
| `tests/` | Checks on the exported page |

## Local development

Requires Node.js 22.18 or newer.

```bash
npm ci
npm run dev
```

Open the local URL printed by vinext. `npm run lint` runs ESLint and the
TypeScript compiler.

## GitHub Pages build

```bash
npm test
npm run verify:pages
```

`npm test` builds the static export with GitHub Pages asset URLs in
`dist/client/` and checks it: names, links, table values, metadata, citations and
figures. `npm run verify:pages` then follows every local reference in the export.

Deployment is automated by
[`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml). In the
GitHub repository, select **Settings → Pages → Source → GitHub Actions**, then push
to `main` or run the workflow manually.

## Figures and numbers

The figures are the paper's own, converted from the PDFs in the evaluation
repository. Each has a second layout for narrow screens that restacks the same
panels. With that repository cloned and poppler installed:

```bash
npm run figures -- ../LLM-population-fidelity
```

`npm run numbers -- ../LLM-population-fidelity` recomputes the page's numbers from
the result tables in the same repository and lists any that differ.

## Citation

Ready-to-import citation files are available as
[`public/citation.bib`](public/citation.bib),
[`public/citation.ris`](public/citation.ris), and [`CITATION.cff`](CITATION.cff).

```bibtex
@inproceedings{dasilva2027population,
  title     = {Population Fidelity: Evaluating Population Representativeness in {LLM}s},
  author    = {da Silva, Neemias B. and Lukk, Martin and Sutani, Ali and
               Moturu, Abhishek and Yang, Harris and Silver, Daniel and
               Ratto, Matt and Silva, Thiago H.},
  booktitle = {The Fifteenth International Conference on Learning Representations},
  year      = {2027},
  url       = {https://arxiv.org/abs/2609.36253}
}
```
