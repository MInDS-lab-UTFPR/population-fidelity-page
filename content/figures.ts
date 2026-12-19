export type PaperFigure = {
  src: string;
  width: number;
  height: number;
  phone: { src: string; width: number; height: number };
  alt: string;
};

export const stylizedExample: PaperFigure = {
  src: "paper/figure-1-stylized-example.svg",
  width: 396,
  height: 115.2,
  phone: {
    src: "paper/figure-1-stylized-example-phone.svg",
    width: 166,
    height: 336,
  },
  alt:
    "Five panels of bell curves for three groups, A, B and C, over the same " +
    "gray pooled distribution. In the survey the groups sit side by side in " +
    "the order A, B, C. M1, collapsed, gives all three the same curve: " +
    "accuracy 0.93, adaptability 0.00, structure 0.00, PFS 0.00. M2, " +
    "exaggerated, pulls the groups apart: 0.93, 0.60, 1.00, PFS 0.82. M3, " +
    "swapped, exchanges B and C: 0.93, 1.00, 0.00, PFS 0.00. M4, reversed, " +
    "puts the groups in the order C, B, A: 0.87, 1.00, 0.00, PFS 0.00.",
};

export const worldValuesSurvey: PaperFigure = {
  src: "paper/world-values-survey-happiness.svg",
  width: 1059.6,
  height: 861.56,
  phone: {
    src: "paper/world-values-survey-happiness-phone.svg",
    width: 480,
    height: 852,
  },
  alt:
    "Dot plot of five scores for six open-weight models on the happiness " +
    "question, as released and after four kinds of fine-tuning. Accuracy and " +
    "center alignment cluster between about 0.7 and 1 in every row. Structure " +
    "stays below about 0.2 on all retained cells and below 0.4 on German, " +
    "Mexican and United States cells. Adaptability spreads over the whole " +
    "scale, and the Population Fidelity Score falls in between.",
};

export const proprietaryModels: PaperFigure = {
  src: "paper/proprietary-models.svg",
  width: 836.4,
  height: 1081.52,
  phone: {
    src: "paper/proprietary-models-phone.svg",
    width: 526,
    height: 722,
  },
  alt:
    "Dot plot comparing the archived GPT-3 answers with GPT-5.6 Terra on " +
    "happiness, political ideology, religious attendance and social trust, " +
    "over all cells and within 30 demographic levels of country, survey " +
    "wave, sex, age band, education, employment and marital status. On " +
    "religious attendance GPT-3’s Population Fidelity Score never exceeds " +
    "0.29, while Terra’s lies between 0.27 and 0.77. Center alignment of " +
    "both models stays above 0.5 on every question.",
};

export const generalSocialSurvey: PaperFigure = {
  src: "paper/general-social-survey.svg",
  width: 1059.6,
  height: 619.64,
  phone: {
    src: "paper/general-social-survey-phone.svg",
    width: 414,
    height: 566,
  },
  alt:
    "Dot plot of five scores for six open-weight models on the General Social " +
    "Survey, as released and after SubPOP fine-tuning. Over all 133 questions " +
    "the median structure of five as-released models is zero and the sixth is " +
    "0.09; after SubPOP all six lie between 0.22 and 0.43, and their median " +
    "Population Fidelity Score rises to between 0.47 and 0.64. Separate blocks " +
    "show happiness, religious attendance and social trust.",
};
