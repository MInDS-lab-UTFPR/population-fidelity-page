export const titleLead = "Population Fidelity";

export const titleFocus = "Evaluating Population Representativeness in LLMs";

export const paperTitle = `${titleLead}: ${titleFocus}`;

export const takeaway =
  "A model can match a population’s average answer and still get its groups wrong.";

export const summary =
  "Population Fidelity scores how well LLM survey answers represent a " +
  "population: accuracy for each group, how much the groups differ, and " +
  "whether the same groups differ. Structure is the limiting component in " +
  "160 of 164 evaluated combinations.";

export const venue = {
  shortName: "ICLR 2027",
  name: "The Fifteenth International Conference on Learning Representations",
  url: "https://iclr.cc/Conferences/2027",
};

export const arxivId = "2609.36253";

export const submittedOn = "2026-09-28";

export const updatedOn = "2026-12-17";

export const siteUrl =
  "https://minds-lab-utfpr.github.io/population-fidelity-page/";

export const socialCard = {
  url: `${siteUrl}og.png`,
  alt:
    "ICLR 2027. Population Fidelity: Evaluating Population Representativeness " +
    "in LLMs, above the paper’s stylized example of a survey and four models " +
    "that share its average answer but not its groups",
};

export const links = {
  pdf: `https://arxiv.org/pdf/${arxivId}`,
  abstract: `https://arxiv.org/abs/${arxivId}`,
  evaluationCode: "https://github.com/CriticalMaking/LLM-population-fidelity",
  trainingCode: "https://github.com/neemiasbsilva/CultureFinetuneSteerMLLM",
  packageCode: "https://github.com/neemiasbsilva/popfidelity",
  dataset:
    "https://huggingface.co/datasets/MInDS-lab-UTFPR/TowardsSociallyGroundedAISafety",
  adapters:
    "https://huggingface.co/MInDS-lab-UTFPR/Culture-Steering-MLLM-Collection",
};

export const correspondenceEmail = "neemias.buceli@mail.utoronto.ca";

export const affiliations = [
  { id: "1", name: "University of Toronto", country: "Canada" },
  {
    id: "2",
    name: "Federal University of Technology – Paraná (UTFPR)",
    country: "Brazil",
  },
];

export const authors = [
  { name: "Neemias B. da Silva", affiliationIds: ["1", "2"] },
  { name: "Martin Lukk", affiliationIds: ["1"] },
  { name: "Ali Sutani", affiliationIds: ["1"] },
  { name: "Abhishek Moturu", affiliationIds: ["1"] },
  { name: "Harris Yang", affiliationIds: ["1"] },
  { name: "Daniel Silver", affiliationIds: ["1"] },
  { name: "Matt Ratto", affiliationIds: ["1"] },
  { name: "Thiago H. Silva", affiliationIds: ["1", "2"] },
];

export const keywords = [
  "population fidelity",
  "large language models",
  "survey research",
  "synthetic survey respondents",
  "cultural fine-tuning",
  "representativeness",
];

export const abstract =
  "Large language models (LLMs) show considerable potential in simulating human " +
  "attitudes and preferences. Prior work finds that LLM-generated responses can " +
  "compress the range of attitudes found within populations and misrepresent " +
  "particular subgroups in ways that vary across models and topics. We introduce " +
  "Population Fidelity, an evaluation framework that distinguishes key conditions " +
  "required for a set of LLM-generated responses to represent a population. It " +
  "incorporates three dimensions: group-level accuracy, the amount of between-group " +
  "variation, and the structure of that variation. We demonstrate the framework’s " +
  "utility in two ways. First, we reproduce a prior study of “machine bias” in LLM " +
  "survey responses and apply the framework to its models and more recent ones, " +
  "showing that poor representation reflects not only insufficient between-group " +
  "variation but also variation assigned to the wrong groups. Second, we evaluate " +
  "three fine-tuning approaches targeting different levels of population " +
  "representation: country-level target answers (CultureLLM), country-level response " +
  "distributions (SimLLCultureDist), and demographic subgroup distributions " +
  "(SubPOP). On the WVS, CultureLLM can improve center alignment without improving " +
  "population fidelity, while SimLLCultureDist yields modest fidelity gains. SubPOP " +
  "substantially improves fidelity on its native GSS benchmark but yields much " +
  "smaller gains on the WVS despite similar improvements in center alignment. We " +
  "argue that representing a population requires models to reproduce several features " +
  "of human attitudinal variation simultaneously. Our framework organizes these " +
  "features and provides reusable code, data, and trained models for evaluating " +
  "population fidelity across substantive domains and assessing proposed alignment " +
  "methods.";

export const bibtex = `@inproceedings{dasilva2027population,
  title     = {Population Fidelity: Evaluating Population Representativeness in {LLM}s},
  author    = {da Silva, Neemias B. and Lukk, Martin and Sutani, Ali and
               Moturu, Abhishek and Yang, Harris and Silver, Daniel and
               Ratto, Matt and Silva, Thiago H.},
  booktitle = {The Fifteenth International Conference on Learning Representations},
  year      = {2027},
  url       = {https://arxiv.org/abs/2609.36253}
}`;
