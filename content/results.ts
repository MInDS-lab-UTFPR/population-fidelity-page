export type ComponentRow = {
  name: string;
  question: string;
  median: string;
  limits: string;
  highlight?: boolean;
};

export const componentRows: readonly ComponentRow[] = [
  {
    name: "Accuracy",
    question: "Is each group’s answer close to the survey’s?",
    median: "0.832",
    limits: "0",
  },
  {
    name: "Adaptability",
    question: "Do the groups differ as much as in the survey?",
    median: "0.497",
    limits: "4",
  },
  {
    name: "Structure",
    question: "Do the same groups differ, in the same order?",
    median: "0.042",
    limits: "160",
    highlight: true,
  },
];

export type Finding = {
  claim: string;
  detail: string;
};

export const componentFindings: readonly Finding[] = [
  {
    claim: "High accuracy mostly reflects the average.",
    detail:
      "Giving every group the survey’s average answer matches or beats the " +
      "models’ accuracy in 157 of 164 combinations. Its PFS is 0.",
  },
  {
    claim: "More variation is not better structure.",
    detail:
      "Nine of 52 as-released combinations exaggerate the differences between " +
      "groups. In only one of the nine do they follow the survey’s pattern " +
      "beyond a correlation of 0.1.",
  },
  {
    claim: "Subgroups show the same gap.",
    detail:
      "Rescored within 30 demographic levels, structure limits 4,195 of 4,440 " +
      "scores and accuracy limits none.",
  },
];

export type ProprietaryRow = {
  question: string;
  archived: string;
  terra: string;
};

export const proprietaryRows: readonly ProprietaryRow[] = [
  { question: "Happiness", archived: "0.245", terra: "0.373" },
  { question: "Political ideology", archived: "0.302", terra: "0.270" },
  { question: "Religious attendance", archived: "0.000", terra: "0.726" },
  { question: "Social trust", archived: "0.221", terra: "0.416" },
];

export const proprietaryFindings: readonly Finding[] = [
  {
    claim: "The newer model recovers more of the pattern.",
    detail:
      "GPT-5.6 Terra has the higher PFS on three of the four questions. The " +
      "largest difference is in structure, higher on three questions and " +
      "nearly unchanged on political ideology.",
  },
  {
    claim: "The gain holds inside subgroups.",
    detail:
      "Rescored within 30 demographic levels on each question, Terra has the " +
      "higher structure in 112 of the 120 comparisons and the higher PFS in 92.",
  },
  {
    claim: "The average and the spread do not follow.",
    detail:
      "Its center alignment is higher in only 54 of the 120, and its " +
      "adaptability in 25.",
  },
];

export type FineTuningRow = {
  method: string;
  target: string;
  cells: string;
  center: string;
  fidelity: string;
  rises: string;
  highlight?: boolean;
};

export const fineTuningRows: readonly FineTuningRow[] = [
  {
    method: "CultureLLM, German",
    target: "Country-level answers",
    cells: "WVS, Germany",
    center: "−0.084",
    fidelity: "−0.054",
    rises: "12 of 48",
  },
  {
    method: "CultureLLM, Mexican",
    target: "Country-level answers",
    cells: "WVS, Mexico",
    center: "+0.038",
    fidelity: "−0.020",
    rises: "12 of 48",
  },
  {
    method: "SimLLCultureDist",
    target: "Country-level distributions",
    cells: "WVS, all countries",
    center: "+0.051",
    fidelity: "+0.070",
    rises: "33 of 48",
  },
  {
    method: "SubPOP",
    target: "Subgroup distributions",
    cells: "WVS, United States",
    center: "+0.047",
    fidelity: "+0.013",
    rises: "24 of 48",
  },
  {
    method: "SubPOP",
    target: "Subgroup distributions",
    cells: "GSS, its own benchmark",
    center: "+0.067",
    fidelity: "+0.397",
    rises: "698 of 798",
    highlight: true,
  },
];

export const fineTuningFindings: readonly Finding[] = [
  {
    claim: "A better average can hide a worse fit.",
    detail:
      "Tuning CultureLLM toward Mexico brings the models closer to the Mexican " +
      "average and lowers their fidelity within Mexico.",
  },
  {
    claim: "Similar gains at the center, different gains in fidelity.",
    detail:
      "SubPOP moves the average by similar amounts on both surveys. Structure " +
      "rises by 0.292 on the GSS and by 0.028 on the United States cells of " +
      "the WVS.",
  },
  {
    claim: "Structure still limits the score.",
    detail:
      "It remains the lowest component in 705 of the 798 GSS comparisons after " +
      "SubPOP, and in 47 of 48 after SimLLCultureDist.",
  },
];

export const studyNumbers = [
  { value: "687", label: "demographic cells, from five countries and three survey waves" },
  { value: "164", label: "combinations of model variant, question and elicitation mode" },
  { value: "133", label: "General Social Survey questions in the second evaluation" },
  { value: "11.7M", label: "model queries" },
];
