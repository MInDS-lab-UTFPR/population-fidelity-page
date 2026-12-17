import { links } from "./paper";

export const relatedWork = {
  machineBias: {
    name: "Boelaert et al., 2025",
    href: "https://doi.org/10.1177/00491241251330582",
  },
  cultureLLM: {
    name: "Li et al., 2024",
    href: "https://arxiv.org/abs/2402.10946",
  },
  simLLCultureDist: {
    name: "Cao et al., 2025",
    href: "https://arxiv.org/abs/2502.07068",
  },
  subPOP: {
    name: "Suh et al., 2025",
    href: "https://arxiv.org/abs/2502.16761",
  },
};

export type Resource = {
  kind: string;
  host: string;
  name: string;
  href: string;
  description: string;
  command?: string;
};

export const resources: readonly Resource[] = [
  {
    kind: "Evaluation code",
    host: "GitHub",
    name: "LLM-population-fidelity",
    href: links.evaluationCode,
    description:
      "The Machine Bias replication, every model run, and the tables and " +
      "figures of the paper.",
  },
  {
    kind: "Fine-tuning code",
    host: "GitHub",
    name: "CultureFinetuneSteerMLLM",
    href: links.trainingCode,
    description:
      "Trains the CultureLLM, SimLLCultureDist and SubPOP models that the " +
      "evaluation scores.",
  },
  {
    kind: "Package",
    host: "GitHub",
    name: "popfidelity",
    href: links.packageCode,
    description:
      "Scores your own survey and model answers from Python, R or the command " +
      "line.",
    command: "pip install popfidelity",
  },
  {
    kind: "Dataset",
    host: "Hugging Face",
    name: "TowardsSociallyGroundedAISafety",
    href: links.dataset,
    description:
      "The result tables and the raw model answers behind them, under CC BY " +
      "4.0. Access is granted on request.",
  },
  {
    kind: "Fine-tuned LLM weights",
    host: "Hugging Face",
    name: "Culture-Steering-MLLM-Collection",
    href: links.weights,
    description:
      "LoRA weights that tune six models toward ten cultures, German and " +
      "Mexican among them.",
  },
];
