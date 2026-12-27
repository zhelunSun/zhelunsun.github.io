import { careerContent } from "@/data/career-contract";
import { sitePresentation } from "@/data/site-presentation";

const identity = careerContent.identity;
const affiliation = careerContent.education[0]?.institution ?? "";

export const profile = {
  name: sitePresentation.displayName,
  nameChinese: identity.name_zh,
  title: sitePresentation.roleLabel,
  affiliation,
  location: identity.location,
  email: identity.email,
  bio: sitePresentation.researchInterest,
  social: {
    github: identity.github,
    scholar: sitePresentation.scholarUrl,
    email: `mailto:${identity.email}`,
    twitter: "",
  },
  cvPath: sitePresentation.cvPath,
} as const;

export type Profile = typeof profile;
