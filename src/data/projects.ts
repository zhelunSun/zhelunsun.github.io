// Editorial selections. Research and publication records stay in the CV contract.
export const projects = [
  {
    careerId: "research-llm-rs-agent",
    title: "URSA",
    description: "I built ExpertsRS, a multi-agent prototype that turns a question in everyday language into a workflow for analyzing satellite images.",
    links: [
      { label: "Paper in Big Earth Data", href: "https://doi.org/10.1080/20964471.2025.2600178" },
      { label: "Code", href: "https://github.com/zhelunSun/URSA" },
    ],
  },
  {
    careerId: "project-sheaf-ai",
    title: "Sheaf",
    description: "I built a local knowledge base that lets agents search papers and notes and trace claims back to their sources. In one retrieval experiment, the right document ranked first and the system still returned nothing.",
    links: [
      { label: "Retrieval experiment", href: "https://github.com/zhelunSun/sheaf-ai/tree/main/evals/retrieval-prospective" },
      { label: "Code", href: "https://github.com/zhelunSun/sheaf-ai" },
    ],
  },
];

export const sideProject = {
  careerId: "site-only-skill-factory",
  url: "https://github.com/zhelunSun/skill-factory",
  image: "/assets/skill-factory-a7.png",
  description: "I started Skill Factory to make skills for my own projects. Revisiting them made me wonder which instructions I’d still write for the models I use today.",
};
