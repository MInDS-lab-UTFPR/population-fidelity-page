import type { Metadata } from "next";
import { CitationBlock } from "./CitationBlock";
import { PaperFigure } from "./PaperFigure";
import {
  generalSocialSurvey,
  proprietaryModels,
  stylizedExample,
  worldValuesSurvey,
} from "@/content/figures";
import {
  abstract,
  affiliations,
  arxivId,
  authors,
  correspondenceEmail,
  keywords,
  links,
  paperTitle,
  siteUrl,
  socialCard,
  submittedOn,
  summary,
  takeaway,
  titleFocus,
  titleLead,
  updatedOn,
  venue,
} from "@/content/paper";
import { relatedWork, resources } from "@/content/resources";
import {
  componentFindings,
  componentRows,
  fineTuningFindings,
  fineTuningRows,
  proprietaryFindings,
  proprietaryRows,
  studyNumbers,
  type Finding,
} from "@/content/results";

export const dynamic = "force-static";

const venueTitle = `${venue.name} (${venue.shortName})`;

export const metadata: Metadata = {
  title: paperTitle,
  description: summary,
  alternates: { canonical: siteUrl },
  openGraph: {
    title: paperTitle,
    description: takeaway,
    url: siteUrl,
    type: "article",
    siteName: titleLead,
    locale: "en_US",
    publishedTime: submittedOn,
    modifiedTime: updatedOn,
    images: [
      {
        url: socialCard.url,
        width: 1200,
        height: 630,
        type: "image/png",
        alt: socialCard.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: paperTitle,
    description: takeaway,
    images: [{ url: socialCard.url, alt: socialCard.alt }],
  },
  other: {
    citation_title: paperTitle,
    citation_author: authors.map(({ name }) => name),
    citation_date: submittedOn.replaceAll("-", "/"),
    citation_conference_title: venueTitle,
    citation_pdf_url: links.pdf,
    citation_arxiv_id: arxivId,
    citation_abstract_html_url: siteUrl,
    citation_language: "en",
    citation_keywords: keywords.join("; "),
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ScholarlyArticle",
  headline: paperTitle,
  name: paperTitle,
  abstract,
  description: summary,
  author: authors.map(({ name, affiliationIds }) => ({
    "@type": "Person",
    name,
    affiliation: affiliations
      .filter(({ id }) => affiliationIds.includes(id))
      .map(({ name: organization }) => ({
        "@type": "Organization",
        name: organization,
      })),
  })),
  datePublished: submittedOn,
  dateModified: updatedOn,
  identifier: `arXiv:${arxivId}`,
  url: siteUrl,
  mainEntityOfPage: { "@type": "WebPage", "@id": siteUrl },
  image: socialCard.url,
  publication: {
    "@type": "PublicationEvent",
    name: venueTitle,
    url: venue.url,
  },
  inLanguage: "en",
  sameAs: [links.abstract],
  isAccessibleForFree: true,
  keywords,
};

const sections = [
  { id: "abstract", label: "Abstract" },
  { id: "results", label: "Results" },
  { id: "fine-tuning", label: "Fine-Tuning" },
  { id: "method", label: "Method" },
  { id: "resources", label: "Resources" },
  { id: "cite", label: "BibTeX" },
];

function GitHubIcon() {
  return (
    <svg viewBox="0 0 16 16" width="15" height="15" fill="currentColor">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
    </svg>
  );
}

const actions = [
  { badge: "PDF", label: "Paper", href: links.pdf },
  { badge: "arXiv", label: "Abstract", href: links.abstract },
  { badge: "BIB", label: "Citation", href: "#cite" },
  { badge: <GitHubIcon />, label: "Code", href: links.evaluationCode },
  { badge: <GitHubIcon />, label: "Package", href: links.packageCode },
  { badge: "🤗", label: "Dataset", href: links.dataset },
  { badge: "🤗", label: "Fine-Tuned LLM Weights", href: links.weights },
];

function external(href: string) {
  return href.startsWith("#") ? {} : { target: "_blank", rel: "noreferrer" };
}

function lowerOf(score: string, other: string) {
  return Number(score) < Number(other) ? "lower" : undefined;
}

function Reference({ work }: { work: { name: string; href: string } }) {
  return (
    <a className="nowrap" href={work.href} {...external(work.href)}>
      {work.name}
    </a>
  );
}

function Findings({ findings }: { findings: readonly Finding[] }) {
  return (
    <ul className="result-list">
      {findings.map(({ claim, detail }) => (
        <li key={claim}>
          <strong>{claim}</strong> {detail}
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <nav className="academic-nav" aria-label="Page navigation">
        <a className="nav-title" href="#top">
          {titleLead}
        </a>
        <div className="nav-sections">
          {sections.map(({ id, label }) => (
            <a key={id} href={`#${id}`}>
              {label}
            </a>
          ))}
        </div>
      </nav>

      <header className="paper-hero" id="top">
        <div className="content-narrow">
          <p className="paper-status">
            <img src="iclr-mark.svg" width="43" height="36" alt="" />
            <span className="paper-status-venue">{venue.shortName}</span>{" "}
            <span className="paper-status-kind">Conference paper</span>
          </p>
          <h1>
            {titleLead}:<span> {titleFocus}</span>
          </h1>
          <p className="paper-takeaway">{takeaway}</p>

          <div className="paper-authors" role="group" aria-label="Authors">
            {authors.map(({ name, affiliationIds }, index) => (
              <span key={name}>
                {index === 0 ? (
                  <a href={`mailto:${correspondenceEmail}`}>{name}</a>
                ) : (
                  name
                )}
                <sup>{affiliationIds.join(",")}</sup>
              </span>
            ))}
          </div>
          <div className="paper-affiliations">
            {affiliations.map(({ id, name, country }) => (
              <span key={id}>
                <sup>{id}</sup> {name}, {country}
              </span>
            ))}
          </div>

          <div
            className="paper-actions"
            role="group"
            aria-label="Paper resources"
          >
            {actions.map(({ badge, label, href }) => (
              <a key={label} href={href} {...external(href)}>
                <b aria-hidden={typeof badge !== "string" || badge === "🤗"}>
                  {badge}
                </b>
                <span>{label}</span>
              </a>
            ))}
          </div>
        </div>
      </header>

      <main id="main-content">
        <section
          className="paper-section overview-section"
          aria-labelledby="overview-title"
        >
          <div className="content-wide">
            <h2 id="overview-title" className="visually-hidden">
              Overview
            </h2>
            <PaperFigure figure={stylizedExample} className="overview-figure" eager>
              <strong>
                Four models that match the survey’s overall answers exactly.
              </strong>{" "}
              Curves show three groups, A to C, and the gray area is everyone
              together, identical in all five panels. M1 gives every group the
              same answers. M2 pushes the groups too far apart. M3 changes which
              groups differ most, and M4 reverses their order. Accuracy barely
              separates the four; adaptability and structure do.
            </PaperFigure>
          </div>
        </section>

        <section
          className="paper-section tinted-section abstract-section"
          id="abstract"
        >
          <div className="content-reading">
            <h2>Abstract</h2>
            <p>{abstract}</p>
          </div>
        </section>

        <section className="paper-section results-section" id="results">
          <div className="content-wide">
            <div className="section-intro">
              <h2>Key Results</h2>
              <p>
                Models come close to each group’s answers but miss how the
                groups relate to one another. The Population Fidelity Score
                (PFS) is the geometric mean of three components, so the weakest
                one limits it.
              </p>
            </div>

            <div
              className="score-table"
              role="region"
              aria-label="Population Fidelity components"
              tabIndex={0}
            >
              <table>
                <caption>
                  World Values Survey, 164 combinations of model variant,
                  question and elicitation mode
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Component</th>
                    <th scope="col">Median score</th>
                    <th scope="col">Limits PFS in</th>
                  </tr>
                </thead>
                <tbody>
                  {componentRows.map(
                    ({ name, question, median, limits, highlight }) => (
                      <tr
                        key={name}
                        className={highlight ? "highlight-row" : undefined}
                      >
                        <th scope="row">
                          {name} <span>{question}</span>
                        </th>
                        <td>{median}</td>
                        <td>{limits}</td>
                      </tr>
                    ),
                  )}
                </tbody>
              </table>
            </div>

            <Findings findings={componentFindings} />

            <PaperFigure figure={worldValuesSurvey} className="results-figure">
              <strong>World Values Survey, happiness.</strong> Each marker is
              one model and each row one condition, as released or after
              fine-tuning. Accuracy and center alignment stay high in every row
              while structure stays low.{" "}
              <span className="wide-only">
                The lower blocks rescore the models on the cells of one country.{" "}
              </span>
              Models answer in full text; markers are means of three runs and
              whiskers 95% confidence intervals.
              <span className="phone-only">
                {" "}
                The paper adds the German, Mexican and United States cells.
              </span>
            </PaperFigure>
          </div>

          <div className="content-wide results-block" id="proprietary">
            <div className="section-intro">
              <h3 className="subsection-title">
                Proprietary models: GPT-3 and{" "}
                <span className="nowrap">GPT-5.6 Terra</span>
              </h3>
              <p>
                The Machine Bias study (
                <Reference work={relatedWork.machineBias} />) published the
                answers that GPT-3 (davinci-002) gave in full text to the same
                four questions. Scored with the same metrics, they set an
                earlier proprietary model beside{" "}
                <span className="nowrap">GPT-5.6 Terra</span> as released. The
                newer model more often recovers how the groups differ from one
                another, without consistently improving the size of those
                differences or the match with the survey’s average answers.
              </p>
            </div>

            <div
              className="score-table"
              role="region"
              aria-label="Proprietary models by question"
              tabIndex={0}
            >
              <table>
                <caption>
                  Population Fidelity Score by question, World Values Survey,
                  full-text answers
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Question</th>
                    <th scope="col">GPT-3, archived</th>
                    <th scope="col">GPT-5.6 Terra</th>
                  </tr>
                </thead>
                <tbody>
                  {proprietaryRows.map(({ question, archived, terra }) => (
                    <tr key={question}>
                      <th scope="row">{question}</th>
                      <td className={lowerOf(archived, terra)}>{archived}</td>
                      <td className={lowerOf(terra, archived)}>{terra}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <Findings findings={proprietaryFindings} />

            <p className="section-note">
              The comparison is descriptive, not controlled. The two models
              differ in vintage, post-training, interface and generation
              procedure, so a difference cannot be attributed to any one of
              them.
            </p>

            <PaperFigure
              figure={proprietaryModels}
              className="results-figure portrait-figure"
            >
              <strong>GPT-3 and GPT-5.6 Terra by demographic level.</strong>{" "}
              Blue circles are the archived GPT-3 answers and green triangles
              GPT-5.6 Terra as released, both in full text. The first column
              scores every cell and each of the others the cells of one level.{" "}
              <span className="wide-only">
                For each question the upper row is PFS and the lower row center
                alignment.
              </span>
              <span className="phone-only">
                The upper rows are PFS on happiness and the lower rows center
                alignment. The paper adds political ideology, religious
                attendance and social trust.
              </span>
            </PaperFigure>
          </div>
        </section>

        <section
          className="paper-section tinted-section results-section"
          id="fine-tuning"
        >
          <div className="content-wide">
            <div className="section-intro">
              <h2>What Fine-Tuning Changes</h2>
              <p>
                CultureLLM (<Reference work={relatedWork.cultureLLM} />),
                SimLLCultureDist (
                <Reference work={relatedWork.simLLCultureDist} />) and SubPOP (
                <Reference work={relatedWork.subPOP} />) train toward different
                targets. Each tuned model is compared with its{" "}
                <span className="nowrap">as-released</span> version on the same
                cells. A gain in center alignment, the match between average
                answers, says little about the gain in fidelity.
              </p>
            </div>

            <div
              className="score-table"
              role="region"
              aria-label="Change after fine-tuning"
              tabIndex={0}
            >
              <table>
                <caption>
                  Mean change from the as-released model, six open-weight models
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Method</th>
                    <th scope="col">Center alignment</th>
                    <th scope="col">PFS</th>
                  </tr>
                </thead>
                <tbody>
                  {fineTuningRows.map(
                    ({
                      method,
                      target,
                      cells,
                      center,
                      fidelity,
                      rises,
                      highlight,
                    }) => (
                      <tr
                        key={`${method} ${cells}`}
                        className={highlight ? "highlight-row" : undefined}
                      >
                        <th scope="row">
                          {method}{" "}
                          <span>
                            {target}; scored on {cells}
                          </span>
                        </th>
                        <td className={center.startsWith("−") ? "loss" : undefined}>
                          {center}
                        </td>
                        <td
                          className={fidelity.startsWith("−") ? "loss" : undefined}
                        >
                          {fidelity}{" "}
                          <span>rises in {rises.replaceAll(" ", "\u00a0")}</span>
                        </td>
                      </tr>
                    ),
                  )}
                </tbody>
              </table>
            </div>

            <Findings findings={fineTuningFindings} />

            <p className="section-note">
              The methods differ in training data and targets, and some training
              sets overlap with the questions scored here. Read the rows as a
              diagnosis of each method, not as a ranking.
            </p>

            <PaperFigure figure={generalSocialSurvey} className="results-figure">
              <strong>General Social Survey, before and after SubPOP.</strong>{" "}
              Each question is scored over 22 United States subgroups. Median
              structure over the 133 questions is zero for five of the six
              as-released models. It rises for all six, and the Population
              Fidelity Score rises with it.{" "}
              <span className="wide-only">
                The lower blocks show the three attitudes that the World Values
                Survey also asks about.{" "}
              </span>
              Answers are next-token probabilities, under SubPOP’s own questions
              and prompts.
              <span className="phone-only">
                {" "}
                The paper adds happiness, religious attendance and social trust.
              </span>
            </PaperFigure>

          </div>
        </section>

        <section className="paper-section method-section" id="method">
          <div className="content-wide">
            <h2>Study at a Glance</h2>
            <div className="study-numbers">
              {studyNumbers.map(({ value, label }) => (
                <div key={value}>
                  <strong>{value}</strong>
                  <span>{label}</span>
                </div>
              ))}
            </div>

            <p className="method-summary">
              Following the Machine Bias study (
              <Reference work={relatedWork.machineBias} />), respondents to the
              World Values Survey are grouped into cells by country, survey
              wave, sex, age, education, employment and marital status. Six
              open-weight models of about 2B to 31B parameters,{" "}
              <span className="nowrap">GPT-5.6 Terra</span> and two{" "}
              <span className="nowrap">Mixtral-8x7B</span> reference runs answer
              for each cell on happiness, political ideology, religious
              attendance and social trust. Answers are read from next-token
              probabilities and from sampled full answers.
            </p>

            <h3 className="subsection-title">How the score is built</h3>
            <dl className="score-definitions">
              <div>
                <dt>
                  Accuracy{" "}
                  <i>
                    S<sub>acc</sub>
                  </i>
                </dt>
                <dd>
                  One minus the mean distance between each group’s answers
                  in the model and in the survey.
                </dd>
              </div>
              <div>
                <dt>
                  Adaptability{" "}
                  <i>
                    S<sub>adapt</sub>
                  </i>
                </dt>
                <dd>
                  The median distance between groups in the model over the same
                  median in the survey, inverted when it exceeds one.
                </dd>
              </div>
              <div>
                <dt>
                  Structure{" "}
                  <i>
                    S<sub>struct</sub>
                  </i>
                </dt>
                <dd>
                  The smaller of two rank correlations with the survey, of the
                  distances between groups and of the groups’ mean answers,
                  with negative values set to zero.
                </dd>
              </div>
            </dl>
            <p className="score-formula">
              <span>
                PFS = (<i>S</i>
                <sub>acc</sub> × <i>S</i>
                <sub>adapt</sub> × <i>S</i>
                <sub>struct</sub>)<sup>1/3</sup>
              </span>
            </p>
            <p className="section-note">
              Distances are normalized earth mover’s distances, which respect
              the order of the answer options. Center alignment compares the
              average answers of the model and the survey, and stays outside the
              score.
            </p>
          </div>
        </section>

        <section
          className="paper-section tinted-section resources-section"
          id="resources"
        >
          <div className="content-wide">
            <div className="section-intro">
              <h2>Code, Data and Models</h2>
            </div>
            <ul className="resource-list">
              {resources.map(
                ({ kind, host, name, href, description, command }) => (
                  <li key={href}>
                    <p className="resource-kind">
                      {kind} <span>{host}</span>
                    </p>
                    <h3>
                      <a href={href} {...external(href)}>
                        {name}
                      </a>
                    </h3>
                    <p>{description}</p>
                    {command ? <code>{command}</code> : null}
                  </li>
                ),
              )}
            </ul>
          </div>
        </section>

        <section
          className="paper-section ethics-section"
          aria-labelledby="ethics-title"
        >
          <div className="content-reading ethics-note">
            <h2 id="ethics-title">Responsible Interpretation</h2>
            <p>
              <strong>
                These scores describe how closely model answers follow survey
                patterns. They are not claims about the individual members of
                any group.
              </strong>{" "}
              PFS measures a population, and the same score can come from
              different failures, so report its components beside it.
              Conditioning a model on demographics can reproduce or amplify
              stereotypes, and demographic categories do not fully describe the
              people in them.
            </p>
          </div>
        </section>

        <section
          className="paper-section tinted-section citation-section"
          id="cite"
        >
          <div className="content-wide">
            <div className="section-intro">
              <h2>Citation</h2>
              <p>
                If this work informs your research, please cite our paper at{" "}
                <a href={venue.url} {...external(venue.url)}>
                  {venueTitle}
                </a>
                .
              </p>
            </div>
            <CitationBlock />
          </div>
        </section>
      </main>

      <footer className="academic-footer">
        <div className="content-wide">
          <p>{paperTitle}</p>
          <p>{venueTitle}</p>
          <p>
            Correspondence:{" "}
            <a href={`mailto:${correspondenceEmail}`}>{correspondenceEmail}</a>
          </p>
        </div>
      </footer>
    </>
  );
}
